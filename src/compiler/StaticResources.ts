import { LanguageCatalog } from './LanguageCatalog.ts'
import { Dict, Option } from 'static-oop-for-aot'
import type { z } from 'zod'
import { AssetError } from './AssetConfig.ts'
import assert from 'node:assert/strict'
import { existsSync, readdirSync, lstatSync, readFileSync, unlinkSync, rmdirSync } from 'node:fs'
import ts from 'typescript'
import { basename, dirname, extname, relative, resolve, sep } from 'node:path'
import type { AuthorProject } from './AuthorProject.ts'
import { AssetBuild, type AssetReport } from './AssetBuild.ts'
import { BuildOutput, CompilerError, type BuildFiles, type CompiledFile } from './BuildOutput.ts'
import { MakerConfiguration } from './MakerConfiguration.ts'

export class ResourceError extends CompilerError {
  private readonly path: string
  public constructor(path: string, message: string) {
    super('ResourceError', path + ' ' + message)
    this.path = path
  }
  public get location(): string {
    return this.path
  }
}

interface OutputEntry {
  readonly source: string
  readonly target: string
  readonly directory: boolean
}

export class OutputConflict extends CompilerError {
  private readonly path: string
  public constructor(path: string, message: string) {
    super('OutputConflict', message)
    this.path = path
  }
  public get source(): string {
    return this.path
  }
}

/**
 * @need implementation: impl-author-projection
 */
export class OutputPaths {
  private readonly entries: Map<string, OutputEntry> = new Map()

  /**
   * 两份产物占用同一文件或文件占用父目录。
   * @throws {OutputConflict}
   */
  public add(
    source: string,
    target: string,
    advice: string = '请重命名其中一个源文件或其所在目录，更新引用后重新构建。',
  ): void {
    const parts: string[] = target.split('/')
    let path: string = ''
    for (const [index, part] of parts.entries()) {
      path += '/' + part
      const key: string = path.normalize('NFC').toLowerCase()
      const directory: boolean = index < parts.length - 1
      const previous: Option<OutputEntry> = Option.fromUndefined(this.entries.get(key))
      if (previous.isNone()) {
        this.entries.set(key, { source, target, directory })
      } else if (!directory || !previous.value.directory) {
        const first: OutputEntry = previous.value
        const reason: string =
          directory || first.directory ? '文件与目录同名' : this.reason(first.target, target)
        throw new OutputConflict(
          source,
          '产物路径冲突（' +
            reason +
            '） ' +
            first.source +
            ' → ' +
            first.target +
            '，' +
            source +
            ' → ' +
            target +
            '。' +
            advice,
        )
      }
    }
  }
  private reason(first: string, second: string): string {
    if (first === second) return '目标路径相同'
    if (first.normalize('NFC') === second.normalize('NFC')) return 'Unicode 规范化后相同'
    if (first.toLowerCase() === second.toLowerCase()) return '仅大小写不同'
    return 'Unicode 规范化并忽略大小写后相同'
  }
}

/**
 * @need implementation: impl-author-projection
 */
export class StaticResources {
  private readonly outputs: OutputPaths = new OutputPaths()
  private readonly tree: NonNullable<z.util.JSONType>
  private readonly declarations: string[] = []
  private readonly files: Map<string, string> = new Map()
  private readonly references: Map<ts.Node, string> = new Map()
  private readonly originals: Map<ts.Node, string> = new Map()
  private readonly nodes: Map<string, Set<string>> = new Map()
  private readonly pageIds: Map<string, Set<string>> = new Map()
  private readonly components: Map<string, string> = new Map()
  /**
   * @need implementation: impl-asset-build
   */

