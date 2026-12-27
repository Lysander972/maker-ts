import { Option, Predicate } from 'effect'
import ts from 'typescript'
import { LuaClassRanges } from './LuaClassRanges.ts'

export interface CallTarget {
  readonly owner: ts.ClassDeclaration
  readonly reference: ts.Expression
  readonly statics: boolean
  readonly method: ts.MethodDeclaration
}

/**
 * @need implementation: impl-aot-class-calls
 */
export class ReceiverFlow {
  private readonly sources: Set<ts.SourceFile>
  private readonly cyclic: Set<ts.SourceFile> = new Set()
  // 外传的构造器或实例、可能被外部扩展的类、直接外传 this 的类。
  private readonly escaped: Set<ts.Node> = new Set()
  private readonly open: Set<ts.ClassDeclaration> = new Set()
  private readonly exposed: Set<ts.ClassDeclaration> = new Set()

  public constructor(
    private readonly checker: ts.TypeChecker,
    scripts: readonly ts.SourceFile[],
    private readonly ranges: LuaClassRanges,
  ) {
    this.sources = new Set(scripts)
    const visited: Set<ts.SourceFile> = new Set()
    const path: Set<ts.SourceFile> = new Set()
    const visit: (file: ts.SourceFile) => void = (file: ts.SourceFile): void => {
      if (path.has(file)) {
        for (const entry of path) this.cyclic.add(entry)
        return
      }
      if (visited.has(file) || !this.sources.has(file)) return
      visited.add(file)
      path.add(file)
      for (const node of file.statements) {
        if (
          (!ts.isImportDeclaration(node) && !ts.isExportDeclaration(node)) ||
          Predicate.isUndefined(node.moduleSpecifier)
        )
          continue
        const dependency: Option.Option<ts.Declaration> = this.declaration(node.moduleSpecifier)
        if (Option.isSome(dependency) && ts.isSourceFile(dependency.value)) visit(dependency.value)
      }
      path.delete(file)
      this.index(file)
    }
    for (const file of scripts) visit(file)
  }

  private index(node: ts.Node): void {
    if (ts.isTypeNode(node) || ts.isImportDeclaration(node)) return
    if (ts.isClassDeclaration(node)) {
      if (!ts.isSourceFile(node.parent)) {
        // 局部派生类没有顶层编号，不能把它的基类视作封闭类。
        const base: Option.Option<ts.ExpressionWithTypeArguments> = LuaClassRanges.base(node)
        if (Option.isSome(base)) this.escape(base.value.expression)
      } else if (
        !ts.isExternalModule(node.parent) ||
        (ts.getCombinedModifierFlags(node) & ts.ModifierFlags.Export) !== 0
      )
        this.open.add(node)
    }
    if (node.kind === ts.SyntaxKind.ThisKeyword && !this.receiverUse(node)) {
      const owner: Option.Option<ts.ClassDeclaration> = Option.fromUndefinedOr(
        ts.findAncestor(node, ts.isClassDeclaration),
      )
      if (Option.isSome(owner)) this.exposed.add(owner.value)
    }
    if (ts.isNewExpression(node) || ts.isIdentifier(node) || ts.isPropertyAccessExpression(node)) {
      if (!this.local(node)) this.escape(node)
    }
    ts.forEachChild(node, (child: ts.Node): void => {
      this.index(child)
    })
  }

  private local(node: ts.Expression): boolean {
    const parent: ts.Node = node.parent
    if (ts.isVariableDeclaration(parent))
      return parent.name === node || ReceiverFlow.constant(parent)
    if (
      ts.isClassDeclaration(parent) ||
      ts.isParameter(parent) ||
      ts.isMethodDeclaration(parent) ||
      ts.isFunctionDeclaration(parent)
    )
      return parent.name === node
    if (ts.isPropertyAccessExpression(parent) && parent.name === node) return true
    if (ts.isNewExpression(parent) || ts.isCallExpression(parent)) return parent.expression === node
    if (
      ts.isBinaryExpression(parent) &&
      parent.operatorToken.kind === ts.SyntaxKind.InstanceOfKeyword
    )
      return true
    return this.receiverUse(node)
  }

