/** @noSelf */
declare module 'maker/internal' {
  /** FloatCurveInterpolation enum values */
  type FloatCurveInterpolation = number
  /** Serialized as "Constant". */
  const FLOAT_CURVE_CONSTANT: FloatCurveInterpolation
  /** Serialized as "Linear". */
  const FLOAT_CURVE_LINEAR: FloatCurveInterpolation
  /** Serialized as "Cubic". */
  const FLOAT_CURVE_CUBIC: FloatCurveInterpolation
  /** FloatCurveTangentMode enum values */
  type FloatCurveTangentMode = number
  /** Serialized as "Auto". */
  const FLOAT_CURVE_TANGENT_AUTO: FloatCurveTangentMode
  /** Serialized as "User". */
  const FLOAT_CURVE_TANGENT_USER: FloatCurveTangentMode
  /** Serialized as "Break". */
  const FLOAT_CURVE_TANGENT_BREAK: FloatCurveTangentMode
  /** FloatCurveTangentWeightMode enum values */
  type FloatCurveTangentWeightMode = number
  /** Serialized as "None". */
  const FLOAT_CURVE_WEIGHT_NONE: FloatCurveTangentWeightMode
  /** Serialized as "Arrive". */
  const FLOAT_CURVE_WEIGHT_ARRIVE: FloatCurveTangentWeightMode
  /** Serialized as "Leave". */
  const FLOAT_CURVE_WEIGHT_LEAVE: FloatCurveTangentWeightMode
  /** Serialized as "Both". */
  const FLOAT_CURVE_WEIGHT_BOTH: FloatCurveTangentWeightMode
  /** FloatCurveExtrapolation enum values */
  type FloatCurveExtrapolation = number
  /** Serialized as "Constant". */
  const FLOAT_CURVE_EXTRAPOLATE_CONSTANT: FloatCurveExtrapolation
  /** Serialized as "Linear". */
  const FLOAT_CURVE_EXTRAPOLATE_LINEAR: FloatCurveExtrapolation
  /** Serialized as "Cycle". */
  const FLOAT_CURVE_EXTRAPOLATE_CYCLE: FloatCurveExtrapolation
  /** Serialized as "CycleWithOffset". */
  const FLOAT_CURVE_EXTRAPOLATE_CYCLE_OFFSET: FloatCurveExtrapolation
  /** Serialized as "Oscillate". */
  const FLOAT_CURVE_EXTRAPOLATE_OSCILLATE: FloatCurveExtrapolation
  interface FloatCurveKey {
    /** Serialized as "Time". */
    time: number
    /** Serialized as "Value". */
    value: number
    /** Serialized as "Interp Mode". */
    interpMode: FloatCurveInterpolation
    /** Serialized as "Tangent Mode". */
    tangentMode: FloatCurveTangentMode
    /** Serialized as "Arrive Tangent". */
    arriveTangent: number
    /** Serialized as "Leave Tangent". */
    leaveTangent: number
    /** Serialized as "Tangent Weight Mode". */
    tangentWeightMode: FloatCurveTangentWeightMode
    /** Serialized as "Arrive Tangent Weight". */
    arriveTangentWeight: number
    /** Serialized as "Leave Tangent Weight". */
    leaveTangentWeight: number
  }
  const FloatCurveKey: {
    /** @luaParameterTypes number,number,FloatCurveInterpolation */
    (time: number, value: number, interpMode?: FloatCurveInterpolation): FloatCurveKey
    (): FloatCurveKey
    /**
     * @luaParameterTypes number,number,FloatCurveInterpolation
     * @noSelf
     */
    'new'(time: number, value: number, interpMode?: FloatCurveInterpolation): FloatCurveKey
    /** @noSelf */
    'new'(): FloatCurveKey
  }
  interface FloatCurve {
    numKeys: number
    preInfinityExtrap: FloatCurveExtrapolation
    postInfinityExtrap: FloatCurveExtrapolation
    tension: number
    /** Empty curves and non-finite time return defaultValue. */
    Eval(time: number, defaultValue?: number): number
    /** Add or replace by time; returns the sorted zero-based index. Out-of-range enums and negative weights are clamped; a non-finite time is rejected and returns M_MAX_UNSIGNED. Serialized as "Keys". */
    AddKey(key: FloatCurveKey): number
    SetKey(index: number, key: FloatCurveKey): boolean
    GetKey(index: number): FloatCurveKey
    RemoveKey(index: number): boolean
    ClearKeys(): LuaMultiReturn<[undefined]>
    GetNumKeys(): number
    /** Serialized as "Pre Infinity Extrap". */
    SetPreInfinityExtrap(mode: FloatCurveExtrapolation): LuaMultiReturn<[undefined]>
    GetPreInfinityExtrap(): FloatCurveExtrapolation
    /** Serialized as "Post Infinity Extrap". */
    SetPostInfinityExtrap(mode: FloatCurveExtrapolation): LuaMultiReturn<[undefined]>
    GetPostInfinityExtrap(): FloatCurveExtrapolation
    /** Serialized as "Tension". */
    SetTension(tension: number): LuaMultiReturn<[undefined]>
    GetTension(): number
  }
  const FloatCurve: {
    /** @luaParameterTypes FloatCurve */
    (other: FloatCurve): FloatCurve
    (): FloatCurve
    /**
     * @luaParameterTypes FloatCurve
     * @noSelf
     */
    'new'(other: FloatCurve): FloatCurve
    /** @noSelf */
    'new'(): FloatCurve
  }
}
