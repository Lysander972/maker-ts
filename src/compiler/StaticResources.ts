import { existsSync, readdirSync, lstatSync, readFileSync, unlinkSync, rmdirSync } from 'node:fs'
import { Option, Predicate } from 'effect'
import ts from 'typescript'
import { z } from 'zod'
import { basename, dirname, extname, relative, resolve, sep } from 'node:path'
import type { AuthorProject } from './AuthorProject.ts'
import { AssetBuild } from './AssetBuild.ts'
import { BuildOutput, CompilerError } from './BuildOutput.ts'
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

  /** @throws {OutputConflict} 两份产物占用同一文件或文件占用父目录。 */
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
      const previous: Option.Option<OutputEntry> = Option.fromUndefinedOr(this.entries.get(key))
      if (Option.isNone(previous)) {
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
            ' → build-artifacts/' +
            first.target +
            '，' +
            source +
            ' → build-artifacts/' +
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
  public readonly build: AssetBuild
  public readonly configuration: MakerConfiguration
  private readonly outputs: OutputPaths = new OutputPaths()
  public readonly paths: readonly string[]
  private readonly tree: z.util.JSONType
  private readonly declarations: string[] = []
  private readonly files: Map<string, string> = new Map()
  private readonly references: Map<ts.Node, string> = new Map()
  private readonly nodes: Map<string, Set<string>> = new Map()
  private readonly pageIds: Map<string, Set<string>> = new Map()
  private readonly components: Map<string, string> = new Map()
  /**
   * @need implementation: impl-asset-build
   */
  private readonly submission: readonly string[]
  private readonly root: string
  /**
   * @throws {ResourceError} 重复注册或资源越界。
   * @throws {import('./AssetConfig.ts').AssetError} 工作区或图片配置无效。
   * @throws {OutputConflict} 静态资源与页面输出冲突。
   */
  public constructor(private readonly project: AuthorProject) {
    this.root = dirname(project.target)
    this.configuration = new MakerConfiguration(this.root)
    this.paths = this.scan(resolve(this.root, 'assets')).sort()
    this.build = new AssetBuild(this.root, this.paths, this.configuration.keep)
    // 提审资料位于游戏根目录，keep 以 assets/ 为基准。原图随发布配置交付。
    this.submission = this.scan(resolve(this.root, 'submission')).filter((file: string): boolean =>
      this.build.kept('../submission/' + file),
    )
    const pages: string[] = project.inputs(true).sort()
    this.checkOutputs(pages)
    this.tree = this.indexAssets(this.paths, '', '    ')
    const components: string = resolve(project.root, 'components')
    for (const file of pages) {
      if (project.outside(components, file)) continue
      const name: string = basename(file, '.tsx')
      if (this.components.has(name)) throw new ResourceError(name, '重复的组件名')
      this.components.set(name, project.uiResource(file))
    }
  }
  /** @throws {OutputConflict} 静态资源与页面共用 Maker 的 assets 目录。 */
  private checkOutputs(pages: readonly string[]): void {
    const outputs: OutputPaths = this.outputs
    for (const page of pages) {
      if (this.project.outside(this.project.root, page)) continue
      outputs.add(
        relative(this.root, page).split(sep).join('/'),
        'assets/' + this.project.uiResource(page),
      )
    }
    for (const path of this.paths) {
      const file: string = 'assets/' + path
      const lower: string = path.toLowerCase()
      if (lower.startsWith('ui/') && lower.endsWith('.ui.json')) {
        const advice: string = '请重命名静态资源，避免使用 .ui.json 后缀，更新引用后重新构建。'
        outputs.add(file, file, advice)
        throw new OutputConflict(
          file,
          file + ' → build-artifacts/' + file + ' 占用 TSX 页面保留路径。' + advice,
        )
      }
      outputs.add(file, file)
    }
  }
  /** @throws {ResourceError} 拒绝链接资源。 */
  private scan(directory: string): string[] {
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
      const code: number = Option.getOrThrow(Option.fromUndefinedOr(character.codePointAt(0)))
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
    const file: string = Option.getOrThrow(Option.fromUndefinedOr(parts.pop()))
    return [...parts.map(StaticResources.identifier), StaticResources.fileName(file)].join('.')
  }
  private indexAssets(files: readonly string[], prefix: string, indent: string): z.util.JSONType {
    const groups: Map<string, string[]> = Map.groupBy(files, (file: string): string =>
      file.slice(prefix.length).split('/', 1).join(''),
    )
    const entries: Map<string, z.util.JSONType> = new Map()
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
    return Object.fromEntries(entries)
  }
  public pathFor(member: string): Option.Option<string> {
    return Option.fromUndefinedOr(this.files.get(member))
  }
  public reference(node: ts.Node): Option.Option<string> {
    return Option.map(Option.fromUndefinedOr(this.references.get(node)), (file: string): string =>
      this.build.target(file),
    )
  }
  private isResource(specifier: string): boolean {
    const extension: string = extname(specifier).toLowerCase()
    return (
      (specifier.startsWith('./') || specifier.startsWith('../')) &&
      extension !== '' &&
      !['.ts', '.tsx', '.js', '.jsx', '.mts', '.cts', '.cjs', '.mjs', '.lua'].includes(extension)
    )
  }
  public synchronize(persist: boolean = true): void {
    const types: string = resolve(this.root, '.maker/types')
    const lines: string[] = ["declare module 'maker/assets' {", '  export const assets: {']
    lines.push(...this.declarations, '  }', '}')
    this.nodes.clear()
    for (const file of this.project.inputs(true)) {
      const ids: Set<string> = new Set()
      this.pageIds.set(resolve(file), ids)
      const source: ts.SourceFile = this.project.page(file)
      const visit: (node: ts.Node) => void = (node: ts.Node): void => {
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
        'declare function ' + name + '(props: MakerWidgetProps & MakerContainer): MakerUiPage',
      )
    const file: string = resolve(types, 'maker-resources.d.ts')
    const declarations: string = lines.join('\n') + '\n'
    if (!persist) {
      this.project.virtualSources.set(
        file,
        ts.createSourceFile(file, declarations, ts.ScriptTarget.Latest, true),
      )
      return
    }
    BuildOutput.writeChanged(file, Buffer.from(declarations))
    const registry: string =
      JSON.stringify(
        { assets: this.paths, members: this.tree, components: Object.fromEntries(this.components) },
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
      const literal: Option.Option<ts.StringLiteral> = this.attributeText(prop)
      if (Option.isNone(literal)) continue
      const value: ts.StringLiteral = literal.value
      collect(value.text)
      const kinds: Set<string> = this.nodes.get(value.text) ?? new Set()
      kinds.add(
        'MakerRuntime' +
          (tag === 'Button' || tag === 'Label' || tag === 'TextField' || tag === 'Spine'
            ? tag
            : 'Widget'),
      )
      this.nodes.set(value.text, kinds)
    }
  }
  private attributeText(attr: ts.JsxAttribute): Option.Option<ts.StringLiteral> {
    const init: Option.Option<ts.JsxAttributeValue> = Option.fromUndefinedOr(attr.initializer)
    if (Option.isNone(init)) return Option.none()
    const expr: Option.Option<ts.Node> = ts.isJsxExpression(init.value)
      ? Option.fromUndefinedOr(init.value.expression)
      : init
    return Option.isSome(expr) && ts.isStringLiteral(expr.value)
      ? Option.some(expr.value)
      : Option.none()
  }
  /**
   * @throws {OutputConflict} 图片转换后输出路径冲突。
   * @throws {import('./AssetConfig.ts').AssetError} 依赖文件解析失败。
   * @need implementation: impl-author-types
   */
  public pageDiagnostics(program: ts.Program): ts.Diagnostic[] {
    const errors: ts.Diagnostic[] = []
    const checker: ts.TypeChecker = program.getTypeChecker()
    const visit: (node: ts.Node) => void = (node: ts.Node): void => {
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
        const id: Option.Option<ts.Expression> = Option.fromUndefinedOr(node.arguments[0])
        const page: Option.Option<string> = this.loadedPage(node.expression.expression, checker)
        if (
          Option.isSome(id) &&
          ts.isStringLiteral(id.value) &&
          Option.isSome(page) &&
          this.pageIds.get(page.value)?.has(id.value.text) === false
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
    for (const file of program.getSourceFiles()) if (!file.isDeclarationFile) visit(file)
    if (errors.length === 0) {
      this.build.plan(this.references.values())
      errors.push(...this.textureDiagnostics(program, checker))
      for (const [source, target] of this.build.outputs)
        if (source !== target) this.outputs.add('assets/' + source, 'assets/' + target)
    }
    return errors
  }
  /**
   * @need implementation: impl-text-overflow-lint
   */
  private textureDiagnostics(program: ts.Program, checker: ts.TypeChecker): ts.Diagnostic[] {
    const errors: ts.Diagnostic[] = []
    const inspect: (value: ts.Expression) => void = (value: ts.Expression): void => {
      const type: ts.Type = checker.getTypeAtLocation(value)
      const paths: Set<string> = new Set()
      for (const variant of type.isUnion() ? type.types : [type]) {
        for (const part of variant.isIntersection() ? variant.types : [variant])
          if (part.isStringLiteral()) paths.add(part.value)
      }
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
    const visit: (node: ts.Node) => void = (node: ts.Node): void => {
      if (ts.isJsxAttribute(node)) this.textureAttribute(node, inspect)
      if (
        ts.isPropertyAssignment(node) &&
        StaticResources.images.has(node.name.getText()) &&
        this.isAsset(node.initializer, checker)
      )
        inspect(node.initializer)
      if (ts.isCallExpression(node)) this.textureCall(node, checker, inspect)
      ts.forEachChild(node, visit)
    }
    for (const file of program.getSourceFiles()) if (!file.isDeclarationFile) visit(file)
    return errors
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
  private textureAttribute(node: ts.JsxAttribute, inspect: (arg: ts.Expression) => void): void {
    if (
      Predicate.isUndefined(node.initializer) ||
      !ts.isJsxExpression(node.initializer) ||
      Predicate.isUndefined(node.initializer.expression)
    )
      return
    const key: string = node.name.getText()
    const value: ts.Expression = node.initializer.expression
    if (key === 'variantBackgroundImage' && ts.isObjectLiteralExpression(value)) {
      for (const prop of value.properties)
        if (ts.isPropertyAssignment(prop)) inspect(prop.initializer)
    } else if (
      StaticResources.images.has(key) ||
      (key === 'src' && node.parent.parent.tagName.getText() === 'Avatar')
    )
      inspect(value)
  }
  private textureCall(
    node: ts.CallExpression,
    checker: ts.TypeChecker,
    inspect: (arg: ts.Expression) => void,
  ): void {
    if (!ts.isPropertyAccessExpression(node.expression)) return
    const name: string = node.expression.name.text
    const first: Option.Option<ts.Expression> = Option.fromUndefinedOr(node.arguments[0])
    if (Option.isNone(first)) return
    if (name === 'SetBackgroundImage' && this.isAsset(first.value, checker)) inspect(first.value)
    const second: Option.Option<ts.Expression> = Option.fromUndefinedOr(node.arguments[1])
    if (
      Option.isNone(second) ||
      !StaticResources.resourceMethods.has(name) ||
      !ts.isStringLiteral(first.value) ||
      first.value.text !== 'Texture2D'
    )
      return
    const signature: Option.Option<ts.SignatureDeclaration> = Option.fromUndefinedOr(
      checker.getResolvedSignature(node)?.getDeclaration(),
    )
    if (
      Option.isSome(signature) &&
      basename(signature.value.getSourceFile().fileName) === 'ResourceCache.d.ts'
    )
      inspect(second.value)
  }
  private assetDiagnostics(node: ts.Identifier, checker: ts.TypeChecker): ts.Diagnostic[] {
    const symbol: Option.Option<ts.Symbol> = Option.fromUndefinedOr(
      checker.getSymbolAtLocation(node),
    )
    if (Option.isNone(symbol) || (symbol.value.flags & ts.SymbolFlags.Alias) === 0) return []
    const declaration: Option.Option<ts.Declaration> = Option.fromUndefinedOr(
      symbol.value.declarations?.[0],
    )
    if (Option.isNone(declaration) || !ts.isImportSpecifier(declaration.value)) return []
    const item: ts.Node = declaration.value.parent.parent.parent
    if (
      !ts.isImportDeclaration(item) ||
      !ts.isStringLiteral(item.moduleSpecifier) ||
      item.moduleSpecifier.text !== 'maker/assets' ||
      declaration.value.isTypeOnly ||
      declaration.value.parent.parent.phaseModifier === ts.SyntaxKind.TypeKeyword
    )
      return []
    const keys: string[] = []
    let current: ts.Expression = node
    while (ts.isPropertyAccessExpression(current.parent) && current.parent.expression === current) {
      keys.push(current.parent.name.text)
      current = current.parent
      const path: Option.Option<string> = this.pathFor(keys.join('.'))
      if (Option.isSome(path)) {
        this.references.set(current, path.value)
        return []
      }
    }
    return [this.diagnostic(current, '请用静态成员引用已登记的文件资源 ' + current.getText())]
  }
  private isAsset(node: ts.Expression, checker: ts.TypeChecker): boolean {
    const type: ts.Type = checker.getTypeAtLocation(node)
    const brand: Option.Option<ts.Symbol> = Option.fromUndefinedOr(
      checker.resolveName('MakerAsset', node, ts.SymbolFlags.Type, false),
    )
    return (
      Option.isSome(brand) &&
      (type.flags & ts.TypeFlags.Any) === 0 &&
      checker.isTypeAssignableTo(type, checker.getDeclaredTypeOfSymbol(brand.value))
    )
  }
  private callDiagnostics(node: ts.CallExpression, checker: ts.TypeChecker): ts.Diagnostic[] {
    const signature: Option.Option<ts.SignatureDeclaration> = Option.fromUndefinedOr(
      checker.getResolvedSignature(node)?.getDeclaration(),
    )
    if (Option.isNone(signature)) return []
    const declaration: ts.SignatureDeclaration = signature.value
    const source: string = declaration.getSourceFile().fileName
    if (source.endsWith('.tsx') && !node.getSourceFile().fileName.endsWith('.tsx'))
      return [this.diagnostic(node.expression, '静态页面请通过 UI.LoadJSON 加载')]
    if (
      !ts.isMethodSignature(declaration) ||
      !ts.isInterfaceDeclaration(declaration.parent) ||
      declaration.parent.name.text !== 'ResourceCache' ||
      basename(source) !== 'ResourceCache.d.ts'
    )
      return []
    const method: string = declaration.name.getText()
    if (!StaticResources.fileMethods.has(method) && !StaticResources.resourceMethods.has(method))
      return []
    const argument: Option.Option<ts.Expression> = Option.fromUndefinedOr(
      StaticResources.fileMethods.has(method) ? node.arguments[0] : node.arguments[1],
    )
    if (Option.isNone(argument) || this.isAsset(argument.value, checker)) return []
    return [this.diagnostic(argument.value, method + ' 的文件资源须从 maker/assets 静态索引取值')]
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
      const bindings: Option.Option<ts.NamedImportBindings> = Option.fromUndefinedOr(
        item.importClause?.namedBindings,
      )
      if (
        item.importClause?.phaseModifier !== ts.SyntaxKind.TypeKeyword &&
        (Option.isNone(bindings) || !ts.isNamedImports(bindings.value))
      )
        return [this.diagnostic(spec, '请从 maker/assets 具名导入 assets')]
    }
    if (!this.isResource(spec.text)) return []
    return [this.diagnostic(spec, '文件资源请通过 maker/assets 静态索引引用 ' + spec.text)]
  }
  private loadedPage(receiver: ts.Expression, checker: ts.TypeChecker): Option.Option<string> {
    const declaration: Option.Option<ts.Declaration> = Option.fromUndefinedOr(
      checker.getSymbolAtLocation(receiver)?.valueDeclaration,
    )
    const expr: Option.Option<ts.Expression> =
      Option.isSome(declaration) && ts.isVariableDeclaration(declaration.value)
        ? Option.fromUndefinedOr(declaration.value.initializer)
        : Option.some(receiver)
    if (
      Option.isNone(expr) ||
      !ts.isCallExpression(expr.value) ||
      !ts.isPropertyAccessExpression(expr.value.expression) ||
      expr.value.expression.name.text !== 'LoadJSON'
    )
      return Option.none()
    const arg: Option.Option<ts.Expression> = Option.fromUndefinedOr(expr.value.arguments[0])
    if (Option.isNone(arg)) return Option.none()
    const symbol: Option.Option<ts.Symbol> = Option.fromUndefinedOr(
      checker.getSymbolAtLocation(arg.value),
    )
    if (Option.isNone(symbol) || (symbol.value.flags & ts.SymbolFlags.Alias) === 0)
      return Option.none()
    return Option.map(
      Option.fromUndefinedOr(checker.getAliasedSymbol(symbol.value).declarations?.[0]),
      (item: ts.Declaration): string => resolve(item.getSourceFile().fileName),
    )
  }
  public registrations(): string {
    if (this.components.size === 0) return ''
    const lines: string[] = ['local ____loader = require("urhox-libs/UI/Core/UILoader")']
    for (const [name, path] of this.components)
      lines.push(
        '____loader.RegisterComponent(' + JSON.stringify(name) + ', ' + JSON.stringify(path) + ')',
      )
    return lines.join('\n') + '\n'
  }
  /** @throws {ResourceError} 同步前拒绝链接，避免清理越界。 */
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

  /** @throws {ResourceError} 待清理目录含符号链接。 */
  private obsolete(targets: ReadonlySet<string>): string[] {
    const root: string = this.project.target
    const stale: string[] = []
    for (const folder of ['scripts', 'assets', '.project/submission'])
      stale.push(...this.collectStale(resolve(root, folder), targets))
    for (const name of MakerConfiguration.voices) {
      const file: string = resolve(root, '.project', name)
      for (const path of [file, file + '.meta'])
        if (!targets.has(path) && existsSync(path)) stale.push(path)
    }
    return stale
  }

  private removeOutput(output: string): void {
    unlinkSync(output)
    let directory: string = dirname(output)
    while (directory !== this.project.target && readdirSync(directory).length === 0) {
      rmdirSync(directory)
      directory = dirname(directory)
    }
  }

  /**
   * @throws {ResourceError} 清理或写入的目标路径越界。
   * @need implementation: impl-build-output-sync
   * @need implementation: impl-maker-workspace-commands
   */
  public copy(compiled: ReadonlyMap<string, string>): void {
    const root: string = this.project.target
    const files: Map<string, () => Buffer> = new Map()
    for (const [path, contents] of compiled) files.set(path, (): Buffer => Buffer.from(contents))
    for (const [name, contents] of this.configuration.documents(this.build.groups))
      files.set(resolve(root, '.project', name), (): Buffer => Buffer.from(contents))
    for (const name of MakerConfiguration.voices) {
      const source: string = resolve(this.root, '.project', name)
      if (existsSync(source))
        files.set(resolve(root, '.project', name), (): Buffer => readFileSync(source))
    }
    for (const file of this.submission)
      files.set(resolve(root, '.project/submission', file), (): Buffer =>
        readFileSync(resolve(this.root, 'submission', file)),
      )
    for (const [source, path] of this.build.outputs)
      files.set(resolve(root, 'assets', path), (): Buffer => readFileSync(this.build.input(source)))
    const targets: Set<string> = new Set([resolve(root, 'scripts/.luarc.json')])
    for (const path of files.keys()) {
      this.verifyTarget(path)
      targets.add(path)
      targets.add(path + '.meta')
    }
    const stale: string[] = this.obsolete(targets)
    for (const path of stale) this.verifyTarget(path)
    for (const path of stale) this.removeOutput(path)
    for (const [path, contents] of files) BuildOutput.writeChanged(path, contents())
    this.build.summarize()
  }
  /** @throws {ResourceError} 禁止写入链接目标。 */
  public verifyTarget(file: string): void {
    if (this.project.outside(this.project.target, file)) throw new ResourceError(file, '越界产物')
    let path: string = file
    while (!this.project.outside(this.project.target, path)) {
      if (existsSync(path) && lstatSync(path).isSymbolicLink())
        throw new ResourceError(path, '产物路径不能是链接')
      path = dirname(path)
    }
  }
}
