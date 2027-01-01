/** @noSelf */
declare module 'maker/internal' {
  interface Model extends Omit<
    ResourceWithMetadata,
    | 'boundingBox'
    | 'skeleton'
    | 'numGeometries'
    | 'numMorphs'
    | 'Clone'
    | 'SetBoundingBox'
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
  > {
    boundingBox: BoundingBox
    skeleton: Skeleton
    numGeometries: number
    numMorphs: number
    Clone(cloneName?: string): Model
    SetBoundingBox(box: BoundingBox): LuaMultiReturn<[undefined]>
    SetIndexBuffers(buffers: ReadonlyArray<IndexBuffer>): boolean
    SetNumGeometries(num: number): LuaMultiReturn<[undefined]>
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
    /** Return model-owned morph metadata by name, or nil if not found. */
    GetMorph(name: string): ModelMorph
    /** Return model-owned morph metadata by name hash, or nil if not found. */
    GetMorph(nameHash: StringHash | string): ModelMorph
    /** Return model-owned morph metadata by zero-based index, or nil if out of range. */
    GetMorph(index: number): ModelMorph
    GetMorphRangeStart(bufferIndex: number): number
    GetMorphRangeCount(bufferIndex: number): number
    /**
     * Set vertex buffers with morph range data
     * @param buffers - Array of vertex buffers
     * @param morphRangeStarts - Starting indices for morph ranges
     * @param morphRangeCounts - Counts for morph ranges
     * @returns True if successful
     */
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
