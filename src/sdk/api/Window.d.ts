/** @noSelf */
declare module 'maker/internal' {
  /** WindowDragMode enum values */
  type WindowDragMode = number
  const DRAG_NONE: WindowDragMode
  const DRAG_MOVE: WindowDragMode
  const DRAG_RESIZE_TOPLEFT: WindowDragMode
  const DRAG_RESIZE_TOP: WindowDragMode
  const DRAG_RESIZE_TOPRIGHT: WindowDragMode
  const DRAG_RESIZE_RIGHT: WindowDragMode
  const DRAG_RESIZE_BOTTOMRIGHT: WindowDragMode
  const DRAG_RESIZE_BOTTOM: WindowDragMode
  const DRAG_RESIZE_BOTTOMLEFT: WindowDragMode
  const DRAG_RESIZE_LEFT: WindowDragMode
  interface Window extends Omit<
    BorderImage,
    | 'movable'
    | 'resizable'
    | 'fixedWidthResizing'
    | 'fixedHeightResizing'
    | 'resizeBorder'
    | 'modal'
    | 'modalShadeColor'
    | 'modalFrameColor'
    | 'modalFrameSize'
    | 'modalAutoDismiss'
    | 'SetMovable'
    | 'SetResizable'
    | 'SetFixedWidthResizing'
    | 'SetFixedHeightResizing'
    | 'SetResizeBorder'
    | 'SetModal'
    | 'SetModalShadeColor'
    | 'SetModalFrameColor'
    | 'SetModalFrameSize'
    | 'SetModalAutoDismiss'
    | 'IsMovable'
    | 'IsResizable'
    | 'GetFixedWidthResizing'
    | 'GetFixedHeightResizing'
    | 'GetResizeBorder'
    | 'IsModal'
    | 'GetModalShadeColor'
    | 'GetModalFrameColor'
    | 'GetModalFrameSize'
    | 'GetModalAutoDismiss'
  > {
    movable: boolean
    resizable: boolean
    fixedWidthResizing: boolean
    fixedHeightResizing: boolean
    resizeBorder: IntRect
    modal: boolean
    modalShadeColor: Color
    modalFrameColor: Color
    modalFrameSize: IntVector2
    modalAutoDismiss: boolean
    SetMovable(enable: boolean): LuaMultiReturn<[undefined]>
    SetResizable(enable: boolean): LuaMultiReturn<[undefined]>
    SetFixedWidthResizing(enable: boolean): LuaMultiReturn<[undefined]>
    SetFixedHeightResizing(enable: boolean): LuaMultiReturn<[undefined]>
    SetResizeBorder(rect: IntRect): LuaMultiReturn<[undefined]>
    SetModal(modal: boolean): LuaMultiReturn<[undefined]>
    SetModalShadeColor(color: Color): LuaMultiReturn<[undefined]>
    SetModalFrameColor(color: Color): LuaMultiReturn<[undefined]>
    SetModalFrameSize(size: IntVector2): LuaMultiReturn<[undefined]>
    SetModalAutoDismiss(enable: boolean): LuaMultiReturn<[undefined]>
    IsMovable(): boolean
    IsResizable(): boolean
    GetFixedWidthResizing(): boolean
    GetFixedHeightResizing(): boolean
    GetResizeBorder(): IntRect
    IsModal(): boolean
    GetModalShadeColor(): Color
    GetModalFrameColor(): Color
    GetModalFrameSize(): IntVector2
    GetModalAutoDismiss(): boolean
  }
  const Window: {
    (): Window
    /** @noSelf */
    'new'(): Window
  }
}
