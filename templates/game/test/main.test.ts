import assert from 'node:assert/strict'
import { test } from 'node:test'
import { Game } from '../src/main.ts'

/**
 * @need verification: GAME_ENTRY_TEST
 */
test('GAME_ENTRY_TEST starts the game entry point', () => {
  assert.doesNotThrow(() => Game.start())
})
