import { MakerPackage } from './package-context.ts'
/**
 * @need implementation: impl-case-run
 */
import { MakerConfiguration } from '../src/compiler/MakerConfiguration.ts'
import { readFileSync, existsSync, readdirSync, statSync } from 'node:fs'
import { createHash } from 'node:crypto'
import { MakerRuntime } from './maker/runtime.ts'
import { RuntimeStack } from './maker/stack.ts'
import { dirname, join, resolve } from 'node:path'
import { spawn } from 'node:child_process'
import { createInterface } from 'node:readline'
import { pipeline } from 'node:stream/promises'
import { buffer } from 'node:stream/consumers'
import { assessReport, reportSchema, type RuntimeOptions } from './runtime-options.ts'
import { runtimePath, missingValidationResources } from './maker-web.ts'

import { z } from 'zod'
import { Option } from 'static-oop-for-aot'
import { ProjectCommand } from '../src/bootstrap/ProjectCommand.ts'
import { makerLibrary } from './maker/library.ts'

interface ValidationEntry {
  readonly entry: Option<string>
  readonly 'entry@client': Option<string>
}

const validationEntry: z.ZodType<ValidationEntry> = z.object({
  entry: z.string().optional().transform(Option.fromUndefined),
  'entry@client': z.string().optional().transform(Option.fromUndefined),
})

const manifest = z.object({
  files: z.array(
    z.object({ uuid: z.string(), hash: z.string(), ext: z.string(), fs_path: z.string() }),
  ),
})
export function resourceDirectory(runtime: string) {
  if (!statSync(runtime, { throwIfNoEntry: false })?.isFile())
    throw new Error(
      '--runtime 需要安装目录中的运行时文件，收到 ' +
        runtime +
        '。省略 --runtime 可自动准备 Web 验收资源。',
    )
  const directory = dirname(resolve(runtime))
  const missing = missingValidationResources(directory)
  if (missing.length)
    throw new Error(
      '--runtime ' +
        runtime +
        ' 需要完整的 Web 验收资源，缺少 ' +
        missing.join('、') +
        '。省略 --runtime 可自动准备资源，原生引擎截图使用 preview --mode both。',
    )
  return directory
}

function engineFiles(runtime: string) {
  const lib = makerLibrary()
  const web = lib.webRuntimeInstallation()
  if (!web.directory || !web.version) throw new Error('Web 引擎安装后仍缺少运行文件')
  const engine = join(web.directory, 'engine')
  const index = manifest.parse(
    JSON.parse(
      readFileSync(join(engine, web.version, 'manifest-' + web.client_hash + '.json'), 'utf8'),
    ),
  )
  function asset(name: string) {
    const file = index.files.find((x) => x.fs_path === name)
    if (!file) throw new Error('Web 引擎清单缺少 ' + name)
    return join(engine, 'assets', file.uuid + '-' + file.hash + file.ext)
  }
  const resources = runtime ? runtime : lib.validationResources(resolve('.'), web.directory)
  if (!resources) throw new Error('Web 引擎安装后仍缺少验收资源')
  return {
    script: asset('UrhoXRuntimeST.js'),
    wasm: asset('UrhoXRuntimeST.wasm'),
    resources,
    version: web.version,
  }
}
function fingerprints(files: ReadonlyMap<string, Uint8Array>, tests: readonly string[]) {
  const hash = createHash('sha256')
  let localBytes = 0
  for (const group of ['scripts/', 'built-assets/', '.project/']) {
    for (const key of [...files.keys()]
      .filter((file) => file.startsWith(group) && !file.endsWith('.meta'))
      .sort()) {
      const bytes = files.get(key)!
      hash.update(join('/', key)).update('\0').update(bytes).update('\0')
      if (group !== '.project/' && !key.endsWith('.map')) localBytes += bytes.byteLength
    }
  }
  return {
    localBytes,
    sourceHash: MakerRuntime.sourceHash(process.cwd(), tests),
    artifactHash: hash.digest('hex'),
  }
}
/**
 * @need implementation: impl-build-artifact-agents
 */
