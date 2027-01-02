import Screen from './screen'
import { Board } from './board'
import { UI, type Button, type Page } from 'maker/ui'
import { Events, Input, Key } from 'maker'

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
  private board: Board = new Board()
  private viewportWidth: number = 0
  private viewportHeight: number = 0
  private pitch: number = 0
  private constructor() {}
  public static start(): View {
    UI.Init({ theme: 'default-dark', scale: UI.Scale.DESIGN_SHORT_SIDE(480) })
    const game: Game = new Game()
    const page: Page = UI.LoadJSON(Screen, {
      erase: (): void => {
        game.board.enter(0)
        paint()
      },
      reset: (): void => {
        game.board = new Board()
        paint()
      },
    })
    const cells: Button[] = []
    const digits: Button[] = []
    const paint = (): void => {
      page.Find('stats').SetText(game.board.stats())
      page.Find('hint').SetText(game.board.message())
      cells.forEach((cell: Button, i: number): void => {
        cell.SetBackgroundColor(game.board.color(i))
        const value: number = game.board.value(i)
        cell.SetText(value === 0 ? '' : String(value))
      })
    }
    for (let i: number = 0; i < 81; i += 1) {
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
        game.board.select(index)
        paint()
      })
      cells.push(cell)
      page.Find('grid').AddChild(cell)
    }
    for (let n: number = 1; n <= 9; n += 1) {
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
        game.board.enter(value)
        paint()
      })
      digits.push(key)
      page.Find('digits').AddChild(key)
    }
    const layout = (): void => {
      game.viewportWidth = UI.GetWidth()
      game.viewportHeight = UI.GetHeight()
      const wide: boolean = game.viewportWidth >= game.viewportHeight * 1.24
      const controls: number = wide
        ? Math.max(284, Math.min(340, Math.floor(game.viewportWidth * 0.42)))
        : game.viewportWidth - 32
      const rows: number = wide || game.viewportHeight >= 800 ? 3 : 1
      const keyHeight: number = rows === 3 ? 52 : 50
      const keypad: number = rows * keyHeight + (rows - 1) * 8
      const lower: number = keypad + 74
      const maxWidth: number = game.viewportWidth - 32 - (wide ? controls + 28 : 0)
      const compact: boolean = !wide && game.viewportHeight < 600
      const header: number = compact ? 70 : 106
      const maxHeight: number = game.viewportHeight - 32 - (wide ? 0 : header + 12 + lower)
      game.pitch = Math.floor(Math.min((maxWidth - 20) / 9, (maxHeight - 20) / 9))
      const width: number = game.pitch * 9 + 20
      const height: number = game.pitch * 9 + 20
      const left: number = Math.floor((maxWidth - width) / 2) + 16
      const top: number = wide
        ? Math.floor((game.viewportHeight - height) / 2)
        : 16 + header + Math.floor((maxHeight - height) / 2)
      const side: number = wide ? left + width + 28 : 16
      const space: number = wide
        ? (game.viewportHeight - 94 - lower) / 2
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
      const offset = (i: number): number => 6 + i * game.pitch + Math.floor(i / 3) * 4
      cells.forEach((cell: Button, i: number): void => {
        const style: CellStyle = {
          left: offset(i % 9),
          top: offset(Math.floor(i / 9)),
          width: game.pitch - 2,
          height: game.pitch - 2,
          fontSize: Math.floor(game.pitch * 0.48),
        }
        cell.SetStyle(style)
      })
    }
    UI.SetRoot(page.GetRoot())
    layout()
    paint()
    Events.SubscribeToEvent('Update', (): void => {
      if (UI.GetWidth() !== game.viewportWidth || UI.GetHeight() !== game.viewportHeight) layout()
      for (let n: number = 1; n <= 9; n += 1) {
        if (
          Input.instance.GetKeyPress(Key.KEY_1 + (n - 1)) ||
          Input.instance.GetKeyPress(Key.KEY_KP_1 + (n - 1))
        ) {
          game.board.enter(n)
          paint()
          return
        }
      }
      if (
        Input.instance.GetKeyPress(Key.KEY_0) ||
        Input.instance.GetKeyPress(Key.KEY_KP_0) ||
        Input.instance.GetKeyPress(Key.KEY_BACKSPACE) ||
        Input.instance.GetKeyPress(Key.KEY_DELETE)
      ) {
        game.board.enter(0)
        paint()
        return
      }
      if (Input.instance.GetKeyPress(Key.KEY_LEFT)) game.board.step(-1, 0)
      else if (Input.instance.GetKeyPress(Key.KEY_RIGHT)) game.board.step(1, 0)
      else if (Input.instance.GetKeyPress(Key.KEY_UP)) game.board.step(0, -1)
      else if (Input.instance.GetKeyPress(Key.KEY_DOWN)) game.board.step(0, 1)
      else if (Input.instance.GetKeyPress(Key.KEY_R)) game.board = new Board()
      else return
      paint()
    })
    return { page, cells, digits, state: (): Board => game.board }
  }
}
