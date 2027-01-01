/** @noSelf */
declare module 'maker/internal' {
  interface IndexBuffer extends Omit<
    Object,
    | 'shadowed'
    | 'dynamic'
    | 'indexCount'
    | 'indexSize'
    | 'SetShadowed'
    | 'SetSize'
    | 'SetData'
    | 'SetDataRange'
    | 'GetData'
    | 'IsShadowed'
    | 'IsDynamic'
    | 'GetIndexCount'
    | 'GetIndexSize'
  > {
    shadowed: boolean
    dynamic: boolean
    indexCount: number
    indexSize: number
    SetShadowed(enable: boolean): LuaMultiReturn<[undefined]>
    SetSize(indexCount: number, largeIndices: boolean, dynamic?: boolean): boolean
    SetData(data: VectorBuffer): boolean
    SetDataRange(data: VectorBuffer, start: number, count: number, discard?: boolean): boolean
    GetData(): VectorBuffer
    IsShadowed(): boolean
    IsDynamic(): boolean
    GetIndexCount(): number
    GetIndexSize(): number
  }
  const IndexBuffer: {
    (): IndexBuffer
    /** @noSelf */
    'new'(): IndexBuffer
  }
}
