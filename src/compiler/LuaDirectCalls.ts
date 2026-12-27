import { Option, Predicate } from 'effect'
import ts from 'typescript'
import * as lua from 'typescript-to-lua'
import { ReceiverFlow, type CallTarget } from './ReceiverFlow.ts'

interface MethodBinding {
  readonly slot: lua.TableIndexExpression
  readonly declaration: lua.Statement
  readonly name: lua.Identifier
}

/**
 * @need implementation: impl-aot-class-calls
 */
export class LuaDirectCalls implements lua.Plugin {
  private readonly methods: Map<ts.MethodDeclaration, MethodBinding> = new Map()
  private readonly used: Set<MethodBinding> = new Set()
  private readonly flow: ReceiverFlow

  public constructor(checker: ts.TypeChecker, scripts: readonly ts.SourceFile[]) {
    this.flow = new ReceiverFlow(checker, scripts)
  }

  public readonly visitors: lua.Visitors = {
    ...Object.fromEntries([
      [
        ts.SyntaxKind.SourceFile,
        (file: ts.SourceFile, context: lua.TransformationContext): lua.File => {
          this.methods.clear()
          this.used.clear()
          const tree: lua.File = Option.getOrThrow(
            Option.fromUndefinedOr(context.superTransformNode(file).find(lua.isFile)),
          )
          if (this.used.size === 0) return tree
          const pending: Map<lua.Statement, MethodBinding[]> = Map.groupBy(
            this.used,
            (binding: MethodBinding): lua.Statement => binding.declaration,
          )
          // TSTL 会提升函数声明。先声明局部引用，等原方法定义完成再绑定。
          const locals: lua.Identifier[] = Array.from(
            this.used,
            (binding: MethodBinding): lua.Identifier => lua.cloneIdentifier(binding.name),
          )
          const statements: lua.Statement[] = [lua.createVariableDeclarationStatement(locals)]
          for (const statement of tree.statements) {
            statements.push(statement)
            const batch: Option.Option<MethodBinding[]> = Option.fromUndefinedOr(
              pending.get(statement),
            )
            if (Option.isNone(batch)) continue
            for (const binding of batch.value)
              statements.push(
                lua.createAssignmentStatement(lua.cloneIdentifier(binding.name), binding.slot),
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
    const target: Option.Option<CallTarget> = this.flow.target(node.expression)
    if (Option.isNone(target)) return call
    const binding: Option.Option<MethodBinding> = this.binding(target.value, context)
    if (Option.isNone(binding)) return call
    this.used.add(binding.value)
    return lua.createCallExpression(
      lua.cloneIdentifier(binding.value.name, node.expression.name),
      [call.prefixExpression, ...call.params],
      node,
    )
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

  private binding(
    target: CallTarget,
    context: lua.TransformationContext,
  ): Option.Option<MethodBinding> {
    const known: Option.Option<MethodBinding> = Option.fromUndefinedOr(
      this.methods.get(target.method),
    )
    if (Option.isSome(known)) return known
    const imported: Option.Option<ts.Expression> = this.flow.imported(target, context.sourceFile)
    if (Option.isNone(imported)) return Option.none()
    const reference: ts.Expression = imported.value
    const root: ts.Expression = ts.isPropertyAccessExpression(reference)
      ? reference.expression
      : reference
    if (!ts.isIdentifier(root)) return Option.none()
    const symbol: Option.Option<ts.Symbol> = Option.fromUndefinedOr(
      context.checker.getSymbolAtLocation(root),
    )
    if (Option.isNone(symbol) || (symbol.value.flags & ts.SymbolFlags.Alias) === 0)
      return Option.none()
    const id: Option.Option<lua.SymbolId> = Option.fromUndefinedOr(
      context.symbolIdMaps.get(symbol.value),
    )
    if (Option.isNone(id)) return Option.none()
    return this.bindImport(target, reference, id.value, context)
  }

  private bindImport(
    target: CallTarget,
    reference: ts.Expression,
    id: lua.SymbolId,
    context: lua.TransformationContext,
  ): Option.Option<MethodBinding> {
    const imports: Option.Option<lua.Statement[]> = Option.fromUndefinedOr(
      context.scopeStack[0]?.importStatements,
    )
    if (Option.isNone(imports)) return Option.none()
    for (const statement of imports.value) {
      if (!lua.isVariableDeclarationStatement(statement)) continue
      const local: Option.Option<lua.Identifier> = Option.fromUndefinedOr(
        statement.left.find((name: lua.Identifier): boolean => name.symbolId === id),
      )
      if (Option.isNone(local)) continue
      // 用 TSTL 已生成的模块局部名，避免重做 require 或再次求值构造器表达式。
      const receiver: lua.Identifier = lua.cloneIdentifier(local.value)
      const owner: lua.Expression = ts.isPropertyAccessExpression(reference)
        ? lua.createTableIndexExpression(receiver, lua.createStringLiteral(reference.name.text))
        : receiver
      const table: lua.Expression = target.statics
        ? owner
        : lua.createTableIndexExpression(owner, lua.createStringLiteral('prototype'))
      const key: string = target.method.name.getText()
      const binding: MethodBinding = {
        slot: lua.createTableIndexExpression(table, lua.createStringLiteral(key)),
        declaration: statement,
        name: lua.createIdentifier(context.createTempName('direct_' + key)),
      }
      this.methods.set(target.method, binding)
      return Option.some(binding)
    }
    return Option.none()
  }
}
