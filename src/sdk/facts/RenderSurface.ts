import type { MakerApiEntry } from '../MakerApiFacts.ts'
// ---@meta
// --- Auto-generated from Graphics/RenderSurface
// ---@class RenderSurface
// ---@overload fun(parentTexture: Texture): RenderSurface
// ---@overload fun(): RenderSurface
// ---@field parentTexture Texture
// ---@field width integer
// ---@field height integer
// ---@field usage TextureUsage
// ---@field numViewports integer
// ---@field updateMode RenderSurfaceUpdateMode
// ---@field linkedRenderTarget RenderSurface
// ---@field linkedDepthStencil RenderSurface
// ---@field resolveDirty boolean
// ---@overload fun(self: RenderSurface, parentTexture: Texture): RenderSurface
// ---@overload fun(parentTexture: Texture): RenderSurface
// ---@return RenderSurface
// ---@param num integer
// ---@return nil
// ---@param index integer
// ---@param viewport Viewport
// ---@return nil
// ---@param mode RenderSurfaceUpdateMode
// ---@return nil
// ---@param renderTarget RenderSurface
// ---@return nil
// ---@param depthStencil RenderSurface
// ---@return nil
// ---@return nil
// ---@return nil
// ---@return Texture
// ---@return integer
// ---@return integer
// ---@return TextureUsage
// ---@return integer
// ---@param index integer
// ---@return Viewport
// ---@return RenderSurfaceUpdateMode
// ---@return RenderSurface
// ---@return RenderSurface
// ---@return boolean
export class SourceFacts {
  private constructor() {}
  public static readonly entries: readonly MakerApiEntry[] = [
    {
      source: '.emmylua/RenderSurface.d.lua',
      line: 5,
      kind: 'class',
      owner: '',
      name: 'RenderSurface',
      documentation: '',
      invocation: 'global',
      declaration: 'RenderSurface',
      annotations: [],
    },
    {
      source: '.emmylua/RenderSurface.d.lua',
      line: 8,
      kind: 'field',
      owner: 'RenderSurface',
      name: 'parentTexture',
      documentation: '',
      invocation: 'instance',
      declaration: 'parentTexture Texture',
      annotations: [],
    },
    {
      source: '.emmylua/RenderSurface.d.lua',
      line: 9,
      kind: 'field',
      owner: 'RenderSurface',
      name: 'width',
      documentation: '',
      invocation: 'instance',
      declaration: 'width integer',
      annotations: [],
    },
    {
      source: '.emmylua/RenderSurface.d.lua',
      line: 10,
      kind: 'field',
      owner: 'RenderSurface',
      name: 'height',
      documentation: '',
      invocation: 'instance',
      declaration: 'height integer',
      annotations: [],
    },
    {
      source: '.emmylua/RenderSurface.d.lua',
      line: 11,
      kind: 'field',
      owner: 'RenderSurface',
      name: 'usage',
      documentation: '',
      invocation: 'instance',
      declaration: 'usage TextureUsage',
      annotations: [],
    },
    {
      source: '.emmylua/RenderSurface.d.lua',
      line: 12,
      kind: 'field',
      owner: 'RenderSurface',
      name: 'numViewports',
      documentation: '',
      invocation: 'instance',
      declaration: 'numViewports integer',
      annotations: [],
    },
    {
      source: '.emmylua/RenderSurface.d.lua',
      line: 13,
      kind: 'field',
      owner: 'RenderSurface',
      name: 'updateMode',
      documentation: '',
      invocation: 'instance',
      declaration: 'updateMode RenderSurfaceUpdateMode',
      annotations: [],
    },
    {
      source: '.emmylua/RenderSurface.d.lua',
      line: 14,
      kind: 'field',
      owner: 'RenderSurface',
      name: 'linkedRenderTarget',
      documentation: '',
      invocation: 'instance',
      declaration: 'linkedRenderTarget RenderSurface',
      annotations: [],
    },
    {
      source: '.emmylua/RenderSurface.d.lua',
      line: 15,
      kind: 'field',
      owner: 'RenderSurface',
      name: 'linkedDepthStencil',
      documentation: '',
      invocation: 'instance',
      declaration: 'linkedDepthStencil RenderSurface',
      annotations: [],
    },
    {
      source: '.emmylua/RenderSurface.d.lua',
      line: 16,
      kind: 'field',
      owner: 'RenderSurface',
      name: 'resolveDirty',
      documentation: '',
      invocation: 'instance',
      declaration: 'resolveDirty boolean',
      annotations: [],
    },
    {
      source: '.emmylua/RenderSurface.d.lua',
      line: 17,
      kind: 'value',
      owner: '',
      name: 'RenderSurface',
      documentation: '',
      invocation: 'global',
      declaration: 'RenderSurface = {}',
      annotations: [
        '@overload fun(parentTexture: Texture): RenderSurface',
        '@overload fun(): RenderSurface',
      ],
    },
    {
      source: '.emmylua/RenderSurface.d.lua',
      line: 22,
      kind: 'function',
      owner: 'RenderSurface',
      name: 'new',
      documentation: '',
      invocation: 'static',
      declaration: 'RenderSurface.new() end',
      annotations: [
        '@overload fun(self: RenderSurface, parentTexture: Texture): RenderSurface',
        '@overload fun(parentTexture: Texture): RenderSurface',
        '@return RenderSurface',
      ],
    },
    {
      source: '.emmylua/RenderSurface.d.lua',
      line: 26,
      kind: 'function',
      owner: 'RenderSurface',
      name: 'SetNumViewports',
      documentation: '',
      invocation: 'instance',
      declaration: 'RenderSurface:SetNumViewports(num) end',
      annotations: ['@param num integer', '@return nil'],
    },
    {
      source: '.emmylua/RenderSurface.d.lua',
      line: 31,
      kind: 'function',
      owner: 'RenderSurface',
      name: 'SetViewport',
      documentation: '',
      invocation: 'instance',
      declaration: 'RenderSurface:SetViewport(index, viewport) end',
      annotations: ['@param index integer', '@param viewport Viewport', '@return nil'],
    },
    {
      source: '.emmylua/RenderSurface.d.lua',
      line: 35,
      kind: 'function',
      owner: 'RenderSurface',
      name: 'SetUpdateMode',
      documentation: '',
      invocation: 'instance',
      declaration: 'RenderSurface:SetUpdateMode(mode) end',
      annotations: ['@param mode RenderSurfaceUpdateMode', '@return nil'],
    },
    {
      source: '.emmylua/RenderSurface.d.lua',
      line: 39,
      kind: 'function',
      owner: 'RenderSurface',
      name: 'SetLinkedRenderTarget',
      documentation: '',
      invocation: 'instance',
      declaration: 'RenderSurface:SetLinkedRenderTarget(renderTarget) end',
      annotations: ['@param renderTarget RenderSurface', '@return nil'],
    },
    {
      source: '.emmylua/RenderSurface.d.lua',
      line: 43,
      kind: 'function',
      owner: 'RenderSurface',
      name: 'SetLinkedDepthStencil',
      documentation: '',
      invocation: 'instance',
      declaration: 'RenderSurface:SetLinkedDepthStencil(depthStencil) end',
      annotations: ['@param depthStencil RenderSurface', '@return nil'],
    },
    {
      source: '.emmylua/RenderSurface.d.lua',
      line: 46,
      kind: 'function',
      owner: 'RenderSurface',
      name: 'QueueUpdate',
      documentation: '',
      invocation: 'instance',
      declaration: 'RenderSurface:QueueUpdate() end',
      annotations: ['@return nil'],
    },
    {
      source: '.emmylua/RenderSurface.d.lua',
      line: 49,
      kind: 'function',
      owner: 'RenderSurface',
      name: 'Release',
      documentation: '',
      invocation: 'instance',
      declaration: 'RenderSurface:Release() end',
      annotations: ['@return nil'],
    },
    {
      source: '.emmylua/RenderSurface.d.lua',
      line: 52,
      kind: 'function',
      owner: 'RenderSurface',
      name: 'GetParentTexture',
      documentation: '',
      invocation: 'instance',
      declaration: 'RenderSurface:GetParentTexture() end',
      annotations: ['@return Texture'],
    },
    {
      source: '.emmylua/RenderSurface.d.lua',
      line: 55,
      kind: 'function',
      owner: 'RenderSurface',
      name: 'GetWidth',
      documentation: '',
      invocation: 'instance',
      declaration: 'RenderSurface:GetWidth() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/RenderSurface.d.lua',
      line: 58,
      kind: 'function',
      owner: 'RenderSurface',
      name: 'GetHeight',
      documentation: '',
      invocation: 'instance',
      declaration: 'RenderSurface:GetHeight() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/RenderSurface.d.lua',
      line: 61,
      kind: 'function',
      owner: 'RenderSurface',
      name: 'GetUsage',
      documentation: '',
      invocation: 'instance',
      declaration: 'RenderSurface:GetUsage() end',
      annotations: ['@return TextureUsage'],
    },
    {
      source: '.emmylua/RenderSurface.d.lua',
      line: 64,
      kind: 'function',
      owner: 'RenderSurface',
      name: 'GetNumViewports',
      documentation: '',
      invocation: 'instance',
      declaration: 'RenderSurface:GetNumViewports() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/RenderSurface.d.lua',
      line: 68,
      kind: 'function',
      owner: 'RenderSurface',
      name: 'GetViewport',
      documentation: '',
      invocation: 'instance',
      declaration: 'RenderSurface:GetViewport(index) end',
      annotations: ['@param index integer', '@return Viewport'],
    },
    {
      source: '.emmylua/RenderSurface.d.lua',
      line: 71,
      kind: 'function',
      owner: 'RenderSurface',
      name: 'GetUpdateMode',
      documentation: '',
      invocation: 'instance',
      declaration: 'RenderSurface:GetUpdateMode() end',
      annotations: ['@return RenderSurfaceUpdateMode'],
    },
    {
      source: '.emmylua/RenderSurface.d.lua',
      line: 74,
      kind: 'function',
      owner: 'RenderSurface',
      name: 'GetLinkedRenderTarget',
      documentation: '',
      invocation: 'instance',
      declaration: 'RenderSurface:GetLinkedRenderTarget() end',
      annotations: ['@return RenderSurface'],
    },
    {
      source: '.emmylua/RenderSurface.d.lua',
      line: 77,
      kind: 'function',
      owner: 'RenderSurface',
      name: 'GetLinkedDepthStencil',
      documentation: '',
      invocation: 'instance',
      declaration: 'RenderSurface:GetLinkedDepthStencil() end',
      annotations: ['@return RenderSurface'],
    },
    {
      source: '.emmylua/RenderSurface.d.lua',
      line: 80,
      kind: 'function',
      owner: 'RenderSurface',
      name: 'IsResolveDirty',
      documentation: '',
      invocation: 'instance',
      declaration: 'RenderSurface:IsResolveDirty() end',
      annotations: ['@return boolean'],
    },
  ]
}
