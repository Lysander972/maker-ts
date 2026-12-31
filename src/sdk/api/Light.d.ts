/** @noSelf */
declare module 'maker/internal' {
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
    SetLightType(type: LightType): undefined
    SetPerVertex(enable: boolean): undefined
    SetColor(color: Color): undefined
    SetTemperature(temperature: number): undefined
    SetUseTemperature(enable: boolean): undefined
    SetPerPixelAtmosphereTransmittance(enable: boolean): undefined
    SetAtmosphereSunDiskColorScale(color: Color): undefined
    SetRadius(redius: number): undefined
    SetSoftRadius(radius: number): undefined
    SetLength(length: number): undefined
    SetSourceAngle(angle: number): undefined
    SetSourceWidth(width: number): undefined
    SetSourceHeight(height: number): undefined
    SetBarnDoorAngle(angle: number): undefined
    SetBarnDoorLength(length: number): undefined
    SetUsePhysicalValues(enable: boolean): undefined
    SetSpecularIntensity(intensity: number): undefined
    SetBrightness(brightness: number): undefined
    SetRange(range: number): undefined
    SetFov(fov: number): undefined
    SetAspectRatio(aspectRatio: number): undefined
    SetFadeDistance(distance: number): undefined
    SetShadowFadeDistance(distance: number): undefined
    SetShadowBias(parameters: BiasParameters): undefined
    SetShadowCascade(parameters: CascadeParameters): undefined
    SetTemporalShadows(enable: boolean): undefined
    GetTemporalShadows(): boolean
    SetTemporalShadowIntervals(intervals: Vector4): undefined
    GetTemporalShadowIntervals(): Vector4
    SetTemporalShadowPadding(padding: number): undefined
    GetTemporalShadowPadding(): number
    SetTemporalShadowBlend(blend: number): undefined
    GetTemporalShadowBlend(): number
    SetTemporalShadowDynamicDirty(enable: boolean): undefined
    GetTemporalShadowDynamicDirty(): boolean
    SetTemporalShadowStaticMargin(margin: number): undefined
    GetTemporalShadowStaticMargin(): number
    InvalidateTemporalShadows(): undefined
    SetAffectVolumetricFog(enable: boolean): undefined
    GetAffectVolumetricFog(): boolean
    SetVolumetricFogIntensity(intensity: number): undefined
    GetVolumetricFogIntensity(): number
    SetVolumetricFogShadows(enable: boolean): undefined
    GetVolumetricFogShadows(): boolean
    SetShadowFocus(parameters: FocusParameters): undefined
    SetShadowIntensity(intensity: number): undefined
    SetShadowResolution(resolution: number): undefined
    SetShadowNearFarRatio(nearFarRatio: number): undefined
    SetShadowMaxExtrusion(extrusion: number): undefined
    SetRampTexture(texture: Texture): undefined
    SetShapeTexture(texture: Texture): undefined
    SetLightFunctionMaterial(material: Material): undefined
    SetLightFunctionExtent(extent: number): undefined
    SetLightFunctionResolution(resolution: number): undefined
    SetLightFunctionColored(colored: boolean): undefined
    SetLightFunctionDisabledBrightness(brightness: number): undefined
    GetLightType(): LightType
    GetPerVertex(): boolean
    GetColor(): Color
    GetTemperature(): number
    GetUseTemperature(): boolean
    GetPerPixelAtmosphereTransmittance(): boolean
    GetAtmosphereSunDiskColorScale(): Color
    GetRadius(): number
    GetSoftRadius(): number
    GetLength(): number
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
    SetStatic(flag: boolean): undefined
    SetPunctualLight(f: boolean): undefined
    GetPunctualLight(): boolean
    SetInnerConeAngle(angle: number): undefined
    SetOuterConeAngle(angle: number): undefined
    GetInnerConeAngle(): number
    GetOuterConeAngle(): number
  }
  const Light: {}
}
