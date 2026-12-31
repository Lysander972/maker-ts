/** @noSelf */
declare module 'maker/internal' {
  interface CollisionChain2D extends Omit<
    CollisionShape2D,
    | 'loop'
    | 'vertexCount'
    | 'SetLoop'
    | 'SetVertexCount'
    | 'SetVertex'
    | 'SetVertices'
    | 'GetLoop'
    | 'GetVertexCount'
    | 'GetVertex'
  > {
    loop: boolean
    vertexCount: number
    SetLoop(loop: boolean): undefined
    SetVertexCount(count: number): undefined
    SetVertex(index: number, vertex: Vector2): undefined
    SetVertices(vertices: ReadonlyArray<Vector2>): undefined
    GetLoop(): boolean
    GetVertexCount(): number
    GetVertex(index: number): Vector2
  }
  const CollisionChain2D: {}
}
