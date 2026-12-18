import type { MakerApiEntry } from '../MakerApiFacts.ts'
// ---@meta
// --- Auto-generated from Core/Spline
// --- InterpolationMode enum values
// ---@alias InterpolationMode integer
// ---@type InterpolationMode
// ---@type InterpolationMode
// ---@type InterpolationMode
// ---@type InterpolationMode
// ---@class Spline
// ---@overload fun(mode: InterpolationMode): Spline
// ---@overload fun(rhs: Spline): Spline
// ---@overload fun(): Spline
// ---@field interpolationMode InterpolationMode
// ---@operator eq(Spline): boolean
// ---@overload fun(self: Spline, mode: InterpolationMode): Spline
// ---@overload fun(mode: InterpolationMode): Spline
// ---@overload fun(self: Spline, rhs: Spline): Spline
// ---@overload fun(rhs: Spline): Spline
// ---@return Spline
// ---@param f number
// ---@return Variant
// ---@param index integer
// ---@return Variant
// ---@param knot VariantInput
// ---@param param1 integer
// ---@return nil
// ---@param knot VariantInput
// ---@return nil
// ---@param knot VariantInput
// ---@param index integer
// ---@return nil
// ---@return nil
// ---@param index integer
// ---@return nil
// ---@return nil
export class SourceFacts {
  private constructor() {}
  public static readonly entries: readonly MakerApiEntry[] = [
    {
      source: '.emmylua/Spline.d.lua',
      line: 6,
      kind: 'alias',
      owner: '',
      name: 'InterpolationMode',
      documentation: 'InterpolationMode enum values',
      invocation: 'global',
      declaration: 'InterpolationMode integer',
      annotations: [],
    },
    {
      source: '.emmylua/Spline.d.lua',
      line: 9,
      kind: 'value',
      owner: '',
      name: 'BEZIER_CURVE',
      documentation: '',
      invocation: 'global',
      declaration: 'BEZIER_CURVE = BEZIER_CURVE',
      annotations: ['@type InterpolationMode'],
    },
    {
      source: '.emmylua/Spline.d.lua',
      line: 11,
      kind: 'value',
      owner: '',
      name: 'CATMULL_ROM_CURVE',
      documentation: '',
      invocation: 'global',
      declaration: 'CATMULL_ROM_CURVE = CATMULL_ROM_CURVE',
      annotations: ['@type InterpolationMode'],
    },
    {
      source: '.emmylua/Spline.d.lua',
      line: 13,
      kind: 'value',
      owner: '',
      name: 'LINEAR_CURVE',
      documentation: '',
      invocation: 'global',
      declaration: 'LINEAR_CURVE = LINEAR_CURVE',
      annotations: ['@type InterpolationMode'],
    },
    {
      source: '.emmylua/Spline.d.lua',
      line: 15,
      kind: 'value',
      owner: '',
      name: 'CATMULL_ROM_FULL_CURVE',
      documentation: '',
      invocation: 'global',
      declaration: 'CATMULL_ROM_FULL_CURVE = CATMULL_ROM_FULL_CURVE',
      annotations: ['@type InterpolationMode'],
    },
    {
      source: '.emmylua/Spline.d.lua',
      line: 17,
      kind: 'class',
      owner: '',
      name: 'Spline',
      documentation: '',
      invocation: 'global',
      declaration: 'Spline',
      annotations: [],
    },
    {
      source: '.emmylua/Spline.d.lua',
      line: 21,
      kind: 'field',
      owner: 'Spline',
      name: 'interpolationMode',
      documentation: '',
      invocation: 'instance',
      declaration: 'interpolationMode InterpolationMode',
      annotations: [],
    },
    {
      source: '.emmylua/Spline.d.lua',
      line: 22,
      kind: 'operator',
      owner: 'Spline',
      name: 'eq(Spline)',
      documentation: '',
      invocation: 'instance',
      declaration: 'eq(Spline): boolean',
      annotations: [],
    },
    {
      source: '.emmylua/Spline.d.lua',
      line: 23,
      kind: 'value',
      owner: '',
      name: 'Spline',
      documentation: '',
      invocation: 'global',
      declaration: 'Spline = {}',
      annotations: [
        '@overload fun(mode: InterpolationMode): Spline',
        '@overload fun(rhs: Spline): Spline',
        '@overload fun(): Spline',
      ],
    },
    {
      source: '.emmylua/Spline.d.lua',
      line: 30,
      kind: 'function',
      owner: 'Spline',
      name: 'new',
      documentation: '',
      invocation: 'static',
      declaration: 'Spline.new() end',
      annotations: [
        '@overload fun(self: Spline, mode: InterpolationMode): Spline',
        '@overload fun(mode: InterpolationMode): Spline',
        '@overload fun(self: Spline, rhs: Spline): Spline',
        '@overload fun(rhs: Spline): Spline',
        '@return Spline',
      ],
    },
    {
      source: '.emmylua/Spline.d.lua',
      line: 34,
      kind: 'function',
      owner: 'Spline',
      name: 'GetPoint',
      documentation: '',
      invocation: 'instance',
      declaration: 'Spline:GetPoint(f) end',
      annotations: ['@param f number', '@return Variant'],
    },
    {
      source: '.emmylua/Spline.d.lua',
      line: 38,
      kind: 'function',
      owner: 'Spline',
      name: 'GetKnot',
      documentation: '',
      invocation: 'instance',
      declaration: 'Spline:GetKnot(index) end',
      annotations: ['@param index integer', '@return Variant'],
    },
    {
      source: '.emmylua/Spline.d.lua',
      line: 43,
      kind: 'function',
      owner: 'Spline',
      name: 'SetKnot',
      documentation: '',
      invocation: 'instance',
      declaration: 'Spline:SetKnot(knot, param1) end',
      annotations: ['@param knot VariantInput', '@param param1 integer', '@return nil'],
    },
    {
      source: '.emmylua/Spline.d.lua',
      line: 47,
      kind: 'function',
      owner: 'Spline',
      name: 'AddKnot',
      documentation: '',
      invocation: 'instance',
      declaration: 'Spline:AddKnot(knot) end',
      annotations: ['@param knot VariantInput', '@return nil'],
    },
    {
      source: '.emmylua/Spline.d.lua',
      line: 52,
      kind: 'function',
      owner: 'Spline',
      name: 'AddKnot',
      documentation: '',
      invocation: 'instance',
      declaration: 'Spline:AddKnot(knot, index) end',
      annotations: ['@param knot VariantInput', '@param index integer', '@return nil'],
    },
    {
      source: '.emmylua/Spline.d.lua',
      line: 55,
      kind: 'function',
      owner: 'Spline',
      name: 'RemoveKnot',
      documentation: '',
      invocation: 'instance',
      declaration: 'Spline:RemoveKnot() end',
      annotations: ['@return nil'],
    },
    {
      source: '.emmylua/Spline.d.lua',
      line: 59,
      kind: 'function',
      owner: 'Spline',
      name: 'RemoveKnot',
      documentation: '',
      invocation: 'instance',
      declaration: 'Spline:RemoveKnot(index) end',
      annotations: ['@param index integer', '@return nil'],
    },
    {
      source: '.emmylua/Spline.d.lua',
      line: 62,
      kind: 'function',
      owner: 'Spline',
      name: 'Clear',
      documentation: '',
      invocation: 'instance',
      declaration: 'Spline:Clear() end',
      annotations: ['@return nil'],
    },
  ]
}
