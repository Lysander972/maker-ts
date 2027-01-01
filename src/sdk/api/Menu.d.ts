/** @noSelf */
declare module 'maker/internal' {
  interface Menu extends Omit<
    Button,
    | 'popup'
    | 'popupOffset'
    | 'showPopup'
    | 'acceleratorKey'
    | 'acceleratorQualifiers'
    | 'SetPopup'
    | 'SetPopupOffset'
    | 'SetPopupOffset'
    | 'ShowPopup'
    | 'SetAccelerator'
    | 'GetPopup'
    | 'GetPopupOffset'
    | 'GetShowPopup'
    | 'GetAcceleratorKey'
    | 'GetAcceleratorQualifiers'
  > {
    popup: UIElement
    popupOffset: IntVector2
    showPopup: boolean
    acceleratorKey: number
    acceleratorQualifiers: number
    SetPopup(element: UIElement): LuaMultiReturn<[undefined]>
    SetPopupOffset(offset: IntVector2): LuaMultiReturn<[undefined]>
    SetPopupOffset(x: number, y: number): LuaMultiReturn<[undefined]>
    ShowPopup(enable: boolean): LuaMultiReturn<[undefined]>
    SetAccelerator(key: number, qualifiers: number): LuaMultiReturn<[undefined]>
    GetPopup(): UIElement
    GetPopupOffset(): IntVector2
    GetShowPopup(): boolean
    GetAcceleratorKey(): number
    GetAcceleratorQualifiers(): number
  }
  const Menu: {
    (): Menu
    /** @noSelf */
    'new'(): Menu
  }
}
