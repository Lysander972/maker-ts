import { Option } from 'effect'
import { resolve } from 'node:path'
import { Record as Dictionary } from 'effect'
import ts from 'typescript'
import { z } from 'zod'
import { AuthorProject } from './AuthorProject.ts'

export interface UiJsonFile {
  readonly path: string
  readonly contents: string
}
export interface UiIssue {
  readonly file: string
  readonly line: number
  readonly column: number
  readonly message: string
}
export interface UiTsxResult {
  readonly issues: readonly UiIssue[]
  readonly files: readonly UiJsonFile[]
  readonly diagnostics: readonly string[]
}

interface DocumentIds {
  readonly assets: Option.Option<string>
  readonly values: Set<string>
}
class LayoutError extends Error {
  private readonly sourcePosition: string
  public constructor(file: string, location: string, message: string) {
    const sourcePosition: string = file + ':' + location
    super(sourcePosition + ' ' + message)
    this.sourcePosition = sourcePosition
    this.name = 'LayoutError'
  }
  public get location(): string {
    return this.sourcePosition
  }
}

// @need implementation: impl-tsx-ui-json-transpiler
export class UiTsxCompiler {
  public readonly references: Map<string, string[]> = new Map()
  private readonly bindings: string[] = []
  private readonly schema: z.ZodType<Record<string, z.util.JSONType>> = z.record(
    z.string(),
    z.json(),
  )
  public importTsx(
    text: string,
    file: string,
    sourceRoot: string,
    uiRelative: string,
    assets: ReadonlySet<string>,
  ): UiJsonFile {
    return {
      path: resolve(sourceRoot, uiRelative.slice(0, -8) + '.tsx'),
      contents: this.toTsx(text, file, assets),
    }
  }
  public compile(configFile: string): UiTsxResult {
    const project: AuthorProject = new AuthorProject(configFile)
    const program: ts.Program = ts.createProgram(
      project.config.fileNames,
      project.config.options,
      project.luaHost(project.config.options),
    )
    const errors: readonly ts.Diagnostic[] = program.getSyntacticDiagnostics()
    if (errors.length > 0)
      return {
        files: [],
        issues: [],
        diagnostics: errors.map((error: ts.Diagnostic): string =>
          ts.flattenDiagnosticMessageText(error.messageText, '\n'),
        ),
      }
    return this.compileProgram(project, program)
  }
  public compileProgram(project: AuthorProject, program: ts.Program): UiTsxResult {
    const files: UiJsonFile[] = []
    const issues: UiIssue[] = []
    for (const file of project.inputs(true)) {
      if (project.outside(project.root, file)) {
        issues.push({ file, line: 1, column: 1, message: '超出源码根目录' })
        continue
      }
      try {
        files.push({
          path: resolve(project.target, 'assets', project.uiResource(file)),
          contents: this.toJsonSource(
            Option.getOrThrow(Option.fromUndefinedOr(program.getSourceFile(file))),
          ),
        })
        this.references.set(project.uiResource(file).slice(3), [...this.bindings])
      } catch (error: unknown) {
        if (error instanceof LayoutError) {
          const parts: string[] = error.location.slice(file.length + 1).split(':')
          issues.push({
            file,
            line: Number(parts[0]),
            column: Number(parts[1]),
            message: error.message.slice(error.location.length + 1),
          })
        } else {
          throw error
        }
      }
    }
    return {
      files,
      issues,
      diagnostics: issues.map(
        (issue: UiIssue): string =>
          issue.file + ':' + String(issue.line) + ':' + String(issue.column) + ' ' + issue.message,
      ),
    }
  }

