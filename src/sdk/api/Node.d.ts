/** @noSelf */
declare module 'maker/internal' {
  /** CreateMode enum values */
  type CreateMode = number
  const REPLICATED: CreateMode
  const LOCAL: CreateMode
  /** TransformSpace enum values */
  type TransformSpace = number
  const TS_LOCAL: TransformSpace
  const TS_PARENT: TransformSpace
  const TS_WORLD: TransformSpace
  interface Node extends Omit<
    Animatable,
    | 'ID'
    | 'replicated'
    | 'name'
    | 'nameHash'
    | 'parent'
    | 'scene'
    | 'enabled'
    | 'enabledSelf'
    | 'owner'
    | 'position'
    | 'position2D'
    | 'rotation'
    | 'rotation2D'
    | 'direction'
    | 'up'
    | 'right'
    | 'scale'
    | 'scale2D'
    | 'transform'
    | 'worldPosition'
    | 'worldPosition2D'
    | 'worldRotation'
    | 'worldRotation2D'
    | 'worldDirection'
    | 'worldUp'
    | 'worldRight'
    | 'worldScale'
    | 'signedWorldScale'
    | 'worldScale2D'
    | 'worldTransform'
    | 'dirty'
    | 'numChildren'
    | 'numComponents'
    | 'numNetworkComponents'
    | 'CreateComponent'
    | 'GetOrCreateComponent'
    | 'GetComponent'
    | 'GetParentComponent'
    | 'GetComponents'
    | 'SaveXML'
    | 'SaveJSON'
    | 'SetName'
    | 'AddTag'
    | 'AddTags'
    | 'RemoveTag'
    | 'RemoveAllTags'
    | 'SetPosition'
    | 'SetPosition2D'
    | 'SetPosition2D'
    | 'SetRotation'
    | 'SetRotation2D'
    | 'SetDirection'
    | 'SetScale'
    | 'SetScale'
    | 'SetScale2D'
    | 'SetScale2D'
    | 'SetTransform'
    | 'SetTransform'
    | 'SetTransform'
    | 'SetTransform'
    | 'SetTransform2D'
    | 'SetTransform2D'
    | 'SetTransform2D'
    | 'SetWorldPosition'
    | 'SetWorldPosition2D'
    | 'SetWorldPosition2D'
    | 'SetWorldRotation'
    | 'SetWorldRotation2D'
    | 'SetWorldDirection'
    | 'SetWorldScale'
    | 'SetWorldScale'
    | 'SetWorldScale2D'
    | 'SetWorldScale2D'
    | 'SetWorldTransform'
    | 'SetWorldTransform'
    | 'SetWorldTransform'
    | 'SetWorldTransform2D'
    | 'SetWorldTransform2D'
    | 'SetWorldTransform2D'
    | 'Translate'
    | 'Translate2D'
    | 'Rotate'
    | 'Rotate2D'
    | 'RotateAround'
    | 'RotateAround2D'
    | 'Pitch'
    | 'Yaw'
    | 'Roll'
    | 'LookAt'
    | 'Scale'
    | 'Scale'
    | 'Scale2D'
    | 'SetEnabled'
    | 'SetDeepEnabled'
    | 'ResetDeepEnabled'
    | 'SetEnabledRecursive'
    | 'SetOwner'
    | 'MarkDirty'
    | 'CreateChild'
    | 'CreateChild'
    | 'CreateTemporaryChild'
    | 'AddChild'
    | 'RemoveChild'
    | 'RemoveAllChildren'
    | 'RemoveChildren'
    | 'RemoveComponent'
    | 'RemoveComponent'
    | 'RemoveComponent'
    | 'RemoveComponents'
    | 'RemoveComponents'
    | 'RemoveAllComponents'
    | 'ReorderComponent'
    | 'Clone'
    | 'Remove'
    | 'Dispose'
    | 'SetParent'
    | 'SetVar'
    | 'SetVar'
    | 'AddListener'
    | 'RemoveListener'
    | 'CloneComponent'
    | 'CloneComponent'
    | 'CreateScriptObject'
    | 'CreateScriptObject'
    | 'GetScriptObject'
    | 'GetScriptObject'
    | 'GetID'
    | 'IsReplicated'
    | 'GetName'
    | 'GetNameHash'
    | 'GetParent'
    | 'GetScene'
    | 'IsChildOf'
    | 'IsEnabled'
    | 'IsEnabledSelf'
    | 'GetOwner'
    | 'GetPosition'
    | 'GetPosition2D'
    | 'GetRotation'
    | 'GetRotation2D'
    | 'GetDirection'
    | 'GetUp'
    | 'GetRight'
    | 'GetScale'
    | 'GetScale2D'
    | 'GetTransform'
    | 'GetWorldPosition'
    | 'GetWorldPosition2D'
    | 'GetWorldRotation'
    | 'GetWorldRotation2D'
    | 'GetWorldDirection'
    | 'GetWorldUp'
    | 'GetWorldRight'
    | 'GetWorldScale'
    | 'GetSignedWorldScale'
    | 'GetWorldScale2D'
    | 'GetWorldTransform'
    | 'LocalToWorld'
    | 'LocalToWorld'
    | 'LocalToWorld2D'
    | 'WorldToLocal'
    | 'WorldToLocal'
    | 'WorldToLocal2D'
    | 'IsDirty'
    | 'GetNumChildren'
    | 'GetChild'
    | 'GetChild'
    | 'GetChild'
    | 'GetNumComponents'
    | 'GetNumNetworkComponents'
    | 'HasComponent'
    | 'HasComponent'
    | 'GetVar'
    | 'GetVar'
    | 'GetVars'
    | 'GetChildren'
    | 'GetChildrenWithComponent'
    | 'LoadXML'
    | 'LoadXML'
    | 'LoadJSON'
    | 'LoadJSON'
    | 'Load'
    | 'AddComponent'
    | 'HasTag'
    | 'GetTags'
    | 'GetChildrenWithTag'
    | 'GetChildrenWithName'
    | 'SetID'
  > {
    ID: number
    replicated: boolean
    name: string
    nameHash: StringHash | string
    parent: Node
    scene: Scene
    enabled: boolean
    enabledSelf: boolean
    owner: Connection
    position: Vector3
    position2D: Vector2
    rotation: Quaternion
    rotation2D: number
    direction: Vector3
    up: Vector3
    right: Vector3
    scale: Vector3
    scale2D: Vector2
    transform: Matrix3x4
    worldPosition: Vector3
    worldPosition2D: Vector2
    worldRotation: Quaternion
    worldRotation2D: number
    worldDirection: Vector3
    worldUp: Vector3
    worldRight: Vector3
    worldScale: Vector3
    signedWorldScale: Vector3
    worldScale2D: Vector2
    worldTransform: Matrix3x4
    dirty: boolean
    numChildren: number
    numComponents: number
    numNetworkComponents: number
    CreateComponent<
      K extends
        Parameters<__union_func__type_str__mode_CreateMode_opt__id_int_opt__ret_ComponentT>[0],
      F extends Extract<
        __union_func__type_str__mode_CreateMode_opt__id_int_opt__ret_ComponentT,
        (type: K, ...args: never[]) => unknown
      > = Extract<
        __union_func__type_str__mode_CreateMode_opt__id_int_opt__ret_ComponentT,
        (type: K, ...args: never[]) => unknown
      >,
    >(
      type: K,
      ...args: Parameters<F> extends [unknown, ...infer Rest] ? Rest : never
    ): ReturnType<F>
    GetOrCreateComponent<
      K extends
        Parameters<__union_func__type_str__mode_CreateMode_opt__id_int_opt__ret_ComponentT>[0],
      F extends Extract<
        __union_func__type_str__mode_CreateMode_opt__id_int_opt__ret_ComponentT,
        (type: K, ...args: never[]) => unknown
      > = Extract<
        __union_func__type_str__mode_CreateMode_opt__id_int_opt__ret_ComponentT,
        (type: K, ...args: never[]) => unknown
      >,
    >(
      type: K,
      ...args: Parameters<F> extends [unknown, ...infer Rest] ? Rest : never
    ): ReturnType<F>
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
    GetParentComponent<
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
    GetComponents<
      K extends Parameters<__union_func__type_str__recursive_bool_opt__ret_ComponentT_arr>[0],
      F extends Extract<
        __union_func__type_str__recursive_bool_opt__ret_ComponentT_arr,
        (type: K, ...args: never[]) => unknown
      > = Extract<
        __union_func__type_str__recursive_bool_opt__ret_ComponentT_arr,
        (type: K, ...args: never[]) => unknown
      >,
    >(
      type: K,
      ...args: Parameters<F> extends [unknown, ...infer Rest] ? Rest : never
    ): ReturnType<F>
    SaveXML(dest: File, indentation?: string): boolean
    SaveJSON(dest: File, indentation?: string): boolean
    SetName(name: string): LuaMultiReturn<[undefined]>
    AddTag(tag: string): LuaMultiReturn<[undefined]>
    AddTags(tags: string, separator: string): LuaMultiReturn<[undefined]>
    RemoveTag(tag: string): boolean
    RemoveAllTags(): LuaMultiReturn<[undefined]>
    SetPosition(position: Vector3): LuaMultiReturn<[undefined]>
    SetPosition2D(position: Vector2): LuaMultiReturn<[undefined]>
    SetPosition2D(x: number, y: number): LuaMultiReturn<[undefined]>
    SetRotation(rotation: Quaternion): LuaMultiReturn<[undefined]>
    SetRotation2D(rotation: number): LuaMultiReturn<[undefined]>
    SetDirection(direction: Vector3): LuaMultiReturn<[undefined]>
    SetScale(scale: number): LuaMultiReturn<[undefined]>
    SetScale(scale: Vector3): LuaMultiReturn<[undefined]>
    SetScale2D(scale: Vector2): LuaMultiReturn<[undefined]>
    SetScale2D(x: number, y: number): LuaMultiReturn<[undefined]>
    SetTransform(position: Vector3, rotation: Quaternion): LuaMultiReturn<[undefined]>
    SetTransform(
      position: Vector3,
      rotation: Quaternion,
      scale: Vector3,
    ): LuaMultiReturn<[undefined]>
    SetTransform(
      position: Vector3,
      rotation: Quaternion,
      scale: number,
    ): LuaMultiReturn<[undefined]>
    SetTransform(transform: Matrix3x4): LuaMultiReturn<[undefined]>
    SetTransform2D(position: Vector2, rotation: number): LuaMultiReturn<[undefined]>
    SetTransform2D(position: Vector2, rotation: number, scale: Vector2): LuaMultiReturn<[undefined]>
    SetTransform2D(position: Vector2, rotation: number, scale: number): LuaMultiReturn<[undefined]>
    SetWorldPosition(position: Vector3): LuaMultiReturn<[undefined]>
    SetWorldPosition2D(position: Vector2): LuaMultiReturn<[undefined]>
    SetWorldPosition2D(x: number, y: number): LuaMultiReturn<[undefined]>
    SetWorldRotation(rotation: Quaternion): LuaMultiReturn<[undefined]>
    SetWorldRotation2D(rotation: number): LuaMultiReturn<[undefined]>
    SetWorldDirection(direction: Vector3): LuaMultiReturn<[undefined]>
    SetWorldScale(scale: number): LuaMultiReturn<[undefined]>
    SetWorldScale(scale: Vector3): LuaMultiReturn<[undefined]>
    SetWorldScale2D(scale: Vector2): LuaMultiReturn<[undefined]>
    SetWorldScale2D(x: number, y: number): LuaMultiReturn<[undefined]>
    SetWorldTransform(position: Vector3, rotation: Quaternion): LuaMultiReturn<[undefined]>
    SetWorldTransform(
      position: Vector3,
      rotation: Quaternion,
      scale: Vector3,
    ): LuaMultiReturn<[undefined]>
    SetWorldTransform(
      position: Vector3,
      rotation: Quaternion,
      scale: number,
    ): LuaMultiReturn<[undefined]>
    SetWorldTransform2D(position: Vector2, rotation: number): LuaMultiReturn<[undefined]>
    SetWorldTransform2D(
      position: Vector2,
      rotation: number,
      scale: Vector2,
    ): LuaMultiReturn<[undefined]>
    SetWorldTransform2D(
      position: Vector2,
      rotation: number,
      scale: number,
    ): LuaMultiReturn<[undefined]>
    Translate(delta: Vector3, space?: TransformSpace): LuaMultiReturn<[undefined]>
    Translate2D(delta: Vector2, space?: TransformSpace): LuaMultiReturn<[undefined]>
    Rotate(delta: Quaternion, space?: TransformSpace): LuaMultiReturn<[undefined]>
    Rotate2D(delta: number, space?: TransformSpace): LuaMultiReturn<[undefined]>
    RotateAround(
      point: Vector3,
      delta: Quaternion,
      space?: TransformSpace,
    ): LuaMultiReturn<[undefined]>
    RotateAround2D(
      point: Vector2,
      delta: number,
      space?: TransformSpace,
    ): LuaMultiReturn<[undefined]>
    Pitch(angle: number, space?: TransformSpace): LuaMultiReturn<[undefined]>
    Yaw(angle: number, space?: TransformSpace): LuaMultiReturn<[undefined]>
    Roll(angle: number, space?: TransformSpace): LuaMultiReturn<[undefined]>
    LookAt(target: Vector3, upAxis?: Vector3, space?: TransformSpace): boolean
    Scale(scale: number): LuaMultiReturn<[undefined]>
    Scale(scale: Vector3): LuaMultiReturn<[undefined]>
    Scale2D(scale: Vector2): LuaMultiReturn<[undefined]>
    SetEnabled(enable: boolean): LuaMultiReturn<[undefined]>
    SetDeepEnabled(enable: boolean): LuaMultiReturn<[undefined]>
    ResetDeepEnabled(): LuaMultiReturn<[undefined]>
    SetEnabledRecursive(enable: boolean): LuaMultiReturn<[undefined]>
    SetOwner(owner: Connection): LuaMultiReturn<[undefined]>
    MarkDirty(): LuaMultiReturn<[undefined]>
    CreateChild(name?: string, mode?: CreateMode, id?: number, temporary?: boolean): Node
    CreateChild(id: number, mode: CreateMode, temporary?: boolean): Node
    CreateTemporaryChild(name?: string, mode?: CreateMode, id?: number): Node
    AddChild(node: Node, index?: number): LuaMultiReturn<[undefined]>
    RemoveChild(node: Node): LuaMultiReturn<[undefined]>
    RemoveAllChildren(): LuaMultiReturn<[undefined]>
    RemoveChildren(
      removeReplicated: boolean,
      removeLocal: boolean,
      recursive: boolean,
    ): LuaMultiReturn<[undefined]>
    RemoveComponent(component: Component): LuaMultiReturn<[undefined]>
    RemoveComponent(type: StringHash | string): LuaMultiReturn<[undefined]>
    RemoveComponent(type: string): LuaMultiReturn<[undefined]>
    RemoveComponents(removeReplicated: boolean, removeLocal: boolean): LuaMultiReturn<[undefined]>
    RemoveComponents(type: string): LuaMultiReturn<[undefined]>
    RemoveAllComponents(): LuaMultiReturn<[undefined]>
    ReorderComponent(component: Component, index: number): LuaMultiReturn<[undefined]>
    Clone(mode?: CreateMode): Node
    Remove(): LuaMultiReturn<[undefined]>
    Dispose(): LuaMultiReturn<[undefined]>
    SetParent(parent: Node): LuaMultiReturn<[undefined]>
    SetVar(key: StringHash | string, value: VariantInput): LuaMultiReturn<[undefined]>
    SetVar(key: string, value: VariantInput): LuaMultiReturn<[undefined]>
    AddListener(component: Component): LuaMultiReturn<[undefined]>
    RemoveListener(component: Component): LuaMultiReturn<[undefined]>
    CloneComponent(component: Component, id?: number): Component
    CloneComponent(component: Component, mode: CreateMode, id?: number): Component
    CreateScriptObject(scriptObjectType: string): LuaScriptObject | undefined
    CreateScriptObject(fileName: string, scriptObjectType: string): LuaScriptObject | undefined
    GetScriptObject(): LuaScriptObject | undefined
    GetScriptObject(scriptObjectType: string): LuaScriptObject | undefined
    GetID(): number
    IsReplicated(): boolean
    GetName(): string
    GetNameHash(): StringHash | string
    GetParent(): Node
    GetScene(): Scene
    IsChildOf(node: Node): boolean
    IsEnabled(): boolean
    IsEnabledSelf(): boolean
    GetOwner(): Connection
    GetPosition(): Vector3
    GetPosition2D(): Vector2
    GetRotation(): Quaternion
    GetRotation2D(): number
    GetDirection(): Vector3
    GetUp(): Vector3
    GetRight(): Vector3
    GetScale(): Vector3
    GetScale2D(): Vector2
    GetTransform(): Matrix3x4
    GetWorldPosition(): Vector3
    GetWorldPosition2D(): Vector2
    GetWorldRotation(): Quaternion
    GetWorldRotation2D(): number
    GetWorldDirection(): Vector3
    GetWorldUp(): Vector3
    GetWorldRight(): Vector3
    GetWorldScale(): Vector3
    GetSignedWorldScale(): Vector3
    GetWorldScale2D(): Vector2
    GetWorldTransform(): Matrix3x4
    LocalToWorld(position: Vector3): Vector3
    LocalToWorld(vector: Vector4): Vector3
    LocalToWorld2D(vector: Vector2): Vector2
    WorldToLocal(position: Vector3): Vector3
    WorldToLocal(vector: Vector4): Vector3
    WorldToLocal2D(vector: Vector2): Vector2
    IsDirty(): boolean
    GetNumChildren(recursive?: boolean): number
    GetChild(name: string, recursive?: boolean): Node
    GetChild(nameHash: StringHash | string, recursive?: boolean): Node
    GetChild(index: number): Node
    GetNumComponents(): number
    GetNumNetworkComponents(): number
    HasComponent(type: StringHash | string): boolean
    HasComponent(type: string): boolean
    GetVar(key: StringHash | string): Variant
    GetVar(key: string): Variant
    GetVars(): VariantMap
    GetChildren(recursive?: boolean): ReadonlyArray<Node>
    GetChildrenWithComponent(type: string, recursive?: boolean): ReadonlyArray<Node>
    LoadXML(source: XMLElement): boolean
    LoadXML(
      source: XMLElement,
      resolver: SceneResolver,
      loadChildren?: boolean,
      rewriteIDs?: boolean,
      mode?: CreateMode,
    ): boolean
    LoadJSON(source: JSONValue): boolean
    LoadJSON(
      source: JSONValue,
      resolver: SceneResolver,
      loadChildren?: boolean,
      rewriteIDs?: boolean,
      mode?: CreateMode,
    ): boolean
    Load(
      source: Deserializer,
      resolver: SceneResolver,
      loadChildren?: boolean,
      rewriteIDs?: boolean,
      mode?: CreateMode,
    ): boolean
    AddComponent(component: Component, id: number, mode: CreateMode): LuaMultiReturn<[undefined]>
    HasTag(tag: string): boolean
    GetTags(): StringVector
    GetChildrenWithTag(tag: string, recursive?: boolean): ReadonlyArray<Node>
    GetChildrenWithName(tag: string, recursive?: boolean): ReadonlyArray<Node>
    SetID(id: number): LuaMultiReturn<[undefined]>
  }
  const Node: {
    (): Node
    /** @noSelf */
    'new'(): Node
  }
}
