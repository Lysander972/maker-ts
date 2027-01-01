/** @noSelf */
declare module 'maker/internal' {
  interface VertexBuffer extends Omit<
    Object,
    | 'shadowed'
    | 'dynamic'
    | 'vertexCount'
    | 'vertexSize'
    | 'elementMask'
    | 'SetShadowed'
    | 'SetSize'
    | 'SetSize'
    | 'SetData'
    | 'SetDataRange'
    | 'GetData'
    | 'IsShadowed'
    | 'IsDynamic'
    | 'GetVertexCount'
    | 'GetVertexSize'
    | 'GetElements'
    | 'HasElement'
    | 'HasElement'
    | 'GetElementOffset'
    | 'GetElementOffset'
    | 'GetElementMask'
  > {
    shadowed: boolean
    dynamic: boolean
    vertexCount: number
    vertexSize: number
    elementMask: number
    SetShadowed(enable: boolean): LuaMultiReturn<[undefined]>
    SetSize(vertexCount: number, elements: ReadonlyArray<VertexElement>, dynamic?: boolean): boolean
    SetSize(vertexCount: number, elementMask: number, dynamic?: boolean): boolean
    SetData(data: VectorBuffer): boolean
    SetDataRange(data: VectorBuffer, start: number, count: number, discard?: boolean): boolean
    GetData(): VectorBuffer
    IsShadowed(): boolean
    IsDynamic(): boolean
    GetVertexCount(): number
    GetVertexSize(): number
    GetElements(): ReadonlyArray<VertexElement>
    /** @param index - unsigned char */
    HasElement(semantic: VertexElementSemantic, index?: number): boolean
    /** @param index - unsigned char */
    HasElement(type: VertexElementType, semantic: VertexElementSemantic, index?: number): boolean
    /** @param index - unsigned char */
    GetElementOffset(semantic: VertexElementSemantic, index?: number): number
    /** @param index - unsigned char */
    GetElementOffset(
      type: VertexElementType,
      semantic: VertexElementSemantic,
      index?: number,
    ): number
    GetElementMask(): number
  }
  const VertexBuffer: {
    (): VertexBuffer
    /** @noSelf */
    'new'(): VertexBuffer
  }
}
