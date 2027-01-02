import { Dict, Option } from 'static-oop-for-aot'
import { StackPrinter, type LuaStack } from './LuaStack.ts'
import { LuaProject } from './LuaProject.ts'
import assert from 'node:assert/strict'
import { basename } from 'node:path'
import ts from 'typescript'
import * as lua from 'typescript-to-lua'
import { loadImportedLualibFeatures } from 'typescript-to-lua/dist/LuaLib.js'
import { LuaBindings } from './LuaBindings.ts'

interface ModuleBindings {
  readonly types: ReadonlyMap<lua.SymbolId, string>
}

interface EventParameter {
  readonly id: lua.Identifier
  readonly type: string
}

// 变量提升可能把 local 函数改写成赋值，在打印时给两种形式保留相同的调用签名。
class AnnotatedPrinter extends StackPrinter {
  private readonly signatures: WeakMap<lua.Expression, string>
  private readonly parameters: WeakMap<lua.Expression, EventParameter[]>
  private readonly bindings: ReadonlyMap<lua.SymbolId, string>
  private readonly results: WeakMap<lua.Expression, string>
  private readonly locals: LuaBindings
  public constructor(
    host: lua.EmitHost,
    program: ts.Program,
    file: string,
    signatures: WeakMap<lua.Expression, string>,
    parameters: WeakMap<lua.Expression, EventParameter[]>,
    bindings: ReadonlyMap<lua.SymbolId, string>,
    results: WeakMap<lua.Expression, string>,
    locals: LuaBindings,
    stack: Option<LuaStack>,
  ) {
    super(host, program, file, stack)
    this.signatures = signatures
    this.parameters = parameters
    this.bindings = bindings
    this.results = results
    this.locals = locals
  }
  public override printExpression(
    expression: lua.Expression,
  ): ReturnType<lua.LuaPrinter['printExpression']> {
    if (lua.isTableIndexExpression(expression)) {
      const alias: Option<lua.Identifier> = this.locals.alias(expression)
      if (alias.isSome())
        return this.createSourceNode(expression, alias.value.text, alias.value.text)
    }
    const code: ReturnType<lua.LuaPrinter['printExpression']> = super.printExpression(expression)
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
  /**
   * @fallback 局部声明没有前置注释时，从空列表开始追加类型。
   * @fallback 解构声明没有尾注时，只追加收窄后的类型。
   * @fallback 回调赋值没有前置注释时，只输出重载说明。
   */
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
    if (
      lua.isVariableDeclarationStatement(statement) &&
      Option.fromUndefined(statement.right).isSome()
    ) {
      // table.unpack 只向 LSP 提供 unknown?，解构后的类型由 TS 对该分支的元组收窄决定。
      const casts: string[] = statement.left.flatMap((id: lua.Identifier): string[] =>
        Option.fromUndefined(id.symbolId)
          .flatMap((symbol: lua.SymbolId): Option<string> =>
            Option.fromUndefined(this.bindings.get(symbol)),
          )
          .mapOr<string[]>([], (kind: string): string[] => ['-@cast ' + id.text + ' ' + kind]),
      )
      if (casts.length > 0)
        return super.printStatement({
          ...statement,
          trailingComments: [
            ...Option.fromUndefined(statement.trailingComments).getOr([]),
            ...casts,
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
 */
export class LuaAnnotations implements lua.Plugin {
  private readonly signatures: WeakMap<lua.Expression, string> = new WeakMap()
  private readonly parameters: WeakMap<lua.Expression, EventParameter[]> = new WeakMap()
  private readonly bindings: WeakMap<lua.File, ModuleBindings> = new WeakMap()
  private readonly results: WeakMap<lua.Expression, string> = new WeakMap()
  private readonly checker: ts.TypeChecker
  private readonly stack: Option<LuaStack>
  public constructor(checker: ts.TypeChecker, stack: Option<LuaStack> = Option.None()) {
    this.stack = stack
    this.checker = checker
  }
  public readonly printer = (
    program: ts.Program,
    host: lua.EmitHost,
    file: string,
    tree: lua.File,
  ): lua.PrintResult => {
    // 将官方运行库导入和业务声明交给同一轮词法绑定分析。
    const imports: lua.Statement[] = loadImportedLualibFeatures(
      tree.luaLibFeatures,
      lua.LuaTarget.Lua54,
      host,
    )
    for (const statement of imports) {
      if (!lua.isVariableDeclarationStatement(statement)) continue
      const binding: Option<lua.Identifier> = Option.fromUndefined(statement.left[0])
      if (binding.isSome() && binding.value.text === '__TS__StringSplit')
        statement.leadingComments = [
          '-@type fun(value: string, separator?: string, limit?: integer): string[]',
        ]
    }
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
      new LuaBindings(tree, sourceFile.value),
      this.stack,
    ).print(tree)
  }

  /**
   * 把第一层的原生接收者类型保留给 EmmyLua，避免未知参数吞掉错误成员。
   * @need implementation: impl-sdk-probe
   * @fallback 没有声明节点的符号不属于原生接口，按空声明集查找。
   */
  private nativeInterface(symbol: ts.Symbol): boolean {
    return Option.fromUndefined(symbol.declarations)
      .getOr([])
      .some(
        (d: ts.Declaration): boolean =>
          ts.isInterfaceDeclaration(d) &&
          ts.isModuleBlock(d.parent) &&
          d.parent.parent.name.text === 'maker/internal',
      )
  }
  private bindingShape(type: ts.Type, declaration: ts.Node): string {
    if (type.isUnion()) {
      const parts: Set<string> = new Set(
        type.types.map((t: ts.Type): string => this.bindingShape(t, declaration)),
      )
      return parts.has('') ? '' : [...parts].join('|')
    }
    const kind: string = this.scalar(type)
    if (kind !== 'table') return kind
    const native: Option<ts.Symbol> = Option.fromUndefined(type.getProperty('native'))
    if (native.isNone()) return type.isClassOrInterface() ? 'table' : ''
    const handle: ts.Type = this.checker.getTypeOfSymbolAtLocation(native.value, declaration)
    const name: Option<ts.Symbol> = Option.fromUndefined(handle.getSymbol())
    return name.isSome() && this.nativeInterface(name.value)
      ? '{ native: ' + name.value.name + ' }'
      : 'table'
  }
  /**
   * @fallback 函数原先没有前置注释时，仅输出原生参数注解。
   */
  private rawParameters(
    node: ts.FunctionDeclaration,
    context: lua.TransformationContext,
  ): lua.Statement[] {
    const statements: lua.Statement[] = context.superTransformStatements(node)
    const comments: string[] = []
    for (const param of node.parameters) {
      if (!ts.isIdentifier(param.name)) continue
      const symbol: Option<ts.Symbol> = Option.fromUndefined(
        this.checker.getTypeAtLocation(param).getSymbol(),
      )
      if (symbol.isNone() || !this.nativeInterface(symbol.value)) continue
      comments.push('-@param ' + param.name.text + ' ' + symbol.value.name)
    }
    if (comments.length > 0) {
      const initial: Option<lua.Statement> = Option.fromUndefined(statements[0])
      assert.ok(initial.isSome())
      const first: lua.Statement = initial.value
      first.leadingComments = [
        ...Option.fromUndefined(first.leadingComments).getOr([]),
        ...comments,
      ]
    }
    return statements
  }

  public readonly visitors: lua.Visitors = {
    ...Dict.fromEntries([
      [
        ts.SyntaxKind.FunctionDeclaration,
        (node: ts.FunctionDeclaration, context: lua.TransformationContext): lua.Statement[] =>
          this.rawParameters(node, context),
      ],
    ]),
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
            if (type !== type.getNonNullableType()) continue
            const kind: string = this.bindingShape(type, declaration.value)
            if (kind !== '') bindings.set(id, kind)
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

  /**
   * EmmyLua 对同名函数只按第一条签名推断最少参数。保留 TS 已解析到的短重载。
   * @need implementation: impl-sdk-clean-lua
   */
  private nativeCall(
    node: ts.CallExpression,
    method: ts.SignatureDeclaration,
    call: lua.Expression,
  ): void {
    if (!lua.isMethodCallExpression(call) && !lua.isCallExpression(call)) return
    const scope: Option<ts.ModuleDeclaration> = Option.fromUndefined(
      ts.findAncestor(method, ts.isModuleDeclaration),
    )
    if (scope.isNone() || scope.value.name.text !== 'maker/internal') return
    const tag: Option<ts.JSDocTag> = Option.fromUndefined(
      ts
        .getJSDocTags(method)
        .find((item: ts.JSDocTag): boolean => item.tagName.text === 'luaParameterTypes'),
    )
    const original: string[] = tag
      .flatMap((item: ts.JSDocTag): Option<string> =>
        Option.fromUndefined(item.comment).flatMap(
          (comment: NonNullable<ts.JSDocTag['comment']>): Option<string> =>
            Option.fromUndefined(ts.getTextOfJSDocComment(comment)),
        ),
      )
      .mapOr<string[]>([], (text: string): string[] => text.split(','))
    this.bindingArguments(node, call.params, original)
    // 回调包装复制表后，EmmyLua 只能推断出 table。保留 TypeScript 解析到的原生参数类型。
    if (this.stack.isSome()) {
      for (const param of call.params) {
        const input: Option<ts.Type> = Option.fromUndefined(
          this.stack.value.handlerTables.get(param),
        )
        if (input.isNone()) continue
        const symbol: Option<ts.Symbol> = Option.fromUndefined(input.value.getSymbol())
        if (symbol.isSome() && this.nativeInterface(symbol.value))
          this.results.set(param, symbol.value.name)
      }
    }
    if (
      lua.isMethodCallExpression(call) &&
      ts.isMethodSignature(method) &&
      ts.isPropertyAccessExpression(node.expression)
    )
      this.methodReceiver(node, method, call, node.expression)
  }
  private bindingArguments(
    node: ts.CallExpression,
    params: readonly lua.Expression[],
    original: readonly string[],
  ): void {
    for (const [i, arg] of node.arguments.entries()) {
      const value: Option<lua.Expression> = Option.fromUndefined(params[i])
      if (value.isNone()) continue
      const input: ts.Expression = ts.isPropertyAccessExpression(arg) ? arg.expression : arg
      if (!ts.isIdentifier(input)) continue
      const variable: Option<ts.Declaration> = Option.fromUndefined(
        this.checker.getSymbolAtLocation(input),
      ).flatMap((sym: ts.Symbol): Option<ts.Declaration> =>
        Option.fromUndefined(sym.valueDeclaration),
      )
      if (variable.isNone() || !ts.isBindingElement(variable.value)) continue
      this.bindingArgument(arg, value.value, variable.value, Option.fromUndefined(original[i]))
    }
  }
  private bindingArgument(
    arg: ts.Expression,
    output: lua.Expression,
    variable: ts.BindingElement,
    literal: Option<string>,
  ): void {
    const type: ts.Type = this.checker.getTypeAtLocation(arg)
    if (
      literal.isSome() &&
      (type.flags & ts.TypeFlags.NumberLike) !== 0 &&
      literal.value !== 'number'
    ) {
      this.results.set(output, literal.value)
    } else if (this.checker.getTypeAtLocation(variable.name).isUnion()) {
      const symbol: Option<ts.Symbol> = Option.fromUndefined(type.getSymbol())
      if (symbol.isSome() && this.nativeInterface(symbol.value))
        this.results.set(output, symbol.value.name)
      else if ((type.flags & ts.TypeFlags.NumberLike) !== 0) this.results.set(output, 'number')
    }
  }
  private methodReceiver(
    node: ts.CallExpression,
    method: ts.MethodSignature,
    call: lua.MethodCallExpression,
    access: ts.PropertyAccessExpression,
  ): void {
    const owner: ts.Node = method.parent
    const signatures: readonly ts.Signature[] = this.checker
      .getTypeAtLocation(node.expression)
      .getCallSignatures()
    const overload: boolean = signatures.some(
      (s: ts.Signature): boolean =>
        s.parameters.filter((p: ts.Symbol): boolean => (p.flags & ts.SymbolFlags.Optional) === 0)
          .length > node.arguments.length,
    )
    const optional: boolean = ts.isNonNullExpression(access.expression)
    if (
      !optional &&
      (!overload ||
        Option.fromUndefined(method.typeParameters).isSome() ||
        !ts.isInterfaceDeclaration(owner))
    )
      return
    const receiver: string = ts.isInterfaceDeclaration(owner) ? owner.name.text : 'table'
    this.receiverSignature(node, method, call, receiver)
  }
  private receiverSignature(
    node: ts.CallExpression,
    method: ts.MethodSignature,
    call: lua.MethodCallExpression,
    receiver: string,
  ): void {
    const args: string[] = ['self: ' + receiver]
    for (const param of method.parameters) {
      const value: ts.Type = this.checker.getTypeAtLocation(param).getNonNullableType()
      const name: Option<ts.Symbol> = Option.fromUndefined(value.getSymbol())
      const kind: string =
        name.isSome() && this.nativeInterface(name.value) ? name.value.name : this.scalar(value)
      if (kind === '' || Option.fromUndefined(param.dotDotDotToken).isSome()) return
      args.push(
        param.name.getText() +
          (Option.fromUndefined(param.questionToken).isSome() ? '?' : '') +
          ': ' +
          kind,
      )
    }
    const result: ts.Type = this.checker.getTypeAtLocation(node)
    const output: string = Option.fromUndefined(method.type).mapOr(
      false,
      (type: ts.TypeNode): boolean => type.getText() === 'LuaMultiReturn<[undefined]>',
    )
      ? 'nil'
      : this.scalar(result)
    if (output === '' && (result.flags & ts.TypeFlags.Void) === 0) return
    const suffix: string = output === '' ? '' : ': ' + output
    this.results.set(
      call.prefixExpression,
      '{ ' +
        method.name.getText().replaceAll("'", '') +
        ': fun(' +
        args.join(', ') +
        ')' +
        suffix +
        ' }',
    )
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
    const value: lua.Expression = lua.isParenthesizedExpression(expression)
      ? expression.expression
      : expression
    if (method.getSourceFile().isDeclarationFile && !ts.isJSDocSignature(method))
      this.nativeCall(node, method, value)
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

  /**
   * @fallback 没有声明节点的参数无法归属事件接口，按空声明集匹配。
   */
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
