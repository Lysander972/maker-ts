import { Lua54Library } from './Lua54Library.ts'
import { Option } from 'static-oop-for-aot'
import { AssetError } from './AssetConfig.ts'
import { CompilerError, type CompiledFile } from './BuildOutput.ts'
import { OutputConflict, OutputPaths, StaticResources } from './StaticResources.ts'
import ts from 'typescript'
import { relative, resolve, sep } from 'node:path'
import { AuthorProject, type TypeCheck } from './AuthorProject.ts'
import { LuaAnnotations } from './LuaAnnotations.ts'
import { GameLibraries } from './GameLibraries.ts'
import { MakerPackage } from '../workspace/MakerPackage.ts'
import { I18nPlugin } from './I18nPlugin.ts'
import { UiTsxPlugin } from './UiTsxPlugin.ts'
import { LuaProject } from './LuaProject.ts'
import { LuaStack } from './LuaStack.ts'
import {
  getEmitPath,
  LuaLibImportKind,
  LuaTarget,
  Transpiler,
  type CompilerOptions,
  type EmitResult,
  type Plugin,
} from 'typescript-to-lua'

export interface Compilation {
  readonly program: ts.Program
  readonly options: CompilerOptions
  readonly host: ts.CompilerHost
  readonly errors: readonly ts.Diagnostic[]
  readonly i18n: I18nPlugin
  readonly scripts: ts.SourceFile[]
}

export interface TypeScriptToLuaResult {
  readonly program: ts.Program
  readonly issues: readonly ts.Diagnostic[]
  readonly files: readonly CompiledFile[]
  readonly sourceMaps: ReadonlyMap<string, string>
  readonly diagnostics: readonly string[]
  readonly emitSkipped: boolean
}

/**
 * @need implementation: impl-typescript-lua-translation
 * @need implementation: impl-standard-tstl
 * @need implementation: impl-lua-lsp
 * @need implementation: impl-author-types
 */
