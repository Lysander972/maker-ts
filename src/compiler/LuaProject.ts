import { Option } from 'effect'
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
  private readonly host: ts.ModuleResolutionHost
  public constructor(
    private readonly project: AuthorProject,
    private readonly resources: StaticResources,
    host: ts.CompilerHost,
  ) {
    this.host = { ...host, useCaseSensitiveFileNames: host.useCaseSensitiveFileNames() }
  }

  public readonly moduleResolution: NonNullable<lua.Plugin['moduleResolution']> = (
    name: string,
    file: string,
    options: lua.CompilerOptions,
  ): ReturnType<NonNullable<lua.Plugin['moduleResolution']>> => {
    const resolved: Option.Option<ts.ResolvedModuleFull> = Option.fromUndefinedOr(
      ts.resolveModuleName(name, file, options, this.host).resolvedModule,
    )
    return Option.getOrUndefined(
      Option.map(
        Option.filter(resolved, (item: ts.ResolvedModuleFull): boolean => item.extension === '.ts'),
        (item: ts.ResolvedModuleFull): string => item.resolvedFileName,
      ),
    )
  }

  public readonly visitors: lua.Visitors = {
    ...Object.fromEntries([
      [
        ts.SyntaxKind.PropertyAccessExpression,
        (node: ts.PropertyAccessExpression, context: lua.TransformationContext): lua.Expression => {
          const path: Option.Option<string> = this.resources.reference(node)
          return Option.isSome(path)
            ? lua.createStringLiteral(path.value, node)
            : context.superTransformExpression(node)
        },
      ],
    ]),
    ...Object.fromEntries([
      [
        ts.SyntaxKind.SourceFile,
        (file: ts.SourceFile, context: lua.TransformationContext): lua.File =>
          this.entry(file, context),
      ],
    ]),
    ...Object.fromEntries([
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
    const file: lua.File = Option.getOrThrow(
      Option.fromUndefinedOr(context.superTransformNode(source).find(lua.isFile)),
    )
    const path: string = resolve(source.fileName)
    const matches: (key: string) => boolean = (key: string): boolean =>
      this.project.scenario === '' &&
      Option.exists(
        Option.fromUndefinedOr(this.resources.configuration.entries.get(key)),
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
        item.name?.text === 'Game' &&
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
    const clause: Option.Option<ts.ImportClause> = Option.fromUndefinedOr(statement.importClause)
    if (Option.isSome(clause) && clause.value.phaseModifier === ts.SyntaxKind.TypeKeyword) return []
    if (
      ts.isStringLiteral(statement.moduleSpecifier) &&
      statement.moduleSpecifier.text === 'maker/assets' &&
      Option.isSome(clause)
    )
      return []
    if (
      ts.isStringLiteral(statement.moduleSpecifier) &&
      statement.moduleSpecifier.text === 'maker/ui' &&
      Option.isSome(clause)
    ) {
      const library: lua.CallExpression = lua.createCallExpression(
        lua.createIdentifier('require'),
        [lua.createStringLiteral('urhox-libs/UI')],
      )
      return this.libraryBindings(clause.value, context, library, 'UI')
    }
    const module: Option.Option<ts.Declaration> = Option.fromUndefinedOr(
      context.checker.getSymbolAtLocation(statement.moduleSpecifier)?.valueDeclaration,
    )
    const bindings: Option.Option<ts.NamedImportBindings> = Option.fromUndefinedOr(
      statement.importClause?.namedBindings,
    )
    if (
      ts.isStringLiteral(statement.moduleSpecifier) &&
      statement.moduleSpecifier.text === 'maker' &&
      Option.isSome(bindings)
    )
      return this.moduleBindings(bindings.value, context, lua.createIdentifier('_G'))
    if (
      Option.isNone(module) ||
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
    bindings: Option.Option<ts.NamedImportBindings>,
    resource: string,
  ): lua.Statement[] {
    const path: lua.StringLiteral = lua.createStringLiteral(resource)
    const name: Option.Option<ts.Identifier> = Option.fromUndefinedOr(statement.importClause?.name)
    if (Option.isSome(name)) return this.localBinding(context, name.value, path)
    if (Option.isNone(bindings)) return []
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
    const names: ts.NamedImportBindings = Option.getOrThrow(
      Option.fromUndefinedOr(clause.namedBindings),
    )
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
      const key: string = Option.match(Option.fromUndefinedOr(entry.propertyName), {
        onNone: (): string => entry.name.text,
        onSome: (property: ts.ModuleExportName): string => property.text,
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
