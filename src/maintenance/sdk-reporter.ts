import { mkdirSync, writeFileSync } from 'node:fs'
import { spec, type TestEvent } from 'node:test/reporters'
import { Transform, type TransformCallback } from 'node:stream'

/**
 * @need implementation: impl-sdk-option-boundary
 */
export default class SdkReporter extends Transform {
  private readonly consoleReport: Transform = new spec()
  private readonly reports: ReadonlyMap<string, string> = new Map([
    ['SDK coverage ', 'coverage.json'],
    ['SDK Lua ', 'lua-contracts.json'],
    ['SDK runtime ', 'runtime-contracts.json'],
    ['SDK patches ', 'patch-evidence.json'],
  ])
  public constructor() {
    super({ writableObjectMode: true })
    this.consoleReport.on('data', (chunk: Buffer): void => {
      this.push(chunk)
    })
  }
  public override _transform(
    event: TestEvent,
    _encoding: BufferEncoding,
    callback: TransformCallback,
  ): void {
    if (event.type === 'test:diagnostic') {
      for (const [prefix, file] of this.reports) {
        if (!event.data.message.startsWith(prefix)) continue
        mkdirSync('_build/sdk', { recursive: true })
        writeFileSync('_build/sdk/' + file, event.data.message.slice(prefix.length) + '\n')
        callback()
        return
      }
    }
    this.consoleReport.write(event, callback)
  }
  public override _flush(callback: TransformCallback): void {
    this.consoleReport.end(callback)
  }
}
