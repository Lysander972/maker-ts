import type { MakerApiEntry } from '../MakerApiFacts.ts'
// ---@meta
// --- Auto-generated from Urho2D/Drawable2D
// ---@class Drawable2D : Drawable
// ---@field layer integer
// ---@field orderInLayer integer
// ---@param layer integer
// ---@return nil
// ---@param orderInLayer integer
// ---@return nil
// ---@return integer
// ---@return integer
// -- Global variables
// ---@type number
export class SourceFacts {
  private constructor() {}
  public static readonly entries: readonly MakerApiEntry[] = [
    {
      source: '.emmylua/Drawable2D.d.lua',
      line: 6,
      kind: 'class',
      owner: '',
      name: 'Drawable2D',
      documentation: '',
      invocation: 'global',
      declaration: 'Drawable2D : Drawable',
      annotations: [],
    },
    {
      source: '.emmylua/Drawable2D.d.lua',
      line: 7,
      kind: 'field',
      owner: 'Drawable2D',
      name: 'layer',
      documentation: '',
      invocation: 'instance',
      declaration: 'layer integer',
      annotations: [],
    },
    {
      source: '.emmylua/Drawable2D.d.lua',
      line: 8,
      kind: 'field',
      owner: 'Drawable2D',
      name: 'orderInLayer',
      documentation: '',
      invocation: 'instance',
      declaration: 'orderInLayer integer',
      annotations: [],
    },
    {
      source: '.emmylua/Drawable2D.d.lua',
      line: 9,
      kind: 'value',
      owner: '',
      name: 'Drawable2D',
      documentation: '',
      invocation: 'global',
      declaration: 'Drawable2D = {}',
      annotations: [],
    },
    {
      source: '.emmylua/Drawable2D.d.lua',
      line: 13,
      kind: 'function',
      owner: 'Drawable2D',
      name: 'SetLayer',
      documentation: '',
      invocation: 'instance',
      declaration: 'Drawable2D:SetLayer(layer) end',
      annotations: ['@param layer integer', '@return nil'],
    },
    {
      source: '.emmylua/Drawable2D.d.lua',
      line: 17,
      kind: 'function',
      owner: 'Drawable2D',
      name: 'SetOrderInLayer',
      documentation: '',
      invocation: 'instance',
      declaration: 'Drawable2D:SetOrderInLayer(orderInLayer) end',
      annotations: ['@param orderInLayer integer', '@return nil'],
    },
    {
      source: '.emmylua/Drawable2D.d.lua',
      line: 20,
      kind: 'function',
      owner: 'Drawable2D',
      name: 'GetLayer',
      documentation: '',
      invocation: 'instance',
      declaration: 'Drawable2D:GetLayer() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/Drawable2D.d.lua',
      line: 23,
      kind: 'function',
      owner: 'Drawable2D',
      name: 'GetOrderInLayer',
      documentation: '',
      invocation: 'instance',
      declaration: 'Drawable2D:GetOrderInLayer() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/Drawable2D.d.lua',
      line: 28,
      kind: 'value',
      owner: '',
      name: 'PIXEL_SIZE',
      documentation: '',
      invocation: 'global',
      declaration: 'PIXEL_SIZE = nil',
      annotations: ['@type number'],
    },
  ]
}
