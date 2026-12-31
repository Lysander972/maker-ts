/** @noSelf */
declare module 'maker/internal' {
  interface StaticSprite2D extends Omit<
    Drawable2D,
    | 'sprite'
    | 'blendMode'
    | 'flipX'
    | 'flipY'
    | 'swapXY'
    | 'color'
    | 'alpha'
    | 'useHotSpot'
    | 'hotSpot'
    | 'customMaterial'
    | 'drawRect'
    | 'useDrawRect'
    | 'textureRect'
    | 'useTextureRect'
    | 'SetSprite'
    | 'SetBlendMode'
    | 'SetFlip'
    | 'SetFlipX'
    | 'SetFlipY'
    | 'SetSwapXY'
    | 'SetColor'
    | 'SetAlpha'
    | 'SetUseHotSpot'
    | 'SetHotSpot'
    | 'SetUseDrawRect'
    | 'SetDrawRect'
    | 'SetUseTextureRect'
    | 'SetTextureRect'
    | 'SetCustomMaterial'
    | 'GetSprite'
    | 'GetBlendMode'
    | 'GetFlipX'
    | 'GetFlipY'
    | 'GetSwapXY'
    | 'GetColor'
    | 'GetAlpha'
    | 'GetUseHotSpot'
    | 'GetHotSpot'
    | 'GetUseDrawRect'
    | 'GetDrawRect'
    | 'GetUseTextureRect'
    | 'GetTextureRect'
    | 'GetCustomMaterial'
  > {
    sprite: Sprite2D
    blendMode: BlendMode
    flipX: boolean
    flipY: boolean
    swapXY: boolean
    color: Color
    alpha: number
    useHotSpot: boolean
    hotSpot: Vector2
    customMaterial: Material
    drawRect: Rect
    useDrawRect: boolean
    textureRect: Rect
    useTextureRect: boolean
    SetSprite(sprite: Sprite2D): undefined
    SetBlendMode(mode: BlendMode): undefined
    SetFlip(flipX: boolean, flipY: boolean, swapXY?: boolean): undefined
    SetFlipX(flipX: boolean): undefined
    SetFlipY(flipY: boolean): undefined
    SetSwapXY(swapXY: boolean): undefined
    SetColor(color: Color): undefined
    SetAlpha(alpha: number): undefined
    SetUseHotSpot(useHotSpot: boolean): undefined
    SetHotSpot(hotspot: Vector2): undefined
    SetUseDrawRect(useDrawRect: boolean): undefined
    SetDrawRect(rect: Rect): undefined
    SetUseTextureRect(useTextureRect: boolean): undefined
    SetTextureRect(rect: Rect): undefined
    SetCustomMaterial(customMaterial: Material): undefined
    GetSprite(): Sprite2D
    GetBlendMode(): BlendMode
    GetFlipX(): boolean
    GetFlipY(): boolean
    GetSwapXY(): boolean
    GetColor(): Color
    GetAlpha(): number
    GetUseHotSpot(): boolean
    GetHotSpot(): Vector2
    GetUseDrawRect(): boolean
    GetDrawRect(): Rect
    GetUseTextureRect(): boolean
    GetTextureRect(): Rect
    GetCustomMaterial(): Material
  }
  const StaticSprite2D: {}
}
