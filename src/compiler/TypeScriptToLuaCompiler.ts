import { AssetError } from './AssetConfig.ts'
import { CompilerError } from './BuildOutput.ts'
import { throws } from '@lilysandros/checked-exceptions'
import { OutputConflict, OutputPaths, StaticResources } from './StaticResources.ts'
import ts from 'typescript'
import { relative, resolve, sep } from 'node:path'
import { AuthorProject, type TypeCheck } from './AuthorProject.ts'
import { LuaAnnotations } from './LuaAnnotations.ts'
import { LuaDispatch } from './LuaDispatch.ts'
import { LuaDirectCalls } from './LuaDirectCalls.ts'
import { Option } from '@bloodyowl/boxed'
import { GameLibraries } from './GameLibraries.ts'
import { LuaProject } from './LuaProject.ts'
import { LuaRuntime } from './LuaRuntime.ts'
import {
  getEmitPath,
  LuaLibImportKind,
  LuaTarget,
  Transpiler,
  type CompilerOptions,
  type EmitResult,
  type Plugin,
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
 * @need implementation: impl-tstl-aot
 * @need implementation: impl-static-dispatch-optimization
 * @need implementation: impl-aot-class-calls
 * @need implementation: impl-lua-lsp
 * @need implementation: impl-author-types
 */
export class TypeScriptToLuaCompiler {
  private readonly transpiler: Transpiler = new Transpiler()
  /** 资源准备或输出检查失败。 */
  @throws(CompilerError)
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
   */
  @throws(OutputConflict, AssetError)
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
      // 增量检查已取得完整类型诊断，避免 TSTL 对每个脚本再次检查。
      noEmitOnError: false,
      rootDir: project.scenario === '' ? project.root : project.base,
    }
    const inputs: string[] = [
      ...project.inputs(false),
      ...(project.scenario === '' ? [] : [project.entry]),
    ]
    GameLibraries.register(project, inputs)
    const host: ts.CompilerHost = project.luaHost(options)
    const checked: TypeCheck = AuthorProject.typeCheck(
      [
        ...new Set([
          ...inputs,
          ...project.inputs(true),
          ...project.virtualSources.keys(),
          ...ts.sys.readDirectory(resolve(project.base, '.maker/types'), ['.d.ts']),
        ]),
      ],
      options,
      host,
    )
    const program: ts.Program = checked.program
    program.getCompilerOptions().noEmit = false
    program.getCompilerOptions().outDir = project.scripts
    const scripts: ts.SourceFile[] = program
      .getSourceFiles()
      .filter(
        (source: ts.SourceFile): boolean =>
          !source.isDeclarationFile && !source.fileName.endsWith('.tsx'),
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
      ...resources.pageDiagnostics(program),
      ...LuaDispatch.diagnostics(program, scripts),
      ...GameLibraries.diagnostics(program, scripts),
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
    return { program, options: program.getCompilerOptions(), host, errors, scripts }
  }
  private static plugins(
    compilation: Compilation,
    project: AuthorProject,
    resources: StaticResources,
    runtime: LuaRuntime,
  ): Plugin[] {
    const checker: ts.TypeChecker = compilation.program.getTypeChecker()
    const dispatch: LuaDispatch = new LuaDispatch(checker, compilation.scripts)
    const annotations: LuaAnnotations = new LuaAnnotations(checker)
    const calls: LuaDirectCalls = new LuaDirectCalls(
      checker,
      compilation.scripts,
      dispatch.ranges,
      annotations.directCalls,
    )
    const modules: LuaProject = new LuaProject(project, resources, compilation.host)
    return [
      { beforeTransform: calls.beforeTransform, visitors: calls.visitors },
      { printer: annotations.printer, visitors: annotations.visitors },
      { visitors: dispatch.visitors },
      { moduleResolution: modules.moduleResolution, visitors: modules.visitors },
      { beforeEmit: runtime.beforeEmit },
    ]
  }

  public emit(
    compilation: Compilation,
    project: AuthorProject,
    resources: StaticResources,
  ): TypeScriptToLuaResult {
    const { program, errors, scripts }: Compilation = compilation
    const files: LuaOutputFile[] = []
    const sourceMaps: Map<string, string> = new Map()
    const independent: ts.Diagnostic[] = []
    const runtime: LuaRuntime = new LuaRuntime(project.scripts)
    const result: EmitResult =
      errors.length > 0
        ? { emitSkipped: true, diagnostics: errors }
        : this.transpiler.emit({
            program,
            sourceFiles: scripts,
            plugins: TypeScriptToLuaCompiler.plugins(compilation, project, resources, runtime),
            writeFile: (
              ...[path, contents, , , sources]: Parameters<ts.WriteFileCallback>
            ): void => {
              // TSTL 将自动生成的共享库放在输出计划首位。其余脚本仍须有 TS 实现来源。
              const library: boolean =
                Option.fromUndefined(sources).isNone() && path === runtime.path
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
