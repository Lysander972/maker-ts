import type { MakerApiEntry } from '../MakerApiFacts.ts'
// ---@meta
// --- Auto-generated from CascadeParticle/CascadeParticleSystemInstance
// --- CascadeTrailWidthMode enum values
// ---@alias CascadeTrailWidthMode integer
// ---@type CascadeTrailWidthMode
// --- 两挂点的中点不动，向两侧缩放。
// ---@type CascadeTrailWidthMode
// --- 第一挂点一侧不动。
// ---@type CascadeTrailWidthMode
// --- 第二挂点一侧不动。
// ---@class CascadeParticleSystemInstance : Component
// ---@param reset? boolean
// ---@return nil
// ---@return nil
// ---@param active boolean
// ---@param reset? boolean
// ---@return nil
// ---@return nil
// ---@return boolean
// ---@param autoDestroy boolean
// ---@return nil
// ---@return boolean
// ---@return boolean
// ---@return nil
// ---@return CascadePoolMethod
// ---@param system CascadeParticleSystem
// ---@return nil
// ---@return CascadeParticleSystem
// ---@param emitterName string
// ---@param enable boolean
// ---@return nil
// ---@return integer
// ---@param bias number
// ---@return nil
// ---@return number
// ---@param name string
// ---@param value number
// ---@return nil
// ---@param name string
// ---@param value integer
// ---@return nil
// ---@param name string
// ---@param value boolean
// ---@return nil
// ---@param name string
// ---@param value Vector3
// ---@return nil
// ---@param name string
// ---@param value Color
// ---@return nil
// ---@param emitterIndex integer
// ---@param point Vector3
// ---@return nil
// ---@param emitterIndex integer
// ---@param point Vector3
// ---@param sourceIndex integer
// ---@return nil
// ---@param emitterIndex integer
// ---@param tangent Vector3
// ---@param sourceIndex integer
// ---@return nil
// ---@param emitterIndex integer
// ---@param strength number
// ---@param sourceIndex integer
// ---@return nil
// ---@param emitterIndex integer
// ---@param point Vector3
// ---@param targetIndex integer
// ---@return nil
// ---@param emitterIndex integer
// ---@param tangent Vector3
// ---@param targetIndex integer
// ---@return nil
// ---@param emitterIndex integer
// ---@param strength number
// ---@param targetIndex integer
// ---@return nil
// ---@param firstSocketName string
// ---@param secondSocketName string
// ---@param widthMode CascadeTrailWidthMode
// ---@param width number
// ---@return nil
// ---@return nil
// ---@param firstSocketName string
// ---@param secondSocketName string
// ---@param widthMode CascadeTrailWidthMode
// ---@param width number
// ---@return nil
export class SourceFacts {
  private constructor() {}
  public static readonly entries: readonly MakerApiEntry[] = [
    {
      source: '.emmylua/CascadeParticleSystemInstance.d.lua',
      line: 6,
      kind: 'alias',
      owner: '',
      name: 'CascadeTrailWidthMode',
      documentation: 'CascadeTrailWidthMode enum values',
      invocation: 'global',
      declaration: 'CascadeTrailWidthMode integer',
      annotations: [],
    },
    {
      source: '.emmylua/CascadeParticleSystemInstance.d.lua',
      line: 10,
      kind: 'value',
      owner: '',
      name: 'CASCADE_TRAIL_WIDTH_FROM_CENTRE',
      documentation: '两挂点的中点不动，向两侧缩放。',
      invocation: 'global',
      declaration: 'CASCADE_TRAIL_WIDTH_FROM_CENTRE = 0',
      annotations: ['@type CascadeTrailWidthMode'],
    },
    {
      source: '.emmylua/CascadeParticleSystemInstance.d.lua',
      line: 13,
      kind: 'value',
      owner: '',
      name: 'CASCADE_TRAIL_WIDTH_FROM_FIRST',
      documentation: '第一挂点一侧不动。',
      invocation: 'global',
      declaration: 'CASCADE_TRAIL_WIDTH_FROM_FIRST = 1',
      annotations: ['@type CascadeTrailWidthMode'],
    },
    {
      source: '.emmylua/CascadeParticleSystemInstance.d.lua',
      line: 16,
      kind: 'value',
      owner: '',
      name: 'CASCADE_TRAIL_WIDTH_FROM_SECOND',
      documentation: '第二挂点一侧不动。',
      invocation: 'global',
      declaration: 'CASCADE_TRAIL_WIDTH_FROM_SECOND = 2',
      annotations: ['@type CascadeTrailWidthMode'],
    },
    {
      source: '.emmylua/CascadeParticleSystemInstance.d.lua',
      line: 18,
      kind: 'class',
      owner: '',
      name: 'CascadeParticleSystemInstance',
      documentation: '',
      invocation: 'global',
      declaration: 'CascadeParticleSystemInstance : Component',
      annotations: [],
    },
    {
      source: '.emmylua/CascadeParticleSystemInstance.d.lua',
      line: 19,
      kind: 'value',
      owner: '',
      name: 'CascadeParticleSystemInstance',
      documentation: '',
      invocation: 'global',
      declaration: 'CascadeParticleSystemInstance = {}',
      annotations: [],
    },
    {
      source: '.emmylua/CascadeParticleSystemInstance.d.lua',
      line: 23,
      kind: 'function',
      owner: 'CascadeParticleSystemInstance',
      name: 'Activate',
      documentation: '',
      invocation: 'instance',
      declaration: 'CascadeParticleSystemInstance:Activate(reset) end',
      annotations: ['@param reset? boolean', '@return nil'],
    },
    {
      source: '.emmylua/CascadeParticleSystemInstance.d.lua',
      line: 26,
      kind: 'function',
      owner: 'CascadeParticleSystemInstance',
      name: 'Deactivate',
      documentation: '',
      invocation: 'instance',
      declaration: 'CascadeParticleSystemInstance:Deactivate() end',
      annotations: ['@return nil'],
    },
    {
      source: '.emmylua/CascadeParticleSystemInstance.d.lua',
      line: 31,
      kind: 'function',
      owner: 'CascadeParticleSystemInstance',
      name: 'SetActive',
      documentation: '',
      invocation: 'instance',
      declaration: 'CascadeParticleSystemInstance:SetActive(active, reset) end',
      annotations: ['@param active boolean', '@param reset? boolean', '@return nil'],
    },
    {
      source: '.emmylua/CascadeParticleSystemInstance.d.lua',
      line: 34,
      kind: 'function',
      owner: 'CascadeParticleSystemInstance',
      name: 'ToggleActive',
      documentation: '',
      invocation: 'instance',
      declaration: 'CascadeParticleSystemInstance:ToggleActive() end',
      annotations: ['@return nil'],
    },
    {
      source: '.emmylua/CascadeParticleSystemInstance.d.lua',
      line: 37,
      kind: 'function',
      owner: 'CascadeParticleSystemInstance',
      name: 'IsActive',
      documentation: '',
      invocation: 'instance',
      declaration: 'CascadeParticleSystemInstance:IsActive() end',
      annotations: ['@return boolean'],
    },
    {
      source: '.emmylua/CascadeParticleSystemInstance.d.lua',
      line: 41,
      kind: 'function',
      owner: 'CascadeParticleSystemInstance',
      name: 'SetAutoDestroy',
      documentation: '',
      invocation: 'instance',
      declaration: 'CascadeParticleSystemInstance:SetAutoDestroy(autoDestroy) end',
      annotations: ['@param autoDestroy boolean', '@return nil'],
    },
    {
      source: '.emmylua/CascadeParticleSystemInstance.d.lua',
      line: 44,
      kind: 'function',
      owner: 'CascadeParticleSystemInstance',
      name: 'GetAutoDestroy',
      documentation: '',
      invocation: 'instance',
      declaration: 'CascadeParticleSystemInstance:GetAutoDestroy() end',
      annotations: ['@return boolean'],
    },
    {
      source: '.emmylua/CascadeParticleSystemInstance.d.lua',
      line: 47,
      kind: 'function',
      owner: 'CascadeParticleSystemInstance',
      name: 'GetAutoActivate',
      documentation: '',
      invocation: 'instance',
      declaration: 'CascadeParticleSystemInstance:GetAutoActivate() end',
      annotations: ['@return boolean'],
    },
    {
      source: '.emmylua/CascadeParticleSystemInstance.d.lua',
      line: 50,
      kind: 'function',
      owner: 'CascadeParticleSystemInstance',
      name: 'ReleaseToPool',
      documentation: '',
      invocation: 'instance',
      declaration: 'CascadeParticleSystemInstance:ReleaseToPool() end',
      annotations: ['@return nil'],
    },
    {
      source: '.emmylua/CascadeParticleSystemInstance.d.lua',
      line: 53,
      kind: 'function',
      owner: 'CascadeParticleSystemInstance',
      name: 'GetPoolMethod',
      documentation: '',
      invocation: 'instance',
      declaration: 'CascadeParticleSystemInstance:GetPoolMethod() end',
      annotations: ['@return CascadePoolMethod'],
    },
    {
      source: '.emmylua/CascadeParticleSystemInstance.d.lua',
      line: 57,
      kind: 'function',
      owner: 'CascadeParticleSystemInstance',
      name: 'SetTemplate',
      documentation: '',
      invocation: 'instance',
      declaration: 'CascadeParticleSystemInstance:SetTemplate(system) end',
      annotations: ['@param system CascadeParticleSystem', '@return nil'],
    },
    {
      source: '.emmylua/CascadeParticleSystemInstance.d.lua',
      line: 60,
      kind: 'function',
      owner: 'CascadeParticleSystemInstance',
      name: 'GetTemplate',
      documentation: '',
      invocation: 'instance',
      declaration: 'CascadeParticleSystemInstance:GetTemplate() end',
      annotations: ['@return CascadeParticleSystem'],
    },
    {
      source: '.emmylua/CascadeParticleSystemInstance.d.lua',
      line: 65,
      kind: 'function',
      owner: 'CascadeParticleSystemInstance',
      name: 'SetEmitterEnable',
      documentation: '',
      invocation: 'instance',
      declaration: 'CascadeParticleSystemInstance:SetEmitterEnable(emitterName, enable) end',
      annotations: ['@param emitterName string', '@param enable boolean', '@return nil'],
    },
    {
      source: '.emmylua/CascadeParticleSystemInstance.d.lua',
      line: 68,
      kind: 'function',
      owner: 'CascadeParticleSystemInstance',
      name: 'GetNumActiveParticles',
      documentation: '',
      invocation: 'instance',
      declaration: 'CascadeParticleSystemInstance:GetNumActiveParticles() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/CascadeParticleSystemInstance.d.lua',
      line: 72,
      kind: 'function',
      owner: 'CascadeParticleSystemInstance',
      name: 'SetAnimationLodBias',
      documentation: '',
      invocation: 'instance',
      declaration: 'CascadeParticleSystemInstance:SetAnimationLodBias(bias) end',
      annotations: ['@param bias number', '@return nil'],
    },
    {
      source: '.emmylua/CascadeParticleSystemInstance.d.lua',
      line: 75,
      kind: 'function',
      owner: 'CascadeParticleSystemInstance',
      name: 'GetAnimationLodBias',
      documentation: '',
      invocation: 'instance',
      declaration: 'CascadeParticleSystemInstance:GetAnimationLodBias() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/CascadeParticleSystemInstance.d.lua',
      line: 80,
      kind: 'function',
      owner: 'CascadeParticleSystemInstance',
      name: 'SetFloatParameter',
      documentation: '',
      invocation: 'instance',
      declaration: 'CascadeParticleSystemInstance:SetFloatParameter(name, value) end',
      annotations: ['@param name string', '@param value number', '@return nil'],
    },
    {
      source: '.emmylua/CascadeParticleSystemInstance.d.lua',
      line: 85,
      kind: 'function',
      owner: 'CascadeParticleSystemInstance',
      name: 'SetIntParameter',
      documentation: '',
      invocation: 'instance',
      declaration: 'CascadeParticleSystemInstance:SetIntParameter(name, value) end',
      annotations: ['@param name string', '@param value integer', '@return nil'],
    },
    {
      source: '.emmylua/CascadeParticleSystemInstance.d.lua',
      line: 90,
      kind: 'function',
      owner: 'CascadeParticleSystemInstance',
      name: 'SetBoolParameter',
      documentation: '',
      invocation: 'instance',
      declaration: 'CascadeParticleSystemInstance:SetBoolParameter(name, value) end',
      annotations: ['@param name string', '@param value boolean', '@return nil'],
    },
    {
      source: '.emmylua/CascadeParticleSystemInstance.d.lua',
      line: 95,
      kind: 'function',
      owner: 'CascadeParticleSystemInstance',
      name: 'SetVectorParameter',
      documentation: '',
      invocation: 'instance',
      declaration: 'CascadeParticleSystemInstance:SetVectorParameter(name, value) end',
      annotations: ['@param name string', '@param value Vector3', '@return nil'],
    },
    {
      source: '.emmylua/CascadeParticleSystemInstance.d.lua',
      line: 100,
      kind: 'function',
      owner: 'CascadeParticleSystemInstance',
      name: 'SetColorParameter',
      documentation: '',
      invocation: 'instance',
      declaration: 'CascadeParticleSystemInstance:SetColorParameter(name, value) end',
      annotations: ['@param name string', '@param value Color', '@return nil'],
    },
    {
      source: '.emmylua/CascadeParticleSystemInstance.d.lua',
      line: 105,
      kind: 'function',
      owner: 'CascadeParticleSystemInstance',
      name: 'SetBeamEndPoint',
      documentation: '',
      invocation: 'instance',
      declaration: 'CascadeParticleSystemInstance:SetBeamEndPoint(emitterIndex, point) end',
      annotations: ['@param emitterIndex integer', '@param point Vector3', '@return nil'],
    },
    {
      source: '.emmylua/CascadeParticleSystemInstance.d.lua',
      line: 111,
      kind: 'function',
      owner: 'CascadeParticleSystemInstance',
      name: 'SetBeamSourcePoint',
      documentation: '',
      invocation: 'instance',
      declaration:
        'CascadeParticleSystemInstance:SetBeamSourcePoint(emitterIndex, point, sourceIndex) end',
      annotations: [
        '@param emitterIndex integer',
        '@param point Vector3',
        '@param sourceIndex integer',
        '@return nil',
      ],
    },
    {
      source: '.emmylua/CascadeParticleSystemInstance.d.lua',
      line: 117,
      kind: 'function',
      owner: 'CascadeParticleSystemInstance',
      name: 'SetBeamSourceTangent',
      documentation: '',
      invocation: 'instance',
      declaration:
        'CascadeParticleSystemInstance:SetBeamSourceTangent(emitterIndex, tangent, sourceIndex) end',
      annotations: [
        '@param emitterIndex integer',
        '@param tangent Vector3',
        '@param sourceIndex integer',
        '@return nil',
      ],
    },
    {
      source: '.emmylua/CascadeParticleSystemInstance.d.lua',
      line: 123,
      kind: 'function',
      owner: 'CascadeParticleSystemInstance',
      name: 'SetBeamSourceStrength',
      documentation: '',
      invocation: 'instance',
      declaration:
        'CascadeParticleSystemInstance:SetBeamSourceStrength(emitterIndex, strength, sourceIndex) end',
      annotations: [
        '@param emitterIndex integer',
        '@param strength number',
        '@param sourceIndex integer',
        '@return nil',
      ],
    },
    {
      source: '.emmylua/CascadeParticleSystemInstance.d.lua',
      line: 129,
      kind: 'function',
      owner: 'CascadeParticleSystemInstance',
      name: 'SetBeamTargetPoint',
      documentation: '',
      invocation: 'instance',
      declaration:
        'CascadeParticleSystemInstance:SetBeamTargetPoint(emitterIndex, point, targetIndex) end',
      annotations: [
        '@param emitterIndex integer',
        '@param point Vector3',
        '@param targetIndex integer',
        '@return nil',
      ],
    },
    {
      source: '.emmylua/CascadeParticleSystemInstance.d.lua',
      line: 135,
      kind: 'function',
      owner: 'CascadeParticleSystemInstance',
      name: 'SetBeamTargetTangent',
      documentation: '',
      invocation: 'instance',
      declaration:
        'CascadeParticleSystemInstance:SetBeamTargetTangent(emitterIndex, tangent, targetIndex) end',
      annotations: [
        '@param emitterIndex integer',
        '@param tangent Vector3',
        '@param targetIndex integer',
        '@return nil',
      ],
    },
    {
      source: '.emmylua/CascadeParticleSystemInstance.d.lua',
      line: 141,
      kind: 'function',
      owner: 'CascadeParticleSystemInstance',
      name: 'SetBeamTargetStrength',
      documentation: '',
      invocation: 'instance',
      declaration:
        'CascadeParticleSystemInstance:SetBeamTargetStrength(emitterIndex, strength, targetIndex) end',
      annotations: [
        '@param emitterIndex integer',
        '@param strength number',
        '@param targetIndex integer',
        '@return nil',
      ],
    },
    {
      source: '.emmylua/CascadeParticleSystemInstance.d.lua',
      line: 148,
      kind: 'function',
      owner: 'CascadeParticleSystemInstance',
      name: 'BeginTrails',
      documentation: '',
      invocation: 'instance',
      declaration:
        'CascadeParticleSystemInstance:BeginTrails(firstSocketName, secondSocketName, widthMode, width) end',
      annotations: [
        '@param firstSocketName string',
        '@param secondSocketName string',
        '@param widthMode CascadeTrailWidthMode',
        '@param width number',
        '@return nil',
      ],
    },
    {
      source: '.emmylua/CascadeParticleSystemInstance.d.lua',
      line: 151,
      kind: 'function',
      owner: 'CascadeParticleSystemInstance',
      name: 'EndTrails',
      documentation: '',
      invocation: 'instance',
      declaration: 'CascadeParticleSystemInstance:EndTrails() end',
      annotations: ['@return nil'],
    },
    {
      source: '.emmylua/CascadeParticleSystemInstance.d.lua',
      line: 158,
      kind: 'function',
      owner: 'CascadeParticleSystemInstance',
      name: 'SetTrailSourceData',
      documentation: '',
      invocation: 'instance',
      declaration:
        'CascadeParticleSystemInstance:SetTrailSourceData(firstSocketName, secondSocketName, widthMode, width) end',
      annotations: [
        '@param firstSocketName string',
        '@param secondSocketName string',
        '@param widthMode CascadeTrailWidthMode',
        '@param width number',
        '@return nil',
      ],
    },
  ]
}
