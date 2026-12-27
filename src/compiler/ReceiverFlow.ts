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
  private readonly methodReceivers: Map<ts.MethodDeclaration, readonly Origin[]> = new Map()
  private readonly cache: Map<ts.Declaration, readonly Origin[]> = new Map()
  private readonly dependencies: Map<ts.SourceFile, Set<ts.SourceFile>> = new Map()
  private readonly cyclic: Set<ts.SourceFile> = new Set()
  private readonly openModules: Set<ts.SourceFile> = new Set()
  private readonly importedFunctions: Set<ts.FunctionDeclaration> = new Set()
  private readonly derived: Map<ts.ClassDeclaration, ts.ClassDeclaration[]> = new Map()
  private readonly openClasses: Set<ts.ClassDeclaration> = new Set()
  private readonly instances: ts.NewExpression[] = []

  public constructor(
    private readonly checker: ts.TypeChecker,
    scripts: readonly ts.SourceFile[],
  ) {
    this.sources = new Set(scripts)
    for (const file of scripts) this.index(file)
    this.findCycles(scripts)
    for (const call of this.calls) this.classify(call)
    for (const call of this.calls) this.connect(call)
    // 向上游回传可写和逃逸信息，Set 遍历也会访问本轮新加入的声明。
    for (const declaration of this.escaped) {
      const inputs: Option.Option<ts.Expression[]> = Option.fromUndefinedOr(
        this.inputs.get(declaration),
      )
      if (Option.isSome(inputs)) for (const input of inputs.value) this.escape(input)
    }
    for (const instance of this.instances) this.checkConstruction(instance)
  }

  private checkConstruction(node: ts.NewExpression): void {
    const parent: ts.Node = node.parent
    if (
      ts.isPropertyAccessExpression(parent) &&
      parent.expression === node &&
      this.memberUse(parent)
    )
      return
    if (ts.isVariableDeclaration(parent) && this.inputs.has(parent) && !this.escaped.has(parent))
      return
    if (ts.isCallExpression(parent)) {
      const target: Option.Option<ts.Declaration> = this.declaration(parent.expression)
      if (
        Option.isSome(target) &&
        ts.isFunctionDeclaration(target.value) &&
        this.closed(target.value)
      ) {
        const parameter: Option.Option<ts.ParameterDeclaration> = Option.fromUndefinedOr(
          target.value.parameters[parent.arguments.indexOf(node)],
        )
        if (Option.isSome(parameter) && !this.escaped.has(parameter.value)) return
      }
    }
    for (const origin of this.origins(node)) this.openClasses.add(origin.owner)
  }

  private hierarchy(node: ts.ClassDeclaration): void {
    if (
      !ts.isSourceFile(node.parent) ||
      !ts.isExternalModule(node.parent) ||
      (ts.getCombinedModifierFlags(node) & ts.ModifierFlags.Export) !== 0
    )
      this.openClasses.add(node)
    const base: Option.Option<ts.ExpressionWithTypeArguments> = LuaClassRanges.base(node)
    if (Option.isNone(base)) return
    const owner: Option.Option<ts.Declaration> = this.declaration(base.value.expression)
    if (Option.isNone(owner) || !ts.isClassDeclaration(owner.value)) return
    const children: ts.ClassDeclaration[] = Option.getOrElse(
      Option.fromUndefinedOr(this.derived.get(owner.value)),
      (): ts.ClassDeclaration[] => [],
    )
    children.push(node)
    this.derived.set(owner.value, children)
  }

  private classify(call: ts.CallExpression): void {
    const target: Option.Option<ts.Declaration> = this.declaration(call.expression)
    if (Option.isNone(target) || !ts.isFunctionDeclaration(target.value)) return
    const fn: ts.FunctionDeclaration = target.value
    if (
      !ts.isIdentifier(call.expression) ||
      call.arguments.some(ts.isSpreadElement) ||
      call.arguments.length !== fn.parameters.length
    ) {
      this.escaped.add(fn)
      return
    }
    if (fn.getSourceFile() === call.getSourceFile()) return
    if (this.cyclic.has(call.getSourceFile())) this.escaped.add(fn)
    else this.importedFunctions.add(fn)
  }

  private findCycles(scripts: readonly ts.SourceFile[]): void {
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
      if (Option.isSome(dependency) && ts.isSourceFile(dependency.value)) {
        imports.add(dependency.value)
        const bindings: Option.Option<ts.NamedImportBindings> = Option.fromUndefinedOr(
          ts.isImportDeclaration(statement) ? statement.importClause?.namedBindings : undefined,
        )
        if (
          ts.isExportDeclaration(statement) ||
          (Option.isSome(bindings) && ts.isNamespaceImport(bindings.value))
        )
          this.openModules.add(dependency.value)
      }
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
      if (ts.isClassDeclaration(node)) this.hierarchy(node)
      if (ts.isNewExpression(node)) this.instances.push(node)
      if (ts.isCallExpression(node)) this.recordCall(node)
      if (ts.isVariableDeclaration(node)) this.variable(node)
      if (ts.isIdentifier(node)) this.recordUse(node)
      ts.forEachChild(node, visit)
    }
    visit(file)
  }

  private recordCall(node: ts.CallExpression): void {
    if (node.expression.kind !== ts.SyntaxKind.ImportKeyword) {
      this.calls.push(node)
      return
    }
    const module: Option.Option<ts.Declaration> = Option.flatMap(
      Option.fromUndefinedOr(node.arguments[0]),
      (arg: ts.Expression): Option.Option<ts.Declaration> => this.declaration(arg),
    )
    if (Option.isSome(module) && ts.isSourceFile(module.value)) this.openModules.add(module.value)
    else for (const script of this.sources) this.openModules.add(script)
  }

  private recordUse(node: ts.Identifier): void {
    const parent: ts.Node = node.parent
    if (ts.isImportSpecifier(parent) || ts.isImportClause(parent) || ts.isNamespaceImport(parent))
      return
    if (
      (ts.isFunctionDeclaration(parent) || ts.isMethodDeclaration(parent)) &&
      parent.name === node
    )
      return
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
    const member: Option.Option<ts.Declaration> = this.declaration(access.name)
    // 命名空间中的类按完整接收者判断。只有类名能继续跟踪，方法取值后再调用 call 等会借出方法。
    if (Option.isSome(member) && ts.isClassDeclaration(member.value))
      return (
        ts.isCallExpression(parent) ||
        (ts.isPropertyAccessExpression(parent) && this.memberUse(parent))
      )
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
    return this.resolve(Option.fromUndefinedOr(this.checker.getSymbolAtLocation(node)))
  }

  private resolve(symbol: Option.Option<ts.Symbol>): Option.Option<ts.Declaration> {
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
      ? this.resolve(Option.fromUndefinedOr(this.checker.getShorthandAssignmentValueSymbol(parent)))
      : ts.isExportSpecifier(parent)
        ? this.resolve(
            Option.fromUndefinedOr(this.checker.getExportSpecifierLocalTargetSymbol(parent)),
          )
        : this.declaration(node)
    if (Option.isSome(declaration)) {
      this.escaped.add(declaration.value)
      if (ts.isSourceFile(declaration.value)) this.openModules.add(declaration.value)
    }
  }

  private connect(call: ts.CallExpression): void {
    const target: Option.Option<ts.Declaration> = this.declaration(call.expression)
    if (
      Option.isNone(target) ||
      !ts.isFunctionDeclaration(target.value) ||
      !this.closed(target.value)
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

  private closed(fn: ts.FunctionDeclaration): boolean {
    return (
      ts.isSourceFile(fn.parent) &&
      ts.isExternalModule(fn.parent) &&
      this.sources.has(fn.parent) &&
      !this.cyclic.has(fn.parent) &&
      !this.escaped.has(fn) &&
      ((ts.getCombinedModifierFlags(fn) & ts.ModifierFlags.Export) === 0 ||
        (this.importedFunctions.has(fn) && !this.openModules.has(fn.parent))) &&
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
    if (ts.isNewExpression(node)) return this.collect([node])
    const entry: Option.Option<ts.Declaration> = this.originDeclaration(node)
    if (Option.isNone(entry)) return []
    if (ts.isClassDeclaration(entry.value))
      return [{ owner: entry.value, reference: node, statics: true }]
    const known: Option.Option<readonly Origin[]> = Option.fromUndefinedOr(
      this.cache.get(entry.value),
    )
    if (Option.isSome(known)) return known.value
    const result: readonly Origin[] = this.collect([node])
    this.cache.set(entry.value, result)
    return result
  }

  // 回边只表示转发。按表达式和构造状态去重，整条链遍历完再缓存，避免互递归读取半途结果。
  private collect(inputs: readonly ts.Expression[]): readonly Origin[] {
    const result: Origin[] = []
    const constructors: ts.Expression[] = []
    const expand: (nodes: readonly ts.Expression[], statics: boolean) => boolean = (
      nodes: readonly ts.Expression[],
      statics: boolean,
    ): boolean => {
      const pending: Set<ts.Expression> = new Set(nodes)
      for (const input of pending) {
        if (statics && ts.isNewExpression(input)) {
          constructors.push(input.expression)
          continue
        }
        const source: Option.Option<ts.Declaration> = this.originDeclaration(input)
        if (Option.isNone(source)) return false
        if (ts.isClassDeclaration(source.value)) {
          result.push({ owner: source.value, reference: input, statics })
          continue
        }
        const next: Option.Option<readonly ts.Expression[]> = this.upstream(source.value)
        if (Option.isNone(next)) return false
        for (const argument of next.value) pending.add(argument)
      }
      return true
    }
    return expand(inputs, true) && expand(constructors, false) ? result : []
  }

  private originDeclaration(node: ts.Expression): Option.Option<ts.Declaration> {
    return ts.isIdentifier(node) || ts.isPropertyAccessExpression(node)
      ? this.declaration(node)
      : Option.none()
  }

  private upstream(source: ts.Declaration): Option.Option<readonly ts.Expression[]> {
    return this.escaped.has(source)
      ? Option.none()
      : Option.fromUndefinedOr(this.inputs.get(source))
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
    const origins: readonly Origin[] =
      access.expression.kind === ts.SyntaxKind.ThisKeyword
        ? this.receivers(access)
        : this.origins(access.expression)
    for (const origin of origins) {
      if (!this.stable(origin.owner, origin.statics)) return Option.none()
      const type: ts.Type = origin.statics
        ? this.checker.getTypeOfSymbolAtLocation(
            Option.getOrThrow(
              Option.fromUndefinedOr(this.checker.getTypeAtLocation(origin.owner).getSymbol()),
            ),
            origin.owner,
          )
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

  private receivers(access: ts.PropertyAccessExpression): readonly Origin[] {
    const method: Option.Option<ts.Node> = Option.fromUndefinedOr(
      ts.findAncestor(
        access,
        (node: ts.Node): boolean => ts.isFunctionLike(node) && !ts.isArrowFunction(node),
      ),
    )
    if (
      Option.isNone(method) ||
      !ts.isMethodDeclaration(method.value) ||
      !ts.isClassDeclaration(method.value.parent) ||
      this.escaped.has(method.value)
    )
      return []
    const statics: boolean =
      (ts.getCombinedModifierFlags(method.value) & ts.ModifierFlags.Static) !== 0
    const known: Option.Option<readonly Origin[]> = Option.fromUndefinedOr(
      this.methodReceivers.get(method.value),
    )
    if (Option.isSome(known)) return known.value
    const result: readonly Origin[] = this.descendants(method.value.parent, statics)
    this.methodReceivers.set(method.value, result)
    return result
  }

  private descendants(root: ts.ClassDeclaration, statics: boolean): readonly Origin[] {
    const classes: Set<ts.ClassDeclaration> = new Set([root])
    const result: Origin[] = []
    for (const owner of classes) {
      if (
        this.openClasses.has(owner) ||
        this.escaped.has(owner) ||
        Predicate.isUndefined(owner.name)
      )
        return []
      result.push({ owner, reference: owner.name, statics })
      const children: Option.Option<ts.ClassDeclaration[]> = Option.fromUndefinedOr(
        this.derived.get(owner),
      )
      if (Option.isSome(children)) for (const child of children.value) classes.add(child)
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
