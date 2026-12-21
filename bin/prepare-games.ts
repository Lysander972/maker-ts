import {
  existsSync,
  linkSync,
  mkdirSync,
  readFileSync,
  statSync,
  symlinkSync,
  writeFileSync,
} from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { MakerFacts } from '../src/sdk/maker-facts.ts'
import { ProjectScaffolder } from '../src/workspace/ProjectScaffolder.ts'
import { AuthorProject } from '../src/compiler/AuthorProject.ts'
import { StaticResources } from '../src/compiler/StaticResources.ts'

// @need implementation: impl-ts-game-cases
const common = resolve('.tmp/game-template')
const files = await new ProjectScaffolder().create(MakerFacts.data)
const roots = new Map<string, string>()
for (const [file, content] of files) {
  if (
    file.startsWith('config/') ||
    file.startsWith('.maker/types/') ||
    file === 'tsconfig.json' ||
    file.startsWith('src/') ||
    file.startsWith('test/') ||
    file.startsWith('requirements/')
  )
    continue
  if (file.startsWith('.maker/vendor/')) {
    const vendor = resolve(common, '.maker/vendor')
    if (!existsSync(vendor))
      symlinkSync(resolve('templates/game/.maker/vendor'), vendor, 'junction')
    roots.set('.maker/vendor', vendor)
    continue
  }
  const target = join(common, file)
  mkdirSync(dirname(target), { recursive: true })
  if (!existsSync(target) || readFileSync(target, 'utf8') !== content)
    writeFileSync(target, content)
  const root = file
    .split('/')
    .slice(0, file.startsWith('.maker/') ? 2 : 1)
    .join('/')
  roots.set(root, join(common, root))
}
for (const name of ['merge', 'snake', 'blocks', 'sudoku']) {
  const root = resolve('test/games', name)
  // 可编辑配置逐游戏保存，不能使用共享硬链接。
  mkdirSync(join(root, 'config'), { recursive: true })
  const config = join(root, 'config/assets.ts')
  if (!existsSync(config)) writeFileSync(config, files.get('config/assets.ts')!)
  const configProject = join(root, 'config/tsconfig.json')
  if (!existsSync(configProject)) writeFileSync(configProject, files.get('config/tsconfig.json')!)
  for (const [file, source] of roots) {
    const target = join(root, file)
    const info = statSync(source)
    if (existsSync(target)) {
      if (statSync(target).ino === info.ino) continue
      throw new Error('案例共享路径已被占用 ' + target)
    }
    if (info.isDirectory()) symlinkSync(source, target, 'junction')
    else linkSync(source, target)
  }
  for (const directory of ['assets', 'build-artifacts'])
    mkdirSync(join(root, directory), { recursive: true })
  new StaticResources(new AuthorProject(join(root, 'tsconfig.json'))).synchronize()
}
