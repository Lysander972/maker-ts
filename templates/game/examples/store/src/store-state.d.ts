declare module 'maker/native/store-state' {
  export type PurchaseResult = 'insufficient' | 'purchased'
  export interface StoreState {
    GetProduct(): string
    GetBalance(): number
    SetBalance(balance: number): void
    Purchase(price: number): PurchaseResult
  }
  export const store: StoreState
}
