import { createHash } from 'node:crypto'
import { makerLibrary, type ValidationOptions } from './library.ts'
import type { RuntimeStack } from './stack.ts'
import { MakerOutput } from './output.ts'
import { statSync, existsSync, readFileSync, readdirSync, writeFileSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { z } from 'zod'
import { assessReport, reportSchema, type RuntimeOptions } from '../runtime-options.ts'
import { MakerProject } from './initialize.ts'

/**
 * @need implementation: impl-cli-runtime-workflows
 * @need implementation: impl-cli-error-stack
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
    return '警告：本次运行前已自动执行 npm run maker -- runtime install --target ' + engine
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
  public async run(
    config: RuntimeOptions,
    stack: RuntimeStack,
    target = resolve('.'),
    tests: readonly string[] = [],
  ): Promise<number> {
    const project = resolve('.')
    const appId = existsSync('maker.json') ? MakerProject.appId() : 'local'
    const { command, scenario, mode, network, frame, expected, width, height } = config
    let runtime = config.runtime ? resolve(config.runtime) : ''
    const sourceHash = MakerRuntime.sourceHash(project, tests)
    const artifactFiles = MakerRuntime.filesUnder(resolve(target, 'scripts')).concat(
      MakerRuntime.filesUnder(resolve(target, 'built-assets')),
    )
    const artifactHash = MakerRuntime.fingerprint(
      artifactFiles
        .concat(MakerRuntime.filesUnder(resolve(target, '.project')))
        .filter((file) => !file.endsWith('.meta')),
      target,
    )
    const description = JSON.parse(readFileSync(resolve(target, '.project/project.json'), 'utf8'))
    const entry = config.name
      ? 'test/' + config.name + '.lua'
      : description['entry@client'] || description.entry
    const startedAt = new Date().toISOString()
    const options: ValidationOptions = {
      entry,
      mode,
      validate_frames: String(config.frames),
      nosound: true,
    }
    if (config.name) options.case_root = target
    if (network) options.network = true
    if (mode === 'both') options.screenshot_frame = String(frame)
    if (width !== undefined) options.width = String(width)
    if (height !== undefined) options.height = String(height)
    const controller = new AbortController()
    const cancel = () => controller.abort()
    process.once('SIGINT', cancel)
    process.once('SIGTERM', cancel)
    let outcome
    let warning = ''
    try {
      const lib = makerLibrary()
      if (!runtime && process.platform === 'linux') {
        const executable = lib.previewInstallation(project).executable
        if (!executable)
          throw new Error('Linux 图形预览需要可执行文件 ' + join(project, '.cli/UrhoXRuntime'))
        runtime = executable
      }
      if (runtime) options.runtime = runtime
      else warning = await MakerRuntime.prepare(lib, project, { web: false }, controller.signal)
      outcome = await lib.runSkillValidation(project, options, controller.signal)
    } catch (error) {
      console.error(stack.map(MakerOutput.errorText(error)))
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
      console.error(stack.map(MakerOutput.makerText(outcome.error)))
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
    const { passed, warnings } = assessReport(
      reportSchema.parse(outcome.report),
      config.frames,
      process.platform === 'linux',
    )
    const ok = outcome.ok && passed && missing.length === 0 && screenshots.length === 1
    for (const warning of warnings) console.warn('性能警告 ' + warning.message)
    const evidence = {
      ok,
      warnings,
      case: config.name,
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
    }
    writeFileSync(
      join(destination, 'maker-evidence.json'),
      JSON.stringify(evidence, null, 2) + '\n',
    )
    if (config.json) console.log(JSON.stringify({ ...evidence, destination }))
    if (!ok) {
      console.error(
        stack.map(
          MakerOutput.makerText({
            phases: outcome.report.phases,
            error: outcome.error,
            missing,
            screenshots,
          }),
        ),
      )
      console.error('Maker 运行验收失败。证据位于 ' + destination)
      return 1
    }
    if (config.json) return 0
    MakerRuntime.reportSize(project, appId, runId, localBytes)
    console.log('Maker 运行验收通过。证据位于 ' + destination)
    return 0
  }
}
