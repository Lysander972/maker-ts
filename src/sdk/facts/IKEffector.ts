import type { MakerApiEntry } from '../MakerApiFacts.ts'
// ---@meta
// --- Auto-generated from IK/IKEffector
// ---@class IKEffector : Component
// ---@field targetNode Node
// ---@field targetName string
// ---@field targetPosition Vector3
// ---@field targetRotation Quaternion
// ---@field chainLength integer
// ---@field weight number
// ---@field rotationWeight number
// ---@field rotationDecay number
// ---@field WEIGHT_NLERP boolean
// ---@field INHERIT_PARENT_ROTATION boolean
// ---@return Node
// ---@param targetNode Node
// ---@return nil
// ---@return string
// ---@param nodeName string
// ---@return nil
// ---@return Vector3
// ---@param targetPosition Vector3
// ---@return nil
// ---@return Quaternion
// ---@param targetRotation Quaternion
// ---@return nil
// ---@return integer
// ---@param chainLength integer
// ---@return nil
// ---@return number
// ---@param weight number
// ---@return nil
// ---@return number
// ---@param weight number
// ---@return nil
// ---@return number
// ---@param decay number
// ---@return nil
export class SourceFacts {
  private constructor() {}
  public static readonly entries: readonly MakerApiEntry[] = [
    {
      source: '.emmylua/IKEffector.d.lua',
      line: 5,
      kind: 'class',
      owner: '',
      name: 'IKEffector',
      documentation: '',
      invocation: 'global',
      declaration: 'IKEffector : Component',
      annotations: [],
    },
    {
      source: '.emmylua/IKEffector.d.lua',
      line: 6,
      kind: 'field',
      owner: 'IKEffector',
      name: 'targetNode',
      documentation: '',
      invocation: 'instance',
      declaration: 'targetNode Node',
      annotations: [],
    },
    {
      source: '.emmylua/IKEffector.d.lua',
      line: 7,
      kind: 'field',
      owner: 'IKEffector',
      name: 'targetName',
      documentation: '',
      invocation: 'instance',
      declaration: 'targetName string',
      annotations: [],
    },
    {
      source: '.emmylua/IKEffector.d.lua',
      line: 8,
      kind: 'field',
      owner: 'IKEffector',
      name: 'targetPosition',
      documentation: '',
      invocation: 'instance',
      declaration: 'targetPosition Vector3',
      annotations: [],
    },
    {
      source: '.emmylua/IKEffector.d.lua',
      line: 9,
      kind: 'field',
      owner: 'IKEffector',
      name: 'targetRotation',
      documentation: '',
      invocation: 'instance',
      declaration: 'targetRotation Quaternion',
      annotations: [],
    },
    {
      source: '.emmylua/IKEffector.d.lua',
      line: 10,
      kind: 'field',
      owner: 'IKEffector',
      name: 'chainLength',
      documentation: '',
      invocation: 'instance',
      declaration: 'chainLength integer',
      annotations: [],
    },
    {
      source: '.emmylua/IKEffector.d.lua',
      line: 11,
      kind: 'field',
      owner: 'IKEffector',
      name: 'weight',
      documentation: '',
      invocation: 'instance',
      declaration: 'weight number',
      annotations: [],
    },
    {
      source: '.emmylua/IKEffector.d.lua',
      line: 12,
      kind: 'field',
      owner: 'IKEffector',
      name: 'rotationWeight',
      documentation: '',
      invocation: 'instance',
      declaration: 'rotationWeight number',
      annotations: [],
    },
    {
      source: '.emmylua/IKEffector.d.lua',
      line: 13,
      kind: 'field',
      owner: 'IKEffector',
      name: 'rotationDecay',
      documentation: '',
      invocation: 'instance',
      declaration: 'rotationDecay number',
      annotations: [],
    },
    {
      source: '.emmylua/IKEffector.d.lua',
      line: 14,
      kind: 'field',
      owner: 'IKEffector',
      name: 'WEIGHT_NLERP',
      documentation: '',
      invocation: 'instance',
      declaration: 'WEIGHT_NLERP boolean',
      annotations: [],
    },
    {
      source: '.emmylua/IKEffector.d.lua',
      line: 15,
      kind: 'field',
      owner: 'IKEffector',
      name: 'INHERIT_PARENT_ROTATION',
      documentation: '',
      invocation: 'instance',
      declaration: 'INHERIT_PARENT_ROTATION boolean',
      annotations: [],
    },
    {
      source: '.emmylua/IKEffector.d.lua',
      line: 16,
      kind: 'value',
      owner: '',
      name: 'IKEffector',
      documentation: '',
      invocation: 'global',
      declaration: 'IKEffector = {}',
      annotations: [],
    },
    {
      source: '.emmylua/IKEffector.d.lua',
      line: 19,
      kind: 'function',
      owner: 'IKEffector',
      name: 'GetTargetNode',
      documentation: '',
      invocation: 'instance',
      declaration: 'IKEffector:GetTargetNode() end',
      annotations: ['@return Node'],
    },
    {
      source: '.emmylua/IKEffector.d.lua',
      line: 23,
      kind: 'function',
      owner: 'IKEffector',
      name: 'SetTargetNode',
      documentation: '',
      invocation: 'instance',
      declaration: 'IKEffector:SetTargetNode(targetNode) end',
      annotations: ['@param targetNode Node', '@return nil'],
    },
    {
      source: '.emmylua/IKEffector.d.lua',
      line: 26,
      kind: 'function',
      owner: 'IKEffector',
      name: 'GetTargetName',
      documentation: '',
      invocation: 'instance',
      declaration: 'IKEffector:GetTargetName() end',
      annotations: ['@return string'],
    },
    {
      source: '.emmylua/IKEffector.d.lua',
      line: 30,
      kind: 'function',
      owner: 'IKEffector',
      name: 'SetTargetName',
      documentation: '',
      invocation: 'instance',
      declaration: 'IKEffector:SetTargetName(nodeName) end',
      annotations: ['@param nodeName string', '@return nil'],
    },
    {
      source: '.emmylua/IKEffector.d.lua',
      line: 33,
      kind: 'function',
      owner: 'IKEffector',
      name: 'GetTargetPosition',
      documentation: '',
      invocation: 'instance',
      declaration: 'IKEffector:GetTargetPosition() end',
      annotations: ['@return Vector3'],
    },
    {
      source: '.emmylua/IKEffector.d.lua',
      line: 37,
      kind: 'function',
      owner: 'IKEffector',
      name: 'SetTargetPosition',
      documentation: '',
      invocation: 'instance',
      declaration: 'IKEffector:SetTargetPosition(targetPosition) end',
      annotations: ['@param targetPosition Vector3', '@return nil'],
    },
    {
      source: '.emmylua/IKEffector.d.lua',
      line: 40,
      kind: 'function',
      owner: 'IKEffector',
      name: 'GetTargetRotation',
      documentation: '',
      invocation: 'instance',
      declaration: 'IKEffector:GetTargetRotation() end',
      annotations: ['@return Quaternion'],
    },
    {
      source: '.emmylua/IKEffector.d.lua',
      line: 44,
      kind: 'function',
      owner: 'IKEffector',
      name: 'SetTargetRotation',
      documentation: '',
      invocation: 'instance',
      declaration: 'IKEffector:SetTargetRotation(targetRotation) end',
      annotations: ['@param targetRotation Quaternion', '@return nil'],
    },
    {
      source: '.emmylua/IKEffector.d.lua',
      line: 47,
      kind: 'function',
      owner: 'IKEffector',
      name: 'GetChainLength',
      documentation: '',
      invocation: 'instance',
      declaration: 'IKEffector:GetChainLength() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/IKEffector.d.lua',
      line: 51,
      kind: 'function',
      owner: 'IKEffector',
      name: 'SetChainLength',
      documentation: '',
      invocation: 'instance',
      declaration: 'IKEffector:SetChainLength(chainLength) end',
      annotations: ['@param chainLength integer', '@return nil'],
    },
    {
      source: '.emmylua/IKEffector.d.lua',
      line: 54,
      kind: 'function',
      owner: 'IKEffector',
      name: 'GetWeight',
      documentation: '',
      invocation: 'instance',
      declaration: 'IKEffector:GetWeight() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/IKEffector.d.lua',
      line: 58,
      kind: 'function',
      owner: 'IKEffector',
      name: 'SetWeight',
      documentation: '',
      invocation: 'instance',
      declaration: 'IKEffector:SetWeight(weight) end',
      annotations: ['@param weight number', '@return nil'],
    },
    {
      source: '.emmylua/IKEffector.d.lua',
      line: 61,
      kind: 'function',
      owner: 'IKEffector',
      name: 'GetRotationWeight',
      documentation: '',
      invocation: 'instance',
      declaration: 'IKEffector:GetRotationWeight() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/IKEffector.d.lua',
      line: 65,
      kind: 'function',
      owner: 'IKEffector',
      name: 'SetRotationWeight',
      documentation: '',
      invocation: 'instance',
      declaration: 'IKEffector:SetRotationWeight(weight) end',
      annotations: ['@param weight number', '@return nil'],
    },
    {
      source: '.emmylua/IKEffector.d.lua',
      line: 68,
      kind: 'function',
      owner: 'IKEffector',
      name: 'GetRotationDecay',
      documentation: '',
      invocation: 'instance',
      declaration: 'IKEffector:GetRotationDecay() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/IKEffector.d.lua',
      line: 72,
      kind: 'function',
      owner: 'IKEffector',
      name: 'SetRotationDecay',
      documentation: '',
      invocation: 'instance',
      declaration: 'IKEffector:SetRotationDecay(decay) end',
      annotations: ['@param decay number', '@return nil'],
    },
  ]
}
