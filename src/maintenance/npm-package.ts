import { createHash } from 'node:crypto'
import { parseArgs } from 'node:util'
import { setTimeout as delay } from 'node:timers/promises'
import { execFileSync, spawnSync, type SpawnSyncReturns } from 'node:child_process'
import { Publication } from './publication.ts'
import { build, buildSync } from 'esbuild'
import {
  chmodSync,
  copyFileSync,
  existsSync,
  mkdirSync,
  rmSync,
  writeFileSync,
  readFileSync,
  cpSync,
} from 'node:fs'
import { readFile } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'
import { resolve, basename } from 'node:path'
import { ProjectScaffolder } from '../workspace/ProjectScaffolder.ts'
import { NpmEnvironment } from './npm-environment.ts'

import { Dict, Option } from 'static-oop-for-aot'
import { z } from 'zod'

export interface NpmManifest {
  readonly name: string
  readonly version: string
  readonly type: string
  readonly description: string
  readonly license: string
  readonly repository: string
  readonly engines: object
  readonly publishConfig: PublishConfig
  readonly bin: CommandBin
  readonly types: string
  readonly exports: object
  readonly imports: object
  readonly dependencies: object
  readonly files: readonly string[]
}
interface CommandBin {
  readonly 'maker-ts': string
}
interface PublishConfig {
  readonly registry: string
  readonly access: string
}
interface Receipt {
  readonly integrity: string
}
interface CompilerDependencies {
  readonly 'typescript-to-lua': string
}
interface Distribution {
  readonly dist: Receipt
}
interface Target {
  readonly platform: string
  readonly arch: string
}
class PublicationError extends Error {
  private readonly label: string = 'PublicationError'
  public override get name(): string {
    return this.label
  }
  public constructor(message: string) {
    super(message)
  }
}

/**
 * @need implementation: impl-npm-publish
 */
export class NpmPackage {
  private constructor() {}
  private static readonly registry: string = 'https://registry.npmjs.org/'
  private static readonly rulesLicense: string = 'static-oop-for-aot-license.txt'
  private static readonly licenses: ReadonlyMap<string, string> = new Map([
    ['maker-cli-license.txt', 'node_modules/@taptap/maker-mcp/LICENSE'],
    ['typescript-to-lua-license.txt', 'docs/typescript-to-lua-license.txt'],
    ['THIRD_PARTY_NOTICES.md', 'node_modules/@taptap/maker-mcp/THIRD_PARTY_NOTICES.md'],
  ])
  private static readonly targets: readonly Target[] = [
    { platform: 'win32', arch: 'x64' },
    { platform: 'linux', arch: 'x64' },
    { platform: 'darwin', arch: 'arm64' },
  ]
  public static readonly platforms: readonly string[] = NpmPackage.targets.map(
    (target: Target): string => target.platform + '-' + target.arch,
  )
  private static readonly data: readonly string[] = [
    'src/infrastructure/maker/maker.bundle',
    'src/infrastructure/validation-worker.ts',
    ...ProjectScaffolder.templates.map((path: string): string => 'templates/game/' + path),
    'GLOSSARY.toml',
    'src/compiler/schemas',
    'src/compiler/runtime/stack.ts',
    'src/compiler/runtime/lua.d.ts',
    'src/sdk/api',
    'src/sdk/raw.d.ts',
    'src/sdk/facade',
    'src/sdk/public',
    'src/sdk/index.d.ts',
    'src/sdk/maker-ui.d.ts',
    'src/sdk/ui',
    'src/sdk/maker-sdk.d.ts',
    'src/sdk/maker-operators.d.ts',
    'src/sdk/facts',
    'src/sdk/MakerApiFacts.ts',
    'src/sdk/maker-facts.ts',
    'src/sdk/maker-sdk.lock.json',
  ]
  private static readonly npmCli: string = fileURLToPath(
    new URL('bin/npm-cli.js', NpmEnvironment.resolveNpm()),
  )
  private static readonly npmOptions: readonly string[] = [
    '--registry=' + NpmPackage.registry,
    '--no-browser',
    '--fetch-retries=0',
  ]
  private static readonly destination: string = fileURLToPath(
    new URL('_build/npm/', NpmEnvironment.locate()),
  )
  public static readonly archive: string =
    NpmEnvironment.manifest.name + '-' + NpmEnvironment.manifest.version + '.tgz'
  private static readonly versionUrl: string =
    NpmPackage.registry + NpmEnvironment.manifest.name + '/' + NpmEnvironment.manifest.version
  private static readonly receipt: string = resolve(
    NpmPackage.destination,
    NpmPackage.archive + '.published.json',
  )
  private static readonly digest: z.ZodType<string> = z.hash('sha512', { enc: 'base64' })
  private static readonly integrity: z.ZodType<string> = z
    .string()
    .startsWith('sha512-')
    .refine((value: string): boolean => NpmPackage.digest.safeParse(value.slice(7)).success)
  private static readonly release: z.ZodType<Distribution> = z.object({
    name: z.literal(NpmEnvironment.manifest.name),
    version: z.literal(NpmEnvironment.manifest.version),
    dist: z.object({ integrity: NpmPackage.integrity }),
  })
  private static readonly accepted: z.ZodType<Receipt> = z.object({
    name: z.literal(NpmEnvironment.manifest.name),
    version: z.literal(NpmEnvironment.manifest.version),
    registry: z.literal(NpmPackage.registry),
    integrity: NpmPackage.integrity,
  })

