import * as ApiResources from './resources.js';
import { Option } from 'static-oop-for-aot';
import { type Animation, type ObjectAnimation, type ParticleEffect, type ParticleEffect2D, type Resource, type Sound, type Texture, type Texture2D, type Variant, type VariantMap, type VectorBuffer } from './resources.js';
import { type AnimationState, type Camera, type CollisionShape2D, type Component, type CrowdAgent, type Drawable, type NavigationMesh, type Node, type Obstacle, type PhysicsWorld, type PhysicsWorld2D, type RigidBody, type RigidBody2D, type Scene, type SoundSource, type UIElement, type VoxelAssembly, type VoxelPhysicsWorld, type VoxelVolume, type WorldPartitionComponent } from './scene.js';
import { type IntVector2, StringHash, type Vector3 } from './math.js';
import { type RenderSurface } from './rendering.js';
import { type Connection, type DbConnection } from './services.js';
/**
 * Internal rendering view class (not directly usable in Lua)
 * Referenced in graphics events: BeginViewUpdate, EndViewUpdate, etc.
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class ViewInstance {
    private constructor();
    /** 判断两者是否引用同一引擎对象。 */
    equals(other: View): boolean;
}
/**
 * Internal rendering view class (not directly usable in Lua)
 * Referenced in graphics events: BeginViewUpdate, EndViewUpdate, etc.
 */
export type View = ViewInstance;
/**
 * SDL event structure (from SDL library, opaque in Lua)
 * Referenced in SDLRawInputEvent
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class SDL_EventInstance {
    private constructor();
    /** 判断两者是否引用同一引擎对象。 */
    equals(other: SDL_Event): boolean;
}
/**
 * SDL event structure (from SDL library, opaque in Lua)
 * Referenced in SDLRawInputEvent
 */
