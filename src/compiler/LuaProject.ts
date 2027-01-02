import { Dict, Option } from 'static-oop-for-aot'
import {
  ContextType,
  getFunctionContextType,
} from 'typescript-to-lua/dist/transformation/utils/function-context.js'
import {
  transformInPrecedingStatementScope,
  type WithPrecedingStatements,
} from 'typescript-to-lua/dist/transformation/utils/preceding-statements.js'
import {
  LuaLibFeature,
  transformLuaLibFunction,
} from 'typescript-to-lua/dist/transformation/utils/lualib.js'
import { GameLibraries } from './GameLibraries.ts'
import assert from 'node:assert/strict'
import { resolve } from 'node:path'
import ts from 'typescript'
import * as lua from 'typescript-to-lua'
import { transformExpressionList } from 'typescript-to-lua/dist/transformation/visitors/expression-list.js'
import { isMultiReturnType } from 'typescript-to-lua/dist/transformation/visitors/language-extensions/multi.js'
import { isArrayLength } from 'typescript-to-lua/dist/transformation/visitors/binary-expression/destructuring-assignments.js'
import type { AuthorProject } from './AuthorProject.ts'
import type { StaticResources } from './StaticResources.ts'

/**
 * @need implementation: impl-runtime-pointer-handlers
 * @need implementation: impl-standard-tstl
 * @need implementation: impl-typescript-lua-translation
 */
export class LuaProject implements lua.Plugin {
  public static transformFile(source: ts.SourceFile, context: lua.TransformationContext): lua.File {
    const file: Option<lua.File> = Option.fromUndefined(
      context.superTransformNode(source).find(lua.isFile),
    )
    assert.ok(file.isSome())
    return file.value
  }
  private readonly host: ts.ModuleResolutionHost
  private readonly project: AuthorProject
  private readonly resources: StaticResources
  public constructor(project: AuthorProject, resources: StaticResources, host: ts.CompilerHost) {
    this.project = project
    this.resources = resources
    this.host = { ...host, useCaseSensitiveFileNames: host.useCaseSensitiveFileNames() }
  }

  public readonly moduleResolution = (
    name: string,
    file: string,
    options: lua.CompilerOptions,
  ): ReturnType<NonNullable<lua.Plugin['moduleResolution']>> => {
    if (GameLibraries.names.has(name)) return GameLibraries.path(this.project, name)
    const resolved: Option<ts.ResolvedModuleFull> = Option.fromUndefined(
      ts.resolveModuleName(name, file, options, this.host).resolvedModule,
    )
    if (resolved.isSome() && resolved.value.extension === '.ts')
      return resolved.value.resolvedFileName
    return undefined
  }

  /**
   * TSTL 在类声明之前收集静态字段的展开临时量。将这些语句与表达式一起求值。
   * @need implementation: impl-sdk-probe
   */
  private array(
    node: ts.ArrayLiteralExpression,
    context: lua.TransformationContext,
  ): lua.Expression {
    const track: boolean = this.tracksJson(context)
    if (track && !node.elements.some(ts.isSpreadElement)) {
      // JSON 中间的空槽和末尾的 nil 都由显式长度保留，不能使用 Lua 的 # 运算符。
      const values: lua.Expression[] = transformExpressionList(
        context,
        node.elements.map((element: ts.Expression): ts.Expression =>
          ts.isOmittedExpression(element) ? ts.factory.createIdentifier('undefined') : element,
        ),
      )
      const table: lua.TableExpression = lua.createTableExpression(
        values.map((item: lua.Expression): lua.TableFieldExpression =>
          lua.createTableFieldExpression(item),
        ),
        node,
      )
      return LuaProject.codec(
        'array',
        [table, lua.createNumericLiteral(node.elements.length)],
        node,
      )
    }
    const value: lua.Expression = this.arrayValue(node, context)
    return track ? LuaProject.codec('array', [value], node) : value
  }

  private arrayValue(
    node: ts.ArrayLiteralExpression,
    context: lua.TransformationContext,
  ): lua.Expression {
    if (
      !ts.isPropertyDeclaration(node.parent) ||
      (ts.getCombinedModifierFlags(node.parent) & ts.ModifierFlags.Static) === 0
    )
      return context.superTransformExpression(node)
    const { precedingStatements, result }: WithPrecedingStatements<lua.Expression> =
      transformInPrecedingStatementScope(context, (): lua.Expression =>
        context.superTransformExpression(node),
      )
    if (precedingStatements.length === 0) return result
    const block: lua.Block = lua.createBlock([
      ...precedingStatements,
      lua.createReturnStatement([result]),
    ])
    return lua.createCallExpression(lua.createFunctionExpression(block, []), [], node)
  }

