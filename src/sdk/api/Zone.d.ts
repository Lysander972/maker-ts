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
    ClearGBufferPostProcesses(): LuaMultiReturn<[undefined]>
    SetBoundingBox(box: BoundingBox): LuaMultiReturn<[undefined]>
    SetAmbientColor(color: Color): LuaMultiReturn<[undefined]>
    SetFogColor(color: Color): LuaMultiReturn<[undefined]>
    SetFogDensity(density: number): LuaMultiReturn<[undefined]>
    SetFogStart(start: number): LuaMultiReturn<[undefined]>
    SetFogEnd(end_: number): LuaMultiReturn<[undefined]>
    SetFogHeight(height: number): LuaMultiReturn<[undefined]>
    SetFogHeightScale(scale: number): LuaMultiReturn<[undefined]>
    SetPriority(priority: number): LuaMultiReturn<[undefined]>
    SetHeightFog(enable: boolean): LuaMultiReturn<[undefined]>
    SetSkyFogIntensity(value: number): LuaMultiReturn<[undefined]>
    SetOverride(enable: boolean): LuaMultiReturn<[undefined]>
    SetAmbientGradient(enable: boolean): LuaMultiReturn<[undefined]>
    SetZoneTexture(texture: Texture): LuaMultiReturn<[undefined]>
    SetAmbientSource(source: AmbientSource): LuaMultiReturn<[undefined]>
    SetSourceTexture(texture: Texture): LuaMultiReturn<[undefined]>
    SetSourceTextureFromBakeCache(texture: Texture): LuaMultiReturn<[undefined]>
    ClearCapturedEnvironment(): LuaMultiReturn<[undefined]>
    SetAmbientIntensity(intensity: number): LuaMultiReturn<[undefined]>
    SetAutoExposureEnabled(value: boolean): LuaMultiReturn<[undefined]>
    SetAutoExposurePlusEnabled(value: boolean): LuaMultiReturn<[undefined]>
    SetAutoExposureMinBrightness(value: number): LuaMultiReturn<[undefined]>
    SetAutoExposureMaxBrightness(value: number): LuaMultiReturn<[undefined]>
    SetAutoExposureBias(value: number): LuaMultiReturn<[undefined]>
    SetAutoExposureSpeedUp(value: number): LuaMultiReturn<[undefined]>
    SetAutoExposureSpeedDown(value: number): LuaMultiReturn<[undefined]>
    SetAutoExposureForceTarget(enable: boolean): LuaMultiReturn<[undefined]>
    SetSSREnabled(enable: boolean): LuaMultiReturn<[undefined]>
    SetSSRUsePrevFrameColor(enable: boolean): LuaMultiReturn<[undefined]>
    SetSSRQuality(quality: number): LuaMultiReturn<[undefined]>
    SetSSRDenoiserEnabled(enable: boolean): LuaMultiReturn<[undefined]>
    SetSSGIEnabled(enable: boolean): LuaMultiReturn<[undefined]>
    SetSSGIQuality(quality: number): LuaMultiReturn<[undefined]>
    SetSSGIIntensity(intensity: number): LuaMultiReturn<[undefined]>
    SetSSAORadius(radius: number): LuaMultiReturn<[undefined]>
    SetSSAOIntensity(intensity: number): LuaMultiReturn<[undefined]>
    SetMotionBlurEnabled(enable: boolean): LuaMultiReturn<[undefined]>
    SetMotionBlurAmount(amount: number): LuaMultiReturn<[undefined]>
    SetMotionBlurMaxDistortion(percent: number): LuaMultiReturn<[undefined]>
    SetTonemapLUTEnabled(enable: boolean): LuaMultiReturn<[undefined]>
    SetTonemapMode(mode: TonemapMode): LuaMultiReturn<[undefined]>
    SetTonemapLUT(lut: ColorLUT): LuaMultiReturn<[undefined]>
    SetTonemapExposure(value: number): LuaMultiReturn<[undefined]>
    SetTonemapFilmSlope(value: number): LuaMultiReturn<[undefined]>
    SetTonemapFilmToe(value: number): LuaMultiReturn<[undefined]>
    SetTonemapFilmShoulder(value: number): LuaMultiReturn<[undefined]>
    SetTonemapFilmBlackClip(value: number): LuaMultiReturn<[undefined]>
    SetTonemapFilmWhiteClip(value: number): LuaMultiReturn<[undefined]>
    SetTonemapAgXLook(look: TonemapAgXLook): LuaMultiReturn<[undefined]>
    SetTemperatureType(type: TemperatureType): LuaMultiReturn<[undefined]>
    SetWhiteTemp(value: number): LuaMultiReturn<[undefined]>
    SetWhiteTint(value: number): LuaMultiReturn<[undefined]>
    SetColorSaturation(value: Vector4): LuaMultiReturn<[undefined]>
    SetColorSaturationShadows(value: Vector4): LuaMultiReturn<[undefined]>
    SetColorSaturationMidtones(value: Vector4): LuaMultiReturn<[undefined]>
    SetColorSaturationHighlights(value: Vector4): LuaMultiReturn<[undefined]>
    SetColorContrast(value: Vector4): LuaMultiReturn<[undefined]>
    SetColorContrastShadows(value: Vector4): LuaMultiReturn<[undefined]>
    SetColorContrastMidtones(value: Vector4): LuaMultiReturn<[undefined]>
    SetColorContrastHighlights(value: Vector4): LuaMultiReturn<[undefined]>
    SetColorGamma(value: Vector4): LuaMultiReturn<[undefined]>
    SetColorGammaShadows(value: Vector4): LuaMultiReturn<[undefined]>
    SetColorGammaMidtones(value: Vector4): LuaMultiReturn<[undefined]>
    SetColorGammaHighlights(value: Vector4): LuaMultiReturn<[undefined]>
    SetColorGain(value: Vector4): LuaMultiReturn<[undefined]>
    SetColorGainShadows(value: Vector4): LuaMultiReturn<[undefined]>
    SetColorGainMidtones(value: Vector4): LuaMultiReturn<[undefined]>
    SetColorGainHighlights(value: Vector4): LuaMultiReturn<[undefined]>
    SetColorOffset(value: Vector4): LuaMultiReturn<[undefined]>
    SetColorOffsetShadows(value: Vector4): LuaMultiReturn<[undefined]>
    SetColorOffsetMidtones(value: Vector4): LuaMultiReturn<[undefined]>
    SetColorOffsetHighlights(value: Vector4): LuaMultiReturn<[undefined]>
    SetColorCorrectionShadowsMax(value: number): LuaMultiReturn<[undefined]>
    SetColorCorrectionHighlightsMin(value: number): LuaMultiReturn<[undefined]>
    SetColorCorrectionHighlightsMax(value: number): LuaMultiReturn<[undefined]>
    SetBlueCorrection(value: number): LuaMultiReturn<[undefined]>
    SetExpandGamut(value: number): LuaMultiReturn<[undefined]>
    SetToneCurveAmount(value: number): LuaMultiReturn<[undefined]>
    SetToonShadingParams(params: ToonShadingParams): LuaMultiReturn<[undefined]>
    SetBloomPlusEnabled(value: boolean): LuaMultiReturn<[undefined]>
    SetBloomThreshold(value: number): LuaMultiReturn<[undefined]>
    SetBloomWeight(value: number): LuaMultiReturn<[undefined]>
    SetBloomPlusIntensity(value: number): LuaMultiReturn<[undefined]>
    SetBloomMode(mode: BloomMode): LuaMultiReturn<[undefined]>
    SetBloomUEIntensity(value: number): LuaMultiReturn<[undefined]>
    SetBloomUEThreshold(value: number): LuaMultiReturn<[undefined]>
    SetBloomUESizeScale(value: number): LuaMultiReturn<[undefined]>
    SetBloomUESize(stage: number, size: number): LuaMultiReturn<[undefined]>
    SetBloomUETint(stage: number, tint: Color): LuaMultiReturn<[undefined]>
    SetVolumetricFogEnabled(enable: boolean): LuaMultiReturn<[undefined]>
    SetVolumetricFogOverrideLightColors(enable: boolean): LuaMultiReturn<[undefined]>
    SetVolumetricFogDirectionalInscatteringColor(color: Color): LuaMultiReturn<[undefined]>
    SetSkyLightVolumetricScatteringIntensity(intensity: number): LuaMultiReturn<[undefined]>
    SetDepthFogDensity(value: number): LuaMultiReturn<[undefined]>
    SetDepthFogStart(value: number): LuaMultiReturn<[undefined]>
    SetDepthFogEnd(value: number): LuaMultiReturn<[undefined]>
    SetDepthFogEnable(enable: boolean): LuaMultiReturn<[undefined]>
    SetHeightFogDensity(value: number): LuaMultiReturn<[undefined]>
    SetHeightFogEnable(enable: boolean): LuaMultiReturn<[undefined]>
    SetHeightFogFalloff(value: number): LuaMultiReturn<[undefined]>
    SetHeightFogHeight(value: number): LuaMultiReturn<[undefined]>
    SetVolumetricFogDensity(value: number): LuaMultiReturn<[undefined]>
    SetVolumetricFogHeight(value: number): LuaMultiReturn<[undefined]>
    SetVolumetricFogHeightFalloff(value: number): LuaMultiReturn<[undefined]>
    SetVolumetricFogScatteringColor(color: Color): LuaMultiReturn<[undefined]>
    SetVolumetricFogAbsorptionColor(color: Color): LuaMultiReturn<[undefined]>
    SetVolumetricFogAbsorptionIntensity(value: number): LuaMultiReturn<[undefined]>
    SetVolumetricFogPhaseG(value: number): LuaMultiReturn<[undefined]>
    SetVolumetricFogViewDistance(value: number): LuaMultiReturn<[undefined]>
    SetVolumetricFogStartDistance(value: number): LuaMultiReturn<[undefined]>
    SetVolumetricFogMaxOpacity(value: number): LuaMultiReturn<[undefined]>
    SetVolumetricFogShaftContrast(value: number): LuaMultiReturn<[undefined]>
    SetVolumetricFogShaftEdgeThreshold(value: number): LuaMultiReturn<[undefined]>
    SetVolumetricFogShaftEdgeSoftness(value: number): LuaMultiReturn<[undefined]>
    SetVolumetricFogShaftOcclusionThreshold(value: number): LuaMultiReturn<[undefined]>
    SetVolumetricFogShaftGroundFadeHeight(value: number): LuaMultiReturn<[undefined]>
    SetVolumetricFogShaftGroundFadeRange(value: number): LuaMultiReturn<[undefined]>
    SetVolumetricFogShaftDistanceFadeLength(value: number): LuaMultiReturn<[undefined]>
    SetVolumetricFogShaftSurfaceFadeRange(value: number): LuaMultiReturn<[undefined]>
    SetEnvSpecTexture(texture: Texture): LuaMultiReturn<[undefined]>
    SetEnvTextureDiffIntensity(intensity: number): LuaMultiReturn<[undefined]>
    SetEnvTextureSpecIntensity(intensity: number): LuaMultiReturn<[undefined]>
    SetEnvCubeAngle(value: number): LuaMultiReturn<[undefined]>
    SetEnvCubeFollowAngle(value: number): LuaMultiReturn<[undefined]>
    SetFXAAEnabled(value: boolean): LuaMultiReturn<[undefined]>
    SetVignetteEnabled(enable: boolean): LuaMultiReturn<[undefined]>
    SetVignetteIntensity(intensity: number): LuaMultiReturn<[undefined]>
    SetVignetteTexture(vignetteTexture: Texture): LuaMultiReturn<[undefined]>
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
