import { Option, UncheckedException } from 'static-oop-for-aot'

class InvalidIndex extends UncheckedException {
  private readonly index: number
  public constructor(index: number) {
    super('无效的下标')
    this.index = index
  }
  public override get name(): string {
    return 'InvalidIndex(' + String(this.index) + ')'
  }
}

/**
 * @need implementation: impl-ts-game-cases
 */
export interface Motion {
  readonly from: number
  readonly to: number
}
export class Board {
  public readonly motions: Motion[] = []
  public readonly merged: number[] = []
  private spawnIndex: number = -1
  public get spawned(): number {
    return this.spawnIndex
  }
  private score: number = 0
  private end: string = ''
  private readonly tiles: number[]
  public constructor(tiles: number[] = [0, 0, 0, 0, 0, 2, 0, 0, 0, 0, 2, 0, 0, 0, 0, 0]) {
    this.tiles = tiles
  }
  private static at<T>(items: readonly T[], index: number): T {
    const item: Option<T> = Option.fromUndefined(items[index])
    if (item.isNone()) throw new InvalidIndex(index)
    return item.value
  }
  public value(i: number): number {
    return Board.at(this.tiles, i)
  }
  public stats(): string {
    return '得分  ' + String(this.score)
  }
  public message(): string {
    return this.end === '' ? '滑动或用方向键合并数字' : this.end
  }
  private line(start: number, stride: number): boolean {
    const sources: number[] = []
    for (let i: number = 0; i < 4; i += 1) {
      const index: number = start + i * stride
      if (this.value(index) > 0) sources.push(index)
    }
    let changed: boolean = false
    let count: number = 0
    for (let k: number = 0; k < sources.length; k += 1) {
      const from: number = Board.at(sources, k)
      const to: number = start + count * stride
      let value: number = this.value(from)
      this.motions.push({ from, to })
      if (from !== to) changed = true
      const next: Option<number> = Option.fromUndefined(sources[k + 1])
      if (next.isSome() && this.value(next.value) === value) {
        k += 1
        this.motions.push({ from: next.value, to })
        this.merged.push(to)
        value *= 2
        this.score += value
        changed = true
      }
      this.tiles[to] = value
      count += 1
    }
    for (let j: number = count; j < 4; j += 1) this.tiles[start + j * stride] = 0
    return changed
  }
  private movesLeft(): boolean {
    for (let i: number = 0; i < 16; i += 1) {
      const n: number = this.value(i)
      if (n === 0 || (i % 4 < 3 && n === this.value(i + 1)) || (i < 12 && n === this.value(i + 4)))
        return true
    }
    return false
  }
  public move(direction: number): void {
    this.motions.length = 0
    this.merged.length = 0
    this.spawnIndex = -1
    if (this.end !== '') return
    const step: number = Math.abs(direction)
    let moved: boolean = false
    for (let i: number = 0; i < 4; i += 1) {
      const start: number = i * (5 - step) + (direction < 0 ? step * 3 : 0)
      if (this.line(start, direction)) moved = true
    }
    if (moved) this.spawn()
    if (this.tiles.includes(2048)) this.end = '合成 2048，挑战成功！'
    else if (!this.movesLeft()) this.end = '没有空位了，再来一局'
  }
  private spawn(): void {
    const empty: number[] = []
    for (let i: number = 0; i < 16; i += 1) if (this.value(i) === 0) empty.push(i)
    const slot: number = Math.floor(Math.random() * empty.length)
    const index: number = Board.at(empty, slot)
    this.spawnIndex = index
    this.tiles[index] = Math.random() < 0.9 ? 2 : 4
  }
  public color(i: number): string {
    const colors: string[] = [
      '#514039',
      '#ffdfa1',
      '#ffc46f',
      '#ff9b60',
      '#ff7460',
      '#ed716f',
      '#df7498',
      '#c68be6',
      '#b09afd',
      '#80cdde',
      '#65dabe',
      '#fff590',
    ]
    const n: number = this.value(i)
    const rank: number = n === 0 ? 0 : Math.round(Math.log(n) / Math.log(2))
    return Board.at(colors, rank)
  }
}
