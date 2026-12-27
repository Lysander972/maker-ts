import assert from 'node:assert/strict'
import ts from 'typescript'
import { Option } from '@bloodyowl/boxed'
import { TypeScriptSource } from './TypeScriptSource.ts'

/**
 * @need implementation: impl-tsx-duplicate-exclusion
 */
export class DuplicateScope {
  private readonly assets: ReadonlySet<string>
  private readonly starts: Map<number, number> = new Map()

  public constructor(private readonly file: ts.SourceFile) {
    this.assets = TypeScriptSource.localImportNames(file, 'maker/assets', ['assets'])
  }

  public get path(): string {
    return this.file.fileName
  }

  /** @fallback 仅当类头和首段实现之间有静态表时，需要将类头行号定位到实现。 */
  public line(start: number): number {
    return this.starts.get(start) ?? start
  }

  private static readonly supportDirectories: readonly string[] = [
    'reference/',
    'import/',
    '.maker/types/',
    '.maker/ui-references/',
    'src/sdk/api/',
    'src/sdk/facts/',
  ]

  public static includes(this: void, file: string): boolean {
    if (
      file.endsWith('.tsx') ||
      file.endsWith('.d.ts') ||
      file.endsWith('.d.mts') ||
      file.endsWith('.d.cts')
    )
      return false
    const project: string = file.startsWith('templates/game/')
      ? file.slice('templates/game/'.length)
      : file
    const path: string = project.startsWith('.maker/sdk/')
      ? project.slice('.maker/sdk/'.length)
      : project
    return (
      !['config/assets.ts'].includes(project) &&
      path !== 'src/sdk/maker-facts.ts' &&
      path !== 'src/sdk/MakerApiFacts.ts' &&
      !DuplicateScope.supportDirectories.some((directory: string): boolean =>
        path.startsWith(directory),
      )
    )
  }

  // jscpd 返回 UTF-8 字节偏移。遮去声明时保留换行和字节位置，便于回查原始语法树。
  public implementation(): string {
    const file: ts.SourceFile = this.file
    const fragments: string[] = []
    let cursor: number = 0
    const visit: (node: ts.Node) => void = (node: ts.Node): void => {
      if (!this.declaration(node)) {
        ts.forEachChild(node, visit)
        return
      }
      const start: number = node.getStart(file)
      fragments.push(file.text.slice(cursor, start))
      fragments.push(
        file.text
          .slice(start, node.end)
          .split('\n')
          .map((line: string): string => ' '.repeat(Buffer.byteLength(line)))
          .join('\n'),
      )
      cursor = node.end
    }
    ts.forEachChild(file, visit)
    fragments.push(file.text.slice(cursor))
    return fragments.join('')
  }

  public mappedFields(start: number, end: number): ReadonlySet<string> {
    const bytes: Buffer = Buffer.from(this.file.text)
    const from: number = bytes.subarray(0, start).toString().length
    const to: number = from + bytes.subarray(start, end).toString().length
    const fields: Set<string> = new Set()
    const visit: (node: ts.Node) => boolean = (node: ts.Node): boolean => {
      const begin: number = node.getStart(this.file)
      if (node.end <= from || begin >= to) return false
      const complete: boolean = begin >= from && node.end <= to
      if (ts.isPropertyAssignment(node)) {
        // 片段首尾常截在调用内部，只比较完整字段。包含整个匹配的外层字段仍需向下遍历。
        if (!complete && (begin >= from || node.end <= to)) return false
        if (!complete) return ts.forEachChild(node, visit) === true
        if (!DuplicateScope.directRead(node)) return true
        fields.add(node.name.getText(this.file))
        return false
      }
      if (complete && DuplicateScope.operation(node)) return true
      return ts.forEachChild(node, visit) === true
    }
    if (visit(this.file) || fields.size < 2) fields.clear()
    return fields
  }

  private static directRead(property: ts.PropertyAssignment): boolean {
    const call: ts.Expression = property.initializer
    if (!ts.isCallExpression(call) || call.arguments.length !== 1) return false
    const keyOption: Option<ts.Expression> = Option.fromUndefined(call.arguments[0])
    assert.ok(keyOption.isSome())
    const key: ts.Expression = keyOption.value
    return (
      ts.isIdentifier(property.name) &&
      ts.isStringLiteral(key) &&
      property.name.text === key.text &&
      ts.isPropertyAccessExpression(call.expression) &&
      ts.isIdentifier(call.expression.expression)
    )
  }

