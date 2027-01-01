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
    SetPerPixelAtmosphereTransmittance(enable: boolean): LuaMultiReturn<[undefined]>
    SetAtmosphereSunDiskColorScale(color: Color): LuaMultiReturn<[undefined]>
    SetRadius(redius: number): LuaMultiReturn<[undefined]>
    SetSoftRadius(radius: number): LuaMultiReturn<[undefined]>
    SetLength(length: number): LuaMultiReturn<[undefined]>
    SetSourceAngle(angle: number): LuaMultiReturn<[undefined]>
    SetSourceWidth(width: number): LuaMultiReturn<[undefined]>
    SetSourceHeight(height: number): LuaMultiReturn<[undefined]>
    SetBarnDoorAngle(angle: number): LuaMultiReturn<[undefined]>
    SetBarnDoorLength(length: number): LuaMultiReturn<[undefined]>
    SetUsePhysicalValues(enable: boolean): LuaMultiReturn<[undefined]>
    SetSpecularIntensity(intensity: number): LuaMultiReturn<[undefined]>
    SetBrightness(brightness: number): LuaMultiReturn<[undefined]>
    SetRange(range: number): LuaMultiReturn<[undefined]>
    SetFov(fov: number): LuaMultiReturn<[undefined]>
    SetAspectRatio(aspectRatio: number): LuaMultiReturn<[undefined]>
    SetFadeDistance(distance: number): LuaMultiReturn<[undefined]>
    SetShadowFadeDistance(distance: number): LuaMultiReturn<[undefined]>
    SetShadowBias(parameters: BiasParameters): LuaMultiReturn<[undefined]>
    SetShadowCascade(parameters: CascadeParameters): LuaMultiReturn<[undefined]>
    SetTemporalShadows(enable: boolean): LuaMultiReturn<[undefined]>
    GetTemporalShadows(): boolean
    SetTemporalShadowIntervals(intervals: Vector4): LuaMultiReturn<[undefined]>
    GetTemporalShadowIntervals(): Vector4
    SetTemporalShadowPadding(padding: number): LuaMultiReturn<[undefined]>
    GetTemporalShadowPadding(): number
    SetTemporalShadowBlend(blend: number): LuaMultiReturn<[undefined]>
    GetTemporalShadowBlend(): number
    SetTemporalShadowDynamicDirty(enable: boolean): LuaMultiReturn<[undefined]>
    GetTemporalShadowDynamicDirty(): boolean
    SetTemporalShadowStaticMargin(margin: number): LuaMultiReturn<[undefined]>
    GetTemporalShadowStaticMargin(): number
    InvalidateTemporalShadows(): LuaMultiReturn<[undefined]>
    SetAffectVolumetricFog(enable: boolean): LuaMultiReturn<[undefined]>
    GetAffectVolumetricFog(): boolean
    SetVolumetricFogIntensity(intensity: number): LuaMultiReturn<[undefined]>
    GetVolumetricFogIntensity(): number
    SetVolumetricFogShadows(enable: boolean): LuaMultiReturn<[undefined]>
    GetVolumetricFogShadows(): boolean
    SetShadowFocus(parameters: FocusParameters): LuaMultiReturn<[undefined]>
    SetShadowIntensity(intensity: number): LuaMultiReturn<[undefined]>
    SetShadowResolution(resolution: number): LuaMultiReturn<[undefined]>
    SetShadowNearFarRatio(nearFarRatio: number): LuaMultiReturn<[undefined]>
    SetShadowMaxExtrusion(extrusion: number): LuaMultiReturn<[undefined]>
    SetRampTexture(texture: Texture): LuaMultiReturn<[undefined]>
    SetShapeTexture(texture: Texture): LuaMultiReturn<[undefined]>
    SetLightFunctionMaterial(material: Material): LuaMultiReturn<[undefined]>
    SetLightFunctionExtent(extent: number): LuaMultiReturn<[undefined]>
    SetLightFunctionResolution(resolution: number): LuaMultiReturn<[undefined]>
    SetLightFunctionColored(colored: boolean): LuaMultiReturn<[undefined]>
    SetLightFunctionDisabledBrightness(brightness: number): LuaMultiReturn<[undefined]>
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
