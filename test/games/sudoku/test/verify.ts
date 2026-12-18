import { Game as Demo } from '../src/main.js'
import { log, LOG_INFO } from 'maker'
// @need verification: verification-ts-game-cases
export class Game {
  private constructor() {}
  public static start(): void {
    const view: ReturnType<typeof Demo.start> = Demo.start()
    const { keys, page } = view
    const original: string = page.Find('hint').GetText()
    view.cells[3]?.OnClick()
    keys[5]?.OnClick()
    if (view.state().value(3) !== 6 || page.Find('stats').GetText() !== '剩余  50') return
    page.Find('reset').OnClick()
    if (page.Find('hint').GetText() !== original) return
    log.Write(LOG_INFO, 'PASS_sudoku')
  }
}
