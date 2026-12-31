/** @noSelf */
declare module 'maker/internal' {
  type LoadMode = number
  const LOAD_RESOURCES_ONLY: LoadMode
  const LOAD_SCENE: LoadMode
  const LOAD_SCENE_AND_RESOURCES: LoadMode
  interface Scene extends Omit<
    Node,
    | 'updateEnabled'
    | 'asyncLoading'
    | 'asyncProgress'
    | 'asyncLoadMode'
    | 'fileName'
    | 'checksum'
    | 'timeScale'
    | 'elapsedTime'
    | 'smoothingConstant'
    | 'snapThreshold'
    | 'asyncLoadingMs'
    | 'threadedUpdate'
    | 'varNamesAttr'
    | 'GetComponent'
    | 'Load'
    | 'Load'
    | 'Save'
    | 'Save'
    | 'LoadXML'
    | 'LoadXML'
    | 'LoadXML'
    | 'SaveXML'
    | 'SaveXML'
    | 'LoadJSON'
    | 'LoadJSON'
    | 'SaveJSON'
    | 'SaveJSON'
    | 'Instantiate'
    | 'Instantiate'
    | 'InstantiateXML'
    | 'InstantiateXML'
    | 'InstantiateXML'
    | 'InstantiateJSON'
    | 'InstantiateJSON'
    | 'LoadAsync'
    | 'LoadAsync'
    | 'LoadAsyncXML'
    | 'LoadAsyncXML'
    | 'StopAsyncLoading'
    | 'Clear'
    | 'SetUpdateEnabled'
    | 'SetTimeScale'
    | 'SetElapsedTime'
    | 'SetSmoothingConstant'
    | 'SetSnapThreshold'
    | 'SetAsyncLoadingMs'
    | 'GetWaterWorld'
    | 'GetNode'
    | 'IsReplicatedID'
    | 'IsUpdateEnabled'
    | 'IsAsyncLoading'
    | 'GetAsyncProgress'
    | 'GetAsyncLoadMode'
    | 'GetFileName'
    | 'GetChecksum'
    | 'GetTimeScale'
    | 'GetElapsedTime'
    | 'GetSmoothingConstant'
    | 'GetSnapThreshold'
    | 'GetAsyncLoadingMs'
    | 'GetVarName'
    | 'Update'
    | 'BeginThreadedUpdate'
    | 'EndThreadedUpdate'
    | 'DelayedMarkedDirty'
    | 'IsThreadedUpdate'
    | 'GetFreeNodeID'
    | 'GetFreeComponentID'
    | 'NodeAdded'
    | 'NodeRemoved'
    | 'ComponentAdded'
    | 'ComponentRemoved'
    | 'SetVarNamesAttr'
    | 'GetVarNamesAttr'
    | 'PrepareNetworkUpdate'
    | 'CleanupConnection'
    | 'MarkNetworkUpdate'
    | 'MarkNetworkUpdate'
    | 'MarkReplicationDirty'
    | 'GetNodesWithTag'
  > {
    updateEnabled: boolean
    asyncLoading: boolean
    asyncProgress: number
    asyncLoadMode: LoadMode
    fileName: string
    checksum: number
    timeScale: number
    elapsedTime: number
    smoothingConstant: number
    snapThreshold: number
    asyncLoadingMs: number
    threadedUpdate: boolean
    varNamesAttr: string
    GetComponent<
      K extends Parameters<__union_func__type_str__recursive_bool_opt__ret_ComponentT>[0],
      F extends Extract<
        __union_func__type_str__recursive_bool_opt__ret_ComponentT,
        (type: K, ...args: never[]) => unknown
      > = Extract<
        __union_func__type_str__recursive_bool_opt__ret_ComponentT,
        (type: K, ...args: never[]) => unknown
      >,
    >(
      type: K,
      ...args: Parameters<F> extends [unknown, ...infer Rest] ? Rest : never
    ): ReturnType<F>
    Load(source: File): boolean
    Load(fileName: string): boolean
    Save(dest: File): boolean
    Save(fileName: string): boolean
    LoadXML(source: File): boolean
    LoadXML(source: XMLElement): boolean
    LoadXML(fileName: string): boolean
    SaveXML(dest: File, indentation?: string): boolean
    SaveXML(fileName: string, indentation?: string): boolean
    LoadJSON(source: File): boolean
    LoadJSON(fileName: string): boolean
    SaveJSON(dest: File, indentation?: string): boolean
    SaveJSON(fileName: string, indentation?: string): boolean
    Instantiate(source: File, position: Vector3, rotation: Quaternion, mode?: CreateMode): Node
    Instantiate(fileName: string, position: Vector3, rotation: Quaternion, mode?: CreateMode): Node
    InstantiateXML(source: File, position: Vector3, rotation: Quaternion, mode?: CreateMode): Node
    InstantiateXML(
      fileName: string,
      position: Vector3,
      rotation: Quaternion,
      mode?: CreateMode,
    ): Node
    InstantiateXML(
      source: XMLElement,
      position: Vector3,
      rotation: Quaternion,
      mode?: CreateMode,
    ): Node
    InstantiateJSON(source: File, position: Vector3, rotation: Quaternion, mode?: CreateMode): Node
    InstantiateJSON(
      fileName: string,
      position: Vector3,
      rotation: Quaternion,
      mode?: CreateMode,
    ): Node
    LoadAsync(file: File, mode?: LoadMode): boolean
    LoadAsync(fileName: string, mode?: LoadMode): boolean
    LoadAsyncXML(file: File, mode?: LoadMode): boolean
    LoadAsyncXML(fileName: string, mode?: LoadMode): boolean
    StopAsyncLoading(): undefined
    Clear(clearReplicated?: boolean, clearLocal?: boolean): undefined
    SetUpdateEnabled(enable: boolean): undefined
    SetTimeScale(scale: number): undefined
    SetElapsedTime(time: number): undefined
    SetSmoothingConstant(constant: number): undefined
    SetSnapThreshold(threshold: number): undefined
    SetAsyncLoadingMs(ms: number): undefined
    GetWaterWorld(): WaterWorld
    GetNode(id: number): Node
    IsReplicatedID(id: number): boolean
    IsUpdateEnabled(): boolean
    IsAsyncLoading(): boolean
    GetAsyncProgress(): number
    GetAsyncLoadMode(): LoadMode
    GetFileName(): string
    GetChecksum(): number
    GetTimeScale(): number
    GetElapsedTime(): number
    GetSmoothingConstant(): number
    GetSnapThreshold(): number
    GetAsyncLoadingMs(): number
    GetVarName(hash: StringHash | string): string
    Update(timeStep: number): undefined
    BeginThreadedUpdate(): undefined
    EndThreadedUpdate(): undefined
    DelayedMarkedDirty(component: Component): undefined
    IsThreadedUpdate(): boolean
    GetFreeNodeID(mode: CreateMode): number
    GetFreeComponentID(mode: CreateMode): number
    NodeAdded(node: Node): undefined
    NodeRemoved(node: Node): undefined
    ComponentAdded(component: Component): undefined
    ComponentRemoved(component: Component): undefined
    SetVarNamesAttr(value: string): undefined
    GetVarNamesAttr(): string
    PrepareNetworkUpdate(): undefined
    CleanupConnection(connection: Connection): undefined
    MarkNetworkUpdate(node: Node): undefined
    MarkNetworkUpdate(component: Component): undefined
    MarkReplicationDirty(node: Node): undefined
    GetNodesWithTag(tag: string): ReadonlyArray<Node>
  }
  const Scene: {
    (): Scene
    /** @noSelf */
    'new'(): Scene
  }
  const FIRST_REPLICATED_ID: number
  const LAST_REPLICATED_ID: number
  const FIRST_LOCAL_ID: number
  const LAST_LOCAL_ID: number
}
