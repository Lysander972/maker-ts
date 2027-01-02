/** @noSelf */
declare module 'maker/internal' {
  interface Vector3 {
    // @operator eq(Vector3): boolean
    // @operator add(number): Vector3
    // @operator add(Vector3): Vector3
    // @operator unm: Vector3
    // @operator sub(Vector3): Vector3
    // @operator mul(number): Vector3
    // @operator mul(Vector3): Vector3
    // @operator div(number): Vector3
    // @operator div(Vector3): Vector3
    x: number
    y: number
    z: number
    length: number
    lengthSquared: number
    normalized: Vector3
    abs: Vector3
    ZERO: Vector3
    LEFT: Vector3
    RIGHT: Vector3
    UP: Vector3
    DOWN: Vector3
    FORWARD: Vector3
    BACK: Vector3
    ONE: Vector3
    Length(): number
    LengthSquared(): number
    DotProduct(rhs: Vector3): number
    AbsDotProduct(rhs: Vector3): number
    ProjectOntoAxis(axis: Vector3): number
    ProjectOntoPlane(origin: Vector3, normal: Vector3): Vector3
    ProjectOntoLine(from: Vector3, to: Vector3, clamped?: boolean): Vector3
    DistanceToPoint(point: Vector3): number
    DistanceToPlane(origin: Vector3, normal: Vector3): number
    Orthogonalize(axis: Vector3): Vector3
    CrossProduct(rhs: Vector3): Vector3
    Abs(): Vector3
    Lerp(rhs: Vector3, t: number): Vector3
    Equals(rhs: Vector3): boolean
    IsNaN(): boolean
    Angle(rhs: Vector3): number
    Normalized(): Vector3
    ToString(): string
  }
  const Vector3: {
    /** @luaParameterTypes Vector3 */
    (vector: Vector3): Vector3
    /** @luaParameterTypes Vector2,number */
    (vector: Vector2, z: number): Vector3
    /** @luaParameterTypes Vector2 */
    (vector: Vector2): Vector3
    (x: number, y: number, z: number): Vector3
    (x: number, y: number): Vector3
    (): Vector3
    /**
     * @luaParameterTypes Vector3
     * @noSelf
     */
    'new'(vector: Vector3): Vector3
    /**
     * @luaParameterTypes Vector2,number
     * @noSelf
     */
    'new'(vector: Vector2, z: number): Vector3
    /**
     * @luaParameterTypes Vector2
     * @noSelf
     */
    'new'(vector: Vector2): Vector3
    /** @noSelf */
    'new'(x: number, y: number, z: number): Vector3
    /** @noSelf */
    'new'(x: number, y: number): Vector3
    /** @noSelf */
    'new'(): Vector3
  }
  interface IntVector3 {
    // @operator eq(IntVector3): boolean
    // @operator add(IntVector3): IntVector3
    // @operator unm: IntVector3
    // @operator sub(IntVector3): IntVector3
    // @operator mul(integer): IntVector3
    // @operator mul(IntVector3): IntVector3
    // @operator div(integer): IntVector3
    // @operator div(IntVector3): IntVector3
    x: number
    y: number
    z: number
    ZERO: IntVector3
    LEFT: IntVector3
    RIGHT: IntVector3
    UP: IntVector3
    DOWN: IntVector3
    FORWARD: IntVector3
    BACK: IntVector3
    ONE: IntVector3
    ToString(): string
    ToHash(): number
    Length(): number
  }
  const IntVector3: {
    /** @luaParameterTypes integer,integer,integer */
    (x: number, y: number, z: number): IntVector3
    /** @luaParameterTypes IntVector3 */
    (rhs: IntVector3): IntVector3
    (): IntVector3
    /**
     * @luaParameterTypes integer,integer,integer
     * @noSelf
     */
    'new'(x: number, y: number, z: number): IntVector3
    /**
     * @luaParameterTypes IntVector3
     * @noSelf
     */
    'new'(rhs: IntVector3): IntVector3
    /** @noSelf */
    'new'(): IntVector3
  }
  function VectorLerp(lhs: Vector3, rhs: Vector3, t: Vector3): Vector3
  function VectorMin(lhs: Vector3, rhs: Vector3): Vector3
  function VectorMax(lhs: Vector3, rhs: Vector3): Vector3
  function VectorFloor(vec: Vector3): Vector3
  function VectorRound(vec: Vector3): Vector3
  function VectorCeil(vec: Vector3): Vector3
  function VectorFloorToInt(vec: Vector3): IntVector3
  function VectorRoundToInt(vec: Vector3): IntVector3
  function VectorCeilToInt(vec: Vector3): IntVector3
  function VectorMin(lhs: IntVector3, rhs: IntVector3): IntVector3
  function VectorMax(lhs: IntVector3, rhs: IntVector3): IntVector3
  function StableRandom(seed: Vector3): number
}
