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
    if (this.jsonArrays.has(node)) {
      // JSON 中间的空槽和末尾的 nil 都由显式长度保留，不能使用 Lua 的 # 运算符。
      const values: lua.Expression[] = transformExpressionList(
        context,
        node.elements.map((element: ts.Expression): ts.Expression =>
          ts.isOmittedExpression(element) ? ts.factory.createIdentifier('undefined') : element,
        ),
      )
      return lua.createTableExpression(
        values.map((item: lua.Expression): lua.TableFieldExpression =>
          lua.createTableFieldExpression(item),
        ),
        node,
      )
    }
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
  private readonly jsonArrays: WeakSet<ts.ArrayLiteralExpression> = new WeakSet()

  /**
   * Lua 表无法区分空数组和空对象，也不保留 nil 字段和对象的写入顺序。
   * 只记录结构，值表达式仍交给 TSTL 求值一次。
   * @need implementation: impl-json-stringify
   */
  private jsonShape(node: ts.Expression, checker: ts.TypeChecker): lua.Expression {
    const fields: lua.TableFieldExpression[] = []
    const add = (name: string, value: lua.Expression): void => {
      fields.push(lua.createTableFieldExpression(value, lua.createStringLiteral(name)))
    }
    if (
      ts.isParenthesizedExpression(node) ||
      ts.isAsExpression(node) ||
      ts.isSatisfiesExpression(node)
    )
      return this.jsonShape(node.expression, checker)
    if (ts.isArrayLiteralExpression(node) && !node.elements.some(ts.isSpreadElement)) {
      add('length', lua.createNumericLiteral(node.elements.length))
      const items: lua.TableFieldExpression[] = this.jsonItems(node, checker)
      if (items.length > 0) add('items', lua.createTableExpression(items))
      return lua.createTableExpression(fields)
    }
    if (ts.isObjectLiteralExpression(node)) return this.jsonObject(node, checker)
    const type: ts.Type = checker.getTypeAtLocation(node)
    const source: Option<ts.Declaration> = Option.fromUndefined(type.getSymbol()).flatMap(
      (symbol: ts.Symbol): Option<ts.Declaration> => Option.fromUndefined(symbol.valueDeclaration),
    )
    if (source.isSome() && ts.isObjectLiteralExpression(source.value))
      return this.jsonObject(source.value, checker)
    if (checker.isArrayType(type) || checker.isTupleType(type))
      add('array', lua.createBooleanLiteral(true))
    else if ((type.flags & ts.TypeFlags.Null) !== 0) add('isNull', lua.createBooleanLiteral(true))
    else return lua.createNilLiteral()
    return lua.createTableExpression(fields)
  }

  private jsonItems(
    node: ts.ArrayLiteralExpression,
    checker: ts.TypeChecker,
  ): lua.TableFieldExpression[] {
    this.jsonArrays.add(node)
    const items: lua.TableFieldExpression[] = []
    for (const [index, item] of node.elements.entries()) {
      const child: lua.Expression = this.jsonShape(item, checker)
      if (!lua.isNilLiteral(child))
        items.push(lua.createTableFieldExpression(child, lua.createNumericLiteral(index + 1)))
    }
    return items
  }

  private jsonObject(node: ts.ObjectLiteralExpression, checker: ts.TypeChecker): lua.Expression {
    const keys: Map<string, lua.Expression> = new Map()
    const children: lua.TableFieldExpression[] = []
    for (const property of node.properties) {
      if (ts.isSpreadAssignment(property) || ts.isComputedPropertyName(property.name))
        return lua.createNilLiteral()
      const name: lua.Expression = ts.isNumericLiteral(property.name)
        ? lua.createNumericLiteral(Number(property.name.text))
        : lua.createStringLiteral(property.name.text)
      keys.set(property.name.text, name)
      if (ts.isPropertyAssignment(property) || ts.isShorthandPropertyAssignment(property)) {
        const child: lua.Expression = this.jsonShape(
          ts.isPropertyAssignment(property) ? property.initializer : property.name,
          checker,
        )
        if (!lua.isNilLiteral(child)) children.push(lua.createTableFieldExpression(child, name))
      }
    }
    const ordered: lua.TableFieldExpression[] = Dict.values(Dict.fromEntries([...keys])).map(
      (key: lua.Expression): lua.TableFieldExpression => lua.createTableFieldExpression(key),
    )
    const fields: lua.TableFieldExpression[] = [
      lua.createTableFieldExpression(
        lua.createTableExpression(ordered),
        lua.createStringLiteral('keys'),
      ),
    ]
    if (children.length > 0)
      fields.push(
        lua.createTableFieldExpression(
          lua.createTableExpression(children),
          lua.createStringLiteral('fields'),
        ),
      )
    return lua.createTableExpression(fields)
  }

  /**
   * @need implementation: impl-json-stringify
   */
  private call(node: ts.CallExpression, context: lua.TransformationContext): lua.Expression {
    const target: Option<ts.Identifier> = GameLibraries.jsonTarget(node)
    if (target.isNone() || !LuaProject.standard(target.value, context))
      return context.superTransformExpression(node)
    const first: Option<ts.Expression> = Option.fromUndefined(node.arguments[0])
    assert.ok(first.isSome())
    const shape: lua.Expression = this.jsonShape(first.value, context.checker)
    const sdk: lua.CallExpression = lua.createCallExpression(lua.createIdentifier('require'), [
      lua.createStringLiteral('maker'),
    ])
    const codec: lua.TableIndexExpression = lua.createTableIndexExpression(
      sdk,
      lua.createStringLiteral('JsonCodec'),
    )
    return lua.createCallExpression(
      lua.createTableIndexExpression(codec, lua.createStringLiteral('stringify')),
      [shape, ...transformExpressionList(context, node.arguments)],
      node,
    )
  }

  public readonly visitors: lua.Visitors = {
    ...Dict.fromEntries([[ts.SyntaxKind.ArrayLiteralExpression, this.array.bind(this)]]),
    ...Dict.fromEntries([[ts.SyntaxKind.CallExpression, this.call.bind(this)]]),
    ...Dict.fromEntries([[ts.SyntaxKind.Identifier, LuaProject.identifier]]),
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
