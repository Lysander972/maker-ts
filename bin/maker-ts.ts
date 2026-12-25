#!/usr/bin/env node
/**
 * @need implementation: impl-public-site
 * @need implementation: impl-bun-aot
 * @need implementation: impl-maker-command-selection
 * @need implementation: impl-maker-workspace-commands
 */
import project from '../package.json' with { type: 'json' }
import { cloudWorkspace, refreshPreview } from './cloud.ts'
import { runtimeOptions, type RuntimeOptions } from './runtime-options.ts'
import { existsSync } from 'node:fs'
import { MakerInitializer, MakerProject } from '../templates/game/.maker/initialize.ts'
import { MakerRuntime } from '../templates/game/.maker/runtime.ts'
import { RuntimeStack } from '../templates/game/.maker/stack.ts'
import { Option } from 'effect'
import type { SourceMapReceiver } from '../src/cli/BuildCommand.ts'
import { DevelopmentWatch } from '../templates/game/.maker/dev.ts'
import { MakerCommand } from '../templates/game/.maker/maker.ts'
import { makerText } from '../templates/game/.maker/output.ts'
import { makerLibrary } from '../templates/game/.maker/library.ts'
import { resolve } from 'node:path'

import { environment } from '../templates/game/.maker/environment.ts'

const argv = process.argv.slice(2)
const help = argv.includes('--help') || argv.includes('-h') || argv[0] === 'help'
if (!process.versions.bun && !help && argv.length && argv[0] !== '--version') {
  if (argv[0] === 'verify' || argv[0] === 'preview') environment.useMemoryCache()
  ;(await import('tsx/esm/api')).register()
}
async function run(args: string[], directory = process.cwd(), receive?: SourceMapReceiver) {
  const { Main } = await import('../src/bootstrap/main.ts')
  const code = await Main.run(args, directory, Option.fromUndefinedOr(receive))
  /**
   * 绑定前平台尚未分配作者与项目身份，离线编译不生成虚构 UUID。
   * @need implementation: impl-maker-workspace-commands
   */
  if (code === 0 && args[0] === 'build' && existsSync(resolve(directory, 'maker.json'))) {
    const target = MakerProject.target(directory)
    const { results } = await makerLibrary().generateResourceMeta(
      {
        target_dir: target,
        paths: ['build-artifacts/assets', 'build-artifacts/scripts'].filter((p) =>
          existsSync(resolve(target, p)),
        ),
      },
      new AbortController().signal,
    )
    const changed = results.filter(
      (row) => row.status === 'generated' || row.status === 'repaired',
    ).length
    if (changed) console.log('已补齐或修复 ' + changed + ' 个产物元数据文件。')
  }
  return code
}

async function buildWorkspace() {
  const status = await run(['build'])
  if (status === 0 && cloudWorkspace(process.cwd())) await refreshPreview(process.cwd())
  return status
}
const common =
  '[--scenario 名称] [--expect 标记] [--width 宽] [--height 高] [--frames 帧数] [--json]'
const memory = '[--runtime 同目录含Autoload和Res的运行时文件] [--case 测试名] ' + common
const usage = new Map([
  ['init', '[--app-id ID | --create --name 名称]'],
  ['check', '[--project 目录] [--game-entry 相对路径] [--json]'],
  ['typecheck', ''],
  ['build', '[--reinit]'],
  ['dev', ''],
  ['verify', memory.replace('[--case 测试名]', '[--built | --case 测试名]')],
  [
    'preview',
    '[--mode both] [--runtime 原生可执行文件] [--case 测试名] [--screenshot-frame 帧] [--network] ' +
      common +
      '\nmaker-ts preview --mode validate ' +
      memory,
  ],
  ['sync-sdk', ''],
  ['architecture', ''],
  ['maker', '<命令> [参数]'],
])

async function main(args: string[]) {
  const [name] = args
  if (name === '--version' && args.length === 1) {
    console.log(project.version)
    return 0
  }
  if (name === 'maker') return new MakerCommand({ run }).run(args.slice(1))
  if (
    !name ||
    name === 'help' ||
    name === '-h' ||
    name === '--help' ||
    args.includes('--help') ||
    args.includes('-h')
  ) {
    const topic = name === 'help' ? args[1] : name?.startsWith('-') ? undefined : name
    if (topic === 'maker') return new MakerCommand({ run }).run(['help', ...args.slice(2)])
    if (topic && !usage.has(topic)) return 2
    if (!topic) console.log('maker-ts --version')
    for (const [command, options] of usage)
      if (!topic || command === topic) console.log(('maker-ts ' + command + ' ' + options).trim())
    return 0
  }
  if (!usage.has(name)) {
    console.error('未知命令 ' + name + '，运行 maker-ts --help 查看可用命令')
    return 2
  }
  if (name === 'init' && existsSync('.maker/types')) {
    if (args.length === 1 && !existsSync('maker.json')) {
      MakerProject.initialize(process.cwd(), false)
      console.log('TS 游戏工作区已初始化')
      return 0
    }
    return new MakerInitializer().run(args.slice(1))
  }
  if (name === 'dev') {
    if (args.length !== 1) {
      console.error('用法 maker-ts dev')
      return 2
    }
    await new DevelopmentWatch(process.cwd(), { run: buildWorkspace }).run()
    return 0
  }
  if (name === 'verify' || name === 'preview') {
    let config: RuntimeOptions
    try {
      config = runtimeOptions(name, args.slice(1))
    } catch (error) {
      return failure(error, 2)
    }
    if (config.mode === 'validate') {
      const { validate, resourceDirectory } = await import('./validation.ts')
      if (config.runtime) {
        try {
          config.runtime = resourceDirectory(config.runtime)
        } catch (error) {
          return failure(error, 2)
        }
      }
      return validate(config)
    }
    if (config.name) {
      const { previewCase } = await import('./preview-case.ts')
      return previewCase(config)
    }
    const stack = new RuntimeStack(resolve('build-artifacts'))
    const output = console.log
    try {
      if (config.json) console.log = console.error
      const code = await run(['build'], process.cwd(), stack)
      if (code !== 0) {
        if (config.json)
          output(JSON.stringify({ ok: false, errors: ['项目构建失败，详见标准错误输出'] }))
        return code
      }
    } finally {
      console.log = output
    }
    return new MakerRuntime().run(config, stack)
  }
  if (name === 'build' && args.length === 1) return buildWorkspace()
  if (name === 'build' && args.length === 2 && args[1] === '--reinit') {
    const code = await new MakerInitializer().run([])
    if (code !== 0) return code
    return buildWorkspace()
  }
  return run(args)
}

function failure(error: unknown, code: number) {
  const message = makerText(error instanceof Error ? error.message : String(error))
  if ((argv[0] === 'preview' || argv[0] === 'verify') && argv.includes('--json'))
    console.log(JSON.stringify({ ok: false, errors: [message] }))
  console.error(message)
  return code
}
try {
  process.exitCode = await main(argv)
} catch (error) {
  process.exitCode = failure(error, 1)
}
