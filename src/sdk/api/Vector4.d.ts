/** @noSelf */
declare module 'maker/internal' {
  interface Vector4 {
    // @operator eq(Vector4): boolean
    // @operator add(Vector4): Vector4
    // @operator unm: Vector4
    // @operator sub(Vector4): Vector4
    // @operator mul(number): Vector4
    // @operator mul(Vector4): Vector4
    // @operator div(number): Vector4
    // @operator div(Vector4): Vector4
    // @operator div(Vector4): Vector4
    x: number
    y: number
    z: number
    w: number
    abs: Vector4
    ZERO: Vector4
    ONE: Vector4
    DotProduct(rhs: Vector4): number
    AbsDotProduct(rhs: Vector4): number
    ProjectOntoAxis(axis: Vector3): number
    Abs(): Vector4
    Lerp(rhs: Vector4, t: number): Vector4
    Equals(rhs: Vector4): boolean
    IsNaN(): boolean
    ToString(): string
  }
  const Vector4: {
    (vector: Vector4): Vector4
    (vector: Vector3, w: number): Vector4
    (x: number, y: number, z: number, w: number): Vector4
    (): Vector4
    /** @noSelf */
    'new'(vector: Vector4): Vector4
    /** @noSelf */
    'new'(vector: Vector4): Vector4
    /** @noSelf */
    'new'(vector: Vector3, w: number): Vector4
    /** @noSelf */
    'new'(vector: Vector3, w: number): Vector4
    /** @noSelf */
    'new'(x: number, y: number, z: number, w: number): Vector4
    /** @noSelf */
    'new'(x: number, y: number, z: number, w: number): Vector4
    /** @noSelf */
    'new'(): Vector4
  }
  function VectorLerp(lhs: Vector4, rhs: Vector4, t: Vector4): Vector4
  function VectorMin(lhs: Vector4, rhs: Vector4): Vector4
  function VectorMax(lhs: Vector4, rhs: Vector4): Vector4
  function VectorFloor(vec: Vector4): Vector4
  function VectorRound(vec: Vector4): Vector4
  function VectorCeil(vec: Vector4): Vector4
}
