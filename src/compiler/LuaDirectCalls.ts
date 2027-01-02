import { Dict, Option } from 'static-oop-for-aot'
import { LuaProject } from './LuaProject.ts'
import ts from 'typescript'
import * as lua from 'typescript-to-lua'
import { getLuaLibExportToFeatureMap } from 'typescript-to-lua/dist/LuaLib.js'
import { ReceiverFlow, type CallTarget } from './ReceiverFlow.ts'
import type { LuaClassRanges } from './LuaClassRanges.ts'

class DirectPrinter extends lua.LuaPrinter {
  private readonly replacements: WeakMap<lua.Expression, lua.CallExpression>
  public constructor(
    host: lua.EmitHost,
    program: ts.Program,
    file: string,
    replacements: WeakMap<lua.Expression, lua.CallExpression>,
  ) {
    super(host, program, file)
    this.replacements = replacements
  }
  /**
   * @fallback 没有已证明的直接调用目标时，打印原始表达式以保留动态分派。
   */
  public override printExpression(
    expression: lua.Expression,
  ): ReturnType<lua.LuaPrinter['printExpression']> {
    return super.printExpression(
      Option.fromUndefined<lua.Expression>(this.replacements.get(expression)).getOr(expression),
    )
  }
}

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
  private readonly replacements: WeakMap<lua.Expression, lua.CallExpression> = new WeakMap()
  public readonly printer = (
    program: ts.Program,
    host: lua.EmitHost,
    file: string,
    tree: lua.File,
  ): lua.PrintResult => {
    return new DirectPrinter(host, program, file, this.replacements).print(tree)
  }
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

  public readonly beforeTransform = (
    _program: ts.Program,
    _options: lua.CompilerOptions,
    host: lua.EmitHost,
  ): void => {
    this.exports = Array.from(getLuaLibExportToFeatureMap(lua.LuaTarget.Lua54, host).values())
  }

  public readonly visitors: lua.Visitors = {
    ...Dict.fromEntries([
      [
        ts.SyntaxKind.SourceFile,
        (file: ts.SourceFile, context: lua.TransformationContext): lua.File => {
          this.methods.clear()
          this.sites.clear()
          const tree: lua.File = LuaProject.transformFile(file, context)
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
            const batch: Option<MethodBinding[]> = Option.fromUndefined(pending.get(statement))
            if (batch.isNone()) continue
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
    ...Dict.fromEntries([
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
    ...Dict.fromEntries([[ts.SyntaxKind.CallExpression, this.call.bind(this)]]),
  }

  /**
   * @fallback 首次遇到该方法的调用点时，为它建立独立的空列表。
   */
  private call(node: ts.CallExpression, context: lua.TransformationContext): lua.Expression {
    const call: lua.Expression = context.superTransformExpression(node)
    if (
      !lua.isMethodCallExpression(call) ||
      !ts.isPropertyAccessExpression(node.expression) ||
      ts.isOptionalChain(node) ||
      ts.isOptionalChain(node.expression)
    )
      return call
    const target: Option<CallTarget> = this.flow.target(node.expression)
    if (target.isNone() || call.name.text !== node.expression.name.text) return call
    const method: ts.MethodDeclaration = target.value.method
    if (!this.methods.has(method) && method.getSourceFile() !== context.sourceFile)
      this.bindImport(target.value, context)
    const sites: CallSite[] = Option.fromUndefined(this.sites.get(method)).getOr([])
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
      const binding: Option<MethodBinding> = Option.fromUndefined(this.methods.get(method))
      if (binding.isNone() || !statements.has(binding.value.declaration)) continue
      used.push(binding.value)
      for (const { call, node } of sites) {
        const name: lua.Identifier = lua.setNodePosition(
          lua.cloneIdentifier(binding.value.name),
          call.name,
        )
        this.replacements.set(
          call,
          lua.createCallExpression(name, [call.prefixExpression, ...call.params], node),
        )
      }
    }
    return used
  }

  private availableLocals(tree: lua.File): number {
    let imports: number = 0
    for (const feature of this.exports) if (tree.luaLibFeatures.has(feature)) imports += 1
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
    const other: Option<NonNullable<lua.IfStatement['elseBlock']>> = Option.fromUndefined(
      statement.elseBlock,
    )
    return other.mapOr(first, (block: NonNullable<lua.IfStatement['elseBlock']>): number =>
      Math.max(
        first,
        lua.isBlock(block) ? LuaDirectCalls.locals(block.statements) : LuaDirectCalls.branch(block),
      ),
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
        Option.fromUndefined(method.body).isSome()
      )
        positions.set(method.getStart(), method)
    }
    for (const statement of statements.filter(lua.isAssignmentStatement)) {
      const line: Option<number> = Option.fromUndefined(statement.line)
      const column: Option<number> = Option.fromUndefined(statement.column)
      if (line.isNone() || column.isNone()) continue
      const slot: Option<lua.TableIndexExpression> = Option.fromUndefined(
        statement.left.find(lua.isTableIndexExpression),
      )
      if (slot.isNone() || !lua.isStringLiteral(slot.value.index)) continue
      const method: Option<ts.MethodDeclaration> = Option.fromUndefined(
        positions.get(
          owner.getSourceFile().getPositionOfLineAndCharacter(line.value, column.value),
        ),
      )
      if (method.isNone() || method.value.name.getText() !== slot.value.index.value) continue
      this.methods.set(method.value, {
        slot: slot.value,
        declaration: statement,
        name: lua.createIdentifier(context.createTempName('direct_' + slot.value.index.value)),
      })
    }
  }

  private bindImport(target: CallTarget, context: lua.TransformationContext): void {
    const imported: Option<ts.Expression> = this.flow.imported(target, context.sourceFile)
    if (imported.isNone()) return
    const reference: ts.Expression = imported.value
    const root: ts.Expression = ts.isPropertyAccessExpression(reference)
      ? reference.expression
      : reference
    if (!ts.isIdentifier(root)) return
    const symbol: Option<ts.Symbol> = Option.fromUndefined(
      context.checker.getSymbolAtLocation(root),
    )
    if (symbol.isNone() || (symbol.value.flags & ts.SymbolFlags.Alias) === 0) return
    const id: Option<lua.SymbolId> = Option.fromUndefined(context.symbolIdMaps.get(symbol.value))
    if (id.isNone()) return
    const imports: Option<lua.Statement[]> = Option.fromUndefined(context.scopeStack[0]).flatMap(
      (scope: lua.TransformationContext['scopeStack'][0]): Option<lua.Statement[]> =>
        Option.fromUndefined(scope.importStatements),
    )
    if (imports.isNone()) return
    for (const statement of imports.value) {
      if (!lua.isVariableDeclarationStatement(statement)) continue
      const local: Option<lua.Identifier> = Option.fromUndefined(
        statement.left.find((name: lua.Identifier): boolean =>
          Option.fromUndefined(name.symbolId).mapOr(
            false,
            (symbol: lua.SymbolId): boolean => symbol === id.value,
          ),
        ),
      )
      if (local.isNone()) continue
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
