import { Dict, Option } from 'static-oop-for-aot'
import { LuaProject } from './LuaProject.ts'
import assert from 'node:assert/strict'
import { basename } from 'node:path'
import ts from 'typescript'
import * as lua from 'typescript-to-lua'
import { loadImportedLualibFeatures } from 'typescript-to-lua/dist/LuaLib.js'
import {
  ContextType,
  getFunctionContextType,
} from 'typescript-to-lua/dist/transformation/utils/function-context.js'
import { LuaBindings } from './LuaBindings.ts'

interface ModuleBindings {
  readonly types: ReadonlyMap<lua.SymbolId, string>
}

interface EventParameter {
  readonly id: lua.Identifier
  readonly type: string
}

// 变量提升可能把 local 函数改写成赋值，在打印时给两种形式保留相同的调用签名。
class AnnotatedPrinter extends lua.LuaPrinter {
  private readonly signatures: WeakMap<lua.Expression, string>
  private readonly parameters: WeakMap<lua.Expression, EventParameter[]>
  private readonly bindings: ReadonlyMap<lua.SymbolId, string>
  private readonly results: WeakMap<lua.Expression, string>
  private readonly locals: LuaBindings
  private readonly preserveStack: boolean
  public constructor(
    host: lua.EmitHost,
    program: ts.Program,
    file: string,
    signatures: WeakMap<lua.Expression, string>,
    parameters: WeakMap<lua.Expression, EventParameter[]>,
    bindings: ReadonlyMap<lua.SymbolId, string>,
    results: WeakMap<lua.Expression, string>,
    locals: LuaBindings,
    preserveStack: boolean,
  ) {
    super(host, program, file)
    this.signatures = signatures
    this.parameters = parameters
    this.bindings = bindings
    this.results = results
    this.locals = locals
    this.preserveStack = preserveStack
  }
  public override printFunctionExpression(
    expression: lua.FunctionExpression,
  ): ReturnType<lua.LuaPrinter['printFunctionExpression']> {
    // TSTL 的单行箭头函数绕过 printReturnStatement，尾调用会丢掉事件处理器所在的帧。
    if (this.preserveStack && lua.isInlineFunctionExpression(expression)) {
      const first: Option<lua.Expression> = Option.fromUndefined(
        expression.body.statements[0].expressions[0],
      )
      if (
        first.isSome() &&
        (lua.isCallExpression(first.value) || lua.isMethodCallExpression(first.value))
      )
        return super.printFunctionExpression({
          ...expression,
          flags: expression.flags & ~lua.NodeFlags.Inline,
        })
    }
    return super.printFunctionExpression(expression)
  }

