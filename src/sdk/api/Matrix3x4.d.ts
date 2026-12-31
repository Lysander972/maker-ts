/** @noSelf */
declare module 'maker/internal' {
  interface Matrix3x4 {
    // @operator eq(Matrix3x4): boolean
    // @operator mul(Vector3): Vector3
    // @operator mul(Vector4): Vector3
    // @operator add(number): Matrix3x4
    // @operator add(Matrix3x4): Matrix3x4
    // @operator sub(Matrix3x4): Matrix3x4
    // @operator mul(number): Matrix3x4
    // @operator mul(Matrix3x4): Matrix3x4
    // @operator div(number): Matrix3x4
    // @operator mul(Matrix4): Matrix4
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
    rotationMatrix: Matrix3
    translation: Vector3
    rotation: Quaternion
    scale: Vector3
    ZERO: Matrix3x4
    IDENTITY: Matrix3x4
    SetTranslation(translation: Vector3): undefined
    SetRotation(rotation: Matrix3): undefined
    SetScale(scale: Vector3): undefined
    SetScale(scale: number): undefined
    ToMatrix3(): Matrix3
    ToMatrix4(): Matrix4
    RotationMatrix(): Matrix3
    Translation(): Vector3
    Rotation(): Quaternion
    Scale(): Vector3
    Equals(rhs: Matrix3x4): boolean
    Decompose(translation: Vector3, rotation: Quaternion, scale: Vector3): undefined
    Inverse(): Matrix3x4
    ToString(): string
  }
  const Matrix3x4: {
    (matrix: Matrix3x4): Matrix3x4
    (matrix: Matrix3): Matrix3x4
    (matrix: Matrix4): Matrix3x4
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
    ): Matrix3x4
    (translation: Vector3, rotation: Quaternion, scale: number): Matrix3x4
    (translation: Vector3, rotation: Quaternion, scale: Vector3): Matrix3x4
    (): Matrix3x4
    /** @noSelf */
    'new'(matrix: Matrix3x4): Matrix3x4
    /** @noSelf */
    'new'(matrix: Matrix3x4): Matrix3x4
    /** @noSelf */
    'new'(matrix: Matrix3): Matrix3x4
    /** @noSelf */
    'new'(matrix: Matrix3): Matrix3x4
    /** @noSelf */
    'new'(matrix: Matrix4): Matrix3x4
    /** @noSelf */
    'new'(matrix: Matrix4): Matrix3x4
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
    ): Matrix3x4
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
    ): Matrix3x4
    /** @noSelf */
    'new'(translation: Vector3, rotation: Quaternion, scale: number): Matrix3x4
    /** @noSelf */
    'new'(translation: Vector3, rotation: Quaternion, scale: number): Matrix3x4
    /** @noSelf */
    'new'(translation: Vector3, rotation: Quaternion, scale: Vector3): Matrix3x4
    /** @noSelf */
    'new'(translation: Vector3, rotation: Quaternion, scale: Vector3): Matrix3x4
    /** @noSelf */
    'new'(): Matrix3x4
  }
}
