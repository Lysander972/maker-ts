/** @noSelf */
declare module 'maker/internal' {
  type SkyAtmosphereTransformMode = number
  const ATMOSPHERE_TOP_AT_WORLD_ORIGIN: SkyAtmosphereTransformMode
  const ATMOSPHERE_TOP_AT_COMPONENT: SkyAtmosphereTransformMode
  const ATMOSPHERE_CENTER_AT_COMPONENT: SkyAtmosphereTransformMode
  interface SkyAtmosphere extends Omit<
    Component,
    | 'renderSky'
    | 'bottomRadius'
    | 'atmosphereHeight'
    | 'groundAlbedo'
    | 'rayleighScattering'
    | 'rayleighScatteringScale'
    | 'rayleighScaleHeight'
    | 'mieScattering'
    | 'mieScatteringScale'
    | 'mieAbsorption'
    | 'mieAbsorptionScale'
    | 'mieScaleHeight'
    | 'mieAnisotropy'
    | 'absorption'
    | 'absorptionScale'
    | 'absorptionTipAltitude'
    | 'absorptionTipValue'
    | 'absorptionWidth'
    | 'multiScatteringFactor'
    | 'skyLuminanceFactor'
    | 'aerialPerspectiveDistanceScale'
    | 'aerialPerspectiveStartDepth'
    | 'traceSampleCountScale'
    | 'transmittanceMinLightElevation'
    | 'transformMode'
    | 'sunLight'
    | 'secondLight'
    | 'planetCenter'
    | 'parameterRevision'
    | 'SetRenderSky'
    | 'GetRenderSky'
    | 'SetBottomRadius'
    | 'GetBottomRadius'
    | 'SetAtmosphereHeight'
    | 'GetAtmosphereHeight'
    | 'SetGroundAlbedo'
    | 'GetGroundAlbedo'
    | 'SetRayleighScattering'
    | 'GetRayleighScattering'
    | 'SetRayleighScatteringScale'
    | 'GetRayleighScatteringScale'
    | 'SetRayleighScaleHeight'
    | 'GetRayleighScaleHeight'
    | 'SetMieScattering'
    | 'GetMieScattering'
    | 'SetMieScatteringScale'
    | 'GetMieScatteringScale'
    | 'SetMieAbsorption'
    | 'GetMieAbsorption'
    | 'SetMieAbsorptionScale'
    | 'GetMieAbsorptionScale'
    | 'SetMieScaleHeight'
    | 'GetMieScaleHeight'
    | 'SetMieAnisotropy'
    | 'GetMieAnisotropy'
    | 'SetAbsorption'
    | 'GetAbsorption'
    | 'SetAbsorptionScale'
    | 'GetAbsorptionScale'
    | 'SetAbsorptionTipAltitude'
    | 'GetAbsorptionTipAltitude'
    | 'SetAbsorptionTipValue'
    | 'GetAbsorptionTipValue'
    | 'SetAbsorptionWidth'
    | 'GetAbsorptionWidth'
    | 'SetMultiScatteringFactor'
    | 'GetMultiScatteringFactor'
    | 'SetSkyLuminanceFactor'
    | 'GetSkyLuminanceFactor'
    | 'SetAerialPerspectiveDistanceScale'
    | 'GetAerialPerspectiveDistanceScale'
    | 'SetAerialPerspectiveStartDepth'
    | 'GetAerialPerspectiveStartDepth'
    | 'SetTraceSampleCountScale'
    | 'GetTraceSampleCountScale'
    | 'SetTransmittanceMinLightElevation'
    | 'GetTransmittanceMinLightElevation'
    | 'SetTransformMode'
    | 'GetTransformMode'
    | 'GetPlanetCenter'
    | 'SetSunLight'
    | 'GetSunLight'
    | 'SetSecondLight'
    | 'GetSecondLight'
    | 'GetParameterRevision'
  > {
    renderSky: boolean
    bottomRadius: number
    atmosphereHeight: number
    groundAlbedo: Color
    rayleighScattering: Color
    rayleighScatteringScale: number
    rayleighScaleHeight: number
    mieScattering: Color
    mieScatteringScale: number
    mieAbsorption: Color
    mieAbsorptionScale: number
    mieScaleHeight: number
    mieAnisotropy: number
    absorption: Color
    absorptionScale: number
    absorptionTipAltitude: number
    absorptionTipValue: number
    absorptionWidth: number
    multiScatteringFactor: number
    skyLuminanceFactor: Color
    aerialPerspectiveDistanceScale: number
    aerialPerspectiveStartDepth: number
    traceSampleCountScale: number
    transmittanceMinLightElevation: number
    transformMode: SkyAtmosphereTransformMode
    sunLight: Light
    secondLight: Light
    planetCenter: Vector3
    parameterRevision: number
    SetRenderSky(enable: boolean): LuaMultiReturn<[undefined]>
    GetRenderSky(): boolean
    SetBottomRadius(value: number): LuaMultiReturn<[undefined]>
    GetBottomRadius(): number
    SetAtmosphereHeight(value: number): LuaMultiReturn<[undefined]>
    GetAtmosphereHeight(): number
    SetGroundAlbedo(value: Color): LuaMultiReturn<[undefined]>
    GetGroundAlbedo(): Color
    SetRayleighScattering(value: Color): LuaMultiReturn<[undefined]>
    GetRayleighScattering(): Color
    SetRayleighScatteringScale(value: number): LuaMultiReturn<[undefined]>
    GetRayleighScatteringScale(): number
    SetRayleighScaleHeight(value: number): LuaMultiReturn<[undefined]>
    GetRayleighScaleHeight(): number
    SetMieScattering(value: Color): LuaMultiReturn<[undefined]>
    GetMieScattering(): Color
    SetMieScatteringScale(value: number): LuaMultiReturn<[undefined]>
    GetMieScatteringScale(): number
    SetMieAbsorption(value: Color): LuaMultiReturn<[undefined]>
    GetMieAbsorption(): Color
    SetMieAbsorptionScale(value: number): LuaMultiReturn<[undefined]>
    GetMieAbsorptionScale(): number
    SetMieScaleHeight(value: number): LuaMultiReturn<[undefined]>
    GetMieScaleHeight(): number
    SetMieAnisotropy(value: number): LuaMultiReturn<[undefined]>
    GetMieAnisotropy(): number
    SetAbsorption(value: Color): LuaMultiReturn<[undefined]>
    GetAbsorption(): Color
    SetAbsorptionScale(value: number): LuaMultiReturn<[undefined]>
    GetAbsorptionScale(): number
    SetAbsorptionTipAltitude(value: number): LuaMultiReturn<[undefined]>
    GetAbsorptionTipAltitude(): number
    SetAbsorptionTipValue(value: number): LuaMultiReturn<[undefined]>
    GetAbsorptionTipValue(): number
    SetAbsorptionWidth(value: number): LuaMultiReturn<[undefined]>
    GetAbsorptionWidth(): number
    SetMultiScatteringFactor(value: number): LuaMultiReturn<[undefined]>
    GetMultiScatteringFactor(): number
    SetSkyLuminanceFactor(value: Color): LuaMultiReturn<[undefined]>
    GetSkyLuminanceFactor(): Color
    SetAerialPerspectiveDistanceScale(value: number): LuaMultiReturn<[undefined]>
    GetAerialPerspectiveDistanceScale(): number
    SetAerialPerspectiveStartDepth(value: number): LuaMultiReturn<[undefined]>
    GetAerialPerspectiveStartDepth(): number
    SetTraceSampleCountScale(value: number): LuaMultiReturn<[undefined]>
    GetTraceSampleCountScale(): number
    SetTransmittanceMinLightElevation(value: number): LuaMultiReturn<[undefined]>
    GetTransmittanceMinLightElevation(): number
    SetTransformMode(mode: SkyAtmosphereTransformMode): LuaMultiReturn<[undefined]>
    GetTransformMode(): SkyAtmosphereTransformMode
    GetPlanetCenter(): Vector3
    SetSunLight(light: Light): LuaMultiReturn<[undefined]>
    GetSunLight(): Light
    SetSecondLight(light: Light): LuaMultiReturn<[undefined]>
    GetSecondLight(): Light
    GetParameterRevision(): number
  }
  const SkyAtmosphere: {}
}