  public override printReturnStatement(
    statement: lua.ReturnStatement,
  ): ReturnType<lua.LuaPrinter['printReturnStatement']> {
    const call: Option<lua.Expression> = Option.fromUndefined(statement.expressions[0])
    if (
      !this.preserveStack ||
      statement.expressions.length !== 1 ||
      call.isNone() ||
      // 合成的 Start 必须尾调用运行时壳，只有带 TS 位置的调用才保留栈帧。
      Option.fromUndefined(call.value.line).isNone() ||
      (!lua.isCallExpression(call.value) && !lua.isMethodCallExpression(call.value))
    )
      return super.printReturnStatement(statement)
    const values: lua.TableIndexExpression = lua.createTableIndexExpression(
      lua.createIdentifier('____makerStack'),
      lua.createStringLiteral('values'),
    )
    return super.printReturnStatement({
      ...statement,
      expressions: [lua.createCallExpression(values, [call.value])],
    })
  }
  public override printExpression(
    expression: lua.Expression,
  ): ReturnType<lua.LuaPrinter['printExpression']> {
    if (lua.isTableIndexExpression(expression)) {
      const alias: Option<lua.Identifier> = this.locals.alias(expression)
      if (alias.isSome())
        return this.createSourceNode(expression, alias.value.text, alias.value.text)
    }
    const code: ReturnType<lua.LuaPrinter['printExpression']> = super.printExpression(
      this.locals.resolveCall(expression),
    )
    const result: Option<string> = Option.fromUndefined(this.results.get(expression))
    if (result.isSome()) return this.concatNodes('(', code, ' --[[@as ' + result.value + ']])')
    const comments: Option<EventParameter[]> = Option.fromUndefined(this.parameters.get(expression))
    if (comments.isNone()) return code
    const newline: string = '\n' + this.currentIndent
    const annotations: string[] = comments.value.map(
      (param: EventParameter): string => '---@param ' + param.id.text + ' ' + param.type,
    )
    return this.concatNodes(annotations.join(newline), newline, code)
  }
  public override printStatement(
    statement: lua.Statement,
  ): ReturnType<lua.LuaPrinter['printStatement']> {
    if (
      lua.isVariableDeclarationStatement(statement) &&
      Option.fromUndefined(statement.right).isNone()
    ) {
      // 多个局部变量共享一行时，函数返回类型后的逗号也可能被解析为多返回值。
      const types: string[] = statement.left.flatMap((id: lua.Identifier): string[] =>
        this.bindingType(id).mapOr<string[]>([], (type: string): string[] => [
          statement.left.length > 1 && type.startsWith('fun(') ? '(' + type + ')' : type,
        ]),
      )
      if (types.length === statement.left.length)
        return super.printStatement({
          ...statement,
          leadingComments: [
            ...Option.fromUndefined(statement.leadingComments).getOr([]),
            '-@type ' + types.join(', '),
          ],
        })
    }
    if (lua.isVariableDeclarationStatement(statement) || lua.isAssignmentStatement(statement)) {
      const overload: Option<string> = AnnotatedPrinter.signature(
        this.signatures,
        Option.fromUndefined(statement.right),
      )
      if (overload.isSome())
        return super.printStatement({
          ...statement,
          leadingComments: [
            ...Option.fromUndefined(statement.leadingComments).getOr([]),
            '-@overload ' + overload.value,
          ],
        })
    }
    return super.printStatement(statement)
  }
  private bindingType(id: lua.Identifier): Option<string> {
    const symbol: Option<lua.SymbolId> = Option.fromUndefined(id.symbolId)
    if (symbol.isSome() && this.bindings.has(symbol.value))
      return Option.fromUndefined(this.bindings.get(symbol.value))
    return Option.fromUndefined(this.signatures.get(id))
  }
  public static signature(
    signatures: WeakMap<lua.Expression, string>,
    values: Option<readonly lua.Expression[]>,
  ): Option<string> {
    return values
      .flatMap((items: readonly lua.Expression[]): Option<lua.Expression> =>
        Option.fromUndefined(items[0]),
      )
      .flatMap((value: lua.Expression): Option<string> =>
        Option.fromUndefined(signatures.get(value)),
      )
  }
}

/**
 * @need implementation: impl-lua-lsp
 * @need implementation: impl-typescript-lua-translation
 * @need implementation: impl-runtime-pointer-handlers
 * @need implementation: impl-aot-class-calls
 */
export class LuaAnnotations implements lua.Plugin {
  public readonly directCalls: WeakMap<lua.Expression, lua.CallExpression> = new WeakMap()
  private readonly signatures: WeakMap<lua.Expression, string> = new WeakMap()
  private readonly parameters: WeakMap<lua.Expression, EventParameter[]> = new WeakMap()
  private readonly bindings: WeakMap<lua.File, ModuleBindings> = new WeakMap()
  private readonly results: WeakMap<lua.Expression, string> = new WeakMap()
  private readonly checker: ts.TypeChecker
  private readonly preserveStack: boolean
  public constructor(checker: ts.TypeChecker, preserveStack: boolean = false) {
    this.checker = checker
    this.preserveStack = preserveStack
  }
  public readonly printer = (
    program: ts.Program,
    host: lua.EmitHost,
    file: string,
    tree: lua.File,
  ): lua.PrintResult => {
    // TSTL 在打印共享库导入时会替换文件前导文本。提前展开导入，让组件注册与词法绑定都参与打印。
    const imports: lua.Statement[] = loadImportedLualibFeatures(
      tree.luaLibFeatures,
      lua.LuaTarget.Lua54,
      host,
    )
    tree.statements.unshift(...imports)
    tree.luaLibFeatures.clear()
    const sourceFile: Option<ts.SourceFile> = Option.fromUndefined(program.getSourceFile(file))
    assert.ok(sourceFile.isSome())
    const moduleBindings: Option<ModuleBindings> = Option.fromUndefined(this.bindings.get(tree))
    assert.ok(moduleBindings.isSome())
    return new AnnotatedPrinter(
      host,
      program,
      file,
      this.signatures,
      this.parameters,
      moduleBindings.value.types,
      this.results,
      new LuaBindings(tree, sourceFile.value, this.directCalls),
      this.preserveStack && basename(file) !== '__maker_stack.ts',
    ).print(tree)
  }

