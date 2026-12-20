// @need implementation: impl-public-site
export enum Payment {
  Coins = 'coins',
  Voucher = 'voucher',
  Gift = 'gift',
  Mixed = 'mixed',
}

interface Price {
  readonly coins: number
  readonly vouchers: number
}

const prices: Record<Payment, Price> = {
  coins: { coins: 30, vouchers: 0 },
  voucher: { coins: 0, vouchers: 1 },
  gift: { coins: 0, vouchers: 0 },
  mixed: { coins: 20, vouchers: 1 },
}

const limits: Record<Payment, number> = {
  coins: 2,
  voucher: 2,
  gift: 1,
  mixed: 1,
}

const labels: Record<Payment, string> = {
  coins: 'Paid',
  voucher: 'Redeemed',
  gift: 'Claimed',
  mixed: 'Combined',
}

export class Shop {
  private readonly remaining = { ...limits }

  public constructor(
    private coins: number,
    private vouchers: number,
    private stock: number,
  ) {}

  public buy(mode: Payment): string {
    const price = prices[mode]
    if (this.stock === 0) return 'Sold out'
    if (this.remaining[mode] === 0) return 'Limit'
    if (this.coins < price.coins) return 'Need coins'
    if (this.vouchers < price.vouchers) return 'Need voucher'

    this.coins -= price.coins
    this.vouchers -= price.vouchers
    this.stock--
    this.remaining[mode]--
    return labels[mode]
  }

  public state(mode: Payment): string {
    return [this.coins, this.vouchers, this.stock, this.remaining[mode]].join(',')
  }
}
