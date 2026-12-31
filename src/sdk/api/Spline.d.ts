/** @noSelf */
declare module 'maker/internal' {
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
    SetKnot(knot: VariantInput, param1: number): undefined
    AddKnot(knot: VariantInput): undefined
    AddKnot(knot: VariantInput, index: number): undefined
    RemoveKnot(): undefined
    RemoveKnot(index: number): undefined
    Clear(): undefined
  }
  const Spline: {
    (mode: InterpolationMode): Spline
    (rhs: Spline): Spline
    (): Spline
    /** @noSelf */
    'new'(mode: InterpolationMode): Spline
    /** @noSelf */
    'new'(mode: InterpolationMode): Spline
    /** @noSelf */
    'new'(rhs: Spline): Spline
    /** @noSelf */
    'new'(rhs: Spline): Spline
    /** @noSelf */
    'new'(): Spline
  }
}
