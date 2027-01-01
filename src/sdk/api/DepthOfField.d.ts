/** @noSelf */
declare module 'maker/internal' {
  /** DOFQuality enum values */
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
    SetEnabled(enabled: boolean): LuaMultiReturn<[undefined]>
    IsEnabled(): boolean
    SetFocalDistance(distance: number): LuaMultiReturn<[undefined]>
    GetFocalDistance(): number
    SetFocalRange(range: number): LuaMultiReturn<[undefined]>
    GetFocalRange(): number
    FocusOnPosition(worldPos: Vector3): LuaMultiReturn<[undefined]>
    FocusOnNode(node: Node): LuaMultiReturn<[undefined]>
    SetMaxBlur(blur: number): LuaMultiReturn<[undefined]>
    GetMaxBlur(): number
    SetQuality(quality: number): LuaMultiReturn<[undefined]>
    GetQuality(): number
    SetNearBlurScale(scale: number): LuaMultiReturn<[undefined]>
    GetNearBlurScale(): number
    SetFarBlurScale(scale: number): LuaMultiReturn<[undefined]>
    GetFarBlurScale(): number
    SetBokehBrightness(brightness: number): LuaMultiReturn<[undefined]>
    GetBokehBrightness(): number
    TransitionFocalDistance(targetDistance: number, duration: number): LuaMultiReturn<[undefined]>
    ResetToDefaults(): LuaMultiReturn<[undefined]>
  }
  const DepthOfField: {}
}
