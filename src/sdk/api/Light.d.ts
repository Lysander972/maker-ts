/** @noSelf */
declare module 'maker/internal' {
  /** LightType enum values */
  type LightType = number
  const LIGHT_DIRECTIONAL: LightType
  const LIGHT_SPOT: LightType
  const LIGHT_POINT: LightType
  const LIGHT_RECT: LightType
  interface BiasParameters {
    constantBias: number
    slopeScaledBias: number
    normalOffset: number
  }
  const BiasParameters: {
    (constantBias: number, slopeScaledBias: number, normalOffset?: number): BiasParameters
    (): BiasParameters
    /** @noSelf */
    'new'(constantBias: number, slopeScaledBias: number, normalOffset?: number): BiasParameters
    /** @noSelf */
    'new'(): BiasParameters
  }
  interface CascadeParameters {
    fadeStart: number
    biasAutoAdjust: number
  }
  const CascadeParameters: {
    (
      split1: number,
      split2: number,
      split3: number,
      split4: number,
      fadeStart: number,
      biasAutoAdjust?: number,
    ): CascadeParameters
    (): CascadeParameters
    /** @noSelf */
    'new'(
      split1: number,
      split2: number,
      split3: number,
      split4: number,
      fadeStart: number,
      biasAutoAdjust?: number,
    ): CascadeParameters
    /** @noSelf */
    'new'(): CascadeParameters
  }
  interface FocusParameters {
    focus: boolean
    nonUniform: boolean
    autoSize: boolean
    quantize: number
    minView: number
  }
  const FocusParameters: {
    (
      focus: boolean,
      nonUniform: boolean,
      autoSize: boolean,
      quantize: number,
      minView: number,
    ): FocusParameters
    (): FocusParameters
    /** @noSelf */
    'new'(
      focus: boolean,
      nonUniform: boolean,
      autoSize: boolean,
      quantize: number,
      minView: number,
    ): FocusParameters
    /** @noSelf */
    'new'(): FocusParameters
  }
  interface Light extends Omit<
    Drawable,
    | 'lightType'
    | 'perVertex'
    | 'color'
    | 'temperature'
    | 'useTemperature'
    | 'perPixelAtmosphereTransmittance'
    | 'atmosphereSunDiskColorScale'
    | 'radius'
    | 'softRadius'
    | 'length'
    | 'sourceAngle'
    | 'sourceWidth'
    | 'sourceHeight'
    | 'barnDoorAngle'
    | 'barnDoorLength'
    | 'usePhysicalValues'
    | 'specularIntensity'
    | 'brightness'
    | 'range'
    | 'fov'
    | 'aspectRatio'
    | 'fadeDistance'
    | 'shadowFadeDistance'
    | 'shadowBias'
    | 'shadowCascade'
    | 'temporalShadows'
    | 'temporalShadowIntervals'
    | 'temporalShadowPadding'
    | 'temporalShadowBlend'
    | 'temporalShadowDynamicDirty'
    | 'affectVolumetricFog'
    | 'volumetricFogIntensity'
    | 'volumetricFogShadows'
    | 'shadowFocus'
    | 'shadowIntensity'
    | 'shadowResolution'
    | 'shadowNearFarRatio'
    | 'shadowMaxExtrusion'
    | 'rampTexture'
    | 'shapeTexture'
    | 'lightFunctionMaterial'
    | 'lightFunctionExtent'
    | 'lightFunctionResolution'
    | 'lightFunctionColored'
    | 'lightFunctionDisabledBrightness'
    | 'frustum'
    | 'numShadowSplits'
    | 'negative'
    | 'effectiveColor'
    | 'effectiveSpecularIntensity'
    | 'punctualLight'
    | 'innerConeAngle'
    | 'outerConeAngle'
    | 'SetLightType'
    | 'SetPerVertex'
    | 'SetColor'
    | 'SetTemperature'
    | 'SetUseTemperature'
    | 'SetPerPixelAtmosphereTransmittance'
    | 'SetAtmosphereSunDiskColorScale'
    | 'SetRadius'
    | 'SetSoftRadius'
    | 'SetLength'
    | 'SetSourceAngle'
    | 'SetSourceWidth'
    | 'SetSourceHeight'
    | 'SetBarnDoorAngle'
    | 'SetBarnDoorLength'
    | 'SetUsePhysicalValues'
    | 'SetSpecularIntensity'
    | 'SetBrightness'
    | 'SetRange'
    | 'SetFov'
    | 'SetAspectRatio'
    | 'SetFadeDistance'
    | 'SetShadowFadeDistance'
    | 'SetShadowBias'
    | 'SetShadowCascade'
    | 'SetTemporalShadows'
    | 'GetTemporalShadows'
    | 'SetTemporalShadowIntervals'
    | 'GetTemporalShadowIntervals'
    | 'SetTemporalShadowPadding'
    | 'GetTemporalShadowPadding'
    | 'SetTemporalShadowBlend'
    | 'GetTemporalShadowBlend'
    | 'SetTemporalShadowDynamicDirty'
    | 'GetTemporalShadowDynamicDirty'
    | 'SetTemporalShadowStaticMargin'
    | 'GetTemporalShadowStaticMargin'
    | 'InvalidateTemporalShadows'
    | 'SetAffectVolumetricFog'
    | 'GetAffectVolumetricFog'
    | 'SetVolumetricFogIntensity'
    | 'GetVolumetricFogIntensity'
    | 'SetVolumetricFogShadows'
    | 'GetVolumetricFogShadows'
    | 'SetShadowFocus'
    | 'SetShadowIntensity'
    | 'SetShadowResolution'
    | 'SetShadowNearFarRatio'
    | 'SetShadowMaxExtrusion'
    | 'SetRampTexture'
    | 'SetShapeTexture'
    | 'SetLightFunctionMaterial'
    | 'SetLightFunctionExtent'
    | 'SetLightFunctionResolution'
    | 'SetLightFunctionColored'
    | 'SetLightFunctionDisabledBrightness'
    | 'GetLightType'
    | 'GetPerVertex'
    | 'GetColor'
    | 'GetTemperature'
    | 'GetUseTemperature'
    | 'GetPerPixelAtmosphereTransmittance'
    | 'GetAtmosphereSunDiskColorScale'
    | 'GetRadius'
    | 'GetSoftRadius'
    | 'GetLength'
    | 'GetSourceAngle'
    | 'GetSourceWidth'
    | 'GetSourceHeight'
    | 'GetBarnDoorAngle'
    | 'GetBarnDoorLength'
    | 'GetUsePhysicalValues'
    | 'GetSpecularIntensity'
    | 'GetBrightness'
    | 'GetEffectiveColor'
    | 'GetColorFromTemperature'
    | 'GetEffectiveSpecularIntensity'
    | 'GetRange'
    | 'GetFov'
    | 'GetAspectRatio'
    | 'GetFadeDistance'
    | 'GetShadowFadeDistance'
    | 'GetShadowBias'
    | 'GetShadowCascade'
    | 'GetShadowFocus'
    | 'GetShadowIntensity'
    | 'GetShadowResolution'
    | 'GetShadowNearFarRatio'
    | 'GetShadowMaxExtrusion'
    | 'GetRampTexture'
    | 'GetShapeTexture'
    | 'GetLightFunctionMaterial'
    | 'GetLightFunctionExtent'
    | 'GetLightFunctionResolution'
    | 'GetLightFunctionColored'
    | 'GetLightFunctionDisabledBrightness'
    | 'GetFrustum'
    | 'GetNumShadowSplits'
    | 'IsNegative'
    | 'SetStatic'
    | 'SetPunctualLight'
    | 'GetPunctualLight'
    | 'SetInnerConeAngle'
    | 'SetOuterConeAngle'
    | 'GetInnerConeAngle'
    | 'GetOuterConeAngle'
  > {
    lightType: LightType
    perVertex: boolean
    color: Color
    temperature: number
    useTemperature: boolean
    perPixelAtmosphereTransmittance: boolean
    atmosphereSunDiskColorScale: Color
    radius: number
    softRadius: number
    length: number
    sourceAngle: number
    sourceWidth: number
    sourceHeight: number
    barnDoorAngle: number
    barnDoorLength: number
    usePhysicalValues: boolean
    specularIntensity: number
    brightness: number
    range: number
    /** Legacy full spotlight cone angle in degrees, derived from outerConeAngle. */
    fov: number
    aspectRatio: number
    fadeDistance: number
    shadowFadeDistance: number
    shadowBias: BiasParameters
    shadowCascade: CascadeParameters
    temporalShadows: boolean
    temporalShadowIntervals: Vector4
    temporalShadowPadding: number
    temporalShadowBlend: number
    temporalShadowDynamicDirty: boolean
    affectVolumetricFog: boolean
    volumetricFogIntensity: number
    volumetricFogShadows: boolean
    shadowFocus: FocusParameters
    shadowIntensity: number
    shadowResolution: number
    shadowNearFarRatio: number
    shadowMaxExtrusion: number
    rampTexture: Texture
    shapeTexture: Texture
    lightFunctionMaterial: Material
    lightFunctionExtent: number
    lightFunctionResolution: number
    lightFunctionColored: boolean
    lightFunctionDisabledBrightness: number
    frustum: Frustum
    numShadowSplits: number
    negative: boolean
    effectiveColor: Color
    effectiveSpecularIntensity: number
    punctualLight: boolean
    innerConeAngle: number
    outerConeAngle: number
    SetLightType(type: LightType): LuaMultiReturn<[undefined]>
    SetPerVertex(enable: boolean): LuaMultiReturn<[undefined]>
    SetColor(color: Color): LuaMultiReturn<[undefined]>
    SetTemperature(temperature: number): LuaMultiReturn<[undefined]>
    SetUseTemperature(enable: boolean): LuaMultiReturn<[undefined]>
    /** Enable per-pixel atmosphere sunlight for opaque deferred receivers; otherwise use ground transmittance. */
    SetPerPixelAtmosphereTransmittance(enable: boolean): LuaMultiReturn<[undefined]>
    /** Set the linear atmosphere disk radiance multiplier, independent of surface lighting. */
    SetAtmosphereSunDiskColorScale(color: Color): LuaMultiReturn<[undefined]>
    SetRadius(redius: number): LuaMultiReturn<[undefined]>
    SetSoftRadius(radius: number): LuaMultiReturn<[undefined]>
    SetLength(length: number): LuaMultiReturn<[undefined]>
    /** Set the directional source angular diameter in degrees [0, 20]. */
    SetSourceAngle(angle: number): LuaMultiReturn<[undefined]>
    SetSourceWidth(width: number): LuaMultiReturn<[undefined]>
    SetSourceHeight(height: number): LuaMultiReturn<[undefined]>
    SetBarnDoorAngle(angle: number): LuaMultiReturn<[undefined]>
    SetBarnDoorLength(length: number): LuaMultiReturn<[undefined]>
    SetUsePhysicalValues(enable: boolean): LuaMultiReturn<[undefined]>
    SetSpecularIntensity(intensity: number): LuaMultiReturn<[undefined]>
    SetBrightness(brightness: number): LuaMultiReturn<[undefined]>
    SetRange(range: number): LuaMultiReturn<[undefined]>
    /** Set legacy full spotlight field of view in degrees; the value is backed by the clustered-light outer cone. */
    SetFov(fov: number): LuaMultiReturn<[undefined]>
    SetAspectRatio(aspectRatio: number): LuaMultiReturn<[undefined]>
    SetFadeDistance(distance: number): LuaMultiReturn<[undefined]>
    SetShadowFadeDistance(distance: number): LuaMultiReturn<[undefined]>
    SetShadowBias(parameters: BiasParameters): LuaMultiReturn<[undefined]>
    SetShadowCascade(parameters: CascadeParameters): LuaMultiReturn<[undefined]>
    /** Enable directional temporal shadows; unsupported views keep ordinary PCF shadows. */
    SetTemporalShadows(enable: boolean): LuaMultiReturn<[undefined]>
    /** Return the current temporal shadows setting. */
    GetTemporalShadows(): boolean
    /** Set integer frame intervals in 1..64; the first cascade always updates each frame. */
    SetTemporalShadowIntervals(intervals: Vector4): LuaMultiReturn<[undefined]>
    /** Return the current temporal shadow intervals setting. */
    GetTemporalShadowIntervals(): Vector4
    /** Set far-cascade radius padding in 0..0.5; the default is 0.05. */
    SetTemporalShadowPadding(padding: number): LuaMultiReturn<[undefined]>
    /** Return the current temporal shadow padding setting. */
    GetTemporalShadowPadding(): number
    /** Set total relative cascade blend width in 0..0.2; zero disables blending. */
    SetTemporalShadowBlend(blend: number): LuaMultiReturn<[undefined]>
    /** Return the current temporal shadow blend setting. */
    GetTemporalShadowBlend(): number
    /** Enable budget-limited caster-change priority; disabled by default. */
    SetTemporalShadowDynamicDirty(enable: boolean): LuaMultiReturn<[undefined]>
    /** Return the current temporal shadow dynamic dirty setting. */
    GetTemporalShadowDynamicDirty(): boolean
    /** Set the extra receiver radius a static far-cascade source keeps for later FOV growth, as a fraction in 0..1; the default is 0, where every caster a cascade can draw is also inside its source window. */
    SetTemporalShadowStaticMargin(margin: number): LuaMultiReturn<[undefined]>
    /** Return the current static source receiver margin. */
    GetTemporalShadowStaticMargin(): number
    /** Force cached shadow invalidation at the next prepared view. */
    InvalidateTemporalShadows(): LuaMultiReturn<[undefined]>
    /** Set whether this light injects into volumetric fog (directional, point, spot and rect lights). Default true; has no effect unless the zone enables volumetric fog. */
    SetAffectVolumetricFog(enable: boolean): LuaMultiReturn<[undefined]>
    /** Return whether this light injects into volumetric fog. */
    GetAffectVolumetricFog(): boolean
    /** Set the volumetric fog in-scattering multiplier; the default is 1. */
    SetVolumetricFogIntensity(intensity: number): LuaMultiReturn<[undefined]>
    /** Return the volumetric fog in-scattering multiplier. */
    GetVolumetricFogIntensity(): number
    /** Set whether the light's shadow map occludes its volumetric fog contribution (light shafts); the default is true. */
    SetVolumetricFogShadows(enable: boolean): LuaMultiReturn<[undefined]>
    /** Return whether the light's shadow map occludes its volumetric fog contribution. */
    GetVolumetricFogShadows(): boolean
    SetShadowFocus(parameters: FocusParameters): LuaMultiReturn<[undefined]>
    SetShadowIntensity(intensity: number): LuaMultiReturn<[undefined]>
    SetShadowResolution(resolution: number): LuaMultiReturn<[undefined]>
    SetShadowNearFarRatio(nearFarRatio: number): LuaMultiReturn<[undefined]>
    SetShadowMaxExtrusion(extrusion: number): LuaMultiReturn<[undefined]>
    SetRampTexture(texture: Texture): LuaMultiReturn<[undefined]>
    SetShapeTexture(texture: Texture): LuaMultiReturn<[undefined]>
    /** Set the light function material (shader_type light_function); directional lights only, nil disables it. Modulates deferred lighting and volumetric fog; forward-lit surfaces are unaffected. */
    SetLightFunctionMaterial(material: Material): LuaMultiReturn<[undefined]>
    /** Set the side length in meters of the square area the light function map covers, centered on the camera. */
    SetLightFunctionExtent(extent: number): LuaMultiReturn<[undefined]>
    /** Set the light function map resolution in texels per side (64..4096). */
    SetLightFunctionResolution(resolution: number): LuaMultiReturn<[undefined]>
    /** Set whether the light function map keeps color (values above 1 allowed) instead of greyscale. */
    SetLightFunctionColored(colored: boolean): LuaMultiReturn<[undefined]>
    /** Set the multiplier applied outside the light function map (default 1: unchanged light). */
    SetLightFunctionDisabledBrightness(brightness: number): LuaMultiReturn<[undefined]>
    GetLightType(): LightType
    GetPerVertex(): boolean
    GetColor(): Color
    GetTemperature(): number
    GetUseTemperature(): boolean
    /** Return the per-pixel atmospheric sunlight option. */
    GetPerPixelAtmosphereTransmittance(): boolean
    /** Return the atmosphere disk radiance multiplier. */
    GetAtmosphereSunDiskColorScale(): Color
    GetRadius(): number
    GetSoftRadius(): number
    GetLength(): number
    /** Return the directional source angular diameter in degrees. */
    GetSourceAngle(): number
    GetSourceWidth(): number
    GetSourceHeight(): number
    GetBarnDoorAngle(): number
    GetBarnDoorLength(): number
    GetUsePhysicalValues(): boolean
    GetSpecularIntensity(): number
    GetBrightness(): number
    GetEffectiveColor(): Color
    GetColorFromTemperature(): Color
    GetEffectiveSpecularIntensity(): number
    GetRange(): number
    GetFov(): number
    GetAspectRatio(): number
    GetFadeDistance(): number
    GetShadowFadeDistance(): number
    GetShadowBias(): BiasParameters
    GetShadowCascade(): CascadeParameters
    GetShadowFocus(): FocusParameters
    GetShadowIntensity(): number
    GetShadowResolution(): number
    GetShadowNearFarRatio(): number
    GetShadowMaxExtrusion(): number
    GetRampTexture(): Texture
    GetShapeTexture(): Texture
    GetLightFunctionMaterial(): Material
    GetLightFunctionExtent(): number
    GetLightFunctionResolution(): number
    GetLightFunctionColored(): boolean
    GetLightFunctionDisabledBrightness(): number
    GetFrustum(): Frustum
    GetNumShadowSplits(): number
    IsNegative(): boolean
    SetStatic(flag: boolean): LuaMultiReturn<[undefined]>
    SetPunctualLight(f: boolean): LuaMultiReturn<[undefined]>
    GetPunctualLight(): boolean
    SetInnerConeAngle(angle: number): LuaMultiReturn<[undefined]>
    SetOuterConeAngle(angle: number): LuaMultiReturn<[undefined]>
    GetInnerConeAngle(): number
    GetOuterConeAngle(): number
  }
  const Light: {}
}
