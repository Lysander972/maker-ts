import { Option, Result, StaticDispatch } from 'static-oop-for-aot'
import type { Project } from '../inspection/CheckService.ts'
import type ts from 'typescript'
import { relative } from 'node:path'
import type { Compilation, TypeScriptToLuaResult } from '../compiler/TypeScriptToLuaCompiler.ts'
import type { AssetReport } from '../compiler/AssetBuild.ts'
import { AssetError } from '../compiler/AssetConfig.ts'
import type { Diagnostic } from '../inspection/Diagnostic.ts'
import type { UiIssue, UiTsxResult } from '../compiler/UiTsxCompiler.ts'
import { OutputConflict, ResourceError, StaticResources } from '../compiler/StaticResources.ts'
import { AuthorProject } from '../compiler/AuthorProject.ts'
import { readdirSync, readFileSync, existsSync, type Dirent } from 'node:fs'
import { MakerConfiguration } from '../compiler/MakerConfiguration.ts'
import { BuildOutput } from '../compiler/BuildOutput.ts'
import { resolve } from 'node:path'
import type { TypeScriptToLuaCompiler } from '../compiler/TypeScriptToLuaCompiler.ts'
import { UiTsxCompiler } from '../compiler/UiTsxCompiler.ts'
import { TextOverflow } from '../inspection/rules/TextOverflow.ts'

import { CloudWorkspace } from './cloud.ts'
import type { MakerLibrary, PreviewArguments, SourceMapReceiver } from './maker/protocol.ts'

interface PreparedBuild {
  readonly project: AuthorProject
  readonly resources: StaticResources
  readonly compilation: Compilation
}
interface AuthorAnalysis {
  readonly result: TypeScriptToLuaResult
  readonly layouts: UiTsxCompiler
  readonly ui: UiTsxResult
}
export interface ValidationBuild {
  readonly files: ReadonlyMap<string, Uint8Array>
  readonly sourceMaps: ReadonlyMap<string, string>
  readonly tests: readonly string[]
  readonly inputs: ReadonlyMap<string, string>
}
/**
 * @need implementation: impl-typescript-lua-translation
 */
export class BuildCommand {
  private readonly compiler: TypeScriptToLuaCompiler
  private readonly projectRoot: string
  private readonly assets: string

  public static log(this: void, text: string): void {
    console.log(text)
  }
  private readonly log: (text: string) => void
  public constructor(
    compiler: TypeScriptToLuaCompiler,
    projectRoot: string,
    log: (text: string) => void = BuildCommand.log,
    assets: string = '{}',
  ) {
    this.assets = assets
    this.log = log
    this.compiler = compiler
    this.projectRoot = projectRoot
  }

