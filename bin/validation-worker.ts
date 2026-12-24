/**
 * @need implementation: impl-case-run
 */
import { readFileSync, readdirSync, writeSync } from 'node:fs'
import { dirname, join, posix } from 'node:path'
import { createRequire } from 'node:module'
import { createContext, Script } from 'node:vm'
import { buffer } from 'node:stream/consumers'

interface MemoryFs {
  mkdirTree(path: string): void
  writeFile(path: string, data: Uint8Array): void
  readFile(path: string, options: { encoding: 'utf8' }): string
  close(stream: Stream): void
}
interface Stream {
  path: string
}
interface Request {
  engine: { resources: string; script: string; wasm: string }
  entry: string
  files: readonly [string, number][]
  width: number
  height: number
  frames: number
}
const input = await buffer(process.stdin)
const split = input.indexOf(10)
const { engine, entry, files, width, height, frames }: Request = JSON.parse(
  input.toString('utf8', 0, split),
)
const report = '/result.json'
const store = new Map<string, string>()
function mount(fs: MemoryFs) {
  for (const dir of [
    '/project/build-artifacts/assets',
    '/Autoload',
    '/Data/LuaScripts',
    '/CoreData',
    '/Res/Fonts',
  ])
    fs.mkdirTree(dir)
  for (const file of readdirSync(join(engine.resources, 'Autoload')))
    fs.writeFile('/Autoload/' + file, readFileSync(join(engine.resources, 'Autoload', file)))
  const font = 'Res/Fonts/MiSans-Regular.ttf'
  fs.writeFile('/' + font, readFileSync(join(engine.resources, font)))
  let offset = split + 1
  for (const [name, length] of files) {
    const file = '/project/' + name
    fs.mkdirTree(posix.dirname(file))
    fs.writeFile(file, input.subarray(offset, offset + length))
    offset += length
  }
  // Web 引擎完成验证后仍会继续调度。在 MEMFS 关闭报告时通知所属运行实例。
  const close = fs.close.bind(fs)
  fs.close = (stream: Stream) => {
    const output = stream.path === report
    close(stream)
    if (output) {
      fs.close = close
      const data = Buffer.from(fs.readFile(report, { encoding: 'utf8' }))
      let sent = 0
      while (sent < data.length) sent += writeSync(1, data, sent, data.length - sent)
      process.exit(0)
    }
  }
}
function print(line: string) {
  writeSync(2, String(line) + '\n')
}
// 无头运行只注册输入回调，实际输入由游戏验收入口提供。
const document = {
  addEventListener() {},
  removeEventListener() {},
  querySelector() {
    return null
  },
  getElementById() {
    return null
  },
  createElement() {
    return { style: {}, setAttribute() {}, addEventListener() {} }
  },
  body: { appendChild() {} },
}
const context = createContext({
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
    getItem: (k: string) => (store.has(k) ? store.get(k) : null),
    setItem: (k: string, v: string) => store.set(k, v),
    removeItem: (k: string) => store.delete(k),
  },
  dispatchEvent() {},
  addEventListener() {},
})
context.hostModule = {
  arguments: [
    entry,
    '-tapcode_dir=/project/build-artifacts',
    '-skip_login',
    '-p=Res',
    '-log=info',
    '-w',
    '-width=' + width,
    '-height=' + height,
    '-nosound',
    '-validate',
    '-validate-frames=' + frames,
    '-validate-output=' + report,
    '-graphicsheadless',
  ],
  wasmBinary: readFileSync(engine.wasm),
  print,
  printErr: print,
  preRun: [
    () => {
      context.window = context
      mount(context.hostModule.FS)
    },
  ],
}
new Script('var Module=hostModule;\n' + readFileSync(engine.script, 'utf8'), {
  filename: engine.script,
}).runInContext(context)
