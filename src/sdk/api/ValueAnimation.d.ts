/** @noSelf */
declare module 'maker/internal' {
  /** InterpMethod enum values */
  type InterpMethod = number
  const IM_NONE: InterpMethod
  const IM_LINEAR: InterpMethod
  const IM_SPLINE: InterpMethod
  interface ValueAnimation extends Omit<
    Resource,
    | 'interpolationMethod'
    | 'splineTension'
    | 'valueType'
    | 'SetInterpolationMethod'
    | 'SetSplineTension'
    | 'SetValueType'
    | 'SetKeyFrame'
    | 'SetEventFrame'
    | 'GetInterpolationMethod'
    | 'GetSplineTension'
    | 'GetValueType'
  > {
    interpolationMethod: InterpMethod
    splineTension: number
    valueType: VariantType
    SetInterpolationMethod(method: InterpMethod): LuaMultiReturn<[undefined]>
    SetSplineTension(tension: number): LuaMultiReturn<[undefined]>
    SetValueType(valueType: VariantType): LuaMultiReturn<[undefined]>
    SetKeyFrame(time: number, value: VariantInput): boolean
    SetEventFrame(
      time: number,
      eventType: StringHash | string,
      eventData?: VariantMap,
    ): LuaMultiReturn<[undefined]>
    GetInterpolationMethod(): InterpMethod
    GetSplineTension(): number
    GetValueType(): VariantType
  }
  const ValueAnimation: {
    (): ValueAnimation
    /** @noSelf */
    'new'(): ValueAnimation
  }
}
