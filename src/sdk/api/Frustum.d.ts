/** @noSelf */
declare module 'maker/internal' {
  /** FrustumPlane enum values */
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
    ): LuaMultiReturn<[undefined]>
    Define(near: Vector3, far: Vector3, transform?: Matrix3x4): LuaMultiReturn<[undefined]>
    Define(box: BoundingBox, transform?: Matrix3x4): LuaMultiReturn<[undefined]>
    Define(projection: Matrix4): LuaMultiReturn<[undefined]>
    DefineOrtho(
      orthoSize: number,
      aspectRatio: number,
      zoom: number,
      nearZ: number,
      farZ: number,
      transform?: Matrix3x4,
    ): LuaMultiReturn<[undefined]>
    DefineSplit(projection: Matrix4, near: number, far: number): LuaMultiReturn<[undefined]>
    Transform(transform: Matrix3): LuaMultiReturn<[undefined]>
    Transform(transform: Matrix3x4): LuaMultiReturn<[undefined]>
    IsInside(point: Vector3): Intersection
    IsInside(sphere: Sphere): Intersection
    IsInside(box: BoundingBox): Intersection
    IsInsideFast(sphere: Sphere): Intersection
    IsInsideFast(box: BoundingBox): Intersection
    Distance(point: Vector3): number
    Transformed(transform: Matrix3): Frustum
    Transformed(transform: Matrix3x4): Frustum
    Projected(transform: Matrix4): Rect
    UpdatePlanes(): LuaMultiReturn<[undefined]>
  }
  const Frustum: {
    /** @luaParameterTypes Frustum */
    (frustum: Frustum): Frustum
    (): Frustum
    /**
     * @luaParameterTypes Frustum
     * @noSelf
     */
    'new'(frustum: Frustum): Frustum
    /** @noSelf */
    'new'(): Frustum
  }
  const NUM_FRUSTUM_PLANES: number
  const NUM_FRUSTUM_VERTICES: number
}
