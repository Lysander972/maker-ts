/** @noSelf */
declare module 'maker/internal' {
  type AnimParamType = number
  const ANIM_PARAM_FLOAT: AnimParamType
  const ANIM_PARAM_INT: AnimParamType
  const ANIM_PARAM_BOOL: AnimParamType
  const ANIM_PARAM_TRIGGER: AnimParamType
  interface ParameterContext extends Omit<
    Object,
    | 'DefineParameter'
    | 'HasParameter'
    | 'SetFloat'
    | 'SetInt'
    | 'SetBool'
    | 'SetTrigger'
    | 'GetFloat'
    | 'GetInt'
    | 'GetBool'
    | 'IsTriggerActivated'
    | 'SetValue'
    | 'GetValue'
    | 'Clear'
    | 'ResetToDefaults'
    | 'ResetTriggers'
    | 'DebugPrint'
  > {
    DefineParameter(
      name: string,
      type: AnimParamType,
      defaultValue?: VariantInput,
      minValue?: number,
      maxValue?: number,
    ): undefined
    HasParameter(name: string): boolean
    SetFloat(name: string, value: number): undefined
    SetInt(name: string, value: number): undefined
    SetBool(name: string, value: boolean): undefined
    SetTrigger(name: string): undefined
    GetFloat(name: string): number
    GetInt(name: string): number
    GetBool(name: string): boolean
    IsTriggerActivated(name: string): boolean
    SetValue(name: string, value: VariantInput): undefined
    GetValue(name: string): Variant
    Clear(): undefined
    ResetToDefaults(): undefined
    ResetTriggers(): undefined
    DebugPrint(): undefined
  }
  const ParameterContext: {}
}