  /**
   * @need implementation: impl-author-flow
   */
  private analyze(
    scenario: string = '',
    persist: boolean = false,
  ): Result<PreparedBuild, Diagnostic> {
    const rejected: (diagnostic: Diagnostic) => Result<PreparedBuild, Diagnostic> = Result.Error
    try {
      const project: AuthorProject = new AuthorProject(
        resolve(this.projectRoot, 'tsconfig.json'),
        scenario,
      )
      const resources: StaticResources = StaticResources.create(project, this.assets)
      project.checkLayout(resources.catalog.directory)
      resources.synchronize(persist)
      return Result.Ok({
        project,
        resources,
        compilation: this.compiler.prepare(project, resources),
      })
    } catch (error: unknown) {
      if (error instanceof OutputConflict) {
        return rejected({
          severity: 2,
          file: error.source,
          line: 1,
          column: 1,
          rule: 'MKOUTPUT',
          message: Option.fromUndefined(error.stack).getOr(error.message),
        })
      } else if (error instanceof ResourceError) {
        return rejected({
          severity: 2,
          file: error.location,
          line: 1,
          column: 1,
          rule: 'MKASSET',
          message: Option.fromUndefined(error.stack).getOr(error.message),
        })
      } else if (error instanceof AssetError) {
        return rejected({
          severity: 2,
          file: error.source,
          line: 1,
          column: 1,
          rule: 'MKASSET',
          message: Option.fromUndefined(error.stack).getOr(error.message),
        })
      } else {
        throw error
      }
    }
  }
  private compile({ project, resources, compilation }: PreparedBuild): AuthorAnalysis {
    const result: TypeScriptToLuaResult = this.compiler.emit(compilation, project, resources)
    const layouts: UiTsxCompiler = new UiTsxCompiler()
    const ui: UiTsxResult = layouts.compileProgram(project, result.program, resources)
    return { result, layouts, ui }
  }
  private layoutDiagnostics(project: AuthorProject): string[] {
    const diagnostics: string[] = []
    for (const file of project.inputs(true)) {
      const source: ts.SourceFile = project.page(file)
      for (const finding of TextOverflow.check(source)) {
        const position: ts.LineAndCharacter = source.getLineAndCharacterOfPosition(
          finding.site.getStart(source),
        )
        diagnostics.push(
          relative(this.projectRoot, file) +
            ':' +
            String(position.line + 1) +
            ':' +
            String(position.character + 1) +
            ' ' +
            finding.rule +
            ' ' +
            finding.message,
        )
      }
    }
    return diagnostics
  }
  /**
   * @need implementation: impl-case-run
   * 测试编译错误包含源码位置，不产生可运行结果。
   * @throws {AssetError}
   */
  public async validation(scenario: string): Promise<ValidationBuild> {
    const analysis: Result<PreparedBuild, Diagnostic> = this.analyze(scenario)
    if (analysis.isError()) throw new AssetError(analysis.error.file, analysis.error.message)
    const { project, resources, compilation }: PreparedBuild = analysis.value
    if (compilation.errors.length === 0) await resources.build.encode(false)
    const { result, ui }: AuthorAnalysis = this.compile(analysis.value)
    const diagnostics: string[] = [
      ...result.diagnostics,
      ...ui.diagnostics,
      ...this.layoutDiagnostics(project),
    ]
    if (diagnostics.length > 0) throw new AssetError('验收编译', diagnostics.join('\n'))
    const files: Map<string, Uint8Array> = new Map()
    for (const output of [...result.files, ...ui.files])
      files.set(
        relative(project.base, output.path).replaceAll('\\', '/'),
        Buffer.from(output.contents),
      )
    for (const [target, contents] of resources.catalog.runtime)
      files.set(target, Buffer.from(contents))
    for (const [file, contents] of resources.configuration.documents)
      files.set('.project/' + file, Buffer.from(contents))
    for (const voice of MakerConfiguration.voices) {
      const input: string = resolve(this.projectRoot, '.project', voice)
      if (existsSync(input)) files.set('.project/' + voice, readFileSync(input))
    }
    const inputs: Map<string, string> = new Map()
    for (const [source, target] of resources.build.files()) {
      const encoded: Option<Buffer> = Option.fromUndefined(resources.build.buffers.get(source))
      if (encoded.isNone()) inputs.set('built-assets/' + target, resources.build.input(source))
      files.set(
        'built-assets/' + target,
        encoded.isSome() ? encoded.value : readFileSync(resources.build.input(source)),
      )
    }
    const directory: string = resolve(project.base, 'test')
    const tests: string[] = compilation.scripts
      .map((source: ts.SourceFile): string => resolve(source.fileName))
      .filter((file: string): boolean => !project.outside(directory, file))
      .sort()
    return { files, sourceMaps: result.sourceMaps, tests, inputs }
  }
  public sourceMaps(): ReadonlyMap<string, string> {
    const analysis: Result<PreparedBuild, Diagnostic> = this.analyze()
    if (analysis.isError()) return new Map()
    const { project, resources, compilation }: PreparedBuild = analysis.value
    resources.build.useBuiltPaths()
    const result: TypeScriptToLuaResult = this.compiler.emit(compilation, project, resources)
    const maps: Map<string, string> = new Map(result.sourceMaps)
    for (const script of result.files) {
      const path: string = relative(project.base, script.path).replaceAll('\\', '/')
      if (!existsSync(script.path) || readFileSync(script.path, 'utf8') !== script.contents)
        maps.delete(path)
    }
    return maps
  }
  /**
   * @need implementation: impl-author-projection
   */
  public read(): Project {
    const analysis: Result<PreparedBuild, Diagnostic> = this.analyze()
    if (analysis.isError())
      return {
        node: Option.None(),
        program: Option.None(),
        errors: [],
        entries: [],
        projection: [analysis.error],
        virtualSources: new Map(),
      }
    const { result, ui }: AuthorAnalysis = this.compile(analysis.value)
    return {
      node: Option.None(),
      entries: Array.from(
        new Set(analysis.value.resources.configuration.entries.values()),
        (entry: string): string => 'src/' + entry,
      ),
      program: Option.Some(result.program),
      virtualSources: analysis.value.project.virtualSources,
      // check 由 ESLint 预设报告同一条规则，直接 build 则由编译器报告。
      errors: result.issues.filter(
        (issue: ts.Diagnostic): boolean =>
          !Option.fromUndefined(issue.source).mapOr(
            false,
            (source: string): boolean => source === StaticDispatch.rule,
          ),
      ),
      projection: ui.issues.map((issue: UiIssue): Diagnostic => ({
        severity: 2,
        ...issue,
        file: relative(this.projectRoot, issue.file).replaceAll('\\', '/'),
        rule: 'MKUI',
      })),
    }
  }
  private scanDirectory(project: AuthorProject, entry: Dirent, path: string): boolean {
    if (entry.name === '.git' || entry.name === 'node_modules') return false
    if (project.isOutput(path) || path === resolve(this.projectRoot, 'tools')) return false
    return !AuthorProject.isTemporaryProject(this.projectRoot, path)
  }
  private scanScripts(project: AuthorProject): Set<string> {
    const retained: Set<string> = new Set()
    if (existsSync(project.scripts)) {
      for (const item of readdirSync(project.scripts, { recursive: true, withFileTypes: true })) {
        if (!item.isFile() || !item.name.toLowerCase().endsWith('.lua')) continue
        const file: string = resolve(item.parentPath, item.name)
        // TSTL 脚本有生成标记。共享运行库及旧版运行时壳由编译器单独发射。
        if (
          file === resolve(project.scripts, 'lualib_bundle.lua') ||
          file === resolve(project.scripts, '__maker_stack.lua')
        )
          continue
        if (
          readFileSync(file, 'utf8').includes(
            '--[[ Generated with https://github.com/TypeScriptToLua/TypeScriptToLua ]]',
          )
        )
          continue
        retained.add(file)
      }
    }
    const paths: string[] = [...retained].map((path: string): string =>
      relative(this.projectRoot, path),
    )
    const scan = (dir: string): void => {
      const entries: Dirent[] = readdirSync(dir, { withFileTypes: true })
      for (const entry of entries) {
        const path: string = resolve(dir, entry.name)
        if (entry.isDirectory()) {
          if (this.scanDirectory(project, entry, path)) scan(path)
        } else if (entry.name.toLowerCase().endsWith('.lua'))
          paths.push(relative(this.projectRoot, path))
      }
    }
    scan(resolve(this.projectRoot))
    if (paths.length > 0)
      console.warn(
        '工具不支持Lua与TS的混合 因此建议移除Lua以消除歧义和干扰\n' + paths.sort().join('\n'),
      )
    return retained
  }
  /**
   * 构建产物路径越界。
   * @throws {ResourceError}
   */
  public async buildWorkspace(library: () => MakerLibrary): Promise<number> {
    const status: number = await this.buildProject(library)
    if (status === 0 && CloudWorkspace.cloudWorkspace(this.projectRoot)) {
      const preview: PreviewArguments = await CloudWorkspace.preview(this.projectRoot, library())
      this.log('云端预览已构建 ' + JSON.stringify(preview))
    }
    return status
  }

