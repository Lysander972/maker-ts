import type { Project } from '../inspection/CheckService.ts'
import type ts from 'typescript'
import { Option, Result } from 'effect'
import { relative } from 'node:path'
import type { Compilation, TypeScriptToLuaResult } from '../compiler/TypeScriptToLuaCompiler.ts'
import { AssetError } from '../compiler/AssetConfig.ts'
import { getEmitPath } from 'typescript-to-lua'
import type { Diagnostic } from '../inspection/Diagnostic.ts'
import type { UiIssue, UiTsxResult } from '../compiler/UiTsxCompiler.ts'
import { OutputConflict, StaticResources } from '../compiler/StaticResources.ts'
import { AuthorProject } from '../compiler/AuthorProject.ts'
import { mkdir, writeFile } from 'node:fs/promises'
import { readdirSync, readFileSync, existsSync, type Dirent } from 'node:fs'
import { MakerConfiguration } from '../compiler/MakerConfiguration.ts'
import { dirname, resolve } from 'node:path'
import type { TypeScriptToLuaCompiler } from '../compiler/TypeScriptToLuaCompiler.ts'
import { UiTsxCompiler } from '../compiler/UiTsxCompiler.ts'
import { TextOverflow } from '../inspection/rules/TextOverflow.ts'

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
// @need implementation: impl-typescript-lua-translation
export class BuildCommand {
  private readonly compiler: TypeScriptToLuaCompiler
  private readonly projectRoot: string

  public constructor(compiler: TypeScriptToLuaCompiler, projectRoot: string) {
    this.compiler = compiler
    this.projectRoot = projectRoot
  }

