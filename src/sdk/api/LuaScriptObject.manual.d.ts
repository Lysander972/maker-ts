/** @noSelf */
declare module 'maker/internal' {
  interface LuaScriptObject {
    node: Node
    instance: LuaScriptInstance
    [key: string]: unknown | ((...args: never[]) => unknown)
    GetNode(): Node
    SubscribeToEvent(
      eventType: StringHash | string,
      callback: ((this: void, eventType: StringHash, eventData: VariantMap) => void) | string,
    ): void
    SubscribeToEvent(
      sender: Object,
      eventType: StringHash | string,
      callback: ((this: void, eventType: StringHash, eventData: VariantMap) => void) | string,
    ): void
    UnsubscribeFromEvent(eventType: StringHash | string): void
    UnsubscribeFromEvent(sender: Object, eventType: StringHash | string): void
    UnsubscribeFromEvents(sender: Object): void
    UnsubscribeFromAllEvents(): void
    UnsubscribeFromAllEventsExcept(exceptions: ReadonlyArray<string>): void
    HasSubscribedToEvent(eventType: StringHash | string): boolean
    HasSubscribedToEvent(sender: Object, eventType: StringHash | string): boolean
  }
  const LuaScriptObject: {
    Start: ((this: void) => void) | undefined
    Stop: ((this: void) => void) | undefined
    DelayedStart: ((this: void) => void) | undefined
    Update: ((this: void, timeStep: number) => void) | undefined
    PostUpdate: ((this: void, timeStep: number) => void) | undefined
    FixedUpdate: ((this: void, timeStep: number) => void) | undefined
    FixedPostUpdate: ((this: void, timeStep: number) => void) | undefined
    Load: ((this: void, deserializer: Deserializer) => void) | undefined
    Save: ((this: void, serializer: Serializer) => void) | undefined
    ReadNetworkUpdate: ((this: void, deserializer: Deserializer) => void) | undefined
    WriteNetworkUpdate: ((this: void, serializer: Serializer) => void) | undefined
    ApplyAttributes: ((this: void) => void) | undefined
    TransformChanged: ((this: void) => void) | undefined
  }
  function ScriptObject(): LuaScriptObject
}
