import type { MakerApiEntry } from '../MakerApiFacts.ts'
// ---@meta
// --- Auto-generated from UI/View3D
// ---@class View3D : Window
// ---@overload fun(): View3D
// ---@field format integer
// ---@field autoUpdate boolean
// ---@return View3D
// ---@param scene Scene
// ---@param camera Camera
// ---@param ownScene? boolean
// ---@return nil
// ---@param format integer
// ---@return nil
// ---@param enable boolean
// ---@return nil
// ---@return nil
// ---@return integer
// ---@return boolean
// ---@return Scene
// ---@return Node
// ---@return Texture2D
// ---@return Texture2D
// ---@return Viewport
export class SourceFacts {
  private constructor() {}
  public static readonly entries: readonly MakerApiEntry[] = [
    {
      source: '.emmylua/View3D.d.lua',
      line: 5,
      kind: 'class',
      owner: '',
      name: 'View3D',
      documentation: '',
      invocation: 'global',
      declaration: 'View3D : Window',
      annotations: [],
    },
    {
      source: '.emmylua/View3D.d.lua',
      line: 7,
      kind: 'field',
      owner: 'View3D',
      name: 'format',
      documentation: '',
      invocation: 'instance',
      declaration: 'format integer',
      annotations: [],
    },
    {
      source: '.emmylua/View3D.d.lua',
      line: 8,
      kind: 'field',
      owner: 'View3D',
      name: 'autoUpdate',
      documentation: '',
      invocation: 'instance',
      declaration: 'autoUpdate boolean',
      annotations: [],
    },
    {
      source: '.emmylua/View3D.d.lua',
      line: 9,
      kind: 'value',
      owner: '',
      name: 'View3D',
      documentation: '',
      invocation: 'global',
      declaration: 'View3D = {}',
      annotations: ['@overload fun(): View3D'],
    },
    {
      source: '.emmylua/View3D.d.lua',
      line: 12,
      kind: 'function',
      owner: 'View3D',
      name: 'new',
      documentation: '',
      invocation: 'static',
      declaration: 'View3D.new() end',
      annotations: ['@return View3D'],
    },
    {
      source: '.emmylua/View3D.d.lua',
      line: 18,
      kind: 'function',
      owner: 'View3D',
      name: 'SetView',
      documentation: '',
      invocation: 'instance',
      declaration: 'View3D:SetView(scene, camera, ownScene) end',
      annotations: [
        '@param scene Scene',
        '@param camera Camera',
        '@param ownScene? boolean',
        '@return nil',
      ],
    },
    {
      source: '.emmylua/View3D.d.lua',
      line: 22,
      kind: 'function',
      owner: 'View3D',
      name: 'SetFormat',
      documentation: '',
      invocation: 'instance',
      declaration: 'View3D:SetFormat(format) end',
      annotations: ['@param format integer', '@return nil'],
    },
    {
      source: '.emmylua/View3D.d.lua',
      line: 26,
      kind: 'function',
      owner: 'View3D',
      name: 'SetAutoUpdate',
      documentation: '',
      invocation: 'instance',
      declaration: 'View3D:SetAutoUpdate(enable) end',
      annotations: ['@param enable boolean', '@return nil'],
    },
    {
      source: '.emmylua/View3D.d.lua',
      line: 29,
      kind: 'function',
      owner: 'View3D',
      name: 'QueueUpdate',
      documentation: '',
      invocation: 'instance',
      declaration: 'View3D:QueueUpdate() end',
      annotations: ['@return nil'],
    },
    {
      source: '.emmylua/View3D.d.lua',
      line: 32,
      kind: 'function',
      owner: 'View3D',
      name: 'GetFormat',
      documentation: '',
      invocation: 'instance',
      declaration: 'View3D:GetFormat() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/View3D.d.lua',
      line: 35,
      kind: 'function',
      owner: 'View3D',
      name: 'GetAutoUpdate',
      documentation: '',
      invocation: 'instance',
      declaration: 'View3D:GetAutoUpdate() end',
      annotations: ['@return boolean'],
    },
    {
      source: '.emmylua/View3D.d.lua',
      line: 38,
      kind: 'function',
      owner: 'View3D',
      name: 'GetScene',
      documentation: '',
      invocation: 'instance',
      declaration: 'View3D:GetScene() end',
      annotations: ['@return Scene'],
    },
    {
      source: '.emmylua/View3D.d.lua',
      line: 41,
      kind: 'function',
      owner: 'View3D',
      name: 'GetCameraNode',
      documentation: '',
      invocation: 'instance',
      declaration: 'View3D:GetCameraNode() end',
      annotations: ['@return Node'],
    },
    {
      source: '.emmylua/View3D.d.lua',
      line: 44,
      kind: 'function',
      owner: 'View3D',
      name: 'GetRenderTexture',
      documentation: '',
      invocation: 'instance',
      declaration: 'View3D:GetRenderTexture() end',
      annotations: ['@return Texture2D'],
    },
    {
      source: '.emmylua/View3D.d.lua',
      line: 47,
      kind: 'function',
      owner: 'View3D',
      name: 'GetDepthTexture',
      documentation: '',
      invocation: 'instance',
      declaration: 'View3D:GetDepthTexture() end',
      annotations: ['@return Texture2D'],
    },
    {
      source: '.emmylua/View3D.d.lua',
      line: 50,
      kind: 'function',
      owner: 'View3D',
      name: 'GetViewport',
      documentation: '',
      invocation: 'instance',
      declaration: 'View3D:GetViewport() end',
      annotations: ['@return Viewport'],
    },
  ]
}
