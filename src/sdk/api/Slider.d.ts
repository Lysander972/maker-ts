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
    SetOrientation(orientation: Orientation): undefined
    SetRange(range: number): undefined
    SetValue(value: number): undefined
    ChangeValue(delta: number): undefined
    SetRepeatRate(rate: number): undefined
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
