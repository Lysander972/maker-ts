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
    SetModel(model: Model): undefined
    AddAnimationState(animation: Animation): AnimationState
    RemoveAnimationState(animation: Animation): undefined
    RemoveAnimationState(animationName: string): undefined
    RemoveAnimationState(animationNameHash: StringHash | string): undefined
    RemoveAnimationState(state: AnimationState): undefined
    RemoveAnimationState(index: number): undefined
    RemoveAllAnimationStates(): undefined
    SetAnimationLodBias(bias: number): undefined
    SetUpdateInvisible(enable: boolean): undefined
    SetMorphWeight(name: string, weight: number): undefined
    SetMorphWeight(nameHash: StringHash | string, weight: number): undefined
    SetMorphWeight(index: number, weight: number): undefined
    ResetMorphWeights(): undefined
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
    UpdateBoneBoundingBox(): undefined
  }
  const AnimatedModel: {}
}
