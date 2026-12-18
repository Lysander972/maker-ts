import type { MakerApiEntry } from '../MakerApiFacts.ts'
// ---@meta
// --- Auto-generated from Scene/PrefabResource
// ---@class PrefabResource : Resource
// --- Return the prefab's root node element.
// ---@return XMLElement
// --- Return the XML resource that owns the prefab definition.
// ---@return XMLFile
export class SourceFacts {
  private constructor() {}
  public static readonly entries: readonly MakerApiEntry[] = [
    {
      source: '.emmylua/PrefabResource.d.lua',
      line: 5,
      kind: 'class',
      owner: '',
      name: 'PrefabResource',
      documentation: '',
      invocation: 'global',
      declaration: 'PrefabResource : Resource',
      annotations: [],
    },
    {
      source: '.emmylua/PrefabResource.d.lua',
      line: 6,
      kind: 'value',
      owner: '',
      name: 'PrefabResource',
      documentation: '',
      invocation: 'global',
      declaration: 'PrefabResource = {}',
      annotations: [],
    },
    {
      source: '.emmylua/PrefabResource.d.lua',
      line: 10,
      kind: 'function',
      owner: 'PrefabResource',
      name: 'GetRootElement',
      documentation: "Return the prefab's root node element.",
      invocation: 'instance',
      declaration: 'PrefabResource:GetRootElement() end',
      annotations: ['@return XMLElement'],
    },
    {
      source: '.emmylua/PrefabResource.d.lua',
      line: 14,
      kind: 'function',
      owner: 'PrefabResource',
      name: 'GetXMLFile',
      documentation: 'Return the XML resource that owns the prefab definition.',
      invocation: 'instance',
      declaration: 'PrefabResource:GetXMLFile() end',
      annotations: ['@return XMLFile'],
    },
  ]
}
