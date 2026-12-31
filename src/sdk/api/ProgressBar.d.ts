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
    SetOrientation(orientation: Orientation): undefined
    SetRange(range: number): undefined
    SetValue(value: number): undefined
    ChangeValue(delta: number): undefined
    SetLoadingPercentStyle(style: string): undefined
    SetShowPercentText(showPercentText: boolean): undefined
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
