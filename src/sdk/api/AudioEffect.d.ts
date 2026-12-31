/** @noSelf */
declare module 'maker/internal' {
  interface AudioEffect extends Omit<
    RefCounted,
    'enabled' | 'attached' | 'SetEnabled' | 'IsEnabled' | 'IsAttached'
  > {
    enabled: boolean
    attached: boolean
    SetEnabled(enable: boolean): undefined
    IsEnabled(): boolean
    IsAttached(): boolean
  }
  const AudioEffect: {}
  interface AudioGainEffect extends Omit<AudioEffect, 'gain' | 'SetGain' | 'GetGain'> {
    gain: number
    SetGain(gain: number): undefined
    GetGain(): number
  }
  const AudioGainEffect: {
    (gain?: number): AudioGainEffect
    (): AudioGainEffect
    /** @noSelf */
    'new'(gain?: number): AudioGainEffect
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
    SetType(type: BiquadType): undefined
    GetType(): BiquadType
    SetFrequency(frequency: number): undefined
    GetFrequency(): number
    SetQ(q: number): undefined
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
    SetThreshold(threshold: number): undefined
    GetThreshold(): number
  }
  const AudioSoftClipEffect: {
    (threshold?: number): AudioSoftClipEffect
    (): AudioSoftClipEffect
    /** @noSelf */
    'new'(threshold?: number): AudioSoftClipEffect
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
  const AudioReverbEffect: {
    (): AudioReverbEffect
    /** @noSelf */
    'new'(): AudioReverbEffect
  }
}