  /** @throws {ResourceError} */
  public async buildProject(
    library: () => MakerLibrary,
    receive: Option<SourceMapReceiver> = Option.None(),
  ): Promise<number> {
    const code: number = await this.build(receive)
    if (code !== 0) return code
    const changed: number = await CloudWorkspace.metadata(this.projectRoot, library)
    if (changed > 0) this.log('已补齐或修复 ' + String(changed) + ' 个产物元数据文件。')
    return code
  }

  /** @throws {ResourceError} */
  public build(receive: Option<SourceMapReceiver> = Option.None()): Promise<number> {
    return this.run(true, receive)
  }

  /** @throws {ResourceError} */
  public typecheck(): Promise<number> {
    return this.run(false, Option.None())
  }

  /** @throws {ResourceError} */
  private async run(emit: boolean, receive: Option<SourceMapReceiver>): Promise<number> {
    const analysis: Result<PreparedBuild, Diagnostic> = this.analyze('', emit)
    if (analysis.isError()) {
      console.error(analysis.error.rule + ' ' + analysis.error.message)
      return 1
    }
    const { project, resources, compilation }: PreparedBuild = analysis.value
    if (emit && compilation.errors.length === 0 && !(await this.encode(resources))) return 1
    const { result, layouts, ui }: AuthorAnalysis = this.compile(analysis.value)
    const diagnostics: string[] = [
      ...result.diagnostics,
      ...ui.diagnostics,
      ...this.layoutDiagnostics(project),
    ]
    if (diagnostics.length > 0) {
      for (const diagnostic of diagnostics) console.error(diagnostic)
      return 1
    }
    if (!emit) return 0
    if ((result.emitSkipped || result.files.length === 0) && ui.files.length === 0) {
      console.error('TypeScriptToLua 未生成 Lua 文件。')
      return 1
    }
    const retained: Set<string> = this.scanScripts(project)
    for (const output of result.files)
      if (retained.has(resolve(output.path))) {
        console.error(
          '脚本输出与已有 Lua 玩法重名 ' +
            relative(project.base, output.path) +
            '，请先将玩法改写到 src/',
        )
        return 1
      }
    this.write(resources, result, layouts, ui, retained)
    resources.catalog.write()
    if (receive.isSome()) receive.value.receive(result.sourceMaps)
    return 0
  }
  private async encode(resources: StaticResources): Promise<boolean> {
    try {
      await resources.build.encode()
      return true
    } catch (error: unknown) {
      if (error instanceof AssetError) {
        console.error('MKASSET ' + Option.fromUndefined(error.stack).getOr(error.message))
        return false
      } else {
        throw error
      }
    }
  }
  /**
   * 产物写入或清理路径不安全。
   * @need implementation: impl-build-output-sync
   * @need implementation: impl-build-artifact-agents
   * @throws {ResourceError}
   */
  private write(
    resources: StaticResources,
    result: TypeScriptToLuaResult,
    layouts: UiTsxCompiler,
    ui: UiTsxResult,
    retained: ReadonlySet<string>,
  ): void {
    const files: Map<string, string> = new Map()
    for (const output of [...result.files, ...ui.files])
      files.set(resolve(output.path), output.contents)
    const { inputBytes, outputBytes, prunedBytes, compressedBytes }: AssetReport = resources.copy(
      files,
      retained,
    )
    const percent: string =
      inputBytes === 0 ? '0' : ((1 - outputBytes / inputBytes) * 100).toFixed(1)
    this.log(
      '静态资源 ' +
        String(inputBytes) +
        ' → ' +
        String(outputBytes) +
        ' 字节，裁剪 ' +
        String(prunedBytes) +
        ' 字节，图片压缩节省 ' +
        String(compressedBytes) +
        ' 字节，共减少 ' +
        percent +
        '%。详见 _build/asset-report.json',
    )
    for (const [file, refs] of layouts.references)
      BuildOutput.writeChanged(
        resolve(this.projectRoot, '_build/ui-references', file),
        Buffer.from(JSON.stringify(refs) + '\n'),
      )
    this.log(
      `已生成 ${String(result.files.length)} 个 Lua 文件和 ${String(ui.files.length)} 个 UI 文件。`,
    )
  }
}
