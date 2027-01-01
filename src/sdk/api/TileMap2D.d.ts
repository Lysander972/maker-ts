/** @noSelf */
declare module 'maker/internal' {
  interface TileMap2D extends Omit<
    Component,
    | 'tmxFile'
    | 'info'
    | 'numLayers'
    | 'SetTmxFile'
    | 'GetTmxFile'
    | 'GetInfo'
    | 'GetNumLayers'
    | 'GetLayer'
    | 'TileIndexToPosition'
    | 'PositionToTileIndex'
  > {
    tmxFile: TmxFile2D
    info: TileMapInfo2D
    numLayers: number
    SetTmxFile(tmxFile: TmxFile2D): LuaMultiReturn<[undefined]>
    GetTmxFile(): TmxFile2D
    GetInfo(): TileMapInfo2D
    GetNumLayers(): number
    GetLayer(index: number): TileMapLayer2D
    TileIndexToPosition(x: number, y: number): Vector2
    /**
     * Convert world position to tile index (returns 3 values: success, x, y)
     * Note: In Lua, output parameters (int*) become additional return values
     * @param position - World position
     * @returns True if position is within map bounds、Tile x index (0 if out of bounds)、Tile y index (0 if out of bounds)
     */
    PositionToTileIndex(position: Vector2): LuaMultiReturn<[boolean, number, number]>
  }
  const TileMap2D: {}
}
