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
    /** Enable the Surface Shader INSTANCE_COLOR input for StaticModel and AnimatedModel. */
    useInstanceColor: boolean
    /** Surface Shader INSTANCE_COLOR input for StaticModel and AnimatedModel. */
    instanceColor: Color
    /** Surface Shader INSTANCE_CUSTOM data for direct instances of StaticModel. */
    useInstanceCustomData: boolean
    /** Surface Shader INSTANCE_CUSTOM data for direct instances of StaticModel. */
    instanceCustomData: Vector4
    SetModel(model: Model): LuaMultiReturn<[undefined]>
    SetMaterial(material: Material): LuaMultiReturn<[undefined]>
    SetMaterial(index: number, material: Material): boolean
    SetOcclusionLodLevel(level: number): LuaMultiReturn<[undefined]>
    ApplyMaterialList(fileName?: string): LuaMultiReturn<[undefined]>
    GetModel(): Model
    GetNumGeometries(): number
    GetMaterial(): Material
    GetMaterial(index: number): Material
    GetOcclusionLodLevel(): number
    IsInside(point: Vector3): boolean
    IsInsideLocal(point: Vector3): boolean
    /** Surface Shader INSTANCE_COLOR input for StaticModel and AnimatedModel. */
    SetInstanceColor(color: Color): LuaMultiReturn<[undefined]>
    /** Surface Shader INSTANCE_COLOR input for StaticModel and AnimatedModel. */
    GetInstanceColor(): Color
    /** Surface Shader INSTANCE_CUSTOM data for direct instances of StaticModel. */
    SetInstanceCustomData(data: Vector4): LuaMultiReturn<[undefined]>
    /** Surface Shader INSTANCE_CUSTOM data for direct instances of StaticModel. */
    GetInstanceCustomData(): Vector4
  }
  const StaticModel: {}
}
