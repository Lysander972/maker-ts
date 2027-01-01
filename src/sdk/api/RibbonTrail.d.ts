/** @noSelf */
declare module 'maker/internal' {
  /** TrailType enum values */
  type TrailType = number
  const TT_FACE_CAMERA: TrailType
  const TT_BONE: TrailType
  interface RibbonTrail extends Omit<
    Drawable,
    | 'material'
    | 'vertexDistance'
    | 'width'
    | 'startColor'
    | 'endColor'
    | 'startScale'
    | 'endScale'
    | 'trailType'
    | 'baseVelocity'
    | 'sorted'
    | 'lifetime'
    | 'tailColumn'
    | 'emitting'
    | 'updateInvisible'
    | 'animationLodBias'
    | 'SetMaterial'
    | 'SetVertexDistance'
    | 'SetWidth'
    | 'SetStartColor'
    | 'SetEndColor'
    | 'SetStartScale'
    | 'SetEndScale'
    | 'SetTrailType'
    | 'SetBaseVelocity'
    | 'SetSorted'
    | 'SetLifetime'
    | 'SetEmitting'
    | 'SetUpdateInvisible'
    | 'SetTailColumn'
    | 'SetAnimationLodBias'
    | 'Commit'
    | 'GetMaterial'
    | 'GetVertexDistance'
    | 'GetWidth'
    | 'GetStartColor'
    | 'GetEndColor'
    | 'GetStartScale'
    | 'GetEndScale'
    | 'GetTrailType'
    | 'GetBaseVelocity'
    | 'IsSorted'
    | 'GetLifetime'
    | 'GetTailColumn'
    | 'IsEmitting'
    | 'GetUpdateInvisible'
    | 'GetAnimationLodBias'
  > {
    material: Material
    vertexDistance: number
    width: number
    startColor: Color
    endColor: Color
    startScale: number
    endScale: number
    trailType: TrailType
    baseVelocity: Vector3
    sorted: boolean
    lifetime: number
    tailColumn: number
    emitting: boolean
    updateInvisible: boolean
    animationLodBias: number
    SetMaterial(material: Material): LuaMultiReturn<[undefined]>
    SetVertexDistance(length: number): LuaMultiReturn<[undefined]>
    SetWidth(width: number): LuaMultiReturn<[undefined]>
    SetStartColor(c: Color): LuaMultiReturn<[undefined]>
    SetEndColor(c: Color): LuaMultiReturn<[undefined]>
    SetStartScale(startScale: number): LuaMultiReturn<[undefined]>
    SetEndScale(endScale: number): LuaMultiReturn<[undefined]>
    SetTrailType(type: TrailType): LuaMultiReturn<[undefined]>
    SetBaseVelocity(baseVelocity: Vector3): LuaMultiReturn<[undefined]>
    SetSorted(enable: boolean): LuaMultiReturn<[undefined]>
    SetLifetime(time: number): LuaMultiReturn<[undefined]>
    SetEmitting(emitting: boolean): LuaMultiReturn<[undefined]>
    SetUpdateInvisible(updateInvisible: boolean): LuaMultiReturn<[undefined]>
    SetTailColumn(tailColumn: number): LuaMultiReturn<[undefined]>
    SetAnimationLodBias(bias: number): LuaMultiReturn<[undefined]>
    Commit(): LuaMultiReturn<[undefined]>
    GetMaterial(): Material
    GetVertexDistance(): number
    GetWidth(): number
    GetStartColor(): Color
    GetEndColor(): Color
    GetStartScale(): number
    GetEndScale(): number
    GetTrailType(): TrailType
    GetBaseVelocity(): Vector3
    IsSorted(): boolean
    GetLifetime(): number
    GetTailColumn(): number
    IsEmitting(): boolean
    GetUpdateInvisible(): boolean
    GetAnimationLodBias(): number
  }
  const RibbonTrail: {}
}
