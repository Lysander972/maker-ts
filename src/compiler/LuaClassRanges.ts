import { Option } from 'static-oop-for-aot'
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
  /**
   * @fallback 未写继承或实现子句的类没有父类，按空子句集合查询。
   */
  public static base(node: ts.ClassDeclaration): Option<ts.ExpressionWithTypeArguments> {
    const clauses: readonly ts.HeritageClause[] = Option.fromUndefined<
      readonly ts.HeritageClause[]
    >(node.heritageClauses).getOr([])
    return Option.fromUndefined(
      clauses.find(
        (clause: ts.HeritageClause): boolean => clause.token === ts.SyntaxKind.ExtendsKeyword,
      ),
    ).flatMap((clause: ts.HeritageClause): Option<ts.ExpressionWithTypeArguments> =>
      Option.fromUndefined(clause.types[0]),
    )
  }
  private readonly ranges: Map<ts.Node, ClassRange> = new Map()
  private readonly children: Map<ts.Declaration, ts.ClassDeclaration[]> = new Map()

  public descendants(root: ts.ClassDeclaration): ReadonlySet<ts.ClassDeclaration> {
    const result: Set<ts.ClassDeclaration> = new Set([root])
    for (const owner of result) {
      const children: Option<ts.ClassDeclaration[]> = Option.fromUndefined(this.children.get(owner))
      if (children.isSome()) for (const child of children.value) result.add(child)
    }
    return result
  }

  public constructor(checker: ts.TypeChecker, scripts: readonly ts.SourceFile[]) {
    const classes: ts.ClassDeclaration[] = scripts.flatMap(
      (file: ts.SourceFile): ts.ClassDeclaration[] => file.statements.filter(ts.isClassDeclaration),
    )
    const roots: ts.ClassDeclaration[] = []
    for (const node of classes) {
      const parent: Option<ts.ExpressionWithTypeArguments> = LuaClassRanges.base(node)
      if (parent.isNone()) {
        roots.push(node)
        continue
      }
      const base: Option<ts.Declaration> = Option.fromUndefined(
        checker.getTypeAtLocation(parent.value.expression).getSymbol(),
      ).flatMap((symbol: ts.Symbol): Option<ts.Declaration> =>
        Option.fromUndefined(symbol.valueDeclaration),
      )
      if (base.isNone()) continue
      const list: Option<ts.ClassDeclaration[]> = Option.fromUndefined(
        this.children.get(base.value),
      )
      if (list.isSome()) list.value.push(node)
      else this.children.set(base.value, [node])
    }
    if (this.children.size === 0 || !scripts.some(LuaClassRanges.hasTypeTest)) return
    const numberClass = (node: ts.ClassDeclaration, first: number): number => {
      let next: number = first + 1
      const derived: Option<ts.ClassDeclaration[]> = Option.fromUndefined(this.children.get(node))
      if (derived.isSome()) for (const child of derived.value) next = numberClass(child, next)
      this.ranges.set(node, { first, last: next - 1 })
      return next
    }
    let next: number = 1
    for (const root of roots) if (this.children.has(root)) next = numberClass(root, next)
  }

  private static hasTypeTest(this: void, node: ts.Node): boolean {
    return (
      node.kind === ts.SyntaxKind.InstanceOfKeyword ||
      Option.fromUndefined(ts.forEachChild(node, LuaClassRanges.hasTypeTest)).mapOr(
        false,
        (found: boolean): boolean => found,
      )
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
    let symbol: Option<ts.Symbol> = Option.fromUndefined(checker.getSymbolAtLocation(node.right))
    if (symbol.isSome() && (symbol.value.flags & ts.SymbolFlags.Alias) !== 0)
      symbol = Option.Some(checker.getAliasedSymbol(symbol.value))
    const range: Option<ClassRange> = symbol.flatMap((entry: ts.Symbol): Option<ClassRange> =>
      Option.fromUndefined(entry.valueDeclaration).flatMap(
        (declaration: ts.Declaration): Option<ClassRange> =>
          Option.fromUndefined(this.ranges.get(declaration)),
      ),
    )
    if (range.isSome())
      expression.params.push(
        lua.createNumericLiteral(range.value.first),
        lua.createNumericLiteral(range.value.last),
      )
    return expression
  }

  public encode(node: ts.ClassDeclaration, statements: readonly lua.Statement[]): void {
    const range: Option<ClassRange> = Option.fromUndefined(
      this.ranges.get(ts.getOriginalNode(node)),
    )
    if (range.isNone()) return
    for (const statement of statements) {
      if (!lua.isAssignmentStatement(statement) && !lua.isVariableDeclarationStatement(statement))
        continue
      const factory: Option<lua.CallExpression> = Option.fromUndefined(statement.right).flatMap(
        (values: readonly lua.Expression[]): Option<lua.CallExpression> =>
          Option.fromUndefined(values.find(lua.isCallExpression)),
      )
      if (factory.isNone()) continue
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
