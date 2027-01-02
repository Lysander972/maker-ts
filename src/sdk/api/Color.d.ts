/** @noSelf */
declare module 'maker/internal' {
  interface Color {
    // @operator eq(Color): boolean
    // @operator mul(number): Color
    // @operator add(Color): Color
    // @operator unm: Color
    // @operator sub(Color): Color
    r: number
    g: number
    b: number
    a: number
    sumRGB: number
    average: number
    luma: number
    chroma: number
    hue: number
    saturationHSL: number
    saturationHSV: number
    value: number
    lightness: number
    maxRGB: number
    minRGB: number
    range: number
    abs: Color
    WHITE: Color
    GRAY: Color
    BLACK: Color
    RED: Color
    GREEN: Color
    BLUE: Color
    CYAN: Color
    MAGENTA: Color
    YELLOW: Color
    TRANSPARENT_BLACK: Color
    ToUInt(): number
    ToHSL(): Vector3
    ToHSV(): Vector3
    FromUInt(color: number): LuaMultiReturn<[undefined]>
    FromHSL(h: number, s: number, l: number, a: number): LuaMultiReturn<[undefined]>
    FromHSV(h: number, s: number, v: number, a: number): LuaMultiReturn<[undefined]>
    ToVector3(): Vector3
    ToVector4(): Vector4
    SumRGB(): number
    Average(): number
    Luma(): number
    Chroma(): number
    Hue(): number
    SaturationHSL(): number
    SaturationHSV(): number
    Value(): number
    Lightness(): number
    MaxRGB(): number
    MinRGB(): number
    Range(): number
    Clip(clipAlpha?: boolean): LuaMultiReturn<[undefined]>
    Invert(invertAlpha?: boolean): LuaMultiReturn<[undefined]>
    Lerp(rhs: Color, t: number): Color
    Abs(): Color
    Equals(rhs: Color): boolean
    ToString(): string
  }
  const Color: {
    /** @luaParameterTypes Color */
    (color: Color): Color
    /** @luaParameterTypes Color,number */
    (color: Color, a: number): Color
    (r: number, g: number, b: number): Color
    (r: number, g: number, b: number, a: number): Color
    (): Color
    /**
     * @luaParameterTypes Color
     * @noSelf
     */
    'new'(color: Color): Color
    /**
     * @luaParameterTypes Color,number
     * @noSelf
     */
    'new'(color: Color, a: number): Color
    /** @noSelf */
    'new'(r: number, g: number, b: number): Color
    /** @noSelf */
    'new'(r: number, g: number, b: number, a: number): Color
    /** @noSelf */
    'new'(): Color
  }
}
