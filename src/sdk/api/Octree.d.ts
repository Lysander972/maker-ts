/** @noSelf */
declare module 'maker/internal' {
  interface Octree extends Omit<
    Component,
    | 'numLevels'
    | 'SetSize'
    | 'AddManualDrawable'
    | 'RemoveManualDrawable'
    | 'GetDrawables'
    | 'GetDrawables'
    | 'GetDrawables'
    | 'GetDrawables'
    | 'GetAllDrawables'
    | 'Raycast'
    | 'RaycastSingle'
    | 'GetNumLevels'
    | 'QueueUpdate'
    | 'DrawDebugGeometry'
  > {
    numLevels: number
    SetSize(box: BoundingBox, numLevels: number): undefined
    AddManualDrawable(drawable: Drawable): undefined
    RemoveManualDrawable(drawable: Drawable): undefined
    GetDrawables(
      point: Vector3,
      drawableFlags?: number,
      viewMask?: number,
    ): ReadonlyArray<OctreeQueryResult>
    GetDrawables(
      box: BoundingBox,
      drawableFlags?: number,
      viewMask?: number,
    ): ReadonlyArray<OctreeQueryResult>
    GetDrawables(
      frustum: Frustum,
      drawableFlags?: number,
      viewMask?: number,
    ): ReadonlyArray<OctreeQueryResult>
    GetDrawables(
      sphere: Sphere,
      drawableFlags?: number,
      viewMask?: number,
    ): ReadonlyArray<OctreeQueryResult>
    GetAllDrawables(drawableFlags?: number, viewMask?: number): ReadonlyArray<OctreeQueryResult>
    Raycast(
      ray: Ray,
      level: RayQueryLevel,
      maxDistance: number,
      drawableFlags: number,
      viewMask?: number,
    ): ReadonlyArray<RayQueryResult>
    RaycastSingle(
      ray: Ray,
      level: RayQueryLevel,
      maxDistance: number,
      drawableFlags: number,
      viewMask?: number,
    ): RayQueryResult
    GetNumLevels(): number
    QueueUpdate(drawable: Drawable): undefined
    DrawDebugGeometry(depthTest: boolean): undefined
  }
  const Octree: {}
}
