/** @noSelf */
declare module 'maker/internal' {
  interface AnimationBlendWeight {
    animationPath: string
    weight: number
    speed: number
  }
  const AnimationBlendWeight: {
    (path: string, w: number, s?: number): AnimationBlendWeight
    (): AnimationBlendWeight
    /** @noSelf */
    'new'(path: string, w: number, s?: number): AnimationBlendWeight
    /** @noSelf */
    'new'(): AnimationBlendWeight
  }
  interface BlendSpaceBase extends Omit<
    Object,
    'blendSpaceName' | 'GetBlendSpaceName' | 'GetBlendSpaceType'
  > {
    blendSpaceName: string
    GetBlendSpaceName(): string
    GetBlendSpaceType(): string
  }
  const BlendSpaceBase: {}
  interface BlendSpaceResource extends Omit<Resource, 'GetBlendSpace'> {
    GetBlendSpace(): BlendSpaceBase
  }
  const BlendSpaceResource: {}
  interface BlendSpace1D extends Omit<
    BlendSpaceBase,
    'parameterName' | 'GetParameterName' | 'AddPoint' | 'ClearPoints'
  > {
    parameterName: string
    GetParameterName(): string
    AddPoint(value: number, animation: string, speed?: number): LuaMultiReturn<[undefined]>
    ClearPoints(): LuaMultiReturn<[undefined]>
  }
  const BlendSpace1D: {}
  interface BlendSpace2D extends Omit<
    BlendSpaceBase,
    | 'parameterNameX'
    | 'parameterNameY'
    | 'GetParameterNameX'
    | 'GetParameterNameY'
    | 'AddPoint'
    | 'ClearPoints'
    | 'BuildTriangulation'
  > {
    parameterNameX: string
    parameterNameY: string
    GetParameterNameX(): string
    GetParameterNameY(): string
    AddPoint(x: number, y: number, animation: string, speed?: number): LuaMultiReturn<[undefined]>
    ClearPoints(): LuaMultiReturn<[undefined]>
    BuildTriangulation(): LuaMultiReturn<[undefined]>
  }
  const BlendSpace2D: {}
}