  private receiverUse(node: ts.Node): boolean {
    const access: ts.Node = node.parent
    if (!ts.isPropertyAccessExpression(access) || access.expression !== node) return false
    if (ts.isCallExpression(access.parent) && access.parent.expression === access) return true
    // 只认原接收者声明的字段和访问器。结构别名上的同名字段不能改变方法的身份。
    const receiver: ts.Expression = this.initializer(access.expression)
    const member: Option.Option<ts.Declaration> = Option.fromUndefinedOr(
      this.checker.getTypeAtLocation(receiver).getProperty(access.name.text)?.valueDeclaration,
    )
    return (
      Option.isSome(member) &&
      (ts.isPropertyDeclaration(member.value) ||
        ts.isGetAccessorDeclaration(member.value) ||
        ts.isSetAccessorDeclaration(member.value))
    )
  }

  private static constant(node: ts.VariableDeclaration): boolean {
    return (
      ts.isIdentifier(node.name) &&
      ts.isVariableDeclarationList(node.parent) &&
      (node.parent.flags & ts.NodeFlags.Const) !== 0 &&
      (ts.getCombinedModifierFlags(node) & ts.ModifierFlags.Export) === 0
    )
  }

  private declaration(node: ts.Node): Option.Option<ts.Declaration> {
    const symbol: Option.Option<ts.Symbol> = Option.fromUndefinedOr(
      ts.isShorthandPropertyAssignment(node.parent)
        ? this.checker.getShorthandAssignmentValueSymbol(node.parent)
        : ts.isExportSpecifier(node.parent)
          ? this.checker.getExportSpecifierLocalTargetSymbol(node.parent)
          : this.checker.getSymbolAtLocation(node),
    )
    if (Option.isNone(symbol)) return Option.none()
    const target: ts.Symbol =
      (symbol.value.flags & ts.SymbolFlags.Alias) !== 0
        ? this.checker.getAliasedSymbol(symbol.value)
        : symbol.value
    return Option.fromUndefinedOr(target.valueDeclaration)
  }

  // 只展开本模块 const 的初始化式。形参、返回值和类型断言都不是构造来源。
  private initializer(input: ts.Expression): ts.Expression {
    let node: ts.Expression = input
    const seen: Set<ts.Expression> = new Set()
    while (ts.isIdentifier(node) && !seen.has(node)) {
      seen.add(node)
      const entry: Option.Option<ts.Declaration> = this.declaration(node)
      if (
        Option.isNone(entry) ||
        !ts.isVariableDeclaration(entry.value) ||
        entry.value.getSourceFile() !== node.getSourceFile() ||
        !ReceiverFlow.constant(entry.value) ||
        Predicate.isUndefined(entry.value.initializer)
      )
        break
      node = entry.value.initializer
    }
    return node
  }

  private owner(node: ts.Expression): Option.Option<ts.ClassDeclaration> {
    if (!ts.isIdentifier(node) && !ts.isPropertyAccessExpression(node)) return Option.none()
    const declaration: Option.Option<ts.Declaration> = this.declaration(node)
    return Option.filter(declaration, ts.isClassDeclaration)
  }

  private escape(node: ts.Expression): void {
    const value: ts.Expression = this.initializer(node)
    const owner: Option.Option<ts.ClassDeclaration> = this.owner(
      ts.isNewExpression(value) ? this.initializer(value.expression) : value,
    )
    if (Option.isNone(owner)) return
    this.escaped.add(ts.isNewExpression(value) ? value : owner.value)
    this.open.add(owner.value)
  }

  public target(access: ts.PropertyAccessExpression): Option.Option<CallTarget> {
    // TSTL 生成的临时接收者没有源声明，只处理本次 Program 的表达式。
    if (!this.sources.has(access.expression.getSourceFile())) return Option.none()
    if (access.expression.kind === ts.SyntaxKind.ThisKeyword) return this.self(access)
    const value: ts.Expression = this.initializer(access.expression)
    if (this.escaped.has(value)) return Option.none()
    const reference: ts.Expression = ts.isNewExpression(value)
      ? this.initializer(value.expression)
      : value
    return Option.flatMap(
      this.owner(reference),
      (owner: ts.ClassDeclaration): Option.Option<CallTarget> =>
        this.lookup(owner, reference, !ts.isNewExpression(value), access.name.text),
    )
  }

