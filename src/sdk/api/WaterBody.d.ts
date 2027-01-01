/** @noSelf */
declare module 'maker/internal' {
  /** WaterSurfaceStatus enum values */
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
    SetHeight(height: number): LuaMultiReturn<[undefined]>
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
    SetHeight(height: number): LuaMultiReturn<[undefined]>
    SetWaveCount(count: number): LuaMultiReturn<[undefined]>
    SetSeed(seed: number): LuaMultiReturn<[undefined]>
    SetRandomness(randomness: number): LuaMultiReturn<[undefined]>
    SetMinWavelength(wavelength: number): LuaMultiReturn<[undefined]>
    SetMaxWavelength(wavelength: number): LuaMultiReturn<[undefined]>
    SetWavelengthFalloff(falloff: number): LuaMultiReturn<[undefined]>
    SetMinAmplitude(amplitude: number): LuaMultiReturn<[undefined]>
    SetMaxAmplitude(amplitude: number): LuaMultiReturn<[undefined]>
    SetAmplitudeFalloff(falloff: number): LuaMultiReturn<[undefined]>
    SetWindAngle(degrees: number): LuaMultiReturn<[undefined]>
    SetDirectionAngularSpread(degrees: number): LuaMultiReturn<[undefined]>
    SetSmallWaveSteepness(steepness: number): LuaMultiReturn<[undefined]>
    SetLargeWaveSteepness(steepness: number): LuaMultiReturn<[undefined]>
    SetSteepnessFalloff(falloff: number): LuaMultiReturn<[undefined]>
    SetWaveAttenuationDepth(depth: number): LuaMultiReturn<[undefined]>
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
    SetHeight(height: number): LuaMultiReturn<[undefined]>
    SetPatchLength(length: number): LuaMultiReturn<[undefined]>
    SetWindSpeed(speed: number): LuaMultiReturn<[undefined]>
    SetWindAngle(degrees: number): LuaMultiReturn<[undefined]>
    SetFetch(kilometers: number): LuaMultiReturn<[undefined]>
    SetSwell(ratio: number): LuaMultiReturn<[undefined]>
    SetEnergyScale(scale: number): LuaMultiReturn<[undefined]>
    SetChoppiness(choppiness: number): LuaMultiReturn<[undefined]>
    SetSeed(seed: number): LuaMultiReturn<[undefined]>
    SetRepeatPeriod(seconds: number): LuaMultiReturn<[undefined]>
    SetWaveAttenuationDepth(depth: number): LuaMultiReturn<[undefined]>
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
    SetBounds(minimum: Vector3, maximum: Vector3): LuaMultiReturn<[undefined]>
    GetBounds(): BoundingBox
    SetMaterialSlot(slot: number): LuaMultiReturn<[undefined]>
    GetMaterialSlot(): number
    SetPriority(priority: number): LuaMultiReturn<[undefined]>
    GetPriority(): number
    SetDensity(density: number): LuaMultiReturn<[undefined]>
    GetDensity(): number
    SetUnderwaterMaterial(material: Material): LuaMultiReturn<[undefined]>
    GetUnderwaterMaterial(): Material
    SetMediumEnabled(enable: boolean): LuaMultiReturn<[undefined]>
    IsMediumEnabled(): boolean
    SetMediumAbsorption(absorption: Vector3): LuaMultiReturn<[undefined]>
    GetMediumAbsorption(): Vector3
    SetMediumScattering(scattering: Vector3): LuaMultiReturn<[undefined]>
    GetMediumScattering(): Vector3
    SetMediumPhaseG(g: number): LuaMultiReturn<[undefined]>
    GetMediumPhaseG(): number
    SetCausticsMaterial(material: Material): LuaMultiReturn<[undefined]>
    GetCausticsMaterial(): Material
    SetCausticsExtent(extent: number): LuaMultiReturn<[undefined]>
    GetCausticsExtent(): number
    Contains(worldPosition: Vector3): boolean
    SampleSurface(worldPosition: Vector3, time: number): WaterSurfaceSample
    SetGroundViewMask(mask: number): LuaMultiReturn<[undefined]>
    GetGroundViewMask(): number
    SetGroundResolution(resolution: number): LuaMultiReturn<[undefined]>
    GetGroundResolution(): number
    CaptureGround(): LuaMultiReturn<[undefined]>
    SetGroundHeights(
      worldXZ: Rect,
      width: number,
      height: number,
      heights: ReadonlyArray<number>,
    ): LuaMultiReturn<[undefined]>
    ClearGround(): LuaMultiReturn<[undefined]>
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
