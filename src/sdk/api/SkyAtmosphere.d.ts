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
    SetRenderSky(enable: boolean): undefined
    GetRenderSky(): boolean
    SetBottomRadius(value: number): undefined
    GetBottomRadius(): number
    SetAtmosphereHeight(value: number): undefined
    GetAtmosphereHeight(): number
    SetGroundAlbedo(value: Color): undefined
    GetGroundAlbedo(): Color
    SetRayleighScattering(value: Color): undefined
    GetRayleighScattering(): Color
    SetRayleighScatteringScale(value: number): undefined
    GetRayleighScatteringScale(): number
    SetRayleighScaleHeight(value: number): undefined
    GetRayleighScaleHeight(): number
    SetMieScattering(value: Color): undefined
    GetMieScattering(): Color
    SetMieScatteringScale(value: number): undefined
    GetMieScatteringScale(): number
    SetMieAbsorption(value: Color): undefined
    GetMieAbsorption(): Color
    SetMieAbsorptionScale(value: number): undefined
    GetMieAbsorptionScale(): number
    SetMieScaleHeight(value: number): undefined
    GetMieScaleHeight(): number
    SetMieAnisotropy(value: number): undefined
    GetMieAnisotropy(): number
    SetAbsorption(value: Color): undefined
    GetAbsorption(): Color
    SetAbsorptionScale(value: number): undefined
    GetAbsorptionScale(): number
    SetAbsorptionTipAltitude(value: number): undefined
    GetAbsorptionTipAltitude(): number
    SetAbsorptionTipValue(value: number): undefined
    GetAbsorptionTipValue(): number
    SetAbsorptionWidth(value: number): undefined
    GetAbsorptionWidth(): number
    SetMultiScatteringFactor(value: number): undefined
    GetMultiScatteringFactor(): number
    SetSkyLuminanceFactor(value: Color): undefined
    GetSkyLuminanceFactor(): Color
    SetAerialPerspectiveDistanceScale(value: number): undefined
    GetAerialPerspectiveDistanceScale(): number
    SetAerialPerspectiveStartDepth(value: number): undefined
    GetAerialPerspectiveStartDepth(): number
    SetTraceSampleCountScale(value: number): undefined
    GetTraceSampleCountScale(): number
    SetTransmittanceMinLightElevation(value: number): undefined
    GetTransmittanceMinLightElevation(): number
    SetTransformMode(mode: SkyAtmosphereTransformMode): undefined
    GetTransformMode(): SkyAtmosphereTransformMode
    GetPlanetCenter(): Vector3
    SetSunLight(light: Light): undefined
    GetSunLight(): Light
    SetSecondLight(light: Light): undefined
    GetSecondLight(): Light
    GetParameterRevision(): number
  }
  const SkyAtmosphere: {}
}
