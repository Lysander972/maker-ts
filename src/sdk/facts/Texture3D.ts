import type { MakerApiEntry } from '../MakerApiFacts.ts'
// ---@meta
// --- Auto-generated from Graphics/Texture3D
// ---@class Texture3D : Texture
// ---@overload fun(): Texture3D
// ---@return Texture3D
// ---@param width integer
// ---@param height integer
// ---@param depth integer
// ---@param format integer
// ---@param usage? TextureUsage
// ---@return boolean
// ---@param image Image
// ---@param useAlpha? boolean
// ---@return boolean
export class SourceFacts {
  private constructor() {}
  public static readonly entries: readonly MakerApiEntry[] = [
    {
      source: '.emmylua/Texture3D.d.lua',
      line: 6,
      kind: 'class',
      owner: '',
      name: 'Texture3D',
      documentation: '',
      invocation: 'global',
      declaration: 'Texture3D : Texture',
      annotations: [],
    },
    {
      source: '.emmylua/Texture3D.d.lua',
      line: 8,
      kind: 'value',
      owner: '',
      name: 'Texture3D',
      documentation: '',
      invocation: 'global',
      declaration: 'Texture3D = {}',
      annotations: ['@overload fun(): Texture3D'],
    },
    {
      source: '.emmylua/Texture3D.d.lua',
      line: 11,
      kind: 'function',
      owner: 'Texture3D',
      name: 'new',
      documentation: '',
      invocation: 'static',
      declaration: 'Texture3D.new() end',
      annotations: ['@return Texture3D'],
    },
    {
      source: '.emmylua/Texture3D.d.lua',
      line: 19,
      kind: 'function',
      owner: 'Texture3D',
      name: 'SetSize',
      documentation: '',
      invocation: 'instance',
      declaration: 'Texture3D:SetSize(width, height, depth, format, usage) end',
      annotations: [
        '@param width integer',
        '@param height integer',
        '@param depth integer',
        '@param format integer',
        '@param usage? TextureUsage',
        '@return boolean',
      ],
    },
    {
      source: '.emmylua/Texture3D.d.lua',
      line: 24,
      kind: 'function',
      owner: 'Texture3D',
      name: 'SetData',
      documentation: '',
      invocation: 'instance',
      declaration: 'Texture3D:SetData(image, useAlpha) end',
      annotations: ['@param image Image', '@param useAlpha? boolean', '@return boolean'],
    },
  ]
}
