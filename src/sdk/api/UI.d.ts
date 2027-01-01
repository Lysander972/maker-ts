/** @noSelf */
declare module 'maker/internal' {
  /** FontHintLevel enum values */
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
    SetCursor(cursor: Cursor): LuaMultiReturn<[undefined]>
    SetFocusElement(element: UIElement, byKey?: boolean): LuaMultiReturn<[undefined]>
    SetModalElement(modalElement: UIElement, enable: boolean): boolean
    Clear(): LuaMultiReturn<[undefined]>
    DebugDraw(element: UIElement): LuaMultiReturn<[undefined]>
    LoadLayout(source: File, styleFile?: XMLFile): UIElement
    LoadLayout(fileName: string, styleFile?: XMLFile): UIElement
    LoadLayout(file: XMLFile, styleFile?: XMLFile): UIElement
    SaveLayout(dest: Serializer, element: UIElement): boolean
    SetClipboardText(text: string): LuaMultiReturn<[undefined]>
    SetDoubleClickInterval(interval: number): LuaMultiReturn<[undefined]>
    SetMaxDoubleClickDistance(pixels: number): LuaMultiReturn<[undefined]>
    SetDragBeginInterval(interval: number): LuaMultiReturn<[undefined]>
    SetDragBeginDistance(pixels: number): LuaMultiReturn<[undefined]>
    SetDefaultToolTipDelay(delay: number): LuaMultiReturn<[undefined]>
    SetMaxFontTextureSize(size: number): LuaMultiReturn<[undefined]>
    SetNonFocusedMouseWheel(nonFocusedMouseWheel: boolean): LuaMultiReturn<[undefined]>
    SetUseSystemClipboard(enable: boolean): LuaMultiReturn<[undefined]>
    SetUseScreenKeyboard(enable: boolean): LuaMultiReturn<[undefined]>
    SetUseMutableGlyphs(enable: boolean): LuaMultiReturn<[undefined]>
    SetForceAutoHint(enable: boolean): LuaMultiReturn<[undefined]>
    SetFontHintLevel(level: FontHintLevel): LuaMultiReturn<[undefined]>
    SetFontSubpixelThreshold(threshold: number): LuaMultiReturn<[undefined]>
    SetFontOversampling(limit: number): LuaMultiReturn<[undefined]>
    SetScale(scale: Vector2): LuaMultiReturn<[undefined]>
    SetWidth(width: number): LuaMultiReturn<[undefined]>
    SetHeight(height: number): LuaMultiReturn<[undefined]>
    SetCustomSize(size: IntVector2): LuaMultiReturn<[undefined]>
    SetCustomSize(width: number, height: number): LuaMultiReturn<[undefined]>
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
