export type AchievementOperation = 'unlock' | 'increment'
export type AchievementType = 'normal' | 'platinum'
export interface AchievementResult {
  operation: AchievementOperation
  achievementId: string
  achievementName: string
  achievementType: AchievementType
  currentStep: number
}
export interface AchievementError {
  achievementId: string
  message: string
}
export interface AchievementCallbacks {
  onSuccess?: (result: AchievementResult) => void
  onFailure?: (code: number, error: AchievementError) => void
}
export interface SDK {
  SetAchievementToastEnabled(enabled: boolean): void
  ShowAchievements(): void
  UnlockAchievement(achievementId: string): void
  IncrementAchievement(achievementId: string, steps: number): void
  RegisterAchievementListener(listener: AchievementCallbacks): void
  UnregisterAchievementListener(): void
  ShowRewardVideoAd(callback: (result: RewardVideoAdResult) => void): boolean
  VibrateShort(type?: 'light' | 'medium' | 'heavy'): boolean
  VibrateLong(): boolean
  GetNativeExitMenuRect(): NativeExitMenuRect | undefined
  LogEvent(name: string, callback: (code: number, message: string) => void): boolean
  LogEvent(
    name: string,
    properties?: Record<string, string | number | boolean>,
    callback?: (code: number, message: string) => void,
  ): boolean
  LeaderboardCollection: LeaderboardCollectionEnum
  OpenLeaderboard(
    leaderboardId: string,
    collection?: LeaderboardCollectionName,
    callback?: LeaderboardCallbacks,
  ): boolean
  SubmitLeaderboardScores(
    scores: ReadonlyArray<LeaderboardScoreInput>,
    callback?: LeaderboardCallbacks,
  ): boolean
  LoadLeaderboardScores(
    leaderboardId: string,
    continuationToken?: string,
    maxSize?: number,
    collection?: LeaderboardCollectionName,
    periodToken?: string,
    callback?: LeaderboardCallbacks,
  ): boolean
  LoadCurrentPlayerLeaderboardScore(
    leaderboardId: string,
    collection?: LeaderboardCollectionName,
    periodToken?: string,
    callback?: LeaderboardCallbacks,
  ): boolean
  LoadPlayerCenteredLeaderboardScores(
    leaderboardId: string,
    collection?: LeaderboardCollectionName,
    maxCount?: number,
    callback?: LeaderboardCallbacks,
  ): boolean
}
export interface RewardVideoAdResult {
  success: boolean
  code: number
  msg: string
  extra: string
}
export interface NativeExitMenuRect {
  left: number
  top: number
  right: number
  bottom: number
}
export declare const sdk: SDK & { IsAvailable(): boolean }
export interface AimOffset extends Omit<
  Component,
  | 'numBones'
  | 'targetPitch'
  | 'targetYaw'
  | 'maxPitch'
  | 'maxYaw'
  | 'smoothSpeed'
  | 'yawCompensation'
  | 'stabilize'
  | 'stabilizeParentCount'
  | 'enabled'
  | 'AddBone'
  | 'AddBone'
  | 'RemoveBone'
  | 'ClearBones'
  | 'GetNumBones'
  | 'SetTargetPitch'
  | 'SetTargetYaw'
  | 'SetTargetAngles'
  | 'GetTargetPitch'
  | 'GetTargetYaw'
  | 'SetMaxPitch'
  | 'SetMaxYaw'
  | 'GetMaxPitch'
  | 'GetMaxYaw'
  | 'SetSmoothSpeed'
  | 'GetSmoothSpeed'
  | 'SetYawCompensation'
  | 'GetYawCompensation'
  | 'SetStabilize'
  | 'IsStabilize'
  | 'SetStabilizeParentCount'
  | 'GetStabilizeParentCount'
  | 'SetEnabled'
  | 'IsEnabled'
  | 'DebugPrintBones'
> {
  numBones: number
  targetPitch: number
  targetYaw: number
  maxPitch: number
  maxYaw: number
  smoothSpeed: number
  yawCompensation: number
  stabilize: boolean
  stabilizeParentCount: number
  enabled: boolean
  AddBone(boneName: string, pitchWeight: number, yawWeight: number): undefined
  AddBone(boneName: string, weight: number): undefined
  RemoveBone(boneName: string): undefined
  ClearBones(): undefined
  GetNumBones(): number
  SetTargetPitch(pitch: number): undefined
  SetTargetYaw(yaw: number): undefined
  SetTargetAngles(pitch: number, yaw: number): undefined
  GetTargetPitch(): number
  GetTargetYaw(): number
  SetMaxPitch(maxPitch: number): undefined
  SetMaxYaw(maxYaw: number): undefined
  GetMaxPitch(): number
  GetMaxYaw(): number
  SetSmoothSpeed(speed: number): undefined
  GetSmoothSpeed(): number
  SetYawCompensation(compensation: number): undefined
  GetYawCompensation(): number
  SetStabilize(stabilize: boolean): undefined
  IsStabilize(): boolean
  SetStabilizeParentCount(count: number): undefined
  GetStabilizeParentCount(): number
  SetEnabled(enabled: boolean): undefined
  IsEnabled(): boolean
  DebugPrintBones(): undefined
}
export declare const AimOffset: {}
export interface Animatable extends Omit<
  Serializable,
  | 'animationEnabled'
  | 'objectAnimation'
  | 'SetAnimationEnabled'
  | 'SetAnimationTime'
  | 'SetObjectAnimation'
  | 'SetAttributeAnimation'
  | 'SetAttributeAnimationWrapMode'
  | 'SetAttributeAnimationSpeed'
  | 'SetAttributeAnimationTime'
  | 'RemoveObjectAnimation'
  | 'RemoveAttributeAnimation'
  | 'GetAnimationEnabled'
  | 'GetObjectAnimation'
  | 'GetAttributeAnimation'
  | 'GetAttributeAnimationWrapMode'
  | 'GetAttributeAnimationSpeed'
  | 'GetAttributeAnimationTime'
> {
  animationEnabled: boolean
  objectAnimation: ObjectAnimation
  SetAnimationEnabled(enable: boolean): undefined
  SetAnimationTime(time: number): undefined
  SetObjectAnimation(objectAnimation: ObjectAnimation): undefined
  SetAttributeAnimation(
    name: string,
    attributeAnimation: ValueAnimation,
    wrapMode?: WrapMode,
    speed?: number,
  ): undefined
  SetAttributeAnimationWrapMode(name: string, wrapMode: WrapMode): undefined
  SetAttributeAnimationSpeed(name: string, speed: number): undefined
  SetAttributeAnimationTime(name: string, time: number): undefined
  RemoveObjectAnimation(): undefined
  RemoveAttributeAnimation(name: string): undefined
  GetAnimationEnabled(): boolean
  GetObjectAnimation(): ObjectAnimation
  GetAttributeAnimation(name: string): ValueAnimation
  GetAttributeAnimationWrapMode(name: string): WrapMode
  GetAttributeAnimationSpeed(name: string): number
  GetAttributeAnimationTime(name: string): number
}
export declare const Animatable: {}
export interface AnimatedModel extends Omit<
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
export declare const AnimatedModel: {}
export type LoopMode2D = number
export declare const LM_DEFAULT: LoopMode2D
export declare const LM_FORCE_LOOPED: LoopMode2D
export declare const LM_FORCE_CLAMPED: LoopMode2D
export interface AnimatedSprite2D extends Omit<
  StaticSprite2D,
  | 'speed'
  | 'entity'
  | 'animation'
  | 'animationSet'
  | 'loopMode'
  | 'SetAnimationSet'
  | 'SetEntity'
  | 'SetAnimation'
  | 'SetLoopMode'
  | 'SetSpeed'
  | 'GetAnimationSet'
  | 'GetEntity'
  | 'GetAnimation'
  | 'GetLoopMode'
  | 'GetSpeed'
> {
  speed: number
  entity: string
  animation: string
  animationSet: AnimationSet2D
  loopMode: LoopMode2D
  SetAnimationSet(animationSet: AnimationSet2D): undefined
  SetEntity(entity: string): undefined
  SetAnimation(name: string, loopMode?: LoopMode2D): undefined
  SetLoopMode(loopMode: LoopMode2D): undefined
  SetSpeed(speed: number): undefined
  GetAnimationSet(): AnimationSet2D
  GetEntity(): string
  GetAnimation(): string
  GetLoopMode(): LoopMode2D
  GetSpeed(): number
}
export declare const AnimatedSprite2D: {}
export interface AnimationKeyFrame {
  time: number
  position: Vector3
  rotation: Quaternion
  scale: Vector3
}
export declare const AnimationKeyFrame: {}
export interface AnimationTrack {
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
export declare const AnimationTrack: {}
export interface AnimationTriggerPoint {
  time: number
  data: Variant
}
export declare const AnimationTriggerPoint: {
  (): AnimationTriggerPoint
  'new'(): AnimationTriggerPoint
}
export interface Animation extends Omit<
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
export declare const Animation: { (): Animation; 'new'(): Animation }
export declare const CHANNEL_POSITION: number
export declare const CHANNEL_ROTATION: number
export declare const CHANNEL_SCALE: number
export interface AnimationControl {
  name: string
  hash: StringHash | string
  speed: number
  targetWeight: number
  fadeTime: number
  autoFadeTime: number
  removeOnCompletion: boolean
}
export declare const AnimationControl: { (): AnimationControl; 'new'(): AnimationControl }
export interface AnimationController extends Omit<
  Component,
  | 'Play'
  | 'PlayExclusive'
  | 'Stop'
  | 'StopLayer'
  | 'StopAll'
  | 'Fade'
  | 'FadeOthers'
  | 'SetLayer'
  | 'SetStartBone'
  | 'SetTime'
  | 'SetWeight'
  | 'SetLooped'
  | 'SetBlendMode'
  | 'SetSpeed'
  | 'SetAutoFade'
  | 'SetRemoveOnCompletion'
  | 'IsPlaying'
  | 'IsPlaying'
  | 'IsFadingIn'
  | 'IsFadingOut'
  | 'IsAtEnd'
  | 'GetLayer'
  | 'GetStartBone'
  | 'GetStartBoneName'
  | 'GetTime'
  | 'GetWeight'
  | 'IsLooped'
  | 'GetBlendMode'
  | 'GetLength'
  | 'GetSpeed'
  | 'GetFadeTarget'
  | 'GetFadeTime'
  | 'GetAutoFade'
  | 'GetRemoveOnCompletion'
  | 'GetAnimationState'
  | 'GetAnimationState'
  | 'GetAnimation'
  | 'GetNumAnimations'
> {
  Play(name: string, layer: number, looped: boolean, fadeInTime?: number): boolean
  PlayExclusive(name: string, layer: number, looped: boolean, fadeTime?: number): boolean
  Stop(name: string, fadeOutTime?: number): boolean
  StopLayer(layer: number, fadeOutTime?: number): undefined
  StopAll(fadeTime?: number): undefined
  Fade(name: string, targetWeight: number, fadeTime: number): boolean
  FadeOthers(name: string, targetWeight: number, fadeTime: number): boolean
  SetLayer(name: string, layer: number): boolean
  SetStartBone(name: string, startBoneName: string): boolean
  SetTime(name: string, time: number): boolean
  SetWeight(name: string, weight: number): boolean
  SetLooped(name: string, enable: boolean): boolean
  SetBlendMode(name: string, mode: AnimationBlendMode): boolean
  SetSpeed(name: string, speed: number): boolean
  SetAutoFade(name: string, fadeOutTime: number): boolean
  SetRemoveOnCompletion(name: string, removeOnCompletion: boolean): boolean
  IsPlaying(name: string): boolean
  IsPlaying(layer: number): boolean
  IsFadingIn(name: string): boolean
  IsFadingOut(name: string): boolean
  IsAtEnd(name: string): boolean
  GetLayer(name: string): number
  GetStartBone(name: string): Bone
  GetStartBoneName(name: string): string
  GetTime(name: string): number
  GetWeight(name: string): number
  IsLooped(name: string): boolean
  GetBlendMode(name: string): AnimationBlendMode
  GetLength(name: string): number
  GetSpeed(name: string): number
  GetFadeTarget(name: string): number
  GetFadeTime(name: string): number
  GetAutoFade(name: string): number
  GetRemoveOnCompletion(name: string): boolean
  GetAnimationState(name: string): AnimationState
  GetAnimationState(nameHash: StringHash | string): AnimationState
  GetAnimation(index: number): AnimationControl
  GetNumAnimations(): number
}
export declare const AnimationController: {}
export interface AnimationSet2D extends Omit<
  Resource,
  'numAnimations' | 'GetNumAnimations' | 'GetAnimation'
> {
  numAnimations: number
  GetNumAnimations(): number
  GetAnimation(index: number): string
}
export declare const AnimationSet2D: {}
export type AnimationBlendMode = number
export declare const ABM_LERP: AnimationBlendMode
export declare const ABM_ADDITIVE: AnimationBlendMode
export interface AnimationState {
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
export declare const AnimationState: {
  (model: AnimatedModel, animation: Animation): AnimationState
  (node: Node, animation: Animation): AnimationState
  (): AnimationState
  'new'(model: AnimatedModel, animation: Animation): AnimationState
  'new'(model: AnimatedModel, animation: Animation): AnimationState
  'new'(node: Node, animation: Animation): AnimationState
  'new'(node: Node, animation: Animation): AnimationState
  'new'(): AnimationState
}
export type RootMotionChannel = number
export declare const ROOT_MOTION_POSITION_X: RootMotionChannel
export declare const ROOT_MOTION_POSITION_Y: RootMotionChannel
export declare const ROOT_MOTION_POSITION_Z: RootMotionChannel
export declare const ROOT_MOTION_ROTATION: RootMotionChannel
export declare const ROOT_MOTION_DEFAULT_CHANNELS: RootMotionChannel
export declare const ROOT_MOTION_ALL_CHANNELS: RootMotionChannel
export interface RootMotionDelta {
  translation: Vector3
  rotation: Quaternion
  positionWeights: Vector3
  rotationWeight: number
  channels: number
  duration: number
  sequence: number
  IsIdentity(): boolean
}
export declare const RootMotionDelta: {}
export interface AnimationStateMachine extends Omit<
  Component,
  | 'name'
  | 'numLayers'
  | 'parameterContext'
  | 'rootMotionDelta'
  | 'LoadFromJSON'
  | 'LoadFromJSONFile'
  | 'SetName'
  | 'GetName'
  | 'SetDefaultState'
  | 'SetDefaultBlendTime'
  | 'Start'
  | 'GetNumLayers'
  | 'SetLayerWeight'
  | 'GetLayerWeight'
  | 'AddStateFromPath'
  | 'AddTransition'
  | 'AddTransitionSimple'
  | 'DefineFloat'
  | 'DefineInt'
  | 'DefineBool'
  | 'DefineTrigger'
  | 'GetParameterContext'
  | 'SetParameterContext'
  | 'SetFloat'
  | 'SetInt'
  | 'SetBool'
  | 'SetTrigger'
  | 'GetFloat'
  | 'GetInt'
  | 'GetBool'
  | 'GetCurrentState'
  | 'GetPreviousState'
  | 'IsInState'
  | 'GetStateTime'
  | 'GetNormalizedTime'
  | 'IsAnimationFinished'
  | 'ForceState'
  | 'IsTransitioning'
  | 'Update'
  | 'HasRootMotionDelta'
  | 'PeekRootMotionDelta'
  | 'ConsumeRootMotionDelta'
  | 'ClearRootMotionDeltas'
  | 'DebugPrintParameters'
  | 'DebugPrintState'
  | 'DebugPrintTransitions'
  | 'DebugPrintLayers'
  | 'DebugEvaluateCondition'
  | 'DebugPrintSkeleton'
  | 'DebugPrintBlendSpaceTracks'
> {
  name: string
  numLayers: number
  parameterContext: ParameterContext
  rootMotionDelta: boolean
  LoadFromJSON(json: JSONValue): boolean
  LoadFromJSONFile(file: JSONFile): boolean
  SetName(name: string): undefined
  GetName(): string
  SetDefaultState(stateName: string): undefined
  SetDefaultBlendTime(time: number): undefined
  Start(): undefined
  GetNumLayers(): number
  SetLayerWeight(layerIndex: number, weight: number): undefined
  GetLayerWeight(layerIndex: number): number
  AddStateFromPath(
    stateName: string,
    animationPath: string,
    loop?: boolean,
    speed?: number,
  ): undefined
  AddTransition(
    fromState: string,
    toState: string,
    condition: string,
    priority?: number,
    blendTime?: number,
  ): undefined
  AddTransitionSimple(fromState: string, toState: string, condition: string): undefined
  DefineFloat(name: string, defaultValue?: number, min?: number, max?: number): undefined
  DefineInt(name: string, defaultValue?: number, min?: number, max?: number): undefined
  DefineBool(name: string, defaultValue?: boolean): undefined
  DefineTrigger(name: string): undefined
  GetParameterContext(): ParameterContext
  SetParameterContext(context: ParameterContext): undefined
  SetFloat(name: string, value: number): undefined
  SetInt(name: string, value: number): undefined
  SetBool(name: string, value: boolean): undefined
  SetTrigger(name: string): undefined
  GetFloat(name: string): number
  GetInt(name: string): number
  GetBool(name: string): boolean
  GetCurrentState(layerIndex?: number): string
  GetPreviousState(layerIndex?: number): string
  IsInState(stateName: string, layerIndex?: number): boolean
  GetStateTime(layerIndex?: number): number
  GetNormalizedTime(layerIndex?: number): number
  IsAnimationFinished(layerIndex?: number): boolean
  ForceState(stateName: string, layerIndex?: number): undefined
  IsTransitioning(layerIndex?: number): boolean
  Update(timeStep: number): undefined
  HasRootMotionDelta(): boolean
  PeekRootMotionDelta(duration: number): RootMotionDelta
  ConsumeRootMotionDelta(duration: number): RootMotionDelta
  ClearRootMotionDeltas(): undefined
  DebugPrintParameters(): undefined
  DebugPrintState(): undefined
  DebugPrintTransitions(): undefined
  DebugPrintLayers(): undefined
  DebugEvaluateCondition(condition: string): undefined
  DebugPrintSkeleton(): undefined
  DebugPrintBlendSpaceTracks(): undefined
}
export declare const AnimationStateMachine: {}
export interface AttributeInfo {
  type: VariantType
  name: string
  mode: number
}
export declare const AttributeInfo: {}
export declare const AM_EDIT: number
export declare const AM_FILE: number
export declare const AM_NET: number
export declare const AM_DEFAULT: number
export declare const AM_LATESTDATA: number
export declare const AM_NOEDIT: number
export declare const AM_NODEID: number
export declare const AM_COMPONENTID: number
export declare const AM_NODEIDVECTOR: number
export declare const AM_FILEREADONLY: number
export interface Audio extends Omit<
  Object,
  | 'sampleSize'
  | 'mixRate'
  | 'interpolation'
  | 'stereo'
  | 'playing'
  | 'initialized'
  | 'listener'
  | 'SetMode'
  | 'Play'
  | 'Stop'
  | 'SetMasterGain'
  | 'PauseSoundType'
  | 'ResumeSoundType'
  | 'ResumeAll'
  | 'SetListener'
  | 'StopSound'
  | 'SetBusOutput'
  | 'GetBusOutput'
  | 'AddBusEffect'
  | 'RemoveBusEffect'
  | 'ClearBusEffects'
  | 'GetNumBusEffects'
  | 'GetBusEffect'
  | 'SetBusSend'
  | 'GetBusSend'
  | 'GetSampleSize'
  | 'GetMixRate'
  | 'GetInterpolation'
  | 'IsStereo'
  | 'IsPlaying'
  | 'IsInitialized'
  | 'HasMasterGain'
  | 'GetMasterGain'
  | 'IsSoundTypePaused'
  | 'GetListener'
  | 'GetSoundSources'
> {
  sampleSize: number
  mixRate: number
  interpolation: boolean
  stereo: boolean
  playing: boolean
  initialized: boolean
  listener: SoundListener
  SetMode(
    bufferLengthMSec: number,
    mixRate: number,
    stereo: boolean,
    interpolation?: boolean,
  ): boolean
  Play(): boolean
  Stop(): undefined
  SetMasterGain(type: string, gain: number): undefined
  PauseSoundType(type: string): undefined
  ResumeSoundType(type: string): undefined
  ResumeAll(): undefined
  SetListener(listener: SoundListener): undefined
  StopSound(sound: Sound): undefined
  SetBusOutput(bus: string, target: string): boolean
  GetBusOutput(bus: string): string
  AddBusEffect(bus: string, effect: AudioEffect): boolean
  RemoveBusEffect(bus: string, effect: AudioEffect): boolean
  ClearBusEffects(bus: string): undefined
  GetNumBusEffects(bus: string): number
  GetBusEffect(bus: string, index: number): AudioEffect | undefined
  SetBusSend(bus: string, target: string, gain: number): boolean
  GetBusSend(bus: string, target: string): number
  GetSampleSize(): number
  GetMixRate(): number
  GetInterpolation(): boolean
  IsStereo(): boolean
  IsPlaying(): boolean
  IsInitialized(): boolean
  HasMasterGain(type: string): boolean
  GetMasterGain(type: string): number
  IsSoundTypePaused(type: string): boolean
  GetListener(): SoundListener
  GetSoundSources(): ReadonlyArray<SoundSource>
}
export declare const Audio: {}
export declare function GetAudio(): Audio
export declare const SOUND_MASTER: string
export declare const SOUND_EFFECT: string
export declare const SOUND_AMBIENT: string
export declare const SOUND_VOICE: string
export declare const SOUND_MUSIC: string
export declare const audio: Audio
export type BiquadType = number
export declare const BIQUAD_LOWPASS: BiquadType
export declare const BIQUAD_HIGHPASS: BiquadType
export declare const BIQUAD_BANDPASS: BiquadType
export type OscillatorWave = number
export declare const WAVE_SINE: OscillatorWave
export declare const WAVE_SAW: OscillatorWave
export declare const WAVE_SQUARE: OscillatorWave
export declare const WAVE_TRIANGLE: OscillatorWave
export interface AudioBuffer extends Omit<
  RefCounted,
  | 'sampleRate'
  | 'frames'
  | 'duration'
  | 'released'
  | 'FromSound'
  | 'GetSampleRate'
  | 'GetFrames'
  | 'GetDuration'
  | 'IsReleased'
  | 'GetPeak'
  | 'Clone'
  | 'Resize'
  | 'GetSample'
  | 'SetSample'
  | 'Release'
  | 'Fill'
  | 'Time'
  | 'Position'
  | 'Add'
  | 'Multiply'
  | 'Mix'
  | 'Sin'
  | 'Exp'
  | 'Pow'
  | 'Abs'
  | 'Tanh'
  | 'Fract'
  | 'Clamp'
  | 'AddSin'
  | 'AddNoise'
  | 'AddSteps'
  | 'AddOscillator'
  | 'AddModes'
  | 'AddGrains'
  | 'Biquad'
  | 'OnePole'
  | 'Decay'
  | 'Fade'
  | 'SoftClip'
  | 'Normalize'
  | 'LoopCrossfade'
  | 'ToSound'
> {
  sampleRate: number
  frames: number
  duration: number
  released: boolean
  FromSound(sound: Sound, channel?: number): AudioBuffer
  GetSampleRate(): number
  GetFrames(): number
  GetDuration(): number
  IsReleased(): boolean
  GetPeak(): number
  Clone(): AudioBuffer
  Resize(frames: number): AudioBuffer
  GetSample(frame: number): number
  SetSample(frame: number, value: number): undefined
  Release(): undefined
  Fill(value: number): AudioBuffer
  Time(): AudioBuffer
  Position(): AudioBuffer
  Add(value: number | AudioBuffer): AudioBuffer
  Multiply(value: number | AudioBuffer): AudioBuffer
  Mix(source: AudioBuffer, atSeconds?: number, gain?: number, wrap?: boolean): AudioBuffer
  Sin(): AudioBuffer
  Exp(): AudioBuffer
  Pow(exponent: number): AudioBuffer
  Abs(): AudioBuffer
  Tanh(): AudioBuffer
  Fract(): AudioBuffer
  Clamp(min: number, max: number): AudioBuffer
  AddSin(
    gain: number | AudioBuffer | undefined,
    phase: AudioBuffer,
    multiplier?: number,
    offset?: number,
  ): AudioBuffer
  AddNoise(gain: number | AudioBuffer | undefined, random: RandomGenerator): AudioBuffer
  AddSteps(random: RandomGenerator, interval: number, min: number, max: number): AudioBuffer
  AddOscillator(
    frequency: number | AudioBuffer,
    gain: number | AudioBuffer | undefined,
    wave: OscillatorWave,
    phase?: number,
  ): AudioBuffer
  AddModes(
    modes: ReadonlyArray<ReadonlyArray<number>>,
    random?: RandomGenerator,
    attack?: number,
  ): AudioBuffer
  AddGrains(
    options:
      | {
          from?: number
          to?: number
          fall?: number
          minLength?: number
          maxLength?: number
          minGain?: number
          maxGain?: number
          gainCurve?: number
          gainDecay?: number
          decay?: number
          wrap?: boolean
        }
      | undefined,
    random: RandomGenerator,
    count: number,
  ): AudioBuffer
  Biquad(
    frequency: number | AudioBuffer,
    q: number | AudioBuffer | undefined,
    options: { interval?: number; passes?: number } | undefined,
    type: BiquadType,
  ): AudioBuffer
  OnePole(
    frequency: number | AudioBuffer,
    options?: { interval?: number; initial?: number },
  ): AudioBuffer
  Decay(tau: number, attack?: number): AudioBuffer
  Fade(inSeconds: number, outSeconds: number): AudioBuffer
  SoftClip(drive: number): AudioBuffer
  Normalize(peak?: number): AudioBuffer
  LoopCrossfade(seconds: number, equalPower?: boolean): AudioBuffer
  ToSound(right?: AudioBuffer, looped?: boolean): Sound
}
export declare const AudioBuffer: {
  (sampleRate: number, seconds: number): AudioBuffer
  (): AudioBuffer
  'new'(sampleRate: number, seconds: number): AudioBuffer
  'new'(sampleRate: number, seconds: number): AudioBuffer
  'new'(): AudioBuffer
}
export interface AudioEffect extends Omit<
  RefCounted,
  'enabled' | 'attached' | 'SetEnabled' | 'IsEnabled' | 'IsAttached'
> {
  enabled: boolean
  attached: boolean
  SetEnabled(enable: boolean): undefined
  IsEnabled(): boolean
  IsAttached(): boolean
}
export declare const AudioEffect: {}
export interface AudioGainEffect extends Omit<AudioEffect, 'gain' | 'SetGain' | 'GetGain'> {
  gain: number
  SetGain(gain: number): undefined
  GetGain(): number
}
export declare const AudioGainEffect: {
  (gain?: number): AudioGainEffect
  (): AudioGainEffect
  'new'(gain?: number): AudioGainEffect
  'new'(gain?: number): AudioGainEffect
  'new'(): AudioGainEffect
}
export interface AudioBiquadEffect extends Omit<
  AudioEffect,
  | 'type'
  | 'frequency'
  | 'q'
  | 'SetType'
  | 'GetType'
  | 'SetFrequency'
  | 'GetFrequency'
  | 'SetQ'
  | 'GetQ'
> {
  type: BiquadType
  frequency: number
  q: number
  SetType(type: BiquadType): undefined
  GetType(): BiquadType
  SetFrequency(frequency: number): undefined
  GetFrequency(): number
  SetQ(q: number): undefined
  GetQ(): number
}
export declare const AudioBiquadEffect: { (): AudioBiquadEffect; 'new'(): AudioBiquadEffect }
export interface AudioCompressorEffect extends Omit<
  AudioEffect,
  | 'threshold'
  | 'knee'
  | 'ratio'
  | 'attack'
  | 'release'
  | 'SetThreshold'
  | 'GetThreshold'
  | 'SetKnee'
  | 'GetKnee'
  | 'SetRatio'
  | 'GetRatio'
  | 'SetAttack'
  | 'GetAttack'
  | 'SetRelease'
  | 'GetRelease'
> {
  threshold: number
  knee: number
  ratio: number
  attack: number
  release: number
  SetThreshold(db: number): undefined
  GetThreshold(): number
  SetKnee(db: number): undefined
  GetKnee(): number
  SetRatio(ratio: number): undefined
  GetRatio(): number
  SetAttack(seconds: number): undefined
  GetAttack(): number
  SetRelease(seconds: number): undefined
  GetRelease(): number
}
export declare const AudioCompressorEffect: {
  (): AudioCompressorEffect
  'new'(): AudioCompressorEffect
}
export interface AudioSoftClipEffect extends Omit<
  AudioEffect,
  'threshold' | 'SetThreshold' | 'GetThreshold'
> {
  threshold: number
  SetThreshold(threshold: number): undefined
  GetThreshold(): number
}
export declare const AudioSoftClipEffect: {
  (threshold?: number): AudioSoftClipEffect
  (): AudioSoftClipEffect
  'new'(threshold?: number): AudioSoftClipEffect
  'new'(threshold?: number): AudioSoftClipEffect
  'new'(): AudioSoftClipEffect
}
export interface AudioReverbEffect extends Omit<
  AudioEffect,
  | 'preDelay'
  | 'decayTime'
  | 'damping'
  | 'roomSize'
  | 'width'
  | 'lateGain'
  | 'SetPreDelay'
  | 'GetPreDelay'
  | 'SetDecayTime'
  | 'GetDecayTime'
  | 'SetDamping'
  | 'GetDamping'
  | 'SetRoomSize'
  | 'GetRoomSize'
  | 'SetWidth'
  | 'GetWidth'
  | 'SetLateGain'
  | 'GetLateGain'
  | 'SetReflections'
  | 'GetReflections'
  | 'ClearReflections'
> {
  preDelay: number
  decayTime: number
  damping: number
  roomSize: number
  width: number
  lateGain: number
  SetPreDelay(seconds: number): undefined
  GetPreDelay(): number
  SetDecayTime(seconds: number): undefined
  GetDecayTime(): number
  SetDamping(damping: number): undefined
  GetDamping(): number
  SetRoomSize(size: number): undefined
  GetRoomSize(): number
  SetWidth(width: number): undefined
  GetWidth(): number
  SetLateGain(gain: number): undefined
  GetLateGain(): number
  SetReflections(reflections: ReadonlyArray<ReadonlyArray<number>>): undefined
  GetReflections(): ReadonlyArray<ReadonlyArray<number>>
  ClearReflections(): undefined
}
export declare const AudioReverbEffect: { (): AudioReverbEffect; 'new'(): AudioReverbEffect }
export interface Billboard {
  position: Vector3
  size: Vector2
  uv: Rect
  color: Color
  rotation: number
  anchor: Vector2
  enabled: boolean
}
export declare const Billboard: {}
export interface BillboardSet extends Omit<
  Drawable,
  | 'material'
  | 'numBillboards'
  | 'relative'
  | 'scaled'
  | 'sorted'
  | 'fixedScreenSize'
  | 'faceCameraMode'
  | 'minAngle'
  | 'animationLodBias'
  | 'SetMaterial'
  | 'SetNumBillboards'
  | 'SetRelative'
  | 'SetScaled'
  | 'SetSorted'
  | 'SetFixedScreenSize'
  | 'SetFaceCameraMode'
  | 'SetMinAngle'
  | 'SetAnimationLodBias'
  | 'Commit'
  | 'GetMaterial'
  | 'GetNumBillboards'
  | 'GetBillboard'
  | 'IsRelative'
  | 'IsScaled'
  | 'IsSorted'
  | 'IsFixedScreenSize'
  | 'GetFaceCameraMode'
  | 'GetMinAngle'
  | 'GetAnimationLodBias'
> {
  material: Material
  numBillboards: number
  relative: boolean
  scaled: boolean
  sorted: boolean
  fixedScreenSize: boolean
  faceCameraMode: FaceCameraMode
  minAngle: number
  animationLodBias: number
  SetMaterial(material: Material): undefined
  SetNumBillboards(num: number): undefined
  SetRelative(enable: boolean): undefined
  SetScaled(enable: boolean): undefined
  SetSorted(enable: boolean): undefined
  SetFixedScreenSize(enable: boolean): undefined
  SetFaceCameraMode(mode: FaceCameraMode): undefined
  SetMinAngle(angle: number): undefined
  SetAnimationLodBias(bias: number): undefined
  Commit(): undefined
  GetMaterial(): Material
  GetNumBillboards(): number
  GetBillboard(index: number): Billboard
  IsRelative(): boolean
  IsScaled(): boolean
  IsSorted(): boolean
  IsFixedScreenSize(): boolean
  GetFaceCameraMode(): FaceCameraMode
  GetMinAngle(): number
  GetAnimationLodBias(): number
}
export declare const BillboardSet: {}
export interface AnimationBlendWeight {
  animationPath: string
  weight: number
  speed: number
}
export declare const AnimationBlendWeight: {
  (path: string, w: number, s?: number): AnimationBlendWeight
  (): AnimationBlendWeight
  'new'(path: string, w: number, s?: number): AnimationBlendWeight
  'new'(path: string, w: number, s?: number): AnimationBlendWeight
  'new'(): AnimationBlendWeight
}
export interface BlendSpaceBase extends Omit<
  Object,
  'blendSpaceName' | 'GetBlendSpaceName' | 'GetBlendSpaceType'
> {
  blendSpaceName: string
  GetBlendSpaceName(): string
  GetBlendSpaceType(): string
}
export declare const BlendSpaceBase: {}
export interface BlendSpaceResource extends Omit<Resource, 'GetBlendSpace'> {
  GetBlendSpace(): BlendSpaceBase
}
export declare const BlendSpaceResource: {}
export interface BlendSpace1D extends Omit<
  BlendSpaceBase,
  'parameterName' | 'GetParameterName' | 'AddPoint' | 'ClearPoints'
> {
  parameterName: string
  GetParameterName(): string
  AddPoint(value: number, animation: string, speed?: number): undefined
  ClearPoints(): undefined
}
export declare const BlendSpace1D: {}
export interface BlendSpace2D extends Omit<
  BlendSpaceBase,
  | 'parameterNameX'
  | 'parameterNameY'
  | 'GetParameterNameX'
  | 'GetParameterNameY'
  | 'AddPoint'
  | 'ClearPoints'
  | 'BuildTriangulation'
> {
  parameterNameX: string
  parameterNameY: string
  GetParameterNameX(): string
  GetParameterNameY(): string
  AddPoint(x: number, y: number, animation: string, speed?: number): undefined
  ClearPoints(): undefined
  BuildTriangulation(): undefined
}
export declare const BlendSpace2D: {}
export interface BorderImage extends Omit<
  UIElement,
  | 'texture'
  | 'imageRect'
  | 'border'
  | 'imageBorder'
  | 'hoverOffset'
  | 'blendMode'
  | 'tiled'
  | 'SetTexture'
  | 'SetImageRect'
  | 'SetFullImageRect'
  | 'SetBorder'
  | 'SetImageBorder'
  | 'SetHoverOffset'
  | 'SetHoverOffset'
  | 'SetBlendMode'
  | 'SetTiled'
  | 'GetTexture'
  | 'GetImageRect'
  | 'GetBorder'
  | 'GetImageBorder'
  | 'GetHoverOffset'
  | 'GetBlendMode'
  | 'IsTiled'
> {
  texture: Texture
  imageRect: IntRect
  border: IntRect
  imageBorder: IntRect
  hoverOffset: IntVector2
  blendMode: BlendMode
  tiled: boolean
  SetTexture(texture: Texture): undefined
  SetImageRect(rect: IntRect): undefined
  SetFullImageRect(): undefined
  SetBorder(rect: IntRect): undefined
  SetImageBorder(rect: IntRect): undefined
  SetHoverOffset(offset: IntVector2): undefined
  SetHoverOffset(x: number, y: number): undefined
  SetBlendMode(mode: BlendMode): undefined
  SetTiled(enable: boolean): undefined
  GetTexture(): Texture
  GetImageRect(): IntRect
  GetBorder(): IntRect
  GetImageBorder(): IntRect
  GetHoverOffset(): IntVector2
  GetBlendMode(): BlendMode
  IsTiled(): boolean
}
export declare const BorderImage: { (): BorderImage; 'new'(): BorderImage }
export interface BoundingBox {
  // @operator eq(BoundingBox): boolean
  min: Vector3
  max: Vector3
  center: Vector3
  size: Vector3
  halfSize: Vector3
  Define(box: BoundingBox): undefined
  Define(rect: Rect): undefined
  Define(min: Vector3, max: Vector3): undefined
  Define(min: number, max: number): undefined
  Define(point: Vector3): undefined
  Define(frustum: Frustum): undefined
  Define(poly: Polyhedron): undefined
  Define(sphere: Sphere): undefined
  Merge(point: Vector3): undefined
  Merge(box: BoundingBox): undefined
  Merge(frustum: Frustum): undefined
  Merge(poly: Polyhedron): undefined
  Merge(sphere: Sphere): undefined
  Clip(box: BoundingBox): undefined
  Transform(transform: Matrix3): undefined
  Transform(transform: Matrix3x4): undefined
  Clear(): undefined
  Defined(): boolean
  Center(): Vector3
  Size(): Vector3
  HalfSize(): Vector3
  Transformed(transform: Matrix3): BoundingBox
  Transformed(transform: Matrix3x4): BoundingBox
  Projected(projection: Matrix4): Rect
  DistanceToPoint(point: Vector3): number
  IsInside(point: Vector3): Intersection
  IsInside(box: BoundingBox): Intersection
  IsInside(sphere: Sphere): Intersection
  IsInsideFast(box: BoundingBox): Intersection
  IsInsideFast(sphere: Sphere): Intersection
  ToString(): string
}
export declare const BoundingBox: {
  (box: BoundingBox): BoundingBox
  (rect: Rect): BoundingBox
  (min: Vector3, max: Vector3): BoundingBox
  (min: number, max: number): BoundingBox
  (frustum: Frustum): BoundingBox
  (poly: Polyhedron): BoundingBox
  (sphere: Sphere): BoundingBox
  (): BoundingBox
  'new'(box: BoundingBox): BoundingBox
  'new'(box: BoundingBox): BoundingBox
  'new'(rect: Rect): BoundingBox
  'new'(rect: Rect): BoundingBox
  'new'(min: Vector3, max: Vector3): BoundingBox
  'new'(min: Vector3, max: Vector3): BoundingBox
  'new'(min: number, max: number): BoundingBox
  'new'(min: number, max: number): BoundingBox
  'new'(frustum: Frustum): BoundingBox
  'new'(frustum: Frustum): BoundingBox
  'new'(poly: Polyhedron): BoundingBox
  'new'(poly: Polyhedron): BoundingBox
  'new'(sphere: Sphere): BoundingBox
  'new'(sphere: Sphere): BoundingBox
  'new'(): BoundingBox
}
export interface Button extends Omit<
  BorderImage,
  | 'pressedOffset'
  | 'disabledOffset'
  | 'pressedChildOffset'
  | 'repeatDelay'
  | 'repeatRate'
  | 'pressed'
  | 'text'
  | 'showText'
  | 'textElement'
  | 'SetPressedOffset'
  | 'SetPressedOffset'
  | 'SetDisabledOffset'
  | 'SetDisabledOffset'
  | 'SetPressedChildOffset'
  | 'SetPressedChildOffset'
  | 'SetRepeat'
  | 'SetRepeatDelay'
  | 'SetRepeatRate'
  | 'SetText'
  | 'GetText'
  | 'GetTextElement'
  | 'SetShowText'
  | 'GetShowText'
  | 'GetPressedOffset'
  | 'GetDisabledOffset'
  | 'GetPressedChildOffset'
  | 'GetRepeatDelay'
  | 'GetRepeatRate'
  | 'IsPressed'
> {
  pressedOffset: IntVector2
  disabledOffset: IntVector2
  pressedChildOffset: IntVector2
  repeatDelay: number
  repeatRate: number
  pressed: boolean
  text: string
  showText: boolean
  textElement: Text
  SetPressedOffset(offset: IntVector2): undefined
  SetPressedOffset(x: number, y: number): undefined
  SetDisabledOffset(offset: IntVector2): undefined
  SetDisabledOffset(x: number, y: number): undefined
  SetPressedChildOffset(offset: IntVector2): undefined
  SetPressedChildOffset(x: number, y: number): undefined
  SetRepeat(delay: number, rate: number): undefined
  SetRepeatDelay(delay: number): undefined
  SetRepeatRate(rate: number): undefined
  SetText(text: string): undefined
  GetText(): string
  GetTextElement(): Text
  SetShowText(enable: boolean): undefined
  GetShowText(): boolean
  GetPressedOffset(): IntVector2
  GetDisabledOffset(): IntVector2
  GetPressedChildOffset(): IntVector2
  GetRepeatDelay(): number
  GetRepeatRate(): number
  IsPressed(): boolean
}
export declare const Button: { (): Button; 'new'(): Button }
export interface CPUTexture extends Omit<
  Resource,
  | 'format'
  | 'width'
  | 'height'
  | 'numMips'
  | 'GetFormat'
  | 'GetWidth'
  | 'GetHeight'
  | 'GetNumMips'
  | 'SaveNPY'
> {
  format: number
  width: number
  height: number
  numMips: number
  GetFormat(): number
  GetWidth(): number
  GetHeight(): number
  GetNumMips(): number
  SaveNPY(filePath: string, level?: number): boolean
}
export declare const CPUTexture: {}
export interface Camera extends Omit<
  Component,
  | 'farClip'
  | 'nearClip'
  | 'fov'
  | 'orthoSize'
  | 'aspectRatio'
  | 'zoom'
  | 'lodBias'
  | 'viewMask'
  | 'viewOverrideFlags'
  | 'fillMode'
  | 'orthographic'
  | 'autoAspectRatio'
  | 'frustum'
  | 'projection'
  | 'gpuProjection'
  | 'view'
  | 'halfViewSize'
  | 'viewSpaceFrustum'
  | 'projectionOffset'
  | 'useReflection'
  | 'reflectionPlane'
  | 'useClipping'
  | 'clipPlane'
  | 'reverseZ'
  | 'projectionValid'
  | 'effectiveWorldTransform'
  | 'SetNearClip'
  | 'SetFarClip'
  | 'SetFov'
  | 'SetOrthoSize'
  | 'SetOrthoSize'
  | 'SetAspectRatio'
  | 'SetFillMode'
  | 'SetZoom'
  | 'SetLodBias'
  | 'SetViewMask'
  | 'SetViewOverrideFlags'
  | 'SetOrthographic'
  | 'SetAutoAspectRatio'
  | 'SetProjectionOffset'
  | 'SetUseReflection'
  | 'SetReflectionPlane'
  | 'SetUseClipping'
  | 'SetClipPlane'
  | 'SetProjection'
  | 'SetReverseZ'
  | 'GetFarClip'
  | 'GetNearClip'
  | 'GetFov'
  | 'GetOrthoSize'
  | 'GetAspectRatio'
  | 'GetZoom'
  | 'GetLodBias'
  | 'GetViewMask'
  | 'GetViewOverrideFlags'
  | 'GetFillMode'
  | 'IsOrthographic'
  | 'GetAutoAspectRatio'
  | 'GetFrustum'
  | 'GetProjection'
  | 'GetGPUProjection'
  | 'GetView'
  | 'GetFrustumSize'
  | 'GetHalfViewSize'
  | 'GetSplitFrustum'
  | 'GetViewSpaceFrustum'
  | 'GetViewSpaceSplitFrustum'
  | 'GetScreenRay'
  | 'WorldToScreenPoint'
  | 'ScreenToWorldPoint'
  | 'GetProjectionOffset'
  | 'GetUseReflection'
  | 'GetReflectionPlane'
  | 'GetUseClipping'
  | 'GetClipPlane'
  | 'GetReverseZ'
  | 'UseReverseZ'
  | 'GetFarthestDepthValue'
  | 'GetDistance'
  | 'GetDistanceSquared'
  | 'GetLodDistance'
  | 'IsProjectionValid'
  | 'GetEffectiveWorldTransform'
> {
  farClip: number
  nearClip: number
  fov: number
  orthoSize: number
  aspectRatio: number
  zoom: number
  lodBias: number
  viewMask: number
  viewOverrideFlags: ViewOverride
  fillMode: FillMode
  orthographic: boolean
  autoAspectRatio: boolean
  frustum: Frustum
  projection: Matrix4
  gpuProjection: Matrix4
  view: Matrix3x4
  halfViewSize: number
  viewSpaceFrustum: Frustum
  projectionOffset: Vector2
  useReflection: boolean
  reflectionPlane: Plane
  useClipping: boolean
  clipPlane: Plane
  reverseZ: boolean
  projectionValid: boolean
  effectiveWorldTransform: Matrix3x4
  SetNearClip(nearClip: number): undefined
  SetFarClip(farClip: number): undefined
  SetFov(fov: number): undefined
  SetOrthoSize(orthoSize: number): undefined
  SetOrthoSize(orthoSize: Vector2): undefined
  SetAspectRatio(aspectRatio: number): undefined
  SetFillMode(mode: FillMode): undefined
  SetZoom(zoom: number): undefined
  SetLodBias(bias: number): undefined
  SetViewMask(mask: number): undefined
  SetViewOverrideFlags(flags: ViewOverride): undefined
  SetOrthographic(enable: boolean): undefined
  SetAutoAspectRatio(enable: boolean): undefined
  SetProjectionOffset(offset: Vector2): undefined
  SetUseReflection(enable: boolean): undefined
  SetReflectionPlane(reflectionPlane: Plane): undefined
  SetUseClipping(enable: boolean): undefined
  SetClipPlane(clipPlane: Plane): undefined
  SetProjection(projection: Matrix4): undefined
  SetReverseZ(enable: boolean): undefined
  GetFarClip(): number
  GetNearClip(): number
  GetFov(): number
  GetOrthoSize(): number
  GetAspectRatio(): number
  GetZoom(): number
  GetLodBias(): number
  GetViewMask(): number
  GetViewOverrideFlags(): ViewOverride
  GetFillMode(): FillMode
  IsOrthographic(): boolean
  GetAutoAspectRatio(): boolean
  GetFrustum(): Frustum
  GetProjection(): Matrix4
  GetGPUProjection(): Matrix4
  GetView(): Matrix3x4
  GetFrustumSize(near: Vector3, far: Vector3): undefined
  GetHalfViewSize(): number
  GetSplitFrustum(nearClip: number, farClip: number): Frustum
  GetViewSpaceFrustum(): Frustum
  GetViewSpaceSplitFrustum(nearClip: number, farClip: number): Frustum
  GetScreenRay(x: number, y: number): Ray
  WorldToScreenPoint(worldPos: Vector3): Vector2
  ScreenToWorldPoint(screenPos: Vector3): Vector3
  GetProjectionOffset(): Vector2
  GetUseReflection(): boolean
  GetReflectionPlane(): Plane
  GetUseClipping(): boolean
  GetClipPlane(): Plane
  GetReverseZ(): boolean
  UseReverseZ(): boolean
  GetFarthestDepthValue(): number
  GetDistance(worldPos: Vector3): number
  GetDistanceSquared(worldPos: Vector3): number
  GetLodDistance(distance: number, scale: number, bias: number): number
  IsProjectionValid(): boolean
  GetEffectiveWorldTransform(): Matrix3x4
}
export declare const Camera: {}
export declare const VO_NONE: number
export declare const VO_MATERIAL_QUALITY: number
export declare const VO_DISABLE_SHADOWS: number
export declare const VO_DISABLE_OCCLUSION: number
export type CascadePoolMethod = number
export declare const CASCADE_POOL_NONE: CascadePoolMethod
export declare const CASCADE_POOL_AUTO_RELEASE: CascadePoolMethod
export declare const CASCADE_POOL_MANUAL_RELEASE: CascadePoolMethod
export interface CascadeParticle {}
export declare const CascadeParticle: {
  SpawnEmitterAtLocation(
    scene: Scene,
    template: CascadeParticleSystem,
    location: Vector3,
    rotation: Quaternion,
    scale: Vector3,
    autoDestroy?: boolean,
    poolMethod?: CascadePoolMethod,
    autoActivate?: boolean,
  ): CascadeParticleSystemInstance | undefined
  SpawnEmitterAttached(
    template: CascadeParticleSystem,
    parent: Node,
    location: Vector3,
    rotation: Quaternion,
    scale: Vector3,
    autoDestroy?: boolean,
    poolMethod?: CascadePoolMethod,
    autoActivate?: boolean,
  ): CascadeParticleSystemInstance | undefined
}
export interface CascadeParticleSystem extends Omit<Resource, 'GetNumEmitters'> {
  GetNumEmitters(): number
}
export declare const CascadeParticleSystem: {}
export type CascadeTrailWidthMode = number
export declare const CASCADE_TRAIL_WIDTH_FROM_CENTRE: CascadeTrailWidthMode
export declare const CASCADE_TRAIL_WIDTH_FROM_FIRST: CascadeTrailWidthMode
export declare const CASCADE_TRAIL_WIDTH_FROM_SECOND: CascadeTrailWidthMode
export interface CascadeParticleSystemInstance extends Omit<
  Component,
  | 'GetBeamEndPoint'
  | 'GetBeamSourcePoint'
  | 'GetBeamSourceTangent'
  | 'GetBeamSourceStrength'
  | 'GetBeamTargetPoint'
  | 'GetBeamTargetTangent'
  | 'GetBeamTargetStrength'
  | 'Activate'
  | 'Deactivate'
  | 'SetActive'
  | 'ToggleActive'
  | 'IsActive'
  | 'SetAutoDestroy'
  | 'GetAutoDestroy'
  | 'GetAutoActivate'
  | 'ReleaseToPool'
  | 'GetPoolMethod'
  | 'SetTemplate'
  | 'GetTemplate'
  | 'SetEmitterEnable'
  | 'GetNumActiveParticles'
  | 'SetAnimationLodBias'
  | 'GetAnimationLodBias'
  | 'SetFloatParameter'
  | 'SetIntParameter'
  | 'SetBoolParameter'
  | 'SetVectorParameter'
  | 'SetColorParameter'
  | 'SetBeamEndPoint'
  | 'SetBeamSourcePoint'
  | 'SetBeamSourceTangent'
  | 'SetBeamSourceStrength'
  | 'SetBeamTargetPoint'
  | 'SetBeamTargetTangent'
  | 'SetBeamTargetStrength'
  | 'BeginTrails'
  | 'EndTrails'
  | 'SetTrailSourceData'
> {
  GetBeamEndPoint(emitterIndex: number): [boolean, Vector3 | undefined]
  GetBeamSourcePoint(emitterIndex: number, sourceIndex: number): [boolean, Vector3 | undefined]
  GetBeamSourceTangent(emitterIndex: number, sourceIndex: number): [boolean, Vector3 | undefined]
  GetBeamSourceStrength(emitterIndex: number, sourceIndex: number): [boolean, number | undefined]
  GetBeamTargetPoint(emitterIndex: number, targetIndex: number): [boolean, Vector3 | undefined]
  GetBeamTargetTangent(emitterIndex: number, targetIndex: number): [boolean, Vector3 | undefined]
  GetBeamTargetStrength(emitterIndex: number, targetIndex: number): [boolean, number | undefined]
  Activate(reset?: boolean): undefined
  Deactivate(): undefined
  SetActive(active: boolean, reset?: boolean): undefined
  ToggleActive(): undefined
  IsActive(): boolean
  SetAutoDestroy(autoDestroy: boolean): undefined
  GetAutoDestroy(): boolean
  GetAutoActivate(): boolean
  ReleaseToPool(): undefined
  GetPoolMethod(): CascadePoolMethod
  SetTemplate(system: CascadeParticleSystem): undefined
  GetTemplate(): CascadeParticleSystem
  SetEmitterEnable(emitterName: string, enable: boolean): undefined
  GetNumActiveParticles(): number
  SetAnimationLodBias(bias: number): undefined
  GetAnimationLodBias(): number
  SetFloatParameter(name: string, value: number): undefined
  SetIntParameter(name: string, value: number): undefined
  SetBoolParameter(name: string, value: boolean): undefined
  SetVectorParameter(name: string, value: Vector3): undefined
  SetColorParameter(name: string, value: Color): undefined
  SetBeamEndPoint(emitterIndex: number, point: Vector3): undefined
  SetBeamSourcePoint(emitterIndex: number, point: Vector3, sourceIndex: number): undefined
  SetBeamSourceTangent(emitterIndex: number, tangent: Vector3, sourceIndex: number): undefined
  SetBeamSourceStrength(emitterIndex: number, strength: number, sourceIndex: number): undefined
  SetBeamTargetPoint(emitterIndex: number, point: Vector3, targetIndex: number): undefined
  SetBeamTargetTangent(emitterIndex: number, tangent: Vector3, targetIndex: number): undefined
  SetBeamTargetStrength(emitterIndex: number, strength: number, targetIndex: number): undefined
  BeginTrails(
    firstSocketName: string,
    secondSocketName: string,
    widthMode: CascadeTrailWidthMode,
    width: number,
  ): undefined
  EndTrails(): undefined
  SetTrailSourceData(
    firstSocketName: string,
    secondSocketName: string,
    widthMode: CascadeTrailWidthMode,
    width: number,
  ): undefined
}
export declare const CascadeParticleSystemInstance: {}
export interface CharacterComponent extends Omit<
  Component,
  | 'controls'
  | 'rotationSpeed'
  | 'autoRotateToMoveDir'
  | 'airControlFactor'
  | 'airFriction'
  | 'airSpeedRatio'
  | 'walkSpeed'
  | 'runSpeed'
  | 'enableWalkMode'
  | 'applyRootMotion'
  | 'applyRootMotionChannels'
  | 'moveSpeed'
  | 'moving'
  | 'onGround'
  | 'jumping'
  | 'jumpStarted'
  | 'localVelocityX'
  | 'localVelocityY'
  | 'smoothMoveSpeed'
  | 'moveDirection'
  | 'SetRotationSpeed'
  | 'GetRotationSpeed'
  | 'SetAutoRotateToMoveDir'
  | 'GetAutoRotateToMoveDir'
  | 'SetAirControlFactor'
  | 'GetAirControlFactor'
  | 'SetAirFriction'
  | 'GetAirFriction'
  | 'SetAirSpeedRatio'
  | 'GetAirSpeedRatio'
  | 'SetWalkSpeed'
  | 'GetWalkSpeed'
  | 'SetRunSpeed'
  | 'GetRunSpeed'
  | 'SetEnableWalkMode'
  | 'GetEnableWalkMode'
  | 'SetApplyRootMotion'
  | 'GetApplyRootMotion'
  | 'SetApplyRootMotionChannels'
  | 'GetApplyRootMotionChannels'
  | 'GetMoveSpeed'
  | 'IsMoving'
  | 'IsOnGround'
  | 'IsJumping'
  | 'IsJumpStarted'
  | 'GetLocalVelocityX'
  | 'GetLocalVelocityY'
  | 'GetSmoothMoveSpeed'
  | 'GetMoveDirection'
> {
  controls: Controls
  rotationSpeed: number
  autoRotateToMoveDir: boolean
  airControlFactor: number
  airFriction: number
  airSpeedRatio: number
  walkSpeed: number
  runSpeed: number
  enableWalkMode: boolean
  applyRootMotion: boolean
  applyRootMotionChannels: number
  moveSpeed: number
  moving: boolean
  onGround: boolean
  jumping: boolean
  jumpStarted: boolean
  localVelocityX: number
  localVelocityY: number
  smoothMoveSpeed: number
  moveDirection: number
  SetRotationSpeed(speed: number): undefined
  GetRotationSpeed(): number
  SetAutoRotateToMoveDir(enable: boolean): undefined
  GetAutoRotateToMoveDir(): boolean
  SetAirControlFactor(factor: number): undefined
  GetAirControlFactor(): number
  SetAirFriction(friction: number): undefined
  GetAirFriction(): number
  SetAirSpeedRatio(ratio: number): undefined
  GetAirSpeedRatio(): number
  SetWalkSpeed(speed: number): undefined
  GetWalkSpeed(): number
  SetRunSpeed(speed: number): undefined
  GetRunSpeed(): number
  SetEnableWalkMode(enable: boolean): undefined
  GetEnableWalkMode(): boolean
  SetApplyRootMotion(enable: boolean): undefined
  GetApplyRootMotion(): boolean
  SetApplyRootMotionChannels(channels: number): undefined
  GetApplyRootMotionChannels(): number
  GetMoveSpeed(): number
  IsMoving(): boolean
  IsOnGround(): boolean
  IsJumping(): boolean
  IsJumpStarted(): boolean
  GetLocalVelocityX(): number
  GetLocalVelocityY(): number
  GetSmoothMoveSpeed(): number
  GetMoveDirection(): number
}
export declare const CharacterComponent: { (): CharacterComponent; 'new'(): CharacterComponent }
export declare const CTRL_FORWARD: number
export declare const CTRL_BACK: number
export declare const CTRL_LEFT: number
export declare const CTRL_RIGHT: number
export declare const CTRL_JUMP: number
export declare const CTRL_RUN: number
export declare const WALK_SPEED: number
export declare const RUN_SPEED: number
export declare const WALK_FORCE: number
export declare const MOVE_FORCE: number
export declare const INAIR_MOVE_FORCE: number
export declare const BRAKE_FORCE: number
export declare const JUMP_FORCE: number
export declare const YAW_SENSITIVITY: number
export declare const INAIR_THRESHOLD_TIME: number
export interface CheckBox extends Omit<
  BorderImage,
  | 'checked'
  | 'checkedOffset'
  | 'SetChecked'
  | 'SetCheckedOffset'
  | 'SetCheckedOffset'
  | 'IsChecked'
  | 'GetCheckedOffset'
> {
  checked: boolean
  checkedOffset: IntVector2
  SetChecked(enable: boolean): undefined
  SetCheckedOffset(rect: IntVector2): undefined
  SetCheckedOffset(x: number, y: number): undefined
  IsChecked(): boolean
  GetCheckedOffset(): IntVector2
}
export declare const CheckBox: { (): CheckBox; 'new'(): CheckBox }
export interface ClientCloudRankItem {
  userId: number
  player: number
  iscore: Record<string, number>
  score: Record<string, unknown>
  sscore: Record<string, string>
}
export interface ClientCloudBatchGet {
  Key(key: string): ClientCloudBatchGet
  Fetch(events: ScoreEvents): void
}
export interface ClientCloudBatchSet {
  Set(key: string, value: unknown): ClientCloudBatchSet
  SetInt(key: string, value: number): ClientCloudBatchSet
  Add(key: string, delta: number): ClientCloudBatchSet
  Delete(key: string): ClientCloudBatchSet
  Save(description: string, events?: ScoreEvents): void
}
export interface ClientCloud {
  userId: number
  mapName: string
  SaveScene(
    slot: string,
    scene: Scene,
    options?: CloudSceneSaveOptions,
    events?: CloudSceneSaveEvents,
  ): [string | undefined, string | undefined]
  LoadScene(
    slot: string,
    options?: Record<string | number, unknown>,
    events?: CloudSceneLoadEvents,
  ): [string | undefined, string | undefined]
  Get(key: string, events: ScoreEvents): void
  Set(key: string, value: unknown, events?: ScoreEvents): void
  SetInt(key: string, value: number, events?: ScoreEvents): void
  Add(key: string, delta: number, events?: ScoreEvents): void
  BatchGet(): ClientCloudBatchGet
  BatchSet(): ClientCloudBatchSet
  GetRankList(
    key: string,
    start: number,
    count: number,
    events: ScoreEvents,
    ...args: string[]
  ): void
  GetRankList(
    key: string,
    start: number,
    count: number,
    orderAsc: boolean,
    events: ScoreEvents,
    ...args: string[]
  ): void
  GetUserRank(userId: number, key: string, events: ScoreEvents): void
  GetRankTotal(key: string, events: ScoreEvents): void
}
export interface CloudSceneInfo {
  version: string
  totalBytes: number
  chunkCount: number
}
export interface CloudSceneSaveOptions {
  data?: unknown
  compress?: boolean
  blockSize?: number
}
export interface CloudSceneSaveEvents {
  ok?: (info: CloudSceneInfo) => void
  error?: (code: string, reason: string) => void
}
export interface CloudSceneLoadEvents {
  ok?: (scene: Scene, data: unknown, info: CloudSceneInfo) => void
  error?: (code: string, reason: string) => void
}
export declare const clientCloud: ClientCloud
export declare const clientScore: ClientCloud
export interface CollisionBox2D extends Omit<
  CollisionShape2D,
  | 'size'
  | 'center'
  | 'angle'
  | 'SetSize'
  | 'SetSize'
  | 'SetCenter'
  | 'SetCenter'
  | 'SetAngle'
  | 'GetSize'
  | 'GetCenter'
  | 'GetAngle'
> {
  size: Vector2
  center: Vector2
  angle: number
  SetSize(size: Vector2): undefined
  SetSize(width: number, height: number): undefined
  SetCenter(center: Vector2): undefined
  SetCenter(x: number, y: number): undefined
  SetAngle(angle: number): undefined
  GetSize(): Vector2
  GetCenter(): Vector2
  GetAngle(): number
}
export declare const CollisionBox2D: {}
export interface CollisionChain2D extends Omit<
  CollisionShape2D,
  | 'loop'
  | 'vertexCount'
  | 'SetLoop'
  | 'SetVertexCount'
  | 'SetVertex'
  | 'SetVertices'
  | 'GetLoop'
  | 'GetVertexCount'
  | 'GetVertex'
> {
  loop: boolean
  vertexCount: number
  SetLoop(loop: boolean): undefined
  SetVertexCount(count: number): undefined
  SetVertex(index: number, vertex: Vector2): undefined
  SetVertices(vertices: ReadonlyArray<Vector2>): undefined
  GetLoop(): boolean
  GetVertexCount(): number
  GetVertex(index: number): Vector2
}
export declare const CollisionChain2D: {}
export interface CollisionCircle2D extends Omit<
  CollisionShape2D,
  'radius' | 'center' | 'SetRadius' | 'SetCenter' | 'SetCenter' | 'GetRadius' | 'GetCenter'
> {
  radius: number
  center: Vector2
  SetRadius(radius: number): undefined
  SetCenter(center: Vector2): undefined
  SetCenter(x: number, y: number): undefined
  GetRadius(): number
  GetCenter(): Vector2
}
export declare const CollisionCircle2D: {}
export interface CollisionEdge2D extends Omit<
  CollisionShape2D,
  'vertex1' | 'vertex2' | 'SetVertex1' | 'SetVertex2' | 'SetVertices' | 'GetVertex1' | 'GetVertex2'
> {
  vertex1: Vector2
  vertex2: Vector2
  SetVertex1(vertex: Vector2): undefined
  SetVertex2(vertex: Vector2): undefined
  SetVertices(vertex1: Vector2, vertex2: Vector2): undefined
  GetVertex1(): Vector2
  GetVertex2(): Vector2
}
export declare const CollisionEdge2D: {}
export declare const CollisionLayerNone: number
export declare const CollisionLayerStatic: number
export declare const CollisionLayerUnused: number
export declare const CollisionLayerCharacter: number
export declare const CollisionLayerProjectile: number
export declare const CollisionLayerPlatform: number
export declare const CollisionLayerTrigger: number
export declare const CollisionLayerRagdoll: number
export declare const CollisionLayerKinematic: number
export declare const CollisionLayerAll: number
export declare const CollisionMaskStatic: number
export declare const CollisionMaskCharacter: number
export declare const CollisionMaskKinematic: number
export declare const CollisionMaskProjectile: number
export declare const CollisionMaskPlatform: number
export declare const CollisionMaskTrigger: number
export declare const CollisionMaskRagdoll: number
export declare const CollisionMaskCamera: number
export interface CollisionPolygon2D extends Omit<
  CollisionShape2D,
  'vertexCount' | 'SetVertexCount' | 'SetVertex' | 'SetVertices' | 'GetVertexCount' | 'GetVertex'
> {
  vertexCount: number
  SetVertexCount(count: number): undefined
  SetVertex(index: number, vertex: Vector2): undefined
  SetVertices(vertices: ReadonlyArray<Vector2>): undefined
  GetVertexCount(): number
  GetVertex(index: number): Vector2
}
export declare const CollisionPolygon2D: {}
export type ShapeType = number
export declare const SHAPE_BOX: ShapeType
export declare const SHAPE_SPHERE: ShapeType
export declare const SHAPE_STATICPLANE: ShapeType
export declare const SHAPE_CYLINDER: ShapeType
export declare const SHAPE_CAPSULE: ShapeType
export declare const SHAPE_CONE: ShapeType
export declare const SHAPE_TRIANGLEMESH: ShapeType
export declare const SHAPE_CONVEXHULL: ShapeType
export declare const SHAPE_TERRAIN: ShapeType
export interface CollisionShape extends Omit<
  Component,
  | 'physicsWorld'
  | 'shapeType'
  | 'size'
  | 'position'
  | 'rotation'
  | 'margin'
  | 'model'
  | 'lodLevel'
  | 'worldBoundingBox'
  | 'modelAttr'
  | 'SetBox'
  | 'SetSphere'
  | 'SetStaticPlane'
  | 'SetCylinder'
  | 'SetCapsule'
  | 'SetCone'
  | 'SetTriangleMesh'
  | 'SetCustomTriangleMesh'
  | 'SetConvexHull'
  | 'SetCustomConvexHull'
  | 'SetTerrain'
  | 'SetShapeType'
  | 'SetSize'
  | 'SetPosition'
  | 'SetRotation'
  | 'SetTransform'
  | 'SetMargin'
  | 'SetModel'
  | 'SetLodLevel'
  | 'GetPhysicsWorld'
  | 'GetShapeType'
  | 'GetSize'
  | 'GetPosition'
  | 'GetRotation'
  | 'GetMargin'
  | 'GetModel'
  | 'GetLodLevel'
  | 'GetWorldBoundingBox'
> {
  physicsWorld: PhysicsWorld
  shapeType: ShapeType
  size: Vector3
  position: Vector3
  rotation: Quaternion
  margin: number
  model: Model
  lodLevel: number
  worldBoundingBox: BoundingBox
  modelAttr: ResourceRef
  SetBox(size: Vector3, position?: Vector3, rotation?: Quaternion): undefined
  SetSphere(diameter: number, position?: Vector3, rotation?: Quaternion): undefined
  SetStaticPlane(position?: Vector3, rotation?: Quaternion): undefined
  SetCylinder(
    diameter: number,
    height: number,
    position?: Vector3,
    rotation?: Quaternion,
  ): undefined
  SetCapsule(diameter: number, height: number, position?: Vector3, rotation?: Quaternion): undefined
  SetCone(diameter: number, height: number, position?: Vector3, rotation?: Quaternion): undefined
  SetTriangleMesh(
    model: Model,
    lodLevel?: number,
    scale?: Vector3,
    position?: Vector3,
    rotation?: Quaternion,
  ): undefined
  SetCustomTriangleMesh(
    custom: CustomGeometry,
    scale?: Vector3,
    position?: Vector3,
    rotation?: Quaternion,
  ): undefined
  SetConvexHull(
    model: Model,
    lodLevel?: number,
    scale?: Vector3,
    position?: Vector3,
    rotation?: Quaternion,
  ): undefined
  SetCustomConvexHull(
    custom: CustomGeometry,
    scale?: Vector3,
    position?: Vector3,
    rotation?: Quaternion,
  ): undefined
  SetTerrain(lodLevel?: number): undefined
  SetShapeType(type: ShapeType): undefined
  SetSize(size: Vector3): undefined
  SetPosition(position: Vector3): undefined
  SetRotation(rotation: Quaternion): undefined
  SetTransform(position: Vector3, rotation: Quaternion): undefined
  SetMargin(margin: number): undefined
  SetModel(model: Model): undefined
  SetLodLevel(lodLevel: number): undefined
  GetPhysicsWorld(): PhysicsWorld
  GetShapeType(): ShapeType
  GetSize(): Vector3
  GetPosition(): Vector3
  GetRotation(): Quaternion
  GetMargin(): number
  GetModel(): Model
  GetLodLevel(): number
  GetWorldBoundingBox(): BoundingBox
}
export declare const CollisionShape: { (): CollisionShape; 'new'(): CollisionShape }
export interface CollisionShape2D extends Omit<
  Component,
  | 'trigger'
  | 'categoryBits'
  | 'maskBits'
  | 'groupIndex'
  | 'density'
  | 'friction'
  | 'restitution'
  | 'mass'
  | 'inertia'
  | 'massCenter'
  | 'SetTrigger'
  | 'SetCategoryBits'
  | 'SetMaskBits'
  | 'SetGroupIndex'
  | 'SetDensity'
  | 'SetFriction'
  | 'SetRestitution'
  | 'IsTrigger'
  | 'GetCategoryBits'
  | 'GetMaskBits'
  | 'GetGroupIndex'
  | 'GetDensity'
  | 'GetFriction'
  | 'GetRestitution'
  | 'GetMass'
  | 'GetInertia'
  | 'GetMassCenter'
> {
  trigger: boolean
  categoryBits: number
  maskBits: number
  groupIndex: number
  density: number
  friction: number
  restitution: number
  mass: number
  inertia: number
  massCenter: Vector2
  SetTrigger(trigger: boolean): undefined
  SetCategoryBits(categoryBits: number): undefined
  SetMaskBits(maskBits: number): undefined
  SetGroupIndex(groupIndex: number): undefined
  SetDensity(density: number): undefined
  SetFriction(friction: number): undefined
  SetRestitution(restitution: number): undefined
  IsTrigger(): boolean
  GetCategoryBits(): number
  GetMaskBits(): number
  GetGroupIndex(): number
  GetDensity(): number
  GetFriction(): number
  GetRestitution(): number
  GetMass(): number
  GetInertia(): number
  GetMassCenter(): Vector2
}
export declare const CollisionShape2D: {}
export interface Color {
  // @operator eq(Color): boolean
  // @operator mul(number): Color
  // @operator add(Color): Color
  // @operator unm: Color
  // @operator sub(Color): Color
  r: number
  g: number
  b: number
  a: number
  sumRGB: number
  average: number
  luma: number
  chroma: number
  hue: number
  saturationHSL: number
  saturationHSV: number
  value: number
  lightness: number
  maxRGB: number
  minRGB: number
  range: number
  abs: Color
  WHITE: Color
  GRAY: Color
  BLACK: Color
  RED: Color
  GREEN: Color
  BLUE: Color
  CYAN: Color
  MAGENTA: Color
  YELLOW: Color
  TRANSPARENT_BLACK: Color
  ToUInt(): number
  ToHSL(): Vector3
  ToHSV(): Vector3
  FromUInt(color: number): undefined
  FromHSL(h: number, s: number, l: number, a: number): undefined
  FromHSV(h: number, s: number, v: number, a: number): undefined
  ToVector3(): Vector3
  ToVector4(): Vector4
  SumRGB(): number
  Average(): number
  Luma(): number
  Chroma(): number
  Hue(): number
  SaturationHSL(): number
  SaturationHSV(): number
  Value(): number
  Lightness(): number
  MaxRGB(): number
  MinRGB(): number
  Range(): number
  Clip(clipAlpha?: boolean): undefined
  Invert(invertAlpha?: boolean): undefined
  Lerp(rhs: Color, t: number): Color
  Abs(): Color
  Equals(rhs: Color): boolean
  ToString(): string
}
export declare const Color: {
  (color: Color): Color
  (color: Color, a: number): Color
  (r: number, g: number, b: number): Color
  (r: number, g: number, b: number, a: number): Color
  (): Color
  'new'(color: Color): Color
  'new'(color: Color): Color
  'new'(color: Color, a: number): Color
  'new'(color: Color, a: number): Color
  'new'(r: number, g: number, b: number): Color
  'new'(r: number, g: number, b: number): Color
  'new'(r: number, g: number, b: number, a: number): Color
  'new'(r: number, g: number, b: number, a: number): Color
  'new'(): Color
}
export type ColorLUTFormat = number
export declare const COLORLUT_TEXTURE3D: ColorLUTFormat
export declare const COLORLUT_TEXTURE2DSTRIP: ColorLUTFormat
export interface ColorLUT extends Omit<
  Resource,
  | 'texture3D'
  | 'texture2DStrip'
  | 'size'
  | 'format'
  | 'title'
  | 'GetTexture3D'
  | 'GetTexture2DStrip'
  | 'GetSize'
  | 'GetFormat'
  | 'GetTitle'
  | 'SampleCPU'
> {
  texture3D: Texture3D
  texture2DStrip: Texture2D
  size: number
  format: ColorLUTFormat
  title: string
  GetTexture3D(): Texture3D
  GetTexture2DStrip(): Texture2D
  GetSize(): number
  GetFormat(): ColorLUTFormat
  GetTitle(): string
  SampleCPU(input: Color): Color
}
export declare const ColorLUT: {}
export declare function GetBinaryVersion(): number
export declare function GetSafeAreaInsets(calcScale?: boolean): Rect
export type AutoRemoveMode = number
export declare const REMOVE_DISABLED: AutoRemoveMode
export declare const REMOVE_COMPONENT: AutoRemoveMode
export declare const REMOVE_NODE: AutoRemoveMode
export interface Component extends Omit<
  Animatable,
  | 'ID'
  | 'replicated'
  | 'enabled'
  | 'enabledEffective'
  | 'node'
  | 'scene'
  | 'GetComponent'
  | 'SetEnabled'
  | 'Remove'
  | 'Dispose'
  | 'DrawDebugGeometry'
  | 'GetID'
  | 'IsReplicated'
  | 'GetNode'
  | 'GetScene'
  | 'IsEnabled'
  | 'IsEnabledEffective'
> {
  ID: number
  replicated: boolean
  enabled: boolean
  enabledEffective: boolean
  node: Node
  scene: Scene
  GetComponent<
    K extends Parameters<__union_func__type_str__ret_ComponentT>[0],
    F extends Extract<
      __union_func__type_str__ret_ComponentT,
      (type: K, ...args: never[]) => unknown
    > = Extract<__union_func__type_str__ret_ComponentT, (type: K, ...args: never[]) => unknown>,
  >(
    type: K,
    ...args: Parameters<F> extends [unknown, ...infer Rest] ? Rest : never
  ): ReturnType<F>
  SetEnabled(enable: boolean): undefined
  Remove(): undefined
  Dispose(): undefined
  DrawDebugGeometry(debug: DebugRenderer, depthTest: boolean): undefined
  GetID(): number
  IsReplicated(): boolean
  GetNode(): Node
  GetScene(): Scene
  IsEnabled(): boolean
  IsEnabledEffective(): boolean
}
export declare const Component: {}
export declare function CompressVectorBuffer(src: VectorBuffer): VectorBuffer
export declare function DecompressVectorBuffer(src: VectorBuffer): VectorBuffer
export interface ComputeReadback extends Omit<
  Object,
  'IsReady' | 'HasError' | 'GetError' | 'GetData'
> {
  IsReady(): boolean
  HasError(): boolean
  GetError(): string
  GetData(): VectorBuffer
}
export declare const ComputeReadback: {}
export interface ComputeBuffer extends Omit<
  Object,
  | 'SetSize'
  | 'SetSize'
  | 'Release'
  | 'GetElementType'
  | 'GetCount'
  | 'GetStride'
  | 'RequestReadback'
  | 'GetLastError'
> {
  SetSize(elementType: string, count: number): boolean
  SetSize(elementType: string, count: number, data: VectorBuffer): boolean
  Release(): undefined
  GetElementType(): string
  GetCount(): number
  GetStride(): number
  RequestReadback(): ComputeReadback
  GetLastError(): string
}
export declare const ComputeBuffer: { (): ComputeBuffer; 'new'(): ComputeBuffer }
export interface ComputeDispatch extends Omit<
  Object,
  | 'SetShader'
  | 'SetShader'
  | 'SetShaderParameter'
  | 'SetTexture'
  | 'SetImage'
  | 'SetBuffer'
  | 'CreateImage2D'
  | 'CreateBuffer'
  | 'CreateBuffer'
  | 'GetWorkgroupSize'
  | 'DispatchThreads'
  | 'DispatchGroups'
  | 'GetLastError'
> {
  SetShader(resourceName: string): boolean
  SetShader(shader: SurfaceShader): boolean
  SetShaderParameter(
    value:
      | number
      | boolean
      | Vector2
      | Vector3
      | Vector4
      | Color
      | IntVector2
      | IntVector3
      | Matrix3
      | Matrix4
      | Record<string | number, unknown>
      | VectorBuffer
      | Variant,
    name: string,
  ): boolean
  SetTexture(name: string, texture: Texture): boolean
  SetImage(name: string, texture: Texture, mip?: number): boolean
  SetBuffer(name: string, buffer: ComputeBuffer): boolean
  CreateImage2D(name: string, width: number, height: number): Texture2D
  CreateBuffer(name: string, count: number): ComputeBuffer
  CreateBuffer(name: string, count: number, data: VectorBuffer): ComputeBuffer
  GetWorkgroupSize(): IntVector3
  DispatchThreads(x: number, y?: number, z?: number): boolean
  DispatchGroups(x: number, y?: number, z?: number): boolean
  GetLastError(): string
}
export declare const ComputeDispatch: { (): ComputeDispatch; 'new'(): ComputeDispatch }
export type SceneSyncMode = number
export declare const SCENE_SYNC_DEFAULT: SceneSyncMode
export declare const SCENE_SYNC_SERVER_REPLICATED: SceneSyncMode
export interface RemoteEvent {
  senderID: number
  eventType: StringHash | string
  eventData: VariantMap
  inOrder: boolean
}
export declare const RemoteEvent: {}
export interface Connection extends Omit<
  Object,
  | 'identity'
  | 'scene'
  | 'controls'
  | 'timeStamp'
  | 'position'
  | 'rotation'
  | 'client'
  | 'connected'
  | 'connectPending'
  | 'sceneLoaded'
  | 'logStatistics'
  | 'address'
  | 'port'
  | 'roundTripTime'
  | 'lastHeardTime'
  | 'bytesInPerSec'
  | 'bytesOutPerSec'
  | 'packetsInPerSec'
  | 'packetsOutPerSec'
  | 'numDownloads'
  | 'downloadName'
  | 'downloadProgress'
  | 'pulseButtonMask'
  | 'SendMessage'
  | 'SendRemoteEvent'
  | 'SendRemoteEvent'
  | 'SendRemoteEvent'
  | 'SendRemoteEvent'
  | 'SetScene'
  | 'SetScene'
  | 'GetSceneSyncMode'
  | 'SetIdentity'
  | 'SetControls'
  | 'SetPosition'
  | 'SetRotation'
  | 'SetConnectPending'
  | 'SetLogStatistics'
  | 'Disconnect'
  | 'SendPackageToClient'
  | 'SetPulseButtonMask'
  | 'GetPulseButtonMask'
  | 'GetIdentity'
  | 'GetScene'
  | 'GetControls'
  | 'GetTimeStamp'
  | 'GetPosition'
  | 'GetRotation'
  | 'IsClient'
  | 'IsConnected'
  | 'IsConnectPending'
  | 'IsSceneLoaded'
  | 'GetLogStatistics'
  | 'GetAddress'
  | 'GetPort'
  | 'GetRoundTripTime'
  | 'GetLastHeardTime'
  | 'GetBytesInPerSec'
  | 'GetBytesOutPerSec'
  | 'GetPacketsInPerSec'
  | 'GetPacketsOutPerSec'
  | 'ToString'
  | 'GetNumDownloads'
  | 'GetDownloadName'
  | 'GetDownloadProgress'
> {
  identity: VariantMap
  scene: Scene
  controls: Controls
  timeStamp: number
  position: Vector3
  rotation: Quaternion
  client: boolean
  connected: boolean
  connectPending: boolean
  sceneLoaded: boolean
  logStatistics: boolean
  address: string
  port: number
  roundTripTime: number
  lastHeardTime: number
  bytesInPerSec: number
  bytesOutPerSec: number
  packetsInPerSec: number
  packetsOutPerSec: number
  numDownloads: number
  downloadName: string
  downloadProgress: number
  pulseButtonMask: number
  SendMessage(msgID: number, reliable: boolean, inOrder: boolean, msg: VectorBuffer): undefined
  SendRemoteEvent(
    eventType: StringHash | string,
    inOrder: boolean,
    eventData?: VariantMap,
  ): undefined
  SendRemoteEvent(eventType: string, inOrder: boolean, eventData?: VariantMap): undefined
  SendRemoteEvent(
    node: Node,
    eventType: StringHash | string,
    inOrder: boolean,
    eventData?: VariantMap,
  ): undefined
  SendRemoteEvent(
    node: Node,
    eventType: string,
    inOrder: boolean,
    eventData?: VariantMap,
  ): undefined
  SetScene(newScene: Scene): undefined
  SetScene(newScene: Scene, mode: SceneSyncMode): undefined
  GetSceneSyncMode(): SceneSyncMode
  SetIdentity(identity: VariantMap): undefined
  SetControls(newControls: Controls): undefined
  SetPosition(position: Vector3): undefined
  SetRotation(rotation: Quaternion): undefined
  SetConnectPending(connectPending: boolean): undefined
  SetLogStatistics(enable: boolean): undefined
  Disconnect(waitMSec?: number): undefined
  SendPackageToClient(package: PackageFile): undefined
  SetPulseButtonMask(mask: number): undefined
  GetPulseButtonMask(): number
  GetIdentity(): VariantMap
  GetScene(): Scene
  GetControls(): Controls
  GetTimeStamp(): number
  GetPosition(): Vector3
  GetRotation(): Quaternion
  IsClient(): boolean
  IsConnected(): boolean
  IsConnectPending(): boolean
  IsSceneLoaded(): boolean
  GetLogStatistics(): boolean
  GetAddress(): string
  GetPort(): number
  GetRoundTripTime(): number
  GetLastHeardTime(): number
  GetBytesInPerSec(): number
  GetBytesOutPerSec(): number
  GetPacketsInPerSec(): number
  GetPacketsOutPerSec(): number
  ToString(): string
  GetNumDownloads(): number
  GetDownloadName(): string
  GetDownloadProgress(): number
}
export declare const Connection: {}
export interface Console extends Omit<
  Object,
  | 'defaultStyle'
  | 'background'
  | 'lineEdit'
  | 'closeButton'
  | 'visible'
  | 'autoVisibleOnError'
  | 'commandInterpreter'
  | 'numBufferedRows'
  | 'numRows'
  | 'numHistoryRows'
  | 'historyPosition'
  | 'focusOnShow'
  | 'SetDefaultStyle'
  | 'SetVisible'
  | 'Toggle'
  | 'SetAutoVisibleOnError'
  | 'SetCommandInterpreter'
  | 'SetNumBufferedRows'
  | 'SetNumRows'
  | 'SetNumHistoryRows'
  | 'SetFocusOnShow'
  | 'AddAutoComplete'
  | 'RemoveAutoComplete'
  | 'UpdateElements'
  | 'GetDefaultStyle'
  | 'GetBackground'
  | 'GetLineEdit'
  | 'GetCloseButton'
  | 'IsVisible'
  | 'IsAutoVisibleOnError'
  | 'GetCommandInterpreter'
  | 'GetNumBufferedRows'
  | 'GetNumRows'
  | 'CopySelectedRows'
  | 'GetNumHistoryRows'
  | 'GetHistoryPosition'
  | 'GetHistoryRow'
  | 'GetFocusOnShow'
> {
  defaultStyle: XMLFile
  background: BorderImage
  lineEdit: LineEdit
  closeButton: Button
  visible: boolean
  autoVisibleOnError: boolean
  commandInterpreter: string
  numBufferedRows: number
  numRows: number
  numHistoryRows: number
  historyPosition: number
  focusOnShow: boolean
  SetDefaultStyle(style: XMLFile): undefined
  SetVisible(enable: boolean): undefined
  Toggle(): undefined
  SetAutoVisibleOnError(enable: boolean): undefined
  SetCommandInterpreter(interpreter: string): undefined
  SetNumBufferedRows(rows: number): undefined
  SetNumRows(rows: number): undefined
  SetNumHistoryRows(rows: number): undefined
  SetFocusOnShow(enable: boolean): undefined
  AddAutoComplete(option: string): undefined
  RemoveAutoComplete(option: string): undefined
  UpdateElements(): undefined
  GetDefaultStyle(): XMLFile
  GetBackground(): BorderImage
  GetLineEdit(): LineEdit
  GetCloseButton(): Button
  IsVisible(): boolean
  IsAutoVisibleOnError(): boolean
  GetCommandInterpreter(): string
  GetNumBufferedRows(): number
  GetNumRows(): number
  CopySelectedRows(): undefined
  GetNumHistoryRows(): number
  GetHistoryPosition(): number
  GetHistoryRow(index: number): string
  GetFocusOnShow(): boolean
}
export declare const Console: {}
export declare function GetConsole(): Console
export declare const console: Console
export type ConstraintType = number
export declare const CONSTRAINT_POINT: ConstraintType
export declare const CONSTRAINT_HINGE: ConstraintType
export declare const CONSTRAINT_SLIDER: ConstraintType
export declare const CONSTRAINT_CONETWIST: ConstraintType
export interface Constraint extends Omit<
  Component,
  | 'physicsWorld'
  | 'constraintType'
  | 'ownBody'
  | 'otherBody'
  | 'position'
  | 'rotation'
  | 'axis'
  | 'otherPosition'
  | 'otherRotation'
  | 'otherAxis'
  | 'worldPosition'
  | 'highLimit'
  | 'lowLimit'
  | 'ERP'
  | 'CFM'
  | 'disableCollision'
  | 'SetConstraintType'
  | 'SetOtherBody'
  | 'SetPosition'
  | 'SetRotation'
  | 'SetAxis'
  | 'SetOtherPosition'
  | 'SetOtherRotation'
  | 'SetOtherAxis'
  | 'SetWorldPosition'
  | 'SetHighLimit'
  | 'SetLowLimit'
  | 'SetERP'
  | 'SetCFM'
  | 'SetDisableCollision'
  | 'GetPhysicsWorld'
  | 'GetConstraintType'
  | 'GetOwnBody'
  | 'GetOtherBody'
  | 'GetPosition'
  | 'GetRotation'
  | 'GetOtherPosition'
  | 'GetOtherRotation'
  | 'GetWorldPosition'
  | 'GetHighLimit'
  | 'GetLowLimit'
  | 'GetERP'
  | 'GetCFM'
  | 'GetDisableCollision'
> {
  physicsWorld: PhysicsWorld
  constraintType: ConstraintType
  ownBody: RigidBody
  otherBody: RigidBody
  position: Vector3
  rotation: Quaternion
  axis: Vector3
  otherPosition: Vector3
  otherRotation: Quaternion
  otherAxis: Vector3
  worldPosition: Vector3
  highLimit: Vector2
  lowLimit: Vector2
  ERP: number
  CFM: number
  disableCollision: boolean
  SetConstraintType(type: ConstraintType): undefined
  SetOtherBody(body: RigidBody): undefined
  SetPosition(position: Vector3): undefined
  SetRotation(rotation: Quaternion): undefined
  SetAxis(axis: Vector3): undefined
  SetOtherPosition(position: Vector3): undefined
  SetOtherRotation(rotation: Quaternion): undefined
  SetOtherAxis(axis: Vector3): undefined
  SetWorldPosition(position: Vector3): undefined
  SetHighLimit(limit: Vector2): undefined
  SetLowLimit(limit: Vector2): undefined
  SetERP(erp: number): undefined
  SetCFM(cfm: number): undefined
  SetDisableCollision(disable: boolean): undefined
  GetPhysicsWorld(): PhysicsWorld
  GetConstraintType(): ConstraintType
  GetOwnBody(): RigidBody
  GetOtherBody(): RigidBody
  GetPosition(): Vector3
  GetRotation(): Quaternion
  GetOtherPosition(): Vector3
  GetOtherRotation(): Quaternion
  GetWorldPosition(): Vector3
  GetHighLimit(): Vector2
  GetLowLimit(): Vector2
  GetERP(): number
  GetCFM(): number
  GetDisableCollision(): boolean
}
export declare const Constraint: { (): Constraint; 'new'(): Constraint }
export interface Constraint2D extends Omit<
  Component,
  | 'ownerBody'
  | 'otherBody'
  | 'collideConnected'
  | 'SetOtherBody'
  | 'SetCollideConnected'
  | 'GetOwnerBody'
  | 'GetOtherBody'
  | 'GetCollideConnected'
> {
  ownerBody: RigidBody2D
  otherBody: RigidBody2D
  collideConnected: boolean
  SetOtherBody(body: RigidBody2D): undefined
  SetCollideConnected(collideConnected: boolean): undefined
  GetOwnerBody(): RigidBody2D
  GetOtherBody(): RigidBody2D
  GetCollideConnected(): boolean
}
export declare const Constraint2D: {}
export interface ConstraintDistance2D extends Omit<
  Constraint2D,
  | 'ownerBodyAnchor'
  | 'otherBodyAnchor'
  | 'frequencyHz'
  | 'dampingRatio'
  | 'length'
  | 'SetOwnerBodyAnchor'
  | 'SetOtherBodyAnchor'
  | 'SetFrequencyHz'
  | 'SetDampingRatio'
  | 'SetLength'
  | 'GetOwnerBodyAnchor'
  | 'GetOtherBodyAnchor'
  | 'GetFrequencyHz'
  | 'GetDampingRatio'
  | 'GetLength'
> {
  ownerBodyAnchor: Vector2
  otherBodyAnchor: Vector2
  frequencyHz: number
  dampingRatio: number
  length: number
  SetOwnerBodyAnchor(anchor: Vector2): undefined
  SetOtherBodyAnchor(anchor: Vector2): undefined
  SetFrequencyHz(frequencyHz: number): undefined
  SetDampingRatio(dampingRatio: number): undefined
  SetLength(length: number): undefined
  GetOwnerBodyAnchor(): Vector2
  GetOtherBodyAnchor(): Vector2
  GetFrequencyHz(): number
  GetDampingRatio(): number
  GetLength(): number
}
export declare const ConstraintDistance2D: {}
export interface ConstraintFriction2D extends Omit<
  Constraint2D,
  | 'anchor'
  | 'maxForce'
  | 'maxTorque'
  | 'SetAnchor'
  | 'SetMaxForce'
  | 'SetMaxTorque'
  | 'GetAnchor'
  | 'GetMaxForce'
  | 'GetMaxTorque'
> {
  anchor: Vector2
  maxForce: number
  maxTorque: number
  SetAnchor(anchor: Vector2): undefined
  SetMaxForce(maxForce: number): undefined
  SetMaxTorque(maxTorque: number): undefined
  GetAnchor(): Vector2
  GetMaxForce(): number
  GetMaxTorque(): number
}
export declare const ConstraintFriction2D: {}
export interface ConstraintGear2D extends Omit<
  Constraint2D,
  | 'ownerConstraint'
  | 'otherConstraint'
  | 'ratio'
  | 'SetOwnerConstraint'
  | 'SetOtherConstraint'
  | 'SetRatio'
  | 'GetOwnerConstraint'
  | 'GetOtherConstraint'
  | 'GetRatio'
> {
  ownerConstraint: Constraint2D
  otherConstraint: Constraint2D
  ratio: number
  SetOwnerConstraint(constraint: Constraint2D): undefined
  SetOtherConstraint(constraint: Constraint2D): undefined
  SetRatio(ratio: number): undefined
  GetOwnerConstraint(): Constraint2D
  GetOtherConstraint(): Constraint2D
  GetRatio(): number
}
export declare const ConstraintGear2D: {}
export interface ConstraintMotor2D extends Omit<
  Constraint2D,
  | 'linearOffset'
  | 'angularOffset'
  | 'maxForce'
  | 'maxTorque'
  | 'correctionFactor'
  | 'SetLinearOffset'
  | 'SetAngularOffset'
  | 'SetMaxForce'
  | 'SetMaxTorque'
  | 'SetCorrectionFactor'
  | 'GetLinearOffset'
  | 'GetAngularOffset'
  | 'GetMaxForce'
  | 'GetMaxTorque'
  | 'GetCorrectionFactor'
> {
  linearOffset: Vector2
  angularOffset: number
  maxForce: number
  maxTorque: number
  correctionFactor: number
  SetLinearOffset(linearOffset: Vector2): undefined
  SetAngularOffset(angularOffset: number): undefined
  SetMaxForce(maxForce: number): undefined
  SetMaxTorque(maxTorque: number): undefined
  SetCorrectionFactor(correctionFactor: number): undefined
  GetLinearOffset(): Vector2
  GetAngularOffset(): number
  GetMaxForce(): number
  GetMaxTorque(): number
  GetCorrectionFactor(): number
}
export declare const ConstraintMotor2D: {}
export interface ConstraintMouse2D extends Omit<
  Constraint2D,
  | 'target'
  | 'maxForce'
  | 'frequencyHz'
  | 'dampingRatio'
  | 'SetTarget'
  | 'SetMaxForce'
  | 'SetFrequencyHz'
  | 'SetDampingRatio'
  | 'GetTarget'
  | 'GetMaxForce'
  | 'GetFrequencyHz'
  | 'GetDampingRatio'
> {
  target: Vector2
  maxForce: number
  frequencyHz: number
  dampingRatio: number
  SetTarget(target: Vector2): undefined
  SetMaxForce(maxForce: number): undefined
  SetFrequencyHz(frequencyHz: number): undefined
  SetDampingRatio(dampingRatio: number): undefined
  GetTarget(): Vector2
  GetMaxForce(): number
  GetFrequencyHz(): number
  GetDampingRatio(): number
}
export declare const ConstraintMouse2D: {}
export interface ConstraintPrismatic2D extends Omit<
  Constraint2D,
  | 'anchor'
  | 'axis'
  | 'enableLimit'
  | 'lowerTranslation'
  | 'upperTranslation'
  | 'enableMotor'
  | 'maxMotorForce'
  | 'motorSpeed'
  | 'SetAnchor'
  | 'SetAxis'
  | 'SetEnableLimit'
  | 'SetLowerTranslation'
  | 'SetUpperTranslation'
  | 'SetEnableMotor'
  | 'SetMaxMotorForce'
  | 'SetMotorSpeed'
  | 'GetAnchor'
  | 'GetAxis'
  | 'GetEnableLimit'
  | 'GetLowerTranslation'
  | 'GetUpperTranslation'
  | 'GetEnableMotor'
  | 'GetMaxMotorForce'
  | 'GetMotorSpeed'
> {
  anchor: Vector2
  axis: Vector2
  enableLimit: boolean
  lowerTranslation: number
  upperTranslation: number
  enableMotor: boolean
  maxMotorForce: number
  motorSpeed: number
  SetAnchor(anchor: Vector2): undefined
  SetAxis(axis: Vector2): undefined
  SetEnableLimit(enableLimit: boolean): undefined
  SetLowerTranslation(lowerTranslation: number): undefined
  SetUpperTranslation(upperTranslation: number): undefined
  SetEnableMotor(enableMotor: boolean): undefined
  SetMaxMotorForce(maxMotorForce: number): undefined
  SetMotorSpeed(motorSpeed: number): undefined
  GetAnchor(): Vector2
  GetAxis(): Vector2
  GetEnableLimit(): boolean
  GetLowerTranslation(): number
  GetUpperTranslation(): number
  GetEnableMotor(): boolean
  GetMaxMotorForce(): number
  GetMotorSpeed(): number
}
export declare const ConstraintPrismatic2D: {}
export interface ConstraintPulley2D extends Omit<
  Constraint2D,
  | 'ownerBodyGroundAnchor'
  | 'otherBodyGroundAnchor'
  | 'ownerBodyAnchor'
  | 'otherBodyAnchor'
  | 'ratio'
  | 'SetOwnerBodyGroundAnchor'
  | 'SetOtherBodyGroundAnchor'
  | 'SetOwnerBodyAnchor'
  | 'SetOtherBodyAnchor'
  | 'SetRatio'
  | 'GetOwnerBodyGroundAnchor'
  | 'GetOtherBodyGroundAnchor'
  | 'GetOwnerBodyAnchor'
  | 'GetOtherBodyAnchor'
  | 'GetRatio'
> {
  ownerBodyGroundAnchor: Vector2
  otherBodyGroundAnchor: Vector2
  ownerBodyAnchor: Vector2
  otherBodyAnchor: Vector2
  ratio: number
  SetOwnerBodyGroundAnchor(groundAnchor: Vector2): undefined
  SetOtherBodyGroundAnchor(groundAnchor: Vector2): undefined
  SetOwnerBodyAnchor(anchor: Vector2): undefined
  SetOtherBodyAnchor(anchor: Vector2): undefined
  SetRatio(ratio: number): undefined
  GetOwnerBodyGroundAnchor(): Vector2
  GetOtherBodyGroundAnchor(): Vector2
  GetOwnerBodyAnchor(): Vector2
  GetOtherBodyAnchor(): Vector2
  GetRatio(): number
}
export declare const ConstraintPulley2D: {}
export interface ConstraintRevolute2D extends Omit<
  Constraint2D,
  | 'anchor'
  | 'enableLimit'
  | 'lowerAngle'
  | 'upperAngle'
  | 'enableMotor'
  | 'motorSpeed'
  | 'maxMotorTorque'
  | 'SetAnchor'
  | 'SetEnableLimit'
  | 'SetLowerAngle'
  | 'SetUpperAngle'
  | 'SetEnableMotor'
  | 'SetMotorSpeed'
  | 'SetMaxMotorTorque'
  | 'GetAnchor'
  | 'GetEnableLimit'
  | 'GetLowerAngle'
  | 'GetUpperAngle'
  | 'GetEnableMotor'
  | 'GetMotorSpeed'
  | 'GetMaxMotorTorque'
> {
  anchor: Vector2
  enableLimit: boolean
  lowerAngle: number
  upperAngle: number
  enableMotor: boolean
  motorSpeed: number
  maxMotorTorque: number
  SetAnchor(anchor: Vector2): undefined
  SetEnableLimit(enableLimit: boolean): undefined
  SetLowerAngle(lowerAngle: number): undefined
  SetUpperAngle(upperAngle: number): undefined
  SetEnableMotor(enableMotor: boolean): undefined
  SetMotorSpeed(motorSpeed: number): undefined
  SetMaxMotorTorque(maxMotorTorque: number): undefined
  GetAnchor(): Vector2
  GetEnableLimit(): boolean
  GetLowerAngle(): number
  GetUpperAngle(): number
  GetEnableMotor(): boolean
  GetMotorSpeed(): number
  GetMaxMotorTorque(): number
}
export declare const ConstraintRevolute2D: {}
export interface ConstraintRope2D extends Omit<
  Constraint2D,
  | 'ownerBodyAnchor'
  | 'otherBodyAnchor'
  | 'maxLength'
  | 'SetOwnerBodyAnchor'
  | 'SetOtherBodyAnchor'
  | 'SetMaxLength'
  | 'GetOwnerBodyAnchor'
  | 'GetOtherBodyAnchor'
  | 'GetMaxLength'
> {
  ownerBodyAnchor: Vector2
  otherBodyAnchor: Vector2
  maxLength: number
  SetOwnerBodyAnchor(anchor: Vector2): undefined
  SetOtherBodyAnchor(anchor: Vector2): undefined
  SetMaxLength(maxLength: number): undefined
  GetOwnerBodyAnchor(): Vector2
  GetOtherBodyAnchor(): Vector2
  GetMaxLength(): number
}
export declare const ConstraintRope2D: {}
export interface ConstraintWeld2D extends Omit<
  Constraint2D,
  | 'anchor'
  | 'frequencyHz'
  | 'dampingRatio'
  | 'SetAnchor'
  | 'SetFrequencyHz'
  | 'SetDampingRatio'
  | 'GetAnchor'
  | 'GetFrequencyHz'
  | 'GetDampingRatio'
> {
  anchor: Vector2
  frequencyHz: number
  dampingRatio: number
  SetAnchor(anchor: Vector2): undefined
  SetFrequencyHz(frequencyHz: number): undefined
  SetDampingRatio(dampingRatio: number): undefined
  GetAnchor(): Vector2
  GetFrequencyHz(): number
  GetDampingRatio(): number
}
export declare const ConstraintWeld2D: {}
export interface ConstraintWheel2D extends Omit<
  Constraint2D,
  | 'anchor'
  | 'axis'
  | 'enableMotor'
  | 'maxMotorTorque'
  | 'motorSpeed'
  | 'frequencyHz'
  | 'dampingRatio'
  | 'SetAnchor'
  | 'SetAxis'
  | 'SetEnableMotor'
  | 'SetMaxMotorTorque'
  | 'SetMotorSpeed'
  | 'SetFrequencyHz'
  | 'SetDampingRatio'
  | 'GetAnchor'
  | 'GetAxis'
  | 'GetEnableMotor'
  | 'GetMaxMotorTorque'
  | 'GetMotorSpeed'
  | 'GetFrequencyHz'
  | 'GetDampingRatio'
> {
  anchor: Vector2
  axis: Vector2
  enableMotor: boolean
  maxMotorTorque: number
  motorSpeed: number
  frequencyHz: number
  dampingRatio: number
  SetAnchor(anchor: Vector2): undefined
  SetAxis(axis: Vector2): undefined
  SetEnableMotor(enableMotor: boolean): undefined
  SetMaxMotorTorque(maxMotorTorque: number): undefined
  SetMotorSpeed(motorSpeed: number): undefined
  SetFrequencyHz(frequencyHz: number): undefined
  SetDampingRatio(dampingRatio: number): undefined
  GetAnchor(): Vector2
  GetAxis(): Vector2
  GetEnableMotor(): boolean
  GetMaxMotorTorque(): number
  GetMotorSpeed(): number
  GetFrequencyHz(): number
  GetDampingRatio(): number
}
export declare const ConstraintWheel2D: {}
export interface Context {
  GetEventSender(): Object
  GetEventHandler(): EventHandler
  GetTypeName(objectType: StringHash | string): string
}
export declare const Context: {}
export declare function GetContext(): Context
export declare function GetEventSender(): Object
export declare const context: Context
export declare const eventSender: EventSender
export declare const eventHandler: EventHandler
export interface Controls {
  buttons: number
  yaw: number
  pitch: number
  extraData: VariantMap
  Reset(): undefined
  Set(buttons: number, down?: boolean): undefined
  IsDown(button: number): boolean
  IsPressed(button: number, previousControls: Controls): boolean
}
export declare const Controls: { (): Controls; 'new'(): Controls }
export type CrowdAgentRequestedTarget = number
export declare const CA_REQUESTEDTARGET_NONE: CrowdAgentRequestedTarget
export declare const CA_REQUESTEDTARGET_POSITION: CrowdAgentRequestedTarget
export declare const CA_REQUESTEDTARGET_VELOCITY: CrowdAgentRequestedTarget
export type CrowdAgentTargetState = number
export declare const CA_TARGET_NONE: CrowdAgentTargetState
export declare const CA_TARGET_FAILED: CrowdAgentTargetState
export declare const CA_TARGET_VALID: CrowdAgentTargetState
export declare const CA_TARGET_REQUESTING: CrowdAgentTargetState
export declare const CA_TARGET_WAITINGFORQUEUE: CrowdAgentTargetState
export declare const CA_TARGET_WAITINGFORPATH: CrowdAgentTargetState
export declare const CA_TARGET_VELOCITY: CrowdAgentTargetState
export type CrowdAgentState = number
export declare const CA_STATE_INVALID: CrowdAgentState
export declare const CA_STATE_WALKING: CrowdAgentState
export declare const CA_STATE_OFFMESH: CrowdAgentState
export type NavigationQuality = number
export declare const NAVIGATIONQUALITY_LOW: NavigationQuality
export declare const NAVIGATIONQUALITY_MEDIUM: NavigationQuality
export declare const NAVIGATIONQUALITY_HIGH: NavigationQuality
export type NavigationPushiness = number
export declare const NAVIGATIONPUSHINESS_LOW: NavigationPushiness
export declare const NAVIGATIONPUSHINESS_MEDIUM: NavigationPushiness
export declare const NAVIGATIONPUSHINESS_HIGH: NavigationPushiness
export declare const NAVIGATIONPUSHINESS_NONE: NavigationPushiness
export interface CrowdAgent extends Omit<
  Component,
  | 'targetPosition'
  | 'targetVelocity'
  | 'updateNodePosition'
  | 'maxAccel'
  | 'maxSpeed'
  | 'radius'
  | 'height'
  | 'queryFilterType'
  | 'obstacleAvoidanceType'
  | 'navigationQuality'
  | 'navigationPushiness'
  | 'position'
  | 'desiredVelocity'
  | 'actualVelocity'
  | 'requestedTargetType'
  | 'agentState'
  | 'targetState'
  | 'requestedTarget'
  | 'arrived'
  | 'inCrowd'
  | 'DrawDebugGeometry'
  | 'SetTargetPosition'
  | 'SetTargetVelocity'
  | 'ResetTarget'
  | 'SetUpdateNodePosition'
  | 'SetMaxAccel'
  | 'SetMaxSpeed'
  | 'SetRadius'
  | 'SetHeight'
  | 'SetQueryFilterType'
  | 'SetObstacleAvoidanceType'
  | 'SetNavigationQuality'
  | 'SetNavigationPushiness'
  | 'GetPosition'
  | 'GetDesiredVelocity'
  | 'GetActualVelocity'
  | 'GetTargetPosition'
  | 'GetTargetVelocity'
  | 'GetRequestedTargetType'
  | 'GetAgentState'
  | 'GetTargetState'
  | 'GetUpdateNodePosition'
  | 'GetMaxAccel'
  | 'GetMaxSpeed'
  | 'GetRadius'
  | 'GetHeight'
  | 'GetQueryFilterType'
  | 'GetObstacleAvoidanceType'
  | 'GetNavigationQuality'
  | 'GetNavigationPushiness'
  | 'HasRequestedTarget'
  | 'HasArrived'
  | 'IsInCrowd'
> {
  targetPosition: Vector3
  targetVelocity: Vector3
  updateNodePosition: boolean
  maxAccel: number
  maxSpeed: number
  radius: number
  height: number
  queryFilterType: number
  obstacleAvoidanceType: number
  navigationQuality: NavigationQuality
  navigationPushiness: NavigationPushiness
  position: Vector3
  desiredVelocity: Vector3
  actualVelocity: Vector3
  requestedTargetType: CrowdAgentRequestedTarget
  agentState: CrowdAgentState
  targetState: CrowdAgentTargetState
  requestedTarget: boolean
  arrived: boolean
  inCrowd: boolean
  DrawDebugGeometry(depthTest: boolean): undefined
  SetTargetPosition(position: Vector3): undefined
  SetTargetVelocity(velocity: Vector3): undefined
  ResetTarget(): undefined
  SetUpdateNodePosition(unodepos: boolean): undefined
  SetMaxAccel(maxAccel: number): undefined
  SetMaxSpeed(maxSpeed: number): undefined
  SetRadius(radius: number): undefined
  SetHeight(height: number): undefined
  SetQueryFilterType(queryFilterType: number): undefined
  SetObstacleAvoidanceType(obstacleOvoidanceType: number): undefined
  SetNavigationQuality(val: NavigationQuality): undefined
  SetNavigationPushiness(val: NavigationPushiness): undefined
  GetPosition(): Vector3
  GetDesiredVelocity(): Vector3
  GetActualVelocity(): Vector3
  GetTargetPosition(): Vector3
  GetTargetVelocity(): Vector3
  GetRequestedTargetType(): CrowdAgentRequestedTarget
  GetAgentState(): CrowdAgentState
  GetTargetState(): CrowdAgentTargetState
  GetUpdateNodePosition(): boolean
  GetMaxAccel(): number
  GetMaxSpeed(): number
  GetRadius(): number
  GetHeight(): number
  GetQueryFilterType(): number
  GetObstacleAvoidanceType(): number
  GetNavigationQuality(): NavigationQuality
  GetNavigationPushiness(): NavigationPushiness
  HasRequestedTarget(): boolean
  HasArrived(): boolean
  IsInCrowd(): boolean
}
export declare const CrowdAgent: {}
export interface CrowdManager extends Omit<
  Component,
  | 'maxAgents'
  | 'maxAgentRadius'
  | 'navigationMesh'
  | 'DrawDebugGeometry'
  | 'SetCrowdTarget'
  | 'SetCrowdVelocity'
  | 'ResetCrowdTarget'
  | 'SetMaxAgents'
  | 'SetMaxAgentRadius'
  | 'SetNavigationMesh'
  | 'SetIncludeFlags'
  | 'SetExcludeFlags'
  | 'SetAreaCost'
  | 'SetObstacleAvoidanceParams'
  | 'GetAgents'
  | 'FindNearestPoint'
  | 'MoveAlongSurface'
  | 'FindPath'
  | 'GetRandomPoint'
  | 'GetRandomPointInCircle'
  | 'GetDistanceToWall'
  | 'Raycast'
  | 'GetMaxAgents'
  | 'GetMaxAgentRadius'
  | 'GetNavigationMesh'
  | 'GetNumQueryFilterTypes'
  | 'GetNumAreas'
  | 'GetIncludeFlags'
  | 'GetExcludeFlags'
  | 'GetAreaCost'
  | 'GetNumObstacleAvoidanceTypes'
  | 'GetObstacleAvoidanceParams'
> {
  maxAgents: number
  maxAgentRadius: number
  navigationMesh: NavigationMesh
  DrawDebugGeometry(depthTest: boolean): undefined
  SetCrowdTarget(position: Vector3, node?: Node): undefined
  SetCrowdVelocity(velocity: Vector3, node?: Node): undefined
  ResetCrowdTarget(node?: Node): undefined
  SetMaxAgents(agentCt: number): undefined
  SetMaxAgentRadius(maxAgentRadius: number): undefined
  SetNavigationMesh(navMesh: NavigationMesh): undefined
  SetIncludeFlags(queryFilterType: number, flags: number): undefined
  SetExcludeFlags(queryFilterType: number, flags: number): undefined
  SetAreaCost(queryFilterType: number, areaID: number, cost: number): undefined
  SetObstacleAvoidanceParams(
    obstacleAvoidanceType: number,
    params: CrowdObstacleAvoidanceParams,
  ): undefined
  GetAgents(node?: Node, inCrowdFilter?: boolean): ReadonlyArray<CrowdAgent>
  FindNearestPoint(point: Vector3, queryFilterType: number): Vector3
  MoveAlongSurface(
    start: Vector3,
    end_1: Vector3,
    queryFilterType: number,
    maxVisited?: number,
  ): Vector3
  FindPath(start: Vector3, end_1: Vector3, queryFilterType: number): ReadonlyArray<Vector3>
  GetRandomPoint(queryFilterType: number): Vector3
  GetRandomPointInCircle(center: Vector3, radius: number, queryFilterType: number): Vector3
  GetDistanceToWall(
    point: Vector3,
    radius: number,
    queryFilterType: number,
    hitPos?: Vector3,
    hitNormal?: Vector3,
  ): number
  Raycast(start: Vector3, end_1: Vector3, queryFilterType: number, hitNormal?: Vector3): Vector3
  GetMaxAgents(): number
  GetMaxAgentRadius(): number
  GetNavigationMesh(): NavigationMesh
  GetNumQueryFilterTypes(): number
  GetNumAreas(queryFilterType: number): number
  GetIncludeFlags(queryFilterType: number): number
  GetExcludeFlags(queryFilterType: number): number
  GetAreaCost(queryFilterType: number, areaID: number): number
  GetNumObstacleAvoidanceTypes(): number
  GetObstacleAvoidanceParams(obstacleAvoidanceType: number): CrowdObstacleAvoidanceParams
}
export declare const CrowdManager: {}
export type CursorShape = number
export declare const CS_NORMAL: CursorShape
export declare const CS_IBEAM: CursorShape
export declare const CS_CROSS: CursorShape
export declare const CS_RESIZEVERTICAL: CursorShape
export declare const CS_RESIZEDIAGONAL_TOPRIGHT: CursorShape
export declare const CS_RESIZEHORIZONTAL: CursorShape
export declare const CS_RESIZEDIAGONAL_TOPLEFT: CursorShape
export declare const CS_RESIZE_ALL: CursorShape
export declare const CS_ACCEPTDROP: CursorShape
export declare const CS_REJECTDROP: CursorShape
export declare const CS_BUSY: CursorShape
export declare const CS_BUSY_ARROW: CursorShape
export declare const CS_MAX_SHAPES: CursorShape
export interface Cursor extends Omit<
  BorderImage,
  | 'shape'
  | 'useSystemShapes'
  | 'DefineShape'
  | 'DefineShape'
  | 'SetShape'
  | 'SetShape'
  | 'SetUseSystemShapes'
  | 'GetShape'
  | 'GetUseSystemShapes'
> {
  shape: string
  useSystemShapes: boolean
  DefineShape(shape: string, image: Image, imageRect: IntRect, hotSpot: IntVector2): undefined
  DefineShape(shape: CursorShape, image: Image, imageRect: IntRect, hotSpot: IntVector2): undefined
  SetShape(shape: CursorShape): undefined
  SetShape(shape: string): undefined
  SetUseSystemShapes(enable: boolean): undefined
  GetShape(): string
  GetUseSystemShapes(): boolean
}
export declare const Cursor: { (): Cursor; 'new'(): Cursor }
export interface CustomGeometryVertex {
  position: Vector3
  normal: Vector3
  color: number
  texCoord: Vector2
  tangent: Vector4
}
export declare const CustomGeometryVertex: {}
export interface CustomGeometry extends Omit<
  Drawable,
  | 'material'
  | 'numGeometries'
  | 'dynamic'
  | 'useInstanceColor'
  | 'instanceColor'
  | 'useInstanceCustomData'
  | 'instanceCustomData'
  | 'Clear'
  | 'SetNumGeometries'
  | 'SetDynamic'
  | 'BeginGeometry'
  | 'DefineVertex'
  | 'DefineNormal'
  | 'DefineTangent'
  | 'DefineColor'
  | 'DefineTexCoord'
  | 'DefineGeometry'
  | 'GenerateTangents'
  | 'Commit'
  | 'SetMaterial'
  | 'SetMaterial'
  | 'GetNumGeometries'
  | 'GetNumVertices'
  | 'FillModel'
  | 'IsDynamic'
  | 'GetMaterial'
  | 'GetVertex'
  | 'SetInstanceColor'
  | 'GetInstanceColor'
  | 'SetInstanceCustomData'
  | 'GetInstanceCustomData'
> {
  material: Material
  numGeometries: number
  dynamic: boolean
  useInstanceColor: boolean
  instanceColor: Color
  useInstanceCustomData: boolean
  instanceCustomData: Vector4
  Clear(): undefined
  SetNumGeometries(num: number): undefined
  SetDynamic(enable: boolean): undefined
  BeginGeometry(index: number, type: PrimitiveType): undefined
  DefineVertex(position: Vector3): undefined
  DefineNormal(normal: Vector3): undefined
  DefineTangent(tangent: Vector4): undefined
  DefineColor(color: Color): undefined
  DefineTexCoord(texCoord: Vector2): undefined
  DefineGeometry(
    index: number,
    type: PrimitiveType,
    numVertices: number,
    hasNormals: boolean,
    hasColors: boolean,
    hasTexCoords: boolean,
    hasTangents: boolean,
  ): undefined
  GenerateTangents(): boolean
  Commit(): undefined
  SetMaterial(material: Material): undefined
  SetMaterial(index: number, material: Material): boolean
  GetNumGeometries(): number
  GetNumVertices(index: number): number
  FillModel(model: Model): boolean
  IsDynamic(): boolean
  GetMaterial(index?: number): Material
  GetVertex(geometryIndex: number, vertexNum: number): CustomGeometryVertex
  SetInstanceColor(color: Color): undefined
  GetInstanceColor(): Color
  SetInstanceCustomData(data: Vector4): undefined
  GetInstanceCustomData(): Vector4
}
export declare const CustomGeometry: {}
export type DBAPI = number
export declare const DBAPI_SQLITE: DBAPI
export declare const DBAPI_ODBC: DBAPI
export interface Database extends Omit<
  Object,
  'pooling' | 'poolSize' | 'Connect' | 'Disconnect' | 'IsPooling' | 'GetPoolSize' | 'SetPoolSize'
> {
  pooling: boolean
  poolSize: number
  Connect(connectionString: string): DbConnection
  Disconnect(connection: DbConnection): undefined
  IsPooling(): boolean
  GetPoolSize(): number
  SetPoolSize(poolSize: number): undefined
}
export declare const Database: {}
export declare function GetDBAPI(): DBAPI
export declare function GetDatabase(): Database
export declare const database: Database
export interface DbConnection extends Omit<
  Object,
  'connectionString' | 'connected' | 'Finalize' | 'Execute' | 'GetConnectionString' | 'IsConnected'
> {
  connectionString: string
  connected: boolean
  Finalize(): undefined
  Execute(sql: string, useCursorEvent?: boolean): DbResult
  GetConnectionString(): string
  IsConnected(): boolean
}
export declare const DbConnection: {}
export interface DbResult {
  numColumns: number
  numRows: number
  numAffectedRows: number
  GetNumColumns(): number
  GetNumRows(): number
  GetNumAffectedRows(): number
}
export declare const DbResult: {}
export interface DebugHud extends Omit<
  Object,
  | 'defaultStyle'
  | 'statsText'
  | 'modeText'
  | 'profilerText'
  | 'mode'
  | 'profilerMaxDepth'
  | 'profilerInterval'
  | 'useRendererStats'
  | 'Update'
  | 'SetDefaultStyle'
  | 'SetMode'
  | 'SetProfilerMaxDepth'
  | 'SetProfilerInterval'
  | 'SetUseRendererStats'
  | 'Toggle'
  | 'ToggleAll'
  | 'GetDefaultStyle'
  | 'GetStatsText'
  | 'GetModeText'
  | 'GetProfilerText'
  | 'GetMode'
  | 'GetProfilerMaxDepth'
  | 'GetProfilerInterval'
  | 'GetUseRendererStats'
  | 'SetAppStats'
  | 'SetAppStats'
  | 'ResetAppStats'
  | 'ClearAppStats'
> {
  defaultStyle: XMLFile
  statsText: Text
  modeText: Text
  profilerText: Text
  mode: number
  profilerMaxDepth: number
  profilerInterval: number
  useRendererStats: boolean
  Update(): undefined
  SetDefaultStyle(style: XMLFile): undefined
  SetMode(mode: number): undefined
  SetProfilerMaxDepth(depth: number): undefined
  SetProfilerInterval(interval: number): undefined
  SetUseRendererStats(enable: boolean): undefined
  Toggle(mode: number): undefined
  ToggleAll(): undefined
  GetDefaultStyle(): XMLFile
  GetStatsText(): Text
  GetModeText(): Text
  GetProfilerText(): Text
  GetMode(): number
  GetProfilerMaxDepth(): number
  GetProfilerInterval(): number
  GetUseRendererStats(): boolean
  SetAppStats(label: string, stats: VariantInput): undefined
  SetAppStats(label: string, stats: string): undefined
  ResetAppStats(label: string): boolean
  ClearAppStats(): undefined
}
export declare const DebugHud: {}
export declare function GetDebugHud(): DebugHud
export declare const DEBUGHUD_SHOW_NONE: number
export declare const DEBUGHUD_SHOW_STATS: number
export declare const DEBUGHUD_SHOW_MODE: number
export declare const DEBUGHUD_SHOW_PROFILER: number
export declare const DEBUGHUD_SHOW_MEMORY: number
export declare const DEBUGHUD_SHOW_EVENTPROFILER: number
export declare const DEBUGHUD_SHOW_ALL: number
export declare const debugHud: DebugHud
export interface DebugRenderer extends Omit<
  Component,
  | 'lineAntiAlias'
  | 'view'
  | 'projection'
  | 'frustum'
  | 'SetLineAntiAlias'
  | 'SetView'
  | 'AddLine'
  | 'AddLine'
  | 'AddTriangle'
  | 'AddTriangle'
  | 'AddPolygon'
  | 'AddPolygon'
  | 'AddNode'
  | 'AddBoundingBox'
  | 'AddBoundingBox'
  | 'AddFrustum'
  | 'AddPolyhedron'
  | 'AddSphere'
  | 'AddSphereSector'
  | 'AddSkeleton'
  | 'AddCircle'
  | 'AddCross'
  | 'AddQuad'
  | 'Render'
  | 'GetLineAntiAlias'
  | 'GetView'
  | 'GetProjection'
  | 'GetFrustum'
  | 'IsInside'
> {
  lineAntiAlias: boolean
  view: Matrix3x4
  projection: Matrix4
  frustum: Frustum
  SetLineAntiAlias(enable: boolean): undefined
  SetView(camera: Camera): undefined
  AddLine(start: Vector3, end_1: Vector3, color: Color, depthTest?: boolean): undefined
  AddLine(start: Vector3, end_1: Vector3, color: number, depthTest?: boolean): undefined
  AddTriangle(v1: Vector3, v2: Vector3, v3: Vector3, color: Color, depthTest?: boolean): undefined
  AddTriangle(v1: Vector3, v2: Vector3, v3: Vector3, color: number, depthTest?: boolean): undefined
  AddPolygon(
    v1: Vector3,
    v2: Vector3,
    v3: Vector3,
    v4: Vector3,
    color: Color,
    depthTest?: boolean,
  ): undefined
  AddPolygon(
    v1: Vector3,
    v2: Vector3,
    v3: Vector3,
    v4: Vector3,
    color: number,
    depthTest?: boolean,
  ): undefined
  AddNode(node: Node, scale?: number, depthTest?: boolean): undefined
  AddBoundingBox(box: BoundingBox, color: Color, depthTest?: boolean, solid?: boolean): undefined
  AddBoundingBox(
    box: BoundingBox,
    transform: Matrix3x4,
    color: Color,
    depthTest?: boolean,
    solid?: boolean,
  ): undefined
  AddFrustum(frustum: Frustum, color: Color, depthTest?: boolean): undefined
  AddPolyhedron(poly: Polyhedron, color: Color, depthTest?: boolean): undefined
  AddSphere(sphere: Sphere, color: Color, depthTest?: boolean): undefined
  AddSphereSector(
    sphere: Sphere,
    rotation: Quaternion,
    angle: number,
    drawLines: boolean,
    color: Color,
    depthTest?: boolean,
  ): undefined
  AddSkeleton(skeleton: Skeleton, color: Color, depthTest?: boolean): undefined
  AddCircle(
    center: Vector3,
    normal: Vector3,
    radius: number,
    color: Color,
    steps?: number,
    depthTest?: boolean,
  ): undefined
  AddCross(center: Vector3, size: number, color: Color, depthTest?: boolean): undefined
  AddQuad(
    center: Vector3,
    width: number,
    height: number,
    color: Color,
    depthTest?: boolean,
  ): undefined
  Render(): undefined
  GetLineAntiAlias(): boolean
  GetView(): Matrix3x4
  GetProjection(): Matrix4
  GetFrustum(): Frustum
  IsInside(box: BoundingBox): boolean
}
export declare const DebugRenderer: {}
export interface DecalSet extends Omit<
  Drawable,
  | 'material'
  | 'numDecals'
  | 'numVertices'
  | 'numIndices'
  | 'maxVertices'
  | 'maxIndices'
  | 'optimizeBufferSize'
  | 'SetMaterial'
  | 'SetMaxVertices'
  | 'SetMaxIndices'
  | 'SetOptimizeBufferSize'
  | 'AddDecal'
  | 'RemoveDecals'
  | 'RemoveAllDecals'
  | 'GetMaterial'
  | 'GetNumDecals'
  | 'GetNumVertices'
  | 'GetNumIndices'
  | 'GetMaxVertices'
  | 'GetMaxIndices'
  | 'GetOptimizeBufferSize'
> {
  material: Material
  numDecals: number
  numVertices: number
  numIndices: number
  maxVertices: number
  maxIndices: number
  optimizeBufferSize: boolean
  SetMaterial(material: Material): undefined
  SetMaxVertices(num: number): undefined
  SetMaxIndices(num: number): undefined
  SetOptimizeBufferSize(enable: boolean): undefined
  AddDecal(
    target: Drawable,
    worldPosition: Vector3,
    worldRotation: Quaternion,
    size: number,
    aspectRatio: number,
    depth: number,
    topLeftUV: Vector2,
    bottomRightUV: Vector2,
    timeToLive?: number,
    normalCutoff?: number,
    subGeometry?: number,
  ): boolean
  RemoveDecals(num: number): undefined
  RemoveAllDecals(): undefined
  GetMaterial(): Material
  GetNumDecals(): number
  GetNumVertices(): number
  GetNumIndices(): number
  GetMaxVertices(): number
  GetMaxIndices(): number
  GetOptimizeBufferSize(): boolean
}
export declare const DecalSet: {}
export type DOFQuality = number
export declare const DOF_QUALITY_LOW: DOFQuality
export declare const DOF_QUALITY_MEDIUM: DOFQuality
export declare const DOF_QUALITY_HIGH: DOFQuality
export interface DepthOfField extends Omit<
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
export declare const DepthOfField: {}
export interface Deserializer {
  name: string
  checksum: number
  position: number
  size: number
  eof: boolean
  Read(size: number): VectorBuffer
  Seek(position: number): number
  SeekRelative(delta: number): number
  GetName(): string
  GetChecksum(): number
  GetPosition(): number
  Tell(): number
  GetSize(): number
  IsEof(): boolean
  ReadInt(): number
  ReadInt64(): number
  ReadShort(): number
  ReadByte(): number
  ReadUInt(): number
  ReadUInt64(): number
  ReadUShort(): number
  ReadUByte(): number
  ReadBool(): boolean
  ReadFloat(): number
  ReadDouble(): number
  ReadIntRect(): IntRect
  ReadIntVector2(): IntVector2
  ReadIntVector3(): IntVector3
  ReadRect(): Rect
  ReadVector2(): Vector2
  ReadVector3(): Vector3
  ReadPackedVector3(maxAbsCoord: number): Vector3
  ReadVector4(): Vector4
  ReadQuaternion(): Quaternion
  ReadPackedQuaternion(): Quaternion
  ReadMatrix3(): Matrix3
  ReadMatrix3x4(): Matrix3x4
  ReadMatrix4(): Matrix4
  ReadColor(): Color
  ReadBoundingBox(): BoundingBox
  ReadString(): string
  ReadFileID(): string
  ReadStringHash(): StringHash | string
  ReadBuffer(): VectorBuffer
  ReadResourceRef(): ResourceRef
  ReadResourceRefList(): ResourceRefList
  ReadVariant(): Variant
  ReadVariant(type: VariantType): Variant
  ReadVariantVector(): VariantVector
  ReadVariantMap(): VariantMap
  ReadVLE(): number
  ReadNetID(): number
  ReadLine(): string
}
export declare const Deserializer: {}
export type DownloadTaskState = number
export declare const DOWNLOAD_PENDING: DownloadTaskState
export declare const DOWNLOAD_DOWNLOADING: DownloadTaskState
export declare const DOWNLOAD_COMPLETED: DownloadTaskState
export declare const DOWNLOAD_FAILED: DownloadTaskState
export declare const DOWNLOAD_CANCELLED: DownloadTaskState
export type DownloadPriority = number
export declare const DOWNLOAD_PRIORITY_LOW: DownloadPriority
export declare const DOWNLOAD_PRIORITY_NORMAL: DownloadPriority
export declare const DOWNLOAD_PRIORITY_HIGH: DownloadPriority
export declare const DOWNLOAD_PRIORITY_CRITICAL: DownloadPriority
export interface DownloadTask extends Omit<
  RefCounted,
  'state' | 'errorMessage' | 'downloadedBytes' | 'totalBytes' | 'IsSuccess' | 'IsFailed'
> {
  state: DownloadTaskState
  errorMessage: string
  downloadedBytes: number
  totalBytes: number
  IsSuccess(): boolean
  IsFailed(): boolean
}
export declare const DownloadTask: {}
export interface DownloadManager extends Omit<
  Object,
  | 'concurrency'
  | 'maxRetry'
  | 'timeout'
  | 'defaultDirectory'
  | 'compressionEnabled'
  | 'activeCount'
  | 'pendingCount'
  | 'SetConcurrency'
  | 'GetConcurrency'
  | 'SetMaxRetry'
  | 'GetMaxRetry'
  | 'SetTimeout'
  | 'GetTimeout'
  | 'GetDefaultDirectory'
  | 'SetCompressionEnabled'
  | 'GetCompressionEnabled'
  | 'SetStreamThreshold'
  | 'GetStreamThreshold'
  | 'CanResolve'
  | 'DownloadResource'
  | 'DownloadResources'
  | 'CancelResourceTask'
  | 'CancelGroup'
  | 'CancelAll'
  | 'GetResourceTaskState'
  | 'GetActiveCount'
  | 'GetPendingCount'
  | 'SetDownloadObserver'
  | 'ClearDownloadObserver'
> {
  concurrency: number
  maxRetry: number
  timeout: number
  defaultDirectory: string
  compressionEnabled: boolean
  activeCount: number
  pendingCount: number
  SetConcurrency(count: number): undefined
  GetConcurrency(): number
  SetMaxRetry(count: number): undefined
  GetMaxRetry(): number
  SetTimeout(ms: number): undefined
  GetTimeout(): number
  GetDefaultDirectory(): string
  SetCompressionEnabled(enabled: boolean): undefined
  GetCompressionEnabled(): boolean
  SetStreamThreshold(bytes: number): undefined
  GetStreamThreshold(): number
  CanResolve(resourcePath: string): boolean
  DownloadResource(resourcePath: string): undefined
  DownloadResources(resourcePaths: StringVector): number
  CancelResourceTask(resourcePath: string): boolean
  CancelGroup(groupId: number): undefined
  CancelAll(): undefined
  GetResourceTaskState(resourcePath: string): DownloadTaskState
  GetActiveCount(): number
  GetPendingCount(): number
  SetDownloadObserver(): undefined
  ClearDownloadObserver(): undefined
}
export declare const DownloadManager: {}
export declare function GetDownloadManager(): DownloadManager
export interface Drawable extends Omit<
  Component,
  | 'worldBoundingBox'
  | 'drawableFlags'
  | 'drawDistance'
  | 'shadowDistance'
  | 'lodBias'
  | 'viewMask'
  | 'lightMask'
  | 'shadowMask'
  | 'zoneMask'
  | 'maxLights'
  | 'castShadows'
  | 'outlineEnabled'
  | 'outlineColor'
  | 'outlineThickness'
  | 'outlineZBias'
  | 'occluder'
  | 'occludee'
  | 'inView'
  | 'zone'
  | 'SetInstanceShaderParameter'
  | 'SetInstanceShaderParameters'
  | 'GetInstanceShaderParameter'
  | 'ClearInstanceShaderParameter'
  | 'ClearInstanceShaderParameters'
  | 'SetDrawDistance'
  | 'SetShadowDistance'
  | 'SetLodBias'
  | 'SetViewMask'
  | 'SetLightMask'
  | 'SetShadowMask'
  | 'SetZoneMask'
  | 'SetMaxLights'
  | 'SetCastShadows'
  | 'SetOutlineEnabled'
  | 'GetOutlineEnabled'
  | 'SetOutlineColor'
  | 'GetOutlineColor'
  | 'SetOutlineThickness'
  | 'GetOutlineThickness'
  | 'SetOutlineZBias'
  | 'GetOutlineZBias'
  | 'SetOccluder'
  | 'SetOccludee'
  | 'MarkForUpdate'
  | 'MarkShadowContentDirty'
  | 'GetBoundingBox'
  | 'GetWorldBoundingBox'
  | 'GetDrawableFlags'
  | 'GetDrawDistance'
  | 'GetShadowDistance'
  | 'GetLodBias'
  | 'GetViewMask'
  | 'GetLightMask'
  | 'GetShadowMask'
  | 'GetZoneMask'
  | 'GetMaxLights'
  | 'GetCastShadows'
  | 'IsOccluder'
  | 'IsOccludee'
  | 'IsInView'
  | 'IsInView'
  | 'GetZone'
> {
  worldBoundingBox: BoundingBox
  drawableFlags: number
  drawDistance: number
  shadowDistance: number
  lodBias: number
  viewMask: number
  lightMask: number
  shadowMask: number
  zoneMask: number
  maxLights: number
  castShadows: boolean
  outlineEnabled: boolean
  outlineColor: Color
  outlineThickness: number
  outlineZBias: number
  occluder: boolean
  occludee: boolean
  inView: boolean
  zone: Zone
  SetInstanceShaderParameter(
    value: boolean | number | Vector2 | Vector3 | Vector4 | Color | IntVector2 | IntVector3,
    name: string,
  ): undefined
  SetInstanceShaderParameters(
    values: Record<
      string,
      boolean | number | Vector2 | Vector3 | Vector4 | Color | IntVector2 | IntVector3
    >,
  ): undefined
  GetInstanceShaderParameter(name: string): Variant
  ClearInstanceShaderParameter(name: string): undefined
  ClearInstanceShaderParameters(): undefined
  SetDrawDistance(distance: number): undefined
  SetShadowDistance(distance: number): undefined
  SetLodBias(bias: number): undefined
  SetViewMask(mask: number): undefined
  SetLightMask(mask: number): undefined
  SetShadowMask(mask: number): undefined
  SetZoneMask(mask: number): undefined
  SetMaxLights(num: number): undefined
  SetCastShadows(enable: boolean): undefined
  SetOutlineEnabled(enable: boolean): undefined
  GetOutlineEnabled(): boolean
  SetOutlineColor(color: Color): undefined
  GetOutlineColor(): Color
  SetOutlineThickness(thickness: number): undefined
  GetOutlineThickness(): number
  SetOutlineZBias(zBias: number): undefined
  GetOutlineZBias(): number
  SetOccluder(enable: boolean): undefined
  SetOccludee(enable: boolean): undefined
  MarkForUpdate(): undefined
  MarkShadowContentDirty(): undefined
  GetBoundingBox(): BoundingBox
  GetWorldBoundingBox(): BoundingBox
  GetDrawableFlags(): number
  GetDrawDistance(): number
  GetShadowDistance(): number
  GetLodBias(): number
  GetViewMask(): number
  GetLightMask(): number
  GetShadowMask(): number
  GetZoneMask(): number
  GetMaxLights(): number
  GetCastShadows(): boolean
  IsOccluder(): boolean
  IsOccludee(): boolean
  IsInView(): boolean
  IsInView(param0: Camera): boolean
  GetZone(): Zone
}
export declare const Drawable: {}
export declare const DRAWABLE_GEOMETRY: number
export declare const DRAWABLE_STATICMESH: number
export declare const DRAWABLE_SKELETONMESH: number
export declare const DRAWABLE_TERRAIN: number
export declare const DRAWABLE_PARTICLE: number
export declare const DRAWABLE_LIGHT: number
export declare const DRAWABLE_ZONE: number
export declare const DRAWABLE_GEOMETRY2D: number
export declare const DRAWABLE_ANY: number
export declare const DEFAULT_VIEWMASK: number
export declare const DEFAULT_LIGHTMASK: number
export declare const DEFAULT_SHADOWMASK: number
export declare const DEFAULT_ZONEMASK: number
export declare const MAX_VERTEX_LIGHTS: number
export declare const ANIMATION_LOD_BASESCALE: number
export interface Drawable2D extends Omit<
  Drawable,
  'layer' | 'orderInLayer' | 'SetLayer' | 'SetOrderInLayer' | 'GetLayer' | 'GetOrderInLayer'
> {
  layer: number
  orderInLayer: number
  SetLayer(layer: number): undefined
  SetOrderInLayer(orderInLayer: number): undefined
  GetLayer(): number
  GetOrderInLayer(): number
}
export declare const Drawable2D: {}
export declare const PIXEL_SIZE: number
export interface DropDownList extends Omit<
  Menu,
  | 'numItems'
  | 'selection'
  | 'selectedItem'
  | 'listView'
  | 'placeholder'
  | 'placeholderText'
  | 'resizePopup'
  | 'AddItem'
  | 'InsertItem'
  | 'RemoveItem'
  | 'RemoveItem'
  | 'RemoveAllItems'
  | 'SetSelection'
  | 'SetPlaceholderText'
  | 'SetResizePopup'
  | 'GetNumItems'
  | 'GetItem'
  | 'GetItems'
  | 'GetSelection'
  | 'GetSelectedItem'
  | 'GetListView'
  | 'GetPlaceholder'
  | 'GetPlaceholderText'
  | 'GetResizePopup'
> {
  numItems: number
  selection: number
  selectedItem: UIElement
  listView: ListView
  placeholder: UIElement
  placeholderText: string
  resizePopup: boolean
  AddItem(item: UIElement): undefined
  InsertItem(index: number, item: UIElement): undefined
  RemoveItem(item: UIElement): undefined
  RemoveItem(index: number): undefined
  RemoveAllItems(): undefined
  SetSelection(index: number): undefined
  SetPlaceholderText(text: string): undefined
  SetResizePopup(enable: boolean): undefined
  GetNumItems(): number
  GetItem(index: number): UIElement
  GetItems(): ReadonlyArray<UIElement>
  GetSelection(): number
  GetSelectedItem(): UIElement
  GetListView(): ListView
  GetPlaceholder(): UIElement
  GetPlaceholderText(): string
  GetResizePopup(): boolean
}
export declare const DropDownList: { (): DropDownList; 'new'(): DropDownList }
export interface DynamicNavigationMesh extends Omit<
  NavigationMesh,
  | 'drawObstacles'
  | 'maxObstacles'
  | 'maxLayers'
  | 'SetDrawObstacles'
  | 'SetMaxLayers'
  | 'SetMaxObstacles'
  | 'GetDrawObstacles'
  | 'GetMaxLayers'
  | 'GetMaxObstacles'
> {
  drawObstacles: boolean
  maxObstacles: number
  maxLayers: number
  SetDrawObstacles(enable: boolean): undefined
  SetMaxLayers(maxLayers: number): undefined
  SetMaxObstacles(maxObstacles: number): undefined
  GetDrawObstacles(): boolean
  GetMaxLayers(): number
  GetMaxObstacles(): number
}
export declare const DynamicNavigationMesh: {}
export interface Engine extends Omit<
  Object,
  | 'minFps'
  | 'maxFps'
  | 'maxInactiveFps'
  | 'timeStepSmoothing'
  | 'pauseMinimized'
  | 'autoExit'
  | 'initialized'
  | 'exiting'
  | 'headless'
  | 'RunFrame'
  | 'CreateConsole'
  | 'CreateDebugHud'
  | 'SetMinFps'
  | 'SetMaxFps'
  | 'SetMaxInactiveFps'
  | 'SetTimeStepSmoothing'
  | 'SetPauseMinimized'
  | 'SetAutoExit'
  | 'Exit'
  | 'DumpProfiler'
  | 'DumpResources'
  | 'DumpMemory'
  | 'BeginLongTask'
  | 'EndLongTask'
  | 'GetMinFps'
  | 'GetMaxFps'
  | 'GetMaxInactiveFps'
  | 'GetTimeStepSmoothing'
  | 'GetPauseMinimized'
  | 'GetAutoExit'
  | 'IsInitialized'
  | 'IsExiting'
  | 'IsHeadless'
> {
  minFps: number
  maxFps: number
  maxInactiveFps: number
  timeStepSmoothing: number
  pauseMinimized: boolean
  autoExit: boolean
  initialized: boolean
  exiting: boolean
  headless: boolean
  RunFrame(): undefined
  CreateConsole(): Console
  CreateDebugHud(): DebugHud
  SetMinFps(fps: number): undefined
  SetMaxFps(fps: number): undefined
  SetMaxInactiveFps(fps: number): undefined
  SetTimeStepSmoothing(frames: number): undefined
  SetPauseMinimized(enable: boolean): undefined
  SetAutoExit(enable: boolean): undefined
  Exit(): undefined
  DumpProfiler(): undefined
  DumpResources(dumpFileName?: boolean): undefined
  DumpMemory(): undefined
  BeginLongTask(): undefined
  EndLongTask(): undefined
  GetMinFps(): number
  GetMaxFps(): number
  GetMaxInactiveFps(): number
  GetTimeStepSmoothing(): number
  GetPauseMinimized(): boolean
  GetAutoExit(): boolean
  IsInitialized(): boolean
  IsExiting(): boolean
  IsHeadless(): boolean
}
export declare const Engine: {}
export declare function GetEngine(): Engine
export declare const engine: Engine
export interface EnvironmentBakeCache {
  gpuBakeEnabled: boolean
  SetGPUBakeEnabled(enabled: boolean): undefined
  GetGPUBakeEnabled(): boolean
  ClearCache(): undefined
  InvalidateSource(sourceTexture: Texture): undefined
  RequestBake(sourceTexture: Texture): boolean
}
export declare const EnvironmentBakeCache: {}
export declare function GetEnvironmentBakeCache(): EnvironmentBakeCache
export declare const environmentBakeCache: EnvironmentBakeCache
export type KnownEventName =
  | 'AnimationAllStoppingEvent'
  | 'AnimationControllerPostUpdate'
  | 'AnimationControllerPreUpdate'
  | 'AnimationFinished'
  | 'AnimationFinishedEventEx'
  | 'AnimationSuppressedEvent'
  | 'AnimationTrigger'
  | 'AnimationUpdate'
  | 'AppDidEnterBackground'
  | 'AppDidEnterForebackground'
  | 'AppLowMemory'
  | 'AppTerminating'
  | 'AppWillEnterBackground'
  | 'AppWillEnterForeground'
  | 'AsyncExecFinished'
  | 'AsyncLoadFinished'
  | 'AsyncLoadProgress'
  | 'AttributeAnimationAdded'
  | 'AttributeAnimationRemoved'
  | 'AttributeAnimationUpdate'
  | 'BeforeBeginFrame'
  | 'BeforeRestartGame'
  | 'BeginAllViewRender'
  | 'BeginFrame'
  | 'BeginRendering'
  | 'BeginReplayFrame'
  | 'BeginViewRender'
  | 'BeginViewUpdate'
  | 'BoneHierarchyCreated'
  | 'ChangeLanguage'
  | 'Click'
  | 'ClickEnd'
  | 'ClientConnected'
  | 'ClientDisconnected'
  | 'ClientIdentity'
  | 'ClientIdentityAccepted'
  | 'ClientSceneLoaded'
  | 'ComponentAdded'
  | 'ComponentCloned'
  | 'ComponentEnabledChanged'
  | 'ComponentRemoved'
  | 'ComputeDispatchFailed'
  | 'ConnectFailed'
  | 'ConsoleCommand'
  | 'CrowdAgentFailure'
  | 'CrowdAgentFormation'
  | 'CrowdAgentNodeFailure'
  | 'CrowdAgentNodeFormation'
  | 'CrowdAgentNodeReposition'
  | 'CrowdAgentNodeStateChanged'
  | 'CrowdAgentReposition'
  | 'CrowdAgentStateChanged'
  | 'CustomValue'
  | 'DbCursor'
  | 'Defocused'
  | 'DeviceLost'
  | 'DeviceReset'
  | 'DiskQuotaExceeded'
  | 'DoubleClick'
  | 'DragBegin'
  | 'DragCancel'
  | 'DragDropFinish'
  | 'DragDropTest'
  | 'DragEnd'
  | 'DragMove'
  | 'DrawableBatchesChanged'
  | 'DropFile'
  | 'DumpTest'
  | 'ElementAdded'
  | 'ElementRemoved'
  | 'EndAllViewsRender'
  | 'EndFrame'
  | 'EndRendering'
  | 'EndViewRender'
  | 'EndViewUpdate'
  | 'ExitRequested'
  | 'FileChanged'
  | 'FileSelected'
  | 'FinishResources'
  | 'FocusChanged'
  | 'Focused'
  | 'FrameIdle'
  | 'GPUHandleChanged'
  | 'GameSessionStarted'
  | 'GestureInput'
  | 'GestureRecorded'
  | 'HoverBegin'
  | 'HoverEnd'
  | 'IKEffectorTargetChanged'
  | 'InputBegin'
  | 'InputEnd'
  | 'InputFocus'
  | 'InputReset'
  | 'InterceptNetworkUpdate'
  | 'ItemClicked'
  | 'ItemDeselected'
  | 'ItemDoubleClicked'
  | 'ItemSelected'
  | 'JoystickAxisMove'
  | 'JoystickButtonDown'
  | 'JoystickButtonUp'
  | 'JoystickConnected'
  | 'JoystickDisconnected'
  | 'JoystickHatMove'
  | 'KeyDown'
  | 'KeyUp'
  | 'LayoutUpdated'
  | 'LoadFailed'
  | 'LogMessage'
  | 'MenuSelected'
  | 'MergeLight'
  | 'MessageACK'
  | 'ModalChanged'
  | 'MouseButtonDown'
  | 'MouseButtonUp'
  | 'MouseModeChanged'
  | 'MouseMove'
  | 'MouseVisibleChanged'
  | 'MouseWheel'
  | 'MultiGesture'
  | 'NameChanged'
  | 'NanoVGRender'
  | 'NavigationAllTilesRemoved'
  | 'NavigationAreaRebuilt'
  | 'NavigationMeshRebuilt'
  | 'NavigationObstacleAdded'
  | 'NavigationObstacleRemoved'
  | 'NavigationTileAdded'
  | 'NavigationTileRemoved'
  | 'NetworkBanned'
  | 'NetworkHostDiscovered'
  | 'NetworkInvalidPassword'
  | 'NetworkMessage'
  | 'NetworkNatMasterConnectionFailed'
  | 'NetworkNatMasterConnectionSucceeded'
  | 'NetworkNatPunchtroughFailed'
  | 'NetworkNatPunchtroughSucceeded'
  | 'NetworkReconnected'
  | 'NetworkReconnecting'
  | 'NetworkSceneLoadFailed'
  | 'NetworkUpdate'
  | 'NetworkUpdateSent'
  | 'NodeAdded'
  | 'NodeBeginContact2D'
  | 'NodeCloned'
  | 'NodeCollision'
  | 'NodeCollisionEnd'
  | 'NodeCollisionStart'
  | 'NodeEnabledChanged'
  | 'NodeEndContact2D'
  | 'NodeNameChanged'
  | 'NodeRemoved'
  | 'NodeTagAdded'
  | 'NodeTagRemoved'
  | 'NodeUpdateContact2D'
  | 'OrientationChanged'
  | 'ParticleEffectFinished'
  | 'ParticlesDuration'
  | 'ParticlesEnd'
  | 'PhysicsBeginContact2D'
  | 'PhysicsCollision'
  | 'PhysicsCollisionEnd'
  | 'PhysicsCollisionStart'
  | 'PhysicsEndContact2D'
  | 'PhysicsMotionStates'
  | 'PhysicsPostStep'
  | 'PhysicsPreStep'
  | 'PhysicsUpdateContact2D'
  | 'PlayerSessionDisconnected'
  | 'PlayerSessionJoined'
  | 'PlayerSessionLeft'
  | 'PlayerSessionReconnected'
  | 'Positioned'
  | 'PostPreRenderUI'
  | 'PostRenderUI'
  | 'PostRenderUpdate'
  | 'PostUpdate'
  | 'PreEndFrame'
  | 'PreRenderUI'
  | 'PreRenderUpdate'
  | 'Pressed'
  | 'ProgressBarChanged'
  | 'Released'
  | 'ReloadFailed'
  | 'ReloadFinished'
  | 'ReloadStarted'
  | 'RemoteEventData'
  | 'RenderPathEvent'
  | 'RenderQualityApply'
  | 'RenderSurfaceUpdate'
  | 'RenderUpdate'
  | 'Resized'
  | 'ResourceBackgroundLoaded'
  | 'ResourceNotFound'
  | 'RuntimeDebuggerSelectionChanged'
  | 'SDLRawInput'
  | 'SceneDrawableUpdateFinished'
  | 'SceneLoadFinished'
  | 'ScenePostUpdate'
  | 'SceneSubsystemUpdate'
  | 'SceneUpdate'
  | 'ScreenMode'
  | 'ScrollBarChanged'
  | 'SelectionChanged'
  | 'ServerConnected'
  | 'ServerDisconnected'
  | 'ShaderCompile'
  | 'ShaderUncompress'
  | 'SliderChanged'
  | 'SliderPaged'
  | 'SoundFinished'
  | 'TargetPositionChanged'
  | 'TargetRotationChanged'
  | 'TemporaryChanged'
  | 'TerrainCreated'
  | 'TextChanged'
  | 'TextEditing'
  | 'TextEntry'
  | 'TextFinished'
  | 'TextInput'
  | 'TextureFroamtWarn'
  | 'Toggled'
  | 'Touch'
  | 'TouchBegin'
  | 'TouchEnd'
  | 'TouchMove'
  | 'TransportConnectFailed'
  | 'TransportConnected'
  | 'TransportData'
  | 'TransportDisconnected'
  | 'UIDropFile'
  | 'UIMouseClick'
  | 'UIMouseClickEnd'
  | 'UIMouseClickReplay'
  | 'UIMouseClickReplayPlay'
  | 'UIMouseClicked'
  | 'UIMouseDoubleClick'
  | 'UIMouseEnter'
  | 'UIMouseLeave'
  | 'UIMouseRealClick'
  | 'UnhandledKey'
  | 'UnknownResourceType'
  | 'Update'
  | 'UpdateSmoothing'
  | 'UserStat'
  | 'ViewBakeShadowMap'
  | 'ViewBuffersReady'
  | 'ViewChanged'
  | 'ViewGlobalShaderParameters'
  | 'VisibleChanged'
  | 'VoxelAssemblyMemberDetached'
  | 'VoxelAssemblyRootChanged'
  | 'VoxelContact'
  | 'VoxelContentReady'
  | 'VoxelDamaged'
  | 'VoxelFragmentFrozen'
  | 'VoxelInitialSyncFinished'
  | 'VoxelSevered'
  | 'VoxelSyncFailed'
  | 'WindowClosed'
  | 'WindowPos'
  | 'WorldPartitionReady'
export interface AnimationAllStoppingEventEventData {
  Node: VariantWithPtr
  GetPtr(field: 'Node'): AnimationState
}
export interface AnimationControllerPostUpdateEventData {
  Node: VariantWithPtr
  TimeStep: VariantWithFloat
  GetFloat(field: 'TimeStep'): number
  GetPtr(field: 'Node'): Node
}
export interface AnimationControllerPreUpdateEventData {
  Node: VariantWithPtr
  TimeStep: VariantWithFloat
  GetFloat(field: 'TimeStep'): number
  GetPtr(field: 'Node'): Node
}
export interface AnimationFinishedEventData {
  Node: VariantWithPtr
  Animation: VariantWithPtr
  Name: VariantWithString
  Looped: VariantWithBool
  GetBool(field: 'Looped'): boolean
  GetPtr(field: 'Node'): Node
  GetPtr(field: 'Animation'): Animation
  GetString(field: 'Name'): string
}
export interface AnimationFinishedEventExEventData {
  Node: VariantWithPtr
  State: VariantWithPtr
  HandleHash: VariantWithStringHash
  NameHash: VariantWithStringHash
  Completed: VariantWithBool
  Animation: VariantWithPtr
  Name: VariantWithString
  Looped: VariantWithBool
  GetBool(field: 'Completed'): boolean
  GetBool(field: 'Looped'): boolean
  GetPtr(field: 'Node'): Node
  GetPtr(field: 'State'): AnimationState
  GetPtr(field: 'Animation'): Animation
  GetString(field: 'Name'): string
  GetStringHash(field: 'HandleHash'): StringHash
  GetStringHash(field: 'NameHash'): StringHash
}
export interface AnimationSuppressedEventEventData {
  Node: VariantWithPtr
  HandleHash: VariantWithStringHash
  NameHash: VariantWithStringHash
  Occluded: VariantWithBool
  GetBool(field: 'Occluded'): boolean
  GetPtr(field: 'Node'): Node
  GetStringHash(field: 'HandleHash'): StringHash
  GetStringHash(field: 'NameHash'): StringHash
}
export interface AnimationTriggerEventData {
  Node: VariantWithPtr
  Animation: VariantWithPtr
  Name: VariantWithString
  Time: VariantWithFloat
  Data: Variant
  GetFloat(field: 'Time'): number
  GetPtr(field: 'Node'): Node
  GetPtr(field: 'Animation'): Animation
  GetString(field: 'Name'): string
}
export interface AnimationUpdateEventData {
  Scene: VariantWithPtr
  TimeStep: VariantWithFloat
  GetFloat(field: 'TimeStep'): number
  GetPtr(field: 'Scene'): Scene
}
export interface AppDidEnterBackgroundEventData {}
export interface AppDidEnterForebackgroundEventData {}
export interface AppLowMemoryEventData {}
export interface AppTerminatingEventData {}
export interface AppWillEnterBackgroundEventData {}
export interface AppWillEnterForegroundEventData {}
export interface AsyncExecFinishedEventData {
  RequestID: VariantWithInt
  ExitCode: VariantWithInt
  GetInt(field: 'RequestID'): number
  GetInt(field: 'ExitCode'): number
}
export interface AsyncLoadFinishedEventData {
  Scene: VariantWithPtr
  GetPtr(field: 'Scene'): Scene
}
export interface AsyncLoadProgressEventData {
  Scene: VariantWithPtr
  Progress: VariantWithFloat
  LoadedNodes: VariantWithInt
  TotalNodes: VariantWithInt
  LoadedResources: VariantWithInt
  TotalResources: VariantWithInt
  GetFloat(field: 'Progress'): number
  GetInt(field: 'LoadedNodes'): number
  GetInt(field: 'TotalNodes'): number
  GetInt(field: 'LoadedResources'): number
  GetInt(field: 'TotalResources'): number
  GetPtr(field: 'Scene'): Scene
}
export interface AttributeAnimationAddedEventData {
  ObjectAnimation: VariantWithPtr
  AttributeAnimationName: VariantWithString
  GetPtr(field: 'ObjectAnimation'): ObjectAnimation
  GetString(field: 'AttributeAnimationName'): string
}
export interface AttributeAnimationRemovedEventData {
  ObjectAnimation: VariantWithPtr
  AttributeAnimationName: VariantWithString
  GetPtr(field: 'ObjectAnimation'): ObjectAnimation
  GetString(field: 'AttributeAnimationName'): string
}
export interface AttributeAnimationUpdateEventData {
  Scene: VariantWithPtr
  TimeStep: VariantWithFloat
  GetFloat(field: 'TimeStep'): number
  GetPtr(field: 'Scene'): Scene
}
export interface BeforeBeginFrameEventData {
  FrameNumber: VariantWithInt
  TimeStep: VariantWithFloat
  GetFloat(field: 'TimeStep'): number
  GetInt(field: 'FrameNumber'): number
}
export interface BeforeRestartGameEventData {}
export interface BeginAllViewRenderEventData {}
export interface BeginFrameEventData {
  FrameNumber: VariantWithInt
  TimeStep: VariantWithFloat
  GetFloat(field: 'TimeStep'): number
  GetInt(field: 'FrameNumber'): number
}
export interface BeginRenderingEventData {}
export interface BeginReplayFrameEventData {
  FrameNumber: VariantWithInt
  TimeStep: VariantWithFloat
  GetFloat(field: 'TimeStep'): number
  GetInt(field: 'FrameNumber'): number
}
export interface BeginViewRenderEventData {
  View: VariantWithPtr
  Texture: VariantWithPtr
  Surface: VariantWithPtr
  Scene: VariantWithPtr
  Camera: VariantWithPtr
  GetPtr(field: 'View'): View
  GetPtr(field: 'Texture'): Texture
  GetPtr(field: 'Surface'): RenderSurface
  GetPtr(field: 'Scene'): Scene
  GetPtr(field: 'Camera'): Camera
}
export interface BeginViewUpdateEventData {
  View: VariantWithPtr
  Texture: VariantWithPtr
  Surface: VariantWithPtr
  Scene: VariantWithPtr
  Camera: VariantWithPtr
  GetPtr(field: 'View'): View
  GetPtr(field: 'Texture'): Texture
  GetPtr(field: 'Surface'): RenderSurface
  GetPtr(field: 'Scene'): Scene
  GetPtr(field: 'Camera'): Camera
}
export interface BoneHierarchyCreatedEventData {
  Node: VariantWithPtr
  GetPtr(field: 'Node'): Node
}
export interface ChangeLanguageEventData {}
export interface ClickEventData {
  Element: VariantWithPtr
  X: VariantWithInt
  Y: VariantWithInt
  Button: VariantWithInt
  Buttons: VariantWithInt
  Qualifiers: VariantWithInt
  GetInt(field: 'X'): number
  GetInt(field: 'Y'): number
  GetInt(field: 'Button'): number
  GetInt(field: 'Buttons'): number
  GetInt(field: 'Qualifiers'): number
  GetPtr(field: 'Element'): UIElement
}
export interface ClickEndEventData {
  Element: VariantWithPtr
  BeginElement: VariantWithPtr
  X: VariantWithInt
  Y: VariantWithInt
  Button: VariantWithInt
  Buttons: VariantWithInt
  Qualifiers: VariantWithInt
  GetInt(field: 'X'): number
  GetInt(field: 'Y'): number
  GetInt(field: 'Button'): number
  GetInt(field: 'Buttons'): number
  GetInt(field: 'Qualifiers'): number
  GetPtr(field: 'Element'): UIElement
  GetPtr(field: 'BeginElement'): UIElement
}
export interface ClientConnectedEventData {
  Connection: VariantWithPtr
  GetPtr(field: 'Connection'): Connection
}
export interface ClientDisconnectedEventData {
  Connection: VariantWithPtr
  GetPtr(field: 'Connection'): Connection
}
export interface ClientIdentityEventData {
  Connection: VariantWithPtr
  Allow: VariantWithBool
  GetBool(field: 'Allow'): boolean
  GetPtr(field: 'Connection'): Connection
}
export interface ClientIdentityAcceptedEventData {
  Connection: VariantWithPtr
  GetPtr(field: 'Connection'): Connection
}
export interface ClientSceneLoadedEventData {
  Connection: VariantWithPtr
  GetPtr(field: 'Connection'): Connection
}
export interface ComponentAddedEventData {
  Scene: VariantWithPtr
  Node: VariantWithPtr
  Component: VariantWithPtr
  GetPtr(field: 'Scene'): Scene
  GetPtr(field: 'Node'): Node
  GetPtr(field: 'Component'): Component
}
export interface ComponentClonedEventData {
  Scene: VariantWithPtr
  Component: VariantWithPtr
  CloneComponent: VariantWithPtr
  GetPtr(field: 'Scene'): Scene
  GetPtr(field: 'Component'): Component
  GetPtr(field: 'CloneComponent'): Component
}
export interface ComponentEnabledChangedEventData {
  Scene: VariantWithPtr
  Node: VariantWithPtr
  Component: VariantWithPtr
  GetPtr(field: 'Scene'): Scene
  GetPtr(field: 'Node'): Node
  GetPtr(field: 'Component'): Component
}
export interface ComponentRemovedEventData {
  Scene: VariantWithPtr
  Node: VariantWithPtr
  Component: VariantWithPtr
  GetPtr(field: 'Scene'): Scene
  GetPtr(field: 'Node'): Node
  GetPtr(field: 'Component'): Component
}
export interface ComputeDispatchFailedEventData {
  Shader: VariantWithString
  Sequence: VariantWithInt
  Error: VariantWithString
  GetInt(field: 'Sequence'): number
  GetString(field: 'Shader'): string
  GetString(field: 'Error'): string
}
export interface ConnectFailedEventData {}
export interface ConsoleCommandEventData {
  Command: VariantWithString
  Id: VariantWithString
  GetString(field: 'Command'): string
  GetString(field: 'Id'): string
}
export interface CrowdAgentFailureEventData {
  Node: VariantWithPtr
  CrowdAgent: VariantWithPtr
  Position: VariantWithVector3
  Velocity: VariantWithVector3
  CrowdAgentState: VariantWithInt
  CrowdTargetState: VariantWithInt
  GetInt(field: 'CrowdAgentState'): number
  GetInt(field: 'CrowdTargetState'): number
  GetPtr(field: 'Node'): Node
  GetPtr(field: 'CrowdAgent'): CrowdAgent
  GetVector3(field: 'Position'): Vector3
  GetVector3(field: 'Velocity'): Vector3
}
export interface CrowdAgentFormationEventData {
  Node: VariantWithPtr
  CrowdAgent: VariantWithPtr
  Index: VariantWithInt
  Size: VariantWithInt
  Position: VariantWithVector3
  GetInt(field: 'Index'): number
  GetInt(field: 'Size'): number
  GetPtr(field: 'Node'): Node
  GetPtr(field: 'CrowdAgent'): CrowdAgent
  GetVector3(field: 'Position'): Vector3
}
export interface CrowdAgentNodeFailureEventData {
  Node: VariantWithPtr
  CrowdAgent: VariantWithPtr
  Position: VariantWithVector3
  Velocity: VariantWithVector3
  CrowdAgentState: VariantWithInt
  CrowdTargetState: VariantWithInt
  GetInt(field: 'CrowdAgentState'): number
  GetInt(field: 'CrowdTargetState'): number
  GetPtr(field: 'Node'): Node
  GetPtr(field: 'CrowdAgent'): CrowdAgent
  GetVector3(field: 'Position'): Vector3
  GetVector3(field: 'Velocity'): Vector3
}
export interface CrowdAgentNodeFormationEventData {
  Node: VariantWithPtr
  CrowdAgent: VariantWithPtr
  Index: VariantWithInt
  Size: VariantWithInt
  Position: VariantWithVector3
  GetInt(field: 'Index'): number
  GetInt(field: 'Size'): number
  GetPtr(field: 'Node'): Node
  GetPtr(field: 'CrowdAgent'): CrowdAgent
  GetVector3(field: 'Position'): Vector3
}
export interface CrowdAgentNodeRepositionEventData {
  Node: VariantWithPtr
  CrowdAgent: VariantWithPtr
  Position: VariantWithVector3
  Velocity: VariantWithVector3
  Arrived: VariantWithBool
  TimeStep: VariantWithFloat
  GetBool(field: 'Arrived'): boolean
  GetFloat(field: 'TimeStep'): number
  GetPtr(field: 'Node'): Node
  GetPtr(field: 'CrowdAgent'): CrowdAgent
  GetVector3(field: 'Position'): Vector3
  GetVector3(field: 'Velocity'): Vector3
}
export interface CrowdAgentNodeStateChangedEventData {
  Node: VariantWithPtr
  CrowdAgent: VariantWithPtr
  Position: VariantWithVector3
  Velocity: VariantWithVector3
  CrowdAgentState: VariantWithInt
  CrowdTargetState: VariantWithInt
  GetInt(field: 'CrowdAgentState'): number
  GetInt(field: 'CrowdTargetState'): number
  GetPtr(field: 'Node'): Node
  GetPtr(field: 'CrowdAgent'): CrowdAgent
  GetVector3(field: 'Position'): Vector3
  GetVector3(field: 'Velocity'): Vector3
}
export interface CrowdAgentRepositionEventData {
  Node: VariantWithPtr
  CrowdAgent: VariantWithPtr
  Position: VariantWithVector3
  Velocity: VariantWithVector3
  Arrived: VariantWithBool
  TimeStep: VariantWithFloat
  GetBool(field: 'Arrived'): boolean
  GetFloat(field: 'TimeStep'): number
  GetPtr(field: 'Node'): Node
  GetPtr(field: 'CrowdAgent'): CrowdAgent
  GetVector3(field: 'Position'): Vector3
  GetVector3(field: 'Velocity'): Vector3
}
export interface CrowdAgentStateChangedEventData {
  Node: VariantWithPtr
  CrowdAgent: VariantWithPtr
  Position: VariantWithVector3
  Velocity: VariantWithVector3
  CrowdAgentState: VariantWithInt
  CrowdTargetState: VariantWithInt
  GetInt(field: 'CrowdAgentState'): number
  GetInt(field: 'CrowdTargetState'): number
  GetPtr(field: 'Node'): Node
  GetPtr(field: 'CrowdAgent'): CrowdAgent
  GetVector3(field: 'Position'): Vector3
  GetVector3(field: 'Velocity'): Vector3
}
export interface CustomValueEventData {}
export interface DbCursorEventData {
  DbConnection: VariantWithPtr
  SQL: VariantWithString
  NumCols: VariantWithInt
  ColValues: VariantWithVariantVector
  ColHeaders: VariantWithStringVector
  Filter: VariantWithBool
  Abort: VariantWithBool
  GetBool(field: 'Filter'): boolean
  GetBool(field: 'Abort'): boolean
  GetInt(field: 'NumCols'): number
  GetPtr(field: 'DbConnection'): DbConnection
  GetString(field: 'SQL'): string
  GetStringVector(field: 'ColHeaders'): ReadonlyArray<string>
  GetVariantVector(field: 'ColValues'): ReadonlyArray<Variant>
}
export interface DefocusedEventData {
  Element: VariantWithPtr
  GetPtr(field: 'Element'): UIElement
}
export interface DeviceLostEventData {}
export interface DeviceResetEventData {}
export interface DiskQuotaExceededEventData {
  Path: VariantWithString
  GetString(field: 'Path'): string
}
export interface DoubleClickEventData {
  Element: VariantWithPtr
  X: VariantWithInt
  Y: VariantWithInt
  XBegin: VariantWithInt
  YBegin: VariantWithInt
  Button: VariantWithInt
  Buttons: VariantWithInt
  Qualifiers: VariantWithInt
  GetInt(field: 'X'): number
  GetInt(field: 'Y'): number
  GetInt(field: 'XBegin'): number
  GetInt(field: 'YBegin'): number
  GetInt(field: 'Button'): number
  GetInt(field: 'Buttons'): number
  GetInt(field: 'Qualifiers'): number
  GetPtr(field: 'Element'): UIElement
}
export interface DragBeginEventData {
  Element: VariantWithPtr
  X: VariantWithInt
  Y: VariantWithInt
  ElementX: VariantWithInt
  ElementY: VariantWithInt
  Buttons: VariantWithInt
  NumButtons: VariantWithInt
  GetInt(field: 'X'): number
  GetInt(field: 'Y'): number
  GetInt(field: 'ElementX'): number
  GetInt(field: 'ElementY'): number
  GetInt(field: 'Buttons'): number
  GetInt(field: 'NumButtons'): number
  GetPtr(field: 'Element'): UIElement
}
export interface DragCancelEventData {
  Element: VariantWithPtr
  X: VariantWithInt
  Y: VariantWithInt
  ElementX: VariantWithInt
  ElementY: VariantWithInt
  Buttons: VariantWithInt
  NumButtons: VariantWithInt
  GetInt(field: 'X'): number
  GetInt(field: 'Y'): number
  GetInt(field: 'ElementX'): number
  GetInt(field: 'ElementY'): number
  GetInt(field: 'Buttons'): number
  GetInt(field: 'NumButtons'): number
  GetPtr(field: 'Element'): UIElement
}
export interface DragDropFinishEventData {
  Source: VariantWithPtr
  Target: VariantWithPtr
  Accept: VariantWithBool
  GetBool(field: 'Accept'): boolean
  GetPtr(field: 'Source'): UIElement
  GetPtr(field: 'Target'): UIElement
}
export interface DragDropTestEventData {
  Source: VariantWithPtr
  Target: VariantWithPtr
  Accept: VariantWithBool
  GetBool(field: 'Accept'): boolean
  GetPtr(field: 'Source'): UIElement
  GetPtr(field: 'Target'): UIElement
}
export interface DragEndEventData {
  Element: VariantWithPtr
  X: VariantWithInt
  Y: VariantWithInt
  ElementX: VariantWithInt
  ElementY: VariantWithInt
  Buttons: VariantWithInt
  NumButtons: VariantWithInt
  GetInt(field: 'X'): number
  GetInt(field: 'Y'): number
  GetInt(field: 'ElementX'): number
  GetInt(field: 'ElementY'): number
  GetInt(field: 'Buttons'): number
  GetInt(field: 'NumButtons'): number
  GetPtr(field: 'Element'): UIElement
}
export interface DragMoveEventData {
  Element: VariantWithPtr
  X: VariantWithInt
  Y: VariantWithInt
  DX: VariantWithInt
  DY: VariantWithInt
  ElementX: VariantWithInt
  ElementY: VariantWithInt
  Buttons: VariantWithInt
  NumButtons: VariantWithInt
  GetInt(field: 'X'): number
  GetInt(field: 'Y'): number
  GetInt(field: 'DX'): number
  GetInt(field: 'DY'): number
  GetInt(field: 'ElementX'): number
  GetInt(field: 'ElementY'): number
  GetInt(field: 'Buttons'): number
  GetInt(field: 'NumButtons'): number
  GetPtr(field: 'Element'): UIElement
}
export interface DrawableBatchesChangedEventData {
  Drawable: VariantWithPtr
  GetPtr(field: 'Drawable'): Drawable
}
export interface DropFileEventData {
  FileName: VariantWithString
  GetString(field: 'FileName'): string
}
export interface DumpTestEventData {}
export interface ElementAddedEventData {
  Root: VariantWithPtr
  Parent: VariantWithPtr
  Element: VariantWithPtr
  GetPtr(field: 'Root'): UIElement
  GetPtr(field: 'Parent'): UIElement
  GetPtr(field: 'Element'): UIElement
}
export interface ElementRemovedEventData {
  Root: VariantWithPtr
  Parent: VariantWithPtr
  Element: VariantWithPtr
  GetPtr(field: 'Root'): UIElement
  GetPtr(field: 'Parent'): UIElement
  GetPtr(field: 'Element'): UIElement
}
export interface EndAllViewsRenderEventData {}
export interface EndFrameEventData {}
export interface EndRenderingEventData {}
export interface EndViewRenderEventData {
  View: VariantWithPtr
  Texture: VariantWithPtr
  Surface: VariantWithPtr
  Scene: VariantWithPtr
  Camera: VariantWithPtr
  GetPtr(field: 'View'): View
  GetPtr(field: 'Texture'): Texture
  GetPtr(field: 'Surface'): RenderSurface
  GetPtr(field: 'Scene'): Scene
  GetPtr(field: 'Camera'): Camera
}
export interface EndViewUpdateEventData {
  View: VariantWithPtr
  Texture: VariantWithPtr
  Surface: VariantWithPtr
  Scene: VariantWithPtr
  Camera: VariantWithPtr
  GetPtr(field: 'View'): View
  GetPtr(field: 'Texture'): Texture
  GetPtr(field: 'Surface'): RenderSurface
  GetPtr(field: 'Scene'): Scene
  GetPtr(field: 'Camera'): Camera
}
export interface ExitRequestedEventData {}
export interface FileChangedEventData {
  FileName: VariantWithString
  ResourceName: VariantWithString
  GetString(field: 'FileName'): string
  GetString(field: 'ResourceName'): string
}
export interface FileSelectedEventData {
  FileName: VariantWithString
  Filter: VariantWithString
  OK: VariantWithBool
  GetBool(field: 'OK'): boolean
  GetString(field: 'FileName'): string
  GetString(field: 'Filter'): string
}
export interface FinishResourcesEventData {}
export interface FocusChangedEventData {
  Element: VariantWithPtr
  ClickedElement: VariantWithPtr
  GetPtr(field: 'Element'): UIElement
  GetPtr(field: 'ClickedElement'): UIElement
}
export interface FocusedEventData {
  Element: VariantWithPtr
  ByKey: VariantWithBool
  GetBool(field: 'ByKey'): boolean
  GetPtr(field: 'Element'): UIElement
}
export interface FrameIdleEventData {
  Budget: VariantWithInt64
  GetInt64(field: 'Budget'): number
}
export interface GPUHandleChangedEventData {}
export interface GameSessionStartedEventData {
  IsReconnect: VariantWithBool
  SessionId: VariantWithString
  GetBool(field: 'IsReconnect'): boolean
  GetString(field: 'SessionId'): string
}
export interface GestureInputEventData {
  GestureID: VariantWithInt
  CenterX: VariantWithInt
  CenterY: VariantWithInt
  NumFingers: VariantWithInt
  Error: VariantWithFloat
  GetFloat(field: 'Error'): number
  GetInt(field: 'GestureID'): number
  GetInt(field: 'CenterX'): number
  GetInt(field: 'CenterY'): number
  GetInt(field: 'NumFingers'): number
}
export interface GestureRecordedEventData {
  GestureID: VariantWithInt
  GetInt(field: 'GestureID'): number
}
export interface HoverBeginEventData {
  Element: VariantWithPtr
  X: VariantWithInt
  Y: VariantWithInt
  ElementX: VariantWithInt
  ElementY: VariantWithInt
  GetInt(field: 'X'): number
  GetInt(field: 'Y'): number
  GetInt(field: 'ElementX'): number
  GetInt(field: 'ElementY'): number
  GetPtr(field: 'Element'): UIElement
}
export interface HoverEndEventData {
  Element: VariantWithPtr
  GetPtr(field: 'Element'): UIElement
}
export interface IKEffectorTargetChangedEventData {
  EffectorNode: VariantWithPtr
  TargetNode: VariantWithPtr
  GetPtr(field: 'EffectorNode'): Node
  GetPtr(field: 'TargetNode'): Node
}
export interface InputBeginEventData {}
export interface InputEndEventData {}
export interface InputFocusEventData {
  Focus: VariantWithBool
  Minimized: VariantWithBool
  GetBool(field: 'Focus'): boolean
  GetBool(field: 'Minimized'): boolean
}
export interface InputResetEventData {}
export interface InterceptNetworkUpdateEventData {
  Serializable: VariantWithPtr
  TimeStamp: VariantWithInt
  Index: VariantWithInt
  Name: VariantWithString
  Value: Variant
  GetInt(field: 'TimeStamp'): number
  GetInt(field: 'Index'): number
  GetPtr(field: 'Serializable'): Serializable
  GetString(field: 'Name'): string
}
export interface ItemClickedEventData {
  Element: VariantWithPtr
  Item: VariantWithPtr
  Selection: VariantWithInt
  Button: VariantWithInt
  Buttons: VariantWithInt
  Qualifiers: VariantWithInt
  GetInt(field: 'Selection'): number
  GetInt(field: 'Button'): number
  GetInt(field: 'Buttons'): number
  GetInt(field: 'Qualifiers'): number
  GetPtr(field: 'Element'): UIElement
  GetPtr(field: 'Item'): UIElement
}
export interface ItemDeselectedEventData {
  Element: VariantWithPtr
  Selection: VariantWithInt
  GetInt(field: 'Selection'): number
  GetPtr(field: 'Element'): UIElement
}
export interface ItemDoubleClickedEventData {
  Element: VariantWithPtr
  Item: VariantWithPtr
  Selection: VariantWithInt
  Button: VariantWithInt
  Buttons: VariantWithInt
  Qualifiers: VariantWithInt
  GetInt(field: 'Selection'): number
  GetInt(field: 'Button'): number
  GetInt(field: 'Buttons'): number
  GetInt(field: 'Qualifiers'): number
  GetPtr(field: 'Element'): UIElement
  GetPtr(field: 'Item'): UIElement
}
export interface ItemSelectedEventData {
  Element: VariantWithPtr
  Selection: VariantWithInt
  GetInt(field: 'Selection'): number
  GetPtr(field: 'Element'): UIElement
}
export interface JoystickAxisMoveEventData {
  JoystickID: VariantWithInt
  Button: VariantWithInt
  Position: VariantWithFloat
  GetFloat(field: 'Position'): number
  GetInt(field: 'JoystickID'): number
  GetInt(field: 'Button'): number
}
export interface JoystickButtonDownEventData {
  JoystickID: VariantWithInt
  Button: VariantWithInt
  GetInt(field: 'JoystickID'): number
  GetInt(field: 'Button'): number
}
export interface JoystickButtonUpEventData {
  JoystickID: VariantWithInt
  Button: VariantWithInt
  GetInt(field: 'JoystickID'): number
  GetInt(field: 'Button'): number
}
export interface JoystickConnectedEventData {
  JoystickID: VariantWithInt
  GetInt(field: 'JoystickID'): number
}
export interface JoystickDisconnectedEventData {
  JoystickID: VariantWithInt
  GetInt(field: 'JoystickID'): number
}
export interface JoystickHatMoveEventData {
  JoystickID: VariantWithInt
  Button: VariantWithInt
  Position: VariantWithInt
  GetInt(field: 'JoystickID'): number
  GetInt(field: 'Button'): number
  GetInt(field: 'Position'): number
}
export interface KeyDownEventData {
  Key: VariantWithInt
  Scancode: VariantWithInt
  Buttons: VariantWithInt
  Qualifiers: VariantWithInt
  Repeat: VariantWithBool
  GetBool(field: 'Repeat'): boolean
  GetInt(field: 'Key'): number
  GetInt(field: 'Scancode'): number
  GetInt(field: 'Buttons'): number
  GetInt(field: 'Qualifiers'): number
}
export interface KeyUpEventData {
  Key: VariantWithInt
  Scancode: VariantWithInt
  Buttons: VariantWithInt
  Qualifiers: VariantWithInt
  GetInt(field: 'Key'): number
  GetInt(field: 'Scancode'): number
  GetInt(field: 'Buttons'): number
  GetInt(field: 'Qualifiers'): number
}
export interface LayoutUpdatedEventData {
  Element: VariantWithPtr
  GetPtr(field: 'Element'): UIElement
}
export interface LoadFailedEventData {
  ResourceName: VariantWithString
  GetString(field: 'ResourceName'): string
}
export interface LogMessageEventData {
  Message: VariantWithString
  Level: VariantWithInt
  CustomLog: VariantWithString
  GetInt(field: 'Level'): number
  GetString(field: 'Message'): string
  GetString(field: 'CustomLog'): string
}
export interface MenuSelectedEventData {
  Element: VariantWithPtr
  GetPtr(field: 'Element'): UIElement
}
export interface MergeLightEventData {}
export interface MessageACKEventData {
  OK: VariantWithBool
  GetBool(field: 'OK'): boolean
}
export interface ModalChangedEventData {
  Element: VariantWithPtr
  Modal: VariantWithBool
  GetBool(field: 'Modal'): boolean
  GetPtr(field: 'Element'): UIElement
}
export interface MouseButtonDownEventData {
  X: VariantWithInt
  Y: VariantWithInt
  Button: VariantWithInt
  Buttons: VariantWithInt
  Qualifiers: VariantWithInt
  GetInt(field: 'X'): number
  GetInt(field: 'Y'): number
  GetInt(field: 'Button'): number
  GetInt(field: 'Buttons'): number
  GetInt(field: 'Qualifiers'): number
}
export interface MouseButtonUpEventData {
  X: VariantWithInt
  Y: VariantWithInt
  Button: VariantWithInt
  Buttons: VariantWithInt
  Qualifiers: VariantWithInt
  GetInt(field: 'X'): number
  GetInt(field: 'Y'): number
  GetInt(field: 'Button'): number
  GetInt(field: 'Buttons'): number
  GetInt(field: 'Qualifiers'): number
}
export interface MouseModeChangedEventData {
  Mode: VariantWithInt
  MouseLocked: VariantWithBool
  GetBool(field: 'MouseLocked'): boolean
  GetInt(field: 'Mode'): number
}
export interface MouseMoveEventData {
  X: VariantWithInt
  Y: VariantWithInt
  DX: VariantWithInt
  DY: VariantWithInt
  Buttons: VariantWithInt
  Qualifiers: VariantWithInt
  GetInt(field: 'X'): number
  GetInt(field: 'Y'): number
  GetInt(field: 'DX'): number
  GetInt(field: 'DY'): number
  GetInt(field: 'Buttons'): number
  GetInt(field: 'Qualifiers'): number
}
export interface MouseVisibleChangedEventData {
  Visible: VariantWithBool
  GetBool(field: 'Visible'): boolean
}
export interface MouseWheelEventData {
  Wheel: VariantWithInt
  Buttons: VariantWithInt
  Qualifiers: VariantWithInt
  GetInt(field: 'Wheel'): number
  GetInt(field: 'Buttons'): number
  GetInt(field: 'Qualifiers'): number
}
export interface MultiGestureEventData {
  CenterX: VariantWithInt
  CenterY: VariantWithInt
  NumFingers: VariantWithInt
  DTheta: VariantWithFloat
  DDist: VariantWithFloat
  GetFloat(field: 'DTheta'): number
  GetFloat(field: 'DDist'): number
  GetInt(field: 'CenterX'): number
  GetInt(field: 'CenterY'): number
  GetInt(field: 'NumFingers'): number
}
export interface NameChangedEventData {
  Element: VariantWithPtr
  GetPtr(field: 'Element'): UIElement
}
export interface NanoVGRenderEventData {}
export interface NavigationAllTilesRemovedEventData {
  Node: VariantWithPtr
  Mesh: VariantWithPtr
  GetPtr(field: 'Node'): Node
  GetPtr(field: 'Mesh'): NavigationMesh
}
export interface NavigationAreaRebuiltEventData {
  Node: VariantWithPtr
  Mesh: VariantWithPtr
  BoundsMin: VariantWithVector3
  BoundsMax: VariantWithVector3
  GetPtr(field: 'Node'): Node
  GetPtr(field: 'Mesh'): NavigationMesh
  GetVector3(field: 'BoundsMin'): Vector3
  GetVector3(field: 'BoundsMax'): Vector3
}
export interface NavigationMeshRebuiltEventData {
  Node: VariantWithPtr
  Mesh: VariantWithPtr
  GetPtr(field: 'Node'): Node
  GetPtr(field: 'Mesh'): NavigationMesh
}
export interface NavigationObstacleAddedEventData {
  Node: VariantWithPtr
  Obstacle: VariantWithPtr
  Position: VariantWithVector3
  Radius: VariantWithFloat
  Height: VariantWithFloat
  GetFloat(field: 'Radius'): number
  GetFloat(field: 'Height'): number
  GetPtr(field: 'Node'): Node
  GetPtr(field: 'Obstacle'): Obstacle
  GetVector3(field: 'Position'): Vector3
}
export interface NavigationObstacleRemovedEventData {
  Node: VariantWithPtr
  Obstacle: VariantWithPtr
  Position: VariantWithVector3
  Radius: VariantWithFloat
  Height: VariantWithFloat
  GetFloat(field: 'Radius'): number
  GetFloat(field: 'Height'): number
  GetPtr(field: 'Node'): Node
  GetPtr(field: 'Obstacle'): Obstacle
  GetVector3(field: 'Position'): Vector3
}
export interface NavigationTileAddedEventData {
  Node: VariantWithPtr
  Mesh: VariantWithPtr
  Tile: VariantWithIntVector2
  GetIntVector2(field: 'Tile'): IntVector2
  GetPtr(field: 'Node'): Node
  GetPtr(field: 'Mesh'): NavigationMesh
}
export interface NavigationTileRemovedEventData {
  Node: VariantWithPtr
  Mesh: VariantWithPtr
  Tile: VariantWithIntVector2
  GetIntVector2(field: 'Tile'): IntVector2
  GetPtr(field: 'Node'): Node
  GetPtr(field: 'Mesh'): NavigationMesh
}
export interface NetworkBannedEventData {}
export interface NetworkHostDiscoveredEventData {
  Address: VariantWithString
  Port: VariantWithInt
  Beacon: VariantWithVariantMap
  GetInt(field: 'Port'): number
  GetString(field: 'Address'): string
  GetVariantMap(field: 'Beacon'): VariantMap | undefined
}
export interface NetworkInvalidPasswordEventData {}
export interface NetworkMessageEventData {
  Connection: VariantWithPtr
  MessageID: VariantWithInt
  Data: VariantWithBuffer
  GetBuffer(field: 'Data'): VectorBuffer
  GetInt(field: 'MessageID'): number
  GetPtr(field: 'Connection'): Connection
}
export interface NetworkNatMasterConnectionFailedEventData {
  Address: VariantWithString
  Port: VariantWithInt
  GetInt(field: 'Port'): number
  GetString(field: 'Address'): string
}
export interface NetworkNatMasterConnectionSucceededEventData {
  Address: VariantWithString
  Port: VariantWithInt
  GetInt(field: 'Port'): number
  GetString(field: 'Address'): string
}
export interface NetworkNatPunchtroughFailedEventData {
  Address: VariantWithString
  Port: VariantWithInt
  GetInt(field: 'Port'): number
  GetString(field: 'Address'): string
}
export interface NetworkNatPunchtroughSucceededEventData {
  Address: VariantWithString
  Port: VariantWithInt
  GetInt(field: 'Port'): number
  GetString(field: 'Address'): string
}
export interface NetworkReconnectedEventData {}
export interface NetworkReconnectingEventData {}
export interface NetworkSceneLoadFailedEventData {
  Connection: VariantWithPtr
  GetPtr(field: 'Connection'): Connection
}
export interface NetworkUpdateEventData {}
export interface NetworkUpdateSentEventData {}
export interface NodeAddedEventData {
  Scene: VariantWithPtr
  Parent: VariantWithPtr
  Node: VariantWithPtr
  GetPtr(field: 'Scene'): Scene
  GetPtr(field: 'Parent'): Node
  GetPtr(field: 'Node'): Node
}
export interface NodeBeginContact2DEventData {
  Body: VariantWithPtr
  OtherNode: VariantWithPtr
  OtherBody: VariantWithPtr
  Contacts: VariantWithBuffer
  Shape: VariantWithPtr
  OtherShape: VariantWithPtr
  GetBuffer(field: 'Contacts'): VectorBuffer
  GetPtr(field: 'Body'): RigidBody2D
  GetPtr(field: 'OtherNode'): Node
  GetPtr(field: 'OtherBody'): RigidBody2D
  GetPtr(field: 'Shape'): CollisionShape2D
  GetPtr(field: 'OtherShape'): CollisionShape2D
}
export interface NodeClonedEventData {
  Scene: VariantWithPtr
  Node: VariantWithPtr
  CloneNode: VariantWithPtr
  GetPtr(field: 'Scene'): Scene
  GetPtr(field: 'Node'): Node
  GetPtr(field: 'CloneNode'): Node
}
export interface NodeCollisionEventData {
  Node: VariantWithPtr
  Body: VariantWithPtr
  OtherNode: VariantWithPtr
  OtherBody: VariantWithPtr
  Trigger: VariantWithBool
  Contacts: VariantWithBuffer
  GetBool(field: 'Trigger'): boolean
  GetBuffer(field: 'Contacts'): VectorBuffer
  GetPtr(field: 'Node'): Node
  GetPtr(field: 'Body'): RigidBody
  GetPtr(field: 'OtherNode'): Node
  GetPtr(field: 'OtherBody'): RigidBody
}
export interface NodeCollisionEndEventData {
  Node: VariantWithPtr
  Body: VariantWithPtr
  OtherNode: VariantWithPtr
  OtherBody: VariantWithPtr
  Trigger: VariantWithBool
  GetBool(field: 'Trigger'): boolean
  GetPtr(field: 'Node'): Node
  GetPtr(field: 'Body'): RigidBody
  GetPtr(field: 'OtherNode'): Node
  GetPtr(field: 'OtherBody'): RigidBody
}
export interface NodeCollisionStartEventData {
  Node: VariantWithPtr
  Body: VariantWithPtr
  OtherNode: VariantWithPtr
  OtherBody: VariantWithPtr
  Trigger: VariantWithBool
  Contacts: VariantWithBuffer
  GetBool(field: 'Trigger'): boolean
  GetBuffer(field: 'Contacts'): VectorBuffer
  GetPtr(field: 'Node'): Node
  GetPtr(field: 'Body'): RigidBody
  GetPtr(field: 'OtherNode'): Node
  GetPtr(field: 'OtherBody'): RigidBody
}
export interface NodeEnabledChangedEventData {
  Scene: VariantWithPtr
  Node: VariantWithPtr
  GetPtr(field: 'Scene'): Scene
  GetPtr(field: 'Node'): Node
}
export interface NodeEndContact2DEventData {
  Body: VariantWithPtr
  OtherNode: VariantWithPtr
  OtherBody: VariantWithPtr
  Contacts: VariantWithBuffer
  Shape: VariantWithPtr
  OtherShape: VariantWithPtr
  GetBuffer(field: 'Contacts'): VectorBuffer
  GetPtr(field: 'Body'): RigidBody2D
  GetPtr(field: 'OtherNode'): Node
  GetPtr(field: 'OtherBody'): RigidBody2D
  GetPtr(field: 'Shape'): CollisionShape2D
  GetPtr(field: 'OtherShape'): CollisionShape2D
}
export interface NodeNameChangedEventData {
  Scene: VariantWithPtr
  Node: VariantWithPtr
  GetPtr(field: 'Scene'): Scene
  GetPtr(field: 'Node'): Node
}
export interface NodeRemovedEventData {
  Scene: VariantWithPtr
  Parent: VariantWithPtr
  Node: VariantWithPtr
  GetPtr(field: 'Scene'): Scene
  GetPtr(field: 'Parent'): Node
  GetPtr(field: 'Node'): Node
}
export interface NodeTagAddedEventData {
  Scene: VariantWithPtr
  Node: VariantWithPtr
  Tag: VariantWithString
  GetPtr(field: 'Scene'): Scene
  GetPtr(field: 'Node'): Node
  GetString(field: 'Tag'): string
}
export interface NodeTagRemovedEventData {
  Scene: VariantWithPtr
  Node: VariantWithPtr
  Tag: VariantWithString
  GetPtr(field: 'Scene'): Scene
  GetPtr(field: 'Node'): Node
  GetString(field: 'Tag'): string
}
export interface NodeUpdateContact2DEventData {
  Body: VariantWithPtr
  OtherNode: VariantWithPtr
  OtherBody: VariantWithPtr
  Contacts: VariantWithBuffer
  Shape: VariantWithPtr
  OtherShape: VariantWithPtr
  Enabled: VariantWithBool
  GetBool(field: 'Enabled'): boolean
  GetBuffer(field: 'Contacts'): VectorBuffer
  GetPtr(field: 'Body'): RigidBody2D
  GetPtr(field: 'OtherNode'): Node
  GetPtr(field: 'OtherBody'): RigidBody2D
  GetPtr(field: 'Shape'): CollisionShape2D
  GetPtr(field: 'OtherShape'): CollisionShape2D
}
export interface OrientationChangedEventData {
  Orientation: VariantWithInt
  GetInt(field: 'Orientation'): number
}
export interface ParticleEffectFinishedEventData {
  Node: VariantWithPtr
  Effect: VariantWithPtr
  GetPtr(field: 'Node'): Node
  GetPtr(field: 'Effect'): ParticleEffect
}
export interface ParticlesDurationEventData {
  Node: VariantWithPtr
  Effect: VariantWithPtr
  GetPtr(field: 'Node'): Node
  GetPtr(field: 'Effect'): ParticleEffect2D
}
export interface ParticlesEndEventData {
  Node: VariantWithPtr
  Effect: VariantWithPtr
  GetPtr(field: 'Node'): Node
  GetPtr(field: 'Effect'): ParticleEffect2D
}
export interface PhysicsBeginContact2DEventData {
  World: VariantWithPtr
  BodyA: VariantWithPtr
  BodyB: VariantWithPtr
  NodeA: VariantWithPtr
  NodeB: VariantWithPtr
  Contacts: VariantWithBuffer
  ShapeA: VariantWithPtr
  ShapeB: VariantWithPtr
  GetBuffer(field: 'Contacts'): VectorBuffer
  GetPtr(field: 'World'): PhysicsWorld2D
  GetPtr(field: 'BodyA'): RigidBody2D
  GetPtr(field: 'BodyB'): RigidBody2D
  GetPtr(field: 'NodeA'): Node
  GetPtr(field: 'NodeB'): Node
  GetPtr(field: 'ShapeA'): CollisionShape2D
  GetPtr(field: 'ShapeB'): CollisionShape2D
}
export interface PhysicsCollisionEventData {
  World: VariantWithPtr
  NodeA: VariantWithPtr
  NodeB: VariantWithPtr
  BodyA: VariantWithPtr
  BodyB: VariantWithPtr
  Trigger: VariantWithBool
  Contacts: VariantWithBuffer
  GetBool(field: 'Trigger'): boolean
  GetBuffer(field: 'Contacts'): VectorBuffer
  GetPtr(field: 'World'): PhysicsWorld
  GetPtr(field: 'NodeA'): Node
  GetPtr(field: 'NodeB'): Node
  GetPtr(field: 'BodyA'): RigidBody
  GetPtr(field: 'BodyB'): RigidBody
}
export interface PhysicsCollisionEndEventData {
  World: VariantWithPtr
  NodeA: VariantWithPtr
  NodeB: VariantWithPtr
  BodyA: VariantWithPtr
  BodyB: VariantWithPtr
  Trigger: VariantWithBool
  GetBool(field: 'Trigger'): boolean
  GetPtr(field: 'World'): PhysicsWorld
  GetPtr(field: 'NodeA'): Node
  GetPtr(field: 'NodeB'): Node
  GetPtr(field: 'BodyA'): RigidBody
  GetPtr(field: 'BodyB'): RigidBody
}
export interface PhysicsCollisionStartEventData {
  World: VariantWithPtr
  NodeA: VariantWithPtr
  NodeB: VariantWithPtr
  BodyA: VariantWithPtr
  BodyB: VariantWithPtr
  Trigger: VariantWithBool
  Contacts: VariantWithBuffer
  GetBool(field: 'Trigger'): boolean
  GetBuffer(field: 'Contacts'): VectorBuffer
  GetPtr(field: 'World'): PhysicsWorld
  GetPtr(field: 'NodeA'): Node
  GetPtr(field: 'NodeB'): Node
  GetPtr(field: 'BodyA'): RigidBody
  GetPtr(field: 'BodyB'): RigidBody
}
export interface PhysicsEndContact2DEventData {
  World: VariantWithPtr
  BodyA: VariantWithPtr
  BodyB: VariantWithPtr
  NodeA: VariantWithPtr
  NodeB: VariantWithPtr
  Contacts: VariantWithBuffer
  ShapeA: VariantWithPtr
  ShapeB: VariantWithPtr
  GetBuffer(field: 'Contacts'): VectorBuffer
  GetPtr(field: 'World'): PhysicsWorld2D
  GetPtr(field: 'BodyA'): RigidBody2D
  GetPtr(field: 'BodyB'): RigidBody2D
  GetPtr(field: 'NodeA'): Node
  GetPtr(field: 'NodeB'): Node
  GetPtr(field: 'ShapeA'): CollisionShape2D
  GetPtr(field: 'ShapeB'): CollisionShape2D
}
export interface PhysicsMotionStatesEventData {
  World: VariantWithPtr
  TimeStep: VariantWithFloat
  FrameNumber: VariantWithInt
  GetFloat(field: 'TimeStep'): number
  GetInt(field: 'FrameNumber'): number
  GetPtr(field: 'World'): PhysicsWorld
}
export interface PhysicsPostStepEventData {
  World: VariantWithPtr
  TimeStep: VariantWithFloat
  FrameNumber: VariantWithInt
  GetFloat(field: 'TimeStep'): number
  GetInt(field: 'FrameNumber'): number
  GetPtr(field: 'World'): PhysicsWorld
}
export interface PhysicsPreStepEventData {
  World: VariantWithPtr
  TimeStep: VariantWithFloat
  FrameNumber: VariantWithInt
  GetFloat(field: 'TimeStep'): number
  GetInt(field: 'FrameNumber'): number
  GetPtr(field: 'World'): PhysicsWorld
}
export interface PhysicsUpdateContact2DEventData {
  World: VariantWithPtr
  BodyA: VariantWithPtr
  BodyB: VariantWithPtr
  NodeA: VariantWithPtr
  NodeB: VariantWithPtr
  Contacts: VariantWithBuffer
  ShapeA: VariantWithPtr
  ShapeB: VariantWithPtr
  Enabled: VariantWithBool
  GetBool(field: 'Enabled'): boolean
  GetBuffer(field: 'Contacts'): VectorBuffer
  GetPtr(field: 'World'): PhysicsWorld2D
  GetPtr(field: 'BodyA'): RigidBody2D
  GetPtr(field: 'BodyB'): RigidBody2D
  GetPtr(field: 'NodeA'): Node
  GetPtr(field: 'NodeB'): Node
  GetPtr(field: 'ShapeA'): CollisionShape2D
  GetPtr(field: 'ShapeB'): CollisionShape2D
}
export interface PlayerSessionDisconnectedEventData {
  Connection: VariantWithPtr
  UserId: VariantWithInt64
  ReconnectTimeout: VariantWithFloat
  GetFloat(field: 'ReconnectTimeout'): number
  GetInt64(field: 'UserId'): number
  GetPtr(field: 'Connection'): Connection
}
export interface PlayerSessionJoinedEventData {
  Connection: VariantWithPtr
  UserId: VariantWithInt64
  GetInt64(field: 'UserId'): number
  GetPtr(field: 'Connection'): Connection
}
export interface PlayerSessionLeftEventData {
  UserId: VariantWithInt64
  Reason: VariantWithString
  GetInt64(field: 'UserId'): number
  GetString(field: 'Reason'): string
}
export interface PlayerSessionReconnectedEventData {
  Connection: VariantWithPtr
  UserId: VariantWithInt64
  GetInt64(field: 'UserId'): number
  GetPtr(field: 'Connection'): Connection
}
export interface PositionedEventData {
  Element: VariantWithPtr
  X: VariantWithInt
  Y: VariantWithInt
  GetInt(field: 'X'): number
  GetInt(field: 'Y'): number
  GetPtr(field: 'Element'): UIElement
}
export interface PostPreRenderUIEventData {}
export interface PostRenderUIEventData {}
export interface PostRenderUpdateEventData {
  TimeStep: VariantWithFloat
  GetFloat(field: 'TimeStep'): number
}
export interface PostUpdateEventData {
  TimeStep: VariantWithFloat
  GetFloat(field: 'TimeStep'): number
}
export interface PreEndFrameEventData {}
export interface PreRenderUIEventData {}
export interface PreRenderUpdateEventData {}
export interface PressedEventData {
  Element: VariantWithPtr
  GetPtr(field: 'Element'): UIElement
}
export interface ProgressBarChangedEventData {
  Element: VariantWithPtr
  Value: VariantWithFloat
  GetFloat(field: 'Value'): number
  GetPtr(field: 'Element'): UIElement
}
export interface ReleasedEventData {
  Element: VariantWithPtr
  GetPtr(field: 'Element'): UIElement
}
export interface ReloadFailedEventData {}
export interface ReloadFinishedEventData {}
export interface ReloadStartedEventData {}
export interface RemoteEventDataEventData {
  Connection: VariantWithPtr
  GetPtr(field: 'Connection'): Connection
}
export interface RenderPathEventEventData {
  Name: VariantWithString
  Scene: VariantWithPtr
  RenderTarget: VariantWithPtr
  GetPtr(field: 'Scene'): Scene
  GetPtr(field: 'RenderTarget'): Texture2D
  GetString(field: 'Name'): string
}
export interface RenderQualityApplyEventData {}
export interface RenderSurfaceUpdateEventData {}
export interface RenderUpdateEventData {
  TimeStep: VariantWithFloat
  GetFloat(field: 'TimeStep'): number
}
export interface ResizedEventData {
  Element: VariantWithPtr
  Width: VariantWithInt
  Height: VariantWithInt
  DX: VariantWithInt
  DY: VariantWithInt
  GetInt(field: 'Width'): number
  GetInt(field: 'Height'): number
  GetInt(field: 'DX'): number
  GetInt(field: 'DY'): number
  GetPtr(field: 'Element'): UIElement
}
export interface ResourceBackgroundLoadedEventData {
  ResourceName: VariantWithString
  Success: VariantWithBool
  Resource: VariantWithPtr
  GetBool(field: 'Success'): boolean
  GetPtr(field: 'Resource'): Resource
  GetString(field: 'ResourceName'): string
}
export interface ResourceNotFoundEventData {
  ResourceName: VariantWithString
  GetString(field: 'ResourceName'): string
}
export interface RuntimeDebuggerSelectionChangedEventData {
  Node: VariantWithPtr
  Component: VariantWithPtr
  GetPtr(field: 'Node'): Node
  GetPtr(field: 'Component'): Component
}
export interface SDLRawInputEventData {
  SDLEvent: VariantWithPtr
  Consumed: VariantWithBool
  GetBool(field: 'Consumed'): boolean
  GetPtr(field: 'SDLEvent'): SDL_Event
}
export interface SceneDrawableUpdateFinishedEventData {
  Scene: VariantWithPtr
  TimeStep: VariantWithFloat
  GetFloat(field: 'TimeStep'): number
  GetPtr(field: 'Scene'): Scene
}
export interface SceneLoadFinishedEventData {
  Scene: VariantWithPtr
  GetPtr(field: 'Scene'): Scene
}
export interface ScenePostUpdateEventData {
  Scene: VariantWithPtr
  TimeStep: VariantWithFloat
  GetFloat(field: 'TimeStep'): number
  GetPtr(field: 'Scene'): Scene
}
export interface SceneSubsystemUpdateEventData {
  Scene: VariantWithPtr
  TimeStep: VariantWithFloat
  GetFloat(field: 'TimeStep'): number
  GetPtr(field: 'Scene'): Scene
}
export interface SceneUpdateEventData {
  Scene: VariantWithPtr
  TimeStep: VariantWithFloat
  GetFloat(field: 'TimeStep'): number
  GetPtr(field: 'Scene'): Scene
}
export interface ScreenModeEventData {
  Width: VariantWithInt
  Height: VariantWithInt
  Fullscreen: VariantWithBool
  Borderless: VariantWithBool
  Resizable: VariantWithBool
  HighDPI: VariantWithBool
  Monitor: VariantWithInt
  RefreshRate: VariantWithInt
  GetBool(field: 'Fullscreen'): boolean
  GetBool(field: 'Borderless'): boolean
  GetBool(field: 'Resizable'): boolean
  GetBool(field: 'HighDPI'): boolean
  GetInt(field: 'Width'): number
  GetInt(field: 'Height'): number
  GetInt(field: 'Monitor'): number
  GetInt(field: 'RefreshRate'): number
}
export interface ScrollBarChangedEventData {
  Element: VariantWithPtr
  Value: VariantWithFloat
  GetFloat(field: 'Value'): number
  GetPtr(field: 'Element'): UIElement
}
export interface SelectionChangedEventData {
  Element: VariantWithPtr
  GetPtr(field: 'Element'): UIElement
}
export interface ServerConnectedEventData {}
export interface ServerDisconnectedEventData {}
export interface ShaderCompileEventData {
  Name: VariantWithString
  ShortName: VariantWithString
  Status: VariantWithInt
  GetInt(field: 'Status'): number
  GetString(field: 'Name'): string
  GetString(field: 'ShortName'): string
}
export interface ShaderUncompressEventData {
  Name: VariantWithString
  GetString(field: 'Name'): string
}
export interface SliderChangedEventData {
  Element: VariantWithPtr
  Value: VariantWithFloat
  GetFloat(field: 'Value'): number
  GetPtr(field: 'Element'): UIElement
}
export interface SliderPagedEventData {
  Element: VariantWithPtr
  Offset: VariantWithInt
  Pressed: VariantWithBool
  GetBool(field: 'Pressed'): boolean
  GetInt(field: 'Offset'): number
  GetPtr(field: 'Element'): UIElement
}
export interface SoundFinishedEventData {
  Node: VariantWithPtr
  SoundSource: VariantWithPtr
  Sound: VariantWithPtr
  GetPtr(field: 'Node'): Node
  GetPtr(field: 'SoundSource'): SoundSource
  GetPtr(field: 'Sound'): Sound
}
export interface TargetPositionChangedEventData {}
export interface TargetRotationChangedEventData {}
export interface TemporaryChangedEventData {
  Serializable: VariantWithPtr
  GetPtr(field: 'Serializable'): Serializable
}
export interface TerrainCreatedEventData {
  Node: VariantWithPtr
  GetPtr(field: 'Node'): Node
}
export interface TextChangedEventData {
  Element: VariantWithPtr
  Text: VariantWithString
  GetPtr(field: 'Element'): UIElement
  GetString(field: 'Text'): string
}
export interface TextEditingEventData {
  Composition: VariantWithString
  Cursor: VariantWithInt
  SelectionLength: VariantWithInt
  GetInt(field: 'Cursor'): number
  GetInt(field: 'SelectionLength'): number
  GetString(field: 'Composition'): string
}
export interface TextEntryEventData {
  Element: VariantWithPtr
  Text: VariantWithString
  GetPtr(field: 'Element'): UIElement
  GetString(field: 'Text'): string
}
export interface TextFinishedEventData {
  Element: VariantWithPtr
  Text: VariantWithString
  Value: VariantWithFloat
  GetFloat(field: 'Value'): number
  GetPtr(field: 'Element'): UIElement
  GetString(field: 'Text'): string
}
export interface TextInputEventData {
  Text: VariantWithString
  GetString(field: 'Text'): string
}
export interface TextureFroamtWarnEventData {}
export interface ToggledEventData {
  Element: VariantWithPtr
  State: VariantWithBool
  GetBool(field: 'State'): boolean
  GetPtr(field: 'Element'): UIElement
}
export interface TouchEventData {
  Element: VariantWithPtr
  X: VariantWithInt
  Y: VariantWithInt
  GetInt(field: 'X'): number
  GetInt(field: 'Y'): number
  GetPtr(field: 'Element'): UIElement
}
export interface TouchBeginEventData {
  TouchID: VariantWithInt
  X: VariantWithInt
  Y: VariantWithInt
  Pressure: VariantWithFloat
  GetFloat(field: 'Pressure'): number
  GetInt(field: 'TouchID'): number
  GetInt(field: 'X'): number
  GetInt(field: 'Y'): number
}
export interface TouchEndEventData {
  TouchID: VariantWithInt
  X: VariantWithInt
  Y: VariantWithInt
  Canceled: VariantWithBool
  GetBool(field: 'Canceled'): boolean
  GetInt(field: 'TouchID'): number
  GetInt(field: 'X'): number
  GetInt(field: 'Y'): number
}
export interface TouchMoveEventData {
  TouchID: VariantWithInt
  X: VariantWithInt
  Y: VariantWithInt
  DX: VariantWithInt
  DY: VariantWithInt
  Pressure: VariantWithFloat
  GetFloat(field: 'Pressure'): number
  GetInt(field: 'TouchID'): number
  GetInt(field: 'X'): number
  GetInt(field: 'Y'): number
  GetInt(field: 'DX'): number
  GetInt(field: 'DY'): number
}
export interface TransportConnectFailedEventData {
  Address: VariantWithString
  Port: VariantWithInt
  Protocol: VariantWithString
  Error: VariantWithString
  GetInt(field: 'Port'): number
  GetString(field: 'Address'): string
  GetString(field: 'Protocol'): string
  GetString(field: 'Error'): string
}
export interface TransportConnectedEventData {
  Address: VariantWithString
  Port: VariantWithInt
  Protocol: VariantWithString
  GetInt(field: 'Port'): number
  GetString(field: 'Address'): string
  GetString(field: 'Protocol'): string
}
export interface TransportDataEventData {
  Address: VariantWithString
  Port: VariantWithInt
  Protocol: VariantWithString
  Data: VariantWithBuffer
  GetBuffer(field: 'Data'): VectorBuffer
  GetInt(field: 'Port'): number
  GetString(field: 'Address'): string
  GetString(field: 'Protocol'): string
}
export interface TransportDisconnectedEventData {
  Address: VariantWithString
  Port: VariantWithInt
  Protocol: VariantWithString
  Reason: VariantWithString
  GetInt(field: 'Port'): number
  GetString(field: 'Address'): string
  GetString(field: 'Protocol'): string
  GetString(field: 'Reason'): string
}
export interface UIDropFileEventData {
  FileName: VariantWithString
  Element: VariantWithPtr
  X: VariantWithInt
  Y: VariantWithInt
  ElementX: VariantWithInt
  ElementY: VariantWithInt
  GetInt(field: 'X'): number
  GetInt(field: 'Y'): number
  GetInt(field: 'ElementX'): number
  GetInt(field: 'ElementY'): number
  GetPtr(field: 'Element'): UIElement
  GetString(field: 'FileName'): string
}
export interface UIMouseClickEventData {
  Element: VariantWithPtr
  X: VariantWithInt
  Y: VariantWithInt
  Button: VariantWithInt
  Buttons: VariantWithInt
  Qualifiers: VariantWithInt
  GetInt(field: 'X'): number
  GetInt(field: 'Y'): number
  GetInt(field: 'Button'): number
  GetInt(field: 'Buttons'): number
  GetInt(field: 'Qualifiers'): number
  GetPtr(field: 'Element'): UIElement
}
export interface UIMouseClickEndEventData {
  Element: VariantWithPtr
  BeginElement: VariantWithPtr
  X: VariantWithInt
  Y: VariantWithInt
  Button: VariantWithInt
  Buttons: VariantWithInt
  Qualifiers: VariantWithInt
  GetInt(field: 'X'): number
  GetInt(field: 'Y'): number
  GetInt(field: 'Button'): number
  GetInt(field: 'Buttons'): number
  GetInt(field: 'Qualifiers'): number
  GetPtr(field: 'Element'): UIElement
  GetPtr(field: 'BeginElement'): UIElement
}
export interface UIMouseClickReplayEventData {
  Control: VariantWithString
  X: VariantWithInt
  Y: VariantWithInt
  Button: VariantWithInt
  Buttons: VariantWithInt
  Qualifiers: VariantWithInt
  GetInt(field: 'X'): number
  GetInt(field: 'Y'): number
  GetInt(field: 'Button'): number
  GetInt(field: 'Buttons'): number
  GetInt(field: 'Qualifiers'): number
  GetString(field: 'Control'): string
}
export interface UIMouseClickReplayPlayEventData {
  Control: VariantWithString
  X: VariantWithInt
  Y: VariantWithInt
  Button: VariantWithInt
  Buttons: VariantWithInt
  Qualifiers: VariantWithInt
  GetInt(field: 'X'): number
  GetInt(field: 'Y'): number
  GetInt(field: 'Button'): number
  GetInt(field: 'Buttons'): number
  GetInt(field: 'Qualifiers'): number
  GetString(field: 'Control'): string
}
export interface UIMouseClickedEventData {
  Element: VariantWithPtr
  BeginElement: VariantWithPtr
  X: VariantWithInt
  Y: VariantWithInt
  Button: VariantWithInt
  Buttons: VariantWithInt
  Qualifiers: VariantWithInt
  GetInt(field: 'X'): number
  GetInt(field: 'Y'): number
  GetInt(field: 'Button'): number
  GetInt(field: 'Buttons'): number
  GetInt(field: 'Qualifiers'): number
  GetPtr(field: 'Element'): UIElement
  GetPtr(field: 'BeginElement'): UIElement
}
export interface UIMouseDoubleClickEventData {
  Element: VariantWithPtr
  X: VariantWithInt
  Y: VariantWithInt
  XBegin: VariantWithInt
  YBegin: VariantWithInt
  Button: VariantWithInt
  Buttons: VariantWithInt
  Qualifiers: VariantWithInt
  GetInt(field: 'X'): number
  GetInt(field: 'Y'): number
  GetInt(field: 'XBegin'): number
  GetInt(field: 'YBegin'): number
  GetInt(field: 'Button'): number
  GetInt(field: 'Buttons'): number
  GetInt(field: 'Qualifiers'): number
  GetPtr(field: 'Element'): UIElement
}
export interface UIMouseEnterEventData {
  Element: VariantWithPtr
  GetPtr(field: 'Element'): UIElement
}
export interface UIMouseLeaveEventData {
  Element: VariantWithPtr
  GetPtr(field: 'Element'): UIElement
}
export interface UIMouseRealClickEventData {
  Element: VariantWithPtr
  X: VariantWithInt
  Y: VariantWithInt
  Button: VariantWithInt
  Buttons: VariantWithInt
  Qualifiers: VariantWithInt
  GetInt(field: 'X'): number
  GetInt(field: 'Y'): number
  GetInt(field: 'Button'): number
  GetInt(field: 'Buttons'): number
  GetInt(field: 'Qualifiers'): number
  GetPtr(field: 'Element'): UIElement
}
export interface UnhandledKeyEventData {
  Element: VariantWithPtr
  Key: VariantWithInt
  Buttons: VariantWithInt
  Qualifiers: VariantWithInt
  GetInt(field: 'Key'): number
  GetInt(field: 'Buttons'): number
  GetInt(field: 'Qualifiers'): number
  GetPtr(field: 'Element'): UIElement
}
export interface UnknownResourceTypeEventData {
  ResourceType: VariantWithStringHash
  GetStringHash(field: 'ResourceType'): StringHash
}
export interface UpdateEventData {
  TimeStep: VariantWithFloat
  GetFloat(field: 'TimeStep'): number
}
export interface UpdateSmoothingEventData {
  Constant: VariantWithFloat
  SquaredSnapThreshold: VariantWithFloat
  GetFloat(field: 'Constant'): number
  GetFloat(field: 'SquaredSnapThreshold'): number
}
export interface UserStatEventData {
  Type: VariantWithString
  Arg: VariantWithString
  GetString(field: 'Type'): string
  GetString(field: 'Arg'): string
}
export interface ViewBakeShadowMapEventData {}
export interface ViewBuffersReadyEventData {
  View: VariantWithPtr
  Texture: VariantWithPtr
  Surface: VariantWithPtr
  Scene: VariantWithPtr
  Camera: VariantWithPtr
  GetPtr(field: 'View'): View
  GetPtr(field: 'Texture'): Texture
  GetPtr(field: 'Surface'): RenderSurface
  GetPtr(field: 'Scene'): Scene
  GetPtr(field: 'Camera'): Camera
}
export interface ViewChangedEventData {
  Element: VariantWithPtr
  X: VariantWithInt
  Y: VariantWithInt
  GetInt(field: 'X'): number
  GetInt(field: 'Y'): number
  GetPtr(field: 'Element'): UIElement
}
export interface ViewGlobalShaderParametersEventData {
  View: VariantWithPtr
  Texture: VariantWithPtr
  Surface: VariantWithPtr
  Scene: VariantWithPtr
  Camera: VariantWithPtr
  GetPtr(field: 'View'): View
  GetPtr(field: 'Texture'): Texture
  GetPtr(field: 'Surface'): RenderSurface
  GetPtr(field: 'Scene'): Scene
  GetPtr(field: 'Camera'): Camera
}
export interface VisibleChangedEventData {
  Element: VariantWithPtr
  Visible: VariantWithBool
  GetBool(field: 'Visible'): boolean
  GetPtr(field: 'Element'): UIElement
}
export interface VoxelAssemblyMemberDetachedEventData {
  Assembly: VariantWithPtr
  Volume: VariantWithPtr
  Force: VariantWithVector3
  Torque: VariantWithVector3
  BreakFactor: VariantWithFloat
  Reason: Variant
  GetFloat(field: 'BreakFactor'): number
  GetPtr(field: 'Assembly'): VoxelAssembly
  GetPtr(field: 'Volume'): VoxelVolume
  GetVector3(field: 'Force'): Vector3
  GetVector3(field: 'Torque'): Vector3
}
export interface VoxelAssemblyRootChangedEventData {
  Assembly: VariantWithPtr
  OldRoot: VariantWithPtr
  NewRoot: VariantWithPtr
  GetPtr(field: 'Assembly'): VoxelAssembly
  GetPtr(field: 'OldRoot'): VoxelVolume
  GetPtr(field: 'NewRoot'): VoxelVolume
}
export interface VoxelContactEventData {
  VolumeA: VariantWithPtr
  VolumeB: VariantWithPtr
  Position: VariantWithVector3
  Velocity: VariantWithFloat
  GetFloat(field: 'Velocity'): number
  GetPtr(field: 'VolumeA'): VoxelVolume
  GetPtr(field: 'VolumeB'): VoxelVolume
  GetVector3(field: 'Position'): Vector3
}
export interface VoxelContentReadyEventData {
  Volume: VariantWithPtr
  CollisionReady: VariantWithBool
  GetBool(field: 'CollisionReady'): boolean
  GetPtr(field: 'Volume'): VoxelVolume
}
export interface VoxelDamagedEventData {
  Volume: VariantWithPtr
  Position: VariantWithVector3
  Radius: VariantWithFloat
  Removed: VariantWithInt
  Material: VariantWithInt
  GetFloat(field: 'Radius'): number
  GetInt(field: 'Removed'): number
  GetInt(field: 'Material'): number
  GetPtr(field: 'Volume'): VoxelVolume
  GetVector3(field: 'Position'): Vector3
}
export interface VoxelFragmentFrozenEventData {
  Volume: VariantWithPtr
  Position: VariantWithVector3
  GetPtr(field: 'Volume'): VoxelVolume
  GetVector3(field: 'Position'): Vector3
}
export interface VoxelInitialSyncFinishedEventData {
  World: VariantWithPtr
  GetPtr(field: 'World'): VoxelPhysicsWorld
}
export interface VoxelSeveredEventData {
  Volume: VariantWithPtr
  Fragment: VariantWithPtr
  Voxels: VariantWithInt
  Anchored: VariantWithBool
  GetBool(field: 'Anchored'): boolean
  GetInt(field: 'Voxels'): number
  GetPtr(field: 'Volume'): VoxelVolume
  GetPtr(field: 'Fragment'): VoxelVolume
}
export interface VoxelSyncFailedEventData {
  Reason: VariantWithString
  GetString(field: 'Reason'): string
}
export interface WindowClosedEventData {}
export interface WindowPosEventData {
  X: VariantWithInt
  Y: VariantWithInt
  GetInt(field: 'X'): number
  GetInt(field: 'Y'): number
}
export interface WorldPartitionReadyEventData {
  Component: VariantWithPtr
  GetPtr(field: 'Component'): WorldPartitionComponent
}
export type FileMode = number
export declare const FILE_READ: FileMode
export declare const FILE_WRITE: FileMode
export declare const FILE_READWRITE: FileMode
export interface File extends Omit<
  Object,
  | 'mode'
  | 'open'
  | 'packaged'
  | 'name'
  | 'checksum'
  | 'position'
  | 'size'
  | 'eof'
  | 'Open'
  | 'Open'
  | 'Close'
  | 'Dispose'
  | 'Flush'
  | 'SetName'
  | 'GetMode'
  | 'IsOpen'
  | 'GetHandle'
  | 'IsPackaged'
  | 'Read'
  | 'Seek'
  | 'SeekRelative'
  | 'GetName'
  | 'GetChecksum'
  | 'GetPosition'
  | 'Tell'
  | 'GetSize'
  | 'IsEof'
  | 'ReadInt'
  | 'ReadInt64'
  | 'ReadShort'
  | 'ReadByte'
  | 'ReadUInt'
  | 'ReadUInt64'
  | 'ReadUShort'
  | 'ReadUByte'
  | 'ReadBool'
  | 'ReadFloat'
  | 'ReadDouble'
  | 'ReadIntRect'
  | 'ReadIntVector2'
  | 'ReadIntVector3'
  | 'ReadRect'
  | 'ReadVector2'
  | 'ReadVector3'
  | 'ReadPackedVector3'
  | 'ReadVector4'
  | 'ReadQuaternion'
  | 'ReadPackedQuaternion'
  | 'ReadMatrix3'
  | 'ReadMatrix3x4'
  | 'ReadMatrix4'
  | 'ReadColor'
  | 'ReadBoundingBox'
  | 'ReadString'
  | 'ReadFileID'
  | 'ReadStringHash'
  | 'ReadBuffer'
  | 'ReadResourceRef'
  | 'ReadResourceRefList'
  | 'ReadVariant'
  | 'ReadVariant'
  | 'ReadVariantVector'
  | 'ReadVariantMap'
  | 'ReadVLE'
  | 'ReadNetID'
  | 'ReadLine'
  | 'Write'
  | 'WriteInt'
  | 'WriteInt64'
  | 'WriteShort'
  | 'WriteByte'
  | 'WriteUInt'
  | 'WriteUInt64'
  | 'WriteUShort'
  | 'WriteUByte'
  | 'WriteBool'
  | 'WriteFloat'
  | 'WriteDouble'
  | 'WriteIntRect'
  | 'WriteIntVector2'
  | 'WriteIntVector3'
  | 'WriteRect'
  | 'WriteVector2'
  | 'WriteVector3'
  | 'WritePackedVector3'
  | 'WriteVector4'
  | 'WriteQuaternion'
  | 'WritePackedQuaternion'
  | 'WriteMatrix3'
  | 'WriteMatrix3x4'
  | 'WriteMatrix4'
  | 'WriteColor'
  | 'WriteBoundingBox'
  | 'WriteString'
  | 'WriteFileID'
  | 'WriteStringHash'
  | 'WriteBuffer'
  | 'WriteResourceRef'
  | 'WriteResourceRefList'
  | 'WriteVariant'
  | 'WriteVariantData'
  | 'WriteVariantVector'
  | 'WriteVariantMap'
  | 'WriteVLE'
  | 'WriteNetID'
  | 'WriteLine'
> {
  mode: FileMode
  open: boolean
  packaged: boolean
  name: string
  checksum: number
  position: number
  size: number
  eof: boolean
  Open(fileName: string, mode?: FileMode): boolean
  Open(package: PackageFile, fileName: string): boolean
  Close(): undefined
  Dispose(): undefined
  Flush(): undefined
  SetName(name: string): undefined
  GetMode(): FileMode
  IsOpen(): boolean
  GetHandle(): unknown
  IsPackaged(): boolean
  Read(size: number): VectorBuffer
  Seek(position: number): number
  SeekRelative(delta: number): number
  GetName(): string
  GetChecksum(): number
  GetPosition(): number
  Tell(): number
  GetSize(): number
  IsEof(): boolean
  ReadInt(): number
  ReadInt64(): number
  ReadShort(): number
  ReadByte(): number
  ReadUInt(): number
  ReadUInt64(): number
  ReadUShort(): number
  ReadUByte(): number
  ReadBool(): boolean
  ReadFloat(): number
  ReadDouble(): number
  ReadIntRect(): IntRect
  ReadIntVector2(): IntVector2
  ReadIntVector3(): IntVector3
  ReadRect(): Rect
  ReadVector2(): Vector2
  ReadVector3(): Vector3
  ReadPackedVector3(maxAbsCoord: number): Vector3
  ReadVector4(): Vector4
  ReadQuaternion(): Quaternion
  ReadPackedQuaternion(): Quaternion
  ReadMatrix3(): Matrix3
  ReadMatrix3x4(): Matrix3x4
  ReadMatrix4(): Matrix4
  ReadColor(): Color
  ReadBoundingBox(): BoundingBox
  ReadString(): string
  ReadFileID(): string
  ReadStringHash(): StringHash | string
  ReadBuffer(): VectorBuffer
  ReadResourceRef(): ResourceRef
  ReadResourceRefList(): ResourceRefList
  ReadVariant(): Variant
  ReadVariant(type: VariantType): Variant
  ReadVariantVector(): VariantVector
  ReadVariantMap(): VariantMap
  ReadVLE(): number
  ReadNetID(): number
  ReadLine(): string
  Write(buffer: VectorBuffer): number
  WriteInt(value: number): boolean
  WriteInt64(value: number): boolean
  WriteShort(value: number): boolean
  WriteByte(value: number): boolean
  WriteUInt(value: number): boolean
  WriteUInt64(value: number): boolean
  WriteUShort(value: number): boolean
  WriteUByte(value: number): boolean
  WriteBool(value: boolean): boolean
  WriteFloat(value: number): boolean
  WriteDouble(value: number): boolean
  WriteIntRect(value: IntRect): boolean
  WriteIntVector2(value: IntVector2): boolean
  WriteIntVector3(value: IntVector3): boolean
  WriteRect(value: Rect): boolean
  WriteVector2(value: Vector2): boolean
  WriteVector3(value: Vector3): boolean
  WritePackedVector3(value: Vector3, maxAbsCoord: number): boolean
  WriteVector4(value: Vector4): boolean
  WriteQuaternion(value: Quaternion): boolean
  WritePackedQuaternion(value: Quaternion): boolean
  WriteMatrix3(value: Matrix3): boolean
  WriteMatrix3x4(value: Matrix3x4): boolean
  WriteMatrix4(value: Matrix4): boolean
  WriteColor(value: Color): boolean
  WriteBoundingBox(value: BoundingBox): boolean
  WriteString(value: string): boolean
  WriteFileID(value: string): boolean
  WriteStringHash(value: StringHash | string): boolean
  WriteBuffer(buffer: VectorBuffer): boolean
  WriteResourceRef(value: ResourceRef): boolean
  WriteResourceRefList(value: ResourceRefList): boolean
  WriteVariant(value: VariantInput): boolean
  WriteVariantData(value: VariantInput): boolean
  WriteVariantVector(value: VariantVector): boolean
  WriteVariantMap(value: VariantMap): boolean
  WriteVLE(value: number): boolean
  WriteNetID(value: number): boolean
  WriteLine(value: string): boolean
}
export declare const File: {
  (fileName: string, mode?: FileMode): File
  (package: PackageFile, fileName: string): File
  (): File
  'new'(fileName: string, mode?: FileMode): File
  'new'(fileName: string, mode?: FileMode): File
  'new'(package: PackageFile, fileName: string): File
  'new'(package: PackageFile, fileName: string): File
  'new'(): File
}
export interface FileSelectorEntry {
  name: string
  directory: boolean
}
export declare const FileSelectorEntry: {}
export interface FileSelector extends Omit<
  Object,
  | 'defaultStyle'
  | 'window'
  | 'titleText'
  | 'fileList'
  | 'pathEdit'
  | 'fileNameEdit'
  | 'filterList'
  | 'okButton'
  | 'cancelButton'
  | 'closeButton'
  | 'title'
  | 'path'
  | 'fileName'
  | 'filter'
  | 'filterIndex'
  | 'directoryMode'
  | 'SetDefaultStyle'
  | 'SetTitle'
  | 'SetButtonTexts'
  | 'SetPath'
  | 'SetFileName'
  | 'SetFilters'
  | 'SetDirectoryMode'
  | 'UpdateElements'
  | 'GetDefaultStyle'
  | 'GetWindow'
  | 'GetTitleText'
  | 'GetFileList'
  | 'GetPathEdit'
  | 'GetFileNameEdit'
  | 'GetFilterList'
  | 'GetOKButton'
  | 'GetCancelButton'
  | 'GetCloseButton'
  | 'GetTitle'
  | 'GetPath'
  | 'GetFileName'
  | 'GetFilter'
  | 'GetFilterIndex'
  | 'GetDirectoryMode'
> {
  defaultStyle: XMLFile
  window: Window
  titleText: Text
  fileList: ListView
  pathEdit: LineEdit
  fileNameEdit: LineEdit
  filterList: DropDownList
  okButton: Button
  cancelButton: Button
  closeButton: Button
  title: string
  path: string
  fileName: string
  filter: string
  filterIndex: number
  directoryMode: boolean
  SetDefaultStyle(style: XMLFile): undefined
  SetTitle(text: string): undefined
  SetButtonTexts(okText: string, cancelText: string): undefined
  SetPath(path: string): undefined
  SetFileName(fileName: string): undefined
  SetFilters(filters: ReadonlyArray<string>, defaultIndex: number): undefined
  SetDirectoryMode(enable: boolean): undefined
  UpdateElements(): undefined
  GetDefaultStyle(): XMLFile
  GetWindow(): Window
  GetTitleText(): Text
  GetFileList(): ListView
  GetPathEdit(): LineEdit
  GetFileNameEdit(): LineEdit
  GetFilterList(): DropDownList
  GetOKButton(): Button
  GetCancelButton(): Button
  GetCloseButton(): Button
  GetTitle(): string
  GetPath(): string
  GetFileName(): string
  GetFilter(): string
  GetFilterIndex(): number
  GetDirectoryMode(): boolean
}
export declare const FileSelector: { (): FileSelector; 'new'(): FileSelector }
export interface FileSystem extends Omit<
  Object,
  | 'SetCurrentDir'
  | 'CreateDir'
  | 'SetExecuteConsoleCommands'
  | 'SystemCommand'
  | 'SystemRun'
  | 'SystemCommandAsync'
  | 'SystemRunAsync'
  | 'SystemOpen'
  | 'Copy'
  | 'Rename'
  | 'Delete'
  | 'SetLastModifiedTime'
  | 'GetCurrentDir'
  | 'GetExecuteConsoleCommands'
  | 'HasRegisteredPaths'
  | 'CheckAccess'
  | 'GetLastModifiedTime'
  | 'FileExists'
  | 'DirExists'
  | 'ScanDir'
  | 'GetProgramDir'
  | 'GetUserDocumentsDir'
  | 'GetAppPreferencesDir'
  | 'GetTemporaryDir'
  | 'HasPersistentFS'
> {
  SetCurrentDir(pathName: string): boolean
  CreateDir(pathName: string, existOk?: boolean): boolean
  SetExecuteConsoleCommands(enable: boolean): undefined
  SystemCommand(commandLine: string, redirectStdOutToLog?: boolean): number
  SystemRun(fileName: string, arguments: ReadonlyArray<string>): number
  SystemCommandAsync(commandLine: string): number
  SystemRunAsync(fileName: string, arguments: ReadonlyArray<string>): number
  SystemOpen(fileName: string, mode?: string): boolean
  Copy(srcFileName: string, destFileName: string): boolean
  Rename(srcFileName: string, destFileName: string, allowFallback?: boolean): boolean
  Delete(fileName: string): boolean
  SetLastModifiedTime(fileName: string, newTime: number): boolean
  GetCurrentDir(): string
  GetExecuteConsoleCommands(): boolean
  HasRegisteredPaths(): boolean
  CheckAccess(pathName: string): boolean
  GetLastModifiedTime(fileName: string): number
  FileExists(fileName: string): boolean
  DirExists(pathName: string): boolean
  ScanDir(
    pathName: string,
    filter: string,
    flags: number,
    recursive: boolean,
  ): ReadonlyArray<string>
  GetProgramDir(): string
  GetUserDocumentsDir(): string
  GetAppPreferencesDir(org: string, app: string): string
  GetTemporaryDir(): string
  HasPersistentFS(): boolean
}
export declare const FileSystem: {}
export declare function GetPath(fullPath: string): string
export declare function GetFileName(fullPath: string): string
export declare function GetExtension(fullPath: string, lowercaseExtension?: boolean): string
export declare function GetFileNameAndExtension(
  fullPath: string,
  lowercaseExtension?: boolean,
): string
export declare function ReplaceExtension(fullPath: string, newExtension: string): string
export declare function AddTrailingSlash(pathName: string): string
export declare function RemoveTrailingSlash(pathName: string): string
export declare function GetParentPath(pathName: string): string
export declare function GetInternalPath(pathName: string): string
export declare function GetNativePath(pathName: string): string
export declare function IsAbsolutePath(pathName: string): boolean
export declare function GetFileSizeString(memorySize: number): string
export declare function GetFileSystem(): FileSystem
export declare const SCAN_FILES: number
export declare const SCAN_DIRS: number
export declare const SCAN_HIDDEN: number
export declare const fileSystem: FileSystem
export type FloatCurveInterpolation = number
export declare const FLOAT_CURVE_CONSTANT: FloatCurveInterpolation
export declare const FLOAT_CURVE_LINEAR: FloatCurveInterpolation
export declare const FLOAT_CURVE_CUBIC: FloatCurveInterpolation
export type FloatCurveTangentMode = number
export declare const FLOAT_CURVE_TANGENT_AUTO: FloatCurveTangentMode
export declare const FLOAT_CURVE_TANGENT_USER: FloatCurveTangentMode
export declare const FLOAT_CURVE_TANGENT_BREAK: FloatCurveTangentMode
export type FloatCurveTangentWeightMode = number
export declare const FLOAT_CURVE_WEIGHT_NONE: FloatCurveTangentWeightMode
export declare const FLOAT_CURVE_WEIGHT_ARRIVE: FloatCurveTangentWeightMode
export declare const FLOAT_CURVE_WEIGHT_LEAVE: FloatCurveTangentWeightMode
export declare const FLOAT_CURVE_WEIGHT_BOTH: FloatCurveTangentWeightMode
export type FloatCurveExtrapolation = number
export declare const FLOAT_CURVE_EXTRAPOLATE_CONSTANT: FloatCurveExtrapolation
export declare const FLOAT_CURVE_EXTRAPOLATE_LINEAR: FloatCurveExtrapolation
export declare const FLOAT_CURVE_EXTRAPOLATE_CYCLE: FloatCurveExtrapolation
export declare const FLOAT_CURVE_EXTRAPOLATE_CYCLE_OFFSET: FloatCurveExtrapolation
export declare const FLOAT_CURVE_EXTRAPOLATE_OSCILLATE: FloatCurveExtrapolation
export interface FloatCurveKey {
  time: number
  value: number
  interpMode: FloatCurveInterpolation
  tangentMode: FloatCurveTangentMode
  arriveTangent: number
  leaveTangent: number
  tangentWeightMode: FloatCurveTangentWeightMode
  arriveTangentWeight: number
  leaveTangentWeight: number
}
export declare const FloatCurveKey: {
  (time: number, value: number, interpMode?: FloatCurveInterpolation): FloatCurveKey
  (): FloatCurveKey
  'new'(time: number, value: number, interpMode?: FloatCurveInterpolation): FloatCurveKey
  'new'(time: number, value: number, interpMode?: FloatCurveInterpolation): FloatCurveKey
  'new'(): FloatCurveKey
}
export interface FloatCurve {
  numKeys: number
  preInfinityExtrap: FloatCurveExtrapolation
  postInfinityExtrap: FloatCurveExtrapolation
  tension: number
  Eval(time: number, defaultValue?: number): number
  AddKey(key: FloatCurveKey): number
  SetKey(index: number, key: FloatCurveKey): boolean
  GetKey(index: number): FloatCurveKey
  RemoveKey(index: number): boolean
  ClearKeys(): undefined
  GetNumKeys(): number
  SetPreInfinityExtrap(mode: FloatCurveExtrapolation): undefined
  GetPreInfinityExtrap(): FloatCurveExtrapolation
  SetPostInfinityExtrap(mode: FloatCurveExtrapolation): undefined
  GetPostInfinityExtrap(): FloatCurveExtrapolation
  SetTension(tension: number): undefined
  GetTension(): number
}
export declare const FloatCurve: {
  (other: FloatCurve): FloatCurve
  (): FloatCurve
  'new'(other: FloatCurve): FloatCurve
  'new'(other: FloatCurve): FloatCurve
  'new'(): FloatCurve
}
export type FontType = number
export declare const FONT_NONE: FontType
export declare const FONT_FREETYPE: FontType
export declare const FONT_BITMAP: FontType
export declare const MAX_FONT_TYPES: FontType
export interface Font extends Omit<
  Resource,
  | 'absoluteGlyphOffset'
  | 'scaledGlyphOffset'
  | 'fontType'
  | 'SetAbsoluteGlyphOffset'
  | 'SetScaledGlyphOffset'
  | 'GetAbsoluteGlyphOffset'
  | 'GetScaledGlyphOffset'
  | 'GetTotalGlyphOffset'
  | 'GetFontType'
  | 'IsSDFFont'
> {
  absoluteGlyphOffset: IntVector2
  scaledGlyphOffset: Vector2
  fontType: FontType
  SetAbsoluteGlyphOffset(offset: IntVector2): undefined
  SetScaledGlyphOffset(offset: Vector2): undefined
  GetAbsoluteGlyphOffset(): IntVector2
  GetScaledGlyphOffset(): Vector2
  GetTotalGlyphOffset(pointSize: number): IntVector2
  GetFontType(): FontType
  IsSDFFont(): boolean
}
export declare const Font: {}
export interface FontManager extends Omit<Object, never> {}
export declare const FontManager: {}
export type FrustumPlane = number
export declare const PLANE_NEAR: FrustumPlane
export declare const PLANE_LEFT: FrustumPlane
export declare const PLANE_RIGHT: FrustumPlane
export declare const PLANE_UP: FrustumPlane
export declare const PLANE_DOWN: FrustumPlane
export declare const PLANE_FAR: FrustumPlane
export interface Frustum {
  Define(
    fov: number,
    aspectRatio: number,
    zoom: number,
    nearZ: number,
    farZ: number,
    transform?: Matrix3x4,
  ): undefined
  Define(near: Vector3, far: Vector3, transform?: Matrix3x4): undefined
  Define(box: BoundingBox, transform?: Matrix3x4): undefined
  Define(projection: Matrix4): undefined
  DefineOrtho(
    orthoSize: number,
    aspectRatio: number,
    zoom: number,
    nearZ: number,
    farZ: number,
    transform?: Matrix3x4,
  ): undefined
  DefineSplit(projection: Matrix4, near: number, far: number): undefined
  Transform(transform: Matrix3): undefined
  Transform(transform: Matrix3x4): undefined
  IsInside(point: Vector3): Intersection
  IsInside(sphere: Sphere): Intersection
  IsInside(box: BoundingBox): Intersection
  IsInsideFast(sphere: Sphere): Intersection
  IsInsideFast(box: BoundingBox): Intersection
  Distance(point: Vector3): number
  Transformed(transform: Matrix3): Frustum
  Transformed(transform: Matrix3x4): Frustum
  Projected(transform: Matrix4): Rect
  UpdatePlanes(): undefined
}
export declare const Frustum: {
  (frustum: Frustum): Frustum
  (): Frustum
  'new'(frustum: Frustum): Frustum
  'new'(frustum: Frustum): Frustum
  'new'(): Frustum
}
export declare const NUM_FRUSTUM_PLANES: number
export declare const NUM_FRUSTUM_VERTICES: number
export interface Geometry extends Omit<
  Object,
  | 'numVertexBuffers'
  | 'indexBuffer'
  | 'primitiveType'
  | 'indexStart'
  | 'indexCount'
  | 'vertexStart'
  | 'vertexCount'
  | 'lodDistance'
  | 'empty'
  | 'SetNumVertexBuffers'
  | 'SetVertexBuffer'
  | 'SetIndexBuffer'
  | 'SetDrawRange'
  | 'SetDrawRange'
  | 'SetLodDistance'
  | 'GetNumVertexBuffers'
  | 'GetVertexBuffer'
  | 'GetIndexBuffer'
  | 'GetPrimitiveType'
  | 'GetIndexStart'
  | 'GetIndexCount'
  | 'GetVertexStart'
  | 'GetVertexCount'
  | 'GetLodDistance'
  | 'IsEmpty'
> {
  numVertexBuffers: number
  indexBuffer: IndexBuffer
  primitiveType: PrimitiveType
  indexStart: number
  indexCount: number
  vertexStart: number
  vertexCount: number
  lodDistance: number
  empty: boolean
  SetNumVertexBuffers(num: number): boolean
  SetVertexBuffer(index: number, buffer: VertexBuffer): boolean
  SetIndexBuffer(buffer: IndexBuffer): undefined
  SetDrawRange(
    type: PrimitiveType,
    indexStart: number,
    indexCount: number,
    getUsedVertexRange?: boolean,
  ): boolean
  SetDrawRange(
    type: PrimitiveType,
    indexStart: number,
    indexCount: number,
    vertexStart: number,
    vertexCount: number,
    checkIllegal?: boolean,
  ): boolean
  SetLodDistance(distance: number): undefined
  GetNumVertexBuffers(): number
  GetVertexBuffer(index: number): VertexBuffer
  GetIndexBuffer(): IndexBuffer
  GetPrimitiveType(): PrimitiveType
  GetIndexStart(): number
  GetIndexCount(): number
  GetVertexStart(): number
  GetVertexCount(): number
  GetLodDistance(): number
  IsEmpty(): boolean
}
export declare const Geometry: { (): Geometry; 'new'(): Geometry }
export interface Graphics extends Omit<
  Object,
  | 'initialized'
  | 'windowTitle'
  | 'apiName'
  | 'windowPosition'
  | 'width'
  | 'height'
  | 'multiSample'
  | 'size'
  | 'fullscreen'
  | 'resizable'
  | 'borderless'
  | 'vSync'
  | 'refreshRate'
  | 'monitor'
  | 'tripleBuffer'
  | 'sRGB'
  | 'dither'
  | 'flushGPU'
  | 'orientations'
  | 'deviceLost'
  | 'numPrimitives'
  | 'numBatches'
  | 'dummyColorFormat'
  | 'shadowMapFormat'
  | 'hiresShadowMapFormat'
  | 'instancingSupport'
  | 'deferredSupport'
  | 'hardwareShadowSupport'
  | 'readableDepthSupport'
  | 'sRGBSupport'
  | 'sRGBWriteSupport'
  | 'monitorCount'
  | 'shaderCacheDir'
  | 'transparent'
  | 'clickThrough'
  | 'topmost'
  | 'compositionBacked'
  | 'GetComputeShaderSupport'
  | 'SetWindowTitle'
  | 'SetWindowIcon'
  | 'SetWindowPosition'
  | 'SetWindowPosition'
  | 'SetMode'
  | 'SetMode'
  | 'SetTransparent'
  | 'SetClickThrough'
  | 'SetTopmost'
  | 'SetSRGB'
  | 'SetDither'
  | 'SetFlushGPU'
  | 'SetOrientations'
  | 'ToggleFullscreen'
  | 'Maximize'
  | 'Minimize'
  | 'Raise'
  | 'Raise'
  | 'Close'
  | 'TakeScreenShot'
  | 'BeginDumpShaders'
  | 'EndDumpShaders'
  | 'PrecacheShaders'
  | 'PrecacheShaders'
  | 'SetShaderCacheDir'
  | 'ClearShaderCache'
  | 'IsInitialized'
  | 'GetExternalWindow'
  | 'GetWindowTitle'
  | 'GetApiName'
  | 'GetWindowPosition'
  | 'GetWidth'
  | 'GetHeight'
  | 'GetDPR'
  | 'GetMultiSample'
  | 'GetSize'
  | 'GetFullscreen'
  | 'GetResizable'
  | 'GetBorderless'
  | 'IsTransparent'
  | 'IsClickThrough'
  | 'IsTopmost'
  | 'IsCompositionBacked'
  | 'SetVSync'
  | 'GetVSync'
  | 'GetMonitor'
  | 'GetRefreshRate'
  | 'GetTripleBuffer'
  | 'GetSRGB'
  | 'GetDither'
  | 'GetFlushGPU'
  | 'GetOrientations'
  | 'IsDeviceLost'
  | 'GetNumPrimitives'
  | 'GetNumBatches'
  | 'GetDummyColorFormat'
  | 'GetShadowMapFormat'
  | 'GetHiresShadowMapFormat'
  | 'GetInstancingSupport'
  | 'GetDeferredSupport'
  | 'GetHardwareShadowSupport'
  | 'GetReadableDepthSupport'
  | 'GetSRGBSupport'
  | 'GetSRGBWriteSupport'
  | 'SetProfilerEnabled'
  | 'GetGpuTimingStatsString'
  | 'GetMainThreadFrameTime'
  | 'GetDesktopResolution'
  | 'GetMonitorCount'
  | 'GetShaderCacheDir'
  | 'GetCurrentMonitor'
  | 'GetMaximized'
  | 'GetDisplayDPI'
  | 'GetAlphaFormat'
  | 'GetLuminanceFormat'
  | 'GetLuminanceAlphaFormat'
  | 'GetRGBFormat'
  | 'GetRGBAFormat'
  | 'GetRGBA16Format'
  | 'GetRGBAFloat16Format'
  | 'GetRGBAFloat32Format'
  | 'GetRG16Format'
  | 'GetRGFloat16Format'
  | 'GetRGFloat32Format'
  | 'GetFloat16Format'
  | 'GetFloat32Format'
  | 'GetLinearDepthFormat'
  | 'GetDepthStencilFormat'
  | 'GetReadableDepthFormat'
  | 'GetFormat'
  | 'GetMaxBones'
> {
  initialized: boolean
  windowTitle: string
  apiName: string
  windowPosition: IntVector2
  width: number
  height: number
  multiSample: number
  size: IntVector2
  fullscreen: boolean
  resizable: boolean
  borderless: boolean
  vSync: boolean
  refreshRate: number
  monitor: number
  tripleBuffer: boolean
  sRGB: boolean
  dither: boolean
  flushGPU: boolean
  orientations: string
  deviceLost: boolean
  numPrimitives: number
  numBatches: number
  dummyColorFormat: number
  shadowMapFormat: number
  hiresShadowMapFormat: number
  instancingSupport: boolean
  deferredSupport: boolean
  hardwareShadowSupport: boolean
  readableDepthSupport: boolean
  sRGBSupport: boolean
  sRGBWriteSupport: boolean
  monitorCount: number
  shaderCacheDir: string
  transparent: boolean
  clickThrough: boolean
  topmost: boolean
  compositionBacked: boolean
  GetComputeShaderSupport(): boolean
  SetWindowTitle(windowTitle: string): undefined
  SetWindowIcon(windowIcon: Image): undefined
  SetWindowPosition(position: IntVector2): undefined
  SetWindowPosition(x: number, y: number): undefined
  SetMode(
    width: number,
    height: number,
    fullscreen: boolean,
    borderless: boolean,
    resizable: boolean,
    highDPI: boolean,
    vsync: boolean,
    tripleBuffer: boolean,
    multiSample: number,
    monitor: number,
    refreshRate: number,
  ): boolean
  SetMode(width: number, height: number): boolean
  SetTransparent(enable: boolean): undefined
  SetClickThrough(enable: boolean): undefined
  SetTopmost(enable: boolean): undefined
  SetSRGB(enable: boolean): undefined
  SetDither(enable: boolean): undefined
  SetFlushGPU(enable: boolean): undefined
  SetOrientations(orientations: string): undefined
  ToggleFullscreen(): boolean
  Maximize(): undefined
  Minimize(): undefined
  Raise(): undefined
  Raise(): undefined
  Close(): undefined
  TakeScreenShot(destImage: Image): boolean
  BeginDumpShaders(fileName: string): undefined
  EndDumpShaders(): undefined
  PrecacheShaders(source: Deserializer): undefined
  PrecacheShaders(fileName: string): undefined
  SetShaderCacheDir(path: string): undefined
  ClearShaderCache(): boolean
  IsInitialized(): boolean
  GetExternalWindow(): unknown
  GetWindowTitle(): string
  GetApiName(): string
  GetWindowPosition(): IntVector2
  GetWidth(): number
  GetHeight(): number
  GetDPR(): number
  GetMultiSample(): number
  GetSize(): IntVector2
  GetFullscreen(): boolean
  GetResizable(): boolean
  GetBorderless(): boolean
  IsTransparent(): boolean
  IsClickThrough(): boolean
  IsTopmost(): boolean
  IsCompositionBacked(): boolean
  SetVSync(enable: boolean): undefined
  GetVSync(): boolean
  GetMonitor(): number
  GetRefreshRate(): number
  GetTripleBuffer(): boolean
  GetSRGB(): boolean
  GetDither(): boolean
  GetFlushGPU(): boolean
  GetOrientations(): string
  IsDeviceLost(): boolean
  GetNumPrimitives(): number
  GetNumBatches(): number
  GetDummyColorFormat(): number
  GetShadowMapFormat(): number
  GetHiresShadowMapFormat(): number
  GetInstancingSupport(): boolean
  GetDeferredSupport(): boolean
  GetHardwareShadowSupport(): boolean
  GetReadableDepthSupport(): boolean
  GetSRGBSupport(): boolean
  GetSRGBWriteSupport(): boolean
  SetProfilerEnabled(profilerEnabled: boolean): undefined
  GetGpuTimingStatsString(): string
  GetMainThreadFrameTime(): number
  GetDesktopResolution(monitor: number): IntVector2
  GetMonitorCount(): number
  GetShaderCacheDir(): string
  GetCurrentMonitor(): number
  GetMaximized(): boolean
  GetDisplayDPI(monitor?: number): Vector3
  GetAlphaFormat(): number
  GetLuminanceFormat(): number
  GetLuminanceAlphaFormat(): number
  GetRGBFormat(): number
  GetRGBAFormat(): number
  GetRGBA16Format(): number
  GetRGBAFloat16Format(): number
  GetRGBAFloat32Format(): number
  GetRG16Format(): number
  GetRGFloat16Format(): number
  GetRGFloat32Format(): number
  GetFloat16Format(): number
  GetFloat32Format(): number
  GetLinearDepthFormat(): number
  GetDepthStencilFormat(): number
  GetReadableDepthFormat(): number
  GetFormat(formatName: string): number
  GetMaxBones(): number
}
export declare const Graphics: {}
export declare function GetGraphics(): Graphics
export declare const graphics: Graphics
export type PrimitiveType = number
export declare const TRIANGLE_LIST: PrimitiveType
export declare const LINE_LIST: PrimitiveType
export declare const POINT_LIST: PrimitiveType
export declare const TRIANGLE_STRIP: PrimitiveType
export declare const LINE_STRIP: PrimitiveType
export declare const TRIANGLE_FAN: PrimitiveType
export type GeometryType = number
export declare const GEOM_STATIC: GeometryType
export declare const GEOM_SKINNED: GeometryType
export declare const GEOM_INSTANCED: GeometryType
export declare const GEOM_BILLBOARD: GeometryType
export declare const GEOM_STATIC_NOINSTANCING: GeometryType
export declare const MAX_GEOMETRYTYPES: GeometryType
export type BlendMode = number
export declare const BLEND_REPLACE: BlendMode
export declare const BLEND_ADD: BlendMode
export declare const BLEND_MULTIPLY: BlendMode
export declare const BLEND_ALPHA: BlendMode
export declare const BLEND_ADDALPHA: BlendMode
export declare const BLEND_PREMULALPHA: BlendMode
export declare const BLEND_INVDESTALPHA: BlendMode
export declare const BLEND_SUBTRACT: BlendMode
export declare const BLEND_SUBTRACTALPHA: BlendMode
export declare const MAX_BLENDMODES: BlendMode
export type CompareMode = number
export declare const CMP_ALWAYS: CompareMode
export declare const CMP_EQUAL: CompareMode
export declare const CMP_NOTEQUAL: CompareMode
export declare const CMP_LESS: CompareMode
export declare const CMP_LESSEQUAL: CompareMode
export declare const CMP_GREATER: CompareMode
export declare const CMP_GREATEREQUAL: CompareMode
export declare const MAX_COMPAREMODES: CompareMode
export type CullMode = number
export declare const CULL_NONE: CullMode
export declare const CULL_CCW: CullMode
export declare const CULL_CW: CullMode
export declare const MAX_CULLMODES: CullMode
export type FillMode = number
export declare const FILL_SOLID: FillMode
export declare const FILL_WIREFRAME: FillMode
export declare const FILL_POINT: FillMode
export type StencilOp = number
export declare const OP_KEEP: StencilOp
export declare const OP_ZERO: StencilOp
export declare const OP_REF: StencilOp
export declare const OP_INCR: StencilOp
export declare const OP_DECR: StencilOp
export type LockState = number
export declare const LOCK_NONE: LockState
export declare const LOCK_HARDWARE: LockState
export declare const LOCK_SHADOW: LockState
export declare const LOCK_SCRATCH: LockState
export type LegacyVertexElement = number
export declare const ELEMENT_POSITION: LegacyVertexElement
export declare const ELEMENT_NORMAL: LegacyVertexElement
export declare const ELEMENT_COLOR: LegacyVertexElement
export declare const ELEMENT_TEXCOORD1: LegacyVertexElement
export declare const ELEMENT_TEXCOORD2: LegacyVertexElement
export declare const ELEMENT_CUBETEXCOORD1: LegacyVertexElement
export declare const ELEMENT_CUBETEXCOORD2: LegacyVertexElement
export declare const ELEMENT_TANGENT: LegacyVertexElement
export declare const ELEMENT_BLENDWEIGHTS: LegacyVertexElement
export declare const ELEMENT_BLENDINDICES: LegacyVertexElement
export declare const ELEMENT_INSTANCEMATRIX1: LegacyVertexElement
export declare const ELEMENT_INSTANCEMATRIX2: LegacyVertexElement
export declare const ELEMENT_INSTANCEMATRIX3: LegacyVertexElement
export declare const ELEMENT_OBJECTINDEX: LegacyVertexElement
export declare const MAX_LEGACY_VERTEX_ELEMENTS: LegacyVertexElement
export type VertexElementType = number
export declare const TYPE_INT: VertexElementType
export declare const TYPE_FLOAT: VertexElementType
export declare const TYPE_VECTOR2: VertexElementType
export declare const TYPE_VECTOR3: VertexElementType
export declare const TYPE_VECTOR4: VertexElementType
export declare const TYPE_UBYTE4: VertexElementType
export declare const TYPE_UBYTE4_NORM: VertexElementType
export declare const MAX_VERTEX_ELEMENT_TYPES: VertexElementType
export type VertexElementSemantic = number
export declare const SEM_POSITION: VertexElementSemantic
export declare const SEM_NORMAL: VertexElementSemantic
export declare const SEM_BINORMAL: VertexElementSemantic
export declare const SEM_TANGENT: VertexElementSemantic
export declare const SEM_TEXCOORD: VertexElementSemantic
export declare const SEM_COLOR: VertexElementSemantic
export declare const SEM_BLENDWEIGHTS: VertexElementSemantic
export declare const SEM_BLENDINDICES: VertexElementSemantic
export declare const SEM_OBJECTINDEX: VertexElementSemantic
export declare const MAX_VERTEX_ELEMENT_SEMANTICS: VertexElementSemantic
export type TextureFilterMode = number
export declare const FILTER_NEAREST: TextureFilterMode
export declare const FILTER_BILINEAR: TextureFilterMode
export declare const FILTER_TRILINEAR: TextureFilterMode
export declare const FILTER_ANISOTROPIC: TextureFilterMode
export declare const FILTER_NEAREST_ANISOTROPIC: TextureFilterMode
export declare const FILTER_DEFAULT: TextureFilterMode
export declare const MAX_FILTERMODES: TextureFilterMode
export type TextureAddressMode = number
export declare const ADDRESS_WRAP: TextureAddressMode
export declare const ADDRESS_MIRROR: TextureAddressMode
export declare const ADDRESS_CLAMP: TextureAddressMode
export declare const ADDRESS_BORDER: TextureAddressMode
export declare const MAX_ADDRESSMODES: TextureAddressMode
export type TextureCoordinate = number
export declare const COORD_U: TextureCoordinate
export declare const COORD_V: TextureCoordinate
export declare const COORD_W: TextureCoordinate
export declare const MAX_COORDS: TextureCoordinate
export type TextureUsage = number
export declare const TEXTURE_STATIC: TextureUsage
export declare const TEXTURE_DYNAMIC: TextureUsage
export declare const TEXTURE_RENDERTARGET: TextureUsage
export declare const TEXTURE_DEPTHSTENCIL: TextureUsage
export type CubeMapFace = number
export declare const FACE_POSITIVE_X: CubeMapFace
export declare const FACE_NEGATIVE_X: CubeMapFace
export declare const FACE_POSITIVE_Y: CubeMapFace
export declare const FACE_NEGATIVE_Y: CubeMapFace
export declare const FACE_POSITIVE_Z: CubeMapFace
export declare const FACE_NEGATIVE_Z: CubeMapFace
export declare const MAX_CUBEMAP_FACES: CubeMapFace
export type RenderSurfaceUpdateMode = number
export declare const SURFACE_MANUALUPDATE: RenderSurfaceUpdateMode
export declare const SURFACE_UPDATEVISIBLE: RenderSurfaceUpdateMode
export declare const SURFACE_UPDATEALWAYS: RenderSurfaceUpdateMode
export type ShaderType = number
export declare const VS: ShaderType
export declare const PS: ShaderType
export type BuiltinTexture = number
export declare const BUILTIN_TEXTURE_NONE: BuiltinTexture
export declare const BUILTIN_TEXTURE_ENVIRONMENT_BRDF: BuiltinTexture
export declare const BUILTIN_TEXTURE_VOXEL_PALETTE_REPLICATED: BuiltinTexture
export declare const BUILTIN_TEXTURE_VOXEL_PALETTE_LOCAL: BuiltinTexture
export type TextureUnit = number
export declare const TU_DIFFUSE: TextureUnit
export declare const TU_ALBEDOBUFFER: TextureUnit
export declare const TU_NORMAL: TextureUnit
export declare const TU_NORMALBUFFER: TextureUnit
export declare const TU_SPECULAR: TextureUnit
export declare const TU_EMISSIVE: TextureUnit
export declare const TU_ENVIRONMENT: TextureUnit
export type FaceCameraMode = number
export declare const FC_NONE: FaceCameraMode
export declare const FC_ROTATE_XYZ: FaceCameraMode
export declare const FC_ROTATE_Y: FaceCameraMode
export declare const FC_LOOKAT_XYZ: FaceCameraMode
export declare const FC_LOOKAT_Y: FaceCameraMode
export declare const FC_LOOKAT_MIXED: FaceCameraMode
export declare const FC_DIRECTION: FaceCameraMode
export type ShadowQuality = number
export declare const SHADOWQUALITY_SIMPLE_16BIT: ShadowQuality
export declare const SHADOWQUALITY_SIMPLE_24BIT: ShadowQuality
export declare const SHADOWQUALITY_PCF_16BIT: ShadowQuality
export declare const SHADOWQUALITY_PCF_24BIT: ShadowQuality
export declare const SHADOWQUALITY_VSM: ShadowQuality
export declare const SHADOWQUALITY_BLUR_VSM: ShadowQuality
export type ShadowCascadeLayout = number
export declare const SHADOW_CASCADE_DESKTOP: ShadowCascadeLayout
export declare const SHADOW_CASCADE_MOBILE: ShadowCascadeLayout
export type VolumetricFogQuality = number
export declare const VOLUMETRIC_FOG_QUALITY_LOW: VolumetricFogQuality
export declare const VOLUMETRIC_FOG_QUALITY_HIGH: VolumetricFogQuality
export declare const VOLUMETRIC_FOG_QUALITY_ULTRA: VolumetricFogQuality
export type MaterialQuality = number
export declare const QUALITY_LOW: MaterialQuality
export declare const QUALITY_MEDIUM: MaterialQuality
export declare const QUALITY_HIGH: MaterialQuality
export declare const QUALITY_MAX: MaterialQuality
export type ClearTarget = number
export declare const CLEAR_COLOR: ClearTarget
export declare const CLEAR_DEPTH: ClearTarget
export declare const CLEAR_STENCIL: ClearTarget
export type VertexMask = number
export declare const MASK_NONE: VertexMask
export declare const MASK_POSITION: VertexMask
export declare const MASK_NORMAL: VertexMask
export declare const MASK_COLOR: VertexMask
export declare const MASK_TEXCOORD1: VertexMask
export declare const MASK_TEXCOORD2: VertexMask
export declare const MASK_CUBETEXCOORD1: VertexMask
export declare const MASK_CUBETEXCOORD2: VertexMask
export declare const MASK_TANGENT: VertexMask
export declare const MASK_BLENDWEIGHTS: VertexMask
export declare const MASK_BLENDINDICES: VertexMask
export declare const MASK_INSTANCEMATRIX1: VertexMask
export declare const MASK_INSTANCEMATRIX2: VertexMask
export declare const MASK_INSTANCEMATRIX3: VertexMask
export declare const MASK_OBJECTINDEX: VertexMask
export interface VertexElement {
  type: VertexElementType
  semantic: VertexElementSemantic
  index: number
  perInstance: boolean
  offset: number
}
export declare const VertexElement: {
  (
    type: VertexElementType,
    semantic: VertexElementSemantic,
    index?: number,
    perInstance?: boolean,
  ): VertexElement
  (): VertexElement
  'new'(
    type: VertexElementType,
    semantic: VertexElementSemantic,
    index?: number,
    perInstance?: boolean,
  ): VertexElement
  'new'(
    type: VertexElementType,
    semantic: VertexElementSemantic,
    index?: number,
    perInstance?: boolean,
  ): VertexElement
  'new'(): VertexElement
}
export declare const MAX_MATERIAL_TEXTURE_UNITS: number
export type GrassPlantType = number
export declare const GRASS_PLANT_BLADE: GrassPlantType
export declare const GRASS_PLANT_FLOWER: GrassPlantType
export interface GrassField extends Omit<
  Drawable,
  | 'material'
  | 'density'
  | 'plantType'
  | 'petalCount'
  | 'flowerSize'
  | 'flowerCup'
  | 'bladeHeight'
  | 'bladeWidth'
  | 'lean'
  | 'clumpSize'
  | 'clumpHeightVariation'
  | 'clumpPointing'
  | 'viewDistance'
  | 'lodDistance'
  | 'farLodDistance'
  | 'densityFalloffDistance'
  | 'maxSlope'
  | 'windDirection'
  | 'windStrength'
  | 'windSpeed'
  | 'gustSize'
  | 'flutter'
  | 'densityMap'
  | 'densityChannel'
  | 'densityRange'
  | 'colorMap'
  | 'controlMap'
  | 'fieldSize'
  | 'interactionStrength'
  | 'trampleRecoveryTime'
  | 'trampleAreaSize'
  | 'supported'
  | 'SetMaterial'
  | 'SetDensity'
  | 'SetPlantType'
  | 'SetPetalCount'
  | 'SetFlowerSize'
  | 'SetFlowerCup'
  | 'SetBladeHeight'
  | 'SetBladeWidth'
  | 'SetLean'
  | 'SetClumpSize'
  | 'SetClumpHeightVariation'
  | 'SetClumpPointing'
  | 'SetViewDistance'
  | 'SetLodDistance'
  | 'SetFarLodDistance'
  | 'SetDensityFalloffDistance'
  | 'SetMaxSlope'
  | 'SetWindDirection'
  | 'SetWindStrength'
  | 'SetWindSpeed'
  | 'SetGustSize'
  | 'SetFlutter'
  | 'SetDensityMap'
  | 'SetDensityChannel'
  | 'SetDensityRange'
  | 'SetColorMap'
  | 'SetControlMap'
  | 'SetFieldSize'
  | 'SetInteractor'
  | 'ClearInteractors'
  | 'SetInteractionStrength'
  | 'SetTrampleRecoveryTime'
  | 'SetTrampleAreaSize'
  | 'GetMaterial'
  | 'GetDensity'
  | 'GetPlantType'
  | 'GetPetalCount'
  | 'GetFlowerSize'
  | 'GetFlowerCup'
  | 'GetBladeHeight'
  | 'GetBladeWidth'
  | 'GetLean'
  | 'GetClumpSize'
  | 'GetClumpHeightVariation'
  | 'GetClumpPointing'
  | 'GetViewDistance'
  | 'GetLodDistance'
  | 'GetFarLodDistance'
  | 'GetDensityFalloffDistance'
  | 'GetMaxSlope'
  | 'GetWindDirection'
  | 'GetWindStrength'
  | 'GetWindSpeed'
  | 'GetGustSize'
  | 'GetFlutter'
  | 'GetDensityMap'
  | 'GetDensityChannel'
  | 'GetDensityRange'
  | 'GetColorMap'
  | 'GetControlMap'
  | 'GetFieldSize'
  | 'GetInteractionStrength'
  | 'GetTrampleRecoveryTime'
  | 'GetTrampleAreaSize'
  | 'IsSupported'
> {
  material: Material
  density: number
  plantType: GrassPlantType
  petalCount: number
  flowerSize: number
  flowerCup: number
  bladeHeight: Vector2
  bladeWidth: Vector2
  lean: number
  clumpSize: number
  clumpHeightVariation: number
  clumpPointing: number
  viewDistance: number
  lodDistance: number
  farLodDistance: number
  densityFalloffDistance: number
  maxSlope: number
  windDirection: Vector2
  windStrength: number
  windSpeed: number
  gustSize: number
  flutter: number
  densityMap: Texture2D
  densityChannel: number
  densityRange: Vector2
  colorMap: Texture2D
  controlMap: Texture2D
  fieldSize: Vector2
  interactionStrength: number
  trampleRecoveryTime: number
  trampleAreaSize: number
  supported: boolean
  SetMaterial(material: Material | undefined): undefined
  SetDensity(density: number): undefined
  SetPlantType(type: GrassPlantType): undefined
  SetPetalCount(count: number): undefined
  SetFlowerSize(radius: number): undefined
  SetFlowerCup(cup: number): undefined
  SetBladeHeight(range: Vector2): undefined
  SetBladeWidth(range: Vector2): undefined
  SetLean(lean: number): undefined
  SetClumpSize(size: number): undefined
  SetClumpHeightVariation(variation: number): undefined
  SetClumpPointing(pointing: number): undefined
  SetViewDistance(distance: number): undefined
  SetLodDistance(distance: number): undefined
  SetFarLodDistance(distance: number): undefined
  SetDensityFalloffDistance(distance: number): undefined
  SetMaxSlope(degrees: number): undefined
  SetWindDirection(direction: Vector2): undefined
  SetWindStrength(strength: number): undefined
  SetWindSpeed(speed: number): undefined
  SetGustSize(size: number): undefined
  SetFlutter(flutter: number): undefined
  SetDensityMap(texture: Texture2D | undefined): undefined
  SetDensityChannel(channel: number): undefined
  SetDensityRange(range: Vector2): undefined
  SetColorMap(texture: Texture2D | undefined): undefined
  SetControlMap(texture: Texture2D | undefined): undefined
  SetFieldSize(size: Vector2): undefined
  SetInteractor(index: number, position: Vector3, radius: number): undefined
  ClearInteractors(): undefined
  SetInteractionStrength(strength: number): undefined
  SetTrampleRecoveryTime(seconds: number): undefined
  SetTrampleAreaSize(size: number): undefined
  GetMaterial(): Material
  GetDensity(): number
  GetPlantType(): GrassPlantType
  GetPetalCount(): number
  GetFlowerSize(): number
  GetFlowerCup(): number
  GetBladeHeight(): Vector2
  GetBladeWidth(): Vector2
  GetLean(): number
  GetClumpSize(): number
  GetClumpHeightVariation(): number
  GetClumpPointing(): number
  GetViewDistance(): number
  GetLodDistance(): number
  GetFarLodDistance(): number
  GetDensityFalloffDistance(): number
  GetMaxSlope(): number
  GetWindDirection(): Vector2
  GetWindStrength(): number
  GetWindSpeed(): number
  GetGustSize(): number
  GetFlutter(): number
  GetDensityMap(): Texture2D
  GetDensityChannel(): number
  GetDensityRange(): Vector2
  GetColorMap(): Texture2D
  GetControlMap(): Texture2D
  GetFieldSize(): Vector2
  GetInteractionStrength(): number
  GetTrampleRecoveryTime(): number
  GetTrampleAreaSize(): number
  IsSupported(): boolean
}
export declare const GrassField: {}
export declare const MAX_GRASS_INTERACTORS: number
export type HttpMethod = number
export declare const HTTP_GET: HttpMethod
export declare const HTTP_POST: HttpMethod
export declare const HTTP_PUT: HttpMethod
export declare const HTTP_DELETE: HttpMethod
export declare const HTTP_PATCH: HttpMethod
export interface HttpClient extends Omit<
  RefCounted,
  | 'SetUrl'
  | 'SetMethod'
  | 'AddQuery'
  | 'AddHeader'
  | 'SetBody'
  | 'SetContentType'
  | 'SetTimeout'
  | 'OnSuccess'
  | 'OnError'
  | 'OnProgress'
  | 'Send'
  | 'Cancel'
  | 'GetContext'
> {
  SetUrl(url: string): HttpClient
  SetMethod(method: HttpMethod): HttpClient
  AddQuery(key: string, value: string): HttpClient
  AddHeader(key: string, value: string): HttpClient
  SetBody(data: string): HttpClient
  SetContentType(contentType: string): HttpClient
  SetTimeout(msecs: number): HttpClient
  OnSuccess(callback: (client: HttpClient, response: HttpResponse) => void): HttpClient
  OnError(callback: (client: HttpClient, statusCode: number, error: string) => void): HttpClient
  OnProgress(callback: (client: HttpClient, downloaded: number, total: number) => void): HttpClient
  Send(): undefined
  Cancel(): undefined
  GetContext(): Context
}
export declare const HttpClient: {}
export interface HttpManager extends Omit<
  Object,
  'activeRequestCount' | 'Create' | 'CancelAllRequests' | 'GetActiveRequestCount'
> {
  activeRequestCount: number
  Create(): HttpClient
  CancelAllRequests(): undefined
  GetActiveRequestCount(): number
}
export declare const HttpManager: {}
export declare function GetHttp(): HttpManager
export declare const http: HttpManager
export type HttpRequestState = number
export declare const HTTP_INITIALIZING: HttpRequestState
export declare const HTTP_ERROR: HttpRequestState
export declare const HTTP_OPEN: HttpRequestState
export declare const HTTP_CLOSED: HttpRequestState
export interface HttpRequest extends Omit<
  RefCounted,
  | 'URL'
  | 'verb'
  | 'error'
  | 'state'
  | 'availableSize'
  | 'open'
  | 'GetURL'
  | 'GetVerb'
  | 'GetError'
  | 'GetState'
  | 'GetAvailableSize'
  | 'IsOpen'
  | 'Read'
  | 'IsEof'
  | 'ReadInt'
  | 'ReadShort'
  | 'ReadByte'
  | 'ReadUInt'
  | 'ReadUShort'
  | 'ReadUByte'
  | 'ReadBool'
  | 'ReadFloat'
  | 'ReadDouble'
  | 'ReadIntRect'
  | 'ReadIntVector2'
  | 'ReadIntVector3'
  | 'ReadRect'
  | 'ReadVector2'
  | 'ReadVector3'
  | 'ReadPackedVector3'
  | 'ReadVector4'
  | 'ReadQuaternion'
  | 'ReadPackedQuaternion'
  | 'ReadMatrix3'
  | 'ReadMatrix3x4'
  | 'ReadMatrix4'
  | 'ReadColor'
  | 'ReadBoundingBox'
  | 'ReadString'
  | 'ReadFileID'
  | 'ReadStringHash'
  | 'ReadBuffer'
  | 'ReadResourceRef'
  | 'ReadResourceRefList'
  | 'ReadVariant'
  | 'ReadVariant'
  | 'ReadVariantVector'
  | 'ReadVariantMap'
  | 'ReadVLE'
  | 'ReadNetID'
  | 'ReadLine'
> {
  URL: string
  verb: string
  error: string
  state: HttpRequestState
  availableSize: number
  open: boolean
  GetURL(): string
  GetVerb(): string
  GetError(): string
  GetState(): HttpRequestState
  GetAvailableSize(): number
  IsOpen(): boolean
  Read(size: number): VectorBuffer
  IsEof(): boolean
  ReadInt(): number
  ReadShort(): number
  ReadByte(): number
  ReadUInt(): number
  ReadUShort(): number
  ReadUByte(): number
  ReadBool(): boolean
  ReadFloat(): number
  ReadDouble(): number
  ReadIntRect(): IntRect
  ReadIntVector2(): IntVector2
  ReadIntVector3(): IntVector3
  ReadRect(): Rect
  ReadVector2(): Vector2
  ReadVector3(): Vector3
  ReadPackedVector3(maxAbsCoord: number): Vector3
  ReadVector4(): Vector4
  ReadQuaternion(): Quaternion
  ReadPackedQuaternion(): Quaternion
  ReadMatrix3(): Matrix3
  ReadMatrix3x4(): Matrix3x4
  ReadMatrix4(): Matrix4
  ReadColor(): Color
  ReadBoundingBox(): BoundingBox
  ReadString(): string
  ReadFileID(): string
  ReadStringHash(): StringHash | string
  ReadBuffer(): VectorBuffer
  ReadResourceRef(): ResourceRef
  ReadResourceRefList(): ResourceRefList
  ReadVariant(): Variant
  ReadVariant(type: VariantType): Variant
  ReadVariantVector(): VariantVector
  ReadVariantMap(): VariantMap
  ReadVLE(): number
  ReadNetID(): number
  ReadLine(): string
}
export declare const HttpRequest: {}
export interface HttpResponse {
  statusCode: number
  statusText: string
  success: boolean
  dataAsString: string
  downloadedBytes: number
  totalBytes: number
  progress: number
  GetStatusCode(): number
  GetStatusText(): string
  IsSuccess(): boolean
  GetDataAsString(): string
  GetHeader(name: string): string
  GetDownloadedBytes(): number
  GetTotalBytes(): number
  GetProgress(): number
}
export declare const HttpResponse: {}
export interface IKConstraint extends Omit<
  Component,
  | 'GetStiffness'
  | 'SetStiffness'
  | 'GetStretchiness'
  | 'SetStretchiness'
  | 'GetLengthConstraints'
  | 'SetLengthConstraints'
> {
  GetStiffness(): number
  SetStiffness(stiffness: number): undefined
  GetStretchiness(): number
  SetStretchiness(stretchiness: number): undefined
  GetLengthConstraints(): Vector2
  SetLengthConstraints(lengthConstraints: Vector2): undefined
}
export declare const IKConstraint: {}
export interface IKEffector extends Omit<
  Component,
  | 'targetNode'
  | 'targetName'
  | 'targetPosition'
  | 'targetRotation'
  | 'chainLength'
  | 'weight'
  | 'rotationWeight'
  | 'rotationDecay'
  | 'WEIGHT_NLERP'
  | 'INHERIT_PARENT_ROTATION'
  | 'GetTargetNode'
  | 'SetTargetNode'
  | 'GetTargetName'
  | 'SetTargetName'
  | 'GetTargetPosition'
  | 'SetTargetPosition'
  | 'GetTargetRotation'
  | 'SetTargetRotation'
  | 'GetChainLength'
  | 'SetChainLength'
  | 'GetWeight'
  | 'SetWeight'
  | 'GetRotationWeight'
  | 'SetRotationWeight'
  | 'GetRotationDecay'
  | 'SetRotationDecay'
> {
  targetNode: Node
  targetName: string
  targetPosition: Vector3
  targetRotation: Quaternion
  chainLength: number
  weight: number
  rotationWeight: number
  rotationDecay: number
  WEIGHT_NLERP: boolean
  INHERIT_PARENT_ROTATION: boolean
  GetTargetNode(): Node
  SetTargetNode(targetNode: Node): undefined
  GetTargetName(): string
  SetTargetName(nodeName: string): undefined
  GetTargetPosition(): Vector3
  SetTargetPosition(targetPosition: Vector3): undefined
  GetTargetRotation(): Quaternion
  SetTargetRotation(targetRotation: Quaternion): undefined
  GetChainLength(): number
  SetChainLength(chainLength: number): undefined
  GetWeight(): number
  SetWeight(weight: number): undefined
  GetRotationWeight(): number
  SetRotationWeight(weight: number): undefined
  GetRotationDecay(): number
  SetRotationDecay(decay: number): undefined
}
export declare const IKEffector: {}
export interface IKSolver extends Omit<
  Component,
  | 'algorithm'
  | 'maximumIterations'
  | 'tolerance'
  | 'JOINT_ROTATIONS'
  | 'TARGET_ROTATIONS'
  | 'UPDATE_ORIGINAL_POSE'
  | 'UPDATE_ACTIVE_POSE'
  | 'USE_ORIGINAL_POSE'
  | 'CONSTRAINTS'
  | 'AUTO_SOLVE'
  | 'ONE_BONE'
  | 'TWO_BONE'
  | 'FABRIK'
  | 'RebuildChainTrees'
  | 'RecalculateSegmentLengths'
  | 'CalculateJointRotations'
  | 'Solve'
  | 'ApplyOriginalPoseToScene'
  | 'ApplySceneToOriginalPose'
  | 'ApplyActivePoseToScene'
  | 'ApplySceneToActivePose'
  | 'ApplyOriginalPoseToActivePose'
  | 'DrawDebugGeometry'
> {
  algorithm: Algorithm
  maximumIterations: number
  tolerance: number
  JOINT_ROTATIONS: boolean
  TARGET_ROTATIONS: boolean
  UPDATE_ORIGINAL_POSE: boolean
  UPDATE_ACTIVE_POSE: boolean
  USE_ORIGINAL_POSE: boolean
  CONSTRAINTS: boolean
  AUTO_SOLVE: boolean
  ONE_BONE: number
  TWO_BONE: number
  FABRIK: number
  RebuildChainTrees(): undefined
  RecalculateSegmentLengths(): undefined
  CalculateJointRotations(): undefined
  Solve(): undefined
  ApplyOriginalPoseToScene(): undefined
  ApplySceneToOriginalPose(): undefined
  ApplyActivePoseToScene(): undefined
  ApplySceneToActivePose(): undefined
  ApplyOriginalPoseToActivePose(): undefined
  DrawDebugGeometry(depthTest: boolean): undefined
}
export declare const IKSolver: {}
export type CompressedFormat = number
export declare const CF_NONE: CompressedFormat
export declare const CF_RGBA: CompressedFormat
export declare const CF_DXT1: CompressedFormat
export declare const CF_DXT3: CompressedFormat
export declare const CF_DXT5: CompressedFormat
export declare const CF_ETC1: CompressedFormat
export declare const CF_PVRTC_RGB_2BPP: CompressedFormat
export declare const CF_PVRTC_RGBA_2BPP: CompressedFormat
export declare const CF_PVRTC_RGB_4BPP: CompressedFormat
export declare const CF_PVRTC_RGBA_4BPP: CompressedFormat
export interface Image extends Omit<
  Resource,
  | 'width'
  | 'height'
  | 'depth'
  | 'components'
  | 'compressed'
  | 'compressedFormat'
  | 'numCompressedLevels'
  | 'cubemap'
  | 'array'
  | 'sRGB'
  | 'SetSize'
  | 'SetSize'
  | 'SetPixel'
  | 'SetPixel'
  | 'SetPixelInt'
  | 'SetPixelInt'
  | 'LoadColorLUT'
  | 'LoadColorLUT'
  | 'FlipHorizontal'
  | 'FlipVertical'
  | 'Resize'
  | 'Clear'
  | 'ClearInt'
  | 'SaveBMP'
  | 'SavePNG'
  | 'SaveTGA'
  | 'SaveJPG'
  | 'SaveDDS'
  | 'SaveWEBP'
  | 'GetPixel'
  | 'GetPixel'
  | 'GetPixelInt'
  | 'GetPixelInt'
  | 'GetPixelBilinear'
  | 'GetPixelTrilinear'
  | 'GetWidth'
  | 'GetHeight'
  | 'GetDepth'
  | 'GetComponents'
  | 'IsCompressed'
  | 'GetCompressedFormat'
  | 'GetNumCompressedLevels'
  | 'GetSubimage'
  | 'SetSubimage'
  | 'IsCubemap'
  | 'IsArray'
  | 'IsSRGB'
  | 'HasAlphaChannel'
> {
  width: number
  height: number
  depth: number
  components: number
  compressed: boolean
  compressedFormat: CompressedFormat
  numCompressedLevels: number
  cubemap: boolean
  array: boolean
  sRGB: boolean
  SetSize(width: number, height: number, components: number): boolean
  SetSize(width: number, height: number, depth: number, components: number): boolean
  SetPixel(x: number, y: number, color: Color): undefined
  SetPixel(x: number, y: number, z: number, color: Color): undefined
  SetPixelInt(x: number, y: number, uintColor: number): undefined
  SetPixelInt(x: number, y: number, z: number, uintColor: number): undefined
  LoadColorLUT(source: Deserializer): boolean
  LoadColorLUT(fileName: string): boolean
  FlipHorizontal(): boolean
  FlipVertical(): boolean
  Resize(width: number, height: number): boolean
  Clear(color: Color): undefined
  ClearInt(uintColor: number): undefined
  SaveBMP(fileName: string): boolean
  SavePNG(fileName: string): boolean
  SaveTGA(fileName: string): boolean
  SaveJPG(fileName: string, quality: number): boolean
  SaveDDS(fileName: string): boolean
  SaveWEBP(fileName: string, compression?: number): boolean
  GetPixel(x: number, y: number): Color
  GetPixel(x: number, y: number, z: number): Color
  GetPixelInt(x: number, y: number): number
  GetPixelInt(x: number, y: number, z: number): number
  GetPixelBilinear(x: number, y: number): Color
  GetPixelTrilinear(x: number, y: number, z: number): Color
  GetWidth(): number
  GetHeight(): number
  GetDepth(): number
  GetComponents(): number
  IsCompressed(): boolean
  GetCompressedFormat(): CompressedFormat
  GetNumCompressedLevels(): number
  GetSubimage(rect: IntRect): Image
  SetSubimage(image: Image, rect: IntRect): boolean
  IsCubemap(): boolean
  IsArray(): boolean
  IsSRGB(): boolean
  HasAlphaChannel(): boolean
}
export declare const Image: { (): Image; 'new'(): Image }
export interface IndexBuffer extends Omit<
  Object,
  | 'shadowed'
  | 'dynamic'
  | 'indexCount'
  | 'indexSize'
  | 'SetShadowed'
  | 'SetSize'
  | 'SetData'
  | 'SetDataRange'
  | 'GetData'
  | 'IsShadowed'
  | 'IsDynamic'
  | 'GetIndexCount'
  | 'GetIndexSize'
> {
  shadowed: boolean
  dynamic: boolean
  indexCount: number
  indexSize: number
  SetShadowed(enable: boolean): undefined
  SetSize(indexCount: number, largeIndices: boolean, dynamic?: boolean): boolean
  SetData(data: VectorBuffer): boolean
  SetDataRange(data: VectorBuffer, start: number, count: number, discard?: boolean): boolean
  GetData(): VectorBuffer
  IsShadowed(): boolean
  IsDynamic(): boolean
  GetIndexCount(): number
  GetIndexSize(): number
}
export declare const IndexBuffer: { (): IndexBuffer; 'new'(): IndexBuffer }
export type MouseMode = number
export declare const MM_ABSOLUTE: MouseMode
export declare const MM_RELATIVE: MouseMode
export declare const MM_WRAP: MouseMode
export declare const MM_FREE: MouseMode
export interface TouchState {
  touchID: number
  position: IntVector2
  lastPosition: IntVector2
  delta: IntVector2
  pressure: number
  touchedElement: UIElement
  GetTouchedElement(): UIElement
}
export declare const TouchState: {}
export interface JoystickState {
  name: string
  joystickID: number
  controller: boolean
  numButtons: number
  numAxes: number
  numHats: number
  IsController(): boolean
  GetNumButtons(): number
  GetNumAxes(): number
  GetNumHats(): number
  GetButtonDown(index: number): boolean
  GetButtonPress(index: number): boolean
  GetAxisPosition(index: number): number
  GetHatPosition(index: number): number
}
export declare const JoystickState: {}
export interface Input extends Omit<
  Object,
  | 'qualifiers'
  | 'mousePosition'
  | 'mouseMove'
  | 'mouseMoveX'
  | 'mouseMoveY'
  | 'mouseMoveWheel'
  | 'inputScale'
  | 'numTouches'
  | 'apiLevel'
  | 'numJoysticks'
  | 'toggleFullscreen'
  | 'screenKeyboardSupport'
  | 'webGamepadPickerSupport'
  | 'mouseMode'
  | 'screenKeyboardVisible'
  | 'touchEmulation'
  | 'mouseVisible'
  | 'mouseGrabbed'
  | 'mouseLocked'
  | 'focus'
  | 'minimized'
  | 'SetToggleFullscreen'
  | 'SetMouseVisible'
  | 'ResetMouseVisible'
  | 'SetMouseGrabbed'
  | 'ResetMouseGrabbed'
  | 'SetMouseMode'
  | 'ResetMouseMode'
  | 'IsMouseLocked'
  | 'AddScreenJoystick'
  | 'RemoveScreenJoystick'
  | 'SetScreenJoystickVisible'
  | 'SetScreenKeyboardVisible'
  | 'ShowWebGamepadPicker'
  | 'SetTouchEmulation'
  | 'EnableAccelerometer'
  | 'DisableAccelerometer'
  | 'IsAccelerometerEnabled'
  | 'RecordGesture'
  | 'SaveGestures'
  | 'SaveGestures'
  | 'SaveGesture'
  | 'SaveGesture'
  | 'LoadGestures'
  | 'LoadGestures'
  | 'RemoveGesture'
  | 'RemoveAllGestures'
  | 'SetMousePosition'
  | 'CenterMousePosition'
  | 'GetKeyFromName'
  | 'GetKeyFromScancode'
  | 'GetKeyName'
  | 'GetScancodeFromKey'
  | 'GetScancodeFromName'
  | 'GetScancodeName'
  | 'GetKeyDown'
  | 'GetKeyPress'
  | 'GetKeyRelease'
  | 'GetScancodeDown'
  | 'GetScancodePress'
  | 'GetScancodeRelease'
  | 'GetMouseButtonDown'
  | 'GetMouseButtonPress'
  | 'GetMouseButtonRelease'
  | 'GetQualifierDown'
  | 'GetQualifierPress'
  | 'GetQualifierRelease'
  | 'GetQualifiers'
  | 'GetMousePosition'
  | 'GetMouseMove'
  | 'GetMouseMoveX'
  | 'GetMouseMoveY'
  | 'GetMouseMoveWheel'
  | 'GetInputScale'
  | 'GetNumTouches'
  | 'GetTouch'
  | 'GetApiLevel'
  | 'GetNumJoysticks'
  | 'GetJoystick'
  | 'GetJoystickByIndex'
  | 'GetJoystickByName'
  | 'GetToggleFullscreen'
  | 'GetScreenKeyboardSupport'
  | 'GetWebGamepadPickerSupport'
  | 'IsScreenJoystickVisible'
  | 'IsScreenKeyboardVisible'
  | 'GetTouchEmulation'
  | 'IsMouseVisible'
  | 'IsMouseGrabbed'
  | 'GetMouseMode'
  | 'HasFocus'
  | 'IsMinimized'
> {
  qualifiers: number
  mousePosition: IntVector2
  mouseMove: IntVector2
  mouseMoveX: number
  mouseMoveY: number
  mouseMoveWheel: number
  inputScale: Vector2
  numTouches: number
  apiLevel: number
  numJoysticks: number
  toggleFullscreen: boolean
  screenKeyboardSupport: boolean
  webGamepadPickerSupport: boolean
  mouseMode: MouseMode
  screenKeyboardVisible: boolean
  touchEmulation: boolean
  mouseVisible: boolean
  mouseGrabbed: boolean
  mouseLocked: boolean
  focus: boolean
  minimized: boolean
  SetToggleFullscreen(enable: boolean): undefined
  SetMouseVisible(enable: boolean, suppressEvent?: boolean): undefined
  ResetMouseVisible(): undefined
  SetMouseGrabbed(grab: boolean, suppressEvent?: boolean): undefined
  ResetMouseGrabbed(): undefined
  SetMouseMode(mode: MouseMode, suppressEvent?: boolean): undefined
  ResetMouseMode(): undefined
  IsMouseLocked(): boolean
  AddScreenJoystick(layoutFile?: XMLFile, styleFile?: XMLFile): number
  RemoveScreenJoystick(id: number): boolean
  SetScreenJoystickVisible(id: number, enable: boolean): undefined
  SetScreenKeyboardVisible(enable: boolean): undefined
  ShowWebGamepadPicker(): boolean
  SetTouchEmulation(enable: boolean): undefined
  EnableAccelerometer(): undefined
  DisableAccelerometer(): undefined
  IsAccelerometerEnabled(): boolean
  RecordGesture(): boolean
  SaveGestures(dest: File): boolean
  SaveGestures(fileName: string): boolean
  SaveGesture(dest: File, gestureID: number): boolean
  SaveGesture(fileName: string, gestureID: number): boolean
  LoadGestures(source: File): number
  LoadGestures(fileName: string): number
  RemoveGesture(gestureID: number): boolean
  RemoveAllGestures(): undefined
  SetMousePosition(position: IntVector2): undefined
  CenterMousePosition(): undefined
  GetKeyFromName(name: string): Key
  GetKeyFromScancode(scancode: Scancode): Key
  GetKeyName(key: Key): string
  GetScancodeFromKey(key: Key): Scancode
  GetScancodeFromName(name: string): Scancode
  GetScancodeName(scancode: Scancode): string
  GetKeyDown(key: Key): boolean
  GetKeyPress(key: Key): boolean
  GetKeyRelease(key: Key): boolean
  GetScancodeDown(scancode: Scancode): boolean
  GetScancodePress(scancode: Scancode): boolean
  GetScancodeRelease(scancode: Scancode): boolean
  GetMouseButtonDown(button: MouseButton): boolean
  GetMouseButtonPress(button: MouseButton): boolean
  GetMouseButtonRelease(button: MouseButton): boolean
  GetQualifierDown(qualifier: Qualifier): boolean
  GetQualifierPress(qualifier: Qualifier): boolean
  GetQualifierRelease(qualifier: Qualifier): boolean
  GetQualifiers(): number
  GetMousePosition(): IntVector2
  GetMouseMove(): IntVector2
  GetMouseMoveX(): number
  GetMouseMoveY(): number
  GetMouseMoveWheel(): number
  GetInputScale(): Vector2
  GetNumTouches(): number
  GetTouch(index: number): TouchState
  GetApiLevel(): number
  GetNumJoysticks(): number
  GetJoystick(id: number): JoystickState
  GetJoystickByIndex(index: number): JoystickState
  GetJoystickByName(name: string): JoystickState
  GetToggleFullscreen(): boolean
  GetScreenKeyboardSupport(): boolean
  GetWebGamepadPickerSupport(): boolean
  IsScreenJoystickVisible(id: number): boolean
  IsScreenKeyboardVisible(): boolean
  GetTouchEmulation(): boolean
  IsMouseVisible(): boolean
  IsMouseGrabbed(): boolean
  GetMouseMode(): MouseMode
  HasFocus(): boolean
  IsMinimized(): boolean
}
export declare const Input: {}
export declare function GetInput(): Input
export declare const input: Input
export type MouseButton = number
export declare const MOUSEB_LEFT: MouseButton
export declare const MOUSEB_MIDDLE: MouseButton
export declare const MOUSEB_RIGHT: MouseButton
export type Qualifier = number
export declare const QUAL_SHIFT: Qualifier
export declare const QUAL_CTRL: Qualifier
export declare const QUAL_ALT: Qualifier
export declare const QUAL_ANY: Qualifier
export type Key = number
export declare const KEY_UNKNOWN: Key
export declare const KEY_A: Key
export declare const KEY_B: Key
export declare const KEY_C: Key
export declare const KEY_D: Key
export declare const KEY_E: Key
export declare const KEY_F: Key
export declare const KEY_G: Key
export declare const KEY_H: Key
export declare const KEY_I: Key
export declare const KEY_J: Key
export declare const KEY_K: Key
export declare const KEY_L: Key
export declare const KEY_M: Key
export declare const KEY_N: Key
export declare const KEY_O: Key
export declare const KEY_P: Key
export declare const KEY_Q: Key
export declare const KEY_R: Key
export declare const KEY_S: Key
export declare const KEY_T: Key
export declare const KEY_U: Key
export declare const KEY_V: Key
export declare const KEY_W: Key
export declare const KEY_X: Key
export declare const KEY_Y: Key
export declare const KEY_Z: Key
export declare const KEY_0: Key
export declare const KEY_1: Key
export declare const KEY_2: Key
export declare const KEY_3: Key
export declare const KEY_4: Key
export declare const KEY_5: Key
export declare const KEY_6: Key
export declare const KEY_7: Key
export declare const KEY_8: Key
export declare const KEY_9: Key
export declare const KEY_BACKSPACE: Key
export declare const KEY_TAB: Key
export declare const KEY_RETURN: Key
export declare const KEY_RETURN2: Key
export declare const KEY_KP_ENTER: Key
export declare const KEY_SHIFT: Key
export declare const KEY_CTRL: Key
export declare const KEY_ALT: Key
export declare const KEY_GUI: Key
export declare const KEY_PAUSE: Key
export declare const KEY_CAPSLOCK: Key
export declare const KEY_ESCAPE: Key
export declare const KEY_SPACE: Key
export declare const KEY_PAGEUP: Key
export declare const KEY_PAGEDOWN: Key
export declare const KEY_END: Key
export declare const KEY_HOME: Key
export declare const KEY_LEFT: Key
export declare const KEY_UP: Key
export declare const KEY_RIGHT: Key
export declare const KEY_DOWN: Key
export declare const KEY_SELECT: Key
export declare const KEY_PRINTSCREEN: Key
export declare const KEY_INSERT: Key
export declare const KEY_DELETE: Key
export declare const KEY_LGUI: Key
export declare const KEY_RGUI: Key
export declare const KEY_APPLICATION: Key
export declare const KEY_KP_0: Key
export declare const KEY_KP_1: Key
export declare const KEY_KP_2: Key
export declare const KEY_KP_3: Key
export declare const KEY_KP_4: Key
export declare const KEY_KP_5: Key
export declare const KEY_KP_6: Key
export declare const KEY_KP_7: Key
export declare const KEY_KP_8: Key
export declare const KEY_KP_9: Key
export declare const KEY_KP_MULTIPLY: Key
export declare const KEY_KP_PLUS: Key
export declare const KEY_KP_MINUS: Key
export declare const KEY_KP_PERIOD: Key
export declare const KEY_KP_DIVIDE: Key
export declare const KEY_F1: Key
export declare const KEY_F2: Key
export declare const KEY_F3: Key
export declare const KEY_F4: Key
export declare const KEY_F5: Key
export declare const KEY_F6: Key
export declare const KEY_F7: Key
export declare const KEY_F8: Key
export declare const KEY_F9: Key
export declare const KEY_F10: Key
export declare const KEY_F11: Key
export declare const KEY_F12: Key
export declare const KEY_F13: Key
export declare const KEY_F14: Key
export declare const KEY_F15: Key
export declare const KEY_F16: Key
export declare const KEY_F17: Key
export declare const KEY_F18: Key
export declare const KEY_F19: Key
export declare const KEY_F20: Key
export declare const KEY_F21: Key
export declare const KEY_F22: Key
export declare const KEY_F23: Key
export declare const KEY_F24: Key
export declare const KEY_NUMLOCKCLEAR: Key
export declare const KEY_SCROLLLOCK: Key
export declare const KEY_LSHIFT: Key
export declare const KEY_RSHIFT: Key
export declare const KEY_LCTRL: Key
export declare const KEY_RCTRL: Key
export declare const KEY_LALT: Key
export declare const KEY_RALT: Key
export declare const KEY_AC_BACK: Key
export declare const KEY_AC_BOOKMARKS: Key
export declare const KEY_AC_FORWARD: Key
export declare const KEY_AC_HOME: Key
export declare const KEY_AC_REFRESH: Key
export declare const KEY_AC_SEARCH: Key
export declare const KEY_AC_STOP: Key
export declare const KEY_AGAIN: Key
export declare const KEY_ALTERASE: Key
export declare const KEY_AMPERSAND: Key
export declare const KEY_ASTERISK: Key
export declare const KEY_AT: Key
export declare const KEY_AUDIOMUTE: Key
export declare const KEY_AUDIONEXT: Key
export declare const KEY_AUDIOPLAY: Key
export declare const KEY_AUDIOPREV: Key
export declare const KEY_AUDIOSTOP: Key
export declare const KEY_BACKQUOTE: Key
export declare const KEY_BACKSLASH: Key
export declare const KEY_BRIGHTNESSDOWN: Key
export declare const KEY_BRIGHTNESSUP: Key
export declare const KEY_CALCULATOR: Key
export declare const KEY_CANCEL: Key
export declare const KEY_CARET: Key
export declare const KEY_CLEAR: Key
export declare const KEY_CLEARAGAIN: Key
export declare const KEY_COLON: Key
export declare const KEY_COMMA: Key
export declare const KEY_COMPUTER: Key
export declare const KEY_COPY: Key
export declare const KEY_CRSEL: Key
export declare const KEY_CURRENCYSUBUNIT: Key
export declare const KEY_CURRENCYUNIT: Key
export declare const KEY_CUT: Key
export declare const KEY_DECIMALSEPARATOR: Key
export declare const KEY_DISPLAYSWITCH: Key
export declare const KEY_DOLLAR: Key
export declare const KEY_EJECT: Key
export declare const KEY_EQUALS: Key
export declare const KEY_EXCLAIM: Key
export declare const KEY_EXSEL: Key
export declare const KEY_FIND: Key
export declare const KEY_GREATER: Key
export declare const KEY_HASH: Key
export declare const KEY_HELP: Key
export declare const KEY_KBDILLUMDOWN: Key
export declare const KEY_KBDILLUMTOGGLE: Key
export declare const KEY_KBDILLUMUP: Key
export declare const KEY_KP_00: Key
export declare const KEY_KP_000: Key
export declare const KEY_KP_A: Key
export declare const KEY_KP_AMPERSAND: Key
export declare const KEY_KP_AT: Key
export declare const KEY_KP_B: Key
export declare const KEY_KP_BACKSPACE: Key
export declare const KEY_KP_BINARY: Key
export declare const KEY_KP_C: Key
export declare const KEY_KP_CLEAR: Key
export declare const KEY_KP_CLEARENTRY: Key
export declare const KEY_KP_COLON: Key
export declare const KEY_KP_COMMA: Key
export declare const KEY_KP_D: Key
export declare const KEY_KP_DBLAMPERSAND: Key
export declare const KEY_KP_DBLVERTICALBAR: Key
export declare const KEY_KP_DECIMAL: Key
export declare const KEY_KP_E: Key
export declare const KEY_KP_EQUALS: Key
export declare const KEY_KP_EQUALSAS400: Key
export declare const KEY_KP_EXCLAM: Key
export declare const KEY_KP_F: Key
export declare const KEY_KP_GREATER: Key
export declare const KEY_KP_HASH: Key
export declare const KEY_KP_HEXADECIMAL: Key
export declare const KEY_KP_LEFTBRACE: Key
export declare const KEY_KP_LEFTPAREN: Key
export declare const KEY_KP_LESS: Key
export declare const KEY_KP_MEMADD: Key
export declare const KEY_KP_MEMCLEAR: Key
export declare const KEY_KP_MEMDIVIDE: Key
export declare const KEY_KP_MEMMULTIPLY: Key
export declare const KEY_KP_MEMRECALL: Key
export declare const KEY_KP_MEMSTORE: Key
export declare const KEY_KP_MEMSUBTRACT: Key
export declare const KEY_KP_OCTAL: Key
export declare const KEY_KP_PERCENT: Key
export declare const KEY_KP_PLUSMINUS: Key
export declare const KEY_KP_POWER: Key
export declare const KEY_KP_RIGHTBRACE: Key
export declare const KEY_KP_RIGHTPAREN: Key
export declare const KEY_KP_SPACE: Key
export declare const KEY_KP_TAB: Key
export declare const KEY_KP_VERTICALBAR: Key
export declare const KEY_KP_XOR: Key
export declare const KEY_LEFTBRACKET: Key
export declare const KEY_LEFTPAREN: Key
export declare const KEY_LESS: Key
export declare const KEY_MAIL: Key
export declare const KEY_MEDIASELECT: Key
export declare const KEY_MENU: Key
export declare const KEY_MINUS: Key
export declare const KEY_MODE: Key
export declare const KEY_MUTE: Key
export declare const KEY_OPER: Key
export declare const KEY_OUT: Key
export declare const KEY_PASTE: Key
export declare const KEY_PERCENT: Key
export declare const KEY_PERIOD: Key
export declare const KEY_PLUS: Key
export declare const KEY_POWER: Key
export declare const KEY_PRIOR: Key
export declare const KEY_QUESTION: Key
export declare const KEY_QUOTE: Key
export declare const KEY_QUOTEDBL: Key
export declare const KEY_RIGHTBRACKET: Key
export declare const KEY_RIGHTPAREN: Key
export declare const KEY_SEMICOLON: Key
export declare const KEY_SEPARATOR: Key
export declare const KEY_SLASH: Key
export declare const KEY_SLEEP: Key
export declare const KEY_STOP: Key
export declare const KEY_SYSREQ: Key
export declare const KEY_THOUSANDSSEPARATOR: Key
export declare const KEY_UNDERSCORE: Key
export declare const KEY_UNDO: Key
export declare const KEY_VOLUMEDOWN: Key
export declare const KEY_VOLUMEUP: Key
export declare const KEY_WWW: Key
export type Scancode = number
export declare const SCANCODE_UNKNOWN: Scancode
export declare const SCANCODE_CTRL: Scancode
export declare const SCANCODE_SHIFT: Scancode
export declare const SCANCODE_ALT: Scancode
export declare const SCANCODE_GUI: Scancode
export declare const SCANCODE_A: Scancode
export declare const SCANCODE_B: Scancode
export declare const SCANCODE_C: Scancode
export declare const SCANCODE_D: Scancode
export declare const SCANCODE_E: Scancode
export declare const SCANCODE_F: Scancode
export declare const SCANCODE_G: Scancode
export declare const SCANCODE_H: Scancode
export declare const SCANCODE_I: Scancode
export declare const SCANCODE_J: Scancode
export declare const SCANCODE_K: Scancode
export declare const SCANCODE_L: Scancode
export declare const SCANCODE_M: Scancode
export declare const SCANCODE_N: Scancode
export declare const SCANCODE_O: Scancode
export declare const SCANCODE_P: Scancode
export declare const SCANCODE_Q: Scancode
export declare const SCANCODE_R: Scancode
export declare const SCANCODE_S: Scancode
export declare const SCANCODE_T: Scancode
export declare const SCANCODE_U: Scancode
export declare const SCANCODE_V: Scancode
export declare const SCANCODE_W: Scancode
export declare const SCANCODE_X: Scancode
export declare const SCANCODE_Y: Scancode
export declare const SCANCODE_Z: Scancode
export declare const SCANCODE_1: Scancode
export declare const SCANCODE_2: Scancode
export declare const SCANCODE_3: Scancode
export declare const SCANCODE_4: Scancode
export declare const SCANCODE_5: Scancode
export declare const SCANCODE_6: Scancode
export declare const SCANCODE_7: Scancode
export declare const SCANCODE_8: Scancode
export declare const SCANCODE_9: Scancode
export declare const SCANCODE_0: Scancode
export declare const SCANCODE_RETURN: Scancode
export declare const SCANCODE_ESCAPE: Scancode
export declare const SCANCODE_BACKSPACE: Scancode
export declare const SCANCODE_TAB: Scancode
export declare const SCANCODE_SPACE: Scancode
export declare const SCANCODE_MINUS: Scancode
export declare const SCANCODE_EQUALS: Scancode
export declare const SCANCODE_LEFTBRACKET: Scancode
export declare const SCANCODE_RIGHTBRACKET: Scancode
export declare const SCANCODE_BACKSLASH: Scancode
export declare const SCANCODE_NONUSHASH: Scancode
export declare const SCANCODE_SEMICOLON: Scancode
export declare const SCANCODE_APOSTROPHE: Scancode
export declare const SCANCODE_GRAVE: Scancode
export declare const SCANCODE_COMMA: Scancode
export declare const SCANCODE_PERIOD: Scancode
export declare const SCANCODE_SLASH: Scancode
export declare const SCANCODE_CAPSLOCK: Scancode
export declare const SCANCODE_F1: Scancode
export declare const SCANCODE_F2: Scancode
export declare const SCANCODE_F3: Scancode
export declare const SCANCODE_F4: Scancode
export declare const SCANCODE_F5: Scancode
export declare const SCANCODE_F6: Scancode
export declare const SCANCODE_F7: Scancode
export declare const SCANCODE_F8: Scancode
export declare const SCANCODE_F9: Scancode
export declare const SCANCODE_F10: Scancode
export declare const SCANCODE_F11: Scancode
export declare const SCANCODE_F12: Scancode
export declare const SCANCODE_PRINTSCREEN: Scancode
export declare const SCANCODE_SCROLLLOCK: Scancode
export declare const SCANCODE_PAUSE: Scancode
export declare const SCANCODE_INSERT: Scancode
export declare const SCANCODE_HOME: Scancode
export declare const SCANCODE_PAGEUP: Scancode
export declare const SCANCODE_DELETE: Scancode
export declare const SCANCODE_END: Scancode
export declare const SCANCODE_PAGEDOWN: Scancode
export declare const SCANCODE_RIGHT: Scancode
export declare const SCANCODE_LEFT: Scancode
export declare const SCANCODE_DOWN: Scancode
export declare const SCANCODE_UP: Scancode
export declare const SCANCODE_NUMLOCKCLEAR: Scancode
export declare const SCANCODE_KP_DIVIDE: Scancode
export declare const SCANCODE_KP_MULTIPLY: Scancode
export declare const SCANCODE_KP_MINUS: Scancode
export declare const SCANCODE_KP_PLUS: Scancode
export declare const SCANCODE_KP_ENTER: Scancode
export declare const SCANCODE_KP_1: Scancode
export declare const SCANCODE_KP_2: Scancode
export declare const SCANCODE_KP_3: Scancode
export declare const SCANCODE_KP_4: Scancode
export declare const SCANCODE_KP_5: Scancode
export declare const SCANCODE_KP_6: Scancode
export declare const SCANCODE_KP_7: Scancode
export declare const SCANCODE_KP_8: Scancode
export declare const SCANCODE_KP_9: Scancode
export declare const SCANCODE_KP_0: Scancode
export declare const SCANCODE_KP_PERIOD: Scancode
export declare const SCANCODE_NONUSBACKSLASH: Scancode
export declare const SCANCODE_APPLICATION: Scancode
export declare const SCANCODE_POWER: Scancode
export declare const SCANCODE_KP_EQUALS: Scancode
export declare const SCANCODE_F13: Scancode
export declare const SCANCODE_F14: Scancode
export declare const SCANCODE_F15: Scancode
export declare const SCANCODE_F16: Scancode
export declare const SCANCODE_F17: Scancode
export declare const SCANCODE_F18: Scancode
export declare const SCANCODE_F19: Scancode
export declare const SCANCODE_F20: Scancode
export declare const SCANCODE_F21: Scancode
export declare const SCANCODE_F22: Scancode
export declare const SCANCODE_F23: Scancode
export declare const SCANCODE_F24: Scancode
export declare const SCANCODE_EXECUTE: Scancode
export declare const SCANCODE_HELP: Scancode
export declare const SCANCODE_MENU: Scancode
export declare const SCANCODE_SELECT: Scancode
export declare const SCANCODE_STOP: Scancode
export declare const SCANCODE_AGAIN: Scancode
export declare const SCANCODE_UNDO: Scancode
export declare const SCANCODE_CUT: Scancode
export declare const SCANCODE_COPY: Scancode
export declare const SCANCODE_PASTE: Scancode
export declare const SCANCODE_FIND: Scancode
export declare const SCANCODE_MUTE: Scancode
export declare const SCANCODE_VOLUMEUP: Scancode
export declare const SCANCODE_VOLUMEDOWN: Scancode
export declare const SCANCODE_KP_COMMA: Scancode
export declare const SCANCODE_KP_EQUALSAS400: Scancode
export declare const SCANCODE_INTERNATIONAL1: Scancode
export declare const SCANCODE_INTERNATIONAL2: Scancode
export declare const SCANCODE_INTERNATIONAL3: Scancode
export declare const SCANCODE_INTERNATIONAL4: Scancode
export declare const SCANCODE_INTERNATIONAL5: Scancode
export declare const SCANCODE_INTERNATIONAL6: Scancode
export declare const SCANCODE_INTERNATIONAL7: Scancode
export declare const SCANCODE_INTERNATIONAL8: Scancode
export declare const SCANCODE_INTERNATIONAL9: Scancode
export declare const SCANCODE_LANG1: Scancode
export declare const SCANCODE_LANG2: Scancode
export declare const SCANCODE_LANG3: Scancode
export declare const SCANCODE_LANG4: Scancode
export declare const SCANCODE_LANG5: Scancode
export declare const SCANCODE_LANG6: Scancode
export declare const SCANCODE_LANG7: Scancode
export declare const SCANCODE_LANG8: Scancode
export declare const SCANCODE_LANG9: Scancode
export declare const SCANCODE_ALTERASE: Scancode
export declare const SCANCODE_SYSREQ: Scancode
export declare const SCANCODE_CANCEL: Scancode
export declare const SCANCODE_CLEAR: Scancode
export declare const SCANCODE_PRIOR: Scancode
export declare const SCANCODE_RETURN2: Scancode
export declare const SCANCODE_SEPARATOR: Scancode
export declare const SCANCODE_OUT: Scancode
export declare const SCANCODE_OPER: Scancode
export declare const SCANCODE_CLEARAGAIN: Scancode
export declare const SCANCODE_CRSEL: Scancode
export declare const SCANCODE_EXSEL: Scancode
export declare const SCANCODE_KP_00: Scancode
export declare const SCANCODE_KP_000: Scancode
export declare const SCANCODE_THOUSANDSSEPARATOR: Scancode
export declare const SCANCODE_DECIMALSEPARATOR: Scancode
export declare const SCANCODE_CURRENCYUNIT: Scancode
export declare const SCANCODE_CURRENCYSUBUNIT: Scancode
export declare const SCANCODE_KP_LEFTPAREN: Scancode
export declare const SCANCODE_KP_RIGHTPAREN: Scancode
export declare const SCANCODE_KP_LEFTBRACE: Scancode
export declare const SCANCODE_KP_RIGHTBRACE: Scancode
export declare const SCANCODE_KP_TAB: Scancode
export declare const SCANCODE_KP_BACKSPACE: Scancode
export declare const SCANCODE_KP_A: Scancode
export declare const SCANCODE_KP_B: Scancode
export declare const SCANCODE_KP_C: Scancode
export declare const SCANCODE_KP_D: Scancode
export declare const SCANCODE_KP_E: Scancode
export declare const SCANCODE_KP_F: Scancode
export declare const SCANCODE_KP_XOR: Scancode
export declare const SCANCODE_KP_POWER: Scancode
export declare const SCANCODE_KP_PERCENT: Scancode
export declare const SCANCODE_KP_LESS: Scancode
export declare const SCANCODE_KP_GREATER: Scancode
export declare const SCANCODE_KP_AMPERSAND: Scancode
export declare const SCANCODE_KP_DBLAMPERSAND: Scancode
export declare const SCANCODE_KP_VERTICALBAR: Scancode
export declare const SCANCODE_KP_DBLVERTICALBAR: Scancode
export declare const SCANCODE_KP_COLON: Scancode
export declare const SCANCODE_KP_HASH: Scancode
export declare const SCANCODE_KP_SPACE: Scancode
export declare const SCANCODE_KP_AT: Scancode
export declare const SCANCODE_KP_EXCLAM: Scancode
export declare const SCANCODE_KP_MEMSTORE: Scancode
export declare const SCANCODE_KP_MEMRECALL: Scancode
export declare const SCANCODE_KP_MEMCLEAR: Scancode
export declare const SCANCODE_KP_MEMADD: Scancode
export declare const SCANCODE_KP_MEMSUBTRACT: Scancode
export declare const SCANCODE_KP_MEMMULTIPLY: Scancode
export declare const SCANCODE_KP_MEMDIVIDE: Scancode
export declare const SCANCODE_KP_PLUSMINUS: Scancode
export declare const SCANCODE_KP_CLEAR: Scancode
export declare const SCANCODE_KP_CLEARENTRY: Scancode
export declare const SCANCODE_KP_BINARY: Scancode
export declare const SCANCODE_KP_OCTAL: Scancode
export declare const SCANCODE_KP_DECIMAL: Scancode
export declare const SCANCODE_KP_HEXADECIMAL: Scancode
export declare const SCANCODE_LCTRL: Scancode
export declare const SCANCODE_LSHIFT: Scancode
export declare const SCANCODE_LALT: Scancode
export declare const SCANCODE_LGUI: Scancode
export declare const SCANCODE_RCTRL: Scancode
export declare const SCANCODE_RSHIFT: Scancode
export declare const SCANCODE_RALT: Scancode
export declare const SCANCODE_RGUI: Scancode
export declare const SCANCODE_MODE: Scancode
export declare const SCANCODE_AUDIONEXT: Scancode
export declare const SCANCODE_AUDIOPREV: Scancode
export declare const SCANCODE_AUDIOSTOP: Scancode
export declare const SCANCODE_AUDIOPLAY: Scancode
export declare const SCANCODE_AUDIOMUTE: Scancode
export declare const SCANCODE_MEDIASELECT: Scancode
export declare const SCANCODE_WWW: Scancode
export declare const SCANCODE_MAIL: Scancode
export declare const SCANCODE_CALCULATOR: Scancode
export declare const SCANCODE_COMPUTER: Scancode
export declare const SCANCODE_AC_SEARCH: Scancode
export declare const SCANCODE_AC_HOME: Scancode
export declare const SCANCODE_AC_BACK: Scancode
export declare const SCANCODE_AC_FORWARD: Scancode
export declare const SCANCODE_AC_STOP: Scancode
export declare const SCANCODE_AC_REFRESH: Scancode
export declare const SCANCODE_AC_BOOKMARKS: Scancode
export declare const SCANCODE_BRIGHTNESSDOWN: Scancode
export declare const SCANCODE_BRIGHTNESSUP: Scancode
export declare const SCANCODE_DISPLAYSWITCH: Scancode
export declare const SCANCODE_KBDILLUMTOGGLE: Scancode
export declare const SCANCODE_KBDILLUMDOWN: Scancode
export declare const SCANCODE_KBDILLUMUP: Scancode
export declare const SCANCODE_EJECT: Scancode
export declare const SCANCODE_SLEEP: Scancode
export declare const SCANCODE_APP1: Scancode
export declare const SCANCODE_APP2: Scancode
export type HatPosition = number
export declare const HAT_CENTER: HatPosition
export declare const HAT_UP: HatPosition
export declare const HAT_RIGHT: HatPosition
export declare const HAT_DOWN: HatPosition
export declare const HAT_LEFT: HatPosition
export type ControllerButton = number
export declare const CONTROLLER_BUTTON_A: ControllerButton
export declare const CONTROLLER_BUTTON_B: ControllerButton
export declare const CONTROLLER_BUTTON_X: ControllerButton
export declare const CONTROLLER_BUTTON_Y: ControllerButton
export declare const CONTROLLER_BUTTON_BACK: ControllerButton
export declare const CONTROLLER_BUTTON_GUIDE: ControllerButton
export declare const CONTROLLER_BUTTON_START: ControllerButton
export declare const CONTROLLER_BUTTON_LEFTSTICK: ControllerButton
export declare const CONTROLLER_BUTTON_RIGHTSTICK: ControllerButton
export declare const CONTROLLER_BUTTON_LEFTSHOULDER: ControllerButton
export declare const CONTROLLER_BUTTON_RIGHTSHOULDER: ControllerButton
export declare const CONTROLLER_BUTTON_DPAD_UP: ControllerButton
export declare const CONTROLLER_BUTTON_DPAD_DOWN: ControllerButton
export declare const CONTROLLER_BUTTON_DPAD_LEFT: ControllerButton
export declare const CONTROLLER_BUTTON_DPAD_RIGHT: ControllerButton
export type ControllerAxis = number
export declare const CONTROLLER_AXIS_LEFTX: ControllerAxis
export declare const CONTROLLER_AXIS_LEFTY: ControllerAxis
export declare const CONTROLLER_AXIS_RIGHTX: ControllerAxis
export declare const CONTROLLER_AXIS_RIGHTY: ControllerAxis
export declare const CONTROLLER_AXIS_TRIGGERLEFT: ControllerAxis
export declare const CONTROLLER_AXIS_TRIGGERRIGHT: ControllerAxis
export interface JSONFile extends Omit<Resource, 'FromString' | 'ToString' | 'GetRoot' | 'Save'> {
  FromString(source: string): boolean
  ToString(indendation?: string): string
  GetRoot(): JSONValue
  Save(fileName: string, indentation?: string): boolean
}
export declare const JSONFile: { (): JSONFile; 'new'(): JSONFile }
export type JSONValueType = number
export declare const JSON_NULL: JSONValueType
export declare const JSON_BOOL: JSONValueType
export declare const JSON_NUMBER: JSONValueType
export declare const JSON_STRING: JSONValueType
export declare const JSON_ARRAY: JSONValueType
export declare const JSON_OBJECT: JSONValueType
export type JSONNumberType = number
export declare const JSONNT_NAN: JSONNumberType
export declare const JSONNT_INT: JSONNumberType
export declare const JSONNT_UINT: JSONNumberType
export declare const JSONNT_FLOAT_DOUBLE: JSONNumberType
export interface JSONObject {}
export declare const JSONObject: {}
export interface JSONArray {}
export declare const JSONArray: {}
export interface JSONValue {
  EMPTY: JSONValue
  emptyArray: JSONArray
  emptyObject: JSONObject
  null: boolean
  valueType: JSONValueType
  numberType: JSONNumberType
  valueTypeName: string
  numberTypeName: string
  SetBool(value: boolean): undefined
  SetInt(value: number): undefined
  SetUint(value: number): undefined
  SetFloat(value: number): undefined
  SetDouble(value: number): undefined
  SetString(value: string): undefined
  SetArray(value: JSONArray): undefined
  SetObject(value: JSONObject): undefined
  SetVariant(value: VariantInput): undefined
  SetVariantMap(value: VariantMap): undefined
  GetValueType(): JSONValueType
  GetNumberType(): JSONNumberType
  GetValueTypeName(): string
  GetNumberTypeName(): string
  IsNull(): boolean
  IsBool(): boolean
  IsNumber(): boolean
  IsString(): boolean
  IsArray(): boolean
  IsObject(): boolean
  GetBool(): boolean
  GetInt(): number
  GetUInt(): number
  GetFloat(): number
  GetDouble(): number
  GetString(): string
  GetArray(): JSONArray
  GetObject(): JSONObject
  GetVariant(): Variant
  GetVariantMap(): VariantMap
  Push(value: JSONValue): undefined
  Pop(): undefined
  Insert(pos: number, value: JSONValue): undefined
  Erase(pos: number, length?: number): undefined
  Erase(key: string): boolean
  Resize(newSize: number): undefined
  Size(): number
  Set(key: string, value: JSONValue): undefined
  Get(key: string): JSONValue
  Contains(key: string): boolean
  Clear(): undefined
}
export declare const JSONValue: {
  (value: boolean): JSONValue
  (value: string): JSONValue
  (value: number): JSONValue
  (value: JSONArray): JSONValue
  (value: JSONObject): JSONValue
  (value: JSONValue): JSONValue
  (): JSONValue
  'new'(value: boolean): JSONValue
  'new'(value: boolean): JSONValue
  'new'(value: string): JSONValue
  'new'(value: string): JSONValue
  'new'(value: number): JSONValue
  'new'(value: number): JSONValue
  'new'(value: JSONArray): JSONValue
  'new'(value: JSONArray): JSONValue
  'new'(value: JSONObject): JSONValue
  'new'(value: JSONObject): JSONValue
  'new'(value: JSONValue): JSONValue
  'new'(value: JSONValue): JSONValue
  'new'(): JSONValue
}
export type KawaiiPhysicsBoneForwardAxis = number
export declare const KAWAII_PHYSICS_BONE_FORWARD_X_POSITIVE: KawaiiPhysicsBoneForwardAxis
export declare const KAWAII_PHYSICS_BONE_FORWARD_X_NEGATIVE: KawaiiPhysicsBoneForwardAxis
export declare const KAWAII_PHYSICS_BONE_FORWARD_Y_POSITIVE: KawaiiPhysicsBoneForwardAxis
export declare const KAWAII_PHYSICS_BONE_FORWARD_Y_NEGATIVE: KawaiiPhysicsBoneForwardAxis
export declare const KAWAII_PHYSICS_BONE_FORWARD_Z_POSITIVE: KawaiiPhysicsBoneForwardAxis
export declare const KAWAII_PHYSICS_BONE_FORWARD_Z_NEGATIVE: KawaiiPhysicsBoneForwardAxis
export type KawaiiPhysicsPlanarConstraint = number
export declare const KAWAII_PHYSICS_PLANAR_CONSTRAINT_NONE: KawaiiPhysicsPlanarConstraint
export declare const KAWAII_PHYSICS_PLANAR_CONSTRAINT_X: KawaiiPhysicsPlanarConstraint
export declare const KAWAII_PHYSICS_PLANAR_CONSTRAINT_Y: KawaiiPhysicsPlanarConstraint
export declare const KAWAII_PHYSICS_PLANAR_CONSTRAINT_Z: KawaiiPhysicsPlanarConstraint
export type KawaiiPhysicsSphericalLimitType = number
export declare const KAWAII_PHYSICS_SPHERICAL_LIMIT_OUTER: KawaiiPhysicsSphericalLimitType
export declare const KAWAII_PHYSICS_SPHERICAL_LIMIT_INNER: KawaiiPhysicsSphericalLimitType
export type KawaiiPhysicsSimulationSpace = number
export declare const KAWAII_PHYSICS_SIMULATION_COMPONENT_SPACE: KawaiiPhysicsSimulationSpace
export declare const KAWAII_PHYSICS_SIMULATION_WORLD_SPACE: KawaiiPhysicsSimulationSpace
export declare const KAWAII_PHYSICS_SIMULATION_BASE_BONE_SPACE: KawaiiPhysicsSimulationSpace
export type KawaiiPhysicsXPBDComplianceType = number
export declare const KAWAII_PHYSICS_XPBD_COMPLIANCE_CONCRETE: KawaiiPhysicsXPBDComplianceType
export declare const KAWAII_PHYSICS_XPBD_COMPLIANCE_WOOD: KawaiiPhysicsXPBDComplianceType
export declare const KAWAII_PHYSICS_XPBD_COMPLIANCE_LEATHER: KawaiiPhysicsXPBDComplianceType
export declare const KAWAII_PHYSICS_XPBD_COMPLIANCE_TENDON: KawaiiPhysicsXPBDComplianceType
export declare const KAWAII_PHYSICS_XPBD_COMPLIANCE_RUBBER: KawaiiPhysicsXPBDComplianceType
export declare const KAWAII_PHYSICS_XPBD_COMPLIANCE_MUSCLE: KawaiiPhysicsXPBDComplianceType
export declare const KAWAII_PHYSICS_XPBD_COMPLIANCE_FAT: KawaiiPhysicsXPBDComplianceType
export type KawaiiPhysicsSyncBoneDirection = number
export declare const KAWAII_PHYSICS_SYNC_BONE_DIRECTION_BOTH: KawaiiPhysicsSyncBoneDirection
export declare const KAWAII_PHYSICS_SYNC_BONE_DIRECTION_POSITIVE: KawaiiPhysicsSyncBoneDirection
export declare const KAWAII_PHYSICS_SYNC_BONE_DIRECTION_NEGATIVE: KawaiiPhysicsSyncBoneDirection
export declare const KAWAII_PHYSICS_SYNC_BONE_DIRECTION_NONE: KawaiiPhysicsSyncBoneDirection
export interface KawaiiPhysicsSettings {
  damping: number
  stiffness: number
  worldDampingLocation: number
  worldDampingRotation: number
  radius: number
  limitAngle: number
}
export declare const KawaiiPhysicsSettings: {
  (): KawaiiPhysicsSettings
  'new'(): KawaiiPhysicsSettings
}
export interface KawaiiPhysicsRootBoneSetting {
  rootBone: string
  overrideExcludeBones: ReadonlyArray<string>
  useOverrideExcludeBones: boolean
}
export declare const KawaiiPhysicsRootBoneSetting: {
  (): KawaiiPhysicsRootBoneSetting
  'new'(): KawaiiPhysicsRootBoneSetting
}
export interface KawaiiPhysicsCollisionLimitBase {
  drivingBone: string
  offsetLocation: Vector3
  offsetRotation: Quaternion
}
export declare const KawaiiPhysicsCollisionLimitBase: {}
export interface KawaiiPhysicsSphericalLimit extends Omit<
  KawaiiPhysicsCollisionLimitBase,
  'radius' | 'limitType'
> {
  radius: number
  limitType: KawaiiPhysicsSphericalLimitType
}
export declare const KawaiiPhysicsSphericalLimit: {
  (): KawaiiPhysicsSphericalLimit
  'new'(): KawaiiPhysicsSphericalLimit
}
export interface KawaiiPhysicsCapsuleLimit extends Omit<
  KawaiiPhysicsCollisionLimitBase,
  'radius' | 'length'
> {
  radius: number
  length: number
}
export declare const KawaiiPhysicsCapsuleLimit: {
  (): KawaiiPhysicsCapsuleLimit
  'new'(): KawaiiPhysicsCapsuleLimit
}
export interface KawaiiPhysicsBoxLimit extends Omit<KawaiiPhysicsCollisionLimitBase, 'extent'> {
  extent: Vector3
}
export declare const KawaiiPhysicsBoxLimit: {
  (): KawaiiPhysicsBoxLimit
  'new'(): KawaiiPhysicsBoxLimit
}
export interface KawaiiPhysicsPlanarLimit extends Omit<KawaiiPhysicsCollisionLimitBase, never> {}
export declare const KawaiiPhysicsPlanarLimit: {
  (): KawaiiPhysicsPlanarLimit
  'new'(): KawaiiPhysicsPlanarLimit
}
export interface KawaiiPhysicsModifyBoneConstraint {
  bone1: string
  bone2: string
  overrideCompliance: boolean
  complianceType: KawaiiPhysicsXPBDComplianceType
  excludeFromSubdivision: boolean
}
export declare const KawaiiPhysicsModifyBoneConstraint: {
  (): KawaiiPhysicsModifyBoneConstraint
  'new'(): KawaiiPhysicsModifyBoneConstraint
}
export interface KawaiiPhysicsSyncTargetRoot {
  bone: string
  includeChildBones: boolean
  scaleCurveByBoneLengthRate: FloatCurve
}
export declare const KawaiiPhysicsSyncTargetRoot: {
  (): KawaiiPhysicsSyncTargetRoot
  'new'(): KawaiiPhysicsSyncTargetRoot
}
export interface KawaiiPhysicsSyncBone {
  bone: string
  globalScale: Vector3
  scaleCurveByDeltaDistance: FloatCurve
  applyDirectionX: KawaiiPhysicsSyncBoneDirection
  applyDirectionY: KawaiiPhysicsSyncBoneDirection
  applyDirectionZ: KawaiiPhysicsSyncBoneDirection
  enableDistanceAttenuation: boolean
  attenuationInnerRadius: number
  attenuationOuterRadius: number
  maxAttenuationRate: number
  AddTargetRoot(value: KawaiiPhysicsSyncTargetRoot): undefined
  ClearTargetRoots(): undefined
  GetNumTargetRoots(): number
  GetTargetRoot(index: number): KawaiiPhysicsSyncTargetRoot
  SetTargetRoot(index: number, value: KawaiiPhysicsSyncTargetRoot): boolean
}
export declare const KawaiiPhysicsSyncBone: {
  (): KawaiiPhysicsSyncBone
  'new'(): KawaiiPhysicsSyncBone
}
export interface KawaiiPhysics extends Omit<
  Component,
  | 'alpha'
  | 'diagnostic'
  | 'SetRootBoneName'
  | 'GetRootBoneName'
  | 'SetExcludeBoneNames'
  | 'GetExcludeBoneNames'
  | 'SetDummyBoneLength'
  | 'GetDummyBoneLength'
  | 'SetBoneSubdivisionCount'
  | 'GetBoneSubdivisionCount'
  | 'SetBoneSubdivisionCollisionOnly'
  | 'GetBoneSubdivisionCollisionOnly'
  | 'SetBoneSubdivisionDensifyByRadius'
  | 'GetBoneSubdivisionDensifyByRadius'
  | 'SetBoneConstraintSubdivisionCount'
  | 'GetBoneConstraintSubdivisionCount'
  | 'SetBoneConstraintSubdivisionFeedbackScale'
  | 'GetBoneConstraintSubdivisionFeedbackScale'
  | 'SetBoneConstraintGlobalComplianceType'
  | 'GetBoneConstraintGlobalComplianceType'
  | 'SetBoneConstraintIterationCountBeforeCollision'
  | 'GetBoneConstraintIterationCountBeforeCollision'
  | 'SetBoneConstraintIterationCountAfterCollision'
  | 'GetBoneConstraintIterationCountAfterCollision'
  | 'SetAutoAddChildDummyBoneConstraint'
  | 'GetAutoAddChildDummyBoneConstraint'
  | 'SetSimpleExternalForce'
  | 'GetSimpleExternalForce'
  | 'SetUseWorldSpaceSimpleExternalForce'
  | 'GetUseWorldSpaceSimpleExternalForce'
  | 'SetPhysicsSettings'
  | 'GetPhysicsSettings'
  | 'SetGravity'
  | 'GetGravity'
  | 'SetTeleportDistanceThreshold'
  | 'GetTeleportDistanceThreshold'
  | 'SetTeleportRotationThreshold'
  | 'GetTeleportRotationThreshold'
  | 'SetBoneForwardAxis'
  | 'GetBoneForwardAxis'
  | 'SetTargetFramerate'
  | 'GetTargetFramerate'
  | 'SetPlanarConstraint'
  | 'GetPlanarConstraint'
  | 'SetSkelCompMoveScale'
  | 'GetSkelCompMoveScale'
  | 'SetWarmUpFrames'
  | 'GetWarmUpFrames'
  | 'SetUseWarmUpWhenResetDynamics'
  | 'GetUseWarmUpWhenResetDynamics'
  | 'SetUseWorldSpaceGravity'
  | 'GetUseWorldSpaceGravity'
  | 'SetUseFixedSubstepping'
  | 'GetUseFixedSubstepping'
  | 'SetMaxSubsteps'
  | 'GetMaxSubsteps'
  | 'SetSimulationSpace'
  | 'GetSimulationSpace'
  | 'SetSimulationBaseBoneName'
  | 'GetSimulationBaseBoneName'
  | 'AddAdditionalRootBone'
  | 'ClearAdditionalRootBones'
  | 'GetNumAdditionalRootBones'
  | 'GetAdditionalRootBone'
  | 'SetAdditionalRootBone'
  | 'AddSphericalLimit'
  | 'ClearSphericalLimits'
  | 'GetNumSphericalLimits'
  | 'GetSphericalLimit'
  | 'SetSphericalLimit'
  | 'AddCapsuleLimit'
  | 'ClearCapsuleLimits'
  | 'GetNumCapsuleLimits'
  | 'GetCapsuleLimit'
  | 'SetCapsuleLimit'
  | 'AddBoxLimit'
  | 'ClearBoxLimits'
  | 'GetNumBoxLimits'
  | 'GetBoxLimit'
  | 'SetBoxLimit'
  | 'AddPlanarLimit'
  | 'ClearPlanarLimits'
  | 'GetNumPlanarLimits'
  | 'GetPlanarLimit'
  | 'SetPlanarLimit'
  | 'AddBoneConstraint'
  | 'ClearBoneConstraints'
  | 'GetNumBoneConstraints'
  | 'GetBoneConstraint'
  | 'SetBoneConstraint'
  | 'AddSyncBone'
  | 'ClearSyncBones'
  | 'GetNumSyncBones'
  | 'GetSyncBone'
  | 'SetSyncBone'
  | 'SetDampingCurveData'
  | 'GetDampingCurveData'
  | 'SetStiffnessCurveData'
  | 'GetStiffnessCurveData'
  | 'SetWorldDampingLocationCurveData'
  | 'GetWorldDampingLocationCurveData'
  | 'SetWorldDampingRotationCurveData'
  | 'GetWorldDampingRotationCurveData'
  | 'SetRadiusCurveData'
  | 'GetRadiusCurveData'
  | 'SetLimitAngleCurveData'
  | 'GetLimitAngleCurveData'
  | 'SetAlpha'
  | 'GetAlpha'
  | 'ResetDynamics'
  | 'SetNeedWarmUp'
  | 'GetNeedWarmUp'
  | 'GetDiagnostic'
> {
  alpha: number
  diagnostic: string
  SetRootBoneName(value: string): undefined
  GetRootBoneName(): string
  SetExcludeBoneNames(value: ReadonlyArray<string>): undefined
  GetExcludeBoneNames(): ReadonlyArray<string>
  SetDummyBoneLength(value: number): undefined
  GetDummyBoneLength(): number
  SetBoneSubdivisionCount(value: number): undefined
  GetBoneSubdivisionCount(): number
  SetBoneSubdivisionCollisionOnly(value: boolean): undefined
  GetBoneSubdivisionCollisionOnly(): boolean
  SetBoneSubdivisionDensifyByRadius(value: boolean): undefined
  GetBoneSubdivisionDensifyByRadius(): boolean
  SetBoneConstraintSubdivisionCount(value: number): undefined
  GetBoneConstraintSubdivisionCount(): number
  SetBoneConstraintSubdivisionFeedbackScale(value: number): undefined
  GetBoneConstraintSubdivisionFeedbackScale(): number
  SetBoneConstraintGlobalComplianceType(value: KawaiiPhysicsXPBDComplianceType): undefined
  GetBoneConstraintGlobalComplianceType(): KawaiiPhysicsXPBDComplianceType
  SetBoneConstraintIterationCountBeforeCollision(value: number): undefined
  GetBoneConstraintIterationCountBeforeCollision(): number
  SetBoneConstraintIterationCountAfterCollision(value: number): undefined
  GetBoneConstraintIterationCountAfterCollision(): number
  SetAutoAddChildDummyBoneConstraint(value: boolean): undefined
  GetAutoAddChildDummyBoneConstraint(): boolean
  SetSimpleExternalForce(value: Vector3): undefined
  GetSimpleExternalForce(): Vector3
  SetUseWorldSpaceSimpleExternalForce(value: boolean): undefined
  GetUseWorldSpaceSimpleExternalForce(): boolean
  SetPhysicsSettings(value: KawaiiPhysicsSettings): undefined
  GetPhysicsSettings(): KawaiiPhysicsSettings
  SetGravity(value: Vector3): undefined
  GetGravity(): Vector3
  SetTeleportDistanceThreshold(value: number): undefined
  GetTeleportDistanceThreshold(): number
  SetTeleportRotationThreshold(value: number): undefined
  GetTeleportRotationThreshold(): number
  SetBoneForwardAxis(value: KawaiiPhysicsBoneForwardAxis): undefined
  GetBoneForwardAxis(): KawaiiPhysicsBoneForwardAxis
  SetTargetFramerate(value: number): undefined
  GetTargetFramerate(): number
  SetPlanarConstraint(value: KawaiiPhysicsPlanarConstraint): undefined
  GetPlanarConstraint(): KawaiiPhysicsPlanarConstraint
  SetSkelCompMoveScale(value: Vector3): undefined
  GetSkelCompMoveScale(): Vector3
  SetWarmUpFrames(value: number): undefined
  GetWarmUpFrames(): number
  SetUseWarmUpWhenResetDynamics(value: boolean): undefined
  GetUseWarmUpWhenResetDynamics(): boolean
  SetUseWorldSpaceGravity(value: boolean): undefined
  GetUseWorldSpaceGravity(): boolean
  SetUseFixedSubstepping(value: boolean): undefined
  GetUseFixedSubstepping(): boolean
  SetMaxSubsteps(value: number): undefined
  GetMaxSubsteps(): number
  SetSimulationSpace(value: KawaiiPhysicsSimulationSpace): undefined
  GetSimulationSpace(): KawaiiPhysicsSimulationSpace
  SetSimulationBaseBoneName(value: string): undefined
  GetSimulationBaseBoneName(): string
  AddAdditionalRootBone(value: KawaiiPhysicsRootBoneSetting): undefined
  ClearAdditionalRootBones(): undefined
  GetNumAdditionalRootBones(): number
  GetAdditionalRootBone(index: number): KawaiiPhysicsRootBoneSetting
  SetAdditionalRootBone(index: number, value: KawaiiPhysicsRootBoneSetting): boolean
  AddSphericalLimit(value: KawaiiPhysicsSphericalLimit): undefined
  ClearSphericalLimits(): undefined
  GetNumSphericalLimits(): number
  GetSphericalLimit(index: number): KawaiiPhysicsSphericalLimit
  SetSphericalLimit(index: number, value: KawaiiPhysicsSphericalLimit): boolean
  AddCapsuleLimit(value: KawaiiPhysicsCapsuleLimit): undefined
  ClearCapsuleLimits(): undefined
  GetNumCapsuleLimits(): number
  GetCapsuleLimit(index: number): KawaiiPhysicsCapsuleLimit
  SetCapsuleLimit(index: number, value: KawaiiPhysicsCapsuleLimit): boolean
  AddBoxLimit(value: KawaiiPhysicsBoxLimit): undefined
  ClearBoxLimits(): undefined
  GetNumBoxLimits(): number
  GetBoxLimit(index: number): KawaiiPhysicsBoxLimit
  SetBoxLimit(index: number, value: KawaiiPhysicsBoxLimit): boolean
  AddPlanarLimit(value: KawaiiPhysicsPlanarLimit): undefined
  ClearPlanarLimits(): undefined
  GetNumPlanarLimits(): number
  GetPlanarLimit(index: number): KawaiiPhysicsPlanarLimit
  SetPlanarLimit(index: number, value: KawaiiPhysicsPlanarLimit): boolean
  AddBoneConstraint(value: KawaiiPhysicsModifyBoneConstraint): undefined
  ClearBoneConstraints(): undefined
  GetNumBoneConstraints(): number
  GetBoneConstraint(index: number): KawaiiPhysicsModifyBoneConstraint
  SetBoneConstraint(index: number, value: KawaiiPhysicsModifyBoneConstraint): boolean
  AddSyncBone(value: KawaiiPhysicsSyncBone): undefined
  ClearSyncBones(): undefined
  GetNumSyncBones(): number
  GetSyncBone(index: number): KawaiiPhysicsSyncBone
  SetSyncBone(index: number, value: KawaiiPhysicsSyncBone): boolean
  SetDampingCurveData(value: FloatCurve): undefined
  GetDampingCurveData(): FloatCurve
  SetStiffnessCurveData(value: FloatCurve): undefined
  GetStiffnessCurveData(): FloatCurve
  SetWorldDampingLocationCurveData(value: FloatCurve): undefined
  GetWorldDampingLocationCurveData(): FloatCurve
  SetWorldDampingRotationCurveData(value: FloatCurve): undefined
  GetWorldDampingRotationCurveData(): FloatCurve
  SetRadiusCurveData(value: FloatCurve): undefined
  GetRadiusCurveData(): FloatCurve
  SetLimitAngleCurveData(value: FloatCurve): undefined
  GetLimitAngleCurveData(): FloatCurve
  SetAlpha(alpha: number): undefined
  GetAlpha(): number
  ResetDynamics(): undefined
  SetNeedWarmUp(value: boolean): undefined
  GetNeedWarmUp(): boolean
  GetDiagnostic(): string
}
export declare const KawaiiPhysics: {
  (context: Context): KawaiiPhysics
  (): KawaiiPhysics
  'new'(context: Context): KawaiiPhysics
  'new'(context: Context): KawaiiPhysics
  'new'(): KawaiiPhysics
}
export interface KinematicCharacterController extends Omit<
  Component,
  | 'collisionLayer'
  | 'collisionMask'
  | 'gravityFactor'
  | 'stepHeight'
  | 'maxJumpHeight'
  | 'jumpSpeed'
  | 'fallSpeed'
  | 'maxSlope'
  | 'linearDamping'
  | 'angularDamping'
  | 'gravity'
  | 'physicsWorld'
  | 'SetCollisionLayer'
  | 'SetCollisionMask'
  | 'SetCollisionLayerAndMask'
  | 'SetGravity'
  | 'SetGravityFactor'
  | 'GetGravityFactor'
  | 'SetLinearDamping'
  | 'GetLinearDamping'
  | 'SetAngularDamping'
  | 'GetAngularDamping'
  | 'SetStepHeight'
  | 'GetStepHeight'
  | 'SetMaxJumpHeight'
  | 'GetMaxJumpHeight'
  | 'SetFallSpeed'
  | 'GetFallSpeed'
  | 'SetJumpSpeed'
  | 'GetJumpSpeed'
  | 'SetMaxSlope'
  | 'GetMaxSlope'
  | 'SetWalkDirection'
  | 'OnGround'
  | 'Jump'
  | 'ApplyImpulse'
  | 'CanJump'
  | 'SetAngularVelocity'
  | 'GetAngularVelocity'
  | 'SetLinearVelocity'
  | 'GetLinearVelocity'
  | 'Warp'
> {
  collisionLayer: number
  collisionMask: number
  gravityFactor: number
  stepHeight: number
  maxJumpHeight: number
  jumpSpeed: number
  fallSpeed: number
  maxSlope: number
  linearDamping: number
  angularDamping: number
  gravity: Vector3
  physicsWorld: PhysicsWorld
  SetCollisionLayer(layer: number): undefined
  SetCollisionMask(mask: number): undefined
  SetCollisionLayerAndMask(layer: number, mask: number): undefined
  SetGravity(gravity: Vector3): undefined
  SetGravityFactor(factor: number): undefined
  GetGravityFactor(): number
  SetLinearDamping(damping: number): undefined
  GetLinearDamping(): number
  SetAngularDamping(angularDamping: number): undefined
  GetAngularDamping(): number
  SetStepHeight(stepHeight: number): undefined
  GetStepHeight(): number
  SetMaxJumpHeight(maxJumpHeight: number): undefined
  GetMaxJumpHeight(): number
  SetFallSpeed(fallSpeed: number): undefined
  GetFallSpeed(): number
  SetJumpSpeed(jumpSpeed: number): undefined
  GetJumpSpeed(): number
  SetMaxSlope(maxSlope: number): undefined
  GetMaxSlope(): number
  SetWalkDirection(walkDir: Vector3): undefined
  OnGround(): boolean
  Jump(jump?: Vector3): undefined
  ApplyImpulse(impulse: Vector3): undefined
  CanJump(): boolean
  SetAngularVelocity(velocity: Vector3): undefined
  GetAngularVelocity(): Vector3
  SetLinearVelocity(velocity: Vector3): undefined
  GetLinearVelocity(): Vector3
  Warp(position: Vector3): undefined
}
export declare const KinematicCharacterController: {
  (): KinematicCharacterController
  'new'(): KinematicCharacterController
}
export type LeaderboardCollectionName = 'public' | 'friends'
export interface LeaderboardCollectionEnum {
  PUBLIC: LeaderboardCollectionName
  FRIENDS: LeaderboardCollectionName
}
export interface LeaderboardScoreInput {
  leaderboardId: string
  score: number
}
export interface LeaderboardCallbacks {
  onSuccess?: (data?: Record<string | number, unknown>) => void
  onFailure?: (code: number, message: string) => void
}
export interface SDK {}
export type LightType = number
export declare const LIGHT_DIRECTIONAL: LightType
export declare const LIGHT_SPOT: LightType
export declare const LIGHT_POINT: LightType
export declare const LIGHT_RECT: LightType
export interface BiasParameters {
  constantBias: number
  slopeScaledBias: number
  normalOffset: number
}
export declare const BiasParameters: {
  (constantBias: number, slopeScaledBias: number, normalOffset?: number): BiasParameters
  (): BiasParameters
  'new'(constantBias: number, slopeScaledBias: number, normalOffset?: number): BiasParameters
  'new'(constantBias: number, slopeScaledBias: number, normalOffset?: number): BiasParameters
  'new'(): BiasParameters
}
export interface CascadeParameters {
  fadeStart: number
  biasAutoAdjust: number
}
export declare const CascadeParameters: {
  (
    split1: number,
    split2: number,
    split3: number,
    split4: number,
    fadeStart: number,
    biasAutoAdjust?: number,
  ): CascadeParameters
  (): CascadeParameters
  'new'(
    split1: number,
    split2: number,
    split3: number,
    split4: number,
    fadeStart: number,
    biasAutoAdjust?: number,
  ): CascadeParameters
  'new'(
    split1: number,
    split2: number,
    split3: number,
    split4: number,
    fadeStart: number,
    biasAutoAdjust?: number,
  ): CascadeParameters
  'new'(): CascadeParameters
}
export interface FocusParameters {
  focus: boolean
  nonUniform: boolean
  autoSize: boolean
  quantize: number
  minView: number
}
export declare const FocusParameters: {
  (
    focus: boolean,
    nonUniform: boolean,
    autoSize: boolean,
    quantize: number,
    minView: number,
  ): FocusParameters
  (): FocusParameters
  'new'(
    focus: boolean,
    nonUniform: boolean,
    autoSize: boolean,
    quantize: number,
    minView: number,
  ): FocusParameters
  'new'(
    focus: boolean,
    nonUniform: boolean,
    autoSize: boolean,
    quantize: number,
    minView: number,
  ): FocusParameters
  'new'(): FocusParameters
}
export interface Light extends Omit<
  Drawable,
  | 'lightType'
  | 'perVertex'
  | 'color'
  | 'temperature'
  | 'useTemperature'
  | 'perPixelAtmosphereTransmittance'
  | 'atmosphereSunDiskColorScale'
  | 'radius'
  | 'softRadius'
  | 'length'
  | 'sourceAngle'
  | 'sourceWidth'
  | 'sourceHeight'
  | 'barnDoorAngle'
  | 'barnDoorLength'
  | 'usePhysicalValues'
  | 'specularIntensity'
  | 'brightness'
  | 'range'
  | 'fov'
  | 'aspectRatio'
  | 'fadeDistance'
  | 'shadowFadeDistance'
  | 'shadowBias'
  | 'shadowCascade'
  | 'temporalShadows'
  | 'temporalShadowIntervals'
  | 'temporalShadowPadding'
  | 'temporalShadowBlend'
  | 'temporalShadowDynamicDirty'
  | 'affectVolumetricFog'
  | 'volumetricFogIntensity'
  | 'volumetricFogShadows'
  | 'shadowFocus'
  | 'shadowIntensity'
  | 'shadowResolution'
  | 'shadowNearFarRatio'
  | 'shadowMaxExtrusion'
  | 'rampTexture'
  | 'shapeTexture'
  | 'lightFunctionMaterial'
  | 'lightFunctionExtent'
  | 'lightFunctionResolution'
  | 'lightFunctionColored'
  | 'lightFunctionDisabledBrightness'
  | 'frustum'
  | 'numShadowSplits'
  | 'negative'
  | 'effectiveColor'
  | 'effectiveSpecularIntensity'
  | 'punctualLight'
  | 'innerConeAngle'
  | 'outerConeAngle'
  | 'SetLightType'
  | 'SetPerVertex'
  | 'SetColor'
  | 'SetTemperature'
  | 'SetUseTemperature'
  | 'SetPerPixelAtmosphereTransmittance'
  | 'SetAtmosphereSunDiskColorScale'
  | 'SetRadius'
  | 'SetSoftRadius'
  | 'SetLength'
  | 'SetSourceAngle'
  | 'SetSourceWidth'
  | 'SetSourceHeight'
  | 'SetBarnDoorAngle'
  | 'SetBarnDoorLength'
  | 'SetUsePhysicalValues'
  | 'SetSpecularIntensity'
  | 'SetBrightness'
  | 'SetRange'
  | 'SetFov'
  | 'SetAspectRatio'
  | 'SetFadeDistance'
  | 'SetShadowFadeDistance'
  | 'SetShadowBias'
  | 'SetShadowCascade'
  | 'SetTemporalShadows'
  | 'GetTemporalShadows'
  | 'SetTemporalShadowIntervals'
  | 'GetTemporalShadowIntervals'
  | 'SetTemporalShadowPadding'
  | 'GetTemporalShadowPadding'
  | 'SetTemporalShadowBlend'
  | 'GetTemporalShadowBlend'
  | 'SetTemporalShadowDynamicDirty'
  | 'GetTemporalShadowDynamicDirty'
  | 'SetTemporalShadowStaticMargin'
  | 'GetTemporalShadowStaticMargin'
  | 'InvalidateTemporalShadows'
  | 'SetAffectVolumetricFog'
  | 'GetAffectVolumetricFog'
  | 'SetVolumetricFogIntensity'
  | 'GetVolumetricFogIntensity'
  | 'SetVolumetricFogShadows'
  | 'GetVolumetricFogShadows'
  | 'SetShadowFocus'
  | 'SetShadowIntensity'
  | 'SetShadowResolution'
  | 'SetShadowNearFarRatio'
  | 'SetShadowMaxExtrusion'
  | 'SetRampTexture'
  | 'SetShapeTexture'
  | 'SetLightFunctionMaterial'
  | 'SetLightFunctionExtent'
  | 'SetLightFunctionResolution'
  | 'SetLightFunctionColored'
  | 'SetLightFunctionDisabledBrightness'
  | 'GetLightType'
  | 'GetPerVertex'
  | 'GetColor'
  | 'GetTemperature'
  | 'GetUseTemperature'
  | 'GetPerPixelAtmosphereTransmittance'
  | 'GetAtmosphereSunDiskColorScale'
  | 'GetRadius'
  | 'GetSoftRadius'
  | 'GetLength'
  | 'GetSourceAngle'
  | 'GetSourceWidth'
  | 'GetSourceHeight'
  | 'GetBarnDoorAngle'
  | 'GetBarnDoorLength'
  | 'GetUsePhysicalValues'
  | 'GetSpecularIntensity'
  | 'GetBrightness'
  | 'GetEffectiveColor'
  | 'GetColorFromTemperature'
  | 'GetEffectiveSpecularIntensity'
  | 'GetRange'
  | 'GetFov'
  | 'GetAspectRatio'
  | 'GetFadeDistance'
  | 'GetShadowFadeDistance'
  | 'GetShadowBias'
  | 'GetShadowCascade'
  | 'GetShadowFocus'
  | 'GetShadowIntensity'
  | 'GetShadowResolution'
  | 'GetShadowNearFarRatio'
  | 'GetShadowMaxExtrusion'
  | 'GetRampTexture'
  | 'GetShapeTexture'
  | 'GetLightFunctionMaterial'
  | 'GetLightFunctionExtent'
  | 'GetLightFunctionResolution'
  | 'GetLightFunctionColored'
  | 'GetLightFunctionDisabledBrightness'
  | 'GetFrustum'
  | 'GetNumShadowSplits'
  | 'IsNegative'
  | 'SetStatic'
  | 'SetPunctualLight'
  | 'GetPunctualLight'
  | 'SetInnerConeAngle'
  | 'SetOuterConeAngle'
  | 'GetInnerConeAngle'
  | 'GetOuterConeAngle'
> {
  lightType: LightType
  perVertex: boolean
  color: Color
  temperature: number
  useTemperature: boolean
  perPixelAtmosphereTransmittance: boolean
  atmosphereSunDiskColorScale: Color
  radius: number
  softRadius: number
  length: number
  sourceAngle: number
  sourceWidth: number
  sourceHeight: number
  barnDoorAngle: number
  barnDoorLength: number
  usePhysicalValues: boolean
  specularIntensity: number
  brightness: number
  range: number
  fov: number
  aspectRatio: number
  fadeDistance: number
  shadowFadeDistance: number
  shadowBias: BiasParameters
  shadowCascade: CascadeParameters
  temporalShadows: boolean
  temporalShadowIntervals: Vector4
  temporalShadowPadding: number
  temporalShadowBlend: number
  temporalShadowDynamicDirty: boolean
  affectVolumetricFog: boolean
  volumetricFogIntensity: number
  volumetricFogShadows: boolean
  shadowFocus: FocusParameters
  shadowIntensity: number
  shadowResolution: number
  shadowNearFarRatio: number
  shadowMaxExtrusion: number
  rampTexture: Texture
  shapeTexture: Texture
  lightFunctionMaterial: Material
  lightFunctionExtent: number
  lightFunctionResolution: number
  lightFunctionColored: boolean
  lightFunctionDisabledBrightness: number
  frustum: Frustum
  numShadowSplits: number
  negative: boolean
  effectiveColor: Color
  effectiveSpecularIntensity: number
  punctualLight: boolean
  innerConeAngle: number
  outerConeAngle: number
  SetLightType(type: LightType): undefined
  SetPerVertex(enable: boolean): undefined
  SetColor(color: Color): undefined
  SetTemperature(temperature: number): undefined
  SetUseTemperature(enable: boolean): undefined
  SetPerPixelAtmosphereTransmittance(enable: boolean): undefined
  SetAtmosphereSunDiskColorScale(color: Color): undefined
  SetRadius(redius: number): undefined
  SetSoftRadius(radius: number): undefined
  SetLength(length: number): undefined
  SetSourceAngle(angle: number): undefined
  SetSourceWidth(width: number): undefined
  SetSourceHeight(height: number): undefined
  SetBarnDoorAngle(angle: number): undefined
  SetBarnDoorLength(length: number): undefined
  SetUsePhysicalValues(enable: boolean): undefined
  SetSpecularIntensity(intensity: number): undefined
  SetBrightness(brightness: number): undefined
  SetRange(range: number): undefined
  SetFov(fov: number): undefined
  SetAspectRatio(aspectRatio: number): undefined
  SetFadeDistance(distance: number): undefined
  SetShadowFadeDistance(distance: number): undefined
  SetShadowBias(parameters: BiasParameters): undefined
  SetShadowCascade(parameters: CascadeParameters): undefined
  SetTemporalShadows(enable: boolean): undefined
  GetTemporalShadows(): boolean
  SetTemporalShadowIntervals(intervals: Vector4): undefined
  GetTemporalShadowIntervals(): Vector4
  SetTemporalShadowPadding(padding: number): undefined
  GetTemporalShadowPadding(): number
  SetTemporalShadowBlend(blend: number): undefined
  GetTemporalShadowBlend(): number
  SetTemporalShadowDynamicDirty(enable: boolean): undefined
  GetTemporalShadowDynamicDirty(): boolean
  SetTemporalShadowStaticMargin(margin: number): undefined
  GetTemporalShadowStaticMargin(): number
  InvalidateTemporalShadows(): undefined
  SetAffectVolumetricFog(enable: boolean): undefined
  GetAffectVolumetricFog(): boolean
  SetVolumetricFogIntensity(intensity: number): undefined
  GetVolumetricFogIntensity(): number
  SetVolumetricFogShadows(enable: boolean): undefined
  GetVolumetricFogShadows(): boolean
  SetShadowFocus(parameters: FocusParameters): undefined
  SetShadowIntensity(intensity: number): undefined
  SetShadowResolution(resolution: number): undefined
  SetShadowNearFarRatio(nearFarRatio: number): undefined
  SetShadowMaxExtrusion(extrusion: number): undefined
  SetRampTexture(texture: Texture): undefined
  SetShapeTexture(texture: Texture): undefined
  SetLightFunctionMaterial(material: Material): undefined
  SetLightFunctionExtent(extent: number): undefined
  SetLightFunctionResolution(resolution: number): undefined
  SetLightFunctionColored(colored: boolean): undefined
  SetLightFunctionDisabledBrightness(brightness: number): undefined
  GetLightType(): LightType
  GetPerVertex(): boolean
  GetColor(): Color
  GetTemperature(): number
  GetUseTemperature(): boolean
  GetPerPixelAtmosphereTransmittance(): boolean
  GetAtmosphereSunDiskColorScale(): Color
  GetRadius(): number
  GetSoftRadius(): number
  GetLength(): number
  GetSourceAngle(): number
  GetSourceWidth(): number
  GetSourceHeight(): number
  GetBarnDoorAngle(): number
  GetBarnDoorLength(): number
  GetUsePhysicalValues(): boolean
  GetSpecularIntensity(): number
  GetBrightness(): number
  GetEffectiveColor(): Color
  GetColorFromTemperature(): Color
  GetEffectiveSpecularIntensity(): number
  GetRange(): number
  GetFov(): number
  GetAspectRatio(): number
  GetFadeDistance(): number
  GetShadowFadeDistance(): number
  GetShadowBias(): BiasParameters
  GetShadowCascade(): CascadeParameters
  GetShadowFocus(): FocusParameters
  GetShadowIntensity(): number
  GetShadowResolution(): number
  GetShadowNearFarRatio(): number
  GetShadowMaxExtrusion(): number
  GetRampTexture(): Texture
  GetShapeTexture(): Texture
  GetLightFunctionMaterial(): Material
  GetLightFunctionExtent(): number
  GetLightFunctionResolution(): number
  GetLightFunctionColored(): boolean
  GetLightFunctionDisabledBrightness(): number
  GetFrustum(): Frustum
  GetNumShadowSplits(): number
  IsNegative(): boolean
  SetStatic(flag: boolean): undefined
  SetPunctualLight(f: boolean): undefined
  GetPunctualLight(): boolean
  SetInnerConeAngle(angle: number): undefined
  SetOuterConeAngle(angle: number): undefined
  GetInnerConeAngle(): number
  GetOuterConeAngle(): number
}
export declare const Light: {}
export interface LineEdit extends Omit<
  BorderImage,
  | 'text'
  | 'cursorPosition'
  | 'cursorBlinkRate'
  | 'maxLength'
  | 'echoCharacter'
  | 'cursorMovable'
  | 'textSelectable'
  | 'textCopyable'
  | 'textElement'
  | 'cursor'
  | 'SetText'
  | 'SetCursorPosition'
  | 'SetCursorBlinkRate'
  | 'SetMaxLength'
  | 'SetEchoCharacter'
  | 'SetCursorMovable'
  | 'SetTextSelectable'
  | 'SetTextCopyable'
  | 'GetText'
  | 'GetCursorPosition'
  | 'GetCursorBlinkRate'
  | 'GetMaxLength'
  | 'GetEchoCharacter'
  | 'IsCursorMovable'
  | 'IsTextSelectable'
  | 'IsTextCopyable'
  | 'GetTextElement'
  | 'GetCursor'
> {
  text: string
  cursorPosition: number
  cursorBlinkRate: number
  maxLength: number
  echoCharacter: number
  cursorMovable: boolean
  textSelectable: boolean
  textCopyable: boolean
  textElement: Text
  cursor: BorderImage
  SetText(text: string): undefined
  SetCursorPosition(position: number): undefined
  SetCursorBlinkRate(rate: number): undefined
  SetMaxLength(length: number): undefined
  SetEchoCharacter(c: number): undefined
  SetCursorMovable(enable: boolean): undefined
  SetTextSelectable(enable: boolean): undefined
  SetTextCopyable(enable: boolean): undefined
  GetText(): string
  GetCursorPosition(): number
  GetCursorBlinkRate(): number
  GetMaxLength(): number
  GetEchoCharacter(): number
  IsCursorMovable(): boolean
  IsTextSelectable(): boolean
  IsTextCopyable(): boolean
  GetTextElement(): Text
  GetCursor(): BorderImage
}
export declare const LineEdit: { (): LineEdit; 'new'(): LineEdit }
export type HighlightMode = number
export declare const HM_NEVER: HighlightMode
export declare const HM_FOCUS: HighlightMode
export declare const HM_ALWAYS: HighlightMode
export interface HierarchyContainer extends Omit<UIElement, never> {}
export declare const HierarchyContainer: {}
export interface ListView extends Omit<
  ScrollView,
  | 'numItems'
  | 'selection'
  | 'selectedItem'
  | 'highlightMode'
  | 'multiselect'
  | 'clearSelectionOnDefocus'
  | 'selectOnClickEnd'
  | 'hierarchyMode'
  | 'baseIndent'
  | 'UpdateInternalLayout'
  | 'DisableInternalLayoutUpdate'
  | 'EnableInternalLayoutUpdate'
  | 'AddItem'
  | 'InsertItem'
  | 'RemoveItem'
  | 'RemoveItem'
  | 'RemoveAllItems'
  | 'SetSelection'
  | 'SetSelections'
  | 'AddSelection'
  | 'RemoveSelection'
  | 'ToggleSelection'
  | 'ChangeSelection'
  | 'ClearSelection'
  | 'SetHighlightMode'
  | 'SetMultiselect'
  | 'SetHierarchyMode'
  | 'SetBaseIndent'
  | 'SetClearSelectionOnDefocus'
  | 'SetSelectOnClickEnd'
  | 'Expand'
  | 'ToggleExpand'
  | 'GetNumItems'
  | 'GetItem'
  | 'GetItems'
  | 'FindItem'
  | 'GetSelection'
  | 'GetSelections'
  | 'CopySelectedItemsToClipboard'
  | 'GetSelectedItem'
  | 'GetSelectedItems'
  | 'IsSelected'
  | 'IsExpanded'
  | 'GetHighlightMode'
  | 'GetMultiselect'
  | 'GetClearSelectionOnDefocus'
  | 'GetSelectOnClickEnd'
  | 'GetHierarchyMode'
  | 'GetBaseIndent'
> {
  numItems: number
  selection: number
  selectedItem: UIElement
  highlightMode: HighlightMode
  multiselect: boolean
  clearSelectionOnDefocus: boolean
  selectOnClickEnd: boolean
  hierarchyMode: boolean
  baseIndent: number
  UpdateInternalLayout(): undefined
  DisableInternalLayoutUpdate(): undefined
  EnableInternalLayoutUpdate(): undefined
  AddItem(item: UIElement): undefined
  InsertItem(index: number, item: UIElement, parentItem?: UIElement): undefined
  RemoveItem(item: UIElement, index?: number): undefined
  RemoveItem(index: number): undefined
  RemoveAllItems(): undefined
  SetSelection(index: number): undefined
  SetSelections(indices: ReadonlyArray<number>): undefined
  AddSelection(index: number): undefined
  RemoveSelection(index: number): undefined
  ToggleSelection(index: number): undefined
  ChangeSelection(delta: number, additive?: boolean): undefined
  ClearSelection(): undefined
  SetHighlightMode(mode: HighlightMode): undefined
  SetMultiselect(enable: boolean): undefined
  SetHierarchyMode(enable: boolean): undefined
  SetBaseIndent(baseIndent: number): undefined
  SetClearSelectionOnDefocus(enable: boolean): undefined
  SetSelectOnClickEnd(enable: boolean): undefined
  Expand(index: number, enable: boolean, recursive?: boolean): undefined
  ToggleExpand(index: number, recursive?: boolean): undefined
  GetNumItems(): number
  GetItem(index: number): UIElement
  GetItems(): ReadonlyArray<UIElement>
  FindItem(item: UIElement): number
  GetSelection(): number
  GetSelections(): ReadonlyArray<number>
  CopySelectedItemsToClipboard(): undefined
  GetSelectedItem(): UIElement
  GetSelectedItems(): ReadonlyArray<UIElement>
  IsSelected(index: number): boolean
  IsExpanded(index: number): boolean
  GetHighlightMode(): HighlightMode
  GetMultiselect(): boolean
  GetClearSelectionOnDefocus(): boolean
  GetSelectOnClickEnd(): boolean
  GetHierarchyMode(): boolean
  GetBaseIndent(): number
}
export declare const ListView: { (): ListView; 'new'(): ListView }
export interface LocalFogVolume extends Omit<
  Component,
  | 'albedo'
  | 'emissive'
  | 'radialExtinction'
  | 'heightExtinction'
  | 'heightFalloff'
  | 'radialFalloff'
  | 'phaseG'
  | 'maxDrawDistance'
  | 'SetAlbedo'
  | 'GetAlbedo'
  | 'SetEmissive'
  | 'GetEmissive'
  | 'SetRadialExtinction'
  | 'GetRadialExtinction'
  | 'SetHeightExtinction'
  | 'GetHeightExtinction'
  | 'SetHeightFalloff'
  | 'GetHeightFalloff'
  | 'SetRadialFalloff'
  | 'GetRadialFalloff'
  | 'SetPhaseG'
  | 'GetPhaseG'
  | 'SetMaxDrawDistance'
  | 'GetMaxDrawDistance'
> {
  albedo: Color
  emissive: Color
  radialExtinction: number
  heightExtinction: number
  heightFalloff: number
  radialFalloff: number
  phaseG: number
  maxDrawDistance: number
  SetAlbedo(albedo: Color): undefined
  GetAlbedo(): Color
  SetEmissive(emissive: Color): undefined
  GetEmissive(): Color
  SetRadialExtinction(extinction: number): undefined
  GetRadialExtinction(): number
  SetHeightExtinction(extinction: number): undefined
  GetHeightExtinction(): number
  SetHeightFalloff(falloff: number): undefined
  GetHeightFalloff(): number
  SetRadialFalloff(falloff: number): undefined
  GetRadialFalloff(): number
  SetPhaseG(phaseG: number): undefined
  GetPhaseG(): number
  SetMaxDrawDistance(distance: number): undefined
  GetMaxDrawDistance(): number
}
export declare const LocalFogVolume: {}
export interface Localization extends Omit<
  Object,
  | 'numLanguages'
  | 'languageIndex'
  | 'language'
  | 'GetNumLanguages'
  | 'GetLanguageIndex'
  | 'GetLanguageIndex'
  | 'GetLanguage'
  | 'GetLanguage'
  | 'SetLanguage'
  | 'SetLanguage'
  | 'Get'
  | 'Reset'
  | 'LoadJSON'
  | 'LoadJSONFile'
  | 'SetUserPrefPath'
  | 'ReadUserPrefLanguage'
  | 'SaveUserPrefLanguage'
  | 'GetSystemLanguage'
  | 'MatchLanguage'
  | 'MatchLanguage'
> {
  numLanguages: number
  languageIndex: number
  language: string
  GetNumLanguages(): number
  GetLanguageIndex(): number
  GetLanguageIndex(language: string): number
  GetLanguage(): string
  GetLanguage(index: number): string
  SetLanguage(language: string): undefined
  SetLanguage(index: number): undefined
  Get(id: string): string
  Reset(): undefined
  LoadJSON(source: JSONValue): undefined
  LoadJSONFile(name: string): undefined
  SetUserPrefPath(path: string): undefined
  ReadUserPrefLanguage(): string
  SaveUserPrefLanguage(language: string): undefined
  GetSystemLanguage(): string
  MatchLanguage(lang: string): string
  MatchLanguage(lang: string, availableLangs: string): string
}
export declare const Localization: {}
export declare function GetLocalization(): Localization
export declare const localization: Localization
export interface Log extends Omit<
  Object,
  | 'level'
  | 'timeStamp'
  | 'quiet'
  | 'Open'
  | 'Close'
  | 'SetLevel'
  | 'SetTimeStamp'
  | 'SetQuiet'
  | 'GetLevel'
  | 'GetTimeStamp'
  | 'GetLastMessage'
  | 'IsQuiet'
  | 'Write'
  | 'WriteRaw'
> {
  level: number
  timeStamp: boolean
  quiet: boolean
  Open(fileName: string): undefined
  Close(): undefined
  SetLevel(level: number): undefined
  SetTimeStamp(enable: boolean): undefined
  SetQuiet(quiet: boolean): undefined
  GetLevel(): number
  GetTimeStamp(): boolean
  GetLastMessage(): string
  IsQuiet(): boolean
  Write(level: number, message: string): undefined
  WriteRaw(message: string, error?: boolean): undefined
}
export declare const Log: {}
export declare function GetLog(): Log
export declare const LOG_TRACE: number
export declare const LOG_DEBUG: number
export declare const LOG_INFO: number
export declare const LOG_WARNING: number
export declare const LOG_ERROR: number
export declare const LOG_NONE: number
export declare const log: Log
export declare function SubscribeToEvent(
  eventName: string,
  functionOrFunctionName: (eventType: StringHash | string, eventData: VariantMap) => void,
): void
export declare function SubscribeToEvent(
  eventName: 'AnimationAllStoppingEvent',
  callback: (eventType: StringHash | string, eventData: AnimationAllStoppingEventEventData) => void,
): void
export declare function SubscribeToEvent(
  eventName: 'AnimationControllerPostUpdate',
  callback: (
    eventType: StringHash | string,
    eventData: AnimationControllerPostUpdateEventData,
  ) => void,
): void
export declare function SubscribeToEvent(
  eventName: 'AnimationControllerPreUpdate',
  callback: (
    eventType: StringHash | string,
    eventData: AnimationControllerPreUpdateEventData,
  ) => void,
): void
export declare function SubscribeToEvent(
  eventName: 'AnimationFinished',
  callback: (eventType: StringHash | string, eventData: AnimationFinishedEventData) => void,
): void
export declare function SubscribeToEvent(
  eventName: 'AnimationFinishedEventEx',
  callback: (eventType: StringHash | string, eventData: AnimationFinishedEventExEventData) => void,
): void
export declare function SubscribeToEvent(
  eventName: 'AnimationSuppressedEvent',
  callback: (eventType: StringHash | string, eventData: AnimationSuppressedEventEventData) => void,
): void
export declare function SubscribeToEvent(
  eventName: 'AnimationTrigger',
  callback: (eventType: StringHash | string, eventData: AnimationTriggerEventData) => void,
): void
export declare function SubscribeToEvent(
  eventName: 'AnimationUpdate',
  callback: (eventType: StringHash | string, eventData: AnimationUpdateEventData) => void,
): void
export declare function SubscribeToEvent(
  eventName: 'AppDidEnterBackground',
  callback: (eventType: StringHash | string, eventData: AppDidEnterBackgroundEventData) => void,
): void
export declare function SubscribeToEvent(
  eventName: 'AppDidEnterForebackground',
  callback: (eventType: StringHash | string, eventData: AppDidEnterForebackgroundEventData) => void,
): void
export declare function SubscribeToEvent(
  eventName: 'AppLowMemory',
  callback: (eventType: StringHash | string, eventData: AppLowMemoryEventData) => void,
): void
export declare function SubscribeToEvent(
  eventName: 'AppTerminating',
  callback: (eventType: StringHash | string, eventData: AppTerminatingEventData) => void,
): void
export declare function SubscribeToEvent(
  eventName: 'AppWillEnterBackground',
  callback: (eventType: StringHash | string, eventData: AppWillEnterBackgroundEventData) => void,
): void
export declare function SubscribeToEvent(
  eventName: 'AppWillEnterForeground',
  callback: (eventType: StringHash | string, eventData: AppWillEnterForegroundEventData) => void,
): void
export declare function SubscribeToEvent(
  eventName: 'AsyncExecFinished',
  callback: (eventType: StringHash | string, eventData: AsyncExecFinishedEventData) => void,
): void
export declare function SubscribeToEvent(
  eventName: 'AsyncLoadFinished',
  callback: (eventType: StringHash | string, eventData: AsyncLoadFinishedEventData) => void,
): void
export declare function SubscribeToEvent(
  eventName: 'AsyncLoadProgress',
  callback: (eventType: StringHash | string, eventData: AsyncLoadProgressEventData) => void,
): void
export declare function SubscribeToEvent(
  eventName: 'AttributeAnimationAdded',
  callback: (eventType: StringHash | string, eventData: AttributeAnimationAddedEventData) => void,
): void
export declare function SubscribeToEvent(
  eventName: 'AttributeAnimationRemoved',
  callback: (eventType: StringHash | string, eventData: AttributeAnimationRemovedEventData) => void,
): void
export declare function SubscribeToEvent(
  eventName: 'AttributeAnimationUpdate',
  callback: (eventType: StringHash | string, eventData: AttributeAnimationUpdateEventData) => void,
): void
export declare function SubscribeToEvent(
  eventName: 'BeforeBeginFrame',
  callback: (eventType: StringHash | string, eventData: BeforeBeginFrameEventData) => void,
): void
export declare function SubscribeToEvent(
  eventName: 'BeforeRestartGame',
  callback: (eventType: StringHash | string, eventData: BeforeRestartGameEventData) => void,
): void
export declare function SubscribeToEvent(
  eventName: 'BeginAllViewRender',
  callback: (eventType: StringHash | string, eventData: BeginAllViewRenderEventData) => void,
): void
export declare function SubscribeToEvent(
  eventName: 'BeginFrame',
  callback: (eventType: StringHash | string, eventData: BeginFrameEventData) => void,
): void
export declare function SubscribeToEvent(
  eventName: 'BeginRendering',
  callback: (eventType: StringHash | string, eventData: BeginRenderingEventData) => void,
): void
export declare function SubscribeToEvent(
  eventName: 'BeginReplayFrame',
  callback: (eventType: StringHash | string, eventData: BeginReplayFrameEventData) => void,
): void
export declare function SubscribeToEvent(
  eventName: 'BeginViewRender',
  callback: (eventType: StringHash | string, eventData: BeginViewRenderEventData) => void,
): void
export declare function SubscribeToEvent(
  eventName: 'BeginViewUpdate',
  callback: (eventType: StringHash | string, eventData: BeginViewUpdateEventData) => void,
): void
export declare function SubscribeToEvent(
  eventName: 'BoneHierarchyCreated',
  callback: (eventType: StringHash | string, eventData: BoneHierarchyCreatedEventData) => void,
): void
export declare function SubscribeToEvent(
  eventName: 'ChangeLanguage',
  callback: (eventType: StringHash | string, eventData: ChangeLanguageEventData) => void,
): void
export declare function SubscribeToEvent(
  eventName: 'Click',
  callback: (eventType: StringHash | string, eventData: ClickEventData) => void,
): void
export declare function SubscribeToEvent(
  eventName: 'ClickEnd',
  callback: (eventType: StringHash | string, eventData: ClickEndEventData) => void,
): void
export declare function SubscribeToEvent(
  eventName: 'ClientConnected',
  callback: (eventType: StringHash | string, eventData: ClientConnectedEventData) => void,
): void
export declare function SubscribeToEvent(
  eventName: 'ClientDisconnected',
  callback: (eventType: StringHash | string, eventData: ClientDisconnectedEventData) => void,
): void
export declare function SubscribeToEvent(
  eventName: 'ClientIdentity',
  callback: (eventType: StringHash | string, eventData: ClientIdentityEventData) => void,
): void
export declare function SubscribeToEvent(
  eventName: 'ClientIdentityAccepted',
  callback: (eventType: StringHash | string, eventData: ClientIdentityAcceptedEventData) => void,
): void
export declare function SubscribeToEvent(
  eventName: 'ClientSceneLoaded',
  callback: (eventType: StringHash | string, eventData: ClientSceneLoadedEventData) => void,
): void
export declare function SubscribeToEvent(
  eventName: 'ComponentAdded',
  callback: (eventType: StringHash | string, eventData: ComponentAddedEventData) => void,
): void
export declare function SubscribeToEvent(
  eventName: 'ComponentCloned',
  callback: (eventType: StringHash | string, eventData: ComponentClonedEventData) => void,
): void
export declare function SubscribeToEvent(
  eventName: 'ComponentEnabledChanged',
  callback: (eventType: StringHash | string, eventData: ComponentEnabledChangedEventData) => void,
): void
export declare function SubscribeToEvent(
  eventName: 'ComponentRemoved',
  callback: (eventType: StringHash | string, eventData: ComponentRemovedEventData) => void,
): void
export declare function SubscribeToEvent(
  eventName: 'ComputeDispatchFailed',
  callback: (eventType: StringHash | string, eventData: ComputeDispatchFailedEventData) => void,
): void
export declare function SubscribeToEvent(
  eventName: 'ConnectFailed',
  callback: (eventType: StringHash | string, eventData: ConnectFailedEventData) => void,
): void
export declare function SubscribeToEvent(
  eventName: 'ConsoleCommand',
  callback: (eventType: StringHash | string, eventData: ConsoleCommandEventData) => void,
): void
export declare function SubscribeToEvent(
  eventName: 'CrowdAgentFailure',
  callback: (eventType: StringHash | string, eventData: CrowdAgentFailureEventData) => void,
): void
export declare function SubscribeToEvent(
  eventName: 'CrowdAgentFormation',
  callback: (eventType: StringHash | string, eventData: CrowdAgentFormationEventData) => void,
): void
export declare function SubscribeToEvent(
  eventName: 'CrowdAgentNodeFailure',
  callback: (eventType: StringHash | string, eventData: CrowdAgentNodeFailureEventData) => void,
): void
export declare function SubscribeToEvent(
  eventName: 'CrowdAgentNodeFormation',
  callback: (eventType: StringHash | string, eventData: CrowdAgentNodeFormationEventData) => void,
): void
export declare function SubscribeToEvent(
  eventName: 'CrowdAgentNodeReposition',
  callback: (eventType: StringHash | string, eventData: CrowdAgentNodeRepositionEventData) => void,
): void
export declare function SubscribeToEvent(
  eventName: 'CrowdAgentNodeStateChanged',
  callback: (
    eventType: StringHash | string,
    eventData: CrowdAgentNodeStateChangedEventData,
  ) => void,
): void
export declare function SubscribeToEvent(
  eventName: 'CrowdAgentReposition',
  callback: (eventType: StringHash | string, eventData: CrowdAgentRepositionEventData) => void,
): void
export declare function SubscribeToEvent(
  eventName: 'CrowdAgentStateChanged',
  callback: (eventType: StringHash | string, eventData: CrowdAgentStateChangedEventData) => void,
): void
export declare function SubscribeToEvent(
  eventName: 'CustomValue',
  callback: (eventType: StringHash | string, eventData: CustomValueEventData) => void,
): void
export declare function SubscribeToEvent(
  eventName: 'DbCursor',
  callback: (eventType: StringHash | string, eventData: DbCursorEventData) => void,
): void
export declare function SubscribeToEvent(
  eventName: 'Defocused',
  callback: (eventType: StringHash | string, eventData: DefocusedEventData) => void,
): void
export declare function SubscribeToEvent(
  eventName: 'DeviceLost',
  callback: (eventType: StringHash | string, eventData: DeviceLostEventData) => void,
): void
export declare function SubscribeToEvent(
  eventName: 'DeviceReset',
  callback: (eventType: StringHash | string, eventData: DeviceResetEventData) => void,
): void
export declare function SubscribeToEvent(
  eventName: 'DiskQuotaExceeded',
  callback: (eventType: StringHash | string, eventData: DiskQuotaExceededEventData) => void,
): void
export declare function SubscribeToEvent(
  eventName: 'DoubleClick',
  callback: (eventType: StringHash | string, eventData: DoubleClickEventData) => void,
): void
export declare function SubscribeToEvent(
  eventName: 'DragBegin',
  callback: (eventType: StringHash | string, eventData: DragBeginEventData) => void,
): void
export declare function SubscribeToEvent(
  eventName: 'DragCancel',
  callback: (eventType: StringHash | string, eventData: DragCancelEventData) => void,
): void
export declare function SubscribeToEvent(
  eventName: 'DragDropFinish',
  callback: (eventType: StringHash | string, eventData: DragDropFinishEventData) => void,
): void
export declare function SubscribeToEvent(
  eventName: 'DragDropTest',
  callback: (eventType: StringHash | string, eventData: DragDropTestEventData) => void,
): void
export declare function SubscribeToEvent(
  eventName: 'DragEnd',
  callback: (eventType: StringHash | string, eventData: DragEndEventData) => void,
): void
export declare function SubscribeToEvent(
  eventName: 'DragMove',
  callback: (eventType: StringHash | string, eventData: DragMoveEventData) => void,
): void
export declare function SubscribeToEvent(
  eventName: 'DrawableBatchesChanged',
  callback: (eventType: StringHash | string, eventData: DrawableBatchesChangedEventData) => void,
): void
export declare function SubscribeToEvent(
  eventName: 'DropFile',
  callback: (eventType: StringHash | string, eventData: DropFileEventData) => void,
): void
export declare function SubscribeToEvent(
  eventName: 'DumpTest',
  callback: (eventType: StringHash | string, eventData: DumpTestEventData) => void,
): void
export declare function SubscribeToEvent(
  eventName: 'ElementAdded',
  callback: (eventType: StringHash | string, eventData: ElementAddedEventData) => void,
): void
export declare function SubscribeToEvent(
  eventName: 'ElementRemoved',
  callback: (eventType: StringHash | string, eventData: ElementRemovedEventData) => void,
): void
export declare function SubscribeToEvent(
  eventName: 'EndAllViewsRender',
  callback: (eventType: StringHash | string, eventData: EndAllViewsRenderEventData) => void,
): void
export declare function SubscribeToEvent(
  eventName: 'EndFrame',
  callback: (eventType: StringHash | string, eventData: EndFrameEventData) => void,
): void
export declare function SubscribeToEvent(
  eventName: 'EndRendering',
  callback: (eventType: StringHash | string, eventData: EndRenderingEventData) => void,
): void
export declare function SubscribeToEvent(
  eventName: 'EndViewRender',
  callback: (eventType: StringHash | string, eventData: EndViewRenderEventData) => void,
): void
export declare function SubscribeToEvent(
  eventName: 'EndViewUpdate',
  callback: (eventType: StringHash | string, eventData: EndViewUpdateEventData) => void,
): void
export declare function SubscribeToEvent(
  eventName: 'ExitRequested',
  callback: (eventType: StringHash | string, eventData: ExitRequestedEventData) => void,
): void
export declare function SubscribeToEvent(
  eventName: 'FileChanged',
  callback: (eventType: StringHash | string, eventData: FileChangedEventData) => void,
): void
export declare function SubscribeToEvent(
  eventName: 'FileSelected',
  callback: (eventType: StringHash | string, eventData: FileSelectedEventData) => void,
): void
export declare function SubscribeToEvent(
  eventName: 'FinishResources',
  callback: (eventType: StringHash | string, eventData: FinishResourcesEventData) => void,
): void
export declare function SubscribeToEvent(
  eventName: 'FocusChanged',
  callback: (eventType: StringHash | string, eventData: FocusChangedEventData) => void,
): void
export declare function SubscribeToEvent(
  eventName: 'Focused',
  callback: (eventType: StringHash | string, eventData: FocusedEventData) => void,
): void
export declare function SubscribeToEvent(
  eventName: 'FrameIdle',
  callback: (eventType: StringHash | string, eventData: FrameIdleEventData) => void,
): void
export declare function SubscribeToEvent(
  eventName: 'GPUHandleChanged',
  callback: (eventType: StringHash | string, eventData: GPUHandleChangedEventData) => void,
): void
export declare function SubscribeToEvent(
  eventName: 'GameSessionStarted',
  callback: (eventType: StringHash | string, eventData: GameSessionStartedEventData) => void,
): void
export declare function SubscribeToEvent(
  eventName: 'GestureInput',
  callback: (eventType: StringHash | string, eventData: GestureInputEventData) => void,
): void
export declare function SubscribeToEvent(
  eventName: 'GestureRecorded',
  callback: (eventType: StringHash | string, eventData: GestureRecordedEventData) => void,
): void
export declare function SubscribeToEvent(
  eventName: 'HoverBegin',
  callback: (eventType: StringHash | string, eventData: HoverBeginEventData) => void,
): void
export declare function SubscribeToEvent(
  eventName: 'HoverEnd',
  callback: (eventType: StringHash | string, eventData: HoverEndEventData) => void,
): void
export declare function SubscribeToEvent(
  eventName: 'IKEffectorTargetChanged',
  callback: (eventType: StringHash | string, eventData: IKEffectorTargetChangedEventData) => void,
): void
export declare function SubscribeToEvent(
  eventName: 'InputBegin',
  callback: (eventType: StringHash | string, eventData: InputBeginEventData) => void,
): void
export declare function SubscribeToEvent(
  eventName: 'InputEnd',
  callback: (eventType: StringHash | string, eventData: InputEndEventData) => void,
): void
export declare function SubscribeToEvent(
  eventName: 'InputFocus',
  callback: (eventType: StringHash | string, eventData: InputFocusEventData) => void,
): void
export declare function SubscribeToEvent(
  eventName: 'InputReset',
  callback: (eventType: StringHash | string, eventData: InputResetEventData) => void,
): void
export declare function SubscribeToEvent(
  eventName: 'InterceptNetworkUpdate',
  callback: (eventType: StringHash | string, eventData: InterceptNetworkUpdateEventData) => void,
): void
export declare function SubscribeToEvent(
  eventName: 'ItemClicked',
  callback: (eventType: StringHash | string, eventData: ItemClickedEventData) => void,
): void
export declare function SubscribeToEvent(
  eventName: 'ItemDeselected',
  callback: (eventType: StringHash | string, eventData: ItemDeselectedEventData) => void,
): void
export declare function SubscribeToEvent(
  eventName: 'ItemDoubleClicked',
  callback: (eventType: StringHash | string, eventData: ItemDoubleClickedEventData) => void,
): void
export declare function SubscribeToEvent(
  eventName: 'ItemSelected',
  callback: (eventType: StringHash | string, eventData: ItemSelectedEventData) => void,
): void
export declare function SubscribeToEvent(
  eventName: 'JoystickAxisMove',
  callback: (eventType: StringHash | string, eventData: JoystickAxisMoveEventData) => void,
): void
export declare function SubscribeToEvent(
  eventName: 'JoystickButtonDown',
  callback: (eventType: StringHash | string, eventData: JoystickButtonDownEventData) => void,
): void
export declare function SubscribeToEvent(
  eventName: 'JoystickButtonUp',
  callback: (eventType: StringHash | string, eventData: JoystickButtonUpEventData) => void,
): void
export declare function SubscribeToEvent(
  eventName: 'JoystickConnected',
  callback: (eventType: StringHash | string, eventData: JoystickConnectedEventData) => void,
): void
export declare function SubscribeToEvent(
  eventName: 'JoystickDisconnected',
  callback: (eventType: StringHash | string, eventData: JoystickDisconnectedEventData) => void,
): void
export declare function SubscribeToEvent(
  eventName: 'JoystickHatMove',
  callback: (eventType: StringHash | string, eventData: JoystickHatMoveEventData) => void,
): void
export declare function SubscribeToEvent(
  eventName: 'KeyDown',
  callback: (eventType: StringHash | string, eventData: KeyDownEventData) => void,
): void
export declare function SubscribeToEvent(
  eventName: 'KeyUp',
  callback: (eventType: StringHash | string, eventData: KeyUpEventData) => void,
): void
export declare function SubscribeToEvent(
  eventName: 'LayoutUpdated',
  callback: (eventType: StringHash | string, eventData: LayoutUpdatedEventData) => void,
): void
export declare function SubscribeToEvent(
  eventName: 'LoadFailed',
  callback: (eventType: StringHash | string, eventData: LoadFailedEventData) => void,
): void
export declare function SubscribeToEvent(
  eventName: 'LogMessage',
  callback: (eventType: StringHash | string, eventData: LogMessageEventData) => void,
): void
export declare function SubscribeToEvent(
  eventName: 'MenuSelected',
  callback: (eventType: StringHash | string, eventData: MenuSelectedEventData) => void,
): void
export declare function SubscribeToEvent(
  eventName: 'MergeLight',
  callback: (eventType: StringHash | string, eventData: MergeLightEventData) => void,
): void
export declare function SubscribeToEvent(
  eventName: 'MessageACK',
  callback: (eventType: StringHash | string, eventData: MessageACKEventData) => void,
): void
export declare function SubscribeToEvent(
  eventName: 'ModalChanged',
  callback: (eventType: StringHash | string, eventData: ModalChangedEventData) => void,
): void
export declare function SubscribeToEvent(
  eventName: 'MouseButtonDown',
  callback: (eventType: StringHash | string, eventData: MouseButtonDownEventData) => void,
): void
export declare function SubscribeToEvent(
  eventName: 'MouseButtonUp',
  callback: (eventType: StringHash | string, eventData: MouseButtonUpEventData) => void,
): void
export declare function SubscribeToEvent(
  eventName: 'MouseModeChanged',
  callback: (eventType: StringHash | string, eventData: MouseModeChangedEventData) => void,
): void
export declare function SubscribeToEvent(
  eventName: 'MouseMove',
  callback: (eventType: StringHash | string, eventData: MouseMoveEventData) => void,
): void
export declare function SubscribeToEvent(
  eventName: 'MouseVisibleChanged',
  callback: (eventType: StringHash | string, eventData: MouseVisibleChangedEventData) => void,
): void
export declare function SubscribeToEvent(
  eventName: 'MouseWheel',
  callback: (eventType: StringHash | string, eventData: MouseWheelEventData) => void,
): void
export declare function SubscribeToEvent(
  eventName: 'MultiGesture',
  callback: (eventType: StringHash | string, eventData: MultiGestureEventData) => void,
): void
export declare function SubscribeToEvent(
  eventName: 'NameChanged',
  callback: (eventType: StringHash | string, eventData: NameChangedEventData) => void,
): void
export declare function SubscribeToEvent(
  eventName: 'NanoVGRender',
  callback: (eventType: StringHash | string, eventData: NanoVGRenderEventData) => void,
): void
export declare function SubscribeToEvent(
  eventName: 'NavigationAllTilesRemoved',
  callback: (eventType: StringHash | string, eventData: NavigationAllTilesRemovedEventData) => void,
): void
export declare function SubscribeToEvent(
  eventName: 'NavigationAreaRebuilt',
  callback: (eventType: StringHash | string, eventData: NavigationAreaRebuiltEventData) => void,
): void
export declare function SubscribeToEvent(
  eventName: 'NavigationMeshRebuilt',
  callback: (eventType: StringHash | string, eventData: NavigationMeshRebuiltEventData) => void,
): void
export declare function SubscribeToEvent(
  eventName: 'NavigationObstacleAdded',
  callback: (eventType: StringHash | string, eventData: NavigationObstacleAddedEventData) => void,
): void
export declare function SubscribeToEvent(
  eventName: 'NavigationObstacleRemoved',
  callback: (eventType: StringHash | string, eventData: NavigationObstacleRemovedEventData) => void,
): void
export declare function SubscribeToEvent(
  eventName: 'NavigationTileAdded',
  callback: (eventType: StringHash | string, eventData: NavigationTileAddedEventData) => void,
): void
export declare function SubscribeToEvent(
  eventName: 'NavigationTileRemoved',
  callback: (eventType: StringHash | string, eventData: NavigationTileRemovedEventData) => void,
): void
export declare function SubscribeToEvent(
  eventName: 'NetworkBanned',
  callback: (eventType: StringHash | string, eventData: NetworkBannedEventData) => void,
): void
export declare function SubscribeToEvent(
  eventName: 'NetworkHostDiscovered',
  callback: (eventType: StringHash | string, eventData: NetworkHostDiscoveredEventData) => void,
): void
export declare function SubscribeToEvent(
  eventName: 'NetworkInvalidPassword',
  callback: (eventType: StringHash | string, eventData: NetworkInvalidPasswordEventData) => void,
): void
export declare function SubscribeToEvent(
  eventName: 'NetworkMessage',
  callback: (eventType: StringHash | string, eventData: NetworkMessageEventData) => void,
): void
export declare function SubscribeToEvent(
  eventName: 'NetworkNatMasterConnectionFailed',
  callback: (
    eventType: StringHash | string,
    eventData: NetworkNatMasterConnectionFailedEventData,
  ) => void,
): void
export declare function SubscribeToEvent(
  eventName: 'NetworkNatMasterConnectionSucceeded',
  callback: (
    eventType: StringHash | string,
    eventData: NetworkNatMasterConnectionSucceededEventData,
  ) => void,
): void
export declare function SubscribeToEvent(
  eventName: 'NetworkNatPunchtroughFailed',
  callback: (
    eventType: StringHash | string,
    eventData: NetworkNatPunchtroughFailedEventData,
  ) => void,
): void
export declare function SubscribeToEvent(
  eventName: 'NetworkNatPunchtroughSucceeded',
  callback: (
    eventType: StringHash | string,
    eventData: NetworkNatPunchtroughSucceededEventData,
  ) => void,
): void
export declare function SubscribeToEvent(
  eventName: 'NetworkReconnected',
  callback: (eventType: StringHash | string, eventData: NetworkReconnectedEventData) => void,
): void
export declare function SubscribeToEvent(
  eventName: 'NetworkReconnecting',
  callback: (eventType: StringHash | string, eventData: NetworkReconnectingEventData) => void,
): void
export declare function SubscribeToEvent(
  eventName: 'NetworkSceneLoadFailed',
  callback: (eventType: StringHash | string, eventData: NetworkSceneLoadFailedEventData) => void,
): void
export declare function SubscribeToEvent(
  eventName: 'NetworkUpdate',
  callback: (eventType: StringHash | string, eventData: NetworkUpdateEventData) => void,
): void
export declare function SubscribeToEvent(
  eventName: 'NetworkUpdateSent',
  callback: (eventType: StringHash | string, eventData: NetworkUpdateSentEventData) => void,
): void
export declare function SubscribeToEvent(
  eventName: 'NodeAdded',
  callback: (eventType: StringHash | string, eventData: NodeAddedEventData) => void,
): void
export declare function SubscribeToEvent(
  eventName: 'NodeBeginContact2D',
  callback: (eventType: StringHash | string, eventData: NodeBeginContact2DEventData) => void,
): void
export declare function SubscribeToEvent(
  eventName: 'NodeCloned',
  callback: (eventType: StringHash | string, eventData: NodeClonedEventData) => void,
): void
export declare function SubscribeToEvent(
  eventName: 'NodeCollision',
  callback: (eventType: StringHash | string, eventData: NodeCollisionEventData) => void,
): void
export declare function SubscribeToEvent(
  eventName: 'NodeCollisionEnd',
  callback: (eventType: StringHash | string, eventData: NodeCollisionEndEventData) => void,
): void
export declare function SubscribeToEvent(
  eventName: 'NodeCollisionStart',
  callback: (eventType: StringHash | string, eventData: NodeCollisionStartEventData) => void,
): void
export declare function SubscribeToEvent(
  eventName: 'NodeEnabledChanged',
  callback: (eventType: StringHash | string, eventData: NodeEnabledChangedEventData) => void,
): void
export declare function SubscribeToEvent(
  eventName: 'NodeEndContact2D',
  callback: (eventType: StringHash | string, eventData: NodeEndContact2DEventData) => void,
): void
export declare function SubscribeToEvent(
  eventName: 'NodeNameChanged',
  callback: (eventType: StringHash | string, eventData: NodeNameChangedEventData) => void,
): void
export declare function SubscribeToEvent(
  eventName: 'NodeRemoved',
  callback: (eventType: StringHash | string, eventData: NodeRemovedEventData) => void,
): void
export declare function SubscribeToEvent(
  eventName: 'NodeTagAdded',
  callback: (eventType: StringHash | string, eventData: NodeTagAddedEventData) => void,
): void
export declare function SubscribeToEvent(
  eventName: 'NodeTagRemoved',
  callback: (eventType: StringHash | string, eventData: NodeTagRemovedEventData) => void,
): void
export declare function SubscribeToEvent(
  eventName: 'NodeUpdateContact2D',
  callback: (eventType: StringHash | string, eventData: NodeUpdateContact2DEventData) => void,
): void
export declare function SubscribeToEvent(
  eventName: 'OrientationChanged',
  callback: (eventType: StringHash | string, eventData: OrientationChangedEventData) => void,
): void
export declare function SubscribeToEvent(
  eventName: 'ParticleEffectFinished',
  callback: (eventType: StringHash | string, eventData: ParticleEffectFinishedEventData) => void,
): void
export declare function SubscribeToEvent(
  eventName: 'ParticlesDuration',
  callback: (eventType: StringHash | string, eventData: ParticlesDurationEventData) => void,
): void
export declare function SubscribeToEvent(
  eventName: 'ParticlesEnd',
  callback: (eventType: StringHash | string, eventData: ParticlesEndEventData) => void,
): void
export declare function SubscribeToEvent(
  eventName: 'PhysicsBeginContact2D',
  callback: (eventType: StringHash | string, eventData: PhysicsBeginContact2DEventData) => void,
): void
export declare function SubscribeToEvent(
  eventName: 'PhysicsCollision',
  callback: (eventType: StringHash | string, eventData: PhysicsCollisionEventData) => void,
): void
export declare function SubscribeToEvent(
  eventName: 'PhysicsCollisionEnd',
  callback: (eventType: StringHash | string, eventData: PhysicsCollisionEndEventData) => void,
): void
export declare function SubscribeToEvent(
  eventName: 'PhysicsCollisionStart',
  callback: (eventType: StringHash | string, eventData: PhysicsCollisionStartEventData) => void,
): void
export declare function SubscribeToEvent(
  eventName: 'PhysicsEndContact2D',
  callback: (eventType: StringHash | string, eventData: PhysicsEndContact2DEventData) => void,
): void
export declare function SubscribeToEvent(
  eventName: 'PhysicsMotionStates',
  callback: (eventType: StringHash | string, eventData: PhysicsMotionStatesEventData) => void,
): void
export declare function SubscribeToEvent(
  eventName: 'PhysicsPostStep',
  callback: (eventType: StringHash | string, eventData: PhysicsPostStepEventData) => void,
): void
export declare function SubscribeToEvent(
  eventName: 'PhysicsPreStep',
  callback: (eventType: StringHash | string, eventData: PhysicsPreStepEventData) => void,
): void
export declare function SubscribeToEvent(
  eventName: 'PhysicsUpdateContact2D',
  callback: (eventType: StringHash | string, eventData: PhysicsUpdateContact2DEventData) => void,
): void
export declare function SubscribeToEvent(
  eventName: 'PlayerSessionDisconnected',
  callback: (eventType: StringHash | string, eventData: PlayerSessionDisconnectedEventData) => void,
): void
export declare function SubscribeToEvent(
  eventName: 'PlayerSessionJoined',
  callback: (eventType: StringHash | string, eventData: PlayerSessionJoinedEventData) => void,
): void
export declare function SubscribeToEvent(
  eventName: 'PlayerSessionLeft',
  callback: (eventType: StringHash | string, eventData: PlayerSessionLeftEventData) => void,
): void
export declare function SubscribeToEvent(
  eventName: 'PlayerSessionReconnected',
  callback: (eventType: StringHash | string, eventData: PlayerSessionReconnectedEventData) => void,
): void
export declare function SubscribeToEvent(
  eventName: 'Positioned',
  callback: (eventType: StringHash | string, eventData: PositionedEventData) => void,
): void
export declare function SubscribeToEvent(
  eventName: 'PostPreRenderUI',
  callback: (eventType: StringHash | string, eventData: PostPreRenderUIEventData) => void,
): void
export declare function SubscribeToEvent(
  eventName: 'PostRenderUI',
  callback: (eventType: StringHash | string, eventData: PostRenderUIEventData) => void,
): void
export declare function SubscribeToEvent(
  eventName: 'PostRenderUpdate',
  callback: (eventType: StringHash | string, eventData: PostRenderUpdateEventData) => void,
): void
export declare function SubscribeToEvent(
  eventName: 'PostUpdate',
  callback: (eventType: StringHash | string, eventData: PostUpdateEventData) => void,
): void
export declare function SubscribeToEvent(
  eventName: 'PreEndFrame',
  callback: (eventType: StringHash | string, eventData: PreEndFrameEventData) => void,
): void
export declare function SubscribeToEvent(
  eventName: 'PreRenderUI',
  callback: (eventType: StringHash | string, eventData: PreRenderUIEventData) => void,
): void
export declare function SubscribeToEvent(
  eventName: 'PreRenderUpdate',
  callback: (eventType: StringHash | string, eventData: PreRenderUpdateEventData) => void,
): void
export declare function SubscribeToEvent(
  eventName: 'Pressed',
  callback: (eventType: StringHash | string, eventData: PressedEventData) => void,
): void
export declare function SubscribeToEvent(
  eventName: 'ProgressBarChanged',
  callback: (eventType: StringHash | string, eventData: ProgressBarChangedEventData) => void,
): void
export declare function SubscribeToEvent(
  eventName: 'Released',
  callback: (eventType: StringHash | string, eventData: ReleasedEventData) => void,
): void
export declare function SubscribeToEvent(
  eventName: 'ReloadFailed',
  callback: (eventType: StringHash | string, eventData: ReloadFailedEventData) => void,
): void
export declare function SubscribeToEvent(
  eventName: 'ReloadFinished',
  callback: (eventType: StringHash | string, eventData: ReloadFinishedEventData) => void,
): void
export declare function SubscribeToEvent(
  eventName: 'ReloadStarted',
  callback: (eventType: StringHash | string, eventData: ReloadStartedEventData) => void,
): void
export declare function SubscribeToEvent(
  eventName: 'RemoteEventData',
  callback: (eventType: StringHash | string, eventData: RemoteEventDataEventData) => void,
): void
export declare function SubscribeToEvent(
  eventName: 'RenderPathEvent',
  callback: (eventType: StringHash | string, eventData: RenderPathEventEventData) => void,
): void
export declare function SubscribeToEvent(
  eventName: 'RenderQualityApply',
  callback: (eventType: StringHash | string, eventData: RenderQualityApplyEventData) => void,
): void
export declare function SubscribeToEvent(
  eventName: 'RenderSurfaceUpdate',
  callback: (eventType: StringHash | string, eventData: RenderSurfaceUpdateEventData) => void,
): void
export declare function SubscribeToEvent(
  eventName: 'RenderUpdate',
  callback: (eventType: StringHash | string, eventData: RenderUpdateEventData) => void,
): void
export declare function SubscribeToEvent(
  eventName: 'Resized',
  callback: (eventType: StringHash | string, eventData: ResizedEventData) => void,
): void
export declare function SubscribeToEvent(
  eventName: 'ResourceBackgroundLoaded',
  callback: (eventType: StringHash | string, eventData: ResourceBackgroundLoadedEventData) => void,
): void
export declare function SubscribeToEvent(
  eventName: 'ResourceNotFound',
  callback: (eventType: StringHash | string, eventData: ResourceNotFoundEventData) => void,
): void
export declare function SubscribeToEvent(
  eventName: 'RuntimeDebuggerSelectionChanged',
  callback: (
    eventType: StringHash | string,
    eventData: RuntimeDebuggerSelectionChangedEventData,
  ) => void,
): void
export declare function SubscribeToEvent(
  eventName: 'SDLRawInput',
  callback: (eventType: StringHash | string, eventData: SDLRawInputEventData) => void,
): void
export declare function SubscribeToEvent(
  eventName: 'SceneDrawableUpdateFinished',
  callback: (
    eventType: StringHash | string,
    eventData: SceneDrawableUpdateFinishedEventData,
  ) => void,
): void
export declare function SubscribeToEvent(
  eventName: 'SceneLoadFinished',
  callback: (eventType: StringHash | string, eventData: SceneLoadFinishedEventData) => void,
): void
export declare function SubscribeToEvent(
  eventName: 'ScenePostUpdate',
  callback: (eventType: StringHash | string, eventData: ScenePostUpdateEventData) => void,
): void
export declare function SubscribeToEvent(
  eventName: 'SceneSubsystemUpdate',
  callback: (eventType: StringHash | string, eventData: SceneSubsystemUpdateEventData) => void,
): void
export declare function SubscribeToEvent(
  eventName: 'SceneUpdate',
  callback: (eventType: StringHash | string, eventData: SceneUpdateEventData) => void,
): void
export declare function SubscribeToEvent(
  eventName: 'ScreenMode',
  callback: (eventType: StringHash | string, eventData: ScreenModeEventData) => void,
): void
export declare function SubscribeToEvent(
  eventName: 'ScrollBarChanged',
  callback: (eventType: StringHash | string, eventData: ScrollBarChangedEventData) => void,
): void
export declare function SubscribeToEvent(
  eventName: 'SelectionChanged',
  callback: (eventType: StringHash | string, eventData: SelectionChangedEventData) => void,
): void
export declare function SubscribeToEvent(
  eventName: 'ServerConnected',
  callback: (eventType: StringHash | string, eventData: ServerConnectedEventData) => void,
): void
export declare function SubscribeToEvent(
  eventName: 'ServerDisconnected',
  callback: (eventType: StringHash | string, eventData: ServerDisconnectedEventData) => void,
): void
export declare function SubscribeToEvent(
  eventName: 'ShaderCompile',
  callback: (eventType: StringHash | string, eventData: ShaderCompileEventData) => void,
): void
export declare function SubscribeToEvent(
  eventName: 'ShaderUncompress',
  callback: (eventType: StringHash | string, eventData: ShaderUncompressEventData) => void,
): void
export declare function SubscribeToEvent(
  eventName: 'SliderChanged',
  callback: (eventType: StringHash | string, eventData: SliderChangedEventData) => void,
): void
export declare function SubscribeToEvent(
  eventName: 'SliderPaged',
  callback: (eventType: StringHash | string, eventData: SliderPagedEventData) => void,
): void
export declare function SubscribeToEvent(
  eventName: 'SoundFinished',
  callback: (eventType: StringHash | string, eventData: SoundFinishedEventData) => void,
): void
export declare function SubscribeToEvent(
  eventName: 'TargetPositionChanged',
  callback: (eventType: StringHash | string, eventData: TargetPositionChangedEventData) => void,
): void
export declare function SubscribeToEvent(
  eventName: 'TargetRotationChanged',
  callback: (eventType: StringHash | string, eventData: TargetRotationChangedEventData) => void,
): void
export declare function SubscribeToEvent(
  eventName: 'TemporaryChanged',
  callback: (eventType: StringHash | string, eventData: TemporaryChangedEventData) => void,
): void
export declare function SubscribeToEvent(
  eventName: 'TerrainCreated',
  callback: (eventType: StringHash | string, eventData: TerrainCreatedEventData) => void,
): void
export declare function SubscribeToEvent(
  eventName: 'TextChanged',
  callback: (eventType: StringHash | string, eventData: TextChangedEventData) => void,
): void
export declare function SubscribeToEvent(
  eventName: 'TextEditing',
  callback: (eventType: StringHash | string, eventData: TextEditingEventData) => void,
): void
export declare function SubscribeToEvent(
  eventName: 'TextEntry',
  callback: (eventType: StringHash | string, eventData: TextEntryEventData) => void,
): void
export declare function SubscribeToEvent(
  eventName: 'TextFinished',
  callback: (eventType: StringHash | string, eventData: TextFinishedEventData) => void,
): void
export declare function SubscribeToEvent(
  eventName: 'TextInput',
  callback: (eventType: StringHash | string, eventData: TextInputEventData) => void,
): void
export declare function SubscribeToEvent(
  eventName: 'TextureFroamtWarn',
  callback: (eventType: StringHash | string, eventData: TextureFroamtWarnEventData) => void,
): void
export declare function SubscribeToEvent(
  eventName: 'Toggled',
  callback: (eventType: StringHash | string, eventData: ToggledEventData) => void,
): void
export declare function SubscribeToEvent(
  eventName: 'Touch',
  callback: (eventType: StringHash | string, eventData: TouchEventData) => void,
): void
export declare function SubscribeToEvent(
  eventName: 'TouchBegin',
  callback: (eventType: StringHash | string, eventData: TouchBeginEventData) => void,
): void
export declare function SubscribeToEvent(
  eventName: 'TouchEnd',
  callback: (eventType: StringHash | string, eventData: TouchEndEventData) => void,
): void
export declare function SubscribeToEvent(
  eventName: 'TouchMove',
  callback: (eventType: StringHash | string, eventData: TouchMoveEventData) => void,
): void
export declare function SubscribeToEvent(
  eventName: 'TransportConnectFailed',
  callback: (eventType: StringHash | string, eventData: TransportConnectFailedEventData) => void,
): void
export declare function SubscribeToEvent(
  eventName: 'TransportConnected',
  callback: (eventType: StringHash | string, eventData: TransportConnectedEventData) => void,
): void
export declare function SubscribeToEvent(
  eventName: 'TransportData',
  callback: (eventType: StringHash | string, eventData: TransportDataEventData) => void,
): void
export declare function SubscribeToEvent(
  eventName: 'TransportDisconnected',
  callback: (eventType: StringHash | string, eventData: TransportDisconnectedEventData) => void,
): void
export declare function SubscribeToEvent(
  eventName: 'UIDropFile',
  callback: (eventType: StringHash | string, eventData: UIDropFileEventData) => void,
): void
export declare function SubscribeToEvent(
  eventName: 'UIMouseClick',
  callback: (eventType: StringHash | string, eventData: UIMouseClickEventData) => void,
): void
export declare function SubscribeToEvent(
  eventName: 'UIMouseClickEnd',
  callback: (eventType: StringHash | string, eventData: UIMouseClickEndEventData) => void,
): void
export declare function SubscribeToEvent(
  eventName: 'UIMouseClickReplay',
  callback: (eventType: StringHash | string, eventData: UIMouseClickReplayEventData) => void,
): void
export declare function SubscribeToEvent(
  eventName: 'UIMouseClickReplayPlay',
  callback: (eventType: StringHash | string, eventData: UIMouseClickReplayPlayEventData) => void,
): void
export declare function SubscribeToEvent(
  eventName: 'UIMouseClicked',
  callback: (eventType: StringHash | string, eventData: UIMouseClickedEventData) => void,
): void
export declare function SubscribeToEvent(
  eventName: 'UIMouseDoubleClick',
  callback: (eventType: StringHash | string, eventData: UIMouseDoubleClickEventData) => void,
): void
export declare function SubscribeToEvent(
  eventName: 'UIMouseEnter',
  callback: (eventType: StringHash | string, eventData: UIMouseEnterEventData) => void,
): void
export declare function SubscribeToEvent(
  eventName: 'UIMouseLeave',
  callback: (eventType: StringHash | string, eventData: UIMouseLeaveEventData) => void,
): void
export declare function SubscribeToEvent(
  eventName: 'UIMouseRealClick',
  callback: (eventType: StringHash | string, eventData: UIMouseRealClickEventData) => void,
): void
export declare function SubscribeToEvent(
  eventName: 'UnhandledKey',
  callback: (eventType: StringHash | string, eventData: UnhandledKeyEventData) => void,
): void
export declare function SubscribeToEvent(
  eventName: 'UnknownResourceType',
  callback: (eventType: StringHash | string, eventData: UnknownResourceTypeEventData) => void,
): void
export declare function SubscribeToEvent(
  eventName: 'Update',
  callback: (eventType: StringHash | string, eventData: UpdateEventData) => void,
): void
export declare function SubscribeToEvent(
  eventName: 'UpdateSmoothing',
  callback: (eventType: StringHash | string, eventData: UpdateSmoothingEventData) => void,
): void
export declare function SubscribeToEvent(
  eventName: 'UserStat',
  callback: (eventType: StringHash | string, eventData: UserStatEventData) => void,
): void
export declare function SubscribeToEvent(
  eventName: 'ViewBakeShadowMap',
  callback: (eventType: StringHash | string, eventData: ViewBakeShadowMapEventData) => void,
): void
export declare function SubscribeToEvent(
  eventName: 'ViewBuffersReady',
  callback: (eventType: StringHash | string, eventData: ViewBuffersReadyEventData) => void,
): void
export declare function SubscribeToEvent(
  eventName: 'ViewChanged',
  callback: (eventType: StringHash | string, eventData: ViewChangedEventData) => void,
): void
export declare function SubscribeToEvent(
  eventName: 'ViewGlobalShaderParameters',
  callback: (
    eventType: StringHash | string,
    eventData: ViewGlobalShaderParametersEventData,
  ) => void,
): void
export declare function SubscribeToEvent(
  eventName: 'VisibleChanged',
  callback: (eventType: StringHash | string, eventData: VisibleChangedEventData) => void,
): void
export declare function SubscribeToEvent(
  eventName: 'VoxelAssemblyMemberDetached',
  callback: (
    eventType: StringHash | string,
    eventData: VoxelAssemblyMemberDetachedEventData,
  ) => void,
): void
export declare function SubscribeToEvent(
  eventName: 'VoxelAssemblyRootChanged',
  callback: (eventType: StringHash | string, eventData: VoxelAssemblyRootChangedEventData) => void,
): void
export declare function SubscribeToEvent(
  eventName: 'VoxelContact',
  callback: (eventType: StringHash | string, eventData: VoxelContactEventData) => void,
): void
export declare function SubscribeToEvent(
  eventName: 'VoxelContentReady',
  callback: (eventType: StringHash | string, eventData: VoxelContentReadyEventData) => void,
): void
export declare function SubscribeToEvent(
  eventName: 'VoxelDamaged',
  callback: (eventType: StringHash | string, eventData: VoxelDamagedEventData) => void,
): void
export declare function SubscribeToEvent(
  eventName: 'VoxelFragmentFrozen',
  callback: (eventType: StringHash | string, eventData: VoxelFragmentFrozenEventData) => void,
): void
export declare function SubscribeToEvent(
  eventName: 'VoxelInitialSyncFinished',
  callback: (eventType: StringHash | string, eventData: VoxelInitialSyncFinishedEventData) => void,
): void
export declare function SubscribeToEvent(
  eventName: 'VoxelSevered',
  callback: (eventType: StringHash | string, eventData: VoxelSeveredEventData) => void,
): void
export declare function SubscribeToEvent(
  eventName: 'VoxelSyncFailed',
  callback: (eventType: StringHash | string, eventData: VoxelSyncFailedEventData) => void,
): void
export declare function SubscribeToEvent(
  eventName: 'WindowClosed',
  callback: (eventType: StringHash | string, eventData: WindowClosedEventData) => void,
): void
export declare function SubscribeToEvent(
  eventName: 'WindowPos',
  callback: (eventType: StringHash | string, eventData: WindowPosEventData) => void,
): void
export declare function SubscribeToEvent(
  eventName: 'WorldPartitionReady',
  callback: (eventType: StringHash | string, eventData: WorldPartitionReadyEventData) => void,
): void
export declare function SubscribeToEvent(eventName: unknown, functionOrFunctionName: unknown): void
export declare function SubscribeToEvent(
  sender: Object,
  eventName: string,
  functionOrFunctionName: (eventType: StringHash | string, eventData: VariantMap) => void,
): void
export declare function SubscribeToEvent(
  sender: Object,
  eventName: 'AnimationAllStoppingEvent',
  callback: (eventType: StringHash | string, eventData: AnimationAllStoppingEventEventData) => void,
): void
export declare function SubscribeToEvent(
  sender: Object,
  eventName: 'AnimationControllerPostUpdate',
  callback: (
    eventType: StringHash | string,
    eventData: AnimationControllerPostUpdateEventData,
  ) => void,
): void
export declare function SubscribeToEvent(
  sender: Object,
  eventName: 'AnimationControllerPreUpdate',
  callback: (
    eventType: StringHash | string,
    eventData: AnimationControllerPreUpdateEventData,
  ) => void,
): void
export declare function SubscribeToEvent(
  sender: Object,
  eventName: 'AnimationFinished',
  callback: (eventType: StringHash | string, eventData: AnimationFinishedEventData) => void,
): void
export declare function SubscribeToEvent(
  sender: Object,
  eventName: 'AnimationFinishedEventEx',
  callback: (eventType: StringHash | string, eventData: AnimationFinishedEventExEventData) => void,
): void
export declare function SubscribeToEvent(
  sender: Object,
  eventName: 'AnimationSuppressedEvent',
  callback: (eventType: StringHash | string, eventData: AnimationSuppressedEventEventData) => void,
): void
export declare function SubscribeToEvent(
  sender: Object,
  eventName: 'AnimationTrigger',
  callback: (eventType: StringHash | string, eventData: AnimationTriggerEventData) => void,
): void
export declare function SubscribeToEvent(
  sender: Object,
  eventName: 'AnimationUpdate',
  callback: (eventType: StringHash | string, eventData: AnimationUpdateEventData) => void,
): void
export declare function SubscribeToEvent(
  sender: Object,
  eventName: 'AppDidEnterBackground',
  callback: (eventType: StringHash | string, eventData: AppDidEnterBackgroundEventData) => void,
): void
export declare function SubscribeToEvent(
  sender: Object,
  eventName: 'AppDidEnterForebackground',
  callback: (eventType: StringHash | string, eventData: AppDidEnterForebackgroundEventData) => void,
): void
export declare function SubscribeToEvent(
  sender: Object,
  eventName: 'AppLowMemory',
  callback: (eventType: StringHash | string, eventData: AppLowMemoryEventData) => void,
): void
export declare function SubscribeToEvent(
  sender: Object,
  eventName: 'AppTerminating',
  callback: (eventType: StringHash | string, eventData: AppTerminatingEventData) => void,
): void
export declare function SubscribeToEvent(
  sender: Object,
  eventName: 'AppWillEnterBackground',
  callback: (eventType: StringHash | string, eventData: AppWillEnterBackgroundEventData) => void,
): void
export declare function SubscribeToEvent(
  sender: Object,
  eventName: 'AppWillEnterForeground',
  callback: (eventType: StringHash | string, eventData: AppWillEnterForegroundEventData) => void,
): void
export declare function SubscribeToEvent(
  sender: Object,
  eventName: 'AsyncExecFinished',
  callback: (eventType: StringHash | string, eventData: AsyncExecFinishedEventData) => void,
): void
export declare function SubscribeToEvent(
  sender: Object,
  eventName: 'AsyncLoadFinished',
  callback: (eventType: StringHash | string, eventData: AsyncLoadFinishedEventData) => void,
): void
export declare function SubscribeToEvent(
  sender: Object,
  eventName: 'AsyncLoadProgress',
  callback: (eventType: StringHash | string, eventData: AsyncLoadProgressEventData) => void,
): void
export declare function SubscribeToEvent(
  sender: Object,
  eventName: 'AttributeAnimationAdded',
  callback: (eventType: StringHash | string, eventData: AttributeAnimationAddedEventData) => void,
): void
export declare function SubscribeToEvent(
  sender: Object,
  eventName: 'AttributeAnimationRemoved',
  callback: (eventType: StringHash | string, eventData: AttributeAnimationRemovedEventData) => void,
): void
export declare function SubscribeToEvent(
  sender: Object,
  eventName: 'AttributeAnimationUpdate',
  callback: (eventType: StringHash | string, eventData: AttributeAnimationUpdateEventData) => void,
): void
export declare function SubscribeToEvent(
  sender: Object,
  eventName: 'BeforeBeginFrame',
  callback: (eventType: StringHash | string, eventData: BeforeBeginFrameEventData) => void,
): void
export declare function SubscribeToEvent(
  sender: Object,
  eventName: 'BeforeRestartGame',
  callback: (eventType: StringHash | string, eventData: BeforeRestartGameEventData) => void,
): void
export declare function SubscribeToEvent(
  sender: Object,
  eventName: 'BeginAllViewRender',
  callback: (eventType: StringHash | string, eventData: BeginAllViewRenderEventData) => void,
): void
export declare function SubscribeToEvent(
  sender: Object,
  eventName: 'BeginFrame',
  callback: (eventType: StringHash | string, eventData: BeginFrameEventData) => void,
): void
export declare function SubscribeToEvent(
  sender: Object,
  eventName: 'BeginRendering',
  callback: (eventType: StringHash | string, eventData: BeginRenderingEventData) => void,
): void
export declare function SubscribeToEvent(
  sender: Object,
  eventName: 'BeginReplayFrame',
  callback: (eventType: StringHash | string, eventData: BeginReplayFrameEventData) => void,
): void
export declare function SubscribeToEvent(
  sender: Object,
  eventName: 'BeginViewRender',
  callback: (eventType: StringHash | string, eventData: BeginViewRenderEventData) => void,
): void
export declare function SubscribeToEvent(
  sender: Object,
  eventName: 'BeginViewUpdate',
  callback: (eventType: StringHash | string, eventData: BeginViewUpdateEventData) => void,
): void
export declare function SubscribeToEvent(
  sender: Object,
  eventName: 'BoneHierarchyCreated',
  callback: (eventType: StringHash | string, eventData: BoneHierarchyCreatedEventData) => void,
): void
export declare function SubscribeToEvent(
  sender: Object,
  eventName: 'ChangeLanguage',
  callback: (eventType: StringHash | string, eventData: ChangeLanguageEventData) => void,
): void
export declare function SubscribeToEvent(
  sender: Object,
  eventName: 'Click',
  callback: (eventType: StringHash | string, eventData: ClickEventData) => void,
): void
export declare function SubscribeToEvent(
  sender: Object,
  eventName: 'ClickEnd',
  callback: (eventType: StringHash | string, eventData: ClickEndEventData) => void,
): void
export declare function SubscribeToEvent(
  sender: Object,
  eventName: 'ClientConnected',
  callback: (eventType: StringHash | string, eventData: ClientConnectedEventData) => void,
): void
export declare function SubscribeToEvent(
  sender: Object,
  eventName: 'ClientDisconnected',
  callback: (eventType: StringHash | string, eventData: ClientDisconnectedEventData) => void,
): void
export declare function SubscribeToEvent(
  sender: Object,
  eventName: 'ClientIdentity',
  callback: (eventType: StringHash | string, eventData: ClientIdentityEventData) => void,
): void
export declare function SubscribeToEvent(
  sender: Object,
  eventName: 'ClientIdentityAccepted',
  callback: (eventType: StringHash | string, eventData: ClientIdentityAcceptedEventData) => void,
): void
export declare function SubscribeToEvent(
  sender: Object,
  eventName: 'ClientSceneLoaded',
  callback: (eventType: StringHash | string, eventData: ClientSceneLoadedEventData) => void,
): void
export declare function SubscribeToEvent(
  sender: Object,
  eventName: 'ComponentAdded',
  callback: (eventType: StringHash | string, eventData: ComponentAddedEventData) => void,
): void
export declare function SubscribeToEvent(
  sender: Object,
  eventName: 'ComponentCloned',
  callback: (eventType: StringHash | string, eventData: ComponentClonedEventData) => void,
): void
export declare function SubscribeToEvent(
  sender: Object,
  eventName: 'ComponentEnabledChanged',
  callback: (eventType: StringHash | string, eventData: ComponentEnabledChangedEventData) => void,
): void
export declare function SubscribeToEvent(
  sender: Object,
  eventName: 'ComponentRemoved',
  callback: (eventType: StringHash | string, eventData: ComponentRemovedEventData) => void,
): void
export declare function SubscribeToEvent(
  sender: Object,
  eventName: 'ComputeDispatchFailed',
  callback: (eventType: StringHash | string, eventData: ComputeDispatchFailedEventData) => void,
): void
export declare function SubscribeToEvent(
  sender: Object,
  eventName: 'ConnectFailed',
  callback: (eventType: StringHash | string, eventData: ConnectFailedEventData) => void,
): void
export declare function SubscribeToEvent(
  sender: Object,
  eventName: 'ConsoleCommand',
  callback: (eventType: StringHash | string, eventData: ConsoleCommandEventData) => void,
): void
export declare function SubscribeToEvent(
  sender: Object,
  eventName: 'CrowdAgentFailure',
  callback: (eventType: StringHash | string, eventData: CrowdAgentFailureEventData) => void,
): void
export declare function SubscribeToEvent(
  sender: Object,
  eventName: 'CrowdAgentFormation',
  callback: (eventType: StringHash | string, eventData: CrowdAgentFormationEventData) => void,
): void
export declare function SubscribeToEvent(
  sender: Object,
  eventName: 'CrowdAgentNodeFailure',
  callback: (eventType: StringHash | string, eventData: CrowdAgentNodeFailureEventData) => void,
): void
export declare function SubscribeToEvent(
  sender: Object,
  eventName: 'CrowdAgentNodeFormation',
  callback: (eventType: StringHash | string, eventData: CrowdAgentNodeFormationEventData) => void,
): void
export declare function SubscribeToEvent(
  sender: Object,
  eventName: 'CrowdAgentNodeReposition',
  callback: (eventType: StringHash | string, eventData: CrowdAgentNodeRepositionEventData) => void,
): void
export declare function SubscribeToEvent(
  sender: Object,
  eventName: 'CrowdAgentNodeStateChanged',
  callback: (
    eventType: StringHash | string,
    eventData: CrowdAgentNodeStateChangedEventData,
  ) => void,
): void
export declare function SubscribeToEvent(
  sender: Object,
  eventName: 'CrowdAgentReposition',
  callback: (eventType: StringHash | string, eventData: CrowdAgentRepositionEventData) => void,
): void
export declare function SubscribeToEvent(
  sender: Object,
  eventName: 'CrowdAgentStateChanged',
  callback: (eventType: StringHash | string, eventData: CrowdAgentStateChangedEventData) => void,
): void
export declare function SubscribeToEvent(
  sender: Object,
  eventName: 'CustomValue',
  callback: (eventType: StringHash | string, eventData: CustomValueEventData) => void,
): void
export declare function SubscribeToEvent(
  sender: Object,
  eventName: 'DbCursor',
  callback: (eventType: StringHash | string, eventData: DbCursorEventData) => void,
): void
export declare function SubscribeToEvent(
  sender: Object,
  eventName: 'Defocused',
  callback: (eventType: StringHash | string, eventData: DefocusedEventData) => void,
): void
export declare function SubscribeToEvent(
  sender: Object,
  eventName: 'DeviceLost',
  callback: (eventType: StringHash | string, eventData: DeviceLostEventData) => void,
): void
export declare function SubscribeToEvent(
  sender: Object,
  eventName: 'DeviceReset',
  callback: (eventType: StringHash | string, eventData: DeviceResetEventData) => void,
): void
export declare function SubscribeToEvent(
  sender: Object,
  eventName: 'DiskQuotaExceeded',
  callback: (eventType: StringHash | string, eventData: DiskQuotaExceededEventData) => void,
): void
export declare function SubscribeToEvent(
  sender: Object,
  eventName: 'DoubleClick',
  callback: (eventType: StringHash | string, eventData: DoubleClickEventData) => void,
): void
export declare function SubscribeToEvent(
  sender: Object,
  eventName: 'DragBegin',
  callback: (eventType: StringHash | string, eventData: DragBeginEventData) => void,
): void
export declare function SubscribeToEvent(
  sender: Object,
  eventName: 'DragCancel',
  callback: (eventType: StringHash | string, eventData: DragCancelEventData) => void,
): void
export declare function SubscribeToEvent(
  sender: Object,
  eventName: 'DragDropFinish',
  callback: (eventType: StringHash | string, eventData: DragDropFinishEventData) => void,
): void
export declare function SubscribeToEvent(
  sender: Object,
  eventName: 'DragDropTest',
  callback: (eventType: StringHash | string, eventData: DragDropTestEventData) => void,
): void
export declare function SubscribeToEvent(
  sender: Object,
  eventName: 'DragEnd',
  callback: (eventType: StringHash | string, eventData: DragEndEventData) => void,
): void
export declare function SubscribeToEvent(
  sender: Object,
  eventName: 'DragMove',
  callback: (eventType: StringHash | string, eventData: DragMoveEventData) => void,
): void
export declare function SubscribeToEvent(
  sender: Object,
  eventName: 'DrawableBatchesChanged',
  callback: (eventType: StringHash | string, eventData: DrawableBatchesChangedEventData) => void,
): void
export declare function SubscribeToEvent(
  sender: Object,
  eventName: 'DropFile',
  callback: (eventType: StringHash | string, eventData: DropFileEventData) => void,
): void
export declare function SubscribeToEvent(
  sender: Object,
  eventName: 'DumpTest',
  callback: (eventType: StringHash | string, eventData: DumpTestEventData) => void,
): void
export declare function SubscribeToEvent(
  sender: Object,
  eventName: 'ElementAdded',
  callback: (eventType: StringHash | string, eventData: ElementAddedEventData) => void,
): void
export declare function SubscribeToEvent(
  sender: Object,
  eventName: 'ElementRemoved',
  callback: (eventType: StringHash | string, eventData: ElementRemovedEventData) => void,
): void
export declare function SubscribeToEvent(
  sender: Object,
  eventName: 'EndAllViewsRender',
  callback: (eventType: StringHash | string, eventData: EndAllViewsRenderEventData) => void,
): void
export declare function SubscribeToEvent(
  sender: Object,
  eventName: 'EndFrame',
  callback: (eventType: StringHash | string, eventData: EndFrameEventData) => void,
): void
export declare function SubscribeToEvent(
  sender: Object,
  eventName: 'EndRendering',
  callback: (eventType: StringHash | string, eventData: EndRenderingEventData) => void,
): void
export declare function SubscribeToEvent(
  sender: Object,
  eventName: 'EndViewRender',
  callback: (eventType: StringHash | string, eventData: EndViewRenderEventData) => void,
): void
export declare function SubscribeToEvent(
  sender: Object,
  eventName: 'EndViewUpdate',
  callback: (eventType: StringHash | string, eventData: EndViewUpdateEventData) => void,
): void
export declare function SubscribeToEvent(
  sender: Object,
  eventName: 'ExitRequested',
  callback: (eventType: StringHash | string, eventData: ExitRequestedEventData) => void,
): void
export declare function SubscribeToEvent(
  sender: Object,
  eventName: 'FileChanged',
  callback: (eventType: StringHash | string, eventData: FileChangedEventData) => void,
): void
export declare function SubscribeToEvent(
  sender: Object,
  eventName: 'FileSelected',
  callback: (eventType: StringHash | string, eventData: FileSelectedEventData) => void,
): void
export declare function SubscribeToEvent(
  sender: Object,
  eventName: 'FinishResources',
  callback: (eventType: StringHash | string, eventData: FinishResourcesEventData) => void,
): void
export declare function SubscribeToEvent(
  sender: Object,
  eventName: 'FocusChanged',
  callback: (eventType: StringHash | string, eventData: FocusChangedEventData) => void,
): void
export declare function SubscribeToEvent(
  sender: Object,
  eventName: 'Focused',
  callback: (eventType: StringHash | string, eventData: FocusedEventData) => void,
): void
export declare function SubscribeToEvent(
  sender: Object,
  eventName: 'FrameIdle',
  callback: (eventType: StringHash | string, eventData: FrameIdleEventData) => void,
): void
export declare function SubscribeToEvent(
  sender: Object,
  eventName: 'GPUHandleChanged',
  callback: (eventType: StringHash | string, eventData: GPUHandleChangedEventData) => void,
): void
export declare function SubscribeToEvent(
  sender: Object,
  eventName: 'GameSessionStarted',
  callback: (eventType: StringHash | string, eventData: GameSessionStartedEventData) => void,
): void
export declare function SubscribeToEvent(
  sender: Object,
  eventName: 'GestureInput',
  callback: (eventType: StringHash | string, eventData: GestureInputEventData) => void,
): void
export declare function SubscribeToEvent(
  sender: Object,
  eventName: 'GestureRecorded',
  callback: (eventType: StringHash | string, eventData: GestureRecordedEventData) => void,
): void
export declare function SubscribeToEvent(
  sender: Object,
  eventName: 'HoverBegin',
  callback: (eventType: StringHash | string, eventData: HoverBeginEventData) => void,
): void
export declare function SubscribeToEvent(
  sender: Object,
  eventName: 'HoverEnd',
  callback: (eventType: StringHash | string, eventData: HoverEndEventData) => void,
): void
export declare function SubscribeToEvent(
  sender: Object,
  eventName: 'IKEffectorTargetChanged',
  callback: (eventType: StringHash | string, eventData: IKEffectorTargetChangedEventData) => void,
): void
export declare function SubscribeToEvent(
  sender: Object,
  eventName: 'InputBegin',
  callback: (eventType: StringHash | string, eventData: InputBeginEventData) => void,
): void
export declare function SubscribeToEvent(
  sender: Object,
  eventName: 'InputEnd',
  callback: (eventType: StringHash | string, eventData: InputEndEventData) => void,
): void
export declare function SubscribeToEvent(
  sender: Object,
  eventName: 'InputFocus',
  callback: (eventType: StringHash | string, eventData: InputFocusEventData) => void,
): void
export declare function SubscribeToEvent(
  sender: Object,
  eventName: 'InputReset',
  callback: (eventType: StringHash | string, eventData: InputResetEventData) => void,
): void
export declare function SubscribeToEvent(
  sender: Object,
  eventName: 'InterceptNetworkUpdate',
  callback: (eventType: StringHash | string, eventData: InterceptNetworkUpdateEventData) => void,
): void
export declare function SubscribeToEvent(
  sender: Object,
  eventName: 'ItemClicked',
  callback: (eventType: StringHash | string, eventData: ItemClickedEventData) => void,
): void
export declare function SubscribeToEvent(
  sender: Object,
  eventName: 'ItemDeselected',
  callback: (eventType: StringHash | string, eventData: ItemDeselectedEventData) => void,
): void
export declare function SubscribeToEvent(
  sender: Object,
  eventName: 'ItemDoubleClicked',
  callback: (eventType: StringHash | string, eventData: ItemDoubleClickedEventData) => void,
): void
export declare function SubscribeToEvent(
  sender: Object,
  eventName: 'ItemSelected',
  callback: (eventType: StringHash | string, eventData: ItemSelectedEventData) => void,
): void
export declare function SubscribeToEvent(
  sender: Object,
  eventName: 'JoystickAxisMove',
  callback: (eventType: StringHash | string, eventData: JoystickAxisMoveEventData) => void,
): void
export declare function SubscribeToEvent(
  sender: Object,
  eventName: 'JoystickButtonDown',
  callback: (eventType: StringHash | string, eventData: JoystickButtonDownEventData) => void,
): void
export declare function SubscribeToEvent(
  sender: Object,
  eventName: 'JoystickButtonUp',
  callback: (eventType: StringHash | string, eventData: JoystickButtonUpEventData) => void,
): void
export declare function SubscribeToEvent(
  sender: Object,
  eventName: 'JoystickConnected',
  callback: (eventType: StringHash | string, eventData: JoystickConnectedEventData) => void,
): void
export declare function SubscribeToEvent(
  sender: Object,
  eventName: 'JoystickDisconnected',
  callback: (eventType: StringHash | string, eventData: JoystickDisconnectedEventData) => void,
): void
export declare function SubscribeToEvent(
  sender: Object,
  eventName: 'JoystickHatMove',
  callback: (eventType: StringHash | string, eventData: JoystickHatMoveEventData) => void,
): void
export declare function SubscribeToEvent(
  sender: Object,
  eventName: 'KeyDown',
  callback: (eventType: StringHash | string, eventData: KeyDownEventData) => void,
): void
export declare function SubscribeToEvent(
  sender: Object,
  eventName: 'KeyUp',
  callback: (eventType: StringHash | string, eventData: KeyUpEventData) => void,
): void
export declare function SubscribeToEvent(
  sender: Object,
  eventName: 'LayoutUpdated',
  callback: (eventType: StringHash | string, eventData: LayoutUpdatedEventData) => void,
): void
export declare function SubscribeToEvent(
  sender: Object,
  eventName: 'LoadFailed',
  callback: (eventType: StringHash | string, eventData: LoadFailedEventData) => void,
): void
export declare function SubscribeToEvent(
  sender: Object,
  eventName: 'LogMessage',
  callback: (eventType: StringHash | string, eventData: LogMessageEventData) => void,
): void
export declare function SubscribeToEvent(
  sender: Object,
  eventName: 'MenuSelected',
  callback: (eventType: StringHash | string, eventData: MenuSelectedEventData) => void,
): void
export declare function SubscribeToEvent(
  sender: Object,
  eventName: 'MergeLight',
  callback: (eventType: StringHash | string, eventData: MergeLightEventData) => void,
): void
export declare function SubscribeToEvent(
  sender: Object,
  eventName: 'MessageACK',
  callback: (eventType: StringHash | string, eventData: MessageACKEventData) => void,
): void
export declare function SubscribeToEvent(
  sender: Object,
  eventName: 'ModalChanged',
  callback: (eventType: StringHash | string, eventData: ModalChangedEventData) => void,
): void
export declare function SubscribeToEvent(
  sender: Object,
  eventName: 'MouseButtonDown',
  callback: (eventType: StringHash | string, eventData: MouseButtonDownEventData) => void,
): void
export declare function SubscribeToEvent(
  sender: Object,
  eventName: 'MouseButtonUp',
  callback: (eventType: StringHash | string, eventData: MouseButtonUpEventData) => void,
): void
export declare function SubscribeToEvent(
  sender: Object,
  eventName: 'MouseModeChanged',
  callback: (eventType: StringHash | string, eventData: MouseModeChangedEventData) => void,
): void
export declare function SubscribeToEvent(
  sender: Object,
  eventName: 'MouseMove',
  callback: (eventType: StringHash | string, eventData: MouseMoveEventData) => void,
): void
export declare function SubscribeToEvent(
  sender: Object,
  eventName: 'MouseVisibleChanged',
  callback: (eventType: StringHash | string, eventData: MouseVisibleChangedEventData) => void,
): void
export declare function SubscribeToEvent(
  sender: Object,
  eventName: 'MouseWheel',
  callback: (eventType: StringHash | string, eventData: MouseWheelEventData) => void,
): void
export declare function SubscribeToEvent(
  sender: Object,
  eventName: 'MultiGesture',
  callback: (eventType: StringHash | string, eventData: MultiGestureEventData) => void,
): void
export declare function SubscribeToEvent(
  sender: Object,
  eventName: 'NameChanged',
  callback: (eventType: StringHash | string, eventData: NameChangedEventData) => void,
): void
export declare function SubscribeToEvent(
  sender: Object,
  eventName: 'NanoVGRender',
  callback: (eventType: StringHash | string, eventData: NanoVGRenderEventData) => void,
): void
export declare function SubscribeToEvent(
  sender: Object,
  eventName: 'NavigationAllTilesRemoved',
  callback: (eventType: StringHash | string, eventData: NavigationAllTilesRemovedEventData) => void,
): void
export declare function SubscribeToEvent(
  sender: Object,
  eventName: 'NavigationAreaRebuilt',
  callback: (eventType: StringHash | string, eventData: NavigationAreaRebuiltEventData) => void,
): void
export declare function SubscribeToEvent(
  sender: Object,
  eventName: 'NavigationMeshRebuilt',
  callback: (eventType: StringHash | string, eventData: NavigationMeshRebuiltEventData) => void,
): void
export declare function SubscribeToEvent(
  sender: Object,
  eventName: 'NavigationObstacleAdded',
  callback: (eventType: StringHash | string, eventData: NavigationObstacleAddedEventData) => void,
): void
export declare function SubscribeToEvent(
  sender: Object,
  eventName: 'NavigationObstacleRemoved',
  callback: (eventType: StringHash | string, eventData: NavigationObstacleRemovedEventData) => void,
): void
export declare function SubscribeToEvent(
  sender: Object,
  eventName: 'NavigationTileAdded',
  callback: (eventType: StringHash | string, eventData: NavigationTileAddedEventData) => void,
): void
export declare function SubscribeToEvent(
  sender: Object,
  eventName: 'NavigationTileRemoved',
  callback: (eventType: StringHash | string, eventData: NavigationTileRemovedEventData) => void,
): void
export declare function SubscribeToEvent(
  sender: Object,
  eventName: 'NetworkBanned',
  callback: (eventType: StringHash | string, eventData: NetworkBannedEventData) => void,
): void
export declare function SubscribeToEvent(
  sender: Object,
  eventName: 'NetworkHostDiscovered',
  callback: (eventType: StringHash | string, eventData: NetworkHostDiscoveredEventData) => void,
): void
export declare function SubscribeToEvent(
  sender: Object,
  eventName: 'NetworkInvalidPassword',
  callback: (eventType: StringHash | string, eventData: NetworkInvalidPasswordEventData) => void,
): void
export declare function SubscribeToEvent(
  sender: Object,
  eventName: 'NetworkMessage',
  callback: (eventType: StringHash | string, eventData: NetworkMessageEventData) => void,
): void
export declare function SubscribeToEvent(
  sender: Object,
  eventName: 'NetworkNatMasterConnectionFailed',
  callback: (
    eventType: StringHash | string,
    eventData: NetworkNatMasterConnectionFailedEventData,
  ) => void,
): void
export declare function SubscribeToEvent(
  sender: Object,
  eventName: 'NetworkNatMasterConnectionSucceeded',
  callback: (
    eventType: StringHash | string,
    eventData: NetworkNatMasterConnectionSucceededEventData,
  ) => void,
): void
export declare function SubscribeToEvent(
  sender: Object,
  eventName: 'NetworkNatPunchtroughFailed',
  callback: (
    eventType: StringHash | string,
    eventData: NetworkNatPunchtroughFailedEventData,
  ) => void,
): void
export declare function SubscribeToEvent(
  sender: Object,
  eventName: 'NetworkNatPunchtroughSucceeded',
  callback: (
    eventType: StringHash | string,
    eventData: NetworkNatPunchtroughSucceededEventData,
  ) => void,
): void
export declare function SubscribeToEvent(
  sender: Object,
  eventName: 'NetworkReconnected',
  callback: (eventType: StringHash | string, eventData: NetworkReconnectedEventData) => void,
): void
export declare function SubscribeToEvent(
  sender: Object,
  eventName: 'NetworkReconnecting',
  callback: (eventType: StringHash | string, eventData: NetworkReconnectingEventData) => void,
): void
export declare function SubscribeToEvent(
  sender: Object,
  eventName: 'NetworkSceneLoadFailed',
  callback: (eventType: StringHash | string, eventData: NetworkSceneLoadFailedEventData) => void,
): void
export declare function SubscribeToEvent(
  sender: Object,
  eventName: 'NetworkUpdate',
  callback: (eventType: StringHash | string, eventData: NetworkUpdateEventData) => void,
): void
export declare function SubscribeToEvent(
  sender: Object,
  eventName: 'NetworkUpdateSent',
  callback: (eventType: StringHash | string, eventData: NetworkUpdateSentEventData) => void,
): void
export declare function SubscribeToEvent(
  sender: Object,
  eventName: 'NodeAdded',
  callback: (eventType: StringHash | string, eventData: NodeAddedEventData) => void,
): void
export declare function SubscribeToEvent(
  sender: Object,
  eventName: 'NodeBeginContact2D',
  callback: (eventType: StringHash | string, eventData: NodeBeginContact2DEventData) => void,
): void
export declare function SubscribeToEvent(
  sender: Object,
  eventName: 'NodeCloned',
  callback: (eventType: StringHash | string, eventData: NodeClonedEventData) => void,
): void
export declare function SubscribeToEvent(
  sender: Object,
  eventName: 'NodeCollision',
  callback: (eventType: StringHash | string, eventData: NodeCollisionEventData) => void,
): void
export declare function SubscribeToEvent(
  sender: Object,
  eventName: 'NodeCollisionEnd',
  callback: (eventType: StringHash | string, eventData: NodeCollisionEndEventData) => void,
): void
export declare function SubscribeToEvent(
  sender: Object,
  eventName: 'NodeCollisionStart',
  callback: (eventType: StringHash | string, eventData: NodeCollisionStartEventData) => void,
): void
export declare function SubscribeToEvent(
  sender: Object,
  eventName: 'NodeEnabledChanged',
  callback: (eventType: StringHash | string, eventData: NodeEnabledChangedEventData) => void,
): void
export declare function SubscribeToEvent(
  sender: Object,
  eventName: 'NodeEndContact2D',
  callback: (eventType: StringHash | string, eventData: NodeEndContact2DEventData) => void,
): void
export declare function SubscribeToEvent(
  sender: Object,
  eventName: 'NodeNameChanged',
  callback: (eventType: StringHash | string, eventData: NodeNameChangedEventData) => void,
): void
export declare function SubscribeToEvent(
  sender: Object,
  eventName: 'NodeRemoved',
  callback: (eventType: StringHash | string, eventData: NodeRemovedEventData) => void,
): void
export declare function SubscribeToEvent(
  sender: Object,
  eventName: 'NodeTagAdded',
  callback: (eventType: StringHash | string, eventData: NodeTagAddedEventData) => void,
): void
export declare function SubscribeToEvent(
  sender: Object,
  eventName: 'NodeTagRemoved',
  callback: (eventType: StringHash | string, eventData: NodeTagRemovedEventData) => void,
): void
export declare function SubscribeToEvent(
  sender: Object,
  eventName: 'NodeUpdateContact2D',
  callback: (eventType: StringHash | string, eventData: NodeUpdateContact2DEventData) => void,
): void
export declare function SubscribeToEvent(
  sender: Object,
  eventName: 'OrientationChanged',
  callback: (eventType: StringHash | string, eventData: OrientationChangedEventData) => void,
): void
export declare function SubscribeToEvent(
  sender: Object,
  eventName: 'ParticleEffectFinished',
  callback: (eventType: StringHash | string, eventData: ParticleEffectFinishedEventData) => void,
): void
export declare function SubscribeToEvent(
  sender: Object,
  eventName: 'ParticlesDuration',
  callback: (eventType: StringHash | string, eventData: ParticlesDurationEventData) => void,
): void
export declare function SubscribeToEvent(
  sender: Object,
  eventName: 'ParticlesEnd',
  callback: (eventType: StringHash | string, eventData: ParticlesEndEventData) => void,
): void
export declare function SubscribeToEvent(
  sender: Object,
  eventName: 'PhysicsBeginContact2D',
  callback: (eventType: StringHash | string, eventData: PhysicsBeginContact2DEventData) => void,
): void
export declare function SubscribeToEvent(
  sender: Object,
  eventName: 'PhysicsCollision',
  callback: (eventType: StringHash | string, eventData: PhysicsCollisionEventData) => void,
): void
export declare function SubscribeToEvent(
  sender: Object,
  eventName: 'PhysicsCollisionEnd',
  callback: (eventType: StringHash | string, eventData: PhysicsCollisionEndEventData) => void,
): void
export declare function SubscribeToEvent(
  sender: Object,
  eventName: 'PhysicsCollisionStart',
  callback: (eventType: StringHash | string, eventData: PhysicsCollisionStartEventData) => void,
): void
export declare function SubscribeToEvent(
  sender: Object,
  eventName: 'PhysicsEndContact2D',
  callback: (eventType: StringHash | string, eventData: PhysicsEndContact2DEventData) => void,
): void
export declare function SubscribeToEvent(
  sender: Object,
  eventName: 'PhysicsMotionStates',
  callback: (eventType: StringHash | string, eventData: PhysicsMotionStatesEventData) => void,
): void
export declare function SubscribeToEvent(
  sender: Object,
  eventName: 'PhysicsPostStep',
  callback: (eventType: StringHash | string, eventData: PhysicsPostStepEventData) => void,
): void
export declare function SubscribeToEvent(
  sender: Object,
  eventName: 'PhysicsPreStep',
  callback: (eventType: StringHash | string, eventData: PhysicsPreStepEventData) => void,
): void
export declare function SubscribeToEvent(
  sender: Object,
  eventName: 'PhysicsUpdateContact2D',
  callback: (eventType: StringHash | string, eventData: PhysicsUpdateContact2DEventData) => void,
): void
export declare function SubscribeToEvent(
  sender: Object,
  eventName: 'PlayerSessionDisconnected',
  callback: (eventType: StringHash | string, eventData: PlayerSessionDisconnectedEventData) => void,
): void
export declare function SubscribeToEvent(
  sender: Object,
  eventName: 'PlayerSessionJoined',
  callback: (eventType: StringHash | string, eventData: PlayerSessionJoinedEventData) => void,
): void
export declare function SubscribeToEvent(
  sender: Object,
  eventName: 'PlayerSessionLeft',
  callback: (eventType: StringHash | string, eventData: PlayerSessionLeftEventData) => void,
): void
export declare function SubscribeToEvent(
  sender: Object,
  eventName: 'PlayerSessionReconnected',
  callback: (eventType: StringHash | string, eventData: PlayerSessionReconnectedEventData) => void,
): void
export declare function SubscribeToEvent(
  sender: Object,
  eventName: 'Positioned',
  callback: (eventType: StringHash | string, eventData: PositionedEventData) => void,
): void
export declare function SubscribeToEvent(
  sender: Object,
  eventName: 'PostPreRenderUI',
  callback: (eventType: StringHash | string, eventData: PostPreRenderUIEventData) => void,
): void
export declare function SubscribeToEvent(
  sender: Object,
  eventName: 'PostRenderUI',
  callback: (eventType: StringHash | string, eventData: PostRenderUIEventData) => void,
): void
export declare function SubscribeToEvent(
  sender: Object,
  eventName: 'PostRenderUpdate',
  callback: (eventType: StringHash | string, eventData: PostRenderUpdateEventData) => void,
): void
export declare function SubscribeToEvent(
  sender: Object,
  eventName: 'PostUpdate',
  callback: (eventType: StringHash | string, eventData: PostUpdateEventData) => void,
): void
export declare function SubscribeToEvent(
  sender: Object,
  eventName: 'PreEndFrame',
  callback: (eventType: StringHash | string, eventData: PreEndFrameEventData) => void,
): void
export declare function SubscribeToEvent(
  sender: Object,
  eventName: 'PreRenderUI',
  callback: (eventType: StringHash | string, eventData: PreRenderUIEventData) => void,
): void
export declare function SubscribeToEvent(
  sender: Object,
  eventName: 'PreRenderUpdate',
  callback: (eventType: StringHash | string, eventData: PreRenderUpdateEventData) => void,
): void
export declare function SubscribeToEvent(
  sender: Object,
  eventName: 'Pressed',
  callback: (eventType: StringHash | string, eventData: PressedEventData) => void,
): void
export declare function SubscribeToEvent(
  sender: Object,
  eventName: 'ProgressBarChanged',
  callback: (eventType: StringHash | string, eventData: ProgressBarChangedEventData) => void,
): void
export declare function SubscribeToEvent(
  sender: Object,
  eventName: 'Released',
  callback: (eventType: StringHash | string, eventData: ReleasedEventData) => void,
): void
export declare function SubscribeToEvent(
  sender: Object,
  eventName: 'ReloadFailed',
  callback: (eventType: StringHash | string, eventData: ReloadFailedEventData) => void,
): void
export declare function SubscribeToEvent(
  sender: Object,
  eventName: 'ReloadFinished',
  callback: (eventType: StringHash | string, eventData: ReloadFinishedEventData) => void,
): void
export declare function SubscribeToEvent(
  sender: Object,
  eventName: 'ReloadStarted',
  callback: (eventType: StringHash | string, eventData: ReloadStartedEventData) => void,
): void
export declare function SubscribeToEvent(
  sender: Object,
  eventName: 'RemoteEventData',
  callback: (eventType: StringHash | string, eventData: RemoteEventDataEventData) => void,
): void
export declare function SubscribeToEvent(
  sender: Object,
  eventName: 'RenderPathEvent',
  callback: (eventType: StringHash | string, eventData: RenderPathEventEventData) => void,
): void
export declare function SubscribeToEvent(
  sender: Object,
  eventName: 'RenderQualityApply',
  callback: (eventType: StringHash | string, eventData: RenderQualityApplyEventData) => void,
): void
export declare function SubscribeToEvent(
  sender: Object,
  eventName: 'RenderSurfaceUpdate',
  callback: (eventType: StringHash | string, eventData: RenderSurfaceUpdateEventData) => void,
): void
export declare function SubscribeToEvent(
  sender: Object,
  eventName: 'RenderUpdate',
  callback: (eventType: StringHash | string, eventData: RenderUpdateEventData) => void,
): void
export declare function SubscribeToEvent(
  sender: Object,
  eventName: 'Resized',
  callback: (eventType: StringHash | string, eventData: ResizedEventData) => void,
): void
export declare function SubscribeToEvent(
  sender: Object,
  eventName: 'ResourceBackgroundLoaded',
  callback: (eventType: StringHash | string, eventData: ResourceBackgroundLoadedEventData) => void,
): void
export declare function SubscribeToEvent(
  sender: Object,
  eventName: 'ResourceNotFound',
  callback: (eventType: StringHash | string, eventData: ResourceNotFoundEventData) => void,
): void
export declare function SubscribeToEvent(
  sender: Object,
  eventName: 'RuntimeDebuggerSelectionChanged',
  callback: (
    eventType: StringHash | string,
    eventData: RuntimeDebuggerSelectionChangedEventData,
  ) => void,
): void
export declare function SubscribeToEvent(
  sender: Object,
  eventName: 'SDLRawInput',
  callback: (eventType: StringHash | string, eventData: SDLRawInputEventData) => void,
): void
export declare function SubscribeToEvent(
  sender: Object,
  eventName: 'SceneDrawableUpdateFinished',
  callback: (
    eventType: StringHash | string,
    eventData: SceneDrawableUpdateFinishedEventData,
  ) => void,
): void
export declare function SubscribeToEvent(
  sender: Object,
  eventName: 'SceneLoadFinished',
  callback: (eventType: StringHash | string, eventData: SceneLoadFinishedEventData) => void,
): void
export declare function SubscribeToEvent(
  sender: Object,
  eventName: 'ScenePostUpdate',
  callback: (eventType: StringHash | string, eventData: ScenePostUpdateEventData) => void,
): void
export declare function SubscribeToEvent(
  sender: Object,
  eventName: 'SceneSubsystemUpdate',
  callback: (eventType: StringHash | string, eventData: SceneSubsystemUpdateEventData) => void,
): void
export declare function SubscribeToEvent(
  sender: Object,
  eventName: 'SceneUpdate',
  callback: (eventType: StringHash | string, eventData: SceneUpdateEventData) => void,
): void
export declare function SubscribeToEvent(
  sender: Object,
  eventName: 'ScreenMode',
  callback: (eventType: StringHash | string, eventData: ScreenModeEventData) => void,
): void
export declare function SubscribeToEvent(
  sender: Object,
  eventName: 'ScrollBarChanged',
  callback: (eventType: StringHash | string, eventData: ScrollBarChangedEventData) => void,
): void
export declare function SubscribeToEvent(
  sender: Object,
  eventName: 'SelectionChanged',
  callback: (eventType: StringHash | string, eventData: SelectionChangedEventData) => void,
): void
export declare function SubscribeToEvent(
  sender: Object,
  eventName: 'ServerConnected',
  callback: (eventType: StringHash | string, eventData: ServerConnectedEventData) => void,
): void
export declare function SubscribeToEvent(
  sender: Object,
  eventName: 'ServerDisconnected',
  callback: (eventType: StringHash | string, eventData: ServerDisconnectedEventData) => void,
): void
export declare function SubscribeToEvent(
  sender: Object,
  eventName: 'ShaderCompile',
  callback: (eventType: StringHash | string, eventData: ShaderCompileEventData) => void,
): void
export declare function SubscribeToEvent(
  sender: Object,
  eventName: 'ShaderUncompress',
  callback: (eventType: StringHash | string, eventData: ShaderUncompressEventData) => void,
): void
export declare function SubscribeToEvent(
  sender: Object,
  eventName: 'SliderChanged',
  callback: (eventType: StringHash | string, eventData: SliderChangedEventData) => void,
): void
export declare function SubscribeToEvent(
  sender: Object,
  eventName: 'SliderPaged',
  callback: (eventType: StringHash | string, eventData: SliderPagedEventData) => void,
): void
export declare function SubscribeToEvent(
  sender: Object,
  eventName: 'SoundFinished',
  callback: (eventType: StringHash | string, eventData: SoundFinishedEventData) => void,
): void
export declare function SubscribeToEvent(
  sender: Object,
  eventName: 'TargetPositionChanged',
  callback: (eventType: StringHash | string, eventData: TargetPositionChangedEventData) => void,
): void
export declare function SubscribeToEvent(
  sender: Object,
  eventName: 'TargetRotationChanged',
  callback: (eventType: StringHash | string, eventData: TargetRotationChangedEventData) => void,
): void
export declare function SubscribeToEvent(
  sender: Object,
  eventName: 'TemporaryChanged',
  callback: (eventType: StringHash | string, eventData: TemporaryChangedEventData) => void,
): void
export declare function SubscribeToEvent(
  sender: Object,
  eventName: 'TerrainCreated',
  callback: (eventType: StringHash | string, eventData: TerrainCreatedEventData) => void,
): void
export declare function SubscribeToEvent(
  sender: Object,
  eventName: 'TextChanged',
  callback: (eventType: StringHash | string, eventData: TextChangedEventData) => void,
): void
export declare function SubscribeToEvent(
  sender: Object,
  eventName: 'TextEditing',
  callback: (eventType: StringHash | string, eventData: TextEditingEventData) => void,
): void
export declare function SubscribeToEvent(
  sender: Object,
  eventName: 'TextEntry',
  callback: (eventType: StringHash | string, eventData: TextEntryEventData) => void,
): void
export declare function SubscribeToEvent(
  sender: Object,
  eventName: 'TextFinished',
  callback: (eventType: StringHash | string, eventData: TextFinishedEventData) => void,
): void
export declare function SubscribeToEvent(
  sender: Object,
  eventName: 'TextInput',
  callback: (eventType: StringHash | string, eventData: TextInputEventData) => void,
): void
export declare function SubscribeToEvent(
  sender: Object,
  eventName: 'TextureFroamtWarn',
  callback: (eventType: StringHash | string, eventData: TextureFroamtWarnEventData) => void,
): void
export declare function SubscribeToEvent(
  sender: Object,
  eventName: 'Toggled',
  callback: (eventType: StringHash | string, eventData: ToggledEventData) => void,
): void
export declare function SubscribeToEvent(
  sender: Object,
  eventName: 'Touch',
  callback: (eventType: StringHash | string, eventData: TouchEventData) => void,
): void
export declare function SubscribeToEvent(
  sender: Object,
  eventName: 'TouchBegin',
  callback: (eventType: StringHash | string, eventData: TouchBeginEventData) => void,
): void
export declare function SubscribeToEvent(
  sender: Object,
  eventName: 'TouchEnd',
  callback: (eventType: StringHash | string, eventData: TouchEndEventData) => void,
): void
export declare function SubscribeToEvent(
  sender: Object,
  eventName: 'TouchMove',
  callback: (eventType: StringHash | string, eventData: TouchMoveEventData) => void,
): void
export declare function SubscribeToEvent(
  sender: Object,
  eventName: 'TransportConnectFailed',
  callback: (eventType: StringHash | string, eventData: TransportConnectFailedEventData) => void,
): void
export declare function SubscribeToEvent(
  sender: Object,
  eventName: 'TransportConnected',
  callback: (eventType: StringHash | string, eventData: TransportConnectedEventData) => void,
): void
export declare function SubscribeToEvent(
  sender: Object,
  eventName: 'TransportData',
  callback: (eventType: StringHash | string, eventData: TransportDataEventData) => void,
): void
export declare function SubscribeToEvent(
  sender: Object,
  eventName: 'TransportDisconnected',
  callback: (eventType: StringHash | string, eventData: TransportDisconnectedEventData) => void,
): void
export declare function SubscribeToEvent(
  sender: Object,
  eventName: 'UIDropFile',
  callback: (eventType: StringHash | string, eventData: UIDropFileEventData) => void,
): void
export declare function SubscribeToEvent(
  sender: Object,
  eventName: 'UIMouseClick',
  callback: (eventType: StringHash | string, eventData: UIMouseClickEventData) => void,
): void
export declare function SubscribeToEvent(
  sender: Object,
  eventName: 'UIMouseClickEnd',
  callback: (eventType: StringHash | string, eventData: UIMouseClickEndEventData) => void,
): void
export declare function SubscribeToEvent(
  sender: Object,
  eventName: 'UIMouseClickReplay',
  callback: (eventType: StringHash | string, eventData: UIMouseClickReplayEventData) => void,
): void
export declare function SubscribeToEvent(
  sender: Object,
  eventName: 'UIMouseClickReplayPlay',
  callback: (eventType: StringHash | string, eventData: UIMouseClickReplayPlayEventData) => void,
): void
export declare function SubscribeToEvent(
  sender: Object,
  eventName: 'UIMouseClicked',
  callback: (eventType: StringHash | string, eventData: UIMouseClickedEventData) => void,
): void
export declare function SubscribeToEvent(
  sender: Object,
  eventName: 'UIMouseDoubleClick',
  callback: (eventType: StringHash | string, eventData: UIMouseDoubleClickEventData) => void,
): void
export declare function SubscribeToEvent(
  sender: Object,
  eventName: 'UIMouseEnter',
  callback: (eventType: StringHash | string, eventData: UIMouseEnterEventData) => void,
): void
export declare function SubscribeToEvent(
  sender: Object,
  eventName: 'UIMouseLeave',
  callback: (eventType: StringHash | string, eventData: UIMouseLeaveEventData) => void,
): void
export declare function SubscribeToEvent(
  sender: Object,
  eventName: 'UIMouseRealClick',
  callback: (eventType: StringHash | string, eventData: UIMouseRealClickEventData) => void,
): void
export declare function SubscribeToEvent(
  sender: Object,
  eventName: 'UnhandledKey',
  callback: (eventType: StringHash | string, eventData: UnhandledKeyEventData) => void,
): void
export declare function SubscribeToEvent(
  sender: Object,
  eventName: 'UnknownResourceType',
  callback: (eventType: StringHash | string, eventData: UnknownResourceTypeEventData) => void,
): void
export declare function SubscribeToEvent(
  sender: Object,
  eventName: 'Update',
  callback: (eventType: StringHash | string, eventData: UpdateEventData) => void,
): void
export declare function SubscribeToEvent(
  sender: Object,
  eventName: 'UpdateSmoothing',
  callback: (eventType: StringHash | string, eventData: UpdateSmoothingEventData) => void,
): void
export declare function SubscribeToEvent(
  sender: Object,
  eventName: 'UserStat',
  callback: (eventType: StringHash | string, eventData: UserStatEventData) => void,
): void
export declare function SubscribeToEvent(
  sender: Object,
  eventName: 'ViewBakeShadowMap',
  callback: (eventType: StringHash | string, eventData: ViewBakeShadowMapEventData) => void,
): void
export declare function SubscribeToEvent(
  sender: Object,
  eventName: 'ViewBuffersReady',
  callback: (eventType: StringHash | string, eventData: ViewBuffersReadyEventData) => void,
): void
export declare function SubscribeToEvent(
  sender: Object,
  eventName: 'ViewChanged',
  callback: (eventType: StringHash | string, eventData: ViewChangedEventData) => void,
): void
export declare function SubscribeToEvent(
  sender: Object,
  eventName: 'ViewGlobalShaderParameters',
  callback: (
    eventType: StringHash | string,
    eventData: ViewGlobalShaderParametersEventData,
  ) => void,
): void
export declare function SubscribeToEvent(
  sender: Object,
  eventName: 'VisibleChanged',
  callback: (eventType: StringHash | string, eventData: VisibleChangedEventData) => void,
): void
export declare function SubscribeToEvent(
  sender: Object,
  eventName: 'VoxelAssemblyMemberDetached',
  callback: (
    eventType: StringHash | string,
    eventData: VoxelAssemblyMemberDetachedEventData,
  ) => void,
): void
export declare function SubscribeToEvent(
  sender: Object,
  eventName: 'VoxelAssemblyRootChanged',
  callback: (eventType: StringHash | string, eventData: VoxelAssemblyRootChangedEventData) => void,
): void
export declare function SubscribeToEvent(
  sender: Object,
  eventName: 'VoxelContact',
  callback: (eventType: StringHash | string, eventData: VoxelContactEventData) => void,
): void
export declare function SubscribeToEvent(
  sender: Object,
  eventName: 'VoxelContentReady',
  callback: (eventType: StringHash | string, eventData: VoxelContentReadyEventData) => void,
): void
export declare function SubscribeToEvent(
  sender: Object,
  eventName: 'VoxelDamaged',
  callback: (eventType: StringHash | string, eventData: VoxelDamagedEventData) => void,
): void
export declare function SubscribeToEvent(
  sender: Object,
  eventName: 'VoxelFragmentFrozen',
  callback: (eventType: StringHash | string, eventData: VoxelFragmentFrozenEventData) => void,
): void
export declare function SubscribeToEvent(
  sender: Object,
  eventName: 'VoxelInitialSyncFinished',
  callback: (eventType: StringHash | string, eventData: VoxelInitialSyncFinishedEventData) => void,
): void
export declare function SubscribeToEvent(
  sender: Object,
  eventName: 'VoxelSevered',
  callback: (eventType: StringHash | string, eventData: VoxelSeveredEventData) => void,
): void
export declare function SubscribeToEvent(
  sender: Object,
  eventName: 'VoxelSyncFailed',
  callback: (eventType: StringHash | string, eventData: VoxelSyncFailedEventData) => void,
): void
export declare function SubscribeToEvent(
  sender: Object,
  eventName: 'WindowClosed',
  callback: (eventType: StringHash | string, eventData: WindowClosedEventData) => void,
): void
export declare function SubscribeToEvent(
  sender: Object,
  eventName: 'WindowPos',
  callback: (eventType: StringHash | string, eventData: WindowPosEventData) => void,
): void
export declare function SubscribeToEvent(
  sender: Object,
  eventName: 'WorldPartitionReady',
  callback: (eventType: StringHash | string, eventData: WorldPartitionReadyEventData) => void,
): void
export declare function SubscribeToEvent(
  sender: unknown,
  eventName: unknown,
  functionOrFunctionName: unknown,
): void
export declare function UnsubscribeFromEvent(eventName: string): undefined
export declare function UnsubscribeFromEvent(sender: Object, eventName: string): undefined
export declare function UnsubscribeFromEvents(sender: Object): undefined
export declare function UnsubscribeFromAllEvents(): undefined
export declare function UnsubscribeFromAllEventsExcept(
  exceptionNames: ReadonlyArray<string>,
): undefined
export declare function HasSubscribedToEvent(eventName: string): boolean
export declare function HasSubscribedToEvent(sender: Object, eventName: string): boolean
export declare function SendEvent(eventName: string, eventData?: VariantMap): undefined
export declare function SetExecuteConsoleCommands(enable: boolean): undefined
export declare function GetExecuteConsoleCommands(): boolean
export declare function SetGlobalVar(key: string, value: Variant): undefined
export declare function GetGlobalVar(key: string): Variant
export declare function GetGlobalVars(): VariantMap
export declare function RegisterEventName(eventName: string): undefined
export interface LuaScriptInstance extends Omit<
  Component,
  | 'scriptFile'
  | 'scriptObjectType'
  | 'CreateObject'
  | 'CreateObject'
  | 'SetScriptFile'
  | 'SetScriptObjectType'
  | 'UnsubscribeFromEvent'
  | 'UnsubscribeFromEvent'
  | 'UnsubscribeFromEvents'
  | 'UnsubscribeFromAllEvents'
  | 'UnsubscribeFromAllEventsExcept'
  | 'HasSubscribedToEvent'
  | 'HasSubscribedToEvent'
  | 'GetScriptFile'
  | 'GetScriptObjectType'
> {
  scriptFile: LuaFile
  scriptObjectType: string
  CreateObject(scriptObjectType: string): boolean
  CreateObject(scriptFile: LuaFile, scriptObjectType: string): boolean
  SetScriptFile(scriptFile: LuaFile): undefined
  SetScriptObjectType(scriptObjectType: string): undefined
  UnsubscribeFromEvent(eventName: string): undefined
  UnsubscribeFromEvent(sender: Object, eventName: string): undefined
  UnsubscribeFromEvents(sender: Object): undefined
  UnsubscribeFromAllEvents(): undefined
  UnsubscribeFromAllEventsExcept(exceptionNames: ReadonlyArray<string>): undefined
  HasSubscribedToEvent(eventName: string): boolean
  HasSubscribedToEvent(sender: Object, eventName: string): boolean
  GetScriptFile(): LuaFile
  GetScriptObjectType(): string
}
export declare const LuaScriptInstance: {}
export interface LuaScriptObject {
  node: Node
  instance: LuaScriptInstance
  [key: string]: unknown | ((...args: never[]) => unknown)
  GetNode(): Node
  SubscribeToEvent(
    eventType: StringHash | string,
    callback: (eventType: StringHash, eventData: VariantMap) => void,
  ): void
  SubscribeToEvent(
    sender: Object,
    eventType: StringHash | string,
    callback: (eventType: StringHash, eventData: VariantMap) => void,
  ): void
  UnsubscribeFromEvent(eventType: StringHash | string): void
  UnsubscribeFromEvent(sender: Object, eventType: StringHash | string): void
  UnsubscribeFromEvents(sender: Object): void
  UnsubscribeFromAllEvents(): void
  UnsubscribeFromAllEventsExcept(exceptions: ReadonlyArray<string>): void
  HasSubscribedToEvent(eventType: StringHash | string): boolean
  HasSubscribedToEvent(sender: Object, eventType: StringHash | string): boolean
}
export declare const LuaScriptObject: {
  Start: (() => void) | undefined
  Stop: (() => void) | undefined
  DelayedStart: (() => void) | undefined
  Update: ((timeStep: number) => void) | undefined
  PostUpdate: ((timeStep: number) => void) | undefined
  FixedUpdate: ((timeStep: number) => void) | undefined
  FixedPostUpdate: ((timeStep: number) => void) | undefined
  Load: ((deserializer: Deserializer) => void) | undefined
  Save: ((serializer: Serializer) => void) | undefined
  ReadNetworkUpdate: ((deserializer: Deserializer) => void) | undefined
  WriteNetworkUpdate: ((serializer: Serializer) => void) | undefined
  ApplyAttributes: (() => void) | undefined
  TransformChanged: (() => void) | undefined
}
export declare function ScriptObject(): LuaScriptObject
export interface SurfaceShader extends Omit<Resource, never> {}
export declare const SurfaceShader: {}
export interface Material extends Omit<
  Resource,
  | 'vertexShaderDefines'
  | 'pixelShaderDefines'
  | 'cullMode'
  | 'shadowCullMode'
  | 'fillMode'
  | 'depthBias'
  | 'alphaToCoverage'
  | 'lineAntiAlias'
  | 'renderOrder'
  | 'occlusion'
  | 'specular'
  | 'scene'
  | 'SetNumTechniques'
  | 'SetTechnique'
  | 'SetSurfaceShader'
  | 'SetSurfaceShader'
  | 'SetVertexShaderDefines'
  | 'SetPixelShaderDefines'
  | 'SetShaderParameter'
  | 'GetShaderParameter'
  | 'SetShaderParameterAnimation'
  | 'SetShaderParameterAnimationWrapMode'
  | 'SetShaderParameterAnimationSpeed'
  | 'SetTexture'
  | 'SetSurfaceTexture'
  | 'SetUVTransform'
  | 'SetUVTransform'
  | 'SetUVTiling'
  | 'SetUVOffset'
  | 'SetUVSpeed'
  | 'SetTexRotation'
  | 'GetUVTiling'
  | 'GetUVOffset'
  | 'GetUVSpeed'
  | 'GetTexRotation'
  | 'SetCullMode'
  | 'SetShadowCullMode'
  | 'SetFillMode'
  | 'SetDepthBias'
  | 'SetAlphaToCoverage'
  | 'SetLineAntiAlias'
  | 'SetRenderOrder'
  | 'SetOcclusion'
  | 'SetScene'
  | 'RemoveShaderParameter'
  | 'ClearShaderParameters'
  | 'ClearUnusedShaderParameters'
  | 'SaveJSON'
  | 'SaveJSON'
  | 'LoadJSON'
  | 'ReleaseShaders'
  | 'Clone'
  | 'SortTechniques'
  | 'MarkForAuxView'
  | 'GetNumTechniques'
  | 'GetTechnique'
  | 'GetSurfaceShader'
  | 'GetPass'
  | 'GetTexture'
  | 'GetSurfaceTexture'
  | 'GetVertexShaderDefines'
  | 'GetPixelShaderDefines'
  | 'GetShaderParameterAnimation'
  | 'GetShaderParameterAnimationWrapMode'
  | 'GetShaderParameterAnimationSpeed'
  | 'GetCullMode'
  | 'GetShadowCullMode'
  | 'GetFillMode'
  | 'GetDepthBias'
  | 'GetAlphaToCoverage'
  | 'GetLineAntiAlias'
  | 'GetRenderOrder'
  | 'GetOcclusion'
  | 'GetSpecular'
  | 'GetScene'
> {
  vertexShaderDefines: string
  pixelShaderDefines: string
  cullMode: CullMode
  shadowCullMode: CullMode
  fillMode: FillMode
  depthBias: BiasParameters
  alphaToCoverage: boolean
  lineAntiAlias: boolean
  renderOrder: number
  occlusion: boolean
  specular: boolean
  scene: Scene
  SetNumTechniques(num: number): undefined
  SetTechnique(
    index: number,
    tech: Technique,
    qualityLevel?: MaterialQuality,
    lodDistance?: number,
  ): undefined
  SetSurfaceShader(shader: SurfaceShader): boolean
  SetSurfaceShader(resourceName: string): boolean
  SetVertexShaderDefines(defines: string): undefined
  SetPixelShaderDefines(defines: string): undefined
  SetShaderParameter(name: string, value: VariantInput): undefined
  GetShaderParameter(name: string): Variant
  SetShaderParameterAnimation(
    name: string,
    animation: ValueAnimation,
    wrapMode?: WrapMode,
    speed?: number,
  ): undefined
  SetShaderParameterAnimationWrapMode(name: string, wrapMode: WrapMode): undefined
  SetShaderParameterAnimationSpeed(name: string, speed: number): undefined
  SetTexture(unit: TextureUnit, texture: Texture): undefined
  SetSurfaceTexture(sourceName: string, texture: Texture): boolean
  SetUVTransform(offset: Vector2, rotation: number, repeat_2: Vector2): undefined
  SetUVTransform(offset: Vector2, rotation: number, repeat_2: number): undefined
  SetUVTiling(tiling: Vector2): undefined
  SetUVOffset(offset: Vector2): undefined
  SetUVSpeed(speed: Vector2): undefined
  SetTexRotation(rotate: number): undefined
  GetUVTiling(): Vector2
  GetUVOffset(): Vector2
  GetUVSpeed(): Vector2
  GetTexRotation(): number
  SetCullMode(mode: CullMode): undefined
  SetShadowCullMode(mode: CullMode): undefined
  SetFillMode(mode: FillMode): undefined
  SetDepthBias(parameters: BiasParameters): undefined
  SetAlphaToCoverage(enable: boolean): undefined
  SetLineAntiAlias(enable: boolean): undefined
  SetRenderOrder(renderOrder: number): undefined
  SetOcclusion(enable: boolean): undefined
  SetScene(scene: Scene): undefined
  RemoveShaderParameter(name: string): undefined
  ClearShaderParameters(): undefined
  ClearUnusedShaderParameters(): undefined
  SaveJSON(dest: JSONValue): boolean
  SaveJSON(fileName: string): boolean
  LoadJSON(source: JSONValue): boolean
  ReleaseShaders(): undefined
  Clone(cloneName?: string): Material
  SortTechniques(): undefined
  MarkForAuxView(frameNumber: number): undefined
  GetNumTechniques(): number
  GetTechnique(index: number): Technique
  GetSurfaceShader(): SurfaceShader
  GetPass(index: number, passName: string): Pass
  GetTexture(unit: TextureUnit): Texture
  GetSurfaceTexture(sourceName: string): Texture
  GetVertexShaderDefines(): string
  GetPixelShaderDefines(): string
  GetShaderParameterAnimation(name: string): ValueAnimation
  GetShaderParameterAnimationWrapMode(name: string): WrapMode
  GetShaderParameterAnimationSpeed(name: string): number
  GetCullMode(): CullMode
  GetShadowCullMode(): CullMode
  GetFillMode(): FillMode
  GetDepthBias(): BiasParameters
  GetAlphaToCoverage(): boolean
  GetLineAntiAlias(): boolean
  GetRenderOrder(): number
  GetOcclusion(): boolean
  GetSpecular(): boolean
  GetScene(): Scene
}
export declare const Material: { (): Material; 'new'(): Material }
export type Intersection = number
export declare const OUTSIDE: Intersection
export declare const INTERSECTS: Intersection
export declare const INSIDE: Intersection
export declare function Equals(lhs: number, rhs: number): boolean
export declare function IsNaN(value: number): boolean
export declare function Lerp(lhs: number, rhs: number, t: number): number
export declare function InverseLerp(lhs: number, rhs: number, x: number): number
export declare function Min(lhs: number, rhs: number): number
export declare function Max(lhs: number, rhs: number): number
export declare function Abs(value: number): number
export declare function Sign(value: number): number
export declare function Clamp(value: number, min: number, max: number): number
export declare function SmoothStep(lhs: number, rhs: number, t: number): number
export declare function Sin(angle: number): number
export declare function Cos(angle: number): number
export declare function Tan(angle: number): number
export declare function Asin(x: number): number
export declare function Acos(x: number): number
export declare function Atan(x: number): number
export declare function Atan2(y: number, x: number): number
export declare function Sqrt(x: number): number
export declare function Pow(x: number, y: number): number
export declare function Ln(x: number): number
export declare function Mod(x: number, y: number): number
export declare function Fract(x: number): number
export declare function Floor(x: number): number
export declare function Round(x: number): number
export declare function Ceil(x: number): number
export declare function FloorToInt(x: number): number
export declare function RoundToInt(x: number): number
export declare function CeilToInt(x: number): number
export declare function MinInt(lhs: number, rhs: number): number
export declare function MaxInt(lhs: number, rhs: number): number
export declare function AbsInt(value: number): number
export declare function ClampInt(value: number, min: number, max: number): number
export declare function IsPowerOfTwo(value: number): boolean
export declare function NextPowerOfTwo(value: number): number
export declare function CountSetBits(value: number): number
export declare function LogBaseTwo(value: number): number
export declare function SDBMHash(hash: number, c: number): number
export declare function Random(): number
export declare function Random(range: number): number
export declare function Random(min: number, max: number): number
export declare function RandomInt(range: number): number
export declare function RandomInt(min: number, max: number): number
export declare function RandomNormal(meanValue: number, variance: number): number
export declare const M_PI: number
export declare const M_HALF_PI: number
export declare const M_MIN_INT: number
export declare const M_MAX_INT: number
export declare const M_MIN_UNSIGNED: number
export declare const M_MAX_UNSIGNED: number
export declare const M_EPSILON: number
export declare const M_LARGE_EPSILON: number
export declare const M_MIN_NEARCLIP: number
export declare const M_MAX_FOV: number
export declare const M_LARGE_VALUE: number
export declare const M_INFINITY: number
export declare const M_DEGTORAD: number
export declare const M_DEGTORAD_2: number
export declare const M_RADTODEG: number
export interface Matrix2 {
  // @operator eq(Matrix2): boolean
  // @operator mul(Vector2): Vector2
  // @operator add(Matrix2): Matrix2
  // @operator sub(Matrix2): Matrix2
  // @operator mul(number): Matrix2
  // @operator mul(Matrix2): Matrix2
  m00: number
  m01: number
  m10: number
  m11: number
  ZERO: Matrix2
  IDENTITY: Matrix2
  SetScale(scale: Vector2): undefined
  SetScale(scale: number): undefined
  Scale(): Vector2
  Transpose(): Matrix2
  Scaled(scale: Vector2): Matrix2
  Equals(rhs: Matrix2): boolean
  Inverse(): Matrix2
  ToString(): string
}
export declare const Matrix2: {
  (matrix: Matrix2): Matrix2
  (
    v00: number,
    v01: number,
    v02: number,
    v10: number,
    v11: number,
    v12: number,
    v20: number,
    v21: number,
    v22: number,
  ): Matrix2
  (): Matrix2
  'new'(matrix: Matrix2): Matrix2
  'new'(matrix: Matrix2): Matrix2
  'new'(
    v00: number,
    v01: number,
    v02: number,
    v10: number,
    v11: number,
    v12: number,
    v20: number,
    v21: number,
    v22: number,
  ): Matrix2
  'new'(
    v00: number,
    v01: number,
    v02: number,
    v10: number,
    v11: number,
    v12: number,
    v20: number,
    v21: number,
    v22: number,
  ): Matrix2
  'new'(): Matrix2
}
export interface Matrix3 {
  // @operator eq(Matrix3): boolean
  // @operator mul(Vector3): Vector3
  // @operator add(Matrix3): Matrix3
  // @operator sub(Matrix3): Matrix3
  // @operator mul(number): Matrix3
  // @operator mul(Matrix3): Matrix3
  m00: number
  m01: number
  m02: number
  m10: number
  m11: number
  m12: number
  m20: number
  m21: number
  m22: number
  scale: Vector3
  transpose: Matrix3
  inverse: Matrix3
  ZERO: Matrix3
  IDENTITY: Matrix3
  SetScale(scale: Vector3): undefined
  SetScale(scale: number): undefined
  Scale(): Vector3
  Transpose(): Matrix3
  Scaled(scale: Vector3): Matrix3
  Equals(rhs: Matrix3): boolean
  Inverse(): Matrix3
  ToString(): string
}
export declare const Matrix3: {
  (matrix: Matrix3): Matrix3
  (
    v00: number,
    v01: number,
    v02: number,
    v10: number,
    v11: number,
    v12: number,
    v20: number,
    v21: number,
    v22: number,
  ): Matrix3
  (): Matrix3
  'new'(matrix: Matrix3): Matrix3
  'new'(matrix: Matrix3): Matrix3
  'new'(
    v00: number,
    v01: number,
    v02: number,
    v10: number,
    v11: number,
    v12: number,
    v20: number,
    v21: number,
    v22: number,
  ): Matrix3
  'new'(
    v00: number,
    v01: number,
    v02: number,
    v10: number,
    v11: number,
    v12: number,
    v20: number,
    v21: number,
    v22: number,
  ): Matrix3
  'new'(): Matrix3
}
export interface Matrix3x4 {
  // @operator eq(Matrix3x4): boolean
  // @operator mul(Vector3): Vector3
  // @operator mul(Vector4): Vector3
  // @operator add(number): Matrix3x4
  // @operator add(Matrix3x4): Matrix3x4
  // @operator sub(Matrix3x4): Matrix3x4
  // @operator mul(number): Matrix3x4
  // @operator mul(Matrix3x4): Matrix3x4
  // @operator div(number): Matrix3x4
  // @operator mul(Matrix4): Matrix4
  m00: number
  m01: number
  m02: number
  m03: number
  m10: number
  m11: number
  m12: number
  m13: number
  m20: number
  m21: number
  m22: number
  m23: number
  rotationMatrix: Matrix3
  translation: Vector3
  rotation: Quaternion
  scale: Vector3
  ZERO: Matrix3x4
  IDENTITY: Matrix3x4
  SetTranslation(translation: Vector3): undefined
  SetRotation(rotation: Matrix3): undefined
  SetScale(scale: Vector3): undefined
  SetScale(scale: number): undefined
  ToMatrix3(): Matrix3
  ToMatrix4(): Matrix4
  RotationMatrix(): Matrix3
  Translation(): Vector3
  Rotation(): Quaternion
  Scale(): Vector3
  Equals(rhs: Matrix3x4): boolean
  Decompose(translation: Vector3, rotation: Quaternion, scale: Vector3): undefined
  Inverse(): Matrix3x4
  ToString(): string
}
export declare const Matrix3x4: {
  (matrix: Matrix3x4): Matrix3x4
  (matrix: Matrix3): Matrix3x4
  (matrix: Matrix4): Matrix3x4
  (
    v00: number,
    v01: number,
    v02: number,
    v03: number,
    v10: number,
    v11: number,
    v12: number,
    v13: number,
    v20: number,
    v21: number,
    v22: number,
    v23: number,
  ): Matrix3x4
  (translation: Vector3, rotation: Quaternion, scale: number): Matrix3x4
  (translation: Vector3, rotation: Quaternion, scale: Vector3): Matrix3x4
  (): Matrix3x4
  'new'(matrix: Matrix3x4): Matrix3x4
  'new'(matrix: Matrix3x4): Matrix3x4
  'new'(matrix: Matrix3): Matrix3x4
  'new'(matrix: Matrix3): Matrix3x4
  'new'(matrix: Matrix4): Matrix3x4
  'new'(matrix: Matrix4): Matrix3x4
  'new'(
    v00: number,
    v01: number,
    v02: number,
    v03: number,
    v10: number,
    v11: number,
    v12: number,
    v13: number,
    v20: number,
    v21: number,
    v22: number,
    v23: number,
  ): Matrix3x4
  'new'(
    v00: number,
    v01: number,
    v02: number,
    v03: number,
    v10: number,
    v11: number,
    v12: number,
    v13: number,
    v20: number,
    v21: number,
    v22: number,
    v23: number,
  ): Matrix3x4
  'new'(translation: Vector3, rotation: Quaternion, scale: number): Matrix3x4
  'new'(translation: Vector3, rotation: Quaternion, scale: number): Matrix3x4
  'new'(translation: Vector3, rotation: Quaternion, scale: Vector3): Matrix3x4
  'new'(translation: Vector3, rotation: Quaternion, scale: Vector3): Matrix3x4
  'new'(): Matrix3x4
}
export interface Matrix4 {
  // @operator eq(Matrix4): boolean
  // @operator mul(Vector3): Vector3
  // @operator mul(Vector4): Vector4
  // @operator add(Matrix4): Matrix4
  // @operator sub(Matrix4): Matrix4
  // @operator mul(number): Matrix4
  // @operator mul(Matrix4): Matrix4
  // @operator mul(Matrix3x4): Matrix4
  m00: number
  m01: number
  m02: number
  m03: number
  m10: number
  m11: number
  m12: number
  m13: number
  m20: number
  m21: number
  m22: number
  m23: number
  m30: number
  m31: number
  m32: number
  m33: number
  rotationMatrix: Matrix3
  translation: Vector3
  rotation: Quaternion
  scale: Vector3
  transpose: Matrix4
  inverse: Matrix4
  ZERO: Matrix4
  IDENTITY: Matrix4
  SetTranslation(translation: Vector3): undefined
  SetRotation(rotation: Matrix3): undefined
  SetScale(scale: Vector3): undefined
  SetScale(scale: number): undefined
  ToMatrix3(): Matrix3
  RotationMatrix(): Matrix3
  Translation(): Vector3
  Rotation(): Quaternion
  Scale(): Vector3
  Transpose(): Matrix4
  Equals(rhs: Matrix4): boolean
  Decompose(translation: Vector3, rotation: Quaternion, scale: Vector3): undefined
  Inverse(): Matrix4
  ToString(): string
}
export declare const Matrix4: {
  (matrix: Matrix4): Matrix4
  (matrix: Matrix3): Matrix4
  (
    v00: number,
    v01: number,
    v02: number,
    v03: number,
    v10: number,
    v11: number,
    v12: number,
    v13: number,
    v20: number,
    v21: number,
    v22: number,
    v23: number,
    v30: number,
    v31: number,
    v32: number,
    v33: number,
  ): Matrix4
  (): Matrix4
  'new'(matrix: Matrix4): Matrix4
  'new'(matrix: Matrix4): Matrix4
  'new'(matrix: Matrix3): Matrix4
  'new'(matrix: Matrix3): Matrix4
  'new'(
    v00: number,
    v01: number,
    v02: number,
    v03: number,
    v10: number,
    v11: number,
    v12: number,
    v13: number,
    v20: number,
    v21: number,
    v22: number,
    v23: number,
    v30: number,
    v31: number,
    v32: number,
    v33: number,
  ): Matrix4
  'new'(
    v00: number,
    v01: number,
    v02: number,
    v03: number,
    v10: number,
    v11: number,
    v12: number,
    v13: number,
    v20: number,
    v21: number,
    v22: number,
    v23: number,
    v30: number,
    v31: number,
    v32: number,
    v33: number,
  ): Matrix4
  'new'(): Matrix4
}
export interface Menu extends Omit<
  Button,
  | 'popup'
  | 'popupOffset'
  | 'showPopup'
  | 'acceleratorKey'
  | 'acceleratorQualifiers'
  | 'SetPopup'
  | 'SetPopupOffset'
  | 'SetPopupOffset'
  | 'ShowPopup'
  | 'SetAccelerator'
  | 'GetPopup'
  | 'GetPopupOffset'
  | 'GetShowPopup'
  | 'GetAcceleratorKey'
  | 'GetAcceleratorQualifiers'
> {
  popup: UIElement
  popupOffset: IntVector2
  showPopup: boolean
  acceleratorKey: number
  acceleratorQualifiers: number
  SetPopup(element: UIElement): undefined
  SetPopupOffset(offset: IntVector2): undefined
  SetPopupOffset(x: number, y: number): undefined
  ShowPopup(enable: boolean): undefined
  SetAccelerator(key: number, qualifiers: number): undefined
  GetPopup(): UIElement
  GetPopupOffset(): IntVector2
  GetShowPopup(): boolean
  GetAcceleratorKey(): number
  GetAcceleratorQualifiers(): number
}
export declare const Menu: { (): Menu; 'new'(): Menu }
export interface MessageBox extends Omit<
  Object,
  | 'title'
  | 'message'
  | 'window'
  | 'SetTitle'
  | 'SetMessage'
  | 'GetTitle'
  | 'GetMessage'
  | 'GetWindow'
> {
  title: string
  message: string
  window: UIElement
  SetTitle(text: string): undefined
  SetMessage(text: string): undefined
  GetTitle(): string
  GetMessage(): string
  GetWindow(): UIElement
}
export declare const MessageBox: {
  (
    messageString?: string,
    titleString?: string,
    layoutFile?: XMLFile,
    styleFile?: XMLFile,
  ): MessageBox
  (): MessageBox
  'new'(
    messageString?: string,
    titleString?: string,
    layoutFile?: XMLFile,
    styleFile?: XMLFile,
  ): MessageBox
  'new'(
    messageString?: string,
    titleString?: string,
    layoutFile?: XMLFile,
    styleFile?: XMLFile,
  ): MessageBox
  'new'(): MessageBox
}
export interface ModelMorph {
  name: string
  nameHash: StringHash | string
}
export declare const ModelMorph: {}
export interface Model extends Omit<
  ResourceWithMetadata,
  | 'boundingBox'
  | 'skeleton'
  | 'numGeometries'
  | 'numMorphs'
  | 'Clone'
  | 'SetBoundingBox'
  | 'SetVertexBuffers'
  | 'SetIndexBuffers'
  | 'SetNumGeometries'
  | 'SetNumGeometryLodLevels'
  | 'SetGeometry'
  | 'SetGeometryCenter'
  | 'GetBoundingBox'
  | 'GetSkeleton'
  | 'GetNumGeometries'
  | 'GetNumGeometryLodLevels'
  | 'GetGeometry'
  | 'GetGeometryCenter'
  | 'GetNumMorphs'
  | 'GetMorph'
  | 'GetMorph'
  | 'GetMorph'
  | 'GetMorphRangeStart'
  | 'GetMorphRangeCount'
  | 'SetVertexBuffers'
  | 'SetVertexBuffers'
> {
  boundingBox: BoundingBox
  skeleton: Skeleton
  numGeometries: number
  numMorphs: number
  Clone(cloneName?: string): Model
  SetBoundingBox(box: BoundingBox): undefined
  SetVertexBuffers(
    buffers: ReadonlyArray<VertexBuffer>,
    morphRangeStarts: ReadonlyArray<number>,
    morphRangeCounts: ReadonlyArray<number>,
  ): boolean
  SetIndexBuffers(buffers: ReadonlyArray<IndexBuffer>): boolean
  SetNumGeometries(num: number): undefined
  SetNumGeometryLodLevels(index: number, num: number): boolean
  SetGeometry(index: number, lodLevel: number, geometry: Geometry): boolean
  SetGeometryCenter(index: number, center: Vector3): boolean
  GetBoundingBox(): BoundingBox
  GetSkeleton(): Skeleton
  GetNumGeometries(): number
  GetNumGeometryLodLevels(index: number): number
  GetGeometry(index: number, lodLevel: number): Geometry
  GetGeometryCenter(index: number): Vector3
  GetNumMorphs(): number
  GetMorph(name: string): ModelMorph
  GetMorph(nameHash: StringHash | string): ModelMorph
  GetMorph(index: number): ModelMorph
  GetMorphRangeStart(bufferIndex: number): number
  GetMorphRangeCount(bufferIndex: number): number
  SetVertexBuffers(
    buffers: ReadonlyArray<VertexBuffer>,
    morphRangeStarts: ReadonlyArray<number>,
    morphRangeCounts: ReadonlyArray<number>,
  ): boolean
  SetVertexBuffers(
    buffers: ReadonlyArray<VertexBuffer>,
    morphRangeStarts: ReadonlyArray<number>,
    morphRangeCounts: ReadonlyArray<number>,
  ): boolean
}
export declare const Model: { (): Model; 'new'(): Model }
export interface NamedPipe extends Omit<
  Object,
  | 'name'
  | 'eof'
  | 'open'
  | 'Open'
  | 'Close'
  | 'IsOpen'
  | 'Read'
  | 'GetName'
  | 'IsEof'
  | 'ReadInt'
  | 'ReadShort'
  | 'ReadByte'
  | 'ReadUInt'
  | 'ReadUShort'
  | 'ReadUByte'
  | 'ReadBool'
  | 'ReadFloat'
  | 'ReadDouble'
  | 'ReadIntRect'
  | 'ReadIntVector2'
  | 'ReadIntVector3'
  | 'ReadRect'
  | 'ReadVector2'
  | 'ReadVector3'
  | 'ReadPackedVector3'
  | 'ReadVector4'
  | 'ReadQuaternion'
  | 'ReadPackedQuaternion'
  | 'ReadMatrix3'
  | 'ReadMatrix3x4'
  | 'ReadMatrix4'
  | 'ReadColor'
  | 'ReadBoundingBox'
  | 'ReadString'
  | 'ReadFileID'
  | 'ReadStringHash'
  | 'ReadBuffer'
  | 'ReadResourceRef'
  | 'ReadResourceRefList'
  | 'ReadVariant'
  | 'ReadVariant'
  | 'ReadVariantVector'
  | 'ReadVariantMap'
  | 'ReadVLE'
  | 'ReadNetID'
  | 'ReadLine'
  | 'Write'
  | 'WriteInt'
  | 'WriteShort'
  | 'WriteByte'
  | 'WriteUInt'
  | 'WriteUShort'
  | 'WriteUByte'
  | 'WriteBool'
  | 'WriteFloat'
  | 'WriteDouble'
  | 'WriteIntRect'
  | 'WriteIntVector2'
  | 'WriteIntVector3'
  | 'WriteRect'
  | 'WriteVector2'
  | 'WriteVector3'
  | 'WritePackedVector3'
  | 'WriteVector4'
  | 'WriteQuaternion'
  | 'WritePackedQuaternion'
  | 'WriteMatrix3'
  | 'WriteMatrix3x4'
  | 'WriteMatrix4'
  | 'WriteColor'
  | 'WriteBoundingBox'
  | 'WriteString'
  | 'WriteFileID'
  | 'WriteStringHash'
  | 'WriteBuffer'
  | 'WriteResourceRef'
  | 'WriteResourceRefList'
  | 'WriteVariant'
  | 'WriteVariantData'
  | 'WriteVariantVector'
  | 'WriteVariantMap'
  | 'WriteVLE'
  | 'WriteNetID'
  | 'WriteLine'
> {
  name: string
  eof: boolean
  open: boolean
  Open(pipeName: string, isServer: boolean): boolean
  Close(): undefined
  IsOpen(): boolean
  Read(size: number): VectorBuffer
  GetName(): string
  IsEof(): boolean
  ReadInt(): number
  ReadShort(): number
  ReadByte(): number
  ReadUInt(): number
  ReadUShort(): number
  ReadUByte(): number
  ReadBool(): boolean
  ReadFloat(): number
  ReadDouble(): number
  ReadIntRect(): IntRect
  ReadIntVector2(): IntVector2
  ReadIntVector3(): IntVector3
  ReadRect(): Rect
  ReadVector2(): Vector2
  ReadVector3(): Vector3
  ReadPackedVector3(maxAbsCoord: number): Vector3
  ReadVector4(): Vector4
  ReadQuaternion(): Quaternion
  ReadPackedQuaternion(): Quaternion
  ReadMatrix3(): Matrix3
  ReadMatrix3x4(): Matrix3x4
  ReadMatrix4(): Matrix4
  ReadColor(): Color
  ReadBoundingBox(): BoundingBox
  ReadString(): string
  ReadFileID(): string
  ReadStringHash(): StringHash | string
  ReadBuffer(): VectorBuffer
  ReadResourceRef(): ResourceRef
  ReadResourceRefList(): ResourceRefList
  ReadVariant(): Variant
  ReadVariant(type: VariantType): Variant
  ReadVariantVector(): VariantVector
  ReadVariantMap(): VariantMap
  ReadVLE(): number
  ReadNetID(): number
  ReadLine(): string
  Write(buffer: VectorBuffer): number
  WriteInt(value: number): boolean
  WriteShort(value: number): boolean
  WriteByte(value: number): boolean
  WriteUInt(value: number): boolean
  WriteUShort(value: number): boolean
  WriteUByte(value: number): boolean
  WriteBool(value: boolean): boolean
  WriteFloat(value: number): boolean
  WriteDouble(value: number): boolean
  WriteIntRect(value: IntRect): boolean
  WriteIntVector2(value: IntVector2): boolean
  WriteIntVector3(value: IntVector3): boolean
  WriteRect(value: Rect): boolean
  WriteVector2(value: Vector2): boolean
  WriteVector3(value: Vector3): boolean
  WritePackedVector3(value: Vector3, maxAbsCoord: number): boolean
  WriteVector4(value: Vector4): boolean
  WriteQuaternion(value: Quaternion): boolean
  WritePackedQuaternion(value: Quaternion): boolean
  WriteMatrix3(value: Matrix3): boolean
  WriteMatrix3x4(value: Matrix3x4): boolean
  WriteMatrix4(value: Matrix4): boolean
  WriteColor(value: Color): boolean
  WriteBoundingBox(value: BoundingBox): boolean
  WriteString(value: string): boolean
  WriteFileID(value: string): boolean
  WriteStringHash(value: StringHash | string): boolean
  WriteBuffer(buffer: VectorBuffer): boolean
  WriteResourceRef(value: ResourceRef): boolean
  WriteResourceRefList(value: ResourceRefList): boolean
  WriteVariant(value: VariantInput): boolean
  WriteVariantData(value: VariantInput): boolean
  WriteVariantVector(value: VariantVector): boolean
  WriteVariantMap(value: VariantMap): boolean
  WriteVLE(value: number): boolean
  WriteNetID(value: number): boolean
  WriteLine(value: string): boolean
}
export declare const NamedPipe: {
  (pipeName: string, isServer: boolean): NamedPipe
  (): NamedPipe
  'new'(pipeName: string, isServer: boolean): NamedPipe
  'new'(pipeName: string, isServer: boolean): NamedPipe
  'new'(): NamedPipe
}
export type NVGsizeMethod = number
export declare const NVG_SIZE_PIXEL: NVGsizeMethod
export declare const NVG_SIZE_CHAR: NVGsizeMethod
export type NVGtextScaleMode = number
export declare const NVG_TEXT_SCALE_FULL: NVGtextScaleMode
export declare const NVG_TEXT_SCALE_DPR_ONLY: NVGtextScaleMode
export declare function nvgCreate(edgeAntiAlias: number): NVGContextWrapper
export declare function nvgDelete(ctx: NVGContextWrapper): undefined
export declare function nvgSetBloomEnabled(wrapper: NVGContextWrapper, enable: boolean): undefined
export declare function nvgSetColorSpace(
  wrapper: NVGContextWrapper,
  colorSpace: NVGColorSpace,
): undefined
export declare function nvgSetRenderTarget(
  ctx: NVGContextWrapper,
  renderTarget: Texture2D,
): undefined
export declare function nvgSetRenderOrder(ctx: NVGContextWrapper, renderOrder: number): undefined
export declare function nvgBeginFrame(
  ctx: NVGContextWrapper,
  windowWidth: number,
  windowHeight: number,
  devicePixelRatio?: number,
): undefined
export declare function nvgCancelFrame(ctx: NVGContextWrapper): undefined
export declare function nvgEndFrame(ctx: NVGContextWrapper): undefined
export declare function nvgGlobalCompositeOperation(ctx: NVGContextWrapper, op: number): undefined
export declare function nvgGlobalCompositeBlendFunc(
  ctx: NVGContextWrapper,
  sfactor: number,
  dfactor: number,
): undefined
export declare function nvgGlobalCompositeBlendFuncSeparate(
  ctx: NVGContextWrapper,
  srcRGB: number,
  dstRGB: number,
  srcAlpha: number,
  dstAlpha: number,
): undefined
export declare function nvgSave(ctx: NVGContextWrapper): undefined
export declare function nvgRestore(ctx: NVGContextWrapper): undefined
export declare function nvgReset(ctx: NVGContextWrapper): undefined
export declare function nvgShapeAntiAlias(ctx: NVGContextWrapper, enabled: number): undefined
export declare function nvgFillThinDedup(ctx: NVGContextWrapper, enabled: number): undefined
export declare function nvgStrokeColor(ctx: NVGContextWrapper, color: NVGcolor): undefined
export declare function nvgStrokePaint(ctx: NVGContextWrapper, paint: NVGpaint): undefined
export declare function nvgFillColor(ctx: NVGContextWrapper, color: NVGcolor): undefined
export declare function nvgFillPaint(ctx: NVGContextWrapper, paint: NVGpaint): undefined
export declare function nvgMiterLimit(ctx: NVGContextWrapper, limit: number): undefined
export declare function nvgStrokeWidth(ctx: NVGContextWrapper, size: number): undefined
export declare function nvgLineCap(ctx: NVGContextWrapper, cap: number): undefined
export declare function nvgLineJoin(ctx: NVGContextWrapper, join: number): undefined
export declare function nvgGlobalAlpha(ctx: NVGContextWrapper, alpha: number): undefined
export declare function nvgResetTransform(ctx: NVGContextWrapper): undefined
export declare function nvgTransform(
  ctx: NVGContextWrapper,
  a: number,
  b: number,
  c: number,
  d: number,
  e: number,
  f: number,
): undefined
export declare function nvgTranslate(ctx: NVGContextWrapper, x: number, y: number): undefined
export declare function nvgRotate(ctx: NVGContextWrapper, angle: number): undefined
export declare function nvgSkewX(ctx: NVGContextWrapper, angle: number): undefined
export declare function nvgSkewY(ctx: NVGContextWrapper, angle: number): undefined
export declare function nvgScale(ctx: NVGContextWrapper, x: number, y: number): undefined
export declare function nvgCurrentTransform(
  ctx: NVGContextWrapper,
  xform: Record<string | number, unknown>,
): undefined
export declare function nvgTransformIdentity(dst: Record<string | number, unknown>): undefined
export declare function nvgTransformTranslate(
  dst: Record<string | number, unknown>,
  tx: number,
  ty: number,
): undefined
export declare function nvgTransformScale(
  dst: Record<string | number, unknown>,
  sx: number,
  sy: number,
): undefined
export declare function nvgTransformRotate(
  dst: Record<string | number, unknown>,
  a: number,
): undefined
export declare function nvgTransformSkewX(
  dst: Record<string | number, unknown>,
  a: number,
): undefined
export declare function nvgTransformSkewY(
  dst: Record<string | number, unknown>,
  a: number,
): undefined
export declare function nvgDegToRad(deg: number): number
export declare function nvgRadToDeg(rad: number): number
export declare function nvgCreateImage(
  ctx: NVGContextWrapper,
  path: string,
  imageFlags?: number,
): number
export declare function nvgImageSize(ctx: NVGContextWrapper, image: number): [number, number]
export declare function nvgDeleteImage(ctx: NVGContextWrapper, image: number): undefined
export declare function nvgCreateVideo(ctx: NVGContextWrapper, texture: Texture2D): number
export declare function nvgDeleteVideo(ctx: NVGContextWrapper, image: number): undefined
export declare function nvgLinearGradient(
  ctx: NVGContextWrapper,
  sx: number,
  sy: number,
  ex: number,
  ey: number,
  icol: NVGcolor,
  ocol: NVGcolor,
): NVGpaint
export declare function nvgBoxGradient(
  ctx: NVGContextWrapper,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number,
  f: number,
  icol: NVGcolor,
  ocol: NVGcolor,
): NVGpaint
export declare function nvgBoxGradientGaussian(
  ctx: NVGContextWrapper,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number,
  f: number,
  icol: NVGcolor,
  ocol: NVGcolor,
): NVGpaint
export declare function nvgRadialGradient(
  ctx: NVGContextWrapper,
  cx: number,
  cy: number,
  inr: number,
  outr: number,
  icol: NVGcolor,
  ocol: NVGcolor,
): NVGpaint
export declare function nvgImagePattern(
  ctx: NVGContextWrapper,
  ox: number,
  oy: number,
  ex: number,
  ey: number,
  angle: number,
  image: number,
  alpha: number,
): NVGpaint
export declare function nvgImagePatternTinted(
  ctx: NVGContextWrapper,
  ox: number,
  oy: number,
  ex: number,
  ey: number,
  angle: number,
  image: number,
  color: NVGcolor,
): NVGpaint
export declare function nvgScissor(
  ctx: NVGContextWrapper,
  x: number,
  y: number,
  w: number,
  h: number,
): undefined
export declare function nvgIntersectScissor(
  ctx: NVGContextWrapper,
  x: number,
  y: number,
  w: number,
  h: number,
): undefined
export declare function nvgResetScissor(ctx: NVGContextWrapper): undefined
export declare function nvgBeginPath(ctx: NVGContextWrapper): undefined
export declare function nvgMoveTo(ctx: NVGContextWrapper, x: number, y: number): undefined
export declare function nvgLineTo(ctx: NVGContextWrapper, x: number, y: number): undefined
export declare function nvgBezierTo(
  ctx: NVGContextWrapper,
  c1x: number,
  c1y: number,
  c2x: number,
  c2y: number,
  x: number,
  y: number,
): undefined
export declare function nvgQuadTo(
  ctx: NVGContextWrapper,
  cx: number,
  cy: number,
  x: number,
  y: number,
): undefined
export declare function nvgArcTo(
  ctx: NVGContextWrapper,
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  radius: number,
): undefined
export declare function nvgClosePath(ctx: NVGContextWrapper): undefined
export declare function nvgPathWinding(ctx: NVGContextWrapper, dir: number): undefined
export declare function nvgArc(
  ctx: NVGContextWrapper,
  cx: number,
  cy: number,
  r: number,
  a0: number,
  a1: number,
  dir: number,
): undefined
export declare function nvgEllipseArc(
  ctx: NVGContextWrapper,
  cx: number,
  cy: number,
  rx: number,
  ry: number,
  rotation: number,
  a0: number,
  a1: number,
  dir: number,
): undefined
export declare function nvgRect(
  ctx: NVGContextWrapper,
  x: number,
  y: number,
  w: number,
  h: number,
): undefined
export declare function nvgRoundedRect(
  ctx: NVGContextWrapper,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number,
): undefined
export declare function nvgRoundedRectVarying(
  ctx: NVGContextWrapper,
  x: number,
  y: number,
  w: number,
  h: number,
  radTopLeft: number,
  radTopRight: number,
  radBottomRight: number,
  radBottomLeft: number,
): undefined
export declare function nvgEllipse(
  ctx: NVGContextWrapper,
  cx: number,
  cy: number,
  rx: number,
  ry: number,
): undefined
export declare function nvgCircle(
  ctx: NVGContextWrapper,
  cx: number,
  cy: number,
  r: number,
): undefined
export declare function nvgFill(ctx: NVGContextWrapper): undefined
export declare function nvgStroke(ctx: NVGContextWrapper): undefined
export declare function nvgCreateFont(
  ctx: NVGContextWrapper,
  name: string,
  filename: string,
): number
export declare function nvgDeleteFont(ctx: NVGContextWrapper, font: number): number
export declare function nvgFindFont(ctx: NVGContextWrapper, name: string): number
export declare function nvgAddFallbackFontId(
  ctx: NVGContextWrapper,
  baseFont: number,
  fallbackFont: number,
): number
export declare function nvgAddFallbackFont(
  ctx: NVGContextWrapper,
  baseFont: string,
  fallbackFont: string,
): number
export declare function nvgFontSize(ctx: NVGContextWrapper, size: number): undefined
export declare function nvgGetFontSize(ctx: NVGContextWrapper): number
export declare function nvgFontBlur(ctx: NVGContextWrapper, blur: number): undefined
export declare function nvgTextLetterSpacing(ctx: NVGContextWrapper, spacing: number): undefined
export declare function nvgTextLineHeight(ctx: NVGContextWrapper, lineHeight: number): undefined
export declare function nvgTextAlign(ctx: NVGContextWrapper, align: number): undefined
export declare function nvgFontFaceId(ctx: NVGContextWrapper, font: number): undefined
export declare function nvgFontFace(ctx: NVGContextWrapper, font: string): undefined
export declare function nvgForceAutoHint(ctx: NVGContextWrapper, enabled: number): undefined
export declare function nvgGetForceAutoHint(ctx: NVGContextWrapper): number
export declare function nvgFontSizeMethod(ctx: NVGContextWrapper, method: number): undefined
export declare function nvgGetFontSizeMethod(ctx: NVGContextWrapper): number
export declare function nvgTextScaleMode(ctx: NVGContextWrapper, mode: number): undefined
export declare function nvgText(
  ctx: NVGContextWrapper,
  x: number,
  y: number,
  string: string,
  end_?: string,
): number
export declare function nvgTextBox(
  ctx: NVGContextWrapper,
  x: number,
  y: number,
  breakRowWidth: number,
  string: string,
  end_?: string,
): undefined
export declare function nvgTextBounds(
  ctx: NVGContextWrapper,
  x: number,
  y: number,
  string: string,
  endStr?: undefined,
  bounds?: ReadonlyArray<number>,
): [number, ReadonlyArray<number> | undefined]
export declare function nvgTextBounds(
  ctx: NVGContextWrapper,
  x: number,
  y: number,
  string: string,
  bounds?: ReadonlyArray<number>,
): [number, ReadonlyArray<number> | undefined]
export declare function nvgTextBoxBounds(
  ctx: NVGContextWrapper,
  x: number,
  y: number,
  breakRowWidth: number,
  string: string,
  endStr: undefined,
  bounds: ReadonlyArray<number>,
): ReadonlyArray<number>
export declare function nvgTextBoxBounds(
  ctx: NVGContextWrapper,
  x: number,
  y: number,
  breakRowWidth: number,
  string: string,
  bounds?: ReadonlyArray<number>,
): ReadonlyArray<number>
export declare function nvgTextMetrics(ctx: NVGContextWrapper): [number, number, number]
export interface NVGContextWrapper extends Omit<Object, never> {}
export declare const NVGContextWrapper: {}
export type NVGcontext = NVGContextWrapper
export declare function GetNanoVGContext(): NVGContextWrapper
export type NVGwinding = number
export declare const NVG_CCW: NVGwinding
export declare const NVG_CW: NVGwinding
export type NVGsolidity = number
export declare const NVG_SOLID: NVGsolidity
export declare const NVG_HOLE: NVGsolidity
export type NVGlineCap = number
export declare const NVG_BUTT: NVGlineCap
export declare const NVG_ROUND: NVGlineCap
export declare const NVG_SQUARE: NVGlineCap
export declare const NVG_BEVEL: NVGlineCap
export declare const NVG_MITER: NVGlineCap
export type NVGalign = number
export declare const NVG_ALIGN_LEFT: NVGalign
export declare const NVG_ALIGN_CENTER: NVGalign
export declare const NVG_ALIGN_RIGHT: NVGalign
export declare const NVG_ALIGN_CENTER_VISUAL: NVGalign
export declare const NVG_ALIGN_TOP: NVGalign
export declare const NVG_ALIGN_MIDDLE: NVGalign
export declare const NVG_ALIGN_BOTTOM: NVGalign
export declare const NVG_ALIGN_BASELINE: NVGalign
export type NVGblendFactor = number
export declare const NVG_ZERO: NVGblendFactor
export declare const NVG_ONE: NVGblendFactor
export declare const NVG_SRC_COLOR: NVGblendFactor
export declare const NVG_ONE_MINUS_SRC_COLOR: NVGblendFactor
export declare const NVG_DST_COLOR: NVGblendFactor
export declare const NVG_ONE_MINUS_DST_COLOR: NVGblendFactor
export declare const NVG_SRC_ALPHA: NVGblendFactor
export declare const NVG_ONE_MINUS_SRC_ALPHA: NVGblendFactor
export declare const NVG_DST_ALPHA: NVGblendFactor
export declare const NVG_ONE_MINUS_DST_ALPHA: NVGblendFactor
export declare const NVG_SRC_ALPHA_SATURATE: NVGblendFactor
export type NVGcompositeOperation = number
export declare const NVG_SOURCE_OVER: NVGcompositeOperation
export declare const NVG_SOURCE_IN: NVGcompositeOperation
export declare const NVG_SOURCE_OUT: NVGcompositeOperation
export declare const NVG_ATOP: NVGcompositeOperation
export declare const NVG_DESTINATION_OVER: NVGcompositeOperation
export declare const NVG_DESTINATION_IN: NVGcompositeOperation
export declare const NVG_DESTINATION_OUT: NVGcompositeOperation
export declare const NVG_DESTINATION_ATOP: NVGcompositeOperation
export declare const NVG_LIGHTER: NVGcompositeOperation
export declare const NVG_COPY: NVGcompositeOperation
export declare const NVG_XOR: NVGcompositeOperation
export type NVGimageFlags = number
export declare const NVG_IMAGE_GENERATE_MIPMAPS: NVGimageFlags
export declare const NVG_IMAGE_REPEATX: NVGimageFlags
export declare const NVG_IMAGE_REPEATY: NVGimageFlags
export declare const NVG_IMAGE_FLIPY: NVGimageFlags
export declare const NVG_IMAGE_PREMULTIPLIED: NVGimageFlags
export declare const NVG_IMAGE_NEAREST: NVGimageFlags
export type NVGColorSpace = number
export declare const NVG_COLOR_GAMMA: NVGColorSpace
export declare const NVG_COLOR_LINEAR: NVGColorSpace
export interface NVGcolor {
  r: number
  g: number
  b: number
  a: number
}
export declare const NVGcolor: {}
export interface NVGpaint {
  xform: ReadonlyArray<number>
  extent: ReadonlyArray<number>
  radius: number
  feather: number
  innerColor: NVGcolor
  outerColor: NVGcolor
  image: number
}
export declare const NVGpaint: {}
export interface NVGglyphPosition {
  str: string
  x: number
  minx: number
  maxx: number
}
export declare const NVGglyphPosition: {}
export interface NVGtextRow {
  start: string
  end: string
  next: string
  width: number
  minx: number
  maxx: number
}
export declare const NVGtextRow: {}
export declare function nvgRGB(r: number, g: number, b: number): NVGcolor
export declare function nvgRGBf(r: number, g: number, b: number): NVGcolor
export declare function nvgRGBA(r: number, g: number, b: number, a: number): NVGcolor
export declare function nvgRGBAf(r: number, g: number, b: number, a: number): NVGcolor
export declare function nvgLerpRGBA(c0: NVGcolor, c1: NVGcolor, u: number): NVGcolor
export declare function nvgTransRGBA(c0: NVGcolor, a: number): NVGcolor
export declare function nvgTransRGBAf(c0: NVGcolor, a: number): NVGcolor
export declare function nvgHSL(h: number, s: number, l: number): NVGcolor
export declare function nvgHSLA(h: number, s: number, l: number, a: number): NVGcolor
export interface NavArea extends Omit<
  Component,
  | 'areaID'
  | 'boundingBox'
  | 'worldBoundingBox'
  | 'GetAreaID'
  | 'SetAreaID'
  | 'GetBoundingBox'
  | 'SetBoundingBox'
  | 'GetWorldBoundingBox'
> {
  areaID: number
  boundingBox: BoundingBox
  worldBoundingBox: BoundingBox
  GetAreaID(): number
  SetAreaID(param0: number): undefined
  GetBoundingBox(): BoundingBox
  SetBoundingBox(bnds: BoundingBox): undefined
  GetWorldBoundingBox(): BoundingBox
}
export declare const NavArea: {}
export interface Navigable extends Omit<Component, 'recursive' | 'SetRecursive' | 'IsRecursive'> {
  recursive: boolean
  SetRecursive(enable: boolean): undefined
  IsRecursive(): boolean
}
export declare const Navigable: {}
export type NavmeshPartitionType = number
export declare const NAVMESH_PARTITION_WATERSHED: NavmeshPartitionType
export declare const NAVMESH_PARTITION_MONOTONE: NavmeshPartitionType
export interface NavigationGeometryInfo {
  component: Component
  lodLevel: number
  transform: Matrix3x4
  boundingBox: BoundingBox
}
export declare const NavigationGeometryInfo: {}
export interface NavigationMesh extends Omit<
  Component,
  | 'tileSize'
  | 'cellSize'
  | 'cellHeight'
  | 'agentHeight'
  | 'agentRadius'
  | 'agentMaxClimb'
  | 'agentMaxSlope'
  | 'regionMinSize'
  | 'regionMergeSize'
  | 'edgeMaxLength'
  | 'edgeMaxError'
  | 'detailSampleDistance'
  | 'detailSampleMaxError'
  | 'padding'
  | 'partitionType'
  | 'drawOffMeshConnections'
  | 'drawNavAreas'
  | 'initialized'
  | 'boundingBox'
  | 'worldBoundingBox'
  | 'numTiles'
  | 'SetTileSize'
  | 'SetCellSize'
  | 'SetCellHeight'
  | 'SetAgentHeight'
  | 'SetAgentRadius'
  | 'SetAgentMaxClimb'
  | 'SetAgentMaxSlope'
  | 'SetRegionMinSize'
  | 'SetRegionMergeSize'
  | 'SetEdgeMaxLength'
  | 'SetEdgeMaxError'
  | 'SetDetailSampleDistance'
  | 'SetDetailSampleMaxError'
  | 'SetPadding'
  | 'SetAreaCost'
  | 'Allocate'
  | 'Build'
  | 'Build'
  | 'Build'
  | 'GetTileData'
  | 'AddTile'
  | 'RemoveTile'
  | 'RemoveAllTiles'
  | 'HasTile'
  | 'GetTileBoudningBox'
  | 'GetTileIndex'
  | 'SetPartitionType'
  | 'SetDrawOffMeshConnections'
  | 'SetDrawNavAreas'
  | 'FindNearestPoint'
  | 'MoveAlongSurface'
  | 'FindPath'
  | 'GetRandomPoint'
  | 'GetRandomPointInCircle'
  | 'GetDistanceToWall'
  | 'Raycast'
  | 'DrawDebugGeometry'
  | 'GetTileSize'
  | 'GetCellSize'
  | 'GetCellHeight'
  | 'GetAgentHeight'
  | 'GetAgentRadius'
  | 'GetAgentMaxClimb'
  | 'GetAgentMaxSlope'
  | 'GetRegionMinSize'
  | 'GetRegionMergeSize'
  | 'GetEdgeMaxLength'
  | 'GetEdgeMaxError'
  | 'GetDetailSampleDistance'
  | 'GetDetailSampleMaxError'
  | 'GetPadding'
  | 'GetAreaCost'
  | 'IsInitialized'
  | 'GetBoundingBox'
  | 'GetWorldBoundingBox'
  | 'GetNumTiles'
  | 'GetPartitionType'
  | 'GetDrawOffMeshConnections'
  | 'GetDrawNavAreas'
> {
  tileSize: number
  cellSize: number
  cellHeight: number
  agentHeight: number
  agentRadius: number
  agentMaxClimb: number
  agentMaxSlope: number
  regionMinSize: number
  regionMergeSize: number
  edgeMaxLength: number
  edgeMaxError: number
  detailSampleDistance: number
  detailSampleMaxError: number
  padding: Vector3
  partitionType: NavmeshPartitionType
  drawOffMeshConnections: boolean
  drawNavAreas: boolean
  initialized: boolean
  boundingBox: BoundingBox
  worldBoundingBox: BoundingBox
  numTiles: IntVector2
  SetTileSize(size: number): undefined
  SetCellSize(size: number): undefined
  SetCellHeight(height: number): undefined
  SetAgentHeight(height: number): undefined
  SetAgentRadius(radius: number): undefined
  SetAgentMaxClimb(maxClimb: number): undefined
  SetAgentMaxSlope(maxSlope: number): undefined
  SetRegionMinSize(size: number): undefined
  SetRegionMergeSize(size: number): undefined
  SetEdgeMaxLength(length: number): undefined
  SetEdgeMaxError(error: number): undefined
  SetDetailSampleDistance(distance: number): undefined
  SetDetailSampleMaxError(error: number): undefined
  SetPadding(padding: Vector3): undefined
  SetAreaCost(areaID: number, cost: number): undefined
  Allocate(boundingBox: BoundingBox, maxTiles: number): boolean
  Build(): boolean
  Build(boundingBox: BoundingBox): boolean
  Build(from: IntVector2, to: IntVector2): boolean
  GetTileData(tile: IntVector2): VectorBuffer
  AddTile(tileData: VectorBuffer): boolean
  RemoveTile(tile: IntVector2): undefined
  RemoveAllTiles(): undefined
  HasTile(tile: IntVector2): boolean
  GetTileBoudningBox(tile: IntVector2): BoundingBox
  GetTileIndex(position: Vector3): IntVector2
  SetPartitionType(aType: NavmeshPartitionType): undefined
  SetDrawOffMeshConnections(enable: boolean): undefined
  SetDrawNavAreas(enable: boolean): undefined
  FindNearestPoint(point: Vector3, extents?: Vector3): Vector3
  MoveAlongSurface(start: Vector3, end_1: Vector3, extents?: Vector3, maxVisited?: number): Vector3
  FindPath(start: Vector3, end_1: Vector3, extents?: Vector3): ReadonlyArray<Vector3>
  GetRandomPoint(): Vector3
  GetRandomPointInCircle(center: Vector3, radius: number, extents?: Vector3): Vector3
  GetDistanceToWall(point: Vector3, radius: number, extents?: Vector3): number
  Raycast(start: Vector3, end_1: Vector3, extents?: Vector3): Vector3
  DrawDebugGeometry(depthTest: boolean): undefined
  GetTileSize(): number
  GetCellSize(): number
  GetCellHeight(): number
  GetAgentHeight(): number
  GetAgentRadius(): number
  GetAgentMaxClimb(): number
  GetAgentMaxSlope(): number
  GetRegionMinSize(): number
  GetRegionMergeSize(): number
  GetEdgeMaxLength(): number
  GetEdgeMaxError(): number
  GetDetailSampleDistance(): number
  GetDetailSampleMaxError(): number
  GetPadding(): Vector3
  GetAreaCost(areaID: number): number
  IsInitialized(): boolean
  GetBoundingBox(): BoundingBox
  GetWorldBoundingBox(): BoundingBox
  GetNumTiles(): IntVector2
  GetPartitionType(): NavmeshPartitionType
  GetDrawOffMeshConnections(): boolean
  GetDrawNavAreas(): boolean
}
export declare const NavigationMesh: {}
export interface Network {
  updateFps: number
  simulatedLatency: number
  simulatedPacketLoss: number
  clientConnectionTimeout: number
  serverConnectionTimeout: number
  pausedTimeout: number
  replicateRemovalOnDetach: boolean
  serverConnection: Connection
  serverRunning: boolean
  packageCacheDir: string
  Connect(address: string, port: number, scene?: Scene, identity?: VariantMap): boolean
  ConnectWithTransport(
    address: string,
    port: number,
    scene: Scene,
    protocol: TransportProtocol,
    identity?: VariantMap,
  ): boolean
  Disconnect(waitMSec?: number): undefined
  StartServer(port: number): boolean
  StartServerWithTransport(port: number, protocol: TransportProtocol): boolean
  AddServerTransport(port: number, protocol: TransportProtocol): boolean
  StopServerTransport(protocol: TransportProtocol): boolean
  StopServer(): undefined
  GetTransportProtocol(): TransportProtocol
  GetServerTransportProtocols(): ReadonlyArray<number>
  IsServerTransportRunning(protocol: TransportProtocol): boolean
  SetPreferredTransport(protocol: TransportProtocol): undefined
  BroadcastMessage(
    msgID: number,
    reliable: boolean,
    inOrder: boolean,
    msg: VectorBuffer,
    contentID?: number,
  ): undefined
  BroadcastRemoteEvent(
    eventType: StringHash | string,
    inOrder: boolean,
    eventData?: VariantMap,
  ): undefined
  BroadcastRemoteEvent(eventType: string, inOrder: boolean, eventData?: VariantMap): undefined
  BroadcastRemoteEvent(
    scene: Scene,
    eventType: StringHash | string,
    inOrder: boolean,
    eventData?: VariantMap,
  ): undefined
  BroadcastRemoteEvent(
    scene: Scene,
    eventType: string,
    inOrder: boolean,
    eventData?: VariantMap,
  ): undefined
  BroadcastRemoteEvent(
    node: Node,
    eventType: StringHash | string,
    inOrder: boolean,
    eventData?: VariantMap,
  ): undefined
  BroadcastRemoteEvent(
    node: Node,
    eventType: string,
    inOrder: boolean,
    eventData?: VariantMap,
  ): undefined
  SetUpdateFps(fps: number): undefined
  SetSimulatedLatency(ms: number): undefined
  SetSimulatedPacketLoss(loss: number): undefined
  SetClientConnectionTimeout(timeoutMs: number): undefined
  GetClientConnectionTimeout(): number
  SetServerConnectionTimeout(timeoutMs: number): undefined
  GetServerConnectionTimeout(): number
  SetPausedTimeout(timeoutMs: number): undefined
  GetPausedTimeout(): number
  SetReplicateRemovalOnDetach(enable: boolean): undefined
  GetReplicateRemovalOnDetach(): boolean
  RegisterRemoteEvent(eventType: StringHash | string): undefined
  RegisterRemoteEvent(eventType: string): undefined
  UnregisterRemoteEvent(eventType: StringHash | string): undefined
  UnregisterRemoteEvent(eventType: string): undefined
  UnregisterAllRemoteEvents(): undefined
  SetPackageCacheDir(path: string): undefined
  SendPackageToClients(scene: Scene, package: PackageFile): undefined
  MakeHttpRequest(url: string, verb?: string, headers?: ReadonlyArray<string>): HttpRequest
  GetUpdateFps(): number
  GetSimulatedLatency(): number
  GetSimulatedPacketLoss(): number
  GetServerConnection(): Connection
  IsReconnectSession(): boolean
  GetSessionId(): string
  IsServerRunning(): boolean
  CheckRemoteEvent(eventType: StringHash | string): boolean
  GetPackageCacheDir(): string
  GetClientConnections(): ReadonlyArray<Connection>
  SetPassword(password: string): undefined
  StartNATClient(): undefined
  GetGUID(): string
  DiscoverHosts(port: number): undefined
  SetDiscoveryBeacon(data: VariantMap): undefined
  SetNATServerInfo(address: string, port: number): undefined
  AttemptNATPunchtrough(guid: string, scene?: Scene, identity?: VariantMap): undefined
}
export declare const Network: {}
export declare function GetNetwork(): Network
export declare const NETWORK_AUTO_SEND_IDENTITY: boolean
export declare const network: Network
export interface NetworkPriority extends Omit<
  Component,
  | 'basePriority'
  | 'distanceFactor'
  | 'minPriority'
  | 'alwaysUpdateOwner'
  | 'SetBasePriority'
  | 'SetDistanceFactor'
  | 'SetMinPriority'
  | 'SetAlwaysUpdateOwner'
  | 'GetBasePriority'
  | 'GetDistanceFactor'
  | 'GetMinPriority'
  | 'GetAlwaysUpdateOwner'
  | 'CheckUpdate'
> {
  basePriority: number
  distanceFactor: number
  minPriority: number
  alwaysUpdateOwner: boolean
  SetBasePriority(priority: number): undefined
  SetDistanceFactor(factor: number): undefined
  SetMinPriority(priority: number): undefined
  SetAlwaysUpdateOwner(enable: boolean): undefined
  GetBasePriority(): number
  GetDistanceFactor(): number
  GetMinPriority(): number
  GetAlwaysUpdateOwner(): boolean
  CheckUpdate(distance: number, accumulator: number): boolean
}
export declare const NetworkPriority: {}
export type CreateMode = number
export declare const REPLICATED: CreateMode
export declare const LOCAL: CreateMode
export type TransformSpace = number
export declare const TS_LOCAL: TransformSpace
export declare const TS_PARENT: TransformSpace
export declare const TS_WORLD: TransformSpace
export interface Node extends Omit<
  Animatable,
  | 'ID'
  | 'replicated'
  | 'name'
  | 'nameHash'
  | 'parent'
  | 'scene'
  | 'enabled'
  | 'enabledSelf'
  | 'owner'
  | 'position'
  | 'position2D'
  | 'rotation'
  | 'rotation2D'
  | 'direction'
  | 'up'
  | 'right'
  | 'scale'
  | 'scale2D'
  | 'transform'
  | 'worldPosition'
  | 'worldPosition2D'
  | 'worldRotation'
  | 'worldRotation2D'
  | 'worldDirection'
  | 'worldUp'
  | 'worldRight'
  | 'worldScale'
  | 'signedWorldScale'
  | 'worldScale2D'
  | 'worldTransform'
  | 'dirty'
  | 'numChildren'
  | 'numComponents'
  | 'numNetworkComponents'
  | 'CreateComponent'
  | 'GetOrCreateComponent'
  | 'GetComponent'
  | 'GetParentComponent'
  | 'GetComponents'
  | 'SaveXML'
  | 'SaveJSON'
  | 'SetName'
  | 'AddTag'
  | 'AddTags'
  | 'RemoveTag'
  | 'RemoveAllTags'
  | 'SetPosition'
  | 'SetPosition2D'
  | 'SetPosition2D'
  | 'SetRotation'
  | 'SetRotation2D'
  | 'SetDirection'
  | 'SetScale'
  | 'SetScale'
  | 'SetScale2D'
  | 'SetScale2D'
  | 'SetTransform'
  | 'SetTransform'
  | 'SetTransform'
  | 'SetTransform'
  | 'SetTransform2D'
  | 'SetTransform2D'
  | 'SetTransform2D'
  | 'SetWorldPosition'
  | 'SetWorldPosition2D'
  | 'SetWorldPosition2D'
  | 'SetWorldRotation'
  | 'SetWorldRotation2D'
  | 'SetWorldDirection'
  | 'SetWorldScale'
  | 'SetWorldScale'
  | 'SetWorldScale2D'
  | 'SetWorldScale2D'
  | 'SetWorldTransform'
  | 'SetWorldTransform'
  | 'SetWorldTransform'
  | 'SetWorldTransform2D'
  | 'SetWorldTransform2D'
  | 'SetWorldTransform2D'
  | 'Translate'
  | 'Translate2D'
  | 'Rotate'
  | 'Rotate2D'
  | 'RotateAround'
  | 'RotateAround2D'
  | 'Pitch'
  | 'Yaw'
  | 'Roll'
  | 'LookAt'
  | 'Scale'
  | 'Scale'
  | 'Scale2D'
  | 'SetEnabled'
  | 'SetDeepEnabled'
  | 'ResetDeepEnabled'
  | 'SetEnabledRecursive'
  | 'SetOwner'
  | 'MarkDirty'
  | 'CreateChild'
  | 'CreateChild'
  | 'CreateTemporaryChild'
  | 'AddChild'
  | 'RemoveChild'
  | 'RemoveAllChildren'
  | 'RemoveChildren'
  | 'RemoveComponent'
  | 'RemoveComponent'
  | 'RemoveComponent'
  | 'RemoveComponents'
  | 'RemoveComponents'
  | 'RemoveAllComponents'
  | 'ReorderComponent'
  | 'Clone'
  | 'Remove'
  | 'Dispose'
  | 'SetParent'
  | 'SetVar'
  | 'SetVar'
  | 'AddListener'
  | 'RemoveListener'
  | 'CloneComponent'
  | 'CloneComponent'
  | 'CreateScriptObject'
  | 'CreateScriptObject'
  | 'GetScriptObject'
  | 'GetScriptObject'
  | 'GetID'
  | 'IsReplicated'
  | 'GetName'
  | 'GetNameHash'
  | 'GetParent'
  | 'GetScene'
  | 'IsChildOf'
  | 'IsEnabled'
  | 'IsEnabledSelf'
  | 'GetOwner'
  | 'GetPosition'
  | 'GetPosition2D'
  | 'GetRotation'
  | 'GetRotation2D'
  | 'GetDirection'
  | 'GetUp'
  | 'GetRight'
  | 'GetScale'
  | 'GetScale2D'
  | 'GetTransform'
  | 'GetWorldPosition'
  | 'GetWorldPosition2D'
  | 'GetWorldRotation'
  | 'GetWorldRotation2D'
  | 'GetWorldDirection'
  | 'GetWorldUp'
  | 'GetWorldRight'
  | 'GetWorldScale'
  | 'GetSignedWorldScale'
  | 'GetWorldScale2D'
  | 'GetWorldTransform'
  | 'LocalToWorld'
  | 'LocalToWorld'
  | 'LocalToWorld2D'
  | 'WorldToLocal'
  | 'WorldToLocal'
  | 'WorldToLocal2D'
  | 'IsDirty'
  | 'GetNumChildren'
  | 'GetChild'
  | 'GetChild'
  | 'GetChild'
  | 'GetNumComponents'
  | 'GetNumNetworkComponents'
  | 'HasComponent'
  | 'HasComponent'
  | 'GetVar'
  | 'GetVar'
  | 'GetVars'
  | 'GetChildren'
  | 'GetChildrenWithComponent'
  | 'LoadXML'
  | 'LoadXML'
  | 'LoadJSON'
  | 'LoadJSON'
  | 'Load'
  | 'AddComponent'
  | 'HasTag'
  | 'GetTags'
  | 'GetChildrenWithTag'
  | 'GetChildrenWithName'
  | 'SetID'
> {
  ID: number
  replicated: boolean
  name: string
  nameHash: StringHash | string
  parent: Node
  scene: Scene
  enabled: boolean
  enabledSelf: boolean
  owner: Connection
  position: Vector3
  position2D: Vector2
  rotation: Quaternion
  rotation2D: number
  direction: Vector3
  up: Vector3
  right: Vector3
  scale: Vector3
  scale2D: Vector2
  transform: Matrix3x4
  worldPosition: Vector3
  worldPosition2D: Vector2
  worldRotation: Quaternion
  worldRotation2D: number
  worldDirection: Vector3
  worldUp: Vector3
  worldRight: Vector3
  worldScale: Vector3
  signedWorldScale: Vector3
  worldScale2D: Vector2
  worldTransform: Matrix3x4
  dirty: boolean
  numChildren: number
  numComponents: number
  numNetworkComponents: number
  CreateComponent<
    K extends
      Parameters<__union_func__type_str__mode_CreateMode_opt__id_int_opt__ret_ComponentT>[0],
    F extends Extract<
      __union_func__type_str__mode_CreateMode_opt__id_int_opt__ret_ComponentT,
      (type: K, ...args: never[]) => unknown
    > = Extract<
      __union_func__type_str__mode_CreateMode_opt__id_int_opt__ret_ComponentT,
      (type: K, ...args: never[]) => unknown
    >,
  >(
    type: K,
    ...args: Parameters<F> extends [unknown, ...infer Rest] ? Rest : never
  ): ReturnType<F>
  GetOrCreateComponent<
    K extends
      Parameters<__union_func__type_str__mode_CreateMode_opt__id_int_opt__ret_ComponentT>[0],
    F extends Extract<
      __union_func__type_str__mode_CreateMode_opt__id_int_opt__ret_ComponentT,
      (type: K, ...args: never[]) => unknown
    > = Extract<
      __union_func__type_str__mode_CreateMode_opt__id_int_opt__ret_ComponentT,
      (type: K, ...args: never[]) => unknown
    >,
  >(
    type: K,
    ...args: Parameters<F> extends [unknown, ...infer Rest] ? Rest : never
  ): ReturnType<F>
  GetComponent<
    K extends Parameters<__union_func__type_str__recursive_bool_opt__ret_ComponentT>[0],
    F extends Extract<
      __union_func__type_str__recursive_bool_opt__ret_ComponentT,
      (type: K, ...args: never[]) => unknown
    > = Extract<
      __union_func__type_str__recursive_bool_opt__ret_ComponentT,
      (type: K, ...args: never[]) => unknown
    >,
  >(
    type: K,
    ...args: Parameters<F> extends [unknown, ...infer Rest] ? Rest : never
  ): ReturnType<F>
  GetParentComponent<
    K extends Parameters<__union_func__type_str__recursive_bool_opt__ret_ComponentT>[0],
    F extends Extract<
      __union_func__type_str__recursive_bool_opt__ret_ComponentT,
      (type: K, ...args: never[]) => unknown
    > = Extract<
      __union_func__type_str__recursive_bool_opt__ret_ComponentT,
      (type: K, ...args: never[]) => unknown
    >,
  >(
    type: K,
    ...args: Parameters<F> extends [unknown, ...infer Rest] ? Rest : never
  ): ReturnType<F>
  GetComponents<
    K extends Parameters<__union_func__type_str__recursive_bool_opt__ret_ComponentT_arr>[0],
    F extends Extract<
      __union_func__type_str__recursive_bool_opt__ret_ComponentT_arr,
      (type: K, ...args: never[]) => unknown
    > = Extract<
      __union_func__type_str__recursive_bool_opt__ret_ComponentT_arr,
      (type: K, ...args: never[]) => unknown
    >,
  >(
    type: K,
    ...args: Parameters<F> extends [unknown, ...infer Rest] ? Rest : never
  ): ReturnType<F>
  SaveXML(dest: File, indentation?: string): boolean
  SaveJSON(dest: File, indentation?: string): boolean
  SetName(name: string): undefined
  AddTag(tag: string): undefined
  AddTags(tags: string, separator: string): undefined
  RemoveTag(tag: string): boolean
  RemoveAllTags(): undefined
  SetPosition(position: Vector3): undefined
  SetPosition2D(position: Vector2): undefined
  SetPosition2D(x: number, y: number): undefined
  SetRotation(rotation: Quaternion): undefined
  SetRotation2D(rotation: number): undefined
  SetDirection(direction: Vector3): undefined
  SetScale(scale: number): undefined
  SetScale(scale: Vector3): undefined
  SetScale2D(scale: Vector2): undefined
  SetScale2D(x: number, y: number): undefined
  SetTransform(position: Vector3, rotation: Quaternion): undefined
  SetTransform(position: Vector3, rotation: Quaternion, scale: Vector3): undefined
  SetTransform(position: Vector3, rotation: Quaternion, scale: number): undefined
  SetTransform(transform: Matrix3x4): undefined
  SetTransform2D(position: Vector2, rotation: number): undefined
  SetTransform2D(position: Vector2, rotation: number, scale: Vector2): undefined
  SetTransform2D(position: Vector2, rotation: number, scale: number): undefined
  SetWorldPosition(position: Vector3): undefined
  SetWorldPosition2D(position: Vector2): undefined
  SetWorldPosition2D(x: number, y: number): undefined
  SetWorldRotation(rotation: Quaternion): undefined
  SetWorldRotation2D(rotation: number): undefined
  SetWorldDirection(direction: Vector3): undefined
  SetWorldScale(scale: number): undefined
  SetWorldScale(scale: Vector3): undefined
  SetWorldScale2D(scale: Vector2): undefined
  SetWorldScale2D(x: number, y: number): undefined
  SetWorldTransform(position: Vector3, rotation: Quaternion): undefined
  SetWorldTransform(position: Vector3, rotation: Quaternion, scale: Vector3): undefined
  SetWorldTransform(position: Vector3, rotation: Quaternion, scale: number): undefined
  SetWorldTransform2D(position: Vector2, rotation: number): undefined
  SetWorldTransform2D(position: Vector2, rotation: number, scale: Vector2): undefined
  SetWorldTransform2D(position: Vector2, rotation: number, scale: number): undefined
  Translate(delta: Vector3, space?: TransformSpace): undefined
  Translate2D(delta: Vector2, space?: TransformSpace): undefined
  Rotate(delta: Quaternion, space?: TransformSpace): undefined
  Rotate2D(delta: number, space?: TransformSpace): undefined
  RotateAround(point: Vector3, delta: Quaternion, space?: TransformSpace): undefined
  RotateAround2D(point: Vector2, delta: number, space?: TransformSpace): undefined
  Pitch(angle: number, space?: TransformSpace): undefined
  Yaw(angle: number, space?: TransformSpace): undefined
  Roll(angle: number, space?: TransformSpace): undefined
  LookAt(target: Vector3, upAxis?: Vector3, space?: TransformSpace): boolean
  Scale(scale: number): undefined
  Scale(scale: Vector3): undefined
  Scale2D(scale: Vector2): undefined
  SetEnabled(enable: boolean): undefined
  SetDeepEnabled(enable: boolean): undefined
  ResetDeepEnabled(): undefined
  SetEnabledRecursive(enable: boolean): undefined
  SetOwner(owner: Connection): undefined
  MarkDirty(): undefined
  CreateChild(name?: string, mode?: CreateMode, id?: number, temporary?: boolean): Node
  CreateChild(id: number, mode: CreateMode, temporary?: boolean): Node
  CreateTemporaryChild(name?: string, mode?: CreateMode, id?: number): Node
  AddChild(node: Node, index?: number): undefined
  RemoveChild(node: Node): undefined
  RemoveAllChildren(): undefined
  RemoveChildren(removeReplicated: boolean, removeLocal: boolean, recursive: boolean): undefined
  RemoveComponent(component: Component): undefined
  RemoveComponent(type: StringHash | string): undefined
  RemoveComponent(type: string): undefined
  RemoveComponents(removeReplicated: boolean, removeLocal: boolean): undefined
  RemoveComponents(type: string): undefined
  RemoveAllComponents(): undefined
  ReorderComponent(component: Component, index: number): undefined
  Clone(mode?: CreateMode): Node
  Remove(): undefined
  Dispose(): undefined
  SetParent(parent: Node): undefined
  SetVar(key: StringHash | string, value: VariantInput): undefined
  SetVar(key: string, value: VariantInput): undefined
  AddListener(component: Component): undefined
  RemoveListener(component: Component): undefined
  CloneComponent(component: Component, id?: number): Component
  CloneComponent(component: Component, mode: CreateMode, id?: number): Component
  CreateScriptObject(scriptObjectType: string): LuaScriptObject | undefined
  CreateScriptObject(fileName: string, scriptObjectType: string): LuaScriptObject | undefined
  GetScriptObject(): LuaScriptObject | undefined
  GetScriptObject(scriptObjectType: string): LuaScriptObject | undefined
  GetID(): number
  IsReplicated(): boolean
  GetName(): string
  GetNameHash(): StringHash | string
  GetParent(): Node
  GetScene(): Scene
  IsChildOf(node: Node): boolean
  IsEnabled(): boolean
  IsEnabledSelf(): boolean
  GetOwner(): Connection
  GetPosition(): Vector3
  GetPosition2D(): Vector2
  GetRotation(): Quaternion
  GetRotation2D(): number
  GetDirection(): Vector3
  GetUp(): Vector3
  GetRight(): Vector3
  GetScale(): Vector3
  GetScale2D(): Vector2
  GetTransform(): Matrix3x4
  GetWorldPosition(): Vector3
  GetWorldPosition2D(): Vector2
  GetWorldRotation(): Quaternion
  GetWorldRotation2D(): number
  GetWorldDirection(): Vector3
  GetWorldUp(): Vector3
  GetWorldRight(): Vector3
  GetWorldScale(): Vector3
  GetSignedWorldScale(): Vector3
  GetWorldScale2D(): Vector2
  GetWorldTransform(): Matrix3x4
  LocalToWorld(position: Vector3): Vector3
  LocalToWorld(vector: Vector4): Vector3
  LocalToWorld2D(vector: Vector2): Vector2
  WorldToLocal(position: Vector3): Vector3
  WorldToLocal(vector: Vector4): Vector3
  WorldToLocal2D(vector: Vector2): Vector2
  IsDirty(): boolean
  GetNumChildren(recursive?: boolean): number
  GetChild(name: string, recursive?: boolean): Node
  GetChild(nameHash: StringHash | string, recursive?: boolean): Node
  GetChild(index: number): Node
  GetNumComponents(): number
  GetNumNetworkComponents(): number
  HasComponent(type: StringHash | string): boolean
  HasComponent(type: string): boolean
  GetVar(key: StringHash | string): Variant
  GetVar(key: string): Variant
  GetVars(): VariantMap
  GetChildren(recursive?: boolean): ReadonlyArray<Node>
  GetChildrenWithComponent(type: string, recursive?: boolean): ReadonlyArray<Node>
  LoadXML(source: XMLElement): boolean
  LoadXML(
    source: XMLElement,
    resolver: SceneResolver,
    loadChildren?: boolean,
    rewriteIDs?: boolean,
    mode?: CreateMode,
  ): boolean
  LoadJSON(source: JSONValue): boolean
  LoadJSON(
    source: JSONValue,
    resolver: SceneResolver,
    loadChildren?: boolean,
    rewriteIDs?: boolean,
    mode?: CreateMode,
  ): boolean
  Load(
    source: Deserializer,
    resolver: SceneResolver,
    loadChildren?: boolean,
    rewriteIDs?: boolean,
    mode?: CreateMode,
  ): boolean
  AddComponent(component: Component, id: number, mode: CreateMode): undefined
  HasTag(tag: string): boolean
  GetTags(): StringVector
  GetChildrenWithTag(tag: string, recursive?: boolean): ReadonlyArray<Node>
  GetChildrenWithName(tag: string, recursive?: boolean): ReadonlyArray<Node>
  SetID(id: number): undefined
}
export declare const Node: { (): Node; 'new'(): Node }
export interface Object extends Omit<
  RefCounted,
  | 'type'
  | 'typeName'
  | 'category'
  | 'GetType'
  | 'GetTypeName'
  | 'GetCategory'
  | 'SetBlockEvents'
  | 'GetBlockEvents'
  | 'Dispose'
  | 'SendEvent'
  | 'HasSubscribedToEvent'
  | 'HasSubscribedToEvent'
> {
  type: StringHash | string
  typeName: string
  category: string
  GetType(): StringHash | string
  GetTypeName(): string
  GetCategory(): string
  SetBlockEvents(block: boolean): undefined
  GetBlockEvents(): boolean
  Dispose(): undefined
  SendEvent(eventName: string, eventData?: VariantMap): undefined
  HasSubscribedToEvent(eventName: string): boolean
  HasSubscribedToEvent(sender: Object, eventName: string): boolean
}
export declare const Object: {}
export type WrapMode = number
export declare const WM_LOOP: WrapMode
export declare const WM_ONCE: WrapMode
export declare const WM_CLAMP: WrapMode
export interface ObjectAnimation extends Omit<
  Resource,
  | 'AddAttributeAnimation'
  | 'RemoveAttributeAnimation'
  | 'RemoveAttributeAnimation'
  | 'GetAttributeAnimation'
  | 'GetAttributeAnimationWrapMode'
  | 'GetAttributeAnimationSpeed'
> {
  AddAttributeAnimation(
    name: string,
    attributeAnimation: ValueAnimation,
    wrapMode?: WrapMode,
    speed?: number,
  ): undefined
  RemoveAttributeAnimation(name: string): undefined
  RemoveAttributeAnimation(attributeAnimation: ValueAnimation): undefined
  GetAttributeAnimation(name: string): ValueAnimation
  GetAttributeAnimationWrapMode(name: string): WrapMode
  GetAttributeAnimationSpeed(name: string): number
}
export declare const ObjectAnimation: { (): ObjectAnimation; 'new'(): ObjectAnimation }
export interface Obstacle extends Omit<
  Component,
  'radius' | 'height' | 'DrawDebugGeometry' | 'SetRadius' | 'SetHeight' | 'GetRadius' | 'GetHeight'
> {
  radius: number
  height: number
  DrawDebugGeometry(depthTest: boolean): undefined
  SetRadius(radius: number): undefined
  SetHeight(height: number): undefined
  GetRadius(): number
  GetHeight(): number
}
export declare const Obstacle: {}
export interface Octree extends Omit<
  Component,
  | 'numLevels'
  | 'SetSize'
  | 'AddManualDrawable'
  | 'RemoveManualDrawable'
  | 'GetDrawables'
  | 'GetDrawables'
  | 'GetDrawables'
  | 'GetDrawables'
  | 'GetAllDrawables'
  | 'Raycast'
  | 'RaycastSingle'
  | 'GetNumLevels'
  | 'QueueUpdate'
  | 'DrawDebugGeometry'
> {
  numLevels: number
  SetSize(box: BoundingBox, numLevels: number): undefined
  AddManualDrawable(drawable: Drawable): undefined
  RemoveManualDrawable(drawable: Drawable): undefined
  GetDrawables(
    point: Vector3,
    drawableFlags?: number,
    viewMask?: number,
  ): ReadonlyArray<OctreeQueryResult>
  GetDrawables(
    box: BoundingBox,
    drawableFlags?: number,
    viewMask?: number,
  ): ReadonlyArray<OctreeQueryResult>
  GetDrawables(
    frustum: Frustum,
    drawableFlags?: number,
    viewMask?: number,
  ): ReadonlyArray<OctreeQueryResult>
  GetDrawables(
    sphere: Sphere,
    drawableFlags?: number,
    viewMask?: number,
  ): ReadonlyArray<OctreeQueryResult>
  GetAllDrawables(drawableFlags?: number, viewMask?: number): ReadonlyArray<OctreeQueryResult>
  Raycast(
    ray: Ray,
    level: RayQueryLevel,
    maxDistance: number,
    drawableFlags: number,
    viewMask?: number,
  ): ReadonlyArray<RayQueryResult>
  RaycastSingle(
    ray: Ray,
    level: RayQueryLevel,
    maxDistance: number,
    drawableFlags: number,
    viewMask?: number,
  ): RayQueryResult
  GetNumLevels(): number
  QueueUpdate(drawable: Drawable): undefined
  DrawDebugGeometry(depthTest: boolean): undefined
}
export declare const Octree: {}
export type RayQueryLevel = number
export declare const RAY_AABB: RayQueryLevel
export declare const RAY_OBB: RayQueryLevel
export declare const RAY_TRIANGLE: RayQueryLevel
export declare const RAY_TRIANGLE_UV: RayQueryLevel
export declare const RAY_CONVEXHULL: RayQueryLevel
export interface OctreeQueryResult {
  drawable: Drawable
  node: Node
}
export declare const OctreeQueryResult: { (): OctreeQueryResult; 'new'(): OctreeQueryResult }
export interface RayQueryResult {
  position: Vector3
  normal: Vector3
  textureUV: Vector2
  distance: number
  drawable: Drawable
  node: Node
  subObject: number
}
export declare const RayQueryResult: { (): RayQueryResult; 'new'(): RayQueryResult }
export interface OffMeshConnection extends Omit<
  Component,
  | 'endPoint'
  | 'radius'
  | 'bidirectional'
  | 'mask'
  | 'areaID'
  | 'SetEndPoint'
  | 'SetRadius'
  | 'SetBidirectional'
  | 'SetMask'
  | 'SetAreaID'
  | 'GetEndPoint'
  | 'GetRadius'
  | 'IsBidirectional'
  | 'GetMask'
  | 'GetAreaID'
> {
  endPoint: Node
  radius: number
  bidirectional: boolean
  mask: number
  areaID: number
  SetEndPoint(node: Node): undefined
  SetRadius(radius: number): undefined
  SetBidirectional(enabled: boolean): undefined
  SetMask(newMask: number): undefined
  SetAreaID(newAreaID: number): undefined
  GetEndPoint(): Node
  GetRadius(): number
  IsBidirectional(): boolean
  GetMask(): number
  GetAreaID(): number
}
export declare const OffMeshConnection: {}
export type PackageIOMode = number
export declare const PACKAGE_AUTO_CLOSE: PackageIOMode
export declare const PACKAGE_HOLDING: PackageIOMode
export declare const MAX_PACKAGE_IOMODE: PackageIOMode
export interface PackageEntry {
  offset: number
  size: number
  checksum: number
}
export declare const PackageEntry: {}
export interface PackageFile extends Omit<
  Object,
  | 'name'
  | 'nameHash'
  | 'numFiles'
  | 'totalSize'
  | 'totalDataSize'
  | 'checksum'
  | 'compressed'
  | 'Open'
  | 'Exists'
  | 'GetEntry'
  | 'GetName'
  | 'GetNameHash'
  | 'GetNumFiles'
  | 'GetTotalSize'
  | 'GetTotalDataSize'
  | 'GetChecksum'
  | 'IsCompressed'
> {
  name: string
  nameHash: StringHash | string
  numFiles: number
  totalSize: number
  totalDataSize: number
  checksum: number
  compressed: boolean
  Open(fileName: string, mode?: PackageIOMode, startOffset?: number): boolean
  Exists(fileName: string): boolean
  GetEntry(fileName: string): PackageEntry
  GetName(): string
  GetNameHash(): StringHash | string
  GetNumFiles(): number
  GetTotalSize(): number
  GetTotalDataSize(): number
  GetChecksum(): number
  IsCompressed(): boolean
}
export declare const PackageFile: {
  (fileName: string, mode?: PackageIOMode, startOffset?: number): PackageFile
  (): PackageFile
  'new'(fileName: string, mode?: PackageIOMode, startOffset?: number): PackageFile
  'new'(fileName: string, mode?: PackageIOMode, startOffset?: number): PackageFile
  'new'(): PackageFile
}
export type PaintBlendMode = number
export declare const PAINT_BLEND_REPLACE: PaintBlendMode
export declare const PAINT_BLEND_ADD: PaintBlendMode
export declare const PAINT_BLEND_ERASE: PaintBlendMode
export interface PaintBrush {
  radiusUV: number
  radiusWorld: number
  strength: number
  paintColor: Color
  colorOpacity: number
  metallic: number
  roughness: number
  metallicOpacity: number
  roughnessOpacity: number
  blendMode: PaintBlendMode
}
export declare const PaintBrush: { (): PaintBrush; 'new'(): PaintBrush }
export interface PaintRaycastHit {
  hit: boolean
  position: Vector3
  normal: Vector3
  uv: Vector2
  barycentric: Vector3
  distance: number
  geometryIndex: number
  primitiveIndex: number
  paintSurfaceIndex: number
}
export declare const PaintRaycastHit: { (): PaintRaycastHit; 'new'(): PaintRaycastHit }
export interface Paintable extends Omit<
  Component,
  | 'paintResolution'
  | 'targetDrawable'
  | 'SetPaintResolution'
  | 'GetPaintResolution'
  | 'GetTargetDrawable'
  | 'GetPaintMap'
  | 'RaycastUV'
  | 'PaintAtUV'
  | 'PaintAtRay'
  | 'ClearPaint'
  | 'CommitDirtyPaintMaps'
> {
  paintResolution: number
  targetDrawable: Drawable
  SetPaintResolution(resolution: number): undefined
  GetPaintResolution(): number
  GetTargetDrawable(): Drawable
  GetPaintMap(paintSurfaceIndex?: number): Texture2DArray
  RaycastUV(worldRay: Ray, maxDistance?: number): PaintRaycastHit
  PaintAtUV(paintSurfaceIndex: number, uv: Vector2, brush: PaintBrush): boolean
  PaintAtRay(worldRay: Ray, brush: PaintBrush, maxDistance?: number): boolean
  ClearPaint(paintSurfaceIndex?: number): boolean
  CommitDirtyPaintMaps(): boolean
}
export declare const Paintable: {}
export type AnimParamType = number
export declare const ANIM_PARAM_FLOAT: AnimParamType
export declare const ANIM_PARAM_INT: AnimParamType
export declare const ANIM_PARAM_BOOL: AnimParamType
export declare const ANIM_PARAM_TRIGGER: AnimParamType
export interface ParameterContext extends Omit<
  Object,
  | 'DefineParameter'
  | 'HasParameter'
  | 'SetFloat'
  | 'SetInt'
  | 'SetBool'
  | 'SetTrigger'
  | 'GetFloat'
  | 'GetInt'
  | 'GetBool'
  | 'IsTriggerActivated'
  | 'SetValue'
  | 'GetValue'
  | 'Clear'
  | 'ResetToDefaults'
  | 'ResetTriggers'
  | 'DebugPrint'
> {
  DefineParameter(
    name: string,
    type: AnimParamType,
    defaultValue?: VariantInput,
    minValue?: number,
    maxValue?: number,
  ): undefined
  HasParameter(name: string): boolean
  SetFloat(name: string, value: number): undefined
  SetInt(name: string, value: number): undefined
  SetBool(name: string, value: boolean): undefined
  SetTrigger(name: string): undefined
  GetFloat(name: string): number
  GetInt(name: string): number
  GetBool(name: string): boolean
  IsTriggerActivated(name: string): boolean
  SetValue(name: string, value: VariantInput): undefined
  GetValue(name: string): Variant
  Clear(): undefined
  ResetToDefaults(): undefined
  ResetTriggers(): undefined
  DebugPrint(): undefined
}
export declare const ParameterContext: {}
export type EmitterType = number
export declare const EMITTER_SPHERE: EmitterType
export declare const EMITTER_BOX: EmitterType
export interface ColorFrame {
  color: Color
  time: number
  Interpolate(next: ColorFrame, time: number): Color
}
export declare const ColorFrame: {
  (color: Color): ColorFrame
  (color: Color, time: number): ColorFrame
  (): ColorFrame
  'new'(color: Color): ColorFrame
  'new'(color: Color): ColorFrame
  'new'(color: Color, time: number): ColorFrame
  'new'(color: Color, time: number): ColorFrame
  'new'(): ColorFrame
}
export interface TextureFrame {
  uv: Rect
  time: number
}
export declare const TextureFrame: { (): TextureFrame; 'new'(): TextureFrame }
export interface ParticleEffect extends Omit<
  Resource,
  | 'material'
  | 'numParticles'
  | 'updateInvisible'
  | 'relative'
  | 'scaled'
  | 'sorted'
  | 'fixedScreenSize'
  | 'animationLodBias'
  | 'emitterType'
  | 'emitterSize'
  | 'minDirection'
  | 'maxDirection'
  | 'constantForce'
  | 'dampingForce'
  | 'activeTime'
  | 'inactiveTime'
  | 'minEmissionRate'
  | 'maxEmissionRate'
  | 'minParticleSize'
  | 'maxParticleSize'
  | 'minTimeToLive'
  | 'maxTimeToLive'
  | 'minVelocity'
  | 'maxVelocity'
  | 'minRotation'
  | 'maxRotation'
  | 'minRotationSpeed'
  | 'maxRotationSpeed'
  | 'sizeAdd'
  | 'sizeMul'
  | 'numColorFrames'
  | 'numTextureFrames'
  | 'SetMaterial'
  | 'SetNumParticles'
  | 'SetUpdateInvisible'
  | 'SetRelative'
  | 'SetScaled'
  | 'SetSorted'
  | 'SetFixedScreenSize'
  | 'SetAnimationLodBias'
  | 'SetEmitterType'
  | 'SetEmitterSize'
  | 'SetMinDirection'
  | 'SetMaxDirection'
  | 'SetConstantForce'
  | 'SetDampingForce'
  | 'SetActiveTime'
  | 'SetInactiveTime'
  | 'SetMinEmissionRate'
  | 'SetMaxEmissionRate'
  | 'SetMinParticleSize'
  | 'SetMaxParticleSize'
  | 'SetMinTimeToLive'
  | 'SetMaxTimeToLive'
  | 'SetMinVelocity'
  | 'SetMaxVelocity'
  | 'SetMinRotation'
  | 'SetMaxRotation'
  | 'SetMinRotationSpeed'
  | 'SetMaxRotationSpeed'
  | 'SetSizeAdd'
  | 'SetSizeMul'
  | 'AddColorTime'
  | 'AddColorFrame'
  | 'RemoveColorFrame'
  | 'SetColorFrame'
  | 'SetNumColorFrames'
  | 'SortColorFrames'
  | 'AddTextureTime'
  | 'AddTextureFrame'
  | 'RemoveTextureFrame'
  | 'SetTextureFrame'
  | 'SetNumTextureFrames'
  | 'SortTextureFrames'
  | 'Clone'
  | 'GetMaterial'
  | 'GetNumParticles'
  | 'GetUpdateInvisible'
  | 'IsRelative'
  | 'IsScaled'
  | 'IsSorted'
  | 'IsFixedScreenSize'
  | 'GetAnimationLodBias'
  | 'GetEmitterType'
  | 'GetEmitterSize'
  | 'GetMinDirection'
  | 'GetMaxDirection'
  | 'GetConstantForce'
  | 'GetDampingForce'
  | 'GetActiveTime'
  | 'GetInactiveTime'
  | 'GetMinEmissionRate'
  | 'GetMaxEmissionRate'
  | 'GetMinParticleSize'
  | 'GetMaxParticleSize'
  | 'GetMinTimeToLive'
  | 'GetMaxTimeToLive'
  | 'GetMinVelocity'
  | 'GetMaxVelocity'
  | 'GetMinRotation'
  | 'GetMaxRotation'
  | 'GetMinRotationSpeed'
  | 'GetMaxRotationSpeed'
  | 'GetSizeAdd'
  | 'GetSizeMul'
  | 'GetNumColorFrames'
  | 'GetColorFrame'
  | 'GetNumTextureFrames'
  | 'GetTextureFrame'
> {
  material: Material
  numParticles: number
  updateInvisible: boolean
  relative: boolean
  scaled: boolean
  sorted: boolean
  fixedScreenSize: boolean
  animationLodBias: number
  emitterType: EmitterType
  emitterSize: Vector3
  minDirection: Vector3
  maxDirection: Vector3
  constantForce: Vector3
  dampingForce: number
  activeTime: number
  inactiveTime: number
  minEmissionRate: number
  maxEmissionRate: number
  minParticleSize: Vector2
  maxParticleSize: Vector2
  minTimeToLive: number
  maxTimeToLive: number
  minVelocity: number
  maxVelocity: number
  minRotation: number
  maxRotation: number
  minRotationSpeed: number
  maxRotationSpeed: number
  sizeAdd: number
  sizeMul: number
  numColorFrames: number
  numTextureFrames: number
  SetMaterial(material: Material): undefined
  SetNumParticles(num: number): undefined
  SetUpdateInvisible(enable: boolean): undefined
  SetRelative(enable: boolean): undefined
  SetScaled(enable: boolean): undefined
  SetSorted(enable: boolean): undefined
  SetFixedScreenSize(enable: boolean): undefined
  SetAnimationLodBias(lodBias: number): undefined
  SetEmitterType(type: EmitterType): undefined
  SetEmitterSize(size: Vector3): undefined
  SetMinDirection(direction: Vector3): undefined
  SetMaxDirection(direction: Vector3): undefined
  SetConstantForce(force: Vector3): undefined
  SetDampingForce(force: number): undefined
  SetActiveTime(time: number): undefined
  SetInactiveTime(time: number): undefined
  SetMinEmissionRate(rate: number): undefined
  SetMaxEmissionRate(rate: number): undefined
  SetMinParticleSize(size: Vector2): undefined
  SetMaxParticleSize(size: Vector2): undefined
  SetMinTimeToLive(time: number): undefined
  SetMaxTimeToLive(time: number): undefined
  SetMinVelocity(velocity: number): undefined
  SetMaxVelocity(velocity: number): undefined
  SetMinRotation(rotation: number): undefined
  SetMaxRotation(rotation: number): undefined
  SetMinRotationSpeed(speed: number): undefined
  SetMaxRotationSpeed(speed: number): undefined
  SetSizeAdd(sizeAdd: number): undefined
  SetSizeMul(sizeMul: number): undefined
  AddColorTime(color: Color, time: number): undefined
  AddColorFrame(colorFrame: ColorFrame): undefined
  RemoveColorFrame(index: number): undefined
  SetColorFrame(index: number, colorFrame: ColorFrame): undefined
  SetNumColorFrames(number: number): undefined
  SortColorFrames(): undefined
  AddTextureTime(uv: Rect, time: number): undefined
  AddTextureFrame(textureFrame: TextureFrame): undefined
  RemoveTextureFrame(index: number): undefined
  SetTextureFrame(index: number, textureFrame: TextureFrame): undefined
  SetNumTextureFrames(number: number): undefined
  SortTextureFrames(): undefined
  Clone(cloneName?: string): ParticleEffect
  GetMaterial(): Material
  GetNumParticles(): number
  GetUpdateInvisible(): boolean
  IsRelative(): boolean
  IsScaled(): boolean
  IsSorted(): boolean
  IsFixedScreenSize(): boolean
  GetAnimationLodBias(): number
  GetEmitterType(): EmitterType
  GetEmitterSize(): Vector3
  GetMinDirection(): Vector3
  GetMaxDirection(): Vector3
  GetConstantForce(): Vector3
  GetDampingForce(): number
  GetActiveTime(): number
  GetInactiveTime(): number
  GetMinEmissionRate(): number
  GetMaxEmissionRate(): number
  GetMinParticleSize(): Vector2
  GetMaxParticleSize(): Vector2
  GetMinTimeToLive(): number
  GetMaxTimeToLive(): number
  GetMinVelocity(): number
  GetMaxVelocity(): number
  GetMinRotation(): number
  GetMaxRotation(): number
  GetMinRotationSpeed(): number
  GetMaxRotationSpeed(): number
  GetSizeAdd(): number
  GetSizeMul(): number
  GetNumColorFrames(): number
  GetColorFrame(index: number): ColorFrame
  GetNumTextureFrames(): number
  GetTextureFrame(index: number): TextureFrame
}
export declare const ParticleEffect: { (): ParticleEffect; 'new'(): ParticleEffect }
export type EmitterType2D = number
export declare const EMITTER_TYPE_GRAVITY: EmitterType2D
export declare const EMITTER_TYPE_RADIAL: EmitterType2D
export interface ParticleEffect2D extends Omit<Resource, 'Clone'> {
  Clone(cloneName?: string): ParticleEffect2D
}
export declare const ParticleEffect2D: {}
export interface ParticleEmitter extends Omit<
  BillboardSet,
  | 'effect'
  | 'numParticles'
  | 'emitting'
  | 'serializeParticles'
  | 'autoRemoveMode'
  | 'SetEffect'
  | 'SetNumParticles'
  | 'SetEmitting'
  | 'SetSerializeParticles'
  | 'SetAutoRemoveMode'
  | 'ResetEmissionTimer'
  | 'RemoveAllParticles'
  | 'Reset'
  | 'ApplyEffect'
  | 'GetEffect'
  | 'GetNumParticles'
  | 'IsEmitting'
  | 'GetSerializeParticles'
  | 'GetAutoRemoveMode'
> {
  effect: ParticleEffect
  numParticles: number
  emitting: boolean
  serializeParticles: boolean
  autoRemoveMode: AutoRemoveMode
  SetEffect(effect: ParticleEffect): undefined
  SetNumParticles(num: number): undefined
  SetEmitting(enable: boolean): undefined
  SetSerializeParticles(enable: boolean): undefined
  SetAutoRemoveMode(mode: AutoRemoveMode): undefined
  ResetEmissionTimer(): undefined
  RemoveAllParticles(): undefined
  Reset(): undefined
  ApplyEffect(): undefined
  GetEffect(): ParticleEffect
  GetNumParticles(): number
  IsEmitting(): boolean
  GetSerializeParticles(): boolean
  GetAutoRemoveMode(): AutoRemoveMode
}
export declare const ParticleEmitter: {}
export interface ParticleEmitter2D extends Omit<
  Drawable2D,
  | 'effect'
  | 'sprite'
  | 'blendMode'
  | 'emitting'
  | 'SetEffect'
  | 'SetSprite'
  | 'SetBlendMode'
  | 'SetEmitting'
  | 'GetEffect'
  | 'GetSprite'
  | 'GetBlendMode'
  | 'IsEmitting'
> {
  effect: ParticleEffect2D
  sprite: Sprite2D
  blendMode: BlendMode
  emitting: boolean
  SetEffect(effect: ParticleEffect2D): undefined
  SetSprite(sprite: Sprite2D): undefined
  SetBlendMode(blendMode: BlendMode): undefined
  SetEmitting(emitting: boolean): undefined
  GetEffect(): ParticleEffect2D
  GetSprite(): Sprite2D
  GetBlendMode(): BlendMode
  IsEmitting(): boolean
}
export declare const ParticleEmitter2D: {}
export interface PhysicsRaycastResult {
  position: Vector3
  normal: Vector3
  distance: number
  hitFraction: number
  body: RigidBody
}
export declare const PhysicsRaycastResult: {
  (): PhysicsRaycastResult
  'new'(): PhysicsRaycastResult
}
export interface PhysicsWorld extends Omit<
  Component,
  | 'gravity'
  | 'maxSubSteps'
  | 'numIterations'
  | 'updateEnabled'
  | 'interpolation'
  | 'internalEdge'
  | 'splitImpulse'
  | 'fps'
  | 'maxNetworkAngularVelocity'
  | 'Update'
  | 'UpdateCollisions'
  | 'SetFps'
  | 'SetGravity'
  | 'SetMaxSubSteps'
  | 'SetNumIterations'
  | 'SetUpdateEnabled'
  | 'SetInterpolation'
  | 'SetInternalEdge'
  | 'SetSplitImpulse'
  | 'SetMaxNetworkAngularVelocity'
  | 'Raycast'
  | 'RaycastSingle'
  | 'RaycastSingleSegmented'
  | 'SphereCast'
  | 'ConvexCast'
  | 'GetRigidBodies'
  | 'GetRigidBodies'
  | 'GetRigidBodies'
  | 'GetCollidingBodies'
  | 'DrawDebugGeometry'
  | 'RemoveCachedGeometry'
  | 'GetGravity'
  | 'GetMaxSubSteps'
  | 'GetNumIterations'
  | 'IsUpdateEnabled'
  | 'GetInterpolation'
  | 'GetInternalEdge'
  | 'GetSplitImpulse'
  | 'GetFps'
  | 'GetMaxNetworkAngularVelocity'
> {
  gravity: Vector3
  maxSubSteps: number
  numIterations: number
  updateEnabled: boolean
  interpolation: boolean
  internalEdge: boolean
  splitImpulse: boolean
  fps: number
  maxNetworkAngularVelocity: number
  Update(timeStep: number): undefined
  UpdateCollisions(): undefined
  SetFps(fps: number): undefined
  SetGravity(gravity: Vector3): undefined
  SetMaxSubSteps(num: number): undefined
  SetNumIterations(num: number): undefined
  SetUpdateEnabled(enable: boolean): undefined
  SetInterpolation(enable: boolean): undefined
  SetInternalEdge(enable: boolean): undefined
  SetSplitImpulse(enable: boolean): undefined
  SetMaxNetworkAngularVelocity(velocity: number): undefined
  Raycast(
    ray: Ray,
    maxDistance: number,
    collisionMask?: number,
  ): ReadonlyArray<PhysicsRaycastResult>
  RaycastSingle(ray: Ray, maxDistance: number, collisionMask?: number): PhysicsRaycastResult
  RaycastSingleSegmented(
    ray: Ray,
    maxDistance: number,
    segmentDistance: number,
    collisionMask?: number,
    overlapDistance?: number,
  ): PhysicsRaycastResult
  SphereCast(
    ray: Ray,
    radius: number,
    maxDistance: number,
    collisionMask?: number,
  ): PhysicsRaycastResult
  ConvexCast(
    shape: CollisionShape,
    startPos: Vector3,
    startRot: Quaternion,
    endPos: Vector3,
    endRot: Quaternion,
    collisionMask?: number,
  ): PhysicsRaycastResult
  GetRigidBodies(sphere: Sphere, collisionMask?: number): ReadonlyArray<RigidBody>
  GetRigidBodies(box: BoundingBox, collisionMask?: number): ReadonlyArray<RigidBody>
  GetRigidBodies(body: RigidBody): ReadonlyArray<RigidBody>
  GetCollidingBodies(body: RigidBody): ReadonlyArray<RigidBody>
  DrawDebugGeometry(depthTest: boolean): undefined
  RemoveCachedGeometry(model: Model): undefined
  GetGravity(): Vector3
  GetMaxSubSteps(): number
  GetNumIterations(): number
  IsUpdateEnabled(): boolean
  GetInterpolation(): boolean
  GetInternalEdge(): boolean
  GetSplitImpulse(): boolean
  GetFps(): number
  GetMaxNetworkAngularVelocity(): number
}
export declare const PhysicsWorld: { (): PhysicsWorld; 'new'(): PhysicsWorld }
export interface PhysicsRaycastResult2D {
  position: Vector2
  normal: Vector2
  distance: number
  body: RigidBody2D
}
export declare const PhysicsRaycastResult2D: {
  (): PhysicsRaycastResult2D
  'new'(): PhysicsRaycastResult2D
}
export interface PhysicsWorld2D extends Omit<
  Component,
  | 'updateEnabled'
  | 'drawShape'
  | 'drawJoint'
  | 'drawAabb'
  | 'drawPair'
  | 'drawCenterOfMass'
  | 'allowSleeping'
  | 'warmStarting'
  | 'continuousPhysics'
  | 'subStepping'
  | 'autoClearForces'
  | 'gravity'
  | 'velocityIterations'
  | 'positionIterations'
  | 'DrawDebugGeometry'
  | 'SetUpdateEnabled'
  | 'SetDrawShape'
  | 'SetDrawJoint'
  | 'SetDrawAabb'
  | 'SetDrawPair'
  | 'SetDrawCenterOfMass'
  | 'SetAllowSleeping'
  | 'SetWarmStarting'
  | 'SetContinuousPhysics'
  | 'SetSubStepping'
  | 'SetGravity'
  | 'SetAutoClearForces'
  | 'SetVelocityIterations'
  | 'SetPositionIterations'
  | 'Raycast'
  | 'RaycastSingle'
  | 'GetRigidBody'
  | 'GetRigidBody'
  | 'GetRigidBodies'
  | 'IsUpdateEnabled'
  | 'GetDrawShape'
  | 'GetDrawJoint'
  | 'GetDrawAabb'
  | 'GetDrawPair'
  | 'GetDrawCenterOfMass'
  | 'GetAllowSleeping'
  | 'GetWarmStarting'
  | 'GetContinuousPhysics'
  | 'GetSubStepping'
  | 'GetAutoClearForces'
  | 'GetGravity'
  | 'GetVelocityIterations'
  | 'GetPositionIterations'
> {
  updateEnabled: boolean
  drawShape: boolean
  drawJoint: boolean
  drawAabb: boolean
  drawPair: boolean
  drawCenterOfMass: boolean
  allowSleeping: boolean
  warmStarting: boolean
  continuousPhysics: boolean
  subStepping: boolean
  autoClearForces: boolean
  gravity: Vector2
  velocityIterations: number
  positionIterations: number
  DrawDebugGeometry(): undefined
  SetUpdateEnabled(enable: boolean): undefined
  SetDrawShape(drawShape: boolean): undefined
  SetDrawJoint(drawJoint: boolean): undefined
  SetDrawAabb(drawAabb: boolean): undefined
  SetDrawPair(drawPair: boolean): undefined
  SetDrawCenterOfMass(drawCenterOfMass: boolean): undefined
  SetAllowSleeping(enable: boolean): undefined
  SetWarmStarting(enable: boolean): undefined
  SetContinuousPhysics(enable: boolean): undefined
  SetSubStepping(enable: boolean): undefined
  SetGravity(gravity: Vector2): undefined
  SetAutoClearForces(enable: boolean): undefined
  SetVelocityIterations(velocityIterations: number): undefined
  SetPositionIterations(positionIterations: number): undefined
  Raycast(
    startPoint: Vector2,
    endPoint: Vector2,
    collisionMask?: number,
  ): ReadonlyArray<PhysicsRaycastResult2D>
  RaycastSingle(
    startPoint: Vector2,
    endPoint: Vector2,
    collisionMask?: number,
  ): PhysicsRaycastResult2D
  GetRigidBody(point: Vector2, collisionMask?: number): RigidBody2D
  GetRigidBody(screenX: number, screenY: number, collisionMask?: number): RigidBody2D
  GetRigidBodies(aabb: Rect, collisionMask?: number): ReadonlyArray<RigidBody2D>
  IsUpdateEnabled(): boolean
  GetDrawShape(): boolean
  GetDrawJoint(): boolean
  GetDrawAabb(): boolean
  GetDrawPair(): boolean
  GetDrawCenterOfMass(): boolean
  GetAllowSleeping(): boolean
  GetWarmStarting(): boolean
  GetContinuousPhysics(): boolean
  GetSubStepping(): boolean
  GetAutoClearForces(): boolean
  GetGravity(): Vector2
  GetVelocityIterations(): number
  GetPositionIterations(): number
}
export declare const PhysicsWorld2D: {}
export interface Plane {
  normal: Vector3
  absNormal: Vector3
  d: number
  reflectionMatrix: Matrix3x4
  UP: Plane
  Define(v0: Vector3, v1: Vector3, v2: Vector3): undefined
  Define(normal: Vector3, point: Vector3): undefined
  Define(plane: Vector4): undefined
  Transform(transform: Matrix3): undefined
  Transform(transform: Matrix3x4): undefined
  Transform(transform: Matrix4): undefined
  Project(point: Vector3): Vector3
  Distance(point: Vector3): number
  Reflect(direction: Vector3): Vector3
  ReflectionMatrix(): Matrix3x4
  Transformed(transform: Matrix3): Plane
  Transformed(transform: Matrix3x4): Plane
  Transformed(transform: Matrix4): Plane
  ToVector4(): Vector4
}
export declare const Plane: {
  (plane: Plane): Plane
  (v0: Vector3, v1: Vector3, v2: Vector3): Plane
  (normal: Vector3, point: Vector3): Plane
  (plane: Vector4): Plane
  (): Plane
  'new'(plane: Plane): Plane
  'new'(plane: Plane): Plane
  'new'(v0: Vector3, v1: Vector3, v2: Vector3): Plane
  'new'(v0: Vector3, v1: Vector3, v2: Vector3): Plane
  'new'(normal: Vector3, point: Vector3): Plane
  'new'(normal: Vector3, point: Vector3): Plane
  'new'(plane: Vector4): Plane
  'new'(plane: Vector4): Plane
  'new'(): Plane
}
export interface Polyhedron {
  empty: boolean
  Define(box: BoundingBox): undefined
  Define(frustum: Frustum): undefined
  AddFace(v0: Vector3, v1: Vector3, v2: Vector3): undefined
  AddFace(v0: Vector3, v1: Vector3, v2: Vector3, v3: Vector3): undefined
  Clip(plane: Plane): undefined
  Clip(box: BoundingBox): undefined
  Clip(box: Frustum): undefined
  Clear(): undefined
  Transform(transform: Matrix3): undefined
  Transform(transform: Matrix3x4): undefined
  Transformed(transform: Matrix3): Polyhedron
  Transformed(transform: Matrix3x4): Polyhedron
  Empty(): boolean
}
export declare const Polyhedron: {
  (polyhedron: Polyhedron): Polyhedron
  (box: BoundingBox): Polyhedron
  (frustum: Frustum): Polyhedron
  (): Polyhedron
  'new'(polyhedron: Polyhedron): Polyhedron
  'new'(polyhedron: Polyhedron): Polyhedron
  'new'(box: BoundingBox): Polyhedron
  'new'(box: BoundingBox): Polyhedron
  'new'(frustum: Frustum): Polyhedron
  'new'(frustum: Frustum): Polyhedron
  'new'(): Polyhedron
}
export interface PrefabReference extends Omit<
  Component,
  | 'prefab'
  | 'prefabPath'
  | 'instanceNode'
  | 'SetPrefab'
  | 'GetPrefab'
  | 'GetPrefabPath'
  | 'GetInstanceNode'
  | 'Inline'
> {
  prefab: PrefabResource
  prefabPath: string
  instanceNode: Node
  SetPrefab(resourceName: string): undefined
  GetPrefab(): PrefabResource
  GetPrefabPath(): string
  GetInstanceNode(): Node
  Inline(): undefined
}
export declare const PrefabReference: {}
export interface PrefabResource extends Omit<Resource, 'GetRootElement' | 'GetXMLFile'> {
  GetRootElement(): XMLElement
  GetXMLFile(): XMLFile
}
export declare const PrefabResource: {}
export interface ProceduralGeometry extends Omit<
  RefCounted,
  | 'SetConvertHandedness'
  | 'SetDynamic'
  | 'SetShadowed'
  | 'SetGenerateTangents'
  | 'ApplyMatrix4'
  | 'ApplyQuaternion'
  | 'Translate'
  | 'Scale'
  | 'ComputeVertexNormals'
  | 'ScaleUVToMeters'
  | 'TransformUV'
  | 'Clone'
  | 'SetVertexColor'
  | 'MultiplyVertexColor'
  | 'SetBone'
  | 'ApplyNoiseColor'
  | 'ApplyGradientColor'
  | 'ApplyGrime'
  | 'Deform'
  | 'ToModel'
  | 'FillCustomGeometry'
  | 'GetVertexCount'
  | 'GetIndexCount'
  | 'GetGroupCount'
  | 'GetBoundingBox'
  | 'IsBaked'
> {
  SetConvertHandedness(enable: boolean): undefined
  SetDynamic(enable: boolean): undefined
  SetShadowed(enable: boolean): undefined
  SetGenerateTangents(enable: boolean): undefined
  ApplyMatrix4(matrix: Matrix3x4): ProceduralGeometry
  ApplyQuaternion(rotation: Quaternion): ProceduralGeometry
  Translate(x: number, y: number, z: number): ProceduralGeometry
  Scale(x: number, y: number, z: number): ProceduralGeometry
  ComputeVertexNormals(weldPositions?: boolean): ProceduralGeometry
  ScaleUVToMeters(meters?: number): ProceduralGeometry
  TransformUV(scale: Vector2, offset?: Vector2): ProceduralGeometry
  Clone(): ProceduralGeometry
  SetVertexColor(color: Color): ProceduralGeometry
  MultiplyVertexColor(color: Color): ProceduralGeometry
  SetBone(boneIndex: number): ProceduralGeometry
  ApplyNoiseColor(params?: {
    scale?: number | Vector3
    base?: number
    range?: number
    seed?: number
  }): ProceduralGeometry
  ApplyGradientColor(params?: {
    axis?: Vector3
    from?: number
    to?: number
    colorFrom?: Color
    colorTo?: Color
  }): ProceduralGeometry
  ApplyGrime(params?: {
    strength?: number
    seed?: number
    largeScale?: number
    largeAmount?: number
    smallScale?: number
    smallAmount?: number
    upFacingAmount?: number
    groundHeight?: number
    groundDarken?: number
    groundTint?: Color
  }): ProceduralGeometry
  Deform(
    fn: (
      x: number,
      y: number,
      z: number,
    ) => [number | Vector3, number | undefined, number | undefined],
  ): ProceduralGeometry
  ToModel(skeleton?: Skeleton): Model
  FillCustomGeometry(geometry: CustomGeometry): boolean
  GetVertexCount(): number
  GetIndexCount(): number
  GetGroupCount(): number
  GetBoundingBox(): BoundingBox
  IsBaked(): boolean
}
export declare const ProceduralGeometry: {}
export declare function PlaneGeometry(
  width?: number,
  height?: number,
  widthSegments?: number,
  heightSegments?: number,
): ProceduralGeometry
export declare function BoxGeometry(
  width?: number,
  height?: number,
  depth?: number,
  widthSegments?: number,
  heightSegments?: number,
  depthSegments?: number,
): ProceduralGeometry
export declare function SphereGeometry(
  radius?: number,
  widthSegments?: number,
  heightSegments?: number,
  phiStart?: number,
  phiLength?: number,
  thetaStart?: number,
  thetaLength?: number,
): ProceduralGeometry
export declare function CylinderGeometry(
  radiusTop?: number,
  radiusBottom?: number,
  height?: number,
  radialSegments?: number,
  heightSegments?: number,
  openEnded?: boolean,
  thetaStart?: number,
  thetaLength?: number,
): ProceduralGeometry
export declare function ConeGeometry(
  radius?: number,
  height?: number,
  radialSegments?: number,
  heightSegments?: number,
  openEnded?: boolean,
  thetaStart?: number,
  thetaLength?: number,
): ProceduralGeometry
export declare function CircleGeometry(
  radius?: number,
  segments?: number,
  thetaStart?: number,
  thetaLength?: number,
): ProceduralGeometry
export declare function RingGeometry(
  innerRadius?: number,
  outerRadius?: number,
  thetaSegments?: number,
  phiSegments?: number,
  thetaStart?: number,
  thetaLength?: number,
): ProceduralGeometry
export declare function TorusGeometry(
  radius?: number,
  tube?: number,
  radialSegments?: number,
  tubularSegments?: number,
  arc?: number,
): ProceduralGeometry
export declare function TetrahedronGeometry(radius?: number, detail?: number): ProceduralGeometry
export declare function OctahedronGeometry(radius?: number, detail?: number): ProceduralGeometry
export declare function IcosahedronGeometry(radius?: number, detail?: number): ProceduralGeometry
export declare function DodecahedronGeometry(radius?: number, detail?: number): ProceduralGeometry
export declare function PolyhedronGeometry(
  vertices: ReadonlyArray<number>,
  indices: ReadonlyArray<number>,
  radius?: number,
  detail?: number,
): ProceduralGeometry
export declare function ParametricGeometry(
  func: number | string,
  slices?: number,
  stacks?: number,
): ProceduralGeometry
export declare function WireframeGeometry(geometry: ProceduralGeometry): ProceduralGeometry
export declare function EdgesGeometry(
  geometry: ProceduralGeometry,
  thresholdAngle?: number,
): ProceduralGeometry
export declare function BoxLineGeometry(
  width?: number,
  height?: number,
  depth?: number,
  widthSegments?: number,
  heightSegments?: number,
  depthSegments?: number,
): ProceduralGeometry
export declare function TorusKnotGeometry(
  radius?: number,
  tube?: number,
  tubularSegments?: number,
  radialSegments?: number,
  p?: number,
  q?: number,
): ProceduralGeometry
export declare function LatheGeometry(
  points: ReadonlyArray<Vector2>,
  segments?: number,
  phiStart?: number,
  phiLength?: number,
): ProceduralGeometry
export declare function TubeGeometry(
  points: ReadonlyArray<Vector3>,
  tubularSegments?: number,
  radius?: number,
  radialSegments?: number,
  closed?: boolean,
): ProceduralGeometry
export declare function CapsuleGeometry(
  radius?: number,
  height?: number,
  capSegments?: number,
  radialSegments?: number,
  heightSegments?: number,
): ProceduralGeometry
export declare function RoundedBoxGeometry(
  width?: number,
  height?: number,
  depth?: number,
  segments?: number,
  radius?: number,
): ProceduralGeometry
export declare function ConvexGeometry(points: ReadonlyArray<Vector3>): ProceduralGeometry
export declare function LoftGeometry(
  sections: ReadonlyArray<ReadonlyArray<Vector3>>,
  closedSections?: boolean,
): ProceduralGeometry
export declare function ShapeGeometry(contour: ReadonlyArray<Vector2>): ProceduralGeometry
export declare function ExtrudeGeometry(
  contour: ReadonlyArray<Vector2>,
  depth?: number,
): ProceduralGeometry
export declare function DecalGeometry(
  mesh: ProceduralGeometry,
  position: Vector3,
  orientation: Quaternion,
  size: Vector3,
): ProceduralGeometry
export declare function TeapotGeometry(
  size?: number,
  segments?: number,
  bottom?: boolean,
  lid?: boolean,
  body?: boolean,
  fitLid?: boolean,
  blinn?: boolean,
): ProceduralGeometry
export declare function ChamferBoxGeometry(
  width?: number,
  height?: number,
  depth?: number,
  chamfer?: number,
): ProceduralGeometry
export declare function MergeGeometries(
  geometries: ReadonlyArray<ProceduralGeometry>,
  useGroups?: boolean,
): ProceduralGeometry | undefined
export declare function MergeVertices(
  geometry: ProceduralGeometry,
  tolerance?: number,
): ProceduralGeometry
export declare function ToCreasedNormals(
  geometry: ProceduralGeometry,
  creaseAngle?: number,
): ProceduralGeometry
export interface ProceduralSky extends Omit<
  Component,
  | 'skyTopColor'
  | 'skyHorizonColor'
  | 'skyCurve'
  | 'skyEnergy'
  | 'groundBottomColor'
  | 'groundHorizonColor'
  | 'groundCurve'
  | 'groundEnergy'
  | 'sunAngleMax'
  | 'sunCurve'
  | 'sunDiskSize'
  | 'sunEnergy'
  | 'exposure'
  | 'sunLight'
  | 'skybox'
  | 'material'
  | 'SetSkyTopColor'
  | 'SetSkyHorizonColor'
  | 'SetSkyCurve'
  | 'SetSkyEnergy'
  | 'SetGroundBottomColor'
  | 'SetGroundHorizonColor'
  | 'SetGroundCurve'
  | 'SetGroundEnergy'
  | 'SetSunAngleMax'
  | 'SetSunCurve'
  | 'SetSunDiskSize'
  | 'SetSunEnergy'
  | 'SetExposure'
  | 'SetSunLight'
  | 'GetSkyTopColor'
  | 'GetSkyHorizonColor'
  | 'GetSkyCurve'
  | 'GetSkyEnergy'
  | 'GetGroundBottomColor'
  | 'GetGroundHorizonColor'
  | 'GetGroundCurve'
  | 'GetGroundEnergy'
  | 'GetSunAngleMax'
  | 'GetSunCurve'
  | 'GetSunDiskSize'
  | 'GetSunEnergy'
  | 'GetExposure'
  | 'GetSunLight'
  | 'GetSkybox'
  | 'GetMaterial'
> {
  skyTopColor: Color
  skyHorizonColor: Color
  skyCurve: number
  skyEnergy: number
  groundBottomColor: Color
  groundHorizonColor: Color
  groundCurve: number
  groundEnergy: number
  sunAngleMax: number
  sunCurve: number
  sunDiskSize: number
  sunEnergy: number
  exposure: number
  sunLight: Light
  skybox: Skybox
  material: Material
  SetSkyTopColor(color: Color): undefined
  SetSkyHorizonColor(color: Color): undefined
  SetSkyCurve(curve: number): undefined
  SetSkyEnergy(energy: number): undefined
  SetGroundBottomColor(color: Color): undefined
  SetGroundHorizonColor(color: Color): undefined
  SetGroundCurve(curve: number): undefined
  SetGroundEnergy(energy: number): undefined
  SetSunAngleMax(degrees: number): undefined
  SetSunCurve(curve: number): undefined
  SetSunDiskSize(degrees: number): undefined
  SetSunEnergy(energy: number): undefined
  SetExposure(exposure: number): undefined
  SetSunLight(light: Light | undefined): undefined
  GetSkyTopColor(): Color
  GetSkyHorizonColor(): Color
  GetSkyCurve(): number
  GetSkyEnergy(): number
  GetGroundBottomColor(): Color
  GetGroundHorizonColor(): Color
  GetGroundCurve(): number
  GetGroundEnergy(): number
  GetSunAngleMax(): number
  GetSunCurve(): number
  GetSunDiskSize(): number
  GetSunEnergy(): number
  GetExposure(): number
  GetSunLight(): Light
  GetSkybox(): Skybox
  GetMaterial(): Material
}
export declare const ProceduralSky: {}
export declare function ErrorDialog(title: string, message: string): undefined
export declare function ErrorExit(message?: string, exitCode?: number): undefined
export declare function OpenConsoleWindow(): undefined
export declare function PrintLine(str: string, error?: boolean): undefined
export declare function PrintLine(str: string, error?: boolean): undefined
export declare function GetArguments(): ReadonlyArray<string>
export declare function GetConsoleInput(): string
export declare function GetPlatform(): string
export declare function GetNativePlatform(): string
export declare function GetNumPhysicalCPUs(): number
export declare function GetNumLogicalCPUs(): number
export declare function SetMiniDumpDir(pathName: string): undefined
export declare function GetMiniDumpDir(): string
export declare function GetTotalMemory(): number
export declare function GetLoginName(): string
export declare function GetHostName(): string
export declare function GetOSVersion(): string
export interface ProgressBar extends Omit<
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
export declare const ProgressBar: { (): ProgressBar; 'new'(): ProgressBar }
export interface Quaternion {
  // @operator eq(Quaternion): boolean
  // @operator add(Quaternion): Quaternion
  // @operator unm: Quaternion
  // @operator sub(Quaternion): Quaternion
  // @operator mul(number): Quaternion
  // @operator mul(Quaternion): Quaternion
  // @operator mul(Vector3): Vector3
  w: number
  x: number
  y: number
  z: number
  lengthSquared: number
  normalized: Quaternion
  conjugate: Quaternion
  eulerAngles: Vector3
  yawAngle: number
  pitchAngle: number
  rollAngle: number
  axis: Vector3
  angle: number
  rotationMatrix: Matrix3
  IDENTITY: Quaternion
  FromAngleAxis(angle: number, axis: Vector3): undefined
  FromEulerAngles(x: number, y: number, z: number): undefined
  FromRotationTo(start: Vector3, end_1: Vector3): undefined
  FromAxes(xAxis: Vector3, yAxis: Vector3, zAxis: Vector3): undefined
  FromRotationMatrix(matrix: Matrix3): undefined
  FromLookRotation(direction: Vector3, up?: Vector3): boolean
  Normalize(): undefined
  Normalized(): Quaternion
  Inverse(): Quaternion
  LengthSquared(): number
  DotProduct(rhs: Quaternion): number
  Equals(rhs: Quaternion): boolean
  IsNaN(): boolean
  Conjugate(): Quaternion
  EulerAngles(): Vector3
  YawAngle(): number
  PitchAngle(): number
  RollAngle(): number
  Axis(): Vector3
  Angle(): number
  RotationMatrix(): Matrix3
  Slerp(rhs: Quaternion, t: number): Quaternion
  Nlerp(rhs: Quaternion, t: number, shortestPath: boolean): Quaternion
  ToString(): string
}
export declare const Quaternion: {
  (quat: Quaternion): Quaternion
  (w: number, x: number, y: number, z: number): Quaternion
  (angle: number, axis: Vector3): Quaternion
  (angle: number): Quaternion
  (x: number, y: number, z: number): Quaternion
  (start: Vector3, end: Vector3): Quaternion
  (xAxis: Vector3, yAxis: Vector3, zAxis: Vector3): Quaternion
  (matrix: Matrix3): Quaternion
  (): Quaternion
  'new'(quat: Quaternion): Quaternion
  'new'(quat: Quaternion): Quaternion
  'new'(w: number, x: number, y: number, z: number): Quaternion
  'new'(w: number, x: number, y: number, z: number): Quaternion
  'new'(angle: number, axis: Vector3): Quaternion
  'new'(angle: number, axis: Vector3): Quaternion
  'new'(angle: number): Quaternion
  'new'(angle: number): Quaternion
  'new'(x: number, y: number, z: number): Quaternion
  'new'(x: number, y: number, z: number): Quaternion
  'new'(start: Vector3, end: Vector3): Quaternion
  'new'(start: Vector3, end: Vector3): Quaternion
  'new'(xAxis: Vector3, yAxis: Vector3, zAxis: Vector3): Quaternion
  'new'(xAxis: Vector3, yAxis: Vector3, zAxis: Vector3): Quaternion
  'new'(matrix: Matrix3): Quaternion
  'new'(matrix: Matrix3): Quaternion
  'new'(): Quaternion
}
export declare function SetRandomSeed(seed: number): undefined
export declare function GetRandomSeed(): number
export declare function Rand(): number
export declare function RandStandardNormal(): number
export interface RandomGenerator {
  SetSeed(seed: number): undefined
  GetState(): number
  SetState(state: number): undefined
  NextUInt(): number
  Next(): number
  Range(min: number, max: number): number
  RangeInt(min: number, max: number): number
  Normal(mean?: number, stddev?: number): number
  Hash(text: string): number
}
export declare const RandomGenerator: {
  (seed?: number): RandomGenerator
  (): RandomGenerator
  'new'(seed?: number): RandomGenerator
  'new'(seed?: number): RandomGenerator
  'new'(): RandomGenerator
}
export interface Ray {
  // @operator eq(Ray): boolean
  origin: Vector3
  direction: Vector3
  Define(origin: Vector3, direction: Vector3): undefined
  Project(point: Vector3): Vector3
  Distance(point: Vector3): number
  ClosestPoint(ray: Ray): Vector3
  HitDistance(plane: Plane): number
  HitDistance(box: BoundingBox): number
  HitDistance(frustum: Frustum, solidInside?: boolean): number
  HitDistance(sphere: Sphere): number
  HitDistance(v0: Vector3, v1: Vector3, v2: Vector3): number
  Transformed(transform: Matrix3x4): Ray
}
export declare const Ray: {
  (origin: Vector3, direction: Vector3): Ray
  (ray: Ray): Ray
  (): Ray
  'new'(origin: Vector3, direction: Vector3): Ray
  'new'(origin: Vector3, direction: Vector3): Ray
  'new'(ray: Ray): Ray
  'new'(ray: Ray): Ray
  'new'(): Ray
}
export interface RaycastVehicle extends Omit<
  LogicComponent,
  | 'RIGHT_UP_FORWARD'
  | 'RIGHT_FORWARD_UP'
  | 'UP_FORWARD_RIGHT'
  | 'UP_RIGHT_FORWARD'
  | 'FORWARD_RIGHT_UP'
  | 'FORWARD_UP_RIGHT'
  | 'RegisterObject'
  | 'ApplyAttributes'
  | 'AddWheel'
  | 'ResetSuspension'
  | 'UpdateWheelTransform'
  | 'SetSteeringValue'
  | 'SetWheelSuspensionStiffness'
  | 'SetWheelDampingRelaxation'
  | 'SetWheelDampingCompression'
  | 'SetWheelFrictionSlip'
  | 'SetWheelRollInfluence'
  | 'SetEngineForce'
  | 'SetBrake'
  | 'SetWheelRadius'
  | 'ResetWheels'
  | 'SetWheelRestLength'
  | 'SetWheelSkidInfo'
  | 'WheelIsGrounded'
  | 'SetMaxSuspensionTravel'
  | 'SetWheelDirection'
  | 'SetWheelAxle'
  | 'SetMaxSideSlipSpeed'
  | 'SetWheelSkidInfoCumulative'
  | 'SetInAirRPM'
  | 'SetCoordinateSystem'
  | 'Init'
  | 'GetWheelPosition'
  | 'GetWheelRotation'
  | 'GetWheelConnectionPoint'
  | 'GetNumWheels'
  | 'GetSteeringValue'
  | 'GetWheelSuspensionStiffness'
  | 'GetWheelDampingRelaxation'
  | 'GetWheelDampingCompression'
  | 'GetWheelFrictionSlip'
  | 'GetWheelRollInfluence'
  | 'GetEngineForce'
  | 'GetBrake'
  | 'GetWheelRadius'
  | 'GetWheelRestLength'
  | 'GetWheelSkidInfo'
  | 'GetMaxSuspensionTravel'
  | 'GetWheelSideSlipSpeed'
  | 'GetMaxSideSlipSpeed'
  | 'GetWheelSkidInfoCumulative'
  | 'GetWheelDirection'
  | 'IsFrontWheel'
  | 'GetWheelAxle'
  | 'GetContactPosition'
  | 'GetContactNormal'
  | 'GetInAirRPM'
  | 'GetCoordinateSystem'
> {
  RIGHT_UP_FORWARD: IntVector3
  RIGHT_FORWARD_UP: IntVector3
  UP_FORWARD_RIGHT: IntVector3
  UP_RIGHT_FORWARD: IntVector3
  FORWARD_RIGHT_UP: IntVector3
  FORWARD_UP_RIGHT: IntVector3
  RegisterObject(context: Context): undefined
  ApplyAttributes(): undefined
  AddWheel(
    wheelNode: Node,
    wheelDirection: Vector3,
    wheelAxle: Vector3,
    restLength: number,
    wheelRadius: number,
    frontWheel: boolean,
  ): undefined
  ResetSuspension(): undefined
  UpdateWheelTransform(wheel: number, interpolated: boolean): undefined
  SetSteeringValue(wheel: number, steeringValue: number): undefined
  SetWheelSuspensionStiffness(wheel: number, stiffness: number): undefined
  SetWheelDampingRelaxation(wheel: number, damping: number): undefined
  SetWheelDampingCompression(wheel: number, compression: number): undefined
  SetWheelFrictionSlip(wheel: number, slip: number): undefined
  SetWheelRollInfluence(wheel: number, rollInfluence: number): undefined
  SetEngineForce(wheel: number, force: number): undefined
  SetBrake(wheel: number, force: number): undefined
  SetWheelRadius(wheel: number, wheelRadius: number): undefined
  ResetWheels(): undefined
  SetWheelRestLength(wheel: number, length: number): undefined
  SetWheelSkidInfo(wheel: number, factor: number): undefined
  WheelIsGrounded(wheel: number): boolean
  SetMaxSuspensionTravel(wheel: number, maxSuspensionTravel: number): undefined
  SetWheelDirection(wheel: number, direction: Vector3): undefined
  SetWheelAxle(wheel: number, axle: Vector3): undefined
  SetMaxSideSlipSpeed(speed: number): undefined
  SetWheelSkidInfoCumulative(wheel: number, skid: number): undefined
  SetInAirRPM(rpm: number): undefined
  SetCoordinateSystem(coordinateSystem?: IntVector3): undefined
  Init(): undefined
  GetWheelPosition(wheel: number): Vector3
  GetWheelRotation(wheel: number): Quaternion
  GetWheelConnectionPoint(wheel: number): Vector3
  GetNumWheels(): number
  GetSteeringValue(wheel: number): number
  GetWheelSuspensionStiffness(wheel: number): number
  GetWheelDampingRelaxation(wheel: number): number
  GetWheelDampingCompression(wheel: number): number
  GetWheelFrictionSlip(wheel: number): number
  GetWheelRollInfluence(wheel: number): number
  GetEngineForce(wheel: number): number
  GetBrake(wheel: number): number
  GetWheelRadius(wheel: number): number
  GetWheelRestLength(wheel: number): number
  GetWheelSkidInfo(wheel: number): number
  GetMaxSuspensionTravel(wheel: number): number
  GetWheelSideSlipSpeed(wheel: number): number
  GetMaxSideSlipSpeed(): number
  GetWheelSkidInfoCumulative(wheel: number): number
  GetWheelDirection(wheel: number): Vector3
  IsFrontWheel(wheel: number): boolean
  GetWheelAxle(wheel: number): Vector3
  GetContactPosition(wheel: number): Vector3
  GetContactNormal(wheel: number): Vector3
  GetInAirRPM(): number
  GetCoordinateSystem(): IntVector3
}
export declare const RaycastVehicle: { (): RaycastVehicle; 'new'(): RaycastVehicle }
export interface Rect {
  // @operator eq(Rect): boolean
  min: Vector2
  max: Vector2
  FULL: Rect
  POSITIVE: Rect
  ZERO: Rect
  center: Vector2
  size: Vector2
  halfSize: Vector2
  Define(rect: Rect): undefined
  Define(min: Vector2, max: Vector2): undefined
  Define(point: Vector2): undefined
  Merge(point: Vector2): undefined
  Merge(rect: Rect): undefined
  Clear(): undefined
  Clip(rect: Rect): undefined
  Defined(): boolean
  Center(): Vector2
  Size(): Vector2
  HalfSize(): Vector2
  Equals(rhs: Rect): boolean
  IsInside(point: Vector2): Intersection
  IsInside(rect: Rect): Intersection
  ToVector4(): Vector4
  ToString(): string
}
export declare const Rect: {
  (rect: Rect): Rect
  (min: Vector2, max: Vector2): Rect
  (left: number, top: number, right: number, bottom: number): Rect
  (vector: Vector4): Rect
  (): Rect
  'new'(rect: Rect): Rect
  'new'(rect: Rect): Rect
  'new'(min: Vector2, max: Vector2): Rect
  'new'(min: Vector2, max: Vector2): Rect
  'new'(left: number, top: number, right: number, bottom: number): Rect
  'new'(left: number, top: number, right: number, bottom: number): Rect
  'new'(vector: Vector4): Rect
  'new'(vector: Vector4): Rect
  'new'(): Rect
}
export interface IntRect {
  // @operator eq(IntRect): boolean
  left: number
  top: number
  right: number
  bottom: number
  ZERO: IntRect
  size: IntVector2
  width: number
  height: number
  Size(): IntVector2
  Width(): number
  Height(): number
  IsInside(point: IntVector2): Intersection
  Clip(rect: IntRect): undefined
  Merge(rect: IntRect): undefined
}
export declare const IntRect: {
  (left: number, top: number, right: number, bottom: number): IntRect
  (min: IntVector2, max: IntVector2): IntRect
  (): IntRect
  'new'(left: number, top: number, right: number, bottom: number): IntRect
  'new'(left: number, top: number, right: number, bottom: number): IntRect
  'new'(min: IntVector2, max: IntVector2): IntRect
  'new'(min: IntVector2, max: IntVector2): IntRect
  'new'(): IntRect
}
export type RenderCommandType = number
export declare const CMD_NONE: RenderCommandType
export declare const CMD_CLEAR: RenderCommandType
export declare const CMD_SCENEPASS: RenderCommandType
export declare const CMD_QUAD: RenderCommandType
export declare const CMD_FORWARDLIGHTS: RenderCommandType
export declare const CMD_LIGHTVOLUMES: RenderCommandType
export declare const CMD_RENDERUI: RenderCommandType
export declare const CMD_SENDEVENT: RenderCommandType
export declare const CMD_GBUFFERPOSTPROCESS: RenderCommandType
export declare const CMD_VOLUMETRIC_CLOUD: RenderCommandType
export declare const CMD_VOLUMETRIC_CLOUD_SHADOW: RenderCommandType
export declare const CMD_VOLUMETRIC_CLOUD_TEMPORAL: RenderCommandType
export declare const CMD_VOLUMETRIC_CLOUD_SKY_AO: RenderCommandType
export declare const CMD_SKY_ATMOSPHERE: RenderCommandType
export declare const CMD_SKY_ATMOSPHERE_VIEW: RenderCommandType
export declare const CMD_LIGHT_FUNCTION: RenderCommandType
export declare const CMD_VOLUMETRIC_CLOUD_COMPOSE: RenderCommandType
export type RenderCommandSortMode = number
export declare const SORT_FRONTTOBACK: RenderCommandSortMode
export declare const SORT_BACKTOFRONT: RenderCommandSortMode
export type RenderCommandRole = number
export declare const RP_ROLE_NONE: RenderCommandRole
export declare const RP_ROLE_TAA_RESOLVE: RenderCommandRole
export declare const RP_ROLE_CAMERA_MOTION: RenderCommandRole
export declare const RP_ROLE_OBJECT_MOTION: RenderCommandRole
export declare const RP_ROLE_COMPUTE_SSAO: RenderCommandRole
export declare const RP_ROLE_VDM_DEPTH: RenderCommandRole
export declare const RP_ROLE_GBUFFER: RenderCommandRole
export declare const RP_ROLE_SCENE_DEPTH_HISTORY: RenderCommandRole
export declare const RP_ROLE_WATERLINE: RenderCommandRole
export declare const RP_ROLE_REFLECTION_HISTORY: RenderCommandRole
export type TemporalShadowContract = number
export declare const TEMPORAL_SHADOW_CONTRACT_NONE: TemporalShadowContract
export declare const TEMPORAL_SHADOW_CONTRACT_DEFERRED_V1: TemporalShadowContract
export type RenderPathInputType = number
export declare const RP_INPUT_TEXTURE: RenderPathInputType
export declare const RP_INPUT_TEXTURE2D: RenderPathInputType
export declare const RP_INPUT_TEXTURE3D: RenderPathInputType
export declare const RP_INPUT_TEXTURECUBE: RenderPathInputType
export declare const RP_INPUT_TEXTURE2DARRAY: RenderPathInputType
export type RenderTargetSizeMode = number
export declare const SIZE_ABSOLUTE: RenderTargetSizeMode
export declare const SIZE_VIEWPORTDIVISOR: RenderTargetSizeMode
export declare const SIZE_VIEWPORTMULTIPLIER: RenderTargetSizeMode
export interface RenderTargetInfo {
  name: string
  tag: string
  format: number
  size: Vector2
  sizeMode: RenderTargetSizeMode
  multiSample: number
  autoResolve: boolean
  enabled: boolean
  cubemap: boolean
  filtered: boolean
  sRGB: boolean
  persistent: boolean
  roundUpSize: boolean
  Load(element: XMLElement): undefined
}
export declare const RenderTargetInfo: { (): RenderTargetInfo; 'new'(): RenderTargetInfo }
export interface RenderPathCommand {
  tag: string
  type: RenderCommandType
  role: RenderCommandRole
  temporalShadowContract: TemporalShadowContract
  resolveDepth: boolean
  sortMode: RenderCommandSortMode
  pass: string
  metadata: string
  vertexShaderName: string
  pixelShaderName: string
  vertexShaderDefines: string
  pixelShaderDefines: string
  clearFlags: number
  clearColor: Color
  clearDepth: number
  clearStencil: number
  blendMode: BlendMode
  enabled: boolean
  useFogColor: boolean
  markToStencil: boolean
  useLitBase: boolean
  vertexLights: boolean
  eventName: string
  Load(element: XMLElement): undefined
  SetTextureName(unit: TextureUnit, name: string): undefined
  SetBuiltinTexture(unit: TextureUnit, texture: BuiltinTexture): undefined
  SetInput(
    semantic: string,
    name: string,
    type?: RenderPathInputType,
    optional?: boolean,
  ): undefined
  RemoveInput(semantic: string): undefined
  SetConditionalShaderDefines(condition: string, vsDefines: string, psDefines: string): undefined
  SetShaderParameter(name: string, value: VariantInput): undefined
  RemoveShaderParameter(name: string): undefined
  SetNumOutputs(num: number): undefined
  SetOutput(index: number, name: string, face: CubeMapFace): undefined
  SetOutputName(index: number, name: string): undefined
  SetOutputFace(index: number, face: CubeMapFace): undefined
  SetDepthStencilName(name: string): undefined
  GetTextureName(unit: TextureUnit): string
  GetBuiltinTexture(unit: TextureUnit): BuiltinTexture
  GetShaderParameter(name: string): Variant
  GetNumOutputs(): number
  GetOutputName(index: number): string
  GetOutputFace(index: number): CubeMapFace
  GetDepthStencilName(): string
}
export declare const RenderPathCommand: { (): RenderPathCommand; 'new'(): RenderPathCommand }
export interface RenderPath {
  Clone(): RenderPath
  Load(file: XMLFile): boolean
  Append(file: XMLFile): boolean
  SetEnabled(tag: string, active: boolean): undefined
  IsEnabled(tag: string): boolean
  IsAdded(tag: string): boolean
  ToggleEnabled(tag: string): undefined
  SetRenderTarget(index: number, info: RenderTargetInfo): undefined
  AddRenderTarget(info: RenderTargetInfo): undefined
  RemoveRenderTarget(name: string): undefined
  RemoveRenderTarget(index: number): undefined
  RemoveRenderTargets(tag: string): undefined
  SetCommand(index: number, command: RenderPathCommand): undefined
  AddCommand(command: RenderPathCommand): undefined
  InsertCommand(index: number, command: RenderPathCommand): undefined
  RemoveCommand(index: number): undefined
  RemoveCommands(tag: string): undefined
  SetShaderParameter(name: string, value: VariantInput): undefined
  GetNumRenderTargets(): number
  GetNumCommands(): number
  GetCommand(index: number): RenderPathCommand
  GetShaderParameter(name: string): Variant
}
export declare const RenderPath: {}
export interface RenderSurface {
  parentTexture: Texture
  width: number
  height: number
  usage: TextureUsage
  numViewports: number
  updateMode: RenderSurfaceUpdateMode
  linkedRenderTarget: RenderSurface
  linkedDepthStencil: RenderSurface
  resolveDirty: boolean
  SetNumViewports(num: number): undefined
  SetViewport(index: number, viewport: Viewport): undefined
  SetUpdateMode(mode: RenderSurfaceUpdateMode): undefined
  SetLinkedRenderTarget(renderTarget: RenderSurface): undefined
  SetLinkedDepthStencil(depthStencil: RenderSurface): undefined
  QueueUpdate(): undefined
  Release(): undefined
  GetParentTexture(): Texture
  GetWidth(): number
  GetHeight(): number
  GetUsage(): TextureUsage
  GetNumViewports(): number
  GetViewport(index: number): Viewport
  GetUpdateMode(): RenderSurfaceUpdateMode
  GetLinkedRenderTarget(): RenderSurface
  GetLinkedDepthStencil(): RenderSurface
  IsResolveDirty(): boolean
}
export declare const RenderSurface: {
  (parentTexture: Texture): RenderSurface
  (): RenderSurface
  'new'(parentTexture: Texture): RenderSurface
  'new'(parentTexture: Texture): RenderSurface
  'new'(): RenderSurface
}
export interface Renderer {
  numViewports: number
  defaultRenderPath: RenderPath
  defaultTechnique: Technique
  hdrRendering: boolean
  specularLighting: boolean
  drawShadows: boolean
  textureAnisotropy: number
  textureFilterMode: TextureFilterMode
  textureQuality: MaterialQuality
  materialQuality: MaterialQuality
  shadowMapSize: number
  shadowQuality: ShadowQuality
  shadowPCFSamples: number
  shadowSoftness: number
  vsmMultiSample: number
  reuseShadowMaps: boolean
  temporalShadows: boolean
  temporalShadowMaxAtlases: number
  temporalShadowMaxBytes: number
  temporalShadowFarUpdates: number
  maxShadowMaps: number
  dynamicInstancing: boolean
  numExtraInstancingBufferElements: number
  minInstances: number
  maxSortedInstances: number
  maxOccluderTriangles: number
  occlusionBufferSize: number
  occluderSizeThreshold: number
  threadedOcclusion: boolean
  mobileShadowBiasMul: number
  mobileShadowBiasAdd: number
  mobileNormalOffsetMul: number
  numViews: number
  numPrimitives: number
  numBatches: number
  defaultZone: Zone
  defaultMaterial: Material
  defaultLightRamp: Texture2D
  defaultLightSpot: Texture2D
  DumpSkyAtmosphereLuts(scene: Scene, pathPrefix: string): boolean
  SetNumViewports(num: number): undefined
  SetViewport(index: number, viewport: Viewport): undefined
  SetDefaultRenderPath(renderPath: RenderPath): undefined
  SetDefaultRenderPath(file: XMLFile): undefined
  SetDefaultTechnique(technique: Technique): undefined
  SetHDRRendering(enable: boolean): undefined
  SetMaxRenderShortSide(pixels: number): undefined
  GetMaxRenderShortSide(): number
  SetSpecularLighting(enable: boolean): undefined
  SetTextureAnisotropy(level: number): undefined
  SetTextureFilterMode(mode: TextureFilterMode): undefined
  SetTextureQuality(quality: MaterialQuality): undefined
  SetMaterialQuality(quality: MaterialQuality): undefined
  SetDrawShadows(enable: boolean): undefined
  SetClusterLocalShadowsEnabled(enable: boolean): undefined
  SetClusterLocalShadowCacheEnabled(enable: boolean): undefined
  SetClusterLocalShadowMaxLights(maxLights: number): undefined
  SetClusterLocalShadowMaxFaces(maxFaces: number): undefined
  SetShadowMapSize(size: number): undefined
  SetShadowQuality(quality: ShadowQuality): undefined
  SetShadowPCFSamples(samples: number): undefined
  SetShadowCascadeLayout(layout: ShadowCascadeLayout): undefined
  GetShadowCascadeLayout(): ShadowCascadeLayout
  GetMaxShadowCascades(): number
  SetShadowSoftness(shadowSoftness: number): undefined
  SetVSMShadowParameters(minVariance: number, lightBleedingReduction: number): undefined
  SetVSMMultiSample(multiSample: number): undefined
  SetReuseShadowMaps(enable: boolean): undefined
  SetTemporalShadows(enable: boolean): undefined
  GetTemporalShadows(): boolean
  SetTemporalShadowMaxAtlases(count: number): undefined
  GetTemporalShadowMaxAtlases(): number
  SetTemporalShadowMaxBytes(bytes: number): undefined
  GetTemporalShadowMaxBytes(): number
  GetNumTemporalShadowAtlases(): number
  GetTemporalShadowMemoryUse(): number
  GetTemporalShadowStatistics(): Vector4
  GetTemporalShadowDirtyStatistics(): Vector4
  SetTemporalShadowFarUpdates(count: number): undefined
  GetTemporalShadowFarUpdates(): number
  SetTemporalShadowForcedUpdateMask(mask: number): undefined
  GetTemporalShadowForcedUpdateMask(): number
  SetTemporalShadowStaticCache(enable: boolean): undefined
  GetTemporalShadowStaticCache(): boolean
  GetTemporalShadowStaticCacheStatistics(): Vector4
  GetTemporalShadowStaticScrollStatistics(): Vector4
  GetTemporalShadowStaticRepairStatistics(): Vector4
  GetTemporalShadowHardReasonStatistics(): Vector4
  SetTemporalShadowFilter(enable: boolean): undefined
  GetTemporalShadowFilter(): boolean
  SetTemporalShadowHistoryBytes(bytes: number): undefined
  GetTemporalShadowHistoryBytes(): number
  GetTemporalShadowFilterStatistics(): Vector4
  SetMaxShadowMaps(shadowMaps: number): undefined
  SetDynamicInstancing(enable: boolean): undefined
  SetNumExtraInstancingBufferElements(elements: number): undefined
  SetMinInstances(instances: number): undefined
  SetMaxSortedInstances(instances: number): undefined
  SetMaxOccluderTriangles(triangles: number): undefined
  SetOcclusionBufferSize(size: number): undefined
  SetOccluderSizeThreshold(screenSize: number): undefined
  SetThreadedOcclusion(enable: boolean): undefined
  SetMobileShadowBiasMul(mul: number): undefined
  SetMobileShadowBiasAdd(add: number): undefined
  SetMobileNormalOffsetMul(mul: number): undefined
  SetVolumetricFogFroxelEnabled(enable: boolean): undefined
  SetWaterMediumHalfResolution(enable: boolean): undefined
  SetVolumetricFogConservativeDepthEnabled(enable: boolean): undefined
  SetVolumetricFogDebugMode(mode: number): undefined
  SetVolumetricFogGridPixelSize(pixels: number): undefined
  SetVolumetricFogGridSizeZ(slices: number): undefined
  SetVolumetricFogQuality(quality: VolumetricFogQuality): undefined
  SetVolumetricFogHistoryWeight(weight: number): undefined
  SetVolumetricFogLightSoftFading(value: number): undefined
  ReloadShaders(): undefined
  GetNumViewports(): number
  GetViewport(index: number): Viewport
  GetViewportForScene(scene: Scene, index: number): Viewport
  GetDefaultRenderPath(): RenderPath
  GetDefaultTechnique(): Technique
  GetHDRRendering(): boolean
  GetSpecularLighting(): boolean
  GetDrawShadows(): boolean
  GetClusterLocalShadowsEnabled(): boolean
  GetClusterLocalShadowCacheEnabled(): boolean
  GetClusterLocalShadowMaxLights(): number
  GetClusterLocalShadowMaxFaces(): number
  GetTextureAnisotropy(): number
  GetTextureFilterMode(): TextureFilterMode
  GetTextureQuality(): MaterialQuality
  GetMaterialQuality(): MaterialQuality
  GetShadowMapSize(): number
  GetShadowQuality(): ShadowQuality
  GetShadowPCFSamples(): number
  GetVolumetricFogFroxelEnabled(): boolean
  GetWaterMediumHalfResolution(): boolean
  GetVolumetricFogConservativeDepthEnabled(): boolean
  GetVolumetricFogDebugMode(): number
  GetVolumetricFogGridPixelSize(): number
  GetVolumetricFogGridSizeZ(): number
  GetVolumetricFogQuality(): VolumetricFogQuality
  GetVolumetricFogHistoryWeight(): number
  GetVolumetricFogLightSoftFading(): number
  GetShadowSoftness(): number
  GetVSMShadowParameters(): Vector2
  GetVSMMultiSample(): number
  GetReuseShadowMaps(): boolean
  GetMaxShadowMaps(): number
  GetDynamicInstancing(): boolean
  GetNumExtraInstancingBufferElements(): number
  GetMinInstances(): number
  GetMaxSortedInstances(): number
  GetMaxOccluderTriangles(): number
  GetOcclusionBufferSize(): number
  GetOccluderSizeThreshold(): number
  GetThreadedOcclusion(): boolean
  GetMobileShadowBiasMul(): number
  GetMobileShadowBiasAdd(): number
  GetMobileNormalOffsetMul(): number
  GetNumViews(): number
  GetNumPrimitives(): number
  GetNumBatches(): number
  GetNumGeometries(allViews?: boolean): number
  GetNumLights(allViews?: boolean): number
  GetNumShadowMaps(allViews?: boolean): number
  GetNumOccluders(allViews?: boolean): number
  GetDefaultZone(): Zone
  GetDefaultMaterial(): Material
  GetDefaultLightRamp(): Texture2D
  GetDefaultLightSpot(): Texture2D
  DrawDebugGeometry(depthTest: boolean): undefined
}
export declare const Renderer: {}
export declare function GetRenderer(): Renderer
export declare const renderer: Renderer
export interface Renderer2D extends Omit<
  Drawable,
  'AddDrawable' | 'RemoveDrawable' | 'GetMaterial'
> {
  AddDrawable(drawable: Drawable2D): undefined
  RemoveDrawable(drawable: Drawable2D): undefined
  GetMaterial(texture: Texture2D, blendMode: BlendMode): Material
}
export declare const Renderer2D: {}
export interface Resource extends Omit<
  Object,
  | 'name'
  | 'nameHash'
  | 'memoryUse'
  | 'Load'
  | 'Load'
  | 'Save'
  | 'Save'
  | 'GetName'
  | 'GetNameHash'
  | 'GetMemoryUse'
> {
  name: string
  nameHash: StringHash | string
  memoryUse: number
  Load(source: Deserializer): boolean
  Load(fileName: string): boolean
  Save(dest: Serializer): boolean
  Save(fileName: string): boolean
  GetName(): string
  GetNameHash(): StringHash | string
  GetMemoryUse(): number
}
export declare const Resource: {}
export interface ResourceWithMetadata extends Omit<
  Resource,
  'AddMetadata' | 'RemoveMetadata' | 'RemoveAllMetadata' | 'GetMetadata' | 'HasMetadata'
> {
  AddMetadata(name: string, value: VariantInput): undefined
  RemoveMetadata(name: string): undefined
  RemoveAllMetadata(): undefined
  GetMetadata(name: string): Variant
  HasMetadata(): boolean
}
export declare const ResourceWithMetadata: {}
export interface ResourceCache {
  totalMemoryUse: number
  autoReloadResources: boolean
  returnFailedResources: boolean
  searchPackagesFirst: boolean
  numBackgroundLoadResources: number
  resourceDirs: ReadonlyArray<string>
  finishBackgroundResourcesMs: number
  GetResource<
    K extends
      Parameters<__union_func__type_str__name_str__sendEventOnFailure_bool_opt__ret_ResourceT>[0],
    F extends Extract<
      __union_func__type_str__name_str__sendEventOnFailure_bool_opt__ret_ResourceT,
      (type: K, ...args: never[]) => unknown
    > = Extract<
      __union_func__type_str__name_str__sendEventOnFailure_bool_opt__ret_ResourceT,
      (type: K, ...args: never[]) => unknown
    >,
  >(
    type: K,
    ...args: Parameters<F> extends [unknown, ...infer Rest] ? Rest : never
  ): ReturnType<F>
  AddResourceDir(pathName: string, append?: boolean): boolean
  ReleaseAllResources(force?: boolean): undefined
  ReloadResource(resource: Resource): boolean
  ReloadResourceWithDependencies(fileName: string): undefined
  SetMemoryBudget(type: StringHash | string, budget: number): undefined
  SetMemoryBudget(type: string, budget: number): undefined
  SetAutoReloadResources(enable: boolean): undefined
  SetReturnFailedResources(enable: boolean): undefined
  SetSearchPackagesFirst(value: boolean): undefined
  SetFinishBackgroundResourcesMs(ms: number): undefined
  GetFile(name: string): File
  GetResourceAsyncEx(type: string, name: string, sendEventOnFailure?: boolean): Resource
  GetExistingResource(type: string, name: string): Resource
  BackgroundLoadResource(type: string, name: string, sendEventOnFailure?: boolean): boolean
  GetNumBackgroundLoadResources(): number
  GetResourceDirs(): ReadonlyArray<string>
  Exists(name: string): boolean
  GetMemoryBudget(type: StringHash | string): number
  GetMemoryUse(type: StringHash | string): number
  GetTotalMemoryUse(): number
  GetResourceFileName(name: string): string
  GetAutoReloadResources(): boolean
  GetReturnFailedResources(): boolean
  GetSearchPackagesFirst(): boolean
  GetFinishBackgroundResourcesMs(): number
  GetPreferredResourceDir(path: string): string
  SanitateResourceName(name: string): string
  SanitateResourceDirName(name: string): string
  ReleaseResource(type: string, name: string, force?: boolean): undefined
  GetResRefs(uris: ReadonlyArray<string>, includeSelf?: boolean): ReadonlyArray<string>
  GetResRefs(uri: string, includeSelf?: boolean): ReadonlyArray<string>
  GetResInfo(uri: string): ResInfo | undefined
  GetResVirtualPath(uri: string): string
  GetResUuid(uri: string): string
  GetResUuidPath(uri: string): string
  DownloadResource(uri: string, onComplete?: (success: boolean, errorMessage: string) => void): void
  DownloadResources(
    uris: ReadonlyArray<string>,
    onComplete?: (success: boolean, failedCount: number) => void,
    onProgress?: (
      completed: number,
      total: number,
      downloadedBytes: number,
      totalBytes: number,
    ) => void,
  ): number
  CancelDownload(uri: string): boolean
  CancelDownloadGroup(groupId: number): void
  GetDownloadState(uri: string): DownloadTaskState
  GetResourceAsync(
    typeName: string,
    uri: string,
    callback: (resource: Resource | undefined) => void,
  ): void
  ObserveDownloads(
    onProgress: (completedCount: number, totalCount: number, completedBytes: number) => void,
    onComplete?: (completedBytes: number) => void,
  ): number
  StopObservingDownloads(observerId: number): void
}
export declare const ResourceCache: {}
export declare function GetCache(): ResourceCache
export declare const cache: ResourceCache
export interface ResInfo {
  uuid: string
  fsPath: string
  size: number
  source: string
  ext: string
  alias?: string
}
export type TrailType = number
export declare const TT_FACE_CAMERA: TrailType
export declare const TT_BONE: TrailType
export interface RibbonTrail extends Omit<
  Drawable,
  | 'material'
  | 'vertexDistance'
  | 'width'
  | 'startColor'
  | 'endColor'
  | 'startScale'
  | 'endScale'
  | 'trailType'
  | 'baseVelocity'
  | 'sorted'
  | 'lifetime'
  | 'tailColumn'
  | 'emitting'
  | 'updateInvisible'
  | 'animationLodBias'
  | 'SetMaterial'
  | 'SetVertexDistance'
  | 'SetWidth'
  | 'SetStartColor'
  | 'SetEndColor'
  | 'SetStartScale'
  | 'SetEndScale'
  | 'SetTrailType'
  | 'SetBaseVelocity'
  | 'SetSorted'
  | 'SetLifetime'
  | 'SetEmitting'
  | 'SetUpdateInvisible'
  | 'SetTailColumn'
  | 'SetAnimationLodBias'
  | 'Commit'
  | 'GetMaterial'
  | 'GetVertexDistance'
  | 'GetWidth'
  | 'GetStartColor'
  | 'GetEndColor'
  | 'GetStartScale'
  | 'GetEndScale'
  | 'GetTrailType'
  | 'GetBaseVelocity'
  | 'IsSorted'
  | 'GetLifetime'
  | 'GetTailColumn'
  | 'IsEmitting'
  | 'GetUpdateInvisible'
  | 'GetAnimationLodBias'
> {
  material: Material
  vertexDistance: number
  width: number
  startColor: Color
  endColor: Color
  startScale: number
  endScale: number
  trailType: TrailType
  baseVelocity: Vector3
  sorted: boolean
  lifetime: number
  tailColumn: number
  emitting: boolean
  updateInvisible: boolean
  animationLodBias: number
  SetMaterial(material: Material): undefined
  SetVertexDistance(length: number): undefined
  SetWidth(width: number): undefined
  SetStartColor(c: Color): undefined
  SetEndColor(c: Color): undefined
  SetStartScale(startScale: number): undefined
  SetEndScale(endScale: number): undefined
  SetTrailType(type: TrailType): undefined
  SetBaseVelocity(baseVelocity: Vector3): undefined
  SetSorted(enable: boolean): undefined
  SetLifetime(time: number): undefined
  SetEmitting(emitting: boolean): undefined
  SetUpdateInvisible(updateInvisible: boolean): undefined
  SetTailColumn(tailColumn: number): undefined
  SetAnimationLodBias(bias: number): undefined
  Commit(): undefined
  GetMaterial(): Material
  GetVertexDistance(): number
  GetWidth(): number
  GetStartColor(): Color
  GetEndColor(): Color
  GetStartScale(): number
  GetEndScale(): number
  GetTrailType(): TrailType
  GetBaseVelocity(): Vector3
  IsSorted(): boolean
  GetLifetime(): number
  GetTailColumn(): number
  IsEmitting(): boolean
  GetUpdateInvisible(): boolean
  GetAnimationLodBias(): number
}
export declare const RibbonTrail: {}
export type CollisionEventMode = number
export declare const COLLISION_NEVER: CollisionEventMode
export declare const COLLISION_ACTIVE: CollisionEventMode
export declare const COLLISION_ALWAYS: CollisionEventMode
export interface RigidBody extends Omit<
  Component,
  | 'physicsWorld'
  | 'mass'
  | 'position'
  | 'rotation'
  | 'linearVelocity'
  | 'linearFactor'
  | 'linearRestThreshold'
  | 'linearDamping'
  | 'angularVelocity'
  | 'angularFactor'
  | 'angularRestThreshold'
  | 'angularDamping'
  | 'friction'
  | 'anisotropicFriction'
  | 'rollingFriction'
  | 'restitution'
  | 'contactProcessingThreshold'
  | 'ccdRadius'
  | 'ccdMotionThreshold'
  | 'useGravity'
  | 'gravityOverride'
  | 'centerOfMass'
  | 'kinematic'
  | 'trigger'
  | 'active'
  | 'collisionLayer'
  | 'collisionMask'
  | 'collisionEventMode'
  | 'SetMass'
  | 'SetPosition'
  | 'SetRotation'
  | 'SetTransform'
  | 'SetLinearVelocity'
  | 'SetLinearFactor'
  | 'SetLinearRestThreshold'
  | 'SetLinearDamping'
  | 'SetAngularVelocity'
  | 'SetAngularFactor'
  | 'SetAngularRestThreshold'
  | 'SetAngularDamping'
  | 'SetFriction'
  | 'SetAnisotropicFriction'
  | 'SetRollingFriction'
  | 'SetRestitution'
  | 'SetContactProcessingThreshold'
  | 'SetCcdRadius'
  | 'SetCcdMotionThreshold'
  | 'SetUseGravity'
  | 'SetGravityOverride'
  | 'SetKinematic'
  | 'SetTrigger'
  | 'SetCollisionLayer'
  | 'SetCollisionMask'
  | 'SetCollisionLayerAndMask'
  | 'SetCollisionEventMode'
  | 'DisableMassUpdate'
  | 'EnableMassUpdate'
  | 'ApplyForce'
  | 'ApplyForce'
  | 'ApplyTorque'
  | 'ApplyImpulse'
  | 'ApplyImpulse'
  | 'ApplyTorqueImpulse'
  | 'ResetForces'
  | 'Activate'
  | 'ReAddBodyToWorld'
  | 'GetPhysicsWorld'
  | 'GetMass'
  | 'GetPosition'
  | 'GetRotation'
  | 'GetLinearVelocity'
  | 'GetLinearFactor'
  | 'GetVelocityAtPoint'
  | 'GetLinearRestThreshold'
  | 'GetLinearDamping'
  | 'GetAngularVelocity'
  | 'GetAngularFactor'
  | 'GetAngularRestThreshold'
  | 'GetAngularDamping'
  | 'GetFriction'
  | 'GetAnisotropicFriction'
  | 'GetRollingFriction'
  | 'GetRestitution'
  | 'GetContactProcessingThreshold'
  | 'GetCcdRadius'
  | 'GetCcdMotionThreshold'
  | 'GetUseGravity'
  | 'GetGravityOverride'
  | 'GetCenterOfMass'
  | 'IsKinematic'
  | 'IsTrigger'
  | 'IsActive'
  | 'GetCollisionLayer'
  | 'GetCollisionMask'
  | 'GetCollisionEventMode'
> {
  physicsWorld: PhysicsWorld
  mass: number
  position: Vector3
  rotation: Quaternion
  linearVelocity: Vector3
  linearFactor: Vector3
  linearRestThreshold: number
  linearDamping: number
  angularVelocity: Vector3
  angularFactor: Vector3
  angularRestThreshold: number
  angularDamping: number
  friction: number
  anisotropicFriction: Vector3
  rollingFriction: number
  restitution: number
  contactProcessingThreshold: number
  ccdRadius: number
  ccdMotionThreshold: number
  useGravity: boolean
  gravityOverride: Vector3
  centerOfMass: Vector3
  kinematic: boolean
  trigger: boolean
  active: boolean
  collisionLayer: number
  collisionMask: number
  collisionEventMode: CollisionEventMode
  SetMass(mass: number): undefined
  SetPosition(position: Vector3): undefined
  SetRotation(rotation: Quaternion): undefined
  SetTransform(position: Vector3, rotation: Quaternion): undefined
  SetLinearVelocity(velocity: Vector3): undefined
  SetLinearFactor(factor: Vector3): undefined
  SetLinearRestThreshold(threshold: number): undefined
  SetLinearDamping(damping: number): undefined
  SetAngularVelocity(angularVelocity: Vector3): undefined
  SetAngularFactor(factor: Vector3): undefined
  SetAngularRestThreshold(threshold: number): undefined
  SetAngularDamping(factor: number): undefined
  SetFriction(friction: number): undefined
  SetAnisotropicFriction(friction: Vector3): undefined
  SetRollingFriction(friction: number): undefined
  SetRestitution(restitution: number): undefined
  SetContactProcessingThreshold(threshold: number): undefined
  SetCcdRadius(radius: number): undefined
  SetCcdMotionThreshold(threshold: number): undefined
  SetUseGravity(enable: boolean): undefined
  SetGravityOverride(gravity: Vector3): undefined
  SetKinematic(enable: boolean): undefined
  SetTrigger(enable: boolean): undefined
  SetCollisionLayer(layer: number): undefined
  SetCollisionMask(mask: number): undefined
  SetCollisionLayerAndMask(layer: number, mask: number): undefined
  SetCollisionEventMode(mode: CollisionEventMode): undefined
  DisableMassUpdate(): undefined
  EnableMassUpdate(): undefined
  ApplyForce(force: Vector3): undefined
  ApplyForce(force: Vector3, position: Vector3): undefined
  ApplyTorque(torque: Vector3): undefined
  ApplyImpulse(impulse: Vector3): undefined
  ApplyImpulse(impulse: Vector3, position: Vector3): undefined
  ApplyTorqueImpulse(torque: Vector3): undefined
  ResetForces(): undefined
  Activate(): undefined
  ReAddBodyToWorld(): undefined
  GetPhysicsWorld(): PhysicsWorld
  GetMass(): number
  GetPosition(): Vector3
  GetRotation(): Quaternion
  GetLinearVelocity(): Vector3
  GetLinearFactor(): Vector3
  GetVelocityAtPoint(position: Vector3): Vector3
  GetLinearRestThreshold(): number
  GetLinearDamping(): number
  GetAngularVelocity(): Vector3
  GetAngularFactor(): Vector3
  GetAngularRestThreshold(): number
  GetAngularDamping(): number
  GetFriction(): number
  GetAnisotropicFriction(): Vector3
  GetRollingFriction(): number
  GetRestitution(): number
  GetContactProcessingThreshold(): number
  GetCcdRadius(): number
  GetCcdMotionThreshold(): number
  GetUseGravity(): boolean
  GetGravityOverride(): Vector3
  GetCenterOfMass(): Vector3
  IsKinematic(): boolean
  IsTrigger(): boolean
  IsActive(): boolean
  GetCollisionLayer(): number
  GetCollisionMask(): number
  GetCollisionEventMode(): CollisionEventMode
}
export declare const RigidBody: { (): RigidBody; 'new'(): RigidBody }
export type BodyType2D = number
export declare const BT_STATIC: BodyType2D
export declare const BT_KINEMATIC: BodyType2D
export declare const BT_DYNAMIC: BodyType2D
export interface RigidBody2D extends Omit<
  Component,
  | 'bodyType'
  | 'mass'
  | 'inertia'
  | 'massCenter'
  | 'useFixtureMass'
  | 'linearDamping'
  | 'angularDamping'
  | 'allowSleep'
  | 'fixedRotation'
  | 'bullet'
  | 'gravityScale'
  | 'awake'
  | 'linearVelocity'
  | 'angularVelocity'
  | 'SetBodyType'
  | 'SetMass'
  | 'SetInertia'
  | 'SetMassCenter'
  | 'SetUseFixtureMass'
  | 'SetLinearDamping'
  | 'SetAngularDamping'
  | 'SetAllowSleep'
  | 'SetFixedRotation'
  | 'SetBullet'
  | 'SetGravityScale'
  | 'SetAwake'
  | 'SetLinearVelocity'
  | 'SetAngularVelocity'
  | 'ApplyForce'
  | 'ApplyForceToCenter'
  | 'ApplyTorque'
  | 'ApplyLinearImpulse'
  | 'ApplyLinearImpulseToCenter'
  | 'ApplyAngularImpulse'
  | 'GetBodyType'
  | 'GetMass'
  | 'GetInertia'
  | 'GetMassCenter'
  | 'GetUseFixtureMass'
  | 'GetLinearDamping'
  | 'GetAngularDamping'
  | 'IsAllowSleep'
  | 'IsFixedRotation'
  | 'IsBullet'
  | 'GetGravityScale'
  | 'IsAwake'
  | 'GetLinearVelocity'
  | 'GetAngularVelocity'
> {
  bodyType: BodyType2D
  mass: number
  inertia: number
  massCenter: Vector2
  useFixtureMass: boolean
  linearDamping: number
  angularDamping: number
  allowSleep: boolean
  fixedRotation: boolean
  bullet: boolean
  gravityScale: number
  awake: boolean
  linearVelocity: Vector2
  angularVelocity: number
  SetBodyType(bodyType: BodyType2D): undefined
  SetMass(mass: number): undefined
  SetInertia(inertia: number): undefined
  SetMassCenter(center: Vector2): undefined
  SetUseFixtureMass(useFixtureMass: boolean): undefined
  SetLinearDamping(linearDamping: number): undefined
  SetAngularDamping(angularDamping: number): undefined
  SetAllowSleep(allowSleep: boolean): undefined
  SetFixedRotation(fixedRotation: boolean): undefined
  SetBullet(bullet: boolean): undefined
  SetGravityScale(gravityScale: number): undefined
  SetAwake(awake: boolean): undefined
  SetLinearVelocity(linearVelocity: Vector2): undefined
  SetAngularVelocity(angularVelocity: number): undefined
  ApplyForce(force: Vector2, point: Vector2, wake: boolean): undefined
  ApplyForceToCenter(force: Vector2, wake: boolean): undefined
  ApplyTorque(torque: number, wake: boolean): undefined
  ApplyLinearImpulse(impulse: Vector2, point: Vector2, wake: boolean): undefined
  ApplyLinearImpulseToCenter(impulse: Vector2, wake: boolean): undefined
  ApplyAngularImpulse(impulse: number, wake: boolean): undefined
  GetBodyType(): BodyType2D
  GetMass(): number
  GetInertia(): number
  GetMassCenter(): Vector2
  GetUseFixtureMass(): boolean
  GetLinearDamping(): number
  GetAngularDamping(): number
  IsAllowSleep(): boolean
  IsFixedRotation(): boolean
  IsBullet(): boolean
  GetGravityScale(): number
  IsAwake(): boolean
  GetLinearVelocity(): Vector2
  GetAngularVelocity(): number
}
export declare const RigidBody2D: {}
export interface RuntimeDebugger extends Omit<
  Object,
  | 'visible'
  | 'paused'
  | 'Show'
  | 'Hide'
  | 'Toggle'
  | 'IsVisible'
  | 'Pause'
  | 'Resume'
  | 'TogglePause'
  | 'Step'
  | 'IsPaused'
  | 'GetSelectedNode'
  | 'GetSelectedComponent'
  | 'SetSelectedNode'
  | 'SetSelectedComponent'
> {
  visible: boolean
  paused: boolean
  Show(): undefined
  Hide(): undefined
  Toggle(): undefined
  IsVisible(): boolean
  Pause(): undefined
  Resume(): undefined
  TogglePause(): undefined
  Step(): undefined
  IsPaused(): boolean
  GetSelectedNode(): Node
  GetSelectedComponent(): Component
  SetSelectedNode(node: Node): undefined
  SetSelectedComponent(component: Component): undefined
}
export declare const RuntimeDebugger: {}
export declare function GetRuntimeDebugger(): RuntimeDebugger
export declare const runtimeDebugger: RuntimeDebugger
export declare function GetRuntimeMode(): string
export declare function IsServerMode(): boolean
export declare function IsClientMode(): boolean
export type LoadMode = number
export declare const LOAD_RESOURCES_ONLY: LoadMode
export declare const LOAD_SCENE: LoadMode
export declare const LOAD_SCENE_AND_RESOURCES: LoadMode
export interface Scene extends Omit<
  Node,
  | 'updateEnabled'
  | 'asyncLoading'
  | 'asyncProgress'
  | 'asyncLoadMode'
  | 'fileName'
  | 'checksum'
  | 'timeScale'
  | 'elapsedTime'
  | 'smoothingConstant'
  | 'snapThreshold'
  | 'asyncLoadingMs'
  | 'threadedUpdate'
  | 'varNamesAttr'
  | 'GetComponent'
  | 'Load'
  | 'Load'
  | 'Save'
  | 'Save'
  | 'LoadXML'
  | 'LoadXML'
  | 'LoadXML'
  | 'SaveXML'
  | 'SaveXML'
  | 'LoadJSON'
  | 'LoadJSON'
  | 'SaveJSON'
  | 'SaveJSON'
  | 'Instantiate'
  | 'Instantiate'
  | 'InstantiateXML'
  | 'InstantiateXML'
  | 'InstantiateXML'
  | 'InstantiateJSON'
  | 'InstantiateJSON'
  | 'LoadAsync'
  | 'LoadAsync'
  | 'LoadAsyncXML'
  | 'LoadAsyncXML'
  | 'StopAsyncLoading'
  | 'Clear'
  | 'SetUpdateEnabled'
  | 'SetTimeScale'
  | 'SetElapsedTime'
  | 'SetSmoothingConstant'
  | 'SetSnapThreshold'
  | 'SetAsyncLoadingMs'
  | 'GetWaterWorld'
  | 'GetNode'
  | 'IsReplicatedID'
  | 'IsUpdateEnabled'
  | 'IsAsyncLoading'
  | 'GetAsyncProgress'
  | 'GetAsyncLoadMode'
  | 'GetFileName'
  | 'GetChecksum'
  | 'GetTimeScale'
  | 'GetElapsedTime'
  | 'GetSmoothingConstant'
  | 'GetSnapThreshold'
  | 'GetAsyncLoadingMs'
  | 'GetVarName'
  | 'Update'
  | 'BeginThreadedUpdate'
  | 'EndThreadedUpdate'
  | 'DelayedMarkedDirty'
  | 'IsThreadedUpdate'
  | 'GetFreeNodeID'
  | 'GetFreeComponentID'
  | 'NodeAdded'
  | 'NodeRemoved'
  | 'ComponentAdded'
  | 'ComponentRemoved'
  | 'SetVarNamesAttr'
  | 'GetVarNamesAttr'
  | 'PrepareNetworkUpdate'
  | 'CleanupConnection'
  | 'MarkNetworkUpdate'
  | 'MarkNetworkUpdate'
  | 'MarkReplicationDirty'
  | 'GetNodesWithTag'
> {
  updateEnabled: boolean
  asyncLoading: boolean
  asyncProgress: number
  asyncLoadMode: LoadMode
  fileName: string
  checksum: number
  timeScale: number
  elapsedTime: number
  smoothingConstant: number
  snapThreshold: number
  asyncLoadingMs: number
  threadedUpdate: boolean
  varNamesAttr: string
  GetComponent<
    K extends Parameters<__union_func__type_str__recursive_bool_opt__ret_ComponentT>[0],
    F extends Extract<
      __union_func__type_str__recursive_bool_opt__ret_ComponentT,
      (type: K, ...args: never[]) => unknown
    > = Extract<
      __union_func__type_str__recursive_bool_opt__ret_ComponentT,
      (type: K, ...args: never[]) => unknown
    >,
  >(
    type: K,
    ...args: Parameters<F> extends [unknown, ...infer Rest] ? Rest : never
  ): ReturnType<F>
  Load(source: File): boolean
  Load(fileName: string): boolean
  Save(dest: File): boolean
  Save(fileName: string): boolean
  LoadXML(source: File): boolean
  LoadXML(source: XMLElement): boolean
  LoadXML(fileName: string): boolean
  SaveXML(dest: File, indentation?: string): boolean
  SaveXML(fileName: string, indentation?: string): boolean
  LoadJSON(source: File): boolean
  LoadJSON(fileName: string): boolean
  SaveJSON(dest: File, indentation?: string): boolean
  SaveJSON(fileName: string, indentation?: string): boolean
  Instantiate(source: File, position: Vector3, rotation: Quaternion, mode?: CreateMode): Node
  Instantiate(fileName: string, position: Vector3, rotation: Quaternion, mode?: CreateMode): Node
  InstantiateXML(source: File, position: Vector3, rotation: Quaternion, mode?: CreateMode): Node
  InstantiateXML(fileName: string, position: Vector3, rotation: Quaternion, mode?: CreateMode): Node
  InstantiateXML(
    source: XMLElement,
    position: Vector3,
    rotation: Quaternion,
    mode?: CreateMode,
  ): Node
  InstantiateJSON(source: File, position: Vector3, rotation: Quaternion, mode?: CreateMode): Node
  InstantiateJSON(
    fileName: string,
    position: Vector3,
    rotation: Quaternion,
    mode?: CreateMode,
  ): Node
  LoadAsync(file: File, mode?: LoadMode): boolean
  LoadAsync(fileName: string, mode?: LoadMode): boolean
  LoadAsyncXML(file: File, mode?: LoadMode): boolean
  LoadAsyncXML(fileName: string, mode?: LoadMode): boolean
  StopAsyncLoading(): undefined
  Clear(clearReplicated?: boolean, clearLocal?: boolean): undefined
  SetUpdateEnabled(enable: boolean): undefined
  SetTimeScale(scale: number): undefined
  SetElapsedTime(time: number): undefined
  SetSmoothingConstant(constant: number): undefined
  SetSnapThreshold(threshold: number): undefined
  SetAsyncLoadingMs(ms: number): undefined
  GetWaterWorld(): WaterWorld
  GetNode(id: number): Node
  IsReplicatedID(id: number): boolean
  IsUpdateEnabled(): boolean
  IsAsyncLoading(): boolean
  GetAsyncProgress(): number
  GetAsyncLoadMode(): LoadMode
  GetFileName(): string
  GetChecksum(): number
  GetTimeScale(): number
  GetElapsedTime(): number
  GetSmoothingConstant(): number
  GetSnapThreshold(): number
  GetAsyncLoadingMs(): number
  GetVarName(hash: StringHash | string): string
  Update(timeStep: number): undefined
  BeginThreadedUpdate(): undefined
  EndThreadedUpdate(): undefined
  DelayedMarkedDirty(component: Component): undefined
  IsThreadedUpdate(): boolean
  GetFreeNodeID(mode: CreateMode): number
  GetFreeComponentID(mode: CreateMode): number
  NodeAdded(node: Node): undefined
  NodeRemoved(node: Node): undefined
  ComponentAdded(component: Component): undefined
  ComponentRemoved(component: Component): undefined
  SetVarNamesAttr(value: string): undefined
  GetVarNamesAttr(): string
  PrepareNetworkUpdate(): undefined
  CleanupConnection(connection: Connection): undefined
  MarkNetworkUpdate(node: Node): undefined
  MarkNetworkUpdate(component: Component): undefined
  MarkReplicationDirty(node: Node): undefined
  GetNodesWithTag(tag: string): ReadonlyArray<Node>
}
export declare const Scene: { (): Scene; 'new'(): Scene }
export declare const FIRST_REPLICATED_ID: number
export declare const LAST_REPLICATED_ID: number
export declare const FIRST_LOCAL_ID: number
export declare const LAST_LOCAL_ID: number
export interface SceneArchive {
  Save(
    destination: File | VectorBuffer,
    scene: Scene,
    options?: unknown,
  ): [boolean, string | undefined]
  Load(source: File | VectorBuffer, options?: unknown): [Scene | undefined, unknown]
}
export declare const SceneArchive: {}
export declare const sceneArchive: SceneArchive
export type ScoreValue = number | string | Record<string | number, unknown>
export interface ScoreEvents {
  ok?: (...args: unknown[]) => void
  error?: (code: number, reason: string) => void
  timeout?: () => void
}
export interface ScoreData {
  [key: string]: ScoreValue | ((...args: never[]) => unknown)
}
export interface RankItem {
  player: number
  score: ScoreData
  iscore: ScoreData
  sscore: ScoreData
}
export interface MessageItem {
  message_id: number
  src_user_id: number
  target_user_id: number
  key: string
  read: boolean
  value: unknown
  time: number
}
export interface ListItem {
  user_id: number
  key: string
  value: unknown
  list_id: number
  time: number
}
export interface Item {
  user_id: number
  key: string
  item_name: string
  expire_type: number
  expire_time: number | string
  count: number
  value: unknown
  item_id: number
}
export interface MoneyDetail {
  key: string
  value: number
  user_id: number
}
export interface ScoreCommit {
  commit(description: string, events?: ScoreEvents): undefined
  client_score_set(key: string, value: ScoreValue): undefined
  client_score_seti(key: string, value: number): undefined
  client_score_addi(key: string, delta: number): undefined
  client_score_delete(key: string): undefined
  client_score_deletei(key: string): undefined
  score_set(player_id: number, key: string, value: ScoreValue): undefined
  score_seti(player_id: number, key: string, value: number): undefined
  score_addi(player_id: number, key: string, delta: number, target_map?: string): undefined
  score_sets(player_id: number, key: string, value: string): undefined
  score_delete(player_id: number, key: string): undefined
  score_deletei(player_id: number, key: string): undefined
  score_deletes(player_id: number, key: string): undefined
  money_add(player_id: number, key: string, amount: number): undefined
  money_cost(player_id: number, key: string, amount: number): undefined
  platform_money_cost(player_id: number, order: unknown): undefined
  list_add(player_id: number, key: string, value: unknown): number
  list_modify(_0: unknown, _1: unknown, list_id: number, value: unknown): undefined
  list_delete(_0: unknown, _1: unknown, list_id: number): undefined
  list_modify_key(list_id: number, key: string): undefined
  item_add(
    player_id: number,
    key: string,
    item_name: string,
    count: number,
    value: unknown,
    expire_type: number,
    expire_time?: number | string,
  ): undefined
  item_use(player_id: number, item_id: number, count: number): undefined
  name_new(key: string, name: string, value: unknown): undefined
  name_delete(key: string, name: string): undefined
  withlimit_add(
    player_id: number,
    key: string,
    value: number,
    limit: number,
    refresh_type?: string,
    refresh_count?: number,
  ): undefined
  withlimit_reset(player_id: number, key: string): undefined
  world_data_set(player_id: number, key: string, world_id: number, value: unknown): undefined
  world_data_delete(player_id: number, key: string, world_id: number): undefined
  world_list_add(player_id: number, key: string, world_id: number, value: unknown): undefined
  world_list_modify(list_id: number, value: unknown): undefined
  world_list_delete(list_id: number): undefined
}
export interface score {}
export declare const score: {
  readonly_map: string
  readwrite_map: string
  client_score_init(player_id: number | undefined, key1: string, ...args: unknown[]): undefined
  client_score_init(
    player_id: number | undefined,
    events?: ScoreEvents,
    ...args: string[]
  ): undefined
  client_get_rank_list(
    key: string,
    start: number,
    count: number,
    type: string | undefined,
    events: ScoreEvents,
    ...args: string[]
  ): undefined
  client_get_user_rank(
    player_id: number,
    key: string,
    type?: string,
    events?: ScoreEvents,
  ): undefined
  client_get_rank_total(key: string, type: string | undefined, events: ScoreEvents): undefined
  get_commit(): ScoreCommit
  score_init(
    map_name: string | undefined,
    player_id: ReadonlyArray<number | number> | undefined,
    events?: ScoreEvents,
    ...args: string[]
  ): undefined
  money_init(
    map_name: string | undefined,
    player_id: ReadonlyArray<number | number> | undefined,
    events?: ScoreEvents,
    ...args: (string | Record<string | number, unknown>)[]
  ): undefined
  message_query(
    player_id: number | undefined,
    key: string,
    read: boolean | undefined,
    events: ScoreEvents,
  ): undefined
  message_send(
    player_id: number,
    key: string,
    target_user_id: number,
    value: unknown,
    events?: ScoreEvents,
  ): number
  message_modify_read(
    _0: unknown,
    message_id: number,
    read: boolean,
    events?: ScoreEvents,
  ): undefined
  message_delete(_0: unknown, message_id: number, events?: ScoreEvents): undefined
  subscribe_channel(player_id: number, channel_name: string, events: ScoreEvents): boolean
  subscribe_message(channel_name: string, events: ScoreEvents): boolean
  unsubscribe_message(channel_name: string): boolean
  publish_message(channel_name: string, value: unknown): undefined
  unsubscribe_channel(player_id: number, channel_name: string): undefined
  list_query(
    map_name: string | undefined,
    player_id: number | undefined,
    key: string,
    limit: number | undefined,
    events: ScoreEvents,
    timetype?: string,
  ): undefined
  list_query_by_listid(
    map_name: string | undefined,
    list_id: number,
    events: ScoreEvents,
    timetype?: string,
  ): undefined
  query_item(player_id: number, events: ScoreEvents, key?: string): undefined
  name_search(
    map_name: string | undefined,
    key: string,
    name_substr: string,
    events?: ScoreEvents,
  ): undefined
  name_exist(
    map_name: string | undefined,
    key: string,
    name: string,
    events?: ScoreEvents,
  ): undefined
  get_user_status(player_id: number): unknown
  async_get_user_status(
    player_or_players: ReadonlyArray<number | number>,
    events: ScoreEvents,
  ): undefined
  async_set_user_status(player_id: number, status: unknown): undefined
  world_data_init(
    map_name: string | undefined,
    world_id: number,
    player_id: number | undefined,
    events?: ScoreEvents,
    ...args: string[]
  ): undefined
  world_list_query(
    map_name: string | undefined,
    world_id: number,
    player_id: number | undefined,
    key: string,
    limit: number | undefined,
    events: ScoreEvents,
    timetype?: string,
  ): undefined
  world_list_query_by_listid(
    map_name: string | undefined,
    list_id: number,
    events: ScoreEvents,
    timetype?: string,
  ): undefined
  withlimit_query(
    map_name: string | undefined,
    player_id: number | undefined,
    key: string,
    events: ScoreEvents,
  ): undefined
  async_hset(key: string, field: string, value: unknown): undefined
  async_hdel(key: string, field: string): undefined
  channel_push(channel: string, value: unknown): undefined
  stat_upload(player_id: number, key: string, value: unknown, events?: ScoreEvents): undefined
  rollback_score(
    map_name: string,
    player_id: number | undefined,
    req_id: string,
    events?: ScoreEvents,
  ): undefined
  is_old_player(player_id: number, events: ScoreEvents): undefined
  test_cloud_value(value: unknown, events: ScoreEvents): undefined
}
export interface ScrollBar extends Omit<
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
export declare const ScrollBar: { (): ScrollBar; 'new'(): ScrollBar }
export interface ScrollView extends Omit<
  UIElement,
  | 'viewPosition'
  | 'contentElement'
  | 'horizontalScrollBar'
  | 'verticalScrollBar'
  | 'scrollPanel'
  | 'scrollBarsAutoVisible'
  | 'horizontalScrollBarVisible'
  | 'verticalScrollBarVisible'
  | 'scrollStep'
  | 'pageStep'
  | 'scrollDeceleration'
  | 'scrollSnapEpsilon'
  | 'SetContentElement'
  | 'SetViewPosition'
  | 'SetViewPosition'
  | 'SetScrollBarsVisible'
  | 'SetScrollBarsAutoVisible'
  | 'SetScrollStep'
  | 'SetPageStep'
  | 'SetScrollDeceleration'
  | 'SetScrollSnapEpsilon'
  | 'SetAutoDisableChildren'
  | 'SetAutoDisableThreshold'
  | 'GetViewPosition'
  | 'GetContentElement'
  | 'GetHorizontalScrollBar'
  | 'GetVerticalScrollBar'
  | 'GetScrollPanel'
  | 'GetScrollBarsAutoVisible'
  | 'GetScrollStep'
  | 'GetPageStep'
  | 'GetScrollDeceleration'
  | 'GetScrollSnapEpsilon'
  | 'GetAutoDisableChildren'
  | 'GetAutoDisableThreshold'
> {
  viewPosition: IntVector2
  contentElement: UIElement
  horizontalScrollBar: ScrollBar
  verticalScrollBar: ScrollBar
  scrollPanel: BorderImage
  scrollBarsAutoVisible: boolean
  horizontalScrollBarVisible: boolean
  verticalScrollBarVisible: boolean
  scrollStep: number
  pageStep: number
  scrollDeceleration: number
  scrollSnapEpsilon: number
  SetContentElement(element: UIElement): undefined
  SetViewPosition(position: IntVector2): undefined
  SetViewPosition(x: number, y: number): undefined
  SetScrollBarsVisible(horizontal: boolean, vertical: boolean): undefined
  SetScrollBarsAutoVisible(enable: boolean): undefined
  SetScrollStep(step: number): undefined
  SetPageStep(step: number): undefined
  SetScrollDeceleration(deceleration: number): undefined
  SetScrollSnapEpsilon(snap: number): undefined
  SetAutoDisableChildren(disable: boolean): undefined
  SetAutoDisableThreshold(amount: number): undefined
  GetViewPosition(): IntVector2
  GetContentElement(): UIElement
  GetHorizontalScrollBar(): ScrollBar
  GetVerticalScrollBar(): ScrollBar
  GetScrollPanel(): BorderImage
  GetScrollBarsAutoVisible(): boolean
  GetScrollStep(): number
  GetPageStep(): number
  GetScrollDeceleration(): number
  GetScrollSnapEpsilon(): number
  GetAutoDisableChildren(): boolean
  GetAutoDisableThreshold(): number
}
export declare const ScrollView: { (): ScrollView; 'new'(): ScrollView }
export interface Serializable extends Omit<
  Object,
  | 'temporary'
  | 'SetTemporary'
  | 'IsTemporary'
  | 'SetInterceptNetworkUpdate'
  | 'GetInterceptNetworkUpdate'
  | 'ApplyAttributes'
  | 'GetAttributeInfo'
  | 'SetAttribute'
  | 'SetAttribute'
  | 'GetAttribute'
  | 'GetAttribute'
  | 'GetAttributeDefault'
  | 'GetAttributeDefault'
  | 'GetNumAttributes'
> {
  temporary: boolean
  SetTemporary(enable: boolean): undefined
  IsTemporary(): boolean
  SetInterceptNetworkUpdate(attributeName: string, enable: boolean): undefined
  GetInterceptNetworkUpdate(attributeName: string): boolean
  ApplyAttributes(): undefined
  GetAttributeInfo(index: number): AttributeInfo
  SetAttribute(index: number, value: VariantInput): boolean
  SetAttribute(name: string, value: VariantInput): boolean
  GetAttribute(index: number): Variant
  GetAttribute(name: string): Variant
  GetAttributeDefault(index: number): Variant
  GetAttributeDefault(name: string): Variant
  GetNumAttributes(): number
}
export declare const Serializable: {}
export interface Serializer {
  Write(buffer: VectorBuffer): number
  WriteInt(value: number): boolean
  WriteInt64(value: number): boolean
  WriteShort(value: number): boolean
  WriteByte(value: number): boolean
  WriteUInt(value: number): boolean
  WriteUInt64(value: number): boolean
  WriteUShort(value: number): boolean
  WriteUByte(value: number): boolean
  WriteBool(value: boolean): boolean
  WriteFloat(value: number): boolean
  WriteDouble(value: number): boolean
  WriteIntRect(value: IntRect): boolean
  WriteIntVector2(value: IntVector2): boolean
  WriteIntVector3(value: IntVector3): boolean
  WriteRect(value: Rect): boolean
  WriteVector2(value: Vector2): boolean
  WriteVector3(value: Vector3): boolean
  WritePackedVector3(value: Vector3, maxAbsCoord: number): boolean
  WriteVector4(value: Vector4): boolean
  WriteQuaternion(value: Quaternion): boolean
  WritePackedQuaternion(value: Quaternion): boolean
  WriteMatrix3(value: Matrix3): boolean
  WriteMatrix3x4(value: Matrix3x4): boolean
  WriteMatrix4(value: Matrix4): boolean
  WriteColor(value: Color): boolean
  WriteBoundingBox(value: BoundingBox): boolean
  WriteString(value: string): boolean
  WriteFileID(value: string): boolean
  WriteStringHash(value: StringHash | string): boolean
  WriteBuffer(buffer: VectorBuffer): boolean
  WriteResourceRef(value: ResourceRef): boolean
  WriteResourceRefList(value: ResourceRefList): boolean
  WriteVariant(value: VariantInput): boolean
  WriteVariantData(value: VariantInput): boolean
  WriteVariantVector(value: VariantVector): boolean
  WriteVariantMap(value: VariantMap): boolean
  WriteVLE(value: number): boolean
  WriteNetID(value: number): boolean
  WriteLine(value: string): boolean
}
export declare const Serializer: {}
export interface ServerCloudBatchGet {
  Player(userId: number): ServerCloudBatchGet
  Key(key: string): ServerCloudBatchGet
  Fetch(events: ScoreEvents): void
}
export interface ServerCloudBatchGetResult {
  userId: number
  score: Record<string, unknown>
  iscore: Record<string, number>
  sscore: Record<string, string>
}
export interface ServerCloudRankItem {
  userId: number
  player: number
  score: Record<string, unknown>
  iscore: Record<string, number>
  sscore: Record<string, string>
}
export interface ServerCloudBatchSet {
  Set(key: string, value: unknown): ServerCloudBatchSet
  SetInt(key: string, value: number): ServerCloudBatchSet
  Add(key: string, delta: number): ServerCloudBatchSet
  Delete(key: string): ServerCloudBatchSet
  Save(description: string, events?: ScoreEvents): void
}
export interface ServerCloudCommit {
  Commit(events?: ScoreEvents): void
  ScoreSet(userId: number, key: string, value: unknown): ServerCloudCommit
  ScoreSetInt(userId: number, key: string, value: number): ServerCloudCommit
  ScoreAddInt(userId: number, key: string, delta: number): ServerCloudCommit
  ScoreSetStr(userId: number, key: string, value: string): ServerCloudCommit
  ScoreDelete(userId: number, key: string): ServerCloudCommit
  ScoreDeleteInt(userId: number, key: string): ServerCloudCommit
  ScoreDeleteStr(userId: number, key: string): ServerCloudCommit
  MoneyAdd(userId: number, key: string, amount: number): ServerCloudCommit
  MoneyCost(userId: number, key: string, amount: number): ServerCloudCommit
  ListAdd(userId: number, key: string, value: unknown): [ServerCloudCommit, number]
  ListModify(listId: number, value: unknown): ServerCloudCommit
  ListModifyKey(listId: number, key: string): ServerCloudCommit
  ListDelete(listId: number): ServerCloudCommit
  QuotaAdd(
    userId: number,
    key: string,
    value: number,
    limit: number,
    refreshType?: string,
    refreshCount?: number,
  ): ServerCloudCommit
  QuotaReset(userId: number, key: string): ServerCloudCommit
  NameNew(key: string, name: string, value: unknown): ServerCloudCommit
  NameDelete(key: string, name: string): ServerCloudCommit
}
export interface ServerCloudMoney {
  Get(userId: number, events: ScoreEvents): void
  Add(userId: number, key: string, amount: number, events?: ScoreEvents): void
  Cost(userId: number, key: string, amount: number, events?: ScoreEvents): void
}
export interface ServerCloudList {
  Get(userId: number, key: string, events: ScoreEvents): void
  GetById(listId: number, events: ScoreEvents): void
  Add(userId: number, key: string, value: unknown, events?: ScoreEvents): number
  Modify(listId: number, value: unknown, events?: ScoreEvents): void
  ModifyKey(listId: number, key: string, events?: ScoreEvents): void
  Delete(listId: number, events?: ScoreEvents): void
}
export interface ServerCloudItem {
  Get(userId: number, key: string | undefined, events: ScoreEvents): void
  Add(
    userId: number,
    key: string,
    name: string,
    count: number,
    value: unknown,
    expireType?: number,
    expireTime?: string,
    events?: ScoreEvents,
  ): number
  Use(userId: number, itemId: number, count?: number, events?: ScoreEvents): void
}
export interface ServerCloudMessageItem {
  message_id: number
  key: string
  value: unknown
  time?: string
}
export interface ServerCloudMessage {
  Send(
    userId: number,
    key: string,
    targetUserId: number,
    value: unknown,
    events?: ScoreEvents,
  ): void
  Get(userId: number, key: string, read: boolean | false, events: ScoreEvents): void
  MarkRead(messageId: number, events?: ScoreEvents): void
  Delete(messageId: number, events?: ScoreEvents): void
}
export interface ServerCloudQuota {
  Get(userId: number, key: string, events: ScoreEvents): void
  Add(
    userId: number,
    key: string,
    value: number,
    limit: number,
    refreshType?: string,
    refreshCount?: number,
    events?: ScoreEvents,
  ): void
  Reset(userId: number, key: string, events?: ScoreEvents): void
}
export interface ServerCloud {
  mapName: string
  money: ServerCloudMoney
  list: ServerCloudList
  item: ServerCloudItem
  message: ServerCloudMessage
  quota: ServerCloudQuota
  SaveScene(
    target: CloudSceneTarget,
    slot: string,
    scene: Scene,
    options?: CloudSceneSaveOptions,
    events?: CloudSceneSaveEvents,
  ): [string | undefined, string | undefined]
  LoadScene(
    target: CloudSceneTarget,
    slot: string,
    options?: Record<string | number, unknown>,
    events?: CloudSceneLoadEvents,
  ): [string | undefined, string | undefined]
  Get(userId: number, key: string, events: ScoreEvents): void
  Set(userId: number, key: string, value: unknown, events?: ScoreEvents): void
  SetInt(userId: number, key: string, value: number, events?: ScoreEvents): void
  Add(userId: number, key: string, delta: number, events?: ScoreEvents): void
  Delete(userId: number, key: string, events?: ScoreEvents): void
  BatchGet(userId?: number): ServerCloudBatchGet
  BatchSet(userId: number): ServerCloudBatchSet
  BatchCommit(description: string): ServerCloudCommit
  GetRankList(key: string, start: number, count: number, events: ScoreEvents): void
  GetRankList(
    key: string,
    start: number,
    count: number,
    orderAsc: boolean,
    events: ScoreEvents,
  ): void
  GetUserRank(userId: number, key: string, events: ScoreEvents): void
  GetRankTotal(key: string, events: ScoreEvents): void
  IsOldPlayer(userId: number, events: ScoreEvents): void
  NameSearch(key: string, nameSubstr: string, events?: ScoreEvents): void
  NameExist(key: string, name: string, events?: ScoreEvents): void
}
export interface CloudSceneTarget {
  kind: 'player' | 'world'
  playerId?: number
  ownerId?: number
  worldId?: number
}
export declare const serverCloud: ServerCloud
export interface ServerShop {}
export declare const Shop: {
  getUserOrders(userId: number, callback: (result: ShopUserOrdersResult) => void): void
  getUserOrders(
    userId: number,
    options: ShopUserOrdersOptions | undefined,
    callback: (result: ShopUserOrdersResult) => void,
  ): void
  onDeliver(callback: (context: ShopDeliveryContext) => void): void
}
export interface ShopUserOrdersCursor {
  createdAt: string
  orderId: string
}
export interface ShopUserOrdersOptions {
  startTime?: number
  endTime?: number
  pageSize?: number
  cursor?: ShopUserOrdersCursor
}
export type ShopDeliveryStatus = 'pending_delivery' | 'delivered' | 'retrying' | 'failed'
export interface ShopUserOrder {
  orderId: string
  productId: string
  product: Record<string | number, unknown> | undefined
  amount: string
  deliveryStatus: ShopDeliveryStatus | undefined
  createdAt: number
  deliveredAt: number | undefined
}
export interface ShopUserOrdersResult {
  ok: boolean
  totalAmount?: string
  orderCount?: string
  currency?: string
  orders?: ReadonlyArray<ShopUserOrder>
  nextCursor?: ShopUserOrdersCursor
  error?: string
  message?: string
  httpStatus?: number
  retryable?: boolean
}
export interface ShopDeliveryContext {
  orderId: string
  userId: number
  productId: string
  productJson: string
  conn: Connection | undefined
}
export interface Bone {
  name: string
  nameHash: StringHash | string
  parentIndex: number
  initialPosition: Vector3
  initialRotation: Quaternion
  initialScale: Vector3
  offsetMatrix: Matrix3x4
  animated: boolean
  collisionMask: number
  radius: number
  boundingBox: BoundingBox
  node: Node
  GetFinalWorldTransform(): Matrix3x4
}
export declare const Bone: { (): Bone; 'new'(): Bone }
export interface Skeleton {
  numBones: number
  rootBone: Bone
  FromBones(
    bones: ReadonlyArray<{
      name: string
      parent?: string
      position?: Vector3
      rotation?: Quaternion
      scale?: Vector3
    }>,
  ): Skeleton
  GetNumBones(): number
  GetRootBone(): Bone
  GetBone(name: string): Bone
  GetBone(index: number): Bone
  GetBoneIndex(boneName: string): number
  GetBoneIndex(bone: Bone): number
  GetBoneParent(bone: Bone): Bone
}
export declare const Skeleton: { (): Skeleton; 'new'(): Skeleton }
export interface SkinTextureBuffer extends Omit<Component, 'skinTexture' | 'GetSkinTexture'> {
  skinTexture: Texture2D
  GetSkinTexture(): Texture2D
}
export declare const SkinTextureBuffer: {}
export type SkyAtmosphereTransformMode = number
export declare const ATMOSPHERE_TOP_AT_WORLD_ORIGIN: SkyAtmosphereTransformMode
export declare const ATMOSPHERE_TOP_AT_COMPONENT: SkyAtmosphereTransformMode
export declare const ATMOSPHERE_CENTER_AT_COMPONENT: SkyAtmosphereTransformMode
export interface SkyAtmosphere extends Omit<
  Component,
  | 'renderSky'
  | 'bottomRadius'
  | 'atmosphereHeight'
  | 'groundAlbedo'
  | 'rayleighScattering'
  | 'rayleighScatteringScale'
  | 'rayleighScaleHeight'
  | 'mieScattering'
  | 'mieScatteringScale'
  | 'mieAbsorption'
  | 'mieAbsorptionScale'
  | 'mieScaleHeight'
  | 'mieAnisotropy'
  | 'absorption'
  | 'absorptionScale'
  | 'absorptionTipAltitude'
  | 'absorptionTipValue'
  | 'absorptionWidth'
  | 'multiScatteringFactor'
  | 'skyLuminanceFactor'
  | 'aerialPerspectiveDistanceScale'
  | 'aerialPerspectiveStartDepth'
  | 'traceSampleCountScale'
  | 'transmittanceMinLightElevation'
  | 'transformMode'
  | 'sunLight'
  | 'secondLight'
  | 'planetCenter'
  | 'parameterRevision'
  | 'SetRenderSky'
  | 'GetRenderSky'
  | 'SetBottomRadius'
  | 'GetBottomRadius'
  | 'SetAtmosphereHeight'
  | 'GetAtmosphereHeight'
  | 'SetGroundAlbedo'
  | 'GetGroundAlbedo'
  | 'SetRayleighScattering'
  | 'GetRayleighScattering'
  | 'SetRayleighScatteringScale'
  | 'GetRayleighScatteringScale'
  | 'SetRayleighScaleHeight'
  | 'GetRayleighScaleHeight'
  | 'SetMieScattering'
  | 'GetMieScattering'
  | 'SetMieScatteringScale'
  | 'GetMieScatteringScale'
  | 'SetMieAbsorption'
  | 'GetMieAbsorption'
  | 'SetMieAbsorptionScale'
  | 'GetMieAbsorptionScale'
  | 'SetMieScaleHeight'
  | 'GetMieScaleHeight'
  | 'SetMieAnisotropy'
  | 'GetMieAnisotropy'
  | 'SetAbsorption'
  | 'GetAbsorption'
  | 'SetAbsorptionScale'
  | 'GetAbsorptionScale'
  | 'SetAbsorptionTipAltitude'
  | 'GetAbsorptionTipAltitude'
  | 'SetAbsorptionTipValue'
  | 'GetAbsorptionTipValue'
  | 'SetAbsorptionWidth'
  | 'GetAbsorptionWidth'
  | 'SetMultiScatteringFactor'
  | 'GetMultiScatteringFactor'
  | 'SetSkyLuminanceFactor'
  | 'GetSkyLuminanceFactor'
  | 'SetAerialPerspectiveDistanceScale'
  | 'GetAerialPerspectiveDistanceScale'
  | 'SetAerialPerspectiveStartDepth'
  | 'GetAerialPerspectiveStartDepth'
  | 'SetTraceSampleCountScale'
  | 'GetTraceSampleCountScale'
  | 'SetTransmittanceMinLightElevation'
  | 'GetTransmittanceMinLightElevation'
  | 'SetTransformMode'
  | 'GetTransformMode'
  | 'GetPlanetCenter'
  | 'SetSunLight'
  | 'GetSunLight'
  | 'SetSecondLight'
  | 'GetSecondLight'
  | 'GetParameterRevision'
> {
  renderSky: boolean
  bottomRadius: number
  atmosphereHeight: number
  groundAlbedo: Color
  rayleighScattering: Color
  rayleighScatteringScale: number
  rayleighScaleHeight: number
  mieScattering: Color
  mieScatteringScale: number
  mieAbsorption: Color
  mieAbsorptionScale: number
  mieScaleHeight: number
  mieAnisotropy: number
  absorption: Color
  absorptionScale: number
  absorptionTipAltitude: number
  absorptionTipValue: number
  absorptionWidth: number
  multiScatteringFactor: number
  skyLuminanceFactor: Color
  aerialPerspectiveDistanceScale: number
  aerialPerspectiveStartDepth: number
  traceSampleCountScale: number
  transmittanceMinLightElevation: number
  transformMode: SkyAtmosphereTransformMode
  sunLight: Light
  secondLight: Light
  planetCenter: Vector3
  parameterRevision: number
  SetRenderSky(enable: boolean): undefined
  GetRenderSky(): boolean
  SetBottomRadius(value: number): undefined
  GetBottomRadius(): number
  SetAtmosphereHeight(value: number): undefined
  GetAtmosphereHeight(): number
  SetGroundAlbedo(value: Color): undefined
  GetGroundAlbedo(): Color
  SetRayleighScattering(value: Color): undefined
  GetRayleighScattering(): Color
  SetRayleighScatteringScale(value: number): undefined
  GetRayleighScatteringScale(): number
  SetRayleighScaleHeight(value: number): undefined
  GetRayleighScaleHeight(): number
  SetMieScattering(value: Color): undefined
  GetMieScattering(): Color
  SetMieScatteringScale(value: number): undefined
  GetMieScatteringScale(): number
  SetMieAbsorption(value: Color): undefined
  GetMieAbsorption(): Color
  SetMieAbsorptionScale(value: number): undefined
  GetMieAbsorptionScale(): number
  SetMieScaleHeight(value: number): undefined
  GetMieScaleHeight(): number
  SetMieAnisotropy(value: number): undefined
  GetMieAnisotropy(): number
  SetAbsorption(value: Color): undefined
  GetAbsorption(): Color
  SetAbsorptionScale(value: number): undefined
  GetAbsorptionScale(): number
  SetAbsorptionTipAltitude(value: number): undefined
  GetAbsorptionTipAltitude(): number
  SetAbsorptionTipValue(value: number): undefined
  GetAbsorptionTipValue(): number
  SetAbsorptionWidth(value: number): undefined
  GetAbsorptionWidth(): number
  SetMultiScatteringFactor(value: number): undefined
  GetMultiScatteringFactor(): number
  SetSkyLuminanceFactor(value: Color): undefined
  GetSkyLuminanceFactor(): Color
  SetAerialPerspectiveDistanceScale(value: number): undefined
  GetAerialPerspectiveDistanceScale(): number
  SetAerialPerspectiveStartDepth(value: number): undefined
  GetAerialPerspectiveStartDepth(): number
  SetTraceSampleCountScale(value: number): undefined
  GetTraceSampleCountScale(): number
  SetTransmittanceMinLightElevation(value: number): undefined
  GetTransmittanceMinLightElevation(): number
  SetTransformMode(mode: SkyAtmosphereTransformMode): undefined
  GetTransformMode(): SkyAtmosphereTransformMode
  GetPlanetCenter(): Vector3
  SetSunLight(light: Light): undefined
  GetSunLight(): Light
  SetSecondLight(light: Light): undefined
  GetSecondLight(): Light
  GetParameterRevision(): number
}
export declare const SkyAtmosphere: {}
export type SkyCaptureUpdateMode = number
export declare const SKY_CAPTURE_MANUAL: SkyCaptureUpdateMode
export declare const SKY_CAPTURE_ON_CHANGE: SkyCaptureUpdateMode
export declare const SKY_CAPTURE_CONTINUOUS: SkyCaptureUpdateMode
export type SkyCaptureSource = number
export declare const SKY_CAPTURE_SKYBOX: SkyCaptureSource
export declare const SKY_CAPTURE_ATMOSPHERE: SkyCaptureSource
export interface SkyLightCapture extends Omit<
  Component,
  | 'includeClouds'
  | 'skybox'
  | 'captureSource'
  | 'resolution'
  | 'timeSliced'
  | 'updateMode'
  | 'minCaptureInterval'
  | 'viewMask'
  | 'capturedCubemap'
  | 'ready'
  | 'capturing'
  | 'completedCaptures'
  | 'supported'
  | 'SetIncludeClouds'
  | 'GetIncludeClouds'
  | 'SetCaptureSource'
  | 'GetCaptureSource'
  | 'SetSkybox'
  | 'SetResolution'
  | 'SetTimeSliced'
  | 'SetUpdateMode'
  | 'SetMinCaptureInterval'
  | 'SetViewMask'
  | 'RequestCapture'
  | 'GetSkybox'
  | 'GetResolution'
  | 'GetTimeSliced'
  | 'GetUpdateMode'
  | 'GetMinCaptureInterval'
  | 'GetViewMask'
  | 'GetCapturedCubemap'
  | 'HasCapturedSH'
  | 'IsReady'
  | 'IsCapturing'
  | 'GetCompletedCaptures'
  | 'IsSupported'
> {
  includeClouds: boolean
  skybox: Skybox
  captureSource: SkyCaptureSource
  resolution: number
  timeSliced: boolean
  updateMode: SkyCaptureUpdateMode
  minCaptureInterval: number
  viewMask: number
  capturedCubemap: TextureCube
  ready: boolean
  capturing: boolean
  completedCaptures: number
  supported: boolean
  SetIncludeClouds(enable: boolean): undefined
  GetIncludeClouds(): boolean
  SetCaptureSource(source: SkyCaptureSource): undefined
  GetCaptureSource(): SkyCaptureSource
  SetSkybox(skybox: Skybox | undefined): undefined
  SetResolution(resolution: number): undefined
  SetTimeSliced(enable: boolean): undefined
  SetUpdateMode(mode: SkyCaptureUpdateMode): undefined
  SetMinCaptureInterval(seconds: number): undefined
  SetViewMask(mask: number): undefined
  RequestCapture(): undefined
  GetSkybox(): Skybox
  GetResolution(): number
  GetTimeSliced(): boolean
  GetUpdateMode(): SkyCaptureUpdateMode
  GetMinCaptureInterval(): number
  GetViewMask(): number
  GetCapturedCubemap(): TextureCube | undefined
  HasCapturedSH(): boolean
  IsReady(): boolean
  IsCapturing(): boolean
  GetCompletedCaptures(): number
  IsSupported(): boolean
}
export declare const SkyLightCapture: {}
export interface Skybox extends Omit<StaticModel, never> {}
export declare const Skybox: {}
export interface Slider extends Omit<
  BorderImage,
  | 'orientation'
  | 'range'
  | 'value'
  | 'knob'
  | 'repeatRate'
  | 'SetOrientation'
  | 'SetRange'
  | 'SetValue'
  | 'ChangeValue'
  | 'SetRepeatRate'
  | 'GetOrientation'
  | 'GetRange'
  | 'GetValue'
  | 'GetKnob'
  | 'GetRepeatRate'
> {
  orientation: Orientation
  range: number
  value: number
  knob: BorderImage
  repeatRate: number
  SetOrientation(orientation: Orientation): undefined
  SetRange(range: number): undefined
  SetValue(value: number): undefined
  ChangeValue(delta: number): undefined
  SetRepeatRate(rate: number): undefined
  GetOrientation(): Orientation
  GetRange(): number
  GetValue(): number
  GetKnob(): BorderImage
  GetRepeatRate(): number
}
export declare const Slider: { (): Slider; 'new'(): Slider }
export interface Sound extends Omit<
  ResourceWithMetadata,
  | 'length'
  | 'dataSize'
  | 'sampleSize'
  | 'frequency'
  | 'intFrequency'
  | 'looped'
  | 'sixteenBit'
  | 'stereo'
  | 'compressed'
  | 'LoadRaw'
  | 'LoadRaw'
  | 'LoadWav'
  | 'LoadWav'
  | 'LoadOggVorbis'
  | 'LoadOggVorbis'
  | 'LoadMp3'
  | 'LoadMp3'
  | 'SetSize'
  | 'SetFormat'
  | 'SetLooped'
  | 'SetLoop'
  | 'FixInterpolation'
  | 'GetLength'
  | 'GetDataSize'
  | 'GetSampleSize'
  | 'GetFrequency'
  | 'GetIntFrequency'
  | 'IsLooped'
  | 'IsSixteenBit'
  | 'IsStereo'
  | 'IsCompressed'
> {
  length: number
  dataSize: number
  sampleSize: number
  frequency: number
  intFrequency: number
  looped: boolean
  sixteenBit: boolean
  stereo: boolean
  compressed: boolean
  LoadRaw(source: Deserializer): boolean
  LoadRaw(fileName: string): boolean
  LoadWav(source: Deserializer): boolean
  LoadWav(fileName: string): boolean
  LoadOggVorbis(source: Deserializer): boolean
  LoadOggVorbis(fileName: string): boolean
  LoadMp3(source: Deserializer): boolean
  LoadMp3(fileName: string): boolean
  SetSize(dataSize: number): undefined
  SetFormat(frequency: number, sixteenBit: boolean, stereo: boolean): undefined
  SetLooped(enable: boolean): undefined
  SetLoop(repeatOffset: number, endOffset: number): undefined
  FixInterpolation(): undefined
  GetLength(): number
  GetDataSize(): number
  GetSampleSize(): number
  GetFrequency(): number
  GetIntFrequency(): number
  IsLooped(): boolean
  IsSixteenBit(): boolean
  IsStereo(): boolean
  IsCompressed(): boolean
}
export declare const Sound: { (): Sound; 'new'(): Sound }
export interface SoundListener extends Omit<Component, never> {}
export declare const SoundListener: {}
export interface SoundSource extends Omit<
  Component,
  | 'sound'
  | 'soundType'
  | 'timePosition'
  | 'frequency'
  | 'gain'
  | 'attenuation'
  | 'panning'
  | 'autoRemoveMode'
  | 'playing'
  | 'fadingIn'
  | 'fadingOut'
  | 'declickEnabled'
  | 'Seek'
  | 'Play'
  | 'Play'
  | 'Play'
  | 'Play'
  | 'PlayInSync'
  | 'Stop'
  | 'StopImmediate'
  | 'SetDeclickEnabled'
  | 'GetDeclickEnabled'
  | 'SetSoundType'
  | 'SetFrequency'
  | 'SetGain'
  | 'SetAttenuation'
  | 'SetPanning'
  | 'SetAutoRemoveMode'
  | 'GetSound'
  | 'GetSoundType'
  | 'GetTimePosition'
  | 'GetFrequency'
  | 'GetGain'
  | 'GetAttenuation'
  | 'GetPanning'
  | 'GetAutoRemoveMode'
  | 'IsPlaying'
  | 'IsFadingIn'
  | 'IsFadingOut'
> {
  sound: Sound
  soundType: string
  timePosition: number
  frequency: number
  gain: number
  attenuation: number
  panning: number
  autoRemoveMode: AutoRemoveMode
  playing: boolean
  fadingIn: boolean
  fadingOut: boolean
  declickEnabled: boolean
  Seek(seekTime: number): undefined
  Play(sound: Sound): undefined
  Play(sound: Sound, frequency: number): undefined
  Play(sound: Sound, frequency: number, gain: number): undefined
  Play(sound: Sound, frequency: number, gain: number, panning: number): undefined
  PlayInSync(sound: Sound, reference: SoundSource): undefined
  Stop(): undefined
  StopImmediate(): undefined
  SetDeclickEnabled(enable: boolean): undefined
  GetDeclickEnabled(): boolean
  SetSoundType(type: string): undefined
  SetFrequency(frequency: number): undefined
  SetGain(gain: number): undefined
  SetAttenuation(attenuation: number): undefined
  SetPanning(panning: number): undefined
  SetAutoRemoveMode(mode: AutoRemoveMode): undefined
  GetSound(): Sound
  GetSoundType(): string
  GetTimePosition(): number
  GetFrequency(): number
  GetGain(): number
  GetAttenuation(): number
  GetPanning(): number
  GetAutoRemoveMode(): AutoRemoveMode
  IsPlaying(): boolean
  IsFadingIn(): boolean
  IsFadingOut(): boolean
}
export declare const SoundSource: {}
export type SoundDistanceModel = number
export declare const DISTANCE_LINEAR: SoundDistanceModel
export declare const DISTANCE_INVERSE: SoundDistanceModel
export declare const DISTANCE_EXPONENTIAL: SoundDistanceModel
export type SoundPanningModel = number
export declare const PANNING_LINEAR: SoundPanningModel
export declare const PANNING_EQUAL_POWER: SoundPanningModel
export interface SoundSource3D extends Omit<
  SoundSource,
  | 'nearDistance'
  | 'farDistance'
  | 'innerAngle'
  | 'outerAngle'
  | 'rolloffFactor'
  | 'distanceModel'
  | 'panningModel'
  | 'SetDistanceAttenuation'
  | 'SetAngleAttenuation'
  | 'SetNearDistance'
  | 'SetFarDistance'
  | 'SetInnerAngle'
  | 'SetOuterAngle'
  | 'SetRolloffFactor'
  | 'SetDistanceModel'
  | 'SetPanningModel'
  | 'CalculateAttenuation'
  | 'GetNearDistance'
  | 'GetFarDistance'
  | 'GetInnerAngle'
  | 'GetOuterAngle'
  | 'RollAngleoffFactor'
  | 'GetDistanceModel'
  | 'GetPanningModel'
> {
  nearDistance: number
  farDistance: number
  innerAngle: number
  outerAngle: number
  rolloffFactor: number
  distanceModel: SoundDistanceModel
  panningModel: SoundPanningModel
  SetDistanceAttenuation(
    nearDistance: number,
    farDistance: number,
    rolloffFactor: number,
  ): undefined
  SetAngleAttenuation(innerAngle: number, outerAngle: number): undefined
  SetNearDistance(distance: number): undefined
  SetFarDistance(distance: number): undefined
  SetInnerAngle(angle: number): undefined
  SetOuterAngle(angle: number): undefined
  SetRolloffFactor(factor: number): undefined
  SetDistanceModel(model: SoundDistanceModel): undefined
  SetPanningModel(model: SoundPanningModel): undefined
  CalculateAttenuation(): undefined
  GetNearDistance(): number
  GetFarDistance(): number
  GetInnerAngle(): number
  GetOuterAngle(): number
  RollAngleoffFactor(): number
  GetDistanceModel(): SoundDistanceModel
  GetPanningModel(): SoundPanningModel
}
export declare const SoundSource3D: {}
export interface Sphere {
  // @operator eq(Sphere): boolean
  center: Vector3
  radius: number
  Define(sphere: Sphere): undefined
  Define(center: Vector3, radius: number): undefined
  Define(box: BoundingBox): undefined
  Define(frustum: Frustum): undefined
  Define(poly: Polyhedron): undefined
  Merge(point: Vector3): undefined
  Merge(box: BoundingBox): undefined
  Merge(frustum: Frustum): undefined
  Merge(poly: Polyhedron): undefined
  Merge(sphere: Sphere): undefined
  Clear(): undefined
  Defined(): boolean
  IsInside(point: Vector3): Intersection
  IsInside(sphere: Sphere): Intersection
  IsInside(box: BoundingBox): Intersection
  IsInsideFast(sphere: Sphere): Intersection
  IsInsideFast(box: BoundingBox): Intersection
  Distance(point: Vector3): number
  GetLocalPoint(theta: number, phi: number): Vector3
  GetPoint(theta: number, phi: number): Vector3
}
export declare const Sphere: {
  (sphere: Sphere): Sphere
  (center: Vector3, radius: number): Sphere
  (box: BoundingBox): Sphere
  (frustum: Frustum): Sphere
  (poly: Polyhedron): Sphere
  (): Sphere
  'new'(sphere: Sphere): Sphere
  'new'(sphere: Sphere): Sphere
  'new'(center: Vector3, radius: number): Sphere
  'new'(center: Vector3, radius: number): Sphere
  'new'(box: BoundingBox): Sphere
  'new'(box: BoundingBox): Sphere
  'new'(frustum: Frustum): Sphere
  'new'(frustum: Frustum): Sphere
  'new'(poly: Polyhedron): Sphere
  'new'(poly: Polyhedron): Sphere
  'new'(): Sphere
}
export interface SpineBone extends Omit<
  RefCounted,
  | 'IsValid'
  | 'GetName'
  | 'GetX'
  | 'GetY'
  | 'SetX'
  | 'SetY'
  | 'GetRotation'
  | 'SetRotation'
  | 'GetScaleX'
  | 'GetScaleY'
  | 'SetScaleX'
  | 'SetScaleY'
  | 'GetWorldX'
  | 'GetWorldY'
  | 'GetWorldRotation'
  | 'GetWorldScaleX'
  | 'GetWorldScaleY'
  | 'SetAppliedValid'
  | 'IsActive'
  | 'GetParent'
  | 'WorldToLocal'
  | 'LocalToWorld'
> {
  IsValid(): boolean
  GetName(): string
  GetX(): number
  GetY(): number
  SetX(x: number): undefined
  SetY(y: number): undefined
  GetRotation(): number
  SetRotation(degrees: number): undefined
  GetScaleX(): number
  GetScaleY(): number
  SetScaleX(sx: number): undefined
  SetScaleY(sy: number): undefined
  GetWorldX(): number
  GetWorldY(): number
  GetWorldRotation(): number
  GetWorldScaleX(): number
  GetWorldScaleY(): number
  SetAppliedValid(valid: boolean): undefined
  IsActive(): boolean
  GetParent(): SpineBone
  WorldToLocal(worldX: number, worldY: number): undefined
  LocalToWorld(localX: number, localY: number): undefined
}
export declare const SpineBone: {}
export interface SpineSlot extends Omit<
  RefCounted,
  | 'IsValid'
  | 'GetName'
  | 'GetBone'
  | 'HasDarkColor'
  | 'GetColor'
  | 'SetColor'
  | 'GetDarkColor'
  | 'SetDarkColor'
  | 'SetToSetupPose'
> {
  IsValid(): boolean
  GetName(): string
  GetBone(): SpineBone
  HasDarkColor(): boolean
  GetColor(): undefined
  SetColor(r: number, g: number, b: number, a: number): undefined
  GetDarkColor(): undefined
  SetDarkColor(r: number, g: number, b: number): undefined
  SetToSetupPose(): undefined
}
export declare const SpineSlot: {}
export interface SpineInstance extends Omit<
  Object,
  | 'Load'
  | 'Unload'
  | 'Update'
  | 'UpdateWorldTransform'
  | 'SetAnimation'
  | 'AddAnimation'
  | 'SetEmptyAnimation'
  | 'AddEmptyAnimation'
  | 'ClearTrack'
  | 'ClearTracks'
  | 'SetDefaultMix'
  | 'SetSpeed'
  | 'GetSpeed'
  | 'SetTimeScale'
  | 'GetTimeScale'
  | 'SetFlipX'
  | 'SetFlipY'
  | 'SetSkin'
  | 'SetToSetupPose'
  | 'SetBonesToSetupPose'
  | 'SetSlotsToSetupPose'
  | 'SetPosition'
  | 'SetScale'
  | 'FindBone'
  | 'FindSlot'
  | 'SetColor'
  | 'GetColor'
  | 'GetDataWidth'
  | 'GetDataHeight'
  | 'GetDataX'
  | 'GetDataY'
  | 'IsLoaded'
  | 'IsAnimationComplete'
  | 'GetTrackTime'
  | 'GetAnimationDuration'
  | 'GetTrackAlpha'
  | 'SetTrackAlpha'
  | 'SetPremultipliedAlpha'
  | 'IsPremultipliedAlpha'
  | 'GetAnimationNames'
  | 'GetSkinNames'
  | 'GetBoneNames'
  | 'GetSlotNames'
  | 'SetAttachment'
  | 'SetMix'
  | 'SetCompleteListener'
  | 'SetStartListener'
  | 'SetEndListener'
  | 'SetDisposeListener'
  | 'SetEventListener'
> {
  Load(skeletonPath: string): boolean
  Unload(): undefined
  Update(dt: number): undefined
  UpdateWorldTransform(): undefined
  SetAnimation(trackIndex: number, name: string, loop: boolean): boolean
  AddAnimation(trackIndex: number, name: string, loop: boolean, delay: number): boolean
  SetEmptyAnimation(trackIndex: number, mixDuration: number): undefined
  AddEmptyAnimation(trackIndex: number, mixDuration: number, delay: number): undefined
  ClearTrack(trackIndex: number): undefined
  ClearTracks(): undefined
  SetDefaultMix(duration: number): undefined
  SetSpeed(speed: number): undefined
  GetSpeed(): number
  SetTimeScale(timeScale: number): undefined
  GetTimeScale(): number
  SetFlipX(flip: boolean): undefined
  SetFlipY(flip: boolean): undefined
  SetSkin(skinName: string): undefined
  SetToSetupPose(): undefined
  SetBonesToSetupPose(): undefined
  SetSlotsToSetupPose(): undefined
  SetPosition(x: number, y: number): undefined
  SetScale(scaleX: number, scaleY: number): undefined
  FindBone(name: string): SpineBone
  FindSlot(name: string): SpineSlot
  SetColor(r: number, g: number, b: number, a?: number): undefined
  GetColor(): undefined
  GetDataWidth(): number
  GetDataHeight(): number
  GetDataX(): number
  GetDataY(): number
  IsLoaded(): boolean
  IsAnimationComplete(trackIndex: number): boolean
  GetTrackTime(trackIndex: number): number
  GetAnimationDuration(trackIndex: number): number
  GetTrackAlpha(trackIndex: number): number
  SetTrackAlpha(trackIndex: number, alpha: number): undefined
  SetPremultipliedAlpha(pma: boolean): undefined
  IsPremultipliedAlpha(): boolean
  GetAnimationNames(): ReadonlyArray<string>
  GetSkinNames(): ReadonlyArray<string>
  GetBoneNames(): ReadonlyArray<string>
  GetSlotNames(): ReadonlyArray<string>
  SetAttachment(slotName: string, attachmentName: string): undefined
  SetMix(fromAnim: string, toAnim: string, duration: number): undefined
  SetCompleteListener(fn: (...args: unknown[]) => unknown): undefined
  SetStartListener(fn: (...args: unknown[]) => unknown): undefined
  SetEndListener(fn: (...args: unknown[]) => unknown): undefined
  SetDisposeListener(fn: (...args: unknown[]) => unknown): undefined
  SetEventListener(fn: (...args: unknown[]) => unknown): undefined
}
export declare const SpineInstance: {}
export declare function nvgSpineCreate(ctx: NVGContextWrapper): SpineInstance
export declare function nvgSpineRender(ctx: NVGContextWrapper, instance: SpineInstance): undefined
export declare function nvgGetRenderStats(ctx: NVGContextWrapper): number
export type InterpolationMode = number
export declare const BEZIER_CURVE: InterpolationMode
export declare const CATMULL_ROM_CURVE: InterpolationMode
export declare const LINEAR_CURVE: InterpolationMode
export declare const CATMULL_ROM_FULL_CURVE: InterpolationMode
export interface Spline {
  // @operator eq(Spline): boolean
  interpolationMode: InterpolationMode
  GetPoint(f: number): Variant
  GetKnot(index: number): Variant
  SetKnot(knot: VariantInput, param1: number): undefined
  AddKnot(knot: VariantInput): undefined
  AddKnot(knot: VariantInput, index: number): undefined
  RemoveKnot(): undefined
  RemoveKnot(index: number): undefined
  Clear(): undefined
}
export declare const Spline: {
  (mode: InterpolationMode): Spline
  (rhs: Spline): Spline
  (): Spline
  'new'(mode: InterpolationMode): Spline
  'new'(mode: InterpolationMode): Spline
  'new'(rhs: Spline): Spline
  'new'(rhs: Spline): Spline
  'new'(): Spline
}
export interface SplinePath extends Omit<
  Component,
  | 'interpolationMode'
  | 'speed'
  | 'length'
  | 'controlledNode'
  | 'AddControlPoint'
  | 'RemoveControlPoint'
  | 'ClearControlPoints'
  | 'SetInterpolationMode'
  | 'SetPosition'
  | 'SetControlledNode'
  | 'GetInterpolationMode'
  | 'GetSpeed'
  | 'GetLength'
  | 'GetPosition'
  | 'GetControlledNode'
  | 'GetPoint'
  | 'Move'
  | 'Reset'
  | 'IsFinished'
> {
  interpolationMode: InterpolationMode
  speed: number
  length: number
  controlledNode: Node
  AddControlPoint(point: Node, index?: number): undefined
  RemoveControlPoint(point: Node): undefined
  ClearControlPoints(): undefined
  SetInterpolationMode(mode: InterpolationMode): undefined
  SetPosition(factor: number): undefined
  SetControlledNode(controlled: Node): undefined
  GetInterpolationMode(): InterpolationMode
  GetSpeed(): number
  GetLength(): number
  GetPosition(): Vector3
  GetControlledNode(): Node
  GetPoint(factor: number): Vector3
  Move(timeStep: number): undefined
  Reset(): undefined
  IsFinished(): boolean
}
export declare const SplinePath: {}
export interface Sprite extends Omit<
  UIElement,
  | 'position'
  | 'hotSpot'
  | 'scale'
  | 'rotation'
  | 'texture'
  | 'imageRect'
  | 'blendMode'
  | 'transform'
  | 'SetPosition'
  | 'SetPosition'
  | 'SetHotSpot'
  | 'SetHotSpot'
  | 'SetScale'
  | 'SetScale'
  | 'SetScale'
  | 'SetRotation'
  | 'SetTexture'
  | 'SetImageRect'
  | 'SetFullImageRect'
  | 'SetBlendMode'
  | 'GetPosition'
  | 'GetHotSpot'
  | 'GetScale'
  | 'GetRotation'
  | 'GetTexture'
  | 'GetImageRect'
  | 'GetBlendMode'
  | 'GetTransform'
> {
  position: Vector2
  hotSpot: IntVector2
  scale: Vector2
  rotation: number
  texture: Texture
  imageRect: IntRect
  blendMode: BlendMode
  transform: Matrix3x4
  SetPosition(position: Vector2): undefined
  SetPosition(x: number, y: number): undefined
  SetHotSpot(hotSpot: IntVector2): undefined
  SetHotSpot(x: number, y: number): undefined
  SetScale(scale: Vector2): undefined
  SetScale(x: number, y: number): undefined
  SetScale(scale: number): undefined
  SetRotation(angle: number): undefined
  SetTexture(texture: Texture): undefined
  SetImageRect(rect: IntRect): undefined
  SetFullImageRect(): undefined
  SetBlendMode(mode: BlendMode): undefined
  GetPosition(): Vector2
  GetHotSpot(): IntVector2
  GetScale(): Vector2
  GetRotation(): number
  GetTexture(): Texture
  GetImageRect(): IntRect
  GetBlendMode(): BlendMode
  GetTransform(): Matrix3x4
}
export declare const Sprite: { (): Sprite; 'new'(): Sprite }
export interface Sprite2D extends Omit<
  Resource,
  | 'texture'
  | 'rectangle'
  | 'hotSpot'
  | 'offset'
  | 'textureEdgeOffset'
  | 'spriteSheet'
  | 'SetTexture'
  | 'SetRectangle'
  | 'SetHotSpot'
  | 'SetOffset'
  | 'SetTextureEdgeOffset'
  | 'SetSpriteSheet'
  | 'GetTexture'
  | 'GetRectangle'
  | 'GetHotSpot'
  | 'GetOffset'
  | 'GetTextureEdgeOffset'
  | 'GetSpriteSheet'
> {
  texture: Texture2D
  rectangle: IntRect
  hotSpot: Vector2
  offset: IntVector2
  textureEdgeOffset: number
  spriteSheet: SpriteSheet2D
  SetTexture(texture: Texture2D): undefined
  SetRectangle(rectangle: IntRect): undefined
  SetHotSpot(hotSpot: Vector2): undefined
  SetOffset(offset: IntVector2): undefined
  SetTextureEdgeOffset(offset: number): undefined
  SetSpriteSheet(spriteSheet: SpriteSheet2D): undefined
  GetTexture(): Texture2D
  GetRectangle(): IntRect
  GetHotSpot(): Vector2
  GetOffset(): IntVector2
  GetTextureEdgeOffset(): number
  GetSpriteSheet(): SpriteSheet2D
}
export declare const Sprite2D: {}
export interface SpriteSheet2D extends Omit<
  Resource,
  'texture' | 'SetTexture' | 'GetTexture' | 'GetSprite' | 'DefineSprite'
> {
  texture: Texture2D
  SetTexture(texture: Texture2D): undefined
  GetTexture(): Texture2D
  GetSprite(name: string): Sprite2D
  DefineSprite(name: string, rectangle: IntRect, hotSpot?: Vector2): undefined
}
export declare const SpriteSheet2D: {}
export interface StaticModel extends Omit<
  Drawable,
  | 'model'
  | 'material'
  | 'boundingBox'
  | 'numGeometries'
  | 'occlusionLodLevel'
  | 'useInstanceColor'
  | 'instanceColor'
  | 'useInstanceCustomData'
  | 'instanceCustomData'
  | 'SetModel'
  | 'SetMaterial'
  | 'SetMaterial'
  | 'SetOcclusionLodLevel'
  | 'ApplyMaterialList'
  | 'GetModel'
  | 'GetNumGeometries'
  | 'GetMaterial'
  | 'GetMaterial'
  | 'GetOcclusionLodLevel'
  | 'IsInside'
  | 'IsInsideLocal'
  | 'SetInstanceColor'
  | 'GetInstanceColor'
  | 'SetInstanceCustomData'
  | 'GetInstanceCustomData'
> {
  model: Model
  material: Material
  boundingBox: BoundingBox
  numGeometries: number
  occlusionLodLevel: number
  useInstanceColor: boolean
  instanceColor: Color
  useInstanceCustomData: boolean
  instanceCustomData: Vector4
  SetModel(model: Model): undefined
  SetMaterial(material: Material): undefined
  SetMaterial(index: number, material: Material): boolean
  SetOcclusionLodLevel(level: number): undefined
  ApplyMaterialList(fileName?: string): undefined
  GetModel(): Model
  GetNumGeometries(): number
  GetMaterial(): Material
  GetMaterial(index: number): Material
  GetOcclusionLodLevel(): number
  IsInside(point: Vector3): boolean
  IsInsideLocal(point: Vector3): boolean
  SetInstanceColor(color: Color): undefined
  GetInstanceColor(): Color
  SetInstanceCustomData(data: Vector4): undefined
  GetInstanceCustomData(): Vector4
}
export declare const StaticModel: {}
export interface StaticModelGroup extends Omit<
  StaticModel,
  | 'numInstanceNodes'
  | 'AddInstanceNode'
  | 'RemoveInstanceNode'
  | 'RemoveAllInstanceNodes'
  | 'GetNumInstanceNodes'
  | 'GetInstanceNode'
> {
  numInstanceNodes: number
  AddInstanceNode(node: Node): undefined
  RemoveInstanceNode(node: Node): undefined
  RemoveAllInstanceNodes(): undefined
  GetNumInstanceNodes(): number
  GetInstanceNode(index: number): Node
}
export declare const StaticModelGroup: {}
export interface MergedStaticModel extends Omit<
  StaticModel,
  'numSources' | 'GetNumSources' | 'GetSource'
> {
  numSources: number
  GetNumSources(): number
  GetSource(index: number): StaticModel
}
export declare const MergedStaticModel: {}
export interface StaticModelMerger extends Omit<
  Component,
  | 'cellSize'
  | 'instanceThreshold'
  | 'keepVertexData'
  | 'merged'
  | 'numSourceDrawables'
  | 'numMergedDrawables'
  | 'numSkipped'
  | 'Merge'
  | 'Unmerge'
  | 'SetCellSize'
  | 'GetCellSize'
  | 'SetInstanceThreshold'
  | 'GetInstanceThreshold'
  | 'SetKeepVertexData'
  | 'GetKeepVertexData'
  | 'IsMerged'
  | 'GetNumSourceDrawables'
  | 'GetNumMergedDrawables'
  | 'GetNumSkipped'
  | 'GetMergedDrawable'
> {
  cellSize: number
  instanceThreshold: number
  keepVertexData: boolean
  merged: boolean
  numSourceDrawables: number
  numMergedDrawables: number
  numSkipped: number
  Merge(): boolean
  Unmerge(): undefined
  SetCellSize(size: number): undefined
  GetCellSize(): number
  SetInstanceThreshold(threshold: number): undefined
  GetInstanceThreshold(): number
  SetKeepVertexData(enable: boolean): undefined
  GetKeepVertexData(): boolean
  IsMerged(): boolean
  GetNumSourceDrawables(): number
  GetNumMergedDrawables(): number
  GetNumSkipped(): number
  GetMergedDrawable(index: number): MergedStaticModel
}
export declare const StaticModelMerger: {}
export interface StaticSprite2D extends Omit<
  Drawable2D,
  | 'sprite'
  | 'blendMode'
  | 'flipX'
  | 'flipY'
  | 'swapXY'
  | 'color'
  | 'alpha'
  | 'useHotSpot'
  | 'hotSpot'
  | 'customMaterial'
  | 'drawRect'
  | 'useDrawRect'
  | 'textureRect'
  | 'useTextureRect'
  | 'SetSprite'
  | 'SetBlendMode'
  | 'SetFlip'
  | 'SetFlipX'
  | 'SetFlipY'
  | 'SetSwapXY'
  | 'SetColor'
  | 'SetAlpha'
  | 'SetUseHotSpot'
  | 'SetHotSpot'
  | 'SetUseDrawRect'
  | 'SetDrawRect'
  | 'SetUseTextureRect'
  | 'SetTextureRect'
  | 'SetCustomMaterial'
  | 'GetSprite'
  | 'GetBlendMode'
  | 'GetFlipX'
  | 'GetFlipY'
  | 'GetSwapXY'
  | 'GetColor'
  | 'GetAlpha'
  | 'GetUseHotSpot'
  | 'GetHotSpot'
  | 'GetUseDrawRect'
  | 'GetDrawRect'
  | 'GetUseTextureRect'
  | 'GetTextureRect'
  | 'GetCustomMaterial'
> {
  sprite: Sprite2D
  blendMode: BlendMode
  flipX: boolean
  flipY: boolean
  swapXY: boolean
  color: Color
  alpha: number
  useHotSpot: boolean
  hotSpot: Vector2
  customMaterial: Material
  drawRect: Rect
  useDrawRect: boolean
  textureRect: Rect
  useTextureRect: boolean
  SetSprite(sprite: Sprite2D): undefined
  SetBlendMode(mode: BlendMode): undefined
  SetFlip(flipX: boolean, flipY: boolean, swapXY?: boolean): undefined
  SetFlipX(flipX: boolean): undefined
  SetFlipY(flipY: boolean): undefined
  SetSwapXY(swapXY: boolean): undefined
  SetColor(color: Color): undefined
  SetAlpha(alpha: number): undefined
  SetUseHotSpot(useHotSpot: boolean): undefined
  SetHotSpot(hotspot: Vector2): undefined
  SetUseDrawRect(useDrawRect: boolean): undefined
  SetDrawRect(rect: Rect): undefined
  SetUseTextureRect(useTextureRect: boolean): undefined
  SetTextureRect(rect: Rect): undefined
  SetCustomMaterial(customMaterial: Material): undefined
  GetSprite(): Sprite2D
  GetBlendMode(): BlendMode
  GetFlipX(): boolean
  GetFlipY(): boolean
  GetSwapXY(): boolean
  GetColor(): Color
  GetAlpha(): number
  GetUseHotSpot(): boolean
  GetHotSpot(): Vector2
  GetUseDrawRect(): boolean
  GetDrawRect(): Rect
  GetUseTextureRect(): boolean
  GetTextureRect(): Rect
  GetCustomMaterial(): Material
}
export declare const StaticSprite2D: {}
export interface StretchableSprite2D extends Omit<
  StaticSprite2D,
  'border' | 'SetBorder' | 'GetBorder'
> {
  border: IntRect
  SetBorder(border: IntRect): undefined
  GetBorder(): IntRect
}
export declare const StretchableSprite2D: {}
export interface StringHash {
  // @operator add(StringHash|string): StringHash|string
  // @operator eq(StringHash|string): boolean
  // @operator lt(StringHash|string): boolean
  ZERO: StringHash | string
  value: number
  Value(): number
  ToString(): string
  ToHash(): number
  Calculate(str: string, hash?: number): number
}
export declare const StringHash: {
  (rhs: StringHash | string): StringHash
  (str: string): StringHash
  (): StringHash
  'new'(rhs: StringHash | string): StringHash
  'new'(rhs: StringHash | string): StringHash
  'new'(str: string): StringHash
  'new'(str: string): StringHash
  'new'(): StringHash
}
export declare function ToBool(source: string): boolean
export declare function ToFloat(source: string): number
export declare function ToInt(source: string, base?: number): number
export declare function ToUInt(source: string, base?: number): number
export declare function ToInt64(source: string, base?: number): number
export declare function ToUInt64(source: string, base?: number): number
export declare function ToColor(source: string): Color
export declare function ToIntRect(source: string): IntRect
export declare function ToIntVector2(source: string): IntVector2
export declare function ToIntVector3(source: string): IntVector3
export declare function ToQuaternion(source: string): Quaternion
export declare function ToRect(source: string): Rect
export declare function ToVector2(source: string): Vector2
export declare function ToVector3(source: string): Vector3
export declare function ToVector4(source: string, allowMissingCoords?: boolean): Vector4
export declare function ToMatrix3(source: string): Matrix3
export declare function ToMatrix3x4(source: string): Matrix3x4
export declare function ToMatrix4(source: string): Matrix4
export declare function ToString(value: (...args: unknown[]) => unknown | string): string
export declare function ToStringHex(value: number): string
export declare function IsAlpha(ch: number): boolean
export declare function IsDigit(ch: number): boolean
export declare function ToUpper(ch: number): number
export declare function ToLower(ch: number): number
export interface SvgResource extends Omit<Resource, never> {}
export declare const SvgResource: {}
export interface SvgElement extends Omit<
  RefCounted,
  | 'valid'
  | 'id'
  | 'tagName'
  | 'localName'
  | 'parentElement'
  | 'transformOrigin'
  | 'translate'
  | 'rotate'
  | 'scale'
  | 'fill'
  | 'stroke'
  | 'color'
  | 'stopColor'
  | 'stopOpacity'
  | 'colorInterpolation'
  | 'opacity'
  | 'display'
  | 'visibility'
  | 'pointerEvents'
  | 'strokeLinecap'
  | 'strokeLinejoin'
  | 'fillRule'
  | 'clipRule'
  | 'paintOrder'
  | 'fillOpacity'
  | 'strokeOpacity'
  | 'strokeMiterlimit'
  | 'clipPath'
  | 'strokeWidth'
  | 'strokeDashoffset'
  | 'strokeDasharray'
  | 'overflow'
  | 'cubicPathPoints'
  | 'IsValid'
  | 'GetId'
  | 'GetTagName'
  | 'GetLocalName'
  | 'GetParentElement'
  | 'GetElementById'
  | 'SetTransformOrigin'
  | 'SetTransformOrigin'
  | 'GetTransformOrigin'
  | 'SetTranslate'
  | 'SetTranslate'
  | 'GetTranslate'
  | 'SetRotate'
  | 'GetRotate'
  | 'SetScale'
  | 'SetScale'
  | 'GetScale'
  | 'SetTransformOverride'
  | 'ClearTransformOverride'
  | 'SetFill'
  | 'SetFill'
  | 'GetFill'
  | 'SetStroke'
  | 'SetStroke'
  | 'GetStroke'
  | 'SetColor'
  | 'SetColor'
  | 'GetColor'
  | 'SetStopColor'
  | 'SetStopColor'
  | 'GetStopColor'
  | 'SetStopOpacity'
  | 'GetStopOpacity'
  | 'SetColorInterpolation'
  | 'GetColorInterpolation'
  | 'ClearFillOverride'
  | 'SetOpacity'
  | 'GetOpacity'
  | 'SetDisplay'
  | 'GetDisplay'
  | 'GetVisibility'
  | 'SetVisibility'
  | 'SetPointerEvents'
  | 'GetPointerEvents'
  | 'SetStrokeLinecap'
  | 'GetStrokeLinecap'
  | 'SetStrokeLinejoin'
  | 'GetStrokeLinejoin'
  | 'SetFillRule'
  | 'GetFillRule'
  | 'SetClipRule'
  | 'GetClipRule'
  | 'SetPaintOrder'
  | 'GetPaintOrder'
  | 'SetFillOpacity'
  | 'GetFillOpacity'
  | 'SetStrokeOpacity'
  | 'GetStrokeOpacity'
  | 'SetStrokeMiterlimit'
  | 'GetStrokeMiterlimit'
  | 'SetClipPath'
  | 'GetClipPath'
  | 'SetStrokeWidth'
  | 'SetStrokeWidth'
  | 'GetStrokeWidth'
  | 'SetStrokeDashoffset'
  | 'SetStrokeDashoffset'
  | 'GetStrokeDashoffset'
  | 'SetStrokeDasharray'
  | 'SetStrokeDasharray'
  | 'GetStrokeDasharray'
  | 'SetOverflow'
  | 'GetOverflow'
  | 'ClearStyleOverride'
  | 'SetLine'
  | 'GetCubicPathPoints'
  | 'SetCubicPathPoints'
  | 'BindKeyframes'
> {
  valid: boolean
  id: string
  tagName: string
  localName: string
  parentElement: SvgElement
  transformOrigin: Vector2
  translate: Vector2
  rotate: number
  scale: Vector2
  fill: string
  stroke: string
  color: Color
  stopColor: string
  stopOpacity: number
  colorInterpolation: 'sRGB' | 'linearRGB' | 'auto' | ''
  opacity: number
  display: string
  visibility: string
  pointerEvents:
    | 'none'
    | 'auto'
    | 'visiblePainted'
    | 'visibleFill'
    | 'visibleStroke'
    | 'visible'
    | 'painted'
    | 'fill'
    | 'stroke'
    | 'all'
    | ''
  strokeLinecap: 'butt' | 'round' | 'square' | ''
  strokeLinejoin: 'miter' | 'round' | 'bevel' | ''
  fillRule: 'nonzero' | 'evenodd' | ''
  clipRule: 'nonzero' | 'evenodd' | ''
  paintOrder:
    | 'normal'
    | 'fill'
    | 'stroke'
    | 'markers'
    | 'fill stroke'
    | 'fill markers'
    | 'stroke fill'
    | 'stroke markers'
    | 'markers fill'
    | 'markers stroke'
    | 'fill stroke markers'
    | 'fill markers stroke'
    | 'stroke fill markers'
    | 'stroke markers fill'
    | 'markers fill stroke'
    | 'markers stroke fill'
    | ''
  fillOpacity: number
  strokeOpacity: number
  strokeMiterlimit: number
  clipPath: string
  strokeWidth: number
  strokeDashoffset: number
  strokeDasharray: ReadonlyArray<number>
  overflow: 'visible' | 'hidden' | 'scroll' | 'auto' | ''
  cubicPathPoints: ReadonlyArray<Vector2>
  IsValid(): boolean
  GetId(): string
  GetTagName(): string
  GetLocalName(): string
  GetParentElement(): SvgElement
  GetElementById(id: string): SvgElement
  SetTransformOrigin(x: number, y: number): boolean
  SetTransformOrigin(origin: Vector2): boolean
  GetTransformOrigin(): Vector2
  SetTranslate(x: number, y: number): boolean
  SetTranslate(translate: Vector2): boolean
  GetTranslate(): Vector2
  SetRotate(degrees: number): boolean
  GetRotate(): number
  SetScale(x: number, y: number): boolean
  SetScale(scale: Vector2): boolean
  GetScale(): Vector2
  SetTransformOverride(a: number, b: number, c: number, d: number, e: number, f: number): boolean
  ClearTransformOverride(): boolean
  SetFill(color: Color): boolean
  SetFill(value: string): boolean
  GetFill(): string
  SetStroke(color: Color): boolean
  SetStroke(value: string): boolean
  GetStroke(): string
  SetColor(color: Color): boolean
  SetColor(value: string): boolean
  GetColor(): Color
  SetStopColor(color: Color): boolean
  SetStopColor(value: string): boolean
  GetStopColor(): string
  SetStopOpacity(value: number): boolean
  GetStopOpacity(): number
  SetColorInterpolation(value: 'sRGB' | 'linearRGB' | 'auto'): boolean
  GetColorInterpolation(): 'sRGB' | 'linearRGB' | ''
  ClearFillOverride(): boolean
  SetOpacity(opacity: number): boolean
  GetOpacity(): number
  SetDisplay(display: string): boolean
  GetDisplay(): string
  GetVisibility(): string
  SetVisibility(visibility: string): boolean
  SetPointerEvents(
    value:
      | 'none'
      | 'auto'
      | 'visiblePainted'
      | 'visibleFill'
      | 'visibleStroke'
      | 'visible'
      | 'painted'
      | 'fill'
      | 'stroke'
      | 'all',
  ): boolean
  GetPointerEvents():
    | 'none'
    | 'auto'
    | 'visiblePainted'
    | 'visibleFill'
    | 'visibleStroke'
    | 'visible'
    | 'painted'
    | 'fill'
    | 'stroke'
    | 'all'
    | ''
  SetStrokeLinecap(value: 'butt' | 'round' | 'square'): boolean
  GetStrokeLinecap(): 'butt' | 'round' | 'square' | ''
  SetStrokeLinejoin(value: 'miter' | 'round' | 'bevel'): boolean
  GetStrokeLinejoin(): 'miter' | 'round' | 'bevel' | ''
  SetFillRule(value: 'nonzero' | 'evenodd'): boolean
  GetFillRule(): 'nonzero' | 'evenodd' | ''
  SetClipRule(value: 'nonzero' | 'evenodd'): boolean
  GetClipRule(): 'nonzero' | 'evenodd' | ''
  SetPaintOrder(
    value:
      | 'normal'
      | 'fill'
      | 'stroke'
      | 'markers'
      | 'fill stroke'
      | 'fill markers'
      | 'stroke fill'
      | 'stroke markers'
      | 'markers fill'
      | 'markers stroke'
      | 'fill stroke markers'
      | 'fill markers stroke'
      | 'stroke fill markers'
      | 'stroke markers fill'
      | 'markers fill stroke'
      | 'markers stroke fill',
  ): boolean
  GetPaintOrder(): 'fill stroke' | 'stroke fill' | ''
  SetFillOpacity(value: number): boolean
  GetFillOpacity(): number
  SetStrokeOpacity(value: number): boolean
  GetStrokeOpacity(): number
  SetStrokeMiterlimit(value: number): boolean
  GetStrokeMiterlimit(): number
  SetClipPath(value: string): boolean
  GetClipPath(): string
  SetStrokeWidth(value: string): boolean
  SetStrokeWidth(value: number): boolean
  GetStrokeWidth(): number
  SetStrokeDashoffset(value: string): boolean
  SetStrokeDashoffset(value: number): boolean
  GetStrokeDashoffset(): number
  SetStrokeDasharray(value: string): boolean
  SetStrokeDasharray(values: ReadonlyArray<number>): boolean
  GetStrokeDasharray(): ReadonlyArray<number>
  SetOverflow(value: 'visible' | 'hidden' | 'scroll' | 'auto'): boolean
  GetOverflow(): 'visible' | 'hidden' | ''
  ClearStyleOverride(
    property:
      | 'fill'
      | 'stroke'
      | 'color'
      | 'opacity'
      | 'fill-opacity'
      | 'stroke-opacity'
      | 'stroke-width'
      | 'stroke-miterlimit'
      | 'stroke-dasharray'
      | 'stroke-dashoffset'
      | 'paint-order'
      | 'stroke-linecap'
      | 'stroke-linejoin'
      | 'fill-rule'
      | 'clip-rule'
      | 'visibility'
      | 'display'
      | 'clip-path'
      | 'pointer-events'
      | 'stop-color'
      | 'stop-opacity'
      | 'overflow'
      | 'color-interpolation',
  ): boolean
  SetLine(x1: number, y1: number, x2: number, y2: number): boolean
  GetCubicPathPoints(): ReadonlyArray<Vector2>
  SetCubicPathPoints(points: ReadonlyArray<Vector2>): boolean
  BindKeyframes(
    property: string,
    values: string,
    keyTimes: string,
    duration: number,
    loop: boolean,
    transformType?: string,
  ): boolean
}
export declare const SvgElement: {}
export interface SvgInstance extends Omit<
  Object,
  | 'currentTime'
  | 'playbackRate'
  | 'animationsPaused'
  | 'loaded'
  | 'error'
  | 'width'
  | 'height'
  | 'Load'
  | 'Unload'
  | 'Update'
  | 'SetCurrentTime'
  | 'UnpauseAnimations'
  | 'PauseAnimations'
  | 'SetPlaybackRate'
  | 'GetPlaybackRate'
  | 'GetCurrentTime'
  | 'AnimationsPaused'
  | 'IsLoaded'
  | 'GetError'
  | 'GetWidth'
  | 'GetHeight'
  | 'GetElementById'
  | 'ElementFromPoint'
  | 'ElementsFromPoint'
> {
  currentTime: number
  playbackRate: number
  animationsPaused: boolean
  loaded: boolean
  error: string
  width: number
  height: number
  Load(path: string): boolean
  Unload(): undefined
  Update(dt: number): undefined
  SetCurrentTime(seconds: number): boolean
  UnpauseAnimations(): undefined
  PauseAnimations(): undefined
  SetPlaybackRate(speed: number): boolean
  GetPlaybackRate(): number
  GetCurrentTime(): number
  AnimationsPaused(): boolean
  IsLoaded(): boolean
  GetError(): string
  GetWidth(): number
  GetHeight(): number
  GetElementById(id: string): SvgElement
  ElementFromPoint(x: number, y: number, tolerance?: number): SvgElement
  ElementsFromPoint(x: number, y: number, tolerance?: number): ReadonlyArray<SvgElement>
}
export declare const SvgInstance: {}
export declare function nvgSvgCreate(ctx: NVGContextWrapper): SvgInstance
export declare function nvgSvgRender(ctx: NVGContextWrapper, instance: SvgInstance): boolean
export type PassLightingMode = number
export declare const LIGHTING_UNLIT: PassLightingMode
export declare const LIGHTING_PERVERTEX: PassLightingMode
export declare const LIGHTING_PERPIXEL: PassLightingMode
export interface Pass extends Omit<
  RefCounted,
  | 'name'
  | 'index'
  | 'blendMode'
  | 'cullMode'
  | 'depthTestMode'
  | 'lightingMode'
  | 'depthWrite'
  | 'alphaToCoverage'
  | 'desktop'
  | 'vertexShader'
  | 'pixelShader'
  | 'vertexShaderDefines'
  | 'pixelShaderDefines'
  | 'vertexShaderDefineExcludes'
  | 'pixelShaderDefineExcludes'
  | 'SetBlendMode'
  | 'SetCullMode'
  | 'SetDepthTestMode'
  | 'SetLightingMode'
  | 'SetDepthWrite'
  | 'SetAlphaToCoverage'
  | 'SetIsDesktop'
  | 'SetVertexShader'
  | 'SetPixelShader'
  | 'SetVertexShaderDefines'
  | 'SetPixelShaderDefines'
  | 'SetVertexShaderDefineExcludes'
  | 'SetPixelShaderDefineExcludes'
  | 'ReleaseShaders'
  | 'GetName'
  | 'GetIndex'
  | 'GetCullMode'
  | 'GetBlendMode'
  | 'GetDepthTestMode'
  | 'GetLightingMode'
  | 'GetDepthWrite'
  | 'GetAlphaToCoverage'
  | 'IsDesktop'
  | 'GetVertexShader'
  | 'GetPixelShader'
  | 'GetVertexShaderDefines'
  | 'GetPixelShaderDefines'
  | 'GetVertexShaderDefineExcludes'
  | 'GetPixelShaderDefineExcludes'
> {
  name: string
  index: number
  blendMode: BlendMode
  cullMode: CullMode
  depthTestMode: CompareMode
  lightingMode: PassLightingMode
  depthWrite: boolean
  alphaToCoverage: boolean
  desktop: boolean
  vertexShader: string
  pixelShader: string
  vertexShaderDefines: string
  pixelShaderDefines: string
  vertexShaderDefineExcludes: string
  pixelShaderDefineExcludes: string
  SetBlendMode(mode: BlendMode): undefined
  SetCullMode(mode: CullMode): undefined
  SetDepthTestMode(mode: CompareMode): undefined
  SetLightingMode(mode: PassLightingMode): undefined
  SetDepthWrite(enable: boolean): undefined
  SetAlphaToCoverage(enable: boolean): undefined
  SetIsDesktop(enable: boolean): undefined
  SetVertexShader(name: string): undefined
  SetPixelShader(name: string): undefined
  SetVertexShaderDefines(defines: string): undefined
  SetPixelShaderDefines(defines: string): undefined
  SetVertexShaderDefineExcludes(excludes: string): undefined
  SetPixelShaderDefineExcludes(excludes: string): undefined
  ReleaseShaders(): undefined
  GetName(): string
  GetIndex(): number
  GetCullMode(): CullMode
  GetBlendMode(): BlendMode
  GetDepthTestMode(): CompareMode
  GetLightingMode(): PassLightingMode
  GetDepthWrite(): boolean
  GetAlphaToCoverage(): boolean
  IsDesktop(): boolean
  GetVertexShader(): string
  GetPixelShader(): string
  GetVertexShaderDefines(): string
  GetPixelShaderDefines(): string
  GetVertexShaderDefineExcludes(): string
  GetPixelShaderDefineExcludes(): string
}
export declare const Pass: {}
export interface Technique extends Omit<
  Resource,
  | 'supported'
  | 'desktop'
  | 'numPasses'
  | 'SetIsDesktop'
  | 'CreatePass'
  | 'RemovePass'
  | 'ReleaseShaders'
  | 'Clone'
  | 'HasPass'
  | 'GetPass'
  | 'GetSupportedPass'
  | 'IsSupported'
  | 'IsDesktop'
  | 'GetNumPasses'
  | 'GetPassTypes'
  | 'GetPasses'
> {
  supported: boolean
  desktop: boolean
  numPasses: number
  SetIsDesktop(enable: boolean): undefined
  CreatePass(passName: string): Pass
  RemovePass(passName: string): undefined
  ReleaseShaders(): undefined
  Clone(cloneName?: string): Technique
  HasPass(type: string): boolean
  GetPass(type: string): Pass
  GetSupportedPass(type: string): Pass
  IsSupported(): boolean
  IsDesktop(): boolean
  GetNumPasses(): number
  GetPassTypes(): ReadonlyArray<string>
  GetPasses(): ReadonlyArray<Pass>
}
export declare const Technique: {}
export interface Terrain extends Omit<
  Component,
  | 'patchSize'
  | 'spacing'
  | 'numVertices'
  | 'numPatches'
  | 'maxLodLevels'
  | 'occlusionLodLevel'
  | 'smoothing'
  | 'heightMap'
  | 'material'
  | 'northNeighbor'
  | 'southNeighbor'
  | 'westNeighbor'
  | 'eastNeighbor'
  | 'drawDistance'
  | 'shadowDistance'
  | 'lodBias'
  | 'viewMask'
  | 'lightMask'
  | 'shadowMask'
  | 'zoneMask'
  | 'maxLights'
  | 'visible'
  | 'castShadows'
  | 'occluder'
  | 'occludee'
  | 'SetPatchSize'
  | 'SetSpacing'
  | 'SetMaxLodLevels'
  | 'SetOcclusionLodLevel'
  | 'SetSmoothing'
  | 'SetHeightMap'
  | 'SetMaterial'
  | 'SetNorthNeighbor'
  | 'SetSouthNeighbor'
  | 'SetWestNeighbor'
  | 'SetEastNeighbor'
  | 'SetNeighbors'
  | 'SetDrawDistance'
  | 'SetShadowDistance'
  | 'SetLodBias'
  | 'SetViewMask'
  | 'SetLightMask'
  | 'SetShadowMask'
  | 'SetZoneMask'
  | 'SetMaxLights'
  | 'SetCastShadows'
  | 'SetOccluder'
  | 'SetOccludee'
  | 'ApplyHeightMap'
  | 'GetPatchSize'
  | 'GetSpacing'
  | 'GetNumVertices'
  | 'GetNumPatches'
  | 'GetMaxLodLevels'
  | 'GetOcclusionLodLevel'
  | 'GetSmoothing'
  | 'GetHeightMap'
  | 'GetMaterial'
  | 'GetNorthNeighbor'
  | 'GetSouthNeighbor'
  | 'GetWestNeighbor'
  | 'GetEastNeighbor'
  | 'GetPatch'
  | 'GetPatch'
  | 'GetNeighborPatch'
  | 'GetHeight'
  | 'GetNormal'
  | 'WorldToHeightMap'
  | 'HeightMapToWorld'
  | 'GetHeightData'
  | 'GetDrawDistance'
  | 'GetShadowDistance'
  | 'GetLodBias'
  | 'GetViewMask'
  | 'GetLightMask'
  | 'GetShadowMask'
  | 'GetZoneMask'
  | 'GetMaxLights'
  | 'IsVisible'
  | 'GetCastShadows'
  | 'IsOccluder'
  | 'IsOccludee'
> {
  patchSize: number
  spacing: Vector3
  numVertices: IntVector2
  numPatches: IntVector2
  maxLodLevels: number
  occlusionLodLevel: number
  smoothing: boolean
  heightMap: Image
  material: Material
  northNeighbor: Terrain
  southNeighbor: Terrain
  westNeighbor: Terrain
  eastNeighbor: Terrain
  drawDistance: number
  shadowDistance: number
  lodBias: number
  viewMask: number
  lightMask: number
  shadowMask: number
  zoneMask: number
  maxLights: number
  visible: boolean
  castShadows: boolean
  occluder: boolean
  occludee: boolean
  SetPatchSize(size: number): undefined
  SetSpacing(spacing: Vector3): undefined
  SetMaxLodLevels(levels: number): undefined
  SetOcclusionLodLevel(level: number): undefined
  SetSmoothing(enable: boolean): undefined
  SetHeightMap(image: Image): boolean
  SetMaterial(material: Material): undefined
  SetNorthNeighbor(north: Terrain): undefined
  SetSouthNeighbor(south: Terrain): undefined
  SetWestNeighbor(west: Terrain): undefined
  SetEastNeighbor(east: Terrain): undefined
  SetNeighbors(north: Terrain, south: Terrain, west: Terrain, east: Terrain): undefined
  SetDrawDistance(distance: number): undefined
  SetShadowDistance(distance: number): undefined
  SetLodBias(bias: number): undefined
  SetViewMask(mask: number): undefined
  SetLightMask(mask: number): undefined
  SetShadowMask(mask: number): undefined
  SetZoneMask(mask: number): undefined
  SetMaxLights(num: number): undefined
  SetCastShadows(enable: boolean): undefined
  SetOccluder(enable: boolean): undefined
  SetOccludee(enable: boolean): undefined
  ApplyHeightMap(): undefined
  GetPatchSize(): number
  GetSpacing(): Vector3
  GetNumVertices(): IntVector2
  GetNumPatches(): IntVector2
  GetMaxLodLevels(): number
  GetOcclusionLodLevel(): number
  GetSmoothing(): boolean
  GetHeightMap(): Image
  GetMaterial(): Material
  GetNorthNeighbor(): Terrain
  GetSouthNeighbor(): Terrain
  GetWestNeighbor(): Terrain
  GetEastNeighbor(): Terrain
  GetPatch(index: number): TerrainPatch
  GetPatch(x: number, z: number): TerrainPatch
  GetNeighborPatch(x: number, z: number): TerrainPatch
  GetHeight(worldPosition: Vector3): number
  GetNormal(worldPosition: Vector3): Vector3
  WorldToHeightMap(worldPosition: Vector3): IntVector2
  HeightMapToWorld(pixelPosition: IntVector2): Vector3
  GetHeightData(): ReadonlyArray<number>
  GetDrawDistance(): number
  GetShadowDistance(): number
  GetLodBias(): number
  GetViewMask(): number
  GetLightMask(): number
  GetShadowMask(): number
  GetZoneMask(): number
  GetMaxLights(): number
  IsVisible(): boolean
  GetCastShadows(): boolean
  IsOccluder(): boolean
  IsOccludee(): boolean
}
export declare const Terrain: {}
export interface TerrainPatch extends Omit<
  Drawable,
  | 'geometry'
  | 'maxLodGeometry'
  | 'occlusionGeometry'
  | 'vertexBuffer'
  | 'owner'
  | 'northPatch'
  | 'southPatch'
  | 'westPatch'
  | 'eastPatch'
  | 'boundingBox'
  | 'coordinates'
  | 'lodLevel'
  | 'SetOwner'
  | 'SetNeighbors'
  | 'SetMaterial'
  | 'SetBoundingBox'
  | 'SetCoordinates'
  | 'ResetLod'
  | 'GetGeometry'
  | 'GetMaxLodGeometry'
  | 'GetOcclusionGeometry'
  | 'GetVertexBuffer'
  | 'GetOwner'
  | 'GetNorthPatch'
  | 'GetSouthPatch'
  | 'GetWestPatch'
  | 'GetEastPatch'
  | 'GetCoordinates'
  | 'GetLodLevel'
> {
  geometry: Geometry
  maxLodGeometry: Geometry
  occlusionGeometry: Geometry
  vertexBuffer: VertexBuffer
  owner: Terrain
  northPatch: TerrainPatch
  southPatch: TerrainPatch
  westPatch: TerrainPatch
  eastPatch: TerrainPatch
  boundingBox: BoundingBox
  coordinates: IntVector2
  lodLevel: number
  SetOwner(terrain: Terrain): undefined
  SetNeighbors(
    north: TerrainPatch,
    south: TerrainPatch,
    west: TerrainPatch,
    east: TerrainPatch,
  ): undefined
  SetMaterial(material: Material): undefined
  SetBoundingBox(box: BoundingBox): undefined
  SetCoordinates(coordinates: IntVector2): undefined
  ResetLod(): undefined
  GetGeometry(): Geometry
  GetMaxLodGeometry(): Geometry
  GetOcclusionGeometry(): Geometry
  GetVertexBuffer(): VertexBuffer
  GetOwner(): Terrain
  GetNorthPatch(): TerrainPatch
  GetSouthPatch(): TerrainPatch
  GetWestPatch(): TerrainPatch
  GetEastPatch(): TerrainPatch
  GetCoordinates(): IntVector2
  GetLodLevel(): number
}
export declare const TerrainPatch: {}
export type TextEffect = number
export declare const TE_NONE: TextEffect
export declare const TE_SHADOW: TextEffect
export declare const TE_STROKE: TextEffect
export interface Text extends Omit<
  UISelectable,
  | 'font'
  | 'fontSize'
  | 'text'
  | 'textAlignment'
  | 'rowSpacing'
  | 'wordwrap'
  | 'autoLocalizable'
  | 'selectionStart'
  | 'selectionLength'
  | 'textEffect'
  | 'effectShadowOffset'
  | 'effectStrokeThickness'
  | 'effectRoundStroke'
  | 'effectColor'
  | 'rowHeight'
  | 'numRows'
  | 'numChars'
  | 'SetFont'
  | 'SetFont'
  | 'SetFontSize'
  | 'SetText'
  | 'SetTextAlignment'
  | 'SetRowSpacing'
  | 'SetWordwrap'
  | 'SetSelection'
  | 'ClearSelection'
  | 'SetTextEffect'
  | 'SetEffectShadowOffset'
  | 'SetEffectStrokeThickness'
  | 'SetEffectRoundStroke'
  | 'SetEffectColor'
  | 'GetAutoLocalizable'
  | 'SetAutoLocalizable'
  | 'GetFont'
  | 'GetFontSize'
  | 'GetText'
  | 'GetTextAlignment'
  | 'GetRowSpacing'
  | 'GetWordwrap'
  | 'GetSelectionStart'
  | 'GetSelectionLength'
  | 'GetTextEffect'
  | 'GetEffectShadowOffset'
  | 'GetEffectStrokeThickness'
  | 'GetEffectRoundStroke'
  | 'GetEffectColor'
  | 'GetRowHeight'
  | 'GetNumRows'
  | 'GetNumChars'
  | 'GetRowWidth'
  | 'GetCharPosition'
  | 'GetCharSize'
  | 'SetEffectDepthBias'
  | 'GetEffectDepthBias'
> {
  font: Font
  fontSize: number
  text: string
  textAlignment: HorizontalAlignment
  rowSpacing: number
  wordwrap: boolean
  autoLocalizable: boolean
  selectionStart: number
  selectionLength: number
  textEffect: TextEffect
  effectShadowOffset: IntVector2
  effectStrokeThickness: number
  effectRoundStroke: boolean
  effectColor: Color
  rowHeight: number
  numRows: number
  numChars: number
  SetFont(fontName: string, size?: number): boolean
  SetFont(font: Font, size?: number): boolean
  SetFontSize(size: number): boolean
  SetText(text: string): undefined
  SetTextAlignment(align: HorizontalAlignment): undefined
  SetRowSpacing(spacing: number): undefined
  SetWordwrap(enable: boolean): undefined
  SetSelection(start: number, length?: number): undefined
  ClearSelection(): undefined
  SetTextEffect(textEffect: TextEffect): undefined
  SetEffectShadowOffset(offset: IntVector2): undefined
  SetEffectStrokeThickness(thickness: number): undefined
  SetEffectRoundStroke(roundStroke: boolean): undefined
  SetEffectColor(effectColor: Color): undefined
  GetAutoLocalizable(): boolean
  SetAutoLocalizable(enable: boolean): undefined
  GetFont(): Font
  GetFontSize(): number
  GetText(): string
  GetTextAlignment(): HorizontalAlignment
  GetRowSpacing(): number
  GetWordwrap(): boolean
  GetSelectionStart(): number
  GetSelectionLength(): number
  GetTextEffect(): TextEffect
  GetEffectShadowOffset(): IntVector2
  GetEffectStrokeThickness(): number
  GetEffectRoundStroke(): boolean
  GetEffectColor(): Color
  GetRowHeight(): number
  GetNumRows(): number
  GetNumChars(): number
  GetRowWidth(index: number): number
  GetCharPosition(index: number): Vector2
  GetCharSize(index: number): Vector2
  SetEffectDepthBias(bias: number): undefined
  GetEffectDepthBias(): number
}
export declare const Text: { (): Text; 'new'(): Text }
export interface Text3D extends Omit<
  Drawable,
  | 'font'
  | 'material'
  | 'fontSize'
  | 'text'
  | 'textAlignment'
  | 'horizontalAlignment'
  | 'verticalAlignment'
  | 'rowSpacing'
  | 'wordwrap'
  | 'textEffect'
  | 'effectShadowOffset'
  | 'effectStrokeThickness'
  | 'effectRoundStroke'
  | 'effectColor'
  | 'effectDepthBias'
  | 'width'
  | 'color'
  | 'height'
  | 'rowHeight'
  | 'numRows'
  | 'numChars'
  | 'opacity'
  | 'fixedScreenSize'
  | 'faceCameraMode'
  | 'SetFont'
  | 'SetFont'
  | 'SetFontSize'
  | 'SetMaterial'
  | 'SetText'
  | 'SetAlignment'
  | 'SetHorizontalAlignment'
  | 'SetVerticalAlignment'
  | 'SetTextAlignment'
  | 'SetRowSpacing'
  | 'SetWordwrap'
  | 'SetTextEffect'
  | 'SetEffectShadowOffset'
  | 'SetEffectStrokeThickness'
  | 'SetEffectRoundStroke'
  | 'SetEffectColor'
  | 'SetEffectDepthBias'
  | 'SetWidth'
  | 'SetColor'
  | 'SetColor'
  | 'SetOpacity'
  | 'SetFixedScreenSize'
  | 'SetFaceCameraMode'
  | 'GetFont'
  | 'GetMaterial'
  | 'GetFontSize'
  | 'GetText'
  | 'GetTextAlignment'
  | 'GetHorizontalAlignment'
  | 'GetVerticalAlignment'
  | 'GetRowSpacing'
  | 'GetWordwrap'
  | 'GetTextEffect'
  | 'GetEffectShadowOffset'
  | 'GetEffectStrokeThickness'
  | 'GetEffectRoundStroke'
  | 'GetEffectColor'
  | 'GetEffectDepthBias'
  | 'GetWidth'
  | 'GetHeight'
  | 'GetRowHeight'
  | 'GetNumRows'
  | 'GetNumChars'
  | 'GetRowWidth'
  | 'GetCharPosition'
  | 'GetCharSize'
  | 'GetColor'
  | 'GetOpacity'
  | 'IsFixedScreenSize'
  | 'GetFaceCameraMode'
> {
  font: Font
  material: Material
  fontSize: number
  text: string
  textAlignment: HorizontalAlignment
  horizontalAlignment: HorizontalAlignment
  verticalAlignment: VerticalAlignment
  rowSpacing: number
  wordwrap: boolean
  textEffect: TextEffect
  effectShadowOffset: IntVector2
  effectStrokeThickness: number
  effectRoundStroke: boolean
  effectColor: Color
  effectDepthBias: number
  width: number
  color: Color
  height: number
  rowHeight: number
  numRows: number
  numChars: number
  opacity: number
  fixedScreenSize: boolean
  faceCameraMode: FaceCameraMode
  SetFont(fontName: string, size?: number): boolean
  SetFont(font: Font, size?: number): boolean
  SetFontSize(size: number): boolean
  SetMaterial(material: Material): undefined
  SetText(text: string): undefined
  SetAlignment(hAlign: HorizontalAlignment, vAlign: VerticalAlignment): undefined
  SetHorizontalAlignment(align: HorizontalAlignment): undefined
  SetVerticalAlignment(align: VerticalAlignment): undefined
  SetTextAlignment(align: HorizontalAlignment): undefined
  SetRowSpacing(spacing: number): undefined
  SetWordwrap(enable: boolean): undefined
  SetTextEffect(textEffect: TextEffect): undefined
  SetEffectShadowOffset(offset: IntVector2): undefined
  SetEffectStrokeThickness(thickness: number): undefined
  SetEffectRoundStroke(roundStroke: boolean): undefined
  SetEffectColor(effectColor: Color): undefined
  SetEffectDepthBias(bias: number): undefined
  SetWidth(width: number): undefined
  SetColor(color: Color): undefined
  SetColor(corner: Corner, color: Color): undefined
  SetOpacity(opacity: number): undefined
  SetFixedScreenSize(enable: boolean): undefined
  SetFaceCameraMode(mode: FaceCameraMode): undefined
  GetFont(): Font
  GetMaterial(): Material
  GetFontSize(): number
  GetText(): string
  GetTextAlignment(): HorizontalAlignment
  GetHorizontalAlignment(): HorizontalAlignment
  GetVerticalAlignment(): VerticalAlignment
  GetRowSpacing(): number
  GetWordwrap(): boolean
  GetTextEffect(): TextEffect
  GetEffectShadowOffset(): IntVector2
  GetEffectStrokeThickness(): number
  GetEffectRoundStroke(): boolean
  GetEffectColor(): Color
  GetEffectDepthBias(): number
  GetWidth(): number
  GetHeight(): number
  GetRowHeight(): number
  GetNumRows(): number
  GetNumChars(): number
  GetRowWidth(index: number): number
  GetCharPosition(index: number): Vector2
  GetCharSize(index: number): Vector2
  GetColor(corner: Corner): Color
  GetOpacity(): number
  IsFixedScreenSize(): boolean
  GetFaceCameraMode(): FaceCameraMode
}
export declare const Text3D: { (): Text3D; 'new'(): Text3D }
export interface Texture extends Omit<
  ResourceWithMetadata,
  | 'format'
  | 'compressed'
  | 'levels'
  | 'width'
  | 'height'
  | 'components'
  | 'filterMode'
  | 'anisotropy'
  | 'borderColor'
  | 'sRGB'
  | 'multiSample'
  | 'autoResolve'
  | 'resolveDirty'
  | 'levelsDirty'
  | 'backupTexture'
  | 'usage'
  | 'SetComputeWrite'
  | 'IsComputeWrite'
  | 'SetNumLevels'
  | 'SetFilterMode'
  | 'SetAddressMode'
  | 'SetAnisotropy'
  | 'SetBorderColor'
  | 'SetShadowCompare'
  | 'SetSRGB'
  | 'SetBackupTexture'
  | 'SetMipsToSkip'
  | 'GetFormat'
  | 'IsCompressed'
  | 'GetLevels'
  | 'GetWidth'
  | 'GetHeight'
  | 'GetFilterMode'
  | 'GetAddressMode'
  | 'GetAnisotropy'
  | 'GetBorderColor'
  | 'GetShadowCompare'
  | 'GetSRGB'
  | 'GetMultiSample'
  | 'GetAutoResolve'
  | 'IsResolveDirty'
  | 'GetLevelsDirty'
  | 'GetBackupTexture'
  | 'GetMipsToSkip'
  | 'GetLevelWidth'
  | 'GetLevelHeight'
  | 'GetUsage'
  | 'GetDataSize'
  | 'GetRowDataSize'
  | 'GetComponents'
  | 'GetDataAsync'
  | 'GetDataAsyncCPU'
> {
  format: number
  compressed: boolean
  levels: number
  width: number
  height: number
  components: number
  filterMode: TextureFilterMode
  anisotropy: number
  borderColor: Color
  sRGB: boolean
  multiSample: number
  autoResolve: boolean
  resolveDirty: boolean
  levelsDirty: boolean
  backupTexture: Texture
  usage: TextureUsage
  SetComputeWrite(enabled: boolean): undefined
  IsComputeWrite(): boolean
  SetNumLevels(levels: number): undefined
  SetFilterMode(filter: TextureFilterMode): undefined
  SetAddressMode(coord: TextureCoordinate, address: TextureAddressMode): undefined
  SetAnisotropy(level: number): undefined
  SetBorderColor(color: Color): undefined
  SetShadowCompare(enable: boolean): undefined
  SetSRGB(enable: boolean): undefined
  SetBackupTexture(texture: Texture): undefined
  SetMipsToSkip(quality: MaterialQuality, toSkip: number): undefined
  GetFormat(): number
  IsCompressed(): boolean
  GetLevels(): number
  GetWidth(): number
  GetHeight(): number
  GetFilterMode(): TextureFilterMode
  GetAddressMode(coord: TextureCoordinate): TextureAddressMode
  GetAnisotropy(): number
  GetBorderColor(): Color
  GetShadowCompare(): boolean
  GetSRGB(): boolean
  GetMultiSample(): number
  GetAutoResolve(): boolean
  IsResolveDirty(): boolean
  GetLevelsDirty(): boolean
  GetBackupTexture(): Texture
  GetMipsToSkip(quality: MaterialQuality): number
  GetLevelWidth(level: number): number
  GetLevelHeight(level: number): number
  GetUsage(): TextureUsage
  GetDataSize(width: number, height: number): number
  GetRowDataSize(width: number): number
  GetComponents(): number
  GetDataAsync(level: number, callback: (success: boolean, image: Image) => undefined): undefined
  GetDataAsyncCPU(
    level: number,
    callback: (success: boolean, texture: CPUTexture) => undefined,
  ): undefined
}
export declare const Texture: {}
export interface Texture2D extends Omit<
  Texture,
  'renderSurface' | 'SetSize' | 'SetData' | 'GetImage' | 'GetImageAsync' | 'GetRenderSurface'
> {
  renderSurface: RenderSurface
  SetSize(
    width: number,
    height: number,
    format: number,
    usage?: TextureUsage,
    multiSample?: number,
    autoResolve?: boolean,
  ): boolean
  SetData(image: Image, useAlpha?: boolean): boolean
  GetImage(): Image | undefined
  GetImageAsync(callback: (image: Image | undefined) => undefined): undefined
  GetRenderSurface(): RenderSurface
}
export declare const Texture2D: { (): Texture2D; 'new'(): Texture2D }
export interface Texture2DArray extends Omit<
  Texture,
  | 'layers'
  | 'renderSurface'
  | 'SetLayers'
  | 'SetSize'
  | 'SetData'
  | 'GetLayers'
  | 'GetRenderSurface'
> {
  layers: number
  renderSurface: RenderSurface
  SetLayers(layers: number): undefined
  SetSize(
    layers: number,
    width: number,
    height: number,
    format: number,
    usage?: TextureUsage,
  ): boolean
  SetData(layer: number, image: Image, useAlpha?: boolean): boolean
  GetLayers(): number
  GetRenderSurface(layer?: number): RenderSurface
}
export declare const Texture2DArray: { (): Texture2DArray; 'new'(): Texture2DArray }
export interface Texture3D extends Omit<Texture, 'SetSize' | 'SetData'> {
  SetSize(
    width: number,
    height: number,
    depth: number,
    format: number,
    usage?: TextureUsage,
  ): boolean
  SetData(image: Image, useAlpha?: boolean): boolean
}
export declare const Texture3D: { (): Texture3D; 'new'(): Texture3D }
export interface TextureCube extends Omit<
  Texture,
  'SetSize' | 'SetData' | 'GetImage' | 'GetRenderSurface'
> {
  SetSize(size: number, format: number, usage?: TextureUsage, multiSample?: number): boolean
  SetData(face: CubeMapFace, image: Image, useAlpha?: boolean): boolean
  GetImage(face: CubeMapFace): Image
  GetRenderSurface(face: CubeMapFace): RenderSurface
}
export declare const TextureCube: { (): TextureCube; 'new'(): TextureCube }
export interface TileMap2D extends Omit<
  Component,
  | 'tmxFile'
  | 'info'
  | 'numLayers'
  | 'SetTmxFile'
  | 'GetTmxFile'
  | 'GetInfo'
  | 'GetNumLayers'
  | 'GetLayer'
  | 'TileIndexToPosition'
  | 'PositionToTileIndex'
  | 'PositionToTileIndex'
> {
  tmxFile: TmxFile2D
  info: TileMapInfo2D
  numLayers: number
  SetTmxFile(tmxFile: TmxFile2D): undefined
  GetTmxFile(): TmxFile2D
  GetInfo(): TileMapInfo2D
  GetNumLayers(): number
  GetLayer(index: number): TileMapLayer2D
  TileIndexToPosition(x: number, y: number): Vector2
  PositionToTileIndex(position: Vector2, x?: number, y?: number): boolean
  PositionToTileIndex(position: Vector2): [boolean, number, number]
}
export declare const TileMap2D: {}
export type Orientation2D = number
export declare const O_ORTHOGONAL: Orientation2D
export declare const O_ISOMETRIC: Orientation2D
export declare const O_STAGGERED: Orientation2D
export declare const O_HEXAGONAL: Orientation2D
export type TileMapLayerType2D = number
export declare const LT_TILE_LAYER: TileMapLayerType2D
export declare const LT_OBJECT_GROUP: TileMapLayerType2D
export declare const LT_IMAGE_LAYER: TileMapLayerType2D
export declare const LT_INVALID: TileMapLayerType2D
export type TileMapObjectType2D = number
export declare const OT_RECTANGLE: TileMapObjectType2D
export declare const OT_ELLIPSE: TileMapObjectType2D
export declare const OT_POLYGON: TileMapObjectType2D
export declare const OT_POLYLINE: TileMapObjectType2D
export declare const OT_TILE: TileMapObjectType2D
export declare const OT_INVALID: TileMapObjectType2D
export interface TileMapInfo2D {
  orientation: Orientation2D
  width: number
  height: number
  tileWidth: number
  tileHeight: number
  mapWidth: number
  mapHeight: number
  GetMapWidth(): number
  GetMapHeight(): number
}
export declare const TileMapInfo2D: {}
export interface PropertySet2D {
  HasProperty(name: string): boolean
  GetProperty(name: string): string
}
export declare const PropertySet2D: {}
export interface Tile2D {
  gid: number
  sprite: Sprite2D
  GetGid(): number
  GetFlipX(): boolean
  GetFlipY(): boolean
  GetSwapXY(): boolean
  GetSprite(): Sprite2D
  HasProperty(name: string): boolean
  GetProperty(name: string): string
}
export declare const Tile2D: {}
export interface TileMapObject2D {
  objectType: TileMapObjectType2D
  name: string
  type: string
  position: Vector2
  size: Vector2
  numPoints: number
  tileGid: number
  tileSprite: Sprite2D
  GetObjectType(): TileMapObjectType2D
  GetName(): string
  GetType(): string
  GetPosition(): Vector2
  GetSize(): Vector2
  GetNumPoints(): number
  GetPoint(index: number): Vector2
  GetTileGid(): number
  GetTileFlipX(): boolean
  GetTileFlipY(): boolean
  GetTileSwapXY(): boolean
  GetTileSprite(): Sprite2D
  HasProperty(name: string): boolean
  GetProperty(name: string): string
}
export declare const TileMapObject2D: {}
export declare const FLIP_HORIZONTAL: number
export declare const FLIP_VERTICAL: number
export declare const FLIP_DIAGONAL: number
export declare const FLIP_RESERVED: number
export declare const FLIP_ALL: number
export interface TileMapLayer2D extends Omit<
  Component,
  | 'drawOrder'
  | 'visible'
  | 'layerType'
  | 'width'
  | 'height'
  | 'numObjects'
  | 'imageNode'
  | 'SetDrawOrder'
  | 'SetVisible'
  | 'GetDrawOrder'
  | 'IsVisible'
  | 'HasProperty'
  | 'GetProperty'
  | 'GetLayerType'
  | 'GetWidth'
  | 'GetHeight'
  | 'GetTileNode'
  | 'GetTile'
  | 'GetNumObjects'
  | 'GetObject'
  | 'GetObjectNode'
  | 'GetImageNode'
> {
  drawOrder: number
  visible: boolean
  layerType: TileMapLayerType2D
  width: number
  height: number
  numObjects: number
  imageNode: Node
  SetDrawOrder(drawOrder: number): undefined
  SetVisible(visible: boolean): undefined
  GetDrawOrder(): number
  IsVisible(): boolean
  HasProperty(name: string): boolean
  GetProperty(name: string): string
  GetLayerType(): TileMapLayerType2D
  GetWidth(): number
  GetHeight(): number
  GetTileNode(x: number, y: number): Node
  GetTile(x: number, y: number): Tile2D
  GetNumObjects(): number
  GetObject(index: number): TileMapObject2D
  GetObjectNode(index: number): Node
  GetImageNode(): Node
}
export declare const TileMapLayer2D: {}
export interface Time extends Omit<
  Object,
  | 'frameNumber'
  | 'timeStep'
  | 'timerPeriod'
  | 'elapsedTime'
  | 'GetFrameNumber'
  | 'GetTimeStep'
  | 'GetTimerPeriod'
  | 'GetElapsedTime'
  | 'GetFramesPerSecond'
  | 'GetSystemTime'
  | 'GetTimeSinceEpoch'
  | 'GetTimeSinceEpochMs'
  | 'GetTimeStamp'
  | 'Sleep'
> {
  frameNumber: number
  timeStep: number
  timerPeriod: number
  elapsedTime: number
  GetFrameNumber(): number
  GetTimeStep(): number
  GetTimerPeriod(): number
  GetElapsedTime(): number
  GetFramesPerSecond(): number
  GetSystemTime(): number
  GetTimeSinceEpoch(): number
  GetTimeSinceEpochMs(): number
  GetTimeStamp(): string
  Sleep(mSec: number): undefined
}
export declare const Time: {}
export declare function GetTime(): Time
export declare const time: Time
export interface TmxFile2D extends Omit<
  Resource,
  'edgeOffset' | 'SetSpriteTextureEdgeOffset' | 'GetSpriteTextureEdgeOffset'
> {
  edgeOffset: number
  SetSpriteTextureEdgeOffset(offset: number): undefined
  GetSpriteTextureEdgeOffset(): number
}
export declare const TmxFile2D: {}
export interface ToolTip extends Omit<UIElement, 'delay' | 'SetDelay' | 'GetDelay'> {
  delay: number
  SetDelay(delay: number): undefined
  GetDelay(): number
}
export declare const ToolTip: { (): ToolTip; 'new'(): ToolTip }
export type TransportProtocol = number
export declare const TRANSPORT_SLIKENET: TransportProtocol
export declare const TRANSPORT_WEBSOCKET: TransportProtocol
export declare const TRANSPORT_KCP: TransportProtocol
export declare function TransportIsSupported(protocol: TransportProtocol): boolean
export type FontHintLevel = number
export declare const FONT_HINT_LEVEL_NONE: FontHintLevel
export declare const FONT_HINT_LEVEL_LIGHT: FontHintLevel
export declare const FONT_HINT_LEVEL_NORMAL: FontHintLevel
export interface UI extends Omit<
  Object,
  | 'root'
  | 'rootModalElement'
  | 'cursor'
  | 'cursorPosition'
  | 'focusElement'
  | 'frontElement'
  | 'clipboardText'
  | 'doubleClickInterval'
  | 'dragBeginInterval'
  | 'dragBeginDistance'
  | 'defaultToolTipDelay'
  | 'maxFontTextureSize'
  | 'nonFocusedMouseWheel'
  | 'useSystemClipboard'
  | 'useScreenKeyboard'
  | 'useMutableGlyphs'
  | 'forceAutoHint'
  | 'fontHintLevel'
  | 'fontSubpixelThreshold'
  | 'fontOversampling'
  | 'modalElement'
  | 'scale'
  | 'customSize'
  | 'SetCursor'
  | 'SetFocusElement'
  | 'SetModalElement'
  | 'Clear'
  | 'DebugDraw'
  | 'LoadLayout'
  | 'LoadLayout'
  | 'LoadLayout'
  | 'SaveLayout'
  | 'SetClipboardText'
  | 'SetDoubleClickInterval'
  | 'SetMaxDoubleClickDistance'
  | 'SetDragBeginInterval'
  | 'SetDragBeginDistance'
  | 'SetDefaultToolTipDelay'
  | 'SetMaxFontTextureSize'
  | 'SetNonFocusedMouseWheel'
  | 'SetUseSystemClipboard'
  | 'SetUseScreenKeyboard'
  | 'SetUseMutableGlyphs'
  | 'SetForceAutoHint'
  | 'SetFontHintLevel'
  | 'SetFontSubpixelThreshold'
  | 'SetFontOversampling'
  | 'SetScale'
  | 'SetWidth'
  | 'SetHeight'
  | 'SetCustomSize'
  | 'SetCustomSize'
  | 'GetRoot'
  | 'GetRootModalElement'
  | 'GetCursor'
  | 'GetCursorPosition'
  | 'GetElementAt'
  | 'GetElementAt'
  | 'GetFocusElement'
  | 'GetFrontElement'
  | 'GetDragElement'
  | 'GetClipboardText'
  | 'GetDoubleClickInterval'
  | 'GetMaxDoubleClickDistance'
  | 'GetDragBeginInterval'
  | 'GetDragBeginDistance'
  | 'GetDefaultToolTipDelay'
  | 'GetMaxFontTextureSize'
  | 'IsNonFocusedMouseWheel'
  | 'GetUseSystemClipboard'
  | 'GetUseScreenKeyboard'
  | 'GetUseMutableGlyphs'
  | 'GetForceAutoHint'
  | 'GetFontHintLevel'
  | 'GetFontSubpixelThreshold'
  | 'GetFontOversampling'
  | 'HasModalElement'
  | 'IsDragging'
  | 'GetScale'
  | 'GetCustomSize'
> {
  root: UIElement
  rootModalElement: UIElement
  cursor: Cursor
  cursorPosition: IntVector2
  focusElement: UIElement
  frontElement: UIElement
  clipboardText: string
  doubleClickInterval: number
  dragBeginInterval: number
  dragBeginDistance: number
  defaultToolTipDelay: number
  maxFontTextureSize: number
  nonFocusedMouseWheel: boolean
  useSystemClipboard: boolean
  useScreenKeyboard: boolean
  useMutableGlyphs: boolean
  forceAutoHint: boolean
  fontHintLevel: FontHintLevel
  fontSubpixelThreshold: number
  fontOversampling: number
  modalElement: boolean
  scale: Vector2
  customSize: IntVector2
  SetCursor(cursor: Cursor): undefined
  SetFocusElement(element: UIElement, byKey?: boolean): undefined
  SetModalElement(modalElement: UIElement, enable: boolean): boolean
  Clear(): undefined
  DebugDraw(element: UIElement): undefined
  LoadLayout(source: File, styleFile?: XMLFile): UIElement
  LoadLayout(fileName: string, styleFile?: XMLFile): UIElement
  LoadLayout(file: XMLFile, styleFile?: XMLFile): UIElement
  SaveLayout(dest: Serializer, element: UIElement): boolean
  SetClipboardText(text: string): undefined
  SetDoubleClickInterval(interval: number): undefined
  SetMaxDoubleClickDistance(pixels: number): undefined
  SetDragBeginInterval(interval: number): undefined
  SetDragBeginDistance(pixels: number): undefined
  SetDefaultToolTipDelay(delay: number): undefined
  SetMaxFontTextureSize(size: number): undefined
  SetNonFocusedMouseWheel(nonFocusedMouseWheel: boolean): undefined
  SetUseSystemClipboard(enable: boolean): undefined
  SetUseScreenKeyboard(enable: boolean): undefined
  SetUseMutableGlyphs(enable: boolean): undefined
  SetForceAutoHint(enable: boolean): undefined
  SetFontHintLevel(level: FontHintLevel): undefined
  SetFontSubpixelThreshold(threshold: number): undefined
  SetFontOversampling(limit: number): undefined
  SetScale(scale: Vector2): undefined
  SetWidth(width: number): undefined
  SetHeight(height: number): undefined
  SetCustomSize(size: IntVector2): undefined
  SetCustomSize(width: number, height: number): undefined
  GetRoot(): UIElement
  GetRootModalElement(): UIElement
  GetCursor(): Cursor
  GetCursorPosition(): IntVector2
  GetElementAt(position: IntVector2, enabledOnly?: boolean): UIElement
  GetElementAt(x: number, y: number, enabledOnly?: boolean): UIElement
  GetFocusElement(): UIElement
  GetFrontElement(): UIElement
  GetDragElement(index: number): UIElement
  GetClipboardText(): string
  GetDoubleClickInterval(): number
  GetMaxDoubleClickDistance(): number
  GetDragBeginInterval(): number
  GetDragBeginDistance(): number
  GetDefaultToolTipDelay(): number
  GetMaxFontTextureSize(): number
  IsNonFocusedMouseWheel(): boolean
  GetUseSystemClipboard(): boolean
  GetUseScreenKeyboard(): boolean
  GetUseMutableGlyphs(): boolean
  GetForceAutoHint(): boolean
  GetFontHintLevel(): FontHintLevel
  GetFontSubpixelThreshold(): number
  GetFontOversampling(): number
  HasModalElement(): boolean
  IsDragging(): boolean
  GetScale(): Vector2
  GetCustomSize(): IntVector2
}
export declare const UI: {}
export declare function GetUI(): UI
export declare const ui: UI
export interface UIComponent extends Omit<
  Component,
  'root' | 'material' | 'texture' | 'GetRoot' | 'GetMaterial' | 'GetTexture'
> {
  root: UIElement
  material: Material
  texture: Texture2D
  GetRoot(): UIElement
  GetMaterial(): Material
  GetTexture(): Texture2D
}
export declare const UIComponent: { (): UIComponent; 'new'(): UIComponent }
export type HorizontalAlignment = number
export declare const HA_LEFT: HorizontalAlignment
export declare const HA_CENTER: HorizontalAlignment
export declare const HA_RIGHT: HorizontalAlignment
export declare const HA_CUSTOM: HorizontalAlignment
export type VerticalAlignment = number
export declare const VA_TOP: VerticalAlignment
export declare const VA_CENTER: VerticalAlignment
export declare const VA_BOTTOM: VerticalAlignment
export declare const VA_CUSTOM: VerticalAlignment
export type Corner = number
export declare const C_TOPLEFT: Corner
export declare const C_TOPRIGHT: Corner
export declare const C_BOTTOMLEFT: Corner
export declare const C_BOTTOMRIGHT: Corner
export declare const MAX_UIELEMENT_CORNERS: Corner
export type Orientation = number
export declare const O_HORIZONTAL: Orientation
export declare const O_VERTICAL: Orientation
export type FocusMode = number
export declare const FM_NOTFOCUSABLE: FocusMode
export declare const FM_RESETFOCUS: FocusMode
export declare const FM_FOCUSABLE: FocusMode
export declare const FM_FOCUSABLE_DEFOCUSABLE: FocusMode
export type LayoutMode = number
export declare const LM_FREE: LayoutMode
export declare const LM_HORIZONTAL: LayoutMode
export declare const LM_VERTICAL: LayoutMode
export type TraversalMode = number
export declare const TM_BREADTH_FIRST: TraversalMode
export declare const TM_DEPTH_FIRST: TraversalMode
export interface UIElement extends Omit<
  Animatable,
  | 'screenPosition'
  | 'name'
  | 'position'
  | 'size'
  | 'width'
  | 'height'
  | 'minSize'
  | 'minWidth'
  | 'minHeight'
  | 'maxSize'
  | 'maxWidth'
  | 'maxHeight'
  | 'fixedSize'
  | 'fixedWidth'
  | 'fixedHeight'
  | 'childOffset'
  | 'horizontalAlignment'
  | 'verticalAlignment'
  | 'enableAnchor'
  | 'minOffset'
  | 'maxOffset'
  | 'minAnchor'
  | 'maxAnchor'
  | 'pivot'
  | 'scale'
  | 'rotate'
  | 'clipBorder'
  | 'color'
  | 'priority'
  | 'opacity'
  | 'derivedOpacity'
  | 'bringToFront'
  | 'bringToBack'
  | 'clipChildren'
  | 'sortChildren'
  | 'useDerivedOpacity'
  | 'focus'
  | 'enabled'
  | 'enabledSelf'
  | 'editable'
  | 'selected'
  | 'visible'
  | 'visibleEffective'
  | 'hovering'
  | 'internal'
  | 'colorGradient'
  | 'focusMode'
  | 'dragDropMode'
  | 'style'
  | 'defaultStyle'
  | 'layoutMode'
  | 'layoutSpacing'
  | 'layoutBorder'
  | 'layoutFlexScale'
  | 'numChildren'
  | 'parent'
  | 'root'
  | 'derivedColor'
  | 'combinedScreenRect'
  | 'indent'
  | 'indentSpacing'
  | 'indentWidth'
  | 'traversalMode'
  | 'elementEventSender'
  | 'CreateChild'
  | 'GetScreenPosition'
  | 'LoadXML'
  | 'LoadXML'
  | 'SaveXML'
  | 'SaveXML'
  | 'FilterAttributes'
  | 'SetName'
  | 'SetPosition'
  | 'SetPosition'
  | 'SetSize'
  | 'SetSize'
  | 'SetWidth'
  | 'SetHeight'
  | 'SetMinSize'
  | 'SetMinSize'
  | 'SetMinWidth'
  | 'SetMinHeight'
  | 'SetMaxSize'
  | 'SetMaxSize'
  | 'SetMaxWidth'
  | 'SetMaxHeight'
  | 'SetFixedSize'
  | 'SetFixedSize'
  | 'SetFixedWidth'
  | 'SetFixedHeight'
  | 'SetAlignment'
  | 'SetHorizontalAlignment'
  | 'SetVerticalAlignment'
  | 'SetEnableAnchor'
  | 'SetMinAnchor'
  | 'SetMinAnchor'
  | 'SetMaxAnchor'
  | 'SetMaxAnchor'
  | 'SetMinOffset'
  | 'SetMaxOffset'
  | 'SetPivot'
  | 'SetPivot'
  | 'SetScale'
  | 'SetScale'
  | 'GetScale'
  | 'SetRotate'
  | 'GetRotate'
  | 'SetClipBorder'
  | 'SetColor'
  | 'SetColor'
  | 'SetPriority'
  | 'SetOpacity'
  | 'SetBringToFront'
  | 'SetBringToBack'
  | 'SetClipChildren'
  | 'SetSortChildren'
  | 'SetUseDerivedOpacity'
  | 'SetEnabled'
  | 'SetDeepEnabled'
  | 'ResetDeepEnabled'
  | 'SetEnabledRecursive'
  | 'SetEditable'
  | 'SetFocus'
  | 'SetSelected'
  | 'SetVisible'
  | 'SetFocusMode'
  | 'SetDragDropMode'
  | 'SetStyle'
  | 'SetStyle'
  | 'SetStyleAuto'
  | 'SetDefaultStyle'
  | 'SetLayout'
  | 'SetLayoutMode'
  | 'SetLayoutSpacing'
  | 'SetLayoutBorder'
  | 'SetLayoutFlexScale'
  | 'SetIndent'
  | 'SetIndentSpacing'
  | 'UpdateLayout'
  | 'DisableLayoutUpdate'
  | 'EnableLayoutUpdate'
  | 'BringToFront'
  | 'AddChild'
  | 'InsertChild'
  | 'RemoveChild'
  | 'RemoveChildAtIndex'
  | 'RemoveAllChildren'
  | 'Remove'
  | 'FindChild'
  | 'SetParent'
  | 'SetVar'
  | 'SetVar'
  | 'SetInternal'
  | 'SetTraversalMode'
  | 'SetElementEventSender'
  | 'AddTag'
  | 'AddTags'
  | 'RemoveTag'
  | 'RemoveAllTags'
  | 'GetName'
  | 'GetPosition'
  | 'GetSize'
  | 'GetWidth'
  | 'GetHeight'
  | 'GetMinSize'
  | 'GetMinWidth'
  | 'GetMinHeight'
  | 'GetMaxSize'
  | 'GetMaxWidth'
  | 'GetMaxHeight'
  | 'IsFixedSize'
  | 'IsFixedWidth'
  | 'IsFixedHeight'
  | 'GetChildOffset'
  | 'GetHorizontalAlignment'
  | 'GetVerticalAlignment'
  | 'GetEnableAnchor'
  | 'GetMinAnchor'
  | 'GetMaxAnchor'
  | 'GetMinOffset'
  | 'GetMaxOffset'
  | 'GetPivot'
  | 'GetClipBorder'
  | 'GetColor'
  | 'GetColor'
  | 'GetPriority'
  | 'GetOpacity'
  | 'GetDerivedOpacity'
  | 'GetBringToFront'
  | 'GetBringToBack'
  | 'GetClipChildren'
  | 'GetSortChildren'
  | 'GetUseDerivedOpacity'
  | 'HasFocus'
  | 'IsEnabled'
  | 'IsEnabledSelf'
  | 'IsEditable'
  | 'IsSelected'
  | 'IsVisible'
  | 'IsVisibleEffective'
  | 'IsHovering'
  | 'IsInternal'
  | 'HasColorGradient'
  | 'GetFocusMode'
  | 'GetDragDropMode'
  | 'GetAppliedStyle'
  | 'GetDefaultStyle'
  | 'GetLayoutMode'
  | 'GetLayoutSpacing'
  | 'GetLayoutBorder'
  | 'GetLayoutFlexScale'
  | 'GetNumChildren'
  | 'GetDragButtonCombo'
  | 'GetDragButtonCount'
  | 'GetChild'
  | 'GetChild'
  | 'IsChildOf'
  | 'GetParent'
  | 'GetRoot'
  | 'GetDerivedColor'
  | 'GetVar'
  | 'GetVar'
  | 'GetVars'
  | 'HasTag'
  | 'GetTags'
  | 'GetChildrenWithTag'
  | 'ScreenToElement'
  | 'ElementToScreen'
  | 'IsInside'
  | 'IsInsideCombined'
  | 'GetCombinedScreenRect'
  | 'SortChildren'
  | 'GetIndent'
  | 'GetIndentSpacing'
  | 'GetIndentWidth'
  | 'SetChildOffset'
  | 'SetHovering'
  | 'GetTraversalMode'
  | 'IsElementEventSender'
  | 'GetElementEventSender'
> {
  screenPosition: IntVector2
  name: string
  position: IntVector2
  size: IntVector2
  width: number
  height: number
  minSize: IntVector2
  minWidth: number
  minHeight: number
  maxSize: IntVector2
  maxWidth: number
  maxHeight: number
  fixedSize: boolean
  fixedWidth: boolean
  fixedHeight: boolean
  childOffset: IntVector2
  horizontalAlignment: HorizontalAlignment
  verticalAlignment: VerticalAlignment
  enableAnchor: boolean
  minOffset: IntVector2
  maxOffset: IntVector2
  minAnchor: Vector2
  maxAnchor: Vector2
  pivot: Vector2
  scale: Vector2
  rotate: number
  clipBorder: IntRect
  color: Color
  priority: number
  opacity: number
  derivedOpacity: number
  bringToFront: boolean
  bringToBack: boolean
  clipChildren: boolean
  sortChildren: boolean
  useDerivedOpacity: boolean
  focus: boolean
  enabled: boolean
  enabledSelf: boolean
  editable: boolean
  selected: boolean
  visible: boolean
  visibleEffective: boolean
  hovering: boolean
  internal: boolean
  colorGradient: boolean
  focusMode: FocusMode
  dragDropMode: number
  style: string
  defaultStyle: XMLFile
  layoutMode: LayoutMode
  layoutSpacing: number
  layoutBorder: IntRect
  layoutFlexScale: Vector2
  numChildren: number
  parent: UIElement
  root: UIElement
  derivedColor: Color
  combinedScreenRect: IntRect
  indent: number
  indentSpacing: number
  indentWidth: number
  traversalMode: TraversalMode
  elementEventSender: boolean
  CreateChild<
    K extends Parameters<__union_func__type_str__name_str_opt__index_int_opt__ret_UIElementT>[0],
    F extends Extract<
      __union_func__type_str__name_str_opt__index_int_opt__ret_UIElementT,
      (type: K, ...args: never[]) => unknown
    > = Extract<
      __union_func__type_str__name_str_opt__index_int_opt__ret_UIElementT,
      (type: K, ...args: never[]) => unknown
    >,
  >(
    type: K,
    ...args: Parameters<F> extends [unknown, ...infer Rest] ? Rest : never
  ): ReturnType<F>
  GetScreenPosition(): IntVector2
  LoadXML(source: Deserializer): boolean
  LoadXML(fileName: string): boolean
  SaveXML(dest: Serializer, indentation?: string): boolean
  SaveXML(fileName: string, indentation?: string): boolean
  FilterAttributes(dest: XMLElement): boolean
  SetName(name: string): undefined
  SetPosition(position: IntVector2): undefined
  SetPosition(x: number, y: number): undefined
  SetSize(size: IntVector2): undefined
  SetSize(width: number, height: number): undefined
  SetWidth(width: number): undefined
  SetHeight(height: number): undefined
  SetMinSize(minSize: IntVector2): undefined
  SetMinSize(width: number, height: number): undefined
  SetMinWidth(width: number): undefined
  SetMinHeight(height: number): undefined
  SetMaxSize(maxSize: IntVector2): undefined
  SetMaxSize(width: number, height: number): undefined
  SetMaxWidth(width: number): undefined
  SetMaxHeight(height: number): undefined
  SetFixedSize(size: IntVector2): undefined
  SetFixedSize(width: number, height: number): undefined
  SetFixedWidth(width: number): undefined
  SetFixedHeight(height: number): undefined
  SetAlignment(hAlign: HorizontalAlignment, vAlign: VerticalAlignment): undefined
  SetHorizontalAlignment(align: HorizontalAlignment): undefined
  SetVerticalAlignment(align: VerticalAlignment): undefined
  SetEnableAnchor(enable: boolean): undefined
  SetMinAnchor(anchor: Vector2): undefined
  SetMinAnchor(x: number, y: number): undefined
  SetMaxAnchor(anchor: Vector2): undefined
  SetMaxAnchor(x: number, y: number): undefined
  SetMinOffset(offset: IntVector2): undefined
  SetMaxOffset(offset: IntVector2): undefined
  SetPivot(pivot: Vector2): undefined
  SetPivot(x: number, y: number): undefined
  SetScale(scale: Vector2): undefined
  SetScale(x: number, y: number): undefined
  GetScale(): Vector2
  SetRotate(angle: number): undefined
  GetRotate(): number
  SetClipBorder(rect: IntRect): undefined
  SetColor(color: Color): undefined
  SetColor(corner: Corner, color: Color): undefined
  SetPriority(priority: number): undefined
  SetOpacity(opacity: number): undefined
  SetBringToFront(enable: boolean): undefined
  SetBringToBack(enable: boolean): undefined
  SetClipChildren(enable: boolean): undefined
  SetSortChildren(enable: boolean): undefined
  SetUseDerivedOpacity(enable: boolean): undefined
  SetEnabled(enable: boolean): undefined
  SetDeepEnabled(enable: boolean): undefined
  ResetDeepEnabled(): undefined
  SetEnabledRecursive(enable: boolean): undefined
  SetEditable(enable: boolean): undefined
  SetFocus(enable: boolean): undefined
  SetSelected(enable: boolean): undefined
  SetVisible(enable: boolean): undefined
  SetFocusMode(mode: FocusMode): undefined
  SetDragDropMode(mode: DragAndDropMode): undefined
  SetStyle(styleName: string, file?: XMLFile): boolean
  SetStyle(element: XMLElement): boolean
  SetStyleAuto(file?: XMLFile): boolean
  SetDefaultStyle(style: XMLFile): undefined
  SetLayout(mode: LayoutMode, spacing?: number, border?: IntRect): undefined
  SetLayoutMode(mode: LayoutMode): undefined
  SetLayoutSpacing(spacing: number): undefined
  SetLayoutBorder(border: IntRect): undefined
  SetLayoutFlexScale(scale: Vector2): undefined
  SetIndent(indent: number): undefined
  SetIndentSpacing(indentSpacing: number): undefined
  UpdateLayout(): undefined
  DisableLayoutUpdate(): undefined
  EnableLayoutUpdate(): undefined
  BringToFront(): undefined
  AddChild(element: UIElement): undefined
  InsertChild(index: number, element: UIElement): undefined
  RemoveChild(element: UIElement, index?: number): undefined
  RemoveChildAtIndex(index: number): undefined
  RemoveAllChildren(): undefined
  Remove(): undefined
  FindChild(element: UIElement): number
  SetParent(parent: UIElement, index?: number): undefined
  SetVar(key: StringHash | string, value: VariantInput): undefined
  SetVar(key: string, value: VariantInput): undefined
  SetInternal(enable: boolean): undefined
  SetTraversalMode(traversalMode: TraversalMode): undefined
  SetElementEventSender(flag: boolean): undefined
  AddTag(tag: string): undefined
  AddTags(tags: string, separator: string): undefined
  RemoveTag(tag: string): boolean
  RemoveAllTags(): undefined
  GetName(): string
  GetPosition(): IntVector2
  GetSize(): IntVector2
  GetWidth(): number
  GetHeight(): number
  GetMinSize(): IntVector2
  GetMinWidth(): number
  GetMinHeight(): number
  GetMaxSize(): IntVector2
  GetMaxWidth(): number
  GetMaxHeight(): number
  IsFixedSize(): boolean
  IsFixedWidth(): boolean
  IsFixedHeight(): boolean
  GetChildOffset(): IntVector2
  GetHorizontalAlignment(): HorizontalAlignment
  GetVerticalAlignment(): VerticalAlignment
  GetEnableAnchor(): boolean
  GetMinAnchor(): Vector2
  GetMaxAnchor(): Vector2
  GetMinOffset(): IntVector2
  GetMaxOffset(): IntVector2
  GetPivot(): Vector2
  GetClipBorder(): IntRect
  GetColor(corner: Corner): Color
  GetColor(): Color
  GetPriority(): number
  GetOpacity(): number
  GetDerivedOpacity(): number
  GetBringToFront(): boolean
  GetBringToBack(): boolean
  GetClipChildren(): boolean
  GetSortChildren(): boolean
  GetUseDerivedOpacity(): boolean
  HasFocus(): boolean
  IsEnabled(): boolean
  IsEnabledSelf(): boolean
  IsEditable(): boolean
  IsSelected(): boolean
  IsVisible(): boolean
  IsVisibleEffective(): boolean
  IsHovering(): boolean
  IsInternal(): boolean
  HasColorGradient(): boolean
  GetFocusMode(): FocusMode
  GetDragDropMode(): DragAndDropMode
  GetAppliedStyle(): string
  GetDefaultStyle(recursiveUp?: boolean): XMLFile
  GetLayoutMode(): LayoutMode
  GetLayoutSpacing(): number
  GetLayoutBorder(): IntRect
  GetLayoutFlexScale(): Vector2
  GetNumChildren(recursive?: boolean): number
  GetDragButtonCombo(): number
  GetDragButtonCount(): number
  GetChild(name: string, recursive?: boolean): UIElement
  GetChild(index: number): UIElement
  IsChildOf(element: UIElement): boolean
  GetParent(): UIElement
  GetRoot(): UIElement
  GetDerivedColor(): Color
  GetVar(key: StringHash | string): Variant
  GetVar(key: string): Variant
  GetVars(): VariantMap
  HasTag(tag: string): boolean
  GetTags(): StringVector
  GetChildrenWithTag(tag: string, recursive?: boolean): ReadonlyArray<UIElement>
  ScreenToElement(screenPosition: IntVector2): IntVector2
  ElementToScreen(position: IntVector2): IntVector2
  IsInside(position: IntVector2, isScreen: boolean): boolean
  IsInsideCombined(position: IntVector2, isScreen: boolean): boolean
  GetCombinedScreenRect(): IntRect
  SortChildren(): undefined
  GetIndent(): number
  GetIndentSpacing(): number
  GetIndentWidth(): number
  SetChildOffset(offset: IntVector2): undefined
  SetHovering(enable: boolean): undefined
  GetTraversalMode(): TraversalMode
  IsElementEventSender(): boolean
  GetElementEventSender(): UIElement
}
export declare const UIElement: { (): UIElement; 'new'(): UIElement }
export declare const DD_DISABLED: number
export declare const DD_SOURCE: number
export declare const DD_TARGET: number
export declare const DD_SOURCE_AND_TARGET: number
export interface UISelectable extends Omit<
  UIElement,
  | 'selectionColor'
  | 'hoverColor'
  | 'SetSelectionColor'
  | 'SetHoverColor'
  | 'GetSelectionColor'
  | 'GetHoverColor'
> {
  selectionColor: Color
  hoverColor: Color
  SetSelectionColor(color: Color): undefined
  SetHoverColor(color: Color): undefined
  GetSelectionColor(): Color
  GetHoverColor(): Color
}
export declare const UISelectable: { (): UISelectable; 'new'(): UISelectable }
export type InterpMethod = number
export declare const IM_NONE: InterpMethod
export declare const IM_LINEAR: InterpMethod
export declare const IM_SPLINE: InterpMethod
export interface ValueAnimation extends Omit<
  Resource,
  | 'interpolationMethod'
  | 'splineTension'
  | 'valueType'
  | 'SetInterpolationMethod'
  | 'SetSplineTension'
  | 'SetValueType'
  | 'SetKeyFrame'
  | 'SetEventFrame'
  | 'GetInterpolationMethod'
  | 'GetSplineTension'
  | 'GetValueType'
> {
  interpolationMethod: InterpMethod
  splineTension: number
  valueType: VariantType
  SetInterpolationMethod(method: InterpMethod): undefined
  SetSplineTension(tension: number): undefined
  SetValueType(valueType: VariantType): undefined
  SetKeyFrame(time: number, value: VariantInput): boolean
  SetEventFrame(time: number, eventType: StringHash | string, eventData?: VariantMap): undefined
  GetInterpolationMethod(): InterpMethod
  GetSplineTension(): number
  GetValueType(): VariantType
}
export declare const ValueAnimation: { (): ValueAnimation; 'new'(): ValueAnimation }
export type VariantType = number
export declare const VAR_NONE: VariantType
export declare const VAR_INT: VariantType
export declare const VAR_BOOL: VariantType
export declare const VAR_FLOAT: VariantType
export declare const VAR_VECTOR2: VariantType
export declare const VAR_VECTOR3: VariantType
export declare const VAR_VECTOR4: VariantType
export declare const VAR_QUATERNION: VariantType
export declare const VAR_COLOR: VariantType
export declare const VAR_STRING: VariantType
export declare const VAR_BUFFER: VariantType
export declare const VAR_VOIDPTR: VariantType
export declare const VAR_RESOURCEREF: VariantType
export declare const VAR_RESOURCEREFLIST: VariantType
export declare const VAR_VARIANTVECTOR: VariantType
export declare const VAR_VARIANTMAP: VariantType
export declare const VAR_INTRECT: VariantType
export declare const VAR_INTVECTOR2: VariantType
export declare const VAR_PTR: VariantType
export declare const VAR_MATRIX3: VariantType
export declare const VAR_MATRIX3X4: VariantType
export declare const VAR_MATRIX4: VariantType
export declare const VAR_DOUBLE: VariantType
export declare const VAR_STRINGVECTOR: VariantType
export declare const VAR_RECT: VariantType
export declare const VAR_INTVECTOR3: VariantType
export declare const VAR_INT64: VariantType
export declare const VAR_CUSTOM_HEAP: VariantType
export declare const VAR_CUSTOM_STACK: VariantType
export declare const VAR_STRINGVARIANTMAP: VariantType
export declare const MAX_VAR_TYPES: VariantType
export interface ResourceRef {
  // @operator eq(ResourceRef): boolean
  type: StringHash | string
  name: string
}
export declare const ResourceRef: {
  (type: StringHash | string): ResourceRef
  (type: StringHash | string, name: string): ResourceRef
  (type: string, name: string): ResourceRef
  (rhs: ResourceRef): ResourceRef
  (): ResourceRef
  'new'(type: StringHash | string): ResourceRef
  'new'(type: StringHash | string): ResourceRef
  'new'(type: StringHash | string, name: string): ResourceRef
  'new'(type: StringHash | string, name: string): ResourceRef
  'new'(type: string, name: string): ResourceRef
  'new'(type: string, name: string): ResourceRef
  'new'(rhs: ResourceRef): ResourceRef
  'new'(rhs: ResourceRef): ResourceRef
  'new'(): ResourceRef
}
export interface ResourceRefList {
  // @operator eq(ResourceRefList): boolean
  type: StringHash | string
}
export declare const ResourceRefList: {
  (type: StringHash | string): ResourceRefList
  (): ResourceRefList
  'new'(type: StringHash | string): ResourceRefList
  'new'(type: StringHash | string): ResourceRefList
  'new'(): ResourceRefList
}
export interface Variant {
  // @operator eq(Variant): boolean
  type: VariantType
  typeName: string
  zero: boolean
  empty: boolean
  GetPtr<
    K extends Parameters<__union_func__type_str__ret_RefCountedT>[0],
    F extends Extract<
      __union_func__type_str__ret_RefCountedT,
      (type: K, ...args: never[]) => unknown
    > = Extract<__union_func__type_str__ret_RefCountedT, (type: K, ...args: never[]) => unknown>,
  >(
    type: K,
    ...args: Parameters<F> extends [unknown, ...infer Rest] ? Rest : never
  ): ReturnType<F>
  _Setup(type: string): undefined
  Clear(): undefined
  Set(rhs: VariantInput): undefined
  Get(type?: string): unknown
  GetInt(): number
  GetUInt(): number
  GetInt64(): number
  GetUInt64(): number
  GetStringHash(): StringHash | string
  GetBool(): boolean
  GetFloat(): number
  GetDouble(): number
  GetVector2(): Vector2
  GetVector3(): Vector3
  GetVector4(): Vector4
  GetQuaternion(): Quaternion
  GetColor(): Color
  GetString(): string
  GetRawBuffer(): ReadonlyArray<number>
  GetBuffer(): VectorBuffer
  GetVoidPtr(type: string): unknown
  GetResourceRef(): ResourceRef
  GetResourceRefList(): ResourceRefList
  GetVariantVector(): ReadonlyArray<Variant>
  GetVariantMap(): VariantMap
  GetStringVector(): ReadonlyArray<string>
  GetRect(): Rect
  GetIntRect(): IntRect
  GetIntVector2(): IntVector2
  GetIntVector3(): IntVector3
  GetMatrix3(): Matrix3
  GetMatrix3x4(): Matrix3x4
  GetMatrix4(): Matrix4
  GetType(): VariantType
  GetTypeName(): string
  ToString(): string
  IsZero(): boolean
  IsEmpty(): boolean
  GetPtr(): RefCounted
  GetVariantMap(): VariantMap | undefined
}
export declare const Variant: {
  (value: boolean): Variant
  (value: number): Variant
  (value: string): Variant
  (value: Vector2): Variant
  (value: Vector3): Variant
  (value: Vector4): Variant
  (value: Quaternion): Variant
  (value: Color): Variant
  (value: IntRect): Variant
  (value: IntVector2): Variant
  (value: IntVector3): Variant
  (value: unknown): Variant
  (value: VariantInput): Variant
  (type: string, value: string): Variant
  (type: VariantType, value: string): Variant
  (): Variant
  'new'(value: boolean): Variant
  'new'(value: number): Variant
  'new'(value: string): Variant
  'new'(value: Vector2): Variant
  'new'(value: Vector3): Variant
  'new'(value: Vector4): Variant
  'new'(value: Quaternion): Variant
  'new'(value: Color): Variant
  'new'(value: IntRect): Variant
  'new'(value: IntVector2): Variant
  'new'(value: IntVector3): Variant
  'new'(value: unknown): Variant
  'new'(value: VariantInput): Variant
  'new'(value: VariantInput): Variant
  'new'(type: string, value: string): Variant
  'new'(type: string, value: string): Variant
  'new'(type: VariantType, value: string): Variant
  'new'(type: VariantType, value: string): Variant
  'new'(): Variant
}
export interface VariantMap {
  _Setup(type: string): undefined
  [key: string]:
    | Variant
    | number
    | string
    | boolean
    | Vector3
    | Quaternion
    | Color
    | StringHash
    | IntRect
    | IntVector2
    | IntVector3
    | Matrix3
    | Matrix3x4
    | Matrix4
    | VariantVector
    | VariantMap
    | StringVector
    | ResourceRef
    | ResourceRefList
    | RefCounted
    | VariantWithInt
    | VariantWithInt64
    | VariantWithBool
    | VariantWithFloat
    | VariantWithString
    | VariantWithStringHash
    | VariantWithVector2
    | VariantWithVector3
    | VariantWithVector4
    | VariantWithQuaternion
    | VariantWithColor
    | VariantWithRect
    | VariantWithIntRect
    | VariantWithIntVector2
    | VariantWithIntVector3
    | VariantWithMatrix3
    | VariantWithMatrix3x4
    | VariantWithMatrix4
    | VariantWithResourceRef
    | VariantWithResourceRefList
    | VariantWithVariantVector
    | VariantWithStringVector
    | VariantWithVariantMap
    | VariantWithPtr
    | VariantWithBuffer
    | ((...args: never[]) => unknown)
  GetInt(key: string): number
  GetString(key: string): string
  GetBool(key: string): boolean
  GetFloat(key: string): number
  GetVector2(key: string): Vector2
  GetVector3(key: string): Vector3
  GetQuaternion(key: string): Quaternion
  GetColor(key: string): Color
  GetStringHash(key: string): StringHash
  GetBuffer(key: string): VectorBuffer
  GetVariantVector(key: string): ReadonlyArray<Variant>
  GetStringVector(key: string): ReadonlyArray<string>
  GetVariantMap(key: string): VariantMap | undefined
  GetIntRect(key: string): IntRect
  GetIntVector2(key: string): IntVector2
  GetIntVector3(key: string): IntVector3
  GetMatrix3(key: string): Matrix3
  GetMatrix3x4(key: string): Matrix3x4
  GetMatrix4(key: string): Matrix4
}
export declare const VariantMap: { (): VariantMap; 'new'(): VariantMap }
export interface VariantWithInt {
  GetInt(): number
  GetUInt(): number
}
export interface VariantWithInt64 {
  GetInt64(): number
  GetUInt64(): number
}
export interface VariantWithBool {
  GetBool(): boolean
}
export interface VariantWithFloat {
  GetFloat(): number
  GetDouble(): number
}
export interface VariantWithString {
  GetString(): string
}
export interface VariantWithStringHash {
  GetStringHash(): StringHash | string
}
export interface VariantWithVector2 {
  GetVector2(): Vector2
}
export interface VariantWithVector3 {
  GetVector3(): Vector3
}
export interface VariantWithVector4 {
  GetVector4(): Vector4
}
export interface VariantWithQuaternion {
  GetQuaternion(): Quaternion
}
export interface VariantWithColor {
  GetColor(): Color
}
export interface VariantWithRect {
  GetRect(): Rect
}
export interface VariantWithIntRect {
  GetIntRect(): IntRect
}
export interface VariantWithIntVector2 {
  GetIntVector2(): IntVector2
}
export interface VariantWithIntVector3 {
  GetIntVector3(): IntVector3
}
export interface VariantWithMatrix3 {
  GetMatrix3(): Matrix3
}
export interface VariantWithMatrix3x4 {
  GetMatrix3x4(): Matrix3x4
}
export interface VariantWithMatrix4 {
  GetMatrix4(): Matrix4
}
export interface VariantWithResourceRef {
  GetResourceRef(): ResourceRef
}
export interface VariantWithResourceRefList {
  GetResourceRefList(): ResourceRefList
}
export interface VariantWithVariantVector {
  GetVariantVector(): ReadonlyArray<Variant>
}
export interface VariantWithStringVector {
  GetStringVector(): ReadonlyArray<string>
}
export interface VariantWithVariantMap {
  GetVariantMap(): VariantMap | undefined
}
export interface VariantWithPtr {
  GetPtr<
    K extends Parameters<__union_func__type_str__ret_RefCountedT>[0],
    F extends Extract<
      __union_func__type_str__ret_RefCountedT,
      (type: K, ...args: never[]) => unknown
    > = Extract<__union_func__type_str__ret_RefCountedT, (type: K, ...args: never[]) => unknown>,
  >(
    type: K,
    ...args: Parameters<F> extends [unknown, ...infer Rest] ? Rest : never
  ): ReturnType<F>
  GetPtr(): RefCounted
  GetVoidPtr(type: string): unknown
}
export interface Variant {}
export interface VariantWithBuffer {
  GetBuffer(): VectorBuffer
}
export type VariantGeneric = Variant
export interface VariantMap {}
export type VariantInput =
  | boolean
  | number
  | number
  | string
  | Vector2
  | Vector3
  | Vector4
  | Quaternion
  | Color
  | IntRect
  | IntVector2
  | IntVector3
  | Matrix3
  | Matrix3x4
  | Matrix4
  | Variant
  | Record<string | number, unknown>
export interface Vector2 {
  // @operator eq(Vector2): boolean
  // @operator add(number): Vector2
  // @operator add(Vector2): Vector2
  // @operator unm: Vector2
  // @operator sub(Vector2): Vector2
  // @operator mul(number): Vector2
  // @operator mul(Vector2): Vector2
  // @operator div(number): Vector2
  // @operator div(Vector2): Vector2
  x: number
  y: number
  length: number
  lengthSquared: number
  normalized: Vector2
  abs: Vector2
  ZERO: Vector2
  LEFT: Vector2
  RIGHT: Vector2
  UP: Vector2
  DOWN: Vector2
  ONE: Vector2
  Length(): number
  LengthSquared(): number
  DotProduct(rhs: Vector2): number
  AbsDotProduct(rhs: Vector2): number
  ProjectOntoAxis(axis: Vector2): number
  Angle(rhs: Vector2): number
  Abs(): Vector2
  Lerp(rhs: Vector2, t: number): Vector2
  Equals(rhs: Vector2): boolean
  IsNaN(): boolean
  Normalized(): Vector2
  ToString(): string
}
export declare const Vector2: {
  (vector: Vector2): Vector2
  (x: number, y: number): Vector2
  (): Vector2
  'new'(vector: Vector2): Vector2
  'new'(vector: Vector2): Vector2
  'new'(x: number, y: number): Vector2
  'new'(x: number, y: number): Vector2
  'new'(): Vector2
}
export interface IntVector2 {
  // @operator eq(IntVector2): boolean
  // @operator add(IntVector2): IntVector2
  // @operator unm: IntVector2
  // @operator sub(IntVector2): IntVector2
  // @operator mul(integer): IntVector2
  // @operator mul(IntVector2): IntVector2
  // @operator div(integer): IntVector2
  // @operator div(IntVector2): IntVector2
  x: number
  y: number
  ZERO: IntVector2
  LEFT: IntVector2
  RIGHT: IntVector2
  UP: IntVector2
  DOWN: IntVector2
  ONE: IntVector2
  ToString(): string
  ToHash(): number
  Length(): number
}
export declare const IntVector2: {
  (x: number, y: number): IntVector2
  (rhs: IntVector2): IntVector2
  (): IntVector2
  'new'(x: number, y: number): IntVector2
  'new'(x: number, y: number): IntVector2
  'new'(rhs: IntVector2): IntVector2
  'new'(rhs: IntVector2): IntVector2
  'new'(): IntVector2
}
export declare function VectorLerp(lhs: Vector2, rhs: Vector2, t: Vector2): Vector2
export declare function VectorMin(lhs: Vector2, rhs: Vector2): Vector2
export declare function VectorMax(lhs: Vector2, rhs: Vector2): Vector2
export declare function VectorFloor(vec: Vector2): Vector2
export declare function VectorRound(vec: Vector2): Vector2
export declare function VectorCeil(vec: Vector2): Vector2
export declare function VectorFloorToInt(vec: Vector2): IntVector2
export declare function VectorRoundToInt(vec: Vector2): IntVector2
export declare function VectorCeilToInt(vec: Vector2): IntVector2
export declare function VectorMin(lhs: IntVector2, rhs: IntVector2): IntVector2
export declare function VectorMax(lhs: IntVector2, rhs: IntVector2): IntVector2
export declare function StableRandom(seed: Vector2): number
export declare function StableRandom(seed: number): number
export interface Vector3 {
  // @operator eq(Vector3): boolean
  // @operator add(number): Vector3
  // @operator add(Vector3): Vector3
  // @operator unm: Vector3
  // @operator sub(Vector3): Vector3
  // @operator mul(number): Vector3
  // @operator mul(Vector3): Vector3
  // @operator div(number): Vector3
  // @operator div(Vector3): Vector3
  x: number
  y: number
  z: number
  length: number
  lengthSquared: number
  normalized: Vector3
  abs: Vector3
  ZERO: Vector3
  LEFT: Vector3
  RIGHT: Vector3
  UP: Vector3
  DOWN: Vector3
  FORWARD: Vector3
  BACK: Vector3
  ONE: Vector3
  Length(): number
  LengthSquared(): number
  DotProduct(rhs: Vector3): number
  AbsDotProduct(rhs: Vector3): number
  ProjectOntoAxis(axis: Vector3): number
  ProjectOntoPlane(origin: Vector3, normal: Vector3): Vector3
  ProjectOntoLine(from: Vector3, to: Vector3, clamped?: boolean): Vector3
  DistanceToPoint(point: Vector3): number
  DistanceToPlane(origin: Vector3, normal: Vector3): number
  Orthogonalize(axis: Vector3): Vector3
  CrossProduct(rhs: Vector3): Vector3
  Abs(): Vector3
  Lerp(rhs: Vector3, t: number): Vector3
  Equals(rhs: Vector3): boolean
  IsNaN(): boolean
  Angle(rhs: Vector3): number
  Normalized(): Vector3
  ToString(): string
}
export declare const Vector3: {
  (vector: Vector3): Vector3
  (vector: Vector2, z: number): Vector3
  (vector: Vector2): Vector3
  (x: number, y: number, z: number): Vector3
  (x: number, y: number): Vector3
  (): Vector3
  'new'(vector: Vector3): Vector3
  'new'(vector: Vector3): Vector3
  'new'(vector: Vector2, z: number): Vector3
  'new'(vector: Vector2, z: number): Vector3
  'new'(vector: Vector2): Vector3
  'new'(vector: Vector2): Vector3
  'new'(x: number, y: number, z: number): Vector3
  'new'(x: number, y: number, z: number): Vector3
  'new'(x: number, y: number): Vector3
  'new'(x: number, y: number): Vector3
  'new'(): Vector3
}
export interface IntVector3 {
  // @operator eq(IntVector3): boolean
  // @operator add(IntVector3): IntVector3
  // @operator unm: IntVector3
  // @operator sub(IntVector3): IntVector3
  // @operator mul(integer): IntVector3
  // @operator mul(IntVector3): IntVector3
  // @operator div(integer): IntVector3
  // @operator div(IntVector3): IntVector3
  x: number
  y: number
  z: number
  ZERO: IntVector3
  LEFT: IntVector3
  RIGHT: IntVector3
  UP: IntVector3
  DOWN: IntVector3
  FORWARD: IntVector3
  BACK: IntVector3
  ONE: IntVector3
  ToString(): string
  ToHash(): number
  Length(): number
}
export declare const IntVector3: {
  (x: number, y: number, z: number): IntVector3
  (rhs: IntVector3): IntVector3
  (): IntVector3
  'new'(x: number, y: number, z: number): IntVector3
  'new'(x: number, y: number, z: number): IntVector3
  'new'(rhs: IntVector3): IntVector3
  'new'(rhs: IntVector3): IntVector3
  'new'(): IntVector3
}
export declare function VectorLerp(lhs: Vector3, rhs: Vector3, t: Vector3): Vector3
export declare function VectorMin(lhs: Vector3, rhs: Vector3): Vector3
export declare function VectorMax(lhs: Vector3, rhs: Vector3): Vector3
export declare function VectorFloor(vec: Vector3): Vector3
export declare function VectorRound(vec: Vector3): Vector3
export declare function VectorCeil(vec: Vector3): Vector3
export declare function VectorFloorToInt(vec: Vector3): IntVector3
export declare function VectorRoundToInt(vec: Vector3): IntVector3
export declare function VectorCeilToInt(vec: Vector3): IntVector3
export declare function VectorMin(lhs: IntVector3, rhs: IntVector3): IntVector3
export declare function VectorMax(lhs: IntVector3, rhs: IntVector3): IntVector3
export declare function StableRandom(seed: Vector3): number
export interface Vector4 {
  // @operator eq(Vector4): boolean
  // @operator add(Vector4): Vector4
  // @operator unm: Vector4
  // @operator sub(Vector4): Vector4
  // @operator mul(number): Vector4
  // @operator mul(Vector4): Vector4
  // @operator div(number): Vector4
  // @operator div(Vector4): Vector4
  // @operator div(Vector4): Vector4
  x: number
  y: number
  z: number
  w: number
  abs: Vector4
  ZERO: Vector4
  ONE: Vector4
  DotProduct(rhs: Vector4): number
  AbsDotProduct(rhs: Vector4): number
  ProjectOntoAxis(axis: Vector3): number
  Abs(): Vector4
  Lerp(rhs: Vector4, t: number): Vector4
  Equals(rhs: Vector4): boolean
  IsNaN(): boolean
  ToString(): string
}
export declare const Vector4: {
  (vector: Vector4): Vector4
  (vector: Vector3, w: number): Vector4
  (x: number, y: number, z: number, w: number): Vector4
  (): Vector4
  'new'(vector: Vector4): Vector4
  'new'(vector: Vector4): Vector4
  'new'(vector: Vector3, w: number): Vector4
  'new'(vector: Vector3, w: number): Vector4
  'new'(x: number, y: number, z: number, w: number): Vector4
  'new'(x: number, y: number, z: number, w: number): Vector4
  'new'(): Vector4
}
export declare function VectorLerp(lhs: Vector4, rhs: Vector4, t: Vector4): Vector4
export declare function VectorMin(lhs: Vector4, rhs: Vector4): Vector4
export declare function VectorMax(lhs: Vector4, rhs: Vector4): Vector4
export declare function VectorFloor(vec: Vector4): Vector4
export declare function VectorRound(vec: Vector4): Vector4
export declare function VectorCeil(vec: Vector4): Vector4
export interface VectorBuffer {
  name: string
  checksum: number
  position: number
  size: number
  eof: boolean
  SetData(source: Deserializer, size: number): undefined
  Clear(): undefined
  Resize(size: number): undefined
  GetData(): unknown
  GetModifiableData(): unknown
  Read(size: number): VectorBuffer
  Seek(position: number): number
  SeekRelative(delta: number): number
  GetName(): string
  GetChecksum(): number
  GetPosition(): number
  Tell(): number
  GetSize(): number
  IsEof(): boolean
  ReadInt(): number
  ReadInt64(): number
  ReadShort(): number
  ReadByte(): number
  ReadUInt(): number
  ReadUInt64(): number
  ReadUShort(): number
  ReadUByte(): number
  ReadBool(): boolean
  ReadFloat(): number
  ReadDouble(): number
  ReadIntRect(): IntRect
  ReadIntVector2(): IntVector2
  ReadIntVector3(): IntVector3
  ReadRect(): Rect
  ReadVector2(): Vector2
  ReadVector3(): Vector3
  ReadPackedVector3(maxAbsCoord: number): Vector3
  ReadVector4(): Vector4
  ReadQuaternion(): Quaternion
  ReadPackedQuaternion(): Quaternion
  ReadMatrix3(): Matrix3
  ReadMatrix3x4(): Matrix3x4
  ReadMatrix4(): Matrix4
  ReadColor(): Color
  ReadBoundingBox(): BoundingBox
  ReadString(): string
  ReadFileID(): string
  ReadStringHash(): StringHash | string
  ReadBuffer(): VectorBuffer
  ReadResourceRef(): ResourceRef
  ReadResourceRefList(): ResourceRefList
  ReadVariant(): Variant
  ReadVariant(type: VariantType): Variant
  ReadVariantVector(): VariantVector
  ReadVariantMap(): VariantMap
  ReadVLE(): number
  ReadNetID(): number
  ReadLine(): string
  Write(buffer: VectorBuffer): number
  WriteInt(value: number): boolean
  WriteInt64(value: number): boolean
  WriteShort(value: number): boolean
  WriteByte(value: number): boolean
  WriteUInt(value: number): boolean
  WriteUInt64(value: number): boolean
  WriteUShort(value: number): boolean
  WriteUByte(value: number): boolean
  WriteBool(value: boolean): boolean
  WriteFloat(value: number): boolean
  WriteDouble(value: number): boolean
  WriteIntRect(value: IntRect): boolean
  WriteIntVector2(value: IntVector2): boolean
  WriteIntVector3(value: IntVector3): boolean
  WriteRect(value: Rect): boolean
  WriteVector2(value: Vector2): boolean
  WriteVector3(value: Vector3): boolean
  WritePackedVector3(value: Vector3, maxAbsCoord: number): boolean
  WriteVector4(value: Vector4): boolean
  WriteQuaternion(value: Quaternion): boolean
  WritePackedQuaternion(value: Quaternion): boolean
  WriteMatrix3(value: Matrix3): boolean
  WriteMatrix3x4(value: Matrix3x4): boolean
  WriteMatrix4(value: Matrix4): boolean
  WriteColor(value: Color): boolean
  WriteBoundingBox(value: BoundingBox): boolean
  WriteString(value: string): boolean
  WriteFileID(value: string): boolean
  WriteStringHash(value: StringHash | string): boolean
  WriteBuffer(buffer: VectorBuffer): boolean
  WriteResourceRef(value: ResourceRef): boolean
  WriteResourceRefList(value: ResourceRefList): boolean
  WriteVariant(value: VariantInput): boolean
  WriteVariantData(value: VariantInput): boolean
  WriteVariantVector(value: VariantVector): boolean
  WriteVariantMap(value: VariantMap): boolean
  WriteVLE(value: number): boolean
  WriteNetID(value: number): boolean
  WriteLine(value: string): boolean
}
export declare const VectorBuffer: {
  (source: Deserializer, size: number): VectorBuffer
  (): VectorBuffer
  'new'(source: Deserializer, size: number): VectorBuffer
  'new'(source: Deserializer, size: number): VectorBuffer
  'new'(): VectorBuffer
}
export interface VertexBuffer extends Omit<
  Object,
  | 'shadowed'
  | 'dynamic'
  | 'vertexCount'
  | 'vertexSize'
  | 'elementMask'
  | 'SetShadowed'
  | 'SetSize'
  | 'SetSize'
  | 'SetData'
  | 'SetDataRange'
  | 'GetData'
  | 'IsShadowed'
  | 'IsDynamic'
  | 'GetVertexCount'
  | 'GetVertexSize'
  | 'GetElements'
  | 'HasElement'
  | 'HasElement'
  | 'GetElementOffset'
  | 'GetElementOffset'
  | 'GetElementMask'
> {
  shadowed: boolean
  dynamic: boolean
  vertexCount: number
  vertexSize: number
  elementMask: number
  SetShadowed(enable: boolean): undefined
  SetSize(vertexCount: number, elements: ReadonlyArray<VertexElement>, dynamic?: boolean): boolean
  SetSize(vertexCount: number, elementMask: number, dynamic?: boolean): boolean
  SetData(data: VectorBuffer): boolean
  SetDataRange(data: VectorBuffer, start: number, count: number, discard?: boolean): boolean
  GetData(): VectorBuffer
  IsShadowed(): boolean
  IsDynamic(): boolean
  GetVertexCount(): number
  GetVertexSize(): number
  GetElements(): ReadonlyArray<VertexElement>
  HasElement(semantic: VertexElementSemantic, index?: number): boolean
  HasElement(type: VertexElementType, semantic: VertexElementSemantic, index?: number): boolean
  GetElementOffset(semantic: VertexElementSemantic, index?: number): number
  GetElementOffset(type: VertexElementType, semantic: VertexElementSemantic, index?: number): number
  GetElementMask(): number
}
export declare const VertexBuffer: { (): VertexBuffer; 'new'(): VertexBuffer }
export type VideoState = number
export declare const VIDEO_STOPPED: VideoState
export declare const VIDEO_PLAYING: VideoState
export declare const VIDEO_PAUSED: VideoState
export declare const VIDEO_ENDED: VideoState
export type VideoLoadResult = number
export declare const VIDEO_LOAD_SUCCESS: VideoLoadResult
export declare const VIDEO_LOAD_ERROR_NO_DECODER: VideoLoadResult
export declare const VIDEO_LOAD_ERROR_SOURCE_NOT_FOUND: VideoLoadResult
export declare const VIDEO_LOAD_ERROR_OPEN_FAILED: VideoLoadResult
export declare const VIDEO_LOAD_ERROR_TEXTURE_FAILED: VideoLoadResult
export declare const VIDEO_LOAD_ERROR_CANCELLED: VideoLoadResult
export interface VideoTexture extends Omit<
  Texture2D,
  'videoWidth' | 'videoHeight' | 'Initialize' | 'NotifyUpdate' | 'GetVideoWidth' | 'GetVideoHeight'
> {
  videoWidth: number
  videoHeight: number
  Initialize(width: number, height: number): boolean
  NotifyUpdate(): undefined
  GetVideoWidth(): number
  GetVideoHeight(): number
}
export declare const VideoTexture: { (): VideoTexture; 'new'(): VideoTexture }
export interface VideoPlayer extends Omit<
  Object,
  | 'asyncLoading'
  | 'volume'
  | 'playbackRate'
  | 'muted'
  | 'looping'
  | 'currentTime'
  | 'duration'
  | 'state'
  | 'playing'
  | 'ready'
  | 'texture'
  | 'videoWidth'
  | 'videoHeight'
  | 'Load'
  | 'Play'
  | 'Pause'
  | 'Stop'
  | 'Seek'
  | 'SetVolume'
  | 'SetMuted'
  | 'SetLoop'
  | 'SetPlaybackRate'
  | 'GetVolume'
  | 'IsMuted'
  | 'IsLooping'
  | 'GetPlaybackRate'
  | 'GetCurrentTime'
  | 'GetDuration'
  | 'GetState'
  | 'IsPlaying'
  | 'IsReady'
  | 'GetTexture'
  | 'GetVideoWidth'
  | 'GetVideoHeight'
  | 'Update'
  | 'AsyncLoad'
  | 'IsAsyncLoading'
> {
  asyncLoading: boolean
  volume: number
  playbackRate: number
  muted: boolean
  looping: boolean
  currentTime: number
  duration: number
  state: VideoState
  playing: boolean
  ready: boolean
  texture: VideoTexture
  videoWidth: number
  videoHeight: number
  Load(source: string, width?: number, height?: number): boolean
  Play(): undefined
  Pause(): undefined
  Stop(): undefined
  Seek(time: number): undefined
  SetVolume(volume: number): undefined
  SetMuted(muted: boolean): undefined
  SetLoop(loop: boolean): undefined
  SetPlaybackRate(rate: number): undefined
  GetVolume(): number
  IsMuted(): boolean
  IsLooping(): boolean
  GetPlaybackRate(): number
  GetCurrentTime(): number
  GetDuration(): number
  GetState(): VideoState
  IsPlaying(): boolean
  IsReady(): boolean
  GetTexture(): VideoTexture
  GetVideoWidth(): number
  GetVideoHeight(): number
  Update(): undefined
  AsyncLoad(
    source: string,
    width?: number,
    height?: number,
    callback?: (result: number) => void,
  ): boolean
  IsAsyncLoading(): boolean
}
export declare const VideoPlayer: { (): VideoPlayer; 'new'(): VideoPlayer }
export interface View3D extends Omit<
  Window,
  | 'format'
  | 'autoUpdate'
  | 'SetView'
  | 'SetFormat'
  | 'SetAutoUpdate'
  | 'QueueUpdate'
  | 'GetFormat'
  | 'GetAutoUpdate'
  | 'GetScene'
  | 'GetCameraNode'
  | 'GetRenderTexture'
  | 'GetDepthTexture'
  | 'GetViewport'
> {
  format: number
  autoUpdate: boolean
  SetView(scene: Scene, camera: Camera, ownScene?: boolean): undefined
  SetFormat(format: number): undefined
  SetAutoUpdate(enable: boolean): undefined
  QueueUpdate(): undefined
  GetFormat(): number
  GetAutoUpdate(): boolean
  GetScene(): Scene
  GetCameraNode(): Node
  GetRenderTexture(): Texture2D
  GetDepthTexture(): Texture2D
  GetViewport(): Viewport
}
export declare const View3D: { (): View3D; 'new'(): View3D }
export interface Viewport {
  scene: Scene
  camera: Camera
  cullCamera: Camera
  rect: IntRect
  renderPath: RenderPath
  drawDebug: boolean
  SetScene(scene: Scene): undefined
  SetCamera(camera: Camera): undefined
  SetCullCamera(camera: Camera): undefined
  SetRect(rect: IntRect): undefined
  SetRenderPath(path: RenderPath): undefined
  SetRenderPath(file: XMLFile): undefined
  SetDrawDebug(enable: boolean): undefined
  SetViewClusterEnabled(enable: boolean): undefined
  IsViewClusterEnabled(): boolean
  ResetView(): undefined
  GetScene(): Scene
  GetCamera(): Camera
  GetWaterState(): WaterViewState
  GetCullCamera(): Camera
  GetRect(): IntRect
  GetRenderPath(): RenderPath
  GetDrawDebug(): boolean
  GetScreenRay(x: number, y: number): Ray
  WorldToScreenPoint(worldPos: Vector3): IntVector2
  ScreenToWorldPoint(x: number, y: number, depth: number): Vector3
  CaptureRenderTarget(
    targetName: string,
    callback: (success: boolean, image: Image) => undefined,
  ): undefined
  CaptureRenderTargetCPU(
    targetName: string,
    callback: (success: boolean, texture: CPUTexture) => undefined,
  ): undefined
}
export declare const Viewport: {
  (scene: Scene, camera: Camera, renderPath?: RenderPath): Viewport
  (scene: Scene, camera: Camera, rect: IntRect, renderPath?: RenderPath): Viewport
  (): Viewport
  'new'(scene: Scene, camera: Camera, renderPath?: RenderPath): Viewport
  'new'(scene: Scene, camera: Camera, renderPath?: RenderPath): Viewport
  'new'(scene: Scene, camera: Camera, rect: IntRect, renderPath?: RenderPath): Viewport
  'new'(scene: Scene, camera: Camera, rect: IntRect, renderPath?: RenderPath): Viewport
  'new'(): Viewport
}
export type VolumetricCloudSkyLightingMode = number
export declare const CLOUD_SKY_ZONE_CAPTURED: VolumetricCloudSkyLightingMode
export declare const CLOUD_SKY_DIRECTIONAL_ONLY: VolumetricCloudSkyLightingMode
export declare const CLOUD_SKY_AUTO: VolumetricCloudSkyLightingMode
export interface VolumetricCloud extends Omit<
  Component,
  | 'layerBottomAltitude'
  | 'layerHeight'
  | 'planetRadius'
  | 'planetCenter'
  | 'tracingStartDistance'
  | 'tracingMaxDistance'
  | 'groundAlbedo'
  | 'skyLightBottomOcclusion'
  | 'densityScale'
  | 'albedo'
  | 'emissive'
  | 'phaseG'
  | 'phaseG2'
  | 'phaseBlend'
  | 'multiScattering'
  | 'multiScatteringOcclusion'
  | 'multiScatteringEccentricity'
  | 'multiScatteringOctaves'
  | 'groundContribution'
  | 'cloudGlobalScale'
  | 'cloudGlobalCoverage'
  | 'viewSampleCountScale'
  | 'shadowSampleCountScale'
  | 'shadowTracingDistance'
  | 'tracingStartMaxDistance'
  | 'tracingMaxDistanceFromCamera'
  | 'conservativeDensity'
  | 'grayscaleLighting'
  | 'windVelocity'
  | 'weatherTime'
  | 'perSampleAtmosphereTransmittance'
  | 'aerialPerspectiveEnabled'
  | 'cloudShadowEnabled'
  | 'cloudShadowExtent'
  | 'skyAOEnabled'
  | 'renderInMainPass'
  | 'stopTracingTransmittance'
  | 'skyLightingMode'
  | 'heightProfile'
  | 'weatherMap'
  | 'shapeNoise'
  | 'material'
  | 'SetLayerBottomAltitude'
  | 'GetLayerBottomAltitude'
  | 'SetLayerHeight'
  | 'GetLayerHeight'
  | 'SetPlanetRadius'
  | 'GetPlanetRadius'
  | 'SetPlanetCenter'
  | 'GetPlanetCenter'
  | 'SetTracingStartDistance'
  | 'GetTracingStartDistance'
  | 'SetTracingMaxDistance'
  | 'GetTracingMaxDistance'
  | 'SetGroundAlbedo'
  | 'GetGroundAlbedo'
  | 'SetSkyLightBottomOcclusion'
  | 'GetSkyLightBottomOcclusion'
  | 'SetDensityScale'
  | 'GetDensityScale'
  | 'SetAlbedo'
  | 'GetAlbedo'
  | 'SetEmissive'
  | 'GetEmissive'
  | 'SetPhaseG'
  | 'GetPhaseG'
  | 'SetPhaseG2'
  | 'GetPhaseG2'
  | 'SetPhaseBlend'
  | 'GetPhaseBlend'
  | 'SetMultiScattering'
  | 'GetMultiScattering'
  | 'SetMultiScatteringOcclusion'
  | 'GetMultiScatteringOcclusion'
  | 'SetMultiScatteringEccentricity'
  | 'GetMultiScatteringEccentricity'
  | 'SetMultiScatteringOctaves'
  | 'GetMultiScatteringOctaves'
  | 'SetGroundContribution'
  | 'GetGroundContribution'
  | 'SetCloudGlobalScale'
  | 'GetCloudGlobalScale'
  | 'SetCloudGlobalCoverage'
  | 'GetCloudGlobalCoverage'
  | 'SetViewSampleCountScale'
  | 'GetViewSampleCountScale'
  | 'SetShadowSampleCountScale'
  | 'GetShadowSampleCountScale'
  | 'SetShadowTracingDistance'
  | 'GetShadowTracingDistance'
  | 'SetTracingStartMaxDistance'
  | 'GetTracingStartMaxDistance'
  | 'SetTracingMaxDistanceFromCamera'
  | 'GetTracingMaxDistanceFromCamera'
  | 'SetConservativeDensity'
  | 'GetConservativeDensity'
  | 'SetGrayscaleLighting'
  | 'GetGrayscaleLighting'
  | 'SetWindVelocity'
  | 'GetWindVelocity'
  | 'SetWeatherTime'
  | 'GetWeatherTime'
  | 'SetPerSampleAtmosphereTransmittance'
  | 'GetPerSampleAtmosphereTransmittance'
  | 'SetAerialPerspectiveEnabled'
  | 'GetAerialPerspectiveEnabled'
  | 'SetCloudShadowEnabled'
  | 'GetCloudShadowEnabled'
  | 'SetCloudShadowExtent'
  | 'GetCloudShadowExtent'
  | 'SetSkyAOEnabled'
  | 'GetSkyAOEnabled'
  | 'SetRenderInMainPass'
  | 'GetRenderInMainPass'
  | 'SetStopTracingTransmittance'
  | 'GetStopTracingTransmittance'
  | 'SetSkyLightingMode'
  | 'GetSkyLightingMode'
  | 'SetHeightProfile'
  | 'GetHeightProfile'
  | 'SetWeatherMap'
  | 'GetWeatherMap'
  | 'SetShapeNoise'
  | 'GetShapeNoise'
  | 'SetMaterial'
  | 'GetMaterial'
> {
  layerBottomAltitude: number
  layerHeight: number
  planetRadius: number
  planetCenter: Vector3
  tracingStartDistance: number
  tracingMaxDistance: number
  groundAlbedo: Color
  skyLightBottomOcclusion: number
  densityScale: number
  albedo: Color
  emissive: Color
  phaseG: number
  phaseG2: number
  phaseBlend: number
  multiScattering: number
  multiScatteringOcclusion: number
  multiScatteringEccentricity: number
  multiScatteringOctaves: number
  groundContribution: boolean
  cloudGlobalScale: number
  cloudGlobalCoverage: number
  viewSampleCountScale: number
  shadowSampleCountScale: number
  shadowTracingDistance: number
  tracingStartMaxDistance: number
  tracingMaxDistanceFromCamera: boolean
  conservativeDensity: number
  grayscaleLighting: boolean
  windVelocity: Vector2
  weatherTime: number
  perSampleAtmosphereTransmittance: boolean
  aerialPerspectiveEnabled: boolean
  cloudShadowEnabled: boolean
  cloudShadowExtent: number
  skyAOEnabled: boolean
  renderInMainPass: boolean
  stopTracingTransmittance: number
  skyLightingMode: VolumetricCloudSkyLightingMode
  heightProfile: Texture2D
  weatherMap: Texture2D
  shapeNoise: Texture3D
  material: Material
  SetLayerBottomAltitude(altitude: number): undefined
  GetLayerBottomAltitude(): number
  SetLayerHeight(height: number): undefined
  GetLayerHeight(): number
  SetPlanetRadius(radius: number): undefined
  GetPlanetRadius(): number
  SetPlanetCenter(center: Vector3): undefined
  GetPlanetCenter(): Vector3
  SetTracingStartDistance(distance: number): undefined
  GetTracingStartDistance(): number
  SetTracingMaxDistance(distance: number): undefined
  GetTracingMaxDistance(): number
  SetGroundAlbedo(color: Color): undefined
  GetGroundAlbedo(): Color
  SetSkyLightBottomOcclusion(value: number): undefined
  GetSkyLightBottomOcclusion(): number
  SetDensityScale(value: number): undefined
  GetDensityScale(): number
  SetAlbedo(color: Color): undefined
  GetAlbedo(): Color
  SetEmissive(color: Color): undefined
  GetEmissive(): Color
  SetPhaseG(value: number): undefined
  GetPhaseG(): number
  SetPhaseG2(value: number): undefined
  GetPhaseG2(): number
  SetPhaseBlend(value: number): undefined
  GetPhaseBlend(): number
  SetMultiScattering(value: number): undefined
  GetMultiScattering(): number
  SetMultiScatteringOcclusion(value: number): undefined
  GetMultiScatteringOcclusion(): number
  SetMultiScatteringEccentricity(value: number): undefined
  GetMultiScatteringEccentricity(): number
  SetMultiScatteringOctaves(value: number): undefined
  GetMultiScatteringOctaves(): number
  SetGroundContribution(value: boolean): undefined
  GetGroundContribution(): boolean
  SetCloudGlobalScale(value: number): undefined
  GetCloudGlobalScale(): number
  SetCloudGlobalCoverage(value: number): undefined
  GetCloudGlobalCoverage(): number
  SetViewSampleCountScale(value: number): undefined
  GetViewSampleCountScale(): number
  SetShadowSampleCountScale(value: number): undefined
  GetShadowSampleCountScale(): number
  SetShadowTracingDistance(value: number): undefined
  GetShadowTracingDistance(): number
  SetTracingStartMaxDistance(value: number): undefined
  GetTracingStartMaxDistance(): number
  SetTracingMaxDistanceFromCamera(value: boolean): undefined
  GetTracingMaxDistanceFromCamera(): boolean
  SetConservativeDensity(value: number): undefined
  GetConservativeDensity(): number
  SetGrayscaleLighting(enable: boolean): undefined
  GetGrayscaleLighting(): boolean
  SetWindVelocity(velocity: Vector2): undefined
  GetWindVelocity(): Vector2
  SetWeatherTime(time: number): undefined
  GetWeatherTime(): number
  SetPerSampleAtmosphereTransmittance(enable: boolean): undefined
  GetPerSampleAtmosphereTransmittance(): boolean
  SetAerialPerspectiveEnabled(enable: boolean): undefined
  GetAerialPerspectiveEnabled(): boolean
  SetCloudShadowEnabled(enable: boolean): undefined
  GetCloudShadowEnabled(): boolean
  SetCloudShadowExtent(extent: number): undefined
  GetCloudShadowExtent(): number
  SetSkyAOEnabled(enable: boolean): undefined
  GetSkyAOEnabled(): boolean
  SetRenderInMainPass(enable: boolean): undefined
  GetRenderInMainPass(): boolean
  SetStopTracingTransmittance(value: number): undefined
  GetStopTracingTransmittance(): number
  SetSkyLightingMode(mode: VolumetricCloudSkyLightingMode): undefined
  GetSkyLightingMode(): VolumetricCloudSkyLightingMode
  SetHeightProfile(texture: Texture2D): undefined
  GetHeightProfile(): Texture2D
  SetWeatherMap(texture: Texture2D): undefined
  GetWeatherMap(): Texture2D
  SetShapeNoise(texture: Texture3D): undefined
  GetShapeNoise(): Texture3D
  SetMaterial(material: Material): undefined
  GetMaterial(): Material
}
export declare const VolumetricCloud: {}
export interface VoxelMemberStress {
  force: Vector3
  torque: Vector3
  forceFactor: number
  torqueFactor: number
  breakFactor: number
}
export declare const VoxelMemberStress: { (): VoxelMemberStress; 'new'(): VoxelMemberStress }
export interface VoxelAssembly extends Omit<
  Component,
  | 'volumeCount'
  | 'mass'
  | 'rootVolume'
  | 'linearVelocity'
  | 'angularVelocity'
  | 'linearDamping'
  | 'angularDamping'
  | 'gravityFactor'
  | 'useGravity'
  | 'ccdEnabled'
  | 'AddVolume'
  | 'RemoveVolume'
  | 'ContainsVolume'
  | 'GetVolumeCount'
  | 'GetVolume'
  | 'SetRootVolume'
  | 'GetRootVolume'
  | 'Dissolve'
  | 'ApplyForce'
  | 'ApplyForce'
  | 'ApplyImpulse'
  | 'ApplyImpulse'
  | 'ApplyTorque'
  | 'ApplyTorqueImpulse'
  | 'ResetForces'
  | 'GetVelocityAtPoint'
  | 'GetMass'
  | 'GetLinearVelocity'
  | 'SetLinearVelocity'
  | 'GetAngularVelocity'
  | 'SetAngularVelocity'
  | 'SetLinearDamping'
  | 'GetLinearDamping'
  | 'SetAngularDamping'
  | 'GetAngularDamping'
  | 'SetGravityFactor'
  | 'GetGravityFactor'
  | 'SetUseGravity'
  | 'GetUseGravity'
  | 'SetCcdEnabled'
  | 'IsCcdEnabled'
  | 'Activate'
  | 'IsActive'
  | 'SetMemberBreakThreshold'
  | 'ClearMemberBreakThreshold'
  | 'IsMemberBreakable'
  | 'GetMemberStress'
> {
  volumeCount: number
  mass: number
  rootVolume: VoxelVolume
  linearVelocity: Vector3
  angularVelocity: Vector3
  linearDamping: number
  angularDamping: number
  gravityFactor: number
  useGravity: boolean
  ccdEnabled: boolean
  AddVolume(volume: VoxelVolume): boolean
  RemoveVolume(volume: VoxelVolume, newRoot?: VoxelVolume): boolean
  ContainsVolume(volume: VoxelVolume): boolean
  GetVolumeCount(): number
  GetVolume(index: number): VoxelVolume
  SetRootVolume(volume: VoxelVolume): undefined
  GetRootVolume(): VoxelVolume
  Dissolve(): undefined
  ApplyForce(force: Vector3): undefined
  ApplyForce(force: Vector3, worldPosition: Vector3): undefined
  ApplyImpulse(impulse: Vector3): undefined
  ApplyImpulse(impulse: Vector3, worldPosition: Vector3): undefined
  ApplyTorque(torque: Vector3): undefined
  ApplyTorqueImpulse(impulse: Vector3): undefined
  ResetForces(): undefined
  GetVelocityAtPoint(worldPosition: Vector3): Vector3
  GetMass(): number
  GetLinearVelocity(): Vector3
  SetLinearVelocity(velocity: Vector3): undefined
  GetAngularVelocity(): Vector3
  SetAngularVelocity(velocity: Vector3): undefined
  SetLinearDamping(damping: number): undefined
  GetLinearDamping(): number
  SetAngularDamping(damping: number): undefined
  GetAngularDamping(): number
  SetGravityFactor(factor: number): undefined
  GetGravityFactor(): number
  SetUseGravity(enable: boolean): undefined
  GetUseGravity(): boolean
  SetCcdEnabled(enable: boolean): undefined
  IsCcdEnabled(): boolean
  Activate(): undefined
  IsActive(): boolean
  SetMemberBreakThreshold(volume: VoxelVolume, breakForce: number, breakTorque: number): undefined
  ClearMemberBreakThreshold(volume: VoxelVolume): undefined
  IsMemberBreakable(volume: VoxelVolume): boolean
  GetMemberStress(volume: VoxelVolume): VoxelMemberStress
}
export declare const VoxelAssembly: {}
export type VoxelCharacterGroundState = number
export declare const VOXEL_CHARACTER_ON_GROUND: VoxelCharacterGroundState
export declare const VOXEL_CHARACTER_ON_STEEP_GROUND: VoxelCharacterGroundState
export declare const VOXEL_CHARACTER_NOT_SUPPORTED: VoxelCharacterGroundState
export declare const VOXEL_CHARACTER_IN_AIR: VoxelCharacterGroundState
export interface VoxelCharacterController extends Omit<
  Component,
  | 'collisionLayer'
  | 'collisionMask'
  | 'height'
  | 'radius'
  | 'supportRadius'
  | 'gravityFactor'
  | 'mass'
  | 'maxStrength'
  | 'jumpSpeed'
  | 'maxSlopeAngle'
  | 'stepHeight'
  | 'stickToFloorDistance'
  | 'penetrationRecoverySpeed'
  | 'enhancedInternalEdgeRemoval'
  | 'maxNumHits'
  | 'desiredVelocity'
  | 'linearVelocity'
  | 'onGround'
  | 'groundState'
  | 'groundNormal'
  | 'groundVelocity'
  | 'swimming'
  | 'maxHitsExceeded'
  | 'created'
  | 'Jump'
  | 'Jump'
  | 'Teleport'
  | 'SetCollisionLayer'
  | 'GetCollisionLayer'
  | 'SetCollisionMask'
  | 'GetCollisionMask'
  | 'SetHeight'
  | 'GetHeight'
  | 'SetRadius'
  | 'GetRadius'
  | 'SetSupportRadius'
  | 'GetSupportRadius'
  | 'SetGravityFactor'
  | 'GetGravityFactor'
  | 'SetMass'
  | 'GetMass'
  | 'SetMaxStrength'
  | 'GetMaxStrength'
  | 'SetJumpSpeed'
  | 'GetJumpSpeed'
  | 'SetMaxSlopeAngle'
  | 'GetMaxSlopeAngle'
  | 'SetStepHeight'
  | 'GetStepHeight'
  | 'SetStickToFloorDistance'
  | 'GetStickToFloorDistance'
  | 'SetPenetrationRecoverySpeed'
  | 'GetPenetrationRecoverySpeed'
  | 'SetEnhancedInternalEdgeRemoval'
  | 'GetEnhancedInternalEdgeRemoval'
  | 'SetMaxNumHits'
  | 'GetMaxNumHits'
  | 'SetDesiredVelocity'
  | 'GetDesiredVelocity'
  | 'GetLinearVelocity'
  | 'SetLinearVelocity'
  | 'IsOnGround'
  | 'GetGroundState'
  | 'GetGroundNormal'
  | 'GetGroundVelocity'
  | 'IsSwimming'
  | 'GetMaxHitsExceeded'
  | 'IsCreated'
> {
  collisionLayer: number
  collisionMask: number
  height: number
  radius: number
  supportRadius: number
  gravityFactor: number
  mass: number
  maxStrength: number
  jumpSpeed: number
  maxSlopeAngle: number
  stepHeight: number
  stickToFloorDistance: number
  penetrationRecoverySpeed: number
  enhancedInternalEdgeRemoval: boolean
  maxNumHits: number
  desiredVelocity: Vector3
  linearVelocity: Vector3
  onGround: boolean
  groundState: VoxelCharacterGroundState
  groundNormal: Vector3
  groundVelocity: Vector3
  swimming: boolean
  maxHitsExceeded: boolean
  created: boolean
  Jump(): undefined
  Jump(speed: number): undefined
  Teleport(worldPosition: Vector3): undefined
  SetCollisionLayer(layer: number): undefined
  GetCollisionLayer(): number
  SetCollisionMask(mask: number): undefined
  GetCollisionMask(): number
  SetHeight(height: number): undefined
  GetHeight(): number
  SetRadius(radius: number): undefined
  GetRadius(): number
  SetSupportRadius(radius: number): undefined
  GetSupportRadius(): number
  SetGravityFactor(factor: number): undefined
  GetGravityFactor(): number
  SetMass(mass: number): undefined
  GetMass(): number
  SetMaxStrength(strength: number): undefined
  GetMaxStrength(): number
  SetJumpSpeed(speed: number): undefined
  GetJumpSpeed(): number
  SetMaxSlopeAngle(degrees: number): undefined
  GetMaxSlopeAngle(): number
  SetStepHeight(height: number): undefined
  GetStepHeight(): number
  SetStickToFloorDistance(distance: number): undefined
  GetStickToFloorDistance(): number
  SetPenetrationRecoverySpeed(speed: number): undefined
  GetPenetrationRecoverySpeed(): number
  SetEnhancedInternalEdgeRemoval(enable: boolean): undefined
  GetEnhancedInternalEdgeRemoval(): boolean
  SetMaxNumHits(maxHits: number): undefined
  GetMaxNumHits(): number
  SetDesiredVelocity(velocity: Vector3): undefined
  GetDesiredVelocity(): Vector3
  GetLinearVelocity(): Vector3
  SetLinearVelocity(velocity: Vector3): undefined
  IsOnGround(): boolean
  GetGroundState(): VoxelCharacterGroundState
  GetGroundNormal(): Vector3
  GetGroundVelocity(): Vector3
  IsSwimming(): boolean
  GetMaxHitsExceeded(): boolean
  IsCreated(): boolean
}
export declare const VoxelCharacterController: {}
export type VoxelConstraintType = number
export declare const VOXEL_CONSTRAINT_HINGE: VoxelConstraintType
export declare const VOXEL_CONSTRAINT_FIXED: VoxelConstraintType
export declare const VOXEL_CONSTRAINT_SLIDER: VoxelConstraintType
export declare const VOXEL_CONSTRAINT_BALL: VoxelConstraintType
export interface VoxelConstraint extends Omit<
  Component,
  | 'constraintType'
  | 'otherVolume'
  | 'ownVolume'
  | 'position'
  | 'rotation'
  | 'otherPosition'
  | 'otherRotation'
  | 'worldPosition'
  | 'disableCollision'
  | 'maxFrictionForce'
  | 'maxFrictionTorque'
  | 'axisAngularDamping'
  | 'axisAngularDampingMaxTorque'
  | 'solverVelocitySteps'
  | 'solverPositionSteps'
  | 'angularLimitMin'
  | 'angularLimitMax'
  | 'linearLimitMin'
  | 'linearLimitMax'
  | 'linearSpring'
  | 'linearSpringRestPosition'
  | 'linearSpringStiffness'
  | 'linearSpringDamping'
  | 'built'
  | 'suspended'
  | 'reactionForce'
  | 'reactionTorque'
  | 'hingeAngle'
  | 'sliderPosition'
  | 'SetConstraintType'
  | 'GetConstraintType'
  | 'SetOtherVolume'
  | 'GetOwnVolume'
  | 'GetOtherVolume'
  | 'SetPosition'
  | 'GetPosition'
  | 'SetRotation'
  | 'GetRotation'
  | 'SetOtherPosition'
  | 'GetOtherPosition'
  | 'SetOtherRotation'
  | 'GetOtherRotation'
  | 'SetWorldPosition'
  | 'GetWorldPosition'
  | 'SetDisableCollision'
  | 'GetDisableCollision'
  | 'SetAngularMotorVelocity'
  | 'SetLinearMotorVelocity'
  | 'SetServo'
  | 'DisableMotor'
  | 'SetMaxFrictionForce'
  | 'GetMaxFrictionForce'
  | 'SetMaxFrictionTorque'
  | 'GetMaxFrictionTorque'
  | 'SetAngularLimits'
  | 'SetLinearLimits'
  | 'SetLinearSpring'
  | 'ClearLinearSpring'
  | 'HasLinearSpring'
  | 'GetLinearSpringRestPosition'
  | 'GetLinearSpringStiffness'
  | 'GetLinearSpringDamping'
  | 'SetAxisAngularDamping'
  | 'GetAxisAngularDamping'
  | 'GetAxisAngularDampingMaxTorque'
  | 'SetSolverVelocitySteps'
  | 'GetSolverVelocitySteps'
  | 'SetSolverPositionSteps'
  | 'GetSolverPositionSteps'
  | 'GetAngularLimitMin'
  | 'GetAngularLimitMax'
  | 'GetLinearLimitMin'
  | 'GetLinearLimitMax'
  | 'Rebuild'
  | 'IsBuilt'
  | 'IsSuspended'
  | 'GetHingeAngle'
  | 'GetSliderPosition'
  | 'GetReactionForce'
  | 'GetReactionTorque'
> {
  constraintType: VoxelConstraintType
  otherVolume: VoxelVolume
  ownVolume: VoxelVolume
  position: Vector3
  rotation: Quaternion
  otherPosition: Vector3
  otherRotation: Quaternion
  worldPosition: Vector3
  disableCollision: boolean
  maxFrictionForce: number
  maxFrictionTorque: number
  axisAngularDamping: number
  axisAngularDampingMaxTorque: number
  solverVelocitySteps: number
  solverPositionSteps: number
  angularLimitMin: number
  angularLimitMax: number
  linearLimitMin: number
  linearLimitMax: number
  linearSpring: boolean
  linearSpringRestPosition: number
  linearSpringStiffness: number
  linearSpringDamping: number
  built: boolean
  suspended: boolean
  reactionForce: Vector3
  reactionTorque: Vector3
  hingeAngle: number
  sliderPosition: number
  SetConstraintType(type: VoxelConstraintType): undefined
  GetConstraintType(): VoxelConstraintType
  SetOtherVolume(volume: VoxelVolume): undefined
  GetOwnVolume(): VoxelVolume
  GetOtherVolume(): VoxelVolume
  SetPosition(position: Vector3): undefined
  GetPosition(): Vector3
  SetRotation(rotation: Quaternion): undefined
  GetRotation(): Quaternion
  SetOtherPosition(position: Vector3): undefined
  GetOtherPosition(): Vector3
  SetOtherRotation(rotation: Quaternion): undefined
  GetOtherRotation(): Quaternion
  SetWorldPosition(position: Vector3): undefined
  GetWorldPosition(): Vector3
  SetDisableCollision(disable: boolean): undefined
  GetDisableCollision(): boolean
  SetAngularMotorVelocity(targetDegreesPerSecond: number, maxTorque: number): undefined
  SetLinearMotorVelocity(targetMetersPerSecond: number, maxForce: number): undefined
  SetServo(
    targetAngleDegrees: number,
    maxTorque: number,
    maxSpeedDegreesPerSecond: number,
  ): undefined
  DisableMotor(): undefined
  SetMaxFrictionForce(force: number): undefined
  GetMaxFrictionForce(): number
  SetMaxFrictionTorque(torque: number): undefined
  GetMaxFrictionTorque(): number
  SetAngularLimits(minimumDegrees: number, maximumDegrees: number): undefined
  SetLinearLimits(minimumMeters: number, maximumMeters: number): undefined
  SetLinearSpring(
    restPositionMeters: number,
    stiffnessNewtonsPerMeter: number,
    dampingNewtonSecondsPerMeter: number,
  ): undefined
  ClearLinearSpring(): undefined
  HasLinearSpring(): boolean
  GetLinearSpringRestPosition(): number
  GetLinearSpringStiffness(): number
  GetLinearSpringDamping(): number
  SetAxisAngularDamping(damping: number, maxTorque?: number): undefined
  GetAxisAngularDamping(): number
  GetAxisAngularDampingMaxTorque(): number
  SetSolverVelocitySteps(steps: number): undefined
  GetSolverVelocitySteps(): number
  SetSolverPositionSteps(steps: number): undefined
  GetSolverPositionSteps(): number
  GetAngularLimitMin(): number
  GetAngularLimitMax(): number
  GetLinearLimitMin(): number
  GetLinearLimitMax(): number
  Rebuild(): boolean
  IsBuilt(): boolean
  IsSuspended(): boolean
  GetHingeAngle(): number
  GetSliderPosition(): number
  GetReactionForce(): Vector3
  GetReactionTorque(): Vector3
}
export declare const VoxelConstraint: {}
export interface VoxelGrid {
  dimensions: IntVector3
  solidCount: number
  IsSolid(x: number, y: number, z: number): boolean
  SetSolid(x: number, y: number, z: number, solid: boolean): undefined
  GetVoxelMaterial(x: number, y: number, z: number): number
  SetVoxelMaterial(x: number, y: number, z: number, material: number): undefined
  PaintBox(
    x0: number,
    y0: number,
    z0: number,
    x1: number,
    y1: number,
    z1: number,
    material: number,
  ): undefined
  FillBox(
    x0: number,
    y0: number,
    z0: number,
    x1: number,
    y1: number,
    z1: number,
    solid: boolean,
  ): undefined
  Clear(): undefined
  IsFaceExposed(x: number, y: number, z: number, face: number): boolean
  GetDimensions(): IntVector3
  GetSolidCount(): number
}
export declare const VoxelGrid: {}
export interface VoxelModel extends Omit<
  Resource,
  | 'dimensions'
  | 'voxelCount'
  | 'GetDimensions'
  | 'GetIndexAt'
  | 'GetPaletteColor'
  | 'IsPaletteIndexUsed'
  | 'GetVoxelCount'
> {
  dimensions: IntVector3
  voxelCount: number
  GetDimensions(): IntVector3
  GetIndexAt(x: number, y: number, z: number): number
  GetPaletteColor(index: number): Color
  IsPaletteIndexUsed(index: number): boolean
  GetVoxelCount(): number
}
export declare const VoxelModel: {}
export type VoxelShadowVolumeQuery = number
export declare const VOXEL_SHADOW_QUERY_ACCURATE: VoxelShadowVolumeQuery
export declare const VOXEL_SHADOW_QUERY_SPARSE: VoxelShadowVolumeQuery
export declare const VOXEL_SHADOW_QUERY_SUPER_SPARSE: VoxelShadowVolumeQuery
export interface VoxelRaycastResult {
  hit: boolean
  position: Vector3
  normal: Vector3
  distance: number
  volume: VoxelVolume
  assembly: VoxelAssembly
  voxel: IntVector3
  material: number
  paletteDomain: number
  volumeId: number
}
export declare const VoxelRaycastResult: { (): VoxelRaycastResult; 'new'(): VoxelRaycastResult }
export interface VoxelPaletteSlotStats {
  capacity: number
  resident: number
  pinned: number
  peakPinned: number
  overflows: number
  evictions: number
}
export declare const VoxelPaletteSlotStats: {
  (): VoxelPaletteSlotStats
  'new'(): VoxelPaletteSlotStats
}
export interface VoxelPhysicsWorld extends Omit<
  Component,
  | 'ddaRenderingEnabled'
  | 'bodyCount'
  | 'gravity'
  | 'volumeCount'
  | 'minFragmentVoxels'
  | 'maxFrozenFragments'
  | 'frozenFragmentCount'
  | 'spallChunkVoxels'
  | 'spallSpeed'
  | 'maxSpallChunks'
  | 'damageNoise'
  | 'stressBreakFactor'
  | 'contactEventThreshold'
  | 'minDamageableVoxels'
  | 'debrisMaxAge'
  | 'defaultFriction'
  | 'lastSpawnedFragmentCount'
  | 'waterEnabled'
  | 'waterLevel'
  | 'updateEnabled'
  | 'collisionSteps'
  | 'Update'
  | 'GetBodyCount'
  | 'SetGravity'
  | 'GetGravity'
  | 'CreateVolume'
  | 'CreateAssembly'
  | 'SetUpdateEnabled'
  | 'SetDerivedRenderingEnabled'
  | 'IsDerivedRenderingEnabled'
  | 'IsUpdateEnabled'
  | 'SetSimulationPaused'
  | 'IsSimulationPaused'
  | 'SetCollisionSteps'
  | 'GetCollisionSteps'
  | 'CreateVolumeFromModel'
  | 'CreateCharacter'
  | 'RemoveCharacter'
  | 'MoveCharacter'
  | 'GetCharacterPosition'
  | 'SetCharacterPosition'
  | 'GetCharacterLinearVelocity'
  | 'SetCharacterLinearVelocity'
  | 'IsCharacterOnGround'
  | 'GetCharacterGroundState'
  | 'GetCharacterGroundNormal'
  | 'GetCharacterGroundVelocity'
  | 'IsCharacterSwimming'
  | 'SetCharacterGravityFactor'
  | 'GetCharacterGravityFactor'
  | 'SetCharacterMass'
  | 'GetCharacterMass'
  | 'SetCharacterMaxStrength'
  | 'GetCharacterMaxStrength'
  | 'SetCharacterMaxSlopeAngle'
  | 'GetCharacterMaxSlopeAngle'
  | 'SetCharacterStepHeight'
  | 'GetCharacterStepHeight'
  | 'SetCharacterStickToFloorDistance'
  | 'GetCharacterStickToFloorDistance'
  | 'SetCharacterPenetrationRecoverySpeed'
  | 'GetCharacterPenetrationRecoverySpeed'
  | 'SetCharacterEnhancedInternalEdgeRemoval'
  | 'GetCharacterEnhancedInternalEdgeRemoval'
  | 'SetCharacterMaxNumHits'
  | 'GetCharacterMaxNumHits'
  | 'GetCharacterMaxHitsExceeded'
  | 'SetCharacterShape'
  | 'BeginGrab'
  | 'UpdateGrab'
  | 'EndGrab'
  | 'GetGrabbedVolume'
  | 'FinalizeVolume'
  | 'FinalizeVolumeAsDynamic'
  | 'RebuildDynamicProxy'
  | 'SetMinFragmentVoxels'
  | 'GetMinFragmentVoxels'
  | 'SetMaxFrozenFragments'
  | 'GetMaxFrozenFragments'
  | 'GetFrozenFragmentCount'
  | 'SetSpallChunkVoxels'
  | 'GetSpallChunkVoxels'
  | 'SetSpallSpeed'
  | 'GetSpallSpeed'
  | 'SetMaxSpallChunks'
  | 'GetMaxSpallChunks'
  | 'SetDamageNoise'
  | 'SetStressBreakFactor'
  | 'GetStressBreakFactor'
  | 'SetContactEventThreshold'
  | 'GetContactEventThreshold'
  | 'GetDamageNoise'
  | 'SetMinDamageableVoxels'
  | 'GetMinDamageableVoxels'
  | 'SetDebrisMaxAge'
  | 'GetDebrisMaxAge'
  | 'RemoveVolume'
  | 'ApplyRadialImpulse'
  | 'ApplyDamage'
  | 'ApplyDamageAtWorldPoint'
  | 'ApplyDamageCapsule'
  | 'ApplyDamageBox'
  | 'ApplyDamageCone'
  | 'GetMaterialAtWorldPoint'
  | 'ApplyFillAtWorldPoint'
  | 'GetVolumeCount'
  | 'GetVolume'
  | 'GetLastSpawnedFragmentCount'
  | 'GetLastSpawnedFragment'
  | 'OptimizeBroadPhase'
  | 'SetMeshStreamingEnabled'
  | 'IsMeshStreamingEnabled'
  | 'SetMeshStreamingDistance'
  | 'GetMeshStreamingDistance'
  | 'SetMeshStreamingReferencePosition'
  | 'ClearMeshStreamingReferencePosition'
  | 'SetDdaResidencySourcePosition'
  | 'RemoveDdaResidencySource'
  | 'ClearDdaResidencySources'
  | 'GetPendingMeshJobCount'
  | 'GetDdaStatsString'
  | 'GetNetworkStatsString'
  | 'SetMeshLodDistance'
  | 'GetMeshLodDistance'
  | 'SetMeshScreenCullSize'
  | 'GetMeshScreenCullSize'
  | 'SetPaletteEntry'
  | 'GetPaletteBankCount'
  | 'GetPaletteBankLimit'
  | 'GetPaletteSlotStats'
  | 'GetPaletteDebrisStyle'
  | 'GetPaletteColor'
  | 'GetPaletteHardness'
  | 'SetPaletteEntryPBR'
  | 'GetPaletteRoughness'
  | 'GetPaletteMetallic'
  | 'GetPaletteSpecular'
  | 'GetPaletteEmissive'
  | 'SetPaletteCutColor'
  | 'GetPaletteCutColor'
  | 'GetPaletteTexture'
  | 'GetPaletteMaterial'
  | 'SetDdaRenderingEnabled'
  | 'IsDdaRenderingEnabled'
  | 'InitializeShadowVolume'
  | 'InitializeShadowVolumeFromCurrentVolumes'
  | 'ShutdownShadowVolume'
  | 'IsShadowVolumeEnabled'
  | 'SetShadowVolumeQuery'
  | 'GetShadowVolumeQuery'
  | 'SetShadowVolumeJitter'
  | 'GetShadowVolumeJitter'
  | 'Raycast'
  | 'RaycastSingle'
  | 'RaycastGrid'
  | 'RaycastGridSingle'
  | 'SphereCast'
  | 'SetDefaultFriction'
  | 'GetDefaultFriction'
  | 'SetWaterEnabled'
  | 'IsWaterEnabled'
  | 'SetWaterLevel'
  | 'GetWaterLevel'
  | 'SetWaterDrag'
> {
  ddaRenderingEnabled: boolean
  bodyCount: number
  gravity: Vector3
  volumeCount: number
  minFragmentVoxels: number
  maxFrozenFragments: number
  frozenFragmentCount: number
  spallChunkVoxels: number
  spallSpeed: number
  maxSpallChunks: number
  damageNoise: number
  stressBreakFactor: number
  contactEventThreshold: number
  minDamageableVoxels: number
  debrisMaxAge: number
  defaultFriction: number
  lastSpawnedFragmentCount: number
  waterEnabled: boolean
  waterLevel: number
  updateEnabled: boolean
  collisionSteps: number
  Update(timeStep: number, collisionSteps?: number): undefined
  GetBodyCount(): number
  SetGravity(gravity: Vector3): undefined
  GetGravity(): Vector3
  CreateVolume(
    dimX: number,
    dimY: number,
    dimZ: number,
    voxelSize: number,
    position: Vector3,
    rotation?: Quaternion,
    mode?: number,
  ): VoxelVolume
  CreateAssembly(rootVolume: VoxelVolume): VoxelAssembly
  SetUpdateEnabled(enable: boolean): undefined
  SetDerivedRenderingEnabled(enable: boolean): undefined
  IsDerivedRenderingEnabled(): boolean
  IsUpdateEnabled(): boolean
  SetSimulationPaused(paused: boolean): undefined
  IsSimulationPaused(): boolean
  SetCollisionSteps(steps: number): undefined
  GetCollisionSteps(): number
  CreateVolumeFromModel(
    model: VoxelModel,
    voxelSize: number,
    position: Vector3,
    rotation?: Quaternion,
    mode?: number,
  ): VoxelVolume
  CreateCharacter(height: number, radius: number, position: Vector3): number
  RemoveCharacter(handle: number): undefined
  MoveCharacter(
    handle: number,
    desiredVelocity: Vector3,
    jumpSpeed: number,
    timeStep: number,
  ): undefined
  GetCharacterPosition(handle: number): Vector3
  SetCharacterPosition(handle: number, position: Vector3): undefined
  GetCharacterLinearVelocity(handle: number): Vector3
  SetCharacterLinearVelocity(handle: number, velocity: Vector3): undefined
  IsCharacterOnGround(handle: number): boolean
  GetCharacterGroundState(handle: number): VoxelCharacterGroundState
  GetCharacterGroundNormal(handle: number): Vector3
  GetCharacterGroundVelocity(handle: number): Vector3
  IsCharacterSwimming(handle: number): boolean
  SetCharacterGravityFactor(handle: number, factor: number): undefined
  GetCharacterGravityFactor(handle: number): number
  SetCharacterMass(handle: number, mass: number): undefined
  GetCharacterMass(handle: number): number
  SetCharacterMaxStrength(handle: number, strength: number): undefined
  GetCharacterMaxStrength(handle: number): number
  SetCharacterMaxSlopeAngle(handle: number, degrees: number): undefined
  GetCharacterMaxSlopeAngle(handle: number): number
  SetCharacterStepHeight(handle: number, height: number): undefined
  GetCharacterStepHeight(handle: number): number
  SetCharacterStickToFloorDistance(handle: number, distance: number): undefined
  GetCharacterStickToFloorDistance(handle: number): number
  SetCharacterPenetrationRecoverySpeed(handle: number, speed: number): undefined
  GetCharacterPenetrationRecoverySpeed(handle: number): number
  SetCharacterEnhancedInternalEdgeRemoval(handle: number, enable: boolean): undefined
  GetCharacterEnhancedInternalEdgeRemoval(handle: number): boolean
  SetCharacterMaxNumHits(handle: number, maxHits: number): undefined
  GetCharacterMaxNumHits(handle: number): number
  GetCharacterMaxHitsExceeded(handle: number): boolean
  SetCharacterShape(handle: number, height: number, radius: number): boolean
  BeginGrab(volume: VoxelVolume, worldPoint: Vector3): number
  UpdateGrab(
    handle: number,
    target: Vector3,
    timeStep: number,
    maxSpeed?: number,
    breakDistance?: number,
  ): boolean
  EndGrab(handle: number): undefined
  GetGrabbedVolume(handle: number): VoxelVolume
  FinalizeVolume(volume: VoxelVolume): undefined
  FinalizeVolumeAsDynamic(volume: VoxelVolume): undefined
  RebuildDynamicProxy(volume: VoxelVolume): undefined
  SetMinFragmentVoxels(voxels: number): undefined
  GetMinFragmentVoxels(): number
  SetMaxFrozenFragments(count: number): undefined
  GetMaxFrozenFragments(): number
  GetFrozenFragmentCount(): number
  SetSpallChunkVoxels(voxelsPerSide: number): undefined
  GetSpallChunkVoxels(): number
  SetSpallSpeed(speed: number): undefined
  GetSpallSpeed(): number
  SetMaxSpallChunks(count: number): undefined
  GetMaxSpallChunks(): number
  SetDamageNoise(amount: number): undefined
  SetStressBreakFactor(factor: number): undefined
  GetStressBreakFactor(): number
  SetContactEventThreshold(minClosingSpeed: number): undefined
  GetContactEventThreshold(): number
  GetDamageNoise(): number
  SetMinDamageableVoxels(voxels: number): undefined
  GetMinDamageableVoxels(): number
  SetDebrisMaxAge(seconds: number): undefined
  GetDebrisMaxAge(): number
  RemoveVolume(volume: VoxelVolume): undefined
  ApplyRadialImpulse(worldCenter: Vector3, radius: number, impulse: number): undefined
  ApplyDamage(
    volume: VoxelVolume,
    worldCenter: Vector3,
    radius: number,
    power?: number,
    scorchMaterial?: number,
    onlyMaterial?: number,
  ): number
  ApplyDamageAtWorldPoint(
    worldCenter: Vector3,
    radius: number,
    power?: number,
    scorchMaterial?: number,
    onlyMaterial?: number,
  ): number
  ApplyDamageCapsule(
    worldA: Vector3,
    worldB: Vector3,
    radius: number,
    power?: number,
    scorchMaterial?: number,
    onlyMaterial?: number,
  ): number
  ApplyDamageBox(
    worldCenter: Vector3,
    halfExtent: Vector3,
    rotation: Quaternion,
    power?: number,
    scorchMaterial?: number,
    onlyMaterial?: number,
  ): number
  ApplyDamageCone(
    apex: Vector3,
    direction: Vector3,
    halfAngleDeg: number,
    range: number,
    power?: number,
    scorchMaterial?: number,
    onlyMaterial?: number,
  ): number
  GetMaterialAtWorldPoint(worldPos: Vector3): number
  ApplyFillAtWorldPoint(worldCenter: Vector3, radius: number, material: number): number
  GetVolumeCount(): number
  GetVolume(index: number): VoxelVolume
  GetLastSpawnedFragmentCount(): number
  GetLastSpawnedFragment(index: number): VoxelVolume
  OptimizeBroadPhase(): undefined
  SetMeshStreamingEnabled(enable: boolean): undefined
  IsMeshStreamingEnabled(): boolean
  SetMeshStreamingDistance(distance: number): undefined
  GetMeshStreamingDistance(): number
  SetMeshStreamingReferencePosition(position: Vector3): undefined
  ClearMeshStreamingReferencePosition(): undefined
  SetDdaResidencySourcePosition(sourceId: number, position: Vector3): boolean
  RemoveDdaResidencySource(sourceId: number): boolean
  ClearDdaResidencySources(): undefined
  GetPendingMeshJobCount(): number
  GetDdaStatsString(): string
  GetNetworkStatsString(): string
  SetMeshLodDistance(distance: number): undefined
  GetMeshLodDistance(): number
  SetMeshScreenCullSize(pixels: number): undefined
  GetMeshScreenCullSize(): number
  SetPaletteEntry(
    index: number,
    color: Color,
    hardness: number,
    debrisStyle?: number,
    domain?: number,
  ): undefined
  GetPaletteBankCount(domain?: number): number
  GetPaletteBankLimit(): number
  GetPaletteSlotStats(domain?: number): VoxelPaletteSlotStats
  GetPaletteDebrisStyle(index: number, domain?: number): number
  GetPaletteColor(index: number, domain?: number): Color
  GetPaletteHardness(index: number, domain?: number): number
  SetPaletteEntryPBR(
    index: number,
    roughness: number,
    metallic: number,
    specular: number,
    emissive?: Color,
    domain?: number,
  ): undefined
  GetPaletteRoughness(index: number, domain?: number): number
  GetPaletteMetallic(index: number, domain?: number): number
  GetPaletteSpecular(index: number, domain?: number): number
  GetPaletteEmissive(index: number, domain?: number): Color
  SetPaletteCutColor(index: number, color: Color, domain?: number): undefined
  GetPaletteCutColor(index: number, domain?: number): Color
  GetPaletteTexture(domain?: number): Texture2D
  GetPaletteMaterial(bank?: number, domain?: number): Material
  SetDdaRenderingEnabled(enable: boolean): undefined
  IsDdaRenderingEnabled(): boolean
  InitializeShadowVolume(boundsMin: Vector3, boundsMax: Vector3, texelSize: number): boolean
  InitializeShadowVolumeFromCurrentVolumes(texelSize: number, sunExtend?: number): boolean
  ShutdownShadowVolume(): undefined
  IsShadowVolumeEnabled(): boolean
  SetShadowVolumeQuery(query: VoxelShadowVolumeQuery): undefined
  GetShadowVolumeQuery(): VoxelShadowVolumeQuery
  SetShadowVolumeJitter(scale: number): undefined
  GetShadowVolumeJitter(): number
  Raycast(ray: Ray, maxDistance: number, collisionMask?: number): ReadonlyArray<VoxelRaycastResult>
  RaycastSingle(ray: Ray, maxDistance: number, collisionMask?: number): VoxelRaycastResult
  RaycastGrid(
    ray: Ray,
    maxDistance: number,
    layerMask?: number,
    ignoreVolume?: VoxelVolume,
  ): ReadonlyArray<VoxelRaycastResult>
  RaycastGridSingle(
    ray: Ray,
    maxDistance: number,
    layerMask?: number,
    ignoreVolume?: VoxelVolume,
  ): VoxelRaycastResult
  SphereCast(
    sphere: Sphere,
    direction: Vector3,
    maxDistance: number,
    collisionMask?: number,
  ): VoxelRaycastResult
  SetDefaultFriction(friction: number): undefined
  GetDefaultFriction(): number
  SetWaterEnabled(enable: boolean): undefined
  IsWaterEnabled(): boolean
  SetWaterLevel(level: number): undefined
  GetWaterLevel(): number
  SetWaterDrag(linearDrag: number, angularDrag: number): undefined
}
export declare const VoxelPhysicsWorld: {}
export declare const VOXEL_PALETTE_REPLICATED: number
export declare const VOXEL_PALETTE_LOCAL: number
export interface VoxelRollingContact extends Omit<
  Component,
  | 'volume'
  | 'active'
  | 'sidewallFriction'
  | 'nonSupportFriction'
  | 'rollingResistance'
  | 'supportContactCount'
  | 'nonSupportContactCount'
  | 'sidewallContactCount'
  | 'normalLoad'
  | 'longitudinalSlipRatio'
  | 'lateralSlipAngle'
  | 'longitudinalForce'
  | 'lateralForce'
  | 'combinedGripUsage'
  | 'supportNormalDot'
  | 'GetVolume'
  | 'IsActive'
  | 'SetLongitudinalGrip'
  | 'GetLongitudinalPeakSlipRatio'
  | 'GetLongitudinalPeakFriction'
  | 'GetLongitudinalSlideSlipRatio'
  | 'GetLongitudinalSlideFriction'
  | 'SetLateralGrip'
  | 'GetLateralPeakSlipAngle'
  | 'GetLateralPeakFriction'
  | 'GetLateralSlideSlipAngle'
  | 'GetLateralSlideFriction'
  | 'SetSidewallFriction'
  | 'ResetSidewallFriction'
  | 'GetSidewallFriction'
  | 'SetNonSupportFriction'
  | 'ResetNonSupportFriction'
  | 'GetNonSupportFriction'
  | 'SetSupportRange'
  | 'GetNoGripDot'
  | 'GetFullGripDot'
  | 'SetRollingResistance'
  | 'GetRollingResistance'
  | 'HasSupport'
  | 'GetSupportContactCount'
  | 'GetNonSupportContactCount'
  | 'GetSidewallContactCount'
  | 'GetNormalLoad'
  | 'GetLongitudinalSlipRatio'
  | 'GetLateralSlipAngle'
  | 'GetLongitudinalForce'
  | 'GetLateralForce'
  | 'GetCombinedGripUsage'
  | 'GetSupportNormalDot'
> {
  volume: VoxelVolume
  active: boolean
  sidewallFriction: number
  nonSupportFriction: number
  rollingResistance: number
  supportContactCount: number
  nonSupportContactCount: number
  sidewallContactCount: number
  normalLoad: number
  longitudinalSlipRatio: number
  lateralSlipAngle: number
  longitudinalForce: number
  lateralForce: number
  combinedGripUsage: number
  supportNormalDot: number
  GetVolume(): VoxelVolume
  IsActive(): boolean
  SetLongitudinalGrip(
    peakSlipRatio: number,
    peakFriction: number,
    slideSlipRatio: number,
    slideFriction: number,
  ): undefined
  GetLongitudinalPeakSlipRatio(): number
  GetLongitudinalPeakFriction(): number
  GetLongitudinalSlideSlipRatio(): number
  GetLongitudinalSlideFriction(): number
  SetLateralGrip(
    peakSlipAngleDegrees: number,
    peakFriction: number,
    slideSlipAngleDegrees: number,
    slideFriction: number,
  ): undefined
  GetLateralPeakSlipAngle(): number
  GetLateralPeakFriction(): number
  GetLateralSlideSlipAngle(): number
  GetLateralSlideFriction(): number
  SetSidewallFriction(friction: number): undefined
  ResetSidewallFriction(): undefined
  GetSidewallFriction(): number
  SetNonSupportFriction(friction: number): undefined
  ResetNonSupportFriction(): undefined
  GetNonSupportFriction(): number
  SetSupportRange(noGripDot: number, fullGripDot: number): undefined
  GetNoGripDot(): number
  GetFullGripDot(): number
  SetRollingResistance(coefficient: number): undefined
  GetRollingResistance(): number
  HasSupport(): boolean
  GetSupportContactCount(): number
  GetNonSupportContactCount(): number
  GetSidewallContactCount(): number
  GetNormalLoad(): number
  GetLongitudinalSlipRatio(): number
  GetLateralSlipAngle(): number
  GetLongitudinalForce(): number
  GetLateralForce(): number
  GetCombinedGripUsage(): number
  GetSupportNormalDot(): number
}
export declare const VoxelRollingContact: {}
export interface VoxelVehicle extends Omit<
  Component,
  | 'maxDriveForce'
  | 'maxSteerAngle'
  | 'steerSpeedFalloff'
  | 'maxSpeed'
  | 'grip'
  | 'rollingResistance'
  | 'skidSteer'
  | 'forwardSpeed'
  | 'wheelCount'
  | 'AddWheel'
  | 'ClearWheels'
  | 'GetWheelCount'
  | 'SetInput'
  | 'SetMaxDriveForce'
  | 'GetMaxDriveForce'
  | 'SetMaxSteerAngle'
  | 'GetMaxSteerAngle'
  | 'SetSteerSpeedFalloff'
  | 'GetSteerSpeedFalloff'
  | 'SetMaxSpeed'
  | 'GetMaxSpeed'
  | 'SetGrip'
  | 'GetGrip'
  | 'SetRollingResistance'
  | 'GetRollingResistance'
  | 'GetForwardSpeed'
  | 'GetWheelCompression'
  | 'IsWheelGrounded'
  | 'SetSkidSteer'
  | 'IsSkidSteer'
  | 'SetWheelSteerFactor'
  | 'GetWheelSteerFactor'
  | 'GetWheelContactPoint'
  | 'GetWheelSteerAngle'
> {
  maxDriveForce: number
  maxSteerAngle: number
  steerSpeedFalloff: number
  maxSpeed: number
  grip: number
  rollingResistance: number
  skidSteer: boolean
  forwardSpeed: number
  wheelCount: number
  AddWheel(
    attachLocal: Vector3,
    radius: number,
    restLength: number,
    stiffness: number,
    damping: number,
    steers: boolean,
    drives: boolean,
  ): undefined
  ClearWheels(): undefined
  GetWheelCount(): number
  SetInput(throttle: number, steer: number, brake: number): undefined
  SetMaxDriveForce(force: number): undefined
  GetMaxDriveForce(): number
  SetMaxSteerAngle(degrees: number): undefined
  GetMaxSteerAngle(): number
  SetSteerSpeedFalloff(perMs: number): undefined
  GetSteerSpeedFalloff(): number
  SetMaxSpeed(metersPerSecond: number): undefined
  GetMaxSpeed(): number
  SetGrip(grip: number): undefined
  GetGrip(): number
  SetRollingResistance(perStep: number): undefined
  GetRollingResistance(): number
  GetForwardSpeed(): number
  GetWheelCompression(index: number): number
  IsWheelGrounded(index: number): boolean
  SetSkidSteer(enable: boolean): undefined
  IsSkidSteer(): boolean
  SetWheelSteerFactor(index: number, factor: number): undefined
  GetWheelSteerFactor(index: number): number
  GetWheelContactPoint(index: number): Vector3
  GetWheelSteerAngle(index: number): number
}
export declare const VoxelVehicle: {}
export type VoxelCollisionShapeType = number
export declare const VOXEL_COLLISION_SHAPE_AUTO: VoxelCollisionShapeType
export declare const VOXEL_COLLISION_SHAPE_BOX: VoxelCollisionShapeType
export declare const VOXEL_COLLISION_SHAPE_SPHERE: VoxelCollisionShapeType
export declare const VOXEL_COLLISION_SHAPE_CAPSULE: VoxelCollisionShapeType
export declare const VOXEL_COLLISION_SHAPE_CYLINDER: VoxelCollisionShapeType
export interface VoxelVolume extends Omit<
  Component,
  | 'clientBodyMode'
  | 'contentReady'
  | 'remoteReplica'
  | 'voxelSize'
  | 'destructible'
  | 'evictable'
  | 'density'
  | 'mass'
  | 'solidVolume'
  | 'buoyancy'
  | 'comOffset'
  | 'linearVelocity'
  | 'angularVelocity'
  | 'linearDamping'
  | 'angularDamping'
  | 'gravityFactor'
  | 'useGravity'
  | 'friction'
  | 'restitution'
  | 'collisionLayer'
  | 'collisionMask'
  | 'collisionGroup'
  | 'volumeId'
  | 'collisionShapeType'
  | 'collisionShapeSize'
  | 'collisionShapeOffset'
  | 'collisionShapeRotation'
  | 'assembly'
  | 'assemblyRootVolume'
  | 'assemblyRoot'
  | 'ccdEnabled'
  | 'grid'
  | 'voxelModel'
  | 'voxelModelName'
  | 'material'
  | 'vertexCount'
  | 'geometryDirty'
  | 'static'
  | 'tumbling'
  | 'reSettling'
  | 'IsContentReady'
  | 'IsRemoteReplica'
  | 'SetClientBodyMode'
  | 'GetClientBodyMode'
  | 'SetDimensions'
  | 'SetVoxelSize'
  | 'GetVoxelSize'
  | 'GetGrid'
  | 'GetSolidCount'
  | 'MarkGeometryDirty'
  | 'MarkRegionDirty'
  | 'IsGeometryDirty'
  | 'RebuildGeometry'
  | 'SetMaterial'
  | 'GetMaterial'
  | 'GetPaletteDomain'
  | 'GetPaletteBank'
  | 'GetPaletteSlot'
  | 'SetPaletteBank'
  | 'GetVertexCount'
  | 'GetMeshLodLevel'
  | 'IsStatic'
  | 'IsTumbling'
  | 'IsReSettling'
  | 'SetDestructible'
  | 'IsDestructible'
  | 'SetEvictable'
  | 'IsEvictable'
  | 'SetCollidable'
  | 'IsCollidable'
  | 'SetDensity'
  | 'GetDensity'
  | 'GetMass'
  | 'GetSolidVolume'
  | 'SetBuoyancy'
  | 'GetBuoyancy'
  | 'SetComOffset'
  | 'GetComOffset'
  | 'GetLinearVelocity'
  | 'SetLinearVelocity'
  | 'GetAngularVelocity'
  | 'SetAngularVelocity'
  | 'SetLinearDamping'
  | 'GetLinearDamping'
  | 'SetAngularDamping'
  | 'GetAngularDamping'
  | 'SetGravityFactor'
  | 'GetGravityFactor'
  | 'SetUseGravity'
  | 'GetUseGravity'
  | 'SetCcdEnabled'
  | 'IsCcdEnabled'
  | 'SetDirectionalAngularDamping'
  | 'ClearDirectionalAngularDamping'
  | 'ApplyForce'
  | 'ApplyForce'
  | 'ApplyImpulse'
  | 'ApplyImpulse'
  | 'ApplyTorque'
  | 'ApplyTorqueImpulse'
  | 'ResetForces'
  | 'GetVelocityAtPoint'
  | 'Activate'
  | 'IsActive'
  | 'SetFriction'
  | 'GetFriction'
  | 'ResetFrictionToWorldDefault'
  | 'HasFrictionOverride'
  | 'SetRestitution'
  | 'GetRestitution'
  | 'ResetRestitutionToWorldDefault'
  | 'HasRestitutionOverride'
  | 'SetCollisionLayer'
  | 'GetCollisionLayer'
  | 'SetCollisionMask'
  | 'GetCollisionMask'
  | 'SetCollisionLayerAndMask'
  | 'SetCollisionGroup'
  | 'GetCollisionGroup'
  | 'GetVolumeId'
  | 'SetCollisionShapeAuto'
  | 'SetCollisionBox'
  | 'SetCollisionSphere'
  | 'SetCollisionCapsule'
  | 'SetCollisionCylinder'
  | 'SetCollisionCylinderAuto'
  | 'GetCollisionShapeType'
  | 'GetCollisionShapeSize'
  | 'GetCollisionShapeOffset'
  | 'GetCollisionShapeRotation'
  | 'GetAssembly'
  | 'GetAssemblyRootVolume'
  | 'IsAssemblyRoot'
  | 'SetVoxelModel'
  | 'GetVoxelModel'
  | 'GetVoxelModelName'
  | 'HasVoxelModel'
  | 'DetachFromVoxelModel'
> {
  clientBodyMode: number
  contentReady: boolean
  remoteReplica: boolean
  voxelSize: number
  destructible: boolean
  evictable: boolean
  density: number
  mass: number
  solidVolume: number
  buoyancy: number
  comOffset: Vector3
  linearVelocity: Vector3
  angularVelocity: Vector3
  linearDamping: number
  angularDamping: number
  gravityFactor: number
  useGravity: boolean
  friction: number
  restitution: number
  collisionLayer: number
  collisionMask: number
  collisionGroup: number
  volumeId: number
  collisionShapeType: VoxelCollisionShapeType
  collisionShapeSize: Vector3
  collisionShapeOffset: Vector3
  collisionShapeRotation: Quaternion
  assembly: VoxelAssembly
  assemblyRootVolume: VoxelVolume
  assemblyRoot: boolean
  ccdEnabled: boolean
  grid: VoxelGrid
  voxelModel: VoxelModel
  voxelModelName: string
  material: Material
  vertexCount: number
  geometryDirty: boolean
  static: boolean
  tumbling: boolean
  reSettling: boolean
  IsContentReady(): boolean
  IsRemoteReplica(): boolean
  SetClientBodyMode(mode: number): undefined
  GetClientBodyMode(): number
  SetDimensions(dimX: number, dimY: number, dimZ: number): undefined
  SetVoxelSize(size: number): undefined
  GetVoxelSize(): number
  GetGrid(): VoxelGrid
  GetSolidCount(): number
  MarkGeometryDirty(): undefined
  MarkRegionDirty(x0: number, y0: number, z0: number, x1: number, y1: number, z1: number): undefined
  IsGeometryDirty(): boolean
  RebuildGeometry(): undefined
  SetMaterial(material: Material): undefined
  GetMaterial(): Material
  GetPaletteDomain(): number
  GetPaletteBank(): number
  GetPaletteSlot(): number
  SetPaletteBank(bank: number): undefined
  GetVertexCount(): number
  GetMeshLodLevel(): number
  IsStatic(): boolean
  IsTumbling(): boolean
  IsReSettling(): boolean
  SetDestructible(destructible: boolean): undefined
  IsDestructible(): boolean
  SetEvictable(evictable: boolean): undefined
  IsEvictable(): boolean
  SetCollidable(collidable: boolean): undefined
  IsCollidable(): boolean
  SetDensity(density: number): undefined
  GetDensity(): number
  GetMass(): number
  GetSolidVolume(): number
  SetBuoyancy(buoyancy: number): undefined
  GetBuoyancy(): number
  SetComOffset(offset: Vector3): undefined
  GetComOffset(): Vector3
  GetLinearVelocity(): Vector3
  SetLinearVelocity(velocity: Vector3): undefined
  GetAngularVelocity(): Vector3
  SetAngularVelocity(velocity: Vector3): undefined
  SetLinearDamping(damping: number): undefined
  GetLinearDamping(): number
  SetAngularDamping(damping: number): undefined
  GetAngularDamping(): number
  SetGravityFactor(factor: number): undefined
  GetGravityFactor(): number
  SetUseGravity(enable: boolean): undefined
  GetUseGravity(): boolean
  SetCcdEnabled(enable: boolean): undefined
  IsCcdEnabled(): boolean
  SetDirectionalAngularDamping(localAxis: Vector3, damping: number, maxTorque?: number): undefined
  ClearDirectionalAngularDamping(localAxis: Vector3): undefined
  ApplyForce(force: Vector3): undefined
  ApplyForce(force: Vector3, worldPosition: Vector3): undefined
  ApplyImpulse(impulse: Vector3): undefined
  ApplyImpulse(impulse: Vector3, worldPosition: Vector3): undefined
  ApplyTorque(torque: Vector3): undefined
  ApplyTorqueImpulse(torqueImpulse: Vector3): undefined
  ResetForces(): undefined
  GetVelocityAtPoint(worldPosition: Vector3): Vector3
  Activate(): undefined
  IsActive(): boolean
  SetFriction(friction: number): undefined
  GetFriction(): number
  ResetFrictionToWorldDefault(): undefined
  HasFrictionOverride(): boolean
  SetRestitution(restitution: number): undefined
  GetRestitution(): number
  ResetRestitutionToWorldDefault(): undefined
  HasRestitutionOverride(): boolean
  SetCollisionLayer(layer: number): undefined
  GetCollisionLayer(): number
  SetCollisionMask(mask: number): undefined
  GetCollisionMask(): number
  SetCollisionLayerAndMask(layer: number, mask: number): undefined
  SetCollisionGroup(group: number): undefined
  GetCollisionGroup(): number
  GetVolumeId(): number
  SetCollisionShapeAuto(): undefined
  SetCollisionBox(size: Vector3, localOffset?: Vector3, localRotation?: Quaternion): undefined
  SetCollisionSphere(diameter: number, localOffset?: Vector3): undefined
  SetCollisionCapsule(
    diameter: number,
    height: number,
    localOffset?: Vector3,
    localRotation?: Quaternion,
  ): undefined
  SetCollisionCylinder(
    diameter?: number,
    height?: number,
    localOffset?: Vector3,
    localRotation?: Quaternion,
  ): undefined
  SetCollisionCylinderAuto(localAxis: Vector3): undefined
  GetCollisionShapeType(): VoxelCollisionShapeType
  GetCollisionShapeSize(): Vector3
  GetCollisionShapeOffset(): Vector3
  GetCollisionShapeRotation(): Quaternion
  GetAssembly(): VoxelAssembly
  GetAssemblyRootVolume(): VoxelVolume
  IsAssemblyRoot(): boolean
  SetVoxelModel(model: VoxelModel): undefined
  GetVoxelModel(): VoxelModel
  GetVoxelModelName(): string
  HasVoxelModel(): boolean
  DetachFromVoxelModel(): undefined
}
export declare const VoxelVolume: {}
export declare const VOXEL_CLIENT_PRESENTATION_ONLY: number
export declare const VOXEL_CLIENT_SIMULATED: number
export declare const VOXEL_CLIENT_COLLISION_PROXY: number
export type WaterSurfaceStatus = number
export declare const WATER_SURFACE_NO_DOMAIN: WaterSurfaceStatus
export declare const WATER_SURFACE_UNSUPPORTED: WaterSurfaceStatus
export declare const WATER_SURFACE_INVALID: WaterSurfaceStatus
export declare const WATER_SURFACE_VALID: WaterSurfaceStatus
export interface WaterSurfaceSample {
  status: WaterSurfaceStatus
  queryPosition: Vector3
  time: number
  bodyID: number
  position: Vector3
  normal: Vector3
  immersionDepth: number
  velocity: Vector3
  hasVelocity: boolean
  density: number
  IsValid(): boolean
}
export declare const WaterSurfaceSample: { (): WaterSurfaceSample; 'new'(): WaterSurfaceSample }
export interface WaterSurface extends Omit<Component, 'SampleSurface'> {
  SampleSurface(worldPosition: Vector3, time: number): WaterSurfaceSample
}
export declare const WaterSurface: {}
export interface PlaneWaterSurface extends Omit<WaterSurface, 'SetHeight' | 'GetHeight'> {
  SetHeight(height: number): undefined
  GetHeight(): number
}
export declare const PlaneWaterSurface: {}
export interface GerstnerWaterSurface extends Omit<
  WaterSurface,
  | 'SetHeight'
  | 'SetWaveCount'
  | 'SetSeed'
  | 'SetRandomness'
  | 'SetMinWavelength'
  | 'SetMaxWavelength'
  | 'SetWavelengthFalloff'
  | 'SetMinAmplitude'
  | 'SetMaxAmplitude'
  | 'SetAmplitudeFalloff'
  | 'SetWindAngle'
  | 'SetDirectionAngularSpread'
  | 'SetSmallWaveSteepness'
  | 'SetLargeWaveSteepness'
  | 'SetSteepnessFalloff'
  | 'SetWaveAttenuationDepth'
  | 'GetHeight'
  | 'GetWaveCount'
  | 'GetSeed'
  | 'GetRandomness'
  | 'GetMinWavelength'
  | 'GetMaxWavelength'
  | 'GetWavelengthFalloff'
  | 'GetMinAmplitude'
  | 'GetMaxAmplitude'
  | 'GetAmplitudeFalloff'
  | 'GetWindAngle'
  | 'GetDirectionAngularSpread'
  | 'GetSmallWaveSteepness'
  | 'GetLargeWaveSteepness'
  | 'GetSteepnessFalloff'
  | 'GetWaveAttenuationDepth'
  | 'GetMaxWaveHeight'
> {
  SetHeight(height: number): undefined
  SetWaveCount(count: number): undefined
  SetSeed(seed: number): undefined
  SetRandomness(randomness: number): undefined
  SetMinWavelength(wavelength: number): undefined
  SetMaxWavelength(wavelength: number): undefined
  SetWavelengthFalloff(falloff: number): undefined
  SetMinAmplitude(amplitude: number): undefined
  SetMaxAmplitude(amplitude: number): undefined
  SetAmplitudeFalloff(falloff: number): undefined
  SetWindAngle(degrees: number): undefined
  SetDirectionAngularSpread(degrees: number): undefined
  SetSmallWaveSteepness(steepness: number): undefined
  SetLargeWaveSteepness(steepness: number): undefined
  SetSteepnessFalloff(falloff: number): undefined
  SetWaveAttenuationDepth(depth: number): undefined
  GetHeight(): number
  GetWaveCount(): number
  GetSeed(): number
  GetRandomness(): number
  GetMinWavelength(): number
  GetMaxWavelength(): number
  GetWavelengthFalloff(): number
  GetMinAmplitude(): number
  GetMaxAmplitude(): number
  GetAmplitudeFalloff(): number
  GetWindAngle(): number
  GetDirectionAngularSpread(): number
  GetSmallWaveSteepness(): number
  GetLargeWaveSteepness(): number
  GetSteepnessFalloff(): number
  GetWaveAttenuationDepth(): number
  GetMaxWaveHeight(): number
}
export declare const GerstnerWaterSurface: {}
export interface FFTWaterSurface extends Omit<
  WaterSurface,
  | 'SetHeight'
  | 'SetPatchLength'
  | 'SetWindSpeed'
  | 'SetWindAngle'
  | 'SetFetch'
  | 'SetSwell'
  | 'SetEnergyScale'
  | 'SetChoppiness'
  | 'SetSeed'
  | 'SetRepeatPeriod'
  | 'SetWaveAttenuationDepth'
  | 'GetHeight'
  | 'GetPatchLength'
  | 'GetWindSpeed'
  | 'GetWindAngle'
  | 'GetFetch'
  | 'GetSwell'
  | 'GetEnergyScale'
  | 'GetChoppiness'
  | 'GetSeed'
  | 'GetRepeatPeriod'
  | 'GetWaveAttenuationDepth'
  | 'GetBandLength'
  | 'GetDisplacementBound'
  | 'GetDisplacement'
> {
  SetHeight(height: number): undefined
  SetPatchLength(length: number): undefined
  SetWindSpeed(speed: number): undefined
  SetWindAngle(degrees: number): undefined
  SetFetch(kilometers: number): undefined
  SetSwell(ratio: number): undefined
  SetEnergyScale(scale: number): undefined
  SetChoppiness(choppiness: number): undefined
  SetSeed(seed: number): undefined
  SetRepeatPeriod(seconds: number): undefined
  SetWaveAttenuationDepth(depth: number): undefined
  GetHeight(): number
  GetPatchLength(): number
  GetWindSpeed(): number
  GetWindAngle(): number
  GetFetch(): number
  GetSwell(): number
  GetEnergyScale(): number
  GetChoppiness(): number
  GetSeed(): number
  GetRepeatPeriod(): number
  GetWaveAttenuationDepth(): number
  GetBandLength(band: number): number
  GetDisplacementBound(): number
  GetDisplacement(worldXZ: Vector2, time: number): Vector3
}
export declare const FFTWaterSurface: {}
export interface WaterBody extends Omit<
  Component,
  | 'SetBounds'
  | 'GetBounds'
  | 'SetMaterialSlot'
  | 'GetMaterialSlot'
  | 'SetPriority'
  | 'GetPriority'
  | 'SetDensity'
  | 'GetDensity'
  | 'SetUnderwaterMaterial'
  | 'GetUnderwaterMaterial'
  | 'SetMediumEnabled'
  | 'IsMediumEnabled'
  | 'SetMediumAbsorption'
  | 'GetMediumAbsorption'
  | 'SetMediumScattering'
  | 'GetMediumScattering'
  | 'SetMediumPhaseG'
  | 'GetMediumPhaseG'
  | 'SetCausticsMaterial'
  | 'GetCausticsMaterial'
  | 'SetCausticsExtent'
  | 'GetCausticsExtent'
  | 'Contains'
  | 'SampleSurface'
  | 'SetGroundViewMask'
  | 'GetGroundViewMask'
  | 'SetGroundResolution'
  | 'GetGroundResolution'
  | 'CaptureGround'
  | 'SetGroundHeights'
  | 'ClearGround'
  | 'HasGround'
  | 'GetGroundHeight'
> {
  SetBounds(minimum: Vector3, maximum: Vector3): undefined
  GetBounds(): BoundingBox
  SetMaterialSlot(slot: number): undefined
  GetMaterialSlot(): number
  SetPriority(priority: number): undefined
  GetPriority(): number
  SetDensity(density: number): undefined
  GetDensity(): number
  SetUnderwaterMaterial(material: Material): undefined
  GetUnderwaterMaterial(): Material
  SetMediumEnabled(enable: boolean): undefined
  IsMediumEnabled(): boolean
  SetMediumAbsorption(absorption: Vector3): undefined
  GetMediumAbsorption(): Vector3
  SetMediumScattering(scattering: Vector3): undefined
  GetMediumScattering(): Vector3
  SetMediumPhaseG(g: number): undefined
  GetMediumPhaseG(): number
  SetCausticsMaterial(material: Material): undefined
  GetCausticsMaterial(): Material
  SetCausticsExtent(extent: number): undefined
  GetCausticsExtent(): number
  Contains(worldPosition: Vector3): boolean
  SampleSurface(worldPosition: Vector3, time: number): WaterSurfaceSample
  SetGroundViewMask(mask: number): undefined
  GetGroundViewMask(): number
  SetGroundResolution(resolution: number): undefined
  GetGroundResolution(): number
  CaptureGround(): undefined
  SetGroundHeights(
    worldXZ: Rect,
    width: number,
    height: number,
    heights: ReadonlyArray<number>,
  ): undefined
  ClearGround(): undefined
  HasGround(): boolean
  GetGroundHeight(worldPosition: Vector3, height: number): boolean
}
export declare const WaterBody: {}
export interface WaterWorld extends Omit<
  Component,
  'GetTime' | 'SampleSurface' | 'SampleSurfaces'
> {
  GetTime(): number
  SampleSurface(worldPosition: Vector3, time: number): WaterSurfaceSample
  SampleSurfaces(positions: ReadonlyArray<Vector3>, time: number): ReadonlyArray<WaterSurfaceSample>
}
export declare const WaterWorld: {}
export type WaterQueryStatus = number
export declare const WATER_NO_DOMAIN: WaterQueryStatus
export declare const WATER_QUERY_UNKNOWN: WaterQueryStatus
export declare const WATER_ABOVE: WaterQueryStatus
export declare const WATER_UNDERWATER: WaterQueryStatus
export interface WaterViewState extends Omit<
  Object,
  | 'IsSupported'
  | 'GetStatus'
  | 'IsValid'
  | 'IsUnderwater'
  | 'IsWaterlineActive'
  | 'GetBody'
  | 'GetImmersionDepth'
  | 'GetQueryPosition'
  | 'GetQueryTime'
  | 'GetLatencyFrames'
  | 'GetLatencyMSec'
  | 'GetLastError'
> {
  IsSupported(): boolean
  GetStatus(): WaterQueryStatus
  IsValid(): boolean
  IsUnderwater(): boolean
  IsWaterlineActive(): boolean
  GetBody(): WaterBody
  GetImmersionDepth(): number
  GetQueryPosition(): Vector3
  GetQueryTime(): number
  GetLatencyFrames(): number
  GetLatencyMSec(): number
  GetLastError(): string
}
export declare const WaterViewState: {}
export type WindowDragMode = number
export declare const DRAG_NONE: WindowDragMode
export declare const DRAG_MOVE: WindowDragMode
export declare const DRAG_RESIZE_TOPLEFT: WindowDragMode
export declare const DRAG_RESIZE_TOP: WindowDragMode
export declare const DRAG_RESIZE_TOPRIGHT: WindowDragMode
export declare const DRAG_RESIZE_RIGHT: WindowDragMode
export declare const DRAG_RESIZE_BOTTOMRIGHT: WindowDragMode
export declare const DRAG_RESIZE_BOTTOM: WindowDragMode
export declare const DRAG_RESIZE_BOTTOMLEFT: WindowDragMode
export declare const DRAG_RESIZE_LEFT: WindowDragMode
export interface Window extends Omit<
  BorderImage,
  | 'movable'
  | 'resizable'
  | 'fixedWidthResizing'
  | 'fixedHeightResizing'
  | 'resizeBorder'
  | 'modal'
  | 'modalShadeColor'
  | 'modalFrameColor'
  | 'modalFrameSize'
  | 'modalAutoDismiss'
  | 'SetMovable'
  | 'SetResizable'
  | 'SetFixedWidthResizing'
  | 'SetFixedHeightResizing'
  | 'SetResizeBorder'
  | 'SetModal'
  | 'SetModalShadeColor'
  | 'SetModalFrameColor'
  | 'SetModalFrameSize'
  | 'SetModalAutoDismiss'
  | 'IsMovable'
  | 'IsResizable'
  | 'GetFixedWidthResizing'
  | 'GetFixedHeightResizing'
  | 'GetResizeBorder'
  | 'IsModal'
  | 'GetModalShadeColor'
  | 'GetModalFrameColor'
  | 'GetModalFrameSize'
  | 'GetModalAutoDismiss'
> {
  movable: boolean
  resizable: boolean
  fixedWidthResizing: boolean
  fixedHeightResizing: boolean
  resizeBorder: IntRect
  modal: boolean
  modalShadeColor: Color
  modalFrameColor: Color
  modalFrameSize: IntVector2
  modalAutoDismiss: boolean
  SetMovable(enable: boolean): undefined
  SetResizable(enable: boolean): undefined
  SetFixedWidthResizing(enable: boolean): undefined
  SetFixedHeightResizing(enable: boolean): undefined
  SetResizeBorder(rect: IntRect): undefined
  SetModal(modal: boolean): undefined
  SetModalShadeColor(color: Color): undefined
  SetModalFrameColor(color: Color): undefined
  SetModalFrameSize(size: IntVector2): undefined
  SetModalAutoDismiss(enable: boolean): undefined
  IsMovable(): boolean
  IsResizable(): boolean
  GetFixedWidthResizing(): boolean
  GetFixedHeightResizing(): boolean
  GetResizeBorder(): IntRect
  IsModal(): boolean
  GetModalShadeColor(): Color
  GetModalFrameColor(): Color
  GetModalFrameSize(): IntVector2
  GetModalAutoDismiss(): boolean
}
export declare const Window: { (): Window; 'new'(): Window }
export interface WorldPartitionComponent extends Omit<
  Component,
  | 'numGridLevels'
  | 'debugDrawEnabled'
  | 'maxLoadingCells'
  | 'activationBudgetUsec'
  | 'initialLoadComplete'
  | 'loadingProgress'
  | 'totalCellsInRange'
  | 'activatedCellsInRange'
  | 'AddGridLevel'
  | 'LoadWorldData'
  | 'GetNumGridLevels'
  | 'SetDebugDrawEnabled'
  | 'GetDebugDrawEnabled'
  | 'SetMaxLoadingCells'
  | 'GetMaxLoadingCells'
  | 'SetActivationBudgetUsec'
  | 'GetActivationBudgetUsec'
  | 'IsInitialLoadComplete'
  | 'GetLoadingProgress'
  | 'GetTotalCellsInRange'
  | 'GetActivatedCellsInRange'
> {
  numGridLevels: number
  debugDrawEnabled: boolean
  maxLoadingCells: number
  activationBudgetUsec: number
  initialLoadComplete: boolean
  loadingProgress: number
  totalCellsInRange: number
  activatedCellsInRange: number
  AddGridLevel(
    level: number,
    cellSize: number,
    loadingRange: number,
    unloadMargin?: number,
  ): undefined
  LoadWorldData(worldPartitionJsonPath: string): boolean
  GetNumGridLevels(): number
  SetDebugDrawEnabled(enabled: boolean): undefined
  GetDebugDrawEnabled(): boolean
  SetMaxLoadingCells(maxCells: number): undefined
  GetMaxLoadingCells(): number
  SetActivationBudgetUsec(usec: number): undefined
  GetActivationBudgetUsec(): number
  IsInitialLoadComplete(): boolean
  GetLoadingProgress(): number
  GetTotalCellsInRange(): number
  GetActivatedCellsInRange(): number
}
export declare const WorldPartitionComponent: {}
export interface WorldPartitionCell extends Omit<
  Component,
  | 'pendingCount'
  | 'ready'
  | 'IncrementPending'
  | 'DecrementPending'
  | 'GetPendingCount'
  | 'IsReady'
  | 'FindInParents'
> {
  pendingCount: number
  ready: boolean
  IncrementPending(): undefined
  DecrementPending(): undefined
  GetPendingCount(): number
  IsReady(): boolean
  FindInParents(node: Node): WorldPartitionCell
}
export declare const WorldPartitionCell: {}
export interface XMLElement {
  EMPTY: XMLElement
  null: boolean
  name: string
  parent: XMLElement
  value: string
  numAttributes: number
  file: XMLFile
  AppendChild(element: XMLElement, asCopy: boolean): boolean
  CreateChild(name: string): XMLElement
  GetOrCreateChild(name: string): XMLElement
  RemoveChild(element: XMLElement): boolean
  RemoveChild(name: string): boolean
  RemoveChildren(name?: string): boolean
  RemoveAttribute(name?: string): boolean
  Remove(): boolean
  SetValue(value: string): boolean
  SetAttribute(name: string, value: string): boolean
  SetAttribute(value: string): boolean
  SetBool(name: string, value: boolean): boolean
  SetBoundingBox(value: BoundingBox): boolean
  SetColor(name: string, value: Color): boolean
  SetFloat(name: string, value: number): boolean
  SetDouble(name: string, value: number): boolean
  SetUInt(name: string, value: number): boolean
  SetInt(name: string, value: number): boolean
  SetUInt64(name: string, value: number): boolean
  SetInt64(name: string, value: number): boolean
  SetIntRect(name: string, value: IntRect): boolean
  SetIntVector2(name: string, value: IntVector2): boolean
  SetIntVector3(name: string, value: IntVector3): boolean
  SetRect(name: string, value: Rect): boolean
  SetQuaternion(name: string, value: Quaternion): boolean
  SetString(name: string, value: string): boolean
  SetVariant(value: VariantInput): boolean
  SetVariantValue(value: VariantInput): boolean
  SetResourceRef(value: ResourceRef): boolean
  SetResourceRefList(value: ResourceRefList): boolean
  SetVector2(name: string, value: Vector2): boolean
  SetVector3(name: string, value: Vector3): boolean
  SetVector4(name: string, value: Vector4): boolean
  SetVectorVariant(name: string, value: VariantInput): boolean
  SetMatrix3(name: string, value: Matrix3): boolean
  SetMatrix3x4(name: string, value: Matrix3x4): boolean
  SetMatrix4(name: string, value: Matrix4): boolean
  IsNull(): boolean
  NotNull(): boolean
  GetName(): string
  HasChild(name: string): boolean
  GetChild(name?: string): XMLElement
  GetNext(name?: string): XMLElement
  GetParent(): XMLElement
  GetNumAttributes(): number
  HasAttribute(name: string): boolean
  GetValue(): string
  GetAttribute(name?: string): string
  GetAttributeLower(name: string): string
  GetAttributeUpper(name: string): string
  GetAttributeNames(): ReadonlyArray<string>
  GetBool(name: string): boolean
  GetBoundingBox(): BoundingBox
  GetColor(name: string): Color
  GetFloat(name: string): number
  GetDouble(name: string): number
  GetUInt(name: string): number
  GetInt(name: string): number
  GetUInt64(name: string): number
  GetInt64(name: string): number
  GetIntRect(name: string): IntRect
  GetIntVector2(name: string): IntVector2
  GetIntVector3(name: string): IntVector3
  GetRect(name: string): Rect
  GetQuaternion(name: string): Quaternion
  GetVariant(): Variant
  GetVariantValue(type: VariantType): Variant
  GetResourceRef(): ResourceRef
  GetResourceRefList(): ResourceRefList
  GetVariantMap(): VariantMap
  GetVector2(name: string): Vector2
  GetVector3(name: string): Vector3
  GetVector4(name: string): Vector4
  GetVector(name: string): Vector4
  GetMatrix3(name: string): Matrix3
  GetMatrix3x4(name: string): Matrix3x4
  GetMatrix4(name: string): Matrix4
  GetFile(): XMLFile
}
export declare const XMLElement: {}
export interface XMLFile extends Omit<
  Resource,
  | 'FromString'
  | 'CreateRoot'
  | 'GetOrCreateRoot'
  | 'GetRoot'
  | 'ToString'
  | 'Patch'
  | 'Patch'
  | 'Save'
> {
  FromString(source: string): boolean
  CreateRoot(name?: string): XMLElement
  GetOrCreateRoot(name?: string): XMLElement
  GetRoot(name?: string): XMLElement
  ToString(indentation?: string): string
  Patch(patchFile: XMLFile): undefined
  Patch(patchElement: XMLElement): undefined
  Save(fileName: string, indentation?: string): boolean
}
export declare const XMLFile: { (): XMLFile; 'new'(): XMLFile }
export type YGAlign = number
export declare const YGAlignAuto: YGAlign
export declare const YGAlignFlexStart: YGAlign
export declare const YGAlignCenter: YGAlign
export declare const YGAlignFlexEnd: YGAlign
export declare const YGAlignStretch: YGAlign
export declare const YGAlignBaseline: YGAlign
export declare const YGAlignSpaceBetween: YGAlign
export declare const YGAlignSpaceAround: YGAlign
export declare const YGAlignSpaceEvenly: YGAlign
export type YGBoxSizing = number
export declare const YGBoxSizingBorderBox: YGBoxSizing
export declare const YGBoxSizingContentBox: YGBoxSizing
export type YGDimension = number
export declare const YGDimensionWidth: YGDimension
export declare const YGDimensionHeight: YGDimension
export type YGDirection = number
export declare const YGDirectionInherit: YGDirection
export declare const YGDirectionLTR: YGDirection
export declare const YGDirectionRTL: YGDirection
export type YGDisplay = number
export declare const YGDisplayFlex: YGDisplay
export declare const YGDisplayNone: YGDisplay
export declare const YGDisplayContents: YGDisplay
export type YGEdge = number
export declare const YGEdgeLeft: YGEdge
export declare const YGEdgeTop: YGEdge
export declare const YGEdgeRight: YGEdge
export declare const YGEdgeBottom: YGEdge
export declare const YGEdgeStart: YGEdge
export declare const YGEdgeEnd: YGEdge
export declare const YGEdgeHorizontal: YGEdge
export declare const YGEdgeVertical: YGEdge
export declare const YGEdgeAll: YGEdge
export type YGFlexDirection = number
export declare const YGFlexDirectionColumn: YGFlexDirection
export declare const YGFlexDirectionColumnReverse: YGFlexDirection
export declare const YGFlexDirectionRow: YGFlexDirection
export declare const YGFlexDirectionRowReverse: YGFlexDirection
export type YGGutter = number
export declare const YGGutterColumn: YGGutter
export declare const YGGutterRow: YGGutter
export declare const YGGutterAll: YGGutter
export type YGJustify = number
export declare const YGJustifyFlexStart: YGJustify
export declare const YGJustifyCenter: YGJustify
export declare const YGJustifyFlexEnd: YGJustify
export declare const YGJustifySpaceBetween: YGJustify
export declare const YGJustifySpaceAround: YGJustify
export declare const YGJustifySpaceEvenly: YGJustify
export type YGMeasureMode = number
export declare const YGMeasureModeUndefined: YGMeasureMode
export declare const YGMeasureModeExactly: YGMeasureMode
export declare const YGMeasureModeAtMost: YGMeasureMode
export type YGNodeType = number
export declare const YGNodeTypeDefault: YGNodeType
export declare const YGNodeTypeText: YGNodeType
export type YGOverflow = number
export declare const YGOverflowVisible: YGOverflow
export declare const YGOverflowHidden: YGOverflow
export declare const YGOverflowScroll: YGOverflow
export type YGPositionType = number
export declare const YGPositionTypeStatic: YGPositionType
export declare const YGPositionTypeRelative: YGPositionType
export declare const YGPositionTypeAbsolute: YGPositionType
export type YGUnit = number
export declare const YGUnitUndefined: YGUnit
export declare const YGUnitPoint: YGUnit
export declare const YGUnitPercent: YGUnit
export declare const YGUnitAuto: YGUnit
export declare const YGUnitMaxContent: YGUnit
export declare const YGUnitFitContent: YGUnit
export declare const YGUnitStretch: YGUnit
export type YGWrap = number
export declare const YGWrapNoWrap: YGWrap
export declare const YGWrapWrap: YGWrap
export declare const YGWrapWrapReverse: YGWrap
export declare function YGConfigGetDefault(): YGConfigRef
export declare function YGConfigSetPointScaleFactor(
  config: YGConfigRef,
  pixelsInPoint: number,
): undefined
export declare function YGConfigGetPointScaleFactor(config: YGConfigRef): number
export declare function YGNodeNew(): YGNodeRef
export declare function YGNodeFreeRecursive(node: YGNodeRef): undefined
export declare function YGNodeFree(node: YGNodeRef): undefined
export declare function YGNodeReset(node: YGNodeRef): undefined
export declare function YGNodeInsertChild(
  node: YGNodeRef,
  child: YGNodeRef,
  index: number,
): undefined
export declare function YGNodeRemoveChild(node: YGNodeRef, child: YGNodeRef): undefined
export declare function YGNodeRemoveAllChildren(node: YGNodeRef): undefined
export declare function YGNodeGetChild(node: YGNodeRef, index: number): YGNodeRef
export declare function YGNodeGetChildCount(node: YGNodeRef): number
export declare function YGNodeGetParent(node: YGNodeRef): YGNodeRef
export declare function YGNodeCalculateLayout(
  node: YGNodeRef,
  availableWidth: number,
  availableHeight: number,
  direction?: number,
): undefined
export declare function YGNodeMarkDirty(node: YGNodeRef): undefined
export declare function YGNodeIsDirty(node: YGNodeRef): boolean
export declare function YGNodeLayoutGetLeft(node: YGNodeRef): number
export declare function YGNodeLayoutGetTop(node: YGNodeRef): number
export declare function YGNodeLayoutGetRight(node: YGNodeRef): number
export declare function YGNodeLayoutGetBottom(node: YGNodeRef): number
export declare function YGNodeLayoutGetWidth(node: YGNodeRef): number
export declare function YGNodeLayoutGetHeight(node: YGNodeRef): number
export declare function YGNodeLayoutGetMargin(node: YGNodeRef, edge: number): number
export declare function YGNodeLayoutGetPadding(node: YGNodeRef, edge: number): number
export declare function YGNodeLayoutGetBorder(node: YGNodeRef, edge: number): number
export declare function YGNodeStyleSetDirection(node: YGNodeRef, direction: number): undefined
export declare function YGNodeStyleSetFlexDirection(
  node: YGNodeRef,
  flexDirection: number,
): undefined
export declare function YGNodeStyleSetJustifyContent(
  node: YGNodeRef,
  justifyContent: number,
): undefined
export declare function YGNodeStyleSetAlignContent(node: YGNodeRef, alignContent: number): undefined
export declare function YGNodeStyleSetAlignItems(node: YGNodeRef, alignItems: number): undefined
export declare function YGNodeStyleSetAlignSelf(node: YGNodeRef, alignSelf: number): undefined
export declare function YGNodeStyleSetPositionType(node: YGNodeRef, positionType: number): undefined
export declare function YGNodeStyleSetFlexWrap(node: YGNodeRef, flexWrap: number): undefined
export declare function YGNodeStyleSetOverflow(node: YGNodeRef, overflow: number): undefined
export declare function YGNodeStyleSetDisplay(node: YGNodeRef, display: number): undefined
export declare function YGNodeStyleSetFlex(node: YGNodeRef, flex: number): undefined
export declare function YGNodeStyleSetFlexGrow(node: YGNodeRef, flexGrow: number): undefined
export declare function YGNodeStyleSetFlexShrink(node: YGNodeRef, flexShrink: number): undefined
export declare function YGNodeStyleSetFlexBasis(node: YGNodeRef, flexBasis: number): undefined
export declare function YGNodeStyleSetFlexBasisPercent(
  node: YGNodeRef,
  flexBasis: number,
): undefined
export declare function YGNodeStyleSetFlexBasisAuto(node: YGNodeRef): undefined
export declare function YGNodeStyleSetFlexBasisMaxContent(node: YGNodeRef): undefined
export declare function YGNodeStyleSetFlexBasisFitContent(node: YGNodeRef): undefined
export declare function YGNodeStyleSetFlexBasisStretch(node: YGNodeRef): undefined
export declare function YGNodeStyleSetPosition(
  node: YGNodeRef,
  edge: number,
  position: number,
): undefined
export declare function YGNodeStyleSetPositionPercent(
  node: YGNodeRef,
  edge: number,
  position: number,
): undefined
export declare function YGNodeStyleSetMargin(
  node: YGNodeRef,
  edge: number,
  margin: number,
): undefined
export declare function YGNodeStyleSetMarginPercent(
  node: YGNodeRef,
  edge: number,
  margin: number,
): undefined
export declare function YGNodeStyleSetMarginAuto(node: YGNodeRef, edge: number): undefined
export declare function YGNodeStyleSetPadding(
  node: YGNodeRef,
  edge: number,
  padding: number,
): undefined
export declare function YGNodeStyleSetPaddingPercent(
  node: YGNodeRef,
  edge: number,
  padding: number,
): undefined
export declare function YGNodeStyleSetBorder(
  node: YGNodeRef,
  edge: number,
  border: number,
): undefined
export declare function YGNodeStyleSetWidth(node: YGNodeRef, width: number): undefined
export declare function YGNodeStyleSetWidthPercent(node: YGNodeRef, width: number): undefined
export declare function YGNodeStyleSetWidthAuto(node: YGNodeRef): undefined
export declare function YGNodeStyleSetHeight(node: YGNodeRef, height: number): undefined
export declare function YGNodeStyleSetHeightPercent(node: YGNodeRef, height: number): undefined
export declare function YGNodeStyleSetHeightAuto(node: YGNodeRef): undefined
export declare function YGNodeStyleSetMinWidth(node: YGNodeRef, minWidth: number): undefined
export declare function YGNodeStyleSetMinWidthPercent(node: YGNodeRef, minWidth: number): undefined
export declare function YGNodeStyleSetMinWidthMaxContent(node: YGNodeRef): undefined
export declare function YGNodeStyleSetMinWidthFitContent(node: YGNodeRef): undefined
export declare function YGNodeStyleSetMinWidthStretch(node: YGNodeRef): undefined
export declare function YGNodeStyleSetMinHeight(node: YGNodeRef, minHeight: number): undefined
export declare function YGNodeStyleSetMinHeightPercent(
  node: YGNodeRef,
  minHeight: number,
): undefined
export declare function YGNodeStyleSetMinHeightMaxContent(node: YGNodeRef): undefined
export declare function YGNodeStyleSetMinHeightFitContent(node: YGNodeRef): undefined
export declare function YGNodeStyleSetMinHeightStretch(node: YGNodeRef): undefined
export declare function YGNodeStyleSetMaxWidth(node: YGNodeRef, maxWidth: number): undefined
export declare function YGNodeStyleSetMaxWidthPercent(node: YGNodeRef, maxWidth: number): undefined
export declare function YGNodeStyleSetMaxWidthMaxContent(node: YGNodeRef): undefined
export declare function YGNodeStyleSetMaxWidthFitContent(node: YGNodeRef): undefined
export declare function YGNodeStyleSetMaxWidthStretch(node: YGNodeRef): undefined
export declare function YGNodeStyleSetMaxHeight(node: YGNodeRef, maxHeight: number): undefined
export declare function YGNodeStyleSetMaxHeightPercent(
  node: YGNodeRef,
  maxHeight: number,
): undefined
export declare function YGNodeStyleSetMaxHeightMaxContent(node: YGNodeRef): undefined
export declare function YGNodeStyleSetMaxHeightFitContent(node: YGNodeRef): undefined
export declare function YGNodeStyleSetMaxHeightStretch(node: YGNodeRef): undefined
export declare function YGNodeStyleSetAspectRatio(node: YGNodeRef, aspectRatio: number): undefined
export declare function YGNodeStyleSetGap(
  node: YGNodeRef,
  gutter: number,
  gapLength: number,
): undefined
export declare function YGNodeStyleSetGapPercent(
  node: YGNodeRef,
  gutter: number,
  gapLength: number,
): undefined
export declare function YGNodeStyleGetFlexDirection(node: YGNodeRef): number
export declare function YGNodeStyleGetJustifyContent(node: YGNodeRef): number
export declare function YGNodeStyleGetAlignItems(node: YGNodeRef): number
export declare function YGNodeStyleGetAlignSelf(node: YGNodeRef): number
export declare function YGNodeStyleGetPositionType(node: YGNodeRef): number
export declare function YGNodeStyleGetFlexWrap(node: YGNodeRef): number
export declare function YGNodeStyleGetFlexGrow(node: YGNodeRef): number
export declare function YGNodeStyleGetFlexShrink(node: YGNodeRef): number
export declare function YGNodeStyleGetFlexBasis(node: YGNodeRef): { value: number; unit: number }
export declare function YGNodeStyleGetWidth(node: YGNodeRef): { value: number; unit: number }
export declare function YGNodeStyleGetHeight(node: YGNodeRef): { value: number; unit: number }
export declare function YGNodeStyleGetMinWidth(node: YGNodeRef): { value: number; unit: number }
export declare function YGNodeStyleGetMinHeight(node: YGNodeRef): { value: number; unit: number }
export declare function YGNodeStyleGetMaxWidth(node: YGNodeRef): { value: number; unit: number }
export declare function YGNodeStyleGetMaxHeight(node: YGNodeRef): { value: number; unit: number }
export declare function YGNodeStyleGetPosition(
  node: YGNodeRef,
  edge: number,
): { value: number; unit: number }
export declare function YGNodeStyleGetMargin(
  node: YGNodeRef,
  edge: number,
): { value: number; unit: number }
export declare function YGNodeStyleGetPadding(
  node: YGNodeRef,
  edge: number,
): { value: number; unit: number }
export declare function YGNodeStyleGetGap(
  node: YGNodeRef,
  gutter: number,
): { value: number; unit: number }
export declare function YGNodeGetLiveCount(): number
export declare function YGGetUndefined(): number
export declare function YGNodeSetBaselineValue(node: YGNodeRef, baseline: number): undefined
export declare function YGNodeClearBaselineValue(node: YGNodeRef): undefined
export interface YGNodeRef {}
export declare const YGNodeRef: {}
export interface YGConfigRef {}
export declare const YGConfigRef: {}
export type AmbientSource = number
export declare const AMBIENT_PREBAKED: AmbientSource
export declare const AMBIENT_SKYBOX: AmbientSource
export declare const AMBIENT_COLOR: AmbientSource
export type BloomMode = number
export declare const BLOOM_MODE_LEGACY: BloomMode
export declare const BLOOM_MODE_PLUS: BloomMode
export declare const BLOOM_MODE_UE: BloomMode
export type TonemapMode = number
export declare const TONEMAP_MODE_NONE: TonemapMode
export declare const TONEMAP_MODE_ACES: TonemapMode
export declare const TONEMAP_MODE_LUT: TonemapMode
export declare const TONEMAP_MODE_AGX: TonemapMode
export declare const TONEMAP_MODE_NEUTRAL: TonemapMode
export declare const TONEMAP_MODE_FILMIC: TonemapMode
export type TonemapAgXLook = number
export declare const TONEMAP_AGX_LOOK_NONE: TonemapAgXLook
export declare const TONEMAP_AGX_LOOK_PUNCHY: TonemapAgXLook
export declare const TONEMAP_AGX_LOOK_GREYSCALE: TonemapAgXLook
export declare const TONEMAP_AGX_LOOK_VERY_HIGH_CONTRAST: TonemapAgXLook
export declare const TONEMAP_AGX_LOOK_HIGH_CONTRAST: TonemapAgXLook
export declare const TONEMAP_AGX_LOOK_MEDIUM_HIGH_CONTRAST: TonemapAgXLook
export declare const TONEMAP_AGX_LOOK_BASE_CONTRAST: TonemapAgXLook
export declare const TONEMAP_AGX_LOOK_MEDIUM_LOW_CONTRAST: TonemapAgXLook
export declare const TONEMAP_AGX_LOOK_LOW_CONTRAST: TonemapAgXLook
export declare const TONEMAP_AGX_LOOK_VERY_LOW_CONTRAST: TonemapAgXLook
export type TemperatureType = number
export declare const TEMPERATURE_WHITE_BALANCE: TemperatureType
export declare const TEMPERATURE_COLOR_TEMPERATURE: TemperatureType
export interface ToonShadingParams {
  shadowHSV: Vector3
  skinShadowTint: Color
  mainLightMaxContribution: Color
  mainLightMultiplier: Color
  rimTint: Color
  rimIntensity: number
  depthEffectsSimpleOffset: number
  rimDepthThreshold: number
  rimDepthFadeRange: number
  faceDepthEffectsSimpleOffsetMultiplier: number
  depthShadowInfluence: number
  depthShadowThreshold: number
  depthShadowFadeRange: number
}
export declare const ToonShadingParams: { (): ToonShadingParams; 'new'(): ToonShadingParams }
export interface Zone extends Omit<
  Drawable,
  | 'boundingBox'
  | 'inverseWorldTransform'
  | 'ambientColor'
  | 'ambientStartColor'
  | 'ambientEndColor'
  | 'fogColor'
  | 'fogDensity'
  | 'fogStart'
  | 'fogEnd'
  | 'fogHeight'
  | 'fogHeightScale'
  | 'priority'
  | 'heightFog'
  | 'skyFogIntensity'
  | 'override'
  | 'ambientGradient'
  | 'zoneTexture'
  | 'ambientSource'
  | 'sourceTexture'
  | 'ambientIntensity'
  | 'autoExposureEnabled'
  | 'autoExposurePlusEnabled'
  | 'autoExposureMinBrightness'
  | 'autoExposureMaxBrightness'
  | 'autoExposureBias'
  | 'autoExposureSpeedUp'
  | 'autoExposureSpeedDown'
  | 'autoExposureForceTarget'
  | 'ssrEnabled'
  | 'ssrUsePrevFrameColor'
  | 'ssrQuality'
  | 'ssrDenoiserEnabled'
  | 'ssgiEnabled'
  | 'ssgiQuality'
  | 'ssgiIntensity'
  | 'ssaoRadius'
  | 'ssaoIntensity'
  | 'motionBlurEnabled'
  | 'motionBlurAmount'
  | 'motionBlurMaxDistortion'
  | 'tonemapLUTEnabled'
  | 'tonemapMode'
  | 'tonemapLUT'
  | 'tonemapExposure'
  | 'tonemapFilmSlope'
  | 'tonemapFilmToe'
  | 'tonemapFilmShoulder'
  | 'tonemapFilmBlackClip'
  | 'tonemapFilmWhiteClip'
  | 'tonemapAgXLook'
  | 'temperatureType'
  | 'whiteTemp'
  | 'whiteTint'
  | 'colorSaturation'
  | 'colorSaturationShadows'
  | 'colorSaturationMidtones'
  | 'colorSaturationHighlights'
  | 'colorContrast'
  | 'colorContrastShadows'
  | 'colorContrastMidtones'
  | 'colorContrastHighlights'
  | 'colorGamma'
  | 'colorGammaShadows'
  | 'colorGammaMidtones'
  | 'colorGammaHighlights'
  | 'colorGain'
  | 'colorGainShadows'
  | 'colorGainMidtones'
  | 'colorGainHighlights'
  | 'colorOffset'
  | 'colorOffsetShadows'
  | 'colorOffsetMidtones'
  | 'colorOffsetHighlights'
  | 'colorCorrectionShadowsMax'
  | 'colorCorrectionHighlightsMin'
  | 'colorCorrectionHighlightsMax'
  | 'blueCorrection'
  | 'expandGamut'
  | 'toneCurveAmount'
  | 'toonShadingParams'
  | 'bloomPlusEnabled'
  | 'bloomThreshold'
  | 'bloomWeight'
  | 'bloomPlusIntensity'
  | 'bloomMode'
  | 'bloomUEIntensity'
  | 'bloomUEThreshold'
  | 'bloomUESizeScale'
  | 'volumetricFogEnabled'
  | 'volumetricFogOverrideLightColors'
  | 'volumetricFogDirectionalInscatteringColor'
  | 'skyLightVolumetricScatteringIntensity'
  | 'depthFogDensity'
  | 'depthFogStart'
  | 'depthFogEnd'
  | 'depthFogEnable'
  | 'heightFogDensity'
  | 'heightFogEnable'
  | 'heightFogFalloff'
  | 'heightFogHeight'
  | 'volumetricFogDensity'
  | 'volumetricFogHeight'
  | 'volumetricFogHeightFalloff'
  | 'volumetricFogScatteringColor'
  | 'volumetricFogAbsorptionColor'
  | 'volumetricFogAbsorptionIntensity'
  | 'volumetricFogPhaseG'
  | 'volumetricFogViewDistance'
  | 'volumetricFogStartDistance'
  | 'volumetricFogMaxOpacity'
  | 'volumetricFogShaftContrast'
  | 'volumetricFogShaftEdgeThreshold'
  | 'volumetricFogShaftEdgeSoftness'
  | 'volumetricFogShaftOcclusionThreshold'
  | 'volumetricFogShaftGroundFadeHeight'
  | 'volumetricFogShaftGroundFadeRange'
  | 'volumetricFogShaftDistanceFadeLength'
  | 'volumetricFogShaftSurfaceFadeRange'
  | 'envSpecTexture'
  | 'envTextureDiffIntensity'
  | 'envTextureSpecIntensity'
  | 'envCubeAngle'
  | 'envCubeFollowAngle'
  | 'fxaaEnabled'
  | 'vignetteEnabled'
  | 'vignetteIntensity'
  | 'vignetteTexture'
  | 'AddGBufferPostProcess'
  | 'RemoveGBufferPostProcess'
  | 'SetGBufferPostProcessEnabled'
  | 'MoveGBufferPostProcess'
  | 'ClearGBufferPostProcesses'
  | 'SetBoundingBox'
  | 'SetAmbientColor'
  | 'SetFogColor'
  | 'SetFogDensity'
  | 'SetFogStart'
  | 'SetFogEnd'
  | 'SetFogHeight'
  | 'SetFogHeightScale'
  | 'SetPriority'
  | 'SetHeightFog'
  | 'SetSkyFogIntensity'
  | 'SetOverride'
  | 'SetAmbientGradient'
  | 'SetZoneTexture'
  | 'SetAmbientSource'
  | 'SetSourceTexture'
  | 'SetSourceTextureFromBakeCache'
  | 'ClearCapturedEnvironment'
  | 'SetAmbientIntensity'
  | 'SetAutoExposureEnabled'
  | 'SetAutoExposurePlusEnabled'
  | 'SetAutoExposureMinBrightness'
  | 'SetAutoExposureMaxBrightness'
  | 'SetAutoExposureBias'
  | 'SetAutoExposureSpeedUp'
  | 'SetAutoExposureSpeedDown'
  | 'SetAutoExposureForceTarget'
  | 'SetSSREnabled'
  | 'SetSSRUsePrevFrameColor'
  | 'SetSSRQuality'
  | 'SetSSRDenoiserEnabled'
  | 'SetSSGIEnabled'
  | 'SetSSGIQuality'
  | 'SetSSGIIntensity'
  | 'SetSSAORadius'
  | 'SetSSAOIntensity'
  | 'SetMotionBlurEnabled'
  | 'SetMotionBlurAmount'
  | 'SetMotionBlurMaxDistortion'
  | 'SetTonemapLUTEnabled'
  | 'SetTonemapMode'
  | 'SetTonemapLUT'
  | 'SetTonemapExposure'
  | 'SetTonemapFilmSlope'
  | 'SetTonemapFilmToe'
  | 'SetTonemapFilmShoulder'
  | 'SetTonemapFilmBlackClip'
  | 'SetTonemapFilmWhiteClip'
  | 'SetTonemapAgXLook'
  | 'SetTemperatureType'
  | 'SetWhiteTemp'
  | 'SetWhiteTint'
  | 'SetColorSaturation'
  | 'SetColorSaturationShadows'
  | 'SetColorSaturationMidtones'
  | 'SetColorSaturationHighlights'
  | 'SetColorContrast'
  | 'SetColorContrastShadows'
  | 'SetColorContrastMidtones'
  | 'SetColorContrastHighlights'
  | 'SetColorGamma'
  | 'SetColorGammaShadows'
  | 'SetColorGammaMidtones'
  | 'SetColorGammaHighlights'
  | 'SetColorGain'
  | 'SetColorGainShadows'
  | 'SetColorGainMidtones'
  | 'SetColorGainHighlights'
  | 'SetColorOffset'
  | 'SetColorOffsetShadows'
  | 'SetColorOffsetMidtones'
  | 'SetColorOffsetHighlights'
  | 'SetColorCorrectionShadowsMax'
  | 'SetColorCorrectionHighlightsMin'
  | 'SetColorCorrectionHighlightsMax'
  | 'SetBlueCorrection'
  | 'SetExpandGamut'
  | 'SetToneCurveAmount'
  | 'SetToonShadingParams'
  | 'SetBloomPlusEnabled'
  | 'SetBloomThreshold'
  | 'SetBloomWeight'
  | 'SetBloomPlusIntensity'
  | 'SetBloomMode'
  | 'SetBloomUEIntensity'
  | 'SetBloomUEThreshold'
  | 'SetBloomUESizeScale'
  | 'SetBloomUESize'
  | 'SetBloomUETint'
  | 'SetVolumetricFogEnabled'
  | 'SetVolumetricFogOverrideLightColors'
  | 'SetVolumetricFogDirectionalInscatteringColor'
  | 'SetSkyLightVolumetricScatteringIntensity'
  | 'SetDepthFogDensity'
  | 'SetDepthFogStart'
  | 'SetDepthFogEnd'
  | 'SetDepthFogEnable'
  | 'SetHeightFogDensity'
  | 'SetHeightFogEnable'
  | 'SetHeightFogFalloff'
  | 'SetHeightFogHeight'
  | 'SetVolumetricFogDensity'
  | 'SetVolumetricFogHeight'
  | 'SetVolumetricFogHeightFalloff'
  | 'SetVolumetricFogScatteringColor'
  | 'SetVolumetricFogAbsorptionColor'
  | 'SetVolumetricFogAbsorptionIntensity'
  | 'SetVolumetricFogPhaseG'
  | 'SetVolumetricFogViewDistance'
  | 'SetVolumetricFogStartDistance'
  | 'SetVolumetricFogMaxOpacity'
  | 'SetVolumetricFogShaftContrast'
  | 'SetVolumetricFogShaftEdgeThreshold'
  | 'SetVolumetricFogShaftEdgeSoftness'
  | 'SetVolumetricFogShaftOcclusionThreshold'
  | 'SetVolumetricFogShaftGroundFadeHeight'
  | 'SetVolumetricFogShaftGroundFadeRange'
  | 'SetVolumetricFogShaftDistanceFadeLength'
  | 'SetVolumetricFogShaftSurfaceFadeRange'
  | 'SetEnvSpecTexture'
  | 'SetEnvTextureDiffIntensity'
  | 'SetEnvTextureSpecIntensity'
  | 'SetEnvCubeAngle'
  | 'SetEnvCubeFollowAngle'
  | 'SetFXAAEnabled'
  | 'SetVignetteEnabled'
  | 'SetVignetteIntensity'
  | 'SetVignetteTexture'
  | 'GetInverseWorldTransform'
  | 'GetAmbientColor'
  | 'GetAmbientStartColor'
  | 'GetAmbientEndColor'
  | 'GetFogColor'
  | 'GetFogDensity'
  | 'GetFogStart'
  | 'GetFogEnd'
  | 'GetFogHeight'
  | 'GetFogHeightScale'
  | 'GetPriority'
  | 'GetHeightFog'
  | 'GetSkyFogIntensity'
  | 'GetOverride'
  | 'GetAmbientGradient'
  | 'GetZoneTexture'
  | 'GetAmbientSource'
  | 'GetSourceTexture'
  | 'HasCapturedEnvironment'
  | 'GetAmbientIntensity'
  | 'GetAutoExposureEnabled'
  | 'GetAutoExposurePlusEnabled'
  | 'GetAutoExposureMinBrightness'
  | 'GetAutoExposureMaxBrightness'
  | 'GetAutoExposureBias'
  | 'GetAutoExposureSpeedUp'
  | 'GetAutoExposureSpeedDown'
  | 'GetAutoExposureForceTarget'
  | 'GetSSREnabled'
  | 'GetSSRUsePrevFrameColor'
  | 'GetSSRQuality'
  | 'GetSSRDenoiserEnabled'
  | 'GetSSGIEnabled'
  | 'GetSSGIQuality'
  | 'GetSSGIIntensity'
  | 'GetSSAORadius'
  | 'GetSSAOIntensity'
  | 'GetMotionBlurEnabled'
  | 'GetMotionBlurAmount'
  | 'GetMotionBlurMaxDistortion'
  | 'GetTonemapLUTEnabled'
  | 'GetTonemapMode'
  | 'GetTonemapLUT'
  | 'GetTonemapExposure'
  | 'GetTonemapFilmSlope'
  | 'GetTonemapFilmToe'
  | 'GetTonemapFilmShoulder'
  | 'GetTonemapFilmBlackClip'
  | 'GetTonemapFilmWhiteClip'
  | 'GetTonemapAgXLook'
  | 'GetTemperatureType'
  | 'GetWhiteTemp'
  | 'GetWhiteTint'
  | 'GetColorSaturation'
  | 'GetColorSaturationShadows'
  | 'GetColorSaturationMidtones'
  | 'GetColorSaturationHighlights'
  | 'GetColorContrast'
  | 'GetColorContrastShadows'
  | 'GetColorContrastMidtones'
  | 'GetColorContrastHighlights'
  | 'GetColorGamma'
  | 'GetColorGammaShadows'
  | 'GetColorGammaMidtones'
  | 'GetColorGammaHighlights'
  | 'GetColorGain'
  | 'GetColorGainShadows'
  | 'GetColorGainMidtones'
  | 'GetColorGainHighlights'
  | 'GetColorOffset'
  | 'GetColorOffsetShadows'
  | 'GetColorOffsetMidtones'
  | 'GetColorOffsetHighlights'
  | 'GetColorCorrectionShadowsMax'
  | 'GetColorCorrectionHighlightsMin'
  | 'GetColorCorrectionHighlightsMax'
  | 'GetBlueCorrection'
  | 'GetExpandGamut'
  | 'GetToneCurveAmount'
  | 'GetToonShadingParams'
  | 'GetBloomPlusEnabled'
  | 'GetBloomThreshold'
  | 'GetBloomWeight'
  | 'GetBloomPlusIntensity'
  | 'GetBloomMode'
  | 'GetBloomUEIntensity'
  | 'GetBloomUEThreshold'
  | 'GetBloomUESizeScale'
  | 'GetBloomUESize'
  | 'GetBloomUETint'
  | 'GetVolumetricFogEnabled'
  | 'GetVolumetricFogOverrideLightColors'
  | 'GetVolumetricFogDirectionalInscatteringColor'
  | 'GetSkyLightVolumetricScatteringIntensity'
  | 'GetDepthFogDensity'
  | 'GetDepthFogStart'
  | 'GetDepthFogEnd'
  | 'GetDepthFogEnable'
  | 'GetHeightFogDensity'
  | 'GetHeightFogEnable'
  | 'GetHeightFogFalloff'
  | 'GetHeightFogHeight'
  | 'GetVolumetricFogDensity'
  | 'GetVolumetricFogHeight'
  | 'GetVolumetricFogHeightFalloff'
  | 'GetVolumetricFogScatteringColor'
  | 'GetVolumetricFogAbsorptionColor'
  | 'GetVolumetricFogAbsorptionIntensity'
  | 'GetVolumetricFogPhaseG'
  | 'GetVolumetricFogViewDistance'
  | 'GetVolumetricFogStartDistance'
  | 'GetVolumetricFogMaxOpacity'
  | 'GetVolumetricFogShaftContrast'
  | 'GetVolumetricFogShaftEdgeThreshold'
  | 'GetVolumetricFogShaftEdgeSoftness'
  | 'GetVolumetricFogShaftOcclusionThreshold'
  | 'GetVolumetricFogShaftGroundFadeHeight'
  | 'GetVolumetricFogShaftGroundFadeRange'
  | 'GetVolumetricFogShaftDistanceFadeLength'
  | 'GetVolumetricFogShaftSurfaceFadeRange'
  | 'GetEnvSpecTexture'
  | 'GetEnvTextureDiffIntensity'
  | 'GetEnvTextureSpecIntensity'
  | 'GetEnvCubeAngle'
  | 'GetEnvCubeFollowAngle'
  | 'GetFXAAEnabled'
  | 'GetVignetteEnabled'
  | 'GetVignetteIntensity'
  | 'GetVignetteTexture'
  | 'IsInside'
> {
  boundingBox: BoundingBox
  inverseWorldTransform: Matrix3x4
  ambientColor: Color
  ambientStartColor: Color
  ambientEndColor: Color
  fogColor: Color
  fogDensity: number
  fogStart: number
  fogEnd: number
  fogHeight: number
  fogHeightScale: number
  priority: number
  heightFog: boolean
  skyFogIntensity: number
  override: boolean
  ambientGradient: boolean
  zoneTexture: Texture
  ambientSource: AmbientSource
  sourceTexture: Texture
  ambientIntensity: number
  autoExposureEnabled: boolean
  autoExposurePlusEnabled: boolean
  autoExposureMinBrightness: number
  autoExposureMaxBrightness: number
  autoExposureBias: number
  autoExposureSpeedUp: number
  autoExposureSpeedDown: number
  autoExposureForceTarget: boolean
  ssrEnabled: boolean
  ssrUsePrevFrameColor: boolean
  ssrQuality: number
  ssrDenoiserEnabled: boolean
  ssgiEnabled: boolean
  ssgiQuality: number
  ssgiIntensity: number
  ssaoRadius: number
  ssaoIntensity: number
  motionBlurEnabled: boolean
  motionBlurAmount: number
  motionBlurMaxDistortion: number
  tonemapLUTEnabled: boolean
  tonemapMode: TonemapMode
  tonemapLUT: ColorLUT
  tonemapExposure: number
  tonemapFilmSlope: number
  tonemapFilmToe: number
  tonemapFilmShoulder: number
  tonemapFilmBlackClip: number
  tonemapFilmWhiteClip: number
  tonemapAgXLook: TonemapAgXLook
  temperatureType: TemperatureType
  whiteTemp: number
  whiteTint: number
  colorSaturation: Vector4
  colorSaturationShadows: Vector4
  colorSaturationMidtones: Vector4
  colorSaturationHighlights: Vector4
  colorContrast: Vector4
  colorContrastShadows: Vector4
  colorContrastMidtones: Vector4
  colorContrastHighlights: Vector4
  colorGamma: Vector4
  colorGammaShadows: Vector4
  colorGammaMidtones: Vector4
  colorGammaHighlights: Vector4
  colorGain: Vector4
  colorGainShadows: Vector4
  colorGainMidtones: Vector4
  colorGainHighlights: Vector4
  colorOffset: Vector4
  colorOffsetShadows: Vector4
  colorOffsetMidtones: Vector4
  colorOffsetHighlights: Vector4
  colorCorrectionShadowsMax: number
  colorCorrectionHighlightsMin: number
  colorCorrectionHighlightsMax: number
  blueCorrection: number
  expandGamut: number
  toneCurveAmount: number
  toonShadingParams: ToonShadingParams
  bloomPlusEnabled: boolean
  bloomThreshold: number
  bloomWeight: number
  bloomPlusIntensity: number
  bloomMode: BloomMode
  bloomUEIntensity: number
  bloomUEThreshold: number
  bloomUESizeScale: number
  volumetricFogEnabled: boolean
  volumetricFogOverrideLightColors: boolean
  volumetricFogDirectionalInscatteringColor: Color
  skyLightVolumetricScatteringIntensity: number
  depthFogDensity: number
  depthFogStart: number
  depthFogEnd: number
  depthFogEnable: boolean
  heightFogDensity: number
  heightFogEnable: boolean
  heightFogFalloff: number
  heightFogHeight: number
  volumetricFogDensity: number
  volumetricFogHeight: number
  volumetricFogHeightFalloff: number
  volumetricFogScatteringColor: Color
  volumetricFogAbsorptionColor: Color
  volumetricFogAbsorptionIntensity: number
  volumetricFogPhaseG: number
  volumetricFogViewDistance: number
  volumetricFogStartDistance: number
  volumetricFogMaxOpacity: number
  volumetricFogShaftContrast: number
  volumetricFogShaftEdgeThreshold: number
  volumetricFogShaftEdgeSoftness: number
  volumetricFogShaftOcclusionThreshold: number
  volumetricFogShaftGroundFadeHeight: number
  volumetricFogShaftGroundFadeRange: number
  volumetricFogShaftDistanceFadeLength: number
  volumetricFogShaftSurfaceFadeRange: number
  envSpecTexture: Texture
  envTextureDiffIntensity: number
  envTextureSpecIntensity: number
  envCubeAngle: number
  envCubeFollowAngle: number
  fxaaEnabled: boolean
  vignetteEnabled: boolean
  vignetteIntensity: number
  vignetteTexture: Texture
  AddGBufferPostProcess(material: Material): number
  RemoveGBufferPostProcess(handle: number): boolean
  SetGBufferPostProcessEnabled(handle: number, enabled: boolean): boolean
  MoveGBufferPostProcess(handle: number, index: number): boolean
  ClearGBufferPostProcesses(): undefined
  SetBoundingBox(box: BoundingBox): undefined
  SetAmbientColor(color: Color): undefined
  SetFogColor(color: Color): undefined
  SetFogDensity(density: number): undefined
  SetFogStart(start: number): undefined
  SetFogEnd(end_0: number): undefined
  SetFogHeight(height: number): undefined
  SetFogHeightScale(scale: number): undefined
  SetPriority(priority: number): undefined
  SetHeightFog(enable: boolean): undefined
  SetSkyFogIntensity(value: number): undefined
  SetOverride(enable: boolean): undefined
  SetAmbientGradient(enable: boolean): undefined
  SetZoneTexture(texture: Texture): undefined
  SetAmbientSource(source: AmbientSource): undefined
  SetSourceTexture(texture: Texture): undefined
  SetSourceTextureFromBakeCache(texture: Texture): undefined
  ClearCapturedEnvironment(): undefined
  SetAmbientIntensity(intensity: number): undefined
  SetAutoExposureEnabled(value: boolean): undefined
  SetAutoExposurePlusEnabled(value: boolean): undefined
  SetAutoExposureMinBrightness(value: number): undefined
  SetAutoExposureMaxBrightness(value: number): undefined
  SetAutoExposureBias(value: number): undefined
  SetAutoExposureSpeedUp(value: number): undefined
  SetAutoExposureSpeedDown(value: number): undefined
  SetAutoExposureForceTarget(enable: boolean): undefined
  SetSSREnabled(enable: boolean): undefined
  SetSSRUsePrevFrameColor(enable: boolean): undefined
  SetSSRQuality(quality: number): undefined
  SetSSRDenoiserEnabled(enable: boolean): undefined
  SetSSGIEnabled(enable: boolean): undefined
  SetSSGIQuality(quality: number): undefined
  SetSSGIIntensity(intensity: number): undefined
  SetSSAORadius(radius: number): undefined
  SetSSAOIntensity(intensity: number): undefined
  SetMotionBlurEnabled(enable: boolean): undefined
  SetMotionBlurAmount(amount: number): undefined
  SetMotionBlurMaxDistortion(percent: number): undefined
  SetTonemapLUTEnabled(enable: boolean): undefined
  SetTonemapMode(mode: TonemapMode): undefined
  SetTonemapLUT(lut: ColorLUT): undefined
  SetTonemapExposure(value: number): undefined
  SetTonemapFilmSlope(value: number): undefined
  SetTonemapFilmToe(value: number): undefined
  SetTonemapFilmShoulder(value: number): undefined
  SetTonemapFilmBlackClip(value: number): undefined
  SetTonemapFilmWhiteClip(value: number): undefined
  SetTonemapAgXLook(look: TonemapAgXLook): undefined
  SetTemperatureType(type: TemperatureType): undefined
  SetWhiteTemp(value: number): undefined
  SetWhiteTint(value: number): undefined
  SetColorSaturation(value: Vector4): undefined
  SetColorSaturationShadows(value: Vector4): undefined
  SetColorSaturationMidtones(value: Vector4): undefined
  SetColorSaturationHighlights(value: Vector4): undefined
  SetColorContrast(value: Vector4): undefined
  SetColorContrastShadows(value: Vector4): undefined
  SetColorContrastMidtones(value: Vector4): undefined
  SetColorContrastHighlights(value: Vector4): undefined
  SetColorGamma(value: Vector4): undefined
  SetColorGammaShadows(value: Vector4): undefined
  SetColorGammaMidtones(value: Vector4): undefined
  SetColorGammaHighlights(value: Vector4): undefined
  SetColorGain(value: Vector4): undefined
  SetColorGainShadows(value: Vector4): undefined
  SetColorGainMidtones(value: Vector4): undefined
  SetColorGainHighlights(value: Vector4): undefined
  SetColorOffset(value: Vector4): undefined
  SetColorOffsetShadows(value: Vector4): undefined
  SetColorOffsetMidtones(value: Vector4): undefined
  SetColorOffsetHighlights(value: Vector4): undefined
  SetColorCorrectionShadowsMax(value: number): undefined
  SetColorCorrectionHighlightsMin(value: number): undefined
  SetColorCorrectionHighlightsMax(value: number): undefined
  SetBlueCorrection(value: number): undefined
  SetExpandGamut(value: number): undefined
  SetToneCurveAmount(value: number): undefined
  SetToonShadingParams(params: ToonShadingParams): undefined
  SetBloomPlusEnabled(value: boolean): undefined
  SetBloomThreshold(value: number): undefined
  SetBloomWeight(value: number): undefined
  SetBloomPlusIntensity(value: number): undefined
  SetBloomMode(mode: BloomMode): undefined
  SetBloomUEIntensity(value: number): undefined
  SetBloomUEThreshold(value: number): undefined
  SetBloomUESizeScale(value: number): undefined
  SetBloomUESize(stage: number, size: number): undefined
  SetBloomUETint(stage: number, tint: Color): undefined
  SetVolumetricFogEnabled(enable: boolean): undefined
  SetVolumetricFogOverrideLightColors(enable: boolean): undefined
  SetVolumetricFogDirectionalInscatteringColor(color: Color): undefined
  SetSkyLightVolumetricScatteringIntensity(intensity: number): undefined
  SetDepthFogDensity(value: number): undefined
  SetDepthFogStart(value: number): undefined
  SetDepthFogEnd(value: number): undefined
  SetDepthFogEnable(enable: boolean): undefined
  SetHeightFogDensity(value: number): undefined
  SetHeightFogEnable(enable: boolean): undefined
  SetHeightFogFalloff(value: number): undefined
  SetHeightFogHeight(value: number): undefined
  SetVolumetricFogDensity(value: number): undefined
  SetVolumetricFogHeight(value: number): undefined
  SetVolumetricFogHeightFalloff(value: number): undefined
  SetVolumetricFogScatteringColor(color: Color): undefined
  SetVolumetricFogAbsorptionColor(color: Color): undefined
  SetVolumetricFogAbsorptionIntensity(value: number): undefined
  SetVolumetricFogPhaseG(value: number): undefined
  SetVolumetricFogViewDistance(value: number): undefined
  SetVolumetricFogStartDistance(value: number): undefined
  SetVolumetricFogMaxOpacity(value: number): undefined
  SetVolumetricFogShaftContrast(value: number): undefined
  SetVolumetricFogShaftEdgeThreshold(value: number): undefined
  SetVolumetricFogShaftEdgeSoftness(value: number): undefined
  SetVolumetricFogShaftOcclusionThreshold(value: number): undefined
  SetVolumetricFogShaftGroundFadeHeight(value: number): undefined
  SetVolumetricFogShaftGroundFadeRange(value: number): undefined
  SetVolumetricFogShaftDistanceFadeLength(value: number): undefined
  SetVolumetricFogShaftSurfaceFadeRange(value: number): undefined
  SetEnvSpecTexture(texture: Texture): undefined
  SetEnvTextureDiffIntensity(intensity: number): undefined
  SetEnvTextureSpecIntensity(intensity: number): undefined
  SetEnvCubeAngle(value: number): undefined
  SetEnvCubeFollowAngle(value: number): undefined
  SetFXAAEnabled(value: boolean): undefined
  SetVignetteEnabled(enable: boolean): undefined
  SetVignetteIntensity(intensity: number): undefined
  SetVignetteTexture(vignetteTexture: Texture): undefined
  GetInverseWorldTransform(): Matrix3x4
  GetAmbientColor(): Color
  GetAmbientStartColor(): Color
  GetAmbientEndColor(): Color
  GetFogColor(): Color
  GetFogDensity(): number
  GetFogStart(): number
  GetFogEnd(): number
  GetFogHeight(): number
  GetFogHeightScale(): number
  GetPriority(): number
  GetHeightFog(): boolean
  GetSkyFogIntensity(): number
  GetOverride(): boolean
  GetAmbientGradient(): boolean
  GetZoneTexture(): Texture
  GetAmbientSource(): AmbientSource
  GetSourceTexture(): Texture
  HasCapturedEnvironment(): boolean
  GetAmbientIntensity(): number
  GetAutoExposureEnabled(): boolean
  GetAutoExposurePlusEnabled(): boolean
  GetAutoExposureMinBrightness(): number
  GetAutoExposureMaxBrightness(): number
  GetAutoExposureBias(): number
  GetAutoExposureSpeedUp(): number
  GetAutoExposureSpeedDown(): number
  GetAutoExposureForceTarget(): boolean
  GetSSREnabled(): boolean
  GetSSRUsePrevFrameColor(): boolean
  GetSSRQuality(): number
  GetSSRDenoiserEnabled(): boolean
  GetSSGIEnabled(): boolean
  GetSSGIQuality(): number
  GetSSGIIntensity(): number
  GetSSAORadius(): number
  GetSSAOIntensity(): number
  GetMotionBlurEnabled(): boolean
  GetMotionBlurAmount(): number
  GetMotionBlurMaxDistortion(): number
  GetTonemapLUTEnabled(): boolean
  GetTonemapMode(): TonemapMode
  GetTonemapLUT(): ColorLUT
  GetTonemapExposure(): number
  GetTonemapFilmSlope(): number
  GetTonemapFilmToe(): number
  GetTonemapFilmShoulder(): number
  GetTonemapFilmBlackClip(): number
  GetTonemapFilmWhiteClip(): number
  GetTonemapAgXLook(): TonemapAgXLook
  GetTemperatureType(): TemperatureType
  GetWhiteTemp(): number
  GetWhiteTint(): number
  GetColorSaturation(): Vector4
  GetColorSaturationShadows(): Vector4
  GetColorSaturationMidtones(): Vector4
  GetColorSaturationHighlights(): Vector4
  GetColorContrast(): Vector4
  GetColorContrastShadows(): Vector4
  GetColorContrastMidtones(): Vector4
  GetColorContrastHighlights(): Vector4
  GetColorGamma(): Vector4
  GetColorGammaShadows(): Vector4
  GetColorGammaMidtones(): Vector4
  GetColorGammaHighlights(): Vector4
  GetColorGain(): Vector4
  GetColorGainShadows(): Vector4
  GetColorGainMidtones(): Vector4
  GetColorGainHighlights(): Vector4
  GetColorOffset(): Vector4
  GetColorOffsetShadows(): Vector4
  GetColorOffsetMidtones(): Vector4
  GetColorOffsetHighlights(): Vector4
  GetColorCorrectionShadowsMax(): number
  GetColorCorrectionHighlightsMin(): number
  GetColorCorrectionHighlightsMax(): number
  GetBlueCorrection(): number
  GetExpandGamut(): number
  GetToneCurveAmount(): number
  GetToonShadingParams(): ToonShadingParams
  GetBloomPlusEnabled(): boolean
  GetBloomThreshold(): number
  GetBloomWeight(): number
  GetBloomPlusIntensity(): number
  GetBloomMode(): BloomMode
  GetBloomUEIntensity(): number
  GetBloomUEThreshold(): number
  GetBloomUESizeScale(): number
  GetBloomUESize(stage: number): number
  GetBloomUETint(stage: number): Color
  GetVolumetricFogEnabled(): boolean
  GetVolumetricFogOverrideLightColors(): boolean
  GetVolumetricFogDirectionalInscatteringColor(): Color
  GetSkyLightVolumetricScatteringIntensity(): number
  GetDepthFogDensity(): number
  GetDepthFogStart(): number
  GetDepthFogEnd(): number
  GetDepthFogEnable(): boolean
  GetHeightFogDensity(): number
  GetHeightFogEnable(): boolean
  GetHeightFogFalloff(): number
  GetHeightFogHeight(): number
  GetVolumetricFogDensity(): number
  GetVolumetricFogHeight(): number
  GetVolumetricFogHeightFalloff(): number
  GetVolumetricFogScatteringColor(): Color
  GetVolumetricFogAbsorptionColor(): Color
  GetVolumetricFogAbsorptionIntensity(): number
  GetVolumetricFogPhaseG(): number
  GetVolumetricFogViewDistance(): number
  GetVolumetricFogStartDistance(): number
  GetVolumetricFogMaxOpacity(): number
  GetVolumetricFogShaftContrast(): number
  GetVolumetricFogShaftEdgeThreshold(): number
  GetVolumetricFogShaftEdgeSoftness(): number
  GetVolumetricFogShaftOcclusionThreshold(): number
  GetVolumetricFogShaftGroundFadeHeight(): number
  GetVolumetricFogShaftGroundFadeRange(): number
  GetVolumetricFogShaftDistanceFadeLength(): number
  GetVolumetricFogShaftSurfaceFadeRange(): number
  GetEnvSpecTexture(): Texture
  GetEnvTextureDiffIntensity(): number
  GetEnvTextureSpecIntensity(): number
  GetEnvCubeAngle(): number
  GetEnvCubeFollowAngle(): number
  GetFXAAEnabled(): boolean
  GetVignetteEnabled(): boolean
  GetVignetteIntensity(): number
  GetVignetteTexture(): Texture
  IsInside(point: Vector3): boolean
}
export declare const Zone: {}
export type ViewOverride = number
export interface CrowdObstacleAvoidanceParams {
  velBias: number
  weightDesVel: number
  weightCurVel: number
  weightSide: number
  weightToi: number
  horizTime: number
  gridSize: number
  adaptiveDivs: number
  adaptiveRings: number
  adaptiveDepth: number
}
export declare const CrowdObstacleAvoidanceParams: {}
export interface RefCounted {
  delete(): void
}
export declare const RefCounted: {}
export interface EventHandler {}
export declare const EventHandler: {}
export type EventSender = Object
export interface LogicComponent extends Omit<Component, never> {}
export declare const LogicComponent: {}
export type Algorithm = number
export interface JSONArray {}
export interface JSONObject {}
export interface LuaFile extends Omit<Resource, never> {}
export declare const LuaFile: {}
export interface SceneResolver {}
export declare const SceneResolver: {}
export type StringVector = ReadonlyArray<string>
export type VariantVector = ReadonlyArray<Variant>
export type SharedPtr<T> = T
export interface ModelMorph {}
export type DragAndDropMode = number
export interface tolua {}
export declare const tolua: {
  cast(object: unknown, typeName: string): unknown
  type(object: unknown): string
}
export interface coroutine {
  start(func: (...args: unknown[]) => unknown): [boolean, unknown]
  sleep(time: number): unknown
  update(steptime: number): void
  waitevent(event: string): unknown
  sendevent(event: string): void
}
export declare const coroutine: {
  start(func: (...args: unknown[]) => unknown): boolean
  sleep(time: number): unknown
  update(steptime: number): void
  waitevent(event: string): unknown
  sendevent(event: string): void
}
export interface Model {}
export interface TileMap2D {}
export interface View {}
export declare const View: {}
export interface SDL_Event {}
export declare const SDL_Event: {}
export interface common {}
export declare const common: {
  get_map_name(): string
  get_user_id(): number
  get_env_extra(): string
  get_launch_options(): LaunchOptions
  launch_project(options: ProjectLaunchOptions): [boolean, string | undefined]
  get_server_time(): number
  setDeviceOrientation(options: DeviceOrientationRequest): undefined
  onDeviceOrientationChange(
    listener: ((res: DeviceOrientationChangeResult) => void) | undefined,
  ): undefined
}
export interface LaunchReferrerInfo {
  appId: string | undefined
  extraData: Record<string | number, unknown> | undefined
}
export interface LaunchOptions {
  query: Record<string, string> | undefined
  referrerInfo: LaunchReferrerInfo | undefined
}
export interface ProjectLaunchOptions {
  project_id: string
  version?: string
}
export interface DeviceOrientationRequest {
  value: 'portrait' | 'landscape'
  onSuccess?: () => void
  onError?: (err: { errMsg: string }) => void
}
export interface DeviceOrientationChangeResult {
  value: 'portrait' | 'landscape' | 'landscapeReverse'
}
export type UserNicknameId = number | string
export interface UserNicknameInfo {
  userId: number
  nickname: string
}
export interface GetUserNicknameOptions {
  userIds: ReadonlyArray<UserNicknameId>
  onSuccess?: (nicknames: ReadonlyArray<UserNicknameInfo>) => void
  onError?: (errorCode: number) => void
}
export declare function IsNetworkMode(): boolean
export declare function GetUserId(): number
export declare function GetUserNickname(options: GetUserNicknameOptions): undefined
export declare function CheckText(text: string): [boolean, string]
export interface cjson {
  _NAME: string
  _VERSION: string
}
export declare const cjson: {
  encode(value: unknown): string
  decode(json: string): unknown
  null(): undefined
}
export type __union_func__type_str__recursive_bool_opt__ret_ComponentT_AimOffset = (
  type: 'AimOffset',
  recursive?: boolean,
) => AimOffset
export type __union_func__type_str__recursive_bool_opt__ret_ComponentT_AnimatedModel = (
  type: 'AnimatedModel',
  recursive?: boolean,
) => AnimatedModel
export type __union_func__type_str__recursive_bool_opt__ret_ComponentT_AnimatedSprite2D = (
  type: 'AnimatedSprite2D',
  recursive?: boolean,
) => AnimatedSprite2D
export type __union_func__type_str__recursive_bool_opt__ret_ComponentT_AnimationController = (
  type: 'AnimationController',
  recursive?: boolean,
) => AnimationController
export type __union_func__type_str__recursive_bool_opt__ret_ComponentT_AnimationStateMachine = (
  type: 'AnimationStateMachine',
  recursive?: boolean,
) => AnimationStateMachine
export type __union_func__type_str__recursive_bool_opt__ret_ComponentT_BillboardSet = (
  type: 'BillboardSet',
  recursive?: boolean,
) => BillboardSet
export type __union_func__type_str__recursive_bool_opt__ret_ComponentT_Camera = (
  type: 'Camera',
  recursive?: boolean,
) => Camera
export type __union_func__type_str__recursive_bool_opt__ret_ComponentT_CascadeParticleSystemInstance =
  (type: 'CascadeParticleSystemInstance', recursive?: boolean) => CascadeParticleSystemInstance
export type __union_func__type_str__recursive_bool_opt__ret_ComponentT_CharacterComponent = (
  type: 'CharacterComponent',
  recursive?: boolean,
) => CharacterComponent
export type __union_func__type_str__recursive_bool_opt__ret_ComponentT_CollisionBox2D = (
  type: 'CollisionBox2D',
  recursive?: boolean,
) => CollisionBox2D
export type __union_func__type_str__recursive_bool_opt__ret_ComponentT_CollisionChain2D = (
  type: 'CollisionChain2D',
  recursive?: boolean,
) => CollisionChain2D
export type __union_func__type_str__recursive_bool_opt__ret_ComponentT_CollisionCircle2D = (
  type: 'CollisionCircle2D',
  recursive?: boolean,
) => CollisionCircle2D
export type __union_func__type_str__recursive_bool_opt__ret_ComponentT_CollisionEdge2D = (
  type: 'CollisionEdge2D',
  recursive?: boolean,
) => CollisionEdge2D
export type __union_func__type_str__recursive_bool_opt__ret_ComponentT_CollisionPolygon2D = (
  type: 'CollisionPolygon2D',
  recursive?: boolean,
) => CollisionPolygon2D
export type __union_func__type_str__recursive_bool_opt__ret_ComponentT_CollisionShape = (
  type: 'CollisionShape',
  recursive?: boolean,
) => CollisionShape
export type __union_func__type_str__recursive_bool_opt__ret_ComponentT_CollisionShape2D = (
  type: 'CollisionShape2D',
  recursive?: boolean,
) => CollisionShape2D
export type __union_func__type_str__recursive_bool_opt__ret_ComponentT_Component = (
  type: 'Component',
  recursive?: boolean,
) => Component
export type __union_func__type_str__recursive_bool_opt__ret_ComponentT_Constraint = (
  type: 'Constraint',
  recursive?: boolean,
) => Constraint
export type __union_func__type_str__recursive_bool_opt__ret_ComponentT_Constraint2D = (
  type: 'Constraint2D',
  recursive?: boolean,
) => Constraint2D
export type __union_func__type_str__recursive_bool_opt__ret_ComponentT_ConstraintDistance2D = (
  type: 'ConstraintDistance2D',
  recursive?: boolean,
) => ConstraintDistance2D
export type __union_func__type_str__recursive_bool_opt__ret_ComponentT_ConstraintFriction2D = (
  type: 'ConstraintFriction2D',
  recursive?: boolean,
) => ConstraintFriction2D
export type __union_func__type_str__recursive_bool_opt__ret_ComponentT_ConstraintGear2D = (
  type: 'ConstraintGear2D',
  recursive?: boolean,
) => ConstraintGear2D
export type __union_func__type_str__recursive_bool_opt__ret_ComponentT_ConstraintMotor2D = (
  type: 'ConstraintMotor2D',
  recursive?: boolean,
) => ConstraintMotor2D
export type __union_func__type_str__recursive_bool_opt__ret_ComponentT_ConstraintMouse2D = (
  type: 'ConstraintMouse2D',
  recursive?: boolean,
) => ConstraintMouse2D
export type __union_func__type_str__recursive_bool_opt__ret_ComponentT_ConstraintPrismatic2D = (
  type: 'ConstraintPrismatic2D',
  recursive?: boolean,
) => ConstraintPrismatic2D
export type __union_func__type_str__recursive_bool_opt__ret_ComponentT_ConstraintPulley2D = (
  type: 'ConstraintPulley2D',
  recursive?: boolean,
) => ConstraintPulley2D
export type __union_func__type_str__recursive_bool_opt__ret_ComponentT_ConstraintRevolute2D = (
  type: 'ConstraintRevolute2D',
  recursive?: boolean,
) => ConstraintRevolute2D
export type __union_func__type_str__recursive_bool_opt__ret_ComponentT_ConstraintRope2D = (
  type: 'ConstraintRope2D',
  recursive?: boolean,
) => ConstraintRope2D
export type __union_func__type_str__recursive_bool_opt__ret_ComponentT_ConstraintWeld2D = (
  type: 'ConstraintWeld2D',
  recursive?: boolean,
) => ConstraintWeld2D
export type __union_func__type_str__recursive_bool_opt__ret_ComponentT_ConstraintWheel2D = (
  type: 'ConstraintWheel2D',
  recursive?: boolean,
) => ConstraintWheel2D
export type __union_func__type_str__recursive_bool_opt__ret_ComponentT_CrowdAgent = (
  type: 'CrowdAgent',
  recursive?: boolean,
) => CrowdAgent
export type __union_func__type_str__recursive_bool_opt__ret_ComponentT_CrowdManager = (
  type: 'CrowdManager',
  recursive?: boolean,
) => CrowdManager
export type __union_func__type_str__recursive_bool_opt__ret_ComponentT_CustomGeometry = (
  type: 'CustomGeometry',
  recursive?: boolean,
) => CustomGeometry
export type __union_func__type_str__recursive_bool_opt__ret_ComponentT_DebugRenderer = (
  type: 'DebugRenderer',
  recursive?: boolean,
) => DebugRenderer
export type __union_func__type_str__recursive_bool_opt__ret_ComponentT_DecalSet = (
  type: 'DecalSet',
  recursive?: boolean,
) => DecalSet
export type __union_func__type_str__recursive_bool_opt__ret_ComponentT_DepthOfField = (
  type: 'DepthOfField',
  recursive?: boolean,
) => DepthOfField
export type __union_func__type_str__recursive_bool_opt__ret_ComponentT_Drawable = (
  type: 'Drawable',
  recursive?: boolean,
) => Drawable
export type __union_func__type_str__recursive_bool_opt__ret_ComponentT_Drawable2D = (
  type: 'Drawable2D',
  recursive?: boolean,
) => Drawable2D
export type __union_func__type_str__recursive_bool_opt__ret_ComponentT_DynamicNavigationMesh = (
  type: 'DynamicNavigationMesh',
  recursive?: boolean,
) => DynamicNavigationMesh
export type __union_func__type_str__recursive_bool_opt__ret_ComponentT_FFTWaterSurface = (
  type: 'FFTWaterSurface',
  recursive?: boolean,
) => FFTWaterSurface
export type __union_func__type_str__recursive_bool_opt__ret_ComponentT_GerstnerWaterSurface = (
  type: 'GerstnerWaterSurface',
  recursive?: boolean,
) => GerstnerWaterSurface
export type __union_func__type_str__recursive_bool_opt__ret_ComponentT_GrassField = (
  type: 'GrassField',
  recursive?: boolean,
) => GrassField
export type __union_func__type_str__recursive_bool_opt__ret_ComponentT_IKConstraint = (
  type: 'IKConstraint',
  recursive?: boolean,
) => IKConstraint
export type __union_func__type_str__recursive_bool_opt__ret_ComponentT_IKEffector = (
  type: 'IKEffector',
  recursive?: boolean,
) => IKEffector
export type __union_func__type_str__recursive_bool_opt__ret_ComponentT_IKSolver = (
  type: 'IKSolver',
  recursive?: boolean,
) => IKSolver
export type __union_func__type_str__recursive_bool_opt__ret_ComponentT_KawaiiPhysics = (
  type: 'KawaiiPhysics',
  recursive?: boolean,
) => KawaiiPhysics
export type __union_func__type_str__recursive_bool_opt__ret_ComponentT_KinematicCharacterController =
  (type: 'KinematicCharacterController', recursive?: boolean) => KinematicCharacterController
export type __union_func__type_str__recursive_bool_opt__ret_ComponentT_Light = (
  type: 'Light',
  recursive?: boolean,
) => Light
export type __union_func__type_str__recursive_bool_opt__ret_ComponentT_LocalFogVolume = (
  type: 'LocalFogVolume',
  recursive?: boolean,
) => LocalFogVolume
export type __union_func__type_str__recursive_bool_opt__ret_ComponentT_LogicComponent = (
  type: 'LogicComponent',
  recursive?: boolean,
) => LogicComponent
export type __union_func__type_str__recursive_bool_opt__ret_ComponentT_LuaScriptInstance = (
  type: 'LuaScriptInstance',
  recursive?: boolean,
) => LuaScriptInstance
export type __union_func__type_str__recursive_bool_opt__ret_ComponentT_MergedStaticModel = (
  type: 'MergedStaticModel',
  recursive?: boolean,
) => MergedStaticModel
export type __union_func__type_str__recursive_bool_opt__ret_ComponentT_NavArea = (
  type: 'NavArea',
  recursive?: boolean,
) => NavArea
export type __union_func__type_str__recursive_bool_opt__ret_ComponentT_Navigable = (
  type: 'Navigable',
  recursive?: boolean,
) => Navigable
export type __union_func__type_str__recursive_bool_opt__ret_ComponentT_NavigationMesh = (
  type: 'NavigationMesh',
  recursive?: boolean,
) => NavigationMesh
export type __union_func__type_str__recursive_bool_opt__ret_ComponentT_NetworkPriority = (
  type: 'NetworkPriority',
  recursive?: boolean,
) => NetworkPriority
export type __union_func__type_str__recursive_bool_opt__ret_ComponentT_Obstacle = (
  type: 'Obstacle',
  recursive?: boolean,
) => Obstacle
export type __union_func__type_str__recursive_bool_opt__ret_ComponentT_Octree = (
  type: 'Octree',
  recursive?: boolean,
) => Octree
export type __union_func__type_str__recursive_bool_opt__ret_ComponentT_OffMeshConnection = (
  type: 'OffMeshConnection',
  recursive?: boolean,
) => OffMeshConnection
export type __union_func__type_str__recursive_bool_opt__ret_ComponentT_Paintable = (
  type: 'Paintable',
  recursive?: boolean,
) => Paintable
export type __union_func__type_str__recursive_bool_opt__ret_ComponentT_ParticleEmitter = (
  type: 'ParticleEmitter',
  recursive?: boolean,
) => ParticleEmitter
export type __union_func__type_str__recursive_bool_opt__ret_ComponentT_ParticleEmitter2D = (
  type: 'ParticleEmitter2D',
  recursive?: boolean,
) => ParticleEmitter2D
export type __union_func__type_str__recursive_bool_opt__ret_ComponentT_PhysicsWorld = (
  type: 'PhysicsWorld',
  recursive?: boolean,
) => PhysicsWorld
export type __union_func__type_str__recursive_bool_opt__ret_ComponentT_PhysicsWorld2D = (
  type: 'PhysicsWorld2D',
  recursive?: boolean,
) => PhysicsWorld2D
export type __union_func__type_str__recursive_bool_opt__ret_ComponentT_PlaneWaterSurface = (
  type: 'PlaneWaterSurface',
  recursive?: boolean,
) => PlaneWaterSurface
export type __union_func__type_str__recursive_bool_opt__ret_ComponentT_PrefabReference = (
  type: 'PrefabReference',
  recursive?: boolean,
) => PrefabReference
export type __union_func__type_str__recursive_bool_opt__ret_ComponentT_ProceduralSky = (
  type: 'ProceduralSky',
  recursive?: boolean,
) => ProceduralSky
export type __union_func__type_str__recursive_bool_opt__ret_ComponentT_RaycastVehicle = (
  type: 'RaycastVehicle',
  recursive?: boolean,
) => RaycastVehicle
export type __union_func__type_str__recursive_bool_opt__ret_ComponentT_Renderer2D = (
  type: 'Renderer2D',
  recursive?: boolean,
) => Renderer2D
export type __union_func__type_str__recursive_bool_opt__ret_ComponentT_RibbonTrail = (
  type: 'RibbonTrail',
  recursive?: boolean,
) => RibbonTrail
export type __union_func__type_str__recursive_bool_opt__ret_ComponentT_RigidBody = (
  type: 'RigidBody',
  recursive?: boolean,
) => RigidBody
export type __union_func__type_str__recursive_bool_opt__ret_ComponentT_RigidBody2D = (
  type: 'RigidBody2D',
  recursive?: boolean,
) => RigidBody2D
export type __union_func__type_str__recursive_bool_opt__ret_ComponentT_SkinTextureBuffer = (
  type: 'SkinTextureBuffer',
  recursive?: boolean,
) => SkinTextureBuffer
export type __union_func__type_str__recursive_bool_opt__ret_ComponentT_SkyAtmosphere = (
  type: 'SkyAtmosphere',
  recursive?: boolean,
) => SkyAtmosphere
export type __union_func__type_str__recursive_bool_opt__ret_ComponentT_SkyLightCapture = (
  type: 'SkyLightCapture',
  recursive?: boolean,
) => SkyLightCapture
export type __union_func__type_str__recursive_bool_opt__ret_ComponentT_Skybox = (
  type: 'Skybox',
  recursive?: boolean,
) => Skybox
export type __union_func__type_str__recursive_bool_opt__ret_ComponentT_SoundListener = (
  type: 'SoundListener',
  recursive?: boolean,
) => SoundListener
export type __union_func__type_str__recursive_bool_opt__ret_ComponentT_SoundSource = (
  type: 'SoundSource',
  recursive?: boolean,
) => SoundSource
export type __union_func__type_str__recursive_bool_opt__ret_ComponentT_SoundSource3D = (
  type: 'SoundSource3D',
  recursive?: boolean,
) => SoundSource3D
export type __union_func__type_str__recursive_bool_opt__ret_ComponentT_SplinePath = (
  type: 'SplinePath',
  recursive?: boolean,
) => SplinePath
export type __union_func__type_str__recursive_bool_opt__ret_ComponentT_StaticModel = (
  type: 'StaticModel',
  recursive?: boolean,
) => StaticModel
export type __union_func__type_str__recursive_bool_opt__ret_ComponentT_StaticModelGroup = (
  type: 'StaticModelGroup',
  recursive?: boolean,
) => StaticModelGroup
export type __union_func__type_str__recursive_bool_opt__ret_ComponentT_StaticModelMerger = (
  type: 'StaticModelMerger',
  recursive?: boolean,
) => StaticModelMerger
export type __union_func__type_str__recursive_bool_opt__ret_ComponentT_StaticSprite2D = (
  type: 'StaticSprite2D',
  recursive?: boolean,
) => StaticSprite2D
export type __union_func__type_str__recursive_bool_opt__ret_ComponentT_StretchableSprite2D = (
  type: 'StretchableSprite2D',
  recursive?: boolean,
) => StretchableSprite2D
export type __union_func__type_str__recursive_bool_opt__ret_ComponentT_Terrain = (
  type: 'Terrain',
  recursive?: boolean,
) => Terrain
export type __union_func__type_str__recursive_bool_opt__ret_ComponentT_TerrainPatch = (
  type: 'TerrainPatch',
  recursive?: boolean,
) => TerrainPatch
export type __union_func__type_str__recursive_bool_opt__ret_ComponentT_Text3D = (
  type: 'Text3D',
  recursive?: boolean,
) => Text3D
export type __union_func__type_str__recursive_bool_opt__ret_ComponentT_TileMap2D = (
  type: 'TileMap2D',
  recursive?: boolean,
) => TileMap2D
export type __union_func__type_str__recursive_bool_opt__ret_ComponentT_TileMapLayer2D = (
  type: 'TileMapLayer2D',
  recursive?: boolean,
) => TileMapLayer2D
export type __union_func__type_str__recursive_bool_opt__ret_ComponentT_UIComponent = (
  type: 'UIComponent',
  recursive?: boolean,
) => UIComponent
export type __union_func__type_str__recursive_bool_opt__ret_ComponentT_VolumetricCloud = (
  type: 'VolumetricCloud',
  recursive?: boolean,
) => VolumetricCloud
export type __union_func__type_str__recursive_bool_opt__ret_ComponentT_VoxelAssembly = (
  type: 'VoxelAssembly',
  recursive?: boolean,
) => VoxelAssembly
export type __union_func__type_str__recursive_bool_opt__ret_ComponentT_VoxelCharacterController = (
  type: 'VoxelCharacterController',
  recursive?: boolean,
) => VoxelCharacterController
export type __union_func__type_str__recursive_bool_opt__ret_ComponentT_VoxelConstraint = (
  type: 'VoxelConstraint',
  recursive?: boolean,
) => VoxelConstraint
export type __union_func__type_str__recursive_bool_opt__ret_ComponentT_VoxelPhysicsWorld = (
  type: 'VoxelPhysicsWorld',
  recursive?: boolean,
) => VoxelPhysicsWorld
export type __union_func__type_str__recursive_bool_opt__ret_ComponentT_VoxelRollingContact = (
  type: 'VoxelRollingContact',
  recursive?: boolean,
) => VoxelRollingContact
export type __union_func__type_str__recursive_bool_opt__ret_ComponentT_VoxelVehicle = (
  type: 'VoxelVehicle',
  recursive?: boolean,
) => VoxelVehicle
export type __union_func__type_str__recursive_bool_opt__ret_ComponentT_VoxelVolume = (
  type: 'VoxelVolume',
  recursive?: boolean,
) => VoxelVolume
export type __union_func__type_str__recursive_bool_opt__ret_ComponentT_WaterBody = (
  type: 'WaterBody',
  recursive?: boolean,
) => WaterBody
export type __union_func__type_str__recursive_bool_opt__ret_ComponentT_WaterSurface = (
  type: 'WaterSurface',
  recursive?: boolean,
) => WaterSurface
export type __union_func__type_str__recursive_bool_opt__ret_ComponentT_WaterWorld = (
  type: 'WaterWorld',
  recursive?: boolean,
) => WaterWorld
export type __union_func__type_str__recursive_bool_opt__ret_ComponentT_WorldPartitionCell = (
  type: 'WorldPartitionCell',
  recursive?: boolean,
) => WorldPartitionCell
export type __union_func__type_str__recursive_bool_opt__ret_ComponentT_WorldPartitionComponent = (
  type: 'WorldPartitionComponent',
  recursive?: boolean,
) => WorldPartitionComponent
export type __union_func__type_str__recursive_bool_opt__ret_ComponentT_Zone = (
  type: 'Zone',
  recursive?: boolean,
) => Zone
export type __union_func__type_str__recursive_bool_opt__ret_ComponentT =
  | __union_func__type_str__recursive_bool_opt__ret_ComponentT_AimOffset
  | __union_func__type_str__recursive_bool_opt__ret_ComponentT_AnimatedModel
  | __union_func__type_str__recursive_bool_opt__ret_ComponentT_AnimatedSprite2D
  | __union_func__type_str__recursive_bool_opt__ret_ComponentT_AnimationController
  | __union_func__type_str__recursive_bool_opt__ret_ComponentT_AnimationStateMachine
  | __union_func__type_str__recursive_bool_opt__ret_ComponentT_BillboardSet
  | __union_func__type_str__recursive_bool_opt__ret_ComponentT_Camera
  | __union_func__type_str__recursive_bool_opt__ret_ComponentT_CascadeParticleSystemInstance
  | __union_func__type_str__recursive_bool_opt__ret_ComponentT_CharacterComponent
  | __union_func__type_str__recursive_bool_opt__ret_ComponentT_CollisionBox2D
  | __union_func__type_str__recursive_bool_opt__ret_ComponentT_CollisionChain2D
  | __union_func__type_str__recursive_bool_opt__ret_ComponentT_CollisionCircle2D
  | __union_func__type_str__recursive_bool_opt__ret_ComponentT_CollisionEdge2D
  | __union_func__type_str__recursive_bool_opt__ret_ComponentT_CollisionPolygon2D
  | __union_func__type_str__recursive_bool_opt__ret_ComponentT_CollisionShape
  | __union_func__type_str__recursive_bool_opt__ret_ComponentT_CollisionShape2D
  | __union_func__type_str__recursive_bool_opt__ret_ComponentT_Component
  | __union_func__type_str__recursive_bool_opt__ret_ComponentT_Constraint
  | __union_func__type_str__recursive_bool_opt__ret_ComponentT_Constraint2D
  | __union_func__type_str__recursive_bool_opt__ret_ComponentT_ConstraintDistance2D
  | __union_func__type_str__recursive_bool_opt__ret_ComponentT_ConstraintFriction2D
  | __union_func__type_str__recursive_bool_opt__ret_ComponentT_ConstraintGear2D
  | __union_func__type_str__recursive_bool_opt__ret_ComponentT_ConstraintMotor2D
  | __union_func__type_str__recursive_bool_opt__ret_ComponentT_ConstraintMouse2D
  | __union_func__type_str__recursive_bool_opt__ret_ComponentT_ConstraintPrismatic2D
  | __union_func__type_str__recursive_bool_opt__ret_ComponentT_ConstraintPulley2D
  | __union_func__type_str__recursive_bool_opt__ret_ComponentT_ConstraintRevolute2D
  | __union_func__type_str__recursive_bool_opt__ret_ComponentT_ConstraintRope2D
  | __union_func__type_str__recursive_bool_opt__ret_ComponentT_ConstraintWeld2D
  | __union_func__type_str__recursive_bool_opt__ret_ComponentT_ConstraintWheel2D
  | __union_func__type_str__recursive_bool_opt__ret_ComponentT_CrowdAgent
  | __union_func__type_str__recursive_bool_opt__ret_ComponentT_CrowdManager
  | __union_func__type_str__recursive_bool_opt__ret_ComponentT_CustomGeometry
  | __union_func__type_str__recursive_bool_opt__ret_ComponentT_DebugRenderer
  | __union_func__type_str__recursive_bool_opt__ret_ComponentT_DecalSet
  | __union_func__type_str__recursive_bool_opt__ret_ComponentT_DepthOfField
  | __union_func__type_str__recursive_bool_opt__ret_ComponentT_Drawable
  | __union_func__type_str__recursive_bool_opt__ret_ComponentT_Drawable2D
  | __union_func__type_str__recursive_bool_opt__ret_ComponentT_DynamicNavigationMesh
  | __union_func__type_str__recursive_bool_opt__ret_ComponentT_FFTWaterSurface
  | __union_func__type_str__recursive_bool_opt__ret_ComponentT_GerstnerWaterSurface
  | __union_func__type_str__recursive_bool_opt__ret_ComponentT_GrassField
  | __union_func__type_str__recursive_bool_opt__ret_ComponentT_IKConstraint
  | __union_func__type_str__recursive_bool_opt__ret_ComponentT_IKEffector
  | __union_func__type_str__recursive_bool_opt__ret_ComponentT_IKSolver
  | __union_func__type_str__recursive_bool_opt__ret_ComponentT_KawaiiPhysics
  | __union_func__type_str__recursive_bool_opt__ret_ComponentT_KinematicCharacterController
  | __union_func__type_str__recursive_bool_opt__ret_ComponentT_Light
  | __union_func__type_str__recursive_bool_opt__ret_ComponentT_LocalFogVolume
  | __union_func__type_str__recursive_bool_opt__ret_ComponentT_LogicComponent
  | __union_func__type_str__recursive_bool_opt__ret_ComponentT_LuaScriptInstance
  | __union_func__type_str__recursive_bool_opt__ret_ComponentT_MergedStaticModel
  | __union_func__type_str__recursive_bool_opt__ret_ComponentT_NavArea
  | __union_func__type_str__recursive_bool_opt__ret_ComponentT_Navigable
  | __union_func__type_str__recursive_bool_opt__ret_ComponentT_NavigationMesh
  | __union_func__type_str__recursive_bool_opt__ret_ComponentT_NetworkPriority
  | __union_func__type_str__recursive_bool_opt__ret_ComponentT_Obstacle
  | __union_func__type_str__recursive_bool_opt__ret_ComponentT_Octree
  | __union_func__type_str__recursive_bool_opt__ret_ComponentT_OffMeshConnection
  | __union_func__type_str__recursive_bool_opt__ret_ComponentT_Paintable
  | __union_func__type_str__recursive_bool_opt__ret_ComponentT_ParticleEmitter
  | __union_func__type_str__recursive_bool_opt__ret_ComponentT_ParticleEmitter2D
  | __union_func__type_str__recursive_bool_opt__ret_ComponentT_PhysicsWorld
  | __union_func__type_str__recursive_bool_opt__ret_ComponentT_PhysicsWorld2D
  | __union_func__type_str__recursive_bool_opt__ret_ComponentT_PlaneWaterSurface
  | __union_func__type_str__recursive_bool_opt__ret_ComponentT_PrefabReference
  | __union_func__type_str__recursive_bool_opt__ret_ComponentT_ProceduralSky
  | __union_func__type_str__recursive_bool_opt__ret_ComponentT_RaycastVehicle
  | __union_func__type_str__recursive_bool_opt__ret_ComponentT_Renderer2D
  | __union_func__type_str__recursive_bool_opt__ret_ComponentT_RibbonTrail
  | __union_func__type_str__recursive_bool_opt__ret_ComponentT_RigidBody
  | __union_func__type_str__recursive_bool_opt__ret_ComponentT_RigidBody2D
  | __union_func__type_str__recursive_bool_opt__ret_ComponentT_SkinTextureBuffer
  | __union_func__type_str__recursive_bool_opt__ret_ComponentT_SkyAtmosphere
  | __union_func__type_str__recursive_bool_opt__ret_ComponentT_SkyLightCapture
  | __union_func__type_str__recursive_bool_opt__ret_ComponentT_Skybox
  | __union_func__type_str__recursive_bool_opt__ret_ComponentT_SoundListener
  | __union_func__type_str__recursive_bool_opt__ret_ComponentT_SoundSource
  | __union_func__type_str__recursive_bool_opt__ret_ComponentT_SoundSource3D
  | __union_func__type_str__recursive_bool_opt__ret_ComponentT_SplinePath
  | __union_func__type_str__recursive_bool_opt__ret_ComponentT_StaticModel
  | __union_func__type_str__recursive_bool_opt__ret_ComponentT_StaticModelGroup
  | __union_func__type_str__recursive_bool_opt__ret_ComponentT_StaticModelMerger
  | __union_func__type_str__recursive_bool_opt__ret_ComponentT_StaticSprite2D
  | __union_func__type_str__recursive_bool_opt__ret_ComponentT_StretchableSprite2D
  | __union_func__type_str__recursive_bool_opt__ret_ComponentT_Terrain
  | __union_func__type_str__recursive_bool_opt__ret_ComponentT_TerrainPatch
  | __union_func__type_str__recursive_bool_opt__ret_ComponentT_Text3D
  | __union_func__type_str__recursive_bool_opt__ret_ComponentT_TileMap2D
  | __union_func__type_str__recursive_bool_opt__ret_ComponentT_TileMapLayer2D
  | __union_func__type_str__recursive_bool_opt__ret_ComponentT_UIComponent
  | __union_func__type_str__recursive_bool_opt__ret_ComponentT_VolumetricCloud
  | __union_func__type_str__recursive_bool_opt__ret_ComponentT_VoxelAssembly
  | __union_func__type_str__recursive_bool_opt__ret_ComponentT_VoxelCharacterController
  | __union_func__type_str__recursive_bool_opt__ret_ComponentT_VoxelConstraint
  | __union_func__type_str__recursive_bool_opt__ret_ComponentT_VoxelPhysicsWorld
  | __union_func__type_str__recursive_bool_opt__ret_ComponentT_VoxelRollingContact
  | __union_func__type_str__recursive_bool_opt__ret_ComponentT_VoxelVehicle
  | __union_func__type_str__recursive_bool_opt__ret_ComponentT_VoxelVolume
  | __union_func__type_str__recursive_bool_opt__ret_ComponentT_WaterBody
  | __union_func__type_str__recursive_bool_opt__ret_ComponentT_WaterSurface
  | __union_func__type_str__recursive_bool_opt__ret_ComponentT_WaterWorld
  | __union_func__type_str__recursive_bool_opt__ret_ComponentT_WorldPartitionCell
  | __union_func__type_str__recursive_bool_opt__ret_ComponentT_WorldPartitionComponent
  | __union_func__type_str__recursive_bool_opt__ret_ComponentT_Zone
export type __union_func__type_str__mode_CreateMode_opt__id_int_opt__ret_ComponentT_AimOffset = (
  type: 'AimOffset',
  mode?: CreateMode,
  id?: number,
) => AimOffset
export type __union_func__type_str__mode_CreateMode_opt__id_int_opt__ret_ComponentT_AnimatedModel =
  (type: 'AnimatedModel', mode?: CreateMode, id?: number) => AnimatedModel
export type __union_func__type_str__mode_CreateMode_opt__id_int_opt__ret_ComponentT_AnimatedSprite2D =
  (type: 'AnimatedSprite2D', mode?: CreateMode, id?: number) => AnimatedSprite2D
export type __union_func__type_str__mode_CreateMode_opt__id_int_opt__ret_ComponentT_AnimationController =
  (type: 'AnimationController', mode?: CreateMode, id?: number) => AnimationController
export type __union_func__type_str__mode_CreateMode_opt__id_int_opt__ret_ComponentT_AnimationStateMachine =
  (type: 'AnimationStateMachine', mode?: CreateMode, id?: number) => AnimationStateMachine
export type __union_func__type_str__mode_CreateMode_opt__id_int_opt__ret_ComponentT_BillboardSet = (
  type: 'BillboardSet',
  mode?: CreateMode,
  id?: number,
) => BillboardSet
export type __union_func__type_str__mode_CreateMode_opt__id_int_opt__ret_ComponentT_Camera = (
  type: 'Camera',
  mode?: CreateMode,
  id?: number,
) => Camera
export type __union_func__type_str__mode_CreateMode_opt__id_int_opt__ret_ComponentT_CascadeParticleSystemInstance =
  (
    type: 'CascadeParticleSystemInstance',
    mode?: CreateMode,
    id?: number,
  ) => CascadeParticleSystemInstance
export type __union_func__type_str__mode_CreateMode_opt__id_int_opt__ret_ComponentT_CharacterComponent =
  (type: 'CharacterComponent', mode?: CreateMode, id?: number) => CharacterComponent
export type __union_func__type_str__mode_CreateMode_opt__id_int_opt__ret_ComponentT_CollisionBox2D =
  (type: 'CollisionBox2D', mode?: CreateMode, id?: number) => CollisionBox2D
export type __union_func__type_str__mode_CreateMode_opt__id_int_opt__ret_ComponentT_CollisionChain2D =
  (type: 'CollisionChain2D', mode?: CreateMode, id?: number) => CollisionChain2D
export type __union_func__type_str__mode_CreateMode_opt__id_int_opt__ret_ComponentT_CollisionCircle2D =
  (type: 'CollisionCircle2D', mode?: CreateMode, id?: number) => CollisionCircle2D
export type __union_func__type_str__mode_CreateMode_opt__id_int_opt__ret_ComponentT_CollisionEdge2D =
  (type: 'CollisionEdge2D', mode?: CreateMode, id?: number) => CollisionEdge2D
export type __union_func__type_str__mode_CreateMode_opt__id_int_opt__ret_ComponentT_CollisionPolygon2D =
  (type: 'CollisionPolygon2D', mode?: CreateMode, id?: number) => CollisionPolygon2D
export type __union_func__type_str__mode_CreateMode_opt__id_int_opt__ret_ComponentT_CollisionShape =
  (type: 'CollisionShape', mode?: CreateMode, id?: number) => CollisionShape
export type __union_func__type_str__mode_CreateMode_opt__id_int_opt__ret_ComponentT_CollisionShape2D =
  (type: 'CollisionShape2D', mode?: CreateMode, id?: number) => CollisionShape2D
export type __union_func__type_str__mode_CreateMode_opt__id_int_opt__ret_ComponentT_Component = (
  type: 'Component',
  mode?: CreateMode,
  id?: number,
) => Component
export type __union_func__type_str__mode_CreateMode_opt__id_int_opt__ret_ComponentT_Constraint = (
  type: 'Constraint',
  mode?: CreateMode,
  id?: number,
) => Constraint
export type __union_func__type_str__mode_CreateMode_opt__id_int_opt__ret_ComponentT_Constraint2D = (
  type: 'Constraint2D',
  mode?: CreateMode,
  id?: number,
) => Constraint2D
export type __union_func__type_str__mode_CreateMode_opt__id_int_opt__ret_ComponentT_ConstraintDistance2D =
  (type: 'ConstraintDistance2D', mode?: CreateMode, id?: number) => ConstraintDistance2D
export type __union_func__type_str__mode_CreateMode_opt__id_int_opt__ret_ComponentT_ConstraintFriction2D =
  (type: 'ConstraintFriction2D', mode?: CreateMode, id?: number) => ConstraintFriction2D
export type __union_func__type_str__mode_CreateMode_opt__id_int_opt__ret_ComponentT_ConstraintGear2D =
  (type: 'ConstraintGear2D', mode?: CreateMode, id?: number) => ConstraintGear2D
export type __union_func__type_str__mode_CreateMode_opt__id_int_opt__ret_ComponentT_ConstraintMotor2D =
  (type: 'ConstraintMotor2D', mode?: CreateMode, id?: number) => ConstraintMotor2D
export type __union_func__type_str__mode_CreateMode_opt__id_int_opt__ret_ComponentT_ConstraintMouse2D =
  (type: 'ConstraintMouse2D', mode?: CreateMode, id?: number) => ConstraintMouse2D
export type __union_func__type_str__mode_CreateMode_opt__id_int_opt__ret_ComponentT_ConstraintPrismatic2D =
  (type: 'ConstraintPrismatic2D', mode?: CreateMode, id?: number) => ConstraintPrismatic2D
export type __union_func__type_str__mode_CreateMode_opt__id_int_opt__ret_ComponentT_ConstraintPulley2D =
  (type: 'ConstraintPulley2D', mode?: CreateMode, id?: number) => ConstraintPulley2D
export type __union_func__type_str__mode_CreateMode_opt__id_int_opt__ret_ComponentT_ConstraintRevolute2D =
  (type: 'ConstraintRevolute2D', mode?: CreateMode, id?: number) => ConstraintRevolute2D
export type __union_func__type_str__mode_CreateMode_opt__id_int_opt__ret_ComponentT_ConstraintRope2D =
  (type: 'ConstraintRope2D', mode?: CreateMode, id?: number) => ConstraintRope2D
export type __union_func__type_str__mode_CreateMode_opt__id_int_opt__ret_ComponentT_ConstraintWeld2D =
  (type: 'ConstraintWeld2D', mode?: CreateMode, id?: number) => ConstraintWeld2D
export type __union_func__type_str__mode_CreateMode_opt__id_int_opt__ret_ComponentT_ConstraintWheel2D =
  (type: 'ConstraintWheel2D', mode?: CreateMode, id?: number) => ConstraintWheel2D
export type __union_func__type_str__mode_CreateMode_opt__id_int_opt__ret_ComponentT_CrowdAgent = (
  type: 'CrowdAgent',
  mode?: CreateMode,
  id?: number,
) => CrowdAgent
export type __union_func__type_str__mode_CreateMode_opt__id_int_opt__ret_ComponentT_CrowdManager = (
  type: 'CrowdManager',
  mode?: CreateMode,
  id?: number,
) => CrowdManager
export type __union_func__type_str__mode_CreateMode_opt__id_int_opt__ret_ComponentT_CustomGeometry =
  (type: 'CustomGeometry', mode?: CreateMode, id?: number) => CustomGeometry
export type __union_func__type_str__mode_CreateMode_opt__id_int_opt__ret_ComponentT_DebugRenderer =
  (type: 'DebugRenderer', mode?: CreateMode, id?: number) => DebugRenderer
export type __union_func__type_str__mode_CreateMode_opt__id_int_opt__ret_ComponentT_DecalSet = (
  type: 'DecalSet',
  mode?: CreateMode,
  id?: number,
) => DecalSet
export type __union_func__type_str__mode_CreateMode_opt__id_int_opt__ret_ComponentT_DepthOfField = (
  type: 'DepthOfField',
  mode?: CreateMode,
  id?: number,
) => DepthOfField
export type __union_func__type_str__mode_CreateMode_opt__id_int_opt__ret_ComponentT_Drawable = (
  type: 'Drawable',
  mode?: CreateMode,
  id?: number,
) => Drawable
export type __union_func__type_str__mode_CreateMode_opt__id_int_opt__ret_ComponentT_Drawable2D = (
  type: 'Drawable2D',
  mode?: CreateMode,
  id?: number,
) => Drawable2D
export type __union_func__type_str__mode_CreateMode_opt__id_int_opt__ret_ComponentT_DynamicNavigationMesh =
  (type: 'DynamicNavigationMesh', mode?: CreateMode, id?: number) => DynamicNavigationMesh
export type __union_func__type_str__mode_CreateMode_opt__id_int_opt__ret_ComponentT_FFTWaterSurface =
  (type: 'FFTWaterSurface', mode?: CreateMode, id?: number) => FFTWaterSurface
export type __union_func__type_str__mode_CreateMode_opt__id_int_opt__ret_ComponentT_GerstnerWaterSurface =
  (type: 'GerstnerWaterSurface', mode?: CreateMode, id?: number) => GerstnerWaterSurface
export type __union_func__type_str__mode_CreateMode_opt__id_int_opt__ret_ComponentT_GrassField = (
  type: 'GrassField',
  mode?: CreateMode,
  id?: number,
) => GrassField
export type __union_func__type_str__mode_CreateMode_opt__id_int_opt__ret_ComponentT_IKConstraint = (
  type: 'IKConstraint',
  mode?: CreateMode,
  id?: number,
) => IKConstraint
export type __union_func__type_str__mode_CreateMode_opt__id_int_opt__ret_ComponentT_IKEffector = (
  type: 'IKEffector',
  mode?: CreateMode,
  id?: number,
) => IKEffector
export type __union_func__type_str__mode_CreateMode_opt__id_int_opt__ret_ComponentT_IKSolver = (
  type: 'IKSolver',
  mode?: CreateMode,
  id?: number,
) => IKSolver
export type __union_func__type_str__mode_CreateMode_opt__id_int_opt__ret_ComponentT_KawaiiPhysics =
  (type: 'KawaiiPhysics', mode?: CreateMode, id?: number) => KawaiiPhysics
export type __union_func__type_str__mode_CreateMode_opt__id_int_opt__ret_ComponentT_KinematicCharacterController =
  (
    type: 'KinematicCharacterController',
    mode?: CreateMode,
    id?: number,
  ) => KinematicCharacterController
export type __union_func__type_str__mode_CreateMode_opt__id_int_opt__ret_ComponentT_Light = (
  type: 'Light',
  mode?: CreateMode,
  id?: number,
) => Light
export type __union_func__type_str__mode_CreateMode_opt__id_int_opt__ret_ComponentT_LocalFogVolume =
  (type: 'LocalFogVolume', mode?: CreateMode, id?: number) => LocalFogVolume
export type __union_func__type_str__mode_CreateMode_opt__id_int_opt__ret_ComponentT_LogicComponent =
  (type: 'LogicComponent', mode?: CreateMode, id?: number) => LogicComponent
export type __union_func__type_str__mode_CreateMode_opt__id_int_opt__ret_ComponentT_LuaScriptInstance =
  (type: 'LuaScriptInstance', mode?: CreateMode, id?: number) => LuaScriptInstance
export type __union_func__type_str__mode_CreateMode_opt__id_int_opt__ret_ComponentT_MergedStaticModel =
  (type: 'MergedStaticModel', mode?: CreateMode, id?: number) => MergedStaticModel
export type __union_func__type_str__mode_CreateMode_opt__id_int_opt__ret_ComponentT_NavArea = (
  type: 'NavArea',
  mode?: CreateMode,
  id?: number,
) => NavArea
export type __union_func__type_str__mode_CreateMode_opt__id_int_opt__ret_ComponentT_Navigable = (
  type: 'Navigable',
  mode?: CreateMode,
  id?: number,
) => Navigable
export type __union_func__type_str__mode_CreateMode_opt__id_int_opt__ret_ComponentT_NavigationMesh =
  (type: 'NavigationMesh', mode?: CreateMode, id?: number) => NavigationMesh
export type __union_func__type_str__mode_CreateMode_opt__id_int_opt__ret_ComponentT_NetworkPriority =
  (type: 'NetworkPriority', mode?: CreateMode, id?: number) => NetworkPriority
export type __union_func__type_str__mode_CreateMode_opt__id_int_opt__ret_ComponentT_Obstacle = (
  type: 'Obstacle',
  mode?: CreateMode,
  id?: number,
) => Obstacle
export type __union_func__type_str__mode_CreateMode_opt__id_int_opt__ret_ComponentT_Octree = (
  type: 'Octree',
  mode?: CreateMode,
  id?: number,
) => Octree
export type __union_func__type_str__mode_CreateMode_opt__id_int_opt__ret_ComponentT_OffMeshConnection =
  (type: 'OffMeshConnection', mode?: CreateMode, id?: number) => OffMeshConnection
export type __union_func__type_str__mode_CreateMode_opt__id_int_opt__ret_ComponentT_Paintable = (
  type: 'Paintable',
  mode?: CreateMode,
  id?: number,
) => Paintable
export type __union_func__type_str__mode_CreateMode_opt__id_int_opt__ret_ComponentT_ParticleEmitter =
  (type: 'ParticleEmitter', mode?: CreateMode, id?: number) => ParticleEmitter
export type __union_func__type_str__mode_CreateMode_opt__id_int_opt__ret_ComponentT_ParticleEmitter2D =
  (type: 'ParticleEmitter2D', mode?: CreateMode, id?: number) => ParticleEmitter2D
export type __union_func__type_str__mode_CreateMode_opt__id_int_opt__ret_ComponentT_PhysicsWorld = (
  type: 'PhysicsWorld',
  mode?: CreateMode,
  id?: number,
) => PhysicsWorld
export type __union_func__type_str__mode_CreateMode_opt__id_int_opt__ret_ComponentT_PhysicsWorld2D =
  (type: 'PhysicsWorld2D', mode?: CreateMode, id?: number) => PhysicsWorld2D
export type __union_func__type_str__mode_CreateMode_opt__id_int_opt__ret_ComponentT_PlaneWaterSurface =
  (type: 'PlaneWaterSurface', mode?: CreateMode, id?: number) => PlaneWaterSurface
export type __union_func__type_str__mode_CreateMode_opt__id_int_opt__ret_ComponentT_PrefabReference =
  (type: 'PrefabReference', mode?: CreateMode, id?: number) => PrefabReference
export type __union_func__type_str__mode_CreateMode_opt__id_int_opt__ret_ComponentT_ProceduralSky =
  (type: 'ProceduralSky', mode?: CreateMode, id?: number) => ProceduralSky
export type __union_func__type_str__mode_CreateMode_opt__id_int_opt__ret_ComponentT_RaycastVehicle =
  (type: 'RaycastVehicle', mode?: CreateMode, id?: number) => RaycastVehicle
export type __union_func__type_str__mode_CreateMode_opt__id_int_opt__ret_ComponentT_Renderer2D = (
  type: 'Renderer2D',
  mode?: CreateMode,
  id?: number,
) => Renderer2D
export type __union_func__type_str__mode_CreateMode_opt__id_int_opt__ret_ComponentT_RibbonTrail = (
  type: 'RibbonTrail',
  mode?: CreateMode,
  id?: number,
) => RibbonTrail
export type __union_func__type_str__mode_CreateMode_opt__id_int_opt__ret_ComponentT_RigidBody = (
  type: 'RigidBody',
  mode?: CreateMode,
  id?: number,
) => RigidBody
export type __union_func__type_str__mode_CreateMode_opt__id_int_opt__ret_ComponentT_RigidBody2D = (
  type: 'RigidBody2D',
  mode?: CreateMode,
  id?: number,
) => RigidBody2D
export type __union_func__type_str__mode_CreateMode_opt__id_int_opt__ret_ComponentT_SkinTextureBuffer =
  (type: 'SkinTextureBuffer', mode?: CreateMode, id?: number) => SkinTextureBuffer
export type __union_func__type_str__mode_CreateMode_opt__id_int_opt__ret_ComponentT_SkyAtmosphere =
  (type: 'SkyAtmosphere', mode?: CreateMode, id?: number) => SkyAtmosphere
export type __union_func__type_str__mode_CreateMode_opt__id_int_opt__ret_ComponentT_SkyLightCapture =
  (type: 'SkyLightCapture', mode?: CreateMode, id?: number) => SkyLightCapture
export type __union_func__type_str__mode_CreateMode_opt__id_int_opt__ret_ComponentT_Skybox = (
  type: 'Skybox',
  mode?: CreateMode,
  id?: number,
) => Skybox
export type __union_func__type_str__mode_CreateMode_opt__id_int_opt__ret_ComponentT_SoundListener =
  (type: 'SoundListener', mode?: CreateMode, id?: number) => SoundListener
export type __union_func__type_str__mode_CreateMode_opt__id_int_opt__ret_ComponentT_SoundSource = (
  type: 'SoundSource',
  mode?: CreateMode,
  id?: number,
) => SoundSource
export type __union_func__type_str__mode_CreateMode_opt__id_int_opt__ret_ComponentT_SoundSource3D =
  (type: 'SoundSource3D', mode?: CreateMode, id?: number) => SoundSource3D
export type __union_func__type_str__mode_CreateMode_opt__id_int_opt__ret_ComponentT_SplinePath = (
  type: 'SplinePath',
  mode?: CreateMode,
  id?: number,
) => SplinePath
export type __union_func__type_str__mode_CreateMode_opt__id_int_opt__ret_ComponentT_StaticModel = (
  type: 'StaticModel',
  mode?: CreateMode,
  id?: number,
) => StaticModel
export type __union_func__type_str__mode_CreateMode_opt__id_int_opt__ret_ComponentT_StaticModelGroup =
  (type: 'StaticModelGroup', mode?: CreateMode, id?: number) => StaticModelGroup
export type __union_func__type_str__mode_CreateMode_opt__id_int_opt__ret_ComponentT_StaticModelMerger =
  (type: 'StaticModelMerger', mode?: CreateMode, id?: number) => StaticModelMerger
export type __union_func__type_str__mode_CreateMode_opt__id_int_opt__ret_ComponentT_StaticSprite2D =
  (type: 'StaticSprite2D', mode?: CreateMode, id?: number) => StaticSprite2D
export type __union_func__type_str__mode_CreateMode_opt__id_int_opt__ret_ComponentT_StretchableSprite2D =
  (type: 'StretchableSprite2D', mode?: CreateMode, id?: number) => StretchableSprite2D
export type __union_func__type_str__mode_CreateMode_opt__id_int_opt__ret_ComponentT_Terrain = (
  type: 'Terrain',
  mode?: CreateMode,
  id?: number,
) => Terrain
export type __union_func__type_str__mode_CreateMode_opt__id_int_opt__ret_ComponentT_TerrainPatch = (
  type: 'TerrainPatch',
  mode?: CreateMode,
  id?: number,
) => TerrainPatch
export type __union_func__type_str__mode_CreateMode_opt__id_int_opt__ret_ComponentT_Text3D = (
  type: 'Text3D',
  mode?: CreateMode,
  id?: number,
) => Text3D
export type __union_func__type_str__mode_CreateMode_opt__id_int_opt__ret_ComponentT_TileMap2D = (
  type: 'TileMap2D',
  mode?: CreateMode,
  id?: number,
) => TileMap2D
export type __union_func__type_str__mode_CreateMode_opt__id_int_opt__ret_ComponentT_TileMapLayer2D =
  (type: 'TileMapLayer2D', mode?: CreateMode, id?: number) => TileMapLayer2D
export type __union_func__type_str__mode_CreateMode_opt__id_int_opt__ret_ComponentT_UIComponent = (
  type: 'UIComponent',
  mode?: CreateMode,
  id?: number,
) => UIComponent
export type __union_func__type_str__mode_CreateMode_opt__id_int_opt__ret_ComponentT_VolumetricCloud =
  (type: 'VolumetricCloud', mode?: CreateMode, id?: number) => VolumetricCloud
export type __union_func__type_str__mode_CreateMode_opt__id_int_opt__ret_ComponentT_VoxelAssembly =
  (type: 'VoxelAssembly', mode?: CreateMode, id?: number) => VoxelAssembly
export type __union_func__type_str__mode_CreateMode_opt__id_int_opt__ret_ComponentT_VoxelCharacterController =
  (type: 'VoxelCharacterController', mode?: CreateMode, id?: number) => VoxelCharacterController
export type __union_func__type_str__mode_CreateMode_opt__id_int_opt__ret_ComponentT_VoxelConstraint =
  (type: 'VoxelConstraint', mode?: CreateMode, id?: number) => VoxelConstraint
export type __union_func__type_str__mode_CreateMode_opt__id_int_opt__ret_ComponentT_VoxelPhysicsWorld =
  (type: 'VoxelPhysicsWorld', mode?: CreateMode, id?: number) => VoxelPhysicsWorld
export type __union_func__type_str__mode_CreateMode_opt__id_int_opt__ret_ComponentT_VoxelRollingContact =
  (type: 'VoxelRollingContact', mode?: CreateMode, id?: number) => VoxelRollingContact
export type __union_func__type_str__mode_CreateMode_opt__id_int_opt__ret_ComponentT_VoxelVehicle = (
  type: 'VoxelVehicle',
  mode?: CreateMode,
  id?: number,
) => VoxelVehicle
export type __union_func__type_str__mode_CreateMode_opt__id_int_opt__ret_ComponentT_VoxelVolume = (
  type: 'VoxelVolume',
  mode?: CreateMode,
  id?: number,
) => VoxelVolume
export type __union_func__type_str__mode_CreateMode_opt__id_int_opt__ret_ComponentT_WaterBody = (
  type: 'WaterBody',
  mode?: CreateMode,
  id?: number,
) => WaterBody
export type __union_func__type_str__mode_CreateMode_opt__id_int_opt__ret_ComponentT_WaterSurface = (
  type: 'WaterSurface',
  mode?: CreateMode,
  id?: number,
) => WaterSurface
export type __union_func__type_str__mode_CreateMode_opt__id_int_opt__ret_ComponentT_WaterWorld = (
  type: 'WaterWorld',
  mode?: CreateMode,
  id?: number,
) => WaterWorld
export type __union_func__type_str__mode_CreateMode_opt__id_int_opt__ret_ComponentT_WorldPartitionCell =
  (type: 'WorldPartitionCell', mode?: CreateMode, id?: number) => WorldPartitionCell
export type __union_func__type_str__mode_CreateMode_opt__id_int_opt__ret_ComponentT_WorldPartitionComponent =
  (type: 'WorldPartitionComponent', mode?: CreateMode, id?: number) => WorldPartitionComponent
export type __union_func__type_str__mode_CreateMode_opt__id_int_opt__ret_ComponentT_Zone = (
  type: 'Zone',
  mode?: CreateMode,
  id?: number,
) => Zone
export type __union_func__type_str__mode_CreateMode_opt__id_int_opt__ret_ComponentT =
  | __union_func__type_str__mode_CreateMode_opt__id_int_opt__ret_ComponentT_AimOffset
  | __union_func__type_str__mode_CreateMode_opt__id_int_opt__ret_ComponentT_AnimatedModel
  | __union_func__type_str__mode_CreateMode_opt__id_int_opt__ret_ComponentT_AnimatedSprite2D
  | __union_func__type_str__mode_CreateMode_opt__id_int_opt__ret_ComponentT_AnimationController
  | __union_func__type_str__mode_CreateMode_opt__id_int_opt__ret_ComponentT_AnimationStateMachine
  | __union_func__type_str__mode_CreateMode_opt__id_int_opt__ret_ComponentT_BillboardSet
  | __union_func__type_str__mode_CreateMode_opt__id_int_opt__ret_ComponentT_Camera
  | __union_func__type_str__mode_CreateMode_opt__id_int_opt__ret_ComponentT_CascadeParticleSystemInstance
  | __union_func__type_str__mode_CreateMode_opt__id_int_opt__ret_ComponentT_CharacterComponent
  | __union_func__type_str__mode_CreateMode_opt__id_int_opt__ret_ComponentT_CollisionBox2D
  | __union_func__type_str__mode_CreateMode_opt__id_int_opt__ret_ComponentT_CollisionChain2D
  | __union_func__type_str__mode_CreateMode_opt__id_int_opt__ret_ComponentT_CollisionCircle2D
  | __union_func__type_str__mode_CreateMode_opt__id_int_opt__ret_ComponentT_CollisionEdge2D
  | __union_func__type_str__mode_CreateMode_opt__id_int_opt__ret_ComponentT_CollisionPolygon2D
  | __union_func__type_str__mode_CreateMode_opt__id_int_opt__ret_ComponentT_CollisionShape
  | __union_func__type_str__mode_CreateMode_opt__id_int_opt__ret_ComponentT_CollisionShape2D
  | __union_func__type_str__mode_CreateMode_opt__id_int_opt__ret_ComponentT_Component
  | __union_func__type_str__mode_CreateMode_opt__id_int_opt__ret_ComponentT_Constraint
  | __union_func__type_str__mode_CreateMode_opt__id_int_opt__ret_ComponentT_Constraint2D
  | __union_func__type_str__mode_CreateMode_opt__id_int_opt__ret_ComponentT_ConstraintDistance2D
  | __union_func__type_str__mode_CreateMode_opt__id_int_opt__ret_ComponentT_ConstraintFriction2D
  | __union_func__type_str__mode_CreateMode_opt__id_int_opt__ret_ComponentT_ConstraintGear2D
  | __union_func__type_str__mode_CreateMode_opt__id_int_opt__ret_ComponentT_ConstraintMotor2D
  | __union_func__type_str__mode_CreateMode_opt__id_int_opt__ret_ComponentT_ConstraintMouse2D
  | __union_func__type_str__mode_CreateMode_opt__id_int_opt__ret_ComponentT_ConstraintPrismatic2D
  | __union_func__type_str__mode_CreateMode_opt__id_int_opt__ret_ComponentT_ConstraintPulley2D
  | __union_func__type_str__mode_CreateMode_opt__id_int_opt__ret_ComponentT_ConstraintRevolute2D
  | __union_func__type_str__mode_CreateMode_opt__id_int_opt__ret_ComponentT_ConstraintRope2D
  | __union_func__type_str__mode_CreateMode_opt__id_int_opt__ret_ComponentT_ConstraintWeld2D
  | __union_func__type_str__mode_CreateMode_opt__id_int_opt__ret_ComponentT_ConstraintWheel2D
  | __union_func__type_str__mode_CreateMode_opt__id_int_opt__ret_ComponentT_CrowdAgent
  | __union_func__type_str__mode_CreateMode_opt__id_int_opt__ret_ComponentT_CrowdManager
  | __union_func__type_str__mode_CreateMode_opt__id_int_opt__ret_ComponentT_CustomGeometry
  | __union_func__type_str__mode_CreateMode_opt__id_int_opt__ret_ComponentT_DebugRenderer
  | __union_func__type_str__mode_CreateMode_opt__id_int_opt__ret_ComponentT_DecalSet
  | __union_func__type_str__mode_CreateMode_opt__id_int_opt__ret_ComponentT_DepthOfField
  | __union_func__type_str__mode_CreateMode_opt__id_int_opt__ret_ComponentT_Drawable
  | __union_func__type_str__mode_CreateMode_opt__id_int_opt__ret_ComponentT_Drawable2D
  | __union_func__type_str__mode_CreateMode_opt__id_int_opt__ret_ComponentT_DynamicNavigationMesh
  | __union_func__type_str__mode_CreateMode_opt__id_int_opt__ret_ComponentT_FFTWaterSurface
  | __union_func__type_str__mode_CreateMode_opt__id_int_opt__ret_ComponentT_GerstnerWaterSurface
  | __union_func__type_str__mode_CreateMode_opt__id_int_opt__ret_ComponentT_GrassField
  | __union_func__type_str__mode_CreateMode_opt__id_int_opt__ret_ComponentT_IKConstraint
  | __union_func__type_str__mode_CreateMode_opt__id_int_opt__ret_ComponentT_IKEffector
  | __union_func__type_str__mode_CreateMode_opt__id_int_opt__ret_ComponentT_IKSolver
  | __union_func__type_str__mode_CreateMode_opt__id_int_opt__ret_ComponentT_KawaiiPhysics
  | __union_func__type_str__mode_CreateMode_opt__id_int_opt__ret_ComponentT_KinematicCharacterController
  | __union_func__type_str__mode_CreateMode_opt__id_int_opt__ret_ComponentT_Light
  | __union_func__type_str__mode_CreateMode_opt__id_int_opt__ret_ComponentT_LocalFogVolume
  | __union_func__type_str__mode_CreateMode_opt__id_int_opt__ret_ComponentT_LogicComponent
  | __union_func__type_str__mode_CreateMode_opt__id_int_opt__ret_ComponentT_LuaScriptInstance
  | __union_func__type_str__mode_CreateMode_opt__id_int_opt__ret_ComponentT_MergedStaticModel
  | __union_func__type_str__mode_CreateMode_opt__id_int_opt__ret_ComponentT_NavArea
  | __union_func__type_str__mode_CreateMode_opt__id_int_opt__ret_ComponentT_Navigable
  | __union_func__type_str__mode_CreateMode_opt__id_int_opt__ret_ComponentT_NavigationMesh
  | __union_func__type_str__mode_CreateMode_opt__id_int_opt__ret_ComponentT_NetworkPriority
  | __union_func__type_str__mode_CreateMode_opt__id_int_opt__ret_ComponentT_Obstacle
  | __union_func__type_str__mode_CreateMode_opt__id_int_opt__ret_ComponentT_Octree
  | __union_func__type_str__mode_CreateMode_opt__id_int_opt__ret_ComponentT_OffMeshConnection
  | __union_func__type_str__mode_CreateMode_opt__id_int_opt__ret_ComponentT_Paintable
  | __union_func__type_str__mode_CreateMode_opt__id_int_opt__ret_ComponentT_ParticleEmitter
  | __union_func__type_str__mode_CreateMode_opt__id_int_opt__ret_ComponentT_ParticleEmitter2D
  | __union_func__type_str__mode_CreateMode_opt__id_int_opt__ret_ComponentT_PhysicsWorld
  | __union_func__type_str__mode_CreateMode_opt__id_int_opt__ret_ComponentT_PhysicsWorld2D
  | __union_func__type_str__mode_CreateMode_opt__id_int_opt__ret_ComponentT_PlaneWaterSurface
  | __union_func__type_str__mode_CreateMode_opt__id_int_opt__ret_ComponentT_PrefabReference
  | __union_func__type_str__mode_CreateMode_opt__id_int_opt__ret_ComponentT_ProceduralSky
  | __union_func__type_str__mode_CreateMode_opt__id_int_opt__ret_ComponentT_RaycastVehicle
  | __union_func__type_str__mode_CreateMode_opt__id_int_opt__ret_ComponentT_Renderer2D
  | __union_func__type_str__mode_CreateMode_opt__id_int_opt__ret_ComponentT_RibbonTrail
  | __union_func__type_str__mode_CreateMode_opt__id_int_opt__ret_ComponentT_RigidBody
  | __union_func__type_str__mode_CreateMode_opt__id_int_opt__ret_ComponentT_RigidBody2D
  | __union_func__type_str__mode_CreateMode_opt__id_int_opt__ret_ComponentT_SkinTextureBuffer
  | __union_func__type_str__mode_CreateMode_opt__id_int_opt__ret_ComponentT_SkyAtmosphere
  | __union_func__type_str__mode_CreateMode_opt__id_int_opt__ret_ComponentT_SkyLightCapture
  | __union_func__type_str__mode_CreateMode_opt__id_int_opt__ret_ComponentT_Skybox
  | __union_func__type_str__mode_CreateMode_opt__id_int_opt__ret_ComponentT_SoundListener
  | __union_func__type_str__mode_CreateMode_opt__id_int_opt__ret_ComponentT_SoundSource
  | __union_func__type_str__mode_CreateMode_opt__id_int_opt__ret_ComponentT_SoundSource3D
  | __union_func__type_str__mode_CreateMode_opt__id_int_opt__ret_ComponentT_SplinePath
  | __union_func__type_str__mode_CreateMode_opt__id_int_opt__ret_ComponentT_StaticModel
  | __union_func__type_str__mode_CreateMode_opt__id_int_opt__ret_ComponentT_StaticModelGroup
  | __union_func__type_str__mode_CreateMode_opt__id_int_opt__ret_ComponentT_StaticModelMerger
  | __union_func__type_str__mode_CreateMode_opt__id_int_opt__ret_ComponentT_StaticSprite2D
  | __union_func__type_str__mode_CreateMode_opt__id_int_opt__ret_ComponentT_StretchableSprite2D
  | __union_func__type_str__mode_CreateMode_opt__id_int_opt__ret_ComponentT_Terrain
  | __union_func__type_str__mode_CreateMode_opt__id_int_opt__ret_ComponentT_TerrainPatch
  | __union_func__type_str__mode_CreateMode_opt__id_int_opt__ret_ComponentT_Text3D
  | __union_func__type_str__mode_CreateMode_opt__id_int_opt__ret_ComponentT_TileMap2D
  | __union_func__type_str__mode_CreateMode_opt__id_int_opt__ret_ComponentT_TileMapLayer2D
  | __union_func__type_str__mode_CreateMode_opt__id_int_opt__ret_ComponentT_UIComponent
  | __union_func__type_str__mode_CreateMode_opt__id_int_opt__ret_ComponentT_VolumetricCloud
  | __union_func__type_str__mode_CreateMode_opt__id_int_opt__ret_ComponentT_VoxelAssembly
  | __union_func__type_str__mode_CreateMode_opt__id_int_opt__ret_ComponentT_VoxelCharacterController
  | __union_func__type_str__mode_CreateMode_opt__id_int_opt__ret_ComponentT_VoxelConstraint
  | __union_func__type_str__mode_CreateMode_opt__id_int_opt__ret_ComponentT_VoxelPhysicsWorld
  | __union_func__type_str__mode_CreateMode_opt__id_int_opt__ret_ComponentT_VoxelRollingContact
  | __union_func__type_str__mode_CreateMode_opt__id_int_opt__ret_ComponentT_VoxelVehicle
  | __union_func__type_str__mode_CreateMode_opt__id_int_opt__ret_ComponentT_VoxelVolume
  | __union_func__type_str__mode_CreateMode_opt__id_int_opt__ret_ComponentT_WaterBody
  | __union_func__type_str__mode_CreateMode_opt__id_int_opt__ret_ComponentT_WaterSurface
  | __union_func__type_str__mode_CreateMode_opt__id_int_opt__ret_ComponentT_WaterWorld
  | __union_func__type_str__mode_CreateMode_opt__id_int_opt__ret_ComponentT_WorldPartitionCell
  | __union_func__type_str__mode_CreateMode_opt__id_int_opt__ret_ComponentT_WorldPartitionComponent
  | __union_func__type_str__mode_CreateMode_opt__id_int_opt__ret_ComponentT_Zone
export type __union_func__type_str__recursive_bool_opt__ret_ComponentT_AimOffset_arr = (
  type: 'AimOffset',
  recursive?: boolean,
) => ReadonlyArray<AimOffset>
export type __union_func__type_str__recursive_bool_opt__ret_ComponentT_AnimatedModel_arr = (
  type: 'AnimatedModel',
  recursive?: boolean,
) => ReadonlyArray<AnimatedModel>
export type __union_func__type_str__recursive_bool_opt__ret_ComponentT_AnimatedSprite2D_arr = (
  type: 'AnimatedSprite2D',
  recursive?: boolean,
) => ReadonlyArray<AnimatedSprite2D>
export type __union_func__type_str__recursive_bool_opt__ret_ComponentT_AnimationController_arr = (
  type: 'AnimationController',
  recursive?: boolean,
) => ReadonlyArray<AnimationController>
export type __union_func__type_str__recursive_bool_opt__ret_ComponentT_AnimationStateMachine_arr = (
  type: 'AnimationStateMachine',
  recursive?: boolean,
) => ReadonlyArray<AnimationStateMachine>
export type __union_func__type_str__recursive_bool_opt__ret_ComponentT_BillboardSet_arr = (
  type: 'BillboardSet',
  recursive?: boolean,
) => ReadonlyArray<BillboardSet>
export type __union_func__type_str__recursive_bool_opt__ret_ComponentT_Camera_arr = (
  type: 'Camera',
  recursive?: boolean,
) => ReadonlyArray<Camera>
export type __union_func__type_str__recursive_bool_opt__ret_ComponentT_CascadeParticleSystemInstance_arr =
  (
    type: 'CascadeParticleSystemInstance',
    recursive?: boolean,
  ) => ReadonlyArray<CascadeParticleSystemInstance>
export type __union_func__type_str__recursive_bool_opt__ret_ComponentT_CharacterComponent_arr = (
  type: 'CharacterComponent',
  recursive?: boolean,
) => ReadonlyArray<CharacterComponent>
export type __union_func__type_str__recursive_bool_opt__ret_ComponentT_CollisionBox2D_arr = (
  type: 'CollisionBox2D',
  recursive?: boolean,
) => ReadonlyArray<CollisionBox2D>
export type __union_func__type_str__recursive_bool_opt__ret_ComponentT_CollisionChain2D_arr = (
  type: 'CollisionChain2D',
  recursive?: boolean,
) => ReadonlyArray<CollisionChain2D>
export type __union_func__type_str__recursive_bool_opt__ret_ComponentT_CollisionCircle2D_arr = (
  type: 'CollisionCircle2D',
  recursive?: boolean,
) => ReadonlyArray<CollisionCircle2D>
export type __union_func__type_str__recursive_bool_opt__ret_ComponentT_CollisionEdge2D_arr = (
  type: 'CollisionEdge2D',
  recursive?: boolean,
) => ReadonlyArray<CollisionEdge2D>
export type __union_func__type_str__recursive_bool_opt__ret_ComponentT_CollisionPolygon2D_arr = (
  type: 'CollisionPolygon2D',
  recursive?: boolean,
) => ReadonlyArray<CollisionPolygon2D>
export type __union_func__type_str__recursive_bool_opt__ret_ComponentT_CollisionShape_arr = (
  type: 'CollisionShape',
  recursive?: boolean,
) => ReadonlyArray<CollisionShape>
export type __union_func__type_str__recursive_bool_opt__ret_ComponentT_CollisionShape2D_arr = (
  type: 'CollisionShape2D',
  recursive?: boolean,
) => ReadonlyArray<CollisionShape2D>
export type __union_func__type_str__recursive_bool_opt__ret_ComponentT_Component_arr = (
  type: 'Component',
  recursive?: boolean,
) => ReadonlyArray<Component>
export type __union_func__type_str__recursive_bool_opt__ret_ComponentT_Constraint_arr = (
  type: 'Constraint',
  recursive?: boolean,
) => ReadonlyArray<Constraint>
export type __union_func__type_str__recursive_bool_opt__ret_ComponentT_Constraint2D_arr = (
  type: 'Constraint2D',
  recursive?: boolean,
) => ReadonlyArray<Constraint2D>
export type __union_func__type_str__recursive_bool_opt__ret_ComponentT_ConstraintDistance2D_arr = (
  type: 'ConstraintDistance2D',
  recursive?: boolean,
) => ReadonlyArray<ConstraintDistance2D>
export type __union_func__type_str__recursive_bool_opt__ret_ComponentT_ConstraintFriction2D_arr = (
  type: 'ConstraintFriction2D',
  recursive?: boolean,
) => ReadonlyArray<ConstraintFriction2D>
export type __union_func__type_str__recursive_bool_opt__ret_ComponentT_ConstraintGear2D_arr = (
  type: 'ConstraintGear2D',
  recursive?: boolean,
) => ReadonlyArray<ConstraintGear2D>
export type __union_func__type_str__recursive_bool_opt__ret_ComponentT_ConstraintMotor2D_arr = (
  type: 'ConstraintMotor2D',
  recursive?: boolean,
) => ReadonlyArray<ConstraintMotor2D>
export type __union_func__type_str__recursive_bool_opt__ret_ComponentT_ConstraintMouse2D_arr = (
  type: 'ConstraintMouse2D',
  recursive?: boolean,
) => ReadonlyArray<ConstraintMouse2D>
export type __union_func__type_str__recursive_bool_opt__ret_ComponentT_ConstraintPrismatic2D_arr = (
  type: 'ConstraintPrismatic2D',
  recursive?: boolean,
) => ReadonlyArray<ConstraintPrismatic2D>
export type __union_func__type_str__recursive_bool_opt__ret_ComponentT_ConstraintPulley2D_arr = (
  type: 'ConstraintPulley2D',
  recursive?: boolean,
) => ReadonlyArray<ConstraintPulley2D>
export type __union_func__type_str__recursive_bool_opt__ret_ComponentT_ConstraintRevolute2D_arr = (
  type: 'ConstraintRevolute2D',
  recursive?: boolean,
) => ReadonlyArray<ConstraintRevolute2D>
export type __union_func__type_str__recursive_bool_opt__ret_ComponentT_ConstraintRope2D_arr = (
  type: 'ConstraintRope2D',
  recursive?: boolean,
) => ReadonlyArray<ConstraintRope2D>
export type __union_func__type_str__recursive_bool_opt__ret_ComponentT_ConstraintWeld2D_arr = (
  type: 'ConstraintWeld2D',
  recursive?: boolean,
) => ReadonlyArray<ConstraintWeld2D>
export type __union_func__type_str__recursive_bool_opt__ret_ComponentT_ConstraintWheel2D_arr = (
  type: 'ConstraintWheel2D',
  recursive?: boolean,
) => ReadonlyArray<ConstraintWheel2D>
export type __union_func__type_str__recursive_bool_opt__ret_ComponentT_CrowdAgent_arr = (
  type: 'CrowdAgent',
  recursive?: boolean,
) => ReadonlyArray<CrowdAgent>
export type __union_func__type_str__recursive_bool_opt__ret_ComponentT_CrowdManager_arr = (
  type: 'CrowdManager',
  recursive?: boolean,
) => ReadonlyArray<CrowdManager>
export type __union_func__type_str__recursive_bool_opt__ret_ComponentT_CustomGeometry_arr = (
  type: 'CustomGeometry',
  recursive?: boolean,
) => ReadonlyArray<CustomGeometry>
export type __union_func__type_str__recursive_bool_opt__ret_ComponentT_DebugRenderer_arr = (
  type: 'DebugRenderer',
  recursive?: boolean,
) => ReadonlyArray<DebugRenderer>
export type __union_func__type_str__recursive_bool_opt__ret_ComponentT_DecalSet_arr = (
  type: 'DecalSet',
  recursive?: boolean,
) => ReadonlyArray<DecalSet>
export type __union_func__type_str__recursive_bool_opt__ret_ComponentT_DepthOfField_arr = (
  type: 'DepthOfField',
  recursive?: boolean,
) => ReadonlyArray<DepthOfField>
export type __union_func__type_str__recursive_bool_opt__ret_ComponentT_Drawable_arr = (
  type: 'Drawable',
  recursive?: boolean,
) => ReadonlyArray<Drawable>
export type __union_func__type_str__recursive_bool_opt__ret_ComponentT_Drawable2D_arr = (
  type: 'Drawable2D',
  recursive?: boolean,
) => ReadonlyArray<Drawable2D>
export type __union_func__type_str__recursive_bool_opt__ret_ComponentT_DynamicNavigationMesh_arr = (
  type: 'DynamicNavigationMesh',
  recursive?: boolean,
) => ReadonlyArray<DynamicNavigationMesh>
export type __union_func__type_str__recursive_bool_opt__ret_ComponentT_FFTWaterSurface_arr = (
  type: 'FFTWaterSurface',
  recursive?: boolean,
) => ReadonlyArray<FFTWaterSurface>
export type __union_func__type_str__recursive_bool_opt__ret_ComponentT_GerstnerWaterSurface_arr = (
  type: 'GerstnerWaterSurface',
  recursive?: boolean,
) => ReadonlyArray<GerstnerWaterSurface>
export type __union_func__type_str__recursive_bool_opt__ret_ComponentT_GrassField_arr = (
  type: 'GrassField',
  recursive?: boolean,
) => ReadonlyArray<GrassField>
export type __union_func__type_str__recursive_bool_opt__ret_ComponentT_IKConstraint_arr = (
  type: 'IKConstraint',
  recursive?: boolean,
) => ReadonlyArray<IKConstraint>
export type __union_func__type_str__recursive_bool_opt__ret_ComponentT_IKEffector_arr = (
  type: 'IKEffector',
  recursive?: boolean,
) => ReadonlyArray<IKEffector>
export type __union_func__type_str__recursive_bool_opt__ret_ComponentT_IKSolver_arr = (
  type: 'IKSolver',
  recursive?: boolean,
) => ReadonlyArray<IKSolver>
export type __union_func__type_str__recursive_bool_opt__ret_ComponentT_KawaiiPhysics_arr = (
  type: 'KawaiiPhysics',
  recursive?: boolean,
) => ReadonlyArray<KawaiiPhysics>
export type __union_func__type_str__recursive_bool_opt__ret_ComponentT_KinematicCharacterController_arr =
  (
    type: 'KinematicCharacterController',
    recursive?: boolean,
  ) => ReadonlyArray<KinematicCharacterController>
export type __union_func__type_str__recursive_bool_opt__ret_ComponentT_Light_arr = (
  type: 'Light',
  recursive?: boolean,
) => ReadonlyArray<Light>
export type __union_func__type_str__recursive_bool_opt__ret_ComponentT_LocalFogVolume_arr = (
  type: 'LocalFogVolume',
  recursive?: boolean,
) => ReadonlyArray<LocalFogVolume>
export type __union_func__type_str__recursive_bool_opt__ret_ComponentT_LogicComponent_arr = (
  type: 'LogicComponent',
  recursive?: boolean,
) => ReadonlyArray<LogicComponent>
export type __union_func__type_str__recursive_bool_opt__ret_ComponentT_LuaScriptInstance_arr = (
  type: 'LuaScriptInstance',
  recursive?: boolean,
) => ReadonlyArray<LuaScriptInstance>
export type __union_func__type_str__recursive_bool_opt__ret_ComponentT_MergedStaticModel_arr = (
  type: 'MergedStaticModel',
  recursive?: boolean,
) => ReadonlyArray<MergedStaticModel>
export type __union_func__type_str__recursive_bool_opt__ret_ComponentT_NavArea_arr = (
  type: 'NavArea',
  recursive?: boolean,
) => ReadonlyArray<NavArea>
export type __union_func__type_str__recursive_bool_opt__ret_ComponentT_Navigable_arr = (
  type: 'Navigable',
  recursive?: boolean,
) => ReadonlyArray<Navigable>
export type __union_func__type_str__recursive_bool_opt__ret_ComponentT_NavigationMesh_arr = (
  type: 'NavigationMesh',
  recursive?: boolean,
) => ReadonlyArray<NavigationMesh>
export type __union_func__type_str__recursive_bool_opt__ret_ComponentT_NetworkPriority_arr = (
  type: 'NetworkPriority',
  recursive?: boolean,
) => ReadonlyArray<NetworkPriority>
export type __union_func__type_str__recursive_bool_opt__ret_ComponentT_Obstacle_arr = (
  type: 'Obstacle',
  recursive?: boolean,
) => ReadonlyArray<Obstacle>
export type __union_func__type_str__recursive_bool_opt__ret_ComponentT_Octree_arr = (
  type: 'Octree',
  recursive?: boolean,
) => ReadonlyArray<Octree>
export type __union_func__type_str__recursive_bool_opt__ret_ComponentT_OffMeshConnection_arr = (
  type: 'OffMeshConnection',
  recursive?: boolean,
) => ReadonlyArray<OffMeshConnection>
export type __union_func__type_str__recursive_bool_opt__ret_ComponentT_Paintable_arr = (
  type: 'Paintable',
  recursive?: boolean,
) => ReadonlyArray<Paintable>
export type __union_func__type_str__recursive_bool_opt__ret_ComponentT_ParticleEmitter_arr = (
  type: 'ParticleEmitter',
  recursive?: boolean,
) => ReadonlyArray<ParticleEmitter>
export type __union_func__type_str__recursive_bool_opt__ret_ComponentT_ParticleEmitter2D_arr = (
  type: 'ParticleEmitter2D',
  recursive?: boolean,
) => ReadonlyArray<ParticleEmitter2D>
export type __union_func__type_str__recursive_bool_opt__ret_ComponentT_PhysicsWorld_arr = (
  type: 'PhysicsWorld',
  recursive?: boolean,
) => ReadonlyArray<PhysicsWorld>
export type __union_func__type_str__recursive_bool_opt__ret_ComponentT_PhysicsWorld2D_arr = (
  type: 'PhysicsWorld2D',
  recursive?: boolean,
) => ReadonlyArray<PhysicsWorld2D>
export type __union_func__type_str__recursive_bool_opt__ret_ComponentT_PlaneWaterSurface_arr = (
  type: 'PlaneWaterSurface',
  recursive?: boolean,
) => ReadonlyArray<PlaneWaterSurface>
export type __union_func__type_str__recursive_bool_opt__ret_ComponentT_PrefabReference_arr = (
  type: 'PrefabReference',
  recursive?: boolean,
) => ReadonlyArray<PrefabReference>
export type __union_func__type_str__recursive_bool_opt__ret_ComponentT_ProceduralSky_arr = (
  type: 'ProceduralSky',
  recursive?: boolean,
) => ReadonlyArray<ProceduralSky>
export type __union_func__type_str__recursive_bool_opt__ret_ComponentT_RaycastVehicle_arr = (
  type: 'RaycastVehicle',
  recursive?: boolean,
) => ReadonlyArray<RaycastVehicle>
export type __union_func__type_str__recursive_bool_opt__ret_ComponentT_Renderer2D_arr = (
  type: 'Renderer2D',
  recursive?: boolean,
) => ReadonlyArray<Renderer2D>
export type __union_func__type_str__recursive_bool_opt__ret_ComponentT_RibbonTrail_arr = (
  type: 'RibbonTrail',
  recursive?: boolean,
) => ReadonlyArray<RibbonTrail>
export type __union_func__type_str__recursive_bool_opt__ret_ComponentT_RigidBody_arr = (
  type: 'RigidBody',
  recursive?: boolean,
) => ReadonlyArray<RigidBody>
export type __union_func__type_str__recursive_bool_opt__ret_ComponentT_RigidBody2D_arr = (
  type: 'RigidBody2D',
  recursive?: boolean,
) => ReadonlyArray<RigidBody2D>
export type __union_func__type_str__recursive_bool_opt__ret_ComponentT_SkinTextureBuffer_arr = (
  type: 'SkinTextureBuffer',
  recursive?: boolean,
) => ReadonlyArray<SkinTextureBuffer>
export type __union_func__type_str__recursive_bool_opt__ret_ComponentT_SkyAtmosphere_arr = (
  type: 'SkyAtmosphere',
  recursive?: boolean,
) => ReadonlyArray<SkyAtmosphere>
export type __union_func__type_str__recursive_bool_opt__ret_ComponentT_SkyLightCapture_arr = (
  type: 'SkyLightCapture',
  recursive?: boolean,
) => ReadonlyArray<SkyLightCapture>
export type __union_func__type_str__recursive_bool_opt__ret_ComponentT_Skybox_arr = (
  type: 'Skybox',
  recursive?: boolean,
) => ReadonlyArray<Skybox>
export type __union_func__type_str__recursive_bool_opt__ret_ComponentT_SoundListener_arr = (
  type: 'SoundListener',
  recursive?: boolean,
) => ReadonlyArray<SoundListener>
export type __union_func__type_str__recursive_bool_opt__ret_ComponentT_SoundSource_arr = (
  type: 'SoundSource',
  recursive?: boolean,
) => ReadonlyArray<SoundSource>
export type __union_func__type_str__recursive_bool_opt__ret_ComponentT_SoundSource3D_arr = (
  type: 'SoundSource3D',
  recursive?: boolean,
) => ReadonlyArray<SoundSource3D>
export type __union_func__type_str__recursive_bool_opt__ret_ComponentT_SplinePath_arr = (
  type: 'SplinePath',
  recursive?: boolean,
) => ReadonlyArray<SplinePath>
export type __union_func__type_str__recursive_bool_opt__ret_ComponentT_StaticModel_arr = (
  type: 'StaticModel',
  recursive?: boolean,
) => ReadonlyArray<StaticModel>
export type __union_func__type_str__recursive_bool_opt__ret_ComponentT_StaticModelGroup_arr = (
  type: 'StaticModelGroup',
  recursive?: boolean,
) => ReadonlyArray<StaticModelGroup>
export type __union_func__type_str__recursive_bool_opt__ret_ComponentT_StaticModelMerger_arr = (
  type: 'StaticModelMerger',
  recursive?: boolean,
) => ReadonlyArray<StaticModelMerger>
export type __union_func__type_str__recursive_bool_opt__ret_ComponentT_StaticSprite2D_arr = (
  type: 'StaticSprite2D',
  recursive?: boolean,
) => ReadonlyArray<StaticSprite2D>
export type __union_func__type_str__recursive_bool_opt__ret_ComponentT_StretchableSprite2D_arr = (
  type: 'StretchableSprite2D',
  recursive?: boolean,
) => ReadonlyArray<StretchableSprite2D>
export type __union_func__type_str__recursive_bool_opt__ret_ComponentT_Terrain_arr = (
  type: 'Terrain',
  recursive?: boolean,
) => ReadonlyArray<Terrain>
export type __union_func__type_str__recursive_bool_opt__ret_ComponentT_TerrainPatch_arr = (
  type: 'TerrainPatch',
  recursive?: boolean,
) => ReadonlyArray<TerrainPatch>
export type __union_func__type_str__recursive_bool_opt__ret_ComponentT_Text3D_arr = (
  type: 'Text3D',
  recursive?: boolean,
) => ReadonlyArray<Text3D>
export type __union_func__type_str__recursive_bool_opt__ret_ComponentT_TileMap2D_arr = (
  type: 'TileMap2D',
  recursive?: boolean,
) => ReadonlyArray<TileMap2D>
export type __union_func__type_str__recursive_bool_opt__ret_ComponentT_TileMapLayer2D_arr = (
  type: 'TileMapLayer2D',
  recursive?: boolean,
) => ReadonlyArray<TileMapLayer2D>
export type __union_func__type_str__recursive_bool_opt__ret_ComponentT_UIComponent_arr = (
  type: 'UIComponent',
  recursive?: boolean,
) => ReadonlyArray<UIComponent>
export type __union_func__type_str__recursive_bool_opt__ret_ComponentT_VolumetricCloud_arr = (
  type: 'VolumetricCloud',
  recursive?: boolean,
) => ReadonlyArray<VolumetricCloud>
export type __union_func__type_str__recursive_bool_opt__ret_ComponentT_VoxelAssembly_arr = (
  type: 'VoxelAssembly',
  recursive?: boolean,
) => ReadonlyArray<VoxelAssembly>
export type __union_func__type_str__recursive_bool_opt__ret_ComponentT_VoxelCharacterController_arr =
  (type: 'VoxelCharacterController', recursive?: boolean) => ReadonlyArray<VoxelCharacterController>
export type __union_func__type_str__recursive_bool_opt__ret_ComponentT_VoxelConstraint_arr = (
  type: 'VoxelConstraint',
  recursive?: boolean,
) => ReadonlyArray<VoxelConstraint>
export type __union_func__type_str__recursive_bool_opt__ret_ComponentT_VoxelPhysicsWorld_arr = (
  type: 'VoxelPhysicsWorld',
  recursive?: boolean,
) => ReadonlyArray<VoxelPhysicsWorld>
export type __union_func__type_str__recursive_bool_opt__ret_ComponentT_VoxelRollingContact_arr = (
  type: 'VoxelRollingContact',
  recursive?: boolean,
) => ReadonlyArray<VoxelRollingContact>
export type __union_func__type_str__recursive_bool_opt__ret_ComponentT_VoxelVehicle_arr = (
  type: 'VoxelVehicle',
  recursive?: boolean,
) => ReadonlyArray<VoxelVehicle>
export type __union_func__type_str__recursive_bool_opt__ret_ComponentT_VoxelVolume_arr = (
  type: 'VoxelVolume',
  recursive?: boolean,
) => ReadonlyArray<VoxelVolume>
export type __union_func__type_str__recursive_bool_opt__ret_ComponentT_WaterBody_arr = (
  type: 'WaterBody',
  recursive?: boolean,
) => ReadonlyArray<WaterBody>
export type __union_func__type_str__recursive_bool_opt__ret_ComponentT_WaterSurface_arr = (
  type: 'WaterSurface',
  recursive?: boolean,
) => ReadonlyArray<WaterSurface>
export type __union_func__type_str__recursive_bool_opt__ret_ComponentT_WaterWorld_arr = (
  type: 'WaterWorld',
  recursive?: boolean,
) => ReadonlyArray<WaterWorld>
export type __union_func__type_str__recursive_bool_opt__ret_ComponentT_WorldPartitionCell_arr = (
  type: 'WorldPartitionCell',
  recursive?: boolean,
) => ReadonlyArray<WorldPartitionCell>
export type __union_func__type_str__recursive_bool_opt__ret_ComponentT_WorldPartitionComponent_arr =
  (type: 'WorldPartitionComponent', recursive?: boolean) => ReadonlyArray<WorldPartitionComponent>
export type __union_func__type_str__recursive_bool_opt__ret_ComponentT_Zone_arr = (
  type: 'Zone',
  recursive?: boolean,
) => ReadonlyArray<Zone>
export type __union_func__type_str__recursive_bool_opt__ret_ComponentT_arr =
  | __union_func__type_str__recursive_bool_opt__ret_ComponentT_AimOffset_arr
  | __union_func__type_str__recursive_bool_opt__ret_ComponentT_AnimatedModel_arr
  | __union_func__type_str__recursive_bool_opt__ret_ComponentT_AnimatedSprite2D_arr
  | __union_func__type_str__recursive_bool_opt__ret_ComponentT_AnimationController_arr
  | __union_func__type_str__recursive_bool_opt__ret_ComponentT_AnimationStateMachine_arr
  | __union_func__type_str__recursive_bool_opt__ret_ComponentT_BillboardSet_arr
  | __union_func__type_str__recursive_bool_opt__ret_ComponentT_Camera_arr
  | __union_func__type_str__recursive_bool_opt__ret_ComponentT_CascadeParticleSystemInstance_arr
  | __union_func__type_str__recursive_bool_opt__ret_ComponentT_CharacterComponent_arr
  | __union_func__type_str__recursive_bool_opt__ret_ComponentT_CollisionBox2D_arr
  | __union_func__type_str__recursive_bool_opt__ret_ComponentT_CollisionChain2D_arr
  | __union_func__type_str__recursive_bool_opt__ret_ComponentT_CollisionCircle2D_arr
  | __union_func__type_str__recursive_bool_opt__ret_ComponentT_CollisionEdge2D_arr
  | __union_func__type_str__recursive_bool_opt__ret_ComponentT_CollisionPolygon2D_arr
  | __union_func__type_str__recursive_bool_opt__ret_ComponentT_CollisionShape_arr
  | __union_func__type_str__recursive_bool_opt__ret_ComponentT_CollisionShape2D_arr
  | __union_func__type_str__recursive_bool_opt__ret_ComponentT_Component_arr
  | __union_func__type_str__recursive_bool_opt__ret_ComponentT_Constraint_arr
  | __union_func__type_str__recursive_bool_opt__ret_ComponentT_Constraint2D_arr
  | __union_func__type_str__recursive_bool_opt__ret_ComponentT_ConstraintDistance2D_arr
  | __union_func__type_str__recursive_bool_opt__ret_ComponentT_ConstraintFriction2D_arr
  | __union_func__type_str__recursive_bool_opt__ret_ComponentT_ConstraintGear2D_arr
  | __union_func__type_str__recursive_bool_opt__ret_ComponentT_ConstraintMotor2D_arr
  | __union_func__type_str__recursive_bool_opt__ret_ComponentT_ConstraintMouse2D_arr
  | __union_func__type_str__recursive_bool_opt__ret_ComponentT_ConstraintPrismatic2D_arr
  | __union_func__type_str__recursive_bool_opt__ret_ComponentT_ConstraintPulley2D_arr
  | __union_func__type_str__recursive_bool_opt__ret_ComponentT_ConstraintRevolute2D_arr
  | __union_func__type_str__recursive_bool_opt__ret_ComponentT_ConstraintRope2D_arr
  | __union_func__type_str__recursive_bool_opt__ret_ComponentT_ConstraintWeld2D_arr
  | __union_func__type_str__recursive_bool_opt__ret_ComponentT_ConstraintWheel2D_arr
  | __union_func__type_str__recursive_bool_opt__ret_ComponentT_CrowdAgent_arr
  | __union_func__type_str__recursive_bool_opt__ret_ComponentT_CrowdManager_arr
  | __union_func__type_str__recursive_bool_opt__ret_ComponentT_CustomGeometry_arr
  | __union_func__type_str__recursive_bool_opt__ret_ComponentT_DebugRenderer_arr
  | __union_func__type_str__recursive_bool_opt__ret_ComponentT_DecalSet_arr
  | __union_func__type_str__recursive_bool_opt__ret_ComponentT_DepthOfField_arr
  | __union_func__type_str__recursive_bool_opt__ret_ComponentT_Drawable_arr
  | __union_func__type_str__recursive_bool_opt__ret_ComponentT_Drawable2D_arr
  | __union_func__type_str__recursive_bool_opt__ret_ComponentT_DynamicNavigationMesh_arr
  | __union_func__type_str__recursive_bool_opt__ret_ComponentT_FFTWaterSurface_arr
  | __union_func__type_str__recursive_bool_opt__ret_ComponentT_GerstnerWaterSurface_arr
  | __union_func__type_str__recursive_bool_opt__ret_ComponentT_GrassField_arr
  | __union_func__type_str__recursive_bool_opt__ret_ComponentT_IKConstraint_arr
  | __union_func__type_str__recursive_bool_opt__ret_ComponentT_IKEffector_arr
  | __union_func__type_str__recursive_bool_opt__ret_ComponentT_IKSolver_arr
  | __union_func__type_str__recursive_bool_opt__ret_ComponentT_KawaiiPhysics_arr
  | __union_func__type_str__recursive_bool_opt__ret_ComponentT_KinematicCharacterController_arr
  | __union_func__type_str__recursive_bool_opt__ret_ComponentT_Light_arr
  | __union_func__type_str__recursive_bool_opt__ret_ComponentT_LocalFogVolume_arr
  | __union_func__type_str__recursive_bool_opt__ret_ComponentT_LogicComponent_arr
  | __union_func__type_str__recursive_bool_opt__ret_ComponentT_LuaScriptInstance_arr
  | __union_func__type_str__recursive_bool_opt__ret_ComponentT_MergedStaticModel_arr
  | __union_func__type_str__recursive_bool_opt__ret_ComponentT_NavArea_arr
  | __union_func__type_str__recursive_bool_opt__ret_ComponentT_Navigable_arr
  | __union_func__type_str__recursive_bool_opt__ret_ComponentT_NavigationMesh_arr
  | __union_func__type_str__recursive_bool_opt__ret_ComponentT_NetworkPriority_arr
  | __union_func__type_str__recursive_bool_opt__ret_ComponentT_Obstacle_arr
  | __union_func__type_str__recursive_bool_opt__ret_ComponentT_Octree_arr
  | __union_func__type_str__recursive_bool_opt__ret_ComponentT_OffMeshConnection_arr
  | __union_func__type_str__recursive_bool_opt__ret_ComponentT_Paintable_arr
  | __union_func__type_str__recursive_bool_opt__ret_ComponentT_ParticleEmitter_arr
  | __union_func__type_str__recursive_bool_opt__ret_ComponentT_ParticleEmitter2D_arr
  | __union_func__type_str__recursive_bool_opt__ret_ComponentT_PhysicsWorld_arr
  | __union_func__type_str__recursive_bool_opt__ret_ComponentT_PhysicsWorld2D_arr
  | __union_func__type_str__recursive_bool_opt__ret_ComponentT_PlaneWaterSurface_arr
  | __union_func__type_str__recursive_bool_opt__ret_ComponentT_PrefabReference_arr
  | __union_func__type_str__recursive_bool_opt__ret_ComponentT_ProceduralSky_arr
  | __union_func__type_str__recursive_bool_opt__ret_ComponentT_RaycastVehicle_arr
  | __union_func__type_str__recursive_bool_opt__ret_ComponentT_Renderer2D_arr
  | __union_func__type_str__recursive_bool_opt__ret_ComponentT_RibbonTrail_arr
  | __union_func__type_str__recursive_bool_opt__ret_ComponentT_RigidBody_arr
  | __union_func__type_str__recursive_bool_opt__ret_ComponentT_RigidBody2D_arr
  | __union_func__type_str__recursive_bool_opt__ret_ComponentT_SkinTextureBuffer_arr
  | __union_func__type_str__recursive_bool_opt__ret_ComponentT_SkyAtmosphere_arr
  | __union_func__type_str__recursive_bool_opt__ret_ComponentT_SkyLightCapture_arr
  | __union_func__type_str__recursive_bool_opt__ret_ComponentT_Skybox_arr
  | __union_func__type_str__recursive_bool_opt__ret_ComponentT_SoundListener_arr
  | __union_func__type_str__recursive_bool_opt__ret_ComponentT_SoundSource_arr
  | __union_func__type_str__recursive_bool_opt__ret_ComponentT_SoundSource3D_arr
  | __union_func__type_str__recursive_bool_opt__ret_ComponentT_SplinePath_arr
  | __union_func__type_str__recursive_bool_opt__ret_ComponentT_StaticModel_arr
  | __union_func__type_str__recursive_bool_opt__ret_ComponentT_StaticModelGroup_arr
  | __union_func__type_str__recursive_bool_opt__ret_ComponentT_StaticModelMerger_arr
  | __union_func__type_str__recursive_bool_opt__ret_ComponentT_StaticSprite2D_arr
  | __union_func__type_str__recursive_bool_opt__ret_ComponentT_StretchableSprite2D_arr
  | __union_func__type_str__recursive_bool_opt__ret_ComponentT_Terrain_arr
  | __union_func__type_str__recursive_bool_opt__ret_ComponentT_TerrainPatch_arr
  | __union_func__type_str__recursive_bool_opt__ret_ComponentT_Text3D_arr
  | __union_func__type_str__recursive_bool_opt__ret_ComponentT_TileMap2D_arr
  | __union_func__type_str__recursive_bool_opt__ret_ComponentT_TileMapLayer2D_arr
  | __union_func__type_str__recursive_bool_opt__ret_ComponentT_UIComponent_arr
  | __union_func__type_str__recursive_bool_opt__ret_ComponentT_VolumetricCloud_arr
  | __union_func__type_str__recursive_bool_opt__ret_ComponentT_VoxelAssembly_arr
  | __union_func__type_str__recursive_bool_opt__ret_ComponentT_VoxelCharacterController_arr
  | __union_func__type_str__recursive_bool_opt__ret_ComponentT_VoxelConstraint_arr
  | __union_func__type_str__recursive_bool_opt__ret_ComponentT_VoxelPhysicsWorld_arr
  | __union_func__type_str__recursive_bool_opt__ret_ComponentT_VoxelRollingContact_arr
  | __union_func__type_str__recursive_bool_opt__ret_ComponentT_VoxelVehicle_arr
  | __union_func__type_str__recursive_bool_opt__ret_ComponentT_VoxelVolume_arr
  | __union_func__type_str__recursive_bool_opt__ret_ComponentT_WaterBody_arr
  | __union_func__type_str__recursive_bool_opt__ret_ComponentT_WaterSurface_arr
  | __union_func__type_str__recursive_bool_opt__ret_ComponentT_WaterWorld_arr
  | __union_func__type_str__recursive_bool_opt__ret_ComponentT_WorldPartitionCell_arr
  | __union_func__type_str__recursive_bool_opt__ret_ComponentT_WorldPartitionComponent_arr
  | __union_func__type_str__recursive_bool_opt__ret_ComponentT_Zone_arr
export type __union_func__type_str__ret_ComponentT_AimOffset = (type: 'AimOffset') => AimOffset
export type __union_func__type_str__ret_ComponentT_AnimatedModel = (
  type: 'AnimatedModel',
) => AnimatedModel
export type __union_func__type_str__ret_ComponentT_AnimatedSprite2D = (
  type: 'AnimatedSprite2D',
) => AnimatedSprite2D
export type __union_func__type_str__ret_ComponentT_AnimationController = (
  type: 'AnimationController',
) => AnimationController
export type __union_func__type_str__ret_ComponentT_AnimationStateMachine = (
  type: 'AnimationStateMachine',
) => AnimationStateMachine
export type __union_func__type_str__ret_ComponentT_BillboardSet = (
  type: 'BillboardSet',
) => BillboardSet
export type __union_func__type_str__ret_ComponentT_Camera = (type: 'Camera') => Camera
export type __union_func__type_str__ret_ComponentT_CascadeParticleSystemInstance = (
  type: 'CascadeParticleSystemInstance',
) => CascadeParticleSystemInstance
export type __union_func__type_str__ret_ComponentT_CharacterComponent = (
  type: 'CharacterComponent',
) => CharacterComponent
export type __union_func__type_str__ret_ComponentT_CollisionBox2D = (
  type: 'CollisionBox2D',
) => CollisionBox2D
export type __union_func__type_str__ret_ComponentT_CollisionChain2D = (
  type: 'CollisionChain2D',
) => CollisionChain2D
export type __union_func__type_str__ret_ComponentT_CollisionCircle2D = (
  type: 'CollisionCircle2D',
) => CollisionCircle2D
export type __union_func__type_str__ret_ComponentT_CollisionEdge2D = (
  type: 'CollisionEdge2D',
) => CollisionEdge2D
export type __union_func__type_str__ret_ComponentT_CollisionPolygon2D = (
  type: 'CollisionPolygon2D',
) => CollisionPolygon2D
export type __union_func__type_str__ret_ComponentT_CollisionShape = (
  type: 'CollisionShape',
) => CollisionShape
export type __union_func__type_str__ret_ComponentT_CollisionShape2D = (
  type: 'CollisionShape2D',
) => CollisionShape2D
export type __union_func__type_str__ret_ComponentT_Component = (type: 'Component') => Component
export type __union_func__type_str__ret_ComponentT_Constraint = (type: 'Constraint') => Constraint
export type __union_func__type_str__ret_ComponentT_Constraint2D = (
  type: 'Constraint2D',
) => Constraint2D
export type __union_func__type_str__ret_ComponentT_ConstraintDistance2D = (
  type: 'ConstraintDistance2D',
) => ConstraintDistance2D
export type __union_func__type_str__ret_ComponentT_ConstraintFriction2D = (
  type: 'ConstraintFriction2D',
) => ConstraintFriction2D
export type __union_func__type_str__ret_ComponentT_ConstraintGear2D = (
  type: 'ConstraintGear2D',
) => ConstraintGear2D
export type __union_func__type_str__ret_ComponentT_ConstraintMotor2D = (
  type: 'ConstraintMotor2D',
) => ConstraintMotor2D
export type __union_func__type_str__ret_ComponentT_ConstraintMouse2D = (
  type: 'ConstraintMouse2D',
) => ConstraintMouse2D
export type __union_func__type_str__ret_ComponentT_ConstraintPrismatic2D = (
  type: 'ConstraintPrismatic2D',
) => ConstraintPrismatic2D
export type __union_func__type_str__ret_ComponentT_ConstraintPulley2D = (
  type: 'ConstraintPulley2D',
) => ConstraintPulley2D
export type __union_func__type_str__ret_ComponentT_ConstraintRevolute2D = (
  type: 'ConstraintRevolute2D',
) => ConstraintRevolute2D
export type __union_func__type_str__ret_ComponentT_ConstraintRope2D = (
  type: 'ConstraintRope2D',
) => ConstraintRope2D
export type __union_func__type_str__ret_ComponentT_ConstraintWeld2D = (
  type: 'ConstraintWeld2D',
) => ConstraintWeld2D
export type __union_func__type_str__ret_ComponentT_ConstraintWheel2D = (
  type: 'ConstraintWheel2D',
) => ConstraintWheel2D
export type __union_func__type_str__ret_ComponentT_CrowdAgent = (type: 'CrowdAgent') => CrowdAgent
export type __union_func__type_str__ret_ComponentT_CrowdManager = (
  type: 'CrowdManager',
) => CrowdManager
export type __union_func__type_str__ret_ComponentT_CustomGeometry = (
  type: 'CustomGeometry',
) => CustomGeometry
export type __union_func__type_str__ret_ComponentT_DebugRenderer = (
  type: 'DebugRenderer',
) => DebugRenderer
export type __union_func__type_str__ret_ComponentT_DecalSet = (type: 'DecalSet') => DecalSet
export type __union_func__type_str__ret_ComponentT_DepthOfField = (
  type: 'DepthOfField',
) => DepthOfField
export type __union_func__type_str__ret_ComponentT_Drawable = (type: 'Drawable') => Drawable
export type __union_func__type_str__ret_ComponentT_Drawable2D = (type: 'Drawable2D') => Drawable2D
export type __union_func__type_str__ret_ComponentT_DynamicNavigationMesh = (
  type: 'DynamicNavigationMesh',
) => DynamicNavigationMesh
export type __union_func__type_str__ret_ComponentT_FFTWaterSurface = (
  type: 'FFTWaterSurface',
) => FFTWaterSurface
export type __union_func__type_str__ret_ComponentT_GerstnerWaterSurface = (
  type: 'GerstnerWaterSurface',
) => GerstnerWaterSurface
export type __union_func__type_str__ret_ComponentT_GrassField = (type: 'GrassField') => GrassField
export type __union_func__type_str__ret_ComponentT_IKConstraint = (
  type: 'IKConstraint',
) => IKConstraint
export type __union_func__type_str__ret_ComponentT_IKEffector = (type: 'IKEffector') => IKEffector
export type __union_func__type_str__ret_ComponentT_IKSolver = (type: 'IKSolver') => IKSolver
export type __union_func__type_str__ret_ComponentT_KawaiiPhysics = (
  type: 'KawaiiPhysics',
) => KawaiiPhysics
export type __union_func__type_str__ret_ComponentT_KinematicCharacterController = (
  type: 'KinematicCharacterController',
) => KinematicCharacterController
export type __union_func__type_str__ret_ComponentT_Light = (type: 'Light') => Light
export type __union_func__type_str__ret_ComponentT_LocalFogVolume = (
  type: 'LocalFogVolume',
) => LocalFogVolume
export type __union_func__type_str__ret_ComponentT_LogicComponent = (
  type: 'LogicComponent',
) => LogicComponent
export type __union_func__type_str__ret_ComponentT_LuaScriptInstance = (
  type: 'LuaScriptInstance',
) => LuaScriptInstance
export type __union_func__type_str__ret_ComponentT_MergedStaticModel = (
  type: 'MergedStaticModel',
) => MergedStaticModel
export type __union_func__type_str__ret_ComponentT_NavArea = (type: 'NavArea') => NavArea
export type __union_func__type_str__ret_ComponentT_Navigable = (type: 'Navigable') => Navigable
export type __union_func__type_str__ret_ComponentT_NavigationMesh = (
  type: 'NavigationMesh',
) => NavigationMesh
export type __union_func__type_str__ret_ComponentT_NetworkPriority = (
  type: 'NetworkPriority',
) => NetworkPriority
export type __union_func__type_str__ret_ComponentT_Obstacle = (type: 'Obstacle') => Obstacle
export type __union_func__type_str__ret_ComponentT_Octree = (type: 'Octree') => Octree
export type __union_func__type_str__ret_ComponentT_OffMeshConnection = (
  type: 'OffMeshConnection',
) => OffMeshConnection
export type __union_func__type_str__ret_ComponentT_Paintable = (type: 'Paintable') => Paintable
export type __union_func__type_str__ret_ComponentT_ParticleEmitter = (
  type: 'ParticleEmitter',
) => ParticleEmitter
export type __union_func__type_str__ret_ComponentT_ParticleEmitter2D = (
  type: 'ParticleEmitter2D',
) => ParticleEmitter2D
export type __union_func__type_str__ret_ComponentT_PhysicsWorld = (
  type: 'PhysicsWorld',
) => PhysicsWorld
export type __union_func__type_str__ret_ComponentT_PhysicsWorld2D = (
  type: 'PhysicsWorld2D',
) => PhysicsWorld2D
export type __union_func__type_str__ret_ComponentT_PlaneWaterSurface = (
  type: 'PlaneWaterSurface',
) => PlaneWaterSurface
export type __union_func__type_str__ret_ComponentT_PrefabReference = (
  type: 'PrefabReference',
) => PrefabReference
export type __union_func__type_str__ret_ComponentT_ProceduralSky = (
  type: 'ProceduralSky',
) => ProceduralSky
export type __union_func__type_str__ret_ComponentT_RaycastVehicle = (
  type: 'RaycastVehicle',
) => RaycastVehicle
export type __union_func__type_str__ret_ComponentT_Renderer2D = (type: 'Renderer2D') => Renderer2D
export type __union_func__type_str__ret_ComponentT_RibbonTrail = (
  type: 'RibbonTrail',
) => RibbonTrail
export type __union_func__type_str__ret_ComponentT_RigidBody = (type: 'RigidBody') => RigidBody
export type __union_func__type_str__ret_ComponentT_RigidBody2D = (
  type: 'RigidBody2D',
) => RigidBody2D
export type __union_func__type_str__ret_ComponentT_SkinTextureBuffer = (
  type: 'SkinTextureBuffer',
) => SkinTextureBuffer
export type __union_func__type_str__ret_ComponentT_SkyAtmosphere = (
  type: 'SkyAtmosphere',
) => SkyAtmosphere
export type __union_func__type_str__ret_ComponentT_SkyLightCapture = (
  type: 'SkyLightCapture',
) => SkyLightCapture
export type __union_func__type_str__ret_ComponentT_Skybox = (type: 'Skybox') => Skybox
export type __union_func__type_str__ret_ComponentT_SoundListener = (
  type: 'SoundListener',
) => SoundListener
export type __union_func__type_str__ret_ComponentT_SoundSource = (
  type: 'SoundSource',
) => SoundSource
export type __union_func__type_str__ret_ComponentT_SoundSource3D = (
  type: 'SoundSource3D',
) => SoundSource3D
export type __union_func__type_str__ret_ComponentT_SplinePath = (type: 'SplinePath') => SplinePath
export type __union_func__type_str__ret_ComponentT_StaticModel = (
  type: 'StaticModel',
) => StaticModel
export type __union_func__type_str__ret_ComponentT_StaticModelGroup = (
  type: 'StaticModelGroup',
) => StaticModelGroup
export type __union_func__type_str__ret_ComponentT_StaticModelMerger = (
  type: 'StaticModelMerger',
) => StaticModelMerger
export type __union_func__type_str__ret_ComponentT_StaticSprite2D = (
  type: 'StaticSprite2D',
) => StaticSprite2D
export type __union_func__type_str__ret_ComponentT_StretchableSprite2D = (
  type: 'StretchableSprite2D',
) => StretchableSprite2D
export type __union_func__type_str__ret_ComponentT_Terrain = (type: 'Terrain') => Terrain
export type __union_func__type_str__ret_ComponentT_TerrainPatch = (
  type: 'TerrainPatch',
) => TerrainPatch
export type __union_func__type_str__ret_ComponentT_Text3D = (type: 'Text3D') => Text3D
export type __union_func__type_str__ret_ComponentT_TileMap2D = (type: 'TileMap2D') => TileMap2D
export type __union_func__type_str__ret_ComponentT_TileMapLayer2D = (
  type: 'TileMapLayer2D',
) => TileMapLayer2D
export type __union_func__type_str__ret_ComponentT_UIComponent = (
  type: 'UIComponent',
) => UIComponent
export type __union_func__type_str__ret_ComponentT_VolumetricCloud = (
  type: 'VolumetricCloud',
) => VolumetricCloud
export type __union_func__type_str__ret_ComponentT_VoxelAssembly = (
  type: 'VoxelAssembly',
) => VoxelAssembly
export type __union_func__type_str__ret_ComponentT_VoxelCharacterController = (
  type: 'VoxelCharacterController',
) => VoxelCharacterController
export type __union_func__type_str__ret_ComponentT_VoxelConstraint = (
  type: 'VoxelConstraint',
) => VoxelConstraint
export type __union_func__type_str__ret_ComponentT_VoxelPhysicsWorld = (
  type: 'VoxelPhysicsWorld',
) => VoxelPhysicsWorld
export type __union_func__type_str__ret_ComponentT_VoxelRollingContact = (
  type: 'VoxelRollingContact',
) => VoxelRollingContact
export type __union_func__type_str__ret_ComponentT_VoxelVehicle = (
  type: 'VoxelVehicle',
) => VoxelVehicle
export type __union_func__type_str__ret_ComponentT_VoxelVolume = (
  type: 'VoxelVolume',
) => VoxelVolume
export type __union_func__type_str__ret_ComponentT_WaterBody = (type: 'WaterBody') => WaterBody
export type __union_func__type_str__ret_ComponentT_WaterSurface = (
  type: 'WaterSurface',
) => WaterSurface
export type __union_func__type_str__ret_ComponentT_WaterWorld = (type: 'WaterWorld') => WaterWorld
export type __union_func__type_str__ret_ComponentT_WorldPartitionCell = (
  type: 'WorldPartitionCell',
) => WorldPartitionCell
export type __union_func__type_str__ret_ComponentT_WorldPartitionComponent = (
  type: 'WorldPartitionComponent',
) => WorldPartitionComponent
export type __union_func__type_str__ret_ComponentT_Zone = (type: 'Zone') => Zone
export type __union_func__type_str__ret_ComponentT =
  | __union_func__type_str__ret_ComponentT_AimOffset
  | __union_func__type_str__ret_ComponentT_AnimatedModel
  | __union_func__type_str__ret_ComponentT_AnimatedSprite2D
  | __union_func__type_str__ret_ComponentT_AnimationController
  | __union_func__type_str__ret_ComponentT_AnimationStateMachine
  | __union_func__type_str__ret_ComponentT_BillboardSet
  | __union_func__type_str__ret_ComponentT_Camera
  | __union_func__type_str__ret_ComponentT_CascadeParticleSystemInstance
  | __union_func__type_str__ret_ComponentT_CharacterComponent
  | __union_func__type_str__ret_ComponentT_CollisionBox2D
  | __union_func__type_str__ret_ComponentT_CollisionChain2D
  | __union_func__type_str__ret_ComponentT_CollisionCircle2D
  | __union_func__type_str__ret_ComponentT_CollisionEdge2D
  | __union_func__type_str__ret_ComponentT_CollisionPolygon2D
  | __union_func__type_str__ret_ComponentT_CollisionShape
  | __union_func__type_str__ret_ComponentT_CollisionShape2D
  | __union_func__type_str__ret_ComponentT_Component
  | __union_func__type_str__ret_ComponentT_Constraint
  | __union_func__type_str__ret_ComponentT_Constraint2D
  | __union_func__type_str__ret_ComponentT_ConstraintDistance2D
  | __union_func__type_str__ret_ComponentT_ConstraintFriction2D
  | __union_func__type_str__ret_ComponentT_ConstraintGear2D
  | __union_func__type_str__ret_ComponentT_ConstraintMotor2D
  | __union_func__type_str__ret_ComponentT_ConstraintMouse2D
  | __union_func__type_str__ret_ComponentT_ConstraintPrismatic2D
  | __union_func__type_str__ret_ComponentT_ConstraintPulley2D
  | __union_func__type_str__ret_ComponentT_ConstraintRevolute2D
  | __union_func__type_str__ret_ComponentT_ConstraintRope2D
  | __union_func__type_str__ret_ComponentT_ConstraintWeld2D
  | __union_func__type_str__ret_ComponentT_ConstraintWheel2D
  | __union_func__type_str__ret_ComponentT_CrowdAgent
  | __union_func__type_str__ret_ComponentT_CrowdManager
  | __union_func__type_str__ret_ComponentT_CustomGeometry
  | __union_func__type_str__ret_ComponentT_DebugRenderer
  | __union_func__type_str__ret_ComponentT_DecalSet
  | __union_func__type_str__ret_ComponentT_DepthOfField
  | __union_func__type_str__ret_ComponentT_Drawable
  | __union_func__type_str__ret_ComponentT_Drawable2D
  | __union_func__type_str__ret_ComponentT_DynamicNavigationMesh
  | __union_func__type_str__ret_ComponentT_FFTWaterSurface
  | __union_func__type_str__ret_ComponentT_GerstnerWaterSurface
  | __union_func__type_str__ret_ComponentT_GrassField
  | __union_func__type_str__ret_ComponentT_IKConstraint
  | __union_func__type_str__ret_ComponentT_IKEffector
  | __union_func__type_str__ret_ComponentT_IKSolver
  | __union_func__type_str__ret_ComponentT_KawaiiPhysics
  | __union_func__type_str__ret_ComponentT_KinematicCharacterController
  | __union_func__type_str__ret_ComponentT_Light
  | __union_func__type_str__ret_ComponentT_LocalFogVolume
  | __union_func__type_str__ret_ComponentT_LogicComponent
  | __union_func__type_str__ret_ComponentT_LuaScriptInstance
  | __union_func__type_str__ret_ComponentT_MergedStaticModel
  | __union_func__type_str__ret_ComponentT_NavArea
  | __union_func__type_str__ret_ComponentT_Navigable
  | __union_func__type_str__ret_ComponentT_NavigationMesh
  | __union_func__type_str__ret_ComponentT_NetworkPriority
  | __union_func__type_str__ret_ComponentT_Obstacle
  | __union_func__type_str__ret_ComponentT_Octree
  | __union_func__type_str__ret_ComponentT_OffMeshConnection
  | __union_func__type_str__ret_ComponentT_Paintable
  | __union_func__type_str__ret_ComponentT_ParticleEmitter
  | __union_func__type_str__ret_ComponentT_ParticleEmitter2D
  | __union_func__type_str__ret_ComponentT_PhysicsWorld
  | __union_func__type_str__ret_ComponentT_PhysicsWorld2D
  | __union_func__type_str__ret_ComponentT_PlaneWaterSurface
  | __union_func__type_str__ret_ComponentT_PrefabReference
  | __union_func__type_str__ret_ComponentT_ProceduralSky
  | __union_func__type_str__ret_ComponentT_RaycastVehicle
  | __union_func__type_str__ret_ComponentT_Renderer2D
  | __union_func__type_str__ret_ComponentT_RibbonTrail
  | __union_func__type_str__ret_ComponentT_RigidBody
  | __union_func__type_str__ret_ComponentT_RigidBody2D
  | __union_func__type_str__ret_ComponentT_SkinTextureBuffer
  | __union_func__type_str__ret_ComponentT_SkyAtmosphere
  | __union_func__type_str__ret_ComponentT_SkyLightCapture
  | __union_func__type_str__ret_ComponentT_Skybox
  | __union_func__type_str__ret_ComponentT_SoundListener
  | __union_func__type_str__ret_ComponentT_SoundSource
  | __union_func__type_str__ret_ComponentT_SoundSource3D
  | __union_func__type_str__ret_ComponentT_SplinePath
  | __union_func__type_str__ret_ComponentT_StaticModel
  | __union_func__type_str__ret_ComponentT_StaticModelGroup
  | __union_func__type_str__ret_ComponentT_StaticModelMerger
  | __union_func__type_str__ret_ComponentT_StaticSprite2D
  | __union_func__type_str__ret_ComponentT_StretchableSprite2D
  | __union_func__type_str__ret_ComponentT_Terrain
  | __union_func__type_str__ret_ComponentT_TerrainPatch
  | __union_func__type_str__ret_ComponentT_Text3D
  | __union_func__type_str__ret_ComponentT_TileMap2D
  | __union_func__type_str__ret_ComponentT_TileMapLayer2D
  | __union_func__type_str__ret_ComponentT_UIComponent
  | __union_func__type_str__ret_ComponentT_VolumetricCloud
  | __union_func__type_str__ret_ComponentT_VoxelAssembly
  | __union_func__type_str__ret_ComponentT_VoxelCharacterController
  | __union_func__type_str__ret_ComponentT_VoxelConstraint
  | __union_func__type_str__ret_ComponentT_VoxelPhysicsWorld
  | __union_func__type_str__ret_ComponentT_VoxelRollingContact
  | __union_func__type_str__ret_ComponentT_VoxelVehicle
  | __union_func__type_str__ret_ComponentT_VoxelVolume
  | __union_func__type_str__ret_ComponentT_WaterBody
  | __union_func__type_str__ret_ComponentT_WaterSurface
  | __union_func__type_str__ret_ComponentT_WaterWorld
  | __union_func__type_str__ret_ComponentT_WorldPartitionCell
  | __union_func__type_str__ret_ComponentT_WorldPartitionComponent
  | __union_func__type_str__ret_ComponentT_Zone
export type __union_func__type_str__name_str_opt__index_int_opt__ret_UIElementT_BorderImage = (
  type: 'BorderImage',
  name?: string,
  index?: number,
) => BorderImage
export type __union_func__type_str__name_str_opt__index_int_opt__ret_UIElementT_Button = (
  type: 'Button',
  name?: string,
  index?: number,
) => Button
export type __union_func__type_str__name_str_opt__index_int_opt__ret_UIElementT_CheckBox = (
  type: 'CheckBox',
  name?: string,
  index?: number,
) => CheckBox
export type __union_func__type_str__name_str_opt__index_int_opt__ret_UIElementT_Cursor = (
  type: 'Cursor',
  name?: string,
  index?: number,
) => Cursor
export type __union_func__type_str__name_str_opt__index_int_opt__ret_UIElementT_DropDownList = (
  type: 'DropDownList',
  name?: string,
  index?: number,
) => DropDownList
export type __union_func__type_str__name_str_opt__index_int_opt__ret_UIElementT_HierarchyContainer =
  (type: 'HierarchyContainer', name?: string, index?: number) => HierarchyContainer
export type __union_func__type_str__name_str_opt__index_int_opt__ret_UIElementT_LineEdit = (
  type: 'LineEdit',
  name?: string,
  index?: number,
) => LineEdit
export type __union_func__type_str__name_str_opt__index_int_opt__ret_UIElementT_ListView = (
  type: 'ListView',
  name?: string,
  index?: number,
) => ListView
export type __union_func__type_str__name_str_opt__index_int_opt__ret_UIElementT_Menu = (
  type: 'Menu',
  name?: string,
  index?: number,
) => Menu
export type __union_func__type_str__name_str_opt__index_int_opt__ret_UIElementT_ProgressBar = (
  type: 'ProgressBar',
  name?: string,
  index?: number,
) => ProgressBar
export type __union_func__type_str__name_str_opt__index_int_opt__ret_UIElementT_ScrollBar = (
  type: 'ScrollBar',
  name?: string,
  index?: number,
) => ScrollBar
export type __union_func__type_str__name_str_opt__index_int_opt__ret_UIElementT_ScrollView = (
  type: 'ScrollView',
  name?: string,
  index?: number,
) => ScrollView
export type __union_func__type_str__name_str_opt__index_int_opt__ret_UIElementT_Slider = (
  type: 'Slider',
  name?: string,
  index?: number,
) => Slider
export type __union_func__type_str__name_str_opt__index_int_opt__ret_UIElementT_Sprite = (
  type: 'Sprite',
  name?: string,
  index?: number,
) => Sprite
export type __union_func__type_str__name_str_opt__index_int_opt__ret_UIElementT_Text = (
  type: 'Text',
  name?: string,
  index?: number,
) => Text
export type __union_func__type_str__name_str_opt__index_int_opt__ret_UIElementT_ToolTip = (
  type: 'ToolTip',
  name?: string,
  index?: number,
) => ToolTip
export type __union_func__type_str__name_str_opt__index_int_opt__ret_UIElementT_UIElement = (
  type: 'UIElement',
  name?: string,
  index?: number,
) => UIElement
export type __union_func__type_str__name_str_opt__index_int_opt__ret_UIElementT_UISelectable = (
  type: 'UISelectable',
  name?: string,
  index?: number,
) => UISelectable
export type __union_func__type_str__name_str_opt__index_int_opt__ret_UIElementT_View3D = (
  type: 'View3D',
  name?: string,
  index?: number,
) => View3D
export type __union_func__type_str__name_str_opt__index_int_opt__ret_UIElementT_Window = (
  type: 'Window',
  name?: string,
  index?: number,
) => Window
export type __union_func__type_str__name_str_opt__index_int_opt__ret_UIElementT =
  | __union_func__type_str__name_str_opt__index_int_opt__ret_UIElementT_BorderImage
  | __union_func__type_str__name_str_opt__index_int_opt__ret_UIElementT_Button
  | __union_func__type_str__name_str_opt__index_int_opt__ret_UIElementT_CheckBox
  | __union_func__type_str__name_str_opt__index_int_opt__ret_UIElementT_Cursor
  | __union_func__type_str__name_str_opt__index_int_opt__ret_UIElementT_DropDownList
  | __union_func__type_str__name_str_opt__index_int_opt__ret_UIElementT_HierarchyContainer
  | __union_func__type_str__name_str_opt__index_int_opt__ret_UIElementT_LineEdit
  | __union_func__type_str__name_str_opt__index_int_opt__ret_UIElementT_ListView
  | __union_func__type_str__name_str_opt__index_int_opt__ret_UIElementT_Menu
  | __union_func__type_str__name_str_opt__index_int_opt__ret_UIElementT_ProgressBar
  | __union_func__type_str__name_str_opt__index_int_opt__ret_UIElementT_ScrollBar
  | __union_func__type_str__name_str_opt__index_int_opt__ret_UIElementT_ScrollView
  | __union_func__type_str__name_str_opt__index_int_opt__ret_UIElementT_Slider
  | __union_func__type_str__name_str_opt__index_int_opt__ret_UIElementT_Sprite
  | __union_func__type_str__name_str_opt__index_int_opt__ret_UIElementT_Text
  | __union_func__type_str__name_str_opt__index_int_opt__ret_UIElementT_ToolTip
  | __union_func__type_str__name_str_opt__index_int_opt__ret_UIElementT_UIElement
  | __union_func__type_str__name_str_opt__index_int_opt__ret_UIElementT_UISelectable
  | __union_func__type_str__name_str_opt__index_int_opt__ret_UIElementT_View3D
  | __union_func__type_str__name_str_opt__index_int_opt__ret_UIElementT_Window
export type __union_func__type_str__name_str__sendEventOnFailure_bool_opt__ret_ResourceT_Animation =
  (type: 'Animation', name: string, sendEventOnFailure?: boolean) => Animation
export type __union_func__type_str__name_str__sendEventOnFailure_bool_opt__ret_ResourceT_AnimationSet2D =
  (type: 'AnimationSet2D', name: string, sendEventOnFailure?: boolean) => AnimationSet2D
export type __union_func__type_str__name_str__sendEventOnFailure_bool_opt__ret_ResourceT_BlendSpaceResource =
  (type: 'BlendSpaceResource', name: string, sendEventOnFailure?: boolean) => BlendSpaceResource
export type __union_func__type_str__name_str__sendEventOnFailure_bool_opt__ret_ResourceT_CPUTexture =
  (type: 'CPUTexture', name: string, sendEventOnFailure?: boolean) => CPUTexture
export type __union_func__type_str__name_str__sendEventOnFailure_bool_opt__ret_ResourceT_CascadeParticleSystem =
  (
    type: 'CascadeParticleSystem',
    name: string,
    sendEventOnFailure?: boolean,
  ) => CascadeParticleSystem
export type __union_func__type_str__name_str__sendEventOnFailure_bool_opt__ret_ResourceT_ColorLUT =
  (type: 'ColorLUT', name: string, sendEventOnFailure?: boolean) => ColorLUT
export type __union_func__type_str__name_str__sendEventOnFailure_bool_opt__ret_ResourceT_Font = (
  type: 'Font',
  name: string,
  sendEventOnFailure?: boolean,
) => Font
export type __union_func__type_str__name_str__sendEventOnFailure_bool_opt__ret_ResourceT_Image = (
  type: 'Image',
  name: string,
  sendEventOnFailure?: boolean,
) => Image
export type __union_func__type_str__name_str__sendEventOnFailure_bool_opt__ret_ResourceT_JSONFile =
  (type: 'JSONFile', name: string, sendEventOnFailure?: boolean) => JSONFile
export type __union_func__type_str__name_str__sendEventOnFailure_bool_opt__ret_ResourceT_Material =
  (type: 'Material', name: string, sendEventOnFailure?: boolean) => Material
export type __union_func__type_str__name_str__sendEventOnFailure_bool_opt__ret_ResourceT_Model = (
  type: 'Model',
  name: string,
  sendEventOnFailure?: boolean,
) => Model
export type __union_func__type_str__name_str__sendEventOnFailure_bool_opt__ret_ResourceT_ObjectAnimation =
  (type: 'ObjectAnimation', name: string, sendEventOnFailure?: boolean) => ObjectAnimation
export type __union_func__type_str__name_str__sendEventOnFailure_bool_opt__ret_ResourceT_ParticleEffect =
  (type: 'ParticleEffect', name: string, sendEventOnFailure?: boolean) => ParticleEffect
export type __union_func__type_str__name_str__sendEventOnFailure_bool_opt__ret_ResourceT_ParticleEffect2D =
  (type: 'ParticleEffect2D', name: string, sendEventOnFailure?: boolean) => ParticleEffect2D
export type __union_func__type_str__name_str__sendEventOnFailure_bool_opt__ret_ResourceT_PrefabResource =
  (type: 'PrefabResource', name: string, sendEventOnFailure?: boolean) => PrefabResource
export type __union_func__type_str__name_str__sendEventOnFailure_bool_opt__ret_ResourceT_Resource =
  (type: 'Resource', name: string, sendEventOnFailure?: boolean) => Resource
export type __union_func__type_str__name_str__sendEventOnFailure_bool_opt__ret_ResourceT_ResourceWithMetadata =
  (type: 'ResourceWithMetadata', name: string, sendEventOnFailure?: boolean) => ResourceWithMetadata
export type __union_func__type_str__name_str__sendEventOnFailure_bool_opt__ret_ResourceT_Sound = (
  type: 'Sound',
  name: string,
  sendEventOnFailure?: boolean,
) => Sound
export type __union_func__type_str__name_str__sendEventOnFailure_bool_opt__ret_ResourceT_Sprite2D =
  (type: 'Sprite2D', name: string, sendEventOnFailure?: boolean) => Sprite2D
export type __union_func__type_str__name_str__sendEventOnFailure_bool_opt__ret_ResourceT_SpriteSheet2D =
  (type: 'SpriteSheet2D', name: string, sendEventOnFailure?: boolean) => SpriteSheet2D
export type __union_func__type_str__name_str__sendEventOnFailure_bool_opt__ret_ResourceT_SurfaceShader =
  (type: 'SurfaceShader', name: string, sendEventOnFailure?: boolean) => SurfaceShader
export type __union_func__type_str__name_str__sendEventOnFailure_bool_opt__ret_ResourceT_SvgResource =
  (type: 'SvgResource', name: string, sendEventOnFailure?: boolean) => SvgResource
export type __union_func__type_str__name_str__sendEventOnFailure_bool_opt__ret_ResourceT_Technique =
  (type: 'Technique', name: string, sendEventOnFailure?: boolean) => Technique
export type __union_func__type_str__name_str__sendEventOnFailure_bool_opt__ret_ResourceT_Texture = (
  type: 'Texture',
  name: string,
  sendEventOnFailure?: boolean,
) => Texture
export type __union_func__type_str__name_str__sendEventOnFailure_bool_opt__ret_ResourceT_Texture2D =
  (type: 'Texture2D', name: string, sendEventOnFailure?: boolean) => Texture2D
export type __union_func__type_str__name_str__sendEventOnFailure_bool_opt__ret_ResourceT_Texture2DArray =
  (type: 'Texture2DArray', name: string, sendEventOnFailure?: boolean) => Texture2DArray
export type __union_func__type_str__name_str__sendEventOnFailure_bool_opt__ret_ResourceT_Texture3D =
  (type: 'Texture3D', name: string, sendEventOnFailure?: boolean) => Texture3D
export type __union_func__type_str__name_str__sendEventOnFailure_bool_opt__ret_ResourceT_TextureCube =
  (type: 'TextureCube', name: string, sendEventOnFailure?: boolean) => TextureCube
export type __union_func__type_str__name_str__sendEventOnFailure_bool_opt__ret_ResourceT_TmxFile2D =
  (type: 'TmxFile2D', name: string, sendEventOnFailure?: boolean) => TmxFile2D
export type __union_func__type_str__name_str__sendEventOnFailure_bool_opt__ret_ResourceT_ValueAnimation =
  (type: 'ValueAnimation', name: string, sendEventOnFailure?: boolean) => ValueAnimation
export type __union_func__type_str__name_str__sendEventOnFailure_bool_opt__ret_ResourceT_VideoTexture =
  (type: 'VideoTexture', name: string, sendEventOnFailure?: boolean) => VideoTexture
export type __union_func__type_str__name_str__sendEventOnFailure_bool_opt__ret_ResourceT_VoxelModel =
  (type: 'VoxelModel', name: string, sendEventOnFailure?: boolean) => VoxelModel
export type __union_func__type_str__name_str__sendEventOnFailure_bool_opt__ret_ResourceT_XMLFile = (
  type: 'XMLFile',
  name: string,
  sendEventOnFailure?: boolean,
) => XMLFile
export type __union_func__type_str__name_str__sendEventOnFailure_bool_opt__ret_ResourceT =
  | __union_func__type_str__name_str__sendEventOnFailure_bool_opt__ret_ResourceT_Animation
  | __union_func__type_str__name_str__sendEventOnFailure_bool_opt__ret_ResourceT_AnimationSet2D
  | __union_func__type_str__name_str__sendEventOnFailure_bool_opt__ret_ResourceT_BlendSpaceResource
  | __union_func__type_str__name_str__sendEventOnFailure_bool_opt__ret_ResourceT_CPUTexture
  | __union_func__type_str__name_str__sendEventOnFailure_bool_opt__ret_ResourceT_CascadeParticleSystem
  | __union_func__type_str__name_str__sendEventOnFailure_bool_opt__ret_ResourceT_ColorLUT
  | __union_func__type_str__name_str__sendEventOnFailure_bool_opt__ret_ResourceT_Font
  | __union_func__type_str__name_str__sendEventOnFailure_bool_opt__ret_ResourceT_Image
  | __union_func__type_str__name_str__sendEventOnFailure_bool_opt__ret_ResourceT_JSONFile
  | __union_func__type_str__name_str__sendEventOnFailure_bool_opt__ret_ResourceT_Material
  | __union_func__type_str__name_str__sendEventOnFailure_bool_opt__ret_ResourceT_Model
  | __union_func__type_str__name_str__sendEventOnFailure_bool_opt__ret_ResourceT_ObjectAnimation
  | __union_func__type_str__name_str__sendEventOnFailure_bool_opt__ret_ResourceT_ParticleEffect
  | __union_func__type_str__name_str__sendEventOnFailure_bool_opt__ret_ResourceT_ParticleEffect2D
  | __union_func__type_str__name_str__sendEventOnFailure_bool_opt__ret_ResourceT_PrefabResource
  | __union_func__type_str__name_str__sendEventOnFailure_bool_opt__ret_ResourceT_Resource
  | __union_func__type_str__name_str__sendEventOnFailure_bool_opt__ret_ResourceT_ResourceWithMetadata
  | __union_func__type_str__name_str__sendEventOnFailure_bool_opt__ret_ResourceT_Sound
  | __union_func__type_str__name_str__sendEventOnFailure_bool_opt__ret_ResourceT_Sprite2D
  | __union_func__type_str__name_str__sendEventOnFailure_bool_opt__ret_ResourceT_SpriteSheet2D
  | __union_func__type_str__name_str__sendEventOnFailure_bool_opt__ret_ResourceT_SurfaceShader
  | __union_func__type_str__name_str__sendEventOnFailure_bool_opt__ret_ResourceT_SvgResource
  | __union_func__type_str__name_str__sendEventOnFailure_bool_opt__ret_ResourceT_Technique
  | __union_func__type_str__name_str__sendEventOnFailure_bool_opt__ret_ResourceT_Texture
  | __union_func__type_str__name_str__sendEventOnFailure_bool_opt__ret_ResourceT_Texture2D
  | __union_func__type_str__name_str__sendEventOnFailure_bool_opt__ret_ResourceT_Texture2DArray
  | __union_func__type_str__name_str__sendEventOnFailure_bool_opt__ret_ResourceT_Texture3D
  | __union_func__type_str__name_str__sendEventOnFailure_bool_opt__ret_ResourceT_TextureCube
  | __union_func__type_str__name_str__sendEventOnFailure_bool_opt__ret_ResourceT_TmxFile2D
  | __union_func__type_str__name_str__sendEventOnFailure_bool_opt__ret_ResourceT_ValueAnimation
  | __union_func__type_str__name_str__sendEventOnFailure_bool_opt__ret_ResourceT_VideoTexture
  | __union_func__type_str__name_str__sendEventOnFailure_bool_opt__ret_ResourceT_VoxelModel
  | __union_func__type_str__name_str__sendEventOnFailure_bool_opt__ret_ResourceT_XMLFile
export type __union_func__type_str__ret_RefCountedT_AimOffset = (type: 'AimOffset') => AimOffset
export type __union_func__type_str__ret_RefCountedT_Animatable = (type: 'Animatable') => Animatable
export type __union_func__type_str__ret_RefCountedT_AnimatedModel = (
  type: 'AnimatedModel',
) => AnimatedModel
export type __union_func__type_str__ret_RefCountedT_AnimatedSprite2D = (
  type: 'AnimatedSprite2D',
) => AnimatedSprite2D
export type __union_func__type_str__ret_RefCountedT_Animation = (type: 'Animation') => Animation
export type __union_func__type_str__ret_RefCountedT_AnimationController = (
  type: 'AnimationController',
) => AnimationController
export type __union_func__type_str__ret_RefCountedT_AnimationSet2D = (
  type: 'AnimationSet2D',
) => AnimationSet2D
export type __union_func__type_str__ret_RefCountedT_AnimationStateMachine = (
  type: 'AnimationStateMachine',
) => AnimationStateMachine
export type __union_func__type_str__ret_RefCountedT_Audio = (type: 'Audio') => Audio
export type __union_func__type_str__ret_RefCountedT_AudioBiquadEffect = (
  type: 'AudioBiquadEffect',
) => AudioBiquadEffect
export type __union_func__type_str__ret_RefCountedT_AudioBuffer = (
  type: 'AudioBuffer',
) => AudioBuffer
export type __union_func__type_str__ret_RefCountedT_AudioCompressorEffect = (
  type: 'AudioCompressorEffect',
) => AudioCompressorEffect
export type __union_func__type_str__ret_RefCountedT_AudioEffect = (
  type: 'AudioEffect',
) => AudioEffect
export type __union_func__type_str__ret_RefCountedT_AudioGainEffect = (
  type: 'AudioGainEffect',
) => AudioGainEffect
export type __union_func__type_str__ret_RefCountedT_AudioReverbEffect = (
  type: 'AudioReverbEffect',
) => AudioReverbEffect
export type __union_func__type_str__ret_RefCountedT_AudioSoftClipEffect = (
  type: 'AudioSoftClipEffect',
) => AudioSoftClipEffect
export type __union_func__type_str__ret_RefCountedT_BillboardSet = (
  type: 'BillboardSet',
) => BillboardSet
export type __union_func__type_str__ret_RefCountedT_BlendSpace1D = (
  type: 'BlendSpace1D',
) => BlendSpace1D
export type __union_func__type_str__ret_RefCountedT_BlendSpace2D = (
  type: 'BlendSpace2D',
) => BlendSpace2D
export type __union_func__type_str__ret_RefCountedT_BlendSpaceBase = (
  type: 'BlendSpaceBase',
) => BlendSpaceBase
export type __union_func__type_str__ret_RefCountedT_BlendSpaceResource = (
  type: 'BlendSpaceResource',
) => BlendSpaceResource
export type __union_func__type_str__ret_RefCountedT_BorderImage = (
  type: 'BorderImage',
) => BorderImage
export type __union_func__type_str__ret_RefCountedT_Button = (type: 'Button') => Button
export type __union_func__type_str__ret_RefCountedT_CPUTexture = (type: 'CPUTexture') => CPUTexture
export type __union_func__type_str__ret_RefCountedT_Camera = (type: 'Camera') => Camera
export type __union_func__type_str__ret_RefCountedT_CascadeParticleSystem = (
  type: 'CascadeParticleSystem',
) => CascadeParticleSystem
export type __union_func__type_str__ret_RefCountedT_CascadeParticleSystemInstance = (
  type: 'CascadeParticleSystemInstance',
) => CascadeParticleSystemInstance
export type __union_func__type_str__ret_RefCountedT_CharacterComponent = (
  type: 'CharacterComponent',
) => CharacterComponent
export type __union_func__type_str__ret_RefCountedT_CheckBox = (type: 'CheckBox') => CheckBox
export type __union_func__type_str__ret_RefCountedT_CollisionBox2D = (
  type: 'CollisionBox2D',
) => CollisionBox2D
export type __union_func__type_str__ret_RefCountedT_CollisionChain2D = (
  type: 'CollisionChain2D',
) => CollisionChain2D
export type __union_func__type_str__ret_RefCountedT_CollisionCircle2D = (
  type: 'CollisionCircle2D',
) => CollisionCircle2D
export type __union_func__type_str__ret_RefCountedT_CollisionEdge2D = (
  type: 'CollisionEdge2D',
) => CollisionEdge2D
export type __union_func__type_str__ret_RefCountedT_CollisionPolygon2D = (
  type: 'CollisionPolygon2D',
) => CollisionPolygon2D
export type __union_func__type_str__ret_RefCountedT_CollisionShape = (
  type: 'CollisionShape',
) => CollisionShape
export type __union_func__type_str__ret_RefCountedT_CollisionShape2D = (
  type: 'CollisionShape2D',
) => CollisionShape2D
export type __union_func__type_str__ret_RefCountedT_ColorLUT = (type: 'ColorLUT') => ColorLUT
export type __union_func__type_str__ret_RefCountedT_Component = (type: 'Component') => Component
export type __union_func__type_str__ret_RefCountedT_ComputeBuffer = (
  type: 'ComputeBuffer',
) => ComputeBuffer
export type __union_func__type_str__ret_RefCountedT_ComputeDispatch = (
  type: 'ComputeDispatch',
) => ComputeDispatch
export type __union_func__type_str__ret_RefCountedT_ComputeReadback = (
  type: 'ComputeReadback',
) => ComputeReadback
export type __union_func__type_str__ret_RefCountedT_Connection = (type: 'Connection') => Connection
export type __union_func__type_str__ret_RefCountedT_Console = (type: 'Console') => Console
export type __union_func__type_str__ret_RefCountedT_Constraint = (type: 'Constraint') => Constraint
export type __union_func__type_str__ret_RefCountedT_Constraint2D = (
  type: 'Constraint2D',
) => Constraint2D
export type __union_func__type_str__ret_RefCountedT_ConstraintDistance2D = (
  type: 'ConstraintDistance2D',
) => ConstraintDistance2D
export type __union_func__type_str__ret_RefCountedT_ConstraintFriction2D = (
  type: 'ConstraintFriction2D',
) => ConstraintFriction2D
export type __union_func__type_str__ret_RefCountedT_ConstraintGear2D = (
  type: 'ConstraintGear2D',
) => ConstraintGear2D
export type __union_func__type_str__ret_RefCountedT_ConstraintMotor2D = (
  type: 'ConstraintMotor2D',
) => ConstraintMotor2D
export type __union_func__type_str__ret_RefCountedT_ConstraintMouse2D = (
  type: 'ConstraintMouse2D',
) => ConstraintMouse2D
export type __union_func__type_str__ret_RefCountedT_ConstraintPrismatic2D = (
  type: 'ConstraintPrismatic2D',
) => ConstraintPrismatic2D
export type __union_func__type_str__ret_RefCountedT_ConstraintPulley2D = (
  type: 'ConstraintPulley2D',
) => ConstraintPulley2D
export type __union_func__type_str__ret_RefCountedT_ConstraintRevolute2D = (
  type: 'ConstraintRevolute2D',
) => ConstraintRevolute2D
export type __union_func__type_str__ret_RefCountedT_ConstraintRope2D = (
  type: 'ConstraintRope2D',
) => ConstraintRope2D
export type __union_func__type_str__ret_RefCountedT_ConstraintWeld2D = (
  type: 'ConstraintWeld2D',
) => ConstraintWeld2D
export type __union_func__type_str__ret_RefCountedT_ConstraintWheel2D = (
  type: 'ConstraintWheel2D',
) => ConstraintWheel2D
export type __union_func__type_str__ret_RefCountedT_CrowdAgent = (type: 'CrowdAgent') => CrowdAgent
export type __union_func__type_str__ret_RefCountedT_CrowdManager = (
  type: 'CrowdManager',
) => CrowdManager
export type __union_func__type_str__ret_RefCountedT_Cursor = (type: 'Cursor') => Cursor
export type __union_func__type_str__ret_RefCountedT_CustomGeometry = (
  type: 'CustomGeometry',
) => CustomGeometry
export type __union_func__type_str__ret_RefCountedT_Database = (type: 'Database') => Database
export type __union_func__type_str__ret_RefCountedT_DbConnection = (
  type: 'DbConnection',
) => DbConnection
export type __union_func__type_str__ret_RefCountedT_DebugHud = (type: 'DebugHud') => DebugHud
export type __union_func__type_str__ret_RefCountedT_DebugRenderer = (
  type: 'DebugRenderer',
) => DebugRenderer
export type __union_func__type_str__ret_RefCountedT_DecalSet = (type: 'DecalSet') => DecalSet
export type __union_func__type_str__ret_RefCountedT_DepthOfField = (
  type: 'DepthOfField',
) => DepthOfField
export type __union_func__type_str__ret_RefCountedT_DownloadManager = (
  type: 'DownloadManager',
) => DownloadManager
export type __union_func__type_str__ret_RefCountedT_DownloadTask = (
  type: 'DownloadTask',
) => DownloadTask
export type __union_func__type_str__ret_RefCountedT_Drawable = (type: 'Drawable') => Drawable
export type __union_func__type_str__ret_RefCountedT_Drawable2D = (type: 'Drawable2D') => Drawable2D
export type __union_func__type_str__ret_RefCountedT_DropDownList = (
  type: 'DropDownList',
) => DropDownList
export type __union_func__type_str__ret_RefCountedT_DynamicNavigationMesh = (
  type: 'DynamicNavigationMesh',
) => DynamicNavigationMesh
export type __union_func__type_str__ret_RefCountedT_Engine = (type: 'Engine') => Engine
export type __union_func__type_str__ret_RefCountedT_FFTWaterSurface = (
  type: 'FFTWaterSurface',
) => FFTWaterSurface
export type __union_func__type_str__ret_RefCountedT_File = (type: 'File') => File
export type __union_func__type_str__ret_RefCountedT_FileSelector = (
  type: 'FileSelector',
) => FileSelector
export type __union_func__type_str__ret_RefCountedT_FileSystem = (type: 'FileSystem') => FileSystem
export type __union_func__type_str__ret_RefCountedT_Font = (type: 'Font') => Font
export type __union_func__type_str__ret_RefCountedT_FontManager = (
  type: 'FontManager',
) => FontManager
export type __union_func__type_str__ret_RefCountedT_Geometry = (type: 'Geometry') => Geometry
export type __union_func__type_str__ret_RefCountedT_GerstnerWaterSurface = (
  type: 'GerstnerWaterSurface',
) => GerstnerWaterSurface
export type __union_func__type_str__ret_RefCountedT_Graphics = (type: 'Graphics') => Graphics
export type __union_func__type_str__ret_RefCountedT_GrassField = (type: 'GrassField') => GrassField
export type __union_func__type_str__ret_RefCountedT_HierarchyContainer = (
  type: 'HierarchyContainer',
) => HierarchyContainer
export type __union_func__type_str__ret_RefCountedT_HttpClient = (type: 'HttpClient') => HttpClient
export type __union_func__type_str__ret_RefCountedT_HttpManager = (
  type: 'HttpManager',
) => HttpManager
export type __union_func__type_str__ret_RefCountedT_HttpRequest = (
  type: 'HttpRequest',
) => HttpRequest
export type __union_func__type_str__ret_RefCountedT_IKConstraint = (
  type: 'IKConstraint',
) => IKConstraint
export type __union_func__type_str__ret_RefCountedT_IKEffector = (type: 'IKEffector') => IKEffector
export type __union_func__type_str__ret_RefCountedT_IKSolver = (type: 'IKSolver') => IKSolver
export type __union_func__type_str__ret_RefCountedT_Image = (type: 'Image') => Image
export type __union_func__type_str__ret_RefCountedT_IndexBuffer = (
  type: 'IndexBuffer',
) => IndexBuffer
export type __union_func__type_str__ret_RefCountedT_Input = (type: 'Input') => Input
export type __union_func__type_str__ret_RefCountedT_JSONFile = (type: 'JSONFile') => JSONFile
export type __union_func__type_str__ret_RefCountedT_KawaiiPhysics = (
  type: 'KawaiiPhysics',
) => KawaiiPhysics
export type __union_func__type_str__ret_RefCountedT_KinematicCharacterController = (
  type: 'KinematicCharacterController',
) => KinematicCharacterController
export type __union_func__type_str__ret_RefCountedT_Light = (type: 'Light') => Light
export type __union_func__type_str__ret_RefCountedT_LineEdit = (type: 'LineEdit') => LineEdit
export type __union_func__type_str__ret_RefCountedT_ListView = (type: 'ListView') => ListView
export type __union_func__type_str__ret_RefCountedT_LocalFogVolume = (
  type: 'LocalFogVolume',
) => LocalFogVolume
export type __union_func__type_str__ret_RefCountedT_Localization = (
  type: 'Localization',
) => Localization
export type __union_func__type_str__ret_RefCountedT_Log = (type: 'Log') => Log
export type __union_func__type_str__ret_RefCountedT_LogicComponent = (
  type: 'LogicComponent',
) => LogicComponent
export type __union_func__type_str__ret_RefCountedT_LuaScriptInstance = (
  type: 'LuaScriptInstance',
) => LuaScriptInstance
export type __union_func__type_str__ret_RefCountedT_Material = (type: 'Material') => Material
export type __union_func__type_str__ret_RefCountedT_Menu = (type: 'Menu') => Menu
export type __union_func__type_str__ret_RefCountedT_MergedStaticModel = (
  type: 'MergedStaticModel',
) => MergedStaticModel
export type __union_func__type_str__ret_RefCountedT_MessageBox = (type: 'MessageBox') => MessageBox
export type __union_func__type_str__ret_RefCountedT_Model = (type: 'Model') => Model
export type __union_func__type_str__ret_RefCountedT_NamedPipe = (type: 'NamedPipe') => NamedPipe
export type __union_func__type_str__ret_RefCountedT_NavArea = (type: 'NavArea') => NavArea
export type __union_func__type_str__ret_RefCountedT_Navigable = (type: 'Navigable') => Navigable
export type __union_func__type_str__ret_RefCountedT_NavigationMesh = (
  type: 'NavigationMesh',
) => NavigationMesh
export type __union_func__type_str__ret_RefCountedT_NetworkPriority = (
  type: 'NetworkPriority',
) => NetworkPriority
export type __union_func__type_str__ret_RefCountedT_Node = (type: 'Node') => Node
export type __union_func__type_str__ret_RefCountedT_Object = (type: 'Object') => Object
export type __union_func__type_str__ret_RefCountedT_ObjectAnimation = (
  type: 'ObjectAnimation',
) => ObjectAnimation
export type __union_func__type_str__ret_RefCountedT_Obstacle = (type: 'Obstacle') => Obstacle
export type __union_func__type_str__ret_RefCountedT_Octree = (type: 'Octree') => Octree
export type __union_func__type_str__ret_RefCountedT_OffMeshConnection = (
  type: 'OffMeshConnection',
) => OffMeshConnection
export type __union_func__type_str__ret_RefCountedT_PackageFile = (
  type: 'PackageFile',
) => PackageFile
export type __union_func__type_str__ret_RefCountedT_Paintable = (type: 'Paintable') => Paintable
export type __union_func__type_str__ret_RefCountedT_ParameterContext = (
  type: 'ParameterContext',
) => ParameterContext
export type __union_func__type_str__ret_RefCountedT_ParticleEffect = (
  type: 'ParticleEffect',
) => ParticleEffect
export type __union_func__type_str__ret_RefCountedT_ParticleEffect2D = (
  type: 'ParticleEffect2D',
) => ParticleEffect2D
export type __union_func__type_str__ret_RefCountedT_ParticleEmitter = (
  type: 'ParticleEmitter',
) => ParticleEmitter
export type __union_func__type_str__ret_RefCountedT_ParticleEmitter2D = (
  type: 'ParticleEmitter2D',
) => ParticleEmitter2D
export type __union_func__type_str__ret_RefCountedT_Pass = (type: 'Pass') => Pass
export type __union_func__type_str__ret_RefCountedT_PhysicsWorld = (
  type: 'PhysicsWorld',
) => PhysicsWorld
export type __union_func__type_str__ret_RefCountedT_PhysicsWorld2D = (
  type: 'PhysicsWorld2D',
) => PhysicsWorld2D
export type __union_func__type_str__ret_RefCountedT_PlaneWaterSurface = (
  type: 'PlaneWaterSurface',
) => PlaneWaterSurface
export type __union_func__type_str__ret_RefCountedT_PrefabReference = (
  type: 'PrefabReference',
) => PrefabReference
export type __union_func__type_str__ret_RefCountedT_PrefabResource = (
  type: 'PrefabResource',
) => PrefabResource
export type __union_func__type_str__ret_RefCountedT_ProceduralGeometry = (
  type: 'ProceduralGeometry',
) => ProceduralGeometry
export type __union_func__type_str__ret_RefCountedT_ProceduralSky = (
  type: 'ProceduralSky',
) => ProceduralSky
export type __union_func__type_str__ret_RefCountedT_ProgressBar = (
  type: 'ProgressBar',
) => ProgressBar
export type __union_func__type_str__ret_RefCountedT_RaycastVehicle = (
  type: 'RaycastVehicle',
) => RaycastVehicle
export type __union_func__type_str__ret_RefCountedT_RefCounted = (type: 'RefCounted') => RefCounted
export type __union_func__type_str__ret_RefCountedT_Renderer2D = (type: 'Renderer2D') => Renderer2D
export type __union_func__type_str__ret_RefCountedT_Resource = (type: 'Resource') => Resource
export type __union_func__type_str__ret_RefCountedT_ResourceWithMetadata = (
  type: 'ResourceWithMetadata',
) => ResourceWithMetadata
export type __union_func__type_str__ret_RefCountedT_RibbonTrail = (
  type: 'RibbonTrail',
) => RibbonTrail
export type __union_func__type_str__ret_RefCountedT_RigidBody = (type: 'RigidBody') => RigidBody
export type __union_func__type_str__ret_RefCountedT_RigidBody2D = (
  type: 'RigidBody2D',
) => RigidBody2D
export type __union_func__type_str__ret_RefCountedT_RuntimeDebugger = (
  type: 'RuntimeDebugger',
) => RuntimeDebugger
export type __union_func__type_str__ret_RefCountedT_Scene = (type: 'Scene') => Scene
export type __union_func__type_str__ret_RefCountedT_ScrollBar = (type: 'ScrollBar') => ScrollBar
export type __union_func__type_str__ret_RefCountedT_ScrollView = (type: 'ScrollView') => ScrollView
export type __union_func__type_str__ret_RefCountedT_Serializable = (
  type: 'Serializable',
) => Serializable
export type __union_func__type_str__ret_RefCountedT_SkinTextureBuffer = (
  type: 'SkinTextureBuffer',
) => SkinTextureBuffer
export type __union_func__type_str__ret_RefCountedT_SkyAtmosphere = (
  type: 'SkyAtmosphere',
) => SkyAtmosphere
export type __union_func__type_str__ret_RefCountedT_SkyLightCapture = (
  type: 'SkyLightCapture',
) => SkyLightCapture
export type __union_func__type_str__ret_RefCountedT_Skybox = (type: 'Skybox') => Skybox
export type __union_func__type_str__ret_RefCountedT_Slider = (type: 'Slider') => Slider
export type __union_func__type_str__ret_RefCountedT_Sound = (type: 'Sound') => Sound
export type __union_func__type_str__ret_RefCountedT_SoundListener = (
  type: 'SoundListener',
) => SoundListener
export type __union_func__type_str__ret_RefCountedT_SoundSource = (
  type: 'SoundSource',
) => SoundSource
export type __union_func__type_str__ret_RefCountedT_SoundSource3D = (
  type: 'SoundSource3D',
) => SoundSource3D
export type __union_func__type_str__ret_RefCountedT_SpineBone = (type: 'SpineBone') => SpineBone
export type __union_func__type_str__ret_RefCountedT_SpineInstance = (
  type: 'SpineInstance',
) => SpineInstance
export type __union_func__type_str__ret_RefCountedT_SpineSlot = (type: 'SpineSlot') => SpineSlot
export type __union_func__type_str__ret_RefCountedT_SplinePath = (type: 'SplinePath') => SplinePath
export type __union_func__type_str__ret_RefCountedT_Sprite = (type: 'Sprite') => Sprite
export type __union_func__type_str__ret_RefCountedT_Sprite2D = (type: 'Sprite2D') => Sprite2D
export type __union_func__type_str__ret_RefCountedT_SpriteSheet2D = (
  type: 'SpriteSheet2D',
) => SpriteSheet2D
export type __union_func__type_str__ret_RefCountedT_StaticModel = (
  type: 'StaticModel',
) => StaticModel
export type __union_func__type_str__ret_RefCountedT_StaticModelGroup = (
  type: 'StaticModelGroup',
) => StaticModelGroup
export type __union_func__type_str__ret_RefCountedT_StaticModelMerger = (
  type: 'StaticModelMerger',
) => StaticModelMerger
export type __union_func__type_str__ret_RefCountedT_StaticSprite2D = (
  type: 'StaticSprite2D',
) => StaticSprite2D
export type __union_func__type_str__ret_RefCountedT_StretchableSprite2D = (
  type: 'StretchableSprite2D',
) => StretchableSprite2D
export type __union_func__type_str__ret_RefCountedT_SurfaceShader = (
  type: 'SurfaceShader',
) => SurfaceShader
export type __union_func__type_str__ret_RefCountedT_SvgElement = (type: 'SvgElement') => SvgElement
export type __union_func__type_str__ret_RefCountedT_SvgInstance = (
  type: 'SvgInstance',
) => SvgInstance
export type __union_func__type_str__ret_RefCountedT_SvgResource = (
  type: 'SvgResource',
) => SvgResource
export type __union_func__type_str__ret_RefCountedT_Technique = (type: 'Technique') => Technique
export type __union_func__type_str__ret_RefCountedT_Terrain = (type: 'Terrain') => Terrain
export type __union_func__type_str__ret_RefCountedT_TerrainPatch = (
  type: 'TerrainPatch',
) => TerrainPatch
export type __union_func__type_str__ret_RefCountedT_Text = (type: 'Text') => Text
export type __union_func__type_str__ret_RefCountedT_Text3D = (type: 'Text3D') => Text3D
export type __union_func__type_str__ret_RefCountedT_Texture = (type: 'Texture') => Texture
export type __union_func__type_str__ret_RefCountedT_Texture2D = (type: 'Texture2D') => Texture2D
export type __union_func__type_str__ret_RefCountedT_Texture2DArray = (
  type: 'Texture2DArray',
) => Texture2DArray
export type __union_func__type_str__ret_RefCountedT_Texture3D = (type: 'Texture3D') => Texture3D
export type __union_func__type_str__ret_RefCountedT_TextureCube = (
  type: 'TextureCube',
) => TextureCube
export type __union_func__type_str__ret_RefCountedT_TileMap2D = (type: 'TileMap2D') => TileMap2D
export type __union_func__type_str__ret_RefCountedT_TileMapLayer2D = (
  type: 'TileMapLayer2D',
) => TileMapLayer2D
export type __union_func__type_str__ret_RefCountedT_Time = (type: 'Time') => Time
export type __union_func__type_str__ret_RefCountedT_TmxFile2D = (type: 'TmxFile2D') => TmxFile2D
export type __union_func__type_str__ret_RefCountedT_ToolTip = (type: 'ToolTip') => ToolTip
export type __union_func__type_str__ret_RefCountedT_UI = (type: 'UI') => UI
export type __union_func__type_str__ret_RefCountedT_UIComponent = (
  type: 'UIComponent',
) => UIComponent
export type __union_func__type_str__ret_RefCountedT_UIElement = (type: 'UIElement') => UIElement
export type __union_func__type_str__ret_RefCountedT_UISelectable = (
  type: 'UISelectable',
) => UISelectable
export type __union_func__type_str__ret_RefCountedT_ValueAnimation = (
  type: 'ValueAnimation',
) => ValueAnimation
export type __union_func__type_str__ret_RefCountedT_VertexBuffer = (
  type: 'VertexBuffer',
) => VertexBuffer
export type __union_func__type_str__ret_RefCountedT_VideoPlayer = (
  type: 'VideoPlayer',
) => VideoPlayer
export type __union_func__type_str__ret_RefCountedT_VideoTexture = (
  type: 'VideoTexture',
) => VideoTexture
export type __union_func__type_str__ret_RefCountedT_View3D = (type: 'View3D') => View3D
export type __union_func__type_str__ret_RefCountedT_VolumetricCloud = (
  type: 'VolumetricCloud',
) => VolumetricCloud
export type __union_func__type_str__ret_RefCountedT_VoxelAssembly = (
  type: 'VoxelAssembly',
) => VoxelAssembly
export type __union_func__type_str__ret_RefCountedT_VoxelCharacterController = (
  type: 'VoxelCharacterController',
) => VoxelCharacterController
export type __union_func__type_str__ret_RefCountedT_VoxelConstraint = (
  type: 'VoxelConstraint',
) => VoxelConstraint
export type __union_func__type_str__ret_RefCountedT_VoxelModel = (type: 'VoxelModel') => VoxelModel
export type __union_func__type_str__ret_RefCountedT_VoxelPhysicsWorld = (
  type: 'VoxelPhysicsWorld',
) => VoxelPhysicsWorld
export type __union_func__type_str__ret_RefCountedT_VoxelRollingContact = (
  type: 'VoxelRollingContact',
) => VoxelRollingContact
export type __union_func__type_str__ret_RefCountedT_VoxelVehicle = (
  type: 'VoxelVehicle',
) => VoxelVehicle
export type __union_func__type_str__ret_RefCountedT_VoxelVolume = (
  type: 'VoxelVolume',
) => VoxelVolume
export type __union_func__type_str__ret_RefCountedT_WaterBody = (type: 'WaterBody') => WaterBody
export type __union_func__type_str__ret_RefCountedT_WaterSurface = (
  type: 'WaterSurface',
) => WaterSurface
export type __union_func__type_str__ret_RefCountedT_WaterViewState = (
  type: 'WaterViewState',
) => WaterViewState
export type __union_func__type_str__ret_RefCountedT_WaterWorld = (type: 'WaterWorld') => WaterWorld
export type __union_func__type_str__ret_RefCountedT_Window = (type: 'Window') => Window
export type __union_func__type_str__ret_RefCountedT_WorldPartitionCell = (
  type: 'WorldPartitionCell',
) => WorldPartitionCell
export type __union_func__type_str__ret_RefCountedT_WorldPartitionComponent = (
  type: 'WorldPartitionComponent',
) => WorldPartitionComponent
export type __union_func__type_str__ret_RefCountedT_XMLFile = (type: 'XMLFile') => XMLFile
export type __union_func__type_str__ret_RefCountedT_Zone = (type: 'Zone') => Zone
export type __union_func__type_str__ret_RefCountedT =
  | __union_func__type_str__ret_RefCountedT_AimOffset
  | __union_func__type_str__ret_RefCountedT_Animatable
  | __union_func__type_str__ret_RefCountedT_AnimatedModel
  | __union_func__type_str__ret_RefCountedT_AnimatedSprite2D
  | __union_func__type_str__ret_RefCountedT_Animation
  | __union_func__type_str__ret_RefCountedT_AnimationController
  | __union_func__type_str__ret_RefCountedT_AnimationSet2D
  | __union_func__type_str__ret_RefCountedT_AnimationStateMachine
  | __union_func__type_str__ret_RefCountedT_Audio
  | __union_func__type_str__ret_RefCountedT_AudioBiquadEffect
  | __union_func__type_str__ret_RefCountedT_AudioBuffer
  | __union_func__type_str__ret_RefCountedT_AudioCompressorEffect
  | __union_func__type_str__ret_RefCountedT_AudioEffect
  | __union_func__type_str__ret_RefCountedT_AudioGainEffect
  | __union_func__type_str__ret_RefCountedT_AudioReverbEffect
  | __union_func__type_str__ret_RefCountedT_AudioSoftClipEffect
  | __union_func__type_str__ret_RefCountedT_BillboardSet
  | __union_func__type_str__ret_RefCountedT_BlendSpace1D
  | __union_func__type_str__ret_RefCountedT_BlendSpace2D
  | __union_func__type_str__ret_RefCountedT_BlendSpaceBase
  | __union_func__type_str__ret_RefCountedT_BlendSpaceResource
  | __union_func__type_str__ret_RefCountedT_BorderImage
  | __union_func__type_str__ret_RefCountedT_Button
  | __union_func__type_str__ret_RefCountedT_CPUTexture
  | __union_func__type_str__ret_RefCountedT_Camera
  | __union_func__type_str__ret_RefCountedT_CascadeParticleSystem
  | __union_func__type_str__ret_RefCountedT_CascadeParticleSystemInstance
  | __union_func__type_str__ret_RefCountedT_CharacterComponent
  | __union_func__type_str__ret_RefCountedT_CheckBox
  | __union_func__type_str__ret_RefCountedT_CollisionBox2D
  | __union_func__type_str__ret_RefCountedT_CollisionChain2D
  | __union_func__type_str__ret_RefCountedT_CollisionCircle2D
  | __union_func__type_str__ret_RefCountedT_CollisionEdge2D
  | __union_func__type_str__ret_RefCountedT_CollisionPolygon2D
  | __union_func__type_str__ret_RefCountedT_CollisionShape
  | __union_func__type_str__ret_RefCountedT_CollisionShape2D
  | __union_func__type_str__ret_RefCountedT_ColorLUT
  | __union_func__type_str__ret_RefCountedT_Component
  | __union_func__type_str__ret_RefCountedT_ComputeBuffer
  | __union_func__type_str__ret_RefCountedT_ComputeDispatch
  | __union_func__type_str__ret_RefCountedT_ComputeReadback
  | __union_func__type_str__ret_RefCountedT_Connection
  | __union_func__type_str__ret_RefCountedT_Console
  | __union_func__type_str__ret_RefCountedT_Constraint
  | __union_func__type_str__ret_RefCountedT_Constraint2D
  | __union_func__type_str__ret_RefCountedT_ConstraintDistance2D
  | __union_func__type_str__ret_RefCountedT_ConstraintFriction2D
  | __union_func__type_str__ret_RefCountedT_ConstraintGear2D
  | __union_func__type_str__ret_RefCountedT_ConstraintMotor2D
  | __union_func__type_str__ret_RefCountedT_ConstraintMouse2D
  | __union_func__type_str__ret_RefCountedT_ConstraintPrismatic2D
  | __union_func__type_str__ret_RefCountedT_ConstraintPulley2D
  | __union_func__type_str__ret_RefCountedT_ConstraintRevolute2D
  | __union_func__type_str__ret_RefCountedT_ConstraintRope2D
  | __union_func__type_str__ret_RefCountedT_ConstraintWeld2D
  | __union_func__type_str__ret_RefCountedT_ConstraintWheel2D
  | __union_func__type_str__ret_RefCountedT_CrowdAgent
  | __union_func__type_str__ret_RefCountedT_CrowdManager
  | __union_func__type_str__ret_RefCountedT_Cursor
  | __union_func__type_str__ret_RefCountedT_CustomGeometry
  | __union_func__type_str__ret_RefCountedT_Database
  | __union_func__type_str__ret_RefCountedT_DbConnection
  | __union_func__type_str__ret_RefCountedT_DebugHud
  | __union_func__type_str__ret_RefCountedT_DebugRenderer
  | __union_func__type_str__ret_RefCountedT_DecalSet
  | __union_func__type_str__ret_RefCountedT_DepthOfField
  | __union_func__type_str__ret_RefCountedT_DownloadManager
  | __union_func__type_str__ret_RefCountedT_DownloadTask
  | __union_func__type_str__ret_RefCountedT_Drawable
  | __union_func__type_str__ret_RefCountedT_Drawable2D
  | __union_func__type_str__ret_RefCountedT_DropDownList
  | __union_func__type_str__ret_RefCountedT_DynamicNavigationMesh
  | __union_func__type_str__ret_RefCountedT_Engine
  | __union_func__type_str__ret_RefCountedT_FFTWaterSurface
  | __union_func__type_str__ret_RefCountedT_File
  | __union_func__type_str__ret_RefCountedT_FileSelector
  | __union_func__type_str__ret_RefCountedT_FileSystem
  | __union_func__type_str__ret_RefCountedT_Font
  | __union_func__type_str__ret_RefCountedT_FontManager
  | __union_func__type_str__ret_RefCountedT_Geometry
  | __union_func__type_str__ret_RefCountedT_GerstnerWaterSurface
  | __union_func__type_str__ret_RefCountedT_Graphics
  | __union_func__type_str__ret_RefCountedT_GrassField
  | __union_func__type_str__ret_RefCountedT_HierarchyContainer
  | __union_func__type_str__ret_RefCountedT_HttpClient
  | __union_func__type_str__ret_RefCountedT_HttpManager
  | __union_func__type_str__ret_RefCountedT_HttpRequest
  | __union_func__type_str__ret_RefCountedT_IKConstraint
  | __union_func__type_str__ret_RefCountedT_IKEffector
  | __union_func__type_str__ret_RefCountedT_IKSolver
  | __union_func__type_str__ret_RefCountedT_Image
  | __union_func__type_str__ret_RefCountedT_IndexBuffer
  | __union_func__type_str__ret_RefCountedT_Input
  | __union_func__type_str__ret_RefCountedT_JSONFile
  | __union_func__type_str__ret_RefCountedT_KawaiiPhysics
  | __union_func__type_str__ret_RefCountedT_KinematicCharacterController
  | __union_func__type_str__ret_RefCountedT_Light
  | __union_func__type_str__ret_RefCountedT_LineEdit
  | __union_func__type_str__ret_RefCountedT_ListView
  | __union_func__type_str__ret_RefCountedT_LocalFogVolume
  | __union_func__type_str__ret_RefCountedT_Localization
  | __union_func__type_str__ret_RefCountedT_Log
  | __union_func__type_str__ret_RefCountedT_LogicComponent
  | __union_func__type_str__ret_RefCountedT_LuaScriptInstance
  | __union_func__type_str__ret_RefCountedT_Material
  | __union_func__type_str__ret_RefCountedT_Menu
  | __union_func__type_str__ret_RefCountedT_MergedStaticModel
  | __union_func__type_str__ret_RefCountedT_MessageBox
  | __union_func__type_str__ret_RefCountedT_Model
  | __union_func__type_str__ret_RefCountedT_NamedPipe
  | __union_func__type_str__ret_RefCountedT_NavArea
  | __union_func__type_str__ret_RefCountedT_Navigable
  | __union_func__type_str__ret_RefCountedT_NavigationMesh
  | __union_func__type_str__ret_RefCountedT_NetworkPriority
  | __union_func__type_str__ret_RefCountedT_Node
  | __union_func__type_str__ret_RefCountedT_Object
  | __union_func__type_str__ret_RefCountedT_ObjectAnimation
  | __union_func__type_str__ret_RefCountedT_Obstacle
  | __union_func__type_str__ret_RefCountedT_Octree
  | __union_func__type_str__ret_RefCountedT_OffMeshConnection
  | __union_func__type_str__ret_RefCountedT_PackageFile
  | __union_func__type_str__ret_RefCountedT_Paintable
  | __union_func__type_str__ret_RefCountedT_ParameterContext
  | __union_func__type_str__ret_RefCountedT_ParticleEffect
  | __union_func__type_str__ret_RefCountedT_ParticleEffect2D
  | __union_func__type_str__ret_RefCountedT_ParticleEmitter
  | __union_func__type_str__ret_RefCountedT_ParticleEmitter2D
  | __union_func__type_str__ret_RefCountedT_Pass
  | __union_func__type_str__ret_RefCountedT_PhysicsWorld
  | __union_func__type_str__ret_RefCountedT_PhysicsWorld2D
  | __union_func__type_str__ret_RefCountedT_PlaneWaterSurface
  | __union_func__type_str__ret_RefCountedT_PrefabReference
  | __union_func__type_str__ret_RefCountedT_PrefabResource
  | __union_func__type_str__ret_RefCountedT_ProceduralGeometry
  | __union_func__type_str__ret_RefCountedT_ProceduralSky
  | __union_func__type_str__ret_RefCountedT_ProgressBar
  | __union_func__type_str__ret_RefCountedT_RaycastVehicle
  | __union_func__type_str__ret_RefCountedT_RefCounted
  | __union_func__type_str__ret_RefCountedT_Renderer2D
  | __union_func__type_str__ret_RefCountedT_Resource
  | __union_func__type_str__ret_RefCountedT_ResourceWithMetadata
  | __union_func__type_str__ret_RefCountedT_RibbonTrail
  | __union_func__type_str__ret_RefCountedT_RigidBody
  | __union_func__type_str__ret_RefCountedT_RigidBody2D
  | __union_func__type_str__ret_RefCountedT_RuntimeDebugger
  | __union_func__type_str__ret_RefCountedT_Scene
  | __union_func__type_str__ret_RefCountedT_ScrollBar
  | __union_func__type_str__ret_RefCountedT_ScrollView
  | __union_func__type_str__ret_RefCountedT_Serializable
  | __union_func__type_str__ret_RefCountedT_SkinTextureBuffer
  | __union_func__type_str__ret_RefCountedT_SkyAtmosphere
  | __union_func__type_str__ret_RefCountedT_SkyLightCapture
  | __union_func__type_str__ret_RefCountedT_Skybox
  | __union_func__type_str__ret_RefCountedT_Slider
  | __union_func__type_str__ret_RefCountedT_Sound
  | __union_func__type_str__ret_RefCountedT_SoundListener
  | __union_func__type_str__ret_RefCountedT_SoundSource
  | __union_func__type_str__ret_RefCountedT_SoundSource3D
  | __union_func__type_str__ret_RefCountedT_SpineBone
  | __union_func__type_str__ret_RefCountedT_SpineInstance
  | __union_func__type_str__ret_RefCountedT_SpineSlot
  | __union_func__type_str__ret_RefCountedT_SplinePath
  | __union_func__type_str__ret_RefCountedT_Sprite
  | __union_func__type_str__ret_RefCountedT_Sprite2D
  | __union_func__type_str__ret_RefCountedT_SpriteSheet2D
  | __union_func__type_str__ret_RefCountedT_StaticModel
  | __union_func__type_str__ret_RefCountedT_StaticModelGroup
  | __union_func__type_str__ret_RefCountedT_StaticModelMerger
  | __union_func__type_str__ret_RefCountedT_StaticSprite2D
  | __union_func__type_str__ret_RefCountedT_StretchableSprite2D
  | __union_func__type_str__ret_RefCountedT_SurfaceShader
  | __union_func__type_str__ret_RefCountedT_SvgElement
  | __union_func__type_str__ret_RefCountedT_SvgInstance
  | __union_func__type_str__ret_RefCountedT_SvgResource
  | __union_func__type_str__ret_RefCountedT_Technique
  | __union_func__type_str__ret_RefCountedT_Terrain
  | __union_func__type_str__ret_RefCountedT_TerrainPatch
  | __union_func__type_str__ret_RefCountedT_Text
  | __union_func__type_str__ret_RefCountedT_Text3D
  | __union_func__type_str__ret_RefCountedT_Texture
  | __union_func__type_str__ret_RefCountedT_Texture2D
  | __union_func__type_str__ret_RefCountedT_Texture2DArray
  | __union_func__type_str__ret_RefCountedT_Texture3D
  | __union_func__type_str__ret_RefCountedT_TextureCube
  | __union_func__type_str__ret_RefCountedT_TileMap2D
  | __union_func__type_str__ret_RefCountedT_TileMapLayer2D
  | __union_func__type_str__ret_RefCountedT_Time
  | __union_func__type_str__ret_RefCountedT_TmxFile2D
  | __union_func__type_str__ret_RefCountedT_ToolTip
  | __union_func__type_str__ret_RefCountedT_UI
  | __union_func__type_str__ret_RefCountedT_UIComponent
  | __union_func__type_str__ret_RefCountedT_UIElement
  | __union_func__type_str__ret_RefCountedT_UISelectable
  | __union_func__type_str__ret_RefCountedT_ValueAnimation
  | __union_func__type_str__ret_RefCountedT_VertexBuffer
  | __union_func__type_str__ret_RefCountedT_VideoPlayer
  | __union_func__type_str__ret_RefCountedT_VideoTexture
  | __union_func__type_str__ret_RefCountedT_View3D
  | __union_func__type_str__ret_RefCountedT_VolumetricCloud
  | __union_func__type_str__ret_RefCountedT_VoxelAssembly
  | __union_func__type_str__ret_RefCountedT_VoxelCharacterController
  | __union_func__type_str__ret_RefCountedT_VoxelConstraint
  | __union_func__type_str__ret_RefCountedT_VoxelModel
  | __union_func__type_str__ret_RefCountedT_VoxelPhysicsWorld
  | __union_func__type_str__ret_RefCountedT_VoxelRollingContact
  | __union_func__type_str__ret_RefCountedT_VoxelVehicle
  | __union_func__type_str__ret_RefCountedT_VoxelVolume
  | __union_func__type_str__ret_RefCountedT_WaterBody
  | __union_func__type_str__ret_RefCountedT_WaterSurface
  | __union_func__type_str__ret_RefCountedT_WaterViewState
  | __union_func__type_str__ret_RefCountedT_WaterWorld
  | __union_func__type_str__ret_RefCountedT_Window
  | __union_func__type_str__ret_RefCountedT_WorldPartitionCell
  | __union_func__type_str__ret_RefCountedT_WorldPartitionComponent
  | __union_func__type_str__ret_RefCountedT_XMLFile
  | __union_func__type_str__ret_RefCountedT_Zone
export declare const math: {
  pow(x: number, y: number): number
  atan2(y: number, x?: number): number
  cosh(x: number): number
  sinh(x: number): number
  tanh(x: number): number
  frexp(x: number): [number, number]
  ldexp(x: number, e: number): number
  log10(x: number): number
}
