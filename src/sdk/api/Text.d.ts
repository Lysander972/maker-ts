/** @noSelf */
declare module 'maker/internal' {
  type TextEffect = number
  const TE_NONE: TextEffect
  const TE_SHADOW: TextEffect
  const TE_STROKE: TextEffect
  interface Text extends Omit<
    UISelectable,
    | 'font'
    | 'fontSize'
    | 'text'
    | 'textAlignment'
    | 'rowSpacing'
    | 'wordwrap'
    | 'autoLocalizable'
    | 'selectionStart'
    | 'selectionLength'
    | 'textEffect'
    | 'effectShadowOffset'
    | 'effectStrokeThickness'
    | 'effectRoundStroke'
    | 'effectColor'
    | 'rowHeight'
    | 'numRows'
    | 'numChars'
    | 'SetFont'
    | 'SetFont'
    | 'SetFontSize'
    | 'SetText'
    | 'SetTextAlignment'
    | 'SetRowSpacing'
    | 'SetWordwrap'
    | 'SetSelection'
    | 'ClearSelection'
    | 'SetTextEffect'
    | 'SetEffectShadowOffset'
    | 'SetEffectStrokeThickness'
    | 'SetEffectRoundStroke'
    | 'SetEffectColor'
    | 'GetAutoLocalizable'
    | 'SetAutoLocalizable'
    | 'GetFont'
    | 'GetFontSize'
    | 'GetText'
    | 'GetTextAlignment'
    | 'GetRowSpacing'
    | 'GetWordwrap'
    | 'GetSelectionStart'
    | 'GetSelectionLength'
    | 'GetTextEffect'
    | 'GetEffectShadowOffset'
    | 'GetEffectStrokeThickness'
    | 'GetEffectRoundStroke'
    | 'GetEffectColor'
    | 'GetRowHeight'
    | 'GetNumRows'
    | 'GetNumChars'
    | 'GetRowWidth'
    | 'GetCharPosition'
    | 'GetCharSize'
    | 'SetEffectDepthBias'
    | 'GetEffectDepthBias'
  > {
    font: Font
    fontSize: number
    text: string
    textAlignment: HorizontalAlignment
    rowSpacing: number
    wordwrap: boolean
    autoLocalizable: boolean
    selectionStart: number
    selectionLength: number
    textEffect: TextEffect
    effectShadowOffset: IntVector2
    effectStrokeThickness: number
    effectRoundStroke: boolean
    effectColor: Color
    rowHeight: number
    numRows: number
    numChars: number
    SetFont(fontName: string, size?: number): boolean
    SetFont(font: Font, size?: number): boolean
    SetFontSize(size: number): boolean
    SetText(text: string): undefined
    SetTextAlignment(align: HorizontalAlignment): undefined
    SetRowSpacing(spacing: number): undefined
    SetWordwrap(enable: boolean): undefined
    SetSelection(start: number, length?: number): undefined
    ClearSelection(): undefined
    SetTextEffect(textEffect: TextEffect): undefined
    SetEffectShadowOffset(offset: IntVector2): undefined
    SetEffectStrokeThickness(thickness: number): undefined
    SetEffectRoundStroke(roundStroke: boolean): undefined
    SetEffectColor(effectColor: Color): undefined
    GetAutoLocalizable(): boolean
    SetAutoLocalizable(enable: boolean): undefined
    GetFont(): Font
    GetFontSize(): number
    GetText(): string
    GetTextAlignment(): HorizontalAlignment
    GetRowSpacing(): number
    GetWordwrap(): boolean
    GetSelectionStart(): number
    GetSelectionLength(): number
    GetTextEffect(): TextEffect
    GetEffectShadowOffset(): IntVector2
    GetEffectStrokeThickness(): number
    GetEffectRoundStroke(): boolean
    GetEffectColor(): Color
    GetRowHeight(): number
    GetNumRows(): number
    GetNumChars(): number
    GetRowWidth(index: number): number
    GetCharPosition(index: number): Vector2
    GetCharSize(index: number): Vector2
    SetEffectDepthBias(bias: number): undefined
    GetEffectDepthBias(): number
  }
  const Text: {
    (): Text
    /** @noSelf */
    'new'(): Text
  }
}
