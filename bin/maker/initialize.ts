import { MakerPackage } from '../package-context.ts'
import {
  existsSync,
  lstatSync,
  readFileSync,
  mkdirSync,
  writeFileSync,
  copyFileSync,
} from 'node:fs'
import { execFileSync } from 'node:child_process'
import { InitCommand } from '../../src/cli/InitCommand.ts'
import { GitWorkspaceAdapter } from '../../src/infrastructure/GitWorkspaceAdapter.ts'
import { ProjectScaffolder } from '../../src/workspace/ProjectScaffolder.ts'
import { MakerConfiguration } from '../../src/compiler/MakerConfiguration.ts'
import { dirname, resolve } from 'node:path'
import { z } from 'zod'
import { cloudWorkspace } from '../cloud.ts'
import { makerLibrary } from './library.ts'

/**
 * @need implementation: impl-maker-workspace-commands
 */
export class MakerProject {
  private constructor() {}

  public static target(root = process.cwd()): string {
    return resolve(root)
  }

  public static appId(root = process.cwd()): string {
    const binding = z.object({
      appId: z
        .string()
        .trim()
        .min(1)
        .refine((id) => !id.startsWith('-')),
    })
    return binding.parse(JSON.parse(readFileSync(resolve(root, 'maker.json'), 'utf8'))).appId
  }

  public static bindingId(root = process.cwd()): string {
    const project = resolve(this.target(root), '.maker-mcp/config.json')
    const config = z
      .object({ project_id: z.string() })
      .parse(JSON.parse(readFileSync(project, 'utf8')))
    return config.project_id
  }

  public static boundApp(root = process.cwd()): string {
    const project = resolve(this.target(root), '.maker-mcp/config.json')
    if (!existsSync(resolve(root, 'maker.json')) || !existsSync(project))
      throw new Error(
        existsSync(resolve(root, 'maker.json'))
          ? '在 TS 游戏工作区根目录运行 npm run init 恢复绑定'
          : '在 TS 游戏工作区根目录运行 npm run init -- --app-id ID 绑定项目',
      )
    const appId = this.appId(root)
    const id = this.bindingId(root)
    if (id !== appId)
      throw new Error(
        'Maker 工程与 maker.json 的项目 ID 不一致，当前绑定 ' +
          id +
          '，maker.json 记录 ' +
          appId +
          '。请在游戏根目录核对 maker.json',
      )
    return appId
  }

  // 绑定和二维码确认只补齐缺失的身份与发布字段。
  public static completeProject(root: string, provided: Record<string, unknown>): void {
    const file = resolve(root, '.project/project.json')
    const current = JSON.parse(readFileSync(file, 'utf8'))
    const before = JSON.stringify(current)
    for (const key of ['project_id', 'author'])
      if (provided[key] !== undefined && current[key] === undefined) current[key] = provided[key]
    if (provided.taptap_publish)
      current.taptap_publish = { ...(provided.taptap_publish as object), ...current.taptap_publish }
    if (JSON.stringify(current) !== before)
      writeFileSync(file, JSON.stringify(current, null, 2) + '\n')
  }
  public static initialize(root: string, fetched: boolean): void {
    for (const folder of ['.project', '.maker/schemas', 'built-assets', 'scripts']) {
      const dir = resolve(root, folder)
      if (existsSync(dir) && lstatSync(dir).isSymbolicLink())
        throw new Error('初始化目录不能是链接 ' + dir)
      mkdirSync(dir, { recursive: true })
    }
    for (const name of MakerConfiguration.names) {
      for (const path of [
        '.project/' + name + '.json',
        '.maker/schemas/' + name + '.schema.json',
      ]) {
        const file = resolve(root, path)
        if (!existsSync(file))
          copyFileSync(new URL('templates/game/' + path, MakerPackage.locate()), file)
        else if (lstatSync(file).isSymbolicLink()) throw new Error('配置文件不能是链接 ' + file)
      }
    }
    ProjectScaffolder.updateGuide(
      root,
      readFileSync(new URL('templates/game/AGENTS.md', MakerPackage.locate()), 'utf8').replaceAll(
        '\r\n',
        '\n',
      ),
    )
    if (fetched && existsSync(resolve(root, '.git'))) {
      const git = (...args: string[]) =>
        execFileSync('git', ['-C', root, ...args], { windowsHide: true, encoding: 'utf8' })
      if (
        git('branch', '-r', '--list', 'origin/main').trim() &&
        git('ls-tree', '--name-only', 'origin/main', '--', '.project/project.json').trim()
      )
        this.completeProject(root, JSON.parse(git('show', 'origin/main:.project/project.json')))
    }
    MakerConfiguration.load(root)
  }
}

