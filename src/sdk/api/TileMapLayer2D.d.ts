/** @noSelf */
declare module 'maker/internal' {
  interface TileMapLayer2D extends Omit<
    Component,
    | 'drawOrder'
    | 'visible'
    | 'layerType'
    | 'width'
    | 'height'
    | 'numObjects'
    | 'imageNode'
    | 'SetDrawOrder'
    | 'SetVisible'
    | 'GetDrawOrder'
    | 'IsVisible'
    | 'HasProperty'
    | 'GetProperty'
    | 'GetLayerType'
    | 'GetWidth'
    | 'GetHeight'
    | 'GetTileNode'
    | 'GetTile'
    | 'GetNumObjects'
    | 'GetObject'
    | 'GetObjectNode'
    | 'GetImageNode'
  > {
    drawOrder: number
    visible: boolean
    layerType: TileMapLayerType2D
    width: number
    height: number
    numObjects: number
    imageNode: Node
    SetDrawOrder(drawOrder: number): LuaMultiReturn<[undefined]>
    SetVisible(visible: boolean): LuaMultiReturn<[undefined]>
    GetDrawOrder(): number
    IsVisible(): boolean
    HasProperty(name: string): boolean
    GetProperty(name: string): string
    GetLayerType(): TileMapLayerType2D
    GetWidth(): number
    GetHeight(): number
    GetTileNode(x: number, y: number): Node
    GetTile(x: number, y: number): Tile2D
    GetNumObjects(): number
    GetObject(index: number): TileMapObject2D
    GetObjectNode(index: number): Node
    GetImageNode(): Node
  }
  const TileMapLayer2D: {}
}
