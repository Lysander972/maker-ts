import type * as SDK from './maker-sdk.js'
export interface MakerOperators {
  eq(left: SDK.BoundingBox, right: SDK.BoundingBox): boolean
  eq(left: SDK.Color, right: SDK.Color): boolean
  mul(left: SDK.Color, right: number): SDK.Color
  add(left: SDK.Color, right: SDK.Color): SDK.Color
  unm(left: SDK.Color): SDK.Color
  sub(left: SDK.Color, right: SDK.Color): SDK.Color
  eq(left: SDK.Matrix2, right: SDK.Matrix2): boolean
  mul(left: SDK.Matrix2, right: SDK.Vector2): SDK.Vector2
  add(left: SDK.Matrix2, right: SDK.Matrix2): SDK.Matrix2
  sub(left: SDK.Matrix2, right: SDK.Matrix2): SDK.Matrix2
  mul(left: SDK.Matrix2, right: number): SDK.Matrix2
  mul(left: SDK.Matrix2, right: SDK.Matrix2): SDK.Matrix2
  eq(left: SDK.Matrix3, right: SDK.Matrix3): boolean
  mul(left: SDK.Matrix3, right: SDK.Vector3): SDK.Vector3
  add(left: SDK.Matrix3, right: SDK.Matrix3): SDK.Matrix3
  sub(left: SDK.Matrix3, right: SDK.Matrix3): SDK.Matrix3
  mul(left: SDK.Matrix3, right: number): SDK.Matrix3
  mul(left: SDK.Matrix3, right: SDK.Matrix3): SDK.Matrix3
  eq(left: SDK.Matrix3x4, right: SDK.Matrix3x4): boolean
  mul(left: SDK.Matrix3x4, right: SDK.Vector3): SDK.Vector3
  mul(left: SDK.Matrix3x4, right: SDK.Vector4): SDK.Vector3
  add(left: SDK.Matrix3x4, right: number): SDK.Matrix3x4
  add(left: SDK.Matrix3x4, right: SDK.Matrix3x4): SDK.Matrix3x4
  sub(left: SDK.Matrix3x4, right: SDK.Matrix3x4): SDK.Matrix3x4
  mul(left: SDK.Matrix3x4, right: number): SDK.Matrix3x4
  mul(left: SDK.Matrix3x4, right: SDK.Matrix3x4): SDK.Matrix3x4
  div(left: SDK.Matrix3x4, right: number): SDK.Matrix3x4
  mul(left: SDK.Matrix3x4, right: SDK.Matrix4): SDK.Matrix4
  eq(left: SDK.Matrix4, right: SDK.Matrix4): boolean
  mul(left: SDK.Matrix4, right: SDK.Vector3): SDK.Vector3
  mul(left: SDK.Matrix4, right: SDK.Vector4): SDK.Vector4
  add(left: SDK.Matrix4, right: SDK.Matrix4): SDK.Matrix4
  sub(left: SDK.Matrix4, right: SDK.Matrix4): SDK.Matrix4
  mul(left: SDK.Matrix4, right: number): SDK.Matrix4
  mul(left: SDK.Matrix4, right: SDK.Matrix4): SDK.Matrix4
  mul(left: SDK.Matrix4, right: SDK.Matrix3x4): SDK.Matrix4
  eq(left: SDK.Quaternion, right: SDK.Quaternion): boolean
  add(left: SDK.Quaternion, right: SDK.Quaternion): SDK.Quaternion
  unm(left: SDK.Quaternion): SDK.Quaternion
  sub(left: SDK.Quaternion, right: SDK.Quaternion): SDK.Quaternion
  mul(left: SDK.Quaternion, right: number): SDK.Quaternion
  mul(left: SDK.Quaternion, right: SDK.Quaternion): SDK.Quaternion
  mul(left: SDK.Quaternion, right: SDK.Vector3): SDK.Vector3
  eq(left: SDK.Ray, right: SDK.Ray): boolean
  eq(left: SDK.Rect, right: SDK.Rect): boolean
  eq(left: SDK.IntRect, right: SDK.IntRect): boolean
  eq(left: SDK.Sphere, right: SDK.Sphere): boolean
  eq(left: SDK.Spline, right: SDK.Spline): boolean
  add(left: SDK.StringHash, right: SDK.StringHash | string): SDK.StringHash | string
  eq(left: SDK.StringHash, right: SDK.StringHash | string): boolean
  lt(left: SDK.StringHash, right: SDK.StringHash | string): boolean
  eq(left: SDK.ResourceRef, right: SDK.ResourceRef): boolean
  eq(left: SDK.ResourceRefList, right: SDK.ResourceRefList): boolean
  eq(left: SDK.Variant, right: SDK.Variant): boolean
  eq(left: SDK.Vector2, right: SDK.Vector2): boolean
  add(left: SDK.Vector2, right: number): SDK.Vector2
  add(left: SDK.Vector2, right: SDK.Vector2): SDK.Vector2
  unm(left: SDK.Vector2): SDK.Vector2
  sub(left: SDK.Vector2, right: SDK.Vector2): SDK.Vector2
  mul(left: SDK.Vector2, right: number): SDK.Vector2
  mul(left: SDK.Vector2, right: SDK.Vector2): SDK.Vector2
  div(left: SDK.Vector2, right: number): SDK.Vector2
  div(left: SDK.Vector2, right: SDK.Vector2): SDK.Vector2
  eq(left: SDK.IntVector2, right: SDK.IntVector2): boolean
  add(left: SDK.IntVector2, right: SDK.IntVector2): SDK.IntVector2
  unm(left: SDK.IntVector2): SDK.IntVector2
  sub(left: SDK.IntVector2, right: SDK.IntVector2): SDK.IntVector2
  mul(left: SDK.IntVector2, right: number): SDK.IntVector2
  mul(left: SDK.IntVector2, right: SDK.IntVector2): SDK.IntVector2
  div(left: SDK.IntVector2, right: number): SDK.IntVector2
  div(left: SDK.IntVector2, right: SDK.IntVector2): SDK.IntVector2
  eq(left: SDK.Vector3, right: SDK.Vector3): boolean
  add(left: SDK.Vector3, right: number): SDK.Vector3
  add(left: SDK.Vector3, right: SDK.Vector3): SDK.Vector3
  unm(left: SDK.Vector3): SDK.Vector3
  sub(left: SDK.Vector3, right: SDK.Vector3): SDK.Vector3
  mul(left: SDK.Vector3, right: number): SDK.Vector3
  mul(left: SDK.Vector3, right: SDK.Vector3): SDK.Vector3
  div(left: SDK.Vector3, right: number): SDK.Vector3
  div(left: SDK.Vector3, right: SDK.Vector3): SDK.Vector3
  eq(left: SDK.IntVector3, right: SDK.IntVector3): boolean
  add(left: SDK.IntVector3, right: SDK.IntVector3): SDK.IntVector3
  unm(left: SDK.IntVector3): SDK.IntVector3
  sub(left: SDK.IntVector3, right: SDK.IntVector3): SDK.IntVector3
  mul(left: SDK.IntVector3, right: number): SDK.IntVector3
  mul(left: SDK.IntVector3, right: SDK.IntVector3): SDK.IntVector3
  div(left: SDK.IntVector3, right: number): SDK.IntVector3
  div(left: SDK.IntVector3, right: SDK.IntVector3): SDK.IntVector3
  eq(left: SDK.Vector4, right: SDK.Vector4): boolean
  add(left: SDK.Vector4, right: SDK.Vector4): SDK.Vector4
  unm(left: SDK.Vector4): SDK.Vector4
  sub(left: SDK.Vector4, right: SDK.Vector4): SDK.Vector4
  mul(left: SDK.Vector4, right: number): SDK.Vector4
  mul(left: SDK.Vector4, right: SDK.Vector4): SDK.Vector4
  div(left: SDK.Vector4, right: number): SDK.Vector4
  div(left: SDK.Vector4, right: SDK.Vector4): SDK.Vector4
  div(left: SDK.Vector4, right: SDK.Vector4): SDK.Vector4
}
