import { CheckedException, Option } from 'static-oop-for-aot'
import type { Stats } from 'node:fs'
import {
  copyFileSync,
  existsSync,
  symlinkSync,
  linkSync,
  mkdirSync,
  readFileSync,
  statSync,
  writeFileSync,
} from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { ProjectScaffolder } from '../workspace/ProjectScaffolder.ts'
import { AuthorProject } from '../compiler/AuthorProject.ts'
import { StaticResources } from '../compiler/StaticResources.ts'

class GameTemplateError extends Error {
  private readonly label: string = 'GameTemplateError'
  public override get name(): string {
    return this.label
  }
  public constructor(message: string, options: ErrorOptions = {}) {
    super(message, options)
  }
}
/**
 * @need implementation: impl-ts-game-cases
 */
class GameTemplates {
  private constructor() {}
  public static run(): void {
    const cli: string = resolve('test/games/node_modules/maker-ts')
    mkdirSync(join(cli, 'src'), { recursive: true })
    const manifest: string = join(cli, 'package.json')
    if (!existsSync(manifest) || !readFileSync(manifest).equals(readFileSync('package.json')))
      copyFileSync('package.json', manifest)
    const sdk: string = join(cli, 'src/sdk')
    if (!existsSync(sdk)) symlinkSync(resolve('src/sdk'), sdk, 'junction')
    const common: string = resolve('.tmp/game-template')
    const files: ReadonlyMap<string, string> = new ProjectScaffolder().create()
    const shared: Map<string, string> = new Map<string, string>()
    for (const [file, content] of files) {
      if (
        (file.startsWith('config/') && file !== 'config/AssetOptions.d.ts') ||
        file.startsWith('.project/') ||
        file === 'tsconfig.json' ||
        file === 'package.json' ||
        // ESLint 配置由各游戏维护，不能共享硬链接。
        file === 'eslint.config.ts' ||
        file === '.jscpd.json' ||
        file.startsWith('src/') ||
        file.startsWith('test/') ||
        file === 'docs/requirements/index.rst' ||
        file.startsWith('docs/requirements/sources/') ||
        file.startsWith('docs/architecture/')
      )
        continue
      const target: string = join(common, file)
      mkdirSync(dirname(target), { recursive: true })
      if (!existsSync(target) || readFileSync(target, 'utf8') !== content)
        writeFileSync(target, content)
      shared.set(file, target)
    }
    for (const name of ['merge', 'snake', 'blocks', 'sudoku']) {
      GameTemplates.prepare(name, files, shared)
    }
  }
  private static prepare(
    name: string,
    files: ReadonlyMap<string, string>,
    shared: ReadonlyMap<string, string>,
  ): void {
    const root: string = resolve('test/games', name)
    ProjectScaffolder.migrateSdk(root)
    // 可编辑配置逐游戏保存，不能使用共享硬链接。
    mkdirSync(join(root, 'config'), { recursive: true })
    for (const file of [
      'package.json',
      '.jscpd.json',
      'config/assets.ts',
      'config/tsconfig.json',
    ]) {
      const target: string = join(root, file)
      if (existsSync(target)) continue
      const content: Option<string> = Option.fromUndefined(files.get(file))
      if (content.isNone()) throw new GameTemplateError(file)
      writeFileSync(target, content.get())
    }
    GameTemplates.link(root, shared)
    for (const directory of ['assets', 'scripts', 'built-assets'])
      mkdirSync(join(root, directory), { recursive: true })
    try {
      StaticResources.create(new AuthorProject(join(root, 'tsconfig.json'))).synchronize()
    } catch (error: unknown) {
      if (error instanceof CheckedException) {
        throw new GameTemplateError(error.message, { cause: error })
      } else {
        throw error
      }
    }
  }

  private static link(root: string, shared: ReadonlyMap<string, string>): void {
    for (const [file, source] of shared) {
      const target: string = join(root, file)
      const info: Stats = statSync(source)
      if (existsSync(target)) {
        if (statSync(target).ino === info.ino) continue
        // Maker 会在云端更新 .gitignore。
        if (file === '.gitignore' || readFileSync(target).equals(readFileSync(source))) continue
        throw new GameTemplateError('案例共享路径已被占用 ' + target)
      }
      mkdirSync(dirname(target), { recursive: true })
      linkSync(source, target)
    }
  }
}

GameTemplates.run()
