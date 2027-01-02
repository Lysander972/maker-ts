import type { MakerApiEntry } from '../MakerApiFacts.ts'
// ---@meta
// --- Auto-generated from Graphics/Zone
// --- AmbientSource enum values
// ---@alias AmbientSource integer
// ---@type AmbientSource
// ---@type AmbientSource
// ---@type AmbientSource
// --- BloomMode enum values
// ---@alias BloomMode integer
// ---@type BloomMode
// ---@type BloomMode
// ---@type BloomMode
// --- TonemapMode enum values
// ---@alias TonemapMode integer
// ---@type TonemapMode
// ---@type TonemapMode
// ---@type TonemapMode
// ---@type TonemapMode
// ---@type TonemapMode
// ---@type TonemapMode
// --- TonemapAgXLook enum values
// ---@alias TonemapAgXLook integer
// ---@type TonemapAgXLook
// ---@type TonemapAgXLook
// ---@type TonemapAgXLook
// ---@type TonemapAgXLook
// ---@type TonemapAgXLook
// ---@type TonemapAgXLook
// ---@type TonemapAgXLook
// ---@type TonemapAgXLook
// ---@type TonemapAgXLook
// ---@type TonemapAgXLook
// --- TemperatureType enum values
// ---@alias TemperatureType integer
// ---@type TemperatureType
// ---@type TemperatureType
// ---@class ToonShadingParams
// ---@overload fun(): ToonShadingParams
// ---@field shadowHSV Vector3
// ---@field skinShadowTint Color
// ---@field mainLightMaxContribution Color
// ---@field mainLightMultiplier Color
// ---@field rimTint Color
// ---@field rimIntensity number
// ---@field depthEffectsSimpleOffset number
// ---@field rimDepthThreshold number
// ---@field rimDepthFadeRange number
// ---@field faceDepthEffectsSimpleOffsetMultiplier number
// ---@field depthShadowInfluence number
// ---@field depthShadowThreshold number
// ---@field depthShadowFadeRange number
// ---@return ToonShadingParams
// ---@class Zone : Drawable
// ---@field boundingBox BoundingBox
// ---@field inverseWorldTransform Matrix3x4
// ---@field ambientColor Color Ambient color. PBR materials use it as their flat ambient term only with the AMBIENT_COLOR ambient source; most scenes keep the default SH + IBL ambient (LightGroup presets, sourceTexture or SkyLightCapture), where it has no effect on PBR materials.
// ---@field ambientStartColor Color
// ---@field ambientEndColor Color
// ---@field fogColor Color
// ---@field fogDensity number Deprecated: use depthFogDensity (same value).
// ---@field fogStart number Deprecated: use depthFogStart (same value).
// ---@field fogEnd number Deprecated: use depthFogEnd (same value).
// ---@field fogHeight number Deprecated: use heightFogHeight (same value).
// ---@field fogHeightScale number Deprecated: use heightFogFalloff = fogHeightScale * 100.
// ---@field priority integer
// ---@field heightFog boolean Deprecated: use heightFogEnable (same value).
// ---@field skyFogIntensity number
// ---@field override boolean
// ---@field ambientGradient boolean
// ---@field zoneTexture Texture
// ---@field ambientSource AmbientSource Ambient source. AMBIENT_PREBAKED (default) and AMBIENT_SKYBOX light PBR materials from SH + IBL; AMBIENT_COLOR uses the flat ambientColor instead of the SH.
// ---@field sourceTexture Texture
// ---@field ambientIntensity number
// ---@field autoExposureEnabled boolean
// ---@field autoExposurePlusEnabled boolean
// ---@field autoExposureMinBrightness number
// ---@field autoExposureMaxBrightness number
// ---@field autoExposureBias number
// ---@field autoExposureSpeedUp number
// ---@field autoExposureSpeedDown number
// ---@field autoExposureForceTarget boolean
// ---@field ssrEnabled boolean
// ---@field ssrUsePrevFrameColor boolean
// ---@field ssrQuality integer
// ---@field ssrDenoiserEnabled boolean
// ---@field ssgiEnabled boolean
// ---@field ssgiQuality integer
// ---@field ssgiIntensity number
// ---@field ssaoRadius number
// ---@field ssaoIntensity number
// ---@field motionBlurEnabled boolean
// ---@field motionBlurAmount number
// ---@field motionBlurMaxDistortion number
// ---@field tonemapLUTEnabled boolean
// ---@field tonemapMode TonemapMode
// ---@field tonemapLUT ColorLUT
// ---@field tonemapExposure number
// ---@field tonemapFilmSlope number
// ---@field tonemapFilmToe number
// ---@field tonemapFilmShoulder number
// ---@field tonemapFilmBlackClip number
// ---@field tonemapFilmWhiteClip number
// ---@field tonemapAgXLook TonemapAgXLook
// ---@field temperatureType TemperatureType
// ---@field whiteTemp number
// ---@field whiteTint number
// ---@field colorSaturation Vector4
// ---@field colorSaturationShadows Vector4
// ---@field colorSaturationMidtones Vector4
// ---@field colorSaturationHighlights Vector4
// ---@field colorContrast Vector4
// ---@field colorContrastShadows Vector4
// ---@field colorContrastMidtones Vector4
// ---@field colorContrastHighlights Vector4
// ---@field colorGamma Vector4
// ---@field colorGammaShadows Vector4
// ---@field colorGammaMidtones Vector4
// ---@field colorGammaHighlights Vector4
// ---@field colorGain Vector4
// ---@field colorGainShadows Vector4
// ---@field colorGainMidtones Vector4
// ---@field colorGainHighlights Vector4
// ---@field colorOffset Vector4
// ---@field colorOffsetShadows Vector4
// ---@field colorOffsetMidtones Vector4
// ---@field colorOffsetHighlights Vector4
// ---@field colorCorrectionShadowsMax number
// ---@field colorCorrectionHighlightsMin number
// ---@field colorCorrectionHighlightsMax number
// ---@field blueCorrection number
// ---@field expandGamut number
// ---@field toneCurveAmount number
// ---@field toonShadingParams ToonShadingParams
// ---@field bloomPlusEnabled boolean
// ---@field bloomThreshold number
// ---@field bloomWeight number
// ---@field bloomPlusIntensity number
// ---@field bloomMode BloomMode
// ---@field bloomUEIntensity number
// ---@field bloomUEThreshold number
// ---@field bloomUESizeScale number
// ---@field volumetricFogEnabled boolean
// ---@field volumetricFogOverrideLightColors boolean
// ---@field volumetricFogDirectionalInscatteringColor Color
// ---@field skyLightVolumetricScatteringIntensity number
// ---@field depthFogDensity number
// ---@field depthFogStart number
// ---@field depthFogEnd number
// ---@field depthFogEnable boolean
// ---@field heightFogDensity number
// ---@field heightFogEnable boolean
// ---@field heightFogFalloff number
// ---@field heightFogHeight number
// ---@field volumetricFogDensity number
// ---@field volumetricFogHeight number
// ---@field volumetricFogHeightFalloff number
// ---@field volumetricFogScatteringColor Color
// ---@field volumetricFogAbsorptionColor Color
// ---@field volumetricFogAbsorptionIntensity number
// ---@field volumetricFogPhaseG number
// ---@field volumetricFogViewDistance number
// ---@field volumetricFogStartDistance number
// ---@field volumetricFogMaxOpacity number
// ---@field volumetricFogShaftContrast number
// ---@field volumetricFogShaftEdgeThreshold number
// ---@field volumetricFogShaftEdgeSoftness number
// ---@field volumetricFogShaftOcclusionThreshold number
// ---@field volumetricFogShaftGroundFadeHeight number
// ---@field volumetricFogShaftGroundFadeRange number
// ---@field volumetricFogShaftDistanceFadeLength number
// ---@field volumetricFogShaftSurfaceFadeRange number
// ---@field envSpecTexture Texture
// ---@field envTextureDiffIntensity number
// ---@field envTextureSpecIntensity number
// ---@field envCubeAngle number
// ---@field envCubeFollowAngle number
// ---@field fxaaEnabled boolean
// ---@field vignetteEnabled boolean
// ---@field vignetteIntensity number
// ---@field vignetteTexture Texture
// --- Append a GBuffer effect; the zone retains the Material.
// ---@param material Material Material using render_mode gbuffer_postprocess
// ---@return integer handle Nonzero zone-local registration handle, or 0 for invalid material
// --- Remove the effect identified by handle.
// ---@param handle integer Registration handle
// ---@return boolean success False if the handle is unknown
// --- Enable or disable an effect while preserving its order.
// ---@param handle integer Registration handle
// ---@param enabled boolean Whether the effect executes
// ---@return boolean success False if the handle is unknown
// --- Move an effect to a zero-based position in the chain.
// ---@param handle integer Registration handle
// ---@param index integer New zero-based index, less than the number of registrations
// ---@return boolean success False for an unknown handle or invalid index
// --- Remove all effects and release the zone's Material references.
// ---@return nil
// ---@param box BoundingBox
// ---@return nil
// --- Ambient color. PBR materials use it as their flat ambient term only with the AMBIENT_COLOR ambient source; most
// --- scenes keep the default SH + IBL ambient (LightGroup presets, sourceTexture or SkyLightCapture), where it has no
// --- effect on PBR materials.
// ---@param color Color
// ---@return nil
// ---@param color Color
// ---@return nil
// --- Deprecated. Use SetDepthFogDensity (same value).
// ---@deprecated
// ---@param density number
// ---@return nil
// --- Deprecated. Use SetDepthFogStart (same value).
// ---@deprecated
// ---@param start number
// ---@return nil
// --- Deprecated. Use SetDepthFogEnd (same value).
// ---@deprecated
// ---@param end_ number
// ---@return nil
// --- Deprecated. Use SetHeightFogHeight (same value).
// ---@deprecated
// ---@param height number
// ---@return nil
// --- Deprecated. Use SetHeightFogFalloff(scale * 100): heightFogFalloff is 100x fogHeightScale.
// ---@deprecated
// ---@param scale number
// ---@return nil
// ---@param priority integer
// ---@return nil
// --- Deprecated. Use SetHeightFogEnable (same value).
// ---@deprecated
// ---@param enable boolean
// ---@return nil
// ---@param value number
// ---@return nil
// ---@param enable boolean
// ---@return nil
// ---@param enable boolean
// ---@return nil
// ---@param texture Texture
// ---@return nil
// --- Ambient source. AMBIENT_PREBAKED (default) and AMBIENT_SKYBOX light PBR materials from SH + IBL; AMBIENT_COLOR
// --- uses the flat ambientColor instead of the SH.
// ---@param source AmbientSource
// ---@return nil
// ---@param texture Texture
// ---@return nil
// ---@param texture Texture
// ---@return nil
// --- Drop the environment captured by SkyLightCapture and fall back to the sourceTexture bake or prebaked data.
// ---@return nil
// ---@param intensity number
// ---@return nil
// ---@param value boolean
// ---@return nil
// --- Select the UE-style histogram auto exposure path. Requires autoExposureEnabled; the min/max brightness, bias, speed and force-target settings below apply only on this path.
// ---@param value boolean
// ---@return nil
// --- Set the auto exposure white point lower limit (EV when extended luminance range is on). Must be below the upper limit, otherwise the target exposure is used directly. Plus path only.
// ---@param value number
// ---@return nil
// --- Set the auto exposure white point upper limit (EV when extended luminance range is on). Must be above the lower limit, otherwise the target exposure is used directly. Plus path only.
// ---@param value number
// ---@return nil
// --- Set exposure compensation in EV; positive values brighten the image. Plus path only.
// ---@param value number
// ---@return nil
// --- Set the adaptation speed when the scene gets brighter; negative values fall back to the target exposure. Plus path only.
// ---@param value number
// ---@return nil
// --- Set the adaptation speed when the scene gets darker; negative values fall back to the target exposure. Plus path only.
// ---@param value number
// ---@return nil
// --- Skip temporal adaptation and use the target exposure every frame (useful when the script drives brightness itself). Plus path only.
// ---@param enable boolean
// ---@return nil
// ---@param enable boolean
// ---@return nil
// ---@param enable boolean
// ---@return nil
// ---@param quality integer
// ---@return nil
// ---@param enable boolean
// ---@return nil
// ---@param enable boolean
// ---@return nil
// ---@param quality integer
// ---@return nil
// ---@param intensity number
// ---@return nil
// ---@param radius number
// ---@return nil
// ---@param intensity number
// ---@return nil
// ---@param enable boolean
// ---@return nil
// ---@param amount number
// ---@return nil
// ---@param percent number
// ---@return nil
// ---@param enable boolean
// ---@return nil
// ---@param mode TonemapMode
// ---@return nil
// ---@param lut ColorLUT
// ---@return nil
// ---@param value number
// ---@return nil
// ---@param value number
// ---@return nil
// ---@param value number
// ---@return nil
// ---@param value number
// ---@return nil
// ---@param value number
// ---@return nil
// ---@param value number
// ---@return nil
// ---@param look TonemapAgXLook
// ---@return nil
// ---@param type TemperatureType
// ---@return nil
// ---@param value number
// ---@return nil
// ---@param value number
// ---@return nil
// ---@param value Vector4
// ---@return nil
// ---@param value Vector4
// ---@return nil
// ---@param value Vector4
// ---@return nil
// ---@param value Vector4
// ---@return nil
// ---@param value Vector4
// ---@return nil
// ---@param value Vector4
// ---@return nil
// ---@param value Vector4
// ---@return nil
// ---@param value Vector4
// ---@return nil
// ---@param value Vector4
// ---@return nil
// ---@param value Vector4
// ---@return nil
// ---@param value Vector4
// ---@return nil
// ---@param value Vector4
// ---@return nil
// ---@param value Vector4
// ---@return nil
// ---@param value Vector4
// ---@return nil
// ---@param value Vector4
// ---@return nil
// ---@param value Vector4
// ---@return nil
// ---@param value Vector4
// ---@return nil
// ---@param value Vector4
// ---@return nil
// ---@param value Vector4
// ---@return nil
// ---@param value Vector4
// ---@return nil
// ---@param value number
// ---@return nil
// ---@param value number
// ---@return nil
// ---@param value number
// ---@return nil
// ---@param value number
// ---@return nil
// ---@param value number
// ---@return nil
// ---@param value number
// ---@return nil
// ---@param params ToonShadingParams
// ---@return nil
// ---@param value boolean
// ---@return nil
// ---@param value number
// ---@return nil
// ---@param value number
// ---@return nil
// ---@param value number
// ---@return nil
// ---@param mode BloomMode
// ---@return nil
// ---@param value number
// ---@return nil
// ---@param value number
// ---@return nil
// ---@param value number
// ---@return nil
// ---@param stage integer
// ---@param size number
// ---@return nil
// ---@param stage integer
// ---@param tint Color
// ---@return nil
// ---@param enable boolean
// ---@return nil
// ---@param enable boolean
// ---@return nil
// ---@param color Color
// ---@return nil
// ---@param intensity number
// ---@return nil
// --- Set depth (distance) fog density multiplier.
// ---@param value number
// ---@return nil
// --- Set the distance where depth fog starts.
// ---@param value number
// ---@return nil
// --- Set the distance where depth fog reaches full density.
// ---@param value number
// ---@return nil
// --- Enable or disable depth fog.
// ---@param enable boolean
// ---@return nil
// --- Set height fog density.
// ---@param value number
// ---@return nil
// --- Enable or disable height fog.
// ---@param enable boolean
// ---@return nil
// --- Set height fog falloff; larger values thin the fog faster above the fog height.
// ---@param value number
// ---@return nil
// --- Set the world height where height fog is densest.
// ---@param value number
// ---@return nil
// --- Set volumetric fog extinction density at the fog height. Typical range 0.002-0.02; clamped to >= 0.
// ---@param value number
// ---@return nil
// --- Set the world height where volumetric fog has its base density.
// ---@param value number
// ---@return nil
// --- Set how quickly volumetric fog thins with height. Small values keep media high up so tall lights still show beams; clamped to >= 0.
// ---@param value number
// ---@return nil
// --- Set volumetric fog scattering colour.
// ---@param color Color
// ---@return nil
// --- Set volumetric fog absorption colour.
// ---@param color Color
// ---@return nil
// --- Set volumetric fog absorption intensity; clamped to >= 0.
// ---@param value number
// ---@return nil
// --- Set the Henyey-Greenstein phase g; positive values scatter forward (brighter when looking toward lights). Clamped to [-0.95, 0.95].
// ---@param value number
// ---@return nil
// --- Set the distance covered by the volumetric fog grid; clamped to >= 0.
// ---@param value number
// ---@return nil
// --- Set the camera distance where volumetric fog starts; clamped to >= 0.
// ---@param value number
// ---@return nil
// --- Set the maximum volumetric fog opacity; clamped to [0, 1].
// ---@param value number
// ---@return nil
// --- Set light shaft contrast; 0 disables shaft enhancement. Clamped to [0, 1].
// ---@param value number
// ---@return nil
// --- Set the shadow edge threshold used by shaft enhancement; clamped to [0, 1].
// ---@param value number
// ---@return nil
// --- Set the shadow edge softness used by shaft enhancement; clamped to [0, 1].
// ---@param value number
// ---@return nil
// --- Set the occlusion threshold used by shaft enhancement; clamped to [0, 0.5].
// ---@param value number
// ---@return nil
// --- Set the world height below which shaft enhancement fades out.
// ---@param value number
// ---@return nil
// --- Set the height range of the shaft ground fade; clamped to >= 0.
// ---@param value number
// ---@return nil
// --- Set the camera distance over which shaft enhancement fades out; clamped to >= 0.
// ---@param value number
// ---@return nil
// --- Set the distance near surfaces where shaft enhancement fades out; clamped to >= 0.
// ---@param value number
// ---@return nil
// --- Set the prefiltered specular IBL cubemap directly. Use SetSourceTexture for raw sky images; a baked source result takes precedence over this texture.
// ---@param texture Texture
// ---@return nil
// --- Set the diffuse (SH) environment lighting intensity.
// ---@param intensity number
// ---@return nil
// --- Set the specular (IBL) environment lighting intensity.
// ---@param intensity number
// ---@return nil
// --- Set the environment cubemap rotation around the Y axis, in degrees. The applied rotation is envCubeAngle + envCubeFollowAngle.
// ---@param value number
// ---@return nil
// --- Set the additional environment cubemap rotation that follows the main light, in degrees. Light group presets may set it; reset it to 0 when driving envCubeAngle yourself.
// ---@param value number
// ---@return nil
// ---@param value boolean
// ---@return nil
// ---@param enable boolean
// ---@return nil
// ---@param intensity number
// ---@return nil
// ---@param vignetteTexture Texture
// ---@return nil
// ---@return Matrix3x4
// ---@return Color
// ---@return Color
// ---@return Color
// ---@return Color
// --- Deprecated. Use GetDepthFogDensity (same value).
// ---@deprecated
// ---@return number
// --- Deprecated. Use GetDepthFogStart (same value).
// ---@deprecated
// ---@return number
// --- Deprecated. Use GetDepthFogEnd (same value).
// ---@deprecated
// ---@return number
// --- Deprecated. Use GetHeightFogHeight (same value).
// ---@deprecated
// ---@return number
// --- Deprecated. Use GetHeightFogFalloff() / 100: heightFogFalloff is 100x fogHeightScale.
// ---@deprecated
// ---@return number
// ---@return integer
// --- Deprecated. Use GetHeightFogEnable (same value).
// ---@deprecated
// ---@return boolean
// ---@return number
// ---@return boolean
// ---@return boolean
// ---@return Texture
// ---@return AmbientSource
// ---@return Texture
// --- Return whether the zone currently uses an environment captured from the sky (SkyLightCapture).
// ---@return boolean
// ---@return number
// ---@return boolean
// ---@return boolean
// ---@return number
// ---@return number
// ---@return number
// ---@return number
// ---@return number
// ---@return boolean
// ---@return boolean
// ---@return boolean
// ---@return integer
// ---@return boolean
// ---@return boolean
// ---@return integer
// ---@return number
// ---@return number
// ---@return number
// ---@return boolean
// ---@return number
// ---@return number
// ---@return boolean
// ---@return TonemapMode
// ---@return ColorLUT
// ---@return number
// ---@return number
// ---@return number
// ---@return number
// ---@return number
// ---@return number
// ---@return TonemapAgXLook
// ---@return TemperatureType
// ---@return number
// ---@return number
// ---@return Vector4
// ---@return Vector4
// ---@return Vector4
// ---@return Vector4
// ---@return Vector4
// ---@return Vector4
// ---@return Vector4
// ---@return Vector4
// ---@return Vector4
// ---@return Vector4
// ---@return Vector4
// ---@return Vector4
// ---@return Vector4
// ---@return Vector4
// ---@return Vector4
// ---@return Vector4
// ---@return Vector4
// ---@return Vector4
// ---@return Vector4
// ---@return Vector4
// ---@return number
// ---@return number
// ---@return number
// ---@return number
// ---@return number
// ---@return number
// ---@return ToonShadingParams
// ---@return boolean
// ---@return number
// ---@return number
// ---@return number
// ---@return BloomMode
// ---@return number
// ---@return number
// ---@return number
// ---@param stage integer
// ---@return number
// ---@param stage integer
// ---@return Color
// ---@return boolean
// ---@return boolean
// ---@return Color
// ---@return number
// ---@return number
// ---@return number
// ---@return number
// ---@return boolean
// ---@return number
// ---@return boolean
// ---@return number
// ---@return number
// ---@return number
// ---@return number
// ---@return number
// ---@return Color
// ---@return Color
// ---@return number
// ---@return number
// ---@return number
// ---@return number
// ---@return number
// ---@return number
// ---@return number
// ---@return number
// ---@return number
// ---@return number
// ---@return number
// ---@return number
// ---@return number
// ---@return Texture
// ---@return number
// ---@return number
// ---@return number
// ---@return number
// ---@return boolean
// ---@return boolean
// ---@return number
// ---@return Texture
// ---@param point Vector3
// ---@return boolean
export class SourceFacts {
  private constructor() {}
  public static readonly entries: readonly MakerApiEntry[] = [
    {
      source: '.emmylua/Zone.d.lua',
      line: 6,
      kind: 'alias',
      owner: '',
      name: 'AmbientSource',
      documentation: 'AmbientSource enum values',
      invocation: 'global',
      declaration: 'AmbientSource integer',
      annotations: [],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 9,
      kind: 'value',
      owner: '',
      name: 'AMBIENT_PREBAKED',
      documentation: '',
      invocation: 'global',
      declaration: 'AMBIENT_PREBAKED = 0',
      annotations: ['@type AmbientSource'],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 11,
      kind: 'value',
      owner: '',
      name: 'AMBIENT_SKYBOX',
      documentation: '',
      invocation: 'global',
      declaration: 'AMBIENT_SKYBOX = AMBIENT_SKYBOX',
      annotations: ['@type AmbientSource'],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 13,
      kind: 'value',
      owner: '',
      name: 'AMBIENT_COLOR',
      documentation: '',
      invocation: 'global',
      declaration: 'AMBIENT_COLOR = AMBIENT_COLOR',
      annotations: ['@type AmbientSource'],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 16,
      kind: 'alias',
      owner: '',
      name: 'BloomMode',
      documentation: 'BloomMode enum values',
      invocation: 'global',
      declaration: 'BloomMode integer',
      annotations: [],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 19,
      kind: 'value',
      owner: '',
      name: 'BLOOM_MODE_LEGACY',
      documentation: '',
      invocation: 'global',
      declaration: 'BLOOM_MODE_LEGACY = 0',
      annotations: ['@type BloomMode'],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 21,
      kind: 'value',
      owner: '',
      name: 'BLOOM_MODE_PLUS',
      documentation: '',
      invocation: 'global',
      declaration: 'BLOOM_MODE_PLUS = BLOOM_MODE_PLUS',
      annotations: ['@type BloomMode'],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 23,
      kind: 'value',
      owner: '',
      name: 'BLOOM_MODE_UE',
      documentation: '',
      invocation: 'global',
      declaration: 'BLOOM_MODE_UE = BLOOM_MODE_UE',
      annotations: ['@type BloomMode'],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 26,
      kind: 'alias',
      owner: '',
      name: 'TonemapMode',
      documentation: 'TonemapMode enum values',
      invocation: 'global',
      declaration: 'TonemapMode integer',
      annotations: [],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 29,
      kind: 'value',
      owner: '',
      name: 'TONEMAP_MODE_NONE',
      documentation: '',
      invocation: 'global',
      declaration: 'TONEMAP_MODE_NONE = 0',
      annotations: ['@type TonemapMode'],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 31,
      kind: 'value',
      owner: '',
      name: 'TONEMAP_MODE_ACES',
      documentation: '',
      invocation: 'global',
      declaration: 'TONEMAP_MODE_ACES = TONEMAP_MODE_ACES',
      annotations: ['@type TonemapMode'],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 33,
      kind: 'value',
      owner: '',
      name: 'TONEMAP_MODE_LUT',
      documentation: '',
      invocation: 'global',
      declaration: 'TONEMAP_MODE_LUT = TONEMAP_MODE_LUT',
      annotations: ['@type TonemapMode'],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 35,
      kind: 'value',
      owner: '',
      name: 'TONEMAP_MODE_AGX',
      documentation: '',
      invocation: 'global',
      declaration: 'TONEMAP_MODE_AGX = TONEMAP_MODE_AGX',
      annotations: ['@type TonemapMode'],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 37,
      kind: 'value',
      owner: '',
      name: 'TONEMAP_MODE_NEUTRAL',
      documentation: '',
      invocation: 'global',
      declaration: 'TONEMAP_MODE_NEUTRAL = TONEMAP_MODE_NEUTRAL',
      annotations: ['@type TonemapMode'],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 39,
      kind: 'value',
      owner: '',
      name: 'TONEMAP_MODE_FILMIC',
      documentation: '',
      invocation: 'global',
      declaration: 'TONEMAP_MODE_FILMIC = TONEMAP_MODE_FILMIC',
      annotations: ['@type TonemapMode'],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 42,
      kind: 'alias',
      owner: '',
      name: 'TonemapAgXLook',
      documentation: 'TonemapAgXLook enum values',
      invocation: 'global',
      declaration: 'TonemapAgXLook integer',
      annotations: [],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 45,
      kind: 'value',
      owner: '',
      name: 'TONEMAP_AGX_LOOK_NONE',
      documentation: '',
      invocation: 'global',
      declaration: 'TONEMAP_AGX_LOOK_NONE = 0',
      annotations: ['@type TonemapAgXLook'],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 47,
      kind: 'value',
      owner: '',
      name: 'TONEMAP_AGX_LOOK_PUNCHY',
      documentation: '',
      invocation: 'global',
      declaration: 'TONEMAP_AGX_LOOK_PUNCHY = TONEMAP_AGX_LOOK_PUNCHY',
      annotations: ['@type TonemapAgXLook'],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 49,
      kind: 'value',
      owner: '',
      name: 'TONEMAP_AGX_LOOK_GREYSCALE',
      documentation: '',
      invocation: 'global',
      declaration: 'TONEMAP_AGX_LOOK_GREYSCALE = TONEMAP_AGX_LOOK_GREYSCALE',
      annotations: ['@type TonemapAgXLook'],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 51,
      kind: 'value',
      owner: '',
      name: 'TONEMAP_AGX_LOOK_VERY_HIGH_CONTRAST',
      documentation: '',
      invocation: 'global',
      declaration: 'TONEMAP_AGX_LOOK_VERY_HIGH_CONTRAST = TONEMAP_AGX_LOOK_VERY_HIGH_CONTRAST',
      annotations: ['@type TonemapAgXLook'],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 53,
      kind: 'value',
      owner: '',
      name: 'TONEMAP_AGX_LOOK_HIGH_CONTRAST',
      documentation: '',
      invocation: 'global',
      declaration: 'TONEMAP_AGX_LOOK_HIGH_CONTRAST = TONEMAP_AGX_LOOK_HIGH_CONTRAST',
      annotations: ['@type TonemapAgXLook'],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 55,
      kind: 'value',
      owner: '',
      name: 'TONEMAP_AGX_LOOK_MEDIUM_HIGH_CONTRAST',
      documentation: '',
      invocation: 'global',
      declaration: 'TONEMAP_AGX_LOOK_MEDIUM_HIGH_CONTRAST = TONEMAP_AGX_LOOK_MEDIUM_HIGH_CONTRAST',
      annotations: ['@type TonemapAgXLook'],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 57,
      kind: 'value',
      owner: '',
      name: 'TONEMAP_AGX_LOOK_BASE_CONTRAST',
      documentation: '',
      invocation: 'global',
      declaration: 'TONEMAP_AGX_LOOK_BASE_CONTRAST = TONEMAP_AGX_LOOK_BASE_CONTRAST',
      annotations: ['@type TonemapAgXLook'],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 59,
      kind: 'value',
      owner: '',
      name: 'TONEMAP_AGX_LOOK_MEDIUM_LOW_CONTRAST',
      documentation: '',
      invocation: 'global',
      declaration: 'TONEMAP_AGX_LOOK_MEDIUM_LOW_CONTRAST = TONEMAP_AGX_LOOK_MEDIUM_LOW_CONTRAST',
      annotations: ['@type TonemapAgXLook'],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 61,
      kind: 'value',
      owner: '',
      name: 'TONEMAP_AGX_LOOK_LOW_CONTRAST',
      documentation: '',
      invocation: 'global',
      declaration: 'TONEMAP_AGX_LOOK_LOW_CONTRAST = TONEMAP_AGX_LOOK_LOW_CONTRAST',
      annotations: ['@type TonemapAgXLook'],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 63,
      kind: 'value',
      owner: '',
      name: 'TONEMAP_AGX_LOOK_VERY_LOW_CONTRAST',
      documentation: '',
      invocation: 'global',
      declaration: 'TONEMAP_AGX_LOOK_VERY_LOW_CONTRAST = TONEMAP_AGX_LOOK_VERY_LOW_CONTRAST',
      annotations: ['@type TonemapAgXLook'],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 66,
      kind: 'alias',
      owner: '',
      name: 'TemperatureType',
      documentation: 'TemperatureType enum values',
      invocation: 'global',
      declaration: 'TemperatureType integer',
      annotations: [],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 69,
      kind: 'value',
      owner: '',
      name: 'TEMPERATURE_WHITE_BALANCE',
      documentation: '',
      invocation: 'global',
      declaration: 'TEMPERATURE_WHITE_BALANCE = 0',
      annotations: ['@type TemperatureType'],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 71,
      kind: 'value',
      owner: '',
      name: 'TEMPERATURE_COLOR_TEMPERATURE',
      documentation: '',
      invocation: 'global',
      declaration: 'TEMPERATURE_COLOR_TEMPERATURE = TEMPERATURE_COLOR_TEMPERATURE',
      annotations: ['@type TemperatureType'],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 73,
      kind: 'class',
      owner: '',
      name: 'ToonShadingParams',
      documentation: '',
      invocation: 'global',
      declaration: 'ToonShadingParams',
      annotations: [],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 75,
      kind: 'field',
      owner: 'ToonShadingParams',
      name: 'shadowHSV',
      documentation: '',
      invocation: 'instance',
      declaration: 'shadowHSV Vector3',
      annotations: [],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 76,
      kind: 'field',
      owner: 'ToonShadingParams',
      name: 'skinShadowTint',
      documentation: '',
      invocation: 'instance',
      declaration: 'skinShadowTint Color',
      annotations: [],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 77,
      kind: 'field',
      owner: 'ToonShadingParams',
      name: 'mainLightMaxContribution',
      documentation: '',
      invocation: 'instance',
      declaration: 'mainLightMaxContribution Color',
      annotations: [],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 78,
      kind: 'field',
      owner: 'ToonShadingParams',
      name: 'mainLightMultiplier',
      documentation: '',
      invocation: 'instance',
      declaration: 'mainLightMultiplier Color',
      annotations: [],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 79,
      kind: 'field',
      owner: 'ToonShadingParams',
      name: 'rimTint',
      documentation: '',
      invocation: 'instance',
      declaration: 'rimTint Color',
      annotations: [],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 80,
      kind: 'field',
      owner: 'ToonShadingParams',
      name: 'rimIntensity',
      documentation: '',
      invocation: 'instance',
      declaration: 'rimIntensity number',
      annotations: [],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 81,
      kind: 'field',
      owner: 'ToonShadingParams',
      name: 'depthEffectsSimpleOffset',
      documentation: '',
      invocation: 'instance',
      declaration: 'depthEffectsSimpleOffset number',
      annotations: [],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 82,
      kind: 'field',
      owner: 'ToonShadingParams',
      name: 'rimDepthThreshold',
      documentation: '',
      invocation: 'instance',
      declaration: 'rimDepthThreshold number',
      annotations: [],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 83,
      kind: 'field',
      owner: 'ToonShadingParams',
      name: 'rimDepthFadeRange',
      documentation: '',
      invocation: 'instance',
      declaration: 'rimDepthFadeRange number',
      annotations: [],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 84,
      kind: 'field',
      owner: 'ToonShadingParams',
      name: 'faceDepthEffectsSimpleOffsetMultiplier',
      documentation: '',
      invocation: 'instance',
      declaration: 'faceDepthEffectsSimpleOffsetMultiplier number',
      annotations: [],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 85,
      kind: 'field',
      owner: 'ToonShadingParams',
      name: 'depthShadowInfluence',
      documentation: '',
      invocation: 'instance',
      declaration: 'depthShadowInfluence number',
      annotations: [],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 86,
      kind: 'field',
      owner: 'ToonShadingParams',
      name: 'depthShadowThreshold',
      documentation: '',
      invocation: 'instance',
      declaration: 'depthShadowThreshold number',
      annotations: [],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 87,
      kind: 'field',
      owner: 'ToonShadingParams',
      name: 'depthShadowFadeRange',
      documentation: '',
      invocation: 'instance',
      declaration: 'depthShadowFadeRange number',
      annotations: [],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 88,
      kind: 'value',
      owner: '',
      name: 'ToonShadingParams',
      documentation: '',
      invocation: 'global',
      declaration: 'ToonShadingParams = {}',
      annotations: ['@overload fun(): ToonShadingParams'],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 91,
      kind: 'function',
      owner: 'ToonShadingParams',
      name: 'new',
      documentation: '',
      invocation: 'static',
      declaration: 'ToonShadingParams.new() end',
      annotations: ['@return ToonShadingParams'],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 94,
      kind: 'class',
      owner: '',
      name: 'Zone',
      documentation: '',
      invocation: 'global',
      declaration: 'Zone : Drawable',
      annotations: [],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 95,
      kind: 'field',
      owner: 'Zone',
      name: 'boundingBox',
      documentation: '',
      invocation: 'instance',
      declaration: 'boundingBox BoundingBox',
      annotations: [],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 96,
      kind: 'field',
      owner: 'Zone',
      name: 'inverseWorldTransform',
      documentation: '',
      invocation: 'instance',
      declaration: 'inverseWorldTransform Matrix3x4',
      annotations: [],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 97,
      kind: 'field',
      owner: 'Zone',
      name: 'ambientColor',
      documentation: '',
      invocation: 'instance',
      declaration:
        'ambientColor Color Ambient color. PBR materials use it as their flat ambient term only with the AMBIENT_COLOR ambient source; most scenes keep the default SH + IBL ambient (LightGroup presets, sourceTexture or SkyLightCapture), where it has no effect on PBR materials.',
      annotations: [],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 98,
      kind: 'field',
      owner: 'Zone',
      name: 'ambientStartColor',
      documentation: '',
      invocation: 'instance',
      declaration: 'ambientStartColor Color',
      annotations: [],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 99,
      kind: 'field',
      owner: 'Zone',
      name: 'ambientEndColor',
      documentation: '',
      invocation: 'instance',
      declaration: 'ambientEndColor Color',
      annotations: [],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 100,
      kind: 'field',
      owner: 'Zone',
      name: 'fogColor',
      documentation: '',
      invocation: 'instance',
      declaration: 'fogColor Color',
      annotations: [],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 101,
      kind: 'field',
      owner: 'Zone',
      name: 'fogDensity',
      documentation: '',
      invocation: 'instance',
      declaration: 'fogDensity number Deprecated: use depthFogDensity (same value).',
      annotations: [],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 102,
      kind: 'field',
      owner: 'Zone',
      name: 'fogStart',
      documentation: '',
      invocation: 'instance',
      declaration: 'fogStart number Deprecated: use depthFogStart (same value).',
      annotations: [],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 103,
      kind: 'field',
      owner: 'Zone',
      name: 'fogEnd',
      documentation: '',
      invocation: 'instance',
      declaration: 'fogEnd number Deprecated: use depthFogEnd (same value).',
      annotations: [],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 104,
      kind: 'field',
      owner: 'Zone',
      name: 'fogHeight',
      documentation: '',
      invocation: 'instance',
      declaration: 'fogHeight number Deprecated: use heightFogHeight (same value).',
      annotations: [],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 105,
      kind: 'field',
      owner: 'Zone',
      name: 'fogHeightScale',
      documentation: '',
      invocation: 'instance',
      declaration: 'fogHeightScale number Deprecated: use heightFogFalloff = fogHeightScale * 100.',
      annotations: [],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 106,
      kind: 'field',
      owner: 'Zone',
      name: 'priority',
      documentation: '',
      invocation: 'instance',
      declaration: 'priority integer',
      annotations: [],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 107,
      kind: 'field',
      owner: 'Zone',
      name: 'heightFog',
      documentation: '',
      invocation: 'instance',
      declaration: 'heightFog boolean Deprecated: use heightFogEnable (same value).',
      annotations: [],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 108,
      kind: 'field',
      owner: 'Zone',
      name: 'skyFogIntensity',
      documentation: '',
      invocation: 'instance',
      declaration: 'skyFogIntensity number',
      annotations: [],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 109,
      kind: 'field',
      owner: 'Zone',
      name: 'override',
      documentation: '',
      invocation: 'instance',
      declaration: 'override boolean',
      annotations: [],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 110,
      kind: 'field',
      owner: 'Zone',
      name: 'ambientGradient',
      documentation: '',
      invocation: 'instance',
      declaration: 'ambientGradient boolean',
      annotations: [],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 111,
      kind: 'field',
      owner: 'Zone',
      name: 'zoneTexture',
      documentation: '',
      invocation: 'instance',
      declaration: 'zoneTexture Texture',
      annotations: [],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 112,
      kind: 'field',
      owner: 'Zone',
      name: 'ambientSource',
      documentation: '',
      invocation: 'instance',
      declaration:
        'ambientSource AmbientSource Ambient source. AMBIENT_PREBAKED (default) and AMBIENT_SKYBOX light PBR materials from SH + IBL; AMBIENT_COLOR uses the flat ambientColor instead of the SH.',
      annotations: [],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 113,
      kind: 'field',
      owner: 'Zone',
      name: 'sourceTexture',
      documentation: '',
      invocation: 'instance',
      declaration: 'sourceTexture Texture',
      annotations: [],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 114,
      kind: 'field',
      owner: 'Zone',
      name: 'ambientIntensity',
      documentation: '',
      invocation: 'instance',
      declaration: 'ambientIntensity number',
      annotations: [],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 115,
      kind: 'field',
      owner: 'Zone',
      name: 'autoExposureEnabled',
      documentation: '',
      invocation: 'instance',
      declaration: 'autoExposureEnabled boolean',
      annotations: [],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 116,
      kind: 'field',
      owner: 'Zone',
      name: 'autoExposurePlusEnabled',
      documentation: '',
      invocation: 'instance',
      declaration: 'autoExposurePlusEnabled boolean',
      annotations: [],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 117,
      kind: 'field',
      owner: 'Zone',
      name: 'autoExposureMinBrightness',
      documentation: '',
      invocation: 'instance',
      declaration: 'autoExposureMinBrightness number',
      annotations: [],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 118,
      kind: 'field',
      owner: 'Zone',
      name: 'autoExposureMaxBrightness',
      documentation: '',
      invocation: 'instance',
      declaration: 'autoExposureMaxBrightness number',
      annotations: [],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 119,
      kind: 'field',
      owner: 'Zone',
      name: 'autoExposureBias',
      documentation: '',
      invocation: 'instance',
      declaration: 'autoExposureBias number',
      annotations: [],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 120,
      kind: 'field',
      owner: 'Zone',
      name: 'autoExposureSpeedUp',
      documentation: '',
      invocation: 'instance',
      declaration: 'autoExposureSpeedUp number',
      annotations: [],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 121,
      kind: 'field',
      owner: 'Zone',
      name: 'autoExposureSpeedDown',
      documentation: '',
      invocation: 'instance',
      declaration: 'autoExposureSpeedDown number',
      annotations: [],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 122,
      kind: 'field',
      owner: 'Zone',
      name: 'autoExposureForceTarget',
      documentation: '',
      invocation: 'instance',
      declaration: 'autoExposureForceTarget boolean',
      annotations: [],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 123,
      kind: 'field',
      owner: 'Zone',
      name: 'ssrEnabled',
      documentation: '',
      invocation: 'instance',
      declaration: 'ssrEnabled boolean',
      annotations: [],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 124,
      kind: 'field',
      owner: 'Zone',
      name: 'ssrUsePrevFrameColor',
      documentation: '',
      invocation: 'instance',
      declaration: 'ssrUsePrevFrameColor boolean',
      annotations: [],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 125,
      kind: 'field',
      owner: 'Zone',
      name: 'ssrQuality',
      documentation: '',
      invocation: 'instance',
      declaration: 'ssrQuality integer',
      annotations: [],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 126,
      kind: 'field',
      owner: 'Zone',
      name: 'ssrDenoiserEnabled',
      documentation: '',
      invocation: 'instance',
      declaration: 'ssrDenoiserEnabled boolean',
      annotations: [],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 127,
      kind: 'field',
      owner: 'Zone',
      name: 'ssgiEnabled',
      documentation: '',
      invocation: 'instance',
      declaration: 'ssgiEnabled boolean',
      annotations: [],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 128,
      kind: 'field',
      owner: 'Zone',
      name: 'ssgiQuality',
      documentation: '',
      invocation: 'instance',
      declaration: 'ssgiQuality integer',
      annotations: [],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 129,
      kind: 'field',
      owner: 'Zone',
      name: 'ssgiIntensity',
      documentation: '',
      invocation: 'instance',
      declaration: 'ssgiIntensity number',
      annotations: [],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 130,
      kind: 'field',
      owner: 'Zone',
      name: 'ssaoRadius',
      documentation: '',
      invocation: 'instance',
      declaration: 'ssaoRadius number',
      annotations: [],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 131,
      kind: 'field',
      owner: 'Zone',
      name: 'ssaoIntensity',
      documentation: '',
      invocation: 'instance',
      declaration: 'ssaoIntensity number',
      annotations: [],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 132,
      kind: 'field',
      owner: 'Zone',
      name: 'motionBlurEnabled',
      documentation: '',
      invocation: 'instance',
      declaration: 'motionBlurEnabled boolean',
      annotations: [],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 133,
      kind: 'field',
      owner: 'Zone',
      name: 'motionBlurAmount',
      documentation: '',
      invocation: 'instance',
      declaration: 'motionBlurAmount number',
      annotations: [],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 134,
      kind: 'field',
      owner: 'Zone',
      name: 'motionBlurMaxDistortion',
      documentation: '',
      invocation: 'instance',
      declaration: 'motionBlurMaxDistortion number',
      annotations: [],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 135,
      kind: 'field',
      owner: 'Zone',
      name: 'tonemapLUTEnabled',
      documentation: '',
      invocation: 'instance',
      declaration: 'tonemapLUTEnabled boolean',
      annotations: [],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 136,
      kind: 'field',
      owner: 'Zone',
      name: 'tonemapMode',
      documentation: '',
      invocation: 'instance',
      declaration: 'tonemapMode TonemapMode',
      annotations: [],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 137,
      kind: 'field',
      owner: 'Zone',
      name: 'tonemapLUT',
      documentation: '',
      invocation: 'instance',
      declaration: 'tonemapLUT ColorLUT',
      annotations: [],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 138,
      kind: 'field',
      owner: 'Zone',
      name: 'tonemapExposure',
      documentation: '',
      invocation: 'instance',
      declaration: 'tonemapExposure number',
      annotations: [],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 139,
      kind: 'field',
      owner: 'Zone',
      name: 'tonemapFilmSlope',
      documentation: '',
      invocation: 'instance',
      declaration: 'tonemapFilmSlope number',
      annotations: [],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 140,
      kind: 'field',
      owner: 'Zone',
      name: 'tonemapFilmToe',
      documentation: '',
      invocation: 'instance',
      declaration: 'tonemapFilmToe number',
      annotations: [],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 141,
      kind: 'field',
      owner: 'Zone',
      name: 'tonemapFilmShoulder',
      documentation: '',
      invocation: 'instance',
      declaration: 'tonemapFilmShoulder number',
      annotations: [],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 142,
      kind: 'field',
      owner: 'Zone',
      name: 'tonemapFilmBlackClip',
      documentation: '',
      invocation: 'instance',
      declaration: 'tonemapFilmBlackClip number',
      annotations: [],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 143,
      kind: 'field',
      owner: 'Zone',
      name: 'tonemapFilmWhiteClip',
      documentation: '',
      invocation: 'instance',
      declaration: 'tonemapFilmWhiteClip number',
      annotations: [],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 144,
      kind: 'field',
      owner: 'Zone',
      name: 'tonemapAgXLook',
      documentation: '',
      invocation: 'instance',
      declaration: 'tonemapAgXLook TonemapAgXLook',
      annotations: [],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 145,
      kind: 'field',
      owner: 'Zone',
      name: 'temperatureType',
      documentation: '',
      invocation: 'instance',
      declaration: 'temperatureType TemperatureType',
      annotations: [],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 146,
      kind: 'field',
      owner: 'Zone',
      name: 'whiteTemp',
      documentation: '',
      invocation: 'instance',
      declaration: 'whiteTemp number',
      annotations: [],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 147,
      kind: 'field',
      owner: 'Zone',
      name: 'whiteTint',
      documentation: '',
      invocation: 'instance',
      declaration: 'whiteTint number',
      annotations: [],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 148,
      kind: 'field',
      owner: 'Zone',
      name: 'colorSaturation',
      documentation: '',
      invocation: 'instance',
      declaration: 'colorSaturation Vector4',
      annotations: [],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 149,
      kind: 'field',
      owner: 'Zone',
      name: 'colorSaturationShadows',
      documentation: '',
      invocation: 'instance',
      declaration: 'colorSaturationShadows Vector4',
      annotations: [],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 150,
      kind: 'field',
      owner: 'Zone',
      name: 'colorSaturationMidtones',
      documentation: '',
      invocation: 'instance',
      declaration: 'colorSaturationMidtones Vector4',
      annotations: [],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 151,
      kind: 'field',
      owner: 'Zone',
      name: 'colorSaturationHighlights',
      documentation: '',
      invocation: 'instance',
      declaration: 'colorSaturationHighlights Vector4',
      annotations: [],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 152,
      kind: 'field',
      owner: 'Zone',
      name: 'colorContrast',
      documentation: '',
      invocation: 'instance',
      declaration: 'colorContrast Vector4',
      annotations: [],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 153,
      kind: 'field',
      owner: 'Zone',
      name: 'colorContrastShadows',
      documentation: '',
      invocation: 'instance',
      declaration: 'colorContrastShadows Vector4',
      annotations: [],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 154,
      kind: 'field',
      owner: 'Zone',
      name: 'colorContrastMidtones',
      documentation: '',
      invocation: 'instance',
      declaration: 'colorContrastMidtones Vector4',
      annotations: [],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 155,
      kind: 'field',
      owner: 'Zone',
      name: 'colorContrastHighlights',
      documentation: '',
      invocation: 'instance',
      declaration: 'colorContrastHighlights Vector4',
      annotations: [],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 156,
      kind: 'field',
      owner: 'Zone',
      name: 'colorGamma',
      documentation: '',
      invocation: 'instance',
      declaration: 'colorGamma Vector4',
      annotations: [],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 157,
      kind: 'field',
      owner: 'Zone',
      name: 'colorGammaShadows',
      documentation: '',
      invocation: 'instance',
      declaration: 'colorGammaShadows Vector4',
      annotations: [],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 158,
      kind: 'field',
      owner: 'Zone',
      name: 'colorGammaMidtones',
      documentation: '',
      invocation: 'instance',
      declaration: 'colorGammaMidtones Vector4',
      annotations: [],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 159,
      kind: 'field',
      owner: 'Zone',
      name: 'colorGammaHighlights',
      documentation: '',
      invocation: 'instance',
      declaration: 'colorGammaHighlights Vector4',
      annotations: [],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 160,
      kind: 'field',
      owner: 'Zone',
      name: 'colorGain',
      documentation: '',
      invocation: 'instance',
      declaration: 'colorGain Vector4',
      annotations: [],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 161,
      kind: 'field',
      owner: 'Zone',
      name: 'colorGainShadows',
      documentation: '',
      invocation: 'instance',
      declaration: 'colorGainShadows Vector4',
      annotations: [],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 162,
      kind: 'field',
      owner: 'Zone',
      name: 'colorGainMidtones',
      documentation: '',
      invocation: 'instance',
      declaration: 'colorGainMidtones Vector4',
      annotations: [],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 163,
      kind: 'field',
      owner: 'Zone',
      name: 'colorGainHighlights',
      documentation: '',
      invocation: 'instance',
      declaration: 'colorGainHighlights Vector4',
      annotations: [],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 164,
      kind: 'field',
      owner: 'Zone',
      name: 'colorOffset',
      documentation: '',
      invocation: 'instance',
      declaration: 'colorOffset Vector4',
      annotations: [],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 165,
      kind: 'field',
      owner: 'Zone',
      name: 'colorOffsetShadows',
      documentation: '',
      invocation: 'instance',
      declaration: 'colorOffsetShadows Vector4',
      annotations: [],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 166,
      kind: 'field',
      owner: 'Zone',
      name: 'colorOffsetMidtones',
      documentation: '',
      invocation: 'instance',
      declaration: 'colorOffsetMidtones Vector4',
      annotations: [],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 167,
      kind: 'field',
      owner: 'Zone',
      name: 'colorOffsetHighlights',
      documentation: '',
      invocation: 'instance',
      declaration: 'colorOffsetHighlights Vector4',
      annotations: [],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 168,
      kind: 'field',
      owner: 'Zone',
      name: 'colorCorrectionShadowsMax',
      documentation: '',
      invocation: 'instance',
      declaration: 'colorCorrectionShadowsMax number',
      annotations: [],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 169,
      kind: 'field',
      owner: 'Zone',
      name: 'colorCorrectionHighlightsMin',
      documentation: '',
      invocation: 'instance',
      declaration: 'colorCorrectionHighlightsMin number',
      annotations: [],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 170,
      kind: 'field',
      owner: 'Zone',
      name: 'colorCorrectionHighlightsMax',
      documentation: '',
      invocation: 'instance',
      declaration: 'colorCorrectionHighlightsMax number',
      annotations: [],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 171,
      kind: 'field',
      owner: 'Zone',
      name: 'blueCorrection',
      documentation: '',
      invocation: 'instance',
      declaration: 'blueCorrection number',
      annotations: [],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 172,
      kind: 'field',
      owner: 'Zone',
      name: 'expandGamut',
      documentation: '',
      invocation: 'instance',
      declaration: 'expandGamut number',
      annotations: [],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 173,
      kind: 'field',
      owner: 'Zone',
      name: 'toneCurveAmount',
      documentation: '',
      invocation: 'instance',
      declaration: 'toneCurveAmount number',
      annotations: [],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 174,
      kind: 'field',
      owner: 'Zone',
      name: 'toonShadingParams',
      documentation: '',
      invocation: 'instance',
      declaration: 'toonShadingParams ToonShadingParams',
      annotations: [],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 175,
      kind: 'field',
      owner: 'Zone',
      name: 'bloomPlusEnabled',
      documentation: '',
      invocation: 'instance',
      declaration: 'bloomPlusEnabled boolean',
      annotations: [],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 176,
      kind: 'field',
      owner: 'Zone',
      name: 'bloomThreshold',
      documentation: '',
      invocation: 'instance',
      declaration: 'bloomThreshold number',
      annotations: [],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 177,
      kind: 'field',
      owner: 'Zone',
      name: 'bloomWeight',
      documentation: '',
      invocation: 'instance',
      declaration: 'bloomWeight number',
      annotations: [],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 178,
      kind: 'field',
      owner: 'Zone',
      name: 'bloomPlusIntensity',
      documentation: '',
      invocation: 'instance',
      declaration: 'bloomPlusIntensity number',
      annotations: [],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 179,
      kind: 'field',
      owner: 'Zone',
      name: 'bloomMode',
      documentation: '',
      invocation: 'instance',
      declaration: 'bloomMode BloomMode',
      annotations: [],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 180,
      kind: 'field',
      owner: 'Zone',
      name: 'bloomUEIntensity',
      documentation: '',
      invocation: 'instance',
      declaration: 'bloomUEIntensity number',
      annotations: [],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 181,
      kind: 'field',
      owner: 'Zone',
      name: 'bloomUEThreshold',
      documentation: '',
      invocation: 'instance',
      declaration: 'bloomUEThreshold number',
      annotations: [],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 182,
      kind: 'field',
      owner: 'Zone',
      name: 'bloomUESizeScale',
      documentation: '',
      invocation: 'instance',
      declaration: 'bloomUESizeScale number',
      annotations: [],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 183,
      kind: 'field',
      owner: 'Zone',
      name: 'volumetricFogEnabled',
      documentation: '',
      invocation: 'instance',
      declaration: 'volumetricFogEnabled boolean',
      annotations: [],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 184,
      kind: 'field',
      owner: 'Zone',
      name: 'volumetricFogOverrideLightColors',
      documentation: '',
      invocation: 'instance',
      declaration: 'volumetricFogOverrideLightColors boolean',
      annotations: [],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 185,
      kind: 'field',
      owner: 'Zone',
      name: 'volumetricFogDirectionalInscatteringColor',
      documentation: '',
      invocation: 'instance',
      declaration: 'volumetricFogDirectionalInscatteringColor Color',
      annotations: [],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 186,
      kind: 'field',
      owner: 'Zone',
      name: 'skyLightVolumetricScatteringIntensity',
      documentation: '',
      invocation: 'instance',
      declaration: 'skyLightVolumetricScatteringIntensity number',
      annotations: [],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 187,
      kind: 'field',
      owner: 'Zone',
      name: 'depthFogDensity',
      documentation: '',
      invocation: 'instance',
      declaration: 'depthFogDensity number',
      annotations: [],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 188,
      kind: 'field',
      owner: 'Zone',
      name: 'depthFogStart',
      documentation: '',
      invocation: 'instance',
      declaration: 'depthFogStart number',
      annotations: [],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 189,
      kind: 'field',
      owner: 'Zone',
      name: 'depthFogEnd',
      documentation: '',
      invocation: 'instance',
      declaration: 'depthFogEnd number',
      annotations: [],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 190,
      kind: 'field',
      owner: 'Zone',
      name: 'depthFogEnable',
      documentation: '',
      invocation: 'instance',
      declaration: 'depthFogEnable boolean',
      annotations: [],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 191,
      kind: 'field',
      owner: 'Zone',
      name: 'heightFogDensity',
      documentation: '',
      invocation: 'instance',
      declaration: 'heightFogDensity number',
      annotations: [],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 192,
      kind: 'field',
      owner: 'Zone',
      name: 'heightFogEnable',
      documentation: '',
      invocation: 'instance',
      declaration: 'heightFogEnable boolean',
      annotations: [],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 193,
      kind: 'field',
      owner: 'Zone',
      name: 'heightFogFalloff',
      documentation: '',
      invocation: 'instance',
      declaration: 'heightFogFalloff number',
      annotations: [],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 194,
      kind: 'field',
      owner: 'Zone',
      name: 'heightFogHeight',
      documentation: '',
      invocation: 'instance',
      declaration: 'heightFogHeight number',
      annotations: [],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 195,
      kind: 'field',
      owner: 'Zone',
      name: 'volumetricFogDensity',
      documentation: '',
      invocation: 'instance',
      declaration: 'volumetricFogDensity number',
      annotations: [],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 196,
      kind: 'field',
      owner: 'Zone',
      name: 'volumetricFogHeight',
      documentation: '',
      invocation: 'instance',
      declaration: 'volumetricFogHeight number',
      annotations: [],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 197,
      kind: 'field',
      owner: 'Zone',
      name: 'volumetricFogHeightFalloff',
      documentation: '',
      invocation: 'instance',
      declaration: 'volumetricFogHeightFalloff number',
      annotations: [],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 198,
      kind: 'field',
      owner: 'Zone',
      name: 'volumetricFogScatteringColor',
      documentation: '',
      invocation: 'instance',
      declaration: 'volumetricFogScatteringColor Color',
      annotations: [],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 199,
      kind: 'field',
      owner: 'Zone',
      name: 'volumetricFogAbsorptionColor',
      documentation: '',
      invocation: 'instance',
      declaration: 'volumetricFogAbsorptionColor Color',
      annotations: [],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 200,
      kind: 'field',
      owner: 'Zone',
      name: 'volumetricFogAbsorptionIntensity',
      documentation: '',
      invocation: 'instance',
      declaration: 'volumetricFogAbsorptionIntensity number',
      annotations: [],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 201,
      kind: 'field',
      owner: 'Zone',
      name: 'volumetricFogPhaseG',
      documentation: '',
      invocation: 'instance',
      declaration: 'volumetricFogPhaseG number',
      annotations: [],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 202,
      kind: 'field',
      owner: 'Zone',
      name: 'volumetricFogViewDistance',
      documentation: '',
      invocation: 'instance',
      declaration: 'volumetricFogViewDistance number',
      annotations: [],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 203,
      kind: 'field',
      owner: 'Zone',
      name: 'volumetricFogStartDistance',
      documentation: '',
      invocation: 'instance',
      declaration: 'volumetricFogStartDistance number',
      annotations: [],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 204,
      kind: 'field',
      owner: 'Zone',
      name: 'volumetricFogMaxOpacity',
      documentation: '',
      invocation: 'instance',
      declaration: 'volumetricFogMaxOpacity number',
      annotations: [],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 205,
      kind: 'field',
      owner: 'Zone',
      name: 'volumetricFogShaftContrast',
      documentation: '',
      invocation: 'instance',
      declaration: 'volumetricFogShaftContrast number',
      annotations: [],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 206,
      kind: 'field',
      owner: 'Zone',
      name: 'volumetricFogShaftEdgeThreshold',
      documentation: '',
      invocation: 'instance',
      declaration: 'volumetricFogShaftEdgeThreshold number',
      annotations: [],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 207,
      kind: 'field',
      owner: 'Zone',
      name: 'volumetricFogShaftEdgeSoftness',
      documentation: '',
      invocation: 'instance',
      declaration: 'volumetricFogShaftEdgeSoftness number',
      annotations: [],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 208,
      kind: 'field',
      owner: 'Zone',
      name: 'volumetricFogShaftOcclusionThreshold',
      documentation: '',
      invocation: 'instance',
      declaration: 'volumetricFogShaftOcclusionThreshold number',
      annotations: [],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 209,
      kind: 'field',
      owner: 'Zone',
      name: 'volumetricFogShaftGroundFadeHeight',
      documentation: '',
      invocation: 'instance',
      declaration: 'volumetricFogShaftGroundFadeHeight number',
      annotations: [],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 210,
      kind: 'field',
      owner: 'Zone',
      name: 'volumetricFogShaftGroundFadeRange',
      documentation: '',
      invocation: 'instance',
      declaration: 'volumetricFogShaftGroundFadeRange number',
      annotations: [],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 211,
      kind: 'field',
      owner: 'Zone',
      name: 'volumetricFogShaftDistanceFadeLength',
      documentation: '',
      invocation: 'instance',
      declaration: 'volumetricFogShaftDistanceFadeLength number',
      annotations: [],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 212,
      kind: 'field',
      owner: 'Zone',
      name: 'volumetricFogShaftSurfaceFadeRange',
      documentation: '',
      invocation: 'instance',
      declaration: 'volumetricFogShaftSurfaceFadeRange number',
      annotations: [],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 213,
      kind: 'field',
      owner: 'Zone',
      name: 'envSpecTexture',
      documentation: '',
      invocation: 'instance',
      declaration: 'envSpecTexture Texture',
      annotations: [],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 214,
      kind: 'field',
      owner: 'Zone',
      name: 'envTextureDiffIntensity',
      documentation: '',
      invocation: 'instance',
      declaration: 'envTextureDiffIntensity number',
      annotations: [],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 215,
      kind: 'field',
      owner: 'Zone',
      name: 'envTextureSpecIntensity',
      documentation: '',
      invocation: 'instance',
      declaration: 'envTextureSpecIntensity number',
      annotations: [],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 216,
      kind: 'field',
      owner: 'Zone',
      name: 'envCubeAngle',
      documentation: '',
      invocation: 'instance',
      declaration: 'envCubeAngle number',
      annotations: [],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 217,
      kind: 'field',
      owner: 'Zone',
      name: 'envCubeFollowAngle',
      documentation: '',
      invocation: 'instance',
      declaration: 'envCubeFollowAngle number',
      annotations: [],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 218,
      kind: 'field',
      owner: 'Zone',
      name: 'fxaaEnabled',
      documentation: '',
      invocation: 'instance',
      declaration: 'fxaaEnabled boolean',
      annotations: [],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 219,
      kind: 'field',
      owner: 'Zone',
      name: 'vignetteEnabled',
      documentation: '',
      invocation: 'instance',
      declaration: 'vignetteEnabled boolean',
      annotations: [],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 220,
      kind: 'field',
      owner: 'Zone',
      name: 'vignetteIntensity',
      documentation: '',
      invocation: 'instance',
      declaration: 'vignetteIntensity number',
      annotations: [],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 221,
      kind: 'field',
      owner: 'Zone',
      name: 'vignetteTexture',
      documentation: '',
      invocation: 'instance',
      declaration: 'vignetteTexture Texture',
      annotations: [],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 222,
      kind: 'value',
      owner: '',
      name: 'Zone',
      documentation: '',
      invocation: 'global',
      declaration: 'Zone = {}',
      annotations: [],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 227,
      kind: 'function',
      owner: 'Zone',
      name: 'AddGBufferPostProcess',
      documentation: 'Append a GBuffer effect; the zone retains the Material.',
      invocation: 'instance',
      declaration: 'Zone:AddGBufferPostProcess(material) end',
      annotations: [
        '@param material Material Material using render_mode gbuffer_postprocess',
        '@return integer handle Nonzero zone-local registration handle, or 0 for invalid material',
      ],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 232,
      kind: 'function',
      owner: 'Zone',
      name: 'RemoveGBufferPostProcess',
      documentation: 'Remove the effect identified by handle.',
      invocation: 'instance',
      declaration: 'Zone:RemoveGBufferPostProcess(handle) end',
      annotations: [
        '@param handle integer Registration handle',
        '@return boolean success False if the handle is unknown',
      ],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 238,
      kind: 'function',
      owner: 'Zone',
      name: 'SetGBufferPostProcessEnabled',
      documentation: 'Enable or disable an effect while preserving its order.',
      invocation: 'instance',
      declaration: 'Zone:SetGBufferPostProcessEnabled(handle, enabled) end',
      annotations: [
        '@param handle integer Registration handle',
        '@param enabled boolean Whether the effect executes',
        '@return boolean success False if the handle is unknown',
      ],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 244,
      kind: 'function',
      owner: 'Zone',
      name: 'MoveGBufferPostProcess',
      documentation: 'Move an effect to a zero-based position in the chain.',
      invocation: 'instance',
      declaration: 'Zone:MoveGBufferPostProcess(handle, index) end',
      annotations: [
        '@param handle integer Registration handle',
        '@param index integer New zero-based index, less than the number of registrations',
        '@return boolean success False for an unknown handle or invalid index',
      ],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 248,
      kind: 'function',
      owner: 'Zone',
      name: 'ClearGBufferPostProcesses',
      documentation: "Remove all effects and release the zone's Material references.",
      invocation: 'instance',
      declaration: 'Zone:ClearGBufferPostProcesses() end',
      annotations: ['@return nil'],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 252,
      kind: 'function',
      owner: 'Zone',
      name: 'SetBoundingBox',
      documentation: '',
      invocation: 'instance',
      declaration: 'Zone:SetBoundingBox(box) end',
      annotations: ['@param box BoundingBox', '@return nil'],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 259,
      kind: 'function',
      owner: 'Zone',
      name: 'SetAmbientColor',
      documentation:
        'Ambient color. PBR materials use it as their flat ambient term only with the AMBIENT_COLOR ambient source; most\nscenes keep the default SH + IBL ambient (LightGroup presets, sourceTexture or SkyLightCapture), where it has no\neffect on PBR materials.',
      invocation: 'instance',
      declaration: 'Zone:SetAmbientColor(color) end',
      annotations: ['@param color Color', '@return nil'],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 263,
      kind: 'function',
      owner: 'Zone',
      name: 'SetFogColor',
      documentation: '',
      invocation: 'instance',
      declaration: 'Zone:SetFogColor(color) end',
      annotations: ['@param color Color', '@return nil'],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 269,
      kind: 'function',
      owner: 'Zone',
      name: 'SetFogDensity',
      documentation: 'Deprecated. Use SetDepthFogDensity (same value).',
      invocation: 'instance',
      declaration: 'Zone:SetFogDensity(density) end',
      annotations: ['@deprecated', '@param density number', '@return nil'],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 275,
      kind: 'function',
      owner: 'Zone',
      name: 'SetFogStart',
      documentation: 'Deprecated. Use SetDepthFogStart (same value).',
      invocation: 'instance',
      declaration: 'Zone:SetFogStart(start) end',
      annotations: ['@deprecated', '@param start number', '@return nil'],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 281,
      kind: 'function',
      owner: 'Zone',
      name: 'SetFogEnd',
      documentation: 'Deprecated. Use SetDepthFogEnd (same value).',
      invocation: 'instance',
      declaration: 'Zone:SetFogEnd(end_) end',
      annotations: ['@deprecated', '@param end_ number', '@return nil'],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 287,
      kind: 'function',
      owner: 'Zone',
      name: 'SetFogHeight',
      documentation: 'Deprecated. Use SetHeightFogHeight (same value).',
      invocation: 'instance',
      declaration: 'Zone:SetFogHeight(height) end',
      annotations: ['@deprecated', '@param height number', '@return nil'],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 293,
      kind: 'function',
      owner: 'Zone',
      name: 'SetFogHeightScale',
      documentation:
        'Deprecated. Use SetHeightFogFalloff(scale * 100): heightFogFalloff is 100x fogHeightScale.',
      invocation: 'instance',
      declaration: 'Zone:SetFogHeightScale(scale) end',
      annotations: ['@deprecated', '@param scale number', '@return nil'],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 297,
      kind: 'function',
      owner: 'Zone',
      name: 'SetPriority',
      documentation: '',
      invocation: 'instance',
      declaration: 'Zone:SetPriority(priority) end',
      annotations: ['@param priority integer', '@return nil'],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 303,
      kind: 'function',
      owner: 'Zone',
      name: 'SetHeightFog',
      documentation: 'Deprecated. Use SetHeightFogEnable (same value).',
      invocation: 'instance',
      declaration: 'Zone:SetHeightFog(enable) end',
      annotations: ['@deprecated', '@param enable boolean', '@return nil'],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 307,
      kind: 'function',
      owner: 'Zone',
      name: 'SetSkyFogIntensity',
      documentation: '',
      invocation: 'instance',
      declaration: 'Zone:SetSkyFogIntensity(value) end',
      annotations: ['@param value number', '@return nil'],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 311,
      kind: 'function',
      owner: 'Zone',
      name: 'SetOverride',
      documentation: '',
      invocation: 'instance',
      declaration: 'Zone:SetOverride(enable) end',
      annotations: ['@param enable boolean', '@return nil'],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 315,
      kind: 'function',
      owner: 'Zone',
      name: 'SetAmbientGradient',
      documentation: '',
      invocation: 'instance',
      declaration: 'Zone:SetAmbientGradient(enable) end',
      annotations: ['@param enable boolean', '@return nil'],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 319,
      kind: 'function',
      owner: 'Zone',
      name: 'SetZoneTexture',
      documentation: '',
      invocation: 'instance',
      declaration: 'Zone:SetZoneTexture(texture) end',
      annotations: ['@param texture Texture', '@return nil'],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 325,
      kind: 'function',
      owner: 'Zone',
      name: 'SetAmbientSource',
      documentation:
        'Ambient source. AMBIENT_PREBAKED (default) and AMBIENT_SKYBOX light PBR materials from SH + IBL; AMBIENT_COLOR\nuses the flat ambientColor instead of the SH.',
      invocation: 'instance',
      declaration: 'Zone:SetAmbientSource(source) end',
      annotations: ['@param source AmbientSource', '@return nil'],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 329,
      kind: 'function',
      owner: 'Zone',
      name: 'SetSourceTexture',
      documentation: '',
      invocation: 'instance',
      declaration: 'Zone:SetSourceTexture(texture) end',
      annotations: ['@param texture Texture', '@return nil'],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 333,
      kind: 'function',
      owner: 'Zone',
      name: 'SetSourceTextureFromBakeCache',
      documentation: '',
      invocation: 'instance',
      declaration: 'Zone:SetSourceTextureFromBakeCache(texture) end',
      annotations: ['@param texture Texture', '@return nil'],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 337,
      kind: 'function',
      owner: 'Zone',
      name: 'ClearCapturedEnvironment',
      documentation:
        'Drop the environment captured by SkyLightCapture and fall back to the sourceTexture bake or prebaked data.',
      invocation: 'instance',
      declaration: 'Zone:ClearCapturedEnvironment() end',
      annotations: ['@return nil'],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 341,
      kind: 'function',
      owner: 'Zone',
      name: 'SetAmbientIntensity',
      documentation: '',
      invocation: 'instance',
      declaration: 'Zone:SetAmbientIntensity(intensity) end',
      annotations: ['@param intensity number', '@return nil'],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 345,
      kind: 'function',
      owner: 'Zone',
      name: 'SetAutoExposureEnabled',
      documentation: '',
      invocation: 'instance',
      declaration: 'Zone:SetAutoExposureEnabled(value) end',
      annotations: ['@param value boolean', '@return nil'],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 350,
      kind: 'function',
      owner: 'Zone',
      name: 'SetAutoExposurePlusEnabled',
      documentation:
        'Select the UE-style histogram auto exposure path. Requires autoExposureEnabled; the min/max brightness, bias, speed and force-target settings below apply only on this path.',
      invocation: 'instance',
      declaration: 'Zone:SetAutoExposurePlusEnabled(value) end',
      annotations: ['@param value boolean', '@return nil'],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 355,
      kind: 'function',
      owner: 'Zone',
      name: 'SetAutoExposureMinBrightness',
      documentation:
        'Set the auto exposure white point lower limit (EV when extended luminance range is on). Must be below the upper limit, otherwise the target exposure is used directly. Plus path only.',
      invocation: 'instance',
      declaration: 'Zone:SetAutoExposureMinBrightness(value) end',
      annotations: ['@param value number', '@return nil'],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 360,
      kind: 'function',
      owner: 'Zone',
      name: 'SetAutoExposureMaxBrightness',
      documentation:
        'Set the auto exposure white point upper limit (EV when extended luminance range is on). Must be above the lower limit, otherwise the target exposure is used directly. Plus path only.',
      invocation: 'instance',
      declaration: 'Zone:SetAutoExposureMaxBrightness(value) end',
      annotations: ['@param value number', '@return nil'],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 365,
      kind: 'function',
      owner: 'Zone',
      name: 'SetAutoExposureBias',
      documentation:
        'Set exposure compensation in EV; positive values brighten the image. Plus path only.',
      invocation: 'instance',
      declaration: 'Zone:SetAutoExposureBias(value) end',
      annotations: ['@param value number', '@return nil'],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 370,
      kind: 'function',
      owner: 'Zone',
      name: 'SetAutoExposureSpeedUp',
      documentation:
        'Set the adaptation speed when the scene gets brighter; negative values fall back to the target exposure. Plus path only.',
      invocation: 'instance',
      declaration: 'Zone:SetAutoExposureSpeedUp(value) end',
      annotations: ['@param value number', '@return nil'],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 375,
      kind: 'function',
      owner: 'Zone',
      name: 'SetAutoExposureSpeedDown',
      documentation:
        'Set the adaptation speed when the scene gets darker; negative values fall back to the target exposure. Plus path only.',
      invocation: 'instance',
      declaration: 'Zone:SetAutoExposureSpeedDown(value) end',
      annotations: ['@param value number', '@return nil'],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 380,
      kind: 'function',
      owner: 'Zone',
      name: 'SetAutoExposureForceTarget',
      documentation:
        'Skip temporal adaptation and use the target exposure every frame (useful when the script drives brightness itself). Plus path only.',
      invocation: 'instance',
      declaration: 'Zone:SetAutoExposureForceTarget(enable) end',
      annotations: ['@param enable boolean', '@return nil'],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 384,
      kind: 'function',
      owner: 'Zone',
      name: 'SetSSREnabled',
      documentation: '',
      invocation: 'instance',
      declaration: 'Zone:SetSSREnabled(enable) end',
      annotations: ['@param enable boolean', '@return nil'],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 388,
      kind: 'function',
      owner: 'Zone',
      name: 'SetSSRUsePrevFrameColor',
      documentation: '',
      invocation: 'instance',
      declaration: 'Zone:SetSSRUsePrevFrameColor(enable) end',
      annotations: ['@param enable boolean', '@return nil'],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 392,
      kind: 'function',
      owner: 'Zone',
      name: 'SetSSRQuality',
      documentation: '',
      invocation: 'instance',
      declaration: 'Zone:SetSSRQuality(quality) end',
      annotations: ['@param quality integer', '@return nil'],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 396,
      kind: 'function',
      owner: 'Zone',
      name: 'SetSSRDenoiserEnabled',
      documentation: '',
      invocation: 'instance',
      declaration: 'Zone:SetSSRDenoiserEnabled(enable) end',
      annotations: ['@param enable boolean', '@return nil'],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 400,
      kind: 'function',
      owner: 'Zone',
      name: 'SetSSGIEnabled',
      documentation: '',
      invocation: 'instance',
      declaration: 'Zone:SetSSGIEnabled(enable) end',
      annotations: ['@param enable boolean', '@return nil'],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 404,
      kind: 'function',
      owner: 'Zone',
      name: 'SetSSGIQuality',
      documentation: '',
      invocation: 'instance',
      declaration: 'Zone:SetSSGIQuality(quality) end',
      annotations: ['@param quality integer', '@return nil'],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 408,
      kind: 'function',
      owner: 'Zone',
      name: 'SetSSGIIntensity',
      documentation: '',
      invocation: 'instance',
      declaration: 'Zone:SetSSGIIntensity(intensity) end',
      annotations: ['@param intensity number', '@return nil'],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 412,
      kind: 'function',
      owner: 'Zone',
      name: 'SetSSAORadius',
      documentation: '',
      invocation: 'instance',
      declaration: 'Zone:SetSSAORadius(radius) end',
      annotations: ['@param radius number', '@return nil'],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 416,
      kind: 'function',
      owner: 'Zone',
      name: 'SetSSAOIntensity',
      documentation: '',
      invocation: 'instance',
      declaration: 'Zone:SetSSAOIntensity(intensity) end',
      annotations: ['@param intensity number', '@return nil'],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 420,
      kind: 'function',
      owner: 'Zone',
      name: 'SetMotionBlurEnabled',
      documentation: '',
      invocation: 'instance',
      declaration: 'Zone:SetMotionBlurEnabled(enable) end',
      annotations: ['@param enable boolean', '@return nil'],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 424,
      kind: 'function',
      owner: 'Zone',
      name: 'SetMotionBlurAmount',
      documentation: '',
      invocation: 'instance',
      declaration: 'Zone:SetMotionBlurAmount(amount) end',
      annotations: ['@param amount number', '@return nil'],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 428,
      kind: 'function',
      owner: 'Zone',
      name: 'SetMotionBlurMaxDistortion',
      documentation: '',
      invocation: 'instance',
      declaration: 'Zone:SetMotionBlurMaxDistortion(percent) end',
      annotations: ['@param percent number', '@return nil'],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 432,
      kind: 'function',
      owner: 'Zone',
      name: 'SetTonemapLUTEnabled',
      documentation: '',
      invocation: 'instance',
      declaration: 'Zone:SetTonemapLUTEnabled(enable) end',
      annotations: ['@param enable boolean', '@return nil'],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 436,
      kind: 'function',
      owner: 'Zone',
      name: 'SetTonemapMode',
      documentation: '',
      invocation: 'instance',
      declaration: 'Zone:SetTonemapMode(mode) end',
      annotations: ['@param mode TonemapMode', '@return nil'],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 440,
      kind: 'function',
      owner: 'Zone',
      name: 'SetTonemapLUT',
      documentation: '',
      invocation: 'instance',
      declaration: 'Zone:SetTonemapLUT(lut) end',
      annotations: ['@param lut ColorLUT', '@return nil'],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 444,
      kind: 'function',
      owner: 'Zone',
      name: 'SetTonemapExposure',
      documentation: '',
      invocation: 'instance',
      declaration: 'Zone:SetTonemapExposure(value) end',
      annotations: ['@param value number', '@return nil'],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 448,
      kind: 'function',
      owner: 'Zone',
      name: 'SetTonemapFilmSlope',
      documentation: '',
      invocation: 'instance',
      declaration: 'Zone:SetTonemapFilmSlope(value) end',
      annotations: ['@param value number', '@return nil'],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 452,
      kind: 'function',
      owner: 'Zone',
      name: 'SetTonemapFilmToe',
      documentation: '',
      invocation: 'instance',
      declaration: 'Zone:SetTonemapFilmToe(value) end',
      annotations: ['@param value number', '@return nil'],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 456,
      kind: 'function',
      owner: 'Zone',
      name: 'SetTonemapFilmShoulder',
      documentation: '',
      invocation: 'instance',
      declaration: 'Zone:SetTonemapFilmShoulder(value) end',
      annotations: ['@param value number', '@return nil'],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 460,
      kind: 'function',
      owner: 'Zone',
      name: 'SetTonemapFilmBlackClip',
      documentation: '',
      invocation: 'instance',
      declaration: 'Zone:SetTonemapFilmBlackClip(value) end',
      annotations: ['@param value number', '@return nil'],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 464,
      kind: 'function',
      owner: 'Zone',
      name: 'SetTonemapFilmWhiteClip',
      documentation: '',
      invocation: 'instance',
      declaration: 'Zone:SetTonemapFilmWhiteClip(value) end',
      annotations: ['@param value number', '@return nil'],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 468,
      kind: 'function',
      owner: 'Zone',
      name: 'SetTonemapAgXLook',
      documentation: '',
      invocation: 'instance',
      declaration: 'Zone:SetTonemapAgXLook(look) end',
      annotations: ['@param look TonemapAgXLook', '@return nil'],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 472,
      kind: 'function',
      owner: 'Zone',
      name: 'SetTemperatureType',
      documentation: '',
      invocation: 'instance',
      declaration: 'Zone:SetTemperatureType(type) end',
      annotations: ['@param type TemperatureType', '@return nil'],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 476,
      kind: 'function',
      owner: 'Zone',
      name: 'SetWhiteTemp',
      documentation: '',
      invocation: 'instance',
      declaration: 'Zone:SetWhiteTemp(value) end',
      annotations: ['@param value number', '@return nil'],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 480,
      kind: 'function',
      owner: 'Zone',
      name: 'SetWhiteTint',
      documentation: '',
      invocation: 'instance',
      declaration: 'Zone:SetWhiteTint(value) end',
      annotations: ['@param value number', '@return nil'],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 484,
      kind: 'function',
      owner: 'Zone',
      name: 'SetColorSaturation',
      documentation: '',
      invocation: 'instance',
      declaration: 'Zone:SetColorSaturation(value) end',
      annotations: ['@param value Vector4', '@return nil'],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 488,
      kind: 'function',
      owner: 'Zone',
      name: 'SetColorSaturationShadows',
      documentation: '',
      invocation: 'instance',
      declaration: 'Zone:SetColorSaturationShadows(value) end',
      annotations: ['@param value Vector4', '@return nil'],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 492,
      kind: 'function',
      owner: 'Zone',
      name: 'SetColorSaturationMidtones',
      documentation: '',
      invocation: 'instance',
      declaration: 'Zone:SetColorSaturationMidtones(value) end',
      annotations: ['@param value Vector4', '@return nil'],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 496,
      kind: 'function',
      owner: 'Zone',
      name: 'SetColorSaturationHighlights',
      documentation: '',
      invocation: 'instance',
      declaration: 'Zone:SetColorSaturationHighlights(value) end',
      annotations: ['@param value Vector4', '@return nil'],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 500,
      kind: 'function',
      owner: 'Zone',
      name: 'SetColorContrast',
      documentation: '',
      invocation: 'instance',
      declaration: 'Zone:SetColorContrast(value) end',
      annotations: ['@param value Vector4', '@return nil'],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 504,
      kind: 'function',
      owner: 'Zone',
      name: 'SetColorContrastShadows',
      documentation: '',
      invocation: 'instance',
      declaration: 'Zone:SetColorContrastShadows(value) end',
      annotations: ['@param value Vector4', '@return nil'],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 508,
      kind: 'function',
      owner: 'Zone',
      name: 'SetColorContrastMidtones',
      documentation: '',
      invocation: 'instance',
      declaration: 'Zone:SetColorContrastMidtones(value) end',
      annotations: ['@param value Vector4', '@return nil'],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 512,
      kind: 'function',
      owner: 'Zone',
      name: 'SetColorContrastHighlights',
      documentation: '',
      invocation: 'instance',
      declaration: 'Zone:SetColorContrastHighlights(value) end',
      annotations: ['@param value Vector4', '@return nil'],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 516,
      kind: 'function',
      owner: 'Zone',
      name: 'SetColorGamma',
      documentation: '',
      invocation: 'instance',
      declaration: 'Zone:SetColorGamma(value) end',
      annotations: ['@param value Vector4', '@return nil'],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 520,
      kind: 'function',
      owner: 'Zone',
      name: 'SetColorGammaShadows',
      documentation: '',
      invocation: 'instance',
      declaration: 'Zone:SetColorGammaShadows(value) end',
      annotations: ['@param value Vector4', '@return nil'],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 524,
      kind: 'function',
      owner: 'Zone',
      name: 'SetColorGammaMidtones',
      documentation: '',
      invocation: 'instance',
      declaration: 'Zone:SetColorGammaMidtones(value) end',
      annotations: ['@param value Vector4', '@return nil'],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 528,
      kind: 'function',
      owner: 'Zone',
      name: 'SetColorGammaHighlights',
      documentation: '',
      invocation: 'instance',
      declaration: 'Zone:SetColorGammaHighlights(value) end',
      annotations: ['@param value Vector4', '@return nil'],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 532,
      kind: 'function',
      owner: 'Zone',
      name: 'SetColorGain',
      documentation: '',
      invocation: 'instance',
      declaration: 'Zone:SetColorGain(value) end',
      annotations: ['@param value Vector4', '@return nil'],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 536,
      kind: 'function',
      owner: 'Zone',
      name: 'SetColorGainShadows',
      documentation: '',
      invocation: 'instance',
      declaration: 'Zone:SetColorGainShadows(value) end',
      annotations: ['@param value Vector4', '@return nil'],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 540,
      kind: 'function',
      owner: 'Zone',
      name: 'SetColorGainMidtones',
      documentation: '',
      invocation: 'instance',
      declaration: 'Zone:SetColorGainMidtones(value) end',
      annotations: ['@param value Vector4', '@return nil'],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 544,
      kind: 'function',
      owner: 'Zone',
      name: 'SetColorGainHighlights',
      documentation: '',
      invocation: 'instance',
      declaration: 'Zone:SetColorGainHighlights(value) end',
      annotations: ['@param value Vector4', '@return nil'],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 548,
      kind: 'function',
      owner: 'Zone',
      name: 'SetColorOffset',
      documentation: '',
      invocation: 'instance',
      declaration: 'Zone:SetColorOffset(value) end',
      annotations: ['@param value Vector4', '@return nil'],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 552,
      kind: 'function',
      owner: 'Zone',
      name: 'SetColorOffsetShadows',
      documentation: '',
      invocation: 'instance',
      declaration: 'Zone:SetColorOffsetShadows(value) end',
      annotations: ['@param value Vector4', '@return nil'],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 556,
      kind: 'function',
      owner: 'Zone',
      name: 'SetColorOffsetMidtones',
      documentation: '',
      invocation: 'instance',
      declaration: 'Zone:SetColorOffsetMidtones(value) end',
      annotations: ['@param value Vector4', '@return nil'],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 560,
      kind: 'function',
      owner: 'Zone',
      name: 'SetColorOffsetHighlights',
      documentation: '',
      invocation: 'instance',
      declaration: 'Zone:SetColorOffsetHighlights(value) end',
      annotations: ['@param value Vector4', '@return nil'],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 564,
      kind: 'function',
      owner: 'Zone',
      name: 'SetColorCorrectionShadowsMax',
      documentation: '',
      invocation: 'instance',
      declaration: 'Zone:SetColorCorrectionShadowsMax(value) end',
      annotations: ['@param value number', '@return nil'],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 568,
      kind: 'function',
      owner: 'Zone',
      name: 'SetColorCorrectionHighlightsMin',
      documentation: '',
      invocation: 'instance',
      declaration: 'Zone:SetColorCorrectionHighlightsMin(value) end',
      annotations: ['@param value number', '@return nil'],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 572,
      kind: 'function',
      owner: 'Zone',
      name: 'SetColorCorrectionHighlightsMax',
      documentation: '',
      invocation: 'instance',
      declaration: 'Zone:SetColorCorrectionHighlightsMax(value) end',
      annotations: ['@param value number', '@return nil'],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 576,
      kind: 'function',
      owner: 'Zone',
      name: 'SetBlueCorrection',
      documentation: '',
      invocation: 'instance',
      declaration: 'Zone:SetBlueCorrection(value) end',
      annotations: ['@param value number', '@return nil'],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 580,
      kind: 'function',
      owner: 'Zone',
      name: 'SetExpandGamut',
      documentation: '',
      invocation: 'instance',
      declaration: 'Zone:SetExpandGamut(value) end',
      annotations: ['@param value number', '@return nil'],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 584,
      kind: 'function',
      owner: 'Zone',
      name: 'SetToneCurveAmount',
      documentation: '',
      invocation: 'instance',
      declaration: 'Zone:SetToneCurveAmount(value) end',
      annotations: ['@param value number', '@return nil'],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 588,
      kind: 'function',
      owner: 'Zone',
      name: 'SetToonShadingParams',
      documentation: '',
      invocation: 'instance',
      declaration: 'Zone:SetToonShadingParams(params) end',
      annotations: ['@param params ToonShadingParams', '@return nil'],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 592,
      kind: 'function',
      owner: 'Zone',
      name: 'SetBloomPlusEnabled',
      documentation: '',
      invocation: 'instance',
      declaration: 'Zone:SetBloomPlusEnabled(value) end',
      annotations: ['@param value boolean', '@return nil'],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 596,
      kind: 'function',
      owner: 'Zone',
      name: 'SetBloomThreshold',
      documentation: '',
      invocation: 'instance',
      declaration: 'Zone:SetBloomThreshold(value) end',
      annotations: ['@param value number', '@return nil'],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 600,
      kind: 'function',
      owner: 'Zone',
      name: 'SetBloomWeight',
      documentation: '',
      invocation: 'instance',
      declaration: 'Zone:SetBloomWeight(value) end',
      annotations: ['@param value number', '@return nil'],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 604,
      kind: 'function',
      owner: 'Zone',
      name: 'SetBloomPlusIntensity',
      documentation: '',
      invocation: 'instance',
      declaration: 'Zone:SetBloomPlusIntensity(value) end',
      annotations: ['@param value number', '@return nil'],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 608,
      kind: 'function',
      owner: 'Zone',
      name: 'SetBloomMode',
      documentation: '',
      invocation: 'instance',
      declaration: 'Zone:SetBloomMode(mode) end',
      annotations: ['@param mode BloomMode', '@return nil'],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 612,
      kind: 'function',
      owner: 'Zone',
      name: 'SetBloomUEIntensity',
      documentation: '',
      invocation: 'instance',
      declaration: 'Zone:SetBloomUEIntensity(value) end',
      annotations: ['@param value number', '@return nil'],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 616,
      kind: 'function',
      owner: 'Zone',
      name: 'SetBloomUEThreshold',
      documentation: '',
      invocation: 'instance',
      declaration: 'Zone:SetBloomUEThreshold(value) end',
      annotations: ['@param value number', '@return nil'],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 620,
      kind: 'function',
      owner: 'Zone',
      name: 'SetBloomUESizeScale',
      documentation: '',
      invocation: 'instance',
      declaration: 'Zone:SetBloomUESizeScale(value) end',
      annotations: ['@param value number', '@return nil'],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 625,
      kind: 'function',
      owner: 'Zone',
      name: 'SetBloomUESize',
      documentation: '',
      invocation: 'instance',
      declaration: 'Zone:SetBloomUESize(stage, size) end',
      annotations: ['@param stage integer', '@param size number', '@return nil'],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 630,
      kind: 'function',
      owner: 'Zone',
      name: 'SetBloomUETint',
      documentation: '',
      invocation: 'instance',
      declaration: 'Zone:SetBloomUETint(stage, tint) end',
      annotations: ['@param stage integer', '@param tint Color', '@return nil'],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 634,
      kind: 'function',
      owner: 'Zone',
      name: 'SetVolumetricFogEnabled',
      documentation: '',
      invocation: 'instance',
      declaration: 'Zone:SetVolumetricFogEnabled(enable) end',
      annotations: ['@param enable boolean', '@return nil'],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 638,
      kind: 'function',
      owner: 'Zone',
      name: 'SetVolumetricFogOverrideLightColors',
      documentation: '',
      invocation: 'instance',
      declaration: 'Zone:SetVolumetricFogOverrideLightColors(enable) end',
      annotations: ['@param enable boolean', '@return nil'],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 642,
      kind: 'function',
      owner: 'Zone',
      name: 'SetVolumetricFogDirectionalInscatteringColor',
      documentation: '',
      invocation: 'instance',
      declaration: 'Zone:SetVolumetricFogDirectionalInscatteringColor(color) end',
      annotations: ['@param color Color', '@return nil'],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 646,
      kind: 'function',
      owner: 'Zone',
      name: 'SetSkyLightVolumetricScatteringIntensity',
      documentation: '',
      invocation: 'instance',
      declaration: 'Zone:SetSkyLightVolumetricScatteringIntensity(intensity) end',
      annotations: ['@param intensity number', '@return nil'],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 651,
      kind: 'function',
      owner: 'Zone',
      name: 'SetDepthFogDensity',
      documentation: 'Set depth (distance) fog density multiplier.',
      invocation: 'instance',
      declaration: 'Zone:SetDepthFogDensity(value) end',
      annotations: ['@param value number', '@return nil'],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 656,
      kind: 'function',
      owner: 'Zone',
      name: 'SetDepthFogStart',
      documentation: 'Set the distance where depth fog starts.',
      invocation: 'instance',
      declaration: 'Zone:SetDepthFogStart(value) end',
      annotations: ['@param value number', '@return nil'],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 661,
      kind: 'function',
      owner: 'Zone',
      name: 'SetDepthFogEnd',
      documentation: 'Set the distance where depth fog reaches full density.',
      invocation: 'instance',
      declaration: 'Zone:SetDepthFogEnd(value) end',
      annotations: ['@param value number', '@return nil'],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 666,
      kind: 'function',
      owner: 'Zone',
      name: 'SetDepthFogEnable',
      documentation: 'Enable or disable depth fog.',
      invocation: 'instance',
      declaration: 'Zone:SetDepthFogEnable(enable) end',
      annotations: ['@param enable boolean', '@return nil'],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 671,
      kind: 'function',
      owner: 'Zone',
      name: 'SetHeightFogDensity',
      documentation: 'Set height fog density.',
      invocation: 'instance',
      declaration: 'Zone:SetHeightFogDensity(value) end',
      annotations: ['@param value number', '@return nil'],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 676,
      kind: 'function',
      owner: 'Zone',
      name: 'SetHeightFogEnable',
      documentation: 'Enable or disable height fog.',
      invocation: 'instance',
      declaration: 'Zone:SetHeightFogEnable(enable) end',
      annotations: ['@param enable boolean', '@return nil'],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 681,
      kind: 'function',
      owner: 'Zone',
      name: 'SetHeightFogFalloff',
      documentation:
        'Set height fog falloff; larger values thin the fog faster above the fog height.',
      invocation: 'instance',
      declaration: 'Zone:SetHeightFogFalloff(value) end',
      annotations: ['@param value number', '@return nil'],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 686,
      kind: 'function',
      owner: 'Zone',
      name: 'SetHeightFogHeight',
      documentation: 'Set the world height where height fog is densest.',
      invocation: 'instance',
      declaration: 'Zone:SetHeightFogHeight(value) end',
      annotations: ['@param value number', '@return nil'],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 691,
      kind: 'function',
      owner: 'Zone',
      name: 'SetVolumetricFogDensity',
      documentation:
        'Set volumetric fog extinction density at the fog height. Typical range 0.002-0.02; clamped to >= 0.',
      invocation: 'instance',
      declaration: 'Zone:SetVolumetricFogDensity(value) end',
      annotations: ['@param value number', '@return nil'],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 696,
      kind: 'function',
      owner: 'Zone',
      name: 'SetVolumetricFogHeight',
      documentation: 'Set the world height where volumetric fog has its base density.',
      invocation: 'instance',
      declaration: 'Zone:SetVolumetricFogHeight(value) end',
      annotations: ['@param value number', '@return nil'],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 701,
      kind: 'function',
      owner: 'Zone',
      name: 'SetVolumetricFogHeightFalloff',
      documentation:
        'Set how quickly volumetric fog thins with height. Small values keep media high up so tall lights still show beams; clamped to >= 0.',
      invocation: 'instance',
      declaration: 'Zone:SetVolumetricFogHeightFalloff(value) end',
      annotations: ['@param value number', '@return nil'],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 706,
      kind: 'function',
      owner: 'Zone',
      name: 'SetVolumetricFogScatteringColor',
      documentation: 'Set volumetric fog scattering colour.',
      invocation: 'instance',
      declaration: 'Zone:SetVolumetricFogScatteringColor(color) end',
      annotations: ['@param color Color', '@return nil'],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 711,
      kind: 'function',
      owner: 'Zone',
      name: 'SetVolumetricFogAbsorptionColor',
      documentation: 'Set volumetric fog absorption colour.',
      invocation: 'instance',
      declaration: 'Zone:SetVolumetricFogAbsorptionColor(color) end',
      annotations: ['@param color Color', '@return nil'],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 716,
      kind: 'function',
      owner: 'Zone',
      name: 'SetVolumetricFogAbsorptionIntensity',
      documentation: 'Set volumetric fog absorption intensity; clamped to >= 0.',
      invocation: 'instance',
      declaration: 'Zone:SetVolumetricFogAbsorptionIntensity(value) end',
      annotations: ['@param value number', '@return nil'],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 721,
      kind: 'function',
      owner: 'Zone',
      name: 'SetVolumetricFogPhaseG',
      documentation:
        'Set the Henyey-Greenstein phase g; positive values scatter forward (brighter when looking toward lights). Clamped to [-0.95, 0.95].',
      invocation: 'instance',
      declaration: 'Zone:SetVolumetricFogPhaseG(value) end',
      annotations: ['@param value number', '@return nil'],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 726,
      kind: 'function',
      owner: 'Zone',
      name: 'SetVolumetricFogViewDistance',
      documentation: 'Set the distance covered by the volumetric fog grid; clamped to >= 0.',
      invocation: 'instance',
      declaration: 'Zone:SetVolumetricFogViewDistance(value) end',
      annotations: ['@param value number', '@return nil'],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 731,
      kind: 'function',
      owner: 'Zone',
      name: 'SetVolumetricFogStartDistance',
      documentation: 'Set the camera distance where volumetric fog starts; clamped to >= 0.',
      invocation: 'instance',
      declaration: 'Zone:SetVolumetricFogStartDistance(value) end',
      annotations: ['@param value number', '@return nil'],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 736,
      kind: 'function',
      owner: 'Zone',
      name: 'SetVolumetricFogMaxOpacity',
      documentation: 'Set the maximum volumetric fog opacity; clamped to [0, 1].',
      invocation: 'instance',
      declaration: 'Zone:SetVolumetricFogMaxOpacity(value) end',
      annotations: ['@param value number', '@return nil'],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 741,
      kind: 'function',
      owner: 'Zone',
      name: 'SetVolumetricFogShaftContrast',
      documentation: 'Set light shaft contrast; 0 disables shaft enhancement. Clamped to [0, 1].',
      invocation: 'instance',
      declaration: 'Zone:SetVolumetricFogShaftContrast(value) end',
      annotations: ['@param value number', '@return nil'],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 746,
      kind: 'function',
      owner: 'Zone',
      name: 'SetVolumetricFogShaftEdgeThreshold',
      documentation: 'Set the shadow edge threshold used by shaft enhancement; clamped to [0, 1].',
      invocation: 'instance',
      declaration: 'Zone:SetVolumetricFogShaftEdgeThreshold(value) end',
      annotations: ['@param value number', '@return nil'],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 751,
      kind: 'function',
      owner: 'Zone',
      name: 'SetVolumetricFogShaftEdgeSoftness',
      documentation: 'Set the shadow edge softness used by shaft enhancement; clamped to [0, 1].',
      invocation: 'instance',
      declaration: 'Zone:SetVolumetricFogShaftEdgeSoftness(value) end',
      annotations: ['@param value number', '@return nil'],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 756,
      kind: 'function',
      owner: 'Zone',
      name: 'SetVolumetricFogShaftOcclusionThreshold',
      documentation: 'Set the occlusion threshold used by shaft enhancement; clamped to [0, 0.5].',
      invocation: 'instance',
      declaration: 'Zone:SetVolumetricFogShaftOcclusionThreshold(value) end',
      annotations: ['@param value number', '@return nil'],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 761,
      kind: 'function',
      owner: 'Zone',
      name: 'SetVolumetricFogShaftGroundFadeHeight',
      documentation: 'Set the world height below which shaft enhancement fades out.',
      invocation: 'instance',
      declaration: 'Zone:SetVolumetricFogShaftGroundFadeHeight(value) end',
      annotations: ['@param value number', '@return nil'],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 766,
      kind: 'function',
      owner: 'Zone',
      name: 'SetVolumetricFogShaftGroundFadeRange',
      documentation: 'Set the height range of the shaft ground fade; clamped to >= 0.',
      invocation: 'instance',
      declaration: 'Zone:SetVolumetricFogShaftGroundFadeRange(value) end',
      annotations: ['@param value number', '@return nil'],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 771,
      kind: 'function',
      owner: 'Zone',
      name: 'SetVolumetricFogShaftDistanceFadeLength',
      documentation:
        'Set the camera distance over which shaft enhancement fades out; clamped to >= 0.',
      invocation: 'instance',
      declaration: 'Zone:SetVolumetricFogShaftDistanceFadeLength(value) end',
      annotations: ['@param value number', '@return nil'],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 776,
      kind: 'function',
      owner: 'Zone',
      name: 'SetVolumetricFogShaftSurfaceFadeRange',
      documentation:
        'Set the distance near surfaces where shaft enhancement fades out; clamped to >= 0.',
      invocation: 'instance',
      declaration: 'Zone:SetVolumetricFogShaftSurfaceFadeRange(value) end',
      annotations: ['@param value number', '@return nil'],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 781,
      kind: 'function',
      owner: 'Zone',
      name: 'SetEnvSpecTexture',
      documentation:
        'Set the prefiltered specular IBL cubemap directly. Use SetSourceTexture for raw sky images; a baked source result takes precedence over this texture.',
      invocation: 'instance',
      declaration: 'Zone:SetEnvSpecTexture(texture) end',
      annotations: ['@param texture Texture', '@return nil'],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 786,
      kind: 'function',
      owner: 'Zone',
      name: 'SetEnvTextureDiffIntensity',
      documentation: 'Set the diffuse (SH) environment lighting intensity.',
      invocation: 'instance',
      declaration: 'Zone:SetEnvTextureDiffIntensity(intensity) end',
      annotations: ['@param intensity number', '@return nil'],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 791,
      kind: 'function',
      owner: 'Zone',
      name: 'SetEnvTextureSpecIntensity',
      documentation: 'Set the specular (IBL) environment lighting intensity.',
      invocation: 'instance',
      declaration: 'Zone:SetEnvTextureSpecIntensity(intensity) end',
      annotations: ['@param intensity number', '@return nil'],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 796,
      kind: 'function',
      owner: 'Zone',
      name: 'SetEnvCubeAngle',
      documentation:
        'Set the environment cubemap rotation around the Y axis, in degrees. The applied rotation is envCubeAngle + envCubeFollowAngle.',
      invocation: 'instance',
      declaration: 'Zone:SetEnvCubeAngle(value) end',
      annotations: ['@param value number', '@return nil'],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 801,
      kind: 'function',
      owner: 'Zone',
      name: 'SetEnvCubeFollowAngle',
      documentation:
        'Set the additional environment cubemap rotation that follows the main light, in degrees. Light group presets may set it; reset it to 0 when driving envCubeAngle yourself.',
      invocation: 'instance',
      declaration: 'Zone:SetEnvCubeFollowAngle(value) end',
      annotations: ['@param value number', '@return nil'],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 805,
      kind: 'function',
      owner: 'Zone',
      name: 'SetFXAAEnabled',
      documentation: '',
      invocation: 'instance',
      declaration: 'Zone:SetFXAAEnabled(value) end',
      annotations: ['@param value boolean', '@return nil'],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 809,
      kind: 'function',
      owner: 'Zone',
      name: 'SetVignetteEnabled',
      documentation: '',
      invocation: 'instance',
      declaration: 'Zone:SetVignetteEnabled(enable) end',
      annotations: ['@param enable boolean', '@return nil'],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 813,
      kind: 'function',
      owner: 'Zone',
      name: 'SetVignetteIntensity',
      documentation: '',
      invocation: 'instance',
      declaration: 'Zone:SetVignetteIntensity(intensity) end',
      annotations: ['@param intensity number', '@return nil'],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 817,
      kind: 'function',
      owner: 'Zone',
      name: 'SetVignetteTexture',
      documentation: '',
      invocation: 'instance',
      declaration: 'Zone:SetVignetteTexture(vignetteTexture) end',
      annotations: ['@param vignetteTexture Texture', '@return nil'],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 820,
      kind: 'function',
      owner: 'Zone',
      name: 'GetInverseWorldTransform',
      documentation: '',
      invocation: 'instance',
      declaration: 'Zone:GetInverseWorldTransform() end',
      annotations: ['@return Matrix3x4'],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 823,
      kind: 'function',
      owner: 'Zone',
      name: 'GetAmbientColor',
      documentation: '',
      invocation: 'instance',
      declaration: 'Zone:GetAmbientColor() end',
      annotations: ['@return Color'],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 826,
      kind: 'function',
      owner: 'Zone',
      name: 'GetAmbientStartColor',
      documentation: '',
      invocation: 'instance',
      declaration: 'Zone:GetAmbientStartColor() end',
      annotations: ['@return Color'],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 829,
      kind: 'function',
      owner: 'Zone',
      name: 'GetAmbientEndColor',
      documentation: '',
      invocation: 'instance',
      declaration: 'Zone:GetAmbientEndColor() end',
      annotations: ['@return Color'],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 832,
      kind: 'function',
      owner: 'Zone',
      name: 'GetFogColor',
      documentation: '',
      invocation: 'instance',
      declaration: 'Zone:GetFogColor() end',
      annotations: ['@return Color'],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 837,
      kind: 'function',
      owner: 'Zone',
      name: 'GetFogDensity',
      documentation: 'Deprecated. Use GetDepthFogDensity (same value).',
      invocation: 'instance',
      declaration: 'Zone:GetFogDensity() end',
      annotations: ['@deprecated', '@return number'],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 842,
      kind: 'function',
      owner: 'Zone',
      name: 'GetFogStart',
      documentation: 'Deprecated. Use GetDepthFogStart (same value).',
      invocation: 'instance',
      declaration: 'Zone:GetFogStart() end',
      annotations: ['@deprecated', '@return number'],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 847,
      kind: 'function',
      owner: 'Zone',
      name: 'GetFogEnd',
      documentation: 'Deprecated. Use GetDepthFogEnd (same value).',
      invocation: 'instance',
      declaration: 'Zone:GetFogEnd() end',
      annotations: ['@deprecated', '@return number'],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 852,
      kind: 'function',
      owner: 'Zone',
      name: 'GetFogHeight',
      documentation: 'Deprecated. Use GetHeightFogHeight (same value).',
      invocation: 'instance',
      declaration: 'Zone:GetFogHeight() end',
      annotations: ['@deprecated', '@return number'],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 857,
      kind: 'function',
      owner: 'Zone',
      name: 'GetFogHeightScale',
      documentation:
        'Deprecated. Use GetHeightFogFalloff() / 100: heightFogFalloff is 100x fogHeightScale.',
      invocation: 'instance',
      declaration: 'Zone:GetFogHeightScale() end',
      annotations: ['@deprecated', '@return number'],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 860,
      kind: 'function',
      owner: 'Zone',
      name: 'GetPriority',
      documentation: '',
      invocation: 'instance',
      declaration: 'Zone:GetPriority() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 865,
      kind: 'function',
      owner: 'Zone',
      name: 'GetHeightFog',
      documentation: 'Deprecated. Use GetHeightFogEnable (same value).',
      invocation: 'instance',
      declaration: 'Zone:GetHeightFog() end',
      annotations: ['@deprecated', '@return boolean'],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 868,
      kind: 'function',
      owner: 'Zone',
      name: 'GetSkyFogIntensity',
      documentation: '',
      invocation: 'instance',
      declaration: 'Zone:GetSkyFogIntensity() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 871,
      kind: 'function',
      owner: 'Zone',
      name: 'GetOverride',
      documentation: '',
      invocation: 'instance',
      declaration: 'Zone:GetOverride() end',
      annotations: ['@return boolean'],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 874,
      kind: 'function',
      owner: 'Zone',
      name: 'GetAmbientGradient',
      documentation: '',
      invocation: 'instance',
      declaration: 'Zone:GetAmbientGradient() end',
      annotations: ['@return boolean'],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 877,
      kind: 'function',
      owner: 'Zone',
      name: 'GetZoneTexture',
      documentation: '',
      invocation: 'instance',
      declaration: 'Zone:GetZoneTexture() end',
      annotations: ['@return Texture'],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 880,
      kind: 'function',
      owner: 'Zone',
      name: 'GetAmbientSource',
      documentation: '',
      invocation: 'instance',
      declaration: 'Zone:GetAmbientSource() end',
      annotations: ['@return AmbientSource'],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 883,
      kind: 'function',
      owner: 'Zone',
      name: 'GetSourceTexture',
      documentation: '',
      invocation: 'instance',
      declaration: 'Zone:GetSourceTexture() end',
      annotations: ['@return Texture'],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 887,
      kind: 'function',
      owner: 'Zone',
      name: 'HasCapturedEnvironment',
      documentation:
        'Return whether the zone currently uses an environment captured from the sky (SkyLightCapture).',
      invocation: 'instance',
      declaration: 'Zone:HasCapturedEnvironment() end',
      annotations: ['@return boolean'],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 890,
      kind: 'function',
      owner: 'Zone',
      name: 'GetAmbientIntensity',
      documentation: '',
      invocation: 'instance',
      declaration: 'Zone:GetAmbientIntensity() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 893,
      kind: 'function',
      owner: 'Zone',
      name: 'GetAutoExposureEnabled',
      documentation: '',
      invocation: 'instance',
      declaration: 'Zone:GetAutoExposureEnabled() end',
      annotations: ['@return boolean'],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 896,
      kind: 'function',
      owner: 'Zone',
      name: 'GetAutoExposurePlusEnabled',
      documentation: '',
      invocation: 'instance',
      declaration: 'Zone:GetAutoExposurePlusEnabled() end',
      annotations: ['@return boolean'],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 899,
      kind: 'function',
      owner: 'Zone',
      name: 'GetAutoExposureMinBrightness',
      documentation: '',
      invocation: 'instance',
      declaration: 'Zone:GetAutoExposureMinBrightness() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 902,
      kind: 'function',
      owner: 'Zone',
      name: 'GetAutoExposureMaxBrightness',
      documentation: '',
      invocation: 'instance',
      declaration: 'Zone:GetAutoExposureMaxBrightness() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 905,
      kind: 'function',
      owner: 'Zone',
      name: 'GetAutoExposureBias',
      documentation: '',
      invocation: 'instance',
      declaration: 'Zone:GetAutoExposureBias() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 908,
      kind: 'function',
      owner: 'Zone',
      name: 'GetAutoExposureSpeedUp',
      documentation: '',
      invocation: 'instance',
      declaration: 'Zone:GetAutoExposureSpeedUp() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 911,
      kind: 'function',
      owner: 'Zone',
      name: 'GetAutoExposureSpeedDown',
      documentation: '',
      invocation: 'instance',
      declaration: 'Zone:GetAutoExposureSpeedDown() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 914,
      kind: 'function',
      owner: 'Zone',
      name: 'GetAutoExposureForceTarget',
      documentation: '',
      invocation: 'instance',
      declaration: 'Zone:GetAutoExposureForceTarget() end',
      annotations: ['@return boolean'],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 917,
      kind: 'function',
      owner: 'Zone',
      name: 'GetSSREnabled',
      documentation: '',
      invocation: 'instance',
      declaration: 'Zone:GetSSREnabled() end',
      annotations: ['@return boolean'],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 920,
      kind: 'function',
      owner: 'Zone',
      name: 'GetSSRUsePrevFrameColor',
      documentation: '',
      invocation: 'instance',
      declaration: 'Zone:GetSSRUsePrevFrameColor() end',
      annotations: ['@return boolean'],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 923,
      kind: 'function',
      owner: 'Zone',
      name: 'GetSSRQuality',
      documentation: '',
      invocation: 'instance',
      declaration: 'Zone:GetSSRQuality() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 926,
      kind: 'function',
      owner: 'Zone',
      name: 'GetSSRDenoiserEnabled',
      documentation: '',
      invocation: 'instance',
      declaration: 'Zone:GetSSRDenoiserEnabled() end',
      annotations: ['@return boolean'],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 929,
      kind: 'function',
      owner: 'Zone',
      name: 'GetSSGIEnabled',
      documentation: '',
      invocation: 'instance',
      declaration: 'Zone:GetSSGIEnabled() end',
      annotations: ['@return boolean'],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 932,
      kind: 'function',
      owner: 'Zone',
      name: 'GetSSGIQuality',
      documentation: '',
      invocation: 'instance',
      declaration: 'Zone:GetSSGIQuality() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 935,
      kind: 'function',
      owner: 'Zone',
      name: 'GetSSGIIntensity',
      documentation: '',
      invocation: 'instance',
      declaration: 'Zone:GetSSGIIntensity() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 938,
      kind: 'function',
      owner: 'Zone',
      name: 'GetSSAORadius',
      documentation: '',
      invocation: 'instance',
      declaration: 'Zone:GetSSAORadius() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 941,
      kind: 'function',
      owner: 'Zone',
      name: 'GetSSAOIntensity',
      documentation: '',
      invocation: 'instance',
      declaration: 'Zone:GetSSAOIntensity() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 944,
      kind: 'function',
      owner: 'Zone',
      name: 'GetMotionBlurEnabled',
      documentation: '',
      invocation: 'instance',
      declaration: 'Zone:GetMotionBlurEnabled() end',
      annotations: ['@return boolean'],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 947,
      kind: 'function',
      owner: 'Zone',
      name: 'GetMotionBlurAmount',
      documentation: '',
      invocation: 'instance',
      declaration: 'Zone:GetMotionBlurAmount() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 950,
      kind: 'function',
      owner: 'Zone',
      name: 'GetMotionBlurMaxDistortion',
      documentation: '',
      invocation: 'instance',
      declaration: 'Zone:GetMotionBlurMaxDistortion() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 953,
      kind: 'function',
      owner: 'Zone',
      name: 'GetTonemapLUTEnabled',
      documentation: '',
      invocation: 'instance',
      declaration: 'Zone:GetTonemapLUTEnabled() end',
      annotations: ['@return boolean'],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 956,
      kind: 'function',
      owner: 'Zone',
      name: 'GetTonemapMode',
      documentation: '',
      invocation: 'instance',
      declaration: 'Zone:GetTonemapMode() end',
      annotations: ['@return TonemapMode'],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 959,
      kind: 'function',
      owner: 'Zone',
      name: 'GetTonemapLUT',
      documentation: '',
      invocation: 'instance',
      declaration: 'Zone:GetTonemapLUT() end',
      annotations: ['@return ColorLUT'],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 962,
      kind: 'function',
      owner: 'Zone',
      name: 'GetTonemapExposure',
      documentation: '',
      invocation: 'instance',
      declaration: 'Zone:GetTonemapExposure() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 965,
      kind: 'function',
      owner: 'Zone',
      name: 'GetTonemapFilmSlope',
      documentation: '',
      invocation: 'instance',
      declaration: 'Zone:GetTonemapFilmSlope() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 968,
      kind: 'function',
      owner: 'Zone',
      name: 'GetTonemapFilmToe',
      documentation: '',
      invocation: 'instance',
      declaration: 'Zone:GetTonemapFilmToe() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 971,
      kind: 'function',
      owner: 'Zone',
      name: 'GetTonemapFilmShoulder',
      documentation: '',
      invocation: 'instance',
      declaration: 'Zone:GetTonemapFilmShoulder() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 974,
      kind: 'function',
      owner: 'Zone',
      name: 'GetTonemapFilmBlackClip',
      documentation: '',
      invocation: 'instance',
      declaration: 'Zone:GetTonemapFilmBlackClip() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 977,
      kind: 'function',
      owner: 'Zone',
      name: 'GetTonemapFilmWhiteClip',
      documentation: '',
      invocation: 'instance',
      declaration: 'Zone:GetTonemapFilmWhiteClip() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 980,
      kind: 'function',
      owner: 'Zone',
      name: 'GetTonemapAgXLook',
      documentation: '',
      invocation: 'instance',
      declaration: 'Zone:GetTonemapAgXLook() end',
      annotations: ['@return TonemapAgXLook'],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 983,
      kind: 'function',
      owner: 'Zone',
      name: 'GetTemperatureType',
      documentation: '',
      invocation: 'instance',
      declaration: 'Zone:GetTemperatureType() end',
      annotations: ['@return TemperatureType'],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 986,
      kind: 'function',
      owner: 'Zone',
      name: 'GetWhiteTemp',
      documentation: '',
      invocation: 'instance',
      declaration: 'Zone:GetWhiteTemp() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 989,
      kind: 'function',
      owner: 'Zone',
      name: 'GetWhiteTint',
      documentation: '',
      invocation: 'instance',
      declaration: 'Zone:GetWhiteTint() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 992,
      kind: 'function',
      owner: 'Zone',
      name: 'GetColorSaturation',
      documentation: '',
      invocation: 'instance',
      declaration: 'Zone:GetColorSaturation() end',
      annotations: ['@return Vector4'],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 995,
      kind: 'function',
      owner: 'Zone',
      name: 'GetColorSaturationShadows',
      documentation: '',
      invocation: 'instance',
      declaration: 'Zone:GetColorSaturationShadows() end',
      annotations: ['@return Vector4'],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 998,
      kind: 'function',
      owner: 'Zone',
      name: 'GetColorSaturationMidtones',
      documentation: '',
      invocation: 'instance',
      declaration: 'Zone:GetColorSaturationMidtones() end',
      annotations: ['@return Vector4'],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 1001,
      kind: 'function',
      owner: 'Zone',
      name: 'GetColorSaturationHighlights',
      documentation: '',
      invocation: 'instance',
      declaration: 'Zone:GetColorSaturationHighlights() end',
      annotations: ['@return Vector4'],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 1004,
      kind: 'function',
      owner: 'Zone',
      name: 'GetColorContrast',
      documentation: '',
      invocation: 'instance',
      declaration: 'Zone:GetColorContrast() end',
      annotations: ['@return Vector4'],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 1007,
      kind: 'function',
      owner: 'Zone',
      name: 'GetColorContrastShadows',
      documentation: '',
      invocation: 'instance',
      declaration: 'Zone:GetColorContrastShadows() end',
      annotations: ['@return Vector4'],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 1010,
      kind: 'function',
      owner: 'Zone',
      name: 'GetColorContrastMidtones',
      documentation: '',
      invocation: 'instance',
      declaration: 'Zone:GetColorContrastMidtones() end',
      annotations: ['@return Vector4'],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 1013,
      kind: 'function',
      owner: 'Zone',
      name: 'GetColorContrastHighlights',
      documentation: '',
      invocation: 'instance',
      declaration: 'Zone:GetColorContrastHighlights() end',
      annotations: ['@return Vector4'],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 1016,
      kind: 'function',
      owner: 'Zone',
      name: 'GetColorGamma',
      documentation: '',
      invocation: 'instance',
      declaration: 'Zone:GetColorGamma() end',
      annotations: ['@return Vector4'],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 1019,
      kind: 'function',
      owner: 'Zone',
      name: 'GetColorGammaShadows',
      documentation: '',
      invocation: 'instance',
      declaration: 'Zone:GetColorGammaShadows() end',
      annotations: ['@return Vector4'],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 1022,
      kind: 'function',
      owner: 'Zone',
      name: 'GetColorGammaMidtones',
      documentation: '',
      invocation: 'instance',
      declaration: 'Zone:GetColorGammaMidtones() end',
      annotations: ['@return Vector4'],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 1025,
      kind: 'function',
      owner: 'Zone',
      name: 'GetColorGammaHighlights',
      documentation: '',
      invocation: 'instance',
      declaration: 'Zone:GetColorGammaHighlights() end',
      annotations: ['@return Vector4'],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 1028,
      kind: 'function',
      owner: 'Zone',
      name: 'GetColorGain',
      documentation: '',
      invocation: 'instance',
      declaration: 'Zone:GetColorGain() end',
      annotations: ['@return Vector4'],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 1031,
      kind: 'function',
      owner: 'Zone',
      name: 'GetColorGainShadows',
      documentation: '',
      invocation: 'instance',
      declaration: 'Zone:GetColorGainShadows() end',
      annotations: ['@return Vector4'],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 1034,
      kind: 'function',
      owner: 'Zone',
      name: 'GetColorGainMidtones',
      documentation: '',
      invocation: 'instance',
      declaration: 'Zone:GetColorGainMidtones() end',
      annotations: ['@return Vector4'],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 1037,
      kind: 'function',
      owner: 'Zone',
      name: 'GetColorGainHighlights',
      documentation: '',
      invocation: 'instance',
      declaration: 'Zone:GetColorGainHighlights() end',
      annotations: ['@return Vector4'],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 1040,
      kind: 'function',
      owner: 'Zone',
      name: 'GetColorOffset',
      documentation: '',
      invocation: 'instance',
      declaration: 'Zone:GetColorOffset() end',
      annotations: ['@return Vector4'],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 1043,
      kind: 'function',
      owner: 'Zone',
      name: 'GetColorOffsetShadows',
      documentation: '',
      invocation: 'instance',
      declaration: 'Zone:GetColorOffsetShadows() end',
      annotations: ['@return Vector4'],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 1046,
      kind: 'function',
      owner: 'Zone',
      name: 'GetColorOffsetMidtones',
      documentation: '',
      invocation: 'instance',
      declaration: 'Zone:GetColorOffsetMidtones() end',
      annotations: ['@return Vector4'],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 1049,
      kind: 'function',
      owner: 'Zone',
      name: 'GetColorOffsetHighlights',
      documentation: '',
      invocation: 'instance',
      declaration: 'Zone:GetColorOffsetHighlights() end',
      annotations: ['@return Vector4'],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 1052,
      kind: 'function',
      owner: 'Zone',
      name: 'GetColorCorrectionShadowsMax',
      documentation: '',
      invocation: 'instance',
      declaration: 'Zone:GetColorCorrectionShadowsMax() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 1055,
      kind: 'function',
      owner: 'Zone',
      name: 'GetColorCorrectionHighlightsMin',
      documentation: '',
      invocation: 'instance',
      declaration: 'Zone:GetColorCorrectionHighlightsMin() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 1058,
      kind: 'function',
      owner: 'Zone',
      name: 'GetColorCorrectionHighlightsMax',
      documentation: '',
      invocation: 'instance',
      declaration: 'Zone:GetColorCorrectionHighlightsMax() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 1061,
      kind: 'function',
      owner: 'Zone',
      name: 'GetBlueCorrection',
      documentation: '',
      invocation: 'instance',
      declaration: 'Zone:GetBlueCorrection() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 1064,
      kind: 'function',
      owner: 'Zone',
      name: 'GetExpandGamut',
      documentation: '',
      invocation: 'instance',
      declaration: 'Zone:GetExpandGamut() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 1067,
      kind: 'function',
      owner: 'Zone',
      name: 'GetToneCurveAmount',
      documentation: '',
      invocation: 'instance',
      declaration: 'Zone:GetToneCurveAmount() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 1070,
      kind: 'function',
      owner: 'Zone',
      name: 'GetToonShadingParams',
      documentation: '',
      invocation: 'instance',
      declaration: 'Zone:GetToonShadingParams() end',
      annotations: ['@return ToonShadingParams'],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 1073,
      kind: 'function',
      owner: 'Zone',
      name: 'GetBloomPlusEnabled',
      documentation: '',
      invocation: 'instance',
      declaration: 'Zone:GetBloomPlusEnabled() end',
      annotations: ['@return boolean'],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 1076,
      kind: 'function',
      owner: 'Zone',
      name: 'GetBloomThreshold',
      documentation: '',
      invocation: 'instance',
      declaration: 'Zone:GetBloomThreshold() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 1079,
      kind: 'function',
      owner: 'Zone',
      name: 'GetBloomWeight',
      documentation: '',
      invocation: 'instance',
      declaration: 'Zone:GetBloomWeight() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 1082,
      kind: 'function',
      owner: 'Zone',
      name: 'GetBloomPlusIntensity',
      documentation: '',
      invocation: 'instance',
      declaration: 'Zone:GetBloomPlusIntensity() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 1085,
      kind: 'function',
      owner: 'Zone',
      name: 'GetBloomMode',
      documentation: '',
      invocation: 'instance',
      declaration: 'Zone:GetBloomMode() end',
      annotations: ['@return BloomMode'],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 1088,
      kind: 'function',
      owner: 'Zone',
      name: 'GetBloomUEIntensity',
      documentation: '',
      invocation: 'instance',
      declaration: 'Zone:GetBloomUEIntensity() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 1091,
      kind: 'function',
      owner: 'Zone',
      name: 'GetBloomUEThreshold',
      documentation: '',
      invocation: 'instance',
      declaration: 'Zone:GetBloomUEThreshold() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 1094,
      kind: 'function',
      owner: 'Zone',
      name: 'GetBloomUESizeScale',
      documentation: '',
      invocation: 'instance',
      declaration: 'Zone:GetBloomUESizeScale() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 1098,
      kind: 'function',
      owner: 'Zone',
      name: 'GetBloomUESize',
      documentation: '',
      invocation: 'instance',
      declaration: 'Zone:GetBloomUESize(stage) end',
      annotations: ['@param stage integer', '@return number'],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 1102,
      kind: 'function',
      owner: 'Zone',
      name: 'GetBloomUETint',
      documentation: '',
      invocation: 'instance',
      declaration: 'Zone:GetBloomUETint(stage) end',
      annotations: ['@param stage integer', '@return Color'],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 1105,
      kind: 'function',
      owner: 'Zone',
      name: 'GetVolumetricFogEnabled',
      documentation: '',
      invocation: 'instance',
      declaration: 'Zone:GetVolumetricFogEnabled() end',
      annotations: ['@return boolean'],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 1108,
      kind: 'function',
      owner: 'Zone',
      name: 'GetVolumetricFogOverrideLightColors',
      documentation: '',
      invocation: 'instance',
      declaration: 'Zone:GetVolumetricFogOverrideLightColors() end',
      annotations: ['@return boolean'],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 1111,
      kind: 'function',
      owner: 'Zone',
      name: 'GetVolumetricFogDirectionalInscatteringColor',
      documentation: '',
      invocation: 'instance',
      declaration: 'Zone:GetVolumetricFogDirectionalInscatteringColor() end',
      annotations: ['@return Color'],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 1114,
      kind: 'function',
      owner: 'Zone',
      name: 'GetSkyLightVolumetricScatteringIntensity',
      documentation: '',
      invocation: 'instance',
      declaration: 'Zone:GetSkyLightVolumetricScatteringIntensity() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 1117,
      kind: 'function',
      owner: 'Zone',
      name: 'GetDepthFogDensity',
      documentation: '',
      invocation: 'instance',
      declaration: 'Zone:GetDepthFogDensity() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 1120,
      kind: 'function',
      owner: 'Zone',
      name: 'GetDepthFogStart',
      documentation: '',
      invocation: 'instance',
      declaration: 'Zone:GetDepthFogStart() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 1123,
      kind: 'function',
      owner: 'Zone',
      name: 'GetDepthFogEnd',
      documentation: '',
      invocation: 'instance',
      declaration: 'Zone:GetDepthFogEnd() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 1126,
      kind: 'function',
      owner: 'Zone',
      name: 'GetDepthFogEnable',
      documentation: '',
      invocation: 'instance',
      declaration: 'Zone:GetDepthFogEnable() end',
      annotations: ['@return boolean'],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 1129,
      kind: 'function',
      owner: 'Zone',
      name: 'GetHeightFogDensity',
      documentation: '',
      invocation: 'instance',
      declaration: 'Zone:GetHeightFogDensity() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 1132,
      kind: 'function',
      owner: 'Zone',
      name: 'GetHeightFogEnable',
      documentation: '',
      invocation: 'instance',
      declaration: 'Zone:GetHeightFogEnable() end',
      annotations: ['@return boolean'],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 1135,
      kind: 'function',
      owner: 'Zone',
      name: 'GetHeightFogFalloff',
      documentation: '',
      invocation: 'instance',
      declaration: 'Zone:GetHeightFogFalloff() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 1138,
      kind: 'function',
      owner: 'Zone',
      name: 'GetHeightFogHeight',
      documentation: '',
      invocation: 'instance',
      declaration: 'Zone:GetHeightFogHeight() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 1141,
      kind: 'function',
      owner: 'Zone',
      name: 'GetVolumetricFogDensity',
      documentation: '',
      invocation: 'instance',
      declaration: 'Zone:GetVolumetricFogDensity() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 1144,
      kind: 'function',
      owner: 'Zone',
      name: 'GetVolumetricFogHeight',
      documentation: '',
      invocation: 'instance',
      declaration: 'Zone:GetVolumetricFogHeight() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 1147,
      kind: 'function',
      owner: 'Zone',
      name: 'GetVolumetricFogHeightFalloff',
      documentation: '',
      invocation: 'instance',
      declaration: 'Zone:GetVolumetricFogHeightFalloff() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 1150,
      kind: 'function',
      owner: 'Zone',
      name: 'GetVolumetricFogScatteringColor',
      documentation: '',
      invocation: 'instance',
      declaration: 'Zone:GetVolumetricFogScatteringColor() end',
      annotations: ['@return Color'],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 1153,
      kind: 'function',
      owner: 'Zone',
      name: 'GetVolumetricFogAbsorptionColor',
      documentation: '',
      invocation: 'instance',
      declaration: 'Zone:GetVolumetricFogAbsorptionColor() end',
      annotations: ['@return Color'],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 1156,
      kind: 'function',
      owner: 'Zone',
      name: 'GetVolumetricFogAbsorptionIntensity',
      documentation: '',
      invocation: 'instance',
      declaration: 'Zone:GetVolumetricFogAbsorptionIntensity() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 1159,
      kind: 'function',
      owner: 'Zone',
      name: 'GetVolumetricFogPhaseG',
      documentation: '',
      invocation: 'instance',
      declaration: 'Zone:GetVolumetricFogPhaseG() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 1162,
      kind: 'function',
      owner: 'Zone',
      name: 'GetVolumetricFogViewDistance',
      documentation: '',
      invocation: 'instance',
      declaration: 'Zone:GetVolumetricFogViewDistance() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 1165,
      kind: 'function',
      owner: 'Zone',
      name: 'GetVolumetricFogStartDistance',
      documentation: '',
      invocation: 'instance',
      declaration: 'Zone:GetVolumetricFogStartDistance() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 1168,
      kind: 'function',
      owner: 'Zone',
      name: 'GetVolumetricFogMaxOpacity',
      documentation: '',
      invocation: 'instance',
      declaration: 'Zone:GetVolumetricFogMaxOpacity() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 1171,
      kind: 'function',
      owner: 'Zone',
      name: 'GetVolumetricFogShaftContrast',
      documentation: '',
      invocation: 'instance',
      declaration: 'Zone:GetVolumetricFogShaftContrast() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 1174,
      kind: 'function',
      owner: 'Zone',
      name: 'GetVolumetricFogShaftEdgeThreshold',
      documentation: '',
      invocation: 'instance',
      declaration: 'Zone:GetVolumetricFogShaftEdgeThreshold() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 1177,
      kind: 'function',
      owner: 'Zone',
      name: 'GetVolumetricFogShaftEdgeSoftness',
      documentation: '',
      invocation: 'instance',
      declaration: 'Zone:GetVolumetricFogShaftEdgeSoftness() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 1180,
      kind: 'function',
      owner: 'Zone',
      name: 'GetVolumetricFogShaftOcclusionThreshold',
      documentation: '',
      invocation: 'instance',
      declaration: 'Zone:GetVolumetricFogShaftOcclusionThreshold() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 1183,
      kind: 'function',
      owner: 'Zone',
      name: 'GetVolumetricFogShaftGroundFadeHeight',
      documentation: '',
      invocation: 'instance',
      declaration: 'Zone:GetVolumetricFogShaftGroundFadeHeight() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 1186,
      kind: 'function',
      owner: 'Zone',
      name: 'GetVolumetricFogShaftGroundFadeRange',
      documentation: '',
      invocation: 'instance',
      declaration: 'Zone:GetVolumetricFogShaftGroundFadeRange() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 1189,
      kind: 'function',
      owner: 'Zone',
      name: 'GetVolumetricFogShaftDistanceFadeLength',
      documentation: '',
      invocation: 'instance',
      declaration: 'Zone:GetVolumetricFogShaftDistanceFadeLength() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 1192,
      kind: 'function',
      owner: 'Zone',
      name: 'GetVolumetricFogShaftSurfaceFadeRange',
      documentation: '',
      invocation: 'instance',
      declaration: 'Zone:GetVolumetricFogShaftSurfaceFadeRange() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 1195,
      kind: 'function',
      owner: 'Zone',
      name: 'GetEnvSpecTexture',
      documentation: '',
      invocation: 'instance',
      declaration: 'Zone:GetEnvSpecTexture() end',
      annotations: ['@return Texture'],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 1198,
      kind: 'function',
      owner: 'Zone',
      name: 'GetEnvTextureDiffIntensity',
      documentation: '',
      invocation: 'instance',
      declaration: 'Zone:GetEnvTextureDiffIntensity() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 1201,
      kind: 'function',
      owner: 'Zone',
      name: 'GetEnvTextureSpecIntensity',
      documentation: '',
      invocation: 'instance',
      declaration: 'Zone:GetEnvTextureSpecIntensity() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 1204,
      kind: 'function',
      owner: 'Zone',
      name: 'GetEnvCubeAngle',
      documentation: '',
      invocation: 'instance',
      declaration: 'Zone:GetEnvCubeAngle() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 1207,
      kind: 'function',
      owner: 'Zone',
      name: 'GetEnvCubeFollowAngle',
      documentation: '',
      invocation: 'instance',
      declaration: 'Zone:GetEnvCubeFollowAngle() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 1210,
      kind: 'function',
      owner: 'Zone',
      name: 'GetFXAAEnabled',
      documentation: '',
      invocation: 'instance',
      declaration: 'Zone:GetFXAAEnabled() end',
      annotations: ['@return boolean'],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 1213,
      kind: 'function',
      owner: 'Zone',
      name: 'GetVignetteEnabled',
      documentation: '',
      invocation: 'instance',
      declaration: 'Zone:GetVignetteEnabled() end',
      annotations: ['@return boolean'],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 1216,
      kind: 'function',
      owner: 'Zone',
      name: 'GetVignetteIntensity',
      documentation: '',
      invocation: 'instance',
      declaration: 'Zone:GetVignetteIntensity() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 1219,
      kind: 'function',
      owner: 'Zone',
      name: 'GetVignetteTexture',
      documentation: '',
      invocation: 'instance',
      declaration: 'Zone:GetVignetteTexture() end',
      annotations: ['@return Texture'],
    },
    {
      source: '.emmylua/Zone.d.lua',
      line: 1223,
      kind: 'function',
      owner: 'Zone',
      name: 'IsInside',
      documentation: '',
      invocation: 'instance',
      declaration: 'Zone:IsInside(point) end',
      annotations: ['@param point Vector3', '@return boolean'],
    },
  ]
}
