/** @noSelf */
declare module 'maker/internal' {
  interface CustomGeometryVertex {
    position: Vector3
    normal: Vector3
    color: number
    texCoord: Vector2
    tangent: Vector4
  }
  const CustomGeometryVertex: {}
  interface CustomGeometry extends Omit<
    Drawable,
    | 'material'
    | 'numGeometries'
    | 'dynamic'
    | 'useInstanceColor'
    | 'instanceColor'
    | 'useInstanceCustomData'
    | 'instanceCustomData'
    | 'Clear'
    | 'SetNumGeometries'
    | 'SetDynamic'
    | 'BeginGeometry'
    | 'DefineVertex'
    | 'DefineNormal'
    | 'DefineTangent'
    | 'DefineColor'
    | 'DefineTexCoord'
    | 'DefineGeometry'
    | 'GenerateTangents'
    | 'Commit'
    | 'SetMaterial'
    | 'SetMaterial'
    | 'GetNumGeometries'
    | 'GetNumVertices'
    | 'FillModel'
    | 'IsDynamic'
    | 'GetMaterial'
    | 'GetVertex'
    | 'SetInstanceColor'
    | 'GetInstanceColor'
    | 'SetInstanceCustomData'
    | 'GetInstanceCustomData'
  > {
    material: Material
    numGeometries: number
    dynamic: boolean
    useInstanceColor: boolean
    instanceColor: Color
    useInstanceCustomData: boolean
    instanceCustomData: Vector4
    Clear(): LuaMultiReturn<[undefined]>
    SetNumGeometries(num: number): LuaMultiReturn<[undefined]>
    SetDynamic(enable: boolean): LuaMultiReturn<[undefined]>
    BeginGeometry(index: number, type: PrimitiveType): LuaMultiReturn<[undefined]>
    DefineVertex(position: Vector3): LuaMultiReturn<[undefined]>
    DefineNormal(normal: Vector3): LuaMultiReturn<[undefined]>
    DefineTangent(tangent: Vector4): LuaMultiReturn<[undefined]>
    DefineColor(color: Color): LuaMultiReturn<[undefined]>
    DefineTexCoord(texCoord: Vector2): LuaMultiReturn<[undefined]>
    DefineGeometry(
      index: number,
      type: PrimitiveType,
      numVertices: number,
      hasNormals: boolean,
      hasColors: boolean,
      hasTexCoords: boolean,
      hasTangents: boolean,
    ): LuaMultiReturn<[undefined]>
    GenerateTangents(): boolean
    Commit(): LuaMultiReturn<[undefined]>
    SetMaterial(material: Material): LuaMultiReturn<[undefined]>
    SetMaterial(index: number, material: Material): boolean
    GetNumGeometries(): number
    GetNumVertices(index: number): number
    FillModel(model: Model): boolean
    IsDynamic(): boolean
    GetMaterial(index?: number): Material
    GetVertex(geometryIndex: number, vertexNum: number): CustomGeometryVertex
    SetInstanceColor(color: Color): LuaMultiReturn<[undefined]>
    GetInstanceColor(): Color
    SetInstanceCustomData(data: Vector4): LuaMultiReturn<[undefined]>
    GetInstanceCustomData(): Vector4
  }
  const CustomGeometry: {}
}
