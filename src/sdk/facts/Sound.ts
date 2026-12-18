import type { MakerApiEntry } from '../MakerApiFacts.ts'
// ---@meta
// --- Auto-generated from Audio/Sound
// ---@class Sound : ResourceWithMetadata
// ---@overload fun(): Sound
// ---@field length number Length in seconds.
// ---@field dataSize integer Raw data size in bytes.
// ---@field sampleSize integer Bytes per interleaved sample frame.
// ---@field frequency number Default sample rate in Hz as a float.
// ---@field intFrequency integer Default sample rate in Hz as an integer.
// ---@field looped boolean Whether playback loops.
// ---@field sixteenBit boolean Whether samples use 16-bit encoding.
// ---@field stereo boolean Whether samples have two interleaved channels.
// ---@field compressed boolean Whether the resource is compressed.
// ---@return Sound
// --- Load raw bytes. Raw data keeps the Sound object's current format; call SetFormat explicitly because raw bytes do not carry format metadata.
// ---@param source Deserializer
// ---@return boolean
// --- Load raw bytes from a file path using the Sound object's current format; call SetFormat explicitly.
// ---@param fileName string
// ---@return boolean
// --- Load an uncompressed WAV resource and read its format from the file header.
// ---@param source Deserializer
// ---@return boolean
// --- Load WAV data from a file path.
// ---@param fileName string
// ---@return boolean
// --- Load Ogg Vorbis data. Decoding is performed while the sound is played.
// ---@param source Deserializer
// ---@return boolean
// --- Load Ogg Vorbis data from a file path.
// ---@param fileName string
// ---@return boolean
// --- Load MP3 data. Decoding is performed while the sound is played.
// ---@param source Deserializer
// ---@return boolean
// --- Load MP3 data from a file path.
// ---@param fileName string
// ---@return boolean
// --- Allocate uncompressed sound data. This resets the sound to one-shot raw data.
// ---@param dataSize integer
// ---@return nil
// -- Method SetData is not supported (uses void* pointer)
// --- Set uncompressed sound data format.
// ---@param frequency integer Sample rate in Hz
// ---@param sixteenBit boolean Whether samples use 16-bit encoding
// ---@param stereo boolean Whether samples have two channels
// ---@return nil
// --- Enable or disable looping. Enabling uses the entire sound as the loop range.
// ---@param enable boolean
// ---@return nil
// --- Set the loop range for uncompressed data. Offsets are bytes and are aligned to sample boundaries.
// --- For compressed data, the range is not used; the decoded stream is either looped or not.
// ---@param repeatOffset integer
// ---@param endOffset integer
// ---@return nil
// --- Rebuild interpolation safety samples after modifying raw data or loop boundaries.
// ---@return nil
// --- Return the sound length in seconds.
// ---@return number
// --- Return the raw data size in bytes.
// ---@return integer
// --- Return bytes per interleaved sample frame (1 or 2 bytes per channel sample, multiplied by channel count).
// ---@return integer
// --- Return the sound resource's default sample rate without changing it.
// ---@return number # sample rate in Hz
// --- Return the sound resource's default sample rate as an integer without changing it.
// ---@return integer # sample rate in Hz
// --- Return whether playback loops.
// ---@return boolean
// --- Return whether samples use 16-bit encoding.
// ---@return boolean
// --- Return whether samples have two interleaved channels.
// ---@return boolean
// --- Return whether the resource is compressed and decoded through a streaming decoder.
// ---@return boolean
export class SourceFacts {
  private constructor() {}
  public static readonly entries: readonly MakerApiEntry[] = [
    {
      source: '.emmylua/Sound.d.lua',
      line: 5,
      kind: 'class',
      owner: '',
      name: 'Sound',
      documentation: '',
      invocation: 'global',
      declaration: 'Sound : ResourceWithMetadata',
      annotations: [],
    },
    {
      source: '.emmylua/Sound.d.lua',
      line: 7,
      kind: 'field',
      owner: 'Sound',
      name: 'length',
      documentation: '',
      invocation: 'instance',
      declaration: 'length number Length in seconds.',
      annotations: [],
    },
    {
      source: '.emmylua/Sound.d.lua',
      line: 8,
      kind: 'field',
      owner: 'Sound',
      name: 'dataSize',
      documentation: '',
      invocation: 'instance',
      declaration: 'dataSize integer Raw data size in bytes.',
      annotations: [],
    },
    {
      source: '.emmylua/Sound.d.lua',
      line: 9,
      kind: 'field',
      owner: 'Sound',
      name: 'sampleSize',
      documentation: '',
      invocation: 'instance',
      declaration: 'sampleSize integer Bytes per interleaved sample frame.',
      annotations: [],
    },
    {
      source: '.emmylua/Sound.d.lua',
      line: 10,
      kind: 'field',
      owner: 'Sound',
      name: 'frequency',
      documentation: '',
      invocation: 'instance',
      declaration: 'frequency number Default sample rate in Hz as a float.',
      annotations: [],
    },
    {
      source: '.emmylua/Sound.d.lua',
      line: 11,
      kind: 'field',
      owner: 'Sound',
      name: 'intFrequency',
      documentation: '',
      invocation: 'instance',
      declaration: 'intFrequency integer Default sample rate in Hz as an integer.',
      annotations: [],
    },
    {
      source: '.emmylua/Sound.d.lua',
      line: 12,
      kind: 'field',
      owner: 'Sound',
      name: 'looped',
      documentation: '',
      invocation: 'instance',
      declaration: 'looped boolean Whether playback loops.',
      annotations: [],
    },
    {
      source: '.emmylua/Sound.d.lua',
      line: 13,
      kind: 'field',
      owner: 'Sound',
      name: 'sixteenBit',
      documentation: '',
      invocation: 'instance',
      declaration: 'sixteenBit boolean Whether samples use 16-bit encoding.',
      annotations: [],
    },
    {
      source: '.emmylua/Sound.d.lua',
      line: 14,
      kind: 'field',
      owner: 'Sound',
      name: 'stereo',
      documentation: '',
      invocation: 'instance',
      declaration: 'stereo boolean Whether samples have two interleaved channels.',
      annotations: [],
    },
    {
      source: '.emmylua/Sound.d.lua',
      line: 15,
      kind: 'field',
      owner: 'Sound',
      name: 'compressed',
      documentation: '',
      invocation: 'instance',
      declaration: 'compressed boolean Whether the resource is compressed.',
      annotations: [],
    },
    {
      source: '.emmylua/Sound.d.lua',
      line: 16,
      kind: 'value',
      owner: '',
      name: 'Sound',
      documentation: '',
      invocation: 'global',
      declaration: 'Sound = {}',
      annotations: ['@overload fun(): Sound'],
    },
    {
      source: '.emmylua/Sound.d.lua',
      line: 19,
      kind: 'function',
      owner: 'Sound',
      name: 'new',
      documentation: '',
      invocation: 'static',
      declaration: 'Sound.new() end',
      annotations: ['@return Sound'],
    },
    {
      source: '.emmylua/Sound.d.lua',
      line: 24,
      kind: 'function',
      owner: 'Sound',
      name: 'LoadRaw',
      documentation:
        "Load raw bytes. Raw data keeps the Sound object's current format; call SetFormat explicitly because raw bytes do not carry format metadata.",
      invocation: 'instance',
      declaration: 'Sound:LoadRaw(source) end',
      annotations: ['@param source Deserializer', '@return boolean'],
    },
    {
      source: '.emmylua/Sound.d.lua',
      line: 29,
      kind: 'function',
      owner: 'Sound',
      name: 'LoadRaw',
      documentation:
        "Load raw bytes from a file path using the Sound object's current format; call SetFormat explicitly.",
      invocation: 'instance',
      declaration: 'Sound:LoadRaw(fileName) end',
      annotations: ['@param fileName string', '@return boolean'],
    },
    {
      source: '.emmylua/Sound.d.lua',
      line: 34,
      kind: 'function',
      owner: 'Sound',
      name: 'LoadWav',
      documentation: 'Load an uncompressed WAV resource and read its format from the file header.',
      invocation: 'instance',
      declaration: 'Sound:LoadWav(source) end',
      annotations: ['@param source Deserializer', '@return boolean'],
    },
    {
      source: '.emmylua/Sound.d.lua',
      line: 39,
      kind: 'function',
      owner: 'Sound',
      name: 'LoadWav',
      documentation: 'Load WAV data from a file path.',
      invocation: 'instance',
      declaration: 'Sound:LoadWav(fileName) end',
      annotations: ['@param fileName string', '@return boolean'],
    },
    {
      source: '.emmylua/Sound.d.lua',
      line: 44,
      kind: 'function',
      owner: 'Sound',
      name: 'LoadOggVorbis',
      documentation: 'Load Ogg Vorbis data. Decoding is performed while the sound is played.',
      invocation: 'instance',
      declaration: 'Sound:LoadOggVorbis(source) end',
      annotations: ['@param source Deserializer', '@return boolean'],
    },
    {
      source: '.emmylua/Sound.d.lua',
      line: 49,
      kind: 'function',
      owner: 'Sound',
      name: 'LoadOggVorbis',
      documentation: 'Load Ogg Vorbis data from a file path.',
      invocation: 'instance',
      declaration: 'Sound:LoadOggVorbis(fileName) end',
      annotations: ['@param fileName string', '@return boolean'],
    },
    {
      source: '.emmylua/Sound.d.lua',
      line: 54,
      kind: 'function',
      owner: 'Sound',
      name: 'LoadMp3',
      documentation: 'Load MP3 data. Decoding is performed while the sound is played.',
      invocation: 'instance',
      declaration: 'Sound:LoadMp3(source) end',
      annotations: ['@param source Deserializer', '@return boolean'],
    },
    {
      source: '.emmylua/Sound.d.lua',
      line: 59,
      kind: 'function',
      owner: 'Sound',
      name: 'LoadMp3',
      documentation: 'Load MP3 data from a file path.',
      invocation: 'instance',
      declaration: 'Sound:LoadMp3(fileName) end',
      annotations: ['@param fileName string', '@return boolean'],
    },
    {
      source: '.emmylua/Sound.d.lua',
      line: 64,
      kind: 'function',
      owner: 'Sound',
      name: 'SetSize',
      documentation:
        'Allocate uncompressed sound data. This resets the sound to one-shot raw data.',
      invocation: 'instance',
      declaration: 'Sound:SetSize(dataSize) end',
      annotations: ['@param dataSize integer', '@return nil'],
    },
    {
      source: '.emmylua/Sound.d.lua',
      line: 73,
      kind: 'function',
      owner: 'Sound',
      name: 'SetFormat',
      documentation: 'Set uncompressed sound data format.',
      invocation: 'instance',
      declaration: 'Sound:SetFormat(frequency, sixteenBit, stereo) end',
      annotations: [
        '@param frequency integer Sample rate in Hz',
        '@param sixteenBit boolean Whether samples use 16-bit encoding',
        '@param stereo boolean Whether samples have two channels',
        '@return nil',
      ],
    },
    {
      source: '.emmylua/Sound.d.lua',
      line: 78,
      kind: 'function',
      owner: 'Sound',
      name: 'SetLooped',
      documentation: 'Enable or disable looping. Enabling uses the entire sound as the loop range.',
      invocation: 'instance',
      declaration: 'Sound:SetLooped(enable) end',
      annotations: ['@param enable boolean', '@return nil'],
    },
    {
      source: '.emmylua/Sound.d.lua',
      line: 85,
      kind: 'function',
      owner: 'Sound',
      name: 'SetLoop',
      documentation:
        'Set the loop range for uncompressed data. Offsets are bytes and are aligned to sample boundaries.\nFor compressed data, the range is not used; the decoded stream is either looped or not.',
      invocation: 'instance',
      declaration: 'Sound:SetLoop(repeatOffset, endOffset) end',
      annotations: ['@param repeatOffset integer', '@param endOffset integer', '@return nil'],
    },
    {
      source: '.emmylua/Sound.d.lua',
      line: 89,
      kind: 'function',
      owner: 'Sound',
      name: 'FixInterpolation',
      documentation:
        'Rebuild interpolation safety samples after modifying raw data or loop boundaries.',
      invocation: 'instance',
      declaration: 'Sound:FixInterpolation() end',
      annotations: ['@return nil'],
    },
    {
      source: '.emmylua/Sound.d.lua',
      line: 93,
      kind: 'function',
      owner: 'Sound',
      name: 'GetLength',
      documentation: 'Return the sound length in seconds.',
      invocation: 'instance',
      declaration: 'Sound:GetLength() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/Sound.d.lua',
      line: 97,
      kind: 'function',
      owner: 'Sound',
      name: 'GetDataSize',
      documentation: 'Return the raw data size in bytes.',
      invocation: 'instance',
      declaration: 'Sound:GetDataSize() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/Sound.d.lua',
      line: 101,
      kind: 'function',
      owner: 'Sound',
      name: 'GetSampleSize',
      documentation:
        'Return bytes per interleaved sample frame (1 or 2 bytes per channel sample, multiplied by channel count).',
      invocation: 'instance',
      declaration: 'Sound:GetSampleSize() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/Sound.d.lua',
      line: 105,
      kind: 'function',
      owner: 'Sound',
      name: 'GetFrequency',
      documentation: "Return the sound resource's default sample rate without changing it.",
      invocation: 'instance',
      declaration: 'Sound:GetFrequency() end',
      annotations: ['@return number # sample rate in Hz'],
    },
    {
      source: '.emmylua/Sound.d.lua',
      line: 109,
      kind: 'function',
      owner: 'Sound',
      name: 'GetIntFrequency',
      documentation:
        "Return the sound resource's default sample rate as an integer without changing it.",
      invocation: 'instance',
      declaration: 'Sound:GetIntFrequency() end',
      annotations: ['@return integer # sample rate in Hz'],
    },
    {
      source: '.emmylua/Sound.d.lua',
      line: 113,
      kind: 'function',
      owner: 'Sound',
      name: 'IsLooped',
      documentation: 'Return whether playback loops.',
      invocation: 'instance',
      declaration: 'Sound:IsLooped() end',
      annotations: ['@return boolean'],
    },
    {
      source: '.emmylua/Sound.d.lua',
      line: 117,
      kind: 'function',
      owner: 'Sound',
      name: 'IsSixteenBit',
      documentation: 'Return whether samples use 16-bit encoding.',
      invocation: 'instance',
      declaration: 'Sound:IsSixteenBit() end',
      annotations: ['@return boolean'],
    },
    {
      source: '.emmylua/Sound.d.lua',
      line: 121,
      kind: 'function',
      owner: 'Sound',
      name: 'IsStereo',
      documentation: 'Return whether samples have two interleaved channels.',
      invocation: 'instance',
      declaration: 'Sound:IsStereo() end',
      annotations: ['@return boolean'],
    },
    {
      source: '.emmylua/Sound.d.lua',
      line: 125,
      kind: 'function',
      owner: 'Sound',
      name: 'IsCompressed',
      documentation:
        'Return whether the resource is compressed and decoded through a streaming decoder.',
      invocation: 'instance',
      declaration: 'Sound:IsCompressed() end',
      annotations: ['@return boolean'],
    },
  ]
}
