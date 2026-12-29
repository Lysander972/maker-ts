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

/**
 * @need verification: GAME_SUDOKU_TEST
 * @need verification: verification-game-install
 */
test('按行、列、宫拒绝冲突，保留已填数字，擦除后恢复空格', () => {
  const board = new Board()
  for (const [index, digit] of [
    [2, 7],
    [3, 4],
    [2, 6],
  ] as const) {
    board.select(index)
    board.enter(digit)
    assert.equal(board.value(index), 0)
    assert.equal(board.message(), '行、列或宫内已有 ' + digit)
    assert.equal(board.stats(), '剩余  51')
  }
  board.select(2)
  board.enter(4)
  board.enter(7)
  assert.equal(board.value(2), 4)
  assert.equal(board.stats(), '剩余  50')
  board.enter(0)
  assert.equal(board.value(2), 0)
  assert.equal(board.stats(), '剩余  51')
})
