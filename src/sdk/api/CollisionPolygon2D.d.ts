/** @noSelf */
declare module 'maker/internal' {
  interface CollisionPolygon2D extends Omit<
    CollisionShape2D,
    'vertexCount' | 'SetVertexCount' | 'SetVertex' | 'SetVertices' | 'GetVertexCount' | 'GetVertex'
  > {
    vertexCount: number
    SetVertexCount(count: number): undefined
    SetVertex(index: number, vertex: Vector2): undefined
    SetVertices(vertices: ReadonlyArray<Vector2>): undefined
    GetVertexCount(): number
    GetVertex(index: number): Vector2
  }
  const CollisionPolygon2D: {}
}
