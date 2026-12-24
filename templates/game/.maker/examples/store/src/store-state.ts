/**
 * @need implementation: impl-maker-store-sample
 */
export class Store {
  public readonly product: string = "Starlight Expedition Collector's Backpack"
  private balance: number

  public constructor(balance: number) {
    this.balance = balance
  }

  public getBalance(): number {
    return this.balance
  }

  public purchase(price: number): boolean {
    if (this.balance < price) return false
    this.balance -= price
    return true
  }
}
