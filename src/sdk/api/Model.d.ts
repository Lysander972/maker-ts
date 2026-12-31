/** @noSelf */
declare module 'maker/internal' {
  interface ModelMorph {
    name: string
    nameHash: StringHash | string
  }
  const ModelMorph: {}
  interface Model extends Omit<
    ResourceWithMetadata,
    | 'boundingBox'
    | 'skeleton'
    | 'numGeometries'
    | 'numMorphs'
    | 'Clone'
    | 'SetBoundingBox'
    | 'SetVertexBuffers'
    | 'SetIndexBuffers'
    | 'SetNumGeometries'
    | 'SetNumGeometryLodLevels'
    | 'SetGeometry'
    | 'SetGeometryCenter'
    | 'GetBoundingBox'
    | 'GetSkeleton'
    | 'GetNumGeometries'
    | 'GetNumGeometryLodLevels'
    | 'GetGeometry'
    | 'GetGeometryCenter'
    | 'GetNumMorphs'
    | 'GetMorph'
    | 'GetMorph'
    | 'GetMorph'
    | 'GetMorphRangeStart'
    | 'GetMorphRangeCount'
    | 'SetVertexBuffers'
    | 'SetVertexBuffers'
  > {
    boundingBox: BoundingBox
    skeleton: Skeleton
    numGeometries: number
    numMorphs: number
    Clone(cloneName?: string): Model
    SetBoundingBox(box: BoundingBox): undefined
    SetVertexBuffers(
      buffers: ReadonlyArray<VertexBuffer>,
      morphRangeStarts: ReadonlyArray<number>,
      morphRangeCounts: ReadonlyArray<number>,
    ): boolean
    SetIndexBuffers(buffers: ReadonlyArray<IndexBuffer>): boolean
    SetNumGeometries(num: number): undefined
    SetNumGeometryLodLevels(index: number, num: number): boolean
    SetGeometry(index: number, lodLevel: number, geometry: Geometry): boolean
    SetGeometryCenter(index: number, center: Vector3): boolean
    GetBoundingBox(): BoundingBox
    GetSkeleton(): Skeleton
    GetNumGeometries(): number
    GetNumGeometryLodLevels(index: number): number
    GetGeometry(index: number, lodLevel: number): Geometry
    GetGeometryCenter(index: number): Vector3
    GetNumMorphs(): number
    GetMorph(name: string): ModelMorph
    GetMorph(nameHash: StringHash | string): ModelMorph
    GetMorph(index: number): ModelMorph
    GetMorphRangeStart(bufferIndex: number): number
    GetMorphRangeCount(bufferIndex: number): number
    SetVertexBuffers(
      buffers: ReadonlyArray<VertexBuffer>,
      morphRangeStarts: ReadonlyArray<number>,
      morphRangeCounts: ReadonlyArray<number>,
    ): boolean
    SetVertexBuffers(
      buffers: ReadonlyArray<VertexBuffer>,
      morphRangeStarts: ReadonlyArray<number>,
      morphRangeCounts: ReadonlyArray<number>,
    ): boolean
  }
  const Model: {
    (): Model
    /** @noSelf */
    'new'(): Model
  }
}
