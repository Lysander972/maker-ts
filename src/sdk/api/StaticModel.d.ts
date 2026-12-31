/** @noSelf */
declare module 'maker/internal' {
  interface StaticModel extends Omit<
    Drawable,
    | 'model'
    | 'material'
    | 'boundingBox'
    | 'numGeometries'
    | 'occlusionLodLevel'
    | 'useInstanceColor'
    | 'instanceColor'
    | 'useInstanceCustomData'
    | 'instanceCustomData'
    | 'SetModel'
    | 'SetMaterial'
    | 'SetMaterial'
    | 'SetOcclusionLodLevel'
    | 'ApplyMaterialList'
    | 'GetModel'
    | 'GetNumGeometries'
    | 'GetMaterial'
    | 'GetMaterial'
    | 'GetOcclusionLodLevel'
    | 'IsInside'
    | 'IsInsideLocal'
    | 'SetInstanceColor'
    | 'GetInstanceColor'
    | 'SetInstanceCustomData'
    | 'GetInstanceCustomData'
  > {
    model: Model
    material: Material
    boundingBox: BoundingBox
    numGeometries: number
    occlusionLodLevel: number
    useInstanceColor: boolean
    instanceColor: Color
    useInstanceCustomData: boolean
    instanceCustomData: Vector4
    SetModel(model: Model): undefined
    SetMaterial(material: Material): undefined
    SetMaterial(index: number, material: Material): boolean
    SetOcclusionLodLevel(level: number): undefined
    ApplyMaterialList(fileName?: string): undefined
    GetModel(): Model
    GetNumGeometries(): number
    GetMaterial(): Material
    GetMaterial(index: number): Material
    GetOcclusionLodLevel(): number
    IsInside(point: Vector3): boolean
    IsInsideLocal(point: Vector3): boolean
    SetInstanceColor(color: Color): undefined
    GetInstanceColor(): Color
    SetInstanceCustomData(data: Vector4): undefined
    GetInstanceCustomData(): Vector4
  }
  const StaticModel: {}
}
