/** @noSelf */
declare module 'maker/internal' {
  interface AudioEffect extends Omit<
    RefCounted,
    'enabled' | 'attached' | 'SetEnabled' | 'IsEnabled' | 'IsAttached'
  > {
    enabled: boolean
    attached: boolean
    SetEnabled(enable: boolean): LuaMultiReturn<[undefined]>
    IsEnabled(): boolean
    IsAttached(): boolean
  }
  const AudioEffect: {}
  interface AudioGainEffect extends Omit<AudioEffect, 'gain' | 'SetGain' | 'GetGain'> {
    gain: number
    SetGain(gain: number): LuaMultiReturn<[undefined]>
    GetGain(): number
  }
  const AudioGainEffect: {
    (gain?: number): AudioGainEffect
    (): AudioGainEffect
    /** @noSelf */
    'new'(gain?: number): AudioGainEffect
    /** @noSelf */
    'new'(): AudioGainEffect
  }
  interface AudioBiquadEffect extends Omit<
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
    SetType(type: BiquadType): LuaMultiReturn<[undefined]>
    GetType(): BiquadType
    SetFrequency(frequency: number): LuaMultiReturn<[undefined]>
    GetFrequency(): number
    SetQ(q: number): LuaMultiReturn<[undefined]>
    GetQ(): number
  }
  const AudioBiquadEffect: {
    (): AudioBiquadEffect
    /** @noSelf */
    'new'(): AudioBiquadEffect
  }
  interface AudioCompressorEffect extends Omit<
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
    SetThreshold(db: number): LuaMultiReturn<[undefined]>
    GetThreshold(): number
    SetKnee(db: number): LuaMultiReturn<[undefined]>
    GetKnee(): number
    SetRatio(ratio: number): LuaMultiReturn<[undefined]>
    GetRatio(): number
    SetAttack(seconds: number): LuaMultiReturn<[undefined]>
    GetAttack(): number
    SetRelease(seconds: number): LuaMultiReturn<[undefined]>
    GetRelease(): number
  }
  const AudioCompressorEffect: {
    (): AudioCompressorEffect
    /** @noSelf */
    'new'(): AudioCompressorEffect
  }
  interface AudioSoftClipEffect extends Omit<
    AudioEffect,
    'threshold' | 'SetThreshold' | 'GetThreshold'
  > {
    threshold: number
    SetThreshold(threshold: number): LuaMultiReturn<[undefined]>
    GetThreshold(): number
  }
  const AudioSoftClipEffect: {
    (threshold?: number): AudioSoftClipEffect
    (): AudioSoftClipEffect
    /** @noSelf */
    'new'(threshold?: number): AudioSoftClipEffect
    /** @noSelf */
    'new'(): AudioSoftClipEffect
  }
  interface AudioReverbEffect extends Omit<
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
    SetPreDelay(seconds: number): LuaMultiReturn<[undefined]>
    GetPreDelay(): number
    SetDecayTime(seconds: number): LuaMultiReturn<[undefined]>
    GetDecayTime(): number
    SetDamping(damping: number): LuaMultiReturn<[undefined]>
    GetDamping(): number
    SetRoomSize(size: number): LuaMultiReturn<[undefined]>
    GetRoomSize(): number
    SetWidth(width: number): LuaMultiReturn<[undefined]>
    GetWidth(): number
    SetLateGain(gain: number): LuaMultiReturn<[undefined]>
    GetLateGain(): number
    SetReflections(reflections: ReadonlyArray<ReadonlyArray<number>>): LuaMultiReturn<[undefined]>
    GetReflections(): ReadonlyArray<ReadonlyArray<number>>
    ClearReflections(): LuaMultiReturn<[undefined]>
  }
  const AudioReverbEffect: {
    (): AudioReverbEffect
    /** @noSelf */
    'new'(): AudioReverbEffect
  }
}