  public readonly visitors: lua.Visitors = {
    ...Dict.fromEntries([
      [
        ts.SyntaxKind.Identifier,
        (node: ts.Identifier, context: lua.TransformationContext): lua.Expression => {
          const value: lua.Expression = context.superTransformExpression(node)
          // TSTL 生成导出表索引时丢失了标识符位置。
          if (lua.isTableIndexExpression(value)) lua.setNodeOriginal(value, node)
          return value
        },
      ],
    ]),
    ...Dict.fromEntries([
      [
        ts.SyntaxKind.SourceFile,
        (source: ts.SourceFile, context: lua.TransformationContext): lua.File => {
          const file: lua.File = LuaProject.transformFile(source, context)
          const bindings: Map<lua.SymbolId, string> = new Map()
          // 解构参数在函数头被拆成声明和赋值，符号编号只在当前模块内有效。
          for (const [id, info] of context.symbolInfoMap) {
            const declaration: Option<ts.Declaration> = Option.fromUndefined(
              info.symbol.valueDeclaration,
            )
            if (
              declaration.isNone() ||
              !ts.isBindingElement(declaration.value) ||
              Option.fromUndefined(declaration.value.initializer).isSome()
            )
              continue
            const type: ts.Type = this.checker.getTypeAtLocation(declaration.value.name)
            const kind: string = this.scalar(type)
            if (kind === 'number' || kind === 'string' || kind === 'boolean') bindings.set(id, kind)
          }
          this.bindings.set(file, { types: bindings })
          return file
        },
      ],
    ]),
    ...Dict.fromEntries([
      [
        ts.SyntaxKind.ArrowFunction,
        (node: ts.ArrowFunction, context: lua.TransformationContext): lua.Expression => {
          const arrow: lua.Expression = context.superTransformExpression(node)
          if (ts.isVariableDeclaration(node.parent)) this.arrowSignature(node, arrow)
          if (ts.isCallExpression(node.parent) && lua.isFunctionExpression(arrow))
            this.eventParameters(node, arrow, context)
          return arrow
        },
      ],
    ]),
    ...Dict.fromEntries([
      [
        ts.SyntaxKind.ConditionalExpression,
        (node: ts.ConditionalExpression, context: lua.TransformationContext): lua.Expression => {
          if ((this.checker.getTypeAtLocation(node).flags & ts.TypeFlags.Boolean) === 0)
            return context.superTransformExpression(node)
          return this.temporary(node, context, 'boolean')
        },
      ],
    ]),
    ...Dict.fromEntries([
      [
        ts.SyntaxKind.CallExpression,
        (node: ts.CallExpression, context: lua.TransformationContext): lua.Expression => {
          if (
            Option.fromUndefined(node.questionDotToken).isNone() ||
            !ts.isPropertyAccessExpression(node.expression)
          )
            return this.call(node, context)
          // 可选方法调用先声明接收者，随后才赋值。保留该方法的可选性。
          return this.temporary(node, context, '{ ' + node.expression.name.text + '?: function }')
        },
      ],
    ]),
    ...Dict.fromEntries(
      [
        ts.SyntaxKind.EnumDeclaration,
        ts.SyntaxKind.VariableStatement,
        ts.SyntaxKind.TryStatement,
        ts.SyntaxKind.SwitchStatement,
      ].map((kind: ts.SyntaxKind): readonly [ts.SyntaxKind, lua.FunctionVisitor<ts.Statement>] => [
        kind,
        (node: ts.Statement, context: lua.TransformationContext): lua.Statement[] => {
          const statements: lua.Statement[] = context.superTransformStatements(node)
          if (ts.isEnumDeclaration(node)) this.initializeEnum(node, statements)
          else if (ts.isTryStatement(node)) this.tryResult(statements)
          else if (ts.isSwitchStatement(node)) this.switchConditions(statements)
          else for (const statement of statements) this.annotateLocal(statement, context)
          return statements
        },
      ]),
    ),
  }