  /** @throws {LayoutError} 静态页面语法或属性非法。 */
  public toJson(text: string, file: string): string {
    this.bindings.length = 0
    const source: ts.SourceFile = ts.createSourceFile(
      file,
      text,
      ts.ScriptTarget.Latest,
      true,
      ts.ScriptKind.TSX,
    )
    const result: ts.TranspileOutput = ts.transpileModule(text, {
      fileName: file,
      reportDiagnostics: true,
      compilerOptions: { jsx: ts.JsxEmit.Preserve },
    })
    const first: Option.Option<ts.Diagnostic> = Option.fromUndefinedOr(result.diagnostics?.[0])
    if (Option.isSome(first)) {
      const error: ts.Diagnostic = first.value
      const point: ts.LineAndCharacter = source.getLineAndCharacterOfPosition(
        z.number().parse(error.start),
      )
      throw new LayoutError(
        file,
        String(point.line + 1) + ':' + String(point.character + 1),
        ts.flattenDiagnosticMessageText(error.messageText, '\n'),
      )
    }
    return this.toJsonSource(source)
  }
  private toJsonSource(source: ts.SourceFile): string {
    this.bindings.length = 0
    const assets: Option.Option<string> = this.assetImport(source)
    const entry: Option.Option<ts.Statement> = Option.fromUndefinedOr(source.statements.at(-1))
    if (Option.isNone(entry)) throw this.invalid(source, '缺少根节点')
    const statement: ts.Statement = entry.value
    if (
      source.statements.length !== (Option.isSome(assets) ? 2 : 1) ||
      !ts.isExportAssignment(statement) ||
      statement.isExportEquals === true
    )
      throw this.invalid(source, 'TSX 页面必须用 export default 导出一个静态根节点')
    let root: ts.Expression = statement.expression
    while (ts.isParenthesizedExpression(root)) root = root.expression
    const data: z.util.JSONType = this.element(root, { values: new Set(), assets }, '$')
    return JSON.stringify(data, null, 2) + '\n'
  }
  private assetImport(source: ts.SourceFile): Option.Option<string> {
    const first: Option.Option<ts.Statement> = Option.fromUndefinedOr(source.statements[0])
    if (Option.isNone(first) || !ts.isImportDeclaration(first.value)) return Option.none()
    const spec: ts.Expression = first.value.moduleSpecifier
    if (!ts.isStringLiteral(spec) || spec.text !== 'maker/assets') return Option.none()
    const bindings: Option.Option<ts.NamedImportBindings> = Option.fromUndefinedOr(
      first.value.importClause?.namedBindings,
    )
    if (
      Option.isNone(bindings) ||
      !ts.isNamedImports(bindings.value) ||
      bindings.value.elements.length !== 1
    )
      return Option.none()
    return Option.map(
      Option.fromUndefinedOr(bindings.value.elements[0]),
      (entry: ts.ImportSpecifier): string => entry.name.text,
    )
  }
  /** @throws {LayoutError} 节点无法映射。 */
  private element(node: ts.Node, ids: DocumentIds, path: string): z.util.JSONType {
    if (!ts.isJsxElement(node) && !ts.isJsxSelfClosingElement(node))
      throw this.invalid(node, '仅接受静态标签')
    const tag: ts.JsxOpeningLikeElement = ts.isJsxElement(node) ? node.openingElement : node
    if (!ts.isIdentifier(tag.tagName) || Option.isSome(Option.fromUndefinedOr(tag.typeArguments)))
      throw this.invalid(tag, '无效的 Maker 组件')
    const fields: Map<string, z.util.JSONType> = new Map()
    fields.set('type', tag.tagName.text)
    for (const attr of tag.attributes.properties) {
      if (
        !ts.isJsxAttribute(attr) ||
        !ts.isIdentifier(attr.name) ||
        attr.name.text === 'children' ||
        fields.has(attr.name.text)
      )
        throw this.invalid(attr, '非法或重复属性')
      const value: z.util.JSONType = this.attribute(attr, ids.assets, path + '.' + attr.name.text)
      this.checkEvent(attr, attr.name.text, value)
      if (attr.name.text === 'id') this.register(value, ids, attr)
      fields.set(attr.name.text, value)
    }
    if (ts.isJsxElement(node)) fields.set('children', this.children(node, ids, path))
    return Object.fromEntries(fields)
  }
  private children(node: ts.JsxElement, ids: DocumentIds, path: string): z.util.JSONType[] {
    const children: z.util.JSONType[] = []
    for (const child of node.children) {
      if (ts.isJsxText(child) && child.text.trim() === '') continue
      children.push(this.element(child, ids, path + '.children[' + String(children.length) + ']'))
    }
    return children
  }
  private attribute(
    attr: ts.JsxAttribute,
    assets: Option.Option<string>,
    path: string,
  ): z.util.JSONType {
    const initial: Option.Option<ts.JsxAttributeValue> = Option.fromUndefinedOr(attr.initializer)
    if (Option.isNone(initial)) return true
    const init: ts.JsxAttributeValue = initial.value
    if (ts.isStringLiteral(init)) return init.text
    if (ts.isJsxExpression(init)) {
      const expr: Option.Option<ts.Expression> = Option.fromUndefinedOr(init.expression)
      if (Option.isSome(expr)) {
        const value: ts.Expression = expr.value
        if (
          ts.isElementAccessExpression(value) &&
          ts.isIdentifier(value.expression) &&
          Option.contains(assets, value.expression.text) &&
          ts.isStringLiteral(value.argumentExpression)
        ) {
          this.bindings.push(path)
          return value.argumentExpression.text
        }
        return this.literal(value)
      }
    }
    throw this.invalid(attr, '需要静态属性值')
  }
  private literal(value: ts.Expression): z.util.JSONType {
    if (ts.isStringLiteral(value)) return value.text
    if (ts.isNumericLiteral(value)) return this.number(value)
    if (
      ts.isPrefixUnaryExpression(value) &&
      value.operator === ts.SyntaxKind.MinusToken &&
      ts.isNumericLiteral(value.operand)
    )
      return -this.number(value.operand)
    if (value.kind === ts.SyntaxKind.TrueKeyword) return true
    if (value.kind === ts.SyntaxKind.FalseKeyword) return false
    if (value.kind === ts.SyntaxKind.NullKeyword) return null
    if (ts.isArrayLiteralExpression(value))
      return value.elements.map((item: ts.Expression): z.util.JSONType => this.literal(item))
    if (ts.isObjectLiteralExpression(value)) return this.object(value)
    throw this.invalid(value, '不接受动态表达式')
  }
  private number(value: ts.NumericLiteral): number {
    const n: number = Number(value.text)
    if (!Number.isFinite(n)) throw this.invalid(value, '数值超出范围')
    return n
  }
  private object(value: ts.ObjectLiteralExpression): z.util.JSONType {
    const fields: Map<string, z.util.JSONType> = new Map()
    for (const property of value.properties) {
      if (
        !ts.isPropertyAssignment(property) ||
        (!ts.isIdentifier(property.name) && !ts.isStringLiteral(property.name)) ||
        fields.has(property.name.text)
      )
        throw this.invalid(property, '需要唯一静态属性')
      const item: z.util.JSONType = this.literal(property.initializer)
      this.checkEvent(property, property.name.text, item)
      fields.set(property.name.text, item)
    }
    return Object.fromEntries(fields)
  }
  private checkEvent(node: ts.Node, key: string, value: z.util.JSONType): void {
    if (
      key.startsWith('on') &&
      key.length > 2 &&
      key.charAt(2) !== key.charAt(2).toLowerCase() &&
      (typeof value !== 'string' || !value.startsWith('$') || !this.validName(value.slice(1)))
    )
      throw this.invalid(node, '事件引用须为 $处理器名')
  }
  private register(value: z.util.JSONType, ids: DocumentIds, node: ts.Node): void {
    if (typeof value !== 'string' || value.trim() === '' || ids.values.has(value))
      throw this.invalid(node, 'id 必须是文档内唯一的非空字符串')
    ids.values.add(value)
  }
  /** @throws {LayoutError} 返回文件位置和失败原因。 */
  private invalid(node: ts.Node, message: string): LayoutError {
    const source: ts.SourceFile = node.getSourceFile()
    const p: ts.LineAndCharacter = source.getLineAndCharacterOfPosition(node.getStart(source))
    return new LayoutError(
      source.fileName,
      String(p.line + 1) + ':' + String(p.character + 1),
      message,
    )
  }
  /** @throws {LayoutError} JSON 结构不符合静态 UI 契约。 */
  public toTsx(text: string, file: string, assets: ReadonlySet<string> = new Set()): string {
    const data: z.util.JSONType = z.json().parse(JSON.parse(text))
    const references: ResourceReferences = { assets, used: new Set() }
    const body: string = this.print(data, 0, file, '$', references)
    const output: string =
      (references.used.size > 0 ? "import { assets } from 'maker/assets'\n" : '') +
      'export default ' +
      body +
      '\n'
    this.toJson(output, file + '.tsx')
    return output
  }
  /** @throws {LayoutError} 非法组件、属性或子树。 */
  private print(
    data: z.util.JSONType,
    depth: number,
    file: string,
    path: string,
    references: ResourceReferences,
  ): string {
    const node: Record<string, z.util.JSONType> = this.schema.parse(data)
    if (typeof node.type !== 'string' || !this.validName(node.type))
      throw new LayoutError(file, path + '.type', '非法组件名')
    const indent: string = '  '.repeat(depth)
    let start: string = indent + '<' + node.type
    for (const [key, value] of Dictionary.toEntries(node)) {
      if (key === 'children' || key === 'type') continue
      if (!this.validName(key)) throw new LayoutError(file, path, '非法属性名 ' + key)
      const asset: boolean = typeof value === 'string' && references.assets.has(path + '.' + key)
      if (asset) references.used.add(path + '.' + key)
      start +=
        ' ' +
        key +
        '={' +
        (asset ? 'assets[' + JSON.stringify(value) + ']' : JSON.stringify(value)) +
        '}'
    }
    if (Option.isNone(Option.fromUndefinedOr(node.children))) return start + ' />'
    if (!Array.isArray(node.children)) throw new LayoutError(file, path + '.children', '需要数组')
    const lines: string[] = [start + '>']
    for (const [index, child] of node.children.entries())
      lines.push(
        this.print(child, depth + 1, file, path + '.children[' + String(index) + ']', references),
      )
    lines.push(indent + '</' + node.type + '>')
    return lines.join('\n')
  }
  private validName(key: string): boolean {
    const chars: string[] = Array.from(key)
    return (
      chars.length > 0 &&
      chars.every((c: string, i: number): boolean =>
        i === 0
          ? ts.isIdentifierStart(
              Option.getOrThrow(Option.fromUndefinedOr(c.codePointAt(0))),
              ts.ScriptTarget.Latest,
            )
          : ts.isIdentifierPart(
              Option.getOrThrow(Option.fromUndefinedOr(c.codePointAt(0))),
              ts.ScriptTarget.Latest,
            ),
      )
    )
  }
}
interface ResourceReferences {
  readonly assets: ReadonlySet<string>
  readonly used: Set<string>
}
