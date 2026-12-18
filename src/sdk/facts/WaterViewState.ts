import type { MakerApiEntry } from '../MakerApiFacts.ts'
// ---@meta
// --- Auto-generated from Graphics/WaterViewState
// --- WaterQueryStatus enum values
// ---@alias WaterQueryStatus integer
// ---@type WaterQueryStatus
// ---@type WaterQueryStatus
// ---@type WaterQueryStatus
// ---@type WaterQueryStatus
// ---@class WaterViewState : Object
// --- Return whether this view's actual attachments and backend support the Water pipeline. Water materials are
// --- not drawn without an enabled water pass, linear HDR, compute and single sampling or forward 4x MSAA, so scripts
// --- can use a fallback material. Graphics must support readable depth at the actual format/sample count.
// --- Capability eligibility is independent of backend validation coverage. Frozen once per rendered frame.
// ---@return boolean
// ---@return WaterQueryStatus
// ---@return boolean
// ---@return boolean
// ---@return boolean
// ---@return WaterBody
// ---@return number
// ---@return Vector3
// ---@return number
// ---@return integer
// ---@return integer
// ---@return string
export class SourceFacts {
  private constructor() {}
  public static readonly entries: readonly MakerApiEntry[] = [
    {
      source: '.emmylua/WaterViewState.d.lua',
      line: 6,
      kind: 'alias',
      owner: '',
      name: 'WaterQueryStatus',
      documentation: 'WaterQueryStatus enum values',
      invocation: 'global',
      declaration: 'WaterQueryStatus integer',
      annotations: [],
    },
    {
      source: '.emmylua/WaterViewState.d.lua',
      line: 9,
      kind: 'value',
      owner: '',
      name: 'WATER_NO_DOMAIN',
      documentation: '',
      invocation: 'global',
      declaration: 'WATER_NO_DOMAIN = WATER_NO_DOMAIN',
      annotations: ['@type WaterQueryStatus'],
    },
    {
      source: '.emmylua/WaterViewState.d.lua',
      line: 11,
      kind: 'value',
      owner: '',
      name: 'WATER_QUERY_UNKNOWN',
      documentation: '',
      invocation: 'global',
      declaration: 'WATER_QUERY_UNKNOWN = WATER_QUERY_UNKNOWN',
      annotations: ['@type WaterQueryStatus'],
    },
    {
      source: '.emmylua/WaterViewState.d.lua',
      line: 13,
      kind: 'value',
      owner: '',
      name: 'WATER_ABOVE',
      documentation: '',
      invocation: 'global',
      declaration: 'WATER_ABOVE = WATER_ABOVE',
      annotations: ['@type WaterQueryStatus'],
    },
    {
      source: '.emmylua/WaterViewState.d.lua',
      line: 15,
      kind: 'value',
      owner: '',
      name: 'WATER_UNDERWATER',
      documentation: '',
      invocation: 'global',
      declaration: 'WATER_UNDERWATER = WATER_UNDERWATER',
      annotations: ['@type WaterQueryStatus'],
    },
    {
      source: '.emmylua/WaterViewState.d.lua',
      line: 17,
      kind: 'class',
      owner: '',
      name: 'WaterViewState',
      documentation: '',
      invocation: 'global',
      declaration: 'WaterViewState : Object',
      annotations: [],
    },
    {
      source: '.emmylua/WaterViewState.d.lua',
      line: 18,
      kind: 'value',
      owner: '',
      name: 'WaterViewState',
      documentation: '',
      invocation: 'global',
      declaration: 'WaterViewState = {}',
      annotations: [],
    },
    {
      source: '.emmylua/WaterViewState.d.lua',
      line: 25,
      kind: 'function',
      owner: 'WaterViewState',
      name: 'IsSupported',
      documentation:
        "Return whether this view's actual attachments and backend support the Water pipeline. Water materials are\nnot drawn without an enabled water pass, linear HDR, compute and single sampling or forward 4x MSAA, so scripts\ncan use a fallback material. Graphics must support readable depth at the actual format/sample count.\nCapability eligibility is independent of backend validation coverage. Frozen once per rendered frame.",
      invocation: 'instance',
      declaration: 'WaterViewState:IsSupported() end',
      annotations: ['@return boolean'],
    },
    {
      source: '.emmylua/WaterViewState.d.lua',
      line: 28,
      kind: 'function',
      owner: 'WaterViewState',
      name: 'GetStatus',
      documentation: '',
      invocation: 'instance',
      declaration: 'WaterViewState:GetStatus() end',
      annotations: ['@return WaterQueryStatus'],
    },
    {
      source: '.emmylua/WaterViewState.d.lua',
      line: 31,
      kind: 'function',
      owner: 'WaterViewState',
      name: 'IsValid',
      documentation: '',
      invocation: 'instance',
      declaration: 'WaterViewState:IsValid() end',
      annotations: ['@return boolean'],
    },
    {
      source: '.emmylua/WaterViewState.d.lua',
      line: 34,
      kind: 'function',
      owner: 'WaterViewState',
      name: 'IsUnderwater',
      documentation: '',
      invocation: 'instance',
      declaration: 'WaterViewState:IsUnderwater() end',
      annotations: ['@return boolean'],
    },
    {
      source: '.emmylua/WaterViewState.d.lua',
      line: 37,
      kind: 'function',
      owner: 'WaterViewState',
      name: 'IsWaterlineActive',
      documentation: '',
      invocation: 'instance',
      declaration: 'WaterViewState:IsWaterlineActive() end',
      annotations: ['@return boolean'],
    },
    {
      source: '.emmylua/WaterViewState.d.lua',
      line: 40,
      kind: 'function',
      owner: 'WaterViewState',
      name: 'GetBody',
      documentation: '',
      invocation: 'instance',
      declaration: 'WaterViewState:GetBody() end',
      annotations: ['@return WaterBody'],
    },
    {
      source: '.emmylua/WaterViewState.d.lua',
      line: 43,
      kind: 'function',
      owner: 'WaterViewState',
      name: 'GetImmersionDepth',
      documentation: '',
      invocation: 'instance',
      declaration: 'WaterViewState:GetImmersionDepth() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/WaterViewState.d.lua',
      line: 46,
      kind: 'function',
      owner: 'WaterViewState',
      name: 'GetQueryPosition',
      documentation: '',
      invocation: 'instance',
      declaration: 'WaterViewState:GetQueryPosition() end',
      annotations: ['@return Vector3'],
    },
    {
      source: '.emmylua/WaterViewState.d.lua',
      line: 49,
      kind: 'function',
      owner: 'WaterViewState',
      name: 'GetQueryTime',
      documentation: '',
      invocation: 'instance',
      declaration: 'WaterViewState:GetQueryTime() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/WaterViewState.d.lua',
      line: 52,
      kind: 'function',
      owner: 'WaterViewState',
      name: 'GetLatencyFrames',
      documentation: '',
      invocation: 'instance',
      declaration: 'WaterViewState:GetLatencyFrames() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/WaterViewState.d.lua',
      line: 55,
      kind: 'function',
      owner: 'WaterViewState',
      name: 'GetLatencyMSec',
      documentation: '',
      invocation: 'instance',
      declaration: 'WaterViewState:GetLatencyMSec() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/WaterViewState.d.lua',
      line: 58,
      kind: 'function',
      owner: 'WaterViewState',
      name: 'GetLastError',
      documentation: '',
      invocation: 'instance',
      declaration: 'WaterViewState:GetLastError() end',
      annotations: ['@return string'],
    },
  ]
}
