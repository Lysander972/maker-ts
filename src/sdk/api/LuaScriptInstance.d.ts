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
    SetScriptFile(scriptFile: LuaFile): undefined
    SetScriptObjectType(scriptObjectType: string): undefined
    UnsubscribeFromEvent(eventName: string): undefined
    UnsubscribeFromEvent(sender: Object, eventName: string): undefined
    UnsubscribeFromEvents(sender: Object): undefined
    UnsubscribeFromAllEvents(): undefined
    UnsubscribeFromAllEventsExcept(exceptionNames: ReadonlyArray<string>): undefined
    HasSubscribedToEvent(eventName: string): boolean
    HasSubscribedToEvent(sender: Object, eventName: string): boolean
    GetScriptFile(): LuaFile
    GetScriptObjectType(): string
  }
  const LuaScriptInstance: {}
}
