/** @noSelf */
declare module 'maker/internal' {
  /** SkyAtmosphereTransformMode enum values */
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
    /** Enable physical background rendering independently of atmosphere lighting, AP and capture. */
    SetRenderSky(enable: boolean): LuaMultiReturn<[undefined]>
    /** Return the physical background request. */
    GetRenderSky(): boolean
    /** Set the planet ground radius in meters, at least 100. */
    SetBottomRadius(value: number): LuaMultiReturn<[undefined]>
    /** Return the planet ground radius in meters, at least 100. */
    GetBottomRadius(): number
    /** Set the atmosphere thickness in meters, at least 100. */
    SetAtmosphereHeight(value: number): LuaMultiReturn<[undefined]>
    /** Return the atmosphere thickness in meters, at least 100. */
    GetAtmosphereHeight(): number
    /** Set the linear RGB ground albedo in [0, 1]. */
    SetGroundAlbedo(value: Color): LuaMultiReturn<[undefined]>
    /** Return the linear RGB ground albedo in [0, 1]. */
    GetGroundAlbedo(): Color
    /** Set the nonnegative linear RGB Rayleigh coefficient shape. */
    SetRayleighScattering(value: Color): LuaMultiReturn<[undefined]>
    /** Return the nonnegative linear RGB Rayleigh coefficient shape. */
    GetRayleighScattering(): Color
    /** Set the Rayleigh coefficient scale in inverse kilometers. */
    SetRayleighScatteringScale(value: number): LuaMultiReturn<[undefined]>
    /** Return the Rayleigh coefficient scale in inverse kilometers. */
    GetRayleighScatteringScale(): number
    /** Set the Rayleigh exponential scale height in meters, at least 1. */
    SetRayleighScaleHeight(value: number): LuaMultiReturn<[undefined]>
    /** Return the Rayleigh exponential scale height in meters, at least 1. */
    GetRayleighScaleHeight(): number
    /** Set the nonnegative linear RGB Mie scattering coefficient shape. */
    SetMieScattering(value: Color): LuaMultiReturn<[undefined]>
    /** Return the nonnegative linear RGB Mie scattering coefficient shape. */
    GetMieScattering(): Color
    /** Set the Mie scattering scale in inverse kilometers. */
    SetMieScatteringScale(value: number): LuaMultiReturn<[undefined]>
    /** Return the Mie scattering scale in inverse kilometers. */
    GetMieScatteringScale(): number
    /** Set the nonnegative linear RGB Mie absorption coefficient shape. */
    SetMieAbsorption(value: Color): LuaMultiReturn<[undefined]>
    /** Return the nonnegative linear RGB Mie absorption coefficient shape. */
    GetMieAbsorption(): Color
    /** Set the Mie absorption scale in inverse kilometers. */
    SetMieAbsorptionScale(value: number): LuaMultiReturn<[undefined]>
    /** Return the Mie absorption scale in inverse kilometers. */
    GetMieAbsorptionScale(): number
    /** Set the Mie exponential scale height in meters, at least 1. */
    SetMieScaleHeight(value: number): LuaMultiReturn<[undefined]>
    /** Return the Mie exponential scale height in meters, at least 1. */
    GetMieScaleHeight(): number
    /** Set the Mie Henyey-Greenstein anisotropy in [-0.99, 0.99]. */
    SetMieAnisotropy(value: number): LuaMultiReturn<[undefined]>
    /** Return the Mie Henyey-Greenstein anisotropy in [-0.99, 0.99]. */
    GetMieAnisotropy(): number
    /** Set the nonnegative linear RGB absorption coefficient shape. */
    SetAbsorption(value: Color): LuaMultiReturn<[undefined]>
    /** Return the nonnegative linear RGB absorption coefficient shape. */
    GetAbsorption(): Color
    /** Set the absorption scale in inverse kilometers. */
    SetAbsorptionScale(value: number): LuaMultiReturn<[undefined]>
    /** Return the absorption scale in inverse kilometers. */
    GetAbsorptionScale(): number
    /** Set the absorption tent peak altitude in meters. */
    SetAbsorptionTipAltitude(value: number): LuaMultiReturn<[undefined]>
    /** Return the absorption tent peak altitude in meters. */
    GetAbsorptionTipAltitude(): number
    /** Set the absorption tent peak density; each layer is saturated to [0, 1]. */
    SetAbsorptionTipValue(value: number): LuaMultiReturn<[undefined]>
    /** Return the absorption tent peak density; each layer is saturated to [0, 1]. */
    GetAbsorptionTipValue(): number
    /** Set the absorption tent half-width in meters; zero disables this layer. */
    SetAbsorptionWidth(value: number): LuaMultiReturn<[undefined]>
    /** Return the absorption tent half-width in meters; zero disables this layer. */
    GetAbsorptionWidth(): number
    /** Set the atmosphere multiple-scattering multiplier in [0, 100]. */
    SetMultiScatteringFactor(value: number): LuaMultiReturn<[undefined]>
    /** Return the atmosphere multiple-scattering multiplier in [0, 100]. */
    GetMultiScatteringFactor(): number
    /** Set the nonnegative linear RGB sky luminance multiplier. */
    SetSkyLuminanceFactor(value: Color): LuaMultiReturn<[undefined]>
    /** Return the nonnegative linear RGB sky luminance multiplier. */
    GetSkyLuminanceFactor(): Color
    /** Set the nonnegative optical-depth distance multiplier for aerial perspective. */
    SetAerialPerspectiveDistanceScale(value: number): LuaMultiReturn<[undefined]>
    /** Return the nonnegative optical-depth distance multiplier for aerial perspective. */
    GetAerialPerspectiveDistanceScale(): number
    /** Set the aerial-perspective start distance in meters. */
    SetAerialPerspectiveStartDepth(value: number): LuaMultiReturn<[undefined]>
    /** Return the aerial-perspective start distance in meters. */
    GetAerialPerspectiveStartDepth(): number
    /** Set the view integration sample-count scale in [0.1, 8]. */
    SetTraceSampleCountScale(value: number): LuaMultiReturn<[undefined]>
    /** Return the view integration sample-count scale in [0.1, 8]. */
    GetTraceSampleCountScale(): number
    /** Set the minimum elevation in degrees for the UE ground-light transmittance approximation. */
    SetTransmittanceMinLightElevation(value: number): LuaMultiReturn<[undefined]>
    /** Return the minimum elevation in degrees for the UE ground-light transmittance approximation. */
    GetTransmittanceMinLightElevation(): number
    /** Set the planet placement policy. */
    SetTransformMode(mode: SkyAtmosphereTransformMode): LuaMultiReturn<[undefined]>
    /** Return the planet placement policy. */
    GetTransformMode(): SkyAtmosphereTransformMode
    /** Return the resolved planet center in world meters. */
    GetPlanetCenter(): Vector3
    /** Bind the primary directional light; nil disables it. */
    SetSunLight(light: Light): LuaMultiReturn<[undefined]>
    /** Return the primary light. */
    GetSunLight(): Light
    /** Bind an optional second directional light; nil disables it. */
    SetSecondLight(light: Light): LuaMultiReturn<[undefined]>
    /** Return the second light. */
    GetSecondLight(): Light
    /** Return the nonzero parameter revision. */
    GetParameterRevision(): number
  }
  const SkyAtmosphere: {}
}
