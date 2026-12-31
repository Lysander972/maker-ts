/** @noSelf */
declare module 'maker/internal' {
  interface Matrix4 {
    // @operator eq(Matrix4): boolean
    // @operator mul(Vector3): Vector3
    // @operator mul(Vector4): Vector4
    // @operator add(Matrix4): Matrix4
    // @operator sub(Matrix4): Matrix4
    // @operator mul(number): Matrix4
    // @operator mul(Matrix4): Matrix4
    // @operator mul(Matrix3x4): Matrix4
    m00: number
    m01: number
    m02: number
    m03: number
    m10: number
    m11: number
    m12: number
    m13: number
    m20: number
    m21: number
    m22: number
    m23: number
    m30: number
    m31: number
    m32: number
    m33: number
    rotationMatrix: Matrix3
    translation: Vector3
    rotation: Quaternion
    scale: Vector3
    transpose: Matrix4
    inverse: Matrix4
    ZERO: Matrix4
    IDENTITY: Matrix4
    SetTranslation(translation: Vector3): undefined
    SetRotation(rotation: Matrix3): undefined
    SetScale(scale: Vector3): undefined
    SetScale(scale: number): undefined
    ToMatrix3(): Matrix3
    RotationMatrix(): Matrix3
    Translation(): Vector3
    Rotation(): Quaternion
    Scale(): Vector3
    Transpose(): Matrix4
    Equals(rhs: Matrix4): boolean
    Decompose(translation: Vector3, rotation: Quaternion, scale: Vector3): undefined
    Inverse(): Matrix4
    ToString(): string
  }
  const Matrix4: {
    (matrix: Matrix4): Matrix4
    (matrix: Matrix3): Matrix4
    (
      v00: number,
      v01: number,
      v02: number,
      v03: number,
      v10: number,
      v11: number,
      v12: number,
      v13: number,
      v20: number,
      v21: number,
      v22: number,
      v23: number,
      v30: number,
      v31: number,
      v32: number,
      v33: number,
    ): Matrix4
    (): Matrix4
    /** @noSelf */
    'new'(matrix: Matrix4): Matrix4
    /** @noSelf */
    'new'(matrix: Matrix4): Matrix4
    /** @noSelf */
    'new'(matrix: Matrix3): Matrix4
    /** @noSelf */
    'new'(matrix: Matrix3): Matrix4
    /** @noSelf */
    'new'(
      v00: number,
      v01: number,
      v02: number,
      v03: number,
      v10: number,
      v11: number,
      v12: number,
      v13: number,
      v20: number,
      v21: number,
      v22: number,
      v23: number,
      v30: number,
      v31: number,
      v32: number,
      v33: number,
    ): Matrix4
    /** @noSelf */
    'new'(
      v00: number,
      v01: number,
      v02: number,
      v03: number,
      v10: number,
      v11: number,
      v12: number,
      v13: number,
      v20: number,
      v21: number,
      v22: number,
      v23: number,
      v30: number,
      v31: number,
      v32: number,
      v33: number,
    ): Matrix4
    /** @noSelf */
    'new'(): Matrix4
  }
}
