import { createHash } from 'node:crypto'
import { parseArgs } from 'node:util'
import { setTimeout as delay } from 'node:timers/promises'
import { execFileSync } from 'node:child_process'
import { publicReadme } from './publication.ts'
import { environment } from '../templates/game/.maker/environment.ts'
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
import { resolve, relative, dirname, basename } from 'node:path'
import project from '../package.json' with { type: 'json' }

/**
 * @need implementation: impl-npm-publish
 */
const notices = ['maker-cli-license.txt', 'typescript-to-lua-license.txt', 'THIRD_PARTY_NOTICES.md']
const registry = 'https://registry.npmjs.org/'
const common = {
  version: project.version,
  license: project.license,
  description: 'TypeScript and TSX toolchain for TapTap Maker',
  repository: 'git+https://github.com/Lysander972/maker-ts.git',
  engines: project.engines,
  publishConfig: { registry, access: 'public' },
}
const {
  '@taptap/maker': maker,
  '@types/esquery': types,
  'ts-java-rules': rules,
  ...runtime
} = project.dependencies
const { typescript, 'typescript-to-lua': tstl, luaparse } = project.devDependencies
const rulesPackage = JSON.parse(
  readFileSync(new URL('../node_modules/ts-java-rules/package.json', import.meta.url), 'utf8'),
)
const data = [
  'bin/validation-worker.ts',
  'templates/game',
  '.githooks/check-index.ts',
  'GLOSSARY.toml',
  'src/compiler/AssetOptions.d.ts',
  'src/sdk/facts',
  'src/sdk/MakerApiFacts.ts',
  'src/sdk/maker-facts.ts',
  'src/sdk/maker-sdk.lock.json',
]
export const platforms = ['win32-x64', 'linux-x64', 'darwin-arm64']
export const manifest = {
  ...common,
  name: project.name,
  bin: { 'maker-ts': 'npm-cli.mjs' },
  dependencies: {
    ...runtime,
    ...rulesPackage.dependencies,
    typescript,
    'typescript-to-lua': tstl,
    luaparse,
  },
  files: [
    'LICENSE',
    'gpl-3.0.txt',
    'README.md',
    'npm-cli.mjs',
    ...platforms.map((target) => target + '.mjs'),
    'chunks',
    ...data,
    'ts-java-rules-license.txt',
    ...notices,
  ],
}
const npmCli = fileURLToPath(new URL('bin/npm-cli.js', import.meta.resolve('npm/package.json')))
function npm(cwd: string, args: string[], capture = false) {
  return execFileSync(
    process.execPath,
    [
      npmCli,
      '--prefix',
      cwd,
      '--registry=' + registry,
      '--no-browser',
      '--fetch-retries=0',
      ...args,
    ],
    {
      cwd,
      encoding: 'utf8',
      stdio: ['inherit', capture ? 'pipe' : 'inherit', 'inherit'],
      windowsHide: true,
    },
  )
}
const destination = fileURLToPath(new URL('../_build/npm/', import.meta.url))
/**
 * @need implementation: impl-npm-publish
 */
export function npmReadme(): string {
  const source = readFileSync(new URL('../README.md', import.meta.url), 'utf8')
  return publicReadme(source).replace(
    'src="docs/maker-ts.svg"',
    'src="https://lysander972.github.io/maker-ts/maker-ts.svg"',
  )
}

function pack(pkg: { name: string }) {
  const cwd = resolve(destination, pkg.name)
  mkdirSync(cwd, { recursive: true })
  writeFileSync(resolve(cwd, 'package.json'), JSON.stringify(pkg, null, 2) + '\n')
  writeFileSync(resolve(cwd, 'README.md'), npmReadme())
  copyFileSync('LICENSE', resolve(cwd, 'LICENSE'))
  copyFileSync('docs/gpl-3.0.txt', resolve(cwd, 'gpl-3.0.txt'))
  copyFileSync('templates/game/.maker/vendor/LICENSE', resolve(cwd, notices[0]!))
  copyFileSync('docs/typescript-to-lua-license.txt', resolve(cwd, notices[1]!))
  copyFileSync('templates/game/.maker/vendor/THIRD_PARTY_NOTICES.md', resolve(cwd, notices[2]!))
  return cwd
}
/**
 * @format-exempt esbuild 的 onLoad 接口要求用 RegExp 筛选 TypeScript 文件。
 * @need implementation: impl-npm-publish
 */
async function compile(cwd: string) {
  copyFileSync('node_modules/ts-java-rules/LICENSE', resolve(cwd, 'ts-java-rules-license.txt'))
  for (const name of data)
    cpSync(name, resolve(cwd, name), {
      recursive: true,
      filter: (file) => {
        if (['node_modules', '.git'].includes(basename(file))) return false
        const path = relative('templates/game/.maker', file).replaceAll('\\', '/')
        return !path.includes('/') &&
          path.endsWith('.ts') &&
          !['environment.ts', 'test.ts'].includes(path)
          ? false
          : !['vendor/maker.bundle.map', 'node_modules', '.git'].includes(path)
      },
    })
  copyFileSync('templates/game/.gitignore', resolve(cwd, 'templates/game/gitignore.txt'))
  for (const target of platforms) {
    const [os, cpu] = target.split('-')
    await build({
      entryPoints: { [target]: 'bin/maker-ts.ts' },
      outdir: cwd,
      splitting: true,
      chunkNames: 'chunks/[name]-[hash]',
      outExtension: { '.js': '.mjs' },
      format: 'esm',
      platform: 'node',
      target: 'node24',
      bundle: true,
      packages: 'external',
      alias: { 'ts-java-rules': fileURLToPath(import.meta.resolve('ts-java-rules')) },
      minify: true,
      define: {
        'process.platform': JSON.stringify(os),
        'process.arch': JSON.stringify(cpu),
        'process.versions.bun': 'undefined',
      },
      plugins: [
        {
          name: 'workspace-files',
          setup(builder) {
            builder.onLoad({ filter: /[.]ts$/ }, ({ path }) => {
              const file = relative('.', path).replaceAll('\\', '/')
              const contents = readFileSync(path, 'utf8').replaceAll(
                'import.meta.url',
                'new URL(' + JSON.stringify('../' + file) + ',import.meta.url).href',
              )
              return {
                contents:
                  file === 'src/workspace/ProjectScaffolder.ts'
                    ? contents.replace(
                        "this.read('templates/game/' + path)",
                        "this.read('templates/game/' + (path === '.gitignore' ? 'gitignore.txt' : path))",
                      )
                    : contents,
                loader: 'ts',
                resolveDir: dirname(path),
              }
            })
          },
        },
      ],
    })
  }
}
export const archive = manifest.name + '-' + manifest.version + '.tgz'

