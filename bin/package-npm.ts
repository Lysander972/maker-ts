import { execFileSync } from 'node:child_process'
import { environment } from '../templates/game/.maker/environment.ts'
import { build, buildSync } from 'esbuild'
import {
  chmodSync,
  copyFileSync,
  existsSync,
  mkdirSync,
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
const {
  typescript,
  'typescript-to-lua': tstl,
  luaparse,
  '@likec4/language-server': likec4,
} = project.devDependencies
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
export const platforms = ['win32-x64', 'linux-x64', 'darwin-arm64'].map((target) => {
  const [os, cpu] = target.split('-')
  const binary = 'maker-ts.mjs'
  return {
    target,
    binary,
    package: {
      ...common,
      name: project.name + '-' + target,
      os: [os!],
      cpu: [cpu!],
      dependencies: {
        ...runtime,
        ...rulesPackage.dependencies,
        typescript,
        'typescript-to-lua': tstl,
        luaparse,
        '@likec4/language-server': likec4,
      },
      files: [binary, ...data, 'ts-java-rules-license.txt', ...notices],
    },
  }
})
export const manifest = {
  ...common,
  name: project.name,
  bin: { 'maker-ts': 'npm-cli.mjs' },
  files: ['npm-cli.mjs', ...notices],
  optionalDependencies: Object.fromEntries(platforms.map((p) => [p.package.name, project.version])),
}
function npm(cwd: string, args: string[]) {
  const npmCli = environment.npmCli()
  execFileSync(process.execPath, [npmCli, '--registry=' + registry, ...args], {
    cwd,
    stdio: 'inherit',
    windowsHide: true,
  })
}
const destination = fileURLToPath(new URL('../_build/npm/', import.meta.url))
function pack(pkg: { name: string }) {
  const cwd = resolve(destination, pkg.name)
  mkdirSync(cwd, { recursive: true })
  writeFileSync(resolve(cwd, 'package.json'), JSON.stringify(pkg, null, 2) + '\n')
  copyFileSync('templates/game/.maker/vendor/LICENSE', resolve(cwd, notices[0]!))
  copyFileSync('docs/typescript-to-lua-license.txt', resolve(cwd, notices[1]!))
  copyFileSync('templates/game/.maker/vendor/THIRD_PARTY_NOTICES.md', resolve(cwd, notices[2]!))
  return cwd
}
/**
 * @format-exempt esbuild 的 onLoad 接口要求用 RegExp 筛选 TypeScript 文件。
 * @need implementation: impl-npm-publish
 */
async function compile(p: {
  package: { name: string; os: string[]; cpu: string[] }
  binary: string
}) {
  const cwd = pack(p.package)
  copyFileSync('node_modules/ts-java-rules/LICENSE', resolve(cwd, 'ts-java-rules-license.txt'))
  for (const name of data)
    cpSync(name, resolve(cwd, name), {
      recursive: true,
      filter: (file) => {
        if (['node_modules', '.git'].includes(basename(file))) return false
        const path = relative('templates/game/.maker', file).replaceAll('\\', '/')
        return !path.includes('/') && path.endsWith('.ts')
          ? false
          : !['vendor/maker.bundle.map', 'node_modules', '.git'].includes(path)
      },
    })
  copyFileSync('templates/game/.gitignore', resolve(cwd, 'templates/game/gitignore.txt'))
  await build({
    entryPoints: ['bin/maker-ts.ts'],
    outfile: resolve(cwd, p.binary),
    format: 'esm',
    platform: 'node',
    target: 'node24',
    bundle: true,
    packages: 'external',
    alias: { 'ts-java-rules': fileURLToPath(import.meta.resolve('ts-java-rules')) },
    minify: true,
    define: {
      'process.platform': JSON.stringify(p.package.os[0]),
      'process.arch': JSON.stringify(p.package.cpu[0]),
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
              'new URL(' + JSON.stringify(file) + ',import.meta.url).href',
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
export const archives = [...platforms.map((p) => p.package), manifest].map(
  (p) => p.name + '-' + p.version + '.tgz',
)
if (import.meta.main) {
  const action = process.argv[2]
  if (action === 'publish') {
    for (const file of archives)
      if (!existsSync(resolve(destination, file))) throw new Error('缺少发行包 ' + file)
    for (const file of archives) npm(destination, ['publish', './' + file, '--access', 'public'])
  } else if (action === 'pack') {
    for (const { name } of [...platforms.map((p) => p.package), manifest])
      npm(resolve(destination, name), ['pack', '--pack-destination', '..'])
  } else if (action === 'prepare') {
    mkdirSync(destination, { recursive: true })
    writeFileSync(
      resolve(destination, 'package.json'),
      JSON.stringify({
        private: true,
        scripts: {
          'pack:local': 'node ../../bin/package-npm.ts pack',
          'publish:local': 'node ../../bin/package-npm.ts publish',
        },
      }),
    )
    for (const p of platforms) await compile(p)
    const cwd = pack(manifest)
    const outfile = resolve(cwd, 'npm-cli.mjs')
    buildSync({ entryPoints: ['bin/npm-cli.ts'], outfile, format: 'esm', platform: 'node' })
    chmodSync(outfile, 0o755)
  } else if (action === 'target') {
    if (process.argv[3] !== process.platform + '-' + process.arch)
      throw new Error('请在 ' + process.argv[3] + ' 主机上运行此 AOT 编译预设')
  } else throw new Error('请使用 build:npm 或 publish:npm')
}
