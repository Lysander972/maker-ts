import screen from './screen.jsx'
import { Board } from './board.js'
import { UI } from 'maker/ui'

// @need implementation: impl-ts-game-cases
interface View {
  readonly page: MakerUiInstance
  readonly keys: readonly MakerRuntimeButton[]
  readonly cells: readonly MakerRuntimeLabel[]
  readonly state: () => Board
}
// @need implementation: GAME_MERGE_IMPL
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
    const cells: MakerRuntimeLabel[] = []
    const paint: () => void = (): void => {
      page.Find('stats').SetText(board.stats())
      page.Find('hint').SetText(board.message())

      cells.forEach((cell: MakerRuntimeLabel, i: number): void => {
        cell.SetBackgroundColor(board.color(i))
        const value: number = board.value(i)
        cell.SetText(value === 0 ? '' : String(value))
      })
    }
    for (let y: number = 0; y < 4; y++) {
      const row: MakerRuntimeWidget = UI.Panel({ flexDirection: 'row', gap: 6 })
      page.Find('grid').AddChild(row)
      for (let x: number = 0; x < 4; x++) {
        const cell: MakerRuntimeLabel = UI.Label({
          width: 65,
          height: 65,
          borderRadius: 9,
          textAlign: 'center',
          verticalAlign: 'middle',
          fontSize: 22,
          fontWeight: 'bold',
          fontColor: '#32232a',
        })

        cells.push(cell)
        row.AddChild(cell)
      }
    }
    const keys: MakerRuntimeButton[] = []
    const labels: string[] = ['左', '上', '下', '右']
    labels.forEach((text: string, i: number): void => {
      const key: MakerRuntimeButton = UI.Button({
        text,
        width: 68,
        height: 42,
        padding: 0,
        fontSize: 16,
        borderRadius: 10,
        backgroundColor: '#ffb460',
        textColor: '#281f20',
      })
      key.OnEvent('click', (): void => {
        if (i === 0) board.move(1)
        if (i === 1) board.move(4)
        if (i === 2) board.move(-4)
        if (i === 3) board.move(-1)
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
