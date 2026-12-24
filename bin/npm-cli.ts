#!/usr/bin/env node
import { spawnSync } from 'node:child_process'
import { createRequire } from 'node:module'
const platform = process.platform + '-' + process.arch
const binary = 'maker-ts' + (process.platform === 'win32' ? '.exe' : '')
const file = createRequire(import.meta.url).resolve('maker-ts-' + platform + '/' + binary)
const result = spawnSync(file, [...process.argv.slice(2)], { stdio: 'inherit', windowsHide: true })
if (result.error) throw result.error
if (result.signal) process.kill(process.pid, result.signal)
else process.exitCode = result.status
