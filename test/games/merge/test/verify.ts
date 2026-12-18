import { Game as Demo } from '../src/main.js'
import { log, LOG_INFO } from 'maker'
// @need verification: verification-ts-game-cases
export class Game {
  private constructor() {}
  public static start(): void {
    const view: ReturnType<typeof Demo.start> = Demo.start()
    const { keys, page } = view
    const original: string = page.Find('hint').GetText()
    keys[0]?.OnClick()
    if (
      view.cells[4]?.GetText() !== '2' ||
      view.cells[8]?.GetText() !== '2' ||
      (view.cells[10]?.GetText() === '2' && view.cells[5]?.GetText() === '2')
    )
      return
    page.Find('reset').OnClick()
    if (page.Find('hint').GetText() !== original) return
    log.Write(LOG_INFO, 'PASS_merge')
  }
}
