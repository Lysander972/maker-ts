/** @noSelf */
declare module 'maker/internal' {
  interface WorldPartitionComponent extends Omit<
    Component,
    | 'numGridLevels'
    | 'debugDrawEnabled'
    | 'maxLoadingCells'
    | 'activationBudgetUsec'
    | 'initialLoadComplete'
    | 'loadingProgress'
    | 'totalCellsInRange'
    | 'activatedCellsInRange'
    | 'AddGridLevel'
    | 'LoadWorldData'
    | 'GetNumGridLevels'
    | 'SetDebugDrawEnabled'
    | 'GetDebugDrawEnabled'
    | 'SetMaxLoadingCells'
    | 'GetMaxLoadingCells'
    | 'SetActivationBudgetUsec'
    | 'GetActivationBudgetUsec'
    | 'IsInitialLoadComplete'
    | 'GetLoadingProgress'
    | 'GetTotalCellsInRange'
    | 'GetActivatedCellsInRange'
  > {
    numGridLevels: number
    debugDrawEnabled: boolean
    maxLoadingCells: number
    activationBudgetUsec: number
    initialLoadComplete: boolean
    loadingProgress: number
    totalCellsInRange: number
    activatedCellsInRange: number
    AddGridLevel(
      level: number,
      cellSize: number,
      loadingRange: number,
      unloadMargin?: number,
    ): LuaMultiReturn<[undefined]>
    LoadWorldData(worldPartitionJsonPath: string): boolean
    GetNumGridLevels(): number
    SetDebugDrawEnabled(enabled: boolean): LuaMultiReturn<[undefined]>
    GetDebugDrawEnabled(): boolean
    SetMaxLoadingCells(maxCells: number): LuaMultiReturn<[undefined]>
    GetMaxLoadingCells(): number
    SetActivationBudgetUsec(usec: number): LuaMultiReturn<[undefined]>
    GetActivationBudgetUsec(): number
    IsInitialLoadComplete(): boolean
    GetLoadingProgress(): number
    GetTotalCellsInRange(): number
    GetActivatedCellsInRange(): number
  }
  const WorldPartitionComponent: {}
}
