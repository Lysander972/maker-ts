/** @noSelf */
declare module 'maker/internal' {
  interface CollisionPolygon2D extends Omit<
    CollisionShape2D,
    'vertexCount' | 'SetVertexCount' | 'SetVertex' | 'SetVertices' | 'GetVertexCount' | 'GetVertex'
  > {
    vertexCount: number
    SetVertexCount(count: number): LuaMultiReturn<[undefined]>
    SetVertex(index: number, vertex: Vector2): LuaMultiReturn<[undefined]>
    SetVertices(vertices: ReadonlyArray<Vector2>): LuaMultiReturn<[undefined]>
    GetVertexCount(): number
    GetVertex(index: number): Vector2
  }
  const CollisionPolygon2D: {}
}
