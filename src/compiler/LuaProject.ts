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
  private static array(
    this: void,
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
      Option.fromUndefined(context.checker.getSymbolAtLocation(node))
        .flatMap((symbol: ts.Symbol): Option<ts.Declaration> =>
          Option.fromUndefined(symbol.valueDeclaration),
        )
        .mapOr(false, (decl: ts.Declaration): boolean =>
          context.program.isSourceFileDefaultLibrary(decl.getSourceFile()),
        )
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
  public readonly visitors: lua.Visitors = {
    ...Dict.fromEntries([[ts.SyntaxKind.ArrayLiteralExpression, LuaProject.array]]),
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
