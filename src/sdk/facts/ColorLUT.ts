import type { MakerApiEntry } from '../MakerApiFacts.ts'
// ---@meta
// --- Auto-generated from Resource/ColorLUT
// --- ColorLUTFormat enum values
// ---@alias ColorLUTFormat integer
// ---@type ColorLUTFormat
// ---@type ColorLUTFormat
// ---@class ColorLUT : Resource
// ---@field texture3D Texture3D
// ---@field texture2DStrip Texture2D
// ---@field size integer
// ---@field format ColorLUTFormat
// ---@field title string
// ---@return Texture3D
// ---@return Texture2D
// ---@return integer
// ---@return ColorLUTFormat
// ---@return string
// ---@param input Color
// ---@return Color
export class SourceFacts {
  private constructor() {}
  public static readonly entries: readonly MakerApiEntry[] = [
    {
      source: '.emmylua/ColorLUT.d.lua',
      line: 6,
      kind: 'alias',
      owner: '',
      name: 'ColorLUTFormat',
      documentation: 'ColorLUTFormat enum values',
      invocation: 'global',
      declaration: 'ColorLUTFormat integer',
      annotations: [],
    },
    {
      source: '.emmylua/ColorLUT.d.lua',
      line: 9,
      kind: 'value',
      owner: '',
      name: 'COLORLUT_TEXTURE3D',
      documentation: '',
      invocation: 'global',
      declaration: 'COLORLUT_TEXTURE3D = 0',
      annotations: ['@type ColorLUTFormat'],
    },
    {
      source: '.emmylua/ColorLUT.d.lua',
      line: 11,
      kind: 'value',
      owner: '',
      name: 'COLORLUT_TEXTURE2DSTRIP',
      documentation: '',
      invocation: 'global',
      declaration: 'COLORLUT_TEXTURE2DSTRIP = COLORLUT_TEXTURE2DSTRIP',
      annotations: ['@type ColorLUTFormat'],
    },
    {
      source: '.emmylua/ColorLUT.d.lua',
      line: 13,
      kind: 'class',
      owner: '',
      name: 'ColorLUT',
      documentation: '',
      invocation: 'global',
      declaration: 'ColorLUT : Resource',
      annotations: [],
    },
    {
      source: '.emmylua/ColorLUT.d.lua',
      line: 14,
      kind: 'field',
      owner: 'ColorLUT',
      name: 'texture3D',
      documentation: '',
      invocation: 'instance',
      declaration: 'texture3D Texture3D',
      annotations: [],
    },
    {
      source: '.emmylua/ColorLUT.d.lua',
      line: 15,
      kind: 'field',
      owner: 'ColorLUT',
      name: 'texture2DStrip',
      documentation: '',
      invocation: 'instance',
      declaration: 'texture2DStrip Texture2D',
      annotations: [],
    },
    {
      source: '.emmylua/ColorLUT.d.lua',
      line: 16,
      kind: 'field',
      owner: 'ColorLUT',
      name: 'size',
      documentation: '',
      invocation: 'instance',
      declaration: 'size integer',
      annotations: [],
    },
    {
      source: '.emmylua/ColorLUT.d.lua',
      line: 17,
      kind: 'field',
      owner: 'ColorLUT',
      name: 'format',
      documentation: '',
      invocation: 'instance',
      declaration: 'format ColorLUTFormat',
      annotations: [],
    },
    {
      source: '.emmylua/ColorLUT.d.lua',
      line: 18,
      kind: 'field',
      owner: 'ColorLUT',
      name: 'title',
      documentation: '',
      invocation: 'instance',
      declaration: 'title string',
      annotations: [],
    },
    {
      source: '.emmylua/ColorLUT.d.lua',
      line: 19,
      kind: 'value',
      owner: '',
      name: 'ColorLUT',
      documentation: '',
      invocation: 'global',
      declaration: 'ColorLUT = {}',
      annotations: [],
    },
    {
      source: '.emmylua/ColorLUT.d.lua',
      line: 22,
      kind: 'function',
      owner: 'ColorLUT',
      name: 'GetTexture3D',
      documentation: '',
      invocation: 'instance',
      declaration: 'ColorLUT:GetTexture3D() end',
      annotations: ['@return Texture3D'],
    },
    {
      source: '.emmylua/ColorLUT.d.lua',
      line: 25,
      kind: 'function',
      owner: 'ColorLUT',
      name: 'GetTexture2DStrip',
      documentation: '',
      invocation: 'instance',
      declaration: 'ColorLUT:GetTexture2DStrip() end',
      annotations: ['@return Texture2D'],
    },
    {
      source: '.emmylua/ColorLUT.d.lua',
      line: 28,
      kind: 'function',
      owner: 'ColorLUT',
      name: 'GetSize',
      documentation: '',
      invocation: 'instance',
      declaration: 'ColorLUT:GetSize() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/ColorLUT.d.lua',
      line: 31,
      kind: 'function',
      owner: 'ColorLUT',
      name: 'GetFormat',
      documentation: '',
      invocation: 'instance',
      declaration: 'ColorLUT:GetFormat() end',
      annotations: ['@return ColorLUTFormat'],
    },
    {
      source: '.emmylua/ColorLUT.d.lua',
      line: 34,
      kind: 'function',
      owner: 'ColorLUT',
      name: 'GetTitle',
      documentation: '',
      invocation: 'instance',
      declaration: 'ColorLUT:GetTitle() end',
      annotations: ['@return string'],
    },
    {
      source: '.emmylua/ColorLUT.d.lua',
      line: 38,
      kind: 'function',
      owner: 'ColorLUT',
      name: 'SampleCPU',
      documentation: '',
      invocation: 'instance',
      declaration: 'ColorLUT:SampleCPU(input) end',
      annotations: ['@param input Color', '@return Color'],
    },
  ]
}
