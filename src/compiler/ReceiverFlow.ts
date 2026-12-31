import { Option } from 'static-oop-for-aot'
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
  private readonly checker: ts.TypeChecker
  private readonly ranges: LuaClassRanges

  public constructor(
    checker: ts.TypeChecker,
    scripts: readonly ts.SourceFile[],
    ranges: LuaClassRanges,
  ) {
    this.checker = checker
    this.ranges = ranges
    this.sources = new Set(scripts)
    const visited: Set<ts.SourceFile> = new Set()
    const path: Set<ts.SourceFile> = new Set()
    const visit = (file: ts.SourceFile): void => {
      if (path.has(file)) {
        for (const entry of path) this.cyclic.add(entry)
        return
      }
      if (visited.has(file) || !this.sources.has(file)) return
      visited.add(file)
      path.add(file)
      for (const node of file.statements) {
        if (!ts.isImportDeclaration(node) && !ts.isExportDeclaration(node)) continue
        const dependency: Option<ts.Declaration> = Option.fromUndefined(
          node.moduleSpecifier,
        ).flatMap((module: ts.Expression): Option<ts.Declaration> => this.declaration(module))
        if (dependency.isSome() && ts.isSourceFile(dependency.value)) visit(dependency.value)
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
        const base: Option<ts.ExpressionWithTypeArguments> = LuaClassRanges.base(node)
        if (base.isSome()) this.escape(base.value.expression)
      } else if (
        !ts.isExternalModule(node.parent) ||
        (ts.getCombinedModifierFlags(node) & ts.ModifierFlags.Export) !== 0
      )
        this.open.add(node)
    }
    if (node.kind === ts.SyntaxKind.ThisKeyword && !this.receiverUse(node)) {
      const owner: Option<ts.ClassDeclaration> = Option.fromUndefined(
        ts.findAncestor(node, ts.isClassDeclaration),
      )
      if (owner.isSome()) this.exposed.add(owner.value)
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
      return (
        Option.fromUndefined(parent.name).mapOr(
          false,
          (name: ts.DeclarationName): boolean => name === node,
        ) || ReceiverFlow.constant(parent)
      )
    if (
      ts.isClassDeclaration(parent) ||
      ts.isParameter(parent) ||
      ts.isMethodDeclaration(parent) ||
      ts.isFunctionDeclaration(parent)
    )
      return Option.fromUndefined(parent.name).mapOr(
        false,
        (name: ts.DeclarationName): boolean => name === node,
      )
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
    const member: Option<ts.Declaration> = Option.fromUndefined(
      this.checker.getTypeAtLocation(receiver).getProperty(access.name.text),
    ).flatMap((symbol: ts.Symbol): Option<ts.Declaration> =>
      Option.fromUndefined(symbol.valueDeclaration),
    )
    return (
      member.isSome() &&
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

  private declaration(node: ts.Node): Option<ts.Declaration> {
    const symbol: Option<ts.Symbol> = ts.isShorthandPropertyAssignment(node.parent)
      ? Option.fromUndefined(this.checker.getShorthandAssignmentValueSymbol(node.parent))
      : ts.isExportSpecifier(node.parent)
        ? Option.fromUndefined(this.checker.getExportSpecifierLocalTargetSymbol(node.parent))
        : Option.fromUndefined(this.checker.getSymbolAtLocation(node))
    if (symbol.isNone()) return Option.None()
    const target: ts.Symbol =
      (symbol.value.flags & ts.SymbolFlags.Alias) !== 0
        ? this.checker.getAliasedSymbol(symbol.value)
        : symbol.value
    return Option.fromUndefined(target.valueDeclaration)
  }

  // 只展开本模块 const 的初始化式。形参、返回值和类型断言都不是构造来源。
  private initializer(input: ts.Expression): ts.Expression {
    let node: ts.Expression = input
    const seen: Set<ts.Expression> = new Set()
    while (ts.isIdentifier(node) && !seen.has(node)) {
      seen.add(node)
      const entry: Option<ts.Declaration> = this.declaration(node)
      if (
        entry.isNone() ||
        !ts.isVariableDeclaration(entry.value) ||
        entry.value.getSourceFile() !== node.getSourceFile() ||
        !ReceiverFlow.constant(entry.value)
      )
        break
      const init: Option<ts.Expression> = Option.fromUndefined(entry.value.initializer)
      if (init.isNone()) break
      node = init.value
    }
    return node
  }

  private owner(node: ts.Expression): Option<ts.ClassDeclaration> {
    if (!ts.isIdentifier(node) && !ts.isPropertyAccessExpression(node)) return Option.None()
    const declaration: Option<ts.Declaration> = this.declaration(node)
    return declaration.filter(ts.isClassDeclaration)
  }

  private escape(node: ts.Expression): void {
    const value: ts.Expression = this.initializer(node)
    const owner: Option<ts.ClassDeclaration> = this.owner(
      ts.isNewExpression(value) ? this.initializer(value.expression) : value,
    )
    if (owner.isNone()) return
    this.escaped.add(ts.isNewExpression(value) ? value : owner.value)
    this.open.add(owner.value)
  }

  public target(access: ts.PropertyAccessExpression): Option<CallTarget> {
    // TSTL 生成的临时接收者没有源声明，只处理本次 Program 的表达式。
    if (!this.sources.has(access.expression.getSourceFile())) return Option.None()
    if (access.expression.kind === ts.SyntaxKind.ThisKeyword) return this.self(access)
    const value: ts.Expression = this.initializer(access.expression)
    if (this.escaped.has(value)) return Option.None()
    const reference: ts.Expression = ts.isNewExpression(value)
      ? this.initializer(value.expression)
      : value
    return this.owner(reference).flatMap((owner: ts.ClassDeclaration): Option<CallTarget> =>
      this.lookup(owner, reference, !ts.isNewExpression(value), access.name.text),
    )
  }

  private self(access: ts.PropertyAccessExpression): Option<CallTarget> {
    const method: Option<ts.Node> = Option.fromUndefined(
      ts.findAncestor(
        access,
        (node: ts.Node): boolean => ts.isFunctionLike(node) && !ts.isArrowFunction(node),
      ),
    )
    if (
      method.isNone() ||
      !ts.isMethodDeclaration(method.value) ||
      !ts.isClassDeclaration(method.value.parent)
    )
      return Option.None()
    const statics: boolean =
      (ts.getCombinedModifierFlags(method.value) & ts.ModifierFlags.Static) !== 0
    let result: Option<CallTarget> = Option.None()
    for (const owner of this.ranges.descendants(method.value.parent)) {
      const name: Option<ts.Identifier> = Option.fromUndefined(owner.name)
      if (this.open.has(owner) || name.isNone()) return Option.None()
      const next: Option<CallTarget> = this.lookup(owner, name.value, statics, access.name.text)
      if (next.isNone() || (result.isSome() && result.value.method !== next.value.method))
        return Option.None()
      result = next
    }
    return result
  }

  private lookup(
    owner: ts.ClassDeclaration,
    reference: ts.Expression,
    statics: boolean,
    key: string,
  ): Option<CallTarget> {
    if (!this.stable(owner, statics)) return Option.None()
    const declared: ts.Type = this.checker.getTypeAtLocation(owner)
    const symbol: Option<ts.Symbol> = Option.fromUndefined(declared.getSymbol())
    if (symbol.isNone()) return Option.None()
    const type: ts.Type = statics
      ? this.checker.getTypeOfSymbolAtLocation(symbol.value, owner)
      : declared
    const method: Option<ts.Declaration> = Option.fromUndefined(type.getProperty(key)).flatMap(
      (symbol: ts.Symbol): Option<ts.Declaration> => Option.fromUndefined(symbol.valueDeclaration),
    )
    if (
      method.isNone() ||
      !ts.isMethodDeclaration(method.value) ||
      Option.fromUndefined(method.value.body).isNone() ||
      !ts.isIdentifier(method.value.name) ||
      method.value.name.text !== key
    )
      return Option.None()
    return Option.Some({ owner, reference, statics, method: method.value })
  }

  private stable(owner: ts.ClassDeclaration, statics: boolean): boolean {
    if (
      !this.sources.has(owner.getSourceFile()) ||
      !ts.isSourceFile(owner.parent) ||
      this.exposed.has(owner) ||
      (statics && this.escaped.has(owner))
    )
      return false
    const base: Option<ts.BaseType> = Option.fromUndefined(
      this.checker.getTypeAtLocation(owner).getBaseTypes(),
    ).flatMap((types: readonly ts.BaseType[]): Option<ts.BaseType> =>
      Option.fromUndefined(types[0]),
    )
    if (base.isNone()) return true
    const declaration: Option<ts.Declaration> = Option.fromUndefined(
      base.value.getSymbol(),
    ).flatMap((symbol: ts.Symbol): Option<ts.Declaration> =>
      Option.fromUndefined(symbol.valueDeclaration),
    )
    return (
      declaration.isSome() &&
      ts.isClassDeclaration(declaration.value) &&
      this.stable(declaration.value, statics)
    )
  }

  public imported(target: CallTarget, source: ts.SourceFile): Option<ts.Expression> {
    if (
      this.cyclic.has(source) ||
      target.method.getSourceFile() === source ||
      target.reference.getSourceFile() !== source
    )
      return Option.None()
    let owner: ts.ClassDeclaration = target.owner
    let reference: ts.Expression = target.reference
    while (owner.getSourceFile() === source) {
      const base: Option<ts.ExpressionWithTypeArguments> = LuaClassRanges.base(owner)
      if (base.isNone()) return Option.None()
      reference = base.value.expression
      const declaration: Option<ts.Declaration> = this.declaration(reference)
      if (declaration.isNone() || !ts.isClassDeclaration(declaration.value)) return Option.None()
      owner = declaration.value
    }
    return this.cyclic.has(owner.getSourceFile()) ? Option.None() : Option.Some(reference)
  }
}