/**
 * @need implementation: impl-scaffold-complete
 * @need implementation: impl-tsx-ui-json-transpiler
 * @need implementation: impl-maker-workspace-commands
 */
export class MakerInitializer {
  private readonly bind: ReturnType<typeof makerLibrary>['runInit']
  private readonly inContainer: typeof cloudWorkspace
  private readonly install: (root: string) => void
  public constructor(
    bind = makerLibrary().runInit,
    inContainer = cloudWorkspace,
    install = MakerInitializer.installDependencies,
  ) {
    this.install = install
    this.bind = bind
    this.inContainer = inContainer
  }

  /**
   * @need implementation: impl-maker-takeover
   */
  private static installDependencies(root: string): void {
    const args = ['install', '--include=dev', '--no-audit', '--no-fund']
    if (process.platform === 'win32') {
      const npm = resolve(dirname(process.execPath), 'node_modules/npm/bin/npm-cli.js')
      execFileSync(process.execPath, [npm, ...args], {
        cwd: root,
        windowsHide: true,
        stdio: 'inherit',
      })
    } else execFileSync('npm', args, { cwd: root, windowsHide: true, stdio: 'inherit' })
  }

  /**
   * @need implementation: impl-cloud-workflow
   */
  public async run(selection: string[]): Promise<number> {
    const target = MakerProject.target()
    const initialize = async (fetched: boolean): Promise<void> => {
      const manifest = resolve(target, 'package.json')
      const before = existsSync(manifest) ? readFileSync(manifest, 'utf8') : ''
      await new InitCommand(new ProjectScaffolder(), new GitWorkspaceAdapter()).run(true)
      MakerProject.initialize(target, fetched)
      const after = readFileSync(manifest, 'utf8')
      const dependencies = Object.keys({ ...JSON.parse(after).devDependencies })
      if (
        before !== after ||
        !existsSync(resolve(target, 'package-lock.json')) ||
        dependencies.some(
          (name) => !existsSync(resolve(target, 'node_modules', name, 'package.json')),
        )
      )
        this.install(target)
    }
    if (this.inContainer(target)) {
      if (selection.length) {
        console.error('容器使用宿主当前项目，运行 npm run init 补齐工作区文件。')
        return 2
      }
      await initialize(false)
      console.log('已接管当前容器项目。')
      return 0
    }
    const config = resolve('maker.json')
    const bound = existsSync(config)
    const legacyBinding = existsSync(resolve(target, '.maker-mcp/config.json'))
    if (!bound && legacyBinding && selection.length === 0)
      selection = ['--app-id', MakerProject.bindingId(target)]
    if (bound) {
      if (lstatSync(config).isSymbolicLink() || selection.length) return 2
      selection = ['--app-id', MakerProject.appId()]
    }
    const reuse = selection.length === 2 && selection[0] === '--app-id'
    const create =
      selection.length === 3 && selection[0] === '--create' && selection[1] === '--name'
    const value = selection.at(-1)?.trim()
    if ((!create && !reuse) || !value || value.startsWith('-')) {
      console.error('首次使用请指定 --app-id ID 或 --create --name 名称')
      return 2
    }
    const binding = resolve(target, '.maker-mcp')
    if (existsSync(binding) && lstatSync(binding).isSymbolicLink())
      throw new Error('绑定目录不能是链接')
    if (legacyBinding) {
      const id = MakerProject.bindingId()
      if (id !== value) {
        console.error(
          'Maker 工程与 maker.json 的项目 ID 不一致，当前绑定 ' + id + '，maker.json 记录 ' + value,
        )
        return 1
      }
      await initialize(false)
      if (!bound)
        writeFileSync(config, JSON.stringify({ appId: id }, null, 2) + '\n', { flag: 'wx' })
      console.log('已接管 Maker 项目 ' + value)
      return 0
    }
    const request = makerLibrary().parseArgs([
      'init',
      '--target-dir',
      target,
      ...selection,
      '--skip-confirm',
    ])
    const appId = await this.bind(request, { json: true, silent: true })
    if (reuse && appId !== value) throw new Error('Maker 返回了不同项目')
    if (!bound) writeFileSync(config, JSON.stringify({ appId }, null, 2) + '\n', { flag: 'wx' })
    await initialize(true)
    console.log('Maker 已绑定 ' + appId)
    return 0
  }
}
