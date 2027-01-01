/** @noSelf */
declare module 'maker/internal' {
  /** Orientation2D enum values */
  type Orientation2D = number
  const O_ORTHOGONAL: Orientation2D
  const O_ISOMETRIC: Orientation2D
  const O_STAGGERED: Orientation2D
  const O_HEXAGONAL: Orientation2D
  /** TileMapLayerType2D enum values */
  type TileMapLayerType2D = number
  const LT_TILE_LAYER: TileMapLayerType2D
  const LT_OBJECT_GROUP: TileMapLayerType2D
  const LT_IMAGE_LAYER: TileMapLayerType2D
  const LT_INVALID: TileMapLayerType2D
  /** TileMapObjectType2D enum values */
  type TileMapObjectType2D = number
  const OT_RECTANGLE: TileMapObjectType2D
  const OT_ELLIPSE: TileMapObjectType2D
  const OT_POLYGON: TileMapObjectType2D
  const OT_POLYLINE: TileMapObjectType2D
  const OT_TILE: TileMapObjectType2D
  const OT_INVALID: TileMapObjectType2D
  interface TileMapInfo2D {
    orientation: Orientation2D
    width: number
    height: number
    tileWidth: number
    tileHeight: number
    mapWidth: number
    mapHeight: number
    GetMapWidth(): number
    GetMapHeight(): number
  }
  const TileMapInfo2D: {}
  interface PropertySet2D {
    HasProperty(name: string): boolean
    GetProperty(name: string): string
  }
  const PropertySet2D: {}
  interface Tile2D {
    gid: number
    sprite: Sprite2D
    GetGid(): number
    GetFlipX(): boolean
    GetFlipY(): boolean
    GetSwapXY(): boolean
    GetSprite(): Sprite2D
    HasProperty(name: string): boolean
    GetProperty(name: string): string
  }
  const Tile2D: {}
  interface TileMapObject2D {
    objectType: TileMapObjectType2D
    name: string
    type: string
    position: Vector2
    size: Vector2
    numPoints: number
    tileGid: number
    tileSprite: Sprite2D
    GetObjectType(): TileMapObjectType2D
    GetName(): string
    GetType(): string
    GetPosition(): Vector2
    GetSize(): Vector2
    GetNumPoints(): number
    GetPoint(index: number): Vector2
    GetTileGid(): number
    GetTileFlipX(): boolean
    GetTileFlipY(): boolean
    GetTileSwapXY(): boolean
    GetTileSprite(): Sprite2D
    HasProperty(name: string): boolean
    GetProperty(name: string): string
  }
  const TileMapObject2D: {}
  const FLIP_HORIZONTAL: number
  const FLIP_VERTICAL: number
  const FLIP_DIAGONAL: number
  const FLIP_RESERVED: number
  const FLIP_ALL: number
}