  private readonly root: string
  private readonly project: AuthorProject
  /**
   * @need implementation: impl-typed-i18n
   */
  public readonly catalog: LanguageCatalog
  public readonly configuration: MakerConfiguration
  public readonly paths: readonly string[]
  public readonly build: AssetBuild
  /**
   * 重复注册或资源越界。
   * 工作区或图片配置无效。
   * 静态资源与页面输出冲突。
   * @throws {ResourceError}
   * @throws {AssetError}
   * @throws {OutputConflict}
   */
  public static create(project: AuthorProject, options: string = '{}'): StaticResources {
    const configuration: MakerConfiguration = MakerConfiguration.load(project.base)
    const paths: string[] = StaticResources.scan(resolve(project.base, 'assets')).sort()
    const build: AssetBuild = AssetBuild.create(project.base, paths, configuration.keep, options)
    const resources: StaticResources = new StaticResources(project, configuration, paths, build)
    const pages: string[] = project.inputs(true).sort()
    resources.checkOutputs(pages)
    const components: string = resolve(project.root, 'components')
    for (const file of pages) {
      if (project.outside(components, file)) continue
      const name: string = basename(file, '.tsx')
      if (resources.components.has(name)) throw new ResourceError(name, '重复的组件名')
      resources.components.set(name, project.uiResource(file))
    }
    return resources
  }
  private constructor(
    project: AuthorProject,
    configuration: MakerConfiguration,
    paths: readonly string[],
    build: AssetBuild,
  ) {
    this.project = project
    this.configuration = configuration
    this.paths = paths
    this.build = build
    this.root = project.base
    this.tree = this.indexAssets(paths, '', '    ')
    this.catalog = new LanguageCatalog(project, configuration.languages, StaticResources.identifier)
  }
  /**
   * 静态资源与页面共用 Maker 的 assets 目录。
   * @throws {OutputConflict}
   */
  private checkOutputs(pages: readonly string[]): void {
    const outputs: OutputPaths = this.outputs
    for (const page of pages) {
      if (this.project.outside(this.project.root, page)) continue
      outputs.add(
        relative(this.root, page).split(sep).join('/'),
        'built-assets/' + this.project.uiResource(page),
      )
    }
    for (const path of this.paths) {
      const file: string = 'assets/' + path
      const target: string = 'built-assets/' + path
      const lower: string = path.toLowerCase()
      if (lower.startsWith('ui/') && lower.endsWith('.ui.json')) {
        const advice: string = '请重命名静态资源，避免使用 .ui.json 后缀，更新引用后重新构建。'
        outputs.add(file, target, advice)
        throw new OutputConflict(file, file + ' → ' + target + ' 占用 TSX 页面保留路径。' + advice)
      }
      outputs.add(file, target)
    }
  }
  /**
   * 拒绝链接资源。
   * @throws {ResourceError}
   */
  private static scan(directory: string): string[] {
    const paths: string[] = []
    if (!existsSync(directory)) return paths
    if (lstatSync(directory).isSymbolicLink())
      throw new ResourceError(directory, '资源目录不能是链接')
    for (const entry of readdirSync(directory, { recursive: true, withFileTypes: true })) {
      const path: string = relative(directory, resolve(entry.parentPath, entry.name))
        .split(sep)
        .join('/')
      if (entry.isSymbolicLink()) throw new ResourceError(path, '资源不能通过链接越界')
      if (entry.isFile()) {
        if (path.toLowerCase().endsWith('.lua') || path.endsWith('.meta')) continue
        paths.push(path)
      }
    }
    return paths
  }
  // 单个 $ 分隔文件主名和扩展名。原名中的 $ 与非法字符按码点转义，目录只使用转义。
  private static identifier(this: void, part: string): string {
    return Array.from(part, (character: string, index: number): string => {
      const codeOption: Option<number> = Option.fromUndefined(character.codePointAt(0))
      assert.ok(codeOption.isSome())
      const code: number = codeOption.value
      const valid: boolean =
        index === 0
          ? ts.isIdentifierStart(code, ts.ScriptTarget.Latest)
          : ts.isIdentifierPart(code, ts.ScriptTarget.Latest)
      return valid && character !== '$' ? character : '$$' + code.toString(16) + '_'
    }).join('')
  }
  private static fileName(name: string): string {
    const dot: number = name.lastIndexOf('.')
    if (dot <= 0 || dot === name.length - 1) return StaticResources.identifier(name) + '$'
    return (
      StaticResources.identifier(name.slice(0, dot)) +
      '$' +
      StaticResources.identifier(name.slice(dot + 1))
    )
  }
  public static member(path: string): string {
    const parts: string[] = path.split('/')
    const fileOption: Option<string> = Option.fromUndefined(parts.pop())
    assert.ok(fileOption.isSome())
    const file: string = fileOption.value
    return [...parts.map(StaticResources.identifier), StaticResources.fileName(file)].join('.')
  }
  private indexAssets(
    files: readonly string[],
    prefix: string,
    indent: string,
  ): NonNullable<z.util.JSONType> {
    const groups: Map<string, string[]> = Map.groupBy(files, (file: string): string =>
      file.slice(prefix.length).split('/', 1).join(''),
    )
    const entries: Map<string, NonNullable<z.util.JSONType>> = new Map()
    for (const [part, paths] of groups) {
      const source: string = prefix + part
      const file: boolean = paths.includes(source)
      const key: string = file ? StaticResources.fileName(part) : StaticResources.identifier(part)
      const declaration: string = indent + 'readonly ' + key + ': '
      if (file) {
        this.files.set(StaticResources.member(source), source)
        entries.set(key, source)
        this.declarations.push(declaration + 'Asset & ' + JSON.stringify(source))
      } else {
        this.declarations.push(declaration + '{')
        entries.set(key, this.indexAssets(paths, source + '/', indent + '  '))
        this.declarations.push(indent + '}')
      }
    }
    return Dict.fromEntries(entries)
  }
  public pathFor(member: string): Option<string> {
    return Option.fromUndefined(this.files.get(member))
  }
  public reference(node: ts.Node): Option<string> {
    const original: Option<string> = Option.fromUndefined(this.originals.get(node))
    if (original.isSome()) return original
    return Option.fromUndefined(this.references.get(node)).map((file: string): string =>
      this.build.target(file),
    )
  }
  public assetPath(node: ts.Node, file: string): string {
    return this.originals.has(node) ? file : this.build.target(file)
  }
  private isResource(specifier: string): boolean {
    const extension: string = extname(specifier).toLowerCase()
    return (
      (specifier.startsWith('./') || specifier.startsWith('../')) &&
      extension !== '' &&
      !['.ts', '.tsx', '.js', '.jsx', '.mts', '.cts', '.cjs', '.mjs', '.lua'].includes(extension)
    )
  }
  public synchronize(): void {
    const types: string = resolve(this.root, '_build/types')
    const lines: string[] = ["declare module 'maker/assets' {", '  export const assets: {']
    lines.push(...this.declarations, '  }', '}', this.catalog.declarations())
    this.nodes.clear()
    for (const file of this.project.inputs(true)) {
      const ids: Set<string> = new Set()
      this.pageIds.set(resolve(file), ids)
      const source: ts.SourceFile = this.project.page(file)
      const visit = (node: ts.Node): void => {
        if (ts.isJsxOpeningElement(node) || ts.isJsxSelfClosingElement(node)) {
          this.collectIds(node, (id: string): void => {
            ids.add(id)
          })
        }
        ts.forEachChild(node, visit)
      }
      visit(source)
    }
    lines.push('interface MakerPageNodes {')
    for (const [id, kinds] of this.nodes)
      lines.push('readonly ' + JSON.stringify(id) + ': ' + Array.from(kinds).join(' | '))
    lines.push('}')
    for (const name of this.components.keys())
      lines.push(
        'declare class ' +
          name +
          ' extends MakerWidgetComponent<MakerWidgetProps & MakerContainer> {}',
      )
    const file: string = resolve(types, 'maker-resources.d.ts')
    const declarations: string = lines.join('\n') + '\n'
    this.project.virtualSources.set(
      file,
      ts.createSourceFile(file, declarations, ts.ScriptTarget.Latest, true),
    )
  }
  public persist(): void {
    const types: string = resolve(this.root, '_build/types')
    const file: string = resolve(types, 'maker-resources.d.ts')
    const source: Option<ts.SourceFile> = Option.fromUndefined(
      this.project.virtualSources.get(file),
    )
    assert.ok(source.isSome())
    BuildOutput.writeChanged(file, Buffer.from(source.value.text))
    const registry: string =
      JSON.stringify(
        { assets: this.paths, members: this.tree, components: Dict.fromEntries(this.components) },
        null,
        2,
      ) + '\n'
    BuildOutput.writeChanged(resolve(types, 'maker-registry.json'), Buffer.from(registry))
  }
  /** @fallback 首次遇到节点 ID 时创建它的组件类型集合。 */
  private collectIds(node: ts.JsxOpeningLikeElement, collect: (id: string) => void): void {
    const tag: string = node.tagName.getText()
    for (const prop of node.attributes.properties) {
      if (!ts.isJsxAttribute(prop) || prop.name.getText() !== 'id') continue
      const literal: Option<ts.StringLiteral> = this.attributeText(prop)
      if (literal.isNone()) continue
      const value: ts.StringLiteral = literal.value
      collect(value.text)
      const kinds: Set<string> = Option.fromUndefined(this.nodes.get(value.text)).getOr(new Set())
      kinds.add(
        'MakerRuntime' +
          (tag === 'Button' || tag === 'Label' || tag === 'TextField' || tag === 'Spine'
            ? tag
            : 'Widget'),
      )
      this.nodes.set(value.text, kinds)
    }
  }
  private attributeText(attr: ts.JsxAttribute): Option<ts.StringLiteral> {
    const init: Option<ts.JsxAttributeValue> = Option.fromUndefined(attr.initializer)
    if (init.isNone()) return Option.None()
    const expr: Option<ts.Node> = ts.isJsxExpression(init.value)
      ? Option.fromUndefined(init.value.expression)
      : init
    return expr.isSome() && ts.isStringLiteral(expr.value) ? Option.Some(expr.value) : Option.None()
  }
  /**
   * @need implementation: impl-author-types
   */
  public pageDiagnostics(program: ts.Program): ts.Diagnostic[] {
    const errors: ts.Diagnostic[] = []
    const checker: ts.TypeChecker = program.getTypeChecker()
    const visit = (node: ts.Node): void => {
      if (ts.isImportDeclaration(node)) errors.push(...this.importDiagnostics(node))
      if (
        ts.isIdentifier(node) &&
        !ts.isImportSpecifier(node.parent) &&
        !ts.isNamespaceImport(node.parent)
      )
        errors.push(...this.assetDiagnostics(node, checker))
      if (ts.isCallExpression(node)) errors.push(...this.callDiagnostics(node, checker))
      if (ts.isAsExpression(node) || ts.isTypeAssertionExpression(node)) {
        if (this.isAsset(node, checker) && !this.isAsset(node.expression, checker))
          errors.push(this.diagnostic(node, '请从 maker/assets 静态索引取值，不能断言为 Asset'))
      }
      if (
        ts.isCallExpression(node) &&
        ts.isPropertyAccessExpression(node.expression) &&
        node.expression.name.text === 'Find'
      ) {
        const id: Option<ts.StringLiteral> = Option.fromUndefined(node.arguments[0]).flatMap(
          (argument: ts.Expression): Option<ts.StringLiteral> =>
            ts.isStringLiteral(argument) ? Option.Some(argument) : Option.None(),
        )
        const page: Option<string> = this.loadedPage(node.expression.expression, checker)
        if (
          id.isSome() &&
          page.isSome() &&
          Option.fromUndefined(this.pageIds.get(page.value)).mapOr(
            false,
            (ids: ReadonlySet<string>): boolean => !ids.has(id.value.text),
          )
        ) {
          errors.push({
            category: ts.DiagnosticCategory.Error,
            code: 9001,
            file: node.getSourceFile(),
            start: id.value.getStart(),
            length: id.value.getWidth(),
            messageText: page.value + ' 中不存在节点 ' + id.value.text,
          })
        }
      }
      ts.forEachChild(node, visit)
    }
    for (const file of program.getSourceFiles())
      if (!file.isDeclarationFile && !this.project.libraries.has(resolve(file.fileName)))
        visit(file)
    return errors
  }
  public get assetReferences(): ReadonlyMap<ts.Node, string> {
    return this.references
  }
  /**
   * 依赖文件解析失败或图片转换后输出路径冲突。
   * @throws {AssetError}
   * @throws {OutputConflict}
   */
  public planAssets(program: ts.Program): ts.Diagnostic[] {
    for (const target of this.catalog.runtime.keys()) this.outputs.add('src/i18n.ts', target)
    for (const [call, file] of this.catalog.resources) this.references.set(call, file)
    const textures: Map<ts.Expression, Set<string>> = this.textureUses(program)
    this.build.plan(
      this.catalog.roots(this.references),
      this.catalog.variants,
      this.catalog.settings.enabled ? this.catalog.settings.target_langs : [],
      new Set(
        Array.from(textures.values()).flatMap((files: ReadonlySet<string>): string[] => [...files]),
      ),
      new Set(this.originals.values()),
    )
    for (const [target, source] of this.build.variants)
      if (target !== this.build.target(source))
        this.outputs.add('assets/' + source, 'built-assets/' + target)
    for (const [source, target] of this.build.outputs)
      if (source !== target) this.outputs.add('assets/' + source, 'built-assets/' + target)
    return this.textureDiagnostics(textures)
  }
  /**
   * @need implementation: impl-text-overflow-lint
   */
  private textureDiagnostics(textures: ReadonlyMap<ts.Expression, Set<string>>): ts.Diagnostic[] {
    const errors: ts.Diagnostic[] = []
    for (const [value, paths] of textures) {
      for (const file of paths) {
        const target: string = this.build.target(file)
        if (!this.build.outputs.has(file)) continue
        if (
          ['.svg', '.webp', '.json', '.txt', '.wav', '.mp3', '.ogg', '.skel', '.atlas'].includes(
            extname(target).toLowerCase(),
          )
        )
          errors.push(
            this.diagnostic(
              value,
              'Texture2D 无法加载 ' + target + '，请使用 PNG 或 JPEG。SVG 请使用 Svg 控件。',
            ),
          )
      }
    }
    return errors
  }
  /**
   * @need implementation: impl-asset-build
   */
  private textureUses(program: ts.Program): Map<ts.Expression, Set<string>> {
    const checker: ts.TypeChecker = program.getTypeChecker()
    const textures: Map<ts.Expression, Set<string>> = new Map()
    const inspect = (value: ts.Expression, original: boolean): void => {
      const type: ts.Type = checker.getTypeAtLocation(value)
      const paths: Set<string> = new Set()
      for (const variant of type.isUnion() ? type.types : [type])
        for (const part of variant.isIntersection() ? variant.types : [variant])
          if (part.isStringLiteral()) paths.add(part.value)
      if (!original) textures.set(value, paths)
      else if (paths.size === 1 && (this.references.has(value) || ts.isIdentifier(value)))
        for (const file of paths) this.originals.set(value, file)
    }
    const visit = (node: ts.Node): void => {
      if (ts.isJsxAttribute(node)) this.textureAttribute(node, inspect)
      if (
        ts.isPropertyAssignment(node) &&
        StaticResources.images.has(node.name.getText()) &&
        this.isAsset(node.initializer, checker)
      )
        inspect(node.initializer, false)
      if (ts.isCallExpression(node)) this.textureCall(node, checker, inspect)
      ts.forEachChild(node, visit)
    }
    for (const file of program.getSourceFiles())
      if (!file.isDeclarationFile && !this.project.libraries.has(resolve(file.fileName)))
        visit(file)
    return textures
  }
  private static readonly images: ReadonlySet<string> = new Set([
    'backgroundImage',
    'pressedBackgroundImage',
    'hoverBackgroundImage',
    'disabledBackgroundImage',
    'coverImage',
    'headerBackgroundImage',
    'icon',
  ])
  private textureAttribute(
    node: ts.JsxAttribute,
    inspect: (arg: ts.Expression, original: boolean) => void,
  ): void {
    const init: Option<ts.JsxAttributeValue> = Option.fromUndefined(node.initializer)
    if (init.isNone() || !ts.isJsxExpression(init.value)) return
    const expression: Option<ts.Expression> = Option.fromUndefined(init.value.expression)
    if (expression.isNone()) return
    const key: string = node.name.getText()
    const value: ts.Expression = expression.value
    if (key === 'src' && node.parent.parent.tagName.getText() === 'Svg') inspect(value, true)
    else if (key === 'variantBackgroundImage' && ts.isObjectLiteralExpression(value)) {
      for (const prop of value.properties)
        if (ts.isPropertyAssignment(prop)) inspect(prop.initializer, false)
    } else if (
      StaticResources.images.has(key) ||
      (key === 'src' && node.parent.parent.tagName.getText() === 'Avatar')
    )
      inspect(value, false)
  }
  private textureCall(
    node: ts.CallExpression,
    checker: ts.TypeChecker,
    inspect: (arg: ts.Expression, original: boolean) => void,
  ): void {
    if (!ts.isPropertyAccessExpression(node.expression)) return
    const name: string = node.expression.name.text
    const first: Option<ts.Expression> = Option.fromUndefined(node.arguments[0])
    if (first.isNone()) return
    if (name === 'SetBackgroundImage' && this.isAsset(first.value, checker))
      inspect(first.value, false)
    if (name === 'GetFile' && this.isAsset(first.value, checker)) {
      const method: Option<NonNullable<ts.Signature['declaration']>> =
        StaticResources.signatureDeclaration(node, checker)
      if (method.isSome() && StaticResources.resourceMethod(method.value).isSome())
        inspect(first.value, true)
    }
    const second: Option<ts.Expression> = Option.fromUndefined(node.arguments[1])
    if (
      second.isNone() ||
      !StaticResources.resourceMethods.has(name) ||
      !ts.isStringLiteral(first.value) ||
      (first.value.text !== 'Texture2D' && first.value.text !== 'SvgResource')
    )
      return
    const signature: Option<NonNullable<ts.Signature['declaration']>> =
      StaticResources.signatureDeclaration(node, checker)
    if (signature.isSome() && StaticResources.resourceMethod(signature.value).isSome())
      inspect(second.value, first.value.text === 'SvgResource')
  }
  private assetDiagnostics(node: ts.Identifier, checker: ts.TypeChecker): ts.Diagnostic[] {
    const symbol: Option<ts.Symbol> = Option.fromUndefined(checker.getSymbolAtLocation(node))
    if (symbol.isNone() || (symbol.value.flags & ts.SymbolFlags.Alias) === 0) return []
    const declaration: Option<ts.Declaration> = Option.fromUndefined(
      symbol.value.declarations,
    ).flatMap((items: readonly ts.Declaration[]): Option<ts.Declaration> =>
      Option.fromUndefined(items[0]),
    )
    if (declaration.isNone() || !ts.isImportSpecifier(declaration.value)) return []
    const item: ts.Node = declaration.value.parent.parent.parent
    if (
      !ts.isImportDeclaration(item) ||
      !ts.isStringLiteral(item.moduleSpecifier) ||
      item.moduleSpecifier.text !== 'maker/assets' ||
      declaration.value.isTypeOnly ||
      Option.fromUndefined(declaration.value.parent.parent.phaseModifier).mapOr(
        false,
        (modifier: ts.ImportPhaseModifierSyntaxKind): boolean =>
          modifier === ts.SyntaxKind.TypeKeyword,
      )
    )
      return []
    const keys: string[] = []
    let current: ts.Expression = node
    while (ts.isPropertyAccessExpression(current.parent) && current.parent.expression === current) {
      keys.push(current.parent.name.text)
      current = current.parent
      const path: Option<string> = this.pathFor(keys.join('.'))
      if (path.isSome()) {
        this.references.set(current, path.value)
        return []
      }
    }
    return [this.diagnostic(current, '请用静态成员引用已登记的文件资源 ' + current.getText())]
  }
  private isAsset(node: ts.Expression, checker: ts.TypeChecker): boolean {
    const type: ts.Type = checker.getTypeAtLocation(node)
    const brand: Option<ts.Symbol> = Option.fromUndefined(
      checker.resolveName('MakerAsset', node, ts.SymbolFlags.Type, false),
    )
    return (
      brand.isSome() &&
      (type.flags & ts.TypeFlags.Any) === 0 &&
      checker.isTypeAssignableTo(type, checker.getDeclaredTypeOfSymbol(brand.value))
    )
  }
  private static signatureDeclaration(
    node: ts.CallExpression,
    checker: ts.TypeChecker,
  ): Option<NonNullable<ts.Signature['declaration']>> {
    return Option.fromUndefined(checker.getResolvedSignature(node)).flatMap(
      (signature: ts.Signature): Option<NonNullable<ts.Signature['declaration']>> =>
        Option.fromUndefined(signature.declaration),
    )
  }
  private static resourceMethod(
    declaration: NonNullable<ts.Signature['declaration']>,
  ): Option<string> {
    if (!ts.isMethodDeclaration(declaration) || !ts.isClassDeclaration(declaration.parent))
      return Option.None()
    const owner: Option<ts.Identifier> = Option.fromUndefined(declaration.parent.name)
    if (owner.isNone() || owner.value.text !== 'ResourceCache') return Option.None()
    const file: string = declaration.getSourceFile().fileName.replaceAll('\\', '/')
    return file.endsWith('/sdk/public/resources.d.ts')
      ? Option.Some(declaration.name.getText())
      : Option.None()
  }
  private callDiagnostics(node: ts.CallExpression, checker: ts.TypeChecker): ts.Diagnostic[] {
    const signature: Option<NonNullable<ts.Signature['declaration']>> =
      StaticResources.signatureDeclaration(node, checker)
    if (signature.isNone()) return []
    const declaration: NonNullable<ts.Signature['declaration']> = signature.value
    const source: string = declaration.getSourceFile().fileName
    if (source.endsWith('.tsx') && !node.getSourceFile().fileName.endsWith('.tsx'))
      return [this.diagnostic(node.expression, '静态页面请通过 UI.LoadJSON 加载')]
    const index: Option<number> = StaticResources.assetArgument(declaration)
    if (index.isNone()) return []
    assert.ok(ts.isMethodDeclaration(declaration))
    const method: string = declaration.name.getText()
    const argument: Option<ts.Expression> = Option.fromUndefined(node.arguments[index.value])
    if (argument.isNone() || this.isAsset(argument.value, checker)) return []
    return [this.diagnostic(argument.value, method + ' 的文件资源须从 maker/assets 静态索引取值')]
  }
  public static assetArgument(
    declaration: NonNullable<ts.Signature['declaration']>,
  ): Option<number> {
    const resource: Option<string> = StaticResources.resourceMethod(declaration)
    if (resource.isNone()) return Option.None()
    if (StaticResources.fileMethods.has(resource.value)) return Option.Some(0)
    return StaticResources.resourceMethods.has(resource.value) ? Option.Some(1) : Option.None()
  }
  private static readonly fileMethods: ReadonlySet<string> = new Set([
    'GetFile',
    'Exists',
    'GetResourceFileName',
    'ReloadResourceWithDependencies',
  ])
  private static readonly resourceMethods: ReadonlySet<string> = new Set([
    'GetResource',
    'GetResourceAsync',
    'GetResourceAsyncEx',
    'GetExistingResource',
    'BackgroundLoadResource',
    'ReleaseResource',
  ])
  private diagnostic(node: ts.Node, messageText: string): ts.Diagnostic {
    return {
      category: ts.DiagnosticCategory.Error,
      code: 9002,
      file: node.getSourceFile(),
      start: node.getStart(),
      length: node.getWidth(),
      messageText,
    }
  }
  private importDiagnostics(item: ts.ImportDeclaration): ts.Diagnostic[] {
    const spec: ts.Expression = item.moduleSpecifier
    if (!ts.isStringLiteral(spec)) return []
    if (spec.text === 'maker/assets') {
      const bindings: Option<ts.NamedImportBindings> = Option.fromUndefined(
        item.importClause,
      ).flatMap((clause: ts.ImportClause): Option<ts.NamedImportBindings> =>
        Option.fromUndefined(clause.namedBindings),
      )
      if (
        !Option.fromUndefined(item.importClause).mapOr(false, (clause: ts.ImportClause): boolean =>
          Option.fromUndefined(clause.phaseModifier).mapOr(
            false,
            (modifier: ts.ImportPhaseModifierSyntaxKind): boolean =>
              modifier === ts.SyntaxKind.TypeKeyword,
          ),
        ) &&
        (bindings.isNone() || !ts.isNamedImports(bindings.value))
      )
        return [this.diagnostic(spec, '请从 maker/assets 具名导入 assets')]
    }
    if (!this.isResource(spec.text)) return []
    return [this.diagnostic(spec, '文件资源请通过 maker/assets 静态索引引用 ' + spec.text)]
  }
  private loadedPage(receiver: ts.Expression, checker: ts.TypeChecker): Option<string> {
    const declaration: Option<ts.Declaration> = Option.fromUndefined(
      checker.getSymbolAtLocation(receiver),
    ).flatMap((symbol: ts.Symbol): Option<ts.Declaration> =>
      Option.fromUndefined(symbol.valueDeclaration),
    )
    const expr: Option<ts.Expression> =
      declaration.isSome() && ts.isVariableDeclaration(declaration.value)
        ? Option.fromUndefined(declaration.value.initializer)
        : Option.Some(receiver)
    if (
      expr.isNone() ||
      !ts.isCallExpression(expr.value) ||
      !ts.isPropertyAccessExpression(expr.value.expression) ||
      expr.value.expression.name.text !== 'LoadJSON'
    )
      return Option.None()
    const arg: Option<ts.Expression> = Option.fromUndefined(expr.value.arguments[0])
    if (arg.isNone()) return Option.None()
    const symbol: Option<ts.Symbol> = Option.fromUndefined(checker.getSymbolAtLocation(arg.value))
    if (symbol.isNone() || (symbol.value.flags & ts.SymbolFlags.Alias) === 0) return Option.None()
    return Option.fromUndefined(checker.getAliasedSymbol(symbol.value).declarations)
      .flatMap((items: readonly ts.Declaration[]): Option<ts.Declaration> =>
        Option.fromUndefined(items[0]),
      )
      .map((item: ts.Declaration): string => resolve(item.getSourceFile().fileName))
  }
  public get registeredComponents(): ReadonlyMap<string, string> {
    return this.components
  }
  /**
   * 同步前拒绝链接，避免清理越界。
   * @throws {ResourceError}
   */
  private collectStale(directory: string, targets: ReadonlySet<string>): string[] {
    this.verifyTarget(directory)
    if (!existsSync(directory)) return []
    const stale: string[] = []
    for (const entry of readdirSync(directory, { recursive: true, withFileTypes: true })) {
      const path: string = resolve(entry.parentPath, entry.name)
      if (entry.isSymbolicLink()) throw new ResourceError(path, '产物路径不能是链接')
      if (entry.isFile() && !targets.has(path)) stale.push(path)
    }
    return stale
  }

