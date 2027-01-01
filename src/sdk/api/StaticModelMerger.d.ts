/** @noSelf */
declare module 'maker/internal' {
  interface MergedStaticModel extends Omit<
    StaticModel,
    'numSources' | 'GetNumSources' | 'GetSource'
  > {
    numSources: number
    GetNumSources(): number
    GetSource(index: number): StaticModel
  }
  const MergedStaticModel: {}
  interface StaticModelMerger extends Omit<
    Component,
    | 'cellSize'
    | 'instanceThreshold'
    | 'keepVertexData'
    | 'merged'
    | 'numSourceDrawables'
    | 'numMergedDrawables'
    | 'numSkipped'
    | 'Merge'
    | 'Unmerge'
    | 'SetCellSize'
    | 'GetCellSize'
    | 'SetInstanceThreshold'
    | 'GetInstanceThreshold'
    | 'SetKeepVertexData'
    | 'GetKeepVertexData'
    | 'IsMerged'
    | 'GetNumSourceDrawables'
    | 'GetNumMergedDrawables'
    | 'GetNumSkipped'
    | 'GetMergedDrawable'
  > {
    cellSize: number
    instanceThreshold: number
    keepVertexData: boolean
    merged: boolean
    numSourceDrawables: number
    numMergedDrawables: number
    numSkipped: number
    Merge(): boolean
    Unmerge(): LuaMultiReturn<[undefined]>
    SetCellSize(size: number): LuaMultiReturn<[undefined]>
    GetCellSize(): number
    SetInstanceThreshold(threshold: number): LuaMultiReturn<[undefined]>
    GetInstanceThreshold(): number
    SetKeepVertexData(enable: boolean): LuaMultiReturn<[undefined]>
    GetKeepVertexData(): boolean
    IsMerged(): boolean
    GetNumSourceDrawables(): number
    GetNumMergedDrawables(): number
    GetNumSkipped(): number
    GetMergedDrawable(index: number): MergedStaticModel
  }
  const StaticModelMerger: {}
}