  private temporary(
    node: ts.Expression,
    context: lua.TransformationContext,
    type: string,
  ): lua.Expression {
    context.pushPrecedingStatements()
    const result: lua.Expression = context.superTransformExpression(node)
    const preceding: lua.Statement[] = context.popPrecedingStatements()
    const local: Option<lua.Statement> = Option.fromUndefined(preceding[0])
    if (
      local.isSome() &&
      lua.isVariableDeclarationStatement(local.value) &&
      Option.fromUndefined(local.value.right).isNone() &&
      Option.fromUndefined(local.value.left[0]).mapOr(false, (id: lua.Identifier): boolean =>
        Option.fromUndefined(id.symbolId).mapOr(
          false,
          (symbol: lua.SymbolId): boolean => symbol === lua.tempSymbolId,
        ),
      ) &&
      (ts.isCallExpression(node) ||
        Option.fromUndefined(local.value.left[0]).mapOr(
          false,
          (id: lua.Identifier): boolean => lua.isIdentifier(result) && id.text === result.text,
        ))
    )
      local.value.leadingComments = ['-@type ' + type]
    context.addPrecedingStatements(preceding)
    return result
  }

  // TS 允许把无 this 声明的独立函数赋给 this: void，TSTL 仍按原函数的上下文生成参数。
  private checkHandler(
    context: lua.TransformationContext,
    site: ts.Expression,
    name: string,
    type: ts.Type,
  ): void {
    const handler: ts.Type = type.getNonNullableType()
    if (
      (handler.flags & ts.TypeFlags.Never) !== 0 ||
      getFunctionContextType(context, handler) === ContextType.Void
    )
      return
    context.diagnostics.push({
      category: ts.DiagnosticCategory.Error,
      code: 9007,
      file: site.getSourceFile(),
      start: site.getStart(),
      length: site.getWidth(),
      messageText: name + ' 回调按点号调用，请为处理器声明 this: void 或使用对应的事件类型',
    })
  }

  private checkEventFields(
    context: lua.TransformationContext,
    source: ts.Expression,
    events: ts.Type,
  ): void {
    const type: ts.Type = this.checker.getTypeAtLocation(source)
    for (const part of type.isUnion() ? type.types : [type]) {
      for (const field of part.getProperties()) {
        if (Option.fromUndefined(events.getProperty(field.name)).isSome())
          this.checkHandler(
            context,
            source,
            field.name,
            this.checker.getTypeOfSymbolAtLocation(field, source),
          )
      }
    }
  }

  // Object.assign 也能匹配标准库的泛型重载，按目标类型检查所有源对象。
  private isWidgetAssign(method: ts.MethodSignature, target: ts.Expression): boolean {
    return (
      ts.isInterfaceDeclaration(method.parent) &&
      method.parent.name.text === 'ObjectConstructor' &&
      Option.fromUndefined(this.checker.getTypeAtLocation(target).getProperty('__makerWidgetProps'))
        .flatMap((symbol: ts.Symbol): Option<readonly ts.Declaration[]> =>
          Option.fromUndefined(symbol.declarations),
        )
        .mapOr(false, (decls: readonly ts.Declaration[]): boolean =>
          decls.some(
            (d: ts.Declaration): boolean =>
              basename(d.getSourceFile().fileName) === 'maker-ui.d.ts',
          ),
        )
    )
  }

