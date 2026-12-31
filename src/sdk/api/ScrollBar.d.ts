/** @noSelf */
declare module 'maker/internal' {
  interface ScrollBar extends Omit<
    BorderImage,
    | 'orientation'
    | 'range'
    | 'value'
    | 'scrollStep'
    | 'stepFactor'
    | 'effectiveScrollStep'
    | 'backButton'
    | 'forwardButton'
    | 'slider'
    | 'SetOrientation'
    | 'SetRange'
    | 'SetValue'
    | 'ChangeValue'
    | 'SetScrollStep'
    | 'SetStepFactor'
    | 'StepBack'
    | 'StepForward'
    | 'GetOrientation'
    | 'GetRange'
    | 'GetValue'
    | 'GetScrollStep'
    | 'GetStepFactor'
    | 'GetEffectiveScrollStep'
    | 'GetBackButton'
    | 'GetForwardButton'
    | 'GetSlider'
  > {
    orientation: Orientation
    range: number
    value: number
    scrollStep: number
    stepFactor: number
    effectiveScrollStep: number
    backButton: Button
    forwardButton: Button
    slider: Slider
    SetOrientation(orientation: Orientation): undefined
    SetRange(range: number): undefined
    SetValue(value: number): undefined
    ChangeValue(delta: number): undefined
    SetScrollStep(step: number): undefined
    SetStepFactor(factor: number): undefined
    StepBack(): undefined
    StepForward(): undefined
    GetOrientation(): Orientation
    GetRange(): number
    GetValue(): number
    GetScrollStep(): number
    GetStepFactor(): number
    GetEffectiveScrollStep(): number
    GetBackButton(): Button
    GetForwardButton(): Button
    GetSlider(): Slider
  }
  const ScrollBar: {
    (): ScrollBar
    /** @noSelf */
    'new'(): ScrollBar
  }
}
