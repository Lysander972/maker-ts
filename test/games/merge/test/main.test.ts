import assert from 'node:assert/strict'
import { test } from 'node:test'
import { Board } from '../src/board.js'

// @need verification: GAME_MERGE_TEST
test('2048初始状态', () => {
  const board = new Board()
  assert.equal(board.stats(), '得分  0')
})
