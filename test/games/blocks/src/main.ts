import screen from './screen.jsx'
import { Board } from './board.js'
import { UI } from 'maker/ui'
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
  KEY_X,
} from 'maker'

// @need implementation: impl-ts-game-cases
interface View {
  readonly page: MakerUiInstance
  readonly down: MakerWidgetEvents['onPointerDown']
  readonly move: MakerWidgetEvents['onPointerMove']
  readonly up: MakerWidgetEvents['onPointerUp']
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
    let startX: number = 0
    let startY: number = 0
    let lastX: number = 0
    let lastY: number = 0
    let steps: number = 0
    const down: MakerWidgetEvents['onPointerDown'] = (event: MakerPointerEvent): void => {
      startX = event.x
      startY = event.y
      lastX = event.x
      lastY = event.y
      steps = 0
    }
    const move: MakerWidgetEvents['onPointerMove'] = (event: MakerPointerEvent): void => {
      let dirty: boolean = false
      while (event.x - lastX <= -24) {
        board.slide(-1)
        lastX -= 24
        steps++
        dirty = true
      }
      while (event.x - lastX >= 24) {
        board.slide(1)
        lastX += 24
        steps++
        dirty = true
      }
      while (event.y - lastY >= 24) {
        board.tick()
        lastY += 24
        steps++
        dirty = true
      }
      if (dirty) paint()
    }
    const up: MakerWidgetEvents['onPointerUp'] = (event: MakerPointerEvent): void => {
      const dx: number = event.x - startX
      const dy: number = event.y - startY
      if (steps === 0 && Math.abs(dx) < 16 && Math.abs(dy) < 16) board.rotate()
      else if (steps === 0 && dy > 72 && Math.abs(dy) > Math.abs(dx)) board.drop()
      paint()
    }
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
      down,
      move,
      up,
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
      const row: MakerRuntimeWidget = UI.Panel({
        flexDirection: 'row',
        gap: 2,
        flexGrow: 1,
        flexBasis: 0,
        minHeight: 0,
        width: '100%',
      })
      page.Find('grid').AddChild(row)
      for (let x: number = 0; x < 8; x++) {
        const cell: MakerRuntimeWidget = UI.Panel({
          flexGrow: 1,
          height: '100%',
          borderRadius: 4,
        })
        cells.push(cell)
        row.AddChild(cell)
      }
    }
    UI.SetRoot(page.GetRoot())
    paint()
    const taps: () => boolean = (): boolean => {
      if (input.GetKeyPress(KEY_LEFT) || input.GetKeyPress(KEY_A)) {
        board.slide(-1)
        return true
      }
      if (input.GetKeyPress(KEY_RIGHT) || input.GetKeyPress(KEY_D)) {
        board.slide(1)
        return true
      }
      if (input.GetKeyPress(KEY_UP) || input.GetKeyPress(KEY_W) || input.GetKeyPress(KEY_X)) {
        board.rotate()
        return true
      }
      if (input.GetKeyPress(KEY_SPACE)) {
        board.drop()
        return true
      }
      if (input.GetKeyPress(KEY_P)) {
        board.toggle()
        return true
      }
      if (!input.GetKeyPress(KEY_R)) return false
      board = new Board()
      elapsed = 0
      return true
    }
    const fall: (dt: number) => boolean = (dt: number): boolean => {
      if (!board.playing()) return false
      elapsed += dt
      const interval: number = input.GetKeyDown(KEY_DOWN) || input.GetKeyDown(KEY_S) ? 0.05 : 0.55
      if (elapsed < interval) return false
      elapsed = 0
      board.tick()
      return true
    }
    SubscribeToEvent('Update', (): void => {
      const tapped: boolean = taps()
      const dropped: boolean = fall(time.GetTimeStep())
      if (tapped || dropped) paint()
    })
    return { page, down, move, up, cells, state: (): Board => board }
  }
}
