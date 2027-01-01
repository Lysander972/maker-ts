import { UI } from 'maker/ui'
import { Game as Demo } from '../src/main.js'
import { Log, LogLevel, Events } from 'maker'

class Pointer implements MakerPointerEvent {
  public readonly type: string
  public readonly pointerId: number = 1
  public readonly button: number = 0
  public readonly pressure: number = 1
  public readonly isPrimary: boolean = true
  public readonly timestamp: number = 0
  public readonly deltaX: number = 0
  public readonly deltaY: number = 0
  private stopped: boolean = false
  private prevented: boolean = false
  public constructor(
    public readonly x: number,
    public readonly y: number,
    public readonly buttons: number,
    public readonly pointerType: MakerPointerEvent['pointerType'],
  ) {
    this.type = pointerType
  }
  public IsPrimaryAction(): boolean {
    return this.button === 0
  }
  public IsPrimaryButton(): boolean {
    return this.button === 0
  }
  public IsSecondaryButton(): boolean {
    return this.button === 2
  }
  public IsMiddleButton(): boolean {
    return this.button === 1
  }
  public IsTouch(): boolean {
    return this.pointerType === 'touch'
  }
  public IsMouse(): boolean {
    return this.pointerType === 'mouse'
  }
  public IsPen(): boolean {
    return this.pointerType === 'pen'
  }
  public StopPropagation(): void {
    this.stopped = true
  }
  public IsPropagationStopped(): boolean {
    return this.stopped
  }
  public PreventDefault(): void {
    this.prevented = true
  }
  public IsDefaultPrevented(): boolean {
    return this.prevented
  }
  public Clone(): MakerPointerEvent {
    return new Pointer(this.x, this.y, this.buttons, this.pointerType)
  }
}

/**
 * @need verification: verification-ts-game-cases
 * @need verification: GAME_BLOCKS_TEST
 */
export class Game {
  private static mouse(x: number, y: number, buttons: number): MakerPointerEvent {
    return new Pointer(x, y, buttons, 'mouse')
  }
  private constructor() {}
  public static start(): void {
    const view: ReturnType<typeof Demo.start> = Demo.start()
    const surface = view.page.Find('surface').props
    const width = Number(surface.width)
    const height = Number(surface.height)
    for (const panel of [
      surface,
      view.page.Find('heading').props,
      view.page.Find('actions').props,
      view.page.Find('hint').props,
    ]) {
      if (
        Number(panel.left) < 0 ||
        Number(panel.top) < 0 ||
        Number(panel.left) + Number(panel.width) > UI.GetWidth() ||
        Number(panel.top) + Number(panel.height) > UI.GetHeight()
      )
        throw new Error('控件超出视口')
    }
    if (height < Math.min(UI.GetWidth(), UI.GetHeight()) * 0.6) throw new Error('棋盘过小')
    const cells = view.cells
    if (cells.length !== 96) throw new Error('格数错误')
    let first: number = 0
    cells.forEach((cell: MakerRuntimeWidget, index: number): void => {
      const props = cell.props
      const size = Number(props.width)
      if (index === 0) first = size
      if (
        size !== first ||
        size !== Number(props.height) ||
        Number(props.left) < 0 ||
        Number(props.top) < 0 ||
        Number(props.left) + size > width ||
        Number(props.top) + size > height
      )
        throw new Error('格子尺寸或边界错误')
      const column = index % 8
      const row = Math.floor(index / 8)
      const pitch = first + 3
      if (Number(props.left) !== 8 + column * pitch || Number(props.top) !== 8 + row * pitch)
        throw new Error('行列不对齐')
    })
    const pad: MakerRuntimeWidget = view.page.Find('pad')
    const original: string = view.page.Find('hint').GetText()
    view.page.Find('play').OnClick()
    const step = first + 3
    view.move(Game.mouse(200, 160, 0), pad)
    view.move(Game.mouse(220, 160, 1), pad)
    if (view.state().color(3) !== '#64e1e3') throw new Error('悬停或从外部滑入误触')
    view.down(Game.mouse(100, 100, 1), pad)
    view.move(Game.mouse(100 + step, 100 + step, 1), pad)
    if (view.state().color(12) !== '#64e1e3' || view.state().color(3) === '#64e1e3')
      throw new Error('按住拖动未生效')
    view.up(Game.mouse(100 + step, 100 + step, 0), pad)
    view.move(Game.mouse(12, 218, 0), pad)
    if (view.state().color(12) !== '#64e1e3') throw new Error('松开后误触')
    view.down(Game.mouse(100, 100, 1), pad)
    view.move(Game.mouse(100 - step, 100, 1), pad)
    view.cancel(Game.mouse(100 - step, 100, 0), pad)
    view.move(Game.mouse(220, 200, 1), pad)
    if (view.state().color(11) !== '#64e1e3') throw new Error('取消后误触')
    view.down(Game.mouse(100, 100, 1), pad)
    view.up(Game.mouse(100, 100, 0), pad)
    if (view.state().color(12) !== '#64e1e3') throw new Error('轻点旋转未生效')
    view.page.Find('reset').OnClick()
    if (view.page.Find('hint').GetText() !== original) return
    view.page.Find('play').OnClick()
    Events.SubscribeToEvent('PostUpdate', (): void => {
      if (view.state().playing() && view.state().color(3) !== '#64e1e3') {
        view.page.Find('play').OnClick()
        Log.instance.Write(LogLevel.LOG_INFO, 'PASS_blocks')
      }
    })
  }
}