  private self(access: ts.PropertyAccessExpression): Option.Option<CallTarget> {
    const method: Option.Option<ts.Node> = Option.fromUndefinedOr(
      ts.findAncestor(
        access,
        (node: ts.Node): boolean => ts.isFunctionLike(node) && !ts.isArrowFunction(node),
      ),
    )
    if (
      Option.isNone(method) ||
      !ts.isMethodDeclaration(method.value) ||
      !ts.isClassDeclaration(method.value.parent)
    )
      return Option.none()
    const statics: boolean =
      (ts.getCombinedModifierFlags(method.value) & ts.ModifierFlags.Static) !== 0
    let result: Option.Option<CallTarget> = Option.none()
    for (const owner of this.ranges.descendants(method.value.parent)) {
      if (this.open.has(owner) || Predicate.isUndefined(owner.name)) return Option.none()
      const next: Option.Option<CallTarget> = this.lookup(
        owner,
        owner.name,
        statics,
        access.name.text,
      )
      if (
        Option.isNone(next) ||
        (Option.isSome(result) && result.value.method !== next.value.method)
      )
        return Option.none()
      result = next
    }
    return result
  }

  private lookup(
    owner: ts.ClassDeclaration,
    reference: ts.Expression,
    statics: boolean,
    key: string,
  ): Option.Option<CallTarget> {
    if (!this.stable(owner, statics) || Predicate.isUndefined(owner.name)) return Option.none()
    const type: ts.Type = statics
      ? this.checker.getTypeOfSymbolAtLocation(
          Option.getOrThrow(Option.fromUndefinedOr(this.checker.getSymbolAtLocation(owner.name))),
          owner,
        )
      : this.checker.getTypeAtLocation(owner)
    const method: Option.Option<ts.Declaration> = Option.fromUndefinedOr(
      type.getProperty(key)?.valueDeclaration,
    )
    if (
      Option.isNone(method) ||
      !ts.isMethodDeclaration(method.value) ||
      Predicate.isUndefined(method.value.body) ||
      !ts.isIdentifier(method.value.name) ||
      method.value.name.text !== key
    )
      return Option.none()
    return Option.some({ owner, reference, statics, method: method.value })
  }

  private stable(owner: ts.ClassDeclaration, statics: boolean): boolean {
    if (
      !this.sources.has(owner.getSourceFile()) ||
      !ts.isSourceFile(owner.parent) ||
      this.exposed.has(owner) ||
      (statics && this.escaped.has(owner))
    )
      return false
    const base: Option.Option<ts.BaseType> = Option.fromUndefinedOr(
      this.checker.getTypeAtLocation(owner).getBaseTypes()?.[0],
    )
    if (Option.isNone(base)) return true
    const declaration: Option.Option<ts.Declaration> = Option.fromUndefinedOr(
      base.value.getSymbol()?.valueDeclaration,
    )
    return (
      Option.isSome(declaration) &&
      ts.isClassDeclaration(declaration.value) &&
      this.stable(declaration.value, statics)
    )
  }

  public imported(target: CallTarget, source: ts.SourceFile): Option.Option<ts.Expression> {
    if (
      this.cyclic.has(source) ||
      target.method.getSourceFile() === source ||
      target.reference.getSourceFile() !== source
    )
      return Option.none()
    let owner: ts.ClassDeclaration = target.owner
    let reference: ts.Expression = target.reference
    while (owner.getSourceFile() === source) {
      const base: Option.Option<ts.ExpressionWithTypeArguments> = LuaClassRanges.base(owner)
      if (Option.isNone(base)) return Option.none()
      reference = base.value.expression
      const declaration: Option.Option<ts.Declaration> = this.declaration(reference)
      if (Option.isNone(declaration) || !ts.isClassDeclaration(declaration.value))
        return Option.none()
      owner = declaration.value
    }
    return this.cyclic.has(owner.getSourceFile()) ? Option.none() : Option.some(reference)
  }
}