  private static standard(node: ts.Identifier, context: lua.TransformationContext): boolean {
    return Option.fromUndefined(context.checker.getSymbolAtLocation(node))
      .flatMap((symbol: ts.Symbol): Option<ts.Declaration> =>
        Option.fromUndefined(symbol.valueDeclaration),
      )
      .mapOr(false, (decl: ts.Declaration): boolean =>
        context.program.isSourceFileDefaultLibrary(decl.getSourceFile()),
      )
  }

  /**
   * @need implementation: impl-sdk-probe
   */
  private static identifier(
    this: void,
    node: ts.Identifier,
    context: lua.TransformationContext,
  ): lua.Expression {
    if (
      node.text === 'Number' &&
      ts.isCallExpression(node.parent) &&
      node.parent.arguments.includes(node) &&
      LuaProject.standard(node, context)
    ) {
      // TSTL 只在直接调用时转换内建 Number。作为回调传递时按目标函数的 this 约定传值。
      const target: Option<ts.Type> = Option.fromUndefined(context.checker.getContextualType(node))
      const value: lua.Identifier = lua.createIdentifier('value')
      const call: lua.CallExpression = transformLuaLibFunction(
        context,
        LuaLibFeature.Number,
        node,
        value,
      )
      const args: lua.Identifier[] =
        target.isSome() && getFunctionContextType(context, target.value) === ContextType.Void
          ? [value]
          : [lua.createIdentifier('_'), value]
      return lua.createFunctionExpression(
        lua.createBlock([lua.createReturnStatement([call])]),
        args,
      )
    }
    return context.superTransformExpression(node)
  }
  private jsonEnabled: Option<boolean> = Option.None()
  private tracksJson(context: lua.TransformationContext): boolean {
    if (this.project.libraries.has(resolve(context.sourceFile.fileName))) return false
    if (this.jsonEnabled.isSome()) return this.jsonEnabled.value
    const standard = (id: ts.Identifier): boolean => LuaProject.standard(id, context)
    const enabled: boolean = context.program
      .getSourceFiles()
      .some(
        (file: ts.SourceFile): boolean =>
          !file.isDeclarationFile &&
          !this.project.libraries.has(resolve(file.fileName)) &&
          GameLibraries.usesJson(file, standard),
      )
    this.jsonEnabled = Option.Some(enabled)
    return enabled
  }

  private static jsonImport(): lua.Statement {
    const sdk: lua.CallExpression = lua.createCallExpression(lua.createIdentifier('require'), [
      lua.createStringLiteral('maker'),
    ])
    const codec: lua.TableIndexExpression = lua.createTableIndexExpression(
      sdk,
      lua.createStringLiteral('JsonCodec'),
    )
    return lua.createVariableDeclarationStatement(lua.createIdentifier('____makerJson'), codec)
  }

  private static jsonMember(name: string): lua.Expression {
    return lua.createTableIndexExpression(
      lua.createIdentifier('____makerJson'),
      lua.createStringLiteral(name),
    )
  }

  private static codec(
    name: string,
    args: readonly lua.Expression[],
    node: ts.Node,
  ): lua.Expression {
    return lua.createCallExpression(LuaProject.jsonMember(name), [...args], node)
  }

  /**
   * 在创建表时记录实际键顺序。TSTL 将展开转换为 ObjectAssign，各段按原求值顺序传入。
   * @need implementation: impl-json-stringify
   */
  private object(
    node: ts.ObjectLiteralExpression,
    context: lua.TransformationContext,
  ): lua.Expression {
    const value: lua.Expression = context.superTransformExpression(node)
    if (!this.tracksJson(context)) return value
    const mark = (table: lua.Expression): lua.Expression => {
      if (!lua.isTableExpression(table)) return table
      const keys: lua.TableFieldExpression[] = []
      for (const field of table.fields) {
        const key: Option<lua.Expression> = Option.fromUndefined(field.key)
        if (key.isSome() && (lua.isStringLiteral(key.value) || lua.isNumericLiteral(key.value)))
          keys.push(lua.createTableFieldExpression(key.value))
      }
      return LuaProject.codec('object', [table, lua.createTableExpression(keys)], node)
    }
    if (lua.isCallExpression(value) && node.properties.some(ts.isSpreadAssignment))
      return LuaProject.codec('assign', value.params.map(mark), node)
    return mark(value)
  }

