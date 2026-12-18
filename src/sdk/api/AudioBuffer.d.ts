/** @noSelf */
declare module 'maker' {
  type BiquadType = number
  const BIQUAD_LOWPASS: BiquadType
  const BIQUAD_HIGHPASS: BiquadType
  const BIQUAD_BANDPASS: BiquadType
  type OscillatorWave = number
  const WAVE_SINE: OscillatorWave
  const WAVE_SAW: OscillatorWave
  const WAVE_SQUARE: OscillatorWave
  const WAVE_TRIANGLE: OscillatorWave
  interface AudioBuffer extends Omit<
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
  const AudioBuffer: {
    (sampleRate: number, seconds: number): AudioBuffer
    (): AudioBuffer
    /** @noSelf */
    'new'(sampleRate: number, seconds: number): AudioBuffer
    /** @noSelf */
    'new'(sampleRate: number, seconds: number): AudioBuffer
    /** @noSelf */
    'new'(): AudioBuffer
  }
}