  /**
   * 待清理目录含符号链接。
   * @throws {ResourceError}
   */
  private obsolete(targets: ReadonlySet<string>): string[] {
    return [
      ...this.collectStale(this.project.scripts, targets),
      ...this.collectStale(this.project.builtAssets, targets),
    ]
  }

  private removeOutput(output: string): void {
    unlinkSync(output)
    let directory: string = dirname(output)
    while (this.project.isOutput(directory) && readdirSync(directory).length === 0) {
      rmdirSync(directory)
      directory = dirname(directory)
    }
  }

  public manifest(compiled: readonly CompiledFile[]): BuildFiles {
    const files: Map<string, () => Buffer> = new Map()
    const inputs: Map<string, string> = new Map()
    for (const output of compiled)
      files.set(resolve(output.path), (): Buffer => Buffer.from(output.contents))
    for (const [target, contents] of this.catalog.runtime)
      files.set(resolve(this.root, target), (): Buffer => Buffer.from(contents))
    for (const path of this.build.originals) {
      const input: string = resolve(this.root, 'assets', path)
      inputs.set('built-assets/' + path, input)
      files.set(resolve(this.project.builtAssets, path), (): Buffer => readFileSync(input))
    }
    for (const [source, path] of this.build.files()) {
      const target: string = resolve(this.project.builtAssets, path)
      const bytes: Option<Buffer> = Option.fromUndefined(this.build.buffers.get(source))
      if (bytes.isSome()) files.set(target, (): Buffer => bytes.value)
      else {
        const input: string = this.build.input(source)
        inputs.set(relative(this.root, target).replaceAll('\\', '/'), input)
        files.set(target, (): Buffer => readFileSync(input))
      }
    }
    return { files, inputs }
  }
  /**
   * 清理或写入的目标路径越界。
   * @need implementation: impl-build-output-sync
   * @need implementation: impl-maker-workspace-commands
   * @throws {ResourceError}
   */
  public copy({ files }: BuildFiles, retained: ReadonlySet<string>): AssetReport {
    const targets: Set<string> = new Set([resolve(this.project.scripts, '.luarc.json')])
    for (const path of files.keys()) {
      this.verifyTarget(path)
      targets.add(path)
      targets.add(path + '.meta')
    }
    for (const path of retained) {
      targets.add(path)
      targets.add(path + '.meta')
    }
    const stale: string[] = this.obsolete(targets)
    for (const path of stale) this.verifyTarget(path)
    for (const path of stale) this.removeOutput(path)
    for (const [path, contents] of files) BuildOutput.writeChanged(path, contents())
    return this.build.summarize()
  }
  /**
   * 禁止写入链接目标。
   * @throws {ResourceError}
   */
  public verifyTarget(file: string): void {
    if (!this.project.isOutput(file)) throw new ResourceError(file, '越界产物')
    let path: string = file
    while (this.project.isOutput(path)) {
      if (existsSync(path) && lstatSync(path).isSymbolicLink())
        throw new ResourceError(path, '产物路径不能是链接')
      path = dirname(path)
    }
  }
}
