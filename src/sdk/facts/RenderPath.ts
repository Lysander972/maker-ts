import type { MakerApiEntry } from '../MakerApiFacts.ts'
// ---@meta
// --- Auto-generated from Graphics/RenderPath
// --- RenderCommandType enum values
// ---@alias RenderCommandType integer
// ---@type RenderCommandType
// ---@type RenderCommandType
// ---@type RenderCommandType
// ---@type RenderCommandType
// ---@type RenderCommandType
// ---@type RenderCommandType
// ---@type RenderCommandType
// ---@type RenderCommandType
// ---@type RenderCommandType
// ---@type RenderCommandType
// ---@type RenderCommandType
// ---@type RenderCommandType
// ---@type RenderCommandType
// ---@type RenderCommandType
// ---@type RenderCommandType
// ---@type RenderCommandType
// ---@type RenderCommandType
// --- RenderCommandSortMode enum values
// ---@alias RenderCommandSortMode integer
// ---@type RenderCommandSortMode
// ---@type RenderCommandSortMode
// --- RenderCommandRole enum values
// ---@alias RenderCommandRole integer
// ---@type RenderCommandRole
// ---@type RenderCommandRole
// ---@type RenderCommandRole
// ---@type RenderCommandRole
// ---@type RenderCommandRole
// ---@type RenderCommandRole
// ---@type RenderCommandRole
// ---@type RenderCommandRole
// ---@type RenderCommandRole
// ---@type RenderCommandRole
// --- TemporalShadowContract enum values
// ---@alias TemporalShadowContract integer
// ---@type TemporalShadowContract
// ---@type TemporalShadowContract
// --- RenderPathInputType enum values
// ---@alias RenderPathInputType integer
// ---@type RenderPathInputType
// ---@type RenderPathInputType
// ---@type RenderPathInputType
// ---@type RenderPathInputType
// ---@type RenderPathInputType
// --- RenderTargetSizeMode enum values
// ---@alias RenderTargetSizeMode integer
// ---@type RenderTargetSizeMode
// ---@type RenderTargetSizeMode
// ---@type RenderTargetSizeMode
// ---@class RenderTargetInfo
// ---@overload fun(): RenderTargetInfo
// ---@field name string
// ---@field tag string
// ---@field format integer
// ---@field size Vector2
// ---@field sizeMode RenderTargetSizeMode
// ---@field multiSample integer
// ---@field autoResolve boolean
// ---@field enabled boolean
// ---@field cubemap boolean
// ---@field filtered boolean
// ---@field sRGB boolean
// ---@field persistent boolean
// ---@field roundUpSize boolean
// ---@return RenderTargetInfo
// ---@param element XMLElement
// ---@return nil
// ---@class RenderPathCommand
// ---@overload fun(): RenderPathCommand
// ---@field tag string
// ---@field type RenderCommandType
// ---@field role RenderCommandRole
// ---@field temporalShadowContract TemporalShadowContract
// ---@field resolveDepth boolean
// ---@field sortMode RenderCommandSortMode
// ---@field pass string
// ---@field metadata string
// ---@field vertexShaderName string
// ---@field pixelShaderName string
// ---@field vertexShaderDefines string
// ---@field pixelShaderDefines string
// ---@field clearFlags integer
// ---@field clearColor Color
// ---@field clearDepth number
// ---@field clearStencil integer
// ---@field blendMode BlendMode
// ---@field enabled boolean
// ---@field useFogColor boolean
// ---@field markToStencil boolean
// ---@field useLitBase boolean
// ---@field vertexLights boolean
// ---@field eventName string
// ---@return RenderPathCommand
// ---@param element XMLElement
// ---@return nil
// ---@param unit TextureUnit
// ---@param name string
// ---@return nil
// ---@param unit TextureUnit
// ---@param texture BuiltinTexture
// ---@return nil
// ---@param semantic string
// ---@param name string
// ---@param type? RenderPathInputType
// ---@param optional? boolean
// ---@return nil
// ---@param semantic string
// ---@return nil
// ---@param condition string
// ---@param vsDefines string
// ---@param psDefines string
// ---@return nil
// ---@param name string
// ---@param value VariantInput
// ---@return nil
// ---@param name string
// ---@return nil
// ---@param num integer
// ---@return nil
// ---@param index integer
// ---@param name string
// ---@param face CubeMapFace
// ---@return nil
// ---@param index integer
// ---@param name string
// ---@return nil
// ---@param index integer
// ---@param face CubeMapFace
// ---@return nil
// ---@param name string
// ---@return nil
// ---@param unit TextureUnit
// ---@return string
// ---@param unit TextureUnit
// ---@return BuiltinTexture
// ---@param name string
// ---@return Variant
// ---@return integer
// ---@param index integer
// ---@return string
// ---@param index integer
// ---@return CubeMapFace
// ---@return string
// ---@class RenderPath
// ---@return RenderPath
// ---@param file XMLFile
// ---@return boolean
// ---@param file XMLFile
// ---@return boolean
// ---@param tag string
// ---@param active boolean
// ---@return nil
// ---@param tag string
// ---@return boolean
// ---@param tag string
// ---@return boolean
// ---@param tag string
// ---@return nil
// ---@param index integer
// ---@param info RenderTargetInfo
// ---@return nil
// ---@param info RenderTargetInfo
// ---@return nil
// ---@param name string
// ---@return nil
// ---@param index integer
// ---@return nil
// ---@param tag string
// ---@return nil
// ---@param index integer
// ---@param command RenderPathCommand
// ---@return nil
// ---@param command RenderPathCommand
// ---@return nil
// ---@param index integer
// ---@param command RenderPathCommand
// ---@return nil
// ---@param index integer
// ---@return nil
// ---@param tag string
// ---@return nil
// ---@param name string
// ---@param value VariantInput
// ---@return nil
// ---@return integer
// ---@return integer
// ---@param index integer
// ---@return RenderPathCommand
// ---@param name string
// ---@return Variant
export class SourceFacts {
  private constructor() {}
  public static readonly entries: readonly MakerApiEntry[] = [
    {
      source: '.emmylua/RenderPath.d.lua',
      line: 6,
      kind: 'alias',
      owner: '',
      name: 'RenderCommandType',
      documentation: 'RenderCommandType enum values',
      invocation: 'global',
      declaration: 'RenderCommandType integer',
      annotations: [],
    },
    {
      source: '.emmylua/RenderPath.d.lua',
      line: 9,
      kind: 'value',
      owner: '',
      name: 'CMD_NONE',
      documentation: '',
      invocation: 'global',
      declaration: 'CMD_NONE = 0',
      annotations: ['@type RenderCommandType'],
    },
    {
      source: '.emmylua/RenderPath.d.lua',
      line: 11,
      kind: 'value',
      owner: '',
      name: 'CMD_CLEAR',
      documentation: '',
      invocation: 'global',
      declaration: 'CMD_CLEAR = CMD_CLEAR',
      annotations: ['@type RenderCommandType'],
    },
    {
      source: '.emmylua/RenderPath.d.lua',
      line: 13,
      kind: 'value',
      owner: '',
      name: 'CMD_SCENEPASS',
      documentation: '',
      invocation: 'global',
      declaration: 'CMD_SCENEPASS = CMD_SCENEPASS',
      annotations: ['@type RenderCommandType'],
    },
    {
      source: '.emmylua/RenderPath.d.lua',
      line: 15,
      kind: 'value',
      owner: '',
      name: 'CMD_QUAD',
      documentation: '',
      invocation: 'global',
      declaration: 'CMD_QUAD = CMD_QUAD',
      annotations: ['@type RenderCommandType'],
    },
    {
      source: '.emmylua/RenderPath.d.lua',
      line: 17,
      kind: 'value',
      owner: '',
      name: 'CMD_FORWARDLIGHTS',
      documentation: '',
      invocation: 'global',
      declaration: 'CMD_FORWARDLIGHTS = CMD_FORWARDLIGHTS',
      annotations: ['@type RenderCommandType'],
    },
    {
      source: '.emmylua/RenderPath.d.lua',
      line: 19,
      kind: 'value',
      owner: '',
      name: 'CMD_LIGHTVOLUMES',
      documentation: '',
      invocation: 'global',
      declaration: 'CMD_LIGHTVOLUMES = CMD_LIGHTVOLUMES',
      annotations: ['@type RenderCommandType'],
    },
    {
      source: '.emmylua/RenderPath.d.lua',
      line: 21,
      kind: 'value',
      owner: '',
      name: 'CMD_RENDERUI',
      documentation: '',
      invocation: 'global',
      declaration: 'CMD_RENDERUI = CMD_RENDERUI',
      annotations: ['@type RenderCommandType'],
    },
    {
      source: '.emmylua/RenderPath.d.lua',
      line: 23,
      kind: 'value',
      owner: '',
      name: 'CMD_SENDEVENT',
      documentation: '',
      invocation: 'global',
      declaration: 'CMD_SENDEVENT = 9',
      annotations: ['@type RenderCommandType'],
    },
    {
      source: '.emmylua/RenderPath.d.lua',
      line: 25,
      kind: 'value',
      owner: '',
      name: 'CMD_GBUFFERPOSTPROCESS',
      documentation: '',
      invocation: 'global',
      declaration: 'CMD_GBUFFERPOSTPROCESS = 21',
      annotations: ['@type RenderCommandType'],
    },
    {
      source: '.emmylua/RenderPath.d.lua',
      line: 27,
      kind: 'value',
      owner: '',
      name: 'CMD_VOLUMETRIC_CLOUD',
      documentation: '',
      invocation: 'global',
      declaration: 'CMD_VOLUMETRIC_CLOUD = 22',
      annotations: ['@type RenderCommandType'],
    },
    {
      source: '.emmylua/RenderPath.d.lua',
      line: 29,
      kind: 'value',
      owner: '',
      name: 'CMD_VOLUMETRIC_CLOUD_SHADOW',
      documentation: '',
      invocation: 'global',
      declaration: 'CMD_VOLUMETRIC_CLOUD_SHADOW = 23',
      annotations: ['@type RenderCommandType'],
    },
    {
      source: '.emmylua/RenderPath.d.lua',
      line: 31,
      kind: 'value',
      owner: '',
      name: 'CMD_VOLUMETRIC_CLOUD_TEMPORAL',
      documentation: '',
      invocation: 'global',
      declaration: 'CMD_VOLUMETRIC_CLOUD_TEMPORAL = 24',
      annotations: ['@type RenderCommandType'],
    },
    {
      source: '.emmylua/RenderPath.d.lua',
      line: 33,
      kind: 'value',
      owner: '',
      name: 'CMD_VOLUMETRIC_CLOUD_SKY_AO',
      documentation: '',
      invocation: 'global',
      declaration: 'CMD_VOLUMETRIC_CLOUD_SKY_AO = 25',
      annotations: ['@type RenderCommandType'],
    },
    {
      source: '.emmylua/RenderPath.d.lua',
      line: 35,
      kind: 'value',
      owner: '',
      name: 'CMD_SKY_ATMOSPHERE',
      documentation: '',
      invocation: 'global',
      declaration: 'CMD_SKY_ATMOSPHERE = 27',
      annotations: ['@type RenderCommandType'],
    },
    {
      source: '.emmylua/RenderPath.d.lua',
      line: 37,
      kind: 'value',
      owner: '',
      name: 'CMD_SKY_ATMOSPHERE_VIEW',
      documentation: '',
      invocation: 'global',
      declaration: 'CMD_SKY_ATMOSPHERE_VIEW = 28',
      annotations: ['@type RenderCommandType'],
    },
    {
      source: '.emmylua/RenderPath.d.lua',
      line: 39,
      kind: 'value',
      owner: '',
      name: 'CMD_LIGHT_FUNCTION',
      documentation: '',
      invocation: 'global',
      declaration: 'CMD_LIGHT_FUNCTION = 29',
      annotations: ['@type RenderCommandType'],
    },
    {
      source: '.emmylua/RenderPath.d.lua',
      line: 41,
      kind: 'value',
      owner: '',
      name: 'CMD_VOLUMETRIC_CLOUD_COMPOSE',
      documentation: '',
      invocation: 'global',
      declaration: 'CMD_VOLUMETRIC_CLOUD_COMPOSE = 26',
      annotations: ['@type RenderCommandType'],
    },
    {
      source: '.emmylua/RenderPath.d.lua',
      line: 44,
      kind: 'alias',
      owner: '',
      name: 'RenderCommandSortMode',
      documentation: 'RenderCommandSortMode enum values',
      invocation: 'global',
      declaration: 'RenderCommandSortMode integer',
      annotations: [],
    },
    {
      source: '.emmylua/RenderPath.d.lua',
      line: 47,
      kind: 'value',
      owner: '',
      name: 'SORT_FRONTTOBACK',
      documentation: '',
      invocation: 'global',
      declaration: 'SORT_FRONTTOBACK = 0',
      annotations: ['@type RenderCommandSortMode'],
    },
    {
      source: '.emmylua/RenderPath.d.lua',
      line: 49,
      kind: 'value',
      owner: '',
      name: 'SORT_BACKTOFRONT',
      documentation: '',
      invocation: 'global',
      declaration: 'SORT_BACKTOFRONT = SORT_BACKTOFRONT',
      annotations: ['@type RenderCommandSortMode'],
    },
    {
      source: '.emmylua/RenderPath.d.lua',
      line: 52,
      kind: 'alias',
      owner: '',
      name: 'RenderCommandRole',
      documentation: 'RenderCommandRole enum values',
      invocation: 'global',
      declaration: 'RenderCommandRole integer',
      annotations: [],
    },
    {
      source: '.emmylua/RenderPath.d.lua',
      line: 55,
      kind: 'value',
      owner: '',
      name: 'RP_ROLE_NONE',
      documentation: '',
      invocation: 'global',
      declaration: 'RP_ROLE_NONE = 0',
      annotations: ['@type RenderCommandRole'],
    },
    {
      source: '.emmylua/RenderPath.d.lua',
      line: 57,
      kind: 'value',
      owner: '',
      name: 'RP_ROLE_TAA_RESOLVE',
      documentation: '',
      invocation: 'global',
      declaration: 'RP_ROLE_TAA_RESOLVE = RP_ROLE_TAA_RESOLVE',
      annotations: ['@type RenderCommandRole'],
    },
    {
      source: '.emmylua/RenderPath.d.lua',
      line: 59,
      kind: 'value',
      owner: '',
      name: 'RP_ROLE_CAMERA_MOTION',
      documentation: '',
      invocation: 'global',
      declaration: 'RP_ROLE_CAMERA_MOTION = RP_ROLE_CAMERA_MOTION',
      annotations: ['@type RenderCommandRole'],
    },
    {
      source: '.emmylua/RenderPath.d.lua',
      line: 61,
      kind: 'value',
      owner: '',
      name: 'RP_ROLE_OBJECT_MOTION',
      documentation: '',
      invocation: 'global',
      declaration: 'RP_ROLE_OBJECT_MOTION = RP_ROLE_OBJECT_MOTION',
      annotations: ['@type RenderCommandRole'],
    },
    {
      source: '.emmylua/RenderPath.d.lua',
      line: 63,
      kind: 'value',
      owner: '',
      name: 'RP_ROLE_COMPUTE_SSAO',
      documentation: '',
      invocation: 'global',
      declaration: 'RP_ROLE_COMPUTE_SSAO = RP_ROLE_COMPUTE_SSAO',
      annotations: ['@type RenderCommandRole'],
    },
    {
      source: '.emmylua/RenderPath.d.lua',
      line: 65,
      kind: 'value',
      owner: '',
      name: 'RP_ROLE_VDM_DEPTH',
      documentation: '',
      invocation: 'global',
      declaration: 'RP_ROLE_VDM_DEPTH = RP_ROLE_VDM_DEPTH',
      annotations: ['@type RenderCommandRole'],
    },
    {
      source: '.emmylua/RenderPath.d.lua',
      line: 67,
      kind: 'value',
      owner: '',
      name: 'RP_ROLE_GBUFFER',
      documentation: '',
      invocation: 'global',
      declaration: 'RP_ROLE_GBUFFER = RP_ROLE_GBUFFER',
      annotations: ['@type RenderCommandRole'],
    },
    {
      source: '.emmylua/RenderPath.d.lua',
      line: 69,
      kind: 'value',
      owner: '',
      name: 'RP_ROLE_SCENE_DEPTH_HISTORY',
      documentation: '',
      invocation: 'global',
      declaration: 'RP_ROLE_SCENE_DEPTH_HISTORY = RP_ROLE_SCENE_DEPTH_HISTORY',
      annotations: ['@type RenderCommandRole'],
    },
    {
      source: '.emmylua/RenderPath.d.lua',
      line: 71,
      kind: 'value',
      owner: '',
      name: 'RP_ROLE_WATERLINE',
      documentation: '',
      invocation: 'global',
      declaration: 'RP_ROLE_WATERLINE = RP_ROLE_WATERLINE',
      annotations: ['@type RenderCommandRole'],
    },
    {
      source: '.emmylua/RenderPath.d.lua',
      line: 73,
      kind: 'value',
      owner: '',
      name: 'RP_ROLE_REFLECTION_HISTORY',
      documentation: '',
      invocation: 'global',
      declaration: 'RP_ROLE_REFLECTION_HISTORY = RP_ROLE_REFLECTION_HISTORY',
      annotations: ['@type RenderCommandRole'],
    },
    {
      source: '.emmylua/RenderPath.d.lua',
      line: 76,
      kind: 'alias',
      owner: '',
      name: 'TemporalShadowContract',
      documentation: 'TemporalShadowContract enum values',
      invocation: 'global',
      declaration: 'TemporalShadowContract integer',
      annotations: [],
    },
    {
      source: '.emmylua/RenderPath.d.lua',
      line: 79,
      kind: 'value',
      owner: '',
      name: 'TEMPORAL_SHADOW_CONTRACT_NONE',
      documentation: '',
      invocation: 'global',
      declaration: 'TEMPORAL_SHADOW_CONTRACT_NONE = 0',
      annotations: ['@type TemporalShadowContract'],
    },
    {
      source: '.emmylua/RenderPath.d.lua',
      line: 81,
      kind: 'value',
      owner: '',
      name: 'TEMPORAL_SHADOW_CONTRACT_DEFERRED_V1',
      documentation: '',
      invocation: 'global',
      declaration: 'TEMPORAL_SHADOW_CONTRACT_DEFERRED_V1 = TEMPORAL_SHADOW_CONTRACT_DEFERRED_V1',
      annotations: ['@type TemporalShadowContract'],
    },
    {
      source: '.emmylua/RenderPath.d.lua',
      line: 84,
      kind: 'alias',
      owner: '',
      name: 'RenderPathInputType',
      documentation: 'RenderPathInputType enum values',
      invocation: 'global',
      declaration: 'RenderPathInputType integer',
      annotations: [],
    },
    {
      source: '.emmylua/RenderPath.d.lua',
      line: 87,
      kind: 'value',
      owner: '',
      name: 'RP_INPUT_TEXTURE',
      documentation: '',
      invocation: 'global',
      declaration: 'RP_INPUT_TEXTURE = 0',
      annotations: ['@type RenderPathInputType'],
    },
    {
      source: '.emmylua/RenderPath.d.lua',
      line: 89,
      kind: 'value',
      owner: '',
      name: 'RP_INPUT_TEXTURE2D',
      documentation: '',
      invocation: 'global',
      declaration: 'RP_INPUT_TEXTURE2D = RP_INPUT_TEXTURE2D',
      annotations: ['@type RenderPathInputType'],
    },
    {
      source: '.emmylua/RenderPath.d.lua',
      line: 91,
      kind: 'value',
      owner: '',
      name: 'RP_INPUT_TEXTURE3D',
      documentation: '',
      invocation: 'global',
      declaration: 'RP_INPUT_TEXTURE3D = RP_INPUT_TEXTURE3D',
      annotations: ['@type RenderPathInputType'],
    },
    {
      source: '.emmylua/RenderPath.d.lua',
      line: 93,
      kind: 'value',
      owner: '',
      name: 'RP_INPUT_TEXTURECUBE',
      documentation: '',
      invocation: 'global',
      declaration: 'RP_INPUT_TEXTURECUBE = RP_INPUT_TEXTURECUBE',
      annotations: ['@type RenderPathInputType'],
    },
    {
      source: '.emmylua/RenderPath.d.lua',
      line: 95,
      kind: 'value',
      owner: '',
      name: 'RP_INPUT_TEXTURE2DARRAY',
      documentation: '',
      invocation: 'global',
      declaration: 'RP_INPUT_TEXTURE2DARRAY = RP_INPUT_TEXTURE2DARRAY',
      annotations: ['@type RenderPathInputType'],
    },
    {
      source: '.emmylua/RenderPath.d.lua',
      line: 98,
      kind: 'alias',
      owner: '',
      name: 'RenderTargetSizeMode',
      documentation: 'RenderTargetSizeMode enum values',
      invocation: 'global',
      declaration: 'RenderTargetSizeMode integer',
      annotations: [],
    },
    {
      source: '.emmylua/RenderPath.d.lua',
      line: 101,
      kind: 'value',
      owner: '',
      name: 'SIZE_ABSOLUTE',
      documentation: '',
      invocation: 'global',
      declaration: 'SIZE_ABSOLUTE = 0',
      annotations: ['@type RenderTargetSizeMode'],
    },
    {
      source: '.emmylua/RenderPath.d.lua',
      line: 103,
      kind: 'value',
      owner: '',
      name: 'SIZE_VIEWPORTDIVISOR',
      documentation: '',
      invocation: 'global',
      declaration: 'SIZE_VIEWPORTDIVISOR = SIZE_VIEWPORTDIVISOR',
      annotations: ['@type RenderTargetSizeMode'],
    },
    {
      source: '.emmylua/RenderPath.d.lua',
      line: 105,
      kind: 'value',
      owner: '',
      name: 'SIZE_VIEWPORTMULTIPLIER',
      documentation: '',
      invocation: 'global',
      declaration: 'SIZE_VIEWPORTMULTIPLIER = SIZE_VIEWPORTMULTIPLIER',
      annotations: ['@type RenderTargetSizeMode'],
    },
    {
      source: '.emmylua/RenderPath.d.lua',
      line: 107,
      kind: 'class',
      owner: '',
      name: 'RenderTargetInfo',
      documentation: '',
      invocation: 'global',
      declaration: 'RenderTargetInfo',
      annotations: [],
    },
    {
      source: '.emmylua/RenderPath.d.lua',
      line: 109,
      kind: 'field',
      owner: 'RenderTargetInfo',
      name: 'name',
      documentation: '',
      invocation: 'instance',
      declaration: 'name string',
      annotations: [],
    },
    {
      source: '.emmylua/RenderPath.d.lua',
      line: 110,
      kind: 'field',
      owner: 'RenderTargetInfo',
      name: 'tag',
      documentation: '',
      invocation: 'instance',
      declaration: 'tag string',
      annotations: [],
    },
    {
      source: '.emmylua/RenderPath.d.lua',
      line: 111,
      kind: 'field',
      owner: 'RenderTargetInfo',
      name: 'format',
      documentation: '',
      invocation: 'instance',
      declaration: 'format integer',
      annotations: [],
    },
    {
      source: '.emmylua/RenderPath.d.lua',
      line: 112,
      kind: 'field',
      owner: 'RenderTargetInfo',
      name: 'size',
      documentation: '',
      invocation: 'instance',
      declaration: 'size Vector2',
      annotations: [],
    },
    {
      source: '.emmylua/RenderPath.d.lua',
      line: 113,
      kind: 'field',
      owner: 'RenderTargetInfo',
      name: 'sizeMode',
      documentation: '',
      invocation: 'instance',
      declaration: 'sizeMode RenderTargetSizeMode',
      annotations: [],
    },
    {
      source: '.emmylua/RenderPath.d.lua',
      line: 114,
      kind: 'field',
      owner: 'RenderTargetInfo',
      name: 'multiSample',
      documentation: '',
      invocation: 'instance',
      declaration: 'multiSample integer',
      annotations: [],
    },
    {
      source: '.emmylua/RenderPath.d.lua',
      line: 115,
      kind: 'field',
      owner: 'RenderTargetInfo',
      name: 'autoResolve',
      documentation: '',
      invocation: 'instance',
      declaration: 'autoResolve boolean',
      annotations: [],
    },
    {
      source: '.emmylua/RenderPath.d.lua',
      line: 116,
      kind: 'field',
      owner: 'RenderTargetInfo',
      name: 'enabled',
      documentation: '',
      invocation: 'instance',
      declaration: 'enabled boolean',
      annotations: [],
    },
    {
      source: '.emmylua/RenderPath.d.lua',
      line: 117,
      kind: 'field',
      owner: 'RenderTargetInfo',
      name: 'cubemap',
      documentation: '',
      invocation: 'instance',
      declaration: 'cubemap boolean',
      annotations: [],
    },
    {
      source: '.emmylua/RenderPath.d.lua',
      line: 118,
      kind: 'field',
      owner: 'RenderTargetInfo',
      name: 'filtered',
      documentation: '',
      invocation: 'instance',
      declaration: 'filtered boolean',
      annotations: [],
    },
    {
      source: '.emmylua/RenderPath.d.lua',
      line: 119,
      kind: 'field',
      owner: 'RenderTargetInfo',
      name: 'sRGB',
      documentation: '',
      invocation: 'instance',
      declaration: 'sRGB boolean',
      annotations: [],
    },
    {
      source: '.emmylua/RenderPath.d.lua',
      line: 120,
      kind: 'field',
      owner: 'RenderTargetInfo',
      name: 'persistent',
      documentation: '',
      invocation: 'instance',
      declaration: 'persistent boolean',
      annotations: [],
    },
    {
      source: '.emmylua/RenderPath.d.lua',
      line: 121,
      kind: 'field',
      owner: 'RenderTargetInfo',
      name: 'roundUpSize',
      documentation: '',
      invocation: 'instance',
      declaration: 'roundUpSize boolean',
      annotations: [],
    },
    {
      source: '.emmylua/RenderPath.d.lua',
      line: 122,
      kind: 'value',
      owner: '',
      name: 'RenderTargetInfo',
      documentation: '',
      invocation: 'global',
      declaration: 'RenderTargetInfo = {}',
      annotations: ['@overload fun(): RenderTargetInfo'],
    },
    {
      source: '.emmylua/RenderPath.d.lua',
      line: 125,
      kind: 'function',
      owner: 'RenderTargetInfo',
      name: 'new',
      documentation: '',
      invocation: 'static',
      declaration: 'RenderTargetInfo.new() end',
      annotations: ['@return RenderTargetInfo'],
    },
    {
      source: '.emmylua/RenderPath.d.lua',
      line: 129,
      kind: 'function',
      owner: 'RenderTargetInfo',
      name: 'Load',
      documentation: '',
      invocation: 'instance',
      declaration: 'RenderTargetInfo:Load(element) end',
      annotations: ['@param element XMLElement', '@return nil'],
    },
    {
      source: '.emmylua/RenderPath.d.lua',
      line: 132,
      kind: 'class',
      owner: '',
      name: 'RenderPathCommand',
      documentation: '',
      invocation: 'global',
      declaration: 'RenderPathCommand',
      annotations: [],
    },
    {
      source: '.emmylua/RenderPath.d.lua',
      line: 134,
      kind: 'field',
      owner: 'RenderPathCommand',
      name: 'tag',
      documentation: '',
      invocation: 'instance',
      declaration: 'tag string',
      annotations: [],
    },
    {
      source: '.emmylua/RenderPath.d.lua',
      line: 135,
      kind: 'field',
      owner: 'RenderPathCommand',
      name: 'type',
      documentation: '',
      invocation: 'instance',
      declaration: 'type RenderCommandType',
      annotations: [],
    },
    {
      source: '.emmylua/RenderPath.d.lua',
      line: 136,
      kind: 'field',
      owner: 'RenderPathCommand',
      name: 'role',
      documentation: '',
      invocation: 'instance',
      declaration: 'role RenderCommandRole',
      annotations: [],
    },
    {
      source: '.emmylua/RenderPath.d.lua',
      line: 137,
      kind: 'field',
      owner: 'RenderPathCommand',
      name: 'temporalShadowContract',
      documentation: '',
      invocation: 'instance',
      declaration: 'temporalShadowContract TemporalShadowContract',
      annotations: [],
    },
    {
      source: '.emmylua/RenderPath.d.lua',
      line: 138,
      kind: 'field',
      owner: 'RenderPathCommand',
      name: 'resolveDepth',
      documentation: '',
      invocation: 'instance',
      declaration: 'resolveDepth boolean',
      annotations: [],
    },
    {
      source: '.emmylua/RenderPath.d.lua',
      line: 139,
      kind: 'field',
      owner: 'RenderPathCommand',
      name: 'sortMode',
      documentation: '',
      invocation: 'instance',
      declaration: 'sortMode RenderCommandSortMode',
      annotations: [],
    },
    {
      source: '.emmylua/RenderPath.d.lua',
      line: 140,
      kind: 'field',
      owner: 'RenderPathCommand',
      name: 'pass',
      documentation: '',
      invocation: 'instance',
      declaration: 'pass string',
      annotations: [],
    },
    {
      source: '.emmylua/RenderPath.d.lua',
      line: 141,
      kind: 'field',
      owner: 'RenderPathCommand',
      name: 'metadata',
      documentation: '',
      invocation: 'instance',
      declaration: 'metadata string',
      annotations: [],
    },
    {
      source: '.emmylua/RenderPath.d.lua',
      line: 142,
      kind: 'field',
      owner: 'RenderPathCommand',
      name: 'vertexShaderName',
      documentation: '',
      invocation: 'instance',
      declaration: 'vertexShaderName string',
      annotations: [],
    },
    {
      source: '.emmylua/RenderPath.d.lua',
      line: 143,
      kind: 'field',
      owner: 'RenderPathCommand',
      name: 'pixelShaderName',
      documentation: '',
      invocation: 'instance',
      declaration: 'pixelShaderName string',
      annotations: [],
    },
    {
      source: '.emmylua/RenderPath.d.lua',
      line: 144,
      kind: 'field',
      owner: 'RenderPathCommand',
      name: 'vertexShaderDefines',
      documentation: '',
      invocation: 'instance',
      declaration: 'vertexShaderDefines string',
      annotations: [],
    },
    {
      source: '.emmylua/RenderPath.d.lua',
      line: 145,
      kind: 'field',
      owner: 'RenderPathCommand',
      name: 'pixelShaderDefines',
      documentation: '',
      invocation: 'instance',
      declaration: 'pixelShaderDefines string',
      annotations: [],
    },
    {
      source: '.emmylua/RenderPath.d.lua',
      line: 146,
      kind: 'field',
      owner: 'RenderPathCommand',
      name: 'clearFlags',
      documentation: '',
      invocation: 'instance',
      declaration: 'clearFlags integer',
      annotations: [],
    },
    {
      source: '.emmylua/RenderPath.d.lua',
      line: 147,
      kind: 'field',
      owner: 'RenderPathCommand',
      name: 'clearColor',
      documentation: '',
      invocation: 'instance',
      declaration: 'clearColor Color',
      annotations: [],
    },
    {
      source: '.emmylua/RenderPath.d.lua',
      line: 148,
      kind: 'field',
      owner: 'RenderPathCommand',
      name: 'clearDepth',
      documentation: '',
      invocation: 'instance',
      declaration: 'clearDepth number',
      annotations: [],
    },
    {
      source: '.emmylua/RenderPath.d.lua',
      line: 149,
      kind: 'field',
      owner: 'RenderPathCommand',
      name: 'clearStencil',
      documentation: '',
      invocation: 'instance',
      declaration: 'clearStencil integer',
      annotations: [],
    },
    {
      source: '.emmylua/RenderPath.d.lua',
      line: 150,
      kind: 'field',
      owner: 'RenderPathCommand',
      name: 'blendMode',
      documentation: '',
      invocation: 'instance',
      declaration: 'blendMode BlendMode',
      annotations: [],
    },
    {
      source: '.emmylua/RenderPath.d.lua',
      line: 151,
      kind: 'field',
      owner: 'RenderPathCommand',
      name: 'enabled',
      documentation: '',
      invocation: 'instance',
      declaration: 'enabled boolean',
      annotations: [],
    },
    {
      source: '.emmylua/RenderPath.d.lua',
      line: 152,
      kind: 'field',
      owner: 'RenderPathCommand',
      name: 'useFogColor',
      documentation: '',
      invocation: 'instance',
      declaration: 'useFogColor boolean',
      annotations: [],
    },
    {
      source: '.emmylua/RenderPath.d.lua',
      line: 153,
      kind: 'field',
      owner: 'RenderPathCommand',
      name: 'markToStencil',
      documentation: '',
      invocation: 'instance',
      declaration: 'markToStencil boolean',
      annotations: [],
    },
    {
      source: '.emmylua/RenderPath.d.lua',
      line: 154,
      kind: 'field',
      owner: 'RenderPathCommand',
      name: 'useLitBase',
      documentation: '',
      invocation: 'instance',
      declaration: 'useLitBase boolean',
      annotations: [],
    },
    {
      source: '.emmylua/RenderPath.d.lua',
      line: 155,
      kind: 'field',
      owner: 'RenderPathCommand',
      name: 'vertexLights',
      documentation: '',
      invocation: 'instance',
      declaration: 'vertexLights boolean',
      annotations: [],
    },
    {
      source: '.emmylua/RenderPath.d.lua',
      line: 156,
      kind: 'field',
      owner: 'RenderPathCommand',
      name: 'eventName',
      documentation: '',
      invocation: 'instance',
      declaration: 'eventName string',
      annotations: [],
    },
    {
      source: '.emmylua/RenderPath.d.lua',
      line: 157,
      kind: 'value',
      owner: '',
      name: 'RenderPathCommand',
      documentation: '',
      invocation: 'global',
      declaration: 'RenderPathCommand = {}',
      annotations: ['@overload fun(): RenderPathCommand'],
    },
    {
      source: '.emmylua/RenderPath.d.lua',
      line: 160,
      kind: 'function',
      owner: 'RenderPathCommand',
      name: 'new',
      documentation: '',
      invocation: 'static',
      declaration: 'RenderPathCommand.new() end',
      annotations: ['@return RenderPathCommand'],
    },
    {
      source: '.emmylua/RenderPath.d.lua',
      line: 164,
      kind: 'function',
      owner: 'RenderPathCommand',
      name: 'Load',
      documentation: '',
      invocation: 'instance',
      declaration: 'RenderPathCommand:Load(element) end',
      annotations: ['@param element XMLElement', '@return nil'],
    },
    {
      source: '.emmylua/RenderPath.d.lua',
      line: 169,
      kind: 'function',
      owner: 'RenderPathCommand',
      name: 'SetTextureName',
      documentation: '',
      invocation: 'instance',
      declaration: 'RenderPathCommand:SetTextureName(unit, name) end',
      annotations: ['@param unit TextureUnit', '@param name string', '@return nil'],
    },
    {
      source: '.emmylua/RenderPath.d.lua',
      line: 174,
      kind: 'function',
      owner: 'RenderPathCommand',
      name: 'SetBuiltinTexture',
      documentation: '',
      invocation: 'instance',
      declaration: 'RenderPathCommand:SetBuiltinTexture(unit, texture) end',
      annotations: ['@param unit TextureUnit', '@param texture BuiltinTexture', '@return nil'],
    },
    {
      source: '.emmylua/RenderPath.d.lua',
      line: 181,
      kind: 'function',
      owner: 'RenderPathCommand',
      name: 'SetInput',
      documentation: '',
      invocation: 'instance',
      declaration: 'RenderPathCommand:SetInput(semantic, name, type, optional) end',
      annotations: [
        '@param semantic string',
        '@param name string',
        '@param type? RenderPathInputType',
        '@param optional? boolean',
        '@return nil',
      ],
    },
    {
      source: '.emmylua/RenderPath.d.lua',
      line: 185,
      kind: 'function',
      owner: 'RenderPathCommand',
      name: 'RemoveInput',
      documentation: '',
      invocation: 'instance',
      declaration: 'RenderPathCommand:RemoveInput(semantic) end',
      annotations: ['@param semantic string', '@return nil'],
    },
    {
      source: '.emmylua/RenderPath.d.lua',
      line: 191,
      kind: 'function',
      owner: 'RenderPathCommand',
      name: 'SetConditionalShaderDefines',
      documentation: '',
      invocation: 'instance',
      declaration:
        'RenderPathCommand:SetConditionalShaderDefines(condition, vsDefines, psDefines) end',
      annotations: [
        '@param condition string',
        '@param vsDefines string',
        '@param psDefines string',
        '@return nil',
      ],
    },
    {
      source: '.emmylua/RenderPath.d.lua',
      line: 196,
      kind: 'function',
      owner: 'RenderPathCommand',
      name: 'SetShaderParameter',
      documentation: '',
      invocation: 'instance',
      declaration: 'RenderPathCommand:SetShaderParameter(name, value) end',
      annotations: ['@param name string', '@param value VariantInput', '@return nil'],
    },
    {
      source: '.emmylua/RenderPath.d.lua',
      line: 200,
      kind: 'function',
      owner: 'RenderPathCommand',
      name: 'RemoveShaderParameter',
      documentation: '',
      invocation: 'instance',
      declaration: 'RenderPathCommand:RemoveShaderParameter(name) end',
      annotations: ['@param name string', '@return nil'],
    },
    {
      source: '.emmylua/RenderPath.d.lua',
      line: 204,
      kind: 'function',
      owner: 'RenderPathCommand',
      name: 'SetNumOutputs',
      documentation: '',
      invocation: 'instance',
      declaration: 'RenderPathCommand:SetNumOutputs(num) end',
      annotations: ['@param num integer', '@return nil'],
    },
    {
      source: '.emmylua/RenderPath.d.lua',
      line: 210,
      kind: 'function',
      owner: 'RenderPathCommand',
      name: 'SetOutput',
      documentation: '',
      invocation: 'instance',
      declaration: 'RenderPathCommand:SetOutput(index, name, face) end',
      annotations: [
        '@param index integer',
        '@param name string',
        '@param face CubeMapFace',
        '@return nil',
      ],
    },
    {
      source: '.emmylua/RenderPath.d.lua',
      line: 215,
      kind: 'function',
      owner: 'RenderPathCommand',
      name: 'SetOutputName',
      documentation: '',
      invocation: 'instance',
      declaration: 'RenderPathCommand:SetOutputName(index, name) end',
      annotations: ['@param index integer', '@param name string', '@return nil'],
    },
    {
      source: '.emmylua/RenderPath.d.lua',
      line: 220,
      kind: 'function',
      owner: 'RenderPathCommand',
      name: 'SetOutputFace',
      documentation: '',
      invocation: 'instance',
      declaration: 'RenderPathCommand:SetOutputFace(index, face) end',
      annotations: ['@param index integer', '@param face CubeMapFace', '@return nil'],
    },
    {
      source: '.emmylua/RenderPath.d.lua',
      line: 224,
      kind: 'function',
      owner: 'RenderPathCommand',
      name: 'SetDepthStencilName',
      documentation: '',
      invocation: 'instance',
      declaration: 'RenderPathCommand:SetDepthStencilName(name) end',
      annotations: ['@param name string', '@return nil'],
    },
    {
      source: '.emmylua/RenderPath.d.lua',
      line: 228,
      kind: 'function',
      owner: 'RenderPathCommand',
      name: 'GetTextureName',
      documentation: '',
      invocation: 'instance',
      declaration: 'RenderPathCommand:GetTextureName(unit) end',
      annotations: ['@param unit TextureUnit', '@return string'],
    },
    {
      source: '.emmylua/RenderPath.d.lua',
      line: 232,
      kind: 'function',
      owner: 'RenderPathCommand',
      name: 'GetBuiltinTexture',
      documentation: '',
      invocation: 'instance',
      declaration: 'RenderPathCommand:GetBuiltinTexture(unit) end',
      annotations: ['@param unit TextureUnit', '@return BuiltinTexture'],
    },
    {
      source: '.emmylua/RenderPath.d.lua',
      line: 236,
      kind: 'function',
      owner: 'RenderPathCommand',
      name: 'GetShaderParameter',
      documentation: '',
      invocation: 'instance',
      declaration: 'RenderPathCommand:GetShaderParameter(name) end',
      annotations: ['@param name string', '@return Variant'],
    },
    {
      source: '.emmylua/RenderPath.d.lua',
      line: 239,
      kind: 'function',
      owner: 'RenderPathCommand',
      name: 'GetNumOutputs',
      documentation: '',
      invocation: 'instance',
      declaration: 'RenderPathCommand:GetNumOutputs() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/RenderPath.d.lua',
      line: 243,
      kind: 'function',
      owner: 'RenderPathCommand',
      name: 'GetOutputName',
      documentation: '',
      invocation: 'instance',
      declaration: 'RenderPathCommand:GetOutputName(index) end',
      annotations: ['@param index integer', '@return string'],
    },
    {
      source: '.emmylua/RenderPath.d.lua',
      line: 247,
      kind: 'function',
      owner: 'RenderPathCommand',
      name: 'GetOutputFace',
      documentation: '',
      invocation: 'instance',
      declaration: 'RenderPathCommand:GetOutputFace(index) end',
      annotations: ['@param index integer', '@return CubeMapFace'],
    },
    {
      source: '.emmylua/RenderPath.d.lua',
      line: 250,
      kind: 'function',
      owner: 'RenderPathCommand',
      name: 'GetDepthStencilName',
      documentation: '',
      invocation: 'instance',
      declaration: 'RenderPathCommand:GetDepthStencilName() end',
      annotations: ['@return string'],
    },
    {
      source: '.emmylua/RenderPath.d.lua',
      line: 253,
      kind: 'class',
      owner: '',
      name: 'RenderPath',
      documentation: '',
      invocation: 'global',
      declaration: 'RenderPath',
      annotations: [],
    },
    {
      source: '.emmylua/RenderPath.d.lua',
      line: 254,
      kind: 'value',
      owner: '',
      name: 'RenderPath',
      documentation: '',
      invocation: 'global',
      declaration: 'RenderPath = {}',
      annotations: [],
    },
    {
      source: '.emmylua/RenderPath.d.lua',
      line: 257,
      kind: 'function',
      owner: 'RenderPath',
      name: 'Clone',
      documentation: '',
      invocation: 'instance',
      declaration: 'RenderPath:Clone() end',
      annotations: ['@return RenderPath'],
    },
    {
      source: '.emmylua/RenderPath.d.lua',
      line: 261,
      kind: 'function',
      owner: 'RenderPath',
      name: 'Load',
      documentation: '',
      invocation: 'instance',
      declaration: 'RenderPath:Load(file) end',
      annotations: ['@param file XMLFile', '@return boolean'],
    },
    {
      source: '.emmylua/RenderPath.d.lua',
      line: 265,
      kind: 'function',
      owner: 'RenderPath',
      name: 'Append',
      documentation: '',
      invocation: 'instance',
      declaration: 'RenderPath:Append(file) end',
      annotations: ['@param file XMLFile', '@return boolean'],
    },
    {
      source: '.emmylua/RenderPath.d.lua',
      line: 270,
      kind: 'function',
      owner: 'RenderPath',
      name: 'SetEnabled',
      documentation: '',
      invocation: 'instance',
      declaration: 'RenderPath:SetEnabled(tag, active) end',
      annotations: ['@param tag string', '@param active boolean', '@return nil'],
    },
    {
      source: '.emmylua/RenderPath.d.lua',
      line: 274,
      kind: 'function',
      owner: 'RenderPath',
      name: 'IsEnabled',
      documentation: '',
      invocation: 'instance',
      declaration: 'RenderPath:IsEnabled(tag) end',
      annotations: ['@param tag string', '@return boolean'],
    },
    {
      source: '.emmylua/RenderPath.d.lua',
      line: 278,
      kind: 'function',
      owner: 'RenderPath',
      name: 'IsAdded',
      documentation: '',
      invocation: 'instance',
      declaration: 'RenderPath:IsAdded(tag) end',
      annotations: ['@param tag string', '@return boolean'],
    },
    {
      source: '.emmylua/RenderPath.d.lua',
      line: 282,
      kind: 'function',
      owner: 'RenderPath',
      name: 'ToggleEnabled',
      documentation: '',
      invocation: 'instance',
      declaration: 'RenderPath:ToggleEnabled(tag) end',
      annotations: ['@param tag string', '@return nil'],
    },
    {
      source: '.emmylua/RenderPath.d.lua',
      line: 287,
      kind: 'function',
      owner: 'RenderPath',
      name: 'SetRenderTarget',
      documentation: '',
      invocation: 'instance',
      declaration: 'RenderPath:SetRenderTarget(index, info) end',
      annotations: ['@param index integer', '@param info RenderTargetInfo', '@return nil'],
    },
    {
      source: '.emmylua/RenderPath.d.lua',
      line: 291,
      kind: 'function',
      owner: 'RenderPath',
      name: 'AddRenderTarget',
      documentation: '',
      invocation: 'instance',
      declaration: 'RenderPath:AddRenderTarget(info) end',
      annotations: ['@param info RenderTargetInfo', '@return nil'],
    },
    {
      source: '.emmylua/RenderPath.d.lua',
      line: 295,
      kind: 'function',
      owner: 'RenderPath',
      name: 'RemoveRenderTarget',
      documentation: '',
      invocation: 'instance',
      declaration: 'RenderPath:RemoveRenderTarget(name) end',
      annotations: ['@param name string', '@return nil'],
    },
    {
      source: '.emmylua/RenderPath.d.lua',
      line: 299,
      kind: 'function',
      owner: 'RenderPath',
      name: 'RemoveRenderTarget',
      documentation: '',
      invocation: 'instance',
      declaration: 'RenderPath:RemoveRenderTarget(index) end',
      annotations: ['@param index integer', '@return nil'],
    },
    {
      source: '.emmylua/RenderPath.d.lua',
      line: 303,
      kind: 'function',
      owner: 'RenderPath',
      name: 'RemoveRenderTargets',
      documentation: '',
      invocation: 'instance',
      declaration: 'RenderPath:RemoveRenderTargets(tag) end',
      annotations: ['@param tag string', '@return nil'],
    },
    {
      source: '.emmylua/RenderPath.d.lua',
      line: 308,
      kind: 'function',
      owner: 'RenderPath',
      name: 'SetCommand',
      documentation: '',
      invocation: 'instance',
      declaration: 'RenderPath:SetCommand(index, command) end',
      annotations: ['@param index integer', '@param command RenderPathCommand', '@return nil'],
    },
    {
      source: '.emmylua/RenderPath.d.lua',
      line: 312,
      kind: 'function',
      owner: 'RenderPath',
      name: 'AddCommand',
      documentation: '',
      invocation: 'instance',
      declaration: 'RenderPath:AddCommand(command) end',
      annotations: ['@param command RenderPathCommand', '@return nil'],
    },
    {
      source: '.emmylua/RenderPath.d.lua',
      line: 317,
      kind: 'function',
      owner: 'RenderPath',
      name: 'InsertCommand',
      documentation: '',
      invocation: 'instance',
      declaration: 'RenderPath:InsertCommand(index, command) end',
      annotations: ['@param index integer', '@param command RenderPathCommand', '@return nil'],
    },
    {
      source: '.emmylua/RenderPath.d.lua',
      line: 321,
      kind: 'function',
      owner: 'RenderPath',
      name: 'RemoveCommand',
      documentation: '',
      invocation: 'instance',
      declaration: 'RenderPath:RemoveCommand(index) end',
      annotations: ['@param index integer', '@return nil'],
    },
    {
      source: '.emmylua/RenderPath.d.lua',
      line: 325,
      kind: 'function',
      owner: 'RenderPath',
      name: 'RemoveCommands',
      documentation: '',
      invocation: 'instance',
      declaration: 'RenderPath:RemoveCommands(tag) end',
      annotations: ['@param tag string', '@return nil'],
    },
    {
      source: '.emmylua/RenderPath.d.lua',
      line: 330,
      kind: 'function',
      owner: 'RenderPath',
      name: 'SetShaderParameter',
      documentation: '',
      invocation: 'instance',
      declaration: 'RenderPath:SetShaderParameter(name, value) end',
      annotations: ['@param name string', '@param value VariantInput', '@return nil'],
    },
    {
      source: '.emmylua/RenderPath.d.lua',
      line: 333,
      kind: 'function',
      owner: 'RenderPath',
      name: 'GetNumRenderTargets',
      documentation: '',
      invocation: 'instance',
      declaration: 'RenderPath:GetNumRenderTargets() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/RenderPath.d.lua',
      line: 336,
      kind: 'function',
      owner: 'RenderPath',
      name: 'GetNumCommands',
      documentation: '',
      invocation: 'instance',
      declaration: 'RenderPath:GetNumCommands() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/RenderPath.d.lua',
      line: 340,
      kind: 'function',
      owner: 'RenderPath',
      name: 'GetCommand',
      documentation: '',
      invocation: 'instance',
      declaration: 'RenderPath:GetCommand(index) end',
      annotations: ['@param index integer', '@return RenderPathCommand'],
    },
    {
      source: '.emmylua/RenderPath.d.lua',
      line: 344,
      kind: 'function',
      owner: 'RenderPath',
      name: 'GetShaderParameter',
      documentation: '',
      invocation: 'instance',
      declaration: 'RenderPath:GetShaderParameter(name) end',
      annotations: ['@param name string', '@return Variant'],
    },
  ]
}
