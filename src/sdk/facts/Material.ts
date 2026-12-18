import type { MakerApiEntry } from '../MakerApiFacts.ts'
// ---@meta
// --- Auto-generated from Graphics/Material
// ---@class SurfaceShader : Resource
// ---@class Material : Resource
// ---@overload fun(): Material
// ---@field vertexShaderDefines string
// ---@field pixelShaderDefines string
// ---@field cullMode CullMode
// ---@field shadowCullMode CullMode
// ---@field fillMode FillMode
// ---@field depthBias BiasParameters
// ---@field alphaToCoverage boolean
// ---@field lineAntiAlias boolean
// ---@field renderOrder number -- unsigned char
// ---@field occlusion boolean
// ---@field specular boolean
// ---@field scene Scene
// ---@return Material
// ---@param num integer
// ---@return nil
// ---@param index integer
// ---@param tech Technique
// ---@param qualityLevel? MaterialQuality
// ---@param lodDistance? number
// ---@return nil
// ---@param shader SurfaceShader
// ---@return boolean
// ---@param resourceName string
// ---@return boolean
// ---@param defines string
// ---@return nil
// ---@param defines string
// ---@return nil
// ---@param name string
// ---@param value VariantInput
// ---@return nil
// ---@param name string
// ---@return Variant
// ---@param name string
// ---@param animation ValueAnimation
// ---@param wrapMode? WrapMode
// ---@param speed? number
// ---@return nil
// ---@param name string
// ---@param wrapMode WrapMode
// ---@return nil
// ---@param name string
// ---@param speed number
// ---@return nil
// ---@param unit TextureUnit
// ---@param texture Texture
// ---@return nil
// ---@param sourceName string
// ---@param texture Texture
// ---@return boolean
// ---@param offset Vector2
// ---@param rotation number
// ---@param repeat_ Vector2
// ---@return nil
// ---@param offset Vector2
// ---@param rotation number
// ---@param repeat_ number
// ---@return nil
// ---@param tiling Vector2
// ---@return nil
// ---@param offset Vector2
// ---@return nil
// ---@param speed Vector2
// ---@return nil
// ---@param rotate number
// ---@return nil
// ---@return Vector2
// ---@return Vector2
// ---@return Vector2
// ---@return number
// ---@param mode CullMode
// ---@return nil
// ---@param mode CullMode
// ---@return nil
// ---@param mode FillMode
// ---@return nil
// ---@param parameters BiasParameters
// ---@return nil
// ---@param enable boolean
// ---@return nil
// ---@param enable boolean
// ---@return nil
// ---@param renderOrder number -- unsigned char
// ---@return nil
// ---@param enable boolean
// ---@return nil
// ---@param scene Scene
// ---@return nil
// ---@param name string
// ---@return nil
// ---@return nil
// ---@return nil
// ---@param dest JSONValue
// ---@return boolean
// ---@param fileName string
// ---@return boolean
// ---@param source JSONValue
// ---@return boolean
// ---@return nil
// ---@param cloneName? string
// ---@return Material
// ---@return nil
// ---@param frameNumber integer
// ---@return nil
// ---@return integer
// ---@param index integer
// ---@return Technique
// ---@return SurfaceShader
// ---@param index integer
// ---@param passName string
// ---@return Pass
// ---@param unit TextureUnit
// ---@return Texture
// ---@param sourceName string
// ---@return Texture
// ---@return string
// ---@return string
// ---@param name string
// ---@return ValueAnimation
// ---@param name string
// ---@return WrapMode
// ---@param name string
// ---@return number
// ---@return CullMode
// ---@return CullMode
// ---@return FillMode
// ---@return BiasParameters
// ---@return boolean
// ---@return boolean
// ---@return number
// ---@return boolean
// ---@return boolean
// ---@return Scene
export class SourceFacts {
  private constructor() {}
  public static readonly entries: readonly MakerApiEntry[] = [
    {
      source: '.emmylua/Material.d.lua',
      line: 7,
      kind: 'class',
      owner: '',
      name: 'SurfaceShader',
      documentation: '',
      invocation: 'global',
      declaration: 'SurfaceShader : Resource',
      annotations: [],
    },
    {
      source: '.emmylua/Material.d.lua',
      line: 8,
      kind: 'value',
      owner: '',
      name: 'SurfaceShader',
      documentation: '',
      invocation: 'global',
      declaration: 'SurfaceShader = {}',
      annotations: [],
    },
    {
      source: '.emmylua/Material.d.lua',
      line: 11,
      kind: 'class',
      owner: '',
      name: 'Material',
      documentation: '',
      invocation: 'global',
      declaration: 'Material : Resource',
      annotations: [],
    },
    {
      source: '.emmylua/Material.d.lua',
      line: 13,
      kind: 'field',
      owner: 'Material',
      name: 'vertexShaderDefines',
      documentation: '',
      invocation: 'instance',
      declaration: 'vertexShaderDefines string',
      annotations: [],
    },
    {
      source: '.emmylua/Material.d.lua',
      line: 14,
      kind: 'field',
      owner: 'Material',
      name: 'pixelShaderDefines',
      documentation: '',
      invocation: 'instance',
      declaration: 'pixelShaderDefines string',
      annotations: [],
    },
    {
      source: '.emmylua/Material.d.lua',
      line: 15,
      kind: 'field',
      owner: 'Material',
      name: 'cullMode',
      documentation: '',
      invocation: 'instance',
      declaration: 'cullMode CullMode',
      annotations: [],
    },
    {
      source: '.emmylua/Material.d.lua',
      line: 16,
      kind: 'field',
      owner: 'Material',
      name: 'shadowCullMode',
      documentation: '',
      invocation: 'instance',
      declaration: 'shadowCullMode CullMode',
      annotations: [],
    },
    {
      source: '.emmylua/Material.d.lua',
      line: 17,
      kind: 'field',
      owner: 'Material',
      name: 'fillMode',
      documentation: '',
      invocation: 'instance',
      declaration: 'fillMode FillMode',
      annotations: [],
    },
    {
      source: '.emmylua/Material.d.lua',
      line: 18,
      kind: 'field',
      owner: 'Material',
      name: 'depthBias',
      documentation: '',
      invocation: 'instance',
      declaration: 'depthBias BiasParameters',
      annotations: [],
    },
    {
      source: '.emmylua/Material.d.lua',
      line: 19,
      kind: 'field',
      owner: 'Material',
      name: 'alphaToCoverage',
      documentation: '',
      invocation: 'instance',
      declaration: 'alphaToCoverage boolean',
      annotations: [],
    },
    {
      source: '.emmylua/Material.d.lua',
      line: 20,
      kind: 'field',
      owner: 'Material',
      name: 'lineAntiAlias',
      documentation: '',
      invocation: 'instance',
      declaration: 'lineAntiAlias boolean',
      annotations: [],
    },
    {
      source: '.emmylua/Material.d.lua',
      line: 21,
      kind: 'field',
      owner: 'Material',
      name: 'renderOrder',
      documentation: '',
      invocation: 'instance',
      declaration: 'renderOrder number -- unsigned char',
      annotations: [],
    },
    {
      source: '.emmylua/Material.d.lua',
      line: 22,
      kind: 'field',
      owner: 'Material',
      name: 'occlusion',
      documentation: '',
      invocation: 'instance',
      declaration: 'occlusion boolean',
      annotations: [],
    },
    {
      source: '.emmylua/Material.d.lua',
      line: 23,
      kind: 'field',
      owner: 'Material',
      name: 'specular',
      documentation: '',
      invocation: 'instance',
      declaration: 'specular boolean',
      annotations: [],
    },
    {
      source: '.emmylua/Material.d.lua',
      line: 24,
      kind: 'field',
      owner: 'Material',
      name: 'scene',
      documentation: '',
      invocation: 'instance',
      declaration: 'scene Scene',
      annotations: [],
    },
    {
      source: '.emmylua/Material.d.lua',
      line: 25,
      kind: 'value',
      owner: '',
      name: 'Material',
      documentation: '',
      invocation: 'global',
      declaration: 'Material = {}',
      annotations: ['@overload fun(): Material'],
    },
    {
      source: '.emmylua/Material.d.lua',
      line: 28,
      kind: 'function',
      owner: 'Material',
      name: 'new',
      documentation: '',
      invocation: 'static',
      declaration: 'Material.new() end',
      annotations: ['@return Material'],
    },
    {
      source: '.emmylua/Material.d.lua',
      line: 32,
      kind: 'function',
      owner: 'Material',
      name: 'SetNumTechniques',
      documentation: '',
      invocation: 'instance',
      declaration: 'Material:SetNumTechniques(num) end',
      annotations: ['@param num integer', '@return nil'],
    },
    {
      source: '.emmylua/Material.d.lua',
      line: 39,
      kind: 'function',
      owner: 'Material',
      name: 'SetTechnique',
      documentation: '',
      invocation: 'instance',
      declaration: 'Material:SetTechnique(index, tech, qualityLevel, lodDistance) end',
      annotations: [
        '@param index integer',
        '@param tech Technique',
        '@param qualityLevel? MaterialQuality',
        '@param lodDistance? number',
        '@return nil',
      ],
    },
    {
      source: '.emmylua/Material.d.lua',
      line: 43,
      kind: 'function',
      owner: 'Material',
      name: 'SetSurfaceShader',
      documentation: '',
      invocation: 'instance',
      declaration: 'Material:SetSurfaceShader(shader) end',
      annotations: ['@param shader SurfaceShader', '@return boolean'],
    },
    {
      source: '.emmylua/Material.d.lua',
      line: 47,
      kind: 'function',
      owner: 'Material',
      name: 'SetSurfaceShader',
      documentation: '',
      invocation: 'instance',
      declaration: 'Material:SetSurfaceShader(resourceName) end',
      annotations: ['@param resourceName string', '@return boolean'],
    },
    {
      source: '.emmylua/Material.d.lua',
      line: 51,
      kind: 'function',
      owner: 'Material',
      name: 'SetVertexShaderDefines',
      documentation: '',
      invocation: 'instance',
      declaration: 'Material:SetVertexShaderDefines(defines) end',
      annotations: ['@param defines string', '@return nil'],
    },
    {
      source: '.emmylua/Material.d.lua',
      line: 55,
      kind: 'function',
      owner: 'Material',
      name: 'SetPixelShaderDefines',
      documentation: '',
      invocation: 'instance',
      declaration: 'Material:SetPixelShaderDefines(defines) end',
      annotations: ['@param defines string', '@return nil'],
    },
    {
      source: '.emmylua/Material.d.lua',
      line: 60,
      kind: 'function',
      owner: 'Material',
      name: 'SetShaderParameter',
      documentation: '',
      invocation: 'instance',
      declaration: 'Material:SetShaderParameter(name, value) end',
      annotations: ['@param name string', '@param value VariantInput', '@return nil'],
    },
    {
      source: '.emmylua/Material.d.lua',
      line: 64,
      kind: 'function',
      owner: 'Material',
      name: 'GetShaderParameter',
      documentation: '',
      invocation: 'instance',
      declaration: 'Material:GetShaderParameter(name) end',
      annotations: ['@param name string', '@return Variant'],
    },
    {
      source: '.emmylua/Material.d.lua',
      line: 71,
      kind: 'function',
      owner: 'Material',
      name: 'SetShaderParameterAnimation',
      documentation: '',
      invocation: 'instance',
      declaration: 'Material:SetShaderParameterAnimation(name, animation, wrapMode, speed) end',
      annotations: [
        '@param name string',
        '@param animation ValueAnimation',
        '@param wrapMode? WrapMode',
        '@param speed? number',
        '@return nil',
      ],
    },
    {
      source: '.emmylua/Material.d.lua',
      line: 76,
      kind: 'function',
      owner: 'Material',
      name: 'SetShaderParameterAnimationWrapMode',
      documentation: '',
      invocation: 'instance',
      declaration: 'Material:SetShaderParameterAnimationWrapMode(name, wrapMode) end',
      annotations: ['@param name string', '@param wrapMode WrapMode', '@return nil'],
    },
    {
      source: '.emmylua/Material.d.lua',
      line: 81,
      kind: 'function',
      owner: 'Material',
      name: 'SetShaderParameterAnimationSpeed',
      documentation: '',
      invocation: 'instance',
      declaration: 'Material:SetShaderParameterAnimationSpeed(name, speed) end',
      annotations: ['@param name string', '@param speed number', '@return nil'],
    },
    {
      source: '.emmylua/Material.d.lua',
      line: 86,
      kind: 'function',
      owner: 'Material',
      name: 'SetTexture',
      documentation: '',
      invocation: 'instance',
      declaration: 'Material:SetTexture(unit, texture) end',
      annotations: ['@param unit TextureUnit', '@param texture Texture', '@return nil'],
    },
    {
      source: '.emmylua/Material.d.lua',
      line: 91,
      kind: 'function',
      owner: 'Material',
      name: 'SetSurfaceTexture',
      documentation: '',
      invocation: 'instance',
      declaration: 'Material:SetSurfaceTexture(sourceName, texture) end',
      annotations: ['@param sourceName string', '@param texture Texture', '@return boolean'],
    },
    {
      source: '.emmylua/Material.d.lua',
      line: 97,
      kind: 'function',
      owner: 'Material',
      name: 'SetUVTransform',
      documentation: '',
      invocation: 'instance',
      declaration: 'Material:SetUVTransform(offset, rotation, repeat_) end',
      annotations: [
        '@param offset Vector2',
        '@param rotation number',
        '@param repeat_ Vector2',
        '@return nil',
      ],
    },
    {
      source: '.emmylua/Material.d.lua',
      line: 103,
      kind: 'function',
      owner: 'Material',
      name: 'SetUVTransform',
      documentation: '',
      invocation: 'instance',
      declaration: 'Material:SetUVTransform(offset, rotation, repeat_) end',
      annotations: [
        '@param offset Vector2',
        '@param rotation number',
        '@param repeat_ number',
        '@return nil',
      ],
    },
    {
      source: '.emmylua/Material.d.lua',
      line: 107,
      kind: 'function',
      owner: 'Material',
      name: 'SetUVTiling',
      documentation: '',
      invocation: 'instance',
      declaration: 'Material:SetUVTiling(tiling) end',
      annotations: ['@param tiling Vector2', '@return nil'],
    },
    {
      source: '.emmylua/Material.d.lua',
      line: 111,
      kind: 'function',
      owner: 'Material',
      name: 'SetUVOffset',
      documentation: '',
      invocation: 'instance',
      declaration: 'Material:SetUVOffset(offset) end',
      annotations: ['@param offset Vector2', '@return nil'],
    },
    {
      source: '.emmylua/Material.d.lua',
      line: 115,
      kind: 'function',
      owner: 'Material',
      name: 'SetUVSpeed',
      documentation: '',
      invocation: 'instance',
      declaration: 'Material:SetUVSpeed(speed) end',
      annotations: ['@param speed Vector2', '@return nil'],
    },
    {
      source: '.emmylua/Material.d.lua',
      line: 119,
      kind: 'function',
      owner: 'Material',
      name: 'SetTexRotation',
      documentation: '',
      invocation: 'instance',
      declaration: 'Material:SetTexRotation(rotate) end',
      annotations: ['@param rotate number', '@return nil'],
    },
    {
      source: '.emmylua/Material.d.lua',
      line: 122,
      kind: 'function',
      owner: 'Material',
      name: 'GetUVTiling',
      documentation: '',
      invocation: 'instance',
      declaration: 'Material:GetUVTiling() end',
      annotations: ['@return Vector2'],
    },
    {
      source: '.emmylua/Material.d.lua',
      line: 125,
      kind: 'function',
      owner: 'Material',
      name: 'GetUVOffset',
      documentation: '',
      invocation: 'instance',
      declaration: 'Material:GetUVOffset() end',
      annotations: ['@return Vector2'],
    },
    {
      source: '.emmylua/Material.d.lua',
      line: 128,
      kind: 'function',
      owner: 'Material',
      name: 'GetUVSpeed',
      documentation: '',
      invocation: 'instance',
      declaration: 'Material:GetUVSpeed() end',
      annotations: ['@return Vector2'],
    },
    {
      source: '.emmylua/Material.d.lua',
      line: 131,
      kind: 'function',
      owner: 'Material',
      name: 'GetTexRotation',
      documentation: '',
      invocation: 'instance',
      declaration: 'Material:GetTexRotation() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/Material.d.lua',
      line: 135,
      kind: 'function',
      owner: 'Material',
      name: 'SetCullMode',
      documentation: '',
      invocation: 'instance',
      declaration: 'Material:SetCullMode(mode) end',
      annotations: ['@param mode CullMode', '@return nil'],
    },
    {
      source: '.emmylua/Material.d.lua',
      line: 139,
      kind: 'function',
      owner: 'Material',
      name: 'SetShadowCullMode',
      documentation: '',
      invocation: 'instance',
      declaration: 'Material:SetShadowCullMode(mode) end',
      annotations: ['@param mode CullMode', '@return nil'],
    },
    {
      source: '.emmylua/Material.d.lua',
      line: 143,
      kind: 'function',
      owner: 'Material',
      name: 'SetFillMode',
      documentation: '',
      invocation: 'instance',
      declaration: 'Material:SetFillMode(mode) end',
      annotations: ['@param mode FillMode', '@return nil'],
    },
    {
      source: '.emmylua/Material.d.lua',
      line: 147,
      kind: 'function',
      owner: 'Material',
      name: 'SetDepthBias',
      documentation: '',
      invocation: 'instance',
      declaration: 'Material:SetDepthBias(parameters) end',
      annotations: ['@param parameters BiasParameters', '@return nil'],
    },
    {
      source: '.emmylua/Material.d.lua',
      line: 151,
      kind: 'function',
      owner: 'Material',
      name: 'SetAlphaToCoverage',
      documentation: '',
      invocation: 'instance',
      declaration: 'Material:SetAlphaToCoverage(enable) end',
      annotations: ['@param enable boolean', '@return nil'],
    },
    {
      source: '.emmylua/Material.d.lua',
      line: 155,
      kind: 'function',
      owner: 'Material',
      name: 'SetLineAntiAlias',
      documentation: '',
      invocation: 'instance',
      declaration: 'Material:SetLineAntiAlias(enable) end',
      annotations: ['@param enable boolean', '@return nil'],
    },
    {
      source: '.emmylua/Material.d.lua',
      line: 159,
      kind: 'function',
      owner: 'Material',
      name: 'SetRenderOrder',
      documentation: '',
      invocation: 'instance',
      declaration: 'Material:SetRenderOrder(renderOrder) end',
      annotations: ['@param renderOrder number -- unsigned char', '@return nil'],
    },
    {
      source: '.emmylua/Material.d.lua',
      line: 163,
      kind: 'function',
      owner: 'Material',
      name: 'SetOcclusion',
      documentation: '',
      invocation: 'instance',
      declaration: 'Material:SetOcclusion(enable) end',
      annotations: ['@param enable boolean', '@return nil'],
    },
    {
      source: '.emmylua/Material.d.lua',
      line: 167,
      kind: 'function',
      owner: 'Material',
      name: 'SetScene',
      documentation: '',
      invocation: 'instance',
      declaration: 'Material:SetScene(scene) end',
      annotations: ['@param scene Scene', '@return nil'],
    },
    {
      source: '.emmylua/Material.d.lua',
      line: 171,
      kind: 'function',
      owner: 'Material',
      name: 'RemoveShaderParameter',
      documentation: '',
      invocation: 'instance',
      declaration: 'Material:RemoveShaderParameter(name) end',
      annotations: ['@param name string', '@return nil'],
    },
    {
      source: '.emmylua/Material.d.lua',
      line: 174,
      kind: 'function',
      owner: 'Material',
      name: 'ClearShaderParameters',
      documentation: '',
      invocation: 'instance',
      declaration: 'Material:ClearShaderParameters() end',
      annotations: ['@return nil'],
    },
    {
      source: '.emmylua/Material.d.lua',
      line: 177,
      kind: 'function',
      owner: 'Material',
      name: 'ClearUnusedShaderParameters',
      documentation: '',
      invocation: 'instance',
      declaration: 'Material:ClearUnusedShaderParameters() end',
      annotations: ['@return nil'],
    },
    {
      source: '.emmylua/Material.d.lua',
      line: 181,
      kind: 'function',
      owner: 'Material',
      name: 'SaveJSON',
      documentation: '',
      invocation: 'instance',
      declaration: 'Material:SaveJSON(dest) end',
      annotations: ['@param dest JSONValue', '@return boolean'],
    },
    {
      source: '.emmylua/Material.d.lua',
      line: 185,
      kind: 'function',
      owner: 'Material',
      name: 'SaveJSON',
      documentation: '',
      invocation: 'instance',
      declaration: 'Material:SaveJSON(fileName) end',
      annotations: ['@param fileName string', '@return boolean'],
    },
    {
      source: '.emmylua/Material.d.lua',
      line: 189,
      kind: 'function',
      owner: 'Material',
      name: 'LoadJSON',
      documentation: '',
      invocation: 'instance',
      declaration: 'Material:LoadJSON(source) end',
      annotations: ['@param source JSONValue', '@return boolean'],
    },
    {
      source: '.emmylua/Material.d.lua',
      line: 192,
      kind: 'function',
      owner: 'Material',
      name: 'ReleaseShaders',
      documentation: '',
      invocation: 'instance',
      declaration: 'Material:ReleaseShaders() end',
      annotations: ['@return nil'],
    },
    {
      source: '.emmylua/Material.d.lua',
      line: 196,
      kind: 'function',
      owner: 'Material',
      name: 'Clone',
      documentation: '',
      invocation: 'instance',
      declaration: 'Material:Clone(cloneName) end',
      annotations: ['@param cloneName? string', '@return Material'],
    },
    {
      source: '.emmylua/Material.d.lua',
      line: 199,
      kind: 'function',
      owner: 'Material',
      name: 'SortTechniques',
      documentation: '',
      invocation: 'instance',
      declaration: 'Material:SortTechniques() end',
      annotations: ['@return nil'],
    },
    {
      source: '.emmylua/Material.d.lua',
      line: 203,
      kind: 'function',
      owner: 'Material',
      name: 'MarkForAuxView',
      documentation: '',
      invocation: 'instance',
      declaration: 'Material:MarkForAuxView(frameNumber) end',
      annotations: ['@param frameNumber integer', '@return nil'],
    },
    {
      source: '.emmylua/Material.d.lua',
      line: 206,
      kind: 'function',
      owner: 'Material',
      name: 'GetNumTechniques',
      documentation: '',
      invocation: 'instance',
      declaration: 'Material:GetNumTechniques() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/Material.d.lua',
      line: 210,
      kind: 'function',
      owner: 'Material',
      name: 'GetTechnique',
      documentation: '',
      invocation: 'instance',
      declaration: 'Material:GetTechnique(index) end',
      annotations: ['@param index integer', '@return Technique'],
    },
    {
      source: '.emmylua/Material.d.lua',
      line: 213,
      kind: 'function',
      owner: 'Material',
      name: 'GetSurfaceShader',
      documentation: '',
      invocation: 'instance',
      declaration: 'Material:GetSurfaceShader() end',
      annotations: ['@return SurfaceShader'],
    },
    {
      source: '.emmylua/Material.d.lua',
      line: 218,
      kind: 'function',
      owner: 'Material',
      name: 'GetPass',
      documentation: '',
      invocation: 'instance',
      declaration: 'Material:GetPass(index, passName) end',
      annotations: ['@param index integer', '@param passName string', '@return Pass'],
    },
    {
      source: '.emmylua/Material.d.lua',
      line: 222,
      kind: 'function',
      owner: 'Material',
      name: 'GetTexture',
      documentation: '',
      invocation: 'instance',
      declaration: 'Material:GetTexture(unit) end',
      annotations: ['@param unit TextureUnit', '@return Texture'],
    },
    {
      source: '.emmylua/Material.d.lua',
      line: 226,
      kind: 'function',
      owner: 'Material',
      name: 'GetSurfaceTexture',
      documentation: '',
      invocation: 'instance',
      declaration: 'Material:GetSurfaceTexture(sourceName) end',
      annotations: ['@param sourceName string', '@return Texture'],
    },
    {
      source: '.emmylua/Material.d.lua',
      line: 229,
      kind: 'function',
      owner: 'Material',
      name: 'GetVertexShaderDefines',
      documentation: '',
      invocation: 'instance',
      declaration: 'Material:GetVertexShaderDefines() end',
      annotations: ['@return string'],
    },
    {
      source: '.emmylua/Material.d.lua',
      line: 232,
      kind: 'function',
      owner: 'Material',
      name: 'GetPixelShaderDefines',
      documentation: '',
      invocation: 'instance',
      declaration: 'Material:GetPixelShaderDefines() end',
      annotations: ['@return string'],
    },
    {
      source: '.emmylua/Material.d.lua',
      line: 236,
      kind: 'function',
      owner: 'Material',
      name: 'GetShaderParameterAnimation',
      documentation: '',
      invocation: 'instance',
      declaration: 'Material:GetShaderParameterAnimation(name) end',
      annotations: ['@param name string', '@return ValueAnimation'],
    },
    {
      source: '.emmylua/Material.d.lua',
      line: 240,
      kind: 'function',
      owner: 'Material',
      name: 'GetShaderParameterAnimationWrapMode',
      documentation: '',
      invocation: 'instance',
      declaration: 'Material:GetShaderParameterAnimationWrapMode(name) end',
      annotations: ['@param name string', '@return WrapMode'],
    },
    {
      source: '.emmylua/Material.d.lua',
      line: 244,
      kind: 'function',
      owner: 'Material',
      name: 'GetShaderParameterAnimationSpeed',
      documentation: '',
      invocation: 'instance',
      declaration: 'Material:GetShaderParameterAnimationSpeed(name) end',
      annotations: ['@param name string', '@return number'],
    },
    {
      source: '.emmylua/Material.d.lua',
      line: 247,
      kind: 'function',
      owner: 'Material',
      name: 'GetCullMode',
      documentation: '',
      invocation: 'instance',
      declaration: 'Material:GetCullMode() end',
      annotations: ['@return CullMode'],
    },
    {
      source: '.emmylua/Material.d.lua',
      line: 250,
      kind: 'function',
      owner: 'Material',
      name: 'GetShadowCullMode',
      documentation: '',
      invocation: 'instance',
      declaration: 'Material:GetShadowCullMode() end',
      annotations: ['@return CullMode'],
    },
    {
      source: '.emmylua/Material.d.lua',
      line: 253,
      kind: 'function',
      owner: 'Material',
      name: 'GetFillMode',
      documentation: '',
      invocation: 'instance',
      declaration: 'Material:GetFillMode() end',
      annotations: ['@return FillMode'],
    },
    {
      source: '.emmylua/Material.d.lua',
      line: 256,
      kind: 'function',
      owner: 'Material',
      name: 'GetDepthBias',
      documentation: '',
      invocation: 'instance',
      declaration: 'Material:GetDepthBias() end',
      annotations: ['@return BiasParameters'],
    },
    {
      source: '.emmylua/Material.d.lua',
      line: 259,
      kind: 'function',
      owner: 'Material',
      name: 'GetAlphaToCoverage',
      documentation: '',
      invocation: 'instance',
      declaration: 'Material:GetAlphaToCoverage() end',
      annotations: ['@return boolean'],
    },
    {
      source: '.emmylua/Material.d.lua',
      line: 262,
      kind: 'function',
      owner: 'Material',
      name: 'GetLineAntiAlias',
      documentation: '',
      invocation: 'instance',
      declaration: 'Material:GetLineAntiAlias() end',
      annotations: ['@return boolean'],
    },
    {
      source: '.emmylua/Material.d.lua',
      line: 265,
      kind: 'function',
      owner: 'Material',
      name: 'GetRenderOrder',
      documentation: '',
      invocation: 'instance',
      declaration: 'Material:GetRenderOrder() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/Material.d.lua',
      line: 268,
      kind: 'function',
      owner: 'Material',
      name: 'GetOcclusion',
      documentation: '',
      invocation: 'instance',
      declaration: 'Material:GetOcclusion() end',
      annotations: ['@return boolean'],
    },
    {
      source: '.emmylua/Material.d.lua',
      line: 271,
      kind: 'function',
      owner: 'Material',
      name: 'GetSpecular',
      documentation: '',
      invocation: 'instance',
      declaration: 'Material:GetSpecular() end',
      annotations: ['@return boolean'],
    },
    {
      source: '.emmylua/Material.d.lua',
      line: 274,
      kind: 'function',
      owner: 'Material',
      name: 'GetScene',
      documentation: '',
      invocation: 'instance',
      declaration: 'Material:GetScene() end',
      annotations: ['@return Scene'],
    },
  ]
}
