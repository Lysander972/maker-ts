import { Option, Predicate } from 'effect'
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
  public constructor(
    host: lua.EmitHost,
    program: ts.Program,
    file: string,
    signatures: WeakMap<lua.Expression, string>,
    private readonly parameters: WeakMap<lua.Expression, EventParameter[]>,
    private readonly bindings: ReadonlyMap<lua.SymbolId, string>,
    private readonly results: WeakMap<lua.Expression, string>,
    private readonly locals: LuaBindings,
  ) {
    super(host, program, file)
    this.signatures = signatures
  }
  public override printExpression(
    expression: lua.Expression,
  ): ReturnType<lua.LuaPrinter['printExpression']> {
    if (lua.isTableIndexExpression(expression)) {
      const alias: Option.Option<lua.Identifier> = this.locals.alias(expression)
      if (Option.isSome(alias))
        return this.createSourceNode(expression, alias.value.text, alias.value.text)
    }
    const code: ReturnType<lua.LuaPrinter['printExpression']> = super.printExpression(expression)
    const result: Option.Option<string> = Option.fromUndefinedOr(this.results.get(expression))
    if (Option.isSome(result))
      return this.concatNodes('(', code, ' --[[@as ' + result.value + ']])')
    const comments: Option.Option<EventParameter[]> = Option.fromUndefinedOr(
      this.parameters.get(expression),
    )
    if (Option.isNone(comments)) return code
    const newline: string = '\n' + this.currentIndent
    const annotations: string[] = comments.value.map(
      (param: EventParameter): string => '---@param ' + param.id.text + ' ' + param.type,
    )
    return this.concatNodes(annotations.join(newline), newline, code)
  }
  public override printStatement(
    statement: lua.Statement,
  ): ReturnType<lua.LuaPrinter['printStatement']> {
    if (lua.isVariableDeclarationStatement(statement) && Predicate.isUndefined(statement.right)) {
      // 多个局部变量共享一行时，函数返回类型后的逗号也可能被解析为多返回值。
      const types: string[] = statement.left.flatMap((id: lua.Identifier): string[] =>
        Option.toArray(this.bindingType(id)).map((type: string): string =>
          statement.left.length > 1 && type.startsWith('fun(') ? '(' + type + ')' : type,
        ),
      )
      if (types.length === statement.left.length)
        return super.printStatement({
          ...statement,
          leadingComments: [
            ...Option.toArray(Option.fromUndefinedOr(statement.leadingComments)).flat(),
            '-@type ' + types.join(', '),
          ],
        })
    }
    if (lua.isVariableDeclarationStatement(statement) || lua.isAssignmentStatement(statement)) {
      const overload: Option.Option<string> = AnnotatedPrinter.signature(
        this.signatures,
        statement.right,
      )
      if (Option.isSome(overload))
        return super.printStatement({
          ...statement,
          leadingComments: [
            ...Option.toArray(Option.fromUndefinedOr(statement.leadingComments)).flat(),
            '-@overload ' + overload.value,
          ],
        })
    }
    return super.printStatement(statement)
  }
  private bindingType(id: lua.Identifier): Option.Option<string> {
    if (Predicate.isNotUndefined(id.symbolId) && this.bindings.has(id.symbolId))
      return Option.fromUndefinedOr(this.bindings.get(id.symbolId))
    return Option.fromUndefinedOr(this.signatures.get(id))
  }
  public static signature(
    signatures: WeakMap<lua.Expression, string>,
    values: lua.VariableDeclarationStatement['right'],
  ): Option.Option<string> {
    return Option.flatMap(
      Option.fromUndefinedOr(values?.[0]),
      (value: lua.Expression): Option.Option<string> =>
        Option.fromUndefinedOr(signatures.get(value)),
    )
  }
}

/**
 * @need implementation: impl-lua-lsp
 * @need implementation: impl-typescript-lua-translation
 * @need implementation: impl-runtime-pointer-handlers
 */
