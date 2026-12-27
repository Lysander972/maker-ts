import { Option, Predicate } from 'effect'
import ts from 'typescript'
import * as lua from 'typescript-to-lua'

interface MethodBinding {
  readonly slot: lua.TableIndexExpression
  readonly declaration: lua.AssignmentStatement
  readonly name: lua.Identifier
}

/**
 * @need implementation: impl-aot-class-calls
 */
export class LuaDirectCalls implements lua.Plugin {
  private readonly methods: Map<ts.MethodDeclaration, MethodBinding> = new Map()
  private readonly used: Set<MethodBinding> = new Set()
  private readonly escaped: Set<ts.Declaration> = new Set()
  private readonly exposed: Set<ts.ClassDeclaration> = new Set()

  public readonly visitors: lua.Visitors = {
    ...Object.fromEntries([
      [
        ts.SyntaxKind.SourceFile,
        (file: ts.SourceFile, context: lua.TransformationContext): lua.File => {
          this.methods.clear()
          this.used.clear()
          this.escaped.clear()
          this.exposed.clear()
          if (file.statements.some(ts.isClassDeclaration)) this.scan(file, context.checker)
          const tree: lua.File = Option.getOrThrow(
            Option.fromUndefinedOr(context.superTransformNode(file).find(lua.isFile)),
          )
          if (this.used.size === 0) return tree
          const pending: Map<lua.Statement, MethodBinding> = new Map()
          for (const binding of this.used) pending.set(binding.declaration, binding)
          // TSTL 会提升函数声明。先声明局部引用，等原方法定义完成再绑定。
          const locals: lua.Identifier[] = Array.from(
            this.used,
            (binding: MethodBinding): lua.Identifier => lua.cloneIdentifier(binding.name),
          )
          const statements: lua.Statement[] = [lua.createVariableDeclarationStatement(locals)]
          for (const statement of tree.statements) {
            statements.push(statement)
            const binding: Option.Option<MethodBinding> = Option.fromUndefinedOr(
              pending.get(statement),
            )
            if (Option.isSome(binding))
              statements.push(
                lua.createAssignmentStatement(
                  lua.cloneIdentifier(binding.value.name),
                  binding.value.slot,
                ),
              )
          }
          tree.statements = statements
          return tree
        },
      ],
    ]),
    ...Object.fromEntries([
      [
        ts.SyntaxKind.ClassDeclaration,
        (node: ts.ClassDeclaration, context: lua.TransformationContext): lua.Statement[] => {
          const statements: lua.Statement[] = context.superTransformStatements(node)
          const original: ts.Node = ts.getOriginalNode(node)
          if (ts.isClassDeclaration(original) && ts.isSourceFile(original.parent))
            this.register(original, statements, context)
          return statements
        },
      ],
    ]),
    ...Object.fromEntries([[ts.SyntaxKind.CallExpression, this.call.bind(this)]]),
  }

  private call(node: ts.CallExpression, context: lua.TransformationContext): lua.Expression {
    const call: lua.Expression = context.superTransformExpression(node)
    if (
      !lua.isMethodCallExpression(call) ||
      !ts.isPropertyAccessExpression(node.expression) ||
      ts.isOptionalChain(node) ||
      ts.isOptionalChain(node.expression)
    )
      return call
    const binding: Option.Option<MethodBinding> = this.resolve(node.expression, context.checker)
    if (Option.isNone(binding)) return call
    this.used.add(binding.value)
    return lua.createCallExpression(
      lua.cloneIdentifier(binding.value.name, node.expression.name),
      [call.prefixExpression, ...call.params],
      node,
    )
  }

  // 只接受精确构造的局部常量。作为参数、结构赋值或返回值逃逸后仍按原接收者分派。
  private scan(source: ts.SourceFile, checker: ts.TypeChecker): void {
    const visit: (node: ts.Node) => void = (node: ts.Node): void => {
      if (
        node.kind === ts.SyntaxKind.ThisKeyword &&
        !(ts.isPropertyAccessExpression(node.parent) && node.parent.expression === node)
      ) {
        const owner: Option.Option<ts.ClassDeclaration> = Option.fromUndefinedOr(
          ts.findAncestor(node, ts.isClassDeclaration),
        )
        if (Option.isSome(owner)) this.exposed.add(owner.value)
      }
      if (ts.isIdentifier(node) && !LuaDirectCalls.localUse(node)) {
        const parent: ts.Node = node.parent
        const symbol: Option.Option<ts.Symbol> = Option.fromUndefinedOr(
          ts.isShorthandPropertyAssignment(parent)
            ? checker.getShorthandAssignmentValueSymbol(parent)
            : ts.isExportSpecifier(parent)
              ? checker.getExportSpecifierLocalTargetSymbol(parent)
              : checker.getSymbolAtLocation(node),
        )
        if (Option.isSome(symbol) && Predicate.isNotUndefined(symbol.value.valueDeclaration))
          this.escaped.add(symbol.value.valueDeclaration)
      }
      ts.forEachChild(node, visit)
    }
    visit(source)
  }