  // @need implementation: impl-author-flow
  private analyze(
    scenario: string = '',
    persist: boolean = true,
  ): Result.Result<PreparedBuild, Diagnostic> {
    try {
      const project: AuthorProject = new AuthorProject(
        resolve(this.projectRoot, 'tsconfig.json'),
        scenario,
      )
      const resources: StaticResources = new StaticResources(project)
      resources.synchronize(persist)
      return Result.succeed({
        project,
        resources,
        compilation: this.compiler.prepare(project, resources),
      })
    } catch (error: unknown) {
      if (error instanceof OutputConflict) {
        return Result.fail({
          file: error.source,
          line: 1,
          column: 1,
          rule: 'MKOUTPUT',
          message: error.message,
        })
      } else if (error instanceof AssetError) {
        return Result.fail({
          file: error.source,
          line: 1,
          column: 1,
          rule: 'MKASSET',
          message: error.message,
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
  // @need implementation: impl-case-run
  /** @throws {AssetError} 测试编译错误包含源码位置，不产生可运行结果。 */
  public async validation(scenario: string): Promise<ReadonlyMap<string, Uint8Array>> {
    const analysis: Result.Result<PreparedBuild, Diagnostic> = this.analyze(scenario, false)
    if (Result.isFailure(analysis))
      throw new AssetError(analysis.failure.file, analysis.failure.message)
    const { project, resources, compilation }: PreparedBuild = analysis.success
    if (compilation.errors.length === 0) await resources.build.encode(false)
    const { result, ui }: AuthorAnalysis = this.compile(analysis.success)
    const diagnostics: string[] = [
      ...result.diagnostics,
      ...ui.diagnostics,
      ...this.layoutDiagnostics(project),
    ]
    if (diagnostics.length > 0) throw new AssetError('验收编译', diagnostics.join('\n'))
    const files: Map<string, Uint8Array> = new Map()
    for (const output of [...result.files, ...result.sourceMaps, ...ui.files])
      files.set(
        relative(project.target, output.path).replaceAll('\\', '/'),
        Buffer.from(output.contents),
      )
    for (const [file, contents] of resources.configuration.documents(resources.build.groups))
      files.set('.project/' + file, Buffer.from(contents))
    for (const voice of MakerConfiguration.voices) {
      const input: string = resolve(this.projectRoot, '.project', voice)
      if (existsSync(input)) files.set('.project/' + voice, readFileSync(input))
    }
    for (const [source, target] of resources.build.outputs) {
      const encoded: Option.Option<Buffer> = Option.fromUndefinedOr(
        resources.build.buffers.get(source),
      )
      files.set(
        'assets/' + target,
        Option.isSome(encoded) ? encoded.value : readFileSync(resources.build.input(source)),
      )
    }
    return files
  }
  public read(): Project {
    const analysis: Result.Result<PreparedBuild, Diagnostic> = this.analyze()
    if (Result.isFailure(analysis))
      return {
        node: Option.none(),
        program: Option.none(),
        errors: [],
        projection: [analysis.failure],
      }
    const { result, ui }: AuthorAnalysis = this.compile(analysis.success)
    return {
      node: Option.none(),
      program: Option.some(result.program),
      errors: result.issues,
      projection: ui.issues.map((issue: UiIssue): Diagnostic => ({
        ...issue,
        file: relative(this.projectRoot, issue.file).replaceAll('\\', '/'),
        rule: 'MKUI',
      })),
    }
  }
  private reportIndependentLua(project: AuthorProject, result: TypeScriptToLuaResult): void {
    const generated: Set<string> = new Set()
    for (const source of result.program.getSourceFiles())
      if (!source.isDeclarationFile && source.fileName.endsWith('.ts'))
        generated.add(resolve(getEmitPath(source.fileName, result.program)))
    const paths: string[] = []
    const scan: (dir: string) => void = (dir: string): void => {
      const entries: Dirent[] = readdirSync(dir, { withFileTypes: true })
      for (const entry of entries) {
        const path: string = resolve(dir, entry.name)
        if (entry.isDirectory()) {
          if (entry.name === '.git' || entry.name === 'node_modules') continue
          if (dir === project.target && entry.name !== 'scripts') continue
          if (AuthorProject.isTemporaryProject(this.projectRoot, path)) continue
          scan(path)
        } else if (entry.name.toLowerCase().endsWith('.lua') && !generated.has(path))
          paths.push(relative(this.projectRoot, path))
      }
    }
    scan(resolve(this.projectRoot))
    if (paths.length > 0)
      console.warn(
        '工具不支持Lua与TS的混合 因此建议移除Lua以消除歧义和干扰\n' + paths.sort().join('\n'),
      )
  }
  public async run(args: readonly string[]): Promise<number> {
    if (args.length !== 1 || (args[0] !== 'build' && args[0] !== 'typecheck')) {
      console.error('用法 maker-ts build | typecheck')
      return 2
    }
    const analysis: Result.Result<PreparedBuild, Diagnostic> = this.analyze()
    if (Result.isFailure(analysis)) {
      console.error(analysis.failure.rule + ' ' + analysis.failure.message)
      return 1
    }
    const { project, resources, compilation }: PreparedBuild = analysis.success
    if (args[0] === 'build' && compilation.errors.length === 0 && !(await this.encode(resources)))
      return 1
    const { result, layouts, ui }: AuthorAnalysis = this.compile(analysis.success)
    if (args[0] === 'build') this.reportIndependentLua(project, result)
    const diagnostics: string[] = [
      ...result.diagnostics,
      ...ui.diagnostics,
      ...this.layoutDiagnostics(project),
    ]
    if (diagnostics.length > 0) {
      for (const diagnostic of diagnostics) console.error(diagnostic)
      return 1
    }
    if (args[0] === 'typecheck') return 0
    if ((result.emitSkipped || result.files.length === 0) && ui.files.length === 0) {
      console.error('TypeScriptToLua 未生成 Lua 文件。')
      return 1
    }
    await this.write(resources, result, layouts, ui)
    return 0
  }
  private async encode(resources: StaticResources): Promise<boolean> {
    try {
      await resources.build.encode()
      return true
    } catch (error: unknown) {
      if (error instanceof AssetError) {
        console.error('MKASSET ' + error.message)
        return false
      } else {
        throw error
      }
    }
  }
  private async write(
    resources: StaticResources,
    result: TypeScriptToLuaResult,
    layouts: UiTsxCompiler,
    ui: UiTsxResult,
  ): Promise<void> {
    for (const output of [...result.files, ...result.sourceMaps, ...ui.files]) {
      resources.verifyTarget(resolve(output.path))
      await mkdir(dirname(resolve(output.path)), { recursive: true })
      await writeFile(resolve(output.path), output.contents)
    }
    for (const [file, refs] of layouts.references) {
      const map: string = resolve(this.projectRoot, '.maker/ui-references', file)
      await mkdir(dirname(map), { recursive: true })
      await writeFile(map, JSON.stringify(refs) + '\n')
    }
    resources.copy()
    console.log(
      `已生成 ${String(result.files.length)} 个 Lua 文件和 ${String(ui.files.length)} 个 UI 文件。`,
    )
  }
}
