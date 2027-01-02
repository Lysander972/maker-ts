/** @noSelf */
declare module 'maker/internal' {
  interface ServerShop {}
  const Shop: {
    /**
     * @param userId - Maker user ID
     * @luaParameterTypes integer,fun(result: ShopUserOrdersResult)
     * @noSelf
     */
    getUserOrders(
      userId: number,
      callback: (this: void, result: ShopUserOrdersResult) => void,
    ): void
    /**
     * @param userId - Maker user ID
     * @noSelf
     */
    getUserOrders(
      userId: number,
      options: ShopUserOrdersOptions | undefined,
      callback: (this: void, result: ShopUserOrdersResult) => void,
    ): void
    /** @noSelf */
    onDeliver(callback: (this: void, context: ShopDeliveryContext) => void): void
  }
  interface ShopUserOrdersCursor {
    /** Database timestamp returned by the previous page; pass it back unchanged */
    createdAt: string
    /** Order ID returned by the previous page */
    orderId: string
  }
  interface ShopUserOrdersOptions {
    /** Inclusive created-at Unix timestamp in seconds; must be paired with endTime */
    startTime?: number
    /** Exclusive created-at Unix timestamp in seconds; must be paired with startTime */
    endTime?: number
    /** Page size from 1 to 100; defaults to 20 */
    pageSize?: number
    /** Cursor returned by the previous page */
    cursor?: ShopUserOrdersCursor
  }
  type ShopDeliveryStatus = 'pending_delivery' | 'delivered' | 'retrying' | 'failed'
  interface ShopUserOrder {
    /** Platform Maker order ID */
    orderId: string
    /** Merchant SKU ID; use this stable field to identify the product */
    productId: string
    /** Product snapshot captured when the order was created; its shape follows the historical product configuration and may contain id, name, price, tag, and delivery. Numeric values larger than Lua's exact integer range should be stored as strings by the producer. */
    product: Record<string | number, unknown> | undefined
    /** Paid amount in CNY yuan, represented as an exact decimal string such as "6.00" */
    amount: string
    /** Delivery state */
    deliveryStatus: ShopDeliveryStatus | undefined
    /** Order creation Unix timestamp in seconds */
    createdAt: number
    /** Delivery completion Unix timestamp in seconds; nil before delivery */
    deliveredAt: number | undefined
  }
  interface ShopUserOrdersResult {
    /** Whether the query succeeded */
    ok: boolean
    /** Total paid amount in CNY yuan for the complete query range */
    totalAmount?: string
    /** Total verified order count for the complete query range */
    orderCount?: string
    /** Currency code; currently CNY */
    currency?: string
    /** Current page of orders */
    orders?: ReadonlyArray<ShopUserOrder>
    /** Cursor for the next page; nil on the last page */
    nextCursor?: ShopUserOrdersCursor
    /** Stable error code when ok is false */
    error?: string
    /** Error description when ok is false */
    message?: string
    /** Payment-service HTTP status, or 0 for a network error */
    httpStatus?: number
    /** Whether retrying the query may succeed */
    retryable?: boolean
  }
  interface ShopDeliveryContext {
    /** Platform order ID */
    orderId: string
    /** Maker user ID */
    userId: number
    /** Merchant SKU ID */
    productId: string
    /** Product snapshot JSON */
    productJson: string
    /** Current player connection */
    conn: Connection | undefined
  }
}
