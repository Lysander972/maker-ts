import screen from './screen.jsx'
import { Board } from './board.js'
import { UI } from 'maker/ui'
import {
  SubscribeToEvent,
  input,
  KEY_A,
  KEY_D,
  KEY_DOWN,
  KEY_LEFT,
  KEY_R,
  KEY_RIGHT,
  KEY_S,
  KEY_UP,
  KEY_W,
} from 'maker'

interface Shift {
  readonly key: number
  readonly alt: number
  readonly dir: number
}
// @need implementation: impl-ts-game-cases
interface View {
  readonly page: MakerUiInstance
  readonly down: MakerWidgetEvents['onPointerDown']
  readonly up: MakerWidgetEvents['onPointerUp']
  readonly cells: readonly MakerRuntimeLabel[]
  readonly state: () => Board
}
// @need implementation: GAME_MERGE_IMPL
export class Game {
  private constructor() {}
  public static start(): View {
    UI.Init({ theme: 'default-dark' })
    let board: Board = new Board()
    let startX: number = 0
    let startY: number = 0
    const down: MakerWidgetEvents['onPointerDown'] = (event: MakerPointerEvent): void => {
      startX = event.x
      startY = event.y
    }
    const up: MakerWidgetEvents['onPointerUp'] = (event: MakerPointerEvent): void => {
      const dx: number = event.x - startX
      const dy: number = event.y - startY
      if (Math.abs(dx) < 24 && Math.abs(dy) < 24) return
      if (Math.abs(dx) > Math.abs(dy)) board.move(dx < 0 ? 1 : -1)
      else board.move(dy < 0 ? 4 : -4)
      paint()
    }
    const handlers: MakerPageEvents['ui/screen.ui.json'] = {
      reset: (): void => {
        board = new Board()
        paint()
      },
      down,
      up,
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
      const row: MakerRuntimeWidget = UI.Panel({
        flexDirection: 'row',
        gap: 6,
        flexGrow: 1,
        width: '100%',
      })
      page.Find('grid').AddChild(row)
      for (let x: number = 0; x < 4; x++) {
        const cell: MakerRuntimeLabel = UI.Label({
          flexGrow: 1,
          height: '100%',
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
    UI.SetRoot(page.GetRoot())
    paint()
    const shifts: readonly Shift[] = [
      { key: KEY_LEFT, alt: KEY_A, dir: 1 },
      { key: KEY_RIGHT, alt: KEY_D, dir: -1 },
      { key: KEY_UP, alt: KEY_W, dir: 4 },
      { key: KEY_DOWN, alt: KEY_S, dir: -4 },
    ]
    SubscribeToEvent('Update', (): void => {
      if (
        shifts.some((shift: Shift): boolean => {
          if (input.GetKeyPress(shift.key) || input.GetKeyPress(shift.alt)) {
            board.move(shift.dir)
            return true
          }
          return false
        })
      ) {
        paint()
        return
      }
      if (input.GetKeyPress(KEY_R)) {
        board = new Board()
        paint()
      }
    })
    return { page, down, up, cells, state: (): Board => board }
  }
}
