/** @noSelf */
declare module 'maker/internal' {
  interface Matrix2 {
    // @operator eq(Matrix2): boolean
    // @operator mul(Vector2): Vector2
    // @operator add(Matrix2): Matrix2
    // @operator sub(Matrix2): Matrix2
    // @operator mul(number): Matrix2
    // @operator mul(Matrix2): Matrix2
    m00: number
    m01: number
    m10: number
    m11: number
    ZERO: Matrix2
    IDENTITY: Matrix2
    SetScale(scale: Vector2): undefined
    SetScale(scale: number): undefined
    Scale(): Vector2
    Transpose(): Matrix2
    Scaled(scale: Vector2): Matrix2
    Equals(rhs: Matrix2): boolean
    Inverse(): Matrix2
    ToString(): string
  }
  const Matrix2: {
    (matrix: Matrix2): Matrix2
    (
      v00: number,
      v01: number,
      v02: number,
      v10: number,
      v11: number,
      v12: number,
      v20: number,
      v21: number,
      v22: number,
    ): Matrix2
    (): Matrix2
    /** @noSelf */
    'new'(matrix: Matrix2): Matrix2
    /** @noSelf */
    'new'(matrix: Matrix2): Matrix2
    /** @noSelf */
    'new'(
      v00: number,
      v01: number,
      v02: number,
      v10: number,
      v11: number,
      v12: number,
      v20: number,
      v21: number,
      v22: number,
    ): Matrix2
    /** @noSelf */
    'new'(
      v00: number,
      v01: number,
      v02: number,
      v10: number,
      v11: number,
      v12: number,
      v20: number,
      v21: number,
      v22: number,
    ): Matrix2
    /** @noSelf */
    'new'(): Matrix2
  }
}
