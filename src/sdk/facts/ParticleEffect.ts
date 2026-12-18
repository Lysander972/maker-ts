import type { MakerApiEntry } from '../MakerApiFacts.ts'
// ---@meta
// --- Auto-generated from Graphics/ParticleEffect
// --- EmitterType enum values
// ---@alias EmitterType integer
// ---@type EmitterType
// ---@type EmitterType
// ---@class ColorFrame
// ---@overload fun(color: Color): ColorFrame
// ---@overload fun(color: Color, time: number): ColorFrame
// ---@overload fun(): ColorFrame
// ---@field color Color
// ---@field time number
// ---@overload fun(self: ColorFrame, color: Color): ColorFrame
// ---@overload fun(color: Color): ColorFrame
// ---@overload fun(self: ColorFrame, color: Color, time: number): ColorFrame
// ---@overload fun(color: Color, time: number): ColorFrame
// ---@return ColorFrame
// ---@param next ColorFrame
// ---@param time number
// ---@return Color
// ---@class TextureFrame
// ---@overload fun(): TextureFrame
// ---@field uv Rect
// ---@field time number
// ---@return TextureFrame
// ---@class ParticleEffect : Resource
// ---@overload fun(): ParticleEffect
// ---@field material Material
// ---@field numParticles integer
// ---@field updateInvisible boolean
// ---@field relative boolean
// ---@field scaled boolean
// ---@field sorted boolean
// ---@field fixedScreenSize boolean
// ---@field animationLodBias number
// ---@field emitterType EmitterType
// ---@field emitterSize Vector3
// ---@field minDirection Vector3
// ---@field maxDirection Vector3
// ---@field constantForce Vector3
// ---@field dampingForce number
// ---@field activeTime number
// ---@field inactiveTime number
// ---@field minEmissionRate number
// ---@field maxEmissionRate number
// ---@field minParticleSize Vector2
// ---@field maxParticleSize Vector2
// ---@field minTimeToLive number
// ---@field maxTimeToLive number
// ---@field minVelocity number
// ---@field maxVelocity number
// ---@field minRotation number
// ---@field maxRotation number
// ---@field minRotationSpeed number
// ---@field maxRotationSpeed number
// ---@field sizeAdd number
// ---@field sizeMul number
// ---@field numColorFrames integer
// ---@field numTextureFrames integer
// ---@return ParticleEffect
// ---@param material Material
// ---@return nil
// ---@param num integer
// ---@return nil
// ---@param enable boolean
// ---@return nil
// ---@param enable boolean
// ---@return nil
// ---@param enable boolean
// ---@return nil
// ---@param enable boolean
// ---@return nil
// ---@param enable boolean
// ---@return nil
// ---@param lodBias number
// ---@return nil
// ---@param type EmitterType
// ---@return nil
// ---@param size Vector3
// ---@return nil
// ---@param direction Vector3
// ---@return nil
// ---@param direction Vector3
// ---@return nil
// ---@param force Vector3
// ---@return nil
// ---@param force number
// ---@return nil
// ---@param time number
// ---@return nil
// ---@param time number
// ---@return nil
// ---@param rate number
// ---@return nil
// ---@param rate number
// ---@return nil
// ---@param size Vector2
// ---@return nil
// ---@param size Vector2
// ---@return nil
// ---@param time number
// ---@return nil
// ---@param time number
// ---@return nil
// ---@param velocity number
// ---@return nil
// ---@param velocity number
// ---@return nil
// ---@param rotation number
// ---@return nil
// ---@param rotation number
// ---@return nil
// ---@param speed number
// ---@return nil
// ---@param speed number
// ---@return nil
// ---@param sizeAdd number
// ---@return nil
// ---@param sizeMul number
// ---@return nil
// ---@param color Color
// ---@param time number
// ---@return nil
// ---@param colorFrame ColorFrame
// ---@return nil
// ---@param index integer
// ---@return nil
// ---@param index integer
// ---@param colorFrame ColorFrame
// ---@return nil
// ---@param number integer
// ---@return nil
// ---@return nil
// ---@param uv Rect
// ---@param time number
// ---@return nil
// ---@param textureFrame TextureFrame
// ---@return nil
// ---@param index integer
// ---@return nil
// ---@param index integer
// ---@param textureFrame TextureFrame
// ---@return nil
// ---@param number integer
// ---@return nil
// ---@return nil
// ---@param cloneName? string
// ---@return ParticleEffect
// ---@return Material
// ---@return integer
// ---@return boolean
// ---@return boolean
// ---@return boolean
// ---@return boolean
// ---@return boolean
// ---@return number
// ---@return EmitterType
// ---@return Vector3
// ---@return Vector3
// ---@return Vector3
// ---@return Vector3
// ---@return number
// ---@return number
// ---@return number
// ---@return number
// ---@return number
// ---@return Vector2
// ---@return Vector2
// ---@return number
// ---@return number
// ---@return number
// ---@return number
// ---@return number
// ---@return number
// ---@return number
// ---@return number
// ---@return number
// ---@return number
// ---@return integer
// ---@param index integer
// ---@return ColorFrame
// ---@return integer
// ---@param index integer
// ---@return TextureFrame
export class SourceFacts {
  private constructor() {}
  public static readonly entries: readonly MakerApiEntry[] = [
    {
      source: '.emmylua/ParticleEffect.d.lua',
      line: 6,
      kind: 'alias',
      owner: '',
      name: 'EmitterType',
      documentation: 'EmitterType enum values',
      invocation: 'global',
      declaration: 'EmitterType integer',
      annotations: [],
    },
    {
      source: '.emmylua/ParticleEffect.d.lua',
      line: 9,
      kind: 'value',
      owner: '',
      name: 'EMITTER_SPHERE',
      documentation: '',
      invocation: 'global',
      declaration: 'EMITTER_SPHERE = EMITTER_SPHERE',
      annotations: ['@type EmitterType'],
    },
    {
      source: '.emmylua/ParticleEffect.d.lua',
      line: 11,
      kind: 'value',
      owner: '',
      name: 'EMITTER_BOX',
      documentation: '',
      invocation: 'global',
      declaration: 'EMITTER_BOX = EMITTER_BOX',
      annotations: ['@type EmitterType'],
    },
    {
      source: '.emmylua/ParticleEffect.d.lua',
      line: 13,
      kind: 'class',
      owner: '',
      name: 'ColorFrame',
      documentation: '',
      invocation: 'global',
      declaration: 'ColorFrame',
      annotations: [],
    },
    {
      source: '.emmylua/ParticleEffect.d.lua',
      line: 17,
      kind: 'field',
      owner: 'ColorFrame',
      name: 'color',
      documentation: '',
      invocation: 'instance',
      declaration: 'color Color',
      annotations: [],
    },
    {
      source: '.emmylua/ParticleEffect.d.lua',
      line: 18,
      kind: 'field',
      owner: 'ColorFrame',
      name: 'time',
      documentation: '',
      invocation: 'instance',
      declaration: 'time number',
      annotations: [],
    },
    {
      source: '.emmylua/ParticleEffect.d.lua',
      line: 19,
      kind: 'value',
      owner: '',
      name: 'ColorFrame',
      documentation: '',
      invocation: 'global',
      declaration: 'ColorFrame = {}',
      annotations: [
        '@overload fun(color: Color): ColorFrame',
        '@overload fun(color: Color, time: number): ColorFrame',
        '@overload fun(): ColorFrame',
      ],
    },
    {
      source: '.emmylua/ParticleEffect.d.lua',
      line: 26,
      kind: 'function',
      owner: 'ColorFrame',
      name: 'new',
      documentation: '',
      invocation: 'static',
      declaration: 'ColorFrame.new() end',
      annotations: [
        '@overload fun(self: ColorFrame, color: Color): ColorFrame',
        '@overload fun(color: Color): ColorFrame',
        '@overload fun(self: ColorFrame, color: Color, time: number): ColorFrame',
        '@overload fun(color: Color, time: number): ColorFrame',
        '@return ColorFrame',
      ],
    },
    {
      source: '.emmylua/ParticleEffect.d.lua',
      line: 31,
      kind: 'function',
      owner: 'ColorFrame',
      name: 'Interpolate',
      documentation: '',
      invocation: 'instance',
      declaration: 'ColorFrame:Interpolate(next, time) end',
      annotations: ['@param next ColorFrame', '@param time number', '@return Color'],
    },
    {
      source: '.emmylua/ParticleEffect.d.lua',
      line: 34,
      kind: 'class',
      owner: '',
      name: 'TextureFrame',
      documentation: '',
      invocation: 'global',
      declaration: 'TextureFrame',
      annotations: [],
    },
    {
      source: '.emmylua/ParticleEffect.d.lua',
      line: 36,
      kind: 'field',
      owner: 'TextureFrame',
      name: 'uv',
      documentation: '',
      invocation: 'instance',
      declaration: 'uv Rect',
      annotations: [],
    },
    {
      source: '.emmylua/ParticleEffect.d.lua',
      line: 37,
      kind: 'field',
      owner: 'TextureFrame',
      name: 'time',
      documentation: '',
      invocation: 'instance',
      declaration: 'time number',
      annotations: [],
    },
    {
      source: '.emmylua/ParticleEffect.d.lua',
      line: 38,
      kind: 'value',
      owner: '',
      name: 'TextureFrame',
      documentation: '',
      invocation: 'global',
      declaration: 'TextureFrame = {}',
      annotations: ['@overload fun(): TextureFrame'],
    },
    {
      source: '.emmylua/ParticleEffect.d.lua',
      line: 41,
      kind: 'function',
      owner: 'TextureFrame',
      name: 'new',
      documentation: '',
      invocation: 'static',
      declaration: 'TextureFrame.new() end',
      annotations: ['@return TextureFrame'],
    },
    {
      source: '.emmylua/ParticleEffect.d.lua',
      line: 44,
      kind: 'class',
      owner: '',
      name: 'ParticleEffect',
      documentation: '',
      invocation: 'global',
      declaration: 'ParticleEffect : Resource',
      annotations: [],
    },
    {
      source: '.emmylua/ParticleEffect.d.lua',
      line: 46,
      kind: 'field',
      owner: 'ParticleEffect',
      name: 'material',
      documentation: '',
      invocation: 'instance',
      declaration: 'material Material',
      annotations: [],
    },
    {
      source: '.emmylua/ParticleEffect.d.lua',
      line: 47,
      kind: 'field',
      owner: 'ParticleEffect',
      name: 'numParticles',
      documentation: '',
      invocation: 'instance',
      declaration: 'numParticles integer',
      annotations: [],
    },
    {
      source: '.emmylua/ParticleEffect.d.lua',
      line: 48,
      kind: 'field',
      owner: 'ParticleEffect',
      name: 'updateInvisible',
      documentation: '',
      invocation: 'instance',
      declaration: 'updateInvisible boolean',
      annotations: [],
    },
    {
      source: '.emmylua/ParticleEffect.d.lua',
      line: 49,
      kind: 'field',
      owner: 'ParticleEffect',
      name: 'relative',
      documentation: '',
      invocation: 'instance',
      declaration: 'relative boolean',
      annotations: [],
    },
    {
      source: '.emmylua/ParticleEffect.d.lua',
      line: 50,
      kind: 'field',
      owner: 'ParticleEffect',
      name: 'scaled',
      documentation: '',
      invocation: 'instance',
      declaration: 'scaled boolean',
      annotations: [],
    },
    {
      source: '.emmylua/ParticleEffect.d.lua',
      line: 51,
      kind: 'field',
      owner: 'ParticleEffect',
      name: 'sorted',
      documentation: '',
      invocation: 'instance',
      declaration: 'sorted boolean',
      annotations: [],
    },
    {
      source: '.emmylua/ParticleEffect.d.lua',
      line: 52,
      kind: 'field',
      owner: 'ParticleEffect',
      name: 'fixedScreenSize',
      documentation: '',
      invocation: 'instance',
      declaration: 'fixedScreenSize boolean',
      annotations: [],
    },
    {
      source: '.emmylua/ParticleEffect.d.lua',
      line: 53,
      kind: 'field',
      owner: 'ParticleEffect',
      name: 'animationLodBias',
      documentation: '',
      invocation: 'instance',
      declaration: 'animationLodBias number',
      annotations: [],
    },
    {
      source: '.emmylua/ParticleEffect.d.lua',
      line: 54,
      kind: 'field',
      owner: 'ParticleEffect',
      name: 'emitterType',
      documentation: '',
      invocation: 'instance',
      declaration: 'emitterType EmitterType',
      annotations: [],
    },
    {
      source: '.emmylua/ParticleEffect.d.lua',
      line: 55,
      kind: 'field',
      owner: 'ParticleEffect',
      name: 'emitterSize',
      documentation: '',
      invocation: 'instance',
      declaration: 'emitterSize Vector3',
      annotations: [],
    },
    {
      source: '.emmylua/ParticleEffect.d.lua',
      line: 56,
      kind: 'field',
      owner: 'ParticleEffect',
      name: 'minDirection',
      documentation: '',
      invocation: 'instance',
      declaration: 'minDirection Vector3',
      annotations: [],
    },
    {
      source: '.emmylua/ParticleEffect.d.lua',
      line: 57,
      kind: 'field',
      owner: 'ParticleEffect',
      name: 'maxDirection',
      documentation: '',
      invocation: 'instance',
      declaration: 'maxDirection Vector3',
      annotations: [],
    },
    {
      source: '.emmylua/ParticleEffect.d.lua',
      line: 58,
      kind: 'field',
      owner: 'ParticleEffect',
      name: 'constantForce',
      documentation: '',
      invocation: 'instance',
      declaration: 'constantForce Vector3',
      annotations: [],
    },
    {
      source: '.emmylua/ParticleEffect.d.lua',
      line: 59,
      kind: 'field',
      owner: 'ParticleEffect',
      name: 'dampingForce',
      documentation: '',
      invocation: 'instance',
      declaration: 'dampingForce number',
      annotations: [],
    },
    {
      source: '.emmylua/ParticleEffect.d.lua',
      line: 60,
      kind: 'field',
      owner: 'ParticleEffect',
      name: 'activeTime',
      documentation: '',
      invocation: 'instance',
      declaration: 'activeTime number',
      annotations: [],
    },
    {
      source: '.emmylua/ParticleEffect.d.lua',
      line: 61,
      kind: 'field',
      owner: 'ParticleEffect',
      name: 'inactiveTime',
      documentation: '',
      invocation: 'instance',
      declaration: 'inactiveTime number',
      annotations: [],
    },
    {
      source: '.emmylua/ParticleEffect.d.lua',
      line: 62,
      kind: 'field',
      owner: 'ParticleEffect',
      name: 'minEmissionRate',
      documentation: '',
      invocation: 'instance',
      declaration: 'minEmissionRate number',
      annotations: [],
    },
    {
      source: '.emmylua/ParticleEffect.d.lua',
      line: 63,
      kind: 'field',
      owner: 'ParticleEffect',
      name: 'maxEmissionRate',
      documentation: '',
      invocation: 'instance',
      declaration: 'maxEmissionRate number',
      annotations: [],
    },
    {
      source: '.emmylua/ParticleEffect.d.lua',
      line: 64,
      kind: 'field',
      owner: 'ParticleEffect',
      name: 'minParticleSize',
      documentation: '',
      invocation: 'instance',
      declaration: 'minParticleSize Vector2',
      annotations: [],
    },
    {
      source: '.emmylua/ParticleEffect.d.lua',
      line: 65,
      kind: 'field',
      owner: 'ParticleEffect',
      name: 'maxParticleSize',
      documentation: '',
      invocation: 'instance',
      declaration: 'maxParticleSize Vector2',
      annotations: [],
    },
    {
      source: '.emmylua/ParticleEffect.d.lua',
      line: 66,
      kind: 'field',
      owner: 'ParticleEffect',
      name: 'minTimeToLive',
      documentation: '',
      invocation: 'instance',
      declaration: 'minTimeToLive number',
      annotations: [],
    },
    {
      source: '.emmylua/ParticleEffect.d.lua',
      line: 67,
      kind: 'field',
      owner: 'ParticleEffect',
      name: 'maxTimeToLive',
      documentation: '',
      invocation: 'instance',
      declaration: 'maxTimeToLive number',
      annotations: [],
    },
    {
      source: '.emmylua/ParticleEffect.d.lua',
      line: 68,
      kind: 'field',
      owner: 'ParticleEffect',
      name: 'minVelocity',
      documentation: '',
      invocation: 'instance',
      declaration: 'minVelocity number',
      annotations: [],
    },
    {
      source: '.emmylua/ParticleEffect.d.lua',
      line: 69,
      kind: 'field',
      owner: 'ParticleEffect',
      name: 'maxVelocity',
      documentation: '',
      invocation: 'instance',
      declaration: 'maxVelocity number',
      annotations: [],
    },
    {
      source: '.emmylua/ParticleEffect.d.lua',
      line: 70,
      kind: 'field',
      owner: 'ParticleEffect',
      name: 'minRotation',
      documentation: '',
      invocation: 'instance',
      declaration: 'minRotation number',
      annotations: [],
    },
    {
      source: '.emmylua/ParticleEffect.d.lua',
      line: 71,
      kind: 'field',
      owner: 'ParticleEffect',
      name: 'maxRotation',
      documentation: '',
      invocation: 'instance',
      declaration: 'maxRotation number',
      annotations: [],
    },
    {
      source: '.emmylua/ParticleEffect.d.lua',
      line: 72,
      kind: 'field',
      owner: 'ParticleEffect',
      name: 'minRotationSpeed',
      documentation: '',
      invocation: 'instance',
      declaration: 'minRotationSpeed number',
      annotations: [],
    },
    {
      source: '.emmylua/ParticleEffect.d.lua',
      line: 73,
      kind: 'field',
      owner: 'ParticleEffect',
      name: 'maxRotationSpeed',
      documentation: '',
      invocation: 'instance',
      declaration: 'maxRotationSpeed number',
      annotations: [],
    },
    {
      source: '.emmylua/ParticleEffect.d.lua',
      line: 74,
      kind: 'field',
      owner: 'ParticleEffect',
      name: 'sizeAdd',
      documentation: '',
      invocation: 'instance',
      declaration: 'sizeAdd number',
      annotations: [],
    },
    {
      source: '.emmylua/ParticleEffect.d.lua',
      line: 75,
      kind: 'field',
      owner: 'ParticleEffect',
      name: 'sizeMul',
      documentation: '',
      invocation: 'instance',
      declaration: 'sizeMul number',
      annotations: [],
    },
    {
      source: '.emmylua/ParticleEffect.d.lua',
      line: 76,
      kind: 'field',
      owner: 'ParticleEffect',
      name: 'numColorFrames',
      documentation: '',
      invocation: 'instance',
      declaration: 'numColorFrames integer',
      annotations: [],
    },
    {
      source: '.emmylua/ParticleEffect.d.lua',
      line: 77,
      kind: 'field',
      owner: 'ParticleEffect',
      name: 'numTextureFrames',
      documentation: '',
      invocation: 'instance',
      declaration: 'numTextureFrames integer',
      annotations: [],
    },
    {
      source: '.emmylua/ParticleEffect.d.lua',
      line: 78,
      kind: 'value',
      owner: '',
      name: 'ParticleEffect',
      documentation: '',
      invocation: 'global',
      declaration: 'ParticleEffect = {}',
      annotations: ['@overload fun(): ParticleEffect'],
    },
    {
      source: '.emmylua/ParticleEffect.d.lua',
      line: 81,
      kind: 'function',
      owner: 'ParticleEffect',
      name: 'new',
      documentation: '',
      invocation: 'static',
      declaration: 'ParticleEffect.new() end',
      annotations: ['@return ParticleEffect'],
    },
    {
      source: '.emmylua/ParticleEffect.d.lua',
      line: 85,
      kind: 'function',
      owner: 'ParticleEffect',
      name: 'SetMaterial',
      documentation: '',
      invocation: 'instance',
      declaration: 'ParticleEffect:SetMaterial(material) end',
      annotations: ['@param material Material', '@return nil'],
    },
    {
      source: '.emmylua/ParticleEffect.d.lua',
      line: 89,
      kind: 'function',
      owner: 'ParticleEffect',
      name: 'SetNumParticles',
      documentation: '',
      invocation: 'instance',
      declaration: 'ParticleEffect:SetNumParticles(num) end',
      annotations: ['@param num integer', '@return nil'],
    },
    {
      source: '.emmylua/ParticleEffect.d.lua',
      line: 93,
      kind: 'function',
      owner: 'ParticleEffect',
      name: 'SetUpdateInvisible',
      documentation: '',
      invocation: 'instance',
      declaration: 'ParticleEffect:SetUpdateInvisible(enable) end',
      annotations: ['@param enable boolean', '@return nil'],
    },
    {
      source: '.emmylua/ParticleEffect.d.lua',
      line: 97,
      kind: 'function',
      owner: 'ParticleEffect',
      name: 'SetRelative',
      documentation: '',
      invocation: 'instance',
      declaration: 'ParticleEffect:SetRelative(enable) end',
      annotations: ['@param enable boolean', '@return nil'],
    },
    {
      source: '.emmylua/ParticleEffect.d.lua',
      line: 101,
      kind: 'function',
      owner: 'ParticleEffect',
      name: 'SetScaled',
      documentation: '',
      invocation: 'instance',
      declaration: 'ParticleEffect:SetScaled(enable) end',
      annotations: ['@param enable boolean', '@return nil'],
    },
    {
      source: '.emmylua/ParticleEffect.d.lua',
      line: 105,
      kind: 'function',
      owner: 'ParticleEffect',
      name: 'SetSorted',
      documentation: '',
      invocation: 'instance',
      declaration: 'ParticleEffect:SetSorted(enable) end',
      annotations: ['@param enable boolean', '@return nil'],
    },
    {
      source: '.emmylua/ParticleEffect.d.lua',
      line: 109,
      kind: 'function',
      owner: 'ParticleEffect',
      name: 'SetFixedScreenSize',
      documentation: '',
      invocation: 'instance',
      declaration: 'ParticleEffect:SetFixedScreenSize(enable) end',
      annotations: ['@param enable boolean', '@return nil'],
    },
    {
      source: '.emmylua/ParticleEffect.d.lua',
      line: 113,
      kind: 'function',
      owner: 'ParticleEffect',
      name: 'SetAnimationLodBias',
      documentation: '',
      invocation: 'instance',
      declaration: 'ParticleEffect:SetAnimationLodBias(lodBias) end',
      annotations: ['@param lodBias number', '@return nil'],
    },
    {
      source: '.emmylua/ParticleEffect.d.lua',
      line: 117,
      kind: 'function',
      owner: 'ParticleEffect',
      name: 'SetEmitterType',
      documentation: '',
      invocation: 'instance',
      declaration: 'ParticleEffect:SetEmitterType(type) end',
      annotations: ['@param type EmitterType', '@return nil'],
    },
    {
      source: '.emmylua/ParticleEffect.d.lua',
      line: 121,
      kind: 'function',
      owner: 'ParticleEffect',
      name: 'SetEmitterSize',
      documentation: '',
      invocation: 'instance',
      declaration: 'ParticleEffect:SetEmitterSize(size) end',
      annotations: ['@param size Vector3', '@return nil'],
    },
    {
      source: '.emmylua/ParticleEffect.d.lua',
      line: 125,
      kind: 'function',
      owner: 'ParticleEffect',
      name: 'SetMinDirection',
      documentation: '',
      invocation: 'instance',
      declaration: 'ParticleEffect:SetMinDirection(direction) end',
      annotations: ['@param direction Vector3', '@return nil'],
    },
    {
      source: '.emmylua/ParticleEffect.d.lua',
      line: 129,
      kind: 'function',
      owner: 'ParticleEffect',
      name: 'SetMaxDirection',
      documentation: '',
      invocation: 'instance',
      declaration: 'ParticleEffect:SetMaxDirection(direction) end',
      annotations: ['@param direction Vector3', '@return nil'],
    },
    {
      source: '.emmylua/ParticleEffect.d.lua',
      line: 133,
      kind: 'function',
      owner: 'ParticleEffect',
      name: 'SetConstantForce',
      documentation: '',
      invocation: 'instance',
      declaration: 'ParticleEffect:SetConstantForce(force) end',
      annotations: ['@param force Vector3', '@return nil'],
    },
    {
      source: '.emmylua/ParticleEffect.d.lua',
      line: 137,
      kind: 'function',
      owner: 'ParticleEffect',
      name: 'SetDampingForce',
      documentation: '',
      invocation: 'instance',
      declaration: 'ParticleEffect:SetDampingForce(force) end',
      annotations: ['@param force number', '@return nil'],
    },
    {
      source: '.emmylua/ParticleEffect.d.lua',
      line: 141,
      kind: 'function',
      owner: 'ParticleEffect',
      name: 'SetActiveTime',
      documentation: '',
      invocation: 'instance',
      declaration: 'ParticleEffect:SetActiveTime(time) end',
      annotations: ['@param time number', '@return nil'],
    },
    {
      source: '.emmylua/ParticleEffect.d.lua',
      line: 145,
      kind: 'function',
      owner: 'ParticleEffect',
      name: 'SetInactiveTime',
      documentation: '',
      invocation: 'instance',
      declaration: 'ParticleEffect:SetInactiveTime(time) end',
      annotations: ['@param time number', '@return nil'],
    },
    {
      source: '.emmylua/ParticleEffect.d.lua',
      line: 149,
      kind: 'function',
      owner: 'ParticleEffect',
      name: 'SetMinEmissionRate',
      documentation: '',
      invocation: 'instance',
      declaration: 'ParticleEffect:SetMinEmissionRate(rate) end',
      annotations: ['@param rate number', '@return nil'],
    },
    {
      source: '.emmylua/ParticleEffect.d.lua',
      line: 153,
      kind: 'function',
      owner: 'ParticleEffect',
      name: 'SetMaxEmissionRate',
      documentation: '',
      invocation: 'instance',
      declaration: 'ParticleEffect:SetMaxEmissionRate(rate) end',
      annotations: ['@param rate number', '@return nil'],
    },
    {
      source: '.emmylua/ParticleEffect.d.lua',
      line: 157,
      kind: 'function',
      owner: 'ParticleEffect',
      name: 'SetMinParticleSize',
      documentation: '',
      invocation: 'instance',
      declaration: 'ParticleEffect:SetMinParticleSize(size) end',
      annotations: ['@param size Vector2', '@return nil'],
    },
    {
      source: '.emmylua/ParticleEffect.d.lua',
      line: 161,
      kind: 'function',
      owner: 'ParticleEffect',
      name: 'SetMaxParticleSize',
      documentation: '',
      invocation: 'instance',
      declaration: 'ParticleEffect:SetMaxParticleSize(size) end',
      annotations: ['@param size Vector2', '@return nil'],
    },
    {
      source: '.emmylua/ParticleEffect.d.lua',
      line: 165,
      kind: 'function',
      owner: 'ParticleEffect',
      name: 'SetMinTimeToLive',
      documentation: '',
      invocation: 'instance',
      declaration: 'ParticleEffect:SetMinTimeToLive(time) end',
      annotations: ['@param time number', '@return nil'],
    },
    {
      source: '.emmylua/ParticleEffect.d.lua',
      line: 169,
      kind: 'function',
      owner: 'ParticleEffect',
      name: 'SetMaxTimeToLive',
      documentation: '',
      invocation: 'instance',
      declaration: 'ParticleEffect:SetMaxTimeToLive(time) end',
      annotations: ['@param time number', '@return nil'],
    },
    {
      source: '.emmylua/ParticleEffect.d.lua',
      line: 173,
      kind: 'function',
      owner: 'ParticleEffect',
      name: 'SetMinVelocity',
      documentation: '',
      invocation: 'instance',
      declaration: 'ParticleEffect:SetMinVelocity(velocity) end',
      annotations: ['@param velocity number', '@return nil'],
    },
    {
      source: '.emmylua/ParticleEffect.d.lua',
      line: 177,
      kind: 'function',
      owner: 'ParticleEffect',
      name: 'SetMaxVelocity',
      documentation: '',
      invocation: 'instance',
      declaration: 'ParticleEffect:SetMaxVelocity(velocity) end',
      annotations: ['@param velocity number', '@return nil'],
    },
    {
      source: '.emmylua/ParticleEffect.d.lua',
      line: 181,
      kind: 'function',
      owner: 'ParticleEffect',
      name: 'SetMinRotation',
      documentation: '',
      invocation: 'instance',
      declaration: 'ParticleEffect:SetMinRotation(rotation) end',
      annotations: ['@param rotation number', '@return nil'],
    },
    {
      source: '.emmylua/ParticleEffect.d.lua',
      line: 185,
      kind: 'function',
      owner: 'ParticleEffect',
      name: 'SetMaxRotation',
      documentation: '',
      invocation: 'instance',
      declaration: 'ParticleEffect:SetMaxRotation(rotation) end',
      annotations: ['@param rotation number', '@return nil'],
    },
    {
      source: '.emmylua/ParticleEffect.d.lua',
      line: 189,
      kind: 'function',
      owner: 'ParticleEffect',
      name: 'SetMinRotationSpeed',
      documentation: '',
      invocation: 'instance',
      declaration: 'ParticleEffect:SetMinRotationSpeed(speed) end',
      annotations: ['@param speed number', '@return nil'],
    },
    {
      source: '.emmylua/ParticleEffect.d.lua',
      line: 193,
      kind: 'function',
      owner: 'ParticleEffect',
      name: 'SetMaxRotationSpeed',
      documentation: '',
      invocation: 'instance',
      declaration: 'ParticleEffect:SetMaxRotationSpeed(speed) end',
      annotations: ['@param speed number', '@return nil'],
    },
    {
      source: '.emmylua/ParticleEffect.d.lua',
      line: 197,
      kind: 'function',
      owner: 'ParticleEffect',
      name: 'SetSizeAdd',
      documentation: '',
      invocation: 'instance',
      declaration: 'ParticleEffect:SetSizeAdd(sizeAdd) end',
      annotations: ['@param sizeAdd number', '@return nil'],
    },
    {
      source: '.emmylua/ParticleEffect.d.lua',
      line: 201,
      kind: 'function',
      owner: 'ParticleEffect',
      name: 'SetSizeMul',
      documentation: '',
      invocation: 'instance',
      declaration: 'ParticleEffect:SetSizeMul(sizeMul) end',
      annotations: ['@param sizeMul number', '@return nil'],
    },
    {
      source: '.emmylua/ParticleEffect.d.lua',
      line: 206,
      kind: 'function',
      owner: 'ParticleEffect',
      name: 'AddColorTime',
      documentation: '',
      invocation: 'instance',
      declaration: 'ParticleEffect:AddColorTime(color, time) end',
      annotations: ['@param color Color', '@param time number', '@return nil'],
    },
    {
      source: '.emmylua/ParticleEffect.d.lua',
      line: 210,
      kind: 'function',
      owner: 'ParticleEffect',
      name: 'AddColorFrame',
      documentation: '',
      invocation: 'instance',
      declaration: 'ParticleEffect:AddColorFrame(colorFrame) end',
      annotations: ['@param colorFrame ColorFrame', '@return nil'],
    },
    {
      source: '.emmylua/ParticleEffect.d.lua',
      line: 214,
      kind: 'function',
      owner: 'ParticleEffect',
      name: 'RemoveColorFrame',
      documentation: '',
      invocation: 'instance',
      declaration: 'ParticleEffect:RemoveColorFrame(index) end',
      annotations: ['@param index integer', '@return nil'],
    },
    {
      source: '.emmylua/ParticleEffect.d.lua',
      line: 219,
      kind: 'function',
      owner: 'ParticleEffect',
      name: 'SetColorFrame',
      documentation: '',
      invocation: 'instance',
      declaration: 'ParticleEffect:SetColorFrame(index, colorFrame) end',
      annotations: ['@param index integer', '@param colorFrame ColorFrame', '@return nil'],
    },
    {
      source: '.emmylua/ParticleEffect.d.lua',
      line: 223,
      kind: 'function',
      owner: 'ParticleEffect',
      name: 'SetNumColorFrames',
      documentation: '',
      invocation: 'instance',
      declaration: 'ParticleEffect:SetNumColorFrames(number) end',
      annotations: ['@param number integer', '@return nil'],
    },
    {
      source: '.emmylua/ParticleEffect.d.lua',
      line: 226,
      kind: 'function',
      owner: 'ParticleEffect',
      name: 'SortColorFrames',
      documentation: '',
      invocation: 'instance',
      declaration: 'ParticleEffect:SortColorFrames() end',
      annotations: ['@return nil'],
    },
    {
      source: '.emmylua/ParticleEffect.d.lua',
      line: 231,
      kind: 'function',
      owner: 'ParticleEffect',
      name: 'AddTextureTime',
      documentation: '',
      invocation: 'instance',
      declaration: 'ParticleEffect:AddTextureTime(uv, time) end',
      annotations: ['@param uv Rect', '@param time number', '@return nil'],
    },
    {
      source: '.emmylua/ParticleEffect.d.lua',
      line: 235,
      kind: 'function',
      owner: 'ParticleEffect',
      name: 'AddTextureFrame',
      documentation: '',
      invocation: 'instance',
      declaration: 'ParticleEffect:AddTextureFrame(textureFrame) end',
      annotations: ['@param textureFrame TextureFrame', '@return nil'],
    },
    {
      source: '.emmylua/ParticleEffect.d.lua',
      line: 239,
      kind: 'function',
      owner: 'ParticleEffect',
      name: 'RemoveTextureFrame',
      documentation: '',
      invocation: 'instance',
      declaration: 'ParticleEffect:RemoveTextureFrame(index) end',
      annotations: ['@param index integer', '@return nil'],
    },
    {
      source: '.emmylua/ParticleEffect.d.lua',
      line: 244,
      kind: 'function',
      owner: 'ParticleEffect',
      name: 'SetTextureFrame',
      documentation: '',
      invocation: 'instance',
      declaration: 'ParticleEffect:SetTextureFrame(index, textureFrame) end',
      annotations: ['@param index integer', '@param textureFrame TextureFrame', '@return nil'],
    },
    {
      source: '.emmylua/ParticleEffect.d.lua',
      line: 248,
      kind: 'function',
      owner: 'ParticleEffect',
      name: 'SetNumTextureFrames',
      documentation: '',
      invocation: 'instance',
      declaration: 'ParticleEffect:SetNumTextureFrames(number) end',
      annotations: ['@param number integer', '@return nil'],
    },
    {
      source: '.emmylua/ParticleEffect.d.lua',
      line: 251,
      kind: 'function',
      owner: 'ParticleEffect',
      name: 'SortTextureFrames',
      documentation: '',
      invocation: 'instance',
      declaration: 'ParticleEffect:SortTextureFrames() end',
      annotations: ['@return nil'],
    },
    {
      source: '.emmylua/ParticleEffect.d.lua',
      line: 255,
      kind: 'function',
      owner: 'ParticleEffect',
      name: 'Clone',
      documentation: '',
      invocation: 'instance',
      declaration: 'ParticleEffect:Clone(cloneName) end',
      annotations: ['@param cloneName? string', '@return ParticleEffect'],
    },
    {
      source: '.emmylua/ParticleEffect.d.lua',
      line: 258,
      kind: 'function',
      owner: 'ParticleEffect',
      name: 'GetMaterial',
      documentation: '',
      invocation: 'instance',
      declaration: 'ParticleEffect:GetMaterial() end',
      annotations: ['@return Material'],
    },
    {
      source: '.emmylua/ParticleEffect.d.lua',
      line: 261,
      kind: 'function',
      owner: 'ParticleEffect',
      name: 'GetNumParticles',
      documentation: '',
      invocation: 'instance',
      declaration: 'ParticleEffect:GetNumParticles() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/ParticleEffect.d.lua',
      line: 264,
      kind: 'function',
      owner: 'ParticleEffect',
      name: 'GetUpdateInvisible',
      documentation: '',
      invocation: 'instance',
      declaration: 'ParticleEffect:GetUpdateInvisible() end',
      annotations: ['@return boolean'],
    },
    {
      source: '.emmylua/ParticleEffect.d.lua',
      line: 267,
      kind: 'function',
      owner: 'ParticleEffect',
      name: 'IsRelative',
      documentation: '',
      invocation: 'instance',
      declaration: 'ParticleEffect:IsRelative() end',
      annotations: ['@return boolean'],
    },
    {
      source: '.emmylua/ParticleEffect.d.lua',
      line: 270,
      kind: 'function',
      owner: 'ParticleEffect',
      name: 'IsScaled',
      documentation: '',
      invocation: 'instance',
      declaration: 'ParticleEffect:IsScaled() end',
      annotations: ['@return boolean'],
    },
    {
      source: '.emmylua/ParticleEffect.d.lua',
      line: 273,
      kind: 'function',
      owner: 'ParticleEffect',
      name: 'IsSorted',
      documentation: '',
      invocation: 'instance',
      declaration: 'ParticleEffect:IsSorted() end',
      annotations: ['@return boolean'],
    },
    {
      source: '.emmylua/ParticleEffect.d.lua',
      line: 276,
      kind: 'function',
      owner: 'ParticleEffect',
      name: 'IsFixedScreenSize',
      documentation: '',
      invocation: 'instance',
      declaration: 'ParticleEffect:IsFixedScreenSize() end',
      annotations: ['@return boolean'],
    },
    {
      source: '.emmylua/ParticleEffect.d.lua',
      line: 279,
      kind: 'function',
      owner: 'ParticleEffect',
      name: 'GetAnimationLodBias',
      documentation: '',
      invocation: 'instance',
      declaration: 'ParticleEffect:GetAnimationLodBias() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/ParticleEffect.d.lua',
      line: 282,
      kind: 'function',
      owner: 'ParticleEffect',
      name: 'GetEmitterType',
      documentation: '',
      invocation: 'instance',
      declaration: 'ParticleEffect:GetEmitterType() end',
      annotations: ['@return EmitterType'],
    },
    {
      source: '.emmylua/ParticleEffect.d.lua',
      line: 285,
      kind: 'function',
      owner: 'ParticleEffect',
      name: 'GetEmitterSize',
      documentation: '',
      invocation: 'instance',
      declaration: 'ParticleEffect:GetEmitterSize() end',
      annotations: ['@return Vector3'],
    },
    {
      source: '.emmylua/ParticleEffect.d.lua',
      line: 288,
      kind: 'function',
      owner: 'ParticleEffect',
      name: 'GetMinDirection',
      documentation: '',
      invocation: 'instance',
      declaration: 'ParticleEffect:GetMinDirection() end',
      annotations: ['@return Vector3'],
    },
    {
      source: '.emmylua/ParticleEffect.d.lua',
      line: 291,
      kind: 'function',
      owner: 'ParticleEffect',
      name: 'GetMaxDirection',
      documentation: '',
      invocation: 'instance',
      declaration: 'ParticleEffect:GetMaxDirection() end',
      annotations: ['@return Vector3'],
    },
    {
      source: '.emmylua/ParticleEffect.d.lua',
      line: 294,
      kind: 'function',
      owner: 'ParticleEffect',
      name: 'GetConstantForce',
      documentation: '',
      invocation: 'instance',
      declaration: 'ParticleEffect:GetConstantForce() end',
      annotations: ['@return Vector3'],
    },
    {
      source: '.emmylua/ParticleEffect.d.lua',
      line: 297,
      kind: 'function',
      owner: 'ParticleEffect',
      name: 'GetDampingForce',
      documentation: '',
      invocation: 'instance',
      declaration: 'ParticleEffect:GetDampingForce() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/ParticleEffect.d.lua',
      line: 300,
      kind: 'function',
      owner: 'ParticleEffect',
      name: 'GetActiveTime',
      documentation: '',
      invocation: 'instance',
      declaration: 'ParticleEffect:GetActiveTime() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/ParticleEffect.d.lua',
      line: 303,
      kind: 'function',
      owner: 'ParticleEffect',
      name: 'GetInactiveTime',
      documentation: '',
      invocation: 'instance',
      declaration: 'ParticleEffect:GetInactiveTime() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/ParticleEffect.d.lua',
      line: 306,
      kind: 'function',
      owner: 'ParticleEffect',
      name: 'GetMinEmissionRate',
      documentation: '',
      invocation: 'instance',
      declaration: 'ParticleEffect:GetMinEmissionRate() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/ParticleEffect.d.lua',
      line: 309,
      kind: 'function',
      owner: 'ParticleEffect',
      name: 'GetMaxEmissionRate',
      documentation: '',
      invocation: 'instance',
      declaration: 'ParticleEffect:GetMaxEmissionRate() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/ParticleEffect.d.lua',
      line: 312,
      kind: 'function',
      owner: 'ParticleEffect',
      name: 'GetMinParticleSize',
      documentation: '',
      invocation: 'instance',
      declaration: 'ParticleEffect:GetMinParticleSize() end',
      annotations: ['@return Vector2'],
    },
    {
      source: '.emmylua/ParticleEffect.d.lua',
      line: 315,
      kind: 'function',
      owner: 'ParticleEffect',
      name: 'GetMaxParticleSize',
      documentation: '',
      invocation: 'instance',
      declaration: 'ParticleEffect:GetMaxParticleSize() end',
      annotations: ['@return Vector2'],
    },
    {
      source: '.emmylua/ParticleEffect.d.lua',
      line: 318,
      kind: 'function',
      owner: 'ParticleEffect',
      name: 'GetMinTimeToLive',
      documentation: '',
      invocation: 'instance',
      declaration: 'ParticleEffect:GetMinTimeToLive() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/ParticleEffect.d.lua',
      line: 321,
      kind: 'function',
      owner: 'ParticleEffect',
      name: 'GetMaxTimeToLive',
      documentation: '',
      invocation: 'instance',
      declaration: 'ParticleEffect:GetMaxTimeToLive() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/ParticleEffect.d.lua',
      line: 324,
      kind: 'function',
      owner: 'ParticleEffect',
      name: 'GetMinVelocity',
      documentation: '',
      invocation: 'instance',
      declaration: 'ParticleEffect:GetMinVelocity() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/ParticleEffect.d.lua',
      line: 327,
      kind: 'function',
      owner: 'ParticleEffect',
      name: 'GetMaxVelocity',
      documentation: '',
      invocation: 'instance',
      declaration: 'ParticleEffect:GetMaxVelocity() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/ParticleEffect.d.lua',
      line: 330,
      kind: 'function',
      owner: 'ParticleEffect',
      name: 'GetMinRotation',
      documentation: '',
      invocation: 'instance',
      declaration: 'ParticleEffect:GetMinRotation() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/ParticleEffect.d.lua',
      line: 333,
      kind: 'function',
      owner: 'ParticleEffect',
      name: 'GetMaxRotation',
      documentation: '',
      invocation: 'instance',
      declaration: 'ParticleEffect:GetMaxRotation() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/ParticleEffect.d.lua',
      line: 336,
      kind: 'function',
      owner: 'ParticleEffect',
      name: 'GetMinRotationSpeed',
      documentation: '',
      invocation: 'instance',
      declaration: 'ParticleEffect:GetMinRotationSpeed() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/ParticleEffect.d.lua',
      line: 339,
      kind: 'function',
      owner: 'ParticleEffect',
      name: 'GetMaxRotationSpeed',
      documentation: '',
      invocation: 'instance',
      declaration: 'ParticleEffect:GetMaxRotationSpeed() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/ParticleEffect.d.lua',
      line: 342,
      kind: 'function',
      owner: 'ParticleEffect',
      name: 'GetSizeAdd',
      documentation: '',
      invocation: 'instance',
      declaration: 'ParticleEffect:GetSizeAdd() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/ParticleEffect.d.lua',
      line: 345,
      kind: 'function',
      owner: 'ParticleEffect',
      name: 'GetSizeMul',
      documentation: '',
      invocation: 'instance',
      declaration: 'ParticleEffect:GetSizeMul() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/ParticleEffect.d.lua',
      line: 348,
      kind: 'function',
      owner: 'ParticleEffect',
      name: 'GetNumColorFrames',
      documentation: '',
      invocation: 'instance',
      declaration: 'ParticleEffect:GetNumColorFrames() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/ParticleEffect.d.lua',
      line: 352,
      kind: 'function',
      owner: 'ParticleEffect',
      name: 'GetColorFrame',
      documentation: '',
      invocation: 'instance',
      declaration: 'ParticleEffect:GetColorFrame(index) end',
      annotations: ['@param index integer', '@return ColorFrame'],
    },
    {
      source: '.emmylua/ParticleEffect.d.lua',
      line: 355,
      kind: 'function',
      owner: 'ParticleEffect',
      name: 'GetNumTextureFrames',
      documentation: '',
      invocation: 'instance',
      declaration: 'ParticleEffect:GetNumTextureFrames() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/ParticleEffect.d.lua',
      line: 359,
      kind: 'function',
      owner: 'ParticleEffect',
      name: 'GetTextureFrame',
      documentation: '',
      invocation: 'instance',
      declaration: 'ParticleEffect:GetTextureFrame(index) end',
      annotations: ['@param index integer', '@return TextureFrame'],
    },
  ]
}
