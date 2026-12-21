import { createHash } from 'node:crypto'
import { spawnSync } from 'node:child_process'
import { cpSync, existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { z } from 'zod'

// @need implementation: impl-cli-runtime-workflows
export class MakerRuntime {
  // @need implementation: impl-asset-build
  private static clientSize(manifest: string) {
    const { files } = z
      .object({
        files: z.array(z.object({ size: z.number().optional(), source: z.string().optional() })),
      })
      .parse(JSON.parse(readFileSync(manifest, 'utf8')))
    return files
      .filter((file) => !file.source)
      .reduce((sum, file) => sum + z.number().parse(file.size), 0)
  }

  private static reportSize(project: string, appId: string, runId: string, bytes: number) {
    const file = join(project, '.maker/verification/client-size.json')
    let change = ''
    if (existsSync(file)) {
      const previous = z
        .object({ appId: z.string(), bytes: z.number() })
        .parse(JSON.parse(readFileSync(file, 'utf8')))
      if (previous.appId === appId) {
        const diff = bytes - previous.bytes
        change = '，较上次验收 ' + (diff > 0 ? '+' : '') + String(diff) + ' 字节'
      }
    }
    writeFileSync(file, JSON.stringify({ appId, runId, bytes }, null, 2) + '\n')
    console.log('Maker 客户端项目资源 ' + String(bytes) + ' 字节' + change)
  }

  private static filesUnder(directory: string) {
    if (!existsSync(directory)) return []
    return readdirSync(directory, { recursive: true, withFileTypes: true })
      .filter((entry) => entry.isFile())
      .map((entry) => join(entry.parentPath, entry.name))
      .sort()
  }

  private static fingerprint(files: readonly string[], root: string) {
    const hash = createHash('sha256')
    for (const file of files)
      hash.update(file.slice(root.length)).update('\0').update(readFileSync(file)).update('\0')
    return hash.digest('hex')
  }

  private static jsonLines(output: string): { evidence_directory: string; text: string }[] {
    return output.split('\n').flatMap((line) => {
      try {
        return [JSON.parse(line)]
      } catch {
        return []
      }
    })
  }

  public run([command, ...args]: string[]): number {
    const project = resolve('.')
    const target = resolve(project, 'build-artifacts')
    const binding = z
      .strictObject({ appId: z.string().min(1), cli: z.string().min(1) })
      .parse(JSON.parse(readFileSync(resolve(project, 'maker.json'), 'utf8')))
    let scenario = ''
    let runtime
    let mode = command === 'preview' ? 'both' : 'validate'
    let frame = 60
    let width = null
    let height = null
    const expected = []
    for (let index = 0; index < args.length; index++) {
      if (args[index] === '--scenario') scenario = z.string().min(1).parse(args[++index])
      else if (args[index] === '--runtime')
        runtime = resolve(z.string().min(1).parse(args[++index]))
      else if (args[index] === '--mode' && command === 'preview')
        mode = z.enum(['both', 'validate']).parse(args[++index])
      else if (args[index] === '--screenshot-frame' && command === 'preview')
        frame = z.number().int().positive().parse(Number(args[++index]))
      else if (args[index] === '--width')
        width = z.number().int().min(100).max(4096).parse(Number(args[++index]))
      else if (args[index] === '--height')
        height = z.number().int().min(100).max(4096).parse(Number(args[++index]))
      else if (args[index] === '--expect') expected.push(z.string().min(1).parse(args[++index]))
      else {
        console.error(
          '用法 maker-ts ' +
            command +
            (command === 'preview'
              ? ' [--mode both|validate] [--screenshot-frame 帧] [--width 宽] [--height 高]'
              : ' [--expect 运行时断言标记]'),
        )
        return 2
      }
    }
    const sourceRoot = resolve(project, 'src')
    const sourceFiles = MakerRuntime.filesUnder(sourceRoot).filter(
      (file) => file.endsWith('.ts') || file.endsWith('.tsx'),
    )
    const assetFiles = MakerRuntime.filesUnder(resolve(project, 'assets'))
    const config = resolve(project, 'config/assets.ts')
    const sourceHash = MakerRuntime.fingerprint(
      [...sourceFiles, ...assetFiles, ...(existsSync(config) ? [config] : [])],
      project,
    )
    const artifactFiles = MakerRuntime.filesUnder(resolve(target, 'scripts')).concat(
      MakerRuntime.filesUnder(resolve(target, 'assets')),
    )
    const artifactHash = MakerRuntime.fingerprint(artifactFiles, target)
    const startedAt = new Date().toISOString()
    const commandArgs = [
      'preview',
      'validate',
      '--target-dir',
      target,
      '--entry',
      'main.lua',
      '--mode',
      mode,
      '--validate-frames',
      String(mode === 'validate' ? 60 : frame + 80),
      '--nosound',
      '--json',
    ]
    if (runtime) commandArgs.push('--runtime', runtime)
    if (mode !== 'validate') commandArgs.push('--screenshot-frame', String(frame))
    if (width !== null) commandArgs.push('--width', String(width))
    if (height !== null) commandArgs.push('--height', String(height))
    const result = spawnSync(process.execPath, [binding.cli, ...commandArgs], {
      cwd: target,
      encoding: 'utf8',
      windowsHide: true,
      stdio: ['ignore', 'pipe', 'pipe'],
      maxBuffer: 16 * 1024 * 1024,
    })
    if (result.error) throw result.error
    process.stderr.write(result.stderr)
    const summary = MakerRuntime.jsonLines(result.stdout + '\n' + result.stderr).findLast(
      (record) => record.evidence_directory,
    )
    if (!summary) {
      console.error(result.stdout)
      console.error('Maker 未返回运行证据目录')
      return 1
    }
    const evidence = resolve(summary.evidence_directory)
    const outcome = JSON.parse(readFileSync(join(evidence, 'result.json'), 'utf8'))
    const runId = z.uuid().parse(outcome.run_id)
    const destination = resolve(project, '.maker/verification', runId)
    mkdirSync(dirname(destination), { recursive: true })
    cpSync(evidence, destination, { recursive: true })
    if (!outcome.ok && !outcome.report) {
      console.error(outcome.error)
      console.error('Maker 运行验收失败。证据位于 ' + destination)
      return 1
    }
    const screenshots = MakerRuntime.filesUnder(evidence)
      .filter((file) => file.endsWith('.png'))
      .map((file) => file.slice(evidence.length + 1))
    const invocation = JSON.parse(readFileSync(join(evidence, 'invocation.json'), 'utf8'))
    const runtimeVersion = JSON.parse(
      readFileSync(join(dirname(invocation.executable), 'build.json'), 'utf8'),
    ).version
    const log = readFileSync(join(evidence, 'runtime.log'), 'utf8')
    const clientBytes = MakerRuntime.clientSize(outcome.preparation.manifest_path)
    const messages = new Set(MakerRuntime.jsonLines(log).map((entry) => entry.text))
    const missing = expected.filter((marker) => !messages.has('[lua] INFO: ' + marker))
    writeFileSync(
      join(destination, 'maker-evidence.json'),
      JSON.stringify(
        {
          appId: binding.appId,
          command,
          mode,
          startedAt,
          sourceHash,
          artifactHash,
          clientBytes,
          runtimeVersion,
          platform: process.platform,
          scenario,
          entry: 'scripts/main.lua',
          pages: artifactFiles
            .filter((file) => file.endsWith('.ui.json'))
            .map((file) => file.slice(target.length + 1)),
          log: 'runtime.log',
          runtimeResult: outcome.report.result,
          expectedMarkers: expected,
          missingMarkers: missing,
          viewport: { width, height },
          screenshotFrame: mode === 'validate' ? null : frame,
          screenshots,
        },
        null,
        2,
      ) + '\n',
    )
    if (
      result.status !== 0 ||
      !outcome.ok ||
      outcome.report.result !== 'PASS' ||
      missing.length > 0 ||
      (mode === 'both' && screenshots.length !== 1)
    ) {
      console.error(JSON.stringify({ phases: outcome.report.phases, missing, screenshots }))
      console.error('Maker 运行验收失败。证据位于 ' + destination)
      return 1
    }
    MakerRuntime.reportSize(project, binding.appId, runId, clientBytes)
    console.log('Maker 运行验收通过。证据位于 ' + destination)
    return 0
  }
}
