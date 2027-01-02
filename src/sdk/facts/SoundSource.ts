import type { MakerApiEntry } from '../MakerApiFacts.ts'
// ---@meta
// --- Auto-generated from Audio/SoundSource
// ---@class SoundSource : Component
// ---@field sound Sound? Resource currently assigned to the source.
// ---@field soundType string Sound type used for gain grouping.
// ---@field timePosition number Playback position in seconds; it advances only while mixing progresses.
// ---@field frequency number Current absolute playback frequency in Hz, not a pitch multiplier. Set 0 before Play(sound) to use the sound's sample rate.
// ---@field gain number Exact linear source gain. 0 is silence and 1 is full source gain.
// ---@field attenuation number Linear attenuation multiplier. 1 is unaltered and 0 is silence.
// ---@field panning number Stereo panning from -1 (left) to 1 (right); effective for mono sources mixed to stereo output.
// ---@field autoRemoveMode AutoRemoveMode Automatic removal mode after playback completes.
// ---@field playing boolean Whether the source is currently playing. This is source state, not device state.
// ---@field fadingIn boolean Whether a de-click fade-in is active.
// ---@field fadingOut boolean Whether a de-click fade-out is active.
// ---@field declickEnabled boolean Whether short de-click fades are enabled.
// --- Seek to a position in seconds. The position wraps modulo the full sound length for all sounds, looped or not.
// --- For uncompressed sounds the result is then clamped to the current loop end; it is not wrapped into the SetLoop range.
// ---@param seekTime number
// ---@return nil
// --- Play a sound. A zero source frequency is initialized from the sound's sample rate; a non-zero source frequency is retained.
// ---@param sound Sound Sound resource to play
// ---@return nil
// --- Play a sound at an absolute playback frequency.
// ---@param sound Sound Sound resource to play
// ---@param frequency number Playback frequency in Hz, not a pitch multiplier; pass 0 to use the sound's sample rate
// ---@return nil
// --- Play a sound at an absolute playback frequency and gain.
// ---@param sound Sound Sound resource to play
// ---@param frequency number Playback frequency in Hz, not a pitch multiplier; pass 0 to use the sound's sample rate
// ---@param gain number Linear gain where 0 is silence and 1 is full volume
// ---@return nil
// --- Play a sound at an absolute playback frequency, gain and stereo panning.
// ---@param sound Sound Sound resource to play
// ---@param frequency number Playback frequency in Hz, not a pitch multiplier; pass 0 to use the sound's sample rate
// ---@param gain number Linear gain where 0 is silence and 1 is full volume
// ---@param panning number Stereo panning from -1 (left) to 1 (right); effective for mono sources mixed to stereo output
// ---@return nil
// --- Play a sound from the playback time of another source, atomically with respect to the mixer, so that both stay
// --- sample-aligned: start the first layer with Play, the others with PlayInSync(sound, firstSource). Without a playing
// --- reference this is Play(sound). The alignment lasts while both play at their sounds' sample rates (no pitch
// --- change). Not for streams.
// ---@param sound Sound Sound resource to play
// ---@param reference SoundSource Source whose playback time to start from
// ---@return nil
// --- Stop with the default short de-click fade. The source remains registered.
// ---@return nil
// --- Stop immediately without the de-click fade.
// ---@return nil
// --- Enable or disable the short fade used by Stop and Play.
// ---@param enable boolean
// ---@return nil
// --- Return whether de-click fading is enabled.
// ---@return boolean
// --- Set the sound type used for per-type and master gain control.
// --- Use SOUND_EFFECT, SOUND_AMBIENT, SOUND_VOICE, or SOUND_MUSIC; SOUND_MASTER is reserved.
// ---@param type string
// ---@return nil
// --- Set the absolute playback frequency. This changes the SoundSource, not the Sound resource.
// ---@param frequency number Playback frequency in Hz, not a pitch multiplier; 0 is resolved by the next Play(Sound*) call
// ---@return nil
// --- Set the exact linear source gain. 0 is silence and 1 is full source gain.
// ---@param gain number
// ---@return nil
// --- Set a linear attenuation multiplier. 1 is unaltered and 0 is silence.
// --- SoundSource is already non-positional; do not use 0 to disable 3D behavior.
// ---@param attenuation number
// ---@return nil
// --- Set stereo panning: -1 is full left, 0 is center, and 1 is full right.
// --- It affects mono sources mixed to stereo output; stereo sources and mono output ignore it.
// ---@param panning number
// ---@return nil
// --- Set automatic removal after playback completes.
// ---@param mode AutoRemoveMode
// ---@return nil
// --- Return the resource currently assigned to the source.
// ---@return Sound?
// --- Return the source sound type.
// ---@return string
// --- Return the current playback position in seconds. It advances when the mixer processes the source.
// ---@return number
// --- Return the current absolute playback frequency of this SoundSource.
// ---@return number # playback frequency in Hz
// --- Return the linear source gain.
// ---@return number
// --- Return the linear attenuation multiplier.
// ---@return number
// --- Return stereo panning. It is effective only for mono sources mixed to stereo output.
// ---@return number
// --- Return the automatic removal mode.
// ---@return AutoRemoveMode
// --- Return whether is playing. Returns true during fade-in, false during fade-out.
// ---@return boolean
// --- Return whether a fade-in is in progress.
// ---@return boolean
// --- Return whether a fade-out is in progress.
// ---@return boolean
export class SourceFacts {
  private constructor() {}
  public static readonly entries: readonly MakerApiEntry[] = [
    {
      source: '.emmylua/SoundSource.d.lua',
      line: 6,
      kind: 'class',
      owner: '',
      name: 'SoundSource',
      documentation: '',
      invocation: 'global',
      declaration: 'SoundSource : Component',
      annotations: [],
    },
    {
      source: '.emmylua/SoundSource.d.lua',
      line: 7,
      kind: 'field',
      owner: 'SoundSource',
      name: 'sound',
      documentation: '',
      invocation: 'instance',
      declaration: 'sound Sound? Resource currently assigned to the source.',
      annotations: [],
    },
    {
      source: '.emmylua/SoundSource.d.lua',
      line: 8,
      kind: 'field',
      owner: 'SoundSource',
      name: 'soundType',
      documentation: '',
      invocation: 'instance',
      declaration: 'soundType string Sound type used for gain grouping.',
      annotations: [],
    },
    {
      source: '.emmylua/SoundSource.d.lua',
      line: 9,
      kind: 'field',
      owner: 'SoundSource',
      name: 'timePosition',
      documentation: '',
      invocation: 'instance',
      declaration:
        'timePosition number Playback position in seconds; it advances only while mixing progresses.',
      annotations: [],
    },
    {
      source: '.emmylua/SoundSource.d.lua',
      line: 10,
      kind: 'field',
      owner: 'SoundSource',
      name: 'frequency',
      documentation: '',
      invocation: 'instance',
      declaration:
        "frequency number Current absolute playback frequency in Hz, not a pitch multiplier. Set 0 before Play(sound) to use the sound's sample rate.",
      annotations: [],
    },
    {
      source: '.emmylua/SoundSource.d.lua',
      line: 11,
      kind: 'field',
      owner: 'SoundSource',
      name: 'gain',
      documentation: '',
      invocation: 'instance',
      declaration: 'gain number Exact linear source gain. 0 is silence and 1 is full source gain.',
      annotations: [],
    },
    {
      source: '.emmylua/SoundSource.d.lua',
      line: 12,
      kind: 'field',
      owner: 'SoundSource',
      name: 'attenuation',
      documentation: '',
      invocation: 'instance',
      declaration:
        'attenuation number Linear attenuation multiplier. 1 is unaltered and 0 is silence.',
      annotations: [],
    },
    {
      source: '.emmylua/SoundSource.d.lua',
      line: 13,
      kind: 'field',
      owner: 'SoundSource',
      name: 'panning',
      documentation: '',
      invocation: 'instance',
      declaration:
        'panning number Stereo panning from -1 (left) to 1 (right); effective for mono sources mixed to stereo output.',
      annotations: [],
    },
    {
      source: '.emmylua/SoundSource.d.lua',
      line: 14,
      kind: 'field',
      owner: 'SoundSource',
      name: 'autoRemoveMode',
      documentation: '',
      invocation: 'instance',
      declaration: 'autoRemoveMode AutoRemoveMode Automatic removal mode after playback completes.',
      annotations: [],
    },
    {
      source: '.emmylua/SoundSource.d.lua',
      line: 15,
      kind: 'field',
      owner: 'SoundSource',
      name: 'playing',
      documentation: '',
      invocation: 'instance',
      declaration:
        'playing boolean Whether the source is currently playing. This is source state, not device state.',
      annotations: [],
    },
    {
      source: '.emmylua/SoundSource.d.lua',
      line: 16,
      kind: 'field',
      owner: 'SoundSource',
      name: 'fadingIn',
      documentation: '',
      invocation: 'instance',
      declaration: 'fadingIn boolean Whether a de-click fade-in is active.',
      annotations: [],
    },
    {
      source: '.emmylua/SoundSource.d.lua',
      line: 17,
      kind: 'field',
      owner: 'SoundSource',
      name: 'fadingOut',
      documentation: '',
      invocation: 'instance',
      declaration: 'fadingOut boolean Whether a de-click fade-out is active.',
      annotations: [],
    },
    {
      source: '.emmylua/SoundSource.d.lua',
      line: 18,
      kind: 'field',
      owner: 'SoundSource',
      name: 'declickEnabled',
      documentation: '',
      invocation: 'instance',
      declaration: 'declickEnabled boolean Whether short de-click fades are enabled.',
      annotations: [],
    },
    {
      source: '.emmylua/SoundSource.d.lua',
      line: 19,
      kind: 'value',
      owner: '',
      name: 'SoundSource',
      documentation: '',
      invocation: 'global',
      declaration: 'SoundSource = {}',
      annotations: [],
    },
    {
      source: '.emmylua/SoundSource.d.lua',
      line: 25,
      kind: 'function',
      owner: 'SoundSource',
      name: 'Seek',
      documentation:
        'Seek to a position in seconds. The position wraps modulo the full sound length for all sounds, looped or not.\nFor uncompressed sounds the result is then clamped to the current loop end; it is not wrapped into the SetLoop range.',
      invocation: 'instance',
      declaration: 'SoundSource:Seek(seekTime) end',
      annotations: ['@param seekTime number', '@return nil'],
    },
    {
      source: '.emmylua/SoundSource.d.lua',
      line: 30,
      kind: 'function',
      owner: 'SoundSource',
      name: 'Play',
      documentation:
        "Play a sound. A zero source frequency is initialized from the sound's sample rate; a non-zero source frequency is retained.",
      invocation: 'instance',
      declaration: 'SoundSource:Play(sound) end',
      annotations: ['@param sound Sound Sound resource to play', '@return nil'],
    },
    {
      source: '.emmylua/SoundSource.d.lua',
      line: 36,
      kind: 'function',
      owner: 'SoundSource',
      name: 'Play',
      documentation: 'Play a sound at an absolute playback frequency.',
      invocation: 'instance',
      declaration: 'SoundSource:Play(sound, frequency) end',
      annotations: [
        '@param sound Sound Sound resource to play',
        "@param frequency number Playback frequency in Hz, not a pitch multiplier; pass 0 to use the sound's sample rate",
        '@return nil',
      ],
    },
    {
      source: '.emmylua/SoundSource.d.lua',
      line: 43,
      kind: 'function',
      owner: 'SoundSource',
      name: 'Play',
      documentation: 'Play a sound at an absolute playback frequency and gain.',
      invocation: 'instance',
      declaration: 'SoundSource:Play(sound, frequency, gain) end',
      annotations: [
        '@param sound Sound Sound resource to play',
        "@param frequency number Playback frequency in Hz, not a pitch multiplier; pass 0 to use the sound's sample rate",
        '@param gain number Linear gain where 0 is silence and 1 is full volume',
        '@return nil',
      ],
    },
    {
      source: '.emmylua/SoundSource.d.lua',
      line: 51,
      kind: 'function',
      owner: 'SoundSource',
      name: 'Play',
      documentation: 'Play a sound at an absolute playback frequency, gain and stereo panning.',
      invocation: 'instance',
      declaration: 'SoundSource:Play(sound, frequency, gain, panning) end',
      annotations: [
        '@param sound Sound Sound resource to play',
        "@param frequency number Playback frequency in Hz, not a pitch multiplier; pass 0 to use the sound's sample rate",
        '@param gain number Linear gain where 0 is silence and 1 is full volume',
        '@param panning number Stereo panning from -1 (left) to 1 (right); effective for mono sources mixed to stereo output',
        '@return nil',
      ],
    },
    {
      source: '.emmylua/SoundSource.d.lua',
      line: 60,
      kind: 'function',
      owner: 'SoundSource',
      name: 'PlayInSync',
      documentation:
        "Play a sound from the playback time of another source, atomically with respect to the mixer, so that both stay\nsample-aligned: start the first layer with Play, the others with PlayInSync(sound, firstSource). Without a playing\nreference this is Play(sound). The alignment lasts while both play at their sounds' sample rates (no pitch\nchange). Not for streams.",
      invocation: 'instance',
      declaration: 'SoundSource:PlayInSync(sound, reference) end',
      annotations: [
        '@param sound Sound Sound resource to play',
        '@param reference SoundSource Source whose playback time to start from',
        '@return nil',
      ],
    },
    {
      source: '.emmylua/SoundSource.d.lua',
      line: 64,
      kind: 'function',
      owner: 'SoundSource',
      name: 'Stop',
      documentation: 'Stop with the default short de-click fade. The source remains registered.',
      invocation: 'instance',
      declaration: 'SoundSource:Stop() end',
      annotations: ['@return nil'],
    },
    {
      source: '.emmylua/SoundSource.d.lua',
      line: 68,
      kind: 'function',
      owner: 'SoundSource',
      name: 'StopImmediate',
      documentation: 'Stop immediately without the de-click fade.',
      invocation: 'instance',
      declaration: 'SoundSource:StopImmediate() end',
      annotations: ['@return nil'],
    },
    {
      source: '.emmylua/SoundSource.d.lua',
      line: 73,
      kind: 'function',
      owner: 'SoundSource',
      name: 'SetDeclickEnabled',
      documentation: 'Enable or disable the short fade used by Stop and Play.',
      invocation: 'instance',
      declaration: 'SoundSource:SetDeclickEnabled(enable) end',
      annotations: ['@param enable boolean', '@return nil'],
    },
    {
      source: '.emmylua/SoundSource.d.lua',
      line: 77,
      kind: 'function',
      owner: 'SoundSource',
      name: 'GetDeclickEnabled',
      documentation: 'Return whether de-click fading is enabled.',
      invocation: 'instance',
      declaration: 'SoundSource:GetDeclickEnabled() end',
      annotations: ['@return boolean'],
    },
    {
      source: '.emmylua/SoundSource.d.lua',
      line: 83,
      kind: 'function',
      owner: 'SoundSource',
      name: 'SetSoundType',
      documentation:
        'Set the sound type used for per-type and master gain control.\nUse SOUND_EFFECT, SOUND_AMBIENT, SOUND_VOICE, or SOUND_MUSIC; SOUND_MASTER is reserved.',
      invocation: 'instance',
      declaration: 'SoundSource:SetSoundType(type) end',
      annotations: ['@param type string', '@return nil'],
    },
    {
      source: '.emmylua/SoundSource.d.lua',
      line: 88,
      kind: 'function',
      owner: 'SoundSource',
      name: 'SetFrequency',
      documentation:
        'Set the absolute playback frequency. This changes the SoundSource, not the Sound resource.',
      invocation: 'instance',
      declaration: 'SoundSource:SetFrequency(frequency) end',
      annotations: [
        '@param frequency number Playback frequency in Hz, not a pitch multiplier; 0 is resolved by the next Play(Sound*) call',
        '@return nil',
      ],
    },
    {
      source: '.emmylua/SoundSource.d.lua',
      line: 93,
      kind: 'function',
      owner: 'SoundSource',
      name: 'SetGain',
      documentation: 'Set the exact linear source gain. 0 is silence and 1 is full source gain.',
      invocation: 'instance',
      declaration: 'SoundSource:SetGain(gain) end',
      annotations: ['@param gain number', '@return nil'],
    },
    {
      source: '.emmylua/SoundSource.d.lua',
      line: 99,
      kind: 'function',
      owner: 'SoundSource',
      name: 'SetAttenuation',
      documentation:
        'Set a linear attenuation multiplier. 1 is unaltered and 0 is silence.\nSoundSource is already non-positional; do not use 0 to disable 3D behavior.',
      invocation: 'instance',
      declaration: 'SoundSource:SetAttenuation(attenuation) end',
      annotations: ['@param attenuation number', '@return nil'],
    },
    {
      source: '.emmylua/SoundSource.d.lua',
      line: 105,
      kind: 'function',
      owner: 'SoundSource',
      name: 'SetPanning',
      documentation:
        'Set stereo panning: -1 is full left, 0 is center, and 1 is full right.\nIt affects mono sources mixed to stereo output; stereo sources and mono output ignore it.',
      invocation: 'instance',
      declaration: 'SoundSource:SetPanning(panning) end',
      annotations: ['@param panning number', '@return nil'],
    },
    {
      source: '.emmylua/SoundSource.d.lua',
      line: 110,
      kind: 'function',
      owner: 'SoundSource',
      name: 'SetAutoRemoveMode',
      documentation: 'Set automatic removal after playback completes.',
      invocation: 'instance',
      declaration: 'SoundSource:SetAutoRemoveMode(mode) end',
      annotations: ['@param mode AutoRemoveMode', '@return nil'],
    },
    {
      source: '.emmylua/SoundSource.d.lua',
      line: 114,
      kind: 'function',
      owner: 'SoundSource',
      name: 'GetSound',
      documentation: 'Return the resource currently assigned to the source.',
      invocation: 'instance',
      declaration: 'SoundSource:GetSound() end',
      annotations: ['@return Sound?'],
    },
    {
      source: '.emmylua/SoundSource.d.lua',
      line: 118,
      kind: 'function',
      owner: 'SoundSource',
      name: 'GetSoundType',
      documentation: 'Return the source sound type.',
      invocation: 'instance',
      declaration: 'SoundSource:GetSoundType() end',
      annotations: ['@return string'],
    },
    {
      source: '.emmylua/SoundSource.d.lua',
      line: 122,
      kind: 'function',
      owner: 'SoundSource',
      name: 'GetTimePosition',
      documentation:
        'Return the current playback position in seconds. It advances when the mixer processes the source.',
      invocation: 'instance',
      declaration: 'SoundSource:GetTimePosition() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/SoundSource.d.lua',
      line: 126,
      kind: 'function',
      owner: 'SoundSource',
      name: 'GetFrequency',
      documentation: 'Return the current absolute playback frequency of this SoundSource.',
      invocation: 'instance',
      declaration: 'SoundSource:GetFrequency() end',
      annotations: ['@return number # playback frequency in Hz'],
    },
    {
      source: '.emmylua/SoundSource.d.lua',
      line: 130,
      kind: 'function',
      owner: 'SoundSource',
      name: 'GetGain',
      documentation: 'Return the linear source gain.',
      invocation: 'instance',
      declaration: 'SoundSource:GetGain() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/SoundSource.d.lua',
      line: 134,
      kind: 'function',
      owner: 'SoundSource',
      name: 'GetAttenuation',
      documentation: 'Return the linear attenuation multiplier.',
      invocation: 'instance',
      declaration: 'SoundSource:GetAttenuation() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/SoundSource.d.lua',
      line: 138,
      kind: 'function',
      owner: 'SoundSource',
      name: 'GetPanning',
      documentation:
        'Return stereo panning. It is effective only for mono sources mixed to stereo output.',
      invocation: 'instance',
      declaration: 'SoundSource:GetPanning() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/SoundSource.d.lua',
      line: 142,
      kind: 'function',
      owner: 'SoundSource',
      name: 'GetAutoRemoveMode',
      documentation: 'Return the automatic removal mode.',
      invocation: 'instance',
      declaration: 'SoundSource:GetAutoRemoveMode() end',
      annotations: ['@return AutoRemoveMode'],
    },
    {
      source: '.emmylua/SoundSource.d.lua',
      line: 146,
      kind: 'function',
      owner: 'SoundSource',
      name: 'IsPlaying',
      documentation:
        'Return whether is playing. Returns true during fade-in, false during fade-out.',
      invocation: 'instance',
      declaration: 'SoundSource:IsPlaying() end',
      annotations: ['@return boolean'],
    },
    {
      source: '.emmylua/SoundSource.d.lua',
      line: 150,
      kind: 'function',
      owner: 'SoundSource',
      name: 'IsFadingIn',
      documentation: 'Return whether a fade-in is in progress.',
      invocation: 'instance',
      declaration: 'SoundSource:IsFadingIn() end',
      annotations: ['@return boolean'],
    },
    {
      source: '.emmylua/SoundSource.d.lua',
      line: 154,
      kind: 'function',
      owner: 'SoundSource',
      name: 'IsFadingOut',
      documentation: 'Return whether a fade-out is in progress.',
      invocation: 'instance',
      declaration: 'SoundSource:IsFadingOut() end',
      annotations: ['@return boolean'],
    },
  ]
}
