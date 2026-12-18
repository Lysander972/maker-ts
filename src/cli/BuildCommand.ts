import { writeFile } from 'node:fs/promises'
import { resolve } from 'node:path'
import type { TypeScriptToLuaCompiler } from '../compiler/TypeScriptToLuaCompiler.ts'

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
    const result: ReturnType<TypeScriptToLuaCompiler['compile']> = this.compiler.compile(
      resolve(this.projectRoot, 'tsconfig.json'),
    )
    if (result.diagnostics.length > 0) {
      for (const diagnostic of result.diagnostics) console.error(diagnostic)
      return 1
    }
    if (result.emitSkipped || result.files.length === 0) {
      console.error('TypeScriptToLua 未生成 Lua 文件。')
      return 1
    }
    for (const output of result.files) await writeFile(resolve(output.path), output.contents)
    console.log(`已生成 ${String(result.files.length)} 个 Lua 文件。`)
    return 0
  }
}
