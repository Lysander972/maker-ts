import type { MakerApiEntry } from '../MakerApiFacts.ts'
// ---@meta
// --- Auto-generated from Core/RuntimeMode
// -- Global functions
// --- Get the current runtime mode ("server" or "client").
// ---@return string
// --- Check if running in server mode.
// ---@return boolean
// --- Check if running in client mode.
// ---@return boolean
export class SourceFacts {
  private constructor() {}
  public static readonly entries: readonly MakerApiEntry[] = [
    {
      source: '.emmylua/RuntimeMode.d.lua',
      line: 8,
      kind: 'function',
      owner: '',
      name: 'GetRuntimeMode',
      documentation: 'Get the current runtime mode ("server" or "client").',
      invocation: 'global',
      declaration: 'GetRuntimeMode() end',
      annotations: ['@return string'],
    },
    {
      source: '.emmylua/RuntimeMode.d.lua',
      line: 12,
      kind: 'function',
      owner: '',
      name: 'IsServerMode',
      documentation: 'Check if running in server mode.',
      invocation: 'global',
      declaration: 'IsServerMode() end',
      annotations: ['@return boolean'],
    },
    {
      source: '.emmylua/RuntimeMode.d.lua',
      line: 16,
      kind: 'function',
      owner: '',
      name: 'IsClientMode',
      documentation: 'Check if running in client mode.',
      invocation: 'global',
      declaration: 'IsClientMode() end',
      annotations: ['@return boolean'],
    },
  ]
}
