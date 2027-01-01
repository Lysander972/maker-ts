/** @noSelf */
declare module 'maker/internal' {
  interface NetworkPriority extends Omit<
    Component,
    | 'basePriority'
    | 'distanceFactor'
    | 'minPriority'
    | 'alwaysUpdateOwner'
    | 'SetBasePriority'
    | 'SetDistanceFactor'
    | 'SetMinPriority'
    | 'SetAlwaysUpdateOwner'
    | 'GetBasePriority'
    | 'GetDistanceFactor'
    | 'GetMinPriority'
    | 'GetAlwaysUpdateOwner'
    | 'CheckUpdate'
  > {
    basePriority: number
    distanceFactor: number
    minPriority: number
    alwaysUpdateOwner: boolean
    SetBasePriority(priority: number): LuaMultiReturn<[undefined]>
    SetDistanceFactor(factor: number): LuaMultiReturn<[undefined]>
    SetMinPriority(priority: number): LuaMultiReturn<[undefined]>
    SetAlwaysUpdateOwner(enable: boolean): LuaMultiReturn<[undefined]>
    GetBasePriority(): number
    GetDistanceFactor(): number
    GetMinPriority(): number
    GetAlwaysUpdateOwner(): boolean
    CheckUpdate(distance: number, accumulator: number): boolean
  }
  const NetworkPriority: {}
}
