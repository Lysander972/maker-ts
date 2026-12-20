import { Game as Demo } from '../src/main.js'
import { log, LOG_INFO } from 'maker'
// @need verification: verification-ts-game-cases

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
  private static text(cells: readonly MakerRuntimeLabel[], index: number): string {
    let n: number = 0
    for (const cell of cells) {
      if (n === index) return cell.GetText()
      n++
    }
    throw new Error('格子不存在')
  }
  private constructor() {}
  public static start(): void {
    const view: ReturnType<typeof Demo.start> = Demo.start()
    const pad: MakerRuntimeWidget = view.page.Find('pad')
    const original: string = view.page.Find('hint').GetText()
    view.down(Game.touch(120, 80), pad)
    view.up(Game.touch(40, 80), pad)
    if (
      Game.text(view.cells, 4) !== '2' ||
      Game.text(view.cells, 8) !== '2' ||
      (Game.text(view.cells, 10) === '2' && Game.text(view.cells, 5) === '2')
    )
      return
    view.page.Find('reset').OnClick()
    if (view.page.Find('hint').GetText() !== original) return
    log.Write(LOG_INFO, 'PASS_merge')
  }
}
