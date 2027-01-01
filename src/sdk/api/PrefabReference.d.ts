/** @noSelf */
declare module 'maker/internal' {
  interface PrefabReference extends Omit<
    Component,
    | 'prefab'
    | 'prefabPath'
    | 'instanceNode'
    | 'SetPrefab'
    | 'GetPrefab'
    | 'GetPrefabPath'
    | 'GetInstanceNode'
    | 'Inline'
  > {
    /** Loaded prefab resource; change the reference with SetPrefab. */
    prefab: PrefabResource
    /** Assigned resource name (path or uuid:// reference); change it with SetPrefab. */
    prefabPath: string
    /** Temporary instance root; query again after replacing or clearing the prefab. */
    instanceNode: Node
    /**
     * Load and instantiate a prefab by ResourceCache name (relative resource path or uuid:// reference).
     * An empty name clears the reference and instance. A failed load clears both but preserves the requested name.
     * Setting the same name again has no effect, including after a failed load.
     */
    SetPrefab(resourceName: string): LuaMultiReturn<[undefined]>
    /** Return the loaded resource, or nil if none is loaded. */
    GetPrefab(): PrefabResource
    /** Return the assigned resource name (path or uuid:// reference), including a name that failed to load. */
    GetPrefabPath(): string
    /** Return the temporary instance root, or nil if none exists. Query again after replacing or clearing the prefab. */
    GetInstanceNode(): Node
    /** Make the instance persistent and remove this component. Nested prefab references remain linked. */
    Inline(): LuaMultiReturn<[undefined]>
  }
  const PrefabReference: {}
}
