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
    SetSkyTopColor(color: Color): LuaMultiReturn<[undefined]>
    SetSkyHorizonColor(color: Color): LuaMultiReturn<[undefined]>
    SetSkyCurve(curve: number): LuaMultiReturn<[undefined]>
    SetSkyEnergy(energy: number): LuaMultiReturn<[undefined]>
    SetGroundBottomColor(color: Color): LuaMultiReturn<[undefined]>
    SetGroundHorizonColor(color: Color): LuaMultiReturn<[undefined]>
    SetGroundCurve(curve: number): LuaMultiReturn<[undefined]>
    SetGroundEnergy(energy: number): LuaMultiReturn<[undefined]>
    SetSunAngleMax(degrees: number): LuaMultiReturn<[undefined]>
    SetSunCurve(curve: number): LuaMultiReturn<[undefined]>
    SetSunDiskSize(degrees: number): LuaMultiReturn<[undefined]>
    SetSunEnergy(energy: number): LuaMultiReturn<[undefined]>
    SetExposure(exposure: number): LuaMultiReturn<[undefined]>
    SetSunLight(light: Light | undefined): LuaMultiReturn<[undefined]>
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
