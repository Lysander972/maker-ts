import { UI } from 'maker/ui'
import { Game as Demo } from '../src/main.js'
import { Log, LogLevel } from 'maker'
/**
 * @need verification: verification-ts-game-cases
 * @need verification: GAME_SUDOKU_TEST
 * @need verification: verification-game-install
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
    const hint = view.page.Find('hint')
    const stats = view.page.Find('stats')
    const conflict = (index: number, digit: number, reason: string): void => {
      Game.click(view.cells, index)
      Game.click(view.digits, digit - 1)
      if (view.state().value(index) !== 0 || stats.GetText() !== '剩余  51')
        throw new Error(reason + '冲突改变了棋盘')
      if (hint.GetText() !== '行、列或宫内已有 ' + String(digit))
        throw new Error(reason + '冲突提示错误')
      Log.instance.Write(
        LogLevel.LOG_INFO,
        reason + '冲突 ' + hint.GetText() + ' ' + stats.GetText(),
      )
    }
    conflict(2, 7, '行')
    conflict(3, 4, '列')
    conflict(2, 6, '宫')
    Game.click(view.digits, 3)
    if (view.state().value(2) !== 4 || stats.GetText() !== '剩余  50') throw new Error('填数失败')
    Game.click(view.digits, 6)
    if (view.state().value(2) !== 4 || stats.GetText() !== '剩余  50')
      throw new Error('冲突覆盖了原值')
    view.page.Find('erase').OnClick()
    if (view.state().value(2) !== 0 || stats.GetText() !== '剩余  51') throw new Error('擦除失败')
    Log.instance.Write(LogLevel.LOG_INFO, '填入 4，冲突保留原值，擦除后' + stats.GetText())
    const answer =
      '534678912672195348198342567859761423426853791713924856961537284287419635345286179'
    for (let i = 0; i < 81; i++) {
      if (view.state().value(i) !== 0) continue
      Game.click(view.cells, i)
      Game.click(view.digits, Number(answer.charAt(i)) - 1)
      if (view.state().value(i) !== Number(answer.charAt(i)))
        throw new Error('填数失败 ' + String(i))
    }
    if (stats.GetText() !== '剩余  0' || hint.GetText() !== '全部正确，解题成功！')
      throw new Error('完成状态错误')
    Log.instance.Write(LogLevel.LOG_INFO, stats.GetText() + ' ' + hint.GetText())
    view.page.Find('reset').OnClick()
    if (hint.GetText() !== original || stats.GetText() !== '剩余  51') throw new Error('重开失败')
    Log.instance.Write(LogLevel.LOG_INFO, '重开后' + stats.GetText())
    Log.instance.Write(LogLevel.LOG_INFO, 'PASS_sudoku')
  }
}
