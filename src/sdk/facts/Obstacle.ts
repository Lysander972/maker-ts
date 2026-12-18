import type { MakerApiEntry } from '../MakerApiFacts.ts'
// ---@meta
// --- Auto-generated from Navigation/Obstacle
// ---@class Obstacle : Component
// ---@field radius number
// ---@field height number
// ---@param depthTest boolean
// ---@return nil
// ---@param radius number
// ---@return nil
// ---@param height number
// ---@return nil
// ---@return number
// ---@return number
export class SourceFacts {
  private constructor() {}
  public static readonly entries: readonly MakerApiEntry[] = [
    {
      source: '.emmylua/Obstacle.d.lua',
      line: 5,
      kind: 'class',
      owner: '',
      name: 'Obstacle',
      documentation: '',
      invocation: 'global',
      declaration: 'Obstacle : Component',
      annotations: [],
    },
    {
      source: '.emmylua/Obstacle.d.lua',
      line: 6,
      kind: 'field',
      owner: 'Obstacle',
      name: 'radius',
      documentation: '',
      invocation: 'instance',
      declaration: 'radius number',
      annotations: [],
    },
    {
      source: '.emmylua/Obstacle.d.lua',
      line: 7,
      kind: 'field',
      owner: 'Obstacle',
      name: 'height',
      documentation: '',
      invocation: 'instance',
      declaration: 'height number',
      annotations: [],
    },
    {
      source: '.emmylua/Obstacle.d.lua',
      line: 8,
      kind: 'value',
      owner: '',
      name: 'Obstacle',
      documentation: '',
      invocation: 'global',
      declaration: 'Obstacle = {}',
      annotations: [],
    },
    {
      source: '.emmylua/Obstacle.d.lua',
      line: 12,
      kind: 'function',
      owner: 'Obstacle',
      name: 'DrawDebugGeometry',
      documentation: '',
      invocation: 'instance',
      declaration: 'Obstacle:DrawDebugGeometry(depthTest) end',
      annotations: ['@param depthTest boolean', '@return nil'],
    },
    {
      source: '.emmylua/Obstacle.d.lua',
      line: 16,
      kind: 'function',
      owner: 'Obstacle',
      name: 'SetRadius',
      documentation: '',
      invocation: 'instance',
      declaration: 'Obstacle:SetRadius(radius) end',
      annotations: ['@param radius number', '@return nil'],
    },
    {
      source: '.emmylua/Obstacle.d.lua',
      line: 20,
      kind: 'function',
      owner: 'Obstacle',
      name: 'SetHeight',
      documentation: '',
      invocation: 'instance',
      declaration: 'Obstacle:SetHeight(height) end',
      annotations: ['@param height number', '@return nil'],
    },
    {
      source: '.emmylua/Obstacle.d.lua',
      line: 23,
      kind: 'function',
      owner: 'Obstacle',
      name: 'GetRadius',
      documentation: '',
      invocation: 'instance',
      declaration: 'Obstacle:GetRadius() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/Obstacle.d.lua',
      line: 26,
      kind: 'function',
      owner: 'Obstacle',
      name: 'GetHeight',
      documentation: '',
      invocation: 'instance',
      declaration: 'Obstacle:GetHeight() end',
      annotations: ['@return number'],
    },
  ]
}
