import { copyFileSync, mkdirSync, writeFileSync } from 'node:fs'
import project from '../package.json' with { type: 'json' }

/**
 * @need implementation: impl-npm-publish
 */
export const manifest = {
  name: project.name,
  version: project.version,
  description: 'TypeScript and TSX toolchain for TapTap Maker',
  repository: 'git+https://github.com/Lysander972/maker-ts.git',
  os: ['win32'],
  cpu: ['x64'],
  bin: { 'maker-ts': 'maker-ts.exe' },
  files: [
    'maker-ts.exe',
    'maker-cli-license.txt',
    'typescript-to-lua-license.txt',
    'THIRD_PARTY_NOTICES.md',
  ],
}

if (import.meta.main) {
  if (process.platform !== 'win32' || process.arch !== 'x64')
    throw new Error('请在 Windows x64 上打包 maker-ts.exe')
  mkdirSync('_build/npm', { recursive: true })
  writeFileSync('_build/npm/package.json', JSON.stringify(manifest, null, 2) + '\n')
  copyFileSync('_build/maker-ts.exe', '_build/npm/maker-ts.exe')
  copyFileSync('templates/game/.maker/vendor/LICENSE', '_build/npm/maker-cli-license.txt')
  copyFileSync('docs/typescript-to-lua-license.txt', '_build/npm/typescript-to-lua-license.txt')
  copyFileSync(
    'templates/game/.maker/vendor/THIRD_PARTY_NOTICES.md',
    '_build/npm/THIRD_PARTY_NOTICES.md',
  )
}
