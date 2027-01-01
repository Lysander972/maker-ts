/** @noSelf */
declare module 'maker/internal' {
  interface Audio extends Omit<
    Object,
    | 'sampleSize'
    | 'mixRate'
    | 'interpolation'
    | 'stereo'
    | 'playing'
    | 'initialized'
    | 'listener'
    | 'SetMode'
    | 'Play'
    | 'Stop'
    | 'SetMasterGain'
    | 'PauseSoundType'
    | 'ResumeSoundType'
    | 'ResumeAll'
    | 'SetListener'
    | 'StopSound'
    | 'SetBusOutput'
    | 'GetBusOutput'
    | 'AddBusEffect'
    | 'RemoveBusEffect'
    | 'ClearBusEffects'
    | 'GetNumBusEffects'
    | 'GetBusEffect'
    | 'SetBusSend'
    | 'GetBusSend'
    | 'GetSampleSize'
    | 'GetMixRate'
    | 'GetInterpolation'
    | 'IsStereo'
    | 'IsPlaying'
    | 'IsInitialized'
    | 'HasMasterGain'
    | 'GetMasterGain'
    | 'IsSoundTypePaused'
    | 'GetListener'
    | 'GetSoundSources'
  > {
    /** Bytes per mixed output frame. */
    sampleSize: number
    /** Actual output mix rate in Hz. */
    mixRate: number
    /** Whether source sample interpolation is enabled. */
    interpolation: boolean
    /** Whether the output device is stereo. */
    stereo: boolean
    /** Whether the output device is currently mixing. */
    playing: boolean
    /** Whether an output device is initialized. */
    initialized: boolean
    /** Listener used for SoundSource3D attenuation; SoundSource does not use it. */
    listener: SoundListener
    /**
     * Initialize the output device and start playback.
     * @param bufferLengthMSec - Requested output buffer length in milliseconds; values below 20 are clamped.
     * @param mixRate - Requested mix rate in Hz; the backend clamps it to its supported range.
     * @param stereo - Whether to request stereo output.
     * @param interpolation - Whether sound samples use interpolation during mixing.
     * @returns true when the device was initialized and playback started.
     */
    SetMode(
      bufferLengthMSec: number,
      mixRate: number,
      stereo: boolean,
      interpolation?: boolean,
    ): boolean
    /**
     * Start mixing to an initialized output device. Calling this repeatedly is harmless.
     * @returns false when SetMode has not initialized an output device.
     */
    Play(): boolean
    /** Stop mixing without releasing the initialized output device. */
    Stop(): LuaMultiReturn<[undefined]>
    /**
     * Set the linear master gain for a sound type. Values are clamped to [0, 1].
     * Use SOUND_MASTER, SOUND_EFFECT, SOUND_AMBIENT, SOUND_VOICE, or SOUND_MUSIC.
     */
    SetMasterGain(type: string, gain: number): LuaMultiReturn<[undefined]>
    /** Pause all sound sources whose sound type matches type. This does not stop the output device. */
    PauseSoundType(type: string): LuaMultiReturn<[undefined]>
    /** Resume sound sources whose sound type matches type. */
    ResumeSoundType(type: string): LuaMultiReturn<[undefined]>
    /** Clear all sound-type pauses. This does not unlock a browser AudioContext or start a stopped device. */
    ResumeAll(): LuaMultiReturn<[undefined]>
    /**
     * Set the listener used by SoundSource3D. SoundSource is non-positional and does not use the listener.
     * The listener must be sceneless or belong to the same scene as a SoundSource3D to avoid full attenuation.
     */
    SetListener(listener: SoundListener): LuaMultiReturn<[undefined]>
    /** Stop every registered source currently playing the specified sound resource. */
    StopSound(sound: Sound): LuaMultiReturn<[undefined]>
    /**
     * Set the bus a mixer bus outputs to. A bus is a sound type (SoundSource:SetSoundType, custom names allowed);
     * every bus outputs to "Master" by default and "Master" outputs to the device. An empty target means no direct
     * output, so the bus only feeds its sends. Returns false (and logs an error) for "Master" as the bus and for routes
     * that form a cycle. Applies from the next mixing fragment.
     */
    SetBusOutput(bus: string, target: string): boolean
    /** Return the bus a mixer bus outputs to; empty for none and for "Master". */
    GetBusOutput(bus: string): string
    /**
     * Append an effect to the chain of a mixer bus ("Master" included). The chain runs in order on the sum of the
     * bus's sources and of the buses routed into it. Returns false if the effect is already on a bus.
     */
    AddBusEffect(bus: string, effect: AudioEffect): boolean
    /** Remove an effect from the chain of a mixer bus. Returns false if it is not on that bus. */
    RemoveBusEffect(bus: string, effect: AudioEffect): boolean
    /** Remove all effects from the chain of a mixer bus. */
    ClearBusEffects(bus: string): LuaMultiReturn<[undefined]>
    /** Return the number of effects on a mixer bus. */
    GetNumBusEffects(bus: string): number
    /** Return an effect of a mixer bus by index (from 0) as its own class, or nil. */
    GetBusEffect(bus: string, index: number): AudioEffect | undefined
    /**
     * Send a mixer bus, after its effects, to another bus with a gain of 0 or more (0 removes the send), in addition
     * to its output; for example to feed a reverb bus. Changing the gain of an existing send is cheap enough for every
     * frame and ramps over 128 frames. Returns false for "Master" as the bus and for routes that form a cycle.
     */
    SetBusSend(bus: string, target: string, gain: number): boolean
    /** Return the gain of a send between mixer buses, 0 if none. */
    GetBusSend(bus: string, target: string): number
    /** Return bytes per mixed output frame (typically 2 for mono or 4 for stereo 16-bit output). */
    GetSampleSize(): number
    /** Return the actual output mix rate selected by the backend, in Hz. */
    GetMixRate(): number
    /** Return whether sample interpolation is enabled for source mixing. */
    GetInterpolation(): boolean
    /** Return whether the initialized output device has two channels. */
    IsStereo(): boolean
    /** Return whether the output device is currently mixing. This is not a browser AudioContext state query. */
    IsPlaying(): boolean
    /** Return whether an output device is initialized. An initialized device may still be stopped or suspended by the host. */
    IsInitialized(): boolean
    /** Return whether an explicit master gain entry exists for the sound type. */
    HasMasterGain(type: string): boolean
    /** Return the explicit gain for a sound type. Unknown types return 1; source mixing separately applies SOUND_MASTER. */
    GetMasterGain(type: string): number
    /** Return whether the sound type is currently paused. */
    IsSoundTypePaused(type: string): boolean
    /** Return the listener used by SoundSource3D, or nil when none is assigned. */
    GetListener(): SoundListener
    /** Return all sound sources registered with this audio subsystem. */
    GetSoundSources(): ReadonlyArray<SoundSource>
  }
  const Audio: {}
  function GetAudio(): Audio
  const SOUND_MASTER: string
  const SOUND_EFFECT: string
  const SOUND_AMBIENT: string
  const SOUND_VOICE: string
  const SOUND_MUSIC: string
  const audio: Audio
}