export class LuaAnnotations implements lua.Plugin {
  private readonly signatures: WeakMap<lua.Expression, string> = new WeakMap()
  private readonly parameters: WeakMap<lua.Expression, EventParameter[]> = new WeakMap()
  private readonly bindings: WeakMap<lua.File, ModuleBindings> = new WeakMap()
  private readonly results: WeakMap<lua.Expression, string> = new WeakMap()
  public constructor(private readonly checker: ts.TypeChecker) {}
  public readonly printer: lua.Printer = (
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
    return new AnnotatedPrinter(
      host,
      program,
      file,
      this.signatures,
      this.parameters,
      Option.getOrThrow(Option.fromUndefinedOr(this.bindings.get(tree))).types,
      this.results,
      new LuaBindings(tree, Option.getOrThrow(Option.fromUndefinedOr(program.getSourceFile(file)))),
    ).print(tree)
  }

  // 共享运行库由 TSTL 按功能读取，在组装前为各段补充 Lua 签名。
  public static readonly host: lua.EmitHost = {
    ...ts.sys,
    readFile: (file: string): ReturnType<ts.System['readFile']> => {
      const content: ReturnType<ts.System['readFile']> = ts.sys.readFile(file)
      if (
        Predicate.isUndefined(content) ||
        !file.replaceAll('\\', '/').includes('/lualib/universal/')
      )
        return content
      const source: string = LuaBindings.library(content)
      switch (basename(file)) {
        case 'Error.lua':
          // 固定目标为 Lua 5.4，保留该版本的堆栈起始层和消息格式。
          return source.replace(
            `if __TS__StringIncludes(_VERSION, "Lua 5.0") then
            return debug.traceback(("[Level " .. tostring(level)) .. "]")
        elseif _VERSION == "Lua 5.1" then
            return string.sub(
                debug.traceback("", level),
                2
            )
        else
            return debug.traceback(nil, level)
        end`,
            'return debug.traceback(nil, level)',
          )
        case 'ArrayReduce.lua':
        case 'ArrayReduceRight.lua':
          return '---@generic T\n---@param ... T\n---@return T\n' + source
        case 'Unpack.lua':
          return source.replace('table.unpack or unpack', 'table.unpack')
        case 'SparseArraySpread.lua':
          // Lua 5.4 的展开函数在 table 库中。
          return source.replace('unpack or table.unpack', 'table.unpack')
        case 'ArrayPushArray.lua':
          return source.replace(
            `for i = 1, #items do
        len = len + 1
        self[len] = items[i]
    end
    return len`,
            `local count = #items
    table.move(items, 1, count, len + 1, self)
    return len + count`,
          )
        case 'ArrayUnshift.lua':
          // table.move 支持同一数组内的重叠区间。
          return source.replace(
            `for i = #self, 1, -1 do
        self[i + numItemsToInsert] = self[i]
    end
    for i = 1, numItemsToInsert do
        self[i] = items[i]
    end`,
            `table.move(self, 1, #self, numItemsToInsert + 1)
    table.move(items, 1, numItemsToInsert, 1, self)`,
          )
        case 'ArrayConcat.lua':
          return source
            .replace(
              `local len = 0
    for i = 1, #self do
        len = len + 1
        result[len] = self[i]
    end`,
              `local len = #self
    table.move(self, 1, len, 1, result)`,
            )
            .replace(
              `for j = 1, #item do
                len = len + 1
                result[len] = item[j]
            end`,
              `local count = #item
            table.move(item, 1, count, len + 1, result)
            len = len + count`,
            )
        case 'ArraySplice.lua':
          // 三条分支都已确定删除数量，循环下标按整数处理。
          return source.replace(
            'local out = {}',
            '---@cast actualDeleteCount integer\n    local out = {}',
          )
        case 'ParseInt.lua':
          // 运行库使用零次或多次匹配，即使没有有效数字也会捕获空串。
          return source.replace(
            '__TS__Match(digits, pattern)',
            '__TS__Match(digits, pattern) --[[@as string]]',
          )
        case 'StringReplace.lua':
          return source.replace(
            'local after = sub(source, endPos',
            '---@cast endPos integer\n        local after = sub(source, endPos',
          )
        case 'StringSplit.lua':
          return source
            .replace(
              'function __TS__StringSplit',
              '---@return string[]\n    function __TS__StringSplit',
            )
            .replace(
              'currentPos = endPos',
              '---@cast endPos integer\n                currentPos = endPos',
            )
        case 'Map.lua':
        case 'Set.lua':
          // 迭代器调用会传入一个 nil 接收者。
          return source.replaceAll(
            'local function getFirstKey()',
            '---@overload fun(self: nil)\n        local function getFirstKey()',
          )
        default:
          return source
      }
    },
  }