export class TypeScriptToLuaCompiler {
  private readonly transpiler: Transpiler = new Transpiler()
  private readonly sdk: URL
  public constructor(sdk: URL = new URL('src/sdk/', MakerPackage.locate())) {
    this.sdk = sdk
  }
  /**
   * 资源准备或输出检查失败。
   * @throws {CompilerError}
   */
  public compile(
    configFile: string,
    project: AuthorProject = new AuthorProject(configFile),
    resources: StaticResources = StaticResources.create(project),
  ): TypeScriptToLuaResult {
    return this.emit(this.prepare(project, resources), project, resources)
  }
  /**
   * 脚本或资源输出冲突。
   * 资源引用解析失败。
   * @need implementation: impl-tool-cache
   * @throws {OutputConflict}
   * @throws {AssetError}
   */
  public prepare(project: AuthorProject, resources: StaticResources): Compilation {
    resources.synchronize()
    const parsed: ts.ParsedCommandLine = project.config
    const rootDir: string = project.scenario === '' ? project.root : project.base
    const options: CompilerOptions = {
      ...parsed.options,
      luaLibImport: LuaLibImportKind.RequireMinimal,
      luaTarget: LuaTarget.Lua54,
      jsx: ts.JsxEmit.React,
      jsxFactory: 'MakerUI.create',
      noResolvePaths: ['urhox-libs/UI', 'urhox-libs/UI/Core/UILoader', LuaStack.module],
      sourceMap: true,
      inlineSourceMap: false,
      sourceRoot: '',
      // 增量检查已取得完整类型诊断，避免 TSTL 对每个脚本再次检查。
      noEmitOnError: false,
      rootDir,
    }
    const inputs: string[] = [
      ...project.inputs(false),
      ...(project.scenario === '' ? [] : [project.entry]),
    ]
    const declarations: readonly string[] = GameLibraries.register(
      project,
      inputs,
      this.sdk,
      resolve(rootDir, LuaStack.module + '.ts'),
    )
    const host: ts.CompilerHost = project.luaHost(options)
    const checked: TypeCheck = AuthorProject.typeCheck(
      [
        ...new Set([
          ...inputs,
          ...declarations,
          ...project.inputs(true),
          ...project.virtualSources.keys(),
        ]),
      ],
      options,
      host,
    )
    const program: ts.Program = checked.program
    program.getCompilerOptions().noEmit = false
    program.getCompilerOptions().outDir = project.scripts
    const i18n: I18nPlugin = new I18nPlugin(resources)
    const sources: ts.SourceFile[] = program
      .getSourceFiles()
      .filter((file: ts.SourceFile): boolean => !file.isDeclarationFile)
    let issues: ts.Diagnostic[] = resources.pageDiagnostics(program)
    if (issues.length === 0) {
      i18n.prepare(
        program,
        sources.filter(
          (file: ts.SourceFile): boolean => !project.libraries.has(resolve(file.fileName)),
        ),
      )
      issues = resources.planAssets(program)
    }
    const scripts: ts.SourceFile[] = i18n.scripts(
      sources.filter((file: ts.SourceFile): boolean => !file.fileName.endsWith('.tsx')),
    )
    const outputs: OutputPaths = new OutputPaths()
    for (const script of scripts) {
      const source: string = relative(project.base, script.fileName).split(sep).join('/')
      const target: string = relative(project.base, getEmitPath(script.fileName, program))
        .split(sep)
        .join('/')
      outputs.add(source, target)
    }
    const errors: ts.Diagnostic[] = [
      ...parsed.errors,
      ...checked.diagnostics,
      ...issues,
      ...GameLibraries.diagnostics(program, scripts, project),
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
    return {
      program,
      options: program.getCompilerOptions(),
      host,
      errors,
      scripts,
      i18n,
    }
  }
  private static plugins(
    compilation: Compilation,
    project: AuthorProject,
    resources: StaticResources,
    stack: LuaStack,
  ): Plugin[] {
    const annotations: LuaAnnotations = new LuaAnnotations(
      compilation.program.getTypeChecker(),
      Option.Some(stack),
    )
    const modules: LuaProject = new LuaProject(project, resources, compilation.host)
    return [
      { moduleResolution: modules.moduleResolution, visitors: modules.visitors },
      { visitors: compilation.i18n.visitors },
      { visitors: new UiTsxPlugin(project, modules, resources.registeredComponents).visitors },
      { visitors: stack.visitors },
      { beforeEmit: Lua54Library.beforeEmit },
      {
        printer: annotations.printer,
        visitors: annotations.visitors,
      },
    ]
  }

  public emit(
    compilation: Compilation,
    project: AuthorProject,
    resources: StaticResources,
  ): TypeScriptToLuaResult {
    const { program, errors, scripts }: Compilation = compilation
    const files: CompiledFile[] = []
    const sourceMaps: Map<string, string> = new Map()
    const independent: ts.Diagnostic[] = []
    const libraryPath: string = resolve(project.scripts, 'lualib_bundle.lua')
    const stack: LuaStack = new LuaStack(project.base, project.scripts)
    const result: EmitResult =
      errors.length > 0
        ? { emitSkipped: true, diagnostics: errors }
        : this.transpiler.emit({
            program,
            sourceFiles: scripts,
            plugins: TypeScriptToLuaCompiler.plugins(compilation, project, resources, stack),
            writeFile: (...args: Parameters<ts.WriteFileCallback>): void => {
              const path: string = args[0]
              const contents: string = args[1]
              const sources: Option<readonly ts.SourceFile[]> = Option.fromUndefined(args[4])
              // TSTL 将自动生成的共享库放在输出计划首位。其余脚本仍须有 TS 实现来源。
              const library: boolean = sources.isNone() && path === libraryPath
              if (
                !library &&
                !sources.mapOr(false, (items: readonly ts.SourceFile[]): boolean =>
                  items.some(
                    (source: ts.SourceFile): boolean =>
                      !source.isDeclarationFile && source.fileName.endsWith('.ts'),
                  ),
                )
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
              if (path === stack.path + '.map') return
              if (path.endsWith('.lua.map')) {
                const script: string = relative(project.base, path.slice(0, -4))
                  .split(sep)
                  .join('/')
                sourceMaps.set(script, contents)
              } else files.push({ path, contents })
            },
          })
    const diagnostics: string[] = []
    const issues: readonly ts.Diagnostic[] = ts.sortAndDeduplicateDiagnostics([
      ...result.diagnostics,
      ...independent,
    ])
    for (const diagnostic of issues) {
      const diagnosticFile: Option<ts.SourceFile> = Option.fromUndefined(diagnostic.file)
      const start: Option<number> = Option.fromUndefined(diagnostic.start)
      if (diagnosticFile.isSome() && start.isSome()) {
        const position: ts.LineAndCharacter = diagnosticFile.value.getLineAndCharacterOfPosition(
          start.value,
        )
        diagnostics.push(
          `${diagnosticFile.value.fileName}:${String(position.line + 1)}:${String(position.character + 1)} ${ts.flattenDiagnosticMessageText(diagnostic.messageText, '\n')}`,
        )
      } else diagnostics.push(ts.flattenDiagnosticMessageText(diagnostic.messageText, '\n'))
    }
    if (issues.length > 0) {
      files.length = 0
      sourceMaps.clear()
    }
    return {
      program,
      issues,
      files,
      sourceMaps,
      diagnostics,
      emitSkipped: result.emitSkipped || issues.length > 0,
    }
  }
}
