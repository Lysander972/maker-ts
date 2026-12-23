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
/**
 * @need implementation: impl-ts-game-cases
 */
interface View {
  readonly page: Page
  readonly down: PointerHandler
  readonly up: PointerHandler
  readonly cells: readonly Widget[]
  readonly state: () => Board
}
/**
 * @need implementation: GAME_SNAKE_IMPL
 */
export class Game {
  private constructor() {}
  public static start(): View {
    UI.Init({ theme: 'default-dark', scale: UI.Scale.DESIGN_SHORT_SIDE(480) })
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
        const color: string = board.color(i)
        cell.SetBackgroundColor(color)
        cell.SetStyle({
          borderRadius: color === '#ff735d' ? pitch / 2 : color === '#204b46' ? 4 : 9,
        })
      })
    }
    for (let i: number = 0; i < 144; i++) {
      const cell: Widget = UI.Panel({ position: 'absolute', borderRadius: 6 })
      cells.push(cell)
      page.Find('grid').AddChild(cell)
    }
    let viewportWidth: number = 0
    let viewportHeight: number = 0
    let pitch: number = 0
    const layout = (): void => {
      viewportWidth = UI.GetWidth()
      viewportHeight = UI.GetHeight()
      const wide: boolean = viewportWidth >= viewportHeight * 1.24
      const controls: number = wide
        ? Math.max(284, Math.min(340, Math.floor(viewportWidth * 0.42)))
        : viewportWidth - 32
      const lower: number = 58
      const maxWidth: number = viewportWidth - 32 - (wide ? controls + 28 : 0)
      const compact: boolean = !wide && viewportHeight < 600
      const header: number = compact ? 70 : 106
      const maxHeight: number = viewportHeight - 32 - (wide ? 0 : header + 12 + lower)
      pitch = Math.floor(Math.min((maxWidth - 14) / 12, (maxHeight - 14) / 12))
      const width: number = pitch * 12 + 14
      const height: number = pitch * 12 + 14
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
      page
        .Find('hint')
        .SetStyle({
          left: side,
          top: heading + (compact ? 40 : 58),
          width: controls,
          height: compact ? 28 : 36,
        })
      page.Find('actions').SetStyle({ left: side, top: actions, width: controls })
      cells.forEach((cell: Widget, i: number): void => {
        cell.SetStyle({
          left: 8 + (i % 12) * pitch,
          top: 8 + Math.floor(i / 12) * pitch,
          width: pitch - 3,
          height: pitch - 3,
        })
      })
    }
    UI.SetRoot(page.GetRoot())
    layout()
    paint()
    const turns: readonly Turn[] = [
      { key: KEY_LEFT, alt: KEY_A, heading: -1 },
      { key: KEY_RIGHT, alt: KEY_D, heading: 1 },
      { key: KEY_UP, alt: KEY_W, heading: -12 },
      { key: KEY_DOWN, alt: KEY_S, heading: 12 },
    ]
    SubscribeToEvent('Update', (): void => {
      if (UI.GetWidth() !== viewportWidth || UI.GetHeight() !== viewportHeight) layout()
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