export type SDL_Event = SDL_EventInstance;
/**
 * Serializable，继承自 Object。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class SerializableInstance {
    private constructor();
    /** 是否为临时对象。 */
    get temporary(): boolean;
    /** 设置是否为临时对象。 */
    set temporary(value: boolean);
    /** 设置对象的临时标记，临时对象不随场景保存。 */
    SetTemporary(enable: boolean): void;
    /** 检查对象是否被标记为临时对象。 */
    IsTemporary(): boolean;
    /** Set Serializable intercept network update. */
    SetInterceptNetworkUpdate(attributeName: string, enable: boolean): void;
    /** Return Serializable intercept network update. */
    GetInterceptNetworkUpdate(attributeName: string): boolean;
    /** 将已写入的属性应用到对象。 */
    ApplyAttributes(): void;
    /** 读取指定属性的当前值。 */
    GetAttribute(index: number): Variant;
    /** 返回指定属性的默认值。 */
    GetAttributeDefault(index: number): Variant;
    /** Return Serializable number of attributes. */
    GetNumAttributes(): number;
    /** 写入指定属性的值。 */
    SetAttribute(index: number, value: ApiResources.VariantInstance): boolean;
    /** Set Serializable attribute by name. */
    SetAttributeByName(name: string, value: ApiResources.VariantInstance): boolean;
    /** Return Serializable attribute by name. */
    GetAttributeByName(name: string): ApiResources.VariantInstance;
    /** Return Serializable attribute default by name. */
    GetAttributeDefaultByName(name: string): ApiResources.VariantInstance;
}
/** 以 SerializableInstance 访问 Serializable 的属性和实例方法。 */
export type Serializable = SerializableInstance;
/**
 * 按事件名索引的值快照。值为 never 的事件只向回调传递事件名。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export interface EventData {
    /** AnimationAllStoppingEvent 事件的参数快照。 */
    AnimationAllStoppingEvent: {
        /** 当前动画状态。 */
        readonly Node: AnimationState;
    };
    /** AnimationControllerPostUpdate 事件的参数快照。 */
    AnimationControllerPostUpdate: {
        /** 事件关联的节点。 */
        readonly Node: Node;
        /** 本次更新的时间间隔，单位为秒。 */
        readonly TimeStep: number;
    };
    /** AnimationControllerPreUpdate 事件的参数快照。 */
    AnimationControllerPreUpdate: {
        /** 事件关联的节点。 */
        readonly Node: Node;
        /** 本次更新的时间间隔，单位为秒。 */
        readonly TimeStep: number;
    };
    /** AnimationFinished 事件的参数快照。 */
    AnimationFinished: {
        /** 事件关联的节点。 */
        readonly Node: Node;
        /** 关联的动画。 */
        readonly Animation: Animation;
        /** 事件携带的名称。 */
        readonly Name: string;
        /** Looped。 */
        readonly Looped: boolean;
    };
    /** AnimationFinishedEventEx 事件的参数快照。 */
    AnimationFinishedEventEx: {
        /** 事件关联的节点。 */
        readonly Node: Node;
        /** State。 */
        readonly State: AnimationState;
        /** Handle hash。 */
        readonly HandleHash: StringHash;
        /** Name hash。 */
        readonly NameHash: StringHash;
        /** Completed。 */
        readonly Completed: boolean;
        /** 关联的动画。 */
        readonly Animation: Animation;
        /** 事件携带的名称。 */
        readonly Name: string;
        /** Looped。 */
        readonly Looped: boolean;
    };
    /** AnimationSuppressedEvent 事件的参数快照。 */
    AnimationSuppressedEvent: {
        /** 事件关联的节点。 */
        readonly Node: Node;
        /** Handle hash。 */
        readonly HandleHash: StringHash;
        /** Name hash。 */
        readonly NameHash: StringHash;
        /** Occluded。 */
        readonly Occluded: boolean;
    };
    /** AnimationTrigger 事件的参数快照。 */
    AnimationTrigger: {
        /** 事件关联的节点。 */
        readonly Node: Node;
        /** 关联的动画。 */
        readonly Animation: Animation;
        /** 事件携带的名称。 */
        readonly Name: string;
        /** Time。 */
        readonly Time: number;
        /** 事件附加数据（user-defined animation trigger payload）。 */
        readonly Data: Variant;
    };
    /** AnimationUpdate 事件的参数快照。 */
    AnimationUpdate: {
        /** 触发事件的场景。 */
        readonly Scene: Scene;
        /** 本次更新的时间间隔，单位为秒。 */
        readonly TimeStep: number;
    };
    /** AppDidEnterBackground 事件时只传递事件名。 */
    AppDidEnterBackground: never;
    /** AppDidEnterForebackground 事件时只传递事件名。 */
    AppDidEnterForebackground: never;
    /** AppLowMemory 事件时只传递事件名。 */
    AppLowMemory: never;
    /** AppTerminating 事件时只传递事件名。 */
    AppTerminating: never;
    /** AppWillEnterBackground 事件时只传递事件名。 */
    AppWillEnterBackground: never;
    /** AppWillEnterForeground 事件时只传递事件名。 */
    AppWillEnterForeground: never;
    /** AsyncExecFinished 事件的参数快照。 */
    AsyncExecFinished: {
        /** Request ID。 */
        readonly RequestID: number;
        /** Exit code。 */
        readonly ExitCode: number;
    };
    /** AsyncLoadFinished 事件的参数快照。 */
    AsyncLoadFinished: {
        /** 触发事件的场景。 */
        readonly Scene: Scene;
    };
    /** AsyncLoadProgress 事件的参数快照。 */
    AsyncLoadProgress: {
        /** 触发事件的场景。 */
        readonly Scene: Scene;
        /** Progress。 */
        readonly Progress: number;
        /** Loaded nodes。 */
        readonly LoadedNodes: number;
        /** Total nodes。 */
        readonly TotalNodes: number;
        /** Loaded resources。 */
        readonly LoadedResources: number;
        /** Total resources。 */
        readonly TotalResources: number;
    };
    /** AttributeAnimationAdded 事件的参数快照。 */
    AttributeAnimationAdded: {
        /** 事件关联的 ObjectAnimation。 */
        readonly ObjectAnimation: ObjectAnimation;
        /** Attribute animation name。 */
        readonly AttributeAnimationName: string;
    };
    /** AttributeAnimationRemoved 事件的参数快照。 */
    AttributeAnimationRemoved: {
        /** 事件关联的 ObjectAnimation。 */
        readonly ObjectAnimation: ObjectAnimation;
        /** Attribute animation name。 */
        readonly AttributeAnimationName: string;
    };
    /** AttributeAnimationUpdate 事件的参数快照。 */
    AttributeAnimationUpdate: {
        /** 触发事件的场景。 */
        readonly Scene: Scene;
        /** 本次更新的时间间隔，单位为秒。 */
        readonly TimeStep: number;
    };
    /** BeforeBeginFrame 事件的参数快照。 */
    BeforeBeginFrame: {
        /** Frame number。 */
        readonly FrameNumber: number;
        /** 本次更新的时间间隔，单位为秒。 */
        readonly TimeStep: number;
    };
    /** BeforeRestartGame 事件时只传递事件名。 */
    BeforeRestartGame: never;
    /** BeginAllViewRender 事件时只传递事件名。 */
    BeginAllViewRender: never;
    /** BeginFrame 事件的参数快照。 */
    BeginFrame: {
        /** Frame number。 */
        readonly FrameNumber: number;
        /** 本次更新的时间间隔，单位为秒。 */
        readonly TimeStep: number;
    };
    /** BeginRendering 事件时只传递事件名。 */
    BeginRendering: never;
    /** BeginReplayFrame 事件的参数快照。 */
    BeginReplayFrame: {
        /** Frame number。 */
        readonly FrameNumber: number;
        /** 本次更新的时间间隔，单位为秒。 */
        readonly TimeStep: number;
    };
    /** BeginViewRender 事件的参数快照。 */
    BeginViewRender: {
        /** 事件关联的 View。 */
        readonly View: View;
        /** 事件关联的 Texture。 */
        readonly Texture: Texture;
        /** Surface。 */
        readonly Surface: RenderSurface;
        /** 触发事件的场景。 */
        readonly Scene: Scene;
        /** 当前渲染相机。 */
        readonly Camera: Camera;
    };
    /** BeginViewUpdate 事件的参数快照。 */
    BeginViewUpdate: {
        /** 事件关联的 View。 */
        readonly View: View;
        /** 事件关联的 Texture。 */
        readonly Texture: Texture;
        /** Surface。 */
        readonly Surface: RenderSurface;
        /** 触发事件的场景。 */
        readonly Scene: Scene;
        /** 当前渲染相机。 */
        readonly Camera: Camera;
    };
    /** BoneHierarchyCreated 事件的参数快照。 */
    BoneHierarchyCreated: {
        /** 事件关联的节点。 */
        readonly Node: Node;
    };
    /** ChangeLanguage 事件时只传递事件名。 */
    ChangeLanguage: never;
    /** Click 事件的参数快照。 */
    Click: {
        /** 关联的界面元素。 */
        readonly Element: UIElement;
        /** 横坐标。 */
        readonly X: number;
        /** 纵坐标。 */
        readonly Y: number;
        /** 触发事件的按钮编号。 */
        readonly Button: number;
        /** 当前按住的鼠标按钮位掩码。 */
        readonly Buttons: number;
        /** 当前修饰键的位掩码。 */
        readonly Qualifiers: number;
    };
    /** ClickEnd 事件的参数快照。 */
    ClickEnd: {
        /** 关联的界面元素。 */
        readonly Element: UIElement;
        /** Begin element。 */
        readonly BeginElement: UIElement;
        /** 横坐标。 */
        readonly X: number;
        /** 纵坐标。 */
        readonly Y: number;
        /** 触发事件的按钮编号。 */
        readonly Button: number;
        /** 当前按住的鼠标按钮位掩码。 */
        readonly Buttons: number;
        /** 当前修饰键的位掩码。 */
        readonly Qualifiers: number;
    };
    /** ClientConnected 事件的参数快照。 */
    ClientConnected: {
        /** 关联的网络连接。 */
        readonly Connection: Connection;
    };
    /** ClientDisconnected 事件的参数快照。 */
    ClientDisconnected: {
        /** 关联的网络连接。 */
        readonly Connection: Connection;
    };
    /** ClientIdentity 事件的参数快照。 */
    ClientIdentity: {
        /** 关联的网络连接。 */
        readonly Connection: Connection;
        /** Allow。 */
        readonly Allow: boolean;
    };
    /** ClientIdentityAccepted 事件的参数快照。 */
    ClientIdentityAccepted: {
        /** 关联的网络连接。 */
        readonly Connection: Connection;
    };
    /** ClientSceneLoaded 事件的参数快照。 */
    ClientSceneLoaded: {
        /** 关联的网络连接。 */
        readonly Connection: Connection;
    };
    /** ComponentAdded 事件的参数快照。 */
    ComponentAdded: {
        /** 触发事件的场景。 */
        readonly Scene: Scene;
        /** 事件关联的节点。 */
        readonly Node: Node;
        /** 事件关联的组件。 */
        readonly Component: Component;
    };
    /** ComponentCloned 事件的参数快照。 */
    ComponentCloned: {
        /** 触发事件的场景。 */
        readonly Scene: Scene;
        /** 事件关联的组件。 */
        readonly Component: Component;
        /** Clone component。 */
        readonly CloneComponent: Component;
    };
    /** ComponentEnabledChanged 事件的参数快照。 */
    ComponentEnabledChanged: {
        /** 触发事件的场景。 */
        readonly Scene: Scene;
        /** 事件关联的节点。 */
        readonly Node: Node;
        /** 事件关联的组件。 */
        readonly Component: Component;
    };
    /** ComponentRemoved 事件的参数快照。 */
    ComponentRemoved: {
        /** 触发事件的场景。 */
        readonly Scene: Scene;
        /** 事件关联的节点。 */
        readonly Node: Node;
        /** 事件关联的组件。 */
        readonly Component: Component;
    };
    /** ComputeDispatchFailed 事件的参数快照。 */
    ComputeDispatchFailed: {
        /** Shader。 */
        readonly Shader: string;
        /** Sequence。 */
        readonly Sequence: number;
        /** Error。 */
        readonly Error: string;
    };
    /** ConnectFailed 事件时只传递事件名。 */
    ConnectFailed: never;
    /** ConsoleCommand 事件的参数快照。 */
    ConsoleCommand: {
        /** Command。 */
        readonly Command: string;
        /** Id。 */
        readonly Id: string;
    };
    /** CrowdAgentFailure 事件的参数快照。 */
    CrowdAgentFailure: {
        /** 事件关联的节点。 */
        readonly Node: Node;
        /** 事件关联的 CrowdAgent。 */
        readonly CrowdAgent: CrowdAgent;
        /** 事件发生的位置。 */
        readonly Position: Vector3;
        /** Velocity。 */
        readonly Velocity: Vector3;
        /** Crowd agent state。 */
        readonly CrowdAgentState: number;
        /** Crowd target state。 */
        readonly CrowdTargetState: number;
    };
    /** CrowdAgentFormation 事件的参数快照。 */
    CrowdAgentFormation: {
        /** 事件关联的节点。 */
        readonly Node: Node;
        /** 事件关联的 CrowdAgent。 */
        readonly CrowdAgent: CrowdAgent;
        /** Index。 */
        readonly Index: number;
        /** Size。 */
        readonly Size: number;
        /** 事件发生的位置（in/out）。 */
        readonly Position: Vector3;
    };
    /** CrowdAgentNodeFailure 事件的参数快照。 */
    CrowdAgentNodeFailure: {
        /** 事件关联的节点。 */
        readonly Node: Node;
        /** 事件关联的 CrowdAgent。 */
        readonly CrowdAgent: CrowdAgent;
        /** 事件发生的位置。 */
        readonly Position: Vector3;
        /** Velocity。 */
        readonly Velocity: Vector3;
        /** Crowd agent state。 */
        readonly CrowdAgentState: number;
        /** Crowd target state。 */
        readonly CrowdTargetState: number;
    };
    /** CrowdAgentNodeFormation 事件的参数快照。 */
    CrowdAgentNodeFormation: {
        /** 事件关联的节点。 */
        readonly Node: Node;
        /** 事件关联的 CrowdAgent。 */
        readonly CrowdAgent: CrowdAgent;
        /** Index。 */
        readonly Index: number;
        /** Size。 */
        readonly Size: number;
        /** 事件发生的位置（in/out）。 */
        readonly Position: Vector3;
    };
    /** CrowdAgentNodeReposition 事件的参数快照。 */
    CrowdAgentNodeReposition: {
        /** 事件关联的节点。 */
        readonly Node: Node;
        /** 事件关联的 CrowdAgent。 */
        readonly CrowdAgent: CrowdAgent;
        /** 事件发生的位置。 */
        readonly Position: Vector3;
        /** Velocity。 */
        readonly Velocity: Vector3;
        /** Arrived。 */
        readonly Arrived: boolean;
        /** 本次更新的时间间隔，单位为秒。 */
        readonly TimeStep: number;
    };
    /** CrowdAgentNodeStateChanged 事件的参数快照。 */
    CrowdAgentNodeStateChanged: {
        /** 事件关联的节点。 */
        readonly Node: Node;
        /** 事件关联的 CrowdAgent。 */
        readonly CrowdAgent: CrowdAgent;
        /** 事件发生的位置。 */
        readonly Position: Vector3;
        /** Velocity。 */
        readonly Velocity: Vector3;
        /** Crowd agent state。 */
        readonly CrowdAgentState: number;
        /** Crowd target state。 */
        readonly CrowdTargetState: number;
    };
    /** CrowdAgentReposition 事件的参数快照。 */
    CrowdAgentReposition: {
        /** 事件关联的节点。 */
        readonly Node: Node;
        /** 事件关联的 CrowdAgent。 */
        readonly CrowdAgent: CrowdAgent;
        /** 事件发生的位置。 */
        readonly Position: Vector3;
        /** Velocity。 */
        readonly Velocity: Vector3;
        /** Arrived。 */
        readonly Arrived: boolean;
        /** 本次更新的时间间隔，单位为秒。 */
        readonly TimeStep: number;
    };
    /** CrowdAgentStateChanged 事件的参数快照。 */
    CrowdAgentStateChanged: {
        /** 事件关联的节点。 */
        readonly Node: Node;
        /** 事件关联的 CrowdAgent。 */
        readonly CrowdAgent: CrowdAgent;
        /** 事件发生的位置。 */
        readonly Position: Vector3;
        /** Velocity。 */
        readonly Velocity: Vector3;
        /** Crowd agent state。 */
        readonly CrowdAgentState: number;
        /** Crowd target state。 */
        readonly CrowdTargetState: number;
    };
    /** CustomValue 事件时只传递事件名。 */
    CustomValue: never;
    /** DbCursor 事件的参数快照。 */
    DbCursor: {
        /** 事件关联的 DbConnection。 */
        readonly DbConnection: DbConnection;
        /** SQL。 */
        readonly SQL: string;
        /** Number of cols。 */
        readonly NumCols: number;
        /** Col values。 */
        readonly ColValues: ReadonlyArray<Variant>;
        /** Col headers。 */
        readonly ColHeaders: ReadonlyArray<string>;
        /** Filter（in）。 */
        readonly Filter: boolean;
        /** Abort（in）。 */
        readonly Abort: boolean;
    };
    /** Defocused 事件的参数快照。 */
    Defocused: {
        /** 关联的界面元素。 */
        readonly Element: UIElement;
    };
    /** DeviceLost 事件时只传递事件名。 */
    DeviceLost: never;
    /** DeviceReset 事件时只传递事件名。 */
    DeviceReset: never;
    /** DiskQuotaExceeded 事件的参数快照。 */
    DiskQuotaExceeded: {
        /** Path。 */
        readonly Path: string;
    };
    /** DoubleClick 事件的参数快照。 */
    DoubleClick: {
        /** 关联的界面元素。 */
        readonly Element: UIElement;
        /** 横坐标。 */
        readonly X: number;
        /** 纵坐标。 */
        readonly Y: number;
        /** X begin。 */
        readonly XBegin: number;
        /** Y begin。 */
        readonly YBegin: number;
        /** 触发事件的按钮编号。 */
        readonly Button: number;
        /** 当前按住的鼠标按钮位掩码。 */
        readonly Buttons: number;
        /** 当前修饰键的位掩码。 */
        readonly Qualifiers: number;
    };
    /** DragBegin 事件的参数快照。 */
    DragBegin: {
        /** 关联的界面元素。 */
        readonly Element: UIElement;
        /** 横坐标。 */
        readonly X: number;
        /** 纵坐标。 */
        readonly Y: number;
        /** Element X。 */
        readonly ElementX: number;
        /** Element Y。 */
        readonly ElementY: number;
        /** 当前按住的鼠标按钮位掩码。 */
        readonly Buttons: number;
        /** Number of buttons。 */
        readonly NumButtons: number;
    };
    /** DragCancel 事件的参数快照。 */
    DragCancel: {
        /** 关联的界面元素。 */
        readonly Element: UIElement;
        /** 横坐标。 */
        readonly X: number;
        /** 纵坐标。 */
        readonly Y: number;
        /** Element X。 */
        readonly ElementX: number;
        /** Element Y。 */
        readonly ElementY: number;
        /** 当前按住的鼠标按钮位掩码。 */
        readonly Buttons: number;
        /** Number of buttons。 */
        readonly NumButtons: number;
    };
    /** DragDropFinish 事件的参数快照。 */
    DragDropFinish: {
        /** Source。 */
        readonly Source: UIElement;
        /** Target。 */
        readonly Target: UIElement;
        /** Accept。 */
        readonly Accept: boolean;
    };
    /** DragDropTest 事件的参数快照。 */
    DragDropTest: {
        /** Source。 */
        readonly Source: UIElement;
        /** Target。 */
        readonly Target: UIElement;
        /** Accept。 */
        readonly Accept: boolean;
    };
    /** DragEnd 事件的参数快照。 */
    DragEnd: {
        /** 关联的界面元素。 */
        readonly Element: UIElement;
        /** 横坐标。 */
        readonly X: number;
        /** 纵坐标。 */
        readonly Y: number;
        /** Element X。 */
        readonly ElementX: number;
        /** Element Y。 */
        readonly ElementY: number;
        /** 当前按住的鼠标按钮位掩码。 */
        readonly Buttons: number;
        /** Number of buttons。 */
        readonly NumButtons: number;
    };
    /** DragMove 事件的参数快照。 */
    DragMove: {
        /** 关联的界面元素。 */
        readonly Element: UIElement;
        /** 横坐标。 */
        readonly X: number;
        /** 纵坐标。 */
        readonly Y: number;
        /** 水平方向的移动增量。 */
        readonly DX: number;
        /** 垂直方向的移动增量。 */
        readonly DY: number;
        /** Element X。 */
        readonly ElementX: number;
        /** Element Y。 */
        readonly ElementY: number;
        /** 当前按住的鼠标按钮位掩码。 */
        readonly Buttons: number;
        /** Number of buttons。 */
        readonly NumButtons: number;
    };
    /** DrawableBatchesChanged 事件的参数快照。 */
    DrawableBatchesChanged: {
        /** 事件关联的 Drawable。 */
        readonly Drawable: Drawable;
    };
    /** DropFile 事件的参数快照。 */
    DropFile: {
        /** 涉及的文件名。 */
        readonly FileName: string;
    };
    /** DumpTest 事件时只传递事件名。 */
    DumpTest: never;
    /** ElementAdded 事件的参数快照。 */
    ElementAdded: {
        /** Root。 */
        readonly Root: UIElement;
        /** Parent。 */
        readonly Parent: UIElement;
        /** 关联的界面元素。 */
        readonly Element: UIElement;
    };
    /** ElementRemoved 事件的参数快照。 */
    ElementRemoved: {
        /** Root。 */
        readonly Root: UIElement;
        /** Parent。 */
        readonly Parent: UIElement;
        /** 关联的界面元素。 */
        readonly Element: UIElement;
    };
    /** EndAllViewsRender 事件时只传递事件名。 */
    EndAllViewsRender: never;
    /** EndFrame 事件时只传递事件名。 */
    EndFrame: never;
    /** EndRendering 事件时只传递事件名。 */
    EndRendering: never;
    /** EndViewRender 事件的参数快照。 */
    EndViewRender: {
        /** 事件关联的 View。 */
        readonly View: View;
        /** 事件关联的 Texture。 */
        readonly Texture: Texture;
        /** Surface。 */
        readonly Surface: RenderSurface;
        /** 触发事件的场景。 */
        readonly Scene: Scene;
        /** 当前渲染相机。 */
        readonly Camera: Camera;
    };
    /** EndViewUpdate 事件的参数快照。 */
    EndViewUpdate: {
        /** 事件关联的 View。 */
        readonly View: View;
        /** 事件关联的 Texture。 */
        readonly Texture: Texture;
        /** Surface。 */
        readonly Surface: RenderSurface;
        /** 触发事件的场景。 */
        readonly Scene: Scene;
        /** 当前渲染相机。 */
        readonly Camera: Camera;
    };
    /** ExitRequested 事件时只传递事件名。 */
    ExitRequested: never;
    /** FileChanged 事件的参数快照。 */
    FileChanged: {
        /** 涉及的文件名。 */
        readonly FileName: string;
        /** Resource name。 */
        readonly ResourceName: string;
    };
    /** FileSelected 事件的参数快照。 */
    FileSelected: {
        /** 涉及的文件名。 */
        readonly FileName: string;
        /** Filter。 */
        readonly Filter: string;
        /** OK。 */
        readonly OK: boolean;
    };
    /** FinishResources 事件时只传递事件名。 */
    FinishResources: never;
    /** FocusChanged 事件的参数快照。 */
    FocusChanged: {
        /** 关联的界面元素。 */
        readonly Element: UIElement;
        /** Clicked element。 */
        readonly ClickedElement: UIElement;
    };
    /** Focused 事件的参数快照。 */
    Focused: {
        /** 关联的界面元素。 */
        readonly Element: UIElement;
        /** By key。 */
        readonly ByKey: boolean;
    };
    /** FrameIdle 事件的参数快照。 */
    FrameIdle: {
        /** Budget（microseconds left until the frame limit）。 */
        readonly Budget: number;
    };
    /** GPUHandleChanged 事件时只传递事件名。 */
    GPUHandleChanged: never;
    /** GameSessionStarted 事件的参数快照。 */
    GameSessionStarted: {
        /** Is reconnect。 */
        readonly IsReconnect: boolean;
        /** Session id。 */
        readonly SessionId: string;
    };
    /** GestureInput 事件的参数快照。 */
    GestureInput: {
        /** Gesture ID。 */
        readonly GestureID: number;
        /** Center X。 */
        readonly CenterX: number;
        /** Center Y。 */
        readonly CenterY: number;
        /** Number of fingers。 */
        readonly NumFingers: number;
        /** Error。 */
        readonly Error: number;
    };
    /** GestureRecorded 事件的参数快照。 */
    GestureRecorded: {
        /** Gesture ID。 */
        readonly GestureID: number;
    };
    /** HoverBegin 事件的参数快照。 */
    HoverBegin: {
        /** 关联的界面元素。 */
        readonly Element: UIElement;
        /** 横坐标。 */
        readonly X: number;
        /** 纵坐标。 */
        readonly Y: number;
        /** Element X。 */
        readonly ElementX: number;
        /** Element Y。 */
        readonly ElementY: number;
    };
    /** HoverEnd 事件的参数快照。 */
    HoverEnd: {
        /** 关联的界面元素。 */
        readonly Element: UIElement;
    };
    /** IKEffectorTargetChanged 事件的参数快照。 */
    IKEffectorTargetChanged: {
        /** Effector node（The effector node that has changed targets）。 */
        readonly EffectorNode: Node;
        /** Target node（The new target node. NOTE: Can be NULL (means no target)）。 */
        readonly TargetNode: Node;
    };
    /** InputBegin 事件时只传递事件名。 */
    InputBegin: never;
    /** InputEnd 事件时只传递事件名。 */
    InputEnd: never;
    /** InputFocus 事件的参数快照。 */
    InputFocus: {
        /** Focus。 */
        readonly Focus: boolean;
        /** Minimized。 */
        readonly Minimized: boolean;
    };
    /** InputReset 事件时只传递事件名。 */
    InputReset: never;
    /** InterceptNetworkUpdate 事件的参数快照。 */
    InterceptNetworkUpdate: {
        /** 事件关联的 Serializable。 */
        readonly Serializable: Serializable;
        /** Time stamp（0-255）。 */
        readonly TimeStamp: number;
        /** Index。 */
        readonly Index: number;
        /** 事件携带的名称。 */
        readonly Name: string;
        /** 事件携带的值。 */
        readonly Value: Variant;
    };
    /** ItemClicked 事件的参数快照。 */
    ItemClicked: {
        /** 关联的界面元素。 */
        readonly Element: UIElement;
        /** Item。 */
        readonly Item: UIElement;
        /** Selection。 */
        readonly Selection: number;
        /** 触发事件的按钮编号。 */
        readonly Button: number;
        /** 当前按住的鼠标按钮位掩码。 */
        readonly Buttons: number;
        /** 当前修饰键的位掩码。 */
        readonly Qualifiers: number;
    };
    /** ItemDeselected 事件的参数快照。 */
    ItemDeselected: {
        /** 关联的界面元素。 */
        readonly Element: UIElement;
        /** Selection。 */
        readonly Selection: number;
    };
    /** ItemDoubleClicked 事件的参数快照。 */
    ItemDoubleClicked: {
        /** 关联的界面元素。 */
        readonly Element: UIElement;
        /** Item。 */
        readonly Item: UIElement;
        /** Selection。 */
        readonly Selection: number;
        /** 触发事件的按钮编号。 */
        readonly Button: number;
        /** 当前按住的鼠标按钮位掩码。 */
        readonly Buttons: number;
        /** 当前修饰键的位掩码。 */
        readonly Qualifiers: number;
    };
    /** ItemSelected 事件的参数快照。 */
    ItemSelected: {
        /** 关联的界面元素。 */
        readonly Element: UIElement;
        /** Selection。 */
        readonly Selection: number;
    };
    /** JoystickAxisMove 事件的参数快照。 */
    JoystickAxisMove: {
        /** Joystick ID。 */
        readonly JoystickID: number;
        /** 触发事件的按钮编号。 */
        readonly Button: number;
        /** 事件发生的位置。 */
        readonly Position: number;
    };
    /** JoystickButtonDown 事件的参数快照。 */
    JoystickButtonDown: {
        /** Joystick ID。 */
        readonly JoystickID: number;
        /** 触发事件的按钮编号。 */
        readonly Button: number;
    };
    /** JoystickButtonUp 事件的参数快照。 */
    JoystickButtonUp: {
        /** Joystick ID。 */
        readonly JoystickID: number;
        /** 触发事件的按钮编号。 */
        readonly Button: number;
    };
    /** JoystickConnected 事件的参数快照。 */
    JoystickConnected: {
        /** Joystick ID。 */
        readonly JoystickID: number;
    };
    /** JoystickDisconnected 事件的参数快照。 */
    JoystickDisconnected: {
        /** Joystick ID。 */
        readonly JoystickID: number;
    };
    /** JoystickHatMove 事件的参数快照。 */
    JoystickHatMove: {
        /** Joystick ID。 */
        readonly JoystickID: number;
        /** 触发事件的按钮编号。 */
        readonly Button: number;
        /** 事件发生的位置。 */
        readonly Position: number;
    };
    /** 按下按键的参数快照。 */
    KeyDown: {
        /** 按键的逻辑键码，可与 KEY_* 常量比较。 */
        readonly Key: number;
        /** 物理键位码，可与 SCANCODE_* 常量比较。 */
        readonly Scancode: number;
        /** 当前按住的鼠标按钮位掩码。 */
        readonly Buttons: number;
        /** 当前修饰键的位掩码。 */
        readonly Qualifiers: number;
        /** 是否由持续按键产生的重复事件。 */
        readonly Repeat: boolean;
    };
    /** 松开按键的参数快照。 */
    KeyUp: {
        /** 按键的逻辑键码，可与 KEY_* 常量比较。 */
        readonly Key: number;
        /** 物理键位码，可与 SCANCODE_* 常量比较。 */
        readonly Scancode: number;
        /** 当前按住的鼠标按钮位掩码。 */
        readonly Buttons: number;
        /** 当前修饰键的位掩码。 */
        readonly Qualifiers: number;
    };
    /** LayoutUpdated 事件的参数快照。 */
    LayoutUpdated: {
        /** 关联的界面元素。 */
        readonly Element: UIElement;
    };
    /** LoadFailed 事件的参数快照。 */
    LoadFailed: {
        /** Resource name。 */
        readonly ResourceName: string;
    };
    /** LogMessage 事件的参数快照。 */
    LogMessage: {
        /** Message。 */
        readonly Message: string;
        /** Level。 */
        readonly Level: number;
        /** Custom log（optional: "lua"/"game"/empty for engine）。 */
        readonly CustomLog: string;
    };
    /** MenuSelected 事件的参数快照。 */
    MenuSelected: {
        /** 关联的界面元素。 */
        readonly Element: UIElement;
    };
    /** MergeLight 事件时只传递事件名。 */
    MergeLight: never;
    /** MessageACK 事件的参数快照。 */
    MessageACK: {
        /** OK。 */
        readonly OK: boolean;
    };
    /** ModalChanged 事件的参数快照。 */
    ModalChanged: {
        /** 关联的界面元素。 */
        readonly Element: UIElement;
        /** Modal。 */
        readonly Modal: boolean;
    };
    /** MouseButtonDown 事件的参数快照。 */
    MouseButtonDown: {
        /** 横坐标（only when mouse visible）。 */
        readonly X: number;
        /** 纵坐标（only when mouse visible）。 */
        readonly Y: number;
        /** 触发事件的按钮编号。 */
        readonly Button: number;
        /** 当前按住的鼠标按钮位掩码。 */
        readonly Buttons: number;
        /** 当前修饰键的位掩码。 */
        readonly Qualifiers: number;
    };
    /** MouseButtonUp 事件的参数快照。 */
    MouseButtonUp: {
        /** 横坐标（only when mouse visible）。 */
        readonly X: number;
        /** 纵坐标（only when mouse visible）。 */
        readonly Y: number;
        /** 触发事件的按钮编号。 */
        readonly Button: number;
        /** 当前按住的鼠标按钮位掩码。 */
        readonly Buttons: number;
        /** 当前修饰键的位掩码。 */
        readonly Qualifiers: number;
    };
    /** MouseModeChanged 事件的参数快照。 */
    MouseModeChanged: {
        /** Mode（MouseMode: MM_ABSOLUTE/MM_RELATIVE/MM_WRAP/MM_FREE）。 */
        readonly Mode: number;
        /** Mouse locked。 */
        readonly MouseLocked: boolean;
    };
    /** MouseMove 事件的参数快照。 */
    MouseMove: {
        /** 横坐标（only when mouse visible）。 */
        readonly X: number;
        /** 纵坐标（only when mouse visible）。 */
        readonly Y: number;
        /** 水平方向的移动增量。 */
        readonly DX: number;
        /** 垂直方向的移动增量。 */
        readonly DY: number;
        /** 当前按住的鼠标按钮位掩码。 */
        readonly Buttons: number;
        /** 当前修饰键的位掩码。 */
        readonly Qualifiers: number;
    };
    /** MouseVisibleChanged 事件的参数快照。 */
    MouseVisibleChanged: {
        /** Visible。 */
        readonly Visible: boolean;
    };
    /** MouseWheel 事件的参数快照。 */
    MouseWheel: {
        /** 滚轮移动量。 */
        readonly Wheel: number;
        /** 当前按住的鼠标按钮位掩码。 */
        readonly Buttons: number;
        /** 当前修饰键的位掩码。 */
        readonly Qualifiers: number;
    };
    /** MultiGesture 事件的参数快照。 */
    MultiGesture: {
        /** Center X。 */
        readonly CenterX: number;
        /** Center Y。 */
        readonly CenterY: number;
        /** Number of fingers。 */
        readonly NumFingers: number;
        /** D theta（degrees）。 */
        readonly DTheta: number;
        /** D dist。 */
        readonly DDist: number;
    };
    /** NameChanged 事件的参数快照。 */
    NameChanged: {
        /** 关联的界面元素。 */
        readonly Element: UIElement;
    };
    /** NanoVGRender 事件时只传递事件名。 */
    NanoVGRender: never;
    /** NavigationAllTilesRemoved 事件的参数快照。 */
    NavigationAllTilesRemoved: {
        /** 事件关联的节点。 */
        readonly Node: Node;
        /** Mesh。 */
        readonly Mesh: NavigationMesh;
    };
    /** NavigationAreaRebuilt 事件的参数快照。 */
    NavigationAreaRebuilt: {
        /** 事件关联的节点。 */
        readonly Node: Node;
        /** Mesh。 */
        readonly Mesh: NavigationMesh;
        /** Bounds min。 */
        readonly BoundsMin: Vector3;
        /** Bounds max。 */
        readonly BoundsMax: Vector3;
    };
    /** NavigationMeshRebuilt 事件的参数快照。 */
    NavigationMeshRebuilt: {
        /** 事件关联的节点。 */
        readonly Node: Node;
        /** Mesh。 */
        readonly Mesh: NavigationMesh;
    };
    /** NavigationObstacleAdded 事件的参数快照。 */
    NavigationObstacleAdded: {
        /** 事件关联的节点。 */
        readonly Node: Node;
        /** 事件关联的 Obstacle。 */
        readonly Obstacle: Obstacle;
        /** 事件发生的位置。 */
        readonly Position: Vector3;
        /** Radius。 */
        readonly Radius: number;
        /** 当前高度。 */
        readonly Height: number;
    };
    /** NavigationObstacleRemoved 事件的参数快照。 */
    NavigationObstacleRemoved: {
        /** 事件关联的节点。 */
        readonly Node: Node;
        /** 事件关联的 Obstacle。 */
        readonly Obstacle: Obstacle;
        /** 事件发生的位置。 */
        readonly Position: Vector3;
        /** Radius。 */
        readonly Radius: number;
        /** 当前高度。 */
        readonly Height: number;
    };
    /** NavigationTileAdded 事件的参数快照。 */
    NavigationTileAdded: {
        /** 事件关联的节点。 */
        readonly Node: Node;
        /** Mesh。 */
        readonly Mesh: NavigationMesh;
        /** Tile。 */
        readonly Tile: IntVector2;
    };
    /** NavigationTileRemoved 事件的参数快照。 */
    NavigationTileRemoved: {
        /** 事件关联的节点。 */
        readonly Node: Node;
        /** Mesh。 */
        readonly Mesh: NavigationMesh;
        /** Tile。 */
        readonly Tile: IntVector2;
    };
    /** NetworkBanned 事件时只传递事件名。 */
    NetworkBanned: never;
    /** NetworkHostDiscovered 事件的参数快照。 */
    NetworkHostDiscovered: {
        /** Address。 */
        readonly Address: string;
        /** Port。 */
        readonly Port: number;
        /** Beacon。 */
        readonly Beacon: Option<VariantMap>;
    };
    /** NetworkInvalidPassword 事件时只传递事件名。 */
    NetworkInvalidPassword: never;
    /** NetworkMessage 事件的参数快照。 */
    NetworkMessage: {
        /** 关联的网络连接。 */
        readonly Connection: Connection;
        /** Message ID。 */
        readonly MessageID: number;
        /** 事件附加数据。 */
        readonly Data: VectorBuffer;
    };
    /** NetworkNatMasterConnectionFailed 事件的参数快照。 */
    NetworkNatMasterConnectionFailed: {
        /** Address。 */
        readonly Address: string;
        /** Port。 */
        readonly Port: number;
    };
    /** NetworkNatMasterConnectionSucceeded 事件的参数快照。 */
    NetworkNatMasterConnectionSucceeded: {
        /** Address。 */
        readonly Address: string;
        /** Port。 */
        readonly Port: number;
    };
    /** NetworkNatPunchtroughFailed 事件的参数快照。 */
    NetworkNatPunchtroughFailed: {
        /** Address。 */
        readonly Address: string;
        /** Port。 */
        readonly Port: number;
    };
    /** NetworkNatPunchtroughSucceeded 事件的参数快照。 */
    NetworkNatPunchtroughSucceeded: {
        /** Address。 */
        readonly Address: string;
        /** Port。 */
        readonly Port: number;
    };
    /** NetworkReconnected 事件时只传递事件名。 */
    NetworkReconnected: never;
    /** NetworkReconnecting 事件时只传递事件名。 */
    NetworkReconnecting: never;
    /** NetworkSceneLoadFailed 事件的参数快照。 */
    NetworkSceneLoadFailed: {
        /** 关联的网络连接。 */
        readonly Connection: Connection;
    };
    /** NetworkUpdate 事件时只传递事件名。 */
    NetworkUpdate: never;
    /** NetworkUpdateSent 事件时只传递事件名。 */
    NetworkUpdateSent: never;
    /** NodeAdded 事件的参数快照。 */
    NodeAdded: {
        /** 触发事件的场景。 */
        readonly Scene: Scene;
        /** Parent。 */
        readonly Parent: Node;
        /** 事件关联的节点。 */
        readonly Node: Node;
    };
    /** NodeBeginContact2D 事件的参数快照。 */
    NodeBeginContact2D: {
        /** 参与碰撞的刚体。 */
        readonly Body: RigidBody2D;
        /** 碰撞对方所属的节点。 */
        readonly OtherNode: Node;
        /** 碰撞对方的刚体。 */
        readonly OtherBody: RigidBody2D;
        /** 碰撞接触点数据（containing position (Vector2), normal (Vector2), negative overlap distance (float). Normal is the same for all points.）。 */
        readonly Contacts: VectorBuffer;
        /** Shape。 */
        readonly Shape: CollisionShape2D;
        /** Other shape。 */
        readonly OtherShape: CollisionShape2D;
    };
    /** NodeCloned 事件的参数快照。 */
    NodeCloned: {
        /** 触发事件的场景。 */
        readonly Scene: Scene;
        /** 事件关联的节点。 */
        readonly Node: Node;
        /** Clone node。 */
        readonly CloneNode: Node;
    };
    /** NodeCollision 事件的参数快照。 */
    NodeCollision: {
        /** 事件关联的节点。 */
        readonly Node: Node;
        /** 参与碰撞的刚体。 */
        readonly Body: RigidBody;
        /** 碰撞对方所属的节点。 */
        readonly OtherNode: Node;
        /** 碰撞对方的刚体。 */
        readonly OtherBody: RigidBody;
        /** 是否由触发器产生。 */
        readonly Trigger: boolean;
        /** 碰撞接触点数据（containing position (Vector3), normal (Vector3), distance (float), impulse (float) for each contact）。 */
        readonly Contacts: VectorBuffer;
    };
    /** NodeCollisionEnd 事件的参数快照。 */
    NodeCollisionEnd: {
        /** 事件关联的节点。 */
        readonly Node: Node;
        /** 参与碰撞的刚体。 */
        readonly Body: RigidBody;
        /** 碰撞对方所属的节点。 */
        readonly OtherNode: Node;
        /** 碰撞对方的刚体。 */
        readonly OtherBody: RigidBody;
        /** 是否由触发器产生。 */
        readonly Trigger: boolean;
    };
    /** NodeCollisionStart 事件的参数快照。 */
    NodeCollisionStart: {
        /** 事件关联的节点。 */
        readonly Node: Node;
        /** 参与碰撞的刚体。 */
        readonly Body: RigidBody;
        /** 碰撞对方所属的节点。 */
        readonly OtherNode: Node;
        /** 碰撞对方的刚体。 */
        readonly OtherBody: RigidBody;
        /** 是否由触发器产生。 */
        readonly Trigger: boolean;
        /** 碰撞接触点数据（containing position (Vector3), normal (Vector3), distance (float), impulse (float) for each contact）。 */
        readonly Contacts: VectorBuffer;
    };
    /** NodeEnabledChanged 事件的参数快照。 */
    NodeEnabledChanged: {
        /** 触发事件的场景。 */
        readonly Scene: Scene;
        /** 事件关联的节点。 */
        readonly Node: Node;
    };
    /** NodeEndContact2D 事件的参数快照。 */
    NodeEndContact2D: {
        /** 参与碰撞的刚体。 */
        readonly Body: RigidBody2D;
        /** 碰撞对方所属的节点。 */
        readonly OtherNode: Node;
        /** 碰撞对方的刚体。 */
        readonly OtherBody: RigidBody2D;
        /** 碰撞接触点数据（containing position (Vector2), normal (Vector2), negative overlap distance (float). Normal is the same for all points.）。 */
        readonly Contacts: VectorBuffer;
        /** Shape。 */
        readonly Shape: CollisionShape2D;
        /** Other shape。 */
        readonly OtherShape: CollisionShape2D;
    };
    /** NodeNameChanged 事件的参数快照。 */
    NodeNameChanged: {
        /** 触发事件的场景。 */
        readonly Scene: Scene;
        /** 事件关联的节点。 */
        readonly Node: Node;
    };
    /** NodeRemoved 事件的参数快照。 */
    NodeRemoved: {
        /** 触发事件的场景。 */
        readonly Scene: Scene;
        /** Parent。 */
        readonly Parent: Node;
        /** 事件关联的节点。 */
        readonly Node: Node;
    };
    /** NodeTagAdded 事件的参数快照。 */
    NodeTagAdded: {
        /** 触发事件的场景。 */
        readonly Scene: Scene;
        /** 事件关联的节点。 */
        readonly Node: Node;
        /** Tag（tag）。 */
        readonly Tag: string;
    };
    /** NodeTagRemoved 事件的参数快照。 */
    NodeTagRemoved: {
        /** 触发事件的场景。 */
        readonly Scene: Scene;
        /** 事件关联的节点。 */
        readonly Node: Node;
        /** Tag（tag）。 */
        readonly Tag: string;
    };
    /** NodeUpdateContact2D 事件的参数快照。 */
    NodeUpdateContact2D: {
        /** 参与碰撞的刚体。 */
        readonly Body: RigidBody2D;
        /** 碰撞对方所属的节点。 */
        readonly OtherNode: Node;
        /** 碰撞对方的刚体。 */
        readonly OtherBody: RigidBody2D;
        /** 碰撞接触点数据（containing position (Vector2), normal (Vector2), negative overlap distance (float). Normal is the same for all points.）。 */
        readonly Contacts: VectorBuffer;
        /** Shape。 */
        readonly Shape: CollisionShape2D;
        /** Other shape。 */
        readonly OtherShape: CollisionShape2D;
        /** Enabled（in/out）。 */
        readonly Enabled: boolean;
    };
    /** OrientationChanged 事件的参数快照。 */
    OrientationChanged: {
        /** Orientation（SDL_DisplayOrientation）。 */
        readonly Orientation: number;
    };
    /** ParticleEffectFinished 事件的参数快照。 */
    ParticleEffectFinished: {
        /** 事件关联的节点。 */
        readonly Node: Node;
        /** Effect。 */
        readonly Effect: ParticleEffect;
    };
    /** ParticlesDuration 事件的参数快照。 */
    ParticlesDuration: {
        /** 事件关联的节点。 */
        readonly Node: Node;
        /** Effect。 */
        readonly Effect: ParticleEffect2D;
    };
    /** ParticlesEnd 事件的参数快照。 */
    ParticlesEnd: {
        /** 事件关联的节点。 */
        readonly Node: Node;
        /** Effect。 */
        readonly Effect: ParticleEffect2D;
    };
    /** PhysicsBeginContact2D 事件的参数快照。 */
    PhysicsBeginContact2D: {
        /** World。 */
        readonly World: PhysicsWorld2D;
        /** Body A。 */
        readonly BodyA: RigidBody2D;
        /** Body B。 */
        readonly BodyB: RigidBody2D;
        /** Node A。 */
        readonly NodeA: Node;
        /** Node B。 */
        readonly NodeB: Node;
        /** 碰撞接触点数据（containing position (Vector2), normal (Vector2), negative overlap distance (float). Normal is the same for all points.）。 */
        readonly Contacts: VectorBuffer;
        /** Shape A。 */
        readonly ShapeA: CollisionShape2D;
        /** Shape B。 */
        readonly ShapeB: CollisionShape2D;
    };
    /** PhysicsCollision 事件的参数快照。 */
    PhysicsCollision: {
        /** World。 */
        readonly World: PhysicsWorld;
        /** Node A。 */
        readonly NodeA: Node;
        /** Node B。 */
        readonly NodeB: Node;
        /** Body A。 */
        readonly BodyA: RigidBody;
        /** Body B。 */
        readonly BodyB: RigidBody;
        /** 是否由触发器产生。 */
        readonly Trigger: boolean;
        /** 碰撞接触点数据（containing position (Vector3), normal (Vector3), distance (float), impulse (float) for each contact）。 */
        readonly Contacts: VectorBuffer;
    };
    /** PhysicsCollisionEnd 事件的参数快照。 */
    PhysicsCollisionEnd: {
        /** World。 */
        readonly World: PhysicsWorld;
        /** Node A。 */
        readonly NodeA: Node;
        /** Node B。 */
        readonly NodeB: Node;
        /** Body A。 */
        readonly BodyA: RigidBody;
        /** Body B。 */
        readonly BodyB: RigidBody;
        /** 是否由触发器产生。 */
        readonly Trigger: boolean;
    };
    /** PhysicsCollisionStart 事件的参数快照。 */
    PhysicsCollisionStart: {
        /** World。 */
        readonly World: PhysicsWorld;
        /** Node A。 */
        readonly NodeA: Node;
        /** Node B。 */
        readonly NodeB: Node;
        /** Body A。 */
        readonly BodyA: RigidBody;
        /** Body B。 */
        readonly BodyB: RigidBody;
        /** 是否由触发器产生。 */
        readonly Trigger: boolean;
        /** 碰撞接触点数据（containing position (Vector3), normal (Vector3), distance (float), impulse (float) for each contact）。 */
        readonly Contacts: VectorBuffer;
    };
    /** PhysicsEndContact2D 事件的参数快照。 */
    PhysicsEndContact2D: {
        /** World。 */
        readonly World: PhysicsWorld2D;
        /** Body A。 */
        readonly BodyA: RigidBody2D;
        /** Body B。 */
        readonly BodyB: RigidBody2D;
        /** Node A。 */
        readonly NodeA: Node;
        /** Node B。 */
        readonly NodeB: Node;
        /** 碰撞接触点数据（containing position (Vector2), normal (Vector2), negative overlap distance (float). Normal is the same for all points.）。 */
        readonly Contacts: VectorBuffer;
        /** Shape A。 */
        readonly ShapeA: CollisionShape2D;
        /** Shape B。 */
        readonly ShapeB: CollisionShape2D;
    };
    /** PhysicsMotionStates 事件的参数快照。 */
    PhysicsMotionStates: {
        /** World。 */
        readonly World: PhysicsWorld;
        /** 本次更新的时间间隔，单位为秒。 */
        readonly TimeStep: number;
        /** Frame number。 */
        readonly FrameNumber: number;
    };
    /** PhysicsPostStep 事件的参数快照。 */
    PhysicsPostStep: {
        /** World。 */
        readonly World: PhysicsWorld;
        /** 本次更新的时间间隔，单位为秒。 */
        readonly TimeStep: number;
        /** Frame number。 */
        readonly FrameNumber: number;
    };
    /** PhysicsPreStep 事件的参数快照。 */
    PhysicsPreStep: {
        /** World。 */
        readonly World: PhysicsWorld;
        /** 本次更新的时间间隔，单位为秒。 */
        readonly TimeStep: number;
        /** Frame number。 */
        readonly FrameNumber: number;
    };
    /** PhysicsUpdateContact2D 事件的参数快照。 */
    PhysicsUpdateContact2D: {
        /** World。 */
        readonly World: PhysicsWorld2D;
        /** Body A。 */
        readonly BodyA: RigidBody2D;
        /** Body B。 */
        readonly BodyB: RigidBody2D;
        /** Node A。 */
        readonly NodeA: Node;
        /** Node B。 */
        readonly NodeB: Node;
        /** 碰撞接触点数据（containing position (Vector2), normal (Vector2), negative overlap distance (float). Normal is the same for all points.）。 */
        readonly Contacts: VectorBuffer;
        /** Shape A。 */
        readonly ShapeA: CollisionShape2D;
        /** Shape B。 */
        readonly ShapeB: CollisionShape2D;
        /** Enabled（in/out）。 */
        readonly Enabled: boolean;
    };
    /** PlayerSessionDisconnected 事件的参数快照。 */
    PlayerSessionDisconnected: {
        /** 关联的网络连接。 */
        readonly Connection: Connection;
        /** User id。 */
        readonly UserId: number;
        /** Reconnect timeout（seconds）。 */
        readonly ReconnectTimeout: number;
    };
    /** PlayerSessionJoined 事件的参数快照。 */
    PlayerSessionJoined: {
        /** 关联的网络连接（non-null）。 */
        readonly Connection: Connection;
        /** User id。 */
        readonly UserId: number;
    };
    /** PlayerSessionLeft 事件的参数快照。 */
    PlayerSessionLeft: {
        /** User id。 */
        readonly UserId: number;
        /** Reason。 */
        readonly Reason: string;
    };
    /** PlayerSessionReconnected 事件的参数快照。 */
    PlayerSessionReconnected: {
        /** 关联的网络连接（non-null）。 */
        readonly Connection: Connection;
        /** User id。 */
        readonly UserId: number;
    };
    /** Positioned 事件的参数快照。 */
    Positioned: {
        /** 关联的界面元素。 */
        readonly Element: UIElement;
        /** 横坐标。 */
        readonly X: number;
        /** 纵坐标。 */
        readonly Y: number;
    };
    /** PostPreRenderUI 事件时只传递事件名。 */
    PostPreRenderUI: never;
    /** PostRenderUI 事件时只传递事件名。 */
    PostRenderUI: never;
    /** PostRenderUpdate 事件的参数快照。 */
    PostRenderUpdate: {
        /** 本次更新的时间间隔，单位为秒。 */
        readonly TimeStep: number;
    };
    /** 每帧更新结束的参数快照。 */
    PostUpdate: {
        /** 本次更新的时间间隔，单位为秒。 */
        readonly TimeStep: number;
    };
    /** PreEndFrame 事件时只传递事件名。 */
    PreEndFrame: never;
    /** PreRenderUI 事件时只传递事件名。 */
    PreRenderUI: never;
    /** PreRenderUpdate 事件时只传递事件名。 */
    PreRenderUpdate: never;
    /** Pressed 事件的参数快照。 */
    Pressed: {
        /** 关联的界面元素。 */
        readonly Element: UIElement;
    };
    /** ProgressBarChanged 事件的参数快照。 */
    ProgressBarChanged: {
        /** 关联的界面元素。 */
        readonly Element: UIElement;
        /** 事件携带的值。 */
        readonly Value: number;
    };
    /** Released 事件的参数快照。 */
    Released: {
        /** 关联的界面元素。 */
        readonly Element: UIElement;
    };
    /** ReloadFailed 事件时只传递事件名。 */
    ReloadFailed: never;
    /** ReloadFinished 事件时只传递事件名。 */
    ReloadFinished: never;
    /** ReloadStarted 事件时只传递事件名。 */
    ReloadStarted: never;
    /** RemoteEventData 事件的参数快照。 */
    RemoteEventData: {
        /** 关联的网络连接。 */
        readonly Connection: Connection;
    };
    /** RenderPathEvent 事件的参数快照。 */
    RenderPathEvent: {
        /** 事件携带的名称。 */
        readonly Name: string;
        /** 触发事件的场景。 */
        readonly Scene: Scene;
        /** Render target。 */
        readonly RenderTarget: Texture2D;
    };
    /** RenderQualityApply 事件时只传递事件名。 */
    RenderQualityApply: never;
    /** RenderSurfaceUpdate 事件时只传递事件名。 */
    RenderSurfaceUpdate: never;
    /** RenderUpdate 事件的参数快照。 */
    RenderUpdate: {
        /** 本次更新的时间间隔，单位为秒。 */
        readonly TimeStep: number;
    };
    /** Resized 事件的参数快照。 */
    Resized: {
        /** 关联的界面元素。 */
        readonly Element: UIElement;
        /** 当前宽度。 */
        readonly Width: number;
        /** 当前高度。 */
        readonly Height: number;
        /** 水平方向的移动增量。 */
        readonly DX: number;
        /** 垂直方向的移动增量。 */
        readonly DY: number;
    };
    /** ResourceBackgroundLoaded 事件的参数快照。 */
    ResourceBackgroundLoaded: {
        /** Resource name。 */
        readonly ResourceName: string;
        /** Success。 */
        readonly Success: boolean;
        /** 关联的资源。 */
        readonly Resource: Resource;
    };
    /** ResourceNotFound 事件的参数快照。 */
    ResourceNotFound: {
        /** Resource name。 */
        readonly ResourceName: string;
    };
    /** RuntimeDebuggerSelectionChanged 事件的参数快照。 */
    RuntimeDebuggerSelectionChanged: {
        /** 事件关联的节点（Selected, can be null）。 */
        readonly Node: Node;
        /** 事件关联的组件（Selected, can be null）。 */
        readonly Component: Component;
    };
    /** SDLRawInput 事件的参数快照。 */
    SDLRawInput: {
        /** SDL event。 */
        readonly SDLEvent: SDL_Event;
        /** Consumed。 */
        readonly Consumed: boolean;
    };
    /** SceneDrawableUpdateFinished 事件的参数快照。 */
    SceneDrawableUpdateFinished: {
        /** 触发事件的场景。 */
        readonly Scene: Scene;
        /** 本次更新的时间间隔，单位为秒。 */
        readonly TimeStep: number;
    };
    /** SceneLoadFinished 事件的参数快照。 */
    SceneLoadFinished: {
        /** 触发事件的场景。 */
        readonly Scene: Scene;
    };
    /** ScenePostUpdate 事件的参数快照。 */
    ScenePostUpdate: {
        /** 触发事件的场景。 */
        readonly Scene: Scene;
        /** 本次更新的时间间隔，单位为秒。 */
        readonly TimeStep: number;
    };
    /** SceneSubsystemUpdate 事件的参数快照。 */
    SceneSubsystemUpdate: {
        /** 触发事件的场景。 */
        readonly Scene: Scene;
        /** 本次更新的时间间隔，单位为秒。 */
        readonly TimeStep: number;
    };
    /** SceneUpdate 事件的参数快照。 */
    SceneUpdate: {
        /** 触发事件的场景。 */
        readonly Scene: Scene;
        /** 本次更新的时间间隔，单位为秒。 */
        readonly TimeStep: number;
    };
    /** ScreenMode 事件的参数快照。 */
    ScreenMode: {
        /** 当前宽度。 */
        readonly Width: number;
        /** 当前高度。 */
        readonly Height: number;
        /** Fullscreen。 */
        readonly Fullscreen: boolean;
        /** Borderless。 */
        readonly Borderless: boolean;
        /** Resizable。 */
        readonly Resizable: boolean;
        /** High DPI。 */
        readonly HighDPI: boolean;
        /** Monitor。 */
        readonly Monitor: number;
        /** Refresh rate。 */
        readonly RefreshRate: number;
    };
    /** ScrollBarChanged 事件的参数快照。 */
    ScrollBarChanged: {
        /** 关联的界面元素。 */
        readonly Element: UIElement;
        /** 事件携带的值。 */
        readonly Value: number;
    };
    /** SelectionChanged 事件的参数快照。 */
    SelectionChanged: {
        /** 关联的界面元素。 */
        readonly Element: UIElement;
    };
    /** ServerConnected 事件时只传递事件名。 */
    ServerConnected: never;
    /** ServerDisconnected 事件时只传递事件名。 */
    ServerDisconnected: never;
    /** ShaderCompile 事件的参数快照。 */
    ShaderCompile: {
        /** 事件携带的名称。 */
        readonly Name: string;
        /** Short name。 */
        readonly ShortName: string;
        /** Status。 */
        readonly Status: number;
    };
    /** ShaderUncompress 事件的参数快照。 */
    ShaderUncompress: {
        /** 事件携带的名称。 */
        readonly Name: string;
    };
    /** SliderChanged 事件的参数快照。 */
    SliderChanged: {
        /** 关联的界面元素。 */
        readonly Element: UIElement;
        /** 事件携带的值。 */
        readonly Value: number;
    };
    /** SliderPaged 事件的参数快照。 */
    SliderPaged: {
        /** 关联的界面元素。 */
        readonly Element: UIElement;
        /** Offset。 */
        readonly Offset: number;
        /** Pressed。 */
        readonly Pressed: boolean;
    };
    /** SoundFinished 事件的参数快照。 */
    SoundFinished: {
        /** 事件关联的节点。 */
        readonly Node: Node;
        /** 事件关联的 SoundSource。 */
        readonly SoundSource: SoundSource;
        /** 事件关联的 Sound。 */
        readonly Sound: Sound;
    };
    /** TargetPositionChanged 事件时只传递事件名。 */
    TargetPositionChanged: never;
    /** TargetRotationChanged 事件时只传递事件名。 */
    TargetRotationChanged: never;
    /** TemporaryChanged 事件的参数快照。 */
    TemporaryChanged: {
        /** 事件关联的 Serializable。 */
        readonly Serializable: Serializable;
    };
    /** TerrainCreated 事件的参数快照。 */
    TerrainCreated: {
        /** 事件关联的节点。 */
        readonly Node: Node;
    };
    /** TextChanged 事件的参数快照。 */
    TextChanged: {
        /** 关联的界面元素。 */
        readonly Element: UIElement;
        /** 事件携带的文本。 */
        readonly Text: string;
    };
    /** TextEditing 事件的参数快照。 */
    TextEditing: {
        /** Composition。 */
        readonly Composition: string;
        /** Cursor。 */
        readonly Cursor: number;
        /** Selection length。 */
        readonly SelectionLength: number;
    };
    /** TextEntry 事件的参数快照。 */
    TextEntry: {
        /** 关联的界面元素。 */
        readonly Element: UIElement;
        /** 事件携带的文本（in/out）。 */
        readonly Text: string;
    };
    /** TextFinished 事件的参数快照。 */
    TextFinished: {
        /** 关联的界面元素。 */
        readonly Element: UIElement;
        /** 事件携带的文本。 */
        readonly Text: string;
        /** 事件携带的值。 */
        readonly Value: number;
    };
    /** TextInput 事件的参数快照。 */
    TextInput: {
        /** 事件携带的文本。 */
        readonly Text: string;
    };
    /** TextureFroamtWarn 事件时只传递事件名。 */
    TextureFroamtWarn: never;
    /** Toggled 事件的参数快照。 */
    Toggled: {
        /** 关联的界面元素。 */
        readonly Element: UIElement;
        /** State。 */
        readonly State: boolean;
    };
    /** Touch 事件的参数快照。 */
    Touch: {
        /** 关联的界面元素。 */
        readonly Element: UIElement;
        /** 横坐标。 */
        readonly X: number;
        /** 纵坐标。 */
        readonly Y: number;
    };
    /** TouchBegin 事件的参数快照。 */
    TouchBegin: {
        /** 触摸点编号。 */
        readonly TouchID: number;
        /** 横坐标。 */
        readonly X: number;
        /** 纵坐标。 */
        readonly Y: number;
        /** 触摸压力。 */
        readonly Pressure: number;
    };
    /** TouchEnd 事件的参数快照。 */
    TouchEnd: {
        /** 触摸点编号。 */
        readonly TouchID: number;
        /** 横坐标。 */
        readonly X: number;
        /** 纵坐标。 */
        readonly Y: number;
        /** Canceled。 */
        readonly Canceled: boolean;
    };
    /** TouchMove 事件的参数快照。 */
    TouchMove: {
        /** 触摸点编号。 */
        readonly TouchID: number;
        /** 横坐标。 */
        readonly X: number;
        /** 纵坐标。 */
        readonly Y: number;
        /** 水平方向的移动增量。 */
        readonly DX: number;
        /** 垂直方向的移动增量。 */
        readonly DY: number;
        /** 触摸压力。 */
        readonly Pressure: number;
    };
    /** TransportConnectFailed 事件的参数快照。 */
    TransportConnectFailed: {
        /** Address（remote address）。 */
        readonly Address: string;
        /** Port（remote port）。 */
        readonly Port: number;
        /** Protocol（protocol name）。 */
        readonly Protocol: string;
        /** Error（error message）。 */
        readonly Error: string;
    };
    /** TransportConnected 事件的参数快照。 */
    TransportConnected: {
        /** Address（remote address）。 */
        readonly Address: string;
        /** Port（remote port）。 */
        readonly Port: number;
        /** Protocol（protocol name (udp/ws/kcp)）。 */
        readonly Protocol: string;
    };
    /** TransportData 事件的参数快照。 */
    TransportData: {
        /** Address（remote address）。 */
        readonly Address: string;
        /** Port（remote port）。 */
        readonly Port: number;
        /** Protocol（protocol name）。 */
        readonly Protocol: string;
        /** 事件附加数据（raw data）。 */
        readonly Data: VectorBuffer;
    };
    /** TransportDisconnected 事件的参数快照。 */
    TransportDisconnected: {
        /** Address（remote address）。 */
        readonly Address: string;
        /** Port（remote port）。 */
        readonly Port: number;
        /** Protocol（protocol name）。 */
        readonly Protocol: string;
        /** Reason（disconnect reason）。 */
        readonly Reason: string;
    };
    /** UIDropFile 事件的参数快照。 */
    UIDropFile: {
        /** 涉及的文件名。 */
        readonly FileName: string;
        /** 关联的界面元素。 */
        readonly Element: UIElement;
        /** 横坐标。 */
        readonly X: number;
        /** 纵坐标。 */
        readonly Y: number;
        /** Element X（only if element is non-null）。 */
        readonly ElementX: number;
        /** Element Y（only if element is non-null）。 */
        readonly ElementY: number;
    };
    /** UIMouseClick 事件的参数快照。 */
    UIMouseClick: {
        /** 关联的界面元素。 */
        readonly Element: UIElement;
        /** 横坐标。 */
        readonly X: number;
        /** 纵坐标。 */
        readonly Y: number;
        /** 触发事件的按钮编号。 */
        readonly Button: number;
        /** 当前按住的鼠标按钮位掩码。 */
        readonly Buttons: number;
        /** 当前修饰键的位掩码。 */
        readonly Qualifiers: number;
    };
    /** UIMouseClickEnd 事件的参数快照。 */
    UIMouseClickEnd: {
        /** 关联的界面元素。 */
        readonly Element: UIElement;
        /** Begin element。 */
        readonly BeginElement: UIElement;
        /** 横坐标。 */
        readonly X: number;
        /** 纵坐标。 */
        readonly Y: number;
        /** 触发事件的按钮编号。 */
        readonly Button: number;
        /** 当前按住的鼠标按钮位掩码。 */
        readonly Buttons: number;
        /** 当前修饰键的位掩码。 */
        readonly Qualifiers: number;
    };
    /** UIMouseClickReplay 事件的参数快照。 */
    UIMouseClickReplay: {
        /** Control（Control id）。 */
        readonly Control: string;
        /** 横坐标。 */
        readonly X: number;
        /** 纵坐标。 */
        readonly Y: number;
        /** 触发事件的按钮编号。 */
        readonly Button: number;
        /** 当前按住的鼠标按钮位掩码。 */
        readonly Buttons: number;
        /** 当前修饰键的位掩码。 */
        readonly Qualifiers: number;
    };
    /** UIMouseClickReplayPlay 事件的参数快照。 */
    UIMouseClickReplayPlay: {
        /** Control（Control id）。 */
        readonly Control: string;
        /** 横坐标。 */
        readonly X: number;
        /** 纵坐标。 */
        readonly Y: number;
        /** 触发事件的按钮编号。 */
        readonly Button: number;
        /** 当前按住的鼠标按钮位掩码。 */
        readonly Buttons: number;
        /** 当前修饰键的位掩码。 */
        readonly Qualifiers: number;
    };
    /** UIMouseClicked 事件的参数快照。 */
    UIMouseClicked: {
        /** 关联的界面元素。 */
        readonly Element: UIElement;
        /** Begin element。 */
        readonly BeginElement: UIElement;
        /** 横坐标。 */
        readonly X: number;
        /** 纵坐标。 */
        readonly Y: number;
        /** 触发事件的按钮编号。 */
        readonly Button: number;
        /** 当前按住的鼠标按钮位掩码。 */
        readonly Buttons: number;
        /** 当前修饰键的位掩码。 */
        readonly Qualifiers: number;
    };
    /** UIMouseDoubleClick 事件的参数快照。 */
    UIMouseDoubleClick: {
        /** 关联的界面元素。 */
        readonly Element: UIElement;
        /** 横坐标。 */
        readonly X: number;
        /** 纵坐标。 */
        readonly Y: number;
        /** X begin。 */
        readonly XBegin: number;
        /** Y begin。 */
        readonly YBegin: number;
        /** 触发事件的按钮编号。 */
        readonly Button: number;
        /** 当前按住的鼠标按钮位掩码。 */
        readonly Buttons: number;
        /** 当前修饰键的位掩码。 */
        readonly Qualifiers: number;
    };
    /** UIMouseEnter 事件的参数快照。 */
    UIMouseEnter: {
        /** 关联的界面元素。 */
        readonly Element: UIElement;
    };
    /** UIMouseLeave 事件的参数快照。 */
    UIMouseLeave: {
        /** 关联的界面元素。 */
        readonly Element: UIElement;
    };
    /** UIMouseRealClick 事件的参数快照。 */
    UIMouseRealClick: {
        /** 关联的界面元素。 */
        readonly Element: UIElement;
        /** 横坐标。 */
        readonly X: number;
        /** 纵坐标。 */
        readonly Y: number;
        /** 触发事件的按钮编号。 */
        readonly Button: number;
        /** 当前按住的鼠标按钮位掩码。 */
        readonly Buttons: number;
        /** 当前修饰键的位掩码。 */
        readonly Qualifiers: number;
    };
    /** UnhandledKey 事件的参数快照。 */
    UnhandledKey: {
        /** 关联的界面元素。 */
        readonly Element: UIElement;
        /** 按键的逻辑键码，可与 KEY_* 常量比较。 */
        readonly Key: number;
        /** 当前按住的鼠标按钮位掩码。 */
        readonly Buttons: number;
        /** 当前修饰键的位掩码。 */
        readonly Qualifiers: number;
    };
    /** UnknownResourceType 事件的参数快照。 */
    UnknownResourceType: {
        /** Resource type。 */
        readonly ResourceType: StringHash;
    };
    /** 每帧更新时提供的参数快照，TimeStep 是以秒计的帧间隔。 */
    Update: {
        /** 本次更新的时间间隔，单位为秒。 */
        readonly TimeStep: number;
    };
    /** UpdateSmoothing 事件的参数快照。 */
    UpdateSmoothing: {
        /** Constant。 */
        readonly Constant: number;
        /** Squared snap threshold。 */
        readonly SquaredSnapThreshold: number;
    };
    /** UserStat 事件的参数快照。 */
    UserStat: {
        /** Type（stat type (e.g. "DownloadError")）。 */
        readonly Type: string;
        /** Arg（stat argument (free-form)）。 */
        readonly Arg: string;
    };
    /** ViewBakeShadowMap 事件时只传递事件名。 */
    ViewBakeShadowMap: never;
    /** ViewBuffersReady 事件的参数快照。 */
    ViewBuffersReady: {
        /** 事件关联的 View。 */
        readonly View: View;
        /** 事件关联的 Texture。 */
        readonly Texture: Texture;
        /** Surface。 */
        readonly Surface: RenderSurface;
        /** 触发事件的场景。 */
        readonly Scene: Scene;
        /** 当前渲染相机。 */
        readonly Camera: Camera;
    };
    /** ViewChanged 事件的参数快照。 */
    ViewChanged: {
        /** 关联的界面元素。 */
        readonly Element: UIElement;
        /** 横坐标。 */
        readonly X: number;
        /** 纵坐标。 */
        readonly Y: number;
    };
    /** ViewGlobalShaderParameters 事件的参数快照。 */
    ViewGlobalShaderParameters: {
        /** 事件关联的 View。 */
        readonly View: View;
        /** 事件关联的 Texture。 */
        readonly Texture: Texture;
        /** Surface。 */
        readonly Surface: RenderSurface;
        /** 触发事件的场景。 */
        readonly Scene: Scene;
        /** 当前渲染相机。 */
        readonly Camera: Camera;
    };
    /** VisibleChanged 事件的参数快照。 */
    VisibleChanged: {
        /** 关联的界面元素。 */
        readonly Element: UIElement;
        /** Visible。 */
        readonly Visible: boolean;
    };
    /** VoxelAssemblyMemberDetached 事件的参数快照。 */
    VoxelAssemblyMemberDetached: {
        /** Assembly。 */
        readonly Assembly: VoxelAssembly;
        /** Volume（detached）。 */
        readonly Volume: VoxelVolume;
        /** Force（last member reaction force）。 */
        readonly Force: Vector3;
        /** Torque（last member reaction torque）。 */
        readonly Torque: Vector3;
        /** Break factor。 */
        readonly BreakFactor: number;
        /** Reason（Manual or StressBreak）。 */
        readonly Reason: Variant;
    };
    /** VoxelAssemblyRootChanged 事件的参数快照。 */
    VoxelAssemblyRootChanged: {
        /** Assembly。 */
        readonly Assembly: VoxelAssembly;
        /** Old root。 */
        readonly OldRoot: VoxelVolume;
        /** New root。 */
        readonly NewRoot: VoxelVolume;
    };
    /** VoxelContact 事件的参数快照。 */
    VoxelContact: {
        /** Volume A（or null (test body)）。 */
        readonly VolumeA: VoxelVolume;
        /** Volume B（or null）。 */
        readonly VolumeB: VoxelVolume;
        /** 事件发生的位置（world-space contact point）。 */
        readonly Position: Vector3;
        /** Velocity（closing speed along the contact normal）。 */
        readonly Velocity: number;
    };
    /** VoxelContentReady 事件的参数快照。 */
    VoxelContentReady: {
        /** Volume。 */
        readonly Volume: VoxelVolume;
        /** Collision ready。 */
        readonly CollisionReady: boolean;
    };
    /** VoxelDamaged 事件的参数快照。 */
    VoxelDamaged: {
        /** Volume。 */
        readonly Volume: VoxelVolume;
        /** 事件发生的位置（world-space damage centre）。 */
        readonly Position: Vector3;
        /** Radius（nominal damage radius）。 */
        readonly Radius: number;
        /** Removed（voxels destroyed）。 */
        readonly Removed: number;
        /** Material（dominant removed palette index）。 */
        readonly Material: number;
    };
    /** VoxelFragmentFrozen 事件的参数快照。 */
    VoxelFragmentFrozen: {
        /** Volume。 */
        readonly Volume: VoxelVolume;
        /** 事件发生的位置（world position of its node）。 */
        readonly Position: Vector3;
    };
    /** VoxelInitialSyncFinished 事件的参数快照。 */
    VoxelInitialSyncFinished: {
        /** World。 */
        readonly World: VoxelPhysicsWorld;
    };
    /** VoxelSevered 事件的参数快照。 */
    VoxelSevered: {
        /** Volume（the parent）。 */
        readonly Volume: VoxelVolume;
        /** Fragment（the severed piece）。 */
        readonly Fragment: VoxelVolume;
        /** Voxels（voxels in the piece）。 */
        readonly Voxels: number;
        /** Anchored（true = stayed standing as static）。 */
        readonly Anchored: boolean;
    };
    /** VoxelSyncFailed 事件的参数快照。 */
    VoxelSyncFailed: {
        /** Reason。 */
        readonly Reason: string;
    };
    /** WindowClosed 事件时只传递事件名。 */
    WindowClosed: never;
    /** WindowPos 事件的参数快照。 */
    WindowPos: {
        /** 横坐标。 */
        readonly X: number;
        /** 纵坐标。 */
        readonly Y: number;
    };
    /** WorldPartitionReady 事件的参数快照。 */
    WorldPartitionReady: {
        /** 事件关联的组件。 */
        readonly Component: WorldPartitionComponent;
    };
}
/** 接收事件名和对应的值快照。无负载事件省略第二个参数。 */
type EventCallback<K extends keyof EventData> = (this: void, event: K, ...payload: EventData[K] extends never ? [] : [data: EventData[K]]) => void;
/**
 * 按事件名订阅，回调接收该事件的值快照。无负载事件只传事件名。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare function SubscribeToEvent<K extends keyof EventData>(...args: [eventName: K, callback: EventCallback<K>, sender?: Node]): void;
/** 按事件名订阅，回调接收该事件的值快照。无负载事件只传事件名。 */
export declare function SubscribeToEvent<K extends keyof EventData>(...args: [eventName: K, callback: EventCallback<K>, sender: Scene]): void;
/** 按事件名订阅，回调接收该事件的值快照。无负载事件只传事件名。 */
export declare function SubscribeToEvent<K extends keyof EventData>(...args: [eventName: K, callback: EventCallback<K>, sender: Component]): void;
/** 按事件名订阅，回调接收该事件的值快照。无负载事件只传事件名。 */
export declare function SubscribeToEvent<K extends keyof EventData>(...args: [eventName: K, callback: EventCallback<K>, sender: UIElement]): void;
/** 取消指定事件的订阅，可按发送者限定范围。 */
export declare function UnsubscribeFromEvent(...args: [eventName: string, sender?: Node]): void;
/** 取消指定事件的订阅，可按发送者限定范围。 */
export declare function UnsubscribeFromEvent(...args: [eventName: string, sender: Scene]): void;
/** 取消指定事件的订阅，可按发送者限定范围。 */
export declare function UnsubscribeFromEvent(...args: [eventName: string, sender: Component]): void;
/** 取消指定事件的订阅，可按发送者限定范围。 */
export declare function UnsubscribeFromEvent(...args: [eventName: string, sender: UIElement]): void;
/** 检查是否已订阅指定事件，可按发送者限定范围。 */
export declare function HasSubscribedToEvent(...args: [eventName: string, sender?: Node]): boolean;
/** 检查是否已订阅指定事件，可按发送者限定范围。 */
export declare function HasSubscribedToEvent(...args: [eventName: string, sender: Scene]): boolean;
/** 检查是否已订阅指定事件，可按发送者限定范围。 */
export declare function HasSubscribedToEvent(...args: [eventName: string, sender: Component]): boolean;
/** 检查是否已订阅指定事件，可按发送者限定范围。 */
export declare function HasSubscribedToEvent(...args: [eventName: string, sender: UIElement]): boolean;
/** 取消来自指定发送者的所有事件订阅。 */
export declare function UnsubscribeFromEvents(...args: [sender: Node]): void;
/** 取消来自指定发送者的所有事件订阅。 */
export declare function UnsubscribeFromEvents(...args: [sender: Scene]): void;
/** 取消来自指定发送者的所有事件订阅。 */
export declare function UnsubscribeFromEvents(...args: [sender: Component]): void;
/** 取消来自指定发送者的所有事件订阅。 */
export declare function UnsubscribeFromEvents(...args: [sender: UIElement]): void;
/** 发送具名事件，可附带 VariantMap 参数。 */
export declare function SendEvent(eventName: string, data?: VariantMap): void;
/**
 * 支持按 Float 类型读取的事件字段。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class VariantWithFloat {
    private readonly native;
    private constructor();
    /** Return VariantWithFloat float. */
    GetFloat(): number;
    /** Return VariantWithFloat double. */
    GetDouble(): number;
}
/**
 * 支持按 String 类型读取的事件字段。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class VariantWithString {
    private readonly native;
    private constructor();
    /** Return VariantWithString string. */
    GetString(): string;
}
/**
 * 支持按 Bool 类型读取的事件字段。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class VariantWithBool {
    private readonly native;
    private constructor();
    /** Return VariantWithBool bool. */
    GetBool(): boolean;
}
/**
 * 支持按 StringHash 类型读取的事件字段。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class VariantWithStringHash {
    private readonly native;
    private constructor();
    /** Return VariantWithStringHash string hash. */
    GetStringHash(): StringHash;
}
/**
 * 支持按 Int 类型读取的事件字段。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class VariantWithInt {
    private readonly native;
    private constructor();
    /** Return VariantWithInt int. */
    GetInt(): number;
    /** Return VariantWithInt U int. */
    GetUInt(): number;
}
/**
 * 支持按 Vector3 类型读取的事件字段。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class VariantWithVector3 {
    private readonly native;
    private constructor();
    /** Return VariantWithVector3 vector3. */
    GetVector3(): Vector3;
}
/**
 * 支持按 VariantVector 类型读取的事件字段。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class VariantWithVariantVector {
    private readonly native;
    private constructor();
    /** Return VariantWithVariantVector variant vector. */
    GetVariantVector(): ReadonlyArray<Variant>;
}
/**
 * 支持按 StringVector 类型读取的事件字段。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class VariantWithStringVector {
    private readonly native;
    private constructor();
    /** Return VariantWithStringVector string vector. */
    GetStringVector(): ReadonlyArray<string>;
}
/**
 * 支持按 Int64 类型读取的事件字段。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class VariantWithInt64 {
    private readonly native;
    private constructor();
    /** Return VariantWithInt64 int64. */
    GetInt64(): number;
    /** Return VariantWithInt64 U int64. */
    GetUInt64(): number;
}
/**
 * 支持按 IntVector2 类型读取的事件字段。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class VariantWithIntVector2 {
    private readonly native;
    private constructor();
    /** Return VariantWithIntVector2 integer vector2. */
    GetIntVector2(): IntVector2;
}
/**
 * 支持按 VariantMap 类型读取的事件字段。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class VariantWithVariantMap {
    private readonly native;
    private constructor();
    /** Return VariantWithVariantMap variant map. */
    GetVariantMap(): Option<VariantMap>;
}
/**
 * 支持按 Buffer 类型读取的事件字段。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class VariantWithBuffer {
    private readonly native;
    private constructor();
    /** Return VariantWithBuffer buffer. */
    GetBuffer(): VectorBuffer;
}
/**
 * 支持按 Ptr 类型读取的事件字段。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class VariantWithPtr {
    private constructor();
}
/** 通过 GetPtr 取得事件携带的具体对象。 */
export interface EventPointer<T> {
    /** 返回该字段引用的引擎对象。 */
    GetPtr(): T;
}
/** 按事件名索引的原始事件字段，可在回调中按需读取。 */
export interface EventFields {
    /** AnimationAllStoppingEvent 事件的字段读取接口。 */
    AnimationAllStoppingEvent: {
        /** 当前动画状态。 */
        readonly Node: AnimationState;
    };
    /** AnimationControllerPostUpdate 事件的字段读取接口。 */
    AnimationControllerPostUpdate: {
        /** 事件关联的节点，通过 GetPtr() 读取。 */
        readonly Node: EventPointer<Node>;
        /** 本次更新的时间间隔，单位为秒，通过 GetFloat() 读取。 */
        readonly TimeStep: VariantWithFloat;
    };
    /** AnimationControllerPreUpdate 事件的字段读取接口。 */
    AnimationControllerPreUpdate: {
        /** 事件关联的节点，通过 GetPtr() 读取。 */
        readonly Node: EventPointer<Node>;
        /** 本次更新的时间间隔，单位为秒，通过 GetFloat() 读取。 */
        readonly TimeStep: VariantWithFloat;
    };
    /** AnimationFinished 事件的字段读取接口。 */
    AnimationFinished: {
        /** 事件关联的节点，通过 GetPtr() 读取。 */
        readonly Node: EventPointer<Node>;
        /** 关联的动画，通过 GetPtr() 读取。 */
        readonly Animation: EventPointer<Animation>;
        /** 事件携带的名称，通过 GetString() 读取。 */
        readonly Name: VariantWithString;
        /** Looped，通过 GetBool() 读取。 */
        readonly Looped: VariantWithBool;
    };
    /** AnimationFinishedEventEx 事件的字段读取接口。 */
    AnimationFinishedEventEx: {
        /** 事件关联的节点，通过 GetPtr() 读取。 */
        readonly Node: EventPointer<Node>;
        /** State。 */
        readonly State: AnimationState;
        /** Handle hash，通过 GetStringHash() 读取。 */
        readonly HandleHash: VariantWithStringHash;
        /** Name hash，通过 GetStringHash() 读取。 */
        readonly NameHash: VariantWithStringHash;
        /** Completed，通过 GetBool() 读取。 */
        readonly Completed: VariantWithBool;
        /** 关联的动画，通过 GetPtr() 读取。 */
        readonly Animation: EventPointer<Animation>;
        /** 事件携带的名称，通过 GetString() 读取。 */
        readonly Name: VariantWithString;
        /** Looped，通过 GetBool() 读取。 */
        readonly Looped: VariantWithBool;
    };
    /** AnimationSuppressedEvent 事件的字段读取接口。 */
    AnimationSuppressedEvent: {
        /** 事件关联的节点，通过 GetPtr() 读取。 */
        readonly Node: EventPointer<Node>;
        /** Handle hash，通过 GetStringHash() 读取。 */
        readonly HandleHash: VariantWithStringHash;
        /** Name hash，通过 GetStringHash() 读取。 */
        readonly NameHash: VariantWithStringHash;
        /** Occluded，通过 GetBool() 读取。 */
        readonly Occluded: VariantWithBool;
    };
    /** AnimationTrigger 事件的字段读取接口。 */
    AnimationTrigger: {
        /** 事件关联的节点，通过 GetPtr() 读取。 */
        readonly Node: EventPointer<Node>;
        /** 关联的动画，通过 GetPtr() 读取。 */
        readonly Animation: EventPointer<Animation>;
        /** 事件携带的名称，通过 GetString() 读取。 */
        readonly Name: VariantWithString;
        /** Time，通过 GetFloat() 读取。 */
        readonly Time: VariantWithFloat;
        /** 事件附加数据（user-defined animation trigger payload）。 */
        readonly Data: Variant;
    };
    /** AnimationUpdate 事件的字段读取接口。 */
    AnimationUpdate: {
        /** 触发事件的场景，通过 GetPtr() 读取。 */
        readonly Scene: EventPointer<Scene>;
        /** 本次更新的时间间隔，单位为秒，通过 GetFloat() 读取。 */
        readonly TimeStep: VariantWithFloat;
    };
    /** AsyncExecFinished 事件的字段读取接口。 */
    AsyncExecFinished: {
        /** Request ID，通过 GetInt() 读取。 */
        readonly RequestID: VariantWithInt;
        /** Exit code，通过 GetInt() 读取。 */
        readonly ExitCode: VariantWithInt;
    };
    /** AsyncLoadFinished 事件的字段读取接口。 */
    AsyncLoadFinished: {
        /** 触发事件的场景，通过 GetPtr() 读取。 */
        readonly Scene: EventPointer<Scene>;
    };
    /** AsyncLoadProgress 事件的字段读取接口。 */
    AsyncLoadProgress: {
        /** 触发事件的场景，通过 GetPtr() 读取。 */
        readonly Scene: EventPointer<Scene>;
        /** Progress，通过 GetFloat() 读取。 */
        readonly Progress: VariantWithFloat;
        /** Loaded nodes，通过 GetInt() 读取。 */
        readonly LoadedNodes: VariantWithInt;
        /** Total nodes，通过 GetInt() 读取。 */
        readonly TotalNodes: VariantWithInt;
        /** Loaded resources，通过 GetInt() 读取。 */
        readonly LoadedResources: VariantWithInt;
        /** Total resources，通过 GetInt() 读取。 */
        readonly TotalResources: VariantWithInt;
    };
    /** AttributeAnimationAdded 事件的字段读取接口。 */
    AttributeAnimationAdded: {
        /** Object animation，通过 GetPtr() 读取。 */
        readonly ObjectAnimation: EventPointer<ObjectAnimation>;
        /** Attribute animation name，通过 GetString() 读取。 */
        readonly AttributeAnimationName: VariantWithString;
    };
    /** AttributeAnimationRemoved 事件的字段读取接口。 */
    AttributeAnimationRemoved: {
        /** Object animation，通过 GetPtr() 读取。 */
        readonly ObjectAnimation: EventPointer<ObjectAnimation>;
        /** Attribute animation name，通过 GetString() 读取。 */
        readonly AttributeAnimationName: VariantWithString;
    };
    /** AttributeAnimationUpdate 事件的字段读取接口。 */
    AttributeAnimationUpdate: {
        /** 触发事件的场景，通过 GetPtr() 读取。 */
        readonly Scene: EventPointer<Scene>;
        /** 本次更新的时间间隔，单位为秒，通过 GetFloat() 读取。 */
        readonly TimeStep: VariantWithFloat;
    };
    /** BeforeBeginFrame 事件的字段读取接口。 */
    BeforeBeginFrame: {
        /** Frame number，通过 GetInt() 读取。 */
        readonly FrameNumber: VariantWithInt;
        /** 本次更新的时间间隔，单位为秒，通过 GetFloat() 读取。 */
        readonly TimeStep: VariantWithFloat;
    };
    /** BeginFrame 事件的字段读取接口。 */
    BeginFrame: {
        /** Frame number，通过 GetInt() 读取。 */
        readonly FrameNumber: VariantWithInt;
        /** 本次更新的时间间隔，单位为秒，通过 GetFloat() 读取。 */
        readonly TimeStep: VariantWithFloat;
    };
    /** BeginReplayFrame 事件的字段读取接口。 */
    BeginReplayFrame: {
        /** Frame number，通过 GetInt() 读取。 */
        readonly FrameNumber: VariantWithInt;
        /** 本次更新的时间间隔，单位为秒，通过 GetFloat() 读取。 */
        readonly TimeStep: VariantWithFloat;
    };
    /** BeginViewRender 事件的字段读取接口。 */
    BeginViewRender: {
        /** 事件关联的 View。 */
        readonly View: View;
        /** Texture，通过 GetPtr() 读取。 */
        readonly Texture: EventPointer<Texture>;
        /** Surface。 */
        readonly Surface: RenderSurface;
        /** 触发事件的场景，通过 GetPtr() 读取。 */
        readonly Scene: EventPointer<Scene>;
        /** 当前渲染相机，通过 GetPtr() 读取。 */
        readonly Camera: EventPointer<Camera>;
    };
    /** BeginViewUpdate 事件的字段读取接口。 */
    BeginViewUpdate: {
        /** 事件关联的 View。 */
        readonly View: View;
        /** Texture，通过 GetPtr() 读取。 */
        readonly Texture: EventPointer<Texture>;
        /** Surface。 */
        readonly Surface: RenderSurface;
        /** 触发事件的场景，通过 GetPtr() 读取。 */
        readonly Scene: EventPointer<Scene>;
        /** 当前渲染相机，通过 GetPtr() 读取。 */
        readonly Camera: EventPointer<Camera>;
    };
    /** BoneHierarchyCreated 事件的字段读取接口。 */
    BoneHierarchyCreated: {
        /** 事件关联的节点，通过 GetPtr() 读取。 */
        readonly Node: EventPointer<Node>;
    };
    /** Click 事件的字段读取接口。 */
    Click: {
        /** 关联的界面元素，通过 GetPtr() 读取。 */
        readonly Element: EventPointer<UIElement>;
        /** 横坐标，通过 GetInt() 读取。 */
        readonly X: VariantWithInt;
        /** 纵坐标，通过 GetInt() 读取。 */
        readonly Y: VariantWithInt;
        /** 触发事件的按钮编号，通过 GetInt() 读取。 */
        readonly Button: VariantWithInt;
        /** 当前按住的鼠标按钮位掩码，通过 GetInt() 读取。 */
        readonly Buttons: VariantWithInt;
        /** 当前修饰键的位掩码，通过 GetInt() 读取。 */
        readonly Qualifiers: VariantWithInt;
    };
    /** ClickEnd 事件的字段读取接口。 */
    ClickEnd: {
        /** 关联的界面元素，通过 GetPtr() 读取。 */
        readonly Element: EventPointer<UIElement>;
        /** Begin element，通过 GetPtr() 读取。 */
        readonly BeginElement: EventPointer<UIElement>;
        /** 横坐标，通过 GetInt() 读取。 */
        readonly X: VariantWithInt;
        /** 纵坐标，通过 GetInt() 读取。 */
        readonly Y: VariantWithInt;
        /** 触发事件的按钮编号，通过 GetInt() 读取。 */
        readonly Button: VariantWithInt;
        /** 当前按住的鼠标按钮位掩码，通过 GetInt() 读取。 */
        readonly Buttons: VariantWithInt;
        /** 当前修饰键的位掩码，通过 GetInt() 读取。 */
        readonly Qualifiers: VariantWithInt;
    };
    /** ClientConnected 事件的字段读取接口。 */
    ClientConnected: {
        /** 关联的网络连接，通过 GetPtr() 读取。 */
        readonly Connection: EventPointer<Connection>;
    };
    /** ClientDisconnected 事件的字段读取接口。 */
    ClientDisconnected: {
        /** 关联的网络连接，通过 GetPtr() 读取。 */
        readonly Connection: EventPointer<Connection>;
    };
    /** ClientIdentity 事件的字段读取接口。 */
    ClientIdentity: {
        /** 关联的网络连接，通过 GetPtr() 读取。 */
        readonly Connection: EventPointer<Connection>;
        /** Allow，通过 GetBool() 读取。 */
        readonly Allow: VariantWithBool;
    };
    /** ClientIdentityAccepted 事件的字段读取接口。 */
    ClientIdentityAccepted: {
        /** 关联的网络连接，通过 GetPtr() 读取。 */
        readonly Connection: EventPointer<Connection>;
    };
    /** ClientSceneLoaded 事件的字段读取接口。 */
    ClientSceneLoaded: {
        /** 关联的网络连接，通过 GetPtr() 读取。 */
        readonly Connection: EventPointer<Connection>;
    };
    /** ComponentAdded 事件的字段读取接口。 */
    ComponentAdded: {
        /** 触发事件的场景，通过 GetPtr() 读取。 */
        readonly Scene: EventPointer<Scene>;
        /** 事件关联的节点，通过 GetPtr() 读取。 */
        readonly Node: EventPointer<Node>;
        /** 事件关联的组件，通过 GetPtr() 读取。 */
        readonly Component: EventPointer<Component>;
    };
    /** ComponentCloned 事件的字段读取接口。 */
    ComponentCloned: {
        /** 触发事件的场景，通过 GetPtr() 读取。 */
        readonly Scene: EventPointer<Scene>;
        /** 事件关联的组件，通过 GetPtr() 读取。 */
        readonly Component: EventPointer<Component>;
        /** Clone component，通过 GetPtr() 读取。 */
        readonly CloneComponent: EventPointer<Component>;
    };
    /** ComponentEnabledChanged 事件的字段读取接口。 */
    ComponentEnabledChanged: {
        /** 触发事件的场景，通过 GetPtr() 读取。 */
        readonly Scene: EventPointer<Scene>;
        /** 事件关联的节点，通过 GetPtr() 读取。 */
        readonly Node: EventPointer<Node>;
        /** 事件关联的组件，通过 GetPtr() 读取。 */
        readonly Component: EventPointer<Component>;
    };
    /** ComponentRemoved 事件的字段读取接口。 */
    ComponentRemoved: {
        /** 触发事件的场景，通过 GetPtr() 读取。 */
        readonly Scene: EventPointer<Scene>;
        /** 事件关联的节点，通过 GetPtr() 读取。 */
        readonly Node: EventPointer<Node>;
        /** 事件关联的组件，通过 GetPtr() 读取。 */
        readonly Component: EventPointer<Component>;
    };
    /** ComputeDispatchFailed 事件的字段读取接口。 */
    ComputeDispatchFailed: {
        /** Shader，通过 GetString() 读取。 */
        readonly Shader: VariantWithString;
        /** Sequence，通过 GetInt() 读取。 */
        readonly Sequence: VariantWithInt;
        /** Error，通过 GetString() 读取。 */
        readonly Error: VariantWithString;
    };
    /** ConsoleCommand 事件的字段读取接口。 */
    ConsoleCommand: {
        /** Command，通过 GetString() 读取。 */
        readonly Command: VariantWithString;
        /** Id，通过 GetString() 读取。 */
        readonly Id: VariantWithString;
    };
    /** CrowdAgentFailure 事件的字段读取接口。 */
    CrowdAgentFailure: {
        /** 事件关联的节点，通过 GetPtr() 读取。 */
        readonly Node: EventPointer<Node>;
        /** Crowd agent，通过 GetPtr() 读取。 */
        readonly CrowdAgent: EventPointer<CrowdAgent>;
        /** 事件发生的位置，通过 GetVector3() 读取。 */
        readonly Position: VariantWithVector3;
        /** Velocity，通过 GetVector3() 读取。 */
        readonly Velocity: VariantWithVector3;
        /** Crowd agent state，通过 GetInt() 读取。 */
        readonly CrowdAgentState: VariantWithInt;
        /** Crowd target state，通过 GetInt() 读取。 */
        readonly CrowdTargetState: VariantWithInt;
    };
    /** CrowdAgentFormation 事件的字段读取接口。 */
    CrowdAgentFormation: {
        /** 事件关联的节点，通过 GetPtr() 读取。 */
        readonly Node: EventPointer<Node>;
        /** Crowd agent，通过 GetPtr() 读取。 */
        readonly CrowdAgent: EventPointer<CrowdAgent>;
        /** Index，通过 GetInt() 读取。 */
        readonly Index: VariantWithInt;
        /** Size，通过 GetInt() 读取。 */
        readonly Size: VariantWithInt;
        /** 事件发生的位置（in/out），通过 GetVector3() 读取。 */
        readonly Position: VariantWithVector3;
    };
    /** CrowdAgentNodeFailure 事件的字段读取接口。 */
    CrowdAgentNodeFailure: {
        /** 事件关联的节点，通过 GetPtr() 读取。 */
        readonly Node: EventPointer<Node>;
        /** Crowd agent，通过 GetPtr() 读取。 */
        readonly CrowdAgent: EventPointer<CrowdAgent>;
        /** 事件发生的位置，通过 GetVector3() 读取。 */
        readonly Position: VariantWithVector3;
        /** Velocity，通过 GetVector3() 读取。 */
        readonly Velocity: VariantWithVector3;
        /** Crowd agent state，通过 GetInt() 读取。 */
        readonly CrowdAgentState: VariantWithInt;
        /** Crowd target state，通过 GetInt() 读取。 */
        readonly CrowdTargetState: VariantWithInt;
    };
    /** CrowdAgentNodeFormation 事件的字段读取接口。 */
    CrowdAgentNodeFormation: {
        /** 事件关联的节点，通过 GetPtr() 读取。 */
        readonly Node: EventPointer<Node>;
        /** Crowd agent，通过 GetPtr() 读取。 */
        readonly CrowdAgent: EventPointer<CrowdAgent>;
        /** Index，通过 GetInt() 读取。 */
        readonly Index: VariantWithInt;
        /** Size，通过 GetInt() 读取。 */
        readonly Size: VariantWithInt;
        /** 事件发生的位置（in/out），通过 GetVector3() 读取。 */
        readonly Position: VariantWithVector3;
    };
    /** CrowdAgentNodeReposition 事件的字段读取接口。 */
    CrowdAgentNodeReposition: {
        /** 事件关联的节点，通过 GetPtr() 读取。 */
        readonly Node: EventPointer<Node>;
        /** Crowd agent，通过 GetPtr() 读取。 */
        readonly CrowdAgent: EventPointer<CrowdAgent>;
        /** 事件发生的位置，通过 GetVector3() 读取。 */
        readonly Position: VariantWithVector3;
        /** Velocity，通过 GetVector3() 读取。 */
        readonly Velocity: VariantWithVector3;
        /** Arrived，通过 GetBool() 读取。 */
        readonly Arrived: VariantWithBool;
        /** 本次更新的时间间隔，单位为秒，通过 GetFloat() 读取。 */
        readonly TimeStep: VariantWithFloat;
    };
    /** CrowdAgentNodeStateChanged 事件的字段读取接口。 */
    CrowdAgentNodeStateChanged: {
        /** 事件关联的节点，通过 GetPtr() 读取。 */
        readonly Node: EventPointer<Node>;
        /** Crowd agent，通过 GetPtr() 读取。 */
        readonly CrowdAgent: EventPointer<CrowdAgent>;
        /** 事件发生的位置，通过 GetVector3() 读取。 */
        readonly Position: VariantWithVector3;
        /** Velocity，通过 GetVector3() 读取。 */
        readonly Velocity: VariantWithVector3;
        /** Crowd agent state，通过 GetInt() 读取。 */
        readonly CrowdAgentState: VariantWithInt;
        /** Crowd target state，通过 GetInt() 读取。 */
        readonly CrowdTargetState: VariantWithInt;
    };
    /** CrowdAgentReposition 事件的字段读取接口。 */
    CrowdAgentReposition: {
        /** 事件关联的节点，通过 GetPtr() 读取。 */
        readonly Node: EventPointer<Node>;
        /** Crowd agent，通过 GetPtr() 读取。 */
        readonly CrowdAgent: EventPointer<CrowdAgent>;
        /** 事件发生的位置，通过 GetVector3() 读取。 */
        readonly Position: VariantWithVector3;
        /** Velocity，通过 GetVector3() 读取。 */
        readonly Velocity: VariantWithVector3;
        /** Arrived，通过 GetBool() 读取。 */
        readonly Arrived: VariantWithBool;
        /** 本次更新的时间间隔，单位为秒，通过 GetFloat() 读取。 */
        readonly TimeStep: VariantWithFloat;
    };
    /** CrowdAgentStateChanged 事件的字段读取接口。 */
    CrowdAgentStateChanged: {
        /** 事件关联的节点，通过 GetPtr() 读取。 */
        readonly Node: EventPointer<Node>;
        /** Crowd agent，通过 GetPtr() 读取。 */
        readonly CrowdAgent: EventPointer<CrowdAgent>;
        /** 事件发生的位置，通过 GetVector3() 读取。 */
        readonly Position: VariantWithVector3;
        /** Velocity，通过 GetVector3() 读取。 */
        readonly Velocity: VariantWithVector3;
        /** Crowd agent state，通过 GetInt() 读取。 */
        readonly CrowdAgentState: VariantWithInt;
        /** Crowd target state，通过 GetInt() 读取。 */
        readonly CrowdTargetState: VariantWithInt;
    };
    /** DbCursor 事件的字段读取接口。 */
    DbCursor: {
        /** Db connection，通过 GetPtr() 读取。 */
        readonly DbConnection: EventPointer<DbConnection>;
        /** SQL，通过 GetString() 读取。 */
        readonly SQL: VariantWithString;
        /** Number of cols，通过 GetInt() 读取。 */
        readonly NumCols: VariantWithInt;
        /** Col values，通过 GetVariantVector() 读取。 */
        readonly ColValues: VariantWithVariantVector;
        /** Col headers，通过 GetStringVector() 读取。 */
        readonly ColHeaders: VariantWithStringVector;
        /** Filter（in），通过 GetBool() 读取。 */
        readonly Filter: VariantWithBool;
        /** Abort（in），通过 GetBool() 读取。 */
        readonly Abort: VariantWithBool;
    };
    /** Defocused 事件的字段读取接口。 */
    Defocused: {
        /** 关联的界面元素，通过 GetPtr() 读取。 */
        readonly Element: EventPointer<UIElement>;
    };
    /** DiskQuotaExceeded 事件的字段读取接口。 */
    DiskQuotaExceeded: {
        /** Path，通过 GetString() 读取。 */
        readonly Path: VariantWithString;
    };
    /** DoubleClick 事件的字段读取接口。 */
    DoubleClick: {
        /** 关联的界面元素，通过 GetPtr() 读取。 */
        readonly Element: EventPointer<UIElement>;
        /** 横坐标，通过 GetInt() 读取。 */
        readonly X: VariantWithInt;
        /** 纵坐标，通过 GetInt() 读取。 */
        readonly Y: VariantWithInt;
        /** X begin，通过 GetInt() 读取。 */
        readonly XBegin: VariantWithInt;
        /** Y begin，通过 GetInt() 读取。 */
        readonly YBegin: VariantWithInt;
        /** 触发事件的按钮编号，通过 GetInt() 读取。 */
        readonly Button: VariantWithInt;
        /** 当前按住的鼠标按钮位掩码，通过 GetInt() 读取。 */
        readonly Buttons: VariantWithInt;
        /** 当前修饰键的位掩码，通过 GetInt() 读取。 */
        readonly Qualifiers: VariantWithInt;
    };
    /** DragBegin 事件的字段读取接口。 */
    DragBegin: {
        /** 关联的界面元素，通过 GetPtr() 读取。 */
        readonly Element: EventPointer<UIElement>;
        /** 横坐标，通过 GetInt() 读取。 */
        readonly X: VariantWithInt;
        /** 纵坐标，通过 GetInt() 读取。 */
        readonly Y: VariantWithInt;
        /** Element X，通过 GetInt() 读取。 */
        readonly ElementX: VariantWithInt;
        /** Element Y，通过 GetInt() 读取。 */
        readonly ElementY: VariantWithInt;
        /** 当前按住的鼠标按钮位掩码，通过 GetInt() 读取。 */
        readonly Buttons: VariantWithInt;
        /** Number of buttons，通过 GetInt() 读取。 */
        readonly NumButtons: VariantWithInt;
    };
    /** DragCancel 事件的字段读取接口。 */
    DragCancel: {
        /** 关联的界面元素，通过 GetPtr() 读取。 */
        readonly Element: EventPointer<UIElement>;
        /** 横坐标，通过 GetInt() 读取。 */
        readonly X: VariantWithInt;
        /** 纵坐标，通过 GetInt() 读取。 */
        readonly Y: VariantWithInt;
        /** Element X，通过 GetInt() 读取。 */
        readonly ElementX: VariantWithInt;
        /** Element Y，通过 GetInt() 读取。 */
        readonly ElementY: VariantWithInt;
        /** 当前按住的鼠标按钮位掩码，通过 GetInt() 读取。 */
        readonly Buttons: VariantWithInt;
        /** Number of buttons，通过 GetInt() 读取。 */
        readonly NumButtons: VariantWithInt;
    };
    /** DragDropFinish 事件的字段读取接口。 */
    DragDropFinish: {
        /** Source，通过 GetPtr() 读取。 */
        readonly Source: EventPointer<UIElement>;
        /** Target，通过 GetPtr() 读取。 */
        readonly Target: EventPointer<UIElement>;
        /** Accept，通过 GetBool() 读取。 */
        readonly Accept: VariantWithBool;
    };
    /** DragDropTest 事件的字段读取接口。 */
    DragDropTest: {
        /** Source，通过 GetPtr() 读取。 */
        readonly Source: EventPointer<UIElement>;
        /** Target，通过 GetPtr() 读取。 */
        readonly Target: EventPointer<UIElement>;
        /** Accept，通过 GetBool() 读取。 */
        readonly Accept: VariantWithBool;
    };
    /** DragEnd 事件的字段读取接口。 */
    DragEnd: {
        /** 关联的界面元素，通过 GetPtr() 读取。 */
        readonly Element: EventPointer<UIElement>;
        /** 横坐标，通过 GetInt() 读取。 */
        readonly X: VariantWithInt;
        /** 纵坐标，通过 GetInt() 读取。 */
        readonly Y: VariantWithInt;
        /** Element X，通过 GetInt() 读取。 */
        readonly ElementX: VariantWithInt;
        /** Element Y，通过 GetInt() 读取。 */
        readonly ElementY: VariantWithInt;
        /** 当前按住的鼠标按钮位掩码，通过 GetInt() 读取。 */
        readonly Buttons: VariantWithInt;
        /** Number of buttons，通过 GetInt() 读取。 */
        readonly NumButtons: VariantWithInt;
    };
    /** DragMove 事件的字段读取接口。 */
    DragMove: {
        /** 关联的界面元素，通过 GetPtr() 读取。 */
        readonly Element: EventPointer<UIElement>;
        /** 横坐标，通过 GetInt() 读取。 */
        readonly X: VariantWithInt;
        /** 纵坐标，通过 GetInt() 读取。 */
        readonly Y: VariantWithInt;
        /** 水平方向的移动增量，通过 GetInt() 读取。 */
        readonly DX: VariantWithInt;
        /** 垂直方向的移动增量，通过 GetInt() 读取。 */
        readonly DY: VariantWithInt;
        /** Element X，通过 GetInt() 读取。 */
        readonly ElementX: VariantWithInt;
        /** Element Y，通过 GetInt() 读取。 */
        readonly ElementY: VariantWithInt;
        /** 当前按住的鼠标按钮位掩码，通过 GetInt() 读取。 */
        readonly Buttons: VariantWithInt;
        /** Number of buttons，通过 GetInt() 读取。 */
        readonly NumButtons: VariantWithInt;
    };
    /** DrawableBatchesChanged 事件的字段读取接口。 */
    DrawableBatchesChanged: {
        /** Drawable，通过 GetPtr() 读取。 */
        readonly Drawable: EventPointer<Drawable>;
    };
    /** DropFile 事件的字段读取接口。 */
    DropFile: {
        /** 涉及的文件名，通过 GetString() 读取。 */
        readonly FileName: VariantWithString;
    };
    /** ElementAdded 事件的字段读取接口。 */
    ElementAdded: {
        /** Root，通过 GetPtr() 读取。 */
        readonly Root: EventPointer<UIElement>;
        /** Parent，通过 GetPtr() 读取。 */
        readonly Parent: EventPointer<UIElement>;
        /** 关联的界面元素，通过 GetPtr() 读取。 */
        readonly Element: EventPointer<UIElement>;
    };
    /** ElementRemoved 事件的字段读取接口。 */
    ElementRemoved: {
        /** Root，通过 GetPtr() 读取。 */
        readonly Root: EventPointer<UIElement>;
        /** Parent，通过 GetPtr() 读取。 */
        readonly Parent: EventPointer<UIElement>;
        /** 关联的界面元素，通过 GetPtr() 读取。 */
        readonly Element: EventPointer<UIElement>;
    };
    /** EndViewRender 事件的字段读取接口。 */
    EndViewRender: {
        /** 事件关联的 View。 */
        readonly View: View;
        /** Texture，通过 GetPtr() 读取。 */
        readonly Texture: EventPointer<Texture>;
        /** Surface。 */
        readonly Surface: RenderSurface;
        /** 触发事件的场景，通过 GetPtr() 读取。 */
        readonly Scene: EventPointer<Scene>;
        /** 当前渲染相机，通过 GetPtr() 读取。 */
        readonly Camera: EventPointer<Camera>;
    };
    /** EndViewUpdate 事件的字段读取接口。 */
    EndViewUpdate: {
        /** 事件关联的 View。 */
        readonly View: View;
        /** Texture，通过 GetPtr() 读取。 */
        readonly Texture: EventPointer<Texture>;
        /** Surface。 */
        readonly Surface: RenderSurface;
        /** 触发事件的场景，通过 GetPtr() 读取。 */
        readonly Scene: EventPointer<Scene>;
        /** 当前渲染相机，通过 GetPtr() 读取。 */
        readonly Camera: EventPointer<Camera>;
    };
    /** FileChanged 事件的字段读取接口。 */
    FileChanged: {
        /** 涉及的文件名，通过 GetString() 读取。 */
        readonly FileName: VariantWithString;
        /** Resource name，通过 GetString() 读取。 */
        readonly ResourceName: VariantWithString;
    };
    /** FileSelected 事件的字段读取接口。 */
    FileSelected: {
        /** 涉及的文件名，通过 GetString() 读取。 */
        readonly FileName: VariantWithString;
        /** Filter，通过 GetString() 读取。 */
        readonly Filter: VariantWithString;
        /** OK，通过 GetBool() 读取。 */
        readonly OK: VariantWithBool;
    };
    /** FocusChanged 事件的字段读取接口。 */
    FocusChanged: {
        /** 关联的界面元素，通过 GetPtr() 读取。 */
        readonly Element: EventPointer<UIElement>;
        /** Clicked element，通过 GetPtr() 读取。 */
        readonly ClickedElement: EventPointer<UIElement>;
    };
    /** Focused 事件的字段读取接口。 */
    Focused: {
        /** 关联的界面元素，通过 GetPtr() 读取。 */
        readonly Element: EventPointer<UIElement>;
        /** By key，通过 GetBool() 读取。 */
        readonly ByKey: VariantWithBool;
    };
    /** FrameIdle 事件的字段读取接口。 */
    FrameIdle: {
        /** Budget（microseconds left until the frame limit），通过 GetInt64() 读取。 */
        readonly Budget: VariantWithInt64;
    };
    /** GameSessionStarted 事件的字段读取接口。 */
    GameSessionStarted: {
        /** Is reconnect，通过 GetBool() 读取。 */
        readonly IsReconnect: VariantWithBool;
        /** Session id，通过 GetString() 读取。 */
        readonly SessionId: VariantWithString;
    };
    /** GestureInput 事件的字段读取接口。 */
    GestureInput: {
        /** Gesture ID，通过 GetInt() 读取。 */
        readonly GestureID: VariantWithInt;
        /** Center X，通过 GetInt() 读取。 */
        readonly CenterX: VariantWithInt;
        /** Center Y，通过 GetInt() 读取。 */
        readonly CenterY: VariantWithInt;
        /** Number of fingers，通过 GetInt() 读取。 */
        readonly NumFingers: VariantWithInt;
        /** Error，通过 GetFloat() 读取。 */
        readonly Error: VariantWithFloat;
    };
    /** GestureRecorded 事件的字段读取接口。 */
    GestureRecorded: {
        /** Gesture ID，通过 GetInt() 读取。 */
        readonly GestureID: VariantWithInt;
    };
    /** HoverBegin 事件的字段读取接口。 */
    HoverBegin: {
        /** 关联的界面元素，通过 GetPtr() 读取。 */
        readonly Element: EventPointer<UIElement>;
        /** 横坐标，通过 GetInt() 读取。 */
        readonly X: VariantWithInt;
        /** 纵坐标，通过 GetInt() 读取。 */
        readonly Y: VariantWithInt;
        /** Element X，通过 GetInt() 读取。 */
        readonly ElementX: VariantWithInt;
        /** Element Y，通过 GetInt() 读取。 */
        readonly ElementY: VariantWithInt;
    };
    /** HoverEnd 事件的字段读取接口。 */
    HoverEnd: {
        /** 关联的界面元素，通过 GetPtr() 读取。 */
        readonly Element: EventPointer<UIElement>;
    };
    /** IKEffectorTargetChanged 事件的字段读取接口。 */
    IKEffectorTargetChanged: {
        /** Effector node（The effector node that has changed targets），通过 GetPtr() 读取。 */
        readonly EffectorNode: EventPointer<Node>;
        /** Target node（The new target node. NOTE: Can be NULL (means no target)），通过 GetPtr() 读取。 */
        readonly TargetNode: EventPointer<Node>;
    };
    /** InputFocus 事件的字段读取接口。 */
    InputFocus: {
        /** Focus，通过 GetBool() 读取。 */
        readonly Focus: VariantWithBool;
        /** Minimized，通过 GetBool() 读取。 */
        readonly Minimized: VariantWithBool;
    };
    /** InterceptNetworkUpdate 事件的字段读取接口。 */
    InterceptNetworkUpdate: {
        /** Serializable，通过 GetPtr() 读取。 */
        readonly Serializable: EventPointer<Serializable>;
        /** Time stamp（0-255），通过 GetInt() 读取。 */
        readonly TimeStamp: VariantWithInt;
        /** Index，通过 GetInt() 读取。 */
        readonly Index: VariantWithInt;
        /** 事件携带的名称，通过 GetString() 读取。 */
        readonly Name: VariantWithString;
        /** 事件携带的值。 */
        readonly Value: Variant;
    };
    /** ItemClicked 事件的字段读取接口。 */
    ItemClicked: {
        /** 关联的界面元素，通过 GetPtr() 读取。 */
        readonly Element: EventPointer<UIElement>;
        /** Item，通过 GetPtr() 读取。 */
        readonly Item: EventPointer<UIElement>;
        /** Selection，通过 GetInt() 读取。 */
        readonly Selection: VariantWithInt;
        /** 触发事件的按钮编号，通过 GetInt() 读取。 */
        readonly Button: VariantWithInt;
        /** 当前按住的鼠标按钮位掩码，通过 GetInt() 读取。 */
        readonly Buttons: VariantWithInt;
        /** 当前修饰键的位掩码，通过 GetInt() 读取。 */
        readonly Qualifiers: VariantWithInt;
    };
    /** ItemDeselected 事件的字段读取接口。 */
    ItemDeselected: {
        /** 关联的界面元素，通过 GetPtr() 读取。 */
        readonly Element: EventPointer<UIElement>;
        /** Selection，通过 GetInt() 读取。 */
        readonly Selection: VariantWithInt;
    };
    /** ItemDoubleClicked 事件的字段读取接口。 */
    ItemDoubleClicked: {
        /** 关联的界面元素，通过 GetPtr() 读取。 */
        readonly Element: EventPointer<UIElement>;
        /** Item，通过 GetPtr() 读取。 */
        readonly Item: EventPointer<UIElement>;
        /** Selection，通过 GetInt() 读取。 */
        readonly Selection: VariantWithInt;
        /** 触发事件的按钮编号，通过 GetInt() 读取。 */
        readonly Button: VariantWithInt;
        /** 当前按住的鼠标按钮位掩码，通过 GetInt() 读取。 */
        readonly Buttons: VariantWithInt;
        /** 当前修饰键的位掩码，通过 GetInt() 读取。 */
        readonly Qualifiers: VariantWithInt;
    };
    /** ItemSelected 事件的字段读取接口。 */
    ItemSelected: {
        /** 关联的界面元素，通过 GetPtr() 读取。 */
        readonly Element: EventPointer<UIElement>;
        /** Selection，通过 GetInt() 读取。 */
        readonly Selection: VariantWithInt;
    };
    /** JoystickAxisMove 事件的字段读取接口。 */
    JoystickAxisMove: {
        /** Joystick ID，通过 GetInt() 读取。 */
        readonly JoystickID: VariantWithInt;
        /** 触发事件的按钮编号，通过 GetInt() 读取。 */
        readonly Button: VariantWithInt;
        /** 事件发生的位置，通过 GetFloat() 读取。 */
        readonly Position: VariantWithFloat;
    };
    /** JoystickButtonDown 事件的字段读取接口。 */
    JoystickButtonDown: {
        /** Joystick ID，通过 GetInt() 读取。 */
        readonly JoystickID: VariantWithInt;
        /** 触发事件的按钮编号，通过 GetInt() 读取。 */
        readonly Button: VariantWithInt;
    };
    /** JoystickButtonUp 事件的字段读取接口。 */
    JoystickButtonUp: {
        /** Joystick ID，通过 GetInt() 读取。 */
        readonly JoystickID: VariantWithInt;
        /** 触发事件的按钮编号，通过 GetInt() 读取。 */
        readonly Button: VariantWithInt;
    };
    /** JoystickConnected 事件的字段读取接口。 */
    JoystickConnected: {
        /** Joystick ID，通过 GetInt() 读取。 */
        readonly JoystickID: VariantWithInt;
    };
    /** JoystickDisconnected 事件的字段读取接口。 */
    JoystickDisconnected: {
        /** Joystick ID，通过 GetInt() 读取。 */
        readonly JoystickID: VariantWithInt;
    };
    /** JoystickHatMove 事件的字段读取接口。 */
    JoystickHatMove: {
        /** Joystick ID，通过 GetInt() 读取。 */
        readonly JoystickID: VariantWithInt;
        /** 触发事件的按钮编号，通过 GetInt() 读取。 */
        readonly Button: VariantWithInt;
        /** 事件发生的位置，通过 GetInt() 读取。 */
        readonly Position: VariantWithInt;
    };
    /** 按下按键的字段读取接口。 */
    KeyDown: {
        /** 按键的逻辑键码，可与 KEY_* 常量比较，通过 GetInt() 读取。 */
        readonly Key: VariantWithInt;
        /** 物理键位码，可与 SCANCODE_* 常量比较，通过 GetInt() 读取。 */
        readonly Scancode: VariantWithInt;
        /** 当前按住的鼠标按钮位掩码，通过 GetInt() 读取。 */
        readonly Buttons: VariantWithInt;
        /** 当前修饰键的位掩码，通过 GetInt() 读取。 */
        readonly Qualifiers: VariantWithInt;
        /** 是否由持续按键产生的重复事件，通过 GetBool() 读取。 */
        readonly Repeat: VariantWithBool;
    };
    /** 松开按键的字段读取接口。 */
    KeyUp: {
        /** 按键的逻辑键码，可与 KEY_* 常量比较，通过 GetInt() 读取。 */
        readonly Key: VariantWithInt;
        /** 物理键位码，可与 SCANCODE_* 常量比较，通过 GetInt() 读取。 */
        readonly Scancode: VariantWithInt;
        /** 当前按住的鼠标按钮位掩码，通过 GetInt() 读取。 */
        readonly Buttons: VariantWithInt;
        /** 当前修饰键的位掩码，通过 GetInt() 读取。 */
        readonly Qualifiers: VariantWithInt;
    };
    /** LayoutUpdated 事件的字段读取接口。 */
    LayoutUpdated: {
        /** 关联的界面元素，通过 GetPtr() 读取。 */
        readonly Element: EventPointer<UIElement>;
    };
    /** LoadFailed 事件的字段读取接口。 */
    LoadFailed: {
        /** Resource name，通过 GetString() 读取。 */
        readonly ResourceName: VariantWithString;
    };
    /** LogMessage 事件的字段读取接口。 */
    LogMessage: {
        /** Message，通过 GetString() 读取。 */
        readonly Message: VariantWithString;
        /** Level，通过 GetInt() 读取。 */
        readonly Level: VariantWithInt;
        /** Custom log（optional: "lua"/"game"/empty for engine），通过 GetString() 读取。 */
        readonly CustomLog: VariantWithString;
    };
    /** MenuSelected 事件的字段读取接口。 */
    MenuSelected: {
        /** 关联的界面元素，通过 GetPtr() 读取。 */
        readonly Element: EventPointer<UIElement>;
    };
    /** MessageACK 事件的字段读取接口。 */
    MessageACK: {
        /** OK，通过 GetBool() 读取。 */
        readonly OK: VariantWithBool;
    };
    /** ModalChanged 事件的字段读取接口。 */
    ModalChanged: {
        /** 关联的界面元素，通过 GetPtr() 读取。 */
        readonly Element: EventPointer<UIElement>;
        /** Modal，通过 GetBool() 读取。 */
        readonly Modal: VariantWithBool;
    };
    /** MouseButtonDown 事件的字段读取接口。 */
    MouseButtonDown: {
        /** 横坐标（only when mouse visible），通过 GetInt() 读取。 */
        readonly X: VariantWithInt;
        /** 纵坐标（only when mouse visible），通过 GetInt() 读取。 */
        readonly Y: VariantWithInt;
        /** 触发事件的按钮编号，通过 GetInt() 读取。 */
        readonly Button: VariantWithInt;
        /** 当前按住的鼠标按钮位掩码，通过 GetInt() 读取。 */
        readonly Buttons: VariantWithInt;
        /** 当前修饰键的位掩码，通过 GetInt() 读取。 */
        readonly Qualifiers: VariantWithInt;
    };
    /** MouseButtonUp 事件的字段读取接口。 */
    MouseButtonUp: {
        /** 横坐标（only when mouse visible），通过 GetInt() 读取。 */
        readonly X: VariantWithInt;
        /** 纵坐标（only when mouse visible），通过 GetInt() 读取。 */
        readonly Y: VariantWithInt;
        /** 触发事件的按钮编号，通过 GetInt() 读取。 */
        readonly Button: VariantWithInt;
        /** 当前按住的鼠标按钮位掩码，通过 GetInt() 读取。 */
        readonly Buttons: VariantWithInt;
        /** 当前修饰键的位掩码，通过 GetInt() 读取。 */
        readonly Qualifiers: VariantWithInt;
    };
    /** MouseModeChanged 事件的字段读取接口。 */
    MouseModeChanged: {
        /** Mode（MouseMode: MM_ABSOLUTE/MM_RELATIVE/MM_WRAP/MM_FREE），通过 GetInt() 读取。 */
        readonly Mode: VariantWithInt;
        /** Mouse locked，通过 GetBool() 读取。 */
        readonly MouseLocked: VariantWithBool;
    };
    /** MouseMove 事件的字段读取接口。 */
    MouseMove: {
        /** 横坐标（only when mouse visible），通过 GetInt() 读取。 */
        readonly X: VariantWithInt;
        /** 纵坐标（only when mouse visible），通过 GetInt() 读取。 */
        readonly Y: VariantWithInt;
        /** 水平方向的移动增量，通过 GetInt() 读取。 */
        readonly DX: VariantWithInt;
        /** 垂直方向的移动增量，通过 GetInt() 读取。 */
        readonly DY: VariantWithInt;
        /** 当前按住的鼠标按钮位掩码，通过 GetInt() 读取。 */
        readonly Buttons: VariantWithInt;
        /** 当前修饰键的位掩码，通过 GetInt() 读取。 */
        readonly Qualifiers: VariantWithInt;
    };
    /** MouseVisibleChanged 事件的字段读取接口。 */
    MouseVisibleChanged: {
        /** Visible，通过 GetBool() 读取。 */
        readonly Visible: VariantWithBool;
    };
    /** MouseWheel 事件的字段读取接口。 */
    MouseWheel: {
        /** 滚轮移动量，通过 GetInt() 读取。 */
        readonly Wheel: VariantWithInt;
        /** 当前按住的鼠标按钮位掩码，通过 GetInt() 读取。 */
        readonly Buttons: VariantWithInt;
        /** 当前修饰键的位掩码，通过 GetInt() 读取。 */
        readonly Qualifiers: VariantWithInt;
    };
    /** MultiGesture 事件的字段读取接口。 */
    MultiGesture: {
        /** Center X，通过 GetInt() 读取。 */
        readonly CenterX: VariantWithInt;
        /** Center Y，通过 GetInt() 读取。 */
        readonly CenterY: VariantWithInt;
        /** Number of fingers，通过 GetInt() 读取。 */
        readonly NumFingers: VariantWithInt;
        /** D theta（degrees），通过 GetFloat() 读取。 */
        readonly DTheta: VariantWithFloat;
        /** D dist，通过 GetFloat() 读取。 */
        readonly DDist: VariantWithFloat;
    };
    /** NameChanged 事件的字段读取接口。 */
    NameChanged: {
        /** 关联的界面元素，通过 GetPtr() 读取。 */
        readonly Element: EventPointer<UIElement>;
    };
    /** NavigationAllTilesRemoved 事件的字段读取接口。 */
    NavigationAllTilesRemoved: {
        /** 事件关联的节点，通过 GetPtr() 读取。 */
        readonly Node: EventPointer<Node>;
        /** Mesh，通过 GetPtr() 读取。 */
        readonly Mesh: EventPointer<NavigationMesh>;
    };
    /** NavigationAreaRebuilt 事件的字段读取接口。 */
    NavigationAreaRebuilt: {
        /** 事件关联的节点，通过 GetPtr() 读取。 */
        readonly Node: EventPointer<Node>;
        /** Mesh，通过 GetPtr() 读取。 */
        readonly Mesh: EventPointer<NavigationMesh>;
        /** Bounds min，通过 GetVector3() 读取。 */
        readonly BoundsMin: VariantWithVector3;
        /** Bounds max，通过 GetVector3() 读取。 */
        readonly BoundsMax: VariantWithVector3;
    };
    /** NavigationMeshRebuilt 事件的字段读取接口。 */
    NavigationMeshRebuilt: {
        /** 事件关联的节点，通过 GetPtr() 读取。 */
        readonly Node: EventPointer<Node>;
        /** Mesh，通过 GetPtr() 读取。 */
        readonly Mesh: EventPointer<NavigationMesh>;
    };
    /** NavigationObstacleAdded 事件的字段读取接口。 */
    NavigationObstacleAdded: {
        /** 事件关联的节点，通过 GetPtr() 读取。 */
        readonly Node: EventPointer<Node>;
        /** Obstacle，通过 GetPtr() 读取。 */
        readonly Obstacle: EventPointer<Obstacle>;
        /** 事件发生的位置，通过 GetVector3() 读取。 */
        readonly Position: VariantWithVector3;
        /** Radius，通过 GetFloat() 读取。 */
        readonly Radius: VariantWithFloat;
        /** 当前高度，通过 GetFloat() 读取。 */
        readonly Height: VariantWithFloat;
    };
    /** NavigationObstacleRemoved 事件的字段读取接口。 */
    NavigationObstacleRemoved: {
        /** 事件关联的节点，通过 GetPtr() 读取。 */
        readonly Node: EventPointer<Node>;
        /** Obstacle，通过 GetPtr() 读取。 */
        readonly Obstacle: EventPointer<Obstacle>;
        /** 事件发生的位置，通过 GetVector3() 读取。 */
        readonly Position: VariantWithVector3;
        /** Radius，通过 GetFloat() 读取。 */
        readonly Radius: VariantWithFloat;
        /** 当前高度，通过 GetFloat() 读取。 */
        readonly Height: VariantWithFloat;
    };
    /** NavigationTileAdded 事件的字段读取接口。 */
    NavigationTileAdded: {
        /** 事件关联的节点，通过 GetPtr() 读取。 */
        readonly Node: EventPointer<Node>;
        /** Mesh，通过 GetPtr() 读取。 */
        readonly Mesh: EventPointer<NavigationMesh>;
        /** Tile，通过 GetIntVector2() 读取。 */
        readonly Tile: VariantWithIntVector2;
    };
    /** NavigationTileRemoved 事件的字段读取接口。 */
    NavigationTileRemoved: {
        /** 事件关联的节点，通过 GetPtr() 读取。 */
        readonly Node: EventPointer<Node>;
        /** Mesh，通过 GetPtr() 读取。 */
        readonly Mesh: EventPointer<NavigationMesh>;
        /** Tile，通过 GetIntVector2() 读取。 */
        readonly Tile: VariantWithIntVector2;
    };
    /** NetworkHostDiscovered 事件的字段读取接口。 */
    NetworkHostDiscovered: {
        /** Address，通过 GetString() 读取。 */
        readonly Address: VariantWithString;
        /** Port，通过 GetInt() 读取。 */
        readonly Port: VariantWithInt;
        /** Beacon，通过 GetVariantMap() 读取。 */
        readonly Beacon: VariantWithVariantMap;
    };
    /** NetworkMessage 事件的字段读取接口。 */
    NetworkMessage: {
        /** 关联的网络连接，通过 GetPtr() 读取。 */
        readonly Connection: EventPointer<Connection>;
        /** Message ID，通过 GetInt() 读取。 */
        readonly MessageID: VariantWithInt;
        /** 事件附加数据，通过 GetBuffer() 读取。 */
        readonly Data: VariantWithBuffer;
    };
    /** NetworkNatMasterConnectionFailed 事件的字段读取接口。 */
    NetworkNatMasterConnectionFailed: {
        /** Address，通过 GetString() 读取。 */
        readonly Address: VariantWithString;
        /** Port，通过 GetInt() 读取。 */
        readonly Port: VariantWithInt;
    };
    /** NetworkNatMasterConnectionSucceeded 事件的字段读取接口。 */
    NetworkNatMasterConnectionSucceeded: {
        /** Address，通过 GetString() 读取。 */
        readonly Address: VariantWithString;
        /** Port，通过 GetInt() 读取。 */
        readonly Port: VariantWithInt;
    };
    /** NetworkNatPunchtroughFailed 事件的字段读取接口。 */
    NetworkNatPunchtroughFailed: {
        /** Address，通过 GetString() 读取。 */
        readonly Address: VariantWithString;
        /** Port，通过 GetInt() 读取。 */
        readonly Port: VariantWithInt;
    };
    /** NetworkNatPunchtroughSucceeded 事件的字段读取接口。 */
    NetworkNatPunchtroughSucceeded: {
        /** Address，通过 GetString() 读取。 */
        readonly Address: VariantWithString;
        /** Port，通过 GetInt() 读取。 */
        readonly Port: VariantWithInt;
    };
    /** NetworkSceneLoadFailed 事件的字段读取接口。 */
    NetworkSceneLoadFailed: {
        /** 关联的网络连接，通过 GetPtr() 读取。 */
        readonly Connection: EventPointer<Connection>;
    };
    /** NodeAdded 事件的字段读取接口。 */
    NodeAdded: {
        /** 触发事件的场景，通过 GetPtr() 读取。 */
        readonly Scene: EventPointer<Scene>;
        /** Parent，通过 GetPtr() 读取。 */
        readonly Parent: EventPointer<Node>;
        /** 事件关联的节点，通过 GetPtr() 读取。 */
        readonly Node: EventPointer<Node>;
    };
    /** NodeBeginContact2D 事件的字段读取接口。 */
    NodeBeginContact2D: {
        /** 参与碰撞的刚体，通过 GetPtr() 读取。 */
        readonly Body: EventPointer<RigidBody2D>;
        /** 碰撞对方所属的节点，通过 GetPtr() 读取。 */
        readonly OtherNode: EventPointer<Node>;
        /** 碰撞对方的刚体，通过 GetPtr() 读取。 */
        readonly OtherBody: EventPointer<RigidBody2D>;
        /** 碰撞接触点数据（containing position (Vector2), normal (Vector2), negative overlap distance (float). Normal is the same for all points.），通过 GetBuffer() 读取。 */
        readonly Contacts: VariantWithBuffer;
        /** Shape，通过 GetPtr() 读取。 */
        readonly Shape: EventPointer<CollisionShape2D>;
        /** Other shape，通过 GetPtr() 读取。 */
        readonly OtherShape: EventPointer<CollisionShape2D>;
    };
    /** NodeCloned 事件的字段读取接口。 */
    NodeCloned: {
        /** 触发事件的场景，通过 GetPtr() 读取。 */
        readonly Scene: EventPointer<Scene>;
        /** 事件关联的节点，通过 GetPtr() 读取。 */
        readonly Node: EventPointer<Node>;
        /** Clone node，通过 GetPtr() 读取。 */
        readonly CloneNode: EventPointer<Node>;
    };
    /** NodeCollision 事件的字段读取接口。 */
    NodeCollision: {
        /** 事件关联的节点，通过 GetPtr() 读取。 */
        readonly Node: EventPointer<Node>;
        /** 参与碰撞的刚体，通过 GetPtr() 读取。 */
        readonly Body: EventPointer<RigidBody>;
        /** 碰撞对方所属的节点，通过 GetPtr() 读取。 */
        readonly OtherNode: EventPointer<Node>;
        /** 碰撞对方的刚体，通过 GetPtr() 读取。 */
        readonly OtherBody: EventPointer<RigidBody>;
        /** 是否由触发器产生，通过 GetBool() 读取。 */
        readonly Trigger: VariantWithBool;
        /** 碰撞接触点数据（containing position (Vector3), normal (Vector3), distance (float), impulse (float) for each contact），通过 GetBuffer() 读取。 */
        readonly Contacts: VariantWithBuffer;
    };
    /** NodeCollisionEnd 事件的字段读取接口。 */
    NodeCollisionEnd: {
        /** 事件关联的节点，通过 GetPtr() 读取。 */
        readonly Node: EventPointer<Node>;
        /** 参与碰撞的刚体，通过 GetPtr() 读取。 */
        readonly Body: EventPointer<RigidBody>;
        /** 碰撞对方所属的节点，通过 GetPtr() 读取。 */
        readonly OtherNode: EventPointer<Node>;
        /** 碰撞对方的刚体，通过 GetPtr() 读取。 */
        readonly OtherBody: EventPointer<RigidBody>;
        /** 是否由触发器产生，通过 GetBool() 读取。 */
        readonly Trigger: VariantWithBool;
    };
    /** NodeCollisionStart 事件的字段读取接口。 */
    NodeCollisionStart: {
        /** 事件关联的节点，通过 GetPtr() 读取。 */
        readonly Node: EventPointer<Node>;
        /** 参与碰撞的刚体，通过 GetPtr() 读取。 */
        readonly Body: EventPointer<RigidBody>;
        /** 碰撞对方所属的节点，通过 GetPtr() 读取。 */
        readonly OtherNode: EventPointer<Node>;
        /** 碰撞对方的刚体，通过 GetPtr() 读取。 */
        readonly OtherBody: EventPointer<RigidBody>;
        /** 是否由触发器产生，通过 GetBool() 读取。 */
        readonly Trigger: VariantWithBool;
        /** 碰撞接触点数据（containing position (Vector3), normal (Vector3), distance (float), impulse (float) for each contact），通过 GetBuffer() 读取。 */
        readonly Contacts: VariantWithBuffer;
    };
    /** NodeEnabledChanged 事件的字段读取接口。 */
    NodeEnabledChanged: {
        /** 触发事件的场景，通过 GetPtr() 读取。 */
        readonly Scene: EventPointer<Scene>;
        /** 事件关联的节点，通过 GetPtr() 读取。 */
        readonly Node: EventPointer<Node>;
    };
    /** NodeEndContact2D 事件的字段读取接口。 */
    NodeEndContact2D: {
        /** 参与碰撞的刚体，通过 GetPtr() 读取。 */
        readonly Body: EventPointer<RigidBody2D>;
        /** 碰撞对方所属的节点，通过 GetPtr() 读取。 */
        readonly OtherNode: EventPointer<Node>;
        /** 碰撞对方的刚体，通过 GetPtr() 读取。 */
        readonly OtherBody: EventPointer<RigidBody2D>;
        /** 碰撞接触点数据（containing position (Vector2), normal (Vector2), negative overlap distance (float). Normal is the same for all points.），通过 GetBuffer() 读取。 */
        readonly Contacts: VariantWithBuffer;
        /** Shape，通过 GetPtr() 读取。 */
        readonly Shape: EventPointer<CollisionShape2D>;
        /** Other shape，通过 GetPtr() 读取。 */
        readonly OtherShape: EventPointer<CollisionShape2D>;
    };
    /** NodeNameChanged 事件的字段读取接口。 */
    NodeNameChanged: {
        /** 触发事件的场景，通过 GetPtr() 读取。 */
        readonly Scene: EventPointer<Scene>;
        /** 事件关联的节点，通过 GetPtr() 读取。 */
        readonly Node: EventPointer<Node>;
    };
    /** NodeRemoved 事件的字段读取接口。 */
    NodeRemoved: {
        /** 触发事件的场景，通过 GetPtr() 读取。 */
        readonly Scene: EventPointer<Scene>;
        /** Parent，通过 GetPtr() 读取。 */
        readonly Parent: EventPointer<Node>;
        /** 事件关联的节点，通过 GetPtr() 读取。 */
        readonly Node: EventPointer<Node>;
    };
    /** NodeTagAdded 事件的字段读取接口。 */
    NodeTagAdded: {
        /** 触发事件的场景，通过 GetPtr() 读取。 */
        readonly Scene: EventPointer<Scene>;
        /** 事件关联的节点，通过 GetPtr() 读取。 */
        readonly Node: EventPointer<Node>;
        /** Tag（tag），通过 GetString() 读取。 */
        readonly Tag: VariantWithString;
    };
    /** NodeTagRemoved 事件的字段读取接口。 */
    NodeTagRemoved: {
        /** 触发事件的场景，通过 GetPtr() 读取。 */
        readonly Scene: EventPointer<Scene>;
        /** 事件关联的节点，通过 GetPtr() 读取。 */
        readonly Node: EventPointer<Node>;
        /** Tag（tag），通过 GetString() 读取。 */
        readonly Tag: VariantWithString;
    };
    /** NodeUpdateContact2D 事件的字段读取接口。 */
    NodeUpdateContact2D: {
        /** 参与碰撞的刚体，通过 GetPtr() 读取。 */
        readonly Body: EventPointer<RigidBody2D>;
        /** 碰撞对方所属的节点，通过 GetPtr() 读取。 */
        readonly OtherNode: EventPointer<Node>;
        /** 碰撞对方的刚体，通过 GetPtr() 读取。 */
        readonly OtherBody: EventPointer<RigidBody2D>;
        /** 碰撞接触点数据（containing position (Vector2), normal (Vector2), negative overlap distance (float). Normal is the same for all points.），通过 GetBuffer() 读取。 */
        readonly Contacts: VariantWithBuffer;
        /** Shape，通过 GetPtr() 读取。 */
        readonly Shape: EventPointer<CollisionShape2D>;
        /** Other shape，通过 GetPtr() 读取。 */
        readonly OtherShape: EventPointer<CollisionShape2D>;
        /** Enabled（in/out），通过 GetBool() 读取。 */
        readonly Enabled: VariantWithBool;
    };
    /** OrientationChanged 事件的字段读取接口。 */
    OrientationChanged: {
        /** Orientation（SDL_DisplayOrientation），通过 GetInt() 读取。 */
        readonly Orientation: VariantWithInt;
    };
    /** ParticleEffectFinished 事件的字段读取接口。 */
    ParticleEffectFinished: {
        /** 事件关联的节点，通过 GetPtr() 读取。 */
        readonly Node: EventPointer<Node>;
        /** Effect，通过 GetPtr() 读取。 */
        readonly Effect: EventPointer<ParticleEffect>;
    };
    /** ParticlesDuration 事件的字段读取接口。 */
    ParticlesDuration: {
        /** 事件关联的节点，通过 GetPtr() 读取。 */
        readonly Node: EventPointer<Node>;
        /** Effect，通过 GetPtr() 读取。 */
        readonly Effect: EventPointer<ParticleEffect2D>;
    };
    /** ParticlesEnd 事件的字段读取接口。 */
    ParticlesEnd: {
        /** 事件关联的节点，通过 GetPtr() 读取。 */
        readonly Node: EventPointer<Node>;
        /** Effect，通过 GetPtr() 读取。 */
        readonly Effect: EventPointer<ParticleEffect2D>;
    };
    /** PhysicsBeginContact2D 事件的字段读取接口。 */
    PhysicsBeginContact2D: {
        /** World，通过 GetPtr() 读取。 */
        readonly World: EventPointer<PhysicsWorld2D>;
        /** Body A，通过 GetPtr() 读取。 */
        readonly BodyA: EventPointer<RigidBody2D>;
        /** Body B，通过 GetPtr() 读取。 */
        readonly BodyB: EventPointer<RigidBody2D>;
        /** Node A，通过 GetPtr() 读取。 */
        readonly NodeA: EventPointer<Node>;
        /** Node B，通过 GetPtr() 读取。 */
        readonly NodeB: EventPointer<Node>;
        /** 碰撞接触点数据（containing position (Vector2), normal (Vector2), negative overlap distance (float). Normal is the same for all points.），通过 GetBuffer() 读取。 */
        readonly Contacts: VariantWithBuffer;
        /** Shape A，通过 GetPtr() 读取。 */
        readonly ShapeA: EventPointer<CollisionShape2D>;
        /** Shape B，通过 GetPtr() 读取。 */
        readonly ShapeB: EventPointer<CollisionShape2D>;
    };
    /** PhysicsCollision 事件的字段读取接口。 */
    PhysicsCollision: {
        /** World，通过 GetPtr() 读取。 */
        readonly World: EventPointer<PhysicsWorld>;
        /** Node A，通过 GetPtr() 读取。 */
        readonly NodeA: EventPointer<Node>;
        /** Node B，通过 GetPtr() 读取。 */
        readonly NodeB: EventPointer<Node>;
        /** Body A，通过 GetPtr() 读取。 */
        readonly BodyA: EventPointer<RigidBody>;
        /** Body B，通过 GetPtr() 读取。 */
        readonly BodyB: EventPointer<RigidBody>;
        /** 是否由触发器产生，通过 GetBool() 读取。 */
        readonly Trigger: VariantWithBool;
        /** 碰撞接触点数据（containing position (Vector3), normal (Vector3), distance (float), impulse (float) for each contact），通过 GetBuffer() 读取。 */
        readonly Contacts: VariantWithBuffer;
    };
    /** PhysicsCollisionEnd 事件的字段读取接口。 */
    PhysicsCollisionEnd: {
        /** World，通过 GetPtr() 读取。 */
        readonly World: EventPointer<PhysicsWorld>;
        /** Node A，通过 GetPtr() 读取。 */
        readonly NodeA: EventPointer<Node>;
        /** Node B，通过 GetPtr() 读取。 */
        readonly NodeB: EventPointer<Node>;
        /** Body A，通过 GetPtr() 读取。 */
        readonly BodyA: EventPointer<RigidBody>;
        /** Body B，通过 GetPtr() 读取。 */
        readonly BodyB: EventPointer<RigidBody>;
        /** 是否由触发器产生，通过 GetBool() 读取。 */
        readonly Trigger: VariantWithBool;
    };
    /** PhysicsCollisionStart 事件的字段读取接口。 */
    PhysicsCollisionStart: {
        /** World，通过 GetPtr() 读取。 */
        readonly World: EventPointer<PhysicsWorld>;
        /** Node A，通过 GetPtr() 读取。 */
        readonly NodeA: EventPointer<Node>;
        /** Node B，通过 GetPtr() 读取。 */
        readonly NodeB: EventPointer<Node>;
        /** Body A，通过 GetPtr() 读取。 */
        readonly BodyA: EventPointer<RigidBody>;
        /** Body B，通过 GetPtr() 读取。 */
        readonly BodyB: EventPointer<RigidBody>;
        /** 是否由触发器产生，通过 GetBool() 读取。 */
        readonly Trigger: VariantWithBool;
        /** 碰撞接触点数据（containing position (Vector3), normal (Vector3), distance (float), impulse (float) for each contact），通过 GetBuffer() 读取。 */
        readonly Contacts: VariantWithBuffer;
    };
    /** PhysicsEndContact2D 事件的字段读取接口。 */
    PhysicsEndContact2D: {
        /** World，通过 GetPtr() 读取。 */
        readonly World: EventPointer<PhysicsWorld2D>;
        /** Body A，通过 GetPtr() 读取。 */
        readonly BodyA: EventPointer<RigidBody2D>;
        /** Body B，通过 GetPtr() 读取。 */
        readonly BodyB: EventPointer<RigidBody2D>;
        /** Node A，通过 GetPtr() 读取。 */
        readonly NodeA: EventPointer<Node>;
        /** Node B，通过 GetPtr() 读取。 */
        readonly NodeB: EventPointer<Node>;
        /** 碰撞接触点数据（containing position (Vector2), normal (Vector2), negative overlap distance (float). Normal is the same for all points.），通过 GetBuffer() 读取。 */
        readonly Contacts: VariantWithBuffer;
        /** Shape A，通过 GetPtr() 读取。 */
        readonly ShapeA: EventPointer<CollisionShape2D>;
        /** Shape B，通过 GetPtr() 读取。 */
        readonly ShapeB: EventPointer<CollisionShape2D>;
    };
    /** PhysicsMotionStates 事件的字段读取接口。 */
    PhysicsMotionStates: {
        /** World，通过 GetPtr() 读取。 */
        readonly World: EventPointer<PhysicsWorld>;
        /** 本次更新的时间间隔，单位为秒，通过 GetFloat() 读取。 */
        readonly TimeStep: VariantWithFloat;
        /** Frame number，通过 GetInt() 读取。 */
        readonly FrameNumber: VariantWithInt;
    };
    /** PhysicsPostStep 事件的字段读取接口。 */
    PhysicsPostStep: {
        /** World，通过 GetPtr() 读取。 */
        readonly World: EventPointer<PhysicsWorld>;
        /** 本次更新的时间间隔，单位为秒，通过 GetFloat() 读取。 */
        readonly TimeStep: VariantWithFloat;
        /** Frame number，通过 GetInt() 读取。 */
        readonly FrameNumber: VariantWithInt;
    };
    /** PhysicsPreStep 事件的字段读取接口。 */
    PhysicsPreStep: {
        /** World，通过 GetPtr() 读取。 */
        readonly World: EventPointer<PhysicsWorld>;
        /** 本次更新的时间间隔，单位为秒，通过 GetFloat() 读取。 */
        readonly TimeStep: VariantWithFloat;
        /** Frame number，通过 GetInt() 读取。 */
        readonly FrameNumber: VariantWithInt;
    };
    /** PhysicsUpdateContact2D 事件的字段读取接口。 */
    PhysicsUpdateContact2D: {
        /** World，通过 GetPtr() 读取。 */
        readonly World: EventPointer<PhysicsWorld2D>;
        /** Body A，通过 GetPtr() 读取。 */
        readonly BodyA: EventPointer<RigidBody2D>;
        /** Body B，通过 GetPtr() 读取。 */
        readonly BodyB: EventPointer<RigidBody2D>;
        /** Node A，通过 GetPtr() 读取。 */
        readonly NodeA: EventPointer<Node>;
        /** Node B，通过 GetPtr() 读取。 */
        readonly NodeB: EventPointer<Node>;
        /** 碰撞接触点数据（containing position (Vector2), normal (Vector2), negative overlap distance (float). Normal is the same for all points.），通过 GetBuffer() 读取。 */
        readonly Contacts: VariantWithBuffer;
        /** Shape A，通过 GetPtr() 读取。 */
        readonly ShapeA: EventPointer<CollisionShape2D>;
        /** Shape B，通过 GetPtr() 读取。 */
        readonly ShapeB: EventPointer<CollisionShape2D>;
        /** Enabled（in/out），通过 GetBool() 读取。 */
        readonly Enabled: VariantWithBool;
    };
    /** PlayerSessionDisconnected 事件的字段读取接口。 */
    PlayerSessionDisconnected: {
        /** 关联的网络连接，通过 GetPtr() 读取。 */
        readonly Connection: EventPointer<Connection>;
        /** User id，通过 GetInt64() 读取。 */
        readonly UserId: VariantWithInt64;
        /** Reconnect timeout（seconds），通过 GetFloat() 读取。 */
        readonly ReconnectTimeout: VariantWithFloat;
    };
    /** PlayerSessionJoined 事件的字段读取接口。 */
    PlayerSessionJoined: {
        /** 关联的网络连接（non-null），通过 GetPtr() 读取。 */
        readonly Connection: EventPointer<Connection>;
        /** User id，通过 GetInt64() 读取。 */
        readonly UserId: VariantWithInt64;
    };
    /** PlayerSessionLeft 事件的字段读取接口。 */
    PlayerSessionLeft: {
        /** User id，通过 GetInt64() 读取。 */
        readonly UserId: VariantWithInt64;
        /** Reason，通过 GetString() 读取。 */
        readonly Reason: VariantWithString;
    };
    /** PlayerSessionReconnected 事件的字段读取接口。 */
    PlayerSessionReconnected: {
        /** 关联的网络连接（non-null），通过 GetPtr() 读取。 */
        readonly Connection: EventPointer<Connection>;
        /** User id，通过 GetInt64() 读取。 */
        readonly UserId: VariantWithInt64;
    };
    /** Positioned 事件的字段读取接口。 */
    Positioned: {
        /** 关联的界面元素，通过 GetPtr() 读取。 */
        readonly Element: EventPointer<UIElement>;
        /** 横坐标，通过 GetInt() 读取。 */
        readonly X: VariantWithInt;
        /** 纵坐标，通过 GetInt() 读取。 */
        readonly Y: VariantWithInt;
    };
    /** PostRenderUpdate 事件的字段读取接口。 */
    PostRenderUpdate: {
        /** 本次更新的时间间隔，单位为秒，通过 GetFloat() 读取。 */
        readonly TimeStep: VariantWithFloat;
    };
    /** 每帧更新结束的字段读取接口。 */
    PostUpdate: {
        /** 本次更新的时间间隔，单位为秒，通过 GetFloat() 读取。 */
        readonly TimeStep: VariantWithFloat;
    };
    /** Pressed 事件的字段读取接口。 */
    Pressed: {
        /** 关联的界面元素，通过 GetPtr() 读取。 */
        readonly Element: EventPointer<UIElement>;
    };
    /** ProgressBarChanged 事件的字段读取接口。 */
    ProgressBarChanged: {
        /** 关联的界面元素，通过 GetPtr() 读取。 */
        readonly Element: EventPointer<UIElement>;
        /** 事件携带的值，通过 GetFloat() 读取。 */
        readonly Value: VariantWithFloat;
    };
    /** Released 事件的字段读取接口。 */
    Released: {
        /** 关联的界面元素，通过 GetPtr() 读取。 */
        readonly Element: EventPointer<UIElement>;
    };
    /** RemoteEventData 事件的字段读取接口。 */
    RemoteEventData: {
        /** 关联的网络连接，通过 GetPtr() 读取。 */
        readonly Connection: EventPointer<Connection>;
    };
    /** RenderPathEvent 事件的字段读取接口。 */
    RenderPathEvent: {
        /** 事件携带的名称，通过 GetString() 读取。 */
        readonly Name: VariantWithString;
        /** 触发事件的场景，通过 GetPtr() 读取。 */
        readonly Scene: EventPointer<Scene>;
        /** Render target，通过 GetPtr() 读取。 */
        readonly RenderTarget: EventPointer<Texture2D>;
    };
    /** RenderUpdate 事件的字段读取接口。 */
    RenderUpdate: {
        /** 本次更新的时间间隔，单位为秒，通过 GetFloat() 读取。 */
        readonly TimeStep: VariantWithFloat;
    };
    /** Resized 事件的字段读取接口。 */
    Resized: {
        /** 关联的界面元素，通过 GetPtr() 读取。 */
        readonly Element: EventPointer<UIElement>;
        /** 当前宽度，通过 GetInt() 读取。 */
        readonly Width: VariantWithInt;
        /** 当前高度，通过 GetInt() 读取。 */
        readonly Height: VariantWithInt;
        /** 水平方向的移动增量，通过 GetInt() 读取。 */
        readonly DX: VariantWithInt;
        /** 垂直方向的移动增量，通过 GetInt() 读取。 */
        readonly DY: VariantWithInt;
    };
    /** ResourceBackgroundLoaded 事件的字段读取接口。 */
    ResourceBackgroundLoaded: {
        /** Resource name，通过 GetString() 读取。 */
        readonly ResourceName: VariantWithString;
        /** Success，通过 GetBool() 读取。 */
        readonly Success: VariantWithBool;
        /** 关联的资源，通过 GetPtr() 读取。 */
        readonly Resource: EventPointer<Resource>;
    };
    /** ResourceNotFound 事件的字段读取接口。 */
    ResourceNotFound: {
        /** Resource name，通过 GetString() 读取。 */
        readonly ResourceName: VariantWithString;
    };
    /** RuntimeDebuggerSelectionChanged 事件的字段读取接口。 */
    RuntimeDebuggerSelectionChanged: {
        /** 事件关联的节点（Selected, can be null），通过 GetPtr() 读取。 */
        readonly Node: EventPointer<Node>;
        /** 事件关联的组件（Selected, can be null），通过 GetPtr() 读取。 */
        readonly Component: EventPointer<Component>;
    };
    /** SDLRawInput 事件的字段读取接口。 */
    SDLRawInput: {
        /** SDL event。 */
        readonly SDLEvent: SDL_Event;
        /** Consumed，通过 GetBool() 读取。 */
        readonly Consumed: VariantWithBool;
    };
    /** SceneDrawableUpdateFinished 事件的字段读取接口。 */
    SceneDrawableUpdateFinished: {
        /** 触发事件的场景，通过 GetPtr() 读取。 */
        readonly Scene: EventPointer<Scene>;
        /** 本次更新的时间间隔，单位为秒，通过 GetFloat() 读取。 */
        readonly TimeStep: VariantWithFloat;
    };
    /** SceneLoadFinished 事件的字段读取接口。 */
    SceneLoadFinished: {
        /** 触发事件的场景，通过 GetPtr() 读取。 */
        readonly Scene: EventPointer<Scene>;
    };
    /** ScenePostUpdate 事件的字段读取接口。 */
    ScenePostUpdate: {
        /** 触发事件的场景，通过 GetPtr() 读取。 */
        readonly Scene: EventPointer<Scene>;
        /** 本次更新的时间间隔，单位为秒，通过 GetFloat() 读取。 */
        readonly TimeStep: VariantWithFloat;
    };
    /** SceneSubsystemUpdate 事件的字段读取接口。 */
    SceneSubsystemUpdate: {
        /** 触发事件的场景，通过 GetPtr() 读取。 */
        readonly Scene: EventPointer<Scene>;
        /** 本次更新的时间间隔，单位为秒，通过 GetFloat() 读取。 */
        readonly TimeStep: VariantWithFloat;
    };
    /** SceneUpdate 事件的字段读取接口。 */
    SceneUpdate: {
        /** 触发事件的场景，通过 GetPtr() 读取。 */
        readonly Scene: EventPointer<Scene>;
        /** 本次更新的时间间隔，单位为秒，通过 GetFloat() 读取。 */
        readonly TimeStep: VariantWithFloat;
    };
    /** ScreenMode 事件的字段读取接口。 */
    ScreenMode: {
        /** 当前宽度，通过 GetInt() 读取。 */
        readonly Width: VariantWithInt;
        /** 当前高度，通过 GetInt() 读取。 */
        readonly Height: VariantWithInt;
        /** Fullscreen，通过 GetBool() 读取。 */
        readonly Fullscreen: VariantWithBool;
        /** Borderless，通过 GetBool() 读取。 */
        readonly Borderless: VariantWithBool;
        /** Resizable，通过 GetBool() 读取。 */
        readonly Resizable: VariantWithBool;
        /** High DPI，通过 GetBool() 读取。 */
        readonly HighDPI: VariantWithBool;
        /** Monitor，通过 GetInt() 读取。 */
        readonly Monitor: VariantWithInt;
        /** Refresh rate，通过 GetInt() 读取。 */
        readonly RefreshRate: VariantWithInt;
    };
    /** ScrollBarChanged 事件的字段读取接口。 */
    ScrollBarChanged: {
        /** 关联的界面元素，通过 GetPtr() 读取。 */
        readonly Element: EventPointer<UIElement>;
        /** 事件携带的值，通过 GetFloat() 读取。 */
        readonly Value: VariantWithFloat;
    };
    /** SelectionChanged 事件的字段读取接口。 */
    SelectionChanged: {
        /** 关联的界面元素，通过 GetPtr() 读取。 */
        readonly Element: EventPointer<UIElement>;
    };
    /** ShaderCompile 事件的字段读取接口。 */
    ShaderCompile: {
        /** 事件携带的名称，通过 GetString() 读取。 */
        readonly Name: VariantWithString;
        /** Short name，通过 GetString() 读取。 */
        readonly ShortName: VariantWithString;
        /** Status，通过 GetInt() 读取。 */
        readonly Status: VariantWithInt;
    };
    /** ShaderUncompress 事件的字段读取接口。 */
    ShaderUncompress: {
        /** 事件携带的名称，通过 GetString() 读取。 */
        readonly Name: VariantWithString;
    };
    /** SliderChanged 事件的字段读取接口。 */
    SliderChanged: {
        /** 关联的界面元素，通过 GetPtr() 读取。 */
        readonly Element: EventPointer<UIElement>;
        /** 事件携带的值，通过 GetFloat() 读取。 */
        readonly Value: VariantWithFloat;
    };
    /** SliderPaged 事件的字段读取接口。 */
    SliderPaged: {
        /** 关联的界面元素，通过 GetPtr() 读取。 */
        readonly Element: EventPointer<UIElement>;
        /** Offset，通过 GetInt() 读取。 */
        readonly Offset: VariantWithInt;
        /** Pressed，通过 GetBool() 读取。 */
        readonly Pressed: VariantWithBool;
    };
    /** SoundFinished 事件的字段读取接口。 */
    SoundFinished: {
        /** 事件关联的节点，通过 GetPtr() 读取。 */
        readonly Node: EventPointer<Node>;
        /** Sound source，通过 GetPtr() 读取。 */
        readonly SoundSource: EventPointer<SoundSource>;
        /** Sound，通过 GetPtr() 读取。 */
        readonly Sound: EventPointer<Sound>;
    };
    /** TemporaryChanged 事件的字段读取接口。 */
    TemporaryChanged: {
        /** Serializable，通过 GetPtr() 读取。 */
        readonly Serializable: EventPointer<Serializable>;
    };
    /** TerrainCreated 事件的字段读取接口。 */
    TerrainCreated: {
        /** 事件关联的节点，通过 GetPtr() 读取。 */
        readonly Node: EventPointer<Node>;
    };
    /** TextChanged 事件的字段读取接口。 */
    TextChanged: {
        /** 关联的界面元素，通过 GetPtr() 读取。 */
        readonly Element: EventPointer<UIElement>;
        /** 事件携带的文本，通过 GetString() 读取。 */
        readonly Text: VariantWithString;
    };
    /** TextEditing 事件的字段读取接口。 */
    TextEditing: {
        /** Composition，通过 GetString() 读取。 */
        readonly Composition: VariantWithString;
        /** Cursor，通过 GetInt() 读取。 */
        readonly Cursor: VariantWithInt;
        /** Selection length，通过 GetInt() 读取。 */
        readonly SelectionLength: VariantWithInt;
    };
    /** TextEntry 事件的字段读取接口。 */
    TextEntry: {
        /** 关联的界面元素，通过 GetPtr() 读取。 */
        readonly Element: EventPointer<UIElement>;
        /** 事件携带的文本（in/out），通过 GetString() 读取。 */
        readonly Text: VariantWithString;
    };
    /** TextFinished 事件的字段读取接口。 */
    TextFinished: {
        /** 关联的界面元素，通过 GetPtr() 读取。 */
        readonly Element: EventPointer<UIElement>;
        /** 事件携带的文本，通过 GetString() 读取。 */
        readonly Text: VariantWithString;
        /** 事件携带的值，通过 GetFloat() 读取。 */
        readonly Value: VariantWithFloat;
    };
    /** TextInput 事件的字段读取接口。 */
    TextInput: {
        /** 事件携带的文本，通过 GetString() 读取。 */
        readonly Text: VariantWithString;
    };
    /** Toggled 事件的字段读取接口。 */
    Toggled: {
        /** 关联的界面元素，通过 GetPtr() 读取。 */
        readonly Element: EventPointer<UIElement>;
        /** State，通过 GetBool() 读取。 */
        readonly State: VariantWithBool;
    };
    /** Touch 事件的字段读取接口。 */
    Touch: {
        /** 关联的界面元素，通过 GetPtr() 读取。 */
        readonly Element: EventPointer<UIElement>;
        /** 横坐标，通过 GetInt() 读取。 */
        readonly X: VariantWithInt;
        /** 纵坐标，通过 GetInt() 读取。 */
        readonly Y: VariantWithInt;
    };
    /** TouchBegin 事件的字段读取接口。 */
    TouchBegin: {
        /** 触摸点编号，通过 GetInt() 读取。 */
        readonly TouchID: VariantWithInt;
        /** 横坐标，通过 GetInt() 读取。 */
        readonly X: VariantWithInt;
        /** 纵坐标，通过 GetInt() 读取。 */
        readonly Y: VariantWithInt;
        /** 触摸压力，通过 GetFloat() 读取。 */
        readonly Pressure: VariantWithFloat;
    };
    /** TouchEnd 事件的字段读取接口。 */
    TouchEnd: {
        /** 触摸点编号，通过 GetInt() 读取。 */
        readonly TouchID: VariantWithInt;
        /** 横坐标，通过 GetInt() 读取。 */
        readonly X: VariantWithInt;
        /** 纵坐标，通过 GetInt() 读取。 */
        readonly Y: VariantWithInt;
        /** Canceled，通过 GetBool() 读取。 */
        readonly Canceled: VariantWithBool;
    };
    /** TouchMove 事件的字段读取接口。 */
    TouchMove: {
        /** 触摸点编号，通过 GetInt() 读取。 */
        readonly TouchID: VariantWithInt;
        /** 横坐标，通过 GetInt() 读取。 */
        readonly X: VariantWithInt;
        /** 纵坐标，通过 GetInt() 读取。 */
        readonly Y: VariantWithInt;
        /** 水平方向的移动增量，通过 GetInt() 读取。 */
        readonly DX: VariantWithInt;
        /** 垂直方向的移动增量，通过 GetInt() 读取。 */
        readonly DY: VariantWithInt;
        /** 触摸压力，通过 GetFloat() 读取。 */
        readonly Pressure: VariantWithFloat;
    };
    /** TransportConnectFailed 事件的字段读取接口。 */
    TransportConnectFailed: {
        /** Address（remote address），通过 GetString() 读取。 */
        readonly Address: VariantWithString;
        /** Port（remote port），通过 GetInt() 读取。 */
        readonly Port: VariantWithInt;
        /** Protocol（protocol name），通过 GetString() 读取。 */
        readonly Protocol: VariantWithString;
        /** Error（error message），通过 GetString() 读取。 */
        readonly Error: VariantWithString;
    };
    /** TransportConnected 事件的字段读取接口。 */
    TransportConnected: {
        /** Address（remote address），通过 GetString() 读取。 */
        readonly Address: VariantWithString;
        /** Port（remote port），通过 GetInt() 读取。 */
        readonly Port: VariantWithInt;
        /** Protocol（protocol name (udp/ws/kcp)），通过 GetString() 读取。 */
        readonly Protocol: VariantWithString;
    };
    /** TransportData 事件的字段读取接口。 */
    TransportData: {
        /** Address（remote address），通过 GetString() 读取。 */
        readonly Address: VariantWithString;
        /** Port（remote port），通过 GetInt() 读取。 */
        readonly Port: VariantWithInt;
        /** Protocol（protocol name），通过 GetString() 读取。 */
        readonly Protocol: VariantWithString;
        /** 事件附加数据（raw data），通过 GetBuffer() 读取。 */
        readonly Data: VariantWithBuffer;
    };
    /** TransportDisconnected 事件的字段读取接口。 */
    TransportDisconnected: {
        /** Address（remote address），通过 GetString() 读取。 */
        readonly Address: VariantWithString;
        /** Port（remote port），通过 GetInt() 读取。 */
        readonly Port: VariantWithInt;
        /** Protocol（protocol name），通过 GetString() 读取。 */
        readonly Protocol: VariantWithString;
        /** Reason（disconnect reason），通过 GetString() 读取。 */
        readonly Reason: VariantWithString;
    };
    /** UIDropFile 事件的字段读取接口。 */
    UIDropFile: {
        /** 涉及的文件名，通过 GetString() 读取。 */
        readonly FileName: VariantWithString;
        /** 关联的界面元素，通过 GetPtr() 读取。 */
        readonly Element: EventPointer<UIElement>;
        /** 横坐标，通过 GetInt() 读取。 */
        readonly X: VariantWithInt;
        /** 纵坐标，通过 GetInt() 读取。 */
        readonly Y: VariantWithInt;
        /** Element X（only if element is non-null），通过 GetInt() 读取。 */
        readonly ElementX: VariantWithInt;
        /** Element Y（only if element is non-null），通过 GetInt() 读取。 */
        readonly ElementY: VariantWithInt;
    };
    /** UIMouseClick 事件的字段读取接口。 */
    UIMouseClick: {
        /** 关联的界面元素，通过 GetPtr() 读取。 */
        readonly Element: EventPointer<UIElement>;
        /** 横坐标，通过 GetInt() 读取。 */
        readonly X: VariantWithInt;
        /** 纵坐标，通过 GetInt() 读取。 */
        readonly Y: VariantWithInt;
        /** 触发事件的按钮编号，通过 GetInt() 读取。 */
        readonly Button: VariantWithInt;
        /** 当前按住的鼠标按钮位掩码，通过 GetInt() 读取。 */
        readonly Buttons: VariantWithInt;
        /** 当前修饰键的位掩码，通过 GetInt() 读取。 */
        readonly Qualifiers: VariantWithInt;
    };
    /** UIMouseClickEnd 事件的字段读取接口。 */
    UIMouseClickEnd: {
        /** 关联的界面元素，通过 GetPtr() 读取。 */
        readonly Element: EventPointer<UIElement>;
        /** Begin element，通过 GetPtr() 读取。 */
        readonly BeginElement: EventPointer<UIElement>;
        /** 横坐标，通过 GetInt() 读取。 */
        readonly X: VariantWithInt;
        /** 纵坐标，通过 GetInt() 读取。 */
        readonly Y: VariantWithInt;
        /** 触发事件的按钮编号，通过 GetInt() 读取。 */
        readonly Button: VariantWithInt;
        /** 当前按住的鼠标按钮位掩码，通过 GetInt() 读取。 */
        readonly Buttons: VariantWithInt;
        /** 当前修饰键的位掩码，通过 GetInt() 读取。 */
        readonly Qualifiers: VariantWithInt;
    };
    /** UIMouseClickReplay 事件的字段读取接口。 */
    UIMouseClickReplay: {
        /** Control（Control id），通过 GetString() 读取。 */
        readonly Control: VariantWithString;
        /** 横坐标，通过 GetInt() 读取。 */
        readonly X: VariantWithInt;
        /** 纵坐标，通过 GetInt() 读取。 */
        readonly Y: VariantWithInt;
        /** 触发事件的按钮编号，通过 GetInt() 读取。 */
        readonly Button: VariantWithInt;
        /** 当前按住的鼠标按钮位掩码，通过 GetInt() 读取。 */
        readonly Buttons: VariantWithInt;
        /** 当前修饰键的位掩码，通过 GetInt() 读取。 */
        readonly Qualifiers: VariantWithInt;
    };
    /** UIMouseClickReplayPlay 事件的字段读取接口。 */
    UIMouseClickReplayPlay: {
        /** Control（Control id），通过 GetString() 读取。 */
        readonly Control: VariantWithString;
        /** 横坐标，通过 GetInt() 读取。 */
        readonly X: VariantWithInt;
        /** 纵坐标，通过 GetInt() 读取。 */
        readonly Y: VariantWithInt;
        /** 触发事件的按钮编号，通过 GetInt() 读取。 */
        readonly Button: VariantWithInt;
        /** 当前按住的鼠标按钮位掩码，通过 GetInt() 读取。 */
        readonly Buttons: VariantWithInt;
        /** 当前修饰键的位掩码，通过 GetInt() 读取。 */
        readonly Qualifiers: VariantWithInt;
    };
    /** UIMouseClicked 事件的字段读取接口。 */
    UIMouseClicked: {
        /** 关联的界面元素，通过 GetPtr() 读取。 */
        readonly Element: EventPointer<UIElement>;
        /** Begin element，通过 GetPtr() 读取。 */
        readonly BeginElement: EventPointer<UIElement>;
        /** 横坐标，通过 GetInt() 读取。 */
        readonly X: VariantWithInt;
        /** 纵坐标，通过 GetInt() 读取。 */
        readonly Y: VariantWithInt;
        /** 触发事件的按钮编号，通过 GetInt() 读取。 */
        readonly Button: VariantWithInt;
        /** 当前按住的鼠标按钮位掩码，通过 GetInt() 读取。 */
        readonly Buttons: VariantWithInt;
        /** 当前修饰键的位掩码，通过 GetInt() 读取。 */
        readonly Qualifiers: VariantWithInt;
    };
    /** UIMouseDoubleClick 事件的字段读取接口。 */
    UIMouseDoubleClick: {
        /** 关联的界面元素，通过 GetPtr() 读取。 */
        readonly Element: EventPointer<UIElement>;
        /** 横坐标，通过 GetInt() 读取。 */
        readonly X: VariantWithInt;
        /** 纵坐标，通过 GetInt() 读取。 */
        readonly Y: VariantWithInt;
        /** X begin，通过 GetInt() 读取。 */
        readonly XBegin: VariantWithInt;
        /** Y begin，通过 GetInt() 读取。 */
        readonly YBegin: VariantWithInt;
        /** 触发事件的按钮编号，通过 GetInt() 读取。 */
        readonly Button: VariantWithInt;
        /** 当前按住的鼠标按钮位掩码，通过 GetInt() 读取。 */
        readonly Buttons: VariantWithInt;
        /** 当前修饰键的位掩码，通过 GetInt() 读取。 */
        readonly Qualifiers: VariantWithInt;
    };
    /** UIMouseEnter 事件的字段读取接口。 */
    UIMouseEnter: {
        /** 关联的界面元素，通过 GetPtr() 读取。 */
        readonly Element: EventPointer<UIElement>;
    };
    /** UIMouseLeave 事件的字段读取接口。 */
    UIMouseLeave: {
        /** 关联的界面元素，通过 GetPtr() 读取。 */
        readonly Element: EventPointer<UIElement>;
    };
    /** UIMouseRealClick 事件的字段读取接口。 */
    UIMouseRealClick: {
        /** 关联的界面元素，通过 GetPtr() 读取。 */
        readonly Element: EventPointer<UIElement>;
        /** 横坐标，通过 GetInt() 读取。 */
        readonly X: VariantWithInt;
        /** 纵坐标，通过 GetInt() 读取。 */
        readonly Y: VariantWithInt;
        /** 触发事件的按钮编号，通过 GetInt() 读取。 */
        readonly Button: VariantWithInt;
        /** 当前按住的鼠标按钮位掩码，通过 GetInt() 读取。 */
        readonly Buttons: VariantWithInt;
        /** 当前修饰键的位掩码，通过 GetInt() 读取。 */
        readonly Qualifiers: VariantWithInt;
    };
    /** UnhandledKey 事件的字段读取接口。 */
    UnhandledKey: {
        /** 关联的界面元素，通过 GetPtr() 读取。 */
        readonly Element: EventPointer<UIElement>;
        /** 按键的逻辑键码，可与 KEY_* 常量比较，通过 GetInt() 读取。 */
        readonly Key: VariantWithInt;
        /** 当前按住的鼠标按钮位掩码，通过 GetInt() 读取。 */
        readonly Buttons: VariantWithInt;
        /** 当前修饰键的位掩码，通过 GetInt() 读取。 */
        readonly Qualifiers: VariantWithInt;
    };
    /** UnknownResourceType 事件的字段读取接口。 */
    UnknownResourceType: {
        /** Resource type，通过 GetStringHash() 读取。 */
        readonly ResourceType: VariantWithStringHash;
    };
    /** 每帧更新时通过 TimeStep.GetFloat() 读取帧间隔（秒）。 */
    Update: {
        /** 本次更新的时间间隔，单位为秒，通过 GetFloat() 读取。 */
        readonly TimeStep: VariantWithFloat;
    };
    /** UpdateSmoothing 事件的字段读取接口。 */
    UpdateSmoothing: {
        /** Constant，通过 GetFloat() 读取。 */
        readonly Constant: VariantWithFloat;
        /** Squared snap threshold，通过 GetFloat() 读取。 */
        readonly SquaredSnapThreshold: VariantWithFloat;
    };
    /** UserStat 事件的字段读取接口。 */
    UserStat: {
        /** Type（stat type (e.g. "DownloadError")），通过 GetString() 读取。 */
        readonly Type: VariantWithString;
        /** Arg（stat argument (free-form)），通过 GetString() 读取。 */
        readonly Arg: VariantWithString;
    };
    /** ViewBuffersReady 事件的字段读取接口。 */
    ViewBuffersReady: {
        /** 事件关联的 View。 */
        readonly View: View;
        /** Texture，通过 GetPtr() 读取。 */
        readonly Texture: EventPointer<Texture>;
        /** Surface。 */
        readonly Surface: RenderSurface;
        /** 触发事件的场景，通过 GetPtr() 读取。 */
        readonly Scene: EventPointer<Scene>;
        /** 当前渲染相机，通过 GetPtr() 读取。 */
        readonly Camera: EventPointer<Camera>;
    };
    /** ViewChanged 事件的字段读取接口。 */
    ViewChanged: {
        /** 关联的界面元素，通过 GetPtr() 读取。 */
        readonly Element: EventPointer<UIElement>;
        /** 横坐标，通过 GetInt() 读取。 */
        readonly X: VariantWithInt;
        /** 纵坐标，通过 GetInt() 读取。 */
        readonly Y: VariantWithInt;
    };
    /** ViewGlobalShaderParameters 事件的字段读取接口。 */
    ViewGlobalShaderParameters: {
        /** 事件关联的 View。 */
        readonly View: View;
        /** Texture，通过 GetPtr() 读取。 */
        readonly Texture: EventPointer<Texture>;
        /** Surface。 */
        readonly Surface: RenderSurface;
        /** 触发事件的场景，通过 GetPtr() 读取。 */
        readonly Scene: EventPointer<Scene>;
        /** 当前渲染相机，通过 GetPtr() 读取。 */
        readonly Camera: EventPointer<Camera>;
    };
    /** VisibleChanged 事件的字段读取接口。 */
    VisibleChanged: {
        /** 关联的界面元素，通过 GetPtr() 读取。 */
        readonly Element: EventPointer<UIElement>;
        /** Visible，通过 GetBool() 读取。 */
        readonly Visible: VariantWithBool;
    };
    /** VoxelAssemblyMemberDetached 事件的字段读取接口。 */
    VoxelAssemblyMemberDetached: {
        /** Assembly，通过 GetPtr() 读取。 */
        readonly Assembly: EventPointer<VoxelAssembly>;
        /** Volume（detached），通过 GetPtr() 读取。 */
        readonly Volume: EventPointer<VoxelVolume>;
        /** Force（last member reaction force），通过 GetVector3() 读取。 */
        readonly Force: VariantWithVector3;
        /** Torque（last member reaction torque），通过 GetVector3() 读取。 */
        readonly Torque: VariantWithVector3;
        /** Break factor，通过 GetFloat() 读取。 */
        readonly BreakFactor: VariantWithFloat;
        /** Reason（Manual or StressBreak）。 */
        readonly Reason: Variant;
    };
    /** VoxelAssemblyRootChanged 事件的字段读取接口。 */
    VoxelAssemblyRootChanged: {
        /** Assembly，通过 GetPtr() 读取。 */
        readonly Assembly: EventPointer<VoxelAssembly>;
        /** Old root，通过 GetPtr() 读取。 */
        readonly OldRoot: EventPointer<VoxelVolume>;
        /** New root，通过 GetPtr() 读取。 */
        readonly NewRoot: EventPointer<VoxelVolume>;
    };
    /** VoxelContact 事件的字段读取接口。 */
    VoxelContact: {
        /** Volume A（or null (test body)），通过 GetPtr() 读取。 */
        readonly VolumeA: EventPointer<VoxelVolume>;
        /** Volume B（or null），通过 GetPtr() 读取。 */
        readonly VolumeB: EventPointer<VoxelVolume>;
        /** 事件发生的位置（world-space contact point），通过 GetVector3() 读取。 */
        readonly Position: VariantWithVector3;
        /** Velocity（closing speed along the contact normal），通过 GetFloat() 读取。 */
        readonly Velocity: VariantWithFloat;
    };
    /** VoxelContentReady 事件的字段读取接口。 */
    VoxelContentReady: {
        /** Volume，通过 GetPtr() 读取。 */
        readonly Volume: EventPointer<VoxelVolume>;
        /** Collision ready，通过 GetBool() 读取。 */
        readonly CollisionReady: VariantWithBool;
    };
    /** VoxelDamaged 事件的字段读取接口。 */
    VoxelDamaged: {
        /** Volume，通过 GetPtr() 读取。 */
        readonly Volume: EventPointer<VoxelVolume>;
        /** 事件发生的位置（world-space damage centre），通过 GetVector3() 读取。 */
        readonly Position: VariantWithVector3;
        /** Radius（nominal damage radius），通过 GetFloat() 读取。 */
        readonly Radius: VariantWithFloat;
        /** Removed（voxels destroyed），通过 GetInt() 读取。 */
        readonly Removed: VariantWithInt;
        /** Material（dominant removed palette index），通过 GetInt() 读取。 */
        readonly Material: VariantWithInt;
    };
    /** VoxelFragmentFrozen 事件的字段读取接口。 */
    VoxelFragmentFrozen: {
        /** Volume，通过 GetPtr() 读取。 */
        readonly Volume: EventPointer<VoxelVolume>;
        /** 事件发生的位置（world position of its node），通过 GetVector3() 读取。 */
        readonly Position: VariantWithVector3;
    };
    /** VoxelInitialSyncFinished 事件的字段读取接口。 */
    VoxelInitialSyncFinished: {
        /** World，通过 GetPtr() 读取。 */
        readonly World: EventPointer<VoxelPhysicsWorld>;
    };
    /** VoxelSevered 事件的字段读取接口。 */
    VoxelSevered: {
        /** Volume（the parent），通过 GetPtr() 读取。 */
        readonly Volume: EventPointer<VoxelVolume>;
        /** Fragment（the severed piece），通过 GetPtr() 读取。 */
        readonly Fragment: EventPointer<VoxelVolume>;
        /** Voxels（voxels in the piece），通过 GetInt() 读取。 */
        readonly Voxels: VariantWithInt;
        /** Anchored（true = stayed standing as static），通过 GetBool() 读取。 */
        readonly Anchored: VariantWithBool;
    };
    /** VoxelSyncFailed 事件的字段读取接口。 */
    VoxelSyncFailed: {
        /** Reason，通过 GetString() 读取。 */
        readonly Reason: VariantWithString;
    };
    /** WindowPos 事件的字段读取接口。 */
    WindowPos: {
        /** 横坐标，通过 GetInt() 读取。 */
        readonly X: VariantWithInt;
        /** 纵坐标，通过 GetInt() 读取。 */
        readonly Y: VariantWithInt;
    };
    /** WorldPartitionReady 事件的字段读取接口。 */
    WorldPartitionReady: {
        /** 事件关联的组件，通过 GetPtr() 读取。 */
        readonly Component: EventPointer<WorldPartitionComponent>;
    };
}
/** 接收事件名和按需读取的字段集合。 */
type FieldCallback<K extends keyof EventFields> = (this: void, event: K, fields: EventFields[K]) => void;
/**
 * 订阅事件并按需读取字段。用字段的 GetFloat、GetInt 或 GetPtr 等方法取得实际值。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare function SubscribeToEventFields<K extends keyof EventFields>(...args: [eventName: K, callback: FieldCallback<K>, sender?: Node]): void;
/** 订阅事件并按需读取字段。用字段的 GetFloat、GetInt 或 GetPtr 等方法取得实际值。 */
export declare function SubscribeToEventFields<K extends keyof EventFields>(...args: [eventName: K, callback: FieldCallback<K>, sender: Scene]): void;
/** 订阅事件并按需读取字段。用字段的 GetFloat、GetInt 或 GetPtr 等方法取得实际值。 */
export declare function SubscribeToEventFields<K extends keyof EventFields>(...args: [eventName: K, callback: FieldCallback<K>, sender: Component]): void;
/** 订阅事件并按需读取字段。用字段的 GetFloat、GetInt 或 GetPtr 等方法取得实际值。 */
export declare function SubscribeToEventFields<K extends keyof EventFields>(...args: [eventName: K, callback: FieldCallback<K>, sender: UIElement]): void;
/**
 * 按字符串订阅事件，回调接收事件名和 VariantMap 参数表。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare function SubscribeToNamedEvent(name: string, callback: (this: void, name: string, values: VariantMap) => void, sender?: Node): void;
export {};
