/** @noSelf */
declare module 'maker/internal' {
  interface NavArea extends Omit<
    Component,
    | 'areaID'
    | 'boundingBox'
    | 'worldBoundingBox'
    | 'GetAreaID'
    | 'SetAreaID'
    | 'GetBoundingBox'
    | 'SetBoundingBox'
    | 'GetWorldBoundingBox'
  > {
    areaID: number
    boundingBox: BoundingBox
    worldBoundingBox: BoundingBox
    GetAreaID(): number
    SetAreaID(param0: number): undefined
    GetBoundingBox(): BoundingBox
    SetBoundingBox(bnds: BoundingBox): undefined
    GetWorldBoundingBox(): BoundingBox
  }
  const NavArea: {}
}
