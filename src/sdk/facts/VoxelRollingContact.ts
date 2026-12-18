import type { MakerApiEntry } from '../MakerApiFacts.ts'
// ---@meta
// --- Auto-generated from VoxelPhysics/VoxelRollingContact
// ---@class VoxelRollingContact : Component
// ---@field volume VoxelVolume
// ---@field active boolean
// ---@field sidewallFriction number
// ---@field nonSupportFriction number
// ---@field rollingResistance number
// ---@field supportContactCount integer
// ---@field nonSupportContactCount integer
// ---@field sidewallContactCount integer
// ---@field normalLoad number
// ---@field longitudinalSlipRatio number
// ---@field lateralSlipAngle number
// ---@field longitudinalForce number
// ---@field lateralForce number
// ---@field combinedGripUsage number
// ---@field supportNormalDot number
// --- Return the sibling volume whose contacts are decorated.
// ---@return VoxelVolume
// --- Return true while an enabled component has a live cylindrical volume body.
// ---@return boolean
// --- Set longitudinal grip: static/peak capacity through peak slip, then high-slip plateau.
// ---@param peakSlipRatio number
// ---@param peakFriction number
// ---@param slideSlipRatio number
// ---@param slideFriction number
// ---@return nil
// ---@return number
// ---@return number
// ---@return number
// ---@return number
// --- Set lateral grip in degrees: static/peak capacity through peak angle, then slide plateau.
// ---@param peakSlipAngleDegrees number
// ---@param peakFriction number
// ---@param slideSlipAngleDegrees number
// ---@param slideFriction number
// ---@return nil
// ---@return number
// ---@return number
// ---@return number
// ---@return number
// --- Override sidewall friction, or reset it to inherit ordinary volume friction.
// ---@param friction number
// ---@return nil
// ---@return nil
// ---@return number
// --- Override non-support friction, or reset it to inherit ordinary volume friction.
// ---@param friction number
// ---@return nil
// ---@return nil
// ---@return number
// --- Set support-normal blend range as dot products against gravity-up.
// ---@param noGripDot number
// ---@param fullGripDot number
// ---@return nil
// ---@return number
// ---@return number
// --- Set dimensionless rolling-resistance coefficient.
// ---@param coefficient number
// ---@return nil
// ---@return number
// --- Previous completed physics-step telemetry.
// ---@return boolean
// ---@return integer
// ---@return integer
// ---@return integer
// ---@return number
// ---@return number
// ---@return number
// ---@return number
// ---@return number
// ---@return number
// ---@return number
export class SourceFacts {
  private constructor() {}
  public static readonly entries: readonly MakerApiEntry[] = [
    {
      source: '.emmylua/VoxelRollingContact.d.lua',
      line: 5,
      kind: 'class',
      owner: '',
      name: 'VoxelRollingContact',
      documentation: '',
      invocation: 'global',
      declaration: 'VoxelRollingContact : Component',
      annotations: [],
    },
    {
      source: '.emmylua/VoxelRollingContact.d.lua',
      line: 6,
      kind: 'field',
      owner: 'VoxelRollingContact',
      name: 'volume',
      documentation: '',
      invocation: 'instance',
      declaration: 'volume VoxelVolume',
      annotations: [],
    },
    {
      source: '.emmylua/VoxelRollingContact.d.lua',
      line: 7,
      kind: 'field',
      owner: 'VoxelRollingContact',
      name: 'active',
      documentation: '',
      invocation: 'instance',
      declaration: 'active boolean',
      annotations: [],
    },
    {
      source: '.emmylua/VoxelRollingContact.d.lua',
      line: 8,
      kind: 'field',
      owner: 'VoxelRollingContact',
      name: 'sidewallFriction',
      documentation: '',
      invocation: 'instance',
      declaration: 'sidewallFriction number',
      annotations: [],
    },
    {
      source: '.emmylua/VoxelRollingContact.d.lua',
      line: 9,
      kind: 'field',
      owner: 'VoxelRollingContact',
      name: 'nonSupportFriction',
      documentation: '',
      invocation: 'instance',
      declaration: 'nonSupportFriction number',
      annotations: [],
    },
    {
      source: '.emmylua/VoxelRollingContact.d.lua',
      line: 10,
      kind: 'field',
      owner: 'VoxelRollingContact',
      name: 'rollingResistance',
      documentation: '',
      invocation: 'instance',
      declaration: 'rollingResistance number',
      annotations: [],
    },
    {
      source: '.emmylua/VoxelRollingContact.d.lua',
      line: 11,
      kind: 'field',
      owner: 'VoxelRollingContact',
      name: 'supportContactCount',
      documentation: '',
      invocation: 'instance',
      declaration: 'supportContactCount integer',
      annotations: [],
    },
    {
      source: '.emmylua/VoxelRollingContact.d.lua',
      line: 12,
      kind: 'field',
      owner: 'VoxelRollingContact',
      name: 'nonSupportContactCount',
      documentation: '',
      invocation: 'instance',
      declaration: 'nonSupportContactCount integer',
      annotations: [],
    },
    {
      source: '.emmylua/VoxelRollingContact.d.lua',
      line: 13,
      kind: 'field',
      owner: 'VoxelRollingContact',
      name: 'sidewallContactCount',
      documentation: '',
      invocation: 'instance',
      declaration: 'sidewallContactCount integer',
      annotations: [],
    },
    {
      source: '.emmylua/VoxelRollingContact.d.lua',
      line: 14,
      kind: 'field',
      owner: 'VoxelRollingContact',
      name: 'normalLoad',
      documentation: '',
      invocation: 'instance',
      declaration: 'normalLoad number',
      annotations: [],
    },
    {
      source: '.emmylua/VoxelRollingContact.d.lua',
      line: 15,
      kind: 'field',
      owner: 'VoxelRollingContact',
      name: 'longitudinalSlipRatio',
      documentation: '',
      invocation: 'instance',
      declaration: 'longitudinalSlipRatio number',
      annotations: [],
    },
    {
      source: '.emmylua/VoxelRollingContact.d.lua',
      line: 16,
      kind: 'field',
      owner: 'VoxelRollingContact',
      name: 'lateralSlipAngle',
      documentation: '',
      invocation: 'instance',
      declaration: 'lateralSlipAngle number',
      annotations: [],
    },
    {
      source: '.emmylua/VoxelRollingContact.d.lua',
      line: 17,
      kind: 'field',
      owner: 'VoxelRollingContact',
      name: 'longitudinalForce',
      documentation: '',
      invocation: 'instance',
      declaration: 'longitudinalForce number',
      annotations: [],
    },
    {
      source: '.emmylua/VoxelRollingContact.d.lua',
      line: 18,
      kind: 'field',
      owner: 'VoxelRollingContact',
      name: 'lateralForce',
      documentation: '',
      invocation: 'instance',
      declaration: 'lateralForce number',
      annotations: [],
    },
    {
      source: '.emmylua/VoxelRollingContact.d.lua',
      line: 19,
      kind: 'field',
      owner: 'VoxelRollingContact',
      name: 'combinedGripUsage',
      documentation: '',
      invocation: 'instance',
      declaration: 'combinedGripUsage number',
      annotations: [],
    },
    {
      source: '.emmylua/VoxelRollingContact.d.lua',
      line: 20,
      kind: 'field',
      owner: 'VoxelRollingContact',
      name: 'supportNormalDot',
      documentation: '',
      invocation: 'instance',
      declaration: 'supportNormalDot number',
      annotations: [],
    },
    {
      source: '.emmylua/VoxelRollingContact.d.lua',
      line: 21,
      kind: 'value',
      owner: '',
      name: 'VoxelRollingContact',
      documentation: '',
      invocation: 'global',
      declaration: 'VoxelRollingContact = {}',
      annotations: [],
    },
    {
      source: '.emmylua/VoxelRollingContact.d.lua',
      line: 25,
      kind: 'function',
      owner: 'VoxelRollingContact',
      name: 'GetVolume',
      documentation: 'Return the sibling volume whose contacts are decorated.',
      invocation: 'instance',
      declaration: 'VoxelRollingContact:GetVolume() end',
      annotations: ['@return VoxelVolume'],
    },
    {
      source: '.emmylua/VoxelRollingContact.d.lua',
      line: 29,
      kind: 'function',
      owner: 'VoxelRollingContact',
      name: 'IsActive',
      documentation: 'Return true while an enabled component has a live cylindrical volume body.',
      invocation: 'instance',
      declaration: 'VoxelRollingContact:IsActive() end',
      annotations: ['@return boolean'],
    },
    {
      source: '.emmylua/VoxelRollingContact.d.lua',
      line: 37,
      kind: 'function',
      owner: 'VoxelRollingContact',
      name: 'SetLongitudinalGrip',
      documentation:
        'Set longitudinal grip: static/peak capacity through peak slip, then high-slip plateau.',
      invocation: 'instance',
      declaration:
        'VoxelRollingContact:SetLongitudinalGrip(peakSlipRatio, peakFriction, slideSlipRatio, slideFriction) end',
      annotations: [
        '@param peakSlipRatio number',
        '@param peakFriction number',
        '@param slideSlipRatio number',
        '@param slideFriction number',
        '@return nil',
      ],
    },
    {
      source: '.emmylua/VoxelRollingContact.d.lua',
      line: 40,
      kind: 'function',
      owner: 'VoxelRollingContact',
      name: 'GetLongitudinalPeakSlipRatio',
      documentation: '',
      invocation: 'instance',
      declaration: 'VoxelRollingContact:GetLongitudinalPeakSlipRatio() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/VoxelRollingContact.d.lua',
      line: 43,
      kind: 'function',
      owner: 'VoxelRollingContact',
      name: 'GetLongitudinalPeakFriction',
      documentation: '',
      invocation: 'instance',
      declaration: 'VoxelRollingContact:GetLongitudinalPeakFriction() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/VoxelRollingContact.d.lua',
      line: 46,
      kind: 'function',
      owner: 'VoxelRollingContact',
      name: 'GetLongitudinalSlideSlipRatio',
      documentation: '',
      invocation: 'instance',
      declaration: 'VoxelRollingContact:GetLongitudinalSlideSlipRatio() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/VoxelRollingContact.d.lua',
      line: 49,
      kind: 'function',
      owner: 'VoxelRollingContact',
      name: 'GetLongitudinalSlideFriction',
      documentation: '',
      invocation: 'instance',
      declaration: 'VoxelRollingContact:GetLongitudinalSlideFriction() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/VoxelRollingContact.d.lua',
      line: 57,
      kind: 'function',
      owner: 'VoxelRollingContact',
      name: 'SetLateralGrip',
      documentation:
        'Set lateral grip in degrees: static/peak capacity through peak angle, then slide plateau.',
      invocation: 'instance',
      declaration:
        'VoxelRollingContact:SetLateralGrip(peakSlipAngleDegrees, peakFriction, slideSlipAngleDegrees, slideFriction) end',
      annotations: [
        '@param peakSlipAngleDegrees number',
        '@param peakFriction number',
        '@param slideSlipAngleDegrees number',
        '@param slideFriction number',
        '@return nil',
      ],
    },
    {
      source: '.emmylua/VoxelRollingContact.d.lua',
      line: 60,
      kind: 'function',
      owner: 'VoxelRollingContact',
      name: 'GetLateralPeakSlipAngle',
      documentation: '',
      invocation: 'instance',
      declaration: 'VoxelRollingContact:GetLateralPeakSlipAngle() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/VoxelRollingContact.d.lua',
      line: 63,
      kind: 'function',
      owner: 'VoxelRollingContact',
      name: 'GetLateralPeakFriction',
      documentation: '',
      invocation: 'instance',
      declaration: 'VoxelRollingContact:GetLateralPeakFriction() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/VoxelRollingContact.d.lua',
      line: 66,
      kind: 'function',
      owner: 'VoxelRollingContact',
      name: 'GetLateralSlideSlipAngle',
      documentation: '',
      invocation: 'instance',
      declaration: 'VoxelRollingContact:GetLateralSlideSlipAngle() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/VoxelRollingContact.d.lua',
      line: 69,
      kind: 'function',
      owner: 'VoxelRollingContact',
      name: 'GetLateralSlideFriction',
      documentation: '',
      invocation: 'instance',
      declaration: 'VoxelRollingContact:GetLateralSlideFriction() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/VoxelRollingContact.d.lua',
      line: 74,
      kind: 'function',
      owner: 'VoxelRollingContact',
      name: 'SetSidewallFriction',
      documentation: 'Override sidewall friction, or reset it to inherit ordinary volume friction.',
      invocation: 'instance',
      declaration: 'VoxelRollingContact:SetSidewallFriction(friction) end',
      annotations: ['@param friction number', '@return nil'],
    },
    {
      source: '.emmylua/VoxelRollingContact.d.lua',
      line: 77,
      kind: 'function',
      owner: 'VoxelRollingContact',
      name: 'ResetSidewallFriction',
      documentation: '',
      invocation: 'instance',
      declaration: 'VoxelRollingContact:ResetSidewallFriction() end',
      annotations: ['@return nil'],
    },
    {
      source: '.emmylua/VoxelRollingContact.d.lua',
      line: 80,
      kind: 'function',
      owner: 'VoxelRollingContact',
      name: 'GetSidewallFriction',
      documentation: '',
      invocation: 'instance',
      declaration: 'VoxelRollingContact:GetSidewallFriction() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/VoxelRollingContact.d.lua',
      line: 85,
      kind: 'function',
      owner: 'VoxelRollingContact',
      name: 'SetNonSupportFriction',
      documentation:
        'Override non-support friction, or reset it to inherit ordinary volume friction.',
      invocation: 'instance',
      declaration: 'VoxelRollingContact:SetNonSupportFriction(friction) end',
      annotations: ['@param friction number', '@return nil'],
    },
    {
      source: '.emmylua/VoxelRollingContact.d.lua',
      line: 88,
      kind: 'function',
      owner: 'VoxelRollingContact',
      name: 'ResetNonSupportFriction',
      documentation: '',
      invocation: 'instance',
      declaration: 'VoxelRollingContact:ResetNonSupportFriction() end',
      annotations: ['@return nil'],
    },
    {
      source: '.emmylua/VoxelRollingContact.d.lua',
      line: 91,
      kind: 'function',
      owner: 'VoxelRollingContact',
      name: 'GetNonSupportFriction',
      documentation: '',
      invocation: 'instance',
      declaration: 'VoxelRollingContact:GetNonSupportFriction() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/VoxelRollingContact.d.lua',
      line: 97,
      kind: 'function',
      owner: 'VoxelRollingContact',
      name: 'SetSupportRange',
      documentation: 'Set support-normal blend range as dot products against gravity-up.',
      invocation: 'instance',
      declaration: 'VoxelRollingContact:SetSupportRange(noGripDot, fullGripDot) end',
      annotations: ['@param noGripDot number', '@param fullGripDot number', '@return nil'],
    },
    {
      source: '.emmylua/VoxelRollingContact.d.lua',
      line: 100,
      kind: 'function',
      owner: 'VoxelRollingContact',
      name: 'GetNoGripDot',
      documentation: '',
      invocation: 'instance',
      declaration: 'VoxelRollingContact:GetNoGripDot() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/VoxelRollingContact.d.lua',
      line: 103,
      kind: 'function',
      owner: 'VoxelRollingContact',
      name: 'GetFullGripDot',
      documentation: '',
      invocation: 'instance',
      declaration: 'VoxelRollingContact:GetFullGripDot() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/VoxelRollingContact.d.lua',
      line: 108,
      kind: 'function',
      owner: 'VoxelRollingContact',
      name: 'SetRollingResistance',
      documentation: 'Set dimensionless rolling-resistance coefficient.',
      invocation: 'instance',
      declaration: 'VoxelRollingContact:SetRollingResistance(coefficient) end',
      annotations: ['@param coefficient number', '@return nil'],
    },
    {
      source: '.emmylua/VoxelRollingContact.d.lua',
      line: 111,
      kind: 'function',
      owner: 'VoxelRollingContact',
      name: 'GetRollingResistance',
      documentation: '',
      invocation: 'instance',
      declaration: 'VoxelRollingContact:GetRollingResistance() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/VoxelRollingContact.d.lua',
      line: 115,
      kind: 'function',
      owner: 'VoxelRollingContact',
      name: 'HasSupport',
      documentation: 'Previous completed physics-step telemetry.',
      invocation: 'instance',
      declaration: 'VoxelRollingContact:HasSupport() end',
      annotations: ['@return boolean'],
    },
    {
      source: '.emmylua/VoxelRollingContact.d.lua',
      line: 118,
      kind: 'function',
      owner: 'VoxelRollingContact',
      name: 'GetSupportContactCount',
      documentation: '',
      invocation: 'instance',
      declaration: 'VoxelRollingContact:GetSupportContactCount() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/VoxelRollingContact.d.lua',
      line: 121,
      kind: 'function',
      owner: 'VoxelRollingContact',
      name: 'GetNonSupportContactCount',
      documentation: '',
      invocation: 'instance',
      declaration: 'VoxelRollingContact:GetNonSupportContactCount() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/VoxelRollingContact.d.lua',
      line: 124,
      kind: 'function',
      owner: 'VoxelRollingContact',
      name: 'GetSidewallContactCount',
      documentation: '',
      invocation: 'instance',
      declaration: 'VoxelRollingContact:GetSidewallContactCount() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/VoxelRollingContact.d.lua',
      line: 127,
      kind: 'function',
      owner: 'VoxelRollingContact',
      name: 'GetNormalLoad',
      documentation: '',
      invocation: 'instance',
      declaration: 'VoxelRollingContact:GetNormalLoad() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/VoxelRollingContact.d.lua',
      line: 130,
      kind: 'function',
      owner: 'VoxelRollingContact',
      name: 'GetLongitudinalSlipRatio',
      documentation: '',
      invocation: 'instance',
      declaration: 'VoxelRollingContact:GetLongitudinalSlipRatio() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/VoxelRollingContact.d.lua',
      line: 133,
      kind: 'function',
      owner: 'VoxelRollingContact',
      name: 'GetLateralSlipAngle',
      documentation: '',
      invocation: 'instance',
      declaration: 'VoxelRollingContact:GetLateralSlipAngle() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/VoxelRollingContact.d.lua',
      line: 136,
      kind: 'function',
      owner: 'VoxelRollingContact',
      name: 'GetLongitudinalForce',
      documentation: '',
      invocation: 'instance',
      declaration: 'VoxelRollingContact:GetLongitudinalForce() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/VoxelRollingContact.d.lua',
      line: 139,
      kind: 'function',
      owner: 'VoxelRollingContact',
      name: 'GetLateralForce',
      documentation: '',
      invocation: 'instance',
      declaration: 'VoxelRollingContact:GetLateralForce() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/VoxelRollingContact.d.lua',
      line: 142,
      kind: 'function',
      owner: 'VoxelRollingContact',
      name: 'GetCombinedGripUsage',
      documentation: '',
      invocation: 'instance',
      declaration: 'VoxelRollingContact:GetCombinedGripUsage() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/VoxelRollingContact.d.lua',
      line: 145,
      kind: 'function',
      owner: 'VoxelRollingContact',
      name: 'GetSupportNormalDot',
      documentation: '',
      invocation: 'instance',
      declaration: 'VoxelRollingContact:GetSupportNormalDot() end',
      annotations: ['@return number'],
    },
  ]
}
