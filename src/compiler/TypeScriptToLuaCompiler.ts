import { OutputPaths, StaticResources } from './StaticResources.ts'
import ts from 'typescript'
import { relative, resolve, sep } from 'node:path'
import { AuthorProject } from './AuthorProject.ts'
import { LuaAnnotations } from './LuaAnnotations.ts'
import { LuaDispatch } from './LuaDispatch.ts'
import { Option, Predicate } from 'effect'
import * as lua from 'typescript-to-lua'
import {
  getEmitPath,
  LuaLibImportKind,
  LuaTarget,
  Transpiler,
  type CompilerOptions,
  type EmitResult,
} from 'typescript-to-lua'

export interface LuaOutputFile {
  readonly path: string
  readonly contents: string
}

export interface Compilation {
  readonly program: ts.Program
  readonly options: CompilerOptions
  readonly host: ts.CompilerHost
  readonly errors: readonly ts.Diagnostic[]
  readonly scripts: ts.SourceFile[]
}

export interface TypeScriptToLuaResult {
  readonly program: ts.Program
  readonly issues: readonly ts.Diagnostic[]
  readonly files: readonly LuaOutputFile[]
  readonly sourceMaps: ReadonlyMap<string, string>
  readonly diagnostics: readonly string[]
  readonly emitSkipped: boolean
}

/**
 * @need implementation: impl-typescript-lua-translation
 * @need implementation: impl-lua-lsp
 * @need implementation: impl-author-types
 */
