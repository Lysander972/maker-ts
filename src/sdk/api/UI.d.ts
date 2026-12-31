/** @noSelf */
declare module 'maker/internal' {
  type FontHintLevel = number
  const FONT_HINT_LEVEL_NONE: FontHintLevel
  const FONT_HINT_LEVEL_LIGHT: FontHintLevel
  const FONT_HINT_LEVEL_NORMAL: FontHintLevel
  interface UI extends Omit<
    Object,
    | 'root'
    | 'rootModalElement'
    | 'cursor'
    | 'cursorPosition'
    | 'focusElement'
    | 'frontElement'
    | 'clipboardText'
    | 'doubleClickInterval'
    | 'dragBeginInterval'
    | 'dragBeginDistance'
    | 'defaultToolTipDelay'
    | 'maxFontTextureSize'
    | 'nonFocusedMouseWheel'
    | 'useSystemClipboard'
    | 'useScreenKeyboard'
    | 'useMutableGlyphs'
    | 'forceAutoHint'
    | 'fontHintLevel'
    | 'fontSubpixelThreshold'
    | 'fontOversampling'
    | 'modalElement'
    | 'scale'
    | 'customSize'
    | 'SetCursor'
    | 'SetFocusElement'
    | 'SetModalElement'
    | 'Clear'
    | 'DebugDraw'
    | 'LoadLayout'
    | 'LoadLayout'
    | 'LoadLayout'
    | 'SaveLayout'
    | 'SetClipboardText'
    | 'SetDoubleClickInterval'
    | 'SetMaxDoubleClickDistance'
    | 'SetDragBeginInterval'
    | 'SetDragBeginDistance'
    | 'SetDefaultToolTipDelay'
    | 'SetMaxFontTextureSize'
    | 'SetNonFocusedMouseWheel'
    | 'SetUseSystemClipboard'
    | 'SetUseScreenKeyboard'
    | 'SetUseMutableGlyphs'
    | 'SetForceAutoHint'
    | 'SetFontHintLevel'
    | 'SetFontSubpixelThreshold'
    | 'SetFontOversampling'
    | 'SetScale'
    | 'SetWidth'
    | 'SetHeight'
    | 'SetCustomSize'
    | 'SetCustomSize'
    | 'GetRoot'
    | 'GetRootModalElement'
    | 'GetCursor'
    | 'GetCursorPosition'
    | 'GetElementAt'
    | 'GetElementAt'
    | 'GetFocusElement'
    | 'GetFrontElement'
    | 'GetDragElement'
    | 'GetClipboardText'
    | 'GetDoubleClickInterval'
    | 'GetMaxDoubleClickDistance'
    | 'GetDragBeginInterval'
    | 'GetDragBeginDistance'
    | 'GetDefaultToolTipDelay'
    | 'GetMaxFontTextureSize'
    | 'IsNonFocusedMouseWheel'
    | 'GetUseSystemClipboard'
    | 'GetUseScreenKeyboard'
    | 'GetUseMutableGlyphs'
    | 'GetForceAutoHint'
    | 'GetFontHintLevel'
    | 'GetFontSubpixelThreshold'
    | 'GetFontOversampling'
    | 'HasModalElement'
    | 'IsDragging'
    | 'GetScale'
    | 'GetCustomSize'
  > {
    root: UIElement
    rootModalElement: UIElement
    cursor: Cursor
    cursorPosition: IntVector2
    focusElement: UIElement
    frontElement: UIElement
    clipboardText: string
    doubleClickInterval: number
    dragBeginInterval: number
    dragBeginDistance: number
    defaultToolTipDelay: number
    maxFontTextureSize: number
    nonFocusedMouseWheel: boolean
    useSystemClipboard: boolean
    useScreenKeyboard: boolean
    useMutableGlyphs: boolean
    forceAutoHint: boolean
    fontHintLevel: FontHintLevel
    fontSubpixelThreshold: number
    fontOversampling: number
    modalElement: boolean
    scale: Vector2
    customSize: IntVector2
    SetCursor(cursor: Cursor): undefined
    SetFocusElement(element: UIElement, byKey?: boolean): undefined
    SetModalElement(modalElement: UIElement, enable: boolean): boolean
    Clear(): undefined
    DebugDraw(element: UIElement): undefined
    LoadLayout(source: File, styleFile?: XMLFile): UIElement
    LoadLayout(fileName: string, styleFile?: XMLFile): UIElement
    LoadLayout(file: XMLFile, styleFile?: XMLFile): UIElement
    SaveLayout(dest: Serializer, element: UIElement): boolean
    SetClipboardText(text: string): undefined
    SetDoubleClickInterval(interval: number): undefined
    SetMaxDoubleClickDistance(pixels: number): undefined
    SetDragBeginInterval(interval: number): undefined
    SetDragBeginDistance(pixels: number): undefined
    SetDefaultToolTipDelay(delay: number): undefined
    SetMaxFontTextureSize(size: number): undefined
    SetNonFocusedMouseWheel(nonFocusedMouseWheel: boolean): undefined
    SetUseSystemClipboard(enable: boolean): undefined
    SetUseScreenKeyboard(enable: boolean): undefined
    SetUseMutableGlyphs(enable: boolean): undefined
    SetForceAutoHint(enable: boolean): undefined
    SetFontHintLevel(level: FontHintLevel): undefined
    SetFontSubpixelThreshold(threshold: number): undefined
    SetFontOversampling(limit: number): undefined
    SetScale(scale: Vector2): undefined
    SetWidth(width: number): undefined
    SetHeight(height: number): undefined
    SetCustomSize(size: IntVector2): undefined
    SetCustomSize(width: number, height: number): undefined
    GetRoot(): UIElement
    GetRootModalElement(): UIElement
    GetCursor(): Cursor
    GetCursorPosition(): IntVector2
    GetElementAt(position: IntVector2, enabledOnly?: boolean): UIElement
    GetElementAt(x: number, y: number, enabledOnly?: boolean): UIElement
    GetFocusElement(): UIElement
    GetFrontElement(): UIElement
    GetDragElement(index: number): UIElement
    GetClipboardText(): string
    GetDoubleClickInterval(): number
    GetMaxDoubleClickDistance(): number
    GetDragBeginInterval(): number
    GetDragBeginDistance(): number
    GetDefaultToolTipDelay(): number
    GetMaxFontTextureSize(): number
    IsNonFocusedMouseWheel(): boolean
    GetUseSystemClipboard(): boolean
    GetUseScreenKeyboard(): boolean
    GetUseMutableGlyphs(): boolean
    GetForceAutoHint(): boolean
    GetFontHintLevel(): FontHintLevel
    GetFontSubpixelThreshold(): number
    GetFontOversampling(): number
    HasModalElement(): boolean
    IsDragging(): boolean
    GetScale(): Vector2
    GetCustomSize(): IntVector2
  }
  const UI: {}
  function GetUI(): UI
  const ui: UI
}