  public static manifest(): NpmManifest {
    const runtime: Map<string, string> = new Map(Dict.entries(NpmEnvironment.manifest.dependencies))
    runtime.delete('@taptap/maker-mcp')
    runtime.set('typescript', NpmEnvironment.manifest.devDependencies.typescript)
    const { 'typescript-to-lua': tstl }: CompilerDependencies =
      NpmEnvironment.manifest.devDependencies
    runtime.set('typescript-to-lua', tstl)
    runtime.set('luaparse', NpmEnvironment.manifest.devDependencies.luaparse)
    return {
      name: NpmEnvironment.manifest.name,
      version: NpmEnvironment.manifest.version,
      license: NpmEnvironment.manifest.license,
      description: 'TypeScript and TSX toolchain for TapTap Maker',
      repository: 'git+https://github.com/Lysander972/maker-ts.git',
      engines: NpmEnvironment.manifest.engines,
      publishConfig: { registry: NpmPackage.registry, access: 'public' },
      type: NpmEnvironment.manifest.type,
      bin: { 'maker-ts': 'npm-cli.mjs' },
      types: NpmEnvironment.manifest.types,
      exports: NpmEnvironment.manifest.exports,
      imports: {
        '#maker-package': './package.json',
        '#maker-game-ignore': './templates/game/gitignore.txt',
      },
      dependencies: Dict.fromEntries(runtime),
      files: [
        'LICENSE',
        'gpl-3.0.txt',
        'README.md',
        'npm-cli.mjs',
        'templates/game/gitignore.txt',
        ...NpmPackage.platforms.map((target: string): string => target + '.mjs'),
        ...NpmPackage.platforms.map((target: string): string => target + '.mjs.map'),
        'chunks',
        ...NpmPackage.data,
        NpmPackage.rulesLicense,
        ...NpmPackage.licenses.keys(),
      ],
    }
  }

  private static npm(cwd: string, args: readonly string[]): void {
    execFileSync(
      process.execPath,
      [NpmPackage.npmCli, '--prefix', cwd, ...NpmPackage.npmOptions, ...args],
      { cwd, stdio: ['ignore', 'inherit', 'inherit'], windowsHide: true },
    )
  }
  public static readme(this: void): string {
    const source: string = readFileSync(new URL('README.md', NpmEnvironment.locate()), 'utf8')
    return Publication.publicReadme(source).replace(
      'src="docs/maker-ts.svg"',
      'src="https://lysander972.github.io/maker-ts/maker-ts.svg"',
    )
  }
  private static pack(): string {
    const cwd: string = resolve(NpmPackage.destination, NpmEnvironment.manifest.name)
    mkdirSync(cwd, { recursive: true })
    writeFileSync(
      resolve(cwd, 'package.json'),
      JSON.stringify(NpmPackage.manifest(), null, 2) + '\n',
    )
    writeFileSync(resolve(cwd, 'README.md'), NpmPackage.readme())
    copyFileSync('LICENSE', resolve(cwd, 'LICENSE'))
    copyFileSync('docs/gpl-3.0.txt', resolve(cwd, 'gpl-3.0.txt'))
    for (const [name, source] of NpmPackage.licenses) copyFileSync(source, resolve(cwd, name))
    return cwd
  }
  private static async compile(cwd: string): Promise<void> {
    copyFileSync('node_modules/static-oop-for-aot/LICENSE', resolve(cwd, NpmPackage.rulesLicense))
    for (const name of NpmPackage.data)
      cpSync(name, resolve(cwd, name), {
        recursive: true,
        filter: (file: string): boolean =>
          !['node_modules', '.git', 'maker.bundle.map'].includes(basename(file)) &&
          !file.endsWith('.tsbuildinfo'),
      })
    copyFileSync('templates/game/.gitignore', resolve(cwd, 'templates/game/gitignore.txt'))
    for (const { platform, arch } of NpmPackage.targets) {
      const target: string = platform + '-' + arch
      await build({
        entryPoints: [{ out: target, in: NpmEnvironment.entry() }],
        outdir: cwd,
        splitting: true,
        chunkNames: 'chunks/[name]-[hash]',
        outExtension: { '.js': '.mjs' },
        format: 'esm',
        platform: 'node',
        target: 'node24',
        bundle: true,
        packages: 'external',
        minify: true,
        sourcemap: 'linked',
        sourcesContent: false,
        define: {
          'process.platform': JSON.stringify(platform),
          'process.arch': JSON.stringify(arch),
          'process.versions.bun': 'undefined',
        },
      })
    }
  }

