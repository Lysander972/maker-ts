import { execFileSync } from 'node:child_process'
import { environment } from '../templates/game/.maker/environment.ts'
import { buildSync } from 'esbuild'
import { chmodSync, copyFileSync, existsSync, mkdirSync, writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { resolve } from 'node:path'
import project from '../package.json' with { type: 'json' }

/**
 * @need implementation: impl-npm-publish
 */
const notices = ['maker-cli-license.txt', 'typescript-to-lua-license.txt', 'THIRD_PARTY_NOTICES.md']
const common = {
  version: project.version,
  description: 'TypeScript and TSX toolchain for TapTap Maker',
  repository: 'git+https://github.com/Lysander972/maker-ts.git',
}
export const platforms = ['win32-x64', 'linux-x64', 'darwin-arm64'].map((target) => {
  const [os, cpu] = target.split('-')
  const binary = os === 'win32' ? 'maker-ts.exe' : 'maker-ts'
  return {
    target,
    binary,
    package: {
      ...common,
      name: project.name + '-' + target,
      os: [os],
      cpu: [cpu],
      files: [binary, ...notices],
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
  execFileSync(process.execPath, [npmCli, ...args], { cwd, stdio: 'inherit', windowsHide: true })
}
const destination = fileURLToPath(new URL('../_build/npm/', import.meta.url))
function pack(data: { name: string }, source: string, executable: string) {
  const cwd = resolve(destination, data.name)
  mkdirSync(cwd, { recursive: true })
  writeFileSync(resolve(cwd, 'package.json'), JSON.stringify(data, null, 2) + '\n')
  if (data === manifest)
    buildSync({
      entryPoints: [source],
      outfile: resolve(cwd, executable),
      format: 'esm',
      platform: 'node',
    })
  else copyFileSync(source, resolve(cwd, executable))
  chmodSync(resolve(cwd, executable), 0o755)
  copyFileSync('templates/game/.maker/vendor/LICENSE', resolve(cwd, notices[0]!))
  copyFileSync('docs/typescript-to-lua-license.txt', resolve(cwd, notices[1]!))
  copyFileSync('templates/game/.maker/vendor/THIRD_PARTY_NOTICES.md', resolve(cwd, notices[2]!))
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
  } else {
    const host = process.platform + '-' + process.arch
    const current = platforms.find((p) => p.target === host)
    if (!current) throw new Error('没有该平台的编译预设 ' + host)
    if (action === 'target') {
      if (process.argv[3] !== host)
        throw new Error('请在 ' + process.argv[3] + ' 主机上运行此 AOT 编译预设，当前为 ' + host)
    } else if (action === 'pack') {
      for (const name of [current.package.name, manifest.name])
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
      pack(current.package, '_build/' + current.binary, current.binary)
      pack(manifest, 'bin/npm-cli.ts', 'npm-cli.mjs')
    } else throw new Error('请使用 build:npm 或 publish:npm')
  }
}
