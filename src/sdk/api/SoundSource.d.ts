/** @noSelf */
declare module 'maker/internal' {
  interface SoundSource extends Omit<
    Component,
    | 'sound'
    | 'soundType'
    | 'timePosition'
    | 'frequency'
    | 'gain'
    | 'attenuation'
    | 'panning'
    | 'autoRemoveMode'
    | 'playing'
    | 'fadingIn'
    | 'fadingOut'
    | 'declickEnabled'
    | 'Seek'
    | 'Play'
    | 'Play'
    | 'Play'
    | 'Play'
    | 'PlayInSync'
    | 'Stop'
    | 'StopImmediate'
    | 'SetDeclickEnabled'
    | 'GetDeclickEnabled'
    | 'SetSoundType'
    | 'SetFrequency'
    | 'SetGain'
    | 'SetAttenuation'
    | 'SetPanning'
    | 'SetAutoRemoveMode'
    | 'GetSound'
    | 'GetSoundType'
    | 'GetTimePosition'
    | 'GetFrequency'
    | 'GetGain'
    | 'GetAttenuation'
    | 'GetPanning'
    | 'GetAutoRemoveMode'
    | 'IsPlaying'
    | 'IsFadingIn'
    | 'IsFadingOut'
  > {
    /** Resource currently assigned to the source. */
    sound: Sound | undefined
    /** Sound type used for gain grouping. */
    soundType: string
    /** Playback position in seconds; it advances only while mixing progresses. */
    timePosition: number
    /** Current absolute playback frequency in Hz, not a pitch multiplier. Set 0 before Play(sound) to use the sound's sample rate. */
    frequency: number
    /** Exact linear source gain. 0 is silence and 1 is full source gain. */
    gain: number
    /** Linear attenuation multiplier. 1 is unaltered and 0 is silence. */
    attenuation: number
    /** Stereo panning from -1 (left) to 1 (right); effective for mono sources mixed to stereo output. */
    panning: number
    /** Automatic removal mode after playback completes. */
    autoRemoveMode: AutoRemoveMode
    /** Whether the source is currently playing. This is source state, not device state. */
    playing: boolean
    /** Whether a de-click fade-in is active. */
    fadingIn: boolean
    /** Whether a de-click fade-out is active. */
    fadingOut: boolean
    /** Whether short de-click fades are enabled. */
    declickEnabled: boolean
    /**
     * Seek to a position in seconds. The position wraps modulo the full sound length for all sounds, looped or not.
     * For uncompressed sounds the result is then clamped to the current loop end; it is not wrapped into the SetLoop range.
     */
    Seek(seekTime: number): LuaMultiReturn<[undefined]>
    /**
     * Play a sound. A zero source frequency is initialized from the sound's sample rate; a non-zero source frequency is retained.
     * @param sound - Sound resource to play
     */
    Play(sound: Sound): LuaMultiReturn<[undefined]>
    /**
     * Play a sound at an absolute playback frequency.
     * @param sound - Sound resource to play
     * @param frequency - Playback frequency in Hz, not a pitch multiplier; pass 0 to use the sound's sample rate
     */
    Play(sound: Sound, frequency: number): LuaMultiReturn<[undefined]>
    /**
     * Play a sound at an absolute playback frequency and gain.
     * @param sound - Sound resource to play
     * @param frequency - Playback frequency in Hz, not a pitch multiplier; pass 0 to use the sound's sample rate
     * @param gain - Linear gain where 0 is silence and 1 is full volume
     */
    Play(sound: Sound, frequency: number, gain: number): LuaMultiReturn<[undefined]>
    /**
     * Play a sound at an absolute playback frequency, gain and stereo panning.
     * @param sound - Sound resource to play
     * @param frequency - Playback frequency in Hz, not a pitch multiplier; pass 0 to use the sound's sample rate
     * @param gain - Linear gain where 0 is silence and 1 is full volume
     * @param panning - Stereo panning from -1 (left) to 1 (right); effective for mono sources mixed to stereo output
     */
    Play(
      sound: Sound,
      frequency: number,
      gain: number,
      panning: number,
    ): LuaMultiReturn<[undefined]>
    /**
     * Play a sound from the playback time of another source, atomically with respect to the mixer, so that both stay
     * sample-aligned: start the first layer with Play, the others with PlayInSync(sound, firstSource). Without a playing
     * reference this is Play(sound). The alignment lasts while both play at their sounds' sample rates (no pitch
     * change). Not for streams.
     * @param sound - Sound resource to play
     * @param reference - Source whose playback time to start from
     */
    PlayInSync(sound: Sound, reference: SoundSource): LuaMultiReturn<[undefined]>
    /** Stop with the default short de-click fade. The source remains registered. */
    Stop(): LuaMultiReturn<[undefined]>
    /** Stop immediately without the de-click fade. */
    StopImmediate(): LuaMultiReturn<[undefined]>
    /** Enable or disable the short fade used by Stop and Play. */
    SetDeclickEnabled(enable: boolean): LuaMultiReturn<[undefined]>
    /** Return whether de-click fading is enabled. */
    GetDeclickEnabled(): boolean
    /**
     * Set the sound type used for per-type and master gain control.
     * Use SOUND_EFFECT, SOUND_AMBIENT, SOUND_VOICE, or SOUND_MUSIC; SOUND_MASTER is reserved.
     */
    SetSoundType(type: string): LuaMultiReturn<[undefined]>
    /**
     * Set the absolute playback frequency. This changes the SoundSource, not the Sound resource.
     * @param frequency - Playback frequency in Hz, not a pitch multiplier; 0 is resolved by the next Play(Sound*) call
     */
    SetFrequency(frequency: number): LuaMultiReturn<[undefined]>
    /** Set the exact linear source gain. 0 is silence and 1 is full source gain. */
    SetGain(gain: number): LuaMultiReturn<[undefined]>
    /**
     * Set a linear attenuation multiplier. 1 is unaltered and 0 is silence.
     * SoundSource is already non-positional; do not use 0 to disable 3D behavior.
     */
    SetAttenuation(attenuation: number): LuaMultiReturn<[undefined]>
    /**
     * Set stereo panning: -1 is full left, 0 is center, and 1 is full right.
     * It affects mono sources mixed to stereo output; stereo sources and mono output ignore it.
     */
    SetPanning(panning: number): LuaMultiReturn<[undefined]>
    /** Set automatic removal after playback completes. */
    SetAutoRemoveMode(mode: AutoRemoveMode): LuaMultiReturn<[undefined]>
    /** Return the resource currently assigned to the source. */
    GetSound(): Sound | undefined
    /** Return the source sound type. */
    GetSoundType(): string
    /** Return the current playback position in seconds. It advances when the mixer processes the source. */
    GetTimePosition(): number
    /**
     * Return the current absolute playback frequency of this SoundSource.
     * @returns playback frequency in Hz
     */
    GetFrequency(): number
    /** Return the linear source gain. */
    GetGain(): number
    /** Return the linear attenuation multiplier. */
    GetAttenuation(): number
    /** Return stereo panning. It is effective only for mono sources mixed to stereo output. */
    GetPanning(): number
    /** Return the automatic removal mode. */
    GetAutoRemoveMode(): AutoRemoveMode
    /** Return whether is playing. Returns true during fade-in, false during fade-out. */
    IsPlaying(): boolean
    /** Return whether a fade-in is in progress. */
    IsFadingIn(): boolean
    /** Return whether a fade-out is in progress. */
    IsFadingOut(): boolean
  }
  const SoundSource: {}
}
