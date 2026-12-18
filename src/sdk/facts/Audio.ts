import type { MakerApiEntry } from '../MakerApiFacts.ts'
// ---@meta
// --- Auto-generated from Audio/Audio
// ---@class Audio : Object
// ---@field sampleSize integer Bytes per mixed output frame.
// ---@field mixRate integer Actual output mix rate in Hz.
// ---@field interpolation boolean Whether source sample interpolation is enabled.
// ---@field stereo boolean Whether the output device is stereo.
// ---@field playing boolean Whether the output device is currently mixing.
// ---@field initialized boolean Whether an output device is initialized.
// ---@field listener SoundListener Listener used for SoundSource3D attenuation; SoundSource does not use it.
// --- Initialize the output device and start playback.
// ---@param bufferLengthMSec integer Requested output buffer length in milliseconds; values below 20 are clamped.
// ---@param mixRate integer Requested mix rate in Hz; the backend clamps it to its supported range.
// ---@param stereo boolean Whether to request stereo output.
// ---@param interpolation? boolean Whether sound samples use interpolation during mixing.
// ---@return boolean # true when the device was initialized and playback started.
// --- Start mixing to an initialized output device. Calling this repeatedly is harmless.
// ---@return boolean # false when SetMode has not initialized an output device.
// --- Stop mixing without releasing the initialized output device.
// ---@return nil
// --- Set the linear master gain for a sound type. Values are clamped to [0, 1].
// --- Use SOUND_MASTER, SOUND_EFFECT, SOUND_AMBIENT, SOUND_VOICE, or SOUND_MUSIC.
// ---@param type string
// ---@param gain number
// ---@return nil
// --- Pause all sound sources whose sound type matches type. This does not stop the output device.
// ---@param type string
// ---@return nil
// --- Resume sound sources whose sound type matches type.
// ---@param type string
// ---@return nil
// --- Clear all sound-type pauses. This does not unlock a browser AudioContext or start a stopped device.
// ---@return nil
// --- Set the listener used by SoundSource3D. SoundSource is non-positional and does not use the listener.
// --- The listener must be sceneless or belong to the same scene as a SoundSource3D to avoid full attenuation.
// ---@param listener SoundListener
// ---@return nil
// --- Stop every registered source currently playing the specified sound resource.
// ---@param sound Sound
// ---@return nil
// --- Set the bus a mixer bus outputs to. A bus is a sound type (SoundSource:SetSoundType, custom names allowed);
// --- every bus outputs to "Master" by default and "Master" outputs to the device. An empty target means no direct
// --- output, so the bus only feeds its sends. Returns false (and logs an error) for "Master" as the bus and for routes
// --- that form a cycle. Applies from the next mixing fragment.
// ---@param bus string
// ---@param target string
// ---@return boolean
// --- Return the bus a mixer bus outputs to; empty for none and for "Master".
// ---@param bus string
// ---@return string
// --- Append an effect to the chain of a mixer bus ("Master" included). The chain runs in order on the sum of the
// --- bus's sources and of the buses routed into it. Returns false if the effect is already on a bus.
// ---@param bus string
// ---@param effect AudioEffect
// ---@return boolean
// --- Remove an effect from the chain of a mixer bus. Returns false if it is not on that bus.
// ---@param bus string
// ---@param effect AudioEffect
// ---@return boolean
// --- Remove all effects from the chain of a mixer bus.
// ---@param bus string
// ---@return nil
// --- Return the number of effects on a mixer bus.
// ---@param bus string
// ---@return integer
// --- Return an effect of a mixer bus by index (from 0) as its own class, or nil.
// ---@param bus string
// ---@param index integer
// ---@return AudioEffect|nil
// --- Send a mixer bus, after its effects, to another bus with a gain of 0 or more (0 removes the send), in addition
// --- to its output; for example to feed a reverb bus. Changing the gain of an existing send is cheap enough for every
// --- frame and ramps over 128 frames. Returns false for "Master" as the bus and for routes that form a cycle.
// ---@param bus string
// ---@param target string
// ---@param gain number
// ---@return boolean
// --- Return the gain of a send between mixer buses, 0 if none.
// ---@param bus string
// ---@param target string
// ---@return number
// --- Return bytes per mixed output frame (typically 2 for mono or 4 for stereo 16-bit output).
// ---@return integer
// --- Return the actual output mix rate selected by the backend, in Hz.
// ---@return integer
// --- Return whether sample interpolation is enabled for source mixing.
// ---@return boolean
// --- Return whether the initialized output device has two channels.
// ---@return boolean
// --- Return whether the output device is currently mixing. This is not a browser AudioContext state query.
// ---@return boolean
// --- Return whether an output device is initialized. An initialized device may still be stopped or suspended by the host.
// ---@return boolean
// --- Return whether an explicit master gain entry exists for the sound type.
// ---@param type string
// ---@return boolean
// --- Return the explicit gain for a sound type. Unknown types return 1; source mixing separately applies SOUND_MASTER.
// ---@param type string
// ---@return number
// --- Return whether the sound type is currently paused.
// ---@param type string
// ---@return boolean
// --- Return the listener used by SoundSource3D, or nil when none is assigned.
// ---@return SoundListener
// --- Return all sound sources registered with this audio subsystem.
// ---@return SoundSource[]
// -- Method MixOutput is not supported (uses void* pointer)
// -- Global functions
// ---@return Audio
// -- Global variables
// ---@type string
// ---@type string
// ---@type string
// ---@type string
// ---@type string
// ---@type Audio
export class SourceFacts {
  private constructor() {}
  public static readonly entries: readonly MakerApiEntry[] = [
    {
      source: '.emmylua/Audio.d.lua',
      line: 5,
      kind: 'class',
      owner: '',
      name: 'Audio',
      documentation: '',
      invocation: 'global',
      declaration: 'Audio : Object',
      annotations: [],
    },
    {
      source: '.emmylua/Audio.d.lua',
      line: 6,
      kind: 'field',
      owner: 'Audio',
      name: 'sampleSize',
      documentation: '',
      invocation: 'instance',
      declaration: 'sampleSize integer Bytes per mixed output frame.',
      annotations: [],
    },
    {
      source: '.emmylua/Audio.d.lua',
      line: 7,
      kind: 'field',
      owner: 'Audio',
      name: 'mixRate',
      documentation: '',
      invocation: 'instance',
      declaration: 'mixRate integer Actual output mix rate in Hz.',
      annotations: [],
    },
    {
      source: '.emmylua/Audio.d.lua',
      line: 8,
      kind: 'field',
      owner: 'Audio',
      name: 'interpolation',
      documentation: '',
      invocation: 'instance',
      declaration: 'interpolation boolean Whether source sample interpolation is enabled.',
      annotations: [],
    },
    {
      source: '.emmylua/Audio.d.lua',
      line: 9,
      kind: 'field',
      owner: 'Audio',
      name: 'stereo',
      documentation: '',
      invocation: 'instance',
      declaration: 'stereo boolean Whether the output device is stereo.',
      annotations: [],
    },
    {
      source: '.emmylua/Audio.d.lua',
      line: 10,
      kind: 'field',
      owner: 'Audio',
      name: 'playing',
      documentation: '',
      invocation: 'instance',
      declaration: 'playing boolean Whether the output device is currently mixing.',
      annotations: [],
    },
    {
      source: '.emmylua/Audio.d.lua',
      line: 11,
      kind: 'field',
      owner: 'Audio',
      name: 'initialized',
      documentation: '',
      invocation: 'instance',
      declaration: 'initialized boolean Whether an output device is initialized.',
      annotations: [],
    },
    {
      source: '.emmylua/Audio.d.lua',
      line: 12,
      kind: 'field',
      owner: 'Audio',
      name: 'listener',
      documentation: '',
      invocation: 'instance',
      declaration:
        'listener SoundListener Listener used for SoundSource3D attenuation; SoundSource does not use it.',
      annotations: [],
    },
    {
      source: '.emmylua/Audio.d.lua',
      line: 13,
      kind: 'value',
      owner: '',
      name: 'Audio',
      documentation: '',
      invocation: 'global',
      declaration: 'Audio = {}',
      annotations: [],
    },
    {
      source: '.emmylua/Audio.d.lua',
      line: 21,
      kind: 'function',
      owner: 'Audio',
      name: 'SetMode',
      documentation: 'Initialize the output device and start playback.',
      invocation: 'instance',
      declaration: 'Audio:SetMode(bufferLengthMSec, mixRate, stereo, interpolation) end',
      annotations: [
        '@param bufferLengthMSec integer Requested output buffer length in milliseconds; values below 20 are clamped.',
        '@param mixRate integer Requested mix rate in Hz; the backend clamps it to its supported range.',
        '@param stereo boolean Whether to request stereo output.',
        '@param interpolation? boolean Whether sound samples use interpolation during mixing.',
        '@return boolean # true when the device was initialized and playback started.',
      ],
    },
    {
      source: '.emmylua/Audio.d.lua',
      line: 25,
      kind: 'function',
      owner: 'Audio',
      name: 'Play',
      documentation:
        'Start mixing to an initialized output device. Calling this repeatedly is harmless.',
      invocation: 'instance',
      declaration: 'Audio:Play() end',
      annotations: ['@return boolean # false when SetMode has not initialized an output device.'],
    },
    {
      source: '.emmylua/Audio.d.lua',
      line: 29,
      kind: 'function',
      owner: 'Audio',
      name: 'Stop',
      documentation: 'Stop mixing without releasing the initialized output device.',
      invocation: 'instance',
      declaration: 'Audio:Stop() end',
      annotations: ['@return nil'],
    },
    {
      source: '.emmylua/Audio.d.lua',
      line: 36,
      kind: 'function',
      owner: 'Audio',
      name: 'SetMasterGain',
      documentation:
        'Set the linear master gain for a sound type. Values are clamped to [0, 1].\nUse SOUND_MASTER, SOUND_EFFECT, SOUND_AMBIENT, SOUND_VOICE, or SOUND_MUSIC.',
      invocation: 'instance',
      declaration: 'Audio:SetMasterGain(type, gain) end',
      annotations: ['@param type string', '@param gain number', '@return nil'],
    },
    {
      source: '.emmylua/Audio.d.lua',
      line: 41,
      kind: 'function',
      owner: 'Audio',
      name: 'PauseSoundType',
      documentation:
        'Pause all sound sources whose sound type matches type. This does not stop the output device.',
      invocation: 'instance',
      declaration: 'Audio:PauseSoundType(type) end',
      annotations: ['@param type string', '@return nil'],
    },
    {
      source: '.emmylua/Audio.d.lua',
      line: 46,
      kind: 'function',
      owner: 'Audio',
      name: 'ResumeSoundType',
      documentation: 'Resume sound sources whose sound type matches type.',
      invocation: 'instance',
      declaration: 'Audio:ResumeSoundType(type) end',
      annotations: ['@param type string', '@return nil'],
    },
    {
      source: '.emmylua/Audio.d.lua',
      line: 50,
      kind: 'function',
      owner: 'Audio',
      name: 'ResumeAll',
      documentation:
        'Clear all sound-type pauses. This does not unlock a browser AudioContext or start a stopped device.',
      invocation: 'instance',
      declaration: 'Audio:ResumeAll() end',
      annotations: ['@return nil'],
    },
    {
      source: '.emmylua/Audio.d.lua',
      line: 56,
      kind: 'function',
      owner: 'Audio',
      name: 'SetListener',
      documentation:
        'Set the listener used by SoundSource3D. SoundSource is non-positional and does not use the listener.\nThe listener must be sceneless or belong to the same scene as a SoundSource3D to avoid full attenuation.',
      invocation: 'instance',
      declaration: 'Audio:SetListener(listener) end',
      annotations: ['@param listener SoundListener', '@return nil'],
    },
    {
      source: '.emmylua/Audio.d.lua',
      line: 61,
      kind: 'function',
      owner: 'Audio',
      name: 'StopSound',
      documentation: 'Stop every registered source currently playing the specified sound resource.',
      invocation: 'instance',
      declaration: 'Audio:StopSound(sound) end',
      annotations: ['@param sound Sound', '@return nil'],
    },
    {
      source: '.emmylua/Audio.d.lua',
      line: 70,
      kind: 'function',
      owner: 'Audio',
      name: 'SetBusOutput',
      documentation:
        'Set the bus a mixer bus outputs to. A bus is a sound type (SoundSource:SetSoundType, custom names allowed);\nevery bus outputs to "Master" by default and "Master" outputs to the device. An empty target means no direct\noutput, so the bus only feeds its sends. Returns false (and logs an error) for "Master" as the bus and for routes\nthat form a cycle. Applies from the next mixing fragment.',
      invocation: 'instance',
      declaration: 'Audio:SetBusOutput(bus, target) end',
      annotations: ['@param bus string', '@param target string', '@return boolean'],
    },
    {
      source: '.emmylua/Audio.d.lua',
      line: 75,
      kind: 'function',
      owner: 'Audio',
      name: 'GetBusOutput',
      documentation: 'Return the bus a mixer bus outputs to; empty for none and for "Master".',
      invocation: 'instance',
      declaration: 'Audio:GetBusOutput(bus) end',
      annotations: ['@param bus string', '@return string'],
    },
    {
      source: '.emmylua/Audio.d.lua',
      line: 82,
      kind: 'function',
      owner: 'Audio',
      name: 'AddBusEffect',
      documentation:
        'Append an effect to the chain of a mixer bus ("Master" included). The chain runs in order on the sum of the\nbus\'s sources and of the buses routed into it. Returns false if the effect is already on a bus.',
      invocation: 'instance',
      declaration: 'Audio:AddBusEffect(bus, effect) end',
      annotations: ['@param bus string', '@param effect AudioEffect', '@return boolean'],
    },
    {
      source: '.emmylua/Audio.d.lua',
      line: 88,
      kind: 'function',
      owner: 'Audio',
      name: 'RemoveBusEffect',
      documentation:
        'Remove an effect from the chain of a mixer bus. Returns false if it is not on that bus.',
      invocation: 'instance',
      declaration: 'Audio:RemoveBusEffect(bus, effect) end',
      annotations: ['@param bus string', '@param effect AudioEffect', '@return boolean'],
    },
    {
      source: '.emmylua/Audio.d.lua',
      line: 93,
      kind: 'function',
      owner: 'Audio',
      name: 'ClearBusEffects',
      documentation: 'Remove all effects from the chain of a mixer bus.',
      invocation: 'instance',
      declaration: 'Audio:ClearBusEffects(bus) end',
      annotations: ['@param bus string', '@return nil'],
    },
    {
      source: '.emmylua/Audio.d.lua',
      line: 98,
      kind: 'function',
      owner: 'Audio',
      name: 'GetNumBusEffects',
      documentation: 'Return the number of effects on a mixer bus.',
      invocation: 'instance',
      declaration: 'Audio:GetNumBusEffects(bus) end',
      annotations: ['@param bus string', '@return integer'],
    },
    {
      source: '.emmylua/Audio.d.lua',
      line: 104,
      kind: 'function',
      owner: 'Audio',
      name: 'GetBusEffect',
      documentation: 'Return an effect of a mixer bus by index (from 0) as its own class, or nil.',
      invocation: 'instance',
      declaration: 'Audio:GetBusEffect(bus, index) end',
      annotations: ['@param bus string', '@param index integer', '@return AudioEffect|nil'],
    },
    {
      source: '.emmylua/Audio.d.lua',
      line: 113,
      kind: 'function',
      owner: 'Audio',
      name: 'SetBusSend',
      documentation:
        'Send a mixer bus, after its effects, to another bus with a gain of 0 or more (0 removes the send), in addition\nto its output; for example to feed a reverb bus. Changing the gain of an existing send is cheap enough for every\nframe and ramps over 128 frames. Returns false for "Master" as the bus and for routes that form a cycle.',
      invocation: 'instance',
      declaration: 'Audio:SetBusSend(bus, target, gain) end',
      annotations: [
        '@param bus string',
        '@param target string',
        '@param gain number',
        '@return boolean',
      ],
    },
    {
      source: '.emmylua/Audio.d.lua',
      line: 119,
      kind: 'function',
      owner: 'Audio',
      name: 'GetBusSend',
      documentation: 'Return the gain of a send between mixer buses, 0 if none.',
      invocation: 'instance',
      declaration: 'Audio:GetBusSend(bus, target) end',
      annotations: ['@param bus string', '@param target string', '@return number'],
    },
    {
      source: '.emmylua/Audio.d.lua',
      line: 123,
      kind: 'function',
      owner: 'Audio',
      name: 'GetSampleSize',
      documentation:
        'Return bytes per mixed output frame (typically 2 for mono or 4 for stereo 16-bit output).',
      invocation: 'instance',
      declaration: 'Audio:GetSampleSize() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/Audio.d.lua',
      line: 127,
      kind: 'function',
      owner: 'Audio',
      name: 'GetMixRate',
      documentation: 'Return the actual output mix rate selected by the backend, in Hz.',
      invocation: 'instance',
      declaration: 'Audio:GetMixRate() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/Audio.d.lua',
      line: 131,
      kind: 'function',
      owner: 'Audio',
      name: 'GetInterpolation',
      documentation: 'Return whether sample interpolation is enabled for source mixing.',
      invocation: 'instance',
      declaration: 'Audio:GetInterpolation() end',
      annotations: ['@return boolean'],
    },
    {
      source: '.emmylua/Audio.d.lua',
      line: 135,
      kind: 'function',
      owner: 'Audio',
      name: 'IsStereo',
      documentation: 'Return whether the initialized output device has two channels.',
      invocation: 'instance',
      declaration: 'Audio:IsStereo() end',
      annotations: ['@return boolean'],
    },
    {
      source: '.emmylua/Audio.d.lua',
      line: 139,
      kind: 'function',
      owner: 'Audio',
      name: 'IsPlaying',
      documentation:
        'Return whether the output device is currently mixing. This is not a browser AudioContext state query.',
      invocation: 'instance',
      declaration: 'Audio:IsPlaying() end',
      annotations: ['@return boolean'],
    },
    {
      source: '.emmylua/Audio.d.lua',
      line: 143,
      kind: 'function',
      owner: 'Audio',
      name: 'IsInitialized',
      documentation:
        'Return whether an output device is initialized. An initialized device may still be stopped or suspended by the host.',
      invocation: 'instance',
      declaration: 'Audio:IsInitialized() end',
      annotations: ['@return boolean'],
    },
    {
      source: '.emmylua/Audio.d.lua',
      line: 148,
      kind: 'function',
      owner: 'Audio',
      name: 'HasMasterGain',
      documentation: 'Return whether an explicit master gain entry exists for the sound type.',
      invocation: 'instance',
      declaration: 'Audio:HasMasterGain(type) end',
      annotations: ['@param type string', '@return boolean'],
    },
    {
      source: '.emmylua/Audio.d.lua',
      line: 153,
      kind: 'function',
      owner: 'Audio',
      name: 'GetMasterGain',
      documentation:
        'Return the explicit gain for a sound type. Unknown types return 1; source mixing separately applies SOUND_MASTER.',
      invocation: 'instance',
      declaration: 'Audio:GetMasterGain(type) end',
      annotations: ['@param type string', '@return number'],
    },
    {
      source: '.emmylua/Audio.d.lua',
      line: 158,
      kind: 'function',
      owner: 'Audio',
      name: 'IsSoundTypePaused',
      documentation: 'Return whether the sound type is currently paused.',
      invocation: 'instance',
      declaration: 'Audio:IsSoundTypePaused(type) end',
      annotations: ['@param type string', '@return boolean'],
    },
    {
      source: '.emmylua/Audio.d.lua',
      line: 162,
      kind: 'function',
      owner: 'Audio',
      name: 'GetListener',
      documentation: 'Return the listener used by SoundSource3D, or nil when none is assigned.',
      invocation: 'instance',
      declaration: 'Audio:GetListener() end',
      annotations: ['@return SoundListener'],
    },
    {
      source: '.emmylua/Audio.d.lua',
      line: 166,
      kind: 'function',
      owner: 'Audio',
      name: 'GetSoundSources',
      documentation: 'Return all sound sources registered with this audio subsystem.',
      invocation: 'instance',
      declaration: 'Audio:GetSoundSources() end',
      annotations: ['@return SoundSource[]'],
    },
    {
      source: '.emmylua/Audio.d.lua',
      line: 173,
      kind: 'function',
      owner: '',
      name: 'GetAudio',
      documentation: '',
      invocation: 'global',
      declaration: 'GetAudio() end',
      annotations: ['@return Audio'],
    },
    {
      source: '.emmylua/Audio.d.lua',
      line: 177,
      kind: 'value',
      owner: '',
      name: 'SOUND_MASTER',
      documentation: '',
      invocation: 'global',
      declaration: 'SOUND_MASTER = nil',
      annotations: ['@type string'],
    },
    {
      source: '.emmylua/Audio.d.lua',
      line: 179,
      kind: 'value',
      owner: '',
      name: 'SOUND_EFFECT',
      documentation: '',
      invocation: 'global',
      declaration: 'SOUND_EFFECT = nil',
      annotations: ['@type string'],
    },
    {
      source: '.emmylua/Audio.d.lua',
      line: 181,
      kind: 'value',
      owner: '',
      name: 'SOUND_AMBIENT',
      documentation: '',
      invocation: 'global',
      declaration: 'SOUND_AMBIENT = nil',
      annotations: ['@type string'],
    },
    {
      source: '.emmylua/Audio.d.lua',
      line: 183,
      kind: 'value',
      owner: '',
      name: 'SOUND_VOICE',
      documentation: '',
      invocation: 'global',
      declaration: 'SOUND_VOICE = nil',
      annotations: ['@type string'],
    },
    {
      source: '.emmylua/Audio.d.lua',
      line: 185,
      kind: 'value',
      owner: '',
      name: 'SOUND_MUSIC',
      documentation: '',
      invocation: 'global',
      declaration: 'SOUND_MUSIC = nil',
      annotations: ['@type string'],
    },
    {
      source: '.emmylua/Audio.d.lua',
      line: 187,
      kind: 'value',
      owner: '',
      name: 'audio',
      documentation: '',
      invocation: 'global',
      declaration: 'audio = nil',
      annotations: ['@type Audio'],
    },
  ]
}
