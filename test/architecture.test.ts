import assert from 'node:assert/strict'
import { test } from 'node:test'
import manifest from '../package.json' with { type: 'json' }
import { Main } from '../src/bootstrap/main.ts'

/**
 * @need verification: verification-maker-c4-architecture
 */
test('architecture is routed through requirements-trace', async () => {
  assert.deepEqual(manifest.bin, { 'maker-ts': 'bin/maker-ts.ts' })
  assert.equal(await Main.run(['architecture']), 0)
})
