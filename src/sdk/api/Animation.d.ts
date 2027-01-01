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
    /** unsigned char */
    channelMask: number
    keyFrames: ReadonlyArray<AnimationKeyFrame>
    numKeyFrames: number
    SetKeyFrame(index: number, keyFrame: AnimationKeyFrame): LuaMultiReturn<[undefined]>
    AddKeyFrame(keyFrame: AnimationKeyFrame): LuaMultiReturn<[undefined]>
    InsertKeyFrame(index: number, keyFrame: AnimationKeyFrame): LuaMultiReturn<[undefined]>
    RemoveKeyFrame(index: number): LuaMultiReturn<[undefined]>
    RemoveAllKeyFrames(): LuaMultiReturn<[undefined]>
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
    SetAnimationName(name: string): LuaMultiReturn<[undefined]>
    SetLength(length: number): LuaMultiReturn<[undefined]>
    CreateTrack(name: string): AnimationTrack
    RemoveTrack(name: string): boolean
    RemoveAllTracks(): LuaMultiReturn<[undefined]>
    SetTrigger(index: number, trigger: AnimationTriggerPoint): LuaMultiReturn<[undefined]>
    AddTrigger(trigger: AnimationTriggerPoint): LuaMultiReturn<[undefined]>
    AddTrigger(
      time: number,
      timeIsNormalized: boolean,
      data: VariantInput,
    ): LuaMultiReturn<[undefined]>
    RemoveTrigger(index: number): LuaMultiReturn<[undefined]>
    RemoveAllTriggers(): LuaMultiReturn<[undefined]>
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
  /** unsigned char */
  const CHANNEL_POSITION: number
  /** unsigned char */
  const CHANNEL_ROTATION: number
  /** unsigned char */
  const CHANNEL_SCALE: number
}
