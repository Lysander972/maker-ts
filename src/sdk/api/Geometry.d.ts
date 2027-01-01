/** @noSelf */
declare module 'maker/internal' {
  interface Geometry extends Omit<
    Object,
    | 'numVertexBuffers'
    | 'indexBuffer'
    | 'primitiveType'
    | 'indexStart'
    | 'indexCount'
    | 'vertexStart'
    | 'vertexCount'
    | 'lodDistance'
    | 'empty'
    | 'SetNumVertexBuffers'
    | 'SetVertexBuffer'
    | 'SetIndexBuffer'
    | 'SetDrawRange'
    | 'SetDrawRange'
    | 'SetLodDistance'
    | 'GetNumVertexBuffers'
    | 'GetVertexBuffer'
    | 'GetIndexBuffer'
    | 'GetPrimitiveType'
    | 'GetIndexStart'
    | 'GetIndexCount'
    | 'GetVertexStart'
    | 'GetVertexCount'
    | 'GetLodDistance'
    | 'IsEmpty'
  > {
    numVertexBuffers: number
    indexBuffer: IndexBuffer
    primitiveType: PrimitiveType
    indexStart: number
    indexCount: number
    vertexStart: number
    vertexCount: number
    lodDistance: number
    empty: boolean
    SetNumVertexBuffers(num: number): boolean
    SetVertexBuffer(index: number, buffer: VertexBuffer): boolean
    SetIndexBuffer(buffer: IndexBuffer): LuaMultiReturn<[undefined]>
    SetDrawRange(
      type: PrimitiveType,
      indexStart: number,
      indexCount: number,
      getUsedVertexRange?: boolean,
    ): boolean
    SetDrawRange(
      type: PrimitiveType,
      indexStart: number,
      indexCount: number,
      vertexStart: number,
      vertexCount: number,
      checkIllegal?: boolean,
    ): boolean
    SetLodDistance(distance: number): LuaMultiReturn<[undefined]>
    GetNumVertexBuffers(): number
    GetVertexBuffer(index: number): VertexBuffer
    GetIndexBuffer(): IndexBuffer
    GetPrimitiveType(): PrimitiveType
    GetIndexStart(): number
    GetIndexCount(): number
    GetVertexStart(): number
    GetVertexCount(): number
    GetLodDistance(): number
    IsEmpty(): boolean
  }
  const Geometry: {
    (): Geometry
    /** @noSelf */
    'new'(): Geometry
  }
}
