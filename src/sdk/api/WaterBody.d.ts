/** @noSelf */
declare module 'maker/internal' {
  type WaterSurfaceStatus = number
  const WATER_SURFACE_NO_DOMAIN: WaterSurfaceStatus
  const WATER_SURFACE_UNSUPPORTED: WaterSurfaceStatus
  const WATER_SURFACE_INVALID: WaterSurfaceStatus
  const WATER_SURFACE_VALID: WaterSurfaceStatus
  interface WaterSurfaceSample {
    status: WaterSurfaceStatus
    queryPosition: Vector3
    time: number
    bodyID: number
    position: Vector3
    normal: Vector3
    immersionDepth: number
    velocity: Vector3
    hasVelocity: boolean
    density: number
    IsValid(): boolean
  }
  const WaterSurfaceSample: {
    (): WaterSurfaceSample
    /** @noSelf */
    'new'(): WaterSurfaceSample
  }
  interface WaterSurface extends Omit<Component, 'SampleSurface'> {
    SampleSurface(worldPosition: Vector3, time: number): WaterSurfaceSample
  }
  const WaterSurface: {}
  interface PlaneWaterSurface extends Omit<WaterSurface, 'SetHeight' | 'GetHeight'> {
    SetHeight(height: number): undefined
    GetHeight(): number
  }
  const PlaneWaterSurface: {}
  interface GerstnerWaterSurface extends Omit<
    WaterSurface,
    | 'SetHeight'
    | 'SetWaveCount'
    | 'SetSeed'
    | 'SetRandomness'
    | 'SetMinWavelength'
    | 'SetMaxWavelength'
    | 'SetWavelengthFalloff'
    | 'SetMinAmplitude'
    | 'SetMaxAmplitude'
    | 'SetAmplitudeFalloff'
    | 'SetWindAngle'
    | 'SetDirectionAngularSpread'
    | 'SetSmallWaveSteepness'
    | 'SetLargeWaveSteepness'
    | 'SetSteepnessFalloff'
    | 'SetWaveAttenuationDepth'
    | 'GetHeight'
    | 'GetWaveCount'
    | 'GetSeed'
    | 'GetRandomness'
    | 'GetMinWavelength'
    | 'GetMaxWavelength'
    | 'GetWavelengthFalloff'
    | 'GetMinAmplitude'
    | 'GetMaxAmplitude'
    | 'GetAmplitudeFalloff'
    | 'GetWindAngle'
    | 'GetDirectionAngularSpread'
    | 'GetSmallWaveSteepness'
    | 'GetLargeWaveSteepness'
    | 'GetSteepnessFalloff'
    | 'GetWaveAttenuationDepth'
    | 'GetMaxWaveHeight'
  > {
    SetHeight(height: number): undefined
    SetWaveCount(count: number): undefined
    SetSeed(seed: number): undefined
    SetRandomness(randomness: number): undefined
    SetMinWavelength(wavelength: number): undefined
    SetMaxWavelength(wavelength: number): undefined
    SetWavelengthFalloff(falloff: number): undefined
    SetMinAmplitude(amplitude: number): undefined
    SetMaxAmplitude(amplitude: number): undefined
    SetAmplitudeFalloff(falloff: number): undefined
    SetWindAngle(degrees: number): undefined
    SetDirectionAngularSpread(degrees: number): undefined
    SetSmallWaveSteepness(steepness: number): undefined
    SetLargeWaveSteepness(steepness: number): undefined
    SetSteepnessFalloff(falloff: number): undefined
    SetWaveAttenuationDepth(depth: number): undefined
    GetHeight(): number
    GetWaveCount(): number
    GetSeed(): number
    GetRandomness(): number
    GetMinWavelength(): number
    GetMaxWavelength(): number
    GetWavelengthFalloff(): number
    GetMinAmplitude(): number
    GetMaxAmplitude(): number
    GetAmplitudeFalloff(): number
    GetWindAngle(): number
    GetDirectionAngularSpread(): number
    GetSmallWaveSteepness(): number
    GetLargeWaveSteepness(): number
    GetSteepnessFalloff(): number
    GetWaveAttenuationDepth(): number
    GetMaxWaveHeight(): number
  }
  const GerstnerWaterSurface: {}
  interface FFTWaterSurface extends Omit<
    WaterSurface,
    | 'SetHeight'
    | 'SetPatchLength'
    | 'SetWindSpeed'
    | 'SetWindAngle'
    | 'SetFetch'
    | 'SetSwell'
    | 'SetEnergyScale'
    | 'SetChoppiness'
    | 'SetSeed'
    | 'SetRepeatPeriod'
    | 'SetWaveAttenuationDepth'
    | 'GetHeight'
    | 'GetPatchLength'
    | 'GetWindSpeed'
    | 'GetWindAngle'
    | 'GetFetch'
    | 'GetSwell'
    | 'GetEnergyScale'
    | 'GetChoppiness'
    | 'GetSeed'
    | 'GetRepeatPeriod'
    | 'GetWaveAttenuationDepth'
    | 'GetBandLength'
    | 'GetDisplacementBound'
    | 'GetDisplacement'
  > {
    SetHeight(height: number): undefined
    SetPatchLength(length: number): undefined
    SetWindSpeed(speed: number): undefined
    SetWindAngle(degrees: number): undefined
    SetFetch(kilometers: number): undefined
    SetSwell(ratio: number): undefined
    SetEnergyScale(scale: number): undefined
    SetChoppiness(choppiness: number): undefined
    SetSeed(seed: number): undefined
    SetRepeatPeriod(seconds: number): undefined
    SetWaveAttenuationDepth(depth: number): undefined
    GetHeight(): number
    GetPatchLength(): number
    GetWindSpeed(): number
    GetWindAngle(): number
    GetFetch(): number
    GetSwell(): number
    GetEnergyScale(): number
    GetChoppiness(): number
    GetSeed(): number
    GetRepeatPeriod(): number
    GetWaveAttenuationDepth(): number
    GetBandLength(band: number): number
    GetDisplacementBound(): number
    GetDisplacement(worldXZ: Vector2, time: number): Vector3
  }
  const FFTWaterSurface: {}
  interface WaterBody extends Omit<
    Component,
    | 'SetBounds'
    | 'GetBounds'
    | 'SetMaterialSlot'
    | 'GetMaterialSlot'
    | 'SetPriority'
    | 'GetPriority'
    | 'SetDensity'
    | 'GetDensity'
    | 'SetUnderwaterMaterial'
    | 'GetUnderwaterMaterial'
    | 'SetMediumEnabled'
    | 'IsMediumEnabled'
    | 'SetMediumAbsorption'
    | 'GetMediumAbsorption'
    | 'SetMediumScattering'
    | 'GetMediumScattering'
    | 'SetMediumPhaseG'
    | 'GetMediumPhaseG'
    | 'SetCausticsMaterial'
    | 'GetCausticsMaterial'
    | 'SetCausticsExtent'
    | 'GetCausticsExtent'
    | 'Contains'
    | 'SampleSurface'
    | 'SetGroundViewMask'
    | 'GetGroundViewMask'
    | 'SetGroundResolution'
    | 'GetGroundResolution'
    | 'CaptureGround'
    | 'SetGroundHeights'
    | 'ClearGround'
    | 'HasGround'
    | 'GetGroundHeight'
  > {
    SetBounds(minimum: Vector3, maximum: Vector3): undefined
    GetBounds(): BoundingBox
    SetMaterialSlot(slot: number): undefined
    GetMaterialSlot(): number
    SetPriority(priority: number): undefined
    GetPriority(): number
    SetDensity(density: number): undefined
    GetDensity(): number
    SetUnderwaterMaterial(material: Material): undefined
    GetUnderwaterMaterial(): Material
    SetMediumEnabled(enable: boolean): undefined
    IsMediumEnabled(): boolean
    SetMediumAbsorption(absorption: Vector3): undefined
    GetMediumAbsorption(): Vector3
    SetMediumScattering(scattering: Vector3): undefined
    GetMediumScattering(): Vector3
    SetMediumPhaseG(g: number): undefined
    GetMediumPhaseG(): number
    SetCausticsMaterial(material: Material): undefined
    GetCausticsMaterial(): Material
    SetCausticsExtent(extent: number): undefined
    GetCausticsExtent(): number
    Contains(worldPosition: Vector3): boolean
    SampleSurface(worldPosition: Vector3, time: number): WaterSurfaceSample
    SetGroundViewMask(mask: number): undefined
    GetGroundViewMask(): number
    SetGroundResolution(resolution: number): undefined
    GetGroundResolution(): number
    CaptureGround(): undefined
    SetGroundHeights(
      worldXZ: Rect,
      width: number,
      height: number,
      heights: ReadonlyArray<number>,
    ): undefined
    ClearGround(): undefined
    HasGround(): boolean
    GetGroundHeight(worldPosition: Vector3, height: number): boolean
  }
  const WaterBody: {}
  interface WaterWorld extends Omit<Component, 'GetTime' | 'SampleSurface' | 'SampleSurfaces'> {
    GetTime(): number
    SampleSurface(worldPosition: Vector3, time: number): WaterSurfaceSample
    SampleSurfaces(
      positions: ReadonlyArray<Vector3>,
      time: number,
    ): ReadonlyArray<WaterSurfaceSample>
  }
  const WaterWorld: {}
}
