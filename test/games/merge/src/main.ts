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
import { Events, Time, Input, Key } from 'maker'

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
  private board: Board = new Board()
  private elapsed: number = 0
  private animating: boolean = false
  private startX: number = 0
  private startY: number = 0
  private viewportWidth: number = 0
  private viewportHeight: number = 0
  private pitch: number = 0
  private constructor() {}
  public static start(): View {
    UI.Init({ theme: 'default-dark', scale: UI.Scale.DESIGN_SHORT_SIDE(480) })
    const game: Game = new Game()
    const down = function (this: void, event: PointerEvent): void {
      game.startX = event.x
      game.startY = event.y
    }
    const up = function (this: void, event: PointerEvent): void {
      const dx: number = event.x - game.startX
      const dy: number = event.y - game.startY
      if (Math.abs(dx) < 24 && Math.abs(dy) < 24) return
      if (Math.abs(dx) > Math.abs(dy)) shiftBoard(dx < 0 ? 1 : -1)
      else shiftBoard(dy < 0 ? 4 : -4)
    }
    const page: Page = UI.LoadJSON(Screen, {
      reset: (): void => {
        game.animating = false
        game.board = new Board()
        paint()
      },
      down,
      up,
    })
    const cells: Label[] = []
    const slots: Widget[] = []
    const axis = (n: number): number => 14 + n * game.pitch
    for (let i: number = 0; i < 16; i += 1) {
      const slot: Widget = UI.Panel({
        position: 'absolute',
        backgroundColor: '#d9bda2',
        borderRadius: 12,
      })
      slots.push(slot)
      page.Find('grid').AddChild(slot)
    }
    for (let i: number = 0; i < 16; i += 1) {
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
    const layout = (): void => {
      game.viewportWidth = UI.GetWidth()
      game.viewportHeight = UI.GetHeight()
      const wide: boolean = game.viewportWidth >= game.viewportHeight * 1.24
      const controls: number = wide
        ? Math.max(284, Math.min(340, Math.floor(game.viewportWidth * 0.42)))
        : game.viewportWidth - 32
      const lower: number = 58
      const maxWidth: number = game.viewportWidth - 32 - (wide ? controls + 28 : 0)
      const compact: boolean = !wide && game.viewportHeight < 600
      const header: number = compact ? 70 : 106
      const maxHeight: number = game.viewportHeight - 32 - (wide ? 0 : header + 12 + lower)
      game.pitch = Math.floor(Math.min((maxWidth - 20) / 4, (maxHeight - 20) / 4))
      const width: number = game.pitch * 4 + 20
      const height: number = game.pitch * 4 + 20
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
      page.Find('actions').SetStyle({ left: side, top: actions, width: controls })
      slots.forEach((slot: Widget, i: number): void => {
        slot.SetStyle({
          left: axis(i % 4),
          top: axis(Math.floor(i / 4)),
          width: game.pitch - 8,
          height: game.pitch - 8,
        })
      })
    }
    const paint = (): void => {
      page.Find('stats').SetText(game.board.stats())
      page.Find('hint').SetText(game.board.message())
      cells.forEach((cell: Label, i: number): void => {
        const value: number = game.board.value(i)
        cell.SetVisible(value > 0)
        cell.SetText(value === 0 ? '' : String(value))
        if (value === 0) return
        const style: MakerLabelProps = {
          left: axis(i % 4),
          top: axis(Math.floor(i / 4)),
          width: game.pitch - 8,
          height: game.pitch - 8,
          fontSize: Math.floor(
            (game.pitch - 8) * (value >= 1000 ? 0.26 : value >= 100 ? 0.34 : 0.44),
          ),
          scale: 1,
        }
        cell.SetStyle(style)
        cell.SetBackgroundColor(game.board.color(i))
      })
    }
    const shiftBoard = (dir: number): void => {
      if (game.animating) paint()
      game.board.move(dir)
      game.elapsed = 0
      game.animating = game.board.spawned >= 0
      if (!game.animating) paint()
    }
    const slide: number = 0.14
    const settle: number = 0.13
    const animate = (dt: number): void => {
      const previous: number = game.elapsed
      game.elapsed += dt
      if (game.elapsed < slide) {
        const ratio: number = 1 - (1 - game.elapsed / slide) ** 3
        game.board.motions.forEach(({ from, to }: Motion): void => {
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
      const t: number = Math.min(1, (game.elapsed - slide) / settle)
      cells.forEach((cell: Label, i: number): void => {
        if (i === game.board.spawned) cell.SetStyle({ scale: 1 - 0.85 * (1 - t) ** 3 })
        if (game.board.merged.includes(i)) cell.SetStyle({ scale: 1 + 0.1 * Math.sin(t * Math.PI) })
      })
      game.animating = t < 1
    }
    UI.SetRoot(page.GetRoot())
    layout()
    paint()
    const shifts: readonly Shift[] = [
      { key: Key.KEY_LEFT, alt: Key.KEY_A, dir: 1 },
      { key: Key.KEY_RIGHT, alt: Key.KEY_D, dir: -1 },
      { key: Key.KEY_UP, alt: Key.KEY_W, dir: 4 },
      { key: Key.KEY_DOWN, alt: Key.KEY_S, dir: -4 },
    ]
    Events.SubscribeToEvent('Update', (): void => {
      if (UI.GetWidth() !== game.viewportWidth || UI.GetHeight() !== game.viewportHeight) {
        game.animating = false
        layout()
        paint()
      }
      if (game.animating) animate(Time.instance.GetTimeStep())
      if (
        shifts.some((shift: Shift): boolean => {
          if (Input.instance.GetKeyPress(shift.key) || Input.instance.GetKeyPress(shift.alt)) {
            shiftBoard(shift.dir)
            return true
          }
          return false
        })
      )
        return
      if (Input.instance.GetKeyPress(Key.KEY_R)) {
        game.animating = false
        game.board = new Board()
        paint()
      }
    })
    return { page, down, up, cells, slots, state: (): Board => game.board }
  }
}
