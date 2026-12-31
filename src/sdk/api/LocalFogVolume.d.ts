/** @noSelf */
declare module 'maker/internal' {
  interface LocalFogVolume extends Omit<
    Component,
    | 'albedo'
    | 'emissive'
    | 'radialExtinction'
    | 'heightExtinction'
    | 'heightFalloff'
    | 'radialFalloff'
    | 'phaseG'
    | 'maxDrawDistance'
    | 'SetAlbedo'
    | 'GetAlbedo'
    | 'SetEmissive'
    | 'GetEmissive'
    | 'SetRadialExtinction'
    | 'GetRadialExtinction'
    | 'SetHeightExtinction'
    | 'GetHeightExtinction'
    | 'SetHeightFalloff'
    | 'GetHeightFalloff'
    | 'SetRadialFalloff'
    | 'GetRadialFalloff'
    | 'SetPhaseG'
    | 'GetPhaseG'
    | 'SetMaxDrawDistance'
    | 'GetMaxDrawDistance'
  > {
    albedo: Color
    emissive: Color
    radialExtinction: number
    heightExtinction: number
    heightFalloff: number
    radialFalloff: number
    phaseG: number
    maxDrawDistance: number
    SetAlbedo(albedo: Color): undefined
    GetAlbedo(): Color
    SetEmissive(emissive: Color): undefined
    GetEmissive(): Color
    SetRadialExtinction(extinction: number): undefined
    GetRadialExtinction(): number
    SetHeightExtinction(extinction: number): undefined
    GetHeightExtinction(): number
    SetHeightFalloff(falloff: number): undefined
    GetHeightFalloff(): number
    SetRadialFalloff(falloff: number): undefined
    GetRadialFalloff(): number
    SetPhaseG(phaseG: number): undefined
    GetPhaseG(): number
    SetMaxDrawDistance(distance: number): undefined
    GetMaxDrawDistance(): number
  }
  const LocalFogVolume: {}
}
