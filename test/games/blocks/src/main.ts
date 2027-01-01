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
  private constructor() {}
  public static start(): View {
    UI.Init({ theme: 'default-dark', scale: UI.Scale.DESIGN_SHORT_SIDE(480) })
    let board: Board = new Board()
    let elapsed: number = 0
    let pointer: number = -1
    let lastX: number = 0
    let lastY: number = 0
    let dragged: boolean = false
    const stop = (): void => {
      pointer = -1
    }
    const down = function (this: void, event: PointerEvent): void {
      if (!board.playing() || pointer !== -1 || event.button !== 0) return
      pointer = event.pointerId
      lastX = event.x
      lastY = event.y
      dragged = false
    }
    const cancel = function (this: void, event: PointerEvent): void {
      if (pointer === event.pointerId) stop()
    }
    const move = function (this: void, event: PointerEvent): void {
      if (pointer !== event.pointerId) return
      if (event.buttons !== 1) {
        stop()
        return
      }
      const dx: number = event.x - lastX
      const dy: number = event.y - lastY
      if (Math.abs(dx) > pitch / 4 || Math.abs(dy) > pitch / 4) dragged = true
      const horizontal: number = Math.floor(Math.abs(dx) / pitch)
      const direction: number = dx < 0 ? -1 : 1
      const vertical: number = Math.floor(dy / pitch)
      for (let i: number = 0; i < horizontal; i += 1) board.slide(direction)
      lastX += direction * horizontal * pitch
      if (dy < 0) lastY = event.y
      for (let i: number = 0; i < vertical; i += 1) {
        board.tick()
        lastY += pitch
      }
      if (horizontal > 0 || vertical > 0) paint()
    }
    const up = function (this: void, event: PointerEvent): void {
      if (pointer !== event.pointerId) return
      stop()
      if (
        !dragged &&
        Math.abs(event.x - lastX) < pitch / 4 &&
        Math.abs(event.y - lastY) < pitch / 4
      ) {
        board.rotate()
        paint()
      }
    }
    const page: Page = UI.LoadJSON(Screen, {
      toggle: (): void => {
        stop()
        board.toggle()
        paint()
      },
      reset: (): void => {
        stop()
        board = new Board()
        elapsed = 0
        paint()
      },
      down,
      move,
      cancel,
      up,
    })
    const cells: Widget[] = []
    const paint = (): void => {
      page.Find('stats').SetText(board.stats())
      page.Find('hint').SetText(board.message())
      page.Find('play').SetText(board.playing() ? '暂停' : '开始')
      const landing: number[] = board.landing()
      cells.forEach((cell: Widget, i: number): void => {
        const color: string = board.color(i)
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
    let viewportWidth: number = 0
    let viewportHeight: number = 0
    let pitch: number = 0
    const layout = (): void => {
      viewportWidth = UI.GetWidth()
      viewportHeight = UI.GetHeight()
      const wide: boolean = viewportWidth >= viewportHeight * 1.16
      const controls: number = wide
        ? Math.max(284, Math.min(340, Math.floor(viewportWidth * 0.42)))
        : viewportWidth - 32
      const lower: number = 58
      const maxWidth: number = viewportWidth - 32 - (wide ? controls + 28 : 0)
      const compact: boolean = !wide && viewportHeight < 600
      const header: number = compact ? 70 : 106
      const maxHeight: number = viewportHeight - 32 - (wide ? 0 : header + 12 + lower)
      pitch = Math.floor(Math.min((maxWidth - 14) / 8, (maxHeight - 14) / 12))
      const width: number = pitch * 8 + 14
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
      page.Find('hint').SetStyle({
        left: side,
        top: heading + (compact ? 40 : 58),
        width: controls,
        height: compact ? 28 : 36,
      })
      page.Find('actions').SetStyle({ left: side, top: actions, width: controls })
      cells.forEach((cell: Widget, i: number): void => {
        cell.SetStyle({
          left: 8 + (i % 8) * pitch,
          top: 8 + Math.floor(i / 8) * pitch,
          width: pitch - 3,
          height: pitch - 3,
        })
      })
    }
    UI.SetRoot(page.GetRoot())
    layout()
    paint()
    const taps = (): boolean => {
      if (Input.instance.GetKeyPress(Key.KEY_LEFT) || Input.instance.GetKeyPress(Key.KEY_A)) {
        board.slide(-1)
        return true
      }
      if (Input.instance.GetKeyPress(Key.KEY_RIGHT) || Input.instance.GetKeyPress(Key.KEY_D)) {
        board.slide(1)
        return true
      }
      if (
        Input.instance.GetKeyPress(Key.KEY_UP) ||
        Input.instance.GetKeyPress(Key.KEY_W) ||
        Input.instance.GetKeyPress(Key.KEY_X)
      ) {
        board.rotate()
        return true
      }
      if (Input.instance.GetKeyPress(Key.KEY_SPACE)) {
        board.drop()
        return true
      }
      if (Input.instance.GetKeyPress(Key.KEY_P)) {
        stop()
        board.toggle()
        return true
      }
      if (!Input.instance.GetKeyPress(Key.KEY_R)) return false
      stop()
      board = new Board()
      elapsed = 0
      return true
    }
    const fall = (dt: number): boolean => {
      if (!board.playing()) return false
      elapsed += dt
      const interval: number =
        Input.instance.GetKeyDown(Key.KEY_DOWN) || Input.instance.GetKeyDown(Key.KEY_S)
          ? 0.05
          : 0.55
      if (elapsed < interval) return false
      elapsed = 0
      board.tick()
      return true
    }
    Events.SubscribeToEvent('Update', (): void => {
      if (UI.GetWidth() !== viewportWidth || UI.GetHeight() !== viewportHeight) layout()
      const tapped: boolean = taps()
      const dropped: boolean = fall(Time.instance.GetTimeStep())
      if (tapped || dropped) paint()
    })
    return { page, down, move, cancel, up, cells, state: (): Board => board }
  }
}
