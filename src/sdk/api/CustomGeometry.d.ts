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
    /** Enable the Surface Shader INSTANCE_COLOR input for CustomGeometry. */
    useInstanceColor: boolean
    /** Surface Shader INSTANCE_COLOR input for CustomGeometry. */
    instanceColor: Color
    useInstanceCustomData: boolean
    instanceCustomData: Vector4
    Clear(): LuaMultiReturn<[undefined]>
    SetNumGeometries(num: number): LuaMultiReturn<[undefined]>
    SetDynamic(enable: boolean): LuaMultiReturn<[undefined]>
    BeginGeometry(index: number, type: PrimitiveType): LuaMultiReturn<[undefined]>
    /** 绕序约定：三角形正面 = (v1-v0)×(v2-v0) 指向的一侧，正面须朝外，反了会被默认背面剔除。例：(0,0,0)→(0,0,1)→(1,0,0) 正面朝 +Y */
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
    /**
     * 从已定义的法线 + UV 一键生成切线（等价 Godot generate_tangents / Unity RecalculateTangents）。需法线贴图材质时必须显式调用：Commit() 不会自动生成。
     * 调用时机在 Define* 之后、Commit() 之前；前置条件是每个顶点都有 DefineNormal + DefineTexCoord。解出的 geometry 上已有切线会被重算覆盖；解不出的 geometry 保留原有切线。缺法线/UV 或没有 TRIANGLE_LIST 几何时返回 false 并打警告，不改动数据。
     */
    GenerateTangents(): boolean
    Commit(): LuaMultiReturn<[undefined]>
    SetMaterial(material: Material): LuaMultiReturn<[undefined]>
    SetMaterial(index: number, material: Material): boolean
    GetNumGeometries(): number
    GetNumVertices(index: number): number
    FillModel(model: Model): boolean
    IsDynamic(): boolean
    GetMaterial(index?: number): Material
    /**
     * 注意：经本函数写入的字段引擎无法记账（分不清"写过"和"未初始化"）。切线要生效，请走 DefineTangent / GenerateTangents，
     * 或用 DefineGeometry(..., hasTangents=true) 声明"我自己填"——后者下 Commit() 不会碰这块 geometry 的顶点。
     */
    GetVertex(geometryIndex: number, vertexNum: number): CustomGeometryVertex
    /** Surface Shader INSTANCE_COLOR input for CustomGeometry. */
    SetInstanceColor(color: Color): LuaMultiReturn<[undefined]>
    /** Surface Shader INSTANCE_COLOR input for CustomGeometry. */
    GetInstanceColor(): Color
    /** Surface Shader INSTANCE_CUSTOM data for CustomGeometry. */
    SetInstanceCustomData(data: Vector4): LuaMultiReturn<[undefined]>
    /** Surface Shader INSTANCE_CUSTOM data for CustomGeometry. */
    GetInstanceCustomData(): Vector4
  }
  const CustomGeometry: {}
}
