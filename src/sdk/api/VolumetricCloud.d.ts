/** @noSelf */
declare module 'maker/internal' {
  /** VolumetricCloudSkyLightingMode enum values */
  type VolumetricCloudSkyLightingMode = number
  const CLOUD_SKY_ZONE_CAPTURED: VolumetricCloudSkyLightingMode
  const CLOUD_SKY_DIRECTIONAL_ONLY: VolumetricCloudSkyLightingMode
  const CLOUD_SKY_AUTO: VolumetricCloudSkyLightingMode
  interface VolumetricCloud extends Omit<
    Component,
    | 'layerBottomAltitude'
    | 'layerHeight'
    | 'planetRadius'
    | 'planetCenter'
    | 'tracingStartDistance'
    | 'tracingMaxDistance'
    | 'groundAlbedo'
    | 'skyLightBottomOcclusion'
    | 'densityScale'
    | 'albedo'
    | 'emissive'
    | 'phaseG'
    | 'phaseG2'
    | 'phaseBlend'
    | 'multiScattering'
    | 'multiScatteringOcclusion'
    | 'multiScatteringEccentricity'
    | 'multiScatteringOctaves'
    | 'groundContribution'
    | 'cloudGlobalScale'
    | 'cloudGlobalCoverage'
    | 'viewSampleCountScale'
    | 'shadowSampleCountScale'
    | 'shadowTracingDistance'
    | 'tracingStartMaxDistance'
    | 'tracingMaxDistanceFromCamera'
    | 'conservativeDensity'
    | 'grayscaleLighting'
    | 'windVelocity'
    | 'weatherTime'
    | 'perSampleAtmosphereTransmittance'
    | 'aerialPerspectiveEnabled'
    | 'cloudShadowEnabled'
    | 'cloudShadowExtent'
    | 'skyAOEnabled'
    | 'renderInMainPass'
    | 'stopTracingTransmittance'
    | 'skyLightingMode'
    | 'heightProfile'
    | 'weatherMap'
    | 'shapeNoise'
    | 'material'
    | 'SetLayerBottomAltitude'
    | 'GetLayerBottomAltitude'
    | 'SetLayerHeight'
    | 'GetLayerHeight'
    | 'SetPlanetRadius'
    | 'GetPlanetRadius'
    | 'SetPlanetCenter'
    | 'GetPlanetCenter'
    | 'SetTracingStartDistance'
    | 'GetTracingStartDistance'
    | 'SetTracingMaxDistance'
    | 'GetTracingMaxDistance'
    | 'SetGroundAlbedo'
    | 'GetGroundAlbedo'
    | 'SetSkyLightBottomOcclusion'
    | 'GetSkyLightBottomOcclusion'
    | 'SetDensityScale'
    | 'GetDensityScale'
    | 'SetAlbedo'
    | 'GetAlbedo'
    | 'SetEmissive'
    | 'GetEmissive'
    | 'SetPhaseG'
    | 'GetPhaseG'
    | 'SetPhaseG2'
    | 'GetPhaseG2'
    | 'SetPhaseBlend'
    | 'GetPhaseBlend'
    | 'SetMultiScattering'
    | 'GetMultiScattering'
    | 'SetMultiScatteringOcclusion'
    | 'GetMultiScatteringOcclusion'
    | 'SetMultiScatteringEccentricity'
    | 'GetMultiScatteringEccentricity'
    | 'SetMultiScatteringOctaves'
    | 'GetMultiScatteringOctaves'
    | 'SetGroundContribution'
    | 'GetGroundContribution'
    | 'SetCloudGlobalScale'
    | 'GetCloudGlobalScale'
    | 'SetCloudGlobalCoverage'
    | 'GetCloudGlobalCoverage'
    | 'SetViewSampleCountScale'
    | 'GetViewSampleCountScale'
    | 'SetShadowSampleCountScale'
    | 'GetShadowSampleCountScale'
    | 'SetShadowTracingDistance'
    | 'GetShadowTracingDistance'
    | 'SetTracingStartMaxDistance'
    | 'GetTracingStartMaxDistance'
    | 'SetTracingMaxDistanceFromCamera'
    | 'GetTracingMaxDistanceFromCamera'
    | 'SetConservativeDensity'
    | 'GetConservativeDensity'
    | 'SetGrayscaleLighting'
    | 'GetGrayscaleLighting'
    | 'SetWindVelocity'
    | 'GetWindVelocity'
    | 'SetWeatherTime'
    | 'GetWeatherTime'
    | 'SetPerSampleAtmosphereTransmittance'
    | 'GetPerSampleAtmosphereTransmittance'
    | 'SetAerialPerspectiveEnabled'
    | 'GetAerialPerspectiveEnabled'
    | 'SetCloudShadowEnabled'
    | 'GetCloudShadowEnabled'
    | 'SetCloudShadowExtent'
    | 'GetCloudShadowExtent'
    | 'SetSkyAOEnabled'
    | 'GetSkyAOEnabled'
    | 'SetRenderInMainPass'
    | 'GetRenderInMainPass'
    | 'SetStopTracingTransmittance'
    | 'GetStopTracingTransmittance'
    | 'SetSkyLightingMode'
    | 'GetSkyLightingMode'
    | 'SetHeightProfile'
    | 'GetHeightProfile'
    | 'SetWeatherMap'
    | 'GetWeatherMap'
    | 'SetShapeNoise'
    | 'GetShapeNoise'
    | 'SetMaterial'
    | 'GetMaterial'
  > {
    layerBottomAltitude: number
    layerHeight: number
    planetRadius: number
    planetCenter: Vector3
    tracingStartDistance: number
    tracingMaxDistance: number
    groundAlbedo: Color
    skyLightBottomOcclusion: number
    densityScale: number
    albedo: Color
    emissive: Color
    phaseG: number
    phaseG2: number
    phaseBlend: number
    multiScattering: number
    multiScatteringOcclusion: number
    multiScatteringEccentricity: number
    multiScatteringOctaves: number
    groundContribution: boolean
    cloudGlobalScale: number
    cloudGlobalCoverage: number
    viewSampleCountScale: number
    shadowSampleCountScale: number
    shadowTracingDistance: number
    tracingStartMaxDistance: number
    tracingMaxDistanceFromCamera: boolean
    conservativeDensity: number
    grayscaleLighting: boolean
    windVelocity: Vector2
    weatherTime: number
    perSampleAtmosphereTransmittance: boolean
    aerialPerspectiveEnabled: boolean
    cloudShadowEnabled: boolean
    /** UE CloudShadowExtent in meters for the primary sun (default 150000). */
    cloudShadowExtent: number
    skyAOEnabled: boolean
    renderInMainPass: boolean
    stopTracingTransmittance: number
    skyLightingMode: VolumetricCloudSkyLightingMode
    heightProfile: Texture2D
    weatherMap: Texture2D
    shapeNoise: Texture3D
    /** Custom shader_type cloud material; nil uses the built-in cloud. */
    material: Material
    SetLayerBottomAltitude(altitude: number): LuaMultiReturn<[undefined]>
    GetLayerBottomAltitude(): number
    SetLayerHeight(height: number): LuaMultiReturn<[undefined]>
    GetLayerHeight(): number
    SetPlanetRadius(radius: number): LuaMultiReturn<[undefined]>
    GetPlanetRadius(): number
    SetPlanetCenter(center: Vector3): LuaMultiReturn<[undefined]>
    GetPlanetCenter(): Vector3
    SetTracingStartDistance(distance: number): LuaMultiReturn<[undefined]>
    GetTracingStartDistance(): number
    SetTracingMaxDistance(distance: number): LuaMultiReturn<[undefined]>
    GetTracingMaxDistance(): number
    SetGroundAlbedo(color: Color): LuaMultiReturn<[undefined]>
    GetGroundAlbedo(): Color
    SetSkyLightBottomOcclusion(value: number): LuaMultiReturn<[undefined]>
    GetSkyLightBottomOcclusion(): number
    SetDensityScale(value: number): LuaMultiReturn<[undefined]>
    GetDensityScale(): number
    SetAlbedo(color: Color): LuaMultiReturn<[undefined]>
    GetAlbedo(): Color
    SetEmissive(color: Color): LuaMultiReturn<[undefined]>
    GetEmissive(): Color
    SetPhaseG(value: number): LuaMultiReturn<[undefined]>
    GetPhaseG(): number
    SetPhaseG2(value: number): LuaMultiReturn<[undefined]>
    GetPhaseG2(): number
    SetPhaseBlend(value: number): LuaMultiReturn<[undefined]>
    GetPhaseBlend(): number
    SetMultiScattering(value: number): LuaMultiReturn<[undefined]>
    GetMultiScattering(): number
    SetMultiScatteringOcclusion(value: number): LuaMultiReturn<[undefined]>
    GetMultiScatteringOcclusion(): number
    SetMultiScatteringEccentricity(value: number): LuaMultiReturn<[undefined]>
    GetMultiScatteringEccentricity(): number
    SetMultiScatteringOctaves(value: number): LuaMultiReturn<[undefined]>
    GetMultiScatteringOctaves(): number
    SetGroundContribution(value: boolean): LuaMultiReturn<[undefined]>
    GetGroundContribution(): boolean
    SetCloudGlobalScale(value: number): LuaMultiReturn<[undefined]>
    GetCloudGlobalScale(): number
    SetCloudGlobalCoverage(value: number): LuaMultiReturn<[undefined]>
    GetCloudGlobalCoverage(): number
    SetViewSampleCountScale(value: number): LuaMultiReturn<[undefined]>
    GetViewSampleCountScale(): number
    SetShadowSampleCountScale(value: number): LuaMultiReturn<[undefined]>
    GetShadowSampleCountScale(): number
    SetShadowTracingDistance(value: number): LuaMultiReturn<[undefined]>
    GetShadowTracingDistance(): number
    SetTracingStartMaxDistance(value: number): LuaMultiReturn<[undefined]>
    GetTracingStartMaxDistance(): number
    SetTracingMaxDistanceFromCamera(value: boolean): LuaMultiReturn<[undefined]>
    GetTracingMaxDistanceFromCamera(): boolean
    SetConservativeDensity(value: number): LuaMultiReturn<[undefined]>
    GetConservativeDensity(): number
    SetGrayscaleLighting(enable: boolean): LuaMultiReturn<[undefined]>
    GetGrayscaleLighting(): boolean
    SetWindVelocity(velocity: Vector2): LuaMultiReturn<[undefined]>
    GetWindVelocity(): Vector2
    SetWeatherTime(time: number): LuaMultiReturn<[undefined]>
    GetWeatherTime(): number
    SetPerSampleAtmosphereTransmittance(enable: boolean): LuaMultiReturn<[undefined]>
    GetPerSampleAtmosphereTransmittance(): boolean
    SetAerialPerspectiveEnabled(enable: boolean): LuaMultiReturn<[undefined]>
    GetAerialPerspectiveEnabled(): boolean
    SetCloudShadowEnabled(enable: boolean): LuaMultiReturn<[undefined]>
    GetCloudShadowEnabled(): boolean
    /** Set the primary sun shadow extent in meters, clamped to at least 1000 meters. */
    SetCloudShadowExtent(extent: number): LuaMultiReturn<[undefined]>
    /** Return the primary sun shadow extent in meters; smaller values improve local detail. */
    GetCloudShadowExtent(): number
    SetSkyAOEnabled(enable: boolean): LuaMultiReturn<[undefined]>
    GetSkyAOEnabled(): boolean
    SetRenderInMainPass(enable: boolean): LuaMultiReturn<[undefined]>
    GetRenderInMainPass(): boolean
    SetStopTracingTransmittance(value: number): LuaMultiReturn<[undefined]>
    GetStopTracingTransmittance(): number
    SetSkyLightingMode(mode: VolumetricCloudSkyLightingMode): LuaMultiReturn<[undefined]>
    GetSkyLightingMode(): VolumetricCloudSkyLightingMode
    SetHeightProfile(texture: Texture2D): LuaMultiReturn<[undefined]>
    GetHeightProfile(): Texture2D
    SetWeatherMap(texture: Texture2D): LuaMultiReturn<[undefined]>
    GetWeatherMap(): Texture2D
    SetShapeNoise(texture: Texture3D): LuaMultiReturn<[undefined]>
    GetShapeNoise(): Texture3D
    /** Replace the built-in cloud with a Material bound to a shader_type cloud SurfaceShader; nil restores it. */
    SetMaterial(material: Material): LuaMultiReturn<[undefined]>
    /** Return the assigned cloud material, or nil for the built-in cloud. */
    GetMaterial(): Material
  }
  const VolumetricCloud: {}
}
