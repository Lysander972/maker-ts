import { Option, Predicate } from 'effect'
import ts from 'typescript'
import * as lua from 'typescript-to-lua'
import { getLuaLibExportToFeatureMap } from 'typescript-to-lua/dist/LuaLib.js'
import { ReceiverFlow, type CallTarget } from './ReceiverFlow.ts'
import type { LuaClassRanges } from './LuaClassRanges.ts'

interface CallSite {
  readonly call: lua.MethodCallExpression
  readonly node: ts.CallExpression
}

interface MethodBinding {
  readonly slot: lua.TableIndexExpression
  readonly declaration: lua.Statement
  readonly name: lua.Identifier
}

/**
 * @need implementation: impl-aot-class-calls
 */
export class LuaDirectCalls implements lua.Plugin {
  private exports: readonly lua.LuaLibFeature[] = []
  private readonly methods: Map<ts.MethodDeclaration, MethodBinding> = new Map()
  private readonly sites: Map<ts.MethodDeclaration, CallSite[]> = new Map()
  private readonly flow: ReceiverFlow

  public constructor(
    checker: ts.TypeChecker,
    scripts: readonly ts.SourceFile[],
    ranges: LuaClassRanges,
  ) {
    this.flow = new ReceiverFlow(checker, scripts, ranges)
  }

  public readonly beforeTransform: NonNullable<lua.Plugin['beforeTransform']> = (
    _program: ts.Program,
    _options: lua.CompilerOptions,
    host: lua.EmitHost,
  ): void => {
    this.exports = Array.from(getLuaLibExportToFeatureMap(lua.LuaTarget.Lua54, host).values())
  }

