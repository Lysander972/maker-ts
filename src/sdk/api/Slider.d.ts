/** @noSelf */
declare module 'maker/internal' {
  interface Slider extends Omit<
    BorderImage,
    | 'orientation'
    | 'range'
    | 'value'
    | 'knob'
    | 'repeatRate'
    | 'SetOrientation'
    | 'SetRange'
    | 'SetValue'
    | 'ChangeValue'
    | 'SetRepeatRate'
    | 'GetOrientation'
    | 'GetRange'
    | 'GetValue'
    | 'GetKnob'
    | 'GetRepeatRate'
  > {
    orientation: Orientation
    range: number
    value: number
    knob: BorderImage
    repeatRate: number
    SetOrientation(orientation: Orientation): LuaMultiReturn<[undefined]>
    SetRange(range: number): LuaMultiReturn<[undefined]>
    SetValue(value: number): LuaMultiReturn<[undefined]>
    ChangeValue(delta: number): LuaMultiReturn<[undefined]>
    SetRepeatRate(rate: number): LuaMultiReturn<[undefined]>
    GetOrientation(): Orientation
    GetRange(): number
    GetValue(): number
    GetKnob(): BorderImage
    GetRepeatRate(): number
  }
  const Slider: {
    (): Slider
    /** @noSelf */
    'new'(): Slider
  }
}
