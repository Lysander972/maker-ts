/** @noSelf */
declare module 'maker/internal' {
  interface Sphere {
    // @operator eq(Sphere): boolean
    center: Vector3
    radius: number
    Define(sphere: Sphere): undefined
    Define(center: Vector3, radius: number): undefined
    Define(box: BoundingBox): undefined
    Define(frustum: Frustum): undefined
    Define(poly: Polyhedron): undefined
    Merge(point: Vector3): undefined
    Merge(box: BoundingBox): undefined
    Merge(frustum: Frustum): undefined
    Merge(poly: Polyhedron): undefined
    Merge(sphere: Sphere): undefined
    Clear(): undefined
    Defined(): boolean
    IsInside(point: Vector3): Intersection
    IsInside(sphere: Sphere): Intersection
    IsInside(box: BoundingBox): Intersection
    IsInsideFast(sphere: Sphere): Intersection
    IsInsideFast(box: BoundingBox): Intersection
    Distance(point: Vector3): number
    GetLocalPoint(theta: number, phi: number): Vector3
    GetPoint(theta: number, phi: number): Vector3
  }
  const Sphere: {
    (sphere: Sphere): Sphere
    (center: Vector3, radius: number): Sphere
    (box: BoundingBox): Sphere
    (frustum: Frustum): Sphere
    (poly: Polyhedron): Sphere
    (): Sphere
    /** @noSelf */
    'new'(sphere: Sphere): Sphere
    /** @noSelf */
    'new'(sphere: Sphere): Sphere
    /** @noSelf */
    'new'(center: Vector3, radius: number): Sphere
    /** @noSelf */
    'new'(center: Vector3, radius: number): Sphere
    /** @noSelf */
    'new'(box: BoundingBox): Sphere
    /** @noSelf */
    'new'(box: BoundingBox): Sphere
    /** @noSelf */
    'new'(frustum: Frustum): Sphere
    /** @noSelf */
    'new'(frustum: Frustum): Sphere
    /** @noSelf */
    'new'(poly: Polyhedron): Sphere
    /** @noSelf */
    'new'(poly: Polyhedron): Sphere
    /** @noSelf */
    'new'(): Sphere
  }
}
