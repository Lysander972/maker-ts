/** @noSelf */
declare module 'maker/internal' {
  /** FontType enum values */
  type FontType = number
  const FONT_NONE: FontType
  const FONT_FREETYPE: FontType
  const FONT_BITMAP: FontType
  const MAX_FONT_TYPES: FontType
  interface Font extends Omit<
    Resource,
    | 'absoluteGlyphOffset'
    | 'scaledGlyphOffset'
    | 'fontType'
    | 'SetAbsoluteGlyphOffset'
    | 'SetScaledGlyphOffset'
    | 'GetAbsoluteGlyphOffset'
    | 'GetScaledGlyphOffset'
    | 'GetTotalGlyphOffset'
    | 'GetFontType'
    | 'IsSDFFont'
  > {
    absoluteGlyphOffset: IntVector2
    scaledGlyphOffset: Vector2
    fontType: FontType
    SetAbsoluteGlyphOffset(offset: IntVector2): LuaMultiReturn<[undefined]>
    SetScaledGlyphOffset(offset: Vector2): LuaMultiReturn<[undefined]>
    GetAbsoluteGlyphOffset(): IntVector2
    GetScaledGlyphOffset(): Vector2
    GetTotalGlyphOffset(pointSize: number): IntVector2
    GetFontType(): FontType
    IsSDFFont(): boolean
  }
  const Font: {}
  interface FontManager extends Omit<Object, never> {}
  const FontManager: {}
}