  /**
   * @need implementation: impl-json-stringify
   */
  private call(node: ts.CallExpression, context: lua.TransformationContext): lua.Expression {
    if (!this.tracksJson(context)) return context.superTransformExpression(node)
    const target: Option<ts.Identifier> = GameLibraries.jsonTarget(node)
    if (target.isSome() && LuaProject.standard(target.value, context)) {
      assert.ok(ts.isPropertyAccessExpression(node.expression))
      const method: string = node.expression.name.text === 'parse' ? 'parseJson' : 'stringify'
      return LuaProject.codec(method, transformExpressionList(context, node.arguments), node)
    }
    const method: Option<string> = LuaProject.containerMethod(node.expression, context)
    if (method.isSome())
      return LuaProject.codec(method.value, transformExpressionList(context, node.arguments), node)
    const value: lua.Expression = context.superTransformExpression(node)
    if (
      lua.isCallExpression(value) &&
      ts.isPropertyAccessExpression(node.expression) &&
      context.checker.isArrayType(context.checker.getTypeAtLocation(node.expression.expression))
    ) {
      const name: string = node.expression.name.text
      if (name === 'pop') return LuaProject.codec(name, value.params, node)
      if (['sort', 'fill', 'shift', 'unshift', 'splice'].includes(name))
        return LuaProject.codec(name, [value.expression, ...value.params], node)
    }
    const type: ts.Type = context.checker.getTypeAtLocation(node)
    if (
      (context.checker.isArrayType(type) || context.checker.isTupleType(type)) &&
      !isMultiReturnType(type)
    )
      return LuaProject.codec('array', [value], node)
    return value
  }

  private static branch(
    expression: ts.Expression,
    context: lua.TransformationContext,
  ): lua.FunctionExpression {
    const value: WithPrecedingStatements<lua.Expression> = transformInPrecedingStatementScope(
      context,
      (): lua.Expression => context.transformExpression(expression),
    )
    return lua.createFunctionExpression(
      lua.createBlock([...value.precedingStatements, lua.createReturnStatement([value.result])]),
      [],
    )
  }

  /**
   * 使用 TSTL 已求值的接收者、索引和右值，保留数组从零基到一基的转换。
   * @need implementation: impl-json-stringify
   */
  private mutation(
    node: ts.ExpressionStatement,
    context: lua.TransformationContext,
  ): lua.Statement[] {
    const statements: lua.Statement[] = context.superTransformStatements(node)
    const expr: ts.Expression = node.expression
    if (
      !this.tracksJson(context) ||
      !ts.isBinaryExpression(expr) ||
      expr.operatorToken.kind !== ts.SyntaxKind.EqualsToken
    )
      return statements
    return this.mutationStatements(expr, statements, context)
  }

  private binary(node: ts.BinaryExpression, context: lua.TransformationContext): lua.Expression {
    if (!this.tracksJson(context)) return context.superTransformExpression(node)
    const kind: ts.SyntaxKind = node.operatorToken.kind
    if (
      (kind === ts.SyntaxKind.EqualsEqualsToken || kind === ts.SyntaxKind.ExclamationEqualsToken) &&
      (node.left.kind === ts.SyntaxKind.NullKeyword ||
        node.right.kind === ts.SyntaxKind.NullKeyword)
    ) {
      const value: ts.Expression =
        node.left.kind === ts.SyntaxKind.NullKeyword ? node.right : node.left
      const test: lua.Expression = LuaProject.codec(
        'isNullish',
        [context.transformExpression(value)],
        node,
      )
      return kind === ts.SyntaxKind.ExclamationEqualsToken
        ? lua.createUnaryExpression(test, lua.SyntaxKind.NotOperator, node)
        : test
    }
    const method: Option<string> = LuaProject.logic(kind)
    if (method.isSome() && LuaProject.mayContainNull(context.checker.getTypeAtLocation(node.left)))
      return LuaProject.codec(
        method.value,
        [context.transformExpression(node.left), LuaProject.branch(node.right, context)],
        node,
      )
    if (kind !== ts.SyntaxKind.EqualsToken) return context.superTransformExpression(node)
    return this.assignment(node, context)
  }

  private static logic(kind: ts.SyntaxKind): Option<string> {
    if (kind === ts.SyntaxKind.QuestionQuestionToken) return Option.Some('nullishValue')
    if (kind === ts.SyntaxKind.AmpersandAmpersandToken) return Option.Some('andValue')
    if (kind === ts.SyntaxKind.BarBarToken) return Option.Some('orValue')
    return Option.None()
  }

