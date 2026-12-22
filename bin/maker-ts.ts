#!/usr/bin/env node
// @need implementation: impl-public-site
// @need implementation: impl-bun-aot
// @need implementation: impl-maker-command-selection
// @need implementation: impl-maker-workspace-commands
import { existsSync } from 'node:fs'
import { MakerInitializer, MakerProject } from '../templates/game/.maker/initialize.ts'
import { MakerRuntime } from '../templates/game/.maker/runtime.ts'
import { DevelopmentWatch } from '../templates/game/.maker/dev.ts'
import { MakerCommand } from '../templates/game/.maker/maker.ts'

if (!process.versions.bun) (await import('tsx/esm/api')).register()
async function run(args: string[], directory = process.cwd()) {
  const { Main } = await import('../src/bootstrap/main.ts')
  return Main.run(args, directory)
}

const runtimeOptions =
  '[--runtime 文件] [--scenario 名称] [--expect 标记] [--width 宽] [--height 高]'
const usage = new Map([
  ['init', '[--app-id ID | --create --name 名称]'],
  ['check', '[--project 目录] [--game-entry 相对路径] [--json]'],
  ['typecheck', ''],
  ['build', '[--reinit]'],
  ['dev', ''],
  ['verify', runtimeOptions],
  ['preview', runtimeOptions + ' [--mode both|validate] [--screenshot-frame 帧]'],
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
  if (name === 'verify' || name === 'preview') {
    const code = await run(['build'])
    if (code !== 0) return code
    return new MakerRuntime().run(args)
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
  console.error(error instanceof Error ? error.message : String(error))
  process.exitCode = 1
}
