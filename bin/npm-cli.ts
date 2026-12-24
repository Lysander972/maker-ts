#!/usr/bin/env node
import { pathToFileURL } from 'node:url'
import { createRequire } from 'node:module'
const platform = process.platform + '-' + process.arch
const file = createRequire(import.meta.url).resolve('maker-ts-' + platform + '/maker-ts.mjs')
process.argv[1] = file
await import(pathToFileURL(file).href)
