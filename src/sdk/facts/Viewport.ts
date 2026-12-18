import type { MakerApiEntry } from '../MakerApiFacts.ts'
// ---@meta
// --- Auto-generated from Graphics/Viewport
// ---@class Viewport
// ---@overload fun(scene: Scene, camera: Camera, renderPath?: RenderPath): Viewport
// ---@overload fun(scene: Scene, camera: Camera, rect: IntRect, renderPath?: RenderPath): Viewport
// ---@overload fun(): Viewport
// ---@field scene Scene
// ---@field camera Camera
// ---@field cullCamera Camera
// ---@field rect IntRect
// ---@field renderPath RenderPath
// ---@field drawDebug boolean
// ---@overload fun(self: Viewport, scene: Scene, camera: Camera, renderPath?: RenderPath): Viewport
// ---@overload fun(scene: Scene, camera: Camera, renderPath?: RenderPath): Viewport
// ---@overload fun(self: Viewport, scene: Scene, camera: Camera, rect: IntRect, renderPath?: RenderPath): Viewport
// ---@overload fun(scene: Scene, camera: Camera, rect: IntRect, renderPath?: RenderPath): Viewport
// ---@return Viewport
// ---@param scene Scene
// ---@return nil
// ---@param camera Camera
// ---@return nil
// ---@param camera Camera
// ---@return nil
// ---@param rect IntRect
// ---@return nil
// ---@param path RenderPath
// ---@return nil
// ---@param file XMLFile
// ---@return nil
// ---@param enable boolean
// ---@return nil
// ---@param enable boolean
// ---@return nil
// ---@return boolean
// --- Discard the view and all temporal histories after an explicit camera cut.
// ---@return nil
// ---@return Scene
// ---@return Camera
// --- Return frozen per-view water state, or nil before a registered domain is encountered.
// ---@return WaterViewState
// ---@return Camera
// ---@return IntRect
// ---@return RenderPath
// ---@return boolean
// ---@param x integer
// ---@param y integer
// ---@return Ray
// ---@param worldPos Vector3
// ---@return IntVector2
// ---@param x integer
// ---@param y integer
// ---@param depth number
// ---@return Vector3
// ---@param targetName string
// ---@param callback fun(success: boolean, image: Image):nil Data-ready callback; image is valid only during callback and raises an error if used afterwards, nil on failure
// ---@return nil
// ---@param targetName string Named render target, captured after this view renders
// ---@param callback fun(success: boolean, texture: CPUTexture):nil Original-format pixels, valid only during callback and raises an error if used afterwards; nil on failure or format fallback
// ---@return nil
export class SourceFacts {
  private constructor() {}
  public static readonly entries: readonly MakerApiEntry[] = [
    {
      source: '.emmylua/Viewport.d.lua',
      line: 5,
      kind: 'class',
      owner: '',
      name: 'Viewport',
      documentation: '',
      invocation: 'global',
      declaration: 'Viewport',
      annotations: [],
    },
    {
      source: '.emmylua/Viewport.d.lua',
      line: 9,
      kind: 'field',
      owner: 'Viewport',
      name: 'scene',
      documentation: '',
      invocation: 'instance',
      declaration: 'scene Scene',
      annotations: [],
    },
    {
      source: '.emmylua/Viewport.d.lua',
      line: 10,
      kind: 'field',
      owner: 'Viewport',
      name: 'camera',
      documentation: '',
      invocation: 'instance',
      declaration: 'camera Camera',
      annotations: [],
    },
    {
      source: '.emmylua/Viewport.d.lua',
      line: 11,
      kind: 'field',
      owner: 'Viewport',
      name: 'cullCamera',
      documentation: '',
      invocation: 'instance',
      declaration: 'cullCamera Camera',
      annotations: [],
    },
    {
      source: '.emmylua/Viewport.d.lua',
      line: 12,
      kind: 'field',
      owner: 'Viewport',
      name: 'rect',
      documentation: '',
      invocation: 'instance',
      declaration: 'rect IntRect',
      annotations: [],
    },
    {
      source: '.emmylua/Viewport.d.lua',
      line: 13,
      kind: 'field',
      owner: 'Viewport',
      name: 'renderPath',
      documentation: '',
      invocation: 'instance',
      declaration: 'renderPath RenderPath',
      annotations: [],
    },
    {
      source: '.emmylua/Viewport.d.lua',
      line: 14,
      kind: 'field',
      owner: 'Viewport',
      name: 'drawDebug',
      documentation: '',
      invocation: 'instance',
      declaration: 'drawDebug boolean',
      annotations: [],
    },
    {
      source: '.emmylua/Viewport.d.lua',
      line: 15,
      kind: 'value',
      owner: '',
      name: 'Viewport',
      documentation: '',
      invocation: 'global',
      declaration: 'Viewport = {}',
      annotations: [
        '@overload fun(scene: Scene, camera: Camera, renderPath?: RenderPath): Viewport',
        '@overload fun(scene: Scene, camera: Camera, rect: IntRect, renderPath?: RenderPath): Viewport',
        '@overload fun(): Viewport',
      ],
    },
    {
      source: '.emmylua/Viewport.d.lua',
      line: 22,
      kind: 'function',
      owner: 'Viewport',
      name: 'new',
      documentation: '',
      invocation: 'static',
      declaration: 'Viewport.new() end',
      annotations: [
        '@overload fun(self: Viewport, scene: Scene, camera: Camera, renderPath?: RenderPath): Viewport',
        '@overload fun(scene: Scene, camera: Camera, renderPath?: RenderPath): Viewport',
        '@overload fun(self: Viewport, scene: Scene, camera: Camera, rect: IntRect, renderPath?: RenderPath): Viewport',
        '@overload fun(scene: Scene, camera: Camera, rect: IntRect, renderPath?: RenderPath): Viewport',
        '@return Viewport',
      ],
    },
    {
      source: '.emmylua/Viewport.d.lua',
      line: 26,
      kind: 'function',
      owner: 'Viewport',
      name: 'SetScene',
      documentation: '',
      invocation: 'instance',
      declaration: 'Viewport:SetScene(scene) end',
      annotations: ['@param scene Scene', '@return nil'],
    },
    {
      source: '.emmylua/Viewport.d.lua',
      line: 30,
      kind: 'function',
      owner: 'Viewport',
      name: 'SetCamera',
      documentation: '',
      invocation: 'instance',
      declaration: 'Viewport:SetCamera(camera) end',
      annotations: ['@param camera Camera', '@return nil'],
    },
    {
      source: '.emmylua/Viewport.d.lua',
      line: 34,
      kind: 'function',
      owner: 'Viewport',
      name: 'SetCullCamera',
      documentation: '',
      invocation: 'instance',
      declaration: 'Viewport:SetCullCamera(camera) end',
      annotations: ['@param camera Camera', '@return nil'],
    },
    {
      source: '.emmylua/Viewport.d.lua',
      line: 38,
      kind: 'function',
      owner: 'Viewport',
      name: 'SetRect',
      documentation: '',
      invocation: 'instance',
      declaration: 'Viewport:SetRect(rect) end',
      annotations: ['@param rect IntRect', '@return nil'],
    },
    {
      source: '.emmylua/Viewport.d.lua',
      line: 42,
      kind: 'function',
      owner: 'Viewport',
      name: 'SetRenderPath',
      documentation: '',
      invocation: 'instance',
      declaration: 'Viewport:SetRenderPath(path) end',
      annotations: ['@param path RenderPath', '@return nil'],
    },
    {
      source: '.emmylua/Viewport.d.lua',
      line: 46,
      kind: 'function',
      owner: 'Viewport',
      name: 'SetRenderPath',
      documentation: '',
      invocation: 'instance',
      declaration: 'Viewport:SetRenderPath(file) end',
      annotations: ['@param file XMLFile', '@return nil'],
    },
    {
      source: '.emmylua/Viewport.d.lua',
      line: 50,
      kind: 'function',
      owner: 'Viewport',
      name: 'SetDrawDebug',
      documentation: '',
      invocation: 'instance',
      declaration: 'Viewport:SetDrawDebug(enable) end',
      annotations: ['@param enable boolean', '@return nil'],
    },
    {
      source: '.emmylua/Viewport.d.lua',
      line: 54,
      kind: 'function',
      owner: 'Viewport',
      name: 'SetViewClusterEnabled',
      documentation: '',
      invocation: 'instance',
      declaration: 'Viewport:SetViewClusterEnabled(enable) end',
      annotations: ['@param enable boolean', '@return nil'],
    },
    {
      source: '.emmylua/Viewport.d.lua',
      line: 57,
      kind: 'function',
      owner: 'Viewport',
      name: 'IsViewClusterEnabled',
      documentation: '',
      invocation: 'instance',
      declaration: 'Viewport:IsViewClusterEnabled() end',
      annotations: ['@return boolean'],
    },
    {
      source: '.emmylua/Viewport.d.lua',
      line: 61,
      kind: 'function',
      owner: 'Viewport',
      name: 'ResetView',
      documentation: 'Discard the view and all temporal histories after an explicit camera cut.',
      invocation: 'instance',
      declaration: 'Viewport:ResetView() end',
      annotations: ['@return nil'],
    },
    {
      source: '.emmylua/Viewport.d.lua',
      line: 64,
      kind: 'function',
      owner: 'Viewport',
      name: 'GetScene',
      documentation: '',
      invocation: 'instance',
      declaration: 'Viewport:GetScene() end',
      annotations: ['@return Scene'],
    },
    {
      source: '.emmylua/Viewport.d.lua',
      line: 67,
      kind: 'function',
      owner: 'Viewport',
      name: 'GetCamera',
      documentation: '',
      invocation: 'instance',
      declaration: 'Viewport:GetCamera() end',
      annotations: ['@return Camera'],
    },
    {
      source: '.emmylua/Viewport.d.lua',
      line: 71,
      kind: 'function',
      owner: 'Viewport',
      name: 'GetWaterState',
      documentation:
        'Return frozen per-view water state, or nil before a registered domain is encountered.',
      invocation: 'instance',
      declaration: 'Viewport:GetWaterState() end',
      annotations: ['@return WaterViewState'],
    },
    {
      source: '.emmylua/Viewport.d.lua',
      line: 74,
      kind: 'function',
      owner: 'Viewport',
      name: 'GetCullCamera',
      documentation: '',
      invocation: 'instance',
      declaration: 'Viewport:GetCullCamera() end',
      annotations: ['@return Camera'],
    },
    {
      source: '.emmylua/Viewport.d.lua',
      line: 77,
      kind: 'function',
      owner: 'Viewport',
      name: 'GetRect',
      documentation: '',
      invocation: 'instance',
      declaration: 'Viewport:GetRect() end',
      annotations: ['@return IntRect'],
    },
    {
      source: '.emmylua/Viewport.d.lua',
      line: 80,
      kind: 'function',
      owner: 'Viewport',
      name: 'GetRenderPath',
      documentation: '',
      invocation: 'instance',
      declaration: 'Viewport:GetRenderPath() end',
      annotations: ['@return RenderPath'],
    },
    {
      source: '.emmylua/Viewport.d.lua',
      line: 83,
      kind: 'function',
      owner: 'Viewport',
      name: 'GetDrawDebug',
      documentation: '',
      invocation: 'instance',
      declaration: 'Viewport:GetDrawDebug() end',
      annotations: ['@return boolean'],
    },
    {
      source: '.emmylua/Viewport.d.lua',
      line: 88,
      kind: 'function',
      owner: 'Viewport',
      name: 'GetScreenRay',
      documentation: '',
      invocation: 'instance',
      declaration: 'Viewport:GetScreenRay(x, y) end',
      annotations: ['@param x integer', '@param y integer', '@return Ray'],
    },
    {
      source: '.emmylua/Viewport.d.lua',
      line: 92,
      kind: 'function',
      owner: 'Viewport',
      name: 'WorldToScreenPoint',
      documentation: '',
      invocation: 'instance',
      declaration: 'Viewport:WorldToScreenPoint(worldPos) end',
      annotations: ['@param worldPos Vector3', '@return IntVector2'],
    },
    {
      source: '.emmylua/Viewport.d.lua',
      line: 98,
      kind: 'function',
      owner: 'Viewport',
      name: 'ScreenToWorldPoint',
      documentation: '',
      invocation: 'instance',
      declaration: 'Viewport:ScreenToWorldPoint(x, y, depth) end',
      annotations: [
        '@param x integer',
        '@param y integer',
        '@param depth number',
        '@return Vector3',
      ],
    },
    {
      source: '.emmylua/Viewport.d.lua',
      line: 103,
      kind: 'function',
      owner: 'Viewport',
      name: 'CaptureRenderTarget',
      documentation: '',
      invocation: 'instance',
      declaration: 'Viewport:CaptureRenderTarget(targetName, callback) end',
      annotations: [
        '@param targetName string',
        '@param callback fun(success: boolean, image: Image):nil Data-ready callback; image is valid only during callback and raises an error if used afterwards, nil on failure',
        '@return nil',
      ],
    },
    {
      source: '.emmylua/Viewport.d.lua',
      line: 108,
      kind: 'function',
      owner: 'Viewport',
      name: 'CaptureRenderTargetCPU',
      documentation: '',
      invocation: 'instance',
      declaration: 'Viewport:CaptureRenderTargetCPU(targetName, callback) end',
      annotations: [
        '@param targetName string Named render target, captured after this view renders',
        '@param callback fun(success: boolean, texture: CPUTexture):nil Original-format pixels, valid only during callback and raises an error if used afterwards; nil on failure or format fallback',
        '@return nil',
      ],
    },
  ]
}
