import { StaticResources } from '../compiler/StaticResources.ts'
import { AuthorProject } from '../compiler/AuthorProject.ts'
import { mkdir, writeFile } from 'node:fs/promises'
import { dirname, resolve } from 'node:path'
import type { TypeScriptToLuaCompiler } from '../compiler/TypeScriptToLuaCompiler.ts'
import { UiTsxCompiler } from '../compiler/UiTsxCompiler.ts'

// @need implementation: impl-typescript-lua-translation
export class BuildCommand {
  private readonly compiler: TypeScriptToLuaCompiler
  private readonly projectRoot: string

  public constructor(compiler: TypeScriptToLuaCompiler, projectRoot: string) {
    this.compiler = compiler
    this.projectRoot = projectRoot
  }

  public async run(args: readonly string[]): Promise<number> {
    if (args.length !== 1 || args[0] !== 'build') {
      console.error('用法 maker-tool build')
      return 2
    }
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
    const ui: ReturnType<UiTsxCompiler['compile']> = layouts.compile(config, project)
    if (result.diagnostics.length > 0 || ui.diagnostics.length > 0) {
      for (const diagnostic of [...result.diagnostics, ...ui.diagnostics]) console.error(diagnostic)
      return 1
    }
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