  private assignment(
    node: ts.BinaryExpression,
    context: lua.TransformationContext,
  ): lua.Expression {
    if (isArrayLength(context, node.left)) {
      const value: lua.Expression = context.superTransformExpression(node)
      if (lua.isCallExpression(value)) return LuaProject.codec('resize', value.params, node)
      return value
    }
    if (ts.isElementAccessExpression(node.left) || ts.isPropertyAccessExpression(node.left)) {
      const transformed: WithPrecedingStatements<lua.Expression> =
        transformInPrecedingStatementScope(context, (): lua.Expression =>
          context.superTransformExpression(node),
        )
      const expressions: lua.Statement[] = this.mutationStatements(
        node,
        transformed.precedingStatements,
        context,
      )
      context.addPrecedingStatements(expressions)
      return transformed.result
    }
    return context.superTransformExpression(node)
  }

  private unary(
    node: ts.PrefixUnaryExpression,
    context: lua.TransformationContext,
  ): lua.Expression {
    if (
      this.tracksJson(context) &&
      node.operator === ts.SyntaxKind.ExclamationToken &&
      LuaProject.mayContainNull(context.checker.getTypeAtLocation(node.operand))
    )
      return lua.createUnaryExpression(
        LuaProject.codec('truthy', [context.transformExpression(node.operand)], node),
        lua.SyntaxKind.NotOperator,
        node,
      )
    return context.superTransformExpression(node)
  }

  private conditional(
    node: ts.ConditionalExpression,
    context: lua.TransformationContext,
  ): lua.Expression {
    if (
      !this.tracksJson(context) ||
      !LuaProject.mayContainNull(context.checker.getTypeAtLocation(node.condition))
    )
      return context.superTransformExpression(node)
    const condition: lua.Expression = context.transformExpression(node.condition)
    return LuaProject.codec(
      'choose',
      [
        condition,
        LuaProject.branch(node.whenTrue, context),
        LuaProject.branch(node.whenFalse, context),
      ],
      node,
    )
  }

  private condition(node: ts.Statement, context: lua.TransformationContext): lua.Statement[] {
    const statements: lua.Statement[] = context.superTransformStatements(node)
    if (!this.tracksJson(context) || !(ts.isIfStatement(node) || ts.isWhileStatement(node)))
      return statements
    if (!LuaProject.mayContainNull(context.checker.getTypeAtLocation(node.expression)))
      return statements
    for (const statement of statements) {
      if (lua.isIfStatement(statement) || lua.isWhileStatement(statement))
        statement.condition = LuaProject.codec('truthy', [statement.condition], node.expression)
    }
    return statements
  }

  private static mayContainNull(this: void, type: ts.Type): boolean {
    return (
      (type.flags & (ts.TypeFlags.Null | ts.TypeFlags.Unknown | ts.TypeFlags.Any)) !== 0 ||
      (type.isUnion() && type.types.some(LuaProject.mayContainNull))
    )
  }

  private mutationStatements(
    expression: ts.BinaryExpression,
    statements: readonly lua.Statement[],
    context: lua.TransformationContext,
  ): lua.Statement[] {
    const target: ts.Expression = expression.left
    if (!ts.isElementAccessExpression(target) && !ts.isPropertyAccessExpression(target))
      return [...statements]
    const resize: boolean = isArrayLength(context, target)
    return statements.map((statement: lua.Statement): lua.Statement => {
      if (
        resize &&
        lua.isExpressionStatement(statement) &&
        lua.isCallExpression(statement.expression)
      )
        return lua.createExpressionStatement(
          LuaProject.codec('resize', statement.expression.params, expression),
          expression,
        )
      if (
        !lua.isAssignmentStatement(statement) ||
        statement.left.length !== 1 ||
        statement.right.length !== 1
      )
        return statement
      const left: Option<lua.AssignmentLeftHandSideExpression> = Option.fromUndefined(
        statement.left[0],
      )
      if (left.isNone() || !lua.isTableIndexExpression(left.value)) return statement
      return lua.createExpressionStatement(
        LuaProject.codec(
          'writeField',
          [left.value.table, left.value.index, ...statement.right],
          expression,
        ),
        expression,
      )
    })
  }

  private deletion(node: ts.DeleteExpression, context: lua.TransformationContext): lua.Expression {
    const value: lua.Expression = context.superTransformExpression(node)
    if (
      !this.tracksJson(context) ||
      !lua.isCallExpression(value) ||
      ts.isOptionalChain(node.expression)
    )
      return value
    return LuaProject.codec('remove', [value.expression, ...value.params], node)
  }