  private checkWidgetEvents(
    context: lua.TransformationContext,
    node: ts.CallExpression,
    method: ts.MethodSignature,
  ): void {
    if (!ts.isIdentifier(method.name)) return
    const name: string = method.name.text
    const first: Option<ts.Expression> = Option.fromUndefined(node.arguments[0])
    if (first.isNone()) return
    if (name === 'assign') {
      if (!this.isWidgetAssign(method, first.value)) return
    } else if (basename(method.getSourceFile().fileName) !== 'maker-ui.d.ts') return
    if (name === 'OnEvent' || name === 'OffEvent') {
      const callback: Option<ts.Expression> = Option.fromUndefined(node.arguments[1])
      if (callback.isSome())
        this.checkHandler(
          context,
          callback.value,
          first.value.getText(),
          this.checker.getTypeAtLocation(callback.value),
        )
      return
    }
    if (!['assign', 'Panel', 'Button', 'Label', 'SetStyle'].includes(name)) return
    const eventSymbol: Option<ts.Symbol> = Option.fromUndefined(
      this.checker.resolveName('MakerWidgetEvents', method, ts.SymbolFlags.Type, false),
    )
    assert.ok(eventSymbol.isSome())
    const events: ts.Type = this.checker.getDeclaredTypeOfSymbol(eventSymbol.value)
    for (const source of name === 'assign' ? node.arguments.slice(1) : [first.value])
      this.checkEventFields(context, source, events)
  }

  private call(node: ts.CallExpression, context: lua.TransformationContext): lua.Expression {
    const expression: lua.Expression = context.superTransformExpression(node)
    const declaration: Option<NonNullable<ts.Signature['declaration']>> = Option.fromUndefined(
      this.checker.getResolvedSignature(node),
    ).flatMap((signature: ts.Signature): Option<NonNullable<ts.Signature['declaration']>> =>
      Option.fromUndefined(signature.declaration),
    )
    if (declaration.isNone()) return expression
    const method: NonNullable<ts.Signature['declaration']> = declaration.value
    if (ts.isMethodSignature(method)) this.checkWidgetEvents(context, node, method)
    if (
      ts.isMethodSignature(method) &&
      ts.isIdentifier(method.name) &&
      method.name.text === 'LoadJSON' &&
      basename(method.getSourceFile().fileName) === 'maker-ui.d.ts' &&
      ts.isTypeLiteralNode(method.parent) &&
      ts.isVariableDeclaration(method.parent.parent) &&
      method.parent.parent.name.getText() === 'UI'
    ) {
      const handlers: Option<ts.Expression> = Option.fromUndefined(node.arguments[1])
      if (handlers.isSome()) {
        const type: Option<ts.Type> = Option.fromUndefined(
          this.checker.getContextualType(handlers.value),
        )
        assert.ok(type.isSome())
        this.checkEventFields(context, handlers.value, type.value)
      }
      // 页面实例是 TS 的必需返回值。Lua 加载失败时直接将第二个返回值传给 assert。
      return lua.createCallExpression(lua.createIdentifier('assert'), [expression], node)
    }
    if (
      (!ts.isMethodDeclaration(method) && !ts.isFunctionDeclaration(method)) ||
      Option.fromUndefined(method.type).isNone() ||
      !Option.fromUndefined(method.body).mapOr(false, (body: ts.Block): boolean =>
        body.statements.some(ts.isSwitchStatement),
      )
    )
      return expression
    const type: ts.Type = this.checker.getTypeAtLocation(node)
    if (type !== type.getNonNullableType() || (type.flags & ts.TypeFlags.Object) === 0)
      return expression
    // TSTL 将 switch 打印成 repeat 和多个 if，Lua 无法推断已穷举的返回路径。
    const shape: string = this.objectType(type, node)
    if (shape !== '') this.results.set(expression, shape)
    return expression
  }

