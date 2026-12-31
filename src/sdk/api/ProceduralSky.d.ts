/** @noSelf */
declare module 'maker/internal' {
  interface ProceduralSky extends Omit<
    Component,
    | 'skyTopColor'
    | 'skyHorizonColor'
    | 'skyCurve'
    | 'skyEnergy'
    | 'groundBottomColor'
    | 'groundHorizonColor'
    | 'groundCurve'
    | 'groundEnergy'
    | 'sunAngleMax'
    | 'sunCurve'
    | 'sunDiskSize'
    | 'sunEnergy'
    | 'exposure'
    | 'sunLight'
    | 'skybox'
    | 'material'
    | 'SetSkyTopColor'
    | 'SetSkyHorizonColor'
    | 'SetSkyCurve'
    | 'SetSkyEnergy'
    | 'SetGroundBottomColor'
    | 'SetGroundHorizonColor'
    | 'SetGroundCurve'
    | 'SetGroundEnergy'
    | 'SetSunAngleMax'
    | 'SetSunCurve'
    | 'SetSunDiskSize'
    | 'SetSunEnergy'
    | 'SetExposure'
    | 'SetSunLight'
    | 'GetSkyTopColor'
    | 'GetSkyHorizonColor'
    | 'GetSkyCurve'
    | 'GetSkyEnergy'
    | 'GetGroundBottomColor'
    | 'GetGroundHorizonColor'
    | 'GetGroundCurve'
    | 'GetGroundEnergy'
    | 'GetSunAngleMax'
    | 'GetSunCurve'
    | 'GetSunDiskSize'
    | 'GetSunEnergy'
    | 'GetExposure'
    | 'GetSunLight'
    | 'GetSkybox'
    | 'GetMaterial'
  > {
    skyTopColor: Color
    skyHorizonColor: Color
    skyCurve: number
    skyEnergy: number
    groundBottomColor: Color
    groundHorizonColor: Color
    groundCurve: number
    groundEnergy: number
    sunAngleMax: number
    sunCurve: number
    sunDiskSize: number
    sunEnergy: number
    exposure: number
    sunLight: Light
    skybox: Skybox
    material: Material
    SetSkyTopColor(color: Color): undefined
    SetSkyHorizonColor(color: Color): undefined
    SetSkyCurve(curve: number): undefined
    SetSkyEnergy(energy: number): undefined
    SetGroundBottomColor(color: Color): undefined
    SetGroundHorizonColor(color: Color): undefined
    SetGroundCurve(curve: number): undefined
    SetGroundEnergy(energy: number): undefined
    SetSunAngleMax(degrees: number): undefined
    SetSunCurve(curve: number): undefined
    SetSunDiskSize(degrees: number): undefined
    SetSunEnergy(energy: number): undefined
    SetExposure(exposure: number): undefined
    SetSunLight(light: Light | undefined): undefined
    GetSkyTopColor(): Color
    GetSkyHorizonColor(): Color
    GetSkyCurve(): number
    GetSkyEnergy(): number
    GetGroundBottomColor(): Color
    GetGroundHorizonColor(): Color
    GetGroundCurve(): number
    GetGroundEnergy(): number
    GetSunAngleMax(): number
    GetSunCurve(): number
    GetSunDiskSize(): number
    GetSunEnergy(): number
    GetExposure(): number
    GetSunLight(): Light
    GetSkybox(): Skybox
    GetMaterial(): Material
  }
  const ProceduralSky: {}
}
