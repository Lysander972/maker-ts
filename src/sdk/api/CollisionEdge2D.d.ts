/** @noSelf */
declare module 'maker/internal' {
  interface CollisionEdge2D extends Omit<
    CollisionShape2D,
    | 'vertex1'
    | 'vertex2'
    | 'SetVertex1'
    | 'SetVertex2'
    | 'SetVertices'
    | 'GetVertex1'
    | 'GetVertex2'
  > {
    vertex1: Vector2
    vertex2: Vector2
    SetVertex1(vertex: Vector2): LuaMultiReturn<[undefined]>
    SetVertex2(vertex: Vector2): LuaMultiReturn<[undefined]>
    SetVertices(vertex1: Vector2, vertex2: Vector2): LuaMultiReturn<[undefined]>
    GetVertex1(): Vector2
    GetVertex2(): Vector2
  }
  const CollisionEdge2D: {}
}
