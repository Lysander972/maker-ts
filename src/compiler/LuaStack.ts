import { Dict, Option } from 'static-oop-for-aot'
import { basename, dirname, relative, resolve } from 'node:path'
import ts from 'typescript'
import * as lua from 'typescript-to-lua'
import { LuaProject } from './LuaProject.ts'

/**
 * @need implementation: impl-lua-stack
 */
export class LuaStack implements lua.Plugin {
  /** 包装回调的表仍然保留输入对象的全部字段。 */
  public readonly handlerTables: WeakMap<lua.Expression, ts.Type> = new WeakMap()
  public static readonly module: string = '__maker_stack'
  private readonly root: string
  public readonly path: string
  public constructor(root: string, scripts: string) {
    this.root = root
    this.path = resolve(scripts, LuaStack.module + '.lua')
  }

  public readonly printer = (
    program: ts.Program,
    host: lua.EmitHost,
    file: string,
    tree: lua.File,
  ): lua.PrintResult => new StackPrinter(host, program, file, Option.Some(this)).print(tree)

  // Lua 尾调用会丢失当前帧。values 透传多返回值及其中的 nil。
  private static preserveReturn(statement: lua.ReturnStatement): void {
    const call: Option<lua.Expression> = Option.fromUndefined(statement.expressions[0])
    if (
      statement.expressions.length !== 1 ||
      call.isNone() ||
      Option.fromUndefined(call.value.line).isNone() ||
      (!lua.isCallExpression(call.value) && !lua.isMethodCallExpression(call.value))
    )
      return
    const values: lua.TableIndexExpression = lua.createTableIndexExpression(
      lua.createIdentifier('____makerStack'),
      lua.createStringLiteral('values'),
    )
    statement.expressions.splice(0, 1, lua.createCallExpression(values, [call.value]))
  }

  public readonly visitors: lua.Visitors = {
    ...Dict.fromEntries([
      [
        ts.SyntaxKind.ReturnStatement,
        (node: ts.ReturnStatement, context: lua.TransformationContext): lua.Statement[] => {
          const statements: lua.Statement[] = context.superTransformStatements(node)
          if (basename(context.sourceFile.fileName) !== LuaStack.module + '.ts')
            for (const statement of statements)
              if (lua.isReturnStatement(statement)) LuaStack.preserveReturn(statement)
          return statements
        },
      ],
    ]),
    ...Dict.fromEntries([
      [
        ts.SyntaxKind.ArrowFunction,
        (node: ts.ArrowFunction, context: lua.TransformationContext): lua.Expression => {
          const arrow: lua.Expression = context.superTransformExpression(node)
          // 表达式形式的箭头函数由 TSTL 直接合成 return，不经过返回语句访问器。
          if (
            !ts.isBlock(node.body) &&
            lua.isFunctionExpression(arrow) &&
            basename(context.sourceFile.fileName) !== LuaStack.module + '.ts'
          ) {
            for (const statement of arrow.body.statements)
              if (lua.isReturnStatement(statement)) LuaStack.preserveReturn(statement)
          }
          return arrow
        },
      ],
    ]),
    ...Dict.fromEntries([
      [
        ts.SyntaxKind.CallExpression,
        (node: ts.CallExpression, context: lua.TransformationContext): lua.Expression =>
          this.call(node, context),
      ],
    ]),
    ...Dict.fromEntries([
      [
        ts.SyntaxKind.SourceFile,
        (source: ts.SourceFile, context: lua.TransformationContext): lua.File => {
          const file: lua.File = LuaProject.transformFile(source, context)
          for (const statement of file.statements) {
            if (!lua.isAssignmentStatement(statement)) continue
            const target: Option<lua.AssignmentLeftHandSideExpression> = Option.fromUndefined(
              statement.left[0],
            )
            const value: Option<lua.Expression> = Option.fromUndefined(statement.right[0])
            if (
              target.isNone() ||
              !lua.isIdentifier(target.value) ||
              target.value.text !== 'Start' ||
              value.isNone() ||
              !lua.isFunctionExpression(value.value)
            )
              continue
            const callback: lua.FunctionExpression = lua.createFunctionExpression(value.value.body)
            const run: lua.TableIndexExpression = lua.createTableIndexExpression(
              lua.createIdentifier('____makerStack'),
              lua.createStringLiteral('run'),
            )
            value.value.body = lua.createBlock([
              lua.createReturnStatement([lua.createCallExpression(run, [callback])]),
            ])
          }
          return file
        },
      ],
    ]),
  }

