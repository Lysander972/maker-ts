import type { MakerApiEntry } from '../MakerApiFacts.ts'
// ---@meta
// --- Auto-generated from Scene/PrefabReference
// ---@class PrefabReference : Component
// ---@field prefab PrefabResource Loaded prefab resource; change the reference with SetPrefab.
// ---@field prefabPath string Assigned resource name (path or uuid:// reference); change it with SetPrefab.
// ---@field instanceNode Node Temporary instance root; query again after replacing or clearing the prefab.
// --- Load and instantiate a prefab by ResourceCache name (relative resource path or uuid:// reference).
// --- An empty name clears the reference and instance. A failed load clears both but preserves the requested name.
// --- Setting the same name again has no effect, including after a failed load.
// ---@param resourceName string
// ---@return nil
// --- Return the loaded resource, or nil if none is loaded.
// ---@return PrefabResource
// --- Return the assigned resource name (path or uuid:// reference), including a name that failed to load.
// ---@return string
// --- Return the temporary instance root, or nil if none exists. Query again after replacing or clearing the prefab.
// ---@return Node
// --- Make the instance persistent and remove this component. Nested prefab references remain linked.
// ---@return nil
export class SourceFacts {
  private constructor() {}
  public static readonly entries: readonly MakerApiEntry[] = [
    {
      source: '.emmylua/PrefabReference.d.lua',
      line: 5,
      kind: 'class',
      owner: '',
      name: 'PrefabReference',
      documentation: '',
      invocation: 'global',
      declaration: 'PrefabReference : Component',
      annotations: [],
    },
    {
      source: '.emmylua/PrefabReference.d.lua',
      line: 6,
      kind: 'field',
      owner: 'PrefabReference',
      name: 'prefab',
      documentation: '',
      invocation: 'instance',
      declaration:
        'prefab PrefabResource Loaded prefab resource; change the reference with SetPrefab.',
      annotations: [],
    },
    {
      source: '.emmylua/PrefabReference.d.lua',
      line: 7,
      kind: 'field',
      owner: 'PrefabReference',
      name: 'prefabPath',
      documentation: '',
      invocation: 'instance',
      declaration:
        'prefabPath string Assigned resource name (path or uuid:// reference); change it with SetPrefab.',
      annotations: [],
    },
    {
      source: '.emmylua/PrefabReference.d.lua',
      line: 8,
      kind: 'field',
      owner: 'PrefabReference',
      name: 'instanceNode',
      documentation: '',
      invocation: 'instance',
      declaration:
        'instanceNode Node Temporary instance root; query again after replacing or clearing the prefab.',
      annotations: [],
    },
    {
      source: '.emmylua/PrefabReference.d.lua',
      line: 9,
      kind: 'value',
      owner: '',
      name: 'PrefabReference',
      documentation: '',
      invocation: 'global',
      declaration: 'PrefabReference = {}',
      annotations: [],
    },
    {
      source: '.emmylua/PrefabReference.d.lua',
      line: 16,
      kind: 'function',
      owner: 'PrefabReference',
      name: 'SetPrefab',
      documentation:
        'Load and instantiate a prefab by ResourceCache name (relative resource path or uuid:// reference).\nAn empty name clears the reference and instance. A failed load clears both but preserves the requested name.\nSetting the same name again has no effect, including after a failed load.',
      invocation: 'instance',
      declaration: 'PrefabReference:SetPrefab(resourceName) end',
      annotations: ['@param resourceName string', '@return nil'],
    },
    {
      source: '.emmylua/PrefabReference.d.lua',
      line: 20,
      kind: 'function',
      owner: 'PrefabReference',
      name: 'GetPrefab',
      documentation: 'Return the loaded resource, or nil if none is loaded.',
      invocation: 'instance',
      declaration: 'PrefabReference:GetPrefab() end',
      annotations: ['@return PrefabResource'],
    },
    {
      source: '.emmylua/PrefabReference.d.lua',
      line: 24,
      kind: 'function',
      owner: 'PrefabReference',
      name: 'GetPrefabPath',
      documentation:
        'Return the assigned resource name (path or uuid:// reference), including a name that failed to load.',
      invocation: 'instance',
      declaration: 'PrefabReference:GetPrefabPath() end',
      annotations: ['@return string'],
    },
    {
      source: '.emmylua/PrefabReference.d.lua',
      line: 28,
      kind: 'function',
      owner: 'PrefabReference',
      name: 'GetInstanceNode',
      documentation:
        'Return the temporary instance root, or nil if none exists. Query again after replacing or clearing the prefab.',
      invocation: 'instance',
      declaration: 'PrefabReference:GetInstanceNode() end',
      annotations: ['@return Node'],
    },
    {
      source: '.emmylua/PrefabReference.d.lua',
      line: 32,
      kind: 'function',
      owner: 'PrefabReference',
      name: 'Inline',
      documentation:
        'Make the instance persistent and remove this component. Nested prefab references remain linked.',
      invocation: 'instance',
      declaration: 'PrefabReference:Inline() end',
      annotations: ['@return nil'],
    },
  ]
}
