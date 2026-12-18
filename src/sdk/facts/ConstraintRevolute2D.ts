import type { MakerApiEntry } from '../MakerApiFacts.ts'
// ---@meta
// --- Auto-generated from Urho2D/ConstraintRevolute2D
// ---@class ConstraintRevolute2D : Constraint2D
// ---@field anchor Vector2
// ---@field enableLimit boolean
// ---@field lowerAngle number
// ---@field upperAngle number
// ---@field enableMotor boolean
// ---@field motorSpeed number
// ---@field maxMotorTorque number
// ---@param anchor Vector2
// ---@return nil
// ---@param enableLimit boolean
// ---@return nil
// ---@param lowerAngle number
// ---@return nil
// ---@param upperAngle number
// ---@return nil
// ---@param enableMotor boolean
// ---@return nil
// ---@param motorSpeed number
// ---@return nil
// ---@param maxMotorTorque number
// ---@return nil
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
      source: '.emmylua/ConstraintRevolute2D.d.lua',
      line: 5,
      kind: 'class',
      owner: '',
      name: 'ConstraintRevolute2D',
      documentation: '',
      invocation: 'global',
      declaration: 'ConstraintRevolute2D : Constraint2D',
      annotations: [],
    },
    {
      source: '.emmylua/ConstraintRevolute2D.d.lua',
      line: 6,
      kind: 'field',
      owner: 'ConstraintRevolute2D',
      name: 'anchor',
      documentation: '',
      invocation: 'instance',
      declaration: 'anchor Vector2',
      annotations: [],
    },
    {
      source: '.emmylua/ConstraintRevolute2D.d.lua',
      line: 7,
      kind: 'field',
      owner: 'ConstraintRevolute2D',
      name: 'enableLimit',
      documentation: '',
      invocation: 'instance',
      declaration: 'enableLimit boolean',
      annotations: [],
    },
    {
      source: '.emmylua/ConstraintRevolute2D.d.lua',
      line: 8,
      kind: 'field',
      owner: 'ConstraintRevolute2D',
      name: 'lowerAngle',
      documentation: '',
      invocation: 'instance',
      declaration: 'lowerAngle number',
      annotations: [],
    },
    {
      source: '.emmylua/ConstraintRevolute2D.d.lua',
      line: 9,
      kind: 'field',
      owner: 'ConstraintRevolute2D',
      name: 'upperAngle',
      documentation: '',
      invocation: 'instance',
      declaration: 'upperAngle number',
      annotations: [],
    },
    {
      source: '.emmylua/ConstraintRevolute2D.d.lua',
      line: 10,
      kind: 'field',
      owner: 'ConstraintRevolute2D',
      name: 'enableMotor',
      documentation: '',
      invocation: 'instance',
      declaration: 'enableMotor boolean',
      annotations: [],
    },
    {
      source: '.emmylua/ConstraintRevolute2D.d.lua',
      line: 11,
      kind: 'field',
      owner: 'ConstraintRevolute2D',
      name: 'motorSpeed',
      documentation: '',
      invocation: 'instance',
      declaration: 'motorSpeed number',
      annotations: [],
    },
    {
      source: '.emmylua/ConstraintRevolute2D.d.lua',
      line: 12,
      kind: 'field',
      owner: 'ConstraintRevolute2D',
      name: 'maxMotorTorque',
      documentation: '',
      invocation: 'instance',
      declaration: 'maxMotorTorque number',
      annotations: [],
    },
    {
      source: '.emmylua/ConstraintRevolute2D.d.lua',
      line: 13,
      kind: 'value',
      owner: '',
      name: 'ConstraintRevolute2D',
      documentation: '',
      invocation: 'global',
      declaration: 'ConstraintRevolute2D = {}',
      annotations: [],
    },
    {
      source: '.emmylua/ConstraintRevolute2D.d.lua',
      line: 17,
      kind: 'function',
      owner: 'ConstraintRevolute2D',
      name: 'SetAnchor',
      documentation: '',
      invocation: 'instance',
      declaration: 'ConstraintRevolute2D:SetAnchor(anchor) end',
      annotations: ['@param anchor Vector2', '@return nil'],
    },
    {
      source: '.emmylua/ConstraintRevolute2D.d.lua',
      line: 21,
      kind: 'function',
      owner: 'ConstraintRevolute2D',
      name: 'SetEnableLimit',
      documentation: '',
      invocation: 'instance',
      declaration: 'ConstraintRevolute2D:SetEnableLimit(enableLimit) end',
      annotations: ['@param enableLimit boolean', '@return nil'],
    },
    {
      source: '.emmylua/ConstraintRevolute2D.d.lua',
      line: 25,
      kind: 'function',
      owner: 'ConstraintRevolute2D',
      name: 'SetLowerAngle',
      documentation: '',
      invocation: 'instance',
      declaration: 'ConstraintRevolute2D:SetLowerAngle(lowerAngle) end',
      annotations: ['@param lowerAngle number', '@return nil'],
    },
    {
      source: '.emmylua/ConstraintRevolute2D.d.lua',
      line: 29,
      kind: 'function',
      owner: 'ConstraintRevolute2D',
      name: 'SetUpperAngle',
      documentation: '',
      invocation: 'instance',
      declaration: 'ConstraintRevolute2D:SetUpperAngle(upperAngle) end',
      annotations: ['@param upperAngle number', '@return nil'],
    },
    {
      source: '.emmylua/ConstraintRevolute2D.d.lua',
      line: 33,
      kind: 'function',
      owner: 'ConstraintRevolute2D',
      name: 'SetEnableMotor',
      documentation: '',
      invocation: 'instance',
      declaration: 'ConstraintRevolute2D:SetEnableMotor(enableMotor) end',
      annotations: ['@param enableMotor boolean', '@return nil'],
    },
    {
      source: '.emmylua/ConstraintRevolute2D.d.lua',
      line: 37,
      kind: 'function',
      owner: 'ConstraintRevolute2D',
      name: 'SetMotorSpeed',
      documentation: '',
      invocation: 'instance',
      declaration: 'ConstraintRevolute2D:SetMotorSpeed(motorSpeed) end',
      annotations: ['@param motorSpeed number', '@return nil'],
    },
    {
      source: '.emmylua/ConstraintRevolute2D.d.lua',
      line: 41,
      kind: 'function',
      owner: 'ConstraintRevolute2D',
      name: 'SetMaxMotorTorque',
      documentation: '',
      invocation: 'instance',
      declaration: 'ConstraintRevolute2D:SetMaxMotorTorque(maxMotorTorque) end',
      annotations: ['@param maxMotorTorque number', '@return nil'],
    },
    {
      source: '.emmylua/ConstraintRevolute2D.d.lua',
      line: 44,
      kind: 'function',
      owner: 'ConstraintRevolute2D',
      name: 'GetAnchor',
      documentation: '',
      invocation: 'instance',
      declaration: 'ConstraintRevolute2D:GetAnchor() end',
      annotations: ['@return Vector2'],
    },
    {
      source: '.emmylua/ConstraintRevolute2D.d.lua',
      line: 47,
      kind: 'function',
      owner: 'ConstraintRevolute2D',
      name: 'GetEnableLimit',
      documentation: '',
      invocation: 'instance',
      declaration: 'ConstraintRevolute2D:GetEnableLimit() end',
      annotations: ['@return boolean'],
    },
    {
      source: '.emmylua/ConstraintRevolute2D.d.lua',
      line: 50,
      kind: 'function',
      owner: 'ConstraintRevolute2D',
      name: 'GetLowerAngle',
      documentation: '',
      invocation: 'instance',
      declaration: 'ConstraintRevolute2D:GetLowerAngle() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/ConstraintRevolute2D.d.lua',
      line: 53,
      kind: 'function',
      owner: 'ConstraintRevolute2D',
      name: 'GetUpperAngle',
      documentation: '',
      invocation: 'instance',
      declaration: 'ConstraintRevolute2D:GetUpperAngle() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/ConstraintRevolute2D.d.lua',
      line: 56,
      kind: 'function',
      owner: 'ConstraintRevolute2D',
      name: 'GetEnableMotor',
      documentation: '',
      invocation: 'instance',
      declaration: 'ConstraintRevolute2D:GetEnableMotor() end',
      annotations: ['@return boolean'],
    },
    {
      source: '.emmylua/ConstraintRevolute2D.d.lua',
      line: 59,
      kind: 'function',
      owner: 'ConstraintRevolute2D',
      name: 'GetMotorSpeed',
      documentation: '',
      invocation: 'instance',
      declaration: 'ConstraintRevolute2D:GetMotorSpeed() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/ConstraintRevolute2D.d.lua',
      line: 62,
      kind: 'function',
      owner: 'ConstraintRevolute2D',
      name: 'GetMaxMotorTorque',
      documentation: '',
      invocation: 'instance',
      declaration: 'ConstraintRevolute2D:GetMaxMotorTorque() end',
      annotations: ['@return number'],
    },
  ]
}
