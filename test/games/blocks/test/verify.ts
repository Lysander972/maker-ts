import { Game as Demo } from '../src/main.js'
import { log, LOG_INFO, SubscribeToEvent } from 'maker'
// @need verification: verification-ts-game-cases
export class Game {
  private constructor() {}
  public static start(): void {
    const view: ReturnType<typeof Demo.start> = Demo.start()
    const { keys, page } = view
    const original: string = page.Find('hint').GetText()
    page.Find('play').OnClick()
    keys[1]?.OnClick()
    if (view.state().color(4) !== '#64e1e3') return
    keys[4]?.OnClick()
    if (view.state().color(91) !== '#64e1e3') return
    page.Find('reset').OnClick()
    if (page.Find('hint').GetText() !== original) return
    page.Find('play').OnClick()
    SubscribeToEvent('PostUpdate', (): void => {
      if (view.state().playing() && view.state().color(3) !== '#64e1e3') {
        page.Find('play').OnClick()
        log.Write(LOG_INFO, 'PASS_blocks')
      }
    })
  }
}
