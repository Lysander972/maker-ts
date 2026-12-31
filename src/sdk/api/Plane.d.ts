/** @noSelf */
declare module 'maker/internal' {
  interface Plane {
    normal: Vector3
    absNormal: Vector3
    d: number
    reflectionMatrix: Matrix3x4
    UP: Plane
    Define(v0: Vector3, v1: Vector3, v2: Vector3): undefined
    Define(normal: Vector3, point: Vector3): undefined
    Define(plane: Vector4): undefined
    Transform(transform: Matrix3): undefined
    Transform(transform: Matrix3x4): undefined
    Transform(transform: Matrix4): undefined
    Project(point: Vector3): Vector3
    Distance(point: Vector3): number
    Reflect(direction: Vector3): Vector3
    ReflectionMatrix(): Matrix3x4
    Transformed(transform: Matrix3): Plane
    Transformed(transform: Matrix3x4): Plane
    Transformed(transform: Matrix4): Plane
    ToVector4(): Vector4
  }
  const Plane: {
    (plane: Plane): Plane
    (v0: Vector3, v1: Vector3, v2: Vector3): Plane
    (normal: Vector3, point: Vector3): Plane
    (plane: Vector4): Plane
    (): Plane
    /** @noSelf */
    'new'(plane: Plane): Plane
    /** @noSelf */
    'new'(plane: Plane): Plane
    /** @noSelf */
    'new'(v0: Vector3, v1: Vector3, v2: Vector3): Plane
    /** @noSelf */
    'new'(v0: Vector3, v1: Vector3, v2: Vector3): Plane
    /** @noSelf */
    'new'(normal: Vector3, point: Vector3): Plane
    /** @noSelf */
    'new'(normal: Vector3, point: Vector3): Plane
    /** @noSelf */
    'new'(plane: Vector4): Plane
    /** @noSelf */
    'new'(plane: Vector4): Plane
    /** @noSelf */
    'new'(): Plane
  }
}
