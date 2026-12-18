import type { MakerApiEntry } from '../MakerApiFacts.ts'
// ---@meta
// --- Auto-generated from Urho2D/ConstraintPrismatic2D
// ---@class ConstraintPrismatic2D : Constraint2D
// ---@field anchor Vector2
// ---@field axis Vector2
// ---@field enableLimit boolean
// ---@field lowerTranslation number
// ---@field upperTranslation number
// ---@field enableMotor boolean
// ---@field maxMotorForce number
// ---@field motorSpeed number
// ---@param anchor Vector2
// ---@return nil
// ---@param axis Vector2
// ---@return nil
// ---@param enableLimit boolean
// ---@return nil
// ---@param lowerTranslation number
// ---@return nil
// ---@param upperTranslation number
// ---@return nil
// ---@param enableMotor boolean
// ---@return nil
// ---@param maxMotorForce number
// ---@return nil
// ---@param motorSpeed number
// ---@return nil
// ---@return Vector2
// ---@return Vector2
// ---@return boolean
// ---@return number
// ---@return number
// ---@return boolean
// ---@return number
// ---@return number
export class SourceFacts {
  private constructor() {}
  public static readonly entries: readonly MakerApiEntry[] = [
    {
      source: '.emmylua/ConstraintPrismatic2D.d.lua',
      line: 5,
      kind: 'class',
      owner: '',
      name: 'ConstraintPrismatic2D',
      documentation: '',
      invocation: 'global',
      declaration: 'ConstraintPrismatic2D : Constraint2D',
      annotations: [],
    },
    {
      source: '.emmylua/ConstraintPrismatic2D.d.lua',
      line: 6,
      kind: 'field',
      owner: 'ConstraintPrismatic2D',
      name: 'anchor',
      documentation: '',
      invocation: 'instance',
      declaration: 'anchor Vector2',
      annotations: [],
    },
    {
      source: '.emmylua/ConstraintPrismatic2D.d.lua',
      line: 7,
      kind: 'field',
      owner: 'ConstraintPrismatic2D',
      name: 'axis',
      documentation: '',
      invocation: 'instance',
      declaration: 'axis Vector2',
      annotations: [],
    },
    {
      source: '.emmylua/ConstraintPrismatic2D.d.lua',
      line: 8,
      kind: 'field',
      owner: 'ConstraintPrismatic2D',
      name: 'enableLimit',
      documentation: '',
      invocation: 'instance',
      declaration: 'enableLimit boolean',
      annotations: [],
    },
    {
      source: '.emmylua/ConstraintPrismatic2D.d.lua',
      line: 9,
      kind: 'field',
      owner: 'ConstraintPrismatic2D',
      name: 'lowerTranslation',
      documentation: '',
      invocation: 'instance',
      declaration: 'lowerTranslation number',
      annotations: [],
    },
    {
      source: '.emmylua/ConstraintPrismatic2D.d.lua',
      line: 10,
      kind: 'field',
      owner: 'ConstraintPrismatic2D',
      name: 'upperTranslation',
      documentation: '',
      invocation: 'instance',
      declaration: 'upperTranslation number',
      annotations: [],
    },
    {
      source: '.emmylua/ConstraintPrismatic2D.d.lua',
      line: 11,
      kind: 'field',
      owner: 'ConstraintPrismatic2D',
      name: 'enableMotor',
      documentation: '',
      invocation: 'instance',
      declaration: 'enableMotor boolean',
      annotations: [],
    },
    {
      source: '.emmylua/ConstraintPrismatic2D.d.lua',
      line: 12,
      kind: 'field',
      owner: 'ConstraintPrismatic2D',
      name: 'maxMotorForce',
      documentation: '',
      invocation: 'instance',
      declaration: 'maxMotorForce number',
      annotations: [],
    },
    {
      source: '.emmylua/ConstraintPrismatic2D.d.lua',
      line: 13,
      kind: 'field',
      owner: 'ConstraintPrismatic2D',
      name: 'motorSpeed',
      documentation: '',
      invocation: 'instance',
      declaration: 'motorSpeed number',
      annotations: [],
    },
    {
      source: '.emmylua/ConstraintPrismatic2D.d.lua',
      line: 14,
      kind: 'value',
      owner: '',
      name: 'ConstraintPrismatic2D',
      documentation: '',
      invocation: 'global',
      declaration: 'ConstraintPrismatic2D = {}',
      annotations: [],
    },
    {
      source: '.emmylua/ConstraintPrismatic2D.d.lua',
      line: 18,
      kind: 'function',
      owner: 'ConstraintPrismatic2D',
      name: 'SetAnchor',
      documentation: '',
      invocation: 'instance',
      declaration: 'ConstraintPrismatic2D:SetAnchor(anchor) end',
      annotations: ['@param anchor Vector2', '@return nil'],
    },
    {
      source: '.emmylua/ConstraintPrismatic2D.d.lua',
      line: 22,
      kind: 'function',
      owner: 'ConstraintPrismatic2D',
      name: 'SetAxis',
      documentation: '',
      invocation: 'instance',
      declaration: 'ConstraintPrismatic2D:SetAxis(axis) end',
      annotations: ['@param axis Vector2', '@return nil'],
    },
    {
      source: '.emmylua/ConstraintPrismatic2D.d.lua',
      line: 26,
      kind: 'function',
      owner: 'ConstraintPrismatic2D',
      name: 'SetEnableLimit',
      documentation: '',
      invocation: 'instance',
      declaration: 'ConstraintPrismatic2D:SetEnableLimit(enableLimit) end',
      annotations: ['@param enableLimit boolean', '@return nil'],
    },
    {
      source: '.emmylua/ConstraintPrismatic2D.d.lua',
      line: 30,
      kind: 'function',
      owner: 'ConstraintPrismatic2D',
      name: 'SetLowerTranslation',
      documentation: '',
      invocation: 'instance',
      declaration: 'ConstraintPrismatic2D:SetLowerTranslation(lowerTranslation) end',
      annotations: ['@param lowerTranslation number', '@return nil'],
    },
    {
      source: '.emmylua/ConstraintPrismatic2D.d.lua',
      line: 34,
      kind: 'function',
      owner: 'ConstraintPrismatic2D',
      name: 'SetUpperTranslation',
      documentation: '',
      invocation: 'instance',
      declaration: 'ConstraintPrismatic2D:SetUpperTranslation(upperTranslation) end',
      annotations: ['@param upperTranslation number', '@return nil'],
    },
    {
      source: '.emmylua/ConstraintPrismatic2D.d.lua',
      line: 38,
      kind: 'function',
      owner: 'ConstraintPrismatic2D',
      name: 'SetEnableMotor',
      documentation: '',
      invocation: 'instance',
      declaration: 'ConstraintPrismatic2D:SetEnableMotor(enableMotor) end',
      annotations: ['@param enableMotor boolean', '@return nil'],
    },
    {
      source: '.emmylua/ConstraintPrismatic2D.d.lua',
      line: 42,
      kind: 'function',
      owner: 'ConstraintPrismatic2D',
      name: 'SetMaxMotorForce',
      documentation: '',
      invocation: 'instance',
      declaration: 'ConstraintPrismatic2D:SetMaxMotorForce(maxMotorForce) end',
      annotations: ['@param maxMotorForce number', '@return nil'],
    },
    {
      source: '.emmylua/ConstraintPrismatic2D.d.lua',
      line: 46,
      kind: 'function',
      owner: 'ConstraintPrismatic2D',
      name: 'SetMotorSpeed',
      documentation: '',
      invocation: 'instance',
      declaration: 'ConstraintPrismatic2D:SetMotorSpeed(motorSpeed) end',
      annotations: ['@param motorSpeed number', '@return nil'],
    },
    {
      source: '.emmylua/ConstraintPrismatic2D.d.lua',
      line: 49,
      kind: 'function',
      owner: 'ConstraintPrismatic2D',
      name: 'GetAnchor',
      documentation: '',
      invocation: 'instance',
      declaration: 'ConstraintPrismatic2D:GetAnchor() end',
      annotations: ['@return Vector2'],
    },
    {
      source: '.emmylua/ConstraintPrismatic2D.d.lua',
      line: 52,
      kind: 'function',
      owner: 'ConstraintPrismatic2D',
      name: 'GetAxis',
      documentation: '',
      invocation: 'instance',
      declaration: 'ConstraintPrismatic2D:GetAxis() end',
      annotations: ['@return Vector2'],
    },
    {
      source: '.emmylua/ConstraintPrismatic2D.d.lua',
      line: 55,
      kind: 'function',
      owner: 'ConstraintPrismatic2D',
      name: 'GetEnableLimit',
      documentation: '',
      invocation: 'instance',
      declaration: 'ConstraintPrismatic2D:GetEnableLimit() end',
      annotations: ['@return boolean'],
    },
    {
      source: '.emmylua/ConstraintPrismatic2D.d.lua',
      line: 58,
      kind: 'function',
      owner: 'ConstraintPrismatic2D',
      name: 'GetLowerTranslation',
      documentation: '',
      invocation: 'instance',
      declaration: 'ConstraintPrismatic2D:GetLowerTranslation() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/ConstraintPrismatic2D.d.lua',
      line: 61,
      kind: 'function',
      owner: 'ConstraintPrismatic2D',
      name: 'GetUpperTranslation',
      documentation: '',
      invocation: 'instance',
      declaration: 'ConstraintPrismatic2D:GetUpperTranslation() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/ConstraintPrismatic2D.d.lua',
      line: 64,
      kind: 'function',
      owner: 'ConstraintPrismatic2D',
      name: 'GetEnableMotor',
      documentation: '',
      invocation: 'instance',
      declaration: 'ConstraintPrismatic2D:GetEnableMotor() end',
      annotations: ['@return boolean'],
    },
    {
      source: '.emmylua/ConstraintPrismatic2D.d.lua',
      line: 67,
      kind: 'function',
      owner: 'ConstraintPrismatic2D',
      name: 'GetMaxMotorForce',
      documentation: '',
      invocation: 'instance',
      declaration: 'ConstraintPrismatic2D:GetMaxMotorForce() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/ConstraintPrismatic2D.d.lua',
      line: 70,
      kind: 'function',
      owner: 'ConstraintPrismatic2D',
      name: 'GetMotorSpeed',
      documentation: '',
      invocation: 'instance',
      declaration: 'ConstraintPrismatic2D:GetMotorSpeed() end',
      annotations: ['@return number'],
    },
  ]
}
