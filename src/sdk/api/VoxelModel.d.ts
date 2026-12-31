/** @noSelf */
declare module 'maker/internal' {
  interface VoxelModel extends Omit<
    Resource,
    | 'dimensions'
    | 'voxelCount'
    | 'GetDimensions'
    | 'GetIndexAt'
    | 'GetPaletteColor'
    | 'IsPaletteIndexUsed'
    | 'GetVoxelCount'
  > {
    dimensions: IntVector3
    voxelCount: number
    GetDimensions(): IntVector3
    GetIndexAt(x: number, y: number, z: number): number
    GetPaletteColor(index: number): Color
    IsPaletteIndexUsed(index: number): boolean
    GetVoxelCount(): number
  }
  const VoxelModel: {}
}
