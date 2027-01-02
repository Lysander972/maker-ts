import Screen from './screen'
import { Board } from './board'
import { UI, type Page, type PointerEvent, type PointerHandler, type Widget } from 'maker/ui'
import { I18n, Events, Time, Input, Key } from 'maker'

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
  private board: Board = new Board()
  private elapsed: number = 0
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
      if (Math.abs(dx) > Math.abs(dy)) game.board.turn(dx < 0 ? -1 : 1)
      else game.board.turn(dy < 0 ? -12 : 12)
      paint()
    }
    const page: Page = UI.LoadJSON(Screen, {
      toggle: (): void => {
        game.board.toggle()
        paint()
      },
      reset: (): void => {
        game.board = new Board()
        game.elapsed = 0
        paint()
      },
      down,
      up,
    })
    const cells: Widget[] = []
    const paint = (): void => {
      page.Find('stats').SetText(game.board.stats())
      page.Find('hint').SetText(game.board.message())
      page.Find('play').SetText(game.board.playing() ? '暂停' : I18n.text('start'))
      cells.forEach((cell: Widget, i: number): void => {
        const color: string = game.board.color(i)
        cell.SetBackgroundColor(color)
        cell.SetStyle({
          borderRadius: color === '#ff735d' ? game.pitch / 2 : color === '#204b46' ? 4 : 9,
        })
      })
    }
    for (let i: number = 0; i < 144; i += 1) {
      const cell: Widget = UI.Panel({ position: 'absolute', borderRadius: 6 })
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
      game.pitch = Math.floor(Math.min((maxWidth - 14) / 12, (maxHeight - 14) / 12))
      const width: number = game.pitch * 12 + 14
      const height: number = game.pitch * 12 + 14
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
      cells.forEach((cell: Widget, i: number): void => {
        cell.SetStyle({
          left: 8 + (i % 12) * game.pitch,
          top: 8 + Math.floor(i / 12) * game.pitch,
          width: game.pitch - 3,
          height: game.pitch - 3,
        })
      })
    }
    UI.SetRoot(page.GetRoot())
    layout()
    paint()
    const turns: readonly Turn[] = [
      { key: Key.KEY_LEFT, alt: Key.KEY_A, heading: -1 },
      { key: Key.KEY_RIGHT, alt: Key.KEY_D, heading: 1 },
      { key: Key.KEY_UP, alt: Key.KEY_W, heading: -12 },
      { key: Key.KEY_DOWN, alt: Key.KEY_S, heading: 12 },
    ]
    Events.SubscribeToEvent('Update', (): void => {
      if (UI.GetWidth() !== game.viewportWidth || UI.GetHeight() !== game.viewportHeight) layout()
      let dirty: boolean = turns.some((turn: Turn): boolean => {
        if (Input.instance.GetKeyPress(turn.key) || Input.instance.GetKeyPress(turn.alt)) {
          game.board.turn(turn.heading)
          return true
        }
        return false
      })
      if (Input.instance.GetKeyPress(Key.KEY_SPACE) || Input.instance.GetKeyPress(Key.KEY_P)) {
        game.board.toggle()
        dirty = true
      }
      if (Input.instance.GetKeyPress(Key.KEY_R)) {
        game.board = new Board()
        game.elapsed = 0
        dirty = true
      }
      if (game.board.playing()) {
        game.elapsed += Time.instance.GetTimeStep()
        if (game.elapsed >= 0.27) {
          game.elapsed = 0
          game.board.tick()
          dirty = true
        }
      }
      if (dirty) paint()
    })
    return { page, down, up, cells, state: (): Board => game.board }
  }
}
