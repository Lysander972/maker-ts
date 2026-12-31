/** @noSelf */
declare module 'maker/internal' {
  type JSONValueType = number
  const JSON_NULL: JSONValueType
  const JSON_BOOL: JSONValueType
  const JSON_NUMBER: JSONValueType
  const JSON_STRING: JSONValueType
  const JSON_ARRAY: JSONValueType
  const JSON_OBJECT: JSONValueType
  type JSONNumberType = number
  const JSONNT_NAN: JSONNumberType
  const JSONNT_INT: JSONNumberType
  const JSONNT_UINT: JSONNumberType
  const JSONNT_FLOAT_DOUBLE: JSONNumberType
  interface JSONObject {}
  const JSONObject: {}
  interface JSONArray {}
  const JSONArray: {}
  interface JSONValue {
    EMPTY: JSONValue
    emptyArray: JSONArray
    emptyObject: JSONObject
    null: boolean
    valueType: JSONValueType
    numberType: JSONNumberType
    valueTypeName: string
    numberTypeName: string
    SetBool(value: boolean): undefined
    SetInt(value: number): undefined
    SetUint(value: number): undefined
    SetFloat(value: number): undefined
    SetDouble(value: number): undefined
    SetString(value: string): undefined
    SetArray(value: JSONArray): undefined
    SetObject(value: JSONObject): undefined
    SetVariant(value: VariantInput): undefined
    SetVariantMap(value: VariantMap): undefined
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
    Push(value: JSONValue): undefined
    Pop(): undefined
    Insert(pos: number, value: JSONValue): undefined
    Erase(pos: number, length?: number): undefined
    Erase(key: string): boolean
    Resize(newSize: number): undefined
    Size(): number
    Set(key: string, value: JSONValue): undefined
    Get(key: string): JSONValue
    Contains(key: string): boolean
    Clear(): undefined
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
    'new'(value: boolean): JSONValue
    /** @noSelf */
    'new'(value: string): JSONValue
    /** @noSelf */
    'new'(value: string): JSONValue
    /** @noSelf */
    'new'(value: number): JSONValue
    /** @noSelf */
    'new'(value: number): JSONValue
    /** @noSelf */
    'new'(value: JSONArray): JSONValue
    /** @noSelf */
    'new'(value: JSONArray): JSONValue
    /** @noSelf */
    'new'(value: JSONObject): JSONValue
    /** @noSelf */
    'new'(value: JSONObject): JSONValue
    /** @noSelf */
    'new'(value: JSONValue): JSONValue
    /** @noSelf */
    'new'(value: JSONValue): JSONValue
    /** @noSelf */
    'new'(): JSONValue
  }
}
