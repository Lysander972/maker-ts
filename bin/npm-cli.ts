#!/usr/bin/env node
/**
 * @need implementation: impl-npm-publish
 */
const platform = process.platform + '-' + process.arch
await import('./' + platform + '.mjs')