  private call(node: ts.CallExpression, context: lua.TransformationContext): lua.Expression {
    const value: lua.Expression = context.superTransformExpression(node)
    if (!lua.isCallExpression(value) && !lua.isMethodCallExpression(value)) return value
    const declaration: Option<NonNullable<ts.Signature['declaration']>> = Option.fromUndefined(
      context.checker.getResolvedSignature(node),
    ).flatMap((signature: ts.Signature): Option<NonNullable<ts.Signature['declaration']>> =>
      Option.fromUndefined(signature.declaration),
    )
    if (declaration.isNone() || !this.boundary(declaration.value, node, context.checker))
      return value
    const offset: number = value.params.length - node.arguments.length
    for (const [i, argument] of node.arguments.entries()) {
      const original: Option<lua.Expression> = Option.fromUndefined(value.params[i + offset])
      if (original.isNone()) continue
      const type: ts.Type = context.checker.getTypeAtLocation(argument).getNonNullableType()
      // TSX 页面在 Lua 中是路径，LoadJSON 的第二个参数才是事件处理器表。
      if (
        ts.isMethodDeclaration(declaration.value) &&
        declaration.value.name.getText() === 'LoadJSON' &&
        i === 0
      )
        continue
      if (
        ts.isMethodSignature(declaration.value) &&
        declaration.value.name.getText() === 'assign' &&
        i === 0
      )
        continue
      value.params[i + offset] = this.argument(original.value, type, argument, context.checker)
    }
    return value
  }

  private argument(
    value: lua.Expression,
    type: ts.Type,
    argument: ts.Expression,
    checker: ts.TypeChecker,
  ): lua.Expression {
    if (type.getCallSignatures().length > 0) return this.guard(value)
    if ((type.flags & ts.TypeFlags.Object) === 0) return value
    const names: string[] = []
    for (const field of type.getProperties()) {
      if (!LuaStack.callbackField(field)) continue
      if (
        checker.getTypeOfSymbolAtLocation(field, argument).getNonNullableType().getCallSignatures()
          .length > 0
      )
        names.push(field.name)
    }
    if (lua.isTableExpression(value)) {
      for (const field of value.fields) {
        const key: Option<lua.Expression> = Option.fromUndefined(field.key)
        if (key.isSome() && lua.isStringLiteral(key.value) && names.includes(key.value.value))
          field.value = this.guard(field.value)
      }
      return value
    }
    if (names.length === 0) return value
    const handlers: lua.TableIndexExpression = lua.createTableIndexExpression(
      lua.createIdentifier('____makerStack'),
      lua.createStringLiteral('handlers'),
    )
    const wrapped: lua.CallExpression = lua.createCallExpression(handlers, [
      value,
      ...names.map((name: string): lua.StringLiteral => lua.createStringLiteral(name)),
    ])
    this.handlerTables.set(wrapped, type)
    return wrapped
  }

  private static callbackField(field: ts.Symbol): boolean {
    const declarations: Option<readonly ts.Declaration[]> = Option.fromUndefined(
      field.getDeclarations(),
    )
    // Omit 会把继承的方法标为属性。按声明排除引擎方法，避免将原生实例复制成回调表。
    if (declarations.isSome() && declarations.value.some(ts.isMethodSignature)) return false
    if ((field.flags & ts.SymbolFlags.Property) !== 0) return true
    return (
      declarations.isSome() &&
      declarations.value.some(
        (item: ts.Declaration): boolean =>
          ts.isMethodDeclaration(item) && ts.isObjectLiteralExpression(item.parent),
      )
    )
  }

  private boundary(
    method: ts.Declaration,
    node: ts.CallExpression,
    checker: ts.TypeChecker,
  ): boolean {
    const source: ts.SourceFile = method.getSourceFile()
    if (!source.isDeclarationFile) return false
    if (basename(source.fileName) === 'maker-ui.d.ts') return true
    if (
      ts.isMethodSignature(method) &&
      ts.isInterfaceDeclaration(method.parent) &&
      method.parent.name.text === 'ObjectConstructor' &&
      method.name.getText() === 'assign'
    ) {
      const target: Option<ts.Expression> = Option.fromUndefined(node.arguments[0])
      return (
        target.isSome() &&
        Option.fromUndefined(
          checker.getTypeAtLocation(target.value).getProperty('__makerWidgetProps'),
        ).isSome()
      )
    }
    return source.statements.some(
      (s: ts.Statement): boolean => ts.isModuleDeclaration(s) && s.name.text === 'maker/internal',
    )
  }

  private guard(callback: lua.Expression): lua.CallExpression {
    const guard: lua.TableIndexExpression = lua.createTableIndexExpression(
      lua.createIdentifier('____makerStack'),
      lua.createStringLiteral('guard'),
    )
    return lua.createCallExpression(guard, [callback])
  }

