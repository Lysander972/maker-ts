/** @noSelf */
declare module 'maker/internal' {
  interface UISelectable extends Omit<
    UIElement,
    | 'selectionColor'
    | 'hoverColor'
    | 'SetSelectionColor'
    | 'SetHoverColor'
    | 'GetSelectionColor'
    | 'GetHoverColor'
  > {
    selectionColor: Color
    hoverColor: Color
    SetSelectionColor(color: Color): LuaMultiReturn<[undefined]>
    SetHoverColor(color: Color): LuaMultiReturn<[undefined]>
    GetSelectionColor(): Color
    GetHoverColor(): Color
  }
  const UISelectable: {
    (): UISelectable
    /** @noSelf */
    'new'(): UISelectable
  }
}
