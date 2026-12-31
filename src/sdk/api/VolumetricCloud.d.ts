/** @noSelf */
declare module 'maker/internal' {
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
    cloudShadowExtent: number
    skyAOEnabled: boolean
    renderInMainPass: boolean
    stopTracingTransmittance: number
    skyLightingMode: VolumetricCloudSkyLightingMode
    heightProfile: Texture2D
    weatherMap: Texture2D
    shapeNoise: Texture3D
    material: Material
    SetLayerBottomAltitude(altitude: number): undefined
    GetLayerBottomAltitude(): number
    SetLayerHeight(height: number): undefined
    GetLayerHeight(): number
    SetPlanetRadius(radius: number): undefined
    GetPlanetRadius(): number
    SetPlanetCenter(center: Vector3): undefined
    GetPlanetCenter(): Vector3
    SetTracingStartDistance(distance: number): undefined
    GetTracingStartDistance(): number
    SetTracingMaxDistance(distance: number): undefined
    GetTracingMaxDistance(): number
    SetGroundAlbedo(color: Color): undefined
    GetGroundAlbedo(): Color
    SetSkyLightBottomOcclusion(value: number): undefined
    GetSkyLightBottomOcclusion(): number
    SetDensityScale(value: number): undefined
    GetDensityScale(): number
    SetAlbedo(color: Color): undefined
    GetAlbedo(): Color
    SetEmissive(color: Color): undefined
    GetEmissive(): Color
    SetPhaseG(value: number): undefined
    GetPhaseG(): number
    SetPhaseG2(value: number): undefined
    GetPhaseG2(): number
    SetPhaseBlend(value: number): undefined
    GetPhaseBlend(): number
    SetMultiScattering(value: number): undefined
    GetMultiScattering(): number
    SetMultiScatteringOcclusion(value: number): undefined
    GetMultiScatteringOcclusion(): number
    SetMultiScatteringEccentricity(value: number): undefined
    GetMultiScatteringEccentricity(): number
    SetMultiScatteringOctaves(value: number): undefined
    GetMultiScatteringOctaves(): number
    SetGroundContribution(value: boolean): undefined
    GetGroundContribution(): boolean
    SetCloudGlobalScale(value: number): undefined
    GetCloudGlobalScale(): number
    SetCloudGlobalCoverage(value: number): undefined
    GetCloudGlobalCoverage(): number
    SetViewSampleCountScale(value: number): undefined
    GetViewSampleCountScale(): number
    SetShadowSampleCountScale(value: number): undefined
    GetShadowSampleCountScale(): number
    SetShadowTracingDistance(value: number): undefined
    GetShadowTracingDistance(): number
    SetTracingStartMaxDistance(value: number): undefined
    GetTracingStartMaxDistance(): number
    SetTracingMaxDistanceFromCamera(value: boolean): undefined
    GetTracingMaxDistanceFromCamera(): boolean
    SetConservativeDensity(value: number): undefined
    GetConservativeDensity(): number
    SetGrayscaleLighting(enable: boolean): undefined
    GetGrayscaleLighting(): boolean
    SetWindVelocity(velocity: Vector2): undefined
    GetWindVelocity(): Vector2
    SetWeatherTime(time: number): undefined
    GetWeatherTime(): number
    SetPerSampleAtmosphereTransmittance(enable: boolean): undefined
    GetPerSampleAtmosphereTransmittance(): boolean
    SetAerialPerspectiveEnabled(enable: boolean): undefined
    GetAerialPerspectiveEnabled(): boolean
    SetCloudShadowEnabled(enable: boolean): undefined
    GetCloudShadowEnabled(): boolean
    SetCloudShadowExtent(extent: number): undefined
    GetCloudShadowExtent(): number
    SetSkyAOEnabled(enable: boolean): undefined
    GetSkyAOEnabled(): boolean
    SetRenderInMainPass(enable: boolean): undefined
    GetRenderInMainPass(): boolean
    SetStopTracingTransmittance(value: number): undefined
    GetStopTracingTransmittance(): number
    SetSkyLightingMode(mode: VolumetricCloudSkyLightingMode): undefined
    GetSkyLightingMode(): VolumetricCloudSkyLightingMode
    SetHeightProfile(texture: Texture2D): undefined
    GetHeightProfile(): Texture2D
    SetWeatherMap(texture: Texture2D): undefined
    GetWeatherMap(): Texture2D
    SetShapeNoise(texture: Texture3D): undefined
    GetShapeNoise(): Texture3D
    SetMaterial(material: Material): undefined
    GetMaterial(): Material
  }
  const VolumetricCloud: {}
}
