import Screen from './screen'
import { Board, type Motion } from './board'
import {
  UI,
  type Label,
  type Page,
  type PointerEvent,
  type PointerHandler,
  type Widget,
} from 'maker/ui'
import {
  SubscribeToEvent,
  time,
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
/**
 * @need implementation: impl-ts-game-cases
 */
interface View {
  readonly page: Page
  readonly down: PointerHandler
  readonly up: PointerHandler
  readonly cells: readonly Label[]
  readonly slots: readonly Widget[]
  readonly state: () => Board
}
/**
 * @need implementation: GAME_MERGE_IMPL
 */
export class Game {
  private constructor() {}
  public static start(): View {
    UI.Init({ theme: 'default-dark', scale: UI.Scale.DESIGN_SHORT_SIDE(480) })
    let board: Board = new Board()
    let elapsed: number = 0
    let animating: boolean = false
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
      if (Math.abs(dx) > Math.abs(dy)) shiftBoard(dx < 0 ? 1 : -1)
      else shiftBoard(dy < 0 ? 4 : -4)
    }
    const page: Page = UI.LoadJSON(Screen, {
      reset: (): void => {
        animating = false
        board = new Board()
        paint()
      },
      down,
      up,
    })
    const cells: Label[] = []
    const slots: Widget[] = []
    const axis: (n: number) => number = (n: number): number => 14 + n * pitch
    for (let i: number = 0; i < 16; i++) {
      const slot: Widget = UI.Panel({
        position: 'absolute',
        backgroundColor: '#d9bda2',
        borderRadius: 12,
      })
      slots.push(slot)
      page.Find('grid').AddChild(slot)
    }
    for (let i: number = 0; i < 16; i++) {
      const cell: Label = UI.Label({
        position: 'absolute',
        padding: 0,
        minWidth: 0,
        minHeight: 0,
        lineHeight: 1,
        textAlign: 'center',
        verticalAlign: 'middle',
        fontWeight: 'bold',
        fontColor: '#432819',
        borderRadius: 12,
      })
      cells.push(cell)
      page.Find('grid').AddChild(cell)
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
      const lower: number = 58
      const maxWidth: number = viewportWidth - 32 - (wide ? controls + 28 : 0)
      const compact: boolean = !wide && viewportHeight < 600
      const header: number = compact ? 70 : 106
      const maxHeight: number = viewportHeight - 32 - (wide ? 0 : header + 12 + lower)
      pitch = Math.floor(Math.min((maxWidth - 20) / 4, (maxHeight - 20) / 4))
      const width: number = pitch * 4 + 20
      const height: number = pitch * 4 + 20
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
      page.Find('actions').SetStyle({ left: side, top: actions, width: controls })
      slots.forEach((slot: Widget, i: number): void => {
        slot.SetStyle({
          left: axis(i % 4),
          top: axis(Math.floor(i / 4)),
          width: pitch - 8,
          height: pitch - 8,
        })
      })
    }
    const paint: () => void = (): void => {
      page.Find('stats').SetText(board.stats())
      page.Find('hint').SetText(board.message())
      cells.forEach((cell: Label, i: number): void => {
        const value: number = board.value(i)
        cell.SetVisible(value > 0)
        cell.SetText(value === 0 ? '' : String(value))
        if (value === 0) return
        const style: MakerLabelProps = {
          left: axis(i % 4),
          top: axis(Math.floor(i / 4)),
          width: pitch - 8,
          height: pitch - 8,
          fontSize: Math.floor((pitch - 8) * (value >= 1000 ? 0.26 : value >= 100 ? 0.34 : 0.44)),
          scale: 1,
        }
        cell.SetStyle(style)
        cell.SetBackgroundColor(board.color(i))
      })
    }
    const shiftBoard: (dir: number) => void = (dir: number): void => {
      if (animating) paint()
      board.move(dir)
      elapsed = 0
      animating = board.spawned >= 0
      if (!animating) paint()
    }
    const slide: number = 0.14
    const settle: number = 0.13
    const animate: (dt: number) => void = (dt: number): void => {
      const previous: number = elapsed
      elapsed += dt
      if (elapsed < slide) {
        const ratio: number = 1 - (1 - elapsed / slide) ** 3
        board.motions.forEach(({ from, to }: Motion): void => {
          if (from === to) return
          const x: number = (from % 4) + ((to % 4) - (from % 4)) * ratio
          const y: number =
            Math.floor(from / 4) + (Math.floor(to / 4) - Math.floor(from / 4)) * ratio
          cells.forEach((cell: Label, i: number): void => {
            if (i === from) cell.SetStyle({ left: axis(x), top: axis(y) })
          })
        })
        return
      }
      if (previous < slide) paint()
      const t: number = Math.min(1, (elapsed - slide) / settle)
      cells.forEach((cell: Label, i: number): void => {
        if (i === board.spawned) cell.SetStyle({ scale: 1 - 0.85 * (1 - t) ** 3 })
        if (board.merged.includes(i)) cell.SetStyle({ scale: 1 + 0.1 * Math.sin(t * Math.PI) })
      })
      animating = t < 1
    }
    UI.SetRoot(page.GetRoot())
    layout()
    paint()
    const shifts: readonly Shift[] = [
      { key: KEY_LEFT, alt: KEY_A, dir: 1 },
      { key: KEY_RIGHT, alt: KEY_D, dir: -1 },
      { key: KEY_UP, alt: KEY_W, dir: 4 },
      { key: KEY_DOWN, alt: KEY_S, dir: -4 },
    ]
    SubscribeToEvent('Update', (): void => {
      if (UI.GetWidth() !== viewportWidth || UI.GetHeight() !== viewportHeight) {
        animating = false
        layout()
        paint()
      }
      if (animating) animate(time.GetTimeStep())
      if (
        shifts.some((shift: Shift): boolean => {
          if (input.GetKeyPress(shift.key) || input.GetKeyPress(shift.alt)) {
            shiftBoard(shift.dir)
            return true
          }
          return false
        })
      )
        return
      if (input.GetKeyPress(KEY_R)) {
        animating = false
        board = new Board()
        paint()
      }
    })
    return { page, down, up, cells, slots, state: (): Board => board }
  }
}
