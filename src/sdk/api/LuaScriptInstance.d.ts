/** @noSelf */
declare module 'maker/internal' {
  interface LuaScriptInstance extends Omit<
    Component,
    | 'scriptFile'
    | 'scriptObjectType'
    | 'CreateObject'
    | 'CreateObject'
    | 'SetScriptFile'
    | 'SetScriptObjectType'
    | 'UnsubscribeFromEvent'
    | 'UnsubscribeFromEvent'
    | 'UnsubscribeFromEvents'
    | 'UnsubscribeFromAllEvents'
    | 'UnsubscribeFromAllEventsExcept'
    | 'HasSubscribedToEvent'
    | 'HasSubscribedToEvent'
    | 'GetScriptFile'
    | 'GetScriptObjectType'
  > {
    scriptFile: LuaFile
    scriptObjectType: string
    CreateObject(scriptObjectType: string): boolean
    CreateObject(scriptFile: LuaFile, scriptObjectType: string): boolean
    SetScriptFile(scriptFile: LuaFile): LuaMultiReturn<[undefined]>
    SetScriptObjectType(scriptObjectType: string): LuaMultiReturn<[undefined]>
    UnsubscribeFromEvent(eventName: string): LuaMultiReturn<[undefined]>
    UnsubscribeFromEvent(sender: Object, eventName: string): LuaMultiReturn<[undefined]>
    UnsubscribeFromEvents(sender: Object): LuaMultiReturn<[undefined]>
    UnsubscribeFromAllEvents(): LuaMultiReturn<[undefined]>
    UnsubscribeFromAllEventsExcept(
      exceptionNames: ReadonlyArray<string>,
    ): LuaMultiReturn<[undefined]>
    HasSubscribedToEvent(eventName: string): boolean
    HasSubscribedToEvent(sender: Object, eventName: string): boolean
    GetScriptFile(): LuaFile
    GetScriptObjectType(): string
  }
  const LuaScriptInstance: {}
}
