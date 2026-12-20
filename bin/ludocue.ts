#!/usr/bin/env node
// @need implementation: impl-public-site
import 'tsx/esm'
const { Main } = await import('../src/bootstrap/main.ts')
process.exitCode = await Main.run(process.argv.slice(2))