const versionUrl = registry + manifest.name + '/' + manifest.version
const receipt = resolve(destination, archive + '.published.json')
async function published() {
  const response = await fetch(versionUrl, {
    cache: 'no-store',
    signal: AbortSignal.timeout(15000),
  })
  if (response.status === 404) return false
  if (!response.ok) throw new Error('npm 版本查询失败 HTTP ' + String(response.status))
  const data = await response.json()
  if (data.name !== manifest.name || data.version !== manifest.version)
    throw new Error('npm 返回的包名或版本不匹配')
  return true
}
async function buildArchive() {
  await import('./build-maker.ts')
  const cwd = pack(manifest)
  rmSync(resolve(cwd, 'chunks'), { recursive: true, force: true })
  await compile(cwd)
  const outfile = resolve(cwd, 'npm-cli.mjs')
  buildSync({ entryPoints: ['bin/npm-cli.ts'], outfile, format: 'esm', platform: 'node' })
  chmodSync(outfile, 0o755)
  npm(cwd, ['pack', '--pack-destination', '..', '--silent'])
}
/**
 * @need implementation: impl-npm-publish
 */
export async function publishOnce(
  check: () => Promise<boolean>,
  accepted: () => boolean,
  upload: () => Promise<boolean>,
  wait: () => Promise<void> = () => delay(10_000),
) {
  if (!accepted()) {
    if (await check()) return 'published'
    if (!(await upload())) return 'pending'
  }
  for (let attempt = 0; attempt <= 30; attempt++) {
    if (attempt > 0) await wait()
    if (await check()) return 'published'
  }
  throw new Error('npm 已接受发布，官方版本仍不可查。再次运行只会查询状态。' + versionUrl)
}

interface StagedPackage {
  id: string
  packageName: string
  version: string
  shasum: string
}

export function releaseAction(interactive: boolean, token: boolean, staged: boolean) {
  if (staged) return interactive ? 'approve' : 'pending'
  return token || interactive ? 'publish' : 'stage'
}

async function uploadArchive(reuse: boolean): Promise<boolean> {
  mkdirSync(destination, { recursive: true })
  const auth: string[] = []
  const token = environment.hasNpmToken()
  if (token) {
    const config = resolve(destination, 'publish.npmrc')
    writeFileSync(config, '//registry.npmjs.org/:_authToken=${NPM_TOKEN}\n')
    auth.push('--userconfig=' + config)
  }
  const result = npm(destination, ['stage', 'list', manifest.name, '--json', ...auth], true)
  const packages: StagedPackage[] = JSON.parse(result)
  const staged = packages.find(
    (item) => item.packageName === manifest.name && item.version === manifest.version,
  )
  const action = releaseAction(
    Boolean(process.stdin.isTTY && process.stdout.isTTY),
    token,
    Boolean(staged),
  )
  if (staged) {
    console.log(manifest.name + '@' + manifest.version + ' 待批准，npm stage ID ' + staged.id)
    if (action === 'pending') return false
    const local = createHash('sha1')
      .update(readFileSync(resolve(destination, archive)))
      .digest('hex')
    if (local !== staged.shasum) throw new Error('待批准版本与本地发行包不一致')
    npm(destination, ['stage', 'approve', staged.id, ...auth])
  } else {
    if (!reuse) await buildArchive()
    else if (!existsSync(resolve(destination, archive))) throw new Error('缺少发行包 ' + archive)
    const args = ['publish', './' + archive, '--access', 'public', ...auth]
    if (action === 'stage') {
      npm(destination, ['stage', ...args])
      return false
    }
    npm(destination, args)
  }
  writeFileSync(
    receipt,
    JSON.stringify({ name: manifest.name, version: manifest.version, registry }) + '\n',
  )
  return true
}
if (import.meta.main) {
  const action = process.argv[2]
  if (action === 'publish') {
    const { values } = parseArgs({
      args: process.argv.slice(3),
      options: { archive: { type: 'boolean' } },
    })
    const result = await publishOnce(
      published,
      () => existsSync(receipt),
      () => uploadArchive(values.archive === true),
    )
    if (result === 'pending')
      console.log(
        manifest.name +
          '@' +
          manifest.version +
          ' 已上传待批准。在交互终端运行 pnpm run publish:npm 完成 npm 验证。',
      )
    else console.log(manifest.name + '@' + manifest.version + ' 已公开 ' + versionUrl)
  } else if (action === 'pack') await buildArchive()
  else if (action === 'target') {
    if (process.argv[3] !== process.platform + '-' + process.arch)
      throw new Error('请在 ' + process.argv[3] + ' 主机上运行此 AOT 编译预设')
  } else throw new Error('请使用 build:npm 或 publish:npm')
}
