/** @noSelf */
declare module 'maker/internal' {
  interface Vector2 {
    // @operator eq(Vector2): boolean
    // @operator add(number): Vector2
    // @operator add(Vector2): Vector2
    // @operator unm: Vector2
    // @operator sub(Vector2): Vector2
    // @operator mul(number): Vector2
    // @operator mul(Vector2): Vector2
    // @operator div(number): Vector2
    // @operator div(Vector2): Vector2
    x: number
    y: number
    length: number
    lengthSquared: number
    normalized: Vector2
    abs: Vector2
    ZERO: Vector2
    LEFT: Vector2
    RIGHT: Vector2
    UP: Vector2
    DOWN: Vector2
    ONE: Vector2
    Length(): number
    LengthSquared(): number
    DotProduct(rhs: Vector2): number
    AbsDotProduct(rhs: Vector2): number
    ProjectOntoAxis(axis: Vector2): number
    Angle(rhs: Vector2): number
    Abs(): Vector2
    Lerp(rhs: Vector2, t: number): Vector2
    Equals(rhs: Vector2): boolean
    IsNaN(): boolean
    Normalized(): Vector2
    ToString(): string
  }
  const Vector2: {
    /** @luaParameterTypes Vector2 */
    (vector: Vector2): Vector2
    (x: number, y: number): Vector2
    (): Vector2
    /**
     * @luaParameterTypes Vector2
     * @noSelf
     */
    'new'(vector: Vector2): Vector2
    /** @noSelf */
    'new'(x: number, y: number): Vector2
    /** @noSelf */
    'new'(): Vector2
  }
  interface IntVector2 {
    // @operator eq(IntVector2): boolean
    // @operator add(IntVector2): IntVector2
    // @operator unm: IntVector2
    // @operator sub(IntVector2): IntVector2
    // @operator mul(integer): IntVector2
    // @operator mul(IntVector2): IntVector2
    // @operator div(integer): IntVector2
    // @operator div(IntVector2): IntVector2
    x: number
    y: number
    ZERO: IntVector2
    LEFT: IntVector2
    RIGHT: IntVector2
    UP: IntVector2
    DOWN: IntVector2
    ONE: IntVector2
    ToString(): string
    ToHash(): number
    Length(): number
  }
  const IntVector2: {
    /** @luaParameterTypes integer,integer */
    (x: number, y: number): IntVector2
    /** @luaParameterTypes IntVector2 */
    (rhs: IntVector2): IntVector2
    (): IntVector2
    /**
     * @luaParameterTypes integer,integer
     * @noSelf
     */
    'new'(x: number, y: number): IntVector2
    /**
     * @luaParameterTypes IntVector2
     * @noSelf
     */
    'new'(rhs: IntVector2): IntVector2
    /** @noSelf */
    'new'(): IntVector2
  }
  function VectorLerp(lhs: Vector2, rhs: Vector2, t: Vector2): Vector2
  function VectorMin(lhs: Vector2, rhs: Vector2): Vector2
  function VectorMax(lhs: Vector2, rhs: Vector2): Vector2
  function VectorFloor(vec: Vector2): Vector2
  function VectorRound(vec: Vector2): Vector2
  function VectorCeil(vec: Vector2): Vector2
  function VectorFloorToInt(vec: Vector2): IntVector2
  function VectorRoundToInt(vec: Vector2): IntVector2
  function VectorCeilToInt(vec: Vector2): IntVector2
  function VectorMin(lhs: IntVector2, rhs: IntVector2): IntVector2
  function VectorMax(lhs: IntVector2, rhs: IntVector2): IntVector2
  function StableRandom(seed: Vector2): number
  function StableRandom(seed: number): number
}
