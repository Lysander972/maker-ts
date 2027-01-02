import Screen from './screen'
import { Board } from './board'
import { UI, type Page, type PointerEvent, type PointerHandler, type Widget } from 'maker/ui'
import { Events, Time, Input, Key } from 'maker'

/**
 * @need implementation: impl-ts-game-cases
 */
interface View {
  readonly page: Page
  readonly down: PointerHandler
  readonly move: PointerHandler
  readonly cancel: PointerHandler
  readonly up: PointerHandler
  readonly cells: readonly Widget[]
  readonly state: () => Board
}
/**
 * @need implementation: GAME_BLOCKS_IMPL
 */
export class Game {
  private board: Board = new Board()
  private elapsed: number = 0
  private pointer: number = -1
  private lastX: number = 0
  private lastY: number = 0
  private dragged: boolean = false
  private viewportWidth: number = 0
  private viewportHeight: number = 0
  private pitch: number = 0
  private constructor() {}
  public static start(): View {
    UI.Init({ theme: 'default-dark', scale: UI.Scale.DESIGN_SHORT_SIDE(480) })
    const game: Game = new Game()
    const stop = (): void => {
      game.pointer = -1
    }
    const down = function (this: void, event: PointerEvent): void {
      if (!game.board.playing() || game.pointer !== -1 || event.button !== 0) return
      game.pointer = event.pointerId
      game.lastX = event.x
      game.lastY = event.y
      game.dragged = false
    }
    const cancel = function (this: void, event: PointerEvent): void {
      if (game.pointer === event.pointerId) stop()
    }
    const move = function (this: void, event: PointerEvent): void {
      if (game.pointer !== event.pointerId) return
      if (event.buttons !== 1) {
        stop()
        return
      }
      const dx: number = event.x - game.lastX
      const dy: number = event.y - game.lastY
      if (Math.abs(dx) > game.pitch / 4 || Math.abs(dy) > game.pitch / 4) game.dragged = true
      const horizontal: number = Math.floor(Math.abs(dx) / game.pitch)
      const direction: number = dx < 0 ? -1 : 1
      const vertical: number = Math.floor(dy / game.pitch)
      for (let i: number = 0; i < horizontal; i += 1) game.board.slide(direction)
      game.lastX += direction * horizontal * game.pitch
      if (dy < 0) game.lastY = event.y
      for (let i: number = 0; i < vertical; i += 1) {
        game.board.tick()
        game.lastY += game.pitch
      }
      if (horizontal > 0 || vertical > 0) paint()
    }
    const up = function (this: void, event: PointerEvent): void {
      if (game.pointer !== event.pointerId) return
      stop()
      if (
        !game.dragged &&
        Math.abs(event.x - game.lastX) < game.pitch / 4 &&
        Math.abs(event.y - game.lastY) < game.pitch / 4
      ) {
        game.board.rotate()
        paint()
      }
    }
    const page: Page = UI.LoadJSON(Screen, {
      toggle: (): void => {
        stop()
        game.board.toggle()
        paint()
      },
      reset: (): void => {
        stop()
        game.board = new Board()
        game.elapsed = 0
        paint()
      },
      down,
      move,
      cancel,
      up,
    })
    const cells: Widget[] = []
    const paint = (): void => {
      page.Find('stats').SetText(game.board.stats())
      page.Find('hint').SetText(game.board.message())
      page.Find('play').SetText(game.board.playing() ? '暂停' : '开始')
      const landing: number[] = game.board.landing()
      cells.forEach((cell: Widget, i: number): void => {
        const color: string = game.board.color(i)
        const ghost: boolean = landing.includes(i) && color === '#1c2340'
        cell.SetBackgroundColor(ghost ? '#203c54' : color)
        cell.SetStyle({
          borderWidth: ghost ? 2 : 0,
          borderColor: '#69e4e4',
          borderAlign: 'inside',
          borderRadius: color === '#1c2340' ? 4 : 7,
        })
      })
    }
    for (let i: number = 0; i < 96; i += 1) {
      const cell: Widget = UI.Panel({ position: 'absolute', borderRadius: 5 })
      cells.push(cell)
      page.Find('grid').AddChild(cell)
    }
    const layout = (): void => {
      game.viewportWidth = UI.GetWidth()
      game.viewportHeight = UI.GetHeight()
      const wide: boolean = game.viewportWidth >= game.viewportHeight * 1.16
      const controls: number = wide
        ? Math.max(284, Math.min(340, Math.floor(game.viewportWidth * 0.42)))
        : game.viewportWidth - 32
      const lower: number = 58
      const maxWidth: number = game.viewportWidth - 32 - (wide ? controls + 28 : 0)
      const compact: boolean = !wide && game.viewportHeight < 600
      const header: number = compact ? 70 : 106
      const maxHeight: number = game.viewportHeight - 32 - (wide ? 0 : header + 12 + lower)
      game.pitch = Math.floor(Math.min((maxWidth - 14) / 8, (maxHeight - 14) / 12))
      const width: number = game.pitch * 8 + 14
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
          left: 8 + (i % 8) * game.pitch,
          top: 8 + Math.floor(i / 8) * game.pitch,
          width: game.pitch - 3,
          height: game.pitch - 3,
        })
      })
    }
    UI.SetRoot(page.GetRoot())
    layout()
    paint()
    const taps = (): boolean => {
      if (Input.instance.GetKeyPress(Key.KEY_LEFT) || Input.instance.GetKeyPress(Key.KEY_A)) {
        game.board.slide(-1)
        return true
      }
      if (Input.instance.GetKeyPress(Key.KEY_RIGHT) || Input.instance.GetKeyPress(Key.KEY_D)) {
        game.board.slide(1)
        return true
      }
      if (
        Input.instance.GetKeyPress(Key.KEY_UP) ||
        Input.instance.GetKeyPress(Key.KEY_W) ||
        Input.instance.GetKeyPress(Key.KEY_X)
      ) {
        game.board.rotate()
        return true
      }
      if (Input.instance.GetKeyPress(Key.KEY_SPACE)) {
        game.board.drop()
        return true
      }
      if (Input.instance.GetKeyPress(Key.KEY_P)) {
        stop()
        game.board.toggle()
        return true
      }
      if (!Input.instance.GetKeyPress(Key.KEY_R)) return false
      stop()
      game.board = new Board()
      game.elapsed = 0
      return true
    }
    const fall = (dt: number): boolean => {
      if (!game.board.playing()) return false
      game.elapsed += dt
      const interval: number =
        Input.instance.GetKeyDown(Key.KEY_DOWN) || Input.instance.GetKeyDown(Key.KEY_S)
          ? 0.05
          : 0.55
      if (game.elapsed < interval) return false
      game.elapsed = 0
      game.board.tick()
      return true
    }
    Events.SubscribeToEvent('Update', (): void => {
      if (UI.GetWidth() !== game.viewportWidth || UI.GetHeight() !== game.viewportHeight) layout()
      const tapped: boolean = taps()
      const dropped: boolean = fall(Time.instance.GetTimeStep())
      if (tapped || dropped) paint()
    })
    return { page, down, move, cancel, up, cells, state: (): Board => game.board }
  }
}
