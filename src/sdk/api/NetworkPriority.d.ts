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
    SetBasePriority(priority: number): undefined
    SetDistanceFactor(factor: number): undefined
    SetMinPriority(priority: number): undefined
    SetAlwaysUpdateOwner(enable: boolean): undefined
    GetBasePriority(): number
    GetDistanceFactor(): number
    GetMinPriority(): number
    GetAlwaysUpdateOwner(): boolean
    CheckUpdate(distance: number, accumulator: number): boolean
  }
  const NetworkPriority: {}
}
