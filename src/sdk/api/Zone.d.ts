/** @noSelf */
declare module 'maker/internal' {
  /** AmbientSource enum values */
  type AmbientSource = number
  const AMBIENT_PREBAKED: AmbientSource
  const AMBIENT_SKYBOX: AmbientSource
  const AMBIENT_COLOR: AmbientSource
  /** BloomMode enum values */
  type BloomMode = number
  const BLOOM_MODE_LEGACY: BloomMode
  const BLOOM_MODE_PLUS: BloomMode
  const BLOOM_MODE_UE: BloomMode
  /** TonemapMode enum values */
  type TonemapMode = number
  const TONEMAP_MODE_NONE: TonemapMode
  const TONEMAP_MODE_ACES: TonemapMode
  const TONEMAP_MODE_LUT: TonemapMode
  const TONEMAP_MODE_AGX: TonemapMode
  const TONEMAP_MODE_NEUTRAL: TonemapMode
  const TONEMAP_MODE_FILMIC: TonemapMode
  /** TonemapAgXLook enum values */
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
  /** TemperatureType enum values */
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
    /** Ambient color. PBR materials use it as their flat ambient term only with the AMBIENT_COLOR ambient source; most scenes keep the default SH + IBL ambient (LightGroup presets, sourceTexture or SkyLightCapture), where it has no effect on PBR materials. */
    ambientColor: Color
    ambientStartColor: Color
    ambientEndColor: Color
    fogColor: Color
    /** Deprecated: use depthFogDensity (same value). */
    fogDensity: number
    /** Deprecated: use depthFogStart (same value). */
    fogStart: number
    /** Deprecated: use depthFogEnd (same value). */
    fogEnd: number
    /** Deprecated: use heightFogHeight (same value). */
    fogHeight: number
    /** Deprecated: use heightFogFalloff = fogHeightScale * 100. */
    fogHeightScale: number
    priority: number
    /** Deprecated: use heightFogEnable (same value). */
    heightFog: boolean
    skyFogIntensity: number
    override: boolean
    ambientGradient: boolean
    zoneTexture: Texture
    /** Ambient source. AMBIENT_PREBAKED (default) and AMBIENT_SKYBOX light PBR materials from SH + IBL; AMBIENT_COLOR uses the flat ambientColor instead of the SH. */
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
    /**
     * Append a GBuffer effect; the zone retains the Material.
     * @param material - Material using render_mode gbuffer_postprocess
     * @returns handle Nonzero zone-local registration handle, or 0 for invalid material
     */
    AddGBufferPostProcess(material: Material): number
    /**
     * Remove the effect identified by handle.
     * @param handle - Registration handle
     * @returns success False if the handle is unknown
     */
    RemoveGBufferPostProcess(handle: number): boolean
    /**
     * Enable or disable an effect while preserving its order.
     * @param handle - Registration handle
     * @param enabled - Whether the effect executes
     * @returns success False if the handle is unknown
     */
    SetGBufferPostProcessEnabled(handle: number, enabled: boolean): boolean
    /**
     * Move an effect to a zero-based position in the chain.
     * @param handle - Registration handle
     * @param index - New zero-based index, less than the number of registrations
     * @returns success False for an unknown handle or invalid index
     */
    MoveGBufferPostProcess(handle: number, index: number): boolean
    /** Remove all effects and release the zone's Material references. */
    ClearGBufferPostProcesses(): LuaMultiReturn<[undefined]>
    SetBoundingBox(box: BoundingBox): LuaMultiReturn<[undefined]>
    /**
     * Ambient color. PBR materials use it as their flat ambient term only with the AMBIENT_COLOR ambient source; most
     * scenes keep the default SH + IBL ambient (LightGroup presets, sourceTexture or SkyLightCapture), where it has no
     * effect on PBR materials.
     */
    SetAmbientColor(color: Color): LuaMultiReturn<[undefined]>
    SetFogColor(color: Color): LuaMultiReturn<[undefined]>
    /** Deprecated. Use SetDepthFogDensity (same value). */
    SetFogDensity(density: number): LuaMultiReturn<[undefined]>
    /** Deprecated. Use SetDepthFogStart (same value). */
    SetFogStart(start: number): LuaMultiReturn<[undefined]>
    /** Deprecated. Use SetDepthFogEnd (same value). */
    SetFogEnd(end_: number): LuaMultiReturn<[undefined]>
    /** Deprecated. Use SetHeightFogHeight (same value). */
    SetFogHeight(height: number): LuaMultiReturn<[undefined]>
    /** Deprecated. Use SetHeightFogFalloff(scale * 100): heightFogFalloff is 100x fogHeightScale. */
    SetFogHeightScale(scale: number): LuaMultiReturn<[undefined]>
    SetPriority(priority: number): LuaMultiReturn<[undefined]>
    /** Deprecated. Use SetHeightFogEnable (same value). */
    SetHeightFog(enable: boolean): LuaMultiReturn<[undefined]>
    SetSkyFogIntensity(value: number): LuaMultiReturn<[undefined]>
    SetOverride(enable: boolean): LuaMultiReturn<[undefined]>
    SetAmbientGradient(enable: boolean): LuaMultiReturn<[undefined]>
    SetZoneTexture(texture: Texture): LuaMultiReturn<[undefined]>
    /**
     * Ambient source. AMBIENT_PREBAKED (default) and AMBIENT_SKYBOX light PBR materials from SH + IBL; AMBIENT_COLOR
     * uses the flat ambientColor instead of the SH.
     */
    SetAmbientSource(source: AmbientSource): LuaMultiReturn<[undefined]>
    SetSourceTexture(texture: Texture): LuaMultiReturn<[undefined]>
    SetSourceTextureFromBakeCache(texture: Texture): LuaMultiReturn<[undefined]>
    /** Drop the environment captured by SkyLightCapture and fall back to the sourceTexture bake or prebaked data. */
    ClearCapturedEnvironment(): LuaMultiReturn<[undefined]>
    SetAmbientIntensity(intensity: number): LuaMultiReturn<[undefined]>
    SetAutoExposureEnabled(value: boolean): LuaMultiReturn<[undefined]>
    /** Select the UE-style histogram auto exposure path. Requires autoExposureEnabled; the min/max brightness, bias, speed and force-target settings below apply only on this path. */
    SetAutoExposurePlusEnabled(value: boolean): LuaMultiReturn<[undefined]>
    /** Set the auto exposure white point lower limit (EV when extended luminance range is on). Must be below the upper limit, otherwise the target exposure is used directly. Plus path only. */
    SetAutoExposureMinBrightness(value: number): LuaMultiReturn<[undefined]>
    /** Set the auto exposure white point upper limit (EV when extended luminance range is on). Must be above the lower limit, otherwise the target exposure is used directly. Plus path only. */
    SetAutoExposureMaxBrightness(value: number): LuaMultiReturn<[undefined]>
    /** Set exposure compensation in EV; positive values brighten the image. Plus path only. */
    SetAutoExposureBias(value: number): LuaMultiReturn<[undefined]>
    /** Set the adaptation speed when the scene gets brighter; negative values fall back to the target exposure. Plus path only. */
    SetAutoExposureSpeedUp(value: number): LuaMultiReturn<[undefined]>
    /** Set the adaptation speed when the scene gets darker; negative values fall back to the target exposure. Plus path only. */
    SetAutoExposureSpeedDown(value: number): LuaMultiReturn<[undefined]>
    /** Skip temporal adaptation and use the target exposure every frame (useful when the script drives brightness itself). Plus path only. */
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
    /** Set depth (distance) fog density multiplier. */
    SetDepthFogDensity(value: number): LuaMultiReturn<[undefined]>
    /** Set the distance where depth fog starts. */
    SetDepthFogStart(value: number): LuaMultiReturn<[undefined]>
    /** Set the distance where depth fog reaches full density. */
    SetDepthFogEnd(value: number): LuaMultiReturn<[undefined]>
    /** Enable or disable depth fog. */
    SetDepthFogEnable(enable: boolean): LuaMultiReturn<[undefined]>
    /** Set height fog density. */
    SetHeightFogDensity(value: number): LuaMultiReturn<[undefined]>
    /** Enable or disable height fog. */
    SetHeightFogEnable(enable: boolean): LuaMultiReturn<[undefined]>
    /** Set height fog falloff; larger values thin the fog faster above the fog height. */
    SetHeightFogFalloff(value: number): LuaMultiReturn<[undefined]>
    /** Set the world height where height fog is densest. */
    SetHeightFogHeight(value: number): LuaMultiReturn<[undefined]>
    /** Set volumetric fog extinction density at the fog height. Typical range 0.002-0.02; clamped to >= 0. */
    SetVolumetricFogDensity(value: number): LuaMultiReturn<[undefined]>
    /** Set the world height where volumetric fog has its base density. */
    SetVolumetricFogHeight(value: number): LuaMultiReturn<[undefined]>
    /** Set how quickly volumetric fog thins with height. Small values keep media high up so tall lights still show beams; clamped to >= 0. */
    SetVolumetricFogHeightFalloff(value: number): LuaMultiReturn<[undefined]>
    /** Set volumetric fog scattering colour. */
    SetVolumetricFogScatteringColor(color: Color): LuaMultiReturn<[undefined]>
    /** Set volumetric fog absorption colour. */
    SetVolumetricFogAbsorptionColor(color: Color): LuaMultiReturn<[undefined]>
    /** Set volumetric fog absorption intensity; clamped to >= 0. */
    SetVolumetricFogAbsorptionIntensity(value: number): LuaMultiReturn<[undefined]>
    /** Set the Henyey-Greenstein phase g; positive values scatter forward (brighter when looking toward lights). Clamped to [-0.95, 0.95]. */
    SetVolumetricFogPhaseG(value: number): LuaMultiReturn<[undefined]>
    /** Set the distance covered by the volumetric fog grid; clamped to >= 0. */
    SetVolumetricFogViewDistance(value: number): LuaMultiReturn<[undefined]>
    /** Set the camera distance where volumetric fog starts; clamped to >= 0. */
    SetVolumetricFogStartDistance(value: number): LuaMultiReturn<[undefined]>
    /** Set the maximum volumetric fog opacity; clamped to [0, 1]. */
    SetVolumetricFogMaxOpacity(value: number): LuaMultiReturn<[undefined]>
    /** Set light shaft contrast; 0 disables shaft enhancement. Clamped to [0, 1]. */
    SetVolumetricFogShaftContrast(value: number): LuaMultiReturn<[undefined]>
    /** Set the shadow edge threshold used by shaft enhancement; clamped to [0, 1]. */
    SetVolumetricFogShaftEdgeThreshold(value: number): LuaMultiReturn<[undefined]>
    /** Set the shadow edge softness used by shaft enhancement; clamped to [0, 1]. */
    SetVolumetricFogShaftEdgeSoftness(value: number): LuaMultiReturn<[undefined]>
    /** Set the occlusion threshold used by shaft enhancement; clamped to [0, 0.5]. */
    SetVolumetricFogShaftOcclusionThreshold(value: number): LuaMultiReturn<[undefined]>
    /** Set the world height below which shaft enhancement fades out. */
    SetVolumetricFogShaftGroundFadeHeight(value: number): LuaMultiReturn<[undefined]>
    /** Set the height range of the shaft ground fade; clamped to >= 0. */
    SetVolumetricFogShaftGroundFadeRange(value: number): LuaMultiReturn<[undefined]>
    /** Set the camera distance over which shaft enhancement fades out; clamped to >= 0. */
    SetVolumetricFogShaftDistanceFadeLength(value: number): LuaMultiReturn<[undefined]>
    /** Set the distance near surfaces where shaft enhancement fades out; clamped to >= 0. */
    SetVolumetricFogShaftSurfaceFadeRange(value: number): LuaMultiReturn<[undefined]>
    /** Set the prefiltered specular IBL cubemap directly. Use SetSourceTexture for raw sky images; a baked source result takes precedence over this texture. */
    SetEnvSpecTexture(texture: Texture): LuaMultiReturn<[undefined]>
    /** Set the diffuse (SH) environment lighting intensity. */
    SetEnvTextureDiffIntensity(intensity: number): LuaMultiReturn<[undefined]>
    /** Set the specular (IBL) environment lighting intensity. */
    SetEnvTextureSpecIntensity(intensity: number): LuaMultiReturn<[undefined]>
    /** Set the environment cubemap rotation around the Y axis, in degrees. The applied rotation is envCubeAngle + envCubeFollowAngle. */
    SetEnvCubeAngle(value: number): LuaMultiReturn<[undefined]>
    /** Set the additional environment cubemap rotation that follows the main light, in degrees. Light group presets may set it; reset it to 0 when driving envCubeAngle yourself. */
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
    /** Deprecated. Use GetDepthFogDensity (same value). */
    GetFogDensity(): number
    /** Deprecated. Use GetDepthFogStart (same value). */
    GetFogStart(): number
    /** Deprecated. Use GetDepthFogEnd (same value). */
    GetFogEnd(): number
    /** Deprecated. Use GetHeightFogHeight (same value). */
    GetFogHeight(): number
    /** Deprecated. Use GetHeightFogFalloff() / 100: heightFogFalloff is 100x fogHeightScale. */
    GetFogHeightScale(): number
    GetPriority(): number
    /** Deprecated. Use GetHeightFogEnable (same value). */
    GetHeightFog(): boolean
    GetSkyFogIntensity(): number
    GetOverride(): boolean
    GetAmbientGradient(): boolean
    GetZoneTexture(): Texture
    GetAmbientSource(): AmbientSource
    GetSourceTexture(): Texture
    /** Return whether the zone currently uses an environment captured from the sky (SkyLightCapture). */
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
