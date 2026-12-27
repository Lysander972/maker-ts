import { Option } from 'effect'
import ts from 'typescript'
import * as lua from 'typescript-to-lua'

interface ClassRange {
  readonly first: number
  readonly last: number
}

/**
 * @need implementation: impl-aot-class-calls
 */
export class LuaClassRanges {
  public static base(node: ts.ClassDeclaration): Option.Option<ts.ExpressionWithTypeArguments> {
    return Option.fromUndefinedOr(
      node.heritageClauses?.find(
        (clause: ts.HeritageClause): boolean => clause.token === ts.SyntaxKind.ExtendsKeyword,
      )?.types[0],
    )
  }
  private readonly ranges: Map<ts.Node, ClassRange> = new Map()
  private readonly children: Map<ts.Declaration, ts.ClassDeclaration[]> = new Map()

  public descendants(root: ts.ClassDeclaration): ReadonlySet<ts.ClassDeclaration> {
    const result: Set<ts.ClassDeclaration> = new Set([root])
    for (const owner of result) {
      const children: Option.Option<ts.ClassDeclaration[]> = Option.fromUndefinedOr(
        this.children.get(owner),
      )
      if (Option.isSome(children)) for (const child of children.value) result.add(child)
    }
    return result
  }

  public constructor(checker: ts.TypeChecker, scripts: readonly ts.SourceFile[]) {
    const classes: ts.ClassDeclaration[] = scripts.flatMap(
      (file: ts.SourceFile): ts.ClassDeclaration[] => file.statements.filter(ts.isClassDeclaration),
    )
    const roots: ts.ClassDeclaration[] = []
    for (const node of classes) {
      const parent: Option.Option<ts.ExpressionWithTypeArguments> = LuaClassRanges.base(node)
      if (Option.isNone(parent)) {
        roots.push(node)
        continue
      }
      const base: Option.Option<ts.Declaration> = Option.fromUndefinedOr(
        checker.getTypeAtLocation(parent.value.expression).getSymbol()?.valueDeclaration,
      )
      if (Option.isNone(base)) continue
      const list: Option.Option<ts.ClassDeclaration[]> = Option.fromUndefinedOr(
        this.children.get(base.value),
      )
      if (Option.isSome(list)) list.value.push(node)
      else this.children.set(base.value, [node])
    }
    if (this.children.size === 0 || !scripts.some(LuaClassRanges.hasTypeTest)) return
    let next: number = 1
    const numberClass: (node: ts.ClassDeclaration) => void = (node: ts.ClassDeclaration): void => {
      const first: number = next++
      const derived: Option.Option<ts.ClassDeclaration[]> = Option.fromUndefinedOr(
        this.children.get(node),
      )
      if (Option.isSome(derived)) for (const child of derived.value) numberClass(child)
      this.ranges.set(node, { first, last: next - 1 })
    }
    for (const root of roots) if (this.children.has(root)) numberClass(root)
  }

  private static hasTypeTest(this: void, node: ts.Node): boolean {
    return (
      node.kind === ts.SyntaxKind.InstanceOfKeyword ||
      ts.forEachChild(node, (child: ts.Node): boolean => LuaClassRanges.hasTypeTest(child)) === true
    )
  }

  public specialize(
    node: ts.BinaryExpression,
    expression: lua.Expression,
    checker: ts.TypeChecker,
  ): lua.Expression {
    if (
      node.operatorToken.kind !== ts.SyntaxKind.InstanceOfKeyword ||
      !lua.isCallExpression(expression) ||
      !ts.isIdentifier(node.right)
    )
      return expression
    let symbol: Option.Option<ts.Symbol> = Option.fromUndefinedOr(
      checker.getSymbolAtLocation(node.right),
    )
    if (Option.isSome(symbol) && (symbol.value.flags & ts.SymbolFlags.Alias) !== 0)
      symbol = Option.some(checker.getAliasedSymbol(symbol.value))
    const range: Option.Option<ClassRange> = Option.flatMap(
      symbol,
      (entry: ts.Symbol): Option.Option<ClassRange> =>
        Option.flatMap(
          Option.fromUndefinedOr(entry.valueDeclaration),
          (declaration: ts.Declaration): Option.Option<ClassRange> =>
            Option.fromUndefinedOr(this.ranges.get(declaration)),
        ),
    )
    if (Option.isSome(range))
      expression.params.push(
        lua.createNumericLiteral(range.value.first),
        lua.createNumericLiteral(range.value.last),
      )
    return expression
  }

  public encode(node: ts.ClassDeclaration, statements: readonly lua.Statement[]): void {
    const range: Option.Option<ClassRange> = Option.fromUndefinedOr(
      this.ranges.get(ts.getOriginalNode(node)),
    )
    if (Option.isNone(range)) return
    for (const statement of statements) {
      if (!lua.isAssignmentStatement(statement) && !lua.isVariableDeclarationStatement(statement))
        continue
      const factory: Option.Option<lua.CallExpression> = Option.fromUndefinedOr(
        statement.right?.find(lua.isCallExpression),
      )
      if (Option.isNone(factory)) continue
      const callee: lua.Expression = factory.value.expression
      if (!lua.isIdentifier(callee) || callee.text !== '__TS__Class') continue
      factory.value.params.push(
        lua.createNumericLiteral(range.value.first),
        lua.createNumericLiteral(range.value.last),
      )
      return
    }
  }
}
