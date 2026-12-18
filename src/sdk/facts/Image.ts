import type { MakerApiEntry } from '../MakerApiFacts.ts'
// ---@meta
// --- Auto-generated from Resource/Image
// --- CompressedFormat enum values
// ---@alias CompressedFormat integer
// ---@type CompressedFormat
// ---@type CompressedFormat
// ---@type CompressedFormat
// ---@type CompressedFormat
// ---@type CompressedFormat
// ---@type CompressedFormat
// ---@type CompressedFormat
// ---@type CompressedFormat
// ---@type CompressedFormat
// ---@type CompressedFormat
// ---@class Image : Resource
// ---@overload fun(): Image
// ---@field width integer
// ---@field height integer
// ---@field depth integer
// ---@field components integer
// ---@field compressed boolean
// ---@field compressedFormat CompressedFormat
// ---@field numCompressedLevels integer
// ---@field cubemap boolean
// ---@field array boolean
// ---@field sRGB boolean
// ---@return Image
// ---@param width integer
// ---@param height integer
// ---@param components integer
// ---@return boolean
// ---@param width integer
// ---@param height integer
// ---@param depth integer
// ---@param components integer
// ---@return boolean
// ---@param x integer
// ---@param y integer
// ---@param color Color
// ---@return nil
// ---@param x integer
// ---@param y integer
// ---@param z integer
// ---@param color Color
// ---@return nil
// ---@param x integer
// ---@param y integer
// ---@param uintColor integer
// ---@return nil
// ---@param x integer
// ---@param y integer
// ---@param z integer
// ---@param uintColor integer
// ---@return nil
// ---@param source Deserializer
// ---@return boolean
// ---@param fileName string
// ---@return boolean
// ---@return boolean
// ---@return boolean
// ---@param width integer
// ---@param height integer
// ---@return boolean
// ---@param color Color
// ---@return nil
// ---@param uintColor integer
// ---@return nil
// ---@param fileName string
// ---@return boolean
// ---@param fileName string
// ---@return boolean
// ---@param fileName string
// ---@return boolean
// ---@param fileName string
// ---@param quality integer
// ---@return boolean
// ---@param fileName string
// ---@return boolean
// ---@param fileName string
// ---@param compression? number
// ---@return boolean
// ---@param x integer
// ---@param y integer
// ---@return Color
// ---@param x integer
// ---@param y integer
// ---@param z integer
// ---@return Color
// ---@param x integer
// ---@param y integer
// ---@return integer
// ---@param x integer
// ---@param y integer
// ---@param z integer
// ---@return integer
// ---@param x number
// ---@param y number
// ---@return Color
// ---@param x number
// ---@param y number
// ---@param z number
// ---@return Color
// ---@return integer
// ---@return integer
// ---@return integer
// ---@return integer
// ---@return boolean
// ---@return CompressedFormat
// ---@return integer
// ---@param rect IntRect
// ---@return Image
// ---@param image Image
// ---@param rect IntRect
// ---@return boolean
// ---@return boolean
// ---@return boolean
// ---@return boolean
// ---@return boolean
export class SourceFacts {
  private constructor() {}
  public static readonly entries: readonly MakerApiEntry[] = [
    {
      source: '.emmylua/Image.d.lua',
      line: 6,
      kind: 'alias',
      owner: '',
      name: 'CompressedFormat',
      documentation: 'CompressedFormat enum values',
      invocation: 'global',
      declaration: 'CompressedFormat integer',
      annotations: [],
    },
    {
      source: '.emmylua/Image.d.lua',
      line: 9,
      kind: 'value',
      owner: '',
      name: 'CF_NONE',
      documentation: '',
      invocation: 'global',
      declaration: 'CF_NONE = 0',
      annotations: ['@type CompressedFormat'],
    },
    {
      source: '.emmylua/Image.d.lua',
      line: 11,
      kind: 'value',
      owner: '',
      name: 'CF_RGBA',
      documentation: '',
      invocation: 'global',
      declaration: 'CF_RGBA = CF_RGBA',
      annotations: ['@type CompressedFormat'],
    },
    {
      source: '.emmylua/Image.d.lua',
      line: 13,
      kind: 'value',
      owner: '',
      name: 'CF_DXT1',
      documentation: '',
      invocation: 'global',
      declaration: 'CF_DXT1 = CF_DXT1',
      annotations: ['@type CompressedFormat'],
    },
    {
      source: '.emmylua/Image.d.lua',
      line: 15,
      kind: 'value',
      owner: '',
      name: 'CF_DXT3',
      documentation: '',
      invocation: 'global',
      declaration: 'CF_DXT3 = CF_DXT3',
      annotations: ['@type CompressedFormat'],
    },
    {
      source: '.emmylua/Image.d.lua',
      line: 17,
      kind: 'value',
      owner: '',
      name: 'CF_DXT5',
      documentation: '',
      invocation: 'global',
      declaration: 'CF_DXT5 = CF_DXT5',
      annotations: ['@type CompressedFormat'],
    },
    {
      source: '.emmylua/Image.d.lua',
      line: 19,
      kind: 'value',
      owner: '',
      name: 'CF_ETC1',
      documentation: '',
      invocation: 'global',
      declaration: 'CF_ETC1 = CF_ETC1',
      annotations: ['@type CompressedFormat'],
    },
    {
      source: '.emmylua/Image.d.lua',
      line: 21,
      kind: 'value',
      owner: '',
      name: 'CF_PVRTC_RGB_2BPP',
      documentation: '',
      invocation: 'global',
      declaration: 'CF_PVRTC_RGB_2BPP = CF_PVRTC_RGB_2BPP',
      annotations: ['@type CompressedFormat'],
    },
    {
      source: '.emmylua/Image.d.lua',
      line: 23,
      kind: 'value',
      owner: '',
      name: 'CF_PVRTC_RGBA_2BPP',
      documentation: '',
      invocation: 'global',
      declaration: 'CF_PVRTC_RGBA_2BPP = CF_PVRTC_RGBA_2BPP',
      annotations: ['@type CompressedFormat'],
    },
    {
      source: '.emmylua/Image.d.lua',
      line: 25,
      kind: 'value',
      owner: '',
      name: 'CF_PVRTC_RGB_4BPP',
      documentation: '',
      invocation: 'global',
      declaration: 'CF_PVRTC_RGB_4BPP = CF_PVRTC_RGB_4BPP',
      annotations: ['@type CompressedFormat'],
    },
    {
      source: '.emmylua/Image.d.lua',
      line: 27,
      kind: 'value',
      owner: '',
      name: 'CF_PVRTC_RGBA_4BPP',
      documentation: '',
      invocation: 'global',
      declaration: 'CF_PVRTC_RGBA_4BPP = CF_PVRTC_RGBA_4BPP',
      annotations: ['@type CompressedFormat'],
    },
    {
      source: '.emmylua/Image.d.lua',
      line: 29,
      kind: 'class',
      owner: '',
      name: 'Image',
      documentation: '',
      invocation: 'global',
      declaration: 'Image : Resource',
      annotations: [],
    },
    {
      source: '.emmylua/Image.d.lua',
      line: 31,
      kind: 'field',
      owner: 'Image',
      name: 'width',
      documentation: '',
      invocation: 'instance',
      declaration: 'width integer',
      annotations: [],
    },
    {
      source: '.emmylua/Image.d.lua',
      line: 32,
      kind: 'field',
      owner: 'Image',
      name: 'height',
      documentation: '',
      invocation: 'instance',
      declaration: 'height integer',
      annotations: [],
    },
    {
      source: '.emmylua/Image.d.lua',
      line: 33,
      kind: 'field',
      owner: 'Image',
      name: 'depth',
      documentation: '',
      invocation: 'instance',
      declaration: 'depth integer',
      annotations: [],
    },
    {
      source: '.emmylua/Image.d.lua',
      line: 34,
      kind: 'field',
      owner: 'Image',
      name: 'components',
      documentation: '',
      invocation: 'instance',
      declaration: 'components integer',
      annotations: [],
    },
    {
      source: '.emmylua/Image.d.lua',
      line: 35,
      kind: 'field',
      owner: 'Image',
      name: 'compressed',
      documentation: '',
      invocation: 'instance',
      declaration: 'compressed boolean',
      annotations: [],
    },
    {
      source: '.emmylua/Image.d.lua',
      line: 36,
      kind: 'field',
      owner: 'Image',
      name: 'compressedFormat',
      documentation: '',
      invocation: 'instance',
      declaration: 'compressedFormat CompressedFormat',
      annotations: [],
    },
    {
      source: '.emmylua/Image.d.lua',
      line: 37,
      kind: 'field',
      owner: 'Image',
      name: 'numCompressedLevels',
      documentation: '',
      invocation: 'instance',
      declaration: 'numCompressedLevels integer',
      annotations: [],
    },
    {
      source: '.emmylua/Image.d.lua',
      line: 38,
      kind: 'field',
      owner: 'Image',
      name: 'cubemap',
      documentation: '',
      invocation: 'instance',
      declaration: 'cubemap boolean',
      annotations: [],
    },
    {
      source: '.emmylua/Image.d.lua',
      line: 39,
      kind: 'field',
      owner: 'Image',
      name: 'array',
      documentation: '',
      invocation: 'instance',
      declaration: 'array boolean',
      annotations: [],
    },
    {
      source: '.emmylua/Image.d.lua',
      line: 40,
      kind: 'field',
      owner: 'Image',
      name: 'sRGB',
      documentation: '',
      invocation: 'instance',
      declaration: 'sRGB boolean',
      annotations: [],
    },
    {
      source: '.emmylua/Image.d.lua',
      line: 41,
      kind: 'value',
      owner: '',
      name: 'Image',
      documentation: '',
      invocation: 'global',
      declaration: 'Image = {}',
      annotations: ['@overload fun(): Image'],
    },
    {
      source: '.emmylua/Image.d.lua',
      line: 44,
      kind: 'function',
      owner: 'Image',
      name: 'new',
      documentation: '',
      invocation: 'static',
      declaration: 'Image.new() end',
      annotations: ['@return Image'],
    },
    {
      source: '.emmylua/Image.d.lua',
      line: 50,
      kind: 'function',
      owner: 'Image',
      name: 'SetSize',
      documentation: '',
      invocation: 'instance',
      declaration: 'Image:SetSize(width, height, components) end',
      annotations: [
        '@param width integer',
        '@param height integer',
        '@param components integer',
        '@return boolean',
      ],
    },
    {
      source: '.emmylua/Image.d.lua',
      line: 57,
      kind: 'function',
      owner: 'Image',
      name: 'SetSize',
      documentation: '',
      invocation: 'instance',
      declaration: 'Image:SetSize(width, height, depth, components) end',
      annotations: [
        '@param width integer',
        '@param height integer',
        '@param depth integer',
        '@param components integer',
        '@return boolean',
      ],
    },
    {
      source: '.emmylua/Image.d.lua',
      line: 63,
      kind: 'function',
      owner: 'Image',
      name: 'SetPixel',
      documentation: '',
      invocation: 'instance',
      declaration: 'Image:SetPixel(x, y, color) end',
      annotations: ['@param x integer', '@param y integer', '@param color Color', '@return nil'],
    },
    {
      source: '.emmylua/Image.d.lua',
      line: 70,
      kind: 'function',
      owner: 'Image',
      name: 'SetPixel',
      documentation: '',
      invocation: 'instance',
      declaration: 'Image:SetPixel(x, y, z, color) end',
      annotations: [
        '@param x integer',
        '@param y integer',
        '@param z integer',
        '@param color Color',
        '@return nil',
      ],
    },
    {
      source: '.emmylua/Image.d.lua',
      line: 76,
      kind: 'function',
      owner: 'Image',
      name: 'SetPixelInt',
      documentation: '',
      invocation: 'instance',
      declaration: 'Image:SetPixelInt(x, y, uintColor) end',
      annotations: [
        '@param x integer',
        '@param y integer',
        '@param uintColor integer',
        '@return nil',
      ],
    },
    {
      source: '.emmylua/Image.d.lua',
      line: 83,
      kind: 'function',
      owner: 'Image',
      name: 'SetPixelInt',
      documentation: '',
      invocation: 'instance',
      declaration: 'Image:SetPixelInt(x, y, z, uintColor) end',
      annotations: [
        '@param x integer',
        '@param y integer',
        '@param z integer',
        '@param uintColor integer',
        '@return nil',
      ],
    },
    {
      source: '.emmylua/Image.d.lua',
      line: 87,
      kind: 'function',
      owner: 'Image',
      name: 'LoadColorLUT',
      documentation: '',
      invocation: 'instance',
      declaration: 'Image:LoadColorLUT(source) end',
      annotations: ['@param source Deserializer', '@return boolean'],
    },
    {
      source: '.emmylua/Image.d.lua',
      line: 91,
      kind: 'function',
      owner: 'Image',
      name: 'LoadColorLUT',
      documentation: '',
      invocation: 'instance',
      declaration: 'Image:LoadColorLUT(fileName) end',
      annotations: ['@param fileName string', '@return boolean'],
    },
    {
      source: '.emmylua/Image.d.lua',
      line: 94,
      kind: 'function',
      owner: 'Image',
      name: 'FlipHorizontal',
      documentation: '',
      invocation: 'instance',
      declaration: 'Image:FlipHorizontal() end',
      annotations: ['@return boolean'],
    },
    {
      source: '.emmylua/Image.d.lua',
      line: 97,
      kind: 'function',
      owner: 'Image',
      name: 'FlipVertical',
      documentation: '',
      invocation: 'instance',
      declaration: 'Image:FlipVertical() end',
      annotations: ['@return boolean'],
    },
    {
      source: '.emmylua/Image.d.lua',
      line: 102,
      kind: 'function',
      owner: 'Image',
      name: 'Resize',
      documentation: '',
      invocation: 'instance',
      declaration: 'Image:Resize(width, height) end',
      annotations: ['@param width integer', '@param height integer', '@return boolean'],
    },
    {
      source: '.emmylua/Image.d.lua',
      line: 106,
      kind: 'function',
      owner: 'Image',
      name: 'Clear',
      documentation: '',
      invocation: 'instance',
      declaration: 'Image:Clear(color) end',
      annotations: ['@param color Color', '@return nil'],
    },
    {
      source: '.emmylua/Image.d.lua',
      line: 110,
      kind: 'function',
      owner: 'Image',
      name: 'ClearInt',
      documentation: '',
      invocation: 'instance',
      declaration: 'Image:ClearInt(uintColor) end',
      annotations: ['@param uintColor integer', '@return nil'],
    },
    {
      source: '.emmylua/Image.d.lua',
      line: 114,
      kind: 'function',
      owner: 'Image',
      name: 'SaveBMP',
      documentation: '',
      invocation: 'instance',
      declaration: 'Image:SaveBMP(fileName) end',
      annotations: ['@param fileName string', '@return boolean'],
    },
    {
      source: '.emmylua/Image.d.lua',
      line: 118,
      kind: 'function',
      owner: 'Image',
      name: 'SavePNG',
      documentation: '',
      invocation: 'instance',
      declaration: 'Image:SavePNG(fileName) end',
      annotations: ['@param fileName string', '@return boolean'],
    },
    {
      source: '.emmylua/Image.d.lua',
      line: 122,
      kind: 'function',
      owner: 'Image',
      name: 'SaveTGA',
      documentation: '',
      invocation: 'instance',
      declaration: 'Image:SaveTGA(fileName) end',
      annotations: ['@param fileName string', '@return boolean'],
    },
    {
      source: '.emmylua/Image.d.lua',
      line: 127,
      kind: 'function',
      owner: 'Image',
      name: 'SaveJPG',
      documentation: '',
      invocation: 'instance',
      declaration: 'Image:SaveJPG(fileName, quality) end',
      annotations: ['@param fileName string', '@param quality integer', '@return boolean'],
    },
    {
      source: '.emmylua/Image.d.lua',
      line: 131,
      kind: 'function',
      owner: 'Image',
      name: 'SaveDDS',
      documentation: '',
      invocation: 'instance',
      declaration: 'Image:SaveDDS(fileName) end',
      annotations: ['@param fileName string', '@return boolean'],
    },
    {
      source: '.emmylua/Image.d.lua',
      line: 136,
      kind: 'function',
      owner: 'Image',
      name: 'SaveWEBP',
      documentation: '',
      invocation: 'instance',
      declaration: 'Image:SaveWEBP(fileName, compression) end',
      annotations: ['@param fileName string', '@param compression? number', '@return boolean'],
    },
    {
      source: '.emmylua/Image.d.lua',
      line: 141,
      kind: 'function',
      owner: 'Image',
      name: 'GetPixel',
      documentation: '',
      invocation: 'instance',
      declaration: 'Image:GetPixel(x, y) end',
      annotations: ['@param x integer', '@param y integer', '@return Color'],
    },
    {
      source: '.emmylua/Image.d.lua',
      line: 147,
      kind: 'function',
      owner: 'Image',
      name: 'GetPixel',
      documentation: '',
      invocation: 'instance',
      declaration: 'Image:GetPixel(x, y, z) end',
      annotations: ['@param x integer', '@param y integer', '@param z integer', '@return Color'],
    },
    {
      source: '.emmylua/Image.d.lua',
      line: 152,
      kind: 'function',
      owner: 'Image',
      name: 'GetPixelInt',
      documentation: '',
      invocation: 'instance',
      declaration: 'Image:GetPixelInt(x, y) end',
      annotations: ['@param x integer', '@param y integer', '@return integer'],
    },
    {
      source: '.emmylua/Image.d.lua',
      line: 158,
      kind: 'function',
      owner: 'Image',
      name: 'GetPixelInt',
      documentation: '',
      invocation: 'instance',
      declaration: 'Image:GetPixelInt(x, y, z) end',
      annotations: ['@param x integer', '@param y integer', '@param z integer', '@return integer'],
    },
    {
      source: '.emmylua/Image.d.lua',
      line: 163,
      kind: 'function',
      owner: 'Image',
      name: 'GetPixelBilinear',
      documentation: '',
      invocation: 'instance',
      declaration: 'Image:GetPixelBilinear(x, y) end',
      annotations: ['@param x number', '@param y number', '@return Color'],
    },
    {
      source: '.emmylua/Image.d.lua',
      line: 169,
      kind: 'function',
      owner: 'Image',
      name: 'GetPixelTrilinear',
      documentation: '',
      invocation: 'instance',
      declaration: 'Image:GetPixelTrilinear(x, y, z) end',
      annotations: ['@param x number', '@param y number', '@param z number', '@return Color'],
    },
    {
      source: '.emmylua/Image.d.lua',
      line: 172,
      kind: 'function',
      owner: 'Image',
      name: 'GetWidth',
      documentation: '',
      invocation: 'instance',
      declaration: 'Image:GetWidth() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/Image.d.lua',
      line: 175,
      kind: 'function',
      owner: 'Image',
      name: 'GetHeight',
      documentation: '',
      invocation: 'instance',
      declaration: 'Image:GetHeight() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/Image.d.lua',
      line: 178,
      kind: 'function',
      owner: 'Image',
      name: 'GetDepth',
      documentation: '',
      invocation: 'instance',
      declaration: 'Image:GetDepth() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/Image.d.lua',
      line: 181,
      kind: 'function',
      owner: 'Image',
      name: 'GetComponents',
      documentation: '',
      invocation: 'instance',
      declaration: 'Image:GetComponents() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/Image.d.lua',
      line: 184,
      kind: 'function',
      owner: 'Image',
      name: 'IsCompressed',
      documentation: '',
      invocation: 'instance',
      declaration: 'Image:IsCompressed() end',
      annotations: ['@return boolean'],
    },
    {
      source: '.emmylua/Image.d.lua',
      line: 187,
      kind: 'function',
      owner: 'Image',
      name: 'GetCompressedFormat',
      documentation: '',
      invocation: 'instance',
      declaration: 'Image:GetCompressedFormat() end',
      annotations: ['@return CompressedFormat'],
    },
    {
      source: '.emmylua/Image.d.lua',
      line: 190,
      kind: 'function',
      owner: 'Image',
      name: 'GetNumCompressedLevels',
      documentation: '',
      invocation: 'instance',
      declaration: 'Image:GetNumCompressedLevels() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/Image.d.lua',
      line: 194,
      kind: 'function',
      owner: 'Image',
      name: 'GetSubimage',
      documentation: '',
      invocation: 'instance',
      declaration: 'Image:GetSubimage(rect) end',
      annotations: ['@param rect IntRect', '@return Image'],
    },
    {
      source: '.emmylua/Image.d.lua',
      line: 199,
      kind: 'function',
      owner: 'Image',
      name: 'SetSubimage',
      documentation: '',
      invocation: 'instance',
      declaration: 'Image:SetSubimage(image, rect) end',
      annotations: ['@param image Image', '@param rect IntRect', '@return boolean'],
    },
    {
      source: '.emmylua/Image.d.lua',
      line: 202,
      kind: 'function',
      owner: 'Image',
      name: 'IsCubemap',
      documentation: '',
      invocation: 'instance',
      declaration: 'Image:IsCubemap() end',
      annotations: ['@return boolean'],
    },
    {
      source: '.emmylua/Image.d.lua',
      line: 205,
      kind: 'function',
      owner: 'Image',
      name: 'IsArray',
      documentation: '',
      invocation: 'instance',
      declaration: 'Image:IsArray() end',
      annotations: ['@return boolean'],
    },
    {
      source: '.emmylua/Image.d.lua',
      line: 208,
      kind: 'function',
      owner: 'Image',
      name: 'IsSRGB',
      documentation: '',
      invocation: 'instance',
      declaration: 'Image:IsSRGB() end',
      annotations: ['@return boolean'],
    },
    {
      source: '.emmylua/Image.d.lua',
      line: 211,
      kind: 'function',
      owner: 'Image',
      name: 'HasAlphaChannel',
      documentation: '',
      invocation: 'instance',
      declaration: 'Image:HasAlphaChannel() end',
      annotations: ['@return boolean'],
    },
  ]
}
