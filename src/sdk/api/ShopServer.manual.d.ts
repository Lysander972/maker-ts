/** @noSelf */
declare module 'maker/internal' {
  interface ServerShop {}
  const Shop: {
    /** @noSelf */
    getUserOrders(
      userId: number,
      callback: (this: void, result: ShopUserOrdersResult) => void,
    ): void
    /** @noSelf */
    getUserOrders(
      userId: number,
      options: ShopUserOrdersOptions | undefined,
      callback: (this: void, result: ShopUserOrdersResult) => void,
    ): void
    /** @noSelf */
    onDeliver(callback: (this: void, context: ShopDeliveryContext) => void): void
  }
  interface ShopUserOrdersCursor {
    createdAt: string
    orderId: string
  }
  interface ShopUserOrdersOptions {
    startTime?: number
    endTime?: number
    pageSize?: number
    cursor?: ShopUserOrdersCursor
  }
  type ShopDeliveryStatus = 'pending_delivery' | 'delivered' | 'retrying' | 'failed'
  interface ShopUserOrder {
    orderId: string
    productId: string
    product: Record<string | number, unknown> | undefined
    amount: string
    deliveryStatus: ShopDeliveryStatus | undefined
    createdAt: number
    deliveredAt: number | undefined
  }
  interface ShopUserOrdersResult {
    ok: boolean
    totalAmount?: string
    orderCount?: string
    currency?: string
    orders?: ReadonlyArray<ShopUserOrder>
    nextCursor?: ShopUserOrdersCursor
    error?: string
    message?: string
    httpStatus?: number
    retryable?: boolean
  }
  interface ShopDeliveryContext {
    orderId: string
    userId: number
    productId: string
    productJson: string
    conn: Connection | undefined
  }
}
