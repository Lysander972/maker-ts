import Screen from './screen'
import { Board } from './board'
import { UI, type Page, type PointerEvent, type PointerHandler, type Widget } from 'maker/ui'
import {
  SubscribeToEvent,
  time,
  input,
  KEY_A,
  KEY_D,
  KEY_DOWN,
  KEY_LEFT,
  KEY_P,
  KEY_R,
  KEY_RIGHT,
  KEY_S,
  KEY_SPACE,
  KEY_UP,
  KEY_W,
} from 'maker'

interface Turn {
  readonly key: number
  readonly alt: number
  readonly heading: number
}
// @need implementation: impl-ts-game-cases
interface View {
  readonly page: Page
  readonly down: PointerHandler
  readonly up: PointerHandler
  readonly cells: readonly Widget[]
  readonly state: () => Board
}
// @need implementation: GAME_SNAKE_IMPL
export class Game {
  private constructor() {}
  public static start(): View {
    UI.Init({ theme: 'default-dark' })
    let board: Board = new Board()
    let elapsed: number = 0
    let startX: number = 0
    let startY: number = 0
    const down: PointerHandler = (event: PointerEvent): void => {
      startX = event.x
      startY = event.y
    }
    const up: PointerHandler = (event: PointerEvent): void => {
      const dx: number = event.x - startX
      const dy: number = event.y - startY
      if (Math.abs(dx) < 24 && Math.abs(dy) < 24) return
      if (Math.abs(dx) > Math.abs(dy)) board.turn(dx < 0 ? -1 : 1)
      else board.turn(dy < 0 ? -12 : 12)
      paint()
    }
    const page = UI.LoadJSON(Screen, {
      toggle: (): void => {
        board.toggle()
        paint()
      },
      reset: (): void => {
        board = new Board()
        elapsed = 0
        paint()
      },
      down,
      up,
    })
    const cells: Widget[] = []
    const paint: () => void = (): void => {
      page.Find('stats').SetText(board.stats())
      page.Find('hint').SetText(board.message())
      page.Find('play').SetText(board.playing() ? '暂停' : '开始')
      cells.forEach((cell: Widget, i: number): void => {
        cell.SetBackgroundColor(board.color(i))
      })
    }
    for (let y: number = 0; y < 12; y++) {
      const row: Widget = UI.Panel({
        flexDirection: 'row',
        gap: 2,
        flexGrow: 1,
        width: '100%',
      })
      page.Find('grid').AddChild(row)
      for (let x: number = 0; x < 12; x++) {
        const cell: Widget = UI.Panel({
          flexGrow: 1,
          height: '100%',
          borderRadius: 7,
        })
        cells.push(cell)
        row.AddChild(cell)
      }
    }
    UI.SetRoot(page.GetRoot())
    paint()
    const turns: readonly Turn[] = [
      { key: KEY_LEFT, alt: KEY_A, heading: -1 },
      { key: KEY_RIGHT, alt: KEY_D, heading: 1 },
      { key: KEY_UP, alt: KEY_W, heading: -12 },
      { key: KEY_DOWN, alt: KEY_S, heading: 12 },
    ]
    SubscribeToEvent('Update', (): void => {
      let dirty: boolean = turns.some((turn: Turn): boolean => {
        if (input.GetKeyPress(turn.key) || input.GetKeyPress(turn.alt)) {
          board.turn(turn.heading)
          return true
        }
        return false
      })
      if (input.GetKeyPress(KEY_SPACE) || input.GetKeyPress(KEY_P)) {
        board.toggle()
        dirty = true
      }
      if (input.GetKeyPress(KEY_R)) {
        board = new Board()
        elapsed = 0
        dirty = true
      }
      if (board.playing()) {
        elapsed += time.GetTimeStep()
        if (elapsed >= 0.27) {
          elapsed = 0
          board.tick()
          dirty = true
        }
      }
      if (dirty) paint()
    })
    return { page, down, up, cells, state: (): Board => board }
  }
}
