/** @noSelf */
declare module 'maker/internal' {
  type AnimationBlendMode = number
  const ABM_LERP: AnimationBlendMode
  const ABM_ADDITIVE: AnimationBlendMode
  interface AnimationState {
    animation: Animation
    startBone: Bone
    enabled: boolean
    looped: boolean
    weight: number
    time: number
    length: number
    layer: number
    blendMode: AnimationBlendMode
    SetStartBone(bone: Bone): undefined
    SetLooped(looped: boolean): undefined
    SetWeight(weight: number): undefined
    SetTime(time: number): undefined
    SetBoneWeight(name: string, weight: number, recursive?: boolean): undefined
    SetBoneWeight(nameHash: StringHash | string, weight: number, recursive?: boolean): undefined
    SetBoneWeight(index: number, weight: number, recursive?: boolean): undefined
    AddWeight(delta: number): undefined
    AddTime(delta: number): undefined
    SetLayer(layer: number): undefined
    SetBlendMode(mode: AnimationBlendMode): undefined
    GetAnimation(): Animation
    GetStartBone(): Bone
    GetBoneWeight(name: string): number
    GetBoneWeight(nameHash: StringHash | string): number
    GetBoneWeight(index: number): number
    GetTrackIndex(name: string): number
    GetTrackIndex(nameHash: StringHash | string): number
    IsEnabled(): boolean
    IsLooped(): boolean
    GetWeight(): number
    GetTime(): number
    GetLength(): number
    GetLayer(): number
    GetBlendMode(): AnimationBlendMode
  }
  const AnimationState: {
    (model: AnimatedModel, animation: Animation): AnimationState
    (node: Node, animation: Animation): AnimationState
    (): AnimationState
    /** @noSelf */
    'new'(model: AnimatedModel, animation: Animation): AnimationState
    /** @noSelf */
    'new'(model: AnimatedModel, animation: Animation): AnimationState
    /** @noSelf */
    'new'(node: Node, animation: Animation): AnimationState
    /** @noSelf */
    'new'(node: Node, animation: Animation): AnimationState
    /** @noSelf */
    'new'(): AnimationState
  }
}
