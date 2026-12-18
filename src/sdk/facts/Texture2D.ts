import type { MakerApiEntry } from '../MakerApiFacts.ts'
// ---@meta
// --- Auto-generated from Graphics/Texture2D
// ---@class Texture2D : Texture
// ---@overload fun(): Texture2D
// ---@field renderSurface RenderSurface
// ---@return Texture2D
// ---@param width integer
// ---@param height integer
// ---@param format integer
// ---@param usage? TextureUsage
// ---@param multiSample? integer
// ---@param autoResolve? boolean
// ---@return boolean
// ---@param image Image
// ---@param useAlpha? boolean
// ---@return boolean
// --- Read mip zero synchronously.
// --- Renderers without synchronous texture readback (such as WebGPU) log an Error and return nil immediately without blocking.
// --- On those renderers, use GetImageAsync(callback) and process the image in the callback.
// ---@return Image|nil Image owned by the caller; nil on readback failure.
// --- Asynchronous counterpart of GetImage(): the callback receives the Image GetImage() would return.
// --- Works on every renderer, including WebGPU where GetImage() is unavailable.
// --- The image arrives from a later frame; a request the renderer rejects outright calls back with nil before returning.
// ---@param callback fun(image: Image|nil):nil Image owned by the caller like GetImage(); may be kept or disposed. nil on readback failure.
// ---@return nil
// ---@return RenderSurface
export class SourceFacts {
  private constructor() {}
  public static readonly entries: readonly MakerApiEntry[] = [
    {
      source: '.emmylua/Texture2D.d.lua',
      line: 6,
      kind: 'class',
      owner: '',
      name: 'Texture2D',
      documentation: '',
      invocation: 'global',
      declaration: 'Texture2D : Texture',
      annotations: [],
    },
    {
      source: '.emmylua/Texture2D.d.lua',
      line: 8,
      kind: 'field',
      owner: 'Texture2D',
      name: 'renderSurface',
      documentation: '',
      invocation: 'instance',
      declaration: 'renderSurface RenderSurface',
      annotations: [],
    },
    {
      source: '.emmylua/Texture2D.d.lua',
      line: 9,
      kind: 'value',
      owner: '',
      name: 'Texture2D',
      documentation: '',
      invocation: 'global',
      declaration: 'Texture2D = {}',
      annotations: ['@overload fun(): Texture2D'],
    },
    {
      source: '.emmylua/Texture2D.d.lua',
      line: 12,
      kind: 'function',
      owner: 'Texture2D',
      name: 'new',
      documentation: '',
      invocation: 'static',
      declaration: 'Texture2D.new() end',
      annotations: ['@return Texture2D'],
    },
    {
      source: '.emmylua/Texture2D.d.lua',
      line: 21,
      kind: 'function',
      owner: 'Texture2D',
      name: 'SetSize',
      documentation: '',
      invocation: 'instance',
      declaration: 'Texture2D:SetSize(width, height, format, usage, multiSample, autoResolve) end',
      annotations: [
        '@param width integer',
        '@param height integer',
        '@param format integer',
        '@param usage? TextureUsage',
        '@param multiSample? integer',
        '@param autoResolve? boolean',
        '@return boolean',
      ],
    },
    {
      source: '.emmylua/Texture2D.d.lua',
      line: 26,
      kind: 'function',
      owner: 'Texture2D',
      name: 'SetData',
      documentation: '',
      invocation: 'instance',
      declaration: 'Texture2D:SetData(image, useAlpha) end',
      annotations: ['@param image Image', '@param useAlpha? boolean', '@return boolean'],
    },
    {
      source: '.emmylua/Texture2D.d.lua',
      line: 32,
      kind: 'function',
      owner: 'Texture2D',
      name: 'GetImage',
      documentation:
        'Read mip zero synchronously.\nRenderers without synchronous texture readback (such as WebGPU) log an Error and return nil immediately without blocking.\nOn those renderers, use GetImageAsync(callback) and process the image in the callback.',
      invocation: 'instance',
      declaration: 'Texture2D:GetImage() end',
      annotations: ['@return Image|nil Image owned by the caller; nil on readback failure.'],
    },
    {
      source: '.emmylua/Texture2D.d.lua',
      line: 39,
      kind: 'function',
      owner: 'Texture2D',
      name: 'GetImageAsync',
      documentation:
        'Asynchronous counterpart of GetImage(): the callback receives the Image GetImage() would return.\nWorks on every renderer, including WebGPU where GetImage() is unavailable.\nThe image arrives from a later frame; a request the renderer rejects outright calls back with nil before returning.',
      invocation: 'instance',
      declaration: 'Texture2D:GetImageAsync(callback) end',
      annotations: [
        '@param callback fun(image: Image|nil):nil Image owned by the caller like GetImage(); may be kept or disposed. nil on readback failure.',
        '@return nil',
      ],
    },
    {
      source: '.emmylua/Texture2D.d.lua',
      line: 42,
      kind: 'function',
      owner: 'Texture2D',
      name: 'GetRenderSurface',
      documentation: '',
      invocation: 'instance',
      declaration: 'Texture2D:GetRenderSurface() end',
      annotations: ['@return RenderSurface'],
    },
  ]
}