  public readonly visitors: lua.Visitors = {
    ...Object.fromEntries([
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
    ...Object.fromEntries([
      [
        ts.SyntaxKind.SourceFile,
        (source: ts.SourceFile, context: lua.TransformationContext): lua.File => {
          const file: lua.File = Option.getOrThrow(
            Option.fromUndefinedOr(context.superTransformNode(source).find(lua.isFile)),
          )
          const bindings: Map<lua.SymbolId, string> = new Map()
          // 解构参数在函数头被拆成声明和赋值，符号编号只在当前模块内有效。
          for (const [id, info] of context.symbolInfoMap) {
            const declaration: Option.Option<ts.Declaration> = Option.fromUndefinedOr(
              info.symbol.valueDeclaration,
            )
            if (
              Option.isNone(declaration) ||
              !ts.isBindingElement(declaration.value) ||
              Predicate.isNotUndefined(declaration.value.initializer)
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
    ...Object.fromEntries([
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
    ...Object.fromEntries([
      [
        ts.SyntaxKind.ConditionalExpression,
        (node: ts.ConditionalExpression, context: lua.TransformationContext): lua.Expression => {
          if ((this.checker.getTypeAtLocation(node).flags & ts.TypeFlags.Boolean) === 0)
            return context.superTransformExpression(node)
          return this.temporary(node, context, 'boolean')
        },
      ],
    ]),
    ...Object.fromEntries([
      [
        ts.SyntaxKind.CallExpression,
        (node: ts.CallExpression, context: lua.TransformationContext): lua.Expression => {
          if (
            Predicate.isUndefined(node.questionDotToken) ||
            !ts.isPropertyAccessExpression(node.expression)
          )
            return this.call(node, context)
          // 可选方法调用先声明接收者，随后才赋值。保留该方法的可选性。
          return this.temporary(node, context, '{ ' + node.expression.name.text + '?: function }')
        },
      ],
    ]),
    ...Object.fromEntries(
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
    const local: Option.Option<lua.Statement> = Option.fromUndefinedOr(preceding[0])
    if (
      Option.isSome(local) &&
      lua.isVariableDeclarationStatement(local.value) &&
      Predicate.isUndefined(local.value.right) &&
      local.value.left[0]?.symbolId === lua.tempSymbolId &&
      (ts.isCallExpression(node) ||
        (lua.isIdentifier(result) && local.value.left[0].text === result.text))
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
        if (Predicate.isNotUndefined(events.getProperty(field.name)))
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
      this.checker
        .getTypeAtLocation(target)
        .getProperty('__makerWidgetProps')
        ?.declarations?.some(
          (d: ts.Declaration): boolean => basename(d.getSourceFile().fileName) === 'maker-ui.d.ts',
        ) === true
    )
  }

  private checkWidgetEvents(
    context: lua.TransformationContext,
    node: ts.CallExpression,
    method: ts.MethodSignature,
  ): void {
    if (!ts.isIdentifier(method.name)) return
    const name: string = method.name.text
    const first: Option.Option<ts.Expression> = Option.fromUndefinedOr(node.arguments[0])
    if (Option.isNone(first)) return
    if (name === 'assign') {
      if (!this.isWidgetAssign(method, first.value)) return
    } else if (basename(method.getSourceFile().fileName) !== 'maker-ui.d.ts') return
    if (name === 'OnEvent' || name === 'OffEvent') {
      const callback: Option.Option<ts.Expression> = Option.fromUndefinedOr(node.arguments[1])
      if (Option.isSome(callback))
        this.checkHandler(
          context,
          callback.value,
          first.value.getText(),
          this.checker.getTypeAtLocation(callback.value),
        )
      return
    }
    if (!['assign', 'Panel', 'Button', 'Label', 'SetStyle'].includes(name)) return
    const events: ts.Type = this.checker.getDeclaredTypeOfSymbol(
      Option.getOrThrow(
        Option.fromUndefinedOr(
          this.checker.resolveName('MakerWidgetEvents', method, ts.SymbolFlags.Type, false),
        ),
      ),
    )
    for (const source of name === 'assign' ? node.arguments.slice(1) : [first.value])
      this.checkEventFields(context, source, events)
  }

  private call(node: ts.CallExpression, context: lua.TransformationContext): lua.Expression {
    const expression: lua.Expression = context.superTransformExpression(node)
    const declaration: Option.Option<ts.SignatureDeclaration> = Option.fromUndefinedOr(
      this.checker.getResolvedSignature(node)?.getDeclaration(),
    )
    if (Option.isNone(declaration)) return expression
    const method: ts.SignatureDeclaration = declaration.value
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
      const handlers: Option.Option<ts.Expression> = Option.fromUndefinedOr(node.arguments[1])
      if (Option.isSome(handlers))
        this.checkEventFields(
          context,
          handlers.value,
          Option.getOrThrow(Option.fromUndefinedOr(this.checker.getContextualType(handlers.value))),
        )
      // 页面实例是 TS 的必需返回值。Lua 加载失败时直接将第二个返回值传给 assert。
      return lua.createCallExpression(lua.createIdentifier('assert'), [expression], node)
    }
    if (
      (!ts.isMethodDeclaration(method) && !ts.isFunctionDeclaration(method)) ||
      Predicate.isUndefined(method.type) ||
      method.body?.statements.some(ts.isSwitchStatement) !== true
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
        const value: Option.Option<lua.Expression> = Option.fromUndefinedOr(statement.right[0])
        if (
          Option.isSome(value) &&
          lua.isBinaryExpression(value.value) &&
          value.value.operator === lua.SyntaxKind.OrOperator &&
          lua.isIdentifier(value.value.left) &&
          value.value.left === statement.left[0]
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
      if (Predicate.isUndefined(param.type) || !ts.isIdentifier(param.name)) continue
      const symbol: Option.Option<ts.Symbol> = Option.fromUndefinedOr(
        this.checker.getTypeAtLocation(param).getSymbol(),
      )
      if (
        Option.isNone(symbol) ||
        symbol.value.declarations?.some(
          (d: ts.Declaration): boolean =>
            basename(d.getSourceFile().fileName) === 'Events.d.ts' &&
            d.getSourceFile().isDeclarationFile &&
            ts.isInterfaceDeclaration(d) &&
            ts.isModuleBlock(d.parent) &&
            d.parent.parent.name.text === 'maker',
        ) !== true
      )
        continue
      const binding: Option.Option<ts.Symbol> = Option.fromUndefinedOr(
        this.checker.getSymbolAtLocation(param.name),
      )
      if (Option.isNone(binding)) continue
      const id: Option.Option<lua.SymbolId> = Option.fromUndefinedOr(
        context.symbolIdMaps.get(binding.value),
      )
      if (Option.isNone(id)) continue
      const name: Option.Option<lua.Identifier> = Option.fromUndefinedOr(
        arrow.params?.find((p: lua.Identifier): boolean => p.symbolId === id.value),
      )
      if (Option.isSome(name)) comments.push({ id: name.value, type: symbol.value.name })
    }
    if (comments.length > 0) this.parameters.set(arrow, comments)
  }

  private tryResult(statements: readonly lua.Statement[]): void {
    for (const block of statements.filter(lua.isDoStatement)) {
      for (const local of block.statements.filter(lua.isVariableDeclarationStatement)) {
        // try/catch 内部闭包写入的 break、continue 标志初始为 nil，触发退出后为 true。
        if (
          Predicate.isUndefined(local.right) &&
          local.left.every(
            (id: lua.Identifier): boolean =>
              id.text === '____hasContinued' || id.text === '____hasBroken',
          )
        )
          local.leadingComments = ['-@type ' + local.left.map((): string => 'boolean?').join(', ')]
        if (local.left.length !== 3) continue
        const call: Option.Option<lua.Expression> = Option.fromUndefinedOr(local.right?.[0])
        // pcall 第二个值在失败时为错误信息，成功时为 TSTL 的返回标志或空值。
        if (
          Option.isSome(call) &&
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
    const signature: Option.Option<ts.Signature> = Option.fromUndefinedOr(
      type.getCallSignatures()[0],
    )
    if (Option.isNone(signature)) return
    const params: readonly ts.Symbol[] = signature.value.getParameters()
    const argumentsList: string[] = []
    // TS 允许回调忽略末尾实参。保留调用方声明的参数，避免把合法调用判为多传参数。
    if (Predicate.isUndefined(signature.value.thisParameter)) argumentsList.push('self: nil')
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
    const first: Option.Option<lua.Statement> = Option.fromUndefinedOr(statements[0])
    if (Option.isSome(first) && lua.isVariableDeclarationStatement(first.value)) {
      const init: Option.Option<lua.Expression> = Option.fromUndefinedOr(first.value.right?.[0])
      if (Option.isNone(init)) return
      const value: lua.Expression = init.value
      // 首次声明的 local 在等号右侧尚不可见。导出和后续合并由 TSTL 生成赋值。
      if (
        lua.isBinaryExpression(value) &&
        value.operator === lua.SyntaxKind.OrOperator &&
        lua.isIdentifier(value.left) &&
        value.left.symbolId === first.value.left[0]?.symbolId &&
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
    const target: lua.AssignmentLeftHandSideExpression = Option.getOrThrow(
      Option.fromUndefinedOr(statement.left[0]),
    )
    if (!lua.isIdentifier(target)) return
    const signature: Option.Option<string> = AnnotatedPrinter.signature(
      this.signatures,
      statement.right,
    )
    if (Option.isSome(signature)) this.signatures.set(target, signature.value)
    if (!lua.isVariableDeclarationStatement(statement) || Option.isSome(signature)) return
    const id: Option.Option<lua.SymbolId> = Option.fromUndefinedOr(target.symbolId)
    if (Option.isNone(id)) return
    const declaration: Option.Option<ts.Declaration> = Option.fromUndefinedOr(
      context.symbolInfoMap.get(id.value)?.symbol.valueDeclaration,
    )
    if (Option.isNone(declaration) || !ts.isVariableDeclaration(declaration.value)) return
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
    if (Predicate.isUndefined(declaration.initializer)) {
      if (
        value === type &&
        value.getCallSignatures().length === 0 &&
        value.getSymbol()?.declarations?.some(ts.isInterfaceDeclaration) === true
      )
        return this.objectType(value, declaration)
      return ''
    }
    const optional: boolean = value !== type
    const suffix: string = optional ? '?' : ''
    if (this.checker.isArrayType(value)) {
      const element: ts.Type = Option.getOrThrow(Option.fromUndefinedOr(value.getNumberIndexType()))
      const name: string = this.scalar(element)
      return name === '' || name === 'table' ? '' : name + '[]' + suffix
    }
    if (
      ((ts.getCombinedNodeFlags(declaration) & ts.NodeFlags.Const) === 0 ||
        (ts.isCallExpression(declaration.initializer) &&
          this.checker.getResolvedSignature(declaration.initializer)?.declaration?.getSourceFile()
            .isDeclarationFile === true)) &&
      (type.flags & ts.TypeFlags.Number) !== 0
    )
      return 'number'
    if (
      !optional ||
      (value.flags & ts.TypeFlags.Object) === 0 ||
      value.getCallSignatures().length > 0
    )
      return ''
    if (!ts.isConditionalExpression(declaration.initializer)) return ''
    const shape: string = this.objectType(value, declaration)
    return shape === '' ? '' : shape + '?'
  }

  private objectType(value: ts.Type, declaration: ts.Node): string {
    // 条件表达式会先写入临时变量，Lua 无法从 nil 分支推回对象成员。
    const fields: string[] = []
    for (const member of value.getProperties()) {
      const name: string = member.getName()
      const key: Option.Option<ts.DeclarationName> = Option.fromUndefinedOr(
        ts.getNameOfDeclaration(member.valueDeclaration),
      )
      if (Option.isNone(key) || !ts.isIdentifier(key.value) || name.includes('$')) return ''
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
