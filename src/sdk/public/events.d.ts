import * as ApiResources from './resources.js';
import { Option } from 'static-oop-for-aot';
import { type Animation, type ObjectAnimation, type ParticleEffect, type ParticleEffect2D, type Resource, type Sound, type Texture, type Texture2D, type Variant, type VariantMap, type VectorBuffer } from './resources.js';
import { type AnimationState, type Camera, type CollisionShape2D, type Component, type CrowdAgent, type Drawable, type NavigationMesh, type Node, type Obstacle, type PhysicsWorld, type PhysicsWorld2D, type RigidBody, type RigidBody2D, type Scene, type SoundSource, type UIElement, type VoxelAssembly, type VoxelPhysicsWorld, type VoxelVolume, type WorldPartitionComponent } from './scene.js';
import { type IntVector2, StringHash, type Vector3 } from './math.js';
import { type RenderSurface } from './rendering.js';
import { type Connection, type DbConnection } from './services.js';
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class ViewInstance {
    private constructor();
    equals(other: View): boolean;
}
export type View = ViewInstance;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class SDL_EventInstance {
    private constructor();
    equals(other: SDL_Event): boolean;
}
export type SDL_Event = SDL_EventInstance;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class SerializableInstance {
    private constructor();
    get temporary(): boolean;
    set temporary(value: boolean);
    SetTemporary(enable: boolean): void;
    IsTemporary(): boolean;
    SetInterceptNetworkUpdate(attributeName: string, enable: boolean): void;
    GetInterceptNetworkUpdate(attributeName: string): boolean;
    ApplyAttributes(): void;
    GetAttribute(index: number): Variant;
    GetAttributeDefault(index: number): Variant;
    GetNumAttributes(): number;
    SetAttribute(index: number, value: ApiResources.VariantInstance): boolean;
    SetAttributeByName(name: string, value: ApiResources.VariantInstance): boolean;
    GetAttributeByName(name: string): ApiResources.VariantInstance;
    GetAttributeDefaultByName(name: string): ApiResources.VariantInstance;
}
export type Serializable = SerializableInstance;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export interface EventData {
    AnimationAllStoppingEvent: {
        readonly Node: AnimationState;
    };
    AnimationControllerPostUpdate: {
        readonly Node: Node;
        readonly TimeStep: number;
    };
    AnimationControllerPreUpdate: {
        readonly Node: Node;
        readonly TimeStep: number;
    };
    AnimationFinished: {
        readonly Node: Node;
        readonly Animation: Animation;
        readonly Name: string;
        readonly Looped: boolean;
    };
    AnimationFinishedEventEx: {
        readonly Node: Node;
        readonly State: AnimationState;
        readonly HandleHash: StringHash;
        readonly NameHash: StringHash;
        readonly Completed: boolean;
        readonly Animation: Animation;
        readonly Name: string;
        readonly Looped: boolean;
    };
    AnimationSuppressedEvent: {
        readonly Node: Node;
        readonly HandleHash: StringHash;
        readonly NameHash: StringHash;
        readonly Occluded: boolean;
    };
    AnimationTrigger: {
        readonly Node: Node;
        readonly Animation: Animation;
        readonly Name: string;
        readonly Time: number;
        readonly Data: Variant;
    };
    AnimationUpdate: {
        readonly Scene: Scene;
        readonly TimeStep: number;
    };
    AppDidEnterBackground: never;
    AppDidEnterForebackground: never;
    AppLowMemory: never;
    AppTerminating: never;
    AppWillEnterBackground: never;
    AppWillEnterForeground: never;
    AsyncExecFinished: {
        readonly RequestID: number;
        readonly ExitCode: number;
    };
    AsyncLoadFinished: {
        readonly Scene: Scene;
    };
    AsyncLoadProgress: {
        readonly Scene: Scene;
        readonly Progress: number;
        readonly LoadedNodes: number;
        readonly TotalNodes: number;
        readonly LoadedResources: number;
        readonly TotalResources: number;
    };
    AttributeAnimationAdded: {
        readonly ObjectAnimation: ObjectAnimation;
        readonly AttributeAnimationName: string;
    };
    AttributeAnimationRemoved: {
        readonly ObjectAnimation: ObjectAnimation;
        readonly AttributeAnimationName: string;
    };
    AttributeAnimationUpdate: {
        readonly Scene: Scene;
        readonly TimeStep: number;
    };
    BeforeBeginFrame: {
        readonly FrameNumber: number;
        readonly TimeStep: number;
    };
    BeforeRestartGame: never;
    BeginAllViewRender: never;
    BeginFrame: {
        readonly FrameNumber: number;
        readonly TimeStep: number;
    };
    BeginRendering: never;
    BeginReplayFrame: {
        readonly FrameNumber: number;
        readonly TimeStep: number;
    };
    BeginViewRender: {
        readonly View: View;
        readonly Texture: Texture;
        readonly Surface: RenderSurface;
        readonly Scene: Scene;
        readonly Camera: Camera;
    };
    BeginViewUpdate: {
        readonly View: View;
        readonly Texture: Texture;
        readonly Surface: RenderSurface;
        readonly Scene: Scene;
        readonly Camera: Camera;
    };
    BoneHierarchyCreated: {
        readonly Node: Node;
    };
    ChangeLanguage: never;
    Click: {
        readonly Element: UIElement;
        readonly X: number;
        readonly Y: number;
        readonly Button: number;
        readonly Buttons: number;
        readonly Qualifiers: number;
    };
    ClickEnd: {
        readonly Element: UIElement;
        readonly BeginElement: UIElement;
        readonly X: number;
        readonly Y: number;
        readonly Button: number;
        readonly Buttons: number;
        readonly Qualifiers: number;
    };
    ClientConnected: {
        readonly Connection: Connection;
    };
    ClientDisconnected: {
        readonly Connection: Connection;
    };
    ClientIdentity: {
        readonly Connection: Connection;
        readonly Allow: boolean;
    };
    ClientIdentityAccepted: {
        readonly Connection: Connection;
    };
    ClientSceneLoaded: {
        readonly Connection: Connection;
    };
    ComponentAdded: {
        readonly Scene: Scene;
        readonly Node: Node;
        readonly Component: Component;
    };
    ComponentCloned: {
        readonly Scene: Scene;
        readonly Component: Component;
        readonly CloneComponent: Component;
    };
    ComponentEnabledChanged: {
        readonly Scene: Scene;
        readonly Node: Node;
        readonly Component: Component;
    };
    ComponentRemoved: {
        readonly Scene: Scene;
        readonly Node: Node;
        readonly Component: Component;
    };
    ComputeDispatchFailed: {
        readonly Shader: string;
        readonly Sequence: number;
        readonly Error: string;
    };
    ConnectFailed: never;
    ConsoleCommand: {
        readonly Command: string;
        readonly Id: string;
    };
    CrowdAgentFailure: {
        readonly Node: Node;
        readonly CrowdAgent: CrowdAgent;
        readonly Position: Vector3;
        readonly Velocity: Vector3;
        readonly CrowdAgentState: number;
        readonly CrowdTargetState: number;
    };
    CrowdAgentFormation: {
        readonly Node: Node;
        readonly CrowdAgent: CrowdAgent;
        readonly Index: number;
        readonly Size: number;
        readonly Position: Vector3;
    };
    CrowdAgentNodeFailure: {
        readonly Node: Node;
        readonly CrowdAgent: CrowdAgent;
        readonly Position: Vector3;
        readonly Velocity: Vector3;
        readonly CrowdAgentState: number;
        readonly CrowdTargetState: number;
    };
    CrowdAgentNodeFormation: {
        readonly Node: Node;
        readonly CrowdAgent: CrowdAgent;
        readonly Index: number;
        readonly Size: number;
        readonly Position: Vector3;
    };
    CrowdAgentNodeReposition: {
        readonly Node: Node;
        readonly CrowdAgent: CrowdAgent;
        readonly Position: Vector3;
        readonly Velocity: Vector3;
        readonly Arrived: boolean;
        readonly TimeStep: number;
    };
    CrowdAgentNodeStateChanged: {
        readonly Node: Node;
        readonly CrowdAgent: CrowdAgent;
        readonly Position: Vector3;
        readonly Velocity: Vector3;
        readonly CrowdAgentState: number;
        readonly CrowdTargetState: number;
    };
    CrowdAgentReposition: {
        readonly Node: Node;
        readonly CrowdAgent: CrowdAgent;
        readonly Position: Vector3;
        readonly Velocity: Vector3;
        readonly Arrived: boolean;
        readonly TimeStep: number;
    };
    CrowdAgentStateChanged: {
        readonly Node: Node;
        readonly CrowdAgent: CrowdAgent;
        readonly Position: Vector3;
        readonly Velocity: Vector3;
        readonly CrowdAgentState: number;
        readonly CrowdTargetState: number;
    };
    CustomValue: never;
    DbCursor: {
        readonly DbConnection: DbConnection;
        readonly SQL: string;
        readonly NumCols: number;
        readonly ColValues: ReadonlyArray<Variant>;
        readonly ColHeaders: ReadonlyArray<string>;
        readonly Filter: boolean;
        readonly Abort: boolean;
    };
    Defocused: {
        readonly Element: UIElement;
    };
    DeviceLost: never;
    DeviceReset: never;
    DiskQuotaExceeded: {
        readonly Path: string;
    };
    DoubleClick: {
        readonly Element: UIElement;
        readonly X: number;
        readonly Y: number;
        readonly XBegin: number;
        readonly YBegin: number;
        readonly Button: number;
        readonly Buttons: number;
        readonly Qualifiers: number;
    };
    DragBegin: {
        readonly Element: UIElement;
        readonly X: number;
        readonly Y: number;
        readonly ElementX: number;
        readonly ElementY: number;
        readonly Buttons: number;
        readonly NumButtons: number;
    };
    DragCancel: {
        readonly Element: UIElement;
        readonly X: number;
        readonly Y: number;
        readonly ElementX: number;
        readonly ElementY: number;
        readonly Buttons: number;
        readonly NumButtons: number;
    };
    DragDropFinish: {
        readonly Source: UIElement;
        readonly Target: UIElement;
        readonly Accept: boolean;
    };
    DragDropTest: {
        readonly Source: UIElement;
        readonly Target: UIElement;
        readonly Accept: boolean;
    };
    DragEnd: {
        readonly Element: UIElement;
        readonly X: number;
        readonly Y: number;
        readonly ElementX: number;
        readonly ElementY: number;
        readonly Buttons: number;
        readonly NumButtons: number;
    };
    DragMove: {
        readonly Element: UIElement;
        readonly X: number;
        readonly Y: number;
        readonly DX: number;
        readonly DY: number;
        readonly ElementX: number;
        readonly ElementY: number;
        readonly Buttons: number;
        readonly NumButtons: number;
    };
    DrawableBatchesChanged: {
        readonly Drawable: Drawable;
    };
    DropFile: {
        readonly FileName: string;
    };
    DumpTest: never;
    ElementAdded: {
        readonly Root: UIElement;
        readonly Parent: UIElement;
        readonly Element: UIElement;
    };
    ElementRemoved: {
        readonly Root: UIElement;
        readonly Parent: UIElement;
        readonly Element: UIElement;
    };
    EndAllViewsRender: never;
    EndFrame: never;
    EndRendering: never;
    EndViewRender: {
        readonly View: View;
        readonly Texture: Texture;
        readonly Surface: RenderSurface;
        readonly Scene: Scene;
        readonly Camera: Camera;
    };
    EndViewUpdate: {
        readonly View: View;
        readonly Texture: Texture;
        readonly Surface: RenderSurface;
        readonly Scene: Scene;
        readonly Camera: Camera;
    };
    ExitRequested: never;
    FileChanged: {
        readonly FileName: string;
        readonly ResourceName: string;
    };
    FileSelected: {
        readonly FileName: string;
        readonly Filter: string;
        readonly OK: boolean;
    };
    FinishResources: never;
    FocusChanged: {
        readonly Element: UIElement;
        readonly ClickedElement: UIElement;
    };
    Focused: {
        readonly Element: UIElement;
        readonly ByKey: boolean;
    };
    FrameIdle: {
        readonly Budget: number;
    };
    GPUHandleChanged: never;
    GameSessionStarted: {
        readonly IsReconnect: boolean;
        readonly SessionId: string;
    };
    GestureInput: {
        readonly GestureID: number;
        readonly CenterX: number;
        readonly CenterY: number;
        readonly NumFingers: number;
        readonly Error: number;
    };
    GestureRecorded: {
        readonly GestureID: number;
    };
    HoverBegin: {
        readonly Element: UIElement;
        readonly X: number;
        readonly Y: number;
        readonly ElementX: number;
        readonly ElementY: number;
    };
    HoverEnd: {
        readonly Element: UIElement;
    };
    IKEffectorTargetChanged: {
        readonly EffectorNode: Node;
        readonly TargetNode: Node;
    };
    InputBegin: never;
    InputEnd: never;
    InputFocus: {
        readonly Focus: boolean;
        readonly Minimized: boolean;
    };
    InputReset: never;
    InterceptNetworkUpdate: {
        readonly Serializable: Serializable;
        readonly TimeStamp: number;
        readonly Index: number;
        readonly Name: string;
        readonly Value: Variant;
    };
    ItemClicked: {
        readonly Element: UIElement;
        readonly Item: UIElement;
        readonly Selection: number;
        readonly Button: number;
        readonly Buttons: number;
        readonly Qualifiers: number;
    };
    ItemDeselected: {
        readonly Element: UIElement;
        readonly Selection: number;
    };
    ItemDoubleClicked: {
        readonly Element: UIElement;
        readonly Item: UIElement;
        readonly Selection: number;
        readonly Button: number;
        readonly Buttons: number;
        readonly Qualifiers: number;
    };
    ItemSelected: {
        readonly Element: UIElement;
        readonly Selection: number;
    };
    JoystickAxisMove: {
        readonly JoystickID: number;
        readonly Button: number;
        readonly Position: number;
    };
    JoystickButtonDown: {
        readonly JoystickID: number;
        readonly Button: number;
    };
    JoystickButtonUp: {
        readonly JoystickID: number;
        readonly Button: number;
    };
    JoystickConnected: {
        readonly JoystickID: number;
    };
    JoystickDisconnected: {
        readonly JoystickID: number;
    };
    JoystickHatMove: {
        readonly JoystickID: number;
        readonly Button: number;
        readonly Position: number;
    };
    KeyDown: {
        readonly Key: number;
        readonly Scancode: number;
        readonly Buttons: number;
        readonly Qualifiers: number;
        readonly Repeat: boolean;
    };
    KeyUp: {
        readonly Key: number;
        readonly Scancode: number;
        readonly Buttons: number;
        readonly Qualifiers: number;
    };
    LayoutUpdated: {
        readonly Element: UIElement;
    };
    LoadFailed: {
        readonly ResourceName: string;
    };
    LogMessage: {
        readonly Message: string;
        readonly Level: number;
        readonly CustomLog: string;
    };
    MenuSelected: {
        readonly Element: UIElement;
    };
    MergeLight: never;
    MessageACK: {
        readonly OK: boolean;
    };
    ModalChanged: {
        readonly Element: UIElement;
        readonly Modal: boolean;
    };
    MouseButtonDown: {
        readonly X: number;
        readonly Y: number;
        readonly Button: number;
        readonly Buttons: number;
        readonly Qualifiers: number;
    };
    MouseButtonUp: {
        readonly X: number;
        readonly Y: number;
        readonly Button: number;
        readonly Buttons: number;
        readonly Qualifiers: number;
    };
    MouseModeChanged: {
        readonly Mode: number;
        readonly MouseLocked: boolean;
    };
    MouseMove: {
        readonly X: number;
        readonly Y: number;
        readonly DX: number;
        readonly DY: number;
        readonly Buttons: number;
        readonly Qualifiers: number;
    };
    MouseVisibleChanged: {
        readonly Visible: boolean;
    };
    MouseWheel: {
        readonly Wheel: number;
        readonly Buttons: number;
        readonly Qualifiers: number;
    };
    MultiGesture: {
        readonly CenterX: number;
        readonly CenterY: number;
        readonly NumFingers: number;
        readonly DTheta: number;
        readonly DDist: number;
    };
    NameChanged: {
        readonly Element: UIElement;
    };
    NanoVGRender: never;
    NavigationAllTilesRemoved: {
        readonly Node: Node;
        readonly Mesh: NavigationMesh;
    };
    NavigationAreaRebuilt: {
        readonly Node: Node;
        readonly Mesh: NavigationMesh;
        readonly BoundsMin: Vector3;
        readonly BoundsMax: Vector3;
    };
    NavigationMeshRebuilt: {
        readonly Node: Node;
        readonly Mesh: NavigationMesh;
    };
    NavigationObstacleAdded: {
        readonly Node: Node;
        readonly Obstacle: Obstacle;
        readonly Position: Vector3;
        readonly Radius: number;
        readonly Height: number;
    };
    NavigationObstacleRemoved: {
        readonly Node: Node;
        readonly Obstacle: Obstacle;
        readonly Position: Vector3;
        readonly Radius: number;
        readonly Height: number;
    };
    NavigationTileAdded: {
        readonly Node: Node;
        readonly Mesh: NavigationMesh;
        readonly Tile: IntVector2;
    };
    NavigationTileRemoved: {
        readonly Node: Node;
        readonly Mesh: NavigationMesh;
        readonly Tile: IntVector2;
    };
    NetworkBanned: never;
    NetworkHostDiscovered: {
        readonly Address: string;
        readonly Port: number;
        readonly Beacon: Option<VariantMap>;
    };
    NetworkInvalidPassword: never;
    NetworkMessage: {
        readonly Connection: Connection;
        readonly MessageID: number;
        readonly Data: VectorBuffer;
    };
    NetworkNatMasterConnectionFailed: {
        readonly Address: string;
        readonly Port: number;
    };
    NetworkNatMasterConnectionSucceeded: {
        readonly Address: string;
        readonly Port: number;
    };
    NetworkNatPunchtroughFailed: {
        readonly Address: string;
        readonly Port: number;
    };
    NetworkNatPunchtroughSucceeded: {
        readonly Address: string;
        readonly Port: number;
    };
    NetworkReconnected: never;
    NetworkReconnecting: never;
    NetworkSceneLoadFailed: {
        readonly Connection: Connection;
    };
    NetworkUpdate: never;
    NetworkUpdateSent: never;
    NodeAdded: {
        readonly Scene: Scene;
        readonly Parent: Node;
        readonly Node: Node;
    };
    NodeBeginContact2D: {
        readonly Body: RigidBody2D;
        readonly OtherNode: Node;
        readonly OtherBody: RigidBody2D;
        readonly Contacts: VectorBuffer;
        readonly Shape: CollisionShape2D;
        readonly OtherShape: CollisionShape2D;
    };
    NodeCloned: {
        readonly Scene: Scene;
        readonly Node: Node;
        readonly CloneNode: Node;
    };
    NodeCollision: {
        readonly Node: Node;
        readonly Body: RigidBody;
        readonly OtherNode: Node;
        readonly OtherBody: RigidBody;
        readonly Trigger: boolean;
        readonly Contacts: VectorBuffer;
    };
    NodeCollisionEnd: {
        readonly Node: Node;
        readonly Body: RigidBody;
        readonly OtherNode: Node;
        readonly OtherBody: RigidBody;
        readonly Trigger: boolean;
    };
    NodeCollisionStart: {
        readonly Node: Node;
        readonly Body: RigidBody;
        readonly OtherNode: Node;
        readonly OtherBody: RigidBody;
        readonly Trigger: boolean;
        readonly Contacts: VectorBuffer;
    };
    NodeEnabledChanged: {
        readonly Scene: Scene;
        readonly Node: Node;
    };
    NodeEndContact2D: {
        readonly Body: RigidBody2D;
        readonly OtherNode: Node;
        readonly OtherBody: RigidBody2D;
        readonly Contacts: VectorBuffer;
        readonly Shape: CollisionShape2D;
        readonly OtherShape: CollisionShape2D;
    };
    NodeNameChanged: {
        readonly Scene: Scene;
        readonly Node: Node;
    };
    NodeRemoved: {
        readonly Scene: Scene;
        readonly Parent: Node;
        readonly Node: Node;
    };
    NodeTagAdded: {
        readonly Scene: Scene;
        readonly Node: Node;
        readonly Tag: string;
    };
    NodeTagRemoved: {
        readonly Scene: Scene;
        readonly Node: Node;
        readonly Tag: string;
    };
    NodeUpdateContact2D: {
        readonly Body: RigidBody2D;
        readonly OtherNode: Node;
        readonly OtherBody: RigidBody2D;
        readonly Contacts: VectorBuffer;
        readonly Shape: CollisionShape2D;
        readonly OtherShape: CollisionShape2D;
        readonly Enabled: boolean;
    };
    OrientationChanged: {
        readonly Orientation: number;
    };
    ParticleEffectFinished: {
        readonly Node: Node;
        readonly Effect: ParticleEffect;
    };
    ParticlesDuration: {
        readonly Node: Node;
        readonly Effect: ParticleEffect2D;
    };
    ParticlesEnd: {
        readonly Node: Node;
        readonly Effect: ParticleEffect2D;
    };
    PhysicsBeginContact2D: {
        readonly World: PhysicsWorld2D;
        readonly BodyA: RigidBody2D;
        readonly BodyB: RigidBody2D;
        readonly NodeA: Node;
        readonly NodeB: Node;
        readonly Contacts: VectorBuffer;
        readonly ShapeA: CollisionShape2D;
        readonly ShapeB: CollisionShape2D;
    };
    PhysicsCollision: {
        readonly World: PhysicsWorld;
        readonly NodeA: Node;
        readonly NodeB: Node;
        readonly BodyA: RigidBody;
        readonly BodyB: RigidBody;
        readonly Trigger: boolean;
        readonly Contacts: VectorBuffer;
    };
    PhysicsCollisionEnd: {
        readonly World: PhysicsWorld;
        readonly NodeA: Node;
        readonly NodeB: Node;
        readonly BodyA: RigidBody;
        readonly BodyB: RigidBody;
        readonly Trigger: boolean;
    };
    PhysicsCollisionStart: {
        readonly World: PhysicsWorld;
        readonly NodeA: Node;
        readonly NodeB: Node;
        readonly BodyA: RigidBody;
        readonly BodyB: RigidBody;
        readonly Trigger: boolean;
        readonly Contacts: VectorBuffer;
    };
    PhysicsEndContact2D: {
        readonly World: PhysicsWorld2D;
        readonly BodyA: RigidBody2D;
        readonly BodyB: RigidBody2D;
        readonly NodeA: Node;
        readonly NodeB: Node;
        readonly Contacts: VectorBuffer;
        readonly ShapeA: CollisionShape2D;
        readonly ShapeB: CollisionShape2D;
    };
    PhysicsMotionStates: {
        readonly World: PhysicsWorld;
        readonly TimeStep: number;
        readonly FrameNumber: number;
    };
    PhysicsPostStep: {
        readonly World: PhysicsWorld;
        readonly TimeStep: number;
        readonly FrameNumber: number;
    };
    PhysicsPreStep: {
        readonly World: PhysicsWorld;
        readonly TimeStep: number;
        readonly FrameNumber: number;
    };
    PhysicsUpdateContact2D: {
        readonly World: PhysicsWorld2D;
        readonly BodyA: RigidBody2D;
        readonly BodyB: RigidBody2D;
        readonly NodeA: Node;
        readonly NodeB: Node;
        readonly Contacts: VectorBuffer;
        readonly ShapeA: CollisionShape2D;
        readonly ShapeB: CollisionShape2D;
        readonly Enabled: boolean;
    };
    PlayerSessionDisconnected: {
        readonly Connection: Connection;
        readonly UserId: number;
        readonly ReconnectTimeout: number;
    };
    PlayerSessionJoined: {
        readonly Connection: Connection;
        readonly UserId: number;
    };
    PlayerSessionLeft: {
        readonly UserId: number;
        readonly Reason: string;
    };
    PlayerSessionReconnected: {
        readonly Connection: Connection;
        readonly UserId: number;
    };
    Positioned: {
        readonly Element: UIElement;
        readonly X: number;
        readonly Y: number;
    };
    PostPreRenderUI: never;
    PostRenderUI: never;
    PostRenderUpdate: {
        readonly TimeStep: number;
    };
    PostUpdate: {
        readonly TimeStep: number;
    };
    PreEndFrame: never;
    PreRenderUI: never;
    PreRenderUpdate: never;
    Pressed: {
        readonly Element: UIElement;
    };
    ProgressBarChanged: {
        readonly Element: UIElement;
        readonly Value: number;
    };
    Released: {
        readonly Element: UIElement;
    };
    ReloadFailed: never;
    ReloadFinished: never;
    ReloadStarted: never;
    RemoteEventData: {
        readonly Connection: Connection;
    };
    RenderPathEvent: {
        readonly Name: string;
        readonly Scene: Scene;
        readonly RenderTarget: Texture2D;
    };
    RenderQualityApply: never;
    RenderSurfaceUpdate: never;
    RenderUpdate: {
        readonly TimeStep: number;
    };
    Resized: {
        readonly Element: UIElement;
        readonly Width: number;
        readonly Height: number;
        readonly DX: number;
        readonly DY: number;
    };
    ResourceBackgroundLoaded: {
        readonly ResourceName: string;
        readonly Success: boolean;
        readonly Resource: Resource;
    };
    ResourceNotFound: {
        readonly ResourceName: string;
    };
    RuntimeDebuggerSelectionChanged: {
        readonly Node: Node;
        readonly Component: Component;
    };
    SDLRawInput: {
        readonly SDLEvent: SDL_Event;
        readonly Consumed: boolean;
    };
    SceneDrawableUpdateFinished: {
        readonly Scene: Scene;
        readonly TimeStep: number;
    };
    SceneLoadFinished: {
        readonly Scene: Scene;
    };
    ScenePostUpdate: {
        readonly Scene: Scene;
        readonly TimeStep: number;
    };
    SceneSubsystemUpdate: {
        readonly Scene: Scene;
        readonly TimeStep: number;
    };
    SceneUpdate: {
        readonly Scene: Scene;
        readonly TimeStep: number;
    };
    ScreenMode: {
        readonly Width: number;
        readonly Height: number;
        readonly Fullscreen: boolean;
        readonly Borderless: boolean;
        readonly Resizable: boolean;
        readonly HighDPI: boolean;
        readonly Monitor: number;
        readonly RefreshRate: number;
    };
    ScrollBarChanged: {
        readonly Element: UIElement;
        readonly Value: number;
    };
    SelectionChanged: {
        readonly Element: UIElement;
    };
    ServerConnected: never;
    ServerDisconnected: never;
    ShaderCompile: {
        readonly Name: string;
        readonly ShortName: string;
        readonly Status: number;
    };
    ShaderUncompress: {
        readonly Name: string;
    };
    SliderChanged: {
        readonly Element: UIElement;
        readonly Value: number;
    };
    SliderPaged: {
        readonly Element: UIElement;
        readonly Offset: number;
        readonly Pressed: boolean;
    };
    SoundFinished: {
        readonly Node: Node;
        readonly SoundSource: SoundSource;
        readonly Sound: Sound;
    };
    TargetPositionChanged: never;
    TargetRotationChanged: never;
    TemporaryChanged: {
        readonly Serializable: Serializable;
    };
    TerrainCreated: {
        readonly Node: Node;
    };
    TextChanged: {
        readonly Element: UIElement;
        readonly Text: string;
    };
    TextEditing: {
        readonly Composition: string;
        readonly Cursor: number;
        readonly SelectionLength: number;
    };
    TextEntry: {
        readonly Element: UIElement;
        readonly Text: string;
    };
    TextFinished: {
        readonly Element: UIElement;
        readonly Text: string;
        readonly Value: number;
    };
    TextInput: {
        readonly Text: string;
    };
    TextureFroamtWarn: never;
    Toggled: {
        readonly Element: UIElement;
        readonly State: boolean;
    };
    Touch: {
        readonly Element: UIElement;
        readonly X: number;
        readonly Y: number;
    };
    TouchBegin: {
        readonly TouchID: number;
        readonly X: number;
        readonly Y: number;
        readonly Pressure: number;
    };
    TouchEnd: {
        readonly TouchID: number;
        readonly X: number;
        readonly Y: number;
        readonly Canceled: boolean;
    };
    TouchMove: {
        readonly TouchID: number;
        readonly X: number;
        readonly Y: number;
        readonly DX: number;
        readonly DY: number;
        readonly Pressure: number;
    };
    TransportConnectFailed: {
        readonly Address: string;
        readonly Port: number;
        readonly Protocol: string;
        readonly Error: string;
    };
    TransportConnected: {
        readonly Address: string;
        readonly Port: number;
        readonly Protocol: string;
    };
    TransportData: {
        readonly Address: string;
        readonly Port: number;
        readonly Protocol: string;
        readonly Data: VectorBuffer;
    };
    TransportDisconnected: {
        readonly Address: string;
        readonly Port: number;
        readonly Protocol: string;
        readonly Reason: string;
    };
    UIDropFile: {
        readonly FileName: string;
        readonly Element: UIElement;
        readonly X: number;
        readonly Y: number;
        readonly ElementX: number;
        readonly ElementY: number;
    };
    UIMouseClick: {
        readonly Element: UIElement;
        readonly X: number;
        readonly Y: number;
        readonly Button: number;
        readonly Buttons: number;
        readonly Qualifiers: number;
    };
    UIMouseClickEnd: {
        readonly Element: UIElement;
        readonly BeginElement: UIElement;
        readonly X: number;
        readonly Y: number;
        readonly Button: number;
        readonly Buttons: number;
        readonly Qualifiers: number;
    };
    UIMouseClickReplay: {
        readonly Control: string;
        readonly X: number;
        readonly Y: number;
        readonly Button: number;
        readonly Buttons: number;
        readonly Qualifiers: number;
    };
    UIMouseClickReplayPlay: {
        readonly Control: string;
        readonly X: number;
        readonly Y: number;
        readonly Button: number;
        readonly Buttons: number;
        readonly Qualifiers: number;
    };
    UIMouseClicked: {
        readonly Element: UIElement;
        readonly BeginElement: UIElement;
        readonly X: number;
        readonly Y: number;
        readonly Button: number;
        readonly Buttons: number;
        readonly Qualifiers: number;
    };
    UIMouseDoubleClick: {
        readonly Element: UIElement;
        readonly X: number;
        readonly Y: number;
        readonly XBegin: number;
        readonly YBegin: number;
        readonly Button: number;
        readonly Buttons: number;
        readonly Qualifiers: number;
    };
    UIMouseEnter: {
        readonly Element: UIElement;
    };
    UIMouseLeave: {
        readonly Element: UIElement;
    };
    UIMouseRealClick: {
        readonly Element: UIElement;
        readonly X: number;
        readonly Y: number;
        readonly Button: number;
        readonly Buttons: number;
        readonly Qualifiers: number;
    };
    UnhandledKey: {
        readonly Element: UIElement;
        readonly Key: number;
        readonly Buttons: number;
        readonly Qualifiers: number;
    };
    UnknownResourceType: {
        readonly ResourceType: StringHash;
    };
    Update: {
        readonly TimeStep: number;
    };
    UpdateSmoothing: {
        readonly Constant: number;
        readonly SquaredSnapThreshold: number;
    };
    UserStat: {
        readonly Type: string;
        readonly Arg: string;
    };
    ViewBakeShadowMap: never;
    ViewBuffersReady: {
        readonly View: View;
        readonly Texture: Texture;
        readonly Surface: RenderSurface;
        readonly Scene: Scene;
        readonly Camera: Camera;
    };
    ViewChanged: {
        readonly Element: UIElement;
        readonly X: number;
        readonly Y: number;
    };
    ViewGlobalShaderParameters: {
        readonly View: View;
        readonly Texture: Texture;
        readonly Surface: RenderSurface;
        readonly Scene: Scene;
        readonly Camera: Camera;
    };
    VisibleChanged: {
        readonly Element: UIElement;
        readonly Visible: boolean;
    };
    VoxelAssemblyMemberDetached: {
        readonly Assembly: VoxelAssembly;
        readonly Volume: VoxelVolume;
        readonly Force: Vector3;
        readonly Torque: Vector3;
        readonly BreakFactor: number;
        readonly Reason: Variant;
    };
    VoxelAssemblyRootChanged: {
        readonly Assembly: VoxelAssembly;
        readonly OldRoot: VoxelVolume;
        readonly NewRoot: VoxelVolume;
    };
    VoxelContact: {
        readonly VolumeA: VoxelVolume;
        readonly VolumeB: VoxelVolume;
        readonly Position: Vector3;
        readonly Velocity: number;
    };
    VoxelContentReady: {
        readonly Volume: VoxelVolume;
        readonly CollisionReady: boolean;
    };
    VoxelDamaged: {
        readonly Volume: VoxelVolume;
        readonly Position: Vector3;
        readonly Radius: number;
        readonly Removed: number;
        readonly Material: number;
    };
    VoxelFragmentFrozen: {
        readonly Volume: VoxelVolume;
        readonly Position: Vector3;
    };
    VoxelInitialSyncFinished: {
        readonly World: VoxelPhysicsWorld;
    };
    VoxelSevered: {
        readonly Volume: VoxelVolume;
        readonly Fragment: VoxelVolume;
        readonly Voxels: number;
        readonly Anchored: boolean;
    };
    VoxelSyncFailed: {
        readonly Reason: string;
    };
    WindowClosed: never;
    WindowPos: {
        readonly X: number;
        readonly Y: number;
    };
    WorldPartitionReady: {
        readonly Component: WorldPartitionComponent;
    };
}
type EventCallback<K extends keyof EventData> = (this: void, event: K, ...payload: EventData[K] extends never ? [] : [data: EventData[K]]) => void;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare function SubscribeToEvent<K extends keyof EventData>(...args: [eventName: K, callback: EventCallback<K>, sender?: Node]): void;
export declare function SubscribeToEvent<K extends keyof EventData>(...args: [eventName: K, callback: EventCallback<K>, sender: Scene]): void;
export declare function SubscribeToEvent<K extends keyof EventData>(...args: [eventName: K, callback: EventCallback<K>, sender: Component]): void;
export declare function SubscribeToEvent<K extends keyof EventData>(...args: [eventName: K, callback: EventCallback<K>, sender: UIElement]): void;
export declare function UnsubscribeFromEvent(...args: [eventName: string, sender?: Node]): void;
export declare function UnsubscribeFromEvent(...args: [eventName: string, sender: Scene]): void;
export declare function UnsubscribeFromEvent(...args: [eventName: string, sender: Component]): void;
export declare function UnsubscribeFromEvent(...args: [eventName: string, sender: UIElement]): void;
export declare function HasSubscribedToEvent(...args: [eventName: string, sender?: Node]): boolean;
export declare function HasSubscribedToEvent(...args: [eventName: string, sender: Scene]): boolean;
export declare function HasSubscribedToEvent(...args: [eventName: string, sender: Component]): boolean;
export declare function HasSubscribedToEvent(...args: [eventName: string, sender: UIElement]): boolean;
export declare function UnsubscribeFromEvents(...args: [sender: Node]): void;
export declare function UnsubscribeFromEvents(...args: [sender: Scene]): void;
export declare function UnsubscribeFromEvents(...args: [sender: Component]): void;
export declare function UnsubscribeFromEvents(...args: [sender: UIElement]): void;
export declare function SendEvent(eventName: string, data?: VariantMap): void;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class VariantWithFloat {
    private readonly native;
    private constructor();
    GetFloat(): number;
    GetDouble(): number;
}
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class VariantWithString {
    private readonly native;
    private constructor();
    GetString(): string;
}
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class VariantWithBool {
    private readonly native;
    private constructor();
    GetBool(): boolean;
}
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class VariantWithStringHash {
    private readonly native;
    private constructor();
    GetStringHash(): StringHash;
}
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class VariantWithInt {
    private readonly native;
    private constructor();
    GetInt(): number;
    GetUInt(): number;
}
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class VariantWithVector3 {
    private readonly native;
    private constructor();
    GetVector3(): Vector3;
}
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class VariantWithVariantVector {
    private readonly native;
    private constructor();
    GetVariantVector(): ReadonlyArray<Variant>;
}
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class VariantWithStringVector {
    private readonly native;
    private constructor();
    GetStringVector(): ReadonlyArray<string>;
}
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class VariantWithInt64 {
    private readonly native;
    private constructor();
    GetInt64(): number;
    GetUInt64(): number;
}
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class VariantWithIntVector2 {
    private readonly native;
    private constructor();
    GetIntVector2(): IntVector2;
}
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class VariantWithVariantMap {
    private readonly native;
    private constructor();
    GetVariantMap(): Option<VariantMap>;
}
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class VariantWithBuffer {
    private readonly native;
    private constructor();
    GetBuffer(): VectorBuffer;
}
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class VariantWithPtr {
    private constructor();
}
export interface EventPointer<T> {
    GetPtr(): T;
}
export interface EventFields {
    AnimationAllStoppingEvent: {
        readonly Node: AnimationState;
    };
    AnimationControllerPostUpdate: {
        readonly Node: EventPointer<Node>;
        readonly TimeStep: VariantWithFloat;
    };
    AnimationControllerPreUpdate: {
        readonly Node: EventPointer<Node>;
        readonly TimeStep: VariantWithFloat;
    };
    AnimationFinished: {
        readonly Node: EventPointer<Node>;
        readonly Animation: EventPointer<Animation>;
        readonly Name: VariantWithString;
        readonly Looped: VariantWithBool;
    };
    AnimationFinishedEventEx: {
        readonly Node: EventPointer<Node>;
        readonly State: AnimationState;
        readonly HandleHash: VariantWithStringHash;
        readonly NameHash: VariantWithStringHash;
        readonly Completed: VariantWithBool;
        readonly Animation: EventPointer<Animation>;
        readonly Name: VariantWithString;
        readonly Looped: VariantWithBool;
    };
    AnimationSuppressedEvent: {
        readonly Node: EventPointer<Node>;
        readonly HandleHash: VariantWithStringHash;
        readonly NameHash: VariantWithStringHash;
        readonly Occluded: VariantWithBool;
    };
    AnimationTrigger: {
        readonly Node: EventPointer<Node>;
        readonly Animation: EventPointer<Animation>;
        readonly Name: VariantWithString;
        readonly Time: VariantWithFloat;
        readonly Data: Variant;
    };
    AnimationUpdate: {
        readonly Scene: EventPointer<Scene>;
        readonly TimeStep: VariantWithFloat;
    };
    AsyncExecFinished: {
        readonly RequestID: VariantWithInt;
        readonly ExitCode: VariantWithInt;
    };
    AsyncLoadFinished: {
        readonly Scene: EventPointer<Scene>;
    };
    AsyncLoadProgress: {
        readonly Scene: EventPointer<Scene>;
        readonly Progress: VariantWithFloat;
        readonly LoadedNodes: VariantWithInt;
        readonly TotalNodes: VariantWithInt;
        readonly LoadedResources: VariantWithInt;
        readonly TotalResources: VariantWithInt;
    };
    AttributeAnimationAdded: {
        readonly ObjectAnimation: EventPointer<ObjectAnimation>;
        readonly AttributeAnimationName: VariantWithString;
    };
    AttributeAnimationRemoved: {
        readonly ObjectAnimation: EventPointer<ObjectAnimation>;
        readonly AttributeAnimationName: VariantWithString;
    };
    AttributeAnimationUpdate: {
        readonly Scene: EventPointer<Scene>;
        readonly TimeStep: VariantWithFloat;
    };
    BeforeBeginFrame: {
        readonly FrameNumber: VariantWithInt;
        readonly TimeStep: VariantWithFloat;
    };
    BeginFrame: {
        readonly FrameNumber: VariantWithInt;
        readonly TimeStep: VariantWithFloat;
    };
    BeginReplayFrame: {
        readonly FrameNumber: VariantWithInt;
        readonly TimeStep: VariantWithFloat;
    };
    BeginViewRender: {
        readonly View: View;
        readonly Texture: EventPointer<Texture>;
        readonly Surface: RenderSurface;
        readonly Scene: EventPointer<Scene>;
        readonly Camera: EventPointer<Camera>;
    };
    BeginViewUpdate: {
        readonly View: View;
        readonly Texture: EventPointer<Texture>;
        readonly Surface: RenderSurface;
        readonly Scene: EventPointer<Scene>;
        readonly Camera: EventPointer<Camera>;
    };
    BoneHierarchyCreated: {
        readonly Node: EventPointer<Node>;
    };
    Click: {
        readonly Element: EventPointer<UIElement>;
        readonly X: VariantWithInt;
        readonly Y: VariantWithInt;
        readonly Button: VariantWithInt;
        readonly Buttons: VariantWithInt;
        readonly Qualifiers: VariantWithInt;
    };
    ClickEnd: {
        readonly Element: EventPointer<UIElement>;
        readonly BeginElement: EventPointer<UIElement>;
        readonly X: VariantWithInt;
        readonly Y: VariantWithInt;
        readonly Button: VariantWithInt;
        readonly Buttons: VariantWithInt;
        readonly Qualifiers: VariantWithInt;
    };
    ClientConnected: {
        readonly Connection: EventPointer<Connection>;
    };
    ClientDisconnected: {
        readonly Connection: EventPointer<Connection>;
    };
    ClientIdentity: {
        readonly Connection: EventPointer<Connection>;
        readonly Allow: VariantWithBool;
    };
    ClientIdentityAccepted: {
        readonly Connection: EventPointer<Connection>;
    };
    ClientSceneLoaded: {
        readonly Connection: EventPointer<Connection>;
    };
    ComponentAdded: {
        readonly Scene: EventPointer<Scene>;
        readonly Node: EventPointer<Node>;
        readonly Component: EventPointer<Component>;
    };
    ComponentCloned: {
        readonly Scene: EventPointer<Scene>;
        readonly Component: EventPointer<Component>;
        readonly CloneComponent: EventPointer<Component>;
    };
    ComponentEnabledChanged: {
        readonly Scene: EventPointer<Scene>;
        readonly Node: EventPointer<Node>;
        readonly Component: EventPointer<Component>;
    };
    ComponentRemoved: {
        readonly Scene: EventPointer<Scene>;
        readonly Node: EventPointer<Node>;
        readonly Component: EventPointer<Component>;
    };
    ComputeDispatchFailed: {
        readonly Shader: VariantWithString;
        readonly Sequence: VariantWithInt;
        readonly Error: VariantWithString;
    };
    ConsoleCommand: {
        readonly Command: VariantWithString;
        readonly Id: VariantWithString;
    };
    CrowdAgentFailure: {
        readonly Node: EventPointer<Node>;
        readonly CrowdAgent: EventPointer<CrowdAgent>;
        readonly Position: VariantWithVector3;
        readonly Velocity: VariantWithVector3;
        readonly CrowdAgentState: VariantWithInt;
        readonly CrowdTargetState: VariantWithInt;
    };
    CrowdAgentFormation: {
        readonly Node: EventPointer<Node>;
        readonly CrowdAgent: EventPointer<CrowdAgent>;
        readonly Index: VariantWithInt;
        readonly Size: VariantWithInt;
        readonly Position: VariantWithVector3;
    };
    CrowdAgentNodeFailure: {
        readonly Node: EventPointer<Node>;
        readonly CrowdAgent: EventPointer<CrowdAgent>;
        readonly Position: VariantWithVector3;
        readonly Velocity: VariantWithVector3;
        readonly CrowdAgentState: VariantWithInt;
        readonly CrowdTargetState: VariantWithInt;
    };
    CrowdAgentNodeFormation: {
        readonly Node: EventPointer<Node>;
        readonly CrowdAgent: EventPointer<CrowdAgent>;
        readonly Index: VariantWithInt;
        readonly Size: VariantWithInt;
        readonly Position: VariantWithVector3;
    };
    CrowdAgentNodeReposition: {
        readonly Node: EventPointer<Node>;
        readonly CrowdAgent: EventPointer<CrowdAgent>;
        readonly Position: VariantWithVector3;
        readonly Velocity: VariantWithVector3;
        readonly Arrived: VariantWithBool;
        readonly TimeStep: VariantWithFloat;
    };
    CrowdAgentNodeStateChanged: {
        readonly Node: EventPointer<Node>;
        readonly CrowdAgent: EventPointer<CrowdAgent>;
        readonly Position: VariantWithVector3;
        readonly Velocity: VariantWithVector3;
        readonly CrowdAgentState: VariantWithInt;
        readonly CrowdTargetState: VariantWithInt;
    };
    CrowdAgentReposition: {
        readonly Node: EventPointer<Node>;
        readonly CrowdAgent: EventPointer<CrowdAgent>;
        readonly Position: VariantWithVector3;
        readonly Velocity: VariantWithVector3;
        readonly Arrived: VariantWithBool;
        readonly TimeStep: VariantWithFloat;
    };
    CrowdAgentStateChanged: {
        readonly Node: EventPointer<Node>;
        readonly CrowdAgent: EventPointer<CrowdAgent>;
        readonly Position: VariantWithVector3;
        readonly Velocity: VariantWithVector3;
        readonly CrowdAgentState: VariantWithInt;
        readonly CrowdTargetState: VariantWithInt;
    };
    DbCursor: {
        readonly DbConnection: EventPointer<DbConnection>;
        readonly SQL: VariantWithString;
        readonly NumCols: VariantWithInt;
        readonly ColValues: VariantWithVariantVector;
        readonly ColHeaders: VariantWithStringVector;
        readonly Filter: VariantWithBool;
        readonly Abort: VariantWithBool;
    };
    Defocused: {
        readonly Element: EventPointer<UIElement>;
    };
    DiskQuotaExceeded: {
        readonly Path: VariantWithString;
    };
    DoubleClick: {
        readonly Element: EventPointer<UIElement>;
        readonly X: VariantWithInt;
        readonly Y: VariantWithInt;
        readonly XBegin: VariantWithInt;
        readonly YBegin: VariantWithInt;
        readonly Button: VariantWithInt;
        readonly Buttons: VariantWithInt;
        readonly Qualifiers: VariantWithInt;
    };
    DragBegin: {
        readonly Element: EventPointer<UIElement>;
        readonly X: VariantWithInt;
        readonly Y: VariantWithInt;
        readonly ElementX: VariantWithInt;
        readonly ElementY: VariantWithInt;
        readonly Buttons: VariantWithInt;
        readonly NumButtons: VariantWithInt;
    };
    DragCancel: {
        readonly Element: EventPointer<UIElement>;
        readonly X: VariantWithInt;
        readonly Y: VariantWithInt;
        readonly ElementX: VariantWithInt;
        readonly ElementY: VariantWithInt;
        readonly Buttons: VariantWithInt;
        readonly NumButtons: VariantWithInt;
    };
    DragDropFinish: {
        readonly Source: EventPointer<UIElement>;
        readonly Target: EventPointer<UIElement>;
        readonly Accept: VariantWithBool;
    };
    DragDropTest: {
        readonly Source: EventPointer<UIElement>;
        readonly Target: EventPointer<UIElement>;
        readonly Accept: VariantWithBool;
    };
    DragEnd: {
        readonly Element: EventPointer<UIElement>;
        readonly X: VariantWithInt;
        readonly Y: VariantWithInt;
        readonly ElementX: VariantWithInt;
        readonly ElementY: VariantWithInt;
        readonly Buttons: VariantWithInt;
        readonly NumButtons: VariantWithInt;
    };
    DragMove: {
        readonly Element: EventPointer<UIElement>;
        readonly X: VariantWithInt;
        readonly Y: VariantWithInt;
        readonly DX: VariantWithInt;
        readonly DY: VariantWithInt;
        readonly ElementX: VariantWithInt;
        readonly ElementY: VariantWithInt;
        readonly Buttons: VariantWithInt;
        readonly NumButtons: VariantWithInt;
    };
    DrawableBatchesChanged: {
        readonly Drawable: EventPointer<Drawable>;
    };
    DropFile: {
        readonly FileName: VariantWithString;
    };
    ElementAdded: {
        readonly Root: EventPointer<UIElement>;
        readonly Parent: EventPointer<UIElement>;
        readonly Element: EventPointer<UIElement>;
    };
    ElementRemoved: {
        readonly Root: EventPointer<UIElement>;
        readonly Parent: EventPointer<UIElement>;
        readonly Element: EventPointer<UIElement>;
    };
    EndViewRender: {
        readonly View: View;
        readonly Texture: EventPointer<Texture>;
        readonly Surface: RenderSurface;
        readonly Scene: EventPointer<Scene>;
        readonly Camera: EventPointer<Camera>;
    };
    EndViewUpdate: {
        readonly View: View;
        readonly Texture: EventPointer<Texture>;
        readonly Surface: RenderSurface;
        readonly Scene: EventPointer<Scene>;
        readonly Camera: EventPointer<Camera>;
    };
    FileChanged: {
        readonly FileName: VariantWithString;
        readonly ResourceName: VariantWithString;
    };
    FileSelected: {
        readonly FileName: VariantWithString;
        readonly Filter: VariantWithString;
        readonly OK: VariantWithBool;
    };
    FocusChanged: {
        readonly Element: EventPointer<UIElement>;
        readonly ClickedElement: EventPointer<UIElement>;
    };
    Focused: {
        readonly Element: EventPointer<UIElement>;
        readonly ByKey: VariantWithBool;
    };
    FrameIdle: {
        readonly Budget: VariantWithInt64;
    };
    GameSessionStarted: {
        readonly IsReconnect: VariantWithBool;
        readonly SessionId: VariantWithString;
    };
    GestureInput: {
        readonly GestureID: VariantWithInt;
        readonly CenterX: VariantWithInt;
        readonly CenterY: VariantWithInt;
        readonly NumFingers: VariantWithInt;
        readonly Error: VariantWithFloat;
    };
    GestureRecorded: {
        readonly GestureID: VariantWithInt;
    };
    HoverBegin: {
        readonly Element: EventPointer<UIElement>;
        readonly X: VariantWithInt;
        readonly Y: VariantWithInt;
        readonly ElementX: VariantWithInt;
        readonly ElementY: VariantWithInt;
    };
    HoverEnd: {
        readonly Element: EventPointer<UIElement>;
    };
    IKEffectorTargetChanged: {
        readonly EffectorNode: EventPointer<Node>;
        readonly TargetNode: EventPointer<Node>;
    };
    InputFocus: {
        readonly Focus: VariantWithBool;
        readonly Minimized: VariantWithBool;
    };
    InterceptNetworkUpdate: {
        readonly Serializable: EventPointer<Serializable>;
        readonly TimeStamp: VariantWithInt;
        readonly Index: VariantWithInt;
        readonly Name: VariantWithString;
        readonly Value: Variant;
    };
    ItemClicked: {
        readonly Element: EventPointer<UIElement>;
        readonly Item: EventPointer<UIElement>;
        readonly Selection: VariantWithInt;
        readonly Button: VariantWithInt;
        readonly Buttons: VariantWithInt;
        readonly Qualifiers: VariantWithInt;
    };
    ItemDeselected: {
        readonly Element: EventPointer<UIElement>;
        readonly Selection: VariantWithInt;
    };
    ItemDoubleClicked: {
        readonly Element: EventPointer<UIElement>;
        readonly Item: EventPointer<UIElement>;
        readonly Selection: VariantWithInt;
        readonly Button: VariantWithInt;
        readonly Buttons: VariantWithInt;
        readonly Qualifiers: VariantWithInt;
    };
    ItemSelected: {
        readonly Element: EventPointer<UIElement>;
        readonly Selection: VariantWithInt;
    };
    JoystickAxisMove: {
        readonly JoystickID: VariantWithInt;
        readonly Button: VariantWithInt;
        readonly Position: VariantWithFloat;
    };
    JoystickButtonDown: {
        readonly JoystickID: VariantWithInt;
        readonly Button: VariantWithInt;
    };
    JoystickButtonUp: {
        readonly JoystickID: VariantWithInt;
        readonly Button: VariantWithInt;
    };
    JoystickConnected: {
        readonly JoystickID: VariantWithInt;
    };
    JoystickDisconnected: {
        readonly JoystickID: VariantWithInt;
    };
    JoystickHatMove: {
        readonly JoystickID: VariantWithInt;
        readonly Button: VariantWithInt;
        readonly Position: VariantWithInt;
    };
    KeyDown: {
        readonly Key: VariantWithInt;
        readonly Scancode: VariantWithInt;
        readonly Buttons: VariantWithInt;
        readonly Qualifiers: VariantWithInt;
        readonly Repeat: VariantWithBool;
    };
    KeyUp: {
        readonly Key: VariantWithInt;
        readonly Scancode: VariantWithInt;
        readonly Buttons: VariantWithInt;
        readonly Qualifiers: VariantWithInt;
    };
    LayoutUpdated: {
        readonly Element: EventPointer<UIElement>;
    };
    LoadFailed: {
        readonly ResourceName: VariantWithString;
    };
    LogMessage: {
        readonly Message: VariantWithString;
        readonly Level: VariantWithInt;
        readonly CustomLog: VariantWithString;
    };
    MenuSelected: {
        readonly Element: EventPointer<UIElement>;
    };
    MessageACK: {
        readonly OK: VariantWithBool;
    };
    ModalChanged: {
        readonly Element: EventPointer<UIElement>;
        readonly Modal: VariantWithBool;
    };
    MouseButtonDown: {
        readonly X: VariantWithInt;
        readonly Y: VariantWithInt;
        readonly Button: VariantWithInt;
        readonly Buttons: VariantWithInt;
        readonly Qualifiers: VariantWithInt;
    };
    MouseButtonUp: {
        readonly X: VariantWithInt;
        readonly Y: VariantWithInt;
        readonly Button: VariantWithInt;
        readonly Buttons: VariantWithInt;
        readonly Qualifiers: VariantWithInt;
    };
    MouseModeChanged: {
        readonly Mode: VariantWithInt;
        readonly MouseLocked: VariantWithBool;
    };
    MouseMove: {
        readonly X: VariantWithInt;
        readonly Y: VariantWithInt;
        readonly DX: VariantWithInt;
        readonly DY: VariantWithInt;
        readonly Buttons: VariantWithInt;
        readonly Qualifiers: VariantWithInt;
    };
    MouseVisibleChanged: {
        readonly Visible: VariantWithBool;
    };
    MouseWheel: {
        readonly Wheel: VariantWithInt;
        readonly Buttons: VariantWithInt;
        readonly Qualifiers: VariantWithInt;
    };
    MultiGesture: {
        readonly CenterX: VariantWithInt;
        readonly CenterY: VariantWithInt;
        readonly NumFingers: VariantWithInt;
        readonly DTheta: VariantWithFloat;
        readonly DDist: VariantWithFloat;
    };
    NameChanged: {
        readonly Element: EventPointer<UIElement>;
    };
    NavigationAllTilesRemoved: {
        readonly Node: EventPointer<Node>;
        readonly Mesh: EventPointer<NavigationMesh>;
    };
    NavigationAreaRebuilt: {
        readonly Node: EventPointer<Node>;
        readonly Mesh: EventPointer<NavigationMesh>;
        readonly BoundsMin: VariantWithVector3;
        readonly BoundsMax: VariantWithVector3;
    };
    NavigationMeshRebuilt: {
        readonly Node: EventPointer<Node>;
        readonly Mesh: EventPointer<NavigationMesh>;
    };
    NavigationObstacleAdded: {
        readonly Node: EventPointer<Node>;
        readonly Obstacle: EventPointer<Obstacle>;
        readonly Position: VariantWithVector3;
        readonly Radius: VariantWithFloat;
        readonly Height: VariantWithFloat;
    };
    NavigationObstacleRemoved: {
        readonly Node: EventPointer<Node>;
        readonly Obstacle: EventPointer<Obstacle>;
        readonly Position: VariantWithVector3;
        readonly Radius: VariantWithFloat;
        readonly Height: VariantWithFloat;
    };
    NavigationTileAdded: {
        readonly Node: EventPointer<Node>;
        readonly Mesh: EventPointer<NavigationMesh>;
        readonly Tile: VariantWithIntVector2;
    };
    NavigationTileRemoved: {
        readonly Node: EventPointer<Node>;
        readonly Mesh: EventPointer<NavigationMesh>;
        readonly Tile: VariantWithIntVector2;
    };
    NetworkHostDiscovered: {
        readonly Address: VariantWithString;
        readonly Port: VariantWithInt;
        readonly Beacon: VariantWithVariantMap;
    };
    NetworkMessage: {
        readonly Connection: EventPointer<Connection>;
        readonly MessageID: VariantWithInt;
        readonly Data: VariantWithBuffer;
    };
    NetworkNatMasterConnectionFailed: {
        readonly Address: VariantWithString;
        readonly Port: VariantWithInt;
    };
    NetworkNatMasterConnectionSucceeded: {
        readonly Address: VariantWithString;
        readonly Port: VariantWithInt;
    };
    NetworkNatPunchtroughFailed: {
        readonly Address: VariantWithString;
        readonly Port: VariantWithInt;
    };
    NetworkNatPunchtroughSucceeded: {
        readonly Address: VariantWithString;
        readonly Port: VariantWithInt;
    };
    NetworkSceneLoadFailed: {
        readonly Connection: EventPointer<Connection>;
    };
    NodeAdded: {
        readonly Scene: EventPointer<Scene>;
        readonly Parent: EventPointer<Node>;
        readonly Node: EventPointer<Node>;
    };
    NodeBeginContact2D: {
        readonly Body: EventPointer<RigidBody2D>;
        readonly OtherNode: EventPointer<Node>;
        readonly OtherBody: EventPointer<RigidBody2D>;
        readonly Contacts: VariantWithBuffer;
        readonly Shape: EventPointer<CollisionShape2D>;
        readonly OtherShape: EventPointer<CollisionShape2D>;
    };
    NodeCloned: {
        readonly Scene: EventPointer<Scene>;
        readonly Node: EventPointer<Node>;
        readonly CloneNode: EventPointer<Node>;
    };
    NodeCollision: {
        readonly Node: EventPointer<Node>;
        readonly Body: EventPointer<RigidBody>;
        readonly OtherNode: EventPointer<Node>;
        readonly OtherBody: EventPointer<RigidBody>;
        readonly Trigger: VariantWithBool;
        readonly Contacts: VariantWithBuffer;
    };
    NodeCollisionEnd: {
        readonly Node: EventPointer<Node>;
        readonly Body: EventPointer<RigidBody>;
        readonly OtherNode: EventPointer<Node>;
        readonly OtherBody: EventPointer<RigidBody>;
        readonly Trigger: VariantWithBool;
    };
    NodeCollisionStart: {
        readonly Node: EventPointer<Node>;
        readonly Body: EventPointer<RigidBody>;
        readonly OtherNode: EventPointer<Node>;
        readonly OtherBody: EventPointer<RigidBody>;
        readonly Trigger: VariantWithBool;
        readonly Contacts: VariantWithBuffer;
    };
    NodeEnabledChanged: {
        readonly Scene: EventPointer<Scene>;
        readonly Node: EventPointer<Node>;
    };
    NodeEndContact2D: {
        readonly Body: EventPointer<RigidBody2D>;
        readonly OtherNode: EventPointer<Node>;
        readonly OtherBody: EventPointer<RigidBody2D>;
        readonly Contacts: VariantWithBuffer;
        readonly Shape: EventPointer<CollisionShape2D>;
        readonly OtherShape: EventPointer<CollisionShape2D>;
    };
    NodeNameChanged: {
        readonly Scene: EventPointer<Scene>;
        readonly Node: EventPointer<Node>;
    };
    NodeRemoved: {
        readonly Scene: EventPointer<Scene>;
        readonly Parent: EventPointer<Node>;
        readonly Node: EventPointer<Node>;
    };
    NodeTagAdded: {
        readonly Scene: EventPointer<Scene>;
        readonly Node: EventPointer<Node>;
        readonly Tag: VariantWithString;
    };
    NodeTagRemoved: {
        readonly Scene: EventPointer<Scene>;
        readonly Node: EventPointer<Node>;
        readonly Tag: VariantWithString;
    };
    NodeUpdateContact2D: {
        readonly Body: EventPointer<RigidBody2D>;
        readonly OtherNode: EventPointer<Node>;
        readonly OtherBody: EventPointer<RigidBody2D>;
        readonly Contacts: VariantWithBuffer;
        readonly Shape: EventPointer<CollisionShape2D>;
        readonly OtherShape: EventPointer<CollisionShape2D>;
        readonly Enabled: VariantWithBool;
    };
    OrientationChanged: {
        readonly Orientation: VariantWithInt;
    };
    ParticleEffectFinished: {
        readonly Node: EventPointer<Node>;
        readonly Effect: EventPointer<ParticleEffect>;
    };
    ParticlesDuration: {
        readonly Node: EventPointer<Node>;
        readonly Effect: EventPointer<ParticleEffect2D>;
    };
    ParticlesEnd: {
        readonly Node: EventPointer<Node>;
        readonly Effect: EventPointer<ParticleEffect2D>;
    };
    PhysicsBeginContact2D: {
        readonly World: EventPointer<PhysicsWorld2D>;
        readonly BodyA: EventPointer<RigidBody2D>;
        readonly BodyB: EventPointer<RigidBody2D>;
        readonly NodeA: EventPointer<Node>;
        readonly NodeB: EventPointer<Node>;
        readonly Contacts: VariantWithBuffer;
        readonly ShapeA: EventPointer<CollisionShape2D>;
        readonly ShapeB: EventPointer<CollisionShape2D>;
    };
    PhysicsCollision: {
        readonly World: EventPointer<PhysicsWorld>;
        readonly NodeA: EventPointer<Node>;
        readonly NodeB: EventPointer<Node>;
        readonly BodyA: EventPointer<RigidBody>;
        readonly BodyB: EventPointer<RigidBody>;
        readonly Trigger: VariantWithBool;
        readonly Contacts: VariantWithBuffer;
    };
    PhysicsCollisionEnd: {
        readonly World: EventPointer<PhysicsWorld>;
        readonly NodeA: EventPointer<Node>;
        readonly NodeB: EventPointer<Node>;
        readonly BodyA: EventPointer<RigidBody>;
        readonly BodyB: EventPointer<RigidBody>;
        readonly Trigger: VariantWithBool;
    };
    PhysicsCollisionStart: {
        readonly World: EventPointer<PhysicsWorld>;
        readonly NodeA: EventPointer<Node>;
        readonly NodeB: EventPointer<Node>;
        readonly BodyA: EventPointer<RigidBody>;
        readonly BodyB: EventPointer<RigidBody>;
        readonly Trigger: VariantWithBool;
        readonly Contacts: VariantWithBuffer;
    };
    PhysicsEndContact2D: {
        readonly World: EventPointer<PhysicsWorld2D>;
        readonly BodyA: EventPointer<RigidBody2D>;
        readonly BodyB: EventPointer<RigidBody2D>;
        readonly NodeA: EventPointer<Node>;
        readonly NodeB: EventPointer<Node>;
        readonly Contacts: VariantWithBuffer;
        readonly ShapeA: EventPointer<CollisionShape2D>;
        readonly ShapeB: EventPointer<CollisionShape2D>;
    };
    PhysicsMotionStates: {
        readonly World: EventPointer<PhysicsWorld>;
        readonly TimeStep: VariantWithFloat;
        readonly FrameNumber: VariantWithInt;
    };
    PhysicsPostStep: {
        readonly World: EventPointer<PhysicsWorld>;
        readonly TimeStep: VariantWithFloat;
        readonly FrameNumber: VariantWithInt;
    };
    PhysicsPreStep: {
        readonly World: EventPointer<PhysicsWorld>;
        readonly TimeStep: VariantWithFloat;
        readonly FrameNumber: VariantWithInt;
    };
    PhysicsUpdateContact2D: {
        readonly World: EventPointer<PhysicsWorld2D>;
        readonly BodyA: EventPointer<RigidBody2D>;
        readonly BodyB: EventPointer<RigidBody2D>;
        readonly NodeA: EventPointer<Node>;
        readonly NodeB: EventPointer<Node>;
        readonly Contacts: VariantWithBuffer;
        readonly ShapeA: EventPointer<CollisionShape2D>;
        readonly ShapeB: EventPointer<CollisionShape2D>;
        readonly Enabled: VariantWithBool;
    };
    PlayerSessionDisconnected: {
        readonly Connection: EventPointer<Connection>;
        readonly UserId: VariantWithInt64;
        readonly ReconnectTimeout: VariantWithFloat;
    };
    PlayerSessionJoined: {
        readonly Connection: EventPointer<Connection>;
        readonly UserId: VariantWithInt64;
    };
    PlayerSessionLeft: {
        readonly UserId: VariantWithInt64;
        readonly Reason: VariantWithString;
    };
    PlayerSessionReconnected: {
        readonly Connection: EventPointer<Connection>;
        readonly UserId: VariantWithInt64;
    };
    Positioned: {
        readonly Element: EventPointer<UIElement>;
        readonly X: VariantWithInt;
        readonly Y: VariantWithInt;
    };
    PostRenderUpdate: {
        readonly TimeStep: VariantWithFloat;
    };
    PostUpdate: {
        readonly TimeStep: VariantWithFloat;
    };
    Pressed: {
        readonly Element: EventPointer<UIElement>;
    };
    ProgressBarChanged: {
        readonly Element: EventPointer<UIElement>;
        readonly Value: VariantWithFloat;
    };
    Released: {
        readonly Element: EventPointer<UIElement>;
    };
    RemoteEventData: {
        readonly Connection: EventPointer<Connection>;
    };
    RenderPathEvent: {
        readonly Name: VariantWithString;
        readonly Scene: EventPointer<Scene>;
        readonly RenderTarget: EventPointer<Texture2D>;
    };
    RenderUpdate: {
        readonly TimeStep: VariantWithFloat;
    };
    Resized: {
        readonly Element: EventPointer<UIElement>;
        readonly Width: VariantWithInt;
        readonly Height: VariantWithInt;
        readonly DX: VariantWithInt;
        readonly DY: VariantWithInt;
    };
    ResourceBackgroundLoaded: {
        readonly ResourceName: VariantWithString;
        readonly Success: VariantWithBool;
        readonly Resource: EventPointer<Resource>;
    };
    ResourceNotFound: {
        readonly ResourceName: VariantWithString;
    };
    RuntimeDebuggerSelectionChanged: {
        readonly Node: EventPointer<Node>;
        readonly Component: EventPointer<Component>;
    };
    SDLRawInput: {
        readonly SDLEvent: SDL_Event;
        readonly Consumed: VariantWithBool;
    };
    SceneDrawableUpdateFinished: {
        readonly Scene: EventPointer<Scene>;
        readonly TimeStep: VariantWithFloat;
    };
    SceneLoadFinished: {
        readonly Scene: EventPointer<Scene>;
    };
    ScenePostUpdate: {
        readonly Scene: EventPointer<Scene>;
        readonly TimeStep: VariantWithFloat;
    };
    SceneSubsystemUpdate: {
        readonly Scene: EventPointer<Scene>;
        readonly TimeStep: VariantWithFloat;
    };
    SceneUpdate: {
        readonly Scene: EventPointer<Scene>;
        readonly TimeStep: VariantWithFloat;
    };
    ScreenMode: {
        readonly Width: VariantWithInt;
        readonly Height: VariantWithInt;
        readonly Fullscreen: VariantWithBool;
        readonly Borderless: VariantWithBool;
        readonly Resizable: VariantWithBool;
        readonly HighDPI: VariantWithBool;
        readonly Monitor: VariantWithInt;
        readonly RefreshRate: VariantWithInt;
    };
    ScrollBarChanged: {
        readonly Element: EventPointer<UIElement>;
        readonly Value: VariantWithFloat;
    };
    SelectionChanged: {
        readonly Element: EventPointer<UIElement>;
    };
    ShaderCompile: {
        readonly Name: VariantWithString;
        readonly ShortName: VariantWithString;
        readonly Status: VariantWithInt;
    };
    ShaderUncompress: {
        readonly Name: VariantWithString;
    };
    SliderChanged: {
        readonly Element: EventPointer<UIElement>;
        readonly Value: VariantWithFloat;
    };
    SliderPaged: {
        readonly Element: EventPointer<UIElement>;
        readonly Offset: VariantWithInt;
        readonly Pressed: VariantWithBool;
    };
    SoundFinished: {
        readonly Node: EventPointer<Node>;
        readonly SoundSource: EventPointer<SoundSource>;
        readonly Sound: EventPointer<Sound>;
    };
    TemporaryChanged: {
        readonly Serializable: EventPointer<Serializable>;
    };
    TerrainCreated: {
        readonly Node: EventPointer<Node>;
    };
    TextChanged: {
        readonly Element: EventPointer<UIElement>;
        readonly Text: VariantWithString;
    };
    TextEditing: {
        readonly Composition: VariantWithString;
        readonly Cursor: VariantWithInt;
        readonly SelectionLength: VariantWithInt;
    };
    TextEntry: {
        readonly Element: EventPointer<UIElement>;
        readonly Text: VariantWithString;
    };
    TextFinished: {
        readonly Element: EventPointer<UIElement>;
        readonly Text: VariantWithString;
        readonly Value: VariantWithFloat;
    };
    TextInput: {
        readonly Text: VariantWithString;
    };
    Toggled: {
        readonly Element: EventPointer<UIElement>;
        readonly State: VariantWithBool;
    };
    Touch: {
        readonly Element: EventPointer<UIElement>;
        readonly X: VariantWithInt;
        readonly Y: VariantWithInt;
    };
    TouchBegin: {
        readonly TouchID: VariantWithInt;
        readonly X: VariantWithInt;
        readonly Y: VariantWithInt;
        readonly Pressure: VariantWithFloat;
    };
    TouchEnd: {
        readonly TouchID: VariantWithInt;
        readonly X: VariantWithInt;
        readonly Y: VariantWithInt;
        readonly Canceled: VariantWithBool;
    };
    TouchMove: {
        readonly TouchID: VariantWithInt;
        readonly X: VariantWithInt;
        readonly Y: VariantWithInt;
        readonly DX: VariantWithInt;
        readonly DY: VariantWithInt;
        readonly Pressure: VariantWithFloat;
    };
    TransportConnectFailed: {
        readonly Address: VariantWithString;
        readonly Port: VariantWithInt;
        readonly Protocol: VariantWithString;
        readonly Error: VariantWithString;
    };
    TransportConnected: {
        readonly Address: VariantWithString;
        readonly Port: VariantWithInt;
        readonly Protocol: VariantWithString;
    };
    TransportData: {
        readonly Address: VariantWithString;
        readonly Port: VariantWithInt;
        readonly Protocol: VariantWithString;
        readonly Data: VariantWithBuffer;
    };
    TransportDisconnected: {
        readonly Address: VariantWithString;
        readonly Port: VariantWithInt;
        readonly Protocol: VariantWithString;
        readonly Reason: VariantWithString;
    };
    UIDropFile: {
        readonly FileName: VariantWithString;
        readonly Element: EventPointer<UIElement>;
        readonly X: VariantWithInt;
        readonly Y: VariantWithInt;
        readonly ElementX: VariantWithInt;
        readonly ElementY: VariantWithInt;
    };
    UIMouseClick: {
        readonly Element: EventPointer<UIElement>;
        readonly X: VariantWithInt;
        readonly Y: VariantWithInt;
        readonly Button: VariantWithInt;
        readonly Buttons: VariantWithInt;
        readonly Qualifiers: VariantWithInt;
    };
    UIMouseClickEnd: {
        readonly Element: EventPointer<UIElement>;
        readonly BeginElement: EventPointer<UIElement>;
        readonly X: VariantWithInt;
        readonly Y: VariantWithInt;
        readonly Button: VariantWithInt;
        readonly Buttons: VariantWithInt;
        readonly Qualifiers: VariantWithInt;
    };
    UIMouseClickReplay: {
        readonly Control: VariantWithString;
        readonly X: VariantWithInt;
        readonly Y: VariantWithInt;
        readonly Button: VariantWithInt;
        readonly Buttons: VariantWithInt;
        readonly Qualifiers: VariantWithInt;
    };
    UIMouseClickReplayPlay: {
        readonly Control: VariantWithString;
        readonly X: VariantWithInt;
        readonly Y: VariantWithInt;
        readonly Button: VariantWithInt;
        readonly Buttons: VariantWithInt;
        readonly Qualifiers: VariantWithInt;
    };
    UIMouseClicked: {
        readonly Element: EventPointer<UIElement>;
        readonly BeginElement: EventPointer<UIElement>;
        readonly X: VariantWithInt;
        readonly Y: VariantWithInt;
        readonly Button: VariantWithInt;
        readonly Buttons: VariantWithInt;
        readonly Qualifiers: VariantWithInt;
    };
    UIMouseDoubleClick: {
        readonly Element: EventPointer<UIElement>;
        readonly X: VariantWithInt;
        readonly Y: VariantWithInt;
        readonly XBegin: VariantWithInt;
        readonly YBegin: VariantWithInt;
        readonly Button: VariantWithInt;
        readonly Buttons: VariantWithInt;
        readonly Qualifiers: VariantWithInt;
    };
    UIMouseEnter: {
        readonly Element: EventPointer<UIElement>;
    };
    UIMouseLeave: {
        readonly Element: EventPointer<UIElement>;
    };
    UIMouseRealClick: {
        readonly Element: EventPointer<UIElement>;
        readonly X: VariantWithInt;
        readonly Y: VariantWithInt;
        readonly Button: VariantWithInt;
        readonly Buttons: VariantWithInt;
        readonly Qualifiers: VariantWithInt;
    };
    UnhandledKey: {
        readonly Element: EventPointer<UIElement>;
        readonly Key: VariantWithInt;
        readonly Buttons: VariantWithInt;
        readonly Qualifiers: VariantWithInt;
    };
    UnknownResourceType: {
        readonly ResourceType: VariantWithStringHash;
    };
    Update: {
        readonly TimeStep: VariantWithFloat;
    };
    UpdateSmoothing: {
        readonly Constant: VariantWithFloat;
        readonly SquaredSnapThreshold: VariantWithFloat;
    };
    UserStat: {
        readonly Type: VariantWithString;
        readonly Arg: VariantWithString;
    };
    ViewBuffersReady: {
        readonly View: View;
        readonly Texture: EventPointer<Texture>;
        readonly Surface: RenderSurface;
        readonly Scene: EventPointer<Scene>;
        readonly Camera: EventPointer<Camera>;
    };
    ViewChanged: {
        readonly Element: EventPointer<UIElement>;
        readonly X: VariantWithInt;
        readonly Y: VariantWithInt;
    };
    ViewGlobalShaderParameters: {
        readonly View: View;
        readonly Texture: EventPointer<Texture>;
        readonly Surface: RenderSurface;
        readonly Scene: EventPointer<Scene>;
        readonly Camera: EventPointer<Camera>;
    };
    VisibleChanged: {
        readonly Element: EventPointer<UIElement>;
        readonly Visible: VariantWithBool;
    };
    VoxelAssemblyMemberDetached: {
        readonly Assembly: EventPointer<VoxelAssembly>;
        readonly Volume: EventPointer<VoxelVolume>;
        readonly Force: VariantWithVector3;
        readonly Torque: VariantWithVector3;
        readonly BreakFactor: VariantWithFloat;
        readonly Reason: Variant;
    };
    VoxelAssemblyRootChanged: {
        readonly Assembly: EventPointer<VoxelAssembly>;
        readonly OldRoot: EventPointer<VoxelVolume>;
        readonly NewRoot: EventPointer<VoxelVolume>;
    };
    VoxelContact: {
        readonly VolumeA: EventPointer<VoxelVolume>;
        readonly VolumeB: EventPointer<VoxelVolume>;
        readonly Position: VariantWithVector3;
        readonly Velocity: VariantWithFloat;
    };
    VoxelContentReady: {
        readonly Volume: EventPointer<VoxelVolume>;
        readonly CollisionReady: VariantWithBool;
    };
    VoxelDamaged: {
        readonly Volume: EventPointer<VoxelVolume>;
        readonly Position: VariantWithVector3;
        readonly Radius: VariantWithFloat;
        readonly Removed: VariantWithInt;
        readonly Material: VariantWithInt;
    };
    VoxelFragmentFrozen: {
        readonly Volume: EventPointer<VoxelVolume>;
        readonly Position: VariantWithVector3;
    };
    VoxelInitialSyncFinished: {
        readonly World: EventPointer<VoxelPhysicsWorld>;
    };
    VoxelSevered: {
        readonly Volume: EventPointer<VoxelVolume>;
        readonly Fragment: EventPointer<VoxelVolume>;
        readonly Voxels: VariantWithInt;
        readonly Anchored: VariantWithBool;
    };
    VoxelSyncFailed: {
        readonly Reason: VariantWithString;
    };
    WindowPos: {
        readonly X: VariantWithInt;
        readonly Y: VariantWithInt;
    };
    WorldPartitionReady: {
        readonly Component: EventPointer<WorldPartitionComponent>;
    };
}
type FieldCallback<K extends keyof EventFields> = (this: void, event: K, fields: EventFields[K]) => void;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare function SubscribeToEventFields<K extends keyof EventFields>(...args: [eventName: K, callback: FieldCallback<K>, sender?: Node]): void;
export declare function SubscribeToEventFields<K extends keyof EventFields>(...args: [eventName: K, callback: FieldCallback<K>, sender: Scene]): void;
export declare function SubscribeToEventFields<K extends keyof EventFields>(...args: [eventName: K, callback: FieldCallback<K>, sender: Component]): void;
export declare function SubscribeToEventFields<K extends keyof EventFields>(...args: [eventName: K, callback: FieldCallback<K>, sender: UIElement]): void;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare function SubscribeToNamedEvent(name: string, callback: (this: void, name: string, values: VariantMap) => void, sender?: Node): void;
export {};
