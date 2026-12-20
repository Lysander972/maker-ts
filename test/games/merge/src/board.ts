// @need implementation: impl-ts-game-cases
export class Board {
  private score: number = 0
  private end: string = ''
  public constructor(
    private readonly tiles: number[] = [0, 0, 0, 0, 0, 2, 0, 0, 0, 0, 2, 0, 0, 0, 0, 0],
  ) {}
  public value(i: number): number {
    return Number(this.tiles[i])
  }
  public stats(): string {
    return '得分  ' + String(this.score)
  }
  public message(): string {
    return this.end === '' ? '滑动或方向键移动，合成 2048' : this.end
  }
  private line(start: number, stride: number): boolean {
    const line: number[] = []
    for (let i: number = 0; i < 4; i++) {
      const v: number = this.value(start + i * stride)
      if (v > 0) line.push(v)
    }
    const merged: number[] = []
    for (let k: number = 0; k < line.length; k++) {
      let v: number = Number(line[k])
      if (v === line[k + 1]) {
        v *= 2
        this.score += v
        k++
      }
      merged.push(v)
    }
    let changed: boolean = false
    for (let j: number = 0; j < 4; j++) {
      const value: number = j < merged.length ? Number(merged[j]) : 0
      const index: number = start + j * stride
      if (value !== this.value(index)) changed = true
      this.tiles[index] = value
    }
    return changed
  }
  private movesLeft(): boolean {
    for (let i: number = 0; i < 16; i++) {
      const n: number = this.value(i)
      if (n === 0 || (i % 4 < 3 && n === this.tiles[i + 1]) || n === this.tiles[i + 4]) return true
    }
    return false
  }
  public move(direction: number): void {
    if (this.end !== '') return
    const step: number = Math.abs(direction)
    let moved: boolean = false
    for (let i: number = 0; i < 4; i++) {
      const start: number = i * (5 - step) + (direction < 0 ? step * 3 : 0)
      if (this.line(start, direction)) moved = true
    }
    if (moved) this.spawn()
    if (this.tiles.includes(2048)) this.end = '合成 2048，挑战成功！'
    else if (!this.movesLeft()) this.end = '没有空位了，再来一局'
  }
  private spawn(): void {
    const empty: number[] = []
    for (let i: number = 0; i < 16; i++) if (this.value(i) === 0) empty.push(i)
    const slot: number = Math.floor(Math.random() * empty.length)
    const index: number = Number(empty[slot])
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
    return String(colors[rank])
  }
}
