/** @noSelf */
declare module 'maker/internal' {
  interface BoundingBox {
    // @operator eq(BoundingBox): boolean
    min: Vector3
    max: Vector3
    center: Vector3
    size: Vector3
    halfSize: Vector3
    Define(box: BoundingBox): undefined
    Define(rect: Rect): undefined
    Define(min: Vector3, max: Vector3): undefined
    Define(min: number, max: number): undefined
    Define(point: Vector3): undefined
    Define(frustum: Frustum): undefined
    Define(poly: Polyhedron): undefined
    Define(sphere: Sphere): undefined
    Merge(point: Vector3): undefined
    Merge(box: BoundingBox): undefined
    Merge(frustum: Frustum): undefined
    Merge(poly: Polyhedron): undefined
    Merge(sphere: Sphere): undefined
    Clip(box: BoundingBox): undefined
    Transform(transform: Matrix3): undefined
    Transform(transform: Matrix3x4): undefined
    Clear(): undefined
    Defined(): boolean
    Center(): Vector3
    Size(): Vector3
    HalfSize(): Vector3
    Transformed(transform: Matrix3): BoundingBox
    Transformed(transform: Matrix3x4): BoundingBox
    Projected(projection: Matrix4): Rect
    DistanceToPoint(point: Vector3): number
    IsInside(point: Vector3): Intersection
    IsInside(box: BoundingBox): Intersection
    IsInside(sphere: Sphere): Intersection
    IsInsideFast(box: BoundingBox): Intersection
    IsInsideFast(sphere: Sphere): Intersection
    ToString(): string
  }
  const BoundingBox: {
    (box: BoundingBox): BoundingBox
    (rect: Rect): BoundingBox
    (min: Vector3, max: Vector3): BoundingBox
    (min: number, max: number): BoundingBox
    (frustum: Frustum): BoundingBox
    (poly: Polyhedron): BoundingBox
    (sphere: Sphere): BoundingBox
    (): BoundingBox
    /** @noSelf */
    'new'(box: BoundingBox): BoundingBox
    /** @noSelf */
    'new'(box: BoundingBox): BoundingBox
    /** @noSelf */
    'new'(rect: Rect): BoundingBox
    /** @noSelf */
    'new'(rect: Rect): BoundingBox
    /** @noSelf */
    'new'(min: Vector3, max: Vector3): BoundingBox
    /** @noSelf */
    'new'(min: Vector3, max: Vector3): BoundingBox
    /** @noSelf */
    'new'(min: number, max: number): BoundingBox
    /** @noSelf */
    'new'(min: number, max: number): BoundingBox
    /** @noSelf */
    'new'(frustum: Frustum): BoundingBox
    /** @noSelf */
    'new'(frustum: Frustum): BoundingBox
    /** @noSelf */
    'new'(poly: Polyhedron): BoundingBox
    /** @noSelf */
    'new'(poly: Polyhedron): BoundingBox
    /** @noSelf */
    'new'(sphere: Sphere): BoundingBox
    /** @noSelf */
    'new'(sphere: Sphere): BoundingBox
    /** @noSelf */
    'new'(): BoundingBox
  }
}
