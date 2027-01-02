/** @noSelf */
declare module 'maker/internal' {
  /** AnimationBlendMode enum values */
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
    /** unsigned char */
    layer: number
    blendMode: AnimationBlendMode
    SetStartBone(bone: Bone): LuaMultiReturn<[undefined]>
    SetLooped(looped: boolean): LuaMultiReturn<[undefined]>
    SetWeight(weight: number): LuaMultiReturn<[undefined]>
    SetTime(time: number): LuaMultiReturn<[undefined]>
    SetBoneWeight(name: string, weight: number, recursive?: boolean): LuaMultiReturn<[undefined]>
    SetBoneWeight(
      nameHash: StringHash | string,
      weight: number,
      recursive?: boolean,
    ): LuaMultiReturn<[undefined]>
    SetBoneWeight(index: number, weight: number, recursive?: boolean): LuaMultiReturn<[undefined]>
    AddWeight(delta: number): LuaMultiReturn<[undefined]>
    AddTime(delta: number): LuaMultiReturn<[undefined]>
    /** @param layer - unsigned char */
    SetLayer(layer: number): LuaMultiReturn<[undefined]>
    SetBlendMode(mode: AnimationBlendMode): LuaMultiReturn<[undefined]>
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
    /** @luaParameterTypes AnimatedModel,Animation */
    (model: AnimatedModel, animation: Animation): AnimationState
    /** @luaParameterTypes Node,Animation */
    (node: Node, animation: Animation): AnimationState
    (): AnimationState
    /**
     * @luaParameterTypes AnimatedModel,Animation
     * @noSelf
     */
    'new'(model: AnimatedModel, animation: Animation): AnimationState
    /**
     * @luaParameterTypes Node,Animation
     * @noSelf
     */
    'new'(node: Node, animation: Animation): AnimationState
    /** @noSelf */
    'new'(): AnimationState
  }
}
