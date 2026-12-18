import type { Project } from '../inspection/CheckService.ts'
import { Option } from 'effect'
import { relative } from 'node:path'
import type { TypeScriptToLuaResult } from '../compiler/TypeScriptToLuaCompiler.ts'
import { getEmitPath } from 'typescript-to-lua'
import type { Diagnostic } from '../inspection/Diagnostic.ts'
import type { UiIssue, UiTsxResult } from '../compiler/UiTsxCompiler.ts'
import { StaticResources } from '../compiler/StaticResources.ts'
import { AuthorProject } from '../compiler/AuthorProject.ts'
import { mkdir, writeFile } from 'node:fs/promises'
import { readdirSync, type Dirent } from 'node:fs'
import { dirname, resolve } from 'node:path'
import type { TypeScriptToLuaCompiler } from '../compiler/TypeScriptToLuaCompiler.ts'
import { UiTsxCompiler } from '../compiler/UiTsxCompiler.ts'

interface AuthorAnalysis {
  readonly project: AuthorProject
  readonly resources: StaticResources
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
  private analyze(): AuthorAnalysis {
    const config: string = resolve(this.projectRoot, 'tsconfig.json')
    const project: AuthorProject = new AuthorProject(config)
    const resources: StaticResources = new StaticResources(project)
    resources.synchronize()
    const result: ReturnType<TypeScriptToLuaCompiler['compile']> = this.compiler.compile(
      config,
      project,
      resources,
    )
    const layouts: UiTsxCompiler = new UiTsxCompiler()
    const ui: UiTsxResult = layouts.compileProgram(project, result.program)
    return { project, resources, result, layouts, ui }
  }
  public read(): Project {
    const { result, ui }: AuthorAnalysis = this.analyze()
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
      console.error('用法 maker-tool build | typecheck')
      return 2
    }
    const { project, resources, result, layouts, ui }: AuthorAnalysis = this.analyze()
    if (args[0] === 'build') this.reportIndependentLua(project, result)
    if (result.diagnostics.length > 0 || ui.diagnostics.length > 0) {
      for (const diagnostic of [...result.diagnostics, ...ui.diagnostics]) console.error(diagnostic)
      return 1
    }
    if (args[0] === 'typecheck') return 0
    if ((result.emitSkipped || result.files.length === 0) && ui.files.length === 0) {
      console.error('TypeScriptToLua 未生成 Lua 文件。')
      return 1
    }
    for (const output of [...result.files, ...ui.files]) {
      resources.verifyTarget(resolve(output.path))
      await mkdir(dirname(resolve(output.path)), { recursive: true })
      await writeFile(
        resolve(output.path),
        (resolve(output.path) === resolve(project.target, 'scripts/main.lua')
          ? resources.registrations()
          : '') + output.contents,
      )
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
    return 0
  }
}
