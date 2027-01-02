/** @noSelf */
declare module 'maker/internal' {
  /** InterpolationMode enum values */
  type InterpolationMode = number
  const BEZIER_CURVE: InterpolationMode
  const CATMULL_ROM_CURVE: InterpolationMode
  const LINEAR_CURVE: InterpolationMode
  const CATMULL_ROM_FULL_CURVE: InterpolationMode
  interface Spline {
    // @operator eq(Spline): boolean
    interpolationMode: InterpolationMode
    GetPoint(f: number): Variant
    GetKnot(index: number): Variant
    SetKnot(knot: VariantInput, param1: number): LuaMultiReturn<[undefined]>
    AddKnot(knot: VariantInput): LuaMultiReturn<[undefined]>
    AddKnot(knot: VariantInput, index: number): LuaMultiReturn<[undefined]>
    RemoveKnot(): LuaMultiReturn<[undefined]>
    RemoveKnot(index: number): LuaMultiReturn<[undefined]>
    Clear(): LuaMultiReturn<[undefined]>
  }
  const Spline: {
    /** @luaParameterTypes InterpolationMode */
    (mode: InterpolationMode): Spline
    /** @luaParameterTypes Spline */
    (rhs: Spline): Spline
    (): Spline
    /**
     * @luaParameterTypes InterpolationMode
     * @noSelf
     */
    'new'(mode: InterpolationMode): Spline
    /**
     * @luaParameterTypes Spline
     * @noSelf
     */
    'new'(rhs: Spline): Spline
    /** @noSelf */
    'new'(): Spline
  }
}
