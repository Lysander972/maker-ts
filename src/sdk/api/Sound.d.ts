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
    length: number
    dataSize: number
    sampleSize: number
    frequency: number
    intFrequency: number
    looped: boolean
    sixteenBit: boolean
    stereo: boolean
    compressed: boolean
    LoadRaw(source: Deserializer): boolean
    LoadRaw(fileName: string): boolean
    LoadWav(source: Deserializer): boolean
    LoadWav(fileName: string): boolean
    LoadOggVorbis(source: Deserializer): boolean
    LoadOggVorbis(fileName: string): boolean
    LoadMp3(source: Deserializer): boolean
    LoadMp3(fileName: string): boolean
    SetSize(dataSize: number): LuaMultiReturn<[undefined]>
    SetFormat(frequency: number, sixteenBit: boolean, stereo: boolean): LuaMultiReturn<[undefined]>
    SetLooped(enable: boolean): LuaMultiReturn<[undefined]>
    SetLoop(repeatOffset: number, endOffset: number): LuaMultiReturn<[undefined]>
    FixInterpolation(): LuaMultiReturn<[undefined]>
    GetLength(): number
    GetDataSize(): number
    GetSampleSize(): number
    GetFrequency(): number
    GetIntFrequency(): number
    IsLooped(): boolean
    IsSixteenBit(): boolean
    IsStereo(): boolean
    IsCompressed(): boolean
  }
  const Sound: {
    (): Sound
    /** @noSelf */
    'new'(): Sound
  }
}
