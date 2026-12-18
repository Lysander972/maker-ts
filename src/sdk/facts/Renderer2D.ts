import type { MakerApiEntry } from '../MakerApiFacts.ts'
// ---@meta
// --- Auto-generated from Urho2D/Renderer2D
// ---@class Renderer2D : Drawable
// ---@param drawable Drawable2D
// ---@return nil
// ---@param drawable Drawable2D
// ---@return nil
// ---@param texture Texture2D
// ---@param blendMode BlendMode
// ---@return Material
export class SourceFacts {
  private constructor() {}
  public static readonly entries: readonly MakerApiEntry[] = [
    {
      source: '.emmylua/Renderer2D.d.lua',
      line: 5,
      kind: 'class',
      owner: '',
      name: 'Renderer2D',
      documentation: '',
      invocation: 'global',
      declaration: 'Renderer2D : Drawable',
      annotations: [],
    },
    {
      source: '.emmylua/Renderer2D.d.lua',
      line: 6,
      kind: 'value',
      owner: '',
      name: 'Renderer2D',
      documentation: '',
      invocation: 'global',
      declaration: 'Renderer2D = {}',
      annotations: [],
    },
    {
      source: '.emmylua/Renderer2D.d.lua',
      line: 10,
      kind: 'function',
      owner: 'Renderer2D',
      name: 'AddDrawable',
      documentation: '',
      invocation: 'instance',
      declaration: 'Renderer2D:AddDrawable(drawable) end',
      annotations: ['@param drawable Drawable2D', '@return nil'],
    },
    {
      source: '.emmylua/Renderer2D.d.lua',
      line: 14,
      kind: 'function',
      owner: 'Renderer2D',
      name: 'RemoveDrawable',
      documentation: '',
      invocation: 'instance',
      declaration: 'Renderer2D:RemoveDrawable(drawable) end',
      annotations: ['@param drawable Drawable2D', '@return nil'],
    },
    {
      source: '.emmylua/Renderer2D.d.lua',
      line: 19,
      kind: 'function',
      owner: 'Renderer2D',
      name: 'GetMaterial',
      documentation: '',
      invocation: 'instance',
      declaration: 'Renderer2D:GetMaterial(texture, blendMode) end',
      annotations: ['@param texture Texture2D', '@param blendMode BlendMode', '@return Material'],
    },
  ]
}
