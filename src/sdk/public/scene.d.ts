import * as ApiResources from './resources.js';
import * as ApiMath from './math.js';
import { Option } from 'static-oop-for-aot';
/**
 * 场景节点，保存相对父节点的变换，可挂载组件并管理子节点。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class NodeInstance {
    /** 按字符串键保存节点变量。 */
    SetVar(key: string, value: ApiResources.Variant): void;
    /** 按字符串键读取节点上保存的 Variant。 */
    GetVar(key: string): ApiResources.Variant;
    /** 让节点朝向世界空间中的目标点，返回旋转是否成功。 */
    LookAt(...args: [target: ApiMath.Vector3]): boolean;
    /** 让节点朝向目标点，用 upAxis 指定向上方向。space 默认为 TS_WORLD。 */
    LookAt(...args: [target: ApiMath.Vector3, upAxis: ApiMath.Vector3, space?: number]): boolean;
    /** Remove Node component by name. */
    RemoveComponentByName(name: string): void;
    /** Set Node scaled transform2D. */
    SetScaledTransform2D(position: ApiMath.Vector2, rotation: number, scale: ApiMath.Vector2): void;
    /** Set Node uniform transform2D. */
    SetUniformTransform2D(position: ApiMath.Vector2, rotation: number, scale: number): void;
    /** Set Node scaled world transform2D. */
    SetScaledWorldTransform2D(position: ApiMath.Vector2, rotation: number, scale: ApiMath.Vector2): void;
    /** Set Node uniform world transform2D. */
    SetUniformWorldTransform2D(position: ApiMath.Vector2, rotation: number, scale: number): void;
    /** 把局部空间中的四分量向量变换到世界坐标系。 */
    LocalVectorToWorld(vector: ApiMath.Vector4): ApiMath.Vector3;
    /** 把世界空间中的四分量向量变换到局部坐标系。 */
    WorldVectorToLocal(vector: ApiMath.Vector4): ApiMath.Vector3;
    private constructor();
    /** 引擎分配的对象编号。 */
    get ID(): number;
    /** 设置引擎分配的对象编号。 */
    set ID(value: number);
    /** 是否参与网络复制。 */
    get replicated(): boolean;
    /** 对象名称。 */
    get name(): string;
    /** 设置对象名称。 */
    set name(value: string);
    /** 直接父级。 */
    get parent(): Node;
    /** 设置直接父级。 */
    set parent(value: Node);
    /** 所属场景。 */
    get scene(): Scene;
    /** 启用状态。 */
    get enabled(): boolean;
    /** 设置启用状态。 */
    set enabled(value: boolean);
    /** 自身的启用标记。 */
    get enabledSelf(): boolean;
    /** 相对父节点的位置。读取时得到副本，修改后将整个向量写回。 */
    get position(): ApiMath.Vector3;
    /** 写入相对父节点的完整位置向量。 */
    set position(value: ApiMath.Vector3);
    /** 平面坐标中的位置。 */
    get position2D(): ApiMath.Vector2;
    /** 设置平面坐标中的位置。 */
    set position2D(value: ApiMath.Vector2);
    /** 相对父级的旋转。 */
    get rotation(): ApiMath.Quaternion;
    /** 设置相对父级的旋转。 */
    set rotation(value: ApiMath.Quaternion);
    /** 平面内的旋转角度。 */
    get rotation2D(): number;
    /** 设置平面内的旋转角度。 */
    set rotation2D(value: number);
    /** 朝向向量。 */
    get direction(): ApiMath.Vector3;
    /** 设置朝向向量。 */
    set direction(value: ApiMath.Vector3);
    /** 局部坐标系中的上方向向量。 */
    get up(): ApiMath.Vector3;
    /** 局部坐标系中的右方向向量。 */
    get right(): ApiMath.Vector3;
    /** 缩放系数。 */
    get scale(): ApiMath.Vector3;
    /** 设置缩放系数。 */
    set scale(value: ApiMath.Vector3);
    /** 两个坐标轴的缩放系数。 */
    get scale2D(): ApiMath.Vector2;
    /** 设置两个坐标轴的缩放系数。 */
    set scale2D(value: ApiMath.Vector2);
    /** 局部变换矩阵。 */
    get transform(): ApiMath.Matrix3x4;
    /** 设置局部变换矩阵。 */
    set transform(value: ApiMath.Matrix3x4);
    /** 节点在世界坐标系中的位置。读取时得到副本，修改后将整个向量写回。 */
    get worldPosition(): ApiMath.Vector3;
    /** Set the Node world position. */
    set worldPosition(value: ApiMath.Vector3);
    /** The Node world position2D. */
    get worldPosition2D(): ApiMath.Vector2;
    /** Set the Node world position2D. */
    set worldPosition2D(value: ApiMath.Vector2);
    /** 世界坐标系中的旋转。 */
    get worldRotation(): ApiMath.Quaternion;
    /** 设置世界坐标系中的旋转。 */
    set worldRotation(value: ApiMath.Quaternion);
    /** The Node world rotation2D. */
    get worldRotation2D(): number;
    /** Set the Node world rotation2D. */
    set worldRotation2D(value: number);
    /** 世界坐标系中的朝向。 */
    get worldDirection(): ApiMath.Vector3;
    /** 设置世界坐标系中的朝向。 */
    set worldDirection(value: ApiMath.Vector3);
    /** 世界坐标系中的上方向向量。 */
    get worldUp(): ApiMath.Vector3;
    /** 世界坐标系中的右方向向量。 */
    get worldRight(): ApiMath.Vector3;
    /** 世界坐标系中的缩放系数。 */
    get worldScale(): ApiMath.Vector3;
    /** 设置世界坐标系中的缩放系数。 */
    set worldScale(value: ApiMath.Vector3);
    /** The Node signed world scale. */
    get signedWorldScale(): ApiMath.Vector3;
    /** The Node world scale2D. */
    get worldScale2D(): ApiMath.Vector2;
    /** Set the Node world scale2D. */
    set worldScale2D(value: ApiMath.Vector2);
    /** 世界变换矩阵。 */
    get worldTransform(): ApiMath.Matrix3x4;
    /** 是否需要重新计算。 */
    get dirty(): boolean;
    /** 子级数量。 */
    get numChildren(): number;
    /** 挂载的组件数量。 */
    get numComponents(): number;
    /** The Node number of network components. */
    get numNetworkComponents(): number;
    /** 将当前状态以 XML 格式写入目标。 */
    SaveXML(dest: ApiResources.File, ...options: [indentation?: string]): boolean;
    /** 将当前状态以 JSON 格式写入目标。 */
    SaveJSON(dest: ApiResources.File, ...options: [indentation?: string]): boolean;
    /** 更改当前对象的名称。 */
    SetName(name: string): void;
    /** 将标签添加到当前对象。 */
    AddTag(tag: string): void;
    /** Add Node tags. */
    AddTags(tags: string, separator: string): void;
    /** 移除指定标签。 */
    RemoveTag(tag: string): boolean;
    /** 清空当前对象的所有标签。 */
    RemoveAllTags(): void;
    /** 以父节点为参照设置局部位置。 */
    SetPosition(position: ApiMath.Vector3): void;
    /** 设置节点相对父节点的二维位置。 */
    SetPosition2D(position: ApiMath.Vector2): void;
    /** 分别指定节点局部位置的 X 和 Y 分量。 */
    SetPositionXY(x: number, y: number): void;
    /** 设置当前对象的旋转。 */
    SetRotation(rotation: ApiMath.Quaternion): void;
    /** Set Node rotation2D. */
    SetRotation2D(rotation: number): void;
    /** 设置局部坐标系中的朝向。 */
    SetDirection(direction: ApiMath.Vector3): void;
    /** 对三个局部坐标轴应用相同的缩放倍数。 */
    SetUniformScale(scale: number): void;
    /** 分别设置节点在三个局部坐标轴上的缩放倍数。 */
    SetScale(scale: ApiMath.Vector3): void;
    /** Set Node scale2D. */
    SetScale2D(scale: ApiMath.Vector2): void;
    /** Set Node scale XY. */
    SetScaleXY(x: number, y: number): void;
    /** Set Node transform. */
    SetTransform(position: ApiMath.Vector3, rotation: ApiMath.Quaternion): void;
    /** Set Node scaled transform. */
    SetScaledTransform(position: ApiMath.Vector3, rotation: ApiMath.Quaternion, scale: ApiMath.Vector3): void;
    /** Set Node uniform transform. */
    SetUniformTransform(position: ApiMath.Vector3, rotation: ApiMath.Quaternion, scale: number): void;
    /** Set Node transform matrix. */
    SetTransformMatrix(transform: ApiMath.Matrix3x4): void;
    /** Set Node transform2D. */
    SetTransform2D(position: ApiMath.Vector2, rotation: number): void;
    /** 设置世界坐标中的位置，自动换算为相对父节点的局部位置。 */
    SetWorldPosition(position: ApiMath.Vector3): void;
    /** Set Node world position2D. */
    SetWorldPosition2D(position: ApiMath.Vector2): void;
    /** Set Node world position XY. */
    SetWorldPositionXY(x: number, y: number): void;
    /** Set Node world rotation. */
    SetWorldRotation(rotation: ApiMath.Quaternion): void;
    /** Set Node world rotation2D. */
    SetWorldRotation2D(rotation: number): void;
    /** 以世界坐标系指定节点朝向。 */
    SetWorldDirection(direction: ApiMath.Vector3): void;
    /** Set Node uniform world scale. */
    SetUniformWorldScale(scale: number): void;
    /** Set Node world scale. */
    SetWorldScale(scale: ApiMath.Vector3): void;
    /** Set Node world scale2D. */
    SetWorldScale2D(scale: ApiMath.Vector2): void;
    /** Set Node world scale XY. */
    SetWorldScaleXY(x: number, y: number): void;
    /** Set Node world transform. */
    SetWorldTransform(position: ApiMath.Vector3, rotation: ApiMath.Quaternion): void;
    /** Set Node scaled world transform. */
    SetScaledWorldTransform(position: ApiMath.Vector3, rotation: ApiMath.Quaternion, scale: ApiMath.Vector3): void;
    /** Set Node uniform world transform. */
    SetUniformWorldTransform(position: ApiMath.Vector3, rotation: ApiMath.Quaternion, scale: number): void;
    /** Set Node world transform2D. */
    SetWorldTransform2D(position: ApiMath.Vector2, rotation: number): void;
    /** 按指定位移移动节点，默认使用局部坐标系。 */
    Translate(delta: ApiMath.Vector3, ...options: [space?: number]): void;
    /** 沿指定坐标系的 X 和 Y 轴移动节点。 */
    Translate2D(delta: ApiMath.Vector2, ...options: [space?: number]): void;
    /** 对节点叠加旋转，默认使用局部坐标系。 */
    Rotate(delta: ApiMath.Quaternion, ...options: [space?: number]): void;
    /** 在指定坐标系的二维平面中旋转节点。 */
    Rotate2D(delta: number, ...options: [space?: number]): void;
    /** Rotate Node around. */
    RotateAround(point: ApiMath.Vector3, delta: ApiMath.Quaternion, ...options: [space?: number]): void;
    /** Rotate Node around2D. */
    RotateAround2D(point: ApiMath.Vector2, delta: number, ...options: [space?: number]): void;
    /** 绕 X 轴旋转指定角度，默认使用局部坐标系。 */
    Pitch(angle: number, ...options: [space?: number]): void;
    /** 绕 Y 轴旋转指定角度，默认使用局部坐标系。 */
    Yaw(angle: number, ...options: [space?: number]): void;
    /** 绕 Z 轴旋转指定角度，默认使用局部坐标系。 */
    Roll(angle: number, ...options: [space?: number]): void;
    /** Scale Node uniformly. */
    ScaleUniformly(scale: number): void;
    /** 将当前局部缩放与给定向量逐分量相乘。 */
    Scale(scale: ApiMath.Vector3): void;
    /** 在局部平面中叠加指定的缩放倍数。 */
    Scale2D(scale: ApiMath.Vector2): void;
    /** 启用或停用当前对象。 */
    SetEnabled(enable: boolean): void;
    /** Set Node deep enabled. */
    SetDeepEnabled(enable: boolean): void;
    /** Reset Node deep enabled. */
    ResetDeepEnabled(): void;
    /** Set Node enabled recursive. */
    SetEnabledRecursive(enable: boolean): void;
    /** Mark Node dirty. */
    MarkDirty(): void;
    /** 在当前节点上创建组件。返回类型由 type 决定，传入 LOCAL 可只在本端创建。 */
    CreateComponent<T extends keyof ComponentTypes>(type: T, ...options: [mode?: number, id?: number]): ComponentTypes[T];
    /** 返回节点已有的指定类型组件，找不到时创建并返回新组件。 */
    GetOrCreateComponent<T extends keyof ComponentTypes>(type: T, ...options: [mode?: number, id?: number]): ComponentTypes[T];
    /** 按类型名查找组件。recursive 为 true 时也搜索子节点。 */
    GetComponent<T extends keyof ComponentTypes>(type: T, ...options: [recursive?: boolean]): ComponentTypes[T];
    /** 按类型名查找父节点上的组件。recursive 为 true 时继续向上查找。 */
    GetParentComponent<T extends keyof ComponentTypes>(type: T, ...options: [recursive?: boolean]): ComponentTypes[T];
    /** 按类型名收集组件。recursive 为 true 时包含子节点上的匹配项。 */
    GetComponents<T extends keyof ComponentTypes>(type: T, ...options: [recursive?: boolean]): ReadonlyArray<ComponentTypes[T]>;
    /** 在当前节点下创建并返回子节点。联网时传入 LOCAL 可只在本端创建。 */
    CreateChild(...options: [name?: string, mode?: number, id?: number, temporary?: boolean]): Node;
    /** Create Node child by id. */
    CreateChildById(id: number, mode: number, ...options: [temporary?: boolean]): Node;
    /** 创建临时子节点，保存场景时跳过该节点。 */
    CreateTemporaryChild(...options: [name?: string, mode?: number, id?: number]): Node;
    /** Add Node child. */
    AddChild(node: Node, ...options: [index?: number]): void;
    /** Remove Node child. */
    RemoveChild(node: Node): void;
    /** 移除所有子级。 */
    RemoveAllChildren(): void;
    /** Remove Node children. */
    RemoveChildren(removeReplicated: boolean, removeLocal: boolean, recursive: boolean): void;
    /** Remove Node component. */
    RemoveComponent(component: Component): void;
    /** Remove Node components. */
    RemoveComponents(removeReplicated: boolean, removeLocal: boolean): void;
    /** Remove Node all components. */
    RemoveAllComponents(): void;
    /** 将已挂载的组件移到指定索引。 */
    ReorderComponent(component: Component, index: number): void;
    /** 创建当前对象的副本。 */
    Clone(...options: [mode?: number]): Node;
    /** 从父节点移除当前节点。 */
    Remove(): void;
    /** 释放当前对象持有的资源。 */
    Dispose(): void;
    /** Set Node parent. */
    SetParent(parent: Node): void;
    /** Add Node listener. */
    AddListener(component: Component): void;
    /** Remove Node listener. */
    RemoveListener(component: Component): void;
    /** 复制指定的组件，可指定新组件的编号。 */
    CloneComponent(component: Component, ...options: [id?: number]): Component;
    /** 返回对象的引擎编号。 */
    GetID(): number;
    /** 判断是否参与网络复制。 */
    IsReplicated(): boolean;
    /** 返回当前对象的名称。 */
    GetName(): string;
    /** 返回当前对象的直接父级。 */
    GetParent(): Node;
    /** 返回当前对象所属的场景。 */
    GetScene(): Scene;
    /** 检查当前节点是否属于指定的父级。 */
    IsChildOf(node: Node): boolean;
    /** 检查当前对象是否启用。 */
    IsEnabled(): boolean;
    /** 仅读取自身的启用标记，不考虑父级。 */
    IsEnabledSelf(): boolean;
    /** 返回节点相对父节点的位置副本。 */
    GetPosition(): ApiMath.Vector3;
    /** Return Node position2D. */
    GetPosition2D(): ApiMath.Vector2;
    /** 返回当前对象的旋转。 */
    GetRotation(): ApiMath.Quaternion;
    /** Return Node rotation2D. */
    GetRotation2D(): number;
    /** 读取局部坐标系中的朝向。 */
    GetDirection(): ApiMath.Vector3;
    /** Return Node up. */
    GetUp(): ApiMath.Vector3;
    /** Return Node right. */
    GetRight(): ApiMath.Vector3;
    /** 返回当前对象的缩放系数。 */
    GetScale(): ApiMath.Vector3;
    /** Return Node scale2D. */
    GetScale2D(): ApiMath.Vector2;
    /** Return Node transform. */
    GetTransform(): ApiMath.Matrix3x4;
    /** 返回节点在世界坐标系中的位置副本。 */
    GetWorldPosition(): ApiMath.Vector3;
    /** Return Node world position2D. */
    GetWorldPosition2D(): ApiMath.Vector2;
    /** Return Node world rotation. */
    GetWorldRotation(): ApiMath.Quaternion;
    /** Return Node world rotation2D. */
    GetWorldRotation2D(): number;
    /** 读取节点在世界坐标系中的朝向。 */
    GetWorldDirection(): ApiMath.Vector3;
    /** Return Node world up. */
    GetWorldUp(): ApiMath.Vector3;
    /** Return Node world right. */
    GetWorldRight(): ApiMath.Vector3;
    /** Return Node world scale. */
    GetWorldScale(): ApiMath.Vector3;
    /** Return Node signed world scale. */
    GetSignedWorldScale(): ApiMath.Vector3;
    /** Return Node world scale2D. */
    GetWorldScale2D(): ApiMath.Vector2;
    /** Return Node world transform. */
    GetWorldTransform(): ApiMath.Matrix3x4;
    /** 将节点局部坐标中的点转换到世界坐标系。 */
    LocalToWorld(position: ApiMath.Vector3): ApiMath.Vector3;
    /** 将二维局部坐标转换为世界坐标。 */
    LocalToWorld2D(vector: ApiMath.Vector2): ApiMath.Vector2;
    /** 将世界坐标中的点转换到节点局部坐标系。 */
    WorldToLocal(position: ApiMath.Vector3): ApiMath.Vector3;
    /** 将二维世界坐标转换为局部坐标。 */
    WorldToLocal2D(vector: ApiMath.Vector2): ApiMath.Vector2;
    /** 判断是否需要重新计算。 */
    IsDirty(): boolean;
    /** 返回子级数量。 */
    GetNumChildren(...options: [recursive?: boolean]): number;
    /** 按名称查找子节点。recursive 为 true 时继续搜索后代。 */
    GetChild(name: string, ...options: [recursive?: boolean]): Node;
    /** 按子节点在父级中的索引查找。 */
    GetChildByIndex(index: number): Node;
    /** 返回节点挂载的组件数量。 */
    GetNumComponents(): number;
    /** Return Node number of network components. */
    GetNumNetworkComponents(): number;
    /** Check for component on Node. */
    HasComponent(typeValue: string): boolean;
    /** 返回当前对象的子级列表。 */
    GetChildren(...options: [recursive?: boolean]): ReadonlyArray<Node>;
    /** Return Node children with component. */
    GetChildrenWithComponent(typeValue: string, ...options: [recursive?: boolean]): ReadonlyArray<Node>;
    /** 从 JSON 数据恢复当前状态。 */
    LoadJSON(source: ApiResources.JSONValue): boolean;
    /** Add Node component. */
    AddComponent(component: Component, id: number, mode: number): void;
    /** 判断当前对象是否带有指定标签。 */
    HasTag(tag: string): boolean;
    /** Return Node children with tag. */
    GetChildrenWithTag(tag: string, ...options: [recursive?: boolean]): ReadonlyArray<Node>;
    /** Return Node children with name. */
    GetChildrenWithName(tag: string, ...options: [recursive?: boolean]): ReadonlyArray<Node>;
    /** Set Node ID. */
    SetID(id: number): void;
    /** Return Node vars. */
    GetVars(): ApiResources.VariantMap;
    /** 创建独立节点，可通过 AddChild 添加到场景树。 */
    static new(): Node;
    /** 从 XML 数据恢复当前状态。 */
    LoadXML(source: ApiResources.XMLElement): boolean;
    /** 名称的哈希值。 */
    get nameHash(): ApiMath.StringHash;
    /** Remove Node components by type. */
    RemoveComponentsByType(typeValue: string): void;
    /** 按指定的网络复制模式复制组件。 */
    CloneComponentByMode(component: Component, mode: number, ...options: [id?: number]): Component;
    /** Return Node name hash. */
    GetNameHash(): ApiMath.StringHash;
    /** Return Node child by hash. */
    GetChildByHash(nameHash: ApiMath.StringHash, ...options: [recursive?: boolean]): Node;
    /** 返回当前对象的标签列表。 */
    GetTags(): ReadonlyArray<string>;
    /** Remove Node component by hash. */
    RemoveComponentByHash(typeValue: ApiMath.StringHash): void;
    /** Set Node var by hash. */
    SetVarByHash(key: ApiMath.StringHash, value: ApiResources.Variant): void;
    /** Check for component by hash on Node. */
    HasComponentByHash(typeValue: ApiMath.StringHash): boolean;
    /** Return Node var by hash. */
    GetVarByHash(key: ApiMath.StringHash): ApiResources.Variant;
}
/** 场景节点，保存相对父节点的变换，可挂载组件并管理子节点。 */
export type Node = NodeInstance;
/** 创建独立节点，可通过 AddChild 添加到场景树。 */
export declare function Node(): Node;
/**
 * 场景树的根节点。创建后需在游戏中持有引用，以便渲染和更新。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class SceneInstance {
    private constructor();
    /** 设置当前对象的位置。 */
    SetPosition(position: ApiMath.Vector3): void;
    /** 设置当前对象的旋转。 */
    SetRotation(rotation: ApiMath.Quaternion): void;
    /** 设置当前对象的缩放系数。 */
    SetScale(scale: ApiMath.Vector3): void;
    /** Create Scene child. */
    CreateChild(...options: [name?: string, mode?: number, id?: number, temporary?: boolean]): Node;
    /** 返回当前对象的位置。 */
    GetPosition(): ApiMath.Vector3;
    /** 返回当前对象的旋转。 */
    GetRotation(): ApiMath.Quaternion;
    /** 返回当前对象的缩放系数。 */
    GetScale(): ApiMath.Vector3;
    /** Return Scene child. */
    GetChild(name: string, ...options: [recursive?: boolean]): Node;
    /** 返回当前对象的子级列表。 */
    GetChildren(...options: [recursive?: boolean]): ReadonlyArray<Node>;
    /** 在场景根节点查找组件，recursive 为 true 时也搜索后代节点。 */
    GetComponent<T extends keyof ComponentTypes>(type: T, ...options: [recursive?: boolean]): ComponentTypes[T];
    /** 是否参与更新。 */
    get updateEnabled(): boolean;
    /** Enable or disable update for Scene. */
    set updateEnabled(value: boolean);
    /** 是否正在异步加载。 */
    get asyncLoading(): boolean;
    /** The Scene async progress. */
    get asyncProgress(): number;
    /** The Scene async load mode. */
    get asyncLoadMode(): number;
    /** 文件名。 */
    get fileName(): string;
    /** The Scene checksum. */
    get checksum(): number;
    /** The Scene time scale. */
    get timeScale(): number;
    /** Set the Scene time scale. */
    set timeScale(value: number);
    /** The Scene elapsed time. */
    get elapsedTime(): number;
    /** Set the Scene elapsed time. */
    set elapsedTime(value: number);
    /** The Scene smoothing constant. */
    get smoothingConstant(): number;
    /** Set the Scene smoothing constant. */
    set smoothingConstant(value: number);
    /** The Scene snap threshold. */
    get snapThreshold(): number;
    /** Set the Scene snap threshold. */
    set snapThreshold(value: number);
    /** The Scene async loading milliseconds. */
    get asyncLoadingMs(): number;
    /** Set the Scene async loading milliseconds. */
    set asyncLoadingMs(value: number);
    /** 是否在工作线程更新。 */
    get threadedUpdate(): boolean;
    /** The Scene var names attr. */
    get varNamesAttr(): string;
    /** Set the Scene var names attr. */
    set varNamesAttr(value: string);
    /** 从指定数据源加载对象内容。 */
    Load(source: ApiResources.File): boolean;
    /** 保存Scene 的数据。 */
    Save(dest: ApiResources.File): boolean;
    /** 从 XML 数据恢复当前状态。 */
    LoadXML(source: ApiResources.File): boolean;
    /** 将当前状态以 XML 格式写入目标。 */
    SaveXML(dest: ApiResources.File, ...options: [indentation?: string]): boolean;
    /** 从 JSON 数据恢复当前状态。 */
    LoadJSON(source: ApiResources.File): boolean;
    /** 将当前状态以 JSON 格式写入目标。 */
    SaveJSON(dest: ApiResources.File, ...options: [indentation?: string]): boolean;
    /** 从数据源实例化节点并应用给定位置和旋转。 */
    Instantiate(source: ApiResources.File, position: ApiMath.Vector3, rotation: ApiMath.Quaternion, ...options: [mode?: number]): Node;
    /** 从 XML 数据源实例化节点并应用给定位置和旋转。 */
    InstantiateXML(source: ApiResources.File, position: ApiMath.Vector3, rotation: ApiMath.Quaternion, ...options: [mode?: number]): Node;
    /** 从 JSON 数据源实例化节点并应用给定位置和旋转。 */
    InstantiateJSON(source: ApiResources.File, position: ApiMath.Vector3, rotation: ApiMath.Quaternion, ...options: [mode?: number]): Node;
    /** Load Scene async. */
    LoadAsync(file: ApiResources.File, ...options: [mode?: number]): boolean;
    /** Load Scene async XML. */
    LoadAsyncXML(file: ApiResources.File, ...options: [mode?: number]): boolean;
    /** Stop Scene async loading. */
    StopAsyncLoading(): void;
    /** 清空当前内容。 */
    Clear(...options: [clearReplicated?: boolean, clearLocal?: boolean]): void;
    /** Set Scene update enabled. */
    SetUpdateEnabled(enable: boolean): void;
    /** Set Scene time scale. */
    SetTimeScale(scale: number): void;
    /** Set Scene elapsed time. */
    SetElapsedTime(time: number): void;
    /** Set Scene smoothing constant. */
    SetSmoothingConstant(constant: number): void;
    /** Set Scene snap threshold. */
    SetSnapThreshold(threshold: number): void;
    /** Set Scene async loading milliseconds. */
    SetAsyncLoadingMs(ms: number): void;
    /** 返回当前组件所属的节点。 */
    GetNode(id: number): Node;
    /** Check whether Scene is replicated ID. */
    IsReplicatedID(id: number): boolean;
    /** 判断是否参与更新。 */
    IsUpdateEnabled(): boolean;
    /** 判断是否正在异步加载。 */
    IsAsyncLoading(): boolean;
    /** Return Scene async progress. */
    GetAsyncProgress(): number;
    /** Return Scene async load mode. */
    GetAsyncLoadMode(): number;
    /** 从路径中提取不含扩展名的文件名。 */
    GetFileName(): string;
    /** Return Scene checksum. */
    GetChecksum(): number;
    /** Return Scene time scale. */
    GetTimeScale(): number;
    /** Return Scene elapsed time. */
    GetElapsedTime(): number;
    /** Return Scene smoothing constant. */
    GetSmoothingConstant(): number;
    /** Return Scene snap threshold. */
    GetSnapThreshold(): number;
    /** Return Scene async loading milliseconds. */
    GetAsyncLoadingMs(): number;
    /** 按给定的时间间隔推进一次更新。 */
    Update(timeStep: number): void;
    /** Begin Scene threaded update. */
    BeginThreadedUpdate(): void;
    /** End Scene threaded update. */
    EndThreadedUpdate(): void;
    /** Delayed marked dirty on Scene using component. */
    DelayedMarkedDirty(component: Component): void;
    /** 判断是否在工作线程更新。 */
    IsThreadedUpdate(): boolean;
    /** Return Scene free node ID. */
    GetFreeNodeID(mode: number): number;
    /** Return Scene free component ID. */
    GetFreeComponentID(mode: number): number;
    /** Node added on Scene using node. */
    NodeAdded(node: Node): void;
    /** Node removed on Scene using node. */
    NodeRemoved(node: Node): void;
    /** Component added on Scene using component. */
    ComponentAdded(component: Component): void;
    /** Component removed on Scene using component. */
    ComponentRemoved(component: Component): void;
    /** Set Scene var names attr. */
    SetVarNamesAttr(value: string): void;
    /** Return Scene var names attr. */
    GetVarNamesAttr(): string;
    /** Prepare network update on Scene. */
    PrepareNetworkUpdate(): void;
    /** Mark Scene network update. */
    MarkNetworkUpdate(node: Node): void;
    /** Mark Scene replication dirty. */
    MarkReplicationDirty(node: Node): void;
    /** Return Scene nodes with tag. */
    GetNodesWithTag(tag: string): ReadonlyArray<Node>;
    /** Return the scene-owned water query service; works without a Renderer. */
    GetWaterWorld(): WaterWorld;
    /** 创建场景根节点。需持有场景引用以保持其生命周期。 */
    static new(): Scene;
    /** Load Scene by file name. */
    LoadByFileName(fileName: string): boolean;
    /** Save Scene by file name. */
    SaveByFileName(fileName: string): boolean;
    /** Load Scene XML by XML element. */
    LoadXMLByXMLElement(source: ApiResources.XMLElement): boolean;
    /** Load Scene XML by file name. */
    LoadXMLByFileName(fileName: string): boolean;
    /** Load Scene JSON by file name. */
    LoadJSONByFileName(fileName: string): boolean;
    /** Save Scene XML by file name. */
    SaveXMLByFileName(fileName: string, ...options: [indentation?: string]): boolean;
    /** Save Scene JSON by file name. */
    SaveJSONByFileName(fileName: string, ...options: [indentation?: string]): boolean;
    /** 从文件实例化节点并应用给定位置和旋转。 */
    InstantiateByFileName(fileName: string, position: ApiMath.Vector3, rotation: ApiMath.Quaternion, ...options: [mode?: number]): Node;
    /** 从 XML 文件实例化节点并应用给定位置和旋转。 */
    InstantiateXMLByFileName(fileName: string, position: ApiMath.Vector3, rotation: ApiMath.Quaternion, ...options: [mode?: number]): Node;
    /** 从 XML 数据源实例化节点并应用给定位置和旋转。 */
    InstantiateXMLByXMLElement(source: ApiResources.XMLElement, position: ApiMath.Vector3, rotation: ApiMath.Quaternion, ...options: [mode?: number]): Node;
    /** 从 JSON 文件实例化节点并应用给定位置和旋转。 */
    InstantiateJSONByFileName(fileName: string, position: ApiMath.Vector3, rotation: ApiMath.Quaternion, ...options: [mode?: number]): Node;
    /** Load Scene async by file name. */
    LoadAsyncByFileName(fileName: string, ...options: [mode?: number]): boolean;
    /** Load Scene async XML by file name. */
    LoadAsyncXMLByFileName(fileName: string, ...options: [mode?: number]): boolean;
    /** Return Scene var name. */
    GetVarName(hash: string): string;
    /** Mark Scene network update by component. */
    MarkNetworkUpdateByComponent(component: Component): void;
}
/** 场景树的根节点。创建后需在游戏中持有引用，以便渲染和更新。 */
export type Scene = SceneInstance;
/** 创建场景根节点。需持有场景引用以保持其生命周期。 */
export declare function Scene(): Scene;
/**
 * 从所属节点的位置和朝向观察场景，定义透视或正交投影。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class CameraInstance {
    private constructor();
    /** 远裁剪面距离。 */
    get farClip(): number;
    /** 设置远裁剪面距离。 */
    set farClip(value: number);
    /** 近裁剪面距离。 */
    get nearClip(): number;
    /** 设置近裁剪面距离。 */
    set nearClip(value: number);
    /** 垂直视场角，单位为度。 */
    get fov(): number;
    /** 设置垂直视场角，单位为度。 */
    set fov(value: number);
    /** The Camera ortho size. */
    get orthoSize(): number;
    /** Set the Camera ortho size. */
    set orthoSize(value: number);
    /** The Camera aspect ratio. */
    get aspectRatio(): number;
    /** Set the Camera aspect ratio. */
    set aspectRatio(value: number);
    /** The Camera zoom. */
    get zoom(): number;
    /** Set the Camera zoom. */
    set zoom(value: number);
    /** The Camera lod bias. */
    get lodBias(): number;
    /** Set the Camera lod bias. */
    set lodBias(value: number);
    /** The Camera view mask. */
    get viewMask(): number;
    /** Set the Camera view mask. */
    set viewMask(value: number);
    /** The Camera view override flags. */
    get viewOverrideFlags(): number;
    /** Set the Camera view override flags. */
    set viewOverrideFlags(value: number);
    /** The Camera fill mode. */
    get fillMode(): number;
    /** Set the Camera fill mode. */
    set fillMode(value: number);
    /** 是否使用正交投影。 */
    get orthographic(): boolean;
    /** Enable or disable orthographic for Camera. */
    set orthographic(value: boolean);
    /** 是否按视口自动计算宽高比。 */
    get autoAspectRatio(): boolean;
    /** Enable or disable auto aspect ratio for Camera. */
    set autoAspectRatio(value: boolean);
    /** The Camera frustum. */
    get frustum(): ApiMath.Frustum;
    /** The Camera projection. */
    get projection(): ApiMath.Matrix4;
    /** Set the Camera projection. */
    set projection(value: ApiMath.Matrix4);
    /** The Camera gpu projection. */
    get gpuProjection(): ApiMath.Matrix4;
    /** The Camera view. */
    get view(): ApiMath.Matrix3x4;
    /** The Camera half view size. */
    get halfViewSize(): number;
    /** The Camera view space frustum. */
    get viewSpaceFrustum(): ApiMath.Frustum;
    /** The Camera projection offset. */
    get projectionOffset(): ApiMath.Vector2;
    /** Set the Camera projection offset. */
    set projectionOffset(value: ApiMath.Vector2);
    /** 是否启用反射。 */
    get useReflection(): boolean;
    /** Enable or disable use reflection for Camera. */
    set useReflection(value: boolean);
    /** The Camera reflection plane. */
    get reflectionPlane(): ApiMath.Plane;
    /** Set the Camera reflection plane. */
    set reflectionPlane(value: ApiMath.Plane);
    /** 是否使用裁剪平面。 */
    get useClipping(): boolean;
    /** Enable or disable use clipping for Camera. */
    set useClipping(value: boolean);
    /** The Camera clip plane. */
    get clipPlane(): ApiMath.Plane;
    /** Set the Camera clip plane. */
    set clipPlane(value: ApiMath.Plane);
    /** 是否使用反向深度。 */
    get reverseZ(): boolean;
    /** Enable or disable reverse Z for Camera. */
    set reverseZ(value: boolean);
    /** 是否具有有效投影矩阵。 */
    get projectionValid(): boolean;
    /** The Camera effective world transform. */
    get effectiveWorldTransform(): ApiMath.Matrix3x4;
    /** 设置相机近裁剪面距离。 */
    SetNearClip(nearClip: number): void;
    /** 设置相机远裁剪面距离。 */
    SetFarClip(farClip: number): void;
    /** 设置相机的垂直视场角，单位为度。 */
    SetFov(fov: number): void;
    /** Set Camera ortho size. */
    SetOrthoSize(orthoSize: number): void;
    /** Set Camera ortho dimensions. */
    SetOrthoDimensions(orthoSize: ApiMath.Vector2): void;
    /** Set Camera aspect ratio. */
    SetAspectRatio(aspectRatio: number): void;
    /** Set Camera fill mode. */
    SetFillMode(mode: number): void;
    /** Set Camera zoom. */
    SetZoom(zoom: number): void;
    /** Set Camera lod bias. */
    SetLodBias(bias: number): void;
    /** Set Camera view mask. */
    SetViewMask(mask: number): void;
    /** Set Camera view override flags. */
    SetViewOverrideFlags(flags: number): void;
    /** Set Camera orthographic. */
    SetOrthographic(enable: boolean): void;
    /** Set Camera auto aspect ratio. */
    SetAutoAspectRatio(enable: boolean): void;
    /** Set Camera projection offset. */
    SetProjectionOffset(offset: ApiMath.Vector2): void;
    /** Set Camera use reflection. */
    SetUseReflection(enable: boolean): void;
    /** Set Camera reflection plane. */
    SetReflectionPlane(reflectionPlane: ApiMath.Plane): void;
    /** Set Camera use clipping. */
    SetUseClipping(enable: boolean): void;
    /** Set Camera clip plane. */
    SetClipPlane(clipPlane: ApiMath.Plane): void;
    /** Set Camera projection. */
    SetProjection(projection: ApiMath.Matrix4): void;
    /** Set Camera reverse Z. */
    SetReverseZ(enable: boolean): void;
    /** 返回远裁剪面的距离。 */
    GetFarClip(): number;
    /** 返回近裁剪面的距离。 */
    GetNearClip(): number;
    /** 返回相机的垂直视场角，单位为度。 */
    GetFov(): number;
    /** Return Camera ortho size. */
    GetOrthoSize(): number;
    /** Return Camera aspect ratio. */
    GetAspectRatio(): number;
    /** Return Camera zoom. */
    GetZoom(): number;
    /** Return Camera lod bias. */
    GetLodBias(): number;
    /** Return Camera view mask. */
    GetViewMask(): number;
    /** Return Camera view override flags. */
    GetViewOverrideFlags(): number;
    /** Return Camera fill mode. */
    GetFillMode(): number;
    /** 判断是否使用正交投影。 */
    IsOrthographic(): boolean;
    /** Return Camera auto aspect ratio. */
    GetAutoAspectRatio(): boolean;
    /** Return Camera frustum. */
    GetFrustum(): ApiMath.Frustum;
    /** Return Camera projection. */
    GetProjection(): ApiMath.Matrix4;
    /** Return Camera GPU projection. */
    GetGPUProjection(): ApiMath.Matrix4;
    /** 返回关联的视图。 */
    GetView(): ApiMath.Matrix3x4;
    /** Return Camera frustum size. */
    GetFrustumSize(near: ApiMath.Vector3, far: ApiMath.Vector3): void;
    /** Return Camera half view size. */
    GetHalfViewSize(): number;
    /** Return Camera split frustum. */
    GetSplitFrustum(nearClip: number, farClip: number): ApiMath.Frustum;
    /** Return Camera view space frustum. */
    GetViewSpaceFrustum(): ApiMath.Frustum;
    /** Return Camera view space split frustum. */
    GetViewSpaceSplitFrustum(nearClip: number, farClip: number): ApiMath.Frustum;
    /** 从归一化的屏幕坐标生成指向场景的世界空间射线。 */
    GetScreenRay(x: number, y: number): ApiMath.Ray;
    /** 将世界坐标中的点投影到屏幕。 */
    WorldToScreenPoint(worldPos: ApiMath.Vector3): ApiMath.Vector2;
    /** 根据屏幕位置和深度计算世界坐标。 */
    ScreenToWorldPoint(screenPos: ApiMath.Vector3): ApiMath.Vector3;
    /** Return Camera projection offset. */
    GetProjectionOffset(): ApiMath.Vector2;
    /** Return Camera use reflection. */
    GetUseReflection(): boolean;
    /** Return Camera reflection plane. */
    GetReflectionPlane(): ApiMath.Plane;
    /** Return Camera use clipping. */
    GetUseClipping(): boolean;
    /** Return Camera clip plane. */
    GetClipPlane(): ApiMath.Plane;
    /** Return Camera reverse Z. */
    GetReverseZ(): boolean;
    /** Use Camera reverse Z. */
    UseReverseZ(): boolean;
    /** Return Camera farthest depth value. */
    GetFarthestDepthValue(): number;
    /** Return Camera distance. */
    GetDistance(worldPos: ApiMath.Vector3): number;
    /** Return Camera distance squared. */
    GetDistanceSquared(worldPos: ApiMath.Vector3): number;
    /** Return Camera lod distance. */
    GetLodDistance(distance: number, scale: number, bias: number): number;
    /** 判断是否具有有效投影矩阵。 */
    IsProjectionValid(): boolean;
    /** Return Camera effective world transform. */
    GetEffectiveWorldTransform(): ApiMath.Matrix3x4;
}
/** 从所属节点的位置和朝向观察场景，定义透视或正交投影。 */
export type Camera = CameraInstance;
/**
 * 以所在节点的位置和朝向照亮场景。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class LightInstance {
    private constructor();
    /** The Light light type. */
    get lightType(): number;
    /** Set the Light light type. */
    set lightType(value: number);
    /** Whether per vertex is enabled for Light. */
    get perVertex(): boolean;
    /** Enable or disable per vertex for Light. */
    set perVertex(value: boolean);
    /** 绘制颜色。 */
    get color(): ApiMath.Color;
    /** 设置绘制颜色。 */
    set color(value: ApiMath.Color);
    /** The Light temperature. */
    get temperature(): number;
    /** Set the Light temperature. */
    set temperature(value: number);
    /** Whether use temperature is enabled for Light. */
    get useTemperature(): boolean;
    /** Enable or disable use temperature for Light. */
    set useTemperature(value: boolean);
    /** Whether per pixel atmosphere transmittance is enabled for Light. */
    get perPixelAtmosphereTransmittance(): boolean;
    /** Enable or disable per pixel atmosphere transmittance for Light. */
    set perPixelAtmosphereTransmittance(value: boolean);
    /** The Light atmosphere sun disk color scale. */
    get atmosphereSunDiskColorScale(): ApiMath.Color;
    /** Set the Light atmosphere sun disk color scale. */
    set atmosphereSunDiskColorScale(value: ApiMath.Color);
    /** 半径。 */
    get radius(): number;
    /** 设置半径。 */
    set radius(value: number);
    /** The Light soft radius. */
    get softRadius(): number;
    /** Set the Light soft radius. */
    set softRadius(value: number);
    /** 长度。 */
    get length(): number;
    /** 设置长度。 */
    set length(value: number);
    /** The Light source angle. */
    get sourceAngle(): number;
    /** Set the Light source angle. */
    set sourceAngle(value: number);
    /** The Light source width. */
    get sourceWidth(): number;
    /** Set the Light source width. */
    set sourceWidth(value: number);
    /** The Light source height. */
    get sourceHeight(): number;
    /** Set the Light source height. */
    set sourceHeight(value: number);
    /** The Light barn door angle. */
    get barnDoorAngle(): number;
    /** Set the Light barn door angle. */
    set barnDoorAngle(value: number);
    /** The Light barn door length. */
    get barnDoorLength(): number;
    /** Set the Light barn door length. */
    set barnDoorLength(value: number);
    /** Whether use physical values is enabled for Light. */
    get usePhysicalValues(): boolean;
    /** Enable or disable use physical values for Light. */
    set usePhysicalValues(value: boolean);
    /** The Light specular intensity. */
    get specularIntensity(): number;
    /** Set the Light specular intensity. */
    set specularIntensity(value: number);
    /** The Light brightness. */
    get brightness(): number;
    /** Set the Light brightness. */
    set brightness(value: number);
    /** The Light range. */
    get range(): number;
    /** Set the Light range. */
    set range(value: number);
    /** Legacy full spotlight cone angle in degrees,，继承自 outerConeAngle。 */
    get fov(): number;
    /** Set fov for Light. Legacy full spotlight cone angle in degrees,，继承自 outerConeAngle。 */
    set fov(value: number);
    /** The Light aspect ratio. */
    get aspectRatio(): number;
    /** Set the Light aspect ratio. */
    set aspectRatio(value: number);
    /** The Light fade distance. */
    get fadeDistance(): number;
    /** Set the Light fade distance. */
    set fadeDistance(value: number);
    /** The Light shadow fade distance. */
    get shadowFadeDistance(): number;
    /** Set the Light shadow fade distance. */
    set shadowFadeDistance(value: number);
    /** 是否启用了时域阴影。 */
    get temporalShadows(): boolean;
    /** Enable or disable temporal shadows for Light. */
    set temporalShadows(value: boolean);
    /** The Light temporal shadow intervals. */
    get temporalShadowIntervals(): ApiMath.Vector4;
    /** Set the Light temporal shadow intervals. */
    set temporalShadowIntervals(value: ApiMath.Vector4);
    /** The Light temporal shadow padding. */
    get temporalShadowPadding(): number;
    /** Set the Light temporal shadow padding. */
    set temporalShadowPadding(value: number);
    /** The Light temporal shadow blend. */
    get temporalShadowBlend(): number;
    /** Set the Light temporal shadow blend. */
    set temporalShadowBlend(value: number);
    /** Whether temporal shadow dynamic dirty is enabled for Light. */
    get temporalShadowDynamicDirty(): boolean;
    /** Enable or disable temporal shadow dynamic dirty for Light. */
    set temporalShadowDynamicDirty(value: boolean);
    /** Whether affect volumetric fog is enabled for Light. */
    get affectVolumetricFog(): boolean;
    /** Enable or disable affect volumetric fog for Light. */
    set affectVolumetricFog(value: boolean);
    /** The Light volumetric fog intensity. */
    get volumetricFogIntensity(): number;
    /** Set the Light volumetric fog intensity. */
    set volumetricFogIntensity(value: number);
    /** Whether volumetric fog shadows is enabled for Light. */
    get volumetricFogShadows(): boolean;
    /** Enable or disable volumetric fog shadows for Light. */
    set volumetricFogShadows(value: boolean);
    /** The Light shadow intensity. */
    get shadowIntensity(): number;
    /** Set the Light shadow intensity. */
    set shadowIntensity(value: number);
    /** The Light shadow resolution. */
    get shadowResolution(): number;
    /** Set the Light shadow resolution. */
    set shadowResolution(value: number);
    /** The Light shadow near far ratio. */
    get shadowNearFarRatio(): number;
    /** Set the Light shadow near far ratio. */
    set shadowNearFarRatio(value: number);
    /** The Light shadow maximum extrusion. */
    get shadowMaxExtrusion(): number;
    /** Set the Light shadow maximum extrusion. */
    set shadowMaxExtrusion(value: number);
    /** The Light ramp texture. */
    get rampTexture(): ApiResources.Texture;
    /** Set the Light ramp texture. */
    set rampTexture(value: ApiResources.Texture);
    /** The Light shape texture. */
    get shapeTexture(): ApiResources.Texture;
    /** Set the Light shape texture. */
    set shapeTexture(value: ApiResources.Texture);
    /** The Light light function material. */
    get lightFunctionMaterial(): ApiResources.Material;
    /** Set the Light light function material. */
    set lightFunctionMaterial(value: ApiResources.Material);
    /** The Light light function extent. */
    get lightFunctionExtent(): number;
    /** Set the Light light function extent. */
    set lightFunctionExtent(value: number);
    /** The Light light function resolution. */
    get lightFunctionResolution(): number;
    /** Set the Light light function resolution. */
    set lightFunctionResolution(value: number);
    /** Whether light function colored is enabled for Light. */
    get lightFunctionColored(): boolean;
    /** Enable or disable light function colored for Light. */
    set lightFunctionColored(value: boolean);
    /** The Light light function disabled brightness. */
    get lightFunctionDisabledBrightness(): number;
    /** Set the Light light function disabled brightness. */
    set lightFunctionDisabledBrightness(value: number);
    /** The Light frustum. */
    get frustum(): ApiMath.Frustum;
    /** The Light number of shadow splits. */
    get numShadowSplits(): number;
    /** Whether negative is enabled for Light. */
    get negative(): boolean;
    /** The Light effective color. */
    get effectiveColor(): ApiMath.Color;
    /** The Light effective specular intensity. */
    get effectiveSpecularIntensity(): number;
    /** Whether punctual light is enabled for Light. */
    get punctualLight(): boolean;
    /** Enable or disable punctual light for Light. */
    set punctualLight(value: boolean);
    /** The Light inner cone angle. */
    get innerConeAngle(): number;
    /** Set the Light inner cone angle. */
    set innerConeAngle(value: number);
    /** The Light outer cone angle. */
    get outerConeAngle(): number;
    /** Set the Light outer cone angle. */
    set outerConeAngle(value: number);
    /** Set Light light type. */
    SetLightType(typeValue: number): void;
    /** Set Light per vertex. */
    SetPerVertex(enable: boolean): void;
    /** 设置当前使用的颜色。 */
    SetColor(color: ApiMath.Color): void;
    /** Set Light temperature. */
    SetTemperature(temperature: number): void;
    /** Set Light use temperature. */
    SetUseTemperature(enable: boolean): void;
    /** Enable per-pixel atmosphere sunlight for opaque deferred receivers; otherwise use ground transmittance. */
    SetPerPixelAtmosphereTransmittance(enable: boolean): void;
    /** Set the linear atmosphere disk radiance multiplier, independent of surface lighting. */
    SetAtmosphereSunDiskColorScale(color: ApiMath.Color): void;
    /** Set Light radius. */
    SetRadius(redius: number): void;
    /** Set Light soft radius. */
    SetSoftRadius(radius: number): void;
    /** Set Light length. */
    SetLength(length: number): void;
    /** Set the directional source angular diameter in degrees [0, 20]. */
    SetSourceAngle(angle: number): void;
    /** Set Light source width. */
    SetSourceWidth(width: number): void;
    /** Set Light source height. */
    SetSourceHeight(height: number): void;
    /** Set Light barn door angle. */
    SetBarnDoorAngle(angle: number): void;
    /** Set Light barn door length. */
    SetBarnDoorLength(length: number): void;
    /** Set Light use physical values. */
    SetUsePhysicalValues(enable: boolean): void;
    /** Set Light specular intensity. */
    SetSpecularIntensity(intensity: number): void;
    /** Set Light brightness. */
    SetBrightness(brightness: number): void;
    /** Set Light range. */
    SetRange(range: number): void;
    /** Set legacy full spotlight field of view in degrees; the value is backed by the clustered-light outer cone. */
    SetFov(fov: number): void;
    /** Set Light aspect ratio. */
    SetAspectRatio(aspectRatio: number): void;
    /** Set Light fade distance. */
    SetFadeDistance(distance: number): void;
    /** Set Light shadow fade distance. */
    SetShadowFadeDistance(distance: number): void;
    /** Enable directional temporal shadows; unsupported views keep ordinary PCF shadows. */
    SetTemporalShadows(enable: boolean): void;
    /** Return the current temporal shadows setting. */
    GetTemporalShadows(): boolean;
    /** Set integer frame intervals in 1..64; the first cascade always updates each frame. */
    SetTemporalShadowIntervals(intervals: ApiMath.Vector4): void;
    /** Return the current temporal shadow intervals setting. */
    GetTemporalShadowIntervals(): ApiMath.Vector4;
    /** Set far-cascade radius padding in 0..0.5; the default is 0.05. */
    SetTemporalShadowPadding(padding: number): void;
    /** Return the current temporal shadow padding setting. */
    GetTemporalShadowPadding(): number;
    /** Set total relative cascade blend width in 0..0.2; zero disables blending. */
    SetTemporalShadowBlend(blend: number): void;
    /** Return the current temporal shadow blend setting. */
    GetTemporalShadowBlend(): number;
    /** Enable budget-limited caster-change priority; disabled by default. */
    SetTemporalShadowDynamicDirty(enable: boolean): void;
    /** Return the current temporal shadow dynamic dirty setting. */
    GetTemporalShadowDynamicDirty(): boolean;
    /** Set the extra receiver radius a static far-cascade source keeps for later FOV growth, as a fraction in 0..1; the default is 0, where every caster a cascade can draw is also inside its source window. */
    SetTemporalShadowStaticMargin(margin: number): void;
    /** Return the current static source receiver margin. */
    GetTemporalShadowStaticMargin(): number;
    /** Force cached shadow invalidation at the next prepared view. */
    InvalidateTemporalShadows(): void;
    /** Set whether this light injects into volumetric fog (directional, point, spot and rect lights). Default true; has no effect unless the zone enables volumetric fog. */
    SetAffectVolumetricFog(enable: boolean): void;
    /** Return whether this light injects into volumetric fog. */
    GetAffectVolumetricFog(): boolean;
    /** Set the volumetric fog in-scattering multiplier; the default is 1. */
    SetVolumetricFogIntensity(intensity: number): void;
    /** Return the volumetric fog in-scattering multiplier. */
    GetVolumetricFogIntensity(): number;
    /** Set whether the light's shadow map occludes its volumetric fog contribution (light shafts); the default is true. */
    SetVolumetricFogShadows(enable: boolean): void;
    /** Return whether the light's shadow map occludes its volumetric fog contribution. */
    GetVolumetricFogShadows(): boolean;
    /** Set Light shadow intensity. */
    SetShadowIntensity(intensity: number): void;
    /** Set Light shadow resolution. */
    SetShadowResolution(resolution: number): void;
    /** Set Light shadow near far ratio. */
    SetShadowNearFarRatio(nearFarRatio: number): void;
    /** Set Light shadow maximum extrusion. */
    SetShadowMaxExtrusion(extrusion: number): void;
    /** Set Light ramp texture. */
    SetRampTexture(texture: ApiResources.Texture): void;
    /** Set Light shape texture. */
    SetShapeTexture(texture: ApiResources.Texture): void;
    /** Set the light function material (shader_type light_function); directional lights only. Modulates deferred lighting and volumetric fog; forward-lit surfaces are unaffected. */
    SetLightFunctionMaterial(material: ApiResources.Material): void;
    /** Set the side length in meters of the square area the light function map covers, centered on the camera. */
    SetLightFunctionExtent(extent: number): void;
    /** Set the light function map resolution in texels per side (64..4096). */
    SetLightFunctionResolution(resolution: number): void;
    /** Set whether the light function map keeps color (values above 1 allowed) instead of greyscale. */
    SetLightFunctionColored(colored: boolean): void;
    /** Set the multiplier applied outside the light function map (default 1: unchanged light). */
    SetLightFunctionDisabledBrightness(brightness: number): void;
    /** Return Light light type. */
    GetLightType(): number;
    /** Return Light per vertex. */
    GetPerVertex(): boolean;
    /** 返回当前使用的颜色。 */
    GetColor(): ApiMath.Color;
    /** Return Light temperature. */
    GetTemperature(): number;
    /** Return Light use temperature. */
    GetUseTemperature(): boolean;
    /** Return the per-pixel atmospheric sunlight option. */
    GetPerPixelAtmosphereTransmittance(): boolean;
    /** Return the atmosphere disk radiance multiplier. */
    GetAtmosphereSunDiskColorScale(): ApiMath.Color;
    /** Return Light radius. */
    GetRadius(): number;
    /** Return Light soft radius. */
    GetSoftRadius(): number;
    /** Return Light length. */
    GetLength(): number;
    /** Return the directional source angular diameter in degrees. */
    GetSourceAngle(): number;
    /** Return Light source width. */
    GetSourceWidth(): number;
    /** Return Light source height. */
    GetSourceHeight(): number;
    /** Return Light barn door angle. */
    GetBarnDoorAngle(): number;
    /** Return Light barn door length. */
    GetBarnDoorLength(): number;
    /** Return Light use physical values. */
    GetUsePhysicalValues(): boolean;
    /** Return Light specular intensity. */
    GetSpecularIntensity(): number;
    /** Return Light brightness. */
    GetBrightness(): number;
    /** Return Light effective color. */
    GetEffectiveColor(): ApiMath.Color;
    /** Return Light color from temperature. */
    GetColorFromTemperature(): ApiMath.Color;
    /** Return Light effective specular intensity. */
    GetEffectiveSpecularIntensity(): number;
    /** Return Light range. */
    GetRange(): number;
    /** 返回相机的垂直视场角，单位为度。 */
    GetFov(): number;
    /** Return Light aspect ratio. */
    GetAspectRatio(): number;
    /** Return Light fade distance. */
    GetFadeDistance(): number;
    /** Return Light shadow fade distance. */
    GetShadowFadeDistance(): number;
    /** Return Light shadow intensity. */
    GetShadowIntensity(): number;
    /** Return Light shadow resolution. */
    GetShadowResolution(): number;
    /** Return Light shadow near far ratio. */
    GetShadowNearFarRatio(): number;
    /** Return Light shadow maximum extrusion. */
    GetShadowMaxExtrusion(): number;
    /** Return Light ramp texture. */
    GetRampTexture(): ApiResources.Texture;
    /** Return Light shape texture. */
    GetShapeTexture(): ApiResources.Texture;
    /** Return Light light function material. */
    GetLightFunctionMaterial(): ApiResources.Material;
    /** Return Light light function extent. */
    GetLightFunctionExtent(): number;
    /** Return Light light function resolution. */
    GetLightFunctionResolution(): number;
    /** Return Light light function colored. */
    GetLightFunctionColored(): boolean;
    /** Return Light light function disabled brightness. */
    GetLightFunctionDisabledBrightness(): number;
    /** Return Light frustum. */
    GetFrustum(): ApiMath.Frustum;
    /** Return Light number of shadow splits. */
    GetNumShadowSplits(): number;
    /** Check whether Light is negative. */
    IsNegative(): boolean;
    /** Set Light static. */
    SetStatic(flag: boolean): void;
    /** Set Light punctual light. */
    SetPunctualLight(f: boolean): void;
    /** Return Light punctual light. */
    GetPunctualLight(): boolean;
    /** Set Light inner cone angle. */
    SetInnerConeAngle(angle: number): void;
    /** Set Light outer cone angle. */
    SetOuterConeAngle(angle: number): void;
    /** Return Light inner cone angle. */
    GetInnerConeAngle(): number;
    /** Return Light outer cone angle. */
    GetOuterConeAngle(): number;
    /** The Light shadow bias. */
    get shadowBias(): ApiResources.BiasParameters;
    /** The Light shadow cascade. */
    get shadowCascade(): ApiResources.CascadeParameters;
    /** The Light shadow focus. */
    get shadowFocus(): ApiResources.FocusParameters;
    /** Set Light shadow bias. */
    SetShadowBias(parameters: ApiResources.BiasParameters): void;
    /** Set Light shadow cascade. */
    SetShadowCascade(parameters: ApiResources.CascadeParameters): void;
    /** Set Light shadow focus. */
    SetShadowFocus(parameters: ApiResources.FocusParameters): void;
    /** Return Light shadow bias. */
    GetShadowBias(): ApiResources.BiasParameters;
    /** Return Light shadow cascade. */
    GetShadowCascade(): ApiResources.CascadeParameters;
    /** Return Light shadow focus. */
    GetShadowFocus(): ApiResources.FocusParameters;
}
/** 以所在节点的位置和朝向照亮场景。 */
export type Light = LightInstance;
/**
 * 挂载在节点上的组件，可通过 node 访问所属节点。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class ComponentInstance {
    private constructor();
    /** 引擎分配的对象编号。 */
    get ID(): number;
    /** 是否参与网络复制。 */
    get replicated(): boolean;
    /** 启用状态。 */
    get enabled(): boolean;
    /** 设置启用状态。 */
    set enabled(value: boolean);
    /** 是否在考虑父级状态后实际启用。 */
    get enabledEffective(): boolean;
    /** 所属的场景节点。 */
    get node(): Node;
    /** 所属场景。 */
    get scene(): Scene;
    /** 启用或停用当前对象。 */
    SetEnabled(enable: boolean): void;
    /** Remove on Component. */
    Remove(): void;
    /** 释放当前对象持有的资源。 */
    Dispose(): void;
    /** 返回对象的引擎编号。 */
    GetID(): number;
    /** 判断是否参与网络复制。 */
    IsReplicated(): boolean;
    /** 返回当前组件所属的节点。 */
    GetNode(): Node;
    /** 返回当前对象所属的场景。 */
    GetScene(): Scene;
    /** 检查当前对象是否启用。 */
    IsEnabled(): boolean;
    /** 判断是否在考虑父级状态后实际启用。 */
    IsEnabledEffective(): boolean;
    /** 将当前对象的调试几何图形提交给调试渲染器。 */
    DrawDebugGeometry(debug: DebugRenderer, depthTest: boolean): void;
    /** 从当前组件所属节点按类型名查找组件。 */
    GetComponent<T extends keyof ComponentTypes>(type: T): ComponentTypes[T];
}
/** 挂载在节点上的组件，可通过 node 访问所属节点。 */
export type Component = ComponentInstance;
/**
 * 用模型和材质在节点上绘制静态网格。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class StaticModelInstance {
    private constructor();
    /** The StaticModel model. */
    get model(): ApiResources.Model;
    /** Set the StaticModel model. */
    set model(value: ApiResources.Model);
    /** The StaticModel material. */
    get material(): ApiResources.Material;
    /** Set the StaticModel material. */
    set material(value: ApiResources.Material);
    /** The StaticModel bounding box. */
    get boundingBox(): ApiMath.BoundingBox;
    /** The StaticModel number of geometries. */
    get numGeometries(): number;
    /** The StaticModel occlusion lod level. */
    get occlusionLodLevel(): number;
    /** Set the StaticModel occlusion lod level. */
    set occlusionLodLevel(value: number);
    /** Enable the Surface Shader INSTANCE_COLOR input for StaticModel and AnimatedModel. */
    get useInstanceColor(): boolean;
    /** Surface Shader INSTANCE_COLOR input for StaticModel and AnimatedModel. */
    get instanceColor(): ApiMath.Color;
    /** Set instance color for StaticModel. Surface Shader INSTANCE_COLOR input for StaticModel and AnimatedModel. */
    set instanceColor(value: ApiMath.Color);
    /** Surface Shader INSTANCE_CUSTOM data for direct instances of StaticModel. */
    get useInstanceCustomData(): boolean;
    /** Surface Shader INSTANCE_CUSTOM data for direct instances of StaticModel. */
    get instanceCustomData(): ApiMath.Vector4;
    /** Set instance custom data for StaticModel. Surface Shader INSTANCE_CUSTOM data for direct instances of StaticModel. */
    set instanceCustomData(value: ApiMath.Vector4);
    /** 指定要使用的模型资源。 */
    SetModel(model: ApiResources.Model): void;
    /** 指定绘制时使用的材质。 */
    SetMaterial(material: ApiResources.Material): void;
    /** Set StaticModel occlusion lod level. */
    SetOcclusionLodLevel(level: number): void;
    /** Apply StaticModel material list. */
    ApplyMaterialList(...options: [fileName?: string]): void;
    /** 返回当前使用的模型资源。 */
    GetModel(): ApiResources.Model;
    /** Return StaticModel number of geometries. */
    GetNumGeometries(): number;
    /** 返回指定的渲染材质。 */
    GetMaterial(): ApiResources.Material;
    /** Return StaticModel occlusion lod level. */
    GetOcclusionLodLevel(): number;
    /** 判断几何对象相对于 StaticModel 的空间关系，返回相交分类。 */
    IsInside(point: ApiMath.Vector3): boolean;
    /** 判断几何对象相对于 StaticModel 的空间关系，返回相交分类。 */
    IsInsideLocal(point: ApiMath.Vector3): boolean;
    /** Surface Shader INSTANCE_COLOR input for StaticModel and AnimatedModel. */
    SetInstanceColor(color: ApiMath.Color): void;
    /** Surface Shader INSTANCE_COLOR input for StaticModel and AnimatedModel. */
    GetInstanceColor(): ApiMath.Color;
    /** Surface Shader INSTANCE_CUSTOM data for direct instances of StaticModel. */
    SetInstanceCustomData(data: ApiMath.Vector4): void;
    /** Surface Shader INSTANCE_CUSTOM data for direct instances of StaticModel. */
    GetInstanceCustomData(): ApiMath.Vector4;
    /** Set StaticModel material by index and material. */
    SetMaterialByIndexAndMaterial(index: number, material: ApiResources.Material): boolean;
    /** Return StaticModel material by index. */
    GetMaterialByIndex(index: number): ApiResources.Material;
}
/** 用模型和材质在节点上绘制静态网格。 */
export type StaticModel = StaticModelInstance;
/**
 * Animated model，继承自 StaticModel。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class AnimatedModelInstance {
    private constructor();
    /** The AnimatedModel model. */
    get model(): ApiResources.Model;
    /** Set the AnimatedModel model. */
    set model(value: ApiResources.Model);
    /** The AnimatedModel number of animation states. */
    get numAnimationStates(): number;
    /** The AnimatedModel animation lod bias. */
    get animationLodBias(): number;
    /** Set the AnimatedModel animation lod bias. */
    set animationLodBias(value: number);
    /** 是否在不可见时继续更新。 */
    get updateInvisible(): boolean;
    /** Enable or disable update invisible for AnimatedModel. */
    set updateInvisible(value: boolean);
    /** The AnimatedModel number of morphs. */
    get numMorphs(): number;
    /** Whether master is enabled for AnimatedModel. */
    get master(): boolean;
    /** 指定要使用的模型资源。 */
    SetModel(model: ApiResources.Model): void;
    /** Remove AnimatedModel animation state. */
    RemoveAnimationState(animation: ApiResources.Animation): void;
    /** Remove AnimatedModel all animation states. */
    RemoveAllAnimationStates(): void;
    /** Set AnimatedModel animation lod bias. */
    SetAnimationLodBias(bias: number): void;
    /** Set AnimatedModel update invisible. */
    SetUpdateInvisible(enable: boolean): void;
    /** Set AnimatedModel morph weight. */
    SetMorphWeight(name: string, weight: number): void;
    /** Reset AnimatedModel morph weights. */
    ResetMorphWeights(): void;
    /** Return AnimatedModel number of animation states. */
    GetNumAnimationStates(): number;
    /** Return AnimatedModel animation lod bias. */
    GetAnimationLodBias(): number;
    /** Return AnimatedModel update invisible. */
    GetUpdateInvisible(): boolean;
    /** Return AnimatedModel number of morphs. */
    GetNumMorphs(): number;
    /** Return AnimatedModel morph weight. */
    GetMorphWeight(name: string): number;
    /** Check whether AnimatedModel is master. */
    IsMaster(): boolean;
    /** Update AnimatedModel bone bounding box. */
    UpdateBoneBoundingBox(): void;
    /** The AnimatedModel skeleton. */
    get skeleton(): ApiResources.Skeleton;
    /** Add AnimatedModel animation state. */
    AddAnimationState(animation: ApiResources.Animation): AnimationState;
    /** Return AnimatedModel skeleton. */
    GetSkeleton(): ApiResources.Skeleton;
    /** Remove AnimatedModel animation state by animation name. */
    RemoveAnimationStateByAnimationName(animationName: string): void;
    /** Remove AnimatedModel animation state by animation state. */
    RemoveAnimationStateByAnimationState(state: AnimationState): void;
    /** Remove AnimatedModel animation state by index. */
    RemoveAnimationStateByIndex(index: number): void;
    /** Return AnimatedModel animation state. */
    GetAnimationState(animation: ApiResources.Animation): AnimationState;
    /** Return AnimatedModel animation state by animation name. */
    GetAnimationStateByAnimationName(animationName: string): AnimationState;
    /** Return AnimatedModel animation state by index. */
    GetAnimationStateByIndex(index: number): AnimationState;
    /** Remove AnimatedModel animation state by hash. */
    RemoveAnimationStateByHash(animationNameHash: ApiMath.StringHash): void;
    /** Set AnimatedModel morph weight by hash. */
    SetMorphWeightByHash(nameHash: ApiMath.StringHash, weight: number): void;
    /** Set AnimatedModel morph weight by index. */
    SetMorphWeightByIndex(index: number, weight: number): void;
    /** Return AnimatedModel animation state by hash. */
    GetAnimationStateByHash(animationNameHash: ApiMath.StringHash): AnimationState;
    /** Return AnimatedModel morph weight by hash. */
    GetMorphWeightByHash(nameHash: ApiMath.StringHash): number;
    /** Return AnimatedModel morph weight by index. */
    GetMorphWeightByIndex(index: number): number;
}
/** 以 AnimatedModelInstance 访问 AnimatedModel 的属性和实例方法。 */
export type AnimatedModel = AnimatedModelInstance;
/**
 * 参与三维物理模拟的刚体，控制质量、速度和受力。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class RigidBodyInstance {
    private constructor();
    /** The RigidBody physics world. */
    get physicsWorld(): PhysicsWorld;
    /** 刚体质量。 */
    get mass(): number;
    /** 设置刚体质量。 */
    set mass(value: number);
    /** 当前位置。 */
    get position(): ApiMath.Vector3;
    /** 设置当前位置。 */
    set position(value: ApiMath.Vector3);
    /** 相对父级的旋转。 */
    get rotation(): ApiMath.Quaternion;
    /** 设置相对父级的旋转。 */
    set rotation(value: ApiMath.Quaternion);
    /** 线速度。 */
    get linearVelocity(): ApiMath.Vector3;
    /** 设置线速度。 */
    set linearVelocity(value: ApiMath.Vector3);
    /** The RigidBody linear factor. */
    get linearFactor(): ApiMath.Vector3;
    /** Set the RigidBody linear factor. */
    set linearFactor(value: ApiMath.Vector3);
    /** The RigidBody linear rest threshold. */
    get linearRestThreshold(): number;
    /** Set the RigidBody linear rest threshold. */
    set linearRestThreshold(value: number);
    /** The RigidBody linear damping. */
    get linearDamping(): number;
    /** Set the RigidBody linear damping. */
    set linearDamping(value: number);
    /** 角速度。 */
    get angularVelocity(): ApiMath.Vector3;
    /** 设置角速度。 */
    set angularVelocity(value: ApiMath.Vector3);
    /** The RigidBody angular factor. */
    get angularFactor(): ApiMath.Vector3;
    /** Set the RigidBody angular factor. */
    set angularFactor(value: ApiMath.Vector3);
    /** The RigidBody angular rest threshold. */
    get angularRestThreshold(): number;
    /** Set the RigidBody angular rest threshold. */
    set angularRestThreshold(value: number);
    /** The RigidBody angular damping. */
    get angularDamping(): number;
    /** Set the RigidBody angular damping. */
    set angularDamping(value: number);
    /** The RigidBody friction. */
    get friction(): number;
    /** Set the RigidBody friction. */
    set friction(value: number);
    /** The RigidBody anisotropic friction. */
    get anisotropicFriction(): ApiMath.Vector3;
    /** Set the RigidBody anisotropic friction. */
    set anisotropicFriction(value: ApiMath.Vector3);
    /** The RigidBody rolling friction. */
    get rollingFriction(): number;
    /** Set the RigidBody rolling friction. */
    set rollingFriction(value: number);
    /** The RigidBody restitution. */
    get restitution(): number;
    /** Set the RigidBody restitution. */
    set restitution(value: number);
    /** The RigidBody contact processing threshold. */
    get contactProcessingThreshold(): number;
    /** Set the RigidBody contact processing threshold. */
    set contactProcessingThreshold(value: number);
    /** The RigidBody ccd radius. */
    get ccdRadius(): number;
    /** Set the RigidBody ccd radius. */
    set ccdRadius(value: number);
    /** The RigidBody ccd motion threshold. */
    get ccdMotionThreshold(): number;
    /** Set the RigidBody ccd motion threshold. */
    set ccdMotionThreshold(value: number);
    /** 是否受重力影响。 */
    get useGravity(): boolean;
    /** Enable or disable use gravity for RigidBody. */
    set useGravity(value: boolean);
    /** The RigidBody gravity override. */
    get gravityOverride(): ApiMath.Vector3;
    /** Set the RigidBody gravity override. */
    set gravityOverride(value: ApiMath.Vector3);
    /** The RigidBody center of mass. */
    get centerOfMass(): ApiMath.Vector3;
    /** 是否为运动学刚体。 */
    get kinematic(): boolean;
    /** Enable or disable kinematic for RigidBody. */
    set kinematic(value: boolean);
    /** 是否仅作为触发器。 */
    get trigger(): boolean;
    /** Enable or disable trigger for RigidBody. */
    set trigger(value: boolean);
    /** 是否处于活动状态。 */
    get active(): boolean;
    /** The RigidBody collision layer. */
    get collisionLayer(): number;
    /** Set the RigidBody collision layer. */
    set collisionLayer(value: number);
    /** The RigidBody collision mask. */
    get collisionMask(): number;
    /** Set the RigidBody collision mask. */
    set collisionMask(value: number);
    /** The RigidBody collision event mode. */
    get collisionEventMode(): number;
    /** Set the RigidBody collision event mode. */
    set collisionEventMode(value: number);
    /** 设置刚体质量。 */
    SetMass(mass: number): void;
    /** 设置当前对象的位置。 */
    SetPosition(position: ApiMath.Vector3): void;
    /** 设置当前对象的旋转。 */
    SetRotation(rotation: ApiMath.Quaternion): void;
    /** Set RigidBody transform. */
    SetTransform(position: ApiMath.Vector3, rotation: ApiMath.Quaternion): void;
    /** 设置刚体的线速度。 */
    SetLinearVelocity(velocity: ApiMath.Vector3): void;
    /** Set RigidBody linear factor. */
    SetLinearFactor(factor: ApiMath.Vector3): void;
    /** Set RigidBody linear rest threshold. */
    SetLinearRestThreshold(threshold: number): void;
    /** Set RigidBody linear damping. */
    SetLinearDamping(damping: number): void;
    /** 设置当前的角速度。 */
    SetAngularVelocity(angularVelocity: ApiMath.Vector3): void;
    /** Set RigidBody angular factor. */
    SetAngularFactor(factor: ApiMath.Vector3): void;
    /** Set RigidBody angular rest threshold. */
    SetAngularRestThreshold(threshold: number): void;
    /** Set RigidBody angular damping. */
    SetAngularDamping(factor: number): void;
    /** Set RigidBody friction. */
    SetFriction(friction: number): void;
    /** Set RigidBody anisotropic friction. */
    SetAnisotropicFriction(friction: ApiMath.Vector3): void;
    /** Set RigidBody rolling friction. */
    SetRollingFriction(friction: number): void;
    /** Set RigidBody restitution. */
    SetRestitution(restitution: number): void;
    /** Set RigidBody contact processing threshold. */
    SetContactProcessingThreshold(threshold: number): void;
    /** Set RigidBody ccd radius. */
    SetCcdRadius(radius: number): void;
    /** Set RigidBody ccd motion threshold. */
    SetCcdMotionThreshold(threshold: number): void;
    /** Set RigidBody use gravity. */
    SetUseGravity(enable: boolean): void;
    /** Set RigidBody gravity override. */
    SetGravityOverride(gravity: ApiMath.Vector3): void;
    /** Set RigidBody kinematic. */
    SetKinematic(enable: boolean): void;
    /** Set RigidBody trigger. */
    SetTrigger(enable: boolean): void;
    /** Set RigidBody collision layer. */
    SetCollisionLayer(layer: number): void;
    /** Set RigidBody collision mask. */
    SetCollisionMask(mask: number): void;
    /** Set RigidBody collision layer and mask. */
    SetCollisionLayerAndMask(layer: number, mask: number): void;
    /** Set RigidBody collision event mode. */
    SetCollisionEventMode(mode: number): void;
    /** Disable RigidBody mass update. */
    DisableMassUpdate(): void;
    /** Enable RigidBody mass update. */
    EnableMassUpdate(): void;
    /** 对刚体施加力。 */
    ApplyForce(force: ApiMath.Vector3): void;
    /** 向刚体施加力矩。 */
    ApplyTorque(torque: ApiMath.Vector3): void;
    /** 向刚体施加冲量。 */
    ApplyImpulse(impulse: ApiMath.Vector3): void;
    /** Apply RigidBody torque impulse. */
    ApplyTorqueImpulse(torque: ApiMath.Vector3): void;
    /** Reset RigidBody forces. */
    ResetForces(): void;
    /** Activate on RigidBody. */
    Activate(): void;
    /** Re add body to world on RigidBody. */
    ReAddBodyToWorld(): void;
    /** Return RigidBody physics world. */
    GetPhysicsWorld(): PhysicsWorld;
    /** 返回刚体质量。 */
    GetMass(): number;
    /** 返回当前对象的位置。 */
    GetPosition(): ApiMath.Vector3;
    /** 返回当前对象的旋转。 */
    GetRotation(): ApiMath.Quaternion;
    /** 读取刚体当前的线速度。 */
    GetLinearVelocity(): ApiMath.Vector3;
    /** Return RigidBody linear factor. */
    GetLinearFactor(): ApiMath.Vector3;
    /** Return RigidBody velocity at point. */
    GetVelocityAtPoint(position: ApiMath.Vector3): ApiMath.Vector3;
    /** Return RigidBody linear rest threshold. */
    GetLinearRestThreshold(): number;
    /** Return RigidBody linear damping. */
    GetLinearDamping(): number;
    /** 读取当前的角速度。 */
    GetAngularVelocity(): ApiMath.Vector3;
    /** Return RigidBody angular factor. */
    GetAngularFactor(): ApiMath.Vector3;
    /** Return RigidBody angular rest threshold. */
    GetAngularRestThreshold(): number;
    /** Return RigidBody angular damping. */
    GetAngularDamping(): number;
    /** Return RigidBody friction. */
    GetFriction(): number;
    /** Return RigidBody anisotropic friction. */
    GetAnisotropicFriction(): ApiMath.Vector3;
    /** Return RigidBody rolling friction. */
    GetRollingFriction(): number;
    /** Return RigidBody restitution. */
    GetRestitution(): number;
    /** Return RigidBody contact processing threshold. */
    GetContactProcessingThreshold(): number;
    /** Return RigidBody ccd radius. */
    GetCcdRadius(): number;
    /** Return RigidBody ccd motion threshold. */
    GetCcdMotionThreshold(): number;
    /** Return RigidBody use gravity. */
    GetUseGravity(): boolean;
    /** Return RigidBody gravity override. */
    GetGravityOverride(): ApiMath.Vector3;
    /** Return RigidBody center of mass. */
    GetCenterOfMass(): ApiMath.Vector3;
    /** 判断是否为运动学刚体。 */
    IsKinematic(): boolean;
    /** 判断是否仅作为触发器。 */
    IsTrigger(): boolean;
    /** 判断是否处于活动状态。 */
    IsActive(): boolean;
    /** Return RigidBody collision layer. */
    GetCollisionLayer(): number;
    /** Return RigidBody collision mask. */
    GetCollisionMask(): number;
    /** Return RigidBody collision event mode. */
    GetCollisionEventMode(): number;
    /** 创建使用默认参数的 RigidBody。 */
    static new(): RigidBody;
    /** Apply RigidBody force by vector3. */
    ApplyForceByVector3(force: ApiMath.Vector3, position: ApiMath.Vector3): void;
    /** Apply RigidBody impulse by vector3. */
    ApplyImpulseByVector3(impulse: ApiMath.Vector3, position: ApiMath.Vector3): void;
}
/** 参与三维物理模拟的刚体，控制质量、速度和受力。 */
export type RigidBody = RigidBodyInstance;
/** 创建使用默认参数的 RigidBody。 */
export declare function RigidBody(): RigidBody;
/**
 * Collision shape，继承自 Component。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class CollisionShapeInstance {
    private constructor();
    /** The CollisionShape physics world. */
    get physicsWorld(): PhysicsWorld;
    /** The CollisionShape shape type. */
    get shapeType(): number;
    /** Set the CollisionShape shape type. */
    set shapeType(value: number);
    /** 尺寸或大小。 */
    get size(): ApiMath.Vector3;
    /** 设置尺寸或大小。 */
    set size(value: ApiMath.Vector3);
    /** 当前位置。 */
    get position(): ApiMath.Vector3;
    /** 设置当前位置。 */
    set position(value: ApiMath.Vector3);
    /** 相对父级的旋转。 */
    get rotation(): ApiMath.Quaternion;
    /** 设置相对父级的旋转。 */
    set rotation(value: ApiMath.Quaternion);
    /** The CollisionShape margin. */
    get margin(): number;
    /** Set the CollisionShape margin. */
    set margin(value: number);
    /** The CollisionShape model. */
    get model(): ApiResources.Model;
    /** Set the CollisionShape model. */
    set model(value: ApiResources.Model);
    /** The CollisionShape lod level. */
    get lodLevel(): number;
    /** Set the CollisionShape lod level. */
    set lodLevel(value: number);
    /** The CollisionShape world bounding box. */
    get worldBoundingBox(): ApiMath.BoundingBox;
    /** Set CollisionShape terrain. */
    SetTerrain(...options: [lodLevel?: number]): void;
    /** Set CollisionShape shape type. */
    SetShapeType(typeValue: number): void;
    /** Set CollisionShape size. */
    SetSize(size: ApiMath.Vector3): void;
    /** 设置当前对象的位置。 */
    SetPosition(position: ApiMath.Vector3): void;
    /** 设置当前对象的旋转。 */
    SetRotation(rotation: ApiMath.Quaternion): void;
    /** Set CollisionShape transform. */
    SetTransform(position: ApiMath.Vector3, rotation: ApiMath.Quaternion): void;
    /** Set CollisionShape margin. */
    SetMargin(margin: number): void;
    /** 指定要使用的模型资源。 */
    SetModel(model: ApiResources.Model): void;
    /** Set CollisionShape lod level. */
    SetLodLevel(lodLevel: number): void;
    /** Return CollisionShape physics world. */
    GetPhysicsWorld(): PhysicsWorld;
    /** Return CollisionShape shape type. */
    GetShapeType(): number;
    /** 返回当前大小。 */
    GetSize(): ApiMath.Vector3;
    /** 返回当前对象的位置。 */
    GetPosition(): ApiMath.Vector3;
    /** 返回当前对象的旋转。 */
    GetRotation(): ApiMath.Quaternion;
    /** Return CollisionShape margin. */
    GetMargin(): number;
    /** 返回当前使用的模型资源。 */
    GetModel(): ApiResources.Model;
    /** Return CollisionShape lod level. */
    GetLodLevel(): number;
    /** Return CollisionShape world bounding box. */
    GetWorldBoundingBox(): ApiMath.BoundingBox;
    /** The CollisionShape model attr. */
    get modelAttr(): ApiResources.ResourceRef;
    /** 创建使用默认参数的 CollisionShape。 */
    static new(): CollisionShape;
    /** Set CollisionShape box. */
    SetBox(...args: [size: ApiMath.Vector3]): void;
    /** Set CollisionShape box. */
    SetBox(...args: [size: ApiMath.Vector3, position: ApiMath.Vector3]): void;
    /** Set CollisionShape box. */
    SetBox(...args: [size: ApiMath.Vector3, position: ApiMath.Vector3, rotation: ApiMath.Quaternion]): void;
    /** Set CollisionShape sphere. */
    SetSphere(...args: [diameter: number]): void;
    /** Set CollisionShape sphere. */
    SetSphere(...args: [diameter: number, position: ApiMath.Vector3]): void;
    /** Set CollisionShape sphere. */
    SetSphere(...args: [diameter: number, position: ApiMath.Vector3, rotation: ApiMath.Quaternion]): void;
    /** Set CollisionShape static plane. */
    SetStaticPlane(...args: []): void;
    /** Set CollisionShape static plane. */
    SetStaticPlane(...args: [position: ApiMath.Vector3]): void;
    /** Set CollisionShape static plane. */
    SetStaticPlane(...args: [position: ApiMath.Vector3, rotation: ApiMath.Quaternion]): void;
    /** Set CollisionShape cylinder. */
    SetCylinder(...args: [diameter: number, height: number]): void;
    /** Set CollisionShape cylinder. */
    SetCylinder(...args: [diameter: number, height: number, position: ApiMath.Vector3]): void;
    /** Set CollisionShape cylinder. */
    SetCylinder(...args: [
        diameter: number,
        height: number,
        position: ApiMath.Vector3,
        rotation: ApiMath.Quaternion
    ]): void;
    /** Set CollisionShape capsule. */
    SetCapsule(...args: [diameter: number, height: number]): void;
    /** Set CollisionShape capsule. */
    SetCapsule(...args: [diameter: number, height: number, position: ApiMath.Vector3]): void;
    /** Set CollisionShape capsule. */
    SetCapsule(...args: [
        diameter: number,
        height: number,
        position: ApiMath.Vector3,
        rotation: ApiMath.Quaternion
    ]): void;
    /** Set CollisionShape cone. */
    SetCone(...args: [diameter: number, height: number]): void;
    /** Set CollisionShape cone. */
    SetCone(...args: [diameter: number, height: number, position: ApiMath.Vector3]): void;
    /** Set CollisionShape cone. */
    SetCone(...args: [
        diameter: number,
        height: number,
        position: ApiMath.Vector3,
        rotation: ApiMath.Quaternion
    ]): void;
    /** Set CollisionShape triangle mesh. */
    SetTriangleMesh(...args: [model: ApiResources.Model]): void;
    /** Set CollisionShape triangle mesh. */
    SetTriangleMesh(...args: [model: ApiResources.Model, lodLevel: number]): void;
    /** Set CollisionShape triangle mesh. */
    SetTriangleMesh(...args: [model: ApiResources.Model, lodLevel: number, scale: ApiMath.Vector3]): void;
    /** Set CollisionShape triangle mesh. */
    SetTriangleMesh(...args: [
        model: ApiResources.Model,
        lodLevel: number,
        scale: ApiMath.Vector3,
        position: ApiMath.Vector3
    ]): void;
    /** Set CollisionShape triangle mesh. */
    SetTriangleMesh(...args: [
        model: ApiResources.Model,
        lodLevel: number,
        scale: ApiMath.Vector3,
        position: ApiMath.Vector3,
        rotation: ApiMath.Quaternion
    ]): void;
    /** Set CollisionShape custom triangle mesh. */
    SetCustomTriangleMesh(...args: [custom: CustomGeometry]): void;
    /** Set CollisionShape custom triangle mesh. */
    SetCustomTriangleMesh(...args: [custom: CustomGeometry, scale: ApiMath.Vector3]): void;
    /** Set CollisionShape custom triangle mesh. */
    SetCustomTriangleMesh(...args: [custom: CustomGeometry, scale: ApiMath.Vector3, position: ApiMath.Vector3]): void;
    /** Set CollisionShape custom triangle mesh. */
    SetCustomTriangleMesh(...args: [
        custom: CustomGeometry,
        scale: ApiMath.Vector3,
        position: ApiMath.Vector3,
        rotation: ApiMath.Quaternion
    ]): void;
    /** Set CollisionShape convex hull. */
    SetConvexHull(...args: [model: ApiResources.Model]): void;
    /** Set CollisionShape convex hull. */
    SetConvexHull(...args: [model: ApiResources.Model, lodLevel: number]): void;
    /** Set CollisionShape convex hull. */
    SetConvexHull(...args: [model: ApiResources.Model, lodLevel: number, scale: ApiMath.Vector3]): void;
    /** Set CollisionShape convex hull. */
    SetConvexHull(...args: [
        model: ApiResources.Model,
        lodLevel: number,
        scale: ApiMath.Vector3,
        position: ApiMath.Vector3
    ]): void;
    /** Set CollisionShape convex hull. */
    SetConvexHull(...args: [
        model: ApiResources.Model,
        lodLevel: number,
        scale: ApiMath.Vector3,
        position: ApiMath.Vector3,
        rotation: ApiMath.Quaternion
    ]): void;
    /** Set CollisionShape custom convex hull. */
    SetCustomConvexHull(...args: [custom: CustomGeometry]): void;
    /** Set CollisionShape custom convex hull. */
    SetCustomConvexHull(...args: [custom: CustomGeometry, scale: ApiMath.Vector3]): void;
    /** Set CollisionShape custom convex hull. */
    SetCustomConvexHull(...args: [custom: CustomGeometry, scale: ApiMath.Vector3, position: ApiMath.Vector3]): void;
    /** Set CollisionShape custom convex hull. */
    SetCustomConvexHull(...args: [
        custom: CustomGeometry,
        scale: ApiMath.Vector3,
        position: ApiMath.Vector3,
        rotation: ApiMath.Quaternion
    ]): void;
}
/** 以 CollisionShapeInstance 访问 CollisionShape 的属性和实例方法。 */
export type CollisionShape = CollisionShapeInstance;
/** 创建使用默认参数的 CollisionShape。 */
export declare function CollisionShape(): CollisionShape;
/**
 * 管理场景中的三维物理模拟、碰撞和射线查询。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class PhysicsWorldInstance {
    private constructor();
    /** 重力加速度。 */
    get gravity(): ApiMath.Vector3;
    /** 设置重力加速度。 */
    set gravity(value: ApiMath.Vector3);
    /** The PhysicsWorld maximum sub steps. */
    get maxSubSteps(): number;
    /** Set the PhysicsWorld maximum sub steps. */
    set maxSubSteps(value: number);
    /** The PhysicsWorld number of iterations. */
    get numIterations(): number;
    /** Set the PhysicsWorld number of iterations. */
    set numIterations(value: number);
    /** 是否参与更新。 */
    get updateEnabled(): boolean;
    /** Enable or disable update for PhysicsWorld. */
    set updateEnabled(value: boolean);
    /** 是否启用了插值。 */
    get interpolation(): boolean;
    /** Enable or disable interpolation for PhysicsWorld. */
    set interpolation(value: boolean);
    /** Whether internal edge is enabled for PhysicsWorld. */
    get internalEdge(): boolean;
    /** Enable or disable internal edge for PhysicsWorld. */
    set internalEdge(value: boolean);
    /** Whether split impulse is enabled for PhysicsWorld. */
    get splitImpulse(): boolean;
    /** Enable or disable split impulse for PhysicsWorld. */
    set splitImpulse(value: boolean);
    /** The PhysicsWorld fps. */
    get fps(): number;
    /** Set the PhysicsWorld fps. */
    set fps(value: number);
    /** The PhysicsWorld maximum network angular velocity. */
    get maxNetworkAngularVelocity(): number;
    /** Set the PhysicsWorld maximum network angular velocity. */
    set maxNetworkAngularVelocity(value: number);
    /** 按给定的时间间隔推进一次更新。 */
    Update(timeStep: number): void;
    /** Update PhysicsWorld collisions. */
    UpdateCollisions(): void;
    /** Set PhysicsWorld fps. */
    SetFps(fps: number): void;
    /** 设置物理模拟的重力加速度。 */
    SetGravity(gravity: ApiMath.Vector3): void;
    /** Set PhysicsWorld maximum sub steps. */
    SetMaxSubSteps(num: number): void;
    /** Set PhysicsWorld number of iterations. */
    SetNumIterations(num: number): void;
    /** Set PhysicsWorld update enabled. */
    SetUpdateEnabled(enable: boolean): void;
    /** Set PhysicsWorld interpolation. */
    SetInterpolation(enable: boolean): void;
    /** Set PhysicsWorld internal edge. */
    SetInternalEdge(enable: boolean): void;
    /** Set PhysicsWorld split impulse. */
    SetSplitImpulse(enable: boolean): void;
    /** Set PhysicsWorld maximum network angular velocity. */
    SetMaxNetworkAngularVelocity(velocity: number): void;
    /** Return PhysicsWorld rigid bodies. */
    GetRigidBodies(sphere: ApiMath.Sphere, ...options: [collisionMask?: number]): ReadonlyArray<RigidBody>;
    /** Return PhysicsWorld colliding bodies. */
    GetCollidingBodies(body: RigidBody): ReadonlyArray<RigidBody>;
    /** 将当前对象的调试几何图形提交给调试渲染器。 */
    DrawDebugGeometry(depthTest: boolean): void;
    /** Remove PhysicsWorld cached geometry. */
    RemoveCachedGeometry(model: ApiResources.Model): void;
    /** 读取物理模拟的重力加速度。 */
    GetGravity(): ApiMath.Vector3;
    /** Return PhysicsWorld maximum sub steps. */
    GetMaxSubSteps(): number;
    /** Return PhysicsWorld number of iterations. */
    GetNumIterations(): number;
    /** 判断是否参与更新。 */
    IsUpdateEnabled(): boolean;
    /** Return PhysicsWorld interpolation. */
    GetInterpolation(): boolean;
    /** Return PhysicsWorld internal edge. */
    GetInternalEdge(): boolean;
    /** Return PhysicsWorld split impulse. */
    GetSplitImpulse(): boolean;
    /** Return PhysicsWorld fps. */
    GetFps(): number;
    /** Return PhysicsWorld maximum network angular velocity. */
    GetMaxNetworkAngularVelocity(): number;
    /** 沿射线查询命中的对象。 */
    Raycast(ray: ApiMath.Ray, maxDistance: number, ...options: [collisionMask?: number]): ReadonlyArray<PhysicsRaycastResult>;
    /** 沿射线查找最近的命中对象。 */
    RaycastSingle(ray: ApiMath.Ray, maxDistance: number, ...options: [collisionMask?: number]): PhysicsRaycastResult;
    /** 分段检测射线，返回最近的命中结果。 */
    RaycastSingleSegmented(ray: ApiMath.Ray, maxDistance: number, segmentDistance: number, ...options: [collisionMask?: number, overlapDistance?: number]): PhysicsRaycastResult;
    /** 沿射线扫掠指定半径的球体并查询碰撞。 */
    SphereCast(ray: ApiMath.Ray, radius: number, maxDistance: number, ...options: [collisionMask?: number]): PhysicsRaycastResult;
    /** 在起始姿态与目标姿态之间扫掠凸形状并查询碰撞。 */
    ConvexCast(shape: CollisionShape, startPos: ApiMath.Vector3, startRot: ApiMath.Quaternion, endPos: ApiMath.Vector3, endRot: ApiMath.Quaternion, ...options: [collisionMask?: number]): PhysicsRaycastResult;
    /** 创建使用默认参数的 PhysicsWorld。 */
    static new(): PhysicsWorld;
    /** Return PhysicsWorld rigid bodies by bounding box. */
    GetRigidBodiesByBoundingBox(box: ApiMath.BoundingBox, ...options: [collisionMask?: number]): ReadonlyArray<RigidBody>;
    /** Return PhysicsWorld rigid bodies by rigid body. */
    GetRigidBodiesByRigidBody(body: RigidBody): ReadonlyArray<RigidBody>;
}
/** 管理场景中的三维物理模拟、碰撞和射线查询。 */
export type PhysicsWorld = PhysicsWorldInstance;
/** 创建使用默认参数的 PhysicsWorld。 */
export declare function PhysicsWorld(): PhysicsWorld;
/**
 * 在节点上播放、混合和停止动画。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class AnimationControllerInstance {
    private constructor();
    /**
     * Play on AnimationController using name, layer, looped, fadeInTime.
     * @param layer - unsigned char
     */
    Play(name: string, layer: number, looped: boolean, ...options: [fadeInTime?: number]): boolean;
    /**
     * Play AnimationController exclusive.
     * @param layer - unsigned char
     */
    PlayExclusive(name: string, layer: number, looped: boolean, ...options: [fadeTime?: number]): boolean;
    /** 停止指定内容的播放。 */
    Stop(name: string, ...options: [fadeOutTime?: number]): boolean;
    /**
     * Stop AnimationController layer.
     * @param layer - unsigned char
     */
    StopLayer(layer: number, ...options: [fadeOutTime?: number]): void;
    /** Stop AnimationController all. */
    StopAll(...options: [fadeTime?: number]): void;
    /** 让指定动画的混合权重逐渐变为目标值。 */
    Fade(name: string, targetWeight: number, fadeTime: number): boolean;
    /** 逐渐调整其他动画的混合权重。 */
    FadeOthers(name: string, targetWeight: number, fadeTime: number): boolean;
    /**
     * Set AnimationController layer.
     * @param layer - unsigned char
     */
    SetLayer(name: string, layer: number): boolean;
    /** Set AnimationController start bone. */
    SetStartBone(name: string, startBoneName: string): boolean;
    /** Set AnimationController time. */
    SetTime(name: string, time: number): boolean;
    /** Set AnimationController weight. */
    SetWeight(name: string, weight: number): boolean;
    /** Set AnimationController looped. */
    SetLooped(name: string, enable: boolean): boolean;
    /** Set AnimationController blend mode. */
    SetBlendMode(name: string, mode: number): boolean;
    /** Set AnimationController speed. */
    SetSpeed(name: string, speed: number): boolean;
    /** Set AnimationController auto fade. */
    SetAutoFade(name: string, fadeOutTime: number): boolean;
    /** Set AnimationController remove on completion. */
    SetRemoveOnCompletion(name: string, removeOnCompletion: boolean): boolean;
    /** 判断是否正在播放。 */
    IsPlaying(name: string): boolean;
    /** Check whether AnimationController is fading in. */
    IsFadingIn(name: string): boolean;
    /** Check whether AnimationController is fading out. */
    IsFadingOut(name: string): boolean;
    /** Check whether AnimationController is at end. */
    IsAtEnd(name: string): boolean;
    /** Return AnimationController layer. */
    GetLayer(name: string): number;
    /** Return AnimationController start bone name. */
    GetStartBoneName(name: string): string;
    /** Return AnimationController time. */
    GetTime(name: string): number;
    /** Return AnimationController weight. */
    GetWeight(name: string): number;
    /** 判断是否循环播放。 */
    IsLooped(name: string): boolean;
    /** Return AnimationController blend mode. */
    GetBlendMode(name: string): number;
    /** Return AnimationController length. */
    GetLength(name: string): number;
    /** Return AnimationController speed. */
    GetSpeed(name: string): number;
    /** Return AnimationController fade target. */
    GetFadeTarget(name: string): number;
    /** Return AnimationController fade time. */
    GetFadeTime(name: string): number;
    /** Return AnimationController auto fade. */
    GetAutoFade(name: string): number;
    /** Return AnimationController remove on completion. */
    GetRemoveOnCompletion(name: string): boolean;
    /** Return AnimationController number of animations. */
    GetNumAnimations(): number;
    /** Return AnimationController start bone. */
    GetStartBone(name: string): ApiResources.Bone;
    /** Return AnimationController animation. */
    GetAnimation(index: number): ApiResources.AnimationControl;
    /** Return AnimationController animation state. */
    GetAnimationState(name: string): AnimationState;
    /**
     * Check whether AnimationController is playing by layer.
     * @param layer - unsigned char
     */
    IsPlayingByLayer(layer: number): boolean;
    /** Return AnimationController animation state by hash. */
    GetAnimationStateByHash(nameHash: ApiMath.StringHash): AnimationState;
}
/** 在节点上播放、混合和停止动画。 */
export type AnimationController = AnimationControllerInstance;
/**
 * 挂载到节点上，控制声音播放、循环与音量。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class SoundSourceInstance {
    private constructor();
    /** Resource currently assigned to the source. */
    get sound(): ApiResources.Sound;
    /** Sound type used for gain grouping. */
    get soundType(): string;
    /** Set sound type for SoundSource. Sound type used for gain grouping. */
    set soundType(value: string);
    /** Playback position in seconds; it advances only while mixing progresses. */
    get timePosition(): number;
    /** Current absolute playback frequency in Hz, not a pitch multiplier. Set 0 before Play(sound) to use the sound's sample rate. */
    get frequency(): number;
    /** Set frequency for SoundSource. Current absolute playback frequency in Hz, not a pitch multiplier. Set 0 before Play(sound) to use the sound's sample rate. */
    set frequency(value: number);
    /** Exact linear source gain. 0 is silence and 1 is full source gain. */
    get gain(): number;
    /** Set gain for SoundSource. Exact linear source gain. 0 is silence and 1 is full source gain. */
    set gain(value: number);
    /** Linear attenuation multiplier. 1 is unaltered and 0 is silence. */
    get attenuation(): number;
    /** Set attenuation for SoundSource. Linear attenuation multiplier. 1 is unaltered and 0 is silence. */
    set attenuation(value: number);
    /** Stereo panning from -1 (left) to 1 (right); effective for mono sources mixed to stereo output. */
    get panning(): number;
    /** Set panning for SoundSource. Stereo panning from -1 (left) to 1 (right); effective for mono sources mixed to stereo output. */
    set panning(value: number);
    /** Automatic removal mode after playback completes. */
    get autoRemoveMode(): number;
    /** Set auto remove mode for SoundSource. Automatic removal mode after playback completes. */
    set autoRemoveMode(value: number);
    /** Whether the source is currently playing. This is source state, not device state. */
    get playing(): boolean;
    /** Whether a de-click fade-in is active. */
    get fadingIn(): boolean;
    /** Whether a de-click fade-out is active. */
    get fadingOut(): boolean;
    /** Whether short de-click fades are enabled. */
    get declickEnabled(): boolean;
    /** Set declick enabled for SoundSource. Whether short de-click fades are enabled. */
    set declickEnabled(value: boolean);
    /**
     * Seek to a position in seconds. The position wraps modulo the full sound length for all sounds, looped or not.
     * For uncompressed sounds the result is then clamped to the current loop end; it is not wrapped into the SetLoop range.
     */
    Seek(seekTime: number): void;
    /**
     * Play a sound. A zero source frequency is initialized from the sound's sample rate; a non-zero source frequency is retained.
     * @param sound - Sound resource to play
     */
    Play(sound: ApiResources.Sound): void;
    /**
     * Play a sound from the playback time of another source, atomically with respect to the mixer, so that both stay
     * sample-aligned: start the first layer with Play, the others with PlayInSync(sound, firstSource). Without a playing
     * reference this is Play(sound). The alignment lasts while both play at their sounds' sample rates (no pitch
     * change). Not for streams.
     * @param sound - Sound resource to play
     * @param reference - Source whose playback time to start from
     */
    PlayInSync(sound: ApiResources.Sound, reference: SoundSource): void;
    /** Stop with the default short de-click fade. The source remains registered. */
    Stop(): void;
    /** Stop immediately without the de-click fade. */
    StopImmediate(): void;
    /** Enable or disable the short fade used by Stop and Play. */
    SetDeclickEnabled(enable: boolean): void;
    /** Return whether de-click fading is enabled. */
    GetDeclickEnabled(): boolean;
    /**
     * Set the sound type used for per-type and master gain control.
     * Use SOUND_EFFECT, SOUND_AMBIENT, SOUND_VOICE, or SOUND_MUSIC; SOUND_MASTER is reserved.
     */
    SetSoundType(typeValue: string): void;
    /**
     * Set the absolute playback frequency. This changes the SoundSource, not the Sound resource.
     * @param frequency - Playback frequency in Hz, not a pitch multiplier; 0 is resolved by the next Play(Sound*) call
     */
    SetFrequency(frequency: number): void;
    /** Set the exact linear source gain. 0 is silence and 1 is full source gain. */
    SetGain(gain: number): void;
    /**
     * Set a linear attenuation multiplier. 1 is unaltered and 0 is silence.
     * SoundSource is already non-positional; do not use 0 to disable 3D behavior.
     */
    SetAttenuation(attenuation: number): void;
    /**
     * Set stereo panning: -1 is full left, 0 is center, and 1 is full right.
     * It affects mono sources mixed to stereo output; stereo sources and mono output ignore it.
     */
    SetPanning(panning: number): void;
    /** Set automatic removal after playback completes. */
    SetAutoRemoveMode(mode: number): void;
    /** Return the resource currently assigned to the source. */
    GetSound(): ApiResources.Sound;
    /** Return the source sound type. */
    GetSoundType(): string;
    /** Return the current playback position in seconds. It advances when the mixer processes the source. */
    GetTimePosition(): number;
    /**
     * Return the current absolute playback frequency of this SoundSource.
     * @returns playback frequency in Hz
     */
    GetFrequency(): number;
    /** Return the linear source gain. */
    GetGain(): number;
    /** Return the linear attenuation multiplier. */
    GetAttenuation(): number;
    /** Return stereo panning. It is effective only for mono sources mixed to stereo output. */
    GetPanning(): number;
    /** Return the automatic removal mode. */
    GetAutoRemoveMode(): number;
    /** Return whether is playing. Returns true during fade-in, false during fade-out. */
    IsPlaying(): boolean;
    /** Return whether a fade-in is in progress. */
    IsFadingIn(): boolean;
    /** Return whether a fade-out is in progress. */
    IsFadingOut(): boolean;
    /**
     * Play a sound at an absolute playback frequency.
     * @param sound - Sound resource to play
     * @param frequency - Playback frequency in Hz, not a pitch multiplier; pass 0 to use the sound's sample rate
     */
    PlayBySoundAndFrequency(sound: ApiResources.Sound, frequency: number): void;
    /**
     * Play a sound at an absolute playback frequency and gain.
     * @param sound - Sound resource to play
     * @param frequency - Playback frequency in Hz, not a pitch multiplier; pass 0 to use the sound's sample rate
     * @param gain - Linear gain where 0 is silence and 1 is full volume
     */
    PlayBySoundAndFrequencyAndGain(sound: ApiResources.Sound, frequency: number, gain: number): void;
    /**
     * Play a sound at an absolute playback frequency, gain and stereo panning.
     * @param sound - Sound resource to play
     * @param frequency - Playback frequency in Hz, not a pitch multiplier; pass 0 to use the sound's sample rate
     * @param gain - Linear gain where 0 is silence and 1 is full volume
     * @param panning - Stereo panning from -1 (left) to 1 (right); effective for mono sources mixed to stereo output
     */
    PlayByFrequency(sound: ApiResources.Sound, frequency: number, gain: number, panning: number): void;
}
/** 挂载到节点上，控制声音播放、循环与音量。 */
export type SoundSource = SoundSourceInstance;
/**
 * Sprite，继承自 UIElement。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class SpriteInstance {
    private constructor();
    /** 当前位置。 */
    get position(): ApiMath.Vector2;
    /** 设置当前位置。 */
    set position(value: ApiMath.Vector2);
    /** The Sprite hot spot. */
    get hotSpot(): ApiMath.IntVector2;
    /** Set the Sprite hot spot. */
    set hotSpot(value: ApiMath.IntVector2);
    /** 缩放系数。 */
    get scale(): ApiMath.Vector2;
    /** 设置缩放系数。 */
    set scale(value: ApiMath.Vector2);
    /** 相对父级的旋转。 */
    get rotation(): number;
    /** 设置相对父级的旋转。 */
    set rotation(value: number);
    /** The Sprite texture. */
    get texture(): ApiResources.Texture;
    /** Set the Sprite texture. */
    set texture(value: ApiResources.Texture);
    /** The Sprite image rect. */
    get imageRect(): ApiMath.IntRect;
    /** Set the Sprite image rect. */
    set imageRect(value: ApiMath.IntRect);
    /** The Sprite blend mode. */
    get blendMode(): number;
    /** Set the Sprite blend mode. */
    set blendMode(value: number);
    /** 局部变换矩阵。 */
    get transform(): ApiMath.Matrix3x4;
    /** 设置当前对象的位置。 */
    SetPosition(position: ApiMath.Vector2): void;
    /** Set Sprite hot spot. */
    SetHotSpot(hotSpot: ApiMath.IntVector2): void;
    /** 设置当前对象的缩放系数。 */
    SetScale(scale: ApiMath.Vector2): void;
    /** 设置当前对象的旋转。 */
    SetRotation(angle: number): void;
    /** 绑定绘制所用的纹理资源。 */
    SetTexture(texture: ApiResources.Texture): void;
    /** Set Sprite image rect. */
    SetImageRect(rect: ApiMath.IntRect): void;
    /** Set Sprite full image rect. */
    SetFullImageRect(): void;
    /** Set Sprite blend mode. */
    SetBlendMode(mode: number): void;
    /** 返回当前对象的位置。 */
    GetPosition(): ApiMath.Vector2;
    /** Return Sprite hot spot. */
    GetHotSpot(): ApiMath.IntVector2;
    /** 返回当前对象的缩放系数。 */
    GetScale(): ApiMath.Vector2;
    /** 返回当前对象的旋转。 */
    GetRotation(): number;
    /** 读取绑定的纹理资源。 */
    GetTexture(): ApiResources.Texture;
    /** Return Sprite image rect. */
    GetImageRect(): ApiMath.IntRect;
    /** Return Sprite blend mode. */
    GetBlendMode(): number;
    /** Return Sprite transform. */
    GetTransform(): ApiMath.Matrix3x4;
    /** 创建使用默认参数的 Sprite。 */
    static new(): Sprite;
    /** Set Sprite position by X and Y. */
    SetPositionByXAndY(x: number, y: number): void;
    /** Set Sprite scale by X and Y. */
    SetScaleByXAndY(x: number, y: number): void;
    /** Set Sprite scale by scale. */
    SetScaleByScale(scale: number): void;
    /** Set Sprite hot spot XY. */
    SetHotSpotXY(x: number, y: number): void;
}
/** 以 SpriteInstance 访问 Sprite 的属性和实例方法。 */
export type Sprite = SpriteInstance;
/** 创建使用默认参数的 Sprite。 */
export declare function Sprite(): Sprite;
/**
 * Text，继承自 UISelectable。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class TextInstance {
    private constructor();
    /** The Text font size. */
    get fontSize(): number;
    /** Set the Text font size. */
    set fontSize(value: number);
    /** 显示文本。 */
    get text(): string;
    /** 设置显示文本。 */
    set text(value: string);
    /** The Text text alignment. */
    get textAlignment(): number;
    /** Set the Text text alignment. */
    set textAlignment(value: number);
    /** The Text row spacing. */
    get rowSpacing(): number;
    /** Set the Text row spacing. */
    set rowSpacing(value: number);
    /** 是否自动换行。 */
    get wordwrap(): boolean;
    /** Enable or disable wordwrap for Text. */
    set wordwrap(value: boolean);
    /** Whether auto localizable is enabled for Text. */
    get autoLocalizable(): boolean;
    /** Enable or disable auto localizable for Text. */
    set autoLocalizable(value: boolean);
    /** The Text selection start. */
    get selectionStart(): number;
    /** The Text selection length. */
    get selectionLength(): number;
    /** The Text text effect. */
    get textEffect(): number;
    /** Set the Text text effect. */
    set textEffect(value: number);
    /** The Text effect shadow offset. */
    get effectShadowOffset(): ApiMath.IntVector2;
    /** Set the Text effect shadow offset. */
    set effectShadowOffset(value: ApiMath.IntVector2);
    /** The Text effect stroke thickness. */
    get effectStrokeThickness(): number;
    /** Set the Text effect stroke thickness. */
    set effectStrokeThickness(value: number);
    /** Whether effect round stroke is enabled for Text. */
    get effectRoundStroke(): boolean;
    /** Enable or disable effect round stroke for Text. */
    set effectRoundStroke(value: boolean);
    /** The Text effect color. */
    get effectColor(): ApiMath.Color;
    /** Set the Text effect color. */
    set effectColor(value: ApiMath.Color);
    /** The Text row height. */
    get rowHeight(): number;
    /** The Text number of rows. */
    get numRows(): number;
    /** The Text number of chars. */
    get numChars(): number;
    /** 设置文本绘制使用的字体。 */
    SetFont(fontName: string, ...options: [size?: number]): boolean;
    /** Set Text font size. */
    SetFontSize(size: number): boolean;
    /** 设置显示文本。 */
    SetText(text: string): void;
    /** Set Text text alignment. */
    SetTextAlignment(align: number): void;
    /** Set Text row spacing. */
    SetRowSpacing(spacing: number): void;
    /** Set Text wordwrap. */
    SetWordwrap(enable: boolean): void;
    /** Set Text selection. */
    SetSelection(start: number, ...options: [length?: number]): void;
    /** Clear Text selection. */
    ClearSelection(): void;
    /** Set Text text effect. */
    SetTextEffect(textEffect: number): void;
    /** Set Text effect shadow offset. */
    SetEffectShadowOffset(offset: ApiMath.IntVector2): void;
    /** Set Text effect stroke thickness. */
    SetEffectStrokeThickness(thickness: number): void;
    /** Set Text effect round stroke. */
    SetEffectRoundStroke(roundStroke: boolean): void;
    /** Set Text effect color. */
    SetEffectColor(effectColor: ApiMath.Color): void;
    /** Return Text auto localizable. */
    GetAutoLocalizable(): boolean;
    /** Set Text auto localizable. */
    SetAutoLocalizable(enable: boolean): void;
    /** Return Text font size. */
    GetFontSize(): number;
    /** 读取当前显示的文本。 */
    GetText(): string;
    /** Return Text text alignment. */
    GetTextAlignment(): number;
    /** Return Text row spacing. */
    GetRowSpacing(): number;
    /** Return Text wordwrap. */
    GetWordwrap(): boolean;
    /** Return Text selection start. */
    GetSelectionStart(): number;
    /** Return Text selection length. */
    GetSelectionLength(): number;
    /** Return Text text effect. */
    GetTextEffect(): number;
    /** Return Text effect shadow offset. */
    GetEffectShadowOffset(): ApiMath.IntVector2;
    /** Return Text effect stroke thickness. */
    GetEffectStrokeThickness(): number;
    /** Return Text effect round stroke. */
    GetEffectRoundStroke(): boolean;
    /** Return Text effect color. */
    GetEffectColor(): ApiMath.Color;
    /** Return Text row height. */
    GetRowHeight(): number;
    /** Return Text number of rows. */
    GetNumRows(): number;
    /** Return Text number of chars. */
    GetNumChars(): number;
    /** Return Text row width. */
    GetRowWidth(index: number): number;
    /** Return Text char position. */
    GetCharPosition(index: number): ApiMath.Vector2;
    /** Return Text char size. */
    GetCharSize(index: number): ApiMath.Vector2;
    /** Set Text effect depth bias. */
    SetEffectDepthBias(bias: number): void;
    /** Return Text effect depth bias. */
    GetEffectDepthBias(): number;
    /** The Text font. */
    get font(): ApiResources.Font;
    /** Return Text font. */
    GetFont(): ApiResources.Font;
    /** 创建使用默认参数的 Text。 */
    static new(): Text;
    /** Set Text font by font. */
    SetFontByFont(font: ApiResources.Font, ...options: [size?: number]): boolean;
}
/** 以 TextInstance 访问 Text 的属性和实例方法。 */
export type Text = TextInstance;
/** 创建使用默认参数的 Text。 */
export declare function Text(): Text;
/**
 * 可加入控件树的界面元素，管理布局、样式和输入事件。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class UIElementInstance {
    /** Set UIElement var. */
    SetVar(key: string, value: ApiResources.Variant): void;
    /** 按键读取自定义变量。 */
    GetVar(key: string): ApiResources.Variant;
    /** Set UIElement var by hash. */
    SetVarByHash(key: ApiMath.StringHash, value: ApiResources.Variant): void;
    /** Return UIElement var by hash. */
    GetVarByHash(key: ApiMath.StringHash): ApiResources.Variant;
    private constructor();
    /** The UIElement screen position. */
    get screenPosition(): ApiMath.IntVector2;
    /** 对象名称。 */
    get name(): string;
    /** 设置对象名称。 */
    set name(value: string);
    /** 当前位置。 */
    get position(): ApiMath.IntVector2;
    /** 设置当前位置。 */
    set position(value: ApiMath.IntVector2);
    /** 尺寸或大小。 */
    get size(): ApiMath.IntVector2;
    /** 设置尺寸或大小。 */
    set size(value: ApiMath.IntVector2);
    /** 宽度。 */
    get width(): number;
    /** 设置宽度。 */
    set width(value: number);
    /** 高度。 */
    get height(): number;
    /** 设置高度。 */
    set height(value: number);
    /** The UIElement minimum size. */
    get minSize(): ApiMath.IntVector2;
    /** Set the UIElement minimum size. */
    set minSize(value: ApiMath.IntVector2);
    /** The UIElement minimum width. */
    get minWidth(): number;
    /** Set the UIElement minimum width. */
    set minWidth(value: number);
    /** The UIElement minimum height. */
    get minHeight(): number;
    /** Set the UIElement minimum height. */
    set minHeight(value: number);
    /** The UIElement maximum size. */
    get maxSize(): ApiMath.IntVector2;
    /** Set the UIElement maximum size. */
    set maxSize(value: ApiMath.IntVector2);
    /** The UIElement maximum width. */
    get maxWidth(): number;
    /** Set the UIElement maximum width. */
    set maxWidth(value: number);
    /** The UIElement maximum height. */
    get maxHeight(): number;
    /** Set the UIElement maximum height. */
    set maxHeight(value: number);
    /** 是否使用固定尺寸。 */
    get fixedSize(): boolean;
    /** 是否使用固定宽度。 */
    get fixedWidth(): boolean;
    /** 是否使用固定高度。 */
    get fixedHeight(): boolean;
    /** The UIElement child offset. */
    get childOffset(): ApiMath.IntVector2;
    /** Set the UIElement child offset. */
    set childOffset(value: ApiMath.IntVector2);
    /** The UIElement horizontal alignment. */
    get horizontalAlignment(): number;
    /** Set the UIElement horizontal alignment. */
    set horizontalAlignment(value: number);
    /** The UIElement vertical alignment. */
    get verticalAlignment(): number;
    /** Set the UIElement vertical alignment. */
    set verticalAlignment(value: number);
    /** Whether enable anchor is enabled for UIElement. */
    get enableAnchor(): boolean;
    /** Enable or disable enable anchor for UIElement. */
    set enableAnchor(value: boolean);
    /** The UIElement minimum offset. */
    get minOffset(): ApiMath.IntVector2;
    /** Set the UIElement minimum offset. */
    set minOffset(value: ApiMath.IntVector2);
    /** The UIElement maximum offset. */
    get maxOffset(): ApiMath.IntVector2;
    /** Set the UIElement maximum offset. */
    set maxOffset(value: ApiMath.IntVector2);
    /** The UIElement minimum anchor. */
    get minAnchor(): ApiMath.Vector2;
    /** Set the UIElement minimum anchor. */
    set minAnchor(value: ApiMath.Vector2);
    /** The UIElement maximum anchor. */
    get maxAnchor(): ApiMath.Vector2;
    /** Set the UIElement maximum anchor. */
    set maxAnchor(value: ApiMath.Vector2);
    /** The UIElement pivot. */
    get pivot(): ApiMath.Vector2;
    /** Set the UIElement pivot. */
    set pivot(value: ApiMath.Vector2);
    /** 缩放系数。 */
    get scale(): ApiMath.Vector2;
    /** 设置缩放系数。 */
    set scale(value: ApiMath.Vector2);
    /** The UIElement rotate. */
    get rotate(): number;
    /** Set the UIElement rotate. */
    set rotate(value: number);
    /** The UIElement clip border. */
    get clipBorder(): ApiMath.IntRect;
    /** Set the UIElement clip border. */
    set clipBorder(value: ApiMath.IntRect);
    /** 绘制颜色。 */
    get color(): ApiMath.Color;
    /** 设置绘制颜色。 */
    set color(value: ApiMath.Color);
    /** The UIElement priority. */
    get priority(): number;
    /** Set the UIElement priority. */
    set priority(value: number);
    /** The UIElement opacity. */
    get opacity(): number;
    /** Set the UIElement opacity. */
    set opacity(value: number);
    /** The UIElement derived opacity. */
    get derivedOpacity(): number;
    /** Whether bring to front is enabled for UIElement. */
    get bringToFront(): boolean;
    /** Enable or disable bring to front for UIElement. */
    set bringToFront(value: boolean);
    /** Whether bring to back is enabled for UIElement. */
    get bringToBack(): boolean;
    /** Enable or disable bring to back for UIElement. */
    set bringToBack(value: boolean);
    /** 是否裁剪超出边界的子控件。 */
    get clipChildren(): boolean;
    /** Enable or disable clip children for UIElement. */
    set clipChildren(value: boolean);
    /** Whether sort children is enabled for UIElement. */
    get sortChildren(): boolean;
    /** Enable or disable sort children for UIElement. */
    set sortChildren(value: boolean);
    /** Whether use derived opacity is enabled for UIElement. */
    get useDerivedOpacity(): boolean;
    /** Enable or disable use derived opacity for UIElement. */
    set useDerivedOpacity(value: boolean);
    /** 是否拥有焦点。 */
    get focus(): boolean;
    /** Enable or disable focus for UIElement. */
    set focus(value: boolean);
    /** 启用状态。 */
    get enabled(): boolean;
    /** 设置启用状态。 */
    set enabled(value: boolean);
    /** 自身的启用标记。 */
    get enabledSelf(): boolean;
    /** 是否允许编辑。 */
    get editable(): boolean;
    /** Enable or disable editable for UIElement. */
    set editable(value: boolean);
    /** 是否被选中。 */
    get selected(): boolean;
    /** Enable or disable selected for UIElement. */
    set selected(value: boolean);
    /** 可见状态。 */
    get visible(): boolean;
    /** 设置可见状态。 */
    set visible(value: boolean);
    /** 是否在考虑父级状态后实际可见。 */
    get visibleEffective(): boolean;
    /** 是否处于悬停状态。 */
    get hovering(): boolean;
    /** Enable or disable hovering for UIElement. */
    set hovering(value: boolean);
    /** Whether internal is enabled for UIElement. */
    get internal(): boolean;
    /** Enable or disable internal for UIElement. */
    set internal(value: boolean);
    /** Whether color gradient is enabled for UIElement. */
    get colorGradient(): boolean;
    /** The UIElement focus mode. */
    get focusMode(): number;
    /** Set the UIElement focus mode. */
    set focusMode(value: number);
    /** The UIElement drag drop mode. */
    get dragDropMode(): number;
    /** The UIElement style. */
    get style(): string;
    /** The UIElement default style. */
    get defaultStyle(): ApiResources.XMLFile;
    /** Set the UIElement default style. */
    set defaultStyle(value: ApiResources.XMLFile);
    /** The UIElement layout mode. */
    get layoutMode(): number;
    /** Set the UIElement layout mode. */
    set layoutMode(value: number);
    /** The UIElement layout spacing. */
    get layoutSpacing(): number;
    /** Set the UIElement layout spacing. */
    set layoutSpacing(value: number);
    /** The UIElement layout border. */
    get layoutBorder(): ApiMath.IntRect;
    /** Set the UIElement layout border. */
    set layoutBorder(value: ApiMath.IntRect);
    /** The UIElement layout flex scale. */
    get layoutFlexScale(): ApiMath.Vector2;
    /** Set the UIElement layout flex scale. */
    set layoutFlexScale(value: ApiMath.Vector2);
    /** 子级数量。 */
    get numChildren(): number;
    /** 直接父级。 */
    get parent(): UIElement;
    /** The UIElement root. */
    get root(): UIElement;
    /** The UIElement derived color. */
    get derivedColor(): ApiMath.Color;
    /** The UIElement combined screen rect. */
    get combinedScreenRect(): ApiMath.IntRect;
    /** The UIElement indent. */
    get indent(): number;
    /** Set the UIElement indent. */
    set indent(value: number);
    /** The UIElement indent spacing. */
    get indentSpacing(): number;
    /** Set the UIElement indent spacing. */
    set indentSpacing(value: number);
    /** The UIElement indent width. */
    get indentWidth(): number;
    /** The UIElement traversal mode. */
    get traversalMode(): number;
    /** Set the UIElement traversal mode. */
    set traversalMode(value: number);
    /** Whether element event sender is enabled for UIElement. */
    get elementEventSender(): boolean;
    /** Enable or disable element event sender for UIElement. */
    set elementEventSender(value: boolean);
    /** Return UIElement screen position. */
    GetScreenPosition(): ApiMath.IntVector2;
    /** 从 XML 数据恢复当前状态。 */
    LoadXML(fileName: string): boolean;
    /** 将当前状态以 XML 格式写入目标。 */
    SaveXML(fileName: string, ...options: [indentation?: string]): boolean;
    /** 更改当前对象的名称。 */
    SetName(name: string): void;
    /** 设置当前对象的位置。 */
    SetPosition(position: ApiMath.IntVector2): void;
    /** Set UIElement size. */
    SetSize(size: ApiMath.IntVector2): void;
    /** Set UIElement width. */
    SetWidth(width: number): void;
    /** Set UIElement height. */
    SetHeight(height: number): void;
    /** Set UIElement minimum size. */
    SetMinSize(minSize: ApiMath.IntVector2): void;
    /** Set UIElement minimum width. */
    SetMinWidth(width: number): void;
    /** Set UIElement minimum height. */
    SetMinHeight(height: number): void;
    /** Set UIElement maximum size. */
    SetMaxSize(maxSize: ApiMath.IntVector2): void;
    /** Set UIElement maximum width. */
    SetMaxWidth(width: number): void;
    /** Set UIElement maximum height. */
    SetMaxHeight(height: number): void;
    /** Set UIElement fixed size. */
    SetFixedSize(size: ApiMath.IntVector2): void;
    /** Set UIElement fixed width. */
    SetFixedWidth(width: number): void;
    /** Set UIElement fixed height. */
    SetFixedHeight(height: number): void;
    /** Set UIElement alignment. */
    SetAlignment(hAlign: number, vAlign: number): void;
    /** Set UIElement horizontal alignment. */
    SetHorizontalAlignment(align: number): void;
    /** Set UIElement vertical alignment. */
    SetVerticalAlignment(align: number): void;
    /** Set UIElement enable anchor. */
    SetEnableAnchor(enable: boolean): void;
    /** Set UIElement minimum anchor. */
    SetMinAnchor(anchor: ApiMath.Vector2): void;
    /** Set UIElement maximum anchor. */
    SetMaxAnchor(anchor: ApiMath.Vector2): void;
    /** Set UIElement minimum offset. */
    SetMinOffset(offset: ApiMath.IntVector2): void;
    /** Set UIElement maximum offset. */
    SetMaxOffset(offset: ApiMath.IntVector2): void;
    /** Set UIElement pivot. */
    SetPivot(pivot: ApiMath.Vector2): void;
    /** 设置当前对象的缩放系数。 */
    SetScale(scale: ApiMath.Vector2): void;
    /** 返回当前对象的缩放系数。 */
    GetScale(): ApiMath.Vector2;
    /** Set UIElement rotate. */
    SetRotate(angle: number): void;
    /** Return UIElement rotate. */
    GetRotate(): number;
    /** Set UIElement clip border. */
    SetClipBorder(rect: ApiMath.IntRect): void;
    /** 设置当前使用的颜色。 */
    SetColor(color: ApiMath.Color): void;
    /** Set UIElement priority. */
    SetPriority(priority: number): void;
    /** Set UIElement opacity. */
    SetOpacity(opacity: number): void;
    /** Set UIElement bring to front. */
    SetBringToFront(enable: boolean): void;
    /** Set UIElement bring to back. */
    SetBringToBack(enable: boolean): void;
    /** Set UIElement clip children. */
    SetClipChildren(enable: boolean): void;
    /** Set UIElement sort children. */
    SetSortChildren(enable: boolean): void;
    /** Set UIElement use derived opacity. */
    SetUseDerivedOpacity(enable: boolean): void;
    /** 启用或停用当前对象。 */
    SetEnabled(enable: boolean): void;
    /** Set UIElement deep enabled. */
    SetDeepEnabled(enable: boolean): void;
    /** Reset UIElement deep enabled. */
    ResetDeepEnabled(): void;
    /** Set UIElement enabled recursive. */
    SetEnabledRecursive(enable: boolean): void;
    /** Set UIElement editable. */
    SetEditable(enable: boolean): void;
    /** Set UIElement focus. */
    SetFocus(enable: boolean): void;
    /** Set UIElement selected. */
    SetSelected(enable: boolean): void;
    /** 控制当前对象是否可见。 */
    SetVisible(enable: boolean): void;
    /** Set UIElement focus mode. */
    SetFocusMode(mode: number): void;
    /** Set UIElement drag drop mode. */
    SetDragDropMode(mode: number): void;
    /** Set UIElement default style. */
    SetDefaultStyle(style: ApiResources.XMLFile): void;
    /** Set UIElement layout mode. */
    SetLayoutMode(mode: number): void;
    /** Set UIElement layout spacing. */
    SetLayoutSpacing(spacing: number): void;
    /** Set UIElement layout border. */
    SetLayoutBorder(border: ApiMath.IntRect): void;
    /** Set UIElement layout flex scale. */
    SetLayoutFlexScale(scale: ApiMath.Vector2): void;
    /** Set UIElement indent. */
    SetIndent(indent: number): void;
    /** Set UIElement indent spacing. */
    SetIndentSpacing(indentSpacing: number): void;
    /** Update UIElement layout. */
    UpdateLayout(): void;
    /** Disable UIElement layout update. */
    DisableLayoutUpdate(): void;
    /** Enable UIElement layout update. */
    EnableLayoutUpdate(): void;
    /** Bring to front on UIElement. */
    BringToFront(): void;
    /** Add UIElement child. */
    AddChild(element: UIElement): void;
    /** Insert UIElement child. */
    InsertChild(index: number, element: UIElement): void;
    /** Remove UIElement child. */
    RemoveChild(element: UIElement, ...options: [index?: number]): void;
    /** Remove UIElement child at index. */
    RemoveChildAtIndex(index: number): void;
    /** 移除所有子级。 */
    RemoveAllChildren(): void;
    /** Remove on UIElement. */
    Remove(): void;
    /** Find UIElement child. */
    FindChild(element: UIElement): number;
    /** Set UIElement parent. */
    SetParent(parent: UIElement, ...options: [index?: number]): void;
    /** Set UIElement internal. */
    SetInternal(enable: boolean): void;
    /** Set UIElement traversal mode. */
    SetTraversalMode(traversalMode: number): void;
    /** Set UIElement element event sender. */
    SetElementEventSender(flag: boolean): void;
    /** 将标签添加到当前对象。 */
    AddTag(tag: string): void;
    /** Add UIElement tags. */
    AddTags(tags: string, separator: string): void;
    /** 移除指定标签。 */
    RemoveTag(tag: string): boolean;
    /** 清空当前对象的所有标签。 */
    RemoveAllTags(): void;
    /** 返回当前对象的名称。 */
    GetName(): string;
    /** 返回当前对象的位置。 */
    GetPosition(): ApiMath.IntVector2;
    /** 返回当前大小。 */
    GetSize(): ApiMath.IntVector2;
    /** 返回水平方向的尺寸。 */
    GetWidth(): number;
    /** 返回垂直方向的尺寸。 */
    GetHeight(): number;
    /** Return UIElement minimum size. */
    GetMinSize(): ApiMath.IntVector2;
    /** Return UIElement minimum width. */
    GetMinWidth(): number;
    /** Return UIElement minimum height. */
    GetMinHeight(): number;
    /** Return UIElement maximum size. */
    GetMaxSize(): ApiMath.IntVector2;
    /** Return UIElement maximum width. */
    GetMaxWidth(): number;
    /** Return UIElement maximum height. */
    GetMaxHeight(): number;
    /** 判断是否使用固定尺寸。 */
    IsFixedSize(): boolean;
    /** 判断是否使用固定宽度。 */
    IsFixedWidth(): boolean;
    /** 判断是否使用固定高度。 */
    IsFixedHeight(): boolean;
    /** Return UIElement child offset. */
    GetChildOffset(): ApiMath.IntVector2;
    /** Return UIElement horizontal alignment. */
    GetHorizontalAlignment(): number;
    /** Return UIElement vertical alignment. */
    GetVerticalAlignment(): number;
    /** Return UIElement enable anchor. */
    GetEnableAnchor(): boolean;
    /** Return UIElement minimum anchor. */
    GetMinAnchor(): ApiMath.Vector2;
    /** Return UIElement maximum anchor. */
    GetMaxAnchor(): ApiMath.Vector2;
    /** Return UIElement minimum offset. */
    GetMinOffset(): ApiMath.IntVector2;
    /** Return UIElement maximum offset. */
    GetMaxOffset(): ApiMath.IntVector2;
    /** Return UIElement pivot. */
    GetPivot(): ApiMath.Vector2;
    /** Return UIElement clip border. */
    GetClipBorder(): ApiMath.IntRect;
    /** 返回当前使用的颜色。 */
    GetColor(corner: number): ApiMath.Color;
    /** Return UIElement priority. */
    GetPriority(): number;
    /** Return UIElement opacity. */
    GetOpacity(): number;
    /** Return UIElement derived opacity. */
    GetDerivedOpacity(): number;
    /** Return UIElement bring to front. */
    GetBringToFront(): boolean;
    /** Return UIElement bring to back. */
    GetBringToBack(): boolean;
    /** Return UIElement clip children. */
    GetClipChildren(): boolean;
    /** Return UIElement sort children. */
    GetSortChildren(): boolean;
    /** Return UIElement use derived opacity. */
    GetUseDerivedOpacity(): boolean;
    /** Check for focus on UIElement. */
    HasFocus(): boolean;
    /** 检查当前对象是否启用。 */
    IsEnabled(): boolean;
    /** Check whether UIElement is enabled self. */
    IsEnabledSelf(): boolean;
    /** 判断是否允许编辑。 */
    IsEditable(): boolean;
    /** 判断是否被选中。 */
    IsSelected(): boolean;
    /** 判断当前对象是否可见。 */
    IsVisible(): boolean;
    /** 判断是否在考虑父级状态后实际可见。 */
    IsVisibleEffective(): boolean;
    /** 判断是否处于悬停状态。 */
    IsHovering(): boolean;
    /** Check whether UIElement is internal. */
    IsInternal(): boolean;
    /** Check for color gradient on UIElement. */
    HasColorGradient(): boolean;
    /** Return UIElement focus mode. */
    GetFocusMode(): number;
    /** Return UIElement drag drop mode. */
    GetDragDropMode(): number;
    /** Return UIElement applied style. */
    GetAppliedStyle(): string;
    /** Return UIElement default style. */
    GetDefaultStyle(...options: [recursiveUp?: boolean]): ApiResources.XMLFile;
    /** Return UIElement layout mode. */
    GetLayoutMode(): number;
    /** Return UIElement layout spacing. */
    GetLayoutSpacing(): number;
    /** Return UIElement layout border. */
    GetLayoutBorder(): ApiMath.IntRect;
    /** Return UIElement layout flex scale. */
    GetLayoutFlexScale(): ApiMath.Vector2;
    /** 返回子级数量。 */
    GetNumChildren(...options: [recursive?: boolean]): number;
    /** Return UIElement drag button combo. */
    GetDragButtonCombo(): number;
    /** Return UIElement drag button count. */
    GetDragButtonCount(): number;
    /** Return UIElement child. */
    GetChild(name: string, ...options: [recursive?: boolean]): UIElement;
    /** Check whether UIElement is child of. */
    IsChildOf(element: UIElement): boolean;
    /** 返回当前对象的直接父级。 */
    GetParent(): UIElement;
    /** 获取层级的根对象。 */
    GetRoot(): UIElement;
    /** Return UIElement derived color. */
    GetDerivedColor(): ApiMath.Color;
    /** 判断当前对象是否带有指定标签。 */
    HasTag(tag: string): boolean;
    /** Return UIElement children with tag. */
    GetChildrenWithTag(tag: string, ...options: [recursive?: boolean]): ReadonlyArray<UIElement>;
    /** 将屏幕坐标换算为控件内的局部坐标。 */
    ScreenToElement(screenPosition: ApiMath.IntVector2): ApiMath.IntVector2;
    /** 将控件内的局部坐标换算为屏幕坐标。 */
    ElementToScreen(position: ApiMath.IntVector2): ApiMath.IntVector2;
    /** 判断几何对象相对于 UIElement 的空间关系，返回相交分类。 */
    IsInside(position: ApiMath.IntVector2, isScreen: boolean): boolean;
    /** 判断几何对象相对于 UIElement 的空间关系，返回相交分类。 */
    IsInsideCombined(position: ApiMath.IntVector2, isScreen: boolean): boolean;
    /** Return UIElement combined screen rect. */
    GetCombinedScreenRect(): ApiMath.IntRect;
    /** Sort UIElement children. */
    SortChildren(): void;
    /** Return UIElement indent. */
    GetIndent(): number;
    /** Return UIElement indent spacing. */
    GetIndentSpacing(): number;
    /** Return UIElement indent width. */
    GetIndentWidth(): number;
    /** Set UIElement child offset. */
    SetChildOffset(offset: ApiMath.IntVector2): void;
    /** Set UIElement hovering. */
    SetHovering(enable: boolean): void;
    /** Return UIElement traversal mode. */
    GetTraversalMode(): number;
    /** Check whether UIElement is element event sender. */
    IsElementEventSender(): boolean;
    /** Return UIElement element event sender. */
    GetElementEventSender(): UIElement;
    /** Filter attributes on UIElement using dest. */
    FilterAttributes(dest: ApiResources.XMLElement): boolean;
    /** Return UIElement vars. */
    GetVars(): ApiResources.VariantMap;
    /** 创建使用默认参数的 UIElement。 */
    static new(): UIElement;
    /** Set UIElement position by X and Y. */
    SetPositionByXAndY(x: number, y: number): void;
    /** Set UIElement size by width and height. */
    SetSizeByWidthAndHeight(width: number, height: number): void;
    /** Set UIElement scale by X and Y. */
    SetScaleByXAndY(x: number, y: number): void;
    /** Set UIElement color by corner and color. */
    SetColorByCornerAndColor(corner: number, color: ApiMath.Color): void;
    /** Set UIElement style. */
    SetStyle(element: ApiResources.XMLElement): boolean;
    /** Return UIElement child by index. */
    GetChildByIndex(index: number): UIElement;
    /** Load UIElement XML by deserializer. */
    LoadXMLByDeserializer(source: ApiResources.Deserializer): boolean;
    /** Save UIElement XML by serializer. */
    SaveXMLBySerializer(dest: ApiResources.Serializer, ...options: [indentation?: string]): boolean;
    /** Set UIElement minimum size by width. */
    SetMinSizeByWidth(width: number, height: number): void;
    /** Set UIElement maximum size by width. */
    SetMaxSizeByWidth(width: number, height: number): void;
    /** Set UIElement fixed size by width. */
    SetFixedSizeByWidth(width: number, height: number): void;
    /** Set UIElement style by style name. */
    SetStyleByStyleName(...args: [styleName: string]): boolean;
    /** Set UIElement style by style name. */
    SetStyleByStyleName(...args: [styleName: string, file: ApiResources.XMLFile]): boolean;
    /** Set UIElement style auto. */
    SetStyleAuto(...args: []): boolean;
    /** Set UIElement style auto. */
    SetStyleAuto(...args: [file: ApiResources.XMLFile]): boolean;
    /** Set UIElement layout. */
    SetLayout(...args: [mode: number]): void;
    /** Set UIElement layout. */
    SetLayout(...args: [mode: number, spacing: number]): void;
    /** Set UIElement layout. */
    SetLayout(...args: [mode: number, spacing: number, border: ApiMath.IntRect]): void;
    /** Set UIElement minimum anchor XY. */
    SetMinAnchorXY(x: number, y: number): void;
    /** Set UIElement maximum anchor XY. */
    SetMaxAnchorXY(x: number, y: number): void;
    /** Set UIElement pivot XY. */
    SetPivotXY(x: number, y: number): void;
    /** Return UIElement default color. */
    GetDefaultColor(): ApiMath.ColorInstance;
    /** 返回当前对象的标签列表。 */
    GetTags(): ReadonlyArray<string>;
}
/** 可加入控件树的界面元素，管理布局、样式和输入事件。 */
export type UIElement = UIElementInstance;
/** 创建使用默认参数的 UIElement。 */
export declare function UIElement(): UIElement;
/**
 * Octree，继承自 Component。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class OctreeInstance {
    private constructor();
    /** The Octree number of levels. */
    get numLevels(): number;
    /** Set Octree size. */
    SetSize(box: ApiMath.BoundingBox, numLevels: number): void;
    /** Return Octree number of levels. */
    GetNumLevels(): number;
    /** 将当前对象的调试几何图形提交给调试渲染器。 */
    DrawDebugGeometry(depthTest: boolean): void;
    /** Add Octree manual drawable. */
    AddManualDrawable(drawable: Drawable): void;
    /** Remove Octree manual drawable. */
    RemoveManualDrawable(drawable: Drawable): void;
    /**
     * Return Octree all drawables.
     * @param options - drawableFlags — unsigned char
     */
    GetAllDrawables(...options: [drawableFlags?: number, viewMask?: number]): ReadonlyArray<OctreeQueryResult>;
    /**
     * 沿射线查询命中的对象。
     * @param drawableFlags - unsigned char
     */
    Raycast(ray: ApiMath.Ray, level: number, maxDistance: number, drawableFlags: number, ...options: [viewMask?: number]): ReadonlyArray<RayQueryResult>;
    /**
     * 沿射线查找最近的命中对象。
     * @param drawableFlags - unsigned char
     */
    RaycastSingle(ray: ApiMath.Ray, level: number, maxDistance: number, drawableFlags: number, ...options: [viewMask?: number]): RayQueryResult;
    /** Queue Octree update. */
    QueueUpdate(drawable: Drawable): void;
    /**
     * 查询满足筛选条件的可绘制对象。
     * @param options - drawableFlags — unsigned char
     */
    GetDrawables(point: ApiMath.Vector3, ...options: [drawableFlags?: number, viewMask?: number]): ReadonlyArray<OctreeQueryResult>;
    /**
     * Return Octree drawables by bounding box.
     * @param options - drawableFlags — unsigned char
     */
    GetDrawablesByBoundingBox(box: ApiMath.BoundingBox, ...options: [drawableFlags?: number, viewMask?: number]): ReadonlyArray<OctreeQueryResult>;
    /**
     * Return Octree drawables by frustum.
     * @param options - drawableFlags — unsigned char
     */
    GetDrawablesByFrustum(frustum: ApiMath.Frustum, ...options: [drawableFlags?: number, viewMask?: number]): ReadonlyArray<OctreeQueryResult>;
    /**
     * Return Octree drawables by sphere.
     * @param options - drawableFlags — unsigned char
     */
    GetDrawablesBySphere(sphere: ApiMath.Sphere, ...options: [drawableFlags?: number, viewMask?: number]): ReadonlyArray<OctreeQueryResult>;
}
/** 以 OctreeInstance 访问 Octree 的属性和实例方法。 */
export type Octree = OctreeInstance;
/** 节点组件类型名与返回对象类型的对应表。 */
interface ComponentTypes {
    /** 以类型名 AimOffset 查询时返回的组件类型。 */
    readonly AimOffset: AimOffset;
    /** 以类型名 AnimatedModel 查询时返回的组件类型。 */
    readonly AnimatedModel: AnimatedModel;
    /** 以类型名 AnimatedSprite2D 查询时返回的组件类型。 */
    readonly AnimatedSprite2D: AnimatedSprite2D;
    /** 以类型名 AnimationController 查询时返回的组件类型。 */
    readonly AnimationController: AnimationController;
    /** 以类型名 AnimationStateMachine 查询时返回的组件类型。 */
    readonly AnimationStateMachine: AnimationStateMachine;
    /** 以类型名 BillboardSet 查询时返回的组件类型。 */
    readonly BillboardSet: BillboardSet;
    /** 以类型名 Camera 查询时返回的组件类型。 */
    readonly Camera: Camera;
    /** 以类型名 CascadeParticleSystemInstance 查询时返回的组件类型。 */
    readonly CascadeParticleSystemInstance: CascadeParticleSystemInstance;
    /** 以类型名 CharacterComponent 查询时返回的组件类型。 */
    readonly CharacterComponent: CharacterComponent;
    /** 以类型名 CollisionBox2D 查询时返回的组件类型。 */
    readonly CollisionBox2D: CollisionBox2D;
    /** 以类型名 CollisionChain2D 查询时返回的组件类型。 */
    readonly CollisionChain2D: CollisionChain2D;
    /** 以类型名 CollisionCircle2D 查询时返回的组件类型。 */
    readonly CollisionCircle2D: CollisionCircle2D;
    /** 以类型名 CollisionEdge2D 查询时返回的组件类型。 */
    readonly CollisionEdge2D: CollisionEdge2D;
    /** 以类型名 CollisionPolygon2D 查询时返回的组件类型。 */
    readonly CollisionPolygon2D: CollisionPolygon2D;
    /** 以类型名 CollisionShape 查询时返回的组件类型。 */
    readonly CollisionShape: CollisionShape;
    /** 以类型名 CollisionShape2D 查询时返回的组件类型。 */
    readonly CollisionShape2D: CollisionShape2D;
    /** 以类型名 Component 查询时返回的组件类型。 */
    readonly Component: Component;
    /** 以类型名 Constraint 查询时返回的组件类型。 */
    readonly Constraint: Constraint;
    /** 以类型名 Constraint2D 查询时返回的组件类型。 */
    readonly Constraint2D: Constraint2D;
    /** 以类型名 ConstraintDistance2D 查询时返回的组件类型。 */
    readonly ConstraintDistance2D: ConstraintDistance2D;
    /** 以类型名 ConstraintFriction2D 查询时返回的组件类型。 */
    readonly ConstraintFriction2D: ConstraintFriction2D;
    /** 以类型名 ConstraintGear2D 查询时返回的组件类型。 */
    readonly ConstraintGear2D: ConstraintGear2D;
    /** 以类型名 ConstraintMotor2D 查询时返回的组件类型。 */
    readonly ConstraintMotor2D: ConstraintMotor2D;
    /** 以类型名 ConstraintMouse2D 查询时返回的组件类型。 */
    readonly ConstraintMouse2D: ConstraintMouse2D;
    /** 以类型名 ConstraintPrismatic2D 查询时返回的组件类型。 */
    readonly ConstraintPrismatic2D: ConstraintPrismatic2D;
    /** 以类型名 ConstraintPulley2D 查询时返回的组件类型。 */
    readonly ConstraintPulley2D: ConstraintPulley2D;
    /** 以类型名 ConstraintRevolute2D 查询时返回的组件类型。 */
    readonly ConstraintRevolute2D: ConstraintRevolute2D;
    /** 以类型名 ConstraintRope2D 查询时返回的组件类型。 */
    readonly ConstraintRope2D: ConstraintRope2D;
    /** 以类型名 ConstraintWeld2D 查询时返回的组件类型。 */
    readonly ConstraintWeld2D: ConstraintWeld2D;
    /** 以类型名 ConstraintWheel2D 查询时返回的组件类型。 */
    readonly ConstraintWheel2D: ConstraintWheel2D;
    /** 以类型名 CrowdAgent 查询时返回的组件类型。 */
    readonly CrowdAgent: CrowdAgent;
    /** 以类型名 CrowdManager 查询时返回的组件类型。 */
    readonly CrowdManager: CrowdManager;
    /** 以类型名 CustomGeometry 查询时返回的组件类型。 */
    readonly CustomGeometry: CustomGeometry;
    /** 以类型名 DebugRenderer 查询时返回的组件类型。 */
    readonly DebugRenderer: DebugRenderer;
    /** 以类型名 DecalSet 查询时返回的组件类型。 */
    readonly DecalSet: DecalSet;
    /** 以类型名 DepthOfField 查询时返回的组件类型。 */
    readonly DepthOfField: DepthOfField;
    /** 以类型名 Drawable 查询时返回的组件类型。 */
    readonly Drawable: Drawable;
    /** 以类型名 Drawable2D 查询时返回的组件类型。 */
    readonly Drawable2D: Drawable2D;
    /** 以类型名 DynamicNavigationMesh 查询时返回的组件类型。 */
    readonly DynamicNavigationMesh: DynamicNavigationMesh;
    /** 以类型名 FFTWaterSurface 查询时返回的组件类型。 */
    readonly FFTWaterSurface: FFTWaterSurface;
    /** 以类型名 GerstnerWaterSurface 查询时返回的组件类型。 */
    readonly GerstnerWaterSurface: GerstnerWaterSurface;
    /** 以类型名 GrassField 查询时返回的组件类型。 */
    readonly GrassField: GrassField;
    /** 以类型名 IKConstraint 查询时返回的组件类型。 */
    readonly IKConstraint: IKConstraint;
    /** 以类型名 IKEffector 查询时返回的组件类型。 */
    readonly IKEffector: IKEffector;
    /** 以类型名 IKSolver 查询时返回的组件类型。 */
    readonly IKSolver: IKSolver;
    /** 以类型名 KawaiiPhysics 查询时返回的组件类型。 */
    readonly KawaiiPhysics: KawaiiPhysics;
    /** 以类型名 KinematicCharacterController 查询时返回的组件类型。 */
    readonly KinematicCharacterController: KinematicCharacterController;
    /** 以类型名 Light 查询时返回的组件类型。 */
    readonly Light: Light;
    /** 以类型名 LocalFogVolume 查询时返回的组件类型。 */
    readonly LocalFogVolume: LocalFogVolume;
    /** 以类型名 LogicComponent 查询时返回的组件类型。 */
    readonly LogicComponent: LogicComponent;
    /** 以类型名 LuaScriptInstance 查询时返回的组件类型。 */
    readonly LuaScriptInstance: LuaScriptInstance;
    /** 以类型名 MergedStaticModel 查询时返回的组件类型。 */
    readonly MergedStaticModel: MergedStaticModel;
    /** 以类型名 NavArea 查询时返回的组件类型。 */
    readonly NavArea: NavArea;
    /** 以类型名 Navigable 查询时返回的组件类型。 */
    readonly Navigable: Navigable;
    /** 以类型名 NavigationMesh 查询时返回的组件类型。 */
    readonly NavigationMesh: NavigationMesh;
    /** 以类型名 NetworkPriority 查询时返回的组件类型。 */
    readonly NetworkPriority: NetworkPriority;
    /** 以类型名 Obstacle 查询时返回的组件类型。 */
    readonly Obstacle: Obstacle;
    /** 以类型名 Octree 查询时返回的组件类型。 */
    readonly Octree: Octree;
    /** 以类型名 OffMeshConnection 查询时返回的组件类型。 */
    readonly OffMeshConnection: OffMeshConnection;
    /** 以类型名 Paintable 查询时返回的组件类型。 */
    readonly Paintable: Paintable;
    /** 以类型名 ParticleEmitter 查询时返回的组件类型。 */
    readonly ParticleEmitter: ParticleEmitter;
    /** 以类型名 ParticleEmitter2D 查询时返回的组件类型。 */
    readonly ParticleEmitter2D: ParticleEmitter2D;
    /** 以类型名 PhysicsWorld 查询时返回的组件类型。 */
    readonly PhysicsWorld: PhysicsWorld;
    /** 以类型名 PhysicsWorld2D 查询时返回的组件类型。 */
    readonly PhysicsWorld2D: PhysicsWorld2D;
    /** 以类型名 PlaneWaterSurface 查询时返回的组件类型。 */
    readonly PlaneWaterSurface: PlaneWaterSurface;
    /** 以类型名 PrefabReference 查询时返回的组件类型。 */
    readonly PrefabReference: PrefabReference;
    /** 以类型名 ProceduralSky 查询时返回的组件类型。 */
    readonly ProceduralSky: ProceduralSky;
    /** 以类型名 RaycastVehicle 查询时返回的组件类型。 */
    readonly RaycastVehicle: RaycastVehicle;
    /** 以类型名 Renderer2D 查询时返回的组件类型。 */
    readonly Renderer2D: Renderer2D;
    /** 以类型名 RibbonTrail 查询时返回的组件类型。 */
    readonly RibbonTrail: RibbonTrail;
    /** 以类型名 RigidBody 查询时返回的组件类型。 */
    readonly RigidBody: RigidBody;
    /** 以类型名 RigidBody2D 查询时返回的组件类型。 */
    readonly RigidBody2D: RigidBody2D;
    /** 以类型名 SkinTextureBuffer 查询时返回的组件类型。 */
    readonly SkinTextureBuffer: SkinTextureBuffer;
    /** 以类型名 SkyAtmosphere 查询时返回的组件类型。 */
    readonly SkyAtmosphere: SkyAtmosphere;
    /** 以类型名 SkyLightCapture 查询时返回的组件类型。 */
    readonly SkyLightCapture: SkyLightCapture;
    /** 以类型名 Skybox 查询时返回的组件类型。 */
    readonly Skybox: Skybox;
    /** 以类型名 SoundListener 查询时返回的组件类型。 */
    readonly SoundListener: SoundListener;
    /** 以类型名 SoundSource 查询时返回的组件类型。 */
    readonly SoundSource: SoundSource;
    /** 以类型名 SoundSource3D 查询时返回的组件类型。 */
    readonly SoundSource3D: SoundSource3D;
    /** 以类型名 SplinePath 查询时返回的组件类型。 */
    readonly SplinePath: SplinePath;
    /** 以类型名 StaticModel 查询时返回的组件类型。 */
    readonly StaticModel: StaticModel;
    /** 以类型名 StaticModelGroup 查询时返回的组件类型。 */
    readonly StaticModelGroup: StaticModelGroup;
    /** 以类型名 StaticModelMerger 查询时返回的组件类型。 */
    readonly StaticModelMerger: StaticModelMerger;
    /** 以类型名 StaticSprite2D 查询时返回的组件类型。 */
    readonly StaticSprite2D: StaticSprite2D;
    /** 以类型名 StretchableSprite2D 查询时返回的组件类型。 */
    readonly StretchableSprite2D: StretchableSprite2D;
    /** 以类型名 Terrain 查询时返回的组件类型。 */
    readonly Terrain: Terrain;
    /** 以类型名 TerrainPatch 查询时返回的组件类型。 */
    readonly TerrainPatch: TerrainPatch;
    /** 以类型名 Text3D 查询时返回的组件类型。 */
    readonly Text3D: Text3D;
    /** 以类型名 TileMap2D 查询时返回的组件类型。 */
    readonly TileMap2D: TileMap2D;
    /** 以类型名 TileMapLayer2D 查询时返回的组件类型。 */
    readonly TileMapLayer2D: TileMapLayer2D;
    /** 以类型名 UIComponent 查询时返回的组件类型。 */
    readonly UIComponent: UIComponent;
    /** 以类型名 VolumetricCloud 查询时返回的组件类型。 */
    readonly VolumetricCloud: VolumetricCloud;
    /** 以类型名 VoxelAssembly 查询时返回的组件类型。 */
    readonly VoxelAssembly: VoxelAssembly;
    /** 以类型名 VoxelCharacterController 查询时返回的组件类型。 */
    readonly VoxelCharacterController: VoxelCharacterController;
    /** 以类型名 VoxelConstraint 查询时返回的组件类型。 */
    readonly VoxelConstraint: VoxelConstraint;
    /** 以类型名 VoxelPhysicsWorld 查询时返回的组件类型。 */
    readonly VoxelPhysicsWorld: VoxelPhysicsWorld;
    /** 以类型名 VoxelRollingContact 查询时返回的组件类型。 */
    readonly VoxelRollingContact: VoxelRollingContact;
    /** 以类型名 VoxelVehicle 查询时返回的组件类型。 */
    readonly VoxelVehicle: VoxelVehicle;
    /** 以类型名 VoxelVolume 查询时返回的组件类型。 */
    readonly VoxelVolume: VoxelVolume;
    /** 以类型名 WaterBody 查询时返回的组件类型。 */
    readonly WaterBody: WaterBody;
    /** 以类型名 WaterSurface 查询时返回的组件类型。 */
    readonly WaterSurface: WaterSurface;
    /** 以类型名 WaterWorld 查询时返回的组件类型。 */
    readonly WaterWorld: WaterWorld;
    /** 以类型名 WorldPartitionCell 查询时返回的组件类型。 */
    readonly WorldPartitionCell: WorldPartitionCell;
    /** 以类型名 WorldPartitionComponent 查询时返回的组件类型。 */
    readonly WorldPartitionComponent: WorldPartitionComponent;
    /** 以类型名 Zone 查询时返回的组件类型。 */
    readonly Zone: Zone;
}
/**
 * Aim offset，继承自 Component。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class AimOffsetInstance {
    private constructor();
    /** The AimOffset number of bones. */
    get numBones(): number;
    /** The AimOffset target pitch. */
    get targetPitch(): number;
    /** Set the AimOffset target pitch. */
    set targetPitch(value: number);
    /** The AimOffset target yaw. */
    get targetYaw(): number;
    /** Set the AimOffset target yaw. */
    set targetYaw(value: number);
    /** The AimOffset maximum pitch. */
    get maxPitch(): number;
    /** Set the AimOffset maximum pitch. */
    set maxPitch(value: number);
    /** The AimOffset maximum yaw. */
    get maxYaw(): number;
    /** Set the AimOffset maximum yaw. */
    set maxYaw(value: number);
    /** The AimOffset smooth speed. */
    get smoothSpeed(): number;
    /** Set the AimOffset smooth speed. */
    set smoothSpeed(value: number);
    /** The AimOffset yaw compensation. */
    get yawCompensation(): number;
    /** Set the AimOffset yaw compensation. */
    set yawCompensation(value: number);
    /** Whether stabilize is enabled for AimOffset. */
    get stabilize(): boolean;
    /** Enable or disable stabilize for AimOffset. */
    set stabilize(value: boolean);
    /** The AimOffset stabilize parent count. */
    get stabilizeParentCount(): number;
    /** Set the AimOffset stabilize parent count. */
    set stabilizeParentCount(value: number);
    /** 启用状态。 */
    get enabled(): boolean;
    /** 设置启用状态。 */
    set enabled(value: boolean);
    /** Add AimOffset bone. */
    AddBone(boneName: string, pitchWeight: number, yawWeight: number): void;
    /** Remove AimOffset bone. */
    RemoveBone(boneName: string): void;
    /** Clear AimOffset bones. */
    ClearBones(): void;
    /** Return AimOffset number of bones. */
    GetNumBones(): number;
    /** Set AimOffset target pitch. */
    SetTargetPitch(pitch: number): void;
    /** Set AimOffset target yaw. */
    SetTargetYaw(yaw: number): void;
    /** Set AimOffset target angles. */
    SetTargetAngles(pitch: number, yaw: number): void;
    /** Return AimOffset target pitch. */
    GetTargetPitch(): number;
    /** Return AimOffset target yaw. */
    GetTargetYaw(): number;
    /** Set AimOffset maximum pitch. */
    SetMaxPitch(maxPitch: number): void;
    /** Set AimOffset maximum yaw. */
    SetMaxYaw(maxYaw: number): void;
    /** Return AimOffset maximum pitch. */
    GetMaxPitch(): number;
    /** Return AimOffset maximum yaw. */
    GetMaxYaw(): number;
    /** Set AimOffset smooth speed. */
    SetSmoothSpeed(speed: number): void;
    /** Return AimOffset smooth speed. */
    GetSmoothSpeed(): number;
    /** Set AimOffset yaw compensation. */
    SetYawCompensation(compensation: number): void;
    /** Return AimOffset yaw compensation. */
    GetYawCompensation(): number;
    /** Set AimOffset stabilize. */
    SetStabilize(stabilize: boolean): void;
    /** Check whether AimOffset is stabilize. */
    IsStabilize(): boolean;
    /** Set AimOffset stabilize parent count. */
    SetStabilizeParentCount(count: number): void;
    /** Return AimOffset stabilize parent count. */
    GetStabilizeParentCount(): number;
    /** 启用或停用当前对象。 */
    SetEnabled(enabled: boolean): void;
    /** 检查当前对象是否启用。 */
    IsEnabled(): boolean;
    /** Debug print bones on AimOffset. */
    DebugPrintBones(): void;
    /** Add AimOffset bone by bone name. */
    AddBoneByBoneName(boneName: string, weight: number): void;
}
/** 以 AimOffsetInstance 访问 AimOffset 的属性和实例方法。 */
export type AimOffset = AimOffsetInstance;
/**
 * Animated sprite2D，继承自 StaticSprite2D。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class AnimatedSprite2DInstance {
    private constructor();
    /** The AnimatedSprite2D speed. */
    get speed(): number;
    /** Set the AnimatedSprite2D speed. */
    set speed(value: number);
    /** The AnimatedSprite2D entity. */
    get entity(): string;
    /** Set the AnimatedSprite2D entity. */
    set entity(value: string);
    /** The AnimatedSprite2D animation. */
    get animation(): string;
    /** The AnimatedSprite2D animation set. */
    get animationSet(): ApiResources.AnimationSet2D;
    /** Set the AnimatedSprite2D animation set. */
    set animationSet(value: ApiResources.AnimationSet2D);
    /** The AnimatedSprite2D loop mode. */
    get loopMode(): number;
    /** Set the AnimatedSprite2D loop mode. */
    set loopMode(value: number);
    /** Set AnimatedSprite2D animation set. */
    SetAnimationSet(animationSet: ApiResources.AnimationSet2D): void;
    /** Set AnimatedSprite2D entity. */
    SetEntity(entity: string): void;
    /** Set AnimatedSprite2D animation. */
    SetAnimation(name: string, ...options: [loopMode?: number]): void;
    /** Set AnimatedSprite2D loop mode. */
    SetLoopMode(loopMode: number): void;
    /** Set AnimatedSprite2D speed. */
    SetSpeed(speed: number): void;
    /** Return AnimatedSprite2D animation set. */
    GetAnimationSet(): ApiResources.AnimationSet2D;
    /** Return AnimatedSprite2D entity. */
    GetEntity(): string;
    /** Return AnimatedSprite2D animation. */
    GetAnimation(): string;
    /** Return AnimatedSprite2D loop mode. */
    GetLoopMode(): number;
    /** Return AnimatedSprite2D speed. */
    GetSpeed(): number;
}
/** 以 AnimatedSprite2DInstance 访问 AnimatedSprite2D 的属性和实例方法。 */
export type AnimatedSprite2D = AnimatedSprite2DInstance;
/**
 * Animation state machine，继承自 Component。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class AnimationStateMachineInstance {
    private constructor();
    /** 对象名称。 */
    get name(): string;
    /** 设置对象名称。 */
    set name(value: string);
    /** The AnimationStateMachine number of layers. */
    get numLayers(): number;
    /** Whether root motion delta is enabled for AnimationStateMachine. */
    get rootMotionDelta(): boolean;
    /** Load AnimationStateMachine from JSON. */
    LoadFromJSON(json: ApiResources.JSONValue): boolean;
    /** Load AnimationStateMachine from JSON file. */
    LoadFromJSONFile(file: ApiResources.JSONFile): boolean;
    /** 更改当前对象的名称。 */
    SetName(name: string): void;
    /** 返回当前对象的名称。 */
    GetName(): string;
    /** Set AnimationStateMachine default state. */
    SetDefaultState(stateName: string): void;
    /** Set AnimationStateMachine default blend time. */
    SetDefaultBlendTime(time: number): void;
    /** Start on AnimationStateMachine. */
    Start(): void;
    /** Return AnimationStateMachine number of layers. */
    GetNumLayers(): number;
    /** Set AnimationStateMachine layer weight. */
    SetLayerWeight(layerIndex: number, weight: number): void;
    /** Return AnimationStateMachine layer weight. */
    GetLayerWeight(layerIndex: number): number;
    /** Add AnimationStateMachine state from path. */
    AddStateFromPath(stateName: string, animationPath: string, ...options: [loop?: boolean, speed?: number]): void;
    /** Add AnimationStateMachine transition. */
    AddTransition(fromState: string, toState: string, condition: string, ...options: [priority?: number, blendTime?: number]): void;
    /** Add AnimationStateMachine transition simple. */
    AddTransitionSimple(fromState: string, toState: string, condition: string): void;
    /** Define AnimationStateMachine float. */
    DefineFloat(name: string, ...options: [defaultValue?: number, min?: number, max?: number]): void;
    /** Define AnimationStateMachine int. */
    DefineInt(name: string, ...options: [defaultValue?: number, min?: number, max?: number]): void;
    /** Define AnimationStateMachine bool. */
    DefineBool(name: string, ...options: [defaultValue?: boolean]): void;
    /** Define AnimationStateMachine trigger. */
    DefineTrigger(name: string): void;
    /** Set AnimationStateMachine float. */
    SetFloat(name: string, value: number): void;
    /** Set AnimationStateMachine int. */
    SetInt(name: string, value: number): void;
    /** Set AnimationStateMachine bool. */
    SetBool(name: string, value: boolean): void;
    /** Set AnimationStateMachine trigger. */
    SetTrigger(name: string): void;
    /** Return AnimationStateMachine float. */
    GetFloat(name: string): number;
    /** Return AnimationStateMachine int. */
    GetInt(name: string): number;
    /** Return AnimationStateMachine bool. */
    GetBool(name: string): boolean;
    /** Return AnimationStateMachine current state. */
    GetCurrentState(...options: [layerIndex?: number]): string;
    /** Return AnimationStateMachine previous state. */
    GetPreviousState(...options: [layerIndex?: number]): string;
    /** Check whether AnimationStateMachine is in state. */
    IsInState(stateName: string, ...options: [layerIndex?: number]): boolean;
    /** Return AnimationStateMachine state time. */
    GetStateTime(...options: [layerIndex?: number]): number;
    /** Return AnimationStateMachine normalized time. */
    GetNormalizedTime(...options: [layerIndex?: number]): number;
    /** Check whether AnimationStateMachine is animation finished. */
    IsAnimationFinished(...options: [layerIndex?: number]): boolean;
    /** Force state on AnimationStateMachine using stateName, layerIndex. */
    ForceState(stateName: string, ...options: [layerIndex?: number]): void;
    /** Check whether AnimationStateMachine is transitioning. */
    IsTransitioning(...options: [layerIndex?: number]): boolean;
    /** 按给定的时间间隔推进一次更新。 */
    Update(timeStep: number): void;
    /** Check for root motion delta on AnimationStateMachine. */
    HasRootMotionDelta(): boolean;
    /** Peek root motion delta on AnimationStateMachine using duration. */
    PeekRootMotionDelta(duration: number): ApiResources.RootMotionDelta;
    /** Consume root motion delta on AnimationStateMachine using duration. */
    ConsumeRootMotionDelta(duration: number): ApiResources.RootMotionDelta;
    /** Clear AnimationStateMachine root motion deltas. */
    ClearRootMotionDeltas(): void;
    /** Debug print parameters on AnimationStateMachine. */
    DebugPrintParameters(): void;
    /** Debug print state on AnimationStateMachine. */
    DebugPrintState(): void;
    /** Debug print transitions on AnimationStateMachine. */
    DebugPrintTransitions(): void;
    /** Debug print layers on AnimationStateMachine. */
    DebugPrintLayers(): void;
    /** Debug evaluate condition on AnimationStateMachine using condition. */
    DebugEvaluateCondition(condition: string): void;
    /** Debug print skeleton on AnimationStateMachine. */
    DebugPrintSkeleton(): void;
    /** Debug print blend space tracks on AnimationStateMachine. */
    DebugPrintBlendSpaceTracks(): void;
}
/** 以 AnimationStateMachineInstance 访问 AnimationStateMachine 的属性和实例方法。 */
export type AnimationStateMachine = AnimationStateMachineInstance;
/**
 * Billboard set，继承自 Drawable。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class BillboardSetInstance {
    private constructor();
    /** The BillboardSet material. */
    get material(): ApiResources.Material;
    /** Set the BillboardSet material. */
    set material(value: ApiResources.Material);
    /** The BillboardSet number of billboards. */
    get numBillboards(): number;
    /** Set the BillboardSet number of billboards. */
    set numBillboards(value: number);
    /** 是否使用相对坐标。 */
    get relative(): boolean;
    /** Enable or disable relative for BillboardSet. */
    set relative(value: boolean);
    /** 是否应用缩放。 */
    get scaled(): boolean;
    /** Enable or disable scaled for BillboardSet. */
    set scaled(value: boolean);
    /** 是否经过排序。 */
    get sorted(): boolean;
    /** Enable or disable sorted for BillboardSet. */
    set sorted(value: boolean);
    /** 是否保持固定屏幕尺寸。 */
    get fixedScreenSize(): boolean;
    /** Enable or disable fixed screen size for BillboardSet. */
    set fixedScreenSize(value: boolean);
    /** The BillboardSet face camera mode. */
    get faceCameraMode(): number;
    /** Set the BillboardSet face camera mode. */
    set faceCameraMode(value: number);
    /** The BillboardSet minimum angle. */
    get minAngle(): number;
    /** Set the BillboardSet minimum angle. */
    set minAngle(value: number);
    /** The BillboardSet animation lod bias. */
    get animationLodBias(): number;
    /** Set the BillboardSet animation lod bias. */
    set animationLodBias(value: number);
    /** 指定绘制时使用的材质。 */
    SetMaterial(material: ApiResources.Material): void;
    /** Set BillboardSet number of billboards. */
    SetNumBillboards(num: number): void;
    /** Set BillboardSet relative. */
    SetRelative(enable: boolean): void;
    /** Set BillboardSet scaled. */
    SetScaled(enable: boolean): void;
    /** Set BillboardSet sorted. */
    SetSorted(enable: boolean): void;
    /** Set BillboardSet fixed screen size. */
    SetFixedScreenSize(enable: boolean): void;
    /** Set BillboardSet face camera mode. */
    SetFaceCameraMode(mode: number): void;
    /** Set BillboardSet minimum angle. */
    SetMinAngle(angle: number): void;
    /** Set BillboardSet animation lod bias. */
    SetAnimationLodBias(bias: number): void;
    /** Commit on BillboardSet. */
    Commit(): void;
    /** 返回指定的渲染材质。 */
    GetMaterial(): ApiResources.Material;
    /** Return BillboardSet number of billboards. */
    GetNumBillboards(): number;
    /** 判断是否使用相对坐标。 */
    IsRelative(): boolean;
    /** 判断是否应用缩放。 */
    IsScaled(): boolean;
    /** 判断是否经过排序。 */
    IsSorted(): boolean;
    /** 判断是否保持固定屏幕尺寸。 */
    IsFixedScreenSize(): boolean;
    /** Return BillboardSet face camera mode. */
    GetFaceCameraMode(): number;
    /** Return BillboardSet minimum angle. */
    GetMinAngle(): number;
    /** Return BillboardSet animation lod bias. */
    GetAnimationLodBias(): number;
}
/** 以 BillboardSetInstance 访问 BillboardSet 的属性和实例方法。 */
export type BillboardSet = BillboardSetInstance;
/**
 * Cascade particle system instance，继承自 Component。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class CascadeParticleSystemInstanceInstance {
    private constructor();
    /** Activate on CascadeParticleSystemInstance using reset. */
    Activate(...options: [reset?: boolean]): void;
    /** Deactivate on CascadeParticleSystemInstance. */
    Deactivate(): void;
    /** Set CascadeParticleSystemInstance active. */
    SetActive(active: boolean, ...options: [reset?: boolean]): void;
    /** Toggle CascadeParticleSystemInstance active. */
    ToggleActive(): void;
    /** 判断是否处于活动状态。 */
    IsActive(): boolean;
    /** Set CascadeParticleSystemInstance auto destroy. */
    SetAutoDestroy(autoDestroy: boolean): void;
    /** Return CascadeParticleSystemInstance auto destroy. */
    GetAutoDestroy(): boolean;
    /** Return CascadeParticleSystemInstance auto activate. */
    GetAutoActivate(): boolean;
    /** Release CascadeParticleSystemInstance to pool. */
    ReleaseToPool(): void;
    /** Return CascadeParticleSystemInstance pool method. */
    GetPoolMethod(): number;
    /** Set CascadeParticleSystemInstance template. */
    SetTemplate(system: ApiResources.CascadeParticleSystem): void;
    /** Return CascadeParticleSystemInstance template. */
    GetTemplate(): ApiResources.CascadeParticleSystem;
    /** Set CascadeParticleSystemInstance emitter enable. */
    SetEmitterEnable(emitterName: string, enable: boolean): void;
    /** Return CascadeParticleSystemInstance number of active particles. */
    GetNumActiveParticles(): number;
    /** Set CascadeParticleSystemInstance animation lod bias. */
    SetAnimationLodBias(bias: number): void;
    /** Return CascadeParticleSystemInstance animation lod bias. */
    GetAnimationLodBias(): number;
    /** Set CascadeParticleSystemInstance float parameter. */
    SetFloatParameter(name: string, value: number): void;
    /** Set CascadeParticleSystemInstance integer parameter. */
    SetIntParameter(name: string, value: number): void;
    /** Set CascadeParticleSystemInstance bool parameter. */
    SetBoolParameter(name: string, value: boolean): void;
    /** Set CascadeParticleSystemInstance vector parameter. */
    SetVectorParameter(name: string, value: ApiMath.Vector3): void;
    /** Set CascadeParticleSystemInstance color parameter. */
    SetColorParameter(name: string, value: ApiMath.Color): void;
    /** Set CascadeParticleSystemInstance beam end point. */
    SetBeamEndPoint(emitterIndex: number, point: ApiMath.Vector3): void;
    /** Set CascadeParticleSystemInstance beam source point. */
    SetBeamSourcePoint(emitterIndex: number, point: ApiMath.Vector3, sourceIndex: number): void;
    /** Set CascadeParticleSystemInstance beam source tangent. */
    SetBeamSourceTangent(emitterIndex: number, tangent: ApiMath.Vector3, sourceIndex: number): void;
    /** Set CascadeParticleSystemInstance beam source strength. */
    SetBeamSourceStrength(emitterIndex: number, strength: number, sourceIndex: number): void;
    /** Set CascadeParticleSystemInstance beam target point. */
    SetBeamTargetPoint(emitterIndex: number, point: ApiMath.Vector3, targetIndex: number): void;
    /** Set CascadeParticleSystemInstance beam target tangent. */
    SetBeamTargetTangent(emitterIndex: number, tangent: ApiMath.Vector3, targetIndex: number): void;
    /** Set CascadeParticleSystemInstance beam target strength. */
    SetBeamTargetStrength(emitterIndex: number, strength: number, targetIndex: number): void;
    /** Begin CascadeParticleSystemInstance trails. */
    BeginTrails(firstSocketName: string, secondSocketName: string, widthMode: number, width: number): void;
    /** End CascadeParticleSystemInstance trails. */
    EndTrails(): void;
    /** Set CascadeParticleSystemInstance trail source data. */
    SetTrailSourceData(firstSocketName: string, secondSocketName: string, widthMode: number, width: number): void;
    /**
     * 读取终点（第 0 个目标点）；未设置时返回 false, Option.None()。
     * @returns ok、point
     */
    GetBeamEndPoint(emitterIndex: number): [boolean, Option<ApiMath.Vector3>];
    /**
     * 读取第 sourceIndex 个源点；未设置时返回 false, Option.None()。
     * @returns ok、point
     */
    GetBeamSourcePoint(emitterIndex: number, sourceIndex: number): [boolean, Option<ApiMath.Vector3>];
    /**
     * 读取第 sourceIndex 个源点切线；未设置时返回 false, Option.None()。
     * @returns ok、tangent
     */
    GetBeamSourceTangent(emitterIndex: number, sourceIndex: number): [boolean, Option<ApiMath.Vector3>];
    /**
     * 读取第 sourceIndex 个源点强度；未设置时返回 false, Option.None()。
     * @returns ok、strength
     */
    GetBeamSourceStrength(emitterIndex: number, sourceIndex: number): [boolean, Option<number>];
    /**
     * 读取第 targetIndex 个目标点；未设置时返回 false, Option.None()。
     * @returns ok、point
     */
    GetBeamTargetPoint(emitterIndex: number, targetIndex: number): [boolean, Option<ApiMath.Vector3>];
    /**
     * 读取第 targetIndex 个目标点切线；未设置时返回 false, Option.None()。
     * @returns ok、tangent
     */
    GetBeamTargetTangent(emitterIndex: number, targetIndex: number): [boolean, Option<ApiMath.Vector3>];
    /**
     * 读取第 targetIndex 个目标点强度；未设置时返回 false, Option.None()。
     * @returns ok、strength
     */
    GetBeamTargetStrength(emitterIndex: number, targetIndex: number): [boolean, Option<number>];
}
/** 以 CascadeParticleSystemInstanceInstance 访问 CascadeParticleSystemInstance 的属性和实例方法。 */
export type CascadeParticleSystemInstance = CascadeParticleSystemInstanceInstance;
/**
 * Character component，继承自 Component。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class CharacterComponentInstance {
    private constructor();
    /** The CharacterComponent rotation speed. */
    get rotationSpeed(): number;
    /** Set the CharacterComponent rotation speed. */
    set rotationSpeed(value: number);
    /** Whether auto rotate to move dir is enabled for CharacterComponent. */
    get autoRotateToMoveDir(): boolean;
    /** Enable or disable auto rotate to move dir for CharacterComponent. */
    set autoRotateToMoveDir(value: boolean);
    /** The CharacterComponent air control factor. */
    get airControlFactor(): number;
    /** Set the CharacterComponent air control factor. */
    set airControlFactor(value: number);
    /** The CharacterComponent air friction. */
    get airFriction(): number;
    /** Set the CharacterComponent air friction. */
    set airFriction(value: number);
    /** The CharacterComponent air speed ratio. */
    get airSpeedRatio(): number;
    /** Set the CharacterComponent air speed ratio. */
    set airSpeedRatio(value: number);
    /** The CharacterComponent walk speed. */
    get walkSpeed(): number;
    /** Set the CharacterComponent walk speed. */
    set walkSpeed(value: number);
    /** The CharacterComponent run speed. */
    get runSpeed(): number;
    /** Set the CharacterComponent run speed. */
    set runSpeed(value: number);
    /** Whether enable walk mode is enabled for CharacterComponent. */
    get enableWalkMode(): boolean;
    /** Enable or disable enable walk mode for CharacterComponent. */
    set enableWalkMode(value: boolean);
    /** Whether apply root motion is enabled for CharacterComponent. */
    get applyRootMotion(): boolean;
    /** Enable or disable apply root motion for CharacterComponent. */
    set applyRootMotion(value: boolean);
    /** The CharacterComponent apply root motion channels. */
    get applyRootMotionChannels(): number;
    /** Set the CharacterComponent apply root motion channels. */
    set applyRootMotionChannels(value: number);
    /** The CharacterComponent move speed. */
    get moveSpeed(): number;
    /** 是否正在移动。 */
    get moving(): boolean;
    /** 是否接触地面。 */
    get onGround(): boolean;
    /** 是否正在跳跃。 */
    get jumping(): boolean;
    /** Whether jump started is enabled for CharacterComponent. */
    get jumpStarted(): boolean;
    /** The CharacterComponent local velocity X. */
    get localVelocityX(): number;
    /** The CharacterComponent local velocity Y. */
    get localVelocityY(): number;
    /** The CharacterComponent smooth move speed. */
    get smoothMoveSpeed(): number;
    /** The CharacterComponent move direction. */
    get moveDirection(): number;
    /** Set CharacterComponent rotation speed. */
    SetRotationSpeed(speed: number): void;
    /** Return CharacterComponent rotation speed. */
    GetRotationSpeed(): number;
    /** Set CharacterComponent auto rotate to move dir. */
    SetAutoRotateToMoveDir(enable: boolean): void;
    /** Return CharacterComponent auto rotate to move dir. */
    GetAutoRotateToMoveDir(): boolean;
    /** Set CharacterComponent air control factor. */
    SetAirControlFactor(factor: number): void;
    /** Return CharacterComponent air control factor. */
    GetAirControlFactor(): number;
    /** Set CharacterComponent air friction. */
    SetAirFriction(friction: number): void;
    /** Return CharacterComponent air friction. */
    GetAirFriction(): number;
    /** Set CharacterComponent air speed ratio. */
    SetAirSpeedRatio(ratio: number): void;
    /** Return CharacterComponent air speed ratio. */
    GetAirSpeedRatio(): number;
    /** Set CharacterComponent walk speed. */
    SetWalkSpeed(speed: number): void;
    /** Return CharacterComponent walk speed. */
    GetWalkSpeed(): number;
    /** Set CharacterComponent run speed. */
    SetRunSpeed(speed: number): void;
    /** Return CharacterComponent run speed. */
    GetRunSpeed(): number;
    /** Set CharacterComponent enable walk mode. */
    SetEnableWalkMode(enable: boolean): void;
    /** Return CharacterComponent enable walk mode. */
    GetEnableWalkMode(): boolean;
    /** Set CharacterComponent apply root motion. */
    SetApplyRootMotion(enable: boolean): void;
    /** Return CharacterComponent apply root motion. */
    GetApplyRootMotion(): boolean;
    /** Set CharacterComponent apply root motion channels. */
    SetApplyRootMotionChannels(channels: number): void;
    /** Return CharacterComponent apply root motion channels. */
    GetApplyRootMotionChannels(): number;
    /** Return CharacterComponent move speed. */
    GetMoveSpeed(): number;
    /** 判断是否正在移动。 */
    IsMoving(): boolean;
    /** 判断是否接触地面。 */
    IsOnGround(): boolean;
    /** 判断是否正在跳跃。 */
    IsJumping(): boolean;
    /** Check whether CharacterComponent is jump started. */
    IsJumpStarted(): boolean;
    /** Return CharacterComponent local velocity X. */
    GetLocalVelocityX(): number;
    /** Return CharacterComponent local velocity Y. */
    GetLocalVelocityY(): number;
    /** Return CharacterComponent smooth move speed. */
    GetSmoothMoveSpeed(): number;
    /** Return CharacterComponent move direction. */
    GetMoveDirection(): number;
    /** 创建使用默认参数的 CharacterComponent。 */
    static new(): CharacterComponent;
}
/** 以 CharacterComponentInstance 访问 CharacterComponent 的属性和实例方法。 */
export type CharacterComponent = CharacterComponentInstance;
/** 创建使用默认参数的 CharacterComponent。 */
export declare function CharacterComponent(): CharacterComponent;
/**
 * Collision box2D，继承自 CollisionShape2D。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class CollisionBox2DInstance {
    private constructor();
    /** 尺寸或大小。 */
    get size(): ApiMath.Vector2;
    /** 设置尺寸或大小。 */
    set size(value: ApiMath.Vector2);
    /** The CollisionBox2D center. */
    get center(): ApiMath.Vector2;
    /** Set the CollisionBox2D center. */
    set center(value: ApiMath.Vector2);
    /** The CollisionBox2D angle. */
    get angle(): number;
    /** Set the CollisionBox2D angle. */
    set angle(value: number);
    /** Set CollisionBox2D size. */
    SetSize(size: ApiMath.Vector2): void;
    /** Set CollisionBox2D center. */
    SetCenter(center: ApiMath.Vector2): void;
    /** Set CollisionBox2D angle. */
    SetAngle(angle: number): void;
    /** 返回当前大小。 */
    GetSize(): ApiMath.Vector2;
    /** Return CollisionBox2D center. */
    GetCenter(): ApiMath.Vector2;
    /** Return CollisionBox2D angle. */
    GetAngle(): number;
    /** Set CollisionBox2D size by width and height. */
    SetSizeByWidthAndHeight(width: number, height: number): void;
    /** Set CollisionBox2D center XY. */
    SetCenterXY(x: number, y: number): void;
}
/** 以 CollisionBox2DInstance 访问 CollisionBox2D 的属性和实例方法。 */
export type CollisionBox2D = CollisionBox2DInstance;
/**
 * Collision chain2D，继承自 CollisionShape2D。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class CollisionChain2DInstance {
    private constructor();
    /** 是否循环执行。 */
    get loop(): boolean;
    /** Enable or disable loop for CollisionChain2D. */
    set loop(value: boolean);
    /** The CollisionChain2D vertex count. */
    get vertexCount(): number;
    /** Set the CollisionChain2D vertex count. */
    set vertexCount(value: number);
    /** Set CollisionChain2D loop. */
    SetLoop(loop: boolean): void;
    /** Set CollisionChain2D vertex count. */
    SetVertexCount(count: number): void;
    /** Set CollisionChain2D vertex. */
    SetVertex(index: number, vertex: ApiMath.Vector2): void;
    /** Set CollisionChain2D vertices. */
    SetVertices(vertices: ReadonlyArray<ApiMath.Vector2>): void;
    /** Return CollisionChain2D loop. */
    GetLoop(): boolean;
    /** Return CollisionChain2D vertex count. */
    GetVertexCount(): number;
    /** Return CollisionChain2D vertex. */
    GetVertex(index: number): ApiMath.Vector2;
}
/** 以 CollisionChain2DInstance 访问 CollisionChain2D 的属性和实例方法。 */
export type CollisionChain2D = CollisionChain2DInstance;
/**
 * Collision circle2D，继承自 CollisionShape2D。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class CollisionCircle2DInstance {
    private constructor();
    /** 半径。 */
    get radius(): number;
    /** 设置半径。 */
    set radius(value: number);
    /** The CollisionCircle2D center. */
    get center(): ApiMath.Vector2;
    /** Set the CollisionCircle2D center. */
    set center(value: ApiMath.Vector2);
    /** Set CollisionCircle2D radius. */
    SetRadius(radius: number): void;
    /** Set CollisionCircle2D center. */
    SetCenter(center: ApiMath.Vector2): void;
    /** Return CollisionCircle2D radius. */
    GetRadius(): number;
    /** Return CollisionCircle2D center. */
    GetCenter(): ApiMath.Vector2;
    /** Set CollisionCircle2D center XY. */
    SetCenterXY(x: number, y: number): void;
}
/** 以 CollisionCircle2DInstance 访问 CollisionCircle2D 的属性和实例方法。 */
export type CollisionCircle2D = CollisionCircle2DInstance;
/**
 * Collision edge2D，继承自 CollisionShape2D。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class CollisionEdge2DInstance {
    private constructor();
    /** The CollisionEdge2D vertex1. */
    get vertex1(): ApiMath.Vector2;
    /** Set the CollisionEdge2D vertex1. */
    set vertex1(value: ApiMath.Vector2);
    /** The CollisionEdge2D vertex2. */
    get vertex2(): ApiMath.Vector2;
    /** Set the CollisionEdge2D vertex2. */
    set vertex2(value: ApiMath.Vector2);
    /** Set CollisionEdge2D vertex1. */
    SetVertex1(vertex: ApiMath.Vector2): void;
    /** Set CollisionEdge2D vertex2. */
    SetVertex2(vertex: ApiMath.Vector2): void;
    /** Set CollisionEdge2D vertices. */
    SetVertices(vertex1: ApiMath.Vector2, vertex2: ApiMath.Vector2): void;
    /** Return CollisionEdge2D vertex1. */
    GetVertex1(): ApiMath.Vector2;
    /** Return CollisionEdge2D vertex2. */
    GetVertex2(): ApiMath.Vector2;
}
/** 以 CollisionEdge2DInstance 访问 CollisionEdge2D 的属性和实例方法。 */
export type CollisionEdge2D = CollisionEdge2DInstance;
/**
 * Collision polygon2D，继承自 CollisionShape2D。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class CollisionPolygon2DInstance {
    private constructor();
    /** The CollisionPolygon2D vertex count. */
    get vertexCount(): number;
    /** Set the CollisionPolygon2D vertex count. */
    set vertexCount(value: number);
    /** Set CollisionPolygon2D vertex count. */
    SetVertexCount(count: number): void;
    /** Set CollisionPolygon2D vertex. */
    SetVertex(index: number, vertex: ApiMath.Vector2): void;
    /** Set CollisionPolygon2D vertices. */
    SetVertices(vertices: ReadonlyArray<ApiMath.Vector2>): void;
    /** Return CollisionPolygon2D vertex count. */
    GetVertexCount(): number;
    /** Return CollisionPolygon2D vertex. */
    GetVertex(index: number): ApiMath.Vector2;
}
/** 以 CollisionPolygon2DInstance 访问 CollisionPolygon2D 的属性和实例方法。 */
export type CollisionPolygon2D = CollisionPolygon2DInstance;
/**
 * Collision shape2D，继承自 Component。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class CollisionShape2DInstance {
    private constructor();
    /** 是否仅作为触发器。 */
    get trigger(): boolean;
    /** Enable or disable trigger for CollisionShape2D. */
    set trigger(value: boolean);
    /** The CollisionShape2D category bits. */
    get categoryBits(): number;
    /** Set the CollisionShape2D category bits. */
    set categoryBits(value: number);
    /** The CollisionShape2D mask bits. */
    get maskBits(): number;
    /** Set the CollisionShape2D mask bits. */
    set maskBits(value: number);
    /** The CollisionShape2D group index. */
    get groupIndex(): number;
    /** Set the CollisionShape2D group index. */
    set groupIndex(value: number);
    /** The CollisionShape2D density. */
    get density(): number;
    /** Set the CollisionShape2D density. */
    set density(value: number);
    /** The CollisionShape2D friction. */
    get friction(): number;
    /** Set the CollisionShape2D friction. */
    set friction(value: number);
    /** The CollisionShape2D restitution. */
    get restitution(): number;
    /** Set the CollisionShape2D restitution. */
    set restitution(value: number);
    /** 刚体质量。 */
    get mass(): number;
    /** The CollisionShape2D inertia. */
    get inertia(): number;
    /** The CollisionShape2D mass center. */
    get massCenter(): ApiMath.Vector2;
    /** Set CollisionShape2D trigger. */
    SetTrigger(trigger: boolean): void;
    /** Set CollisionShape2D category bits. */
    SetCategoryBits(categoryBits: number): void;
    /** Set CollisionShape2D mask bits. */
    SetMaskBits(maskBits: number): void;
    /** Set CollisionShape2D group index. */
    SetGroupIndex(groupIndex: number): void;
    /** Set CollisionShape2D density. */
    SetDensity(density: number): void;
    /** Set CollisionShape2D friction. */
    SetFriction(friction: number): void;
    /** Set CollisionShape2D restitution. */
    SetRestitution(restitution: number): void;
    /** 判断是否仅作为触发器。 */
    IsTrigger(): boolean;
    /** Return CollisionShape2D category bits. */
    GetCategoryBits(): number;
    /** Return CollisionShape2D mask bits. */
    GetMaskBits(): number;
    /** Return CollisionShape2D group index. */
    GetGroupIndex(): number;
    /** Return CollisionShape2D density. */
    GetDensity(): number;
    /** Return CollisionShape2D friction. */
    GetFriction(): number;
    /** Return CollisionShape2D restitution. */
    GetRestitution(): number;
    /** 返回刚体质量。 */
    GetMass(): number;
    /** Return CollisionShape2D inertia. */
    GetInertia(): number;
    /** Return CollisionShape2D mass center. */
    GetMassCenter(): ApiMath.Vector2;
}
/** 以 CollisionShape2DInstance 访问 CollisionShape2D 的属性和实例方法。 */
export type CollisionShape2D = CollisionShape2DInstance;
/**
 * Constraint，继承自 Component。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class ConstraintInstance {
    private constructor();
    /** The Constraint physics world. */
    get physicsWorld(): PhysicsWorld;
    /** The Constraint constraint type. */
    get constraintType(): number;
    /** Set the Constraint constraint type. */
    set constraintType(value: number);
    /** The Constraint own body. */
    get ownBody(): RigidBody;
    /** The Constraint other body. */
    get otherBody(): RigidBody;
    /** Set the Constraint other body. */
    set otherBody(value: RigidBody);
    /** 当前位置。 */
    get position(): ApiMath.Vector3;
    /** 设置当前位置。 */
    set position(value: ApiMath.Vector3);
    /** 相对父级的旋转。 */
    get rotation(): ApiMath.Quaternion;
    /** 设置相对父级的旋转。 */
    set rotation(value: ApiMath.Quaternion);
    /** The Constraint axis. */
    get axis(): ApiMath.Vector3;
    /** Set the Constraint axis. */
    set axis(value: ApiMath.Vector3);
    /** The Constraint other position. */
    get otherPosition(): ApiMath.Vector3;
    /** Set the Constraint other position. */
    set otherPosition(value: ApiMath.Vector3);
    /** The Constraint other rotation. */
    get otherRotation(): ApiMath.Quaternion;
    /** Set the Constraint other rotation. */
    set otherRotation(value: ApiMath.Quaternion);
    /** The Constraint other axis. */
    get otherAxis(): ApiMath.Vector3;
    /** Set the Constraint other axis. */
    set otherAxis(value: ApiMath.Vector3);
    /** The Constraint world position. */
    get worldPosition(): ApiMath.Vector3;
    /** Set the Constraint world position. */
    set worldPosition(value: ApiMath.Vector3);
    /** The Constraint high limit. */
    get highLimit(): ApiMath.Vector2;
    /** Set the Constraint high limit. */
    set highLimit(value: ApiMath.Vector2);
    /** The Constraint low limit. */
    get lowLimit(): ApiMath.Vector2;
    /** Set the Constraint low limit. */
    set lowLimit(value: ApiMath.Vector2);
    /** The Constraint ERP. */
    get ERP(): number;
    /** Set the Constraint ERP. */
    set ERP(value: number);
    /** The Constraint CFM. */
    get CFM(): number;
    /** Set the Constraint CFM. */
    set CFM(value: number);
    /** Whether disable collision is enabled for Constraint. */
    get disableCollision(): boolean;
    /** Enable or disable disable collision for Constraint. */
    set disableCollision(value: boolean);
    /** Set Constraint constraint type. */
    SetConstraintType(typeValue: number): void;
    /** Set Constraint other body. */
    SetOtherBody(body: RigidBody): void;
    /** 设置当前对象的位置。 */
    SetPosition(position: ApiMath.Vector3): void;
    /** 设置当前对象的旋转。 */
    SetRotation(rotation: ApiMath.Quaternion): void;
    /** Set Constraint axis. */
    SetAxis(axis: ApiMath.Vector3): void;
    /** Set Constraint other position. */
    SetOtherPosition(position: ApiMath.Vector3): void;
    /** Set Constraint other rotation. */
    SetOtherRotation(rotation: ApiMath.Quaternion): void;
    /** Set Constraint other axis. */
    SetOtherAxis(axis: ApiMath.Vector3): void;
    /** Set Constraint world position. */
    SetWorldPosition(position: ApiMath.Vector3): void;
    /** Set Constraint high limit. */
    SetHighLimit(limit: ApiMath.Vector2): void;
    /** Set Constraint low limit. */
    SetLowLimit(limit: ApiMath.Vector2): void;
    /** Set Constraint ERP. */
    SetERP(erp: number): void;
    /** Set Constraint CFM. */
    SetCFM(cfm: number): void;
    /** Set Constraint disable collision. */
    SetDisableCollision(disable: boolean): void;
    /** Return Constraint physics world. */
    GetPhysicsWorld(): PhysicsWorld;
    /** Return Constraint constraint type. */
    GetConstraintType(): number;
    /** Return Constraint own body. */
    GetOwnBody(): RigidBody;
    /** Return Constraint other body. */
    GetOtherBody(): RigidBody;
    /** 返回当前对象的位置。 */
    GetPosition(): ApiMath.Vector3;
    /** 返回当前对象的旋转。 */
    GetRotation(): ApiMath.Quaternion;
    /** Return Constraint other position. */
    GetOtherPosition(): ApiMath.Vector3;
    /** Return Constraint other rotation. */
    GetOtherRotation(): ApiMath.Quaternion;
    /** Return Constraint world position. */
    GetWorldPosition(): ApiMath.Vector3;
    /** Return Constraint high limit. */
    GetHighLimit(): ApiMath.Vector2;
    /** Return Constraint low limit. */
    GetLowLimit(): ApiMath.Vector2;
    /** Return Constraint ERP. */
    GetERP(): number;
    /** Return Constraint CFM. */
    GetCFM(): number;
    /** Return Constraint disable collision. */
    GetDisableCollision(): boolean;
    /** 创建使用默认参数的 Constraint。 */
    static new(): Constraint;
}
/** 以 ConstraintInstance 访问 Constraint 的属性和实例方法。 */
export type Constraint = ConstraintInstance;
/** 创建使用默认参数的 Constraint。 */
export declare function Constraint(): Constraint;
/**
 * Constraint2D，继承自 Component。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class Constraint2DInstance {
    private constructor();
    /** The Constraint2D owner body. */
    get ownerBody(): RigidBody2D;
    /** The Constraint2D other body. */
    get otherBody(): RigidBody2D;
    /** Set the Constraint2D other body. */
    set otherBody(value: RigidBody2D);
    /** Whether collide connected is enabled for Constraint2D. */
    get collideConnected(): boolean;
    /** Enable or disable collide connected for Constraint2D. */
    set collideConnected(value: boolean);
    /** Set Constraint2D other body. */
    SetOtherBody(body: RigidBody2D): void;
    /** Set Constraint2D collide connected. */
    SetCollideConnected(collideConnected: boolean): void;
    /** Return Constraint2D owner body. */
    GetOwnerBody(): RigidBody2D;
    /** Return Constraint2D other body. */
    GetOtherBody(): RigidBody2D;
    /** Return Constraint2D collide connected. */
    GetCollideConnected(): boolean;
}
/** 以 Constraint2DInstance 访问 Constraint2D 的属性和实例方法。 */
export type Constraint2D = Constraint2DInstance;
/**
 * Constraint distance2D，继承自 Constraint2D。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class ConstraintDistance2DInstance {
    private constructor();
    /** The ConstraintDistance2D owner body anchor. */
    get ownerBodyAnchor(): ApiMath.Vector2;
    /** Set the ConstraintDistance2D owner body anchor. */
    set ownerBodyAnchor(value: ApiMath.Vector2);
    /** The ConstraintDistance2D other body anchor. */
    get otherBodyAnchor(): ApiMath.Vector2;
    /** Set the ConstraintDistance2D other body anchor. */
    set otherBodyAnchor(value: ApiMath.Vector2);
    /** The ConstraintDistance2D frequency hz. */
    get frequencyHz(): number;
    /** Set the ConstraintDistance2D frequency hz. */
    set frequencyHz(value: number);
    /** The ConstraintDistance2D damping ratio. */
    get dampingRatio(): number;
    /** Set the ConstraintDistance2D damping ratio. */
    set dampingRatio(value: number);
    /** 长度。 */
    get length(): number;
    /** 设置长度。 */
    set length(value: number);
    /** Set ConstraintDistance2D owner body anchor. */
    SetOwnerBodyAnchor(anchor: ApiMath.Vector2): void;
    /** Set ConstraintDistance2D other body anchor. */
    SetOtherBodyAnchor(anchor: ApiMath.Vector2): void;
    /** Set ConstraintDistance2D frequency hz. */
    SetFrequencyHz(frequencyHz: number): void;
    /** Set ConstraintDistance2D damping ratio. */
    SetDampingRatio(dampingRatio: number): void;
    /** Set ConstraintDistance2D length. */
    SetLength(length: number): void;
    /** Return ConstraintDistance2D owner body anchor. */
    GetOwnerBodyAnchor(): ApiMath.Vector2;
    /** Return ConstraintDistance2D other body anchor. */
    GetOtherBodyAnchor(): ApiMath.Vector2;
    /** Return ConstraintDistance2D frequency hz. */
    GetFrequencyHz(): number;
    /** Return ConstraintDistance2D damping ratio. */
    GetDampingRatio(): number;
    /** Return ConstraintDistance2D length. */
    GetLength(): number;
}
/** 以 ConstraintDistance2DInstance 访问 ConstraintDistance2D 的属性和实例方法。 */
export type ConstraintDistance2D = ConstraintDistance2DInstance;
/**
 * Constraint friction2D，继承自 Constraint2D。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class ConstraintFriction2DInstance {
    private constructor();
    /** The ConstraintFriction2D anchor. */
    get anchor(): ApiMath.Vector2;
    /** Set the ConstraintFriction2D anchor. */
    set anchor(value: ApiMath.Vector2);
    /** The ConstraintFriction2D maximum force. */
    get maxForce(): number;
    /** Set the ConstraintFriction2D maximum force. */
    set maxForce(value: number);
    /** The ConstraintFriction2D maximum torque. */
    get maxTorque(): number;
    /** Set the ConstraintFriction2D maximum torque. */
    set maxTorque(value: number);
    /** Set ConstraintFriction2D anchor. */
    SetAnchor(anchor: ApiMath.Vector2): void;
    /** Set ConstraintFriction2D maximum force. */
    SetMaxForce(maxForce: number): void;
    /** Set ConstraintFriction2D maximum torque. */
    SetMaxTorque(maxTorque: number): void;
    /** Return ConstraintFriction2D anchor. */
    GetAnchor(): ApiMath.Vector2;
    /** Return ConstraintFriction2D maximum force. */
    GetMaxForce(): number;
    /** Return ConstraintFriction2D maximum torque. */
    GetMaxTorque(): number;
}
/** 以 ConstraintFriction2DInstance 访问 ConstraintFriction2D 的属性和实例方法。 */
export type ConstraintFriction2D = ConstraintFriction2DInstance;
/**
 * Constraint gear2D，继承自 Constraint2D。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class ConstraintGear2DInstance {
    private constructor();
    /** The ConstraintGear2D owner constraint. */
    get ownerConstraint(): Constraint2D;
    /** Set the ConstraintGear2D owner constraint. */
    set ownerConstraint(value: Constraint2D);
    /** The ConstraintGear2D other constraint. */
    get otherConstraint(): Constraint2D;
    /** Set the ConstraintGear2D other constraint. */
    set otherConstraint(value: Constraint2D);
    /** The ConstraintGear2D ratio. */
    get ratio(): number;
    /** Set the ConstraintGear2D ratio. */
    set ratio(value: number);
    /** Set ConstraintGear2D owner constraint. */
    SetOwnerConstraint(constraint: Constraint2D): void;
    /** Set ConstraintGear2D other constraint. */
    SetOtherConstraint(constraint: Constraint2D): void;
    /** Set ConstraintGear2D ratio. */
    SetRatio(ratio: number): void;
    /** Return ConstraintGear2D owner constraint. */
    GetOwnerConstraint(): Constraint2D;
    /** Return ConstraintGear2D other constraint. */
    GetOtherConstraint(): Constraint2D;
    /** Return ConstraintGear2D ratio. */
    GetRatio(): number;
}
/** 以 ConstraintGear2DInstance 访问 ConstraintGear2D 的属性和实例方法。 */
export type ConstraintGear2D = ConstraintGear2DInstance;
/**
 * Constraint motor2D，继承自 Constraint2D。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class ConstraintMotor2DInstance {
    private constructor();
    /** The ConstraintMotor2D linear offset. */
    get linearOffset(): ApiMath.Vector2;
    /** Set the ConstraintMotor2D linear offset. */
    set linearOffset(value: ApiMath.Vector2);
    /** The ConstraintMotor2D angular offset. */
    get angularOffset(): number;
    /** Set the ConstraintMotor2D angular offset. */
    set angularOffset(value: number);
    /** The ConstraintMotor2D maximum force. */
    get maxForce(): number;
    /** Set the ConstraintMotor2D maximum force. */
    set maxForce(value: number);
    /** The ConstraintMotor2D maximum torque. */
    get maxTorque(): number;
    /** Set the ConstraintMotor2D maximum torque. */
    set maxTorque(value: number);
    /** The ConstraintMotor2D correction factor. */
    get correctionFactor(): number;
    /** Set the ConstraintMotor2D correction factor. */
    set correctionFactor(value: number);
    /** Set ConstraintMotor2D linear offset. */
    SetLinearOffset(linearOffset: ApiMath.Vector2): void;
    /** Set ConstraintMotor2D angular offset. */
    SetAngularOffset(angularOffset: number): void;
    /** Set ConstraintMotor2D maximum force. */
    SetMaxForce(maxForce: number): void;
    /** Set ConstraintMotor2D maximum torque. */
    SetMaxTorque(maxTorque: number): void;
    /** Set ConstraintMotor2D correction factor. */
    SetCorrectionFactor(correctionFactor: number): void;
    /** Return ConstraintMotor2D linear offset. */
    GetLinearOffset(): ApiMath.Vector2;
    /** Return ConstraintMotor2D angular offset. */
    GetAngularOffset(): number;
    /** Return ConstraintMotor2D maximum force. */
    GetMaxForce(): number;
    /** Return ConstraintMotor2D maximum torque. */
    GetMaxTorque(): number;
    /** Return ConstraintMotor2D correction factor. */
    GetCorrectionFactor(): number;
}
/** 以 ConstraintMotor2DInstance 访问 ConstraintMotor2D 的属性和实例方法。 */
export type ConstraintMotor2D = ConstraintMotor2DInstance;
/**
 * Constraint mouse2D，继承自 Constraint2D。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class ConstraintMouse2DInstance {
    private constructor();
    /** The ConstraintMouse2D target. */
    get target(): ApiMath.Vector2;
    /** Set the ConstraintMouse2D target. */
    set target(value: ApiMath.Vector2);
    /** The ConstraintMouse2D maximum force. */
    get maxForce(): number;
    /** Set the ConstraintMouse2D maximum force. */
    set maxForce(value: number);
    /** The ConstraintMouse2D frequency hz. */
    get frequencyHz(): number;
    /** Set the ConstraintMouse2D frequency hz. */
    set frequencyHz(value: number);
    /** The ConstraintMouse2D damping ratio. */
    get dampingRatio(): number;
    /** Set the ConstraintMouse2D damping ratio. */
    set dampingRatio(value: number);
    /** Set ConstraintMouse2D target. */
    SetTarget(target: ApiMath.Vector2): void;
    /** Set ConstraintMouse2D maximum force. */
    SetMaxForce(maxForce: number): void;
    /** Set ConstraintMouse2D frequency hz. */
    SetFrequencyHz(frequencyHz: number): void;
    /** Set ConstraintMouse2D damping ratio. */
    SetDampingRatio(dampingRatio: number): void;
    /** Return ConstraintMouse2D target. */
    GetTarget(): ApiMath.Vector2;
    /** Return ConstraintMouse2D maximum force. */
    GetMaxForce(): number;
    /** Return ConstraintMouse2D frequency hz. */
    GetFrequencyHz(): number;
    /** Return ConstraintMouse2D damping ratio. */
    GetDampingRatio(): number;
}
/** 以 ConstraintMouse2DInstance 访问 ConstraintMouse2D 的属性和实例方法。 */
export type ConstraintMouse2D = ConstraintMouse2DInstance;
/**
 * Constraint prismatic2D，继承自 Constraint2D。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class ConstraintPrismatic2DInstance {
    private constructor();
    /** The ConstraintPrismatic2D anchor. */
    get anchor(): ApiMath.Vector2;
    /** Set the ConstraintPrismatic2D anchor. */
    set anchor(value: ApiMath.Vector2);
    /** The ConstraintPrismatic2D axis. */
    get axis(): ApiMath.Vector2;
    /** Set the ConstraintPrismatic2D axis. */
    set axis(value: ApiMath.Vector2);
    /** Whether enable limit is enabled for ConstraintPrismatic2D. */
    get enableLimit(): boolean;
    /** Enable or disable enable limit for ConstraintPrismatic2D. */
    set enableLimit(value: boolean);
    /** The ConstraintPrismatic2D lower translation. */
    get lowerTranslation(): number;
    /** Set the ConstraintPrismatic2D lower translation. */
    set lowerTranslation(value: number);
    /** The ConstraintPrismatic2D upper translation. */
    get upperTranslation(): number;
    /** Set the ConstraintPrismatic2D upper translation. */
    set upperTranslation(value: number);
    /** 是否启用了马达。 */
    get enableMotor(): boolean;
    /** Enable or disable enable motor for ConstraintPrismatic2D. */
    set enableMotor(value: boolean);
    /** The ConstraintPrismatic2D maximum motor force. */
    get maxMotorForce(): number;
    /** Set the ConstraintPrismatic2D maximum motor force. */
    set maxMotorForce(value: number);
    /** The ConstraintPrismatic2D motor speed. */
    get motorSpeed(): number;
    /** Set the ConstraintPrismatic2D motor speed. */
    set motorSpeed(value: number);
    /** Set ConstraintPrismatic2D anchor. */
    SetAnchor(anchor: ApiMath.Vector2): void;
    /** Set ConstraintPrismatic2D axis. */
    SetAxis(axis: ApiMath.Vector2): void;
    /** Set ConstraintPrismatic2D enable limit. */
    SetEnableLimit(enableLimit: boolean): void;
    /** Set ConstraintPrismatic2D lower translation. */
    SetLowerTranslation(lowerTranslation: number): void;
    /** Set ConstraintPrismatic2D upper translation. */
    SetUpperTranslation(upperTranslation: number): void;
    /** Set ConstraintPrismatic2D enable motor. */
    SetEnableMotor(enableMotor: boolean): void;
    /** Set ConstraintPrismatic2D maximum motor force. */
    SetMaxMotorForce(maxMotorForce: number): void;
    /** Set ConstraintPrismatic2D motor speed. */
    SetMotorSpeed(motorSpeed: number): void;
    /** Return ConstraintPrismatic2D anchor. */
    GetAnchor(): ApiMath.Vector2;
    /** Return ConstraintPrismatic2D axis. */
    GetAxis(): ApiMath.Vector2;
    /** Return ConstraintPrismatic2D enable limit. */
    GetEnableLimit(): boolean;
    /** Return ConstraintPrismatic2D lower translation. */
    GetLowerTranslation(): number;
    /** Return ConstraintPrismatic2D upper translation. */
    GetUpperTranslation(): number;
    /** Return ConstraintPrismatic2D enable motor. */
    GetEnableMotor(): boolean;
    /** Return ConstraintPrismatic2D maximum motor force. */
    GetMaxMotorForce(): number;
    /** Return ConstraintPrismatic2D motor speed. */
    GetMotorSpeed(): number;
}
/** 以 ConstraintPrismatic2DInstance 访问 ConstraintPrismatic2D 的属性和实例方法。 */
export type ConstraintPrismatic2D = ConstraintPrismatic2DInstance;
/**
 * Constraint pulley2D，继承自 Constraint2D。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class ConstraintPulley2DInstance {
    private constructor();
    /** The ConstraintPulley2D owner body ground anchor. */
    get ownerBodyGroundAnchor(): ApiMath.Vector2;
    /** Set the ConstraintPulley2D owner body ground anchor. */
    set ownerBodyGroundAnchor(value: ApiMath.Vector2);
    /** The ConstraintPulley2D other body ground anchor. */
    get otherBodyGroundAnchor(): ApiMath.Vector2;
    /** Set the ConstraintPulley2D other body ground anchor. */
    set otherBodyGroundAnchor(value: ApiMath.Vector2);
    /** The ConstraintPulley2D owner body anchor. */
    get ownerBodyAnchor(): ApiMath.Vector2;
    /** Set the ConstraintPulley2D owner body anchor. */
    set ownerBodyAnchor(value: ApiMath.Vector2);
    /** The ConstraintPulley2D other body anchor. */
    get otherBodyAnchor(): ApiMath.Vector2;
    /** Set the ConstraintPulley2D other body anchor. */
    set otherBodyAnchor(value: ApiMath.Vector2);
    /** The ConstraintPulley2D ratio. */
    get ratio(): number;
    /** Set the ConstraintPulley2D ratio. */
    set ratio(value: number);
    /** Set ConstraintPulley2D owner body ground anchor. */
    SetOwnerBodyGroundAnchor(groundAnchor: ApiMath.Vector2): void;
    /** Set ConstraintPulley2D other body ground anchor. */
    SetOtherBodyGroundAnchor(groundAnchor: ApiMath.Vector2): void;
    /** Set ConstraintPulley2D owner body anchor. */
    SetOwnerBodyAnchor(anchor: ApiMath.Vector2): void;
    /** Set ConstraintPulley2D other body anchor. */
    SetOtherBodyAnchor(anchor: ApiMath.Vector2): void;
    /** Set ConstraintPulley2D ratio. */
    SetRatio(ratio: number): void;
    /** Return ConstraintPulley2D owner body ground anchor. */
    GetOwnerBodyGroundAnchor(): ApiMath.Vector2;
    /** Return ConstraintPulley2D other body ground anchor. */
    GetOtherBodyGroundAnchor(): ApiMath.Vector2;
    /** Return ConstraintPulley2D owner body anchor. */
    GetOwnerBodyAnchor(): ApiMath.Vector2;
    /** Return ConstraintPulley2D other body anchor. */
    GetOtherBodyAnchor(): ApiMath.Vector2;
    /** Return ConstraintPulley2D ratio. */
    GetRatio(): number;
}
/** 以 ConstraintPulley2DInstance 访问 ConstraintPulley2D 的属性和实例方法。 */
export type ConstraintPulley2D = ConstraintPulley2DInstance;
/**
 * Constraint revolute2D，继承自 Constraint2D。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class ConstraintRevolute2DInstance {
    private constructor();
    /** The ConstraintRevolute2D anchor. */
    get anchor(): ApiMath.Vector2;
    /** Set the ConstraintRevolute2D anchor. */
    set anchor(value: ApiMath.Vector2);
    /** Whether enable limit is enabled for ConstraintRevolute2D. */
    get enableLimit(): boolean;
    /** Enable or disable enable limit for ConstraintRevolute2D. */
    set enableLimit(value: boolean);
    /** The ConstraintRevolute2D lower angle. */
    get lowerAngle(): number;
    /** Set the ConstraintRevolute2D lower angle. */
    set lowerAngle(value: number);
    /** The ConstraintRevolute2D upper angle. */
    get upperAngle(): number;
    /** Set the ConstraintRevolute2D upper angle. */
    set upperAngle(value: number);
    /** 是否启用了马达。 */
    get enableMotor(): boolean;
    /** Enable or disable enable motor for ConstraintRevolute2D. */
    set enableMotor(value: boolean);
    /** The ConstraintRevolute2D motor speed. */
    get motorSpeed(): number;
    /** Set the ConstraintRevolute2D motor speed. */
    set motorSpeed(value: number);
    /** The ConstraintRevolute2D maximum motor torque. */
    get maxMotorTorque(): number;
    /** Set the ConstraintRevolute2D maximum motor torque. */
    set maxMotorTorque(value: number);
    /** Set ConstraintRevolute2D anchor. */
    SetAnchor(anchor: ApiMath.Vector2): void;
    /** Set ConstraintRevolute2D enable limit. */
    SetEnableLimit(enableLimit: boolean): void;
    /** Set ConstraintRevolute2D lower angle. */
    SetLowerAngle(lowerAngle: number): void;
    /** Set ConstraintRevolute2D upper angle. */
    SetUpperAngle(upperAngle: number): void;
    /** Set ConstraintRevolute2D enable motor. */
    SetEnableMotor(enableMotor: boolean): void;
    /** Set ConstraintRevolute2D motor speed. */
    SetMotorSpeed(motorSpeed: number): void;
    /** Set ConstraintRevolute2D maximum motor torque. */
    SetMaxMotorTorque(maxMotorTorque: number): void;
    /** Return ConstraintRevolute2D anchor. */
    GetAnchor(): ApiMath.Vector2;
    /** Return ConstraintRevolute2D enable limit. */
    GetEnableLimit(): boolean;
    /** Return ConstraintRevolute2D lower angle. */
    GetLowerAngle(): number;
    /** Return ConstraintRevolute2D upper angle. */
    GetUpperAngle(): number;
    /** Return ConstraintRevolute2D enable motor. */
    GetEnableMotor(): boolean;
    /** Return ConstraintRevolute2D motor speed. */
    GetMotorSpeed(): number;
    /** Return ConstraintRevolute2D maximum motor torque. */
    GetMaxMotorTorque(): number;
}
/** 以 ConstraintRevolute2DInstance 访问 ConstraintRevolute2D 的属性和实例方法。 */
export type ConstraintRevolute2D = ConstraintRevolute2DInstance;
/**
 * Constraint rope2D，继承自 Constraint2D。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class ConstraintRope2DInstance {
    private constructor();
    /** The ConstraintRope2D owner body anchor. */
    get ownerBodyAnchor(): ApiMath.Vector2;
    /** Set the ConstraintRope2D owner body anchor. */
    set ownerBodyAnchor(value: ApiMath.Vector2);
    /** The ConstraintRope2D other body anchor. */
    get otherBodyAnchor(): ApiMath.Vector2;
    /** Set the ConstraintRope2D other body anchor. */
    set otherBodyAnchor(value: ApiMath.Vector2);
    /** The ConstraintRope2D maximum length. */
    get maxLength(): number;
    /** Set the ConstraintRope2D maximum length. */
    set maxLength(value: number);
    /** Set ConstraintRope2D owner body anchor. */
    SetOwnerBodyAnchor(anchor: ApiMath.Vector2): void;
    /** Set ConstraintRope2D other body anchor. */
    SetOtherBodyAnchor(anchor: ApiMath.Vector2): void;
    /** Set ConstraintRope2D maximum length. */
    SetMaxLength(maxLength: number): void;
    /** Return ConstraintRope2D owner body anchor. */
    GetOwnerBodyAnchor(): ApiMath.Vector2;
    /** Return ConstraintRope2D other body anchor. */
    GetOtherBodyAnchor(): ApiMath.Vector2;
    /** Return ConstraintRope2D maximum length. */
    GetMaxLength(): number;
}
/** 以 ConstraintRope2DInstance 访问 ConstraintRope2D 的属性和实例方法。 */
export type ConstraintRope2D = ConstraintRope2DInstance;
/**
 * Constraint weld2D，继承自 Constraint2D。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class ConstraintWeld2DInstance {
    private constructor();
    /** The ConstraintWeld2D anchor. */
    get anchor(): ApiMath.Vector2;
    /** Set the ConstraintWeld2D anchor. */
    set anchor(value: ApiMath.Vector2);
    /** The ConstraintWeld2D frequency hz. */
    get frequencyHz(): number;
    /** Set the ConstraintWeld2D frequency hz. */
    set frequencyHz(value: number);
    /** The ConstraintWeld2D damping ratio. */
    get dampingRatio(): number;
    /** Set the ConstraintWeld2D damping ratio. */
    set dampingRatio(value: number);
    /** Set ConstraintWeld2D anchor. */
    SetAnchor(anchor: ApiMath.Vector2): void;
    /** Set ConstraintWeld2D frequency hz. */
    SetFrequencyHz(frequencyHz: number): void;
    /** Set ConstraintWeld2D damping ratio. */
    SetDampingRatio(dampingRatio: number): void;
    /** Return ConstraintWeld2D anchor. */
    GetAnchor(): ApiMath.Vector2;
    /** Return ConstraintWeld2D frequency hz. */
    GetFrequencyHz(): number;
    /** Return ConstraintWeld2D damping ratio. */
    GetDampingRatio(): number;
}
/** 以 ConstraintWeld2DInstance 访问 ConstraintWeld2D 的属性和实例方法。 */
export type ConstraintWeld2D = ConstraintWeld2DInstance;
/**
 * Constraint wheel2D，继承自 Constraint2D。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class ConstraintWheel2DInstance {
    private constructor();
    /** The ConstraintWheel2D anchor. */
    get anchor(): ApiMath.Vector2;
    /** Set the ConstraintWheel2D anchor. */
    set anchor(value: ApiMath.Vector2);
    /** The ConstraintWheel2D axis. */
    get axis(): ApiMath.Vector2;
    /** Set the ConstraintWheel2D axis. */
    set axis(value: ApiMath.Vector2);
    /** 是否启用了马达。 */
    get enableMotor(): boolean;
    /** Enable or disable enable motor for ConstraintWheel2D. */
    set enableMotor(value: boolean);
    /** The ConstraintWheel2D maximum motor torque. */
    get maxMotorTorque(): number;
    /** Set the ConstraintWheel2D maximum motor torque. */
    set maxMotorTorque(value: number);
    /** The ConstraintWheel2D motor speed. */
    get motorSpeed(): number;
    /** Set the ConstraintWheel2D motor speed. */
    set motorSpeed(value: number);
    /** The ConstraintWheel2D frequency hz. */
    get frequencyHz(): number;
    /** Set the ConstraintWheel2D frequency hz. */
    set frequencyHz(value: number);
    /** The ConstraintWheel2D damping ratio. */
    get dampingRatio(): number;
    /** Set the ConstraintWheel2D damping ratio. */
    set dampingRatio(value: number);
    /** Set ConstraintWheel2D anchor. */
    SetAnchor(anchor: ApiMath.Vector2): void;
    /** Set ConstraintWheel2D axis. */
    SetAxis(axis: ApiMath.Vector2): void;
    /** Set ConstraintWheel2D enable motor. */
    SetEnableMotor(enableMotor: boolean): void;
    /** Set ConstraintWheel2D maximum motor torque. */
    SetMaxMotorTorque(maxMotorTorque: number): void;
    /** Set ConstraintWheel2D motor speed. */
    SetMotorSpeed(motorSpeed: number): void;
    /** Set ConstraintWheel2D frequency hz. */
    SetFrequencyHz(frequencyHz: number): void;
    /** Set ConstraintWheel2D damping ratio. */
    SetDampingRatio(dampingRatio: number): void;
    /** Return ConstraintWheel2D anchor. */
    GetAnchor(): ApiMath.Vector2;
    /** Return ConstraintWheel2D axis. */
    GetAxis(): ApiMath.Vector2;
    /** Return ConstraintWheel2D enable motor. */
    GetEnableMotor(): boolean;
    /** Return ConstraintWheel2D maximum motor torque. */
    GetMaxMotorTorque(): number;
    /** Return ConstraintWheel2D motor speed. */
    GetMotorSpeed(): number;
    /** Return ConstraintWheel2D frequency hz. */
    GetFrequencyHz(): number;
    /** Return ConstraintWheel2D damping ratio. */
    GetDampingRatio(): number;
}
/** 以 ConstraintWheel2DInstance 访问 ConstraintWheel2D 的属性和实例方法。 */
export type ConstraintWheel2D = ConstraintWheel2DInstance;
/**
 * Crowd agent，继承自 Component。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class CrowdAgentInstance {
    private constructor();
    /** The CrowdAgent target position. */
    get targetPosition(): ApiMath.Vector3;
    /** Set the CrowdAgent target position. */
    set targetPosition(value: ApiMath.Vector3);
    /** The CrowdAgent target velocity. */
    get targetVelocity(): ApiMath.Vector3;
    /** Set the CrowdAgent target velocity. */
    set targetVelocity(value: ApiMath.Vector3);
    /** Whether update node position is enabled for CrowdAgent. */
    get updateNodePosition(): boolean;
    /** Enable or disable update node position for CrowdAgent. */
    set updateNodePosition(value: boolean);
    /** The CrowdAgent maximum accel. */
    get maxAccel(): number;
    /** Set the CrowdAgent maximum accel. */
    set maxAccel(value: number);
    /** The CrowdAgent maximum speed. */
    get maxSpeed(): number;
    /** Set the CrowdAgent maximum speed. */
    set maxSpeed(value: number);
    /** 半径。 */
    get radius(): number;
    /** 设置半径。 */
    set radius(value: number);
    /** 高度。 */
    get height(): number;
    /** 设置高度。 */
    set height(value: number);
    /** The CrowdAgent query filter type. */
    get queryFilterType(): number;
    /** Set the CrowdAgent query filter type. */
    set queryFilterType(value: number);
    /** The CrowdAgent obstacle avoidance type. */
    get obstacleAvoidanceType(): number;
    /** Set the CrowdAgent obstacle avoidance type. */
    set obstacleAvoidanceType(value: number);
    /** The CrowdAgent navigation quality. */
    get navigationQuality(): number;
    /** Set the CrowdAgent navigation quality. */
    set navigationQuality(value: number);
    /** The CrowdAgent navigation pushiness. */
    get navigationPushiness(): number;
    /** Set the CrowdAgent navigation pushiness. */
    set navigationPushiness(value: number);
    /** 当前位置。 */
    get position(): ApiMath.Vector3;
    /** The CrowdAgent desired velocity. */
    get desiredVelocity(): ApiMath.Vector3;
    /** The CrowdAgent actual velocity. */
    get actualVelocity(): ApiMath.Vector3;
    /** The CrowdAgent requested target type. */
    get requestedTargetType(): number;
    /** The CrowdAgent agent state. */
    get agentState(): number;
    /** The CrowdAgent target state. */
    get targetState(): number;
    /** Whether requested target is enabled for CrowdAgent. */
    get requestedTarget(): boolean;
    /** 是否已到达目标。 */
    get arrived(): boolean;
    /** 是否已加入人群模拟。 */
    get inCrowd(): boolean;
    /** 将当前对象的调试几何图形提交给调试渲染器。 */
    DrawDebugGeometry(depthTest: boolean): void;
    /** Set CrowdAgent target position. */
    SetTargetPosition(position: ApiMath.Vector3): void;
    /** Set CrowdAgent target velocity. */
    SetTargetVelocity(velocity: ApiMath.Vector3): void;
    /** Reset CrowdAgent target. */
    ResetTarget(): void;
    /** Set CrowdAgent update node position. */
    SetUpdateNodePosition(unodepos: boolean): void;
    /** Set CrowdAgent maximum accel. */
    SetMaxAccel(maxAccel: number): void;
    /** Set CrowdAgent maximum speed. */
    SetMaxSpeed(maxSpeed: number): void;
    /** Set CrowdAgent radius. */
    SetRadius(radius: number): void;
    /** Set CrowdAgent height. */
    SetHeight(height: number): void;
    /** Set CrowdAgent query filter type. */
    SetQueryFilterType(queryFilterType: number): void;
    /** Set CrowdAgent obstacle avoidance type. */
    SetObstacleAvoidanceType(obstacleOvoidanceType: number): void;
    /** Set CrowdAgent navigation quality. */
    SetNavigationQuality(val: number): void;
    /** Set CrowdAgent navigation pushiness. */
    SetNavigationPushiness(val: number): void;
    /** 返回当前对象的位置。 */
    GetPosition(): ApiMath.Vector3;
    /** Return CrowdAgent desired velocity. */
    GetDesiredVelocity(): ApiMath.Vector3;
    /** Return CrowdAgent actual velocity. */
    GetActualVelocity(): ApiMath.Vector3;
    /** Return CrowdAgent target position. */
    GetTargetPosition(): ApiMath.Vector3;
    /** Return CrowdAgent target velocity. */
    GetTargetVelocity(): ApiMath.Vector3;
    /** Return CrowdAgent requested target type. */
    GetRequestedTargetType(): number;
    /** Return CrowdAgent agent state. */
    GetAgentState(): number;
    /** Return CrowdAgent target state. */
    GetTargetState(): number;
    /** Return CrowdAgent update node position. */
    GetUpdateNodePosition(): boolean;
    /** Return CrowdAgent maximum accel. */
    GetMaxAccel(): number;
    /** Return CrowdAgent maximum speed. */
    GetMaxSpeed(): number;
    /** Return CrowdAgent radius. */
    GetRadius(): number;
    /** 返回垂直方向的尺寸。 */
    GetHeight(): number;
    /** Return CrowdAgent query filter type. */
    GetQueryFilterType(): number;
    /** Return CrowdAgent obstacle avoidance type. */
    GetObstacleAvoidanceType(): number;
    /** Return CrowdAgent navigation quality. */
    GetNavigationQuality(): number;
    /** Return CrowdAgent navigation pushiness. */
    GetNavigationPushiness(): number;
    /** Check for requested target on CrowdAgent. */
    HasRequestedTarget(): boolean;
    /** Check for arrived on CrowdAgent. */
    HasArrived(): boolean;
    /** 判断是否已加入人群模拟。 */
    IsInCrowd(): boolean;
}
/** 以 CrowdAgentInstance 访问 CrowdAgent 的属性和实例方法。 */
export type CrowdAgent = CrowdAgentInstance;
/**
 * Crowd manager，继承自 Component。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class CrowdManagerInstance {
    private constructor();
    /** The CrowdManager maximum agents. */
    get maxAgents(): number;
    /** Set the CrowdManager maximum agents. */
    set maxAgents(value: number);
    /** The CrowdManager maximum agent radius. */
    get maxAgentRadius(): number;
    /** Set the CrowdManager maximum agent radius. */
    set maxAgentRadius(value: number);
    /** The CrowdManager navigation mesh. */
    get navigationMesh(): NavigationMesh;
    /** Set the CrowdManager navigation mesh. */
    set navigationMesh(value: NavigationMesh);
    /** 将当前对象的调试几何图形提交给调试渲染器。 */
    DrawDebugGeometry(depthTest: boolean): void;
    /** Set CrowdManager maximum agents. */
    SetMaxAgents(agentCt: number): void;
    /** Set CrowdManager maximum agent radius. */
    SetMaxAgentRadius(maxAgentRadius: number): void;
    /** Set CrowdManager navigation mesh. */
    SetNavigationMesh(navMesh: NavigationMesh): void;
    /**
     * Set CrowdManager include flags.
     * @param flags - unsigned short
     */
    SetIncludeFlags(queryFilterType: number, flags: number): void;
    /**
     * Set CrowdManager exclude flags.
     * @param flags - unsigned short
     */
    SetExcludeFlags(queryFilterType: number, flags: number): void;
    /** Set CrowdManager area cost. */
    SetAreaCost(queryFilterType: number, areaID: number, cost: number): void;
    /** Find CrowdManager nearest point. */
    FindNearestPoint(point: ApiMath.Vector3, queryFilterType: number): ApiMath.Vector3;
    /** Move CrowdManager along surface. */
    MoveAlongSurface(start: ApiMath.Vector3, end_: ApiMath.Vector3, queryFilterType: number, ...options: [maxVisited?: number]): ApiMath.Vector3;
    /** Find CrowdManager path. */
    FindPath(start: ApiMath.Vector3, end_: ApiMath.Vector3, queryFilterType: number): ReadonlyArray<ApiMath.Vector3>;
    /** Return CrowdManager random point. */
    GetRandomPoint(queryFilterType: number): ApiMath.Vector3;
    /** Return CrowdManager random point in circle. */
    GetRandomPointInCircle(center: ApiMath.Vector3, radius: number, queryFilterType: number): ApiMath.Vector3;
    /** Return CrowdManager maximum agents. */
    GetMaxAgents(): number;
    /** Return CrowdManager maximum agent radius. */
    GetMaxAgentRadius(): number;
    /** Return CrowdManager navigation mesh. */
    GetNavigationMesh(): NavigationMesh;
    /** Return CrowdManager number of query filter types. */
    GetNumQueryFilterTypes(): number;
    /** Return CrowdManager number of areas. */
    GetNumAreas(queryFilterType: number): number;
    /** Return CrowdManager include flags. */
    GetIncludeFlags(queryFilterType: number): number;
    /** Return CrowdManager exclude flags. */
    GetExcludeFlags(queryFilterType: number): number;
    /** Return CrowdManager area cost. */
    GetAreaCost(queryFilterType: number, areaID: number): number;
    /** Return CrowdManager number of obstacle avoidance types. */
    GetNumObstacleAvoidanceTypes(): number;
    /** Set CrowdManager crowd target. */
    SetCrowdTarget(...args: [position: ApiMath.Vector3]): void;
    /** Set CrowdManager crowd target. */
    SetCrowdTarget(...args: [position: ApiMath.Vector3, node: Node]): void;
    /** Set CrowdManager crowd velocity. */
    SetCrowdVelocity(...args: [velocity: ApiMath.Vector3]): void;
    /** Set CrowdManager crowd velocity. */
    SetCrowdVelocity(...args: [velocity: ApiMath.Vector3, node: Node]): void;
    /** Reset CrowdManager crowd target. */
    ResetCrowdTarget(...args: []): void;
    /** Reset CrowdManager crowd target. */
    ResetCrowdTarget(...args: [node: Node]): void;
    /** Return CrowdManager agents. */
    GetAgents(...args: []): ReadonlyArray<CrowdAgent>;
    /** Return CrowdManager agents. */
    GetAgents(...args: [node: Node]): ReadonlyArray<CrowdAgent>;
    /** Return CrowdManager agents. */
    GetAgents(...args: [node: Node, inCrowdFilter: boolean]): ReadonlyArray<CrowdAgent>;
    /** Return CrowdManager distance to wall. */
    GetDistanceToWall(...args: [point: ApiMath.Vector3, radius: number, queryFilterType: number]): number;
    /** Return CrowdManager distance to wall. */
    GetDistanceToWall(...args: [
        point: ApiMath.Vector3,
        radius: number,
        queryFilterType: number,
        hitPos: ApiMath.Vector3
    ]): number;
    /** Return CrowdManager distance to wall. */
    GetDistanceToWall(...args: [
        point: ApiMath.Vector3,
        radius: number,
        queryFilterType: number,
        hitPos: ApiMath.Vector3,
        hitNormal: ApiMath.Vector3
    ]): number;
    /** 沿射线查询命中的对象。 */
    Raycast(...args: [start: ApiMath.Vector3, end_: ApiMath.Vector3, queryFilterType: number]): ApiMath.Vector3;
    /** 沿射线查询命中的对象。 */
    Raycast(...args: [
        start: ApiMath.Vector3,
        end_: ApiMath.Vector3,
        queryFilterType: number,
        hitNormal: ApiMath.Vector3
    ]): ApiMath.Vector3;
}
/** 以 CrowdManagerInstance 访问 CrowdManager 的属性和实例方法。 */
export type CrowdManager = CrowdManagerInstance;
/**
 * Custom geometry，继承自 Drawable。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class CustomGeometryInstance {
    private constructor();
    /** The CustomGeometry material. */
    get material(): ApiResources.Material;
    /** Set the CustomGeometry material. */
    set material(value: ApiResources.Material);
    /** The CustomGeometry number of geometries. */
    get numGeometries(): number;
    /** Set the CustomGeometry number of geometries. */
    set numGeometries(value: number);
    /** 是否允许动态更新。 */
    get dynamic(): boolean;
    /** Enable or disable dynamic for CustomGeometry. */
    set dynamic(value: boolean);
    /** Enable the Surface Shader INSTANCE_COLOR input for CustomGeometry. */
    get useInstanceColor(): boolean;
    /** Surface Shader INSTANCE_COLOR input for CustomGeometry. */
    get instanceColor(): ApiMath.Color;
    /** Set instance color for CustomGeometry. Surface Shader INSTANCE_COLOR input for CustomGeometry. */
    set instanceColor(value: ApiMath.Color);
    /** Whether use instance custom data is enabled for CustomGeometry. */
    get useInstanceCustomData(): boolean;
    /** The CustomGeometry instance custom data. */
    get instanceCustomData(): ApiMath.Vector4;
    /** Set the CustomGeometry instance custom data. */
    set instanceCustomData(value: ApiMath.Vector4);
    /** 清空当前内容。 */
    Clear(): void;
    /** Set CustomGeometry number of geometries. */
    SetNumGeometries(num: number): void;
    /** Set CustomGeometry dynamic. */
    SetDynamic(enable: boolean): void;
    /** Begin CustomGeometry geometry. */
    BeginGeometry(index: number, typeValue: number): void;
    /** 绕序约定：三角形正面 = (v1-v0)×(v2-v0) 指向的一侧，正面须朝外，反了会被默认背面剔除。例：(0,0,0)→(0,0,1)→(1,0,0) 正面朝 +Y */
    DefineVertex(position: ApiMath.Vector3): void;
    /** Define CustomGeometry normal. */
    DefineNormal(normal: ApiMath.Vector3): void;
    /** Define CustomGeometry tangent. */
    DefineTangent(tangent: ApiMath.Vector4): void;
    /** Define CustomGeometry color. */
    DefineColor(color: ApiMath.Color): void;
    /** Define CustomGeometry tex coord. */
    DefineTexCoord(texCoord: ApiMath.Vector2): void;
    /** Define CustomGeometry geometry. */
    DefineGeometry(index: number, typeValue: number, numVertices: number, hasNormals: boolean, hasColors: boolean, hasTexCoords: boolean, hasTangents: boolean): void;
    /**
     * 从已定义的法线 + UV 一键生成切线（等价 Godot generate_tangents / Unity RecalculateTangents）。需法线贴图材质时必须显式调用：Commit() 不会自动生成。
     * 调用时机在 Define* 之后、Commit() 之前；前置条件是每个顶点都有 DefineNormal + DefineTexCoord。解出的 geometry 上已有切线会被重算覆盖；解不出的 geometry 保留原有切线。缺法线/UV 或没有 TRIANGLE_LIST 几何时返回 false 并打警告，不改动数据。
     */
    GenerateTangents(): boolean;
    /** Commit on CustomGeometry. */
    Commit(): void;
    /** 指定绘制时使用的材质。 */
    SetMaterial(material: ApiResources.Material): void;
    /** Return CustomGeometry number of geometries. */
    GetNumGeometries(): number;
    /** Return CustomGeometry number of vertices. */
    GetNumVertices(index: number): number;
    /** Fill model on CustomGeometry using model. */
    FillModel(model: ApiResources.Model): boolean;
    /** 判断是否允许动态更新。 */
    IsDynamic(): boolean;
    /** 返回指定的渲染材质。 */
    GetMaterial(...options: [index?: number]): ApiResources.Material;
    /** Surface Shader INSTANCE_COLOR input for CustomGeometry. */
    SetInstanceColor(color: ApiMath.Color): void;
    /** Surface Shader INSTANCE_COLOR input for CustomGeometry. */
    GetInstanceColor(): ApiMath.Color;
    /** Surface Shader INSTANCE_CUSTOM data for CustomGeometry. */
    SetInstanceCustomData(data: ApiMath.Vector4): void;
    /** Surface Shader INSTANCE_CUSTOM data for CustomGeometry. */
    GetInstanceCustomData(): ApiMath.Vector4;
    /** Set CustomGeometry material by index and material. */
    SetMaterialByIndexAndMaterial(index: number, material: ApiResources.Material): boolean;
}
/** 以 CustomGeometryInstance 访问 CustomGeometry 的属性和实例方法。 */
export type CustomGeometry = CustomGeometryInstance;
/**
 * Debug renderer，继承自 Component。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class DebugRendererInstance {
    private constructor();
    /** Whether line anti alias is enabled for DebugRenderer. */
    get lineAntiAlias(): boolean;
    /** Enable or disable line anti alias for DebugRenderer. */
    set lineAntiAlias(value: boolean);
    /** The DebugRenderer view. */
    get view(): ApiMath.Matrix3x4;
    /** The DebugRenderer projection. */
    get projection(): ApiMath.Matrix4;
    /** The DebugRenderer frustum. */
    get frustum(): ApiMath.Frustum;
    /** Set DebugRenderer line anti alias. */
    SetLineAntiAlias(enable: boolean): void;
    /** Set DebugRenderer view. */
    SetView(camera: Camera): void;
    /** Add DebugRenderer line. */
    AddLine(start: ApiMath.Vector3, end_: ApiMath.Vector3, color: ApiMath.Color, ...options: [depthTest?: boolean]): void;
    /** Add DebugRenderer triangle. */
    AddTriangle(v1: ApiMath.Vector3, v2: ApiMath.Vector3, v3: ApiMath.Vector3, color: ApiMath.Color, ...options: [depthTest?: boolean]): void;
    /** Add DebugRenderer polygon. */
    AddPolygon(v1: ApiMath.Vector3, v2: ApiMath.Vector3, v3: ApiMath.Vector3, v4: ApiMath.Vector3, color: ApiMath.Color, ...options: [depthTest?: boolean]): void;
    /** Add DebugRenderer node. */
    AddNode(node: Node, ...options: [scale?: number, depthTest?: boolean]): void;
    /** Add DebugRenderer bounding box. */
    AddBoundingBox(box: ApiMath.BoundingBox, color: ApiMath.Color, ...options: [depthTest?: boolean, solid?: boolean]): void;
    /** Add DebugRenderer frustum. */
    AddFrustum(frustum: ApiMath.Frustum, color: ApiMath.Color, ...options: [depthTest?: boolean]): void;
    /** Add DebugRenderer polyhedron. */
    AddPolyhedron(poly: ApiMath.Polyhedron, color: ApiMath.Color, ...options: [depthTest?: boolean]): void;
    /** Add DebugRenderer sphere. */
    AddSphere(sphere: ApiMath.Sphere, color: ApiMath.Color, ...options: [depthTest?: boolean]): void;
    /** Add DebugRenderer sphere sector. */
    AddSphereSector(sphere: ApiMath.Sphere, rotation: ApiMath.Quaternion, angle: number, drawLines: boolean, color: ApiMath.Color, ...options: [depthTest?: boolean]): void;
    /** Add DebugRenderer skeleton. */
    AddSkeleton(skeleton: ApiResources.Skeleton, color: ApiMath.Color, ...options: [depthTest?: boolean]): void;
    /** Add DebugRenderer circle. */
    AddCircle(center: ApiMath.Vector3, normal: ApiMath.Vector3, radius: number, color: ApiMath.Color, ...options: [steps?: number, depthTest?: boolean]): void;
    /** Add DebugRenderer cross. */
    AddCross(center: ApiMath.Vector3, size: number, color: ApiMath.Color, ...options: [depthTest?: boolean]): void;
    /** Add DebugRenderer quad. */
    AddQuad(center: ApiMath.Vector3, width: number, height: number, color: ApiMath.Color, ...options: [depthTest?: boolean]): void;
    /** Render on DebugRenderer. */
    Render(): void;
    /** Return DebugRenderer line anti alias. */
    GetLineAntiAlias(): boolean;
    /** 返回关联的视图。 */
    GetView(): ApiMath.Matrix3x4;
    /** Return DebugRenderer projection. */
    GetProjection(): ApiMath.Matrix4;
    /** Return DebugRenderer frustum. */
    GetFrustum(): ApiMath.Frustum;
    /** 判断几何对象相对于 DebugRenderer 的空间关系，返回相交分类。 */
    IsInside(box: ApiMath.BoundingBox): boolean;
    /** Add DebugRenderer line by color. */
    AddLineByColor(start: ApiMath.Vector3, end_: ApiMath.Vector3, color: number, ...options: [depthTest?: boolean]): void;
    /** Add DebugRenderer triangle by color. */
    AddTriangleByColor(v1: ApiMath.Vector3, v2: ApiMath.Vector3, v3: ApiMath.Vector3, color: number, ...options: [depthTest?: boolean]): void;
    /** Add DebugRenderer polygon by color. */
    AddPolygonByColor(v1: ApiMath.Vector3, v2: ApiMath.Vector3, v3: ApiMath.Vector3, v4: ApiMath.Vector3, color: number, ...options: [depthTest?: boolean]): void;
    /** Add DebugRenderer bounding box by matrix3x4. */
    AddBoundingBoxByMatrix3x4(box: ApiMath.BoundingBox, transform: ApiMath.Matrix3x4, color: ApiMath.Color, ...options: [depthTest?: boolean, solid?: boolean]): void;
}
/** 以 DebugRendererInstance 访问 DebugRenderer 的属性和实例方法。 */
export type DebugRenderer = DebugRendererInstance;
/**
 * Decal set，继承自 Drawable。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class DecalSetInstance {
    private constructor();
    /** The DecalSet material. */
    get material(): ApiResources.Material;
    /** Set the DecalSet material. */
    set material(value: ApiResources.Material);
    /** The DecalSet number of decals. */
    get numDecals(): number;
    /** The DecalSet number of vertices. */
    get numVertices(): number;
    /** The DecalSet number of indices. */
    get numIndices(): number;
    /** The DecalSet maximum vertices. */
    get maxVertices(): number;
    /** Set the DecalSet maximum vertices. */
    set maxVertices(value: number);
    /** The DecalSet maximum indices. */
    get maxIndices(): number;
    /** Set the DecalSet maximum indices. */
    set maxIndices(value: number);
    /** Whether optimize buffer size is enabled for DecalSet. */
    get optimizeBufferSize(): boolean;
    /** Enable or disable optimize buffer size for DecalSet. */
    set optimizeBufferSize(value: boolean);
    /** 指定绘制时使用的材质。 */
    SetMaterial(material: ApiResources.Material): void;
    /** Set DecalSet maximum vertices. */
    SetMaxVertices(num: number): void;
    /** Set DecalSet maximum indices. */
    SetMaxIndices(num: number): void;
    /** Set DecalSet optimize buffer size. */
    SetOptimizeBufferSize(enable: boolean): void;
    /** Add DecalSet decal. */
    AddDecal(target: Drawable, worldPosition: ApiMath.Vector3, worldRotation: ApiMath.Quaternion, size: number, aspectRatio: number, depth: number, topLeftUV: ApiMath.Vector2, bottomRightUV: ApiMath.Vector2, ...options: [timeToLive?: number, normalCutoff?: number, subGeometry?: number]): boolean;
    /** Remove DecalSet decals. */
    RemoveDecals(num: number): void;
    /** Remove DecalSet all decals. */
    RemoveAllDecals(): void;
    /** 返回指定的渲染材质。 */
    GetMaterial(): ApiResources.Material;
    /** Return DecalSet number of decals. */
    GetNumDecals(): number;
    /** Return DecalSet number of vertices. */
    GetNumVertices(): number;
    /** Return DecalSet number of indices. */
    GetNumIndices(): number;
    /** Return DecalSet maximum vertices. */
    GetMaxVertices(): number;
    /** Return DecalSet maximum indices. */
    GetMaxIndices(): number;
    /** Return DecalSet optimize buffer size. */
    GetOptimizeBufferSize(): boolean;
}
/** 以 DecalSetInstance 访问 DecalSet 的属性和实例方法。 */
export type DecalSet = DecalSetInstance;
/**
 * Depth of field，继承自 Component。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class DepthOfFieldInstance {
    private constructor();
    /** 启用状态。 */
    get enabled(): boolean;
    /** 设置启用状态。 */
    set enabled(value: boolean);
    /** The DepthOfField focal distance. */
    get focalDistance(): number;
    /** Set the DepthOfField focal distance. */
    set focalDistance(value: number);
    /** The DepthOfField focal range. */
    get focalRange(): number;
    /** Set the DepthOfField focal range. */
    set focalRange(value: number);
    /** The DepthOfField maximum blur. */
    get maxBlur(): number;
    /** Set the DepthOfField maximum blur. */
    set maxBlur(value: number);
    /** The DepthOfField quality. */
    get quality(): number;
    /** Set the DepthOfField quality. */
    set quality(value: number);
    /** The DepthOfField near blur scale. */
    get nearBlurScale(): number;
    /** Set the DepthOfField near blur scale. */
    set nearBlurScale(value: number);
    /** The DepthOfField far blur scale. */
    get farBlurScale(): number;
    /** Set the DepthOfField far blur scale. */
    set farBlurScale(value: number);
    /** The DepthOfField bokeh brightness. */
    get bokehBrightness(): number;
    /** Set the DepthOfField bokeh brightness. */
    set bokehBrightness(value: number);
    /** 启用或停用当前对象。 */
    SetEnabled(enabled: boolean): void;
    /** 检查当前对象是否启用。 */
    IsEnabled(): boolean;
    /** Set DepthOfField focal distance. */
    SetFocalDistance(distance: number): void;
    /** Return DepthOfField focal distance. */
    GetFocalDistance(): number;
    /** Set DepthOfField focal range. */
    SetFocalRange(range: number): void;
    /** Return DepthOfField focal range. */
    GetFocalRange(): number;
    /** Focus on position on DepthOfField using worldPos. */
    FocusOnPosition(worldPos: ApiMath.Vector3): void;
    /** Focus on node on DepthOfField using node. */
    FocusOnNode(node: Node): void;
    /** Set DepthOfField maximum blur. */
    SetMaxBlur(blur: number): void;
    /** Return DepthOfField maximum blur. */
    GetMaxBlur(): number;
    /** Set DepthOfField quality. */
    SetQuality(quality: number): void;
    /** Return DepthOfField quality. */
    GetQuality(): number;
    /** Set DepthOfField near blur scale. */
    SetNearBlurScale(scale: number): void;
    /** Return DepthOfField near blur scale. */
    GetNearBlurScale(): number;
    /** Set DepthOfField far blur scale. */
    SetFarBlurScale(scale: number): void;
    /** Return DepthOfField far blur scale. */
    GetFarBlurScale(): number;
    /** Set DepthOfField bokeh brightness. */
    SetBokehBrightness(brightness: number): void;
    /** Return DepthOfField bokeh brightness. */
    GetBokehBrightness(): number;
    /** Transition focal distance on DepthOfField using targetDistance, duration. */
    TransitionFocalDistance(targetDistance: number, duration: number): void;
    /** 恢复对象的默认属性值。 */
    ResetToDefaults(): void;
}
/** 以 DepthOfFieldInstance 访问 DepthOfField 的属性和实例方法。 */
export type DepthOfField = DepthOfFieldInstance;
/**
 * Drawable，继承自 Component。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class DrawableInstance {
    private constructor();
    /** The Drawable world bounding box. */
    get worldBoundingBox(): ApiMath.BoundingBox;
    /** unsigned char */
    get drawableFlags(): number;
    /** The Drawable draw distance. */
    get drawDistance(): number;
    /** Set the Drawable draw distance. */
    set drawDistance(value: number);
    /** The Drawable shadow distance. */
    get shadowDistance(): number;
    /** Set the Drawable shadow distance. */
    set shadowDistance(value: number);
    /** The Drawable lod bias. */
    get lodBias(): number;
    /** Set the Drawable lod bias. */
    set lodBias(value: number);
    /** The Drawable view mask. */
    get viewMask(): number;
    /** Set the Drawable view mask. */
    set viewMask(value: number);
    /** The Drawable light mask. */
    get lightMask(): number;
    /** Set the Drawable light mask. */
    set lightMask(value: number);
    /** The Drawable shadow mask. */
    get shadowMask(): number;
    /** Set the Drawable shadow mask. */
    set shadowMask(value: number);
    /** The Drawable zone mask. */
    get zoneMask(): number;
    /** Set the Drawable zone mask. */
    set zoneMask(value: number);
    /** The Drawable maximum lights. */
    get maxLights(): number;
    /** Set the Drawable maximum lights. */
    set maxLights(value: number);
    /** 是否投射阴影。 */
    get castShadows(): boolean;
    /** Enable or disable cast shadows for Drawable. */
    set castShadows(value: boolean);
    /** Whether outline is enabled for Drawable. */
    get outlineEnabled(): boolean;
    /** Enable or disable outline for Drawable. */
    set outlineEnabled(value: boolean);
    /** The Drawable outline color. */
    get outlineColor(): ApiMath.Color;
    /** Set the Drawable outline color. */
    set outlineColor(value: ApiMath.Color);
    /** The Drawable outline thickness. */
    get outlineThickness(): number;
    /** Set the Drawable outline thickness. */
    set outlineThickness(value: number);
    /** The Drawable outline Z bias. */
    get outlineZBias(): number;
    /** Set the Drawable outline Z bias. */
    set outlineZBias(value: number);
    /** 是否充当遮挡物。 */
    get occluder(): boolean;
    /** Enable or disable occluder for Drawable. */
    set occluder(value: boolean);
    /** 是否接受遮挡剔除。 */
    get occludee(): boolean;
    /** Enable or disable occludee for Drawable. */
    set occludee(value: boolean);
    /** 是否处于视野中。 */
    get inView(): boolean;
    /** The Drawable zone. */
    get zone(): Zone;
    /** Return the explicitly set value, or an empty Variant if unset. */
    GetInstanceShaderParameter(name: string): ApiResources.Variant;
    /** Remove one override, restoring the shader default. */
    ClearInstanceShaderParameter(name: string): void;
    /** Remove all overrides, restoring shader defaults. */
    ClearInstanceShaderParameters(): void;
    /** Set Drawable draw distance. */
    SetDrawDistance(distance: number): void;
    /** Set Drawable shadow distance. */
    SetShadowDistance(distance: number): void;
    /** Set Drawable lod bias. */
    SetLodBias(bias: number): void;
    /** Set Drawable view mask. */
    SetViewMask(mask: number): void;
    /** Set Drawable light mask. */
    SetLightMask(mask: number): void;
    /** Set Drawable shadow mask. */
    SetShadowMask(mask: number): void;
    /** Set Drawable zone mask. */
    SetZoneMask(mask: number): void;
    /** Set Drawable maximum lights. */
    SetMaxLights(num: number): void;
    /** Set Drawable cast shadows. */
    SetCastShadows(enable: boolean): void;
    /** Set Drawable outline enabled. */
    SetOutlineEnabled(enable: boolean): void;
    /** Return Drawable outline enabled. */
    GetOutlineEnabled(): boolean;
    /** Set Drawable outline color. */
    SetOutlineColor(color: ApiMath.Color): void;
    /** Return Drawable outline color. */
    GetOutlineColor(): ApiMath.Color;
    /** Set Drawable outline thickness. */
    SetOutlineThickness(thickness: number): void;
    /** Return Drawable outline thickness. */
    GetOutlineThickness(): number;
    /** Push the outline depth zBias metres away from the camera; overlaps closer than that hide their outline. */
    SetOutlineZBias(zBias: number): void;
    /** Return the outline depth push in metres. */
    GetOutlineZBias(): number;
    /** Set Drawable occluder. */
    SetOccluder(enable: boolean): void;
    /** Set Drawable occludee. */
    SetOccludee(enable: boolean): void;
    /** Mark Drawable for update. */
    MarkForUpdate(): void;
    /** Notify optional temporal shadows of procedural depth changes without forcing a redraw or scene query. */
    MarkShadowContentDirty(): void;
    /** Return Drawable bounding box. */
    GetBoundingBox(): ApiMath.BoundingBox;
    /** Return Drawable world bounding box. */
    GetWorldBoundingBox(): ApiMath.BoundingBox;
    /** Return Drawable drawable flags. */
    GetDrawableFlags(): number;
    /** Return Drawable draw distance. */
    GetDrawDistance(): number;
    /** Return Drawable shadow distance. */
    GetShadowDistance(): number;
    /** Return Drawable lod bias. */
    GetLodBias(): number;
    /** Return Drawable view mask. */
    GetViewMask(): number;
    /** Return Drawable light mask. */
    GetLightMask(): number;
    /** Return Drawable shadow mask. */
    GetShadowMask(): number;
    /** Return Drawable zone mask. */
    GetZoneMask(): number;
    /** Return Drawable maximum lights. */
    GetMaxLights(): number;
    /** Return Drawable cast shadows. */
    GetCastShadows(): boolean;
    /** 判断是否充当遮挡物。 */
    IsOccluder(): boolean;
    /** 判断是否接受遮挡剔除。 */
    IsOccludee(): boolean;
    /** 判断是否处于视野中。 */
    IsInView(): boolean;
    /** Return Drawable zone. */
    GetZone(): Zone;
    /** Check whether Drawable is in view by camera. */
    IsInViewByCamera(param0: Camera): boolean;
    /**
     * Set a shader parameter for this Drawable only.
     * The name is case-sensitive and must match an instance uniform declared in the shader.
     */
    SetInstanceShaderParameter(name: string, value: InstanceShaderValue): void;
    /** Set multiple instance shader parameters; omitted parameters keep their values and invalid entries are skipped. */
    SetInstanceShaderParameters(values: Readonly<Record<string, InstanceShaderValue>>): void;
}
/** 以 DrawableInstance 访问 Drawable 的属性和实例方法。 */
export type Drawable = DrawableInstance;
/**
 * Drawable2D，继承自 Drawable。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class Drawable2DInstance {
    private constructor();
    /** The Drawable2D layer. */
    get layer(): number;
    /** Set the Drawable2D layer. */
    set layer(value: number);
    /** The Drawable2D order in layer. */
    get orderInLayer(): number;
    /** Set the Drawable2D order in layer. */
    set orderInLayer(value: number);
    /** Set Drawable2D layer. */
    SetLayer(layer: number): void;
    /** Set Drawable2D order in layer. */
    SetOrderInLayer(orderInLayer: number): void;
    /** Return Drawable2D layer. */
    GetLayer(): number;
    /** Return Drawable2D order in layer. */
    GetOrderInLayer(): number;
}
/** 以 Drawable2DInstance 访问 Drawable2D 的属性和实例方法。 */
export type Drawable2D = Drawable2DInstance;
/**
 * Dynamic navigation mesh，继承自 NavigationMesh。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class DynamicNavigationMeshInstance {
    private constructor();
    /** Whether draw obstacles is enabled for DynamicNavigationMesh. */
    get drawObstacles(): boolean;
    /** Enable or disable draw obstacles for DynamicNavigationMesh. */
    set drawObstacles(value: boolean);
    /** The DynamicNavigationMesh maximum obstacles. */
    get maxObstacles(): number;
    /** Set the DynamicNavigationMesh maximum obstacles. */
    set maxObstacles(value: number);
    /** The DynamicNavigationMesh maximum layers. */
    get maxLayers(): number;
    /** Set the DynamicNavigationMesh maximum layers. */
    set maxLayers(value: number);
    /** Set DynamicNavigationMesh draw obstacles. */
    SetDrawObstacles(enable: boolean): void;
    /** Set DynamicNavigationMesh maximum layers. */
    SetMaxLayers(maxLayers: number): void;
    /** Set DynamicNavigationMesh maximum obstacles. */
    SetMaxObstacles(maxObstacles: number): void;
    /** Return DynamicNavigationMesh draw obstacles. */
    GetDrawObstacles(): boolean;
    /** Return DynamicNavigationMesh maximum layers. */
    GetMaxLayers(): number;
    /** Return DynamicNavigationMesh maximum obstacles. */
    GetMaxObstacles(): number;
}
/** 以 DynamicNavigationMeshInstance 访问 DynamicNavigationMesh 的属性和实例方法。 */
export type DynamicNavigationMesh = DynamicNavigationMeshInstance;
/**
 * FFT water surface，继承自 WaterSurface。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class FFTWaterSurfaceInstance {
    private constructor();
    /** Set FFTWaterSurface height. */
    SetHeight(height: number): void;
    /** Set FFTWaterSurface patch length. */
    SetPatchLength(length: number): void;
    /** Set FFTWaterSurface wind speed. */
    SetWindSpeed(speed: number): void;
    /** Set FFTWaterSurface wind angle. */
    SetWindAngle(degrees: number): void;
    /** Set FFTWaterSurface fetch. */
    SetFetch(kilometers: number): void;
    /** Set FFTWaterSurface swell. */
    SetSwell(ratio: number): void;
    /** Set FFTWaterSurface energy scale. */
    SetEnergyScale(scale: number): void;
    /** Set FFTWaterSurface choppiness. */
    SetChoppiness(choppiness: number): void;
    /** Set FFTWaterSurface seed. */
    SetSeed(seed: number): void;
    /** Set FFTWaterSurface repeat period. */
    SetRepeatPeriod(seconds: number): void;
    /** Set FFTWaterSurface wave attenuation depth. */
    SetWaveAttenuationDepth(depth: number): void;
    /** 返回垂直方向的尺寸。 */
    GetHeight(): number;
    /** Return FFTWaterSurface patch length. */
    GetPatchLength(): number;
    /** Return FFTWaterSurface wind speed. */
    GetWindSpeed(): number;
    /** Return FFTWaterSurface wind angle. */
    GetWindAngle(): number;
    /** Return FFTWaterSurface fetch. */
    GetFetch(): number;
    /** Return FFTWaterSurface swell. */
    GetSwell(): number;
    /** Return FFTWaterSurface energy scale. */
    GetEnergyScale(): number;
    /** Return FFTWaterSurface choppiness. */
    GetChoppiness(): number;
    /** Return FFTWaterSurface seed. */
    GetSeed(): number;
    /** Return FFTWaterSurface repeat period. */
    GetRepeatPeriod(): number;
    /** Return FFTWaterSurface wave attenuation depth. */
    GetWaveAttenuationDepth(): number;
    /** Return FFTWaterSurface band length. */
    GetBandLength(band: number): number;
    /** Return FFTWaterSurface displacement bound. */
    GetDisplacementBound(): number;
    /** Return FFTWaterSurface displacement. */
    GetDisplacement(worldXZ: ApiMath.Vector2, time: number): ApiMath.Vector3;
}
/** 以 FFTWaterSurfaceInstance 访问 FFTWaterSurface 的属性和实例方法。 */
export type FFTWaterSurface = FFTWaterSurfaceInstance;
/**
 * Gerstner water surface，继承自 WaterSurface。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class GerstnerWaterSurfaceInstance {
    private constructor();
    /** Set GerstnerWaterSurface height. */
    SetHeight(height: number): void;
    /** Set GerstnerWaterSurface wave count. */
    SetWaveCount(count: number): void;
    /** Set GerstnerWaterSurface seed. */
    SetSeed(seed: number): void;
    /** Set GerstnerWaterSurface randomness. */
    SetRandomness(randomness: number): void;
    /** Set GerstnerWaterSurface minimum wavelength. */
    SetMinWavelength(wavelength: number): void;
    /** Set GerstnerWaterSurface maximum wavelength. */
    SetMaxWavelength(wavelength: number): void;
    /** Set GerstnerWaterSurface wavelength falloff. */
    SetWavelengthFalloff(falloff: number): void;
    /** Set GerstnerWaterSurface minimum amplitude. */
    SetMinAmplitude(amplitude: number): void;
    /** Set GerstnerWaterSurface maximum amplitude. */
    SetMaxAmplitude(amplitude: number): void;
    /** Set GerstnerWaterSurface amplitude falloff. */
    SetAmplitudeFalloff(falloff: number): void;
    /** Set GerstnerWaterSurface wind angle. */
    SetWindAngle(degrees: number): void;
    /** Set GerstnerWaterSurface direction angular spread. */
    SetDirectionAngularSpread(degrees: number): void;
    /** Set GerstnerWaterSurface small wave steepness. */
    SetSmallWaveSteepness(steepness: number): void;
    /** Set GerstnerWaterSurface large wave steepness. */
    SetLargeWaveSteepness(steepness: number): void;
    /** Set GerstnerWaterSurface steepness falloff. */
    SetSteepnessFalloff(falloff: number): void;
    /** Set GerstnerWaterSurface wave attenuation depth. */
    SetWaveAttenuationDepth(depth: number): void;
    /** 返回垂直方向的尺寸。 */
    GetHeight(): number;
    /** Return GerstnerWaterSurface wave count. */
    GetWaveCount(): number;
    /** Return GerstnerWaterSurface seed. */
    GetSeed(): number;
    /** Return GerstnerWaterSurface randomness. */
    GetRandomness(): number;
    /** Return GerstnerWaterSurface minimum wavelength. */
    GetMinWavelength(): number;
    /** Return GerstnerWaterSurface maximum wavelength. */
    GetMaxWavelength(): number;
    /** Return GerstnerWaterSurface wavelength falloff. */
    GetWavelengthFalloff(): number;
    /** Return GerstnerWaterSurface minimum amplitude. */
    GetMinAmplitude(): number;
    /** Return GerstnerWaterSurface maximum amplitude. */
    GetMaxAmplitude(): number;
    /** Return GerstnerWaterSurface amplitude falloff. */
    GetAmplitudeFalloff(): number;
    /** Return GerstnerWaterSurface wind angle. */
    GetWindAngle(): number;
    /** Return GerstnerWaterSurface direction angular spread. */
    GetDirectionAngularSpread(): number;
    /** Return GerstnerWaterSurface small wave steepness. */
    GetSmallWaveSteepness(): number;
    /** Return GerstnerWaterSurface large wave steepness. */
    GetLargeWaveSteepness(): number;
    /** Return GerstnerWaterSurface steepness falloff. */
    GetSteepnessFalloff(): number;
    /** Return GerstnerWaterSurface wave attenuation depth. */
    GetWaveAttenuationDepth(): number;
    /** Return GerstnerWaterSurface maximum wave height. */
    GetMaxWaveHeight(): number;
}
/** 以 GerstnerWaterSurfaceInstance 访问 GerstnerWaterSurface 的属性和实例方法。 */
export type GerstnerWaterSurface = GerstnerWaterSurfaceInstance;
/**
 * Grass field，继承自 Drawable。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class GrassFieldInstance {
    private constructor();
    /** The GrassField material. */
    get material(): ApiResources.Material;
    /** The GrassField density. */
    get density(): number;
    /** Set the GrassField density. */
    set density(value: number);
    /** The GrassField plant type. */
    get plantType(): number;
    /** Set the GrassField plant type. */
    set plantType(value: number);
    /** The GrassField petal count. */
    get petalCount(): number;
    /** Set the GrassField petal count. */
    set petalCount(value: number);
    /** The GrassField flower size. */
    get flowerSize(): number;
    /** Set the GrassField flower size. */
    set flowerSize(value: number);
    /** The GrassField flower cup. */
    get flowerCup(): number;
    /** Set the GrassField flower cup. */
    set flowerCup(value: number);
    /** The GrassField blade height. */
    get bladeHeight(): ApiMath.Vector2;
    /** Set the GrassField blade height. */
    set bladeHeight(value: ApiMath.Vector2);
    /** The GrassField blade width. */
    get bladeWidth(): ApiMath.Vector2;
    /** Set the GrassField blade width. */
    set bladeWidth(value: ApiMath.Vector2);
    /** The GrassField lean. */
    get lean(): number;
    /** Set the GrassField lean. */
    set lean(value: number);
    /** The GrassField clump size. */
    get clumpSize(): number;
    /** Set the GrassField clump size. */
    set clumpSize(value: number);
    /** The GrassField clump height variation. */
    get clumpHeightVariation(): number;
    /** Set the GrassField clump height variation. */
    set clumpHeightVariation(value: number);
    /** The GrassField clump pointing. */
    get clumpPointing(): number;
    /** Set the GrassField clump pointing. */
    set clumpPointing(value: number);
    /** The GrassField view distance. */
    get viewDistance(): number;
    /** Set the GrassField view distance. */
    set viewDistance(value: number);
    /** The GrassField lod distance. */
    get lodDistance(): number;
    /** Set the GrassField lod distance. */
    set lodDistance(value: number);
    /** The GrassField far lod distance. */
    get farLodDistance(): number;
    /** Set the GrassField far lod distance. */
    set farLodDistance(value: number);
    /** The GrassField density falloff distance. */
    get densityFalloffDistance(): number;
    /** Set the GrassField density falloff distance. */
    set densityFalloffDistance(value: number);
    /** The GrassField maximum slope. */
    get maxSlope(): number;
    /** Set the GrassField maximum slope. */
    set maxSlope(value: number);
    /** The GrassField wind direction. */
    get windDirection(): ApiMath.Vector2;
    /** Set the GrassField wind direction. */
    set windDirection(value: ApiMath.Vector2);
    /** The GrassField wind strength. */
    get windStrength(): number;
    /** Set the GrassField wind strength. */
    set windStrength(value: number);
    /** The GrassField wind speed. */
    get windSpeed(): number;
    /** Set the GrassField wind speed. */
    set windSpeed(value: number);
    /** The GrassField gust size. */
    get gustSize(): number;
    /** Set the GrassField gust size. */
    set gustSize(value: number);
    /** The GrassField flutter. */
    get flutter(): number;
    /** Set the GrassField flutter. */
    set flutter(value: number);
    /** The GrassField density map. */
    get densityMap(): ApiResources.Texture2D;
    /** The GrassField density channel. */
    get densityChannel(): number;
    /** Set the GrassField density channel. */
    set densityChannel(value: number);
    /** The GrassField density range. */
    get densityRange(): ApiMath.Vector2;
    /** Set the GrassField density range. */
    set densityRange(value: ApiMath.Vector2);
    /** The GrassField color map. */
    get colorMap(): ApiResources.Texture2D;
    /** The GrassField control map. */
    get controlMap(): ApiResources.Texture2D;
    /** The GrassField field size. */
    get fieldSize(): ApiMath.Vector2;
    /** Set the GrassField field size. */
    set fieldSize(value: ApiMath.Vector2);
    /** The GrassField interaction strength. */
    get interactionStrength(): number;
    /** Set the GrassField interaction strength. */
    set interactionStrength(value: number);
    /** The GrassField trample recovery time. */
    get trampleRecoveryTime(): number;
    /** Set the GrassField trample recovery time. */
    set trampleRecoveryTime(value: number);
    /** The GrassField trample area size. */
    get trampleAreaSize(): number;
    /** Set the GrassField trample area size. */
    set trampleAreaSize(value: number);
    /** 是否受当前运行时支持。 */
    get supported(): boolean;
    /**
     * Material drawing the blades; its technique must not have a shadow pass. Option.None() restores the built-in material
     * (Materials/GrassField.xml, or Materials/GrassFlowerField.xml for flower fields).
     * @param material - Blade material
     */
    SetMaterial(material: Option<ApiResources.Material>): void;
    /**
     * Set GrassField density.
     * @param density - Blades per square meter near the camera (default 200)
     */
    SetDensity(density: number): void;
    /**
     * Flowers use the stem settings of the blades (height, width, lean, wind) plus petalCount, flowerSize, flowerCup
     * and the flower colors of the material. Several fields on one node make mixed meadows.
     */
    SetPlantType(typeValue: number): void;
    /**
     * Set GrassField petal count.
     * @param count - Petals per flower head, 3 .. 8 (default 5)
     */
    SetPetalCount(count: number): void;
    /**
     * Set GrassField flower size.
     * @param radius - Flower head radius in meters, up to 0.25 (default 0.03)
     */
    SetFlowerSize(radius: number): void;
    /**
     * Set GrassField flower cup.
     * @param cup - Rise of the petal tips as a fraction of the head radius, 0 .. 0.5 (default 0.35)
     */
    SetFlowerCup(cup: number): void;
    /**
     * Set GrassField blade height.
     * @param range - Blade height range in meters (default 0.35, 0.75)
     */
    SetBladeHeight(range: ApiMath.Vector2): void;
    /**
     * Set GrassField blade width.
     * @param range - Blade root width range in meters (default 0.007, 0.014)
     */
    SetBladeWidth(range: ApiMath.Vector2): void;
    /**
     * Set GrassField lean.
     * @param lean - Rest lean, tip offset over blade height, 0..1 (default 0.5)
     */
    SetLean(lean: number): void;
    /**
     * Set GrassField clump size.
     * @param size - Clump cell size in meters (default 0.8)
     */
    SetClumpSize(size: number): void;
    /**
     * Set GrassField clump height variation.
     * @param variation - Height difference between clumps, 0..1 (default 0.35)
     */
    SetClumpHeightVariation(variation: number): void;
    /**
     * Set GrassField clump pointing.
     * @param pointing - How strongly blades lean away from their clump center, 0..1 (default 0.5)
     */
    SetClumpPointing(pointing: number): void;
    /**
     * Set GrassField view distance.
     * @param distance - Distance in meters where grass ends, fading over the last 15% (default 120)
     */
    SetViewDistance(distance: number): void;
    /**
     * Set GrassField lod distance.
     * @param distance - Distance in meters up to which blades use the detailed curved mesh (default 18; x0.55 in the reduced quality tier)
     */
    SetLodDistance(distance: number): void;
    /**
     * Set GrassField far lod distance.
     * @param distance - Distance in meters beyond which blades are single triangles (default 40; in the reduced quality tier density also falls off faster beyond it)
     */
    SetFarLodDistance(distance: number): void;
    /**
     * Set GrassField density falloff distance.
     * @param distance - Distance in meters after which density falls off and blades widen (default 5; x0.8 in the reduced quality tier)
     */
    SetDensityFalloffDistance(distance: number): void;
    /**
     * Set GrassField maximum slope.
     * @param degrees - Terrain slope above which no grass grows (default 50)
     */
    SetMaxSlope(degrees: number): void;
    /**
     * Set GrassField wind direction.
     * @param direction - Horizontal wind direction (x, z) (default 1, 0.3)
     */
    SetWindDirection(direction: ApiMath.Vector2): void;
    /**
     * Set GrassField wind strength.
     * @param strength - Average tip offset over blade height, 0 = no wind (default 0.35)
     */
    SetWindStrength(strength: number): void;
    /**
     * Set GrassField wind speed.
     * @param speed - Speed of gusts traveling downwind in m/s (default 4)
     */
    SetWindSpeed(speed: number): void;
    /**
     * Set GrassField gust size.
     * @param size - Typical gust size in meters (default 12)
     */
    SetGustSize(size: number): void;
    /**
     * Set GrassField flutter.
     * @param flutter - Per-blade flutter relative to the wind strength (default 0.4)
     */
    SetFlutter(flutter: number): void;
    /**
     * Grass grows where the density map is high; a Terrain weight map works directly. The field reads the map back
     * (asynchronously) to skip tiles where it grows nothing; painting into the map is picked up automatically.
     * @param texture - Density map covering the field, None = everywhere
     */
    SetDensityMap(texture: Option<ApiResources.Texture2D>): void;
    /**
     * Set GrassField density channel.
     * @param channel - Density map channel, 0 = R .. 3 = A (default 0)
     */
    SetDensityChannel(channel: number): void;
    /**
     * Set GrassField density range.
     * @param range - Density map values meaning no grass and full grass (default 0.2, 0.8)
     */
    SetDensityRange(range: ApiMath.Vector2): void;
    /**
     * Blade roots take the color of this map, which blends the grass into the ground.
     * @param texture - Color map covering the field, None = material colors only
     */
    SetColorMap(texture: Option<ApiResources.Texture2D>): void;
    /**
     * Varies the grass by area. R scales blade height (1 = bladeHeight range, 0 = no grass), G dries clumps out
     * (0 = material dry share, 1 = every clump dry); B and A are reserved, keep them 0. Same layout as the density map.
     * @param texture - Control map covering the field, None = uniform grass
     */
    SetControlMap(texture: Option<ApiResources.Texture2D>): void;
    /**
     * Set GrassField field size.
     * @param size - Size (x, z) of a flat field without Terrain, in node units (default 100, 100)
     */
    SetFieldSize(size: ApiMath.Vector2): void;
    /**
     * Blades within radius of position bend away from it; update it every frame for moving characters.
     * @param index - Interactor slot 0 .. MAX_GRASS_INTERACTORS - 1
     * @param position - World position, e.g. a character's feet
     * @param radius - Radius in meters; 0 disables the slot
     */
    SetInteractor(index: number, position: ApiMath.Vector3, radius: number): void;
    /** Disable all interactors. */
    ClearInteractors(): void;
    /**
     * Set GrassField interaction strength.
     * @param strength - Tip offset over blade height at an interactor's center (default 1.4)
     */
    SetInteractionStrength(strength: number): void;
    /**
     * Blades pressed by interactors stand up again over this time after the interactor left, leaving a trail.
     * @param seconds - Recovery time in seconds, 0 = no trails (default 6)
     */
    SetTrampleRecoveryTime(seconds: number): void;
    /**
     * Trails are kept in a square area around the camera, 512 texels wide; larger areas give coarser trails.
     * @param size - Side of the trail area in meters (default 64)
     */
    SetTrampleAreaSize(size: number): void;
    /** 返回指定的渲染材质。 */
    GetMaterial(): ApiResources.Material;
    /** Return GrassField density. */
    GetDensity(): number;
    /** Return GrassField plant type. */
    GetPlantType(): number;
    /** Return GrassField petal count. */
    GetPetalCount(): number;
    /** Return GrassField flower size. */
    GetFlowerSize(): number;
    /** Return GrassField flower cup. */
    GetFlowerCup(): number;
    /** Return GrassField blade height. */
    GetBladeHeight(): ApiMath.Vector2;
    /** Return GrassField blade width. */
    GetBladeWidth(): ApiMath.Vector2;
    /** Return GrassField lean. */
    GetLean(): number;
    /** Return GrassField clump size. */
    GetClumpSize(): number;
    /** Return GrassField clump height variation. */
    GetClumpHeightVariation(): number;
    /** Return GrassField clump pointing. */
    GetClumpPointing(): number;
    /** Return GrassField view distance. */
    GetViewDistance(): number;
    /** Return GrassField lod distance. */
    GetLodDistance(): number;
    /** Return GrassField far lod distance. */
    GetFarLodDistance(): number;
    /** Return GrassField density falloff distance. */
    GetDensityFalloffDistance(): number;
    /** Return GrassField maximum slope. */
    GetMaxSlope(): number;
    /** Return GrassField wind direction. */
    GetWindDirection(): ApiMath.Vector2;
    /** Return GrassField wind strength. */
    GetWindStrength(): number;
    /** Return GrassField wind speed. */
    GetWindSpeed(): number;
    /** Return GrassField gust size. */
    GetGustSize(): number;
    /** Return GrassField flutter. */
    GetFlutter(): number;
    /** Return GrassField density map. */
    GetDensityMap(): ApiResources.Texture2D;
    /** Return GrassField density channel. */
    GetDensityChannel(): number;
    /** Return GrassField density range. */
    GetDensityRange(): ApiMath.Vector2;
    /** Return GrassField color map. */
    GetColorMap(): ApiResources.Texture2D;
    /** Return GrassField control map. */
    GetControlMap(): ApiResources.Texture2D;
    /** Return GrassField field size. */
    GetFieldSize(): ApiMath.Vector2;
    /** Return GrassField interaction strength. */
    GetInteractionStrength(): number;
    /** Return GrassField trample recovery time. */
    GetTrampleRecoveryTime(): number;
    /** Return GrassField trample area size. */
    GetTrampleAreaSize(): number;
    /** Whether this device can render grass (compute shaders and draw-indirect). */
    IsSupported(): boolean;
}
/** 以 GrassFieldInstance 访问 GrassField 的属性和实例方法。 */
export type GrassField = GrassFieldInstance;
/**
 * IK constraint，继承自 Component。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class IKConstraintInstance {
    private constructor();
    /** Return IKConstraint stiffness. */
    GetStiffness(): number;
    /** Set IKConstraint stiffness. */
    SetStiffness(stiffness: number): void;
    /** Return IKConstraint stretchiness. */
    GetStretchiness(): number;
    /** Set IKConstraint stretchiness. */
    SetStretchiness(stretchiness: number): void;
    /** Return IKConstraint length constraints. */
    GetLengthConstraints(): ApiMath.Vector2;
    /** Set IKConstraint length constraints. */
    SetLengthConstraints(lengthConstraints: ApiMath.Vector2): void;
}
/** 以 IKConstraintInstance 访问 IKConstraint 的属性和实例方法。 */
export type IKConstraint = IKConstraintInstance;
/**
 * IK effector，继承自 Component。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class IKEffectorInstance {
    private constructor();
    /** The IKEffector target node. */
    get targetNode(): Node;
    /** Set the IKEffector target node. */
    set targetNode(value: Node);
    /** The IKEffector target name. */
    get targetName(): string;
    /** Set the IKEffector target name. */
    set targetName(value: string);
    /** The IKEffector target position. */
    get targetPosition(): ApiMath.Vector3;
    /** Set the IKEffector target position. */
    set targetPosition(value: ApiMath.Vector3);
    /** The IKEffector target rotation. */
    get targetRotation(): ApiMath.Quaternion;
    /** Set the IKEffector target rotation. */
    set targetRotation(value: ApiMath.Quaternion);
    /** The IKEffector chain length. */
    get chainLength(): number;
    /** Set the IKEffector chain length. */
    set chainLength(value: number);
    /** The IKEffector weight. */
    get weight(): number;
    /** Set the IKEffector weight. */
    set weight(value: number);
    /** The IKEffector rotation weight. */
    get rotationWeight(): number;
    /** Set the IKEffector rotation weight. */
    set rotationWeight(value: number);
    /** The IKEffector rotation decay. */
    get rotationDecay(): number;
    /** Set the IKEffector rotation decay. */
    set rotationDecay(value: number);
    /** Whether WEIGHT NLERP is enabled for IKEffector. */
    get WEIGHT_NLERP(): boolean;
    /** Whether INHERIT PARENT ROTATION is enabled for IKEffector. */
    get INHERIT_PARENT_ROTATION(): boolean;
    /** Return IKEffector target node. */
    GetTargetNode(): Node;
    /** Set IKEffector target node. */
    SetTargetNode(targetNode: Node): void;
    /** Return IKEffector target name. */
    GetTargetName(): string;
    /** Set IKEffector target name. */
    SetTargetName(nodeName: string): void;
    /** Return IKEffector target position. */
    GetTargetPosition(): ApiMath.Vector3;
    /** Set IKEffector target position. */
    SetTargetPosition(targetPosition: ApiMath.Vector3): void;
    /** Return IKEffector target rotation. */
    GetTargetRotation(): ApiMath.Quaternion;
    /** Set IKEffector target rotation. */
    SetTargetRotation(targetRotation: ApiMath.Quaternion): void;
    /** Return IKEffector chain length. */
    GetChainLength(): number;
    /** Set IKEffector chain length. */
    SetChainLength(chainLength: number): void;
    /** Return IKEffector weight. */
    GetWeight(): number;
    /** Set IKEffector weight. */
    SetWeight(weight: number): void;
    /** Return IKEffector rotation weight. */
    GetRotationWeight(): number;
    /** Set IKEffector rotation weight. */
    SetRotationWeight(weight: number): void;
    /** Return IKEffector rotation decay. */
    GetRotationDecay(): number;
    /** Set IKEffector rotation decay. */
    SetRotationDecay(decay: number): void;
}
/** 以 IKEffectorInstance 访问 IKEffector 的属性和实例方法。 */
export type IKEffector = IKEffectorInstance;
/**
 * IK solver，继承自 Component。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class IKSolverInstance {
    private constructor();
    /** The IKSolver algorithm. */
    get algorithm(): number;
    /** The IKSolver maximum iterations. */
    get maximumIterations(): number;
    /** The IKSolver tolerance. */
    get tolerance(): number;
    /** Whether JOINT ROTATIONS is enabled for IKSolver. */
    get JOINT_ROTATIONS(): boolean;
    /** Whether TARGET ROTATIONS is enabled for IKSolver. */
    get TARGET_ROTATIONS(): boolean;
    /** Whether UPDATE ORIGINAL POSE is enabled for IKSolver. */
    get UPDATE_ORIGINAL_POSE(): boolean;
    /** Whether UPDATE ACTIVE POSE is enabled for IKSolver. */
    get UPDATE_ACTIVE_POSE(): boolean;
    /** Whether USE ORIGINAL POSE is enabled for IKSolver. */
    get USE_ORIGINAL_POSE(): boolean;
    /** Whether CONSTRAINTS is enabled for IKSolver. */
    get CONSTRAINTS(): boolean;
    /** Whether AUTO SOLVE is enabled for IKSolver. */
    get AUTO_SOLVE(): boolean;
    /** Algorithm enum value (static) */
    get ONE_BONE(): number;
    /** Algorithm enum value (static) */
    get TWO_BONE(): number;
    /** Algorithm enum value (static) */
    get FABRIK(): number;
    /** Rebuild IKSolver chain trees. */
    RebuildChainTrees(): void;
    /** Recalculate segment lengths on IKSolver. */
    RecalculateSegmentLengths(): void;
    /** Calculate IKSolver joint rotations. */
    CalculateJointRotations(): void;
    /** Solve on IKSolver. */
    Solve(): void;
    /** Apply IKSolver original pose to scene. */
    ApplyOriginalPoseToScene(): void;
    /** Apply IKSolver scene to original pose. */
    ApplySceneToOriginalPose(): void;
    /** Apply IKSolver active pose to scene. */
    ApplyActivePoseToScene(): void;
    /** Apply IKSolver scene to active pose. */
    ApplySceneToActivePose(): void;
    /** Apply IKSolver original pose to active pose. */
    ApplyOriginalPoseToActivePose(): void;
    /** 将当前对象的调试几何图形提交给调试渲染器。 */
    DrawDebugGeometry(depthTest: boolean): void;
}
/** 以 IKSolverInstance 访问 IKSolver 的属性和实例方法。 */
export type IKSolver = IKSolverInstance;
/**
 * Kawaii physics，继承自 Component。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class KawaiiPhysicsInstance {
    private constructor();
    /** The KawaiiPhysics alpha. */
    get alpha(): number;
    /** Set the KawaiiPhysics alpha. */
    set alpha(value: number);
    /** The KawaiiPhysics diagnostic. */
    get diagnostic(): string;
    /** Rebuild the simulated hierarchy from this root bone. Serialized as "Root Bone". */
    SetRootBoneName(value: string): void;
    /** Return KawaiiPhysics root bone name. */
    GetRootBoneName(): string;
    /** Exclude these bones and their descendants from simulation; output descendants still follow their parent. Serialized as "Exclude Bones". */
    SetExcludeBoneNames(value: ReadonlyArray<string>): void;
    /** Return KawaiiPhysics exclude bone names. */
    GetExcludeBoneNames(): ReadonlyArray<string>;
    /** Set terminal dummy length in simulation units; zero disables terminal dummies. Serialized as "Dummy Bone Length". */
    SetDummyBoneLength(value: number): void;
    /** Return KawaiiPhysics dummy bone length. */
    GetDummyBoneLength(): number;
    /** Set the minimum inter-bone dummy count, clamped to [0, 10]; zero disables bone subdivision. Serialized as "Bone Subdivision Count". */
    SetBoneSubdivisionCount(value: number): void;
    /** Return KawaiiPhysics bone subdivision count. */
    GetBoneSubdivisionCount(): number;
    /** Inter-bone dummies skip integration and are placed between their real endpoints. Serialized as "Bone Subdivision Collision Only". */
    SetBoneSubdivisionCollisionOnly(value: boolean): void;
    /** Return KawaiiPhysics bone subdivision collision only. */
    GetBoneSubdivisionCollisionOnly(): boolean;
    /** Add dummies where a segment is long relative to the collision radius. Serialized as "Bone Subdivision Densify By Radius". */
    SetBoneSubdivisionDensifyByRadius(value: boolean): void;
    /** Return KawaiiPhysics bone subdivision densify by radius. */
    GetBoneSubdivisionDensifyByRadius(): boolean;
    /** Bridge collision-proxy dummies per bone constraint, clamped to [0, 10]; zero disables them. Serialized as "Bone Constraint Subdivision Count". */
    SetBoneConstraintSubdivisionCount(value: number): void;
    /** Return KawaiiPhysics bone constraint subdivision count. */
    GetBoneConstraintSubdivisionCount(): number;
    /** Strength of passing a bridge dummy's collision push to its endpoints, clamped to [0, 2]. Serialized as "Bone Constraint Subdivision Feedback Scale". */
    SetBoneConstraintSubdivisionFeedbackScale(value: number): void;
    /** Return KawaiiPhysics bone constraint subdivision feedback scale. */
    GetBoneConstraintSubdivisionFeedbackScale(): number;
    /** Compliance of bone constraints that do not override it. Serialized as "Bone Constraint Global Compliance Type". */
    SetBoneConstraintGlobalComplianceType(value: number): void;
    /** Return KawaiiPhysics bone constraint global compliance type. */
    GetBoneConstraintGlobalComplianceType(): number;
    /** Bone constraint passes before and after collision, clamped to nonnegative. Serialized as "Bone Constraint Iteration Count Before Collision". */
    SetBoneConstraintIterationCountBeforeCollision(value: number): void;
    /** Return KawaiiPhysics bone constraint iteration count before collision. */
    GetBoneConstraintIterationCountBeforeCollision(): number;
    /** Serialized as "Bone Constraint Iteration Count After Collision". */
    SetBoneConstraintIterationCountAfterCollision(value: number): void;
    /** Return KawaiiPhysics bone constraint iteration count after collision. */
    GetBoneConstraintIterationCountAfterCollision(): number;
    /** Also constrain the virtual tips and inter-bone dummies of constrained bones. Serialized as "Auto Add Child Dummy Bone Constraint". */
    SetAutoAddChildDummyBoneConstraint(value: boolean): void;
    /** Return KawaiiPhysics auto add child dummy bone constraint. */
    GetAutoAddChildDummyBoneConstraint(): boolean;
    /** Simple external force: a constant velocity added to positions, in world space by default. Serialized as "Simple External Force". */
    SetSimpleExternalForce(value: ApiMath.Vector3): void;
    /** Return KawaiiPhysics simple external force. */
    GetSimpleExternalForce(): ApiMath.Vector3;
    /** Serialized as "Use World Space Simple External Force". */
    SetUseWorldSpaceSimpleExternalForce(value: boolean): void;
    /** Return KawaiiPhysics use world space simple external force. */
    GetUseWorldSpaceSimpleExternalForce(): boolean;
    /** Set base physics settings; curves multiply these values. */
    SetPhysicsSettings(value: ApiResources.KawaiiPhysicsSettings): void;
    /** Return KawaiiPhysics physics settings. */
    GetPhysicsSettings(): ApiResources.KawaiiPhysicsSettings;
    /** Set gravity acceleration, in world space by default. Serialized as "Gravity". */
    SetGravity(value: ApiMath.Vector3): void;
    /** 读取物理模拟的重力加速度。 */
    GetGravity(): ApiMath.Vector3;
    /** Set automatic teleport distance; zero disables the distance test. Serialized as "Teleport Distance Threshold". */
    SetTeleportDistanceThreshold(value: number): void;
    /** Return KawaiiPhysics teleport distance threshold. */
    GetTeleportDistanceThreshold(): number;
    /** Set automatic teleport angle in degrees; zero disables the angle test. Serialized as "Teleport Rotation Threshold". */
    SetTeleportRotationThreshold(value: number): void;
    /** Return KawaiiPhysics teleport rotation threshold. */
    GetTeleportRotationThreshold(): number;
    /** Select the imported bone local forward axis. Serialized as "Bone Forward Axis". */
    SetBoneForwardAxis(value: number): void;
    /** Return KawaiiPhysics bone forward axis. */
    GetBoneForwardAxis(): number;
    /** Set simulation frequency in Hz; values below 1 are clamped to 1. Serialized as "Target Framerate". */
    SetTargetFramerate(value: number): void;
    /** Return KawaiiPhysics target framerate. */
    GetTargetFramerate(): number;
    /** Constrain particles to the selected parent-pose plane. Serialized as "Planar Constraint". */
    SetPlanarConstraint(value: number): void;
    /** Return KawaiiPhysics planar constraint. */
    GetPlanarConstraint(): number;
    /** Scale each component of character motion before applying movement following. Serialized as "Skel Comp Move Scale". */
    SetSkelCompMoveScale(value: ApiMath.Vector3): void;
    /** Return KawaiiPhysics skel comp move scale. */
    GetSkelCompMoveScale(): ApiMath.Vector3;
    /** Set the number of simulation iterations used by requested warm-up. Serialized as "Warm Up Frames". */
    SetWarmUpFrames(value: number): void;
    /** Return KawaiiPhysics warm up frames. */
    GetWarmUpFrames(): number;
    /** Request warm-up when dynamics are reset or teleported. Serialized as "Use Warm Up When Reset Dynamics". */
    SetUseWarmUpWhenResetDynamics(value: boolean): void;
    /** Return KawaiiPhysics use warm up when reset dynamics. */
    GetUseWarmUpWhenResetDynamics(): boolean;
    /** Interpret gravity in world space when true, otherwise in component space. Serialized as "Use World Space Gravity". */
    SetUseWorldSpaceGravity(value: boolean): void;
    /** Return KawaiiPhysics use world space gravity. */
    GetUseWorldSpaceGravity(): boolean;
    /** Use fixed substeps; configuration is per component. Serialized as "Use Fixed Substepping". */
    SetUseFixedSubstepping(value: boolean): void;
    /** Return KawaiiPhysics use fixed substepping. */
    GetUseFixedSubstepping(): boolean;
    /** Limit fixed substeps per evaluation, clamped to 1..16; excess elapsed time is discarded. Serialized as "Max Substeps". */
    SetMaxSubsteps(value: number): void;
    /** Return KawaiiPhysics maximum substeps. */
    GetMaxSubsteps(): number;
    /** Select simulation reference space; existing particle history is converted. Serialized as "Simulation Space". */
    SetSimulationSpace(value: number): void;
    /** Return KawaiiPhysics simulation space. */
    GetSimulationSpace(): number;
    /** Set the reference bone used by BaseBoneSpace. Serialized as "Simulation Base Bone". */
    SetSimulationBaseBoneName(value: string): void;
    /** Return KawaiiPhysics simulation base bone name. */
    GetSimulationBaseBoneName(): string;
    /** Add, read or replace configuration values; indices are zero-based. Out-of-range fields are clamped. Serialized as "Additional Root Bones". */
    AddAdditionalRootBone(value: ApiResources.KawaiiPhysicsRootBoneSetting): void;
    /** Clear KawaiiPhysics additional root bones. */
    ClearAdditionalRootBones(): void;
    /** Return KawaiiPhysics number of additional root bones. */
    GetNumAdditionalRootBones(): number;
    /** Return KawaiiPhysics additional root bone. */
    GetAdditionalRootBone(index: number): ApiResources.KawaiiPhysicsRootBoneSetting;
    /** Set KawaiiPhysics additional root bone. */
    SetAdditionalRootBone(index: number, value: ApiResources.KawaiiPhysicsRootBoneSetting): boolean;
    /** Add, read or replace configuration values; indices are zero-based. Out-of-range fields are clamped. Serialized as "Spherical Limits". */
    AddSphericalLimit(value: ApiResources.KawaiiPhysicsSphericalLimit): void;
    /** Clear KawaiiPhysics spherical limits. */
    ClearSphericalLimits(): void;
    /** Return KawaiiPhysics number of spherical limits. */
    GetNumSphericalLimits(): number;
    /** Return KawaiiPhysics spherical limit. */
    GetSphericalLimit(index: number): ApiResources.KawaiiPhysicsSphericalLimit;
    /** Set KawaiiPhysics spherical limit. */
    SetSphericalLimit(index: number, value: ApiResources.KawaiiPhysicsSphericalLimit): boolean;
    /** Add, read or replace configuration values; indices are zero-based. Out-of-range fields are clamped. Serialized as "Capsule Limits". */
    AddCapsuleLimit(value: ApiResources.KawaiiPhysicsCapsuleLimit): void;
    /** Clear KawaiiPhysics capsule limits. */
    ClearCapsuleLimits(): void;
    /** Return KawaiiPhysics number of capsule limits. */
    GetNumCapsuleLimits(): number;
    /** Return KawaiiPhysics capsule limit. */
    GetCapsuleLimit(index: number): ApiResources.KawaiiPhysicsCapsuleLimit;
    /** Set KawaiiPhysics capsule limit. */
    SetCapsuleLimit(index: number, value: ApiResources.KawaiiPhysicsCapsuleLimit): boolean;
    /** Add, read or replace configuration values; indices are zero-based. Out-of-range fields are clamped. Serialized as "Box Limits". */
    AddBoxLimit(value: ApiResources.KawaiiPhysicsBoxLimit): void;
    /** Clear KawaiiPhysics box limits. */
    ClearBoxLimits(): void;
    /** Return KawaiiPhysics number of box limits. */
    GetNumBoxLimits(): number;
    /** Return KawaiiPhysics box limit. */
    GetBoxLimit(index: number): ApiResources.KawaiiPhysicsBoxLimit;
    /** Set KawaiiPhysics box limit. */
    SetBoxLimit(index: number, value: ApiResources.KawaiiPhysicsBoxLimit): boolean;
    /** Add, read or replace configuration values; indices are zero-based. Out-of-range fields are clamped. Serialized as "Planar Limits". */
    AddPlanarLimit(value: ApiResources.KawaiiPhysicsPlanarLimit): void;
    /** Clear KawaiiPhysics planar limits. */
    ClearPlanarLimits(): void;
    /** Return KawaiiPhysics number of planar limits. */
    GetNumPlanarLimits(): number;
    /** Return KawaiiPhysics planar limit. */
    GetPlanarLimit(index: number): ApiResources.KawaiiPhysicsPlanarLimit;
    /** Set KawaiiPhysics planar limit. */
    SetPlanarLimit(index: number, value: ApiResources.KawaiiPhysicsPlanarLimit): boolean;
    /** Add, read or replace bone constraints; a change re-pairs them on the existing chain and keeps the swing. Serialized as "Bone Constraints". */
    AddBoneConstraint(value: ApiResources.KawaiiPhysicsModifyBoneConstraint): void;
    /** Clear KawaiiPhysics bone constraints. */
    ClearBoneConstraints(): void;
    /** Return KawaiiPhysics number of bone constraints. */
    GetNumBoneConstraints(): number;
    /** Return KawaiiPhysics bone constraint. */
    GetBoneConstraint(index: number): ApiResources.KawaiiPhysicsModifyBoneConstraint;
    /** Set KawaiiPhysics bone constraint. */
    SetBoneConstraint(index: number, value: ApiResources.KawaiiPhysicsModifyBoneConstraint): boolean;
    /** Add, read or replace sync bones; a change re-resolves targets and keeps the swing. Out-of-range fields are clamped. Serialized as "Sync Bones". */
    AddSyncBone(value: ApiResources.KawaiiPhysicsSyncBone): void;
    /** Clear KawaiiPhysics sync bones. */
    ClearSyncBones(): void;
    /** Return KawaiiPhysics number of sync bones. */
    GetNumSyncBones(): number;
    /** Return KawaiiPhysics sync bone. */
    GetSyncBone(index: number): ApiResources.KawaiiPhysicsSyncBone;
    /** Set KawaiiPhysics sync bone. */
    SetSyncBone(index: number, value: ApiResources.KawaiiPhysicsSyncBone): boolean;
    /** Set the multiplier curve sampled at normalized bone-chain length. Serialized as "Damping Curve Data". */
    SetDampingCurveData(value: ApiResources.FloatCurve): void;
    /** Return KawaiiPhysics damping curve data. */
    GetDampingCurveData(): ApiResources.FloatCurve;
    /** Set the multiplier curve sampled at normalized bone-chain length. Serialized as "Stiffness Curve Data". */
    SetStiffnessCurveData(value: ApiResources.FloatCurve): void;
    /** Return KawaiiPhysics stiffness curve data. */
    GetStiffnessCurveData(): ApiResources.FloatCurve;
    /** Set the multiplier curve sampled at normalized bone-chain length. Serialized as "World Damping Location Curve Data". */
    SetWorldDampingLocationCurveData(value: ApiResources.FloatCurve): void;
    /** Return KawaiiPhysics world damping location curve data. */
    GetWorldDampingLocationCurveData(): ApiResources.FloatCurve;
    /** Set the multiplier curve sampled at normalized bone-chain length. Serialized as "World Damping Rotation Curve Data". */
    SetWorldDampingRotationCurveData(value: ApiResources.FloatCurve): void;
    /** Return KawaiiPhysics world damping rotation curve data. */
    GetWorldDampingRotationCurveData(): ApiResources.FloatCurve;
    /** Set the multiplier curve sampled at normalized bone-chain length. Serialized as "Radius Curve Data". */
    SetRadiusCurveData(value: ApiResources.FloatCurve): void;
    /** Return KawaiiPhysics radius curve data. */
    GetRadiusCurveData(): ApiResources.FloatCurve;
    /** Set the multiplier curve sampled at normalized bone-chain length. Serialized as "Limit Angle Curve Data". */
    SetLimitAngleCurveData(value: ApiResources.FloatCurve): void;
    /** Return KawaiiPhysics limit angle curve data. */
    GetLimitAngleCurveData(): ApiResources.FloatCurve;
    /** Blend in local space; zero removes this component's contribution and freezes simulation. Serialized as "Alpha". */
    SetAlpha(alpha: number): void;
    /** Return KawaiiPhysics alpha. */
    GetAlpha(): number;
    /** Reset at the next effective evaluation; requests survive invisibility and pause. */
    ResetDynamics(): void;
    /** Serialized as "Need Warm Up". */
    SetNeedWarmUp(value: boolean): void;
    /** Return KawaiiPhysics need warm up. */
    GetNeedWarmUp(): boolean;
    /** Return KawaiiPhysics diagnostic. */
    GetDiagnostic(): string;
    /** 创建使用默认参数的 KawaiiPhysics。 */
    static new(): KawaiiPhysics;
}
/** 以 KawaiiPhysicsInstance 访问 KawaiiPhysics 的属性和实例方法。 */
export type KawaiiPhysics = KawaiiPhysicsInstance;
/** 创建使用默认参数的 KawaiiPhysics。 */
export declare function KawaiiPhysics(): KawaiiPhysics;
/**
 * Kinematic character controller，继承自 Component。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class KinematicCharacterControllerInstance {
    private constructor();
    /** The KinematicCharacterController collision layer. */
    get collisionLayer(): number;
    /** Set the KinematicCharacterController collision layer. */
    set collisionLayer(value: number);
    /** The KinematicCharacterController collision mask. */
    get collisionMask(): number;
    /** Set the KinematicCharacterController collision mask. */
    set collisionMask(value: number);
    /** The KinematicCharacterController gravity factor. */
    get gravityFactor(): number;
    /** Set the KinematicCharacterController gravity factor. */
    set gravityFactor(value: number);
    /** The KinematicCharacterController step height. */
    get stepHeight(): number;
    /** Set the KinematicCharacterController step height. */
    set stepHeight(value: number);
    /** The KinematicCharacterController maximum jump height. */
    get maxJumpHeight(): number;
    /** Set the KinematicCharacterController maximum jump height. */
    set maxJumpHeight(value: number);
    /** The KinematicCharacterController jump speed. */
    get jumpSpeed(): number;
    /** Set the KinematicCharacterController jump speed. */
    set jumpSpeed(value: number);
    /** The KinematicCharacterController fall speed. */
    get fallSpeed(): number;
    /** Set the KinematicCharacterController fall speed. */
    set fallSpeed(value: number);
    /** The KinematicCharacterController maximum slope. */
    get maxSlope(): number;
    /** Set the KinematicCharacterController maximum slope. */
    set maxSlope(value: number);
    /** The KinematicCharacterController linear damping. */
    get linearDamping(): number;
    /** Set the KinematicCharacterController linear damping. */
    set linearDamping(value: number);
    /** The KinematicCharacterController angular damping. */
    get angularDamping(): number;
    /** Set the KinematicCharacterController angular damping. */
    set angularDamping(value: number);
    /** 重力加速度。 */
    get gravity(): ApiMath.Vector3;
    /** 设置重力加速度。 */
    set gravity(value: ApiMath.Vector3);
    /** The KinematicCharacterController physics world. */
    get physicsWorld(): PhysicsWorld;
    /** Set KinematicCharacterController collision layer. */
    SetCollisionLayer(layer: number): void;
    /** Set KinematicCharacterController collision mask. */
    SetCollisionMask(mask: number): void;
    /** Set KinematicCharacterController collision layer and mask. */
    SetCollisionLayerAndMask(layer: number, mask: number): void;
    /** 设置物理模拟的重力加速度。 */
    SetGravity(gravity: ApiMath.Vector3): void;
    /** Set KinematicCharacterController gravity factor. */
    SetGravityFactor(factor: number): void;
    /** Return KinematicCharacterController gravity factor. */
    GetGravityFactor(): number;
    /** Set KinematicCharacterController linear damping. */
    SetLinearDamping(damping: number): void;
    /** Return KinematicCharacterController linear damping. */
    GetLinearDamping(): number;
    /** Set KinematicCharacterController angular damping. */
    SetAngularDamping(angularDamping: number): void;
    /** Return KinematicCharacterController angular damping. */
    GetAngularDamping(): number;
    /** Set KinematicCharacterController step height. */
    SetStepHeight(stepHeight: number): void;
    /** Return KinematicCharacterController step height. */
    GetStepHeight(): number;
    /** Set KinematicCharacterController maximum jump height. */
    SetMaxJumpHeight(maxJumpHeight: number): void;
    /** Return KinematicCharacterController maximum jump height. */
    GetMaxJumpHeight(): number;
    /** Set KinematicCharacterController fall speed. */
    SetFallSpeed(fallSpeed: number): void;
    /** Return KinematicCharacterController fall speed. */
    GetFallSpeed(): number;
    /** Set KinematicCharacterController jump speed. */
    SetJumpSpeed(jumpSpeed: number): void;
    /** Return KinematicCharacterController jump speed. */
    GetJumpSpeed(): number;
    /** Set KinematicCharacterController maximum slope. */
    SetMaxSlope(maxSlope: number): void;
    /** Return KinematicCharacterController maximum slope. */
    GetMaxSlope(): number;
    /** Set KinematicCharacterController walk direction. */
    SetWalkDirection(walkDir: ApiMath.Vector3): void;
    /** On ground on KinematicCharacterController. */
    OnGround(): boolean;
    /** 向刚体施加冲量。 */
    ApplyImpulse(impulse: ApiMath.Vector3): void;
    /** Can jump on KinematicCharacterController. */
    CanJump(): boolean;
    /** 设置当前的角速度。 */
    SetAngularVelocity(velocity: ApiMath.Vector3): void;
    /** 读取当前的角速度。 */
    GetAngularVelocity(): ApiMath.Vector3;
    /** 设置刚体的线速度。 */
    SetLinearVelocity(velocity: ApiMath.Vector3): void;
    /** 读取刚体当前的线速度。 */
    GetLinearVelocity(): ApiMath.Vector3;
    /** Warp on KinematicCharacterController using position. */
    Warp(position: ApiMath.Vector3): void;
    /** 创建使用默认参数的 KinematicCharacterController。 */
    static new(): KinematicCharacterController;
    /** Jump on KinematicCharacterController. */
    Jump(...args: []): void;
    /** 使角色沿指定方向或按指定速度起跳。 */
    Jump(...args: [jump: ApiMath.Vector3]): void;
}
/** 以 KinematicCharacterControllerInstance 访问 KinematicCharacterController 的属性和实例方法。 */
export type KinematicCharacterController = KinematicCharacterControllerInstance;
/** 创建使用默认参数的 KinematicCharacterController。 */
export declare function KinematicCharacterController(): KinematicCharacterController;
/**
 * Local fog volume，继承自 Component。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class LocalFogVolumeInstance {
    private constructor();
    /** The LocalFogVolume albedo. */
    get albedo(): ApiMath.Color;
    /** Set the LocalFogVolume albedo. */
    set albedo(value: ApiMath.Color);
    /** The LocalFogVolume emissive. */
    get emissive(): ApiMath.Color;
    /** Set the LocalFogVolume emissive. */
    set emissive(value: ApiMath.Color);
    /** The LocalFogVolume radial extinction. */
    get radialExtinction(): number;
    /** Set the LocalFogVolume radial extinction. */
    set radialExtinction(value: number);
    /** The LocalFogVolume height extinction. */
    get heightExtinction(): number;
    /** Set the LocalFogVolume height extinction. */
    set heightExtinction(value: number);
    /** The LocalFogVolume height falloff. */
    get heightFalloff(): number;
    /** Set the LocalFogVolume height falloff. */
    set heightFalloff(value: number);
    /** The LocalFogVolume radial falloff. */
    get radialFalloff(): number;
    /** Set the LocalFogVolume radial falloff. */
    set radialFalloff(value: number);
    /** The LocalFogVolume phase G. */
    get phaseG(): number;
    /** Set the LocalFogVolume phase G. */
    set phaseG(value: number);
    /** The LocalFogVolume maximum draw distance. */
    get maxDrawDistance(): number;
    /** Set the LocalFogVolume maximum draw distance. */
    set maxDrawDistance(value: number);
    /** Set LocalFogVolume albedo. */
    SetAlbedo(albedo: ApiMath.Color): void;
    /** Return LocalFogVolume albedo. */
    GetAlbedo(): ApiMath.Color;
    /** Set LocalFogVolume emissive. */
    SetEmissive(emissive: ApiMath.Color): void;
    /** Return LocalFogVolume emissive. */
    GetEmissive(): ApiMath.Color;
    /** Set LocalFogVolume radial extinction. */
    SetRadialExtinction(extinction: number): void;
    /** Return LocalFogVolume radial extinction. */
    GetRadialExtinction(): number;
    /** Set LocalFogVolume height extinction. */
    SetHeightExtinction(extinction: number): void;
    /** Return LocalFogVolume height extinction. */
    GetHeightExtinction(): number;
    /** Set LocalFogVolume height falloff. */
    SetHeightFalloff(falloff: number): void;
    /** Return LocalFogVolume height falloff. */
    GetHeightFalloff(): number;
    /** Set LocalFogVolume radial falloff. */
    SetRadialFalloff(falloff: number): void;
    /** Return LocalFogVolume radial falloff. */
    GetRadialFalloff(): number;
    /** Set LocalFogVolume phase G. */
    SetPhaseG(phaseG: number): void;
    /** Return LocalFogVolume phase G. */
    GetPhaseG(): number;
    /** Set LocalFogVolume maximum draw distance. */
    SetMaxDrawDistance(distance: number): void;
    /** Return LocalFogVolume maximum draw distance. */
    GetMaxDrawDistance(): number;
}
/** 以 LocalFogVolumeInstance 访问 LocalFogVolume 的属性和实例方法。 */
export type LocalFogVolume = LocalFogVolumeInstance;
/**
 * Logic component，继承自 Component。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class LogicComponentInstance {
    private constructor();
}
/** 以 LogicComponentInstance 访问 LogicComponent 的属性和实例方法。 */
export type LogicComponent = LogicComponentInstance;
/**
 * Lua script instance，继承自 Component。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class LuaScriptInstanceInstance {
    private constructor();
    /** The LuaScriptInstance script object type. */
    get scriptObjectType(): string;
    /** Set the LuaScriptInstance script object type. */
    set scriptObjectType(value: string);
    /** Create LuaScriptInstance object. */
    CreateObject(scriptObjectType: string): boolean;
    /** Set LuaScriptInstance script object type. */
    SetScriptObjectType(scriptObjectType: string): void;
    /** Unsubscribe LuaScriptInstance from event. */
    UnsubscribeFromEvent(eventName: string): void;
    /** 取消当前接收者的全部事件订阅。 */
    UnsubscribeFromAllEvents(): void;
    /** 保留指定事件的订阅并取消其余订阅。 */
    UnsubscribeFromAllEventsExcept(exceptionNames: ReadonlyArray<string>): void;
    /** Check for subscribed to event on LuaScriptInstance. */
    HasSubscribedToEvent(eventName: string): boolean;
    /** Return LuaScriptInstance script object type. */
    GetScriptObjectType(): string;
}
/** 以 LuaScriptInstanceInstance 访问 LuaScriptInstance 的属性和实例方法。 */
export type LuaScriptInstance = LuaScriptInstanceInstance;
/**
 * Merged static model，继承自 StaticModel。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class MergedStaticModelInstance {
    private constructor();
    /** The MergedStaticModel number of sources. */
    get numSources(): number;
    /** Return MergedStaticModel number of sources. */
    GetNumSources(): number;
    /** Return MergedStaticModel source. */
    GetSource(index: number): StaticModel;
}
/** 以 MergedStaticModelInstance 访问 MergedStaticModel 的属性和实例方法。 */
export type MergedStaticModel = MergedStaticModelInstance;
/**
 * Nav area，继承自 Component。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class NavAreaInstance {
    private constructor();
    /** The NavArea area ID. */
    get areaID(): number;
    /** Set the NavArea area ID. */
    set areaID(value: number);
    /** The NavArea bounding box. */
    get boundingBox(): ApiMath.BoundingBox;
    /** Set the NavArea bounding box. */
    set boundingBox(value: ApiMath.BoundingBox);
    /** The NavArea world bounding box. */
    get worldBoundingBox(): ApiMath.BoundingBox;
    /** Return NavArea area ID. */
    GetAreaID(): number;
    /** Set NavArea area ID. */
    SetAreaID(param0: number): void;
    /** Return NavArea bounding box. */
    GetBoundingBox(): ApiMath.BoundingBox;
    /** Set NavArea bounding box. */
    SetBoundingBox(bnds: ApiMath.BoundingBox): void;
    /** Return NavArea world bounding box. */
    GetWorldBoundingBox(): ApiMath.BoundingBox;
}
/** 以 NavAreaInstance 访问 NavArea 的属性和实例方法。 */
export type NavArea = NavAreaInstance;
/**
 * Navigable，继承自 Component。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class NavigableInstance {
    private constructor();
    /** 是否递归处理子级。 */
    get recursive(): boolean;
    /** Enable or disable recursive for Navigable. */
    set recursive(value: boolean);
    /** Set Navigable recursive. */
    SetRecursive(enable: boolean): void;
    /** 判断是否递归处理子级。 */
    IsRecursive(): boolean;
}
/** 以 NavigableInstance 访问 Navigable 的属性和实例方法。 */
export type Navigable = NavigableInstance;
/**
 * Navigation mesh，继承自 Component。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class NavigationMeshInstance {
    private constructor();
    /** The NavigationMesh tile size. */
    get tileSize(): number;
    /** Set the NavigationMesh tile size. */
    set tileSize(value: number);
    /** The NavigationMesh cell size. */
    get cellSize(): number;
    /** Set the NavigationMesh cell size. */
    set cellSize(value: number);
    /** The NavigationMesh cell height. */
    get cellHeight(): number;
    /** Set the NavigationMesh cell height. */
    set cellHeight(value: number);
    /** The NavigationMesh agent height. */
    get agentHeight(): number;
    /** Set the NavigationMesh agent height. */
    set agentHeight(value: number);
    /** The NavigationMesh agent radius. */
    get agentRadius(): number;
    /** Set the NavigationMesh agent radius. */
    set agentRadius(value: number);
    /** The NavigationMesh agent maximum climb. */
    get agentMaxClimb(): number;
    /** Set the NavigationMesh agent maximum climb. */
    set agentMaxClimb(value: number);
    /** The NavigationMesh agent maximum slope. */
    get agentMaxSlope(): number;
    /** Set the NavigationMesh agent maximum slope. */
    set agentMaxSlope(value: number);
    /** The NavigationMesh region minimum size. */
    get regionMinSize(): number;
    /** Set the NavigationMesh region minimum size. */
    set regionMinSize(value: number);
    /** The NavigationMesh region merge size. */
    get regionMergeSize(): number;
    /** Set the NavigationMesh region merge size. */
    set regionMergeSize(value: number);
    /** The NavigationMesh edge maximum length. */
    get edgeMaxLength(): number;
    /** Set the NavigationMesh edge maximum length. */
    set edgeMaxLength(value: number);
    /** The NavigationMesh edge maximum error. */
    get edgeMaxError(): number;
    /** Set the NavigationMesh edge maximum error. */
    set edgeMaxError(value: number);
    /** The NavigationMesh detail sample distance. */
    get detailSampleDistance(): number;
    /** Set the NavigationMesh detail sample distance. */
    set detailSampleDistance(value: number);
    /** The NavigationMesh detail sample maximum error. */
    get detailSampleMaxError(): number;
    /** Set the NavigationMesh detail sample maximum error. */
    set detailSampleMaxError(value: number);
    /** The NavigationMesh padding. */
    get padding(): ApiMath.Vector3;
    /** Set the NavigationMesh padding. */
    set padding(value: ApiMath.Vector3);
    /** The NavigationMesh partition type. */
    get partitionType(): number;
    /** Set the NavigationMesh partition type. */
    set partitionType(value: number);
    /** Whether draw off mesh connections is enabled for NavigationMesh. */
    get drawOffMeshConnections(): boolean;
    /** Enable or disable draw off mesh connections for NavigationMesh. */
    set drawOffMeshConnections(value: boolean);
    /** Whether draw nav areas is enabled for NavigationMesh. */
    get drawNavAreas(): boolean;
    /** Enable or disable draw nav areas for NavigationMesh. */
    set drawNavAreas(value: boolean);
    /** 是否已完成初始化。 */
    get initialized(): boolean;
    /** The NavigationMesh bounding box. */
    get boundingBox(): ApiMath.BoundingBox;
    /** The NavigationMesh world bounding box. */
    get worldBoundingBox(): ApiMath.BoundingBox;
    /** The NavigationMesh number of tiles. */
    get numTiles(): ApiMath.IntVector2;
    /** Set NavigationMesh tile size. */
    SetTileSize(size: number): void;
    /** Set NavigationMesh cell size. */
    SetCellSize(size: number): void;
    /** Set NavigationMesh cell height. */
    SetCellHeight(height: number): void;
    /** Set NavigationMesh agent height. */
    SetAgentHeight(height: number): void;
    /** Set NavigationMesh agent radius. */
    SetAgentRadius(radius: number): void;
    /** Set NavigationMesh agent maximum climb. */
    SetAgentMaxClimb(maxClimb: number): void;
    /** Set NavigationMesh agent maximum slope. */
    SetAgentMaxSlope(maxSlope: number): void;
    /** Set NavigationMesh region minimum size. */
    SetRegionMinSize(size: number): void;
    /** Set NavigationMesh region merge size. */
    SetRegionMergeSize(size: number): void;
    /** Set NavigationMesh edge maximum length. */
    SetEdgeMaxLength(length: number): void;
    /** Set NavigationMesh edge maximum error. */
    SetEdgeMaxError(error: number): void;
    /** Set NavigationMesh detail sample distance. */
    SetDetailSampleDistance(distance: number): void;
    /** Set NavigationMesh detail sample maximum error. */
    SetDetailSampleMaxError(error: number): void;
    /** Set NavigationMesh padding. */
    SetPadding(padding: ApiMath.Vector3): void;
    /** Set NavigationMesh area cost. */
    SetAreaCost(areaID: number, cost: number): void;
    /** Allocate on NavigationMesh using boundingBox, maxTiles. */
    Allocate(boundingBox: ApiMath.BoundingBox, maxTiles: number): boolean;
    /** Build on NavigationMesh. */
    Build(): boolean;
    /** Return NavigationMesh tile data. */
    GetTileData(tile: ApiMath.IntVector2): ApiResources.VectorBuffer;
    /** Add NavigationMesh tile. */
    AddTile(tileData: ApiResources.VectorBuffer): boolean;
    /** Remove NavigationMesh tile. */
    RemoveTile(tile: ApiMath.IntVector2): void;
    /** Remove NavigationMesh all tiles. */
    RemoveAllTiles(): void;
    /** Check for tile on NavigationMesh. */
    HasTile(tile: ApiMath.IntVector2): boolean;
    /** Return NavigationMesh tile boudning box. */
    GetTileBoudningBox(tile: ApiMath.IntVector2): ApiMath.BoundingBox;
    /** Return NavigationMesh tile index. */
    GetTileIndex(position: ApiMath.Vector3): ApiMath.IntVector2;
    /** Set NavigationMesh partition type. */
    SetPartitionType(aType: number): void;
    /** Set NavigationMesh draw off mesh connections. */
    SetDrawOffMeshConnections(enable: boolean): void;
    /** Set NavigationMesh draw nav areas. */
    SetDrawNavAreas(enable: boolean): void;
    /** Return NavigationMesh random point. */
    GetRandomPoint(): ApiMath.Vector3;
    /** 将当前对象的调试几何图形提交给调试渲染器。 */
    DrawDebugGeometry(depthTest: boolean): void;
    /** Return NavigationMesh tile size. */
    GetTileSize(): number;
    /** Return NavigationMesh cell size. */
    GetCellSize(): number;
    /** Return NavigationMesh cell height. */
    GetCellHeight(): number;
    /** Return NavigationMesh agent height. */
    GetAgentHeight(): number;
    /** Return NavigationMesh agent radius. */
    GetAgentRadius(): number;
    /** Return NavigationMesh agent maximum climb. */
    GetAgentMaxClimb(): number;
    /** Return NavigationMesh agent maximum slope. */
    GetAgentMaxSlope(): number;
    /** Return NavigationMesh region minimum size. */
    GetRegionMinSize(): number;
    /** Return NavigationMesh region merge size. */
    GetRegionMergeSize(): number;
    /** Return NavigationMesh edge maximum length. */
    GetEdgeMaxLength(): number;
    /** Return NavigationMesh edge maximum error. */
    GetEdgeMaxError(): number;
    /** Return NavigationMesh detail sample distance. */
    GetDetailSampleDistance(): number;
    /** Return NavigationMesh detail sample maximum error. */
    GetDetailSampleMaxError(): number;
    /** Return NavigationMesh padding. */
    GetPadding(): ApiMath.Vector3;
    /** Return NavigationMesh area cost. */
    GetAreaCost(areaID: number): number;
    /** 判断是否已完成初始化。 */
    IsInitialized(): boolean;
    /** Return NavigationMesh bounding box. */
    GetBoundingBox(): ApiMath.BoundingBox;
    /** Return NavigationMesh world bounding box. */
    GetWorldBoundingBox(): ApiMath.BoundingBox;
    /** Return NavigationMesh number of tiles. */
    GetNumTiles(): ApiMath.IntVector2;
    /** Return NavigationMesh partition type. */
    GetPartitionType(): number;
    /** Return NavigationMesh draw off mesh connections. */
    GetDrawOffMeshConnections(): boolean;
    /** Return NavigationMesh draw nav areas. */
    GetDrawNavAreas(): boolean;
    /** Build NavigationMesh by bounding box. */
    BuildByBoundingBox(boundingBox: ApiMath.BoundingBox): boolean;
    /** Build NavigationMesh by integer vector2. */
    BuildByIntVector2(from: ApiMath.IntVector2, to: ApiMath.IntVector2): boolean;
    /** Find NavigationMesh nearest point. */
    FindNearestPoint(...args: [point: ApiMath.Vector3]): ApiMath.Vector3;
    /** Find NavigationMesh nearest point. */
    FindNearestPoint(...args: [point: ApiMath.Vector3, extents: ApiMath.Vector3]): ApiMath.Vector3;
    /** Move NavigationMesh along surface. */
    MoveAlongSurface(...args: [start: ApiMath.Vector3, end_: ApiMath.Vector3]): ApiMath.Vector3;
    /** Move NavigationMesh along surface. */
    MoveAlongSurface(...args: [start: ApiMath.Vector3, end_: ApiMath.Vector3, extents: ApiMath.Vector3]): ApiMath.Vector3;
    /** Move NavigationMesh along surface. */
    MoveAlongSurface(...args: [
        start: ApiMath.Vector3,
        end_: ApiMath.Vector3,
        extents: ApiMath.Vector3,
        maxVisited: number
    ]): ApiMath.Vector3;
    /** Find NavigationMesh path. */
    FindPath(...args: [start: ApiMath.Vector3, end_: ApiMath.Vector3]): ReadonlyArray<ApiMath.Vector3>;
    /** Find NavigationMesh path. */
    FindPath(...args: [start: ApiMath.Vector3, end_: ApiMath.Vector3, extents: ApiMath.Vector3]): ReadonlyArray<ApiMath.Vector3>;
    /** Return NavigationMesh random point in circle. */
    GetRandomPointInCircle(...args: [center: ApiMath.Vector3, radius: number]): ApiMath.Vector3;
    /** Return NavigationMesh random point in circle. */
    GetRandomPointInCircle(...args: [center: ApiMath.Vector3, radius: number, extents: ApiMath.Vector3]): ApiMath.Vector3;
    /** Return NavigationMesh distance to wall. */
    GetDistanceToWall(...args: [point: ApiMath.Vector3, radius: number]): number;
    /** Return NavigationMesh distance to wall. */
    GetDistanceToWall(...args: [point: ApiMath.Vector3, radius: number, extents: ApiMath.Vector3]): number;
    /** 沿射线查询命中的对象。 */
    Raycast(...args: [start: ApiMath.Vector3, end_: ApiMath.Vector3]): ApiMath.Vector3;
    /** 沿射线查询命中的对象。 */
    Raycast(...args: [start: ApiMath.Vector3, end_: ApiMath.Vector3, extents: ApiMath.Vector3]): ApiMath.Vector3;
}
/** 以 NavigationMeshInstance 访问 NavigationMesh 的属性和实例方法。 */
export type NavigationMesh = NavigationMeshInstance;
/**
 * Network priority，继承自 Component。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class NetworkPriorityInstance {
    private constructor();
    /** The NetworkPriority base priority. */
    get basePriority(): number;
    /** Set the NetworkPriority base priority. */
    set basePriority(value: number);
    /** The NetworkPriority distance factor. */
    get distanceFactor(): number;
    /** Set the NetworkPriority distance factor. */
    set distanceFactor(value: number);
    /** The NetworkPriority minimum priority. */
    get minPriority(): number;
    /** Set the NetworkPriority minimum priority. */
    set minPriority(value: number);
    /** Whether always update owner is enabled for NetworkPriority. */
    get alwaysUpdateOwner(): boolean;
    /** Enable or disable always update owner for NetworkPriority. */
    set alwaysUpdateOwner(value: boolean);
    /** Set NetworkPriority base priority. */
    SetBasePriority(priority: number): void;
    /** Set NetworkPriority distance factor. */
    SetDistanceFactor(factor: number): void;
    /** Set NetworkPriority minimum priority. */
    SetMinPriority(priority: number): void;
    /** Set NetworkPriority always update owner. */
    SetAlwaysUpdateOwner(enable: boolean): void;
    /** Return NetworkPriority base priority. */
    GetBasePriority(): number;
    /** Return NetworkPriority distance factor. */
    GetDistanceFactor(): number;
    /** Return NetworkPriority minimum priority. */
    GetMinPriority(): number;
    /** Return NetworkPriority always update owner. */
    GetAlwaysUpdateOwner(): boolean;
    /** Check NetworkPriority update. */
    CheckUpdate(distance: number, accumulator: number): boolean;
}
/** 以 NetworkPriorityInstance 访问 NetworkPriority 的属性和实例方法。 */
export type NetworkPriority = NetworkPriorityInstance;
/**
 * Obstacle，继承自 Component。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class ObstacleInstance {
    private constructor();
    /** 半径。 */
    get radius(): number;
    /** 设置半径。 */
    set radius(value: number);
    /** 高度。 */
    get height(): number;
    /** 设置高度。 */
    set height(value: number);
    /** 将当前对象的调试几何图形提交给调试渲染器。 */
    DrawDebugGeometry(depthTest: boolean): void;
    /** Set Obstacle radius. */
    SetRadius(radius: number): void;
    /** Set Obstacle height. */
    SetHeight(height: number): void;
    /** Return Obstacle radius. */
    GetRadius(): number;
    /** 返回垂直方向的尺寸。 */
    GetHeight(): number;
}
/** 以 ObstacleInstance 访问 Obstacle 的属性和实例方法。 */
export type Obstacle = ObstacleInstance;
/**
 * Off mesh connection，继承自 Component。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class OffMeshConnectionInstance {
    private constructor();
    /** The OffMeshConnection end point. */
    get endPoint(): Node;
    /** Set the OffMeshConnection end point. */
    set endPoint(value: Node);
    /** 半径。 */
    get radius(): number;
    /** 设置半径。 */
    set radius(value: number);
    /** Whether bidirectional is enabled for OffMeshConnection. */
    get bidirectional(): boolean;
    /** Enable or disable bidirectional for OffMeshConnection. */
    set bidirectional(value: boolean);
    /** The OffMeshConnection mask. */
    get mask(): number;
    /** Set the OffMeshConnection mask. */
    set mask(value: number);
    /** The OffMeshConnection area ID. */
    get areaID(): number;
    /** Set the OffMeshConnection area ID. */
    set areaID(value: number);
    /** Set OffMeshConnection end point. */
    SetEndPoint(node: Node): void;
    /** Set OffMeshConnection radius. */
    SetRadius(radius: number): void;
    /** Set OffMeshConnection bidirectional. */
    SetBidirectional(enabled: boolean): void;
    /** Set OffMeshConnection mask. */
    SetMask(newMask: number): void;
    /** Set OffMeshConnection area ID. */
    SetAreaID(newAreaID: number): void;
    /** Return OffMeshConnection end point. */
    GetEndPoint(): Node;
    /** Return OffMeshConnection radius. */
    GetRadius(): number;
    /** Check whether OffMeshConnection is bidirectional. */
    IsBidirectional(): boolean;
    /** Return OffMeshConnection mask. */
    GetMask(): number;
    /** Return OffMeshConnection area ID. */
    GetAreaID(): number;
}
/** 以 OffMeshConnectionInstance 访问 OffMeshConnection 的属性和实例方法。 */
export type OffMeshConnection = OffMeshConnectionInstance;
/**
 * Paintable，继承自 Component。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class PaintableInstance {
    private constructor();
    /** The Paintable paint resolution. */
    get paintResolution(): number;
    /** Set the Paintable paint resolution. */
    set paintResolution(value: number);
    /** The Paintable target drawable. */
    get targetDrawable(): Drawable;
    /** Set Paintable paint resolution. */
    SetPaintResolution(resolution: number): void;
    /** Return Paintable paint resolution. */
    GetPaintResolution(): number;
    /** Return Paintable target drawable. */
    GetTargetDrawable(): Drawable;
    /** Return Paintable paint map. */
    GetPaintMap(...options: [paintSurfaceIndex?: number]): ApiResources.Texture2DArray;
    /** Raycast UV on Paintable using worldRay, maxDistance. */
    RaycastUV(worldRay: ApiMath.Ray, ...options: [maxDistance?: number]): PaintRaycastHit;
    /** Paint at UV on Paintable using paintSurfaceIndex, uv, brush. */
    PaintAtUV(paintSurfaceIndex: number, uv: ApiMath.Vector2, brush: PaintBrush): boolean;
    /** Paint at ray on Paintable using worldRay, brush, maxDistance. */
    PaintAtRay(worldRay: ApiMath.Ray, brush: PaintBrush, ...options: [maxDistance?: number]): boolean;
    /** Clear Paintable paint. */
    ClearPaint(...options: [paintSurfaceIndex?: number]): boolean;
    /** Commit Paintable dirty paint maps. */
    CommitDirtyPaintMaps(): boolean;
}
/** 以 PaintableInstance 访问 Paintable 的属性和实例方法。 */
export type Paintable = PaintableInstance;
/**
 * Particle emitter，继承自 BillboardSet。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class ParticleEmitterInstance {
    private constructor();
    /** The ParticleEmitter effect. */
    get effect(): ApiResources.ParticleEffect;
    /** Set the ParticleEmitter effect. */
    set effect(value: ApiResources.ParticleEffect);
    /** The ParticleEmitter number of particles. */
    get numParticles(): number;
    /** Set the ParticleEmitter number of particles. */
    set numParticles(value: number);
    /** 是否正在发射粒子。 */
    get emitting(): boolean;
    /** Enable or disable emitting for ParticleEmitter. */
    set emitting(value: boolean);
    /** Whether serialize particles is enabled for ParticleEmitter. */
    get serializeParticles(): boolean;
    /** Enable or disable serialize particles for ParticleEmitter. */
    set serializeParticles(value: boolean);
    /** The ParticleEmitter auto remove mode. */
    get autoRemoveMode(): number;
    /** Set the ParticleEmitter auto remove mode. */
    set autoRemoveMode(value: number);
    /** Set ParticleEmitter effect. */
    SetEffect(effect: ApiResources.ParticleEffect): void;
    /** Set ParticleEmitter number of particles. */
    SetNumParticles(num: number): void;
    /** Set ParticleEmitter emitting. */
    SetEmitting(enable: boolean): void;
    /** Set ParticleEmitter serialize particles. */
    SetSerializeParticles(enable: boolean): void;
    /** Set ParticleEmitter auto remove mode. */
    SetAutoRemoveMode(mode: number): void;
    /** Reset ParticleEmitter emission timer. */
    ResetEmissionTimer(): void;
    /** Remove ParticleEmitter all particles. */
    RemoveAllParticles(): void;
    /** Reset on ParticleEmitter. */
    Reset(): void;
    /** Apply ParticleEmitter effect. */
    ApplyEffect(): void;
    /** Return ParticleEmitter effect. */
    GetEffect(): ApiResources.ParticleEffect;
    /** Return ParticleEmitter number of particles. */
    GetNumParticles(): number;
    /** 判断是否正在发射粒子。 */
    IsEmitting(): boolean;
    /** Return ParticleEmitter serialize particles. */
    GetSerializeParticles(): boolean;
    /** Return ParticleEmitter auto remove mode. */
    GetAutoRemoveMode(): number;
}
/** 以 ParticleEmitterInstance 访问 ParticleEmitter 的属性和实例方法。 */
export type ParticleEmitter = ParticleEmitterInstance;
/**
 * Particle emitter2D，继承自 Drawable2D。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class ParticleEmitter2DInstance {
    private constructor();
    /** The ParticleEmitter2D effect. */
    get effect(): ApiResources.ParticleEffect2D;
    /** Set the ParticleEmitter2D effect. */
    set effect(value: ApiResources.ParticleEffect2D);
    /** The ParticleEmitter2D sprite. */
    get sprite(): ApiResources.Sprite2D;
    /** Set the ParticleEmitter2D sprite. */
    set sprite(value: ApiResources.Sprite2D);
    /** The ParticleEmitter2D blend mode. */
    get blendMode(): number;
    /** Set the ParticleEmitter2D blend mode. */
    set blendMode(value: number);
    /** 是否正在发射粒子。 */
    get emitting(): boolean;
    /** Enable or disable emitting for ParticleEmitter2D. */
    set emitting(value: boolean);
    /** Set ParticleEmitter2D effect. */
    SetEffect(effect: ApiResources.ParticleEffect2D): void;
    /** Set ParticleEmitter2D sprite. */
    SetSprite(sprite: ApiResources.Sprite2D): void;
    /** Set ParticleEmitter2D blend mode. */
    SetBlendMode(blendMode: number): void;
    /** Set ParticleEmitter2D emitting. */
    SetEmitting(emitting: boolean): void;
    /** Return ParticleEmitter2D effect. */
    GetEffect(): ApiResources.ParticleEffect2D;
    /** Return ParticleEmitter2D sprite. */
    GetSprite(): ApiResources.Sprite2D;
    /** Return ParticleEmitter2D blend mode. */
    GetBlendMode(): number;
    /** 判断是否正在发射粒子。 */
    IsEmitting(): boolean;
}
/** 以 ParticleEmitter2DInstance 访问 ParticleEmitter2D 的属性和实例方法。 */
export type ParticleEmitter2D = ParticleEmitter2DInstance;
/**
 * Physics world2D，继承自 Component。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class PhysicsWorld2DInstance {
    private constructor();
    /** 是否参与更新。 */
    get updateEnabled(): boolean;
    /** Enable or disable update for PhysicsWorld2D. */
    set updateEnabled(value: boolean);
    /** Whether draw shape is enabled for PhysicsWorld2D. */
    get drawShape(): boolean;
    /** Enable or disable draw shape for PhysicsWorld2D. */
    set drawShape(value: boolean);
    /** Whether draw joint is enabled for PhysicsWorld2D. */
    get drawJoint(): boolean;
    /** Enable or disable draw joint for PhysicsWorld2D. */
    set drawJoint(value: boolean);
    /** Whether draw aabb is enabled for PhysicsWorld2D. */
    get drawAabb(): boolean;
    /** Enable or disable draw aabb for PhysicsWorld2D. */
    set drawAabb(value: boolean);
    /** Whether draw pair is enabled for PhysicsWorld2D. */
    get drawPair(): boolean;
    /** Enable or disable draw pair for PhysicsWorld2D. */
    set drawPair(value: boolean);
    /** Whether draw center of mass is enabled for PhysicsWorld2D. */
    get drawCenterOfMass(): boolean;
    /** Enable or disable draw center of mass for PhysicsWorld2D. */
    set drawCenterOfMass(value: boolean);
    /** 是否允许休眠。 */
    get allowSleeping(): boolean;
    /** Enable or disable allow sleeping for PhysicsWorld2D. */
    set allowSleeping(value: boolean);
    /** Whether warm starting is enabled for PhysicsWorld2D. */
    get warmStarting(): boolean;
    /** Enable or disable warm starting for PhysicsWorld2D. */
    set warmStarting(value: boolean);
    /** Whether continuous physics is enabled for PhysicsWorld2D. */
    get continuousPhysics(): boolean;
    /** Enable or disable continuous physics for PhysicsWorld2D. */
    set continuousPhysics(value: boolean);
    /** Whether sub stepping is enabled for PhysicsWorld2D. */
    get subStepping(): boolean;
    /** Enable or disable sub stepping for PhysicsWorld2D. */
    set subStepping(value: boolean);
    /** Whether auto clear forces is enabled for PhysicsWorld2D. */
    get autoClearForces(): boolean;
    /** Enable or disable auto clear forces for PhysicsWorld2D. */
    set autoClearForces(value: boolean);
    /** 重力加速度。 */
    get gravity(): ApiMath.Vector2;
    /** 设置重力加速度。 */
    set gravity(value: ApiMath.Vector2);
    /** The PhysicsWorld2D velocity iterations. */
    get velocityIterations(): number;
    /** Set the PhysicsWorld2D velocity iterations. */
    set velocityIterations(value: number);
    /** The PhysicsWorld2D position iterations. */
    get positionIterations(): number;
    /** Set the PhysicsWorld2D position iterations. */
    set positionIterations(value: number);
    /** 将当前对象的调试几何图形提交给调试渲染器。 */
    DrawDebugGeometry(): void;
    /** Set PhysicsWorld2D update enabled. */
    SetUpdateEnabled(enable: boolean): void;
    /** Set PhysicsWorld2D draw shape. */
    SetDrawShape(drawShape: boolean): void;
    /** Set PhysicsWorld2D draw joint. */
    SetDrawJoint(drawJoint: boolean): void;
    /** Set PhysicsWorld2D draw aabb. */
    SetDrawAabb(drawAabb: boolean): void;
    /** Set PhysicsWorld2D draw pair. */
    SetDrawPair(drawPair: boolean): void;
    /** Set PhysicsWorld2D draw center of mass. */
    SetDrawCenterOfMass(drawCenterOfMass: boolean): void;
    /** Set PhysicsWorld2D allow sleeping. */
    SetAllowSleeping(enable: boolean): void;
    /** Set PhysicsWorld2D warm starting. */
    SetWarmStarting(enable: boolean): void;
    /** Set PhysicsWorld2D continuous physics. */
    SetContinuousPhysics(enable: boolean): void;
    /** Set PhysicsWorld2D sub stepping. */
    SetSubStepping(enable: boolean): void;
    /** 设置物理模拟的重力加速度。 */
    SetGravity(gravity: ApiMath.Vector2): void;
    /** Set PhysicsWorld2D auto clear forces. */
    SetAutoClearForces(enable: boolean): void;
    /** Set PhysicsWorld2D velocity iterations. */
    SetVelocityIterations(velocityIterations: number): void;
    /** Set PhysicsWorld2D position iterations. */
    SetPositionIterations(positionIterations: number): void;
    /** 沿射线查询命中的对象。 */
    Raycast(startPoint: ApiMath.Vector2, endPoint: ApiMath.Vector2, ...options: [collisionMask?: number]): ReadonlyArray<PhysicsRaycastResult2D>;
    /** 沿射线查找最近的命中对象。 */
    RaycastSingle(startPoint: ApiMath.Vector2, endPoint: ApiMath.Vector2, ...options: [collisionMask?: number]): PhysicsRaycastResult2D;
    /** Return PhysicsWorld2D rigid body. */
    GetRigidBody(point: ApiMath.Vector2, ...options: [collisionMask?: number]): RigidBody2D;
    /** Return PhysicsWorld2D rigid bodies. */
    GetRigidBodies(aabb: ApiMath.Rect, ...options: [collisionMask?: number]): ReadonlyArray<RigidBody2D>;
    /** 判断是否参与更新。 */
    IsUpdateEnabled(): boolean;
    /** Return PhysicsWorld2D draw shape. */
    GetDrawShape(): boolean;
    /** Return PhysicsWorld2D draw joint. */
    GetDrawJoint(): boolean;
    /** Return PhysicsWorld2D draw aabb. */
    GetDrawAabb(): boolean;
    /** Return PhysicsWorld2D draw pair. */
    GetDrawPair(): boolean;
    /** Return PhysicsWorld2D draw center of mass. */
    GetDrawCenterOfMass(): boolean;
    /** Return PhysicsWorld2D allow sleeping. */
    GetAllowSleeping(): boolean;
    /** Return PhysicsWorld2D warm starting. */
    GetWarmStarting(): boolean;
    /** Return PhysicsWorld2D continuous physics. */
    GetContinuousPhysics(): boolean;
    /** Return PhysicsWorld2D sub stepping. */
    GetSubStepping(): boolean;
    /** Return PhysicsWorld2D auto clear forces. */
    GetAutoClearForces(): boolean;
    /** 读取物理模拟的重力加速度。 */
    GetGravity(): ApiMath.Vector2;
    /** Return PhysicsWorld2D velocity iterations. */
    GetVelocityIterations(): number;
    /** Return PhysicsWorld2D position iterations. */
    GetPositionIterations(): number;
    /** Return PhysicsWorld2D rigid body by screen X. */
    GetRigidBodyByScreenX(screenX: number, screenY: number, ...options: [collisionMask?: number]): RigidBody2D;
}
/** 以 PhysicsWorld2DInstance 访问 PhysicsWorld2D 的属性和实例方法。 */
export type PhysicsWorld2D = PhysicsWorld2DInstance;
/**
 * Plane water surface，继承自 WaterSurface。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class PlaneWaterSurfaceInstance {
    private constructor();
    /** Set PlaneWaterSurface height. */
    SetHeight(height: number): void;
    /** 返回垂直方向的尺寸。 */
    GetHeight(): number;
}
/** 以 PlaneWaterSurfaceInstance 访问 PlaneWaterSurface 的属性和实例方法。 */
export type PlaneWaterSurface = PlaneWaterSurfaceInstance;
/**
 * Prefab reference，继承自 Component。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class PrefabReferenceInstance {
    private constructor();
    /** Loaded prefab resource; change the reference with SetPrefab. */
    get prefab(): ApiResources.PrefabResource;
    /** Assigned resource name (path or uuid:// reference); change it with SetPrefab. */
    get prefabPath(): string;
    /** Temporary instance root; query again after replacing or clearing the prefab. */
    get instanceNode(): Node;
    /**
     * Load and instantiate a prefab by ResourceCache name (relative resource path or uuid:// reference).
     * An empty name clears the reference and instance. A failed load clears both but preserves the requested name.
     * Setting the same name again has no effect, including after a failed load.
     */
    SetPrefab(resourceName: string): void;
    /** 返回已加载的预制资源。 */
    GetPrefab(): ApiResources.PrefabResource;
    /** Return the assigned resource name (path or uuid:// reference), including a name that failed to load. */
    GetPrefabPath(): string;
    /** 返回预制资源的临时实例根节点，重新实例化后需再次查询。 */
    GetInstanceNode(): Node;
    /** Make the instance persistent and remove this component. Nested prefab references remain linked. */
    Inline(): void;
}
/** 以 PrefabReferenceInstance 访问 PrefabReference 的属性和实例方法。 */
export type PrefabReference = PrefabReferenceInstance;
/**
 * Procedural sky，继承自 Component。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class ProceduralSkyInstance {
    private constructor();
    /** The ProceduralSky sky top color. */
    get skyTopColor(): ApiMath.Color;
    /** Set the ProceduralSky sky top color. */
    set skyTopColor(value: ApiMath.Color);
    /** The ProceduralSky sky horizon color. */
    get skyHorizonColor(): ApiMath.Color;
    /** Set the ProceduralSky sky horizon color. */
    set skyHorizonColor(value: ApiMath.Color);
    /** The ProceduralSky sky curve. */
    get skyCurve(): number;
    /** Set the ProceduralSky sky curve. */
    set skyCurve(value: number);
    /** The ProceduralSky sky energy. */
    get skyEnergy(): number;
    /** Set the ProceduralSky sky energy. */
    set skyEnergy(value: number);
    /** The ProceduralSky ground bottom color. */
    get groundBottomColor(): ApiMath.Color;
    /** Set the ProceduralSky ground bottom color. */
    set groundBottomColor(value: ApiMath.Color);
    /** The ProceduralSky ground horizon color. */
    get groundHorizonColor(): ApiMath.Color;
    /** Set the ProceduralSky ground horizon color. */
    set groundHorizonColor(value: ApiMath.Color);
    /** The ProceduralSky ground curve. */
    get groundCurve(): number;
    /** Set the ProceduralSky ground curve. */
    set groundCurve(value: number);
    /** The ProceduralSky ground energy. */
    get groundEnergy(): number;
    /** Set the ProceduralSky ground energy. */
    set groundEnergy(value: number);
    /** The ProceduralSky sun angle max. */
    get sunAngleMax(): number;
    /** Set the ProceduralSky sun angle max. */
    set sunAngleMax(value: number);
    /** The ProceduralSky sun curve. */
    get sunCurve(): number;
    /** Set the ProceduralSky sun curve. */
    set sunCurve(value: number);
    /** The ProceduralSky sun disk size. */
    get sunDiskSize(): number;
    /** Set the ProceduralSky sun disk size. */
    set sunDiskSize(value: number);
    /** The ProceduralSky sun energy. */
    get sunEnergy(): number;
    /** Set the ProceduralSky sun energy. */
    set sunEnergy(value: number);
    /** The ProceduralSky exposure. */
    get exposure(): number;
    /** Set the ProceduralSky exposure. */
    set exposure(value: number);
    /** The ProceduralSky sun light. */
    get sunLight(): Light;
    /** The ProceduralSky skybox. */
    get skybox(): Skybox;
    /** The ProceduralSky material. */
    get material(): ApiResources.Material;
    /**
     * Set ProceduralSky sky top color.
     * @param color - Zenith color (sRGB)
     */
    SetSkyTopColor(color: ApiMath.Color): void;
    /**
     * Set ProceduralSky sky horizon color.
     * @param color - Sky color at the horizon (sRGB)
     */
    SetSkyHorizonColor(color: ApiMath.Color): void;
    /**
     * Set ProceduralSky sky curve.
     * @param curve - Horizon-to-top blend curve, > 0 (default 0.15)
     */
    SetSkyCurve(curve: number): void;
    /**
     * Set ProceduralSky sky energy.
     * @param energy - Multiplier of the sky colors (default 1)
     */
    SetSkyEnergy(energy: number): void;
    /**
     * Set ProceduralSky ground bottom color.
     * @param color - Color straight down (sRGB)
     */
    SetGroundBottomColor(color: ApiMath.Color): void;
    /**
     * Set ProceduralSky ground horizon color.
     * @param color - Ground color at the horizon (sRGB)
     */
    SetGroundHorizonColor(color: ApiMath.Color): void;
    /**
     * Set ProceduralSky ground curve.
     * @param curve - Horizon-to-bottom blend curve, > 0 (default 0.02)
     */
    SetGroundCurve(curve: number): void;
    /**
     * Set ProceduralSky ground energy.
     * @param energy - Multiplier of the ground colors (default 1)
     */
    SetGroundEnergy(energy: number): void;
    /**
     * Set ProceduralSky sun angle max.
     * @param degrees - Angular radius where the sun glow ends (default 30)
     */
    SetSunAngleMax(degrees: number): void;
    /**
     * Set ProceduralSky sun curve.
     * @param curve - Sun glow falloff curve, > 0 (default 0.15)
     */
    SetSunCurve(curve: number): void;
    /**
     * Set ProceduralSky sun disk size.
     * @param degrees - Apparent sun disc diameter (default 0.5)
     */
    SetSunDiskSize(degrees: number): void;
    /**
     * Set ProceduralSky sun energy.
     * @param energy - Sun radiance relative to the light's color * brightness (default 1)
     */
    SetSunEnergy(energy: number): void;
    /**
     * Set ProceduralSky exposure.
     * @param exposure - Multiplier of the final sky color (default 1)
     */
    SetExposure(exposure: number): void;
    /**
     * Follow this directional light's direction, color and brightness as the sun; Option.None() draws no sun.
     * @param light - Directional light
     */
    SetSunLight(light: Option<Light>): void;
    /** Return ProceduralSky sky top color. */
    GetSkyTopColor(): ApiMath.Color;
    /** Return ProceduralSky sky horizon color. */
    GetSkyHorizonColor(): ApiMath.Color;
    /** Return ProceduralSky sky curve. */
    GetSkyCurve(): number;
    /** Return ProceduralSky sky energy. */
    GetSkyEnergy(): number;
    /** Return ProceduralSky ground bottom color. */
    GetGroundBottomColor(): ApiMath.Color;
    /** Return ProceduralSky ground horizon color. */
    GetGroundHorizonColor(): ApiMath.Color;
    /** Return ProceduralSky ground curve. */
    GetGroundCurve(): number;
    /** Return ProceduralSky ground energy. */
    GetGroundEnergy(): number;
    /** Return ProceduralSky sun angle max. */
    GetSunAngleMax(): number;
    /** Return ProceduralSky sun curve. */
    GetSunCurve(): number;
    /** Return ProceduralSky sun disk size. */
    GetSunDiskSize(): number;
    /** Return ProceduralSky sun energy. */
    GetSunEnergy(): number;
    /** Return ProceduralSky exposure. */
    GetExposure(): number;
    /** Return ProceduralSky sun light. */
    GetSunLight(): Light;
    /** Skybox this component renders through. */
    GetSkybox(): Skybox;
    /** Built-in sky material; tweak other uniforms here only if you know the shader. */
    GetMaterial(): ApiResources.Material;
}
/** 以 ProceduralSkyInstance 访问 ProceduralSky 的属性和实例方法。 */
export type ProceduralSky = ProceduralSkyInstance;
/**
 * Raycast vehicle，继承自 LogicComponent。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class RaycastVehicleInstance {
    private constructor();
    /** The RaycastVehicle RIGHT UP FORWARD. */
    get RIGHT_UP_FORWARD(): ApiMath.IntVector3;
    /** The RaycastVehicle RIGHT FORWARD UP. */
    get RIGHT_FORWARD_UP(): ApiMath.IntVector3;
    /** The RaycastVehicle UP FORWARD RIGHT. */
    get UP_FORWARD_RIGHT(): ApiMath.IntVector3;
    /** The RaycastVehicle UP RIGHT FORWARD. */
    get UP_RIGHT_FORWARD(): ApiMath.IntVector3;
    /** The RaycastVehicle FORWARD RIGHT UP. */
    get FORWARD_RIGHT_UP(): ApiMath.IntVector3;
    /** The RaycastVehicle FORWARD UP RIGHT. */
    get FORWARD_UP_RIGHT(): ApiMath.IntVector3;
    /** 将已写入的属性应用到对象。 */
    ApplyAttributes(): void;
    /** Add RaycastVehicle wheel. */
    AddWheel(wheelNode: Node, wheelDirection: ApiMath.Vector3, wheelAxle: ApiMath.Vector3, restLength: number, wheelRadius: number, frontWheel: boolean): void;
    /** Reset RaycastVehicle suspension. */
    ResetSuspension(): void;
    /** Update RaycastVehicle wheel transform. */
    UpdateWheelTransform(wheel: number, interpolated: boolean): void;
    /** Set RaycastVehicle steering value. */
    SetSteeringValue(wheel: number, steeringValue: number): void;
    /** Set RaycastVehicle wheel suspension stiffness. */
    SetWheelSuspensionStiffness(wheel: number, stiffness: number): void;
    /** Set RaycastVehicle wheel damping relaxation. */
    SetWheelDampingRelaxation(wheel: number, damping: number): void;
    /** Set RaycastVehicle wheel damping compression. */
    SetWheelDampingCompression(wheel: number, compression: number): void;
    /** Set RaycastVehicle wheel friction slip. */
    SetWheelFrictionSlip(wheel: number, slip: number): void;
    /** Set RaycastVehicle wheel roll influence. */
    SetWheelRollInfluence(wheel: number, rollInfluence: number): void;
    /** Set RaycastVehicle engine force. */
    SetEngineForce(wheel: number, force: number): void;
    /** Set RaycastVehicle brake. */
    SetBrake(wheel: number, force: number): void;
    /** Set RaycastVehicle wheel radius. */
    SetWheelRadius(wheel: number, wheelRadius: number): void;
    /** Reset RaycastVehicle wheels. */
    ResetWheels(): void;
    /** Set RaycastVehicle wheel rest length. */
    SetWheelRestLength(wheel: number, length: number): void;
    /** Set RaycastVehicle wheel skid info. */
    SetWheelSkidInfo(wheel: number, factor: number): void;
    /** Wheel is grounded on RaycastVehicle using wheel. */
    WheelIsGrounded(wheel: number): boolean;
    /** Set RaycastVehicle maximum suspension travel. */
    SetMaxSuspensionTravel(wheel: number, maxSuspensionTravel: number): void;
    /** Set RaycastVehicle wheel direction. */
    SetWheelDirection(wheel: number, direction: ApiMath.Vector3): void;
    /** Set RaycastVehicle wheel axle. */
    SetWheelAxle(wheel: number, axle: ApiMath.Vector3): void;
    /** Set RaycastVehicle maximum side slip speed. */
    SetMaxSideSlipSpeed(speed: number): void;
    /** Set RaycastVehicle wheel skid info cumulative. */
    SetWheelSkidInfoCumulative(wheel: number, skid: number): void;
    /** Set RaycastVehicle in air RPM. */
    SetInAirRPM(rpm: number): void;
    /** Init on RaycastVehicle. */
    Init(): void;
    /** Return RaycastVehicle wheel position. */
    GetWheelPosition(wheel: number): ApiMath.Vector3;
    /** Return RaycastVehicle wheel rotation. */
    GetWheelRotation(wheel: number): ApiMath.Quaternion;
    /** Return RaycastVehicle wheel connection point. */
    GetWheelConnectionPoint(wheel: number): ApiMath.Vector3;
    /** Return RaycastVehicle number of wheels. */
    GetNumWheels(): number;
    /** Return RaycastVehicle steering value. */
    GetSteeringValue(wheel: number): number;
    /** Return RaycastVehicle wheel suspension stiffness. */
    GetWheelSuspensionStiffness(wheel: number): number;
    /** Return RaycastVehicle wheel damping relaxation. */
    GetWheelDampingRelaxation(wheel: number): number;
    /** Return RaycastVehicle wheel damping compression. */
    GetWheelDampingCompression(wheel: number): number;
    /** Return RaycastVehicle wheel friction slip. */
    GetWheelFrictionSlip(wheel: number): number;
    /** Return RaycastVehicle wheel roll influence. */
    GetWheelRollInfluence(wheel: number): number;
    /** Return RaycastVehicle engine force. */
    GetEngineForce(wheel: number): number;
    /** Return RaycastVehicle brake. */
    GetBrake(wheel: number): number;
    /** Return RaycastVehicle wheel radius. */
    GetWheelRadius(wheel: number): number;
    /** Return RaycastVehicle wheel rest length. */
    GetWheelRestLength(wheel: number): number;
    /** Return RaycastVehicle wheel skid info. */
    GetWheelSkidInfo(wheel: number): number;
    /** Return RaycastVehicle maximum suspension travel. */
    GetMaxSuspensionTravel(wheel: number): number;
    /** Return RaycastVehicle wheel side slip speed. */
    GetWheelSideSlipSpeed(wheel: number): number;
    /** Return RaycastVehicle maximum side slip speed. */
    GetMaxSideSlipSpeed(): number;
    /** Return RaycastVehicle wheel skid info cumulative. */
    GetWheelSkidInfoCumulative(wheel: number): number;
    /** Return RaycastVehicle wheel direction. */
    GetWheelDirection(wheel: number): ApiMath.Vector3;
    /** Check whether RaycastVehicle is front wheel. */
    IsFrontWheel(wheel: number): boolean;
    /** Return RaycastVehicle wheel axle. */
    GetWheelAxle(wheel: number): ApiMath.Vector3;
    /** Return RaycastVehicle contact position. */
    GetContactPosition(wheel: number): ApiMath.Vector3;
    /** Return RaycastVehicle contact normal. */
    GetContactNormal(wheel: number): ApiMath.Vector3;
    /** Return RaycastVehicle in air RPM. */
    GetInAirRPM(): number;
    /** Return RaycastVehicle coordinate system. */
    GetCoordinateSystem(): ApiMath.IntVector3;
    /** 创建使用默认参数的 RaycastVehicle。 */
    static new(): RaycastVehicle;
    /** Set RaycastVehicle coordinate system. */
    SetCoordinateSystem(...args: []): void;
    /** Set RaycastVehicle coordinate system. */
    SetCoordinateSystem(...args: [coordinateSystem: ApiMath.IntVector3]): void;
}
/** 以 RaycastVehicleInstance 访问 RaycastVehicle 的属性和实例方法。 */
export type RaycastVehicle = RaycastVehicleInstance;
/** 创建使用默认参数的 RaycastVehicle。 */
export declare function RaycastVehicle(): RaycastVehicle;
/**
 * Renderer2D，继承自 Drawable。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class Renderer2DInstance {
    private constructor();
    /** Add Renderer2D drawable. */
    AddDrawable(drawable: Drawable2D): void;
    /** Remove Renderer2D drawable. */
    RemoveDrawable(drawable: Drawable2D): void;
    /** 返回指定的渲染材质。 */
    GetMaterial(texture: ApiResources.Texture2D, blendMode: number): ApiResources.Material;
}
/** 以 Renderer2DInstance 访问 Renderer2D 的属性和实例方法。 */
export type Renderer2D = Renderer2DInstance;
/**
 * Ribbon trail，继承自 Drawable。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class RibbonTrailInstance {
    private constructor();
    /** The RibbonTrail material. */
    get material(): ApiResources.Material;
    /** Set the RibbonTrail material. */
    set material(value: ApiResources.Material);
    /** The RibbonTrail vertex distance. */
    get vertexDistance(): number;
    /** Set the RibbonTrail vertex distance. */
    set vertexDistance(value: number);
    /** 宽度。 */
    get width(): number;
    /** 设置宽度。 */
    set width(value: number);
    /** The RibbonTrail start color. */
    get startColor(): ApiMath.Color;
    /** Set the RibbonTrail start color. */
    set startColor(value: ApiMath.Color);
    /** The RibbonTrail end color. */
    get endColor(): ApiMath.Color;
    /** Set the RibbonTrail end color. */
    set endColor(value: ApiMath.Color);
    /** The RibbonTrail start scale. */
    get startScale(): number;
    /** Set the RibbonTrail start scale. */
    set startScale(value: number);
    /** The RibbonTrail end scale. */
    get endScale(): number;
    /** Set the RibbonTrail end scale. */
    set endScale(value: number);
    /** The RibbonTrail trail type. */
    get trailType(): number;
    /** Set the RibbonTrail trail type. */
    set trailType(value: number);
    /** The RibbonTrail base velocity. */
    get baseVelocity(): ApiMath.Vector3;
    /** Set the RibbonTrail base velocity. */
    set baseVelocity(value: ApiMath.Vector3);
    /** 是否经过排序。 */
    get sorted(): boolean;
    /** Enable or disable sorted for RibbonTrail. */
    set sorted(value: boolean);
    /** The RibbonTrail lifetime. */
    get lifetime(): number;
    /** Set the RibbonTrail lifetime. */
    set lifetime(value: number);
    /** The RibbonTrail tail column. */
    get tailColumn(): number;
    /** Set the RibbonTrail tail column. */
    set tailColumn(value: number);
    /** 是否正在发射粒子。 */
    get emitting(): boolean;
    /** Enable or disable emitting for RibbonTrail. */
    set emitting(value: boolean);
    /** 是否在不可见时继续更新。 */
    get updateInvisible(): boolean;
    /** Enable or disable update invisible for RibbonTrail. */
    set updateInvisible(value: boolean);
    /** The RibbonTrail animation lod bias. */
    get animationLodBias(): number;
    /** Set the RibbonTrail animation lod bias. */
    set animationLodBias(value: number);
    /** 指定绘制时使用的材质。 */
    SetMaterial(material: ApiResources.Material): void;
    /** Set RibbonTrail vertex distance. */
    SetVertexDistance(length: number): void;
    /** Set RibbonTrail width. */
    SetWidth(width: number): void;
    /** Set RibbonTrail start color. */
    SetStartColor(c: ApiMath.Color): void;
    /** Set RibbonTrail end color. */
    SetEndColor(c: ApiMath.Color): void;
    /** Set RibbonTrail start scale. */
    SetStartScale(startScale: number): void;
    /** Set RibbonTrail end scale. */
    SetEndScale(endScale: number): void;
    /** Set RibbonTrail trail type. */
    SetTrailType(typeValue: number): void;
    /** Set RibbonTrail base velocity. */
    SetBaseVelocity(baseVelocity: ApiMath.Vector3): void;
    /** Set RibbonTrail sorted. */
    SetSorted(enable: boolean): void;
    /** Set RibbonTrail lifetime. */
    SetLifetime(time: number): void;
    /** Set RibbonTrail emitting. */
    SetEmitting(emitting: boolean): void;
    /** Set RibbonTrail update invisible. */
    SetUpdateInvisible(updateInvisible: boolean): void;
    /** Set RibbonTrail tail column. */
    SetTailColumn(tailColumn: number): void;
    /** Set RibbonTrail animation lod bias. */
    SetAnimationLodBias(bias: number): void;
    /** Commit on RibbonTrail. */
    Commit(): void;
    /** 返回指定的渲染材质。 */
    GetMaterial(): ApiResources.Material;
    /** Return RibbonTrail vertex distance. */
    GetVertexDistance(): number;
    /** 返回水平方向的尺寸。 */
    GetWidth(): number;
    /** Return RibbonTrail start color. */
    GetStartColor(): ApiMath.Color;
    /** Return RibbonTrail end color. */
    GetEndColor(): ApiMath.Color;
    /** Return RibbonTrail start scale. */
    GetStartScale(): number;
    /** Return RibbonTrail end scale. */
    GetEndScale(): number;
    /** Return RibbonTrail trail type. */
    GetTrailType(): number;
    /** Return RibbonTrail base velocity. */
    GetBaseVelocity(): ApiMath.Vector3;
    /** 判断是否经过排序。 */
    IsSorted(): boolean;
    /** Return RibbonTrail lifetime. */
    GetLifetime(): number;
    /** Return RibbonTrail tail column. */
    GetTailColumn(): number;
    /** 判断是否正在发射粒子。 */
    IsEmitting(): boolean;
    /** Return RibbonTrail update invisible. */
    GetUpdateInvisible(): boolean;
    /** Return RibbonTrail animation lod bias. */
    GetAnimationLodBias(): number;
}
/** 以 RibbonTrailInstance 访问 RibbonTrail 的属性和实例方法。 */
export type RibbonTrail = RibbonTrailInstance;
/**
 * Rigid body2D，继承自 Component。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class RigidBody2DInstance {
    private constructor();
    /** The RigidBody2D body type. */
    get bodyType(): number;
    /** Set the RigidBody2D body type. */
    set bodyType(value: number);
    /** 刚体质量。 */
    get mass(): number;
    /** 设置刚体质量。 */
    set mass(value: number);
    /** The RigidBody2D inertia. */
    get inertia(): number;
    /** Set the RigidBody2D inertia. */
    set inertia(value: number);
    /** The RigidBody2D mass center. */
    get massCenter(): ApiMath.Vector2;
    /** Set the RigidBody2D mass center. */
    set massCenter(value: ApiMath.Vector2);
    /** Whether use fixture mass is enabled for RigidBody2D. */
    get useFixtureMass(): boolean;
    /** Enable or disable use fixture mass for RigidBody2D. */
    set useFixtureMass(value: boolean);
    /** The RigidBody2D linear damping. */
    get linearDamping(): number;
    /** Set the RigidBody2D linear damping. */
    set linearDamping(value: number);
    /** The RigidBody2D angular damping. */
    get angularDamping(): number;
    /** Set the RigidBody2D angular damping. */
    set angularDamping(value: number);
    /** 是否允许休眠。 */
    get allowSleep(): boolean;
    /** Enable or disable allow sleep for RigidBody2D. */
    set allowSleep(value: boolean);
    /** 是否锁定旋转。 */
    get fixedRotation(): boolean;
    /** Enable or disable fixed rotation for RigidBody2D. */
    set fixedRotation(value: boolean);
    /** Whether bullet is enabled for RigidBody2D. */
    get bullet(): boolean;
    /** Enable or disable bullet for RigidBody2D. */
    set bullet(value: boolean);
    /** The RigidBody2D gravity scale. */
    get gravityScale(): number;
    /** Set the RigidBody2D gravity scale. */
    set gravityScale(value: number);
    /** 是否处于唤醒状态。 */
    get awake(): boolean;
    /** Enable or disable awake for RigidBody2D. */
    set awake(value: boolean);
    /** 线速度。 */
    get linearVelocity(): ApiMath.Vector2;
    /** 设置线速度。 */
    set linearVelocity(value: ApiMath.Vector2);
    /** 角速度。 */
    get angularVelocity(): number;
    /** 设置角速度。 */
    set angularVelocity(value: number);
    /** Set RigidBody2D body type. */
    SetBodyType(bodyType: number): void;
    /** 设置刚体质量。 */
    SetMass(mass: number): void;
    /** Set RigidBody2D inertia. */
    SetInertia(inertia: number): void;
    /** Set RigidBody2D mass center. */
    SetMassCenter(center: ApiMath.Vector2): void;
    /** Set RigidBody2D use fixture mass. */
    SetUseFixtureMass(useFixtureMass: boolean): void;
    /** Set RigidBody2D linear damping. */
    SetLinearDamping(linearDamping: number): void;
    /** Set RigidBody2D angular damping. */
    SetAngularDamping(angularDamping: number): void;
    /** Set RigidBody2D allow sleep. */
    SetAllowSleep(allowSleep: boolean): void;
    /** Set RigidBody2D fixed rotation. */
    SetFixedRotation(fixedRotation: boolean): void;
    /** Set RigidBody2D bullet. */
    SetBullet(bullet: boolean): void;
    /** Set RigidBody2D gravity scale. */
    SetGravityScale(gravityScale: number): void;
    /** Set RigidBody2D awake. */
    SetAwake(awake: boolean): void;
    /** 设置刚体的线速度。 */
    SetLinearVelocity(linearVelocity: ApiMath.Vector2): void;
    /** 设置当前的角速度。 */
    SetAngularVelocity(angularVelocity: number): void;
    /** 对刚体施加力。 */
    ApplyForce(force: ApiMath.Vector2, point: ApiMath.Vector2, wake: boolean): void;
    /** Apply RigidBody2D force to center. */
    ApplyForceToCenter(force: ApiMath.Vector2, wake: boolean): void;
    /** 向刚体施加力矩。 */
    ApplyTorque(torque: number, wake: boolean): void;
    /** Apply RigidBody2D linear impulse. */
    ApplyLinearImpulse(impulse: ApiMath.Vector2, point: ApiMath.Vector2, wake: boolean): void;
    /** Apply RigidBody2D linear impulse to center. */
    ApplyLinearImpulseToCenter(impulse: ApiMath.Vector2, wake: boolean): void;
    /** Apply RigidBody2D angular impulse. */
    ApplyAngularImpulse(impulse: number, wake: boolean): void;
    /** Return RigidBody2D body type. */
    GetBodyType(): number;
    /** 返回刚体质量。 */
    GetMass(): number;
    /** Return RigidBody2D inertia. */
    GetInertia(): number;
    /** Return RigidBody2D mass center. */
    GetMassCenter(): ApiMath.Vector2;
    /** Return RigidBody2D use fixture mass. */
    GetUseFixtureMass(): boolean;
    /** Return RigidBody2D linear damping. */
    GetLinearDamping(): number;
    /** Return RigidBody2D angular damping. */
    GetAngularDamping(): number;
    /** 判断是否允许休眠。 */
    IsAllowSleep(): boolean;
    /** 判断是否锁定旋转。 */
    IsFixedRotation(): boolean;
    /** Check whether RigidBody2D is bullet. */
    IsBullet(): boolean;
    /** Return RigidBody2D gravity scale. */
    GetGravityScale(): number;
    /** 判断是否处于唤醒状态。 */
    IsAwake(): boolean;
    /** 读取刚体当前的线速度。 */
    GetLinearVelocity(): ApiMath.Vector2;
    /** 读取当前的角速度。 */
    GetAngularVelocity(): number;
}
/** 以 RigidBody2DInstance 访问 RigidBody2D 的属性和实例方法。 */
export type RigidBody2D = RigidBody2DInstance;
/**
 * Skin texture buffer，继承自 Component。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class SkinTextureBufferInstance {
    private constructor();
    /** The SkinTextureBuffer skin texture. */
    get skinTexture(): ApiResources.Texture2D;
    /** Return SkinTextureBuffer skin texture. */
    GetSkinTexture(): ApiResources.Texture2D;
}
/** 以 SkinTextureBufferInstance 访问 SkinTextureBuffer 的属性和实例方法。 */
export type SkinTextureBuffer = SkinTextureBufferInstance;
/**
 * Sky atmosphere，继承自 Component。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class SkyAtmosphereInstance {
    private constructor();
    /** Whether render sky is enabled for SkyAtmosphere. */
    get renderSky(): boolean;
    /** Enable or disable render sky for SkyAtmosphere. */
    set renderSky(value: boolean);
    /** The SkyAtmosphere bottom radius. */
    get bottomRadius(): number;
    /** Set the SkyAtmosphere bottom radius. */
    set bottomRadius(value: number);
    /** The SkyAtmosphere atmosphere height. */
    get atmosphereHeight(): number;
    /** Set the SkyAtmosphere atmosphere height. */
    set atmosphereHeight(value: number);
    /** The SkyAtmosphere ground albedo. */
    get groundAlbedo(): ApiMath.Color;
    /** Set the SkyAtmosphere ground albedo. */
    set groundAlbedo(value: ApiMath.Color);
    /** The SkyAtmosphere rayleigh scattering. */
    get rayleighScattering(): ApiMath.Color;
    /** Set the SkyAtmosphere rayleigh scattering. */
    set rayleighScattering(value: ApiMath.Color);
    /** The SkyAtmosphere rayleigh scattering scale. */
    get rayleighScatteringScale(): number;
    /** Set the SkyAtmosphere rayleigh scattering scale. */
    set rayleighScatteringScale(value: number);
    /** The SkyAtmosphere rayleigh scale height. */
    get rayleighScaleHeight(): number;
    /** Set the SkyAtmosphere rayleigh scale height. */
    set rayleighScaleHeight(value: number);
    /** The SkyAtmosphere mie scattering. */
    get mieScattering(): ApiMath.Color;
    /** Set the SkyAtmosphere mie scattering. */
    set mieScattering(value: ApiMath.Color);
    /** The SkyAtmosphere mie scattering scale. */
    get mieScatteringScale(): number;
    /** Set the SkyAtmosphere mie scattering scale. */
    set mieScatteringScale(value: number);
    /** The SkyAtmosphere mie absorption. */
    get mieAbsorption(): ApiMath.Color;
    /** Set the SkyAtmosphere mie absorption. */
    set mieAbsorption(value: ApiMath.Color);
    /** The SkyAtmosphere mie absorption scale. */
    get mieAbsorptionScale(): number;
    /** Set the SkyAtmosphere mie absorption scale. */
    set mieAbsorptionScale(value: number);
    /** The SkyAtmosphere mie scale height. */
    get mieScaleHeight(): number;
    /** Set the SkyAtmosphere mie scale height. */
    set mieScaleHeight(value: number);
    /** The SkyAtmosphere mie anisotropy. */
    get mieAnisotropy(): number;
    /** Set the SkyAtmosphere mie anisotropy. */
    set mieAnisotropy(value: number);
    /** The SkyAtmosphere absorption. */
    get absorption(): ApiMath.Color;
    /** Set the SkyAtmosphere absorption. */
    set absorption(value: ApiMath.Color);
    /** The SkyAtmosphere absorption scale. */
    get absorptionScale(): number;
    /** Set the SkyAtmosphere absorption scale. */
    set absorptionScale(value: number);
    /** The SkyAtmosphere absorption tip altitude. */
    get absorptionTipAltitude(): number;
    /** Set the SkyAtmosphere absorption tip altitude. */
    set absorptionTipAltitude(value: number);
    /** The SkyAtmosphere absorption tip value. */
    get absorptionTipValue(): number;
    /** Set the SkyAtmosphere absorption tip value. */
    set absorptionTipValue(value: number);
    /** The SkyAtmosphere absorption width. */
    get absorptionWidth(): number;
    /** Set the SkyAtmosphere absorption width. */
    set absorptionWidth(value: number);
    /** The SkyAtmosphere multi scattering factor. */
    get multiScatteringFactor(): number;
    /** Set the SkyAtmosphere multi scattering factor. */
    set multiScatteringFactor(value: number);
    /** The SkyAtmosphere sky luminance factor. */
    get skyLuminanceFactor(): ApiMath.Color;
    /** Set the SkyAtmosphere sky luminance factor. */
    set skyLuminanceFactor(value: ApiMath.Color);
    /** The SkyAtmosphere aerial perspective distance scale. */
    get aerialPerspectiveDistanceScale(): number;
    /** Set the SkyAtmosphere aerial perspective distance scale. */
    set aerialPerspectiveDistanceScale(value: number);
    /** The SkyAtmosphere aerial perspective start depth. */
    get aerialPerspectiveStartDepth(): number;
    /** Set the SkyAtmosphere aerial perspective start depth. */
    set aerialPerspectiveStartDepth(value: number);
    /** The SkyAtmosphere trace sample count scale. */
    get traceSampleCountScale(): number;
    /** Set the SkyAtmosphere trace sample count scale. */
    set traceSampleCountScale(value: number);
    /** The SkyAtmosphere transmittance minimum light elevation. */
    get transmittanceMinLightElevation(): number;
    /** Set the SkyAtmosphere transmittance minimum light elevation. */
    set transmittanceMinLightElevation(value: number);
    /** The SkyAtmosphere transform mode. */
    get transformMode(): number;
    /** Set the SkyAtmosphere transform mode. */
    set transformMode(value: number);
    /** The SkyAtmosphere sun light. */
    get sunLight(): Light;
    /** Set the SkyAtmosphere sun light. */
    set sunLight(value: Light);
    /** The SkyAtmosphere second light. */
    get secondLight(): Light;
    /** Set the SkyAtmosphere second light. */
    set secondLight(value: Light);
    /** The SkyAtmosphere planet center. */
    get planetCenter(): ApiMath.Vector3;
    /** The SkyAtmosphere parameter revision. */
    get parameterRevision(): number;
    /** Enable physical background rendering independently of atmosphere lighting, AP and capture. */
    SetRenderSky(enable: boolean): void;
    /** Return the physical background request. */
    GetRenderSky(): boolean;
    /** Set the planet ground radius in meters, at least 100. */
    SetBottomRadius(value: number): void;
    /** Return the planet ground radius in meters, at least 100. */
    GetBottomRadius(): number;
    /** Set the atmosphere thickness in meters, at least 100. */
    SetAtmosphereHeight(value: number): void;
    /** Return the atmosphere thickness in meters, at least 100. */
    GetAtmosphereHeight(): number;
    /** Set the linear RGB ground albedo in [0, 1]. */
    SetGroundAlbedo(value: ApiMath.Color): void;
    /** Return the linear RGB ground albedo in [0, 1]. */
    GetGroundAlbedo(): ApiMath.Color;
    /** Set the nonnegative linear RGB Rayleigh coefficient shape. */
    SetRayleighScattering(value: ApiMath.Color): void;
    /** Return the nonnegative linear RGB Rayleigh coefficient shape. */
    GetRayleighScattering(): ApiMath.Color;
    /** Set the Rayleigh coefficient scale in inverse kilometers. */
    SetRayleighScatteringScale(value: number): void;
    /** Return the Rayleigh coefficient scale in inverse kilometers. */
    GetRayleighScatteringScale(): number;
    /** Set the Rayleigh exponential scale height in meters, at least 1. */
    SetRayleighScaleHeight(value: number): void;
    /** Return the Rayleigh exponential scale height in meters, at least 1. */
    GetRayleighScaleHeight(): number;
    /** Set the nonnegative linear RGB Mie scattering coefficient shape. */
    SetMieScattering(value: ApiMath.Color): void;
    /** Return the nonnegative linear RGB Mie scattering coefficient shape. */
    GetMieScattering(): ApiMath.Color;
    /** Set the Mie scattering scale in inverse kilometers. */
    SetMieScatteringScale(value: number): void;
    /** Return the Mie scattering scale in inverse kilometers. */
    GetMieScatteringScale(): number;
    /** Set the nonnegative linear RGB Mie absorption coefficient shape. */
    SetMieAbsorption(value: ApiMath.Color): void;
    /** Return the nonnegative linear RGB Mie absorption coefficient shape. */
    GetMieAbsorption(): ApiMath.Color;
    /** Set the Mie absorption scale in inverse kilometers. */
    SetMieAbsorptionScale(value: number): void;
    /** Return the Mie absorption scale in inverse kilometers. */
    GetMieAbsorptionScale(): number;
    /** Set the Mie exponential scale height in meters, at least 1. */
    SetMieScaleHeight(value: number): void;
    /** Return the Mie exponential scale height in meters, at least 1. */
    GetMieScaleHeight(): number;
    /** Set the Mie Henyey-Greenstein anisotropy in [-0.99, 0.99]. */
    SetMieAnisotropy(value: number): void;
    /** Return the Mie Henyey-Greenstein anisotropy in [-0.99, 0.99]. */
    GetMieAnisotropy(): number;
    /** Set the nonnegative linear RGB absorption coefficient shape. */
    SetAbsorption(value: ApiMath.Color): void;
    /** Return the nonnegative linear RGB absorption coefficient shape. */
    GetAbsorption(): ApiMath.Color;
    /** Set the absorption scale in inverse kilometers. */
    SetAbsorptionScale(value: number): void;
    /** Return the absorption scale in inverse kilometers. */
    GetAbsorptionScale(): number;
    /** Set the absorption tent peak altitude in meters. */
    SetAbsorptionTipAltitude(value: number): void;
    /** Return the absorption tent peak altitude in meters. */
    GetAbsorptionTipAltitude(): number;
    /** Set the absorption tent peak density; each layer is saturated to [0, 1]. */
    SetAbsorptionTipValue(value: number): void;
    /** Return the absorption tent peak density; each layer is saturated to [0, 1]. */
    GetAbsorptionTipValue(): number;
    /** Set the absorption tent half-width in meters; zero disables this layer. */
    SetAbsorptionWidth(value: number): void;
    /** Return the absorption tent half-width in meters; zero disables this layer. */
    GetAbsorptionWidth(): number;
    /** Set the atmosphere multiple-scattering multiplier in [0, 100]. */
    SetMultiScatteringFactor(value: number): void;
    /** Return the atmosphere multiple-scattering multiplier in [0, 100]. */
    GetMultiScatteringFactor(): number;
    /** Set the nonnegative linear RGB sky luminance multiplier. */
    SetSkyLuminanceFactor(value: ApiMath.Color): void;
    /** Return the nonnegative linear RGB sky luminance multiplier. */
    GetSkyLuminanceFactor(): ApiMath.Color;
    /** Set the nonnegative optical-depth distance multiplier for aerial perspective. */
    SetAerialPerspectiveDistanceScale(value: number): void;
    /** Return the nonnegative optical-depth distance multiplier for aerial perspective. */
    GetAerialPerspectiveDistanceScale(): number;
    /** Set the aerial-perspective start distance in meters. */
    SetAerialPerspectiveStartDepth(value: number): void;
    /** Return the aerial-perspective start distance in meters. */
    GetAerialPerspectiveStartDepth(): number;
    /** Set the view integration sample-count scale in [0.1, 8]. */
    SetTraceSampleCountScale(value: number): void;
    /** Return the view integration sample-count scale in [0.1, 8]. */
    GetTraceSampleCountScale(): number;
    /** Set the minimum elevation in degrees for the UE ground-light transmittance approximation. */
    SetTransmittanceMinLightElevation(value: number): void;
    /** Return the minimum elevation in degrees for the UE ground-light transmittance approximation. */
    GetTransmittanceMinLightElevation(): number;
    /** Set the planet placement policy. */
    SetTransformMode(mode: number): void;
    /** Return the planet placement policy. */
    GetTransformMode(): number;
    /** Return the resolved planet center in world meters. */
    GetPlanetCenter(): ApiMath.Vector3;
    /** Bind the primary directional light. */
    SetSunLight(light: Light): void;
    /** Return the primary light. */
    GetSunLight(): Light;
    /** Bind an optional second directional light. */
    SetSecondLight(light: Light): void;
    /** Return the second light. */
    GetSecondLight(): Light;
    /** Return the nonzero parameter revision. */
    GetParameterRevision(): number;
}
/** 以 SkyAtmosphereInstance 访问 SkyAtmosphere 的属性和实例方法。 */
export type SkyAtmosphere = SkyAtmosphereInstance;
/**
 * Sky light capture，继承自 Component。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class SkyLightCaptureInstance {
    private constructor();
    /** Whether include clouds is enabled for SkyLightCapture. */
    get includeClouds(): boolean;
    /** Enable or disable include clouds for SkyLightCapture. */
    set includeClouds(value: boolean);
    /** The SkyLightCapture skybox. */
    get skybox(): Skybox;
    /** The SkyLightCapture capture source. */
    get captureSource(): number;
    /** Set the SkyLightCapture capture source. */
    set captureSource(value: number);
    /** The SkyLightCapture resolution. */
    get resolution(): number;
    /** Set the SkyLightCapture resolution. */
    set resolution(value: number);
    /** Whether time sliced is enabled for SkyLightCapture. */
    get timeSliced(): boolean;
    /** Enable or disable time sliced for SkyLightCapture. */
    set timeSliced(value: boolean);
    /** The SkyLightCapture update mode. */
    get updateMode(): number;
    /** Set the SkyLightCapture update mode. */
    set updateMode(value: number);
    /** The SkyLightCapture minimum capture interval. */
    get minCaptureInterval(): number;
    /** Set the SkyLightCapture minimum capture interval. */
    set minCaptureInterval(value: number);
    /** The SkyLightCapture view mask. */
    get viewMask(): number;
    /** Set the SkyLightCapture view mask. */
    set viewMask(value: number);
    /** The SkyLightCapture captured cubemap. */
    get capturedCubemap(): ApiResources.TextureCube;
    /** 是否已就绪。 */
    get ready(): boolean;
    /** 是否正在捕获。 */
    get capturing(): boolean;
    /** The SkyLightCapture completed captures. */
    get completedCaptures(): number;
    /** 是否受当前运行时支持。 */
    get supported(): boolean;
    /**
     * Include frozen scene clouds in sky captures; default false. With the Skybox source the clouds are composited
     * over the sky in the frames after it, and need an active SkyAtmosphere (otherwise only the sky is captured).
     */
    SetIncludeClouds(enable: boolean): void;
    /** Return whether captures include clouds. */
    GetIncludeClouds(): boolean;
    /**
     * Select skybox (default) or active atmosphere. Atmosphere freezes its parameters, lights, LUTs and node
     * position for each capture. It excludes solar disks and local fog; clouds are included only when IncludeClouds is enabled.
     * A Skybox whose sky material reads SkyAtmosphere is evaluated at the node position without light disks; without an
     * active atmosphere nothing is published.
     * A missing source never falls back.
     * @param source - Radiance source
     */
    SetCaptureSource(source: number): void;
    /** Return the explicit radiance source. */
    GetCaptureSource(): number;
    /**
     * Set the skybox to capture; Option.None() captures the enabled Skybox in the scene inside the view mask.
     * Keep exactly one enabled skybox inside the view mask: with more, all of them are drawn into the capture,
     * only one (unspecified which) is watched for changes, and a warning is logged.
     * @param skybox - Skybox to capture
     */
    SetSkybox(skybox: Option<Skybox>): void;
    /**
     * Set the capture face size: a power of two in 16..256, rounded up and clamped. Default 128 (64 on mobile).
     * @param resolution - Face size in pixels
     */
    SetResolution(resolution: number): void;
    /**
     * Spread a capture over several frames (default true) or finish it as soon as the sky has rendered.
     * @param enable - Whether captures are time-sliced
     */
    SetTimeSliced(enable: boolean): void;
    /**
     * Set when captures start. Default SKY_CAPTURE_ON_CHANGE: captures when the sky material, its
     * parameters or textures change (skies whose shader reads TIME count as always changing), at most every
     * minCaptureInterval seconds.
     * @param mode - Update mode
     */
    SetUpdateMode(mode: number): void;
    /**
     * Set the minimum seconds between capture starts in ON_CHANGE mode (>= 0, default 0.25). Throttles skies
     * that change every frame; changes made while waiting are not lost. 0 recaptures back to back.
     * @param seconds - Minimum interval in seconds
     */
    SetMinCaptureInterval(seconds: number): void;
    /**
     * Set the view mask of the capture cameras (default all bits). Only skyboxes whose viewMask intersects it
     * are captured; use the main camera's viewMask to capture the sky that camera sees.
     * @param mask - View mask
     */
    SetViewMask(mask: number): void;
    /**
     * Request a capture, e.g. after rewriting a sky texture with SetData. Ignores the minimum interval;
     * starts after a running capture. A failed capture (e.g. a sky shader that does not compile) is not retried
     * automatically until the sky changes; call this to retry.
     */
    RequestCapture(): void;
    /** Return SkyLightCapture skybox. */
    GetSkybox(): Skybox;
    /** Return SkyLightCapture resolution. */
    GetResolution(): number;
    /** Return SkyLightCapture time sliced. */
    GetTimeSliced(): boolean;
    /** Return SkyLightCapture update mode. */
    GetUpdateMode(): number;
    /** Return SkyLightCapture minimum capture interval. */
    GetMinCaptureInterval(): number;
    /** Return SkyLightCapture view mask. */
    GetViewMask(): number;
    /**
     * Latest published prefiltered cubemap, or Option.None() before the first capture completes.
     * @returns cubemap Published cubemap
     */
    GetCapturedCubemap(): Option<ApiResources.TextureCube>;
    /** Whether the diffuse SH comes from the capture (false when the device cannot read textures back). */
    HasCapturedSH(): boolean;
    /** 判断是否已就绪。 */
    IsReady(): boolean;
    /** 判断是否正在捕获。 */
    IsCapturing(): boolean;
    /** Return SkyLightCapture completed captures. */
    GetCompletedCaptures(): number;
    /** 判断是否受当前运行时支持。 */
    IsSupported(): boolean;
}
/** 以 SkyLightCaptureInstance 访问 SkyLightCapture 的属性和实例方法。 */
export type SkyLightCapture = SkyLightCaptureInstance;
/**
 * Skybox，继承自 StaticModel。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class SkyboxInstance {
    private constructor();
}
/** 以 SkyboxInstance 访问 Skybox 的属性和实例方法。 */
export type Skybox = SkyboxInstance;
/**
 * Sound listener，继承自 Component。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class SoundListenerInstance {
    private constructor();
}
/** 以 SoundListenerInstance 访问 SoundListener 的属性和实例方法。 */
export type SoundListener = SoundListenerInstance;
/**
 * Sound source3D，继承自 SoundSource。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class SoundSource3DInstance {
    private constructor();
    /** Near distance in world units. */
    get nearDistance(): number;
    /** Set near distance for SoundSource3D. Near distance in world units. */
    set nearDistance(value: number);
    /** Far distance in world units; outside it the source is silent. */
    get farDistance(): number;
    /** Set far distance for SoundSource3D. Far distance in world units; outside it the source is silent. */
    set farDistance(value: number);
    /** Inner cone angle in degrees. */
    get innerAngle(): number;
    /** Set inner angle for SoundSource3D. Inner cone angle in degrees. */
    set innerAngle(value: number);
    /** Outer cone angle in degrees. */
    get outerAngle(): number;
    /** Set outer angle for SoundSource3D. Outer cone angle in degrees. */
    set outerAngle(value: number);
    /** Positive distance rolloff exponent. */
    get rolloffFactor(): number;
    /** Set rolloff factor for SoundSource3D. Positive distance rolloff exponent. */
    set rolloffFactor(value: number);
    /** Distance model: DISTANCE_LINEAR, DISTANCE_INVERSE or DISTANCE_EXPONENTIAL. */
    get distanceModel(): number;
    /** Set distance model for SoundSource3D. Distance model: DISTANCE_LINEAR, DISTANCE_INVERSE or DISTANCE_EXPONENTIAL. */
    set distanceModel(value: number);
    /** Panning model: PANNING_LINEAR or PANNING_EQUAL_POWER. */
    get panningModel(): number;
    /** Set panning model for SoundSource3D. Panning model: PANNING_LINEAR or PANNING_EQUAL_POWER. */
    set panningModel(value: number);
    /**
     * Set near/far distance attenuation in world units. Outside farDistance the source is silent.
     * rolloffFactor controls the curve and is clamped to a positive minimum.
     */
    SetDistanceAttenuation(nearDistance: number, farDistance: number, rolloffFactor: number): void;
    /** Set directional attenuation angles in degrees. 360 degrees disables directional attenuation. */
    SetAngleAttenuation(innerAngle: number, outerAngle: number): void;
    /** Set the distance inside which the source is not attenuated. */
    SetNearDistance(distance: number): void;
    /** Set the distance outside which the source is fully attenuated. */
    SetFarDistance(distance: number): void;
    /** Set the inner cone angle in degrees. The default 360 is omnidirectional. */
    SetInnerAngle(angle: number): void;
    /** Set the outer cone angle in degrees. Outside this cone the source is fully attenuated. */
    SetOuterAngle(angle: number): void;
    /** Set the positive distance rolloff exponent. */
    SetRolloffFactor(factor: number): void;
    /**
     * Set how the source attenuates with distance d. DISTANCE_LINEAR (default): (1 - (d - near) / (far - near)) ^ rolloff,
     * silent beyond far. DISTANCE_INVERSE: near / (near + rolloff * (max(d, near) - near)). DISTANCE_EXPONENTIAL:
     * (max(d, near) / near) ^ -rolloff. The last two match WebAudio, ignore far and need a near distance above 0.
     */
    SetDistanceModel(model: number): void;
    /**
     * Set how the source pans. PANNING_LINEAR (default) is louder at the sides than in front; PANNING_EQUAL_POWER
     * matches WebAudio's PannerNode and keeps the power constant (0.71 per channel in front).
     */
    SetPanningModel(model: number): void;
    /**
     * Recalculate attenuation and panning from the current source and listener transforms.
     * SoundSource3D::Update calls this automatically; manual calls are only needed after immediate custom changes.
     */
    CalculateAttenuation(): void;
    /** Return the near distance in world units. */
    GetNearDistance(): number;
    /** Return the far distance in world units. */
    GetFarDistance(): number;
    /** Return the inner cone angle in degrees. */
    GetInnerAngle(): number;
    /** Return the outer cone angle in degrees. */
    GetOuterAngle(): number;
    /** Return the rolloff exponent. The historical method name contains a spelling error. */
    RollAngleoffFactor(): number;
    /** Return the distance model. */
    GetDistanceModel(): number;
    /** Return the panning model. */
    GetPanningModel(): number;
}
/** 以 SoundSource3DInstance 访问 SoundSource3D 的属性和实例方法。 */
export type SoundSource3D = SoundSource3DInstance;
/**
 * Spline path，继承自 Component。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class SplinePathInstance {
    private constructor();
    /** The SplinePath interpolation mode. */
    get interpolationMode(): number;
    /** Set the SplinePath interpolation mode. */
    set interpolationMode(value: number);
    /** The SplinePath speed. */
    get speed(): number;
    /** 长度。 */
    get length(): number;
    /** The SplinePath controlled node. */
    get controlledNode(): Node;
    /** Set the SplinePath controlled node. */
    set controlledNode(value: Node);
    /** Add SplinePath control point. */
    AddControlPoint(point: Node, ...options: [index?: number]): void;
    /** Remove SplinePath control point. */
    RemoveControlPoint(point: Node): void;
    /** Clear SplinePath control points. */
    ClearControlPoints(): void;
    /** Set SplinePath interpolation mode. */
    SetInterpolationMode(mode: number): void;
    /** 设置当前对象的位置。 */
    SetPosition(factor: number): void;
    /** Set SplinePath controlled node. */
    SetControlledNode(controlled: Node): void;
    /** Return SplinePath interpolation mode. */
    GetInterpolationMode(): number;
    /** Return SplinePath speed. */
    GetSpeed(): number;
    /** Return SplinePath length. */
    GetLength(): number;
    /** 返回当前对象的位置。 */
    GetPosition(): ApiMath.Vector3;
    /** Return SplinePath controlled node. */
    GetControlledNode(): Node;
    /** Return SplinePath point. */
    GetPoint(factor: number): ApiMath.Vector3;
    /** Move on SplinePath using timeStep. */
    Move(timeStep: number): void;
    /** Reset on SplinePath. */
    Reset(): void;
    /** Check whether SplinePath is finished. */
    IsFinished(): boolean;
}
/** 以 SplinePathInstance 访问 SplinePath 的属性和实例方法。 */
export type SplinePath = SplinePathInstance;
/**
 * Static model group，继承自 StaticModel。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class StaticModelGroupInstance {
    private constructor();
    /** The StaticModelGroup number of instance nodes. */
    get numInstanceNodes(): number;
    /** Add StaticModelGroup instance node. */
    AddInstanceNode(node: Node): void;
    /** Remove StaticModelGroup instance node. */
    RemoveInstanceNode(node: Node): void;
    /** Remove StaticModelGroup all instance nodes. */
    RemoveAllInstanceNodes(): void;
    /** Return StaticModelGroup number of instance nodes. */
    GetNumInstanceNodes(): number;
    /** Return StaticModelGroup instance node. */
    GetInstanceNode(index: number): Node;
}
/** 以 StaticModelGroupInstance 访问 StaticModelGroup 的属性和实例方法。 */
export type StaticModelGroup = StaticModelGroupInstance;
/**
 * Static model merger，继承自 Component。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class StaticModelMergerInstance {
    private constructor();
    /** The StaticModelMerger cell size. */
    get cellSize(): number;
    /** Set the StaticModelMerger cell size. */
    set cellSize(value: number);
    /** The StaticModelMerger instance threshold. */
    get instanceThreshold(): number;
    /** Set the StaticModelMerger instance threshold. */
    set instanceThreshold(value: number);
    /** Whether keep vertex data is enabled for StaticModelMerger. */
    get keepVertexData(): boolean;
    /** Enable or disable keep vertex data for StaticModelMerger. */
    set keepVertexData(value: boolean);
    /** 是否已合并。 */
    get merged(): boolean;
    /** The StaticModelMerger number of source drawables. */
    get numSourceDrawables(): number;
    /** The StaticModelMerger number of merged drawables. */
    get numMergedDrawables(): number;
    /** The StaticModelMerger number of skipped. */
    get numSkipped(): number;
    /** Merge on StaticModelMerger. */
    Merge(): boolean;
    /** Unmerge on StaticModelMerger. */
    Unmerge(): void;
    /** Set StaticModelMerger cell size. */
    SetCellSize(size: number): void;
    /** Return StaticModelMerger cell size. */
    GetCellSize(): number;
    /** Set StaticModelMerger instance threshold. */
    SetInstanceThreshold(threshold: number): void;
    /** Return StaticModelMerger instance threshold. */
    GetInstanceThreshold(): number;
    /** Set StaticModelMerger keep vertex data. */
    SetKeepVertexData(enable: boolean): void;
    /** Return StaticModelMerger keep vertex data. */
    GetKeepVertexData(): boolean;
    /** 判断是否已合并。 */
    IsMerged(): boolean;
    /** Return StaticModelMerger number of source drawables. */
    GetNumSourceDrawables(): number;
    /** Return StaticModelMerger number of merged drawables. */
    GetNumMergedDrawables(): number;
    /** Return StaticModelMerger number of skipped. */
    GetNumSkipped(): number;
    /** Return StaticModelMerger merged drawable. */
    GetMergedDrawable(index: number): MergedStaticModel;
}
/** 以 StaticModelMergerInstance 访问 StaticModelMerger 的属性和实例方法。 */
export type StaticModelMerger = StaticModelMergerInstance;
/**
 * Static sprite2D，继承自 Drawable2D。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class StaticSprite2DInstance {
    private constructor();
    /** The StaticSprite2D sprite. */
    get sprite(): ApiResources.Sprite2D;
    /** Set the StaticSprite2D sprite. */
    set sprite(value: ApiResources.Sprite2D);
    /** The StaticSprite2D blend mode. */
    get blendMode(): number;
    /** Set the StaticSprite2D blend mode. */
    set blendMode(value: number);
    /** 是否水平翻转。 */
    get flipX(): boolean;
    /** Enable or disable flip X for StaticSprite2D. */
    set flipX(value: boolean);
    /** 是否垂直翻转。 */
    get flipY(): boolean;
    /** Enable or disable flip Y for StaticSprite2D. */
    set flipY(value: boolean);
    /** Whether swap XY is enabled for StaticSprite2D. */
    get swapXY(): boolean;
    /** Enable or disable swap XY for StaticSprite2D. */
    set swapXY(value: boolean);
    /** 绘制颜色。 */
    get color(): ApiMath.Color;
    /** 设置绘制颜色。 */
    set color(value: ApiMath.Color);
    /** The StaticSprite2D alpha. */
    get alpha(): number;
    /** Set the StaticSprite2D alpha. */
    set alpha(value: number);
    /** Whether use hot spot is enabled for StaticSprite2D. */
    get useHotSpot(): boolean;
    /** Enable or disable use hot spot for StaticSprite2D. */
    set useHotSpot(value: boolean);
    /** The StaticSprite2D hot spot. */
    get hotSpot(): ApiMath.Vector2;
    /** Set the StaticSprite2D hot spot. */
    set hotSpot(value: ApiMath.Vector2);
    /** The StaticSprite2D custom material. */
    get customMaterial(): ApiResources.Material;
    /** Set the StaticSprite2D custom material. */
    set customMaterial(value: ApiResources.Material);
    /** The StaticSprite2D draw rect. */
    get drawRect(): ApiMath.Rect;
    /** Set the StaticSprite2D draw rect. */
    set drawRect(value: ApiMath.Rect);
    /** Whether use draw rect is enabled for StaticSprite2D. */
    get useDrawRect(): boolean;
    /** Enable or disable use draw rect for StaticSprite2D. */
    set useDrawRect(value: boolean);
    /** The StaticSprite2D texture rect. */
    get textureRect(): ApiMath.Rect;
    /** Set the StaticSprite2D texture rect. */
    set textureRect(value: ApiMath.Rect);
    /** Whether use texture rect is enabled for StaticSprite2D. */
    get useTextureRect(): boolean;
    /** Enable or disable use texture rect for StaticSprite2D. */
    set useTextureRect(value: boolean);
    /** Set StaticSprite2D sprite. */
    SetSprite(sprite: ApiResources.Sprite2D): void;
    /** Set StaticSprite2D blend mode. */
    SetBlendMode(mode: number): void;
    /** Set StaticSprite2D flip. */
    SetFlip(flipX: boolean, flipY: boolean, ...options: [swapXY?: boolean]): void;
    /** Set StaticSprite2D flip X. */
    SetFlipX(flipX: boolean): void;
    /** Set StaticSprite2D flip Y. */
    SetFlipY(flipY: boolean): void;
    /** Set StaticSprite2D swap XY. */
    SetSwapXY(swapXY: boolean): void;
    /** 设置当前使用的颜色。 */
    SetColor(color: ApiMath.Color): void;
    /** Set StaticSprite2D alpha. */
    SetAlpha(alpha: number): void;
    /** Set StaticSprite2D use hot spot. */
    SetUseHotSpot(useHotSpot: boolean): void;
    /** Set StaticSprite2D hot spot. */
    SetHotSpot(hotspot: ApiMath.Vector2): void;
    /** Set StaticSprite2D use draw rect. */
    SetUseDrawRect(useDrawRect: boolean): void;
    /** Set StaticSprite2D draw rect. */
    SetDrawRect(rect: ApiMath.Rect): void;
    /** Set StaticSprite2D use texture rect. */
    SetUseTextureRect(useTextureRect: boolean): void;
    /** Set StaticSprite2D texture rect. */
    SetTextureRect(rect: ApiMath.Rect): void;
    /** Set StaticSprite2D custom material. */
    SetCustomMaterial(customMaterial: ApiResources.Material): void;
    /** Return StaticSprite2D sprite. */
    GetSprite(): ApiResources.Sprite2D;
    /** Return StaticSprite2D blend mode. */
    GetBlendMode(): number;
    /** Return StaticSprite2D flip X. */
    GetFlipX(): boolean;
    /** Return StaticSprite2D flip Y. */
    GetFlipY(): boolean;
    /** Return StaticSprite2D swap XY. */
    GetSwapXY(): boolean;
    /** 返回当前使用的颜色。 */
    GetColor(): ApiMath.Color;
    /** Return StaticSprite2D alpha. */
    GetAlpha(): number;
    /** Return StaticSprite2D use hot spot. */
    GetUseHotSpot(): boolean;
    /** Return StaticSprite2D hot spot. */
    GetHotSpot(): ApiMath.Vector2;
    /** Return StaticSprite2D use draw rect. */
    GetUseDrawRect(): boolean;
    /** Return StaticSprite2D draw rect. */
    GetDrawRect(): ApiMath.Rect;
    /** Return StaticSprite2D use texture rect. */
    GetUseTextureRect(): boolean;
    /** Return StaticSprite2D texture rect. */
    GetTextureRect(): ApiMath.Rect;
    /** Return StaticSprite2D custom material. */
    GetCustomMaterial(): ApiResources.Material;
}
/** 以 StaticSprite2DInstance 访问 StaticSprite2D 的属性和实例方法。 */
export type StaticSprite2D = StaticSprite2DInstance;
/**
 * Stretchable sprite2D，继承自 StaticSprite2D。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class StretchableSprite2DInstance {
    private constructor();
    /** The StretchableSprite2D border. */
    get border(): ApiMath.IntRect;
    /** Set the StretchableSprite2D border. */
    set border(value: ApiMath.IntRect);
    /** Set StretchableSprite2D border. */
    SetBorder(border: ApiMath.IntRect): void;
    /** Return StretchableSprite2D border. */
    GetBorder(): ApiMath.IntRect;
}
/** 以 StretchableSprite2DInstance 访问 StretchableSprite2D 的属性和实例方法。 */
export type StretchableSprite2D = StretchableSprite2DInstance;
/**
 * Terrain，继承自 Component。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class TerrainInstance {
    private constructor();
    /** The Terrain patch size. */
    get patchSize(): number;
    /** Set the Terrain patch size. */
    set patchSize(value: number);
    /** The Terrain spacing. */
    get spacing(): ApiMath.Vector3;
    /** Set the Terrain spacing. */
    set spacing(value: ApiMath.Vector3);
    /** The Terrain number of vertices. */
    get numVertices(): ApiMath.IntVector2;
    /** The Terrain number of patches. */
    get numPatches(): ApiMath.IntVector2;
    /** The Terrain maximum lod levels. */
    get maxLodLevels(): number;
    /** Set the Terrain maximum lod levels. */
    set maxLodLevels(value: number);
    /** The Terrain occlusion lod level. */
    get occlusionLodLevel(): number;
    /** Set the Terrain occlusion lod level. */
    set occlusionLodLevel(value: number);
    /** Whether smoothing is enabled for Terrain. */
    get smoothing(): boolean;
    /** Enable or disable smoothing for Terrain. */
    set smoothing(value: boolean);
    /** The Terrain height map. */
    get heightMap(): ApiResources.Image;
    /** Set the Terrain height map. */
    set heightMap(value: ApiResources.Image);
    /** The Terrain material. */
    get material(): ApiResources.Material;
    /** Set the Terrain material. */
    set material(value: ApiResources.Material);
    /** The Terrain north neighbor. */
    get northNeighbor(): Terrain;
    /** Set the Terrain north neighbor. */
    set northNeighbor(value: Terrain);
    /** The Terrain south neighbor. */
    get southNeighbor(): Terrain;
    /** Set the Terrain south neighbor. */
    set southNeighbor(value: Terrain);
    /** The Terrain west neighbor. */
    get westNeighbor(): Terrain;
    /** Set the Terrain west neighbor. */
    set westNeighbor(value: Terrain);
    /** The Terrain east neighbor. */
    get eastNeighbor(): Terrain;
    /** Set the Terrain east neighbor. */
    set eastNeighbor(value: Terrain);
    /** The Terrain draw distance. */
    get drawDistance(): number;
    /** Set the Terrain draw distance. */
    set drawDistance(value: number);
    /** The Terrain shadow distance. */
    get shadowDistance(): number;
    /** Set the Terrain shadow distance. */
    set shadowDistance(value: number);
    /** The Terrain lod bias. */
    get lodBias(): number;
    /** Set the Terrain lod bias. */
    set lodBias(value: number);
    /** The Terrain view mask. */
    get viewMask(): number;
    /** Set the Terrain view mask. */
    set viewMask(value: number);
    /** The Terrain light mask. */
    get lightMask(): number;
    /** Set the Terrain light mask. */
    set lightMask(value: number);
    /** The Terrain shadow mask. */
    get shadowMask(): number;
    /** Set the Terrain shadow mask. */
    set shadowMask(value: number);
    /** The Terrain zone mask. */
    get zoneMask(): number;
    /** Set the Terrain zone mask. */
    set zoneMask(value: number);
    /** The Terrain maximum lights. */
    get maxLights(): number;
    /** Set the Terrain maximum lights. */
    set maxLights(value: number);
    /** 可见状态。 */
    get visible(): boolean;
    /** 是否投射阴影。 */
    get castShadows(): boolean;
    /** Enable or disable cast shadows for Terrain. */
    set castShadows(value: boolean);
    /** 是否充当遮挡物。 */
    get occluder(): boolean;
    /** Enable or disable occluder for Terrain. */
    set occluder(value: boolean);
    /** 是否接受遮挡剔除。 */
    get occludee(): boolean;
    /** Enable or disable occludee for Terrain. */
    set occludee(value: boolean);
    /** Set Terrain patch size. */
    SetPatchSize(size: number): void;
    /** Set Terrain spacing. */
    SetSpacing(spacing: ApiMath.Vector3): void;
    /** Set Terrain maximum lod levels. */
    SetMaxLodLevels(levels: number): void;
    /** Set Terrain occlusion lod level. */
    SetOcclusionLodLevel(level: number): void;
    /** Set Terrain smoothing. */
    SetSmoothing(enable: boolean): void;
    /** Set Terrain height map. */
    SetHeightMap(image: ApiResources.Image): boolean;
    /** 指定绘制时使用的材质。 */
    SetMaterial(material: ApiResources.Material): void;
    /** Set Terrain north neighbor. */
    SetNorthNeighbor(north: Terrain): void;
    /** Set Terrain south neighbor. */
    SetSouthNeighbor(south: Terrain): void;
    /** Set Terrain west neighbor. */
    SetWestNeighbor(west: Terrain): void;
    /** Set Terrain east neighbor. */
    SetEastNeighbor(east: Terrain): void;
    /** Set Terrain neighbors. */
    SetNeighbors(north: Terrain, south: Terrain, west: Terrain, east: Terrain): void;
    /** Set Terrain draw distance. */
    SetDrawDistance(distance: number): void;
    /** Set Terrain shadow distance. */
    SetShadowDistance(distance: number): void;
    /** Set Terrain lod bias. */
    SetLodBias(bias: number): void;
    /** Set Terrain view mask. */
    SetViewMask(mask: number): void;
    /** Set Terrain light mask. */
    SetLightMask(mask: number): void;
    /** Set Terrain shadow mask. */
    SetShadowMask(mask: number): void;
    /** Set Terrain zone mask. */
    SetZoneMask(mask: number): void;
    /** Set Terrain maximum lights. */
    SetMaxLights(num: number): void;
    /** Set Terrain cast shadows. */
    SetCastShadows(enable: boolean): void;
    /** Set Terrain occluder. */
    SetOccluder(enable: boolean): void;
    /** Set Terrain occludee. */
    SetOccludee(enable: boolean): void;
    /** Apply Terrain height map. */
    ApplyHeightMap(): void;
    /** Return Terrain patch size. */
    GetPatchSize(): number;
    /** Return Terrain spacing. */
    GetSpacing(): ApiMath.Vector3;
    /** Return Terrain number of vertices. */
    GetNumVertices(): ApiMath.IntVector2;
    /** Return Terrain number of patches. */
    GetNumPatches(): ApiMath.IntVector2;
    /** Return Terrain maximum lod levels. */
    GetMaxLodLevels(): number;
    /** Return Terrain occlusion lod level. */
    GetOcclusionLodLevel(): number;
    /** Return Terrain smoothing. */
    GetSmoothing(): boolean;
    /** Return Terrain height map. */
    GetHeightMap(): ApiResources.Image;
    /** 返回指定的渲染材质。 */
    GetMaterial(): ApiResources.Material;
    /** Return Terrain north neighbor. */
    GetNorthNeighbor(): Terrain;
    /** Return Terrain south neighbor. */
    GetSouthNeighbor(): Terrain;
    /** Return Terrain west neighbor. */
    GetWestNeighbor(): Terrain;
    /** Return Terrain east neighbor. */
    GetEastNeighbor(): Terrain;
    /** Return Terrain patch. */
    GetPatch(index: number): TerrainPatch;
    /** Return Terrain neighbor patch. */
    GetNeighborPatch(x: number, z: number): TerrainPatch;
    /** 返回垂直方向的尺寸。 */
    GetHeight(worldPosition: ApiMath.Vector3): number;
    /** Return Terrain normal. */
    GetNormal(worldPosition: ApiMath.Vector3): ApiMath.Vector3;
    /** World to height map on Terrain using worldPosition. */
    WorldToHeightMap(worldPosition: ApiMath.Vector3): ApiMath.IntVector2;
    /** Height map to world on Terrain using pixelPosition. */
    HeightMapToWorld(pixelPosition: ApiMath.IntVector2): ApiMath.Vector3;
    /** Return Terrain height data. */
    GetHeightData(): ReadonlyArray<number>;
    /** Return Terrain draw distance. */
    GetDrawDistance(): number;
    /** Return Terrain shadow distance. */
    GetShadowDistance(): number;
    /** Return Terrain lod bias. */
    GetLodBias(): number;
    /** Return Terrain view mask. */
    GetViewMask(): number;
    /** Return Terrain light mask. */
    GetLightMask(): number;
    /** Return Terrain shadow mask. */
    GetShadowMask(): number;
    /** Return Terrain zone mask. */
    GetZoneMask(): number;
    /** Return Terrain maximum lights. */
    GetMaxLights(): number;
    /** 判断当前对象是否可见。 */
    IsVisible(): boolean;
    /** Return Terrain cast shadows. */
    GetCastShadows(): boolean;
    /** 判断是否充当遮挡物。 */
    IsOccluder(): boolean;
    /** 判断是否接受遮挡剔除。 */
    IsOccludee(): boolean;
    /** Return Terrain patch XY. */
    GetPatchXY(x: number, z: number): TerrainPatchInstance;
}
/** 以 TerrainInstance 访问 Terrain 的属性和实例方法。 */
export type Terrain = TerrainInstance;
/**
 * Terrain patch，继承自 Drawable。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class TerrainPatchInstance {
    private constructor();
    /** The TerrainPatch geometry. */
    get geometry(): ApiResources.Geometry;
    /** The TerrainPatch maximum lod geometry. */
    get maxLodGeometry(): ApiResources.Geometry;
    /** The TerrainPatch occlusion geometry. */
    get occlusionGeometry(): ApiResources.Geometry;
    /** The TerrainPatch vertex buffer. */
    get vertexBuffer(): ApiResources.VertexBuffer;
    /** The TerrainPatch owner. */
    get owner(): Terrain;
    /** Set the TerrainPatch owner. */
    set owner(value: Terrain);
    /** The TerrainPatch north patch. */
    get northPatch(): TerrainPatch;
    /** The TerrainPatch south patch. */
    get southPatch(): TerrainPatch;
    /** The TerrainPatch west patch. */
    get westPatch(): TerrainPatch;
    /** The TerrainPatch east patch. */
    get eastPatch(): TerrainPatch;
    /** The TerrainPatch bounding box. */
    get boundingBox(): ApiMath.BoundingBox;
    /** Set the TerrainPatch bounding box. */
    set boundingBox(value: ApiMath.BoundingBox);
    /** The TerrainPatch coordinates. */
    get coordinates(): ApiMath.IntVector2;
    /** Set the TerrainPatch coordinates. */
    set coordinates(value: ApiMath.IntVector2);
    /** The TerrainPatch lod level. */
    get lodLevel(): number;
    /** Set TerrainPatch owner. */
    SetOwner(terrain: Terrain): void;
    /** Set TerrainPatch neighbors. */
    SetNeighbors(north: TerrainPatch, south: TerrainPatch, west: TerrainPatch, east: TerrainPatch): void;
    /** 指定绘制时使用的材质。 */
    SetMaterial(material: ApiResources.Material): void;
    /** Set TerrainPatch bounding box. */
    SetBoundingBox(box: ApiMath.BoundingBox): void;
    /** Set TerrainPatch coordinates. */
    SetCoordinates(coordinates: ApiMath.IntVector2): void;
    /** Reset TerrainPatch lod. */
    ResetLod(): void;
    /** Return TerrainPatch geometry. */
    GetGeometry(): ApiResources.Geometry;
    /** Return TerrainPatch maximum lod geometry. */
    GetMaxLodGeometry(): ApiResources.Geometry;
    /** Return TerrainPatch occlusion geometry. */
    GetOcclusionGeometry(): ApiResources.Geometry;
    /** Return TerrainPatch vertex buffer. */
    GetVertexBuffer(): ApiResources.VertexBuffer;
    /** Return TerrainPatch owner. */
    GetOwner(): Terrain;
    /** Return TerrainPatch north patch. */
    GetNorthPatch(): TerrainPatch;
    /** Return TerrainPatch south patch. */
    GetSouthPatch(): TerrainPatch;
    /** Return TerrainPatch west patch. */
    GetWestPatch(): TerrainPatch;
    /** Return TerrainPatch east patch. */
    GetEastPatch(): TerrainPatch;
    /** Return TerrainPatch coordinates. */
    GetCoordinates(): ApiMath.IntVector2;
    /** Return TerrainPatch lod level. */
    GetLodLevel(): number;
}
/** 以 TerrainPatchInstance 访问 TerrainPatch 的属性和实例方法。 */
export type TerrainPatch = TerrainPatchInstance;
/**
 * Text3D，继承自 Drawable。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class Text3DInstance {
    private constructor();
    /** The Text3D font. */
    get font(): ApiResources.Font;
    /** The Text3D material. */
    get material(): ApiResources.Material;
    /** Set the Text3D material. */
    set material(value: ApiResources.Material);
    /** The Text3D font size. */
    get fontSize(): number;
    /** Set the Text3D font size. */
    set fontSize(value: number);
    /** 显示文本。 */
    get text(): string;
    /** 设置显示文本。 */
    set text(value: string);
    /** The Text3D text alignment. */
    get textAlignment(): number;
    /** Set the Text3D text alignment. */
    set textAlignment(value: number);
    /** The Text3D horizontal alignment. */
    get horizontalAlignment(): number;
    /** Set the Text3D horizontal alignment. */
    set horizontalAlignment(value: number);
    /** The Text3D vertical alignment. */
    get verticalAlignment(): number;
    /** Set the Text3D vertical alignment. */
    set verticalAlignment(value: number);
    /** The Text3D row spacing. */
    get rowSpacing(): number;
    /** Set the Text3D row spacing. */
    set rowSpacing(value: number);
    /** 是否自动换行。 */
    get wordwrap(): boolean;
    /** Enable or disable wordwrap for Text3D. */
    set wordwrap(value: boolean);
    /** The Text3D text effect. */
    get textEffect(): number;
    /** Set the Text3D text effect. */
    set textEffect(value: number);
    /** The Text3D effect shadow offset. */
    get effectShadowOffset(): ApiMath.IntVector2;
    /** Set the Text3D effect shadow offset. */
    set effectShadowOffset(value: ApiMath.IntVector2);
    /** The Text3D effect stroke thickness. */
    get effectStrokeThickness(): number;
    /** Set the Text3D effect stroke thickness. */
    set effectStrokeThickness(value: number);
    /** Whether effect round stroke is enabled for Text3D. */
    get effectRoundStroke(): boolean;
    /** Enable or disable effect round stroke for Text3D. */
    set effectRoundStroke(value: boolean);
    /** The Text3D effect color. */
    get effectColor(): ApiMath.Color;
    /** Set the Text3D effect color. */
    set effectColor(value: ApiMath.Color);
    /** The Text3D effect depth bias. */
    get effectDepthBias(): number;
    /** Set the Text3D effect depth bias. */
    set effectDepthBias(value: number);
    /** 宽度。 */
    get width(): number;
    /** 设置宽度。 */
    set width(value: number);
    /** 绘制颜色。 */
    get color(): ApiMath.Color;
    /** 设置绘制颜色。 */
    set color(value: ApiMath.Color);
    /** 高度。 */
    get height(): number;
    /** The Text3D row height. */
    get rowHeight(): number;
    /** The Text3D number of rows. */
    get numRows(): number;
    /** The Text3D number of chars. */
    get numChars(): number;
    /** The Text3D opacity. */
    get opacity(): number;
    /** Set the Text3D opacity. */
    set opacity(value: number);
    /** 是否保持固定屏幕尺寸。 */
    get fixedScreenSize(): boolean;
    /** Enable or disable fixed screen size for Text3D. */
    set fixedScreenSize(value: boolean);
    /** The Text3D face camera mode. */
    get faceCameraMode(): number;
    /** Set the Text3D face camera mode. */
    set faceCameraMode(value: number);
    /** 设置文本绘制使用的字体。 */
    SetFont(fontName: string, ...options: [size?: number]): boolean;
    /** Set Text3D font size. */
    SetFontSize(size: number): boolean;
    /** 指定绘制时使用的材质。 */
    SetMaterial(material: ApiResources.Material): void;
    /** 设置显示文本。 */
    SetText(text: string): void;
    /** Set Text3D alignment. */
    SetAlignment(hAlign: number, vAlign: number): void;
    /** Set Text3D horizontal alignment. */
    SetHorizontalAlignment(align: number): void;
    /** Set Text3D vertical alignment. */
    SetVerticalAlignment(align: number): void;
    /** Set Text3D text alignment. */
    SetTextAlignment(align: number): void;
    /** Set Text3D row spacing. */
    SetRowSpacing(spacing: number): void;
    /** Set Text3D wordwrap. */
    SetWordwrap(enable: boolean): void;
    /** Set Text3D text effect. */
    SetTextEffect(textEffect: number): void;
    /** Set Text3D effect shadow offset. */
    SetEffectShadowOffset(offset: ApiMath.IntVector2): void;
    /** Set Text3D effect stroke thickness. */
    SetEffectStrokeThickness(thickness: number): void;
    /** Set Text3D effect round stroke. */
    SetEffectRoundStroke(roundStroke: boolean): void;
    /** Set Text3D effect color. */
    SetEffectColor(effectColor: ApiMath.Color): void;
    /** Set Text3D effect depth bias. */
    SetEffectDepthBias(bias: number): void;
    /** Set Text3D width. */
    SetWidth(width: number): void;
    /** 设置当前使用的颜色。 */
    SetColor(color: ApiMath.Color): void;
    /** Set Text3D opacity. */
    SetOpacity(opacity: number): void;
    /** Set Text3D fixed screen size. */
    SetFixedScreenSize(enable: boolean): void;
    /** Set Text3D face camera mode. */
    SetFaceCameraMode(mode: number): void;
    /** Return Text3D font. */
    GetFont(): ApiResources.Font;
    /** 返回指定的渲染材质。 */
    GetMaterial(): ApiResources.Material;
    /** Return Text3D font size. */
    GetFontSize(): number;
    /** 读取当前显示的文本。 */
    GetText(): string;
    /** Return Text3D text alignment. */
    GetTextAlignment(): number;
    /** Return Text3D horizontal alignment. */
    GetHorizontalAlignment(): number;
    /** Return Text3D vertical alignment. */
    GetVerticalAlignment(): number;
    /** Return Text3D row spacing. */
    GetRowSpacing(): number;
    /** Return Text3D wordwrap. */
    GetWordwrap(): boolean;
    /** Return Text3D text effect. */
    GetTextEffect(): number;
    /** Return Text3D effect shadow offset. */
    GetEffectShadowOffset(): ApiMath.IntVector2;
    /** Return Text3D effect stroke thickness. */
    GetEffectStrokeThickness(): number;
    /** Return Text3D effect round stroke. */
    GetEffectRoundStroke(): boolean;
    /** Return Text3D effect color. */
    GetEffectColor(): ApiMath.Color;
    /** Return Text3D effect depth bias. */
    GetEffectDepthBias(): number;
    /** 返回水平方向的尺寸。 */
    GetWidth(): number;
    /** 返回垂直方向的尺寸。 */
    GetHeight(): number;
    /** Return Text3D row height. */
    GetRowHeight(): number;
    /** Return Text3D number of rows. */
    GetNumRows(): number;
    /** Return Text3D number of chars. */
    GetNumChars(): number;
    /** Return Text3D row width. */
    GetRowWidth(index: number): number;
    /** Return Text3D char position. */
    GetCharPosition(index: number): ApiMath.Vector2;
    /** Return Text3D char size. */
    GetCharSize(index: number): ApiMath.Vector2;
    /** 返回当前使用的颜色。 */
    GetColor(corner: number): ApiMath.Color;
    /** Return Text3D opacity. */
    GetOpacity(): number;
    /** 判断是否保持固定屏幕尺寸。 */
    IsFixedScreenSize(): boolean;
    /** Return Text3D face camera mode. */
    GetFaceCameraMode(): number;
    /** 创建使用默认参数的 Text3D。 */
    static new(): Text3D;
    /** Set Text3D color by corner and color. */
    SetColorByCornerAndColor(corner: number, color: ApiMath.Color): void;
    /** Set Text3D font by font. */
    SetFontByFont(font: ApiResources.Font, ...options: [size?: number]): boolean;
}
/** 以 Text3DInstance 访问 Text3D 的属性和实例方法。 */
export type Text3D = Text3DInstance;
/** 创建使用默认参数的 Text3D。 */
export declare function Text3D(): Text3D;
/**
 * Tile map2D，继承自 Component。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class TileMap2DInstance {
    private constructor();
    /** The TileMap2D tmx file. */
    get tmxFile(): ApiResources.TmxFile2D;
    /** Set the TileMap2D tmx file. */
    set tmxFile(value: ApiResources.TmxFile2D);
    /** The TileMap2D info. */
    get info(): ApiResources.TileMapInfo2D;
    /** The TileMap2D number of layers. */
    get numLayers(): number;
    /** Set TileMap2D tmx file. */
    SetTmxFile(tmxFile: ApiResources.TmxFile2D): void;
    /** Return TileMap2D tmx file. */
    GetTmxFile(): ApiResources.TmxFile2D;
    /** Return TileMap2D info. */
    GetInfo(): ApiResources.TileMapInfo2D;
    /** Return TileMap2D number of layers. */
    GetNumLayers(): number;
    /** Return TileMap2D layer. */
    GetLayer(index: number): TileMapLayer2D;
    /** Tile index to position on TileMap2D using x, y. */
    TileIndexToPosition(x: number, y: number): ApiMath.Vector2;
    /**
     * Convert world position to tile index (returns 3 values: success, x, y)
     * Note: In Lua, output parameters (int*) become additional return values
     * @param position - World position
     * @returns True if position is within map bounds、Tile x index (0 if out of bounds)、Tile y index (0 if out of bounds)
     */
    PositionToTileIndex(position: ApiMath.Vector2): [boolean, number, number];
}
/** 以 TileMap2DInstance 访问 TileMap2D 的属性和实例方法。 */
export type TileMap2D = TileMap2DInstance;
/**
 * Tile map layer2D，继承自 Component。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class TileMapLayer2DInstance {
    private constructor();
    /** The TileMapLayer2D draw order. */
    get drawOrder(): number;
    /** Set the TileMapLayer2D draw order. */
    set drawOrder(value: number);
    /** 可见状态。 */
    get visible(): boolean;
    /** 设置可见状态。 */
    set visible(value: boolean);
    /** The TileMapLayer2D layer type. */
    get layerType(): number;
    /** 宽度。 */
    get width(): number;
    /** 高度。 */
    get height(): number;
    /** The TileMapLayer2D number of objects. */
    get numObjects(): number;
    /** The TileMapLayer2D image node. */
    get imageNode(): Node;
    /** Set TileMapLayer2D draw order. */
    SetDrawOrder(drawOrder: number): void;
    /** 控制当前对象是否可见。 */
    SetVisible(visible: boolean): void;
    /** Return TileMapLayer2D draw order. */
    GetDrawOrder(): number;
    /** 判断当前对象是否可见。 */
    IsVisible(): boolean;
    /** Check for property on TileMapLayer2D. */
    HasProperty(name: string): boolean;
    /** Return TileMapLayer2D property. */
    GetProperty(name: string): string;
    /** Return TileMapLayer2D layer type. */
    GetLayerType(): number;
    /** 返回水平方向的尺寸。 */
    GetWidth(): number;
    /** 返回垂直方向的尺寸。 */
    GetHeight(): number;
    /** Return TileMapLayer2D tile node. */
    GetTileNode(x: number, y: number): Node;
    /** Return TileMapLayer2D tile. */
    GetTile(x: number, y: number): ApiResources.Tile2D;
    /** Return TileMapLayer2D number of objects. */
    GetNumObjects(): number;
    /** Return TileMapLayer2D object. */
    GetObject(index: number): ApiResources.TileMapObject2D;
    /** Return TileMapLayer2D object node. */
    GetObjectNode(index: number): Node;
    /** Return TileMapLayer2D image node. */
    GetImageNode(): Node;
}
/** 以 TileMapLayer2DInstance 访问 TileMapLayer2D 的属性和实例方法。 */
export type TileMapLayer2D = TileMapLayer2DInstance;
/**
 * UI component，继承自 Component。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class UIComponentInstance {
    private constructor();
    /** The UIComponent root. */
    get root(): UIElement;
    /** The UIComponent material. */
    get material(): ApiResources.Material;
    /** The UIComponent texture. */
    get texture(): ApiResources.Texture2D;
    /** 获取层级的根对象。 */
    GetRoot(): UIElement;
    /** 返回指定的渲染材质。 */
    GetMaterial(): ApiResources.Material;
    /** 读取绑定的纹理资源。 */
    GetTexture(): ApiResources.Texture2D;
    /** 创建使用默认参数的 UIComponent。 */
    static new(): UIComponent;
}
/** 以 UIComponentInstance 访问 UIComponent 的属性和实例方法。 */
export type UIComponent = UIComponentInstance;
/** 创建使用默认参数的 UIComponent。 */
export declare function UIComponent(): UIComponent;
/**
 * Volumetric cloud，继承自 Component。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class VolumetricCloudInstance {
    private constructor();
    /** The VolumetricCloud layer bottom altitude. */
    get layerBottomAltitude(): number;
    /** Set the VolumetricCloud layer bottom altitude. */
    set layerBottomAltitude(value: number);
    /** The VolumetricCloud layer height. */
    get layerHeight(): number;
    /** Set the VolumetricCloud layer height. */
    set layerHeight(value: number);
    /** The VolumetricCloud planet radius. */
    get planetRadius(): number;
    /** Set the VolumetricCloud planet radius. */
    set planetRadius(value: number);
    /** The VolumetricCloud planet center. */
    get planetCenter(): ApiMath.Vector3;
    /** Set the VolumetricCloud planet center. */
    set planetCenter(value: ApiMath.Vector3);
    /** The VolumetricCloud tracing start distance. */
    get tracingStartDistance(): number;
    /** Set the VolumetricCloud tracing start distance. */
    set tracingStartDistance(value: number);
    /** The VolumetricCloud tracing maximum distance. */
    get tracingMaxDistance(): number;
    /** Set the VolumetricCloud tracing maximum distance. */
    set tracingMaxDistance(value: number);
    /** The VolumetricCloud ground albedo. */
    get groundAlbedo(): ApiMath.Color;
    /** Set the VolumetricCloud ground albedo. */
    set groundAlbedo(value: ApiMath.Color);
    /** The VolumetricCloud sky light bottom occlusion. */
    get skyLightBottomOcclusion(): number;
    /** Set the VolumetricCloud sky light bottom occlusion. */
    set skyLightBottomOcclusion(value: number);
    /** The VolumetricCloud density scale. */
    get densityScale(): number;
    /** Set the VolumetricCloud density scale. */
    set densityScale(value: number);
    /** The VolumetricCloud albedo. */
    get albedo(): ApiMath.Color;
    /** Set the VolumetricCloud albedo. */
    set albedo(value: ApiMath.Color);
    /** The VolumetricCloud emissive. */
    get emissive(): ApiMath.Color;
    /** Set the VolumetricCloud emissive. */
    set emissive(value: ApiMath.Color);
    /** The VolumetricCloud phase G. */
    get phaseG(): number;
    /** Set the VolumetricCloud phase G. */
    set phaseG(value: number);
    /** The VolumetricCloud phase G2. */
    get phaseG2(): number;
    /** Set the VolumetricCloud phase G2. */
    set phaseG2(value: number);
    /** The VolumetricCloud phase blend. */
    get phaseBlend(): number;
    /** Set the VolumetricCloud phase blend. */
    set phaseBlend(value: number);
    /** The VolumetricCloud multi scattering. */
    get multiScattering(): number;
    /** Set the VolumetricCloud multi scattering. */
    set multiScattering(value: number);
    /** The VolumetricCloud multi scattering occlusion. */
    get multiScatteringOcclusion(): number;
    /** Set the VolumetricCloud multi scattering occlusion. */
    set multiScatteringOcclusion(value: number);
    /** The VolumetricCloud multi scattering eccentricity. */
    get multiScatteringEccentricity(): number;
    /** Set the VolumetricCloud multi scattering eccentricity. */
    set multiScatteringEccentricity(value: number);
    /** The VolumetricCloud multi scattering octaves. */
    get multiScatteringOctaves(): number;
    /** Set the VolumetricCloud multi scattering octaves. */
    set multiScatteringOctaves(value: number);
    /** Whether ground contribution is enabled for VolumetricCloud. */
    get groundContribution(): boolean;
    /** Enable or disable ground contribution for VolumetricCloud. */
    set groundContribution(value: boolean);
    /** The VolumetricCloud cloud global scale. */
    get cloudGlobalScale(): number;
    /** Set the VolumetricCloud cloud global scale. */
    set cloudGlobalScale(value: number);
    /** The VolumetricCloud cloud global coverage. */
    get cloudGlobalCoverage(): number;
    /** Set the VolumetricCloud cloud global coverage. */
    set cloudGlobalCoverage(value: number);
    /** The VolumetricCloud view sample count scale. */
    get viewSampleCountScale(): number;
    /** Set the VolumetricCloud view sample count scale. */
    set viewSampleCountScale(value: number);
    /** The VolumetricCloud shadow sample count scale. */
    get shadowSampleCountScale(): number;
    /** Set the VolumetricCloud shadow sample count scale. */
    set shadowSampleCountScale(value: number);
    /** The VolumetricCloud shadow tracing distance. */
    get shadowTracingDistance(): number;
    /** Set the VolumetricCloud shadow tracing distance. */
    set shadowTracingDistance(value: number);
    /** The VolumetricCloud tracing start maximum distance. */
    get tracingStartMaxDistance(): number;
    /** Set the VolumetricCloud tracing start maximum distance. */
    set tracingStartMaxDistance(value: number);
    /** Whether tracing maximum distance from camera is enabled for VolumetricCloud. */
    get tracingMaxDistanceFromCamera(): boolean;
    /** Enable or disable tracing maximum distance from camera for VolumetricCloud. */
    set tracingMaxDistanceFromCamera(value: boolean);
    /** The VolumetricCloud conservative density. */
    get conservativeDensity(): number;
    /** Set the VolumetricCloud conservative density. */
    set conservativeDensity(value: number);
    /** Whether grayscale lighting is enabled for VolumetricCloud. */
    get grayscaleLighting(): boolean;
    /** Enable or disable grayscale lighting for VolumetricCloud. */
    set grayscaleLighting(value: boolean);
    /** The VolumetricCloud wind velocity. */
    get windVelocity(): ApiMath.Vector2;
    /** Set the VolumetricCloud wind velocity. */
    set windVelocity(value: ApiMath.Vector2);
    /** The VolumetricCloud weather time. */
    get weatherTime(): number;
    /** Set the VolumetricCloud weather time. */
    set weatherTime(value: number);
    /** Whether per sample atmosphere transmittance is enabled for VolumetricCloud. */
    get perSampleAtmosphereTransmittance(): boolean;
    /** Enable or disable per sample atmosphere transmittance for VolumetricCloud. */
    set perSampleAtmosphereTransmittance(value: boolean);
    /** Whether aerial perspective is enabled for VolumetricCloud. */
    get aerialPerspectiveEnabled(): boolean;
    /** Enable or disable aerial perspective for VolumetricCloud. */
    set aerialPerspectiveEnabled(value: boolean);
    /** Whether cloud shadow is enabled for VolumetricCloud. */
    get cloudShadowEnabled(): boolean;
    /** Enable or disable cloud shadow for VolumetricCloud. */
    set cloudShadowEnabled(value: boolean);
    /** UE CloudShadowExtent in meters for the primary sun (default 150000). */
    get cloudShadowExtent(): number;
    /** Set cloud shadow extent for VolumetricCloud. UE CloudShadowExtent in meters for the primary sun (default 150000). */
    set cloudShadowExtent(value: number);
    /** Whether sky AO is enabled for VolumetricCloud. */
    get skyAOEnabled(): boolean;
    /** Enable or disable sky AO for VolumetricCloud. */
    set skyAOEnabled(value: boolean);
    /** Whether render in main pass is enabled for VolumetricCloud. */
    get renderInMainPass(): boolean;
    /** Enable or disable render in main pass for VolumetricCloud. */
    set renderInMainPass(value: boolean);
    /** The VolumetricCloud stop tracing transmittance. */
    get stopTracingTransmittance(): number;
    /** Set the VolumetricCloud stop tracing transmittance. */
    set stopTracingTransmittance(value: number);
    /** The VolumetricCloud sky lighting mode. */
    get skyLightingMode(): number;
    /** Set the VolumetricCloud sky lighting mode. */
    set skyLightingMode(value: number);
    /** The VolumetricCloud height profile. */
    get heightProfile(): ApiResources.Texture2D;
    /** Set the VolumetricCloud height profile. */
    set heightProfile(value: ApiResources.Texture2D);
    /** The VolumetricCloud weather map. */
    get weatherMap(): ApiResources.Texture2D;
    /** Set the VolumetricCloud weather map. */
    set weatherMap(value: ApiResources.Texture2D);
    /** The VolumetricCloud shape noise. */
    get shapeNoise(): ApiResources.Texture3D;
    /** Set the VolumetricCloud shape noise. */
    set shapeNoise(value: ApiResources.Texture3D);
    /** Custom shader_type cloud material. */
    get material(): ApiResources.Material;
    /** Set material for VolumetricCloud. Custom shader_type cloud material. */
    set material(value: ApiResources.Material);
    /** Set VolumetricCloud layer bottom altitude. */
    SetLayerBottomAltitude(altitude: number): void;
    /** Return VolumetricCloud layer bottom altitude. */
    GetLayerBottomAltitude(): number;
    /** Set VolumetricCloud layer height. */
    SetLayerHeight(height: number): void;
    /** Return VolumetricCloud layer height. */
    GetLayerHeight(): number;
    /** Set VolumetricCloud planet radius. */
    SetPlanetRadius(radius: number): void;
    /** Return VolumetricCloud planet radius. */
    GetPlanetRadius(): number;
    /** Set VolumetricCloud planet center. */
    SetPlanetCenter(center: ApiMath.Vector3): void;
    /** Return VolumetricCloud planet center. */
    GetPlanetCenter(): ApiMath.Vector3;
    /** Set VolumetricCloud tracing start distance. */
    SetTracingStartDistance(distance: number): void;
    /** Return VolumetricCloud tracing start distance. */
    GetTracingStartDistance(): number;
    /** Set VolumetricCloud tracing maximum distance. */
    SetTracingMaxDistance(distance: number): void;
    /** Return VolumetricCloud tracing maximum distance. */
    GetTracingMaxDistance(): number;
    /** Set VolumetricCloud ground albedo. */
    SetGroundAlbedo(color: ApiMath.Color): void;
    /** Return VolumetricCloud ground albedo. */
    GetGroundAlbedo(): ApiMath.Color;
    /** Set VolumetricCloud sky light bottom occlusion. */
    SetSkyLightBottomOcclusion(value: number): void;
    /** Return VolumetricCloud sky light bottom occlusion. */
    GetSkyLightBottomOcclusion(): number;
    /** Set VolumetricCloud density scale. */
    SetDensityScale(value: number): void;
    /** Return VolumetricCloud density scale. */
    GetDensityScale(): number;
    /** Set VolumetricCloud albedo. */
    SetAlbedo(color: ApiMath.Color): void;
    /** Return VolumetricCloud albedo. */
    GetAlbedo(): ApiMath.Color;
    /** Set VolumetricCloud emissive. */
    SetEmissive(color: ApiMath.Color): void;
    /** Return VolumetricCloud emissive. */
    GetEmissive(): ApiMath.Color;
    /** Set VolumetricCloud phase G. */
    SetPhaseG(value: number): void;
    /** Return VolumetricCloud phase G. */
    GetPhaseG(): number;
    /** Set VolumetricCloud phase G2. */
    SetPhaseG2(value: number): void;
    /** Return VolumetricCloud phase G2. */
    GetPhaseG2(): number;
    /** Set VolumetricCloud phase blend. */
    SetPhaseBlend(value: number): void;
    /** Return VolumetricCloud phase blend. */
    GetPhaseBlend(): number;
    /** Set VolumetricCloud multi scattering. */
    SetMultiScattering(value: number): void;
    /** Return VolumetricCloud multi scattering. */
    GetMultiScattering(): number;
    /** Set VolumetricCloud multi scattering occlusion. */
    SetMultiScatteringOcclusion(value: number): void;
    /** Return VolumetricCloud multi scattering occlusion. */
    GetMultiScatteringOcclusion(): number;
    /** Set VolumetricCloud multi scattering eccentricity. */
    SetMultiScatteringEccentricity(value: number): void;
    /** Return VolumetricCloud multi scattering eccentricity. */
    GetMultiScatteringEccentricity(): number;
    /** Set VolumetricCloud multi scattering octaves. */
    SetMultiScatteringOctaves(value: number): void;
    /** Return VolumetricCloud multi scattering octaves. */
    GetMultiScatteringOctaves(): number;
    /** Set VolumetricCloud ground contribution. */
    SetGroundContribution(value: boolean): void;
    /** Return VolumetricCloud ground contribution. */
    GetGroundContribution(): boolean;
    /** Set VolumetricCloud cloud global scale. */
    SetCloudGlobalScale(value: number): void;
    /** Return VolumetricCloud cloud global scale. */
    GetCloudGlobalScale(): number;
    /** Set VolumetricCloud cloud global coverage. */
    SetCloudGlobalCoverage(value: number): void;
    /** Return VolumetricCloud cloud global coverage. */
    GetCloudGlobalCoverage(): number;
    /** Set VolumetricCloud view sample count scale. */
    SetViewSampleCountScale(value: number): void;
    /** Return VolumetricCloud view sample count scale. */
    GetViewSampleCountScale(): number;
    /** Set VolumetricCloud shadow sample count scale. */
    SetShadowSampleCountScale(value: number): void;
    /** Return VolumetricCloud shadow sample count scale. */
    GetShadowSampleCountScale(): number;
    /** Set VolumetricCloud shadow tracing distance. */
    SetShadowTracingDistance(value: number): void;
    /** Return VolumetricCloud shadow tracing distance. */
    GetShadowTracingDistance(): number;
    /** Set VolumetricCloud tracing start maximum distance. */
    SetTracingStartMaxDistance(value: number): void;
    /** Return VolumetricCloud tracing start maximum distance. */
    GetTracingStartMaxDistance(): number;
    /** Set VolumetricCloud tracing maximum distance from camera. */
    SetTracingMaxDistanceFromCamera(value: boolean): void;
    /** Return VolumetricCloud tracing maximum distance from camera. */
    GetTracingMaxDistanceFromCamera(): boolean;
    /** Set VolumetricCloud conservative density. */
    SetConservativeDensity(value: number): void;
    /** Return VolumetricCloud conservative density. */
    GetConservativeDensity(): number;
    /** Set VolumetricCloud grayscale lighting. */
    SetGrayscaleLighting(enable: boolean): void;
    /** Return VolumetricCloud grayscale lighting. */
    GetGrayscaleLighting(): boolean;
    /** Set VolumetricCloud wind velocity. */
    SetWindVelocity(velocity: ApiMath.Vector2): void;
    /** Return VolumetricCloud wind velocity. */
    GetWindVelocity(): ApiMath.Vector2;
    /** Set VolumetricCloud weather time. */
    SetWeatherTime(time: number): void;
    /** Return VolumetricCloud weather time. */
    GetWeatherTime(): number;
    /** Set VolumetricCloud per sample atmosphere transmittance. */
    SetPerSampleAtmosphereTransmittance(enable: boolean): void;
    /** Return VolumetricCloud per sample atmosphere transmittance. */
    GetPerSampleAtmosphereTransmittance(): boolean;
    /** Set VolumetricCloud aerial perspective enabled. */
    SetAerialPerspectiveEnabled(enable: boolean): void;
    /** Return VolumetricCloud aerial perspective enabled. */
    GetAerialPerspectiveEnabled(): boolean;
    /** Set VolumetricCloud cloud shadow enabled. */
    SetCloudShadowEnabled(enable: boolean): void;
    /** Return VolumetricCloud cloud shadow enabled. */
    GetCloudShadowEnabled(): boolean;
    /** Set the primary sun shadow extent in meters, clamped to at least 1000 meters. */
    SetCloudShadowExtent(extent: number): void;
    /** Return the primary sun shadow extent in meters; smaller values improve local detail. */
    GetCloudShadowExtent(): number;
    /** Set VolumetricCloud sky AO enabled. */
    SetSkyAOEnabled(enable: boolean): void;
    /** Return VolumetricCloud sky AO enabled. */
    GetSkyAOEnabled(): boolean;
    /** Set VolumetricCloud render in main pass. */
    SetRenderInMainPass(enable: boolean): void;
    /** Return VolumetricCloud render in main pass. */
    GetRenderInMainPass(): boolean;
    /** Set VolumetricCloud stop tracing transmittance. */
    SetStopTracingTransmittance(value: number): void;
    /** Return VolumetricCloud stop tracing transmittance. */
    GetStopTracingTransmittance(): number;
    /** Set VolumetricCloud sky lighting mode. */
    SetSkyLightingMode(mode: number): void;
    /** Return VolumetricCloud sky lighting mode. */
    GetSkyLightingMode(): number;
    /** Set VolumetricCloud height profile. */
    SetHeightProfile(texture: ApiResources.Texture2D): void;
    /** Return VolumetricCloud height profile. */
    GetHeightProfile(): ApiResources.Texture2D;
    /** Set VolumetricCloud weather map. */
    SetWeatherMap(texture: ApiResources.Texture2D): void;
    /** Return VolumetricCloud weather map. */
    GetWeatherMap(): ApiResources.Texture2D;
    /** Set VolumetricCloud shape noise. */
    SetShapeNoise(texture: ApiResources.Texture3D): void;
    /** Return VolumetricCloud shape noise. */
    GetShapeNoise(): ApiResources.Texture3D;
    /** Replace the built-in cloud with a Material bound to a shader_type cloud SurfaceShader. */
    SetMaterial(material: ApiResources.Material): void;
    /**
     * Return the assigned cloud material, or Lua nil for the built-in cloud.
     * 封装要求返回有效对象，原生返回空值时会触发 SDK 返回值检查。
     */
    GetMaterial(): ApiResources.Material;
}
/** 以 VolumetricCloudInstance 访问 VolumetricCloud 的属性和实例方法。 */
export type VolumetricCloud = VolumetricCloudInstance;
/**
 * Voxel assembly，继承自 Component。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class VoxelAssemblyInstance {
    private constructor();
    /** The VoxelAssembly volume count. */
    get volumeCount(): number;
    /** 刚体质量。 */
    get mass(): number;
    /** The VoxelAssembly root volume. */
    get rootVolume(): VoxelVolume;
    /** Set the VoxelAssembly root volume. */
    set rootVolume(value: VoxelVolume);
    /** 线速度。 */
    get linearVelocity(): ApiMath.Vector3;
    /** 设置线速度。 */
    set linearVelocity(value: ApiMath.Vector3);
    /** 角速度。 */
    get angularVelocity(): ApiMath.Vector3;
    /** 设置角速度。 */
    set angularVelocity(value: ApiMath.Vector3);
    /** The VoxelAssembly linear damping. */
    get linearDamping(): number;
    /** Set the VoxelAssembly linear damping. */
    set linearDamping(value: number);
    /** The VoxelAssembly angular damping. */
    get angularDamping(): number;
    /** Set the VoxelAssembly angular damping. */
    set angularDamping(value: number);
    /** The VoxelAssembly gravity factor. */
    get gravityFactor(): number;
    /** Set the VoxelAssembly gravity factor. */
    set gravityFactor(value: number);
    /** 是否受重力影响。 */
    get useGravity(): boolean;
    /** Enable or disable use gravity for VoxelAssembly. */
    set useGravity(value: boolean);
    /** Whether ccd is enabled for VoxelAssembly. */
    get ccdEnabled(): boolean;
    /** Enable or disable ccd for VoxelAssembly. */
    set ccdEnabled(value: boolean);
    /**
     * Add a finalized standalone dynamic volume. Repeated additions share one
     * compound rebuild at the next physics safe point.
     */
    AddVolume(volume: VoxelVolume): boolean;
    /** Return true if the volume belongs to this assembly. */
    ContainsVolume(volume: VoxelVolume): boolean;
    /** Return volume count. */
    GetVolumeCount(): number;
    /** Return volume. */
    GetVolume(index: number): VoxelVolume;
    /** Select the member Node that defines the stable gameplay transform of the assembly. */
    SetRootVolume(volume: VoxelVolume): void;
    /** Return root volume. */
    GetRootVolume(): VoxelVolume;
    /** Replace the shared body with one standalone dynamic body per member. */
    Dissolve(): void;
    /** Rigid-body façade. All values are world-space and operate on the shared body. */
    ApplyForce(force: ApiMath.Vector3): void;
    /** Apply impulse in newton-seconds. */
    ApplyImpulse(impulse: ApiMath.Vector3): void;
    /** Apply torque in newton-metres. */
    ApplyTorque(torque: ApiMath.Vector3): void;
    /** Apply angular impulse in newton-metre-seconds. */
    ApplyTorqueImpulse(impulse: ApiMath.Vector3): void;
    /** Clear accumulated force and torque without clearing velocity. */
    ResetForces(): void;
    /** Return world-space velocity at the specified world-space point. */
    GetVelocityAtPoint(worldPosition: ApiMath.Vector3): ApiMath.Vector3;
    /** Density-derived mass summed over all current members. There is intentionally no SetMass. */
    GetMass(): number;
    /** Return linear velocity in world space, in metres per second. */
    GetLinearVelocity(): ApiMath.Vector3;
    /** Set linear velocity in world space, in metres per second. */
    SetLinearVelocity(velocity: ApiMath.Vector3): void;
    /** Return angular velocity in world space, in radians per second. */
    GetAngularVelocity(): ApiMath.Vector3;
    /** Set angular velocity in world space, in radians per second. */
    SetAngularVelocity(velocity: ApiMath.Vector3): void;
    /** Set linear damping. */
    SetLinearDamping(damping: number): void;
    /** Return linear damping. */
    GetLinearDamping(): number;
    /** Set angular damping. */
    SetAngularDamping(damping: number): void;
    /** Return angular damping. */
    GetAngularDamping(): number;
    /** Set gravity factor. */
    SetGravityFactor(factor: number): void;
    /** Return gravity factor. */
    GetGravityFactor(): number;
    /** Set use gravity. */
    SetUseGravity(enable: boolean): void;
    /** Return true if gravity affects the shared body. */
    GetUseGravity(): boolean;
    /** Set ccd enabled. */
    SetCcdEnabled(enable: boolean): void;
    /** Return true if continuous collision detection is enabled. */
    IsCcdEnabled(): boolean;
    /** Wake the solver body. */
    Activate(): void;
    /** Return whether the assembly's shared rigid body is active (not sleeping). */
    IsActive(): boolean;
    /**
     * Configure the intact reaction force and torque thresholds used by automatic member detachment.
     * Remaining voxel occupancy weakens these thresholds after damage. A positive finite
     * threshold enables that channel; non-positive values disable it.
     */
    SetMemberBreakThreshold(volume: VoxelVolume, breakForce: number, breakTorque: number): void;
    /** Make both break channels infinitely strong again. */
    ClearMemberBreakThreshold(volume: VoxelVolume): void;
    /** Whether at least one finite positive force or torque threshold is configured. */
    IsMemberBreakable(volume: VoxelVolume): boolean;
    /** Return the latest post-step reaction estimate and normalized break factor. */
    GetMemberStress(volume: VoxelVolume): VoxelMemberStress;
    /**
     * Detach a member as a standalone body. newRoot is required only when the caller wants to
     * override deterministic root selection after removing the current root.
     */
    RemoveVolume(...args: [volume: VoxelVolume]): boolean;
    /**
     * Detach a member as a standalone body. newRoot is required only when the caller wants to
     * override deterministic root selection after removing the current root.
     */
    RemoveVolume(...args: [volume: VoxelVolume, newRoot: VoxelVolume]): boolean;
    /** Apply force in newtons at the specified world-space position. */
    ApplyForceByVector3(force: ApiMath.Vector3, worldPosition: ApiMath.Vector3): void;
    /** Apply impulse in newton-seconds. */
    ApplyImpulseByVector3(impulse: ApiMath.Vector3, worldPosition: ApiMath.Vector3): void;
}
/** 以 VoxelAssemblyInstance 访问 VoxelAssembly 的属性和实例方法。 */
export type VoxelAssembly = VoxelAssemblyInstance;
/**
 * Voxel character controller，继承自 Component。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class VoxelCharacterControllerInstance {
    private constructor();
    /** Character collision category bits; default 1. With mask 0xffffffff, defaults bypass volume layer/mask checks. */
    get collisionLayer(): number;
    /** Set collision layer for VoxelCharacterController. Character collision category bits; default 1. With mask 0xffffffff, defaults bypass volume layer/mask checks. */
    set collisionLayer(value: number);
    /** Accepted VoxelVolume layers; default 0xffffffff. Zero disables body contacts, including ground support. Custom filtering is enabled only while layer or mask differs from its default. */
    get collisionMask(): number;
    /** Set collision mask for VoxelCharacterController. Accepted VoxelVolume layers; default 0xffffffff. Zero disables body contacts, including ground support. Custom filtering is enabled only while layer or mask differs from its default. */
    set collisionMask(value: number);
    /** 高度。 */
    get height(): number;
    /** 设置高度。 */
    set height(value: number);
    /** 半径。 */
    get radius(): number;
    /** 设置半径。 */
    set radius(value: number);
    /** The VoxelCharacterController support radius. */
    get supportRadius(): number;
    /** Set the VoxelCharacterController support radius. */
    set supportRadius(value: number);
    /** The VoxelCharacterController gravity factor. */
    get gravityFactor(): number;
    /** Set the VoxelCharacterController gravity factor. */
    set gravityFactor(value: number);
    /** 刚体质量。 */
    get mass(): number;
    /** 设置刚体质量。 */
    set mass(value: number);
    /** The VoxelCharacterController maximum strength. */
    get maxStrength(): number;
    /** Set the VoxelCharacterController maximum strength. */
    set maxStrength(value: number);
    /** The VoxelCharacterController jump speed. */
    get jumpSpeed(): number;
    /** Set the VoxelCharacterController jump speed. */
    set jumpSpeed(value: number);
    /** The VoxelCharacterController maximum slope angle. */
    get maxSlopeAngle(): number;
    /** Set the VoxelCharacterController maximum slope angle. */
    set maxSlopeAngle(value: number);
    /** The VoxelCharacterController step height. */
    get stepHeight(): number;
    /** Set the VoxelCharacterController step height. */
    set stepHeight(value: number);
    /** The VoxelCharacterController stick to floor distance. */
    get stickToFloorDistance(): number;
    /** Set the VoxelCharacterController stick to floor distance. */
    set stickToFloorDistance(value: number);
    /** The VoxelCharacterController penetration recovery speed. */
    get penetrationRecoverySpeed(): number;
    /** Set the VoxelCharacterController penetration recovery speed. */
    set penetrationRecoverySpeed(value: number);
    /** Whether enhanced internal edge removal is enabled for VoxelCharacterController. */
    get enhancedInternalEdgeRemoval(): boolean;
    /** Enable or disable enhanced internal edge removal for VoxelCharacterController. */
    set enhancedInternalEdgeRemoval(value: boolean);
    /** The VoxelCharacterController maximum number of hits. */
    get maxNumHits(): number;
    /** Set the VoxelCharacterController maximum number of hits. */
    set maxNumHits(value: number);
    /** The VoxelCharacterController desired velocity. */
    get desiredVelocity(): ApiMath.Vector3;
    /** Set the VoxelCharacterController desired velocity. */
    set desiredVelocity(value: ApiMath.Vector3);
    /** 线速度。 */
    get linearVelocity(): ApiMath.Vector3;
    /** 设置线速度。 */
    set linearVelocity(value: ApiMath.Vector3);
    /** 是否接触地面。 */
    get onGround(): boolean;
    /** The VoxelCharacterController ground state. */
    get groundState(): number;
    /** The VoxelCharacterController ground normal. */
    get groundNormal(): ApiMath.Vector3;
    /** The VoxelCharacterController ground velocity. */
    get groundVelocity(): ApiMath.Vector3;
    /** 是否处于游泳状态。 */
    get swimming(): boolean;
    /** Whether maximum hits exceeded is enabled for VoxelCharacterController. */
    get maxHitsExceeded(): boolean;
    /** 是否已创建。 */
    get created(): boolean;
    /** Queue a jump using the configured jump speed. */
    Jump(): void;
    /** Teleport both the virtual character and its Node. Position is at the feet. */
    Teleport(worldPosition: ApiMath.Vector3): void;
    /**
     * Set the character's collision category bits. Default is 1. When layer is 1 and mask is
     * M_MAX_UNSIGNED, preserve legacy collisions without checking VoxelVolume layer/mask bits.
     * Existing body-layer exclusions still apply.
     * Otherwise, both the volume's mask and the character's mask must accept the other's layer.
     */
    SetCollisionLayer(layer: number): void;
    /** Return the character's collision category bits. */
    GetCollisionLayer(): number;
    /**
     * Set accepted VoxelVolume collision layers. Default is M_MAX_UNSIGNED; zero ignores all bodies.
     * Restoring both layer and mask to their defaults disables custom filtering again.
     * Changes affect the next physics update and subsequent capsule shape checks.
     */
    SetCollisionMask(mask: number): void;
    /** Return the accepted VoxelVolume collision layers. */
    GetCollisionMask(): number;
    /** Set height. */
    SetHeight(height: number): void;
    /** Return height. */
    GetHeight(): number;
    /** Set radius. */
    SetRadius(radius: number): void;
    /** Return radius. */
    GetRadius(): number;
    /**
     * Horizontal radius of the lower capsule region that may count as support. Contacts outside
     * this radius remain valid collisions but do not make the character grounded; values are
     * clamped to [0, Radius].
     */
    SetSupportRadius(radius: number): void;
    /** Return support radius. */
    GetSupportRadius(): number;
    /** Set gravity factor. */
    SetGravityFactor(factor: number): void;
    /** Return gravity factor. */
    GetGravityFactor(): number;
    /** Set mass. */
    SetMass(mass: number): void;
    /** Return mass. */
    GetMass(): number;
    /** Set max strength. */
    SetMaxStrength(strength: number): void;
    /** Return max strength. */
    GetMaxStrength(): number;
    /** Set jump speed. */
    SetJumpSpeed(speed: number): void;
    /** Return jump speed. */
    GetJumpSpeed(): number;
    /** Set maximum walkable slope angle in degrees. */
    SetMaxSlopeAngle(degrees: number): void;
    /** Return maximum walkable slope angle in degrees. */
    GetMaxSlopeAngle(): number;
    /** Set step height. */
    SetStepHeight(height: number): void;
    /** Return step height. */
    GetStepHeight(): number;
    /** Set stick to floor distance. */
    SetStickToFloorDistance(distance: number): void;
    /** Return stick to floor distance. */
    GetStickToFloorDistance(): number;
    /** Set penetration recovery speed. */
    SetPenetrationRecoverySpeed(speed: number): void;
    /** Return penetration recovery speed. */
    GetPenetrationRecoverySpeed(): number;
    /** Set enhanced internal edge removal. */
    SetEnhancedInternalEdgeRemoval(enable: boolean): void;
    /** Return true if enhanced internal edge removal is enabled. */
    GetEnhancedInternalEdgeRemoval(): boolean;
    /** Set max num hits. */
    SetMaxNumHits(maxHits: number): void;
    /** Return max num hits. */
    GetMaxNumHits(): number;
    /** Persistent movement intent consumed on every VoxelPhysicsWorld update. */
    SetDesiredVelocity(velocity: ApiMath.Vector3): void;
    /** Return movement intent; remote replicas read the latest server value. */
    GetDesiredVelocity(): ApiMath.Vector3;
    /** Return actual world-space velocity in m/s; remote replicas read the latest server value. */
    GetLinearVelocity(): ApiMath.Vector3;
    /** Set linear velocity in world space, in metres per second. */
    SetLinearVelocity(velocity: ApiMath.Vector3): void;
    /** Return walkable support state; remote replicas read the latest server ground state. */
    IsOnGround(): boolean;
    /** Return ground state; remote replicas read the latest server value. */
    GetGroundState(): number;
    /** Return stable support normal; remote replicas read the latest server value. */
    GetGroundNormal(): ApiMath.Vector3;
    /** Return stable support velocity; remote replicas read the latest server value. */
    GetGroundVelocity(): ApiMath.Vector3;
    /** Return swimming state; remote replicas read the latest server value. */
    IsSwimming(): boolean;
    /** Return contact-limit state; remote replicas read the latest server value. */
    GetMaxHitsExceeded(): boolean;
    /** Return whether a local solver exists. Remote replicas remain false even when state is synchronized. */
    IsCreated(): boolean;
    /** Queue a jump for the next world update. Repeated requests keep the strongest one. */
    JumpBySpeed(speed: number): void;
}
/** 以 VoxelCharacterControllerInstance 访问 VoxelCharacterController 的属性和实例方法。 */
export type VoxelCharacterController = VoxelCharacterControllerInstance;
/**
 * Voxel constraint，继承自 Component。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class VoxelConstraintInstance {
    private constructor();
    /** The VoxelConstraint constraint type. */
    get constraintType(): number;
    /** Set the VoxelConstraint constraint type. */
    set constraintType(value: number);
    /** The VoxelConstraint other volume. */
    get otherVolume(): VoxelVolume;
    /** Set the VoxelConstraint other volume. */
    set otherVolume(value: VoxelVolume);
    /** The VoxelConstraint own volume. */
    get ownVolume(): VoxelVolume;
    /** 当前位置。 */
    get position(): ApiMath.Vector3;
    /** 设置当前位置。 */
    set position(value: ApiMath.Vector3);
    /** 相对父级的旋转。 */
    get rotation(): ApiMath.Quaternion;
    /** 设置相对父级的旋转。 */
    set rotation(value: ApiMath.Quaternion);
    /** The VoxelConstraint other position. */
    get otherPosition(): ApiMath.Vector3;
    /** Set the VoxelConstraint other position. */
    set otherPosition(value: ApiMath.Vector3);
    /** The VoxelConstraint other rotation. */
    get otherRotation(): ApiMath.Quaternion;
    /** Set the VoxelConstraint other rotation. */
    set otherRotation(value: ApiMath.Quaternion);
    /** The VoxelConstraint world position. */
    get worldPosition(): ApiMath.Vector3;
    /** Set the VoxelConstraint world position. */
    set worldPosition(value: ApiMath.Vector3);
    /** Whether disable collision is enabled for VoxelConstraint. */
    get disableCollision(): boolean;
    /** Enable or disable disable collision for VoxelConstraint. */
    set disableCollision(value: boolean);
    /** The VoxelConstraint maximum friction force. */
    get maxFrictionForce(): number;
    /** Set the VoxelConstraint maximum friction force. */
    set maxFrictionForce(value: number);
    /** The VoxelConstraint maximum friction torque. */
    get maxFrictionTorque(): number;
    /** Set the VoxelConstraint maximum friction torque. */
    set maxFrictionTorque(value: number);
    /** The VoxelConstraint axis angular damping. */
    get axisAngularDamping(): number;
    /** The VoxelConstraint axis angular damping maximum torque. */
    get axisAngularDampingMaxTorque(): number;
    /** The VoxelConstraint solver velocity steps. */
    get solverVelocitySteps(): number;
    /** Set the VoxelConstraint solver velocity steps. */
    set solverVelocitySteps(value: number);
    /** The VoxelConstraint solver position steps. */
    get solverPositionSteps(): number;
    /** Set the VoxelConstraint solver position steps. */
    set solverPositionSteps(value: number);
    /** The VoxelConstraint angular limit min. */
    get angularLimitMin(): number;
    /** The VoxelConstraint angular limit max. */
    get angularLimitMax(): number;
    /** The VoxelConstraint linear limit min. */
    get linearLimitMin(): number;
    /** The VoxelConstraint linear limit max. */
    get linearLimitMax(): number;
    /** Whether linear spring is enabled for VoxelConstraint. */
    get linearSpring(): boolean;
    /** The VoxelConstraint linear spring rest position. */
    get linearSpringRestPosition(): number;
    /** The VoxelConstraint linear spring stiffness. */
    get linearSpringStiffness(): number;
    /** The VoxelConstraint linear spring damping. */
    get linearSpringDamping(): number;
    /** 是否已构建。 */
    get built(): boolean;
    /** 是否已挂起。 */
    get suspended(): boolean;
    /** The VoxelConstraint reaction force. */
    get reactionForce(): ApiMath.Vector3;
    /** The VoxelConstraint reaction torque. */
    get reactionTorque(): ApiMath.Vector3;
    /** The VoxelConstraint hinge angle. */
    get hingeAngle(): number;
    /** The VoxelConstraint slider position. */
    get sliderPosition(): number;
    /** Set constraint type. */
    SetConstraintType(typeValue: number): void;
    /** Return constraint type. */
    GetConstraintType(): number;
    /**
     * Set endpoint B. Endpoint A is the VoxelVolume on this component's Node. Endpoint B is
     * kept by Node ID, and a Node that leaves the scene gets a new ID when it is put back, so
     * call this again after endpoint B's Node returns. Endpoint A returning needs nothing: the
     * joint is rebuilt with it.
     */
    SetOtherVolume(volume: VoxelVolume): void;
    /** Return own volume. */
    GetOwnVolume(): VoxelVolume;
    /** Return other volume. */
    GetOtherVolume(): VoxelVolume;
    /** Endpoint A frame in volume-local space. Hinge uses local Z; slider uses local X as its axis. */
    SetPosition(position: ApiMath.Vector3): void;
    /** Return the constraint anchor in the owning volume's local space. */
    GetPosition(): ApiMath.Vector3;
    /** Set rotation. */
    SetRotation(rotation: ApiMath.Quaternion): void;
    /** Return the constraint frame rotation in the owning volume's local space. */
    GetRotation(): ApiMath.Quaternion;
    /** Endpoint B frame in the other volume's local space. */
    SetOtherPosition(position: ApiMath.Vector3): void;
    /** Return the constraint anchor in the other volume's local space. */
    GetOtherPosition(): ApiMath.Vector3;
    /** Set other rotation. */
    SetOtherRotation(rotation: ApiMath.Quaternion): void;
    /** Return the constraint frame rotation in the other volume's local space. */
    GetOtherRotation(): ApiMath.Quaternion;
    /** Move both local frame origins to the same world-space point without changing their axes. */
    SetWorldPosition(position: ApiMath.Vector3): void;
    /** Return the constraint anchor in world space. */
    GetWorldPosition(): ApiMath.Vector3;
    /** Disable contacts between the two endpoint members while this constraint exists. */
    SetDisableCollision(disable: boolean): void;
    /** Return true if contacts between the endpoint volumes are disabled. */
    GetDisableCollision(): boolean;
    /** Drive a hinge at degrees per second. maxTorque <= 0 disables the motor. */
    SetAngularMotorVelocity(targetDegreesPerSecond: number, maxTorque: number): void;
    /** Drive a slider at metres per second. maxForce <= 0 disables the motor. */
    SetLinearMotorVelocity(targetMetersPerSecond: number, maxForce: number): void;
    /**
     * Drive a hinge toward a periodic angle in degrees, normalized before applying limits.
     * maxTorque <= 0 disables the servo; maxSpeedDegreesPerSecond <= 0 removes the explicit speed limit.
     */
    SetServo(targetAngleDegrees: number, maxTorque: number, maxSpeedDegreesPerSecond: number): void;
    /** Disable the explicit motor. An enabled slider spring remains active. */
    DisableMotor(): void;
    /** Set max friction force. */
    SetMaxFrictionForce(force: number): void;
    /** Return max friction force. */
    GetMaxFrictionForce(): number;
    /** Set max friction torque. */
    SetMaxFrictionTorque(torque: number): void;
    /** Return max friction torque. */
    GetMaxFrictionTorque(): number;
    /** Set hinge stops in degrees. minimum >= maximum removes the limits. */
    SetAngularLimits(minimumDegrees: number, maximumDegrees: number): void;
    /** Set slider stops in metres. minimum >= maximum removes the limits. */
    SetLinearLimits(minimumMeters: number, maximumMeters: number): void;
    /** Configure a slider spring in physical units. This setting is retained but inactive for non-slider constraints. */
    SetLinearSpring(restPositionMeters: number, stiffnessNewtonsPerMeter: number, dampingNewtonSecondsPerMeter: number): void;
    /** Disable the slider spring without changing the authored spring values. */
    ClearLinearSpring(): void;
    /** Return true if the slider spring is enabled. */
    HasLinearSpring(): boolean;
    /** Return the slider spring rest position in metres. */
    GetLinearSpringRestPosition(): number;
    /** Return the slider spring stiffness in newtons per metre. */
    GetLinearSpringStiffness(): number;
    /** Return the slider spring damping in newton-seconds per metre. */
    GetLinearSpringDamping(): number;
    /** Apply damping around the constraint axis without damping the other angular axes. */
    SetAxisAngularDamping(damping: number, ...options: [maxTorque?: number]): void;
    /** Return axis angular damping. */
    GetAxisAngularDamping(): number;
    /** Return axis angular damping max torque. */
    GetAxisAngularDampingMaxTorque(): number;
    /**
     * Override solver velocity steps for this constraint's physics island. Values are clamped to 0..255;
     * zero uses the world default.
     */
    SetSolverVelocitySteps(steps: number): void;
    /** Return the solver velocity-step override. Zero uses the world default. */
    GetSolverVelocitySteps(): number;
    /**
     * Override solver position steps for this constraint's physics island. Values are clamped to 0..255;
     * zero uses the world default.
     */
    SetSolverPositionSteps(steps: number): void;
    /** Return the solver position-step override. Zero uses the world default. */
    GetSolverPositionSteps(): number;
    /** Return angular limit min. */
    GetAngularLimitMin(): number;
    /** Return angular limit max. */
    GetAngularLimitMax(): number;
    /** Return linear limit min. */
    GetLinearLimitMin(): number;
    /** Return linear limit max. */
    GetLinearLimitMax(): number;
    /**
     * (Re)create the solver joint from current settings. Returns false when either volume
     * has no body yet — ApplyAttributes then queues a retry on the world.
     */
    Rebuild(): boolean;
    /** Return true if the runtime constraint has been created. */
    IsBuilt(): boolean;
    /**
     * True while both endpoints resolve to the same assembly body. The persisted
     * settings are kept and rebuilt automatically after either endpoint detaches.
     */
    IsSuspended(): boolean;
    /** Live joint state for gameplay (arm angle readouts). */
    GetHingeAngle(): number;
    /** Return slider position. */
    GetSliderPosition(): number;
    /**
     * Return the average world-space force applied to endpoint A during the last solver step, in newtons.
     * Return zero when the runtime constraint was not active in that step.
     */
    GetReactionForce(): ApiMath.Vector3;
    /**
     * Return the average pure world-space torque applied to endpoint A during the last solver step, in newton-metres.
     * The value excludes torque induced by the constraint force's offset from the body centre of mass.
     */
    GetReactionTorque(): ApiMath.Vector3;
}
/** 以 VoxelConstraintInstance 访问 VoxelConstraint 的属性和实例方法。 */
export type VoxelConstraint = VoxelConstraintInstance;
/**
 * Voxel physics world，继承自 Component。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class VoxelPhysicsWorldInstance {
    private constructor();
    /** Whether dda rendering is enabled for VoxelPhysicsWorld. */
    get ddaRenderingEnabled(): boolean;
    /** Enable or disable dda rendering for VoxelPhysicsWorld. */
    set ddaRenderingEnabled(value: boolean);
    /** The VoxelPhysicsWorld body count. */
    get bodyCount(): number;
    /** 重力加速度。 */
    get gravity(): ApiMath.Vector3;
    /** 设置重力加速度。 */
    set gravity(value: ApiMath.Vector3);
    /** The VoxelPhysicsWorld volume count. */
    get volumeCount(): number;
    /** The VoxelPhysicsWorld minimum fragment voxels. */
    get minFragmentVoxels(): number;
    /** Set the VoxelPhysicsWorld minimum fragment voxels. */
    set minFragmentVoxels(value: number);
    /** The VoxelPhysicsWorld maximum frozen fragments. */
    get maxFrozenFragments(): number;
    /** Set the VoxelPhysicsWorld maximum frozen fragments. */
    set maxFrozenFragments(value: number);
    /** The VoxelPhysicsWorld frozen fragment count. */
    get frozenFragmentCount(): number;
    /** The VoxelPhysicsWorld spall chunk voxels. */
    get spallChunkVoxels(): number;
    /** Set the VoxelPhysicsWorld spall chunk voxels. */
    set spallChunkVoxels(value: number);
    /** The VoxelPhysicsWorld spall speed. */
    get spallSpeed(): number;
    /** Set the VoxelPhysicsWorld spall speed. */
    set spallSpeed(value: number);
    /** The VoxelPhysicsWorld maximum spall chunks. */
    get maxSpallChunks(): number;
    /** Set the VoxelPhysicsWorld maximum spall chunks. */
    set maxSpallChunks(value: number);
    /** The VoxelPhysicsWorld damage noise. */
    get damageNoise(): number;
    /** Set the VoxelPhysicsWorld damage noise. */
    set damageNoise(value: number);
    /** The VoxelPhysicsWorld stress break factor. */
    get stressBreakFactor(): number;
    /** Set the VoxelPhysicsWorld stress break factor. */
    set stressBreakFactor(value: number);
    /** The VoxelPhysicsWorld contact event threshold. */
    get contactEventThreshold(): number;
    /** Set the VoxelPhysicsWorld contact event threshold. */
    set contactEventThreshold(value: number);
    /** The VoxelPhysicsWorld minimum damageable voxels. */
    get minDamageableVoxels(): number;
    /** Set the VoxelPhysicsWorld minimum damageable voxels. */
    set minDamageableVoxels(value: number);
    /** The VoxelPhysicsWorld debris maximum age. */
    get debrisMaxAge(): number;
    /** Set the VoxelPhysicsWorld debris maximum age. */
    set debrisMaxAge(value: number);
    /** The VoxelPhysicsWorld default friction. */
    get defaultFriction(): number;
    /** Set the VoxelPhysicsWorld default friction. */
    set defaultFriction(value: number);
    /** The VoxelPhysicsWorld last spawned fragment count. */
    get lastSpawnedFragmentCount(): number;
    /** Whether water is enabled for VoxelPhysicsWorld. */
    get waterEnabled(): boolean;
    /** Enable or disable water for VoxelPhysicsWorld. */
    set waterEnabled(value: boolean);
    /** The VoxelPhysicsWorld water level. */
    get waterLevel(): number;
    /** Set the VoxelPhysicsWorld water level. */
    set waterLevel(value: number);
    /** 是否参与更新。 */
    get updateEnabled(): boolean;
    /** Enable or disable update for VoxelPhysicsWorld. */
    set updateEnabled(value: boolean);
    /** The VoxelPhysicsWorld collision steps. */
    get collisionSteps(): number;
    /** Set the VoxelPhysicsWorld collision steps. */
    set collisionSteps(value: number);
    /**
     * Step the simulation. collisionSteps is the solver's substep count. Called
     * automatically on the scene subsystem update; call directly only when self-pacing
     * with SetUpdateEnabled(false).
     */
    Update(timeStep: number, ...options: [collisionSteps?: number]): void;
    /**
     * Number of bodies currently in the world. Present so callers can observe the
     * world without reaching for the solver.
     */
    GetBodyCount(): number;
    /**
     * Gravity shared by dynamic voxel bodies, vehicles, debris and characters. Individual
     * bodies and characters multiply this vector by their gravity factor.
     */
    SetGravity(gravity: ApiMath.Vector3): void;
    /** Return gravity acceleration in world space, in metres per second squared. */
    GetGravity(): ApiMath.Vector3;
    /** Create a Scene-owned assembly and immediately adopt rootVolume as its first member. */
    CreateAssembly(rootVolume: VoxelVolume): VoxelAssembly;
    /**
     * Whether the component steps itself on the scene subsystem update (default true).
     * Turn off to pace the simulation manually through Update — fixed-timestep loops,
     * lockstep netcode, tests.
     */
    SetUpdateEnabled(enable: boolean): void;
    /** Disable derived voxel rendering while retaining CPU data, physics and queries. */
    SetDerivedRenderingEnabled(enable: boolean): void;
    /** Check whether VoxelPhysicsWorld is derived rendering enabled. */
    IsDerivedRenderingEnabled(): boolean;
    /** Return true if fixed-step simulation updates are enabled. */
    IsUpdateEnabled(): boolean;
    /** Freeze solver stepping while continuing rendering, residency and background jobs. */
    SetSimulationPaused(paused: boolean): void;
    /** Return true if solver stepping is paused for editor or tool use. */
    IsSimulationPaused(): boolean;
    /** Solver substep count used by the automatic step. */
    SetCollisionSteps(steps: number): void;
    /** Return collision steps. */
    GetCollisionSteps(): number;
    /**
     * Create a kinematic character backed by Jolt CharacterVirtual. height is the full standing
     * height (capsule top to bottom); position and GetCharacterPosition refer to the FEET.
     */
    CreateCharacter(height: number, radius: number, position: ApiMath.Vector3): number;
    /** Remove the character referenced by the handle. */
    RemoveCharacter(handle: number): void;
    /**
     * Drive one frame of movement. desiredVelocity is walk intent in the XZ plane (its Y is
     * ignored on land); gravity integrates internally, and jumpSpeed > 0 while grounded
     * launches a jump. Call once per rendered frame with that frame's timeStep — the character
     * sweeps against whatever the world looks like right now, including this frame's damage.
     */
    MoveCharacter(handle: number, desiredVelocity: ApiMath.Vector3, jumpSpeed: number, timeStep: number): void;
    /** World position of the feet. */
    GetCharacterPosition(handle: number): ApiMath.Vector3;
    /** Set character position. */
    SetCharacterPosition(handle: number, position: ApiMath.Vector3): void;
    /** Return character linear velocity. */
    GetCharacterLinearVelocity(handle: number): ApiMath.Vector3;
    /** Set character linear velocity. */
    SetCharacterLinearVelocity(handle: number, velocity: ApiMath.Vector3): void;
    /** Return true if the character has walkable support. */
    IsCharacterOnGround(handle: number): boolean;
    /** Return character ground state. */
    GetCharacterGroundState(handle: number): number;
    /** Return character ground normal. */
    GetCharacterGroundNormal(handle: number): ApiMath.Vector3;
    /** Return character ground velocity. */
    GetCharacterGroundVelocity(handle: number): ApiMath.Vector3;
    /**
     * True while MoveCharacter is in swim mode (water enabled and past chest depth). While
     * swimming, desiredVelocity.y is the dive/ascend intent. Use this for animation, camera bob
     * and UI hints.
     */
    IsCharacterSwimming(handle: number): boolean;
    /** Set character gravity factor. */
    SetCharacterGravityFactor(handle: number, factor: number): void;
    /** Return character gravity factor. */
    GetCharacterGravityFactor(handle: number): number;
    /** Set character mass. */
    SetCharacterMass(handle: number, mass: number): void;
    /** Return character mass. */
    GetCharacterMass(handle: number): number;
    /** Set character max strength. */
    SetCharacterMaxStrength(handle: number, strength: number): void;
    /** Return character max strength. */
    GetCharacterMaxStrength(handle: number): number;
    /** Set character max slope angle. */
    SetCharacterMaxSlopeAngle(handle: number, degrees: number): void;
    /** Return character max slope angle. */
    GetCharacterMaxSlopeAngle(handle: number): number;
    /** Set character step height. */
    SetCharacterStepHeight(handle: number, height: number): void;
    /** Return character step height. */
    GetCharacterStepHeight(handle: number): number;
    /** Set character stick to floor distance. */
    SetCharacterStickToFloorDistance(handle: number, distance: number): void;
    /** Return character stick to floor distance. */
    GetCharacterStickToFloorDistance(handle: number): number;
    /** Set character penetration recovery speed. */
    SetCharacterPenetrationRecoverySpeed(handle: number, speed: number): void;
    /** Return character penetration recovery speed. */
    GetCharacterPenetrationRecoverySpeed(handle: number): number;
    /** Set character enhanced internal edge removal. */
    SetCharacterEnhancedInternalEdgeRemoval(handle: number, enable: boolean): void;
    /** Return true if enhanced internal edge removal is enabled for the character. */
    GetCharacterEnhancedInternalEdgeRemoval(handle: number): boolean;
    /** Set character max num hits. */
    SetCharacterMaxNumHits(handle: number, maxHits: number): void;
    /** Return character max num hits. */
    GetCharacterMaxNumHits(handle: number): number;
    /** Return true if the character's last update exceeded its contact limit. */
    GetCharacterMaxHitsExceeded(handle: number): boolean;
    /**
     * Change capsule dimensions without moving its feet. Returns false when growing would
     * overlap the world (standing up below a low ceiling).
     */
    SetCharacterShape(handle: number, height: number, radius: number): boolean;
    /**
     * Begin a generic constraint-solver grab using a kinematic anchor and compliant leash. The
     * same grab drags loose debris, swings hinged doors and slides drawers. Frozen debris is a
     * legitimate target and is woken; authored static structure refuses and returns INVALID_GRAB.
     * UpdateGrab returns false once released, the volume dies or the load falls breakDistance
     * behind.
     */
    BeginGrab(volume: VoxelVolume, worldPoint: ApiMath.Vector3): number;
    /**
     * Steer the anchor toward target (the hand), speed-clamped to maxSpeed. Returns false
     * once the grab has ended — released, the volume died or moved to another assembly body,
     * or the load fell more than breakDistance behind the hand (stuck behind a wall, door at
     * its limit while the player keeps walking, too heavy to follow). Callers drop the handle
     * on false.
     */
    UpdateGrab(handle: number, target: ApiMath.Vector3, timeStep: number, ...options: [maxSpeed?: number, breakDistance?: number]): boolean;
    /** End the grab and retire its runtime handle. */
    EndGrab(handle: number): void;
    /** Return the volume referenced by a live grab handle, or null. */
    GetGrabbedVolume(handle: number): VoxelVolume;
    /**
     * Publish a volume's collision to the simulation as immovable world geometry. Call once its
     * voxels are filled in. This and FinalizeVolumeAsDynamic give a script-created volume, or one
     * loaded non-collidable, its first body and pick its type; SetCollidable and re-enabling never
     * do. Does nothing when the volume already has a body, and ignores the collidable flag.
     */
    FinalizeVolume(volume: VoxelVolume): void;
    /**
     * Same, but as a movable body: a vehicle chassis, a wheel, a pushable crate. A part may be
     * made non-collidable, finalized and jointed, and turned collidable once it is assembled.
     */
    FinalizeVolumeAsDynamic(volume: VoxelVolume): void;
    /**
     * Rebuild a dynamic volume's collision from its current voxels after editing its grid
     * directly. Damage operations do this automatically.
     */
    RebuildDynamicProxy(volume: VoxelVolume): void;
    /** Components smaller than this are deleted rather than released as fragments. */
    SetMinFragmentVoxels(voxels: number): void;
    /** Return min fragment voxels. */
    GetMinFragmentVoxels(): number;
    /** Cap on simultaneously existing frozen fragments. Exceeding it evicts the oldest. */
    SetMaxFrozenFragments(count: number): void;
    /** Return max frozen fragments. */
    GetMaxFrozenFragments(): number;
    /** Return frozen fragment count. */
    GetFrozenFragmentCount(): number;
    /**
     * Side length, in voxels, of the lattice that removed material is grouped into before being
     * thrown clear as debris. Severing alone yields almost no rubble because a hole through the
     * middle of a building disconnects nothing. Zero — the default — disables spall entirely and
     * restores pure subtraction.
     */
    SetSpallChunkVoxels(voxelsPerSide: number): void;
    /** Return spall chunk voxels. */
    GetSpallChunkVoxels(): number;
    /** Speed, in m/s, that debris is thrown away from the point of impact. */
    SetSpallSpeed(speed: number): void;
    /** Return spall speed. */
    GetSpallSpeed(): number;
    /**
     * Upper bound on debris chunks thrown by one damage event. Default 12. Raise together with a
     * smaller chunk size or finer rubble is silently truncated.
     */
    SetMaxSpallChunks(count: number): void;
    /** Return max spall chunks. */
    GetMaxSpallChunks(): number;
    /**
     * Raggedness of the damage boundary, 0 (off, default) to 1. Fine voxels approximate the
     * damage shape so precisely that holes look machined; noise restores a smashed edge.
     */
    SetDamageNoise(amount: number): void;
    /**
     * Stress-break heuristic: after damage, a nearly-severed structure snaps at its weakest
     * horizontal layer instead of hanging off a sliver forever.
     */
    SetStressBreakFactor(factor: number): void;
    /** Return stress break factor. */
    GetStressBreakFactor(): number;
    /**
     * Contact events (E_VOXELCONTACT): bodies hitting each other harder than this closing
     * speed (m/s) raise an event — the hook for impact sounds and hit-by-debris damage.
     * 0 (the default) disables collection entirely.
     */
    SetContactEventThreshold(minClosingSpeed: number): void;
    /** Return contact event threshold. */
    GetContactEventThreshold(): number;
    /** Return damage noise. */
    GetDamageNoise(): number;
    /**
     * Rubble at or below this many voxels ignores further damage (Teardown-style inert pebbles).
     * Zero (default) disables.
     */
    SetMinDamageableVoxels(voxels: number): void;
    /** Return min damageable voxels. */
    GetMinDamageableVoxels(): number;
    /**
     * Seconds a frozen piece of rubble may exist before being quietly removed. Zero (default)
     * disables. Only evictable rubble ages; structure never expires. Together with the cap this
     * gives the debris field a lifetime as well as a size.
     */
    SetDebrisMaxAge(seconds: number): void;
    /** Return debris max age. */
    GetDebrisMaxAge(): number;
    /**
     * Remove a volume's Node from the scene and destroy it. A standalone volume's solver body
     * leaves at once; the rest of its world state goes at the next safe point. A volume that a
     * script still holds stays alive, detached from this world, until the script lets go.
     * Putting its Node back rejoins it with the joints on that Node. A joint on another Node
     * that names it needs VoxelConstraint::SetOtherVolume again.
     */
    RemoveVolume(volume: VoxelVolume): void;
    /**
     * Push everything dynamic within radius away from a point, waking frozen rubble first
     * so a blast scatters the debris field instead of only nudging what already moves.
     * impulse is in N*s at the centre, falling off linearly to zero at the radius.
     */
    ApplyRadialImpulse(worldCenter: ApiMath.Vector3, radius: number, impulse: number): void;
    /**
     * Remove every voxel whose centre falls inside a world-space sphere, then re-check
     * connectivity.
     */
    ApplyDamage(volume: VoxelVolume, worldCenter: ApiMath.Vector3, radius: number, ...options: [power?: number, scorchMaterial?: number, onlyMaterial?: number]): number;
    /**
     * Damage whatever is at a world position, without the caller having to know which volume that
     * is. A non-zero scorchMaterial repaints the surviving shell just outside the carve with that
     * palette slot for burn or saw marks. Only volumes in this world's scene count: one whose
     * Node was removed is skipped at once, even while a script still holds it.
     */
    ApplyDamageAtWorldPoint(worldCenter: ApiMath.Vector3, radius: number, ...options: [power?: number, scorchMaterial?: number, onlyMaterial?: number]): number;
    /**
     * Segment-swept damage: everything within `radius` of the segment [worldA, worldB] is
     * carved. The saw/slash/laser primitive — a thin long capsule cuts a wall in half.
     * Broadcast like ApplyDamageAtWorldPoint: every volume the capsule's bounds reach.
     */
    ApplyDamageCapsule(worldA: ApiMath.Vector3, worldB: ApiMath.Vector3, radius: number, ...options: [power?: number, scorchMaterial?: number, onlyMaterial?: number]): number;
    /** Oriented-box damage. A thin box is the plane-cut primitive. */
    ApplyDamageBox(worldCenter: ApiMath.Vector3, halfExtent: ApiMath.Vector3, rotation: ApiMath.Quaternion, ...options: [power?: number, scorchMaterial?: number, onlyMaterial?: number]): number;
    /**
     * Directional cone damage: apex at `apex`, opening `halfAngleDeg` around `direction`,
     * reaching `range`. The breaching-charge/shotgun-blast primitive — carves forward, not
     * isotropically.
     */
    ApplyDamageCone(apex: ApiMath.Vector3, direction: ApiMath.Vector3, halfAngleDeg: number, range: number, ...options: [power?: number, scorchMaterial?: number, onlyMaterial?: number]): number;
    /**
     * Palette index of the solid voxel at a world position, or -1 if the point is empty or
     * outside every volume. The non-destructive read tools want before deciding what to do:
     * footstep sounds, hit sparks vs splinters, "this is rock, bring explosives" prompts.
     */
    GetMaterialAtWorldPoint(worldPos: ApiMath.Vector3): number;
    /**
     * The build counterpart of ApplyDamageAtWorldPoint: fill EMPTY voxels within the sphere
     * with `material`, in every existing volume the sphere reaches. Existing solids are left
     * untouched (their material included). Dynamic volumes get their proxy and mass rebuilt.
     * Returns the number of voxels added. Does NOT create new volumes where none exist.
     * Skips volumes outside this world's scene, like ApplyDamageAtWorldPoint.
     */
    ApplyFillAtWorldPoint(worldCenter: ApiMath.Vector3, radius: number, material: number): number;
    /**
     * Volumes this world is simulating, in creation order. A removed volume can keep its slot
     * until the end of the world's next Update, so the count may drop a frame late. Until then
     * GetVolume may return Lua nil for it, or the removed volume itself while a script holds it.
     */
    GetVolumeCount(): number;
    /** Return volume. */
    GetVolume(index: number): VoxelVolume;
    /**
     * Indexed view of the same list. Scripts cannot hand over a caller-owned array, so they
     * walk it instead.
     */
    GetLastSpawnedFragmentCount(): number;
    /** Return last spawned fragment. */
    GetLastSpawnedFragment(index: number): VoxelVolume;
    /** Rebuild the broad phase. Worth one call after the initial batch of static bodies. */
    OptimizeBroadPhase(): void;
    /**
     * Enable distance-based mesh streaming. The render mesh is a discardable cache of the grid:
     * when enabled (default), distant volumes drop their GPU mesh and rebuild in the background
     * when the camera returns; when disabled, everything stays meshed permanently. Damage
     * remeshing stays asynchronous either way. This per-world scene attribute is serialized and replicated.
     */
    SetMeshStreamingEnabled(enable: boolean): void;
    /** Return true if distance-based mesh streaming is enabled. */
    IsMeshStreamingEnabled(): boolean;
    /**
     * Distance (meters, from the streaming reference position to the volume's world
     * bounds) beyond which a volume's mesh is dropped. Rebuild kicks in at a hysteresis
     * margin inside this, so a camera hovering on the boundary does not thrash.
     * Serialized and replicated; defaults to 400. The setter clamps to at least 1.
     */
    SetMeshStreamingDistance(distance: number): void;
    /** Return mesh streaming distance. */
    GetMeshStreamingDistance(): number;
    /**
     * Where "the camera" is for streaming decisions. Auto-follows viewport 0's camera
     * every frame when one exists; setting this pins it explicitly — for split-screen
     * policy, server-side authority, or headless tests, where no Renderer camera exists.
     */
    SetMeshStreamingReferencePosition(position: ApiMath.Vector3): void;
    /** Back to auto-following viewport 0. */
    ClearMeshStreamingReferencePosition(): void;
    /**
     * Add or update a scene-scoped secondary DDA residency source. It forms a
     * union with the primary pin/camera source. Zero and ~0ull are reserved;
     * Lua callers should use positive IDs no greater than 2^53 so identity is exact.
     */
    SetDdaResidencySourcePosition(sourceId: number, position: ApiMath.Vector3): boolean;
    /**
     * Remove one secondary source without changing the primary source. Lua callers
     * should use positive IDs no greater than 2^53 so identity is exact.
     */
    RemoveDdaResidencySource(sourceId: number): boolean;
    /** Remove every secondary source. The primary pin/camera is unchanged. */
    ClearDdaResidencySources(): void;
    /**
     * Background mesh jobs submitted but not yet landed. "Volume not dirty" alone does
     * not mean its surface is current — dirty clears at submission; this is the other
     * half of convergence. Tests and load-progress UI poll it.
     */
    GetPendingMeshJobCount(): number;
    /**
     * Stable key=value Dense DDA atlas/upload/job telemetry. The query never creates
     * atlas or table resources and is intended for deterministic baseline fixtures.
     */
    GetDdaStatsString(): string;
    /** Read current voxel content synchronization diagnostics without changing state. */
    GetNetworkStatsString(): string;
    /**
     * Distance (meters) of the first LOD ring boundary: volumes closer than this mesh
     * at full resolution, then each ring doubles (LOD1 to 2x, LOD2 to 4x, capped at
     * VOXEL_MAX_MESH_LOD). 0 disables LOD entirely (everything meshes at level 0 — the
     * PR2 behaviour and the triage lever when a LOD artefact is suspected). Ring
     * changes rebuild through the async pipeline build-before-teardown, so crossing a
     * boundary never blanks a building. Serialized and replicated; defaults to 100.
     * The setter clamps negative distances to zero.
     */
    SetMeshLodDistance(distance: number): void;
    /** Return mesh lod distance. */
    GetMeshLodDistance(): number;
    /**
     * Screen-size cull: a volume whose world bounds project smaller than this many
     * pixels (vertically, against viewport 0's camera) is streamed out entirely — at
     * that size it is sub-pixel noise, and distant scenes are mostly such volumes.
     * Needs a real camera for the pixel conversion; with none (headless, pinned
     * reference without a Renderer) the cull is inert. 0 disables. Default 4.
     */
    SetMeshScreenCullSize(pixels: number): void;
    /** Return mesh screen cull size. */
    GetMeshScreenCullSize(): number;
    /**
     * Define a palette entry: the flat colour its voxels render with, and the hardness a damage
     * call must match or exceed to remove them. Entry 0 defaults to white with hardness 0.
     * debrisStyle: 0 = removed material spalls into lumps as usual; 1 = shatters to dust
     * (glass) — the hole appears but no debris spawns from it.
     * index is GLOBAL (bank * 256 + slot); writing past the current bank count allocates
     * banks up to it (below GetPaletteBankLimit()). Indices 0-255 remain the original scene-wide
     * bank 0, so pre-bank scripts keep working; a volume's bank is chosen at bake.
     */
    SetPaletteEntry(index: number, color: ApiMath.Color, hardness: number, ...options: [debrisStyle?: number, domain?: number]): void;
    /** Banks allocated so far (>= 1; bank 0 always exists). */
    GetPaletteBankCount(...options: [domain?: number]): number;
    /**
     * Highest bank count this world may allocate per palette domain: 256 with the Legacy
     * palette layout, 16384 with the Virtualized layout (engine.json voxel.palette.layout).
     */
    GetPaletteBankLimit(): number;
    /**
     * GPU palette slot occupancy for a domain; use it to tune engine.json
     * voxel.palette.slot_capacity (overflows > 0 means some banks rendered as bank 0).
     */
    GetPaletteSlotStats(...options: [domain?: number]): ApiResources.VoxelPaletteSlotStats;
    /** Return palette debris style. */
    GetPaletteDebrisStyle(index: number, ...options: [domain?: number]): number;
    /** Return a color from the selected domain. */
    GetPaletteColor(index: number, ...options: [domain?: number]): ApiMath.Color;
    /** Return palette hardness. */
    GetPaletteHardness(index: number, ...options: [domain?: number]): number;
    /** Return palette roughness. */
    GetPaletteRoughness(index: number, ...options: [domain?: number]): number;
    /** Return palette metallic. */
    GetPaletteMetallic(index: number, ...options: [domain?: number]): number;
    /** Return palette specular. */
    GetPaletteSpecular(index: number, ...options: [domain?: number]): number;
    /** Return palette emissive. */
    GetPaletteEmissive(index: number, ...options: [domain?: number]): ApiMath.Color;
    /**
     * Colour freshly exposed cross-sections of this entry render with (the interior-bit path;
     * see VoxelGrid's interior mask). Unset entries derive albedo * 0.6 — material seen in
     * section reads darker than its painted skin, the Teardown default. Setting it makes the
     * cut a material of its own: pale timber inside dark bark, mortar grey inside brick.
     */
    SetPaletteCutColor(index: number, color: ApiMath.Color, ...options: [domain?: number]): void;
    /** Return palette cut color. */
    GetPaletteCutColor(index: number, ...options: [domain?: number]): ApiMath.Color;
    /**
     * The palette atlas the voxel shaders sample, one per domain. Each resident bank occupies a
     * 256 x 4 slot: row 0 albedo, row 1 roughness/metallic/specular, row 2 emissive
     * (a = intensity/16), row 3 cut-face colour. The layout follows engine.json
     * voxel.palette.layout (Legacy 256 x 1024 with slot == bank; Virtualized 2048-wide slot pool).
     * Allocated once at full size, so a binding stays valid for the world's lifetime. Null in
     * headless contexts (no Graphics).
     * Plain RGBA8 (no sRGB view): albedo / emissive.rgb / cut rows are sRGB bytes and need
     * a manual linear decode after sample; the PBR row is linear scalar data and must not
     * be decoded.
     * This is the UGC hook: a custom SurfaceShader material binds it via
     * material:SetSurfaceTexture("<sampler name>", world:GetPaletteTexture()) and addresses it
     * with voxel_palette_uv from #include "res://Shaders/BLGL/Voxel/VoxelPalette.shaderinc";
     * the engine writes the volume's slot into the material. Never hardcode texture units.
     */
    GetPaletteTexture(...options: [domain?: number]): ApiResources.Texture2D;
    /**
     * This world's default voxel material for a bank: Materials/VoxelPalette.xml cloned
     * with the palette texture bound and the bank's row offset set as the
     * "VoxelPaletteBank" shader parameter. One clone per (world, bank), shared by every
     * volume in that bank so batching stays intact. A clone because both the texture and
     * the bank offset are per-world state that must not leak into the shared cache
     * resource. Volumes get their bank's material by default at CreateVolume, at bake and
     * on load; an explicit SetMaterial (fragments inheriting a parent's skin) overrides it.
     * Allocates the bank if missing (a handed-out material must only ever sample uploaded
     * atlas rows); null at or past GetPaletteBankLimit() or without the template resource.
     */
    GetPaletteMaterial(...options: [bank?: number, domain?: number]): ApiResources.Material;
    /**
     * World-palette volumes use DDA when this is on and the deferred pipeline is selected
     * (Settings::IsDeferredRendering()); DDA render paths draw them via deferredvox or voxelhit.
     * Enabled by default on all platforms. Lua: world:SetDdaRenderingEnabled(false) to opt out.
     */
    SetDdaRenderingEnabled(enable: boolean): void;
    /** Return true if DDA rendering is enabled for eligible volumes. */
    IsDdaRenderingEnabled(): boolean;
    /**
     * Fixed world-space shadow volume for Teardown-style voxel shadow rendering.
     * Disabled by default; enabled by calling InitializeShadowVolume(). texelSize should usually
     * be 2 * voxelSize so one texel represents 2x2x2 subvoxels.
     */
    InitializeShadowVolume(boundsMin: ApiMath.Vector3, boundsMax: ApiMath.Vector3, texelSize: number): boolean;
    /**
     * One-shot bounds from current volumes, padded by sunExtend on every axis.
     * Does not track future spawn; re-call after the level is fully placed.
     */
    InitializeShadowVolumeFromCurrentVolumes(texelSize: number, ...options: [sunExtend?: number]): boolean;
    /** Destroy the optional voxel shadow volume. */
    ShutdownShadowVolume(): void;
    /** Return true if the optional voxel shadow volume is initialized. */
    IsShadowVolumeEnabled(): boolean;
    /** Switch Teardown query: Accurate / Sparse (default) / SuperSparse. Takes effect next frame. */
    SetShadowVolumeQuery(query: number): void;
    /** Return shadow volume query. */
    GetShadowVolumeQuery(): number;
    /**
     * 0 = no random tangent jitter. 1 = full Teardown jitterPosition (default).
     * Systematic light/normal bias is always on. Takes effect next frame.
     */
    SetShadowVolumeJitter(scale: number): void;
    /** Return shadow volume jitter. */
    GetShadowVolumeJitter(): number;
    /** 沿射线查询命中的对象。 */
    Raycast(ray: ApiMath.Ray, maxDistance: number, ...options: [collisionMask?: number]): ReadonlyArray<VoxelRaycastResult>;
    /** 沿射线查找最近的命中对象。 */
    RaycastSingle(ray: ApiMath.Ray, maxDistance: number, ...options: [collisionMask?: number]): VoxelRaycastResult;
    /** 沿射线扫掠指定半径的球体并查询碰撞。 */
    SphereCast(sphere: ApiMath.Sphere, direction: ApiMath.Vector3, maxDistance: number, ...options: [collisionMask?: number]): VoxelRaycastResult;
    /**
     * Coulomb friction given to every body created from now on. Existing bodies are unchanged, so
     * set this before building the level.
     */
    SetDefaultFriction(friction: number): void;
    /** Return default friction. */
    GetDefaultFriction(): number;
    /**
     * Enable the global water plane. Dynamic volumes below it receive buoyancy derived from
     * density (1000 / density) or the volume's explicit buoyancy override. See
     * VoxelVolume.buoyancy.
     */
    SetWaterEnabled(enable: boolean): void;
    /** Return true if the global water plane is enabled. */
    IsWaterEnabled(): boolean;
    /** Set the world-space height of the water plane. */
    SetWaterLevel(level: number): void;
    /** Return the world-space height of the water plane. */
    GetWaterLevel(): number;
    /** Drag factors for submerged bodies (Jolt linear/angular drag, defaults 0.4 / 0.6). */
    SetWaterDrag(linearDrag: number, angularDrag: number): void;
    /** Create volume. */
    CreateVolume(...args: [
        dimX: number,
        dimY: number,
        dimZ: number,
        voxelSize: number,
        position: ApiMath.Vector3
    ]): VoxelVolume;
    /** Create volume. */
    CreateVolume(...args: [
        dimX: number,
        dimY: number,
        dimZ: number,
        voxelSize: number,
        position: ApiMath.Vector3,
        rotation: ApiMath.Quaternion
    ]): VoxelVolume;
    /** Create volume. */
    CreateVolume(...args: [
        dimX: number,
        dimY: number,
        dimZ: number,
        voxelSize: number,
        position: ApiMath.Vector3,
        rotation: ApiMath.Quaternion,
        mode: number
    ]): VoxelVolume;
    /**
     * Create an empty volume as a child of this world's Node, and fill it through the
     * component's grid.
     */
    CreateVolumeFromModel(...args: [model: ApiResources.VoxelModel, voxelSize: number, position: ApiMath.Vector3]): VoxelVolume;
    /**
     * Create an empty volume as a child of this world's Node, and fill it through the
     * component's grid.
     */
    CreateVolumeFromModel(...args: [
        model: ApiResources.VoxelModel,
        voxelSize: number,
        position: ApiMath.Vector3,
        rotation: ApiMath.Quaternion
    ]): VoxelVolume;
    /**
     * Create an empty volume as a child of this world's Node, and fill it through the
     * component's grid.
     */
    CreateVolumeFromModel(...args: [
        model: ApiResources.VoxelModel,
        voxelSize: number,
        position: ApiMath.Vector3,
        rotation: ApiMath.Quaternion,
        mode: number
    ]): VoxelVolume;
    /**
     * PBR surface parameters of an entry: how its voxels respond to light, on top of the flat
     * colour above. Defaults (roughness 0.85, metallic 0, specular 0.5, no emission) match
     * what the voxel technique hard-coded before the palette carried materials, so untouched
     * entries render exactly as they always did. emissive is a colour whose ALPHA is the
     * intensity, 0..16: final emission = rgb * a. The ceiling exists because the texture
     * mirror is plain RGBA8 — intensity quantises to 1/16 steps, plenty for bloom while
     * keeping the palette a dumb small texture. Imported .vox MATL chunks land here; this
     * override wins over the import, same contract as SetPaletteEntry vs the MATL hardness
     * table.
     */
    SetPaletteEntryPBR(...args: [index: number, roughness: number, metallic: number, specular: number]): void;
    /**
     * PBR surface parameters of an entry: how its voxels respond to light, on top of the flat
     * colour above. Defaults (roughness 0.85, metallic 0, specular 0.5, no emission) match
     * what the voxel technique hard-coded before the palette carried materials, so untouched
     * entries render exactly as they always did. emissive is a colour whose ALPHA is the
     * intensity, 0..16: final emission = rgb * a. The ceiling exists because the texture
     * mirror is plain RGBA8 — intensity quantises to 1/16 steps, plenty for bloom while
     * keeping the palette a dumb small texture. Imported .vox MATL chunks land here; this
     * override wins over the import, same contract as SetPaletteEntry vs the MATL hardness
     * table.
     */
    SetPaletteEntryPBR(...args: [
        index: number,
        roughness: number,
        metallic: number,
        specular: number,
        emissive: ApiMath.Color
    ]): void;
    /**
     * PBR surface parameters of an entry: how its voxels respond to light, on top of the flat
     * colour above. Defaults (roughness 0.85, metallic 0, specular 0.5, no emission) match
     * what the voxel technique hard-coded before the palette carried materials, so untouched
     * entries render exactly as they always did. emissive is a colour whose ALPHA is the
     * intensity, 0..16: final emission = rgb * a. The ceiling exists because the texture
     * mirror is plain RGBA8 — intensity quantises to 1/16 steps, plenty for bloom while
     * keeping the palette a dumb small texture. Imported .vox MATL chunks land here; this
     * override wins over the import, same contract as SetPaletteEntry vs the MATL hardness
     * table.
     */
    SetPaletteEntryPBR(...args: [
        index: number,
        roughness: number,
        metallic: number,
        specular: number,
        emissive: ApiMath.Color,
        domain: number
    ]): void;
    /** Raycast grid on VoxelPhysicsWorld using ray, maxDistance. */
    RaycastGrid(...args: [ray: ApiMath.Ray, maxDistance: number]): ReadonlyArray<VoxelRaycastResult>;
    /** Raycast grid on VoxelPhysicsWorld using ray, maxDistance, layerMask. */
    RaycastGrid(...args: [ray: ApiMath.Ray, maxDistance: number, layerMask: number]): ReadonlyArray<VoxelRaycastResult>;
    /** Raycast grid on VoxelPhysicsWorld using ray, maxDistance, layerMask, ignoreVolume. */
    RaycastGrid(...args: [ray: ApiMath.Ray, maxDistance: number, layerMask: number, ignoreVolume: VoxelVolume]): ReadonlyArray<VoxelRaycastResult>;
    /** Raycast grid single on VoxelPhysicsWorld using ray, maxDistance. */
    RaycastGridSingle(...args: [ray: ApiMath.Ray, maxDistance: number]): VoxelRaycastResult;
    /** Raycast grid single on VoxelPhysicsWorld using ray, maxDistance, layerMask. */
    RaycastGridSingle(...args: [ray: ApiMath.Ray, maxDistance: number, layerMask: number]): VoxelRaycastResult;
    /** Raycast grid single on VoxelPhysicsWorld using ray, maxDistance, layerMask, ignoreVolume. */
    RaycastGridSingle(...args: [ray: ApiMath.Ray, maxDistance: number, layerMask: number, ignoreVolume: VoxelVolume]): VoxelRaycastResult;
}
/** 以 VoxelPhysicsWorldInstance 访问 VoxelPhysicsWorld 的属性和实例方法。 */
export type VoxelPhysicsWorld = VoxelPhysicsWorldInstance;
/**
 * Voxel rolling contact，继承自 Component。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class VoxelRollingContactInstance {
    private constructor();
    /** The VoxelRollingContact volume. */
    get volume(): VoxelVolume;
    /** 是否处于活动状态。 */
    get active(): boolean;
    /** The VoxelRollingContact sidewall friction. */
    get sidewallFriction(): number;
    /** Set the VoxelRollingContact sidewall friction. */
    set sidewallFriction(value: number);
    /** The VoxelRollingContact non support friction. */
    get nonSupportFriction(): number;
    /** Set the VoxelRollingContact non support friction. */
    set nonSupportFriction(value: number);
    /** The VoxelRollingContact rolling resistance. */
    get rollingResistance(): number;
    /** Set the VoxelRollingContact rolling resistance. */
    set rollingResistance(value: number);
    /** The VoxelRollingContact support contact count. */
    get supportContactCount(): number;
    /** The VoxelRollingContact non support contact count. */
    get nonSupportContactCount(): number;
    /** The VoxelRollingContact sidewall contact count. */
    get sidewallContactCount(): number;
    /** The VoxelRollingContact normal load. */
    get normalLoad(): number;
    /** The VoxelRollingContact longitudinal slip ratio. */
    get longitudinalSlipRatio(): number;
    /** The VoxelRollingContact lateral slip angle. */
    get lateralSlipAngle(): number;
    /** The VoxelRollingContact longitudinal force. */
    get longitudinalForce(): number;
    /** The VoxelRollingContact lateral force. */
    get lateralForce(): number;
    /** The VoxelRollingContact combined grip usage. */
    get combinedGripUsage(): number;
    /** The VoxelRollingContact support normal dot. */
    get supportNormalDot(): number;
    /** Return the sibling volume whose contacts are decorated. */
    GetVolume(): VoxelVolume;
    /** Return true while an enabled component has a live cylindrical volume body. */
    IsActive(): boolean;
    /** Set longitudinal grip: static/peak capacity through peak slip, then high-slip plateau. */
    SetLongitudinalGrip(peakSlipRatio: number, peakFriction: number, slideSlipRatio: number, slideFriction: number): void;
    /** Return VoxelRollingContact longitudinal peak slip ratio. */
    GetLongitudinalPeakSlipRatio(): number;
    /** Return VoxelRollingContact longitudinal peak friction. */
    GetLongitudinalPeakFriction(): number;
    /** Return VoxelRollingContact longitudinal slide slip ratio. */
    GetLongitudinalSlideSlipRatio(): number;
    /** Return VoxelRollingContact longitudinal slide friction. */
    GetLongitudinalSlideFriction(): number;
    /** Set lateral grip in degrees: static/peak capacity through peak angle, then slide plateau. */
    SetLateralGrip(peakSlipAngleDegrees: number, peakFriction: number, slideSlipAngleDegrees: number, slideFriction: number): void;
    /** Return VoxelRollingContact lateral peak slip angle. */
    GetLateralPeakSlipAngle(): number;
    /** Return VoxelRollingContact lateral peak friction. */
    GetLateralPeakFriction(): number;
    /** Return VoxelRollingContact lateral slide slip angle. */
    GetLateralSlideSlipAngle(): number;
    /** Return VoxelRollingContact lateral slide friction. */
    GetLateralSlideFriction(): number;
    /** Override sidewall friction, or reset it to inherit ordinary volume friction. */
    SetSidewallFriction(friction: number): void;
    /** Reset VoxelRollingContact sidewall friction. */
    ResetSidewallFriction(): void;
    /** Return VoxelRollingContact sidewall friction. */
    GetSidewallFriction(): number;
    /** Override non-support friction, or reset it to inherit ordinary volume friction. */
    SetNonSupportFriction(friction: number): void;
    /** Reset VoxelRollingContact non support friction. */
    ResetNonSupportFriction(): void;
    /** Return VoxelRollingContact non support friction. */
    GetNonSupportFriction(): number;
    /** Set support-normal blend range as dot products against gravity-up. */
    SetSupportRange(noGripDot: number, fullGripDot: number): void;
    /** Return VoxelRollingContact no grip dot. */
    GetNoGripDot(): number;
    /** Return VoxelRollingContact full grip dot. */
    GetFullGripDot(): number;
    /** Set dimensionless rolling-resistance coefficient. */
    SetRollingResistance(coefficient: number): void;
    /** Return VoxelRollingContact rolling resistance. */
    GetRollingResistance(): number;
    /** Previous completed physics-step telemetry. */
    HasSupport(): boolean;
    /** Return VoxelRollingContact support contact count. */
    GetSupportContactCount(): number;
    /** Return VoxelRollingContact non support contact count. */
    GetNonSupportContactCount(): number;
    /** Return VoxelRollingContact sidewall contact count. */
    GetSidewallContactCount(): number;
    /** Return VoxelRollingContact normal load. */
    GetNormalLoad(): number;
    /** Return VoxelRollingContact longitudinal slip ratio. */
    GetLongitudinalSlipRatio(): number;
    /** Return VoxelRollingContact lateral slip angle. */
    GetLateralSlipAngle(): number;
    /** Return VoxelRollingContact longitudinal force. */
    GetLongitudinalForce(): number;
    /** Return VoxelRollingContact lateral force. */
    GetLateralForce(): number;
    /** Return VoxelRollingContact combined grip usage. */
    GetCombinedGripUsage(): number;
    /** Return VoxelRollingContact support normal dot. */
    GetSupportNormalDot(): number;
}
/** 以 VoxelRollingContactInstance 访问 VoxelRollingContact 的属性和实例方法。 */
export type VoxelRollingContact = VoxelRollingContactInstance;
/**
 * Voxel vehicle，继承自 Component。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class VoxelVehicleInstance {
    private constructor();
    /** The VoxelVehicle maximum drive force. */
    get maxDriveForce(): number;
    /** Set the VoxelVehicle maximum drive force. */
    set maxDriveForce(value: number);
    /** The VoxelVehicle maximum steer angle. */
    get maxSteerAngle(): number;
    /** Set the VoxelVehicle maximum steer angle. */
    set maxSteerAngle(value: number);
    /** The VoxelVehicle steer speed falloff. */
    get steerSpeedFalloff(): number;
    /** Set the VoxelVehicle steer speed falloff. */
    set steerSpeedFalloff(value: number);
    /** The VoxelVehicle maximum speed. */
    get maxSpeed(): number;
    /** Set the VoxelVehicle maximum speed. */
    set maxSpeed(value: number);
    /** The VoxelVehicle grip. */
    get grip(): number;
    /** Set the VoxelVehicle grip. */
    set grip(value: number);
    /** The VoxelVehicle rolling resistance. */
    get rollingResistance(): number;
    /** Set the VoxelVehicle rolling resistance. */
    set rollingResistance(value: number);
    /** Whether skid steer is enabled for VoxelVehicle. */
    get skidSteer(): boolean;
    /** Enable or disable skid steer for VoxelVehicle. */
    set skidSteer(value: boolean);
    /** The VoxelVehicle forward speed. */
    get forwardSpeed(): number;
    /** The VoxelVehicle wheel count. */
    get wheelCount(): number;
    /**
     * Add a suspension corner (chassis-local attach point). Wheels are usually authored
     * once at assembly; the array serializes with the component.
     */
    AddWheel(attachLocal: ApiMath.Vector3, radius: number, restLength: number, stiffness: number, damping: number, steers: boolean, drives: boolean): void;
    /** Clear wheels. */
    ClearWheels(): void;
    /** Return wheel count. */
    GetWheelCount(): number;
    /**
     * Driver intent for the coming steps: throttle and steer in [-1, 1], brake in [0, 1]. Call
     * once per rendered frame after adding the wheels at assembly time.
     */
    SetInput(throttle: number, steer: number, brake: number): void;
    /** Peak drive force per driven wheel (N) and max steering lock (degrees). */
    SetMaxDriveForce(force: number): void;
    /** Return max drive force. */
    GetMaxDriveForce(): number;
    /** Set maximum steering angle in degrees. */
    SetMaxSteerAngle(degrees: number): void;
    /** Return maximum steering angle in degrees. */
    GetMaxSteerAngle(): number;
    /**
     * Speed-sensitive steering falloff (per m/s): the effective steer angle is
     * maxSteerAngle / (1 + |forwardSpeed| * falloff) — full lock when parking, less at
     * speed so a fast turn stays an arc instead of a slide. 0 disables, default 0.08.
     */
    SetSteerSpeedFalloff(perMs: number): void;
    /** Return steer speed falloff. */
    GetSteerSpeedFalloff(): number;
    /**
     * Top speed (m/s): drive force fades linearly to zero as forward speed approaches it;
     * braking by opposite throttle keeps full authority. 0 = unlimited (default), but with
     * no aerodynamic drag a constant drive force pushes even a bulldozer to highway speed. A
     * deliberately low cap is part of a heavy machine's handling model.
     */
    SetMaxSpeed(metersPerSecond: number): void;
    /** Return max speed. */
    GetMaxSpeed(): number;
    /** Tyre grip: lateral slip is cancelled up to this fraction per step (0-1). Lower drifts. */
    SetGrip(grip: number): void;
    /** Return grip. */
    GetGrip(): number;
    /**
     * Rolling resistance on coasting wheels: this fraction of the roll speed is cancelled
     * per step (default 0.02 ≈ 1.2/s at 60 Hz — what stops an idle car). Aircraft landing
     * gear must set it much lower or the takeoff roll saturates at walking pace: 0.02
     * per step on free-rolling gear eats a fighter's entire thrust by ~6 m/s (measured).
     */
    SetRollingResistance(perStep: number): void;
    /** Return rolling resistance. */
    GetRollingResistance(): number;
    /** Ground speed along the chassis forward axis, m/s (telemetry). */
    GetForwardSpeed(): number;
    /**
     * Per-wheel suspension state, refreshed every solver step. What wheel VISUALS need:
     * the wheel centre sits (restLength - compression) below the attach point.
     */
    GetWheelCompression(index: number): number;
    /** Return true if the wheel suspension ray is supported. */
    IsWheelGrounded(index: number): boolean;
    /**
     * Tank-style differential steering for tracked vehicles. Steer input scales the drive
     * force per side instead of yawing wheels: full steer with zero throttle pivots in
     * place. Front-wheel yaw steering is hopeless on a six-wheel tracked layout — the four
     * straight wheels' lateral grip simply out-votes it.
     */
    SetSkidSteer(enable: boolean): void;
    /** Return true if differential skid steering is enabled. */
    IsSkidSteer(): boolean;
    /**
     * Per-wheel steering authority in [-1, 1]; negative counter-steers (forklift rear
     * axle). AddWheel's bool is shorthand for 1 or 0.
     */
    SetWheelSteerFactor(index: number, factor: number): void;
    /** Return wheel steer factor. */
    GetWheelSteerFactor(index: number): number;
    /**
     * World-space ground contact of the wheel's ray (valid while grounded). Wheel visuals
     * that sit radius above this point kiss the ground at ANY body roll or pitch.
     */
    GetWheelContactPoint(index: number): ApiMath.Vector3;
    /** Last solver-step steer angle in degrees for this wheel (0 if skid-steering). */
    GetWheelSteerAngle(index: number): number;
}
/** 以 VoxelVehicleInstance 访问 VoxelVehicle 的属性和实例方法。 */
export type VoxelVehicle = VoxelVehicleInstance;
/**
 * Voxel volume，继承自 Component。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class VoxelVolumeInstance {
    private constructor();
    /** The VoxelVolume client body mode. */
    get clientBodyMode(): number;
    /** Set the VoxelVolume client body mode. */
    set clientBodyMode(value: number);
    /** 是否已完成内容加载。 */
    get contentReady(): boolean;
    /** Whether remote replica is enabled for VoxelVolume. */
    get remoteReplica(): boolean;
    /** The VoxelVolume voxel size. */
    get voxelSize(): number;
    /** Set the VoxelVolume voxel size. */
    set voxelSize(value: number);
    /** 是否可被破坏。 */
    get destructible(): boolean;
    /** Enable or disable destructible for VoxelVolume. */
    set destructible(value: boolean);
    /** Whether evictable is enabled for VoxelVolume. */
    get evictable(): boolean;
    /** Enable or disable evictable for VoxelVolume. */
    set evictable(value: boolean);
    /** The VoxelVolume density. */
    get density(): number;
    /** Set the VoxelVolume density. */
    set density(value: number);
    /** 刚体质量。 */
    get mass(): number;
    /** The VoxelVolume solid volume. */
    get solidVolume(): number;
    /** The VoxelVolume buoyancy. */
    get buoyancy(): number;
    /** Set the VoxelVolume buoyancy. */
    set buoyancy(value: number);
    /** The VoxelVolume com offset. */
    get comOffset(): ApiMath.Vector3;
    /** Set the VoxelVolume com offset. */
    set comOffset(value: ApiMath.Vector3);
    /** 线速度。 */
    get linearVelocity(): ApiMath.Vector3;
    /** 设置线速度。 */
    set linearVelocity(value: ApiMath.Vector3);
    /** 角速度。 */
    get angularVelocity(): ApiMath.Vector3;
    /** 设置角速度。 */
    set angularVelocity(value: ApiMath.Vector3);
    /** The VoxelVolume linear damping. */
    get linearDamping(): number;
    /** Set the VoxelVolume linear damping. */
    set linearDamping(value: number);
    /** The VoxelVolume angular damping. */
    get angularDamping(): number;
    /** Set the VoxelVolume angular damping. */
    set angularDamping(value: number);
    /** The VoxelVolume gravity factor. */
    get gravityFactor(): number;
    /** Set the VoxelVolume gravity factor. */
    set gravityFactor(value: number);
    /** 是否受重力影响。 */
    get useGravity(): boolean;
    /** Enable or disable use gravity for VoxelVolume. */
    set useGravity(value: boolean);
    /** The VoxelVolume friction. */
    get friction(): number;
    /** Set the VoxelVolume friction. */
    set friction(value: number);
    /** The VoxelVolume restitution. */
    get restitution(): number;
    /** Set the VoxelVolume restitution. */
    set restitution(value: number);
    /** The VoxelVolume collision layer. */
    get collisionLayer(): number;
    /** Set the VoxelVolume collision layer. */
    set collisionLayer(value: number);
    /** The VoxelVolume collision mask. */
    get collisionMask(): number;
    /** Set the VoxelVolume collision mask. */
    set collisionMask(value: number);
    /** The VoxelVolume collision group. */
    get collisionGroup(): number;
    /** Set the VoxelVolume collision group. */
    set collisionGroup(value: number);
    /** The VoxelVolume volume id. */
    get volumeId(): number;
    /** The VoxelVolume collision shape type. */
    get collisionShapeType(): number;
    /** The VoxelVolume collision shape size. */
    get collisionShapeSize(): ApiMath.Vector3;
    /** The VoxelVolume collision shape offset. */
    get collisionShapeOffset(): ApiMath.Vector3;
    /** The VoxelVolume collision shape rotation. */
    get collisionShapeRotation(): ApiMath.Quaternion;
    /** The VoxelVolume assembly. */
    get assembly(): VoxelAssembly;
    /** The VoxelVolume assembly root volume. */
    get assemblyRootVolume(): VoxelVolume;
    /** Whether assembly root is enabled for VoxelVolume. */
    get assemblyRoot(): boolean;
    /** Whether ccd is enabled for VoxelVolume. */
    get ccdEnabled(): boolean;
    /** Enable or disable ccd for VoxelVolume. */
    set ccdEnabled(value: boolean);
    /**
     * Same as GetGrid(): rebuilds released CPU voxel data and keeps it resident; may be Lua nil.
     * 封装要求返回有效对象，原生返回空值时会触发 SDK 返回值检查。
     */
    get grid(): ApiResources.VoxelGrid;
    /** Writable: assignment swaps the model and re-bakes in place. */
    get voxelModel(): ApiResources.VoxelModel;
    /** Set voxel model for VoxelVolume. Writable: assignment swaps the model and re-bakes in place. */
    set voxelModel(value: ApiResources.VoxelModel);
    /** The VoxelVolume voxel model name. */
    get voxelModelName(): string;
    /** The VoxelVolume material. */
    get material(): ApiResources.Material;
    /** Set the VoxelVolume material. */
    set material(value: ApiResources.Material);
    /** The VoxelVolume vertex count. */
    get vertexCount(): number;
    /** Whether geometry dirty is enabled for VoxelVolume. */
    get geometryDirty(): boolean;
    /** 是否为静态对象。 */
    get static(): boolean;
    /** Whether tumbling is enabled for VoxelVolume. */
    get tumbling(): boolean;
    /** Whether re settling is enabled for VoxelVolume. */
    get reSettling(): boolean;
    /** True once complete authoritative content has been installed; later diffs keep it ready. */
    IsContentReady(): boolean;
    /** Check whether VoxelVolume is remote replica. */
    IsRemoteReplica(): boolean;
    /** CollisionProxy is the default. Simulated is reserved and rejected in Phase 1. */
    SetClientBodyMode(mode: number): void;
    /** Return VoxelVolume client body mode. */
    GetClientBodyMode(): number;
    /**
     * Allocate the grid. Voxels start empty; fill them and then call MarkGeometryDirty.
     * Allocation happens here, inside the engine module, because grid storage grows through
     * engine code and freeing it from another binary would hit the wrong heap — see
     * docs/gotchas/development-gotchas.md.
     */
    SetDimensions(dimX: number, dimY: number, dimZ: number): void;
    /** Set the voxel edge length in world units. */
    SetVoxelSize(size: number): void;
    /** Return the voxel edge length in world units. */
    GetVoxelSize(): number;
    /** 返回并保留体素网格。只需统计实体数量时调用 GetSolidCount()，可避免构建网格。 */
    GetGrid(): ApiResources.VoxelGrid;
    /** Number of solid voxels. Never rebuilds or pins released CPU voxel data. */
    GetSolidCount(): number;
    /**
     * Request a surface rebuild. Coalesced: several hits in one frame cost one remesh.
     * Also clears any coalesced DDA damage box — a full-dirty request overrides it.
     */
    MarkGeometryDirty(): void;
    /**
     * Mark only the chunks overlapping an inclusive voxel region (plus one voxel of margin —
     * removing a voxel exposes faces of its NEIGHBOURS, which may live in the next chunk).
     * This is what keeps a blast from re-meshing an entire building.
     */
    MarkRegionDirty(x0: number, y0: number, z0: number, x1: number, y1: number, z1: number): void;
    /** Return true if render geometry is waiting to be rebuilt. */
    IsGeometryDirty(): boolean;
    /**
     * Rebuild the render surface now. Normally driven by the world once per frame; exposed so
     * tests and tools can force it.
     */
    RebuildGeometry(): void;
    /** Set material. */
    SetMaterial(material: ApiResources.Material): void;
    /** Return material. */
    GetMaterial(): ApiResources.Material;
    /**
     * Which palette bank this volume's grid bytes index (see the bank section in
     * VoxelPhysicsWorld.h). Serialized; default 0, so every pre-bank scene loads
     * unchanged. Set by the bake (bank chosen for the model) and inherited by fragments
     * and spall — a piece must keep meaning the same colours it meant on its parent.
     * Changing it on a live volume re-skins on the next rebuild (the default material is
     * per bank). Custom SurfaceShaders address the palette through the engine include
     * (voxel_palette_uv); the engine writes this volume's slot into their material.
     * Effective palette domain, latched when the volume is adopted or baked.
     */
    GetPaletteDomain(): number;
    /** Return VoxelVolume palette bank. */
    GetPaletteBank(): number;
    /**
     * GPU palette atlas slot currently holding this volume's bank (equal to the bank with the
     * Legacy layout), or 4294967295 when not attached to a world in a scene. Diagnostics only.
     */
    GetPaletteSlot(): number;
    /** Set palette bank. */
    SetPaletteBank(bank: number): void;
    /**
     * Vertices in the current surface mesh. Zero means nothing has been built yet.
     * During a LOD transition this counts BOTH tables — the retired level still on
     * screen and the new one building — because both hold GPU buffers and the point of
     * this number is honest memory accounting.
     */
    GetVertexCount(): number;
    /**
     * The level the current chunk table meshes at: level L covers cells of 2^L voxels
     * in groups of 32*2^L per axis (one whole 256^3 volume is a single group at level
     * 3). Uniform per volume — mixing levels inside one volume would open seams at
     * internal level boundaries that any-solid dilation only prevents ACROSS volumes,
     * and the target scale (a building per volume, far smaller than a ring's width)
     * never straddles rings anyway. Read-only from script because the world's ring pass owns it;
     * debug overlays and tests may inspect it.
     */
    GetMeshLodLevel(): number;
    /**
     * Predicates alongside GetState because the Lua bindings cannot express a scoped enum —
     * every .pkg in this engine uses plain enums — and three named questions read better from
     * script than an integer compared against invented constants.
     */
    IsStatic(): boolean;
    /** Return true if the volume is in the tumbling state. */
    IsTumbling(): boolean;
    /** Return true if the volume is settling on its exact proxy before freezing. */
    IsReSettling(): boolean;
    /**
     * Set whether damage may modify this volume. Terrain usually clears this because world-point
     * damage cannot otherwise distinguish scenery from a target; without it a vehicle carrying
     * an impact probe digs a trench along its route. With voxel.dda.release_cpu_grid enabled,
     * enabling it rebuilds released CPU voxel data first; if that fails (failed model reload)
     * the flag stays unchanged and an error is logged.
     */
    SetDestructible(destructible: boolean): void;
    /** Whether damage may remove voxels from this volume. True by default. */
    IsDestructible(): boolean;
    /**
     * Set whether the debris budget may delete this volume. Spall rubble starts evictable;
     * severed pieces inherit their parent's policy, so a fallen roof is not deleted to make room
     * for pebbles.
     */
    SetEvictable(evictable: boolean): void;
    /** Whether the debris budget may delete this volume to make room. False by default. */
    IsEvictable(): boolean;
    /**
     * Set whether this volume takes part in collision. Takes effect at once, in both directions,
     * and never builds or removes a body: a body the volume has keeps simulating with its mass,
     * velocity, constraints and grabs, and only contacts, physics rays, shape casts and character
     * controllers stop or start seeing it. Use it for vehicle visual wheels (a body of their own
     * would pin the car on its suspension anchors) and for parts that pass through the world while
     * staying jointed, such as stowed crane outriggers. A volume without a body (created by script,
     * or loaded non-collidable like a vehicle prefab's chassis) still gets its first body only from
     * FinalizeVolume or FinalizeVolumeAsDynamic, which pick static or dynamic.
     * With voxel.dda.release_cpu_grid enabled, enabling it rebuilds released CPU voxel data
     * first; if that fails (failed model reload) the flag stays unchanged and an error is logged.
     */
    SetCollidable(collidable: boolean): void;
    /**
     * Whether this volume takes part in collision: false filters it out of contacts, physics rays,
     * shape casts and character controllers without removing its body. The exact grid queries
     * (RaycastGrid, RaycastGridSingle) still see it. Scene-load adoption builds no body for a
     * volume saved non-collidable; an explicit Finalize call builds one regardless of this flag.
     */
    IsCollidable(): boolean;
    /**
     * Set density in kilograms per cubic metre for dynamic mass calculation. Fragments inherit
     * it from their parent.
     */
    SetDensity(density: number): void;
    /**
     * Density in kg/m^3, used for this volume's own mass when dynamic and inherited by anything
     * broken off it. Fragments of a wooden hut should not weigh like concrete.
     */
    GetDensity(): number;
    /**
     * Derived from density and current solid voxel volume. There is
     * intentionally no SetMass.
     */
    GetMass(): number;
    /** Return occupied voxel volume in cubic metres. */
    GetSolidVolume(): number;
    /**
     * Buoyancy factor override for the world's water plane. 0 (default) = automatic from
     * density (1000/density: wood floats, stone sinks — Jolt convention, 1 = neutral).
     * Boats override upward to represent the sealed hull's trapped air, and scale it back
     * down as the hull is breached, which is what makes a shot-up yacht sink believably.
     */
    SetBuoyancy(buoyancy: number): void;
    /** Return buoyancy. */
    GetBuoyancy(): number;
    /**
     * Centre-of-mass offset in volume-local metres. Boats push it below the keel (negative y)
     * for passive self-righting: near-square hull sections have a stable ~45-degree heeled
     * equilibrium (the square-log-floats-diagonally problem), and script-side control loops
     * failed twice at fixing it (undamped P diverges at the roll natural frequency; PD with
     * finite-difference rate injects energy through its one-frame lag). Set before
     * FinalizeVolumeAsDynamic; every later damage-rebuild proxy inherits it automatically.
     */
    SetComOffset(offset: ApiMath.Vector3): void;
    /** Return the centre-of-mass offset in volume-local space. */
    GetComOffset(): ApiMath.Vector3;
    /**
     * World-space velocity of the simulation body. Zero for static or body-less volumes;
     * setters are ignored for those. This is the flight-model API: lift and drag need
     * airspeed, and control loops that difference node poses instead are frame-rate coupled.
     */
    GetLinearVelocity(): ApiMath.Vector3;
    /** Set linear velocity in world space, in metres per second. */
    SetLinearVelocity(velocity: ApiMath.Vector3): void;
    /** Return angular velocity in world space, in radians per second. */
    GetAngularVelocity(): ApiMath.Vector3;
    /** Set angular velocity in world space, in radians per second. */
    SetAngularVelocity(velocity: ApiMath.Vector3): void;
    /**
     * Motion damping, Jolt semantics (roughly the fraction of velocity shed per second;
     * default 0.05). Aircraft raise angular damping for attitude stability instead of
     * hand-writing counter-torques every frame. Live changes apply immediately.
     */
    SetLinearDamping(damping: number): void;
    /** Return linear damping. */
    GetLinearDamping(): number;
    /** Set angular damping. */
    SetAngularDamping(damping: number): void;
    /** Return angular damping. */
    GetAngularDamping(): number;
    /**
     * Gravity multiplier for this body: 1 = normal (default), 0 = weightless. Hover
     * assistance for helicopters; pieces broken off always fall at 1.
     */
    SetGravityFactor(factor: number): void;
    /** Return gravity factor. */
    GetGravityFactor(): number;
    /** Set use gravity. */
    SetUseGravity(enable: boolean): void;
    /** Return true if world gravity affects the volume. */
    GetUseGravity(): boolean;
    /**
     * Continuous collision detection (Jolt LinearCast), off by default. A fast mover
     * crosses more than a voxel wall's thickness per step (200 m/s at 60 Hz is 3.3 m),
     * so discrete collision tunnels straight through — fast movers must opt in.
     */
    SetCcdEnabled(enable: boolean): void;
    /** Return true if continuous collision detection is enabled. */
    IsCcdEnabled(): boolean;
    /**
     * Damp only one volume-local angular axis. For an assembly member the axis
     * is transformed by that member and the torque is applied to the shared
     * body.
     */
    SetDirectionalAngularDamping(localAxis: ApiMath.Vector3, damping: number, ...options: [maxTorque?: number]): void;
    /** Clear directional angular damping. */
    ClearDirectionalAngularDamping(localAxis: ApiMath.Vector3): void;
    /**
     * RigidBody-style force API, always world-space and automatically waking the
     * shared body.
     */
    ApplyForce(force: ApiMath.Vector3): void;
    /** Apply impulse in newton-seconds. */
    ApplyImpulse(impulse: ApiMath.Vector3): void;
    /** Apply torque in newton-metres. */
    ApplyTorque(torque: ApiMath.Vector3): void;
    /** Apply angular impulse in newton-metre-seconds. */
    ApplyTorqueImpulse(torqueImpulse: ApiMath.Vector3): void;
    /** Clear accumulated force and torque without clearing velocity. */
    ResetForces(): void;
    /** Return world-space velocity at the specified world-space point. */
    GetVelocityAtPoint(worldPosition: ApiMath.Vector3): ApiMath.Vector3;
    /** Wake the solver body. */
    Activate(): void;
    /** Return whether the underlying shared rigid body is active (not sleeping). */
    IsActive(): boolean;
    /**
     * Per-volume contact material. Negative serialized values mean inherit the
     * world default.
     */
    SetFriction(friction: number): void;
    /** Return friction. */
    GetFriction(): number;
    /** Reset friction to world default. */
    ResetFrictionToWorldDefault(): void;
    /** Return true if friction overrides the world default. */
    HasFrictionOverride(): boolean;
    /** Set restitution. */
    SetRestitution(restitution: number): void;
    /** Return restitution. */
    GetRestitution(): number;
    /** Reset restitution to world default. */
    ResetRestitutionToWorldDefault(): void;
    /** Return true if restitution overrides the world default. */
    HasRestitutionOverride(): boolean;
    /**
     * Member-level collision filtering. Layer is this volume's category; mask contains the
     * categories it accepts. Assembly contacts and scene queries resolve the exact member before
     * applying these values, even though all members share one broad-phase body.
     */
    SetCollisionLayer(layer: number): void;
    /** Return collision layer. */
    GetCollisionLayer(): number;
    /** Set collision mask. */
    SetCollisionMask(mask: number): void;
    /** Return collision mask. */
    GetCollisionMask(): number;
    /** Set collision layer and mask. */
    SetCollisionLayerAndMask(layer: number, mask: number): void;
    /** Set collision group. */
    SetCollisionGroup(group: number): void;
    /** Return collision group. */
    GetCollisionGroup(): number;
    /** Return volume id. */
    GetVolumeId(): number;
    /**
     * Analytic proxies affect physics only and never duplicate or replace the voxel grid used by
     * rendering and destruction. Any later occupancy mutation resets the policy to Auto; material
     * or palette edits preserve it because they do not change the occupied shape.
     */
    SetCollisionShapeAuto(): void;
    /** Derive cylinder dimensions from occupied bounds and orient its main axis to localAxis. */
    SetCollisionCylinderAuto(localAxis: ApiMath.Vector3): void;
    /** Return collision shape type. */
    GetCollisionShapeType(): number;
    /** Return collision shape size. */
    GetCollisionShapeSize(): ApiMath.Vector3;
    /** Return collision shape offset. */
    GetCollisionShapeOffset(): ApiMath.Vector3;
    /** Return collision shape rotation. */
    GetCollisionShapeRotation(): ApiMath.Quaternion;
    /**
     * Assembly membership is introduced by VoxelAssembly; standalone volumes
     * return null.
     */
    GetAssembly(): VoxelAssembly;
    /** Return assembly root volume. */
    GetAssemblyRootVolume(): VoxelVolume;
    /** Return true if this volume owns its assembly's shared body. */
    IsAssemblyRoot(): boolean;
    /**
     * Bind a different source .vox and re-bake the grid from it in place (body, constraints
     * and collision group survive). Null detaches; a model without a cache name is rejected,
     * because it could not re-bake on load. This is the script-facing model swap — a setter
     * that only recorded the reference would silently diverge it from the grid, and the
     * divergence would surface as a content swap on the next load. While bound, scene loading
     * re-bakes from the resource and skips voxel blob serialization; the first damage write
     * detaches automatically. Script that mutates the grid directly must call
     * DetachFromVoxelModel or those edits are lost on save. Detaching first rebuilds released
     * CPU voxel data (voxel.dda.release_cpu_grid); if that fails the volume stays bound and an
     * error is logged.
     */
    SetVoxelModel(model: ApiResources.VoxelModel): void;
    /**
     * Resolve the source model through the resource cache (loading it if needed). Null when
     * detached or when the volume was never baked from a named resource. By default the volume
     * stores only the name. With voxel.dda.release_cpu_grid enabled, a display-only volume
     * holds the model while its CPU voxel data may be released, so it can be rebuilt, picked
     * and uploaded from it; cache:ReleaseResources() cannot free the model meanwhile. The
     * reference is dropped once GetGrid() or a physics/edit change pins the data resident.
     */
    GetVoxelModel(): ApiResources.VoxelModel;
    /** Return voxel model name. */
    GetVoxelModelName(): string;
    /** Return true if a source voxel model is assigned. */
    HasVoxelModel(): boolean;
    /**
     * Sever the link to the source .vox so the current grid serializes as blobs, and stop
     * following its reloads. The world calls this on the first damage write; script that
     * mutates the grid directly must call it itself, or those edits are lost on the next save.
     */
    DetachFromVoxelModel(): void;
    /** Apply force in newtons at the specified world-space position. */
    ApplyForceByVector3(force: ApiMath.Vector3, worldPosition: ApiMath.Vector3): void;
    /** Apply impulse in newton-seconds. */
    ApplyImpulseByVector3(impulse: ApiMath.Vector3, worldPosition: ApiMath.Vector3): void;
    /** Use a box proxy with full local size. localOffset is relative to the occupied-bounds center. */
    SetCollisionBox(...args: [size: ApiMath.Vector3]): void;
    /** Use a box proxy with full local size. localOffset is relative to the occupied-bounds center. */
    SetCollisionBox(...args: [size: ApiMath.Vector3, localOffset: ApiMath.Vector3]): void;
    /** Use a box proxy with full local size. localOffset is relative to the occupied-bounds center. */
    SetCollisionBox(...args: [
        size: ApiMath.Vector3,
        localOffset: ApiMath.Vector3,
        localRotation: ApiMath.Quaternion
    ]): void;
    /** Use a sphere proxy. diameter is the full diameter and localOffset is relative to the occupied-bounds center. */
    SetCollisionSphere(...args: [diameter: number]): void;
    /** Use a sphere proxy. diameter is the full diameter and localOffset is relative to the occupied-bounds center. */
    SetCollisionSphere(...args: [diameter: number, localOffset: ApiMath.Vector3]): void;
    /** Use a capsule whose height is the total end-to-end height including both caps. */
    SetCollisionCapsule(...args: [diameter: number, height: number]): void;
    /** Use a capsule whose height is the total end-to-end height including both caps. */
    SetCollisionCapsule(...args: [diameter: number, height: number, localOffset: ApiMath.Vector3]): void;
    /** Use a capsule whose height is the total end-to-end height including both caps. */
    SetCollisionCapsule(...args: [
        diameter: number,
        height: number,
        localOffset: ApiMath.Vector3,
        localRotation: ApiMath.Quaternion
    ]): void;
    /** Use a cylinder proxy. Zero diameter and height derive both dimensions from occupied bounds. */
    SetCollisionCylinder(...args: []): void;
    /** Use a cylinder proxy. Zero diameter and height derive both dimensions from occupied bounds. */
    SetCollisionCylinder(...args: [diameter: number]): void;
    /** Use a cylinder proxy. Zero diameter and height derive both dimensions from occupied bounds. */
    SetCollisionCylinder(...args: [diameter: number, height: number]): void;
    /** Use a cylinder proxy. Zero diameter and height derive both dimensions from occupied bounds. */
    SetCollisionCylinder(...args: [diameter: number, height: number, localOffset: ApiMath.Vector3]): void;
    /** Use a cylinder proxy. Zero diameter and height derive both dimensions from occupied bounds. */
    SetCollisionCylinder(...args: [
        diameter: number,
        height: number,
        localOffset: ApiMath.Vector3,
        localRotation: ApiMath.Quaternion
    ]): void;
}
/** 以 VoxelVolumeInstance 访问 VoxelVolume 的属性和实例方法。 */
export type VoxelVolume = VoxelVolumeInstance;
/**
 * Water body，继承自 Component。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class WaterBodyInstance {
    private constructor();
    /** Set WaterBody bounds. */
    SetBounds(minimum: ApiMath.Vector3, maximum: ApiMath.Vector3): void;
    /** Return WaterBody bounds. */
    GetBounds(): ApiMath.BoundingBox;
    /** Set WaterBody material slot. */
    SetMaterialSlot(slot: number): void;
    /** Return WaterBody material slot. */
    GetMaterialSlot(): number;
    /** Set WaterBody priority. */
    SetPriority(priority: number): void;
    /** Return WaterBody priority. */
    GetPriority(): number;
    /** Set WaterBody density. */
    SetDensity(density: number): void;
    /** Return WaterBody density. */
    GetDensity(): number;
    /** Set WaterBody underwater material. */
    SetUnderwaterMaterial(material: ApiResources.Material): void;
    /** Return WaterBody underwater material. */
    GetUnderwaterMaterial(): ApiResources.Material;
    /** Set WaterBody medium enabled. */
    SetMediumEnabled(enable: boolean): void;
    /** Check whether WaterBody is medium enabled. */
    IsMediumEnabled(): boolean;
    /** Set WaterBody medium absorption. */
    SetMediumAbsorption(absorption: ApiMath.Vector3): void;
    /** Return WaterBody medium absorption. */
    GetMediumAbsorption(): ApiMath.Vector3;
    /** Set WaterBody medium scattering. */
    SetMediumScattering(scattering: ApiMath.Vector3): void;
    /** Return WaterBody medium scattering. */
    GetMediumScattering(): ApiMath.Vector3;
    /** Set WaterBody medium phase G. */
    SetMediumPhaseG(g: number): void;
    /** Return WaterBody medium phase G. */
    GetMediumPhaseG(): number;
    /** Set WaterBody caustics material. */
    SetCausticsMaterial(material: ApiResources.Material): void;
    /** Return WaterBody caustics material. */
    GetCausticsMaterial(): ApiResources.Material;
    /** Set WaterBody caustics extent. */
    SetCausticsExtent(extent: number): void;
    /** Return WaterBody caustics extent. */
    GetCausticsExtent(): number;
    /** Contains on WaterBody using worldPosition. */
    Contains(worldPosition: ApiMath.Vector3): boolean;
    /** Sample WaterBody surface. */
    SampleSurface(worldPosition: ApiMath.Vector3, time: number): ApiResources.WaterSurfaceSample;
    /** Set WaterBody ground view mask. */
    SetGroundViewMask(mask: number): void;
    /** Return WaterBody ground view mask. */
    GetGroundViewMask(): number;
    /** Set WaterBody ground resolution. */
    SetGroundResolution(resolution: number): void;
    /** Return WaterBody ground resolution. */
    GetGroundResolution(): number;
    /** Capture WaterBody ground. */
    CaptureGround(): void;
    /** Set WaterBody ground heights. */
    SetGroundHeights(worldXZ: ApiMath.Rect, width: number, height: number, heights: ReadonlyArray<number>): void;
    /** Clear WaterBody ground. */
    ClearGround(): void;
    /** Check for ground on WaterBody. */
    HasGround(): boolean;
    /** Return WaterBody ground height. */
    GetGroundHeight(worldPosition: ApiMath.Vector3, height: number): boolean;
}
/** 以 WaterBodyInstance 访问 WaterBody 的属性和实例方法。 */
export type WaterBody = WaterBodyInstance;
/**
 * Water surface，继承自 Component。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class WaterSurfaceInstance {
    private constructor();
    /** Sample WaterSurface surface. */
    SampleSurface(worldPosition: ApiMath.Vector3, time: number): ApiResources.WaterSurfaceSample;
}
/** 以 WaterSurfaceInstance 访问 WaterSurface 的属性和实例方法。 */
export type WaterSurface = WaterSurfaceInstance;
/**
 * Water world，继承自 Component。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class WaterWorldInstance {
    private constructor();
    /** Return WaterWorld time. */
    GetTime(): number;
    /** Sample WaterWorld surface. */
    SampleSurface(worldPosition: ApiMath.Vector3, time: number): ApiResources.WaterSurfaceSample;
    /** Sample WaterWorld surfaces. */
    SampleSurfaces(positions: ReadonlyArray<ApiMath.Vector3>, time: number): ReadonlyArray<ApiResources.WaterSurfaceSample>;
}
/** 以 WaterWorldInstance 访问 WaterWorld 的属性和实例方法。 */
export type WaterWorld = WaterWorldInstance;
/**
 * World partition cell，继承自 Component。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class WorldPartitionCellInstance {
    private constructor();
    /** The WorldPartitionCell pending count. */
    get pendingCount(): number;
    /** 是否已就绪。 */
    get ready(): boolean;
    /** Increment pending on WorldPartitionCell. */
    IncrementPending(): void;
    /** Decrement pending on WorldPartitionCell. */
    DecrementPending(): void;
    /** Return WorldPartitionCell pending count. */
    GetPendingCount(): number;
    /** 判断是否已就绪。 */
    IsReady(): boolean;
    /** Find WorldPartitionCell in parents. */
    FindInParents(node: Node): WorldPartitionCell;
}
/** 以 WorldPartitionCellInstance 访问 WorldPartitionCell 的属性和实例方法。 */
export type WorldPartitionCell = WorldPartitionCellInstance;
/**
 * World partition component，继承自 Component。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class WorldPartitionComponentInstance {
    private constructor();
    /** The WorldPartitionComponent number of grid levels. */
    get numGridLevels(): number;
    /** Whether debug draw is enabled for WorldPartitionComponent. */
    get debugDrawEnabled(): boolean;
    /** Enable or disable debug draw for WorldPartitionComponent. */
    set debugDrawEnabled(value: boolean);
    /** The WorldPartitionComponent maximum loading cells. */
    get maxLoadingCells(): number;
    /** Set the WorldPartitionComponent maximum loading cells. */
    set maxLoadingCells(value: number);
    /** The WorldPartitionComponent activation budget usec. */
    get activationBudgetUsec(): number;
    /** Set the WorldPartitionComponent activation budget usec. */
    set activationBudgetUsec(value: number);
    /** Whether initial load complete is enabled for WorldPartitionComponent. */
    get initialLoadComplete(): boolean;
    /** The WorldPartitionComponent loading progress. */
    get loadingProgress(): number;
    /** The WorldPartitionComponent total cells in range. */
    get totalCellsInRange(): number;
    /** The WorldPartitionComponent activated cells in range. */
    get activatedCellsInRange(): number;
    /** Add WorldPartitionComponent grid level. */
    AddGridLevel(level: number, cellSize: number, loadingRange: number, ...options: [unloadMargin?: number]): void;
    /** Load WorldPartitionComponent world data. */
    LoadWorldData(worldPartitionJsonPath: string): boolean;
    /** Return WorldPartitionComponent number of grid levels. */
    GetNumGridLevels(): number;
    /** Set WorldPartitionComponent debug draw enabled. */
    SetDebugDrawEnabled(enabled: boolean): void;
    /** Return WorldPartitionComponent debug draw enabled. */
    GetDebugDrawEnabled(): boolean;
    /** Set WorldPartitionComponent maximum loading cells. */
    SetMaxLoadingCells(maxCells: number): void;
    /** Return WorldPartitionComponent maximum loading cells. */
    GetMaxLoadingCells(): number;
    /** Set WorldPartitionComponent activation budget usec. */
    SetActivationBudgetUsec(usec: number): void;
    /** Return WorldPartitionComponent activation budget usec. */
    GetActivationBudgetUsec(): number;
    /** Check whether WorldPartitionComponent is initial load complete. */
    IsInitialLoadComplete(): boolean;
    /** Return WorldPartitionComponent loading progress. */
    GetLoadingProgress(): number;
    /** Return WorldPartitionComponent total cells in range. */
    GetTotalCellsInRange(): number;
    /** Return WorldPartitionComponent activated cells in range. */
    GetActivatedCellsInRange(): number;
}
/** 以 WorldPartitionComponentInstance 访问 WorldPartitionComponent 的属性和实例方法。 */
export type WorldPartitionComponent = WorldPartitionComponentInstance;
/**
 * Zone，继承自 Drawable。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class ZoneInstance {
    private constructor();
    /** The Zone bounding box. */
    get boundingBox(): ApiMath.BoundingBox;
    /** Set the Zone bounding box. */
    set boundingBox(value: ApiMath.BoundingBox);
    /** The Zone inverse world transform. */
    get inverseWorldTransform(): ApiMath.Matrix3x4;
    /** Ambient color. PBR materials use it as their flat ambient term only with the AMBIENT_COLOR ambient source; most scenes keep the default SH + IBL ambient (LightGroup presets, sourceTexture or SkyLightCapture), where it has no effect on PBR materials. */
    get ambientColor(): ApiMath.Color;
    /** Set ambient color for Zone. Ambient color. PBR materials use it as their flat ambient term only with the AMBIENT_COLOR ambient source; most scenes keep the default SH + IBL ambient (LightGroup presets, sourceTexture or SkyLightCapture), where it has no effect on PBR materials. */
    set ambientColor(value: ApiMath.Color);
    /** The Zone ambient start color. */
    get ambientStartColor(): ApiMath.Color;
    /** The Zone ambient end color. */
    get ambientEndColor(): ApiMath.Color;
    /** The Zone fog color. */
    get fogColor(): ApiMath.Color;
    /** Set the Zone fog color. */
    set fogColor(value: ApiMath.Color);
    /** Deprecated: use depthFogDensity (same value). */
    get fogDensity(): number;
    /** Set fog density for Zone. Deprecated: use depthFogDensity (same value). */
    set fogDensity(value: number);
    /** Deprecated: use depthFogStart (same value). */
    get fogStart(): number;
    /** Set fog start for Zone. Deprecated: use depthFogStart (same value). */
    set fogStart(value: number);
    /** Deprecated: use depthFogEnd (same value). */
    get fogEnd(): number;
    /** Set fog end for Zone. Deprecated: use depthFogEnd (same value). */
    set fogEnd(value: number);
    /** Deprecated: use heightFogHeight (same value). */
    get fogHeight(): number;
    /** Set fog height for Zone. Deprecated: use heightFogHeight (same value). */
    set fogHeight(value: number);
    /** Deprecated: use heightFogFalloff = fogHeightScale * 100. */
    get fogHeightScale(): number;
    /** Set fog height scale for Zone. Deprecated: use heightFogFalloff = fogHeightScale * 100. */
    set fogHeightScale(value: number);
    /** The Zone priority. */
    get priority(): number;
    /** Set the Zone priority. */
    set priority(value: number);
    /** Deprecated: use heightFogEnable (same value). */
    get heightFog(): boolean;
    /** Set height fog for Zone. Deprecated: use heightFogEnable (same value). */
    set heightFog(value: boolean);
    /** The Zone sky fog intensity. */
    get skyFogIntensity(): number;
    /** Set the Zone sky fog intensity. */
    set skyFogIntensity(value: number);
    /** Whether override is enabled for Zone. */
    get override(): boolean;
    /** Enable or disable override for Zone. */
    set override(value: boolean);
    /** Whether ambient gradient is enabled for Zone. */
    get ambientGradient(): boolean;
    /** Enable or disable ambient gradient for Zone. */
    set ambientGradient(value: boolean);
    /** The Zone zone texture. */
    get zoneTexture(): ApiResources.Texture;
    /** Set the Zone zone texture. */
    set zoneTexture(value: ApiResources.Texture);
    /** Ambient source. AMBIENT_PREBAKED (default) and AMBIENT_SKYBOX light PBR materials from SH + IBL; AMBIENT_COLOR uses the flat ambientColor instead of the SH. */
    get ambientSource(): number;
    /** Set ambient source for Zone. Ambient source. AMBIENT_PREBAKED (default) and AMBIENT_SKYBOX light PBR materials from SH + IBL; AMBIENT_COLOR uses the flat ambientColor instead of the SH. */
    set ambientSource(value: number);
    /** The Zone source texture. */
    get sourceTexture(): ApiResources.Texture;
    /** Set the Zone source texture. */
    set sourceTexture(value: ApiResources.Texture);
    /** The Zone ambient intensity. */
    get ambientIntensity(): number;
    /** Set the Zone ambient intensity. */
    set ambientIntensity(value: number);
    /** Whether auto exposure is enabled for Zone. */
    get autoExposureEnabled(): boolean;
    /** Enable or disable auto exposure for Zone. */
    set autoExposureEnabled(value: boolean);
    /** Whether auto exposure plus is enabled for Zone. */
    get autoExposurePlusEnabled(): boolean;
    /** Enable or disable auto exposure plus for Zone. */
    set autoExposurePlusEnabled(value: boolean);
    /** The Zone auto exposure minimum brightness. */
    get autoExposureMinBrightness(): number;
    /** Set the Zone auto exposure minimum brightness. */
    set autoExposureMinBrightness(value: number);
    /** The Zone auto exposure maximum brightness. */
    get autoExposureMaxBrightness(): number;
    /** Set the Zone auto exposure maximum brightness. */
    set autoExposureMaxBrightness(value: number);
    /** The Zone auto exposure bias. */
    get autoExposureBias(): number;
    /** Set the Zone auto exposure bias. */
    set autoExposureBias(value: number);
    /** The Zone auto exposure speed up. */
    get autoExposureSpeedUp(): number;
    /** Set the Zone auto exposure speed up. */
    set autoExposureSpeedUp(value: number);
    /** The Zone auto exposure speed down. */
    get autoExposureSpeedDown(): number;
    /** Set the Zone auto exposure speed down. */
    set autoExposureSpeedDown(value: number);
    /** Whether auto exposure force target is enabled for Zone. */
    get autoExposureForceTarget(): boolean;
    /** Enable or disable auto exposure force target for Zone. */
    set autoExposureForceTarget(value: boolean);
    /** Whether ssr is enabled for Zone. */
    get ssrEnabled(): boolean;
    /** Whether ssr use prev frame color is enabled for Zone. */
    get ssrUsePrevFrameColor(): boolean;
    /** The Zone ssr quality. */
    get ssrQuality(): number;
    /** Whether ssr denoiser is enabled for Zone. */
    get ssrDenoiserEnabled(): boolean;
    /** Whether ssgi is enabled for Zone. */
    get ssgiEnabled(): boolean;
    /** The Zone ssgi quality. */
    get ssgiQuality(): number;
    /** The Zone ssgi intensity. */
    get ssgiIntensity(): number;
    /** The Zone ssao radius. */
    get ssaoRadius(): number;
    /** The Zone ssao intensity. */
    get ssaoIntensity(): number;
    /** Whether motion blur is enabled for Zone. */
    get motionBlurEnabled(): boolean;
    /** Enable or disable motion blur for Zone. */
    set motionBlurEnabled(value: boolean);
    /** The Zone motion blur amount. */
    get motionBlurAmount(): number;
    /** Set the Zone motion blur amount. */
    set motionBlurAmount(value: number);
    /** The Zone motion blur maximum distortion. */
    get motionBlurMaxDistortion(): number;
    /** Set the Zone motion blur maximum distortion. */
    set motionBlurMaxDistortion(value: number);
    /** Whether tonemap LUT is enabled for Zone. */
    get tonemapLUTEnabled(): boolean;
    /** Enable or disable tonemap LUT for Zone. */
    set tonemapLUTEnabled(value: boolean);
    /** The Zone tonemap mode. */
    get tonemapMode(): number;
    /** Set the Zone tonemap mode. */
    set tonemapMode(value: number);
    /** The Zone tonemap LUT. */
    get tonemapLUT(): ApiResources.ColorLUT;
    /** Set the Zone tonemap LUT. */
    set tonemapLUT(value: ApiResources.ColorLUT);
    /** The Zone tonemap exposure. */
    get tonemapExposure(): number;
    /** Set the Zone tonemap exposure. */
    set tonemapExposure(value: number);
    /** The Zone tonemap film slope. */
    get tonemapFilmSlope(): number;
    /** Set the Zone tonemap film slope. */
    set tonemapFilmSlope(value: number);
    /** The Zone tonemap film toe. */
    get tonemapFilmToe(): number;
    /** Set the Zone tonemap film toe. */
    set tonemapFilmToe(value: number);
    /** The Zone tonemap film shoulder. */
    get tonemapFilmShoulder(): number;
    /** Set the Zone tonemap film shoulder. */
    set tonemapFilmShoulder(value: number);
    /** The Zone tonemap film black clip. */
    get tonemapFilmBlackClip(): number;
    /** Set the Zone tonemap film black clip. */
    set tonemapFilmBlackClip(value: number);
    /** The Zone tonemap film white clip. */
    get tonemapFilmWhiteClip(): number;
    /** Set the Zone tonemap film white clip. */
    set tonemapFilmWhiteClip(value: number);
    /** The Zone tonemap ag X look. */
    get tonemapAgXLook(): number;
    /** Set the Zone tonemap ag X look. */
    set tonemapAgXLook(value: number);
    /** The Zone temperature type. */
    get temperatureType(): number;
    /** Set the Zone temperature type. */
    set temperatureType(value: number);
    /** The Zone white temp. */
    get whiteTemp(): number;
    /** Set the Zone white temp. */
    set whiteTemp(value: number);
    /** The Zone white tint. */
    get whiteTint(): number;
    /** Set the Zone white tint. */
    set whiteTint(value: number);
    /** The Zone color saturation. */
    get colorSaturation(): ApiMath.Vector4;
    /** Set the Zone color saturation. */
    set colorSaturation(value: ApiMath.Vector4);
    /** The Zone color saturation shadows. */
    get colorSaturationShadows(): ApiMath.Vector4;
    /** Set the Zone color saturation shadows. */
    set colorSaturationShadows(value: ApiMath.Vector4);
    /** The Zone color saturation midtones. */
    get colorSaturationMidtones(): ApiMath.Vector4;
    /** Set the Zone color saturation midtones. */
    set colorSaturationMidtones(value: ApiMath.Vector4);
    /** The Zone color saturation highlights. */
    get colorSaturationHighlights(): ApiMath.Vector4;
    /** Set the Zone color saturation highlights. */
    set colorSaturationHighlights(value: ApiMath.Vector4);
    /** The Zone color contrast. */
    get colorContrast(): ApiMath.Vector4;
    /** Set the Zone color contrast. */
    set colorContrast(value: ApiMath.Vector4);
    /** The Zone color contrast shadows. */
    get colorContrastShadows(): ApiMath.Vector4;
    /** Set the Zone color contrast shadows. */
    set colorContrastShadows(value: ApiMath.Vector4);
    /** The Zone color contrast midtones. */
    get colorContrastMidtones(): ApiMath.Vector4;
    /** Set the Zone color contrast midtones. */
    set colorContrastMidtones(value: ApiMath.Vector4);
    /** The Zone color contrast highlights. */
    get colorContrastHighlights(): ApiMath.Vector4;
    /** Set the Zone color contrast highlights. */
    set colorContrastHighlights(value: ApiMath.Vector4);
    /** The Zone color gamma. */
    get colorGamma(): ApiMath.Vector4;
    /** Set the Zone color gamma. */
    set colorGamma(value: ApiMath.Vector4);
    /** The Zone color gamma shadows. */
    get colorGammaShadows(): ApiMath.Vector4;
    /** Set the Zone color gamma shadows. */
    set colorGammaShadows(value: ApiMath.Vector4);
    /** The Zone color gamma midtones. */
    get colorGammaMidtones(): ApiMath.Vector4;
    /** Set the Zone color gamma midtones. */
    set colorGammaMidtones(value: ApiMath.Vector4);
    /** The Zone color gamma highlights. */
    get colorGammaHighlights(): ApiMath.Vector4;
    /** Set the Zone color gamma highlights. */
    set colorGammaHighlights(value: ApiMath.Vector4);
    /** The Zone color gain. */
    get colorGain(): ApiMath.Vector4;
    /** Set the Zone color gain. */
    set colorGain(value: ApiMath.Vector4);
    /** The Zone color gain shadows. */
    get colorGainShadows(): ApiMath.Vector4;
    /** Set the Zone color gain shadows. */
    set colorGainShadows(value: ApiMath.Vector4);
    /** The Zone color gain midtones. */
    get colorGainMidtones(): ApiMath.Vector4;
    /** Set the Zone color gain midtones. */
    set colorGainMidtones(value: ApiMath.Vector4);
    /** The Zone color gain highlights. */
    get colorGainHighlights(): ApiMath.Vector4;
    /** Set the Zone color gain highlights. */
    set colorGainHighlights(value: ApiMath.Vector4);
    /** The Zone color offset. */
    get colorOffset(): ApiMath.Vector4;
    /** Set the Zone color offset. */
    set colorOffset(value: ApiMath.Vector4);
    /** The Zone color offset shadows. */
    get colorOffsetShadows(): ApiMath.Vector4;
    /** Set the Zone color offset shadows. */
    set colorOffsetShadows(value: ApiMath.Vector4);
    /** The Zone color offset midtones. */
    get colorOffsetMidtones(): ApiMath.Vector4;
    /** Set the Zone color offset midtones. */
    set colorOffsetMidtones(value: ApiMath.Vector4);
    /** The Zone color offset highlights. */
    get colorOffsetHighlights(): ApiMath.Vector4;
    /** Set the Zone color offset highlights. */
    set colorOffsetHighlights(value: ApiMath.Vector4);
    /** The Zone color correction shadows max. */
    get colorCorrectionShadowsMax(): number;
    /** Set the Zone color correction shadows max. */
    set colorCorrectionShadowsMax(value: number);
    /** The Zone color correction highlights min. */
    get colorCorrectionHighlightsMin(): number;
    /** Set the Zone color correction highlights min. */
    set colorCorrectionHighlightsMin(value: number);
    /** The Zone color correction highlights max. */
    get colorCorrectionHighlightsMax(): number;
    /** Set the Zone color correction highlights max. */
    set colorCorrectionHighlightsMax(value: number);
    /** The Zone blue correction. */
    get blueCorrection(): number;
    /** Set the Zone blue correction. */
    set blueCorrection(value: number);
    /** The Zone expand gamut. */
    get expandGamut(): number;
    /** Set the Zone expand gamut. */
    set expandGamut(value: number);
    /** The Zone tone curve amount. */
    get toneCurveAmount(): number;
    /** Set the Zone tone curve amount. */
    set toneCurveAmount(value: number);
    /** The Zone toon shading params. */
    get toonShadingParams(): ApiResources.ToonShadingParams;
    /** Set the Zone toon shading params. */
    set toonShadingParams(value: ApiResources.ToonShadingParams);
    /** Whether bloom plus is enabled for Zone. */
    get bloomPlusEnabled(): boolean;
    /** Enable or disable bloom plus for Zone. */
    set bloomPlusEnabled(value: boolean);
    /** The Zone bloom threshold. */
    get bloomThreshold(): number;
    /** Set the Zone bloom threshold. */
    set bloomThreshold(value: number);
    /** The Zone bloom weight. */
    get bloomWeight(): number;
    /** Set the Zone bloom weight. */
    set bloomWeight(value: number);
    /** The Zone bloom plus intensity. */
    get bloomPlusIntensity(): number;
    /** Set the Zone bloom plus intensity. */
    set bloomPlusIntensity(value: number);
    /** The Zone bloom mode. */
    get bloomMode(): number;
    /** Set the Zone bloom mode. */
    set bloomMode(value: number);
    /** The Zone bloom UE intensity. */
    get bloomUEIntensity(): number;
    /** Set the Zone bloom UE intensity. */
    set bloomUEIntensity(value: number);
    /** The Zone bloom UE threshold. */
    get bloomUEThreshold(): number;
    /** Set the Zone bloom UE threshold. */
    set bloomUEThreshold(value: number);
    /** The Zone bloom UE size scale. */
    get bloomUESizeScale(): number;
    /** Set the Zone bloom UE size scale. */
    set bloomUESizeScale(value: number);
    /** Whether volumetric fog is enabled for Zone. */
    get volumetricFogEnabled(): boolean;
    /** Enable or disable volumetric fog for Zone. */
    set volumetricFogEnabled(value: boolean);
    /** Whether volumetric fog override light colors is enabled for Zone. */
    get volumetricFogOverrideLightColors(): boolean;
    /** Enable or disable volumetric fog override light colors for Zone. */
    set volumetricFogOverrideLightColors(value: boolean);
    /** The Zone volumetric fog directional inscattering color. */
    get volumetricFogDirectionalInscatteringColor(): ApiMath.Color;
    /** Set the Zone volumetric fog directional inscattering color. */
    set volumetricFogDirectionalInscatteringColor(value: ApiMath.Color);
    /** The Zone sky light volumetric scattering intensity. */
    get skyLightVolumetricScatteringIntensity(): number;
    /** Set the Zone sky light volumetric scattering intensity. */
    set skyLightVolumetricScatteringIntensity(value: number);
    /** The Zone depth fog density. */
    get depthFogDensity(): number;
    /** Set the Zone depth fog density. */
    set depthFogDensity(value: number);
    /** The Zone depth fog start. */
    get depthFogStart(): number;
    /** Set the Zone depth fog start. */
    set depthFogStart(value: number);
    /** The Zone depth fog end. */
    get depthFogEnd(): number;
    /** Set the Zone depth fog end. */
    set depthFogEnd(value: number);
    /** Whether depth fog is enabled for Zone. */
    get depthFogEnable(): boolean;
    /** Enable or disable depth fog for Zone. */
    set depthFogEnable(value: boolean);
    /** The Zone height fog density. */
    get heightFogDensity(): number;
    /** Set the Zone height fog density. */
    set heightFogDensity(value: number);
    /** Whether height fog is enabled for Zone. */
    get heightFogEnable(): boolean;
    /** Enable or disable height fog for Zone. */
    set heightFogEnable(value: boolean);
    /** The Zone height fog falloff. */
    get heightFogFalloff(): number;
    /** Set the Zone height fog falloff. */
    set heightFogFalloff(value: number);
    /** The Zone height fog height. */
    get heightFogHeight(): number;
    /** Set the Zone height fog height. */
    set heightFogHeight(value: number);
    /** The Zone volumetric fog density. */
    get volumetricFogDensity(): number;
    /** Set the Zone volumetric fog density. */
    set volumetricFogDensity(value: number);
    /** The Zone volumetric fog height. */
    get volumetricFogHeight(): number;
    /** Set the Zone volumetric fog height. */
    set volumetricFogHeight(value: number);
    /** The Zone volumetric fog height falloff. */
    get volumetricFogHeightFalloff(): number;
    /** Set the Zone volumetric fog height falloff. */
    set volumetricFogHeightFalloff(value: number);
    /** The Zone volumetric fog scattering color. */
    get volumetricFogScatteringColor(): ApiMath.Color;
    /** Set the Zone volumetric fog scattering color. */
    set volumetricFogScatteringColor(value: ApiMath.Color);
    /** The Zone volumetric fog absorption color. */
    get volumetricFogAbsorptionColor(): ApiMath.Color;
    /** Set the Zone volumetric fog absorption color. */
    set volumetricFogAbsorptionColor(value: ApiMath.Color);
    /** The Zone volumetric fog absorption intensity. */
    get volumetricFogAbsorptionIntensity(): number;
    /** Set the Zone volumetric fog absorption intensity. */
    set volumetricFogAbsorptionIntensity(value: number);
    /** The Zone volumetric fog phase G. */
    get volumetricFogPhaseG(): number;
    /** Set the Zone volumetric fog phase G. */
    set volumetricFogPhaseG(value: number);
    /** The Zone volumetric fog view distance. */
    get volumetricFogViewDistance(): number;
    /** Set the Zone volumetric fog view distance. */
    set volumetricFogViewDistance(value: number);
    /** The Zone volumetric fog start distance. */
    get volumetricFogStartDistance(): number;
    /** Set the Zone volumetric fog start distance. */
    set volumetricFogStartDistance(value: number);
    /** The Zone volumetric fog maximum opacity. */
    get volumetricFogMaxOpacity(): number;
    /** Set the Zone volumetric fog maximum opacity. */
    set volumetricFogMaxOpacity(value: number);
    /** The Zone volumetric fog shaft contrast. */
    get volumetricFogShaftContrast(): number;
    /** Set the Zone volumetric fog shaft contrast. */
    set volumetricFogShaftContrast(value: number);
    /** The Zone volumetric fog shaft edge threshold. */
    get volumetricFogShaftEdgeThreshold(): number;
    /** Set the Zone volumetric fog shaft edge threshold. */
    set volumetricFogShaftEdgeThreshold(value: number);
    /** The Zone volumetric fog shaft edge softness. */
    get volumetricFogShaftEdgeSoftness(): number;
    /** Set the Zone volumetric fog shaft edge softness. */
    set volumetricFogShaftEdgeSoftness(value: number);
    /** The Zone volumetric fog shaft occlusion threshold. */
    get volumetricFogShaftOcclusionThreshold(): number;
    /** Set the Zone volumetric fog shaft occlusion threshold. */
    set volumetricFogShaftOcclusionThreshold(value: number);
    /** The Zone volumetric fog shaft ground fade height. */
    get volumetricFogShaftGroundFadeHeight(): number;
    /** Set the Zone volumetric fog shaft ground fade height. */
    set volumetricFogShaftGroundFadeHeight(value: number);
    /** The Zone volumetric fog shaft ground fade range. */
    get volumetricFogShaftGroundFadeRange(): number;
    /** Set the Zone volumetric fog shaft ground fade range. */
    set volumetricFogShaftGroundFadeRange(value: number);
    /** The Zone volumetric fog shaft distance fade length. */
    get volumetricFogShaftDistanceFadeLength(): number;
    /** Set the Zone volumetric fog shaft distance fade length. */
    set volumetricFogShaftDistanceFadeLength(value: number);
    /** The Zone volumetric fog shaft surface fade range. */
    get volumetricFogShaftSurfaceFadeRange(): number;
    /** Set the Zone volumetric fog shaft surface fade range. */
    set volumetricFogShaftSurfaceFadeRange(value: number);
    /** The Zone env spec texture. */
    get envSpecTexture(): ApiResources.Texture;
    /** Set the Zone env spec texture. */
    set envSpecTexture(value: ApiResources.Texture);
    /** The Zone env texture diff intensity. */
    get envTextureDiffIntensity(): number;
    /** Set the Zone env texture diff intensity. */
    set envTextureDiffIntensity(value: number);
    /** The Zone env texture spec intensity. */
    get envTextureSpecIntensity(): number;
    /** Set the Zone env texture spec intensity. */
    set envTextureSpecIntensity(value: number);
    /** The Zone env cube angle. */
    get envCubeAngle(): number;
    /** Set the Zone env cube angle. */
    set envCubeAngle(value: number);
    /** The Zone env cube follow angle. */
    get envCubeFollowAngle(): number;
    /** Set the Zone env cube follow angle. */
    set envCubeFollowAngle(value: number);
    /** Whether fxaa is enabled for Zone. */
    get fxaaEnabled(): boolean;
    /** Whether vignette is enabled for Zone. */
    get vignetteEnabled(): boolean;
    /** Enable or disable vignette for Zone. */
    set vignetteEnabled(value: boolean);
    /** The Zone vignette intensity. */
    get vignetteIntensity(): number;
    /** Set the Zone vignette intensity. */
    set vignetteIntensity(value: number);
    /** The Zone vignette texture. */
    get vignetteTexture(): ApiResources.Texture;
    /** Set the Zone vignette texture. */
    set vignetteTexture(value: ApiResources.Texture);
    /**
     * Append a GBuffer effect; the zone retains the Material.
     * @param material - Material using render_mode gbuffer_postprocess
     * @returns handle Nonzero zone-local registration handle, or 0 for invalid material
     */
    AddGBufferPostProcess(material: ApiResources.Material): number;
    /**
     * Remove the effect identified by handle.
     * @param handle - Registration handle
     * @returns success False if the handle is unknown
     */
    RemoveGBufferPostProcess(handle: number): boolean;
    /**
     * Enable or disable an effect while preserving its order.
     * @param handle - Registration handle
     * @param enabled - Whether the effect executes
     * @returns success False if the handle is unknown
     */
    SetGBufferPostProcessEnabled(handle: number, enabled: boolean): boolean;
    /**
     * Move an effect to a zero-based position in the chain.
     * @param handle - Registration handle
     * @param index - New zero-based index, less than the number of registrations
     * @returns success False for an unknown handle or invalid index
     */
    MoveGBufferPostProcess(handle: number, index: number): boolean;
    /** Remove all effects and release the zone's Material references. */
    ClearGBufferPostProcesses(): void;
    /** Set Zone bounding box. */
    SetBoundingBox(box: ApiMath.BoundingBox): void;
    /**
     * Ambient color. PBR materials use it as their flat ambient term only with the AMBIENT_COLOR ambient source; most
     * scenes keep the default SH + IBL ambient (LightGroup presets, sourceTexture or SkyLightCapture), where it has no
     * effect on PBR materials.
     */
    SetAmbientColor(color: ApiMath.Color): void;
    /** Set Zone fog color. */
    SetFogColor(color: ApiMath.Color): void;
    /** Deprecated. Use SetDepthFogDensity (same value). */
    SetFogDensity(density: number): void;
    /** Deprecated. Use SetDepthFogStart (same value). */
    SetFogStart(start: number): void;
    /** Deprecated. Use SetDepthFogEnd (same value). */
    SetFogEnd(end_: number): void;
    /** Deprecated. Use SetHeightFogHeight (same value). */
    SetFogHeight(height: number): void;
    /** Deprecated. Use SetHeightFogFalloff(scale * 100): heightFogFalloff is 100x fogHeightScale. */
    SetFogHeightScale(scale: number): void;
    /** Set Zone priority. */
    SetPriority(priority: number): void;
    /** Deprecated. Use SetHeightFogEnable (same value). */
    SetHeightFog(enable: boolean): void;
    /** Set Zone sky fog intensity. */
    SetSkyFogIntensity(value: number): void;
    /** Set Zone override. */
    SetOverride(enable: boolean): void;
    /** Set Zone ambient gradient. */
    SetAmbientGradient(enable: boolean): void;
    /** Set Zone zone texture. */
    SetZoneTexture(texture: ApiResources.Texture): void;
    /**
     * Ambient source. AMBIENT_PREBAKED (default) and AMBIENT_SKYBOX light PBR materials from SH + IBL; AMBIENT_COLOR
     * uses the flat ambientColor instead of the SH.
     */
    SetAmbientSource(source: number): void;
    /** Set Zone source texture. */
    SetSourceTexture(texture: ApiResources.Texture): void;
    /** Set Zone source texture from bake cache. */
    SetSourceTextureFromBakeCache(texture: ApiResources.Texture): void;
    /** Drop the environment captured by SkyLightCapture and fall back to the sourceTexture bake or prebaked data. */
    ClearCapturedEnvironment(): void;
    /** Set Zone ambient intensity. */
    SetAmbientIntensity(intensity: number): void;
    /** Set Zone auto exposure enabled. */
    SetAutoExposureEnabled(value: boolean): void;
    /** Select the UE-style histogram auto exposure path. Requires autoExposureEnabled; the min/max brightness, bias, speed and force-target settings below apply only on this path. */
    SetAutoExposurePlusEnabled(value: boolean): void;
    /** Set the auto exposure white point lower limit (EV when extended luminance range is on). Must be below the upper limit, otherwise the target exposure is used directly. Plus path only. */
    SetAutoExposureMinBrightness(value: number): void;
    /** Set the auto exposure white point upper limit (EV when extended luminance range is on). Must be above the lower limit, otherwise the target exposure is used directly. Plus path only. */
    SetAutoExposureMaxBrightness(value: number): void;
    /** Set exposure compensation in EV; positive values brighten the image. Plus path only. */
    SetAutoExposureBias(value: number): void;
    /** Set the adaptation speed when the scene gets brighter; negative values fall back to the target exposure. Plus path only. */
    SetAutoExposureSpeedUp(value: number): void;
    /** Set the adaptation speed when the scene gets darker; negative values fall back to the target exposure. Plus path only. */
    SetAutoExposureSpeedDown(value: number): void;
    /** Skip temporal adaptation and use the target exposure every frame (useful when the script drives brightness itself). Plus path only. */
    SetAutoExposureForceTarget(enable: boolean): void;
    /** Set Zone SSR enabled. */
    SetSSREnabled(enable: boolean): void;
    /** Set Zone SSR use prev frame color. */
    SetSSRUsePrevFrameColor(enable: boolean): void;
    /** Set Zone SSR quality. */
    SetSSRQuality(quality: number): void;
    /** Set Zone SSR denoiser enabled. */
    SetSSRDenoiserEnabled(enable: boolean): void;
    /** Set Zone SSGI enabled. */
    SetSSGIEnabled(enable: boolean): void;
    /** Set Zone SSGI quality. */
    SetSSGIQuality(quality: number): void;
    /** Set Zone SSGI intensity. */
    SetSSGIIntensity(intensity: number): void;
    /** Set Zone SSAO radius. */
    SetSSAORadius(radius: number): void;
    /** Set Zone SSAO intensity. */
    SetSSAOIntensity(intensity: number): void;
    /** Set Zone motion blur enabled. */
    SetMotionBlurEnabled(enable: boolean): void;
    /** Set Zone motion blur amount. */
    SetMotionBlurAmount(amount: number): void;
    /** Set Zone motion blur maximum distortion. */
    SetMotionBlurMaxDistortion(percent: number): void;
    /** Set Zone tonemap LUT enabled. */
    SetTonemapLUTEnabled(enable: boolean): void;
    /** Set Zone tonemap mode. */
    SetTonemapMode(mode: number): void;
    /** Set Zone tonemap LUT. */
    SetTonemapLUT(lut: ApiResources.ColorLUT): void;
    /** Set Zone tonemap exposure. */
    SetTonemapExposure(value: number): void;
    /** Set Zone tonemap film slope. */
    SetTonemapFilmSlope(value: number): void;
    /** Set Zone tonemap film toe. */
    SetTonemapFilmToe(value: number): void;
    /** Set Zone tonemap film shoulder. */
    SetTonemapFilmShoulder(value: number): void;
    /** Set Zone tonemap film black clip. */
    SetTonemapFilmBlackClip(value: number): void;
    /** Set Zone tonemap film white clip. */
    SetTonemapFilmWhiteClip(value: number): void;
    /** Set Zone tonemap ag X look. */
    SetTonemapAgXLook(look: number): void;
    /** Set Zone temperature type. */
    SetTemperatureType(typeValue: number): void;
    /** Set Zone white temp. */
    SetWhiteTemp(value: number): void;
    /** Set Zone white tint. */
    SetWhiteTint(value: number): void;
    /** Set Zone color saturation. */
    SetColorSaturation(value: ApiMath.Vector4): void;
    /** Set Zone color saturation shadows. */
    SetColorSaturationShadows(value: ApiMath.Vector4): void;
    /** Set Zone color saturation midtones. */
    SetColorSaturationMidtones(value: ApiMath.Vector4): void;
    /** Set Zone color saturation highlights. */
    SetColorSaturationHighlights(value: ApiMath.Vector4): void;
    /** Set Zone color contrast. */
    SetColorContrast(value: ApiMath.Vector4): void;
    /** Set Zone color contrast shadows. */
    SetColorContrastShadows(value: ApiMath.Vector4): void;
    /** Set Zone color contrast midtones. */
    SetColorContrastMidtones(value: ApiMath.Vector4): void;
    /** Set Zone color contrast highlights. */
    SetColorContrastHighlights(value: ApiMath.Vector4): void;
    /** Set Zone color gamma. */
    SetColorGamma(value: ApiMath.Vector4): void;
    /** Set Zone color gamma shadows. */
    SetColorGammaShadows(value: ApiMath.Vector4): void;
    /** Set Zone color gamma midtones. */
    SetColorGammaMidtones(value: ApiMath.Vector4): void;
    /** Set Zone color gamma highlights. */
    SetColorGammaHighlights(value: ApiMath.Vector4): void;
    /** Set Zone color gain. */
    SetColorGain(value: ApiMath.Vector4): void;
    /** Set Zone color gain shadows. */
    SetColorGainShadows(value: ApiMath.Vector4): void;
    /** Set Zone color gain midtones. */
    SetColorGainMidtones(value: ApiMath.Vector4): void;
    /** Set Zone color gain highlights. */
    SetColorGainHighlights(value: ApiMath.Vector4): void;
    /** Set Zone color offset. */
    SetColorOffset(value: ApiMath.Vector4): void;
    /** Set Zone color offset shadows. */
    SetColorOffsetShadows(value: ApiMath.Vector4): void;
    /** Set Zone color offset midtones. */
    SetColorOffsetMidtones(value: ApiMath.Vector4): void;
    /** Set Zone color offset highlights. */
    SetColorOffsetHighlights(value: ApiMath.Vector4): void;
    /** Set Zone color correction shadows max. */
    SetColorCorrectionShadowsMax(value: number): void;
    /** Set Zone color correction highlights min. */
    SetColorCorrectionHighlightsMin(value: number): void;
    /** Set Zone color correction highlights max. */
    SetColorCorrectionHighlightsMax(value: number): void;
    /** Set Zone blue correction. */
    SetBlueCorrection(value: number): void;
    /** Set Zone expand gamut. */
    SetExpandGamut(value: number): void;
    /** Set Zone tone curve amount. */
    SetToneCurveAmount(value: number): void;
    /** Set Zone toon shading params. */
    SetToonShadingParams(params: ApiResources.ToonShadingParams): void;
    /** Set Zone bloom plus enabled. */
    SetBloomPlusEnabled(value: boolean): void;
    /** Set Zone bloom threshold. */
    SetBloomThreshold(value: number): void;
    /** Set Zone bloom weight. */
    SetBloomWeight(value: number): void;
    /** Set Zone bloom plus intensity. */
    SetBloomPlusIntensity(value: number): void;
    /** Set Zone bloom mode. */
    SetBloomMode(mode: number): void;
    /** Set Zone bloom UE intensity. */
    SetBloomUEIntensity(value: number): void;
    /** Set Zone bloom UE threshold. */
    SetBloomUEThreshold(value: number): void;
    /** Set Zone bloom UE size scale. */
    SetBloomUESizeScale(value: number): void;
    /** Set Zone bloom UE size. */
    SetBloomUESize(stage: number, size: number): void;
    /** Set Zone bloom UE tint. */
    SetBloomUETint(stage: number, tint: ApiMath.Color): void;
    /** Set Zone volumetric fog enabled. */
    SetVolumetricFogEnabled(enable: boolean): void;
    /** Set Zone volumetric fog override light colors. */
    SetVolumetricFogOverrideLightColors(enable: boolean): void;
    /** Set Zone volumetric fog directional inscattering color. */
    SetVolumetricFogDirectionalInscatteringColor(color: ApiMath.Color): void;
    /** Set Zone sky light volumetric scattering intensity. */
    SetSkyLightVolumetricScatteringIntensity(intensity: number): void;
    /** Set depth (distance) fog density multiplier. */
    SetDepthFogDensity(value: number): void;
    /** Set the distance where depth fog starts. */
    SetDepthFogStart(value: number): void;
    /** Set the distance where depth fog reaches full density. */
    SetDepthFogEnd(value: number): void;
    /** Enable or disable depth fog. */
    SetDepthFogEnable(enable: boolean): void;
    /** Set height fog density. */
    SetHeightFogDensity(value: number): void;
    /** Enable or disable height fog. */
    SetHeightFogEnable(enable: boolean): void;
    /** Set height fog falloff; larger values thin the fog faster above the fog height. */
    SetHeightFogFalloff(value: number): void;
    /** Set the world height where height fog is densest. */
    SetHeightFogHeight(value: number): void;
    /** Set volumetric fog extinction density at the fog height. Typical range 0.002-0.02; clamped to >= 0. */
    SetVolumetricFogDensity(value: number): void;
    /** Set the world height where volumetric fog has its base density. */
    SetVolumetricFogHeight(value: number): void;
    /** Set how quickly volumetric fog thins with height. Small values keep media high up so tall lights still show beams; clamped to >= 0. */
    SetVolumetricFogHeightFalloff(value: number): void;
    /** Set volumetric fog scattering colour. */
    SetVolumetricFogScatteringColor(color: ApiMath.Color): void;
    /** Set volumetric fog absorption colour. */
    SetVolumetricFogAbsorptionColor(color: ApiMath.Color): void;
    /** Set volumetric fog absorption intensity; clamped to >= 0. */
    SetVolumetricFogAbsorptionIntensity(value: number): void;
    /** Set the Henyey-Greenstein phase g; positive values scatter forward (brighter when looking toward lights). Clamped to [-0.95, 0.95]. */
    SetVolumetricFogPhaseG(value: number): void;
    /** Set the distance covered by the volumetric fog grid; clamped to >= 0. */
    SetVolumetricFogViewDistance(value: number): void;
    /** Set the camera distance where volumetric fog starts; clamped to >= 0. */
    SetVolumetricFogStartDistance(value: number): void;
    /** Set the maximum volumetric fog opacity; clamped to [0, 1]. */
    SetVolumetricFogMaxOpacity(value: number): void;
    /** Set light shaft contrast; 0 disables shaft enhancement. Clamped to [0, 1]. */
    SetVolumetricFogShaftContrast(value: number): void;
    /** Set the shadow edge threshold used by shaft enhancement; clamped to [0, 1]. */
    SetVolumetricFogShaftEdgeThreshold(value: number): void;
    /** Set the shadow edge softness used by shaft enhancement; clamped to [0, 1]. */
    SetVolumetricFogShaftEdgeSoftness(value: number): void;
    /** Set the occlusion threshold used by shaft enhancement; clamped to [0, 0.5]. */
    SetVolumetricFogShaftOcclusionThreshold(value: number): void;
    /** Set the world height below which shaft enhancement fades out. */
    SetVolumetricFogShaftGroundFadeHeight(value: number): void;
    /** Set the height range of the shaft ground fade; clamped to >= 0. */
    SetVolumetricFogShaftGroundFadeRange(value: number): void;
    /** Set the camera distance over which shaft enhancement fades out; clamped to >= 0. */
    SetVolumetricFogShaftDistanceFadeLength(value: number): void;
    /** Set the distance near surfaces where shaft enhancement fades out; clamped to >= 0. */
    SetVolumetricFogShaftSurfaceFadeRange(value: number): void;
    /** Set the prefiltered specular IBL cubemap directly. Use SetSourceTexture for raw sky images; a baked source result takes precedence over this texture. */
    SetEnvSpecTexture(texture: ApiResources.Texture): void;
    /** Set the diffuse (SH) environment lighting intensity. */
    SetEnvTextureDiffIntensity(intensity: number): void;
    /** Set the specular (IBL) environment lighting intensity. */
    SetEnvTextureSpecIntensity(intensity: number): void;
    /** Set the environment cubemap rotation around the Y axis, in degrees. The applied rotation is envCubeAngle + envCubeFollowAngle. */
    SetEnvCubeAngle(value: number): void;
    /** Set the additional environment cubemap rotation that follows the main light, in degrees. Light group presets may set it; reset it to 0 when driving envCubeAngle yourself. */
    SetEnvCubeFollowAngle(value: number): void;
    /** Set Zone FXAA enabled. */
    SetFXAAEnabled(value: boolean): void;
    /** Set Zone vignette enabled. */
    SetVignetteEnabled(enable: boolean): void;
    /** Set Zone vignette intensity. */
    SetVignetteIntensity(intensity: number): void;
    /** Set Zone vignette texture. */
    SetVignetteTexture(vignetteTexture: ApiResources.Texture): void;
    /** Return Zone inverse world transform. */
    GetInverseWorldTransform(): ApiMath.Matrix3x4;
    /** Return Zone ambient color. */
    GetAmbientColor(): ApiMath.Color;
    /** Return Zone ambient start color. */
    GetAmbientStartColor(): ApiMath.Color;
    /** Return Zone ambient end color. */
    GetAmbientEndColor(): ApiMath.Color;
    /** Return Zone fog color. */
    GetFogColor(): ApiMath.Color;
    /** Deprecated. Use GetDepthFogDensity (same value). */
    GetFogDensity(): number;
    /** Deprecated. Use GetDepthFogStart (same value). */
    GetFogStart(): number;
    /** Deprecated. Use GetDepthFogEnd (same value). */
    GetFogEnd(): number;
    /** Deprecated. Use GetHeightFogHeight (same value). */
    GetFogHeight(): number;
    /** Deprecated. Use GetHeightFogFalloff() / 100: heightFogFalloff is 100x fogHeightScale. */
    GetFogHeightScale(): number;
    /** Return Zone priority. */
    GetPriority(): number;
    /** Deprecated. Use GetHeightFogEnable (same value). */
    GetHeightFog(): boolean;
    /** Return Zone sky fog intensity. */
    GetSkyFogIntensity(): number;
    /** Return Zone override. */
    GetOverride(): boolean;
    /** Return Zone ambient gradient. */
    GetAmbientGradient(): boolean;
    /** Return Zone zone texture. */
    GetZoneTexture(): ApiResources.Texture;
    /** Return Zone ambient source. */
    GetAmbientSource(): number;
    /** Return Zone source texture. */
    GetSourceTexture(): ApiResources.Texture;
    /** Return whether the zone currently uses an environment captured from the sky (SkyLightCapture). */
    HasCapturedEnvironment(): boolean;
    /** Return Zone ambient intensity. */
    GetAmbientIntensity(): number;
    /** Return Zone auto exposure enabled. */
    GetAutoExposureEnabled(): boolean;
    /** Return Zone auto exposure plus enabled. */
    GetAutoExposurePlusEnabled(): boolean;
    /** Return Zone auto exposure minimum brightness. */
    GetAutoExposureMinBrightness(): number;
    /** Return Zone auto exposure maximum brightness. */
    GetAutoExposureMaxBrightness(): number;
    /** Return Zone auto exposure bias. */
    GetAutoExposureBias(): number;
    /** Return Zone auto exposure speed up. */
    GetAutoExposureSpeedUp(): number;
    /** Return Zone auto exposure speed down. */
    GetAutoExposureSpeedDown(): number;
    /** Return Zone auto exposure force target. */
    GetAutoExposureForceTarget(): boolean;
    /** Return Zone SSR enabled. */
    GetSSREnabled(): boolean;
    /** Return Zone SSR use prev frame color. */
    GetSSRUsePrevFrameColor(): boolean;
    /** Return Zone SSR quality. */
    GetSSRQuality(): number;
    /** Return Zone SSR denoiser enabled. */
    GetSSRDenoiserEnabled(): boolean;
    /** Return Zone SSGI enabled. */
    GetSSGIEnabled(): boolean;
    /** Return Zone SSGI quality. */
    GetSSGIQuality(): number;
    /** Return Zone SSGI intensity. */
    GetSSGIIntensity(): number;
    /** Return Zone SSAO radius. */
    GetSSAORadius(): number;
    /** Return Zone SSAO intensity. */
    GetSSAOIntensity(): number;
    /** Return Zone motion blur enabled. */
    GetMotionBlurEnabled(): boolean;
    /** Return Zone motion blur amount. */
    GetMotionBlurAmount(): number;
    /** Return Zone motion blur maximum distortion. */
    GetMotionBlurMaxDistortion(): number;
    /** Return Zone tonemap LUT enabled. */
    GetTonemapLUTEnabled(): boolean;
    /** Return Zone tonemap mode. */
    GetTonemapMode(): number;
    /** Return Zone tonemap LUT. */
    GetTonemapLUT(): ApiResources.ColorLUT;
    /** Return Zone tonemap exposure. */
    GetTonemapExposure(): number;
    /** Return Zone tonemap film slope. */
    GetTonemapFilmSlope(): number;
    /** Return Zone tonemap film toe. */
    GetTonemapFilmToe(): number;
    /** Return Zone tonemap film shoulder. */
    GetTonemapFilmShoulder(): number;
    /** Return Zone tonemap film black clip. */
    GetTonemapFilmBlackClip(): number;
    /** Return Zone tonemap film white clip. */
    GetTonemapFilmWhiteClip(): number;
    /** Return Zone tonemap ag X look. */
    GetTonemapAgXLook(): number;
    /** Return Zone temperature type. */
    GetTemperatureType(): number;
    /** Return Zone white temp. */
    GetWhiteTemp(): number;
    /** Return Zone white tint. */
    GetWhiteTint(): number;
    /** Return Zone color saturation. */
    GetColorSaturation(): ApiMath.Vector4;
    /** Return Zone color saturation shadows. */
    GetColorSaturationShadows(): ApiMath.Vector4;
    /** Return Zone color saturation midtones. */
    GetColorSaturationMidtones(): ApiMath.Vector4;
    /** Return Zone color saturation highlights. */
    GetColorSaturationHighlights(): ApiMath.Vector4;
    /** Return Zone color contrast. */
    GetColorContrast(): ApiMath.Vector4;
    /** Return Zone color contrast shadows. */
    GetColorContrastShadows(): ApiMath.Vector4;
    /** Return Zone color contrast midtones. */
    GetColorContrastMidtones(): ApiMath.Vector4;
    /** Return Zone color contrast highlights. */
    GetColorContrastHighlights(): ApiMath.Vector4;
    /** Return Zone color gamma. */
    GetColorGamma(): ApiMath.Vector4;
    /** Return Zone color gamma shadows. */
    GetColorGammaShadows(): ApiMath.Vector4;
    /** Return Zone color gamma midtones. */
    GetColorGammaMidtones(): ApiMath.Vector4;
    /** Return Zone color gamma highlights. */
    GetColorGammaHighlights(): ApiMath.Vector4;
    /** Return Zone color gain. */
    GetColorGain(): ApiMath.Vector4;
    /** Return Zone color gain shadows. */
    GetColorGainShadows(): ApiMath.Vector4;
    /** Return Zone color gain midtones. */
    GetColorGainMidtones(): ApiMath.Vector4;
    /** Return Zone color gain highlights. */
    GetColorGainHighlights(): ApiMath.Vector4;
    /** Return Zone color offset. */
    GetColorOffset(): ApiMath.Vector4;
    /** Return Zone color offset shadows. */
    GetColorOffsetShadows(): ApiMath.Vector4;
    /** Return Zone color offset midtones. */
    GetColorOffsetMidtones(): ApiMath.Vector4;
    /** Return Zone color offset highlights. */
    GetColorOffsetHighlights(): ApiMath.Vector4;
    /** Return Zone color correction shadows max. */
    GetColorCorrectionShadowsMax(): number;
    /** Return Zone color correction highlights min. */
    GetColorCorrectionHighlightsMin(): number;
    /** Return Zone color correction highlights max. */
    GetColorCorrectionHighlightsMax(): number;
    /** Return Zone blue correction. */
    GetBlueCorrection(): number;
    /** Return Zone expand gamut. */
    GetExpandGamut(): number;
    /** Return Zone tone curve amount. */
    GetToneCurveAmount(): number;
    /** Return Zone toon shading params. */
    GetToonShadingParams(): ApiResources.ToonShadingParams;
    /** Return Zone bloom plus enabled. */
    GetBloomPlusEnabled(): boolean;
    /** Return Zone bloom threshold. */
    GetBloomThreshold(): number;
    /** Return Zone bloom weight. */
    GetBloomWeight(): number;
    /** Return Zone bloom plus intensity. */
    GetBloomPlusIntensity(): number;
    /** Return Zone bloom mode. */
    GetBloomMode(): number;
    /** Return Zone bloom UE intensity. */
    GetBloomUEIntensity(): number;
    /** Return Zone bloom UE threshold. */
    GetBloomUEThreshold(): number;
    /** Return Zone bloom UE size scale. */
    GetBloomUESizeScale(): number;
    /** Return Zone bloom UE size. */
    GetBloomUESize(stage: number): number;
    /** Return Zone bloom UE tint. */
    GetBloomUETint(stage: number): ApiMath.Color;
    /** Return Zone volumetric fog enabled. */
    GetVolumetricFogEnabled(): boolean;
    /** Return Zone volumetric fog override light colors. */
    GetVolumetricFogOverrideLightColors(): boolean;
    /** Return Zone volumetric fog directional inscattering color. */
    GetVolumetricFogDirectionalInscatteringColor(): ApiMath.Color;
    /** Return Zone sky light volumetric scattering intensity. */
    GetSkyLightVolumetricScatteringIntensity(): number;
    /** Return Zone depth fog density. */
    GetDepthFogDensity(): number;
    /** Return Zone depth fog start. */
    GetDepthFogStart(): number;
    /** Return Zone depth fog end. */
    GetDepthFogEnd(): number;
    /** Return Zone depth fog enable. */
    GetDepthFogEnable(): boolean;
    /** Return Zone height fog density. */
    GetHeightFogDensity(): number;
    /** Return Zone height fog enable. */
    GetHeightFogEnable(): boolean;
    /** Return Zone height fog falloff. */
    GetHeightFogFalloff(): number;
    /** Return Zone height fog height. */
    GetHeightFogHeight(): number;
    /** Return Zone volumetric fog density. */
    GetVolumetricFogDensity(): number;
    /** Return Zone volumetric fog height. */
    GetVolumetricFogHeight(): number;
    /** Return Zone volumetric fog height falloff. */
    GetVolumetricFogHeightFalloff(): number;
    /** Return Zone volumetric fog scattering color. */
    GetVolumetricFogScatteringColor(): ApiMath.Color;
    /** Return Zone volumetric fog absorption color. */
    GetVolumetricFogAbsorptionColor(): ApiMath.Color;
    /** Return Zone volumetric fog absorption intensity. */
    GetVolumetricFogAbsorptionIntensity(): number;
    /** Return Zone volumetric fog phase G. */
    GetVolumetricFogPhaseG(): number;
    /** Return Zone volumetric fog view distance. */
    GetVolumetricFogViewDistance(): number;
    /** Return Zone volumetric fog start distance. */
    GetVolumetricFogStartDistance(): number;
    /** Return Zone volumetric fog maximum opacity. */
    GetVolumetricFogMaxOpacity(): number;
    /** Return Zone volumetric fog shaft contrast. */
    GetVolumetricFogShaftContrast(): number;
    /** Return Zone volumetric fog shaft edge threshold. */
    GetVolumetricFogShaftEdgeThreshold(): number;
    /** Return Zone volumetric fog shaft edge softness. */
    GetVolumetricFogShaftEdgeSoftness(): number;
    /** Return Zone volumetric fog shaft occlusion threshold. */
    GetVolumetricFogShaftOcclusionThreshold(): number;
    /** Return Zone volumetric fog shaft ground fade height. */
    GetVolumetricFogShaftGroundFadeHeight(): number;
    /** Return Zone volumetric fog shaft ground fade range. */
    GetVolumetricFogShaftGroundFadeRange(): number;
    /** Return Zone volumetric fog shaft distance fade length. */
    GetVolumetricFogShaftDistanceFadeLength(): number;
    /** Return Zone volumetric fog shaft surface fade range. */
    GetVolumetricFogShaftSurfaceFadeRange(): number;
    /** Return Zone env spec texture. */
    GetEnvSpecTexture(): ApiResources.Texture;
    /** Return Zone env texture diff intensity. */
    GetEnvTextureDiffIntensity(): number;
    /** Return Zone env texture spec intensity. */
    GetEnvTextureSpecIntensity(): number;
    /** Return Zone env cube angle. */
    GetEnvCubeAngle(): number;
    /** Return Zone env cube follow angle. */
    GetEnvCubeFollowAngle(): number;
    /** Return Zone FXAA enabled. */
    GetFXAAEnabled(): boolean;
    /** Return Zone vignette enabled. */
    GetVignetteEnabled(): boolean;
    /** Return Zone vignette intensity. */
    GetVignetteIntensity(): number;
    /** Return Zone vignette texture. */
    GetVignetteTexture(): ApiResources.Texture;
    /** 判断几何对象相对于 Zone 的空间关系，返回相交分类。 */
    IsInside(point: ApiMath.Vector3): boolean;
}
/** 以 ZoneInstance 访问 Zone 的属性和实例方法。 */
export type Zone = ZoneInstance;
/**
 * Animation state scene object.
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class AnimationStateInstance {
    private constructor();
    /** The AnimationState animation. */
    get animation(): ApiResources.Animation;
    /** The AnimationState start bone. */
    get startBone(): ApiResources.Bone;
    /** Set the AnimationState start bone. */
    set startBone(value: ApiResources.Bone);
    /** 启用状态。 */
    get enabled(): boolean;
    /** 是否循环播放。 */
    get looped(): boolean;
    /** Enable or disable looped for AnimationState. */
    set looped(value: boolean);
    /** The AnimationState weight. */
    get weight(): number;
    /** Set the AnimationState weight. */
    set weight(value: number);
    /** 时间值。 */
    get time(): number;
    /** 设置时间值。 */
    set time(value: number);
    /** 长度。 */
    get length(): number;
    /** unsigned char */
    get layer(): number;
    /** Set layer for AnimationState. unsigned char */
    set layer(value: number);
    /** The AnimationState blend mode. */
    get blendMode(): number;
    /** Set the AnimationState blend mode. */
    set blendMode(value: number);
    /** Set AnimationState start bone. */
    SetStartBone(bone: ApiResources.Bone): void;
    /** Set AnimationState looped. */
    SetLooped(looped: boolean): void;
    /** Set AnimationState weight. */
    SetWeight(weight: number): void;
    /** Set AnimationState time. */
    SetTime(time: number): void;
    /** Set AnimationState bone weight. */
    SetBoneWeight(name: string, weight: number, ...options: [recursive?: boolean]): void;
    /** Add AnimationState weight. */
    AddWeight(delta: number): void;
    /** Add AnimationState time. */
    AddTime(delta: number): void;
    /**
     * Set AnimationState layer.
     * @param layer - unsigned char
     */
    SetLayer(layer: number): void;
    /** Set AnimationState blend mode. */
    SetBlendMode(mode: number): void;
    /** Return AnimationState animation. */
    GetAnimation(): ApiResources.Animation;
    /** Return AnimationState start bone. */
    GetStartBone(): ApiResources.Bone;
    /** Return AnimationState bone weight. */
    GetBoneWeight(name: string): number;
    /** Return AnimationState track index. */
    GetTrackIndex(name: string): number;
    /** 检查当前对象是否启用。 */
    IsEnabled(): boolean;
    /** 判断是否循环播放。 */
    IsLooped(): boolean;
    /** Return AnimationState weight. */
    GetWeight(): number;
    /** Return AnimationState time. */
    GetTime(): number;
    /** Return AnimationState length. */
    GetLength(): number;
    /** Return AnimationState layer. */
    GetLayer(): number;
    /** Return AnimationState blend mode. */
    GetBlendMode(): number;
    /** 用 model、animation 创建 AnimationState。 */
    static new(...args: [model: AnimatedModel, animation: ApiResources.Animation]): AnimationState;
    /** 用 node、animation 创建 AnimationState。 */
    static new(...args: [node: Node, animation: ApiResources.Animation]): AnimationState;
    /** 创建使用默认参数的 AnimationState。 */
    static new(...args: []): AnimationState;
    /** Set AnimationState bone weight by hash. */
    SetBoneWeightByHash(nameHash: ApiMath.StringHash, weight: number, ...options: [recursive?: boolean]): void;
    /** Set AnimationState bone weight by index. */
    SetBoneWeightByIndex(index: number, weight: number, ...options: [recursive?: boolean]): void;
    /** Return AnimationState bone weight by hash. */
    GetBoneWeightByHash(nameHash: ApiMath.StringHash): number;
    /** Return AnimationState bone weight by index. */
    GetBoneWeightByIndex(index: number): number;
    /** Return AnimationState track index by hash. */
    GetTrackIndexByHash(nameHash: ApiMath.StringHash): number;
}
/** 以 AnimationStateInstance 访问 AnimationState 的属性和实例方法。 */
export type AnimationState = AnimationStateInstance;
/** 用 model、animation 创建 AnimationState。 */
export declare function AnimationState(...args: [model: AnimatedModel, animation: ApiResources.Animation]): AnimationState;
/** 用 node、animation 创建 AnimationState。 */
export declare function AnimationState(...args: [node: Node, animation: ApiResources.Animation]): AnimationState;
/** 创建使用默认参数的 AnimationState。 */
export declare function AnimationState(...args: []): AnimationState;
/**
 * Physics raycast result scene object.
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class PhysicsRaycastResultInstance {
    private constructor();
    /** 当前位置。 */
    get position(): ApiMath.Vector3;
    /** The PhysicsRaycastResult normal. */
    get normal(): ApiMath.Vector3;
    /** The PhysicsRaycastResult distance. */
    get distance(): number;
    /** The PhysicsRaycastResult hit fraction. */
    get hitFraction(): number;
    /** The PhysicsRaycastResult body. */
    get body(): RigidBody;
    /** 创建使用默认参数的 PhysicsRaycastResult。 */
    static new(): PhysicsRaycastResult;
}
/** 以 PhysicsRaycastResultInstance 访问 PhysicsRaycastResult 的属性和实例方法。 */
export type PhysicsRaycastResult = PhysicsRaycastResultInstance;
/** 创建使用默认参数的 PhysicsRaycastResult。 */
export declare function PhysicsRaycastResult(): PhysicsRaycastResult;
/**
 * Physics raycast result2D scene object.
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class PhysicsRaycastResult2DInstance {
    private constructor();
    /** 当前位置。 */
    get position(): ApiMath.Vector2;
    /** The PhysicsRaycastResult2D normal. */
    get normal(): ApiMath.Vector2;
    /** The PhysicsRaycastResult2D distance. */
    get distance(): number;
    /** The PhysicsRaycastResult2D body. */
    get body(): RigidBody2D;
    /** 创建使用默认参数的 PhysicsRaycastResult2D。 */
    static new(): PhysicsRaycastResult2D;
}
/** 以 PhysicsRaycastResult2DInstance 访问 PhysicsRaycastResult2D 的属性和实例方法。 */
export type PhysicsRaycastResult2D = PhysicsRaycastResult2DInstance;
/** 创建使用默认参数的 PhysicsRaycastResult2D。 */
export declare function PhysicsRaycastResult2D(): PhysicsRaycastResult2D;
/**
 * Ray query result scene object.
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class RayQueryResultInstance {
    private constructor();
    /** 当前位置。 */
    get position(): ApiMath.Vector3;
    /** The RayQueryResult normal. */
    get normal(): ApiMath.Vector3;
    /** The RayQueryResult texture UV. */
    get textureUV(): ApiMath.Vector2;
    /** The RayQueryResult distance. */
    get distance(): number;
    /** The RayQueryResult drawable. */
    get drawable(): Drawable;
    /** 所属的场景节点。 */
    get node(): Node;
    /** The RayQueryResult sub object. */
    get subObject(): number;
    /** 创建使用默认参数的 RayQueryResult。 */
    static new(): RayQueryResult;
}
/** 以 RayQueryResultInstance 访问 RayQueryResult 的属性和实例方法。 */
export type RayQueryResult = RayQueryResultInstance;
/** 创建使用默认参数的 RayQueryResult。 */
export declare function RayQueryResult(): RayQueryResult;
/**
 * Octree query result scene object.
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class OctreeQueryResultInstance {
    private constructor();
    /** The OctreeQueryResult drawable. */
    get drawable(): Drawable;
    /** 所属的场景节点。 */
    get node(): Node;
    /** 创建使用默认参数的 OctreeQueryResult。 */
    static new(): OctreeQueryResult;
}
/** 以 OctreeQueryResultInstance 访问 OctreeQueryResult 的属性和实例方法。 */
export type OctreeQueryResult = OctreeQueryResultInstance;
/** 创建使用默认参数的 OctreeQueryResult。 */
export declare function OctreeQueryResult(): OctreeQueryResult;
/**
 * Paint brush scene object.
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class PaintBrushInstance {
    private constructor();
    /** The PaintBrush radius UV. */
    get radiusUV(): number;
    /** The PaintBrush radius world. */
    get radiusWorld(): number;
    /** The PaintBrush strength. */
    get strength(): number;
    /** The PaintBrush paint color. */
    get paintColor(): ApiMath.Color;
    /** The PaintBrush color opacity. */
    get colorOpacity(): number;
    /** The PaintBrush metallic. */
    get metallic(): number;
    /** The PaintBrush roughness. */
    get roughness(): number;
    /** The PaintBrush metallic opacity. */
    get metallicOpacity(): number;
    /** The PaintBrush roughness opacity. */
    get roughnessOpacity(): number;
    /** The PaintBrush blend mode. */
    get blendMode(): number;
    /** 创建使用默认参数的 PaintBrush。 */
    static new(): PaintBrush;
}
/** 以 PaintBrushInstance 访问 PaintBrush 的属性和实例方法。 */
export type PaintBrush = PaintBrushInstance;
/** 创建使用默认参数的 PaintBrush。 */
export declare function PaintBrush(): PaintBrush;
/**
 * Paint raycast hit scene object.
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class PaintRaycastHitInstance {
    private constructor();
    /** 是否命中目标。 */
    get hit(): boolean;
    /** 当前位置。 */
    get position(): ApiMath.Vector3;
    /** The PaintRaycastHit normal. */
    get normal(): ApiMath.Vector3;
    /** The PaintRaycastHit uv. */
    get uv(): ApiMath.Vector2;
    /** The PaintRaycastHit barycentric. */
    get barycentric(): ApiMath.Vector3;
    /** The PaintRaycastHit distance. */
    get distance(): number;
    /** The PaintRaycastHit geometry index. */
    get geometryIndex(): number;
    /** The PaintRaycastHit primitive index. */
    get primitiveIndex(): number;
    /** The PaintRaycastHit paint surface index. */
    get paintSurfaceIndex(): number;
    /** 创建使用默认参数的 PaintRaycastHit。 */
    static new(): PaintRaycastHit;
}
/** 以 PaintRaycastHitInstance 访问 PaintRaycastHit 的属性和实例方法。 */
export type PaintRaycastHit = PaintRaycastHitInstance;
/** 创建使用默认参数的 PaintRaycastHit。 */
export declare function PaintRaycastHit(): PaintRaycastHit;
/**
 * Voxel raycast result scene object.
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class VoxelRaycastResultInstance {
    private constructor();
    /** 是否命中目标。 */
    get hit(): boolean;
    /** 当前位置。 */
    get position(): ApiMath.Vector3;
    /** The VoxelRaycastResult normal. */
    get normal(): ApiMath.Vector3;
    /** The VoxelRaycastResult distance. */
    get distance(): number;
    /** The VoxelRaycastResult volume. */
    get volume(): VoxelVolume;
    /** The VoxelRaycastResult assembly. */
    get assembly(): VoxelAssembly;
    /** The VoxelRaycastResult voxel. */
    get voxel(): ApiMath.IntVector3;
    /** The VoxelRaycastResult material. */
    get material(): number;
    /** Domain in which the material index is interpreted. */
    get paletteDomain(): number;
    /** The VoxelRaycastResult volume id. */
    get volumeId(): number;
    /** 创建使用默认参数的 VoxelRaycastResult。 */
    static new(): VoxelRaycastResult;
}
/** 以 VoxelRaycastResultInstance 访问 VoxelRaycastResult 的属性和实例方法。 */
export type VoxelRaycastResult = VoxelRaycastResultInstance;
/** 创建使用默认参数的 VoxelRaycastResult。 */
export declare function VoxelRaycastResult(): VoxelRaycastResult;
/**
 * Voxel member stress scene object.
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class VoxelMemberStressInstance {
    private constructor();
    /** The VoxelMemberStress force. */
    get force(): ApiMath.Vector3;
    /** The VoxelMemberStress torque. */
    get torque(): ApiMath.Vector3;
    /** The VoxelMemberStress force factor. */
    get forceFactor(): number;
    /** The VoxelMemberStress torque factor. */
    get torqueFactor(): number;
    /** The VoxelMemberStress break factor. */
    get breakFactor(): number;
    /** 创建使用默认参数的 VoxelMemberStress。 */
    static new(): VoxelMemberStress;
}
/** 以 VoxelMemberStressInstance 访问 VoxelMemberStress 的属性和实例方法。 */
export type VoxelMemberStress = VoxelMemberStressInstance;
/** 创建使用默认参数的 VoxelMemberStress。 */
export declare function VoxelMemberStress(): VoxelMemberStress;
/**
 * 在场景中按世界坐标创建粒子实例（UE UGameplayStatics::SpawnEmitterAtLocation）。
 * @param template - 由 cache:GetResource("CascadeParticleSystem", ref) 加载
 * @param options - autoDestroy — 播放完成后移除实例节点，默认 true；池化生成时忽略；poolMethod — 对象池方式，默认 CASCADE_POOL_NONE；CASCADE_POOL_AUTO_RELEASE 播放完成后自动归还，CASCADE_POOL_MANUAL_RELEASE 由 ReleaseToPool 归还；autoActivate — 创建后立即播放，默认 true
 */
export declare function SpawnEmitterAtLocation(scene: SceneInstance, template: ApiResources.CascadeParticleSystemResource, location: ApiMath.Vector3Instance, rotation: ApiMath.QuaternionInstance, scale: ApiMath.Vector3Instance, ...options: [autoDestroy?: boolean, poolMethod?: number, autoActivate?: boolean]): Option<CascadeParticleSystemInstance>;
/**
 * 在父节点下按局部坐标创建粒子实例，跟随父节点移动（UE UGameplayStatics::SpawnEmitterAttached）。
 * @param options - autoDestroy — 播放完成后移除实例节点，默认 true；池化生成时忽略；poolMethod — 对象池方式，默认 CASCADE_POOL_NONE；池化生成要求父节点属于场景；autoActivate — 创建后立即播放，默认 true
 */
export declare function SpawnEmitterAttached(template: ApiResources.CascadeParticleSystemResource, parent: NodeInstance, location: ApiMath.Vector3Instance, rotation: ApiMath.QuaternionInstance, scale: ApiMath.Vector3Instance, ...options: [autoDestroy?: boolean, poolMethod?: number, autoActivate?: boolean]): Option<CascadeParticleSystemInstance>;
/**
 * Instance shader value scene object.
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class InstanceShaderValue {
    private constructor();
    /** 构造数值类型的值。 */
    static number(value: number): InstanceShaderValue;
    /** 用 boolean 值构造着色器参数。 */
    static boolean(value: boolean): InstanceShaderValue;
    /** 用 Vector2 值构造着色器参数。 */
    static Vector2(value: ApiMath.Vector2Instance): InstanceShaderValue;
    /** 用 Vector3 值构造着色器参数。 */
    static Vector3(value: ApiMath.Vector3Instance): InstanceShaderValue;
    /** 用 Vector4 值构造着色器参数。 */
    static Vector4(value: ApiMath.Vector4Instance): InstanceShaderValue;
    /** 用 Color 值构造着色器参数。 */
    static Color(value: ApiMath.ColorInstance): InstanceShaderValue;
    /** 用 IntVector2 值构造着色器参数。 */
    static IntVector2(value: ApiMath.IntVector2Instance): InstanceShaderValue;
    /** 用 IntVector3 值构造着色器参数。 */
    static IntVector3(value: ApiMath.IntVector3Instance): InstanceShaderValue;
}
export {};