export class TypeScriptToLuaCompiler {
  private readonly transpiler: Transpiler = new Transpiler({ emitHost: LuaAnnotations.host })
  /** @throws {import('./BuildOutput.ts').CompilerError} 资源准备或输出检查失败。 */
  public compile(
    configFile: string,
    project: AuthorProject = new AuthorProject(configFile),
    resources: StaticResources = new StaticResources(project),
  ): TypeScriptToLuaResult {
    return this.emit(this.prepare(project, resources), project, resources)
  }
  /**
   * @throws {import('./StaticResources.ts').OutputConflict} 脚本或资源输出冲突。
   * @throws {import('./AssetConfig.ts').AssetError} 资源引用解析失败。
   */
  public prepare(project: AuthorProject, resources: StaticResources): Compilation {
    const parsed: ts.ParsedCommandLine = project.config
    const options: CompilerOptions = {
      ...parsed.options,
      luaLibImport: LuaLibImportKind.RequireMinimal,
      luaTarget: LuaTarget.Lua54,
      jsx: ts.JsxEmit.React,
      jsxFactory: 'MakerUI',
      noResolvePaths: ['urhox-libs/UI', 'urhox-libs/UI/Core/UILoader'],
      sourceMap: true,
      inlineSourceMap: false,
      sourceRoot: '',
      noEmit: false,
      noEmitOnError: true,
      rootDir: project.scenario === '' ? project.root : project.base,
      outDir: resolve(project.target, 'scripts'),
    }
    const host: ts.CompilerHost = project.luaHost(options)
    const program: ts.Program = ts.createProgram(
      [
        ...new Set([
          ...project.inputs(false),
          ...project.inputs(true),
          ...(project.scenario === '' ? [] : [project.entry]),
          ...project.virtualSources.keys(),
          ...ts.sys.readDirectory(resolve(project.base, '.maker/types'), ['.d.ts']),
        ]),
      ],
      options,
      host,
    )
    const scripts: ts.SourceFile[] = program
      .getSourceFiles()
      .filter(
        (source: ts.SourceFile): boolean =>
          !source.isDeclarationFile && !source.fileName.endsWith('.tsx'),
      )
    const outputs: OutputPaths = new OutputPaths()
    for (const script of scripts) {
      const source: string = relative(project.base, script.fileName).split(sep).join('/')
      const target: string = relative(project.target, getEmitPath(script.fileName, program))
        .split(sep)
        .join('/')
      outputs.add(source, target)
    }
    const errors: ts.Diagnostic[] = [
      ...parsed.errors,
      ...ts.getPreEmitDiagnostics(program),
      ...resources.pageDiagnostics(program),
      ...LuaDispatch.diagnostics(program, scripts),
    ]
    /**
     * @need implementation: impl-server-entry
     */
    if (project.scenario === '') {
      for (const [key, entry] of resources.configuration.entries) {
        const path: string = resolve(project.root, entry)
        if (
          !project.outside(project.root, path) &&
          scripts.some((s: ts.SourceFile): boolean => resolve(s.fileName) === path)
        )
          continue
        errors.push({
          category: ts.DiagnosticCategory.Error,
          code: 9005,
          file: undefined,
          start: undefined,
          length: undefined,
          messageText: '.project/project.json ' + key + ' 未找到源码 ' + entry,
        })
      }
    }
    return { program, options, host, errors, scripts }
  }
  public emit(
    compilation: Compilation,
    project: AuthorProject,
    resources: StaticResources,
  ): TypeScriptToLuaResult {
    const { program, options, host, errors, scripts }: Compilation = compilation
    const files: LuaOutputFile[] = []
    const sourceMaps: Map<string, string> = new Map()
    const independent: ts.Diagnostic[] = []
    const result: EmitResult =
      errors.length > 0
        ? { emitSkipped: true, diagnostics: errors }
        : this.transpiler.emit({
            program,
            sourceFiles: scripts,
            plugins: [
              new LuaAnnotations(program.getTypeChecker()),
              new LuaDispatch(program.getTypeChecker()),
              {
                moduleResolution: (
                  name: string,
                  file: string,
                ): ReturnType<NonNullable<lua.Plugin['moduleResolution']>> => {
                  const resolved: Option.Option<ts.ResolvedModuleFull> = Option.fromUndefinedOr(
                    ts.resolveModuleName(name, file, options, host).resolvedModule,
                  )
                  return Option.getOrUndefined(
                    Option.map(
                      Option.filter(
                        resolved,
                        (item: ts.ResolvedModuleFull): boolean => item.extension === '.ts',
                      ),
                      (item: ts.ResolvedModuleFull): string => item.resolvedFileName,
                    ),
                  )
                },
                visitors: {
                  ...Object.fromEntries([
                    [
                      ts.SyntaxKind.PropertyAccessExpression,
                      (
                        node: ts.PropertyAccessExpression,
                        context: lua.TransformationContext,
                      ): lua.Expression => {
                        const path: Option.Option<string> = resources.reference(node)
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
                        this.entry(file, context, project, resources),
                    ],
                  ]),
                  ...Object.fromEntries([
                    [
                      ts.SyntaxKind.ImportDeclaration,
                      (
                        statement: ts.ImportDeclaration,
                        context: lua.TransformationContext,
                      ): lua.Statement[] => this.importBindings(statement, context, project),
                    ],
                  ]),
                },
              },
            ],
            writeFile: (
              ...[path, contents, , , sources]: Parameters<ts.WriteFileCallback>
            ): void => {
              // TSTL 将自动生成的共享库放在输出计划首位。其余脚本仍须有 TS 实现来源。
              const library: boolean =
                Predicate.isUndefined(sources) &&
                path === resolve(project.target, 'scripts/lualib_bundle.lua')
              if (
                !library &&
                sources?.some(
                  (source: ts.SourceFile): boolean =>
                    !source.isDeclarationFile && source.fileName.endsWith('.ts'),
                ) !== true
              ) {
                independent.push({
                  category: ts.DiagnosticCategory.Error,
                  code: 9003,
                  file: undefined,
                  start: undefined,
                  length: undefined,
                  messageText: '禁止独立 Lua，游戏脚本必须由 TypeScript 编译生成 ' + path,
                })
                return
              }
              if (path.endsWith('.lua.map')) {
                const script: string = relative(project.target, path.slice(0, -4))
                  .split(sep)
                  .join('/')
                sourceMaps.set(script, contents)
              } else
                files.push({ path, contents: library ? LuaDispatch.library(contents) : contents })
            },
          })
    const diagnostics: string[] = []
    const issues: readonly ts.Diagnostic[] = ts.sortAndDeduplicateDiagnostics([
      ...result.diagnostics,
      ...independent,
    ])
    for (const diagnostic of issues) {
      const diagnosticFile: Option.Option<ts.SourceFile> = Option.fromUndefinedOr(diagnostic.file)
      const start: Option.Option<number> = Option.fromUndefinedOr(diagnostic.start)
      if (Option.isSome(diagnosticFile) && Option.isSome(start)) {
        const position: ts.LineAndCharacter = diagnosticFile.value.getLineAndCharacterOfPosition(
          start.value,
        )
        diagnostics.push(
          `${diagnosticFile.value.fileName}:${String(position.line + 1)}:${String(position.character + 1)} ${ts.flattenDiagnosticMessageText(diagnostic.messageText, '\n')}`,
        )
      } else diagnostics.push(ts.flattenDiagnosticMessageText(diagnostic.messageText, '\n'))
    }
    return {
      program,
      issues,
      files,
      sourceMaps,
      diagnostics,
      emitSkipped: result.emitSkipped,
    }
  }
  /**
   * @need implementation: impl-author-flow
   */
  private entry(
    source: ts.SourceFile,
    context: lua.TransformationContext,
    project: AuthorProject,
    resources: StaticResources,
  ): lua.File {
    const file: lua.File = Option.getOrThrow(
      Option.fromUndefinedOr(context.superTransformNode(source).find(lua.isFile)),
    )
    const path: string = resolve(source.fileName)
    const matches: (key: string) => boolean = (key: string): boolean =>
      project.scenario === '' &&
      Option.exists(
        Option.fromUndefinedOr(resources.configuration.entries.get(key)),
        (entry: string): boolean => resolve(project.root, entry) === path,
      )
    const server: boolean = matches('entry@server')
    const client: boolean = matches('entry@client') || matches('entry')
    if (project.scenario === '' ? !server && !client : path !== project.entry) return file
    // 在打印前加入注册代码，让源码映射包含入口脚本的实际行偏移。
    if (!server || client) file.trivia = resources.registrations() + file.trivia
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
    if (!game && (project.scenario !== '' || server || client))
      context.diagnostics.push({
        category: ts.DiagnosticCategory.Error,
        code: 9004,
        file: source,
        start: 0,
        length: 1,
        messageText:
          (project.scenario !== '' ? '验收' : '项目') + '入口需要导出 Game 类及静态 start 方法',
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
    project: AuthorProject,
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
      project.uiResource(module.value.fileName),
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
