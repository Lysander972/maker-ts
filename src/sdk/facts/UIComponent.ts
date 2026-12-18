import type { MakerApiEntry } from '../MakerApiFacts.ts'
// ---@meta
// --- Auto-generated from UI/UIComponent
// ---@class UIComponent : Component
// ---@overload fun(): UIComponent
// ---@field root UIElement
// ---@field material Material
// ---@field texture Texture2D
// ---@return UIComponent
// ---@return UIElement
// ---@return Material
// ---@return Texture2D
export class SourceFacts {
  private constructor() {}
  public static readonly entries: readonly MakerApiEntry[] = [
    {
      source: '.emmylua/UIComponent.d.lua',
      line: 5,
      kind: 'class',
      owner: '',
      name: 'UIComponent',
      documentation: '',
      invocation: 'global',
      declaration: 'UIComponent : Component',
      annotations: [],
    },
    {
      source: '.emmylua/UIComponent.d.lua',
      line: 7,
      kind: 'field',
      owner: 'UIComponent',
      name: 'root',
      documentation: '',
      invocation: 'instance',
      declaration: 'root UIElement',
      annotations: [],
    },
    {
      source: '.emmylua/UIComponent.d.lua',
      line: 8,
      kind: 'field',
      owner: 'UIComponent',
      name: 'material',
      documentation: '',
      invocation: 'instance',
      declaration: 'material Material',
      annotations: [],
    },
    {
      source: '.emmylua/UIComponent.d.lua',
      line: 9,
      kind: 'field',
      owner: 'UIComponent',
      name: 'texture',
      documentation: '',
      invocation: 'instance',
      declaration: 'texture Texture2D',
      annotations: [],
    },
    {
      source: '.emmylua/UIComponent.d.lua',
      line: 10,
      kind: 'value',
      owner: '',
      name: 'UIComponent',
      documentation: '',
      invocation: 'global',
      declaration: 'UIComponent = {}',
      annotations: ['@overload fun(): UIComponent'],
    },
    {
      source: '.emmylua/UIComponent.d.lua',
      line: 13,
      kind: 'function',
      owner: 'UIComponent',
      name: 'new',
      documentation: '',
      invocation: 'static',
      declaration: 'UIComponent.new() end',
      annotations: ['@return UIComponent'],
    },
    {
      source: '.emmylua/UIComponent.d.lua',
      line: 16,
      kind: 'function',
      owner: 'UIComponent',
      name: 'GetRoot',
      documentation: '',
      invocation: 'instance',
      declaration: 'UIComponent:GetRoot() end',
      annotations: ['@return UIElement'],
    },
    {
      source: '.emmylua/UIComponent.d.lua',
      line: 19,
      kind: 'function',
      owner: 'UIComponent',
      name: 'GetMaterial',
      documentation: '',
      invocation: 'instance',
      declaration: 'UIComponent:GetMaterial() end',
      annotations: ['@return Material'],
    },
    {
      source: '.emmylua/UIComponent.d.lua',
      line: 22,
      kind: 'function',
      owner: 'UIComponent',
      name: 'GetTexture',
      documentation: '',
      invocation: 'instance',
      declaration: 'UIComponent:GetTexture() end',
      annotations: ['@return Texture2D'],
    },
  ]
}