  private static async lookup(): Promise<Response> {
    return fetch(NpmPackage.versionUrl, {
      cache: 'no-store',
      signal: AbortSignal.timeout(15000),
    })
  }

  private static async published(response: Response, expected: Option<string>): Promise<boolean> {
    if (response.status === 404) return false
    if (!response.ok) throw new PublicationError('npm 版本查询失败 HTTP ' + String(response.status))
    const release: Distribution = NpmPackage.release.parse(await response.json())
    if (expected.isSome() && release.dist.integrity !== expected.value)
      throw new PublicationError('npm 公开的压缩包与本次上传不一致')
    return true
  }
  private static async buildArchive(): Promise<void> {
    await NpmEnvironment.buildVendor()
    const cwd: string = NpmPackage.pack()
    rmSync(resolve(cwd, 'chunks'), { recursive: true, force: true })
    rmSync(resolve(cwd, 'templates/game'), { recursive: true, force: true })
    await NpmPackage.compile(cwd)
    const outfile: string = resolve(cwd, 'npm-cli.mjs')
    buildSync({
      entryPoints: ['src/bootstrap/npm-cli.ts'],
      outfile,
      format: 'esm',
      platform: 'node',
      bundle: true,
      minify: true,
    })
    chmodSync(outfile, 0o755)
    NpmPackage.npm(cwd, ['pack', '--pack-destination', '..', '--silent'])
  }
  /**
   * @need implementation: impl-npm-publish
   */
  public static async publishOnce(
    this: void,
    check: () => Promise<boolean>,
    upload: () => void,
  ): Promise<string> {
    if (await check()) return 'published'
    upload()
    return 'accepted'
  }

  private static async visible(
    lookup: () => Promise<Response>,
    integrity: string,
  ): Promise<boolean> {
    try {
      const response: Response = await lookup()
      if (response.status === 429 || response.status >= 500) {
        console.warn('npm 核验暂时失败 HTTP ' + String(response.status))
        return false
      }
      return await NpmPackage.published(response, Option.Some(integrity))
    } catch (error: unknown) {
      if (error instanceof Error) {
        if (!(error instanceof TypeError) && error.name !== 'TimeoutError') throw error
        console.warn('npm 核验请求中断', error.message)
        return false
      } else {
        throw error
      }
    }
  }

  /**
   * @need implementation: impl-npm-publish
   */
  public static async verify(
    this: void,
    receipt: string,
    lookup: () => Promise<Response>,
    wait: (ms: number) => Promise<void>,
  ): Promise<void> {
    const accepted: Receipt = NpmPackage.accepted.parse(JSON.parse(receipt))
    const deadline: number = Date.now() + 3_600_000
    let interval: number = 10_000
    while (!(await NpmPackage.visible(lookup, accepted.integrity))) {
      const remaining: number = deadline - Date.now()
      if (remaining <= 0)
        throw new PublicationError(
          'npm 已受理，公开状态待核验。请仅重跑核验。' + NpmPackage.versionUrl,
        )
      await wait(Math.min(interval, remaining))
      interval = Math.min(60_000, interval * 2)
    }
  }

  /**
   * 锁定的 npm 在 dry-run 缺少凭据时只警告并成功退出，必须确认 OIDC 交换成功。
   * @need implementation: impl-npm-publish
   */
  public static requireOidc(this: void, ok: boolean, log: string): void {
    const records: string[] = log.replaceAll('\r\n', '\n').split('\n')
    if (ok && records.includes('npm verbose oidc Successfully retrieved and set token')) return
    const reason: string[] = records.filter(
      (line: string): boolean =>
        line.startsWith('npm verbose oidc Failed token exchange request') ||
        line.startsWith('npm error code '),
    )
    throw new PublicationError(
      ['npm 未确认 OIDC 交换成功', ...reason].join('。') +
        '。未上传。核对 maker-ts 的 Trusted Publisher 配置 Lysander972/maker-ts、npm.yml、环境 npm、允许 npm publish。',
    )
  }

