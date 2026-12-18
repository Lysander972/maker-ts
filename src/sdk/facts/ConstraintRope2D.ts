import type { MakerApiEntry } from '../MakerApiFacts.ts'
// ---@meta
// --- Auto-generated from Urho2D/ConstraintRope2D
// ---@class ConstraintRope2D : Constraint2D
// ---@field ownerBodyAnchor Vector2
// ---@field otherBodyAnchor Vector2
// ---@field maxLength number
// ---@param anchor Vector2
// ---@return nil
// ---@param anchor Vector2
// ---@return nil
// ---@param maxLength number
// ---@return nil
// ---@return Vector2
// ---@return Vector2
// ---@return number
export class SourceFacts {
  private constructor() {}
  public static readonly entries: readonly MakerApiEntry[] = [
    {
      source: '.emmylua/ConstraintRope2D.d.lua',
      line: 5,
      kind: 'class',
      owner: '',
      name: 'ConstraintRope2D',
      documentation: '',
      invocation: 'global',
      declaration: 'ConstraintRope2D : Constraint2D',
      annotations: [],
    },
    {
      source: '.emmylua/ConstraintRope2D.d.lua',
      line: 6,
      kind: 'field',
      owner: 'ConstraintRope2D',
      name: 'ownerBodyAnchor',
      documentation: '',
      invocation: 'instance',
      declaration: 'ownerBodyAnchor Vector2',
      annotations: [],
    },
    {
      source: '.emmylua/ConstraintRope2D.d.lua',
      line: 7,
      kind: 'field',
      owner: 'ConstraintRope2D',
      name: 'otherBodyAnchor',
      documentation: '',
      invocation: 'instance',
      declaration: 'otherBodyAnchor Vector2',
      annotations: [],
    },
    {
      source: '.emmylua/ConstraintRope2D.d.lua',
      line: 8,
      kind: 'field',
      owner: 'ConstraintRope2D',
      name: 'maxLength',
      documentation: '',
      invocation: 'instance',
      declaration: 'maxLength number',
      annotations: [],
    },
    {
      source: '.emmylua/ConstraintRope2D.d.lua',
      line: 9,
      kind: 'value',
      owner: '',
      name: 'ConstraintRope2D',
      documentation: '',
      invocation: 'global',
      declaration: 'ConstraintRope2D = {}',
      annotations: [],
    },
    {
      source: '.emmylua/ConstraintRope2D.d.lua',
      line: 13,
      kind: 'function',
      owner: 'ConstraintRope2D',
      name: 'SetOwnerBodyAnchor',
      documentation: '',
      invocation: 'instance',
      declaration: 'ConstraintRope2D:SetOwnerBodyAnchor(anchor) end',
      annotations: ['@param anchor Vector2', '@return nil'],
    },
    {
      source: '.emmylua/ConstraintRope2D.d.lua',
      line: 17,
      kind: 'function',
      owner: 'ConstraintRope2D',
      name: 'SetOtherBodyAnchor',
      documentation: '',
      invocation: 'instance',
      declaration: 'ConstraintRope2D:SetOtherBodyAnchor(anchor) end',
      annotations: ['@param anchor Vector2', '@return nil'],
    },
    {
      source: '.emmylua/ConstraintRope2D.d.lua',
      line: 21,
      kind: 'function',
      owner: 'ConstraintRope2D',
      name: 'SetMaxLength',
      documentation: '',
      invocation: 'instance',
      declaration: 'ConstraintRope2D:SetMaxLength(maxLength) end',
      annotations: ['@param maxLength number', '@return nil'],
    },
    {
      source: '.emmylua/ConstraintRope2D.d.lua',
      line: 24,
      kind: 'function',
      owner: 'ConstraintRope2D',
      name: 'GetOwnerBodyAnchor',
      documentation: '',
      invocation: 'instance',
      declaration: 'ConstraintRope2D:GetOwnerBodyAnchor() end',
      annotations: ['@return Vector2'],
    },
    {
      source: '.emmylua/ConstraintRope2D.d.lua',
      line: 27,
      kind: 'function',
      owner: 'ConstraintRope2D',
      name: 'GetOtherBodyAnchor',
      documentation: '',
      invocation: 'instance',
      declaration: 'ConstraintRope2D:GetOtherBodyAnchor() end',
      annotations: ['@return Vector2'],
    },
    {
      source: '.emmylua/ConstraintRope2D.d.lua',
      line: 30,
      kind: 'function',
      owner: 'ConstraintRope2D',
      name: 'GetMaxLength',
      documentation: '',
      invocation: 'instance',
      declaration: 'ConstraintRope2D:GetMaxLength() end',
      annotations: ['@return number'],
    },
  ]
}
