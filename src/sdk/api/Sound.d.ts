/** @noSelf */
declare module 'maker/internal' {
  interface Sound extends Omit<
    ResourceWithMetadata,
    | 'length'
    | 'dataSize'
    | 'sampleSize'
    | 'frequency'
    | 'intFrequency'
    | 'looped'
    | 'sixteenBit'
    | 'stereo'
    | 'compressed'
    | 'LoadRaw'
    | 'LoadRaw'
    | 'LoadWav'
    | 'LoadWav'
    | 'LoadOggVorbis'
    | 'LoadOggVorbis'
    | 'LoadMp3'
    | 'LoadMp3'
    | 'SetSize'
    | 'SetFormat'
    | 'SetLooped'
    | 'SetLoop'
    | 'FixInterpolation'
    | 'GetLength'
    | 'GetDataSize'
    | 'GetSampleSize'
    | 'GetFrequency'
    | 'GetIntFrequency'
    | 'IsLooped'
    | 'IsSixteenBit'
    | 'IsStereo'
    | 'IsCompressed'
  > {
    /** Length in seconds. */
    length: number
    /** Raw data size in bytes. */
    dataSize: number
    /** Bytes per interleaved sample frame. */
    sampleSize: number
    /** Default sample rate in Hz as a float. */
    frequency: number
    /** Default sample rate in Hz as an integer. */
    intFrequency: number
    /** Whether playback loops. */
    looped: boolean
    /** Whether samples use 16-bit encoding. */
    sixteenBit: boolean
    /** Whether samples have two interleaved channels. */
    stereo: boolean
    /** Whether the resource is compressed. */
    compressed: boolean
    /** Load raw bytes. Raw data keeps the Sound object's current format; call SetFormat explicitly because raw bytes do not carry format metadata. */
    LoadRaw(source: Deserializer): boolean
    /** Load raw bytes from a file path using the Sound object's current format; call SetFormat explicitly. */
    LoadRaw(fileName: string): boolean
    /** Load an uncompressed WAV resource and read its format from the file header. */
    LoadWav(source: Deserializer): boolean
    /** Load WAV data from a file path. */
    LoadWav(fileName: string): boolean
    /** Load Ogg Vorbis data. Decoding is performed while the sound is played. */
    LoadOggVorbis(source: Deserializer): boolean
    /** Load Ogg Vorbis data from a file path. */
    LoadOggVorbis(fileName: string): boolean
    /** Load MP3 data. Decoding is performed while the sound is played. */
    LoadMp3(source: Deserializer): boolean
    /** Load MP3 data from a file path. */
    LoadMp3(fileName: string): boolean
    /** Allocate uncompressed sound data. This resets the sound to one-shot raw data. */
    SetSize(dataSize: number): LuaMultiReturn<[undefined]>
    /**
     * Set uncompressed sound data format.
     * @param frequency - Sample rate in Hz
     * @param sixteenBit - Whether samples use 16-bit encoding
     * @param stereo - Whether samples have two channels
     */
    SetFormat(frequency: number, sixteenBit: boolean, stereo: boolean): LuaMultiReturn<[undefined]>
    /** Enable or disable looping. Enabling uses the entire sound as the loop range. */
    SetLooped(enable: boolean): LuaMultiReturn<[undefined]>
    /**
     * Set the loop range for uncompressed data. Offsets are bytes and are aligned to sample boundaries.
     * For compressed data, the range is not used; the decoded stream is either looped or not.
     */
    SetLoop(repeatOffset: number, endOffset: number): LuaMultiReturn<[undefined]>
    /** Rebuild interpolation safety samples after modifying raw data or loop boundaries. */
    FixInterpolation(): LuaMultiReturn<[undefined]>
    /** Return the sound length in seconds. */
    GetLength(): number
    /** Return the raw data size in bytes. */
    GetDataSize(): number
    /** Return bytes per interleaved sample frame (1 or 2 bytes per channel sample, multiplied by channel count). */
    GetSampleSize(): number
    /**
     * Return the sound resource's default sample rate without changing it.
     * @returns sample rate in Hz
     */
    GetFrequency(): number
    /**
     * Return the sound resource's default sample rate as an integer without changing it.
     * @returns sample rate in Hz
     */
    GetIntFrequency(): number
    /** Return whether playback loops. */
    IsLooped(): boolean
    /** Return whether samples use 16-bit encoding. */
    IsSixteenBit(): boolean
    /** Return whether samples have two interleaved channels. */
    IsStereo(): boolean
    /** Return whether the resource is compressed and decoded through a streaming decoder. */
    IsCompressed(): boolean
  }
  const Sound: {
    (): Sound
    /** @noSelf */
    'new'(): Sound
  }
}
