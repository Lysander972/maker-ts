import type { MakerApiEntry } from '../MakerApiFacts.ts'
// ---@meta
// --- Auto-generated from RuntimeDebugger/RuntimeDebugger
// ---@class RuntimeDebugger : Object
// ---@field visible boolean
// ---@field paused boolean
// ---@return nil
// ---@return nil
// ---@return nil
// ---@return boolean
// ---@return nil
// ---@return nil
// ---@return nil
// ---@return nil
// ---@return boolean
// ---@return Node
// ---@return Component
// ---@param node Node
// ---@return nil
// ---@param component Component
// ---@return nil
// -- Global functions
// ---@return RuntimeDebugger
// -- Global variables
// ---@type RuntimeDebugger
export class SourceFacts {
  private constructor() {}
  public static readonly entries: readonly MakerApiEntry[] = [
    {
      source: '.emmylua/RuntimeDebugger.d.lua',
      line: 5,
      kind: 'class',
      owner: '',
      name: 'RuntimeDebugger',
      documentation: '',
      invocation: 'global',
      declaration: 'RuntimeDebugger : Object',
      annotations: [],
    },
    {
      source: '.emmylua/RuntimeDebugger.d.lua',
      line: 6,
      kind: 'field',
      owner: 'RuntimeDebugger',
      name: 'visible',
      documentation: '',
      invocation: 'instance',
      declaration: 'visible boolean',
      annotations: [],
    },
    {
      source: '.emmylua/RuntimeDebugger.d.lua',
      line: 7,
      kind: 'field',
      owner: 'RuntimeDebugger',
      name: 'paused',
      documentation: '',
      invocation: 'instance',
      declaration: 'paused boolean',
      annotations: [],
    },
    {
      source: '.emmylua/RuntimeDebugger.d.lua',
      line: 8,
      kind: 'value',
      owner: '',
      name: 'RuntimeDebugger',
      documentation: '',
      invocation: 'global',
      declaration: 'RuntimeDebugger = {}',
      annotations: [],
    },
    {
      source: '.emmylua/RuntimeDebugger.d.lua',
      line: 11,
      kind: 'function',
      owner: 'RuntimeDebugger',
      name: 'Show',
      documentation: '',
      invocation: 'instance',
      declaration: 'RuntimeDebugger:Show() end',
      annotations: ['@return nil'],
    },
    {
      source: '.emmylua/RuntimeDebugger.d.lua',
      line: 14,
      kind: 'function',
      owner: 'RuntimeDebugger',
      name: 'Hide',
      documentation: '',
      invocation: 'instance',
      declaration: 'RuntimeDebugger:Hide() end',
      annotations: ['@return nil'],
    },
    {
      source: '.emmylua/RuntimeDebugger.d.lua',
      line: 17,
      kind: 'function',
      owner: 'RuntimeDebugger',
      name: 'Toggle',
      documentation: '',
      invocation: 'instance',
      declaration: 'RuntimeDebugger:Toggle() end',
      annotations: ['@return nil'],
    },
    {
      source: '.emmylua/RuntimeDebugger.d.lua',
      line: 20,
      kind: 'function',
      owner: 'RuntimeDebugger',
      name: 'IsVisible',
      documentation: '',
      invocation: 'instance',
      declaration: 'RuntimeDebugger:IsVisible() end',
      annotations: ['@return boolean'],
    },
    {
      source: '.emmylua/RuntimeDebugger.d.lua',
      line: 23,
      kind: 'function',
      owner: 'RuntimeDebugger',
      name: 'Pause',
      documentation: '',
      invocation: 'instance',
      declaration: 'RuntimeDebugger:Pause() end',
      annotations: ['@return nil'],
    },
    {
      source: '.emmylua/RuntimeDebugger.d.lua',
      line: 26,
      kind: 'function',
      owner: 'RuntimeDebugger',
      name: 'Resume',
      documentation: '',
      invocation: 'instance',
      declaration: 'RuntimeDebugger:Resume() end',
      annotations: ['@return nil'],
    },
    {
      source: '.emmylua/RuntimeDebugger.d.lua',
      line: 29,
      kind: 'function',
      owner: 'RuntimeDebugger',
      name: 'TogglePause',
      documentation: '',
      invocation: 'instance',
      declaration: 'RuntimeDebugger:TogglePause() end',
      annotations: ['@return nil'],
    },
    {
      source: '.emmylua/RuntimeDebugger.d.lua',
      line: 32,
      kind: 'function',
      owner: 'RuntimeDebugger',
      name: 'Step',
      documentation: '',
      invocation: 'instance',
      declaration: 'RuntimeDebugger:Step() end',
      annotations: ['@return nil'],
    },
    {
      source: '.emmylua/RuntimeDebugger.d.lua',
      line: 35,
      kind: 'function',
      owner: 'RuntimeDebugger',
      name: 'IsPaused',
      documentation: '',
      invocation: 'instance',
      declaration: 'RuntimeDebugger:IsPaused() end',
      annotations: ['@return boolean'],
    },
    {
      source: '.emmylua/RuntimeDebugger.d.lua',
      line: 38,
      kind: 'function',
      owner: 'RuntimeDebugger',
      name: 'GetSelectedNode',
      documentation: '',
      invocation: 'instance',
      declaration: 'RuntimeDebugger:GetSelectedNode() end',
      annotations: ['@return Node'],
    },
    {
      source: '.emmylua/RuntimeDebugger.d.lua',
      line: 41,
      kind: 'function',
      owner: 'RuntimeDebugger',
      name: 'GetSelectedComponent',
      documentation: '',
      invocation: 'instance',
      declaration: 'RuntimeDebugger:GetSelectedComponent() end',
      annotations: ['@return Component'],
    },
    {
      source: '.emmylua/RuntimeDebugger.d.lua',
      line: 45,
      kind: 'function',
      owner: 'RuntimeDebugger',
      name: 'SetSelectedNode',
      documentation: '',
      invocation: 'instance',
      declaration: 'RuntimeDebugger:SetSelectedNode(node) end',
      annotations: ['@param node Node', '@return nil'],
    },
    {
      source: '.emmylua/RuntimeDebugger.d.lua',
      line: 49,
      kind: 'function',
      owner: 'RuntimeDebugger',
      name: 'SetSelectedComponent',
      documentation: '',
      invocation: 'instance',
      declaration: 'RuntimeDebugger:SetSelectedComponent(component) end',
      annotations: ['@param component Component', '@return nil'],
    },
    {
      source: '.emmylua/RuntimeDebugger.d.lua',
      line: 54,
      kind: 'function',
      owner: '',
      name: 'GetRuntimeDebugger',
      documentation: '',
      invocation: 'global',
      declaration: 'GetRuntimeDebugger() end',
      annotations: ['@return RuntimeDebugger'],
    },
    {
      source: '.emmylua/RuntimeDebugger.d.lua',
      line: 58,
      kind: 'value',
      owner: '',
      name: 'runtimeDebugger',
      documentation: '',
      invocation: 'global',
      declaration: 'runtimeDebugger = nil',
      annotations: ['@type RuntimeDebugger'],
    },
  ]
}
