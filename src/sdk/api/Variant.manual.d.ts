/** @noSelf */
declare module 'maker/internal' {
  interface VariantWithInt {
    GetInt(): number
    GetUInt(): number
  }
  interface VariantWithInt64 {
    GetInt64(): number
    GetUInt64(): number
  }
  interface VariantWithBool {
    GetBool(): boolean
  }
  interface VariantWithFloat {
    GetFloat(): number
    GetDouble(): number
  }
  interface VariantWithString {
    GetString(): string
  }
  interface VariantWithStringHash {
    GetStringHash(): StringHash | string
  }
  interface VariantWithVector2 {
    GetVector2(): Vector2
  }
  interface VariantWithVector3 {
    GetVector3(): Vector3
  }
  interface VariantWithVector4 {
    GetVector4(): Vector4
  }
  interface VariantWithQuaternion {
    GetQuaternion(): Quaternion
  }
  interface VariantWithColor {
    GetColor(): Color
  }
  interface VariantWithRect {
    GetRect(): Rect
  }
  interface VariantWithIntRect {
    GetIntRect(): IntRect
  }
  interface VariantWithIntVector2 {
    GetIntVector2(): IntVector2
  }
  interface VariantWithIntVector3 {
    GetIntVector3(): IntVector3
  }
  interface VariantWithMatrix3 {
    GetMatrix3(): Matrix3
  }
  interface VariantWithMatrix3x4 {
    GetMatrix3x4(): Matrix3x4
  }
  interface VariantWithMatrix4 {
    GetMatrix4(): Matrix4
  }
  interface VariantWithResourceRef {
    GetResourceRef(): ResourceRef
  }
  interface VariantWithResourceRefList {
    GetResourceRefList(): ResourceRefList
  }
  interface VariantWithVariantVector {
    GetVariantVector(): ReadonlyArray<Variant>
  }
  interface VariantWithStringVector {
    GetStringVector(): ReadonlyArray<string>
  }
  interface VariantWithVariantMap {
    GetVariantMap(): VariantMap | undefined
  }
  interface VariantWithPtr {
    GetPtr<
      K extends Parameters<__union_func__type_str__ret_RefCountedT>[0],
      F extends Extract<
        __union_func__type_str__ret_RefCountedT,
        (type: K, ...args: never[]) => unknown
      > = Extract<__union_func__type_str__ret_RefCountedT, (type: K, ...args: never[]) => unknown>,
    >(
      type: K,
      ...args: Parameters<F> extends [unknown, ...infer Rest] ? Rest : never
    ): ReturnType<F>
    GetPtr(): RefCounted
    GetVoidPtr(type: string): unknown
  }
  interface Variant {
    // @operator eq(Variant): boolean
    type: VariantType
    typeName: string
    zero: boolean
    empty: boolean
    GetPtr<
      K extends Parameters<__union_func__type_str__ret_RefCountedT>[0],
      F extends Extract<
        __union_func__type_str__ret_RefCountedT,
        (type: K, ...args: never[]) => unknown
      > = Extract<__union_func__type_str__ret_RefCountedT, (type: K, ...args: never[]) => unknown>,
    >(
      type: K,
      ...args: Parameters<F> extends [unknown, ...infer Rest] ? Rest : never
    ): ReturnType<F>
    _Setup(type: string): LuaMultiReturn<[undefined]>
    Clear(): LuaMultiReturn<[undefined]>
    Set(rhs: VariantInput): LuaMultiReturn<[undefined]>
    Get(type?: string): unknown
    GetInt(): number
    GetUInt(): number
    GetInt64(): number
    GetUInt64(): number
    GetStringHash(): StringHash | string
    GetBool(): boolean
    GetFloat(): number
    GetDouble(): number
    GetVector2(): Vector2
    GetVector3(): Vector3
    GetVector4(): Vector4
    GetQuaternion(): Quaternion
    GetColor(): Color
    GetString(): string
    GetRawBuffer(): ReadonlyArray<number>
    GetBuffer(): VectorBuffer
    GetVoidPtr(type: string): unknown
    GetResourceRef(): ResourceRef
    GetResourceRefList(): ResourceRefList
    GetVariantVector(): ReadonlyArray<Variant>
    GetStringVector(): ReadonlyArray<string>
    GetRect(): Rect
    GetIntRect(): IntRect
    GetIntVector2(): IntVector2
    GetIntVector3(): IntVector3
    GetMatrix3(): Matrix3
    GetMatrix3x4(): Matrix3x4
    GetMatrix4(): Matrix4
    GetType(): VariantType
    GetTypeName(): string
    ToString(): string
    IsZero(): boolean
    IsEmpty(): boolean
    GetPtr(): RefCounted
    GetVariantMap(): VariantMap | undefined
  }
  interface VariantWithBuffer {
    GetBuffer(): VectorBuffer
  }
  type VariantGeneric = Variant
  interface VariantMap {
    _Setup(type: string): LuaMultiReturn<[undefined]>
    /** Plain Lua numbers, strings and booleans can be assigned directly; they are converted to Variant. */
    [key: string]:
      | Variant
      | number
      | string
      | boolean
      | Vector3
      | Quaternion
      | Color
      | StringHash
      | IntRect
      | IntVector2
      | IntVector3
      | Matrix3
      | Matrix3x4
      | Matrix4
      | VariantVector
      | VariantMap
      | StringVector
      | ResourceRef
      | ResourceRefList
      | RefCounted
      | VariantWithInt
      | VariantWithInt64
      | VariantWithBool
      | VariantWithFloat
      | VariantWithString
      | VariantWithStringHash
      | VariantWithVector2
      | VariantWithVector3
      | VariantWithVector4
      | VariantWithQuaternion
      | VariantWithColor
      | VariantWithRect
      | VariantWithIntRect
      | VariantWithIntVector2
      | VariantWithIntVector3
      | VariantWithMatrix3
      | VariantWithMatrix3x4
      | VariantWithMatrix4
      | VariantWithResourceRef
      | VariantWithResourceRefList
      | VariantWithVariantVector
      | VariantWithStringVector
      | VariantWithVariantMap
      | VariantWithPtr
      | VariantWithBuffer
      | ((...args: never[]) => unknown)
    /** Get an integer value from the VariantMap by key */
    GetInt(key: string): number
    /** Get a string value from the VariantMap by key */
    GetString(key: string): string
    /** Get a boolean value from the VariantMap by key */
    GetBool(key: string): boolean
    /** Get a float value from the VariantMap by key */
    GetFloat(key: string): number
    /** Get a Vector2 value from the VariantMap by key */
    GetVector2(key: string): Vector2
    /** Get a Vector3 value from the VariantMap by key */
    GetVector3(key: string): Vector3
    /** Get a Quaternion value from the VariantMap by key */
    GetQuaternion(key: string): Quaternion
    /** Get a Color value from the VariantMap by key */
    GetColor(key: string): Color
    /** Get a StringHash value from the VariantMap by key */
    GetStringHash(key: string): StringHash
    /** Get a buffer value from the VariantMap by key (returns a VectorBuffer copy) */
    GetBuffer(key: string): VectorBuffer
    /** Get a variant vector value from the VariantMap by key (returns a Lua table) */
    GetVariantVector(key: string): ReadonlyArray<Variant>
    /** Get a string vector value from the VariantMap by key (returns a Lua table) */
    GetStringVector(key: string): ReadonlyArray<string>
    /** Get a nested variant map by key; nil when the value is not a VariantMap */
    GetVariantMap(key: string): VariantMap | undefined
    /** Get an IntRect value from the VariantMap by key */
    GetIntRect(key: string): IntRect
    /** Get an IntVector2 value from the VariantMap by key */
    GetIntVector2(key: string): IntVector2
    /** Get an IntVector3 value from the VariantMap by key */
    GetIntVector3(key: string): IntVector3
    /** Get a Matrix3 value from the VariantMap by key */
    GetMatrix3(key: string): Matrix3
    /** Get a Matrix3x4 value from the VariantMap by key */
    GetMatrix3x4(key: string): Matrix3x4
    /** Get a Matrix4 value from the VariantMap by key */
    GetMatrix4(key: string): Matrix4
  }
  type VariantInput =
    | boolean
    | number
    | number
    | string
    | Vector2
    | Vector3
    | Vector4
    | Quaternion
    | Color
    | IntRect
    | IntVector2
    | IntVector3
    | Matrix3
    | Matrix3x4
    | Matrix4
    | Variant
    | Record<string | number, unknown>
}
