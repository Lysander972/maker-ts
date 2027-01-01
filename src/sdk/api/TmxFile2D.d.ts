/** @noSelf */
declare module 'maker/internal' {
  interface TmxFile2D extends Omit<
    Resource,
    'edgeOffset' | 'SetSpriteTextureEdgeOffset' | 'GetSpriteTextureEdgeOffset'
  > {
    edgeOffset: number
    SetSpriteTextureEdgeOffset(offset: number): LuaMultiReturn<[undefined]>
    GetSpriteTextureEdgeOffset(): number
  }
  const TmxFile2D: {}
}
