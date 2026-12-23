import assert from 'node:assert/strict'
import { test } from 'node:test'
import { Board } from '../src/board.js'

/**
 * @need verification: GAME_MERGE_TEST
 */
test('2048初始状态', () => {
  const board = new Board()
  assert.equal(board.stats(), '得分  0')
})

/**
 * @need verification: GAME_MERGE_TEST
 */
test('四个相同数字按移动方向两两合并，滑动轨迹与新增位置对应', () => {
  const board = new Board([2, 2, 2, 2, ...Array(12).fill(0)])
  board.move(-1)
  assert.deepEqual(board.motions, [
    { from: 3, to: 3 },
    { from: 2, to: 3 },
    { from: 1, to: 2 },
    { from: 0, to: 2 },
  ])
  assert.deepEqual(board.merged, [3, 2])
  assert.equal(board.value(3), 4)
  assert.equal(board.value(2), 4)
  assert.ok(!board.merged.includes(board.spawned))
  assert.ok([2, 4].includes(board.value(board.spawned)))
})

/**
 * @need verification: GAME_MERGE_TEST
 */
test('无效移动不新增数字，反向纵移不复用上次合并', () => {
  const board = new Board([4, 8, ...Array(14).fill(0)])
  board.move(4)
  assert.equal(board.spawned, -1)
  board.move(-4)
  assert.deepEqual(board.motions, [
    { from: 0, to: 12 },
    { from: 1, to: 13 },
  ])
  assert.deepEqual(board.merged, [])
})
