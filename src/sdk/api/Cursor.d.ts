/** @noSelf */
declare module 'maker/internal' {
  /** CursorShape enum values */
  type CursorShape = number
  const CS_NORMAL: CursorShape
  const CS_IBEAM: CursorShape
  const CS_CROSS: CursorShape
  const CS_RESIZEVERTICAL: CursorShape
  const CS_RESIZEDIAGONAL_TOPRIGHT: CursorShape
  const CS_RESIZEHORIZONTAL: CursorShape
  const CS_RESIZEDIAGONAL_TOPLEFT: CursorShape
  const CS_RESIZE_ALL: CursorShape
  const CS_ACCEPTDROP: CursorShape
  const CS_REJECTDROP: CursorShape
  const CS_BUSY: CursorShape
  const CS_BUSY_ARROW: CursorShape
  const CS_MAX_SHAPES: CursorShape
  interface Cursor extends Omit<
    BorderImage,
    | 'shape'
    | 'useSystemShapes'
    | 'DefineShape'
    | 'DefineShape'
    | 'SetShape'
    | 'SetShape'
    | 'SetUseSystemShapes'
    | 'GetShape'
    | 'GetUseSystemShapes'
  > {
    shape: string
    useSystemShapes: boolean
    DefineShape(
      shape: string,
      image: Image,
      imageRect: IntRect,
      hotSpot: IntVector2,
    ): LuaMultiReturn<[undefined]>
    DefineShape(
      shape: CursorShape,
      image: Image,
      imageRect: IntRect,
      hotSpot: IntVector2,
    ): LuaMultiReturn<[undefined]>
    SetShape(shape: CursorShape): LuaMultiReturn<[undefined]>
    SetShape(shape: string): LuaMultiReturn<[undefined]>
    SetUseSystemShapes(enable: boolean): LuaMultiReturn<[undefined]>
    GetShape(): string
    GetUseSystemShapes(): boolean
  }
  const Cursor: {
    (): Cursor
    /** @noSelf */
    'new'(): Cursor
  }
}
