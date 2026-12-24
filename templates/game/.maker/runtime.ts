import { createHash } from 'node:crypto'
import { makerLibrary, type ValidationOptions } from './library.ts'
import type { RuntimeStack } from './stack.ts'
import { makerText } from './output.ts'
import { statSync, existsSync, readFileSync, readdirSync, writeFileSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { z } from 'zod'
import { MakerProject } from './initialize.ts'

/**
 * @need implementation: impl-cli-runtime-workflows
 */
export class MakerRuntime {
  /**
   * @need implementation: impl-maker-workspace-commands
   * @need implementation: impl-case-run
   */
  public static async prepare(
    lib: ReturnType<typeof makerLibrary>,
    project: string,
    target: { web: boolean; validation?: boolean },
    signal?: AbortSignal,
  ): Promise<string> {
    if (!target.web) {
      if (lib.previewInstallation(project).executable) return ''
    } else {
      const web = lib.webRuntimeInstallation()
      if (web.directory && (!target.validation || lib.validationResources(project, web.directory)))
        return ''
    }
    const engine = target.web ? 'web' : 'desktop'
    const installed = await lib.executePreviewOperation(
      'install',
      { target_dir: project, target: engine },
      signal,
    )
    if (!installed.ok) throw new Error(installed.error || 'Maker Runtime 安装失败')
    return '警告：本次运行前已自动执行 maker-ts maker runtime install --target ' + engine
  }
  /**
   * @need implementation: impl-asset-build
   */
  private static localSize(files: readonly string[]): number {
    return files
      .filter((file) => !file.endsWith('.map') && !file.endsWith('.meta'))
      .reduce((bytes, file) => bytes + statSync(file).size, 0)
  }

  private static reportSize(project: string, appId: string, runId: string, bytes: number) {
    const file = join(project, '.maker/verification/local-size.json')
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
    console.log('本地脚本和资源 ' + String(bytes) + ' 字节' + change)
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

  private static jsonLines(output: string): { text: string }[] {
    return output.split('\n').flatMap((line) => {
      try {
        return [JSON.parse(line)]
      } catch {
        return []
      }
    })
  }

  public static sourceHash(project: string, tests: readonly string[] = []) {
    const sources = MakerRuntime.filesUnder(resolve(project, 'src')).filter(
      (file) => file.endsWith('.ts') || file.endsWith('.tsx'),
    )
    const config = MakerRuntime.filesUnder(resolve(project, 'config')).filter(
      (file) => file.endsWith('.ts') && !file.endsWith('.d.ts'),
    )
    return MakerRuntime.fingerprint(
      [
        ...sources,
        ...tests,
        ...MakerRuntime.filesUnder(resolve(project, 'assets')),
        ...config,
        ...MakerRuntime.filesUnder(resolve(project, '.project')),
      ],
      project,
    )
  }
  public async run([command, ...args]: string[], stack: RuntimeStack): Promise<number> {
    const project = resolve('.')
    const target = MakerProject.target()
    const appId = existsSync('maker.json') ? MakerProject.appId() : 'local'
    let scenario = ''
    let runtime
    let mode = command === 'preview' ? 'both' : 'validate'
    let network = false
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
      else if (args[index] === '--network' && command === 'preview') network = true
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
    const sourceHash = MakerRuntime.sourceHash(project)
    const artifactFiles = MakerRuntime.filesUnder(
      resolve(target, 'build-artifacts/scripts'),
    ).concat(MakerRuntime.filesUnder(resolve(target, 'build-artifacts/assets')))
    const artifactHash = MakerRuntime.fingerprint(
      artifactFiles
        .concat(MakerRuntime.filesUnder(resolve(target, '.project')))
        .filter((file) => !file.endsWith('.meta')),
      target,
    )
    const description = JSON.parse(readFileSync(resolve(target, '.project/project.json'), 'utf8'))
    const entry = description['entry@client'] || description.entry
    const startedAt = new Date().toISOString()
    const options: ValidationOptions = {
      entry,
      mode,
      validate_frames: String(mode === 'validate' ? 60 : frame + 80),
      nosound: true,
    }
    if (network) options.network = true
    if (mode === 'both') options.screenshot_frame = String(frame)
    if (width !== null) options.width = String(width)
    if (height !== null) options.height = String(height)
    const controller = new AbortController()
    const cancel = () => controller.abort()
    process.once('SIGINT', cancel)
    process.once('SIGTERM', cancel)
    let outcome
    let warning = ''
    try {
      const lib = makerLibrary()
      if (!runtime && process.platform === 'linux') {
        runtime = lib.previewInstallation(target).executable
        if (!runtime)
          throw new Error('Linux 图形预览需要可执行文件 ' + join(target, '.cli/UrhoXRuntime'))
      }
      if (runtime) options.runtime = runtime
      else warning = await MakerRuntime.prepare(lib, target, { web: false }, controller.signal)
      outcome = await lib.runSkillValidation(target, options, controller.signal)
    } catch (error) {
      console.error(stack.map(makerText(error instanceof Error ? error.message : String(error))))
      return 1
    } finally {
      if (warning) console.warn(warning)
      process.removeListener('SIGINT', cancel)
      process.removeListener('SIGTERM', cancel)
    }
    const runId = z.uuid().parse(outcome.run_id)
    const destination = resolve(outcome.evidence_directory)
    const log = readFileSync(join(destination, 'runtime.log'), 'utf8')
    const entries = MakerRuntime.jsonLines(log)
    const mapped = entries.map((item) => stack.map(item.text))
    const locations = mapped.filter((line, i) => line !== entries[i]!.text)
    writeFileSync(join(destination, 'typescript.log'), mapped.join('\n') + '\n')
    if (locations.length) console.error(locations.join('\n'))
    if (!outcome.report) {
      console.error(stack.map(makerText(outcome.error)))
      console.error('Maker 运行验收失败。证据位于 ' + destination)
      return 1
    }
    const screenshots = MakerRuntime.filesUnder(destination)
      .filter((file) => file.endsWith('.png'))
      .map((file) => file.slice(destination.length + 1))
    const invocation = JSON.parse(readFileSync(join(destination, 'invocation.json'), 'utf8'))
    const localBytes = MakerRuntime.localSize(artifactFiles)
    const messages = new Set(entries.map((entry) => entry.text))
    const missing = expected.filter((marker) => !messages.has('[lua] INFO: ' + marker))
    writeFileSync(
      join(destination, 'maker-evidence.json'),
      JSON.stringify(
        {
          appId,
          command,
          mode,
          startedAt,
          sourceHash,
          artifactHash,
          runtimeVersion: invocation.runtime_version,
          platform: process.platform,
          scenario,
          entry,
          pages: artifactFiles
            .filter((file) => file.endsWith('.ui.json'))
            .map((file) => file.slice(target.length + 1)),
          log: 'runtime.log',
          sourceLog: 'typescript.log',
          locations,
          localBytes,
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
      !outcome.ok ||
      outcome.report.result !== 'PASS' ||
      missing.length > 0 ||
      (mode === 'both' && screenshots.length !== 1)
    ) {
      console.error(
        stack.map(
          makerText({ phases: outcome.report.phases, error: outcome.error, missing, screenshots }),
        ),
      )
      console.error('Maker 运行验收失败。证据位于 ' + destination)
      return 1
    }
    MakerRuntime.reportSize(project, appId, runId, localBytes)
    console.log('Maker 运行验收通过。证据位于 ' + destination)
    return 0
  }
}
