/** @noSelf */
declare module 'maker/internal' {
  interface Matrix3 {
    // @operator eq(Matrix3): boolean
    // @operator mul(Vector3): Vector3
    // @operator add(Matrix3): Matrix3
    // @operator sub(Matrix3): Matrix3
    // @operator mul(number): Matrix3
    // @operator mul(Matrix3): Matrix3
    m00: number
    m01: number
    m02: number
    m10: number
    m11: number
    m12: number
    m20: number
    m21: number
    m22: number
    scale: Vector3
    transpose: Matrix3
    inverse: Matrix3
    ZERO: Matrix3
    IDENTITY: Matrix3
    SetScale(scale: Vector3): undefined
    SetScale(scale: number): undefined
    Scale(): Vector3
    Transpose(): Matrix3
    Scaled(scale: Vector3): Matrix3
    Equals(rhs: Matrix3): boolean
    Inverse(): Matrix3
    ToString(): string
  }
  const Matrix3: {
    (matrix: Matrix3): Matrix3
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
    ): Matrix3
    (): Matrix3
    /** @noSelf */
    'new'(matrix: Matrix3): Matrix3
    /** @noSelf */
    'new'(matrix: Matrix3): Matrix3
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
    ): Matrix3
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
    ): Matrix3
    /** @noSelf */
    'new'(): Matrix3
  }
}
