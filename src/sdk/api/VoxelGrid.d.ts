/** @noSelf */
declare module 'maker/internal' {
  interface VoxelGrid {
    dimensions: IntVector3
    solidCount: number
    IsSolid(x: number, y: number, z: number): boolean
    SetSolid(x: number, y: number, z: number, solid: boolean): LuaMultiReturn<[undefined]>
    GetVoxelMaterial(x: number, y: number, z: number): number
    /** @param material - unsigned char */
    SetVoxelMaterial(x: number, y: number, z: number, material: number): LuaMultiReturn<[undefined]>
    /** @param material - unsigned char */
    PaintBox(
      x0: number,
      y0: number,
      z0: number,
      x1: number,
      y1: number,
      z1: number,
      material: number,
    ): LuaMultiReturn<[undefined]>
    FillBox(
      x0: number,
      y0: number,
      z0: number,
      x1: number,
      y1: number,
      z1: number,
      solid: boolean,
    ): LuaMultiReturn<[undefined]>
    Clear(): LuaMultiReturn<[undefined]>
    IsFaceExposed(x: number, y: number, z: number, face: number): boolean
    GetDimensions(): IntVector3
    GetSolidCount(): number
  }
  const VoxelGrid: {}
}
