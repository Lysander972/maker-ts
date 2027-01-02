import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { readFileSync } from 'node:fs'
import { Option } from 'static-oop-for-aot'
import { z } from 'zod'
import { SdkPatches } from './SdkPatches.ts'

interface Version {
  readonly version: string
}
interface Versions {
  readonly current: Version
}
interface Environment {
  readonly environment: 'production'
}
interface SourceLock {
  readonly sourceVersion: string
  readonly archiveHash: string
}
/**
 * @need implementation: impl-sdk-upstream
 */
export interface DevKitSource {
  fetchAiDevKitVersions(options: Environment): Promise<Versions>
  getAiDevKitDownloadUrl(environment: 'production', version: string): string
  downloadDevKit(url: string): Promise<Buffer>
  readDevKit(bytes: Buffer, include: (name: string) => boolean): Promise<Map<string, string>>
}

/**
 * @need implementation: impl-sdk-upstream
 */
export class DevKit {
  private static readonly metadata: string = '.cli/ai-dev-kit-version.json'
  private static readonly schema: z.ZodType<Version> = z.object({ version: z.string() })
  private static readonly lockSchema: z.ZodType<SourceLock> = z.object({
    sourceVersion: z.string(),
    archiveHash: z.string(),
  })
  private static readonly loads: WeakMap<DevKitSource, Promise<DevKit>> = new WeakMap()
  public readonly version: string
  public readonly archiveHash: string
  public readonly files: ReadonlyMap<string, string>
  public readonly originals: ReadonlyMap<string, string>
  public readonly declarations: ReadonlyMap<string, string>

  private constructor(lock: SourceLock, files: ReadonlyMap<string, string>) {
    this.version = lock.sourceVersion
    this.archiveHash = lock.archiveHash
    this.files = files
    const originals: Map<string, string> = new Map()
    for (const [path, source] of files)
      if (path.startsWith('.emmylua/') && path.endsWith('.d.lua'))
        originals.set(path.slice(9), source)
    this.originals = originals
    this.declarations = SdkPatches.apply(originals, SdkPatches.registry)
  }
  public static load(source: DevKitSource): Promise<DevKit> {
    const existing: Option<Promise<DevKit>> = Option.fromUndefined(DevKit.loads.get(source))
    if (existing.isSome()) return existing.get()
    const pending: Promise<DevKit> = DevKit.read(source)
    void pending.catch((): void => {
      DevKit.loads.delete(source)
    })
    DevKit.loads.set(source, pending)
    return pending
  }
  public static async sync(source: DevKitSource): Promise<DevKit> {
    const { current }: Versions = await source.fetchAiDevKitVersions({ environment: 'production' })
    const kit: DevKit = await DevKit.load(source)
    console.log('Maker 开发包锁定版本 ' + kit.version + '，上游当前版本 ' + current.version)
    return kit
  }
  private static async read(source: DevKitSource): Promise<DevKit> {
    const lock: SourceLock = DevKit.lockSchema.parse(
      JSON.parse(readFileSync('src/sdk/maker-sdk.lock.json', 'utf8')),
    )
    const url: string = source.getAiDevKitDownloadUrl('production', lock.sourceVersion)
    const bytes: Buffer = await source.downloadDevKit(url)
    assert.equal(createHash('sha256').update(bytes).digest('hex'), lock.archiveHash, url)
    const directories: readonly string[] = ['.emmylua/', 'urhox-libs/', 'engine-docs/']
    const files: Map<string, string> = await source.readDevKit(
      bytes,
      (name: string): boolean =>
        name === DevKit.metadata ||
        (directories.some((dir: string): boolean => name.startsWith(dir)) &&
          (name.endsWith('.lua') || name.endsWith('.md'))),
    )
    const metadata: Option<string> = Option.fromUndefined(files.get(DevKit.metadata))
    assert.ok(metadata.isSome(), DevKit.metadata)
    assert.equal(DevKit.schema.parse(JSON.parse(metadata.get())).version, lock.sourceVersion, url)
    files.delete(DevKit.metadata)
    const ordered: Map<string, string> = new Map()
    const paths: string[] = Array.from(files.keys()).sort()
    for (const directory of directories)
      for (const path of paths) {
        if (!path.startsWith(directory)) continue
        const content: Option<string> = Option.fromUndefined(files.get(path))
        assert.ok(content.isSome(), path)
        ordered.set(path, content.get().replaceAll('\r\n', '\n'))
      }
    return new DevKit(lock, ordered)
  }
}
