import type { MakerApiEntry } from '../MakerApiFacts.ts'
// ---@meta
// --- Auto-generated from Core/Variant
// --- VariantType enum values
// ---@alias VariantType integer
// ---@type VariantType
// ---@type VariantType
// ---@type VariantType
// ---@type VariantType
// ---@type VariantType
// ---@type VariantType
// ---@type VariantType
// ---@type VariantType
// ---@type VariantType
// ---@type VariantType
// ---@type VariantType
// ---@type VariantType
// ---@type VariantType
// ---@type VariantType
// ---@type VariantType
// ---@type VariantType
// ---@type VariantType
// ---@type VariantType
// ---@type VariantType
// ---@type VariantType
// ---@type VariantType
// ---@type VariantType
// ---@type VariantType
// ---@type VariantType
// ---@type VariantType
// ---@type VariantType
// ---@type VariantType
// ---@type VariantType
// ---@type VariantType
// ---@type VariantType
// ---@type VariantType
// ---@class ResourceRef
// ---@overload fun(type: StringHash|string): ResourceRef
// ---@overload fun(type: StringHash|string, name: string): ResourceRef
// ---@overload fun(type: string, name: string): ResourceRef
// ---@overload fun(rhs: ResourceRef): ResourceRef
// ---@overload fun(): ResourceRef
// ---@field type StringHash|string
// ---@field name string
// ---@operator eq(ResourceRef): boolean
// ---@overload fun(self: ResourceRef, type: StringHash|string): ResourceRef
// ---@overload fun(type: StringHash|string): ResourceRef
// ---@overload fun(self: ResourceRef, type: StringHash|string, name: string): ResourceRef
// ---@overload fun(type: StringHash|string, name: string): ResourceRef
// ---@overload fun(self: ResourceRef, type: string, name: string): ResourceRef
// ---@overload fun(type: string, name: string): ResourceRef
// ---@overload fun(self: ResourceRef, rhs: ResourceRef): ResourceRef
// ---@overload fun(rhs: ResourceRef): ResourceRef
// ---@return ResourceRef
// ---@class ResourceRefList
// ---@overload fun(type: StringHash|string): ResourceRefList
// ---@overload fun(): ResourceRefList
// ---@field type StringHash|string
// ---@operator eq(ResourceRefList): boolean
// ---@overload fun(self: ResourceRefList, type: StringHash|string): ResourceRefList
// ---@overload fun(type: StringHash|string): ResourceRefList
// ---@return ResourceRefList
// ---@class Variant
// ---@overload fun(value: boolean): Variant
// ---@overload fun(value: number): Variant
// ---@overload fun(value: string): Variant
// ---@overload fun(value: Vector2): Variant
// ---@overload fun(value: Vector3): Variant
// ---@overload fun(value: Vector4): Variant
// ---@overload fun(value: Quaternion): Variant
// ---@overload fun(value: Color): Variant
// ---@overload fun(value: IntRect): Variant
// ---@overload fun(value: IntVector2): Variant
// ---@overload fun(value: IntVector3): Variant
// ---@overload fun(value: any): Variant
// ---@overload fun(value: VariantInput): Variant
// ---@overload fun(type: string, value: string): Variant
// ---@overload fun(type: VariantType, value: string): Variant
// ---@overload fun(): Variant
// ---@field type VariantType
// ---@field typeName string
// ---@field zero boolean
// ---@field empty boolean
// ---@operator eq(Variant): boolean
// ---@field GetPtr __union_func__type_str__ret_RefCountedT
// ---@overload fun(value: boolean): Variant
// ---@overload fun(value: number): Variant
// ---@overload fun(value: string): Variant
// ---@overload fun(value: Vector2): Variant
// ---@overload fun(value: Vector3): Variant
// ---@overload fun(value: Vector4): Variant
// ---@overload fun(value: Quaternion): Variant
// ---@overload fun(value: Color): Variant
// ---@overload fun(value: IntRect): Variant
// ---@overload fun(value: IntVector2): Variant
// ---@overload fun(value: IntVector3): Variant
// ---@overload fun(value: any): Variant
// ---@overload fun(self: Variant, value: VariantInput): Variant
// ---@overload fun(value: VariantInput): Variant
// ---@overload fun(self: Variant, type: string, value: string): Variant
// ---@overload fun(type: string, value: string): Variant
// ---@overload fun(self: Variant, type: VariantType, value: string): Variant
// ---@overload fun(type: VariantType, value: string): Variant
// ---@return Variant
// ---@param type string
// ---@return nil
// ---@return nil
// ---@param rhs VariantInput
// ---@return nil
// ---@param type? string
// ---@return any
// ---@return integer
// ---@return integer
// ---@return integer
// ---@return integer
// ---@return StringHash|string
// ---@return boolean
// ---@return number
// ---@return number
// ---@return Vector2
// ---@return Vector3
// ---@return Vector4
// ---@return Quaternion
// ---@return Color
// ---@return string
// ---@return number[]
// ---@return VectorBuffer
// ---@param type string
// ---@return any
// ---@return ResourceRef
// ---@return ResourceRefList
// ---@return Variant[]
// ---@return VariantMap
// ---@return string[]
// ---@return Rect
// ---@return IntRect
// ---@return IntVector2
// ---@return IntVector3
// ---@return Matrix3
// ---@return Matrix3x4
// ---@return Matrix4
// ---@return VariantType
// ---@return string
// ---@return string
// ---@return boolean
// ---@return boolean
// ---@class VariantMap
// ---@overload fun(): VariantMap
// ---@return VariantMap
// ---@param type string
// ---@return nil
export class SourceFacts {
  private constructor() {}
  public static readonly entries: readonly MakerApiEntry[] = [
    {
      source: '.emmylua/Variant.d.lua',
      line: 6,
      kind: 'alias',
      owner: '',
      name: 'VariantType',
      documentation: 'VariantType enum values',
      invocation: 'global',
      declaration: 'VariantType integer',
      annotations: [],
    },
    {
      source: '.emmylua/Variant.d.lua',
      line: 9,
      kind: 'value',
      owner: '',
      name: 'VAR_NONE',
      documentation: '',
      invocation: 'global',
      declaration: 'VAR_NONE = 0',
      annotations: ['@type VariantType'],
    },
    {
      source: '.emmylua/Variant.d.lua',
      line: 11,
      kind: 'value',
      owner: '',
      name: 'VAR_INT',
      documentation: '',
      invocation: 'global',
      declaration: 'VAR_INT = VAR_INT',
      annotations: ['@type VariantType'],
    },
    {
      source: '.emmylua/Variant.d.lua',
      line: 13,
      kind: 'value',
      owner: '',
      name: 'VAR_BOOL',
      documentation: '',
      invocation: 'global',
      declaration: 'VAR_BOOL = VAR_BOOL',
      annotations: ['@type VariantType'],
    },
    {
      source: '.emmylua/Variant.d.lua',
      line: 15,
      kind: 'value',
      owner: '',
      name: 'VAR_FLOAT',
      documentation: '',
      invocation: 'global',
      declaration: 'VAR_FLOAT = VAR_FLOAT',
      annotations: ['@type VariantType'],
    },
    {
      source: '.emmylua/Variant.d.lua',
      line: 17,
      kind: 'value',
      owner: '',
      name: 'VAR_VECTOR2',
      documentation: '',
      invocation: 'global',
      declaration: 'VAR_VECTOR2 = VAR_VECTOR2',
      annotations: ['@type VariantType'],
    },
    {
      source: '.emmylua/Variant.d.lua',
      line: 19,
      kind: 'value',
      owner: '',
      name: 'VAR_VECTOR3',
      documentation: '',
      invocation: 'global',
      declaration: 'VAR_VECTOR3 = VAR_VECTOR3',
      annotations: ['@type VariantType'],
    },
    {
      source: '.emmylua/Variant.d.lua',
      line: 21,
      kind: 'value',
      owner: '',
      name: 'VAR_VECTOR4',
      documentation: '',
      invocation: 'global',
      declaration: 'VAR_VECTOR4 = VAR_VECTOR4',
      annotations: ['@type VariantType'],
    },
    {
      source: '.emmylua/Variant.d.lua',
      line: 23,
      kind: 'value',
      owner: '',
      name: 'VAR_QUATERNION',
      documentation: '',
      invocation: 'global',
      declaration: 'VAR_QUATERNION = VAR_QUATERNION',
      annotations: ['@type VariantType'],
    },
    {
      source: '.emmylua/Variant.d.lua',
      line: 25,
      kind: 'value',
      owner: '',
      name: 'VAR_COLOR',
      documentation: '',
      invocation: 'global',
      declaration: 'VAR_COLOR = VAR_COLOR',
      annotations: ['@type VariantType'],
    },
    {
      source: '.emmylua/Variant.d.lua',
      line: 27,
      kind: 'value',
      owner: '',
      name: 'VAR_STRING',
      documentation: '',
      invocation: 'global',
      declaration: 'VAR_STRING = VAR_STRING',
      annotations: ['@type VariantType'],
    },
    {
      source: '.emmylua/Variant.d.lua',
      line: 29,
      kind: 'value',
      owner: '',
      name: 'VAR_BUFFER',
      documentation: '',
      invocation: 'global',
      declaration: 'VAR_BUFFER = VAR_BUFFER',
      annotations: ['@type VariantType'],
    },
    {
      source: '.emmylua/Variant.d.lua',
      line: 31,
      kind: 'value',
      owner: '',
      name: 'VAR_VOIDPTR',
      documentation: '',
      invocation: 'global',
      declaration: 'VAR_VOIDPTR = VAR_VOIDPTR',
      annotations: ['@type VariantType'],
    },
    {
      source: '.emmylua/Variant.d.lua',
      line: 33,
      kind: 'value',
      owner: '',
      name: 'VAR_RESOURCEREF',
      documentation: '',
      invocation: 'global',
      declaration: 'VAR_RESOURCEREF = VAR_RESOURCEREF',
      annotations: ['@type VariantType'],
    },
    {
      source: '.emmylua/Variant.d.lua',
      line: 35,
      kind: 'value',
      owner: '',
      name: 'VAR_RESOURCEREFLIST',
      documentation: '',
      invocation: 'global',
      declaration: 'VAR_RESOURCEREFLIST = VAR_RESOURCEREFLIST',
      annotations: ['@type VariantType'],
    },
    {
      source: '.emmylua/Variant.d.lua',
      line: 37,
      kind: 'value',
      owner: '',
      name: 'VAR_VARIANTVECTOR',
      documentation: '',
      invocation: 'global',
      declaration: 'VAR_VARIANTVECTOR = VAR_VARIANTVECTOR',
      annotations: ['@type VariantType'],
    },
    {
      source: '.emmylua/Variant.d.lua',
      line: 39,
      kind: 'value',
      owner: '',
      name: 'VAR_VARIANTMAP',
      documentation: '',
      invocation: 'global',
      declaration: 'VAR_VARIANTMAP = VAR_VARIANTMAP',
      annotations: ['@type VariantType'],
    },
    {
      source: '.emmylua/Variant.d.lua',
      line: 41,
      kind: 'value',
      owner: '',
      name: 'VAR_INTRECT',
      documentation: '',
      invocation: 'global',
      declaration: 'VAR_INTRECT = VAR_INTRECT',
      annotations: ['@type VariantType'],
    },
    {
      source: '.emmylua/Variant.d.lua',
      line: 43,
      kind: 'value',
      owner: '',
      name: 'VAR_INTVECTOR2',
      documentation: '',
      invocation: 'global',
      declaration: 'VAR_INTVECTOR2 = VAR_INTVECTOR2',
      annotations: ['@type VariantType'],
    },
    {
      source: '.emmylua/Variant.d.lua',
      line: 45,
      kind: 'value',
      owner: '',
      name: 'VAR_PTR',
      documentation: '',
      invocation: 'global',
      declaration: 'VAR_PTR = VAR_PTR',
      annotations: ['@type VariantType'],
    },
    {
      source: '.emmylua/Variant.d.lua',
      line: 47,
      kind: 'value',
      owner: '',
      name: 'VAR_MATRIX3',
      documentation: '',
      invocation: 'global',
      declaration: 'VAR_MATRIX3 = VAR_MATRIX3',
      annotations: ['@type VariantType'],
    },
    {
      source: '.emmylua/Variant.d.lua',
      line: 49,
      kind: 'value',
      owner: '',
      name: 'VAR_MATRIX3X4',
      documentation: '',
      invocation: 'global',
      declaration: 'VAR_MATRIX3X4 = VAR_MATRIX3X4',
      annotations: ['@type VariantType'],
    },
    {
      source: '.emmylua/Variant.d.lua',
      line: 51,
      kind: 'value',
      owner: '',
      name: 'VAR_MATRIX4',
      documentation: '',
      invocation: 'global',
      declaration: 'VAR_MATRIX4 = VAR_MATRIX4',
      annotations: ['@type VariantType'],
    },
    {
      source: '.emmylua/Variant.d.lua',
      line: 53,
      kind: 'value',
      owner: '',
      name: 'VAR_DOUBLE',
      documentation: '',
      invocation: 'global',
      declaration: 'VAR_DOUBLE = VAR_DOUBLE',
      annotations: ['@type VariantType'],
    },
    {
      source: '.emmylua/Variant.d.lua',
      line: 55,
      kind: 'value',
      owner: '',
      name: 'VAR_STRINGVECTOR',
      documentation: '',
      invocation: 'global',
      declaration: 'VAR_STRINGVECTOR = VAR_STRINGVECTOR',
      annotations: ['@type VariantType'],
    },
    {
      source: '.emmylua/Variant.d.lua',
      line: 57,
      kind: 'value',
      owner: '',
      name: 'VAR_RECT',
      documentation: '',
      invocation: 'global',
      declaration: 'VAR_RECT = VAR_RECT',
      annotations: ['@type VariantType'],
    },
    {
      source: '.emmylua/Variant.d.lua',
      line: 59,
      kind: 'value',
      owner: '',
      name: 'VAR_INTVECTOR3',
      documentation: '',
      invocation: 'global',
      declaration: 'VAR_INTVECTOR3 = VAR_INTVECTOR3',
      annotations: ['@type VariantType'],
    },
    {
      source: '.emmylua/Variant.d.lua',
      line: 61,
      kind: 'value',
      owner: '',
      name: 'VAR_INT64',
      documentation: '',
      invocation: 'global',
      declaration: 'VAR_INT64 = VAR_INT64',
      annotations: ['@type VariantType'],
    },
    {
      source: '.emmylua/Variant.d.lua',
      line: 63,
      kind: 'value',
      owner: '',
      name: 'VAR_CUSTOM_HEAP',
      documentation: '',
      invocation: 'global',
      declaration: 'VAR_CUSTOM_HEAP = VAR_CUSTOM_HEAP',
      annotations: ['@type VariantType'],
    },
    {
      source: '.emmylua/Variant.d.lua',
      line: 65,
      kind: 'value',
      owner: '',
      name: 'VAR_CUSTOM_STACK',
      documentation: '',
      invocation: 'global',
      declaration: 'VAR_CUSTOM_STACK = VAR_CUSTOM_STACK',
      annotations: ['@type VariantType'],
    },
    {
      source: '.emmylua/Variant.d.lua',
      line: 67,
      kind: 'value',
      owner: '',
      name: 'VAR_STRINGVARIANTMAP',
      documentation: '',
      invocation: 'global',
      declaration: 'VAR_STRINGVARIANTMAP = VAR_STRINGVARIANTMAP',
      annotations: ['@type VariantType'],
    },
    {
      source: '.emmylua/Variant.d.lua',
      line: 69,
      kind: 'value',
      owner: '',
      name: 'MAX_VAR_TYPES',
      documentation: '',
      invocation: 'global',
      declaration: 'MAX_VAR_TYPES = MAX_VAR_TYPES',
      annotations: ['@type VariantType'],
    },
    {
      source: '.emmylua/Variant.d.lua',
      line: 71,
      kind: 'class',
      owner: '',
      name: 'ResourceRef',
      documentation: '',
      invocation: 'global',
      declaration: 'ResourceRef',
      annotations: [],
    },
    {
      source: '.emmylua/Variant.d.lua',
      line: 77,
      kind: 'field',
      owner: 'ResourceRef',
      name: 'type',
      documentation: '',
      invocation: 'instance',
      declaration: 'type StringHash|string',
      annotations: [],
    },
    {
      source: '.emmylua/Variant.d.lua',
      line: 78,
      kind: 'field',
      owner: 'ResourceRef',
      name: 'name',
      documentation: '',
      invocation: 'instance',
      declaration: 'name string',
      annotations: [],
    },
    {
      source: '.emmylua/Variant.d.lua',
      line: 79,
      kind: 'operator',
      owner: 'ResourceRef',
      name: 'eq(ResourceRef)',
      documentation: '',
      invocation: 'instance',
      declaration: 'eq(ResourceRef): boolean',
      annotations: [],
    },
    {
      source: '.emmylua/Variant.d.lua',
      line: 80,
      kind: 'value',
      owner: '',
      name: 'ResourceRef',
      documentation: '',
      invocation: 'global',
      declaration: 'ResourceRef = {}',
      annotations: [
        '@overload fun(type: StringHash|string): ResourceRef',
        '@overload fun(type: StringHash|string, name: string): ResourceRef',
        '@overload fun(type: string, name: string): ResourceRef',
        '@overload fun(rhs: ResourceRef): ResourceRef',
        '@overload fun(): ResourceRef',
      ],
    },
    {
      source: '.emmylua/Variant.d.lua',
      line: 91,
      kind: 'function',
      owner: 'ResourceRef',
      name: 'new',
      documentation: '',
      invocation: 'static',
      declaration: 'ResourceRef.new() end',
      annotations: [
        '@overload fun(self: ResourceRef, type: StringHash|string): ResourceRef',
        '@overload fun(type: StringHash|string): ResourceRef',
        '@overload fun(self: ResourceRef, type: StringHash|string, name: string): ResourceRef',
        '@overload fun(type: StringHash|string, name: string): ResourceRef',
        '@overload fun(self: ResourceRef, type: string, name: string): ResourceRef',
        '@overload fun(type: string, name: string): ResourceRef',
        '@overload fun(self: ResourceRef, rhs: ResourceRef): ResourceRef',
        '@overload fun(rhs: ResourceRef): ResourceRef',
        '@return ResourceRef',
      ],
    },
    {
      source: '.emmylua/Variant.d.lua',
      line: 94,
      kind: 'class',
      owner: '',
      name: 'ResourceRefList',
      documentation: '',
      invocation: 'global',
      declaration: 'ResourceRefList',
      annotations: [],
    },
    {
      source: '.emmylua/Variant.d.lua',
      line: 97,
      kind: 'field',
      owner: 'ResourceRefList',
      name: 'type',
      documentation: '',
      invocation: 'instance',
      declaration: 'type StringHash|string',
      annotations: [],
    },
    {
      source: '.emmylua/Variant.d.lua',
      line: 98,
      kind: 'operator',
      owner: 'ResourceRefList',
      name: 'eq(ResourceRefList)',
      documentation: '',
      invocation: 'instance',
      declaration: 'eq(ResourceRefList): boolean',
      annotations: [],
    },
    {
      source: '.emmylua/Variant.d.lua',
      line: 99,
      kind: 'value',
      owner: '',
      name: 'ResourceRefList',
      documentation: '',
      invocation: 'global',
      declaration: 'ResourceRefList = {}',
      annotations: [
        '@overload fun(type: StringHash|string): ResourceRefList',
        '@overload fun(): ResourceRefList',
      ],
    },
    {
      source: '.emmylua/Variant.d.lua',
      line: 104,
      kind: 'function',
      owner: 'ResourceRefList',
      name: 'new',
      documentation: '',
      invocation: 'static',
      declaration: 'ResourceRefList.new() end',
      annotations: [
        '@overload fun(self: ResourceRefList, type: StringHash|string): ResourceRefList',
        '@overload fun(type: StringHash|string): ResourceRefList',
        '@return ResourceRefList',
      ],
    },
    {
      source: '.emmylua/Variant.d.lua',
      line: 107,
      kind: 'class',
      owner: '',
      name: 'Variant',
      documentation: '',
      invocation: 'global',
      declaration: 'Variant',
      annotations: [],
    },
    {
      source: '.emmylua/Variant.d.lua',
      line: 124,
      kind: 'field',
      owner: 'Variant',
      name: 'type',
      documentation: '',
      invocation: 'instance',
      declaration: 'type VariantType',
      annotations: [],
    },
    {
      source: '.emmylua/Variant.d.lua',
      line: 125,
      kind: 'field',
      owner: 'Variant',
      name: 'typeName',
      documentation: '',
      invocation: 'instance',
      declaration: 'typeName string',
      annotations: [],
    },
    {
      source: '.emmylua/Variant.d.lua',
      line: 126,
      kind: 'field',
      owner: 'Variant',
      name: 'zero',
      documentation: '',
      invocation: 'instance',
      declaration: 'zero boolean',
      annotations: [],
    },
    {
      source: '.emmylua/Variant.d.lua',
      line: 127,
      kind: 'field',
      owner: 'Variant',
      name: 'empty',
      documentation: '',
      invocation: 'instance',
      declaration: 'empty boolean',
      annotations: [],
    },
    {
      source: '.emmylua/Variant.d.lua',
      line: 128,
      kind: 'operator',
      owner: 'Variant',
      name: 'eq(Variant)',
      documentation: '',
      invocation: 'instance',
      declaration: 'eq(Variant): boolean',
      annotations: [],
    },
    {
      source: '.emmylua/Variant.d.lua',
      line: 129,
      kind: 'field',
      owner: 'Variant',
      name: 'GetPtr',
      documentation: '',
      invocation: 'instance',
      declaration: 'GetPtr __union_func__type_str__ret_RefCountedT',
      annotations: [],
    },
    {
      source: '.emmylua/Variant.d.lua',
      line: 130,
      kind: 'value',
      owner: '',
      name: 'Variant',
      documentation: '',
      invocation: 'global',
      declaration: 'Variant = {}',
      annotations: [
        '@overload fun(value: boolean): Variant',
        '@overload fun(value: number): Variant',
        '@overload fun(value: string): Variant',
        '@overload fun(value: Vector2): Variant',
        '@overload fun(value: Vector3): Variant',
        '@overload fun(value: Vector4): Variant',
        '@overload fun(value: Quaternion): Variant',
        '@overload fun(value: Color): Variant',
        '@overload fun(value: IntRect): Variant',
        '@overload fun(value: IntVector2): Variant',
        '@overload fun(value: IntVector3): Variant',
        '@overload fun(value: any): Variant',
        '@overload fun(value: VariantInput): Variant',
        '@overload fun(type: string, value: string): Variant',
        '@overload fun(type: VariantType, value: string): Variant',
        '@overload fun(): Variant',
      ],
    },
    {
      source: '.emmylua/Variant.d.lua',
      line: 151,
      kind: 'function',
      owner: 'Variant',
      name: 'new',
      documentation: '',
      invocation: 'static',
      declaration: 'Variant.new() end',
      annotations: [
        '@overload fun(value: boolean): Variant',
        '@overload fun(value: number): Variant',
        '@overload fun(value: string): Variant',
        '@overload fun(value: Vector2): Variant',
        '@overload fun(value: Vector3): Variant',
        '@overload fun(value: Vector4): Variant',
        '@overload fun(value: Quaternion): Variant',
        '@overload fun(value: Color): Variant',
        '@overload fun(value: IntRect): Variant',
        '@overload fun(value: IntVector2): Variant',
        '@overload fun(value: IntVector3): Variant',
        '@overload fun(value: any): Variant',
        '@overload fun(self: Variant, value: VariantInput): Variant',
        '@overload fun(value: VariantInput): Variant',
        '@overload fun(self: Variant, type: string, value: string): Variant',
        '@overload fun(type: string, value: string): Variant',
        '@overload fun(self: Variant, type: VariantType, value: string): Variant',
        '@overload fun(type: VariantType, value: string): Variant',
        '@return Variant',
      ],
    },
    {
      source: '.emmylua/Variant.d.lua',
      line: 155,
      kind: 'function',
      owner: 'Variant',
      name: '_Setup',
      documentation: '',
      invocation: 'instance',
      declaration: 'Variant:_Setup(type) end',
      annotations: ['@param type string', '@return nil'],
    },
    {
      source: '.emmylua/Variant.d.lua',
      line: 158,
      kind: 'function',
      owner: 'Variant',
      name: 'Clear',
      documentation: '',
      invocation: 'instance',
      declaration: 'Variant:Clear() end',
      annotations: ['@return nil'],
    },
    {
      source: '.emmylua/Variant.d.lua',
      line: 162,
      kind: 'function',
      owner: 'Variant',
      name: 'Set',
      documentation: '',
      invocation: 'instance',
      declaration: 'Variant:Set(rhs) end',
      annotations: ['@param rhs VariantInput', '@return nil'],
    },
    {
      source: '.emmylua/Variant.d.lua',
      line: 166,
      kind: 'function',
      owner: 'Variant',
      name: 'Get',
      documentation: '',
      invocation: 'instance',
      declaration: 'Variant:Get(type) end',
      annotations: ['@param type? string', '@return any'],
    },
    {
      source: '.emmylua/Variant.d.lua',
      line: 169,
      kind: 'function',
      owner: 'Variant',
      name: 'GetInt',
      documentation: '',
      invocation: 'instance',
      declaration: 'Variant:GetInt() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/Variant.d.lua',
      line: 172,
      kind: 'function',
      owner: 'Variant',
      name: 'GetUInt',
      documentation: '',
      invocation: 'instance',
      declaration: 'Variant:GetUInt() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/Variant.d.lua',
      line: 175,
      kind: 'function',
      owner: 'Variant',
      name: 'GetInt64',
      documentation: '',
      invocation: 'instance',
      declaration: 'Variant:GetInt64() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/Variant.d.lua',
      line: 178,
      kind: 'function',
      owner: 'Variant',
      name: 'GetUInt64',
      documentation: '',
      invocation: 'instance',
      declaration: 'Variant:GetUInt64() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/Variant.d.lua',
      line: 181,
      kind: 'function',
      owner: 'Variant',
      name: 'GetStringHash',
      documentation: '',
      invocation: 'instance',
      declaration: 'Variant:GetStringHash() end',
      annotations: ['@return StringHash|string'],
    },
    {
      source: '.emmylua/Variant.d.lua',
      line: 184,
      kind: 'function',
      owner: 'Variant',
      name: 'GetBool',
      documentation: '',
      invocation: 'instance',
      declaration: 'Variant:GetBool() end',
      annotations: ['@return boolean'],
    },
    {
      source: '.emmylua/Variant.d.lua',
      line: 187,
      kind: 'function',
      owner: 'Variant',
      name: 'GetFloat',
      documentation: '',
      invocation: 'instance',
      declaration: 'Variant:GetFloat() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/Variant.d.lua',
      line: 190,
      kind: 'function',
      owner: 'Variant',
      name: 'GetDouble',
      documentation: '',
      invocation: 'instance',
      declaration: 'Variant:GetDouble() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/Variant.d.lua',
      line: 193,
      kind: 'function',
      owner: 'Variant',
      name: 'GetVector2',
      documentation: '',
      invocation: 'instance',
      declaration: 'Variant:GetVector2() end',
      annotations: ['@return Vector2'],
    },
    {
      source: '.emmylua/Variant.d.lua',
      line: 196,
      kind: 'function',
      owner: 'Variant',
      name: 'GetVector3',
      documentation: '',
      invocation: 'instance',
      declaration: 'Variant:GetVector3() end',
      annotations: ['@return Vector3'],
    },
    {
      source: '.emmylua/Variant.d.lua',
      line: 199,
      kind: 'function',
      owner: 'Variant',
      name: 'GetVector4',
      documentation: '',
      invocation: 'instance',
      declaration: 'Variant:GetVector4() end',
      annotations: ['@return Vector4'],
    },
    {
      source: '.emmylua/Variant.d.lua',
      line: 202,
      kind: 'function',
      owner: 'Variant',
      name: 'GetQuaternion',
      documentation: '',
      invocation: 'instance',
      declaration: 'Variant:GetQuaternion() end',
      annotations: ['@return Quaternion'],
    },
    {
      source: '.emmylua/Variant.d.lua',
      line: 205,
      kind: 'function',
      owner: 'Variant',
      name: 'GetColor',
      documentation: '',
      invocation: 'instance',
      declaration: 'Variant:GetColor() end',
      annotations: ['@return Color'],
    },
    {
      source: '.emmylua/Variant.d.lua',
      line: 208,
      kind: 'function',
      owner: 'Variant',
      name: 'GetString',
      documentation: '',
      invocation: 'instance',
      declaration: 'Variant:GetString() end',
      annotations: ['@return string'],
    },
    {
      source: '.emmylua/Variant.d.lua',
      line: 211,
      kind: 'function',
      owner: 'Variant',
      name: 'GetRawBuffer',
      documentation: '',
      invocation: 'instance',
      declaration: 'Variant:GetRawBuffer() end',
      annotations: ['@return number[]'],
    },
    {
      source: '.emmylua/Variant.d.lua',
      line: 214,
      kind: 'function',
      owner: 'Variant',
      name: 'GetBuffer',
      documentation: '',
      invocation: 'instance',
      declaration: 'Variant:GetBuffer() end',
      annotations: ['@return VectorBuffer'],
    },
    {
      source: '.emmylua/Variant.d.lua',
      line: 218,
      kind: 'function',
      owner: 'Variant',
      name: 'GetVoidPtr',
      documentation: '',
      invocation: 'instance',
      declaration: 'Variant:GetVoidPtr(type) end',
      annotations: ['@param type string', '@return any'],
    },
    {
      source: '.emmylua/Variant.d.lua',
      line: 221,
      kind: 'function',
      owner: 'Variant',
      name: 'GetResourceRef',
      documentation: '',
      invocation: 'instance',
      declaration: 'Variant:GetResourceRef() end',
      annotations: ['@return ResourceRef'],
    },
    {
      source: '.emmylua/Variant.d.lua',
      line: 224,
      kind: 'function',
      owner: 'Variant',
      name: 'GetResourceRefList',
      documentation: '',
      invocation: 'instance',
      declaration: 'Variant:GetResourceRefList() end',
      annotations: ['@return ResourceRefList'],
    },
    {
      source: '.emmylua/Variant.d.lua',
      line: 227,
      kind: 'function',
      owner: 'Variant',
      name: 'GetVariantVector',
      documentation: '',
      invocation: 'instance',
      declaration: 'Variant:GetVariantVector() end',
      annotations: ['@return Variant[]'],
    },
    {
      source: '.emmylua/Variant.d.lua',
      line: 230,
      kind: 'function',
      owner: 'Variant',
      name: 'GetVariantMap',
      documentation: '',
      invocation: 'instance',
      declaration: 'Variant:GetVariantMap() end',
      annotations: ['@return VariantMap'],
    },
    {
      source: '.emmylua/Variant.d.lua',
      line: 233,
      kind: 'function',
      owner: 'Variant',
      name: 'GetStringVector',
      documentation: '',
      invocation: 'instance',
      declaration: 'Variant:GetStringVector() end',
      annotations: ['@return string[]'],
    },
    {
      source: '.emmylua/Variant.d.lua',
      line: 236,
      kind: 'function',
      owner: 'Variant',
      name: 'GetRect',
      documentation: '',
      invocation: 'instance',
      declaration: 'Variant:GetRect() end',
      annotations: ['@return Rect'],
    },
    {
      source: '.emmylua/Variant.d.lua',
      line: 239,
      kind: 'function',
      owner: 'Variant',
      name: 'GetIntRect',
      documentation: '',
      invocation: 'instance',
      declaration: 'Variant:GetIntRect() end',
      annotations: ['@return IntRect'],
    },
    {
      source: '.emmylua/Variant.d.lua',
      line: 242,
      kind: 'function',
      owner: 'Variant',
      name: 'GetIntVector2',
      documentation: '',
      invocation: 'instance',
      declaration: 'Variant:GetIntVector2() end',
      annotations: ['@return IntVector2'],
    },
    {
      source: '.emmylua/Variant.d.lua',
      line: 245,
      kind: 'function',
      owner: 'Variant',
      name: 'GetIntVector3',
      documentation: '',
      invocation: 'instance',
      declaration: 'Variant:GetIntVector3() end',
      annotations: ['@return IntVector3'],
    },
    {
      source: '.emmylua/Variant.d.lua',
      line: 248,
      kind: 'function',
      owner: 'Variant',
      name: 'GetMatrix3',
      documentation: '',
      invocation: 'instance',
      declaration: 'Variant:GetMatrix3() end',
      annotations: ['@return Matrix3'],
    },
    {
      source: '.emmylua/Variant.d.lua',
      line: 251,
      kind: 'function',
      owner: 'Variant',
      name: 'GetMatrix3x4',
      documentation: '',
      invocation: 'instance',
      declaration: 'Variant:GetMatrix3x4() end',
      annotations: ['@return Matrix3x4'],
    },
    {
      source: '.emmylua/Variant.d.lua',
      line: 254,
      kind: 'function',
      owner: 'Variant',
      name: 'GetMatrix4',
      documentation: '',
      invocation: 'instance',
      declaration: 'Variant:GetMatrix4() end',
      annotations: ['@return Matrix4'],
    },
    {
      source: '.emmylua/Variant.d.lua',
      line: 257,
      kind: 'function',
      owner: 'Variant',
      name: 'GetType',
      documentation: '',
      invocation: 'instance',
      declaration: 'Variant:GetType() end',
      annotations: ['@return VariantType'],
    },
    {
      source: '.emmylua/Variant.d.lua',
      line: 260,
      kind: 'function',
      owner: 'Variant',
      name: 'GetTypeName',
      documentation: '',
      invocation: 'instance',
      declaration: 'Variant:GetTypeName() end',
      annotations: ['@return string'],
    },
    {
      source: '.emmylua/Variant.d.lua',
      line: 263,
      kind: 'function',
      owner: 'Variant',
      name: 'ToString',
      documentation: '',
      invocation: 'instance',
      declaration: 'Variant:ToString() end',
      annotations: ['@return string'],
    },
    {
      source: '.emmylua/Variant.d.lua',
      line: 266,
      kind: 'function',
      owner: 'Variant',
      name: 'IsZero',
      documentation: '',
      invocation: 'instance',
      declaration: 'Variant:IsZero() end',
      annotations: ['@return boolean'],
    },
    {
      source: '.emmylua/Variant.d.lua',
      line: 269,
      kind: 'function',
      owner: 'Variant',
      name: 'IsEmpty',
      documentation: '',
      invocation: 'instance',
      declaration: 'Variant:IsEmpty() end',
      annotations: ['@return boolean'],
    },
    {
      source: '.emmylua/Variant.d.lua',
      line: 272,
      kind: 'class',
      owner: '',
      name: 'VariantMap',
      documentation: '',
      invocation: 'global',
      declaration: 'VariantMap',
      annotations: [],
    },
    {
      source: '.emmylua/Variant.d.lua',
      line: 274,
      kind: 'value',
      owner: '',
      name: 'VariantMap',
      documentation: '',
      invocation: 'global',
      declaration: 'VariantMap = {}',
      annotations: ['@overload fun(): VariantMap'],
    },
    {
      source: '.emmylua/Variant.d.lua',
      line: 277,
      kind: 'function',
      owner: 'VariantMap',
      name: 'new',
      documentation: '',
      invocation: 'static',
      declaration: 'VariantMap.new() end',
      annotations: ['@return VariantMap'],
    },
    {
      source: '.emmylua/Variant.d.lua',
      line: 281,
      kind: 'function',
      owner: 'VariantMap',
      name: '_Setup',
      documentation: '',
      invocation: 'instance',
      declaration: 'VariantMap:_Setup(type) end',
      annotations: ['@param type string', '@return nil'],
    },
  ]
}
