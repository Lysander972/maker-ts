import type { MakerApiEntry } from '../MakerApiFacts.ts'
// ---@meta
// --- Auto-generated from IK/IKConstraint
// ---@class IKConstraint : Component
// ---@return number
// ---@param stiffness number
// ---@return nil
// ---@return number
// ---@param stretchiness number
// ---@return nil
// ---@return Vector2
// ---@param lengthConstraints Vector2
// ---@return nil
export class SourceFacts {
  private constructor() {}
  public static readonly entries: readonly MakerApiEntry[] = [
    {
      source: '.emmylua/IKConstraint.d.lua',
      line: 5,
      kind: 'class',
      owner: '',
      name: 'IKConstraint',
      documentation: '',
      invocation: 'global',
      declaration: 'IKConstraint : Component',
      annotations: [],
    },
    {
      source: '.emmylua/IKConstraint.d.lua',
      line: 6,
      kind: 'value',
      owner: '',
      name: 'IKConstraint',
      documentation: '',
      invocation: 'global',
      declaration: 'IKConstraint = {}',
      annotations: [],
    },
    {
      source: '.emmylua/IKConstraint.d.lua',
      line: 9,
      kind: 'function',
      owner: 'IKConstraint',
      name: 'GetStiffness',
      documentation: '',
      invocation: 'instance',
      declaration: 'IKConstraint:GetStiffness() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/IKConstraint.d.lua',
      line: 13,
      kind: 'function',
      owner: 'IKConstraint',
      name: 'SetStiffness',
      documentation: '',
      invocation: 'instance',
      declaration: 'IKConstraint:SetStiffness(stiffness) end',
      annotations: ['@param stiffness number', '@return nil'],
    },
    {
      source: '.emmylua/IKConstraint.d.lua',
      line: 16,
      kind: 'function',
      owner: 'IKConstraint',
      name: 'GetStretchiness',
      documentation: '',
      invocation: 'instance',
      declaration: 'IKConstraint:GetStretchiness() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/IKConstraint.d.lua',
      line: 20,
      kind: 'function',
      owner: 'IKConstraint',
      name: 'SetStretchiness',
      documentation: '',
      invocation: 'instance',
      declaration: 'IKConstraint:SetStretchiness(stretchiness) end',
      annotations: ['@param stretchiness number', '@return nil'],
    },
    {
      source: '.emmylua/IKConstraint.d.lua',
      line: 23,
      kind: 'function',
      owner: 'IKConstraint',
      name: 'GetLengthConstraints',
      documentation: '',
      invocation: 'instance',
      declaration: 'IKConstraint:GetLengthConstraints() end',
      annotations: ['@return Vector2'],
    },
    {
      source: '.emmylua/IKConstraint.d.lua',
      line: 27,
      kind: 'function',
      owner: 'IKConstraint',
      name: 'SetLengthConstraints',
      documentation: '',
      invocation: 'instance',
      declaration: 'IKConstraint:SetLengthConstraints(lengthConstraints) end',
      annotations: ['@param lengthConstraints Vector2', '@return nil'],
    },
  ]
}
