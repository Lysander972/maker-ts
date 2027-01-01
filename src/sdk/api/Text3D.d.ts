/** @noSelf */
declare module 'maker/internal' {
  interface Text3D extends Omit<
    Drawable,
    | 'font'
    | 'material'
    | 'fontSize'
    | 'text'
    | 'textAlignment'
    | 'horizontalAlignment'
    | 'verticalAlignment'
    | 'rowSpacing'
    | 'wordwrap'
    | 'textEffect'
    | 'effectShadowOffset'
    | 'effectStrokeThickness'
    | 'effectRoundStroke'
    | 'effectColor'
    | 'effectDepthBias'
    | 'width'
    | 'color'
    | 'height'
    | 'rowHeight'
    | 'numRows'
    | 'numChars'
    | 'opacity'
    | 'fixedScreenSize'
    | 'faceCameraMode'
    | 'SetFont'
    | 'SetFont'
    | 'SetFontSize'
    | 'SetMaterial'
    | 'SetText'
    | 'SetAlignment'
    | 'SetHorizontalAlignment'
    | 'SetVerticalAlignment'
    | 'SetTextAlignment'
    | 'SetRowSpacing'
    | 'SetWordwrap'
    | 'SetTextEffect'
    | 'SetEffectShadowOffset'
    | 'SetEffectStrokeThickness'
    | 'SetEffectRoundStroke'
    | 'SetEffectColor'
    | 'SetEffectDepthBias'
    | 'SetWidth'
    | 'SetColor'
    | 'SetColor'
    | 'SetOpacity'
    | 'SetFixedScreenSize'
    | 'SetFaceCameraMode'
    | 'GetFont'
    | 'GetMaterial'
    | 'GetFontSize'
    | 'GetText'
    | 'GetTextAlignment'
    | 'GetHorizontalAlignment'
    | 'GetVerticalAlignment'
    | 'GetRowSpacing'
    | 'GetWordwrap'
    | 'GetTextEffect'
    | 'GetEffectShadowOffset'
    | 'GetEffectStrokeThickness'
    | 'GetEffectRoundStroke'
    | 'GetEffectColor'
    | 'GetEffectDepthBias'
    | 'GetWidth'
    | 'GetHeight'
    | 'GetRowHeight'
    | 'GetNumRows'
    | 'GetNumChars'
    | 'GetRowWidth'
    | 'GetCharPosition'
    | 'GetCharSize'
    | 'GetColor'
    | 'GetOpacity'
    | 'IsFixedScreenSize'
    | 'GetFaceCameraMode'
  > {
    font: Font
    material: Material
    fontSize: number
    text: string
    textAlignment: HorizontalAlignment
    horizontalAlignment: HorizontalAlignment
    verticalAlignment: VerticalAlignment
    rowSpacing: number
    wordwrap: boolean
    textEffect: TextEffect
    effectShadowOffset: IntVector2
    effectStrokeThickness: number
    effectRoundStroke: boolean
    effectColor: Color
    effectDepthBias: number
    width: number
    color: Color
    height: number
    rowHeight: number
    numRows: number
    numChars: number
    opacity: number
    fixedScreenSize: boolean
    faceCameraMode: FaceCameraMode
    SetFont(fontName: string, size?: number): boolean
    SetFont(font: Font, size?: number): boolean
    SetFontSize(size: number): boolean
    SetMaterial(material: Material): LuaMultiReturn<[undefined]>
    SetText(text: string): LuaMultiReturn<[undefined]>
    SetAlignment(
      hAlign: HorizontalAlignment,
      vAlign: VerticalAlignment,
    ): LuaMultiReturn<[undefined]>
    SetHorizontalAlignment(align: HorizontalAlignment): LuaMultiReturn<[undefined]>
    SetVerticalAlignment(align: VerticalAlignment): LuaMultiReturn<[undefined]>
    SetTextAlignment(align: HorizontalAlignment): LuaMultiReturn<[undefined]>
    SetRowSpacing(spacing: number): LuaMultiReturn<[undefined]>
    SetWordwrap(enable: boolean): LuaMultiReturn<[undefined]>
    SetTextEffect(textEffect: TextEffect): LuaMultiReturn<[undefined]>
    SetEffectShadowOffset(offset: IntVector2): LuaMultiReturn<[undefined]>
    SetEffectStrokeThickness(thickness: number): LuaMultiReturn<[undefined]>
    SetEffectRoundStroke(roundStroke: boolean): LuaMultiReturn<[undefined]>
    SetEffectColor(effectColor: Color): LuaMultiReturn<[undefined]>
    SetEffectDepthBias(bias: number): LuaMultiReturn<[undefined]>
    SetWidth(width: number): LuaMultiReturn<[undefined]>
    SetColor(color: Color): LuaMultiReturn<[undefined]>
    SetColor(corner: Corner, color: Color): LuaMultiReturn<[undefined]>
    SetOpacity(opacity: number): LuaMultiReturn<[undefined]>
    SetFixedScreenSize(enable: boolean): LuaMultiReturn<[undefined]>
    SetFaceCameraMode(mode: FaceCameraMode): LuaMultiReturn<[undefined]>
    GetFont(): Font
    GetMaterial(): Material
    GetFontSize(): number
    GetText(): string
    GetTextAlignment(): HorizontalAlignment
    GetHorizontalAlignment(): HorizontalAlignment
    GetVerticalAlignment(): VerticalAlignment
    GetRowSpacing(): number
    GetWordwrap(): boolean
    GetTextEffect(): TextEffect
    GetEffectShadowOffset(): IntVector2
    GetEffectStrokeThickness(): number
    GetEffectRoundStroke(): boolean
    GetEffectColor(): Color
    GetEffectDepthBias(): number
    GetWidth(): number
    GetHeight(): number
    GetRowHeight(): number
    GetNumRows(): number
    GetNumChars(): number
    GetRowWidth(index: number): number
    GetCharPosition(index: number): Vector2
    GetCharSize(index: number): Vector2
    GetColor(corner: Corner): Color
    GetOpacity(): number
    IsFixedScreenSize(): boolean
    GetFaceCameraMode(): FaceCameraMode
  }
  const Text3D: {
    (): Text3D
    /** @noSelf */
    'new'(): Text3D
  }
}
