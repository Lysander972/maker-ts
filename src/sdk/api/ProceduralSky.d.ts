/** @noSelf */
declare module 'maker/internal' {
  interface ProceduralSky extends Omit<
    Component,
    | 'skyTopColor'
    | 'skyHorizonColor'
    | 'skyCurve'
    | 'skyEnergy'
    | 'groundBottomColor'
    | 'groundHorizonColor'
    | 'groundCurve'
    | 'groundEnergy'
    | 'sunAngleMax'
    | 'sunCurve'
    | 'sunDiskSize'
    | 'sunEnergy'
    | 'exposure'
    | 'sunLight'
    | 'skybox'
    | 'material'
    | 'SetSkyTopColor'
    | 'SetSkyHorizonColor'
    | 'SetSkyCurve'
    | 'SetSkyEnergy'
    | 'SetGroundBottomColor'
    | 'SetGroundHorizonColor'
    | 'SetGroundCurve'
    | 'SetGroundEnergy'
    | 'SetSunAngleMax'
    | 'SetSunCurve'
    | 'SetSunDiskSize'
    | 'SetSunEnergy'
    | 'SetExposure'
    | 'SetSunLight'
    | 'GetSkyTopColor'
    | 'GetSkyHorizonColor'
    | 'GetSkyCurve'
    | 'GetSkyEnergy'
    | 'GetGroundBottomColor'
    | 'GetGroundHorizonColor'
    | 'GetGroundCurve'
    | 'GetGroundEnergy'
    | 'GetSunAngleMax'
    | 'GetSunCurve'
    | 'GetSunDiskSize'
    | 'GetSunEnergy'
    | 'GetExposure'
    | 'GetSunLight'
    | 'GetSkybox'
    | 'GetMaterial'
  > {
    skyTopColor: Color
    skyHorizonColor: Color
    skyCurve: number
    skyEnergy: number
    groundBottomColor: Color
    groundHorizonColor: Color
    groundCurve: number
    groundEnergy: number
    sunAngleMax: number
    sunCurve: number
    sunDiskSize: number
    sunEnergy: number
    exposure: number
    sunLight: Light
    skybox: Skybox
    material: Material
    /** @param color - Zenith color (sRGB) */
    SetSkyTopColor(color: Color): LuaMultiReturn<[undefined]>
    /** @param color - Sky color at the horizon (sRGB) */
    SetSkyHorizonColor(color: Color): LuaMultiReturn<[undefined]>
    /** @param curve - Horizon-to-top blend curve, > 0 (default 0.15) */
    SetSkyCurve(curve: number): LuaMultiReturn<[undefined]>
    /** @param energy - Multiplier of the sky colors (default 1) */
    SetSkyEnergy(energy: number): LuaMultiReturn<[undefined]>
    /** @param color - Color straight down (sRGB) */
    SetGroundBottomColor(color: Color): LuaMultiReturn<[undefined]>
    /** @param color - Ground color at the horizon (sRGB) */
    SetGroundHorizonColor(color: Color): LuaMultiReturn<[undefined]>
    /** @param curve - Horizon-to-bottom blend curve, > 0 (default 0.02) */
    SetGroundCurve(curve: number): LuaMultiReturn<[undefined]>
    /** @param energy - Multiplier of the ground colors (default 1) */
    SetGroundEnergy(energy: number): LuaMultiReturn<[undefined]>
    /** @param degrees - Angular radius where the sun glow ends (default 30) */
    SetSunAngleMax(degrees: number): LuaMultiReturn<[undefined]>
    /** @param curve - Sun glow falloff curve, > 0 (default 0.15) */
    SetSunCurve(curve: number): LuaMultiReturn<[undefined]>
    /** @param degrees - Apparent sun disc diameter (default 0.5) */
    SetSunDiskSize(degrees: number): LuaMultiReturn<[undefined]>
    /** @param energy - Sun radiance relative to the light's color * brightness (default 1) */
    SetSunEnergy(energy: number): LuaMultiReturn<[undefined]>
    /** @param exposure - Multiplier of the final sky color (default 1) */
    SetExposure(exposure: number): LuaMultiReturn<[undefined]>
    /**
     * Follow this directional light's direction, color and brightness as the sun; nil draws no sun.
     * @param light - Directional light
     */
    SetSunLight(light: Light | undefined): LuaMultiReturn<[undefined]>
    GetSkyTopColor(): Color
    GetSkyHorizonColor(): Color
    GetSkyCurve(): number
    GetSkyEnergy(): number
    GetGroundBottomColor(): Color
    GetGroundHorizonColor(): Color
    GetGroundCurve(): number
    GetGroundEnergy(): number
    GetSunAngleMax(): number
    GetSunCurve(): number
    GetSunDiskSize(): number
    GetSunEnergy(): number
    GetExposure(): number
    GetSunLight(): Light
    /** Skybox this component renders through. */
    GetSkybox(): Skybox
    /** Built-in sky material; tweak other uniforms here only if you know the shader. */
    GetMaterial(): Material
  }
  const ProceduralSky: {}
}
