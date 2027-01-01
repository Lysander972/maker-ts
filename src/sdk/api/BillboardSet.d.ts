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
    SetMaterial(material: Material): LuaMultiReturn<[undefined]>
    SetNumBillboards(num: number): LuaMultiReturn<[undefined]>
    SetRelative(enable: boolean): LuaMultiReturn<[undefined]>
    SetScaled(enable: boolean): LuaMultiReturn<[undefined]>
    SetSorted(enable: boolean): LuaMultiReturn<[undefined]>
    SetFixedScreenSize(enable: boolean): LuaMultiReturn<[undefined]>
    SetFaceCameraMode(mode: FaceCameraMode): LuaMultiReturn<[undefined]>
    SetMinAngle(angle: number): LuaMultiReturn<[undefined]>
    SetAnimationLodBias(bias: number): LuaMultiReturn<[undefined]>
    Commit(): LuaMultiReturn<[undefined]>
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
