/** @noSelf */
declare module 'maker/internal' {
  /** BiquadType enum values */
  type BiquadType = number
  const BIQUAD_LOWPASS: BiquadType
  const BIQUAD_HIGHPASS: BiquadType
  const BIQUAD_BANDPASS: BiquadType
  /** OscillatorWave enum values */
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
    /** Sample rate in Hz. */
    sampleRate: number
    /** Number of frames (0 after Release()). */
    frames: number
    /** Duration in seconds. */
    duration: number
    /** Whether Release() freed the samples. */
    released: boolean
    /** Return one channel (0 left, 1 right) of an uncompressed Sound (8 or 16 bits) as a new buffer. */
    FromSound(sound: Sound, channel?: number): AudioBuffer
    /** Return the sample rate in Hz. */
    GetSampleRate(): number
    /** Return the number of frames (0 after Release()). */
    GetFrames(): number
    /** Return the duration in seconds. */
    GetDuration(): number
    /** Return whether Release() freed the samples. */
    IsReleased(): boolean
    /** Return the largest absolute sample. */
    GetPeak(): number
    /** Return a deep copy. */
    Clone(): AudioBuffer
    /** Change the number of frames (at least 1, at most 120 seconds); new frames are silent. */
    Resize(frames: number): AudioBuffer
    /** Return the sample at a frame index (0 to frames - 1). */
    GetSample(frame: number): number
    /** Set the sample at a frame index (0 to frames - 1). */
    SetSample(frame: number, value: number): LuaMultiReturn<[undefined]>
    /** Free the samples now instead of waiting for the garbage collector; other operations raise errors afterwards. */
    Release(): LuaMultiReturn<[undefined]>
    /** Set every sample to a value. */
    Fill(value: number): AudioBuffer
    /** Set every sample to its time in seconds. */
    Time(): AudioBuffer
    /** Set every sample to its position in the buffer, frame / frames (0 to just below 1). */
    Position(): AudioBuffer
    /** Add a constant or a buffer. */
    Add(value: number | AudioBuffer): AudioBuffer
    /** Multiply by a constant or a buffer. */
    Multiply(value: number | AudioBuffer): AudioBuffer
    /**
     * Add source * gain starting at atSeconds; samples beyond the end are dropped, or with wrap continue from the
     * beginning (for loops). The source needs the same sample rate and may have any length.
     */
    Mix(source: AudioBuffer, atSeconds?: number, gain?: number, wrap?: boolean): AudioBuffer
    /** Replace every sample by its sine. */
    Sin(): AudioBuffer
    /** Replace every sample by its exponential. */
    Exp(): AudioBuffer
    /** Raise every sample to a power. */
    Pow(exponent: number): AudioBuffer
    /** Replace every sample by its absolute value. */
    Abs(): AudioBuffer
    /** Replace every sample by its hyperbolic tangent. */
    Tanh(): AudioBuffer
    /** Replace every sample by its fractional part, x - floor(x): wraps phases and times into periods. */
    Fract(): AudioBuffer
    /** Clamp every sample to [min, max]. */
    Clamp(min: number, max: number): AudioBuffer
    /**
     * Add gain * sin(multiplier * phase + offset), with the phase read per sample from a buffer: harmonics of one
     * phase without temporary buffers.
     */
    AddSin(
      phase: AudioBuffer,
      multiplier?: number,
      offset?: number,
      gain?: number | AudioBuffer,
    ): AudioBuffer
    /** Add white noise in [-gain, gain). */
    AddNoise(random: RandomGenerator, gain?: number | AudioBuffer): AudioBuffer
    /**
     * Add random steps: a value drawn from [min, max) at the first frame and every interval seconds, held until the
     * next step.
     */
    AddSteps(random: RandomGenerator, interval: number, min: number, max: number): AudioBuffer
    /**
     * Add an oscillator (WAVE_SINE, WAVE_SAW, WAVE_SQUARE or WAVE_TRIANGLE, not band-limited). The phase is in
     * cycles and advances by frequency / sampleRate before each sample.
     */
    AddOscillator(
      wave: OscillatorWave,
      frequency: number | AudioBuffer,
      phase?: number,
      gain?: number | AudioBuffer,
    ): AudioBuffer
    /**
     * Add decaying sines, one per mode { frequency (Hz), decay (time constant in seconds), amplitude }, each with a
     * random phase (zero without a generator); modes above 0.46 times the sample rate are skipped. The sum fades in
     * over attack seconds. For struck metal, glass and bells.
     */
    AddModes(
      modes: ReadonlyArray<ReadonlyArray<number>>,
      random?: RandomGenerator,
      attack?: number,
    ): AudioBuffer
    /**
     * Add count grains of noise, each decaying as e^(-decay t / length). Options (default): from (0) and to (the
     * buffer's duration) bound the start times; fall (1) is the exponent of the start distribution, above 1 crowding
     * grains towards from; minLength (0.001) and maxLength (0.004, at most 120) in seconds; minGain (0.2) and maxGain
     * (1) with gainCurve (1) as the exponent of the amplitude distribution, above 1 making loud grains rarer;
     * gainDecay (0, off) is a time constant over which amplitudes fall with the start time; decay (4); wrap (false)
     * continues grains past the end from the beginning, for loops. For debris, sparks, droplets and rain.
     */
    AddGrains(
      random: RandomGenerator,
      count: number,
      options?: {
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
      },
    ): AudioBuffer
    /**
     * Filter with a biquad: BIQUAD_LOWPASS, BIQUAD_HIGHPASS or BIQUAD_BANDPASS (0 dB peak). The frequency is clamped
     * to [10, 0.47 * sampleRate]; q defaults to 0.7071. With a per-sample frequency or q, the coefficients are
     * recomputed every options.interval frames (default 32). With options.passes above 1 (default 1), the earlier
     * passes only warm the filter state up, so a looping buffer starts with the state its end leaves.
     */
    Biquad(
      type: BiquadType,
      frequency: number | AudioBuffer,
      q?: number | AudioBuffer,
      options?: { interval?: number; passes?: number },
    ): AudioBuffer
    /**
     * Filter with a one-pole lowpass, y += (x - y) * (1 - e^(-2 pi frequency / sampleRate)), starting from
     * options.initial (default 0). With a per-sample frequency the coefficient is recomputed every options.interval
     * frames (default 32).
     */
    OnePole(
      frequency: number | AudioBuffer,
      options?: { interval?: number; initial?: number },
    ): AudioBuffer
    /** Multiply by e^(-t / tau), and by 1 - e^(-t / attack) when attack is above 0. */
    Decay(tau: number, attack?: number): AudioBuffer
    /** Fade in linearly over inSeconds and out quadratically over outSeconds, each limited to half the buffer. */
    Fade(inSeconds: number, outSeconds: number): AudioBuffer
    /** Replace x by tanh(x * drive) / tanh(drive). */
    SoftClip(drive: number): AudioBuffer
    /** Scale so the largest absolute sample becomes peak; a silent buffer stays silent. */
    Normalize(peak?: number): AudioBuffer
    /**
     * Make a seamless loop seconds long: the samples beyond it are crossfaded into the beginning (equal power, or
     * linear when equalPower is false) and the buffer is cut to that length.
     */
    LoopCrossfade(seconds: number, equalPower?: boolean): AudioBuffer
    /**
     * Create a 16-bit Sound, stereo with right (same frames and sample rate); samples beyond [-1, 1] are clamped and
     * non-finite samples raise an error.
     */
    ToSound(right?: AudioBuffer, looped?: boolean): Sound
  }
  const AudioBuffer: {
    /** @luaParameterTypes integer,number */
    (sampleRate: number, seconds: number): AudioBuffer
    (): AudioBuffer
    /**
     * @luaParameterTypes integer,number
     * @noSelf
     */
    'new'(sampleRate: number, seconds: number): AudioBuffer
    /** @noSelf */
    'new'(): AudioBuffer
  }
}
