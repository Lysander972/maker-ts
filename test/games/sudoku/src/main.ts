import screen from './screen.jsx'
import { Board } from './board.js'
import { UI } from 'maker/ui'

// @need implementation: impl-ts-game-cases
interface View {
  readonly page: MakerUiInstance
  readonly keys: readonly MakerRuntimeButton[]
  readonly cells: readonly MakerRuntimeButton[]
  readonly state: () => Board
}
// @need implementation: GAME_SUDOKU_IMPL
export class Game {
  private constructor() {}
  public static start(): View {
    UI.Init({ theme: 'default-dark' })
    let board: Board = new Board()

    const handlers: MakerPageEvents['ui/screen.ui.json'] = {
      reset: (): void => {
        board = new Board()
        paint()
      },
    }
    const page: MakerUiInstance = UI.LoadJSON(screen, handlers)
    const cells: MakerRuntimeButton[] = []
    const paint: () => void = (): void => {
      page.Find('stats').SetText(board.stats())
      page.Find('hint').SetText(board.message())

      cells.forEach((cell: MakerRuntimeButton, i: number): void => {
        cell.SetBackgroundColor(board.color(i))
        const value: number = board.value(i)
        cell.SetText(value === 0 ? '' : String(value))
      })
    }
    for (let y: number = 0; y < 9; y++) {
      const row: MakerRuntimeWidget = UI.Panel({
        flexDirection: 'row',
        gap: 1,
        marginBottom: y % 3 === 2 && y < 8 ? 2 : 0,
      })
      page.Find('grid').AddChild(row)
      for (let x: number = 0; x < 9; x++) {
        const index: number = y * 9 + x
        const cell: MakerRuntimeButton = UI.Button({
          width: 30,
          height: 30,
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
    const keys: MakerRuntimeButton[] = []
    const labels: string[] = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '擦除']
    labels.forEach((text: string, i: number): void => {
      const key: MakerRuntimeButton = UI.Button({
        text,
        width: 52,
        height: 42,
        padding: 0,
        fontSize: 16,
        borderRadius: 10,
        backgroundColor: '#2762ae',
        textColor: '#ffffff',
      })
      key.OnEvent('click', (): void => {
        board.enter((i + 1) % 10)
        paint()
      })
      keys.push(key)
      page.Find('controls').AddChild(key)
    })
    UI.SetRoot(page.GetRoot())
    paint()
    return { page, keys, cells, state: (): Board => board }
  }
}
