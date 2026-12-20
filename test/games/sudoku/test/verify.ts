import { Game as Demo } from '../src/main.js'
import { log, LOG_INFO } from 'maker'
// @need verification: verification-ts-game-cases

export class Game {
  private static click(buttons: readonly MakerRuntimeButton[], index: number): void {
    let n: number = 0
    for (const button of buttons) {
      if (n === index) {
        button.OnClick()
        return
      }
      n++
    }
    throw new Error('按钮不存在')
  }
  private constructor() {}
  public static start(): void {
    const view: ReturnType<typeof Demo.start> = Demo.start()
    const original: string = view.page.Find('hint').GetText()
    Game.click(view.cells, 3)
    Game.click(view.digits, 5)
    if (view.state().value(3) !== 6 || view.page.Find('stats').GetText() !== '剩余  50') return
    view.page.Find('reset').OnClick()
    if (view.page.Find('hint').GetText() !== original) return
    log.Write(LOG_INFO, 'PASS_sudoku')
  }
}
