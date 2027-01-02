/** @noSelf */
declare module 'maker/internal' {
  interface BoundingBox {
    // @operator eq(BoundingBox): boolean
    min: Vector3
    max: Vector3
    center: Vector3
    size: Vector3
    halfSize: Vector3
    Define(box: BoundingBox): LuaMultiReturn<[undefined]>
    Define(rect: Rect): LuaMultiReturn<[undefined]>
    Define(min: Vector3, max: Vector3): LuaMultiReturn<[undefined]>
    Define(min: number, max: number): LuaMultiReturn<[undefined]>
    Define(point: Vector3): LuaMultiReturn<[undefined]>
    Define(frustum: Frustum): LuaMultiReturn<[undefined]>
    Define(poly: Polyhedron): LuaMultiReturn<[undefined]>
    Define(sphere: Sphere): LuaMultiReturn<[undefined]>
    Merge(point: Vector3): LuaMultiReturn<[undefined]>
    Merge(box: BoundingBox): LuaMultiReturn<[undefined]>
    Merge(frustum: Frustum): LuaMultiReturn<[undefined]>
    Merge(poly: Polyhedron): LuaMultiReturn<[undefined]>
    Merge(sphere: Sphere): LuaMultiReturn<[undefined]>
    Clip(box: BoundingBox): LuaMultiReturn<[undefined]>
    Transform(transform: Matrix3): LuaMultiReturn<[undefined]>
    Transform(transform: Matrix3x4): LuaMultiReturn<[undefined]>
    Clear(): LuaMultiReturn<[undefined]>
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
    /** @luaParameterTypes BoundingBox */
    (box: BoundingBox): BoundingBox
    /** @luaParameterTypes Rect */
    (rect: Rect): BoundingBox
    /** @luaParameterTypes Vector3,Vector3 */
    (min: Vector3, max: Vector3): BoundingBox
    (min: number, max: number): BoundingBox
    /** @luaParameterTypes Frustum */
    (frustum: Frustum): BoundingBox
    /** @luaParameterTypes Polyhedron */
    (poly: Polyhedron): BoundingBox
    /** @luaParameterTypes Sphere */
    (sphere: Sphere): BoundingBox
    (): BoundingBox
    /**
     * @luaParameterTypes BoundingBox
     * @noSelf
     */
    'new'(box: BoundingBox): BoundingBox
    /**
     * @luaParameterTypes Rect
     * @noSelf
     */
    'new'(rect: Rect): BoundingBox
    /**
     * @luaParameterTypes Vector3,Vector3
     * @noSelf
     */
    'new'(min: Vector3, max: Vector3): BoundingBox
    /** @noSelf */
    'new'(min: number, max: number): BoundingBox
    /**
     * @luaParameterTypes Frustum
     * @noSelf
     */
    'new'(frustum: Frustum): BoundingBox
    /**
     * @luaParameterTypes Polyhedron
     * @noSelf
     */
    'new'(poly: Polyhedron): BoundingBox
    /**
     * @luaParameterTypes Sphere
     * @noSelf
     */
    'new'(sphere: Sphere): BoundingBox
    /** @noSelf */
    'new'(): BoundingBox
  }
}
