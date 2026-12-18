import type { MakerApiEntry } from '../MakerApiFacts.ts'
// ---@meta
// -- =============================================================================
// -- Variant Type System (Manual Definitions)
// -- =============================================================================
// -- These types provide precise type checking for Variant fields in VariantMap.
// -- Each VariantWith* type only exposes the Get method(s) that make sense for
// -- that data type, preventing errors like calling GetVector3() on an integer field.
// ---@class VariantWithInt
// ---@field GetInt fun(self: VariantWithInt): integer
// ---@field GetUInt fun(self: VariantWithInt): integer
// ---@class VariantWithInt64
// ---@field GetInt64 fun(self: VariantWithInt64): integer
// ---@field GetUInt64 fun(self: VariantWithInt64): integer
// ---@class VariantWithBool
// ---@field GetBool fun(self: VariantWithBool): boolean
// ---@class VariantWithFloat
// ---@field GetFloat fun(self: VariantWithFloat): number
// ---@field GetDouble fun(self: VariantWithFloat): number
// ---@class VariantWithString
// ---@field GetString fun(self: VariantWithString): string
// ---@class VariantWithStringHash
// ---@field GetStringHash fun(self: VariantWithStringHash): StringHash|string
// ---@class VariantWithVector2
// ---@field GetVector2 fun(self: VariantWithVector2): Vector2
// ---@class VariantWithVector3
// ---@field GetVector3 fun(self: VariantWithVector3): Vector3
// ---@class VariantWithVector4
// ---@field GetVector4 fun(self: VariantWithVector4): Vector4
// ---@class VariantWithQuaternion
// ---@field GetQuaternion fun(self: VariantWithQuaternion): Quaternion
// ---@class VariantWithColor
// ---@field GetColor fun(self: VariantWithColor): Color
// ---@class VariantWithRect
// ---@field GetRect fun(self: VariantWithRect): Rect
// ---@class VariantWithIntRect
// ---@field GetIntRect fun(self: VariantWithIntRect): IntRect
// ---@class VariantWithIntVector2
// ---@field GetIntVector2 fun(self: VariantWithIntVector2): IntVector2
// ---@class VariantWithIntVector3
// ---@field GetIntVector3 fun(self: VariantWithIntVector3): IntVector3
// ---@class VariantWithMatrix3
// ---@field GetMatrix3 fun(self: VariantWithMatrix3): Matrix3
// ---@class VariantWithMatrix3x4
// ---@field GetMatrix3x4 fun(self: VariantWithMatrix3x4): Matrix3x4
// ---@class VariantWithMatrix4
// ---@field GetMatrix4 fun(self: VariantWithMatrix4): Matrix4
// ---@class VariantWithResourceRef
// ---@field GetResourceRef fun(self: VariantWithResourceRef): ResourceRef
// ---@class VariantWithResourceRefList
// ---@field GetResourceRefList fun(self: VariantWithResourceRefList): ResourceRefList
// ---@class VariantWithVariantVector
// ---@field GetVariantVector fun(self: VariantWithVariantVector): Variant[]
// ---@class VariantWithStringVector
// ---@field GetStringVector fun(self: VariantWithStringVector): string[]
// ---@class VariantWithVariantMap
// ---@field GetVariantMap fun(self: VariantWithVariantMap): VariantMap|nil
// ---@class VariantWithPtr
// ---@field GetPtr __union_func__type_str__ret_RefCountedT
// ---@field GetPtr fun(self: VariantWithPtr): RefCounted
// ---@field GetVoidPtr fun(self: VariantWithPtr, type: string): any
// -- Fix Variant:GetPtr signature (accepts optional typeName for type casting)
// ---@class Variant
// ---@field GetPtr fun(self: Variant): RefCounted
// -- Fix Variant:GetVariantMap signature: nil on type mismatch (guarded in
// -- Variant.pkg to avoid exposing the shared static emptyVariantMap by
// -- reference — see TOLUA_DISABLE_tolua_CoreLuaAPI_Variant_GetVariantMap00).
// ---@field GetVariantMap fun(self: Variant): VariantMap|nil
// ---@class VariantWithBuffer
// ---@field GetBuffer fun(self: VariantWithBuffer): VectorBuffer
// -- Generic Variant for unknown or mixed-type fields
// ---@alias VariantGeneric Variant
// -- =============================================================================
// -- VariantMap with Helper Methods
// -- =============================================================================
// ---@class VariantMap
// --- Plain Lua numbers, strings and booleans can be assigned directly; they are converted to Variant.
// ---@field [string] Variant | number | string | boolean | Vector3 | Quaternion | Color | StringHash | IntRect | IntVector2 | IntVector3 | Matrix3 | Matrix3x4 | Matrix4 | VariantVector | VariantMap | StringVector | ResourceRef | ResourceRefList | RefCounted | VariantWithInt | VariantWithInt64 | VariantWithBool | VariantWithFloat | VariantWithString | VariantWithStringHash | VariantWithVector2 | VariantWithVector3 | VariantWithVector4 | VariantWithQuaternion | VariantWithColor | VariantWithRect | VariantWithIntRect | VariantWithIntVector2 | VariantWithIntVector3 | VariantWithMatrix3 | VariantWithMatrix3x4 | VariantWithMatrix4 | VariantWithResourceRef | VariantWithResourceRefList | VariantWithVariantVector | VariantWithStringVector | VariantWithVariantMap | VariantWithPtr | VariantWithBuffer
// --- Get an integer value from the VariantMap by key
// ---@param key string
// ---@return integer
// --- Get a string value from the VariantMap by key
// ---@param key string
// ---@return string
// --- Get a boolean value from the VariantMap by key
// ---@param key string
// ---@return boolean
// --- Get a float value from the VariantMap by key
// ---@param key string
// ---@return number
// --- Get a Vector2 value from the VariantMap by key
// ---@param key string
// ---@return Vector2
// --- Get a Vector3 value from the VariantMap by key
// ---@param key string
// ---@return Vector3
// --- Get a Quaternion value from the VariantMap by key
// ---@param key string
// ---@return Quaternion
// --- Get a Color value from the VariantMap by key
// ---@param key string
// ---@return Color
// --- Get a StringHash value from the VariantMap by key
// ---@param key string
// ---@return StringHash
// --- Get a pointer value from the VariantMap by key (returns various object types)
// -- ---@param key string
// -- ---@return any
// -- function VariantMap:GetPtr(key) end
// --- Get a buffer value from the VariantMap by key (returns a VectorBuffer copy)
// ---@param key string
// ---@return VectorBuffer
// --- Get a variant vector value from the VariantMap by key (returns a Lua table)
// ---@param key string
// ---@return Variant[]
// --- Get a string vector value from the VariantMap by key (returns a Lua table)
// ---@param key string
// ---@return string[]
// --- Get a nested variant map by key; nil when the value is not a VariantMap
// ---@param key string
// ---@return VariantMap|nil
// --- Get an IntRect value from the VariantMap by key
// ---@param key string
// ---@return IntRect
// --- Get an IntVector2 value from the VariantMap by key
// ---@param key string
// ---@return IntVector2
// --- Get an IntVector3 value from the VariantMap by key
// ---@param key string
// ---@return IntVector3
// --- Get a Matrix3 value from the VariantMap by key
// ---@param key string
// ---@return Matrix3
// --- Get a Matrix3x4 value from the VariantMap by key
// ---@param key string
// ---@return Matrix3x4
// --- Get a Matrix4 value from the VariantMap by key
// ---@param key string
// ---@return Matrix4
// -- =============================================================================
// -- Variant Parameter Type (for SetVar and similar functions)
// -- =============================================================================
// -- In Lua bindings, ToluaToVariant automatically converts Lua types to Variant
// -- This alias allows passing common Lua types directly to Variant parameters
// ---@alias VariantInput boolean | number | integer | string | Vector2 | Vector3 | Vector4 | Quaternion | Color | IntRect | IntVector2 | IntVector3 | Matrix3 | Matrix3x4 | Matrix4 | Variant | table
export class SourceFacts {
  private constructor() {}
  public static readonly entries: readonly MakerApiEntry[] = [
    {
      source: '.emmylua/Variant.manual.d.lua',
      line: 10,
      kind: 'class',
      owner: '',
      name: 'VariantWithInt',
      documentation: '',
      invocation: 'global',
      declaration: 'VariantWithInt',
      annotations: [],
    },
    {
      source: '.emmylua/Variant.manual.d.lua',
      line: 11,
      kind: 'field',
      owner: 'VariantWithInt',
      name: 'GetInt',
      documentation: '',
      invocation: 'instance',
      declaration: 'GetInt fun(self: VariantWithInt): integer',
      annotations: [],
    },
    {
      source: '.emmylua/Variant.manual.d.lua',
      line: 12,
      kind: 'field',
      owner: 'VariantWithInt',
      name: 'GetUInt',
      documentation: '',
      invocation: 'instance',
      declaration: 'GetUInt fun(self: VariantWithInt): integer',
      annotations: [],
    },
    {
      source: '.emmylua/Variant.manual.d.lua',
      line: 14,
      kind: 'class',
      owner: '',
      name: 'VariantWithInt64',
      documentation: '',
      invocation: 'global',
      declaration: 'VariantWithInt64',
      annotations: [],
    },
    {
      source: '.emmylua/Variant.manual.d.lua',
      line: 15,
      kind: 'field',
      owner: 'VariantWithInt64',
      name: 'GetInt64',
      documentation: '',
      invocation: 'instance',
      declaration: 'GetInt64 fun(self: VariantWithInt64): integer',
      annotations: [],
    },
    {
      source: '.emmylua/Variant.manual.d.lua',
      line: 16,
      kind: 'field',
      owner: 'VariantWithInt64',
      name: 'GetUInt64',
      documentation: '',
      invocation: 'instance',
      declaration: 'GetUInt64 fun(self: VariantWithInt64): integer',
      annotations: [],
    },
    {
      source: '.emmylua/Variant.manual.d.lua',
      line: 18,
      kind: 'class',
      owner: '',
      name: 'VariantWithBool',
      documentation: '',
      invocation: 'global',
      declaration: 'VariantWithBool',
      annotations: [],
    },
    {
      source: '.emmylua/Variant.manual.d.lua',
      line: 19,
      kind: 'field',
      owner: 'VariantWithBool',
      name: 'GetBool',
      documentation: '',
      invocation: 'instance',
      declaration: 'GetBool fun(self: VariantWithBool): boolean',
      annotations: [],
    },
    {
      source: '.emmylua/Variant.manual.d.lua',
      line: 21,
      kind: 'class',
      owner: '',
      name: 'VariantWithFloat',
      documentation: '',
      invocation: 'global',
      declaration: 'VariantWithFloat',
      annotations: [],
    },
    {
      source: '.emmylua/Variant.manual.d.lua',
      line: 22,
      kind: 'field',
      owner: 'VariantWithFloat',
      name: 'GetFloat',
      documentation: '',
      invocation: 'instance',
      declaration: 'GetFloat fun(self: VariantWithFloat): number',
      annotations: [],
    },
    {
      source: '.emmylua/Variant.manual.d.lua',
      line: 23,
      kind: 'field',
      owner: 'VariantWithFloat',
      name: 'GetDouble',
      documentation: '',
      invocation: 'instance',
      declaration: 'GetDouble fun(self: VariantWithFloat): number',
      annotations: [],
    },
    {
      source: '.emmylua/Variant.manual.d.lua',
      line: 25,
      kind: 'class',
      owner: '',
      name: 'VariantWithString',
      documentation: '',
      invocation: 'global',
      declaration: 'VariantWithString',
      annotations: [],
    },
    {
      source: '.emmylua/Variant.manual.d.lua',
      line: 26,
      kind: 'field',
      owner: 'VariantWithString',
      name: 'GetString',
      documentation: '',
      invocation: 'instance',
      declaration: 'GetString fun(self: VariantWithString): string',
      annotations: [],
    },
    {
      source: '.emmylua/Variant.manual.d.lua',
      line: 28,
      kind: 'class',
      owner: '',
      name: 'VariantWithStringHash',
      documentation: '',
      invocation: 'global',
      declaration: 'VariantWithStringHash',
      annotations: [],
    },
    {
      source: '.emmylua/Variant.manual.d.lua',
      line: 29,
      kind: 'field',
      owner: 'VariantWithStringHash',
      name: 'GetStringHash',
      documentation: '',
      invocation: 'instance',
      declaration: 'GetStringHash fun(self: VariantWithStringHash): StringHash|string',
      annotations: [],
    },
    {
      source: '.emmylua/Variant.manual.d.lua',
      line: 31,
      kind: 'class',
      owner: '',
      name: 'VariantWithVector2',
      documentation: '',
      invocation: 'global',
      declaration: 'VariantWithVector2',
      annotations: [],
    },
    {
      source: '.emmylua/Variant.manual.d.lua',
      line: 32,
      kind: 'field',
      owner: 'VariantWithVector2',
      name: 'GetVector2',
      documentation: '',
      invocation: 'instance',
      declaration: 'GetVector2 fun(self: VariantWithVector2): Vector2',
      annotations: [],
    },
    {
      source: '.emmylua/Variant.manual.d.lua',
      line: 34,
      kind: 'class',
      owner: '',
      name: 'VariantWithVector3',
      documentation: '',
      invocation: 'global',
      declaration: 'VariantWithVector3',
      annotations: [],
    },
    {
      source: '.emmylua/Variant.manual.d.lua',
      line: 35,
      kind: 'field',
      owner: 'VariantWithVector3',
      name: 'GetVector3',
      documentation: '',
      invocation: 'instance',
      declaration: 'GetVector3 fun(self: VariantWithVector3): Vector3',
      annotations: [],
    },
    {
      source: '.emmylua/Variant.manual.d.lua',
      line: 37,
      kind: 'class',
      owner: '',
      name: 'VariantWithVector4',
      documentation: '',
      invocation: 'global',
      declaration: 'VariantWithVector4',
      annotations: [],
    },
    {
      source: '.emmylua/Variant.manual.d.lua',
      line: 38,
      kind: 'field',
      owner: 'VariantWithVector4',
      name: 'GetVector4',
      documentation: '',
      invocation: 'instance',
      declaration: 'GetVector4 fun(self: VariantWithVector4): Vector4',
      annotations: [],
    },
    {
      source: '.emmylua/Variant.manual.d.lua',
      line: 40,
      kind: 'class',
      owner: '',
      name: 'VariantWithQuaternion',
      documentation: '',
      invocation: 'global',
      declaration: 'VariantWithQuaternion',
      annotations: [],
    },
    {
      source: '.emmylua/Variant.manual.d.lua',
      line: 41,
      kind: 'field',
      owner: 'VariantWithQuaternion',
      name: 'GetQuaternion',
      documentation: '',
      invocation: 'instance',
      declaration: 'GetQuaternion fun(self: VariantWithQuaternion): Quaternion',
      annotations: [],
    },
    {
      source: '.emmylua/Variant.manual.d.lua',
      line: 43,
      kind: 'class',
      owner: '',
      name: 'VariantWithColor',
      documentation: '',
      invocation: 'global',
      declaration: 'VariantWithColor',
      annotations: [],
    },
    {
      source: '.emmylua/Variant.manual.d.lua',
      line: 44,
      kind: 'field',
      owner: 'VariantWithColor',
      name: 'GetColor',
      documentation: '',
      invocation: 'instance',
      declaration: 'GetColor fun(self: VariantWithColor): Color',
      annotations: [],
    },
    {
      source: '.emmylua/Variant.manual.d.lua',
      line: 46,
      kind: 'class',
      owner: '',
      name: 'VariantWithRect',
      documentation: '',
      invocation: 'global',
      declaration: 'VariantWithRect',
      annotations: [],
    },
    {
      source: '.emmylua/Variant.manual.d.lua',
      line: 47,
      kind: 'field',
      owner: 'VariantWithRect',
      name: 'GetRect',
      documentation: '',
      invocation: 'instance',
      declaration: 'GetRect fun(self: VariantWithRect): Rect',
      annotations: [],
    },
    {
      source: '.emmylua/Variant.manual.d.lua',
      line: 49,
      kind: 'class',
      owner: '',
      name: 'VariantWithIntRect',
      documentation: '',
      invocation: 'global',
      declaration: 'VariantWithIntRect',
      annotations: [],
    },
    {
      source: '.emmylua/Variant.manual.d.lua',
      line: 50,
      kind: 'field',
      owner: 'VariantWithIntRect',
      name: 'GetIntRect',
      documentation: '',
      invocation: 'instance',
      declaration: 'GetIntRect fun(self: VariantWithIntRect): IntRect',
      annotations: [],
    },
    {
      source: '.emmylua/Variant.manual.d.lua',
      line: 52,
      kind: 'class',
      owner: '',
      name: 'VariantWithIntVector2',
      documentation: '',
      invocation: 'global',
      declaration: 'VariantWithIntVector2',
      annotations: [],
    },
    {
      source: '.emmylua/Variant.manual.d.lua',
      line: 53,
      kind: 'field',
      owner: 'VariantWithIntVector2',
      name: 'GetIntVector2',
      documentation: '',
      invocation: 'instance',
      declaration: 'GetIntVector2 fun(self: VariantWithIntVector2): IntVector2',
      annotations: [],
    },
    {
      source: '.emmylua/Variant.manual.d.lua',
      line: 55,
      kind: 'class',
      owner: '',
      name: 'VariantWithIntVector3',
      documentation: '',
      invocation: 'global',
      declaration: 'VariantWithIntVector3',
      annotations: [],
    },
    {
      source: '.emmylua/Variant.manual.d.lua',
      line: 56,
      kind: 'field',
      owner: 'VariantWithIntVector3',
      name: 'GetIntVector3',
      documentation: '',
      invocation: 'instance',
      declaration: 'GetIntVector3 fun(self: VariantWithIntVector3): IntVector3',
      annotations: [],
    },
    {
      source: '.emmylua/Variant.manual.d.lua',
      line: 58,
      kind: 'class',
      owner: '',
      name: 'VariantWithMatrix3',
      documentation: '',
      invocation: 'global',
      declaration: 'VariantWithMatrix3',
      annotations: [],
    },
    {
      source: '.emmylua/Variant.manual.d.lua',
      line: 59,
      kind: 'field',
      owner: 'VariantWithMatrix3',
      name: 'GetMatrix3',
      documentation: '',
      invocation: 'instance',
      declaration: 'GetMatrix3 fun(self: VariantWithMatrix3): Matrix3',
      annotations: [],
    },
    {
      source: '.emmylua/Variant.manual.d.lua',
      line: 61,
      kind: 'class',
      owner: '',
      name: 'VariantWithMatrix3x4',
      documentation: '',
      invocation: 'global',
      declaration: 'VariantWithMatrix3x4',
      annotations: [],
    },
    {
      source: '.emmylua/Variant.manual.d.lua',
      line: 62,
      kind: 'field',
      owner: 'VariantWithMatrix3x4',
      name: 'GetMatrix3x4',
      documentation: '',
      invocation: 'instance',
      declaration: 'GetMatrix3x4 fun(self: VariantWithMatrix3x4): Matrix3x4',
      annotations: [],
    },
    {
      source: '.emmylua/Variant.manual.d.lua',
      line: 64,
      kind: 'class',
      owner: '',
      name: 'VariantWithMatrix4',
      documentation: '',
      invocation: 'global',
      declaration: 'VariantWithMatrix4',
      annotations: [],
    },
    {
      source: '.emmylua/Variant.manual.d.lua',
      line: 65,
      kind: 'field',
      owner: 'VariantWithMatrix4',
      name: 'GetMatrix4',
      documentation: '',
      invocation: 'instance',
      declaration: 'GetMatrix4 fun(self: VariantWithMatrix4): Matrix4',
      annotations: [],
    },
    {
      source: '.emmylua/Variant.manual.d.lua',
      line: 67,
      kind: 'class',
      owner: '',
      name: 'VariantWithResourceRef',
      documentation: '',
      invocation: 'global',
      declaration: 'VariantWithResourceRef',
      annotations: [],
    },
    {
      source: '.emmylua/Variant.manual.d.lua',
      line: 68,
      kind: 'field',
      owner: 'VariantWithResourceRef',
      name: 'GetResourceRef',
      documentation: '',
      invocation: 'instance',
      declaration: 'GetResourceRef fun(self: VariantWithResourceRef): ResourceRef',
      annotations: [],
    },
    {
      source: '.emmylua/Variant.manual.d.lua',
      line: 70,
      kind: 'class',
      owner: '',
      name: 'VariantWithResourceRefList',
      documentation: '',
      invocation: 'global',
      declaration: 'VariantWithResourceRefList',
      annotations: [],
    },
    {
      source: '.emmylua/Variant.manual.d.lua',
      line: 71,
      kind: 'field',
      owner: 'VariantWithResourceRefList',
      name: 'GetResourceRefList',
      documentation: '',
      invocation: 'instance',
      declaration: 'GetResourceRefList fun(self: VariantWithResourceRefList): ResourceRefList',
      annotations: [],
    },
    {
      source: '.emmylua/Variant.manual.d.lua',
      line: 73,
      kind: 'class',
      owner: '',
      name: 'VariantWithVariantVector',
      documentation: '',
      invocation: 'global',
      declaration: 'VariantWithVariantVector',
      annotations: [],
    },
    {
      source: '.emmylua/Variant.manual.d.lua',
      line: 74,
      kind: 'field',
      owner: 'VariantWithVariantVector',
      name: 'GetVariantVector',
      documentation: '',
      invocation: 'instance',
      declaration: 'GetVariantVector fun(self: VariantWithVariantVector): Variant[]',
      annotations: [],
    },
    {
      source: '.emmylua/Variant.manual.d.lua',
      line: 76,
      kind: 'class',
      owner: '',
      name: 'VariantWithStringVector',
      documentation: '',
      invocation: 'global',
      declaration: 'VariantWithStringVector',
      annotations: [],
    },
    {
      source: '.emmylua/Variant.manual.d.lua',
      line: 77,
      kind: 'field',
      owner: 'VariantWithStringVector',
      name: 'GetStringVector',
      documentation: '',
      invocation: 'instance',
      declaration: 'GetStringVector fun(self: VariantWithStringVector): string[]',
      annotations: [],
    },
    {
      source: '.emmylua/Variant.manual.d.lua',
      line: 79,
      kind: 'class',
      owner: '',
      name: 'VariantWithVariantMap',
      documentation: '',
      invocation: 'global',
      declaration: 'VariantWithVariantMap',
      annotations: [],
    },
    {
      source: '.emmylua/Variant.manual.d.lua',
      line: 80,
      kind: 'field',
      owner: 'VariantWithVariantMap',
      name: 'GetVariantMap',
      documentation: '',
      invocation: 'instance',
      declaration: 'GetVariantMap fun(self: VariantWithVariantMap): VariantMap|nil',
      annotations: [],
    },
    {
      source: '.emmylua/Variant.manual.d.lua',
      line: 82,
      kind: 'class',
      owner: '',
      name: 'VariantWithPtr',
      documentation: '',
      invocation: 'global',
      declaration: 'VariantWithPtr',
      annotations: [],
    },
    {
      source: '.emmylua/Variant.manual.d.lua',
      line: 83,
      kind: 'field',
      owner: 'VariantWithPtr',
      name: 'GetPtr',
      documentation: '',
      invocation: 'instance',
      declaration: 'GetPtr __union_func__type_str__ret_RefCountedT',
      annotations: [],
    },
    {
      source: '.emmylua/Variant.manual.d.lua',
      line: 84,
      kind: 'field',
      owner: 'VariantWithPtr',
      name: 'GetPtr',
      documentation: '',
      invocation: 'instance',
      declaration: 'GetPtr fun(self: VariantWithPtr): RefCounted',
      annotations: [],
    },
    {
      source: '.emmylua/Variant.manual.d.lua',
      line: 85,
      kind: 'field',
      owner: 'VariantWithPtr',
      name: 'GetVoidPtr',
      documentation: '',
      invocation: 'instance',
      declaration: 'GetVoidPtr fun(self: VariantWithPtr, type: string): any',
      annotations: [],
    },
    {
      source: '.emmylua/Variant.manual.d.lua',
      line: 88,
      kind: 'class',
      owner: '',
      name: 'Variant',
      documentation: '',
      invocation: 'global',
      declaration: 'Variant',
      annotations: [],
    },
    {
      source: '.emmylua/Variant.manual.d.lua',
      line: 89,
      kind: 'field',
      owner: 'Variant',
      name: 'GetPtr',
      documentation: '',
      invocation: 'instance',
      declaration: 'GetPtr fun(self: Variant): RefCounted',
      annotations: [],
    },
    {
      source: '.emmylua/Variant.manual.d.lua',
      line: 93,
      kind: 'field',
      owner: 'Variant',
      name: 'GetVariantMap',
      documentation: '',
      invocation: 'instance',
      declaration: 'GetVariantMap fun(self: Variant): VariantMap|nil',
      annotations: [],
    },
    {
      source: '.emmylua/Variant.manual.d.lua',
      line: 95,
      kind: 'class',
      owner: '',
      name: 'VariantWithBuffer',
      documentation: '',
      invocation: 'global',
      declaration: 'VariantWithBuffer',
      annotations: [],
    },
    {
      source: '.emmylua/Variant.manual.d.lua',
      line: 96,
      kind: 'field',
      owner: 'VariantWithBuffer',
      name: 'GetBuffer',
      documentation: '',
      invocation: 'instance',
      declaration: 'GetBuffer fun(self: VariantWithBuffer): VectorBuffer',
      annotations: [],
    },
    {
      source: '.emmylua/Variant.manual.d.lua',
      line: 99,
      kind: 'alias',
      owner: '',
      name: 'VariantGeneric',
      documentation: '',
      invocation: 'global',
      declaration: 'VariantGeneric Variant',
      annotations: [],
    },
    {
      source: '.emmylua/Variant.manual.d.lua',
      line: 105,
      kind: 'class',
      owner: '',
      name: 'VariantMap',
      documentation: '',
      invocation: 'global',
      declaration: 'VariantMap',
      annotations: [],
    },
    {
      source: '.emmylua/Variant.manual.d.lua',
      line: 107,
      kind: 'field',
      owner: 'VariantMap',
      name: '[string]',
      documentation:
        'Plain Lua numbers, strings and booleans can be assigned directly; they are converted to Variant.',
      invocation: 'instance',
      declaration:
        '[string] Variant | number | string | boolean | Vector3 | Quaternion | Color | StringHash | IntRect | IntVector2 | IntVector3 | Matrix3 | Matrix3x4 | Matrix4 | VariantVector | VariantMap | StringVector | ResourceRef | ResourceRefList | RefCounted | VariantWithInt | VariantWithInt64 | VariantWithBool | VariantWithFloat | VariantWithString | VariantWithStringHash | VariantWithVector2 | VariantWithVector3 | VariantWithVector4 | VariantWithQuaternion | VariantWithColor | VariantWithRect | VariantWithIntRect | VariantWithIntVector2 | VariantWithIntVector3 | VariantWithMatrix3 | VariantWithMatrix3x4 | VariantWithMatrix4 | VariantWithResourceRef | VariantWithResourceRefList | VariantWithVariantVector | VariantWithStringVector | VariantWithVariantMap | VariantWithPtr | VariantWithBuffer',
      annotations: [],
    },
    {
      source: '.emmylua/Variant.manual.d.lua',
      line: 108,
      kind: 'value',
      owner: '',
      name: 'VariantMap',
      documentation: '',
      invocation: 'global',
      declaration: 'VariantMap = {}',
      annotations: [],
    },
    {
      source: '.emmylua/Variant.manual.d.lua',
      line: 113,
      kind: 'function',
      owner: 'VariantMap',
      name: 'GetInt',
      documentation: 'Get an integer value from the VariantMap by key',
      invocation: 'instance',
      declaration: 'VariantMap:GetInt(key) end',
      annotations: ['@param key string', '@return integer'],
    },
    {
      source: '.emmylua/Variant.manual.d.lua',
      line: 118,
      kind: 'function',
      owner: 'VariantMap',
      name: 'GetString',
      documentation: 'Get a string value from the VariantMap by key',
      invocation: 'instance',
      declaration: 'VariantMap:GetString(key) end',
      annotations: ['@param key string', '@return string'],
    },
    {
      source: '.emmylua/Variant.manual.d.lua',
      line: 123,
      kind: 'function',
      owner: 'VariantMap',
      name: 'GetBool',
      documentation: 'Get a boolean value from the VariantMap by key',
      invocation: 'instance',
      declaration: 'VariantMap:GetBool(key) end',
      annotations: ['@param key string', '@return boolean'],
    },
    {
      source: '.emmylua/Variant.manual.d.lua',
      line: 128,
      kind: 'function',
      owner: 'VariantMap',
      name: 'GetFloat',
      documentation: 'Get a float value from the VariantMap by key',
      invocation: 'instance',
      declaration: 'VariantMap:GetFloat(key) end',
      annotations: ['@param key string', '@return number'],
    },
    {
      source: '.emmylua/Variant.manual.d.lua',
      line: 133,
      kind: 'function',
      owner: 'VariantMap',
      name: 'GetVector2',
      documentation: 'Get a Vector2 value from the VariantMap by key',
      invocation: 'instance',
      declaration: 'VariantMap:GetVector2(key) end',
      annotations: ['@param key string', '@return Vector2'],
    },
    {
      source: '.emmylua/Variant.manual.d.lua',
      line: 138,
      kind: 'function',
      owner: 'VariantMap',
      name: 'GetVector3',
      documentation: 'Get a Vector3 value from the VariantMap by key',
      invocation: 'instance',
      declaration: 'VariantMap:GetVector3(key) end',
      annotations: ['@param key string', '@return Vector3'],
    },
    {
      source: '.emmylua/Variant.manual.d.lua',
      line: 143,
      kind: 'function',
      owner: 'VariantMap',
      name: 'GetQuaternion',
      documentation: 'Get a Quaternion value from the VariantMap by key',
      invocation: 'instance',
      declaration: 'VariantMap:GetQuaternion(key) end',
      annotations: ['@param key string', '@return Quaternion'],
    },
    {
      source: '.emmylua/Variant.manual.d.lua',
      line: 148,
      kind: 'function',
      owner: 'VariantMap',
      name: 'GetColor',
      documentation: 'Get a Color value from the VariantMap by key',
      invocation: 'instance',
      declaration: 'VariantMap:GetColor(key) end',
      annotations: ['@param key string', '@return Color'],
    },
    {
      source: '.emmylua/Variant.manual.d.lua',
      line: 153,
      kind: 'function',
      owner: 'VariantMap',
      name: 'GetStringHash',
      documentation: 'Get a StringHash value from the VariantMap by key',
      invocation: 'instance',
      declaration: 'VariantMap:GetStringHash(key) end',
      annotations: ['@param key string', '@return StringHash'],
    },
    {
      source: '.emmylua/Variant.manual.d.lua',
      line: 163,
      kind: 'function',
      owner: 'VariantMap',
      name: 'GetBuffer',
      documentation: 'Get a buffer value from the VariantMap by key (returns a VectorBuffer copy)',
      invocation: 'instance',
      declaration: 'VariantMap:GetBuffer(key) end',
      annotations: ['@param key string', '@return VectorBuffer'],
    },
    {
      source: '.emmylua/Variant.manual.d.lua',
      line: 168,
      kind: 'function',
      owner: 'VariantMap',
      name: 'GetVariantVector',
      documentation: 'Get a variant vector value from the VariantMap by key (returns a Lua table)',
      invocation: 'instance',
      declaration: 'VariantMap:GetVariantVector(key) end',
      annotations: ['@param key string', '@return Variant[]'],
    },
    {
      source: '.emmylua/Variant.manual.d.lua',
      line: 173,
      kind: 'function',
      owner: 'VariantMap',
      name: 'GetStringVector',
      documentation: 'Get a string vector value from the VariantMap by key (returns a Lua table)',
      invocation: 'instance',
      declaration: 'VariantMap:GetStringVector(key) end',
      annotations: ['@param key string', '@return string[]'],
    },
    {
      source: '.emmylua/Variant.manual.d.lua',
      line: 178,
      kind: 'function',
      owner: 'VariantMap',
      name: 'GetVariantMap',
      documentation: 'Get a nested variant map by key; nil when the value is not a VariantMap',
      invocation: 'instance',
      declaration: 'VariantMap:GetVariantMap(key) end',
      annotations: ['@param key string', '@return VariantMap|nil'],
    },
    {
      source: '.emmylua/Variant.manual.d.lua',
      line: 183,
      kind: 'function',
      owner: 'VariantMap',
      name: 'GetIntRect',
      documentation: 'Get an IntRect value from the VariantMap by key',
      invocation: 'instance',
      declaration: 'VariantMap:GetIntRect(key) end',
      annotations: ['@param key string', '@return IntRect'],
    },
    {
      source: '.emmylua/Variant.manual.d.lua',
      line: 188,
      kind: 'function',
      owner: 'VariantMap',
      name: 'GetIntVector2',
      documentation: 'Get an IntVector2 value from the VariantMap by key',
      invocation: 'instance',
      declaration: 'VariantMap:GetIntVector2(key) end',
      annotations: ['@param key string', '@return IntVector2'],
    },
    {
      source: '.emmylua/Variant.manual.d.lua',
      line: 193,
      kind: 'function',
      owner: 'VariantMap',
      name: 'GetIntVector3',
      documentation: 'Get an IntVector3 value from the VariantMap by key',
      invocation: 'instance',
      declaration: 'VariantMap:GetIntVector3(key) end',
      annotations: ['@param key string', '@return IntVector3'],
    },
    {
      source: '.emmylua/Variant.manual.d.lua',
      line: 198,
      kind: 'function',
      owner: 'VariantMap',
      name: 'GetMatrix3',
      documentation: 'Get a Matrix3 value from the VariantMap by key',
      invocation: 'instance',
      declaration: 'VariantMap:GetMatrix3(key) end',
      annotations: ['@param key string', '@return Matrix3'],
    },
    {
      source: '.emmylua/Variant.manual.d.lua',
      line: 203,
      kind: 'function',
      owner: 'VariantMap',
      name: 'GetMatrix3x4',
      documentation: 'Get a Matrix3x4 value from the VariantMap by key',
      invocation: 'instance',
      declaration: 'VariantMap:GetMatrix3x4(key) end',
      annotations: ['@param key string', '@return Matrix3x4'],
    },
    {
      source: '.emmylua/Variant.manual.d.lua',
      line: 208,
      kind: 'function',
      owner: 'VariantMap',
      name: 'GetMatrix4',
      documentation: 'Get a Matrix4 value from the VariantMap by key',
      invocation: 'instance',
      declaration: 'VariantMap:GetMatrix4(key) end',
      annotations: ['@param key string', '@return Matrix4'],
    },
    {
      source: '.emmylua/Variant.manual.d.lua',
      line: 216,
      kind: 'alias',
      owner: '',
      name: 'VariantInput',
      documentation: '',
      invocation: 'global',
      declaration:
        'VariantInput boolean | number | integer | string | Vector2 | Vector3 | Vector4 | Quaternion | Color | IntRect | IntVector2 | IntVector3 | Matrix3 | Matrix3x4 | Matrix4 | Variant | table',
      annotations: [],
    },
  ]
}
