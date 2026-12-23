/**
 * @need implementation: impl-public-site
 */
interface Offer<Coins extends number, Vouchers extends number> {
  readonly coins: Coins
  readonly vouchers: Vouchers
  limit: number
  readonly label: string
}

interface Catalog {
  coins: Offer<number, 0>
  voucher: Offer<0, number>
  gift: Offer<0, 0>
  mixed: Offer<number, number>
}

export class Shop {
  private readonly offers: Catalog = {
    coins: { coins: 30, vouchers: 0, limit: 2, label: 'Paid' },
    voucher: { coins: 0, vouchers: 1, limit: 2, label: 'Redeemed' },
    gift: { coins: 0, vouchers: 0, limit: 1, label: 'Claimed' },
    mixed: { coins: 20, vouchers: 1, limit: 1, label: 'Combined' },
  }

  public constructor(
    private coins: number,
    private vouchers: number,
    private stock: number,
  ) {}

  public buy(mode: keyof Catalog): string {
    const offer = this.offers[mode]
    if (this.stock === 0) return 'Sold out'
    if (offer.limit === 0) return 'Limit'
    if (this.coins < offer.coins) return 'Need coins'
    if (this.vouchers < offer.vouchers) return 'Need voucher'

    this.coins -= offer.coins
    this.vouchers -= offer.vouchers
    this.stock--
    offer.limit--
    return offer.label
  }

  public state(mode: keyof Catalog): string {
    return [this.coins, this.vouchers, this.stock, this.offers[mode].limit].join(',')
  }
}
