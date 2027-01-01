/**
 * @need implementation: impl-case-run
 */
import assert from 'node:assert/strict'
import { readFileSync, readdirSync, writeSync } from 'node:fs'
import { dirname, join, posix } from 'node:path'
import { createRequire } from 'node:module'
import { createContext, Script, type Context } from 'node:vm'
import { buffer } from 'node:stream/consumers'

interface MemoryFs {
  mkdirTree(path: string): void
  writeFile(path: string, data: Uint8Array): void
  readFile(path: string, options: ReadOptions): string
  close(stream: Stream): void
}
interface ReadOptions {
  encoding: 'utf8'
}
interface Stream {
  path: string
}
interface Engine {
  resources: string
  script: string
  wasm: string
}
interface Request {
  engine: Engine
  entry: string
  files: readonly [string, number][]
  width: number
  height: number
  frames: number
}
interface HostModule {
  FS: MemoryFs
  arguments: string[]
  wasmBinary: Buffer
  print: (line: string) => void
  printErr: (line: string) => void
  preRun: (() => void)[]
}
class ValidationEngineError extends Error {
  private readonly label: string = 'ValidationEngineError'
  public override get name(): string {
    return this.label
  }
  public constructor(message: string) {
    super(message)
  }
}
// 独立 --eval 进程没有工具包的模块搜索路径。用 Node 断言解析首行和紧随其后的资源长度。
class RequestHeader {
  private constructor() {}
  /** @external-input-exempt 父进程通过 stdin 发送 Web 引擎文件路径。 */
  private static engine(value: unknown): Engine {
    assert.ok(typeof value === 'object' && value !== null)
    assert.ok('resources' in value && typeof value.resources === 'string')
    assert.ok('script' in value && typeof value.script === 'string')
    assert.ok('wasm' in value && typeof value.wasm === 'string')
    return { resources: value.resources, script: value.script, wasm: value.wasm }
  }
  /** @external-input-exempt 二进制资源的索引项由文件名和字节数构成。 */
  private static file(value: unknown): [string, number] {
    assert.ok(Array.isArray(value) && value.length === 2)
    const pair: readonly unknown[] = value
    const [name, length]: readonly unknown[] = pair
    assert.ok(
      typeof name === 'string' &&
        typeof length === 'number' &&
        Number.isSafeInteger(length) &&
        length >= 0,
    )
    return [name, length]
  }
  /** @external-input-exempt 验收子进程只接收父进程发出的请求头。 */
  public static parse(value: unknown): Request {
    assert.ok(typeof value === 'object' && value !== null)
    assert.ok('engine' in value)
    assert.ok('entry' in value && typeof value.entry === 'string')
    assert.ok('files' in value && Array.isArray(value.files))
    assert.ok('width' in value && typeof value.width === 'number')
    assert.ok('height' in value && typeof value.height === 'number')
    assert.ok('frames' in value && typeof value.frames === 'number')
    const files: [string, number][] = []
    for (const file of value.files) files.push(RequestHeader.file(file))
    return {
      engine: RequestHeader.engine(value.engine),
      entry: value.entry,
      files,
      width: value.width,
      height: value.height,
      frames: value.frames,
    }
  }
}
class ValidationWorker {
  private constructor() {}
  public static async run(): Promise<void> {
    const input: Buffer = await buffer(process.stdin)
    const split: number = input.indexOf(10)
    const { engine, entry, files, width, height, frames }: Request = RequestHeader.parse(
      JSON.parse(input.toString('utf8', 0, split)),
    )
    const report: string = '/result.json'
    const store: Map<string, string> = new Map<string, string>()
    const mount = (fs: MemoryFs): void => {
      for (const dir of [
        '/project/assets',
        '/Autoload',
        '/Data/LuaScripts',
        '/CoreData',
        '/Res/Fonts',
      ])
        fs.mkdirTree(dir)
      for (const file of readdirSync(join(engine.resources, 'Autoload')))
        fs.writeFile('/Autoload/' + file, readFileSync(join(engine.resources, 'Autoload', file)))
      const font: string = 'Res/Fonts/MiSans-Regular.ttf'
      fs.writeFile('/' + font, readFileSync(join(engine.resources, font)))
      let offset: number = split + 1
      for (const [name, length] of files) {
        const file: string = '/project/' + name
        fs.mkdirTree(posix.dirname(file))
        fs.writeFile(file, input.subarray(offset, offset + length))
        offset += length
      }
      // Web 引擎完成验证后仍会继续调度。在 MEMFS 关闭报告时通知所属运行实例。
      const close: (stream: Stream) => void = fs.close.bind(fs)
      fs.close = (stream: Stream): void => {
        const output: boolean = stream.path === report
        close(stream)
        if (output) {
          fs.close = close
          const data: Buffer = Buffer.from(fs.readFile(report, { encoding: 'utf8' }))
          let sent: number = 0
          while (sent < data.length) sent += writeSync(1, data, sent, data.length - sent)
          process.exit(0)
        }
      }
    }
    const print = (line: string): void => {
      writeSync(2, line + '\n')
    }
    // 无头运行只注册输入回调，实际输入由游戏验收入口提供。
    const document: object = {
      addEventListener(): void {},
      removeEventListener(): void {},
      querySelector(): null {
        return null
      },
      getElementById(): null {
        return null
      },
      createElement(): object {
        return { style: {}, setAttribute(): void {}, addEventListener(): void {} }
      },
      body: { appendChild(): void {} },
    }
    const context: Context = createContext({
      require: createRequire(import.meta.url),
      __dirname: dirname(engine.script),
      process: { versions: { node: process.versions.node }, argv: [] },
      console: { log: print, warn: print, error: print },
      TextDecoder,
      TextEncoder,
      performance,
      URL,
      Buffer,
      EventTarget,
      CustomEvent,
      document,
      navigator,
      crypto,
      setTimeout,
      clearTimeout,
      innerWidth: width,
      innerHeight: height,
      devicePixelRatio: 1,
      location: new URL('http://localhost/'),
      localStorage: {
        getItem(k: string): ReturnType<Storage['getItem']> {
          return store.has(k) ? String(store.get(k)) : null
        },
        setItem: (k: string, v: string): void => {
          store.set(k, v)
        },
        removeItem: (k: string): void => {
          store.delete(k)
        },
      },
      dispatchEvent(): void {},
      addEventListener(): void {},
    })
    const hostModule: Partial<HostModule> = {
      arguments: [
        entry,
        '-tapcode_dir=/project',
        '-skip_login',
        '-p=Res',
        '-log=info',
        '-w',
        '-width=' + String(width),
        '-height=' + String(height),
        '-nosound',
        '-validate',
        '-validate-frames=' + String(frames),
        '-validate-output=' + report,
        '-graphicsheadless',
      ],
      wasmBinary: readFileSync(engine.wasm),
      print,
      printErr: print,
      preRun: [
        (): void => {
          context.window = context
          if (hostModule.FS === undefined) throw new ValidationEngineError('Web 引擎未提供 MEMFS')
          mount(hostModule.FS)
        },
      ],
    }
    context.hostModule = hostModule
    new Script('var Module=hostModule;\n' + readFileSync(engine.script, 'utf8'), {
      filename: engine.script,
    }).runInContext(context)
  }
}
await ValidationWorker.run()
