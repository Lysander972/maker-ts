import { Option } from 'static-oop-for-aot'

interface Body extends Array<number> {
  0: number
}

/**
 * @need implementation: impl-ts-game-cases
 */
export class Board {
  private heading: number = 1
  private next: number = 1
  private active: boolean = false
  private end: string = ''
  private readonly body: Body
  private food: number
  public constructor(body: Body = [76, 75, 74, 73], food: number = 79) {
    this.body = body
    this.food = food
  }
  public stats(): string {
    return '长度  ' + String(this.body.length)
  }
  public message(): string {
    if (this.end !== '') return this.end
    return this.active ? '吃红果，避开墙和蛇身' : '滑动或用方向键转向'
  }
  public toggle(): void {
    if (this.end === '') this.active = !this.active
  }
  public playing(): boolean {
    return this.active
  }
  public turn(delta: number): void {
    if (this.end !== '' || delta === -this.heading) return
    this.next = delta
    this.active = true
  }
  private feed(): void {
    const free: number[] = []
    for (let i: number = 0; i < 144; i += 1) if (!this.body.includes(i)) free.push(i)
    if (free.length === 0) {
      this.end = '填满全场，挑战成功！'
      this.active = false
    } else {
      const slot: number = Math.floor(Math.random() * free.length)
      Option.fromUndefined(free[slot]).tapSome((cell: number): void => {
        this.food = cell
      })
    }
  }
  public tick(): void {
    if (!this.active) return
    this.heading = this.next
    const head: number = this.body[0]
    const pos: number = head + this.heading
    const wall: boolean = pos < 0 || pos >= 144 || Math.abs((pos % 12) - (head % 12)) > 1
    if (wall || this.body.slice(0, -1).includes(pos)) {
      this.end = '撞到了！点重开再试'
      this.active = false
      return
    }
    this.body.unshift(pos)
    if (pos === this.food) this.feed()
    else this.body.pop()
  }
  public color(i: number): string {
    if (i === this.body[0]) return '#e5fa85'
    if (this.body.includes(i)) return '#64dfad'
    if (i === this.food) return '#ff735d'
    return '#204b46'
  }
}
