/**
 * @need implementation: impl-case-run
 */
import { MakerConfiguration } from '../src/compiler/MakerConfiguration.ts'
import { readFileSync, existsSync, readdirSync } from 'node:fs'
import { createHash } from 'node:crypto'
import { MakerRuntime } from '../templates/game/.maker/runtime.ts'
import { RuntimeStack } from '../templates/game/.maker/stack.ts'
import { dirname, join, resolve } from 'node:path'
import { spawn } from 'node:child_process'
import { createInterface } from 'node:readline'
import { pipeline } from 'node:stream/promises'
import { buffer } from 'node:stream/consumers'
import { parseArgs } from 'node:util'

import { z } from 'zod'
import { ProjectCommand } from '../src/bootstrap/ProjectCommand.ts'
import { makerLibrary } from '../templates/game/.maker/library.ts'

const manifest = z.object({
  files: z.array(
    z.object({ uuid: z.string(), hash: z.string(), ext: z.string(), fs_path: z.string() }),
  ),
})
const reportSchema = z.object({ result: z.string(), frames_completed: z.number() }).passthrough()
const dimension = z.coerce.number().int().min(100).max(4096)
function options(args: string[]) {
  const { values } = parseArgs({
    args,
    options: {
      case: { type: 'string', default: '' },
      built: { type: 'boolean' },
      scenario: { type: 'string', default: '' },
      frames: { type: 'string', default: '120' },
      width: { type: 'string', default: '1080' },
      height: { type: 'string', default: '1920' },
      expect: { type: 'string', multiple: true, default: [] },
      json: { type: 'boolean', default: false },
      mode: { type: 'string', default: 'validate' },
      runtime: { type: 'string', default: '' },
    },
  })
  if (values.mode !== 'validate') throw new Error('内存测试使用 --mode validate')
  const name = values.case
  if (values.built && name) throw new Error('--built 使用已编译的项目入口，不能同时指定 --case')
  if (
    name &&
    (name.split('/').some((p) => !p || p === '.' || p === '..') ||
      name.includes('\\') ||
      name.includes(':') ||
      !existsSync(resolve('test', name + '.ts')))
  )
    throw new Error('请指定 test/ 下存在的 TS 入口，省略 .ts 后缀')
  return {
    name,
    built: values.built,
    scenario: values.scenario,
    expected: values.expect,
    runtime: values.runtime,
    frames: z.coerce.number().int().positive().parse(values.frames),
    width: dimension.parse(values.width),
    height: dimension.parse(values.height),
  }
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
  const resources = runtime
    ? dirname(runtime)
    : lib.validationResources(resolve('.'), web.directory)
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
  for (const group of ['scripts/', 'assets/', '.project/']) {
    for (const key of [...files.keys()]
      .filter((file) => file.startsWith(group) && !file.endsWith('.meta'))
      .sort()) {
      const bytes = files.get(key)!
      hash
        .update(join('/', group === '.project/' ? '' : 'build-artifacts', key))
        .update('\0')
        .update(bytes)
        .update('\0')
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
  const config = new MakerConfiguration(process.cwd())
  for (const [name, text] of config.documents) files.set('.project/' + name, Buffer.from(text))
  for (const dir of ['scripts', 'assets']) {
    const root = resolve('build-artifacts', dir)
    if (dir === 'assets' && !existsSync(root)) continue
    for (const file of readdirSync(root, { recursive: true, withFileTypes: true })) {
      if (!file.isFile() || file.name.endsWith('.meta')) continue
      const path = join(file.parentPath, file.name)
      files.set(dir + '/' + path.slice(root.length + 1).replaceAll('\\', '/'), readFileSync(path))
    }
  }
  for (const source of config.entries.values()) {
    const entry = 'scripts/' + source.slice(0, -3) + '.lua'
    if (!files.has(entry)) throw new Error('缺少已编译入口 build-artifacts/' + entry)
  }
  return { files, tests: [] }
}
export async function runValidation(args: string[], log: (line: string) => void) {
  const config = options(args)
  const build = config.built ? readArtifacts() : await ProjectCommand.validation(config.name)
  const warning = await MakerRuntime.prepare(makerLibrary(), process.cwd(), {
    web: true,
    validation: !config.runtime,
  })
  try {
    return await executeValidation(config, build, log)
  } finally {
    if (warning) log(warning)
  }
}
async function executeValidation(
  config: ReturnType<typeof options>,
  build: {
    files: ReadonlyMap<string, Uint8Array>
    tests: readonly string[]
    sourceMaps?: ReadonlyMap<string, string>
  },
  log: (line: string) => void,
) {
  const { files, tests } = build
  const engine = engineFiles(config.runtime)
  const project = JSON.parse(new TextDecoder().decode(files.get('.project/project.json')))
  const entry = config.name
    ? 'test/' + config.name + '.lua'
    : (project['entry@client'] || project.entry).slice('build-artifacts/scripts/'.length)
  const stack = new RuntimeStack(resolve('build-artifacts'), build)
  const fingerprint = fingerprints(files, tests)
  const pending = new Set(config.expected)
  const errors: string[] = []
  const source = readFileSync(new URL('./validation-worker.ts', import.meta.url), 'utf8')
  const payload = JSON.stringify({
    engine,
    entry,
    files: [...files].map(([key, data]) => [
      key.startsWith('.project/') ? key : 'build-artifacts/' + key,
      data.byteLength,
    ]),
    width: config.width,
    height: config.height,
    frames: config.frames,
  })
  const child = spawn(
    process.versions.bun ? 'node' : process.execPath,
    ['--permission', '--allow-fs-read=*', '--input-type=module-typescript', '--eval', source],
    {
      windowsHide: true,
      stdio: ['pipe', 'pipe', 'pipe'],
      timeout: 45000,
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
  return {
    ...fingerprint,
    entry,
    scenario: config.scenario,
    case: config.name,
    runtimeVersion: engine.version,
    viewport: { width: config.width, height: config.height },
    report: result,
    missingMarkers: [...pending],
    errors,
    ok: result.result === 'PASS' && pending.size === 0 && errors.length === 0,
  }
}

export async function validate(args: string[]) {
  const result = await runValidation(args.slice(1), (line) => process.stderr.write(line + '\n'))
  if (args.includes('--json')) console.log(JSON.stringify(result))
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
