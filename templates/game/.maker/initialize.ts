import { environment } from './environment.ts'
import { spawnSync } from 'node:child_process'
import {
  existsSync,
  lstatSync,
  readdirSync,
  mkdirSync,
  readFileSync,
  writeFileSync,
  rmSync,
} from 'node:fs'
import { isAbsolute, resolve } from 'node:path'
import { z } from 'zod'

// @need implementation: impl-scaffold-complete
// Maker 0.0.47 的 init 强制安装开发套件，--skip-mcp-install 只控制 IDE 注册。
class MakerAgentFiles {
  private readonly guides = new Map<string, Buffer>()
  private readonly existing = new Set<string>()
  private readonly clients = ['.agents', '.claude', '.codex', '.cursor', '.gemini']

  private readonly target: string
  public constructor(target: string) {
    this.target = target
    for (const name of ['AGENTS.md', 'CLAUDE.md']) {
      const file = resolve(target, name)
      if (existsSync(file)) this.guides.set(file, readFileSync(file))
    }
    for (const client of this.clients) {
      const dir = resolve(target, client, 'skills')
      if (existsSync(dir))
        for (const name of readdirSync(dir)) this.existing.add(resolve(dir, name))
    }
  }

  public reconcile(data: unknown): void {
    const { installedEntries } = z.object({ installedEntries: z.array(z.string()) }).parse(data)
    for (const name of ['AGENTS.md', 'CLAUDE.md']) {
      if (!installedEntries.includes(name)) continue
      const file = resolve(this.target, name)
      const previous = this.guides.get(file)
      if (previous) writeFileSync(file, previous)
      // CLAUDE.md 是官方 dev-kit 的就绪标记，转到唯一的 TS 游戏工作区指南。
      else if (name === 'CLAUDE.md') writeFileSync(file, '@../AGENTS.md\n')
      else rmSync(file)
    }
    const source = resolve(this.target, '.installer/skills')
    if (!existsSync(source)) return
    for (const client of this.clients) {
      const dir = resolve(this.target, client, 'skills')
      if (!existsSync(dir)) continue
      for (const name of readdirSync(dir)) {
        const skill = resolve(dir, name)
        if (!this.existing.has(skill) && existsSync(resolve(source, name, 'SKILL.md')))
          rmSync(skill, { recursive: true })
      }
    }
  }
}

// @need implementation: impl-tsx-ui-json-transpiler
export class MakerInitializer {
  public run([entry, ...selection]: string[]): number {
    const target = resolve('build-artifacts')
    const config = resolve('maker.json')
    const identity = z.strictObject({
      appId: z
        .string()
        .trim()
        .min(1)
        .refine((id) => !id.startsWith('-')),
      cli: z
        .string()
        .refine(isAbsolute)
        .refine((path) => path.endsWith('.js')),
    })
    const bound = existsSync(config)
    if (bound) {
      if (lstatSync(config).isSymbolicLink()) return 2
      const binding = identity.parse(JSON.parse(readFileSync(config, 'utf8')))
      if (selection.length > 0) return 2
      if (entry === undefined) entry = binding.cli
      selection = ['--app-id', binding.appId]
    }
    if (!entry || !isAbsolute(entry) || !entry.endsWith('.js')) {
      console.error('maker-init <官方 maker.js 绝对路径> [--app-id ID | --create --name 名称]')
      return 2
    }
    if (
      !(
        selection.length === 2 &&
        selection[0] === '--app-id' &&
        selection[1]!.trim() &&
        !selection[1]!.startsWith('-')
      ) &&
      !(
        selection.length === 3 &&
        selection[0] === '--create' &&
        selection[1] === '--name' &&
        selection[2]!.trim() &&
        !selection[2]!.startsWith('-')
      )
    ) {
      console.error('首次使用请指定 --app-id ID 或 --create --name 名称')
      return 2
    }
    if (existsSync(target)) {
      if (lstatSync(target).isSymbolicLink()) return 2
      const project = resolve(target, '.maker-mcp/config.json')
      if (
        bound &&
        existsSync(project) &&
        existsSync(resolve(target, 'urhox-libs')) &&
        existsSync(resolve(target, '.maker/ai-dev-kit-version.json'))
      ) {
        const { project_id } = z
          .object({ project_id: z.string() })
          .parse(JSON.parse(readFileSync(project, 'utf8')))
        if (project_id !== selection[1]) {
          console.error('Maker 工程与 maker.json 的项目 ID 不一致')
          return 1
        }
        console.log('复用已绑定的 build-artifacts')
        return 0
      }
      if (
        readdirSync(target, { recursive: true, withFileTypes: true }).some((file) =>
          file.isSymbolicLink(),
        )
      ) {
        console.error('初始化目录存在链接，拒绝越界写入')
        return 2
      }
    }
    mkdirSync(target, { recursive: true })
    const agents = new MakerAgentFiles(target)
    const result = spawnSync(
      process.execPath,
      [
        entry,
        'init',
        '--target-dir',
        target,
        ...selection,
        '--skip-confirm',
        '--skip-mcp-install',
        '--no-open',
        '--json',
      ],
      {
        cwd: target,
        env: environment.makerInit(),
        windowsHide: true,
        encoding: 'utf8',
        stdio: ['ignore', 'pipe', 'pipe'],
      },
    )
    if (result.error) throw result.error
    const event = z.object({ step: z.string(), data: z.unknown().optional() })
    const app = z.object({ app_id: z.string().min(1) })
    let appId
    for (const line of result.stdout.split('\n').filter(Boolean)) {
      const { step, data } = event.parse(JSON.parse(line))
      if (step === 'dev_kit') agents.reconcile(data)
      if (step === 'app') {
        const { app_id } = app.parse(data)
        if (selection[0] === '--app-id' && selection[1] !== app_id) {
          console.error('Maker 返回了不同项目')
          return 1
        }
        appId = app_id
      }
      if (step === 'dev_kit_warning') console.error('Maker 开发套件安装出现警告')
      if (step === 'done' && result.status === 0 && appId) {
        if (!existsSync(config))
          writeFileSync(config, JSON.stringify({ appId, cli: entry }, null, 2) + '\n', {
            flag: 'wx',
          })
        console.log('Maker 已绑定 build-artifacts')
        return 0
      }
    }
    console.error('Maker 初始化失败，请检查官方 CLI 登录状态和项目权限')
    return 1
  }
}
