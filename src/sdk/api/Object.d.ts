/** @noSelf */
declare module 'maker/internal' {
  interface Object extends Omit<
    RefCounted,
    | 'type'
    | 'typeName'
    | 'category'
    | 'GetType'
    | 'GetTypeName'
    | 'GetCategory'
    | 'SetBlockEvents'
    | 'GetBlockEvents'
    | 'Dispose'
    | 'SendEvent'
    | 'HasSubscribedToEvent'
    | 'HasSubscribedToEvent'
  > {
    type: StringHash | string
    typeName: string
    category: string
    GetType(): StringHash | string
    GetTypeName(): string
    GetCategory(): string
    SetBlockEvents(block: boolean): LuaMultiReturn<[undefined]>
    GetBlockEvents(): boolean
    Dispose(): LuaMultiReturn<[undefined]>
    SendEvent(eventName: string, eventData?: VariantMap): LuaMultiReturn<[undefined]>
    HasSubscribedToEvent(eventName: string): boolean
    HasSubscribedToEvent(sender: Object, eventName: string): boolean
  }
  const Object: {}
}
