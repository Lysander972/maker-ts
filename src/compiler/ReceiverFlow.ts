import { Option, Predicate } from 'effect'
import ts from 'typescript'
import { LuaClassRanges } from './LuaClassRanges.ts'

export interface CallTarget extends Origin {
  readonly method: ts.MethodDeclaration
}

interface Origin {
  readonly owner: ts.ClassDeclaration
  readonly reference: ts.Expression
  readonly statics: boolean
}

/**
 * @need implementation: impl-aot-class-calls
 */
export class ReceiverFlow {
  private readonly inputs: Map<ts.Declaration, ts.Expression[]> = new Map()
  private readonly escaped: Set<ts.Declaration> = new Set()
  private readonly exposed: Set<ts.ClassDeclaration> = new Set()
  private readonly calls: ts.CallExpression[] = []
  private readonly sources: Set<ts.SourceFile>
  private readonly cache: Map<ts.Declaration, readonly Origin[]> = new Map()
  private readonly dependencies: Map<ts.SourceFile, Set<ts.SourceFile>> = new Map()
  private readonly cyclic: Set<ts.SourceFile> = new Set()

  public constructor(
    private readonly checker: ts.TypeChecker,
    scripts: readonly ts.SourceFile[],
  ) {
    this.sources = new Set(scripts)
    for (const file of scripts) this.index(file)
    for (const call of this.calls) {
      const target: Option.Option<ts.Declaration> = this.declaration(call.expression)
      if (
        Option.isSome(target) &&
        ts.isFunctionDeclaration(target.value) &&
        !this.closed(target.value, call)
      )
        this.escaped.add(target.value)
    }
    for (const call of this.calls) this.connect(call)
    // 写入或逃逸会影响同一对象的所有别名，包括向上游传入的实参。
    for (const declaration of this.escaped) {
      const inputs: Option.Option<ts.Expression[]> = Option.fromUndefinedOr(
        this.inputs.get(declaration),
      )
      if (Option.isSome(inputs)) for (const input of inputs.value) this.escape(input)
    }
    const path: Set<ts.SourceFile> = new Set()
    const visit: (file: ts.SourceFile) => void = (file: ts.SourceFile): void => {
      if (path.has(file)) {
        for (const entry of path) this.cyclic.add(entry)
        return
      }
      const imports: Option.Option<Set<ts.SourceFile>> = Option.fromUndefinedOr(
        this.dependencies.get(file),
      )
      if (Option.isNone(imports)) return
      path.add(file)
      for (const dependency of imports.value) visit(dependency)
      path.delete(file)
      this.dependencies.delete(file)
    }
    for (const source of scripts) visit(source)
  }

  private index(file: ts.SourceFile): void {
    const imports: Set<ts.SourceFile> = new Set()
    for (const statement of file.statements) {
      if (
        (!ts.isImportDeclaration(statement) && !ts.isExportDeclaration(statement)) ||
        Predicate.isUndefined(statement.moduleSpecifier)
      )
        continue
      const dependency: Option.Option<ts.Declaration> = this.declaration(statement.moduleSpecifier)
      if (Option.isSome(dependency) && ts.isSourceFile(dependency.value))
        imports.add(dependency.value)
    }
    this.dependencies.set(file, imports)
    const visit: (node: ts.Node) => void = (node: ts.Node): void => {
      // typeof Types.Root 等类型查询中引用的类不产生运行时值传递。
      if (ts.isTypeNode(node)) return
      if (
        node.kind === ts.SyntaxKind.ThisKeyword &&
        !(ts.isPropertyAccessExpression(node.parent) && node.parent.expression === node)
      ) {
        const owner: Option.Option<ts.ClassDeclaration> = Option.fromUndefinedOr(
          ts.findAncestor(node, ts.isClassDeclaration),
        )
        if (Option.isSome(owner)) this.exposed.add(owner.value)
      }
      if (ts.isCallExpression(node)) this.calls.push(node)
      if (ts.isVariableDeclaration(node)) this.variable(node)
      if (ts.isIdentifier(node)) this.recordUse(node)
      ts.forEachChild(node, visit)
    }
    visit(file)
  }

