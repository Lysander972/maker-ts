import Screen from './screen'
import { Board } from './board'
import { UI, type Button, type Page } from 'maker/ui'
import {
  SubscribeToEvent,
  input,
  KEY_0,
  KEY_1,
  KEY_BACKSPACE,
  KEY_DELETE,
  KEY_DOWN,
  KEY_KP_0,
  KEY_KP_1,
  KEY_LEFT,
  KEY_R,
  KEY_RIGHT,
  KEY_UP,
} from 'maker'

/**
 * @need implementation: impl-ts-game-cases
 */
interface CellStyle extends MakerWidgetProps {
  readonly fontSize: number
}

interface View {
  readonly page: Page
  readonly cells: readonly Button[]
  readonly digits: readonly Button[]
  readonly state: () => Board
}
/**
 * @need implementation: GAME_SUDOKU_IMPL
 */
export class Game {
  private constructor() {}
  public static start(): View {
    UI.Init({ theme: 'default-dark', scale: UI.Scale.DESIGN_SHORT_SIDE(480) })
    let board: Board = new Board()
    const page: Page = UI.LoadJSON(Screen, {
      erase: (): void => {
        board.enter(0)
        paint()
      },
      reset: (): void => {
        board = new Board()
        paint()
      },
    })
    const cells: Button[] = []
    const digits: Button[] = []
    const paint: () => void = (): void => {
      page.Find('stats').SetText(board.stats())
      page.Find('hint').SetText(board.message())
      cells.forEach((cell: Button, i: number): void => {
        cell.SetBackgroundColor(board.color(i))
        const value: number = board.value(i)
        cell.SetText(value === 0 ? '' : String(value))
      })
    }
    for (let i: number = 0; i < 81; i++) {
      const index: number = i
      const cell: Button = UI.Button({
        position: 'absolute',
        minWidth: 0,
        minHeight: 0,
        padding: 0,
        paddingHorizontal: 0,
        borderWidth: 0,
        borderRadius: 1,
        boxShadow: false,
        variant: 'ghost',
        textColor: '#142f52',
        size: 'xs',
        fontWeight: 'bold',
      })
      cell.OnEvent('click', (): void => {
        board.select(index)
        paint()
      })
      cells.push(cell)
      page.Find('grid').AddChild(cell)
    }
    for (let n: number = 1; n <= 9; n++) {
      const value: number = n
      const key: Button = UI.Button({
        text: String(value),
        position: 'absolute',
        minWidth: 0,
        minHeight: 0,
        paddingHorizontal: 0,
        fontWeight: 'bold',
        padding: 0,
        fontSize: 21,
        borderRadius: 10,
        backgroundColor: '#2863be',
        textColor: '#ffffff',
      })
      key.OnEvent('click', (): void => {
        board.enter(value)
        paint()
      })
      digits.push(key)
      page.Find('digits').AddChild(key)
    }
    let viewportWidth: number = 0
    let viewportHeight: number = 0
    let pitch: number = 0
    const layout: () => void = (): void => {
      viewportWidth = UI.GetWidth()
      viewportHeight = UI.GetHeight()
      const wide: boolean = viewportWidth >= viewportHeight * 1.24
      const controls: number = wide
        ? Math.max(284, Math.min(340, Math.floor(viewportWidth * 0.42)))
        : viewportWidth - 32
      const rows: number = wide || viewportHeight >= 800 ? 3 : 1
      const keyHeight: number = rows === 3 ? 52 : 50
      const keypad: number = rows * keyHeight + (rows - 1) * 8
      const lower: number = keypad + 74
      const maxWidth: number = viewportWidth - 32 - (wide ? controls + 28 : 0)
      const compact: boolean = !wide && viewportHeight < 600
      const header: number = compact ? 70 : 106
      const maxHeight: number = viewportHeight - 32 - (wide ? 0 : header + 12 + lower)
      pitch = Math.floor(Math.min((maxWidth - 20) / 9, (maxHeight - 20) / 9))
      const width: number = pitch * 9 + 20
      const height: number = pitch * 9 + 20
      const left: number = Math.floor((maxWidth - width) / 2) + 16
      const top: number = wide
        ? Math.floor((viewportHeight - height) / 2)
        : 16 + header + Math.floor((maxHeight - height) / 2)
      const side: number = wide ? left + width + 28 : 16
      const space: number = wide
        ? (viewportHeight - 94 - lower) / 2
        : Math.min(52, (maxHeight - height) / 4)
      const heading: number = wide ? Math.floor(space) - 14 : top - header - Math.floor(space)
      const actions: number = wide ? heading + 122 : top + height + 12 + Math.floor(space)
      page.Find('surface').SetStyle({ left, top, width, height })
      page
        .Find('heading')
        .SetStyle({ left: side, top: heading, width: controls, height: compact ? 40 : 58 })
      page.Find('hint').SetStyle({
        left: side,
        top: heading + (compact ? 40 : 58),
        width: controls,
        height: compact ? 28 : 36,
      })
      page.Find('actions').SetStyle({ left: side, top: actions + keypad + 16, width: controls })
      page.Find('digits').SetStyle({ left: side, top: actions, width: controls, height: keypad })
      const columns: number = 9 / rows
      const keyWidth: number = (controls - 8 * (columns - 1)) / columns
      digits.forEach((key: Button, i: number): void => {
        key.SetStyle({
          left: (i % columns) * (keyWidth + 8),
          top: Math.floor(i / columns) * (keyHeight + 8),
          width: keyWidth,
          height: keyHeight,
        })
      })
      const offset: (i: number) => number = (i: number): number =>
        6 + i * pitch + Math.floor(i / 3) * 4
      cells.forEach((cell: Button, i: number): void => {
        const style: CellStyle = {
          left: offset(i % 9),
          top: offset(Math.floor(i / 9)),
          width: pitch - 2,
          height: pitch - 2,
          fontSize: Math.floor(pitch * 0.48),
        }
        cell.SetStyle(style)
      })
    }
    UI.SetRoot(page.GetRoot())
    layout()
    paint()
    SubscribeToEvent('Update', (): void => {
      if (UI.GetWidth() !== viewportWidth || UI.GetHeight() !== viewportHeight) layout()
      for (let n: number = 1; n <= 9; n++) {
        if (input.GetKeyPress(KEY_1 + (n - 1)) || input.GetKeyPress(KEY_KP_1 + (n - 1))) {
          board.enter(n)
          paint()
          return
        }
      }
      if (
        input.GetKeyPress(KEY_0) ||
        input.GetKeyPress(KEY_KP_0) ||
        input.GetKeyPress(KEY_BACKSPACE) ||
        input.GetKeyPress(KEY_DELETE)
      ) {
        board.enter(0)
        paint()
        return
      }
      if (input.GetKeyPress(KEY_LEFT)) board.step(-1, 0)
      else if (input.GetKeyPress(KEY_RIGHT)) board.step(1, 0)
      else if (input.GetKeyPress(KEY_UP)) board.step(0, -1)
      else if (input.GetKeyPress(KEY_DOWN)) board.step(0, 1)
      else if (input.GetKeyPress(KEY_R)) board = new Board()
      else return
      paint()
    })
    return { page, cells, digits, state: (): Board => board }
  }
}