  private static containerMethod(
    access: ts.Expression,
    context: lua.TransformationContext,
  ): Option<string> {
    if (
      ts.isPropertyAccessExpression(access) &&
      ts.isIdentifier(access.expression) &&
      LuaProject.standard(access.expression, context)
    ) {
      const owner: string = access.expression.text
      const member: string = access.name.text
      if (owner === 'Array' && member === 'isArray') return Option.Some(member)
      if (owner === 'Object' && (member === 'keys' || member === 'assign'))
        return Option.Some(member)
    }
    return Option.None()
  }

  public readonly visitors: lua.Visitors = {
    ...Dict.fromEntries([[ts.SyntaxKind.ExpressionStatement, this.mutation.bind(this)]]),
    ...Dict.fromEntries([[ts.SyntaxKind.DeleteExpression, this.deletion.bind(this)]]),
    ...Dict.fromEntries([
      [
        ts.SyntaxKind.NullKeyword,
        (node: ts.NullLiteral, context: lua.TransformationContext): lua.Expression =>
          this.tracksJson(context)
            ? LuaProject.jsonMember('jsonNull')
            : context.superTransformExpression(node),
      ],
    ]),
    ...Dict.fromEntries([[ts.SyntaxKind.ObjectLiteralExpression, this.object.bind(this)]]),
    ...Dict.fromEntries([[ts.SyntaxKind.ArrayLiteralExpression, this.array.bind(this)]]),
    ...Dict.fromEntries([[ts.SyntaxKind.CallExpression, this.call.bind(this)]]),
    ...Dict.fromEntries([[ts.SyntaxKind.BinaryExpression, this.binary.bind(this)]]),
    ...Dict.fromEntries([[ts.SyntaxKind.PrefixUnaryExpression, this.unary.bind(this)]]),
    ...Dict.fromEntries([[ts.SyntaxKind.ConditionalExpression, this.conditional.bind(this)]]),
    ...Dict.fromEntries([[ts.SyntaxKind.IfStatement, this.condition.bind(this)]]),
    ...Dict.fromEntries([[ts.SyntaxKind.WhileStatement, this.condition.bind(this)]]),
    ...Dict.fromEntries([
      [
        ts.SyntaxKind.Identifier,
        (node: ts.Identifier, context: lua.TransformationContext): lua.Expression => {
          const path: Option<string> = this.resources.reference(node)
          return path.isSome()
            ? lua.createStringLiteral(path.value, node)
            : LuaProject.identifier(node, context)
        },
      ],
    ]),
    ...Dict.fromEntries([
      [
        ts.SyntaxKind.PropertyAccessExpression,
        (node: ts.PropertyAccessExpression, context: lua.TransformationContext): lua.Expression => {
          const path: Option<string> = this.resources.reference(node)
          return path.isSome()
            ? lua.createStringLiteral(path.value, node)
            : context.superTransformExpression(node)
        },
      ],
    ]),
    ...Dict.fromEntries([
      [
        ts.SyntaxKind.SourceFile,
        (file: ts.SourceFile, context: lua.TransformationContext): lua.File =>
          this.entry(file, context),
      ],
    ]),
    ...Dict.fromEntries([
      [
        ts.SyntaxKind.ImportDeclaration,
        (statement: ts.ImportDeclaration, context: lua.TransformationContext): lua.Statement[] =>
          this.importBindings(statement, context),
      ],
    ]),
  }

