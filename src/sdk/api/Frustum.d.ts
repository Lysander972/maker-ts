/** @noSelf */
declare module 'maker/internal' {
  type FrustumPlane = number
  const PLANE_NEAR: FrustumPlane
  const PLANE_LEFT: FrustumPlane
  const PLANE_RIGHT: FrustumPlane
  const PLANE_UP: FrustumPlane
  const PLANE_DOWN: FrustumPlane
  const PLANE_FAR: FrustumPlane
  interface Frustum {
    Define(
      fov: number,
      aspectRatio: number,
      zoom: number,
      nearZ: number,
      farZ: number,
      transform?: Matrix3x4,
    ): undefined
    Define(near: Vector3, far: Vector3, transform?: Matrix3x4): undefined
    Define(box: BoundingBox, transform?: Matrix3x4): undefined
    Define(projection: Matrix4): undefined
    DefineOrtho(
      orthoSize: number,
      aspectRatio: number,
      zoom: number,
      nearZ: number,
      farZ: number,
      transform?: Matrix3x4,
    ): undefined
    DefineSplit(projection: Matrix4, near: number, far: number): undefined
    Transform(transform: Matrix3): undefined
    Transform(transform: Matrix3x4): undefined
    IsInside(point: Vector3): Intersection
    IsInside(sphere: Sphere): Intersection
    IsInside(box: BoundingBox): Intersection
    IsInsideFast(sphere: Sphere): Intersection
    IsInsideFast(box: BoundingBox): Intersection
    Distance(point: Vector3): number
    Transformed(transform: Matrix3): Frustum
    Transformed(transform: Matrix3x4): Frustum
    Projected(transform: Matrix4): Rect
    UpdatePlanes(): undefined
  }
  const Frustum: {
    (frustum: Frustum): Frustum
    (): Frustum
    /** @noSelf */
    'new'(frustum: Frustum): Frustum
    /** @noSelf */
    'new'(frustum: Frustum): Frustum
    /** @noSelf */
    'new'(): Frustum
  }
  const NUM_FRUSTUM_PLANES: number
  const NUM_FRUSTUM_VERTICES: number
}
