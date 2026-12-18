import type { MakerApiEntry } from '../MakerApiFacts.ts'
// ---@meta
// --- Auto-generated from Engine/DebugHud
// ---@class DebugHud : Object
// ---@field defaultStyle XMLFile
// ---@field statsText Text
// ---@field modeText Text
// ---@field profilerText Text
// ---@field mode integer
// ---@field profilerMaxDepth integer
// ---@field profilerInterval number
// ---@field useRendererStats boolean
// ---@return nil
// ---@param style XMLFile
// ---@return nil
// ---@param mode integer
// ---@return nil
// ---@param depth integer
// ---@return nil
// ---@param interval number
// ---@return nil
// ---@param enable boolean
// ---@return nil
// ---@param mode integer
// ---@return nil
// ---@return nil
// ---@return XMLFile
// ---@return Text
// ---@return Text
// ---@return Text
// ---@return integer
// ---@return integer
// ---@return number
// ---@return boolean
// ---@param label string
// ---@param stats VariantInput
// ---@return nil
// ---@param label string
// ---@param stats string
// ---@return nil
// ---@param label string
// ---@return boolean
// ---@return nil
// -- Global functions
// ---@return DebugHud
// -- Global variables
// ---@type integer
// ---@type integer
// ---@type integer
// ---@type integer
// ---@type integer
// ---@type integer
// ---@type integer
// ---@type DebugHud
export class SourceFacts {
  private constructor() {}
  public static readonly entries: readonly MakerApiEntry[] = [
    {
      source: '.emmylua/DebugHud.d.lua',
      line: 5,
      kind: 'class',
      owner: '',
      name: 'DebugHud',
      documentation: '',
      invocation: 'global',
      declaration: 'DebugHud : Object',
      annotations: [],
    },
    {
      source: '.emmylua/DebugHud.d.lua',
      line: 6,
      kind: 'field',
      owner: 'DebugHud',
      name: 'defaultStyle',
      documentation: '',
      invocation: 'instance',
      declaration: 'defaultStyle XMLFile',
      annotations: [],
    },
    {
      source: '.emmylua/DebugHud.d.lua',
      line: 7,
      kind: 'field',
      owner: 'DebugHud',
      name: 'statsText',
      documentation: '',
      invocation: 'instance',
      declaration: 'statsText Text',
      annotations: [],
    },
    {
      source: '.emmylua/DebugHud.d.lua',
      line: 8,
      kind: 'field',
      owner: 'DebugHud',
      name: 'modeText',
      documentation: '',
      invocation: 'instance',
      declaration: 'modeText Text',
      annotations: [],
    },
    {
      source: '.emmylua/DebugHud.d.lua',
      line: 9,
      kind: 'field',
      owner: 'DebugHud',
      name: 'profilerText',
      documentation: '',
      invocation: 'instance',
      declaration: 'profilerText Text',
      annotations: [],
    },
    {
      source: '.emmylua/DebugHud.d.lua',
      line: 10,
      kind: 'field',
      owner: 'DebugHud',
      name: 'mode',
      documentation: '',
      invocation: 'instance',
      declaration: 'mode integer',
      annotations: [],
    },
    {
      source: '.emmylua/DebugHud.d.lua',
      line: 11,
      kind: 'field',
      owner: 'DebugHud',
      name: 'profilerMaxDepth',
      documentation: '',
      invocation: 'instance',
      declaration: 'profilerMaxDepth integer',
      annotations: [],
    },
    {
      source: '.emmylua/DebugHud.d.lua',
      line: 12,
      kind: 'field',
      owner: 'DebugHud',
      name: 'profilerInterval',
      documentation: '',
      invocation: 'instance',
      declaration: 'profilerInterval number',
      annotations: [],
    },
    {
      source: '.emmylua/DebugHud.d.lua',
      line: 13,
      kind: 'field',
      owner: 'DebugHud',
      name: 'useRendererStats',
      documentation: '',
      invocation: 'instance',
      declaration: 'useRendererStats boolean',
      annotations: [],
    },
    {
      source: '.emmylua/DebugHud.d.lua',
      line: 14,
      kind: 'value',
      owner: '',
      name: 'DebugHud',
      documentation: '',
      invocation: 'global',
      declaration: 'DebugHud = {}',
      annotations: [],
    },
    {
      source: '.emmylua/DebugHud.d.lua',
      line: 17,
      kind: 'function',
      owner: 'DebugHud',
      name: 'Update',
      documentation: '',
      invocation: 'instance',
      declaration: 'DebugHud:Update() end',
      annotations: ['@return nil'],
    },
    {
      source: '.emmylua/DebugHud.d.lua',
      line: 21,
      kind: 'function',
      owner: 'DebugHud',
      name: 'SetDefaultStyle',
      documentation: '',
      invocation: 'instance',
      declaration: 'DebugHud:SetDefaultStyle(style) end',
      annotations: ['@param style XMLFile', '@return nil'],
    },
    {
      source: '.emmylua/DebugHud.d.lua',
      line: 25,
      kind: 'function',
      owner: 'DebugHud',
      name: 'SetMode',
      documentation: '',
      invocation: 'instance',
      declaration: 'DebugHud:SetMode(mode) end',
      annotations: ['@param mode integer', '@return nil'],
    },
    {
      source: '.emmylua/DebugHud.d.lua',
      line: 29,
      kind: 'function',
      owner: 'DebugHud',
      name: 'SetProfilerMaxDepth',
      documentation: '',
      invocation: 'instance',
      declaration: 'DebugHud:SetProfilerMaxDepth(depth) end',
      annotations: ['@param depth integer', '@return nil'],
    },
    {
      source: '.emmylua/DebugHud.d.lua',
      line: 33,
      kind: 'function',
      owner: 'DebugHud',
      name: 'SetProfilerInterval',
      documentation: '',
      invocation: 'instance',
      declaration: 'DebugHud:SetProfilerInterval(interval) end',
      annotations: ['@param interval number', '@return nil'],
    },
    {
      source: '.emmylua/DebugHud.d.lua',
      line: 37,
      kind: 'function',
      owner: 'DebugHud',
      name: 'SetUseRendererStats',
      documentation: '',
      invocation: 'instance',
      declaration: 'DebugHud:SetUseRendererStats(enable) end',
      annotations: ['@param enable boolean', '@return nil'],
    },
    {
      source: '.emmylua/DebugHud.d.lua',
      line: 41,
      kind: 'function',
      owner: 'DebugHud',
      name: 'Toggle',
      documentation: '',
      invocation: 'instance',
      declaration: 'DebugHud:Toggle(mode) end',
      annotations: ['@param mode integer', '@return nil'],
    },
    {
      source: '.emmylua/DebugHud.d.lua',
      line: 44,
      kind: 'function',
      owner: 'DebugHud',
      name: 'ToggleAll',
      documentation: '',
      invocation: 'instance',
      declaration: 'DebugHud:ToggleAll() end',
      annotations: ['@return nil'],
    },
    {
      source: '.emmylua/DebugHud.d.lua',
      line: 47,
      kind: 'function',
      owner: 'DebugHud',
      name: 'GetDefaultStyle',
      documentation: '',
      invocation: 'instance',
      declaration: 'DebugHud:GetDefaultStyle() end',
      annotations: ['@return XMLFile'],
    },
    {
      source: '.emmylua/DebugHud.d.lua',
      line: 50,
      kind: 'function',
      owner: 'DebugHud',
      name: 'GetStatsText',
      documentation: '',
      invocation: 'instance',
      declaration: 'DebugHud:GetStatsText() end',
      annotations: ['@return Text'],
    },
    {
      source: '.emmylua/DebugHud.d.lua',
      line: 53,
      kind: 'function',
      owner: 'DebugHud',
      name: 'GetModeText',
      documentation: '',
      invocation: 'instance',
      declaration: 'DebugHud:GetModeText() end',
      annotations: ['@return Text'],
    },
    {
      source: '.emmylua/DebugHud.d.lua',
      line: 56,
      kind: 'function',
      owner: 'DebugHud',
      name: 'GetProfilerText',
      documentation: '',
      invocation: 'instance',
      declaration: 'DebugHud:GetProfilerText() end',
      annotations: ['@return Text'],
    },
    {
      source: '.emmylua/DebugHud.d.lua',
      line: 59,
      kind: 'function',
      owner: 'DebugHud',
      name: 'GetMode',
      documentation: '',
      invocation: 'instance',
      declaration: 'DebugHud:GetMode() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/DebugHud.d.lua',
      line: 62,
      kind: 'function',
      owner: 'DebugHud',
      name: 'GetProfilerMaxDepth',
      documentation: '',
      invocation: 'instance',
      declaration: 'DebugHud:GetProfilerMaxDepth() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/DebugHud.d.lua',
      line: 65,
      kind: 'function',
      owner: 'DebugHud',
      name: 'GetProfilerInterval',
      documentation: '',
      invocation: 'instance',
      declaration: 'DebugHud:GetProfilerInterval() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/DebugHud.d.lua',
      line: 68,
      kind: 'function',
      owner: 'DebugHud',
      name: 'GetUseRendererStats',
      documentation: '',
      invocation: 'instance',
      declaration: 'DebugHud:GetUseRendererStats() end',
      annotations: ['@return boolean'],
    },
    {
      source: '.emmylua/DebugHud.d.lua',
      line: 73,
      kind: 'function',
      owner: 'DebugHud',
      name: 'SetAppStats',
      documentation: '',
      invocation: 'instance',
      declaration: 'DebugHud:SetAppStats(label, stats) end',
      annotations: ['@param label string', '@param stats VariantInput', '@return nil'],
    },
    {
      source: '.emmylua/DebugHud.d.lua',
      line: 78,
      kind: 'function',
      owner: 'DebugHud',
      name: 'SetAppStats',
      documentation: '',
      invocation: 'instance',
      declaration: 'DebugHud:SetAppStats(label, stats) end',
      annotations: ['@param label string', '@param stats string', '@return nil'],
    },
    {
      source: '.emmylua/DebugHud.d.lua',
      line: 82,
      kind: 'function',
      owner: 'DebugHud',
      name: 'ResetAppStats',
      documentation: '',
      invocation: 'instance',
      declaration: 'DebugHud:ResetAppStats(label) end',
      annotations: ['@param label string', '@return boolean'],
    },
    {
      source: '.emmylua/DebugHud.d.lua',
      line: 85,
      kind: 'function',
      owner: 'DebugHud',
      name: 'ClearAppStats',
      documentation: '',
      invocation: 'instance',
      declaration: 'DebugHud:ClearAppStats() end',
      annotations: ['@return nil'],
    },
    {
      source: '.emmylua/DebugHud.d.lua',
      line: 90,
      kind: 'function',
      owner: '',
      name: 'GetDebugHud',
      documentation: '',
      invocation: 'global',
      declaration: 'GetDebugHud() end',
      annotations: ['@return DebugHud'],
    },
    {
      source: '.emmylua/DebugHud.d.lua',
      line: 94,
      kind: 'value',
      owner: '',
      name: 'DEBUGHUD_SHOW_NONE',
      documentation: '',
      invocation: 'global',
      declaration: 'DEBUGHUD_SHOW_NONE = nil',
      annotations: ['@type integer'],
    },
    {
      source: '.emmylua/DebugHud.d.lua',
      line: 96,
      kind: 'value',
      owner: '',
      name: 'DEBUGHUD_SHOW_STATS',
      documentation: '',
      invocation: 'global',
      declaration: 'DEBUGHUD_SHOW_STATS = nil',
      annotations: ['@type integer'],
    },
    {
      source: '.emmylua/DebugHud.d.lua',
      line: 98,
      kind: 'value',
      owner: '',
      name: 'DEBUGHUD_SHOW_MODE',
      documentation: '',
      invocation: 'global',
      declaration: 'DEBUGHUD_SHOW_MODE = nil',
      annotations: ['@type integer'],
    },
    {
      source: '.emmylua/DebugHud.d.lua',
      line: 100,
      kind: 'value',
      owner: '',
      name: 'DEBUGHUD_SHOW_PROFILER',
      documentation: '',
      invocation: 'global',
      declaration: 'DEBUGHUD_SHOW_PROFILER = nil',
      annotations: ['@type integer'],
    },
    {
      source: '.emmylua/DebugHud.d.lua',
      line: 102,
      kind: 'value',
      owner: '',
      name: 'DEBUGHUD_SHOW_MEMORY',
      documentation: '',
      invocation: 'global',
      declaration: 'DEBUGHUD_SHOW_MEMORY = nil',
      annotations: ['@type integer'],
    },
    {
      source: '.emmylua/DebugHud.d.lua',
      line: 104,
      kind: 'value',
      owner: '',
      name: 'DEBUGHUD_SHOW_EVENTPROFILER',
      documentation: '',
      invocation: 'global',
      declaration: 'DEBUGHUD_SHOW_EVENTPROFILER = nil',
      annotations: ['@type integer'],
    },
    {
      source: '.emmylua/DebugHud.d.lua',
      line: 106,
      kind: 'value',
      owner: '',
      name: 'DEBUGHUD_SHOW_ALL',
      documentation: '',
      invocation: 'global',
      declaration: 'DEBUGHUD_SHOW_ALL = nil',
      annotations: ['@type integer'],
    },
    {
      source: '.emmylua/DebugHud.d.lua',
      line: 108,
      kind: 'value',
      owner: '',
      name: 'debugHud',
      documentation: '',
      invocation: 'global',
      declaration: 'debugHud = nil',
      annotations: ['@type DebugHud'],
    },
  ]
}
