/** @noSelf */
declare module 'maker/internal' {
  /** VariantType enum values */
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
    'new'(type: StringHash | string, name: string): ResourceRef
    /** @noSelf */
    'new'(type: string, name: string): ResourceRef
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
    'new'(): ResourceRefList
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
    'new'(type: string, value: string): Variant
    /** @noSelf */
    'new'(type: VariantType, value: string): Variant
    /** @noSelf */
    'new'(): Variant
  }
  const VariantMap: {
    (): VariantMap
    /** @noSelf */
    'new'(): VariantMap
  }
}
