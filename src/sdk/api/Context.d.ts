/** @noSelf */
declare module 'maker/internal' {
  interface Context {
    GetEventSender(): Object
    GetEventHandler(): EventHandler
    GetTypeName(objectType: StringHash | string): string
  }
  const Context: {}
  function GetContext(): Context
  function GetEventSender(): Object
  const context: Context
  const eventSender: EventSender
  const eventHandler: EventHandler
}
