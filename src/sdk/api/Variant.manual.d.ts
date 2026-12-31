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
  interface Variant {}
  interface VariantWithBuffer {
    GetBuffer(): VectorBuffer
  }
  type VariantGeneric = Variant
  interface VariantMap {}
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
