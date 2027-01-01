/** @noSelf */
declare module 'maker/internal' {
  interface AnimationControl {
    name: string
    hash: StringHash | string
    speed: number
    targetWeight: number
    fadeTime: number
    autoFadeTime: number
    removeOnCompletion: boolean
  }
  const AnimationControl: {
    (): AnimationControl
    /** @noSelf */
    'new'(): AnimationControl
  }
  interface AnimationController extends Omit<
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
    /** @param layer - unsigned char */
    Play(name: string, layer: number, looped: boolean, fadeInTime?: number): boolean
    /** @param layer - unsigned char */
    PlayExclusive(name: string, layer: number, looped: boolean, fadeTime?: number): boolean
    Stop(name: string, fadeOutTime?: number): boolean
    /** @param layer - unsigned char */
    StopLayer(layer: number, fadeOutTime?: number): LuaMultiReturn<[undefined]>
    StopAll(fadeTime?: number): LuaMultiReturn<[undefined]>
    Fade(name: string, targetWeight: number, fadeTime: number): boolean
    FadeOthers(name: string, targetWeight: number, fadeTime: number): boolean
    /** @param layer - unsigned char */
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
    /** @param layer - unsigned char */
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
  const AnimationController: {}
}