  private static uploadArchive(this: void): void {
    const args: string[] = [
      'publish',
      './' + NpmPackage.archive,
      '--access',
      'public',
      '--provenance',
    ]
    const probe: SpawnSyncReturns<string> = spawnSync(
      process.execPath,
      [
        NpmPackage.npmCli,
        '--prefix',
        NpmPackage.destination,
        ...NpmPackage.npmOptions,
        ...args,
        '--dry-run',
        '--loglevel=verbose',
        '--logs-max=0',
        '--no-color',
        '--json',
      ],
      {
        cwd: NpmPackage.destination,
        encoding: 'utf8',
        stdio: ['ignore', 'ignore', 'pipe'],
        windowsHide: true,
      },
    )
    const error: Option<Error> = Option.fromUndefined(probe.error)
    if (error.isSome()) throw error.get()
    NpmPackage.requireOidc(
      Option.fromNullable(probe.status).mapOr(false, (status: number): boolean => status === 0),
      probe.stderr,
    )
    NpmPackage.npm(NpmPackage.destination, args)
  }

  private static async publish(): Promise<void> {
    if (existsSync(NpmPackage.receipt)) {
      await NpmPackage.verifyReceipt()
      return
    }
    const bytes: Buffer = await readFile(resolve(NpmPackage.destination, NpmPackage.archive))
    const integrity: string = 'sha512-' + createHash('sha512').update(bytes).digest('base64')
    const result: string = await NpmPackage.publishOnce(
      async (): Promise<boolean> =>
        NpmPackage.published(await NpmPackage.lookup(), Option.Some(integrity)),
      NpmPackage.uploadArchive,
    )
    writeFileSync(
      NpmPackage.receipt,
      JSON.stringify({
        name: NpmEnvironment.manifest.name,
        version: NpmEnvironment.manifest.version,
        registry: NpmPackage.registry,
        integrity,
      }) + '\n',
      { flag: 'wx' },
    )
    console.log(result, NpmPackage.versionUrl, integrity)
  }

  private static async verifyReceipt(): Promise<void> {
    await NpmPackage.verify(
      readFileSync(NpmPackage.receipt, 'utf8'),
      (): Promise<Response> => NpmPackage.lookup(),
      (ms: number): Promise<void> => delay(ms),
    )
    console.log('已核验', NpmPackage.versionUrl)
  }

  public static async main(): Promise<void> {
    const action: Option<string> = Option.fromUndefined(process.argv[2])
    if (action.isNone()) throw new PublicationError('请使用 build:npm 或 publish:npm')
    const label: string =
      NpmEnvironment.manifest.name + '@' + NpmEnvironment.manifest.version + ' 已公开'
    switch (action.get()) {
      case 'publish': {
        const archive: boolean = parseArgs({
          args: process.argv.slice(3),
          options: { archive: { type: 'boolean', default: false } },
        }).values.archive
        if (!archive)
          throw new PublicationError('请使用 pnpm run publish:npm --archive 上传已构建的归档')
        await NpmPackage.publish()
        return
      }
      case 'verify':
        await NpmPackage.verifyReceipt()
        return
      case 'status':
        if (await NpmPackage.published(await NpmPackage.lookup(), Option.None())) console.log(label)
        else
          console.warn(
            '::warning::包版本未变，registry 仍不可查。本次只查询。' + NpmPackage.versionUrl,
          )
        return
      case 'prepare':
        if (existsSync(NpmPackage.receipt)) await NpmPackage.verifyReceipt()
        else if (await NpmPackage.published(await NpmPackage.lookup(), Option.None()))
          console.log(label)
        else await NpmPackage.buildArchive()
        return
      case 'pack':
        await NpmPackage.buildArchive()
        return
      case 'target': {
        const target: string = Option.fromUndefined(process.argv[3]).match({
          Some: (name: string): string => name,
          None: (): string => {
            throw new PublicationError('请指定 AOT 目标平台')
          },
        })
        if (target !== process.platform + '-' + process.arch)
          throw new PublicationError('请在 ' + target + ' 主机上运行此 AOT 编译预设')
        return
      }
      default:
        throw new PublicationError('请使用 build:npm 或 publish:npm')
    }
  }
}
