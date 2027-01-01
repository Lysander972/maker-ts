/** @noSelf */
declare module 'maker/internal' {
  interface Controls {
    buttons: number
    yaw: number
    pitch: number
    extraData: VariantMap
    Reset(): LuaMultiReturn<[undefined]>
    Set(buttons: number, down?: boolean): LuaMultiReturn<[undefined]>
    IsDown(button: number): boolean
    IsPressed(button: number, previousControls: Controls): boolean
  }
  const Controls: {
    (): Controls
    /** @noSelf */
    'new'(): Controls
  }
}
