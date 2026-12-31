/** @noSelf */
declare module 'maker/internal' {
  interface Billboard {
    position: Vector3
    size: Vector2
    uv: Rect
    color: Color
    rotation: number
    anchor: Vector2
    enabled: boolean
  }
  const Billboard: {}
  interface BillboardSet extends Omit<
    Drawable,
    | 'material'
    | 'numBillboards'
    | 'relative'
    | 'scaled'
    | 'sorted'
    | 'fixedScreenSize'
    | 'faceCameraMode'
    | 'minAngle'
    | 'animationLodBias'
    | 'SetMaterial'
    | 'SetNumBillboards'
    | 'SetRelative'
    | 'SetScaled'
    | 'SetSorted'
    | 'SetFixedScreenSize'
    | 'SetFaceCameraMode'
    | 'SetMinAngle'
    | 'SetAnimationLodBias'
    | 'Commit'
    | 'GetMaterial'
    | 'GetNumBillboards'
    | 'GetBillboard'
    | 'IsRelative'
    | 'IsScaled'
    | 'IsSorted'
    | 'IsFixedScreenSize'
    | 'GetFaceCameraMode'
    | 'GetMinAngle'
    | 'GetAnimationLodBias'
  > {
    material: Material
    numBillboards: number
    relative: boolean
    scaled: boolean
    sorted: boolean
    fixedScreenSize: boolean
    faceCameraMode: FaceCameraMode
    minAngle: number
    animationLodBias: number
    SetMaterial(material: Material): undefined
    SetNumBillboards(num: number): undefined
    SetRelative(enable: boolean): undefined
    SetScaled(enable: boolean): undefined
    SetSorted(enable: boolean): undefined
    SetFixedScreenSize(enable: boolean): undefined
    SetFaceCameraMode(mode: FaceCameraMode): undefined
    SetMinAngle(angle: number): undefined
    SetAnimationLodBias(bias: number): undefined
    Commit(): undefined
    GetMaterial(): Material
    GetNumBillboards(): number
    GetBillboard(index: number): Billboard
    IsRelative(): boolean
    IsScaled(): boolean
    IsSorted(): boolean
    IsFixedScreenSize(): boolean
    GetFaceCameraMode(): FaceCameraMode
    GetMinAngle(): number
    GetAnimationLodBias(): number
  }
  const BillboardSet: {}
}
