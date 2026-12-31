/** @noSelf */
declare module 'maker/internal' {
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
    SetMovable(enable: boolean): undefined
    SetResizable(enable: boolean): undefined
    SetFixedWidthResizing(enable: boolean): undefined
    SetFixedHeightResizing(enable: boolean): undefined
    SetResizeBorder(rect: IntRect): undefined
    SetModal(modal: boolean): undefined
    SetModalShadeColor(color: Color): undefined
    SetModalFrameColor(color: Color): undefined
    SetModalFrameSize(size: IntVector2): undefined
    SetModalAutoDismiss(enable: boolean): undefined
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
