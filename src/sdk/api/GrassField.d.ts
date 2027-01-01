/** @noSelf */
declare module 'maker/internal' {
  /** GrassPlantType enum values */
  type GrassPlantType = number
  /** Curved grass blades. */
  const GRASS_PLANT_BLADE: GrassPlantType
  /** Thin stems carrying a flower head (a cupped fan of petals); three green petals make clover. */
  const GRASS_PLANT_FLOWER: GrassPlantType
  interface GrassField extends Omit<
    Drawable,
    | 'material'
    | 'density'
    | 'plantType'
    | 'petalCount'
    | 'flowerSize'
    | 'flowerCup'
    | 'bladeHeight'
    | 'bladeWidth'
    | 'lean'
    | 'clumpSize'
    | 'clumpHeightVariation'
    | 'clumpPointing'
    | 'viewDistance'
    | 'lodDistance'
    | 'farLodDistance'
    | 'densityFalloffDistance'
    | 'maxSlope'
    | 'windDirection'
    | 'windStrength'
    | 'windSpeed'
    | 'gustSize'
    | 'flutter'
    | 'densityMap'
    | 'densityChannel'
    | 'densityRange'
    | 'colorMap'
    | 'controlMap'
    | 'fieldSize'
    | 'interactionStrength'
    | 'trampleRecoveryTime'
    | 'trampleAreaSize'
    | 'supported'
    | 'SetMaterial'
    | 'SetDensity'
    | 'SetPlantType'
    | 'SetPetalCount'
    | 'SetFlowerSize'
    | 'SetFlowerCup'
    | 'SetBladeHeight'
    | 'SetBladeWidth'
    | 'SetLean'
    | 'SetClumpSize'
    | 'SetClumpHeightVariation'
    | 'SetClumpPointing'
    | 'SetViewDistance'
    | 'SetLodDistance'
    | 'SetFarLodDistance'
    | 'SetDensityFalloffDistance'
    | 'SetMaxSlope'
    | 'SetWindDirection'
    | 'SetWindStrength'
    | 'SetWindSpeed'
    | 'SetGustSize'
    | 'SetFlutter'
    | 'SetDensityMap'
    | 'SetDensityChannel'
    | 'SetDensityRange'
    | 'SetColorMap'
    | 'SetControlMap'
    | 'SetFieldSize'
    | 'SetInteractor'
    | 'ClearInteractors'
    | 'SetInteractionStrength'
    | 'SetTrampleRecoveryTime'
    | 'SetTrampleAreaSize'
    | 'GetMaterial'
    | 'GetDensity'
    | 'GetPlantType'
    | 'GetPetalCount'
    | 'GetFlowerSize'
    | 'GetFlowerCup'
    | 'GetBladeHeight'
    | 'GetBladeWidth'
    | 'GetLean'
    | 'GetClumpSize'
    | 'GetClumpHeightVariation'
    | 'GetClumpPointing'
    | 'GetViewDistance'
    | 'GetLodDistance'
    | 'GetFarLodDistance'
    | 'GetDensityFalloffDistance'
    | 'GetMaxSlope'
    | 'GetWindDirection'
    | 'GetWindStrength'
    | 'GetWindSpeed'
    | 'GetGustSize'
    | 'GetFlutter'
    | 'GetDensityMap'
    | 'GetDensityChannel'
    | 'GetDensityRange'
    | 'GetColorMap'
    | 'GetControlMap'
    | 'GetFieldSize'
    | 'GetInteractionStrength'
    | 'GetTrampleRecoveryTime'
    | 'GetTrampleAreaSize'
    | 'IsSupported'
  > {
    material: Material
    density: number
    plantType: GrassPlantType
    petalCount: number
    flowerSize: number
    flowerCup: number
    bladeHeight: Vector2
    bladeWidth: Vector2
    lean: number
    clumpSize: number
    clumpHeightVariation: number
    clumpPointing: number
    viewDistance: number
    lodDistance: number
    farLodDistance: number
    densityFalloffDistance: number
    maxSlope: number
    windDirection: Vector2
    windStrength: number
    windSpeed: number
    gustSize: number
    flutter: number
    densityMap: Texture2D
    densityChannel: number
    densityRange: Vector2
    colorMap: Texture2D
    controlMap: Texture2D
    fieldSize: Vector2
    interactionStrength: number
    trampleRecoveryTime: number
    trampleAreaSize: number
    supported: boolean
    /**
     * Material drawing the blades; its technique must not have a shadow pass. nil restores the built-in material
     * (Materials/GrassField.xml, or Materials/GrassFlowerField.xml for flower fields).
     * @param material - Blade material
     */
    SetMaterial(material: Material | undefined): LuaMultiReturn<[undefined]>
    /** @param density - Blades per square meter near the camera (default 200) */
    SetDensity(density: number): LuaMultiReturn<[undefined]>
    /**
     * Flowers use the stem settings of the blades (height, width, lean, wind) plus petalCount, flowerSize, flowerCup
     * and the flower colors of the material. Several fields on one node make mixed meadows.
     * @param type - What the field grows (default GRASS_PLANT_BLADE)
     */
    SetPlantType(type: GrassPlantType): LuaMultiReturn<[undefined]>
    /** @param count - Petals per flower head, 3 .. 8 (default 5) */
    SetPetalCount(count: number): LuaMultiReturn<[undefined]>
    /** @param radius - Flower head radius in meters, up to 0.25 (default 0.03) */
    SetFlowerSize(radius: number): LuaMultiReturn<[undefined]>
    /** @param cup - Rise of the petal tips as a fraction of the head radius, 0 .. 0.5 (default 0.35) */
    SetFlowerCup(cup: number): LuaMultiReturn<[undefined]>
    /** @param range - Blade height range in meters (default 0.35, 0.75) */
    SetBladeHeight(range: Vector2): LuaMultiReturn<[undefined]>
    /** @param range - Blade root width range in meters (default 0.007, 0.014) */
    SetBladeWidth(range: Vector2): LuaMultiReturn<[undefined]>
    /** @param lean - Rest lean, tip offset over blade height, 0..1 (default 0.5) */
    SetLean(lean: number): LuaMultiReturn<[undefined]>
    /** @param size - Clump cell size in meters (default 0.8) */
    SetClumpSize(size: number): LuaMultiReturn<[undefined]>
    /** @param variation - Height difference between clumps, 0..1 (default 0.35) */
    SetClumpHeightVariation(variation: number): LuaMultiReturn<[undefined]>
    /** @param pointing - How strongly blades lean away from their clump center, 0..1 (default 0.5) */
    SetClumpPointing(pointing: number): LuaMultiReturn<[undefined]>
    /** @param distance - Distance in meters where grass ends, fading over the last 15% (default 120) */
    SetViewDistance(distance: number): LuaMultiReturn<[undefined]>
    /** @param distance - Distance in meters up to which blades use the detailed curved mesh (default 18; x0.55 in the reduced quality tier) */
    SetLodDistance(distance: number): LuaMultiReturn<[undefined]>
    /** @param distance - Distance in meters beyond which blades are single triangles (default 40; in the reduced quality tier density also falls off faster beyond it) */
    SetFarLodDistance(distance: number): LuaMultiReturn<[undefined]>
    /** @param distance - Distance in meters after which density falls off and blades widen (default 5; x0.8 in the reduced quality tier) */
    SetDensityFalloffDistance(distance: number): LuaMultiReturn<[undefined]>
    /** @param degrees - Terrain slope above which no grass grows (default 50) */
    SetMaxSlope(degrees: number): LuaMultiReturn<[undefined]>
    /** @param direction - Horizontal wind direction (x, z) (default 1, 0.3) */
    SetWindDirection(direction: Vector2): LuaMultiReturn<[undefined]>
    /** @param strength - Average tip offset over blade height, 0 = no wind (default 0.35) */
    SetWindStrength(strength: number): LuaMultiReturn<[undefined]>
    /** @param speed - Speed of gusts traveling downwind in m/s (default 4) */
    SetWindSpeed(speed: number): LuaMultiReturn<[undefined]>
    /** @param size - Typical gust size in meters (default 12) */
    SetGustSize(size: number): LuaMultiReturn<[undefined]>
    /** @param flutter - Per-blade flutter relative to the wind strength (default 0.4) */
    SetFlutter(flutter: number): LuaMultiReturn<[undefined]>
    /**
     * Grass grows where the density map is high; a Terrain weight map works directly. The field reads the map back
     * (asynchronously) to skip tiles where it grows nothing; painting into the map is picked up automatically.
     * @param texture - Density map covering the field, nil = everywhere
     */
    SetDensityMap(texture: Texture2D | undefined): LuaMultiReturn<[undefined]>
    /** @param channel - Density map channel, 0 = R .. 3 = A (default 0) */
    SetDensityChannel(channel: number): LuaMultiReturn<[undefined]>
    /** @param range - Density map values meaning no grass and full grass (default 0.2, 0.8) */
    SetDensityRange(range: Vector2): LuaMultiReturn<[undefined]>
    /**
     * Blade roots take the color of this map, which blends the grass into the ground.
     * @param texture - Color map covering the field, nil = material colors only
     */
    SetColorMap(texture: Texture2D | undefined): LuaMultiReturn<[undefined]>
    /**
     * Varies the grass by area. R scales blade height (1 = bladeHeight range, 0 = no grass), G dries clumps out
     * (0 = material dry share, 1 = every clump dry); B and A are reserved, keep them 0. Same layout as the density map.
     * @param texture - Control map covering the field, nil = uniform grass
     */
    SetControlMap(texture: Texture2D | undefined): LuaMultiReturn<[undefined]>
    /** @param size - Size (x, z) of a flat field without Terrain, in node units (default 100, 100) */
    SetFieldSize(size: Vector2): LuaMultiReturn<[undefined]>
    /**
     * Blades within radius of position bend away from it; update it every frame for moving characters.
     * @param index - Interactor slot 0 .. MAX_GRASS_INTERACTORS - 1
     * @param position - World position, e.g. a character's feet
     * @param radius - Radius in meters; 0 disables the slot
     */
    SetInteractor(index: number, position: Vector3, radius: number): LuaMultiReturn<[undefined]>
    /** Disable all interactors. */
    ClearInteractors(): LuaMultiReturn<[undefined]>
    /** @param strength - Tip offset over blade height at an interactor's center (default 1.4) */
    SetInteractionStrength(strength: number): LuaMultiReturn<[undefined]>
    /**
     * Blades pressed by interactors stand up again over this time after the interactor left, leaving a trail.
     * @param seconds - Recovery time in seconds, 0 = no trails (default 6)
     */
    SetTrampleRecoveryTime(seconds: number): LuaMultiReturn<[undefined]>
    /**
     * Trails are kept in a square area around the camera, 512 texels wide; larger areas give coarser trails.
     * @param size - Side of the trail area in meters (default 64)
     */
    SetTrampleAreaSize(size: number): LuaMultiReturn<[undefined]>
    GetMaterial(): Material
    GetDensity(): number
    GetPlantType(): GrassPlantType
    GetPetalCount(): number
    GetFlowerSize(): number
    GetFlowerCup(): number
    GetBladeHeight(): Vector2
    GetBladeWidth(): Vector2
    GetLean(): number
    GetClumpSize(): number
    GetClumpHeightVariation(): number
    GetClumpPointing(): number
    GetViewDistance(): number
    GetLodDistance(): number
    GetFarLodDistance(): number
    GetDensityFalloffDistance(): number
    GetMaxSlope(): number
    GetWindDirection(): Vector2
    GetWindStrength(): number
    GetWindSpeed(): number
    GetGustSize(): number
    GetFlutter(): number
    GetDensityMap(): Texture2D
    GetDensityChannel(): number
    GetDensityRange(): Vector2
    GetColorMap(): Texture2D
    GetControlMap(): Texture2D
    GetFieldSize(): Vector2
    GetInteractionStrength(): number
    GetTrampleRecoveryTime(): number
    GetTrampleAreaSize(): number
    /** Whether this device can render grass (compute shaders and draw-indirect). */
    IsSupported(): boolean
  }
  const GrassField: {}
  const MAX_GRASS_INTERACTORS: number
}
