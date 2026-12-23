import { UI } from 'maker/ui'
import { Game as Demo } from '../src/main.js'
import { log, LOG_INFO } from 'maker'
/**
 * @need verification: verification-ts-game-cases
 * @need verification: GAME_SUDOKU_TEST
 */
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
    const surface = view.page.Find('surface').props
    const width = Number(surface.width)
    const height = Number(surface.height)
    for (const panel of [
      surface,
      view.page.Find('heading').props,
      view.page.Find('actions').props,
      view.page.Find('hint').props,
      view.page.Find('digits').props,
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
    const cells = view.cells
    if (cells.length !== 81) throw new Error('格数错误')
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
      const column = index % 9
      const row = Math.floor(index / 9)
      const pitch = first + 2
      if (
        Number(props.left) !== 6 + column * pitch + Math.floor(column / 3) * 4 ||
        Number(props.top) !== 6 + row * pitch + Math.floor(row / 3) * 4
      )
        throw new Error('行列不对齐')
    })
    const keys = view.page.Find('digits').props
    if (view.digits.length !== 9) throw new Error('数字键数量错误')
    for (const key of view.digits) {
      if (
        Number(key.props.left) + Number(key.props.width) > Number(keys.width) + 0.001 ||
        Number(key.props.top) + Number(key.props.height) > Number(keys.height)
      )
        throw new Error('数字键越界')
    }
    const original: string = view.page.Find('hint').GetText()
    Game.click(view.cells, 3)
    Game.click(view.digits, 5)
    if (view.state().value(3) !== 6 || view.page.Find('stats').GetText() !== '剩余  50') return
    view.page.Find('reset').OnClick()
    if (view.page.Find('hint').GetText() !== original) return
    log.Write(LOG_INFO, 'PASS_sudoku')
  }
}
