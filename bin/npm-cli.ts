#!/usr/bin/env node
/**
 * @need implementation: impl-npm-publish
 */
import { existsSync, readFileSync } from 'node:fs'
import { resolve } from 'node:path'

/**
 * @need implementation: impl-build-artifact-agents
 */
if (import.meta.dirname === resolve('node_modules/maker-ts') && existsSync('package-lock.json')) {
  const lock = JSON.parse(readFileSync('package-lock.json', 'utf8'))
  const expected = lock.packages['node_modules/maker-ts'].version
  const installed = JSON.parse(
    readFileSync(new URL('./package.json', import.meta.url), 'utf8'),
  ).version
  if (installed !== expected) {
    console.error(
      '工作区已安装 maker-ts ' +
        installed +
        '，锁文件指定 ' +
        expected +
        '。请运行 npm ci --include=dev',
    )
    process.exit(1)
  }
}

const platform = process.platform + '-' + process.arch
await import('./' + platform + '.mjs')