  private switchConditions(statements: readonly lua.Statement[]): void {
    // TSTL 复用同一个布尔量表示 case 是否命中，每次重新比较后解除上个分支的收窄。
    for (const loop of statements.filter(lua.isRepeatStatement)) {
      for (const statement of loop.body.statements.filter(lua.isAssignmentStatement)) {
        const value: Option<lua.Expression> = Option.fromUndefined(statement.right[0])
        if (
          value.isSome() &&
          lua.isBinaryExpression(value.value) &&
          value.value.operator === lua.SyntaxKind.OrOperator &&
          lua.isIdentifier(value.value.left) &&
          Option.fromUndefined(statement.left[0]).mapOr(
            false,
            (left: lua.AssignmentLeftHandSideExpression): boolean =>
              value.isSome() && lua.isBinaryExpression(value.value) && value.value.left === left,
          )
        )
          statement.trailingComments = ['-@cast ' + value.value.left.text + ' boolean']
      }
    }
  }

  private eventParameters(
    node: ts.ArrowFunction,
    arrow: lua.FunctionExpression,
    context: lua.TransformationContext,
  ): void {
    const comments: EventParameter[] = []
    for (const param of node.parameters) {
      if (Option.fromUndefined(param.type).isNone() || !ts.isIdentifier(param.name)) continue
      const symbol: Option<ts.Symbol> = Option.fromUndefined(
        this.checker.getTypeAtLocation(param).getSymbol(),
      )
      if (
        symbol.isNone() ||
        !Option.fromUndefined(symbol.value.declarations)
          .getOr([])
          .some(
            (d: ts.Declaration): boolean =>
              basename(d.getSourceFile().fileName) === 'Events.d.ts' &&
              d.getSourceFile().isDeclarationFile &&
              ts.isInterfaceDeclaration(d) &&
              ts.isModuleBlock(d.parent) &&
              d.parent.parent.name.text === 'maker/internal',
          )
      )
        continue
      const binding: Option<ts.Symbol> = Option.fromUndefined(
        this.checker.getSymbolAtLocation(param.name),
      )
      if (binding.isNone()) continue
      const id: Option<lua.SymbolId> = Option.fromUndefined(context.symbolIdMaps.get(binding.value))
      if (id.isNone()) continue
      const name: Option<lua.Identifier> = Option.fromUndefined(arrow.params).flatMap(
        (params: readonly lua.Identifier[]): Option<lua.Identifier> =>
          Option.fromUndefined(
            params.find((p: lua.Identifier): boolean =>
              Option.fromUndefined(p.symbolId).mapOr(
                false,
                (symbol: lua.SymbolId): boolean => symbol === id.value,
              ),
            ),
          ),
      )
      if (name.isSome()) comments.push({ id: name.value, type: symbol.value.name })
    }
    if (comments.length > 0) this.parameters.set(arrow, comments)
  }

  private tryResult(statements: readonly lua.Statement[]): void {
    for (const block of statements.filter(lua.isDoStatement)) {
      for (const local of block.statements.filter(lua.isVariableDeclarationStatement)) {
        // try/catch 内部闭包写入的 break、continue 标志初始为 nil，触发退出后为 true。
        if (
          Option.fromUndefined(local.right).isNone() &&
          local.left.every(
            (id: lua.Identifier): boolean =>
              id.text === '____hasContinued' || id.text === '____hasBroken',
          )
        )
          local.leadingComments = ['-@type ' + local.left.map((): string => 'boolean?').join(', ')]
        if (local.left.length !== 3) continue
        const call: Option<lua.Expression> = Option.fromUndefined(local.right).flatMap(
          (items: readonly lua.Expression[]): Option<lua.Expression> =>
            Option.fromUndefined(items[0]),
        )
        // pcall 第二个值在失败时为错误信息，成功时为 TSTL 的返回标志或空值。
        if (
          call.isSome() &&
          lua.isCallExpression(call.value) &&
          lua.isIdentifier(call.value.expression) &&
          call.value.expression.text === 'pcall'
        )
          local.leadingComments = ['-@type boolean, boolean|string|never|nil']
      }
    }
  }

