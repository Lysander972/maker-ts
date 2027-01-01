/** @noSelf */
declare module 'maker/internal' {
  /** RayQueryLevel enum values */
  type RayQueryLevel = number
  const RAY_AABB: RayQueryLevel
  const RAY_OBB: RayQueryLevel
  const RAY_TRIANGLE: RayQueryLevel
  const RAY_TRIANGLE_UV: RayQueryLevel
  const RAY_CONVEXHULL: RayQueryLevel
  interface OctreeQueryResult {
    drawable: Drawable
    node: Node
  }
  const OctreeQueryResult: {
    (): OctreeQueryResult
    /** @noSelf */
    'new'(): OctreeQueryResult
  }
  interface RayQueryResult {
    position: Vector3
    normal: Vector3
    textureUV: Vector2
    distance: number
    drawable: Drawable
    node: Node
    subObject: number
  }
  const RayQueryResult: {
    (): RayQueryResult
    /** @noSelf */
    'new'(): RayQueryResult
  }
}
