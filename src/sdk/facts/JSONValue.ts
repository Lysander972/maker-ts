import type { MakerApiEntry } from '../MakerApiFacts.ts'
// ---@meta
// --- Auto-generated from Resource/JSONValue
// --- JSONValueType enum values
// ---@alias JSONValueType integer
// ---@type JSONValueType
// ---@type JSONValueType
// ---@type JSONValueType
// ---@type JSONValueType
// ---@type JSONValueType
// ---@type JSONValueType
// --- JSONNumberType enum values
// ---@alias JSONNumberType integer
// ---@type JSONNumberType
// ---@type JSONNumberType
// ---@type JSONNumberType
// ---@type JSONNumberType
// ---@class JSONObject
// ---@class JSONArray
// ---@class JSONValue # const members EMPTY,emptyArray,emptyObject,null,valueType,numberType,valueTypeName,numberTypeName,GetValueType,GetNumberType,GetValueTypeName,GetNumberTypeName,IsNull,IsBool,IsNumber,IsString,IsArray,IsObject,GetBool,GetInt,GetUInt,GetFloat,GetDouble,GetString,GetArray,GetObject,GetVariant,GetVariantMap,Size,Get,Contains
// ---@overload fun(value: boolean): JSONValue
// ---@overload fun(value: string): JSONValue
// ---@overload fun(value: number): JSONValue
// ---@overload fun(value: JSONArray): JSONValue
// ---@overload fun(value: JSONObject): JSONValue
// ---@overload fun(value: JSONValue): JSONValue # const value
// ---@overload fun(): JSONValue
// ---@field EMPTY JSONValue # const
// ---@field emptyArray JSONArray
// ---@field emptyObject JSONObject
// ---@field null boolean
// ---@field valueType JSONValueType
// ---@field numberType JSONNumberType
// ---@field valueTypeName string
// ---@field numberTypeName string
// ---@overload fun(self: JSONValue, value: boolean): JSONValue
// ---@overload fun(value: boolean): JSONValue
// ---@overload fun(self: JSONValue, value: string): JSONValue
// ---@overload fun(value: string): JSONValue
// ---@overload fun(self: JSONValue, value: number): JSONValue
// ---@overload fun(value: number): JSONValue
// ---@overload fun(self: JSONValue, value: JSONArray): JSONValue
// ---@overload fun(value: JSONArray): JSONValue
// ---@overload fun(self: JSONValue, value: JSONObject): JSONValue
// ---@overload fun(value: JSONObject): JSONValue
// ---@overload fun(self: JSONValue, value: JSONValue): JSONValue # const value
// ---@overload fun(value: JSONValue): JSONValue
// ---@return JSONValue
// ---@param value boolean
// ---@return nil
// ---@param value integer
// ---@return nil
// ---@param value integer
// ---@return nil
// ---@param value number
// ---@return nil
// ---@param value number
// ---@return nil
// ---@param value string
// ---@return nil
// ---@param value JSONArray
// ---@return nil
// ---@param value JSONObject
// ---@return nil
// ---@param value VariantInput
// ---@return nil
// ---@param value VariantMap
// ---@return nil
// ---@return JSONValueType
// ---@return JSONNumberType
// ---@return string
// ---@return string
// ---@return boolean
// ---@return boolean
// ---@return boolean
// ---@return boolean
// ---@return boolean
// ---@return boolean
// ---@return boolean
// ---@return integer
// ---@return integer
// ---@return number
// ---@return number
// ---@return string
// ---@return JSONArray
// ---@return JSONObject
// ---@return Variant
// ---@return VariantMap
// ---@param value JSONValue
// ---@return nil
// ---@return nil
// ---@param pos integer
// ---@param value JSONValue
// ---@return nil
// ---@param pos integer
// ---@param length? integer
// ---@return nil
// ---@param key string
// ---@return boolean
// ---@param newSize integer
// ---@return nil
// ---@return integer
// ---@param key string
// ---@param value JSONValue
// ---@return nil
// ---@param key string
// ---@return JSONValue # const
// ---@param key string
// ---@return boolean
// ---@return nil
export class SourceFacts {
  private constructor() {}
  public static readonly entries: readonly MakerApiEntry[] = [
    {
      source: '.emmylua/JSONValue.d.lua',
      line: 6,
      kind: 'alias',
      owner: '',
      name: 'JSONValueType',
      documentation: 'JSONValueType enum values',
      invocation: 'global',
      declaration: 'JSONValueType integer',
      annotations: [],
    },
    {
      source: '.emmylua/JSONValue.d.lua',
      line: 9,
      kind: 'value',
      owner: '',
      name: 'JSON_NULL',
      documentation: '',
      invocation: 'global',
      declaration: 'JSON_NULL = 0',
      annotations: ['@type JSONValueType'],
    },
    {
      source: '.emmylua/JSONValue.d.lua',
      line: 11,
      kind: 'value',
      owner: '',
      name: 'JSON_BOOL',
      documentation: '',
      invocation: 'global',
      declaration: 'JSON_BOOL = JSON_BOOL',
      annotations: ['@type JSONValueType'],
    },
    {
      source: '.emmylua/JSONValue.d.lua',
      line: 13,
      kind: 'value',
      owner: '',
      name: 'JSON_NUMBER',
      documentation: '',
      invocation: 'global',
      declaration: 'JSON_NUMBER = JSON_NUMBER',
      annotations: ['@type JSONValueType'],
    },
    {
      source: '.emmylua/JSONValue.d.lua',
      line: 15,
      kind: 'value',
      owner: '',
      name: 'JSON_STRING',
      documentation: '',
      invocation: 'global',
      declaration: 'JSON_STRING = JSON_STRING',
      annotations: ['@type JSONValueType'],
    },
    {
      source: '.emmylua/JSONValue.d.lua',
      line: 17,
      kind: 'value',
      owner: '',
      name: 'JSON_ARRAY',
      documentation: '',
      invocation: 'global',
      declaration: 'JSON_ARRAY = JSON_ARRAY',
      annotations: ['@type JSONValueType'],
    },
    {
      source: '.emmylua/JSONValue.d.lua',
      line: 19,
      kind: 'value',
      owner: '',
      name: 'JSON_OBJECT',
      documentation: '',
      invocation: 'global',
      declaration: 'JSON_OBJECT = JSON_OBJECT',
      annotations: ['@type JSONValueType'],
    },
    {
      source: '.emmylua/JSONValue.d.lua',
      line: 22,
      kind: 'alias',
      owner: '',
      name: 'JSONNumberType',
      documentation: 'JSONNumberType enum values',
      invocation: 'global',
      declaration: 'JSONNumberType integer',
      annotations: [],
    },
    {
      source: '.emmylua/JSONValue.d.lua',
      line: 25,
      kind: 'value',
      owner: '',
      name: 'JSONNT_NAN',
      documentation: '',
      invocation: 'global',
      declaration: 'JSONNT_NAN = 0',
      annotations: ['@type JSONNumberType'],
    },
    {
      source: '.emmylua/JSONValue.d.lua',
      line: 27,
      kind: 'value',
      owner: '',
      name: 'JSONNT_INT',
      documentation: '',
      invocation: 'global',
      declaration: 'JSONNT_INT = JSONNT_INT',
      annotations: ['@type JSONNumberType'],
    },
    {
      source: '.emmylua/JSONValue.d.lua',
      line: 29,
      kind: 'value',
      owner: '',
      name: 'JSONNT_UINT',
      documentation: '',
      invocation: 'global',
      declaration: 'JSONNT_UINT = JSONNT_UINT',
      annotations: ['@type JSONNumberType'],
    },
    {
      source: '.emmylua/JSONValue.d.lua',
      line: 31,
      kind: 'value',
      owner: '',
      name: 'JSONNT_FLOAT_DOUBLE',
      documentation: '',
      invocation: 'global',
      declaration: 'JSONNT_FLOAT_DOUBLE = JSONNT_FLOAT_DOUBLE',
      annotations: ['@type JSONNumberType'],
    },
    {
      source: '.emmylua/JSONValue.d.lua',
      line: 33,
      kind: 'class',
      owner: '',
      name: 'JSONObject',
      documentation: '',
      invocation: 'global',
      declaration: 'JSONObject',
      annotations: [],
    },
    {
      source: '.emmylua/JSONValue.d.lua',
      line: 34,
      kind: 'value',
      owner: '',
      name: 'JSONObject',
      documentation: '',
      invocation: 'global',
      declaration: 'JSONObject = {}',
      annotations: [],
    },
    {
      source: '.emmylua/JSONValue.d.lua',
      line: 37,
      kind: 'class',
      owner: '',
      name: 'JSONArray',
      documentation: '',
      invocation: 'global',
      declaration: 'JSONArray',
      annotations: [],
    },
    {
      source: '.emmylua/JSONValue.d.lua',
      line: 38,
      kind: 'value',
      owner: '',
      name: 'JSONArray',
      documentation: '',
      invocation: 'global',
      declaration: 'JSONArray = {}',
      annotations: [],
    },
    {
      source: '.emmylua/JSONValue.d.lua',
      line: 41,
      kind: 'class',
      owner: '',
      name: 'JSONValue',
      documentation: '',
      invocation: 'global',
      declaration:
        'JSONValue # const members EMPTY,emptyArray,emptyObject,null,valueType,numberType,valueTypeName,numberTypeName,GetValueType,GetNumberType,GetValueTypeName,GetNumberTypeName,IsNull,IsBool,IsNumber,IsString,IsArray,IsObject,GetBool,GetInt,GetUInt,GetFloat,GetDouble,GetString,GetArray,GetObject,GetVariant,GetVariantMap,Size,Get,Contains',
      annotations: [],
    },
    {
      source: '.emmylua/JSONValue.d.lua',
      line: 49,
      kind: 'field',
      owner: 'JSONValue',
      name: 'EMPTY',
      documentation: '',
      invocation: 'instance',
      declaration: 'EMPTY JSONValue # const',
      annotations: [],
    },
    {
      source: '.emmylua/JSONValue.d.lua',
      line: 50,
      kind: 'field',
      owner: 'JSONValue',
      name: 'emptyArray',
      documentation: '',
      invocation: 'instance',
      declaration: 'emptyArray JSONArray',
      annotations: [],
    },
    {
      source: '.emmylua/JSONValue.d.lua',
      line: 51,
      kind: 'field',
      owner: 'JSONValue',
      name: 'emptyObject',
      documentation: '',
      invocation: 'instance',
      declaration: 'emptyObject JSONObject',
      annotations: [],
    },
    {
      source: '.emmylua/JSONValue.d.lua',
      line: 52,
      kind: 'field',
      owner: 'JSONValue',
      name: 'null',
      documentation: '',
      invocation: 'instance',
      declaration: 'null boolean',
      annotations: [],
    },
    {
      source: '.emmylua/JSONValue.d.lua',
      line: 53,
      kind: 'field',
      owner: 'JSONValue',
      name: 'valueType',
      documentation: '',
      invocation: 'instance',
      declaration: 'valueType JSONValueType',
      annotations: [],
    },
    {
      source: '.emmylua/JSONValue.d.lua',
      line: 54,
      kind: 'field',
      owner: 'JSONValue',
      name: 'numberType',
      documentation: '',
      invocation: 'instance',
      declaration: 'numberType JSONNumberType',
      annotations: [],
    },
    {
      source: '.emmylua/JSONValue.d.lua',
      line: 55,
      kind: 'field',
      owner: 'JSONValue',
      name: 'valueTypeName',
      documentation: '',
      invocation: 'instance',
      declaration: 'valueTypeName string',
      annotations: [],
    },
    {
      source: '.emmylua/JSONValue.d.lua',
      line: 56,
      kind: 'field',
      owner: 'JSONValue',
      name: 'numberTypeName',
      documentation: '',
      invocation: 'instance',
      declaration: 'numberTypeName string',
      annotations: [],
    },
    {
      source: '.emmylua/JSONValue.d.lua',
      line: 57,
      kind: 'value',
      owner: '',
      name: 'JSONValue',
      documentation: '',
      invocation: 'global',
      declaration: 'JSONValue = {}',
      annotations: [
        '@overload fun(value: boolean): JSONValue',
        '@overload fun(value: string): JSONValue',
        '@overload fun(value: number): JSONValue',
        '@overload fun(value: JSONArray): JSONValue',
        '@overload fun(value: JSONObject): JSONValue',
        '@overload fun(value: JSONValue): JSONValue # const value',
        '@overload fun(): JSONValue',
      ],
    },
    {
      source: '.emmylua/JSONValue.d.lua',
      line: 72,
      kind: 'function',
      owner: 'JSONValue',
      name: 'new',
      documentation: '',
      invocation: 'static',
      declaration: 'JSONValue.new() end',
      annotations: [
        '@overload fun(self: JSONValue, value: boolean): JSONValue',
        '@overload fun(value: boolean): JSONValue',
        '@overload fun(self: JSONValue, value: string): JSONValue',
        '@overload fun(value: string): JSONValue',
        '@overload fun(self: JSONValue, value: number): JSONValue',
        '@overload fun(value: number): JSONValue',
        '@overload fun(self: JSONValue, value: JSONArray): JSONValue',
        '@overload fun(value: JSONArray): JSONValue',
        '@overload fun(self: JSONValue, value: JSONObject): JSONValue',
        '@overload fun(value: JSONObject): JSONValue',
        '@overload fun(self: JSONValue, value: JSONValue): JSONValue # const value',
        '@overload fun(value: JSONValue): JSONValue',
        '@return JSONValue',
      ],
    },
    {
      source: '.emmylua/JSONValue.d.lua',
      line: 76,
      kind: 'function',
      owner: 'JSONValue',
      name: 'SetBool',
      documentation: '',
      invocation: 'instance',
      declaration: 'JSONValue:SetBool(value) end',
      annotations: ['@param value boolean', '@return nil'],
    },
    {
      source: '.emmylua/JSONValue.d.lua',
      line: 80,
      kind: 'function',
      owner: 'JSONValue',
      name: 'SetInt',
      documentation: '',
      invocation: 'instance',
      declaration: 'JSONValue:SetInt(value) end',
      annotations: ['@param value integer', '@return nil'],
    },
    {
      source: '.emmylua/JSONValue.d.lua',
      line: 84,
      kind: 'function',
      owner: 'JSONValue',
      name: 'SetUint',
      documentation: '',
      invocation: 'instance',
      declaration: 'JSONValue:SetUint(value) end',
      annotations: ['@param value integer', '@return nil'],
    },
    {
      source: '.emmylua/JSONValue.d.lua',
      line: 88,
      kind: 'function',
      owner: 'JSONValue',
      name: 'SetFloat',
      documentation: '',
      invocation: 'instance',
      declaration: 'JSONValue:SetFloat(value) end',
      annotations: ['@param value number', '@return nil'],
    },
    {
      source: '.emmylua/JSONValue.d.lua',
      line: 92,
      kind: 'function',
      owner: 'JSONValue',
      name: 'SetDouble',
      documentation: '',
      invocation: 'instance',
      declaration: 'JSONValue:SetDouble(value) end',
      annotations: ['@param value number', '@return nil'],
    },
    {
      source: '.emmylua/JSONValue.d.lua',
      line: 96,
      kind: 'function',
      owner: 'JSONValue',
      name: 'SetString',
      documentation: '',
      invocation: 'instance',
      declaration: 'JSONValue:SetString(value) end',
      annotations: ['@param value string', '@return nil'],
    },
    {
      source: '.emmylua/JSONValue.d.lua',
      line: 100,
      kind: 'function',
      owner: 'JSONValue',
      name: 'SetArray',
      documentation: '',
      invocation: 'instance',
      declaration: 'JSONValue:SetArray(value) end',
      annotations: ['@param value JSONArray', '@return nil'],
    },
    {
      source: '.emmylua/JSONValue.d.lua',
      line: 104,
      kind: 'function',
      owner: 'JSONValue',
      name: 'SetObject',
      documentation: '',
      invocation: 'instance',
      declaration: 'JSONValue:SetObject(value) end',
      annotations: ['@param value JSONObject', '@return nil'],
    },
    {
      source: '.emmylua/JSONValue.d.lua',
      line: 108,
      kind: 'function',
      owner: 'JSONValue',
      name: 'SetVariant',
      documentation: '',
      invocation: 'instance',
      declaration: 'JSONValue:SetVariant(value) end',
      annotations: ['@param value VariantInput', '@return nil'],
    },
    {
      source: '.emmylua/JSONValue.d.lua',
      line: 112,
      kind: 'function',
      owner: 'JSONValue',
      name: 'SetVariantMap',
      documentation: '',
      invocation: 'instance',
      declaration: 'JSONValue:SetVariantMap(value) end',
      annotations: ['@param value VariantMap', '@return nil'],
    },
    {
      source: '.emmylua/JSONValue.d.lua',
      line: 115,
      kind: 'function',
      owner: 'JSONValue',
      name: 'GetValueType',
      documentation: '',
      invocation: 'instance',
      declaration: 'JSONValue:GetValueType() end',
      annotations: ['@return JSONValueType'],
    },
    {
      source: '.emmylua/JSONValue.d.lua',
      line: 118,
      kind: 'function',
      owner: 'JSONValue',
      name: 'GetNumberType',
      documentation: '',
      invocation: 'instance',
      declaration: 'JSONValue:GetNumberType() end',
      annotations: ['@return JSONNumberType'],
    },
    {
      source: '.emmylua/JSONValue.d.lua',
      line: 121,
      kind: 'function',
      owner: 'JSONValue',
      name: 'GetValueTypeName',
      documentation: '',
      invocation: 'instance',
      declaration: 'JSONValue:GetValueTypeName() end',
      annotations: ['@return string'],
    },
    {
      source: '.emmylua/JSONValue.d.lua',
      line: 124,
      kind: 'function',
      owner: 'JSONValue',
      name: 'GetNumberTypeName',
      documentation: '',
      invocation: 'instance',
      declaration: 'JSONValue:GetNumberTypeName() end',
      annotations: ['@return string'],
    },
    {
      source: '.emmylua/JSONValue.d.lua',
      line: 127,
      kind: 'function',
      owner: 'JSONValue',
      name: 'IsNull',
      documentation: '',
      invocation: 'instance',
      declaration: 'JSONValue:IsNull() end',
      annotations: ['@return boolean'],
    },
    {
      source: '.emmylua/JSONValue.d.lua',
      line: 130,
      kind: 'function',
      owner: 'JSONValue',
      name: 'IsBool',
      documentation: '',
      invocation: 'instance',
      declaration: 'JSONValue:IsBool() end',
      annotations: ['@return boolean'],
    },
    {
      source: '.emmylua/JSONValue.d.lua',
      line: 133,
      kind: 'function',
      owner: 'JSONValue',
      name: 'IsNumber',
      documentation: '',
      invocation: 'instance',
      declaration: 'JSONValue:IsNumber() end',
      annotations: ['@return boolean'],
    },
    {
      source: '.emmylua/JSONValue.d.lua',
      line: 136,
      kind: 'function',
      owner: 'JSONValue',
      name: 'IsString',
      documentation: '',
      invocation: 'instance',
      declaration: 'JSONValue:IsString() end',
      annotations: ['@return boolean'],
    },
    {
      source: '.emmylua/JSONValue.d.lua',
      line: 139,
      kind: 'function',
      owner: 'JSONValue',
      name: 'IsArray',
      documentation: '',
      invocation: 'instance',
      declaration: 'JSONValue:IsArray() end',
      annotations: ['@return boolean'],
    },
    {
      source: '.emmylua/JSONValue.d.lua',
      line: 142,
      kind: 'function',
      owner: 'JSONValue',
      name: 'IsObject',
      documentation: '',
      invocation: 'instance',
      declaration: 'JSONValue:IsObject() end',
      annotations: ['@return boolean'],
    },
    {
      source: '.emmylua/JSONValue.d.lua',
      line: 145,
      kind: 'function',
      owner: 'JSONValue',
      name: 'GetBool',
      documentation: '',
      invocation: 'instance',
      declaration: 'JSONValue:GetBool() end',
      annotations: ['@return boolean'],
    },
    {
      source: '.emmylua/JSONValue.d.lua',
      line: 148,
      kind: 'function',
      owner: 'JSONValue',
      name: 'GetInt',
      documentation: '',
      invocation: 'instance',
      declaration: 'JSONValue:GetInt() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/JSONValue.d.lua',
      line: 151,
      kind: 'function',
      owner: 'JSONValue',
      name: 'GetUInt',
      documentation: '',
      invocation: 'instance',
      declaration: 'JSONValue:GetUInt() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/JSONValue.d.lua',
      line: 154,
      kind: 'function',
      owner: 'JSONValue',
      name: 'GetFloat',
      documentation: '',
      invocation: 'instance',
      declaration: 'JSONValue:GetFloat() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/JSONValue.d.lua',
      line: 157,
      kind: 'function',
      owner: 'JSONValue',
      name: 'GetDouble',
      documentation: '',
      invocation: 'instance',
      declaration: 'JSONValue:GetDouble() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/JSONValue.d.lua',
      line: 160,
      kind: 'function',
      owner: 'JSONValue',
      name: 'GetString',
      documentation: '',
      invocation: 'instance',
      declaration: 'JSONValue:GetString() end',
      annotations: ['@return string'],
    },
    {
      source: '.emmylua/JSONValue.d.lua',
      line: 163,
      kind: 'function',
      owner: 'JSONValue',
      name: 'GetArray',
      documentation: '',
      invocation: 'instance',
      declaration: 'JSONValue:GetArray() end',
      annotations: ['@return JSONArray'],
    },
    {
      source: '.emmylua/JSONValue.d.lua',
      line: 166,
      kind: 'function',
      owner: 'JSONValue',
      name: 'GetObject',
      documentation: '',
      invocation: 'instance',
      declaration: 'JSONValue:GetObject() end',
      annotations: ['@return JSONObject'],
    },
    {
      source: '.emmylua/JSONValue.d.lua',
      line: 169,
      kind: 'function',
      owner: 'JSONValue',
      name: 'GetVariant',
      documentation: '',
      invocation: 'instance',
      declaration: 'JSONValue:GetVariant() end',
      annotations: ['@return Variant'],
    },
    {
      source: '.emmylua/JSONValue.d.lua',
      line: 172,
      kind: 'function',
      owner: 'JSONValue',
      name: 'GetVariantMap',
      documentation: '',
      invocation: 'instance',
      declaration: 'JSONValue:GetVariantMap() end',
      annotations: ['@return VariantMap'],
    },
    {
      source: '.emmylua/JSONValue.d.lua',
      line: 176,
      kind: 'function',
      owner: 'JSONValue',
      name: 'Push',
      documentation: '',
      invocation: 'instance',
      declaration: 'JSONValue:Push(value) end',
      annotations: ['@param value JSONValue', '@return nil'],
    },
    {
      source: '.emmylua/JSONValue.d.lua',
      line: 179,
      kind: 'function',
      owner: 'JSONValue',
      name: 'Pop',
      documentation: '',
      invocation: 'instance',
      declaration: 'JSONValue:Pop() end',
      annotations: ['@return nil'],
    },
    {
      source: '.emmylua/JSONValue.d.lua',
      line: 184,
      kind: 'function',
      owner: 'JSONValue',
      name: 'Insert',
      documentation: '',
      invocation: 'instance',
      declaration: 'JSONValue:Insert(pos, value) end',
      annotations: ['@param pos integer', '@param value JSONValue', '@return nil'],
    },
    {
      source: '.emmylua/JSONValue.d.lua',
      line: 189,
      kind: 'function',
      owner: 'JSONValue',
      name: 'Erase',
      documentation: '',
      invocation: 'instance',
      declaration: 'JSONValue:Erase(pos, length) end',
      annotations: ['@param pos integer', '@param length? integer', '@return nil'],
    },
    {
      source: '.emmylua/JSONValue.d.lua',
      line: 193,
      kind: 'function',
      owner: 'JSONValue',
      name: 'Erase',
      documentation: '',
      invocation: 'instance',
      declaration: 'JSONValue:Erase(key) end',
      annotations: ['@param key string', '@return boolean'],
    },
    {
      source: '.emmylua/JSONValue.d.lua',
      line: 197,
      kind: 'function',
      owner: 'JSONValue',
      name: 'Resize',
      documentation: '',
      invocation: 'instance',
      declaration: 'JSONValue:Resize(newSize) end',
      annotations: ['@param newSize integer', '@return nil'],
    },
    {
      source: '.emmylua/JSONValue.d.lua',
      line: 200,
      kind: 'function',
      owner: 'JSONValue',
      name: 'Size',
      documentation: '',
      invocation: 'instance',
      declaration: 'JSONValue:Size() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/JSONValue.d.lua',
      line: 205,
      kind: 'function',
      owner: 'JSONValue',
      name: 'Set',
      documentation: '',
      invocation: 'instance',
      declaration: 'JSONValue:Set(key, value) end',
      annotations: ['@param key string', '@param value JSONValue', '@return nil'],
    },
    {
      source: '.emmylua/JSONValue.d.lua',
      line: 209,
      kind: 'function',
      owner: 'JSONValue',
      name: 'Get',
      documentation: '',
      invocation: 'instance',
      declaration: 'JSONValue:Get(key) end',
      annotations: ['@param key string', '@return JSONValue # const'],
    },
    {
      source: '.emmylua/JSONValue.d.lua',
      line: 213,
      kind: 'function',
      owner: 'JSONValue',
      name: 'Contains',
      documentation: '',
      invocation: 'instance',
      declaration: 'JSONValue:Contains(key) end',
      annotations: ['@param key string', '@return boolean'],
    },
    {
      source: '.emmylua/JSONValue.d.lua',
      line: 216,
      kind: 'function',
      owner: 'JSONValue',
      name: 'Clear',
      documentation: '',
      invocation: 'instance',
      declaration: 'JSONValue:Clear() end',
      annotations: ['@return nil'],
    },
  ]
}
