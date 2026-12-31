import { Dict, Option } from 'static-oop-for-aot'
import { GameLibraries } from './GameLibraries.ts'
import assert from 'node:assert/strict'
import { resolve } from 'node:path'
import ts from 'typescript'
import * as lua from 'typescript-to-lua'
import type { AuthorProject } from './AuthorProject.ts'
import type { StaticResources } from './StaticResources.ts'

/**
 * @need implementation: impl-tstl-aot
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

  public readonly visitors: lua.Visitors = {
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

  /**
   * @need implementation: impl-author-flow
   */
  private entry(source: ts.SourceFile, context: lua.TransformationContext): lua.File {
    const file: lua.File = LuaProject.transformFile(source, context)
    const path: string = resolve(source.fileName)
    const matches = (key: string): boolean =>
      this.project.scenario === '' &&
      Option.fromUndefined(this.resources.configuration.entries.get(key)).mapOr(
        false,
        (entry: string): boolean => resolve(this.project.root, entry) === path,
      )
    const server: boolean = matches('entry@server')
    const client: boolean = matches('entry@client') || matches('entry')
    if (this.project.scenario === '' ? !server && !client : path !== this.project.entry) return file
    // 在打印前加入注册代码，让源码映射包含入口脚本的实际行偏移。
    if (!server || client) file.trivia = this.resources.registrations() + file.trivia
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
    if (!game && (this.project.scenario !== '' || server || client))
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
    if (
      ts.isStringLiteral(statement.moduleSpecifier) &&
      statement.moduleSpecifier.text === 'maker/ui' &&
      clause.isSome()
    ) {
      const library: lua.CallExpression = lua.createCallExpression(
        lua.createIdentifier('require'),
        [lua.createStringLiteral('urhox-libs/UI')],
      )
      return this.libraryBindings(clause.value, context, library, 'UI')
    }
    const module: Option<ts.Declaration> = Option.fromUndefined(
      context.checker.getSymbolAtLocation(statement.moduleSpecifier),
    ).flatMap((symbol: ts.Symbol): Option<ts.Declaration> =>
      Option.fromUndefined(symbol.valueDeclaration),
    )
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
    if (
      module.isNone() ||
      !ts.isSourceFile(module.value) ||
      !module.value.fileName.endsWith('.tsx')
    )
      return context.superTransformStatements(statement)
    return this.pageBindings(
      statement,
      context,
      bindings,
      this.project.uiResource(module.value.fileName),
    )
  }
  private pageBindings(
    statement: ts.ImportDeclaration,
    context: lua.TransformationContext,
    bindings: Option<ts.NamedImportBindings>,
    resource: string,
  ): lua.Statement[] {
    const path: lua.StringLiteral = lua.createStringLiteral(resource)
    const name: Option<ts.Identifier> = Option.fromUndefined(statement.importClause).flatMap(
      (clause: ts.ImportClause): Option<ts.Identifier> => Option.fromUndefined(clause.name),
    )
    if (name.isSome()) return this.localBinding(context, name.value, path)
    if (bindings.isNone()) return []
    if (ts.isNamespaceImport(bindings.value))
      return this.localBinding(
        context,
        bindings.value.name,
        lua.createTableExpression([
          lua.createTableFieldExpression(path, lua.createStringLiteral('default')),
        ]),
      )
    return bindings.value.elements.flatMap((entry: ts.ImportSpecifier): lua.Statement[] =>
      entry.isTypeOnly ? [] : this.localBinding(context, entry.name, path),
    )
  }
  private libraryBindings(
    clause: ts.ImportClause,
    context: lua.TransformationContext,
    table: lua.Expression,
    key: string,
  ): lua.Statement[] {
    const namesOption: Option<ts.NamedImportBindings> = Option.fromUndefined(clause.namedBindings)
    assert.ok(namesOption.isSome())
    const names: ts.NamedImportBindings = namesOption.value
    if (ts.isNamespaceImport(names))
      return this.localBinding(
        context,
        names.name,
        lua.createTableExpression([
          lua.createTableFieldExpression(table, lua.createStringLiteral(key)),
        ]),
      )
    return names.elements.flatMap((entry: ts.ImportSpecifier): lua.Statement[] => {
      return entry.isTypeOnly ? [] : this.localBinding(context, entry.name, table)
    })
  }
  private moduleBindings(
    names: ts.NamedImportBindings,
    context: lua.TransformationContext,
    globals: lua.Expression,
  ): lua.Statement[] {
    if (ts.isNamespaceImport(names)) return this.localBinding(context, names.name, globals)
    return names.elements.flatMap((entry: ts.ImportSpecifier): lua.Statement[] => {
      if (entry.isTypeOnly || !context.resolver.isReferencedAliasDeclaration(entry)) return []
      const key: string = Option.fromUndefined(entry.propertyName).match({
        None: (): string => entry.name.text,
        Some: (property: ts.ModuleExportName): string => property.text,
      })
      return this.localBinding(
        context,
        entry.name,
        lua.createTableIndexExpression(globals, lua.createStringLiteral(key)),
      )
    })
  }
  private localBinding(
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
