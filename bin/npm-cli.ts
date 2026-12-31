#!/usr/bin/env node
/**
 * @need implementation: impl-npm-publish
 */
import { existsSync, readFileSync, readdirSync, realpathSync } from 'node:fs'
import { setSourceMapsSupport } from 'node:module'

function manifest(file: string) {
  return JSON.parse(readFileSync(file, 'utf8'))
}

function fail(message: string): never {
  console.error(message + '。请运行 npm ci --include=dev')
  process.exit(1)
}

function installedPackages(directory: string): string[] {
  const packages: string[] = []
  for (const entry of readdirSync(directory, { withFileTypes: true })) {
    if (entry.name.startsWith('.') || entry.isFile()) continue
    const path = directory + '/' + entry.name
    if (entry.name.startsWith('@')) packages.push(...installedPackages(path))
    else {
      packages.push(path)
      if (existsSync(path + '/node_modules'))
        packages.push(...installedPackages(path + '/node_modules'))
    }
  }
  return packages
}

/**
 * @need implementation: impl-build-artifact-agents
 * @need implementation: impl-game-install
 */
function checkInstall() {
  const cli = 'node_modules/maker-ts'
  if (!existsSync(cli) || realpathSync(cli) !== import.meta.dirname)
    fail('请使用游戏工作区安装的 maker-ts')
  if (!existsSync('package-lock.json')) fail('游戏工作区缺少 package-lock.json')
  const { packages } = manifest('package-lock.json')
  const project = manifest('package.json')
  for (const group of ['dependencies', 'devDependencies'] as const) {
    const declared = { ...project[group] }
    const locked = { ...packages[''][group] }
    for (const name of new Set([...Object.keys(declared), ...Object.keys(locked)])) {
      if (declared[name] !== locked[name])
        fail('package.json 与 package-lock.json 的依赖声明不一致 ' + name + '，请先同步锁文件')
    }
  }
  const installed = new Set(installedPackages('node_modules'))
  for (const path of installed) {
    const expected = packages[path]
    if (!expected) fail('实际安装的 ' + path + ' 未登记在 package-lock.json')
    const file = path + '/package.json'
    if (!existsSync(file)) fail(path + ' 缺少 package.json')
    const actual = manifest(file).version
    if (actual !== expected.version)
      fail(path + ' 已安装 ' + actual + '，锁文件指定 ' + expected.version)
  }
  for (const path of Object.keys(packages)) {
    if (path.startsWith('node_modules/') && !packages[path].optional && !installed.has(path))
      fail('缺少 ' + path + '，锁文件指定 ' + packages[path].version)
  }
}

if (
  process.argv[2] !== 'init' &&
  (existsSync('node_modules/maker-ts') ||
    (existsSync('package.json') && manifest('package.json').maker))
)
  checkInstall()

const platform = process.platform + '-' + process.arch
/**
 * @need implementation: impl-cli-error-stack
 */
setSourceMapsSupport(true, { nodeModules: true })
await import('./' + platform + '.mjs')
