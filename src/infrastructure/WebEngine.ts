import { MakerPackage } from '../workspace/MakerPackage.ts'
import { type Stats, readFileSync, statSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { spawn, type ChildProcessWithoutNullStreams } from 'node:child_process'
import { createInterface, type Interface } from 'node:readline'
import { pipeline } from 'node:stream/promises'
import { buffer } from 'node:stream/consumers'
import { ValidationResources } from './maker-web.ts'
import { z } from 'zod'
import { Option } from 'static-oop-for-aot'
import type { EngineFiles, ValidationEngine } from '../application/validation.ts'
import type {
  ExitCode,
  ExitSignal,
  MakerLibrary,
  ValidationReport,
} from '../application/maker/protocol.ts'
import { RuntimeReport } from '../application/RuntimeReport.ts'
class WebEngineError extends Error {
  private readonly label: string = 'WebEngineError'
  public override get name(): string {
    return this.label
  }
  public constructor(message: string) {
    super(message)
  }
}
interface EngineFile {
  readonly uuid: string
  readonly hash: string
  readonly ext: string
  readonly fs_path: string
}
interface EngineManifest {
  readonly files: readonly EngineFile[]
}

/**
 * @need implementation: impl-case-run
 */
export class WebEngine implements ValidationEngine {
  private readonly library: () => MakerLibrary
  public constructor(library: () => MakerLibrary) {
    this.library = library
  }
  private static readonly engineFile: z.ZodType<EngineFile> = z.object({
    uuid: z.string(),
    hash: z.string(),
    ext: z.string(),
    fs_path: z.string(),
  })
  private static readonly manifest: z.ZodType<EngineManifest> = z.object({
    files: z.array(WebEngine.engineFile),
  })
  public resourceDirectory(runtime: string): string {
    if (
      !Option.fromUndefined(statSync(runtime, { throwIfNoEntry: false })).mapOr(
        false,
        (v: Stats): boolean => v.isFile(),
      )
    )
      throw new WebEngineError(
        '--runtime 需要安装目录中的运行时文件，收到 ' +
          runtime +
          '。省略 --runtime 可自动准备 Web 验收资源。',
      )
    const directory: string = dirname(resolve(runtime))
    const missing: string[] = ValidationResources.missingValidationResources(directory)
    if (missing.length > 0)
      throw new WebEngineError(
        '--runtime ' +
          runtime +
          ' 需要完整的 Web 验收资源，缺少 ' +
          missing.join('、') +
          '。省略 --runtime 可自动准备资源，原生引擎截图使用 test:visual。',
      )
    return directory
  }

  public engineFiles(runtime: string): EngineFiles {
    const lib: MakerLibrary = this.library()
    const web: ReturnType<MakerLibrary['webRuntimeInstallation']> = lib.webRuntimeInstallation()
    const directory: Option<string> = Option.fromUndefined(web.directory)
    const release: Option<string> = Option.fromUndefined(web.version)
    const hash: Option<string> = Option.fromUndefined(web.client_hash)
    if (
      directory.isNone() ||
      release.isNone() ||
      hash.isNone() ||
      directory.value.length === 0 ||
      release.value.length === 0 ||
      hash.value.length === 0
    )
      throw new WebEngineError('Web 引擎安装后仍缺少运行文件')
    const root: string = directory.value
    const version: string = release.value
    const clientHash: string = hash.value
    const engine: string = join(root, 'engine')
    const index: EngineManifest = WebEngine.manifest.parse(
      JSON.parse(readFileSync(join(engine, version, 'manifest-' + clientHash + '.json'), 'utf8')),
    )
    const asset = (name: string): string => {
      const file: Option<EngineFile> = Option.fromUndefined(
        index.files.find((x: EngineFile): boolean => x.fs_path === name),
      )
      if (file.isNone()) throw new WebEngineError('Web 引擎清单缺少 ' + name)
      return join(engine, 'assets', file.get().uuid + '-' + file.get().hash + file.get().ext)
    }
    const resources: string =
      runtime.length > 0 ? runtime : lib.validationResources(resolve('.'), root)
    if (resources.length === 0) throw new WebEngineError('Web 引擎安装后仍缺少验收资源')
    return {
      script: asset('UrhoXRuntimeST.js'),
      wasm: asset('UrhoXRuntimeST.wasm'),
      resources,
      version,
    }
  }

  public async execute(
    engine: EngineFiles,
    entry: string,
    files: ReadonlyMap<string, Uint8Array>,
    width: number,
    height: number,
    frames: number,
    signal: AbortSignal,
    log: (line: string) => void,
  ): Promise<ValidationReport> {
    const source: string = readFileSync(
      new URL('src/infrastructure/validation-worker.ts', MakerPackage.locate()),
      'utf8',
    )
    const payload: string = JSON.stringify({
      engine,
      entry,
      files: [...files].map(([key, data]: [string, Uint8Array]): [string, number] => [
        ValidationResources.runtimePath(key),
        data.byteLength,
      ]),
      width,
      height,
      frames,
    })
    const child: ChildProcessWithoutNullStreams = spawn(
      MakerPackage.isBun() ? 'node' : process.execPath,
      ['--permission', '--allow-fs-read=*', '--input-type=module-typescript', '--eval', source],
      {
        windowsHide: true,
        stdio: ['pipe', 'pipe', 'pipe'],
        timeout: 45000,
        signal,
      },
    )
    const logs: Interface = createInterface({ input: child.stderr })
    const output: Promise<Buffer> = buffer(child.stdout)
    const exit: Promise<void> = new Promise<void>(
      (accept: () => void, reject: (error: Error) => void): void => {
        child.on('error', reject)
        child.on('close', (code: ExitCode, signal: ExitSignal): void => {
          const status: Option<number> = Option.fromNullable(code)
          if (status.isSome() && status.get() === 0) accept()
          else
            reject(
              new WebEngineError(
                '引擎在报告前退出 ' +
                  Option.fromNullable(signal).mapOr(
                    status.mapOr('null', String),
                    (v: NodeJS.Signals): string => v,
                  ),
              ),
            )
        })
      },
    )
    logs.on('line', log)
    await Promise.all([
      output,
      exit,
      pipeline([Buffer.from(payload + '\n'), ...files.values()], child.stdin),
    ])
    const data: Buffer = await output
    return RuntimeReport.reportSchema.parse(JSON.parse(data.toString('utf8')))
  }
}
