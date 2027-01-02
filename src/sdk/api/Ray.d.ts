/** @noSelf */
declare module 'maker/internal' {
  interface Ray {
    // @operator eq(Ray): boolean
    origin: Vector3
    direction: Vector3
    Define(origin: Vector3, direction: Vector3): LuaMultiReturn<[undefined]>
    Project(point: Vector3): Vector3
    Distance(point: Vector3): number
    ClosestPoint(ray: Ray): Vector3
    HitDistance(plane: Plane): number
    HitDistance(box: BoundingBox): number
    HitDistance(frustum: Frustum, solidInside?: boolean): number
    HitDistance(sphere: Sphere): number
    HitDistance(v0: Vector3, v1: Vector3, v2: Vector3): number
    Transformed(transform: Matrix3x4): Ray
  }
  const Ray: {
    /** @luaParameterTypes Vector3,Vector3 */
    (origin: Vector3, direction: Vector3): Ray
    /** @luaParameterTypes Ray */
    (ray: Ray): Ray
    (): Ray
    /**
     * @luaParameterTypes Vector3,Vector3
     * @noSelf
     */
    'new'(origin: Vector3, direction: Vector3): Ray
    /**
     * @luaParameterTypes Ray
     * @noSelf
     */
    'new'(ray: Ray): Ray
    /** @noSelf */
    'new'(): Ray
  }
}
