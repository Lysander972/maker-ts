import type { MakerApiEntry } from '../MakerApiFacts.ts'
// ---@meta
// --- Auto-generated from Scene/SplinePath
// ---@class SplinePath : Component
// ---@field interpolationMode InterpolationMode
// ---@field speed number
// ---@field length number
// ---@field controlledNode Node
// ---@param point Node
// ---@param index? integer
// ---@return nil
// ---@param point Node
// ---@return nil
// ---@return nil
// ---@param mode InterpolationMode
// ---@return nil
// ---@param factor number
// ---@return nil
// ---@param controlled Node
// ---@return nil
// ---@return InterpolationMode
// ---@return number
// ---@return number
// ---@return Vector3
// ---@return Node
// ---@param factor number
// ---@return Vector3
// ---@param timeStep number
// ---@return nil
// ---@return nil
// ---@return boolean
export class SourceFacts {
  private constructor() {}
  public static readonly entries: readonly MakerApiEntry[] = [
    {
      source: '.emmylua/SplinePath.d.lua',
      line: 5,
      kind: 'class',
      owner: '',
      name: 'SplinePath',
      documentation: '',
      invocation: 'global',
      declaration: 'SplinePath : Component',
      annotations: [],
    },
    {
      source: '.emmylua/SplinePath.d.lua',
      line: 6,
      kind: 'field',
      owner: 'SplinePath',
      name: 'interpolationMode',
      documentation: '',
      invocation: 'instance',
      declaration: 'interpolationMode InterpolationMode',
      annotations: [],
    },
    {
      source: '.emmylua/SplinePath.d.lua',
      line: 7,
      kind: 'field',
      owner: 'SplinePath',
      name: 'speed',
      documentation: '',
      invocation: 'instance',
      declaration: 'speed number',
      annotations: [],
    },
    {
      source: '.emmylua/SplinePath.d.lua',
      line: 8,
      kind: 'field',
      owner: 'SplinePath',
      name: 'length',
      documentation: '',
      invocation: 'instance',
      declaration: 'length number',
      annotations: [],
    },
    {
      source: '.emmylua/SplinePath.d.lua',
      line: 9,
      kind: 'field',
      owner: 'SplinePath',
      name: 'controlledNode',
      documentation: '',
      invocation: 'instance',
      declaration: 'controlledNode Node',
      annotations: [],
    },
    {
      source: '.emmylua/SplinePath.d.lua',
      line: 10,
      kind: 'value',
      owner: '',
      name: 'SplinePath',
      documentation: '',
      invocation: 'global',
      declaration: 'SplinePath = {}',
      annotations: [],
    },
    {
      source: '.emmylua/SplinePath.d.lua',
      line: 15,
      kind: 'function',
      owner: 'SplinePath',
      name: 'AddControlPoint',
      documentation: '',
      invocation: 'instance',
      declaration: 'SplinePath:AddControlPoint(point, index) end',
      annotations: ['@param point Node', '@param index? integer', '@return nil'],
    },
    {
      source: '.emmylua/SplinePath.d.lua',
      line: 19,
      kind: 'function',
      owner: 'SplinePath',
      name: 'RemoveControlPoint',
      documentation: '',
      invocation: 'instance',
      declaration: 'SplinePath:RemoveControlPoint(point) end',
      annotations: ['@param point Node', '@return nil'],
    },
    {
      source: '.emmylua/SplinePath.d.lua',
      line: 22,
      kind: 'function',
      owner: 'SplinePath',
      name: 'ClearControlPoints',
      documentation: '',
      invocation: 'instance',
      declaration: 'SplinePath:ClearControlPoints() end',
      annotations: ['@return nil'],
    },
    {
      source: '.emmylua/SplinePath.d.lua',
      line: 26,
      kind: 'function',
      owner: 'SplinePath',
      name: 'SetInterpolationMode',
      documentation: '',
      invocation: 'instance',
      declaration: 'SplinePath:SetInterpolationMode(mode) end',
      annotations: ['@param mode InterpolationMode', '@return nil'],
    },
    {
      source: '.emmylua/SplinePath.d.lua',
      line: 30,
      kind: 'function',
      owner: 'SplinePath',
      name: 'SetPosition',
      documentation: '',
      invocation: 'instance',
      declaration: 'SplinePath:SetPosition(factor) end',
      annotations: ['@param factor number', '@return nil'],
    },
    {
      source: '.emmylua/SplinePath.d.lua',
      line: 34,
      kind: 'function',
      owner: 'SplinePath',
      name: 'SetControlledNode',
      documentation: '',
      invocation: 'instance',
      declaration: 'SplinePath:SetControlledNode(controlled) end',
      annotations: ['@param controlled Node', '@return nil'],
    },
    {
      source: '.emmylua/SplinePath.d.lua',
      line: 37,
      kind: 'function',
      owner: 'SplinePath',
      name: 'GetInterpolationMode',
      documentation: '',
      invocation: 'instance',
      declaration: 'SplinePath:GetInterpolationMode() end',
      annotations: ['@return InterpolationMode'],
    },
    {
      source: '.emmylua/SplinePath.d.lua',
      line: 40,
      kind: 'function',
      owner: 'SplinePath',
      name: 'GetSpeed',
      documentation: '',
      invocation: 'instance',
      declaration: 'SplinePath:GetSpeed() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/SplinePath.d.lua',
      line: 43,
      kind: 'function',
      owner: 'SplinePath',
      name: 'GetLength',
      documentation: '',
      invocation: 'instance',
      declaration: 'SplinePath:GetLength() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/SplinePath.d.lua',
      line: 46,
      kind: 'function',
      owner: 'SplinePath',
      name: 'GetPosition',
      documentation: '',
      invocation: 'instance',
      declaration: 'SplinePath:GetPosition() end',
      annotations: ['@return Vector3'],
    },
    {
      source: '.emmylua/SplinePath.d.lua',
      line: 49,
      kind: 'function',
      owner: 'SplinePath',
      name: 'GetControlledNode',
      documentation: '',
      invocation: 'instance',
      declaration: 'SplinePath:GetControlledNode() end',
      annotations: ['@return Node'],
    },
    {
      source: '.emmylua/SplinePath.d.lua',
      line: 53,
      kind: 'function',
      owner: 'SplinePath',
      name: 'GetPoint',
      documentation: '',
      invocation: 'instance',
      declaration: 'SplinePath:GetPoint(factor) end',
      annotations: ['@param factor number', '@return Vector3'],
    },
    {
      source: '.emmylua/SplinePath.d.lua',
      line: 57,
      kind: 'function',
      owner: 'SplinePath',
      name: 'Move',
      documentation: '',
      invocation: 'instance',
      declaration: 'SplinePath:Move(timeStep) end',
      annotations: ['@param timeStep number', '@return nil'],
    },
    {
      source: '.emmylua/SplinePath.d.lua',
      line: 60,
      kind: 'function',
      owner: 'SplinePath',
      name: 'Reset',
      documentation: '',
      invocation: 'instance',
      declaration: 'SplinePath:Reset() end',
      annotations: ['@return nil'],
    },
    {
      source: '.emmylua/SplinePath.d.lua',
      line: 63,
      kind: 'function',
      owner: 'SplinePath',
      name: 'IsFinished',
      documentation: '',
      invocation: 'instance',
      declaration: 'SplinePath:IsFinished() end',
      annotations: ['@return boolean'],
    },
  ]
}
