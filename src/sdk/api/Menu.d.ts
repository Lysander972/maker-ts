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
    SetPopup(element: UIElement): undefined
    SetPopupOffset(offset: IntVector2): undefined
    SetPopupOffset(x: number, y: number): undefined
    ShowPopup(enable: boolean): undefined
    SetAccelerator(key: number, qualifiers: number): undefined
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