  private matches(path: string, key: string): boolean {
    return (
      this.project.scenario === '' &&
      Option.fromUndefined(this.resources.configuration.entries.get(key)).mapOr(
        false,
        (entry: string): boolean => resolve(this.project.root, entry) === path,
      )
    )
  }
  public clientEntry(path: string): boolean {
    return this.project.scenario === ''
      ? this.matches(path, 'entry@client') || this.matches(path, 'entry')
      : path === this.project.entry
  }
  /**
   * @need implementation: impl-author-flow
   */
  private entry(source: ts.SourceFile, context: lua.TransformationContext): lua.File {
    const file: lua.File = LuaProject.transformFile(source, context)
    if (this.tracksJson(context)) file.statements.unshift(LuaProject.jsonImport())
    const path: string = resolve(source.fileName)
    const server: boolean = this.matches(path, 'entry@server')
    const client: boolean = this.clientEntry(path)
    if (!server && !client) return file
    const game: boolean = source.statements.some(
      (item: ts.Statement): boolean =>
        ts.isClassDeclaration(item) &&
        Option.fromUndefined(item.name).mapOr(
          false,
          (name: ts.Identifier): boolean => name.text === 'Game',
        ) &&
        (ts.getCombinedModifierFlags(item) & ts.ModifierFlags.Export) !== 0 &&
        item.members.some(
          (member: ts.ClassElement): boolean =>
            ts.isMethodDeclaration(member) &&
            member.name.getText() === 'start' &&
            (ts.getCombinedModifierFlags(member) & ts.ModifierFlags.Static) !== 0,
        ),
    )
    if (!game)
      context.diagnostics.push({
        category: ts.DiagnosticCategory.Error,
        code: 9004,
        file: source,
        start: 0,
        length: 1,
        messageText:
          (this.project.scenario !== '' ? '验收' : '项目') +
          '入口需要导出 Game 类及静态 start 方法',
      })
    if (game) {
      const call: lua.MethodCallExpression = lua.createMethodCallExpression(
        lua.createIdentifier('Game'),
        lua.createIdentifier('start'),
        [],
      )
      const start: lua.FunctionExpression = lua.createFunctionExpression(
        lua.createBlock([lua.createExpressionStatement(call)]),
      )
      start.flags = lua.NodeFlags.Declaration
      file.statements.splice(
        file.statements.length - 1,
        0,
        lua.createAssignmentStatement(lua.createIdentifier('Start'), start),
      )
    }
    return file
  }
  private importBindings(
    statement: ts.ImportDeclaration,
    context: lua.TransformationContext,
  ): lua.Statement[] {
    const clause: Option<ts.ImportClause> = Option.fromUndefined(statement.importClause)
    if (
      clause.isSome() &&
      Option.fromUndefined(clause.value.phaseModifier).mapOr(
        false,
        (modifier: ts.ImportPhaseModifierSyntaxKind): boolean =>
          modifier === ts.SyntaxKind.TypeKeyword,
      )
    )
      return []
    if (
      ts.isStringLiteral(statement.moduleSpecifier) &&
      statement.moduleSpecifier.text === 'maker/assets' &&
      clause.isSome()
    )
      return []
    const bindings: Option<ts.NamedImportBindings> = Option.fromUndefined(
      statement.importClause,
    ).flatMap((clause: ts.ImportClause): Option<ts.NamedImportBindings> =>
      Option.fromUndefined(clause.namedBindings),
    )
    if (
      ts.isStringLiteral(statement.moduleSpecifier) &&
      statement.moduleSpecifier.text === 'maker/internal' &&
      bindings.isSome()
    )
      return this.moduleBindings(bindings.value, context, lua.createIdentifier('_G'))
    return context.superTransformStatements(statement)
  }
  private moduleBindings(
    names: ts.NamedImportBindings,
    context: lua.TransformationContext,
    globals: lua.Expression,
  ): lua.Statement[] {
    if (ts.isNamespaceImport(names)) return LuaProject.localBinding(context, names.name, globals)
    return names.elements.flatMap((entry: ts.ImportSpecifier): lua.Statement[] => {
      if (entry.isTypeOnly || !context.resolver.isReferencedAliasDeclaration(entry)) return []
      const key: string = Option.fromUndefined(entry.propertyName).match({
        None: (): string => entry.name.text,
        Some: (property: ts.ModuleExportName): string => property.text,
      })
      return LuaProject.localBinding(
        context,
        entry.name,
        lua.createTableIndexExpression(globals, lua.createStringLiteral(key)),
      )
    })
  }
  public static importSource(
    statement: ts.ImportDeclaration,
    context: lua.TransformationContext,
  ): Option<ts.SourceFile> {
    const module: Option<ts.Declaration> = Option.fromUndefined(
      context.checker.getSymbolAtLocation(statement.moduleSpecifier),
    ).flatMap((symbol: ts.Symbol): Option<ts.Declaration> =>
      Option.fromUndefined(symbol.valueDeclaration),
    )

    return module.isSome() && ts.isSourceFile(module.value)
      ? Option.Some(module.value)
      : Option.None()
  }
  public static localBinding(
    context: lua.TransformationContext,
    name: ts.Identifier,
    value: lua.Expression,
  ): lua.Statement[] {
    const local: lua.Expression = context.transformExpression(name)
    return lua.isIdentifier(local)
      ? [lua.createVariableDeclarationStatement(local, value, name)]
      : []
  }
}
