#!/usr/bin/env node
/**
 * @need implementation: impl-public-site
 * @need implementation: impl-bun-aot
 * @need implementation: impl-maker-command-selection
 * @need implementation: impl-maker-workspace-commands
 * @need implementation: impl-cli-error-stack
 */
import { cloudWorkspace, previewArguments } from './cloud.ts'
import project from '../package.json' with { type: 'json' }
import { existsSync, readFileSync } from 'node:fs'
import type { SourceMapReceiver } from '../src/cli/BuildCommand.ts'
import { MakerOutput } from './maker/output.ts'
import { makerLibrary } from './maker/library.ts'
import { resolve } from 'node:path'

const argv = process.argv.slice(2)
if (!process.versions.bun && argv.length && argv[0] !== '--version') {
  /**
   * @need implementation: impl-tool-cache
   */
  const { MakerEnvironment } = await import('#maker-environment')
  MakerEnvironment.configureCache()
  ;(await import('tsx/esm/api')).register()
}
async function run(args: string[], directory = process.cwd(), receive?: SourceMapReceiver) {
  const { Option } = await import('static-oop-for-aot')
  const { Main } = await import('../src/bootstrap/main.ts')
  const code = await Main.run(args, directory, Option.fromUndefined(receive))
  /**
   * 绑定前平台尚未分配作者与项目身份，离线编译不生成虚构 UUID。
   * @need implementation: impl-maker-workspace-commands
   */
  if (code === 0 && args[0] === 'build' && existsSync(resolve(directory, 'maker.json'))) {
    const target = resolve(directory)
    const { results } = await makerLibrary().generateResourceMeta(
      {
        target_dir: target,
        paths: ['built-assets', 'scripts'].filter((p) => existsSync(resolve(target, p))),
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

/**
 * @need implementation: impl-cloud-workflow
 */
async function buildWorkspace() {
  const status = await run(['build'])
  if (status !== 0) return status
  if (cloudWorkspace(process.cwd())) {
    const config = JSON.parse(readFileSync('.project/project.json', 'utf8'))
    const argumentsForBuild = await previewArguments(config)
    await makerLibrary().buildPreview(process.cwd(), {
      scriptsPath: argumentsForBuild.scriptsPath,
      ...(argumentsForBuild.entry && { entry: argumentsForBuild.entry }),
      ...(argumentsForBuild.entry_client && { entryClient: argumentsForBuild.entry_client }),
      ...(argumentsForBuild.entry_server && { entryServer: argumentsForBuild.entry_server }),
    })
    console.log('云端预览已构建 ' + JSON.stringify(argumentsForBuild))
  }
  return status
}
const common =
  '[--scenario 名称] [--expect 标记] [--width 宽] [--height 高] [--frames 帧数] [--json]'
const memory = '[--runtime 同目录含Autoload和Res的运行时文件] [--case 测试名] ' + common
const usage = new Map([
  ['init', '[--app-id ID | --create --name 名称]  新建或接管已有项目，复用当前绑定'],
  [
    'check',
    '[--project 目录] [--game-entry 相对路径] [--stages eslint,prettier|all|none] [--chunk-size 数量] [--json]',
  ],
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
  ['architecture', ''],
  ['maker', '<命令> [参数]'],
])

if (existsSync('workspaces/maker-empty-sdk/.emmylua')) usage.set('sync-sdk', '')

async function maker(args: string[]) {
  const { MakerCommand } = await import('./maker/maker.ts')
  return new MakerCommand({ run }).run(args)
}

async function main(args: string[]) {
  const [name] = args
  if (name === '--version' && args.length === 1) {
    console.log(project.version)
    return 0
  }
  if (name === 'maker') return maker(args.slice(1))
  if (
    !name ||
    name === 'help' ||
    name === '-h' ||
    name === '--help' ||
    args.includes('--help') ||
    args.includes('-h')
  ) {
    const topic = name === 'help' ? args[1] : name?.startsWith('-') ? undefined : name
    if (topic === 'maker') return maker(['help', ...args.slice(2)])
    if (topic && !usage.has(topic)) return 2
    if (cloudWorkspace(process.cwd())) {
      usage.set('init', '（接管当前容器项目，复用宿主绑定）')
      usage.set('build', '[--reinit]  编译成功后自动更新在线预览')
      usage.set('maker', '<命令> [参数]  用 npm run maker -- --help 查看可用命令')
    }
    if (!topic) console.log('maker-ts --version')
    for (const [command, options] of usage)
      if (!topic || command === topic) console.log(('maker-ts ' + command + ' ' + options).trim())
    return 0
  }
  if (!usage.has(name)) {
    console.error('未知命令 ' + name + '，运行 maker-ts --help 查看可用命令')
    return 2
  }
  if (name === 'init') {
    const root = process.cwd()
    const { ProjectScaffolder } = await import('../src/workspace/ProjectScaffolder.ts')
    const workspace = ProjectScaffolder.isWorkspace(root) || ProjectScaffolder.isOriginal(root)
    const bound = existsSync('maker.json') || existsSync('.maker-mcp/config.json')
    if (cloudWorkspace(root) || bound || (workspace && args.length > 1)) {
      const { MakerInitializer } = await import('./maker/initialize.ts')
      return new MakerInitializer().run(args.slice(1))
    }
  }
  if (name === 'dev') {
    if (args.length !== 1) {
      console.error('用法 maker-ts dev')
      return 2
    }
    const { DevelopmentWatch } = await import('./maker/dev.ts')
    await new DevelopmentWatch(process.cwd(), { run: buildWorkspace }).run()
    return 0
  }
  if (name === 'verify' || name === 'preview') {
    const { runtimeOptions } = await import('./runtime-options.ts')
    let config: import('./runtime-options.ts').RuntimeOptions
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
    const { MakerRuntime } = await import('./maker/runtime.ts')
    const { RuntimeStack } = await import('./maker/stack.ts')
    const stack = new RuntimeStack(resolve('.'))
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
    const { MakerInitializer } = await import('./maker/initialize.ts')
    const code = await new MakerInitializer().run([])
    if (code !== 0) return code
    return buildWorkspace()
  }
  return run(args)
}

function failure(error: unknown, code: number) {
  const message = MakerOutput.errorText(error)
  if (
    (argv[0] === 'preview' || argv[0] === 'verify' || argv[0] === 'check') &&
    argv.includes('--json')
  )
    console.log(JSON.stringify({ ok: false, errors: [message] }))
  console.error(message)
  return code
}
try {
  process.exitCode = await main(argv)
} catch (error) {
  process.exitCode = failure(error, 1)
}
