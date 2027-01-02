/** @noSelf */
declare module 'maker/internal' {
  /** JSONValueType enum values */
  type JSONValueType = number
  const JSON_NULL: JSONValueType
  const JSON_BOOL: JSONValueType
  const JSON_NUMBER: JSONValueType
  const JSON_STRING: JSONValueType
  const JSON_ARRAY: JSONValueType
  const JSON_OBJECT: JSONValueType
  /** JSONNumberType enum values */
  type JSONNumberType = number
  const JSONNT_NAN: JSONNumberType
  const JSONNT_INT: JSONNumberType
  const JSONNT_UINT: JSONNumberType
  const JSONNT_FLOAT_DOUBLE: JSONNumberType
  type ConstJSONValue = Readonly<
    Pick<
      JSONValue,
      | 'EMPTY'
      | 'emptyArray'
      | 'emptyObject'
      | 'null'
      | 'valueType'
      | 'numberType'
      | 'valueTypeName'
      | 'numberTypeName'
      | 'GetValueType'
      | 'GetNumberType'
      | 'GetValueTypeName'
      | 'GetNumberTypeName'
      | 'IsNull'
      | 'IsBool'
      | 'IsNumber'
      | 'IsString'
      | 'IsArray'
      | 'IsObject'
      | 'GetBool'
      | 'GetInt'
      | 'GetUInt'
      | 'GetFloat'
      | 'GetDouble'
      | 'GetString'
      | 'GetArray'
      | 'GetObject'
      | 'GetVariant'
      | 'GetVariantMap'
      | 'Size'
      | 'Get'
      | 'Contains'
    >
  >
  /** # const members EMPTY,emptyArray,emptyObject,null,valueType,numberType,valueTypeName,numberTypeName,GetValueType,GetNumberType,GetValueTypeName,GetNumberTypeName,IsNull,IsBool,IsNumber,IsString,IsArray,IsObject,GetBool,GetInt,GetUInt,GetFloat,GetDouble,GetString,GetArray,GetObject,GetVariant,GetVariantMap,Size,Get,Contains */
  interface JSONValue {
    /** const */
    EMPTY: ConstJSONValue
    emptyArray: JSONArray
    emptyObject: JSONObject
    null: boolean
    valueType: JSONValueType
    numberType: JSONNumberType
    valueTypeName: string
    numberTypeName: string
    SetBool(value: boolean): LuaMultiReturn<[undefined]>
    SetInt(value: number): LuaMultiReturn<[undefined]>
    SetUint(value: number): LuaMultiReturn<[undefined]>
    SetFloat(value: number): LuaMultiReturn<[undefined]>
    SetDouble(value: number): LuaMultiReturn<[undefined]>
    SetString(value: string): LuaMultiReturn<[undefined]>
    SetArray(value: JSONArray): LuaMultiReturn<[undefined]>
    SetObject(value: JSONObject): LuaMultiReturn<[undefined]>
    SetVariant(value: VariantInput): LuaMultiReturn<[undefined]>
    SetVariantMap(value: VariantMap): LuaMultiReturn<[undefined]>
    GetValueType(): JSONValueType
    GetNumberType(): JSONNumberType
    GetValueTypeName(): string
    GetNumberTypeName(): string
    IsNull(): boolean
    IsBool(): boolean
    IsNumber(): boolean
    IsString(): boolean
    IsArray(): boolean
    IsObject(): boolean
    GetBool(): boolean
    GetInt(): number
    GetUInt(): number
    GetFloat(): number
    GetDouble(): number
    GetString(): string
    GetArray(): JSONArray
    GetObject(): JSONObject
    GetVariant(): Variant
    GetVariantMap(): VariantMap
    Push(value: JSONValue): LuaMultiReturn<[undefined]>
    Pop(): LuaMultiReturn<[undefined]>
    Insert(pos: number, value: JSONValue): LuaMultiReturn<[undefined]>
    Erase(pos: number, length?: number): LuaMultiReturn<[undefined]>
    Erase(key: string): boolean
    Resize(newSize: number): LuaMultiReturn<[undefined]>
    Size(): number
    Set(key: string, value: JSONValue): LuaMultiReturn<[undefined]>
    /** @returns const */
    Get(key: string): ConstJSONValue
    Contains(key: string): boolean
    Clear(): LuaMultiReturn<[undefined]>
  }
  const JSONValue: {
    (value: boolean): JSONValue
    (value: string): JSONValue
    (value: number): JSONValue
    /** @luaParameterTypes JSONArray */
    (value: JSONArray): JSONValue
    /** @luaParameterTypes JSONObject */
    (value: JSONObject): JSONValue
    /** @luaParameterTypes JSONValue */
    (value: ConstJSONValue): JSONValue
    (): JSONValue
    /** @noSelf */
    'new'(value: boolean): JSONValue
    /** @noSelf */
    'new'(value: string): JSONValue
    /** @noSelf */
    'new'(value: number): JSONValue
    /**
     * @luaParameterTypes JSONArray
     * @noSelf
     */
    'new'(value: JSONArray): JSONValue
    /**
     * @luaParameterTypes JSONObject
     * @noSelf
     */
    'new'(value: JSONObject): JSONValue
    /**
     * @luaParameterTypes JSONValue
     * @noSelf
     */
    'new'(value: ConstJSONValue): JSONValue
    /** @noSelf */
    'new'(): JSONValue
  }
}
