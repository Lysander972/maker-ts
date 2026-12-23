import assert from 'node:assert/strict'
import { test } from 'node:test'
import { Board } from '../src/board.js'

/**
 * @need verification: GAME_SUDOKU_TEST
 */
test('数独初始状态', () => {
  const board = new Board()
  assert.equal(board.stats(), '剩余  51')
})
