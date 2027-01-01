/** @noSelf */
declare module 'maker/internal' {
  interface DynamicNavigationMesh extends Omit<
    NavigationMesh,
    | 'drawObstacles'
    | 'maxObstacles'
    | 'maxLayers'
    | 'SetDrawObstacles'
    | 'SetMaxLayers'
    | 'SetMaxObstacles'
    | 'GetDrawObstacles'
    | 'GetMaxLayers'
    | 'GetMaxObstacles'
  > {
    drawObstacles: boolean
    maxObstacles: number
    maxLayers: number
    SetDrawObstacles(enable: boolean): LuaMultiReturn<[undefined]>
    SetMaxLayers(maxLayers: number): LuaMultiReturn<[undefined]>
    SetMaxObstacles(maxObstacles: number): LuaMultiReturn<[undefined]>
    GetDrawObstacles(): boolean
    GetMaxLayers(): number
    GetMaxObstacles(): number
  }
  const DynamicNavigationMesh: {}
}
