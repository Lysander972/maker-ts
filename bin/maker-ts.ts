#!/usr/bin/env node
// @need implementation: impl-public-site
// @need implementation: impl-bun-aot
if (!process.versions.bun) (await import('tsx/esm/api')).register()
const { Main } = await import('../src/bootstrap/main.ts')
process.exitCode = await Main.run(process.argv.slice(2))
