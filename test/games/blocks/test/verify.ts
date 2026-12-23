import { UI } from 'maker/ui'
import { Game as Demo } from '../src/main.js'
import { log, LOG_INFO, SubscribeToEvent } from 'maker'
/**
 * @need verification: verification-ts-game-cases
 * @need verification: GAME_BLOCKS_TEST
 */
export class Game {
  private static mouse(x: number, y: number, buttons: number): MakerPointerEvent {
    return {
      type: 'mouse',
      pointerId: 1,
      pointerType: 'mouse',
      button: 0,
      buttons,
      x,
      y,
      pressure: 1,
      isPrimary: true,
      timestamp: 0,
      deltaX: 0,
      deltaY: 0,
    }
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
    if (height < Math.min(UI.GetWidth(), UI.GetHeight()) * 0.6) throw new Error('棋盘过小')
    const cells = view.cells
    if (cells.length !== 96) throw new Error('格数错误')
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
      const column = index % 8
      const row = Math.floor(index / 8)
      const pitch = first + 3
      if (Number(props.left) !== 8 + column * pitch || Number(props.top) !== 8 + row * pitch)
        throw new Error('行列不对齐')
    })
    const pad: MakerRuntimeWidget = view.page.Find('pad')
    const original: string = view.page.Find('hint').GetText()
    view.page.Find('play').OnClick()
    const step = first + 3
    view.move(Game.mouse(200, 160, 0), pad)
    view.move(Game.mouse(220, 160, 1), pad)
    if (view.state().color(3) !== '#64e1e3') throw new Error('悬停或从外部滑入误触')
    view.down(Game.mouse(100, 100, 1), pad)
    view.move(Game.mouse(100 + step, 100 + step, 1), pad)
    if (view.state().color(12) !== '#64e1e3' || view.state().color(3) === '#64e1e3')
      throw new Error('按住拖动未生效')
    view.up(Game.mouse(100 + step, 100 + step, 0), pad)
    view.move(Game.mouse(12, 218, 0), pad)
    if (view.state().color(12) !== '#64e1e3') throw new Error('松开后误触')
    view.down(Game.mouse(100, 100, 1), pad)
    view.move(Game.mouse(100 - step, 100, 1), pad)
    view.cancel(Game.mouse(100 - step, 100, 0), pad)
    view.move(Game.mouse(220, 200, 1), pad)
    if (view.state().color(11) !== '#64e1e3') throw new Error('取消后误触')
    view.down(Game.mouse(100, 100, 1), pad)
    view.up(Game.mouse(100, 100, 0), pad)
    if (view.state().color(12) !== '#64e1e3') throw new Error('轻点旋转未生效')
    view.page.Find('reset').OnClick()
    if (view.page.Find('hint').GetText() !== original) return
    view.page.Find('play').OnClick()
    SubscribeToEvent('PostUpdate', (): void => {
      if (view.state().playing() && view.state().color(3) !== '#64e1e3') {
        view.page.Find('play').OnClick()
        log.Write(LOG_INFO, 'PASS_blocks')
      }
    })
  }
}