  /**
   * @need implementation: impl-lua-stack
   */
  public moduleBody(file: lua.File, output: string): StackModule {
    const key: string = relative(dirname(this.path), output).replaceAll('\\', '/')
    const stack: lua.Identifier = lua.createIdentifier('____makerStack')
    const library: lua.CallExpression = lua.createCallExpression(lua.createIdentifier('require'), [
      lua.createStringLiteral(LuaStack.module),
    ])
    const load: lua.VariableDeclarationStatement = lua.createVariableDeclarationStatement(
      stack,
      lua.createTableIndexExpression(library, lua.createStringLiteral('RuntimeStack')),
    )
    const locations: lua.TableExpression = lua.createTableExpression()
    const register: lua.CallExpression = lua.createCallExpression(
      lua.createTableIndexExpression(stack, lua.createStringLiteral('register')),
      [lua.createStringLiteral(key), locations],
    )
    const body: lua.Block = lua.createBlock(file.statements)
    const run: lua.CallExpression = lua.createCallExpression(
      lua.createTableIndexExpression(stack, lua.createStringLiteral('run')),
      [lua.createFunctionExpression(body)],
    )
    const wrapper: lua.File = lua.createFile(
      [load, lua.createExpressionStatement(register), lua.createReturnStatement([run])],
      file.luaLibFeatures,
      file.trivia,
    )
    return { file: wrapper, locations, body }
  }
  public location(file: string, source: string, line: number, column: number): string {
    const path: string = relative(this.root, resolve(dirname(file), source)).replaceAll('\\', '/')
    return path + ':' + String(line) + ':' + String(column + 1)
  }
}

interface StackModule {
  readonly file: lua.File
  readonly locations: lua.TableExpression
  readonly body: lua.Block
}

interface GeneratedPosition {
  row: number
  recorded: number
}

interface OriginalPosition {
  readonly source: string
  readonly line: number
  readonly column: number
}

/**
 * @need implementation: impl-lua-stack
 */
export class StackPrinter extends lua.LuaPrinter {
  private readonly stack: Option<LuaStack>
  private scope: Option<StackModule> = Option.None()
  private readonly entries: lua.PrintResult['sourceMapNode']
  public constructor(
    host: lua.EmitHost,
    program: ts.Program,
    file: string,
    stack: Option<LuaStack>,
  ) {
    super(host, program, file)
    this.stack = stack
    this.entries = this.concatNodes()
  }
  protected override printFile(file: lua.File): lua.PrintResult['sourceMapNode'] {
    if (this.stack.isNone()) return super.printFile(file)
    const stack: LuaStack = this.stack.value
    if (resolve(this.luaFile) === stack.path) return super.printFile(file)
    const module: StackModule = stack.moduleBody(file, this.luaFile)
    this.scope = Option.Some(module)
    const printed: lua.PrintResult['sourceMapNode'] = super.printFile(module.file)
    // SourceNode 在 TSTL 生成 Lua 和 source map 前已有最终位置。行表保持单行，不移动任何映射。
    const fields: lua.TableFieldExpression[] = []
    const cursor: GeneratedPosition = { row: 1, recorded: 0 }
    printed.walk((chunk: string, position: OriginalPosition): void => {
      if (position.line > 0 && cursor.row !== cursor.recorded) {
        const value: string = stack.location(
          this.luaFile,
          position.source,
          position.line,
          position.column,
        )
        fields.push(
          lua.createTableFieldExpression(
            lua.createStringLiteral(value),
            lua.createNumericLiteral(cursor.row),
          ),
        )
        cursor.recorded = cursor.row
      }
      cursor.row += chunk.split('\n').length - 1
    })
    this.entries.add(
      this.joinChunksWithComma(
        fields.map((field: lua.TableFieldExpression): lua.PrintResult['sourceMapNode'] =>
          this.printTableFieldExpression(field),
        ),
      ),
    )
    return printed
  }
  public override printTableExpression(
    node: lua.TableExpression,
  ): lua.PrintResult['sourceMapNode'] {
    if (this.scope.isSome() && node === this.scope.value.locations)
      return this.concatNodes('{', this.entries, '}')
    return super.printTableExpression(node)
  }
  protected override printBlock(block: lua.Block): lua.PrintResult['sourceMapNode'] {
    if (this.scope.isNone() || block !== this.scope.value.body) return super.printBlock(block)
    this.popIndent()
    const body: lua.PrintResult['sourceMapNode'] = super.printBlock(block)
    this.pushIndent()
    return body
  }
}
