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
  interface JSONValue {
    EMPTY: JSONValue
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
    Get(key: string): JSONValue
    Contains(key: string): boolean
    Clear(): LuaMultiReturn<[undefined]>
  }
  const JSONValue: {
    (value: boolean): JSONValue
    (value: string): JSONValue
    (value: number): JSONValue
    (value: JSONArray): JSONValue
    (value: JSONObject): JSONValue
    (value: JSONValue): JSONValue
    (): JSONValue
    /** @noSelf */
    'new'(value: boolean): JSONValue
    /** @noSelf */
    'new'(value: string): JSONValue
    /** @noSelf */
    'new'(value: number): JSONValue
    /** @noSelf */
    'new'(value: JSONArray): JSONValue
    /** @noSelf */
    'new'(value: JSONObject): JSONValue
    /** @noSelf */
    'new'(value: JSONValue): JSONValue
    /** @noSelf */
    'new'(): JSONValue
  }
}
