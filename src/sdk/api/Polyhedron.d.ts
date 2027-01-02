/** @noSelf */
declare module 'maker/internal' {
  interface Polyhedron {
    empty: boolean
    Define(box: BoundingBox): LuaMultiReturn<[undefined]>
    Define(frustum: Frustum): LuaMultiReturn<[undefined]>
    AddFace(v0: Vector3, v1: Vector3, v2: Vector3): LuaMultiReturn<[undefined]>
    AddFace(v0: Vector3, v1: Vector3, v2: Vector3, v3: Vector3): LuaMultiReturn<[undefined]>
    Clip(plane: Plane): LuaMultiReturn<[undefined]>
    Clip(box: BoundingBox): LuaMultiReturn<[undefined]>
    Clip(box: Frustum): LuaMultiReturn<[undefined]>
    Clear(): LuaMultiReturn<[undefined]>
    Transform(transform: Matrix3): LuaMultiReturn<[undefined]>
    Transform(transform: Matrix3x4): LuaMultiReturn<[undefined]>
    Transformed(transform: Matrix3): Polyhedron
    Transformed(transform: Matrix3x4): Polyhedron
    Empty(): boolean
  }
  const Polyhedron: {
    /** @luaParameterTypes Polyhedron */
    (polyhedron: Polyhedron): Polyhedron
    /** @luaParameterTypes BoundingBox */
    (box: BoundingBox): Polyhedron
    /** @luaParameterTypes Frustum */
    (frustum: Frustum): Polyhedron
    (): Polyhedron
    /**
     * @luaParameterTypes Polyhedron
     * @noSelf
     */
    'new'(polyhedron: Polyhedron): Polyhedron
    /**
     * @luaParameterTypes BoundingBox
     * @noSelf
     */
    'new'(box: BoundingBox): Polyhedron
    /**
     * @luaParameterTypes Frustum
     * @noSelf
     */
    'new'(frustum: Frustum): Polyhedron
    /** @noSelf */
    'new'(): Polyhedron
  }
}
