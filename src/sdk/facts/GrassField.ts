import type { MakerApiEntry } from '../MakerApiFacts.ts'
// ---@meta
// --- Auto-generated from Graphics/GrassField
// --- GrassPlantType enum values
// ---@alias GrassPlantType integer
// ---@type GrassPlantType
// --- Curved grass blades.
// ---@type GrassPlantType
// --- Thin stems carrying a flower head (a cupped fan of petals); three green petals make clover.
// ---@class GrassField : Drawable
// ---@field material Material
// ---@field density number
// ---@field plantType GrassPlantType
// ---@field petalCount integer
// ---@field flowerSize number
// ---@field flowerCup number
// ---@field bladeHeight Vector2
// ---@field bladeWidth Vector2
// ---@field lean number
// ---@field clumpSize number
// ---@field clumpHeightVariation number
// ---@field clumpPointing number
// ---@field viewDistance number
// ---@field lodDistance number
// ---@field farLodDistance number
// ---@field densityFalloffDistance number
// ---@field maxSlope number
// ---@field windDirection Vector2
// ---@field windStrength number
// ---@field windSpeed number
// ---@field gustSize number
// ---@field flutter number
// ---@field densityMap Texture2D
// ---@field densityChannel integer
// ---@field densityRange Vector2
// ---@field colorMap Texture2D
// ---@field controlMap Texture2D
// ---@field fieldSize Vector2
// ---@field interactionStrength number
// ---@field trampleRecoveryTime number
// ---@field trampleAreaSize number
// ---@field supported boolean
// --- Material drawing the blades; its technique must not have a shadow pass. nil restores the built-in material
// --- (Materials/GrassField.xml, or Materials/GrassFlowerField.xml for flower fields).
// ---@param material Material|nil Blade material
// ---@return nil
// ---@param density number Blades per square meter near the camera (default 200)
// ---@return nil
// --- Flowers use the stem settings of the blades (height, width, lean, wind) plus petalCount, flowerSize, flowerCup
// --- and the flower colors of the material. Several fields on one node make mixed meadows.
// ---@param type GrassPlantType What the field grows (default GRASS_PLANT_BLADE)
// ---@return nil
// ---@param count integer Petals per flower head, 3 .. 8 (default 5)
// ---@return nil
// ---@param radius number Flower head radius in meters, up to 0.25 (default 0.03)
// ---@return nil
// ---@param cup number Rise of the petal tips as a fraction of the head radius, 0 .. 0.5 (default 0.35)
// ---@return nil
// ---@param range Vector2 Blade height range in meters (default 0.35, 0.75)
// ---@return nil
// ---@param range Vector2 Blade root width range in meters (default 0.007, 0.014)
// ---@return nil
// ---@param lean number Rest lean, tip offset over blade height, 0..1 (default 0.5)
// ---@return nil
// ---@param size number Clump cell size in meters (default 0.8)
// ---@return nil
// ---@param variation number Height difference between clumps, 0..1 (default 0.35)
// ---@return nil
// ---@param pointing number How strongly blades lean away from their clump center, 0..1 (default 0.5)
// ---@return nil
// ---@param distance number Distance in meters where grass ends, fading over the last 15% (default 120)
// ---@return nil
// ---@param distance number Distance in meters up to which blades use the detailed curved mesh (default 18; x0.55 in the reduced quality tier)
// ---@return nil
// ---@param distance number Distance in meters beyond which blades are single triangles (default 40; in the reduced quality tier density also falls off faster beyond it)
// ---@return nil
// ---@param distance number Distance in meters after which density falls off and blades widen (default 5; x0.8 in the reduced quality tier)
// ---@return nil
// ---@param degrees number Terrain slope above which no grass grows (default 50)
// ---@return nil
// ---@param direction Vector2 Horizontal wind direction (x, z) (default 1, 0.3)
// ---@return nil
// ---@param strength number Average tip offset over blade height, 0 = no wind (default 0.35)
// ---@return nil
// ---@param speed number Speed of gusts traveling downwind in m/s (default 4)
// ---@return nil
// ---@param size number Typical gust size in meters (default 12)
// ---@return nil
// ---@param flutter number Per-blade flutter relative to the wind strength (default 0.4)
// ---@return nil
// --- Grass grows where the density map is high; a Terrain weight map works directly. The field reads the map back
// --- (asynchronously) to skip tiles where it grows nothing; painting into the map is picked up automatically.
// ---@param texture Texture2D|nil Density map covering the field, nil = everywhere
// ---@return nil
// ---@param channel integer Density map channel, 0 = R .. 3 = A (default 0)
// ---@return nil
// ---@param range Vector2 Density map values meaning no grass and full grass (default 0.2, 0.8)
// ---@return nil
// --- Blade roots take the color of this map, which blends the grass into the ground.
// ---@param texture Texture2D|nil Color map covering the field, nil = material colors only
// ---@return nil
// --- Varies the grass by area. R scales blade height (1 = bladeHeight range, 0 = no grass), G dries clumps out
// --- (0 = material dry share, 1 = every clump dry); B and A are reserved, keep them 0. Same layout as the density map.
// ---@param texture Texture2D|nil Control map covering the field, nil = uniform grass
// ---@return nil
// ---@param size Vector2 Size (x, z) of a flat field without Terrain, in node units (default 100, 100)
// ---@return nil
// --- Blades within radius of position bend away from it; update it every frame for moving characters.
// ---@param index integer Interactor slot 0 .. MAX_GRASS_INTERACTORS - 1
// ---@param position Vector3 World position, e.g. a character's feet
// ---@param radius number Radius in meters; 0 disables the slot
// ---@return nil
// --- Disable all interactors.
// ---@return nil
// ---@param strength number Tip offset over blade height at an interactor's center (default 1.4)
// ---@return nil
// --- Blades pressed by interactors stand up again over this time after the interactor left, leaving a trail.
// ---@param seconds number Recovery time in seconds, 0 = no trails (default 6)
// ---@return nil
// --- Trails are kept in a square area around the camera, 512 texels wide; larger areas give coarser trails.
// ---@param size number Side of the trail area in meters (default 64)
// ---@return nil
// ---@return Material
// ---@return number
// ---@return GrassPlantType
// ---@return integer
// ---@return number
// ---@return number
// ---@return Vector2
// ---@return Vector2
// ---@return number
// ---@return number
// ---@return number
// ---@return number
// ---@return number
// ---@return number
// ---@return number
// ---@return number
// ---@return number
// ---@return Vector2
// ---@return number
// ---@return number
// ---@return number
// ---@return number
// ---@return Texture2D
// ---@return integer
// ---@return Vector2
// ---@return Texture2D
// ---@return Texture2D
// ---@return Vector2
// ---@return number
// ---@return number
// ---@return number
// --- Whether this device can render grass (compute shaders and draw-indirect).
// ---@return boolean
// -- Global variables
// ---@type integer
export class SourceFacts {
  private constructor() {}
  public static readonly entries: readonly MakerApiEntry[] = [
    {
      source: '.emmylua/GrassField.d.lua',
      line: 6,
      kind: 'alias',
      owner: '',
      name: 'GrassPlantType',
      documentation: 'GrassPlantType enum values',
      invocation: 'global',
      declaration: 'GrassPlantType integer',
      annotations: [],
    },
    {
      source: '.emmylua/GrassField.d.lua',
      line: 10,
      kind: 'value',
      owner: '',
      name: 'GRASS_PLANT_BLADE',
      documentation: 'Curved grass blades.',
      invocation: 'global',
      declaration: 'GRASS_PLANT_BLADE = 0',
      annotations: ['@type GrassPlantType'],
    },
    {
      source: '.emmylua/GrassField.d.lua',
      line: 13,
      kind: 'value',
      owner: '',
      name: 'GRASS_PLANT_FLOWER',
      documentation:
        'Thin stems carrying a flower head (a cupped fan of petals); three green petals make clover.',
      invocation: 'global',
      declaration: 'GRASS_PLANT_FLOWER = GRASS_PLANT_FLOWER',
      annotations: ['@type GrassPlantType'],
    },
    {
      source: '.emmylua/GrassField.d.lua',
      line: 15,
      kind: 'class',
      owner: '',
      name: 'GrassField',
      documentation: '',
      invocation: 'global',
      declaration: 'GrassField : Drawable',
      annotations: [],
    },
    {
      source: '.emmylua/GrassField.d.lua',
      line: 16,
      kind: 'field',
      owner: 'GrassField',
      name: 'material',
      documentation: '',
      invocation: 'instance',
      declaration: 'material Material',
      annotations: [],
    },
    {
      source: '.emmylua/GrassField.d.lua',
      line: 17,
      kind: 'field',
      owner: 'GrassField',
      name: 'density',
      documentation: '',
      invocation: 'instance',
      declaration: 'density number',
      annotations: [],
    },
    {
      source: '.emmylua/GrassField.d.lua',
      line: 18,
      kind: 'field',
      owner: 'GrassField',
      name: 'plantType',
      documentation: '',
      invocation: 'instance',
      declaration: 'plantType GrassPlantType',
      annotations: [],
    },
    {
      source: '.emmylua/GrassField.d.lua',
      line: 19,
      kind: 'field',
      owner: 'GrassField',
      name: 'petalCount',
      documentation: '',
      invocation: 'instance',
      declaration: 'petalCount integer',
      annotations: [],
    },
    {
      source: '.emmylua/GrassField.d.lua',
      line: 20,
      kind: 'field',
      owner: 'GrassField',
      name: 'flowerSize',
      documentation: '',
      invocation: 'instance',
      declaration: 'flowerSize number',
      annotations: [],
    },
    {
      source: '.emmylua/GrassField.d.lua',
      line: 21,
      kind: 'field',
      owner: 'GrassField',
      name: 'flowerCup',
      documentation: '',
      invocation: 'instance',
      declaration: 'flowerCup number',
      annotations: [],
    },
    {
      source: '.emmylua/GrassField.d.lua',
      line: 22,
      kind: 'field',
      owner: 'GrassField',
      name: 'bladeHeight',
      documentation: '',
      invocation: 'instance',
      declaration: 'bladeHeight Vector2',
      annotations: [],
    },
    {
      source: '.emmylua/GrassField.d.lua',
      line: 23,
      kind: 'field',
      owner: 'GrassField',
      name: 'bladeWidth',
      documentation: '',
      invocation: 'instance',
      declaration: 'bladeWidth Vector2',
      annotations: [],
    },
    {
      source: '.emmylua/GrassField.d.lua',
      line: 24,
      kind: 'field',
      owner: 'GrassField',
      name: 'lean',
      documentation: '',
      invocation: 'instance',
      declaration: 'lean number',
      annotations: [],
    },
    {
      source: '.emmylua/GrassField.d.lua',
      line: 25,
      kind: 'field',
      owner: 'GrassField',
      name: 'clumpSize',
      documentation: '',
      invocation: 'instance',
      declaration: 'clumpSize number',
      annotations: [],
    },
    {
      source: '.emmylua/GrassField.d.lua',
      line: 26,
      kind: 'field',
      owner: 'GrassField',
      name: 'clumpHeightVariation',
      documentation: '',
      invocation: 'instance',
      declaration: 'clumpHeightVariation number',
      annotations: [],
    },
    {
      source: '.emmylua/GrassField.d.lua',
      line: 27,
      kind: 'field',
      owner: 'GrassField',
      name: 'clumpPointing',
      documentation: '',
      invocation: 'instance',
      declaration: 'clumpPointing number',
      annotations: [],
    },
    {
      source: '.emmylua/GrassField.d.lua',
      line: 28,
      kind: 'field',
      owner: 'GrassField',
      name: 'viewDistance',
      documentation: '',
      invocation: 'instance',
      declaration: 'viewDistance number',
      annotations: [],
    },
    {
      source: '.emmylua/GrassField.d.lua',
      line: 29,
      kind: 'field',
      owner: 'GrassField',
      name: 'lodDistance',
      documentation: '',
      invocation: 'instance',
      declaration: 'lodDistance number',
      annotations: [],
    },
    {
      source: '.emmylua/GrassField.d.lua',
      line: 30,
      kind: 'field',
      owner: 'GrassField',
      name: 'farLodDistance',
      documentation: '',
      invocation: 'instance',
      declaration: 'farLodDistance number',
      annotations: [],
    },
    {
      source: '.emmylua/GrassField.d.lua',
      line: 31,
      kind: 'field',
      owner: 'GrassField',
      name: 'densityFalloffDistance',
      documentation: '',
      invocation: 'instance',
      declaration: 'densityFalloffDistance number',
      annotations: [],
    },
    {
      source: '.emmylua/GrassField.d.lua',
      line: 32,
      kind: 'field',
      owner: 'GrassField',
      name: 'maxSlope',
      documentation: '',
      invocation: 'instance',
      declaration: 'maxSlope number',
      annotations: [],
    },
    {
      source: '.emmylua/GrassField.d.lua',
      line: 33,
      kind: 'field',
      owner: 'GrassField',
      name: 'windDirection',
      documentation: '',
      invocation: 'instance',
      declaration: 'windDirection Vector2',
      annotations: [],
    },
    {
      source: '.emmylua/GrassField.d.lua',
      line: 34,
      kind: 'field',
      owner: 'GrassField',
      name: 'windStrength',
      documentation: '',
      invocation: 'instance',
      declaration: 'windStrength number',
      annotations: [],
    },
    {
      source: '.emmylua/GrassField.d.lua',
      line: 35,
      kind: 'field',
      owner: 'GrassField',
      name: 'windSpeed',
      documentation: '',
      invocation: 'instance',
      declaration: 'windSpeed number',
      annotations: [],
    },
    {
      source: '.emmylua/GrassField.d.lua',
      line: 36,
      kind: 'field',
      owner: 'GrassField',
      name: 'gustSize',
      documentation: '',
      invocation: 'instance',
      declaration: 'gustSize number',
      annotations: [],
    },
    {
      source: '.emmylua/GrassField.d.lua',
      line: 37,
      kind: 'field',
      owner: 'GrassField',
      name: 'flutter',
      documentation: '',
      invocation: 'instance',
      declaration: 'flutter number',
      annotations: [],
    },
    {
      source: '.emmylua/GrassField.d.lua',
      line: 38,
      kind: 'field',
      owner: 'GrassField',
      name: 'densityMap',
      documentation: '',
      invocation: 'instance',
      declaration: 'densityMap Texture2D',
      annotations: [],
    },
    {
      source: '.emmylua/GrassField.d.lua',
      line: 39,
      kind: 'field',
      owner: 'GrassField',
      name: 'densityChannel',
      documentation: '',
      invocation: 'instance',
      declaration: 'densityChannel integer',
      annotations: [],
    },
    {
      source: '.emmylua/GrassField.d.lua',
      line: 40,
      kind: 'field',
      owner: 'GrassField',
      name: 'densityRange',
      documentation: '',
      invocation: 'instance',
      declaration: 'densityRange Vector2',
      annotations: [],
    },
    {
      source: '.emmylua/GrassField.d.lua',
      line: 41,
      kind: 'field',
      owner: 'GrassField',
      name: 'colorMap',
      documentation: '',
      invocation: 'instance',
      declaration: 'colorMap Texture2D',
      annotations: [],
    },
    {
      source: '.emmylua/GrassField.d.lua',
      line: 42,
      kind: 'field',
      owner: 'GrassField',
      name: 'controlMap',
      documentation: '',
      invocation: 'instance',
      declaration: 'controlMap Texture2D',
      annotations: [],
    },
    {
      source: '.emmylua/GrassField.d.lua',
      line: 43,
      kind: 'field',
      owner: 'GrassField',
      name: 'fieldSize',
      documentation: '',
      invocation: 'instance',
      declaration: 'fieldSize Vector2',
      annotations: [],
    },
    {
      source: '.emmylua/GrassField.d.lua',
      line: 44,
      kind: 'field',
      owner: 'GrassField',
      name: 'interactionStrength',
      documentation: '',
      invocation: 'instance',
      declaration: 'interactionStrength number',
      annotations: [],
    },
    {
      source: '.emmylua/GrassField.d.lua',
      line: 45,
      kind: 'field',
      owner: 'GrassField',
      name: 'trampleRecoveryTime',
      documentation: '',
      invocation: 'instance',
      declaration: 'trampleRecoveryTime number',
      annotations: [],
    },
    {
      source: '.emmylua/GrassField.d.lua',
      line: 46,
      kind: 'field',
      owner: 'GrassField',
      name: 'trampleAreaSize',
      documentation: '',
      invocation: 'instance',
      declaration: 'trampleAreaSize number',
      annotations: [],
    },
    {
      source: '.emmylua/GrassField.d.lua',
      line: 47,
      kind: 'field',
      owner: 'GrassField',
      name: 'supported',
      documentation: '',
      invocation: 'instance',
      declaration: 'supported boolean',
      annotations: [],
    },
    {
      source: '.emmylua/GrassField.d.lua',
      line: 48,
      kind: 'value',
      owner: '',
      name: 'GrassField',
      documentation: '',
      invocation: 'global',
      declaration: 'GrassField = {}',
      annotations: [],
    },
    {
      source: '.emmylua/GrassField.d.lua',
      line: 54,
      kind: 'function',
      owner: 'GrassField',
      name: 'SetMaterial',
      documentation:
        'Material drawing the blades; its technique must not have a shadow pass. nil restores the built-in material\n(Materials/GrassField.xml, or Materials/GrassFlowerField.xml for flower fields).',
      invocation: 'instance',
      declaration: 'GrassField:SetMaterial(material) end',
      annotations: ['@param material Material|nil Blade material', '@return nil'],
    },
    {
      source: '.emmylua/GrassField.d.lua',
      line: 58,
      kind: 'function',
      owner: 'GrassField',
      name: 'SetDensity',
      documentation: '',
      invocation: 'instance',
      declaration: 'GrassField:SetDensity(density) end',
      annotations: [
        '@param density number Blades per square meter near the camera (default 200)',
        '@return nil',
      ],
    },
    {
      source: '.emmylua/GrassField.d.lua',
      line: 64,
      kind: 'function',
      owner: 'GrassField',
      name: 'SetPlantType',
      documentation:
        'Flowers use the stem settings of the blades (height, width, lean, wind) plus petalCount, flowerSize, flowerCup\nand the flower colors of the material. Several fields on one node make mixed meadows.',
      invocation: 'instance',
      declaration: 'GrassField:SetPlantType(type) end',
      annotations: [
        '@param type GrassPlantType What the field grows (default GRASS_PLANT_BLADE)',
        '@return nil',
      ],
    },
    {
      source: '.emmylua/GrassField.d.lua',
      line: 68,
      kind: 'function',
      owner: 'GrassField',
      name: 'SetPetalCount',
      documentation: '',
      invocation: 'instance',
      declaration: 'GrassField:SetPetalCount(count) end',
      annotations: [
        '@param count integer Petals per flower head, 3 .. 8 (default 5)',
        '@return nil',
      ],
    },
    {
      source: '.emmylua/GrassField.d.lua',
      line: 72,
      kind: 'function',
      owner: 'GrassField',
      name: 'SetFlowerSize',
      documentation: '',
      invocation: 'instance',
      declaration: 'GrassField:SetFlowerSize(radius) end',
      annotations: [
        '@param radius number Flower head radius in meters, up to 0.25 (default 0.03)',
        '@return nil',
      ],
    },
    {
      source: '.emmylua/GrassField.d.lua',
      line: 76,
      kind: 'function',
      owner: 'GrassField',
      name: 'SetFlowerCup',
      documentation: '',
      invocation: 'instance',
      declaration: 'GrassField:SetFlowerCup(cup) end',
      annotations: [
        '@param cup number Rise of the petal tips as a fraction of the head radius, 0 .. 0.5 (default 0.35)',
        '@return nil',
      ],
    },
    {
      source: '.emmylua/GrassField.d.lua',
      line: 80,
      kind: 'function',
      owner: 'GrassField',
      name: 'SetBladeHeight',
      documentation: '',
      invocation: 'instance',
      declaration: 'GrassField:SetBladeHeight(range) end',
      annotations: [
        '@param range Vector2 Blade height range in meters (default 0.35, 0.75)',
        '@return nil',
      ],
    },
    {
      source: '.emmylua/GrassField.d.lua',
      line: 84,
      kind: 'function',
      owner: 'GrassField',
      name: 'SetBladeWidth',
      documentation: '',
      invocation: 'instance',
      declaration: 'GrassField:SetBladeWidth(range) end',
      annotations: [
        '@param range Vector2 Blade root width range in meters (default 0.007, 0.014)',
        '@return nil',
      ],
    },
    {
      source: '.emmylua/GrassField.d.lua',
      line: 88,
      kind: 'function',
      owner: 'GrassField',
      name: 'SetLean',
      documentation: '',
      invocation: 'instance',
      declaration: 'GrassField:SetLean(lean) end',
      annotations: [
        '@param lean number Rest lean, tip offset over blade height, 0..1 (default 0.5)',
        '@return nil',
      ],
    },
    {
      source: '.emmylua/GrassField.d.lua',
      line: 92,
      kind: 'function',
      owner: 'GrassField',
      name: 'SetClumpSize',
      documentation: '',
      invocation: 'instance',
      declaration: 'GrassField:SetClumpSize(size) end',
      annotations: ['@param size number Clump cell size in meters (default 0.8)', '@return nil'],
    },
    {
      source: '.emmylua/GrassField.d.lua',
      line: 96,
      kind: 'function',
      owner: 'GrassField',
      name: 'SetClumpHeightVariation',
      documentation: '',
      invocation: 'instance',
      declaration: 'GrassField:SetClumpHeightVariation(variation) end',
      annotations: [
        '@param variation number Height difference between clumps, 0..1 (default 0.35)',
        '@return nil',
      ],
    },
    {
      source: '.emmylua/GrassField.d.lua',
      line: 100,
      kind: 'function',
      owner: 'GrassField',
      name: 'SetClumpPointing',
      documentation: '',
      invocation: 'instance',
      declaration: 'GrassField:SetClumpPointing(pointing) end',
      annotations: [
        '@param pointing number How strongly blades lean away from their clump center, 0..1 (default 0.5)',
        '@return nil',
      ],
    },
    {
      source: '.emmylua/GrassField.d.lua',
      line: 104,
      kind: 'function',
      owner: 'GrassField',
      name: 'SetViewDistance',
      documentation: '',
      invocation: 'instance',
      declaration: 'GrassField:SetViewDistance(distance) end',
      annotations: [
        '@param distance number Distance in meters where grass ends, fading over the last 15% (default 120)',
        '@return nil',
      ],
    },
    {
      source: '.emmylua/GrassField.d.lua',
      line: 108,
      kind: 'function',
      owner: 'GrassField',
      name: 'SetLodDistance',
      documentation: '',
      invocation: 'instance',
      declaration: 'GrassField:SetLodDistance(distance) end',
      annotations: [
        '@param distance number Distance in meters up to which blades use the detailed curved mesh (default 18; x0.55 in the reduced quality tier)',
        '@return nil',
      ],
    },
    {
      source: '.emmylua/GrassField.d.lua',
      line: 112,
      kind: 'function',
      owner: 'GrassField',
      name: 'SetFarLodDistance',
      documentation: '',
      invocation: 'instance',
      declaration: 'GrassField:SetFarLodDistance(distance) end',
      annotations: [
        '@param distance number Distance in meters beyond which blades are single triangles (default 40; in the reduced quality tier density also falls off faster beyond it)',
        '@return nil',
      ],
    },
    {
      source: '.emmylua/GrassField.d.lua',
      line: 116,
      kind: 'function',
      owner: 'GrassField',
      name: 'SetDensityFalloffDistance',
      documentation: '',
      invocation: 'instance',
      declaration: 'GrassField:SetDensityFalloffDistance(distance) end',
      annotations: [
        '@param distance number Distance in meters after which density falls off and blades widen (default 5; x0.8 in the reduced quality tier)',
        '@return nil',
      ],
    },
    {
      source: '.emmylua/GrassField.d.lua',
      line: 120,
      kind: 'function',
      owner: 'GrassField',
      name: 'SetMaxSlope',
      documentation: '',
      invocation: 'instance',
      declaration: 'GrassField:SetMaxSlope(degrees) end',
      annotations: [
        '@param degrees number Terrain slope above which no grass grows (default 50)',
        '@return nil',
      ],
    },
    {
      source: '.emmylua/GrassField.d.lua',
      line: 124,
      kind: 'function',
      owner: 'GrassField',
      name: 'SetWindDirection',
      documentation: '',
      invocation: 'instance',
      declaration: 'GrassField:SetWindDirection(direction) end',
      annotations: [
        '@param direction Vector2 Horizontal wind direction (x, z) (default 1, 0.3)',
        '@return nil',
      ],
    },
    {
      source: '.emmylua/GrassField.d.lua',
      line: 128,
      kind: 'function',
      owner: 'GrassField',
      name: 'SetWindStrength',
      documentation: '',
      invocation: 'instance',
      declaration: 'GrassField:SetWindStrength(strength) end',
      annotations: [
        '@param strength number Average tip offset over blade height, 0 = no wind (default 0.35)',
        '@return nil',
      ],
    },
    {
      source: '.emmylua/GrassField.d.lua',
      line: 132,
      kind: 'function',
      owner: 'GrassField',
      name: 'SetWindSpeed',
      documentation: '',
      invocation: 'instance',
      declaration: 'GrassField:SetWindSpeed(speed) end',
      annotations: [
        '@param speed number Speed of gusts traveling downwind in m/s (default 4)',
        '@return nil',
      ],
    },
    {
      source: '.emmylua/GrassField.d.lua',
      line: 136,
      kind: 'function',
      owner: 'GrassField',
      name: 'SetGustSize',
      documentation: '',
      invocation: 'instance',
      declaration: 'GrassField:SetGustSize(size) end',
      annotations: ['@param size number Typical gust size in meters (default 12)', '@return nil'],
    },
    {
      source: '.emmylua/GrassField.d.lua',
      line: 140,
      kind: 'function',
      owner: 'GrassField',
      name: 'SetFlutter',
      documentation: '',
      invocation: 'instance',
      declaration: 'GrassField:SetFlutter(flutter) end',
      annotations: [
        '@param flutter number Per-blade flutter relative to the wind strength (default 0.4)',
        '@return nil',
      ],
    },
    {
      source: '.emmylua/GrassField.d.lua',
      line: 146,
      kind: 'function',
      owner: 'GrassField',
      name: 'SetDensityMap',
      documentation:
        'Grass grows where the density map is high; a Terrain weight map works directly. The field reads the map back\n(asynchronously) to skip tiles where it grows nothing; painting into the map is picked up automatically.',
      invocation: 'instance',
      declaration: 'GrassField:SetDensityMap(texture) end',
      annotations: [
        '@param texture Texture2D|nil Density map covering the field, nil = everywhere',
        '@return nil',
      ],
    },
    {
      source: '.emmylua/GrassField.d.lua',
      line: 150,
      kind: 'function',
      owner: 'GrassField',
      name: 'SetDensityChannel',
      documentation: '',
      invocation: 'instance',
      declaration: 'GrassField:SetDensityChannel(channel) end',
      annotations: [
        '@param channel integer Density map channel, 0 = R .. 3 = A (default 0)',
        '@return nil',
      ],
    },
    {
      source: '.emmylua/GrassField.d.lua',
      line: 154,
      kind: 'function',
      owner: 'GrassField',
      name: 'SetDensityRange',
      documentation: '',
      invocation: 'instance',
      declaration: 'GrassField:SetDensityRange(range) end',
      annotations: [
        '@param range Vector2 Density map values meaning no grass and full grass (default 0.2, 0.8)',
        '@return nil',
      ],
    },
    {
      source: '.emmylua/GrassField.d.lua',
      line: 159,
      kind: 'function',
      owner: 'GrassField',
      name: 'SetColorMap',
      documentation:
        'Blade roots take the color of this map, which blends the grass into the ground.',
      invocation: 'instance',
      declaration: 'GrassField:SetColorMap(texture) end',
      annotations: [
        '@param texture Texture2D|nil Color map covering the field, nil = material colors only',
        '@return nil',
      ],
    },
    {
      source: '.emmylua/GrassField.d.lua',
      line: 165,
      kind: 'function',
      owner: 'GrassField',
      name: 'SetControlMap',
      documentation:
        'Varies the grass by area. R scales blade height (1 = bladeHeight range, 0 = no grass), G dries clumps out\n(0 = material dry share, 1 = every clump dry); B and A are reserved, keep them 0. Same layout as the density map.',
      invocation: 'instance',
      declaration: 'GrassField:SetControlMap(texture) end',
      annotations: [
        '@param texture Texture2D|nil Control map covering the field, nil = uniform grass',
        '@return nil',
      ],
    },
    {
      source: '.emmylua/GrassField.d.lua',
      line: 169,
      kind: 'function',
      owner: 'GrassField',
      name: 'SetFieldSize',
      documentation: '',
      invocation: 'instance',
      declaration: 'GrassField:SetFieldSize(size) end',
      annotations: [
        '@param size Vector2 Size (x, z) of a flat field without Terrain, in node units (default 100, 100)',
        '@return nil',
      ],
    },
    {
      source: '.emmylua/GrassField.d.lua',
      line: 176,
      kind: 'function',
      owner: 'GrassField',
      name: 'SetInteractor',
      documentation:
        'Blades within radius of position bend away from it; update it every frame for moving characters.',
      invocation: 'instance',
      declaration: 'GrassField:SetInteractor(index, position, radius) end',
      annotations: [
        '@param index integer Interactor slot 0 .. MAX_GRASS_INTERACTORS - 1',
        "@param position Vector3 World position, e.g. a character's feet",
        '@param radius number Radius in meters; 0 disables the slot',
        '@return nil',
      ],
    },
    {
      source: '.emmylua/GrassField.d.lua',
      line: 180,
      kind: 'function',
      owner: 'GrassField',
      name: 'ClearInteractors',
      documentation: 'Disable all interactors.',
      invocation: 'instance',
      declaration: 'GrassField:ClearInteractors() end',
      annotations: ['@return nil'],
    },
    {
      source: '.emmylua/GrassField.d.lua',
      line: 184,
      kind: 'function',
      owner: 'GrassField',
      name: 'SetInteractionStrength',
      documentation: '',
      invocation: 'instance',
      declaration: 'GrassField:SetInteractionStrength(strength) end',
      annotations: [
        "@param strength number Tip offset over blade height at an interactor's center (default 1.4)",
        '@return nil',
      ],
    },
    {
      source: '.emmylua/GrassField.d.lua',
      line: 189,
      kind: 'function',
      owner: 'GrassField',
      name: 'SetTrampleRecoveryTime',
      documentation:
        'Blades pressed by interactors stand up again over this time after the interactor left, leaving a trail.',
      invocation: 'instance',
      declaration: 'GrassField:SetTrampleRecoveryTime(seconds) end',
      annotations: [
        '@param seconds number Recovery time in seconds, 0 = no trails (default 6)',
        '@return nil',
      ],
    },
    {
      source: '.emmylua/GrassField.d.lua',
      line: 194,
      kind: 'function',
      owner: 'GrassField',
      name: 'SetTrampleAreaSize',
      documentation:
        'Trails are kept in a square area around the camera, 512 texels wide; larger areas give coarser trails.',
      invocation: 'instance',
      declaration: 'GrassField:SetTrampleAreaSize(size) end',
      annotations: [
        '@param size number Side of the trail area in meters (default 64)',
        '@return nil',
      ],
    },
    {
      source: '.emmylua/GrassField.d.lua',
      line: 197,
      kind: 'function',
      owner: 'GrassField',
      name: 'GetMaterial',
      documentation: '',
      invocation: 'instance',
      declaration: 'GrassField:GetMaterial() end',
      annotations: ['@return Material'],
    },
    {
      source: '.emmylua/GrassField.d.lua',
      line: 200,
      kind: 'function',
      owner: 'GrassField',
      name: 'GetDensity',
      documentation: '',
      invocation: 'instance',
      declaration: 'GrassField:GetDensity() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/GrassField.d.lua',
      line: 203,
      kind: 'function',
      owner: 'GrassField',
      name: 'GetPlantType',
      documentation: '',
      invocation: 'instance',
      declaration: 'GrassField:GetPlantType() end',
      annotations: ['@return GrassPlantType'],
    },
    {
      source: '.emmylua/GrassField.d.lua',
      line: 206,
      kind: 'function',
      owner: 'GrassField',
      name: 'GetPetalCount',
      documentation: '',
      invocation: 'instance',
      declaration: 'GrassField:GetPetalCount() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/GrassField.d.lua',
      line: 209,
      kind: 'function',
      owner: 'GrassField',
      name: 'GetFlowerSize',
      documentation: '',
      invocation: 'instance',
      declaration: 'GrassField:GetFlowerSize() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/GrassField.d.lua',
      line: 212,
      kind: 'function',
      owner: 'GrassField',
      name: 'GetFlowerCup',
      documentation: '',
      invocation: 'instance',
      declaration: 'GrassField:GetFlowerCup() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/GrassField.d.lua',
      line: 215,
      kind: 'function',
      owner: 'GrassField',
      name: 'GetBladeHeight',
      documentation: '',
      invocation: 'instance',
      declaration: 'GrassField:GetBladeHeight() end',
      annotations: ['@return Vector2'],
    },
    {
      source: '.emmylua/GrassField.d.lua',
      line: 218,
      kind: 'function',
      owner: 'GrassField',
      name: 'GetBladeWidth',
      documentation: '',
      invocation: 'instance',
      declaration: 'GrassField:GetBladeWidth() end',
      annotations: ['@return Vector2'],
    },
    {
      source: '.emmylua/GrassField.d.lua',
      line: 221,
      kind: 'function',
      owner: 'GrassField',
      name: 'GetLean',
      documentation: '',
      invocation: 'instance',
      declaration: 'GrassField:GetLean() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/GrassField.d.lua',
      line: 224,
      kind: 'function',
      owner: 'GrassField',
      name: 'GetClumpSize',
      documentation: '',
      invocation: 'instance',
      declaration: 'GrassField:GetClumpSize() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/GrassField.d.lua',
      line: 227,
      kind: 'function',
      owner: 'GrassField',
      name: 'GetClumpHeightVariation',
      documentation: '',
      invocation: 'instance',
      declaration: 'GrassField:GetClumpHeightVariation() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/GrassField.d.lua',
      line: 230,
      kind: 'function',
      owner: 'GrassField',
      name: 'GetClumpPointing',
      documentation: '',
      invocation: 'instance',
      declaration: 'GrassField:GetClumpPointing() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/GrassField.d.lua',
      line: 233,
      kind: 'function',
      owner: 'GrassField',
      name: 'GetViewDistance',
      documentation: '',
      invocation: 'instance',
      declaration: 'GrassField:GetViewDistance() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/GrassField.d.lua',
      line: 236,
      kind: 'function',
      owner: 'GrassField',
      name: 'GetLodDistance',
      documentation: '',
      invocation: 'instance',
      declaration: 'GrassField:GetLodDistance() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/GrassField.d.lua',
      line: 239,
      kind: 'function',
      owner: 'GrassField',
      name: 'GetFarLodDistance',
      documentation: '',
      invocation: 'instance',
      declaration: 'GrassField:GetFarLodDistance() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/GrassField.d.lua',
      line: 242,
      kind: 'function',
      owner: 'GrassField',
      name: 'GetDensityFalloffDistance',
      documentation: '',
      invocation: 'instance',
      declaration: 'GrassField:GetDensityFalloffDistance() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/GrassField.d.lua',
      line: 245,
      kind: 'function',
      owner: 'GrassField',
      name: 'GetMaxSlope',
      documentation: '',
      invocation: 'instance',
      declaration: 'GrassField:GetMaxSlope() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/GrassField.d.lua',
      line: 248,
      kind: 'function',
      owner: 'GrassField',
      name: 'GetWindDirection',
      documentation: '',
      invocation: 'instance',
      declaration: 'GrassField:GetWindDirection() end',
      annotations: ['@return Vector2'],
    },
    {
      source: '.emmylua/GrassField.d.lua',
      line: 251,
      kind: 'function',
      owner: 'GrassField',
      name: 'GetWindStrength',
      documentation: '',
      invocation: 'instance',
      declaration: 'GrassField:GetWindStrength() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/GrassField.d.lua',
      line: 254,
      kind: 'function',
      owner: 'GrassField',
      name: 'GetWindSpeed',
      documentation: '',
      invocation: 'instance',
      declaration: 'GrassField:GetWindSpeed() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/GrassField.d.lua',
      line: 257,
      kind: 'function',
      owner: 'GrassField',
      name: 'GetGustSize',
      documentation: '',
      invocation: 'instance',
      declaration: 'GrassField:GetGustSize() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/GrassField.d.lua',
      line: 260,
      kind: 'function',
      owner: 'GrassField',
      name: 'GetFlutter',
      documentation: '',
      invocation: 'instance',
      declaration: 'GrassField:GetFlutter() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/GrassField.d.lua',
      line: 263,
      kind: 'function',
      owner: 'GrassField',
      name: 'GetDensityMap',
      documentation: '',
      invocation: 'instance',
      declaration: 'GrassField:GetDensityMap() end',
      annotations: ['@return Texture2D'],
    },
    {
      source: '.emmylua/GrassField.d.lua',
      line: 266,
      kind: 'function',
      owner: 'GrassField',
      name: 'GetDensityChannel',
      documentation: '',
      invocation: 'instance',
      declaration: 'GrassField:GetDensityChannel() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/GrassField.d.lua',
      line: 269,
      kind: 'function',
      owner: 'GrassField',
      name: 'GetDensityRange',
      documentation: '',
      invocation: 'instance',
      declaration: 'GrassField:GetDensityRange() end',
      annotations: ['@return Vector2'],
    },
    {
      source: '.emmylua/GrassField.d.lua',
      line: 272,
      kind: 'function',
      owner: 'GrassField',
      name: 'GetColorMap',
      documentation: '',
      invocation: 'instance',
      declaration: 'GrassField:GetColorMap() end',
      annotations: ['@return Texture2D'],
    },
    {
      source: '.emmylua/GrassField.d.lua',
      line: 275,
      kind: 'function',
      owner: 'GrassField',
      name: 'GetControlMap',
      documentation: '',
      invocation: 'instance',
      declaration: 'GrassField:GetControlMap() end',
      annotations: ['@return Texture2D'],
    },
    {
      source: '.emmylua/GrassField.d.lua',
      line: 278,
      kind: 'function',
      owner: 'GrassField',
      name: 'GetFieldSize',
      documentation: '',
      invocation: 'instance',
      declaration: 'GrassField:GetFieldSize() end',
      annotations: ['@return Vector2'],
    },
    {
      source: '.emmylua/GrassField.d.lua',
      line: 281,
      kind: 'function',
      owner: 'GrassField',
      name: 'GetInteractionStrength',
      documentation: '',
      invocation: 'instance',
      declaration: 'GrassField:GetInteractionStrength() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/GrassField.d.lua',
      line: 284,
      kind: 'function',
      owner: 'GrassField',
      name: 'GetTrampleRecoveryTime',
      documentation: '',
      invocation: 'instance',
      declaration: 'GrassField:GetTrampleRecoveryTime() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/GrassField.d.lua',
      line: 287,
      kind: 'function',
      owner: 'GrassField',
      name: 'GetTrampleAreaSize',
      documentation: '',
      invocation: 'instance',
      declaration: 'GrassField:GetTrampleAreaSize() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/GrassField.d.lua',
      line: 291,
      kind: 'function',
      owner: 'GrassField',
      name: 'IsSupported',
      documentation: 'Whether this device can render grass (compute shaders and draw-indirect).',
      invocation: 'instance',
      declaration: 'GrassField:IsSupported() end',
      annotations: ['@return boolean'],
    },
    {
      source: '.emmylua/GrassField.d.lua',
      line: 296,
      kind: 'value',
      owner: '',
      name: 'MAX_GRASS_INTERACTORS',
      documentation: '',
      invocation: 'global',
      declaration: 'MAX_GRASS_INTERACTORS = nil',
      annotations: ['@type integer'],
    },
  ]
}
