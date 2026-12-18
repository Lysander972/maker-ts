// @need implementation: impl-ts-game-cases
export class Board {
  private readonly puzzle: string =
    '530070000600195000098000060800060003400803001700020006060000280000419005000080079'
  private readonly digits: number[] = []
  private selected: number = 2
  private note: string = '选中空格，再点数字'
  private done: boolean = false
  public constructor() {
    for (let i: number = 0; i < 81; i++) this.digits.push(Number(this.puzzle.charAt(i)))
  }
  public value(i: number): number {
    return Number(this.digits[i])
  }
  public stats(): string {
    return '剩余  ' + String(this.digits.filter((n: number): boolean => n === 0).length)
  }
  public message(): string {
    return this.note
  }
  private fixed(i: number): boolean {
    return this.puzzle.charAt(i) !== '0'
  }
  public select(i: number): void {
    if (this.done) return
    this.selected = i
    this.note = this.fixed(i) ? '题目数字不可修改' : '选择数字或擦除'
  }
  private peer(i: number): boolean {
    const s: number = this.selected
    return (
      i % 9 === s % 9 ||
      Math.floor(i / 9) === Math.floor(s / 9) ||
      (Math.floor(i / 27) === Math.floor(s / 27) &&
        Math.floor((i % 9) / 3) === Math.floor((s % 9) / 3))
    )
  }
  public enter(n: number): void {
    if (this.done || this.fixed(this.selected)) return
    for (let i: number = 0; i < 81; i++) {
      if (n > 0 && i !== this.selected && this.peer(i) && this.value(i) === n) {
        this.note = '行、列或宫内已有 ' + String(n)
        return
      }
    }
    this.digits[this.selected] = n
    this.done = !this.digits.includes(0)
    this.note = this.done ? '全部正确，解题成功！' : '选中空格，再点数字'
  }
  public color(i: number): string {
    if (i === this.selected) return '#ffbe6b'
    if (!this.fixed(i) && this.value(i) > 0) return '#8fe5d1'
    if (this.peer(i)) return '#c6defa'
    return this.fixed(i) ? '#e4edf8' : '#ffffff'
  }
}
