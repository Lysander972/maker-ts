import type { MakerApiEntry } from '../MakerApiFacts.ts'
// ---@meta
// --- Auto-generated from Audio/SoundSource3D
// --- SoundDistanceModel enum values
// ---@alias SoundDistanceModel integer
// ---@type SoundDistanceModel
// ---@type SoundDistanceModel
// ---@type SoundDistanceModel
// --- SoundPanningModel enum values
// ---@alias SoundPanningModel integer
// ---@type SoundPanningModel
// ---@type SoundPanningModel
// ---@class SoundSource3D : SoundSource
// ---@field nearDistance number Near distance in world units.
// ---@field farDistance number Far distance in world units; outside it the source is silent.
// ---@field innerAngle number Inner cone angle in degrees.
// ---@field outerAngle number Outer cone angle in degrees.
// ---@field rolloffFactor number Positive distance rolloff exponent.
// ---@field distanceModel SoundDistanceModel Distance model: DISTANCE_LINEAR, DISTANCE_INVERSE or DISTANCE_EXPONENTIAL.
// ---@field panningModel SoundPanningModel Panning model: PANNING_LINEAR or PANNING_EQUAL_POWER.
// --- Set near/far distance attenuation in world units. Outside farDistance the source is silent.
// --- rolloffFactor controls the curve and is clamped to a positive minimum.
// ---@param nearDistance number
// ---@param farDistance number
// ---@param rolloffFactor number
// ---@return nil
// --- Set directional attenuation angles in degrees. 360 degrees disables directional attenuation.
// ---@param innerAngle number
// ---@param outerAngle number
// ---@return nil
// --- Set the distance inside which the source is not attenuated.
// ---@param distance number
// ---@return nil
// --- Set the distance outside which the source is fully attenuated.
// ---@param distance number
// ---@return nil
// --- Set the inner cone angle in degrees. The default 360 is omnidirectional.
// ---@param angle number
// ---@return nil
// --- Set the outer cone angle in degrees. Outside this cone the source is fully attenuated.
// ---@param angle number
// ---@return nil
// --- Set the positive distance rolloff exponent.
// ---@param factor number
// ---@return nil
// --- Set how the source attenuates with distance d. DISTANCE_LINEAR (default): (1 - (d - near) / (far - near)) ^ rolloff,
// --- silent beyond far. DISTANCE_INVERSE: near / (near + rolloff * (max(d, near) - near)). DISTANCE_EXPONENTIAL:
// --- (max(d, near) / near) ^ -rolloff. The last two match WebAudio, ignore far and need a near distance above 0.
// ---@param model SoundDistanceModel
// ---@return nil
// --- Set how the source pans. PANNING_LINEAR (default) is louder at the sides than in front; PANNING_EQUAL_POWER
// --- matches WebAudio's PannerNode and keeps the power constant (0.71 per channel in front).
// ---@param model SoundPanningModel
// ---@return nil
// --- Recalculate attenuation and panning from the current source and listener transforms.
// --- SoundSource3D::Update calls this automatically; manual calls are only needed after immediate custom changes.
// ---@return nil
// --- Return the near distance in world units.
// ---@return number
// --- Return the far distance in world units.
// ---@return number
// --- Return the inner cone angle in degrees.
// ---@return number
// --- Return the outer cone angle in degrees.
// ---@return number
// --- Return the rolloff exponent. The historical method name contains a spelling error.
// ---@return number
// --- Return the distance model.
// ---@return SoundDistanceModel
// --- Return the panning model.
// ---@return SoundPanningModel
export class SourceFacts {
  private constructor() {}
  public static readonly entries: readonly MakerApiEntry[] = [
    {
      source: '.emmylua/SoundSource3D.d.lua',
      line: 6,
      kind: 'alias',
      owner: '',
      name: 'SoundDistanceModel',
      documentation: 'SoundDistanceModel enum values',
      invocation: 'global',
      declaration: 'SoundDistanceModel integer',
      annotations: [],
    },
    {
      source: '.emmylua/SoundSource3D.d.lua',
      line: 9,
      kind: 'value',
      owner: '',
      name: 'DISTANCE_LINEAR',
      documentation: '',
      invocation: 'global',
      declaration: 'DISTANCE_LINEAR = DISTANCE_LINEAR',
      annotations: ['@type SoundDistanceModel'],
    },
    {
      source: '.emmylua/SoundSource3D.d.lua',
      line: 11,
      kind: 'value',
      owner: '',
      name: 'DISTANCE_INVERSE',
      documentation: '',
      invocation: 'global',
      declaration: 'DISTANCE_INVERSE = DISTANCE_INVERSE',
      annotations: ['@type SoundDistanceModel'],
    },
    {
      source: '.emmylua/SoundSource3D.d.lua',
      line: 13,
      kind: 'value',
      owner: '',
      name: 'DISTANCE_EXPONENTIAL',
      documentation: '',
      invocation: 'global',
      declaration: 'DISTANCE_EXPONENTIAL = DISTANCE_EXPONENTIAL',
      annotations: ['@type SoundDistanceModel'],
    },
    {
      source: '.emmylua/SoundSource3D.d.lua',
      line: 16,
      kind: 'alias',
      owner: '',
      name: 'SoundPanningModel',
      documentation: 'SoundPanningModel enum values',
      invocation: 'global',
      declaration: 'SoundPanningModel integer',
      annotations: [],
    },
    {
      source: '.emmylua/SoundSource3D.d.lua',
      line: 19,
      kind: 'value',
      owner: '',
      name: 'PANNING_LINEAR',
      documentation: '',
      invocation: 'global',
      declaration: 'PANNING_LINEAR = PANNING_LINEAR',
      annotations: ['@type SoundPanningModel'],
    },
    {
      source: '.emmylua/SoundSource3D.d.lua',
      line: 21,
      kind: 'value',
      owner: '',
      name: 'PANNING_EQUAL_POWER',
      documentation: '',
      invocation: 'global',
      declaration: 'PANNING_EQUAL_POWER = PANNING_EQUAL_POWER',
      annotations: ['@type SoundPanningModel'],
    },
    {
      source: '.emmylua/SoundSource3D.d.lua',
      line: 23,
      kind: 'class',
      owner: '',
      name: 'SoundSource3D',
      documentation: '',
      invocation: 'global',
      declaration: 'SoundSource3D : SoundSource',
      annotations: [],
    },
    {
      source: '.emmylua/SoundSource3D.d.lua',
      line: 24,
      kind: 'field',
      owner: 'SoundSource3D',
      name: 'nearDistance',
      documentation: '',
      invocation: 'instance',
      declaration: 'nearDistance number Near distance in world units.',
      annotations: [],
    },
    {
      source: '.emmylua/SoundSource3D.d.lua',
      line: 25,
      kind: 'field',
      owner: 'SoundSource3D',
      name: 'farDistance',
      documentation: '',
      invocation: 'instance',
      declaration:
        'farDistance number Far distance in world units; outside it the source is silent.',
      annotations: [],
    },
    {
      source: '.emmylua/SoundSource3D.d.lua',
      line: 26,
      kind: 'field',
      owner: 'SoundSource3D',
      name: 'innerAngle',
      documentation: '',
      invocation: 'instance',
      declaration: 'innerAngle number Inner cone angle in degrees.',
      annotations: [],
    },
    {
      source: '.emmylua/SoundSource3D.d.lua',
      line: 27,
      kind: 'field',
      owner: 'SoundSource3D',
      name: 'outerAngle',
      documentation: '',
      invocation: 'instance',
      declaration: 'outerAngle number Outer cone angle in degrees.',
      annotations: [],
    },
    {
      source: '.emmylua/SoundSource3D.d.lua',
      line: 28,
      kind: 'field',
      owner: 'SoundSource3D',
      name: 'rolloffFactor',
      documentation: '',
      invocation: 'instance',
      declaration: 'rolloffFactor number Positive distance rolloff exponent.',
      annotations: [],
    },
    {
      source: '.emmylua/SoundSource3D.d.lua',
      line: 29,
      kind: 'field',
      owner: 'SoundSource3D',
      name: 'distanceModel',
      documentation: '',
      invocation: 'instance',
      declaration:
        'distanceModel SoundDistanceModel Distance model: DISTANCE_LINEAR, DISTANCE_INVERSE or DISTANCE_EXPONENTIAL.',
      annotations: [],
    },
    {
      source: '.emmylua/SoundSource3D.d.lua',
      line: 30,
      kind: 'field',
      owner: 'SoundSource3D',
      name: 'panningModel',
      documentation: '',
      invocation: 'instance',
      declaration:
        'panningModel SoundPanningModel Panning model: PANNING_LINEAR or PANNING_EQUAL_POWER.',
      annotations: [],
    },
    {
      source: '.emmylua/SoundSource3D.d.lua',
      line: 31,
      kind: 'value',
      owner: '',
      name: 'SoundSource3D',
      documentation: '',
      invocation: 'global',
      declaration: 'SoundSource3D = {}',
      annotations: [],
    },
    {
      source: '.emmylua/SoundSource3D.d.lua',
      line: 39,
      kind: 'function',
      owner: 'SoundSource3D',
      name: 'SetDistanceAttenuation',
      documentation:
        'Set near/far distance attenuation in world units. Outside farDistance the source is silent.\nrolloffFactor controls the curve and is clamped to a positive minimum.',
      invocation: 'instance',
      declaration:
        'SoundSource3D:SetDistanceAttenuation(nearDistance, farDistance, rolloffFactor) end',
      annotations: [
        '@param nearDistance number',
        '@param farDistance number',
        '@param rolloffFactor number',
        '@return nil',
      ],
    },
    {
      source: '.emmylua/SoundSource3D.d.lua',
      line: 45,
      kind: 'function',
      owner: 'SoundSource3D',
      name: 'SetAngleAttenuation',
      documentation:
        'Set directional attenuation angles in degrees. 360 degrees disables directional attenuation.',
      invocation: 'instance',
      declaration: 'SoundSource3D:SetAngleAttenuation(innerAngle, outerAngle) end',
      annotations: ['@param innerAngle number', '@param outerAngle number', '@return nil'],
    },
    {
      source: '.emmylua/SoundSource3D.d.lua',
      line: 50,
      kind: 'function',
      owner: 'SoundSource3D',
      name: 'SetNearDistance',
      documentation: 'Set the distance inside which the source is not attenuated.',
      invocation: 'instance',
      declaration: 'SoundSource3D:SetNearDistance(distance) end',
      annotations: ['@param distance number', '@return nil'],
    },
    {
      source: '.emmylua/SoundSource3D.d.lua',
      line: 55,
      kind: 'function',
      owner: 'SoundSource3D',
      name: 'SetFarDistance',
      documentation: 'Set the distance outside which the source is fully attenuated.',
      invocation: 'instance',
      declaration: 'SoundSource3D:SetFarDistance(distance) end',
      annotations: ['@param distance number', '@return nil'],
    },
    {
      source: '.emmylua/SoundSource3D.d.lua',
      line: 60,
      kind: 'function',
      owner: 'SoundSource3D',
      name: 'SetInnerAngle',
      documentation: 'Set the inner cone angle in degrees. The default 360 is omnidirectional.',
      invocation: 'instance',
      declaration: 'SoundSource3D:SetInnerAngle(angle) end',
      annotations: ['@param angle number', '@return nil'],
    },
    {
      source: '.emmylua/SoundSource3D.d.lua',
      line: 65,
      kind: 'function',
      owner: 'SoundSource3D',
      name: 'SetOuterAngle',
      documentation:
        'Set the outer cone angle in degrees. Outside this cone the source is fully attenuated.',
      invocation: 'instance',
      declaration: 'SoundSource3D:SetOuterAngle(angle) end',
      annotations: ['@param angle number', '@return nil'],
    },
    {
      source: '.emmylua/SoundSource3D.d.lua',
      line: 70,
      kind: 'function',
      owner: 'SoundSource3D',
      name: 'SetRolloffFactor',
      documentation: 'Set the positive distance rolloff exponent.',
      invocation: 'instance',
      declaration: 'SoundSource3D:SetRolloffFactor(factor) end',
      annotations: ['@param factor number', '@return nil'],
    },
    {
      source: '.emmylua/SoundSource3D.d.lua',
      line: 77,
      kind: 'function',
      owner: 'SoundSource3D',
      name: 'SetDistanceModel',
      documentation:
        'Set how the source attenuates with distance d. DISTANCE_LINEAR (default): (1 - (d - near) / (far - near)) ^ rolloff,\nsilent beyond far. DISTANCE_INVERSE: near / (near + rolloff * (max(d, near) - near)). DISTANCE_EXPONENTIAL:\n(max(d, near) / near) ^ -rolloff. The last two match WebAudio, ignore far and need a near distance above 0.',
      invocation: 'instance',
      declaration: 'SoundSource3D:SetDistanceModel(model) end',
      annotations: ['@param model SoundDistanceModel', '@return nil'],
    },
    {
      source: '.emmylua/SoundSource3D.d.lua',
      line: 83,
      kind: 'function',
      owner: 'SoundSource3D',
      name: 'SetPanningModel',
      documentation:
        "Set how the source pans. PANNING_LINEAR (default) is louder at the sides than in front; PANNING_EQUAL_POWER\nmatches WebAudio's PannerNode and keeps the power constant (0.71 per channel in front).",
      invocation: 'instance',
      declaration: 'SoundSource3D:SetPanningModel(model) end',
      annotations: ['@param model SoundPanningModel', '@return nil'],
    },
    {
      source: '.emmylua/SoundSource3D.d.lua',
      line: 88,
      kind: 'function',
      owner: 'SoundSource3D',
      name: 'CalculateAttenuation',
      documentation:
        'Recalculate attenuation and panning from the current source and listener transforms.\nSoundSource3D::Update calls this automatically; manual calls are only needed after immediate custom changes.',
      invocation: 'instance',
      declaration: 'SoundSource3D:CalculateAttenuation() end',
      annotations: ['@return nil'],
    },
    {
      source: '.emmylua/SoundSource3D.d.lua',
      line: 92,
      kind: 'function',
      owner: 'SoundSource3D',
      name: 'GetNearDistance',
      documentation: 'Return the near distance in world units.',
      invocation: 'instance',
      declaration: 'SoundSource3D:GetNearDistance() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/SoundSource3D.d.lua',
      line: 96,
      kind: 'function',
      owner: 'SoundSource3D',
      name: 'GetFarDistance',
      documentation: 'Return the far distance in world units.',
      invocation: 'instance',
      declaration: 'SoundSource3D:GetFarDistance() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/SoundSource3D.d.lua',
      line: 100,
      kind: 'function',
      owner: 'SoundSource3D',
      name: 'GetInnerAngle',
      documentation: 'Return the inner cone angle in degrees.',
      invocation: 'instance',
      declaration: 'SoundSource3D:GetInnerAngle() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/SoundSource3D.d.lua',
      line: 104,
      kind: 'function',
      owner: 'SoundSource3D',
      name: 'GetOuterAngle',
      documentation: 'Return the outer cone angle in degrees.',
      invocation: 'instance',
      declaration: 'SoundSource3D:GetOuterAngle() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/SoundSource3D.d.lua',
      line: 108,
      kind: 'function',
      owner: 'SoundSource3D',
      name: 'RollAngleoffFactor',
      documentation:
        'Return the rolloff exponent. The historical method name contains a spelling error.',
      invocation: 'instance',
      declaration: 'SoundSource3D:RollAngleoffFactor() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/SoundSource3D.d.lua',
      line: 112,
      kind: 'function',
      owner: 'SoundSource3D',
      name: 'GetDistanceModel',
      documentation: 'Return the distance model.',
      invocation: 'instance',
      declaration: 'SoundSource3D:GetDistanceModel() end',
      annotations: ['@return SoundDistanceModel'],
    },
    {
      source: '.emmylua/SoundSource3D.d.lua',
      line: 116,
      kind: 'function',
      owner: 'SoundSource3D',
      name: 'GetPanningModel',
      documentation: 'Return the panning model.',
      invocation: 'instance',
      declaration: 'SoundSource3D:GetPanningModel() end',
      annotations: ['@return SoundPanningModel'],
    },
  ]
}
