/** @noSelf */
declare module 'maker/internal' {
  interface Polyhedron {
    empty: boolean
    Define(box: BoundingBox): undefined
    Define(frustum: Frustum): undefined
    AddFace(v0: Vector3, v1: Vector3, v2: Vector3): undefined
    AddFace(v0: Vector3, v1: Vector3, v2: Vector3, v3: Vector3): undefined
    Clip(plane: Plane): undefined
    Clip(box: BoundingBox): undefined
    Clip(box: Frustum): undefined
    Clear(): undefined
    Transform(transform: Matrix3): undefined
    Transform(transform: Matrix3x4): undefined
    Transformed(transform: Matrix3): Polyhedron
    Transformed(transform: Matrix3x4): Polyhedron
    Empty(): boolean
  }
  const Polyhedron: {
    (polyhedron: Polyhedron): Polyhedron
    (box: BoundingBox): Polyhedron
    (frustum: Frustum): Polyhedron
    (): Polyhedron
    /** @noSelf */
    'new'(polyhedron: Polyhedron): Polyhedron
    /** @noSelf */
    'new'(polyhedron: Polyhedron): Polyhedron
    /** @noSelf */
    'new'(box: BoundingBox): Polyhedron
    /** @noSelf */
    'new'(box: BoundingBox): Polyhedron
    /** @noSelf */
    'new'(frustum: Frustum): Polyhedron
    /** @noSelf */
    'new'(frustum: Frustum): Polyhedron
    /** @noSelf */
    'new'(): Polyhedron
  }
}
