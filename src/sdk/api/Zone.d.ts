/** @noSelf */
declare module 'maker/internal' {
  type AmbientSource = number
  const AMBIENT_PREBAKED: AmbientSource
  const AMBIENT_SKYBOX: AmbientSource
  const AMBIENT_COLOR: AmbientSource
  type BloomMode = number
  const BLOOM_MODE_LEGACY: BloomMode
  const BLOOM_MODE_PLUS: BloomMode
  const BLOOM_MODE_UE: BloomMode
  type TonemapMode = number
  const TONEMAP_MODE_NONE: TonemapMode
  const TONEMAP_MODE_ACES: TonemapMode
  const TONEMAP_MODE_LUT: TonemapMode
  const TONEMAP_MODE_AGX: TonemapMode
  const TONEMAP_MODE_NEUTRAL: TonemapMode
  const TONEMAP_MODE_FILMIC: TonemapMode
  type TonemapAgXLook = number
  const TONEMAP_AGX_LOOK_NONE: TonemapAgXLook
  const TONEMAP_AGX_LOOK_PUNCHY: TonemapAgXLook
  const TONEMAP_AGX_LOOK_GREYSCALE: TonemapAgXLook
  const TONEMAP_AGX_LOOK_VERY_HIGH_CONTRAST: TonemapAgXLook
  const TONEMAP_AGX_LOOK_HIGH_CONTRAST: TonemapAgXLook
  const TONEMAP_AGX_LOOK_MEDIUM_HIGH_CONTRAST: TonemapAgXLook
  const TONEMAP_AGX_LOOK_BASE_CONTRAST: TonemapAgXLook
  const TONEMAP_AGX_LOOK_MEDIUM_LOW_CONTRAST: TonemapAgXLook
  const TONEMAP_AGX_LOOK_LOW_CONTRAST: TonemapAgXLook
  const TONEMAP_AGX_LOOK_VERY_LOW_CONTRAST: TonemapAgXLook
  type TemperatureType = number
  const TEMPERATURE_WHITE_BALANCE: TemperatureType
  const TEMPERATURE_COLOR_TEMPERATURE: TemperatureType
  interface ToonShadingParams {
    shadowHSV: Vector3
    skinShadowTint: Color
    mainLightMaxContribution: Color
    mainLightMultiplier: Color
    rimTint: Color
    rimIntensity: number
    depthEffectsSimpleOffset: number
    rimDepthThreshold: number
    rimDepthFadeRange: number
    faceDepthEffectsSimpleOffsetMultiplier: number
    depthShadowInfluence: number
    depthShadowThreshold: number
    depthShadowFadeRange: number
  }
  const ToonShadingParams: {
    (): ToonShadingParams
    /** @noSelf */
    'new'(): ToonShadingParams
  }
  interface Zone extends Omit<
    Drawable,
    | 'boundingBox'
    | 'inverseWorldTransform'
    | 'ambientColor'
    | 'ambientStartColor'
    | 'ambientEndColor'
    | 'fogColor'
    | 'fogDensity'
    | 'fogStart'
    | 'fogEnd'
    | 'fogHeight'
    | 'fogHeightScale'
    | 'priority'
    | 'heightFog'
    | 'skyFogIntensity'
    | 'override'
    | 'ambientGradient'
    | 'zoneTexture'
    | 'ambientSource'
    | 'sourceTexture'
    | 'ambientIntensity'
    | 'autoExposureEnabled'
    | 'autoExposurePlusEnabled'
    | 'autoExposureMinBrightness'
    | 'autoExposureMaxBrightness'
    | 'autoExposureBias'
    | 'autoExposureSpeedUp'
    | 'autoExposureSpeedDown'
    | 'autoExposureForceTarget'
    | 'ssrEnabled'
    | 'ssrUsePrevFrameColor'
    | 'ssrQuality'
    | 'ssrDenoiserEnabled'
    | 'ssgiEnabled'
    | 'ssgiQuality'
    | 'ssgiIntensity'
    | 'ssaoRadius'
    | 'ssaoIntensity'
    | 'motionBlurEnabled'
    | 'motionBlurAmount'
    | 'motionBlurMaxDistortion'
    | 'tonemapLUTEnabled'
    | 'tonemapMode'
    | 'tonemapLUT'
    | 'tonemapExposure'
    | 'tonemapFilmSlope'
    | 'tonemapFilmToe'
    | 'tonemapFilmShoulder'
    | 'tonemapFilmBlackClip'
    | 'tonemapFilmWhiteClip'
    | 'tonemapAgXLook'
    | 'temperatureType'
    | 'whiteTemp'
    | 'whiteTint'
    | 'colorSaturation'
    | 'colorSaturationShadows'
    | 'colorSaturationMidtones'
    | 'colorSaturationHighlights'
    | 'colorContrast'
    | 'colorContrastShadows'
    | 'colorContrastMidtones'
    | 'colorContrastHighlights'
    | 'colorGamma'
    | 'colorGammaShadows'
    | 'colorGammaMidtones'
    | 'colorGammaHighlights'
    | 'colorGain'
    | 'colorGainShadows'
    | 'colorGainMidtones'
    | 'colorGainHighlights'
    | 'colorOffset'
    | 'colorOffsetShadows'
    | 'colorOffsetMidtones'
    | 'colorOffsetHighlights'
    | 'colorCorrectionShadowsMax'
    | 'colorCorrectionHighlightsMin'
    | 'colorCorrectionHighlightsMax'
    | 'blueCorrection'
    | 'expandGamut'
    | 'toneCurveAmount'
    | 'toonShadingParams'
    | 'bloomPlusEnabled'
    | 'bloomThreshold'
    | 'bloomWeight'
    | 'bloomPlusIntensity'
    | 'bloomMode'
    | 'bloomUEIntensity'
    | 'bloomUEThreshold'
    | 'bloomUESizeScale'
    | 'volumetricFogEnabled'
    | 'volumetricFogOverrideLightColors'
    | 'volumetricFogDirectionalInscatteringColor'
    | 'skyLightVolumetricScatteringIntensity'
    | 'depthFogDensity'
    | 'depthFogStart'
    | 'depthFogEnd'
    | 'depthFogEnable'
    | 'heightFogDensity'
    | 'heightFogEnable'
    | 'heightFogFalloff'
    | 'heightFogHeight'
    | 'volumetricFogDensity'
    | 'volumetricFogHeight'
    | 'volumetricFogHeightFalloff'
    | 'volumetricFogScatteringColor'
    | 'volumetricFogAbsorptionColor'
    | 'volumetricFogAbsorptionIntensity'
    | 'volumetricFogPhaseG'
    | 'volumetricFogViewDistance'
    | 'volumetricFogStartDistance'
    | 'volumetricFogMaxOpacity'
    | 'volumetricFogShaftContrast'
    | 'volumetricFogShaftEdgeThreshold'
    | 'volumetricFogShaftEdgeSoftness'
    | 'volumetricFogShaftOcclusionThreshold'
    | 'volumetricFogShaftGroundFadeHeight'
    | 'volumetricFogShaftGroundFadeRange'
    | 'volumetricFogShaftDistanceFadeLength'
    | 'volumetricFogShaftSurfaceFadeRange'
    | 'envSpecTexture'
    | 'envTextureDiffIntensity'
    | 'envTextureSpecIntensity'
    | 'envCubeAngle'
    | 'envCubeFollowAngle'
    | 'fxaaEnabled'
    | 'vignetteEnabled'
    | 'vignetteIntensity'
    | 'vignetteTexture'
    | 'AddGBufferPostProcess'
    | 'RemoveGBufferPostProcess'
    | 'SetGBufferPostProcessEnabled'
    | 'MoveGBufferPostProcess'
    | 'ClearGBufferPostProcesses'
    | 'SetBoundingBox'
    | 'SetAmbientColor'
    | 'SetFogColor'
    | 'SetFogDensity'
    | 'SetFogStart'
    | 'SetFogEnd'
    | 'SetFogHeight'
    | 'SetFogHeightScale'
    | 'SetPriority'
    | 'SetHeightFog'
    | 'SetSkyFogIntensity'
    | 'SetOverride'
    | 'SetAmbientGradient'
    | 'SetZoneTexture'
    | 'SetAmbientSource'
    | 'SetSourceTexture'
    | 'SetSourceTextureFromBakeCache'
    | 'ClearCapturedEnvironment'
    | 'SetAmbientIntensity'
    | 'SetAutoExposureEnabled'
    | 'SetAutoExposurePlusEnabled'
    | 'SetAutoExposureMinBrightness'
    | 'SetAutoExposureMaxBrightness'
    | 'SetAutoExposureBias'
    | 'SetAutoExposureSpeedUp'
    | 'SetAutoExposureSpeedDown'
    | 'SetAutoExposureForceTarget'
    | 'SetSSREnabled'
    | 'SetSSRUsePrevFrameColor'
    | 'SetSSRQuality'
    | 'SetSSRDenoiserEnabled'
    | 'SetSSGIEnabled'
    | 'SetSSGIQuality'
    | 'SetSSGIIntensity'
    | 'SetSSAORadius'
    | 'SetSSAOIntensity'
    | 'SetMotionBlurEnabled'
    | 'SetMotionBlurAmount'
    | 'SetMotionBlurMaxDistortion'
    | 'SetTonemapLUTEnabled'
    | 'SetTonemapMode'
    | 'SetTonemapLUT'
    | 'SetTonemapExposure'
    | 'SetTonemapFilmSlope'
    | 'SetTonemapFilmToe'
    | 'SetTonemapFilmShoulder'
    | 'SetTonemapFilmBlackClip'
    | 'SetTonemapFilmWhiteClip'
    | 'SetTonemapAgXLook'
    | 'SetTemperatureType'
    | 'SetWhiteTemp'
    | 'SetWhiteTint'
    | 'SetColorSaturation'
    | 'SetColorSaturationShadows'
    | 'SetColorSaturationMidtones'
    | 'SetColorSaturationHighlights'
    | 'SetColorContrast'
    | 'SetColorContrastShadows'
    | 'SetColorContrastMidtones'
    | 'SetColorContrastHighlights'
    | 'SetColorGamma'
    | 'SetColorGammaShadows'
    | 'SetColorGammaMidtones'
    | 'SetColorGammaHighlights'
    | 'SetColorGain'
    | 'SetColorGainShadows'
    | 'SetColorGainMidtones'
    | 'SetColorGainHighlights'
    | 'SetColorOffset'
    | 'SetColorOffsetShadows'
    | 'SetColorOffsetMidtones'
    | 'SetColorOffsetHighlights'
    | 'SetColorCorrectionShadowsMax'
    | 'SetColorCorrectionHighlightsMin'
    | 'SetColorCorrectionHighlightsMax'
    | 'SetBlueCorrection'
    | 'SetExpandGamut'
    | 'SetToneCurveAmount'
    | 'SetToonShadingParams'
    | 'SetBloomPlusEnabled'
    | 'SetBloomThreshold'
    | 'SetBloomWeight'
    | 'SetBloomPlusIntensity'
    | 'SetBloomMode'
    | 'SetBloomUEIntensity'
    | 'SetBloomUEThreshold'
    | 'SetBloomUESizeScale'
    | 'SetBloomUESize'
    | 'SetBloomUETint'
    | 'SetVolumetricFogEnabled'
    | 'SetVolumetricFogOverrideLightColors'
    | 'SetVolumetricFogDirectionalInscatteringColor'
    | 'SetSkyLightVolumetricScatteringIntensity'
    | 'SetDepthFogDensity'
    | 'SetDepthFogStart'
    | 'SetDepthFogEnd'
    | 'SetDepthFogEnable'
    | 'SetHeightFogDensity'
    | 'SetHeightFogEnable'
    | 'SetHeightFogFalloff'
    | 'SetHeightFogHeight'
    | 'SetVolumetricFogDensity'
    | 'SetVolumetricFogHeight'
    | 'SetVolumetricFogHeightFalloff'
    | 'SetVolumetricFogScatteringColor'
    | 'SetVolumetricFogAbsorptionColor'
    | 'SetVolumetricFogAbsorptionIntensity'
    | 'SetVolumetricFogPhaseG'
    | 'SetVolumetricFogViewDistance'
    | 'SetVolumetricFogStartDistance'
    | 'SetVolumetricFogMaxOpacity'
    | 'SetVolumetricFogShaftContrast'
    | 'SetVolumetricFogShaftEdgeThreshold'
    | 'SetVolumetricFogShaftEdgeSoftness'
    | 'SetVolumetricFogShaftOcclusionThreshold'
    | 'SetVolumetricFogShaftGroundFadeHeight'
    | 'SetVolumetricFogShaftGroundFadeRange'
    | 'SetVolumetricFogShaftDistanceFadeLength'
    | 'SetVolumetricFogShaftSurfaceFadeRange'
    | 'SetEnvSpecTexture'
    | 'SetEnvTextureDiffIntensity'
    | 'SetEnvTextureSpecIntensity'
    | 'SetEnvCubeAngle'
    | 'SetEnvCubeFollowAngle'
    | 'SetFXAAEnabled'
    | 'SetVignetteEnabled'
    | 'SetVignetteIntensity'
    | 'SetVignetteTexture'
    | 'GetInverseWorldTransform'
    | 'GetAmbientColor'
    | 'GetAmbientStartColor'
    | 'GetAmbientEndColor'
    | 'GetFogColor'
    | 'GetFogDensity'
    | 'GetFogStart'
    | 'GetFogEnd'
    | 'GetFogHeight'
    | 'GetFogHeightScale'
    | 'GetPriority'
    | 'GetHeightFog'
    | 'GetSkyFogIntensity'
    | 'GetOverride'
    | 'GetAmbientGradient'
    | 'GetZoneTexture'
    | 'GetAmbientSource'
    | 'GetSourceTexture'
    | 'HasCapturedEnvironment'
    | 'GetAmbientIntensity'
    | 'GetAutoExposureEnabled'
    | 'GetAutoExposurePlusEnabled'
    | 'GetAutoExposureMinBrightness'
    | 'GetAutoExposureMaxBrightness'
    | 'GetAutoExposureBias'
    | 'GetAutoExposureSpeedUp'
    | 'GetAutoExposureSpeedDown'
    | 'GetAutoExposureForceTarget'
    | 'GetSSREnabled'
    | 'GetSSRUsePrevFrameColor'
    | 'GetSSRQuality'
    | 'GetSSRDenoiserEnabled'
    | 'GetSSGIEnabled'
    | 'GetSSGIQuality'
    | 'GetSSGIIntensity'
    | 'GetSSAORadius'
    | 'GetSSAOIntensity'
    | 'GetMotionBlurEnabled'
    | 'GetMotionBlurAmount'
    | 'GetMotionBlurMaxDistortion'
    | 'GetTonemapLUTEnabled'
    | 'GetTonemapMode'
    | 'GetTonemapLUT'
    | 'GetTonemapExposure'
    | 'GetTonemapFilmSlope'
    | 'GetTonemapFilmToe'
    | 'GetTonemapFilmShoulder'
    | 'GetTonemapFilmBlackClip'
    | 'GetTonemapFilmWhiteClip'
    | 'GetTonemapAgXLook'
    | 'GetTemperatureType'
    | 'GetWhiteTemp'
    | 'GetWhiteTint'
    | 'GetColorSaturation'
    | 'GetColorSaturationShadows'
    | 'GetColorSaturationMidtones'
    | 'GetColorSaturationHighlights'
    | 'GetColorContrast'
    | 'GetColorContrastShadows'
    | 'GetColorContrastMidtones'
    | 'GetColorContrastHighlights'
    | 'GetColorGamma'
    | 'GetColorGammaShadows'
    | 'GetColorGammaMidtones'
    | 'GetColorGammaHighlights'
    | 'GetColorGain'
    | 'GetColorGainShadows'
    | 'GetColorGainMidtones'
    | 'GetColorGainHighlights'
    | 'GetColorOffset'
    | 'GetColorOffsetShadows'
    | 'GetColorOffsetMidtones'
    | 'GetColorOffsetHighlights'
    | 'GetColorCorrectionShadowsMax'
    | 'GetColorCorrectionHighlightsMin'
    | 'GetColorCorrectionHighlightsMax'
    | 'GetBlueCorrection'
    | 'GetExpandGamut'
    | 'GetToneCurveAmount'
    | 'GetToonShadingParams'
    | 'GetBloomPlusEnabled'
    | 'GetBloomThreshold'
    | 'GetBloomWeight'
    | 'GetBloomPlusIntensity'
    | 'GetBloomMode'
    | 'GetBloomUEIntensity'
    | 'GetBloomUEThreshold'
    | 'GetBloomUESizeScale'
    | 'GetBloomUESize'
    | 'GetBloomUETint'
    | 'GetVolumetricFogEnabled'
    | 'GetVolumetricFogOverrideLightColors'
    | 'GetVolumetricFogDirectionalInscatteringColor'
    | 'GetSkyLightVolumetricScatteringIntensity'
    | 'GetDepthFogDensity'
    | 'GetDepthFogStart'
    | 'GetDepthFogEnd'
    | 'GetDepthFogEnable'
    | 'GetHeightFogDensity'
    | 'GetHeightFogEnable'
    | 'GetHeightFogFalloff'
    | 'GetHeightFogHeight'
    | 'GetVolumetricFogDensity'
    | 'GetVolumetricFogHeight'
    | 'GetVolumetricFogHeightFalloff'
    | 'GetVolumetricFogScatteringColor'
    | 'GetVolumetricFogAbsorptionColor'
    | 'GetVolumetricFogAbsorptionIntensity'
    | 'GetVolumetricFogPhaseG'
    | 'GetVolumetricFogViewDistance'
    | 'GetVolumetricFogStartDistance'
    | 'GetVolumetricFogMaxOpacity'
    | 'GetVolumetricFogShaftContrast'
    | 'GetVolumetricFogShaftEdgeThreshold'
    | 'GetVolumetricFogShaftEdgeSoftness'
    | 'GetVolumetricFogShaftOcclusionThreshold'
    | 'GetVolumetricFogShaftGroundFadeHeight'
    | 'GetVolumetricFogShaftGroundFadeRange'
    | 'GetVolumetricFogShaftDistanceFadeLength'
    | 'GetVolumetricFogShaftSurfaceFadeRange'
    | 'GetEnvSpecTexture'
    | 'GetEnvTextureDiffIntensity'
    | 'GetEnvTextureSpecIntensity'
    | 'GetEnvCubeAngle'
    | 'GetEnvCubeFollowAngle'
    | 'GetFXAAEnabled'
    | 'GetVignetteEnabled'
    | 'GetVignetteIntensity'
    | 'GetVignetteTexture'
    | 'IsInside'
  > {
    boundingBox: BoundingBox
    inverseWorldTransform: Matrix3x4
    ambientColor: Color
    ambientStartColor: Color
    ambientEndColor: Color
    fogColor: Color
    fogDensity: number
    fogStart: number
    fogEnd: number
    fogHeight: number
    fogHeightScale: number
    priority: number
    heightFog: boolean
    skyFogIntensity: number
    override: boolean
    ambientGradient: boolean
    zoneTexture: Texture
    ambientSource: AmbientSource
    sourceTexture: Texture
    ambientIntensity: number
    autoExposureEnabled: boolean
    autoExposurePlusEnabled: boolean
    autoExposureMinBrightness: number
    autoExposureMaxBrightness: number
    autoExposureBias: number
    autoExposureSpeedUp: number
    autoExposureSpeedDown: number
    autoExposureForceTarget: boolean
    ssrEnabled: boolean
    ssrUsePrevFrameColor: boolean
    ssrQuality: number
    ssrDenoiserEnabled: boolean
    ssgiEnabled: boolean
    ssgiQuality: number
    ssgiIntensity: number
    ssaoRadius: number
    ssaoIntensity: number
    motionBlurEnabled: boolean
    motionBlurAmount: number
    motionBlurMaxDistortion: number
    tonemapLUTEnabled: boolean
    tonemapMode: TonemapMode
    tonemapLUT: ColorLUT
    tonemapExposure: number
    tonemapFilmSlope: number
    tonemapFilmToe: number
    tonemapFilmShoulder: number
    tonemapFilmBlackClip: number
    tonemapFilmWhiteClip: number
    tonemapAgXLook: TonemapAgXLook
    temperatureType: TemperatureType
    whiteTemp: number
    whiteTint: number
    colorSaturation: Vector4
    colorSaturationShadows: Vector4
    colorSaturationMidtones: Vector4
    colorSaturationHighlights: Vector4
    colorContrast: Vector4
    colorContrastShadows: Vector4
    colorContrastMidtones: Vector4
    colorContrastHighlights: Vector4
    colorGamma: Vector4
    colorGammaShadows: Vector4
    colorGammaMidtones: Vector4
    colorGammaHighlights: Vector4
    colorGain: Vector4
    colorGainShadows: Vector4
    colorGainMidtones: Vector4
    colorGainHighlights: Vector4
    colorOffset: Vector4
    colorOffsetShadows: Vector4
    colorOffsetMidtones: Vector4
    colorOffsetHighlights: Vector4
    colorCorrectionShadowsMax: number
    colorCorrectionHighlightsMin: number
    colorCorrectionHighlightsMax: number
    blueCorrection: number
    expandGamut: number
    toneCurveAmount: number
    toonShadingParams: ToonShadingParams
    bloomPlusEnabled: boolean
    bloomThreshold: number
    bloomWeight: number
    bloomPlusIntensity: number
    bloomMode: BloomMode
    bloomUEIntensity: number
    bloomUEThreshold: number
    bloomUESizeScale: number
    volumetricFogEnabled: boolean
    volumetricFogOverrideLightColors: boolean
    volumetricFogDirectionalInscatteringColor: Color
    skyLightVolumetricScatteringIntensity: number
    depthFogDensity: number
    depthFogStart: number
    depthFogEnd: number
    depthFogEnable: boolean
    heightFogDensity: number
    heightFogEnable: boolean
    heightFogFalloff: number
    heightFogHeight: number
    volumetricFogDensity: number
    volumetricFogHeight: number
    volumetricFogHeightFalloff: number
    volumetricFogScatteringColor: Color
    volumetricFogAbsorptionColor: Color
    volumetricFogAbsorptionIntensity: number
    volumetricFogPhaseG: number
    volumetricFogViewDistance: number
    volumetricFogStartDistance: number
    volumetricFogMaxOpacity: number
    volumetricFogShaftContrast: number
    volumetricFogShaftEdgeThreshold: number
    volumetricFogShaftEdgeSoftness: number
    volumetricFogShaftOcclusionThreshold: number
    volumetricFogShaftGroundFadeHeight: number
    volumetricFogShaftGroundFadeRange: number
    volumetricFogShaftDistanceFadeLength: number
    volumetricFogShaftSurfaceFadeRange: number
    envSpecTexture: Texture
    envTextureDiffIntensity: number
    envTextureSpecIntensity: number
    envCubeAngle: number
    envCubeFollowAngle: number
    fxaaEnabled: boolean
    vignetteEnabled: boolean
    vignetteIntensity: number
    vignetteTexture: Texture
    AddGBufferPostProcess(material: Material): number
    RemoveGBufferPostProcess(handle: number): boolean
    SetGBufferPostProcessEnabled(handle: number, enabled: boolean): boolean
    MoveGBufferPostProcess(handle: number, index: number): boolean
    ClearGBufferPostProcesses(): undefined
    SetBoundingBox(box: BoundingBox): undefined
    SetAmbientColor(color: Color): undefined
    SetFogColor(color: Color): undefined
    SetFogDensity(density: number): undefined
    SetFogStart(start: number): undefined
    SetFogEnd(end_: number): undefined
    SetFogHeight(height: number): undefined
    SetFogHeightScale(scale: number): undefined
    SetPriority(priority: number): undefined
    SetHeightFog(enable: boolean): undefined
    SetSkyFogIntensity(value: number): undefined
    SetOverride(enable: boolean): undefined
    SetAmbientGradient(enable: boolean): undefined
    SetZoneTexture(texture: Texture): undefined
    SetAmbientSource(source: AmbientSource): undefined
    SetSourceTexture(texture: Texture): undefined
    SetSourceTextureFromBakeCache(texture: Texture): undefined
    ClearCapturedEnvironment(): undefined
    SetAmbientIntensity(intensity: number): undefined
    SetAutoExposureEnabled(value: boolean): undefined
    SetAutoExposurePlusEnabled(value: boolean): undefined
    SetAutoExposureMinBrightness(value: number): undefined
    SetAutoExposureMaxBrightness(value: number): undefined
    SetAutoExposureBias(value: number): undefined
    SetAutoExposureSpeedUp(value: number): undefined
    SetAutoExposureSpeedDown(value: number): undefined
    SetAutoExposureForceTarget(enable: boolean): undefined
    SetSSREnabled(enable: boolean): undefined
    SetSSRUsePrevFrameColor(enable: boolean): undefined
    SetSSRQuality(quality: number): undefined
    SetSSRDenoiserEnabled(enable: boolean): undefined
    SetSSGIEnabled(enable: boolean): undefined
    SetSSGIQuality(quality: number): undefined
    SetSSGIIntensity(intensity: number): undefined
    SetSSAORadius(radius: number): undefined
    SetSSAOIntensity(intensity: number): undefined
    SetMotionBlurEnabled(enable: boolean): undefined
    SetMotionBlurAmount(amount: number): undefined
    SetMotionBlurMaxDistortion(percent: number): undefined
    SetTonemapLUTEnabled(enable: boolean): undefined
    SetTonemapMode(mode: TonemapMode): undefined
    SetTonemapLUT(lut: ColorLUT): undefined
    SetTonemapExposure(value: number): undefined
    SetTonemapFilmSlope(value: number): undefined
    SetTonemapFilmToe(value: number): undefined
    SetTonemapFilmShoulder(value: number): undefined
    SetTonemapFilmBlackClip(value: number): undefined
    SetTonemapFilmWhiteClip(value: number): undefined
    SetTonemapAgXLook(look: TonemapAgXLook): undefined
    SetTemperatureType(type: TemperatureType): undefined
    SetWhiteTemp(value: number): undefined
    SetWhiteTint(value: number): undefined
    SetColorSaturation(value: Vector4): undefined
    SetColorSaturationShadows(value: Vector4): undefined
    SetColorSaturationMidtones(value: Vector4): undefined
    SetColorSaturationHighlights(value: Vector4): undefined
    SetColorContrast(value: Vector4): undefined
    SetColorContrastShadows(value: Vector4): undefined
    SetColorContrastMidtones(value: Vector4): undefined
    SetColorContrastHighlights(value: Vector4): undefined
    SetColorGamma(value: Vector4): undefined
    SetColorGammaShadows(value: Vector4): undefined
    SetColorGammaMidtones(value: Vector4): undefined
    SetColorGammaHighlights(value: Vector4): undefined
    SetColorGain(value: Vector4): undefined
    SetColorGainShadows(value: Vector4): undefined
    SetColorGainMidtones(value: Vector4): undefined
    SetColorGainHighlights(value: Vector4): undefined
    SetColorOffset(value: Vector4): undefined
    SetColorOffsetShadows(value: Vector4): undefined
    SetColorOffsetMidtones(value: Vector4): undefined
    SetColorOffsetHighlights(value: Vector4): undefined
    SetColorCorrectionShadowsMax(value: number): undefined
    SetColorCorrectionHighlightsMin(value: number): undefined
    SetColorCorrectionHighlightsMax(value: number): undefined
    SetBlueCorrection(value: number): undefined
    SetExpandGamut(value: number): undefined
    SetToneCurveAmount(value: number): undefined
    SetToonShadingParams(params: ToonShadingParams): undefined
    SetBloomPlusEnabled(value: boolean): undefined
    SetBloomThreshold(value: number): undefined
    SetBloomWeight(value: number): undefined
    SetBloomPlusIntensity(value: number): undefined
    SetBloomMode(mode: BloomMode): undefined
    SetBloomUEIntensity(value: number): undefined
    SetBloomUEThreshold(value: number): undefined
    SetBloomUESizeScale(value: number): undefined
    SetBloomUESize(stage: number, size: number): undefined
    SetBloomUETint(stage: number, tint: Color): undefined
    SetVolumetricFogEnabled(enable: boolean): undefined
    SetVolumetricFogOverrideLightColors(enable: boolean): undefined
    SetVolumetricFogDirectionalInscatteringColor(color: Color): undefined
    SetSkyLightVolumetricScatteringIntensity(intensity: number): undefined
    SetDepthFogDensity(value: number): undefined
    SetDepthFogStart(value: number): undefined
    SetDepthFogEnd(value: number): undefined
    SetDepthFogEnable(enable: boolean): undefined
    SetHeightFogDensity(value: number): undefined
    SetHeightFogEnable(enable: boolean): undefined
    SetHeightFogFalloff(value: number): undefined
    SetHeightFogHeight(value: number): undefined
    SetVolumetricFogDensity(value: number): undefined
    SetVolumetricFogHeight(value: number): undefined
    SetVolumetricFogHeightFalloff(value: number): undefined
    SetVolumetricFogScatteringColor(color: Color): undefined
    SetVolumetricFogAbsorptionColor(color: Color): undefined
    SetVolumetricFogAbsorptionIntensity(value: number): undefined
    SetVolumetricFogPhaseG(value: number): undefined
    SetVolumetricFogViewDistance(value: number): undefined
    SetVolumetricFogStartDistance(value: number): undefined
    SetVolumetricFogMaxOpacity(value: number): undefined
    SetVolumetricFogShaftContrast(value: number): undefined
    SetVolumetricFogShaftEdgeThreshold(value: number): undefined
    SetVolumetricFogShaftEdgeSoftness(value: number): undefined
    SetVolumetricFogShaftOcclusionThreshold(value: number): undefined
    SetVolumetricFogShaftGroundFadeHeight(value: number): undefined
    SetVolumetricFogShaftGroundFadeRange(value: number): undefined
    SetVolumetricFogShaftDistanceFadeLength(value: number): undefined
    SetVolumetricFogShaftSurfaceFadeRange(value: number): undefined
    SetEnvSpecTexture(texture: Texture): undefined
    SetEnvTextureDiffIntensity(intensity: number): undefined
    SetEnvTextureSpecIntensity(intensity: number): undefined
    SetEnvCubeAngle(value: number): undefined
    SetEnvCubeFollowAngle(value: number): undefined
    SetFXAAEnabled(value: boolean): undefined
    SetVignetteEnabled(enable: boolean): undefined
    SetVignetteIntensity(intensity: number): undefined
    SetVignetteTexture(vignetteTexture: Texture): undefined
    GetInverseWorldTransform(): Matrix3x4
    GetAmbientColor(): Color
    GetAmbientStartColor(): Color
    GetAmbientEndColor(): Color
    GetFogColor(): Color
    GetFogDensity(): number
    GetFogStart(): number
    GetFogEnd(): number
    GetFogHeight(): number
    GetFogHeightScale(): number
    GetPriority(): number
    GetHeightFog(): boolean
    GetSkyFogIntensity(): number
    GetOverride(): boolean
    GetAmbientGradient(): boolean
    GetZoneTexture(): Texture
    GetAmbientSource(): AmbientSource
    GetSourceTexture(): Texture
    HasCapturedEnvironment(): boolean
    GetAmbientIntensity(): number
    GetAutoExposureEnabled(): boolean
    GetAutoExposurePlusEnabled(): boolean
    GetAutoExposureMinBrightness(): number
    GetAutoExposureMaxBrightness(): number
    GetAutoExposureBias(): number
    GetAutoExposureSpeedUp(): number
    GetAutoExposureSpeedDown(): number
    GetAutoExposureForceTarget(): boolean
    GetSSREnabled(): boolean
    GetSSRUsePrevFrameColor(): boolean
    GetSSRQuality(): number
    GetSSRDenoiserEnabled(): boolean
    GetSSGIEnabled(): boolean
    GetSSGIQuality(): number
    GetSSGIIntensity(): number
    GetSSAORadius(): number
    GetSSAOIntensity(): number
    GetMotionBlurEnabled(): boolean
    GetMotionBlurAmount(): number
    GetMotionBlurMaxDistortion(): number
    GetTonemapLUTEnabled(): boolean
    GetTonemapMode(): TonemapMode
    GetTonemapLUT(): ColorLUT
    GetTonemapExposure(): number
    GetTonemapFilmSlope(): number
    GetTonemapFilmToe(): number
    GetTonemapFilmShoulder(): number
    GetTonemapFilmBlackClip(): number
    GetTonemapFilmWhiteClip(): number
    GetTonemapAgXLook(): TonemapAgXLook
    GetTemperatureType(): TemperatureType
    GetWhiteTemp(): number
    GetWhiteTint(): number
    GetColorSaturation(): Vector4
    GetColorSaturationShadows(): Vector4
    GetColorSaturationMidtones(): Vector4
    GetColorSaturationHighlights(): Vector4
    GetColorContrast(): Vector4
    GetColorContrastShadows(): Vector4
    GetColorContrastMidtones(): Vector4
    GetColorContrastHighlights(): Vector4
    GetColorGamma(): Vector4
    GetColorGammaShadows(): Vector4
    GetColorGammaMidtones(): Vector4
    GetColorGammaHighlights(): Vector4
    GetColorGain(): Vector4
    GetColorGainShadows(): Vector4
    GetColorGainMidtones(): Vector4
    GetColorGainHighlights(): Vector4
    GetColorOffset(): Vector4
    GetColorOffsetShadows(): Vector4
    GetColorOffsetMidtones(): Vector4
    GetColorOffsetHighlights(): Vector4
    GetColorCorrectionShadowsMax(): number
    GetColorCorrectionHighlightsMin(): number
    GetColorCorrectionHighlightsMax(): number
    GetBlueCorrection(): number
    GetExpandGamut(): number
    GetToneCurveAmount(): number
    GetToonShadingParams(): ToonShadingParams
    GetBloomPlusEnabled(): boolean
    GetBloomThreshold(): number
    GetBloomWeight(): number
    GetBloomPlusIntensity(): number
    GetBloomMode(): BloomMode
    GetBloomUEIntensity(): number
    GetBloomUEThreshold(): number
    GetBloomUESizeScale(): number
    GetBloomUESize(stage: number): number
    GetBloomUETint(stage: number): Color
    GetVolumetricFogEnabled(): boolean
    GetVolumetricFogOverrideLightColors(): boolean
    GetVolumetricFogDirectionalInscatteringColor(): Color
    GetSkyLightVolumetricScatteringIntensity(): number
    GetDepthFogDensity(): number
    GetDepthFogStart(): number
    GetDepthFogEnd(): number
    GetDepthFogEnable(): boolean
    GetHeightFogDensity(): number
    GetHeightFogEnable(): boolean
    GetHeightFogFalloff(): number
    GetHeightFogHeight(): number
    GetVolumetricFogDensity(): number
    GetVolumetricFogHeight(): number
    GetVolumetricFogHeightFalloff(): number
    GetVolumetricFogScatteringColor(): Color
    GetVolumetricFogAbsorptionColor(): Color
    GetVolumetricFogAbsorptionIntensity(): number
    GetVolumetricFogPhaseG(): number
    GetVolumetricFogViewDistance(): number
    GetVolumetricFogStartDistance(): number
    GetVolumetricFogMaxOpacity(): number
    GetVolumetricFogShaftContrast(): number
    GetVolumetricFogShaftEdgeThreshold(): number
    GetVolumetricFogShaftEdgeSoftness(): number
    GetVolumetricFogShaftOcclusionThreshold(): number
    GetVolumetricFogShaftGroundFadeHeight(): number
    GetVolumetricFogShaftGroundFadeRange(): number
    GetVolumetricFogShaftDistanceFadeLength(): number
    GetVolumetricFogShaftSurfaceFadeRange(): number
    GetEnvSpecTexture(): Texture
    GetEnvTextureDiffIntensity(): number
    GetEnvTextureSpecIntensity(): number
    GetEnvCubeAngle(): number
    GetEnvCubeFollowAngle(): number
    GetFXAAEnabled(): boolean
    GetVignetteEnabled(): boolean
    GetVignetteIntensity(): number
    GetVignetteTexture(): Texture
    IsInside(point: Vector3): boolean
  }
  const Zone: {}
}
