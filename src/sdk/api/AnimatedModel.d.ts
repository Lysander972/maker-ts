/** @noSelf */
declare module 'maker/internal' {
  interface AnimatedModel extends Omit<
    StaticModel,
    | 'model'
    | 'skeleton'
    | 'numAnimationStates'
    | 'animationLodBias'
    | 'updateInvisible'
    | 'numMorphs'
    | 'master'
    | 'SetModel'
    | 'AddAnimationState'
    | 'RemoveAnimationState'
    | 'RemoveAnimationState'
    | 'RemoveAnimationState'
    | 'RemoveAnimationState'
    | 'RemoveAnimationState'
    | 'RemoveAllAnimationStates'
    | 'SetAnimationLodBias'
    | 'SetUpdateInvisible'
    | 'SetMorphWeight'
    | 'SetMorphWeight'
    | 'SetMorphWeight'
    | 'ResetMorphWeights'
    | 'GetSkeleton'
    | 'GetNumAnimationStates'
    | 'GetAnimationState'
    | 'GetAnimationState'
    | 'GetAnimationState'
    | 'GetAnimationState'
    | 'GetAnimationLodBias'
    | 'GetUpdateInvisible'
    | 'GetNumMorphs'
    | 'GetMorphWeight'
    | 'GetMorphWeight'
    | 'GetMorphWeight'
    | 'IsMaster'
    | 'UpdateBoneBoundingBox'
  > {
    model: Model
    skeleton: Skeleton
    numAnimationStates: number
    animationLodBias: number
    updateInvisible: boolean
    numMorphs: number
    master: boolean
    SetModel(model: Model): LuaMultiReturn<[undefined]>
    AddAnimationState(animation: Animation): AnimationState
    RemoveAnimationState(animation: Animation): LuaMultiReturn<[undefined]>
    RemoveAnimationState(animationName: string): LuaMultiReturn<[undefined]>
    RemoveAnimationState(animationNameHash: StringHash | string): LuaMultiReturn<[undefined]>
    RemoveAnimationState(state: AnimationState): LuaMultiReturn<[undefined]>
    RemoveAnimationState(index: number): LuaMultiReturn<[undefined]>
    RemoveAllAnimationStates(): LuaMultiReturn<[undefined]>
    SetAnimationLodBias(bias: number): LuaMultiReturn<[undefined]>
    SetUpdateInvisible(enable: boolean): LuaMultiReturn<[undefined]>
    SetMorphWeight(name: string, weight: number): LuaMultiReturn<[undefined]>
    SetMorphWeight(nameHash: StringHash | string, weight: number): LuaMultiReturn<[undefined]>
    SetMorphWeight(index: number, weight: number): LuaMultiReturn<[undefined]>
    ResetMorphWeights(): LuaMultiReturn<[undefined]>
    GetSkeleton(): Skeleton
    GetNumAnimationStates(): number
    GetAnimationState(animation: Animation): AnimationState
    GetAnimationState(animationName: string): AnimationState
    GetAnimationState(animationNameHash: StringHash | string): AnimationState
    GetAnimationState(index: number): AnimationState
    GetAnimationLodBias(): number
    GetUpdateInvisible(): boolean
    GetNumMorphs(): number
    GetMorphWeight(name: string): number
    GetMorphWeight(nameHash: StringHash | string): number
    GetMorphWeight(index: number): number
    IsMaster(): boolean
    UpdateBoneBoundingBox(): LuaMultiReturn<[undefined]>
  }
  const AnimatedModel: {}
}
