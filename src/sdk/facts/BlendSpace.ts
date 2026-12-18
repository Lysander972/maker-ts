import type { MakerApiEntry } from '../MakerApiFacts.ts'
// ---@meta
// --- Auto-generated from Animation/BlendSpace
// ---@class AnimationBlendWeight
// ---@overload fun(path: string, w: number, s?: number): AnimationBlendWeight
// ---@overload fun(): AnimationBlendWeight
// ---@field animationPath string
// ---@field weight number
// ---@field speed number
// ---@overload fun(self: AnimationBlendWeight, path: string, w: number, s?: number): AnimationBlendWeight
// ---@overload fun(path: string, w: number, s?: number): AnimationBlendWeight
// ---@return AnimationBlendWeight
// ---@class BlendSpaceBase : Object
// ---@field blendSpaceName string
// ---@return string
// ---@return string
// ---@class BlendSpaceResource : Resource
// ---@return BlendSpaceBase
// ---@class BlendSpace1D : BlendSpaceBase
// ---@field parameterName string
// ---@return string
// ---@param value number
// ---@param animation string
// ---@param speed? number
// ---@return nil
// ---@return nil
// ---@class BlendSpace2D : BlendSpaceBase
// ---@field parameterNameX string
// ---@field parameterNameY string
// ---@return string
// ---@return string
// ---@param x number
// ---@param y number
// ---@param animation string
// ---@param speed? number
// ---@return nil
// ---@return nil
// ---@return nil
export class SourceFacts {
  private constructor() {}
  public static readonly entries: readonly MakerApiEntry[] = [
    {
      source: '.emmylua/BlendSpace.d.lua',
      line: 5,
      kind: 'class',
      owner: '',
      name: 'AnimationBlendWeight',
      documentation: '',
      invocation: 'global',
      declaration: 'AnimationBlendWeight',
      annotations: [],
    },
    {
      source: '.emmylua/BlendSpace.d.lua',
      line: 8,
      kind: 'field',
      owner: 'AnimationBlendWeight',
      name: 'animationPath',
      documentation: '',
      invocation: 'instance',
      declaration: 'animationPath string',
      annotations: [],
    },
    {
      source: '.emmylua/BlendSpace.d.lua',
      line: 9,
      kind: 'field',
      owner: 'AnimationBlendWeight',
      name: 'weight',
      documentation: '',
      invocation: 'instance',
      declaration: 'weight number',
      annotations: [],
    },
    {
      source: '.emmylua/BlendSpace.d.lua',
      line: 10,
      kind: 'field',
      owner: 'AnimationBlendWeight',
      name: 'speed',
      documentation: '',
      invocation: 'instance',
      declaration: 'speed number',
      annotations: [],
    },
    {
      source: '.emmylua/BlendSpace.d.lua',
      line: 11,
      kind: 'value',
      owner: '',
      name: 'AnimationBlendWeight',
      documentation: '',
      invocation: 'global',
      declaration: 'AnimationBlendWeight = {}',
      annotations: [
        '@overload fun(path: string, w: number, s?: number): AnimationBlendWeight',
        '@overload fun(): AnimationBlendWeight',
      ],
    },
    {
      source: '.emmylua/BlendSpace.d.lua',
      line: 16,
      kind: 'function',
      owner: 'AnimationBlendWeight',
      name: 'new',
      documentation: '',
      invocation: 'static',
      declaration: 'AnimationBlendWeight.new() end',
      annotations: [
        '@overload fun(self: AnimationBlendWeight, path: string, w: number, s?: number): AnimationBlendWeight',
        '@overload fun(path: string, w: number, s?: number): AnimationBlendWeight',
        '@return AnimationBlendWeight',
      ],
    },
    {
      source: '.emmylua/BlendSpace.d.lua',
      line: 19,
      kind: 'class',
      owner: '',
      name: 'BlendSpaceBase',
      documentation: '',
      invocation: 'global',
      declaration: 'BlendSpaceBase : Object',
      annotations: [],
    },
    {
      source: '.emmylua/BlendSpace.d.lua',
      line: 20,
      kind: 'field',
      owner: 'BlendSpaceBase',
      name: 'blendSpaceName',
      documentation: '',
      invocation: 'instance',
      declaration: 'blendSpaceName string',
      annotations: [],
    },
    {
      source: '.emmylua/BlendSpace.d.lua',
      line: 21,
      kind: 'value',
      owner: '',
      name: 'BlendSpaceBase',
      documentation: '',
      invocation: 'global',
      declaration: 'BlendSpaceBase = {}',
      annotations: [],
    },
    {
      source: '.emmylua/BlendSpace.d.lua',
      line: 24,
      kind: 'function',
      owner: 'BlendSpaceBase',
      name: 'GetBlendSpaceName',
      documentation: '',
      invocation: 'instance',
      declaration: 'BlendSpaceBase:GetBlendSpaceName() end',
      annotations: ['@return string'],
    },
    {
      source: '.emmylua/BlendSpace.d.lua',
      line: 27,
      kind: 'function',
      owner: 'BlendSpaceBase',
      name: 'GetBlendSpaceType',
      documentation: '',
      invocation: 'instance',
      declaration: 'BlendSpaceBase:GetBlendSpaceType() end',
      annotations: ['@return string'],
    },
    {
      source: '.emmylua/BlendSpace.d.lua',
      line: 30,
      kind: 'class',
      owner: '',
      name: 'BlendSpaceResource',
      documentation: '',
      invocation: 'global',
      declaration: 'BlendSpaceResource : Resource',
      annotations: [],
    },
    {
      source: '.emmylua/BlendSpace.d.lua',
      line: 31,
      kind: 'value',
      owner: '',
      name: 'BlendSpaceResource',
      documentation: '',
      invocation: 'global',
      declaration: 'BlendSpaceResource = {}',
      annotations: [],
    },
    {
      source: '.emmylua/BlendSpace.d.lua',
      line: 34,
      kind: 'function',
      owner: 'BlendSpaceResource',
      name: 'GetBlendSpace',
      documentation: '',
      invocation: 'instance',
      declaration: 'BlendSpaceResource:GetBlendSpace() end',
      annotations: ['@return BlendSpaceBase'],
    },
    {
      source: '.emmylua/BlendSpace.d.lua',
      line: 37,
      kind: 'class',
      owner: '',
      name: 'BlendSpace1D',
      documentation: '',
      invocation: 'global',
      declaration: 'BlendSpace1D : BlendSpaceBase',
      annotations: [],
    },
    {
      source: '.emmylua/BlendSpace.d.lua',
      line: 38,
      kind: 'field',
      owner: 'BlendSpace1D',
      name: 'parameterName',
      documentation: '',
      invocation: 'instance',
      declaration: 'parameterName string',
      annotations: [],
    },
    {
      source: '.emmylua/BlendSpace.d.lua',
      line: 39,
      kind: 'value',
      owner: '',
      name: 'BlendSpace1D',
      documentation: '',
      invocation: 'global',
      declaration: 'BlendSpace1D = {}',
      annotations: [],
    },
    {
      source: '.emmylua/BlendSpace.d.lua',
      line: 42,
      kind: 'function',
      owner: 'BlendSpace1D',
      name: 'GetParameterName',
      documentation: '',
      invocation: 'instance',
      declaration: 'BlendSpace1D:GetParameterName() end',
      annotations: ['@return string'],
    },
    {
      source: '.emmylua/BlendSpace.d.lua',
      line: 48,
      kind: 'function',
      owner: 'BlendSpace1D',
      name: 'AddPoint',
      documentation: '',
      invocation: 'instance',
      declaration: 'BlendSpace1D:AddPoint(value, animation, speed) end',
      annotations: [
        '@param value number',
        '@param animation string',
        '@param speed? number',
        '@return nil',
      ],
    },
    {
      source: '.emmylua/BlendSpace.d.lua',
      line: 51,
      kind: 'function',
      owner: 'BlendSpace1D',
      name: 'ClearPoints',
      documentation: '',
      invocation: 'instance',
      declaration: 'BlendSpace1D:ClearPoints() end',
      annotations: ['@return nil'],
    },
    {
      source: '.emmylua/BlendSpace.d.lua',
      line: 54,
      kind: 'class',
      owner: '',
      name: 'BlendSpace2D',
      documentation: '',
      invocation: 'global',
      declaration: 'BlendSpace2D : BlendSpaceBase',
      annotations: [],
    },
    {
      source: '.emmylua/BlendSpace.d.lua',
      line: 55,
      kind: 'field',
      owner: 'BlendSpace2D',
      name: 'parameterNameX',
      documentation: '',
      invocation: 'instance',
      declaration: 'parameterNameX string',
      annotations: [],
    },
    {
      source: '.emmylua/BlendSpace.d.lua',
      line: 56,
      kind: 'field',
      owner: 'BlendSpace2D',
      name: 'parameterNameY',
      documentation: '',
      invocation: 'instance',
      declaration: 'parameterNameY string',
      annotations: [],
    },
    {
      source: '.emmylua/BlendSpace.d.lua',
      line: 57,
      kind: 'value',
      owner: '',
      name: 'BlendSpace2D',
      documentation: '',
      invocation: 'global',
      declaration: 'BlendSpace2D = {}',
      annotations: [],
    },
    {
      source: '.emmylua/BlendSpace.d.lua',
      line: 60,
      kind: 'function',
      owner: 'BlendSpace2D',
      name: 'GetParameterNameX',
      documentation: '',
      invocation: 'instance',
      declaration: 'BlendSpace2D:GetParameterNameX() end',
      annotations: ['@return string'],
    },
    {
      source: '.emmylua/BlendSpace.d.lua',
      line: 63,
      kind: 'function',
      owner: 'BlendSpace2D',
      name: 'GetParameterNameY',
      documentation: '',
      invocation: 'instance',
      declaration: 'BlendSpace2D:GetParameterNameY() end',
      annotations: ['@return string'],
    },
    {
      source: '.emmylua/BlendSpace.d.lua',
      line: 70,
      kind: 'function',
      owner: 'BlendSpace2D',
      name: 'AddPoint',
      documentation: '',
      invocation: 'instance',
      declaration: 'BlendSpace2D:AddPoint(x, y, animation, speed) end',
      annotations: [
        '@param x number',
        '@param y number',
        '@param animation string',
        '@param speed? number',
        '@return nil',
      ],
    },
    {
      source: '.emmylua/BlendSpace.d.lua',
      line: 73,
      kind: 'function',
      owner: 'BlendSpace2D',
      name: 'ClearPoints',
      documentation: '',
      invocation: 'instance',
      declaration: 'BlendSpace2D:ClearPoints() end',
      annotations: ['@return nil'],
    },
    {
      source: '.emmylua/BlendSpace.d.lua',
      line: 76,
      kind: 'function',
      owner: 'BlendSpace2D',
      name: 'BuildTriangulation',
      documentation: '',
      invocation: 'instance',
      declaration: 'BlendSpace2D:BuildTriangulation() end',
      annotations: ['@return nil'],
    },
  ]
}
