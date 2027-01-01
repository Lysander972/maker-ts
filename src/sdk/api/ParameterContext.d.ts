/** @noSelf */
declare module 'maker/internal' {
  /** AnimParamType enum values */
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
    ): LuaMultiReturn<[undefined]>
    HasParameter(name: string): boolean
    SetFloat(name: string, value: number): LuaMultiReturn<[undefined]>
    SetInt(name: string, value: number): LuaMultiReturn<[undefined]>
    SetBool(name: string, value: boolean): LuaMultiReturn<[undefined]>
    SetTrigger(name: string): LuaMultiReturn<[undefined]>
    GetFloat(name: string): number
    GetInt(name: string): number
    GetBool(name: string): boolean
    IsTriggerActivated(name: string): boolean
    SetValue(name: string, value: VariantInput): LuaMultiReturn<[undefined]>
    GetValue(name: string): Variant
    Clear(): LuaMultiReturn<[undefined]>
    ResetToDefaults(): LuaMultiReturn<[undefined]>
    ResetTriggers(): LuaMultiReturn<[undefined]>
    DebugPrint(): LuaMultiReturn<[undefined]>
  }
  const ParameterContext: {}
}