  private static operation(node: ts.Node): boolean {
    if (ts.isStatement(node))
      return !ts.isClassDeclaration(node) && !ts.isBlock(node) && !ts.isReturnStatement(node)
    return ts.isExpression(node) && !ts.isIdentifier(node) && !ts.isObjectLiteralExpression(node)
  }

  private classData(node: ts.ClassDeclaration): boolean {
    const first: number = node.members.findIndex(
      (member: ts.ClassElement): boolean => !this.declaration(member),
    )
    if (first < 0)
      return (
        Option.fromUndefined(node.heritageClauses).isNone() &&
        Option.fromUndefined(ts.getDecorators(node)).isNone()
      )
    if (first > 0) {
      const memberOption: Option<ts.ClassElement> = Option.fromUndefined(node.members[first])
      assert.ok(memberOption.isSome())
      const member: ts.ClassElement = memberOption.value
      const line: (item: ts.Node) => number = (item: ts.Node): number =>
        this.file.getLineAndCharacterOfPosition(item.getStart(this.file)).line + 1
      this.starts.set(line(node), line(member))
    }
    return false
  }

  private declaration(statement: ts.Node): boolean {
    if (ts.isClassDeclaration(statement)) return this.classData(statement)
    if (
      ts.isImportDeclaration(statement) ||
      ts.isInterfaceDeclaration(statement) ||
      ts.isTypeAliasDeclaration(statement) ||
      ts.isExportDeclaration(statement)
    )
      return true
    if (ts.isEnumDeclaration(statement))
      return statement.members.every((member: ts.EnumMember): boolean =>
        Option.fromUndefined(member.initializer).mapOr(true, ts.isLiteralExpression),
      )
    if (ts.isPropertyDeclaration(statement))
      return (
        !ts.isComputedPropertyName(statement.name) &&
        Option.fromUndefined(ts.getDecorators(statement)).isNone() &&
        Option.fromUndefined(statement.initializer).mapOr(true, (value: ts.Expression): boolean =>
          this.table(value),
        )
      )
    return (
      ts.isVariableStatement(statement) &&
      (statement.declarationList.flags & ts.NodeFlags.Const) !== 0 &&
      statement.declarationList.declarations.every(
        (declaration: ts.VariableDeclaration): boolean =>
          ts.isIdentifier(declaration.name) &&
          Option.fromUndefined(declaration.initializer).mapOr(
            false,
            (value: ts.Expression): boolean => this.table(value),
          ),
      )
    )
  }

  private table(value: ts.Expression): boolean {
    if (
      ts.isSatisfiesExpression(value) ||
      ts.isAsExpression(value) ||
      ts.isParenthesizedExpression(value)
    )
      return this.table(value.expression)
    if (ts.isArrayLiteralExpression(value))
      return value.elements.every((element: ts.Expression): boolean => this.data(element))
    if (ts.isObjectLiteralExpression(value))
      return value.properties.every(
        (property: ts.ObjectLiteralElementLike): boolean =>
          ts.isShorthandPropertyAssignment(property) ||
          (ts.isPropertyAssignment(property) &&
            !ts.isComputedPropertyName(property.name) &&
            this.data(property.initializer)),
      )
    if (
      ts.isNewExpression(value) &&
      ts.isIdentifier(value.expression) &&
      (value.expression.text === 'Map' || value.expression.text === 'Set')
    ) {
      const entries: Option<ts.Expression> = Option.fromUndefined(value.arguments?.at(0))
      return (
        entries.isSome() && ts.isArrayLiteralExpression(entries.value) && this.table(entries.value)
      )
    }
    return false
  }

  private data(value: ts.Expression): boolean {
    if (
      ts.isLiteralExpression(value) ||
      ts.isIdentifier(value) ||
      value.kind === ts.SyntaxKind.TrueKeyword ||
      value.kind === ts.SyntaxKind.FalseKeyword
    )
      return true
    if (ts.isPropertyAccessExpression(value)) return this.data(value.expression)
    if (ts.isNewExpression(value) && ts.isIdentifier(value.expression)) {
      const args: Option<ts.NodeArray<ts.Expression>> = Option.fromUndefined(value.arguments)
      if (args.isSome() && args.value.length > 0)
        return args.value.every((argument: ts.Expression): boolean => {
          let root: ts.Expression = argument
          while (ts.isPropertyAccessExpression(root)) root = root.expression
          return ts.isIdentifier(root) && this.assets.has(root.text)
        })
    }
    return this.table(value)
  }
}
