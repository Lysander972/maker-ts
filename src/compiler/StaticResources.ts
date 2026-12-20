import {
  existsSync,
  mkdirSync,
  readdirSync,
  writeFileSync,
  copyFileSync,
  lstatSync,
  readFileSync,
  unlinkSync,
} from 'node:fs'
import { Option } from 'effect'
import ts from 'typescript'
import { z } from 'zod'
import { basename, dirname, extname, relative, resolve, sep } from 'node:path'
import type { AuthorProject } from './AuthorProject.ts'

class ResourceError extends Error {
  private readonly path: string
  public constructor(path: string, message: string) {
    super(path + ' ' + message)
    this.path = path
    this.name = 'ResourceError'
  }
  public get location(): string {
    return this.path
  }
}
// @need implementation: impl-author-projection
export class StaticResources {
  public readonly paths: readonly string[]
  private readonly sources: Map<string, string> = new Map()
  private readonly names: Map<string, string> = new Map()
  private readonly nodes: Map<string, Set<string>> = new Map()
  private readonly pageIds: Map<string, Set<string>> = new Map()
  private readonly components: Map<string, string> = new Map()
  private readonly directory: string
  private readonly root: string
  /** @throws {ResourceError} 重复注册或资源越界。 */
  public constructor(private readonly project: AuthorProject) {
    this.root = dirname(project.target)
    this.directory = resolve(this.root, 'assets')
    this.scan()
    this.collectImports()
    this.paths = Array.from(this.sources.keys()).sort()
    for (const [name, file] of this.sources) this.names.set(file, name)
    const components: string = resolve(project.root, 'components')
    for (const file of project.inputs(true).sort()) {
      if (project.outside(components, file)) continue
      const name: string = basename(file, '.tsx')
      if (this.components.has(name)) throw new ResourceError(name, '重复的组件名')
      this.components.set(name, project.uiResource(file))
    }
  }
  /** @throws {ResourceError} 拒绝链接资源。 */
  private scan(): void {
    if (!existsSync(this.directory)) return
    if (lstatSync(this.directory).isSymbolicLink())
      throw new ResourceError(this.directory, '资源目录不能是链接')
    for (const entry of readdirSync(this.directory, { recursive: true, withFileTypes: true })) {
      const path: string = relative(this.directory, resolve(entry.parentPath, entry.name))
        .split(sep)
        .join('/')
      if (entry.isSymbolicLink()) throw new ResourceError(path, '资源不能通过链接越界')
      if (entry.isFile()) {
        if (path.toLowerCase().endsWith('.lua')) continue
        if (path.endsWith('.ui.json') && path.startsWith('ui/'))
          throw new ResourceError(path, '页面由 TSX 生成')
        this.sources.set(path, resolve(entry.parentPath, entry.name))
      }
    }
  }
  /** @throws {ResourceError} 资源不能越过源码目录或覆盖另一份资源。 */
  private collectImports(): void {
    for (const file of [...this.project.inputs(false), ...this.project.inputs(true)]) {
      if (file.endsWith('.d.ts')) continue
      const source: string = readFileSync(file, 'utf8')
      for (const ref of ts.preProcessFile(source, true, true).importedFiles) {
        if (!this.isResource(ref.fileName)) continue
        const absolute: string = resolve(dirname(file), ref.fileName)
        if (
          this.project.outside(this.project.root, absolute) ||
          !this.project.outside(this.project.target, absolute) ||
          !this.project.outside(this.directory, absolute)
        )
          continue
        this.addLocal(absolute)
      }
    }
  }
  /** @throws {ResourceError} 源码目录中的资源与 assets 共享输出路径。 */
  private addLocal(file: string): void {
    if (!existsSync(file)) return
    const name: string = relative(this.project.root, file).split(sep).join('/')
    if (this.sources.get(name) === file) return
    if (this.sources.has(name) || name.endsWith('.ui.json'))
      throw new ResourceError(name, '资源输出路径冲突')
    let current: string = file
    while (!this.project.outside(this.project.root, current)) {
      if (lstatSync(current).isSymbolicLink()) throw new ResourceError(file, '资源不能通过链接越界')
      current = dirname(current)
    }
    if (lstatSync(file).isFile()) this.sources.set(name, file)
  }
  private isResource(specifier: string): boolean {
    const extension: string = extname(specifier).toLowerCase()
    return (
      (specifier.startsWith('./') || specifier.startsWith('../')) &&
      extension !== '' &&
      !['.ts', '.tsx', '.js', '.jsx', '.mts', '.cts', '.cjs', '.mjs', '.lua'].includes(extension)
    )
  }
  public importPath(item: ts.ImportDeclaration): Option.Option<string> {
    const spec: ts.Expression = item.moduleSpecifier
    if (!ts.isStringLiteral(spec) || !this.isResource(spec.text)) return Option.none()
    const file: string = resolve(dirname(item.getSourceFile().fileName), spec.text)
    return Option.fromUndefinedOr(this.names.get(file))
  }
  public sourcePath(name: string): string {
    return Option.getOrThrow(Option.fromUndefinedOr(this.sources.get(name)))
  }
  public synchronize(): void {
    const types: string = resolve(this.root, '.maker/types')
    mkdirSync(types, { recursive: true })
    const lines: string[] = ["declare module 'maker/assets' {", '  export const assets: {']
    for (const path of this.paths) {
      const key: string = JSON.stringify(path)
      lines.push('    readonly ' + key + ': ' + key)
    }
    lines.push('  }', '}')
    const modules: Set<string> = new Set()
    for (const name of this.paths) {
      const file: string = this.sourcePath(name)
      const suffix: string = this.project.outside(this.directory, file)
        ? basename(name)
        : 'assets/' + name
      modules.add(
        'declare module ' +
          JSON.stringify('*/' + suffix) +
          ' { const path: string; export default path }',
      )
    }
    lines.push(...modules)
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
    writeFileSync(resolve(types, 'maker-resources.d.ts'), lines.join('\n') + '\n')
    writeFileSync(
      resolve(types, 'maker-registry.json'),
      JSON.stringify(
        { assets: this.paths, components: Object.fromEntries(this.components) },
        null,
        2,
      ) + '\n',
    )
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
          (tag === 'Button' || tag === 'Label' || tag === 'TextField' ? tag : 'Widget'),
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
  // @need implementation: impl-author-types
  public pageDiagnostics(program: ts.Program): ts.Diagnostic[] {
    const errors: ts.Diagnostic[] = []
    const checker: ts.TypeChecker = program.getTypeChecker()
    const visit: (node: ts.Node) => void = (node: ts.Node): void => {
      if (ts.isImportDeclaration(node)) errors.push(...this.importDiagnostics(node))
      if (ts.isCallExpression(node) && !node.getSourceFile().fileName.endsWith('.tsx')) {
        const declaration: Option.Option<ts.SignatureDeclaration> = Option.fromUndefinedOr(
          checker.getResolvedSignature(node)?.getDeclaration(),
        )
        if (
          Option.isSome(declaration) &&
          declaration.value.getSourceFile().fileName.endsWith('.tsx')
        )
          errors.push(this.diagnostic(node.expression, '静态页面请通过 UI.LoadJSON 加载'))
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
    return errors
  }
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
    if (!ts.isStringLiteral(spec) || !this.isResource(spec.text)) return []
    if (Option.isNone(this.importPath(item)))
      return [this.diagnostic(spec, '未找到静态资源 ' + spec.text)]
    if (
      Option.isNone(Option.fromUndefinedOr(item.importClause?.name)) ||
      Option.isSome(Option.fromUndefinedOr(item.importClause?.namedBindings))
    )
      return [this.diagnostic(item, '静态资源须使用默认导入')]
    return []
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
  public copy(): void {
    const manifest: string = resolve(this.root, '.maker/asset-outputs.json')
    if (existsSync(manifest)) {
      for (const old of z.array(z.string()).parse(JSON.parse(readFileSync(manifest, 'utf8')))) {
        const output: string = resolve(this.project.target, 'assets', old)
        if (
          this.paths.includes(old) ||
          this.project.outside(resolve(this.project.target, 'assets'), output)
        )
          continue
        this.verifyTarget(output)
        if (existsSync(output)) unlinkSync(output)
      }
    }
    const config: string = resolve(this.project.target, '.project/resources.json')
    this.verifyTarget(config)
    mkdirSync(dirname(config), { recursive: true })
    writeFileSync(
      config,
      JSON.stringify({ groups: { default: ['**'] }, preload_groups: ['default'] }, null, 2) + '\n',
    )
    for (const path of this.paths) {
      const target: string = resolve(this.project.target, 'assets', path)
      this.verifyTarget(target)
      mkdirSync(dirname(target), { recursive: true })
      copyFileSync(this.sourcePath(path), target)
    }
    writeFileSync(manifest, JSON.stringify(this.paths, null, 2) + '\n')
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
