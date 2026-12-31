/** @noSelf */
declare module 'maker/internal' {
  type FloatCurveInterpolation = number
  const FLOAT_CURVE_CONSTANT: FloatCurveInterpolation
  const FLOAT_CURVE_LINEAR: FloatCurveInterpolation
  const FLOAT_CURVE_CUBIC: FloatCurveInterpolation
  type FloatCurveTangentMode = number
  const FLOAT_CURVE_TANGENT_AUTO: FloatCurveTangentMode
  const FLOAT_CURVE_TANGENT_USER: FloatCurveTangentMode
  const FLOAT_CURVE_TANGENT_BREAK: FloatCurveTangentMode
  type FloatCurveTangentWeightMode = number
  const FLOAT_CURVE_WEIGHT_NONE: FloatCurveTangentWeightMode
  const FLOAT_CURVE_WEIGHT_ARRIVE: FloatCurveTangentWeightMode
  const FLOAT_CURVE_WEIGHT_LEAVE: FloatCurveTangentWeightMode
  const FLOAT_CURVE_WEIGHT_BOTH: FloatCurveTangentWeightMode
  type FloatCurveExtrapolation = number
  const FLOAT_CURVE_EXTRAPOLATE_CONSTANT: FloatCurveExtrapolation
  const FLOAT_CURVE_EXTRAPOLATE_LINEAR: FloatCurveExtrapolation
  const FLOAT_CURVE_EXTRAPOLATE_CYCLE: FloatCurveExtrapolation
  const FLOAT_CURVE_EXTRAPOLATE_CYCLE_OFFSET: FloatCurveExtrapolation
  const FLOAT_CURVE_EXTRAPOLATE_OSCILLATE: FloatCurveExtrapolation
  interface FloatCurveKey {
    time: number
    value: number
    interpMode: FloatCurveInterpolation
    tangentMode: FloatCurveTangentMode
    arriveTangent: number
    leaveTangent: number
    tangentWeightMode: FloatCurveTangentWeightMode
    arriveTangentWeight: number
    leaveTangentWeight: number
  }
  const FloatCurveKey: {
    (time: number, value: number, interpMode?: FloatCurveInterpolation): FloatCurveKey
    (): FloatCurveKey
    /** @noSelf */
    'new'(time: number, value: number, interpMode?: FloatCurveInterpolation): FloatCurveKey
    /** @noSelf */
    'new'(time: number, value: number, interpMode?: FloatCurveInterpolation): FloatCurveKey
    /** @noSelf */
    'new'(): FloatCurveKey
  }
  interface FloatCurve {
    numKeys: number
    preInfinityExtrap: FloatCurveExtrapolation
    postInfinityExtrap: FloatCurveExtrapolation
    tension: number
    Eval(time: number, defaultValue?: number): number
    AddKey(key: FloatCurveKey): number
    SetKey(index: number, key: FloatCurveKey): boolean
    GetKey(index: number): FloatCurveKey
    RemoveKey(index: number): boolean
    ClearKeys(): undefined
    GetNumKeys(): number
    SetPreInfinityExtrap(mode: FloatCurveExtrapolation): undefined
    GetPreInfinityExtrap(): FloatCurveExtrapolation
    SetPostInfinityExtrap(mode: FloatCurveExtrapolation): undefined
    GetPostInfinityExtrap(): FloatCurveExtrapolation
    SetTension(tension: number): undefined
    GetTension(): number
  }
  const FloatCurve: {
    (other: FloatCurve): FloatCurve
    (): FloatCurve
    /** @noSelf */
    'new'(other: FloatCurve): FloatCurve
    /** @noSelf */
    'new'(other: FloatCurve): FloatCurve
    /** @noSelf */
    'new'(): FloatCurve
  }
}
