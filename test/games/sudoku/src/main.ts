import Screen from './screen'
import { Board } from './board'
import { UI, type Button, type Page, type Widget } from 'maker/ui'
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

// @need implementation: impl-ts-game-cases
interface View {
  readonly page: Page
  readonly cells: readonly Button[]
  readonly digits: readonly Button[]
  readonly state: () => Board
}
// @need implementation: GAME_SUDOKU_IMPL
export class Game {
  private constructor() {}
  public static start(): View {
    UI.Init({ theme: 'default-dark' })
    let board: Board = new Board()
    const page = UI.LoadJSON(Screen, {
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
    for (let y: number = 0; y < 9; y++) {
      const row: Widget = UI.Panel({
        flexDirection: 'row',
        gap: 1,
        flexGrow: 1,
        flexBasis: 0,
        minHeight: 0,
        width: '100%',
        marginBottom: y % 3 === 2 && y < 8 ? 2 : 0,
      })
      page.Find('grid').AddChild(row)
      for (let x: number = 0; x < 9; x++) {
        const index: number = y * 9 + x
        const cell: Button = UI.Button({
          flexGrow: 1,
          flexBasis: 0,
          minWidth: 0,
          height: '100%',
          borderRadius: 1,
          textColor: '#142f52',
          fontSize: 17,
          padding: 0,
          size: 'xs',
          marginRight: x % 3 === 2 && x < 8 ? 2 : 0,
        })
        cell.OnEvent('click', (): void => {
          board.select(index)
          paint()
        })
        cells.push(cell)
        row.AddChild(cell)
      }
    }
    for (let n: number = 1; n <= 9; n++) {
      const value: number = n
      const key: Button = UI.Button({
        text: String(value),
        width: 92,
        height: 42,
        padding: 0,
        fontSize: 18,
        borderRadius: 10,
        backgroundColor: '#2762ae',
        textColor: '#ffffff',
      })
      key.OnEvent('click', (): void => {
        board.enter(value)
        paint()
      })
      digits.push(key)
      page.Find('digits').AddChild(key)
    }
    UI.SetRoot(page.GetRoot())
    paint()
    SubscribeToEvent('Update', (): void => {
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
