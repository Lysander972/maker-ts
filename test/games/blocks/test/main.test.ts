import assert from 'node:assert/strict'
import { test } from 'node:test'
import { Board } from '../src/board.js'

// @need verification: GAME_BLOCKS_TEST
test('星屿落块初始状态', () => {
  const board = new Board()
  assert.equal(board.stats(), '消行  0')
})