function readArtifacts() {
  const files = new Map<string, Uint8Array>()
  const config = MakerConfiguration.load(process.cwd())
  for (const [name, text] of config.documents) files.set('.project/' + name, Buffer.from(text))
  for (const dir of ['scripts', 'built-assets']) {
    const root = resolve(dir)
    if (dir === 'built-assets' && !existsSync(root)) continue
    for (const file of readdirSync(root, { recursive: true, withFileTypes: true })) {
      if (!file.isFile() || file.name.endsWith('.meta')) continue
      const path = join(file.parentPath, file.name)
      files.set(dir + '/' + path.slice(root.length + 1).replaceAll('\\', '/'), readFileSync(path))
    }
  }
  for (const source of config.entries.values()) {
    const entry = 'scripts/' + source.slice(0, -3) + '.lua'
    if (!files.has(entry)) throw new Error('缺少已编译入口 ' + entry)
  }
  return { files, tests: [] }
}
export async function runValidation(config: RuntimeOptions, log: (line: string) => void) {
  const build = config.built ? readArtifacts() : await ProjectCommand.validation(config.name)
  const controller = new AbortController()
  const cancel = () => controller.abort()
  process.once('SIGINT', cancel)
  process.once('SIGTERM', cancel)
  try {
    const warning = await MakerRuntime.prepare(
      makerLibrary(),
      process.cwd(),
      { web: true, validation: !config.runtime },
      controller.signal,
    )
    if (warning) log(warning)
    return await executeValidation(config, build, log, controller.signal)
  } finally {
    process.removeListener('SIGINT', cancel)
    process.removeListener('SIGTERM', cancel)
  }
}
/**
 * @fallback Web 验收默认视口宽度为 1080。
 * @fallback Web 验收默认视口高度为 1920。
 */
async function executeValidation(
  config: RuntimeOptions,
  build: {
    files: ReadonlyMap<string, Uint8Array>
    tests: readonly string[]
    sourceMaps?: ReadonlyMap<string, string>
  },
  log: (line: string) => void,
  signal: AbortSignal,
) {
  const { files, tests } = build
  const width = config.width ?? 1080,
    height = config.height ?? 1920
  const engine = engineFiles(config.runtime)
  const projectFile: Option<Uint8Array> = Option.fromUndefined(files.get('.project/project.json'))
  if (projectFile.isNone()) throw new Error('验收产物缺少 .project/project.json')
  const project: ValidationEntry = validationEntry.parse(
    JSON.parse(new TextDecoder().decode(projectFile.value)),
  )
  const client: Option<string> = project['entry@client']
  const runtimeEntry: Option<string> = client.isSome() ? client : project.entry
  const selectedEntry: Option<string> =
    config.name === '' ? runtimeEntry : Option.Some('test/' + config.name + '.lua')
  if (selectedEntry.isNone()) throw new Error('验收工程缺少客户端脚本入口')
  const entry: string = selectedEntry.value
  const stack = new RuntimeStack(resolve('.'), build)
  const fingerprint = fingerprints(files, tests)
  const pending = new Set(config.expected)
  const errors: string[] = []
  const source = readFileSync(new URL('bin/validation-worker.ts', MakerPackage.locate()), 'utf8')
  const payload = JSON.stringify({
    engine,
    entry,
    files: [...files].map(([key, data]) => [runtimePath(key), data.byteLength]),
    width,
    height,
    frames: config.frames,
  })
  const child = spawn(
    process.versions.bun ? 'node' : process.execPath,
    ['--permission', '--allow-fs-read=*', '--input-type=module-typescript', '--eval', source],
    {
      windowsHide: true,
      stdio: ['pipe', 'pipe', 'pipe'],
      timeout: 45000,
      signal,
    },
  )
  const logs = createInterface({ input: child.stderr })
  const output = buffer(child.stdout)
  const exit = new Promise<void>((accept, reject) => {
    child.on('error', reject)
    child.on('close', (code, signal) => {
      if (code === 0) accept()
      else reject(new Error('引擎在报告前退出 ' + String(signal || code)))
    })
  })
  logs.on('line', (message) => {
    const line = stack.map(message)
    log(line)
    if (
      line.startsWith('Execute Lua function failed:') ||
      line.includes(' ERROR: Lua Execute failed') ||
      line === 'stack traceback:'
    )
      errors.push(line)
    const marker = message.indexOf(']INFO')
    if (marker >= 0 && message.startsWith('[')) pending.delete(message.slice(marker + 5))
  })
  const [data] = await Promise.all([
    output,
    exit,
    pipeline([Buffer.from(payload + '\n'), ...files.values()], child.stdin),
  ])
  const result = reportSchema.parse(JSON.parse(data.toString('utf8')))
  const { passed, warnings } = assessReport(result, config.frames, true)
  for (const warning of warnings) log('性能警告 ' + warning.message)
  return {
    warnings,
    ...fingerprint,
    entry,
    scenario: config.scenario,
    case: config.name,
    runtimeVersion: engine.version,
    viewport: { width, height },
    report: result,
    missingMarkers: [...pending],
    errors,
    ok: passed && pending.size === 0 && errors.length === 0,
  }
}

export async function validate(config: RuntimeOptions) {
  const result = await runValidation(config, (line) => process.stderr.write(line + '\n'))
  if (config.json) console.log(JSON.stringify(result))
  else
    console.log(
      [
        result.ok ? 'PASS' : 'FAIL',
        result.entry,
        '帧数',
        result.report.frames_completed,
        ...result.missingMarkers.map((s) => '缺少断言 ' + s),
      ].join(' '),
    )
  return result.ok ? 0 : 1
}
