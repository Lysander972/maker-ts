/** @noSelf */
declare module 'maker/internal' {
  interface AnimationKeyFrame {
    time: number
    position: Vector3
    rotation: Quaternion
    scale: Vector3
  }
  const AnimationKeyFrame: {}
  interface AnimationTrack {
    name: string
    nameHash: StringHash | string
    channelMask: number
    keyFrames: ReadonlyArray<AnimationKeyFrame>
    numKeyFrames: number
    SetKeyFrame(index: number, keyFrame: AnimationKeyFrame): undefined
    AddKeyFrame(keyFrame: AnimationKeyFrame): undefined
    InsertKeyFrame(index: number, keyFrame: AnimationKeyFrame): undefined
    RemoveKeyFrame(index: number): undefined
    RemoveAllKeyFrames(): undefined
    GetKeyFrame(index: number): AnimationKeyFrame
    GetNumKeyFrames(): number
  }
  const AnimationTrack: {}
  interface AnimationTriggerPoint {
    time: number
    data: Variant
  }
  const AnimationTriggerPoint: {
    (): AnimationTriggerPoint
    /** @noSelf */
    'new'(): AnimationTriggerPoint
  }
  interface Animation extends Omit<
    ResourceWithMetadata,
    | 'animationName'
    | 'length'
    | 'numTracks'
    | 'numTriggers'
    | 'SetAnimationName'
    | 'SetLength'
    | 'CreateTrack'
    | 'RemoveTrack'
    | 'RemoveAllTracks'
    | 'SetTrigger'
    | 'AddTrigger'
    | 'AddTrigger'
    | 'RemoveTrigger'
    | 'RemoveAllTriggers'
    | 'Clone'
    | 'GetAnimationName'
    | 'GetLength'
    | 'GetNumTracks'
    | 'GetTrack'
    | 'GetTrack'
    | 'GetTrack'
    | 'GetNumTriggers'
    | 'GetTrigger'
  > {
    animationName: string
    length: number
    numTracks: number
    numTriggers: number
    SetAnimationName(name: string): undefined
    SetLength(length: number): undefined
    CreateTrack(name: string): AnimationTrack
    RemoveTrack(name: string): boolean
    RemoveAllTracks(): undefined
    SetTrigger(index: number, trigger: AnimationTriggerPoint): undefined
    AddTrigger(trigger: AnimationTriggerPoint): undefined
    AddTrigger(time: number, timeIsNormalized: boolean, data: VariantInput): undefined
    RemoveTrigger(index: number): undefined
    RemoveAllTriggers(): undefined
    Clone(cloneName?: string): Animation
    GetAnimationName(): string
    GetLength(): number
    GetNumTracks(): number
    GetTrack(name: string): AnimationTrack
    GetTrack(nameHash: StringHash | string): AnimationTrack
    GetTrack(index: number): AnimationTrack
    GetNumTriggers(): number
    GetTrigger(index: number): AnimationTriggerPoint
  }
  const Animation: {
    (): Animation
    /** @noSelf */
    'new'(): Animation
  }
  const CHANNEL_POSITION: number
  const CHANNEL_ROTATION: number
  const CHANNEL_SCALE: number
}
