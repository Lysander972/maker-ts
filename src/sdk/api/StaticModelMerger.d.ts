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
    Unmerge(): undefined
    SetCellSize(size: number): undefined
    GetCellSize(): number
    SetInstanceThreshold(threshold: number): undefined
    GetInstanceThreshold(): number
    SetKeepVertexData(enable: boolean): undefined
    GetKeepVertexData(): boolean
    IsMerged(): boolean
    GetNumSourceDrawables(): number
    GetNumMergedDrawables(): number
    GetNumSkipped(): number
    GetMergedDrawable(index: number): MergedStaticModel
  }
  const StaticModelMerger: {}
}
