/** @noSelf */
declare module 'maker/internal' {
  interface Sphere {
    // @operator eq(Sphere): boolean
    center: Vector3
    radius: number
    Define(sphere: Sphere): LuaMultiReturn<[undefined]>
    Define(center: Vector3, radius: number): LuaMultiReturn<[undefined]>
    Define(box: BoundingBox): LuaMultiReturn<[undefined]>
    Define(frustum: Frustum): LuaMultiReturn<[undefined]>
    Define(poly: Polyhedron): LuaMultiReturn<[undefined]>
    Merge(point: Vector3): LuaMultiReturn<[undefined]>
    Merge(box: BoundingBox): LuaMultiReturn<[undefined]>
    Merge(frustum: Frustum): LuaMultiReturn<[undefined]>
    Merge(poly: Polyhedron): LuaMultiReturn<[undefined]>
    Merge(sphere: Sphere): LuaMultiReturn<[undefined]>
    Clear(): LuaMultiReturn<[undefined]>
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
    'new'(center: Vector3, radius: number): Sphere
    /** @noSelf */
    'new'(box: BoundingBox): Sphere
    /** @noSelf */
    'new'(frustum: Frustum): Sphere
    /** @noSelf */
    'new'(poly: Polyhedron): Sphere
    /** @noSelf */
    'new'(): Sphere
  }
}
