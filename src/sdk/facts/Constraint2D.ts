import type { MakerApiEntry } from '../MakerApiFacts.ts'
// ---@meta
// --- Auto-generated from Urho2D/Constraint2D
// ---@class Constraint2D : Component
// ---@field ownerBody RigidBody2D
// ---@field otherBody RigidBody2D
// ---@field collideConnected boolean
// ---@param body RigidBody2D
// ---@return nil
// ---@param collideConnected boolean
// ---@return nil
// ---@return RigidBody2D
// ---@return RigidBody2D
// ---@return boolean
export class SourceFacts {
  private constructor() {}
  public static readonly entries: readonly MakerApiEntry[] = [
    {
      source: '.emmylua/Constraint2D.d.lua',
      line: 5,
      kind: 'class',
      owner: '',
      name: 'Constraint2D',
      documentation: '',
      invocation: 'global',
      declaration: 'Constraint2D : Component',
      annotations: [],
    },
    {
      source: '.emmylua/Constraint2D.d.lua',
      line: 6,
      kind: 'field',
      owner: 'Constraint2D',
      name: 'ownerBody',
      documentation: '',
      invocation: 'instance',
      declaration: 'ownerBody RigidBody2D',
      annotations: [],
    },
    {
      source: '.emmylua/Constraint2D.d.lua',
      line: 7,
      kind: 'field',
      owner: 'Constraint2D',
      name: 'otherBody',
      documentation: '',
      invocation: 'instance',
      declaration: 'otherBody RigidBody2D',
      annotations: [],
    },
    {
      source: '.emmylua/Constraint2D.d.lua',
      line: 8,
      kind: 'field',
      owner: 'Constraint2D',
      name: 'collideConnected',
      documentation: '',
      invocation: 'instance',
      declaration: 'collideConnected boolean',
      annotations: [],
    },
    {
      source: '.emmylua/Constraint2D.d.lua',
      line: 9,
      kind: 'value',
      owner: '',
      name: 'Constraint2D',
      documentation: '',
      invocation: 'global',
      declaration: 'Constraint2D = {}',
      annotations: [],
    },
    {
      source: '.emmylua/Constraint2D.d.lua',
      line: 13,
      kind: 'function',
      owner: 'Constraint2D',
      name: 'SetOtherBody',
      documentation: '',
      invocation: 'instance',
      declaration: 'Constraint2D:SetOtherBody(body) end',
      annotations: ['@param body RigidBody2D', '@return nil'],
    },
    {
      source: '.emmylua/Constraint2D.d.lua',
      line: 17,
      kind: 'function',
      owner: 'Constraint2D',
      name: 'SetCollideConnected',
      documentation: '',
      invocation: 'instance',
      declaration: 'Constraint2D:SetCollideConnected(collideConnected) end',
      annotations: ['@param collideConnected boolean', '@return nil'],
    },
    {
      source: '.emmylua/Constraint2D.d.lua',
      line: 20,
      kind: 'function',
      owner: 'Constraint2D',
      name: 'GetOwnerBody',
      documentation: '',
      invocation: 'instance',
      declaration: 'Constraint2D:GetOwnerBody() end',
      annotations: ['@return RigidBody2D'],
    },
    {
      source: '.emmylua/Constraint2D.d.lua',
      line: 23,
      kind: 'function',
      owner: 'Constraint2D',
      name: 'GetOtherBody',
      documentation: '',
      invocation: 'instance',
      declaration: 'Constraint2D:GetOtherBody() end',
      annotations: ['@return RigidBody2D'],
    },
    {
      source: '.emmylua/Constraint2D.d.lua',
      line: 26,
      kind: 'function',
      owner: 'Constraint2D',
      name: 'GetCollideConnected',
      documentation: '',
      invocation: 'instance',
      declaration: 'Constraint2D:GetCollideConnected() end',
      annotations: ['@return boolean'],
    },
  ]
}
