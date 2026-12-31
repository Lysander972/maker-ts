/** @noSelf */
declare module 'maker/internal' {
  interface LuaScriptObject {
    node: Node
    instance: LuaScriptInstance
    [key: string]: unknown | ((...args: never[]) => unknown)
    GetNode(): Node
    SubscribeToEvent(
      eventType: StringHash | string,
      callback: ((eventType: StringHash, eventData: VariantMap) => void) | string,
    ): void
    SubscribeToEvent(
      sender: Object,
      eventType: StringHash | string,
      callback: ((eventType: StringHash, eventData: VariantMap) => void) | string,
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
    Start: (() => void) | undefined
    Stop: (() => void) | undefined
    DelayedStart: (() => void) | undefined
    Update: ((timeStep: number) => void) | undefined
    PostUpdate: ((timeStep: number) => void) | undefined
    FixedUpdate: ((timeStep: number) => void) | undefined
    FixedPostUpdate: ((timeStep: number) => void) | undefined
    Load: ((deserializer: Deserializer) => void) | undefined
    Save: ((serializer: Serializer) => void) | undefined
    ReadNetworkUpdate: ((deserializer: Deserializer) => void) | undefined
    WriteNetworkUpdate: ((serializer: Serializer) => void) | undefined
    ApplyAttributes: (() => void) | undefined
    TransformChanged: (() => void) | undefined
  }
  function ScriptObject(): LuaScriptObject
}
