import { existsSync, linkSync, mkdirSync, readFileSync, statSync, writeFileSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { MakerFacts } from '../src/sdk/maker-facts.ts'
import { ProjectScaffolder } from '../src/workspace/ProjectScaffolder.ts'
import { AuthorProject } from '../src/compiler/AuthorProject.ts'
import { StaticResources } from '../src/compiler/StaticResources.ts'

/**
 * @need implementation: impl-ts-game-cases
 */
const common = resolve('.tmp/game-template')
const files = await new ProjectScaffolder().create(MakerFacts.data)
const shared = new Map<string, string>()
for (const [file, content] of files) {
  if (
    (file.startsWith('config/') && file !== 'config/AssetOptions.d.ts') ||
    file.startsWith('.project/') ||
    file === 'tsconfig.json' ||
    // ESLint 配置由各游戏维护，不能共享硬链接。
    file === 'eslint.config.ts' ||
    file.startsWith('src/') ||
    file.startsWith('test/') ||
    file === 'docs/requirements/index.rst' ||
    file.startsWith('docs/requirements/sources/') ||
    file.startsWith('docs/architecture/')
  )
    continue
  const target = join(common, file)
  mkdirSync(dirname(target), { recursive: true })
  if (!existsSync(target) || readFileSync(target, 'utf8') !== content)
    writeFileSync(target, content)
  shared.set(file, target)
}
for (const name of ['merge', 'snake', 'blocks', 'sudoku']) {
  const root = resolve('test/games', name)
  // 可编辑配置逐游戏保存，不能使用共享硬链接。
  mkdirSync(join(root, 'config'), { recursive: true })
  const config = join(root, 'config/assets.ts')
  if (!existsSync(config)) writeFileSync(config, files.get('config/assets.ts')!)
  const configProject = join(root, 'config/tsconfig.json')
  if (!existsSync(configProject)) writeFileSync(configProject, files.get('config/tsconfig.json')!)
  for (const [file, source] of shared) {
    const target = join(root, file)
    const info = statSync(source)
    if (existsSync(target)) {
      if (statSync(target).ino === info.ino) continue
      // Maker 会在云端更新 .gitignore，游戏也可独立维护测试依赖。
      if (['.gitignore', 'package.json', 'package-lock.json'].includes(file)) continue
      throw new Error('案例共享路径已被占用 ' + target)
    }
    mkdirSync(dirname(target), { recursive: true })
    linkSync(source, target)
  }
  for (const directory of ['assets', 'scripts', 'built-assets'])
    mkdirSync(join(root, directory), { recursive: true })
  StaticResources.create(new AuthorProject(join(root, 'tsconfig.json'))).synchronize()
}
