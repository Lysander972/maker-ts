import assert from 'node:assert/strict'
import { test } from 'node:test'
import { Board } from '../src/board.js'

/**
 * @need verification: GAME_BLOCKS_TEST
 */
test('方块消行初始状态', () => {
  const board = new Board()
  assert.equal(board.stats(), '消行  0')
})

/**
 * @need verification: GAME_BLOCKS_TEST
 */
test('落点预览随平移与旋转改变，和直落结果一致', () => {
  const field: number[] = Array(96).fill(0)
  const board = new Board(field)
  assert.deepEqual(board.landing(), [83, 91, 92])
  board.toggle()
  board.slide(-1)
  board.rotate()
  const target = board.landing()
  assert.deepEqual(target, [83, 82, 90])
  assert.ok(field.every((n) => n === 0))
  board.drop()
  for (const i of target) assert.equal(field[i], 2)
})
