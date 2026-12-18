import type { MakerApiEntry } from '../MakerApiFacts.ts'
// ---@meta
// --- Auto-generated from Audio/AudioBuffer
// --- BiquadType enum values
// ---@alias BiquadType integer
// ---@type BiquadType
// ---@type BiquadType
// ---@type BiquadType
// --- OscillatorWave enum values
// ---@alias OscillatorWave integer
// ---@type OscillatorWave
// ---@type OscillatorWave
// ---@type OscillatorWave
// ---@type OscillatorWave
// ---@class AudioBuffer : RefCounted
// ---@overload fun(sampleRate: integer, seconds: number): AudioBuffer
// ---@overload fun(): AudioBuffer
// ---@field sampleRate integer Sample rate in Hz.
// ---@field frames integer Number of frames (0 after Release()).
// ---@field duration number Duration in seconds.
// ---@field released boolean Whether Release() freed the samples.
// ---@overload fun(self: AudioBuffer, sampleRate: integer, seconds: number): AudioBuffer
// ---@overload fun(sampleRate: integer, seconds: number): AudioBuffer
// ---@return AudioBuffer
// --- Return one channel (0 left, 1 right) of an uncompressed Sound (8 or 16 bits) as a new buffer.
// ---@param sound Sound
// ---@param channel? integer
// ---@return AudioBuffer
// --- Return the sample rate in Hz.
// ---@return integer
// --- Return the number of frames (0 after Release()).
// ---@return integer
// --- Return the duration in seconds.
// ---@return number
// --- Return whether Release() freed the samples.
// ---@return boolean
// --- Return the largest absolute sample.
// ---@return number
// --- Return a deep copy.
// ---@return AudioBuffer
// --- Change the number of frames (at least 1, at most 120 seconds); new frames are silent.
// ---@param frames integer
// ---@return AudioBuffer
// --- Return the sample at a frame index (0 to frames - 1).
// ---@param frame integer
// ---@return number
// --- Set the sample at a frame index (0 to frames - 1).
// ---@param frame integer
// ---@param value number
// ---@return nil
// --- Free the samples now instead of waiting for the garbage collector; other operations raise errors afterwards.
// ---@return nil
// --- Set every sample to a value.
// ---@param value number
// ---@return AudioBuffer
// --- Set every sample to its time in seconds.
// ---@return AudioBuffer
// --- Set every sample to its position in the buffer, frame / frames (0 to just below 1).
// ---@return AudioBuffer
// --- Add a constant or a buffer.
// ---@param value number|AudioBuffer
// ---@return AudioBuffer
// --- Multiply by a constant or a buffer.
// ---@param value number|AudioBuffer
// ---@return AudioBuffer
// --- Add source * gain starting at atSeconds; samples beyond the end are dropped, or with wrap continue from the
// --- beginning (for loops). The source needs the same sample rate and may have any length.
// ---@param source AudioBuffer
// ---@param atSeconds? number
// ---@param gain? number
// ---@param wrap? boolean
// ---@return AudioBuffer
// --- Replace every sample by its sine.
// ---@return AudioBuffer
// --- Replace every sample by its exponential.
// ---@return AudioBuffer
// --- Raise every sample to a power.
// ---@param exponent number
// ---@return AudioBuffer
// --- Replace every sample by its absolute value.
// ---@return AudioBuffer
// --- Replace every sample by its hyperbolic tangent.
// ---@return AudioBuffer
// --- Replace every sample by its fractional part, x - floor(x): wraps phases and times into periods.
// ---@return AudioBuffer
// --- Clamp every sample to [min, max].
// ---@param min number
// ---@param max number
// ---@return AudioBuffer
// --- Add gain * sin(multiplier * phase + offset), with the phase read per sample from a buffer: harmonics of one
// --- phase without temporary buffers.
// ---@param gain? number|AudioBuffer
// ---@param phase AudioBuffer
// ---@param multiplier? number
// ---@param offset? number
// ---@return AudioBuffer
// --- Add white noise in [-gain, gain).
// ---@param gain? number|AudioBuffer
// ---@param random RandomGenerator
// ---@return AudioBuffer
// --- Add random steps: a value drawn from [min, max) at the first frame and every interval seconds, held until the
// --- next step.
// ---@param random RandomGenerator
// ---@param interval number
// ---@param min number
// ---@param max number
// ---@return AudioBuffer
// --- Add an oscillator (WAVE_SINE, WAVE_SAW, WAVE_SQUARE or WAVE_TRIANGLE, not band-limited). The phase is in
// --- cycles and advances by frequency / sampleRate before each sample.
// ---@param frequency number|AudioBuffer
// ---@param gain? number|AudioBuffer
// ---@param wave OscillatorWave
// ---@param phase? number
// ---@return AudioBuffer
// --- Add decaying sines, one per mode { frequency (Hz), decay (time constant in seconds), amplitude }, each with a
// --- random phase (zero without a generator); modes above 0.46 times the sample rate are skipped. The sum fades in
// --- over attack seconds. For struck metal, glass and bells.
// ---@param modes number[][]
// ---@param random? RandomGenerator
// ---@param attack? number
// ---@return AudioBuffer
// --- Add count grains of noise, each decaying as e^(-decay t / length). Options (default): from (0) and to (the
// --- buffer's duration) bound the start times; fall (1) is the exponent of the start distribution, above 1 crowding
// --- grains towards from; minLength (0.001) and maxLength (0.004, at most 120) in seconds; minGain (0.2) and maxGain
// --- (1) with gainCurve (1) as the exponent of the amplitude distribution, above 1 making loud grains rarer;
// --- gainDecay (0, off) is a time constant over which amplitudes fall with the start time; decay (4); wrap (false)
// --- continues grains past the end from the beginning, for loops. For debris, sparks, droplets and rain.
// ---@param options? { from?: number, to?: number, fall?: number, minLength?: number, maxLength?: number, minGain?: number, maxGain?: number, gainCurve?: number, gainDecay?: number, decay?: number, wrap?: boolean }
// ---@param random RandomGenerator
// ---@param count integer
// ---@return AudioBuffer
// --- Filter with a biquad: BIQUAD_LOWPASS, BIQUAD_HIGHPASS or BIQUAD_BANDPASS (0 dB peak). The frequency is clamped
// --- to [10, 0.47 * sampleRate]; q defaults to 0.7071. With a per-sample frequency or q, the coefficients are
// --- recomputed every options.interval frames (default 32). With options.passes above 1 (default 1), the earlier
// --- passes only warm the filter state up, so a looping buffer starts with the state its end leaves.
// ---@param frequency number|AudioBuffer
// ---@param q? number|AudioBuffer
// ---@param options? { interval?: integer, passes?: integer }
// ---@param type BiquadType
// ---@return AudioBuffer
// --- Filter with a one-pole lowpass, y += (x - y) * (1 - e^(-2 pi frequency / sampleRate)), starting from
// --- options.initial (default 0). With a per-sample frequency the coefficient is recomputed every options.interval
// --- frames (default 32).
// ---@param frequency number|AudioBuffer
// ---@param options? { interval?: integer, initial?: number }
// ---@return AudioBuffer
// --- Multiply by e^(-t / tau), and by 1 - e^(-t / attack) when attack is above 0.
// ---@param tau number
// ---@param attack? number
// ---@return AudioBuffer
// --- Fade in linearly over inSeconds and out quadratically over outSeconds, each limited to half the buffer.
// ---@param inSeconds number
// ---@param outSeconds number
// ---@return AudioBuffer
// --- Replace x by tanh(x * drive) / tanh(drive).
// ---@param drive number
// ---@return AudioBuffer
// --- Scale so the largest absolute sample becomes peak; a silent buffer stays silent.
// ---@param peak? number
// ---@return AudioBuffer
// --- Make a seamless loop seconds long: the samples beyond it are crossfaded into the beginning (equal power, or
// --- linear when equalPower is false) and the buffer is cut to that length.
// ---@param seconds number
// ---@param equalPower? boolean
// ---@return AudioBuffer
// --- Create a 16-bit Sound, stereo with right (same frames and sample rate); samples beyond [-1, 1] are clamped and
// --- non-finite samples raise an error.
// ---@param right? AudioBuffer
// ---@param looped? boolean
// ---@return Sound
export class SourceFacts {
  private constructor() {}
  public static readonly entries: readonly MakerApiEntry[] = [
    {
      source: '.emmylua/AudioBuffer.d.lua',
      line: 6,
      kind: 'alias',
      owner: '',
      name: 'BiquadType',
      documentation: 'BiquadType enum values',
      invocation: 'global',
      declaration: 'BiquadType integer',
      annotations: [],
    },
    {
      source: '.emmylua/AudioBuffer.d.lua',
      line: 9,
      kind: 'value',
      owner: '',
      name: 'BIQUAD_LOWPASS',
      documentation: '',
      invocation: 'global',
      declaration: 'BIQUAD_LOWPASS = BIQUAD_LOWPASS',
      annotations: ['@type BiquadType'],
    },
    {
      source: '.emmylua/AudioBuffer.d.lua',
      line: 11,
      kind: 'value',
      owner: '',
      name: 'BIQUAD_HIGHPASS',
      documentation: '',
      invocation: 'global',
      declaration: 'BIQUAD_HIGHPASS = BIQUAD_HIGHPASS',
      annotations: ['@type BiquadType'],
    },
    {
      source: '.emmylua/AudioBuffer.d.lua',
      line: 13,
      kind: 'value',
      owner: '',
      name: 'BIQUAD_BANDPASS',
      documentation: '',
      invocation: 'global',
      declaration: 'BIQUAD_BANDPASS = BIQUAD_BANDPASS',
      annotations: ['@type BiquadType'],
    },
    {
      source: '.emmylua/AudioBuffer.d.lua',
      line: 16,
      kind: 'alias',
      owner: '',
      name: 'OscillatorWave',
      documentation: 'OscillatorWave enum values',
      invocation: 'global',
      declaration: 'OscillatorWave integer',
      annotations: [],
    },
    {
      source: '.emmylua/AudioBuffer.d.lua',
      line: 19,
      kind: 'value',
      owner: '',
      name: 'WAVE_SINE',
      documentation: '',
      invocation: 'global',
      declaration: 'WAVE_SINE = WAVE_SINE',
      annotations: ['@type OscillatorWave'],
    },
    {
      source: '.emmylua/AudioBuffer.d.lua',
      line: 21,
      kind: 'value',
      owner: '',
      name: 'WAVE_SAW',
      documentation: '',
      invocation: 'global',
      declaration: 'WAVE_SAW = WAVE_SAW',
      annotations: ['@type OscillatorWave'],
    },
    {
      source: '.emmylua/AudioBuffer.d.lua',
      line: 23,
      kind: 'value',
      owner: '',
      name: 'WAVE_SQUARE',
      documentation: '',
      invocation: 'global',
      declaration: 'WAVE_SQUARE = WAVE_SQUARE',
      annotations: ['@type OscillatorWave'],
    },
    {
      source: '.emmylua/AudioBuffer.d.lua',
      line: 25,
      kind: 'value',
      owner: '',
      name: 'WAVE_TRIANGLE',
      documentation: '',
      invocation: 'global',
      declaration: 'WAVE_TRIANGLE = WAVE_TRIANGLE',
      annotations: ['@type OscillatorWave'],
    },
    {
      source: '.emmylua/AudioBuffer.d.lua',
      line: 27,
      kind: 'class',
      owner: '',
      name: 'AudioBuffer',
      documentation: '',
      invocation: 'global',
      declaration: 'AudioBuffer : RefCounted',
      annotations: [],
    },
    {
      source: '.emmylua/AudioBuffer.d.lua',
      line: 30,
      kind: 'field',
      owner: 'AudioBuffer',
      name: 'sampleRate',
      documentation: '',
      invocation: 'instance',
      declaration: 'sampleRate integer Sample rate in Hz.',
      annotations: [],
    },
    {
      source: '.emmylua/AudioBuffer.d.lua',
      line: 31,
      kind: 'field',
      owner: 'AudioBuffer',
      name: 'frames',
      documentation: '',
      invocation: 'instance',
      declaration: 'frames integer Number of frames (0 after Release()).',
      annotations: [],
    },
    {
      source: '.emmylua/AudioBuffer.d.lua',
      line: 32,
      kind: 'field',
      owner: 'AudioBuffer',
      name: 'duration',
      documentation: '',
      invocation: 'instance',
      declaration: 'duration number Duration in seconds.',
      annotations: [],
    },
    {
      source: '.emmylua/AudioBuffer.d.lua',
      line: 33,
      kind: 'field',
      owner: 'AudioBuffer',
      name: 'released',
      documentation: '',
      invocation: 'instance',
      declaration: 'released boolean Whether Release() freed the samples.',
      annotations: [],
    },
    {
      source: '.emmylua/AudioBuffer.d.lua',
      line: 34,
      kind: 'value',
      owner: '',
      name: 'AudioBuffer',
      documentation: '',
      invocation: 'global',
      declaration: 'AudioBuffer = {}',
      annotations: [
        '@overload fun(sampleRate: integer, seconds: number): AudioBuffer',
        '@overload fun(): AudioBuffer',
      ],
    },
    {
      source: '.emmylua/AudioBuffer.d.lua',
      line: 39,
      kind: 'function',
      owner: 'AudioBuffer',
      name: 'new',
      documentation: '',
      invocation: 'static',
      declaration: 'AudioBuffer.new() end',
      annotations: [
        '@overload fun(self: AudioBuffer, sampleRate: integer, seconds: number): AudioBuffer',
        '@overload fun(sampleRate: integer, seconds: number): AudioBuffer',
        '@return AudioBuffer',
      ],
    },
    {
      source: '.emmylua/AudioBuffer.d.lua',
      line: 45,
      kind: 'function',
      owner: 'AudioBuffer',
      name: 'FromSound',
      documentation:
        'Return one channel (0 left, 1 right) of an uncompressed Sound (8 or 16 bits) as a new buffer.',
      invocation: 'instance',
      declaration: 'AudioBuffer:FromSound(sound, channel) end',
      annotations: ['@param sound Sound', '@param channel? integer', '@return AudioBuffer'],
    },
    {
      source: '.emmylua/AudioBuffer.d.lua',
      line: 49,
      kind: 'function',
      owner: 'AudioBuffer',
      name: 'GetSampleRate',
      documentation: 'Return the sample rate in Hz.',
      invocation: 'instance',
      declaration: 'AudioBuffer:GetSampleRate() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/AudioBuffer.d.lua',
      line: 53,
      kind: 'function',
      owner: 'AudioBuffer',
      name: 'GetFrames',
      documentation: 'Return the number of frames (0 after Release()).',
      invocation: 'instance',
      declaration: 'AudioBuffer:GetFrames() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/AudioBuffer.d.lua',
      line: 57,
      kind: 'function',
      owner: 'AudioBuffer',
      name: 'GetDuration',
      documentation: 'Return the duration in seconds.',
      invocation: 'instance',
      declaration: 'AudioBuffer:GetDuration() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/AudioBuffer.d.lua',
      line: 61,
      kind: 'function',
      owner: 'AudioBuffer',
      name: 'IsReleased',
      documentation: 'Return whether Release() freed the samples.',
      invocation: 'instance',
      declaration: 'AudioBuffer:IsReleased() end',
      annotations: ['@return boolean'],
    },
    {
      source: '.emmylua/AudioBuffer.d.lua',
      line: 65,
      kind: 'function',
      owner: 'AudioBuffer',
      name: 'GetPeak',
      documentation: 'Return the largest absolute sample.',
      invocation: 'instance',
      declaration: 'AudioBuffer:GetPeak() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/AudioBuffer.d.lua',
      line: 69,
      kind: 'function',
      owner: 'AudioBuffer',
      name: 'Clone',
      documentation: 'Return a deep copy.',
      invocation: 'instance',
      declaration: 'AudioBuffer:Clone() end',
      annotations: ['@return AudioBuffer'],
    },
    {
      source: '.emmylua/AudioBuffer.d.lua',
      line: 74,
      kind: 'function',
      owner: 'AudioBuffer',
      name: 'Resize',
      documentation:
        'Change the number of frames (at least 1, at most 120 seconds); new frames are silent.',
      invocation: 'instance',
      declaration: 'AudioBuffer:Resize(frames) end',
      annotations: ['@param frames integer', '@return AudioBuffer'],
    },
    {
      source: '.emmylua/AudioBuffer.d.lua',
      line: 79,
      kind: 'function',
      owner: 'AudioBuffer',
      name: 'GetSample',
      documentation: 'Return the sample at a frame index (0 to frames - 1).',
      invocation: 'instance',
      declaration: 'AudioBuffer:GetSample(frame) end',
      annotations: ['@param frame integer', '@return number'],
    },
    {
      source: '.emmylua/AudioBuffer.d.lua',
      line: 85,
      kind: 'function',
      owner: 'AudioBuffer',
      name: 'SetSample',
      documentation: 'Set the sample at a frame index (0 to frames - 1).',
      invocation: 'instance',
      declaration: 'AudioBuffer:SetSample(frame, value) end',
      annotations: ['@param frame integer', '@param value number', '@return nil'],
    },
    {
      source: '.emmylua/AudioBuffer.d.lua',
      line: 89,
      kind: 'function',
      owner: 'AudioBuffer',
      name: 'Release',
      documentation:
        'Free the samples now instead of waiting for the garbage collector; other operations raise errors afterwards.',
      invocation: 'instance',
      declaration: 'AudioBuffer:Release() end',
      annotations: ['@return nil'],
    },
    {
      source: '.emmylua/AudioBuffer.d.lua',
      line: 94,
      kind: 'function',
      owner: 'AudioBuffer',
      name: 'Fill',
      documentation: 'Set every sample to a value.',
      invocation: 'instance',
      declaration: 'AudioBuffer:Fill(value) end',
      annotations: ['@param value number', '@return AudioBuffer'],
    },
    {
      source: '.emmylua/AudioBuffer.d.lua',
      line: 98,
      kind: 'function',
      owner: 'AudioBuffer',
      name: 'Time',
      documentation: 'Set every sample to its time in seconds.',
      invocation: 'instance',
      declaration: 'AudioBuffer:Time() end',
      annotations: ['@return AudioBuffer'],
    },
    {
      source: '.emmylua/AudioBuffer.d.lua',
      line: 102,
      kind: 'function',
      owner: 'AudioBuffer',
      name: 'Position',
      documentation:
        'Set every sample to its position in the buffer, frame / frames (0 to just below 1).',
      invocation: 'instance',
      declaration: 'AudioBuffer:Position() end',
      annotations: ['@return AudioBuffer'],
    },
    {
      source: '.emmylua/AudioBuffer.d.lua',
      line: 107,
      kind: 'function',
      owner: 'AudioBuffer',
      name: 'Add',
      documentation: 'Add a constant or a buffer.',
      invocation: 'instance',
      declaration: 'AudioBuffer:Add(value) end',
      annotations: ['@param value number|AudioBuffer', '@return AudioBuffer'],
    },
    {
      source: '.emmylua/AudioBuffer.d.lua',
      line: 112,
      kind: 'function',
      owner: 'AudioBuffer',
      name: 'Multiply',
      documentation: 'Multiply by a constant or a buffer.',
      invocation: 'instance',
      declaration: 'AudioBuffer:Multiply(value) end',
      annotations: ['@param value number|AudioBuffer', '@return AudioBuffer'],
    },
    {
      source: '.emmylua/AudioBuffer.d.lua',
      line: 121,
      kind: 'function',
      owner: 'AudioBuffer',
      name: 'Mix',
      documentation:
        'Add source * gain starting at atSeconds; samples beyond the end are dropped, or with wrap continue from the\nbeginning (for loops). The source needs the same sample rate and may have any length.',
      invocation: 'instance',
      declaration: 'AudioBuffer:Mix(source, atSeconds, gain, wrap) end',
      annotations: [
        '@param source AudioBuffer',
        '@param atSeconds? number',
        '@param gain? number',
        '@param wrap? boolean',
        '@return AudioBuffer',
      ],
    },
    {
      source: '.emmylua/AudioBuffer.d.lua',
      line: 125,
      kind: 'function',
      owner: 'AudioBuffer',
      name: 'Sin',
      documentation: 'Replace every sample by its sine.',
      invocation: 'instance',
      declaration: 'AudioBuffer:Sin() end',
      annotations: ['@return AudioBuffer'],
    },
    {
      source: '.emmylua/AudioBuffer.d.lua',
      line: 129,
      kind: 'function',
      owner: 'AudioBuffer',
      name: 'Exp',
      documentation: 'Replace every sample by its exponential.',
      invocation: 'instance',
      declaration: 'AudioBuffer:Exp() end',
      annotations: ['@return AudioBuffer'],
    },
    {
      source: '.emmylua/AudioBuffer.d.lua',
      line: 134,
      kind: 'function',
      owner: 'AudioBuffer',
      name: 'Pow',
      documentation: 'Raise every sample to a power.',
      invocation: 'instance',
      declaration: 'AudioBuffer:Pow(exponent) end',
      annotations: ['@param exponent number', '@return AudioBuffer'],
    },
    {
      source: '.emmylua/AudioBuffer.d.lua',
      line: 138,
      kind: 'function',
      owner: 'AudioBuffer',
      name: 'Abs',
      documentation: 'Replace every sample by its absolute value.',
      invocation: 'instance',
      declaration: 'AudioBuffer:Abs() end',
      annotations: ['@return AudioBuffer'],
    },
    {
      source: '.emmylua/AudioBuffer.d.lua',
      line: 142,
      kind: 'function',
      owner: 'AudioBuffer',
      name: 'Tanh',
      documentation: 'Replace every sample by its hyperbolic tangent.',
      invocation: 'instance',
      declaration: 'AudioBuffer:Tanh() end',
      annotations: ['@return AudioBuffer'],
    },
    {
      source: '.emmylua/AudioBuffer.d.lua',
      line: 146,
      kind: 'function',
      owner: 'AudioBuffer',
      name: 'Fract',
      documentation:
        'Replace every sample by its fractional part, x - floor(x): wraps phases and times into periods.',
      invocation: 'instance',
      declaration: 'AudioBuffer:Fract() end',
      annotations: ['@return AudioBuffer'],
    },
    {
      source: '.emmylua/AudioBuffer.d.lua',
      line: 152,
      kind: 'function',
      owner: 'AudioBuffer',
      name: 'Clamp',
      documentation: 'Clamp every sample to [min, max].',
      invocation: 'instance',
      declaration: 'AudioBuffer:Clamp(min, max) end',
      annotations: ['@param min number', '@param max number', '@return AudioBuffer'],
    },
    {
      source: '.emmylua/AudioBuffer.d.lua',
      line: 161,
      kind: 'function',
      owner: 'AudioBuffer',
      name: 'AddSin',
      documentation:
        'Add gain * sin(multiplier * phase + offset), with the phase read per sample from a buffer: harmonics of one\nphase without temporary buffers.',
      invocation: 'instance',
      declaration: 'AudioBuffer:AddSin(phase, multiplier, offset, gain) end',
      annotations: [
        '@param gain? number|AudioBuffer',
        '@param phase AudioBuffer',
        '@param multiplier? number',
        '@param offset? number',
        '@return AudioBuffer',
      ],
    },
    {
      source: '.emmylua/AudioBuffer.d.lua',
      line: 167,
      kind: 'function',
      owner: 'AudioBuffer',
      name: 'AddNoise',
      documentation: 'Add white noise in [-gain, gain).',
      invocation: 'instance',
      declaration: 'AudioBuffer:AddNoise(random, gain) end',
      annotations: [
        '@param gain? number|AudioBuffer',
        '@param random RandomGenerator',
        '@return AudioBuffer',
      ],
    },
    {
      source: '.emmylua/AudioBuffer.d.lua',
      line: 176,
      kind: 'function',
      owner: 'AudioBuffer',
      name: 'AddSteps',
      documentation:
        'Add random steps: a value drawn from [min, max) at the first frame and every interval seconds, held until the\nnext step.',
      invocation: 'instance',
      declaration: 'AudioBuffer:AddSteps(random, interval, min, max) end',
      annotations: [
        '@param random RandomGenerator',
        '@param interval number',
        '@param min number',
        '@param max number',
        '@return AudioBuffer',
      ],
    },
    {
      source: '.emmylua/AudioBuffer.d.lua',
      line: 185,
      kind: 'function',
      owner: 'AudioBuffer',
      name: 'AddOscillator',
      documentation:
        'Add an oscillator (WAVE_SINE, WAVE_SAW, WAVE_SQUARE or WAVE_TRIANGLE, not band-limited). The phase is in\ncycles and advances by frequency / sampleRate before each sample.',
      invocation: 'instance',
      declaration: 'AudioBuffer:AddOscillator(wave, frequency, phase, gain) end',
      annotations: [
        '@param frequency number|AudioBuffer',
        '@param gain? number|AudioBuffer',
        '@param wave OscillatorWave',
        '@param phase? number',
        '@return AudioBuffer',
      ],
    },
    {
      source: '.emmylua/AudioBuffer.d.lua',
      line: 194,
      kind: 'function',
      owner: 'AudioBuffer',
      name: 'AddModes',
      documentation:
        'Add decaying sines, one per mode { frequency (Hz), decay (time constant in seconds), amplitude }, each with a\nrandom phase (zero without a generator); modes above 0.46 times the sample rate are skipped. The sum fades in\nover attack seconds. For struck metal, glass and bells.',
      invocation: 'instance',
      declaration: 'AudioBuffer:AddModes(modes, random, attack) end',
      annotations: [
        '@param modes number[][]',
        '@param random? RandomGenerator',
        '@param attack? number',
        '@return AudioBuffer',
      ],
    },
    {
      source: '.emmylua/AudioBuffer.d.lua',
      line: 206,
      kind: 'function',
      owner: 'AudioBuffer',
      name: 'AddGrains',
      documentation:
        "Add count grains of noise, each decaying as e^(-decay t / length). Options (default): from (0) and to (the\nbuffer's duration) bound the start times; fall (1) is the exponent of the start distribution, above 1 crowding\ngrains towards from; minLength (0.001) and maxLength (0.004, at most 120) in seconds; minGain (0.2) and maxGain\n(1) with gainCurve (1) as the exponent of the amplitude distribution, above 1 making loud grains rarer;\ngainDecay (0, off) is a time constant over which amplitudes fall with the start time; decay (4); wrap (false)\ncontinues grains past the end from the beginning, for loops. For debris, sparks, droplets and rain.",
      invocation: 'instance',
      declaration: 'AudioBuffer:AddGrains(random, count, options) end',
      annotations: [
        '@param options? { from?: number, to?: number, fall?: number, minLength?: number, maxLength?: number, minGain?: number, maxGain?: number, gainCurve?: number, gainDecay?: number, decay?: number, wrap?: boolean }',
        '@param random RandomGenerator',
        '@param count integer',
        '@return AudioBuffer',
      ],
    },
    {
      source: '.emmylua/AudioBuffer.d.lua',
      line: 217,
      kind: 'function',
      owner: 'AudioBuffer',
      name: 'Biquad',
      documentation:
        'Filter with a biquad: BIQUAD_LOWPASS, BIQUAD_HIGHPASS or BIQUAD_BANDPASS (0 dB peak). The frequency is clamped\nto [10, 0.47 * sampleRate]; q defaults to 0.7071. With a per-sample frequency or q, the coefficients are\nrecomputed every options.interval frames (default 32). With options.passes above 1 (default 1), the earlier\npasses only warm the filter state up, so a looping buffer starts with the state its end leaves.',
      invocation: 'instance',
      declaration: 'AudioBuffer:Biquad(type, frequency, q, options) end',
      annotations: [
        '@param frequency number|AudioBuffer',
        '@param q? number|AudioBuffer',
        '@param options? { interval?: integer, passes?: integer }',
        '@param type BiquadType',
        '@return AudioBuffer',
      ],
    },
    {
      source: '.emmylua/AudioBuffer.d.lua',
      line: 225,
      kind: 'function',
      owner: 'AudioBuffer',
      name: 'OnePole',
      documentation:
        'Filter with a one-pole lowpass, y += (x - y) * (1 - e^(-2 pi frequency / sampleRate)), starting from\noptions.initial (default 0). With a per-sample frequency the coefficient is recomputed every options.interval\nframes (default 32).',
      invocation: 'instance',
      declaration: 'AudioBuffer:OnePole(frequency, options) end',
      annotations: [
        '@param frequency number|AudioBuffer',
        '@param options? { interval?: integer, initial?: number }',
        '@return AudioBuffer',
      ],
    },
    {
      source: '.emmylua/AudioBuffer.d.lua',
      line: 231,
      kind: 'function',
      owner: 'AudioBuffer',
      name: 'Decay',
      documentation: 'Multiply by e^(-t / tau), and by 1 - e^(-t / attack) when attack is above 0.',
      invocation: 'instance',
      declaration: 'AudioBuffer:Decay(tau, attack) end',
      annotations: ['@param tau number', '@param attack? number', '@return AudioBuffer'],
    },
    {
      source: '.emmylua/AudioBuffer.d.lua',
      line: 237,
      kind: 'function',
      owner: 'AudioBuffer',
      name: 'Fade',
      documentation:
        'Fade in linearly over inSeconds and out quadratically over outSeconds, each limited to half the buffer.',
      invocation: 'instance',
      declaration: 'AudioBuffer:Fade(inSeconds, outSeconds) end',
      annotations: ['@param inSeconds number', '@param outSeconds number', '@return AudioBuffer'],
    },
    {
      source: '.emmylua/AudioBuffer.d.lua',
      line: 242,
      kind: 'function',
      owner: 'AudioBuffer',
      name: 'SoftClip',
      documentation: 'Replace x by tanh(x * drive) / tanh(drive).',
      invocation: 'instance',
      declaration: 'AudioBuffer:SoftClip(drive) end',
      annotations: ['@param drive number', '@return AudioBuffer'],
    },
    {
      source: '.emmylua/AudioBuffer.d.lua',
      line: 247,
      kind: 'function',
      owner: 'AudioBuffer',
      name: 'Normalize',
      documentation:
        'Scale so the largest absolute sample becomes peak; a silent buffer stays silent.',
      invocation: 'instance',
      declaration: 'AudioBuffer:Normalize(peak) end',
      annotations: ['@param peak? number', '@return AudioBuffer'],
    },
    {
      source: '.emmylua/AudioBuffer.d.lua',
      line: 254,
      kind: 'function',
      owner: 'AudioBuffer',
      name: 'LoopCrossfade',
      documentation:
        'Make a seamless loop seconds long: the samples beyond it are crossfaded into the beginning (equal power, or\nlinear when equalPower is false) and the buffer is cut to that length.',
      invocation: 'instance',
      declaration: 'AudioBuffer:LoopCrossfade(seconds, equalPower) end',
      annotations: ['@param seconds number', '@param equalPower? boolean', '@return AudioBuffer'],
    },
    {
      source: '.emmylua/AudioBuffer.d.lua',
      line: 261,
      kind: 'function',
      owner: 'AudioBuffer',
      name: 'ToSound',
      documentation:
        'Create a 16-bit Sound, stereo with right (same frames and sample rate); samples beyond [-1, 1] are clamped and\nnon-finite samples raise an error.',
      invocation: 'instance',
      declaration: 'AudioBuffer:ToSound(right, looped) end',
      annotations: ['@param right? AudioBuffer', '@param looped? boolean', '@return Sound'],
    },
  ]
}
