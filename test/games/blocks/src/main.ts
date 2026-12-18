import screen from './screen.jsx'
import { Board } from './board.js'
import { UI } from 'maker/ui'
import { SubscribeToEvent, time } from 'maker'
// @need implementation: impl-ts-game-cases
interface View {
  readonly page: MakerUiInstance
  readonly keys: readonly MakerRuntimeButton[]
  readonly cells: readonly MakerRuntimeWidget[]
  readonly state: () => Board
}
// @need implementation: GAME_BLOCKS_IMPL
export class Game {
  private constructor() {}
  public static start(): View {
    UI.Init({ theme: 'default-dark' })
    let board: Board = new Board()
    let elapsed: number = 0
    const handlers: MakerPageEvents['ui/screen.ui.json'] = {
      toggle: (): void => {
        board.toggle()
        paint()
      },
      reset: (): void => {
        board = new Board()
        elapsed = 0
        paint()
      },
    }
    const page: MakerUiInstance = UI.LoadJSON(screen, handlers)
    const cells: MakerRuntimeWidget[] = []
    const paint: () => void = (): void => {
      page.Find('stats').SetText(board.stats())
      page.Find('hint').SetText(board.message())
      page.Find('play').SetText(board.playing() ? '暂停' : '开始')
      cells.forEach((cell: MakerRuntimeWidget, i: number): void => {
        cell.SetBackgroundColor(board.color(i))
      })
    }
    for (let y: number = 0; y < 12; y++) {
      const row: MakerRuntimeWidget = UI.Panel({ flexDirection: 'row', gap: 2 })
      page.Find('grid').AddChild(row)
      for (let x: number = 0; x < 8; x++) {
        const cell: MakerRuntimeWidget = UI.Panel({ width: 22, height: 22, borderRadius: 4 })

        cells.push(cell)
        row.AddChild(cell)
      }
    }
    const keys: MakerRuntimeButton[] = []
    const labels: string[] = ['左', '旋转', '右', '下', '直落']
    labels.forEach((text: string, i: number): void => {
      const key: MakerRuntimeButton = UI.Button({
        text,
        width: 52,
        height: 42,
        padding: 0,
        fontSize: 16,
        borderRadius: 10,
        backgroundColor: '#9eefff',
        textColor: '#201a37',
      })
      key.OnEvent('click', (): void => {
        if (i === 0) board.slide(-1)
        if (i === 1) board.rotate()
        if (i === 2) board.slide(1)
        if (i === 3) board.tick()
        if (i === 4) board.drop()
        paint()
      })
      keys.push(key)
      page.Find('controls').AddChild(key)
    })
    UI.SetRoot(page.GetRoot())
    paint()
    SubscribeToEvent('Update', (): void => {
      if (!board.playing()) return
      elapsed += time.GetTimeStep()
      if (elapsed >= 0.55) {
        elapsed = 0
        board.tick()
        paint()
      }
    })
    return { page, keys, cells, state: (): Board => board }
  }
}
