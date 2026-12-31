/** @noSelf */
declare module 'maker/internal' {
  type DOFQuality = number
  const DOF_QUALITY_LOW: DOFQuality
  const DOF_QUALITY_MEDIUM: DOFQuality
  const DOF_QUALITY_HIGH: DOFQuality
  interface DepthOfField extends Omit<
    Component,
    | 'enabled'
    | 'focalDistance'
    | 'focalRange'
    | 'maxBlur'
    | 'quality'
    | 'nearBlurScale'
    | 'farBlurScale'
    | 'bokehBrightness'
    | 'SetEnabled'
    | 'IsEnabled'
    | 'SetFocalDistance'
    | 'GetFocalDistance'
    | 'SetFocalRange'
    | 'GetFocalRange'
    | 'FocusOnPosition'
    | 'FocusOnNode'
    | 'SetMaxBlur'
    | 'GetMaxBlur'
    | 'SetQuality'
    | 'GetQuality'
    | 'SetNearBlurScale'
    | 'GetNearBlurScale'
    | 'SetFarBlurScale'
    | 'GetFarBlurScale'
    | 'SetBokehBrightness'
    | 'GetBokehBrightness'
    | 'TransitionFocalDistance'
    | 'ResetToDefaults'
  > {
    enabled: boolean
    focalDistance: number
    focalRange: number
    maxBlur: number
    quality: number
    nearBlurScale: number
    farBlurScale: number
    bokehBrightness: number
    SetEnabled(enabled: boolean): undefined
    IsEnabled(): boolean
    SetFocalDistance(distance: number): undefined
    GetFocalDistance(): number
    SetFocalRange(range: number): undefined
    GetFocalRange(): number
    FocusOnPosition(worldPos: Vector3): undefined
    FocusOnNode(node: Node): undefined
    SetMaxBlur(blur: number): undefined
    GetMaxBlur(): number
    SetQuality(quality: number): undefined
    GetQuality(): number
    SetNearBlurScale(scale: number): undefined
    GetNearBlurScale(): number
    SetFarBlurScale(scale: number): undefined
    GetFarBlurScale(): number
    SetBokehBrightness(brightness: number): undefined
    GetBokehBrightness(): number
    TransitionFocalDistance(targetDistance: number, duration: number): undefined
    ResetToDefaults(): undefined
  }
  const DepthOfField: {}
}
