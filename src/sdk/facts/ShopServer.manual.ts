import type { MakerApiEntry } from '../MakerApiFacts.ts'
// ---@meta
// ---Server-side IAP API. Available only in UrhoXServer game scripts.
// ---Backed by the IAP subsystem (game/src/Engine/IAP).
// ---Both functions are plain table fields: call them with a dot, no self.
// ---@class ServerShop
// ---@class ShopUserOrdersCursor
// ---@field createdAt string Database timestamp returned by the previous page; pass it back unchanged
// ---@field orderId string Order ID returned by the previous page
// ---@class ShopUserOrdersOptions
// ---@field startTime? integer Inclusive created-at Unix timestamp in seconds; must be paired with endTime
// ---@field endTime? integer Exclusive created-at Unix timestamp in seconds; must be paired with startTime
// ---@field pageSize? integer Page size from 1 to 100; defaults to 20
// ---@field cursor? ShopUserOrdersCursor Cursor returned by the previous page
// ---@alias ShopDeliveryStatus
// ---| "pending_delivery" # Waiting for delivery
// ---| "delivered" # Delivery completed
// ---| "retrying" # Delivery retry in progress
// ---| "failed" # Delivery failed
// ---@class ShopUserOrder
// ---@field orderId string Platform Maker order ID
// ---@field productId string Merchant SKU ID; use this stable field to identify the product
// ---@field product table|nil Product snapshot captured when the order was created; its shape follows the historical product configuration and may contain id, name, price, tag, and delivery. Numeric values larger than Lua's exact integer range should be stored as strings by the producer.
// ---@field amount string Paid amount in CNY yuan, represented as an exact decimal string such as "6.00"
// ---@field deliveryStatus ShopDeliveryStatus|nil Delivery state
// ---@field createdAt number Order creation Unix timestamp in seconds
// ---@field deliveredAt number|nil Delivery completion Unix timestamp in seconds; nil before delivery
// ---@class ShopUserOrdersResult
// ---@field ok boolean Whether the query succeeded
// ---@field totalAmount? string Total paid amount in CNY yuan for the complete query range
// ---@field orderCount? string Total verified order count for the complete query range
// ---@field currency? string Currency code; currently CNY
// ---@field orders? ShopUserOrder[] Current page of orders
// ---@field nextCursor? ShopUserOrdersCursor Cursor for the next page; nil on the last page
// ---@field error? string Stable error code when ok is false
// ---@field message? string Error description when ok is false
// ---@field httpStatus? integer Payment-service HTTP status, or 0 for a network error
// ---@field retryable? boolean Whether retrying the query may succeed
// ---Query verified orders for a player in the current game and environment.
// ---The callback runs asynchronously on the server main thread.
// ---@param userId integer Maker user ID
// ---@param options ShopUserOrdersOptions|nil
// ---@param callback fun(result: ShopUserOrdersResult)
// ---@overload fun(userId: integer, callback: fun(result: ShopUserOrdersResult))
// ---@class ShopDeliveryContext
// ---@field orderId string Platform order ID
// ---@field userId integer Maker user ID
// ---@field productId string Merchant SKU ID
// ---@field productJson string Product snapshot JSON
// ---@field conn Connection|nil Current player connection
// ---Register the server-side delivery handler.
// ---@param callback fun(context: ShopDeliveryContext)
export class SourceFacts {
  private constructor() {}
  public static readonly entries: readonly MakerApiEntry[] = [
    {
      source: '.emmylua/ShopServer.manual.d.lua',
      line: 6,
      kind: 'class',
      owner: '',
      name: 'ServerShop',
      documentation: '',
      invocation: 'global',
      declaration: 'ServerShop',
      annotations: [],
    },
    {
      source: '.emmylua/ShopServer.manual.d.lua',
      line: 7,
      kind: 'value',
      owner: '',
      name: 'Shop',
      documentation: '',
      invocation: 'global',
      declaration: 'Shop = {}',
      annotations: [],
    },
    {
      source: '.emmylua/ShopServer.manual.d.lua',
      line: 9,
      kind: 'class',
      owner: '',
      name: 'ShopUserOrdersCursor',
      documentation: '',
      invocation: 'global',
      declaration: 'ShopUserOrdersCursor',
      annotations: [],
    },
    {
      source: '.emmylua/ShopServer.manual.d.lua',
      line: 10,
      kind: 'field',
      owner: 'ShopUserOrdersCursor',
      name: 'createdAt',
      documentation: '',
      invocation: 'instance',
      declaration:
        'createdAt string Database timestamp returned by the previous page; pass it back unchanged',
      annotations: [],
    },
    {
      source: '.emmylua/ShopServer.manual.d.lua',
      line: 11,
      kind: 'field',
      owner: 'ShopUserOrdersCursor',
      name: 'orderId',
      documentation: '',
      invocation: 'instance',
      declaration: 'orderId string Order ID returned by the previous page',
      annotations: [],
    },
    {
      source: '.emmylua/ShopServer.manual.d.lua',
      line: 13,
      kind: 'class',
      owner: '',
      name: 'ShopUserOrdersOptions',
      documentation: '',
      invocation: 'global',
      declaration: 'ShopUserOrdersOptions',
      annotations: [],
    },
    {
      source: '.emmylua/ShopServer.manual.d.lua',
      line: 14,
      kind: 'field',
      owner: 'ShopUserOrdersOptions',
      name: 'startTime?',
      documentation: '',
      invocation: 'instance',
      declaration:
        'startTime? integer Inclusive created-at Unix timestamp in seconds; must be paired with endTime',
      annotations: [],
    },
    {
      source: '.emmylua/ShopServer.manual.d.lua',
      line: 15,
      kind: 'field',
      owner: 'ShopUserOrdersOptions',
      name: 'endTime?',
      documentation: '',
      invocation: 'instance',
      declaration:
        'endTime? integer Exclusive created-at Unix timestamp in seconds; must be paired with startTime',
      annotations: [],
    },
    {
      source: '.emmylua/ShopServer.manual.d.lua',
      line: 16,
      kind: 'field',
      owner: 'ShopUserOrdersOptions',
      name: 'pageSize?',
      documentation: '',
      invocation: 'instance',
      declaration: 'pageSize? integer Page size from 1 to 100; defaults to 20',
      annotations: [],
    },
    {
      source: '.emmylua/ShopServer.manual.d.lua',
      line: 17,
      kind: 'field',
      owner: 'ShopUserOrdersOptions',
      name: 'cursor?',
      documentation: '',
      invocation: 'instance',
      declaration: 'cursor? ShopUserOrdersCursor Cursor returned by the previous page',
      annotations: [],
    },
    {
      source: '.emmylua/ShopServer.manual.d.lua',
      line: 19,
      kind: 'alias',
      owner: '',
      name: 'ShopDeliveryStatus',
      documentation: '',
      invocation: 'global',
      declaration: 'ShopDeliveryStatus',
      annotations: [
        '"pending_delivery" # Waiting for delivery',
        '"delivered" # Delivery completed',
        '"retrying" # Delivery retry in progress',
        '"failed" # Delivery failed',
      ],
    },
    {
      source: '.emmylua/ShopServer.manual.d.lua',
      line: 25,
      kind: 'class',
      owner: '',
      name: 'ShopUserOrder',
      documentation: '',
      invocation: 'global',
      declaration: 'ShopUserOrder',
      annotations: [],
    },
    {
      source: '.emmylua/ShopServer.manual.d.lua',
      line: 26,
      kind: 'field',
      owner: 'ShopUserOrder',
      name: 'orderId',
      documentation: '',
      invocation: 'instance',
      declaration: 'orderId string Platform Maker order ID',
      annotations: [],
    },
    {
      source: '.emmylua/ShopServer.manual.d.lua',
      line: 27,
      kind: 'field',
      owner: 'ShopUserOrder',
      name: 'productId',
      documentation: '',
      invocation: 'instance',
      declaration:
        'productId string Merchant SKU ID; use this stable field to identify the product',
      annotations: [],
    },
    {
      source: '.emmylua/ShopServer.manual.d.lua',
      line: 28,
      kind: 'field',
      owner: 'ShopUserOrder',
      name: 'product',
      documentation: '',
      invocation: 'instance',
      declaration:
        "product table|nil Product snapshot captured when the order was created; its shape follows the historical product configuration and may contain id, name, price, tag, and delivery. Numeric values larger than Lua's exact integer range should be stored as strings by the producer.",
      annotations: [],
    },
    {
      source: '.emmylua/ShopServer.manual.d.lua',
      line: 29,
      kind: 'field',
      owner: 'ShopUserOrder',
      name: 'amount',
      documentation: '',
      invocation: 'instance',
      declaration:
        'amount string Paid amount in CNY yuan, represented as an exact decimal string such as "6.00"',
      annotations: [],
    },
    {
      source: '.emmylua/ShopServer.manual.d.lua',
      line: 30,
      kind: 'field',
      owner: 'ShopUserOrder',
      name: 'deliveryStatus',
      documentation: '',
      invocation: 'instance',
      declaration: 'deliveryStatus ShopDeliveryStatus|nil Delivery state',
      annotations: [],
    },
    {
      source: '.emmylua/ShopServer.manual.d.lua',
      line: 31,
      kind: 'field',
      owner: 'ShopUserOrder',
      name: 'createdAt',
      documentation: '',
      invocation: 'instance',
      declaration: 'createdAt number Order creation Unix timestamp in seconds',
      annotations: [],
    },
    {
      source: '.emmylua/ShopServer.manual.d.lua',
      line: 32,
      kind: 'field',
      owner: 'ShopUserOrder',
      name: 'deliveredAt',
      documentation: '',
      invocation: 'instance',
      declaration:
        'deliveredAt number|nil Delivery completion Unix timestamp in seconds; nil before delivery',
      annotations: [],
    },
    {
      source: '.emmylua/ShopServer.manual.d.lua',
      line: 34,
      kind: 'class',
      owner: '',
      name: 'ShopUserOrdersResult',
      documentation: '',
      invocation: 'global',
      declaration: 'ShopUserOrdersResult',
      annotations: [],
    },
    {
      source: '.emmylua/ShopServer.manual.d.lua',
      line: 35,
      kind: 'field',
      owner: 'ShopUserOrdersResult',
      name: 'ok',
      documentation: '',
      invocation: 'instance',
      declaration: 'ok boolean Whether the query succeeded',
      annotations: [],
    },
    {
      source: '.emmylua/ShopServer.manual.d.lua',
      line: 36,
      kind: 'field',
      owner: 'ShopUserOrdersResult',
      name: 'totalAmount?',
      documentation: '',
      invocation: 'instance',
      declaration: 'totalAmount? string Total paid amount in CNY yuan for the complete query range',
      annotations: [],
    },
    {
      source: '.emmylua/ShopServer.manual.d.lua',
      line: 37,
      kind: 'field',
      owner: 'ShopUserOrdersResult',
      name: 'orderCount?',
      documentation: '',
      invocation: 'instance',
      declaration: 'orderCount? string Total verified order count for the complete query range',
      annotations: [],
    },
    {
      source: '.emmylua/ShopServer.manual.d.lua',
      line: 38,
      kind: 'field',
      owner: 'ShopUserOrdersResult',
      name: 'currency?',
      documentation: '',
      invocation: 'instance',
      declaration: 'currency? string Currency code; currently CNY',
      annotations: [],
    },
    {
      source: '.emmylua/ShopServer.manual.d.lua',
      line: 39,
      kind: 'field',
      owner: 'ShopUserOrdersResult',
      name: 'orders?',
      documentation: '',
      invocation: 'instance',
      declaration: 'orders? ShopUserOrder[] Current page of orders',
      annotations: [],
    },
    {
      source: '.emmylua/ShopServer.manual.d.lua',
      line: 40,
      kind: 'field',
      owner: 'ShopUserOrdersResult',
      name: 'nextCursor?',
      documentation: '',
      invocation: 'instance',
      declaration:
        'nextCursor? ShopUserOrdersCursor Cursor for the next page; nil on the last page',
      annotations: [],
    },
    {
      source: '.emmylua/ShopServer.manual.d.lua',
      line: 41,
      kind: 'field',
      owner: 'ShopUserOrdersResult',
      name: 'error?',
      documentation: '',
      invocation: 'instance',
      declaration: 'error? string Stable error code when ok is false',
      annotations: [],
    },
    {
      source: '.emmylua/ShopServer.manual.d.lua',
      line: 42,
      kind: 'field',
      owner: 'ShopUserOrdersResult',
      name: 'message?',
      documentation: '',
      invocation: 'instance',
      declaration: 'message? string Error description when ok is false',
      annotations: [],
    },
    {
      source: '.emmylua/ShopServer.manual.d.lua',
      line: 43,
      kind: 'field',
      owner: 'ShopUserOrdersResult',
      name: 'httpStatus?',
      documentation: '',
      invocation: 'instance',
      declaration: 'httpStatus? integer Payment-service HTTP status, or 0 for a network error',
      annotations: [],
    },
    {
      source: '.emmylua/ShopServer.manual.d.lua',
      line: 44,
      kind: 'field',
      owner: 'ShopUserOrdersResult',
      name: 'retryable?',
      documentation: '',
      invocation: 'instance',
      declaration: 'retryable? boolean Whether retrying the query may succeed',
      annotations: [],
    },
    {
      source: '.emmylua/ShopServer.manual.d.lua',
      line: 52,
      kind: 'function',
      owner: 'Shop',
      name: 'getUserOrders',
      documentation: '',
      invocation: 'static',
      declaration: 'Shop.getUserOrders(userId, options, callback) end',
      annotations: [
        '@param userId integer Maker user ID',
        '@param options ShopUserOrdersOptions|nil',
        '@param callback fun(result: ShopUserOrdersResult)',
        '@overload fun(userId: integer, callback: fun(result: ShopUserOrdersResult))',
      ],
    },
    {
      source: '.emmylua/ShopServer.manual.d.lua',
      line: 54,
      kind: 'class',
      owner: '',
      name: 'ShopDeliveryContext',
      documentation: '',
      invocation: 'global',
      declaration: 'ShopDeliveryContext',
      annotations: [],
    },
    {
      source: '.emmylua/ShopServer.manual.d.lua',
      line: 55,
      kind: 'field',
      owner: 'ShopDeliveryContext',
      name: 'orderId',
      documentation: '',
      invocation: 'instance',
      declaration: 'orderId string Platform order ID',
      annotations: [],
    },
    {
      source: '.emmylua/ShopServer.manual.d.lua',
      line: 56,
      kind: 'field',
      owner: 'ShopDeliveryContext',
      name: 'userId',
      documentation: '',
      invocation: 'instance',
      declaration: 'userId integer Maker user ID',
      annotations: [],
    },
    {
      source: '.emmylua/ShopServer.manual.d.lua',
      line: 57,
      kind: 'field',
      owner: 'ShopDeliveryContext',
      name: 'productId',
      documentation: '',
      invocation: 'instance',
      declaration: 'productId string Merchant SKU ID',
      annotations: [],
    },
    {
      source: '.emmylua/ShopServer.manual.d.lua',
      line: 58,
      kind: 'field',
      owner: 'ShopDeliveryContext',
      name: 'productJson',
      documentation: '',
      invocation: 'instance',
      declaration: 'productJson string Product snapshot JSON',
      annotations: [],
    },
    {
      source: '.emmylua/ShopServer.manual.d.lua',
      line: 59,
      kind: 'field',
      owner: 'ShopDeliveryContext',
      name: 'conn',
      documentation: '',
      invocation: 'instance',
      declaration: 'conn Connection|nil Current player connection',
      annotations: [],
    },
    {
      source: '.emmylua/ShopServer.manual.d.lua',
      line: 63,
      kind: 'function',
      owner: 'Shop',
      name: 'onDeliver',
      documentation: '',
      invocation: 'static',
      declaration: 'Shop.onDeliver(callback) end',
      annotations: ['@param callback fun(context: ShopDeliveryContext)'],
    },
  ]
}
