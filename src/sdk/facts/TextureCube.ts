import type { MakerApiEntry } from '../MakerApiFacts.ts'
// ---@meta
// --- Auto-generated from Graphics/TextureCube
// ---@class TextureCube : Texture
// ---@overload fun(): TextureCube
// ---@return TextureCube
// ---@param size integer
// ---@param format integer
// ---@param usage? TextureUsage
// ---@param multiSample? integer
// ---@return boolean
// ---@param face CubeMapFace
// ---@param image Image
// ---@param useAlpha? boolean
// ---@return boolean
// ---@param face CubeMapFace
// ---@return Image
// ---@param face CubeMapFace
// ---@return RenderSurface
export class SourceFacts {
  private constructor() {}
  public static readonly entries: readonly MakerApiEntry[] = [
    {
      source: '.emmylua/TextureCube.d.lua',
      line: 5,
      kind: 'class',
      owner: '',
      name: 'TextureCube',
      documentation: '',
      invocation: 'global',
      declaration: 'TextureCube : Texture',
      annotations: [],
    },
    {
      source: '.emmylua/TextureCube.d.lua',
      line: 7,
      kind: 'value',
      owner: '',
      name: 'TextureCube',
      documentation: '',
      invocation: 'global',
      declaration: 'TextureCube = {}',
      annotations: ['@overload fun(): TextureCube'],
    },
    {
      source: '.emmylua/TextureCube.d.lua',
      line: 10,
      kind: 'function',
      owner: 'TextureCube',
      name: 'new',
      documentation: '',
      invocation: 'static',
      declaration: 'TextureCube.new() end',
      annotations: ['@return TextureCube'],
    },
    {
      source: '.emmylua/TextureCube.d.lua',
      line: 17,
      kind: 'function',
      owner: 'TextureCube',
      name: 'SetSize',
      documentation: '',
      invocation: 'instance',
      declaration: 'TextureCube:SetSize(size, format, usage, multiSample) end',
      annotations: [
        '@param size integer',
        '@param format integer',
        '@param usage? TextureUsage',
        '@param multiSample? integer',
        '@return boolean',
      ],
    },
    {
      source: '.emmylua/TextureCube.d.lua',
      line: 23,
      kind: 'function',
      owner: 'TextureCube',
      name: 'SetData',
      documentation: '',
      invocation: 'instance',
      declaration: 'TextureCube:SetData(face, image, useAlpha) end',
      annotations: [
        '@param face CubeMapFace',
        '@param image Image',
        '@param useAlpha? boolean',
        '@return boolean',
      ],
    },
    {
      source: '.emmylua/TextureCube.d.lua',
      line: 27,
      kind: 'function',
      owner: 'TextureCube',
      name: 'GetImage',
      documentation: '',
      invocation: 'instance',
      declaration: 'TextureCube:GetImage(face) end',
      annotations: ['@param face CubeMapFace', '@return Image'],
    },
    {
      source: '.emmylua/TextureCube.d.lua',
      line: 31,
      kind: 'function',
      owner: 'TextureCube',
      name: 'GetRenderSurface',
      documentation: '',
      invocation: 'instance',
      declaration: 'TextureCube:GetRenderSurface(face) end',
      annotations: ['@param face CubeMapFace', '@return RenderSurface'],
    },
  ]
}
