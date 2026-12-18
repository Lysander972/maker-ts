import type { MakerApiEntry } from '../MakerApiFacts.ts'
// ---@meta
// --- Auto-generated from Network/Transport
// --- TransportProtocol enum values
// ---@alias TransportProtocol integer
// ---@type TransportProtocol
// ---@type TransportProtocol
// ---@type TransportProtocol
// -- Global functions
// ---@param protocol TransportProtocol
// ---@return boolean
export class SourceFacts {
  private constructor() {}
  public static readonly entries: readonly MakerApiEntry[] = [
    {
      source: '.emmylua/Transport.d.lua',
      line: 6,
      kind: 'alias',
      owner: '',
      name: 'TransportProtocol',
      documentation: 'TransportProtocol enum values',
      invocation: 'global',
      declaration: 'TransportProtocol integer',
      annotations: [],
    },
    {
      source: '.emmylua/Transport.d.lua',
      line: 9,
      kind: 'value',
      owner: '',
      name: 'TRANSPORT_SLIKENET',
      documentation: '',
      invocation: 'global',
      declaration: 'TRANSPORT_SLIKENET = TRANSPORT_SLIKENET',
      annotations: ['@type TransportProtocol'],
    },
    {
      source: '.emmylua/Transport.d.lua',
      line: 11,
      kind: 'value',
      owner: '',
      name: 'TRANSPORT_WEBSOCKET',
      documentation: '',
      invocation: 'global',
      declaration: 'TRANSPORT_WEBSOCKET = TRANSPORT_WEBSOCKET',
      annotations: ['@type TransportProtocol'],
    },
    {
      source: '.emmylua/Transport.d.lua',
      line: 13,
      kind: 'value',
      owner: '',
      name: 'TRANSPORT_KCP',
      documentation: '',
      invocation: 'global',
      declaration: 'TRANSPORT_KCP = TRANSPORT_KCP',
      annotations: ['@type TransportProtocol'],
    },
    {
      source: '.emmylua/Transport.d.lua',
      line: 18,
      kind: 'function',
      owner: '',
      name: 'TransportIsSupported',
      documentation: '',
      invocation: 'global',
      declaration: 'TransportIsSupported(protocol) end',
      annotations: ['@param protocol TransportProtocol', '@return boolean'],
    },
  ]
}
