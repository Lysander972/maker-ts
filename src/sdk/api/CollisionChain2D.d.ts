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
    SetLoop(loop: boolean): LuaMultiReturn<[undefined]>
    SetVertexCount(count: number): LuaMultiReturn<[undefined]>
    SetVertex(index: number, vertex: Vector2): LuaMultiReturn<[undefined]>
    SetVertices(vertices: ReadonlyArray<Vector2>): LuaMultiReturn<[undefined]>
    GetLoop(): boolean
    GetVertexCount(): number
    GetVertex(index: number): Vector2
  }
  const CollisionChain2D: {}
}
