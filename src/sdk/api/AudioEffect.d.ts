/** @noSelf */
declare module 'maker/internal' {
  interface AudioEffect extends Omit<
    RefCounted,
    'enabled' | 'attached' | 'SetEnabled' | 'IsEnabled' | 'IsAttached'
  > {
    /** Whether the effect processes its bus. */
    enabled: boolean
    /** Whether the effect is on a bus. */
    attached: boolean
    /**
     * Set whether the effect processes its bus. A disabled effect passes the signal through unchanged; enabling it
     * again starts from a cleared state.
     */
    SetEnabled(enable: boolean): LuaMultiReturn<[undefined]>
    /** Return whether the effect processes its bus. */
    IsEnabled(): boolean
    /** Return whether the effect is on a bus. */
    IsAttached(): boolean
  }
  const AudioEffect: {}
  interface AudioGainEffect extends Omit<AudioEffect, 'gain' | 'SetGain' | 'GetGain'> {
    /** Gain, 0 or more. */
    gain: number
    /** Set the gain (0 or more; other values are ignored). */
    SetGain(gain: number): LuaMultiReturn<[undefined]>
    /** Return the gain. */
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
    /** Response: BIQUAD_LOWPASS, BIQUAD_HIGHPASS or BIQUAD_BANDPASS. */
    type: BiquadType
    /** Cutoff or centre frequency in Hz. */
    frequency: number
    /** Linear q. */
    q: number
    /** Set the response. */
    SetType(type: BiquadType): LuaMultiReturn<[undefined]>
    /** Return the response. */
    GetType(): BiquadType
    /** Set the cutoff or centre frequency in Hz (above 0; other values are ignored). */
    SetFrequency(frequency: number): LuaMultiReturn<[undefined]>
    /** Return the cutoff or centre frequency in Hz. */
    GetFrequency(): number
    /** Set the linear q (above 0; other values are ignored). For WebAudio's lowpass or highpass Q in dB, pass 10^(Q / 20). */
    SetQ(q: number): LuaMultiReturn<[undefined]>
    /** Return the linear q. */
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
    /** Threshold in dB, -100 to 0. */
    threshold: number
    /** Knee width in dB, 0 to 40. */
    knee: number
    /** Ratio, 1 to 20. */
    ratio: number
    /** Attack time in seconds, 0 to 1. */
    attack: number
    /** Release time in seconds, 0 to 1. */
    release: number
    /** Set the threshold in dB, -100 to 0. */
    SetThreshold(db: number): LuaMultiReturn<[undefined]>
    /** Return the threshold in dB. */
    GetThreshold(): number
    /** Set the knee width in dB, 0 to 40. */
    SetKnee(db: number): LuaMultiReturn<[undefined]>
    /** Return the knee width in dB. */
    GetKnee(): number
    /** Set the ratio, 1 to 20. */
    SetRatio(ratio: number): LuaMultiReturn<[undefined]>
    /** Return the ratio. */
    GetRatio(): number
    /** Set the attack time in seconds, 0 to 1. */
    SetAttack(seconds: number): LuaMultiReturn<[undefined]>
    /** Return the attack time in seconds. */
    GetAttack(): number
    /** Set the release time in seconds, 0 to 1. */
    SetRelease(seconds: number): LuaMultiReturn<[undefined]>
    /** Return the release time in seconds. */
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
    /** Threshold in [0, 1). */
    threshold: number
    /** Set the threshold in [0, 1) (other values are ignored). */
    SetThreshold(threshold: number): LuaMultiReturn<[undefined]>
    /** Return the threshold. */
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
    /** Delay before the late reverb in seconds. */
    preDelay: number
    /** Decay time (T60) in seconds. */
    decayTime: number
    /** High-frequency damping, 0 to 0.95. */
    damping: number
    /** Room size, 0.1 to 3. */
    roomSize: number
    /** Stereo width, 0 to 1. */
    width: number
    /** Gain of the late reverb. */
    lateGain: number
    /** Set the delay before the late reverb, 0 to 0.5 seconds. */
    SetPreDelay(seconds: number): LuaMultiReturn<[undefined]>
    /** Return the pre-delay in seconds. */
    GetPreDelay(): number
    /** Set the decay time (T60, the time to fall by 60 dB) of low frequencies, 0.1 to 30 seconds. */
    SetDecayTime(seconds: number): LuaMultiReturn<[undefined]>
    /** Return the decay time in seconds. */
    GetDecayTime(): number
    /** Set how much faster high frequencies decay, 0 to 0.95: their decay time is decayTime * (1 - damping). */
    SetDamping(damping: number): LuaMultiReturn<[undefined]>
    /** Return the damping. */
    GetDamping(): number
    /** Set the room size, 0.1 to 3: scales the delays (larger rooms have sparser, slower echoes); the decay time stays. */
    SetRoomSize(size: number): LuaMultiReturn<[undefined]>
    /** Return the room size. */
    GetRoomSize(): number
    /** Set the stereo width of the reverb, 0 (mono) to 1. */
    SetWidth(width: number): LuaMultiReturn<[undefined]>
    /** Return the width. */
    GetWidth(): number
    /** Set the gain of the late reverb (0 or more); the early reflections have their own gains. */
    SetLateGain(gain: number): LuaMultiReturn<[undefined]>
    /** Return the gain of the late reverb. */
    GetLateGain(): number
    /**
     * Replace the early reflections with a list of { time (s, 0 to 1), gain, pan (-1 left to 1 right) }, at most 32.
     * Each is a copy of the input after its time, panned with equal power. An empty list removes them.
     */
    SetReflections(reflections: ReadonlyArray<ReadonlyArray<number>>): LuaMultiReturn<[undefined]>
    /** Return the early reflections as { time, gain, pan } lists. */
    GetReflections(): ReadonlyArray<ReadonlyArray<number>>
    /** Remove the early reflections. */
    ClearReflections(): LuaMultiReturn<[undefined]>
  }
  const AudioReverbEffect: {
    (): AudioReverbEffect
    /** @noSelf */
    'new'(): AudioReverbEffect
  }
}
