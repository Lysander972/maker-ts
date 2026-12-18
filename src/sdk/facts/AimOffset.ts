import type { MakerApiEntry } from '../MakerApiFacts.ts'
// ---@meta
// --- Auto-generated from Animation/AimOffset
// ---@class AimOffset : Component
// ---@field numBones integer
// ---@field targetPitch number
// ---@field targetYaw number
// ---@field maxPitch number
// ---@field maxYaw number
// ---@field smoothSpeed number
// ---@field yawCompensation number
// ---@field stabilize boolean
// ---@field stabilizeParentCount integer
// ---@field enabled boolean
// ---@param boneName string
// ---@param pitchWeight number
// ---@param yawWeight number
// ---@return nil
// ---@param boneName string
// ---@param weight number
// ---@return nil
// ---@param boneName string
// ---@return nil
// ---@return nil
// ---@return integer
// ---@param pitch number
// ---@return nil
// ---@param yaw number
// ---@return nil
// ---@param pitch number
// ---@param yaw number
// ---@return nil
// ---@return number
// ---@return number
// ---@param maxPitch number
// ---@return nil
// ---@param maxYaw number
// ---@return nil
// ---@return number
// ---@return number
// ---@param speed number
// ---@return nil
// ---@return number
// ---@param compensation number
// ---@return nil
// ---@return number
// ---@param stabilize boolean
// ---@return nil
// ---@return boolean
// ---@param count integer
// ---@return nil
// ---@return integer
// ---@param enabled boolean
// ---@return nil
// ---@return boolean
// ---@return nil
export class SourceFacts {
  private constructor() {}
  public static readonly entries: readonly MakerApiEntry[] = [
    {
      source: '.emmylua/AimOffset.d.lua',
      line: 5,
      kind: 'class',
      owner: '',
      name: 'AimOffset',
      documentation: '',
      invocation: 'global',
      declaration: 'AimOffset : Component',
      annotations: [],
    },
    {
      source: '.emmylua/AimOffset.d.lua',
      line: 6,
      kind: 'field',
      owner: 'AimOffset',
      name: 'numBones',
      documentation: '',
      invocation: 'instance',
      declaration: 'numBones integer',
      annotations: [],
    },
    {
      source: '.emmylua/AimOffset.d.lua',
      line: 7,
      kind: 'field',
      owner: 'AimOffset',
      name: 'targetPitch',
      documentation: '',
      invocation: 'instance',
      declaration: 'targetPitch number',
      annotations: [],
    },
    {
      source: '.emmylua/AimOffset.d.lua',
      line: 8,
      kind: 'field',
      owner: 'AimOffset',
      name: 'targetYaw',
      documentation: '',
      invocation: 'instance',
      declaration: 'targetYaw number',
      annotations: [],
    },
    {
      source: '.emmylua/AimOffset.d.lua',
      line: 9,
      kind: 'field',
      owner: 'AimOffset',
      name: 'maxPitch',
      documentation: '',
      invocation: 'instance',
      declaration: 'maxPitch number',
      annotations: [],
    },
    {
      source: '.emmylua/AimOffset.d.lua',
      line: 10,
      kind: 'field',
      owner: 'AimOffset',
      name: 'maxYaw',
      documentation: '',
      invocation: 'instance',
      declaration: 'maxYaw number',
      annotations: [],
    },
    {
      source: '.emmylua/AimOffset.d.lua',
      line: 11,
      kind: 'field',
      owner: 'AimOffset',
      name: 'smoothSpeed',
      documentation: '',
      invocation: 'instance',
      declaration: 'smoothSpeed number',
      annotations: [],
    },
    {
      source: '.emmylua/AimOffset.d.lua',
      line: 12,
      kind: 'field',
      owner: 'AimOffset',
      name: 'yawCompensation',
      documentation: '',
      invocation: 'instance',
      declaration: 'yawCompensation number',
      annotations: [],
    },
    {
      source: '.emmylua/AimOffset.d.lua',
      line: 13,
      kind: 'field',
      owner: 'AimOffset',
      name: 'stabilize',
      documentation: '',
      invocation: 'instance',
      declaration: 'stabilize boolean',
      annotations: [],
    },
    {
      source: '.emmylua/AimOffset.d.lua',
      line: 14,
      kind: 'field',
      owner: 'AimOffset',
      name: 'stabilizeParentCount',
      documentation: '',
      invocation: 'instance',
      declaration: 'stabilizeParentCount integer',
      annotations: [],
    },
    {
      source: '.emmylua/AimOffset.d.lua',
      line: 15,
      kind: 'field',
      owner: 'AimOffset',
      name: 'enabled',
      documentation: '',
      invocation: 'instance',
      declaration: 'enabled boolean',
      annotations: [],
    },
    {
      source: '.emmylua/AimOffset.d.lua',
      line: 16,
      kind: 'value',
      owner: '',
      name: 'AimOffset',
      documentation: '',
      invocation: 'global',
      declaration: 'AimOffset = {}',
      annotations: [],
    },
    {
      source: '.emmylua/AimOffset.d.lua',
      line: 22,
      kind: 'function',
      owner: 'AimOffset',
      name: 'AddBone',
      documentation: '',
      invocation: 'instance',
      declaration: 'AimOffset:AddBone(boneName, pitchWeight, yawWeight) end',
      annotations: [
        '@param boneName string',
        '@param pitchWeight number',
        '@param yawWeight number',
        '@return nil',
      ],
    },
    {
      source: '.emmylua/AimOffset.d.lua',
      line: 27,
      kind: 'function',
      owner: 'AimOffset',
      name: 'AddBone',
      documentation: '',
      invocation: 'instance',
      declaration: 'AimOffset:AddBone(boneName, weight) end',
      annotations: ['@param boneName string', '@param weight number', '@return nil'],
    },
    {
      source: '.emmylua/AimOffset.d.lua',
      line: 31,
      kind: 'function',
      owner: 'AimOffset',
      name: 'RemoveBone',
      documentation: '',
      invocation: 'instance',
      declaration: 'AimOffset:RemoveBone(boneName) end',
      annotations: ['@param boneName string', '@return nil'],
    },
    {
      source: '.emmylua/AimOffset.d.lua',
      line: 34,
      kind: 'function',
      owner: 'AimOffset',
      name: 'ClearBones',
      documentation: '',
      invocation: 'instance',
      declaration: 'AimOffset:ClearBones() end',
      annotations: ['@return nil'],
    },
    {
      source: '.emmylua/AimOffset.d.lua',
      line: 37,
      kind: 'function',
      owner: 'AimOffset',
      name: 'GetNumBones',
      documentation: '',
      invocation: 'instance',
      declaration: 'AimOffset:GetNumBones() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/AimOffset.d.lua',
      line: 41,
      kind: 'function',
      owner: 'AimOffset',
      name: 'SetTargetPitch',
      documentation: '',
      invocation: 'instance',
      declaration: 'AimOffset:SetTargetPitch(pitch) end',
      annotations: ['@param pitch number', '@return nil'],
    },
    {
      source: '.emmylua/AimOffset.d.lua',
      line: 45,
      kind: 'function',
      owner: 'AimOffset',
      name: 'SetTargetYaw',
      documentation: '',
      invocation: 'instance',
      declaration: 'AimOffset:SetTargetYaw(yaw) end',
      annotations: ['@param yaw number', '@return nil'],
    },
    {
      source: '.emmylua/AimOffset.d.lua',
      line: 50,
      kind: 'function',
      owner: 'AimOffset',
      name: 'SetTargetAngles',
      documentation: '',
      invocation: 'instance',
      declaration: 'AimOffset:SetTargetAngles(pitch, yaw) end',
      annotations: ['@param pitch number', '@param yaw number', '@return nil'],
    },
    {
      source: '.emmylua/AimOffset.d.lua',
      line: 53,
      kind: 'function',
      owner: 'AimOffset',
      name: 'GetTargetPitch',
      documentation: '',
      invocation: 'instance',
      declaration: 'AimOffset:GetTargetPitch() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/AimOffset.d.lua',
      line: 56,
      kind: 'function',
      owner: 'AimOffset',
      name: 'GetTargetYaw',
      documentation: '',
      invocation: 'instance',
      declaration: 'AimOffset:GetTargetYaw() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/AimOffset.d.lua',
      line: 60,
      kind: 'function',
      owner: 'AimOffset',
      name: 'SetMaxPitch',
      documentation: '',
      invocation: 'instance',
      declaration: 'AimOffset:SetMaxPitch(maxPitch) end',
      annotations: ['@param maxPitch number', '@return nil'],
    },
    {
      source: '.emmylua/AimOffset.d.lua',
      line: 64,
      kind: 'function',
      owner: 'AimOffset',
      name: 'SetMaxYaw',
      documentation: '',
      invocation: 'instance',
      declaration: 'AimOffset:SetMaxYaw(maxYaw) end',
      annotations: ['@param maxYaw number', '@return nil'],
    },
    {
      source: '.emmylua/AimOffset.d.lua',
      line: 67,
      kind: 'function',
      owner: 'AimOffset',
      name: 'GetMaxPitch',
      documentation: '',
      invocation: 'instance',
      declaration: 'AimOffset:GetMaxPitch() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/AimOffset.d.lua',
      line: 70,
      kind: 'function',
      owner: 'AimOffset',
      name: 'GetMaxYaw',
      documentation: '',
      invocation: 'instance',
      declaration: 'AimOffset:GetMaxYaw() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/AimOffset.d.lua',
      line: 74,
      kind: 'function',
      owner: 'AimOffset',
      name: 'SetSmoothSpeed',
      documentation: '',
      invocation: 'instance',
      declaration: 'AimOffset:SetSmoothSpeed(speed) end',
      annotations: ['@param speed number', '@return nil'],
    },
    {
      source: '.emmylua/AimOffset.d.lua',
      line: 77,
      kind: 'function',
      owner: 'AimOffset',
      name: 'GetSmoothSpeed',
      documentation: '',
      invocation: 'instance',
      declaration: 'AimOffset:GetSmoothSpeed() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/AimOffset.d.lua',
      line: 81,
      kind: 'function',
      owner: 'AimOffset',
      name: 'SetYawCompensation',
      documentation: '',
      invocation: 'instance',
      declaration: 'AimOffset:SetYawCompensation(compensation) end',
      annotations: ['@param compensation number', '@return nil'],
    },
    {
      source: '.emmylua/AimOffset.d.lua',
      line: 84,
      kind: 'function',
      owner: 'AimOffset',
      name: 'GetYawCompensation',
      documentation: '',
      invocation: 'instance',
      declaration: 'AimOffset:GetYawCompensation() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/AimOffset.d.lua',
      line: 88,
      kind: 'function',
      owner: 'AimOffset',
      name: 'SetStabilize',
      documentation: '',
      invocation: 'instance',
      declaration: 'AimOffset:SetStabilize(stabilize) end',
      annotations: ['@param stabilize boolean', '@return nil'],
    },
    {
      source: '.emmylua/AimOffset.d.lua',
      line: 91,
      kind: 'function',
      owner: 'AimOffset',
      name: 'IsStabilize',
      documentation: '',
      invocation: 'instance',
      declaration: 'AimOffset:IsStabilize() end',
      annotations: ['@return boolean'],
    },
    {
      source: '.emmylua/AimOffset.d.lua',
      line: 95,
      kind: 'function',
      owner: 'AimOffset',
      name: 'SetStabilizeParentCount',
      documentation: '',
      invocation: 'instance',
      declaration: 'AimOffset:SetStabilizeParentCount(count) end',
      annotations: ['@param count integer', '@return nil'],
    },
    {
      source: '.emmylua/AimOffset.d.lua',
      line: 98,
      kind: 'function',
      owner: 'AimOffset',
      name: 'GetStabilizeParentCount',
      documentation: '',
      invocation: 'instance',
      declaration: 'AimOffset:GetStabilizeParentCount() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/AimOffset.d.lua',
      line: 102,
      kind: 'function',
      owner: 'AimOffset',
      name: 'SetEnabled',
      documentation: '',
      invocation: 'instance',
      declaration: 'AimOffset:SetEnabled(enabled) end',
      annotations: ['@param enabled boolean', '@return nil'],
    },
    {
      source: '.emmylua/AimOffset.d.lua',
      line: 105,
      kind: 'function',
      owner: 'AimOffset',
      name: 'IsEnabled',
      documentation: '',
      invocation: 'instance',
      declaration: 'AimOffset:IsEnabled() end',
      annotations: ['@return boolean'],
    },
    {
      source: '.emmylua/AimOffset.d.lua',
      line: 108,
      kind: 'function',
      owner: 'AimOffset',
      name: 'DebugPrintBones',
      documentation: '',
      invocation: 'instance',
      declaration: 'AimOffset:DebugPrintBones() end',
      annotations: ['@return nil'],
    },
  ]
}
