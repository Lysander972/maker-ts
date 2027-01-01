/** @noSelf */
declare module 'maker/internal' {
  type GrassPlantType = number
  const GRASS_PLANT_BLADE: GrassPlantType
  const GRASS_PLANT_FLOWER: GrassPlantType
  interface GrassField extends Omit<
    Drawable,
    | 'material'
    | 'density'
    | 'plantType'
    | 'petalCount'
    | 'flowerSize'
    | 'flowerCup'
    | 'bladeHeight'
    | 'bladeWidth'
    | 'lean'
    | 'clumpSize'
    | 'clumpHeightVariation'
    | 'clumpPointing'
    | 'viewDistance'
    | 'lodDistance'
    | 'farLodDistance'
    | 'densityFalloffDistance'
    | 'maxSlope'
    | 'windDirection'
    | 'windStrength'
    | 'windSpeed'
    | 'gustSize'
    | 'flutter'
    | 'densityMap'
    | 'densityChannel'
    | 'densityRange'
    | 'colorMap'
    | 'controlMap'
    | 'fieldSize'
    | 'interactionStrength'
    | 'trampleRecoveryTime'
    | 'trampleAreaSize'
    | 'supported'
    | 'SetMaterial'
    | 'SetDensity'
    | 'SetPlantType'
    | 'SetPetalCount'
    | 'SetFlowerSize'
    | 'SetFlowerCup'
    | 'SetBladeHeight'
    | 'SetBladeWidth'
    | 'SetLean'
    | 'SetClumpSize'
    | 'SetClumpHeightVariation'
    | 'SetClumpPointing'
    | 'SetViewDistance'
    | 'SetLodDistance'
    | 'SetFarLodDistance'
    | 'SetDensityFalloffDistance'
    | 'SetMaxSlope'
    | 'SetWindDirection'
    | 'SetWindStrength'
    | 'SetWindSpeed'
    | 'SetGustSize'
    | 'SetFlutter'
    | 'SetDensityMap'
    | 'SetDensityChannel'
    | 'SetDensityRange'
    | 'SetColorMap'
    | 'SetControlMap'
    | 'SetFieldSize'
    | 'SetInteractor'
    | 'ClearInteractors'
    | 'SetInteractionStrength'
    | 'SetTrampleRecoveryTime'
    | 'SetTrampleAreaSize'
    | 'GetMaterial'
    | 'GetDensity'
    | 'GetPlantType'
    | 'GetPetalCount'
    | 'GetFlowerSize'
    | 'GetFlowerCup'
    | 'GetBladeHeight'
    | 'GetBladeWidth'
    | 'GetLean'
    | 'GetClumpSize'
    | 'GetClumpHeightVariation'
    | 'GetClumpPointing'
    | 'GetViewDistance'
    | 'GetLodDistance'
    | 'GetFarLodDistance'
    | 'GetDensityFalloffDistance'
    | 'GetMaxSlope'
    | 'GetWindDirection'
    | 'GetWindStrength'
    | 'GetWindSpeed'
    | 'GetGustSize'
    | 'GetFlutter'
    | 'GetDensityMap'
    | 'GetDensityChannel'
    | 'GetDensityRange'
    | 'GetColorMap'
    | 'GetControlMap'
    | 'GetFieldSize'
    | 'GetInteractionStrength'
    | 'GetTrampleRecoveryTime'
    | 'GetTrampleAreaSize'
    | 'IsSupported'
  > {
    material: Material
    density: number
    plantType: GrassPlantType
    petalCount: number
    flowerSize: number
    flowerCup: number
    bladeHeight: Vector2
    bladeWidth: Vector2
    lean: number
    clumpSize: number
    clumpHeightVariation: number
    clumpPointing: number
    viewDistance: number
    lodDistance: number
    farLodDistance: number
    densityFalloffDistance: number
    maxSlope: number
    windDirection: Vector2
    windStrength: number
    windSpeed: number
    gustSize: number
    flutter: number
    densityMap: Texture2D
    densityChannel: number
    densityRange: Vector2
    colorMap: Texture2D
    controlMap: Texture2D
    fieldSize: Vector2
    interactionStrength: number
    trampleRecoveryTime: number
    trampleAreaSize: number
    supported: boolean
    SetMaterial(material: Material | undefined): LuaMultiReturn<[undefined]>
    SetDensity(density: number): LuaMultiReturn<[undefined]>
    SetPlantType(type: GrassPlantType): LuaMultiReturn<[undefined]>
    SetPetalCount(count: number): LuaMultiReturn<[undefined]>
    SetFlowerSize(radius: number): LuaMultiReturn<[undefined]>
    SetFlowerCup(cup: number): LuaMultiReturn<[undefined]>
    SetBladeHeight(range: Vector2): LuaMultiReturn<[undefined]>
    SetBladeWidth(range: Vector2): LuaMultiReturn<[undefined]>
    SetLean(lean: number): LuaMultiReturn<[undefined]>
    SetClumpSize(size: number): LuaMultiReturn<[undefined]>
    SetClumpHeightVariation(variation: number): LuaMultiReturn<[undefined]>
    SetClumpPointing(pointing: number): LuaMultiReturn<[undefined]>
    SetViewDistance(distance: number): LuaMultiReturn<[undefined]>
    SetLodDistance(distance: number): LuaMultiReturn<[undefined]>
    SetFarLodDistance(distance: number): LuaMultiReturn<[undefined]>
    SetDensityFalloffDistance(distance: number): LuaMultiReturn<[undefined]>
    SetMaxSlope(degrees: number): LuaMultiReturn<[undefined]>
    SetWindDirection(direction: Vector2): LuaMultiReturn<[undefined]>
    SetWindStrength(strength: number): LuaMultiReturn<[undefined]>
    SetWindSpeed(speed: number): LuaMultiReturn<[undefined]>
    SetGustSize(size: number): LuaMultiReturn<[undefined]>
    SetFlutter(flutter: number): LuaMultiReturn<[undefined]>
    SetDensityMap(texture: Texture2D | undefined): LuaMultiReturn<[undefined]>
    SetDensityChannel(channel: number): LuaMultiReturn<[undefined]>
    SetDensityRange(range: Vector2): LuaMultiReturn<[undefined]>
    SetColorMap(texture: Texture2D | undefined): LuaMultiReturn<[undefined]>
    SetControlMap(texture: Texture2D | undefined): LuaMultiReturn<[undefined]>
    SetFieldSize(size: Vector2): LuaMultiReturn<[undefined]>
    SetInteractor(index: number, position: Vector3, radius: number): LuaMultiReturn<[undefined]>
    ClearInteractors(): LuaMultiReturn<[undefined]>
    SetInteractionStrength(strength: number): LuaMultiReturn<[undefined]>
    SetTrampleRecoveryTime(seconds: number): LuaMultiReturn<[undefined]>
    SetTrampleAreaSize(size: number): LuaMultiReturn<[undefined]>
    GetMaterial(): Material
    GetDensity(): number
    GetPlantType(): GrassPlantType
    GetPetalCount(): number
    GetFlowerSize(): number
    GetFlowerCup(): number
    GetBladeHeight(): Vector2
    GetBladeWidth(): Vector2
    GetLean(): number
    GetClumpSize(): number
    GetClumpHeightVariation(): number
    GetClumpPointing(): number
    GetViewDistance(): number
    GetLodDistance(): number
    GetFarLodDistance(): number
    GetDensityFalloffDistance(): number
    GetMaxSlope(): number
    GetWindDirection(): Vector2
    GetWindStrength(): number
    GetWindSpeed(): number
    GetGustSize(): number
    GetFlutter(): number
    GetDensityMap(): Texture2D
    GetDensityChannel(): number
    GetDensityRange(): Vector2
    GetColorMap(): Texture2D
    GetControlMap(): Texture2D
    GetFieldSize(): Vector2
    GetInteractionStrength(): number
    GetTrampleRecoveryTime(): number
    GetTrampleAreaSize(): number
    IsSupported(): boolean
  }
  const GrassField: {}
  const MAX_GRASS_INTERACTORS: number
}
