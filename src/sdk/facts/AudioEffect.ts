import type { MakerApiEntry } from '../MakerApiFacts.ts'
// ---@meta
// --- Auto-generated from Audio/AudioEffect
// ---@class AudioEffect : RefCounted
// ---@field enabled boolean Whether the effect processes its bus.
// ---@field attached boolean Whether the effect is on a bus.
// --- Set whether the effect processes its bus. A disabled effect passes the signal through unchanged; enabling it
// --- again starts from a cleared state.
// ---@param enable boolean
// ---@return nil
// --- Return whether the effect processes its bus.
// ---@return boolean
// --- Return whether the effect is on a bus.
// ---@return boolean
// ---@class AudioGainEffect : AudioEffect
// ---@overload fun(gain?: number): AudioGainEffect
// ---@overload fun(): AudioGainEffect
// ---@field gain number Gain, 0 or more.
// ---@overload fun(self: AudioGainEffect, gain?: number): AudioGainEffect
// ---@overload fun(gain?: number): AudioGainEffect
// ---@return AudioGainEffect
// --- Set the gain (0 or more; other values are ignored).
// ---@param gain number
// ---@return nil
// --- Return the gain.
// ---@return number
// ---@class AudioBiquadEffect : AudioEffect
// ---@overload fun(): AudioBiquadEffect
// ---@field type BiquadType Response: BIQUAD_LOWPASS, BIQUAD_HIGHPASS or BIQUAD_BANDPASS.
// ---@field frequency number Cutoff or centre frequency in Hz.
// ---@field q number Linear q.
// ---@return AudioBiquadEffect
// --- Set the response.
// ---@param type BiquadType
// ---@return nil
// --- Return the response.
// ---@return BiquadType
// --- Set the cutoff or centre frequency in Hz (above 0; other values are ignored).
// ---@param frequency number
// ---@return nil
// --- Return the cutoff or centre frequency in Hz.
// ---@return number
// --- Set the linear q (above 0; other values are ignored). For WebAudio's lowpass or highpass Q in dB, pass 10^(Q / 20).
// ---@param q number
// ---@return nil
// --- Return the linear q.
// ---@return number
// ---@class AudioCompressorEffect : AudioEffect
// ---@overload fun(): AudioCompressorEffect
// ---@field threshold number Threshold in dB, -100 to 0.
// ---@field knee number Knee width in dB, 0 to 40.
// ---@field ratio number Ratio, 1 to 20.
// ---@field attack number Attack time in seconds, 0 to 1.
// ---@field release number Release time in seconds, 0 to 1.
// ---@return AudioCompressorEffect
// --- Set the threshold in dB, -100 to 0.
// ---@param db number
// ---@return nil
// --- Return the threshold in dB.
// ---@return number
// --- Set the knee width in dB, 0 to 40.
// ---@param db number
// ---@return nil
// --- Return the knee width in dB.
// ---@return number
// --- Set the ratio, 1 to 20.
// ---@param ratio number
// ---@return nil
// --- Return the ratio.
// ---@return number
// --- Set the attack time in seconds, 0 to 1.
// ---@param seconds number
// ---@return nil
// --- Return the attack time in seconds.
// ---@return number
// --- Set the release time in seconds, 0 to 1.
// ---@param seconds number
// ---@return nil
// --- Return the release time in seconds.
// ---@return number
// ---@class AudioSoftClipEffect : AudioEffect
// ---@overload fun(threshold?: number): AudioSoftClipEffect
// ---@overload fun(): AudioSoftClipEffect
// ---@field threshold number Threshold in [0, 1).
// ---@overload fun(self: AudioSoftClipEffect, threshold?: number): AudioSoftClipEffect
// ---@overload fun(threshold?: number): AudioSoftClipEffect
// ---@return AudioSoftClipEffect
// --- Set the threshold in [0, 1) (other values are ignored).
// ---@param threshold number
// ---@return nil
// --- Return the threshold.
// ---@return number
// ---@class AudioReverbEffect : AudioEffect
// ---@overload fun(): AudioReverbEffect
// ---@field preDelay number Delay before the late reverb in seconds.
// ---@field decayTime number Decay time (T60) in seconds.
// ---@field damping number High-frequency damping, 0 to 0.95.
// ---@field roomSize number Room size, 0.1 to 3.
// ---@field width number Stereo width, 0 to 1.
// ---@field lateGain number Gain of the late reverb.
// ---@return AudioReverbEffect
// --- Set the delay before the late reverb, 0 to 0.5 seconds.
// ---@param seconds number
// ---@return nil
// --- Return the pre-delay in seconds.
// ---@return number
// --- Set the decay time (T60, the time to fall by 60 dB) of low frequencies, 0.1 to 30 seconds.
// ---@param seconds number
// ---@return nil
// --- Return the decay time in seconds.
// ---@return number
// --- Set how much faster high frequencies decay, 0 to 0.95: their decay time is decayTime * (1 - damping).
// ---@param damping number
// ---@return nil
// --- Return the damping.
// ---@return number
// --- Set the room size, 0.1 to 3: scales the delays (larger rooms have sparser, slower echoes); the decay time stays.
// ---@param size number
// ---@return nil
// --- Return the room size.
// ---@return number
// --- Set the stereo width of the reverb, 0 (mono) to 1.
// ---@param width number
// ---@return nil
// --- Return the width.
// ---@return number
// --- Set the gain of the late reverb (0 or more); the early reflections have their own gains.
// ---@param gain number
// ---@return nil
// --- Return the gain of the late reverb.
// ---@return number
// --- Replace the early reflections with a list of { time (s, 0 to 1), gain, pan (-1 left to 1 right) }, at most 32.
// --- Each is a copy of the input after its time, panned with equal power. An empty list removes them.
// ---@param reflections number[][]
// ---@return nil
// --- Return the early reflections as { time, gain, pan } lists.
// ---@return number[][]
// --- Remove the early reflections.
// ---@return nil
export class SourceFacts {
  private constructor() {}
  public static readonly entries: readonly MakerApiEntry[] = [
    {
      source: '.emmylua/AudioEffect.d.lua',
      line: 5,
      kind: 'class',
      owner: '',
      name: 'AudioEffect',
      documentation: '',
      invocation: 'global',
      declaration: 'AudioEffect : RefCounted',
      annotations: [],
    },
    {
      source: '.emmylua/AudioEffect.d.lua',
      line: 6,
      kind: 'field',
      owner: 'AudioEffect',
      name: 'enabled',
      documentation: '',
      invocation: 'instance',
      declaration: 'enabled boolean Whether the effect processes its bus.',
      annotations: [],
    },
    {
      source: '.emmylua/AudioEffect.d.lua',
      line: 7,
      kind: 'field',
      owner: 'AudioEffect',
      name: 'attached',
      documentation: '',
      invocation: 'instance',
      declaration: 'attached boolean Whether the effect is on a bus.',
      annotations: [],
    },
    {
      source: '.emmylua/AudioEffect.d.lua',
      line: 8,
      kind: 'value',
      owner: '',
      name: 'AudioEffect',
      documentation: '',
      invocation: 'global',
      declaration: 'AudioEffect = {}',
      annotations: [],
    },
    {
      source: '.emmylua/AudioEffect.d.lua',
      line: 14,
      kind: 'function',
      owner: 'AudioEffect',
      name: 'SetEnabled',
      documentation:
        'Set whether the effect processes its bus. A disabled effect passes the signal through unchanged; enabling it\nagain starts from a cleared state.',
      invocation: 'instance',
      declaration: 'AudioEffect:SetEnabled(enable) end',
      annotations: ['@param enable boolean', '@return nil'],
    },
    {
      source: '.emmylua/AudioEffect.d.lua',
      line: 18,
      kind: 'function',
      owner: 'AudioEffect',
      name: 'IsEnabled',
      documentation: 'Return whether the effect processes its bus.',
      invocation: 'instance',
      declaration: 'AudioEffect:IsEnabled() end',
      annotations: ['@return boolean'],
    },
    {
      source: '.emmylua/AudioEffect.d.lua',
      line: 22,
      kind: 'function',
      owner: 'AudioEffect',
      name: 'IsAttached',
      documentation: 'Return whether the effect is on a bus.',
      invocation: 'instance',
      declaration: 'AudioEffect:IsAttached() end',
      annotations: ['@return boolean'],
    },
    {
      source: '.emmylua/AudioEffect.d.lua',
      line: 25,
      kind: 'class',
      owner: '',
      name: 'AudioGainEffect',
      documentation: '',
      invocation: 'global',
      declaration: 'AudioGainEffect : AudioEffect',
      annotations: [],
    },
    {
      source: '.emmylua/AudioEffect.d.lua',
      line: 28,
      kind: 'field',
      owner: 'AudioGainEffect',
      name: 'gain',
      documentation: '',
      invocation: 'instance',
      declaration: 'gain number Gain, 0 or more.',
      annotations: [],
    },
    {
      source: '.emmylua/AudioEffect.d.lua',
      line: 29,
      kind: 'value',
      owner: '',
      name: 'AudioGainEffect',
      documentation: '',
      invocation: 'global',
      declaration: 'AudioGainEffect = {}',
      annotations: [
        '@overload fun(gain?: number): AudioGainEffect',
        '@overload fun(): AudioGainEffect',
      ],
    },
    {
      source: '.emmylua/AudioEffect.d.lua',
      line: 34,
      kind: 'function',
      owner: 'AudioGainEffect',
      name: 'new',
      documentation: '',
      invocation: 'static',
      declaration: 'AudioGainEffect.new() end',
      annotations: [
        '@overload fun(self: AudioGainEffect, gain?: number): AudioGainEffect',
        '@overload fun(gain?: number): AudioGainEffect',
        '@return AudioGainEffect',
      ],
    },
    {
      source: '.emmylua/AudioEffect.d.lua',
      line: 39,
      kind: 'function',
      owner: 'AudioGainEffect',
      name: 'SetGain',
      documentation: 'Set the gain (0 or more; other values are ignored).',
      invocation: 'instance',
      declaration: 'AudioGainEffect:SetGain(gain) end',
      annotations: ['@param gain number', '@return nil'],
    },
    {
      source: '.emmylua/AudioEffect.d.lua',
      line: 43,
      kind: 'function',
      owner: 'AudioGainEffect',
      name: 'GetGain',
      documentation: 'Return the gain.',
      invocation: 'instance',
      declaration: 'AudioGainEffect:GetGain() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/AudioEffect.d.lua',
      line: 46,
      kind: 'class',
      owner: '',
      name: 'AudioBiquadEffect',
      documentation: '',
      invocation: 'global',
      declaration: 'AudioBiquadEffect : AudioEffect',
      annotations: [],
    },
    {
      source: '.emmylua/AudioEffect.d.lua',
      line: 48,
      kind: 'field',
      owner: 'AudioBiquadEffect',
      name: 'type',
      documentation: '',
      invocation: 'instance',
      declaration: 'type BiquadType Response: BIQUAD_LOWPASS, BIQUAD_HIGHPASS or BIQUAD_BANDPASS.',
      annotations: [],
    },
    {
      source: '.emmylua/AudioEffect.d.lua',
      line: 49,
      kind: 'field',
      owner: 'AudioBiquadEffect',
      name: 'frequency',
      documentation: '',
      invocation: 'instance',
      declaration: 'frequency number Cutoff or centre frequency in Hz.',
      annotations: [],
    },
    {
      source: '.emmylua/AudioEffect.d.lua',
      line: 50,
      kind: 'field',
      owner: 'AudioBiquadEffect',
      name: 'q',
      documentation: '',
      invocation: 'instance',
      declaration: 'q number Linear q.',
      annotations: [],
    },
    {
      source: '.emmylua/AudioEffect.d.lua',
      line: 51,
      kind: 'value',
      owner: '',
      name: 'AudioBiquadEffect',
      documentation: '',
      invocation: 'global',
      declaration: 'AudioBiquadEffect = {}',
      annotations: ['@overload fun(): AudioBiquadEffect'],
    },
    {
      source: '.emmylua/AudioEffect.d.lua',
      line: 54,
      kind: 'function',
      owner: 'AudioBiquadEffect',
      name: 'new',
      documentation: '',
      invocation: 'static',
      declaration: 'AudioBiquadEffect.new() end',
      annotations: ['@return AudioBiquadEffect'],
    },
    {
      source: '.emmylua/AudioEffect.d.lua',
      line: 59,
      kind: 'function',
      owner: 'AudioBiquadEffect',
      name: 'SetType',
      documentation: 'Set the response.',
      invocation: 'instance',
      declaration: 'AudioBiquadEffect:SetType(type) end',
      annotations: ['@param type BiquadType', '@return nil'],
    },
    {
      source: '.emmylua/AudioEffect.d.lua',
      line: 63,
      kind: 'function',
      owner: 'AudioBiquadEffect',
      name: 'GetType',
      documentation: 'Return the response.',
      invocation: 'instance',
      declaration: 'AudioBiquadEffect:GetType() end',
      annotations: ['@return BiquadType'],
    },
    {
      source: '.emmylua/AudioEffect.d.lua',
      line: 68,
      kind: 'function',
      owner: 'AudioBiquadEffect',
      name: 'SetFrequency',
      documentation:
        'Set the cutoff or centre frequency in Hz (above 0; other values are ignored).',
      invocation: 'instance',
      declaration: 'AudioBiquadEffect:SetFrequency(frequency) end',
      annotations: ['@param frequency number', '@return nil'],
    },
    {
      source: '.emmylua/AudioEffect.d.lua',
      line: 72,
      kind: 'function',
      owner: 'AudioBiquadEffect',
      name: 'GetFrequency',
      documentation: 'Return the cutoff or centre frequency in Hz.',
      invocation: 'instance',
      declaration: 'AudioBiquadEffect:GetFrequency() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/AudioEffect.d.lua',
      line: 77,
      kind: 'function',
      owner: 'AudioBiquadEffect',
      name: 'SetQ',
      documentation:
        "Set the linear q (above 0; other values are ignored). For WebAudio's lowpass or highpass Q in dB, pass 10^(Q / 20).",
      invocation: 'instance',
      declaration: 'AudioBiquadEffect:SetQ(q) end',
      annotations: ['@param q number', '@return nil'],
    },
    {
      source: '.emmylua/AudioEffect.d.lua',
      line: 81,
      kind: 'function',
      owner: 'AudioBiquadEffect',
      name: 'GetQ',
      documentation: 'Return the linear q.',
      invocation: 'instance',
      declaration: 'AudioBiquadEffect:GetQ() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/AudioEffect.d.lua',
      line: 84,
      kind: 'class',
      owner: '',
      name: 'AudioCompressorEffect',
      documentation: '',
      invocation: 'global',
      declaration: 'AudioCompressorEffect : AudioEffect',
      annotations: [],
    },
    {
      source: '.emmylua/AudioEffect.d.lua',
      line: 86,
      kind: 'field',
      owner: 'AudioCompressorEffect',
      name: 'threshold',
      documentation: '',
      invocation: 'instance',
      declaration: 'threshold number Threshold in dB, -100 to 0.',
      annotations: [],
    },
    {
      source: '.emmylua/AudioEffect.d.lua',
      line: 87,
      kind: 'field',
      owner: 'AudioCompressorEffect',
      name: 'knee',
      documentation: '',
      invocation: 'instance',
      declaration: 'knee number Knee width in dB, 0 to 40.',
      annotations: [],
    },
    {
      source: '.emmylua/AudioEffect.d.lua',
      line: 88,
      kind: 'field',
      owner: 'AudioCompressorEffect',
      name: 'ratio',
      documentation: '',
      invocation: 'instance',
      declaration: 'ratio number Ratio, 1 to 20.',
      annotations: [],
    },
    {
      source: '.emmylua/AudioEffect.d.lua',
      line: 89,
      kind: 'field',
      owner: 'AudioCompressorEffect',
      name: 'attack',
      documentation: '',
      invocation: 'instance',
      declaration: 'attack number Attack time in seconds, 0 to 1.',
      annotations: [],
    },
    {
      source: '.emmylua/AudioEffect.d.lua',
      line: 90,
      kind: 'field',
      owner: 'AudioCompressorEffect',
      name: 'release',
      documentation: '',
      invocation: 'instance',
      declaration: 'release number Release time in seconds, 0 to 1.',
      annotations: [],
    },
    {
      source: '.emmylua/AudioEffect.d.lua',
      line: 91,
      kind: 'value',
      owner: '',
      name: 'AudioCompressorEffect',
      documentation: '',
      invocation: 'global',
      declaration: 'AudioCompressorEffect = {}',
      annotations: ['@overload fun(): AudioCompressorEffect'],
    },
    {
      source: '.emmylua/AudioEffect.d.lua',
      line: 94,
      kind: 'function',
      owner: 'AudioCompressorEffect',
      name: 'new',
      documentation: '',
      invocation: 'static',
      declaration: 'AudioCompressorEffect.new() end',
      annotations: ['@return AudioCompressorEffect'],
    },
    {
      source: '.emmylua/AudioEffect.d.lua',
      line: 99,
      kind: 'function',
      owner: 'AudioCompressorEffect',
      name: 'SetThreshold',
      documentation: 'Set the threshold in dB, -100 to 0.',
      invocation: 'instance',
      declaration: 'AudioCompressorEffect:SetThreshold(db) end',
      annotations: ['@param db number', '@return nil'],
    },
    {
      source: '.emmylua/AudioEffect.d.lua',
      line: 103,
      kind: 'function',
      owner: 'AudioCompressorEffect',
      name: 'GetThreshold',
      documentation: 'Return the threshold in dB.',
      invocation: 'instance',
      declaration: 'AudioCompressorEffect:GetThreshold() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/AudioEffect.d.lua',
      line: 108,
      kind: 'function',
      owner: 'AudioCompressorEffect',
      name: 'SetKnee',
      documentation: 'Set the knee width in dB, 0 to 40.',
      invocation: 'instance',
      declaration: 'AudioCompressorEffect:SetKnee(db) end',
      annotations: ['@param db number', '@return nil'],
    },
    {
      source: '.emmylua/AudioEffect.d.lua',
      line: 112,
      kind: 'function',
      owner: 'AudioCompressorEffect',
      name: 'GetKnee',
      documentation: 'Return the knee width in dB.',
      invocation: 'instance',
      declaration: 'AudioCompressorEffect:GetKnee() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/AudioEffect.d.lua',
      line: 117,
      kind: 'function',
      owner: 'AudioCompressorEffect',
      name: 'SetRatio',
      documentation: 'Set the ratio, 1 to 20.',
      invocation: 'instance',
      declaration: 'AudioCompressorEffect:SetRatio(ratio) end',
      annotations: ['@param ratio number', '@return nil'],
    },
    {
      source: '.emmylua/AudioEffect.d.lua',
      line: 121,
      kind: 'function',
      owner: 'AudioCompressorEffect',
      name: 'GetRatio',
      documentation: 'Return the ratio.',
      invocation: 'instance',
      declaration: 'AudioCompressorEffect:GetRatio() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/AudioEffect.d.lua',
      line: 126,
      kind: 'function',
      owner: 'AudioCompressorEffect',
      name: 'SetAttack',
      documentation: 'Set the attack time in seconds, 0 to 1.',
      invocation: 'instance',
      declaration: 'AudioCompressorEffect:SetAttack(seconds) end',
      annotations: ['@param seconds number', '@return nil'],
    },
    {
      source: '.emmylua/AudioEffect.d.lua',
      line: 130,
      kind: 'function',
      owner: 'AudioCompressorEffect',
      name: 'GetAttack',
      documentation: 'Return the attack time in seconds.',
      invocation: 'instance',
      declaration: 'AudioCompressorEffect:GetAttack() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/AudioEffect.d.lua',
      line: 135,
      kind: 'function',
      owner: 'AudioCompressorEffect',
      name: 'SetRelease',
      documentation: 'Set the release time in seconds, 0 to 1.',
      invocation: 'instance',
      declaration: 'AudioCompressorEffect:SetRelease(seconds) end',
      annotations: ['@param seconds number', '@return nil'],
    },
    {
      source: '.emmylua/AudioEffect.d.lua',
      line: 139,
      kind: 'function',
      owner: 'AudioCompressorEffect',
      name: 'GetRelease',
      documentation: 'Return the release time in seconds.',
      invocation: 'instance',
      declaration: 'AudioCompressorEffect:GetRelease() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/AudioEffect.d.lua',
      line: 142,
      kind: 'class',
      owner: '',
      name: 'AudioSoftClipEffect',
      documentation: '',
      invocation: 'global',
      declaration: 'AudioSoftClipEffect : AudioEffect',
      annotations: [],
    },
    {
      source: '.emmylua/AudioEffect.d.lua',
      line: 145,
      kind: 'field',
      owner: 'AudioSoftClipEffect',
      name: 'threshold',
      documentation: '',
      invocation: 'instance',
      declaration: 'threshold number Threshold in [0, 1).',
      annotations: [],
    },
    {
      source: '.emmylua/AudioEffect.d.lua',
      line: 146,
      kind: 'value',
      owner: '',
      name: 'AudioSoftClipEffect',
      documentation: '',
      invocation: 'global',
      declaration: 'AudioSoftClipEffect = {}',
      annotations: [
        '@overload fun(threshold?: number): AudioSoftClipEffect',
        '@overload fun(): AudioSoftClipEffect',
      ],
    },
    {
      source: '.emmylua/AudioEffect.d.lua',
      line: 151,
      kind: 'function',
      owner: 'AudioSoftClipEffect',
      name: 'new',
      documentation: '',
      invocation: 'static',
      declaration: 'AudioSoftClipEffect.new() end',
      annotations: [
        '@overload fun(self: AudioSoftClipEffect, threshold?: number): AudioSoftClipEffect',
        '@overload fun(threshold?: number): AudioSoftClipEffect',
        '@return AudioSoftClipEffect',
      ],
    },
    {
      source: '.emmylua/AudioEffect.d.lua',
      line: 156,
      kind: 'function',
      owner: 'AudioSoftClipEffect',
      name: 'SetThreshold',
      documentation: 'Set the threshold in [0, 1) (other values are ignored).',
      invocation: 'instance',
      declaration: 'AudioSoftClipEffect:SetThreshold(threshold) end',
      annotations: ['@param threshold number', '@return nil'],
    },
    {
      source: '.emmylua/AudioEffect.d.lua',
      line: 160,
      kind: 'function',
      owner: 'AudioSoftClipEffect',
      name: 'GetThreshold',
      documentation: 'Return the threshold.',
      invocation: 'instance',
      declaration: 'AudioSoftClipEffect:GetThreshold() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/AudioEffect.d.lua',
      line: 163,
      kind: 'class',
      owner: '',
      name: 'AudioReverbEffect',
      documentation: '',
      invocation: 'global',
      declaration: 'AudioReverbEffect : AudioEffect',
      annotations: [],
    },
    {
      source: '.emmylua/AudioEffect.d.lua',
      line: 165,
      kind: 'field',
      owner: 'AudioReverbEffect',
      name: 'preDelay',
      documentation: '',
      invocation: 'instance',
      declaration: 'preDelay number Delay before the late reverb in seconds.',
      annotations: [],
    },
    {
      source: '.emmylua/AudioEffect.d.lua',
      line: 166,
      kind: 'field',
      owner: 'AudioReverbEffect',
      name: 'decayTime',
      documentation: '',
      invocation: 'instance',
      declaration: 'decayTime number Decay time (T60) in seconds.',
      annotations: [],
    },
    {
      source: '.emmylua/AudioEffect.d.lua',
      line: 167,
      kind: 'field',
      owner: 'AudioReverbEffect',
      name: 'damping',
      documentation: '',
      invocation: 'instance',
      declaration: 'damping number High-frequency damping, 0 to 0.95.',
      annotations: [],
    },
    {
      source: '.emmylua/AudioEffect.d.lua',
      line: 168,
      kind: 'field',
      owner: 'AudioReverbEffect',
      name: 'roomSize',
      documentation: '',
      invocation: 'instance',
      declaration: 'roomSize number Room size, 0.1 to 3.',
      annotations: [],
    },
    {
      source: '.emmylua/AudioEffect.d.lua',
      line: 169,
      kind: 'field',
      owner: 'AudioReverbEffect',
      name: 'width',
      documentation: '',
      invocation: 'instance',
      declaration: 'width number Stereo width, 0 to 1.',
      annotations: [],
    },
    {
      source: '.emmylua/AudioEffect.d.lua',
      line: 170,
      kind: 'field',
      owner: 'AudioReverbEffect',
      name: 'lateGain',
      documentation: '',
      invocation: 'instance',
      declaration: 'lateGain number Gain of the late reverb.',
      annotations: [],
    },
    {
      source: '.emmylua/AudioEffect.d.lua',
      line: 171,
      kind: 'value',
      owner: '',
      name: 'AudioReverbEffect',
      documentation: '',
      invocation: 'global',
      declaration: 'AudioReverbEffect = {}',
      annotations: ['@overload fun(): AudioReverbEffect'],
    },
    {
      source: '.emmylua/AudioEffect.d.lua',
      line: 174,
      kind: 'function',
      owner: 'AudioReverbEffect',
      name: 'new',
      documentation: '',
      invocation: 'static',
      declaration: 'AudioReverbEffect.new() end',
      annotations: ['@return AudioReverbEffect'],
    },
    {
      source: '.emmylua/AudioEffect.d.lua',
      line: 179,
      kind: 'function',
      owner: 'AudioReverbEffect',
      name: 'SetPreDelay',
      documentation: 'Set the delay before the late reverb, 0 to 0.5 seconds.',
      invocation: 'instance',
      declaration: 'AudioReverbEffect:SetPreDelay(seconds) end',
      annotations: ['@param seconds number', '@return nil'],
    },
    {
      source: '.emmylua/AudioEffect.d.lua',
      line: 183,
      kind: 'function',
      owner: 'AudioReverbEffect',
      name: 'GetPreDelay',
      documentation: 'Return the pre-delay in seconds.',
      invocation: 'instance',
      declaration: 'AudioReverbEffect:GetPreDelay() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/AudioEffect.d.lua',
      line: 188,
      kind: 'function',
      owner: 'AudioReverbEffect',
      name: 'SetDecayTime',
      documentation:
        'Set the decay time (T60, the time to fall by 60 dB) of low frequencies, 0.1 to 30 seconds.',
      invocation: 'instance',
      declaration: 'AudioReverbEffect:SetDecayTime(seconds) end',
      annotations: ['@param seconds number', '@return nil'],
    },
    {
      source: '.emmylua/AudioEffect.d.lua',
      line: 192,
      kind: 'function',
      owner: 'AudioReverbEffect',
      name: 'GetDecayTime',
      documentation: 'Return the decay time in seconds.',
      invocation: 'instance',
      declaration: 'AudioReverbEffect:GetDecayTime() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/AudioEffect.d.lua',
      line: 197,
      kind: 'function',
      owner: 'AudioReverbEffect',
      name: 'SetDamping',
      documentation:
        'Set how much faster high frequencies decay, 0 to 0.95: their decay time is decayTime * (1 - damping).',
      invocation: 'instance',
      declaration: 'AudioReverbEffect:SetDamping(damping) end',
      annotations: ['@param damping number', '@return nil'],
    },
    {
      source: '.emmylua/AudioEffect.d.lua',
      line: 201,
      kind: 'function',
      owner: 'AudioReverbEffect',
      name: 'GetDamping',
      documentation: 'Return the damping.',
      invocation: 'instance',
      declaration: 'AudioReverbEffect:GetDamping() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/AudioEffect.d.lua',
      line: 206,
      kind: 'function',
      owner: 'AudioReverbEffect',
      name: 'SetRoomSize',
      documentation:
        'Set the room size, 0.1 to 3: scales the delays (larger rooms have sparser, slower echoes); the decay time stays.',
      invocation: 'instance',
      declaration: 'AudioReverbEffect:SetRoomSize(size) end',
      annotations: ['@param size number', '@return nil'],
    },
    {
      source: '.emmylua/AudioEffect.d.lua',
      line: 210,
      kind: 'function',
      owner: 'AudioReverbEffect',
      name: 'GetRoomSize',
      documentation: 'Return the room size.',
      invocation: 'instance',
      declaration: 'AudioReverbEffect:GetRoomSize() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/AudioEffect.d.lua',
      line: 215,
      kind: 'function',
      owner: 'AudioReverbEffect',
      name: 'SetWidth',
      documentation: 'Set the stereo width of the reverb, 0 (mono) to 1.',
      invocation: 'instance',
      declaration: 'AudioReverbEffect:SetWidth(width) end',
      annotations: ['@param width number', '@return nil'],
    },
    {
      source: '.emmylua/AudioEffect.d.lua',
      line: 219,
      kind: 'function',
      owner: 'AudioReverbEffect',
      name: 'GetWidth',
      documentation: 'Return the width.',
      invocation: 'instance',
      declaration: 'AudioReverbEffect:GetWidth() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/AudioEffect.d.lua',
      line: 224,
      kind: 'function',
      owner: 'AudioReverbEffect',
      name: 'SetLateGain',
      documentation:
        'Set the gain of the late reverb (0 or more); the early reflections have their own gains.',
      invocation: 'instance',
      declaration: 'AudioReverbEffect:SetLateGain(gain) end',
      annotations: ['@param gain number', '@return nil'],
    },
    {
      source: '.emmylua/AudioEffect.d.lua',
      line: 228,
      kind: 'function',
      owner: 'AudioReverbEffect',
      name: 'GetLateGain',
      documentation: 'Return the gain of the late reverb.',
      invocation: 'instance',
      declaration: 'AudioReverbEffect:GetLateGain() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/AudioEffect.d.lua',
      line: 234,
      kind: 'function',
      owner: 'AudioReverbEffect',
      name: 'SetReflections',
      documentation:
        'Replace the early reflections with a list of { time (s, 0 to 1), gain, pan (-1 left to 1 right) }, at most 32.\nEach is a copy of the input after its time, panned with equal power. An empty list removes them.',
      invocation: 'instance',
      declaration: 'AudioReverbEffect:SetReflections(reflections) end',
      annotations: ['@param reflections number[][]', '@return nil'],
    },
    {
      source: '.emmylua/AudioEffect.d.lua',
      line: 238,
      kind: 'function',
      owner: 'AudioReverbEffect',
      name: 'GetReflections',
      documentation: 'Return the early reflections as { time, gain, pan } lists.',
      invocation: 'instance',
      declaration: 'AudioReverbEffect:GetReflections() end',
      annotations: ['@return number[][]'],
    },
    {
      source: '.emmylua/AudioEffect.d.lua',
      line: 242,
      kind: 'function',
      owner: 'AudioReverbEffect',
      name: 'ClearReflections',
      documentation: 'Remove the early reflections.',
      invocation: 'instance',
      declaration: 'AudioReverbEffect:ClearReflections() end',
      annotations: ['@return nil'],
    },
  ]
}