  private static localUse(node: ts.Identifier): boolean {
    const parent: ts.Node = node.parent
    if ((ts.isVariableDeclaration(parent) || ts.isClassDeclaration(parent)) && parent.name === node)
      return true
    if (ts.isNewExpression(parent) && parent.expression === node) return true
    if (ts.isTypeQueryNode(parent)) return true
    if (ts.isExpressionWithTypeArguments(parent) || ts.isPartOfTypeNode(node)) return true
    if (
      ts.isPropertyAccessExpression(parent) &&
      parent.expression === node &&
      ts.isCallExpression(parent.parent) &&
      parent.parent.expression === parent
    )
      return true
    if (
      ts.isBinaryExpression(parent) &&
      parent.operatorToken.kind === ts.SyntaxKind.InstanceOfKeyword
    )
      return true
    return false
  }

  private register(
    owner: ts.ClassDeclaration,
    statements: readonly lua.Statement[],
    context: lua.TransformationContext,
  ): void {
    const positions: Map<number, ts.MethodDeclaration> = new Map()
    for (const method of owner.members) {
      if (
        ts.isMethodDeclaration(method) &&
        ts.isIdentifier(method.name) &&
        Predicate.isNotUndefined(method.body)
      )
        positions.set(method.getStart(), method)
    }
    for (const statement of statements) {
      if (
        !lua.isAssignmentStatement(statement) ||
        Predicate.isUndefined(statement.line) ||
        Predicate.isUndefined(statement.column)
      )
        continue
      const slot: Option.Option<lua.TableIndexExpression> = Option.fromUndefinedOr(
        statement.left.find(lua.isTableIndexExpression),
      )
      if (Option.isNone(slot) || !lua.isStringLiteral(slot.value.index)) continue
      const method: Option.Option<ts.MethodDeclaration> = Option.fromUndefinedOr(
        positions.get(
          owner.getSourceFile().getPositionOfLineAndCharacter(statement.line, statement.column),
        ),
      )
      if (Option.isNone(method) || method.value.name.getText() !== slot.value.index.value) continue
      this.methods.set(method.value, {
        slot: slot.value,
        declaration: statement,
        name: lua.createIdentifier(context.createTempName('direct_' + slot.value.index.value)),
      })
    }
  }

  private resolve(
    access: ts.PropertyAccessExpression,
    checker: ts.TypeChecker,
  ): Option.Option<MethodBinding> {
    const receiver: ts.Expression = access.expression
    if (ts.isNewExpression(receiver)) return this.constructed(receiver, access.name.text, checker)
    if (!ts.isIdentifier(receiver)) return Option.none()
    const value: Option.Option<ts.Declaration> = Option.fromUndefinedOr(
      checker.getSymbolAtLocation(receiver)?.valueDeclaration,
    )
    if (Option.isNone(value)) return Option.none()
    const entry: ts.Declaration = value.value
    if (ts.isClassDeclaration(entry) && this.stable(entry, checker, true))
      return this.lookup(checker.getTypeAtLocation(receiver), access.name.text)
    if (
      !ts.isVariableDeclaration(entry) ||
      !ts.isVariableDeclarationList(entry.parent) ||
      (entry.parent.flags & ts.NodeFlags.Const) === 0 ||
      (ts.getCombinedModifierFlags(entry) & ts.ModifierFlags.Export) !== 0 ||
      this.escaped.has(entry) ||
      Predicate.isUndefined(entry.initializer) ||
      !ts.isNewExpression(entry.initializer)
    )
      return Option.none()
    return this.constructed(entry.initializer, access.name.text, checker)
  }

  private constructed(
    node: ts.NewExpression,
    key: string,
    checker: ts.TypeChecker,
  ): Option.Option<MethodBinding> {
    if (!ts.isIdentifier(node.expression)) return Option.none()
    const owner: Option.Option<ts.Declaration> = Option.fromUndefinedOr(
      checker.getSymbolAtLocation(node.expression)?.valueDeclaration,
    )
    if (
      Option.isNone(owner) ||
      !ts.isClassDeclaration(owner.value) ||
      !this.stable(owner.value, checker, false)
    )
      return Option.none()
    return this.lookup(checker.getTypeAtLocation(node), key)
  }

  // 实例可能在构造和方法调用中泄露 this。静态调用还须排除类值被当成可写对象传出的情况。
  private stable(owner: ts.ClassDeclaration, checker: ts.TypeChecker, statics: boolean): boolean {
    if (
      this.exposed.has(owner) ||
      (statics &&
        (this.escaped.has(owner) ||
          (ts.getCombinedModifierFlags(owner) & ts.ModifierFlags.Export) !== 0))
    )
      return false
    const base: Option.Option<ts.BaseType> = Option.fromUndefinedOr(
      checker.getTypeAtLocation(owner).getBaseTypes()?.[0],
    )
    if (Option.isNone(base)) return true
    const declaration: Option.Option<ts.Declaration> = Option.fromUndefinedOr(
      base.value.getSymbol()?.valueDeclaration,
    )
    return (
      Option.isSome(declaration) &&
      ts.isClassDeclaration(declaration.value) &&
      declaration.value.getSourceFile() === owner.getSourceFile() &&
      this.stable(declaration.value, checker, statics)
    )
  }

  private lookup(type: ts.Type, key: string): Option.Option<MethodBinding> {
    const member: Option.Option<ts.Declaration> = Option.fromUndefinedOr(
      type.getProperty(key)?.valueDeclaration,
    )
    if (Option.isNone(member) || !ts.isMethodDeclaration(member.value)) return Option.none()
    return Option.fromUndefinedOr(this.methods.get(member.value))
  }
}
