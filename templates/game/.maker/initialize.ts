import { existsSync, lstatSync, readFileSync, mkdirSync, readdirSync, writeFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { z } from 'zod'
import { makerLibrary } from './library.ts'

// @need implementation: impl-maker-workspace-commands
export class MakerProject {
  private constructor() {}

  public static target(root = process.cwd()): string {
    const target = resolve(root, 'build-artifacts')
    if (existsSync(target) && lstatSync(target).isSymbolicLink())
      throw new Error('build-artifacts 必须是项目内的实际目录')
    return target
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

  public static matches(appId: string, root = process.cwd()): boolean {
    const project = resolve(this.target(root), '.maker-mcp/config.json')
    const config = z
      .object({ project_id: z.string() })
      .parse(JSON.parse(readFileSync(project, 'utf8')))
    return config.project_id === appId
  }

  public static boundApp(root = process.cwd()): string {
    const project = resolve(this.target(root), '.maker-mcp/config.json')
    if (!existsSync(resolve(root, 'maker.json')) || !existsSync(project))
      throw new Error('请先运行 pnpm run maker init 绑定项目')
    const appId = this.appId(root)
    if (!this.matches(appId, root)) throw new Error('Maker 工程与 maker.json 的项目 ID 不一致')
    return appId
  }
}

// @need implementation: impl-scaffold-complete
// @need implementation: impl-tsx-ui-json-transpiler
// @need implementation: impl-maker-workspace-commands
export class MakerInitializer {
  private readonly bind: ReturnType<typeof makerLibrary>['runInit']
  public constructor(bind = makerLibrary().runInit) {
    this.bind = bind
  }

  public async run(selection: string[]): Promise<number> {
    const target = MakerProject.target()
    const config = resolve('maker.json')
    const bound = existsSync(config)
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
    mkdirSync(target, { recursive: true })
    if (
      readdirSync(target, { recursive: true, withFileTypes: true }).some((file) =>
        file.isSymbolicLink(),
      )
    ) {
      console.error('初始化目录存在链接，拒绝越界写入')
      return 2
    }
    if (bound && existsSync(resolve(target, '.maker-mcp/config.json'))) {
      if (!MakerProject.matches(value)) {
        console.error('Maker 工程与 maker.json 的项目 ID 不一致')
        return 1
      }
      console.log('复用已绑定的 build-artifacts')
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
    console.log('Maker 已绑定 build-artifacts')
    return 0
  }
}
