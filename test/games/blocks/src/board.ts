import { Option, UncheckedException } from 'static-oop-for-aot'

class InvalidCell extends UncheckedException {
  private readonly index: number
  public constructor(index: number) {
    super('无效的棋盘格')
    this.index = index
  }
  public override get name(): string {
    return 'InvalidCell(' + String(this.index) + ')'
  }
}

/**
 * @need implementation: impl-ts-game-cases
 */
export class Board {
  private readonly pieces: number[][] = [
    [0, 1, 2],
    [0, 8, 9],
    [0, 1, 2, 8, 10],
    [1, 8, 9, 10, 17],
    [0, 8, 16, 17, 18],
  ]
  private kind: number = 1
  private shape: number[] = [0, 8, 9]
  private x: number = 3
  private y: number = 0
  private lines: number = 0
  private active: boolean = false
  private over: boolean = false
  private readonly field: number[]
  public constructor(field: number[] = []) {
    this.field = field
    if (this.field.length === 0) for (let i: number = 0; i < 96; i += 1) this.field.push(0)
  }
  public stats(): string {
    return '消行  ' + String(this.lines)
  }
  public message(): string {
    if (this.over) return '堆到顶了，点重开再试'
    return this.active ? '按住拖动 · 轻点旋转' : '横拖平移 · 下拖加速'
  }
  public playing(): boolean {
    return this.active
  }
  public toggle(): void {
    if (this.over) return
    this.active = !this.active
  }
  private positions(): number[] {
    return this.shape.map((p: number): number => p + this.x + this.y * 8)
  }
  private fits(x: number, y: number, shape: readonly number[]): boolean {
    return shape.every(
      (p: number): boolean =>
        x + (p % 8) >= 0 &&
        x + (p % 8) < 8 &&
        Option.fromUndefined(this.field[p + x + y * 8])
          .filter((cell: number): boolean => cell === 0)
          .isSome(),
    )
  }
  public landing(): number[] {
    let row: number = this.y
    while (this.fits(this.x, row + 1, this.shape)) row += 1
    return this.shape.map((p: number): number => p + this.x + row * 8)
  }
  public slide(dx: number): void {
    if (this.active && this.fits(this.x + dx, this.y, this.shape)) this.x += dx
  }
  public rotate(): void {
    if (!this.active) return
    let height: number = 0
    for (const p of this.shape) height = Math.max(height, Math.floor(p / 8))
    const rotated: number[] = this.shape.map(
      (p: number): number => (p % 8) * 8 + height - Math.floor(p / 8),
    )
    if (this.fits(this.x, this.y, rotated)) this.shape = rotated
  }
  private lock(): void {
    this.positions().forEach((p: number): void => {
      this.field[p] = this.kind + 1
    })
    for (let r: number = 0; r < 12; r += 1) {
      if (!this.field.slice(r * 8, r * 8 + 8).includes(0)) {
        this.field.splice(r * 8, 8)
        this.field.unshift(0, 0, 0, 0, 0, 0, 0, 0)
        this.lines += 1
      }
    }
    this.x = 3
    this.y = 0
    this.kind = Math.floor(Math.random() * this.pieces.length)
    this.shape = this.pieces.slice(this.kind, this.kind + 1).flat()
    this.over = !this.fits(this.x, this.y, this.shape)
    if (this.over) this.active = false
  }
  public tick(): void {
    if (!this.active) return
    if (this.fits(this.x, this.y + 1, this.shape)) this.y += 1
    else this.lock()
  }
  public drop(): void {
    if (!this.active) return
    while (this.fits(this.x, this.y + 1, this.shape)) this.y += 1
    this.lock()
  }
  public color(i: number): string {
    const palette: string[] = ['#1c2340', '#f9bc68', '#64e1e3', '#f28bb4', '#be9aff', '#85dc94']
    const key: Option<number> = this.positions().includes(i)
      ? Option.Some(this.kind + 1)
      : Option.fromUndefined(this.field[i])
    const color: Option<string> = key.flatMap((value: number): Option<string> =>
      Option.fromUndefined(palette[value]),
    )
    if (color.isNone()) throw new InvalidCell(i)
    return color.value
  }
}
