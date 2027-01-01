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
    SetAlbedo(albedo: Color): LuaMultiReturn<[undefined]>
    GetAlbedo(): Color
    SetEmissive(emissive: Color): LuaMultiReturn<[undefined]>
    GetEmissive(): Color
    SetRadialExtinction(extinction: number): LuaMultiReturn<[undefined]>
    GetRadialExtinction(): number
    SetHeightExtinction(extinction: number): LuaMultiReturn<[undefined]>
    GetHeightExtinction(): number
    SetHeightFalloff(falloff: number): LuaMultiReturn<[undefined]>
    GetHeightFalloff(): number
    SetRadialFalloff(falloff: number): LuaMultiReturn<[undefined]>
    GetRadialFalloff(): number
    SetPhaseG(phaseG: number): LuaMultiReturn<[undefined]>
    GetPhaseG(): number
    SetMaxDrawDistance(distance: number): LuaMultiReturn<[undefined]>
    GetMaxDrawDistance(): number
  }
  const LocalFogVolume: {}
}
