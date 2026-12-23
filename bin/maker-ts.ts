#!/usr/bin/env node
/**
 * @need implementation: impl-public-site
 * @need implementation: impl-bun-aot
 * @need implementation: impl-maker-command-selection
 * @need implementation: impl-maker-workspace-commands
 */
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

function validationRequest(args: string[]) {
  return (
    args[0] === 'verify' ||
    (args[0] === 'preview' &&
      (args.includes('--case') ||
        args.includes('--mode=validate') ||
        args.some((a) => a.startsWith('--case=')) ||
        args[args.indexOf('--mode') + 1] === 'validate'))
  )
}
if (!process.versions.bun) {
  if (validationRequest(process.argv.slice(2))) environment.useMemoryCache()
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
    MakerProject.boundApp(directory)
    const target = MakerProject.target(directory)
    const { results } = await makerLibrary().generateResourceMeta(
      { target_dir: target, paths: ['assets', 'scripts'] },
      new AbortController().signal,
    )
    const changed = results.filter(
      (row) => row.status === 'generated' || row.status === 'repaired',
    ).length
    if (changed) console.log('已补齐或修复 ' + changed + ' 个产物元数据文件。')
  }
  return code
}

const runtimeOptions =
  '[--runtime 文件] [--scenario 名称] [--expect 标记] [--width 宽] [--height 高]'
const validationOptions = ' [--case 测试名] [--frames 帧数] [--json]'
const usage = new Map([
  ['init', '[--app-id ID | --create --name 名称]'],
  ['check', '[--project 目录] [--game-entry 相对路径] [--json]'],
  ['typecheck', ''],
  ['build', '[--reinit]'],
  ['dev', ''],
  ['verify', runtimeOptions + validationOptions],
  [
    'preview',
    runtimeOptions +
      ' [--mode both|validate] [--screenshot-frame 帧] [--network]' +
      validationOptions,
  ],
  ['sync-sdk', ''],
  ['architecture', ''],
  ['maker', '<命令> [参数]'],
])

async function main(args: string[]) {
  const [name] = args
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
      await MakerProject.initialize(process.cwd(), false)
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
    await new DevelopmentWatch(process.cwd(), { run }).run()
    return 0
  }
  if (validationRequest(args)) {
    const { validate } = await import('./validation.ts')
    return validate(args)
  }
  if (name === 'preview') {
    const stack = new RuntimeStack(MakerProject.target())
    const code = await run(['build'], process.cwd(), stack)
    if (code !== 0) return code
    return new MakerRuntime().run(args, stack)
  }
  if (name === 'build' && args.length === 2 && args[1] === '--reinit') {
    const code = await new MakerInitializer().run([])
    if (code !== 0) return code
    return run(['build'])
  }
  if (
    name === 'check' &&
    existsSync('.maker/types') &&
    !args.some(
      (arg) =>
        arg === '--project' ||
        arg.startsWith('--project=') ||
        arg === '--game-entry' ||
        arg.startsWith('--game-entry='),
    )
  )
    return run([...args, '--game-entry', 'src/main.ts'])
  return run(args)
}

try {
  process.exitCode = await main(process.argv.slice(2))
} catch (error) {
  const message = makerText(error instanceof Error ? error.message : String(error))
  if (validationRequest(process.argv.slice(2)) && process.argv.includes('--json'))
    console.log(JSON.stringify({ ok: false, errors: [message] }))
  console.error(message)
  process.exitCode = 1
}
