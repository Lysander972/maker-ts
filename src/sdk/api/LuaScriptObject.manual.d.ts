/** @noSelf */
declare module 'maker/internal' {
  /**
   * Base class for Lua script objects created via ScriptObject()
   * Script objects can be attached to nodes via Node:CreateScriptObject()
   */
  interface LuaScriptObject {
    /** The scene node this script is attached to */
    node: Node
    /** The LuaScriptInstance component */
    instance: LuaScriptInstance
    /** Custom fields */
    [key: string]: unknown | ((...args: never[]) => unknown)
    /** Get the scene node this script is attached to */
    GetNode(): Node
    /**
     * When using self:SubscribeToEvent(), the callback receives (self, eventType, eventData)
     * @param eventType - Event type
     * @param callback - Handler function or method name
     */
    SubscribeToEvent(
      eventType: StringHash | string,
      callback:
        | ((
            this: void,
            self: LuaScriptObject,
            eventType: StringHash,
            eventData: VariantMap,
          ) => void)
        | string,
    ): void
    /**
     * Subscribe to an event from a specific sender
     * When using self:SubscribeToEvent(), the callback receives (self, eventType, eventData)
     * @param sender - Event sender
     * @param eventType - Event type
     * @param callback - Handler function or method name
     */
    SubscribeToEvent(
      sender: Object,
      eventType: StringHash | string,
      callback:
        | ((
            this: void,
            self: LuaScriptObject,
            eventType: StringHash,
            eventData: VariantMap,
          ) => void)
        | string,
    ): void
    /**
     * Unsubscribe from a global event
     * @param eventType - Event type
     */
    UnsubscribeFromEvent(eventType: StringHash | string): void
    /**
     * Unsubscribe from an event from a specific sender
     * @param sender - Event sender
     * @param eventType - Event type
     */
    UnsubscribeFromEvent(sender: Object, eventType: StringHash | string): void
    /**
     * Unsubscribe from all events from a sender
     * @param sender - Event sender
     */
    UnsubscribeFromEvents(sender: Object): void
    /** Unsubscribe from all events */
    UnsubscribeFromAllEvents(): void
    /**
     * Unsubscribe from all events except specified ones
     * @param exceptions - Event names to keep
     */
    UnsubscribeFromAllEventsExcept(exceptions: ReadonlyArray<string>): void
    /**
     * Check if subscribed to a global event
     * @param eventType - Event type
     */
    HasSubscribedToEvent(eventType: StringHash | string): boolean
    /**
     * Check if subscribed to an event from a specific sender
     * @param sender - Event sender
     * @param eventType - Event type
     */
    HasSubscribedToEvent(sender: Object, eventType: StringHash | string): boolean
  }
  const LuaScriptObject: {
    /** Called when the script object is created */
    Start: ((this: void, self: LuaScriptObject) => void) | undefined
    /** Called when the script object is destroyed */
    Stop: ((this: void, self: LuaScriptObject) => void) | undefined
    /** Called before the first Update (only once) */
    DelayedStart: ((this: void, self: LuaScriptObject) => void) | undefined
    /** Called every frame during scene update */
    Update: ((this: void, self: LuaScriptObject, timeStep: number) => void) | undefined
    /** Called every frame after scene update */
    PostUpdate: ((this: void, self: LuaScriptObject, timeStep: number) => void) | undefined
    /** Called at fixed physics update intervals */
    FixedUpdate: ((this: void, self: LuaScriptObject, timeStep: number) => void) | undefined
    /** Called after physics update */
    FixedPostUpdate: ((this: void, self: LuaScriptObject, timeStep: number) => void) | undefined
    /** Called when loading from file/network */
    Load: ((this: void, self: LuaScriptObject, deserializer: Deserializer) => void) | undefined
    /** Called when saving to file/network */
    Save: ((this: void, self: LuaScriptObject, serializer: Serializer) => void) | undefined
    /** Called when receiving network update */
    ReadNetworkUpdate:
      ((this: void, self: LuaScriptObject, deserializer: Deserializer) => void) | undefined
    /** Called when sending network update */
    WriteNetworkUpdate:
      ((this: void, self: LuaScriptObject, serializer: Serializer) => void) | undefined
    /** Called after attributes are applied */
    ApplyAttributes: ((this: void, self: LuaScriptObject) => void) | undefined
    /** Called when the node's transform changes */
    TransformChanged: ((this: void, self: LuaScriptObject) => void) | undefined
  }
  /**
   * Create a new script object class that inherits from LuaScriptObject
   * Usage:
   *   MyClass = ScriptObject()
   *   function MyClass:Start() ... end
   *   function MyClass:Update(timeStep) ... end
   * @returns A new script object class
   */
  function ScriptObject(): { GetNode: (this: void, ...args: unknown[]) => unknown }
}