  private arrowSignature(node: ts.ArrowFunction, arrow: lua.Expression): void {
    const type: ts.Type = this.checker.getTypeAtLocation(node.parent)
    const signature: Option<ts.Signature> = Option.fromUndefined(type.getCallSignatures()[0])
    if (signature.isNone()) return
    const params: readonly ts.Symbol[] = signature.value.getParameters()
    const argumentsList: string[] = []
    // TS 允许回调忽略末尾实参。保留调用方声明的参数，避免把合法调用判为多传参数。
    if (Option.fromUndefined(signature.value.thisParameter).isNone())
      argumentsList.push('self: nil')
    if (params.length === 0 && argumentsList.length === 0) return
    for (const param of params) {
      const kind: string = this.scalar(this.checker.getTypeOfSymbolAtLocation(param, node))
      if (kind === '') return
      argumentsList.push('arg' + String(argumentsList.length) + ': ' + kind)
    }
    const result: string = this.scalar(signature.value.getReturnType())
    this.signatures.set(
      arrow,
      'fun(' + argumentsList.join(', ') + ')' + (result === '' ? '' : ': ' + result),
    )
  }

  private initializeEnum(node: ts.EnumDeclaration, statements: readonly lua.Statement[]): void {
    const first: Option<lua.Statement> = Option.fromUndefined(statements[0])
    if (first.isSome() && lua.isVariableDeclarationStatement(first.value)) {
      const init: Option<lua.Expression> = Option.fromUndefined(first.value.right).flatMap(
        (items: readonly lua.Expression[]): Option<lua.Expression> =>
          Option.fromUndefined(items[0]),
      )
      if (init.isNone()) return
      const value: lua.Expression = init.value
      // 首次声明的 local 在等号右侧尚不可见。导出和后续合并由 TSTL 生成赋值。
      if (
        lua.isBinaryExpression(value) &&
        value.operator === lua.SyntaxKind.OrOperator &&
        lua.isIdentifier(value.left) &&
        Option.fromUndefined(first.value.left[0]).mapOr(
          false,
          (id: lua.Identifier): boolean =>
            lua.isIdentifier(value.left) &&
            Option.equals(
              Option.fromUndefined(value.left.symbolId),
              Option.fromUndefined(id.symbolId),
              (a: lua.SymbolId, b: lua.SymbolId): boolean => a === b,
            ),
        ) &&
        lua.isTableExpression(value.right)
      ) {
        first.value.right = [value.right]
        first.value.leadingComments = ['- TypeScript enum ' + node.name.text]
      }
    }
  }

  private annotateLocal(statement: lua.Statement, context: lua.TransformationContext): void {
    if (
      (!lua.isVariableDeclarationStatement(statement) && !lua.isAssignmentStatement(statement)) ||
      statement.left.length !== 1
    )
      return
    const targetOption: Option<lua.AssignmentLeftHandSideExpression> = Option.fromUndefined(
      statement.left[0],
    )
    assert.ok(targetOption.isSome())
    const target: lua.AssignmentLeftHandSideExpression = targetOption.value
    if (!lua.isIdentifier(target)) return
    const signature: Option<string> = AnnotatedPrinter.signature(
      this.signatures,
      Option.fromUndefined(statement.right),
    )
    if (signature.isSome()) this.signatures.set(target, signature.value)
    if (!lua.isVariableDeclarationStatement(statement) || signature.isSome()) return
    const id: Option<lua.SymbolId> = Option.fromUndefined(target.symbolId)
    if (id.isNone()) return
    const declaration: Option<ts.Declaration> = Option.fromUndefined(
      context.symbolInfoMap.get(id.value),
    ).flatMap(
      (
        info: NonNullable<ReturnType<lua.TransformationContext['symbolInfoMap']['get']>>,
      ): Option<ts.Declaration> => Option.fromUndefined(info.symbol.valueDeclaration),
    )
    if (declaration.isNone() || !ts.isVariableDeclaration(declaration.value)) return
    const type: ts.Type = this.checker.getTypeAtLocation(declaration.value.name)
    const annotation: string = this.localType(type, declaration.value)
    if (annotation !== '') {
      this.signatures.set(target, annotation)
      const local: lua.VariableDeclarationStatement = statement
      local.leadingComments = ['-@type ' + annotation]
    }
  }

