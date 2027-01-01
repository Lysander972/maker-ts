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
    SetSprite(sprite: Sprite2D): LuaMultiReturn<[undefined]>
    SetBlendMode(mode: BlendMode): LuaMultiReturn<[undefined]>
    SetFlip(flipX: boolean, flipY: boolean, swapXY?: boolean): LuaMultiReturn<[undefined]>
    SetFlipX(flipX: boolean): LuaMultiReturn<[undefined]>
    SetFlipY(flipY: boolean): LuaMultiReturn<[undefined]>
    SetSwapXY(swapXY: boolean): LuaMultiReturn<[undefined]>
    SetColor(color: Color): LuaMultiReturn<[undefined]>
    SetAlpha(alpha: number): LuaMultiReturn<[undefined]>
    SetUseHotSpot(useHotSpot: boolean): LuaMultiReturn<[undefined]>
    SetHotSpot(hotspot: Vector2): LuaMultiReturn<[undefined]>
    SetUseDrawRect(useDrawRect: boolean): LuaMultiReturn<[undefined]>
    SetDrawRect(rect: Rect): LuaMultiReturn<[undefined]>
    SetUseTextureRect(useTextureRect: boolean): LuaMultiReturn<[undefined]>
    SetTextureRect(rect: Rect): LuaMultiReturn<[undefined]>
    SetCustomMaterial(customMaterial: Material): LuaMultiReturn<[undefined]>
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