  private recordUse(node: ts.Identifier): void {
    const parent: ts.Node = node.parent
    if (ts.isFunctionDeclaration(parent) && parent.name === node) return
    if (ts.isCallExpression(parent) && parent.expression === node) return
    if (!this.localUse(node)) {
      this.escape(node)
      return
    }
    // 函数赋给别名、作为回调传递或经 call/apply 调用时，直接调用点不再覆盖所有实参。
    const value: Option.Option<ts.Declaration> = this.declaration(node)
    if (Option.isSome(value) && ts.isFunctionDeclaration(value.value)) this.escaped.add(value.value)
  }

  private variable(node: ts.VariableDeclaration): void {
    if (
      !ts.isIdentifier(node.name) ||
      !ts.isVariableDeclarationList(node.parent) ||
      (node.parent.flags & ts.NodeFlags.Const) === 0 ||
      Predicate.isUndefined(node.initializer)
    )
      return
    this.inputs.set(node, [node.initializer])
    if ((ts.getCombinedModifierFlags(node) & ts.ModifierFlags.Export) !== 0) this.escaped.add(node)
  }

  private localUse(node: ts.Identifier): boolean {
    const parent: ts.Node = node.parent
    if (ts.isImportSpecifier(parent) || ts.isImportClause(parent) || ts.isNamespaceImport(parent))
      return true
    if (ts.isVariableDeclaration(parent))
      return (
        parent.name === node ||
        (ts.isIdentifier(parent.name) &&
          ts.isVariableDeclarationList(parent.parent) &&
          (parent.parent.flags & ts.NodeFlags.Const) !== 0)
      )
    if (ts.isClassDeclaration(parent) || ts.isFunctionDeclaration(parent) || ts.isParameter(parent))
      return parent.name === node
    if (ts.isCallExpression(parent)) return true
    if (ts.isNewExpression(parent)) return parent.expression === node
    if (ts.isPropertyAccessExpression(parent)) return this.memberUse(parent)
    return (
      ts.isBinaryExpression(parent) && parent.operatorToken.kind === ts.SyntaxKind.InstanceOfKeyword
    )
  }

  private memberUse(access: ts.PropertyAccessExpression): boolean {
    const parent: ts.Node = access.parent
    if (ts.isCallExpression(parent) && parent.expression === access) return true
    if (ts.isNewExpression(parent) && parent.expression === access) return true
    if (ts.isPropertyAccessExpression(parent)) return this.memberUse(parent)
    const member: Option.Option<ts.Declaration> = this.declaration(access.name)
    // 命名空间中的类作为参数时，connect 按整个表达式关联形参，不能提前判定为逃逸。
    if (ts.isCallExpression(parent) && Option.isSome(member) && ts.isClassDeclaration(member.value))
      return true
    return (
      Option.isSome(member) &&
      (ts.isGetAccessorDeclaration(member.value) ||
        ts.isSetAccessorDeclaration(member.value) ||
        ts.isPropertyDeclaration(member.value)) &&
      (this.checker.getTypeAtLocation(access).flags &
        (ts.TypeFlags.NumberLike | ts.TypeFlags.StringLike | ts.TypeFlags.BooleanLike)) !==
        0
    )
  }

  private declaration(node: ts.Node): Option.Option<ts.Declaration> {
    const symbol: Option.Option<ts.Symbol> = Option.fromUndefinedOr(
      this.checker.getSymbolAtLocation(node),
    )
    if (Option.isNone(symbol)) return Option.none()
    const target: ts.Symbol =
      (symbol.value.flags & ts.SymbolFlags.Alias) !== 0
        ? this.checker.getAliasedSymbol(symbol.value)
        : symbol.value
    return Option.fromUndefinedOr(target.valueDeclaration)
  }

  private escape(node: ts.Expression): void {
    const parent: ts.Node = node.parent
    const declaration: Option.Option<ts.Declaration> = ts.isShorthandPropertyAssignment(parent)
      ? Option.fromUndefinedOr(
          this.checker.getShorthandAssignmentValueSymbol(parent)?.valueDeclaration,
        )
      : ts.isExportSpecifier(parent)
        ? Option.fromUndefinedOr(
            this.checker.getExportSpecifierLocalTargetSymbol(parent)?.valueDeclaration,
          )
        : this.declaration(node)
    if (Option.isSome(declaration)) this.escaped.add(declaration.value)
  }