  public readonly visitors: lua.Visitors = {
    ...Object.fromEntries([
      [
        ts.SyntaxKind.SourceFile,
        (file: ts.SourceFile, context: lua.TransformationContext): lua.File => {
          this.methods.clear()
          this.sites.clear()
          const tree: lua.File = Option.getOrThrow(
            Option.fromUndefinedOr(context.superTransformNode(file).find(lua.isFile)),
          )
          if (this.sites.size === 0) return tree
          const used: MethodBinding[] = this.rewrite(tree)
          if (used.length === 0) return tree
          const pending: Map<lua.Statement, MethodBinding[]> = Map.groupBy(
            used,
            (binding: MethodBinding): lua.Statement => binding.declaration,
          )
          // TSTL 会提升函数声明。先声明局部引用，等原方法定义完成再绑定。
          const locals: lua.Identifier[] = Array.from(
            used,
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
    if (Option.isNone(target) || call.name.text !== node.expression.name.text) return call
    const method: ts.MethodDeclaration = target.value.method
    if (!this.methods.has(method) && method.getSourceFile() !== context.sourceFile)
      this.bindImport(target.value, context)
    const sites: CallSite[] = Option.getOrElse(
      Option.fromUndefinedOr(this.sites.get(method)),
      (): CallSite[] => [],
    )
    sites.push({ call, node })
    this.sites.set(method, sites)
    return call
  }

  // 类方法体会先于整条类声明生成。等所有定义就位，再改写确实存在绑定的节点。
  private rewrite(tree: lua.File): MethodBinding[] {
    const used: MethodBinding[] = []
    const budget: number = this.availableLocals(tree)
    const candidates: [ts.MethodDeclaration, CallSite[]][] = [...this.sites].sort(
      (
        [, a]: [ts.MethodDeclaration, CallSite[]],
        [, b]: [ts.MethodDeclaration, CallSite[]],
      ): number => b.length - a.length,
    )
    const statements: Set<lua.Statement> = new Set(tree.statements)
    for (const [method, sites] of candidates) {
      if (used.length >= budget) break
      const binding: Option.Option<MethodBinding> = Option.fromUndefinedOr(this.methods.get(method))
      if (Option.isNone(binding) || !statements.has(binding.value.declaration)) continue
      used.push(binding.value)
      for (const { call, node } of sites) {
        const name: lua.Identifier = lua.setNodePosition(
          lua.cloneIdentifier(binding.value.name),
          call.name,
        )
        Object.assign(
          call,
          lua.createCallExpression(name, [call.prefixExpression, ...call.params], node),
        )
      }
    }
    return used
  }

  private availableLocals(tree: lua.File): number {
    let imports: number = 0
    for (const feature of this.exports) if (tree.luaLibFeatures.has(feature)) imports++
    // Lua 5.4 每个函数最多同时有 200 个局部变量。运行库有导入时还会声明 ____lualib。
    return 200 - (imports > 0 ? imports + 1 : 0) - LuaDirectCalls.locals(tree.statements)
  }

  private static locals(statements: readonly lua.Statement[]): number {
    let count: number = 0
    let peak: number = 0
    for (const statement of statements) {
      let nested: number = 0
      if (lua.isVariableDeclarationStatement(statement)) count += statement.left.length
      else if (lua.isDoStatement(statement)) nested = LuaDirectCalls.locals(statement.statements)
      else if (lua.isIfStatement(statement)) nested = LuaDirectCalls.branch(statement)
      else if (lua.isIterationStatement(statement)) {
        nested = LuaDirectCalls.locals(statement.body.statements)
        // 数值 for 有三个控制变量和一个循环变量，泛型 for 有四个控制变量。
        if (lua.isForStatement(statement)) nested += 4
        if (lua.isForInStatement(statement)) nested += 4 + statement.names.length
      }
      peak = Math.max(peak, count + nested)
    }
    return peak
  }

  private static branch(statement: lua.IfStatement): number {
    const first: number = LuaDirectCalls.locals(statement.ifBlock.statements)
    if (Predicate.isUndefined(statement.elseBlock)) return first
    return Math.max(
      first,
      lua.isBlock(statement.elseBlock)
        ? LuaDirectCalls.locals(statement.elseBlock.statements)
        : LuaDirectCalls.branch(statement.elseBlock),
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
      // 直接绑定后 Lua 能看到函数体。保留声明的标量返回类型，避免将返回值收窄为常量。
      const result: Option.Option<ts.TypeNode> = Option.fromUndefinedOr(method.value.type)
      if (
        Option.isSome(result) &&
        [
          ts.SyntaxKind.BooleanKeyword,
          ts.SyntaxKind.NumberKeyword,
          ts.SyntaxKind.StringKeyword,
        ].includes(result.value.kind)
      )
        statement.leadingComments = [
          ...Option.toArray(Option.fromUndefinedOr(statement.leadingComments)).flat(),
          '-@return ' + result.value.getText(),
        ]
      this.methods.set(method.value, {
        slot: slot.value,
        declaration: statement,
        name: lua.createIdentifier(context.createTempName('direct_' + slot.value.index.value)),
      })
    }
  }

  private bindImport(target: CallTarget, context: lua.TransformationContext): void {
    const imported: Option.Option<ts.Expression> = this.flow.imported(target, context.sourceFile)
    if (Option.isNone(imported)) return
    const reference: ts.Expression = imported.value
    const root: ts.Expression = ts.isPropertyAccessExpression(reference)
      ? reference.expression
      : reference
    if (!ts.isIdentifier(root)) return
    const symbol: Option.Option<ts.Symbol> = Option.fromUndefinedOr(
      context.checker.getSymbolAtLocation(root),
    )
    if (Option.isNone(symbol) || (symbol.value.flags & ts.SymbolFlags.Alias) === 0) return
    const id: Option.Option<lua.SymbolId> = Option.fromUndefinedOr(
      context.symbolIdMaps.get(symbol.value),
    )
    if (Option.isNone(id)) return
    const imports: Option.Option<lua.Statement[]> = Option.fromUndefinedOr(
      context.scopeStack[0]?.importStatements,
    )
    if (Option.isNone(imports)) return
    for (const statement of imports.value) {
      if (!lua.isVariableDeclarationStatement(statement)) continue
      const local: Option.Option<lua.Identifier> = Option.fromUndefinedOr(
        statement.left.find((name: lua.Identifier): boolean => name.symbolId === id.value),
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
      return
    }
  }
}
