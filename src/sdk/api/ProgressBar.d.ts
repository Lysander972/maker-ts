/** @noSelf */
declare module 'maker/internal' {
  interface ProgressBar extends Omit<
    BorderImage,
    | 'orientation'
    | 'range'
    | 'value'
    | 'knob'
    | 'loadingPercentStyle'
    | 'showPercentText'
    | 'SetOrientation'
    | 'SetRange'
    | 'SetValue'
    | 'ChangeValue'
    | 'SetLoadingPercentStyle'
    | 'SetShowPercentText'
    | 'GetOrientation'
    | 'GetRange'
    | 'GetValue'
    | 'GetKnob'
    | 'GetLoadingPercentStyle'
    | 'GetShowPercentText'
  > {
    orientation: Orientation
    range: number
    value: number
    knob: BorderImage
    loadingPercentStyle: string
    showPercentText: boolean
    SetOrientation(orientation: Orientation): LuaMultiReturn<[undefined]>
    SetRange(range: number): LuaMultiReturn<[undefined]>
    SetValue(value: number): LuaMultiReturn<[undefined]>
    ChangeValue(delta: number): LuaMultiReturn<[undefined]>
    SetLoadingPercentStyle(style: string): LuaMultiReturn<[undefined]>
    SetShowPercentText(showPercentText: boolean): LuaMultiReturn<[undefined]>
    GetOrientation(): Orientation
    GetRange(): number
    GetValue(): number
    GetKnob(): BorderImage
    GetLoadingPercentStyle(): string
    GetShowPercentText(): boolean
  }
  const ProgressBar: {
    (): ProgressBar
    /** @noSelf */
    'new'(): ProgressBar
  }
}
