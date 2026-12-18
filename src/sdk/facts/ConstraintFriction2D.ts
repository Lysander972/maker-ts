import type { MakerApiEntry } from '../MakerApiFacts.ts'
// ---@meta
// --- Auto-generated from Urho2D/ConstraintFriction2D
// ---@class ConstraintFriction2D : Constraint2D
// ---@field anchor Vector2
// ---@field maxForce number
// ---@field maxTorque number
// ---@param anchor Vector2
// ---@return nil
// ---@param maxForce number
// ---@return nil
// ---@param maxTorque number
// ---@return nil
// ---@return Vector2
// ---@return number
// ---@return number
export class SourceFacts {
  private constructor() {}
  public static readonly entries: readonly MakerApiEntry[] = [
    {
      source: '.emmylua/ConstraintFriction2D.d.lua',
      line: 5,
      kind: 'class',
      owner: '',
      name: 'ConstraintFriction2D',
      documentation: '',
      invocation: 'global',
      declaration: 'ConstraintFriction2D : Constraint2D',
      annotations: [],
    },
    {
      source: '.emmylua/ConstraintFriction2D.d.lua',
      line: 6,
      kind: 'field',
      owner: 'ConstraintFriction2D',
      name: 'anchor',
      documentation: '',
      invocation: 'instance',
      declaration: 'anchor Vector2',
      annotations: [],
    },
    {
      source: '.emmylua/ConstraintFriction2D.d.lua',
      line: 7,
      kind: 'field',
      owner: 'ConstraintFriction2D',
      name: 'maxForce',
      documentation: '',
      invocation: 'instance',
      declaration: 'maxForce number',
      annotations: [],
    },
    {
      source: '.emmylua/ConstraintFriction2D.d.lua',
      line: 8,
      kind: 'field',
      owner: 'ConstraintFriction2D',
      name: 'maxTorque',
      documentation: '',
      invocation: 'instance',
      declaration: 'maxTorque number',
      annotations: [],
    },
    {
      source: '.emmylua/ConstraintFriction2D.d.lua',
      line: 9,
      kind: 'value',
      owner: '',
      name: 'ConstraintFriction2D',
      documentation: '',
      invocation: 'global',
      declaration: 'ConstraintFriction2D = {}',
      annotations: [],
    },
    {
      source: '.emmylua/ConstraintFriction2D.d.lua',
      line: 13,
      kind: 'function',
      owner: 'ConstraintFriction2D',
      name: 'SetAnchor',
      documentation: '',
      invocation: 'instance',
      declaration: 'ConstraintFriction2D:SetAnchor(anchor) end',
      annotations: ['@param anchor Vector2', '@return nil'],
    },
    {
      source: '.emmylua/ConstraintFriction2D.d.lua',
      line: 17,
      kind: 'function',
      owner: 'ConstraintFriction2D',
      name: 'SetMaxForce',
      documentation: '',
      invocation: 'instance',
      declaration: 'ConstraintFriction2D:SetMaxForce(maxForce) end',
      annotations: ['@param maxForce number', '@return nil'],
    },
    {
      source: '.emmylua/ConstraintFriction2D.d.lua',
      line: 21,
      kind: 'function',
      owner: 'ConstraintFriction2D',
      name: 'SetMaxTorque',
      documentation: '',
      invocation: 'instance',
      declaration: 'ConstraintFriction2D:SetMaxTorque(maxTorque) end',
      annotations: ['@param maxTorque number', '@return nil'],
    },
    {
      source: '.emmylua/ConstraintFriction2D.d.lua',
      line: 24,
      kind: 'function',
      owner: 'ConstraintFriction2D',
      name: 'GetAnchor',
      documentation: '',
      invocation: 'instance',
      declaration: 'ConstraintFriction2D:GetAnchor() end',
      annotations: ['@return Vector2'],
    },
    {
      source: '.emmylua/ConstraintFriction2D.d.lua',
      line: 27,
      kind: 'function',
      owner: 'ConstraintFriction2D',
      name: 'GetMaxForce',
      documentation: '',
      invocation: 'instance',
      declaration: 'ConstraintFriction2D:GetMaxForce() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/ConstraintFriction2D.d.lua',
      line: 30,
      kind: 'function',
      owner: 'ConstraintFriction2D',
      name: 'GetMaxTorque',
      documentation: '',
      invocation: 'instance',
      declaration: 'ConstraintFriction2D:GetMaxTorque() end',
      annotations: ['@return number'],
    },
  ]
}
