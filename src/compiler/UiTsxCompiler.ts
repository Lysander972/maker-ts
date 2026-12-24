import { CompilerError } from './BuildOutput.ts'
import { Option } from 'effect'
import { basename, resolve } from 'node:path'
import { StaticResources } from './StaticResources.ts'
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
  readonly resources: Option.Option<StaticResources>
  readonly values: Set<string>
}
class LayoutError extends CompilerError {
  private readonly sourcePosition: string
  public constructor(file: string, location: string, message: string) {
    const sourcePosition: string = file + ':' + location
    super('LayoutError', sourcePosition + ' ' + message)
    this.sourcePosition = sourcePosition
  }
  public get location(): string {
    return this.sourcePosition
  }
}

/**
 * @need implementation: impl-tsx-ui-json-transpiler
 */
export class UiTsxCompiler {
  public readonly references: Map<string, string[]> = new Map()
  private static readonly handlerTypes: ReadonlyMap<string, string> = new Map([
    ['Button.onClick', 'ButtonClickHandler'],
    ['TextField.onChange', 'TextChangeHandler'],
    ['TextField.onSubmit', 'TextSubmitHandler'],
    ['Slider.onChange', 'SliderChangeHandler'],
    ['Checkbox.onChange', 'CheckboxChangeHandler'],
    ['onPointerDown', 'PointerHandler'],
    ['onPointerUp', 'PointerHandler'],
    ['onPointerMove', 'PointerHandler'],
    ['onPointerCancel', 'PointerHandler'],
  ])
  private readonly events: Map<string, string> = new Map()
  private readonly bindings: string[] = []
  private readonly schema: z.ZodType<Record<string, z.util.JSONType>> = z.record(
    z.string(),
    z.json(),
  )
  /** @throws {LayoutError} UI 文件的节点或引用无法导回。 */
  public importTsx(
    text: string,
    sourceRoot: string,
    uiRelative: string,
    assets: ReadonlySet<string>,
    resources: StaticResources,
  ): UiJsonFile {
    const path: string = resolve(sourceRoot, uiRelative.slice(0, -8) + '.tsx')
    return {
      path,
      contents: this.toTsx(text, path, assets, Option.some(resources)),
    }
  }
  /** @throws {CompilerError} 页面资源或输出路径无效。 */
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
    return this.compileProgram(project, program, new StaticResources(project))
  }
  public compileProgram(
    project: AuthorProject,
    program: ts.Program,
    resources: StaticResources,
  ): UiTsxResult {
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
            Option.some(resources),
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
  public toJson(
    text: string,
    file: string,
    resources: Option.Option<StaticResources> = Option.none(),
  ): string {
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
    return this.toJsonSource(source, resources)
  }
  /** @throws {LayoutError} 页面入口或节点不符合静态布局约束。 */
  private toJsonSource(source: ts.SourceFile, resources: Option.Option<StaticResources>): string {
    this.bindings.length = 0
    this.events.clear()
    const assets: Option.Option<string> = this.imports(source)
    const entry: Option.Option<ts.Statement> = Option.fromUndefinedOr(source.statements.at(-1))
    if (Option.isNone(entry)) throw this.invalid(source, '缺少根节点')
    let root: ts.Expression = this.layout(entry.value)
    while (ts.isParenthesizedExpression(root)) root = root.expression
    const data: z.util.JSONType = this.element(root, { values: new Set(), assets, resources }, '$')
    return JSON.stringify(data, null, 2) + '\n'
  }
  /** @throws {LayoutError} 页面只允许导入类型和静态资源。 */
  private imports(source: ts.SourceFile): Option.Option<string> {
    let table: Option.Option<string> = Option.none()
    for (const item of source.statements.slice(0, -1)) {
      if (ts.isInterfaceDeclaration(item) || ts.isTypeAliasDeclaration(item)) continue
      if (!ts.isImportDeclaration(item) || !ts.isStringLiteral(item.moduleSpecifier))
        throw this.invalid(item, '页面只允许导入、类型声明和静态根节点')
      const clause: Option.Option<ts.ImportClause> = Option.fromUndefinedOr(item.importClause)
      if (Option.isNone(clause)) throw this.invalid(item, '需要类型或资源导入')
      if (clause.value.phaseModifier === ts.SyntaxKind.TypeKeyword) continue
      if (Option.isSome(Option.fromUndefinedOr(clause.value.name)))
        throw this.invalid(item, '文件资源请通过 maker/assets 静态索引引用')
      table = this.assetTable(clause.value, item.moduleSpecifier.text, table)
    }
    return table
  }
  /** @throws {LayoutError} 具名值导入只允许静态资源表。 */
  private assetTable(
    clause: ts.ImportClause,
    moduleName: string,
    current: Option.Option<string>,
  ): Option.Option<string> {
    const bindings: Option.Option<ts.NamedImportBindings> = Option.fromUndefinedOr(
      clause.namedBindings,
    )
    if (Option.isNone(bindings) || !ts.isNamedImports(bindings.value))
      throw this.invalid(clause, '需要静态资源导入')
    let table: Option.Option<string> = current
    for (const entry of bindings.value.elements) {
      if (entry.isTypeOnly) continue
      const original: Option.Option<ts.ModuleExportName> = Option.fromUndefinedOr(
        entry.propertyName,
      )
      if (
        moduleName !== 'maker/assets' ||
        (Option.isSome(original) ? original.value.text : entry.name.text) !== 'assets'
      )
        throw this.invalid(entry, '页面只允许导入类型和静态资源')
      table = Option.some(entry.name.text)
    }
    return table
  }
  /** @throws {LayoutError} 页面只接受静态 JSX，函数参数声明页面所需的事件。 */
  private layout(entry: ts.Statement): ts.Expression {
    if (ts.isExportAssignment(entry) && entry.isExportEquals !== true) return entry.expression
    if (
      !ts.isFunctionDeclaration(entry) ||
      (ts.getCombinedModifierFlags(entry) & ts.ModifierFlags.Default) === 0 ||
      (ts.getCombinedModifierFlags(entry) & ts.ModifierFlags.Async) !== 0 ||
      Option.isSome(Option.fromUndefinedOr(entry.asteriskToken)) ||
      entry.parameters.length > 1 ||
      entry.body?.statements.length !== 1
    )
      throw this.invalid(entry, '页面须默认导出静态根节点或只返回 JSX 的函数组件')
    const param: Option.Option<ts.ParameterDeclaration> = Option.fromUndefinedOr(
      entry.parameters[0],
    )
    if (Option.isSome(param)) this.pageProps(param.value)
    const statement: ts.Statement = Option.getOrThrow(
      Option.fromUndefinedOr(entry.body.statements[0]),
    )
    if (!ts.isReturnStatement(statement))
      throw this.invalid(statement, '页面函数只允许返回静态根节点')
    const root: Option.Option<ts.Expression> = Option.fromUndefinedOr(statement.expression)
    if (Option.isNone(root)) throw this.invalid(statement, '缺少根节点')
    return root.value
  }
  /** @throws {LayoutError} 事件须来自页面 Props。 */
  private pageProps(param: ts.ParameterDeclaration): void {
    if (
      !ts.isObjectBindingPattern(param.name) ||
      Option.isSome(Option.fromUndefinedOr(param.initializer)) ||
      Option.isSome(Option.fromUndefinedOr(param.dotDotDotToken)) ||
      Option.isNone(Option.fromUndefinedOr(param.type))
    )
      throw this.invalid(param, '请用带类型的解构参数声明页面事件')
    for (const item of param.name.elements) {
      const property: Option.Option<ts.PropertyName> = Option.fromUndefinedOr(item.propertyName)
      const key: ts.Node = Option.isSome(property) ? property.value : item.name
      if (
        !ts.isIdentifier(item.name) ||
        !ts.isIdentifier(key) ||
        Option.isSome(Option.fromUndefinedOr(item.dotDotDotToken)) ||
        Option.isSome(Option.fromUndefinedOr(item.initializer))
      )
        throw this.invalid(item, '事件引用须为静态标识符')
      this.events.set(item.name.text, key.text)
    }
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
      const value: z.util.JSONType = this.attribute(attr, ids, path + '.' + attr.name.text)
      if (attr.name.text === 'id') this.register(value, ids, attr)
      fields.set(attr.name.text, value)
    }
    if (ts.isJsxElement(node)) fields.set('children', this.children(node, ids, path))
    return Object.fromEntries(fields)
  }
  /** @throws {LayoutError} 子节点必须是静态元素。 */
  private children(node: ts.JsxElement, ids: DocumentIds, path: string): z.util.JSONType[] {
    const children: z.util.JSONType[] = []
    for (const child of node.children) {
      if (ts.isJsxText(child) && child.text.trim() === '') continue
      children.push(this.element(child, ids, path + '.children[' + String(children.length) + ']'))
    }
    return children
  }
  /** @throws {LayoutError} 属性值必须是静态值或已声明的事件。 */
  private attribute(attr: ts.JsxAttribute, ids: DocumentIds, path: string): z.util.JSONType {
    const initial: Option.Option<ts.JsxAttributeValue> = Option.fromUndefinedOr(attr.initializer)
    if (this.eventKey(attr.name.getText())) {
      if (Option.isNone(initial) || !ts.isJsxExpression(initial.value))
        throw this.invalid(attr, '事件须使用 JSX 引用表达式')
      const expr: Option.Option<ts.Expression> = Option.fromUndefinedOr(initial.value.expression)
      if (Option.isNone(expr)) throw this.invalid(attr, '事件须使用 JSX 引用表达式')
      return this.eventValue(expr.value)
    }
    if (Option.isNone(initial)) return true
    const init: ts.JsxAttributeValue = initial.value
    if (ts.isStringLiteral(init)) return init.text
    if (!ts.isJsxExpression(init)) throw this.invalid(attr, '需要静态属性值')
    const expr: Option.Option<ts.Expression> = Option.fromUndefinedOr(init.expression)
    if (Option.isNone(expr)) throw this.invalid(attr, '需要静态属性值')
    return this.literal(expr.value, ids, path)
  }
  /** @throws {LayoutError} 不支持动态属性表达式。 */
  private literal(value: ts.Expression, ids: DocumentIds, path: string): z.util.JSONType {
    if (ts.isPropertyAccessExpression(value)) return this.assetValue(value, ids, path)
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
    if (ts.isArrayLiteralExpression(value)) {
      const items: z.util.JSONType[] = []
      for (const [index, item] of value.elements.entries())
        items.push(this.literal(item, ids, path + '[' + String(index) + ']'))
      return items
    }
    if (ts.isObjectLiteralExpression(value)) return this.object(value, ids, path)
    throw this.invalid(value, '不接受动态表达式')
  }
  /** @throws {LayoutError} 静态资源成员须命中本次扫描结果。 */
  private assetValue(value: ts.PropertyAccessExpression, ids: DocumentIds, path: string): string {
    let root: ts.Expression = value
    const keys: string[] = []
    while (ts.isPropertyAccessExpression(root)) {
      keys.unshift(root.name.text)
      root = root.expression
    }
    if (
      !ts.isIdentifier(root) ||
      !Option.contains(ids.assets, root.text) ||
      this.events.has(root.text) ||
      Option.isNone(ids.resources)
    )
      throw this.invalid(value, '文件资源请通过 maker/assets 静态成员引用')
    const file: Option.Option<string> = ids.resources.value.pathFor(keys.join('.'))
    if (Option.isNone(file)) throw this.invalid(value, '静态资源索引中不存在 ' + value.getText())
    this.bindings.push(path)
    return ids.resources.value.build.target(file.value)
  }
  /** @throws {LayoutError} 数值须为有限数。 */
  private number(value: ts.NumericLiteral): number {
    const n: number = Number(value.text)
    if (!Number.isFinite(n)) throw this.invalid(value, '数值超出范围')
    return n
  }
  /** @throws {LayoutError} 对象属性必须可静态解析。 */
  private object(
    value: ts.ObjectLiteralExpression,
    ids: DocumentIds,
    path: string,
  ): z.util.JSONType {
    const fields: Map<string, z.util.JSONType> = new Map()
    for (const property of value.properties) {
      if (
        !ts.isPropertyAssignment(property) ||
        (!ts.isIdentifier(property.name) && !ts.isStringLiteral(property.name)) ||
        fields.has(property.name.text)
      )
        throw this.invalid(property, '需要唯一静态属性')
      const item: z.util.JSONType = this.eventKey(property.name.text)
        ? this.eventValue(property.initializer)
        : this.literal(property.initializer, ids, path + '.' + property.name.text)
      fields.set(property.name.text, item)
    }
    return Object.fromEntries(fields)
  }
  private eventKey(key: string): boolean {
    return key.startsWith('on') && key.length > 2 && key.charAt(2) !== key.charAt(2).toLowerCase()
  }
  /** @throws {LayoutError} 事件未引用页面参数。 */
  private eventValue(node: ts.Node): string {
    if (ts.isIdentifier(node)) {
      const name: Option.Option<string> = Option.fromUndefinedOr(this.events.get(node.text))
      if (Option.isSome(name)) return '$' + name.value
    }
    throw this.invalid(node, '事件须引用页面参数中的处理器')
  }
  /** @throws {LayoutError} 节点 ID 必须非空且唯一。 */
  private register(value: z.util.JSONType, ids: DocumentIds, node: ts.Node): void {
    if (typeof value !== 'string' || value.trim() === '' || ids.values.has(value))
      throw this.invalid(node, 'id 必须是文档内唯一的非空字符串')
    ids.values.add(value)
  }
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
  public toTsx(
    text: string,
    file: string,
    assets: ReadonlySet<string> = new Set(),
    resources: Option.Option<StaticResources> = Option.none(),
  ): string {
    const data: z.util.JSONType = z.json().parse(JSON.parse(text))
    const references: ResourceReferences = {
      assets,
      resources,
      original: Option.match(resources, {
        onNone: (): ReadonlyMap<string, string> => new Map(),
        onSome: (index: StaticResources): ReadonlyMap<string, string> =>
          index.build.originalPaths(),
      }),
      used: new Set(),
      events: new Map(),
      types: new Set(),
    }
    const body: string = this.print(data, 0, file, '$', references)
    const imports: string[] = []
    if (references.used.size > 0) imports.push("import { assets } from 'maker/assets'")
    const fields: string[] = []
    for (const [name, signatures] of references.events)
      fields.push(name + ': ' + Array.from(signatures).join(' & '))
    if (fields.length > 0)
      imports.push(
        'import type { ' + Array.from(references.types).join(', ') + " } from 'maker/ui'",
        'interface Props {',
        ...fields,
        '}',
      )
    const layout: string =
      fields.length === 0
        ? 'export default ' + body
        : 'export default function ' +
          this.componentName(file) +
          '({ ' +
          Array.from(references.events.keys()).join(', ') +
          ' }: Props) { return (' +
          body +
          ') }'
    const output: string = [...imports, layout, ''].join('\n')
    this.toJson(output, file + '.tsx', resources)
    return output
  }
  private componentName(file: string): string {
    const name: string = basename(file).split('.').slice(0, 1).join('')
    const title: string = name.charAt(0).toUpperCase() + name.slice(1)
    return this.validName(title) ? title : 'Page'
  }
  /**
   * @throws {LayoutError} 导回前核对原始路径，防止映射到同名成员。
   * @fallback 未转换的资源直接使用页面中的文件名。
   */
  private printAsset(
    value: string,
    file: string,
    path: string,
    references: ResourceReferences,
  ): string {
    const source: string = Option.getOrElse(
      Option.fromUndefinedOr(references.original.get(value)),
      (): string => value,
    )
    const member: string = StaticResources.member(source)
    const registered: Option.Option<string> = Option.flatMap(
      references.resources,
      (index: StaticResources): Option.Option<string> => index.pathFor(member),
    )
    if (!Option.contains(registered, source))
      throw new LayoutError(file, path, '静态资源索引中不存在 ' + value)
    references.used.add(member)
    return 'assets.' + member
  }
  /** @throws {LayoutError} 事件值必须对应页面处理器。 */
  private printEvent(
    value: z.util.JSONType,
    tag: string,
    key: string,
    file: string,
    path: string,
    references: ResourceReferences,
  ): string {
    if (typeof value !== 'string' || !value.startsWith('$') || !this.validName(value.slice(1)))
      throw new LayoutError(file, path, '事件引用须为 $处理器名')
    const name: string = value.slice(1)
    if (!references.events.has(name)) references.events.set(name, new Set())
    const signatures: Set<string> = Option.getOrThrow(
      Option.fromUndefinedOr(references.events.get(name)),
    )
    const event: string = key.startsWith('onPointer') ? key : tag + '.' + key
    const type: Option.Option<string> = Option.fromUndefinedOr(
      UiTsxCompiler.handlerTypes.get(event),
    )
    if (Option.isSome(type)) {
      references.types.add(type.value)
      signatures.add(type.value)
    } else {
      references.types.add('EventHandler')
      signatures.add('EventHandler<' + JSON.stringify(tag) + ', ' + JSON.stringify(key) + '>')
    }
    return name
  }
  /** @throws {LayoutError} 事件或资源引用无效。 */
  private printValue(
    value: z.util.JSONType,
    tag: string,
    key: string,
    file: string,
    path: string,
    references: ResourceReferences,
  ): string {
    if (this.eventKey(key)) return this.printEvent(value, tag, key, file, path, references)
    if (typeof value === 'string' && references.assets.has(path))
      return this.printAsset(value, file, path, references)
    if (Array.isArray(value)) {
      const items: string[] = []
      for (const [index, item] of value.entries())
        items.push(
          this.printValue(item, tag, key, file, path + '[' + String(index) + ']', references),
        )
      return '[' + items.join(', ') + ']'
    }
    if (typeof value === 'object' && value !== null) {
      const fields: string[] = []
      for (const [name, child] of Dictionary.toEntries(value))
        fields.push(
          JSON.stringify(name) +
            ': ' +
            this.printValue(child, tag + '.' + key, name, file, path + '.' + name, references),
        )
      return '{' + fields.join(', ') + '}'
    }
    return JSON.stringify(value)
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
      const property: string = path + '.' + key
      const code: string = this.printValue(value, node.type, key, file, property, references)
      start += ' ' + key + '={' + code + '}'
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
  readonly original: ReadonlyMap<string, string>
  readonly resources: Option.Option<StaticResources>
  readonly assets: ReadonlySet<string>
  readonly used: Set<string>
  readonly types: Set<string>
  readonly events: Map<string, Set<string>>
}
