import type { MakerApiEntry } from '../MakerApiFacts.ts'
// ---@meta
// --- Auto-generated from Graphics/Texture
// ---@class Texture : ResourceWithMetadata
// ---@field format integer
// ---@field compressed boolean
// ---@field levels integer
// ---@field width integer
// ---@field height integer
// ---@field components integer
// ---@field filterMode TextureFilterMode
// ---@field anisotropy integer
// ---@field borderColor Color
// ---@field sRGB boolean
// ---@field multiSample integer
// ---@field autoResolve boolean
// ---@field resolveDirty boolean
// ---@field levelsDirty boolean
// ---@field backupTexture Texture
// ---@field usage TextureUsage
// --- Enable storage-image writes before allocating the texture.
// ---@param enabled boolean
// ---@return nil
// --- Return the requested allocation flag; set it before SetSize to enable storage-image writes.
// ---@return boolean
// ---@param levels integer
// ---@return nil
// ---@param filter TextureFilterMode
// ---@return nil
// ---@param coord TextureCoordinate
// ---@param address TextureAddressMode
// ---@return nil
// ---@param level integer
// ---@return nil
// ---@param color Color
// ---@return nil
// --- Enable depth comparison sampling for a shadow texture.
// ---@param enable boolean
// ---@return nil
// ---@param enable boolean
// ---@return nil
// ---@param texture Texture
// ---@return nil
// ---@param quality MaterialQuality
// ---@param toSkip integer
// ---@return nil
// ---@return integer
// ---@return boolean
// ---@return integer
// ---@return integer
// ---@return integer
// ---@return TextureFilterMode
// ---@param coord TextureCoordinate
// ---@return TextureAddressMode
// ---@return integer
// ---@return Color
// --- Return whether depth comparison sampling is enabled.
// ---@return boolean
// ---@return boolean
// ---@return integer
// ---@return boolean
// ---@return boolean
// ---@return boolean
// ---@return Texture
// ---@param quality MaterialQuality
// ---@return integer
// ---@param level integer
// ---@return integer
// ---@param level integer
// ---@return integer
// ---@return TextureUsage
// ---@param width integer
// ---@param height integer
// ---@return integer
// ---@param width integer
// ---@return integer
// ---@return integer
// --- Read a mip asynchronously as an RGBA8 Image. Texture types without asynchronous readback (only Texture2D has it)
// --- log an error and call back with failure.
// ---@param level integer Mip level, starting at zero
// ---@param callback fun(success: boolean, image: Image):nil RGBA8 pixels, valid only during callback and raises an error if used afterwards; nil on failure
// ---@return nil
// --- Read a mip asynchronously in the GPU storage format, without conversion. The storage format is BGRA8 when the GPU
// --- does not support this texture's format; compare texture.format with self.format when the original format is required.
// --- Texture types without asynchronous readback (only Texture2D has it) log an error and call back with failure.
// ---@param level integer Mip level, starting at zero
// ---@param callback fun(success: boolean, texture: CPUTexture):nil Storage-format pixels, valid only during callback and raises an error if used afterwards; nil on failure
// ---@return nil
export class SourceFacts {
  private constructor() {}
  public static readonly entries: readonly MakerApiEntry[] = [
    {
      source: '.emmylua/Texture.d.lua',
      line: 5,
      kind: 'class',
      owner: '',
      name: 'Texture',
      documentation: '',
      invocation: 'global',
      declaration: 'Texture : ResourceWithMetadata',
      annotations: [],
    },
    {
      source: '.emmylua/Texture.d.lua',
      line: 6,
      kind: 'field',
      owner: 'Texture',
      name: 'format',
      documentation: '',
      invocation: 'instance',
      declaration: 'format integer',
      annotations: [],
    },
    {
      source: '.emmylua/Texture.d.lua',
      line: 7,
      kind: 'field',
      owner: 'Texture',
      name: 'compressed',
      documentation: '',
      invocation: 'instance',
      declaration: 'compressed boolean',
      annotations: [],
    },
    {
      source: '.emmylua/Texture.d.lua',
      line: 8,
      kind: 'field',
      owner: 'Texture',
      name: 'levels',
      documentation: '',
      invocation: 'instance',
      declaration: 'levels integer',
      annotations: [],
    },
    {
      source: '.emmylua/Texture.d.lua',
      line: 9,
      kind: 'field',
      owner: 'Texture',
      name: 'width',
      documentation: '',
      invocation: 'instance',
      declaration: 'width integer',
      annotations: [],
    },
    {
      source: '.emmylua/Texture.d.lua',
      line: 10,
      kind: 'field',
      owner: 'Texture',
      name: 'height',
      documentation: '',
      invocation: 'instance',
      declaration: 'height integer',
      annotations: [],
    },
    {
      source: '.emmylua/Texture.d.lua',
      line: 11,
      kind: 'field',
      owner: 'Texture',
      name: 'components',
      documentation: '',
      invocation: 'instance',
      declaration: 'components integer',
      annotations: [],
    },
    {
      source: '.emmylua/Texture.d.lua',
      line: 12,
      kind: 'field',
      owner: 'Texture',
      name: 'filterMode',
      documentation: '',
      invocation: 'instance',
      declaration: 'filterMode TextureFilterMode',
      annotations: [],
    },
    {
      source: '.emmylua/Texture.d.lua',
      line: 13,
      kind: 'field',
      owner: 'Texture',
      name: 'anisotropy',
      documentation: '',
      invocation: 'instance',
      declaration: 'anisotropy integer',
      annotations: [],
    },
    {
      source: '.emmylua/Texture.d.lua',
      line: 14,
      kind: 'field',
      owner: 'Texture',
      name: 'borderColor',
      documentation: '',
      invocation: 'instance',
      declaration: 'borderColor Color',
      annotations: [],
    },
    {
      source: '.emmylua/Texture.d.lua',
      line: 15,
      kind: 'field',
      owner: 'Texture',
      name: 'sRGB',
      documentation: '',
      invocation: 'instance',
      declaration: 'sRGB boolean',
      annotations: [],
    },
    {
      source: '.emmylua/Texture.d.lua',
      line: 16,
      kind: 'field',
      owner: 'Texture',
      name: 'multiSample',
      documentation: '',
      invocation: 'instance',
      declaration: 'multiSample integer',
      annotations: [],
    },
    {
      source: '.emmylua/Texture.d.lua',
      line: 17,
      kind: 'field',
      owner: 'Texture',
      name: 'autoResolve',
      documentation: '',
      invocation: 'instance',
      declaration: 'autoResolve boolean',
      annotations: [],
    },
    {
      source: '.emmylua/Texture.d.lua',
      line: 18,
      kind: 'field',
      owner: 'Texture',
      name: 'resolveDirty',
      documentation: '',
      invocation: 'instance',
      declaration: 'resolveDirty boolean',
      annotations: [],
    },
    {
      source: '.emmylua/Texture.d.lua',
      line: 19,
      kind: 'field',
      owner: 'Texture',
      name: 'levelsDirty',
      documentation: '',
      invocation: 'instance',
      declaration: 'levelsDirty boolean',
      annotations: [],
    },
    {
      source: '.emmylua/Texture.d.lua',
      line: 20,
      kind: 'field',
      owner: 'Texture',
      name: 'backupTexture',
      documentation: '',
      invocation: 'instance',
      declaration: 'backupTexture Texture',
      annotations: [],
    },
    {
      source: '.emmylua/Texture.d.lua',
      line: 21,
      kind: 'field',
      owner: 'Texture',
      name: 'usage',
      documentation: '',
      invocation: 'instance',
      declaration: 'usage TextureUsage',
      annotations: [],
    },
    {
      source: '.emmylua/Texture.d.lua',
      line: 22,
      kind: 'value',
      owner: '',
      name: 'Texture',
      documentation: '',
      invocation: 'global',
      declaration: 'Texture = {}',
      annotations: [],
    },
    {
      source: '.emmylua/Texture.d.lua',
      line: 27,
      kind: 'function',
      owner: 'Texture',
      name: 'SetComputeWrite',
      documentation: 'Enable storage-image writes before allocating the texture.',
      invocation: 'instance',
      declaration: 'Texture:SetComputeWrite(enabled) end',
      annotations: ['@param enabled boolean', '@return nil'],
    },
    {
      source: '.emmylua/Texture.d.lua',
      line: 31,
      kind: 'function',
      owner: 'Texture',
      name: 'IsComputeWrite',
      documentation:
        'Return the requested allocation flag; set it before SetSize to enable storage-image writes.',
      invocation: 'instance',
      declaration: 'Texture:IsComputeWrite() end',
      annotations: ['@return boolean'],
    },
    {
      source: '.emmylua/Texture.d.lua',
      line: 35,
      kind: 'function',
      owner: 'Texture',
      name: 'SetNumLevels',
      documentation: '',
      invocation: 'instance',
      declaration: 'Texture:SetNumLevels(levels) end',
      annotations: ['@param levels integer', '@return nil'],
    },
    {
      source: '.emmylua/Texture.d.lua',
      line: 39,
      kind: 'function',
      owner: 'Texture',
      name: 'SetFilterMode',
      documentation: '',
      invocation: 'instance',
      declaration: 'Texture:SetFilterMode(filter) end',
      annotations: ['@param filter TextureFilterMode', '@return nil'],
    },
    {
      source: '.emmylua/Texture.d.lua',
      line: 44,
      kind: 'function',
      owner: 'Texture',
      name: 'SetAddressMode',
      documentation: '',
      invocation: 'instance',
      declaration: 'Texture:SetAddressMode(coord, address) end',
      annotations: [
        '@param coord TextureCoordinate',
        '@param address TextureAddressMode',
        '@return nil',
      ],
    },
    {
      source: '.emmylua/Texture.d.lua',
      line: 48,
      kind: 'function',
      owner: 'Texture',
      name: 'SetAnisotropy',
      documentation: '',
      invocation: 'instance',
      declaration: 'Texture:SetAnisotropy(level) end',
      annotations: ['@param level integer', '@return nil'],
    },
    {
      source: '.emmylua/Texture.d.lua',
      line: 52,
      kind: 'function',
      owner: 'Texture',
      name: 'SetBorderColor',
      documentation: '',
      invocation: 'instance',
      declaration: 'Texture:SetBorderColor(color) end',
      annotations: ['@param color Color', '@return nil'],
    },
    {
      source: '.emmylua/Texture.d.lua',
      line: 57,
      kind: 'function',
      owner: 'Texture',
      name: 'SetShadowCompare',
      documentation: 'Enable depth comparison sampling for a shadow texture.',
      invocation: 'instance',
      declaration: 'Texture:SetShadowCompare(enable) end',
      annotations: ['@param enable boolean', '@return nil'],
    },
    {
      source: '.emmylua/Texture.d.lua',
      line: 61,
      kind: 'function',
      owner: 'Texture',
      name: 'SetSRGB',
      documentation: '',
      invocation: 'instance',
      declaration: 'Texture:SetSRGB(enable) end',
      annotations: ['@param enable boolean', '@return nil'],
    },
    {
      source: '.emmylua/Texture.d.lua',
      line: 65,
      kind: 'function',
      owner: 'Texture',
      name: 'SetBackupTexture',
      documentation: '',
      invocation: 'instance',
      declaration: 'Texture:SetBackupTexture(texture) end',
      annotations: ['@param texture Texture', '@return nil'],
    },
    {
      source: '.emmylua/Texture.d.lua',
      line: 70,
      kind: 'function',
      owner: 'Texture',
      name: 'SetMipsToSkip',
      documentation: '',
      invocation: 'instance',
      declaration: 'Texture:SetMipsToSkip(quality, toSkip) end',
      annotations: ['@param quality MaterialQuality', '@param toSkip integer', '@return nil'],
    },
    {
      source: '.emmylua/Texture.d.lua',
      line: 73,
      kind: 'function',
      owner: 'Texture',
      name: 'GetFormat',
      documentation: '',
      invocation: 'instance',
      declaration: 'Texture:GetFormat() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/Texture.d.lua',
      line: 76,
      kind: 'function',
      owner: 'Texture',
      name: 'IsCompressed',
      documentation: '',
      invocation: 'instance',
      declaration: 'Texture:IsCompressed() end',
      annotations: ['@return boolean'],
    },
    {
      source: '.emmylua/Texture.d.lua',
      line: 79,
      kind: 'function',
      owner: 'Texture',
      name: 'GetLevels',
      documentation: '',
      invocation: 'instance',
      declaration: 'Texture:GetLevels() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/Texture.d.lua',
      line: 82,
      kind: 'function',
      owner: 'Texture',
      name: 'GetWidth',
      documentation: '',
      invocation: 'instance',
      declaration: 'Texture:GetWidth() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/Texture.d.lua',
      line: 85,
      kind: 'function',
      owner: 'Texture',
      name: 'GetHeight',
      documentation: '',
      invocation: 'instance',
      declaration: 'Texture:GetHeight() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/Texture.d.lua',
      line: 88,
      kind: 'function',
      owner: 'Texture',
      name: 'GetFilterMode',
      documentation: '',
      invocation: 'instance',
      declaration: 'Texture:GetFilterMode() end',
      annotations: ['@return TextureFilterMode'],
    },
    {
      source: '.emmylua/Texture.d.lua',
      line: 92,
      kind: 'function',
      owner: 'Texture',
      name: 'GetAddressMode',
      documentation: '',
      invocation: 'instance',
      declaration: 'Texture:GetAddressMode(coord) end',
      annotations: ['@param coord TextureCoordinate', '@return TextureAddressMode'],
    },
    {
      source: '.emmylua/Texture.d.lua',
      line: 95,
      kind: 'function',
      owner: 'Texture',
      name: 'GetAnisotropy',
      documentation: '',
      invocation: 'instance',
      declaration: 'Texture:GetAnisotropy() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/Texture.d.lua',
      line: 98,
      kind: 'function',
      owner: 'Texture',
      name: 'GetBorderColor',
      documentation: '',
      invocation: 'instance',
      declaration: 'Texture:GetBorderColor() end',
      annotations: ['@return Color'],
    },
    {
      source: '.emmylua/Texture.d.lua',
      line: 102,
      kind: 'function',
      owner: 'Texture',
      name: 'GetShadowCompare',
      documentation: 'Return whether depth comparison sampling is enabled.',
      invocation: 'instance',
      declaration: 'Texture:GetShadowCompare() end',
      annotations: ['@return boolean'],
    },
    {
      source: '.emmylua/Texture.d.lua',
      line: 105,
      kind: 'function',
      owner: 'Texture',
      name: 'GetSRGB',
      documentation: '',
      invocation: 'instance',
      declaration: 'Texture:GetSRGB() end',
      annotations: ['@return boolean'],
    },
    {
      source: '.emmylua/Texture.d.lua',
      line: 108,
      kind: 'function',
      owner: 'Texture',
      name: 'GetMultiSample',
      documentation: '',
      invocation: 'instance',
      declaration: 'Texture:GetMultiSample() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/Texture.d.lua',
      line: 111,
      kind: 'function',
      owner: 'Texture',
      name: 'GetAutoResolve',
      documentation: '',
      invocation: 'instance',
      declaration: 'Texture:GetAutoResolve() end',
      annotations: ['@return boolean'],
    },
    {
      source: '.emmylua/Texture.d.lua',
      line: 114,
      kind: 'function',
      owner: 'Texture',
      name: 'IsResolveDirty',
      documentation: '',
      invocation: 'instance',
      declaration: 'Texture:IsResolveDirty() end',
      annotations: ['@return boolean'],
    },
    {
      source: '.emmylua/Texture.d.lua',
      line: 117,
      kind: 'function',
      owner: 'Texture',
      name: 'GetLevelsDirty',
      documentation: '',
      invocation: 'instance',
      declaration: 'Texture:GetLevelsDirty() end',
      annotations: ['@return boolean'],
    },
    {
      source: '.emmylua/Texture.d.lua',
      line: 120,
      kind: 'function',
      owner: 'Texture',
      name: 'GetBackupTexture',
      documentation: '',
      invocation: 'instance',
      declaration: 'Texture:GetBackupTexture() end',
      annotations: ['@return Texture'],
    },
    {
      source: '.emmylua/Texture.d.lua',
      line: 124,
      kind: 'function',
      owner: 'Texture',
      name: 'GetMipsToSkip',
      documentation: '',
      invocation: 'instance',
      declaration: 'Texture:GetMipsToSkip(quality) end',
      annotations: ['@param quality MaterialQuality', '@return integer'],
    },
    {
      source: '.emmylua/Texture.d.lua',
      line: 128,
      kind: 'function',
      owner: 'Texture',
      name: 'GetLevelWidth',
      documentation: '',
      invocation: 'instance',
      declaration: 'Texture:GetLevelWidth(level) end',
      annotations: ['@param level integer', '@return integer'],
    },
    {
      source: '.emmylua/Texture.d.lua',
      line: 132,
      kind: 'function',
      owner: 'Texture',
      name: 'GetLevelHeight',
      documentation: '',
      invocation: 'instance',
      declaration: 'Texture:GetLevelHeight(level) end',
      annotations: ['@param level integer', '@return integer'],
    },
    {
      source: '.emmylua/Texture.d.lua',
      line: 135,
      kind: 'function',
      owner: 'Texture',
      name: 'GetUsage',
      documentation: '',
      invocation: 'instance',
      declaration: 'Texture:GetUsage() end',
      annotations: ['@return TextureUsage'],
    },
    {
      source: '.emmylua/Texture.d.lua',
      line: 140,
      kind: 'function',
      owner: 'Texture',
      name: 'GetDataSize',
      documentation: '',
      invocation: 'instance',
      declaration: 'Texture:GetDataSize(width, height) end',
      annotations: ['@param width integer', '@param height integer', '@return integer'],
    },
    {
      source: '.emmylua/Texture.d.lua',
      line: 144,
      kind: 'function',
      owner: 'Texture',
      name: 'GetRowDataSize',
      documentation: '',
      invocation: 'instance',
      declaration: 'Texture:GetRowDataSize(width) end',
      annotations: ['@param width integer', '@return integer'],
    },
    {
      source: '.emmylua/Texture.d.lua',
      line: 147,
      kind: 'function',
      owner: 'Texture',
      name: 'GetComponents',
      documentation: '',
      invocation: 'instance',
      declaration: 'Texture:GetComponents() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/Texture.d.lua',
      line: 154,
      kind: 'function',
      owner: 'Texture',
      name: 'GetDataAsync',
      documentation:
        'Read a mip asynchronously as an RGBA8 Image. Texture types without asynchronous readback (only Texture2D has it)\nlog an error and call back with failure.',
      invocation: 'instance',
      declaration: 'Texture:GetDataAsync(level, callback) end',
      annotations: [
        '@param level integer Mip level, starting at zero',
        '@param callback fun(success: boolean, image: Image):nil RGBA8 pixels, valid only during callback and raises an error if used afterwards; nil on failure',
        '@return nil',
      ],
    },
    {
      source: '.emmylua/Texture.d.lua',
      line: 162,
      kind: 'function',
      owner: 'Texture',
      name: 'GetDataAsyncCPU',
      documentation:
        "Read a mip asynchronously in the GPU storage format, without conversion. The storage format is BGRA8 when the GPU\ndoes not support this texture's format; compare texture.format with self.format when the original format is required.\nTexture types without asynchronous readback (only Texture2D has it) log an error and call back with failure.",
      invocation: 'instance',
      declaration: 'Texture:GetDataAsyncCPU(level, callback) end',
      annotations: [
        '@param level integer Mip level, starting at zero',
        '@param callback fun(success: boolean, texture: CPUTexture):nil Storage-format pixels, valid only during callback and raises an error if used afterwards; nil on failure',
        '@return nil',
      ],
    },
  ]
}
