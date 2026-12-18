import type { MakerApiEntry } from '../MakerApiFacts.ts'
// ---@meta
// --- Auto-generated from Graphics/CustomGeometry
// ---@class CustomGeometryVertex
// ---@field position Vector3
// ---@field normal Vector3
// ---@field color integer
// ---@field texCoord Vector2
// ---@field tangent Vector4
// ---@class CustomGeometry : Drawable
// ---@field material Material
// ---@field numGeometries integer
// ---@field dynamic boolean
// ---@field useInstanceColor boolean Enable the Surface Shader INSTANCE_COLOR input for CustomGeometry.
// ---@field instanceColor Color Surface Shader INSTANCE_COLOR input for CustomGeometry.
// ---@field useInstanceCustomData boolean
// ---@field instanceCustomData Vector4
// ---@return nil
// ---@param num integer
// ---@return nil
// ---@param enable boolean
// ---@return nil
// ---@param index integer
// ---@param type PrimitiveType
// ---@return nil
// --- 绕序约定：三角形正面 = (v1-v0)×(v2-v0) 指向的一侧，正面须朝外，反了会被默认背面剔除。例：(0,0,0)→(0,0,1)→(1,0,0) 正面朝 +Y
// ---@param position Vector3
// ---@return nil
// ---@param normal Vector3
// ---@return nil
// ---@param tangent Vector4
// ---@return nil
// ---@param color Color
// ---@return nil
// ---@param texCoord Vector2
// ---@return nil
// ---@param index integer
// ---@param type PrimitiveType
// ---@param numVertices integer
// ---@param hasNormals boolean
// ---@param hasColors boolean
// ---@param hasTexCoords boolean
// ---@param hasTangents boolean
// ---@return nil
// --- 从已定义的法线 + UV 一键生成切线（等价 Godot generate_tangents / Unity RecalculateTangents）。需法线贴图材质时必须显式调用：Commit() 不会自动生成。
// --- 调用时机在 Define* 之后、Commit() 之前；前置条件是每个顶点都有 DefineNormal + DefineTexCoord。解出的 geometry 上已有切线会被重算覆盖；解不出的 geometry 保留原有切线。缺法线/UV 或没有 TRIANGLE_LIST 几何时返回 false 并打警告，不改动数据。
// ---@return boolean
// ---@return nil
// ---@param material Material
// ---@return nil
// ---@param index integer
// ---@param material Material
// ---@return boolean
// ---@return integer
// ---@param index integer
// ---@return integer
// ---@param model Model
// ---@return boolean
// ---@return boolean
// ---@param index? integer
// ---@return Material
// --- 注意：经本函数写入的字段引擎无法记账（分不清"写过"和"未初始化"）。切线要生效，请走 DefineTangent / GenerateTangents，
// --- 或用 DefineGeometry(..., hasTangents=true) 声明"我自己填"——后者下 Commit() 不会碰这块 geometry 的顶点。
// ---@param geometryIndex integer
// ---@param vertexNum integer
// ---@return CustomGeometryVertex
// --- Surface Shader INSTANCE_COLOR input for CustomGeometry.
// ---@param color Color
// ---@return nil
// --- Surface Shader INSTANCE_COLOR input for CustomGeometry.
// ---@return Color
// --- Surface Shader INSTANCE_CUSTOM data for CustomGeometry.
// ---@param data Vector4
// ---@return nil
// --- Surface Shader INSTANCE_CUSTOM data for CustomGeometry.
// ---@return Vector4
export class SourceFacts {
  private constructor() {}
  public static readonly entries: readonly MakerApiEntry[] = [
    {
      source: '.emmylua/CustomGeometry.d.lua',
      line: 5,
      kind: 'class',
      owner: '',
      name: 'CustomGeometryVertex',
      documentation: '',
      invocation: 'global',
      declaration: 'CustomGeometryVertex',
      annotations: [],
    },
    {
      source: '.emmylua/CustomGeometry.d.lua',
      line: 6,
      kind: 'field',
      owner: 'CustomGeometryVertex',
      name: 'position',
      documentation: '',
      invocation: 'instance',
      declaration: 'position Vector3',
      annotations: [],
    },
    {
      source: '.emmylua/CustomGeometry.d.lua',
      line: 7,
      kind: 'field',
      owner: 'CustomGeometryVertex',
      name: 'normal',
      documentation: '',
      invocation: 'instance',
      declaration: 'normal Vector3',
      annotations: [],
    },
    {
      source: '.emmylua/CustomGeometry.d.lua',
      line: 8,
      kind: 'field',
      owner: 'CustomGeometryVertex',
      name: 'color',
      documentation: '',
      invocation: 'instance',
      declaration: 'color integer',
      annotations: [],
    },
    {
      source: '.emmylua/CustomGeometry.d.lua',
      line: 9,
      kind: 'field',
      owner: 'CustomGeometryVertex',
      name: 'texCoord',
      documentation: '',
      invocation: 'instance',
      declaration: 'texCoord Vector2',
      annotations: [],
    },
    {
      source: '.emmylua/CustomGeometry.d.lua',
      line: 10,
      kind: 'field',
      owner: 'CustomGeometryVertex',
      name: 'tangent',
      documentation: '',
      invocation: 'instance',
      declaration: 'tangent Vector4',
      annotations: [],
    },
    {
      source: '.emmylua/CustomGeometry.d.lua',
      line: 11,
      kind: 'value',
      owner: '',
      name: 'CustomGeometryVertex',
      documentation: '',
      invocation: 'global',
      declaration: 'CustomGeometryVertex = {}',
      annotations: [],
    },
    {
      source: '.emmylua/CustomGeometry.d.lua',
      line: 14,
      kind: 'class',
      owner: '',
      name: 'CustomGeometry',
      documentation: '',
      invocation: 'global',
      declaration: 'CustomGeometry : Drawable',
      annotations: [],
    },
    {
      source: '.emmylua/CustomGeometry.d.lua',
      line: 15,
      kind: 'field',
      owner: 'CustomGeometry',
      name: 'material',
      documentation: '',
      invocation: 'instance',
      declaration: 'material Material',
      annotations: [],
    },
    {
      source: '.emmylua/CustomGeometry.d.lua',
      line: 16,
      kind: 'field',
      owner: 'CustomGeometry',
      name: 'numGeometries',
      documentation: '',
      invocation: 'instance',
      declaration: 'numGeometries integer',
      annotations: [],
    },
    {
      source: '.emmylua/CustomGeometry.d.lua',
      line: 17,
      kind: 'field',
      owner: 'CustomGeometry',
      name: 'dynamic',
      documentation: '',
      invocation: 'instance',
      declaration: 'dynamic boolean',
      annotations: [],
    },
    {
      source: '.emmylua/CustomGeometry.d.lua',
      line: 18,
      kind: 'field',
      owner: 'CustomGeometry',
      name: 'useInstanceColor',
      documentation: '',
      invocation: 'instance',
      declaration:
        'useInstanceColor boolean Enable the Surface Shader INSTANCE_COLOR input for CustomGeometry.',
      annotations: [],
    },
    {
      source: '.emmylua/CustomGeometry.d.lua',
      line: 19,
      kind: 'field',
      owner: 'CustomGeometry',
      name: 'instanceColor',
      documentation: '',
      invocation: 'instance',
      declaration: 'instanceColor Color Surface Shader INSTANCE_COLOR input for CustomGeometry.',
      annotations: [],
    },
    {
      source: '.emmylua/CustomGeometry.d.lua',
      line: 20,
      kind: 'field',
      owner: 'CustomGeometry',
      name: 'useInstanceCustomData',
      documentation: '',
      invocation: 'instance',
      declaration: 'useInstanceCustomData boolean',
      annotations: [],
    },
    {
      source: '.emmylua/CustomGeometry.d.lua',
      line: 21,
      kind: 'field',
      owner: 'CustomGeometry',
      name: 'instanceCustomData',
      documentation: '',
      invocation: 'instance',
      declaration: 'instanceCustomData Vector4',
      annotations: [],
    },
    {
      source: '.emmylua/CustomGeometry.d.lua',
      line: 22,
      kind: 'value',
      owner: '',
      name: 'CustomGeometry',
      documentation: '',
      invocation: 'global',
      declaration: 'CustomGeometry = {}',
      annotations: [],
    },
    {
      source: '.emmylua/CustomGeometry.d.lua',
      line: 25,
      kind: 'function',
      owner: 'CustomGeometry',
      name: 'Clear',
      documentation: '',
      invocation: 'instance',
      declaration: 'CustomGeometry:Clear() end',
      annotations: ['@return nil'],
    },
    {
      source: '.emmylua/CustomGeometry.d.lua',
      line: 29,
      kind: 'function',
      owner: 'CustomGeometry',
      name: 'SetNumGeometries',
      documentation: '',
      invocation: 'instance',
      declaration: 'CustomGeometry:SetNumGeometries(num) end',
      annotations: ['@param num integer', '@return nil'],
    },
    {
      source: '.emmylua/CustomGeometry.d.lua',
      line: 33,
      kind: 'function',
      owner: 'CustomGeometry',
      name: 'SetDynamic',
      documentation: '',
      invocation: 'instance',
      declaration: 'CustomGeometry:SetDynamic(enable) end',
      annotations: ['@param enable boolean', '@return nil'],
    },
    {
      source: '.emmylua/CustomGeometry.d.lua',
      line: 38,
      kind: 'function',
      owner: 'CustomGeometry',
      name: 'BeginGeometry',
      documentation: '',
      invocation: 'instance',
      declaration: 'CustomGeometry:BeginGeometry(index, type) end',
      annotations: ['@param index integer', '@param type PrimitiveType', '@return nil'],
    },
    {
      source: '.emmylua/CustomGeometry.d.lua',
      line: 43,
      kind: 'function',
      owner: 'CustomGeometry',
      name: 'DefineVertex',
      documentation:
        '绕序约定：三角形正面 = (v1-v0)×(v2-v0) 指向的一侧，正面须朝外，反了会被默认背面剔除。例：(0,0,0)→(0,0,1)→(1,0,0) 正面朝 +Y',
      invocation: 'instance',
      declaration: 'CustomGeometry:DefineVertex(position) end',
      annotations: ['@param position Vector3', '@return nil'],
    },
    {
      source: '.emmylua/CustomGeometry.d.lua',
      line: 47,
      kind: 'function',
      owner: 'CustomGeometry',
      name: 'DefineNormal',
      documentation: '',
      invocation: 'instance',
      declaration: 'CustomGeometry:DefineNormal(normal) end',
      annotations: ['@param normal Vector3', '@return nil'],
    },
    {
      source: '.emmylua/CustomGeometry.d.lua',
      line: 51,
      kind: 'function',
      owner: 'CustomGeometry',
      name: 'DefineTangent',
      documentation: '',
      invocation: 'instance',
      declaration: 'CustomGeometry:DefineTangent(tangent) end',
      annotations: ['@param tangent Vector4', '@return nil'],
    },
    {
      source: '.emmylua/CustomGeometry.d.lua',
      line: 55,
      kind: 'function',
      owner: 'CustomGeometry',
      name: 'DefineColor',
      documentation: '',
      invocation: 'instance',
      declaration: 'CustomGeometry:DefineColor(color) end',
      annotations: ['@param color Color', '@return nil'],
    },
    {
      source: '.emmylua/CustomGeometry.d.lua',
      line: 59,
      kind: 'function',
      owner: 'CustomGeometry',
      name: 'DefineTexCoord',
      documentation: '',
      invocation: 'instance',
      declaration: 'CustomGeometry:DefineTexCoord(texCoord) end',
      annotations: ['@param texCoord Vector2', '@return nil'],
    },
    {
      source: '.emmylua/CustomGeometry.d.lua',
      line: 69,
      kind: 'function',
      owner: 'CustomGeometry',
      name: 'DefineGeometry',
      documentation: '',
      invocation: 'instance',
      declaration:
        'CustomGeometry:DefineGeometry(index, type, numVertices, hasNormals, hasColors, hasTexCoords, hasTangents) end',
      annotations: [
        '@param index integer',
        '@param type PrimitiveType',
        '@param numVertices integer',
        '@param hasNormals boolean',
        '@param hasColors boolean',
        '@param hasTexCoords boolean',
        '@param hasTangents boolean',
        '@return nil',
      ],
    },
    {
      source: '.emmylua/CustomGeometry.d.lua',
      line: 74,
      kind: 'function',
      owner: 'CustomGeometry',
      name: 'GenerateTangents',
      documentation:
        '从已定义的法线 + UV 一键生成切线（等价 Godot generate_tangents / Unity RecalculateTangents）。需法线贴图材质时必须显式调用：Commit() 不会自动生成。\n调用时机在 Define* 之后、Commit() 之前；前置条件是每个顶点都有 DefineNormal + DefineTexCoord。解出的 geometry 上已有切线会被重算覆盖；解不出的 geometry 保留原有切线。缺法线/UV 或没有 TRIANGLE_LIST 几何时返回 false 并打警告，不改动数据。',
      invocation: 'instance',
      declaration: 'CustomGeometry:GenerateTangents() end',
      annotations: ['@return boolean'],
    },
    {
      source: '.emmylua/CustomGeometry.d.lua',
      line: 77,
      kind: 'function',
      owner: 'CustomGeometry',
      name: 'Commit',
      documentation: '',
      invocation: 'instance',
      declaration: 'CustomGeometry:Commit() end',
      annotations: ['@return nil'],
    },
    {
      source: '.emmylua/CustomGeometry.d.lua',
      line: 81,
      kind: 'function',
      owner: 'CustomGeometry',
      name: 'SetMaterial',
      documentation: '',
      invocation: 'instance',
      declaration: 'CustomGeometry:SetMaterial(material) end',
      annotations: ['@param material Material', '@return nil'],
    },
    {
      source: '.emmylua/CustomGeometry.d.lua',
      line: 86,
      kind: 'function',
      owner: 'CustomGeometry',
      name: 'SetMaterial',
      documentation: '',
      invocation: 'instance',
      declaration: 'CustomGeometry:SetMaterial(index, material) end',
      annotations: ['@param index integer', '@param material Material', '@return boolean'],
    },
    {
      source: '.emmylua/CustomGeometry.d.lua',
      line: 89,
      kind: 'function',
      owner: 'CustomGeometry',
      name: 'GetNumGeometries',
      documentation: '',
      invocation: 'instance',
      declaration: 'CustomGeometry:GetNumGeometries() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/CustomGeometry.d.lua',
      line: 93,
      kind: 'function',
      owner: 'CustomGeometry',
      name: 'GetNumVertices',
      documentation: '',
      invocation: 'instance',
      declaration: 'CustomGeometry:GetNumVertices(index) end',
      annotations: ['@param index integer', '@return integer'],
    },
    {
      source: '.emmylua/CustomGeometry.d.lua',
      line: 97,
      kind: 'function',
      owner: 'CustomGeometry',
      name: 'FillModel',
      documentation: '',
      invocation: 'instance',
      declaration: 'CustomGeometry:FillModel(model) end',
      annotations: ['@param model Model', '@return boolean'],
    },
    {
      source: '.emmylua/CustomGeometry.d.lua',
      line: 100,
      kind: 'function',
      owner: 'CustomGeometry',
      name: 'IsDynamic',
      documentation: '',
      invocation: 'instance',
      declaration: 'CustomGeometry:IsDynamic() end',
      annotations: ['@return boolean'],
    },
    {
      source: '.emmylua/CustomGeometry.d.lua',
      line: 104,
      kind: 'function',
      owner: 'CustomGeometry',
      name: 'GetMaterial',
      documentation: '',
      invocation: 'instance',
      declaration: 'CustomGeometry:GetMaterial(index) end',
      annotations: ['@param index? integer', '@return Material'],
    },
    {
      source: '.emmylua/CustomGeometry.d.lua',
      line: 111,
      kind: 'function',
      owner: 'CustomGeometry',
      name: 'GetVertex',
      documentation:
        '注意：经本函数写入的字段引擎无法记账（分不清"写过"和"未初始化"）。切线要生效，请走 DefineTangent / GenerateTangents，\n或用 DefineGeometry(..., hasTangents=true) 声明"我自己填"——后者下 Commit() 不会碰这块 geometry 的顶点。',
      invocation: 'instance',
      declaration: 'CustomGeometry:GetVertex(geometryIndex, vertexNum) end',
      annotations: [
        '@param geometryIndex integer',
        '@param vertexNum integer',
        '@return CustomGeometryVertex',
      ],
    },
    {
      source: '.emmylua/CustomGeometry.d.lua',
      line: 116,
      kind: 'function',
      owner: 'CustomGeometry',
      name: 'SetInstanceColor',
      documentation: 'Surface Shader INSTANCE_COLOR input for CustomGeometry.',
      invocation: 'instance',
      declaration: 'CustomGeometry:SetInstanceColor(color) end',
      annotations: ['@param color Color', '@return nil'],
    },
    {
      source: '.emmylua/CustomGeometry.d.lua',
      line: 120,
      kind: 'function',
      owner: 'CustomGeometry',
      name: 'GetInstanceColor',
      documentation: 'Surface Shader INSTANCE_COLOR input for CustomGeometry.',
      invocation: 'instance',
      declaration: 'CustomGeometry:GetInstanceColor() end',
      annotations: ['@return Color'],
    },
    {
      source: '.emmylua/CustomGeometry.d.lua',
      line: 125,
      kind: 'function',
      owner: 'CustomGeometry',
      name: 'SetInstanceCustomData',
      documentation: 'Surface Shader INSTANCE_CUSTOM data for CustomGeometry.',
      invocation: 'instance',
      declaration: 'CustomGeometry:SetInstanceCustomData(data) end',
      annotations: ['@param data Vector4', '@return nil'],
    },
    {
      source: '.emmylua/CustomGeometry.d.lua',
      line: 129,
      kind: 'function',
      owner: 'CustomGeometry',
      name: 'GetInstanceCustomData',
      documentation: 'Surface Shader INSTANCE_CUSTOM data for CustomGeometry.',
      invocation: 'instance',
      declaration: 'CustomGeometry:GetInstanceCustomData() end',
      annotations: ['@return Vector4'],
    },
  ]
}