  private localType(type: ts.Type, declaration: ts.VariableDeclaration): string {
    const value: ts.Type = type.getNonNullableType()
    const initial: Option<ts.Expression> = Option.fromUndefined(declaration.initializer)
    if (initial.isNone()) {
      if (
        value === type &&
        value.getCallSignatures().length === 0 &&
        Option.fromUndefined(value.getSymbol())
          .flatMap((symbol: ts.Symbol): Option<readonly ts.Declaration[]> =>
            Option.fromUndefined(symbol.declarations),
          )
          .mapOr(false, (decls: readonly ts.Declaration[]): boolean =>
            decls.some(ts.isInterfaceDeclaration),
          )
      )
        return this.objectType(value, declaration)
      return ''
    }
    const optional: boolean = value !== type
    const suffix: string = optional ? '?' : ''
    if (this.checker.isArrayType(value)) {
      const elementOption: Option<ts.Type> = Option.fromUndefined(value.getNumberIndexType())
      assert.ok(elementOption.isSome())
      const element: ts.Type = elementOption.value
      const name: string = this.scalar(element)
      return name === '' || name === 'table' ? '' : name + '[]' + suffix
    }
    if (
      ((ts.getCombinedNodeFlags(declaration) & ts.NodeFlags.Const) === 0 ||
        (ts.isCallExpression(initial.value) &&
          Option.fromUndefined(this.checker.getResolvedSignature(initial.value))
            .flatMap((signature: ts.Signature): Option<NonNullable<ts.Signature['declaration']>> =>
              Option.fromUndefined(signature.declaration),
            )
            .mapOr(
              false,
              (decl: NonNullable<ts.Signature['declaration']>): boolean =>
                decl.getSourceFile().isDeclarationFile,
            ))) &&
      (type.flags & ts.TypeFlags.Number) !== 0
    )
      return 'number'
    if (
      !optional ||
      (value.flags & ts.TypeFlags.Object) === 0 ||
      value.getCallSignatures().length > 0
    )
      return ''
    if (!ts.isConditionalExpression(initial.value)) return ''
    const shape: string = this.objectType(value, declaration)
    return shape === '' ? '' : shape + '?'
  }

  private objectType(value: ts.Type, declaration: ts.Node): string {
    // 条件表达式会先写入临时变量，Lua 无法从 nil 分支推回对象成员。
    const fields: string[] = []
    for (const member of value.getProperties()) {
      const name: string = member.getName()
      const key: Option<ts.DeclarationName> = Option.fromUndefined(member.valueDeclaration).flatMap(
        (decl: ts.Declaration): Option<ts.DeclarationName> =>
          Option.fromUndefined(ts.getNameOfDeclaration(decl)),
      )
      if (key.isNone() || !ts.isIdentifier(key.value) || name.includes('$')) return ''
      const field: ts.Type = this.checker.getTypeOfSymbolAtLocation(member, declaration)
      const base: ts.Type = field.getNonNullableType()
      const kind: string = this.scalar(base)
      if (kind === '') return ''
      fields.push(name + (field === base ? ': ' : '?: ') + kind)
    }
    return fields.length === 0 ? '' : '{ ' + fields.join(', ') + ' }'
  }

  private scalar(type: ts.Type): string {
    if ((type.flags & ts.TypeFlags.StringLike) !== 0) return 'string'
    if ((type.flags & ts.TypeFlags.NumberLike) !== 0) return 'number'
    if ((type.flags & ts.TypeFlags.BooleanLike) !== 0) return 'boolean'
    if (type.isUnion()) {
      const kinds: Set<string> = new Set(
        type.types.map((part: ts.Type): string => this.scalar(part)),
      )
      if (kinds.size === 1) return [...kinds].join('')
    }
    if (type.getCallSignatures().length > 0) return 'function'
    if ((type.flags & ts.TypeFlags.Object) !== 0) return 'table'
    return ''
  }
}
