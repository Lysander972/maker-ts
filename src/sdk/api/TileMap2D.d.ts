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
    | 'PositionToTileIndex'
  > {
    tmxFile: TmxFile2D
    info: TileMapInfo2D
    numLayers: number
    SetTmxFile(tmxFile: TmxFile2D): undefined
    GetTmxFile(): TmxFile2D
    GetInfo(): TileMapInfo2D
    GetNumLayers(): number
    GetLayer(index: number): TileMapLayer2D
    TileIndexToPosition(x: number, y: number): Vector2
    PositionToTileIndex(position: Vector2, x?: number, y?: number): boolean
    PositionToTileIndex(position: Vector2): LuaMultiReturn<[boolean, number, number]>
  }
  const TileMap2D: {}
}
