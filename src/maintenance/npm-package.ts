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
interface Release {
  readonly name: string
  readonly version: string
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
interface PublishOptions {
  readonly archive: boolean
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
  private static readonly release: z.ZodType<Release> = z.looseObject({
    name: z.string(),
    version: z.string(),
  })
  private static readonly integrity: z.ZodType<Receipt> = z.object({ integrity: z.string() })
  private static readonly dist: z.ZodType<Receipt> = z
    .object({ dist: NpmPackage.integrity })
    .transform((value: Distribution): Receipt => value.dist)
  private static readonly args: z.ZodType<boolean> = z
    .object({ archive: z.boolean().default(false) })
    .transform((value: PublishOptions): boolean => value.archive)

  public static manifest(): NpmManifest {
    const runtime: Map<string, string> = new Map(Dict.entries(NpmEnvironment.manifest.dependencies))
    runtime.delete('@taptap/maker-mcp')
    runtime.delete('@types/esquery')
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

  private static async published(): Promise<boolean> {
    const response: Response = await fetch(NpmPackage.versionUrl, {
      cache: 'no-store',
      signal: AbortSignal.timeout(15000),
    })
    if (response.status === 404) return false
    if (!response.ok) throw new PublicationError('npm 版本查询失败 HTTP ' + String(response.status))
    const release: Release = NpmPackage.release.parse(await response.json())
    if (
      release.name !== NpmEnvironment.manifest.name ||
      release.version !== NpmEnvironment.manifest.version
    )
      throw new PublicationError('npm 返回的包名或版本不匹配')
    if (existsSync(NpmPackage.receipt)) {
      const receipt: Receipt = NpmPackage.integrity.parse(
        JSON.parse(readFileSync(NpmPackage.receipt, 'utf8')),
      )
      if (NpmPackage.dist.parse(release).integrity !== receipt.integrity)
        throw new PublicationError('npm 公开的压缩包与本次上传不一致')
    }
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
  private static waitForRegistry(this: void): Promise<void> {
    return delay(10_000)
  }
  public static async publishOnce(
    this: void,
    check: () => Promise<boolean>,
    accepted: () => boolean,
    upload: () => Promise<void>,
    wait: () => Promise<void> = NpmPackage.waitForRegistry,
  ): Promise<string> {
    if (!accepted()) {
      if (await check()) return 'published'
      await upload()
    }
    for (let attempt: number = 0; attempt <= 30; attempt += 1) {
      if (attempt > 0) await wait()
      if (await check()) return 'published'
    }
    throw new PublicationError(
      'npm 已接受发布，官方版本仍不可查。再次运行只会查询状态。' + NpmPackage.versionUrl,
    )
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

  private static async uploadArchive(reuse: boolean): Promise<void> {
    if (!reuse) await NpmPackage.buildArchive()
    const bytes: Buffer = readFileSync(resolve(NpmPackage.destination, NpmPackage.archive))
    const integrity: string = 'sha512-' + createHash('sha512').update(bytes).digest('base64')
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
    writeFileSync(
      NpmPackage.receipt,
      JSON.stringify({
        name: NpmEnvironment.manifest.name,
        version: NpmEnvironment.manifest.version,
        registry: NpmPackage.registry,
        integrity,
      }) + '\n',
    )
  }

  public static async main(): Promise<void> {
    const action: Option<string> = Option.fromUndefined(process.argv[2])
    if (action.isNone()) throw new PublicationError('请使用 build:npm 或 publish:npm')
    const label: string =
      NpmEnvironment.manifest.name + '@' + NpmEnvironment.manifest.version + ' 已公开'
    switch (action.get()) {
      case 'publish': {
        const reuse: boolean = NpmPackage.args.parse(
          parseArgs({ args: process.argv.slice(3), options: { archive: { type: 'boolean' } } })
            .values,
        )
        await NpmPackage.publishOnce(
          (): Promise<boolean> => NpmPackage.published(),
          (): boolean => existsSync(NpmPackage.receipt),
          (): Promise<void> => NpmPackage.uploadArchive(reuse),
        )
        console.log(label + ' ' + NpmPackage.versionUrl)
        return
      }
      case 'prepare':
        if (await NpmPackage.published()) console.log(label)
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
