import { Game as Demo } from '../src/main.js'
import { log, LOG_INFO, SubscribeToEvent } from 'maker'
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
  private constructor() {}
  public static start(): void {
    const view: ReturnType<typeof Demo.start> = Demo.start()
    const pad: MakerRuntimeWidget = view.page.Find('pad')
    const original: string = view.page.Find('hint').GetText()
    view.page.Find('play').OnClick()
    view.down(Game.touch(100, 100), pad)
    view.up(Game.touch(100, 100), pad)
    if (view.state().color(4) !== '#64e1e3') return
    view.down(Game.touch(100, 0), pad)
    view.up(Game.touch(100, 100), pad)
    if (view.state().color(91) !== '#64e1e3') return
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
