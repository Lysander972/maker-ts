import assert from 'node:assert/strict'
import { test } from 'node:test'
import { Board } from '../src/board.js'

/**
 * @need verification: GAME_SNAKE_TEST
 */
test('贪吃蛇初始状态', () => {
  const board = new Board()
  assert.equal(board.playing(), false)
})
