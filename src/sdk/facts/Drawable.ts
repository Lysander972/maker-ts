import type { MakerApiEntry } from '../MakerApiFacts.ts'
// ---@meta
// --- Auto-generated from Graphics/Drawable
// ---@class Drawable : Component
// ---@field worldBoundingBox BoundingBox
// ---@field drawableFlags number -- unsigned char
// ---@field drawDistance number
// ---@field shadowDistance number
// ---@field lodBias number
// ---@field viewMask integer
// ---@field lightMask integer
// ---@field shadowMask integer
// ---@field zoneMask integer
// ---@field maxLights integer
// ---@field castShadows boolean
// ---@field outlineEnabled boolean
// ---@field outlineColor Color
// ---@field outlineThickness number
// ---@field outlineZBias number
// ---@field occluder boolean
// ---@field occludee boolean
// ---@field inView boolean
// ---@field zone Zone
// --- Set a shader parameter for this Drawable only.
// --- The name is case-sensitive and must match an instance uniform declared in the shader.
// ---@param value boolean|number|Vector2|Vector3|Vector4|Color|IntVector2|IntVector3
// ---@param name string
// ---@return nil
// --- Set multiple instance shader parameters; omitted parameters keep their values and invalid entries are skipped.
// ---@param values table<string, boolean|number|Vector2|Vector3|Vector4|Color|IntVector2|IntVector3>
// ---@return nil
// --- Return the explicitly set value, or an empty Variant if unset.
// ---@param name string
// ---@return Variant
// --- Remove one override, restoring the shader default.
// ---@param name string
// ---@return nil
// --- Remove all overrides, restoring shader defaults.
// ---@return nil
// ---@param distance number
// ---@return nil
// ---@param distance number
// ---@return nil
// ---@param bias number
// ---@return nil
// ---@param mask integer
// ---@return nil
// ---@param mask integer
// ---@return nil
// ---@param mask integer
// ---@return nil
// ---@param mask integer
// ---@return nil
// ---@param num integer
// ---@return nil
// ---@param enable boolean
// ---@return nil
// ---@param enable boolean
// ---@return nil
// ---@return boolean
// ---@param color Color
// ---@return nil
// ---@return Color
// ---@param thickness number
// ---@return nil
// ---@return number
// --- Push the outline depth zBias metres away from the camera; overlaps closer than that hide their outline.
// ---@param zBias number
// ---@return nil
// --- Return the outline depth push in metres.
// ---@return number
// ---@param enable boolean
// ---@return nil
// ---@param enable boolean
// ---@return nil
// ---@return nil
// --- Notify optional temporal shadows of procedural depth changes without forcing a redraw or scene query.
// ---@return nil
// ---@return BoundingBox
// ---@return BoundingBox
// ---@return number
// ---@return number
// ---@return number
// ---@return number
// ---@return integer
// ---@return integer
// ---@return integer
// ---@return integer
// ---@return integer
// ---@return boolean
// ---@return boolean
// ---@return boolean
// ---@return boolean
// ---@param param0 Camera
// ---@return boolean
// ---@return Zone
// -- Global variables
// ---@type integer
// ---@type integer
// ---@type integer
// ---@type integer
// ---@type integer
// ---@type integer
// ---@type integer
// ---@type integer
// ---@type integer
// ---@type integer
// ---@type integer
// ---@type integer
// ---@type integer
// ---@type integer
// ---@type number
export class SourceFacts {
  private constructor() {}
  public static readonly entries: readonly MakerApiEntry[] = [
    {
      source: '.emmylua/Drawable.d.lua',
      line: 5,
      kind: 'class',
      owner: '',
      name: 'Drawable',
      documentation: '',
      invocation: 'global',
      declaration: 'Drawable : Component',
      annotations: [],
    },
    {
      source: '.emmylua/Drawable.d.lua',
      line: 6,
      kind: 'field',
      owner: 'Drawable',
      name: 'worldBoundingBox',
      documentation: '',
      invocation: 'instance',
      declaration: 'worldBoundingBox BoundingBox',
      annotations: [],
    },
    {
      source: '.emmylua/Drawable.d.lua',
      line: 7,
      kind: 'field',
      owner: 'Drawable',
      name: 'drawableFlags',
      documentation: '',
      invocation: 'instance',
      declaration: 'drawableFlags number -- unsigned char',
      annotations: [],
    },
    {
      source: '.emmylua/Drawable.d.lua',
      line: 8,
      kind: 'field',
      owner: 'Drawable',
      name: 'drawDistance',
      documentation: '',
      invocation: 'instance',
      declaration: 'drawDistance number',
      annotations: [],
    },
    {
      source: '.emmylua/Drawable.d.lua',
      line: 9,
      kind: 'field',
      owner: 'Drawable',
      name: 'shadowDistance',
      documentation: '',
      invocation: 'instance',
      declaration: 'shadowDistance number',
      annotations: [],
    },
    {
      source: '.emmylua/Drawable.d.lua',
      line: 10,
      kind: 'field',
      owner: 'Drawable',
      name: 'lodBias',
      documentation: '',
      invocation: 'instance',
      declaration: 'lodBias number',
      annotations: [],
    },
    {
      source: '.emmylua/Drawable.d.lua',
      line: 11,
      kind: 'field',
      owner: 'Drawable',
      name: 'viewMask',
      documentation: '',
      invocation: 'instance',
      declaration: 'viewMask integer',
      annotations: [],
    },
    {
      source: '.emmylua/Drawable.d.lua',
      line: 12,
      kind: 'field',
      owner: 'Drawable',
      name: 'lightMask',
      documentation: '',
      invocation: 'instance',
      declaration: 'lightMask integer',
      annotations: [],
    },
    {
      source: '.emmylua/Drawable.d.lua',
      line: 13,
      kind: 'field',
      owner: 'Drawable',
      name: 'shadowMask',
      documentation: '',
      invocation: 'instance',
      declaration: 'shadowMask integer',
      annotations: [],
    },
    {
      source: '.emmylua/Drawable.d.lua',
      line: 14,
      kind: 'field',
      owner: 'Drawable',
      name: 'zoneMask',
      documentation: '',
      invocation: 'instance',
      declaration: 'zoneMask integer',
      annotations: [],
    },
    {
      source: '.emmylua/Drawable.d.lua',
      line: 15,
      kind: 'field',
      owner: 'Drawable',
      name: 'maxLights',
      documentation: '',
      invocation: 'instance',
      declaration: 'maxLights integer',
      annotations: [],
    },
    {
      source: '.emmylua/Drawable.d.lua',
      line: 16,
      kind: 'field',
      owner: 'Drawable',
      name: 'castShadows',
      documentation: '',
      invocation: 'instance',
      declaration: 'castShadows boolean',
      annotations: [],
    },
    {
      source: '.emmylua/Drawable.d.lua',
      line: 17,
      kind: 'field',
      owner: 'Drawable',
      name: 'outlineEnabled',
      documentation: '',
      invocation: 'instance',
      declaration: 'outlineEnabled boolean',
      annotations: [],
    },
    {
      source: '.emmylua/Drawable.d.lua',
      line: 18,
      kind: 'field',
      owner: 'Drawable',
      name: 'outlineColor',
      documentation: '',
      invocation: 'instance',
      declaration: 'outlineColor Color',
      annotations: [],
    },
    {
      source: '.emmylua/Drawable.d.lua',
      line: 19,
      kind: 'field',
      owner: 'Drawable',
      name: 'outlineThickness',
      documentation: '',
      invocation: 'instance',
      declaration: 'outlineThickness number',
      annotations: [],
    },
    {
      source: '.emmylua/Drawable.d.lua',
      line: 20,
      kind: 'field',
      owner: 'Drawable',
      name: 'outlineZBias',
      documentation: '',
      invocation: 'instance',
      declaration: 'outlineZBias number',
      annotations: [],
    },
    {
      source: '.emmylua/Drawable.d.lua',
      line: 21,
      kind: 'field',
      owner: 'Drawable',
      name: 'occluder',
      documentation: '',
      invocation: 'instance',
      declaration: 'occluder boolean',
      annotations: [],
    },
    {
      source: '.emmylua/Drawable.d.lua',
      line: 22,
      kind: 'field',
      owner: 'Drawable',
      name: 'occludee',
      documentation: '',
      invocation: 'instance',
      declaration: 'occludee boolean',
      annotations: [],
    },
    {
      source: '.emmylua/Drawable.d.lua',
      line: 23,
      kind: 'field',
      owner: 'Drawable',
      name: 'inView',
      documentation: '',
      invocation: 'instance',
      declaration: 'inView boolean',
      annotations: [],
    },
    {
      source: '.emmylua/Drawable.d.lua',
      line: 24,
      kind: 'field',
      owner: 'Drawable',
      name: 'zone',
      documentation: '',
      invocation: 'instance',
      declaration: 'zone Zone',
      annotations: [],
    },
    {
      source: '.emmylua/Drawable.d.lua',
      line: 25,
      kind: 'value',
      owner: '',
      name: 'Drawable',
      documentation: '',
      invocation: 'global',
      declaration: 'Drawable = {}',
      annotations: [],
    },
    {
      source: '.emmylua/Drawable.d.lua',
      line: 32,
      kind: 'function',
      owner: 'Drawable',
      name: 'SetInstanceShaderParameter',
      documentation:
        'Set a shader parameter for this Drawable only.\nThe name is case-sensitive and must match an instance uniform declared in the shader.',
      invocation: 'instance',
      declaration: 'Drawable:SetInstanceShaderParameter(name, value) end',
      annotations: [
        '@param value boolean|number|Vector2|Vector3|Vector4|Color|IntVector2|IntVector3',
        '@param name string',
        '@return nil',
      ],
    },
    {
      source: '.emmylua/Drawable.d.lua',
      line: 37,
      kind: 'function',
      owner: 'Drawable',
      name: 'SetInstanceShaderParameters',
      documentation:
        'Set multiple instance shader parameters; omitted parameters keep their values and invalid entries are skipped.',
      invocation: 'instance',
      declaration: 'Drawable:SetInstanceShaderParameters(values) end',
      annotations: [
        '@param values table<string, boolean|number|Vector2|Vector3|Vector4|Color|IntVector2|IntVector3>',
        '@return nil',
      ],
    },
    {
      source: '.emmylua/Drawable.d.lua',
      line: 42,
      kind: 'function',
      owner: 'Drawable',
      name: 'GetInstanceShaderParameter',
      documentation: 'Return the explicitly set value, or an empty Variant if unset.',
      invocation: 'instance',
      declaration: 'Drawable:GetInstanceShaderParameter(name) end',
      annotations: ['@param name string', '@return Variant'],
    },
    {
      source: '.emmylua/Drawable.d.lua',
      line: 47,
      kind: 'function',
      owner: 'Drawable',
      name: 'ClearInstanceShaderParameter',
      documentation: 'Remove one override, restoring the shader default.',
      invocation: 'instance',
      declaration: 'Drawable:ClearInstanceShaderParameter(name) end',
      annotations: ['@param name string', '@return nil'],
    },
    {
      source: '.emmylua/Drawable.d.lua',
      line: 51,
      kind: 'function',
      owner: 'Drawable',
      name: 'ClearInstanceShaderParameters',
      documentation: 'Remove all overrides, restoring shader defaults.',
      invocation: 'instance',
      declaration: 'Drawable:ClearInstanceShaderParameters() end',
      annotations: ['@return nil'],
    },
    {
      source: '.emmylua/Drawable.d.lua',
      line: 55,
      kind: 'function',
      owner: 'Drawable',
      name: 'SetDrawDistance',
      documentation: '',
      invocation: 'instance',
      declaration: 'Drawable:SetDrawDistance(distance) end',
      annotations: ['@param distance number', '@return nil'],
    },
    {
      source: '.emmylua/Drawable.d.lua',
      line: 59,
      kind: 'function',
      owner: 'Drawable',
      name: 'SetShadowDistance',
      documentation: '',
      invocation: 'instance',
      declaration: 'Drawable:SetShadowDistance(distance) end',
      annotations: ['@param distance number', '@return nil'],
    },
    {
      source: '.emmylua/Drawable.d.lua',
      line: 63,
      kind: 'function',
      owner: 'Drawable',
      name: 'SetLodBias',
      documentation: '',
      invocation: 'instance',
      declaration: 'Drawable:SetLodBias(bias) end',
      annotations: ['@param bias number', '@return nil'],
    },
    {
      source: '.emmylua/Drawable.d.lua',
      line: 67,
      kind: 'function',
      owner: 'Drawable',
      name: 'SetViewMask',
      documentation: '',
      invocation: 'instance',
      declaration: 'Drawable:SetViewMask(mask) end',
      annotations: ['@param mask integer', '@return nil'],
    },
    {
      source: '.emmylua/Drawable.d.lua',
      line: 71,
      kind: 'function',
      owner: 'Drawable',
      name: 'SetLightMask',
      documentation: '',
      invocation: 'instance',
      declaration: 'Drawable:SetLightMask(mask) end',
      annotations: ['@param mask integer', '@return nil'],
    },
    {
      source: '.emmylua/Drawable.d.lua',
      line: 75,
      kind: 'function',
      owner: 'Drawable',
      name: 'SetShadowMask',
      documentation: '',
      invocation: 'instance',
      declaration: 'Drawable:SetShadowMask(mask) end',
      annotations: ['@param mask integer', '@return nil'],
    },
    {
      source: '.emmylua/Drawable.d.lua',
      line: 79,
      kind: 'function',
      owner: 'Drawable',
      name: 'SetZoneMask',
      documentation: '',
      invocation: 'instance',
      declaration: 'Drawable:SetZoneMask(mask) end',
      annotations: ['@param mask integer', '@return nil'],
    },
    {
      source: '.emmylua/Drawable.d.lua',
      line: 83,
      kind: 'function',
      owner: 'Drawable',
      name: 'SetMaxLights',
      documentation: '',
      invocation: 'instance',
      declaration: 'Drawable:SetMaxLights(num) end',
      annotations: ['@param num integer', '@return nil'],
    },
    {
      source: '.emmylua/Drawable.d.lua',
      line: 87,
      kind: 'function',
      owner: 'Drawable',
      name: 'SetCastShadows',
      documentation: '',
      invocation: 'instance',
      declaration: 'Drawable:SetCastShadows(enable) end',
      annotations: ['@param enable boolean', '@return nil'],
    },
    {
      source: '.emmylua/Drawable.d.lua',
      line: 91,
      kind: 'function',
      owner: 'Drawable',
      name: 'SetOutlineEnabled',
      documentation: '',
      invocation: 'instance',
      declaration: 'Drawable:SetOutlineEnabled(enable) end',
      annotations: ['@param enable boolean', '@return nil'],
    },
    {
      source: '.emmylua/Drawable.d.lua',
      line: 94,
      kind: 'function',
      owner: 'Drawable',
      name: 'GetOutlineEnabled',
      documentation: '',
      invocation: 'instance',
      declaration: 'Drawable:GetOutlineEnabled() end',
      annotations: ['@return boolean'],
    },
    {
      source: '.emmylua/Drawable.d.lua',
      line: 98,
      kind: 'function',
      owner: 'Drawable',
      name: 'SetOutlineColor',
      documentation: '',
      invocation: 'instance',
      declaration: 'Drawable:SetOutlineColor(color) end',
      annotations: ['@param color Color', '@return nil'],
    },
    {
      source: '.emmylua/Drawable.d.lua',
      line: 101,
      kind: 'function',
      owner: 'Drawable',
      name: 'GetOutlineColor',
      documentation: '',
      invocation: 'instance',
      declaration: 'Drawable:GetOutlineColor() end',
      annotations: ['@return Color'],
    },
    {
      source: '.emmylua/Drawable.d.lua',
      line: 105,
      kind: 'function',
      owner: 'Drawable',
      name: 'SetOutlineThickness',
      documentation: '',
      invocation: 'instance',
      declaration: 'Drawable:SetOutlineThickness(thickness) end',
      annotations: ['@param thickness number', '@return nil'],
    },
    {
      source: '.emmylua/Drawable.d.lua',
      line: 108,
      kind: 'function',
      owner: 'Drawable',
      name: 'GetOutlineThickness',
      documentation: '',
      invocation: 'instance',
      declaration: 'Drawable:GetOutlineThickness() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/Drawable.d.lua',
      line: 113,
      kind: 'function',
      owner: 'Drawable',
      name: 'SetOutlineZBias',
      documentation:
        'Push the outline depth zBias metres away from the camera; overlaps closer than that hide their outline.',
      invocation: 'instance',
      declaration: 'Drawable:SetOutlineZBias(zBias) end',
      annotations: ['@param zBias number', '@return nil'],
    },
    {
      source: '.emmylua/Drawable.d.lua',
      line: 117,
      kind: 'function',
      owner: 'Drawable',
      name: 'GetOutlineZBias',
      documentation: 'Return the outline depth push in metres.',
      invocation: 'instance',
      declaration: 'Drawable:GetOutlineZBias() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/Drawable.d.lua',
      line: 121,
      kind: 'function',
      owner: 'Drawable',
      name: 'SetOccluder',
      documentation: '',
      invocation: 'instance',
      declaration: 'Drawable:SetOccluder(enable) end',
      annotations: ['@param enable boolean', '@return nil'],
    },
    {
      source: '.emmylua/Drawable.d.lua',
      line: 125,
      kind: 'function',
      owner: 'Drawable',
      name: 'SetOccludee',
      documentation: '',
      invocation: 'instance',
      declaration: 'Drawable:SetOccludee(enable) end',
      annotations: ['@param enable boolean', '@return nil'],
    },
    {
      source: '.emmylua/Drawable.d.lua',
      line: 128,
      kind: 'function',
      owner: 'Drawable',
      name: 'MarkForUpdate',
      documentation: '',
      invocation: 'instance',
      declaration: 'Drawable:MarkForUpdate() end',
      annotations: ['@return nil'],
    },
    {
      source: '.emmylua/Drawable.d.lua',
      line: 132,
      kind: 'function',
      owner: 'Drawable',
      name: 'MarkShadowContentDirty',
      documentation:
        'Notify optional temporal shadows of procedural depth changes without forcing a redraw or scene query.',
      invocation: 'instance',
      declaration: 'Drawable:MarkShadowContentDirty() end',
      annotations: ['@return nil'],
    },
    {
      source: '.emmylua/Drawable.d.lua',
      line: 135,
      kind: 'function',
      owner: 'Drawable',
      name: 'GetBoundingBox',
      documentation: '',
      invocation: 'instance',
      declaration: 'Drawable:GetBoundingBox() end',
      annotations: ['@return BoundingBox'],
    },
    {
      source: '.emmylua/Drawable.d.lua',
      line: 138,
      kind: 'function',
      owner: 'Drawable',
      name: 'GetWorldBoundingBox',
      documentation: '',
      invocation: 'instance',
      declaration: 'Drawable:GetWorldBoundingBox() end',
      annotations: ['@return BoundingBox'],
    },
    {
      source: '.emmylua/Drawable.d.lua',
      line: 141,
      kind: 'function',
      owner: 'Drawable',
      name: 'GetDrawableFlags',
      documentation: '',
      invocation: 'instance',
      declaration: 'Drawable:GetDrawableFlags() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/Drawable.d.lua',
      line: 144,
      kind: 'function',
      owner: 'Drawable',
      name: 'GetDrawDistance',
      documentation: '',
      invocation: 'instance',
      declaration: 'Drawable:GetDrawDistance() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/Drawable.d.lua',
      line: 147,
      kind: 'function',
      owner: 'Drawable',
      name: 'GetShadowDistance',
      documentation: '',
      invocation: 'instance',
      declaration: 'Drawable:GetShadowDistance() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/Drawable.d.lua',
      line: 150,
      kind: 'function',
      owner: 'Drawable',
      name: 'GetLodBias',
      documentation: '',
      invocation: 'instance',
      declaration: 'Drawable:GetLodBias() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/Drawable.d.lua',
      line: 153,
      kind: 'function',
      owner: 'Drawable',
      name: 'GetViewMask',
      documentation: '',
      invocation: 'instance',
      declaration: 'Drawable:GetViewMask() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/Drawable.d.lua',
      line: 156,
      kind: 'function',
      owner: 'Drawable',
      name: 'GetLightMask',
      documentation: '',
      invocation: 'instance',
      declaration: 'Drawable:GetLightMask() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/Drawable.d.lua',
      line: 159,
      kind: 'function',
      owner: 'Drawable',
      name: 'GetShadowMask',
      documentation: '',
      invocation: 'instance',
      declaration: 'Drawable:GetShadowMask() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/Drawable.d.lua',
      line: 162,
      kind: 'function',
      owner: 'Drawable',
      name: 'GetZoneMask',
      documentation: '',
      invocation: 'instance',
      declaration: 'Drawable:GetZoneMask() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/Drawable.d.lua',
      line: 165,
      kind: 'function',
      owner: 'Drawable',
      name: 'GetMaxLights',
      documentation: '',
      invocation: 'instance',
      declaration: 'Drawable:GetMaxLights() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/Drawable.d.lua',
      line: 168,
      kind: 'function',
      owner: 'Drawable',
      name: 'GetCastShadows',
      documentation: '',
      invocation: 'instance',
      declaration: 'Drawable:GetCastShadows() end',
      annotations: ['@return boolean'],
    },
    {
      source: '.emmylua/Drawable.d.lua',
      line: 171,
      kind: 'function',
      owner: 'Drawable',
      name: 'IsOccluder',
      documentation: '',
      invocation: 'instance',
      declaration: 'Drawable:IsOccluder() end',
      annotations: ['@return boolean'],
    },
    {
      source: '.emmylua/Drawable.d.lua',
      line: 174,
      kind: 'function',
      owner: 'Drawable',
      name: 'IsOccludee',
      documentation: '',
      invocation: 'instance',
      declaration: 'Drawable:IsOccludee() end',
      annotations: ['@return boolean'],
    },
    {
      source: '.emmylua/Drawable.d.lua',
      line: 177,
      kind: 'function',
      owner: 'Drawable',
      name: 'IsInView',
      documentation: '',
      invocation: 'instance',
      declaration: 'Drawable:IsInView() end',
      annotations: ['@return boolean'],
    },
    {
      source: '.emmylua/Drawable.d.lua',
      line: 181,
      kind: 'function',
      owner: 'Drawable',
      name: 'IsInView',
      documentation: '',
      invocation: 'instance',
      declaration: 'Drawable:IsInView(param0) end',
      annotations: ['@param param0 Camera', '@return boolean'],
    },
    {
      source: '.emmylua/Drawable.d.lua',
      line: 184,
      kind: 'function',
      owner: 'Drawable',
      name: 'GetZone',
      documentation: '',
      invocation: 'instance',
      declaration: 'Drawable:GetZone() end',
      annotations: ['@return Zone'],
    },
    {
      source: '.emmylua/Drawable.d.lua',
      line: 189,
      kind: 'value',
      owner: '',
      name: 'DRAWABLE_GEOMETRY',
      documentation: '',
      invocation: 'global',
      declaration: 'DRAWABLE_GEOMETRY = nil',
      annotations: ['@type integer'],
    },
    {
      source: '.emmylua/Drawable.d.lua',
      line: 191,
      kind: 'value',
      owner: '',
      name: 'DRAWABLE_STATICMESH',
      documentation: '',
      invocation: 'global',
      declaration: 'DRAWABLE_STATICMESH = nil',
      annotations: ['@type integer'],
    },
    {
      source: '.emmylua/Drawable.d.lua',
      line: 193,
      kind: 'value',
      owner: '',
      name: 'DRAWABLE_SKELETONMESH',
      documentation: '',
      invocation: 'global',
      declaration: 'DRAWABLE_SKELETONMESH = nil',
      annotations: ['@type integer'],
    },
    {
      source: '.emmylua/Drawable.d.lua',
      line: 195,
      kind: 'value',
      owner: '',
      name: 'DRAWABLE_TERRAIN',
      documentation: '',
      invocation: 'global',
      declaration: 'DRAWABLE_TERRAIN = nil',
      annotations: ['@type integer'],
    },
    {
      source: '.emmylua/Drawable.d.lua',
      line: 197,
      kind: 'value',
      owner: '',
      name: 'DRAWABLE_PARTICLE',
      documentation: '',
      invocation: 'global',
      declaration: 'DRAWABLE_PARTICLE = nil',
      annotations: ['@type integer'],
    },
    {
      source: '.emmylua/Drawable.d.lua',
      line: 199,
      kind: 'value',
      owner: '',
      name: 'DRAWABLE_LIGHT',
      documentation: '',
      invocation: 'global',
      declaration: 'DRAWABLE_LIGHT = nil',
      annotations: ['@type integer'],
    },
    {
      source: '.emmylua/Drawable.d.lua',
      line: 201,
      kind: 'value',
      owner: '',
      name: 'DRAWABLE_ZONE',
      documentation: '',
      invocation: 'global',
      declaration: 'DRAWABLE_ZONE = nil',
      annotations: ['@type integer'],
    },
    {
      source: '.emmylua/Drawable.d.lua',
      line: 203,
      kind: 'value',
      owner: '',
      name: 'DRAWABLE_GEOMETRY2D',
      documentation: '',
      invocation: 'global',
      declaration: 'DRAWABLE_GEOMETRY2D = nil',
      annotations: ['@type integer'],
    },
    {
      source: '.emmylua/Drawable.d.lua',
      line: 205,
      kind: 'value',
      owner: '',
      name: 'DRAWABLE_ANY',
      documentation: '',
      invocation: 'global',
      declaration: 'DRAWABLE_ANY = nil',
      annotations: ['@type integer'],
    },
    {
      source: '.emmylua/Drawable.d.lua',
      line: 207,
      kind: 'value',
      owner: '',
      name: 'DEFAULT_VIEWMASK',
      documentation: '',
      invocation: 'global',
      declaration: 'DEFAULT_VIEWMASK = nil',
      annotations: ['@type integer'],
    },
    {
      source: '.emmylua/Drawable.d.lua',
      line: 209,
      kind: 'value',
      owner: '',
      name: 'DEFAULT_LIGHTMASK',
      documentation: '',
      invocation: 'global',
      declaration: 'DEFAULT_LIGHTMASK = nil',
      annotations: ['@type integer'],
    },
    {
      source: '.emmylua/Drawable.d.lua',
      line: 211,
      kind: 'value',
      owner: '',
      name: 'DEFAULT_SHADOWMASK',
      documentation: '',
      invocation: 'global',
      declaration: 'DEFAULT_SHADOWMASK = nil',
      annotations: ['@type integer'],
    },
    {
      source: '.emmylua/Drawable.d.lua',
      line: 213,
      kind: 'value',
      owner: '',
      name: 'DEFAULT_ZONEMASK',
      documentation: '',
      invocation: 'global',
      declaration: 'DEFAULT_ZONEMASK = nil',
      annotations: ['@type integer'],
    },
    {
      source: '.emmylua/Drawable.d.lua',
      line: 215,
      kind: 'value',
      owner: '',
      name: 'MAX_VERTEX_LIGHTS',
      documentation: '',
      invocation: 'global',
      declaration: 'MAX_VERTEX_LIGHTS = nil',
      annotations: ['@type integer'],
    },
    {
      source: '.emmylua/Drawable.d.lua',
      line: 217,
      kind: 'value',
      owner: '',
      name: 'ANIMATION_LOD_BASESCALE',
      documentation: '',
      invocation: 'global',
      declaration: 'ANIMATION_LOD_BASESCALE = nil',
      annotations: ['@type number'],
    },
  ]
}
