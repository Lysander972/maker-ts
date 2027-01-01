import { Dict, Option } from 'static-oop-for-aot'
import assert from 'node:assert/strict'
import { CompilerError } from './BuildOutput.ts'
import { basename, resolve } from 'node:path'
import { I18nPlugin } from './I18nPlugin.ts'
import { StaticResources } from './StaticResources.ts'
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
  readonly assets: Option<string>
  readonly resources: Option<StaticResources>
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
  private readonly schema: z.ZodType<ReadonlyMap<string, Option<NonNullable<z.util.JSONType>>>> = z
    .record(z.string(), z.json())
    .transform(Dict.entries)
    .transform(
      (
        entries: readonly [string, z.util.JSONType][],
      ): ReadonlyMap<string, Option<NonNullable<z.util.JSONType>>> =>
        new Map(
          entries.map(
            (
              entry: readonly [string, z.util.JSONType],
            ): [string, Option<NonNullable<z.util.JSONType>>] => [
              entry[0],
              Option.fromNullable(entry[1]),
            ],
          ),
        ),
    )
  /**
   * UI 文件的节点或引用无法导回。
   * @throws {LayoutError}
   */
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
      contents: this.toTsx(text, path, assets, Option.Some(resources)),
    }
  }
  /**
   * 页面资源或输出路径无效。
   * @throws {CompilerError}
   */
  public compile(configFile: string): UiTsxResult {
    const project: AuthorProject = new AuthorProject(configFile)
    const resources: StaticResources = StaticResources.create(project)
    resources.synchronize(false)
    const program: ts.Program = ts.createProgram(
      [...new Set([...project.config.fileNames, ...project.virtualSources.keys()])],
      project.config.options,
      project.luaHost(project.config.options),
    )
    const errors: ts.Diagnostic[] = [...program.getSyntacticDiagnostics()]
    if (errors.length === 0) errors.push(...new I18nPlugin(resources).prepare(project, program))
    if (errors.length > 0)
      return {
        files: [],
        issues: [],
        diagnostics: errors.map((error: ts.Diagnostic): string =>
          ts.flattenDiagnosticMessageText(error.messageText, '\n'),
        ),
      }
    return this.compileProgram(project, program, resources)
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
        const sourceFile: Option<ts.SourceFile> = Option.fromUndefined(program.getSourceFile(file))
        assert.ok(sourceFile.isSome())
        files.push({
          path: resolve(project.builtAssets, project.uiResource(file)),
          contents: this.toJsonSource(sourceFile.value, Option.Some(resources)),
        })
        this.references.set(project.uiResource(file).slice(3), [...this.bindings])
      } catch (error: unknown) {
        if (error instanceof LayoutError) {
          const parts: string[] = error.location.slice(file.length + 1).split(':')
          issues.push({
            file,
            line: Option.fromUndefined(parts[0]).mapOr(NaN, Number),
            column: Option.fromUndefined(parts[1]).mapOr(NaN, Number),
            message:
              error.message.slice(error.location.length + 1) +
              '\n' +
              Option.fromUndefined(error.stack).getOr(error.message),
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

  /**
   * 静态页面语法或属性非法。
   * @throws {LayoutError}
   */
  public toJson(
    text: string,
    file: string,
    resources: Option<StaticResources> = Option.None(),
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
    const first: Option<ts.Diagnostic> = Option.fromUndefined(result.diagnostics).flatMap(
      (diagnostics: readonly ts.Diagnostic[]): Option<ts.Diagnostic> =>
        Option.fromUndefined(diagnostics[0]),
    )
    if (first.isSome()) {
      const error: ts.Diagnostic = first.value
      const point: ts.LineAndCharacter = source.getLineAndCharacterOfPosition(
        Option.fromUndefined(error.start).getOr(NaN),
      )
      throw new LayoutError(
        file,
        String(point.line + 1) + ':' + String(point.character + 1),
        ts.flattenDiagnosticMessageText(error.messageText, '\n'),
      )
    }
    return this.toJsonSource(source, resources)
  }
  /**
   * 页面入口或节点不符合静态布局约束。
   * @throws {LayoutError}
   */
  private toJsonSource(source: ts.SourceFile, resources: Option<StaticResources>): string {
    this.bindings.length = 0
    this.events.clear()
    const assets: Option<string> = this.imports(source)
    const entry: Option<ts.Statement> = Option.fromUndefined(source.statements.at(-1))
    if (entry.isNone()) throw this.invalid(source, '缺少根节点')
    let root: ts.Expression = this.layout(entry.value)
    while (ts.isParenthesizedExpression(root)) root = root.expression
    const data: NonNullable<z.util.JSONType> = this.element(
      root,
      { values: new Set(), assets, resources },
      '$',
    )
    return JSON.stringify(data, null, 2) + '\n'
  }
  /**
   * 页面只允许导入类型和静态资源。
   * @throws {LayoutError}
   */
  private imports(source: ts.SourceFile): Option<string> {
    let table: Option<string> = Option.None()
    for (const item of source.statements.slice(0, -1)) {
      if (ts.isInterfaceDeclaration(item) || ts.isTypeAliasDeclaration(item)) continue
      if (!ts.isImportDeclaration(item) || !ts.isStringLiteral(item.moduleSpecifier))
        throw this.invalid(item, '页面只允许导入、类型声明和静态根节点')
      const clause: Option<ts.ImportClause> = Option.fromUndefined(item.importClause)
      if (clause.isNone()) throw this.invalid(item, '需要类型或资源导入')
      if (
        Option.fromUndefined(clause.value.phaseModifier).mapOr(
          false,
          (modifier: ts.ImportPhaseModifierSyntaxKind): boolean =>
            modifier === ts.SyntaxKind.TypeKeyword,
        )
      )
        continue
      if (Option.fromUndefined(clause.value.name).isSome())
        throw this.invalid(item, '文件资源请通过 maker/assets 静态索引引用')
      table = this.assetTable(clause.value, item.moduleSpecifier.text, table)
    }
    return table
  }
  /**
   * 具名值导入只允许静态资源表。
   * @throws {LayoutError}
   */
  private assetTable(
    clause: ts.ImportClause,
    moduleName: string,
    current: Option<string>,
  ): Option<string> {
    const bindings: Option<ts.NamedImportBindings> = Option.fromUndefined(clause.namedBindings)
    if (bindings.isNone() || !ts.isNamedImports(bindings.value))
      throw this.invalid(clause, '需要静态资源导入')
    let table: Option<string> = current
    for (const entry of bindings.value.elements) {
      if (entry.isTypeOnly) continue
      const original: Option<ts.ModuleExportName> = Option.fromUndefined(entry.propertyName)
      const imported: string = original.isSome() ? original.value.text : entry.name.text
      if (moduleName === 'maker' && imported === 'I18n') continue
      if (moduleName !== 'maker/assets' || imported !== 'assets')
        throw this.invalid(entry, '页面只允许导入类型和静态资源')
      table = Option.Some(entry.name.text)
    }
    return table
  }
  /**
   * 页面只接受静态 JSX，函数参数声明页面所需的事件。
   * @throws {LayoutError}
   */
  private layout(entry: ts.Statement): ts.Expression {
    if (ts.isExportAssignment(entry) && !Option.fromUndefined(entry.isExportEquals).getOr(false))
      return entry.expression
    if (
      !ts.isFunctionDeclaration(entry) ||
      (ts.getCombinedModifierFlags(entry) & ts.ModifierFlags.Default) === 0 ||
      (ts.getCombinedModifierFlags(entry) & ts.ModifierFlags.Async) !== 0 ||
      Option.fromUndefined(entry.asteriskToken).isSome() ||
      entry.parameters.length > 1
    )
      throw this.invalid(entry, '页面须默认导出静态根节点或只返回 JSX 的函数组件')
    const body: Option<ts.Block> = Option.fromUndefined(entry.body)
    if (body.isNone() || body.value.statements.length !== 1)
      throw this.invalid(entry, '页面须默认导出静态根节点或只返回 JSX 的函数组件')
    const param: Option<ts.ParameterDeclaration> = Option.fromUndefined(entry.parameters[0])
    if (param.isSome()) this.pageProps(param.value)
    const statementOption: Option<ts.Statement> = Option.fromUndefined(body.value.statements[0])
    assert.ok(statementOption.isSome())
    const statement: ts.Statement = statementOption.value
    if (!ts.isReturnStatement(statement))
      throw this.invalid(statement, '页面函数只允许返回静态根节点')
    const root: Option<ts.Expression> = Option.fromUndefined(statement.expression)
    if (root.isNone()) throw this.invalid(statement, '缺少根节点')
    return root.value
  }
  /**
   * 事件须来自页面 Props。
   * @throws {LayoutError}
   */
  private pageProps(param: ts.ParameterDeclaration): void {
    if (
      !ts.isObjectBindingPattern(param.name) ||
      Option.fromUndefined(param.initializer).isSome() ||
      Option.fromUndefined(param.dotDotDotToken).isSome() ||
      Option.fromUndefined(param.type).isNone()
    )
      throw this.invalid(param, '请用带类型的解构参数声明页面事件')
    for (const item of param.name.elements) {
      const property: Option<ts.PropertyName> = Option.fromUndefined(item.propertyName)
      const key: ts.Node = property.isSome() ? property.value : item.name
      if (
        !ts.isIdentifier(item.name) ||
        !ts.isIdentifier(key) ||
        Option.fromUndefined(item.dotDotDotToken).isSome() ||
        Option.fromUndefined(item.initializer).isSome()
      )
        throw this.invalid(item, '事件引用须为静态标识符')
      this.events.set(item.name.text, key.text)
    }
  }
  /**
   * 节点无法映射。
   * @throws {LayoutError}
   */
  private element(node: ts.Node, ids: DocumentIds, path: string): NonNullable<z.util.JSONType> {
    if (!ts.isJsxElement(node) && !ts.isJsxSelfClosingElement(node))
      throw this.invalid(node, '仅接受静态标签')
    const tag: ts.JsxOpeningLikeElement = ts.isJsxElement(node) ? node.openingElement : node
    if (!ts.isIdentifier(tag.tagName) || Option.fromUndefined(tag.typeArguments).isSome())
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
      const value: Option<NonNullable<z.util.JSONType>> = this.attribute(
        attr,
        ids,
        path + '.' + attr.name.text,
      )
      if (attr.name.text === 'id') this.register(value, ids, attr)
      if (value.isSome()) fields.set(attr.name.text, value.value)
      else fields.set(attr.name.text, null)
    }
    if (ts.isJsxElement(node)) fields.set('children', this.children(node, ids, path))
    return Dict.fromEntries(fields)
  }
  /**
   * 子节点必须是静态元素。
   * @throws {LayoutError}
   */
  private children(
    node: ts.JsxElement,
    ids: DocumentIds,
    path: string,
  ): NonNullable<z.util.JSONType>[] {
    const children: NonNullable<z.util.JSONType>[] = []
    for (const child of node.children) {
      if (ts.isJsxText(child) && child.text.trim() === '') continue
      children.push(this.element(child, ids, path + '.children[' + String(children.length) + ']'))
    }
    return children
  }
  /**
   * 属性值必须是静态值或已声明的事件。
   * @throws {LayoutError}
   */
  private attribute(
    attr: ts.JsxAttribute,
    ids: DocumentIds,
    path: string,
  ): Option<NonNullable<z.util.JSONType>> {
    const initial: Option<ts.JsxAttributeValue> = Option.fromUndefined(attr.initializer)
    if (this.eventKey(attr.name.getText())) {
      if (initial.isNone() || !ts.isJsxExpression(initial.value))
        throw this.invalid(attr, '事件须使用 JSX 引用表达式')
      const expr: Option<ts.Expression> = Option.fromUndefined(initial.value.expression)
      if (expr.isNone()) throw this.invalid(attr, '事件须使用 JSX 引用表达式')
      return Option.Some(this.eventValue(expr.value))
    }
    if (initial.isNone()) return Option.Some(true)
    const init: ts.JsxAttributeValue = initial.value
    if (ts.isStringLiteral(init)) return Option.Some(init.text)
    if (!ts.isJsxExpression(init)) throw this.invalid(attr, '需要静态属性值')
    const expr: Option<ts.Expression> = Option.fromUndefined(init.expression)
    if (expr.isNone()) throw this.invalid(attr, '需要静态属性值')
    return this.literal(expr.value, ids, path)
  }
  /** @throws {LayoutError} */
  private translation(value: ts.CallExpression, ids: DocumentIds, path: string): Option<string> {
    if (ids.resources.isSome() && value.arguments.length === 1) {
      const reference: Option<string> = ids.resources.value.reference(value)
      if (reference.isSome()) {
        this.bindings.push(path)
        return reference
      }
      const message: Option<string> = Option.fromUndefined(
        ids.resources.value.catalog.messages.get(value),
      )
      if (message.isSome()) return message
    }
    throw this.invalid(value, '不接受动态表达式')
  }
  /**
   * 不支持动态属性表达式。
   * @throws {LayoutError}
   */
  private literal(
    value: ts.Expression,
    ids: DocumentIds,
    path: string,
  ): Option<NonNullable<z.util.JSONType>> {
    if (ts.isCallExpression(value)) return this.translation(value, ids, path)
    if (ts.isPropertyAccessExpression(value)) return Option.Some(this.assetValue(value, ids, path))
    if (ts.isStringLiteral(value)) return Option.Some(value.text)
    if (ts.isNumericLiteral(value)) return Option.Some(this.number(value))
    if (
      ts.isPrefixUnaryExpression(value) &&
      value.operator === ts.SyntaxKind.MinusToken &&
      ts.isNumericLiteral(value.operand)
    )
      return Option.Some(-this.number(value.operand))
    if (value.kind === ts.SyntaxKind.TrueKeyword) return Option.Some(true)
    if (value.kind === ts.SyntaxKind.FalseKeyword) return Option.Some(false)
    if (value.kind === ts.SyntaxKind.NullKeyword) return Option.None()
    if (ts.isArrayLiteralExpression(value)) {
      const items: z.util.JSONType[] = []
      for (const [index, item] of value.elements.entries()) {
        const entry: Option<NonNullable<z.util.JSONType>> = this.literal(
          item,
          ids,
          path + '[' + String(index) + ']',
        )
        entry.match({
          Some: (value: NonNullable<z.util.JSONType>): void => {
            items.push(value)
          },
          None: (): void => {
            items.push(null)
          },
        })
      }
      return Option.Some(items)
    }
    if (ts.isObjectLiteralExpression(value)) return Option.Some(this.object(value, ids, path))
    throw this.invalid(value, '不接受动态表达式')
  }
  /**
   * 静态资源成员须命中本次扫描结果。
   * @throws {LayoutError}
   */
  private assetValue(value: ts.PropertyAccessExpression, ids: DocumentIds, path: string): string {
    let root: ts.Expression = value
    const keys: string[] = []
    while (ts.isPropertyAccessExpression(root)) {
      keys.unshift(root.name.text)
      root = root.expression
    }
    if (
      !ts.isIdentifier(root) ||
      !ids.assets.mapOr(false, (name: string): boolean => name === root.text) ||
      this.events.has(root.text) ||
      ids.resources.isNone()
    )
      throw this.invalid(value, '文件资源请通过 maker/assets 静态成员引用')
    const file: Option<string> = ids.resources.value.pathFor(keys.join('.'))
    if (file.isNone()) throw this.invalid(value, '静态资源索引中不存在 ' + value.getText())
    this.bindings.push(path)
    return ids.resources.value.build.target(file.value)
  }
  /**
   * 数值须为有限数。
   * @throws {LayoutError}
   */
  private number(value: ts.NumericLiteral): number {
    const n: number = Number(value.text)
    if (!Number.isFinite(n)) throw this.invalid(value, '数值超出范围')
    return n
  }
  /**
   * 对象属性必须可静态解析。
   * @throws {LayoutError}
   */
  private object(
    value: ts.ObjectLiteralExpression,
    ids: DocumentIds,
    path: string,
  ): NonNullable<z.util.JSONType> {
    const fields: Map<string, z.util.JSONType> = new Map()
    for (const property of value.properties) {
      if (
        !ts.isPropertyAssignment(property) ||
        (!ts.isIdentifier(property.name) && !ts.isStringLiteral(property.name)) ||
        fields.has(property.name.text)
      )
        throw this.invalid(property, '需要唯一静态属性')
      const item: Option<NonNullable<z.util.JSONType>> = this.eventKey(property.name.text)
        ? Option.Some(this.eventValue(property.initializer))
        : this.literal(property.initializer, ids, path + '.' + property.name.text)
      if (item.isSome()) fields.set(property.name.text, item.value)
      else fields.set(property.name.text, null)
    }
    return Dict.fromEntries(fields)
  }
  private eventKey(key: string): boolean {
    return key.startsWith('on') && key.length > 2 && key.charAt(2) !== key.charAt(2).toLowerCase()
  }
  /**
   * 事件未引用页面参数。
   * @throws {LayoutError}
   */
  private eventValue(node: ts.Node): string {
    if (ts.isIdentifier(node)) {
      const name: Option<string> = Option.fromUndefined(this.events.get(node.text))
      if (name.isSome()) return '$' + name.value
    }
    throw this.invalid(node, '事件须引用页面参数中的处理器')
  }
  /**
   * 节点 ID 必须非空且唯一。
   * @throws {LayoutError}
   */
  private register(
    value: Option<NonNullable<z.util.JSONType>>,
    ids: DocumentIds,
    node: ts.Node,
  ): void {
    if (
      value.isNone() ||
      typeof value.value !== 'string' ||
      value.value.trim() === '' ||
      ids.values.has(value.value)
    )
      throw this.invalid(node, 'id 必须是文档内唯一的非空字符串')
    ids.values.add(value.value)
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
  /**
   * JSON 结构不符合静态 UI 契约。
   * @throws {LayoutError}
   */
  public toTsx(
    text: string,
    file: string,
    assets: ReadonlySet<string> = new Set(),
    resources: Option<StaticResources> = Option.None(),
  ): string {
    const data: ReadonlyMap<string, Option<NonNullable<z.util.JSONType>>> = this.schema.parse(
      JSON.parse(text),
    )
    const references: ResourceReferences = {
      assets,
      resources,
      original: resources.match({
        None: (): ReadonlyMap<string, string> => new Map(),
        Some: (index: StaticResources): ReadonlyMap<string, string> => index.build.originalPaths(),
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
          ' }: Props): JSX.Element { return (' +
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
   * 导回前核对原始路径，防止映射到同名成员。
   * @fallback 未转换的资源直接使用页面中的文件名。
   * @throws {LayoutError}
   */
  private printAsset(
    value: string,
    file: string,
    path: string,
    references: ResourceReferences,
  ): string {
    const source: string = Option.fromUndefined(references.original.get(value)).getOr(value)
    const member: string = StaticResources.member(source)
    const registered: Option<string> = references.resources.flatMap(
      (index: StaticResources): Option<string> => index.pathFor(member),
    )
    if (!registered.mapOr(false, (path: string): boolean => path === source))
      throw new LayoutError(file, path, '静态资源索引中不存在 ' + value)
    references.used.add(member)
    return 'assets.' + member
  }
  /**
   * 事件值必须对应页面处理器。
   * @throws {LayoutError}
   */
  private printEvent(
    value: NonNullable<z.util.JSONType>,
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
    const signaturesOption: Option<Set<string>> = Option.fromUndefined(references.events.get(name))
    assert.ok(signaturesOption.isSome())
    const signatures: Set<string> = signaturesOption.value
    const event: string = key.startsWith('onPointer') ? key : tag + '.' + key
    const type: Option<string> = Option.fromUndefined(UiTsxCompiler.handlerTypes.get(event))
    if (type.isSome()) {
      references.types.add(type.value)
      signatures.add(type.value)
    } else {
      references.types.add('EventHandler')
      signatures.add('EventHandler<' + JSON.stringify(tag) + ', ' + JSON.stringify(key) + '>')
    }
    return name
  }
  /**
   * 事件或资源引用无效。
   * @throws {LayoutError}
   */
  private printValue(
    input: Option<NonNullable<z.util.JSONType>>,
    tag: string,
    key: string,
    file: string,
    path: string,
    references: ResourceReferences,
  ): string {
    if (input.isNone()) {
      if (this.eventKey(key)) throw new LayoutError(file, path, '事件引用须为 $处理器名')
      return 'null'
    }
    const value: NonNullable<z.util.JSONType> = input.value
    if (this.eventKey(key)) return this.printEvent(value, tag, key, file, path, references)
    if (typeof value === 'string' && references.assets.has(path))
      return this.printAsset(value, file, path, references)
    if (Array.isArray(value)) {
      const items: string[] = []
      for (let index: number = 0; index < value.length; index += 1)
        items.push(
          this.printValue(
            Option.fromNullable(value[index]),
            tag,
            key,
            file,
            path + '[' + String(index) + ']',
            references,
          ),
        )
      return '[' + items.join(', ') + ']'
    }
    if (typeof value === 'object') {
      const fields: string[] = []
      for (const entry of Dict.entries(value))
        fields.push(
          JSON.stringify(entry[0]) +
            ': ' +
            this.printValue(
              Option.fromNullable(entry[1]),
              tag + '.' + key,
              entry[0],
              file,
              path + '.' + entry[0],
              references,
            ),
        )
      return '{' + fields.join(', ') + '}'
    }
    return JSON.stringify(value)
  }
  /**
   * 非法组件、属性或子树。
   * @throws {LayoutError}
   */
  private print(
    node: ReadonlyMap<string, Option<NonNullable<z.util.JSONType>>>,
    depth: number,
    file: string,
    path: string,
    references: ResourceReferences,
  ): string {
    const type: Option<NonNullable<z.util.JSONType>> = Option.fromUndefined(node.get('type')).getOr(
      Option.None(),
    )
    if (type.isNone() || typeof type.value !== 'string' || !this.validName(type.value))
      throw new LayoutError(file, path + '.type', '非法组件名')
    const tag: string = type.value
    const indent: string = '  '.repeat(depth)
    let start: string = indent + '<' + tag
    for (const [key, value] of node) {
      if (key === 'children' || key === 'type') continue
      if (!this.validName(key)) throw new LayoutError(file, path, '非法属性名 ' + key)
      const property: string = path + '.' + key
      const code: string = this.printValue(value, tag, key, file, property, references)
      start += ' ' + key + '={' + code + '}'
    }
    const childField: Option<Option<NonNullable<z.util.JSONType>>> = Option.fromUndefined(
      node.get('children'),
    )
    if (childField.isNone()) return start + ' />'
    const children: Option<NonNullable<z.util.JSONType>> = childField.value
    if (children.isNone() || !Array.isArray(children.value))
      throw new LayoutError(file, path + '.children', '需要数组')
    const lines: string[] = [start + '>']
    for (let index: number = 0; index < children.value.length; index += 1) {
      const child: Option<NonNullable<z.util.JSONType>> = Option.fromNullable(children.value[index])
      const data: ReadonlyMap<string, Option<NonNullable<z.util.JSONType>>> = child.isSome()
        ? this.schema.parse(child.value)
        : this.schema.parse(null)
      lines.push(
        this.print(data, depth + 1, file, path + '.children[' + String(index) + ']', references),
      )
    }
    lines.push(indent + '</' + tag + '>')
    return lines.join('\n')
  }
  private validName(key: string): boolean {
    const chars: string[] = Array.from(key)
    return (
      chars.length > 0 &&
      chars.every((c: string, i: number): boolean => {
        const code: Option<number> = Option.fromUndefined(c.codePointAt(0))
        assert.ok(code.isSome())
        return i === 0
          ? ts.isIdentifierStart(code.value, ts.ScriptTarget.Latest)
          : ts.isIdentifierPart(code.value, ts.ScriptTarget.Latest)
      })
    )
  }
}
interface ResourceReferences {
  readonly original: ReadonlyMap<string, string>
  readonly resources: Option<StaticResources>
  readonly assets: ReadonlySet<string>
  readonly used: Set<string>
  readonly types: Set<string>
  readonly events: Map<string, Set<string>>
}
