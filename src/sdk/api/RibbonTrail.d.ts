/** @noSelf */
declare module 'maker/internal' {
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
    SetMaterial(material: Material): undefined
    SetVertexDistance(length: number): undefined
    SetWidth(width: number): undefined
    SetStartColor(c: Color): undefined
    SetEndColor(c: Color): undefined
    SetStartScale(startScale: number): undefined
    SetEndScale(endScale: number): undefined
    SetTrailType(type: TrailType): undefined
    SetBaseVelocity(baseVelocity: Vector3): undefined
    SetSorted(enable: boolean): undefined
    SetLifetime(time: number): undefined
    SetEmitting(emitting: boolean): undefined
    SetUpdateInvisible(updateInvisible: boolean): undefined
    SetTailColumn(tailColumn: number): undefined
    SetAnimationLodBias(bias: number): undefined
    Commit(): undefined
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