  private connect(call: ts.CallExpression): void {
    const target: Option.Option<ts.Declaration> = this.declaration(call.expression)
    if (
      Option.isNone(target) ||
      !ts.isFunctionDeclaration(target.value) ||
      !this.closed(target.value, call)
    ) {
      for (const argument of call.arguments) this.escape(argument)
      return
    }
    for (const [index, argument] of call.arguments.entries()) {
      const parameter: Option.Option<ts.ParameterDeclaration> = Option.fromUndefinedOr(
        target.value.parameters[index],
      )
      if (Option.isNone(parameter)) {
        this.escape(argument)
        continue
      }
      const values: Option.Option<ts.Expression[]> = Option.fromUndefinedOr(
        this.inputs.get(parameter.value),
      )
      if (Option.isSome(values)) values.value.push(argument)
      else this.inputs.set(parameter.value, [argument])
    }
  }

  private closed(fn: ts.FunctionDeclaration, call: ts.CallExpression): boolean {
    return (
      ts.isIdentifier(call.expression) &&
      ts.isSourceFile(fn.parent) &&
      ts.isExternalModule(fn.parent) &&
      fn.parent === call.getSourceFile() &&
      !this.escaped.has(fn) &&
      (ts.getCombinedModifierFlags(fn) & ts.ModifierFlags.Export) === 0 &&
      !call.arguments.some(ts.isSpreadElement) &&
      call.arguments.length === fn.parameters.length &&
      fn.parameters.every(
        (p: ts.ParameterDeclaration): boolean =>
          ts.isIdentifier(p.name) &&
          p.name.text !== 'this' &&
          Predicate.isUndefined(p.initializer) &&
          Predicate.isUndefined(p.dotDotDotToken),
      )
    )
  }

  private origins(node: ts.Expression): readonly Origin[] {
    if (ts.isNewExpression(node))
      return this.origins(node.expression).map((item: Origin): Origin => ({
        ...item,
        statics: false,
      }))
    if (!ts.isIdentifier(node) && !ts.isPropertyAccessExpression(node)) return []
    const value: Option.Option<ts.Declaration> = this.declaration(node)
    if (Option.isNone(value)) return []
    const entry: ts.Declaration = value.value
    if (ts.isClassDeclaration(entry)) return [{ owner: entry, reference: node, statics: true }]
    if (this.escaped.has(entry)) return []
    const known: Option.Option<readonly Origin[]> = Option.fromUndefinedOr(this.cache.get(entry))
    if (Option.isSome(known)) return known.value
    const inputs: Option.Option<ts.Expression[]> = Option.fromUndefinedOr(this.inputs.get(entry))
    if (Option.isNone(inputs)) return []
    // 递归转发无法在本轮证明唯一来源。
    this.cache.set(entry, [])
    const origins: Set<Origin> = new Set()
    for (const input of inputs.value) {
      const actual: readonly Origin[] = this.origins(input)
      if (actual.length === 0) return []
      for (const item of actual) origins.add(item)
    }
    const result: Origin[] = [...origins.values()]
    this.cache.set(entry, result)
    return result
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

  public target(access: ts.PropertyAccessExpression): Option.Option<CallTarget> {
    let result: Option.Option<CallTarget> = Option.none()
    for (const origin of this.origins(access.expression)) {
      if (!this.stable(origin.owner, origin.statics)) return Option.none()
      const type: ts.Type = origin.statics
        ? this.checker.getTypeAtLocation(origin.reference)
        : this.checker.getTypeAtLocation(origin.owner)
      const method: Option.Option<ts.Declaration> = Option.fromUndefinedOr(
        type.getProperty(access.name.text)?.valueDeclaration,
      )
      if (
        Option.isNone(method) ||
        !ts.isMethodDeclaration(method.value) ||
        Predicate.isUndefined(method.value.body) ||
        !ts.isIdentifier(method.value.name) ||
        method.value.name.text !== access.name.text
      )
        return Option.none()
      if (
        Option.isSome(result) &&
        (result.value.method !== method.value || result.value.statics !== origin.statics)
      )
        return Option.none()
      result = Option.some({ ...origin, method: method.value })
    }
    return result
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
