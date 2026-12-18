import type { MakerApiEntry } from '../MakerApiFacts.ts'
// ---@meta
// --- Auto-generated from Graphics/Texture2DArray
// ---@class Texture2DArray : Texture
// ---@overload fun(): Texture2DArray
// ---@field layers integer
// ---@field renderSurface RenderSurface
// ---@return Texture2DArray
// ---@param layers integer
// ---@return nil
// --- Set layers, size in pixels, format and usage. Zero layers preserves the existing count.
// --- Replaces old resources and surfaces. Depth-stencil arrays have one mip and a surface per layer.
// --- Return false for invalid dimensions or unsupported device configurations.
// ---@param layers integer
// ---@param width integer
// ---@param height integer
// ---@param format integer
// ---@param usage? TextureUsage
// ---@return boolean
// ---@param layer integer
// ---@param image Image
// ---@param useAlpha? boolean
// ---@return boolean
// ---@return integer
// --- Return a layer render surface, or null for an invalid layer or non-renderable texture. Defaults to layer zero.
// ---@param layer? integer
// ---@return RenderSurface
export class SourceFacts {
  private constructor() {}
  public static readonly entries: readonly MakerApiEntry[] = [
    {
      source: '.emmylua/Texture2DArray.d.lua',
      line: 6,
      kind: 'class',
      owner: '',
      name: 'Texture2DArray',
      documentation: '',
      invocation: 'global',
      declaration: 'Texture2DArray : Texture',
      annotations: [],
    },
    {
      source: '.emmylua/Texture2DArray.d.lua',
      line: 8,
      kind: 'field',
      owner: 'Texture2DArray',
      name: 'layers',
      documentation: '',
      invocation: 'instance',
      declaration: 'layers integer',
      annotations: [],
    },
    {
      source: '.emmylua/Texture2DArray.d.lua',
      line: 9,
      kind: 'field',
      owner: 'Texture2DArray',
      name: 'renderSurface',
      documentation: '',
      invocation: 'instance',
      declaration: 'renderSurface RenderSurface',
      annotations: [],
    },
    {
      source: '.emmylua/Texture2DArray.d.lua',
      line: 10,
      kind: 'value',
      owner: '',
      name: 'Texture2DArray',
      documentation: '',
      invocation: 'global',
      declaration: 'Texture2DArray = {}',
      annotations: ['@overload fun(): Texture2DArray'],
    },
    {
      source: '.emmylua/Texture2DArray.d.lua',
      line: 13,
      kind: 'function',
      owner: 'Texture2DArray',
      name: 'new',
      documentation: '',
      invocation: 'static',
      declaration: 'Texture2DArray.new() end',
      annotations: ['@return Texture2DArray'],
    },
    {
      source: '.emmylua/Texture2DArray.d.lua',
      line: 17,
      kind: 'function',
      owner: 'Texture2DArray',
      name: 'SetLayers',
      documentation: '',
      invocation: 'instance',
      declaration: 'Texture2DArray:SetLayers(layers) end',
      annotations: ['@param layers integer', '@return nil'],
    },
    {
      source: '.emmylua/Texture2DArray.d.lua',
      line: 28,
      kind: 'function',
      owner: 'Texture2DArray',
      name: 'SetSize',
      documentation:
        'Set layers, size in pixels, format and usage. Zero layers preserves the existing count.\nReplaces old resources and surfaces. Depth-stencil arrays have one mip and a surface per layer.\nReturn false for invalid dimensions or unsupported device configurations.',
      invocation: 'instance',
      declaration: 'Texture2DArray:SetSize(layers, width, height, format, usage) end',
      annotations: [
        '@param layers integer',
        '@param width integer',
        '@param height integer',
        '@param format integer',
        '@param usage? TextureUsage',
        '@return boolean',
      ],
    },
    {
      source: '.emmylua/Texture2DArray.d.lua',
      line: 34,
      kind: 'function',
      owner: 'Texture2DArray',
      name: 'SetData',
      documentation: '',
      invocation: 'instance',
      declaration: 'Texture2DArray:SetData(layer, image, useAlpha) end',
      annotations: [
        '@param layer integer',
        '@param image Image',
        '@param useAlpha? boolean',
        '@return boolean',
      ],
    },
    {
      source: '.emmylua/Texture2DArray.d.lua',
      line: 37,
      kind: 'function',
      owner: 'Texture2DArray',
      name: 'GetLayers',
      documentation: '',
      invocation: 'instance',
      declaration: 'Texture2DArray:GetLayers() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/Texture2DArray.d.lua',
      line: 42,
      kind: 'function',
      owner: 'Texture2DArray',
      name: 'GetRenderSurface',
      documentation:
        'Return a layer render surface, or null for an invalid layer or non-renderable texture. Defaults to layer zero.',
      invocation: 'instance',
      declaration: 'Texture2DArray:GetRenderSurface(layer) end',
      annotations: ['@param layer? integer', '@return RenderSurface'],
    },
  ]
}
