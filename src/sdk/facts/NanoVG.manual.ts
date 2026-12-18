import type { MakerApiEntry } from '../MakerApiFacts.ts'
// ---@meta
// -- =============================================================================
// -- NanoVG Types (Manual Definitions)
// -- =============================================================================
// -- These types are referenced by NanoVG.pkg but defined in the nanovg library.
// --- NanoVG context wrapper (manages BGFX integration)
// --- Inherits from Object so it can be used with SubscribeToEvent
// ---@class NVGContextWrapper : Object
// --- Deprecated compat alias, use NVGContextWrapper.
// ---@alias NVGcontext NVGContextWrapper
// --- Get or create the global NanoVG context (lazy singleton, AI-friendly alias for nvgCreate).
// ---@return NVGContextWrapper
export class SourceFacts {
  private constructor() {}
  public static readonly entries: readonly MakerApiEntry[] = [
    {
      source: '.emmylua/NanoVG.manual.d.lua',
      line: 10,
      kind: 'class',
      owner: '',
      name: 'NVGContextWrapper',
      documentation:
        'NanoVG context wrapper (manages BGFX integration)\nInherits from Object so it can be used with SubscribeToEvent',
      invocation: 'global',
      declaration: 'NVGContextWrapper : Object',
      annotations: [],
    },
    {
      source: '.emmylua/NanoVG.manual.d.lua',
      line: 11,
      kind: 'value',
      owner: '',
      name: 'NVGContextWrapper',
      documentation: '',
      invocation: 'global',
      declaration: 'NVGContextWrapper = {}',
      annotations: [],
    },
    {
      source: '.emmylua/NanoVG.manual.d.lua',
      line: 14,
      kind: 'alias',
      owner: '',
      name: 'NVGcontext',
      documentation: 'Deprecated compat alias, use NVGContextWrapper.',
      invocation: 'global',
      declaration: 'NVGcontext NVGContextWrapper',
      annotations: [],
    },
    {
      source: '.emmylua/NanoVG.manual.d.lua',
      line: 18,
      kind: 'function',
      owner: '',
      name: 'GetNanoVGContext',
      documentation:
        'Get or create the global NanoVG context (lazy singleton, AI-friendly alias for nvgCreate).',
      invocation: 'global',
      declaration: 'GetNanoVGContext() end',
      annotations: ['@return NVGContextWrapper'],
    },
  ]
}
