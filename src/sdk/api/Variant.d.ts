/** @noSelf */
declare module 'maker/internal' {
  type VariantType = number
  const VAR_NONE: VariantType
  const VAR_INT: VariantType
  const VAR_BOOL: VariantType
  const VAR_FLOAT: VariantType
  const VAR_VECTOR2: VariantType
  const VAR_VECTOR3: VariantType
  const VAR_VECTOR4: VariantType
  const VAR_QUATERNION: VariantType
  const VAR_COLOR: VariantType
  const VAR_STRING: VariantType
  const VAR_BUFFER: VariantType
  const VAR_VOIDPTR: VariantType
  const VAR_RESOURCEREF: VariantType
  const VAR_RESOURCEREFLIST: VariantType
  const VAR_VARIANTVECTOR: VariantType
  const VAR_VARIANTMAP: VariantType
  const VAR_INTRECT: VariantType
  const VAR_INTVECTOR2: VariantType
  const VAR_PTR: VariantType
  const VAR_MATRIX3: VariantType
  const VAR_MATRIX3X4: VariantType
  const VAR_MATRIX4: VariantType
  const VAR_DOUBLE: VariantType
  const VAR_STRINGVECTOR: VariantType
  const VAR_RECT: VariantType
  const VAR_INTVECTOR3: VariantType
  const VAR_INT64: VariantType
  const VAR_CUSTOM_HEAP: VariantType
  const VAR_CUSTOM_STACK: VariantType
  const VAR_STRINGVARIANTMAP: VariantType
  const MAX_VAR_TYPES: VariantType
  interface ResourceRef {
    // @operator eq(ResourceRef): boolean
    type: StringHash | string
    name: string
  }
  const ResourceRef: {
    (type: StringHash | string): ResourceRef
    (type: StringHash | string, name: string): ResourceRef
    (type: string, name: string): ResourceRef
    (rhs: ResourceRef): ResourceRef
    (): ResourceRef
    /** @noSelf */
    'new'(type: StringHash | string): ResourceRef
    /** @noSelf */
    'new'(type: StringHash | string): ResourceRef
    /** @noSelf */
    'new'(type: StringHash | string, name: string): ResourceRef
    /** @noSelf */
    'new'(type: StringHash | string, name: string): ResourceRef
    /** @noSelf */
    'new'(type: string, name: string): ResourceRef
    /** @noSelf */
    'new'(type: string, name: string): ResourceRef
    /** @noSelf */
    'new'(rhs: ResourceRef): ResourceRef
    /** @noSelf */
    'new'(rhs: ResourceRef): ResourceRef
    /** @noSelf */
    'new'(): ResourceRef
  }
  interface ResourceRefList {
    // @operator eq(ResourceRefList): boolean
    type: StringHash | string
  }
  const ResourceRefList: {
    (type: StringHash | string): ResourceRefList
    (): ResourceRefList
    /** @noSelf */
    'new'(type: StringHash | string): ResourceRefList
    /** @noSelf */
    'new'(type: StringHash | string): ResourceRefList
    /** @noSelf */
    'new'(): ResourceRefList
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
    _Setup(type: string): undefined
    Clear(): undefined
    Set(rhs: VariantInput): undefined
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
    GetVariantMap(): VariantMap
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
  const Variant: {
    (value: boolean): Variant
    (value: number): Variant
    (value: string): Variant
    (value: Vector2): Variant
    (value: Vector3): Variant
    (value: Vector4): Variant
    (value: Quaternion): Variant
    (value: Color): Variant
    (value: IntRect): Variant
    (value: IntVector2): Variant
    (value: IntVector3): Variant
    (value: unknown): Variant
    (value: VariantInput): Variant
    (type: string, value: string): Variant
    (type: VariantType, value: string): Variant
    (): Variant
    /** @noSelf */
    'new'(value: boolean): Variant
    /** @noSelf */
    'new'(value: number): Variant
    /** @noSelf */
    'new'(value: string): Variant
    /** @noSelf */
    'new'(value: Vector2): Variant
    /** @noSelf */
    'new'(value: Vector3): Variant
    /** @noSelf */
    'new'(value: Vector4): Variant
    /** @noSelf */
    'new'(value: Quaternion): Variant
    /** @noSelf */
    'new'(value: Color): Variant
    /** @noSelf */
    'new'(value: IntRect): Variant
    /** @noSelf */
    'new'(value: IntVector2): Variant
    /** @noSelf */
    'new'(value: IntVector3): Variant
    /** @noSelf */
    'new'(value: unknown): Variant
    /** @noSelf */
    'new'(value: VariantInput): Variant
    /** @noSelf */
    'new'(value: VariantInput): Variant
    /** @noSelf */
    'new'(type: string, value: string): Variant
    /** @noSelf */
    'new'(type: string, value: string): Variant
    /** @noSelf */
    'new'(type: VariantType, value: string): Variant
    /** @noSelf */
    'new'(type: VariantType, value: string): Variant
    /** @noSelf */
    'new'(): Variant
  }
  interface VariantMap {
    _Setup(type: string): undefined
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
    GetInt(key: string): number
    GetString(key: string): string
    GetBool(key: string): boolean
    GetFloat(key: string): number
    GetVector2(key: string): Vector2
    GetVector3(key: string): Vector3
    GetQuaternion(key: string): Quaternion
    GetColor(key: string): Color
    GetStringHash(key: string): StringHash
    GetBuffer(key: string): VectorBuffer
    GetVariantVector(key: string): ReadonlyArray<Variant>
    GetStringVector(key: string): ReadonlyArray<string>
    GetVariantMap(key: string): VariantMap | undefined
    GetIntRect(key: string): IntRect
    GetIntVector2(key: string): IntVector2
    GetIntVector3(key: string): IntVector3
    GetMatrix3(key: string): Matrix3
    GetMatrix3x4(key: string): Matrix3x4
    GetMatrix4(key: string): Matrix4
  }
  const VariantMap: {
    (): VariantMap
    /** @noSelf */
    'new'(): VariantMap
  }
}
