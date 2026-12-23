import { UI } from 'maker/ui'
import { Game as Demo } from '../src/main.js'
import { log, LOG_INFO, SubscribeToEvent, time } from 'maker'
/**
 * @need verification: verification-ts-game-cases
 * @need verification: GAME_MERGE_TEST
 */
export class Game {
  private static touch(x: number, y: number): MakerPointerEvent {
    return {
      type: 'touch',
      pointerId: 1,
      pointerType: 'touch',
      button: 0,
      buttons: 1,
      x,
      y,
      pressure: 1,
      isPrimary: true,
      timestamp: 0,
      deltaX: 0,
      deltaY: 0,
    }
  }
  private static label(cells: readonly MakerRuntimeLabel[], index: number): MakerRuntimeLabel {
    let n: number = 0
    for (const cell of cells) {
      if (n === index) return cell
      n++
    }
    throw new Error('格子不存在')
  }
  private constructor() {}
  public static start(): void {
    const view: ReturnType<typeof Demo.start> = Demo.start()
    const surface = view.page.Find('surface').props
    const width = Number(surface.width)
    const height = Number(surface.height)
    for (const panel of [
      surface,
      view.page.Find('heading').props,
      view.page.Find('actions').props,
      view.page.Find('hint').props,
    ]) {
      if (
        Number(panel.left) < 0 ||
        Number(panel.top) < 0 ||
        Number(panel.left) + Number(panel.width) > UI.GetWidth() ||
        Number(panel.top) + Number(panel.height) > UI.GetHeight()
      )
        throw new Error('控件超出视口')
    }
    if (Math.min(width, height) < Math.min(UI.GetWidth(), UI.GetHeight()) * 0.48)
      throw new Error('棋盘过小')
    const cells = view.slots
    if (cells.length !== 16) throw new Error('格数错误')
    let first: number = 0
    cells.forEach((cell: MakerRuntimeWidget, index: number): void => {
      const props = cell.props
      const size = Number(props.width)
      if (index === 0) first = size
      if (
        size !== first ||
        size !== Number(props.height) ||
        Number(props.left) < 0 ||
        Number(props.top) < 0 ||
        Number(props.left) + size > width ||
        Number(props.top) + size > height
      )
        throw new Error('格子尺寸或边界错误')
      const column = index % 4
      const row = Math.floor(index / 4)
      const pitch = first + 8
      if (Number(props.left) !== 14 + column * pitch || Number(props.top) !== 14 + row * pitch)
        throw new Error('行列不对齐')
    })
    const pad: MakerRuntimeWidget = view.page.Find('pad')
    const original: string = view.page.Find('hint').GetText()
    const tile = Game.label(view.cells, 5)
    const start = Number(tile.props.left)
    const finish = Number(view.slots[4]!.props.left)
    let frame: number = 0
    let moved: boolean = false
    let seconds: number = 0
    let finished: boolean = false
    SubscribeToEvent('PostUpdate', (): void => {
      if (finished) return
      frame++
      if (frame === 12) {
        view.down(Game.touch(120, 80), pad)
        view.up(Game.touch(40, 80), pad)
      }
      if (frame <= 12) return
      seconds += time.GetTimeStep()
      const left = Number(tile.props.left)
      if (left > finish && left < start) moved = true
      if (seconds < 0.27) return
      finished = true
      if (
        !moved ||
        Game.label(view.cells, 4).GetText() !== '2' ||
        Game.label(view.cells, 8).GetText() !== '2'
      )
        throw new Error('数字没有滑动到目标')
      view.page.Find('reset').OnClick()
      if (
        view.page.Find('hint').GetText() !== original ||
        tile.GetText() !== '2' ||
        Number(tile.props.left) !== start
      )
        throw new Error('重开未恢复')
      log.Write(LOG_INFO, 'PASS_merge')
    })
  }
}
