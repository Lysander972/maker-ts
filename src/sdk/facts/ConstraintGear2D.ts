import type { MakerApiEntry } from '../MakerApiFacts.ts'
// ---@meta
// --- Auto-generated from Urho2D/ConstraintGear2D
// ---@class ConstraintGear2D : Constraint2D
// ---@field ownerConstraint Constraint2D
// ---@field otherConstraint Constraint2D
// ---@field ratio number
// ---@param constraint Constraint2D
// ---@return nil
// ---@param constraint Constraint2D
// ---@return nil
// ---@param ratio number
// ---@return nil
// ---@return Constraint2D
// ---@return Constraint2D
// ---@return number
export class SourceFacts {
  private constructor() {}
  public static readonly entries: readonly MakerApiEntry[] = [
    {
      source: '.emmylua/ConstraintGear2D.d.lua',
      line: 5,
      kind: 'class',
      owner: '',
      name: 'ConstraintGear2D',
      documentation: '',
      invocation: 'global',
      declaration: 'ConstraintGear2D : Constraint2D',
      annotations: [],
    },
    {
      source: '.emmylua/ConstraintGear2D.d.lua',
      line: 6,
      kind: 'field',
      owner: 'ConstraintGear2D',
      name: 'ownerConstraint',
      documentation: '',
      invocation: 'instance',
      declaration: 'ownerConstraint Constraint2D',
      annotations: [],
    },
    {
      source: '.emmylua/ConstraintGear2D.d.lua',
      line: 7,
      kind: 'field',
      owner: 'ConstraintGear2D',
      name: 'otherConstraint',
      documentation: '',
      invocation: 'instance',
      declaration: 'otherConstraint Constraint2D',
      annotations: [],
    },
    {
      source: '.emmylua/ConstraintGear2D.d.lua',
      line: 8,
      kind: 'field',
      owner: 'ConstraintGear2D',
      name: 'ratio',
      documentation: '',
      invocation: 'instance',
      declaration: 'ratio number',
      annotations: [],
    },
    {
      source: '.emmylua/ConstraintGear2D.d.lua',
      line: 9,
      kind: 'value',
      owner: '',
      name: 'ConstraintGear2D',
      documentation: '',
      invocation: 'global',
      declaration: 'ConstraintGear2D = {}',
      annotations: [],
    },
    {
      source: '.emmylua/ConstraintGear2D.d.lua',
      line: 13,
      kind: 'function',
      owner: 'ConstraintGear2D',
      name: 'SetOwnerConstraint',
      documentation: '',
      invocation: 'instance',
      declaration: 'ConstraintGear2D:SetOwnerConstraint(constraint) end',
      annotations: ['@param constraint Constraint2D', '@return nil'],
    },
    {
      source: '.emmylua/ConstraintGear2D.d.lua',
      line: 17,
      kind: 'function',
      owner: 'ConstraintGear2D',
      name: 'SetOtherConstraint',
      documentation: '',
      invocation: 'instance',
      declaration: 'ConstraintGear2D:SetOtherConstraint(constraint) end',
      annotations: ['@param constraint Constraint2D', '@return nil'],
    },
    {
      source: '.emmylua/ConstraintGear2D.d.lua',
      line: 21,
      kind: 'function',
      owner: 'ConstraintGear2D',
      name: 'SetRatio',
      documentation: '',
      invocation: 'instance',
      declaration: 'ConstraintGear2D:SetRatio(ratio) end',
      annotations: ['@param ratio number', '@return nil'],
    },
    {
      source: '.emmylua/ConstraintGear2D.d.lua',
      line: 24,
      kind: 'function',
      owner: 'ConstraintGear2D',
      name: 'GetOwnerConstraint',
      documentation: '',
      invocation: 'instance',
      declaration: 'ConstraintGear2D:GetOwnerConstraint() end',
      annotations: ['@return Constraint2D'],
    },
    {
      source: '.emmylua/ConstraintGear2D.d.lua',
      line: 27,
      kind: 'function',
      owner: 'ConstraintGear2D',
      name: 'GetOtherConstraint',
      documentation: '',
      invocation: 'instance',
      declaration: 'ConstraintGear2D:GetOtherConstraint() end',
      annotations: ['@return Constraint2D'],
    },
    {
      source: '.emmylua/ConstraintGear2D.d.lua',
      line: 30,
      kind: 'function',
      owner: 'ConstraintGear2D',
      name: 'GetRatio',
      documentation: '',
      invocation: 'instance',
      declaration: 'ConstraintGear2D:GetRatio() end',
      annotations: ['@return number'],
    },
  ]
}
