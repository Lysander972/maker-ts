import * as ApiResources from './resources.js'
import * as Raw from 'maker/internal'
import { checkSdkReturn } from './checkSdkReturn.js'
import { Option } from 'static-oop-for-aot'
import {
  AnimationInstance,
  ObjectAnimationInstance,
  ParticleEffect2DInstance,
  ParticleEffectInstance,
  ResourceInstance,
  SoundInstance,
  Texture2DInstance,
  TextureInstance,
  VariantInstance,
  VariantMapInstance,
  VectorBufferInstance,
  type Animation,
  type ObjectAnimation,
  type ParticleEffect,
  type ParticleEffect2D,
  type Resource,
  type Sound,
  type Texture,
  type Texture2D,
  type Variant,
  type VariantMap,
  type VectorBuffer,
} from './resources.js'
import {
  AnimationStateInstance,
  CameraInstance,
  CollisionShape2DInstance,
  ComponentInstance,
  CrowdAgentInstance,
  DrawableInstance,
  NavigationMeshInstance,
  NodeInstance,
  ObstacleInstance,
  PhysicsWorld2DInstance,
  PhysicsWorldInstance,
  RigidBody2DInstance,
  RigidBodyInstance,
  SceneInstance,
  SoundSourceInstance,
  UIElementInstance,
  VoxelAssemblyInstance,
  VoxelPhysicsWorldInstance,
  VoxelVolumeInstance,
  WorldPartitionComponentInstance,
  type AnimationState,
  type Camera,
  type CollisionShape2D,
  type Component,
  type CrowdAgent,
  type Drawable,
  type NavigationMesh,
  type Node,
  type Obstacle,
  type PhysicsWorld,
  type PhysicsWorld2D,
  type RigidBody,
  type RigidBody2D,
  type Scene,
  type SoundSource,
  type UIElement,
  type VoxelAssembly,
  type VoxelPhysicsWorld,
  type VoxelVolume,
  type WorldPartitionComponent,
} from './scene.js'
import {
  IntVector2Instance,
  StringHashInstance,
  Vector3Instance,
  type IntVector2,
  StringHash,
  type Vector3,
} from './math.js'
import { RenderSurfaceInstance, type RenderSurface } from './rendering.js'
import {
  ConnectionInstance,
  DbConnectionInstance,
  type Connection,
  type DbConnection,
} from './services.js'
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class ViewInstance {
  /** @internal */
  public readonly native: Raw.View
  private constructor(value: Raw.View) {
    this.native = value
  }
  /** @internal */
  public static wrap(value: Raw.View): ViewInstance {
    return new ViewInstance(value)
  }
  public equals(other: View): boolean {
    return this.native === other.native
  }
}
export type View = ViewInstance

/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class SDL_EventInstance {
  /** @internal */
  public readonly native: Raw.SDL_Event
  private constructor(value: Raw.SDL_Event) {
    this.native = value
  }
  /** @internal */
  public static wrap(value: Raw.SDL_Event): SDL_EventInstance {
    return new SDL_EventInstance(value)
  }
  public equals(other: SDL_Event): boolean {
    return this.native === other.native
  }
}
export type SDL_Event = SDL_EventInstance

/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class SerializableInstance {
  /** @internal */
  public readonly native: Raw.Serializable
  private constructor(value: Raw.Serializable) {
    this.native = value
  }
  /** @internal */
  public static wrap(value: Raw.Serializable): SerializableInstance {
    return new SerializableInstance(value)
  }
  public get temporary(): boolean {
    return this.native.temporary
  }
  public set temporary(value: boolean) {
    this.native.temporary = value
  }
  public SetTemporary(enable: boolean): void {
    const [result] = this.native.SetTemporary(enable)
    checkSdkReturn(result, 'Serializable:SetTemporary .emmylua/Serializable.d.lua:10 #1', {
      kind: 'nil',
    })
  }
  public IsTemporary(): boolean {
    return checkSdkReturn(
      this.native.IsTemporary(),
      'Serializable:IsTemporary .emmylua/Serializable.d.lua:13 #1',
      { kind: 'boolean' },
    )
  }
  public SetInterceptNetworkUpdate(attributeName: string, enable: boolean): void {
    const [result] = this.native.SetInterceptNetworkUpdate(attributeName, enable)
    checkSdkReturn(
      result,
      'Serializable:SetInterceptNetworkUpdate .emmylua/Serializable.d.lua:18 #1',
      { kind: 'nil' },
    )
  }
  public GetInterceptNetworkUpdate(attributeName: string): boolean {
    return checkSdkReturn(
      this.native.GetInterceptNetworkUpdate(attributeName),
      'Serializable:GetInterceptNetworkUpdate .emmylua/Serializable.d.lua:22 #1',
      { kind: 'boolean' },
    )
  }
  public ApplyAttributes(): void {
    const [result] = this.native.ApplyAttributes()
    checkSdkReturn(result, 'Serializable:ApplyAttributes .emmylua/Serializable.d.lua:25 #1', {
      kind: 'nil',
    })
  }
  public GetAttribute(index: number): Variant {
    return VariantInstance.wrap(
      checkSdkReturn(
        this.native.GetAttribute(index),
        'Serializable:GetAttribute .emmylua/Serializable.d.lua:43 #1',
        { kind: 'Variant', classes: ['Variant'] },
      ),
    )
  }
  public GetAttributeDefault(index: number): Variant {
    return VariantInstance.wrap(
      checkSdkReturn(
        this.native.GetAttributeDefault(index),
        'Serializable:GetAttributeDefault .emmylua/Serializable.d.lua:51 #1',
        { kind: 'Variant', classes: ['Variant'] },
      ),
    )
  }
  public GetNumAttributes(): number {
    return checkSdkReturn(
      this.native.GetNumAttributes(),
      'Serializable:GetNumAttributes .emmylua/Serializable.d.lua:58 #1',
      { kind: 'integer' },
    )
  }

  public SetAttribute(index: number, value: ApiResources.VariantInstance): boolean {
    return checkSdkReturn(
      this.native.SetAttribute(index, value.native),
      'Serializable:SetAttribute .emmylua/Serializable.d.lua:34 #1',
      { kind: 'boolean' },
    )
  }

  public SetAttributeByName(name: string, value: ApiResources.VariantInstance): boolean {
    return checkSdkReturn(
      this.native.SetAttribute(name, value.native),
      'Serializable:SetAttribute .emmylua/Serializable.d.lua:39 #1',
      { kind: 'boolean' },
    )
  }

  public GetAttributeByName(name: string): ApiResources.VariantInstance {
    return ApiResources.VariantInstance.wrap(
      checkSdkReturn(
        this.native.GetAttribute(name),
        'Serializable:GetAttribute .emmylua/Serializable.d.lua:47 #1',
        { kind: 'Variant', classes: ['Variant'] },
      ),
    )
  }

  public GetAttributeDefaultByName(name: string): ApiResources.VariantInstance {
    return ApiResources.VariantInstance.wrap(
      checkSdkReturn(
        this.native.GetAttributeDefault(name),
        'Serializable:GetAttributeDefault .emmylua/Serializable.d.lua:55 #1',
        { kind: 'Variant', classes: ['Variant'] },
      ),
    )
  }
}
export type Serializable = SerializableInstance
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */

export interface EventData {
  AnimationAllStoppingEvent: { readonly Node: AnimationState }
  AnimationControllerPostUpdate: { readonly Node: Node; readonly TimeStep: number }
  AnimationControllerPreUpdate: { readonly Node: Node; readonly TimeStep: number }
  AnimationFinished: {
    readonly Node: Node
    readonly Animation: Animation
    readonly Name: string
    readonly Looped: boolean
  }
  AnimationFinishedEventEx: {
    readonly Node: Node
    readonly State: AnimationState
    readonly HandleHash: StringHash
    readonly NameHash: StringHash
    readonly Completed: boolean
    readonly Animation: Animation
    readonly Name: string
    readonly Looped: boolean
  }
  AnimationSuppressedEvent: {
    readonly Node: Node
    readonly HandleHash: StringHash
    readonly NameHash: StringHash
    readonly Occluded: boolean
  }
  AnimationTrigger: {
    readonly Node: Node
    readonly Animation: Animation
    readonly Name: string
    readonly Time: number
    readonly Data: Variant
  }
  AnimationUpdate: { readonly Scene: Scene; readonly TimeStep: number }
  AppDidEnterBackground: never
  AppDidEnterForebackground: never
  AppLowMemory: never
  AppTerminating: never
  AppWillEnterBackground: never
  AppWillEnterForeground: never
  AsyncExecFinished: { readonly RequestID: number; readonly ExitCode: number }
  AsyncLoadFinished: { readonly Scene: Scene }
  AsyncLoadProgress: {
    readonly Scene: Scene
    readonly Progress: number
    readonly LoadedNodes: number
    readonly TotalNodes: number
    readonly LoadedResources: number
    readonly TotalResources: number
  }
  AttributeAnimationAdded: {
    readonly ObjectAnimation: ObjectAnimation
    readonly AttributeAnimationName: string
  }
  AttributeAnimationRemoved: {
    readonly ObjectAnimation: ObjectAnimation
    readonly AttributeAnimationName: string
  }
  AttributeAnimationUpdate: { readonly Scene: Scene; readonly TimeStep: number }
  BeforeBeginFrame: { readonly FrameNumber: number; readonly TimeStep: number }
  BeforeRestartGame: never
  BeginAllViewRender: never
  BeginFrame: { readonly FrameNumber: number; readonly TimeStep: number }
  BeginRendering: never
  BeginReplayFrame: { readonly FrameNumber: number; readonly TimeStep: number }
  BeginViewRender: {
    readonly View: View
    readonly Texture: Texture
    readonly Surface: RenderSurface
    readonly Scene: Scene
    readonly Camera: Camera
  }
  BeginViewUpdate: {
    readonly View: View
    readonly Texture: Texture
    readonly Surface: RenderSurface
    readonly Scene: Scene
    readonly Camera: Camera
  }
  BoneHierarchyCreated: { readonly Node: Node }
  ChangeLanguage: never
  Click: {
    readonly Element: UIElement
    readonly X: number
    readonly Y: number
    readonly Button: number
    readonly Buttons: number
    readonly Qualifiers: number
  }
  ClickEnd: {
    readonly Element: UIElement
    readonly BeginElement: UIElement
    readonly X: number
    readonly Y: number
    readonly Button: number
    readonly Buttons: number
    readonly Qualifiers: number
  }
  ClientConnected: { readonly Connection: Connection }
  ClientDisconnected: { readonly Connection: Connection }
  ClientIdentity: { readonly Connection: Connection; readonly Allow: boolean }
  ClientIdentityAccepted: { readonly Connection: Connection }
  ClientSceneLoaded: { readonly Connection: Connection }
  ComponentAdded: { readonly Scene: Scene; readonly Node: Node; readonly Component: Component }
  ComponentCloned: {
    readonly Scene: Scene
    readonly Component: Component
    readonly CloneComponent: Component
  }
  ComponentEnabledChanged: {
    readonly Scene: Scene
    readonly Node: Node
    readonly Component: Component
  }
  ComponentRemoved: { readonly Scene: Scene; readonly Node: Node; readonly Component: Component }
  ComputeDispatchFailed: {
    readonly Shader: string
    readonly Sequence: number
    readonly Error: string
  }
  ConnectFailed: never
  ConsoleCommand: { readonly Command: string; readonly Id: string }
  CrowdAgentFailure: {
    readonly Node: Node
    readonly CrowdAgent: CrowdAgent
    readonly Position: Vector3
    readonly Velocity: Vector3
    readonly CrowdAgentState: number
    readonly CrowdTargetState: number
  }
  CrowdAgentFormation: {
    readonly Node: Node
    readonly CrowdAgent: CrowdAgent
    readonly Index: number
    readonly Size: number
    readonly Position: Vector3
  }
  CrowdAgentNodeFailure: {
    readonly Node: Node
    readonly CrowdAgent: CrowdAgent
    readonly Position: Vector3
    readonly Velocity: Vector3
    readonly CrowdAgentState: number
    readonly CrowdTargetState: number
  }
  CrowdAgentNodeFormation: {
    readonly Node: Node
    readonly CrowdAgent: CrowdAgent
    readonly Index: number
    readonly Size: number
    readonly Position: Vector3
  }
  CrowdAgentNodeReposition: {
    readonly Node: Node
    readonly CrowdAgent: CrowdAgent
    readonly Position: Vector3
    readonly Velocity: Vector3
    readonly Arrived: boolean
    readonly TimeStep: number
  }
  CrowdAgentNodeStateChanged: {
    readonly Node: Node
    readonly CrowdAgent: CrowdAgent
    readonly Position: Vector3
    readonly Velocity: Vector3
    readonly CrowdAgentState: number
    readonly CrowdTargetState: number
  }
  CrowdAgentReposition: {
    readonly Node: Node
    readonly CrowdAgent: CrowdAgent
    readonly Position: Vector3
    readonly Velocity: Vector3
    readonly Arrived: boolean
    readonly TimeStep: number
  }
  CrowdAgentStateChanged: {
    readonly Node: Node
    readonly CrowdAgent: CrowdAgent
    readonly Position: Vector3
    readonly Velocity: Vector3
    readonly CrowdAgentState: number
    readonly CrowdTargetState: number
  }
  CustomValue: never
  DbCursor: {
    readonly DbConnection: DbConnection
    readonly SQL: string
    readonly NumCols: number
    readonly ColValues: ReadonlyArray<Variant>
    readonly ColHeaders: ReadonlyArray<string>
    readonly Filter: boolean
    readonly Abort: boolean
  }
  Defocused: { readonly Element: UIElement }
  DeviceLost: never
  DeviceReset: never
  DiskQuotaExceeded: { readonly Path: string }
  DoubleClick: {
    readonly Element: UIElement
    readonly X: number
    readonly Y: number
    readonly XBegin: number
    readonly YBegin: number
    readonly Button: number
    readonly Buttons: number
    readonly Qualifiers: number
  }
  DragBegin: {
    readonly Element: UIElement
    readonly X: number
    readonly Y: number
    readonly ElementX: number
    readonly ElementY: number
    readonly Buttons: number
    readonly NumButtons: number
  }
  DragCancel: {
    readonly Element: UIElement
    readonly X: number
    readonly Y: number
    readonly ElementX: number
    readonly ElementY: number
    readonly Buttons: number
    readonly NumButtons: number
  }
  DragDropFinish: {
    readonly Source: UIElement
    readonly Target: UIElement
    readonly Accept: boolean
  }
  DragDropTest: { readonly Source: UIElement; readonly Target: UIElement; readonly Accept: boolean }
  DragEnd: {
    readonly Element: UIElement
    readonly X: number
    readonly Y: number
    readonly ElementX: number
    readonly ElementY: number
    readonly Buttons: number
    readonly NumButtons: number
  }
  DragMove: {
    readonly Element: UIElement
    readonly X: number
    readonly Y: number
    readonly DX: number
    readonly DY: number
    readonly ElementX: number
    readonly ElementY: number
    readonly Buttons: number
    readonly NumButtons: number
  }
  DrawableBatchesChanged: { readonly Drawable: Drawable }
  DropFile: { readonly FileName: string }
  DumpTest: never
  ElementAdded: {
    readonly Root: UIElement
    readonly Parent: UIElement
    readonly Element: UIElement
  }
  ElementRemoved: {
    readonly Root: UIElement
    readonly Parent: UIElement
    readonly Element: UIElement
  }
  EndAllViewsRender: never
  EndFrame: never
  EndRendering: never
  EndViewRender: {
    readonly View: View
    readonly Texture: Texture
    readonly Surface: RenderSurface
    readonly Scene: Scene
    readonly Camera: Camera
  }
  EndViewUpdate: {
    readonly View: View
    readonly Texture: Texture
    readonly Surface: RenderSurface
    readonly Scene: Scene
    readonly Camera: Camera
  }
  ExitRequested: never
  FileChanged: { readonly FileName: string; readonly ResourceName: string }
  FileSelected: { readonly FileName: string; readonly Filter: string; readonly OK: boolean }
  FinishResources: never
  FocusChanged: { readonly Element: UIElement; readonly ClickedElement: UIElement }
  Focused: { readonly Element: UIElement; readonly ByKey: boolean }
  FrameIdle: { readonly Budget: number }
  GPUHandleChanged: never
  GameSessionStarted: { readonly IsReconnect: boolean; readonly SessionId: string }
  GestureInput: {
    readonly GestureID: number
    readonly CenterX: number
    readonly CenterY: number
    readonly NumFingers: number
    readonly Error: number
  }
  GestureRecorded: { readonly GestureID: number }
  HoverBegin: {
    readonly Element: UIElement
    readonly X: number
    readonly Y: number
    readonly ElementX: number
    readonly ElementY: number
  }
  HoverEnd: { readonly Element: UIElement }
  IKEffectorTargetChanged: { readonly EffectorNode: Node; readonly TargetNode: Node }
  InputBegin: never
  InputEnd: never
  InputFocus: { readonly Focus: boolean; readonly Minimized: boolean }
  InputReset: never
  InterceptNetworkUpdate: {
    readonly Serializable: Serializable
    readonly TimeStamp: number
    readonly Index: number
    readonly Name: string
    readonly Value: Variant
  }
  ItemClicked: {
    readonly Element: UIElement
    readonly Item: UIElement
    readonly Selection: number
    readonly Button: number
    readonly Buttons: number
    readonly Qualifiers: number
  }
  ItemDeselected: { readonly Element: UIElement; readonly Selection: number }
  ItemDoubleClicked: {
    readonly Element: UIElement
    readonly Item: UIElement
    readonly Selection: number
    readonly Button: number
    readonly Buttons: number
    readonly Qualifiers: number
  }
  ItemSelected: { readonly Element: UIElement; readonly Selection: number }
  JoystickAxisMove: {
    readonly JoystickID: number
    readonly Button: number
    readonly Position: number
  }
  JoystickButtonDown: { readonly JoystickID: number; readonly Button: number }
  JoystickButtonUp: { readonly JoystickID: number; readonly Button: number }
  JoystickConnected: { readonly JoystickID: number }
  JoystickDisconnected: { readonly JoystickID: number }
  JoystickHatMove: {
    readonly JoystickID: number
    readonly Button: number
    readonly Position: number
  }
  KeyDown: {
    readonly Key: number
    readonly Scancode: number
    readonly Buttons: number
    readonly Qualifiers: number
    readonly Repeat: boolean
  }
  KeyUp: {
    readonly Key: number
    readonly Scancode: number
    readonly Buttons: number
    readonly Qualifiers: number
  }
  LayoutUpdated: { readonly Element: UIElement }
  LoadFailed: { readonly ResourceName: string }
  LogMessage: { readonly Message: string; readonly Level: number; readonly CustomLog: string }
  MenuSelected: { readonly Element: UIElement }
  MergeLight: never
  MessageACK: { readonly OK: boolean }
  ModalChanged: { readonly Element: UIElement; readonly Modal: boolean }
  MouseButtonDown: {
    readonly X: number
    readonly Y: number
    readonly Button: number
    readonly Buttons: number
    readonly Qualifiers: number
  }
  MouseButtonUp: {
    readonly X: number
    readonly Y: number
    readonly Button: number
    readonly Buttons: number
    readonly Qualifiers: number
  }
  MouseModeChanged: { readonly Mode: number; readonly MouseLocked: boolean }
  MouseMove: {
    readonly X: number
    readonly Y: number
    readonly DX: number
    readonly DY: number
    readonly Buttons: number
    readonly Qualifiers: number
  }
  MouseVisibleChanged: { readonly Visible: boolean }
  MouseWheel: { readonly Wheel: number; readonly Buttons: number; readonly Qualifiers: number }
  MultiGesture: {
    readonly CenterX: number
    readonly CenterY: number
    readonly NumFingers: number
    readonly DTheta: number
    readonly DDist: number
  }
  NameChanged: { readonly Element: UIElement }
  NanoVGRender: never
  NavigationAllTilesRemoved: { readonly Node: Node; readonly Mesh: NavigationMesh }
  NavigationAreaRebuilt: {
    readonly Node: Node
    readonly Mesh: NavigationMesh
    readonly BoundsMin: Vector3
    readonly BoundsMax: Vector3
  }
  NavigationMeshRebuilt: { readonly Node: Node; readonly Mesh: NavigationMesh }
  NavigationObstacleAdded: {
    readonly Node: Node
    readonly Obstacle: Obstacle
    readonly Position: Vector3
    readonly Radius: number
    readonly Height: number
  }
  NavigationObstacleRemoved: {
    readonly Node: Node
    readonly Obstacle: Obstacle
    readonly Position: Vector3
    readonly Radius: number
    readonly Height: number
  }
  NavigationTileAdded: {
    readonly Node: Node
    readonly Mesh: NavigationMesh
    readonly Tile: IntVector2
  }
  NavigationTileRemoved: {
    readonly Node: Node
    readonly Mesh: NavigationMesh
    readonly Tile: IntVector2
  }
  NetworkBanned: never
  NetworkHostDiscovered: {
    readonly Address: string
    readonly Port: number
    readonly Beacon: Option<VariantMap>
  }
  NetworkInvalidPassword: never
  NetworkMessage: {
    readonly Connection: Connection
    readonly MessageID: number
    readonly Data: VectorBuffer
  }
  NetworkNatMasterConnectionFailed: { readonly Address: string; readonly Port: number }
  NetworkNatMasterConnectionSucceeded: { readonly Address: string; readonly Port: number }
  NetworkNatPunchtroughFailed: { readonly Address: string; readonly Port: number }
  NetworkNatPunchtroughSucceeded: { readonly Address: string; readonly Port: number }
  NetworkReconnected: never
  NetworkReconnecting: never
  NetworkSceneLoadFailed: { readonly Connection: Connection }
  NetworkUpdate: never
  NetworkUpdateSent: never
  NodeAdded: { readonly Scene: Scene; readonly Parent: Node; readonly Node: Node }
  NodeBeginContact2D: {
    readonly Body: RigidBody2D
    readonly OtherNode: Node
    readonly OtherBody: RigidBody2D
    readonly Contacts: VectorBuffer
    readonly Shape: CollisionShape2D
    readonly OtherShape: CollisionShape2D
  }
  NodeCloned: { readonly Scene: Scene; readonly Node: Node; readonly CloneNode: Node }
  NodeCollision: {
    readonly Node: Node
    readonly Body: RigidBody
    readonly OtherNode: Node
    readonly OtherBody: RigidBody
    readonly Trigger: boolean
    readonly Contacts: VectorBuffer
  }
  NodeCollisionEnd: {
    readonly Node: Node
    readonly Body: RigidBody
    readonly OtherNode: Node
    readonly OtherBody: RigidBody
    readonly Trigger: boolean
  }
  NodeCollisionStart: {
    readonly Node: Node
    readonly Body: RigidBody
    readonly OtherNode: Node
    readonly OtherBody: RigidBody
    readonly Trigger: boolean
    readonly Contacts: VectorBuffer
  }
  NodeEnabledChanged: { readonly Scene: Scene; readonly Node: Node }
  NodeEndContact2D: {
    readonly Body: RigidBody2D
    readonly OtherNode: Node
    readonly OtherBody: RigidBody2D
    readonly Contacts: VectorBuffer
    readonly Shape: CollisionShape2D
    readonly OtherShape: CollisionShape2D
  }
  NodeNameChanged: { readonly Scene: Scene; readonly Node: Node }
  NodeRemoved: { readonly Scene: Scene; readonly Parent: Node; readonly Node: Node }
  NodeTagAdded: { readonly Scene: Scene; readonly Node: Node; readonly Tag: string }
  NodeTagRemoved: { readonly Scene: Scene; readonly Node: Node; readonly Tag: string }
  NodeUpdateContact2D: {
    readonly Body: RigidBody2D
    readonly OtherNode: Node
    readonly OtherBody: RigidBody2D
    readonly Contacts: VectorBuffer
    readonly Shape: CollisionShape2D
    readonly OtherShape: CollisionShape2D
    readonly Enabled: boolean
  }
  OrientationChanged: { readonly Orientation: number }
  ParticleEffectFinished: { readonly Node: Node; readonly Effect: ParticleEffect }
  ParticlesDuration: { readonly Node: Node; readonly Effect: ParticleEffect2D }
  ParticlesEnd: { readonly Node: Node; readonly Effect: ParticleEffect2D }
  PhysicsBeginContact2D: {
    readonly World: PhysicsWorld2D
    readonly BodyA: RigidBody2D
    readonly BodyB: RigidBody2D
    readonly NodeA: Node
    readonly NodeB: Node
    readonly Contacts: VectorBuffer
    readonly ShapeA: CollisionShape2D
    readonly ShapeB: CollisionShape2D
  }
  PhysicsCollision: {
    readonly World: PhysicsWorld
    readonly NodeA: Node
    readonly NodeB: Node
    readonly BodyA: RigidBody
    readonly BodyB: RigidBody
    readonly Trigger: boolean
    readonly Contacts: VectorBuffer
  }
  PhysicsCollisionEnd: {
    readonly World: PhysicsWorld
    readonly NodeA: Node
    readonly NodeB: Node
    readonly BodyA: RigidBody
    readonly BodyB: RigidBody
    readonly Trigger: boolean
  }
  PhysicsCollisionStart: {
    readonly World: PhysicsWorld
    readonly NodeA: Node
    readonly NodeB: Node
    readonly BodyA: RigidBody
    readonly BodyB: RigidBody
    readonly Trigger: boolean
    readonly Contacts: VectorBuffer
  }
  PhysicsEndContact2D: {
    readonly World: PhysicsWorld2D
    readonly BodyA: RigidBody2D
    readonly BodyB: RigidBody2D
    readonly NodeA: Node
    readonly NodeB: Node
    readonly Contacts: VectorBuffer
    readonly ShapeA: CollisionShape2D
    readonly ShapeB: CollisionShape2D
  }
  PhysicsMotionStates: {
    readonly World: PhysicsWorld
    readonly TimeStep: number
    readonly FrameNumber: number
  }
  PhysicsPostStep: {
    readonly World: PhysicsWorld
    readonly TimeStep: number
    readonly FrameNumber: number
  }
  PhysicsPreStep: {
    readonly World: PhysicsWorld
    readonly TimeStep: number
    readonly FrameNumber: number
  }
  PhysicsUpdateContact2D: {
    readonly World: PhysicsWorld2D
    readonly BodyA: RigidBody2D
    readonly BodyB: RigidBody2D
    readonly NodeA: Node
    readonly NodeB: Node
    readonly Contacts: VectorBuffer
    readonly ShapeA: CollisionShape2D
    readonly ShapeB: CollisionShape2D
    readonly Enabled: boolean
  }
  PlayerSessionDisconnected: {
    readonly Connection: Connection
    readonly UserId: number
    readonly ReconnectTimeout: number
  }
  PlayerSessionJoined: { readonly Connection: Connection; readonly UserId: number }
  PlayerSessionLeft: { readonly UserId: number; readonly Reason: string }
  PlayerSessionReconnected: { readonly Connection: Connection; readonly UserId: number }
  Positioned: { readonly Element: UIElement; readonly X: number; readonly Y: number }
  PostPreRenderUI: never
  PostRenderUI: never
  PostRenderUpdate: { readonly TimeStep: number }
  PostUpdate: { readonly TimeStep: number }
  PreEndFrame: never
  PreRenderUI: never
  PreRenderUpdate: never
  Pressed: { readonly Element: UIElement }
  ProgressBarChanged: { readonly Element: UIElement; readonly Value: number }
  Released: { readonly Element: UIElement }
  ReloadFailed: never
  ReloadFinished: never
  ReloadStarted: never
  RemoteEventData: { readonly Connection: Connection }
  RenderPathEvent: {
    readonly Name: string
    readonly Scene: Scene
    readonly RenderTarget: Texture2D
  }
  RenderQualityApply: never
  RenderSurfaceUpdate: never
  RenderUpdate: { readonly TimeStep: number }
  Resized: {
    readonly Element: UIElement
    readonly Width: number
    readonly Height: number
    readonly DX: number
    readonly DY: number
  }
  ResourceBackgroundLoaded: {
    readonly ResourceName: string
    readonly Success: boolean
    readonly Resource: Resource
  }
  ResourceNotFound: { readonly ResourceName: string }
  RuntimeDebuggerSelectionChanged: { readonly Node: Node; readonly Component: Component }
  SDLRawInput: { readonly SDLEvent: SDL_Event; readonly Consumed: boolean }
  SceneDrawableUpdateFinished: { readonly Scene: Scene; readonly TimeStep: number }
  SceneLoadFinished: { readonly Scene: Scene }
  ScenePostUpdate: { readonly Scene: Scene; readonly TimeStep: number }
  SceneSubsystemUpdate: { readonly Scene: Scene; readonly TimeStep: number }
  SceneUpdate: { readonly Scene: Scene; readonly TimeStep: number }
  ScreenMode: {
    readonly Width: number
    readonly Height: number
    readonly Fullscreen: boolean
    readonly Borderless: boolean
    readonly Resizable: boolean
    readonly HighDPI: boolean
    readonly Monitor: number
    readonly RefreshRate: number
  }
  ScrollBarChanged: { readonly Element: UIElement; readonly Value: number }
  SelectionChanged: { readonly Element: UIElement }
  ServerConnected: never
  ServerDisconnected: never
  ShaderCompile: { readonly Name: string; readonly ShortName: string; readonly Status: number }
  ShaderUncompress: { readonly Name: string }
  SliderChanged: { readonly Element: UIElement; readonly Value: number }
  SliderPaged: { readonly Element: UIElement; readonly Offset: number; readonly Pressed: boolean }
  SoundFinished: { readonly Node: Node; readonly SoundSource: SoundSource; readonly Sound: Sound }
  TargetPositionChanged: never
  TargetRotationChanged: never
  TemporaryChanged: { readonly Serializable: Serializable }
  TerrainCreated: { readonly Node: Node }
  TextChanged: { readonly Element: UIElement; readonly Text: string }
  TextEditing: {
    readonly Composition: string
    readonly Cursor: number
    readonly SelectionLength: number
  }
  TextEntry: { readonly Element: UIElement; readonly Text: string }
  TextFinished: { readonly Element: UIElement; readonly Text: string; readonly Value: number }
  TextInput: { readonly Text: string }
  TextureFroamtWarn: never
  Toggled: { readonly Element: UIElement; readonly State: boolean }
  Touch: { readonly Element: UIElement; readonly X: number; readonly Y: number }
  TouchBegin: {
    readonly TouchID: number
    readonly X: number
    readonly Y: number
    readonly Pressure: number
  }
  TouchEnd: {
    readonly TouchID: number
    readonly X: number
    readonly Y: number
    readonly Canceled: boolean
  }
  TouchMove: {
    readonly TouchID: number
    readonly X: number
    readonly Y: number
    readonly DX: number
    readonly DY: number
    readonly Pressure: number
  }
  TransportConnectFailed: {
    readonly Address: string
    readonly Port: number
    readonly Protocol: string
    readonly Error: string
  }
  TransportConnected: { readonly Address: string; readonly Port: number; readonly Protocol: string }
  TransportData: {
    readonly Address: string
    readonly Port: number
    readonly Protocol: string
    readonly Data: VectorBuffer
  }
  TransportDisconnected: {
    readonly Address: string
    readonly Port: number
    readonly Protocol: string
    readonly Reason: string
  }
  UIDropFile: {
    readonly FileName: string
    readonly Element: UIElement
    readonly X: number
    readonly Y: number
    readonly ElementX: number
    readonly ElementY: number
  }
  UIMouseClick: {
    readonly Element: UIElement
    readonly X: number
    readonly Y: number
    readonly Button: number
    readonly Buttons: number
    readonly Qualifiers: number
  }
  UIMouseClickEnd: {
    readonly Element: UIElement
    readonly BeginElement: UIElement
    readonly X: number
    readonly Y: number
    readonly Button: number
    readonly Buttons: number
    readonly Qualifiers: number
  }
  UIMouseClickReplay: {
    readonly Control: string
    readonly X: number
    readonly Y: number
    readonly Button: number
    readonly Buttons: number
    readonly Qualifiers: number
  }
  UIMouseClickReplayPlay: {
    readonly Control: string
    readonly X: number
    readonly Y: number
    readonly Button: number
    readonly Buttons: number
    readonly Qualifiers: number
  }
  UIMouseClicked: {
    readonly Element: UIElement
    readonly BeginElement: UIElement
    readonly X: number
    readonly Y: number
    readonly Button: number
    readonly Buttons: number
    readonly Qualifiers: number
  }
  UIMouseDoubleClick: {
    readonly Element: UIElement
    readonly X: number
    readonly Y: number
    readonly XBegin: number
    readonly YBegin: number
    readonly Button: number
    readonly Buttons: number
    readonly Qualifiers: number
  }
  UIMouseEnter: { readonly Element: UIElement }
  UIMouseLeave: { readonly Element: UIElement }
  UIMouseRealClick: {
    readonly Element: UIElement
    readonly X: number
    readonly Y: number
    readonly Button: number
    readonly Buttons: number
    readonly Qualifiers: number
  }
  UnhandledKey: {
    readonly Element: UIElement
    readonly Key: number
    readonly Buttons: number
    readonly Qualifiers: number
  }
  UnknownResourceType: { readonly ResourceType: StringHash }
  Update: { readonly TimeStep: number }
  UpdateSmoothing: { readonly Constant: number; readonly SquaredSnapThreshold: number }
  UserStat: { readonly Type: string; readonly Arg: string }
  ViewBakeShadowMap: never
  ViewBuffersReady: {
    readonly View: View
    readonly Texture: Texture
    readonly Surface: RenderSurface
    readonly Scene: Scene
    readonly Camera: Camera
  }
  ViewChanged: { readonly Element: UIElement; readonly X: number; readonly Y: number }
  ViewGlobalShaderParameters: {
    readonly View: View
    readonly Texture: Texture
    readonly Surface: RenderSurface
    readonly Scene: Scene
    readonly Camera: Camera
  }
  VisibleChanged: { readonly Element: UIElement; readonly Visible: boolean }
  VoxelAssemblyMemberDetached: {
    readonly Assembly: VoxelAssembly
    readonly Volume: VoxelVolume
    readonly Force: Vector3
    readonly Torque: Vector3
    readonly BreakFactor: number
    readonly Reason: Variant
  }
  VoxelAssemblyRootChanged: {
    readonly Assembly: VoxelAssembly
    readonly OldRoot: VoxelVolume
    readonly NewRoot: VoxelVolume
  }
  VoxelContact: {
    readonly VolumeA: VoxelVolume
    readonly VolumeB: VoxelVolume
    readonly Position: Vector3
    readonly Velocity: number
  }
  VoxelContentReady: { readonly Volume: VoxelVolume; readonly CollisionReady: boolean }
  VoxelDamaged: {
    readonly Volume: VoxelVolume
    readonly Position: Vector3
    readonly Radius: number
    readonly Removed: number
    readonly Material: number
  }
  VoxelFragmentFrozen: { readonly Volume: VoxelVolume; readonly Position: Vector3 }
  VoxelInitialSyncFinished: { readonly World: VoxelPhysicsWorld }
  VoxelSevered: {
    readonly Volume: VoxelVolume
    readonly Fragment: VoxelVolume
    readonly Voxels: number
    readonly Anchored: boolean
  }
  VoxelSyncFailed: { readonly Reason: string }
  WindowClosed: never
  WindowPos: { readonly X: number; readonly Y: number }
  WorldPartitionReady: { readonly Component: WorldPartitionComponent }
}
type EventCallback<K extends keyof EventData> = (
  this: void,
  event: K,
  ...payload: EventData[K] extends never ? [] : [data: EventData[K]]
) => void
type EventReceiver<K extends keyof EventData> =
  | { readonly kind: 'snapshot'; readonly receive: EventCallback<K> }
  | (K extends keyof EventFields
      ? { readonly kind: 'fields'; readonly receive: FieldCallback<K> }
      : never)
const subscriptions: {
  readonly [K in Raw.KnownEventName]: (
    this: void,
    callback: EventReceiver<K>,
    sender?: Raw.Object,
  ) => void
} = {
  AnimationAllStoppingEvent: (callback, sender) => {
    const receive = function (
      this: void,
      _type: unknown,
      data: Raw.AnimationAllStoppingEventEventData,
    ) {
      if (callback.kind === 'fields') {
        callback.receive('AnimationAllStoppingEvent', {
          Node: AnimationStateInstance.wrap(
            checkSdkReturn(
              readAnimationStatePointer(
                VariantWithPtr.readVoidPointer(data.Node, 'AnimationState'),
              ),
              'AnimationAllStoppingEventEventData:GetPtr .emmylua/Events.d.lua:295 #1',
              { kind: 'AnimationState', classes: ['AnimationState'] },
            ),
          ),
        })
        return
      }
      callback.receive('AnimationAllStoppingEvent', {
        Node: AnimationStateInstance.wrap(
          checkSdkReturn(
            data.GetPtr('Node'),
            'AnimationAllStoppingEventEventData:GetPtr .emmylua/Events.d.lua:295 #1',
            { kind: 'AnimationState', classes: ['AnimationState'] },
          ),
        ),
      })
    }
    if (sender === undefined) Raw.SubscribeToEvent('AnimationAllStoppingEvent', receive)
    else Raw.SubscribeToEvent(sender, 'AnimationAllStoppingEvent', receive)
  },
  AnimationControllerPostUpdate: (callback, sender) => {
    const receive = function (
      this: void,
      _type: unknown,
      data: Raw.AnimationControllerPostUpdateEventData,
    ) {
      if (callback.kind === 'fields') {
        callback.receive('AnimationControllerPostUpdate', {
          Node: {
            GetPtr: () => eventPointer(data.Node, 'Node'),
          },
          TimeStep: VariantWithFloat.wrap(data.TimeStep),
        })
        return
      }
      callback.receive('AnimationControllerPostUpdate', {
        Node: NodeInstance.wrap(
          checkSdkReturn(
            data.GetPtr('Node'),
            'AnimationControllerPostUpdateEventData:GetPtr .emmylua/Events.d.lua:302 #1',
            { kind: 'Node', classes: ['Node', 'Scene'] },
          ),
        ),
        TimeStep: checkSdkReturn(
          data.GetFloat('TimeStep'),
          'AnimationControllerPostUpdateEventData:GetFloat .emmylua/Events.d.lua:301 #1',
          { kind: 'number' },
        ),
      })
    }
    if (sender === undefined) Raw.SubscribeToEvent('AnimationControllerPostUpdate', receive)
    else Raw.SubscribeToEvent(sender, 'AnimationControllerPostUpdate', receive)
  },
  AnimationControllerPreUpdate: (callback, sender) => {
    const receive = function (
      this: void,
      _type: unknown,
      data: Raw.AnimationControllerPreUpdateEventData,
    ) {
      if (callback.kind === 'fields') {
        callback.receive('AnimationControllerPreUpdate', {
          Node: {
            GetPtr: () => eventPointer(data.Node, 'Node'),
          },
          TimeStep: VariantWithFloat.wrap(data.TimeStep),
        })
        return
      }
      callback.receive('AnimationControllerPreUpdate', {
        Node: NodeInstance.wrap(
          checkSdkReturn(
            data.GetPtr('Node'),
            'AnimationControllerPreUpdateEventData:GetPtr .emmylua/Events.d.lua:309 #1',
            { kind: 'Node', classes: ['Node', 'Scene'] },
          ),
        ),
        TimeStep: checkSdkReturn(
          data.GetFloat('TimeStep'),
          'AnimationControllerPreUpdateEventData:GetFloat .emmylua/Events.d.lua:308 #1',
          { kind: 'number' },
        ),
      })
    }
    if (sender === undefined) Raw.SubscribeToEvent('AnimationControllerPreUpdate', receive)
    else Raw.SubscribeToEvent(sender, 'AnimationControllerPreUpdate', receive)
  },
  AnimationFinished: (callback, sender) => {
    const receive = function (this: void, _type: unknown, data: Raw.AnimationFinishedEventData) {
      if (callback.kind === 'fields') {
        callback.receive('AnimationFinished', {
          Node: {
            GetPtr: () => eventPointer(data.Node, 'Node'),
          },
          Animation: {
            GetPtr: () => eventPointer(data.Animation, 'Animation'),
          },
          Name: VariantWithString.wrap(data.Name),
          Looped: VariantWithBool.wrap(data.Looped),
        })
        return
      }
      callback.receive('AnimationFinished', {
        Node: NodeInstance.wrap(
          checkSdkReturn(
            data.GetPtr('Node'),
            'AnimationFinishedEventData:GetPtr .emmylua/Events.d.lua:318 #1',
            { kind: 'Node', classes: ['Node', 'Scene'] },
          ),
        ),
        Animation: AnimationInstance.wrap(
          checkSdkReturn(
            data.GetPtr('Animation'),
            'AnimationFinishedEventData:GetPtr .emmylua/Events.d.lua:319 #1',
            { kind: 'Animation', classes: ['Animation'] },
          ),
        ),
        Name: checkSdkReturn(
          data.GetString('Name'),
          'AnimationFinishedEventData:GetString .emmylua/Events.d.lua:320 #1',
          { kind: 'string' },
        ),
        Looped: checkSdkReturn(
          data.GetBool('Looped'),
          'AnimationFinishedEventData:GetBool .emmylua/Events.d.lua:317 #1',
          { kind: 'boolean' },
        ),
      })
    }
    if (sender === undefined) Raw.SubscribeToEvent('AnimationFinished', receive)
    else Raw.SubscribeToEvent(sender, 'AnimationFinished', receive)
  },
  AnimationFinishedEventEx: (callback, sender) => {
    const receive = function (
      this: void,
      _type: unknown,
      data: Raw.AnimationFinishedEventExEventData,
    ) {
      if (callback.kind === 'fields') {
        callback.receive('AnimationFinishedEventEx', {
          Node: {
            GetPtr: () => eventPointer(data.Node, 'Node'),
          },
          State: AnimationStateInstance.wrap(
            checkSdkReturn(
              readAnimationStatePointer(
                VariantWithPtr.readVoidPointer(data.State, 'AnimationState'),
              ),
              'AnimationFinishedEventExEventData:GetPtr .emmylua/Events.d.lua:335 #1',
              { kind: 'AnimationState', classes: ['AnimationState'] },
            ),
          ),
          HandleHash: VariantWithStringHash.wrap(data.HandleHash),
          NameHash: VariantWithStringHash.wrap(data.NameHash),
          Completed: VariantWithBool.wrap(data.Completed),
          Animation: {
            GetPtr: () => eventPointer(data.Animation, 'Animation'),
          },
          Name: VariantWithString.wrap(data.Name),
          Looped: VariantWithBool.wrap(data.Looped),
        })
        return
      }
      callback.receive('AnimationFinishedEventEx', {
        Node: NodeInstance.wrap(
          checkSdkReturn(
            data.GetPtr('Node'),
            'AnimationFinishedEventExEventData:GetPtr .emmylua/Events.d.lua:334 #1',
            { kind: 'Node', classes: ['Node', 'Scene'] },
          ),
        ),
        State: AnimationStateInstance.wrap(
          checkSdkReturn(
            data.GetPtr('State'),
            'AnimationFinishedEventExEventData:GetPtr .emmylua/Events.d.lua:335 #1',
            { kind: 'AnimationState', classes: ['AnimationState'] },
          ),
        ),
        HandleHash: StringHashInstance.wrap(
          checkSdkReturn(
            data.GetStringHash('HandleHash'),
            'AnimationFinishedEventExEventData:GetStringHash .emmylua/Events.d.lua:338 #1',
            { kind: 'StringHash', classes: ['StringHash'] },
          ),
        ),
        NameHash: StringHashInstance.wrap(
          checkSdkReturn(
            data.GetStringHash('NameHash'),
            'AnimationFinishedEventExEventData:GetStringHash .emmylua/Events.d.lua:339 #1',
            { kind: 'StringHash', classes: ['StringHash'] },
          ),
        ),
        Completed: checkSdkReturn(
          data.GetBool('Completed'),
          'AnimationFinishedEventExEventData:GetBool .emmylua/Events.d.lua:332 #1',
          { kind: 'boolean' },
        ),
        Animation: AnimationInstance.wrap(
          checkSdkReturn(
            data.GetPtr('Animation'),
            'AnimationFinishedEventExEventData:GetPtr .emmylua/Events.d.lua:336 #1',
            { kind: 'Animation', classes: ['Animation'] },
          ),
        ),
        Name: checkSdkReturn(
          data.GetString('Name'),
          'AnimationFinishedEventExEventData:GetString .emmylua/Events.d.lua:337 #1',
          { kind: 'string' },
        ),
        Looped: checkSdkReturn(
          data.GetBool('Looped'),
          'AnimationFinishedEventExEventData:GetBool .emmylua/Events.d.lua:333 #1',
          { kind: 'boolean' },
        ),
      })
    }
    if (sender === undefined) Raw.SubscribeToEvent('AnimationFinishedEventEx', receive)
    else Raw.SubscribeToEvent(sender, 'AnimationFinishedEventEx', receive)
  },
  AnimationSuppressedEvent: (callback, sender) => {
    const receive = function (
      this: void,
      _type: unknown,
      data: Raw.AnimationSuppressedEventEventData,
    ) {
      if (callback.kind === 'fields') {
        callback.receive('AnimationSuppressedEvent', {
          Node: {
            GetPtr: () => eventPointer(data.Node, 'Node'),
          },
          HandleHash: VariantWithStringHash.wrap(data.HandleHash),
          NameHash: VariantWithStringHash.wrap(data.NameHash),
          Occluded: VariantWithBool.wrap(data.Occluded),
        })
        return
      }
      callback.receive('AnimationSuppressedEvent', {
        Node: NodeInstance.wrap(
          checkSdkReturn(
            data.GetPtr('Node'),
            'AnimationSuppressedEventEventData:GetPtr .emmylua/Events.d.lua:348 #1',
            { kind: 'Node', classes: ['Node', 'Scene'] },
          ),
        ),
        HandleHash: StringHashInstance.wrap(
          checkSdkReturn(
            data.GetStringHash('HandleHash'),
            'AnimationSuppressedEventEventData:GetStringHash .emmylua/Events.d.lua:349 #1',
            { kind: 'StringHash', classes: ['StringHash'] },
          ),
        ),
        NameHash: StringHashInstance.wrap(
          checkSdkReturn(
            data.GetStringHash('NameHash'),
            'AnimationSuppressedEventEventData:GetStringHash .emmylua/Events.d.lua:350 #1',
            { kind: 'StringHash', classes: ['StringHash'] },
          ),
        ),
        Occluded: checkSdkReturn(
          data.GetBool('Occluded'),
          'AnimationSuppressedEventEventData:GetBool .emmylua/Events.d.lua:347 #1',
          { kind: 'boolean' },
        ),
      })
    }
    if (sender === undefined) Raw.SubscribeToEvent('AnimationSuppressedEvent', receive)
    else Raw.SubscribeToEvent(sender, 'AnimationSuppressedEvent', receive)
  },
  AnimationTrigger: (callback, sender) => {
    const receive = function (this: void, _type: unknown, data: Raw.AnimationTriggerEventData) {
      if (callback.kind === 'fields') {
        callback.receive('AnimationTrigger', {
          Node: {
            GetPtr: () => eventPointer(data.Node, 'Node'),
          },
          Animation: {
            GetPtr: () => eventPointer(data.Animation, 'Animation'),
          },
          Name: VariantWithString.wrap(data.Name),
          Time: VariantWithFloat.wrap(data.Time),
          Data: VariantInstance.wrap(data.Data),
        })
        return
      }
      callback.receive('AnimationTrigger', {
        Node: NodeInstance.wrap(
          checkSdkReturn(
            data.GetPtr('Node'),
            'AnimationTriggerEventData:GetPtr .emmylua/Events.d.lua:360 #1',
            { kind: 'Node', classes: ['Node', 'Scene'] },
          ),
        ),
        Animation: AnimationInstance.wrap(
          checkSdkReturn(
            data.GetPtr('Animation'),
            'AnimationTriggerEventData:GetPtr .emmylua/Events.d.lua:361 #1',
            { kind: 'Animation', classes: ['Animation'] },
          ),
        ),
        Name: checkSdkReturn(
          data.GetString('Name'),
          'AnimationTriggerEventData:GetString .emmylua/Events.d.lua:362 #1',
          { kind: 'string' },
        ),
        Time: checkSdkReturn(
          data.GetFloat('Time'),
          'AnimationTriggerEventData:GetFloat .emmylua/Events.d.lua:359 #1',
          { kind: 'number' },
        ),
        Data: VariantInstance.wrap(data.Data),
      })
    }
    if (sender === undefined) Raw.SubscribeToEvent('AnimationTrigger', receive)
    else Raw.SubscribeToEvent(sender, 'AnimationTrigger', receive)
  },
  AnimationUpdate: (callback, sender) => {
    const receive = function (this: void, _type: unknown, data: Raw.AnimationUpdateEventData) {
      if (callback.kind === 'fields') {
        callback.receive('AnimationUpdate', {
          Scene: {
            GetPtr: () => eventPointer(data.Scene, 'Scene'),
          },
          TimeStep: VariantWithFloat.wrap(data.TimeStep),
        })
        return
      }
      callback.receive('AnimationUpdate', {
        Scene: SceneInstance.wrap(
          checkSdkReturn(
            data.GetPtr('Scene'),
            'AnimationUpdateEventData:GetPtr .emmylua/Events.d.lua:369 #1',
            { kind: 'Scene', classes: ['Scene'] },
          ),
        ),
        TimeStep: checkSdkReturn(
          data.GetFloat('TimeStep'),
          'AnimationUpdateEventData:GetFloat .emmylua/Events.d.lua:368 #1',
          { kind: 'number' },
        ),
      })
    }
    if (sender === undefined) Raw.SubscribeToEvent('AnimationUpdate', receive)
    else Raw.SubscribeToEvent(sender, 'AnimationUpdate', receive)
  },
  AppDidEnterBackground: (callback, sender) => {
    const receive = function (this: void) {
      callback.receive('AppDidEnterBackground')
    }
    if (sender === undefined) Raw.SubscribeToEvent('AppDidEnterBackground', receive)
    else Raw.SubscribeToEvent(sender, 'AppDidEnterBackground', receive)
  },
  AppDidEnterForebackground: (callback, sender) => {
    const receive = function (this: void) {
      callback.receive('AppDidEnterForebackground')
    }
    if (sender === undefined) Raw.SubscribeToEvent('AppDidEnterForebackground', receive)
    else Raw.SubscribeToEvent(sender, 'AppDidEnterForebackground', receive)
  },
  AppLowMemory: (callback, sender) => {
    const receive = function (this: void) {
      callback.receive('AppLowMemory')
    }
    if (sender === undefined) Raw.SubscribeToEvent('AppLowMemory', receive)
    else Raw.SubscribeToEvent(sender, 'AppLowMemory', receive)
  },
  AppTerminating: (callback, sender) => {
    const receive = function (this: void) {
      callback.receive('AppTerminating')
    }
    if (sender === undefined) Raw.SubscribeToEvent('AppTerminating', receive)
    else Raw.SubscribeToEvent(sender, 'AppTerminating', receive)
  },
  AppWillEnterBackground: (callback, sender) => {
    const receive = function (this: void) {
      callback.receive('AppWillEnterBackground')
    }
    if (sender === undefined) Raw.SubscribeToEvent('AppWillEnterBackground', receive)
    else Raw.SubscribeToEvent(sender, 'AppWillEnterBackground', receive)
  },
  AppWillEnterForeground: (callback, sender) => {
    const receive = function (this: void) {
      callback.receive('AppWillEnterForeground')
    }
    if (sender === undefined) Raw.SubscribeToEvent('AppWillEnterForeground', receive)
    else Raw.SubscribeToEvent(sender, 'AppWillEnterForeground', receive)
  },
  AsyncExecFinished: (callback, sender) => {
    const receive = function (this: void, _type: unknown, data: Raw.AsyncExecFinishedEventData) {
      if (callback.kind === 'fields') {
        callback.receive('AsyncExecFinished', {
          RequestID: VariantWithInt.wrap(data.RequestID),
          ExitCode: VariantWithInt.wrap(data.ExitCode),
        })
        return
      }
      callback.receive('AsyncExecFinished', {
        RequestID: checkSdkReturn(
          data.GetInt('RequestID'),
          'AsyncExecFinishedEventData:GetInt .emmylua/Events.d.lua:393 #1',
          { kind: 'integer' },
        ),
        ExitCode: checkSdkReturn(
          data.GetInt('ExitCode'),
          'AsyncExecFinishedEventData:GetInt .emmylua/Events.d.lua:394 #1',
          { kind: 'integer' },
        ),
      })
    }
    if (sender === undefined) Raw.SubscribeToEvent('AsyncExecFinished', receive)
    else Raw.SubscribeToEvent(sender, 'AsyncExecFinished', receive)
  },
  AsyncLoadFinished: (callback, sender) => {
    const receive = function (this: void, _type: unknown, data: Raw.AsyncLoadFinishedEventData) {
      if (callback.kind === 'fields') {
        callback.receive('AsyncLoadFinished', {
          Scene: {
            GetPtr: () => eventPointer(data.Scene, 'Scene'),
          },
        })
        return
      }
      callback.receive('AsyncLoadFinished', {
        Scene: SceneInstance.wrap(
          checkSdkReturn(
            data.GetPtr('Scene'),
            'AsyncLoadFinishedEventData:GetPtr .emmylua/Events.d.lua:399 #1',
            { kind: 'Scene', classes: ['Scene'] },
          ),
        ),
      })
    }
    if (sender === undefined) Raw.SubscribeToEvent('AsyncLoadFinished', receive)
    else Raw.SubscribeToEvent(sender, 'AsyncLoadFinished', receive)
  },
  AsyncLoadProgress: (callback, sender) => {
    const receive = function (this: void, _type: unknown, data: Raw.AsyncLoadProgressEventData) {
      if (callback.kind === 'fields') {
        callback.receive('AsyncLoadProgress', {
          Scene: {
            GetPtr: () => eventPointer(data.Scene, 'Scene'),
          },
          Progress: VariantWithFloat.wrap(data.Progress),
          LoadedNodes: VariantWithInt.wrap(data.LoadedNodes),
          TotalNodes: VariantWithInt.wrap(data.TotalNodes),
          LoadedResources: VariantWithInt.wrap(data.LoadedResources),
          TotalResources: VariantWithInt.wrap(data.TotalResources),
        })
        return
      }
      callback.receive('AsyncLoadProgress', {
        Scene: SceneInstance.wrap(
          checkSdkReturn(
            data.GetPtr('Scene'),
            'AsyncLoadProgressEventData:GetPtr .emmylua/Events.d.lua:414 #1',
            { kind: 'Scene', classes: ['Scene'] },
          ),
        ),
        Progress: checkSdkReturn(
          data.GetFloat('Progress'),
          'AsyncLoadProgressEventData:GetFloat .emmylua/Events.d.lua:409 #1',
          { kind: 'number' },
        ),
        LoadedNodes: checkSdkReturn(
          data.GetInt('LoadedNodes'),
          'AsyncLoadProgressEventData:GetInt .emmylua/Events.d.lua:410 #1',
          { kind: 'integer' },
        ),
        TotalNodes: checkSdkReturn(
          data.GetInt('TotalNodes'),
          'AsyncLoadProgressEventData:GetInt .emmylua/Events.d.lua:411 #1',
          { kind: 'integer' },
        ),
        LoadedResources: checkSdkReturn(
          data.GetInt('LoadedResources'),
          'AsyncLoadProgressEventData:GetInt .emmylua/Events.d.lua:412 #1',
          { kind: 'integer' },
        ),
        TotalResources: checkSdkReturn(
          data.GetInt('TotalResources'),
          'AsyncLoadProgressEventData:GetInt .emmylua/Events.d.lua:413 #1',
          { kind: 'integer' },
        ),
      })
    }
    if (sender === undefined) Raw.SubscribeToEvent('AsyncLoadProgress', receive)
    else Raw.SubscribeToEvent(sender, 'AsyncLoadProgress', receive)
  },
  AttributeAnimationAdded: (callback, sender) => {
    const receive = function (
      this: void,
      _type: unknown,
      data: Raw.AttributeAnimationAddedEventData,
    ) {
      if (callback.kind === 'fields') {
        callback.receive('AttributeAnimationAdded', {
          ObjectAnimation: {
            GetPtr: () => eventPointer(data.ObjectAnimation, 'ObjectAnimation'),
          },
          AttributeAnimationName: VariantWithString.wrap(data.AttributeAnimationName),
        })
        return
      }
      callback.receive('AttributeAnimationAdded', {
        ObjectAnimation: ObjectAnimationInstance.wrap(
          checkSdkReturn(
            data.GetPtr('ObjectAnimation'),
            'AttributeAnimationAddedEventData:GetPtr .emmylua/Events.d.lua:420 #1',
            { kind: 'ObjectAnimation', classes: ['ObjectAnimation'] },
          ),
        ),
        AttributeAnimationName: checkSdkReturn(
          data.GetString('AttributeAnimationName'),
          'AttributeAnimationAddedEventData:GetString .emmylua/Events.d.lua:421 #1',
          { kind: 'string' },
        ),
      })
    }
    if (sender === undefined) Raw.SubscribeToEvent('AttributeAnimationAdded', receive)
    else Raw.SubscribeToEvent(sender, 'AttributeAnimationAdded', receive)
  },
  AttributeAnimationRemoved: (callback, sender) => {
    const receive = function (
      this: void,
      _type: unknown,
      data: Raw.AttributeAnimationRemovedEventData,
    ) {
      if (callback.kind === 'fields') {
        callback.receive('AttributeAnimationRemoved', {
          ObjectAnimation: {
            GetPtr: () => eventPointer(data.ObjectAnimation, 'ObjectAnimation'),
          },
          AttributeAnimationName: VariantWithString.wrap(data.AttributeAnimationName),
        })
        return
      }
      callback.receive('AttributeAnimationRemoved', {
        ObjectAnimation: ObjectAnimationInstance.wrap(
          checkSdkReturn(
            data.GetPtr('ObjectAnimation'),
            'AttributeAnimationRemovedEventData:GetPtr .emmylua/Events.d.lua:427 #1',
            { kind: 'ObjectAnimation', classes: ['ObjectAnimation'] },
          ),
        ),
        AttributeAnimationName: checkSdkReturn(
          data.GetString('AttributeAnimationName'),
          'AttributeAnimationRemovedEventData:GetString .emmylua/Events.d.lua:428 #1',
          { kind: 'string' },
        ),
      })
    }
    if (sender === undefined) Raw.SubscribeToEvent('AttributeAnimationRemoved', receive)
    else Raw.SubscribeToEvent(sender, 'AttributeAnimationRemoved', receive)
  },
  AttributeAnimationUpdate: (callback, sender) => {
    const receive = function (
      this: void,
      _type: unknown,
      data: Raw.AttributeAnimationUpdateEventData,
    ) {
      if (callback.kind === 'fields') {
        callback.receive('AttributeAnimationUpdate', {
          Scene: {
            GetPtr: () => eventPointer(data.Scene, 'Scene'),
          },
          TimeStep: VariantWithFloat.wrap(data.TimeStep),
        })
        return
      }
      callback.receive('AttributeAnimationUpdate', {
        Scene: SceneInstance.wrap(
          checkSdkReturn(
            data.GetPtr('Scene'),
            'AttributeAnimationUpdateEventData:GetPtr .emmylua/Events.d.lua:435 #1',
            { kind: 'Scene', classes: ['Scene'] },
          ),
        ),
        TimeStep: checkSdkReturn(
          data.GetFloat('TimeStep'),
          'AttributeAnimationUpdateEventData:GetFloat .emmylua/Events.d.lua:434 #1',
          { kind: 'number' },
        ),
      })
    }
    if (sender === undefined) Raw.SubscribeToEvent('AttributeAnimationUpdate', receive)
    else Raw.SubscribeToEvent(sender, 'AttributeAnimationUpdate', receive)
  },
  BeforeBeginFrame: (callback, sender) => {
    const receive = function (this: void, _type: unknown, data: Raw.BeforeBeginFrameEventData) {
      if (callback.kind === 'fields') {
        callback.receive('BeforeBeginFrame', {
          FrameNumber: VariantWithInt.wrap(data.FrameNumber),
          TimeStep: VariantWithFloat.wrap(data.TimeStep),
        })
        return
      }
      callback.receive('BeforeBeginFrame', {
        FrameNumber: checkSdkReturn(
          data.GetInt('FrameNumber'),
          'BeforeBeginFrameEventData:GetInt .emmylua/Events.d.lua:442 #1',
          { kind: 'integer' },
        ),
        TimeStep: checkSdkReturn(
          data.GetFloat('TimeStep'),
          'BeforeBeginFrameEventData:GetFloat .emmylua/Events.d.lua:441 #1',
          { kind: 'number' },
        ),
      })
    }
    if (sender === undefined) Raw.SubscribeToEvent('BeforeBeginFrame', receive)
    else Raw.SubscribeToEvent(sender, 'BeforeBeginFrame', receive)
  },
  BeforeRestartGame: (callback, sender) => {
    const receive = function (this: void) {
      callback.receive('BeforeRestartGame')
    }
    if (sender === undefined) Raw.SubscribeToEvent('BeforeRestartGame', receive)
    else Raw.SubscribeToEvent(sender, 'BeforeRestartGame', receive)
  },
  BeginAllViewRender: (callback, sender) => {
    const receive = function (this: void) {
      callback.receive('BeginAllViewRender')
    }
    if (sender === undefined) Raw.SubscribeToEvent('BeginAllViewRender', receive)
    else Raw.SubscribeToEvent(sender, 'BeginAllViewRender', receive)
  },
  BeginFrame: (callback, sender) => {
    const receive = function (this: void, _type: unknown, data: Raw.BeginFrameEventData) {
      if (callback.kind === 'fields') {
        callback.receive('BeginFrame', {
          FrameNumber: VariantWithInt.wrap(data.FrameNumber),
          TimeStep: VariantWithFloat.wrap(data.TimeStep),
        })
        return
      }
      callback.receive('BeginFrame', {
        FrameNumber: checkSdkReturn(
          data.GetInt('FrameNumber'),
          'BeginFrameEventData:GetInt .emmylua/Events.d.lua:455 #1',
          { kind: 'integer' },
        ),
        TimeStep: checkSdkReturn(
          data.GetFloat('TimeStep'),
          'BeginFrameEventData:GetFloat .emmylua/Events.d.lua:454 #1',
          { kind: 'number' },
        ),
      })
    }
    if (sender === undefined) Raw.SubscribeToEvent('BeginFrame', receive)
    else Raw.SubscribeToEvent(sender, 'BeginFrame', receive)
  },
  BeginRendering: (callback, sender) => {
    const receive = function (this: void) {
      callback.receive('BeginRendering')
    }
    if (sender === undefined) Raw.SubscribeToEvent('BeginRendering', receive)
    else Raw.SubscribeToEvent(sender, 'BeginRendering', receive)
  },
  BeginReplayFrame: (callback, sender) => {
    const receive = function (this: void, _type: unknown, data: Raw.BeginReplayFrameEventData) {
      if (callback.kind === 'fields') {
        callback.receive('BeginReplayFrame', {
          FrameNumber: VariantWithInt.wrap(data.FrameNumber),
          TimeStep: VariantWithFloat.wrap(data.TimeStep),
        })
        return
      }
      callback.receive('BeginReplayFrame', {
        FrameNumber: checkSdkReturn(
          data.GetInt('FrameNumber'),
          'BeginReplayFrameEventData:GetInt .emmylua/Events.d.lua:465 #1',
          { kind: 'integer' },
        ),
        TimeStep: checkSdkReturn(
          data.GetFloat('TimeStep'),
          'BeginReplayFrameEventData:GetFloat .emmylua/Events.d.lua:464 #1',
          { kind: 'number' },
        ),
      })
    }
    if (sender === undefined) Raw.SubscribeToEvent('BeginReplayFrame', receive)
    else Raw.SubscribeToEvent(sender, 'BeginReplayFrame', receive)
  },
  BeginViewRender: (callback, sender) => {
    const receive = function (this: void, _type: unknown, data: Raw.BeginViewRenderEventData) {
      if (callback.kind === 'fields') {
        callback.receive('BeginViewRender', {
          View: ViewInstance.wrap(
            checkSdkReturn(
              readViewPointer(VariantWithPtr.readVoidPointer(data.View, 'View')),
              'BeginViewRenderEventData:GetPtr .emmylua/Events.d.lua:474 #1',
              { kind: 'View', classes: ['View'] },
            ),
          ),
          Texture: {
            GetPtr: () => eventPointer(data.Texture, 'Texture'),
          },
          Surface: RenderSurfaceInstance.wrap(
            checkSdkReturn(
              readRenderSurfacePointer(
                VariantWithPtr.readVoidPointer(data.Surface, 'RenderSurface'),
              ),
              'BeginViewRenderEventData:GetPtr .emmylua/Events.d.lua:476 #1',
              { kind: 'RenderSurface', classes: ['RenderSurface'] },
            ),
          ),
          Scene: {
            GetPtr: () => eventPointer(data.Scene, 'Scene'),
          },
          Camera: {
            GetPtr: () => eventPointer(data.Camera, 'Camera'),
          },
        })
        return
      }
      callback.receive('BeginViewRender', {
        View: ViewInstance.wrap(
          checkSdkReturn(
            data.GetPtr('View'),
            'BeginViewRenderEventData:GetPtr .emmylua/Events.d.lua:474 #1',
            { kind: 'View', classes: ['View'] },
          ),
        ),
        Texture: TextureInstance.wrap(
          checkSdkReturn(
            data.GetPtr('Texture'),
            'BeginViewRenderEventData:GetPtr .emmylua/Events.d.lua:475 #1',
            {
              kind: 'Texture',
              classes: [
                'Texture',
                'Texture2D',
                'Texture2DArray',
                'Texture3D',
                'TextureCube',
                'VideoTexture',
              ],
            },
          ),
        ),
        Surface: RenderSurfaceInstance.wrap(
          checkSdkReturn(
            data.GetPtr('Surface'),
            'BeginViewRenderEventData:GetPtr .emmylua/Events.d.lua:476 #1',
            { kind: 'RenderSurface', classes: ['RenderSurface'] },
          ),
        ),
        Scene: SceneInstance.wrap(
          checkSdkReturn(
            data.GetPtr('Scene'),
            'BeginViewRenderEventData:GetPtr .emmylua/Events.d.lua:477 #1',
            { kind: 'Scene', classes: ['Scene'] },
          ),
        ),
        Camera: CameraInstance.wrap(
          checkSdkReturn(
            data.GetPtr('Camera'),
            'BeginViewRenderEventData:GetPtr .emmylua/Events.d.lua:478 #1',
            { kind: 'Camera', classes: ['Camera'] },
          ),
        ),
      })
    }
    if (sender === undefined) Raw.SubscribeToEvent('BeginViewRender', receive)
    else Raw.SubscribeToEvent(sender, 'BeginViewRender', receive)
  },
  BeginViewUpdate: (callback, sender) => {
    const receive = function (this: void, _type: unknown, data: Raw.BeginViewUpdateEventData) {
      if (callback.kind === 'fields') {
        callback.receive('BeginViewUpdate', {
          View: ViewInstance.wrap(
            checkSdkReturn(
              readViewPointer(VariantWithPtr.readVoidPointer(data.View, 'View')),
              'BeginViewUpdateEventData:GetPtr .emmylua/Events.d.lua:487 #1',
              { kind: 'View', classes: ['View'] },
            ),
          ),
          Texture: {
            GetPtr: () => eventPointer(data.Texture, 'Texture'),
          },
          Surface: RenderSurfaceInstance.wrap(
            checkSdkReturn(
              readRenderSurfacePointer(
                VariantWithPtr.readVoidPointer(data.Surface, 'RenderSurface'),
              ),
              'BeginViewUpdateEventData:GetPtr .emmylua/Events.d.lua:489 #1',
              { kind: 'RenderSurface', classes: ['RenderSurface'] },
            ),
          ),
          Scene: {
            GetPtr: () => eventPointer(data.Scene, 'Scene'),
          },
          Camera: {
            GetPtr: () => eventPointer(data.Camera, 'Camera'),
          },
        })
        return
      }
      callback.receive('BeginViewUpdate', {
        View: ViewInstance.wrap(
          checkSdkReturn(
            data.GetPtr('View'),
            'BeginViewUpdateEventData:GetPtr .emmylua/Events.d.lua:487 #1',
            { kind: 'View', classes: ['View'] },
          ),
        ),
        Texture: TextureInstance.wrap(
          checkSdkReturn(
            data.GetPtr('Texture'),
            'BeginViewUpdateEventData:GetPtr .emmylua/Events.d.lua:488 #1',
            {
              kind: 'Texture',
              classes: [
                'Texture',
                'Texture2D',
                'Texture2DArray',
                'Texture3D',
                'TextureCube',
                'VideoTexture',
              ],
            },
          ),
        ),
        Surface: RenderSurfaceInstance.wrap(
          checkSdkReturn(
            data.GetPtr('Surface'),
            'BeginViewUpdateEventData:GetPtr .emmylua/Events.d.lua:489 #1',
            { kind: 'RenderSurface', classes: ['RenderSurface'] },
          ),
        ),
        Scene: SceneInstance.wrap(
          checkSdkReturn(
            data.GetPtr('Scene'),
            'BeginViewUpdateEventData:GetPtr .emmylua/Events.d.lua:490 #1',
            { kind: 'Scene', classes: ['Scene'] },
          ),
        ),
        Camera: CameraInstance.wrap(
          checkSdkReturn(
            data.GetPtr('Camera'),
            'BeginViewUpdateEventData:GetPtr .emmylua/Events.d.lua:491 #1',
            { kind: 'Camera', classes: ['Camera'] },
          ),
        ),
      })
    }
    if (sender === undefined) Raw.SubscribeToEvent('BeginViewUpdate', receive)
    else Raw.SubscribeToEvent(sender, 'BeginViewUpdate', receive)
  },
  BoneHierarchyCreated: (callback, sender) => {
    const receive = function (this: void, _type: unknown, data: Raw.BoneHierarchyCreatedEventData) {
      if (callback.kind === 'fields') {
        callback.receive('BoneHierarchyCreated', {
          Node: {
            GetPtr: () => eventPointer(data.Node, 'Node'),
          },
        })
        return
      }
      callback.receive('BoneHierarchyCreated', {
        Node: NodeInstance.wrap(
          checkSdkReturn(
            data.GetPtr('Node'),
            'BoneHierarchyCreatedEventData:GetPtr .emmylua/Events.d.lua:496 #1',
            { kind: 'Node', classes: ['Node', 'Scene'] },
          ),
        ),
      })
    }
    if (sender === undefined) Raw.SubscribeToEvent('BoneHierarchyCreated', receive)
    else Raw.SubscribeToEvent(sender, 'BoneHierarchyCreated', receive)
  },
  ChangeLanguage: (callback, sender) => {
    const receive = function (this: void) {
      callback.receive('ChangeLanguage')
    }
    if (sender === undefined) Raw.SubscribeToEvent('ChangeLanguage', receive)
    else Raw.SubscribeToEvent(sender, 'ChangeLanguage', receive)
  },
  Click: (callback, sender) => {
    const receive = function (this: void, _type: unknown, data: Raw.ClickEventData) {
      if (callback.kind === 'fields') {
        callback.receive('Click', {
          Element: {
            GetPtr: () => eventPointer(data.Element, 'UIElement'),
          },
          X: VariantWithInt.wrap(data.X),
          Y: VariantWithInt.wrap(data.Y),
          Button: VariantWithInt.wrap(data.Button),
          Buttons: VariantWithInt.wrap(data.Buttons),
          Qualifiers: VariantWithInt.wrap(data.Qualifiers),
        })
        return
      }
      callback.receive('Click', {
        Element: UIElementInstance.wrap(
          checkSdkReturn(
            data.GetPtr('Element'),
            'ClickEventData:GetPtr .emmylua/Events.d.lua:514 #1',
            {
              kind: 'UIElement',
              classes: [
                'UIElement',
                'BorderImage',
                'Button',
                'CheckBox',
                'Cursor',
                'DropDownList',
                'LineEdit',
                'HierarchyContainer',
                'ListView',
                'Menu',
                'ProgressBar',
                'ScrollBar',
                'ScrollView',
                'Slider',
                'Sprite',
                'Text',
                'ToolTip',
                'UISelectable',
                'View3D',
                'Window',
              ],
            },
          ),
        ),
        X: checkSdkReturn(data.GetInt('X'), 'ClickEventData:GetInt .emmylua/Events.d.lua:509 #1', {
          kind: 'integer',
        }),
        Y: checkSdkReturn(data.GetInt('Y'), 'ClickEventData:GetInt .emmylua/Events.d.lua:510 #1', {
          kind: 'integer',
        }),
        Button: checkSdkReturn(
          data.GetInt('Button'),
          'ClickEventData:GetInt .emmylua/Events.d.lua:511 #1',
          { kind: 'integer' },
        ),
        Buttons: checkSdkReturn(
          data.GetInt('Buttons'),
          'ClickEventData:GetInt .emmylua/Events.d.lua:512 #1',
          { kind: 'integer' },
        ),
        Qualifiers: checkSdkReturn(
          data.GetInt('Qualifiers'),
          'ClickEventData:GetInt .emmylua/Events.d.lua:513 #1',
          { kind: 'integer' },
        ),
      })
    }
    if (sender === undefined) Raw.SubscribeToEvent('Click', receive)
    else Raw.SubscribeToEvent(sender, 'Click', receive)
  },
  ClickEnd: (callback, sender) => {
    const receive = function (this: void, _type: unknown, data: Raw.ClickEndEventData) {
      if (callback.kind === 'fields') {
        callback.receive('ClickEnd', {
          Element: {
            GetPtr: () => eventPointer(data.Element, 'UIElement'),
          },
          BeginElement: {
            GetPtr: () => eventPointer(data.BeginElement, 'UIElement'),
          },
          X: VariantWithInt.wrap(data.X),
          Y: VariantWithInt.wrap(data.Y),
          Button: VariantWithInt.wrap(data.Button),
          Buttons: VariantWithInt.wrap(data.Buttons),
          Qualifiers: VariantWithInt.wrap(data.Qualifiers),
        })
        return
      }
      callback.receive('ClickEnd', {
        Element: UIElementInstance.wrap(
          checkSdkReturn(
            data.GetPtr('Element'),
            'ClickEndEventData:GetPtr .emmylua/Events.d.lua:530 #1',
            {
              kind: 'UIElement',
              classes: [
                'UIElement',
                'BorderImage',
                'Button',
                'CheckBox',
                'Cursor',
                'DropDownList',
                'LineEdit',
                'HierarchyContainer',
                'ListView',
                'Menu',
                'ProgressBar',
                'ScrollBar',
                'ScrollView',
                'Slider',
                'Sprite',
                'Text',
                'ToolTip',
                'UISelectable',
                'View3D',
                'Window',
              ],
            },
          ),
        ),
        BeginElement: UIElementInstance.wrap(
          checkSdkReturn(
            data.GetPtr('BeginElement'),
            'ClickEndEventData:GetPtr .emmylua/Events.d.lua:531 #1',
            {
              kind: 'UIElement',
              classes: [
                'UIElement',
                'BorderImage',
                'Button',
                'CheckBox',
                'Cursor',
                'DropDownList',
                'LineEdit',
                'HierarchyContainer',
                'ListView',
                'Menu',
                'ProgressBar',
                'ScrollBar',
                'ScrollView',
                'Slider',
                'Sprite',
                'Text',
                'ToolTip',
                'UISelectable',
                'View3D',
                'Window',
              ],
            },
          ),
        ),
        X: checkSdkReturn(
          data.GetInt('X'),
          'ClickEndEventData:GetInt .emmylua/Events.d.lua:525 #1',
          { kind: 'integer' },
        ),
        Y: checkSdkReturn(
          data.GetInt('Y'),
          'ClickEndEventData:GetInt .emmylua/Events.d.lua:526 #1',
          { kind: 'integer' },
        ),
        Button: checkSdkReturn(
          data.GetInt('Button'),
          'ClickEndEventData:GetInt .emmylua/Events.d.lua:527 #1',
          { kind: 'integer' },
        ),
        Buttons: checkSdkReturn(
          data.GetInt('Buttons'),
          'ClickEndEventData:GetInt .emmylua/Events.d.lua:528 #1',
          { kind: 'integer' },
        ),
        Qualifiers: checkSdkReturn(
          data.GetInt('Qualifiers'),
          'ClickEndEventData:GetInt .emmylua/Events.d.lua:529 #1',
          { kind: 'integer' },
        ),
      })
    }
    if (sender === undefined) Raw.SubscribeToEvent('ClickEnd', receive)
    else Raw.SubscribeToEvent(sender, 'ClickEnd', receive)
  },
  ClientConnected: (callback, sender) => {
    const receive = function (this: void, _type: unknown, data: Raw.ClientConnectedEventData) {
      if (callback.kind === 'fields') {
        callback.receive('ClientConnected', {
          Connection: {
            GetPtr: () => eventPointer(data.Connection, 'Connection'),
          },
        })
        return
      }
      callback.receive('ClientConnected', {
        Connection: ConnectionInstance.wrap(
          checkSdkReturn(
            data.GetPtr('Connection'),
            'ClientConnectedEventData:GetPtr .emmylua/Events.d.lua:536 #1',
            { kind: 'Connection', classes: ['Connection'] },
          ),
        ),
      })
    }
    if (sender === undefined) Raw.SubscribeToEvent('ClientConnected', receive)
    else Raw.SubscribeToEvent(sender, 'ClientConnected', receive)
  },
  ClientDisconnected: (callback, sender) => {
    const receive = function (this: void, _type: unknown, data: Raw.ClientDisconnectedEventData) {
      if (callback.kind === 'fields') {
        callback.receive('ClientDisconnected', {
          Connection: {
            GetPtr: () => eventPointer(data.Connection, 'Connection'),
          },
        })
        return
      }
      callback.receive('ClientDisconnected', {
        Connection: ConnectionInstance.wrap(
          checkSdkReturn(
            data.GetPtr('Connection'),
            'ClientDisconnectedEventData:GetPtr .emmylua/Events.d.lua:541 #1',
            { kind: 'Connection', classes: ['Connection'] },
          ),
        ),
      })
    }
    if (sender === undefined) Raw.SubscribeToEvent('ClientDisconnected', receive)
    else Raw.SubscribeToEvent(sender, 'ClientDisconnected', receive)
  },
  ClientIdentity: (callback, sender) => {
    const receive = function (this: void, _type: unknown, data: Raw.ClientIdentityEventData) {
      if (callback.kind === 'fields') {
        callback.receive('ClientIdentity', {
          Connection: {
            GetPtr: () => eventPointer(data.Connection, 'Connection'),
          },
          Allow: VariantWithBool.wrap(data.Allow),
        })
        return
      }
      callback.receive('ClientIdentity', {
        Connection: ConnectionInstance.wrap(
          checkSdkReturn(
            data.GetPtr('Connection'),
            'ClientIdentityEventData:GetPtr .emmylua/Events.d.lua:548 #1',
            { kind: 'Connection', classes: ['Connection'] },
          ),
        ),
        Allow: checkSdkReturn(
          data.GetBool('Allow'),
          'ClientIdentityEventData:GetBool .emmylua/Events.d.lua:547 #1',
          { kind: 'boolean' },
        ),
      })
    }
    if (sender === undefined) Raw.SubscribeToEvent('ClientIdentity', receive)
    else Raw.SubscribeToEvent(sender, 'ClientIdentity', receive)
  },
  ClientIdentityAccepted: (callback, sender) => {
    const receive = function (
      this: void,
      _type: unknown,
      data: Raw.ClientIdentityAcceptedEventData,
    ) {
      if (callback.kind === 'fields') {
        callback.receive('ClientIdentityAccepted', {
          Connection: {
            GetPtr: () => eventPointer(data.Connection, 'Connection'),
          },
        })
        return
      }
      callback.receive('ClientIdentityAccepted', {
        Connection: ConnectionInstance.wrap(
          checkSdkReturn(
            data.GetPtr('Connection'),
            'ClientIdentityAcceptedEventData:GetPtr .emmylua/Events.d.lua:553 #1',
            { kind: 'Connection', classes: ['Connection'] },
          ),
        ),
      })
    }
    if (sender === undefined) Raw.SubscribeToEvent('ClientIdentityAccepted', receive)
    else Raw.SubscribeToEvent(sender, 'ClientIdentityAccepted', receive)
  },
  ClientSceneLoaded: (callback, sender) => {
    const receive = function (this: void, _type: unknown, data: Raw.ClientSceneLoadedEventData) {
      if (callback.kind === 'fields') {
        callback.receive('ClientSceneLoaded', {
          Connection: {
            GetPtr: () => eventPointer(data.Connection, 'Connection'),
          },
        })
        return
      }
      callback.receive('ClientSceneLoaded', {
        Connection: ConnectionInstance.wrap(
          checkSdkReturn(
            data.GetPtr('Connection'),
            'ClientSceneLoadedEventData:GetPtr .emmylua/Events.d.lua:558 #1',
            { kind: 'Connection', classes: ['Connection'] },
          ),
        ),
      })
    }
    if (sender === undefined) Raw.SubscribeToEvent('ClientSceneLoaded', receive)
    else Raw.SubscribeToEvent(sender, 'ClientSceneLoaded', receive)
  },
  ComponentAdded: (callback, sender) => {
    const receive = function (this: void, _type: unknown, data: Raw.ComponentAddedEventData) {
      if (callback.kind === 'fields') {
        callback.receive('ComponentAdded', {
          Scene: {
            GetPtr: () => eventPointer(data.Scene, 'Scene'),
          },
          Node: {
            GetPtr: () => eventPointer(data.Node, 'Node'),
          },
          Component: {
            GetPtr: () => eventPointer(data.Component, 'Component'),
          },
        })
        return
      }
      callback.receive('ComponentAdded', {
        Scene: SceneInstance.wrap(
          checkSdkReturn(
            data.GetPtr('Scene'),
            'ComponentAddedEventData:GetPtr .emmylua/Events.d.lua:565 #1',
            { kind: 'Scene', classes: ['Scene'] },
          ),
        ),
        Node: NodeInstance.wrap(
          checkSdkReturn(
            data.GetPtr('Node'),
            'ComponentAddedEventData:GetPtr .emmylua/Events.d.lua:566 #1',
            { kind: 'Node', classes: ['Node', 'Scene'] },
          ),
        ),
        Component: ComponentInstance.wrap(
          checkSdkReturn(
            data.GetPtr('Component'),
            'ComponentAddedEventData:GetPtr .emmylua/Events.d.lua:567 #1',
            {
              kind: 'Component',
              classes: [
                'Component',
                'AimOffset',
                'AnimatedModel',
                'AnimatedSprite2D',
                'AnimationController',
                'AnimationStateMachine',
                'BillboardSet',
                'Camera',
                'CascadeParticleSystemInstance',
                'CharacterComponent',
                'CollisionBox2D',
                'CollisionChain2D',
                'CollisionCircle2D',
                'CollisionEdge2D',
                'CollisionPolygon2D',
                'CollisionShape',
                'CollisionShape2D',
                'Constraint',
                'Constraint2D',
                'ConstraintDistance2D',
                'ConstraintFriction2D',
                'ConstraintGear2D',
                'ConstraintMotor2D',
                'ConstraintMouse2D',
                'ConstraintPrismatic2D',
                'ConstraintPulley2D',
                'ConstraintRevolute2D',
                'ConstraintRope2D',
                'ConstraintWeld2D',
                'ConstraintWheel2D',
                'CrowdAgent',
                'CrowdManager',
                'CustomGeometry',
                'DebugRenderer',
                'DecalSet',
                'DepthOfField',
                'Drawable',
                'Drawable2D',
                'DynamicNavigationMesh',
                'GrassField',
                'IKConstraint',
                'IKEffector',
                'IKSolver',
                'KawaiiPhysics',
                'KinematicCharacterController',
                'Light',
                'LocalFogVolume',
                'LuaScriptInstance',
                'NavArea',
                'Navigable',
                'NavigationMesh',
                'NetworkPriority',
                'Obstacle',
                'Octree',
                'OffMeshConnection',
                'Paintable',
                'ParticleEmitter',
                'ParticleEmitter2D',
                'PhysicsWorld',
                'PhysicsWorld2D',
                'PrefabReference',
                'ProceduralSky',
                'RaycastVehicle',
                'Renderer2D',
                'RibbonTrail',
                'RigidBody',
                'RigidBody2D',
                'SkinTextureBuffer',
                'SkyAtmosphere',
                'SkyLightCapture',
                'Skybox',
                'SoundListener',
                'SoundSource',
                'SoundSource3D',
                'SplinePath',
                'StaticModel',
                'StaticModelGroup',
                'MergedStaticModel',
                'StaticModelMerger',
                'StaticSprite2D',
                'StretchableSprite2D',
                'Terrain',
                'TerrainPatch',
                'Text3D',
                'TileMap2D',
                'TileMapLayer2D',
                'UIComponent',
                'VolumetricCloud',
                'VoxelAssembly',
                'VoxelCharacterController',
                'VoxelConstraint',
                'VoxelPhysicsWorld',
                'VoxelRollingContact',
                'VoxelVehicle',
                'VoxelVolume',
                'WaterSurface',
                'PlaneWaterSurface',
                'GerstnerWaterSurface',
                'FFTWaterSurface',
                'WaterBody',
                'WaterWorld',
                'WorldPartitionComponent',
                'WorldPartitionCell',
                'Zone',
                'LogicComponent',
              ],
            },
          ),
        ),
      })
    }
    if (sender === undefined) Raw.SubscribeToEvent('ComponentAdded', receive)
    else Raw.SubscribeToEvent(sender, 'ComponentAdded', receive)
  },
  ComponentCloned: (callback, sender) => {
    const receive = function (this: void, _type: unknown, data: Raw.ComponentClonedEventData) {
      if (callback.kind === 'fields') {
        callback.receive('ComponentCloned', {
          Scene: {
            GetPtr: () => eventPointer(data.Scene, 'Scene'),
          },
          Component: {
            GetPtr: () => eventPointer(data.Component, 'Component'),
          },
          CloneComponent: {
            GetPtr: () => eventPointer(data.CloneComponent, 'Component'),
          },
        })
        return
      }
      callback.receive('ComponentCloned', {
        Scene: SceneInstance.wrap(
          checkSdkReturn(
            data.GetPtr('Scene'),
            'ComponentClonedEventData:GetPtr .emmylua/Events.d.lua:574 #1',
            { kind: 'Scene', classes: ['Scene'] },
          ),
        ),
        Component: ComponentInstance.wrap(
          checkSdkReturn(
            data.GetPtr('Component'),
            'ComponentClonedEventData:GetPtr .emmylua/Events.d.lua:575 #1',
            {
              kind: 'Component',
              classes: [
                'Component',
                'AimOffset',
                'AnimatedModel',
                'AnimatedSprite2D',
                'AnimationController',
                'AnimationStateMachine',
                'BillboardSet',
                'Camera',
                'CascadeParticleSystemInstance',
                'CharacterComponent',
                'CollisionBox2D',
                'CollisionChain2D',
                'CollisionCircle2D',
                'CollisionEdge2D',
                'CollisionPolygon2D',
                'CollisionShape',
                'CollisionShape2D',
                'Constraint',
                'Constraint2D',
                'ConstraintDistance2D',
                'ConstraintFriction2D',
                'ConstraintGear2D',
                'ConstraintMotor2D',
                'ConstraintMouse2D',
                'ConstraintPrismatic2D',
                'ConstraintPulley2D',
                'ConstraintRevolute2D',
                'ConstraintRope2D',
                'ConstraintWeld2D',
                'ConstraintWheel2D',
                'CrowdAgent',
                'CrowdManager',
                'CustomGeometry',
                'DebugRenderer',
                'DecalSet',
                'DepthOfField',
                'Drawable',
                'Drawable2D',
                'DynamicNavigationMesh',
                'GrassField',
                'IKConstraint',
                'IKEffector',
                'IKSolver',
                'KawaiiPhysics',
                'KinematicCharacterController',
                'Light',
                'LocalFogVolume',
                'LuaScriptInstance',
                'NavArea',
                'Navigable',
                'NavigationMesh',
                'NetworkPriority',
                'Obstacle',
                'Octree',
                'OffMeshConnection',
                'Paintable',
                'ParticleEmitter',
                'ParticleEmitter2D',
                'PhysicsWorld',
                'PhysicsWorld2D',
                'PrefabReference',
                'ProceduralSky',
                'RaycastVehicle',
                'Renderer2D',
                'RibbonTrail',
                'RigidBody',
                'RigidBody2D',
                'SkinTextureBuffer',
                'SkyAtmosphere',
                'SkyLightCapture',
                'Skybox',
                'SoundListener',
                'SoundSource',
                'SoundSource3D',
                'SplinePath',
                'StaticModel',
                'StaticModelGroup',
                'MergedStaticModel',
                'StaticModelMerger',
                'StaticSprite2D',
                'StretchableSprite2D',
                'Terrain',
                'TerrainPatch',
                'Text3D',
                'TileMap2D',
                'TileMapLayer2D',
                'UIComponent',
                'VolumetricCloud',
                'VoxelAssembly',
                'VoxelCharacterController',
                'VoxelConstraint',
                'VoxelPhysicsWorld',
                'VoxelRollingContact',
                'VoxelVehicle',
                'VoxelVolume',
                'WaterSurface',
                'PlaneWaterSurface',
                'GerstnerWaterSurface',
                'FFTWaterSurface',
                'WaterBody',
                'WaterWorld',
                'WorldPartitionComponent',
                'WorldPartitionCell',
                'Zone',
                'LogicComponent',
              ],
            },
          ),
        ),
        CloneComponent: ComponentInstance.wrap(
          checkSdkReturn(
            data.GetPtr('CloneComponent'),
            'ComponentClonedEventData:GetPtr .emmylua/Events.d.lua:576 #1',
            {
              kind: 'Component',
              classes: [
                'Component',
                'AimOffset',
                'AnimatedModel',
                'AnimatedSprite2D',
                'AnimationController',
                'AnimationStateMachine',
                'BillboardSet',
                'Camera',
                'CascadeParticleSystemInstance',
                'CharacterComponent',
                'CollisionBox2D',
                'CollisionChain2D',
                'CollisionCircle2D',
                'CollisionEdge2D',
                'CollisionPolygon2D',
                'CollisionShape',
                'CollisionShape2D',
                'Constraint',
                'Constraint2D',
                'ConstraintDistance2D',
                'ConstraintFriction2D',
                'ConstraintGear2D',
                'ConstraintMotor2D',
                'ConstraintMouse2D',
                'ConstraintPrismatic2D',
                'ConstraintPulley2D',
                'ConstraintRevolute2D',
                'ConstraintRope2D',
                'ConstraintWeld2D',
                'ConstraintWheel2D',
                'CrowdAgent',
                'CrowdManager',
                'CustomGeometry',
                'DebugRenderer',
                'DecalSet',
                'DepthOfField',
                'Drawable',
                'Drawable2D',
                'DynamicNavigationMesh',
                'GrassField',
                'IKConstraint',
                'IKEffector',
                'IKSolver',
                'KawaiiPhysics',
                'KinematicCharacterController',
                'Light',
                'LocalFogVolume',
                'LuaScriptInstance',
                'NavArea',
                'Navigable',
                'NavigationMesh',
                'NetworkPriority',
                'Obstacle',
                'Octree',
                'OffMeshConnection',
                'Paintable',
                'ParticleEmitter',
                'ParticleEmitter2D',
                'PhysicsWorld',
                'PhysicsWorld2D',
                'PrefabReference',
                'ProceduralSky',
                'RaycastVehicle',
                'Renderer2D',
                'RibbonTrail',
                'RigidBody',
                'RigidBody2D',
                'SkinTextureBuffer',
                'SkyAtmosphere',
                'SkyLightCapture',
                'Skybox',
                'SoundListener',
                'SoundSource',
                'SoundSource3D',
                'SplinePath',
                'StaticModel',
                'StaticModelGroup',
                'MergedStaticModel',
                'StaticModelMerger',
                'StaticSprite2D',
                'StretchableSprite2D',
                'Terrain',
                'TerrainPatch',
                'Text3D',
                'TileMap2D',
                'TileMapLayer2D',
                'UIComponent',
                'VolumetricCloud',
                'VoxelAssembly',
                'VoxelCharacterController',
                'VoxelConstraint',
                'VoxelPhysicsWorld',
                'VoxelRollingContact',
                'VoxelVehicle',
                'VoxelVolume',
                'WaterSurface',
                'PlaneWaterSurface',
                'GerstnerWaterSurface',
                'FFTWaterSurface',
                'WaterBody',
                'WaterWorld',
                'WorldPartitionComponent',
                'WorldPartitionCell',
                'Zone',
                'LogicComponent',
              ],
            },
          ),
        ),
      })
    }
    if (sender === undefined) Raw.SubscribeToEvent('ComponentCloned', receive)
    else Raw.SubscribeToEvent(sender, 'ComponentCloned', receive)
  },
  ComponentEnabledChanged: (callback, sender) => {
    const receive = function (
      this: void,
      _type: unknown,
      data: Raw.ComponentEnabledChangedEventData,
    ) {
      if (callback.kind === 'fields') {
        callback.receive('ComponentEnabledChanged', {
          Scene: {
            GetPtr: () => eventPointer(data.Scene, 'Scene'),
          },
          Node: {
            GetPtr: () => eventPointer(data.Node, 'Node'),
          },
          Component: {
            GetPtr: () => eventPointer(data.Component, 'Component'),
          },
        })
        return
      }
      callback.receive('ComponentEnabledChanged', {
        Scene: SceneInstance.wrap(
          checkSdkReturn(
            data.GetPtr('Scene'),
            'ComponentEnabledChangedEventData:GetPtr .emmylua/Events.d.lua:583 #1',
            { kind: 'Scene', classes: ['Scene'] },
          ),
        ),
        Node: NodeInstance.wrap(
          checkSdkReturn(
            data.GetPtr('Node'),
            'ComponentEnabledChangedEventData:GetPtr .emmylua/Events.d.lua:584 #1',
            { kind: 'Node', classes: ['Node', 'Scene'] },
          ),
        ),
        Component: ComponentInstance.wrap(
          checkSdkReturn(
            data.GetPtr('Component'),
            'ComponentEnabledChangedEventData:GetPtr .emmylua/Events.d.lua:585 #1',
            {
              kind: 'Component',
              classes: [
                'Component',
                'AimOffset',
                'AnimatedModel',
                'AnimatedSprite2D',
                'AnimationController',
                'AnimationStateMachine',
                'BillboardSet',
                'Camera',
                'CascadeParticleSystemInstance',
                'CharacterComponent',
                'CollisionBox2D',
                'CollisionChain2D',
                'CollisionCircle2D',
                'CollisionEdge2D',
                'CollisionPolygon2D',
                'CollisionShape',
                'CollisionShape2D',
                'Constraint',
                'Constraint2D',
                'ConstraintDistance2D',
                'ConstraintFriction2D',
                'ConstraintGear2D',
                'ConstraintMotor2D',
                'ConstraintMouse2D',
                'ConstraintPrismatic2D',
                'ConstraintPulley2D',
                'ConstraintRevolute2D',
                'ConstraintRope2D',
                'ConstraintWeld2D',
                'ConstraintWheel2D',
                'CrowdAgent',
                'CrowdManager',
                'CustomGeometry',
                'DebugRenderer',
                'DecalSet',
                'DepthOfField',
                'Drawable',
                'Drawable2D',
                'DynamicNavigationMesh',
                'GrassField',
                'IKConstraint',
                'IKEffector',
                'IKSolver',
                'KawaiiPhysics',
                'KinematicCharacterController',
                'Light',
                'LocalFogVolume',
                'LuaScriptInstance',
                'NavArea',
                'Navigable',
                'NavigationMesh',
                'NetworkPriority',
                'Obstacle',
                'Octree',
                'OffMeshConnection',
                'Paintable',
                'ParticleEmitter',
                'ParticleEmitter2D',
                'PhysicsWorld',
                'PhysicsWorld2D',
                'PrefabReference',
                'ProceduralSky',
                'RaycastVehicle',
                'Renderer2D',
                'RibbonTrail',
                'RigidBody',
                'RigidBody2D',
                'SkinTextureBuffer',
                'SkyAtmosphere',
                'SkyLightCapture',
                'Skybox',
                'SoundListener',
                'SoundSource',
                'SoundSource3D',
                'SplinePath',
                'StaticModel',
                'StaticModelGroup',
                'MergedStaticModel',
                'StaticModelMerger',
                'StaticSprite2D',
                'StretchableSprite2D',
                'Terrain',
                'TerrainPatch',
                'Text3D',
                'TileMap2D',
                'TileMapLayer2D',
                'UIComponent',
                'VolumetricCloud',
                'VoxelAssembly',
                'VoxelCharacterController',
                'VoxelConstraint',
                'VoxelPhysicsWorld',
                'VoxelRollingContact',
                'VoxelVehicle',
                'VoxelVolume',
                'WaterSurface',
                'PlaneWaterSurface',
                'GerstnerWaterSurface',
                'FFTWaterSurface',
                'WaterBody',
                'WaterWorld',
                'WorldPartitionComponent',
                'WorldPartitionCell',
                'Zone',
                'LogicComponent',
              ],
            },
          ),
        ),
      })
    }
    if (sender === undefined) Raw.SubscribeToEvent('ComponentEnabledChanged', receive)
    else Raw.SubscribeToEvent(sender, 'ComponentEnabledChanged', receive)
  },
  ComponentRemoved: (callback, sender) => {
    const receive = function (this: void, _type: unknown, data: Raw.ComponentRemovedEventData) {
      if (callback.kind === 'fields') {
        callback.receive('ComponentRemoved', {
          Scene: {
            GetPtr: () => eventPointer(data.Scene, 'Scene'),
          },
          Node: {
            GetPtr: () => eventPointer(data.Node, 'Node'),
          },
          Component: {
            GetPtr: () => eventPointer(data.Component, 'Component'),
          },
        })
        return
      }
      callback.receive('ComponentRemoved', {
        Scene: SceneInstance.wrap(
          checkSdkReturn(
            data.GetPtr('Scene'),
            'ComponentRemovedEventData:GetPtr .emmylua/Events.d.lua:592 #1',
            { kind: 'Scene', classes: ['Scene'] },
          ),
        ),
        Node: NodeInstance.wrap(
          checkSdkReturn(
            data.GetPtr('Node'),
            'ComponentRemovedEventData:GetPtr .emmylua/Events.d.lua:593 #1',
            { kind: 'Node', classes: ['Node', 'Scene'] },
          ),
        ),
        Component: ComponentInstance.wrap(
          checkSdkReturn(
            data.GetPtr('Component'),
            'ComponentRemovedEventData:GetPtr .emmylua/Events.d.lua:594 #1',
            {
              kind: 'Component',
              classes: [
                'Component',
                'AimOffset',
                'AnimatedModel',
                'AnimatedSprite2D',
                'AnimationController',
                'AnimationStateMachine',
                'BillboardSet',
                'Camera',
                'CascadeParticleSystemInstance',
                'CharacterComponent',
                'CollisionBox2D',
                'CollisionChain2D',
                'CollisionCircle2D',
                'CollisionEdge2D',
                'CollisionPolygon2D',
                'CollisionShape',
                'CollisionShape2D',
                'Constraint',
                'Constraint2D',
                'ConstraintDistance2D',
                'ConstraintFriction2D',
                'ConstraintGear2D',
                'ConstraintMotor2D',
                'ConstraintMouse2D',
                'ConstraintPrismatic2D',
                'ConstraintPulley2D',
                'ConstraintRevolute2D',
                'ConstraintRope2D',
                'ConstraintWeld2D',
                'ConstraintWheel2D',
                'CrowdAgent',
                'CrowdManager',
                'CustomGeometry',
                'DebugRenderer',
                'DecalSet',
                'DepthOfField',
                'Drawable',
                'Drawable2D',
                'DynamicNavigationMesh',
                'GrassField',
                'IKConstraint',
                'IKEffector',
                'IKSolver',
                'KawaiiPhysics',
                'KinematicCharacterController',
                'Light',
                'LocalFogVolume',
                'LuaScriptInstance',
                'NavArea',
                'Navigable',
                'NavigationMesh',
                'NetworkPriority',
                'Obstacle',
                'Octree',
                'OffMeshConnection',
                'Paintable',
                'ParticleEmitter',
                'ParticleEmitter2D',
                'PhysicsWorld',
                'PhysicsWorld2D',
                'PrefabReference',
                'ProceduralSky',
                'RaycastVehicle',
                'Renderer2D',
                'RibbonTrail',
                'RigidBody',
                'RigidBody2D',
                'SkinTextureBuffer',
                'SkyAtmosphere',
                'SkyLightCapture',
                'Skybox',
                'SoundListener',
                'SoundSource',
                'SoundSource3D',
                'SplinePath',
                'StaticModel',
                'StaticModelGroup',
                'MergedStaticModel',
                'StaticModelMerger',
                'StaticSprite2D',
                'StretchableSprite2D',
                'Terrain',
                'TerrainPatch',
                'Text3D',
                'TileMap2D',
                'TileMapLayer2D',
                'UIComponent',
                'VolumetricCloud',
                'VoxelAssembly',
                'VoxelCharacterController',
                'VoxelConstraint',
                'VoxelPhysicsWorld',
                'VoxelRollingContact',
                'VoxelVehicle',
                'VoxelVolume',
                'WaterSurface',
                'PlaneWaterSurface',
                'GerstnerWaterSurface',
                'FFTWaterSurface',
                'WaterBody',
                'WaterWorld',
                'WorldPartitionComponent',
                'WorldPartitionCell',
                'Zone',
                'LogicComponent',
              ],
            },
          ),
        ),
      })
    }
    if (sender === undefined) Raw.SubscribeToEvent('ComponentRemoved', receive)
    else Raw.SubscribeToEvent(sender, 'ComponentRemoved', receive)
  },
  ComputeDispatchFailed: (callback, sender) => {
    const receive = function (
      this: void,
      _type: unknown,
      data: Raw.ComputeDispatchFailedEventData,
    ) {
      if (callback.kind === 'fields') {
        callback.receive('ComputeDispatchFailed', {
          Shader: VariantWithString.wrap(data.Shader),
          Sequence: VariantWithInt.wrap(data.Sequence),
          Error: VariantWithString.wrap(data.Error),
        })
        return
      }
      callback.receive('ComputeDispatchFailed', {
        Shader: checkSdkReturn(
          data.GetString('Shader'),
          'ComputeDispatchFailedEventData:GetString .emmylua/Events.d.lua:602 #1',
          { kind: 'string' },
        ),
        Sequence: checkSdkReturn(
          data.GetInt('Sequence'),
          'ComputeDispatchFailedEventData:GetInt .emmylua/Events.d.lua:601 #1',
          { kind: 'integer' },
        ),
        Error: checkSdkReturn(
          data.GetString('Error'),
          'ComputeDispatchFailedEventData:GetString .emmylua/Events.d.lua:603 #1',
          { kind: 'string' },
        ),
      })
    }
    if (sender === undefined) Raw.SubscribeToEvent('ComputeDispatchFailed', receive)
    else Raw.SubscribeToEvent(sender, 'ComputeDispatchFailed', receive)
  },
  ConnectFailed: (callback, sender) => {
    const receive = function (this: void) {
      callback.receive('ConnectFailed')
    }
    if (sender === undefined) Raw.SubscribeToEvent('ConnectFailed', receive)
    else Raw.SubscribeToEvent(sender, 'ConnectFailed', receive)
  },
  ConsoleCommand: (callback, sender) => {
    const receive = function (this: void, _type: unknown, data: Raw.ConsoleCommandEventData) {
      if (callback.kind === 'fields') {
        callback.receive('ConsoleCommand', {
          Command: VariantWithString.wrap(data.Command),
          Id: VariantWithString.wrap(data.Id),
        })
        return
      }
      callback.receive('ConsoleCommand', {
        Command: checkSdkReturn(
          data.GetString('Command'),
          'ConsoleCommandEventData:GetString .emmylua/Events.d.lua:612 #1',
          { kind: 'string' },
        ),
        Id: checkSdkReturn(
          data.GetString('Id'),
          'ConsoleCommandEventData:GetString .emmylua/Events.d.lua:613 #1',
          { kind: 'string' },
        ),
      })
    }
    if (sender === undefined) Raw.SubscribeToEvent('ConsoleCommand', receive)
    else Raw.SubscribeToEvent(sender, 'ConsoleCommand', receive)
  },
  CrowdAgentFailure: (callback, sender) => {
    const receive = function (this: void, _type: unknown, data: Raw.CrowdAgentFailureEventData) {
      if (callback.kind === 'fields') {
        callback.receive('CrowdAgentFailure', {
          Node: {
            GetPtr: () => eventPointer(data.Node, 'Node'),
          },
          CrowdAgent: {
            GetPtr: () => eventPointer(data.CrowdAgent, 'CrowdAgent'),
          },
          Position: VariantWithVector3.wrap(data.Position),
          Velocity: VariantWithVector3.wrap(data.Velocity),
          CrowdAgentState: VariantWithInt.wrap(data.CrowdAgentState),
          CrowdTargetState: VariantWithInt.wrap(data.CrowdTargetState),
        })
        return
      }
      callback.receive('CrowdAgentFailure', {
        Node: NodeInstance.wrap(
          checkSdkReturn(
            data.GetPtr('Node'),
            'CrowdAgentFailureEventData:GetPtr .emmylua/Events.d.lua:625 #1',
            { kind: 'Node', classes: ['Node', 'Scene'] },
          ),
        ),
        CrowdAgent: CrowdAgentInstance.wrap(
          checkSdkReturn(
            data.GetPtr('CrowdAgent'),
            'CrowdAgentFailureEventData:GetPtr .emmylua/Events.d.lua:626 #1',
            { kind: 'CrowdAgent', classes: ['CrowdAgent'] },
          ),
        ),
        Position: Vector3Instance.wrap(
          checkSdkReturn(
            data.GetVector3('Position'),
            'CrowdAgentFailureEventData:GetVector3 .emmylua/Events.d.lua:627 #1',
            { kind: 'Vector3', classes: ['Vector3'] },
          ),
        ),
        Velocity: Vector3Instance.wrap(
          checkSdkReturn(
            data.GetVector3('Velocity'),
            'CrowdAgentFailureEventData:GetVector3 .emmylua/Events.d.lua:628 #1',
            { kind: 'Vector3', classes: ['Vector3'] },
          ),
        ),
        CrowdAgentState: checkSdkReturn(
          data.GetInt('CrowdAgentState'),
          'CrowdAgentFailureEventData:GetInt .emmylua/Events.d.lua:623 #1',
          { kind: 'integer' },
        ),
        CrowdTargetState: checkSdkReturn(
          data.GetInt('CrowdTargetState'),
          'CrowdAgentFailureEventData:GetInt .emmylua/Events.d.lua:624 #1',
          { kind: 'integer' },
        ),
      })
    }
    if (sender === undefined) Raw.SubscribeToEvent('CrowdAgentFailure', receive)
    else Raw.SubscribeToEvent(sender, 'CrowdAgentFailure', receive)
  },
  CrowdAgentFormation: (callback, sender) => {
    const receive = function (this: void, _type: unknown, data: Raw.CrowdAgentFormationEventData) {
      if (callback.kind === 'fields') {
        callback.receive('CrowdAgentFormation', {
          Node: {
            GetPtr: () => eventPointer(data.Node, 'Node'),
          },
          CrowdAgent: {
            GetPtr: () => eventPointer(data.CrowdAgent, 'CrowdAgent'),
          },
          Index: VariantWithInt.wrap(data.Index),
          Size: VariantWithInt.wrap(data.Size),
          Position: VariantWithVector3.wrap(data.Position),
        })
        return
      }
      callback.receive('CrowdAgentFormation', {
        Node: NodeInstance.wrap(
          checkSdkReturn(
            data.GetPtr('Node'),
            'CrowdAgentFormationEventData:GetPtr .emmylua/Events.d.lua:639 #1',
            { kind: 'Node', classes: ['Node', 'Scene'] },
          ),
        ),
        CrowdAgent: CrowdAgentInstance.wrap(
          checkSdkReturn(
            data.GetPtr('CrowdAgent'),
            'CrowdAgentFormationEventData:GetPtr .emmylua/Events.d.lua:640 #1',
            { kind: 'CrowdAgent', classes: ['CrowdAgent'] },
          ),
        ),
        Index: checkSdkReturn(
          data.GetInt('Index'),
          'CrowdAgentFormationEventData:GetInt .emmylua/Events.d.lua:637 #1',
          { kind: 'integer' },
        ),
        Size: checkSdkReturn(
          data.GetInt('Size'),
          'CrowdAgentFormationEventData:GetInt .emmylua/Events.d.lua:638 #1',
          { kind: 'integer' },
        ),
        Position: Vector3Instance.wrap(
          checkSdkReturn(
            data.GetVector3('Position'),
            'CrowdAgentFormationEventData:GetVector3 .emmylua/Events.d.lua:641 #1',
            { kind: 'Vector3', classes: ['Vector3'] },
          ),
        ),
      })
    }
    if (sender === undefined) Raw.SubscribeToEvent('CrowdAgentFormation', receive)
    else Raw.SubscribeToEvent(sender, 'CrowdAgentFormation', receive)
  },
  CrowdAgentNodeFailure: (callback, sender) => {
    const receive = function (
      this: void,
      _type: unknown,
      data: Raw.CrowdAgentNodeFailureEventData,
    ) {
      if (callback.kind === 'fields') {
        callback.receive('CrowdAgentNodeFailure', {
          Node: {
            GetPtr: () => eventPointer(data.Node, 'Node'),
          },
          CrowdAgent: {
            GetPtr: () => eventPointer(data.CrowdAgent, 'CrowdAgent'),
          },
          Position: VariantWithVector3.wrap(data.Position),
          Velocity: VariantWithVector3.wrap(data.Velocity),
          CrowdAgentState: VariantWithInt.wrap(data.CrowdAgentState),
          CrowdTargetState: VariantWithInt.wrap(data.CrowdTargetState),
        })
        return
      }
      callback.receive('CrowdAgentNodeFailure', {
        Node: NodeInstance.wrap(
          checkSdkReturn(
            data.GetPtr('Node'),
            'CrowdAgentNodeFailureEventData:GetPtr .emmylua/Events.d.lua:653 #1',
            { kind: 'Node', classes: ['Node', 'Scene'] },
          ),
        ),
        CrowdAgent: CrowdAgentInstance.wrap(
          checkSdkReturn(
            data.GetPtr('CrowdAgent'),
            'CrowdAgentNodeFailureEventData:GetPtr .emmylua/Events.d.lua:654 #1',
            { kind: 'CrowdAgent', classes: ['CrowdAgent'] },
          ),
        ),
        Position: Vector3Instance.wrap(
          checkSdkReturn(
            data.GetVector3('Position'),
            'CrowdAgentNodeFailureEventData:GetVector3 .emmylua/Events.d.lua:655 #1',
            { kind: 'Vector3', classes: ['Vector3'] },
          ),
        ),
        Velocity: Vector3Instance.wrap(
          checkSdkReturn(
            data.GetVector3('Velocity'),
            'CrowdAgentNodeFailureEventData:GetVector3 .emmylua/Events.d.lua:656 #1',
            { kind: 'Vector3', classes: ['Vector3'] },
          ),
        ),
        CrowdAgentState: checkSdkReturn(
          data.GetInt('CrowdAgentState'),
          'CrowdAgentNodeFailureEventData:GetInt .emmylua/Events.d.lua:651 #1',
          { kind: 'integer' },
        ),
        CrowdTargetState: checkSdkReturn(
          data.GetInt('CrowdTargetState'),
          'CrowdAgentNodeFailureEventData:GetInt .emmylua/Events.d.lua:652 #1',
          { kind: 'integer' },
        ),
      })
    }
    if (sender === undefined) Raw.SubscribeToEvent('CrowdAgentNodeFailure', receive)
    else Raw.SubscribeToEvent(sender, 'CrowdAgentNodeFailure', receive)
  },
  CrowdAgentNodeFormation: (callback, sender) => {
    const receive = function (
      this: void,
      _type: unknown,
      data: Raw.CrowdAgentNodeFormationEventData,
    ) {
      if (callback.kind === 'fields') {
        callback.receive('CrowdAgentNodeFormation', {
          Node: {
            GetPtr: () => eventPointer(data.Node, 'Node'),
          },
          CrowdAgent: {
            GetPtr: () => eventPointer(data.CrowdAgent, 'CrowdAgent'),
          },
          Index: VariantWithInt.wrap(data.Index),
          Size: VariantWithInt.wrap(data.Size),
          Position: VariantWithVector3.wrap(data.Position),
        })
        return
      }
      callback.receive('CrowdAgentNodeFormation', {
        Node: NodeInstance.wrap(
          checkSdkReturn(
            data.GetPtr('Node'),
            'CrowdAgentNodeFormationEventData:GetPtr .emmylua/Events.d.lua:667 #1',
            { kind: 'Node', classes: ['Node', 'Scene'] },
          ),
        ),
        CrowdAgent: CrowdAgentInstance.wrap(
          checkSdkReturn(
            data.GetPtr('CrowdAgent'),
            'CrowdAgentNodeFormationEventData:GetPtr .emmylua/Events.d.lua:668 #1',
            { kind: 'CrowdAgent', classes: ['CrowdAgent'] },
          ),
        ),
        Index: checkSdkReturn(
          data.GetInt('Index'),
          'CrowdAgentNodeFormationEventData:GetInt .emmylua/Events.d.lua:665 #1',
          { kind: 'integer' },
        ),
        Size: checkSdkReturn(
          data.GetInt('Size'),
          'CrowdAgentNodeFormationEventData:GetInt .emmylua/Events.d.lua:666 #1',
          { kind: 'integer' },
        ),
        Position: Vector3Instance.wrap(
          checkSdkReturn(
            data.GetVector3('Position'),
            'CrowdAgentNodeFormationEventData:GetVector3 .emmylua/Events.d.lua:669 #1',
            { kind: 'Vector3', classes: ['Vector3'] },
          ),
        ),
      })
    }
    if (sender === undefined) Raw.SubscribeToEvent('CrowdAgentNodeFormation', receive)
    else Raw.SubscribeToEvent(sender, 'CrowdAgentNodeFormation', receive)
  },
  CrowdAgentNodeReposition: (callback, sender) => {
    const receive = function (
      this: void,
      _type: unknown,
      data: Raw.CrowdAgentNodeRepositionEventData,
    ) {
      if (callback.kind === 'fields') {
        callback.receive('CrowdAgentNodeReposition', {
          Node: {
            GetPtr: () => eventPointer(data.Node, 'Node'),
          },
          CrowdAgent: {
            GetPtr: () => eventPointer(data.CrowdAgent, 'CrowdAgent'),
          },
          Position: VariantWithVector3.wrap(data.Position),
          Velocity: VariantWithVector3.wrap(data.Velocity),
          Arrived: VariantWithBool.wrap(data.Arrived),
          TimeStep: VariantWithFloat.wrap(data.TimeStep),
        })
        return
      }
      callback.receive('CrowdAgentNodeReposition', {
        Node: NodeInstance.wrap(
          checkSdkReturn(
            data.GetPtr('Node'),
            'CrowdAgentNodeRepositionEventData:GetPtr .emmylua/Events.d.lua:681 #1',
            { kind: 'Node', classes: ['Node', 'Scene'] },
          ),
        ),
        CrowdAgent: CrowdAgentInstance.wrap(
          checkSdkReturn(
            data.GetPtr('CrowdAgent'),
            'CrowdAgentNodeRepositionEventData:GetPtr .emmylua/Events.d.lua:682 #1',
            { kind: 'CrowdAgent', classes: ['CrowdAgent'] },
          ),
        ),
        Position: Vector3Instance.wrap(
          checkSdkReturn(
            data.GetVector3('Position'),
            'CrowdAgentNodeRepositionEventData:GetVector3 .emmylua/Events.d.lua:683 #1',
            { kind: 'Vector3', classes: ['Vector3'] },
          ),
        ),
        Velocity: Vector3Instance.wrap(
          checkSdkReturn(
            data.GetVector3('Velocity'),
            'CrowdAgentNodeRepositionEventData:GetVector3 .emmylua/Events.d.lua:684 #1',
            { kind: 'Vector3', classes: ['Vector3'] },
          ),
        ),
        Arrived: checkSdkReturn(
          data.GetBool('Arrived'),
          'CrowdAgentNodeRepositionEventData:GetBool .emmylua/Events.d.lua:679 #1',
          { kind: 'boolean' },
        ),
        TimeStep: checkSdkReturn(
          data.GetFloat('TimeStep'),
          'CrowdAgentNodeRepositionEventData:GetFloat .emmylua/Events.d.lua:680 #1',
          { kind: 'number' },
        ),
      })
    }
    if (sender === undefined) Raw.SubscribeToEvent('CrowdAgentNodeReposition', receive)
    else Raw.SubscribeToEvent(sender, 'CrowdAgentNodeReposition', receive)
  },
  CrowdAgentNodeStateChanged: (callback, sender) => {
    const receive = function (
      this: void,
      _type: unknown,
      data: Raw.CrowdAgentNodeStateChangedEventData,
    ) {
      if (callback.kind === 'fields') {
        callback.receive('CrowdAgentNodeStateChanged', {
          Node: {
            GetPtr: () => eventPointer(data.Node, 'Node'),
          },
          CrowdAgent: {
            GetPtr: () => eventPointer(data.CrowdAgent, 'CrowdAgent'),
          },
          Position: VariantWithVector3.wrap(data.Position),
          Velocity: VariantWithVector3.wrap(data.Velocity),
          CrowdAgentState: VariantWithInt.wrap(data.CrowdAgentState),
          CrowdTargetState: VariantWithInt.wrap(data.CrowdTargetState),
        })
        return
      }
      callback.receive('CrowdAgentNodeStateChanged', {
        Node: NodeInstance.wrap(
          checkSdkReturn(
            data.GetPtr('Node'),
            'CrowdAgentNodeStateChangedEventData:GetPtr .emmylua/Events.d.lua:696 #1',
            { kind: 'Node', classes: ['Node', 'Scene'] },
          ),
        ),
        CrowdAgent: CrowdAgentInstance.wrap(
          checkSdkReturn(
            data.GetPtr('CrowdAgent'),
            'CrowdAgentNodeStateChangedEventData:GetPtr .emmylua/Events.d.lua:697 #1',
            { kind: 'CrowdAgent', classes: ['CrowdAgent'] },
          ),
        ),
        Position: Vector3Instance.wrap(
          checkSdkReturn(
            data.GetVector3('Position'),
            'CrowdAgentNodeStateChangedEventData:GetVector3 .emmylua/Events.d.lua:698 #1',
            { kind: 'Vector3', classes: ['Vector3'] },
          ),
        ),
        Velocity: Vector3Instance.wrap(
          checkSdkReturn(
            data.GetVector3('Velocity'),
            'CrowdAgentNodeStateChangedEventData:GetVector3 .emmylua/Events.d.lua:699 #1',
            { kind: 'Vector3', classes: ['Vector3'] },
          ),
        ),
        CrowdAgentState: checkSdkReturn(
          data.GetInt('CrowdAgentState'),
          'CrowdAgentNodeStateChangedEventData:GetInt .emmylua/Events.d.lua:694 #1',
          { kind: 'integer' },
        ),
        CrowdTargetState: checkSdkReturn(
          data.GetInt('CrowdTargetState'),
          'CrowdAgentNodeStateChangedEventData:GetInt .emmylua/Events.d.lua:695 #1',
          { kind: 'integer' },
        ),
      })
    }
    if (sender === undefined) Raw.SubscribeToEvent('CrowdAgentNodeStateChanged', receive)
    else Raw.SubscribeToEvent(sender, 'CrowdAgentNodeStateChanged', receive)
  },
  CrowdAgentReposition: (callback, sender) => {
    const receive = function (this: void, _type: unknown, data: Raw.CrowdAgentRepositionEventData) {
      if (callback.kind === 'fields') {
        callback.receive('CrowdAgentReposition', {
          Node: {
            GetPtr: () => eventPointer(data.Node, 'Node'),
          },
          CrowdAgent: {
            GetPtr: () => eventPointer(data.CrowdAgent, 'CrowdAgent'),
          },
          Position: VariantWithVector3.wrap(data.Position),
          Velocity: VariantWithVector3.wrap(data.Velocity),
          Arrived: VariantWithBool.wrap(data.Arrived),
          TimeStep: VariantWithFloat.wrap(data.TimeStep),
        })
        return
      }
      callback.receive('CrowdAgentReposition', {
        Node: NodeInstance.wrap(
          checkSdkReturn(
            data.GetPtr('Node'),
            'CrowdAgentRepositionEventData:GetPtr .emmylua/Events.d.lua:711 #1',
            { kind: 'Node', classes: ['Node', 'Scene'] },
          ),
        ),
        CrowdAgent: CrowdAgentInstance.wrap(
          checkSdkReturn(
            data.GetPtr('CrowdAgent'),
            'CrowdAgentRepositionEventData:GetPtr .emmylua/Events.d.lua:712 #1',
            { kind: 'CrowdAgent', classes: ['CrowdAgent'] },
          ),
        ),
        Position: Vector3Instance.wrap(
          checkSdkReturn(
            data.GetVector3('Position'),
            'CrowdAgentRepositionEventData:GetVector3 .emmylua/Events.d.lua:713 #1',
            { kind: 'Vector3', classes: ['Vector3'] },
          ),
        ),
        Velocity: Vector3Instance.wrap(
          checkSdkReturn(
            data.GetVector3('Velocity'),
            'CrowdAgentRepositionEventData:GetVector3 .emmylua/Events.d.lua:714 #1',
            { kind: 'Vector3', classes: ['Vector3'] },
          ),
        ),
        Arrived: checkSdkReturn(
          data.GetBool('Arrived'),
          'CrowdAgentRepositionEventData:GetBool .emmylua/Events.d.lua:709 #1',
          { kind: 'boolean' },
        ),
        TimeStep: checkSdkReturn(
          data.GetFloat('TimeStep'),
          'CrowdAgentRepositionEventData:GetFloat .emmylua/Events.d.lua:710 #1',
          { kind: 'number' },
        ),
      })
    }
    if (sender === undefined) Raw.SubscribeToEvent('CrowdAgentReposition', receive)
    else Raw.SubscribeToEvent(sender, 'CrowdAgentReposition', receive)
  },
  CrowdAgentStateChanged: (callback, sender) => {
    const receive = function (
      this: void,
      _type: unknown,
      data: Raw.CrowdAgentStateChangedEventData,
    ) {
      if (callback.kind === 'fields') {
        callback.receive('CrowdAgentStateChanged', {
          Node: {
            GetPtr: () => eventPointer(data.Node, 'Node'),
          },
          CrowdAgent: {
            GetPtr: () => eventPointer(data.CrowdAgent, 'CrowdAgent'),
          },
          Position: VariantWithVector3.wrap(data.Position),
          Velocity: VariantWithVector3.wrap(data.Velocity),
          CrowdAgentState: VariantWithInt.wrap(data.CrowdAgentState),
          CrowdTargetState: VariantWithInt.wrap(data.CrowdTargetState),
        })
        return
      }
      callback.receive('CrowdAgentStateChanged', {
        Node: NodeInstance.wrap(
          checkSdkReturn(
            data.GetPtr('Node'),
            'CrowdAgentStateChangedEventData:GetPtr .emmylua/Events.d.lua:726 #1',
            { kind: 'Node', classes: ['Node', 'Scene'] },
          ),
        ),
        CrowdAgent: CrowdAgentInstance.wrap(
          checkSdkReturn(
            data.GetPtr('CrowdAgent'),
            'CrowdAgentStateChangedEventData:GetPtr .emmylua/Events.d.lua:727 #1',
            { kind: 'CrowdAgent', classes: ['CrowdAgent'] },
          ),
        ),
        Position: Vector3Instance.wrap(
          checkSdkReturn(
            data.GetVector3('Position'),
            'CrowdAgentStateChangedEventData:GetVector3 .emmylua/Events.d.lua:728 #1',
            { kind: 'Vector3', classes: ['Vector3'] },
          ),
        ),
        Velocity: Vector3Instance.wrap(
          checkSdkReturn(
            data.GetVector3('Velocity'),
            'CrowdAgentStateChangedEventData:GetVector3 .emmylua/Events.d.lua:729 #1',
            { kind: 'Vector3', classes: ['Vector3'] },
          ),
        ),
        CrowdAgentState: checkSdkReturn(
          data.GetInt('CrowdAgentState'),
          'CrowdAgentStateChangedEventData:GetInt .emmylua/Events.d.lua:724 #1',
          { kind: 'integer' },
        ),
        CrowdTargetState: checkSdkReturn(
          data.GetInt('CrowdTargetState'),
          'CrowdAgentStateChangedEventData:GetInt .emmylua/Events.d.lua:725 #1',
          { kind: 'integer' },
        ),
      })
    }
    if (sender === undefined) Raw.SubscribeToEvent('CrowdAgentStateChanged', receive)
    else Raw.SubscribeToEvent(sender, 'CrowdAgentStateChanged', receive)
  },
  CustomValue: (callback, sender) => {
    const receive = function (this: void) {
      callback.receive('CustomValue')
    }
    if (sender === undefined) Raw.SubscribeToEvent('CustomValue', receive)
    else Raw.SubscribeToEvent(sender, 'CustomValue', receive)
  },
  DbCursor: (callback, sender) => {
    const receive = function (this: void, _type: unknown, data: Raw.DbCursorEventData) {
      if (callback.kind === 'fields') {
        callback.receive('DbCursor', {
          DbConnection: {
            GetPtr: () => eventPointer(data.DbConnection, 'DbConnection'),
          },
          SQL: VariantWithString.wrap(data.SQL),
          NumCols: VariantWithInt.wrap(data.NumCols),
          ColValues: VariantWithVariantVector.wrap(data.ColValues),
          ColHeaders: VariantWithStringVector.wrap(data.ColHeaders),
          Filter: VariantWithBool.wrap(data.Filter),
          Abort: VariantWithBool.wrap(data.Abort),
        })
        return
      }
      callback.receive('DbCursor', {
        DbConnection: DbConnectionInstance.wrap(
          checkSdkReturn(
            data.GetPtr('DbConnection'),
            'DbCursorEventData:GetPtr .emmylua/Events.d.lua:746 #1',
            { kind: 'DbConnection', classes: ['DbConnection'] },
          ),
        ),
        SQL: checkSdkReturn(
          data.GetString('SQL'),
          'DbCursorEventData:GetString .emmylua/Events.d.lua:747 #1',
          { kind: 'string' },
        ),
        NumCols: checkSdkReturn(
          data.GetInt('NumCols'),
          'DbCursorEventData:GetInt .emmylua/Events.d.lua:745 #1',
          { kind: 'integer' },
        ),
        ColValues: checkSdkReturn(
          data.GetVariantVector('ColValues'),
          'DbCursorEventData:GetVariantVector .emmylua/Events.d.lua:749 #1',
          { kind: 'array', element: { kind: 'Variant', classes: ['Variant'] } },
        ).map((v) => VariantInstance.wrap(v)),
        ColHeaders: checkSdkReturn(
          data.GetStringVector('ColHeaders'),
          'DbCursorEventData:GetStringVector .emmylua/Events.d.lua:748 #1',
          { kind: 'array', element: { kind: 'string' } },
        ),
        Filter: checkSdkReturn(
          data.GetBool('Filter'),
          'DbCursorEventData:GetBool .emmylua/Events.d.lua:743 #1',
          { kind: 'boolean' },
        ),
        Abort: checkSdkReturn(
          data.GetBool('Abort'),
          'DbCursorEventData:GetBool .emmylua/Events.d.lua:744 #1',
          { kind: 'boolean' },
        ),
      })
    }
    if (sender === undefined) Raw.SubscribeToEvent('DbCursor', receive)
    else Raw.SubscribeToEvent(sender, 'DbCursor', receive)
  },
  Defocused: (callback, sender) => {
    const receive = function (this: void, _type: unknown, data: Raw.DefocusedEventData) {
      if (callback.kind === 'fields') {
        callback.receive('Defocused', {
          Element: {
            GetPtr: () => eventPointer(data.Element, 'UIElement'),
          },
        })
        return
      }
      callback.receive('Defocused', {
        Element: UIElementInstance.wrap(
          checkSdkReturn(
            data.GetPtr('Element'),
            'DefocusedEventData:GetPtr .emmylua/Events.d.lua:754 #1',
            {
              kind: 'UIElement',
              classes: [
                'UIElement',
                'BorderImage',
                'Button',
                'CheckBox',
                'Cursor',
                'DropDownList',
                'LineEdit',
                'HierarchyContainer',
                'ListView',
                'Menu',
                'ProgressBar',
                'ScrollBar',
                'ScrollView',
                'Slider',
                'Sprite',
                'Text',
                'ToolTip',
                'UISelectable',
                'View3D',
                'Window',
              ],
            },
          ),
        ),
      })
    }
    if (sender === undefined) Raw.SubscribeToEvent('Defocused', receive)
    else Raw.SubscribeToEvent(sender, 'Defocused', receive)
  },
  DeviceLost: (callback, sender) => {
    const receive = function (this: void) {
      callback.receive('DeviceLost')
    }
    if (sender === undefined) Raw.SubscribeToEvent('DeviceLost', receive)
    else Raw.SubscribeToEvent(sender, 'DeviceLost', receive)
  },
  DeviceReset: (callback, sender) => {
    const receive = function (this: void) {
      callback.receive('DeviceReset')
    }
    if (sender === undefined) Raw.SubscribeToEvent('DeviceReset', receive)
    else Raw.SubscribeToEvent(sender, 'DeviceReset', receive)
  },
  DiskQuotaExceeded: (callback, sender) => {
    const receive = function (this: void, _type: unknown, data: Raw.DiskQuotaExceededEventData) {
      if (callback.kind === 'fields') {
        callback.receive('DiskQuotaExceeded', { Path: VariantWithString.wrap(data.Path) })
        return
      }
      callback.receive('DiskQuotaExceeded', {
        Path: checkSdkReturn(
          data.GetString('Path'),
          'DiskQuotaExceededEventData:GetString .emmylua/Events.d.lua:765 #1',
          { kind: 'string' },
        ),
      })
    }
    if (sender === undefined) Raw.SubscribeToEvent('DiskQuotaExceeded', receive)
    else Raw.SubscribeToEvent(sender, 'DiskQuotaExceeded', receive)
  },
  DoubleClick: (callback, sender) => {
    const receive = function (this: void, _type: unknown, data: Raw.DoubleClickEventData) {
      if (callback.kind === 'fields') {
        callback.receive('DoubleClick', {
          Element: {
            GetPtr: () => eventPointer(data.Element, 'UIElement'),
          },
          X: VariantWithInt.wrap(data.X),
          Y: VariantWithInt.wrap(data.Y),
          XBegin: VariantWithInt.wrap(data.XBegin),
          YBegin: VariantWithInt.wrap(data.YBegin),
          Button: VariantWithInt.wrap(data.Button),
          Buttons: VariantWithInt.wrap(data.Buttons),
          Qualifiers: VariantWithInt.wrap(data.Qualifiers),
        })
        return
      }
      callback.receive('DoubleClick', {
        Element: UIElementInstance.wrap(
          checkSdkReturn(
            data.GetPtr('Element'),
            'DoubleClickEventData:GetPtr .emmylua/Events.d.lua:784 #1',
            {
              kind: 'UIElement',
              classes: [
                'UIElement',
                'BorderImage',
                'Button',
                'CheckBox',
                'Cursor',
                'DropDownList',
                'LineEdit',
                'HierarchyContainer',
                'ListView',
                'Menu',
                'ProgressBar',
                'ScrollBar',
                'ScrollView',
                'Slider',
                'Sprite',
                'Text',
                'ToolTip',
                'UISelectable',
                'View3D',
                'Window',
              ],
            },
          ),
        ),
        X: checkSdkReturn(
          data.GetInt('X'),
          'DoubleClickEventData:GetInt .emmylua/Events.d.lua:777 #1',
          { kind: 'integer' },
        ),
        Y: checkSdkReturn(
          data.GetInt('Y'),
          'DoubleClickEventData:GetInt .emmylua/Events.d.lua:778 #1',
          { kind: 'integer' },
        ),
        XBegin: checkSdkReturn(
          data.GetInt('XBegin'),
          'DoubleClickEventData:GetInt .emmylua/Events.d.lua:779 #1',
          { kind: 'integer' },
        ),
        YBegin: checkSdkReturn(
          data.GetInt('YBegin'),
          'DoubleClickEventData:GetInt .emmylua/Events.d.lua:780 #1',
          { kind: 'integer' },
        ),
        Button: checkSdkReturn(
          data.GetInt('Button'),
          'DoubleClickEventData:GetInt .emmylua/Events.d.lua:781 #1',
          { kind: 'integer' },
        ),
        Buttons: checkSdkReturn(
          data.GetInt('Buttons'),
          'DoubleClickEventData:GetInt .emmylua/Events.d.lua:782 #1',
          { kind: 'integer' },
        ),
        Qualifiers: checkSdkReturn(
          data.GetInt('Qualifiers'),
          'DoubleClickEventData:GetInt .emmylua/Events.d.lua:783 #1',
          { kind: 'integer' },
        ),
      })
    }
    if (sender === undefined) Raw.SubscribeToEvent('DoubleClick', receive)
    else Raw.SubscribeToEvent(sender, 'DoubleClick', receive)
  },
  DragBegin: (callback, sender) => {
    const receive = function (this: void, _type: unknown, data: Raw.DragBeginEventData) {
      if (callback.kind === 'fields') {
        callback.receive('DragBegin', {
          Element: {
            GetPtr: () => eventPointer(data.Element, 'UIElement'),
          },
          X: VariantWithInt.wrap(data.X),
          Y: VariantWithInt.wrap(data.Y),
          ElementX: VariantWithInt.wrap(data.ElementX),
          ElementY: VariantWithInt.wrap(data.ElementY),
          Buttons: VariantWithInt.wrap(data.Buttons),
          NumButtons: VariantWithInt.wrap(data.NumButtons),
        })
        return
      }
      callback.receive('DragBegin', {
        Element: UIElementInstance.wrap(
          checkSdkReturn(
            data.GetPtr('Element'),
            'DragBeginEventData:GetPtr .emmylua/Events.d.lua:801 #1',
            {
              kind: 'UIElement',
              classes: [
                'UIElement',
                'BorderImage',
                'Button',
                'CheckBox',
                'Cursor',
                'DropDownList',
                'LineEdit',
                'HierarchyContainer',
                'ListView',
                'Menu',
                'ProgressBar',
                'ScrollBar',
                'ScrollView',
                'Slider',
                'Sprite',
                'Text',
                'ToolTip',
                'UISelectable',
                'View3D',
                'Window',
              ],
            },
          ),
        ),
        X: checkSdkReturn(
          data.GetInt('X'),
          'DragBeginEventData:GetInt .emmylua/Events.d.lua:795 #1',
          { kind: 'integer' },
        ),
        Y: checkSdkReturn(
          data.GetInt('Y'),
          'DragBeginEventData:GetInt .emmylua/Events.d.lua:796 #1',
          { kind: 'integer' },
        ),
        ElementX: checkSdkReturn(
          data.GetInt('ElementX'),
          'DragBeginEventData:GetInt .emmylua/Events.d.lua:797 #1',
          { kind: 'integer' },
        ),
        ElementY: checkSdkReturn(
          data.GetInt('ElementY'),
          'DragBeginEventData:GetInt .emmylua/Events.d.lua:798 #1',
          { kind: 'integer' },
        ),
        Buttons: checkSdkReturn(
          data.GetInt('Buttons'),
          'DragBeginEventData:GetInt .emmylua/Events.d.lua:799 #1',
          { kind: 'integer' },
        ),
        NumButtons: checkSdkReturn(
          data.GetInt('NumButtons'),
          'DragBeginEventData:GetInt .emmylua/Events.d.lua:800 #1',
          { kind: 'integer' },
        ),
      })
    }
    if (sender === undefined) Raw.SubscribeToEvent('DragBegin', receive)
    else Raw.SubscribeToEvent(sender, 'DragBegin', receive)
  },
  DragCancel: (callback, sender) => {
    const receive = function (this: void, _type: unknown, data: Raw.DragCancelEventData) {
      if (callback.kind === 'fields') {
        callback.receive('DragCancel', {
          Element: {
            GetPtr: () => eventPointer(data.Element, 'UIElement'),
          },
          X: VariantWithInt.wrap(data.X),
          Y: VariantWithInt.wrap(data.Y),
          ElementX: VariantWithInt.wrap(data.ElementX),
          ElementY: VariantWithInt.wrap(data.ElementY),
          Buttons: VariantWithInt.wrap(data.Buttons),
          NumButtons: VariantWithInt.wrap(data.NumButtons),
        })
        return
      }
      callback.receive('DragCancel', {
        Element: UIElementInstance.wrap(
          checkSdkReturn(
            data.GetPtr('Element'),
            'DragCancelEventData:GetPtr .emmylua/Events.d.lua:818 #1',
            {
              kind: 'UIElement',
              classes: [
                'UIElement',
                'BorderImage',
                'Button',
                'CheckBox',
                'Cursor',
                'DropDownList',
                'LineEdit',
                'HierarchyContainer',
                'ListView',
                'Menu',
                'ProgressBar',
                'ScrollBar',
                'ScrollView',
                'Slider',
                'Sprite',
                'Text',
                'ToolTip',
                'UISelectable',
                'View3D',
                'Window',
              ],
            },
          ),
        ),
        X: checkSdkReturn(
          data.GetInt('X'),
          'DragCancelEventData:GetInt .emmylua/Events.d.lua:812 #1',
          { kind: 'integer' },
        ),
        Y: checkSdkReturn(
          data.GetInt('Y'),
          'DragCancelEventData:GetInt .emmylua/Events.d.lua:813 #1',
          { kind: 'integer' },
        ),
        ElementX: checkSdkReturn(
          data.GetInt('ElementX'),
          'DragCancelEventData:GetInt .emmylua/Events.d.lua:814 #1',
          { kind: 'integer' },
        ),
        ElementY: checkSdkReturn(
          data.GetInt('ElementY'),
          'DragCancelEventData:GetInt .emmylua/Events.d.lua:815 #1',
          { kind: 'integer' },
        ),
        Buttons: checkSdkReturn(
          data.GetInt('Buttons'),
          'DragCancelEventData:GetInt .emmylua/Events.d.lua:816 #1',
          { kind: 'integer' },
        ),
        NumButtons: checkSdkReturn(
          data.GetInt('NumButtons'),
          'DragCancelEventData:GetInt .emmylua/Events.d.lua:817 #1',
          { kind: 'integer' },
        ),
      })
    }
    if (sender === undefined) Raw.SubscribeToEvent('DragCancel', receive)
    else Raw.SubscribeToEvent(sender, 'DragCancel', receive)
  },
  DragDropFinish: (callback, sender) => {
    const receive = function (this: void, _type: unknown, data: Raw.DragDropFinishEventData) {
      if (callback.kind === 'fields') {
        callback.receive('DragDropFinish', {
          Source: {
            GetPtr: () => eventPointer(data.Source, 'UIElement'),
          },
          Target: {
            GetPtr: () => eventPointer(data.Target, 'UIElement'),
          },
          Accept: VariantWithBool.wrap(data.Accept),
        })
        return
      }
      callback.receive('DragDropFinish', {
        Source: UIElementInstance.wrap(
          checkSdkReturn(
            data.GetPtr('Source'),
            'DragDropFinishEventData:GetPtr .emmylua/Events.d.lua:826 #1',
            {
              kind: 'UIElement',
              classes: [
                'UIElement',
                'BorderImage',
                'Button',
                'CheckBox',
                'Cursor',
                'DropDownList',
                'LineEdit',
                'HierarchyContainer',
                'ListView',
                'Menu',
                'ProgressBar',
                'ScrollBar',
                'ScrollView',
                'Slider',
                'Sprite',
                'Text',
                'ToolTip',
                'UISelectable',
                'View3D',
                'Window',
              ],
            },
          ),
        ),
        Target: UIElementInstance.wrap(
          checkSdkReturn(
            data.GetPtr('Target'),
            'DragDropFinishEventData:GetPtr .emmylua/Events.d.lua:827 #1',
            {
              kind: 'UIElement',
              classes: [
                'UIElement',
                'BorderImage',
                'Button',
                'CheckBox',
                'Cursor',
                'DropDownList',
                'LineEdit',
                'HierarchyContainer',
                'ListView',
                'Menu',
                'ProgressBar',
                'ScrollBar',
                'ScrollView',
                'Slider',
                'Sprite',
                'Text',
                'ToolTip',
                'UISelectable',
                'View3D',
                'Window',
              ],
            },
          ),
        ),
        Accept: checkSdkReturn(
          data.GetBool('Accept'),
          'DragDropFinishEventData:GetBool .emmylua/Events.d.lua:825 #1',
          { kind: 'boolean' },
        ),
      })
    }
    if (sender === undefined) Raw.SubscribeToEvent('DragDropFinish', receive)
    else Raw.SubscribeToEvent(sender, 'DragDropFinish', receive)
  },
  DragDropTest: (callback, sender) => {
    const receive = function (this: void, _type: unknown, data: Raw.DragDropTestEventData) {
      if (callback.kind === 'fields') {
        callback.receive('DragDropTest', {
          Source: {
            GetPtr: () => eventPointer(data.Source, 'UIElement'),
          },
          Target: {
            GetPtr: () => eventPointer(data.Target, 'UIElement'),
          },
          Accept: VariantWithBool.wrap(data.Accept),
        })
        return
      }
      callback.receive('DragDropTest', {
        Source: UIElementInstance.wrap(
          checkSdkReturn(
            data.GetPtr('Source'),
            'DragDropTestEventData:GetPtr .emmylua/Events.d.lua:835 #1',
            {
              kind: 'UIElement',
              classes: [
                'UIElement',
                'BorderImage',
                'Button',
                'CheckBox',
                'Cursor',
                'DropDownList',
                'LineEdit',
                'HierarchyContainer',
                'ListView',
                'Menu',
                'ProgressBar',
                'ScrollBar',
                'ScrollView',
                'Slider',
                'Sprite',
                'Text',
                'ToolTip',
                'UISelectable',
                'View3D',
                'Window',
              ],
            },
          ),
        ),
        Target: UIElementInstance.wrap(
          checkSdkReturn(
            data.GetPtr('Target'),
            'DragDropTestEventData:GetPtr .emmylua/Events.d.lua:836 #1',
            {
              kind: 'UIElement',
              classes: [
                'UIElement',
                'BorderImage',
                'Button',
                'CheckBox',
                'Cursor',
                'DropDownList',
                'LineEdit',
                'HierarchyContainer',
                'ListView',
                'Menu',
                'ProgressBar',
                'ScrollBar',
                'ScrollView',
                'Slider',
                'Sprite',
                'Text',
                'ToolTip',
                'UISelectable',
                'View3D',
                'Window',
              ],
            },
          ),
        ),
        Accept: checkSdkReturn(
          data.GetBool('Accept'),
          'DragDropTestEventData:GetBool .emmylua/Events.d.lua:834 #1',
          { kind: 'boolean' },
        ),
      })
    }
    if (sender === undefined) Raw.SubscribeToEvent('DragDropTest', receive)
    else Raw.SubscribeToEvent(sender, 'DragDropTest', receive)
  },
  DragEnd: (callback, sender) => {
    const receive = function (this: void, _type: unknown, data: Raw.DragEndEventData) {
      if (callback.kind === 'fields') {
        callback.receive('DragEnd', {
          Element: {
            GetPtr: () => eventPointer(data.Element, 'UIElement'),
          },
          X: VariantWithInt.wrap(data.X),
          Y: VariantWithInt.wrap(data.Y),
          ElementX: VariantWithInt.wrap(data.ElementX),
          ElementY: VariantWithInt.wrap(data.ElementY),
          Buttons: VariantWithInt.wrap(data.Buttons),
          NumButtons: VariantWithInt.wrap(data.NumButtons),
        })
        return
      }
      callback.receive('DragEnd', {
        Element: UIElementInstance.wrap(
          checkSdkReturn(
            data.GetPtr('Element'),
            'DragEndEventData:GetPtr .emmylua/Events.d.lua:853 #1',
            {
              kind: 'UIElement',
              classes: [
                'UIElement',
                'BorderImage',
                'Button',
                'CheckBox',
                'Cursor',
                'DropDownList',
                'LineEdit',
                'HierarchyContainer',
                'ListView',
                'Menu',
                'ProgressBar',
                'ScrollBar',
                'ScrollView',
                'Slider',
                'Sprite',
                'Text',
                'ToolTip',
                'UISelectable',
                'View3D',
                'Window',
              ],
            },
          ),
        ),
        X: checkSdkReturn(
          data.GetInt('X'),
          'DragEndEventData:GetInt .emmylua/Events.d.lua:847 #1',
          { kind: 'integer' },
        ),
        Y: checkSdkReturn(
          data.GetInt('Y'),
          'DragEndEventData:GetInt .emmylua/Events.d.lua:848 #1',
          { kind: 'integer' },
        ),
        ElementX: checkSdkReturn(
          data.GetInt('ElementX'),
          'DragEndEventData:GetInt .emmylua/Events.d.lua:849 #1',
          { kind: 'integer' },
        ),
        ElementY: checkSdkReturn(
          data.GetInt('ElementY'),
          'DragEndEventData:GetInt .emmylua/Events.d.lua:850 #1',
          { kind: 'integer' },
        ),
        Buttons: checkSdkReturn(
          data.GetInt('Buttons'),
          'DragEndEventData:GetInt .emmylua/Events.d.lua:851 #1',
          { kind: 'integer' },
        ),
        NumButtons: checkSdkReturn(
          data.GetInt('NumButtons'),
          'DragEndEventData:GetInt .emmylua/Events.d.lua:852 #1',
          { kind: 'integer' },
        ),
      })
    }
    if (sender === undefined) Raw.SubscribeToEvent('DragEnd', receive)
    else Raw.SubscribeToEvent(sender, 'DragEnd', receive)
  },
  DragMove: (callback, sender) => {
    const receive = function (this: void, _type: unknown, data: Raw.DragMoveEventData) {
      if (callback.kind === 'fields') {
        callback.receive('DragMove', {
          Element: {
            GetPtr: () => eventPointer(data.Element, 'UIElement'),
          },
          X: VariantWithInt.wrap(data.X),
          Y: VariantWithInt.wrap(data.Y),
          DX: VariantWithInt.wrap(data.DX),
          DY: VariantWithInt.wrap(data.DY),
          ElementX: VariantWithInt.wrap(data.ElementX),
          ElementY: VariantWithInt.wrap(data.ElementY),
          Buttons: VariantWithInt.wrap(data.Buttons),
          NumButtons: VariantWithInt.wrap(data.NumButtons),
        })
        return
      }
      callback.receive('DragMove', {
        Element: UIElementInstance.wrap(
          checkSdkReturn(
            data.GetPtr('Element'),
            'DragMoveEventData:GetPtr .emmylua/Events.d.lua:874 #1',
            {
              kind: 'UIElement',
              classes: [
                'UIElement',
                'BorderImage',
                'Button',
                'CheckBox',
                'Cursor',
                'DropDownList',
                'LineEdit',
                'HierarchyContainer',
                'ListView',
                'Menu',
                'ProgressBar',
                'ScrollBar',
                'ScrollView',
                'Slider',
                'Sprite',
                'Text',
                'ToolTip',
                'UISelectable',
                'View3D',
                'Window',
              ],
            },
          ),
        ),
        X: checkSdkReturn(
          data.GetInt('X'),
          'DragMoveEventData:GetInt .emmylua/Events.d.lua:866 #1',
          { kind: 'integer' },
        ),
        Y: checkSdkReturn(
          data.GetInt('Y'),
          'DragMoveEventData:GetInt .emmylua/Events.d.lua:867 #1',
          { kind: 'integer' },
        ),
        DX: checkSdkReturn(
          data.GetInt('DX'),
          'DragMoveEventData:GetInt .emmylua/Events.d.lua:868 #1',
          { kind: 'integer' },
        ),
        DY: checkSdkReturn(
          data.GetInt('DY'),
          'DragMoveEventData:GetInt .emmylua/Events.d.lua:869 #1',
          { kind: 'integer' },
        ),
        ElementX: checkSdkReturn(
          data.GetInt('ElementX'),
          'DragMoveEventData:GetInt .emmylua/Events.d.lua:870 #1',
          { kind: 'integer' },
        ),
        ElementY: checkSdkReturn(
          data.GetInt('ElementY'),
          'DragMoveEventData:GetInt .emmylua/Events.d.lua:871 #1',
          { kind: 'integer' },
        ),
        Buttons: checkSdkReturn(
          data.GetInt('Buttons'),
          'DragMoveEventData:GetInt .emmylua/Events.d.lua:872 #1',
          { kind: 'integer' },
        ),
        NumButtons: checkSdkReturn(
          data.GetInt('NumButtons'),
          'DragMoveEventData:GetInt .emmylua/Events.d.lua:873 #1',
          { kind: 'integer' },
        ),
      })
    }
    if (sender === undefined) Raw.SubscribeToEvent('DragMove', receive)
    else Raw.SubscribeToEvent(sender, 'DragMove', receive)
  },
  DrawableBatchesChanged: (callback, sender) => {
    const receive = function (
      this: void,
      _type: unknown,
      data: Raw.DrawableBatchesChangedEventData,
    ) {
      if (callback.kind === 'fields') {
        callback.receive('DrawableBatchesChanged', {
          Drawable: {
            GetPtr: () => eventPointer(data.Drawable, 'Drawable'),
          },
        })
        return
      }
      callback.receive('DrawableBatchesChanged', {
        Drawable: DrawableInstance.wrap(
          checkSdkReturn(
            data.GetPtr('Drawable'),
            'DrawableBatchesChangedEventData:GetPtr .emmylua/Events.d.lua:879 #1',
            {
              kind: 'Drawable',
              classes: [
                'Drawable',
                'AnimatedModel',
                'AnimatedSprite2D',
                'BillboardSet',
                'CustomGeometry',
                'DecalSet',
                'Drawable2D',
                'GrassField',
                'Light',
                'ParticleEmitter',
                'ParticleEmitter2D',
                'Renderer2D',
                'RibbonTrail',
                'Skybox',
                'StaticModel',
                'StaticModelGroup',
                'MergedStaticModel',
                'StaticSprite2D',
                'StretchableSprite2D',
                'TerrainPatch',
                'Text3D',
                'Zone',
              ],
            },
          ),
        ),
      })
    }
    if (sender === undefined) Raw.SubscribeToEvent('DrawableBatchesChanged', receive)
    else Raw.SubscribeToEvent(sender, 'DrawableBatchesChanged', receive)
  },
  DropFile: (callback, sender) => {
    const receive = function (this: void, _type: unknown, data: Raw.DropFileEventData) {
      if (callback.kind === 'fields') {
        callback.receive('DropFile', { FileName: VariantWithString.wrap(data.FileName) })
        return
      }
      callback.receive('DropFile', {
        FileName: checkSdkReturn(
          data.GetString('FileName'),
          'DropFileEventData:GetString .emmylua/Events.d.lua:884 #1',
          { kind: 'string' },
        ),
      })
    }
    if (sender === undefined) Raw.SubscribeToEvent('DropFile', receive)
    else Raw.SubscribeToEvent(sender, 'DropFile', receive)
  },
  DumpTest: (callback, sender) => {
    const receive = function (this: void) {
      callback.receive('DumpTest')
    }
    if (sender === undefined) Raw.SubscribeToEvent('DumpTest', receive)
    else Raw.SubscribeToEvent(sender, 'DumpTest', receive)
  },
  ElementAdded: (callback, sender) => {
    const receive = function (this: void, _type: unknown, data: Raw.ElementAddedEventData) {
      if (callback.kind === 'fields') {
        callback.receive('ElementAdded', {
          Root: {
            GetPtr: () => eventPointer(data.Root, 'UIElement'),
          },
          Parent: {
            GetPtr: () => eventPointer(data.Parent, 'UIElement'),
          },
          Element: {
            GetPtr: () => eventPointer(data.Element, 'UIElement'),
          },
        })
        return
      }
      callback.receive('ElementAdded', {
        Root: UIElementInstance.wrap(
          checkSdkReturn(
            data.GetPtr('Root'),
            'ElementAddedEventData:GetPtr .emmylua/Events.d.lua:894 #1',
            {
              kind: 'UIElement',
              classes: [
                'UIElement',
                'BorderImage',
                'Button',
                'CheckBox',
                'Cursor',
                'DropDownList',
                'LineEdit',
                'HierarchyContainer',
                'ListView',
                'Menu',
                'ProgressBar',
                'ScrollBar',
                'ScrollView',
                'Slider',
                'Sprite',
                'Text',
                'ToolTip',
                'UISelectable',
                'View3D',
                'Window',
              ],
            },
          ),
        ),
        Parent: UIElementInstance.wrap(
          checkSdkReturn(
            data.GetPtr('Parent'),
            'ElementAddedEventData:GetPtr .emmylua/Events.d.lua:895 #1',
            {
              kind: 'UIElement',
              classes: [
                'UIElement',
                'BorderImage',
                'Button',
                'CheckBox',
                'Cursor',
                'DropDownList',
                'LineEdit',
                'HierarchyContainer',
                'ListView',
                'Menu',
                'ProgressBar',
                'ScrollBar',
                'ScrollView',
                'Slider',
                'Sprite',
                'Text',
                'ToolTip',
                'UISelectable',
                'View3D',
                'Window',
              ],
            },
          ),
        ),
        Element: UIElementInstance.wrap(
          checkSdkReturn(
            data.GetPtr('Element'),
            'ElementAddedEventData:GetPtr .emmylua/Events.d.lua:896 #1',
            {
              kind: 'UIElement',
              classes: [
                'UIElement',
                'BorderImage',
                'Button',
                'CheckBox',
                'Cursor',
                'DropDownList',
                'LineEdit',
                'HierarchyContainer',
                'ListView',
                'Menu',
                'ProgressBar',
                'ScrollBar',
                'ScrollView',
                'Slider',
                'Sprite',
                'Text',
                'ToolTip',
                'UISelectable',
                'View3D',
                'Window',
              ],
            },
          ),
        ),
      })
    }
    if (sender === undefined) Raw.SubscribeToEvent('ElementAdded', receive)
    else Raw.SubscribeToEvent(sender, 'ElementAdded', receive)
  },
  ElementRemoved: (callback, sender) => {
    const receive = function (this: void, _type: unknown, data: Raw.ElementRemovedEventData) {
      if (callback.kind === 'fields') {
        callback.receive('ElementRemoved', {
          Root: {
            GetPtr: () => eventPointer(data.Root, 'UIElement'),
          },
          Parent: {
            GetPtr: () => eventPointer(data.Parent, 'UIElement'),
          },
          Element: {
            GetPtr: () => eventPointer(data.Element, 'UIElement'),
          },
        })
        return
      }
      callback.receive('ElementRemoved', {
        Root: UIElementInstance.wrap(
          checkSdkReturn(
            data.GetPtr('Root'),
            'ElementRemovedEventData:GetPtr .emmylua/Events.d.lua:903 #1',
            {
              kind: 'UIElement',
              classes: [
                'UIElement',
                'BorderImage',
                'Button',
                'CheckBox',
                'Cursor',
                'DropDownList',
                'LineEdit',
                'HierarchyContainer',
                'ListView',
                'Menu',
                'ProgressBar',
                'ScrollBar',
                'ScrollView',
                'Slider',
                'Sprite',
                'Text',
                'ToolTip',
                'UISelectable',
                'View3D',
                'Window',
              ],
            },
          ),
        ),
        Parent: UIElementInstance.wrap(
          checkSdkReturn(
            data.GetPtr('Parent'),
            'ElementRemovedEventData:GetPtr .emmylua/Events.d.lua:904 #1',
            {
              kind: 'UIElement',
              classes: [
                'UIElement',
                'BorderImage',
                'Button',
                'CheckBox',
                'Cursor',
                'DropDownList',
                'LineEdit',
                'HierarchyContainer',
                'ListView',
                'Menu',
                'ProgressBar',
                'ScrollBar',
                'ScrollView',
                'Slider',
                'Sprite',
                'Text',
                'ToolTip',
                'UISelectable',
                'View3D',
                'Window',
              ],
            },
          ),
        ),
        Element: UIElementInstance.wrap(
          checkSdkReturn(
            data.GetPtr('Element'),
            'ElementRemovedEventData:GetPtr .emmylua/Events.d.lua:905 #1',
            {
              kind: 'UIElement',
              classes: [
                'UIElement',
                'BorderImage',
                'Button',
                'CheckBox',
                'Cursor',
                'DropDownList',
                'LineEdit',
                'HierarchyContainer',
                'ListView',
                'Menu',
                'ProgressBar',
                'ScrollBar',
                'ScrollView',
                'Slider',
                'Sprite',
                'Text',
                'ToolTip',
                'UISelectable',
                'View3D',
                'Window',
              ],
            },
          ),
        ),
      })
    }
    if (sender === undefined) Raw.SubscribeToEvent('ElementRemoved', receive)
    else Raw.SubscribeToEvent(sender, 'ElementRemoved', receive)
  },
  EndAllViewsRender: (callback, sender) => {
    const receive = function (this: void) {
      callback.receive('EndAllViewsRender')
    }
    if (sender === undefined) Raw.SubscribeToEvent('EndAllViewsRender', receive)
    else Raw.SubscribeToEvent(sender, 'EndAllViewsRender', receive)
  },
  EndFrame: (callback, sender) => {
    const receive = function (this: void) {
      callback.receive('EndFrame')
    }
    if (sender === undefined) Raw.SubscribeToEvent('EndFrame', receive)
    else Raw.SubscribeToEvent(sender, 'EndFrame', receive)
  },
  EndRendering: (callback, sender) => {
    const receive = function (this: void) {
      callback.receive('EndRendering')
    }
    if (sender === undefined) Raw.SubscribeToEvent('EndRendering', receive)
    else Raw.SubscribeToEvent(sender, 'EndRendering', receive)
  },
  EndViewRender: (callback, sender) => {
    const receive = function (this: void, _type: unknown, data: Raw.EndViewRenderEventData) {
      if (callback.kind === 'fields') {
        callback.receive('EndViewRender', {
          View: ViewInstance.wrap(
            checkSdkReturn(
              readViewPointer(VariantWithPtr.readVoidPointer(data.View, 'View')),
              'EndViewRenderEventData:GetPtr .emmylua/Events.d.lua:923 #1',
              { kind: 'View', classes: ['View'] },
            ),
          ),
          Texture: {
            GetPtr: () => eventPointer(data.Texture, 'Texture'),
          },
          Surface: RenderSurfaceInstance.wrap(
            checkSdkReturn(
              readRenderSurfacePointer(
                VariantWithPtr.readVoidPointer(data.Surface, 'RenderSurface'),
              ),
              'EndViewRenderEventData:GetPtr .emmylua/Events.d.lua:925 #1',
              { kind: 'RenderSurface', classes: ['RenderSurface'] },
            ),
          ),
          Scene: {
            GetPtr: () => eventPointer(data.Scene, 'Scene'),
          },
          Camera: {
            GetPtr: () => eventPointer(data.Camera, 'Camera'),
          },
        })
        return
      }
      callback.receive('EndViewRender', {
        View: ViewInstance.wrap(
          checkSdkReturn(
            data.GetPtr('View'),
            'EndViewRenderEventData:GetPtr .emmylua/Events.d.lua:923 #1',
            { kind: 'View', classes: ['View'] },
          ),
        ),
        Texture: TextureInstance.wrap(
          checkSdkReturn(
            data.GetPtr('Texture'),
            'EndViewRenderEventData:GetPtr .emmylua/Events.d.lua:924 #1',
            {
              kind: 'Texture',
              classes: [
                'Texture',
                'Texture2D',
                'Texture2DArray',
                'Texture3D',
                'TextureCube',
                'VideoTexture',
              ],
            },
          ),
        ),
        Surface: RenderSurfaceInstance.wrap(
          checkSdkReturn(
            data.GetPtr('Surface'),
            'EndViewRenderEventData:GetPtr .emmylua/Events.d.lua:925 #1',
            { kind: 'RenderSurface', classes: ['RenderSurface'] },
          ),
        ),
        Scene: SceneInstance.wrap(
          checkSdkReturn(
            data.GetPtr('Scene'),
            'EndViewRenderEventData:GetPtr .emmylua/Events.d.lua:926 #1',
            { kind: 'Scene', classes: ['Scene'] },
          ),
        ),
        Camera: CameraInstance.wrap(
          checkSdkReturn(
            data.GetPtr('Camera'),
            'EndViewRenderEventData:GetPtr .emmylua/Events.d.lua:927 #1',
            { kind: 'Camera', classes: ['Camera'] },
          ),
        ),
      })
    }
    if (sender === undefined) Raw.SubscribeToEvent('EndViewRender', receive)
    else Raw.SubscribeToEvent(sender, 'EndViewRender', receive)
  },
  EndViewUpdate: (callback, sender) => {
    const receive = function (this: void, _type: unknown, data: Raw.EndViewUpdateEventData) {
      if (callback.kind === 'fields') {
        callback.receive('EndViewUpdate', {
          View: ViewInstance.wrap(
            checkSdkReturn(
              readViewPointer(VariantWithPtr.readVoidPointer(data.View, 'View')),
              'EndViewUpdateEventData:GetPtr .emmylua/Events.d.lua:936 #1',
              { kind: 'View', classes: ['View'] },
            ),
          ),
          Texture: {
            GetPtr: () => eventPointer(data.Texture, 'Texture'),
          },
          Surface: RenderSurfaceInstance.wrap(
            checkSdkReturn(
              readRenderSurfacePointer(
                VariantWithPtr.readVoidPointer(data.Surface, 'RenderSurface'),
              ),
              'EndViewUpdateEventData:GetPtr .emmylua/Events.d.lua:938 #1',
              { kind: 'RenderSurface', classes: ['RenderSurface'] },
            ),
          ),
          Scene: {
            GetPtr: () => eventPointer(data.Scene, 'Scene'),
          },
          Camera: {
            GetPtr: () => eventPointer(data.Camera, 'Camera'),
          },
        })
        return
      }
      callback.receive('EndViewUpdate', {
        View: ViewInstance.wrap(
          checkSdkReturn(
            data.GetPtr('View'),
            'EndViewUpdateEventData:GetPtr .emmylua/Events.d.lua:936 #1',
            { kind: 'View', classes: ['View'] },
          ),
        ),
        Texture: TextureInstance.wrap(
          checkSdkReturn(
            data.GetPtr('Texture'),
            'EndViewUpdateEventData:GetPtr .emmylua/Events.d.lua:937 #1',
            {
              kind: 'Texture',
              classes: [
                'Texture',
                'Texture2D',
                'Texture2DArray',
                'Texture3D',
                'TextureCube',
                'VideoTexture',
              ],
            },
          ),
        ),
        Surface: RenderSurfaceInstance.wrap(
          checkSdkReturn(
            data.GetPtr('Surface'),
            'EndViewUpdateEventData:GetPtr .emmylua/Events.d.lua:938 #1',
            { kind: 'RenderSurface', classes: ['RenderSurface'] },
          ),
        ),
        Scene: SceneInstance.wrap(
          checkSdkReturn(
            data.GetPtr('Scene'),
            'EndViewUpdateEventData:GetPtr .emmylua/Events.d.lua:939 #1',
            { kind: 'Scene', classes: ['Scene'] },
          ),
        ),
        Camera: CameraInstance.wrap(
          checkSdkReturn(
            data.GetPtr('Camera'),
            'EndViewUpdateEventData:GetPtr .emmylua/Events.d.lua:940 #1',
            { kind: 'Camera', classes: ['Camera'] },
          ),
        ),
      })
    }
    if (sender === undefined) Raw.SubscribeToEvent('EndViewUpdate', receive)
    else Raw.SubscribeToEvent(sender, 'EndViewUpdate', receive)
  },
  ExitRequested: (callback, sender) => {
    const receive = function (this: void) {
      callback.receive('ExitRequested')
    }
    if (sender === undefined) Raw.SubscribeToEvent('ExitRequested', receive)
    else Raw.SubscribeToEvent(sender, 'ExitRequested', receive)
  },
  FileChanged: (callback, sender) => {
    const receive = function (this: void, _type: unknown, data: Raw.FileChangedEventData) {
      if (callback.kind === 'fields') {
        callback.receive('FileChanged', {
          FileName: VariantWithString.wrap(data.FileName),
          ResourceName: VariantWithString.wrap(data.ResourceName),
        })
        return
      }
      callback.receive('FileChanged', {
        FileName: checkSdkReturn(
          data.GetString('FileName'),
          'FileChangedEventData:GetString .emmylua/Events.d.lua:949 #1',
          { kind: 'string' },
        ),
        ResourceName: checkSdkReturn(
          data.GetString('ResourceName'),
          'FileChangedEventData:GetString .emmylua/Events.d.lua:950 #1',
          { kind: 'string' },
        ),
      })
    }
    if (sender === undefined) Raw.SubscribeToEvent('FileChanged', receive)
    else Raw.SubscribeToEvent(sender, 'FileChanged', receive)
  },
  FileSelected: (callback, sender) => {
    const receive = function (this: void, _type: unknown, data: Raw.FileSelectedEventData) {
      if (callback.kind === 'fields') {
        callback.receive('FileSelected', {
          FileName: VariantWithString.wrap(data.FileName),
          Filter: VariantWithString.wrap(data.Filter),
          OK: VariantWithBool.wrap(data.OK),
        })
        return
      }
      callback.receive('FileSelected', {
        FileName: checkSdkReturn(
          data.GetString('FileName'),
          'FileSelectedEventData:GetString .emmylua/Events.d.lua:958 #1',
          { kind: 'string' },
        ),
        Filter: checkSdkReturn(
          data.GetString('Filter'),
          'FileSelectedEventData:GetString .emmylua/Events.d.lua:959 #1',
          { kind: 'string' },
        ),
        OK: checkSdkReturn(
          data.GetBool('OK'),
          'FileSelectedEventData:GetBool .emmylua/Events.d.lua:957 #1',
          { kind: 'boolean' },
        ),
      })
    }
    if (sender === undefined) Raw.SubscribeToEvent('FileSelected', receive)
    else Raw.SubscribeToEvent(sender, 'FileSelected', receive)
  },
  FinishResources: (callback, sender) => {
    const receive = function (this: void) {
      callback.receive('FinishResources')
    }
    if (sender === undefined) Raw.SubscribeToEvent('FinishResources', receive)
    else Raw.SubscribeToEvent(sender, 'FinishResources', receive)
  },
  FocusChanged: (callback, sender) => {
    const receive = function (this: void, _type: unknown, data: Raw.FocusChangedEventData) {
      if (callback.kind === 'fields') {
        callback.receive('FocusChanged', {
          Element: {
            GetPtr: () => eventPointer(data.Element, 'UIElement'),
          },
          ClickedElement: {
            GetPtr: () => eventPointer(data.ClickedElement, 'UIElement'),
          },
        })
        return
      }
      callback.receive('FocusChanged', {
        Element: UIElementInstance.wrap(
          checkSdkReturn(
            data.GetPtr('Element'),
            'FocusChangedEventData:GetPtr .emmylua/Events.d.lua:968 #1',
            {
              kind: 'UIElement',
              classes: [
                'UIElement',
                'BorderImage',
                'Button',
                'CheckBox',
                'Cursor',
                'DropDownList',
                'LineEdit',
                'HierarchyContainer',
                'ListView',
                'Menu',
                'ProgressBar',
                'ScrollBar',
                'ScrollView',
                'Slider',
                'Sprite',
                'Text',
                'ToolTip',
                'UISelectable',
                'View3D',
                'Window',
              ],
            },
          ),
        ),
        ClickedElement: UIElementInstance.wrap(
          checkSdkReturn(
            data.GetPtr('ClickedElement'),
            'FocusChangedEventData:GetPtr .emmylua/Events.d.lua:969 #1',
            {
              kind: 'UIElement',
              classes: [
                'UIElement',
                'BorderImage',
                'Button',
                'CheckBox',
                'Cursor',
                'DropDownList',
                'LineEdit',
                'HierarchyContainer',
                'ListView',
                'Menu',
                'ProgressBar',
                'ScrollBar',
                'ScrollView',
                'Slider',
                'Sprite',
                'Text',
                'ToolTip',
                'UISelectable',
                'View3D',
                'Window',
              ],
            },
          ),
        ),
      })
    }
    if (sender === undefined) Raw.SubscribeToEvent('FocusChanged', receive)
    else Raw.SubscribeToEvent(sender, 'FocusChanged', receive)
  },
  Focused: (callback, sender) => {
    const receive = function (this: void, _type: unknown, data: Raw.FocusedEventData) {
      if (callback.kind === 'fields') {
        callback.receive('Focused', {
          Element: {
            GetPtr: () => eventPointer(data.Element, 'UIElement'),
          },
          ByKey: VariantWithBool.wrap(data.ByKey),
        })
        return
      }
      callback.receive('Focused', {
        Element: UIElementInstance.wrap(
          checkSdkReturn(
            data.GetPtr('Element'),
            'FocusedEventData:GetPtr .emmylua/Events.d.lua:976 #1',
            {
              kind: 'UIElement',
              classes: [
                'UIElement',
                'BorderImage',
                'Button',
                'CheckBox',
                'Cursor',
                'DropDownList',
                'LineEdit',
                'HierarchyContainer',
                'ListView',
                'Menu',
                'ProgressBar',
                'ScrollBar',
                'ScrollView',
                'Slider',
                'Sprite',
                'Text',
                'ToolTip',
                'UISelectable',
                'View3D',
                'Window',
              ],
            },
          ),
        ),
        ByKey: checkSdkReturn(
          data.GetBool('ByKey'),
          'FocusedEventData:GetBool .emmylua/Events.d.lua:975 #1',
          { kind: 'boolean' },
        ),
      })
    }
    if (sender === undefined) Raw.SubscribeToEvent('Focused', receive)
    else Raw.SubscribeToEvent(sender, 'Focused', receive)
  },
  FrameIdle: (callback, sender) => {
    const receive = function (this: void, _type: unknown, data: Raw.FrameIdleEventData) {
      if (callback.kind === 'fields') {
        callback.receive('FrameIdle', { Budget: VariantWithInt64.wrap(data.Budget) })
        return
      }
      callback.receive('FrameIdle', {
        Budget: checkSdkReturn(
          data.GetInt64('Budget'),
          'FrameIdleEventData:GetInt64 .emmylua/Events.d.lua:981 #1',
          { kind: 'integer' },
        ),
      })
    }
    if (sender === undefined) Raw.SubscribeToEvent('FrameIdle', receive)
    else Raw.SubscribeToEvent(sender, 'FrameIdle', receive)
  },
  GPUHandleChanged: (callback, sender) => {
    const receive = function (this: void) {
      callback.receive('GPUHandleChanged')
    }
    if (sender === undefined) Raw.SubscribeToEvent('GPUHandleChanged', receive)
    else Raw.SubscribeToEvent(sender, 'GPUHandleChanged', receive)
  },
  GameSessionStarted: (callback, sender) => {
    const receive = function (this: void, _type: unknown, data: Raw.GameSessionStartedEventData) {
      if (callback.kind === 'fields') {
        callback.receive('GameSessionStarted', {
          IsReconnect: VariantWithBool.wrap(data.IsReconnect),
          SessionId: VariantWithString.wrap(data.SessionId),
        })
        return
      }
      callback.receive('GameSessionStarted', {
        IsReconnect: checkSdkReturn(
          data.GetBool('IsReconnect'),
          'GameSessionStartedEventData:GetBool .emmylua/Events.d.lua:990 #1',
          { kind: 'boolean' },
        ),
        SessionId: checkSdkReturn(
          data.GetString('SessionId'),
          'GameSessionStartedEventData:GetString .emmylua/Events.d.lua:991 #1',
          { kind: 'string' },
        ),
      })
    }
    if (sender === undefined) Raw.SubscribeToEvent('GameSessionStarted', receive)
    else Raw.SubscribeToEvent(sender, 'GameSessionStarted', receive)
  },
  GestureInput: (callback, sender) => {
    const receive = function (this: void, _type: unknown, data: Raw.GestureInputEventData) {
      if (callback.kind === 'fields') {
        callback.receive('GestureInput', {
          GestureID: VariantWithInt.wrap(data.GestureID),
          CenterX: VariantWithInt.wrap(data.CenterX),
          CenterY: VariantWithInt.wrap(data.CenterY),
          NumFingers: VariantWithInt.wrap(data.NumFingers),
          Error: VariantWithFloat.wrap(data.Error),
        })
        return
      }
      callback.receive('GestureInput', {
        GestureID: checkSdkReturn(
          data.GetInt('GestureID'),
          'GestureInputEventData:GetInt .emmylua/Events.d.lua:1001 #1',
          { kind: 'integer' },
        ),
        CenterX: checkSdkReturn(
          data.GetInt('CenterX'),
          'GestureInputEventData:GetInt .emmylua/Events.d.lua:1002 #1',
          { kind: 'integer' },
        ),
        CenterY: checkSdkReturn(
          data.GetInt('CenterY'),
          'GestureInputEventData:GetInt .emmylua/Events.d.lua:1003 #1',
          { kind: 'integer' },
        ),
        NumFingers: checkSdkReturn(
          data.GetInt('NumFingers'),
          'GestureInputEventData:GetInt .emmylua/Events.d.lua:1004 #1',
          { kind: 'integer' },
        ),
        Error: checkSdkReturn(
          data.GetFloat('Error'),
          'GestureInputEventData:GetFloat .emmylua/Events.d.lua:1000 #1',
          { kind: 'number' },
        ),
      })
    }
    if (sender === undefined) Raw.SubscribeToEvent('GestureInput', receive)
    else Raw.SubscribeToEvent(sender, 'GestureInput', receive)
  },
  GestureRecorded: (callback, sender) => {
    const receive = function (this: void, _type: unknown, data: Raw.GestureRecordedEventData) {
      if (callback.kind === 'fields') {
        callback.receive('GestureRecorded', { GestureID: VariantWithInt.wrap(data.GestureID) })
        return
      }
      callback.receive('GestureRecorded', {
        GestureID: checkSdkReturn(
          data.GetInt('GestureID'),
          'GestureRecordedEventData:GetInt .emmylua/Events.d.lua:1009 #1',
          { kind: 'integer' },
        ),
      })
    }
    if (sender === undefined) Raw.SubscribeToEvent('GestureRecorded', receive)
    else Raw.SubscribeToEvent(sender, 'GestureRecorded', receive)
  },
  HoverBegin: (callback, sender) => {
    const receive = function (this: void, _type: unknown, data: Raw.HoverBeginEventData) {
      if (callback.kind === 'fields') {
        callback.receive('HoverBegin', {
          Element: {
            GetPtr: () => eventPointer(data.Element, 'UIElement'),
          },
          X: VariantWithInt.wrap(data.X),
          Y: VariantWithInt.wrap(data.Y),
          ElementX: VariantWithInt.wrap(data.ElementX),
          ElementY: VariantWithInt.wrap(data.ElementY),
        })
        return
      }
      callback.receive('HoverBegin', {
        Element: UIElementInstance.wrap(
          checkSdkReturn(
            data.GetPtr('Element'),
            'HoverBeginEventData:GetPtr .emmylua/Events.d.lua:1022 #1',
            {
              kind: 'UIElement',
              classes: [
                'UIElement',
                'BorderImage',
                'Button',
                'CheckBox',
                'Cursor',
                'DropDownList',
                'LineEdit',
                'HierarchyContainer',
                'ListView',
                'Menu',
                'ProgressBar',
                'ScrollBar',
                'ScrollView',
                'Slider',
                'Sprite',
                'Text',
                'ToolTip',
                'UISelectable',
                'View3D',
                'Window',
              ],
            },
          ),
        ),
        X: checkSdkReturn(
          data.GetInt('X'),
          'HoverBeginEventData:GetInt .emmylua/Events.d.lua:1018 #1',
          { kind: 'integer' },
        ),
        Y: checkSdkReturn(
          data.GetInt('Y'),
          'HoverBeginEventData:GetInt .emmylua/Events.d.lua:1019 #1',
          { kind: 'integer' },
        ),
        ElementX: checkSdkReturn(
          data.GetInt('ElementX'),
          'HoverBeginEventData:GetInt .emmylua/Events.d.lua:1020 #1',
          { kind: 'integer' },
        ),
        ElementY: checkSdkReturn(
          data.GetInt('ElementY'),
          'HoverBeginEventData:GetInt .emmylua/Events.d.lua:1021 #1',
          { kind: 'integer' },
        ),
      })
    }
    if (sender === undefined) Raw.SubscribeToEvent('HoverBegin', receive)
    else Raw.SubscribeToEvent(sender, 'HoverBegin', receive)
  },
  HoverEnd: (callback, sender) => {
    const receive = function (this: void, _type: unknown, data: Raw.HoverEndEventData) {
      if (callback.kind === 'fields') {
        callback.receive('HoverEnd', {
          Element: {
            GetPtr: () => eventPointer(data.Element, 'UIElement'),
          },
        })
        return
      }
      callback.receive('HoverEnd', {
        Element: UIElementInstance.wrap(
          checkSdkReturn(
            data.GetPtr('Element'),
            'HoverEndEventData:GetPtr .emmylua/Events.d.lua:1027 #1',
            {
              kind: 'UIElement',
              classes: [
                'UIElement',
                'BorderImage',
                'Button',
                'CheckBox',
                'Cursor',
                'DropDownList',
                'LineEdit',
                'HierarchyContainer',
                'ListView',
                'Menu',
                'ProgressBar',
                'ScrollBar',
                'ScrollView',
                'Slider',
                'Sprite',
                'Text',
                'ToolTip',
                'UISelectable',
                'View3D',
                'Window',
              ],
            },
          ),
        ),
      })
    }
    if (sender === undefined) Raw.SubscribeToEvent('HoverEnd', receive)
    else Raw.SubscribeToEvent(sender, 'HoverEnd', receive)
  },
  IKEffectorTargetChanged: (callback, sender) => {
    const receive = function (
      this: void,
      _type: unknown,
      data: Raw.IKEffectorTargetChangedEventData,
    ) {
      if (callback.kind === 'fields') {
        callback.receive('IKEffectorTargetChanged', {
          EffectorNode: {
            GetPtr: () => eventPointer(data.EffectorNode, 'Node'),
          },
          TargetNode: {
            GetPtr: () => eventPointer(data.TargetNode, 'Node'),
          },
        })
        return
      }
      callback.receive('IKEffectorTargetChanged', {
        EffectorNode: NodeInstance.wrap(
          checkSdkReturn(
            data.GetPtr('EffectorNode'),
            'IKEffectorTargetChangedEventData:GetPtr .emmylua/Events.d.lua:1033 #1',
            { kind: 'Node', classes: ['Node', 'Scene'] },
          ),
        ),
        TargetNode: NodeInstance.wrap(
          checkSdkReturn(
            data.GetPtr('TargetNode'),
            'IKEffectorTargetChangedEventData:GetPtr .emmylua/Events.d.lua:1034 #1',
            { kind: 'Node', classes: ['Node', 'Scene'] },
          ),
        ),
      })
    }
    if (sender === undefined) Raw.SubscribeToEvent('IKEffectorTargetChanged', receive)
    else Raw.SubscribeToEvent(sender, 'IKEffectorTargetChanged', receive)
  },
  InputBegin: (callback, sender) => {
    const receive = function (this: void) {
      callback.receive('InputBegin')
    }
    if (sender === undefined) Raw.SubscribeToEvent('InputBegin', receive)
    else Raw.SubscribeToEvent(sender, 'InputBegin', receive)
  },
  InputEnd: (callback, sender) => {
    const receive = function (this: void) {
      callback.receive('InputEnd')
    }
    if (sender === undefined) Raw.SubscribeToEvent('InputEnd', receive)
    else Raw.SubscribeToEvent(sender, 'InputEnd', receive)
  },
  InputFocus: (callback, sender) => {
    const receive = function (this: void, _type: unknown, data: Raw.InputFocusEventData) {
      if (callback.kind === 'fields') {
        callback.receive('InputFocus', {
          Focus: VariantWithBool.wrap(data.Focus),
          Minimized: VariantWithBool.wrap(data.Minimized),
        })
        return
      }
      callback.receive('InputFocus', {
        Focus: checkSdkReturn(
          data.GetBool('Focus'),
          'InputFocusEventData:GetBool .emmylua/Events.d.lua:1046 #1',
          { kind: 'boolean' },
        ),
        Minimized: checkSdkReturn(
          data.GetBool('Minimized'),
          'InputFocusEventData:GetBool .emmylua/Events.d.lua:1047 #1',
          { kind: 'boolean' },
        ),
      })
    }
    if (sender === undefined) Raw.SubscribeToEvent('InputFocus', receive)
    else Raw.SubscribeToEvent(sender, 'InputFocus', receive)
  },
  InputReset: (callback, sender) => {
    const receive = function (this: void) {
      callback.receive('InputReset')
    }
    if (sender === undefined) Raw.SubscribeToEvent('InputReset', receive)
    else Raw.SubscribeToEvent(sender, 'InputReset', receive)
  },
  InterceptNetworkUpdate: (callback, sender) => {
    const receive = function (
      this: void,
      _type: unknown,
      data: Raw.InterceptNetworkUpdateEventData,
    ) {
      if (callback.kind === 'fields') {
        callback.receive('InterceptNetworkUpdate', {
          Serializable: {
            GetPtr: () => eventPointer(data.Serializable, 'Serializable'),
          },
          TimeStamp: VariantWithInt.wrap(data.TimeStamp),
          Index: VariantWithInt.wrap(data.Index),
          Name: VariantWithString.wrap(data.Name),
          Value: VariantInstance.wrap(data.Value),
        })
        return
      }
      callback.receive('InterceptNetworkUpdate', {
        Serializable: SerializableInstance.wrap(
          checkSdkReturn(
            data.GetPtr('Serializable'),
            'InterceptNetworkUpdateEventData:GetPtr .emmylua/Events.d.lua:1061 #1',
            {
              kind: 'Serializable',
              classes: [
                'Serializable',
                'AimOffset',
                'Animatable',
                'AnimatedModel',
                'AnimatedSprite2D',
                'AnimationController',
                'AnimationStateMachine',
                'BillboardSet',
                'BorderImage',
                'Button',
                'Camera',
                'CascadeParticleSystemInstance',
                'CharacterComponent',
                'CheckBox',
                'CollisionBox2D',
                'CollisionChain2D',
                'CollisionCircle2D',
                'CollisionEdge2D',
                'CollisionPolygon2D',
                'CollisionShape',
                'CollisionShape2D',
                'Component',
                'Constraint',
                'Constraint2D',
                'ConstraintDistance2D',
                'ConstraintFriction2D',
                'ConstraintGear2D',
                'ConstraintMotor2D',
                'ConstraintMouse2D',
                'ConstraintPrismatic2D',
                'ConstraintPulley2D',
                'ConstraintRevolute2D',
                'ConstraintRope2D',
                'ConstraintWeld2D',
                'ConstraintWheel2D',
                'CrowdAgent',
                'CrowdManager',
                'Cursor',
                'CustomGeometry',
                'DebugRenderer',
                'DecalSet',
                'DepthOfField',
                'Drawable',
                'Drawable2D',
                'DropDownList',
                'DynamicNavigationMesh',
                'GrassField',
                'IKConstraint',
                'IKEffector',
                'IKSolver',
                'KawaiiPhysics',
                'KinematicCharacterController',
                'Light',
                'LineEdit',
                'HierarchyContainer',
                'ListView',
                'LocalFogVolume',
                'LuaScriptInstance',
                'Menu',
                'NavArea',
                'Navigable',
                'NavigationMesh',
                'NetworkPriority',
                'Node',
                'Obstacle',
                'Octree',
                'OffMeshConnection',
                'Paintable',
                'ParticleEmitter',
                'ParticleEmitter2D',
                'PhysicsWorld',
                'PhysicsWorld2D',
                'PrefabReference',
                'ProceduralSky',
                'ProgressBar',
                'RaycastVehicle',
                'Renderer2D',
                'RibbonTrail',
                'RigidBody',
                'RigidBody2D',
                'Scene',
                'ScrollBar',
                'ScrollView',
                'SkinTextureBuffer',
                'SkyAtmosphere',
                'SkyLightCapture',
                'Skybox',
                'Slider',
                'SoundListener',
                'SoundSource',
                'SoundSource3D',
                'SplinePath',
                'Sprite',
                'StaticModel',
                'StaticModelGroup',
                'MergedStaticModel',
                'StaticModelMerger',
                'StaticSprite2D',
                'StretchableSprite2D',
                'Terrain',
                'TerrainPatch',
                'Text',
                'Text3D',
                'TileMap2D',
                'TileMapLayer2D',
                'ToolTip',
                'UIComponent',
                'UIElement',
                'UISelectable',
                'View3D',
                'VolumetricCloud',
                'VoxelAssembly',
                'VoxelCharacterController',
                'VoxelConstraint',
                'VoxelPhysicsWorld',
                'VoxelRollingContact',
                'VoxelVehicle',
                'VoxelVolume',
                'WaterSurface',
                'PlaneWaterSurface',
                'GerstnerWaterSurface',
                'FFTWaterSurface',
                'WaterBody',
                'WaterWorld',
                'Window',
                'WorldPartitionComponent',
                'WorldPartitionCell',
                'Zone',
                'LogicComponent',
              ],
            },
          ),
        ),
        TimeStamp: checkSdkReturn(
          data.GetInt('TimeStamp'),
          'InterceptNetworkUpdateEventData:GetInt .emmylua/Events.d.lua:1059 #1',
          { kind: 'integer' },
        ),
        Index: checkSdkReturn(
          data.GetInt('Index'),
          'InterceptNetworkUpdateEventData:GetInt .emmylua/Events.d.lua:1060 #1',
          { kind: 'integer' },
        ),
        Name: checkSdkReturn(
          data.GetString('Name'),
          'InterceptNetworkUpdateEventData:GetString .emmylua/Events.d.lua:1062 #1',
          { kind: 'string' },
        ),
        Value: VariantInstance.wrap(data.Value),
      })
    }
    if (sender === undefined) Raw.SubscribeToEvent('InterceptNetworkUpdate', receive)
    else Raw.SubscribeToEvent(sender, 'InterceptNetworkUpdate', receive)
  },
  ItemClicked: (callback, sender) => {
    const receive = function (this: void, _type: unknown, data: Raw.ItemClickedEventData) {
      if (callback.kind === 'fields') {
        callback.receive('ItemClicked', {
          Element: {
            GetPtr: () => eventPointer(data.Element, 'UIElement'),
          },
          Item: {
            GetPtr: () => eventPointer(data.Item, 'UIElement'),
          },
          Selection: VariantWithInt.wrap(data.Selection),
          Button: VariantWithInt.wrap(data.Button),
          Buttons: VariantWithInt.wrap(data.Buttons),
          Qualifiers: VariantWithInt.wrap(data.Qualifiers),
        })
        return
      }
      callback.receive('ItemClicked', {
        Element: UIElementInstance.wrap(
          checkSdkReturn(
            data.GetPtr('Element'),
            'ItemClickedEventData:GetPtr .emmylua/Events.d.lua:1076 #1',
            {
              kind: 'UIElement',
              classes: [
                'UIElement',
                'BorderImage',
                'Button',
                'CheckBox',
                'Cursor',
                'DropDownList',
                'LineEdit',
                'HierarchyContainer',
                'ListView',
                'Menu',
                'ProgressBar',
                'ScrollBar',
                'ScrollView',
                'Slider',
                'Sprite',
                'Text',
                'ToolTip',
                'UISelectable',
                'View3D',
                'Window',
              ],
            },
          ),
        ),
        Item: UIElementInstance.wrap(
          checkSdkReturn(
            data.GetPtr('Item'),
            'ItemClickedEventData:GetPtr .emmylua/Events.d.lua:1077 #1',
            {
              kind: 'UIElement',
              classes: [
                'UIElement',
                'BorderImage',
                'Button',
                'CheckBox',
                'Cursor',
                'DropDownList',
                'LineEdit',
                'HierarchyContainer',
                'ListView',
                'Menu',
                'ProgressBar',
                'ScrollBar',
                'ScrollView',
                'Slider',
                'Sprite',
                'Text',
                'ToolTip',
                'UISelectable',
                'View3D',
                'Window',
              ],
            },
          ),
        ),
        Selection: checkSdkReturn(
          data.GetInt('Selection'),
          'ItemClickedEventData:GetInt .emmylua/Events.d.lua:1072 #1',
          { kind: 'integer' },
        ),
        Button: checkSdkReturn(
          data.GetInt('Button'),
          'ItemClickedEventData:GetInt .emmylua/Events.d.lua:1073 #1',
          { kind: 'integer' },
        ),
        Buttons: checkSdkReturn(
          data.GetInt('Buttons'),
          'ItemClickedEventData:GetInt .emmylua/Events.d.lua:1074 #1',
          { kind: 'integer' },
        ),
        Qualifiers: checkSdkReturn(
          data.GetInt('Qualifiers'),
          'ItemClickedEventData:GetInt .emmylua/Events.d.lua:1075 #1',
          { kind: 'integer' },
        ),
      })
    }
    if (sender === undefined) Raw.SubscribeToEvent('ItemClicked', receive)
    else Raw.SubscribeToEvent(sender, 'ItemClicked', receive)
  },
  ItemDeselected: (callback, sender) => {
    const receive = function (this: void, _type: unknown, data: Raw.ItemDeselectedEventData) {
      if (callback.kind === 'fields') {
        callback.receive('ItemDeselected', {
          Element: {
            GetPtr: () => eventPointer(data.Element, 'UIElement'),
          },
          Selection: VariantWithInt.wrap(data.Selection),
        })
        return
      }
      callback.receive('ItemDeselected', {
        Element: UIElementInstance.wrap(
          checkSdkReturn(
            data.GetPtr('Element'),
            'ItemDeselectedEventData:GetPtr .emmylua/Events.d.lua:1084 #1',
            {
              kind: 'UIElement',
              classes: [
                'UIElement',
                'BorderImage',
                'Button',
                'CheckBox',
                'Cursor',
                'DropDownList',
                'LineEdit',
                'HierarchyContainer',
                'ListView',
                'Menu',
                'ProgressBar',
                'ScrollBar',
                'ScrollView',
                'Slider',
                'Sprite',
                'Text',
                'ToolTip',
                'UISelectable',
                'View3D',
                'Window',
              ],
            },
          ),
        ),
        Selection: checkSdkReturn(
          data.GetInt('Selection'),
          'ItemDeselectedEventData:GetInt .emmylua/Events.d.lua:1083 #1',
          { kind: 'integer' },
        ),
      })
    }
    if (sender === undefined) Raw.SubscribeToEvent('ItemDeselected', receive)
    else Raw.SubscribeToEvent(sender, 'ItemDeselected', receive)
  },
  ItemDoubleClicked: (callback, sender) => {
    const receive = function (this: void, _type: unknown, data: Raw.ItemDoubleClickedEventData) {
      if (callback.kind === 'fields') {
        callback.receive('ItemDoubleClicked', {
          Element: {
            GetPtr: () => eventPointer(data.Element, 'UIElement'),
          },
          Item: {
            GetPtr: () => eventPointer(data.Item, 'UIElement'),
          },
          Selection: VariantWithInt.wrap(data.Selection),
          Button: VariantWithInt.wrap(data.Button),
          Buttons: VariantWithInt.wrap(data.Buttons),
          Qualifiers: VariantWithInt.wrap(data.Qualifiers),
        })
        return
      }
      callback.receive('ItemDoubleClicked', {
        Element: UIElementInstance.wrap(
          checkSdkReturn(
            data.GetPtr('Element'),
            'ItemDoubleClickedEventData:GetPtr .emmylua/Events.d.lua:1098 #1',
            {
              kind: 'UIElement',
              classes: [
                'UIElement',
                'BorderImage',
                'Button',
                'CheckBox',
                'Cursor',
                'DropDownList',
                'LineEdit',
                'HierarchyContainer',
                'ListView',
                'Menu',
                'ProgressBar',
                'ScrollBar',
                'ScrollView',
                'Slider',
                'Sprite',
                'Text',
                'ToolTip',
                'UISelectable',
                'View3D',
                'Window',
              ],
            },
          ),
        ),
        Item: UIElementInstance.wrap(
          checkSdkReturn(
            data.GetPtr('Item'),
            'ItemDoubleClickedEventData:GetPtr .emmylua/Events.d.lua:1099 #1',
            {
              kind: 'UIElement',
              classes: [
                'UIElement',
                'BorderImage',
                'Button',
                'CheckBox',
                'Cursor',
                'DropDownList',
                'LineEdit',
                'HierarchyContainer',
                'ListView',
                'Menu',
                'ProgressBar',
                'ScrollBar',
                'ScrollView',
                'Slider',
                'Sprite',
                'Text',
                'ToolTip',
                'UISelectable',
                'View3D',
                'Window',
              ],
            },
          ),
        ),
        Selection: checkSdkReturn(
          data.GetInt('Selection'),
          'ItemDoubleClickedEventData:GetInt .emmylua/Events.d.lua:1094 #1',
          { kind: 'integer' },
        ),
        Button: checkSdkReturn(
          data.GetInt('Button'),
          'ItemDoubleClickedEventData:GetInt .emmylua/Events.d.lua:1095 #1',
          { kind: 'integer' },
        ),
        Buttons: checkSdkReturn(
          data.GetInt('Buttons'),
          'ItemDoubleClickedEventData:GetInt .emmylua/Events.d.lua:1096 #1',
          { kind: 'integer' },
        ),
        Qualifiers: checkSdkReturn(
          data.GetInt('Qualifiers'),
          'ItemDoubleClickedEventData:GetInt .emmylua/Events.d.lua:1097 #1',
          { kind: 'integer' },
        ),
      })
    }
    if (sender === undefined) Raw.SubscribeToEvent('ItemDoubleClicked', receive)
    else Raw.SubscribeToEvent(sender, 'ItemDoubleClicked', receive)
  },
  ItemSelected: (callback, sender) => {
    const receive = function (this: void, _type: unknown, data: Raw.ItemSelectedEventData) {
      if (callback.kind === 'fields') {
        callback.receive('ItemSelected', {
          Element: {
            GetPtr: () => eventPointer(data.Element, 'UIElement'),
          },
          Selection: VariantWithInt.wrap(data.Selection),
        })
        return
      }
      callback.receive('ItemSelected', {
        Element: UIElementInstance.wrap(
          checkSdkReturn(
            data.GetPtr('Element'),
            'ItemSelectedEventData:GetPtr .emmylua/Events.d.lua:1106 #1',
            {
              kind: 'UIElement',
              classes: [
                'UIElement',
                'BorderImage',
                'Button',
                'CheckBox',
                'Cursor',
                'DropDownList',
                'LineEdit',
                'HierarchyContainer',
                'ListView',
                'Menu',
                'ProgressBar',
                'ScrollBar',
                'ScrollView',
                'Slider',
                'Sprite',
                'Text',
                'ToolTip',
                'UISelectable',
                'View3D',
                'Window',
              ],
            },
          ),
        ),
        Selection: checkSdkReturn(
          data.GetInt('Selection'),
          'ItemSelectedEventData:GetInt .emmylua/Events.d.lua:1105 #1',
          { kind: 'integer' },
        ),
      })
    }
    if (sender === undefined) Raw.SubscribeToEvent('ItemSelected', receive)
    else Raw.SubscribeToEvent(sender, 'ItemSelected', receive)
  },
  JoystickAxisMove: (callback, sender) => {
    const receive = function (this: void, _type: unknown, data: Raw.JoystickAxisMoveEventData) {
      if (callback.kind === 'fields') {
        callback.receive('JoystickAxisMove', {
          JoystickID: VariantWithInt.wrap(data.JoystickID),
          Button: VariantWithInt.wrap(data.Button),
          Position: VariantWithFloat.wrap(data.Position),
        })
        return
      }
      callback.receive('JoystickAxisMove', {
        JoystickID: checkSdkReturn(
          data.GetInt('JoystickID'),
          'JoystickAxisMoveEventData:GetInt .emmylua/Events.d.lua:1114 #1',
          { kind: 'integer' },
        ),
        Button: checkSdkReturn(
          data.GetInt('Button'),
          'JoystickAxisMoveEventData:GetInt .emmylua/Events.d.lua:1115 #1',
          { kind: 'integer' },
        ),
        Position: checkSdkReturn(
          data.GetFloat('Position'),
          'JoystickAxisMoveEventData:GetFloat .emmylua/Events.d.lua:1113 #1',
          { kind: 'number' },
        ),
      })
    }
    if (sender === undefined) Raw.SubscribeToEvent('JoystickAxisMove', receive)
    else Raw.SubscribeToEvent(sender, 'JoystickAxisMove', receive)
  },
  JoystickButtonDown: (callback, sender) => {
    const receive = function (this: void, _type: unknown, data: Raw.JoystickButtonDownEventData) {
      if (callback.kind === 'fields') {
        callback.receive('JoystickButtonDown', {
          JoystickID: VariantWithInt.wrap(data.JoystickID),
          Button: VariantWithInt.wrap(data.Button),
        })
        return
      }
      callback.receive('JoystickButtonDown', {
        JoystickID: checkSdkReturn(
          data.GetInt('JoystickID'),
          'JoystickButtonDownEventData:GetInt .emmylua/Events.d.lua:1121 #1',
          { kind: 'integer' },
        ),
        Button: checkSdkReturn(
          data.GetInt('Button'),
          'JoystickButtonDownEventData:GetInt .emmylua/Events.d.lua:1122 #1',
          { kind: 'integer' },
        ),
      })
    }
    if (sender === undefined) Raw.SubscribeToEvent('JoystickButtonDown', receive)
    else Raw.SubscribeToEvent(sender, 'JoystickButtonDown', receive)
  },
  JoystickButtonUp: (callback, sender) => {
    const receive = function (this: void, _type: unknown, data: Raw.JoystickButtonUpEventData) {
      if (callback.kind === 'fields') {
        callback.receive('JoystickButtonUp', {
          JoystickID: VariantWithInt.wrap(data.JoystickID),
          Button: VariantWithInt.wrap(data.Button),
        })
        return
      }
      callback.receive('JoystickButtonUp', {
        JoystickID: checkSdkReturn(
          data.GetInt('JoystickID'),
          'JoystickButtonUpEventData:GetInt .emmylua/Events.d.lua:1128 #1',
          { kind: 'integer' },
        ),
        Button: checkSdkReturn(
          data.GetInt('Button'),
          'JoystickButtonUpEventData:GetInt .emmylua/Events.d.lua:1129 #1',
          { kind: 'integer' },
        ),
      })
    }
    if (sender === undefined) Raw.SubscribeToEvent('JoystickButtonUp', receive)
    else Raw.SubscribeToEvent(sender, 'JoystickButtonUp', receive)
  },
  JoystickConnected: (callback, sender) => {
    const receive = function (this: void, _type: unknown, data: Raw.JoystickConnectedEventData) {
      if (callback.kind === 'fields') {
        callback.receive('JoystickConnected', { JoystickID: VariantWithInt.wrap(data.JoystickID) })
        return
      }
      callback.receive('JoystickConnected', {
        JoystickID: checkSdkReturn(
          data.GetInt('JoystickID'),
          'JoystickConnectedEventData:GetInt .emmylua/Events.d.lua:1134 #1',
          { kind: 'integer' },
        ),
      })
    }
    if (sender === undefined) Raw.SubscribeToEvent('JoystickConnected', receive)
    else Raw.SubscribeToEvent(sender, 'JoystickConnected', receive)
  },
  JoystickDisconnected: (callback, sender) => {
    const receive = function (this: void, _type: unknown, data: Raw.JoystickDisconnectedEventData) {
      if (callback.kind === 'fields') {
        callback.receive('JoystickDisconnected', {
          JoystickID: VariantWithInt.wrap(data.JoystickID),
        })
        return
      }
      callback.receive('JoystickDisconnected', {
        JoystickID: checkSdkReturn(
          data.GetInt('JoystickID'),
          'JoystickDisconnectedEventData:GetInt .emmylua/Events.d.lua:1139 #1',
          { kind: 'integer' },
        ),
      })
    }
    if (sender === undefined) Raw.SubscribeToEvent('JoystickDisconnected', receive)
    else Raw.SubscribeToEvent(sender, 'JoystickDisconnected', receive)
  },
  JoystickHatMove: (callback, sender) => {
    const receive = function (this: void, _type: unknown, data: Raw.JoystickHatMoveEventData) {
      if (callback.kind === 'fields') {
        callback.receive('JoystickHatMove', {
          JoystickID: VariantWithInt.wrap(data.JoystickID),
          Button: VariantWithInt.wrap(data.Button),
          Position: VariantWithInt.wrap(data.Position),
        })
        return
      }
      callback.receive('JoystickHatMove', {
        JoystickID: checkSdkReturn(
          data.GetInt('JoystickID'),
          'JoystickHatMoveEventData:GetInt .emmylua/Events.d.lua:1146 #1',
          { kind: 'integer' },
        ),
        Button: checkSdkReturn(
          data.GetInt('Button'),
          'JoystickHatMoveEventData:GetInt .emmylua/Events.d.lua:1147 #1',
          { kind: 'integer' },
        ),
        Position: checkSdkReturn(
          data.GetInt('Position'),
          'JoystickHatMoveEventData:GetInt .emmylua/Events.d.lua:1148 #1',
          { kind: 'integer' },
        ),
      })
    }
    if (sender === undefined) Raw.SubscribeToEvent('JoystickHatMove', receive)
    else Raw.SubscribeToEvent(sender, 'JoystickHatMove', receive)
  },
  KeyDown: (callback, sender) => {
    const receive = function (this: void, _type: unknown, data: Raw.KeyDownEventData) {
      if (callback.kind === 'fields') {
        callback.receive('KeyDown', {
          Key: VariantWithInt.wrap(data.Key),
          Scancode: VariantWithInt.wrap(data.Scancode),
          Buttons: VariantWithInt.wrap(data.Buttons),
          Qualifiers: VariantWithInt.wrap(data.Qualifiers),
          Repeat: VariantWithBool.wrap(data.Repeat),
        })
        return
      }
      callback.receive('KeyDown', {
        Key: checkSdkReturn(
          data.GetInt('Key'),
          'KeyDownEventData:GetInt .emmylua/Events.d.lua:1158 #1',
          { kind: 'integer' },
        ),
        Scancode: checkSdkReturn(
          data.GetInt('Scancode'),
          'KeyDownEventData:GetInt .emmylua/Events.d.lua:1159 #1',
          { kind: 'integer' },
        ),
        Buttons: checkSdkReturn(
          data.GetInt('Buttons'),
          'KeyDownEventData:GetInt .emmylua/Events.d.lua:1160 #1',
          { kind: 'integer' },
        ),
        Qualifiers: checkSdkReturn(
          data.GetInt('Qualifiers'),
          'KeyDownEventData:GetInt .emmylua/Events.d.lua:1161 #1',
          { kind: 'integer' },
        ),
        Repeat: checkSdkReturn(
          data.GetBool('Repeat'),
          'KeyDownEventData:GetBool .emmylua/Events.d.lua:1157 #1',
          { kind: 'boolean' },
        ),
      })
    }
    if (sender === undefined) Raw.SubscribeToEvent('KeyDown', receive)
    else Raw.SubscribeToEvent(sender, 'KeyDown', receive)
  },
  KeyUp: (callback, sender) => {
    const receive = function (this: void, _type: unknown, data: Raw.KeyUpEventData) {
      if (callback.kind === 'fields') {
        callback.receive('KeyUp', {
          Key: VariantWithInt.wrap(data.Key),
          Scancode: VariantWithInt.wrap(data.Scancode),
          Buttons: VariantWithInt.wrap(data.Buttons),
          Qualifiers: VariantWithInt.wrap(data.Qualifiers),
        })
        return
      }
      callback.receive('KeyUp', {
        Key: checkSdkReturn(
          data.GetInt('Key'),
          'KeyUpEventData:GetInt .emmylua/Events.d.lua:1169 #1',
          { kind: 'integer' },
        ),
        Scancode: checkSdkReturn(
          data.GetInt('Scancode'),
          'KeyUpEventData:GetInt .emmylua/Events.d.lua:1170 #1',
          { kind: 'integer' },
        ),
        Buttons: checkSdkReturn(
          data.GetInt('Buttons'),
          'KeyUpEventData:GetInt .emmylua/Events.d.lua:1171 #1',
          { kind: 'integer' },
        ),
        Qualifiers: checkSdkReturn(
          data.GetInt('Qualifiers'),
          'KeyUpEventData:GetInt .emmylua/Events.d.lua:1172 #1',
          { kind: 'integer' },
        ),
      })
    }
    if (sender === undefined) Raw.SubscribeToEvent('KeyUp', receive)
    else Raw.SubscribeToEvent(sender, 'KeyUp', receive)
  },
  LayoutUpdated: (callback, sender) => {
    const receive = function (this: void, _type: unknown, data: Raw.LayoutUpdatedEventData) {
      if (callback.kind === 'fields') {
        callback.receive('LayoutUpdated', {
          Element: {
            GetPtr: () => eventPointer(data.Element, 'UIElement'),
          },
        })
        return
      }
      callback.receive('LayoutUpdated', {
        Element: UIElementInstance.wrap(
          checkSdkReturn(
            data.GetPtr('Element'),
            'LayoutUpdatedEventData:GetPtr .emmylua/Events.d.lua:1177 #1',
            {
              kind: 'UIElement',
              classes: [
                'UIElement',
                'BorderImage',
                'Button',
                'CheckBox',
                'Cursor',
                'DropDownList',
                'LineEdit',
                'HierarchyContainer',
                'ListView',
                'Menu',
                'ProgressBar',
                'ScrollBar',
                'ScrollView',
                'Slider',
                'Sprite',
                'Text',
                'ToolTip',
                'UISelectable',
                'View3D',
                'Window',
              ],
            },
          ),
        ),
      })
    }
    if (sender === undefined) Raw.SubscribeToEvent('LayoutUpdated', receive)
    else Raw.SubscribeToEvent(sender, 'LayoutUpdated', receive)
  },
  LoadFailed: (callback, sender) => {
    const receive = function (this: void, _type: unknown, data: Raw.LoadFailedEventData) {
      if (callback.kind === 'fields') {
        callback.receive('LoadFailed', { ResourceName: VariantWithString.wrap(data.ResourceName) })
        return
      }
      callback.receive('LoadFailed', {
        ResourceName: checkSdkReturn(
          data.GetString('ResourceName'),
          'LoadFailedEventData:GetString .emmylua/Events.d.lua:1182 #1',
          { kind: 'string' },
        ),
      })
    }
    if (sender === undefined) Raw.SubscribeToEvent('LoadFailed', receive)
    else Raw.SubscribeToEvent(sender, 'LoadFailed', receive)
  },
  LogMessage: (callback, sender) => {
    const receive = function (this: void, _type: unknown, data: Raw.LogMessageEventData) {
      if (callback.kind === 'fields') {
        callback.receive('LogMessage', {
          Message: VariantWithString.wrap(data.Message),
          Level: VariantWithInt.wrap(data.Level),
          CustomLog: VariantWithString.wrap(data.CustomLog),
        })
        return
      }
      callback.receive('LogMessage', {
        Message: checkSdkReturn(
          data.GetString('Message'),
          'LogMessageEventData:GetString .emmylua/Events.d.lua:1190 #1',
          { kind: 'string' },
        ),
        Level: checkSdkReturn(
          data.GetInt('Level'),
          'LogMessageEventData:GetInt .emmylua/Events.d.lua:1189 #1',
          { kind: 'integer' },
        ),
        CustomLog: checkSdkReturn(
          data.GetString('CustomLog'),
          'LogMessageEventData:GetString .emmylua/Events.d.lua:1191 #1',
          { kind: 'string' },
        ),
      })
    }
    if (sender === undefined) Raw.SubscribeToEvent('LogMessage', receive)
    else Raw.SubscribeToEvent(sender, 'LogMessage', receive)
  },
  MenuSelected: (callback, sender) => {
    const receive = function (this: void, _type: unknown, data: Raw.MenuSelectedEventData) {
      if (callback.kind === 'fields') {
        callback.receive('MenuSelected', {
          Element: {
            GetPtr: () => eventPointer(data.Element, 'UIElement'),
          },
        })
        return
      }
      callback.receive('MenuSelected', {
        Element: UIElementInstance.wrap(
          checkSdkReturn(
            data.GetPtr('Element'),
            'MenuSelectedEventData:GetPtr .emmylua/Events.d.lua:1196 #1',
            {
              kind: 'UIElement',
              classes: [
                'UIElement',
                'BorderImage',
                'Button',
                'CheckBox',
                'Cursor',
                'DropDownList',
                'LineEdit',
                'HierarchyContainer',
                'ListView',
                'Menu',
                'ProgressBar',
                'ScrollBar',
                'ScrollView',
                'Slider',
                'Sprite',
                'Text',
                'ToolTip',
                'UISelectable',
                'View3D',
                'Window',
              ],
            },
          ),
        ),
      })
    }
    if (sender === undefined) Raw.SubscribeToEvent('MenuSelected', receive)
    else Raw.SubscribeToEvent(sender, 'MenuSelected', receive)
  },
  MergeLight: (callback, sender) => {
    const receive = function (this: void) {
      callback.receive('MergeLight')
    }
    if (sender === undefined) Raw.SubscribeToEvent('MergeLight', receive)
    else Raw.SubscribeToEvent(sender, 'MergeLight', receive)
  },
  MessageACK: (callback, sender) => {
    const receive = function (this: void, _type: unknown, data: Raw.MessageACKEventData) {
      if (callback.kind === 'fields') {
        callback.receive('MessageACK', { OK: VariantWithBool.wrap(data.OK) })
        return
      }
      callback.receive('MessageACK', {
        OK: checkSdkReturn(
          data.GetBool('OK'),
          'MessageACKEventData:GetBool .emmylua/Events.d.lua:1204 #1',
          { kind: 'boolean' },
        ),
      })
    }
    if (sender === undefined) Raw.SubscribeToEvent('MessageACK', receive)
    else Raw.SubscribeToEvent(sender, 'MessageACK', receive)
  },
  ModalChanged: (callback, sender) => {
    const receive = function (this: void, _type: unknown, data: Raw.ModalChangedEventData) {
      if (callback.kind === 'fields') {
        callback.receive('ModalChanged', {
          Element: {
            GetPtr: () => eventPointer(data.Element, 'UIElement'),
          },
          Modal: VariantWithBool.wrap(data.Modal),
        })
        return
      }
      callback.receive('ModalChanged', {
        Element: UIElementInstance.wrap(
          checkSdkReturn(
            data.GetPtr('Element'),
            'ModalChangedEventData:GetPtr .emmylua/Events.d.lua:1211 #1',
            {
              kind: 'UIElement',
              classes: [
                'UIElement',
                'BorderImage',
                'Button',
                'CheckBox',
                'Cursor',
                'DropDownList',
                'LineEdit',
                'HierarchyContainer',
                'ListView',
                'Menu',
                'ProgressBar',
                'ScrollBar',
                'ScrollView',
                'Slider',
                'Sprite',
                'Text',
                'ToolTip',
                'UISelectable',
                'View3D',
                'Window',
              ],
            },
          ),
        ),
        Modal: checkSdkReturn(
          data.GetBool('Modal'),
          'ModalChangedEventData:GetBool .emmylua/Events.d.lua:1210 #1',
          { kind: 'boolean' },
        ),
      })
    }
    if (sender === undefined) Raw.SubscribeToEvent('ModalChanged', receive)
    else Raw.SubscribeToEvent(sender, 'ModalChanged', receive)
  },
  MouseButtonDown: (callback, sender) => {
    const receive = function (this: void, _type: unknown, data: Raw.MouseButtonDownEventData) {
      if (callback.kind === 'fields') {
        callback.receive('MouseButtonDown', {
          X: VariantWithInt.wrap(data.X),
          Y: VariantWithInt.wrap(data.Y),
          Button: VariantWithInt.wrap(data.Button),
          Buttons: VariantWithInt.wrap(data.Buttons),
          Qualifiers: VariantWithInt.wrap(data.Qualifiers),
        })
        return
      }
      callback.receive('MouseButtonDown', {
        X: checkSdkReturn(
          data.GetInt('X'),
          'MouseButtonDownEventData:GetInt .emmylua/Events.d.lua:1220 #1',
          { kind: 'integer' },
        ),
        Y: checkSdkReturn(
          data.GetInt('Y'),
          'MouseButtonDownEventData:GetInt .emmylua/Events.d.lua:1221 #1',
          { kind: 'integer' },
        ),
        Button: checkSdkReturn(
          data.GetInt('Button'),
          'MouseButtonDownEventData:GetInt .emmylua/Events.d.lua:1222 #1',
          { kind: 'integer' },
        ),
        Buttons: checkSdkReturn(
          data.GetInt('Buttons'),
          'MouseButtonDownEventData:GetInt .emmylua/Events.d.lua:1223 #1',
          { kind: 'integer' },
        ),
        Qualifiers: checkSdkReturn(
          data.GetInt('Qualifiers'),
          'MouseButtonDownEventData:GetInt .emmylua/Events.d.lua:1224 #1',
          { kind: 'integer' },
        ),
      })
    }
    if (sender === undefined) Raw.SubscribeToEvent('MouseButtonDown', receive)
    else Raw.SubscribeToEvent(sender, 'MouseButtonDown', receive)
  },
  MouseButtonUp: (callback, sender) => {
    const receive = function (this: void, _type: unknown, data: Raw.MouseButtonUpEventData) {
      if (callback.kind === 'fields') {
        callback.receive('MouseButtonUp', {
          X: VariantWithInt.wrap(data.X),
          Y: VariantWithInt.wrap(data.Y),
          Button: VariantWithInt.wrap(data.Button),
          Buttons: VariantWithInt.wrap(data.Buttons),
          Qualifiers: VariantWithInt.wrap(data.Qualifiers),
        })
        return
      }
      callback.receive('MouseButtonUp', {
        X: checkSdkReturn(
          data.GetInt('X'),
          'MouseButtonUpEventData:GetInt .emmylua/Events.d.lua:1233 #1',
          { kind: 'integer' },
        ),
        Y: checkSdkReturn(
          data.GetInt('Y'),
          'MouseButtonUpEventData:GetInt .emmylua/Events.d.lua:1234 #1',
          { kind: 'integer' },
        ),
        Button: checkSdkReturn(
          data.GetInt('Button'),
          'MouseButtonUpEventData:GetInt .emmylua/Events.d.lua:1235 #1',
          { kind: 'integer' },
        ),
        Buttons: checkSdkReturn(
          data.GetInt('Buttons'),
          'MouseButtonUpEventData:GetInt .emmylua/Events.d.lua:1236 #1',
          { kind: 'integer' },
        ),
        Qualifiers: checkSdkReturn(
          data.GetInt('Qualifiers'),
          'MouseButtonUpEventData:GetInt .emmylua/Events.d.lua:1237 #1',
          { kind: 'integer' },
        ),
      })
    }
    if (sender === undefined) Raw.SubscribeToEvent('MouseButtonUp', receive)
    else Raw.SubscribeToEvent(sender, 'MouseButtonUp', receive)
  },
  MouseModeChanged: (callback, sender) => {
    const receive = function (this: void, _type: unknown, data: Raw.MouseModeChangedEventData) {
      if (callback.kind === 'fields') {
        callback.receive('MouseModeChanged', {
          Mode: VariantWithInt.wrap(data.Mode),
          MouseLocked: VariantWithBool.wrap(data.MouseLocked),
        })
        return
      }
      callback.receive('MouseModeChanged', {
        Mode: checkSdkReturn(
          data.GetInt('Mode'),
          'MouseModeChangedEventData:GetInt .emmylua/Events.d.lua:1244 #1',
          { kind: 'integer' },
        ),
        MouseLocked: checkSdkReturn(
          data.GetBool('MouseLocked'),
          'MouseModeChangedEventData:GetBool .emmylua/Events.d.lua:1243 #1',
          { kind: 'boolean' },
        ),
      })
    }
    if (sender === undefined) Raw.SubscribeToEvent('MouseModeChanged', receive)
    else Raw.SubscribeToEvent(sender, 'MouseModeChanged', receive)
  },
  MouseMove: (callback, sender) => {
    const receive = function (this: void, _type: unknown, data: Raw.MouseMoveEventData) {
      if (callback.kind === 'fields') {
        callback.receive('MouseMove', {
          X: VariantWithInt.wrap(data.X),
          Y: VariantWithInt.wrap(data.Y),
          DX: VariantWithInt.wrap(data.DX),
          DY: VariantWithInt.wrap(data.DY),
          Buttons: VariantWithInt.wrap(data.Buttons),
          Qualifiers: VariantWithInt.wrap(data.Qualifiers),
        })
        return
      }
      callback.receive('MouseMove', {
        X: checkSdkReturn(
          data.GetInt('X'),
          'MouseMoveEventData:GetInt .emmylua/Events.d.lua:1254 #1',
          { kind: 'integer' },
        ),
        Y: checkSdkReturn(
          data.GetInt('Y'),
          'MouseMoveEventData:GetInt .emmylua/Events.d.lua:1255 #1',
          { kind: 'integer' },
        ),
        DX: checkSdkReturn(
          data.GetInt('DX'),
          'MouseMoveEventData:GetInt .emmylua/Events.d.lua:1256 #1',
          { kind: 'integer' },
        ),
        DY: checkSdkReturn(
          data.GetInt('DY'),
          'MouseMoveEventData:GetInt .emmylua/Events.d.lua:1257 #1',
          { kind: 'integer' },
        ),
        Buttons: checkSdkReturn(
          data.GetInt('Buttons'),
          'MouseMoveEventData:GetInt .emmylua/Events.d.lua:1258 #1',
          { kind: 'integer' },
        ),
        Qualifiers: checkSdkReturn(
          data.GetInt('Qualifiers'),
          'MouseMoveEventData:GetInt .emmylua/Events.d.lua:1259 #1',
          { kind: 'integer' },
        ),
      })
    }
    if (sender === undefined) Raw.SubscribeToEvent('MouseMove', receive)
    else Raw.SubscribeToEvent(sender, 'MouseMove', receive)
  },
  MouseVisibleChanged: (callback, sender) => {
    const receive = function (this: void, _type: unknown, data: Raw.MouseVisibleChangedEventData) {
      if (callback.kind === 'fields') {
        callback.receive('MouseVisibleChanged', { Visible: VariantWithBool.wrap(data.Visible) })
        return
      }
      callback.receive('MouseVisibleChanged', {
        Visible: checkSdkReturn(
          data.GetBool('Visible'),
          'MouseVisibleChangedEventData:GetBool .emmylua/Events.d.lua:1264 #1',
          { kind: 'boolean' },
        ),
      })
    }
    if (sender === undefined) Raw.SubscribeToEvent('MouseVisibleChanged', receive)
    else Raw.SubscribeToEvent(sender, 'MouseVisibleChanged', receive)
  },
  MouseWheel: (callback, sender) => {
    const receive = function (this: void, _type: unknown, data: Raw.MouseWheelEventData) {
      if (callback.kind === 'fields') {
        callback.receive('MouseWheel', {
          Wheel: VariantWithInt.wrap(data.Wheel),
          Buttons: VariantWithInt.wrap(data.Buttons),
          Qualifiers: VariantWithInt.wrap(data.Qualifiers),
        })
        return
      }
      callback.receive('MouseWheel', {
        Wheel: checkSdkReturn(
          data.GetInt('Wheel'),
          'MouseWheelEventData:GetInt .emmylua/Events.d.lua:1271 #1',
          { kind: 'integer' },
        ),
        Buttons: checkSdkReturn(
          data.GetInt('Buttons'),
          'MouseWheelEventData:GetInt .emmylua/Events.d.lua:1272 #1',
          { kind: 'integer' },
        ),
        Qualifiers: checkSdkReturn(
          data.GetInt('Qualifiers'),
          'MouseWheelEventData:GetInt .emmylua/Events.d.lua:1273 #1',
          { kind: 'integer' },
        ),
      })
    }
    if (sender === undefined) Raw.SubscribeToEvent('MouseWheel', receive)
    else Raw.SubscribeToEvent(sender, 'MouseWheel', receive)
  },
  MultiGesture: (callback, sender) => {
    const receive = function (this: void, _type: unknown, data: Raw.MultiGestureEventData) {
      if (callback.kind === 'fields') {
        callback.receive('MultiGesture', {
          CenterX: VariantWithInt.wrap(data.CenterX),
          CenterY: VariantWithInt.wrap(data.CenterY),
          NumFingers: VariantWithInt.wrap(data.NumFingers),
          DTheta: VariantWithFloat.wrap(data.DTheta),
          DDist: VariantWithFloat.wrap(data.DDist),
        })
        return
      }
      callback.receive('MultiGesture', {
        CenterX: checkSdkReturn(
          data.GetInt('CenterX'),
          'MultiGestureEventData:GetInt .emmylua/Events.d.lua:1284 #1',
          { kind: 'integer' },
        ),
        CenterY: checkSdkReturn(
          data.GetInt('CenterY'),
          'MultiGestureEventData:GetInt .emmylua/Events.d.lua:1285 #1',
          { kind: 'integer' },
        ),
        NumFingers: checkSdkReturn(
          data.GetInt('NumFingers'),
          'MultiGestureEventData:GetInt .emmylua/Events.d.lua:1286 #1',
          { kind: 'integer' },
        ),
        DTheta: checkSdkReturn(
          data.GetFloat('DTheta'),
          'MultiGestureEventData:GetFloat .emmylua/Events.d.lua:1282 #1',
          { kind: 'number' },
        ),
        DDist: checkSdkReturn(
          data.GetFloat('DDist'),
          'MultiGestureEventData:GetFloat .emmylua/Events.d.lua:1283 #1',
          { kind: 'number' },
        ),
      })
    }
    if (sender === undefined) Raw.SubscribeToEvent('MultiGesture', receive)
    else Raw.SubscribeToEvent(sender, 'MultiGesture', receive)
  },
  NameChanged: (callback, sender) => {
    const receive = function (this: void, _type: unknown, data: Raw.NameChangedEventData) {
      if (callback.kind === 'fields') {
        callback.receive('NameChanged', {
          Element: {
            GetPtr: () => eventPointer(data.Element, 'UIElement'),
          },
        })
        return
      }
      callback.receive('NameChanged', {
        Element: UIElementInstance.wrap(
          checkSdkReturn(
            data.GetPtr('Element'),
            'NameChangedEventData:GetPtr .emmylua/Events.d.lua:1291 #1',
            {
              kind: 'UIElement',
              classes: [
                'UIElement',
                'BorderImage',
                'Button',
                'CheckBox',
                'Cursor',
                'DropDownList',
                'LineEdit',
                'HierarchyContainer',
                'ListView',
                'Menu',
                'ProgressBar',
                'ScrollBar',
                'ScrollView',
                'Slider',
                'Sprite',
                'Text',
                'ToolTip',
                'UISelectable',
                'View3D',
                'Window',
              ],
            },
          ),
        ),
      })
    }
    if (sender === undefined) Raw.SubscribeToEvent('NameChanged', receive)
    else Raw.SubscribeToEvent(sender, 'NameChanged', receive)
  },
  NanoVGRender: (callback, sender) => {
    const receive = function (this: void) {
      callback.receive('NanoVGRender')
    }
    if (sender === undefined) Raw.SubscribeToEvent('NanoVGRender', receive)
    else Raw.SubscribeToEvent(sender, 'NanoVGRender', receive)
  },
  NavigationAllTilesRemoved: (callback, sender) => {
    const receive = function (
      this: void,
      _type: unknown,
      data: Raw.NavigationAllTilesRemovedEventData,
    ) {
      if (callback.kind === 'fields') {
        callback.receive('NavigationAllTilesRemoved', {
          Node: {
            GetPtr: () => eventPointer(data.Node, 'Node'),
          },
          Mesh: {
            GetPtr: () => eventPointer(data.Mesh, 'NavigationMesh'),
          },
        })
        return
      }
      callback.receive('NavigationAllTilesRemoved', {
        Node: NodeInstance.wrap(
          checkSdkReturn(
            data.GetPtr('Node'),
            'NavigationAllTilesRemovedEventData:GetPtr .emmylua/Events.d.lua:1300 #1',
            { kind: 'Node', classes: ['Node', 'Scene'] },
          ),
        ),
        Mesh: NavigationMeshInstance.wrap(
          checkSdkReturn(
            data.GetPtr('Mesh'),
            'NavigationAllTilesRemovedEventData:GetPtr .emmylua/Events.d.lua:1301 #1',
            { kind: 'NavigationMesh', classes: ['NavigationMesh', 'DynamicNavigationMesh'] },
          ),
        ),
      })
    }
    if (sender === undefined) Raw.SubscribeToEvent('NavigationAllTilesRemoved', receive)
    else Raw.SubscribeToEvent(sender, 'NavigationAllTilesRemoved', receive)
  },
  NavigationAreaRebuilt: (callback, sender) => {
    const receive = function (
      this: void,
      _type: unknown,
      data: Raw.NavigationAreaRebuiltEventData,
    ) {
      if (callback.kind === 'fields') {
        callback.receive('NavigationAreaRebuilt', {
          Node: {
            GetPtr: () => eventPointer(data.Node, 'Node'),
          },
          Mesh: {
            GetPtr: () => eventPointer(data.Mesh, 'NavigationMesh'),
          },
          BoundsMin: VariantWithVector3.wrap(data.BoundsMin),
          BoundsMax: VariantWithVector3.wrap(data.BoundsMax),
        })
        return
      }
      callback.receive('NavigationAreaRebuilt', {
        Node: NodeInstance.wrap(
          checkSdkReturn(
            data.GetPtr('Node'),
            'NavigationAreaRebuiltEventData:GetPtr .emmylua/Events.d.lua:1309 #1',
            { kind: 'Node', classes: ['Node', 'Scene'] },
          ),
        ),
        Mesh: NavigationMeshInstance.wrap(
          checkSdkReturn(
            data.GetPtr('Mesh'),
            'NavigationAreaRebuiltEventData:GetPtr .emmylua/Events.d.lua:1310 #1',
            { kind: 'NavigationMesh', classes: ['NavigationMesh', 'DynamicNavigationMesh'] },
          ),
        ),
        BoundsMin: Vector3Instance.wrap(
          checkSdkReturn(
            data.GetVector3('BoundsMin'),
            'NavigationAreaRebuiltEventData:GetVector3 .emmylua/Events.d.lua:1311 #1',
            { kind: 'Vector3', classes: ['Vector3'] },
          ),
        ),
        BoundsMax: Vector3Instance.wrap(
          checkSdkReturn(
            data.GetVector3('BoundsMax'),
            'NavigationAreaRebuiltEventData:GetVector3 .emmylua/Events.d.lua:1312 #1',
            { kind: 'Vector3', classes: ['Vector3'] },
          ),
        ),
      })
    }
    if (sender === undefined) Raw.SubscribeToEvent('NavigationAreaRebuilt', receive)
    else Raw.SubscribeToEvent(sender, 'NavigationAreaRebuilt', receive)
  },
  NavigationMeshRebuilt: (callback, sender) => {
    const receive = function (
      this: void,
      _type: unknown,
      data: Raw.NavigationMeshRebuiltEventData,
    ) {
      if (callback.kind === 'fields') {
        callback.receive('NavigationMeshRebuilt', {
          Node: {
            GetPtr: () => eventPointer(data.Node, 'Node'),
          },
          Mesh: {
            GetPtr: () => eventPointer(data.Mesh, 'NavigationMesh'),
          },
        })
        return
      }
      callback.receive('NavigationMeshRebuilt', {
        Node: NodeInstance.wrap(
          checkSdkReturn(
            data.GetPtr('Node'),
            'NavigationMeshRebuiltEventData:GetPtr .emmylua/Events.d.lua:1318 #1',
            { kind: 'Node', classes: ['Node', 'Scene'] },
          ),
        ),
        Mesh: NavigationMeshInstance.wrap(
          checkSdkReturn(
            data.GetPtr('Mesh'),
            'NavigationMeshRebuiltEventData:GetPtr .emmylua/Events.d.lua:1319 #1',
            { kind: 'NavigationMesh', classes: ['NavigationMesh', 'DynamicNavigationMesh'] },
          ),
        ),
      })
    }
    if (sender === undefined) Raw.SubscribeToEvent('NavigationMeshRebuilt', receive)
    else Raw.SubscribeToEvent(sender, 'NavigationMeshRebuilt', receive)
  },
  NavigationObstacleAdded: (callback, sender) => {
    const receive = function (
      this: void,
      _type: unknown,
      data: Raw.NavigationObstacleAddedEventData,
    ) {
      if (callback.kind === 'fields') {
        callback.receive('NavigationObstacleAdded', {
          Node: {
            GetPtr: () => eventPointer(data.Node, 'Node'),
          },
          Obstacle: {
            GetPtr: () => eventPointer(data.Obstacle, 'Obstacle'),
          },
          Position: VariantWithVector3.wrap(data.Position),
          Radius: VariantWithFloat.wrap(data.Radius),
          Height: VariantWithFloat.wrap(data.Height),
        })
        return
      }
      callback.receive('NavigationObstacleAdded', {
        Node: NodeInstance.wrap(
          checkSdkReturn(
            data.GetPtr('Node'),
            'NavigationObstacleAddedEventData:GetPtr .emmylua/Events.d.lua:1330 #1',
            { kind: 'Node', classes: ['Node', 'Scene'] },
          ),
        ),
        Obstacle: ObstacleInstance.wrap(
          checkSdkReturn(
            data.GetPtr('Obstacle'),
            'NavigationObstacleAddedEventData:GetPtr .emmylua/Events.d.lua:1331 #1',
            { kind: 'Obstacle', classes: ['Obstacle'] },
          ),
        ),
        Position: Vector3Instance.wrap(
          checkSdkReturn(
            data.GetVector3('Position'),
            'NavigationObstacleAddedEventData:GetVector3 .emmylua/Events.d.lua:1332 #1',
            { kind: 'Vector3', classes: ['Vector3'] },
          ),
        ),
        Radius: checkSdkReturn(
          data.GetFloat('Radius'),
          'NavigationObstacleAddedEventData:GetFloat .emmylua/Events.d.lua:1328 #1',
          { kind: 'number' },
        ),
        Height: checkSdkReturn(
          data.GetFloat('Height'),
          'NavigationObstacleAddedEventData:GetFloat .emmylua/Events.d.lua:1329 #1',
          { kind: 'number' },
        ),
      })
    }
    if (sender === undefined) Raw.SubscribeToEvent('NavigationObstacleAdded', receive)
    else Raw.SubscribeToEvent(sender, 'NavigationObstacleAdded', receive)
  },
  NavigationObstacleRemoved: (callback, sender) => {
    const receive = function (
      this: void,
      _type: unknown,
      data: Raw.NavigationObstacleRemovedEventData,
    ) {
      if (callback.kind === 'fields') {
        callback.receive('NavigationObstacleRemoved', {
          Node: {
            GetPtr: () => eventPointer(data.Node, 'Node'),
          },
          Obstacle: {
            GetPtr: () => eventPointer(data.Obstacle, 'Obstacle'),
          },
          Position: VariantWithVector3.wrap(data.Position),
          Radius: VariantWithFloat.wrap(data.Radius),
          Height: VariantWithFloat.wrap(data.Height),
        })
        return
      }
      callback.receive('NavigationObstacleRemoved', {
        Node: NodeInstance.wrap(
          checkSdkReturn(
            data.GetPtr('Node'),
            'NavigationObstacleRemovedEventData:GetPtr .emmylua/Events.d.lua:1343 #1',
            { kind: 'Node', classes: ['Node', 'Scene'] },
          ),
        ),
        Obstacle: ObstacleInstance.wrap(
          checkSdkReturn(
            data.GetPtr('Obstacle'),
            'NavigationObstacleRemovedEventData:GetPtr .emmylua/Events.d.lua:1344 #1',
            { kind: 'Obstacle', classes: ['Obstacle'] },
          ),
        ),
        Position: Vector3Instance.wrap(
          checkSdkReturn(
            data.GetVector3('Position'),
            'NavigationObstacleRemovedEventData:GetVector3 .emmylua/Events.d.lua:1345 #1',
            { kind: 'Vector3', classes: ['Vector3'] },
          ),
        ),
        Radius: checkSdkReturn(
          data.GetFloat('Radius'),
          'NavigationObstacleRemovedEventData:GetFloat .emmylua/Events.d.lua:1341 #1',
          { kind: 'number' },
        ),
        Height: checkSdkReturn(
          data.GetFloat('Height'),
          'NavigationObstacleRemovedEventData:GetFloat .emmylua/Events.d.lua:1342 #1',
          { kind: 'number' },
        ),
      })
    }
    if (sender === undefined) Raw.SubscribeToEvent('NavigationObstacleRemoved', receive)
    else Raw.SubscribeToEvent(sender, 'NavigationObstacleRemoved', receive)
  },
  NavigationTileAdded: (callback, sender) => {
    const receive = function (this: void, _type: unknown, data: Raw.NavigationTileAddedEventData) {
      if (callback.kind === 'fields') {
        callback.receive('NavigationTileAdded', {
          Node: {
            GetPtr: () => eventPointer(data.Node, 'Node'),
          },
          Mesh: {
            GetPtr: () => eventPointer(data.Mesh, 'NavigationMesh'),
          },
          Tile: VariantWithIntVector2.wrap(data.Tile),
        })
        return
      }
      callback.receive('NavigationTileAdded', {
        Node: NodeInstance.wrap(
          checkSdkReturn(
            data.GetPtr('Node'),
            'NavigationTileAddedEventData:GetPtr .emmylua/Events.d.lua:1353 #1',
            { kind: 'Node', classes: ['Node', 'Scene'] },
          ),
        ),
        Mesh: NavigationMeshInstance.wrap(
          checkSdkReturn(
            data.GetPtr('Mesh'),
            'NavigationTileAddedEventData:GetPtr .emmylua/Events.d.lua:1354 #1',
            { kind: 'NavigationMesh', classes: ['NavigationMesh', 'DynamicNavigationMesh'] },
          ),
        ),
        Tile: IntVector2Instance.wrap(
          checkSdkReturn(
            data.GetIntVector2('Tile'),
            'NavigationTileAddedEventData:GetIntVector2 .emmylua/Events.d.lua:1352 #1',
            { kind: 'IntVector2', classes: ['IntVector2'] },
          ),
        ),
      })
    }
    if (sender === undefined) Raw.SubscribeToEvent('NavigationTileAdded', receive)
    else Raw.SubscribeToEvent(sender, 'NavigationTileAdded', receive)
  },
  NavigationTileRemoved: (callback, sender) => {
    const receive = function (
      this: void,
      _type: unknown,
      data: Raw.NavigationTileRemovedEventData,
    ) {
      if (callback.kind === 'fields') {
        callback.receive('NavigationTileRemoved', {
          Node: {
            GetPtr: () => eventPointer(data.Node, 'Node'),
          },
          Mesh: {
            GetPtr: () => eventPointer(data.Mesh, 'NavigationMesh'),
          },
          Tile: VariantWithIntVector2.wrap(data.Tile),
        })
        return
      }
      callback.receive('NavigationTileRemoved', {
        Node: NodeInstance.wrap(
          checkSdkReturn(
            data.GetPtr('Node'),
            'NavigationTileRemovedEventData:GetPtr .emmylua/Events.d.lua:1362 #1',
            { kind: 'Node', classes: ['Node', 'Scene'] },
          ),
        ),
        Mesh: NavigationMeshInstance.wrap(
          checkSdkReturn(
            data.GetPtr('Mesh'),
            'NavigationTileRemovedEventData:GetPtr .emmylua/Events.d.lua:1363 #1',
            { kind: 'NavigationMesh', classes: ['NavigationMesh', 'DynamicNavigationMesh'] },
          ),
        ),
        Tile: IntVector2Instance.wrap(
          checkSdkReturn(
            data.GetIntVector2('Tile'),
            'NavigationTileRemovedEventData:GetIntVector2 .emmylua/Events.d.lua:1361 #1',
            { kind: 'IntVector2', classes: ['IntVector2'] },
          ),
        ),
      })
    }
    if (sender === undefined) Raw.SubscribeToEvent('NavigationTileRemoved', receive)
    else Raw.SubscribeToEvent(sender, 'NavigationTileRemoved', receive)
  },
  NetworkBanned: (callback, sender) => {
    const receive = function (this: void) {
      callback.receive('NetworkBanned')
    }
    if (sender === undefined) Raw.SubscribeToEvent('NetworkBanned', receive)
    else Raw.SubscribeToEvent(sender, 'NetworkBanned', receive)
  },
  NetworkHostDiscovered: (callback, sender) => {
    const receive = function (
      this: void,
      _type: unknown,
      data: Raw.NetworkHostDiscoveredEventData,
    ) {
      if (callback.kind === 'fields') {
        callback.receive('NetworkHostDiscovered', {
          Address: VariantWithString.wrap(data.Address),
          Port: VariantWithInt.wrap(data.Port),
          Beacon: VariantWithVariantMap.wrap(data.Beacon),
        })
        return
      }
      callback.receive('NetworkHostDiscovered', {
        Address: checkSdkReturn(
          data.GetString('Address'),
          'NetworkHostDiscoveredEventData:GetString .emmylua/Events.d.lua:1374 #1',
          { kind: 'string' },
        ),
        Port: checkSdkReturn(
          data.GetInt('Port'),
          'NetworkHostDiscoveredEventData:GetInt .emmylua/Events.d.lua:1373 #1',
          { kind: 'integer' },
        ),
        Beacon: Option.fromUndefined(
          checkSdkReturn(
            data.GetVariantMap('Beacon'),
            'NetworkHostDiscoveredEventData:GetVariantMap .emmylua/Events.d.lua:1375 #1',
            {
              kind: 'union',
              alternatives: [{ kind: 'VariantMap', classes: ['VariantMap'] }, { kind: 'nil' }],
            },
          ),
        ).map((v) => VariantMapInstance.wrap(v)),
      })
    }
    if (sender === undefined) Raw.SubscribeToEvent('NetworkHostDiscovered', receive)
    else Raw.SubscribeToEvent(sender, 'NetworkHostDiscovered', receive)
  },
  NetworkInvalidPassword: (callback, sender) => {
    const receive = function (this: void) {
      callback.receive('NetworkInvalidPassword')
    }
    if (sender === undefined) Raw.SubscribeToEvent('NetworkInvalidPassword', receive)
    else Raw.SubscribeToEvent(sender, 'NetworkInvalidPassword', receive)
  },
  NetworkMessage: (callback, sender) => {
    const receive = function (this: void, _type: unknown, data: Raw.NetworkMessageEventData) {
      if (callback.kind === 'fields') {
        callback.receive('NetworkMessage', {
          Connection: {
            GetPtr: () => eventPointer(data.Connection, 'Connection'),
          },
          MessageID: VariantWithInt.wrap(data.MessageID),
          Data: VariantWithBuffer.wrap(data.Data),
        })
        return
      }
      callback.receive('NetworkMessage', {
        Connection: ConnectionInstance.wrap(
          checkSdkReturn(
            data.GetPtr('Connection'),
            'NetworkMessageEventData:GetPtr .emmylua/Events.d.lua:1387 #1',
            { kind: 'Connection', classes: ['Connection'] },
          ),
        ),
        MessageID: checkSdkReturn(
          data.GetInt('MessageID'),
          'NetworkMessageEventData:GetInt .emmylua/Events.d.lua:1386 #1',
          { kind: 'integer' },
        ),
        Data: VectorBufferInstance.wrap(
          checkSdkReturn(
            data.GetBuffer('Data'),
            'NetworkMessageEventData:GetBuffer .emmylua/Events.d.lua:1385 #1',
            { kind: 'VectorBuffer', classes: ['VectorBuffer'] },
          ),
        ),
      })
    }
    if (sender === undefined) Raw.SubscribeToEvent('NetworkMessage', receive)
    else Raw.SubscribeToEvent(sender, 'NetworkMessage', receive)
  },
  NetworkNatMasterConnectionFailed: (callback, sender) => {
    const receive = function (
      this: void,
      _type: unknown,
      data: Raw.NetworkNatMasterConnectionFailedEventData,
    ) {
      if (callback.kind === 'fields') {
        callback.receive('NetworkNatMasterConnectionFailed', {
          Address: VariantWithString.wrap(data.Address),
          Port: VariantWithInt.wrap(data.Port),
        })
        return
      }
      callback.receive('NetworkNatMasterConnectionFailed', {
        Address: checkSdkReturn(
          data.GetString('Address'),
          'NetworkNatMasterConnectionFailedEventData:GetString .emmylua/Events.d.lua:1394 #1',
          { kind: 'string' },
        ),
        Port: checkSdkReturn(
          data.GetInt('Port'),
          'NetworkNatMasterConnectionFailedEventData:GetInt .emmylua/Events.d.lua:1393 #1',
          { kind: 'integer' },
        ),
      })
    }
    if (sender === undefined) Raw.SubscribeToEvent('NetworkNatMasterConnectionFailed', receive)
    else Raw.SubscribeToEvent(sender, 'NetworkNatMasterConnectionFailed', receive)
  },
  NetworkNatMasterConnectionSucceeded: (callback, sender) => {
    const receive = function (
      this: void,
      _type: unknown,
      data: Raw.NetworkNatMasterConnectionSucceededEventData,
    ) {
      if (callback.kind === 'fields') {
        callback.receive('NetworkNatMasterConnectionSucceeded', {
          Address: VariantWithString.wrap(data.Address),
          Port: VariantWithInt.wrap(data.Port),
        })
        return
      }
      callback.receive('NetworkNatMasterConnectionSucceeded', {
        Address: checkSdkReturn(
          data.GetString('Address'),
          'NetworkNatMasterConnectionSucceededEventData:GetString .emmylua/Events.d.lua:1401 #1',
          { kind: 'string' },
        ),
        Port: checkSdkReturn(
          data.GetInt('Port'),
          'NetworkNatMasterConnectionSucceededEventData:GetInt .emmylua/Events.d.lua:1400 #1',
          { kind: 'integer' },
        ),
      })
    }
    if (sender === undefined) Raw.SubscribeToEvent('NetworkNatMasterConnectionSucceeded', receive)
    else Raw.SubscribeToEvent(sender, 'NetworkNatMasterConnectionSucceeded', receive)
  },
  NetworkNatPunchtroughFailed: (callback, sender) => {
    const receive = function (
      this: void,
      _type: unknown,
      data: Raw.NetworkNatPunchtroughFailedEventData,
    ) {
      if (callback.kind === 'fields') {
        callback.receive('NetworkNatPunchtroughFailed', {
          Address: VariantWithString.wrap(data.Address),
          Port: VariantWithInt.wrap(data.Port),
        })
        return
      }
      callback.receive('NetworkNatPunchtroughFailed', {
        Address: checkSdkReturn(
          data.GetString('Address'),
          'NetworkNatPunchtroughFailedEventData:GetString .emmylua/Events.d.lua:1408 #1',
          { kind: 'string' },
        ),
        Port: checkSdkReturn(
          data.GetInt('Port'),
          'NetworkNatPunchtroughFailedEventData:GetInt .emmylua/Events.d.lua:1407 #1',
          { kind: 'integer' },
        ),
      })
    }
    if (sender === undefined) Raw.SubscribeToEvent('NetworkNatPunchtroughFailed', receive)
    else Raw.SubscribeToEvent(sender, 'NetworkNatPunchtroughFailed', receive)
  },
  NetworkNatPunchtroughSucceeded: (callback, sender) => {
    const receive = function (
      this: void,
      _type: unknown,
      data: Raw.NetworkNatPunchtroughSucceededEventData,
    ) {
      if (callback.kind === 'fields') {
        callback.receive('NetworkNatPunchtroughSucceeded', {
          Address: VariantWithString.wrap(data.Address),
          Port: VariantWithInt.wrap(data.Port),
        })
        return
      }
      callback.receive('NetworkNatPunchtroughSucceeded', {
        Address: checkSdkReturn(
          data.GetString('Address'),
          'NetworkNatPunchtroughSucceededEventData:GetString .emmylua/Events.d.lua:1415 #1',
          { kind: 'string' },
        ),
        Port: checkSdkReturn(
          data.GetInt('Port'),
          'NetworkNatPunchtroughSucceededEventData:GetInt .emmylua/Events.d.lua:1414 #1',
          { kind: 'integer' },
        ),
      })
    }
    if (sender === undefined) Raw.SubscribeToEvent('NetworkNatPunchtroughSucceeded', receive)
    else Raw.SubscribeToEvent(sender, 'NetworkNatPunchtroughSucceeded', receive)
  },
  NetworkReconnected: (callback, sender) => {
    const receive = function (this: void) {
      callback.receive('NetworkReconnected')
    }
    if (sender === undefined) Raw.SubscribeToEvent('NetworkReconnected', receive)
    else Raw.SubscribeToEvent(sender, 'NetworkReconnected', receive)
  },
  NetworkReconnecting: (callback, sender) => {
    const receive = function (this: void) {
      callback.receive('NetworkReconnecting')
    }
    if (sender === undefined) Raw.SubscribeToEvent('NetworkReconnecting', receive)
    else Raw.SubscribeToEvent(sender, 'NetworkReconnecting', receive)
  },
  NetworkSceneLoadFailed: (callback, sender) => {
    const receive = function (
      this: void,
      _type: unknown,
      data: Raw.NetworkSceneLoadFailedEventData,
    ) {
      if (callback.kind === 'fields') {
        callback.receive('NetworkSceneLoadFailed', {
          Connection: {
            GetPtr: () => eventPointer(data.Connection, 'Connection'),
          },
        })
        return
      }
      callback.receive('NetworkSceneLoadFailed', {
        Connection: ConnectionInstance.wrap(
          checkSdkReturn(
            data.GetPtr('Connection'),
            'NetworkSceneLoadFailedEventData:GetPtr .emmylua/Events.d.lua:1426 #1',
            { kind: 'Connection', classes: ['Connection'] },
          ),
        ),
      })
    }
    if (sender === undefined) Raw.SubscribeToEvent('NetworkSceneLoadFailed', receive)
    else Raw.SubscribeToEvent(sender, 'NetworkSceneLoadFailed', receive)
  },
  NetworkUpdate: (callback, sender) => {
    const receive = function (this: void) {
      callback.receive('NetworkUpdate')
    }
    if (sender === undefined) Raw.SubscribeToEvent('NetworkUpdate', receive)
    else Raw.SubscribeToEvent(sender, 'NetworkUpdate', receive)
  },
  NetworkUpdateSent: (callback, sender) => {
    const receive = function (this: void) {
      callback.receive('NetworkUpdateSent')
    }
    if (sender === undefined) Raw.SubscribeToEvent('NetworkUpdateSent', receive)
    else Raw.SubscribeToEvent(sender, 'NetworkUpdateSent', receive)
  },
  NodeAdded: (callback, sender) => {
    const receive = function (this: void, _type: unknown, data: Raw.NodeAddedEventData) {
      if (callback.kind === 'fields') {
        callback.receive('NodeAdded', {
          Scene: {
            GetPtr: () => eventPointer(data.Scene, 'Scene'),
          },
          Parent: {
            GetPtr: () => eventPointer(data.Parent, 'Node'),
          },
          Node: {
            GetPtr: () => eventPointer(data.Node, 'Node'),
          },
        })
        return
      }
      callback.receive('NodeAdded', {
        Scene: SceneInstance.wrap(
          checkSdkReturn(
            data.GetPtr('Scene'),
            'NodeAddedEventData:GetPtr .emmylua/Events.d.lua:1439 #1',
            { kind: 'Scene', classes: ['Scene'] },
          ),
        ),
        Parent: NodeInstance.wrap(
          checkSdkReturn(
            data.GetPtr('Parent'),
            'NodeAddedEventData:GetPtr .emmylua/Events.d.lua:1440 #1',
            { kind: 'Node', classes: ['Node', 'Scene'] },
          ),
        ),
        Node: NodeInstance.wrap(
          checkSdkReturn(
            data.GetPtr('Node'),
            'NodeAddedEventData:GetPtr .emmylua/Events.d.lua:1441 #1',
            { kind: 'Node', classes: ['Node', 'Scene'] },
          ),
        ),
      })
    }
    if (sender === undefined) Raw.SubscribeToEvent('NodeAdded', receive)
    else Raw.SubscribeToEvent(sender, 'NodeAdded', receive)
  },
  NodeBeginContact2D: (callback, sender) => {
    const receive = function (this: void, _type: unknown, data: Raw.NodeBeginContact2DEventData) {
      if (callback.kind === 'fields') {
        callback.receive('NodeBeginContact2D', {
          Body: {
            GetPtr: () => eventPointer(data.Body, 'RigidBody2D'),
          },
          OtherNode: {
            GetPtr: () => eventPointer(data.OtherNode, 'Node'),
          },
          OtherBody: {
            GetPtr: () => eventPointer(data.OtherBody, 'RigidBody2D'),
          },
          Contacts: VariantWithBuffer.wrap(data.Contacts),
          Shape: {
            GetPtr: () => eventPointer(data.Shape, 'CollisionShape2D'),
          },
          OtherShape: {
            GetPtr: () => eventPointer(data.OtherShape, 'CollisionShape2D'),
          },
        })
        return
      }
      callback.receive('NodeBeginContact2D', {
        Body: RigidBody2DInstance.wrap(
          checkSdkReturn(
            data.GetPtr('Body'),
            'NodeBeginContact2DEventData:GetPtr .emmylua/Events.d.lua:1452 #1',
            { kind: 'RigidBody2D', classes: ['RigidBody2D'] },
          ),
        ),
        OtherNode: NodeInstance.wrap(
          checkSdkReturn(
            data.GetPtr('OtherNode'),
            'NodeBeginContact2DEventData:GetPtr .emmylua/Events.d.lua:1453 #1',
            { kind: 'Node', classes: ['Node', 'Scene'] },
          ),
        ),
        OtherBody: RigidBody2DInstance.wrap(
          checkSdkReturn(
            data.GetPtr('OtherBody'),
            'NodeBeginContact2DEventData:GetPtr .emmylua/Events.d.lua:1454 #1',
            { kind: 'RigidBody2D', classes: ['RigidBody2D'] },
          ),
        ),
        Contacts: VectorBufferInstance.wrap(
          checkSdkReturn(
            data.GetBuffer('Contacts'),
            'NodeBeginContact2DEventData:GetBuffer .emmylua/Events.d.lua:1451 #1',
            { kind: 'VectorBuffer', classes: ['VectorBuffer'] },
          ),
        ),
        Shape: CollisionShape2DInstance.wrap(
          checkSdkReturn(
            data.GetPtr('Shape'),
            'NodeBeginContact2DEventData:GetPtr .emmylua/Events.d.lua:1455 #1',
            {
              kind: 'CollisionShape2D',
              classes: [
                'CollisionShape2D',
                'CollisionBox2D',
                'CollisionChain2D',
                'CollisionCircle2D',
                'CollisionEdge2D',
                'CollisionPolygon2D',
              ],
            },
          ),
        ),
        OtherShape: CollisionShape2DInstance.wrap(
          checkSdkReturn(
            data.GetPtr('OtherShape'),
            'NodeBeginContact2DEventData:GetPtr .emmylua/Events.d.lua:1456 #1',
            {
              kind: 'CollisionShape2D',
              classes: [
                'CollisionShape2D',
                'CollisionBox2D',
                'CollisionChain2D',
                'CollisionCircle2D',
                'CollisionEdge2D',
                'CollisionPolygon2D',
              ],
            },
          ),
        ),
      })
    }
    if (sender === undefined) Raw.SubscribeToEvent('NodeBeginContact2D', receive)
    else Raw.SubscribeToEvent(sender, 'NodeBeginContact2D', receive)
  },
  NodeCloned: (callback, sender) => {
    const receive = function (this: void, _type: unknown, data: Raw.NodeClonedEventData) {
      if (callback.kind === 'fields') {
        callback.receive('NodeCloned', {
          Scene: {
            GetPtr: () => eventPointer(data.Scene, 'Scene'),
          },
          Node: {
            GetPtr: () => eventPointer(data.Node, 'Node'),
          },
          CloneNode: {
            GetPtr: () => eventPointer(data.CloneNode, 'Node'),
          },
        })
        return
      }
      callback.receive('NodeCloned', {
        Scene: SceneInstance.wrap(
          checkSdkReturn(
            data.GetPtr('Scene'),
            'NodeClonedEventData:GetPtr .emmylua/Events.d.lua:1463 #1',
            { kind: 'Scene', classes: ['Scene'] },
          ),
        ),
        Node: NodeInstance.wrap(
          checkSdkReturn(
            data.GetPtr('Node'),
            'NodeClonedEventData:GetPtr .emmylua/Events.d.lua:1464 #1',
            { kind: 'Node', classes: ['Node', 'Scene'] },
          ),
        ),
        CloneNode: NodeInstance.wrap(
          checkSdkReturn(
            data.GetPtr('CloneNode'),
            'NodeClonedEventData:GetPtr .emmylua/Events.d.lua:1465 #1',
            { kind: 'Node', classes: ['Node', 'Scene'] },
          ),
        ),
      })
    }
    if (sender === undefined) Raw.SubscribeToEvent('NodeCloned', receive)
    else Raw.SubscribeToEvent(sender, 'NodeCloned', receive)
  },
  NodeCollision: (callback, sender) => {
    const receive = function (this: void, _type: unknown, data: Raw.NodeCollisionEventData) {
      if (callback.kind === 'fields') {
        callback.receive('NodeCollision', {
          Node: {
            GetPtr: () => eventPointer(data.Node, 'Node'),
          },
          Body: {
            GetPtr: () => eventPointer(data.Body, 'RigidBody'),
          },
          OtherNode: {
            GetPtr: () => eventPointer(data.OtherNode, 'Node'),
          },
          OtherBody: {
            GetPtr: () => eventPointer(data.OtherBody, 'RigidBody'),
          },
          Trigger: VariantWithBool.wrap(data.Trigger),
          Contacts: VariantWithBuffer.wrap(data.Contacts),
        })
        return
      }
      callback.receive('NodeCollision', {
        Node: NodeInstance.wrap(
          checkSdkReturn(
            data.GetPtr('Node'),
            'NodeCollisionEventData:GetPtr .emmylua/Events.d.lua:1477 #1',
            { kind: 'Node', classes: ['Node', 'Scene'] },
          ),
        ),
        Body: RigidBodyInstance.wrap(
          checkSdkReturn(
            data.GetPtr('Body'),
            'NodeCollisionEventData:GetPtr .emmylua/Events.d.lua:1478 #1',
            { kind: 'RigidBody', classes: ['RigidBody'] },
          ),
        ),
        OtherNode: NodeInstance.wrap(
          checkSdkReturn(
            data.GetPtr('OtherNode'),
            'NodeCollisionEventData:GetPtr .emmylua/Events.d.lua:1479 #1',
            { kind: 'Node', classes: ['Node', 'Scene'] },
          ),
        ),
        OtherBody: RigidBodyInstance.wrap(
          checkSdkReturn(
            data.GetPtr('OtherBody'),
            'NodeCollisionEventData:GetPtr .emmylua/Events.d.lua:1480 #1',
            { kind: 'RigidBody', classes: ['RigidBody'] },
          ),
        ),
        Trigger: checkSdkReturn(
          data.GetBool('Trigger'),
          'NodeCollisionEventData:GetBool .emmylua/Events.d.lua:1475 #1',
          { kind: 'boolean' },
        ),
        Contacts: VectorBufferInstance.wrap(
          checkSdkReturn(
            data.GetBuffer('Contacts'),
            'NodeCollisionEventData:GetBuffer .emmylua/Events.d.lua:1476 #1',
            { kind: 'VectorBuffer', classes: ['VectorBuffer'] },
          ),
        ),
      })
    }
    if (sender === undefined) Raw.SubscribeToEvent('NodeCollision', receive)
    else Raw.SubscribeToEvent(sender, 'NodeCollision', receive)
  },
  NodeCollisionEnd: (callback, sender) => {
    const receive = function (this: void, _type: unknown, data: Raw.NodeCollisionEndEventData) {
      if (callback.kind === 'fields') {
        callback.receive('NodeCollisionEnd', {
          Node: {
            GetPtr: () => eventPointer(data.Node, 'Node'),
          },
          Body: {
            GetPtr: () => eventPointer(data.Body, 'RigidBody'),
          },
          OtherNode: {
            GetPtr: () => eventPointer(data.OtherNode, 'Node'),
          },
          OtherBody: {
            GetPtr: () => eventPointer(data.OtherBody, 'RigidBody'),
          },
          Trigger: VariantWithBool.wrap(data.Trigger),
        })
        return
      }
      callback.receive('NodeCollisionEnd', {
        Node: NodeInstance.wrap(
          checkSdkReturn(
            data.GetPtr('Node'),
            'NodeCollisionEndEventData:GetPtr .emmylua/Events.d.lua:1490 #1',
            { kind: 'Node', classes: ['Node', 'Scene'] },
          ),
        ),
        Body: RigidBodyInstance.wrap(
          checkSdkReturn(
            data.GetPtr('Body'),
            'NodeCollisionEndEventData:GetPtr .emmylua/Events.d.lua:1491 #1',
            { kind: 'RigidBody', classes: ['RigidBody'] },
          ),
        ),
        OtherNode: NodeInstance.wrap(
          checkSdkReturn(
            data.GetPtr('OtherNode'),
            'NodeCollisionEndEventData:GetPtr .emmylua/Events.d.lua:1492 #1',
            { kind: 'Node', classes: ['Node', 'Scene'] },
          ),
        ),
        OtherBody: RigidBodyInstance.wrap(
          checkSdkReturn(
            data.GetPtr('OtherBody'),
            'NodeCollisionEndEventData:GetPtr .emmylua/Events.d.lua:1493 #1',
            { kind: 'RigidBody', classes: ['RigidBody'] },
          ),
        ),
        Trigger: checkSdkReturn(
          data.GetBool('Trigger'),
          'NodeCollisionEndEventData:GetBool .emmylua/Events.d.lua:1489 #1',
          { kind: 'boolean' },
        ),
      })
    }
    if (sender === undefined) Raw.SubscribeToEvent('NodeCollisionEnd', receive)
    else Raw.SubscribeToEvent(sender, 'NodeCollisionEnd', receive)
  },
  NodeCollisionStart: (callback, sender) => {
    const receive = function (this: void, _type: unknown, data: Raw.NodeCollisionStartEventData) {
      if (callback.kind === 'fields') {
        callback.receive('NodeCollisionStart', {
          Node: {
            GetPtr: () => eventPointer(data.Node, 'Node'),
          },
          Body: {
            GetPtr: () => eventPointer(data.Body, 'RigidBody'),
          },
          OtherNode: {
            GetPtr: () => eventPointer(data.OtherNode, 'Node'),
          },
          OtherBody: {
            GetPtr: () => eventPointer(data.OtherBody, 'RigidBody'),
          },
          Trigger: VariantWithBool.wrap(data.Trigger),
          Contacts: VariantWithBuffer.wrap(data.Contacts),
        })
        return
      }
      callback.receive('NodeCollisionStart', {
        Node: NodeInstance.wrap(
          checkSdkReturn(
            data.GetPtr('Node'),
            'NodeCollisionStartEventData:GetPtr .emmylua/Events.d.lua:1505 #1',
            { kind: 'Node', classes: ['Node', 'Scene'] },
          ),
        ),
        Body: RigidBodyInstance.wrap(
          checkSdkReturn(
            data.GetPtr('Body'),
            'NodeCollisionStartEventData:GetPtr .emmylua/Events.d.lua:1506 #1',
            { kind: 'RigidBody', classes: ['RigidBody'] },
          ),
        ),
        OtherNode: NodeInstance.wrap(
          checkSdkReturn(
            data.GetPtr('OtherNode'),
            'NodeCollisionStartEventData:GetPtr .emmylua/Events.d.lua:1507 #1',
            { kind: 'Node', classes: ['Node', 'Scene'] },
          ),
        ),
        OtherBody: RigidBodyInstance.wrap(
          checkSdkReturn(
            data.GetPtr('OtherBody'),
            'NodeCollisionStartEventData:GetPtr .emmylua/Events.d.lua:1508 #1',
            { kind: 'RigidBody', classes: ['RigidBody'] },
          ),
        ),
        Trigger: checkSdkReturn(
          data.GetBool('Trigger'),
          'NodeCollisionStartEventData:GetBool .emmylua/Events.d.lua:1503 #1',
          { kind: 'boolean' },
        ),
        Contacts: VectorBufferInstance.wrap(
          checkSdkReturn(
            data.GetBuffer('Contacts'),
            'NodeCollisionStartEventData:GetBuffer .emmylua/Events.d.lua:1504 #1',
            { kind: 'VectorBuffer', classes: ['VectorBuffer'] },
          ),
        ),
      })
    }
    if (sender === undefined) Raw.SubscribeToEvent('NodeCollisionStart', receive)
    else Raw.SubscribeToEvent(sender, 'NodeCollisionStart', receive)
  },
  NodeEnabledChanged: (callback, sender) => {
    const receive = function (this: void, _type: unknown, data: Raw.NodeEnabledChangedEventData) {
      if (callback.kind === 'fields') {
        callback.receive('NodeEnabledChanged', {
          Scene: {
            GetPtr: () => eventPointer(data.Scene, 'Scene'),
          },
          Node: {
            GetPtr: () => eventPointer(data.Node, 'Node'),
          },
        })
        return
      }
      callback.receive('NodeEnabledChanged', {
        Scene: SceneInstance.wrap(
          checkSdkReturn(
            data.GetPtr('Scene'),
            'NodeEnabledChangedEventData:GetPtr .emmylua/Events.d.lua:1514 #1',
            { kind: 'Scene', classes: ['Scene'] },
          ),
        ),
        Node: NodeInstance.wrap(
          checkSdkReturn(
            data.GetPtr('Node'),
            'NodeEnabledChangedEventData:GetPtr .emmylua/Events.d.lua:1515 #1',
            { kind: 'Node', classes: ['Node', 'Scene'] },
          ),
        ),
      })
    }
    if (sender === undefined) Raw.SubscribeToEvent('NodeEnabledChanged', receive)
    else Raw.SubscribeToEvent(sender, 'NodeEnabledChanged', receive)
  },
  NodeEndContact2D: (callback, sender) => {
    const receive = function (this: void, _type: unknown, data: Raw.NodeEndContact2DEventData) {
      if (callback.kind === 'fields') {
        callback.receive('NodeEndContact2D', {
          Body: {
            GetPtr: () => eventPointer(data.Body, 'RigidBody2D'),
          },
          OtherNode: {
            GetPtr: () => eventPointer(data.OtherNode, 'Node'),
          },
          OtherBody: {
            GetPtr: () => eventPointer(data.OtherBody, 'RigidBody2D'),
          },
          Contacts: VariantWithBuffer.wrap(data.Contacts),
          Shape: {
            GetPtr: () => eventPointer(data.Shape, 'CollisionShape2D'),
          },
          OtherShape: {
            GetPtr: () => eventPointer(data.OtherShape, 'CollisionShape2D'),
          },
        })
        return
      }
      callback.receive('NodeEndContact2D', {
        Body: RigidBody2DInstance.wrap(
          checkSdkReturn(
            data.GetPtr('Body'),
            'NodeEndContact2DEventData:GetPtr .emmylua/Events.d.lua:1526 #1',
            { kind: 'RigidBody2D', classes: ['RigidBody2D'] },
          ),
        ),
        OtherNode: NodeInstance.wrap(
          checkSdkReturn(
            data.GetPtr('OtherNode'),
            'NodeEndContact2DEventData:GetPtr .emmylua/Events.d.lua:1527 #1',
            { kind: 'Node', classes: ['Node', 'Scene'] },
          ),
        ),
        OtherBody: RigidBody2DInstance.wrap(
          checkSdkReturn(
            data.GetPtr('OtherBody'),
            'NodeEndContact2DEventData:GetPtr .emmylua/Events.d.lua:1528 #1',
            { kind: 'RigidBody2D', classes: ['RigidBody2D'] },
          ),
        ),
        Contacts: VectorBufferInstance.wrap(
          checkSdkReturn(
            data.GetBuffer('Contacts'),
            'NodeEndContact2DEventData:GetBuffer .emmylua/Events.d.lua:1525 #1',
            { kind: 'VectorBuffer', classes: ['VectorBuffer'] },
          ),
        ),
        Shape: CollisionShape2DInstance.wrap(
          checkSdkReturn(
            data.GetPtr('Shape'),
            'NodeEndContact2DEventData:GetPtr .emmylua/Events.d.lua:1529 #1',
            {
              kind: 'CollisionShape2D',
              classes: [
                'CollisionShape2D',
                'CollisionBox2D',
                'CollisionChain2D',
                'CollisionCircle2D',
                'CollisionEdge2D',
                'CollisionPolygon2D',
              ],
            },
          ),
        ),
        OtherShape: CollisionShape2DInstance.wrap(
          checkSdkReturn(
            data.GetPtr('OtherShape'),
            'NodeEndContact2DEventData:GetPtr .emmylua/Events.d.lua:1530 #1',
            {
              kind: 'CollisionShape2D',
              classes: [
                'CollisionShape2D',
                'CollisionBox2D',
                'CollisionChain2D',
                'CollisionCircle2D',
                'CollisionEdge2D',
                'CollisionPolygon2D',
              ],
            },
          ),
        ),
      })
    }
    if (sender === undefined) Raw.SubscribeToEvent('NodeEndContact2D', receive)
    else Raw.SubscribeToEvent(sender, 'NodeEndContact2D', receive)
  },
  NodeNameChanged: (callback, sender) => {
    const receive = function (this: void, _type: unknown, data: Raw.NodeNameChangedEventData) {
      if (callback.kind === 'fields') {
        callback.receive('NodeNameChanged', {
          Scene: {
            GetPtr: () => eventPointer(data.Scene, 'Scene'),
          },
          Node: {
            GetPtr: () => eventPointer(data.Node, 'Node'),
          },
        })
        return
      }
      callback.receive('NodeNameChanged', {
        Scene: SceneInstance.wrap(
          checkSdkReturn(
            data.GetPtr('Scene'),
            'NodeNameChangedEventData:GetPtr .emmylua/Events.d.lua:1536 #1',
            { kind: 'Scene', classes: ['Scene'] },
          ),
        ),
        Node: NodeInstance.wrap(
          checkSdkReturn(
            data.GetPtr('Node'),
            'NodeNameChangedEventData:GetPtr .emmylua/Events.d.lua:1537 #1',
            { kind: 'Node', classes: ['Node', 'Scene'] },
          ),
        ),
      })
    }
    if (sender === undefined) Raw.SubscribeToEvent('NodeNameChanged', receive)
    else Raw.SubscribeToEvent(sender, 'NodeNameChanged', receive)
  },
  NodeRemoved: (callback, sender) => {
    const receive = function (this: void, _type: unknown, data: Raw.NodeRemovedEventData) {
      if (callback.kind === 'fields') {
        callback.receive('NodeRemoved', {
          Scene: {
            GetPtr: () => eventPointer(data.Scene, 'Scene'),
          },
          Parent: {
            GetPtr: () => eventPointer(data.Parent, 'Node'),
          },
          Node: {
            GetPtr: () => eventPointer(data.Node, 'Node'),
          },
        })
        return
      }
      callback.receive('NodeRemoved', {
        Scene: SceneInstance.wrap(
          checkSdkReturn(
            data.GetPtr('Scene'),
            'NodeRemovedEventData:GetPtr .emmylua/Events.d.lua:1544 #1',
            { kind: 'Scene', classes: ['Scene'] },
          ),
        ),
        Parent: NodeInstance.wrap(
          checkSdkReturn(
            data.GetPtr('Parent'),
            'NodeRemovedEventData:GetPtr .emmylua/Events.d.lua:1545 #1',
            { kind: 'Node', classes: ['Node', 'Scene'] },
          ),
        ),
        Node: NodeInstance.wrap(
          checkSdkReturn(
            data.GetPtr('Node'),
            'NodeRemovedEventData:GetPtr .emmylua/Events.d.lua:1546 #1',
            { kind: 'Node', classes: ['Node', 'Scene'] },
          ),
        ),
      })
    }
    if (sender === undefined) Raw.SubscribeToEvent('NodeRemoved', receive)
    else Raw.SubscribeToEvent(sender, 'NodeRemoved', receive)
  },
  NodeTagAdded: (callback, sender) => {
    const receive = function (this: void, _type: unknown, data: Raw.NodeTagAddedEventData) {
      if (callback.kind === 'fields') {
        callback.receive('NodeTagAdded', {
          Scene: {
            GetPtr: () => eventPointer(data.Scene, 'Scene'),
          },
          Node: {
            GetPtr: () => eventPointer(data.Node, 'Node'),
          },
          Tag: VariantWithString.wrap(data.Tag),
        })
        return
      }
      callback.receive('NodeTagAdded', {
        Scene: SceneInstance.wrap(
          checkSdkReturn(
            data.GetPtr('Scene'),
            'NodeTagAddedEventData:GetPtr .emmylua/Events.d.lua:1553 #1',
            { kind: 'Scene', classes: ['Scene'] },
          ),
        ),
        Node: NodeInstance.wrap(
          checkSdkReturn(
            data.GetPtr('Node'),
            'NodeTagAddedEventData:GetPtr .emmylua/Events.d.lua:1554 #1',
            { kind: 'Node', classes: ['Node', 'Scene'] },
          ),
        ),
        Tag: checkSdkReturn(
          data.GetString('Tag'),
          'NodeTagAddedEventData:GetString .emmylua/Events.d.lua:1555 #1',
          { kind: 'string' },
        ),
      })
    }
    if (sender === undefined) Raw.SubscribeToEvent('NodeTagAdded', receive)
    else Raw.SubscribeToEvent(sender, 'NodeTagAdded', receive)
  },
  NodeTagRemoved: (callback, sender) => {
    const receive = function (this: void, _type: unknown, data: Raw.NodeTagRemovedEventData) {
      if (callback.kind === 'fields') {
        callback.receive('NodeTagRemoved', {
          Scene: {
            GetPtr: () => eventPointer(data.Scene, 'Scene'),
          },
          Node: {
            GetPtr: () => eventPointer(data.Node, 'Node'),
          },
          Tag: VariantWithString.wrap(data.Tag),
        })
        return
      }
      callback.receive('NodeTagRemoved', {
        Scene: SceneInstance.wrap(
          checkSdkReturn(
            data.GetPtr('Scene'),
            'NodeTagRemovedEventData:GetPtr .emmylua/Events.d.lua:1562 #1',
            { kind: 'Scene', classes: ['Scene'] },
          ),
        ),
        Node: NodeInstance.wrap(
          checkSdkReturn(
            data.GetPtr('Node'),
            'NodeTagRemovedEventData:GetPtr .emmylua/Events.d.lua:1563 #1',
            { kind: 'Node', classes: ['Node', 'Scene'] },
          ),
        ),
        Tag: checkSdkReturn(
          data.GetString('Tag'),
          'NodeTagRemovedEventData:GetString .emmylua/Events.d.lua:1564 #1',
          { kind: 'string' },
        ),
      })
    }
    if (sender === undefined) Raw.SubscribeToEvent('NodeTagRemoved', receive)
    else Raw.SubscribeToEvent(sender, 'NodeTagRemoved', receive)
  },
  NodeUpdateContact2D: (callback, sender) => {
    const receive = function (this: void, _type: unknown, data: Raw.NodeUpdateContact2DEventData) {
      if (callback.kind === 'fields') {
        callback.receive('NodeUpdateContact2D', {
          Body: {
            GetPtr: () => eventPointer(data.Body, 'RigidBody2D'),
          },
          OtherNode: {
            GetPtr: () => eventPointer(data.OtherNode, 'Node'),
          },
          OtherBody: {
            GetPtr: () => eventPointer(data.OtherBody, 'RigidBody2D'),
          },
          Contacts: VariantWithBuffer.wrap(data.Contacts),
          Shape: {
            GetPtr: () => eventPointer(data.Shape, 'CollisionShape2D'),
          },
          OtherShape: {
            GetPtr: () => eventPointer(data.OtherShape, 'CollisionShape2D'),
          },
          Enabled: VariantWithBool.wrap(data.Enabled),
        })
        return
      }
      callback.receive('NodeUpdateContact2D', {
        Body: RigidBody2DInstance.wrap(
          checkSdkReturn(
            data.GetPtr('Body'),
            'NodeUpdateContact2DEventData:GetPtr .emmylua/Events.d.lua:1577 #1',
            { kind: 'RigidBody2D', classes: ['RigidBody2D'] },
          ),
        ),
        OtherNode: NodeInstance.wrap(
          checkSdkReturn(
            data.GetPtr('OtherNode'),
            'NodeUpdateContact2DEventData:GetPtr .emmylua/Events.d.lua:1578 #1',
            { kind: 'Node', classes: ['Node', 'Scene'] },
          ),
        ),
        OtherBody: RigidBody2DInstance.wrap(
          checkSdkReturn(
            data.GetPtr('OtherBody'),
            'NodeUpdateContact2DEventData:GetPtr .emmylua/Events.d.lua:1579 #1',
            { kind: 'RigidBody2D', classes: ['RigidBody2D'] },
          ),
        ),
        Contacts: VectorBufferInstance.wrap(
          checkSdkReturn(
            data.GetBuffer('Contacts'),
            'NodeUpdateContact2DEventData:GetBuffer .emmylua/Events.d.lua:1576 #1',
            { kind: 'VectorBuffer', classes: ['VectorBuffer'] },
          ),
        ),
        Shape: CollisionShape2DInstance.wrap(
          checkSdkReturn(
            data.GetPtr('Shape'),
            'NodeUpdateContact2DEventData:GetPtr .emmylua/Events.d.lua:1580 #1',
            {
              kind: 'CollisionShape2D',
              classes: [
                'CollisionShape2D',
                'CollisionBox2D',
                'CollisionChain2D',
                'CollisionCircle2D',
                'CollisionEdge2D',
                'CollisionPolygon2D',
              ],
            },
          ),
        ),
        OtherShape: CollisionShape2DInstance.wrap(
          checkSdkReturn(
            data.GetPtr('OtherShape'),
            'NodeUpdateContact2DEventData:GetPtr .emmylua/Events.d.lua:1581 #1',
            {
              kind: 'CollisionShape2D',
              classes: [
                'CollisionShape2D',
                'CollisionBox2D',
                'CollisionChain2D',
                'CollisionCircle2D',
                'CollisionEdge2D',
                'CollisionPolygon2D',
              ],
            },
          ),
        ),
        Enabled: checkSdkReturn(
          data.GetBool('Enabled'),
          'NodeUpdateContact2DEventData:GetBool .emmylua/Events.d.lua:1575 #1',
          { kind: 'boolean' },
        ),
      })
    }
    if (sender === undefined) Raw.SubscribeToEvent('NodeUpdateContact2D', receive)
    else Raw.SubscribeToEvent(sender, 'NodeUpdateContact2D', receive)
  },
  OrientationChanged: (callback, sender) => {
    const receive = function (this: void, _type: unknown, data: Raw.OrientationChangedEventData) {
      if (callback.kind === 'fields') {
        callback.receive('OrientationChanged', {
          Orientation: VariantWithInt.wrap(data.Orientation),
        })
        return
      }
      callback.receive('OrientationChanged', {
        Orientation: checkSdkReturn(
          data.GetInt('Orientation'),
          'OrientationChangedEventData:GetInt .emmylua/Events.d.lua:1586 #1',
          { kind: 'integer' },
        ),
      })
    }
    if (sender === undefined) Raw.SubscribeToEvent('OrientationChanged', receive)
    else Raw.SubscribeToEvent(sender, 'OrientationChanged', receive)
  },
  ParticleEffectFinished: (callback, sender) => {
    const receive = function (
      this: void,
      _type: unknown,
      data: Raw.ParticleEffectFinishedEventData,
    ) {
      if (callback.kind === 'fields') {
        callback.receive('ParticleEffectFinished', {
          Node: {
            GetPtr: () => eventPointer(data.Node, 'Node'),
          },
          Effect: {
            GetPtr: () => eventPointer(data.Effect, 'ParticleEffect'),
          },
        })
        return
      }
      callback.receive('ParticleEffectFinished', {
        Node: NodeInstance.wrap(
          checkSdkReturn(
            data.GetPtr('Node'),
            'ParticleEffectFinishedEventData:GetPtr .emmylua/Events.d.lua:1592 #1',
            { kind: 'Node', classes: ['Node', 'Scene'] },
          ),
        ),
        Effect: ParticleEffectInstance.wrap(
          checkSdkReturn(
            data.GetPtr('Effect'),
            'ParticleEffectFinishedEventData:GetPtr .emmylua/Events.d.lua:1593 #1',
            { kind: 'ParticleEffect', classes: ['ParticleEffect'] },
          ),
        ),
      })
    }
    if (sender === undefined) Raw.SubscribeToEvent('ParticleEffectFinished', receive)
    else Raw.SubscribeToEvent(sender, 'ParticleEffectFinished', receive)
  },
  ParticlesDuration: (callback, sender) => {
    const receive = function (this: void, _type: unknown, data: Raw.ParticlesDurationEventData) {
      if (callback.kind === 'fields') {
        callback.receive('ParticlesDuration', {
          Node: {
            GetPtr: () => eventPointer(data.Node, 'Node'),
          },
          Effect: {
            GetPtr: () => eventPointer(data.Effect, 'ParticleEffect2D'),
          },
        })
        return
      }
      callback.receive('ParticlesDuration', {
        Node: NodeInstance.wrap(
          checkSdkReturn(
            data.GetPtr('Node'),
            'ParticlesDurationEventData:GetPtr .emmylua/Events.d.lua:1599 #1',
            { kind: 'Node', classes: ['Node', 'Scene'] },
          ),
        ),
        Effect: ParticleEffect2DInstance.wrap(
          checkSdkReturn(
            data.GetPtr('Effect'),
            'ParticlesDurationEventData:GetPtr .emmylua/Events.d.lua:1600 #1',
            { kind: 'ParticleEffect2D', classes: ['ParticleEffect2D'] },
          ),
        ),
      })
    }
    if (sender === undefined) Raw.SubscribeToEvent('ParticlesDuration', receive)
    else Raw.SubscribeToEvent(sender, 'ParticlesDuration', receive)
  },
  ParticlesEnd: (callback, sender) => {
    const receive = function (this: void, _type: unknown, data: Raw.ParticlesEndEventData) {
      if (callback.kind === 'fields') {
        callback.receive('ParticlesEnd', {
          Node: {
            GetPtr: () => eventPointer(data.Node, 'Node'),
          },
          Effect: {
            GetPtr: () => eventPointer(data.Effect, 'ParticleEffect2D'),
          },
        })
        return
      }
      callback.receive('ParticlesEnd', {
        Node: NodeInstance.wrap(
          checkSdkReturn(
            data.GetPtr('Node'),
            'ParticlesEndEventData:GetPtr .emmylua/Events.d.lua:1606 #1',
            { kind: 'Node', classes: ['Node', 'Scene'] },
          ),
        ),
        Effect: ParticleEffect2DInstance.wrap(
          checkSdkReturn(
            data.GetPtr('Effect'),
            'ParticlesEndEventData:GetPtr .emmylua/Events.d.lua:1607 #1',
            { kind: 'ParticleEffect2D', classes: ['ParticleEffect2D'] },
          ),
        ),
      })
    }
    if (sender === undefined) Raw.SubscribeToEvent('ParticlesEnd', receive)
    else Raw.SubscribeToEvent(sender, 'ParticlesEnd', receive)
  },
  PhysicsBeginContact2D: (callback, sender) => {
    const receive = function (
      this: void,
      _type: unknown,
      data: Raw.PhysicsBeginContact2DEventData,
    ) {
      if (callback.kind === 'fields') {
        callback.receive('PhysicsBeginContact2D', {
          World: {
            GetPtr: () => eventPointer(data.World, 'PhysicsWorld2D'),
          },
          BodyA: {
            GetPtr: () => eventPointer(data.BodyA, 'RigidBody2D'),
          },
          BodyB: {
            GetPtr: () => eventPointer(data.BodyB, 'RigidBody2D'),
          },
          NodeA: {
            GetPtr: () => eventPointer(data.NodeA, 'Node'),
          },
          NodeB: {
            GetPtr: () => eventPointer(data.NodeB, 'Node'),
          },
          Contacts: VariantWithBuffer.wrap(data.Contacts),
          ShapeA: {
            GetPtr: () => eventPointer(data.ShapeA, 'CollisionShape2D'),
          },
          ShapeB: {
            GetPtr: () => eventPointer(data.ShapeB, 'CollisionShape2D'),
          },
        })
        return
      }
      callback.receive('PhysicsBeginContact2D', {
        World: PhysicsWorld2DInstance.wrap(
          checkSdkReturn(
            data.GetPtr('World'),
            'PhysicsBeginContact2DEventData:GetPtr .emmylua/Events.d.lua:1620 #1',
            { kind: 'PhysicsWorld2D', classes: ['PhysicsWorld2D'] },
          ),
        ),
        BodyA: RigidBody2DInstance.wrap(
          checkSdkReturn(
            data.GetPtr('BodyA'),
            'PhysicsBeginContact2DEventData:GetPtr .emmylua/Events.d.lua:1621 #1',
            { kind: 'RigidBody2D', classes: ['RigidBody2D'] },
          ),
        ),
        BodyB: RigidBody2DInstance.wrap(
          checkSdkReturn(
            data.GetPtr('BodyB'),
            'PhysicsBeginContact2DEventData:GetPtr .emmylua/Events.d.lua:1622 #1',
            { kind: 'RigidBody2D', classes: ['RigidBody2D'] },
          ),
        ),
        NodeA: NodeInstance.wrap(
          checkSdkReturn(
            data.GetPtr('NodeA'),
            'PhysicsBeginContact2DEventData:GetPtr .emmylua/Events.d.lua:1623 #1',
            { kind: 'Node', classes: ['Node', 'Scene'] },
          ),
        ),
        NodeB: NodeInstance.wrap(
          checkSdkReturn(
            data.GetPtr('NodeB'),
            'PhysicsBeginContact2DEventData:GetPtr .emmylua/Events.d.lua:1624 #1',
            { kind: 'Node', classes: ['Node', 'Scene'] },
          ),
        ),
        Contacts: VectorBufferInstance.wrap(
          checkSdkReturn(
            data.GetBuffer('Contacts'),
            'PhysicsBeginContact2DEventData:GetBuffer .emmylua/Events.d.lua:1619 #1',
            { kind: 'VectorBuffer', classes: ['VectorBuffer'] },
          ),
        ),
        ShapeA: CollisionShape2DInstance.wrap(
          checkSdkReturn(
            data.GetPtr('ShapeA'),
            'PhysicsBeginContact2DEventData:GetPtr .emmylua/Events.d.lua:1625 #1',
            {
              kind: 'CollisionShape2D',
              classes: [
                'CollisionShape2D',
                'CollisionBox2D',
                'CollisionChain2D',
                'CollisionCircle2D',
                'CollisionEdge2D',
                'CollisionPolygon2D',
              ],
            },
          ),
        ),
        ShapeB: CollisionShape2DInstance.wrap(
          checkSdkReturn(
            data.GetPtr('ShapeB'),
            'PhysicsBeginContact2DEventData:GetPtr .emmylua/Events.d.lua:1626 #1',
            {
              kind: 'CollisionShape2D',
              classes: [
                'CollisionShape2D',
                'CollisionBox2D',
                'CollisionChain2D',
                'CollisionCircle2D',
                'CollisionEdge2D',
                'CollisionPolygon2D',
              ],
            },
          ),
        ),
      })
    }
    if (sender === undefined) Raw.SubscribeToEvent('PhysicsBeginContact2D', receive)
    else Raw.SubscribeToEvent(sender, 'PhysicsBeginContact2D', receive)
  },
  PhysicsCollision: (callback, sender) => {
    const receive = function (this: void, _type: unknown, data: Raw.PhysicsCollisionEventData) {
      if (callback.kind === 'fields') {
        callback.receive('PhysicsCollision', {
          World: {
            GetPtr: () => eventPointer(data.World, 'PhysicsWorld'),
          },
          NodeA: {
            GetPtr: () => eventPointer(data.NodeA, 'Node'),
          },
          NodeB: {
            GetPtr: () => eventPointer(data.NodeB, 'Node'),
          },
          BodyA: {
            GetPtr: () => eventPointer(data.BodyA, 'RigidBody'),
          },
          BodyB: {
            GetPtr: () => eventPointer(data.BodyB, 'RigidBody'),
          },
          Trigger: VariantWithBool.wrap(data.Trigger),
          Contacts: VariantWithBuffer.wrap(data.Contacts),
        })
        return
      }
      callback.receive('PhysicsCollision', {
        World: PhysicsWorldInstance.wrap(
          checkSdkReturn(
            data.GetPtr('World'),
            'PhysicsCollisionEventData:GetPtr .emmylua/Events.d.lua:1639 #1',
            { kind: 'PhysicsWorld', classes: ['PhysicsWorld'] },
          ),
        ),
        NodeA: NodeInstance.wrap(
          checkSdkReturn(
            data.GetPtr('NodeA'),
            'PhysicsCollisionEventData:GetPtr .emmylua/Events.d.lua:1640 #1',
            { kind: 'Node', classes: ['Node', 'Scene'] },
          ),
        ),
        NodeB: NodeInstance.wrap(
          checkSdkReturn(
            data.GetPtr('NodeB'),
            'PhysicsCollisionEventData:GetPtr .emmylua/Events.d.lua:1641 #1',
            { kind: 'Node', classes: ['Node', 'Scene'] },
          ),
        ),
        BodyA: RigidBodyInstance.wrap(
          checkSdkReturn(
            data.GetPtr('BodyA'),
            'PhysicsCollisionEventData:GetPtr .emmylua/Events.d.lua:1642 #1',
            { kind: 'RigidBody', classes: ['RigidBody'] },
          ),
        ),
        BodyB: RigidBodyInstance.wrap(
          checkSdkReturn(
            data.GetPtr('BodyB'),
            'PhysicsCollisionEventData:GetPtr .emmylua/Events.d.lua:1643 #1',
            { kind: 'RigidBody', classes: ['RigidBody'] },
          ),
        ),
        Trigger: checkSdkReturn(
          data.GetBool('Trigger'),
          'PhysicsCollisionEventData:GetBool .emmylua/Events.d.lua:1637 #1',
          { kind: 'boolean' },
        ),
        Contacts: VectorBufferInstance.wrap(
          checkSdkReturn(
            data.GetBuffer('Contacts'),
            'PhysicsCollisionEventData:GetBuffer .emmylua/Events.d.lua:1638 #1',
            { kind: 'VectorBuffer', classes: ['VectorBuffer'] },
          ),
        ),
      })
    }
    if (sender === undefined) Raw.SubscribeToEvent('PhysicsCollision', receive)
    else Raw.SubscribeToEvent(sender, 'PhysicsCollision', receive)
  },
  PhysicsCollisionEnd: (callback, sender) => {
    const receive = function (this: void, _type: unknown, data: Raw.PhysicsCollisionEndEventData) {
      if (callback.kind === 'fields') {
        callback.receive('PhysicsCollisionEnd', {
          World: {
            GetPtr: () => eventPointer(data.World, 'PhysicsWorld'),
          },
          NodeA: {
            GetPtr: () => eventPointer(data.NodeA, 'Node'),
          },
          NodeB: {
            GetPtr: () => eventPointer(data.NodeB, 'Node'),
          },
          BodyA: {
            GetPtr: () => eventPointer(data.BodyA, 'RigidBody'),
          },
          BodyB: {
            GetPtr: () => eventPointer(data.BodyB, 'RigidBody'),
          },
          Trigger: VariantWithBool.wrap(data.Trigger),
        })
        return
      }
      callback.receive('PhysicsCollisionEnd', {
        World: PhysicsWorldInstance.wrap(
          checkSdkReturn(
            data.GetPtr('World'),
            'PhysicsCollisionEndEventData:GetPtr .emmylua/Events.d.lua:1654 #1',
            { kind: 'PhysicsWorld', classes: ['PhysicsWorld'] },
          ),
        ),
        NodeA: NodeInstance.wrap(
          checkSdkReturn(
            data.GetPtr('NodeA'),
            'PhysicsCollisionEndEventData:GetPtr .emmylua/Events.d.lua:1655 #1',
            { kind: 'Node', classes: ['Node', 'Scene'] },
          ),
        ),
        NodeB: NodeInstance.wrap(
          checkSdkReturn(
            data.GetPtr('NodeB'),
            'PhysicsCollisionEndEventData:GetPtr .emmylua/Events.d.lua:1656 #1',
            { kind: 'Node', classes: ['Node', 'Scene'] },
          ),
        ),
        BodyA: RigidBodyInstance.wrap(
          checkSdkReturn(
            data.GetPtr('BodyA'),
            'PhysicsCollisionEndEventData:GetPtr .emmylua/Events.d.lua:1657 #1',
            { kind: 'RigidBody', classes: ['RigidBody'] },
          ),
        ),
        BodyB: RigidBodyInstance.wrap(
          checkSdkReturn(
            data.GetPtr('BodyB'),
            'PhysicsCollisionEndEventData:GetPtr .emmylua/Events.d.lua:1658 #1',
            { kind: 'RigidBody', classes: ['RigidBody'] },
          ),
        ),
        Trigger: checkSdkReturn(
          data.GetBool('Trigger'),
          'PhysicsCollisionEndEventData:GetBool .emmylua/Events.d.lua:1653 #1',
          { kind: 'boolean' },
        ),
      })
    }
    if (sender === undefined) Raw.SubscribeToEvent('PhysicsCollisionEnd', receive)
    else Raw.SubscribeToEvent(sender, 'PhysicsCollisionEnd', receive)
  },
  PhysicsCollisionStart: (callback, sender) => {
    const receive = function (
      this: void,
      _type: unknown,
      data: Raw.PhysicsCollisionStartEventData,
    ) {
      if (callback.kind === 'fields') {
        callback.receive('PhysicsCollisionStart', {
          World: {
            GetPtr: () => eventPointer(data.World, 'PhysicsWorld'),
          },
          NodeA: {
            GetPtr: () => eventPointer(data.NodeA, 'Node'),
          },
          NodeB: {
            GetPtr: () => eventPointer(data.NodeB, 'Node'),
          },
          BodyA: {
            GetPtr: () => eventPointer(data.BodyA, 'RigidBody'),
          },
          BodyB: {
            GetPtr: () => eventPointer(data.BodyB, 'RigidBody'),
          },
          Trigger: VariantWithBool.wrap(data.Trigger),
          Contacts: VariantWithBuffer.wrap(data.Contacts),
        })
        return
      }
      callback.receive('PhysicsCollisionStart', {
        World: PhysicsWorldInstance.wrap(
          checkSdkReturn(
            data.GetPtr('World'),
            'PhysicsCollisionStartEventData:GetPtr .emmylua/Events.d.lua:1671 #1',
            { kind: 'PhysicsWorld', classes: ['PhysicsWorld'] },
          ),
        ),
        NodeA: NodeInstance.wrap(
          checkSdkReturn(
            data.GetPtr('NodeA'),
            'PhysicsCollisionStartEventData:GetPtr .emmylua/Events.d.lua:1672 #1',
            { kind: 'Node', classes: ['Node', 'Scene'] },
          ),
        ),
        NodeB: NodeInstance.wrap(
          checkSdkReturn(
            data.GetPtr('NodeB'),
            'PhysicsCollisionStartEventData:GetPtr .emmylua/Events.d.lua:1673 #1',
            { kind: 'Node', classes: ['Node', 'Scene'] },
          ),
        ),
        BodyA: RigidBodyInstance.wrap(
          checkSdkReturn(
            data.GetPtr('BodyA'),
            'PhysicsCollisionStartEventData:GetPtr .emmylua/Events.d.lua:1674 #1',
            { kind: 'RigidBody', classes: ['RigidBody'] },
          ),
        ),
        BodyB: RigidBodyInstance.wrap(
          checkSdkReturn(
            data.GetPtr('BodyB'),
            'PhysicsCollisionStartEventData:GetPtr .emmylua/Events.d.lua:1675 #1',
            { kind: 'RigidBody', classes: ['RigidBody'] },
          ),
        ),
        Trigger: checkSdkReturn(
          data.GetBool('Trigger'),
          'PhysicsCollisionStartEventData:GetBool .emmylua/Events.d.lua:1669 #1',
          { kind: 'boolean' },
        ),
        Contacts: VectorBufferInstance.wrap(
          checkSdkReturn(
            data.GetBuffer('Contacts'),
            'PhysicsCollisionStartEventData:GetBuffer .emmylua/Events.d.lua:1670 #1',
            { kind: 'VectorBuffer', classes: ['VectorBuffer'] },
          ),
        ),
      })
    }
    if (sender === undefined) Raw.SubscribeToEvent('PhysicsCollisionStart', receive)
    else Raw.SubscribeToEvent(sender, 'PhysicsCollisionStart', receive)
  },
  PhysicsEndContact2D: (callback, sender) => {
    const receive = function (this: void, _type: unknown, data: Raw.PhysicsEndContact2DEventData) {
      if (callback.kind === 'fields') {
        callback.receive('PhysicsEndContact2D', {
          World: {
            GetPtr: () => eventPointer(data.World, 'PhysicsWorld2D'),
          },
          BodyA: {
            GetPtr: () => eventPointer(data.BodyA, 'RigidBody2D'),
          },
          BodyB: {
            GetPtr: () => eventPointer(data.BodyB, 'RigidBody2D'),
          },
          NodeA: {
            GetPtr: () => eventPointer(data.NodeA, 'Node'),
          },
          NodeB: {
            GetPtr: () => eventPointer(data.NodeB, 'Node'),
          },
          Contacts: VariantWithBuffer.wrap(data.Contacts),
          ShapeA: {
            GetPtr: () => eventPointer(data.ShapeA, 'CollisionShape2D'),
          },
          ShapeB: {
            GetPtr: () => eventPointer(data.ShapeB, 'CollisionShape2D'),
          },
        })
        return
      }
      callback.receive('PhysicsEndContact2D', {
        World: PhysicsWorld2DInstance.wrap(
          checkSdkReturn(
            data.GetPtr('World'),
            'PhysicsEndContact2DEventData:GetPtr .emmylua/Events.d.lua:1688 #1',
            { kind: 'PhysicsWorld2D', classes: ['PhysicsWorld2D'] },
          ),
        ),
        BodyA: RigidBody2DInstance.wrap(
          checkSdkReturn(
            data.GetPtr('BodyA'),
            'PhysicsEndContact2DEventData:GetPtr .emmylua/Events.d.lua:1689 #1',
            { kind: 'RigidBody2D', classes: ['RigidBody2D'] },
          ),
        ),
        BodyB: RigidBody2DInstance.wrap(
          checkSdkReturn(
            data.GetPtr('BodyB'),
            'PhysicsEndContact2DEventData:GetPtr .emmylua/Events.d.lua:1690 #1',
            { kind: 'RigidBody2D', classes: ['RigidBody2D'] },
          ),
        ),
        NodeA: NodeInstance.wrap(
          checkSdkReturn(
            data.GetPtr('NodeA'),
            'PhysicsEndContact2DEventData:GetPtr .emmylua/Events.d.lua:1691 #1',
            { kind: 'Node', classes: ['Node', 'Scene'] },
          ),
        ),
        NodeB: NodeInstance.wrap(
          checkSdkReturn(
            data.GetPtr('NodeB'),
            'PhysicsEndContact2DEventData:GetPtr .emmylua/Events.d.lua:1692 #1',
            { kind: 'Node', classes: ['Node', 'Scene'] },
          ),
        ),
        Contacts: VectorBufferInstance.wrap(
          checkSdkReturn(
            data.GetBuffer('Contacts'),
            'PhysicsEndContact2DEventData:GetBuffer .emmylua/Events.d.lua:1687 #1',
            { kind: 'VectorBuffer', classes: ['VectorBuffer'] },
          ),
        ),
        ShapeA: CollisionShape2DInstance.wrap(
          checkSdkReturn(
            data.GetPtr('ShapeA'),
            'PhysicsEndContact2DEventData:GetPtr .emmylua/Events.d.lua:1693 #1',
            {
              kind: 'CollisionShape2D',
              classes: [
                'CollisionShape2D',
                'CollisionBox2D',
                'CollisionChain2D',
                'CollisionCircle2D',
                'CollisionEdge2D',
                'CollisionPolygon2D',
              ],
            },
          ),
        ),
        ShapeB: CollisionShape2DInstance.wrap(
          checkSdkReturn(
            data.GetPtr('ShapeB'),
            'PhysicsEndContact2DEventData:GetPtr .emmylua/Events.d.lua:1694 #1',
            {
              kind: 'CollisionShape2D',
              classes: [
                'CollisionShape2D',
                'CollisionBox2D',
                'CollisionChain2D',
                'CollisionCircle2D',
                'CollisionEdge2D',
                'CollisionPolygon2D',
              ],
            },
          ),
        ),
      })
    }
    if (sender === undefined) Raw.SubscribeToEvent('PhysicsEndContact2D', receive)
    else Raw.SubscribeToEvent(sender, 'PhysicsEndContact2D', receive)
  },
  PhysicsMotionStates: (callback, sender) => {
    const receive = function (this: void, _type: unknown, data: Raw.PhysicsMotionStatesEventData) {
      if (callback.kind === 'fields') {
        callback.receive('PhysicsMotionStates', {
          World: {
            GetPtr: () => eventPointer(data.World, 'PhysicsWorld'),
          },
          TimeStep: VariantWithFloat.wrap(data.TimeStep),
          FrameNumber: VariantWithInt.wrap(data.FrameNumber),
        })
        return
      }
      callback.receive('PhysicsMotionStates', {
        World: PhysicsWorldInstance.wrap(
          checkSdkReturn(
            data.GetPtr('World'),
            'PhysicsMotionStatesEventData:GetPtr .emmylua/Events.d.lua:1703 #1',
            { kind: 'PhysicsWorld', classes: ['PhysicsWorld'] },
          ),
        ),
        TimeStep: checkSdkReturn(
          data.GetFloat('TimeStep'),
          'PhysicsMotionStatesEventData:GetFloat .emmylua/Events.d.lua:1701 #1',
          { kind: 'number' },
        ),
        FrameNumber: checkSdkReturn(
          data.GetInt('FrameNumber'),
          'PhysicsMotionStatesEventData:GetInt .emmylua/Events.d.lua:1702 #1',
          { kind: 'integer' },
        ),
      })
    }
    if (sender === undefined) Raw.SubscribeToEvent('PhysicsMotionStates', receive)
    else Raw.SubscribeToEvent(sender, 'PhysicsMotionStates', receive)
  },
  PhysicsPostStep: (callback, sender) => {
    const receive = function (this: void, _type: unknown, data: Raw.PhysicsPostStepEventData) {
      if (callback.kind === 'fields') {
        callback.receive('PhysicsPostStep', {
          World: {
            GetPtr: () => eventPointer(data.World, 'PhysicsWorld'),
          },
          TimeStep: VariantWithFloat.wrap(data.TimeStep),
          FrameNumber: VariantWithInt.wrap(data.FrameNumber),
        })
        return
      }
      callback.receive('PhysicsPostStep', {
        World: PhysicsWorldInstance.wrap(
          checkSdkReturn(
            data.GetPtr('World'),
            'PhysicsPostStepEventData:GetPtr .emmylua/Events.d.lua:1712 #1',
            { kind: 'PhysicsWorld', classes: ['PhysicsWorld'] },
          ),
        ),
        TimeStep: checkSdkReturn(
          data.GetFloat('TimeStep'),
          'PhysicsPostStepEventData:GetFloat .emmylua/Events.d.lua:1710 #1',
          { kind: 'number' },
        ),
        FrameNumber: checkSdkReturn(
          data.GetInt('FrameNumber'),
          'PhysicsPostStepEventData:GetInt .emmylua/Events.d.lua:1711 #1',
          { kind: 'integer' },
        ),
      })
    }
    if (sender === undefined) Raw.SubscribeToEvent('PhysicsPostStep', receive)
    else Raw.SubscribeToEvent(sender, 'PhysicsPostStep', receive)
  },
  PhysicsPreStep: (callback, sender) => {
    const receive = function (this: void, _type: unknown, data: Raw.PhysicsPreStepEventData) {
      if (callback.kind === 'fields') {
        callback.receive('PhysicsPreStep', {
          World: {
            GetPtr: () => eventPointer(data.World, 'PhysicsWorld'),
          },
          TimeStep: VariantWithFloat.wrap(data.TimeStep),
          FrameNumber: VariantWithInt.wrap(data.FrameNumber),
        })
        return
      }
      callback.receive('PhysicsPreStep', {
        World: PhysicsWorldInstance.wrap(
          checkSdkReturn(
            data.GetPtr('World'),
            'PhysicsPreStepEventData:GetPtr .emmylua/Events.d.lua:1721 #1',
            { kind: 'PhysicsWorld', classes: ['PhysicsWorld'] },
          ),
        ),
        TimeStep: checkSdkReturn(
          data.GetFloat('TimeStep'),
          'PhysicsPreStepEventData:GetFloat .emmylua/Events.d.lua:1719 #1',
          { kind: 'number' },
        ),
        FrameNumber: checkSdkReturn(
          data.GetInt('FrameNumber'),
          'PhysicsPreStepEventData:GetInt .emmylua/Events.d.lua:1720 #1',
          { kind: 'integer' },
        ),
      })
    }
    if (sender === undefined) Raw.SubscribeToEvent('PhysicsPreStep', receive)
    else Raw.SubscribeToEvent(sender, 'PhysicsPreStep', receive)
  },
  PhysicsUpdateContact2D: (callback, sender) => {
    const receive = function (
      this: void,
      _type: unknown,
      data: Raw.PhysicsUpdateContact2DEventData,
    ) {
      if (callback.kind === 'fields') {
        callback.receive('PhysicsUpdateContact2D', {
          World: {
            GetPtr: () => eventPointer(data.World, 'PhysicsWorld2D'),
          },
          BodyA: {
            GetPtr: () => eventPointer(data.BodyA, 'RigidBody2D'),
          },
          BodyB: {
            GetPtr: () => eventPointer(data.BodyB, 'RigidBody2D'),
          },
          NodeA: {
            GetPtr: () => eventPointer(data.NodeA, 'Node'),
          },
          NodeB: {
            GetPtr: () => eventPointer(data.NodeB, 'Node'),
          },
          Contacts: VariantWithBuffer.wrap(data.Contacts),
          ShapeA: {
            GetPtr: () => eventPointer(data.ShapeA, 'CollisionShape2D'),
          },
          ShapeB: {
            GetPtr: () => eventPointer(data.ShapeB, 'CollisionShape2D'),
          },
          Enabled: VariantWithBool.wrap(data.Enabled),
        })
        return
      }
      callback.receive('PhysicsUpdateContact2D', {
        World: PhysicsWorld2DInstance.wrap(
          checkSdkReturn(
            data.GetPtr('World'),
            'PhysicsUpdateContact2DEventData:GetPtr .emmylua/Events.d.lua:1736 #1',
            { kind: 'PhysicsWorld2D', classes: ['PhysicsWorld2D'] },
          ),
        ),
        BodyA: RigidBody2DInstance.wrap(
          checkSdkReturn(
            data.GetPtr('BodyA'),
            'PhysicsUpdateContact2DEventData:GetPtr .emmylua/Events.d.lua:1737 #1',
            { kind: 'RigidBody2D', classes: ['RigidBody2D'] },
          ),
        ),
        BodyB: RigidBody2DInstance.wrap(
          checkSdkReturn(
            data.GetPtr('BodyB'),
            'PhysicsUpdateContact2DEventData:GetPtr .emmylua/Events.d.lua:1738 #1',
            { kind: 'RigidBody2D', classes: ['RigidBody2D'] },
          ),
        ),
        NodeA: NodeInstance.wrap(
          checkSdkReturn(
            data.GetPtr('NodeA'),
            'PhysicsUpdateContact2DEventData:GetPtr .emmylua/Events.d.lua:1739 #1',
            { kind: 'Node', classes: ['Node', 'Scene'] },
          ),
        ),
        NodeB: NodeInstance.wrap(
          checkSdkReturn(
            data.GetPtr('NodeB'),
            'PhysicsUpdateContact2DEventData:GetPtr .emmylua/Events.d.lua:1740 #1',
            { kind: 'Node', classes: ['Node', 'Scene'] },
          ),
        ),
        Contacts: VectorBufferInstance.wrap(
          checkSdkReturn(
            data.GetBuffer('Contacts'),
            'PhysicsUpdateContact2DEventData:GetBuffer .emmylua/Events.d.lua:1735 #1',
            { kind: 'VectorBuffer', classes: ['VectorBuffer'] },
          ),
        ),
        ShapeA: CollisionShape2DInstance.wrap(
          checkSdkReturn(
            data.GetPtr('ShapeA'),
            'PhysicsUpdateContact2DEventData:GetPtr .emmylua/Events.d.lua:1741 #1',
            {
              kind: 'CollisionShape2D',
              classes: [
                'CollisionShape2D',
                'CollisionBox2D',
                'CollisionChain2D',
                'CollisionCircle2D',
                'CollisionEdge2D',
                'CollisionPolygon2D',
              ],
            },
          ),
        ),
        ShapeB: CollisionShape2DInstance.wrap(
          checkSdkReturn(
            data.GetPtr('ShapeB'),
            'PhysicsUpdateContact2DEventData:GetPtr .emmylua/Events.d.lua:1742 #1',
            {
              kind: 'CollisionShape2D',
              classes: [
                'CollisionShape2D',
                'CollisionBox2D',
                'CollisionChain2D',
                'CollisionCircle2D',
                'CollisionEdge2D',
                'CollisionPolygon2D',
              ],
            },
          ),
        ),
        Enabled: checkSdkReturn(
          data.GetBool('Enabled'),
          'PhysicsUpdateContact2DEventData:GetBool .emmylua/Events.d.lua:1734 #1',
          { kind: 'boolean' },
        ),
      })
    }
    if (sender === undefined) Raw.SubscribeToEvent('PhysicsUpdateContact2D', receive)
    else Raw.SubscribeToEvent(sender, 'PhysicsUpdateContact2D', receive)
  },
  PlayerSessionDisconnected: (callback, sender) => {
    const receive = function (
      this: void,
      _type: unknown,
      data: Raw.PlayerSessionDisconnectedEventData,
    ) {
      if (callback.kind === 'fields') {
        callback.receive('PlayerSessionDisconnected', {
          Connection: {
            GetPtr: () => eventPointer(data.Connection, 'Connection'),
          },
          UserId: VariantWithInt64.wrap(data.UserId),
          ReconnectTimeout: VariantWithFloat.wrap(data.ReconnectTimeout),
        })
        return
      }
      callback.receive('PlayerSessionDisconnected', {
        Connection: ConnectionInstance.wrap(
          checkSdkReturn(
            data.GetPtr('Connection'),
            'PlayerSessionDisconnectedEventData:GetPtr .emmylua/Events.d.lua:1751 #1',
            { kind: 'Connection', classes: ['Connection'] },
          ),
        ),
        UserId: checkSdkReturn(
          data.GetInt64('UserId'),
          'PlayerSessionDisconnectedEventData:GetInt64 .emmylua/Events.d.lua:1750 #1',
          { kind: 'integer' },
        ),
        ReconnectTimeout: checkSdkReturn(
          data.GetFloat('ReconnectTimeout'),
          'PlayerSessionDisconnectedEventData:GetFloat .emmylua/Events.d.lua:1749 #1',
          { kind: 'number' },
        ),
      })
    }
    if (sender === undefined) Raw.SubscribeToEvent('PlayerSessionDisconnected', receive)
    else Raw.SubscribeToEvent(sender, 'PlayerSessionDisconnected', receive)
  },
  PlayerSessionJoined: (callback, sender) => {
    const receive = function (this: void, _type: unknown, data: Raw.PlayerSessionJoinedEventData) {
      if (callback.kind === 'fields') {
        callback.receive('PlayerSessionJoined', {
          Connection: {
            GetPtr: () => eventPointer(data.Connection, 'Connection'),
          },
          UserId: VariantWithInt64.wrap(data.UserId),
        })
        return
      }
      callback.receive('PlayerSessionJoined', {
        Connection: ConnectionInstance.wrap(
          checkSdkReturn(
            data.GetPtr('Connection'),
            'PlayerSessionJoinedEventData:GetPtr .emmylua/Events.d.lua:1758 #1',
            { kind: 'Connection', classes: ['Connection'] },
          ),
        ),
        UserId: checkSdkReturn(
          data.GetInt64('UserId'),
          'PlayerSessionJoinedEventData:GetInt64 .emmylua/Events.d.lua:1757 #1',
          { kind: 'integer' },
        ),
      })
    }
    if (sender === undefined) Raw.SubscribeToEvent('PlayerSessionJoined', receive)
    else Raw.SubscribeToEvent(sender, 'PlayerSessionJoined', receive)
  },
  PlayerSessionLeft: (callback, sender) => {
    const receive = function (this: void, _type: unknown, data: Raw.PlayerSessionLeftEventData) {
      if (callback.kind === 'fields') {
        callback.receive('PlayerSessionLeft', {
          UserId: VariantWithInt64.wrap(data.UserId),
          Reason: VariantWithString.wrap(data.Reason),
        })
        return
      }
      callback.receive('PlayerSessionLeft', {
        UserId: checkSdkReturn(
          data.GetInt64('UserId'),
          'PlayerSessionLeftEventData:GetInt64 .emmylua/Events.d.lua:1764 #1',
          { kind: 'integer' },
        ),
        Reason: checkSdkReturn(
          data.GetString('Reason'),
          'PlayerSessionLeftEventData:GetString .emmylua/Events.d.lua:1765 #1',
          { kind: 'string' },
        ),
      })
    }
    if (sender === undefined) Raw.SubscribeToEvent('PlayerSessionLeft', receive)
    else Raw.SubscribeToEvent(sender, 'PlayerSessionLeft', receive)
  },
  PlayerSessionReconnected: (callback, sender) => {
    const receive = function (
      this: void,
      _type: unknown,
      data: Raw.PlayerSessionReconnectedEventData,
    ) {
      if (callback.kind === 'fields') {
        callback.receive('PlayerSessionReconnected', {
          Connection: {
            GetPtr: () => eventPointer(data.Connection, 'Connection'),
          },
          UserId: VariantWithInt64.wrap(data.UserId),
        })
        return
      }
      callback.receive('PlayerSessionReconnected', {
        Connection: ConnectionInstance.wrap(
          checkSdkReturn(
            data.GetPtr('Connection'),
            'PlayerSessionReconnectedEventData:GetPtr .emmylua/Events.d.lua:1772 #1',
            { kind: 'Connection', classes: ['Connection'] },
          ),
        ),
        UserId: checkSdkReturn(
          data.GetInt64('UserId'),
          'PlayerSessionReconnectedEventData:GetInt64 .emmylua/Events.d.lua:1771 #1',
          { kind: 'integer' },
        ),
      })
    }
    if (sender === undefined) Raw.SubscribeToEvent('PlayerSessionReconnected', receive)
    else Raw.SubscribeToEvent(sender, 'PlayerSessionReconnected', receive)
  },
  Positioned: (callback, sender) => {
    const receive = function (this: void, _type: unknown, data: Raw.PositionedEventData) {
      if (callback.kind === 'fields') {
        callback.receive('Positioned', {
          Element: {
            GetPtr: () => eventPointer(data.Element, 'UIElement'),
          },
          X: VariantWithInt.wrap(data.X),
          Y: VariantWithInt.wrap(data.Y),
        })
        return
      }
      callback.receive('Positioned', {
        Element: UIElementInstance.wrap(
          checkSdkReturn(
            data.GetPtr('Element'),
            'PositionedEventData:GetPtr .emmylua/Events.d.lua:1781 #1',
            {
              kind: 'UIElement',
              classes: [
                'UIElement',
                'BorderImage',
                'Button',
                'CheckBox',
                'Cursor',
                'DropDownList',
                'LineEdit',
                'HierarchyContainer',
                'ListView',
                'Menu',
                'ProgressBar',
                'ScrollBar',
                'ScrollView',
                'Slider',
                'Sprite',
                'Text',
                'ToolTip',
                'UISelectable',
                'View3D',
                'Window',
              ],
            },
          ),
        ),
        X: checkSdkReturn(
          data.GetInt('X'),
          'PositionedEventData:GetInt .emmylua/Events.d.lua:1779 #1',
          { kind: 'integer' },
        ),
        Y: checkSdkReturn(
          data.GetInt('Y'),
          'PositionedEventData:GetInt .emmylua/Events.d.lua:1780 #1',
          { kind: 'integer' },
        ),
      })
    }
    if (sender === undefined) Raw.SubscribeToEvent('Positioned', receive)
    else Raw.SubscribeToEvent(sender, 'Positioned', receive)
  },
  PostPreRenderUI: (callback, sender) => {
    const receive = function (this: void) {
      callback.receive('PostPreRenderUI')
    }
    if (sender === undefined) Raw.SubscribeToEvent('PostPreRenderUI', receive)
    else Raw.SubscribeToEvent(sender, 'PostPreRenderUI', receive)
  },
  PostRenderUI: (callback, sender) => {
    const receive = function (this: void) {
      callback.receive('PostRenderUI')
    }
    if (sender === undefined) Raw.SubscribeToEvent('PostRenderUI', receive)
    else Raw.SubscribeToEvent(sender, 'PostRenderUI', receive)
  },
  PostRenderUpdate: (callback, sender) => {
    const receive = function (this: void, _type: unknown, data: Raw.PostRenderUpdateEventData) {
      if (callback.kind === 'fields') {
        callback.receive('PostRenderUpdate', { TimeStep: VariantWithFloat.wrap(data.TimeStep) })
        return
      }
      callback.receive('PostRenderUpdate', {
        TimeStep: checkSdkReturn(
          data.GetFloat('TimeStep'),
          'PostRenderUpdateEventData:GetFloat .emmylua/Events.d.lua:1792 #1',
          { kind: 'number' },
        ),
      })
    }
    if (sender === undefined) Raw.SubscribeToEvent('PostRenderUpdate', receive)
    else Raw.SubscribeToEvent(sender, 'PostRenderUpdate', receive)
  },
  PostUpdate: (callback, sender) => {
    const receive = function (this: void, _type: unknown, data: Raw.PostUpdateEventData) {
      if (callback.kind === 'fields') {
        callback.receive('PostUpdate', { TimeStep: VariantWithFloat.wrap(data.TimeStep) })
        return
      }
      callback.receive('PostUpdate', {
        TimeStep: checkSdkReturn(
          data.GetFloat('TimeStep'),
          'PostUpdateEventData:GetFloat .emmylua/Events.d.lua:1797 #1',
          { kind: 'number' },
        ),
      })
    }
    if (sender === undefined) Raw.SubscribeToEvent('PostUpdate', receive)
    else Raw.SubscribeToEvent(sender, 'PostUpdate', receive)
  },
  PreEndFrame: (callback, sender) => {
    const receive = function (this: void) {
      callback.receive('PreEndFrame')
    }
    if (sender === undefined) Raw.SubscribeToEvent('PreEndFrame', receive)
    else Raw.SubscribeToEvent(sender, 'PreEndFrame', receive)
  },
  PreRenderUI: (callback, sender) => {
    const receive = function (this: void) {
      callback.receive('PreRenderUI')
    }
    if (sender === undefined) Raw.SubscribeToEvent('PreRenderUI', receive)
    else Raw.SubscribeToEvent(sender, 'PreRenderUI', receive)
  },
  PreRenderUpdate: (callback, sender) => {
    const receive = function (this: void) {
      callback.receive('PreRenderUpdate')
    }
    if (sender === undefined) Raw.SubscribeToEvent('PreRenderUpdate', receive)
    else Raw.SubscribeToEvent(sender, 'PreRenderUpdate', receive)
  },
  Pressed: (callback, sender) => {
    const receive = function (this: void, _type: unknown, data: Raw.PressedEventData) {
      if (callback.kind === 'fields') {
        callback.receive('Pressed', {
          Element: {
            GetPtr: () => eventPointer(data.Element, 'UIElement'),
          },
        })
        return
      }
      callback.receive('Pressed', {
        Element: UIElementInstance.wrap(
          checkSdkReturn(
            data.GetPtr('Element'),
            'PressedEventData:GetPtr .emmylua/Events.d.lua:1811 #1',
            {
              kind: 'UIElement',
              classes: [
                'UIElement',
                'BorderImage',
                'Button',
                'CheckBox',
                'Cursor',
                'DropDownList',
                'LineEdit',
                'HierarchyContainer',
                'ListView',
                'Menu',
                'ProgressBar',
                'ScrollBar',
                'ScrollView',
                'Slider',
                'Sprite',
                'Text',
                'ToolTip',
                'UISelectable',
                'View3D',
                'Window',
              ],
            },
          ),
        ),
      })
    }
    if (sender === undefined) Raw.SubscribeToEvent('Pressed', receive)
    else Raw.SubscribeToEvent(sender, 'Pressed', receive)
  },
  ProgressBarChanged: (callback, sender) => {
    const receive = function (this: void, _type: unknown, data: Raw.ProgressBarChangedEventData) {
      if (callback.kind === 'fields') {
        callback.receive('ProgressBarChanged', {
          Element: {
            GetPtr: () => eventPointer(data.Element, 'UIElement'),
          },
          Value: VariantWithFloat.wrap(data.Value),
        })
        return
      }
      callback.receive('ProgressBarChanged', {
        Element: UIElementInstance.wrap(
          checkSdkReturn(
            data.GetPtr('Element'),
            'ProgressBarChangedEventData:GetPtr .emmylua/Events.d.lua:1818 #1',
            {
              kind: 'UIElement',
              classes: [
                'UIElement',
                'BorderImage',
                'Button',
                'CheckBox',
                'Cursor',
                'DropDownList',
                'LineEdit',
                'HierarchyContainer',
                'ListView',
                'Menu',
                'ProgressBar',
                'ScrollBar',
                'ScrollView',
                'Slider',
                'Sprite',
                'Text',
                'ToolTip',
                'UISelectable',
                'View3D',
                'Window',
              ],
            },
          ),
        ),
        Value: checkSdkReturn(
          data.GetFloat('Value'),
          'ProgressBarChangedEventData:GetFloat .emmylua/Events.d.lua:1817 #1',
          { kind: 'number' },
        ),
      })
    }
    if (sender === undefined) Raw.SubscribeToEvent('ProgressBarChanged', receive)
    else Raw.SubscribeToEvent(sender, 'ProgressBarChanged', receive)
  },
  Released: (callback, sender) => {
    const receive = function (this: void, _type: unknown, data: Raw.ReleasedEventData) {
      if (callback.kind === 'fields') {
        callback.receive('Released', {
          Element: {
            GetPtr: () => eventPointer(data.Element, 'UIElement'),
          },
        })
        return
      }
      callback.receive('Released', {
        Element: UIElementInstance.wrap(
          checkSdkReturn(
            data.GetPtr('Element'),
            'ReleasedEventData:GetPtr .emmylua/Events.d.lua:1823 #1',
            {
              kind: 'UIElement',
              classes: [
                'UIElement',
                'BorderImage',
                'Button',
                'CheckBox',
                'Cursor',
                'DropDownList',
                'LineEdit',
                'HierarchyContainer',
                'ListView',
                'Menu',
                'ProgressBar',
                'ScrollBar',
                'ScrollView',
                'Slider',
                'Sprite',
                'Text',
                'ToolTip',
                'UISelectable',
                'View3D',
                'Window',
              ],
            },
          ),
        ),
      })
    }
    if (sender === undefined) Raw.SubscribeToEvent('Released', receive)
    else Raw.SubscribeToEvent(sender, 'Released', receive)
  },
  ReloadFailed: (callback, sender) => {
    const receive = function (this: void) {
      callback.receive('ReloadFailed')
    }
    if (sender === undefined) Raw.SubscribeToEvent('ReloadFailed', receive)
    else Raw.SubscribeToEvent(sender, 'ReloadFailed', receive)
  },
  ReloadFinished: (callback, sender) => {
    const receive = function (this: void) {
      callback.receive('ReloadFinished')
    }
    if (sender === undefined) Raw.SubscribeToEvent('ReloadFinished', receive)
    else Raw.SubscribeToEvent(sender, 'ReloadFinished', receive)
  },
  ReloadStarted: (callback, sender) => {
    const receive = function (this: void) {
      callback.receive('ReloadStarted')
    }
    if (sender === undefined) Raw.SubscribeToEvent('ReloadStarted', receive)
    else Raw.SubscribeToEvent(sender, 'ReloadStarted', receive)
  },
  RemoteEventData: (callback, sender) => {
    const receive = function (this: void, _type: unknown, data: Raw.RemoteEventDataEventData) {
      if (callback.kind === 'fields') {
        callback.receive('RemoteEventData', {
          Connection: {
            GetPtr: () => eventPointer(data.Connection, 'Connection'),
          },
        })
        return
      }
      callback.receive('RemoteEventData', {
        Connection: ConnectionInstance.wrap(
          checkSdkReturn(
            data.GetPtr('Connection'),
            'RemoteEventDataEventData:GetPtr .emmylua/Events.d.lua:1837 #1',
            { kind: 'Connection', classes: ['Connection'] },
          ),
        ),
      })
    }
    if (sender === undefined) Raw.SubscribeToEvent('RemoteEventData', receive)
    else Raw.SubscribeToEvent(sender, 'RemoteEventData', receive)
  },
  RenderPathEvent: (callback, sender) => {
    const receive = function (this: void, _type: unknown, data: Raw.RenderPathEventEventData) {
      if (callback.kind === 'fields') {
        callback.receive('RenderPathEvent', {
          Name: VariantWithString.wrap(data.Name),
          Scene: {
            GetPtr: () => eventPointer(data.Scene, 'Scene'),
          },
          RenderTarget: {
            GetPtr: () => eventPointer(data.RenderTarget, 'Texture2D'),
          },
        })
        return
      }
      callback.receive('RenderPathEvent', {
        Name: checkSdkReturn(
          data.GetString('Name'),
          'RenderPathEventEventData:GetString .emmylua/Events.d.lua:1846 #1',
          { kind: 'string' },
        ),
        Scene: SceneInstance.wrap(
          checkSdkReturn(
            data.GetPtr('Scene'),
            'RenderPathEventEventData:GetPtr .emmylua/Events.d.lua:1844 #1',
            { kind: 'Scene', classes: ['Scene'] },
          ),
        ),
        RenderTarget: Texture2DInstance.wrap(
          checkSdkReturn(
            data.GetPtr('RenderTarget'),
            'RenderPathEventEventData:GetPtr .emmylua/Events.d.lua:1845 #1',
            { kind: 'Texture2D', classes: ['Texture2D', 'VideoTexture'] },
          ),
        ),
      })
    }
    if (sender === undefined) Raw.SubscribeToEvent('RenderPathEvent', receive)
    else Raw.SubscribeToEvent(sender, 'RenderPathEvent', receive)
  },
  RenderQualityApply: (callback, sender) => {
    const receive = function (this: void) {
      callback.receive('RenderQualityApply')
    }
    if (sender === undefined) Raw.SubscribeToEvent('RenderQualityApply', receive)
    else Raw.SubscribeToEvent(sender, 'RenderQualityApply', receive)
  },
  RenderSurfaceUpdate: (callback, sender) => {
    const receive = function (this: void) {
      callback.receive('RenderSurfaceUpdate')
    }
    if (sender === undefined) Raw.SubscribeToEvent('RenderSurfaceUpdate', receive)
    else Raw.SubscribeToEvent(sender, 'RenderSurfaceUpdate', receive)
  },
  RenderUpdate: (callback, sender) => {
    const receive = function (this: void, _type: unknown, data: Raw.RenderUpdateEventData) {
      if (callback.kind === 'fields') {
        callback.receive('RenderUpdate', { TimeStep: VariantWithFloat.wrap(data.TimeStep) })
        return
      }
      callback.receive('RenderUpdate', {
        TimeStep: checkSdkReturn(
          data.GetFloat('TimeStep'),
          'RenderUpdateEventData:GetFloat .emmylua/Events.d.lua:1857 #1',
          { kind: 'number' },
        ),
      })
    }
    if (sender === undefined) Raw.SubscribeToEvent('RenderUpdate', receive)
    else Raw.SubscribeToEvent(sender, 'RenderUpdate', receive)
  },
  Resized: (callback, sender) => {
    const receive = function (this: void, _type: unknown, data: Raw.ResizedEventData) {
      if (callback.kind === 'fields') {
        callback.receive('Resized', {
          Element: {
            GetPtr: () => eventPointer(data.Element, 'UIElement'),
          },
          Width: VariantWithInt.wrap(data.Width),
          Height: VariantWithInt.wrap(data.Height),
          DX: VariantWithInt.wrap(data.DX),
          DY: VariantWithInt.wrap(data.DY),
        })
        return
      }
      callback.receive('Resized', {
        Element: UIElementInstance.wrap(
          checkSdkReturn(
            data.GetPtr('Element'),
            'ResizedEventData:GetPtr .emmylua/Events.d.lua:1870 #1',
            {
              kind: 'UIElement',
              classes: [
                'UIElement',
                'BorderImage',
                'Button',
                'CheckBox',
                'Cursor',
                'DropDownList',
                'LineEdit',
                'HierarchyContainer',
                'ListView',
                'Menu',
                'ProgressBar',
                'ScrollBar',
                'ScrollView',
                'Slider',
                'Sprite',
                'Text',
                'ToolTip',
                'UISelectable',
                'View3D',
                'Window',
              ],
            },
          ),
        ),
        Width: checkSdkReturn(
          data.GetInt('Width'),
          'ResizedEventData:GetInt .emmylua/Events.d.lua:1866 #1',
          { kind: 'integer' },
        ),
        Height: checkSdkReturn(
          data.GetInt('Height'),
          'ResizedEventData:GetInt .emmylua/Events.d.lua:1867 #1',
          { kind: 'integer' },
        ),
        DX: checkSdkReturn(
          data.GetInt('DX'),
          'ResizedEventData:GetInt .emmylua/Events.d.lua:1868 #1',
          { kind: 'integer' },
        ),
        DY: checkSdkReturn(
          data.GetInt('DY'),
          'ResizedEventData:GetInt .emmylua/Events.d.lua:1869 #1',
          { kind: 'integer' },
        ),
      })
    }
    if (sender === undefined) Raw.SubscribeToEvent('Resized', receive)
    else Raw.SubscribeToEvent(sender, 'Resized', receive)
  },
  ResourceBackgroundLoaded: (callback, sender) => {
    const receive = function (
      this: void,
      _type: unknown,
      data: Raw.ResourceBackgroundLoadedEventData,
    ) {
      if (callback.kind === 'fields') {
        callback.receive('ResourceBackgroundLoaded', {
          ResourceName: VariantWithString.wrap(data.ResourceName),
          Success: VariantWithBool.wrap(data.Success),
          Resource: {
            GetPtr: () => eventPointer(data.Resource, 'Resource'),
          },
        })
        return
      }
      callback.receive('ResourceBackgroundLoaded', {
        ResourceName: checkSdkReturn(
          data.GetString('ResourceName'),
          'ResourceBackgroundLoadedEventData:GetString .emmylua/Events.d.lua:1879 #1',
          { kind: 'string' },
        ),
        Success: checkSdkReturn(
          data.GetBool('Success'),
          'ResourceBackgroundLoadedEventData:GetBool .emmylua/Events.d.lua:1877 #1',
          { kind: 'boolean' },
        ),
        Resource: ResourceInstance.wrap(
          checkSdkReturn(
            data.GetPtr('Resource'),
            'ResourceBackgroundLoadedEventData:GetPtr .emmylua/Events.d.lua:1878 #1',
            {
              kind: 'Resource',
              classes: [
                'Resource',
                'Animation',
                'AnimationSet2D',
                'BlendSpaceResource',
                'CPUTexture',
                'CascadeParticleSystem',
                'ColorLUT',
                'Font',
                'Image',
                'JSONFile',
                'SurfaceShader',
                'Material',
                'Model',
                'ObjectAnimation',
                'ParticleEffect',
                'ParticleEffect2D',
                'PrefabResource',
                'ResourceWithMetadata',
                'Sound',
                'Sprite2D',
                'SpriteSheet2D',
                'SvgResource',
                'Technique',
                'Texture',
                'Texture2D',
                'Texture2DArray',
                'Texture3D',
                'TextureCube',
                'TmxFile2D',
                'ValueAnimation',
                'VideoTexture',
                'VoxelModel',
                'XMLFile',
                'LuaFile',
              ],
            },
          ),
        ),
      })
    }
    if (sender === undefined) Raw.SubscribeToEvent('ResourceBackgroundLoaded', receive)
    else Raw.SubscribeToEvent(sender, 'ResourceBackgroundLoaded', receive)
  },
  ResourceNotFound: (callback, sender) => {
    const receive = function (this: void, _type: unknown, data: Raw.ResourceNotFoundEventData) {
      if (callback.kind === 'fields') {
        callback.receive('ResourceNotFound', {
          ResourceName: VariantWithString.wrap(data.ResourceName),
        })
        return
      }
      callback.receive('ResourceNotFound', {
        ResourceName: checkSdkReturn(
          data.GetString('ResourceName'),
          'ResourceNotFoundEventData:GetString .emmylua/Events.d.lua:1884 #1',
          { kind: 'string' },
        ),
      })
    }
    if (sender === undefined) Raw.SubscribeToEvent('ResourceNotFound', receive)
    else Raw.SubscribeToEvent(sender, 'ResourceNotFound', receive)
  },
  RuntimeDebuggerSelectionChanged: (callback, sender) => {
    const receive = function (
      this: void,
      _type: unknown,
      data: Raw.RuntimeDebuggerSelectionChangedEventData,
    ) {
      if (callback.kind === 'fields') {
        callback.receive('RuntimeDebuggerSelectionChanged', {
          Node: {
            GetPtr: () => eventPointer(data.Node, 'Node'),
          },
          Component: {
            GetPtr: () => eventPointer(data.Component, 'Component'),
          },
        })
        return
      }
      callback.receive('RuntimeDebuggerSelectionChanged', {
        Node: NodeInstance.wrap(
          checkSdkReturn(
            data.GetPtr('Node'),
            'RuntimeDebuggerSelectionChangedEventData:GetPtr .emmylua/Events.d.lua:1890 #1',
            { kind: 'Node', classes: ['Node', 'Scene'] },
          ),
        ),
        Component: ComponentInstance.wrap(
          checkSdkReturn(
            data.GetPtr('Component'),
            'RuntimeDebuggerSelectionChangedEventData:GetPtr .emmylua/Events.d.lua:1891 #1',
            {
              kind: 'Component',
              classes: [
                'Component',
                'AimOffset',
                'AnimatedModel',
                'AnimatedSprite2D',
                'AnimationController',
                'AnimationStateMachine',
                'BillboardSet',
                'Camera',
                'CascadeParticleSystemInstance',
                'CharacterComponent',
                'CollisionBox2D',
                'CollisionChain2D',
                'CollisionCircle2D',
                'CollisionEdge2D',
                'CollisionPolygon2D',
                'CollisionShape',
                'CollisionShape2D',
                'Constraint',
                'Constraint2D',
                'ConstraintDistance2D',
                'ConstraintFriction2D',
                'ConstraintGear2D',
                'ConstraintMotor2D',
                'ConstraintMouse2D',
                'ConstraintPrismatic2D',
                'ConstraintPulley2D',
                'ConstraintRevolute2D',
                'ConstraintRope2D',
                'ConstraintWeld2D',
                'ConstraintWheel2D',
                'CrowdAgent',
                'CrowdManager',
                'CustomGeometry',
                'DebugRenderer',
                'DecalSet',
                'DepthOfField',
                'Drawable',
                'Drawable2D',
                'DynamicNavigationMesh',
                'GrassField',
                'IKConstraint',
                'IKEffector',
                'IKSolver',
                'KawaiiPhysics',
                'KinematicCharacterController',
                'Light',
                'LocalFogVolume',
                'LuaScriptInstance',
                'NavArea',
                'Navigable',
                'NavigationMesh',
                'NetworkPriority',
                'Obstacle',
                'Octree',
                'OffMeshConnection',
                'Paintable',
                'ParticleEmitter',
                'ParticleEmitter2D',
                'PhysicsWorld',
                'PhysicsWorld2D',
                'PrefabReference',
                'ProceduralSky',
                'RaycastVehicle',
                'Renderer2D',
                'RibbonTrail',
                'RigidBody',
                'RigidBody2D',
                'SkinTextureBuffer',
                'SkyAtmosphere',
                'SkyLightCapture',
                'Skybox',
                'SoundListener',
                'SoundSource',
                'SoundSource3D',
                'SplinePath',
                'StaticModel',
                'StaticModelGroup',
                'MergedStaticModel',
                'StaticModelMerger',
                'StaticSprite2D',
                'StretchableSprite2D',
                'Terrain',
                'TerrainPatch',
                'Text3D',
                'TileMap2D',
                'TileMapLayer2D',
                'UIComponent',
                'VolumetricCloud',
                'VoxelAssembly',
                'VoxelCharacterController',
                'VoxelConstraint',
                'VoxelPhysicsWorld',
                'VoxelRollingContact',
                'VoxelVehicle',
                'VoxelVolume',
                'WaterSurface',
                'PlaneWaterSurface',
                'GerstnerWaterSurface',
                'FFTWaterSurface',
                'WaterBody',
                'WaterWorld',
                'WorldPartitionComponent',
                'WorldPartitionCell',
                'Zone',
                'LogicComponent',
              ],
            },
          ),
        ),
      })
    }
    if (sender === undefined) Raw.SubscribeToEvent('RuntimeDebuggerSelectionChanged', receive)
    else Raw.SubscribeToEvent(sender, 'RuntimeDebuggerSelectionChanged', receive)
  },
  SDLRawInput: (callback, sender) => {
    const receive = function (this: void, _type: unknown, data: Raw.SDLRawInputEventData) {
      if (callback.kind === 'fields') {
        callback.receive('SDLRawInput', {
          SDLEvent: SDL_EventInstance.wrap(
            checkSdkReturn(
              readSDL_EventPointer(VariantWithPtr.readVoidPointer(data.SDLEvent, 'SDL_Event')),
              'SDLRawInputEventData:GetPtr .emmylua/Events.d.lua:1898 #1',
              { kind: 'SDL_Event', classes: ['SDL_Event'] },
            ),
          ),
          Consumed: VariantWithBool.wrap(data.Consumed),
        })
        return
      }
      callback.receive('SDLRawInput', {
        SDLEvent: SDL_EventInstance.wrap(
          checkSdkReturn(
            data.GetPtr('SDLEvent'),
            'SDLRawInputEventData:GetPtr .emmylua/Events.d.lua:1898 #1',
            { kind: 'SDL_Event', classes: ['SDL_Event'] },
          ),
        ),
        Consumed: checkSdkReturn(
          data.GetBool('Consumed'),
          'SDLRawInputEventData:GetBool .emmylua/Events.d.lua:1897 #1',
          { kind: 'boolean' },
        ),
      })
    }
    if (sender === undefined) Raw.SubscribeToEvent('SDLRawInput', receive)
    else Raw.SubscribeToEvent(sender, 'SDLRawInput', receive)
  },
  SceneDrawableUpdateFinished: (callback, sender) => {
    const receive = function (
      this: void,
      _type: unknown,
      data: Raw.SceneDrawableUpdateFinishedEventData,
    ) {
      if (callback.kind === 'fields') {
        callback.receive('SceneDrawableUpdateFinished', {
          Scene: {
            GetPtr: () => eventPointer(data.Scene, 'Scene'),
          },
          TimeStep: VariantWithFloat.wrap(data.TimeStep),
        })
        return
      }
      callback.receive('SceneDrawableUpdateFinished', {
        Scene: SceneInstance.wrap(
          checkSdkReturn(
            data.GetPtr('Scene'),
            'SceneDrawableUpdateFinishedEventData:GetPtr .emmylua/Events.d.lua:1905 #1',
            { kind: 'Scene', classes: ['Scene'] },
          ),
        ),
        TimeStep: checkSdkReturn(
          data.GetFloat('TimeStep'),
          'SceneDrawableUpdateFinishedEventData:GetFloat .emmylua/Events.d.lua:1904 #1',
          { kind: 'number' },
        ),
      })
    }
    if (sender === undefined) Raw.SubscribeToEvent('SceneDrawableUpdateFinished', receive)
    else Raw.SubscribeToEvent(sender, 'SceneDrawableUpdateFinished', receive)
  },
  SceneLoadFinished: (callback, sender) => {
    const receive = function (this: void, _type: unknown, data: Raw.SceneLoadFinishedEventData) {
      if (callback.kind === 'fields') {
        callback.receive('SceneLoadFinished', {
          Scene: {
            GetPtr: () => eventPointer(data.Scene, 'Scene'),
          },
        })
        return
      }
      callback.receive('SceneLoadFinished', {
        Scene: SceneInstance.wrap(
          checkSdkReturn(
            data.GetPtr('Scene'),
            'SceneLoadFinishedEventData:GetPtr .emmylua/Events.d.lua:1910 #1',
            { kind: 'Scene', classes: ['Scene'] },
          ),
        ),
      })
    }
    if (sender === undefined) Raw.SubscribeToEvent('SceneLoadFinished', receive)
    else Raw.SubscribeToEvent(sender, 'SceneLoadFinished', receive)
  },
  ScenePostUpdate: (callback, sender) => {
    const receive = function (this: void, _type: unknown, data: Raw.ScenePostUpdateEventData) {
      if (callback.kind === 'fields') {
        callback.receive('ScenePostUpdate', {
          Scene: {
            GetPtr: () => eventPointer(data.Scene, 'Scene'),
          },
          TimeStep: VariantWithFloat.wrap(data.TimeStep),
        })
        return
      }
      callback.receive('ScenePostUpdate', {
        Scene: SceneInstance.wrap(
          checkSdkReturn(
            data.GetPtr('Scene'),
            'ScenePostUpdateEventData:GetPtr .emmylua/Events.d.lua:1917 #1',
            { kind: 'Scene', classes: ['Scene'] },
          ),
        ),
        TimeStep: checkSdkReturn(
          data.GetFloat('TimeStep'),
          'ScenePostUpdateEventData:GetFloat .emmylua/Events.d.lua:1916 #1',
          { kind: 'number' },
        ),
      })
    }
    if (sender === undefined) Raw.SubscribeToEvent('ScenePostUpdate', receive)
    else Raw.SubscribeToEvent(sender, 'ScenePostUpdate', receive)
  },
  SceneSubsystemUpdate: (callback, sender) => {
    const receive = function (this: void, _type: unknown, data: Raw.SceneSubsystemUpdateEventData) {
      if (callback.kind === 'fields') {
        callback.receive('SceneSubsystemUpdate', {
          Scene: {
            GetPtr: () => eventPointer(data.Scene, 'Scene'),
          },
          TimeStep: VariantWithFloat.wrap(data.TimeStep),
        })
        return
      }
      callback.receive('SceneSubsystemUpdate', {
        Scene: SceneInstance.wrap(
          checkSdkReturn(
            data.GetPtr('Scene'),
            'SceneSubsystemUpdateEventData:GetPtr .emmylua/Events.d.lua:1924 #1',
            { kind: 'Scene', classes: ['Scene'] },
          ),
        ),
        TimeStep: checkSdkReturn(
          data.GetFloat('TimeStep'),
          'SceneSubsystemUpdateEventData:GetFloat .emmylua/Events.d.lua:1923 #1',
          { kind: 'number' },
        ),
      })
    }
    if (sender === undefined) Raw.SubscribeToEvent('SceneSubsystemUpdate', receive)
    else Raw.SubscribeToEvent(sender, 'SceneSubsystemUpdate', receive)
  },
  SceneUpdate: (callback, sender) => {
    const receive = function (this: void, _type: unknown, data: Raw.SceneUpdateEventData) {
      if (callback.kind === 'fields') {
        callback.receive('SceneUpdate', {
          Scene: {
            GetPtr: () => eventPointer(data.Scene, 'Scene'),
          },
          TimeStep: VariantWithFloat.wrap(data.TimeStep),
        })
        return
      }
      callback.receive('SceneUpdate', {
        Scene: SceneInstance.wrap(
          checkSdkReturn(
            data.GetPtr('Scene'),
            'SceneUpdateEventData:GetPtr .emmylua/Events.d.lua:1931 #1',
            { kind: 'Scene', classes: ['Scene'] },
          ),
        ),
        TimeStep: checkSdkReturn(
          data.GetFloat('TimeStep'),
          'SceneUpdateEventData:GetFloat .emmylua/Events.d.lua:1930 #1',
          { kind: 'number' },
        ),
      })
    }
    if (sender === undefined) Raw.SubscribeToEvent('SceneUpdate', receive)
    else Raw.SubscribeToEvent(sender, 'SceneUpdate', receive)
  },
  ScreenMode: (callback, sender) => {
    const receive = function (this: void, _type: unknown, data: Raw.ScreenModeEventData) {
      if (callback.kind === 'fields') {
        callback.receive('ScreenMode', {
          Width: VariantWithInt.wrap(data.Width),
          Height: VariantWithInt.wrap(data.Height),
          Fullscreen: VariantWithBool.wrap(data.Fullscreen),
          Borderless: VariantWithBool.wrap(data.Borderless),
          Resizable: VariantWithBool.wrap(data.Resizable),
          HighDPI: VariantWithBool.wrap(data.HighDPI),
          Monitor: VariantWithInt.wrap(data.Monitor),
          RefreshRate: VariantWithInt.wrap(data.RefreshRate),
        })
        return
      }
      callback.receive('ScreenMode', {
        Width: checkSdkReturn(
          data.GetInt('Width'),
          'ScreenModeEventData:GetInt .emmylua/Events.d.lua:1947 #1',
          { kind: 'integer' },
        ),
        Height: checkSdkReturn(
          data.GetInt('Height'),
          'ScreenModeEventData:GetInt .emmylua/Events.d.lua:1948 #1',
          { kind: 'integer' },
        ),
        Fullscreen: checkSdkReturn(
          data.GetBool('Fullscreen'),
          'ScreenModeEventData:GetBool .emmylua/Events.d.lua:1943 #1',
          { kind: 'boolean' },
        ),
        Borderless: checkSdkReturn(
          data.GetBool('Borderless'),
          'ScreenModeEventData:GetBool .emmylua/Events.d.lua:1944 #1',
          { kind: 'boolean' },
        ),
        Resizable: checkSdkReturn(
          data.GetBool('Resizable'),
          'ScreenModeEventData:GetBool .emmylua/Events.d.lua:1945 #1',
          { kind: 'boolean' },
        ),
        HighDPI: checkSdkReturn(
          data.GetBool('HighDPI'),
          'ScreenModeEventData:GetBool .emmylua/Events.d.lua:1946 #1',
          { kind: 'boolean' },
        ),
        Monitor: checkSdkReturn(
          data.GetInt('Monitor'),
          'ScreenModeEventData:GetInt .emmylua/Events.d.lua:1949 #1',
          { kind: 'integer' },
        ),
        RefreshRate: checkSdkReturn(
          data.GetInt('RefreshRate'),
          'ScreenModeEventData:GetInt .emmylua/Events.d.lua:1950 #1',
          { kind: 'integer' },
        ),
      })
    }
    if (sender === undefined) Raw.SubscribeToEvent('ScreenMode', receive)
    else Raw.SubscribeToEvent(sender, 'ScreenMode', receive)
  },
  ScrollBarChanged: (callback, sender) => {
    const receive = function (this: void, _type: unknown, data: Raw.ScrollBarChangedEventData) {
      if (callback.kind === 'fields') {
        callback.receive('ScrollBarChanged', {
          Element: {
            GetPtr: () => eventPointer(data.Element, 'UIElement'),
          },
          Value: VariantWithFloat.wrap(data.Value),
        })
        return
      }
      callback.receive('ScrollBarChanged', {
        Element: UIElementInstance.wrap(
          checkSdkReturn(
            data.GetPtr('Element'),
            'ScrollBarChangedEventData:GetPtr .emmylua/Events.d.lua:1957 #1',
            {
              kind: 'UIElement',
              classes: [
                'UIElement',
                'BorderImage',
                'Button',
                'CheckBox',
                'Cursor',
                'DropDownList',
                'LineEdit',
                'HierarchyContainer',
                'ListView',
                'Menu',
                'ProgressBar',
                'ScrollBar',
                'ScrollView',
                'Slider',
                'Sprite',
                'Text',
                'ToolTip',
                'UISelectable',
                'View3D',
                'Window',
              ],
            },
          ),
        ),
        Value: checkSdkReturn(
          data.GetFloat('Value'),
          'ScrollBarChangedEventData:GetFloat .emmylua/Events.d.lua:1956 #1',
          { kind: 'number' },
        ),
      })
    }
    if (sender === undefined) Raw.SubscribeToEvent('ScrollBarChanged', receive)
    else Raw.SubscribeToEvent(sender, 'ScrollBarChanged', receive)
  },
  SelectionChanged: (callback, sender) => {
    const receive = function (this: void, _type: unknown, data: Raw.SelectionChangedEventData) {
      if (callback.kind === 'fields') {
        callback.receive('SelectionChanged', {
          Element: {
            GetPtr: () => eventPointer(data.Element, 'UIElement'),
          },
        })
        return
      }
      callback.receive('SelectionChanged', {
        Element: UIElementInstance.wrap(
          checkSdkReturn(
            data.GetPtr('Element'),
            'SelectionChangedEventData:GetPtr .emmylua/Events.d.lua:1962 #1',
            {
              kind: 'UIElement',
              classes: [
                'UIElement',
                'BorderImage',
                'Button',
                'CheckBox',
                'Cursor',
                'DropDownList',
                'LineEdit',
                'HierarchyContainer',
                'ListView',
                'Menu',
                'ProgressBar',
                'ScrollBar',
                'ScrollView',
                'Slider',
                'Sprite',
                'Text',
                'ToolTip',
                'UISelectable',
                'View3D',
                'Window',
              ],
            },
          ),
        ),
      })
    }
    if (sender === undefined) Raw.SubscribeToEvent('SelectionChanged', receive)
    else Raw.SubscribeToEvent(sender, 'SelectionChanged', receive)
  },
  ServerConnected: (callback, sender) => {
    const receive = function (this: void) {
      callback.receive('ServerConnected')
    }
    if (sender === undefined) Raw.SubscribeToEvent('ServerConnected', receive)
    else Raw.SubscribeToEvent(sender, 'ServerConnected', receive)
  },
  ServerDisconnected: (callback, sender) => {
    const receive = function (this: void) {
      callback.receive('ServerDisconnected')
    }
    if (sender === undefined) Raw.SubscribeToEvent('ServerDisconnected', receive)
    else Raw.SubscribeToEvent(sender, 'ServerDisconnected', receive)
  },
  ShaderCompile: (callback, sender) => {
    const receive = function (this: void, _type: unknown, data: Raw.ShaderCompileEventData) {
      if (callback.kind === 'fields') {
        callback.receive('ShaderCompile', {
          Name: VariantWithString.wrap(data.Name),
          ShortName: VariantWithString.wrap(data.ShortName),
          Status: VariantWithInt.wrap(data.Status),
        })
        return
      }
      callback.receive('ShaderCompile', {
        Name: checkSdkReturn(
          data.GetString('Name'),
          'ShaderCompileEventData:GetString .emmylua/Events.d.lua:1976 #1',
          { kind: 'string' },
        ),
        ShortName: checkSdkReturn(
          data.GetString('ShortName'),
          'ShaderCompileEventData:GetString .emmylua/Events.d.lua:1977 #1',
          { kind: 'string' },
        ),
        Status: checkSdkReturn(
          data.GetInt('Status'),
          'ShaderCompileEventData:GetInt .emmylua/Events.d.lua:1975 #1',
          { kind: 'integer' },
        ),
      })
    }
    if (sender === undefined) Raw.SubscribeToEvent('ShaderCompile', receive)
    else Raw.SubscribeToEvent(sender, 'ShaderCompile', receive)
  },
  ShaderUncompress: (callback, sender) => {
    const receive = function (this: void, _type: unknown, data: Raw.ShaderUncompressEventData) {
      if (callback.kind === 'fields') {
        callback.receive('ShaderUncompress', { Name: VariantWithString.wrap(data.Name) })
        return
      }
      callback.receive('ShaderUncompress', {
        Name: checkSdkReturn(
          data.GetString('Name'),
          'ShaderUncompressEventData:GetString .emmylua/Events.d.lua:1982 #1',
          { kind: 'string' },
        ),
      })
    }
    if (sender === undefined) Raw.SubscribeToEvent('ShaderUncompress', receive)
    else Raw.SubscribeToEvent(sender, 'ShaderUncompress', receive)
  },
  SliderChanged: (callback, sender) => {
    const receive = function (this: void, _type: unknown, data: Raw.SliderChangedEventData) {
      if (callback.kind === 'fields') {
        callback.receive('SliderChanged', {
          Element: {
            GetPtr: () => eventPointer(data.Element, 'UIElement'),
          },
          Value: VariantWithFloat.wrap(data.Value),
        })
        return
      }
      callback.receive('SliderChanged', {
        Element: UIElementInstance.wrap(
          checkSdkReturn(
            data.GetPtr('Element'),
            'SliderChangedEventData:GetPtr .emmylua/Events.d.lua:1989 #1',
            {
              kind: 'UIElement',
              classes: [
                'UIElement',
                'BorderImage',
                'Button',
                'CheckBox',
                'Cursor',
                'DropDownList',
                'LineEdit',
                'HierarchyContainer',
                'ListView',
                'Menu',
                'ProgressBar',
                'ScrollBar',
                'ScrollView',
                'Slider',
                'Sprite',
                'Text',
                'ToolTip',
                'UISelectable',
                'View3D',
                'Window',
              ],
            },
          ),
        ),
        Value: checkSdkReturn(
          data.GetFloat('Value'),
          'SliderChangedEventData:GetFloat .emmylua/Events.d.lua:1988 #1',
          { kind: 'number' },
        ),
      })
    }
    if (sender === undefined) Raw.SubscribeToEvent('SliderChanged', receive)
    else Raw.SubscribeToEvent(sender, 'SliderChanged', receive)
  },
  SliderPaged: (callback, sender) => {
    const receive = function (this: void, _type: unknown, data: Raw.SliderPagedEventData) {
      if (callback.kind === 'fields') {
        callback.receive('SliderPaged', {
          Element: {
            GetPtr: () => eventPointer(data.Element, 'UIElement'),
          },
          Offset: VariantWithInt.wrap(data.Offset),
          Pressed: VariantWithBool.wrap(data.Pressed),
        })
        return
      }
      callback.receive('SliderPaged', {
        Element: UIElementInstance.wrap(
          checkSdkReturn(
            data.GetPtr('Element'),
            'SliderPagedEventData:GetPtr .emmylua/Events.d.lua:1998 #1',
            {
              kind: 'UIElement',
              classes: [
                'UIElement',
                'BorderImage',
                'Button',
                'CheckBox',
                'Cursor',
                'DropDownList',
                'LineEdit',
                'HierarchyContainer',
                'ListView',
                'Menu',
                'ProgressBar',
                'ScrollBar',
                'ScrollView',
                'Slider',
                'Sprite',
                'Text',
                'ToolTip',
                'UISelectable',
                'View3D',
                'Window',
              ],
            },
          ),
        ),
        Offset: checkSdkReturn(
          data.GetInt('Offset'),
          'SliderPagedEventData:GetInt .emmylua/Events.d.lua:1997 #1',
          { kind: 'integer' },
        ),
        Pressed: checkSdkReturn(
          data.GetBool('Pressed'),
          'SliderPagedEventData:GetBool .emmylua/Events.d.lua:1996 #1',
          { kind: 'boolean' },
        ),
      })
    }
    if (sender === undefined) Raw.SubscribeToEvent('SliderPaged', receive)
    else Raw.SubscribeToEvent(sender, 'SliderPaged', receive)
  },
  SoundFinished: (callback, sender) => {
    const receive = function (this: void, _type: unknown, data: Raw.SoundFinishedEventData) {
      if (callback.kind === 'fields') {
        callback.receive('SoundFinished', {
          Node: {
            GetPtr: () => eventPointer(data.Node, 'Node'),
          },
          SoundSource: {
            GetPtr: () => eventPointer(data.SoundSource, 'SoundSource'),
          },
          Sound: {
            GetPtr: () => eventPointer(data.Sound, 'Sound'),
          },
        })
        return
      }
      callback.receive('SoundFinished', {
        Node: NodeInstance.wrap(
          checkSdkReturn(
            data.GetPtr('Node'),
            'SoundFinishedEventData:GetPtr .emmylua/Events.d.lua:2005 #1',
            { kind: 'Node', classes: ['Node', 'Scene'] },
          ),
        ),
        SoundSource: SoundSourceInstance.wrap(
          checkSdkReturn(
            data.GetPtr('SoundSource'),
            'SoundFinishedEventData:GetPtr .emmylua/Events.d.lua:2006 #1',
            { kind: 'SoundSource', classes: ['SoundSource', 'SoundSource3D'] },
          ),
        ),
        Sound: SoundInstance.wrap(
          checkSdkReturn(
            data.GetPtr('Sound'),
            'SoundFinishedEventData:GetPtr .emmylua/Events.d.lua:2007 #1',
            { kind: 'Sound', classes: ['Sound'] },
          ),
        ),
      })
    }
    if (sender === undefined) Raw.SubscribeToEvent('SoundFinished', receive)
    else Raw.SubscribeToEvent(sender, 'SoundFinished', receive)
  },
  TargetPositionChanged: (callback, sender) => {
    const receive = function (this: void) {
      callback.receive('TargetPositionChanged')
    }
    if (sender === undefined) Raw.SubscribeToEvent('TargetPositionChanged', receive)
    else Raw.SubscribeToEvent(sender, 'TargetPositionChanged', receive)
  },
  TargetRotationChanged: (callback, sender) => {
    const receive = function (this: void) {
      callback.receive('TargetRotationChanged')
    }
    if (sender === undefined) Raw.SubscribeToEvent('TargetRotationChanged', receive)
    else Raw.SubscribeToEvent(sender, 'TargetRotationChanged', receive)
  },
  TemporaryChanged: (callback, sender) => {
    const receive = function (this: void, _type: unknown, data: Raw.TemporaryChangedEventData) {
      if (callback.kind === 'fields') {
        callback.receive('TemporaryChanged', {
          Serializable: {
            GetPtr: () => eventPointer(data.Serializable, 'Serializable'),
          },
        })
        return
      }
      callback.receive('TemporaryChanged', {
        Serializable: SerializableInstance.wrap(
          checkSdkReturn(
            data.GetPtr('Serializable'),
            'TemporaryChangedEventData:GetPtr .emmylua/Events.d.lua:2018 #1',
            {
              kind: 'Serializable',
              classes: [
                'Serializable',
                'AimOffset',
                'Animatable',
                'AnimatedModel',
                'AnimatedSprite2D',
                'AnimationController',
                'AnimationStateMachine',
                'BillboardSet',
                'BorderImage',
                'Button',
                'Camera',
                'CascadeParticleSystemInstance',
                'CharacterComponent',
                'CheckBox',
                'CollisionBox2D',
                'CollisionChain2D',
                'CollisionCircle2D',
                'CollisionEdge2D',
                'CollisionPolygon2D',
                'CollisionShape',
                'CollisionShape2D',
                'Component',
                'Constraint',
                'Constraint2D',
                'ConstraintDistance2D',
                'ConstraintFriction2D',
                'ConstraintGear2D',
                'ConstraintMotor2D',
                'ConstraintMouse2D',
                'ConstraintPrismatic2D',
                'ConstraintPulley2D',
                'ConstraintRevolute2D',
                'ConstraintRope2D',
                'ConstraintWeld2D',
                'ConstraintWheel2D',
                'CrowdAgent',
                'CrowdManager',
                'Cursor',
                'CustomGeometry',
                'DebugRenderer',
                'DecalSet',
                'DepthOfField',
                'Drawable',
                'Drawable2D',
                'DropDownList',
                'DynamicNavigationMesh',
                'GrassField',
                'IKConstraint',
                'IKEffector',
                'IKSolver',
                'KawaiiPhysics',
                'KinematicCharacterController',
                'Light',
                'LineEdit',
                'HierarchyContainer',
                'ListView',
                'LocalFogVolume',
                'LuaScriptInstance',
                'Menu',
                'NavArea',
                'Navigable',
                'NavigationMesh',
                'NetworkPriority',
                'Node',
                'Obstacle',
                'Octree',
                'OffMeshConnection',
                'Paintable',
                'ParticleEmitter',
                'ParticleEmitter2D',
                'PhysicsWorld',
                'PhysicsWorld2D',
                'PrefabReference',
                'ProceduralSky',
                'ProgressBar',
                'RaycastVehicle',
                'Renderer2D',
                'RibbonTrail',
                'RigidBody',
                'RigidBody2D',
                'Scene',
                'ScrollBar',
                'ScrollView',
                'SkinTextureBuffer',
                'SkyAtmosphere',
                'SkyLightCapture',
                'Skybox',
                'Slider',
                'SoundListener',
                'SoundSource',
                'SoundSource3D',
                'SplinePath',
                'Sprite',
                'StaticModel',
                'StaticModelGroup',
                'MergedStaticModel',
                'StaticModelMerger',
                'StaticSprite2D',
                'StretchableSprite2D',
                'Terrain',
                'TerrainPatch',
                'Text',
                'Text3D',
                'TileMap2D',
                'TileMapLayer2D',
                'ToolTip',
                'UIComponent',
                'UIElement',
                'UISelectable',
                'View3D',
                'VolumetricCloud',
                'VoxelAssembly',
                'VoxelCharacterController',
                'VoxelConstraint',
                'VoxelPhysicsWorld',
                'VoxelRollingContact',
                'VoxelVehicle',
                'VoxelVolume',
                'WaterSurface',
                'PlaneWaterSurface',
                'GerstnerWaterSurface',
                'FFTWaterSurface',
                'WaterBody',
                'WaterWorld',
                'Window',
                'WorldPartitionComponent',
                'WorldPartitionCell',
                'Zone',
                'LogicComponent',
              ],
            },
          ),
        ),
      })
    }
    if (sender === undefined) Raw.SubscribeToEvent('TemporaryChanged', receive)
    else Raw.SubscribeToEvent(sender, 'TemporaryChanged', receive)
  },
  TerrainCreated: (callback, sender) => {
    const receive = function (this: void, _type: unknown, data: Raw.TerrainCreatedEventData) {
      if (callback.kind === 'fields') {
        callback.receive('TerrainCreated', {
          Node: {
            GetPtr: () => eventPointer(data.Node, 'Node'),
          },
        })
        return
      }
      callback.receive('TerrainCreated', {
        Node: NodeInstance.wrap(
          checkSdkReturn(
            data.GetPtr('Node'),
            'TerrainCreatedEventData:GetPtr .emmylua/Events.d.lua:2023 #1',
            { kind: 'Node', classes: ['Node', 'Scene'] },
          ),
        ),
      })
    }
    if (sender === undefined) Raw.SubscribeToEvent('TerrainCreated', receive)
    else Raw.SubscribeToEvent(sender, 'TerrainCreated', receive)
  },
  TextChanged: (callback, sender) => {
    const receive = function (this: void, _type: unknown, data: Raw.TextChangedEventData) {
      if (callback.kind === 'fields') {
        callback.receive('TextChanged', {
          Element: {
            GetPtr: () => eventPointer(data.Element, 'UIElement'),
          },
          Text: VariantWithString.wrap(data.Text),
        })
        return
      }
      callback.receive('TextChanged', {
        Element: UIElementInstance.wrap(
          checkSdkReturn(
            data.GetPtr('Element'),
            'TextChangedEventData:GetPtr .emmylua/Events.d.lua:2029 #1',
            {
              kind: 'UIElement',
              classes: [
                'UIElement',
                'BorderImage',
                'Button',
                'CheckBox',
                'Cursor',
                'DropDownList',
                'LineEdit',
                'HierarchyContainer',
                'ListView',
                'Menu',
                'ProgressBar',
                'ScrollBar',
                'ScrollView',
                'Slider',
                'Sprite',
                'Text',
                'ToolTip',
                'UISelectable',
                'View3D',
                'Window',
              ],
            },
          ),
        ),
        Text: checkSdkReturn(
          data.GetString('Text'),
          'TextChangedEventData:GetString .emmylua/Events.d.lua:2030 #1',
          { kind: 'string' },
        ),
      })
    }
    if (sender === undefined) Raw.SubscribeToEvent('TextChanged', receive)
    else Raw.SubscribeToEvent(sender, 'TextChanged', receive)
  },
  TextEditing: (callback, sender) => {
    const receive = function (this: void, _type: unknown, data: Raw.TextEditingEventData) {
      if (callback.kind === 'fields') {
        callback.receive('TextEditing', {
          Composition: VariantWithString.wrap(data.Composition),
          Cursor: VariantWithInt.wrap(data.Cursor),
          SelectionLength: VariantWithInt.wrap(data.SelectionLength),
        })
        return
      }
      callback.receive('TextEditing', {
        Composition: checkSdkReturn(
          data.GetString('Composition'),
          'TextEditingEventData:GetString .emmylua/Events.d.lua:2039 #1',
          { kind: 'string' },
        ),
        Cursor: checkSdkReturn(
          data.GetInt('Cursor'),
          'TextEditingEventData:GetInt .emmylua/Events.d.lua:2037 #1',
          { kind: 'integer' },
        ),
        SelectionLength: checkSdkReturn(
          data.GetInt('SelectionLength'),
          'TextEditingEventData:GetInt .emmylua/Events.d.lua:2038 #1',
          { kind: 'integer' },
        ),
      })
    }
    if (sender === undefined) Raw.SubscribeToEvent('TextEditing', receive)
    else Raw.SubscribeToEvent(sender, 'TextEditing', receive)
  },
  TextEntry: (callback, sender) => {
    const receive = function (this: void, _type: unknown, data: Raw.TextEntryEventData) {
      if (callback.kind === 'fields') {
        callback.receive('TextEntry', {
          Element: {
            GetPtr: () => eventPointer(data.Element, 'UIElement'),
          },
          Text: VariantWithString.wrap(data.Text),
        })
        return
      }
      callback.receive('TextEntry', {
        Element: UIElementInstance.wrap(
          checkSdkReturn(
            data.GetPtr('Element'),
            'TextEntryEventData:GetPtr .emmylua/Events.d.lua:2045 #1',
            {
              kind: 'UIElement',
              classes: [
                'UIElement',
                'BorderImage',
                'Button',
                'CheckBox',
                'Cursor',
                'DropDownList',
                'LineEdit',
                'HierarchyContainer',
                'ListView',
                'Menu',
                'ProgressBar',
                'ScrollBar',
                'ScrollView',
                'Slider',
                'Sprite',
                'Text',
                'ToolTip',
                'UISelectable',
                'View3D',
                'Window',
              ],
            },
          ),
        ),
        Text: checkSdkReturn(
          data.GetString('Text'),
          'TextEntryEventData:GetString .emmylua/Events.d.lua:2046 #1',
          { kind: 'string' },
        ),
      })
    }
    if (sender === undefined) Raw.SubscribeToEvent('TextEntry', receive)
    else Raw.SubscribeToEvent(sender, 'TextEntry', receive)
  },
  TextFinished: (callback, sender) => {
    const receive = function (this: void, _type: unknown, data: Raw.TextFinishedEventData) {
      if (callback.kind === 'fields') {
        callback.receive('TextFinished', {
          Element: {
            GetPtr: () => eventPointer(data.Element, 'UIElement'),
          },
          Text: VariantWithString.wrap(data.Text),
          Value: VariantWithFloat.wrap(data.Value),
        })
        return
      }
      callback.receive('TextFinished', {
        Element: UIElementInstance.wrap(
          checkSdkReturn(
            data.GetPtr('Element'),
            'TextFinishedEventData:GetPtr .emmylua/Events.d.lua:2054 #1',
            {
              kind: 'UIElement',
              classes: [
                'UIElement',
                'BorderImage',
                'Button',
                'CheckBox',
                'Cursor',
                'DropDownList',
                'LineEdit',
                'HierarchyContainer',
                'ListView',
                'Menu',
                'ProgressBar',
                'ScrollBar',
                'ScrollView',
                'Slider',
                'Sprite',
                'Text',
                'ToolTip',
                'UISelectable',
                'View3D',
                'Window',
              ],
            },
          ),
        ),
        Text: checkSdkReturn(
          data.GetString('Text'),
          'TextFinishedEventData:GetString .emmylua/Events.d.lua:2055 #1',
          { kind: 'string' },
        ),
        Value: checkSdkReturn(
          data.GetFloat('Value'),
          'TextFinishedEventData:GetFloat .emmylua/Events.d.lua:2053 #1',
          { kind: 'number' },
        ),
      })
    }
    if (sender === undefined) Raw.SubscribeToEvent('TextFinished', receive)
    else Raw.SubscribeToEvent(sender, 'TextFinished', receive)
  },
  TextInput: (callback, sender) => {
    const receive = function (this: void, _type: unknown, data: Raw.TextInputEventData) {
      if (callback.kind === 'fields') {
        callback.receive('TextInput', { Text: VariantWithString.wrap(data.Text) })
        return
      }
      callback.receive('TextInput', {
        Text: checkSdkReturn(
          data.GetString('Text'),
          'TextInputEventData:GetString .emmylua/Events.d.lua:2060 #1',
          { kind: 'string' },
        ),
      })
    }
    if (sender === undefined) Raw.SubscribeToEvent('TextInput', receive)
    else Raw.SubscribeToEvent(sender, 'TextInput', receive)
  },
  TextureFroamtWarn: (callback, sender) => {
    const receive = function (this: void) {
      callback.receive('TextureFroamtWarn')
    }
    if (sender === undefined) Raw.SubscribeToEvent('TextureFroamtWarn', receive)
    else Raw.SubscribeToEvent(sender, 'TextureFroamtWarn', receive)
  },
  Toggled: (callback, sender) => {
    const receive = function (this: void, _type: unknown, data: Raw.ToggledEventData) {
      if (callback.kind === 'fields') {
        callback.receive('Toggled', {
          Element: {
            GetPtr: () => eventPointer(data.Element, 'UIElement'),
          },
          State: VariantWithBool.wrap(data.State),
        })
        return
      }
      callback.receive('Toggled', {
        Element: UIElementInstance.wrap(
          checkSdkReturn(
            data.GetPtr('Element'),
            'ToggledEventData:GetPtr .emmylua/Events.d.lua:2070 #1',
            {
              kind: 'UIElement',
              classes: [
                'UIElement',
                'BorderImage',
                'Button',
                'CheckBox',
                'Cursor',
                'DropDownList',
                'LineEdit',
                'HierarchyContainer',
                'ListView',
                'Menu',
                'ProgressBar',
                'ScrollBar',
                'ScrollView',
                'Slider',
                'Sprite',
                'Text',
                'ToolTip',
                'UISelectable',
                'View3D',
                'Window',
              ],
            },
          ),
        ),
        State: checkSdkReturn(
          data.GetBool('State'),
          'ToggledEventData:GetBool .emmylua/Events.d.lua:2069 #1',
          { kind: 'boolean' },
        ),
      })
    }
    if (sender === undefined) Raw.SubscribeToEvent('Toggled', receive)
    else Raw.SubscribeToEvent(sender, 'Toggled', receive)
  },
  Touch: (callback, sender) => {
    const receive = function (this: void, _type: unknown, data: Raw.TouchEventData) {
      if (callback.kind === 'fields') {
        callback.receive('Touch', {
          Element: {
            GetPtr: () => eventPointer(data.Element, 'UIElement'),
          },
          X: VariantWithInt.wrap(data.X),
          Y: VariantWithInt.wrap(data.Y),
        })
        return
      }
      callback.receive('Touch', {
        Element: UIElementInstance.wrap(
          checkSdkReturn(
            data.GetPtr('Element'),
            'TouchEventData:GetPtr .emmylua/Events.d.lua:2079 #1',
            {
              kind: 'UIElement',
              classes: [
                'UIElement',
                'BorderImage',
                'Button',
                'CheckBox',
                'Cursor',
                'DropDownList',
                'LineEdit',
                'HierarchyContainer',
                'ListView',
                'Menu',
                'ProgressBar',
                'ScrollBar',
                'ScrollView',
                'Slider',
                'Sprite',
                'Text',
                'ToolTip',
                'UISelectable',
                'View3D',
                'Window',
              ],
            },
          ),
        ),
        X: checkSdkReturn(data.GetInt('X'), 'TouchEventData:GetInt .emmylua/Events.d.lua:2077 #1', {
          kind: 'integer',
        }),
        Y: checkSdkReturn(data.GetInt('Y'), 'TouchEventData:GetInt .emmylua/Events.d.lua:2078 #1', {
          kind: 'integer',
        }),
      })
    }
    if (sender === undefined) Raw.SubscribeToEvent('Touch', receive)
    else Raw.SubscribeToEvent(sender, 'Touch', receive)
  },
  TouchBegin: (callback, sender) => {
    const receive = function (this: void, _type: unknown, data: Raw.TouchBeginEventData) {
      if (callback.kind === 'fields') {
        callback.receive('TouchBegin', {
          TouchID: VariantWithInt.wrap(data.TouchID),
          X: VariantWithInt.wrap(data.X),
          Y: VariantWithInt.wrap(data.Y),
          Pressure: VariantWithFloat.wrap(data.Pressure),
        })
        return
      }
      callback.receive('TouchBegin', {
        TouchID: checkSdkReturn(
          data.GetInt('TouchID'),
          'TouchBeginEventData:GetInt .emmylua/Events.d.lua:2088 #1',
          { kind: 'integer' },
        ),
        X: checkSdkReturn(
          data.GetInt('X'),
          'TouchBeginEventData:GetInt .emmylua/Events.d.lua:2089 #1',
          { kind: 'integer' },
        ),
        Y: checkSdkReturn(
          data.GetInt('Y'),
          'TouchBeginEventData:GetInt .emmylua/Events.d.lua:2090 #1',
          { kind: 'integer' },
        ),
        Pressure: checkSdkReturn(
          data.GetFloat('Pressure'),
          'TouchBeginEventData:GetFloat .emmylua/Events.d.lua:2087 #1',
          { kind: 'number' },
        ),
      })
    }
    if (sender === undefined) Raw.SubscribeToEvent('TouchBegin', receive)
    else Raw.SubscribeToEvent(sender, 'TouchBegin', receive)
  },
  TouchEnd: (callback, sender) => {
    const receive = function (this: void, _type: unknown, data: Raw.TouchEndEventData) {
      if (callback.kind === 'fields') {
        callback.receive('TouchEnd', {
          TouchID: VariantWithInt.wrap(data.TouchID),
          X: VariantWithInt.wrap(data.X),
          Y: VariantWithInt.wrap(data.Y),
          Canceled: VariantWithBool.wrap(data.Canceled),
        })
        return
      }
      callback.receive('TouchEnd', {
        TouchID: checkSdkReturn(
          data.GetInt('TouchID'),
          'TouchEndEventData:GetInt .emmylua/Events.d.lua:2099 #1',
          { kind: 'integer' },
        ),
        X: checkSdkReturn(
          data.GetInt('X'),
          'TouchEndEventData:GetInt .emmylua/Events.d.lua:2100 #1',
          { kind: 'integer' },
        ),
        Y: checkSdkReturn(
          data.GetInt('Y'),
          'TouchEndEventData:GetInt .emmylua/Events.d.lua:2101 #1',
          { kind: 'integer' },
        ),
        Canceled: checkSdkReturn(
          data.GetBool('Canceled'),
          'TouchEndEventData:GetBool .emmylua/Events.d.lua:2098 #1',
          { kind: 'boolean' },
        ),
      })
    }
    if (sender === undefined) Raw.SubscribeToEvent('TouchEnd', receive)
    else Raw.SubscribeToEvent(sender, 'TouchEnd', receive)
  },
  TouchMove: (callback, sender) => {
    const receive = function (this: void, _type: unknown, data: Raw.TouchMoveEventData) {
      if (callback.kind === 'fields') {
        callback.receive('TouchMove', {
          TouchID: VariantWithInt.wrap(data.TouchID),
          X: VariantWithInt.wrap(data.X),
          Y: VariantWithInt.wrap(data.Y),
          DX: VariantWithInt.wrap(data.DX),
          DY: VariantWithInt.wrap(data.DY),
          Pressure: VariantWithFloat.wrap(data.Pressure),
        })
        return
      }
      callback.receive('TouchMove', {
        TouchID: checkSdkReturn(
          data.GetInt('TouchID'),
          'TouchMoveEventData:GetInt .emmylua/Events.d.lua:2112 #1',
          { kind: 'integer' },
        ),
        X: checkSdkReturn(
          data.GetInt('X'),
          'TouchMoveEventData:GetInt .emmylua/Events.d.lua:2113 #1',
          { kind: 'integer' },
        ),
        Y: checkSdkReturn(
          data.GetInt('Y'),
          'TouchMoveEventData:GetInt .emmylua/Events.d.lua:2114 #1',
          { kind: 'integer' },
        ),
        DX: checkSdkReturn(
          data.GetInt('DX'),
          'TouchMoveEventData:GetInt .emmylua/Events.d.lua:2115 #1',
          { kind: 'integer' },
        ),
        DY: checkSdkReturn(
          data.GetInt('DY'),
          'TouchMoveEventData:GetInt .emmylua/Events.d.lua:2116 #1',
          { kind: 'integer' },
        ),
        Pressure: checkSdkReturn(
          data.GetFloat('Pressure'),
          'TouchMoveEventData:GetFloat .emmylua/Events.d.lua:2111 #1',
          { kind: 'number' },
        ),
      })
    }
    if (sender === undefined) Raw.SubscribeToEvent('TouchMove', receive)
    else Raw.SubscribeToEvent(sender, 'TouchMove', receive)
  },
  TransportConnectFailed: (callback, sender) => {
    const receive = function (
      this: void,
      _type: unknown,
      data: Raw.TransportConnectFailedEventData,
    ) {
      if (callback.kind === 'fields') {
        callback.receive('TransportConnectFailed', {
          Address: VariantWithString.wrap(data.Address),
          Port: VariantWithInt.wrap(data.Port),
          Protocol: VariantWithString.wrap(data.Protocol),
          Error: VariantWithString.wrap(data.Error),
        })
        return
      }
      callback.receive('TransportConnectFailed', {
        Address: checkSdkReturn(
          data.GetString('Address'),
          'TransportConnectFailedEventData:GetString .emmylua/Events.d.lua:2125 #1',
          { kind: 'string' },
        ),
        Port: checkSdkReturn(
          data.GetInt('Port'),
          'TransportConnectFailedEventData:GetInt .emmylua/Events.d.lua:2124 #1',
          { kind: 'integer' },
        ),
        Protocol: checkSdkReturn(
          data.GetString('Protocol'),
          'TransportConnectFailedEventData:GetString .emmylua/Events.d.lua:2126 #1',
          { kind: 'string' },
        ),
        Error: checkSdkReturn(
          data.GetString('Error'),
          'TransportConnectFailedEventData:GetString .emmylua/Events.d.lua:2127 #1',
          { kind: 'string' },
        ),
      })
    }
    if (sender === undefined) Raw.SubscribeToEvent('TransportConnectFailed', receive)
    else Raw.SubscribeToEvent(sender, 'TransportConnectFailed', receive)
  },
  TransportConnected: (callback, sender) => {
    const receive = function (this: void, _type: unknown, data: Raw.TransportConnectedEventData) {
      if (callback.kind === 'fields') {
        callback.receive('TransportConnected', {
          Address: VariantWithString.wrap(data.Address),
          Port: VariantWithInt.wrap(data.Port),
          Protocol: VariantWithString.wrap(data.Protocol),
        })
        return
      }
      callback.receive('TransportConnected', {
        Address: checkSdkReturn(
          data.GetString('Address'),
          'TransportConnectedEventData:GetString .emmylua/Events.d.lua:2135 #1',
          { kind: 'string' },
        ),
        Port: checkSdkReturn(
          data.GetInt('Port'),
          'TransportConnectedEventData:GetInt .emmylua/Events.d.lua:2134 #1',
          { kind: 'integer' },
        ),
        Protocol: checkSdkReturn(
          data.GetString('Protocol'),
          'TransportConnectedEventData:GetString .emmylua/Events.d.lua:2136 #1',
          { kind: 'string' },
        ),
      })
    }
    if (sender === undefined) Raw.SubscribeToEvent('TransportConnected', receive)
    else Raw.SubscribeToEvent(sender, 'TransportConnected', receive)
  },
  TransportData: (callback, sender) => {
    const receive = function (this: void, _type: unknown, data: Raw.TransportDataEventData) {
      if (callback.kind === 'fields') {
        callback.receive('TransportData', {
          Address: VariantWithString.wrap(data.Address),
          Port: VariantWithInt.wrap(data.Port),
          Protocol: VariantWithString.wrap(data.Protocol),
          Data: VariantWithBuffer.wrap(data.Data),
        })
        return
      }
      callback.receive('TransportData', {
        Address: checkSdkReturn(
          data.GetString('Address'),
          'TransportDataEventData:GetString .emmylua/Events.d.lua:2146 #1',
          { kind: 'string' },
        ),
        Port: checkSdkReturn(
          data.GetInt('Port'),
          'TransportDataEventData:GetInt .emmylua/Events.d.lua:2145 #1',
          { kind: 'integer' },
        ),
        Protocol: checkSdkReturn(
          data.GetString('Protocol'),
          'TransportDataEventData:GetString .emmylua/Events.d.lua:2147 #1',
          { kind: 'string' },
        ),
        Data: VectorBufferInstance.wrap(
          checkSdkReturn(
            data.GetBuffer('Data'),
            'TransportDataEventData:GetBuffer .emmylua/Events.d.lua:2144 #1',
            { kind: 'VectorBuffer', classes: ['VectorBuffer'] },
          ),
        ),
      })
    }
    if (sender === undefined) Raw.SubscribeToEvent('TransportData', receive)
    else Raw.SubscribeToEvent(sender, 'TransportData', receive)
  },
  TransportDisconnected: (callback, sender) => {
    const receive = function (
      this: void,
      _type: unknown,
      data: Raw.TransportDisconnectedEventData,
    ) {
      if (callback.kind === 'fields') {
        callback.receive('TransportDisconnected', {
          Address: VariantWithString.wrap(data.Address),
          Port: VariantWithInt.wrap(data.Port),
          Protocol: VariantWithString.wrap(data.Protocol),
          Reason: VariantWithString.wrap(data.Reason),
        })
        return
      }
      callback.receive('TransportDisconnected', {
        Address: checkSdkReturn(
          data.GetString('Address'),
          'TransportDisconnectedEventData:GetString .emmylua/Events.d.lua:2156 #1',
          { kind: 'string' },
        ),
        Port: checkSdkReturn(
          data.GetInt('Port'),
          'TransportDisconnectedEventData:GetInt .emmylua/Events.d.lua:2155 #1',
          { kind: 'integer' },
        ),
        Protocol: checkSdkReturn(
          data.GetString('Protocol'),
          'TransportDisconnectedEventData:GetString .emmylua/Events.d.lua:2157 #1',
          { kind: 'string' },
        ),
        Reason: checkSdkReturn(
          data.GetString('Reason'),
          'TransportDisconnectedEventData:GetString .emmylua/Events.d.lua:2158 #1',
          { kind: 'string' },
        ),
      })
    }
    if (sender === undefined) Raw.SubscribeToEvent('TransportDisconnected', receive)
    else Raw.SubscribeToEvent(sender, 'TransportDisconnected', receive)
  },
  UIDropFile: (callback, sender) => {
    const receive = function (this: void, _type: unknown, data: Raw.UIDropFileEventData) {
      if (callback.kind === 'fields') {
        callback.receive('UIDropFile', {
          FileName: VariantWithString.wrap(data.FileName),
          Element: {
            GetPtr: () => eventPointer(data.Element, 'UIElement'),
          },
          X: VariantWithInt.wrap(data.X),
          Y: VariantWithInt.wrap(data.Y),
          ElementX: VariantWithInt.wrap(data.ElementX),
          ElementY: VariantWithInt.wrap(data.ElementY),
        })
        return
      }
      callback.receive('UIDropFile', {
        FileName: checkSdkReturn(
          data.GetString('FileName'),
          'UIDropFileEventData:GetString .emmylua/Events.d.lua:2173 #1',
          { kind: 'string' },
        ),
        Element: UIElementInstance.wrap(
          checkSdkReturn(
            data.GetPtr('Element'),
            'UIDropFileEventData:GetPtr .emmylua/Events.d.lua:2172 #1',
            {
              kind: 'UIElement',
              classes: [
                'UIElement',
                'BorderImage',
                'Button',
                'CheckBox',
                'Cursor',
                'DropDownList',
                'LineEdit',
                'HierarchyContainer',
                'ListView',
                'Menu',
                'ProgressBar',
                'ScrollBar',
                'ScrollView',
                'Slider',
                'Sprite',
                'Text',
                'ToolTip',
                'UISelectable',
                'View3D',
                'Window',
              ],
            },
          ),
        ),
        X: checkSdkReturn(
          data.GetInt('X'),
          'UIDropFileEventData:GetInt .emmylua/Events.d.lua:2168 #1',
          { kind: 'integer' },
        ),
        Y: checkSdkReturn(
          data.GetInt('Y'),
          'UIDropFileEventData:GetInt .emmylua/Events.d.lua:2169 #1',
          { kind: 'integer' },
        ),
        ElementX: checkSdkReturn(
          data.GetInt('ElementX'),
          'UIDropFileEventData:GetInt .emmylua/Events.d.lua:2170 #1',
          { kind: 'integer' },
        ),
        ElementY: checkSdkReturn(
          data.GetInt('ElementY'),
          'UIDropFileEventData:GetInt .emmylua/Events.d.lua:2171 #1',
          { kind: 'integer' },
        ),
      })
    }
    if (sender === undefined) Raw.SubscribeToEvent('UIDropFile', receive)
    else Raw.SubscribeToEvent(sender, 'UIDropFile', receive)
  },
  UIMouseClick: (callback, sender) => {
    const receive = function (this: void, _type: unknown, data: Raw.UIMouseClickEventData) {
      if (callback.kind === 'fields') {
        callback.receive('UIMouseClick', {
          Element: {
            GetPtr: () => eventPointer(data.Element, 'UIElement'),
          },
          X: VariantWithInt.wrap(data.X),
          Y: VariantWithInt.wrap(data.Y),
          Button: VariantWithInt.wrap(data.Button),
          Buttons: VariantWithInt.wrap(data.Buttons),
          Qualifiers: VariantWithInt.wrap(data.Qualifiers),
        })
        return
      }
      callback.receive('UIMouseClick', {
        Element: UIElementInstance.wrap(
          checkSdkReturn(
            data.GetPtr('Element'),
            'UIMouseClickEventData:GetPtr .emmylua/Events.d.lua:2188 #1',
            {
              kind: 'UIElement',
              classes: [
                'UIElement',
                'BorderImage',
                'Button',
                'CheckBox',
                'Cursor',
                'DropDownList',
                'LineEdit',
                'HierarchyContainer',
                'ListView',
                'Menu',
                'ProgressBar',
                'ScrollBar',
                'ScrollView',
                'Slider',
                'Sprite',
                'Text',
                'ToolTip',
                'UISelectable',
                'View3D',
                'Window',
              ],
            },
          ),
        ),
        X: checkSdkReturn(
          data.GetInt('X'),
          'UIMouseClickEventData:GetInt .emmylua/Events.d.lua:2183 #1',
          { kind: 'integer' },
        ),
        Y: checkSdkReturn(
          data.GetInt('Y'),
          'UIMouseClickEventData:GetInt .emmylua/Events.d.lua:2184 #1',
          { kind: 'integer' },
        ),
        Button: checkSdkReturn(
          data.GetInt('Button'),
          'UIMouseClickEventData:GetInt .emmylua/Events.d.lua:2185 #1',
          { kind: 'integer' },
        ),
        Buttons: checkSdkReturn(
          data.GetInt('Buttons'),
          'UIMouseClickEventData:GetInt .emmylua/Events.d.lua:2186 #1',
          { kind: 'integer' },
        ),
        Qualifiers: checkSdkReturn(
          data.GetInt('Qualifiers'),
          'UIMouseClickEventData:GetInt .emmylua/Events.d.lua:2187 #1',
          { kind: 'integer' },
        ),
      })
    }
    if (sender === undefined) Raw.SubscribeToEvent('UIMouseClick', receive)
    else Raw.SubscribeToEvent(sender, 'UIMouseClick', receive)
  },
  UIMouseClickEnd: (callback, sender) => {
    const receive = function (this: void, _type: unknown, data: Raw.UIMouseClickEndEventData) {
      if (callback.kind === 'fields') {
        callback.receive('UIMouseClickEnd', {
          Element: {
            GetPtr: () => eventPointer(data.Element, 'UIElement'),
          },
          BeginElement: {
            GetPtr: () => eventPointer(data.BeginElement, 'UIElement'),
          },
          X: VariantWithInt.wrap(data.X),
          Y: VariantWithInt.wrap(data.Y),
          Button: VariantWithInt.wrap(data.Button),
          Buttons: VariantWithInt.wrap(data.Buttons),
          Qualifiers: VariantWithInt.wrap(data.Qualifiers),
        })
        return
      }
      callback.receive('UIMouseClickEnd', {
        Element: UIElementInstance.wrap(
          checkSdkReturn(
            data.GetPtr('Element'),
            'UIMouseClickEndEventData:GetPtr .emmylua/Events.d.lua:2204 #1',
            {
              kind: 'UIElement',
              classes: [
                'UIElement',
                'BorderImage',
                'Button',
                'CheckBox',
                'Cursor',
                'DropDownList',
                'LineEdit',
                'HierarchyContainer',
                'ListView',
                'Menu',
                'ProgressBar',
                'ScrollBar',
                'ScrollView',
                'Slider',
                'Sprite',
                'Text',
                'ToolTip',
                'UISelectable',
                'View3D',
                'Window',
              ],
            },
          ),
        ),
        BeginElement: UIElementInstance.wrap(
          checkSdkReturn(
            data.GetPtr('BeginElement'),
            'UIMouseClickEndEventData:GetPtr .emmylua/Events.d.lua:2205 #1',
            {
              kind: 'UIElement',
              classes: [
                'UIElement',
                'BorderImage',
                'Button',
                'CheckBox',
                'Cursor',
                'DropDownList',
                'LineEdit',
                'HierarchyContainer',
                'ListView',
                'Menu',
                'ProgressBar',
                'ScrollBar',
                'ScrollView',
                'Slider',
                'Sprite',
                'Text',
                'ToolTip',
                'UISelectable',
                'View3D',
                'Window',
              ],
            },
          ),
        ),
        X: checkSdkReturn(
          data.GetInt('X'),
          'UIMouseClickEndEventData:GetInt .emmylua/Events.d.lua:2199 #1',
          { kind: 'integer' },
        ),
        Y: checkSdkReturn(
          data.GetInt('Y'),
          'UIMouseClickEndEventData:GetInt .emmylua/Events.d.lua:2200 #1',
          { kind: 'integer' },
        ),
        Button: checkSdkReturn(
          data.GetInt('Button'),
          'UIMouseClickEndEventData:GetInt .emmylua/Events.d.lua:2201 #1',
          { kind: 'integer' },
        ),
        Buttons: checkSdkReturn(
          data.GetInt('Buttons'),
          'UIMouseClickEndEventData:GetInt .emmylua/Events.d.lua:2202 #1',
          { kind: 'integer' },
        ),
        Qualifiers: checkSdkReturn(
          data.GetInt('Qualifiers'),
          'UIMouseClickEndEventData:GetInt .emmylua/Events.d.lua:2203 #1',
          { kind: 'integer' },
        ),
      })
    }
    if (sender === undefined) Raw.SubscribeToEvent('UIMouseClickEnd', receive)
    else Raw.SubscribeToEvent(sender, 'UIMouseClickEnd', receive)
  },
  UIMouseClickReplay: (callback, sender) => {
    const receive = function (this: void, _type: unknown, data: Raw.UIMouseClickReplayEventData) {
      if (callback.kind === 'fields') {
        callback.receive('UIMouseClickReplay', {
          Control: VariantWithString.wrap(data.Control),
          X: VariantWithInt.wrap(data.X),
          Y: VariantWithInt.wrap(data.Y),
          Button: VariantWithInt.wrap(data.Button),
          Buttons: VariantWithInt.wrap(data.Buttons),
          Qualifiers: VariantWithInt.wrap(data.Qualifiers),
        })
        return
      }
      callback.receive('UIMouseClickReplay', {
        Control: checkSdkReturn(
          data.GetString('Control'),
          'UIMouseClickReplayEventData:GetString .emmylua/Events.d.lua:2220 #1',
          { kind: 'string' },
        ),
        X: checkSdkReturn(
          data.GetInt('X'),
          'UIMouseClickReplayEventData:GetInt .emmylua/Events.d.lua:2215 #1',
          { kind: 'integer' },
        ),
        Y: checkSdkReturn(
          data.GetInt('Y'),
          'UIMouseClickReplayEventData:GetInt .emmylua/Events.d.lua:2216 #1',
          { kind: 'integer' },
        ),
        Button: checkSdkReturn(
          data.GetInt('Button'),
          'UIMouseClickReplayEventData:GetInt .emmylua/Events.d.lua:2217 #1',
          { kind: 'integer' },
        ),
        Buttons: checkSdkReturn(
          data.GetInt('Buttons'),
          'UIMouseClickReplayEventData:GetInt .emmylua/Events.d.lua:2218 #1',
          { kind: 'integer' },
        ),
        Qualifiers: checkSdkReturn(
          data.GetInt('Qualifiers'),
          'UIMouseClickReplayEventData:GetInt .emmylua/Events.d.lua:2219 #1',
          { kind: 'integer' },
        ),
      })
    }
    if (sender === undefined) Raw.SubscribeToEvent('UIMouseClickReplay', receive)
    else Raw.SubscribeToEvent(sender, 'UIMouseClickReplay', receive)
  },
  UIMouseClickReplayPlay: (callback, sender) => {
    const receive = function (
      this: void,
      _type: unknown,
      data: Raw.UIMouseClickReplayPlayEventData,
    ) {
      if (callback.kind === 'fields') {
        callback.receive('UIMouseClickReplayPlay', {
          Control: VariantWithString.wrap(data.Control),
          X: VariantWithInt.wrap(data.X),
          Y: VariantWithInt.wrap(data.Y),
          Button: VariantWithInt.wrap(data.Button),
          Buttons: VariantWithInt.wrap(data.Buttons),
          Qualifiers: VariantWithInt.wrap(data.Qualifiers),
        })
        return
      }
      callback.receive('UIMouseClickReplayPlay', {
        Control: checkSdkReturn(
          data.GetString('Control'),
          'UIMouseClickReplayPlayEventData:GetString .emmylua/Events.d.lua:2235 #1',
          { kind: 'string' },
        ),
        X: checkSdkReturn(
          data.GetInt('X'),
          'UIMouseClickReplayPlayEventData:GetInt .emmylua/Events.d.lua:2230 #1',
          { kind: 'integer' },
        ),
        Y: checkSdkReturn(
          data.GetInt('Y'),
          'UIMouseClickReplayPlayEventData:GetInt .emmylua/Events.d.lua:2231 #1',
          { kind: 'integer' },
        ),
        Button: checkSdkReturn(
          data.GetInt('Button'),
          'UIMouseClickReplayPlayEventData:GetInt .emmylua/Events.d.lua:2232 #1',
          { kind: 'integer' },
        ),
        Buttons: checkSdkReturn(
          data.GetInt('Buttons'),
          'UIMouseClickReplayPlayEventData:GetInt .emmylua/Events.d.lua:2233 #1',
          { kind: 'integer' },
        ),
        Qualifiers: checkSdkReturn(
          data.GetInt('Qualifiers'),
          'UIMouseClickReplayPlayEventData:GetInt .emmylua/Events.d.lua:2234 #1',
          { kind: 'integer' },
        ),
      })
    }
    if (sender === undefined) Raw.SubscribeToEvent('UIMouseClickReplayPlay', receive)
    else Raw.SubscribeToEvent(sender, 'UIMouseClickReplayPlay', receive)
  },
  UIMouseClicked: (callback, sender) => {
    const receive = function (this: void, _type: unknown, data: Raw.UIMouseClickedEventData) {
      if (callback.kind === 'fields') {
        callback.receive('UIMouseClicked', {
          Element: {
            GetPtr: () => eventPointer(data.Element, 'UIElement'),
          },
          BeginElement: {
            GetPtr: () => eventPointer(data.BeginElement, 'UIElement'),
          },
          X: VariantWithInt.wrap(data.X),
          Y: VariantWithInt.wrap(data.Y),
          Button: VariantWithInt.wrap(data.Button),
          Buttons: VariantWithInt.wrap(data.Buttons),
          Qualifiers: VariantWithInt.wrap(data.Qualifiers),
        })
        return
      }
      callback.receive('UIMouseClicked', {
        Element: UIElementInstance.wrap(
          checkSdkReturn(
            data.GetPtr('Element'),
            'UIMouseClickedEventData:GetPtr .emmylua/Events.d.lua:2251 #1',
            {
              kind: 'UIElement',
              classes: [
                'UIElement',
                'BorderImage',
                'Button',
                'CheckBox',
                'Cursor',
                'DropDownList',
                'LineEdit',
                'HierarchyContainer',
                'ListView',
                'Menu',
                'ProgressBar',
                'ScrollBar',
                'ScrollView',
                'Slider',
                'Sprite',
                'Text',
                'ToolTip',
                'UISelectable',
                'View3D',
                'Window',
              ],
            },
          ),
        ),
        BeginElement: UIElementInstance.wrap(
          checkSdkReturn(
            data.GetPtr('BeginElement'),
            'UIMouseClickedEventData:GetPtr .emmylua/Events.d.lua:2252 #1',
            {
              kind: 'UIElement',
              classes: [
                'UIElement',
                'BorderImage',
                'Button',
                'CheckBox',
                'Cursor',
                'DropDownList',
                'LineEdit',
                'HierarchyContainer',
                'ListView',
                'Menu',
                'ProgressBar',
                'ScrollBar',
                'ScrollView',
                'Slider',
                'Sprite',
                'Text',
                'ToolTip',
                'UISelectable',
                'View3D',
                'Window',
              ],
            },
          ),
        ),
        X: checkSdkReturn(
          data.GetInt('X'),
          'UIMouseClickedEventData:GetInt .emmylua/Events.d.lua:2246 #1',
          { kind: 'integer' },
        ),
        Y: checkSdkReturn(
          data.GetInt('Y'),
          'UIMouseClickedEventData:GetInt .emmylua/Events.d.lua:2247 #1',
          { kind: 'integer' },
        ),
        Button: checkSdkReturn(
          data.GetInt('Button'),
          'UIMouseClickedEventData:GetInt .emmylua/Events.d.lua:2248 #1',
          { kind: 'integer' },
        ),
        Buttons: checkSdkReturn(
          data.GetInt('Buttons'),
          'UIMouseClickedEventData:GetInt .emmylua/Events.d.lua:2249 #1',
          { kind: 'integer' },
        ),
        Qualifiers: checkSdkReturn(
          data.GetInt('Qualifiers'),
          'UIMouseClickedEventData:GetInt .emmylua/Events.d.lua:2250 #1',
          { kind: 'integer' },
        ),
      })
    }
    if (sender === undefined) Raw.SubscribeToEvent('UIMouseClicked', receive)
    else Raw.SubscribeToEvent(sender, 'UIMouseClicked', receive)
  },
  UIMouseDoubleClick: (callback, sender) => {
    const receive = function (this: void, _type: unknown, data: Raw.UIMouseDoubleClickEventData) {
      if (callback.kind === 'fields') {
        callback.receive('UIMouseDoubleClick', {
          Element: {
            GetPtr: () => eventPointer(data.Element, 'UIElement'),
          },
          X: VariantWithInt.wrap(data.X),
          Y: VariantWithInt.wrap(data.Y),
          XBegin: VariantWithInt.wrap(data.XBegin),
          YBegin: VariantWithInt.wrap(data.YBegin),
          Button: VariantWithInt.wrap(data.Button),
          Buttons: VariantWithInt.wrap(data.Buttons),
          Qualifiers: VariantWithInt.wrap(data.Qualifiers),
        })
        return
      }
      callback.receive('UIMouseDoubleClick', {
        Element: UIElementInstance.wrap(
          checkSdkReturn(
            data.GetPtr('Element'),
            'UIMouseDoubleClickEventData:GetPtr .emmylua/Events.d.lua:2271 #1',
            {
              kind: 'UIElement',
              classes: [
                'UIElement',
                'BorderImage',
                'Button',
                'CheckBox',
                'Cursor',
                'DropDownList',
                'LineEdit',
                'HierarchyContainer',
                'ListView',
                'Menu',
                'ProgressBar',
                'ScrollBar',
                'ScrollView',
                'Slider',
                'Sprite',
                'Text',
                'ToolTip',
                'UISelectable',
                'View3D',
                'Window',
              ],
            },
          ),
        ),
        X: checkSdkReturn(
          data.GetInt('X'),
          'UIMouseDoubleClickEventData:GetInt .emmylua/Events.d.lua:2264 #1',
          { kind: 'integer' },
        ),
        Y: checkSdkReturn(
          data.GetInt('Y'),
          'UIMouseDoubleClickEventData:GetInt .emmylua/Events.d.lua:2265 #1',
          { kind: 'integer' },
        ),
        XBegin: checkSdkReturn(
          data.GetInt('XBegin'),
          'UIMouseDoubleClickEventData:GetInt .emmylua/Events.d.lua:2266 #1',
          { kind: 'integer' },
        ),
        YBegin: checkSdkReturn(
          data.GetInt('YBegin'),
          'UIMouseDoubleClickEventData:GetInt .emmylua/Events.d.lua:2267 #1',
          { kind: 'integer' },
        ),
        Button: checkSdkReturn(
          data.GetInt('Button'),
          'UIMouseDoubleClickEventData:GetInt .emmylua/Events.d.lua:2268 #1',
          { kind: 'integer' },
        ),
        Buttons: checkSdkReturn(
          data.GetInt('Buttons'),
          'UIMouseDoubleClickEventData:GetInt .emmylua/Events.d.lua:2269 #1',
          { kind: 'integer' },
        ),
        Qualifiers: checkSdkReturn(
          data.GetInt('Qualifiers'),
          'UIMouseDoubleClickEventData:GetInt .emmylua/Events.d.lua:2270 #1',
          { kind: 'integer' },
        ),
      })
    }
    if (sender === undefined) Raw.SubscribeToEvent('UIMouseDoubleClick', receive)
    else Raw.SubscribeToEvent(sender, 'UIMouseDoubleClick', receive)
  },
  UIMouseEnter: (callback, sender) => {
    const receive = function (this: void, _type: unknown, data: Raw.UIMouseEnterEventData) {
      if (callback.kind === 'fields') {
        callback.receive('UIMouseEnter', {
          Element: {
            GetPtr: () => eventPointer(data.Element, 'UIElement'),
          },
        })
        return
      }
      callback.receive('UIMouseEnter', {
        Element: UIElementInstance.wrap(
          checkSdkReturn(
            data.GetPtr('Element'),
            'UIMouseEnterEventData:GetPtr .emmylua/Events.d.lua:2276 #1',
            {
              kind: 'UIElement',
              classes: [
                'UIElement',
                'BorderImage',
                'Button',
                'CheckBox',
                'Cursor',
                'DropDownList',
                'LineEdit',
                'HierarchyContainer',
                'ListView',
                'Menu',
                'ProgressBar',
                'ScrollBar',
                'ScrollView',
                'Slider',
                'Sprite',
                'Text',
                'ToolTip',
                'UISelectable',
                'View3D',
                'Window',
              ],
            },
          ),
        ),
      })
    }
    if (sender === undefined) Raw.SubscribeToEvent('UIMouseEnter', receive)
    else Raw.SubscribeToEvent(sender, 'UIMouseEnter', receive)
  },
  UIMouseLeave: (callback, sender) => {
    const receive = function (this: void, _type: unknown, data: Raw.UIMouseLeaveEventData) {
      if (callback.kind === 'fields') {
        callback.receive('UIMouseLeave', {
          Element: {
            GetPtr: () => eventPointer(data.Element, 'UIElement'),
          },
        })
        return
      }
      callback.receive('UIMouseLeave', {
        Element: UIElementInstance.wrap(
          checkSdkReturn(
            data.GetPtr('Element'),
            'UIMouseLeaveEventData:GetPtr .emmylua/Events.d.lua:2281 #1',
            {
              kind: 'UIElement',
              classes: [
                'UIElement',
                'BorderImage',
                'Button',
                'CheckBox',
                'Cursor',
                'DropDownList',
                'LineEdit',
                'HierarchyContainer',
                'ListView',
                'Menu',
                'ProgressBar',
                'ScrollBar',
                'ScrollView',
                'Slider',
                'Sprite',
                'Text',
                'ToolTip',
                'UISelectable',
                'View3D',
                'Window',
              ],
            },
          ),
        ),
      })
    }
    if (sender === undefined) Raw.SubscribeToEvent('UIMouseLeave', receive)
    else Raw.SubscribeToEvent(sender, 'UIMouseLeave', receive)
  },
  UIMouseRealClick: (callback, sender) => {
    const receive = function (this: void, _type: unknown, data: Raw.UIMouseRealClickEventData) {
      if (callback.kind === 'fields') {
        callback.receive('UIMouseRealClick', {
          Element: {
            GetPtr: () => eventPointer(data.Element, 'UIElement'),
          },
          X: VariantWithInt.wrap(data.X),
          Y: VariantWithInt.wrap(data.Y),
          Button: VariantWithInt.wrap(data.Button),
          Buttons: VariantWithInt.wrap(data.Buttons),
          Qualifiers: VariantWithInt.wrap(data.Qualifiers),
        })
        return
      }
      callback.receive('UIMouseRealClick', {
        Element: UIElementInstance.wrap(
          checkSdkReturn(
            data.GetPtr('Element'),
            'UIMouseRealClickEventData:GetPtr .emmylua/Events.d.lua:2296 #1',
            {
              kind: 'UIElement',
              classes: [
                'UIElement',
                'BorderImage',
                'Button',
                'CheckBox',
                'Cursor',
                'DropDownList',
                'LineEdit',
                'HierarchyContainer',
                'ListView',
                'Menu',
                'ProgressBar',
                'ScrollBar',
                'ScrollView',
                'Slider',
                'Sprite',
                'Text',
                'ToolTip',
                'UISelectable',
                'View3D',
                'Window',
              ],
            },
          ),
        ),
        X: checkSdkReturn(
          data.GetInt('X'),
          'UIMouseRealClickEventData:GetInt .emmylua/Events.d.lua:2291 #1',
          { kind: 'integer' },
        ),
        Y: checkSdkReturn(
          data.GetInt('Y'),
          'UIMouseRealClickEventData:GetInt .emmylua/Events.d.lua:2292 #1',
          { kind: 'integer' },
        ),
        Button: checkSdkReturn(
          data.GetInt('Button'),
          'UIMouseRealClickEventData:GetInt .emmylua/Events.d.lua:2293 #1',
          { kind: 'integer' },
        ),
        Buttons: checkSdkReturn(
          data.GetInt('Buttons'),
          'UIMouseRealClickEventData:GetInt .emmylua/Events.d.lua:2294 #1',
          { kind: 'integer' },
        ),
        Qualifiers: checkSdkReturn(
          data.GetInt('Qualifiers'),
          'UIMouseRealClickEventData:GetInt .emmylua/Events.d.lua:2295 #1',
          { kind: 'integer' },
        ),
      })
    }
    if (sender === undefined) Raw.SubscribeToEvent('UIMouseRealClick', receive)
    else Raw.SubscribeToEvent(sender, 'UIMouseRealClick', receive)
  },
  UnhandledKey: (callback, sender) => {
    const receive = function (this: void, _type: unknown, data: Raw.UnhandledKeyEventData) {
      if (callback.kind === 'fields') {
        callback.receive('UnhandledKey', {
          Element: {
            GetPtr: () => eventPointer(data.Element, 'UIElement'),
          },
          Key: VariantWithInt.wrap(data.Key),
          Buttons: VariantWithInt.wrap(data.Buttons),
          Qualifiers: VariantWithInt.wrap(data.Qualifiers),
        })
        return
      }
      callback.receive('UnhandledKey', {
        Element: UIElementInstance.wrap(
          checkSdkReturn(
            data.GetPtr('Element'),
            'UnhandledKeyEventData:GetPtr .emmylua/Events.d.lua:2307 #1',
            {
              kind: 'UIElement',
              classes: [
                'UIElement',
                'BorderImage',
                'Button',
                'CheckBox',
                'Cursor',
                'DropDownList',
                'LineEdit',
                'HierarchyContainer',
                'ListView',
                'Menu',
                'ProgressBar',
                'ScrollBar',
                'ScrollView',
                'Slider',
                'Sprite',
                'Text',
                'ToolTip',
                'UISelectable',
                'View3D',
                'Window',
              ],
            },
          ),
        ),
        Key: checkSdkReturn(
          data.GetInt('Key'),
          'UnhandledKeyEventData:GetInt .emmylua/Events.d.lua:2304 #1',
          { kind: 'integer' },
        ),
        Buttons: checkSdkReturn(
          data.GetInt('Buttons'),
          'UnhandledKeyEventData:GetInt .emmylua/Events.d.lua:2305 #1',
          { kind: 'integer' },
        ),
        Qualifiers: checkSdkReturn(
          data.GetInt('Qualifiers'),
          'UnhandledKeyEventData:GetInt .emmylua/Events.d.lua:2306 #1',
          { kind: 'integer' },
        ),
      })
    }
    if (sender === undefined) Raw.SubscribeToEvent('UnhandledKey', receive)
    else Raw.SubscribeToEvent(sender, 'UnhandledKey', receive)
  },
  UnknownResourceType: (callback, sender) => {
    const receive = function (this: void, _type: unknown, data: Raw.UnknownResourceTypeEventData) {
      if (callback.kind === 'fields') {
        callback.receive('UnknownResourceType', {
          ResourceType: VariantWithStringHash.wrap(data.ResourceType),
        })
        return
      }
      callback.receive('UnknownResourceType', {
        ResourceType: StringHashInstance.wrap(
          checkSdkReturn(
            data.GetStringHash('ResourceType'),
            'UnknownResourceTypeEventData:GetStringHash .emmylua/Events.d.lua:2312 #1',
            { kind: 'StringHash', classes: ['StringHash'] },
          ),
        ),
      })
    }
    if (sender === undefined) Raw.SubscribeToEvent('UnknownResourceType', receive)
    else Raw.SubscribeToEvent(sender, 'UnknownResourceType', receive)
  },
  Update: (callback, sender) => {
    const receive = function (this: void, _type: unknown, data: Raw.UpdateEventData) {
      if (callback.kind === 'fields') {
        callback.receive('Update', { TimeStep: VariantWithFloat.wrap(data.TimeStep) })
        return
      }
      callback.receive('Update', {
        TimeStep: checkSdkReturn(
          data.GetFloat('TimeStep'),
          'UpdateEventData:GetFloat .emmylua/Events.d.lua:2317 #1',
          { kind: 'number' },
        ),
      })
    }
    if (sender === undefined) Raw.SubscribeToEvent('Update', receive)
    else Raw.SubscribeToEvent(sender, 'Update', receive)
  },
  UpdateSmoothing: (callback, sender) => {
    const receive = function (this: void, _type: unknown, data: Raw.UpdateSmoothingEventData) {
      if (callback.kind === 'fields') {
        callback.receive('UpdateSmoothing', {
          Constant: VariantWithFloat.wrap(data.Constant),
          SquaredSnapThreshold: VariantWithFloat.wrap(data.SquaredSnapThreshold),
        })
        return
      }
      callback.receive('UpdateSmoothing', {
        Constant: checkSdkReturn(
          data.GetFloat('Constant'),
          'UpdateSmoothingEventData:GetFloat .emmylua/Events.d.lua:2323 #1',
          { kind: 'number' },
        ),
        SquaredSnapThreshold: checkSdkReturn(
          data.GetFloat('SquaredSnapThreshold'),
          'UpdateSmoothingEventData:GetFloat .emmylua/Events.d.lua:2324 #1',
          { kind: 'number' },
        ),
      })
    }
    if (sender === undefined) Raw.SubscribeToEvent('UpdateSmoothing', receive)
    else Raw.SubscribeToEvent(sender, 'UpdateSmoothing', receive)
  },
  UserStat: (callback, sender) => {
    const receive = function (this: void, _type: unknown, data: Raw.UserStatEventData) {
      if (callback.kind === 'fields') {
        callback.receive('UserStat', {
          Type: VariantWithString.wrap(data.Type),
          Arg: VariantWithString.wrap(data.Arg),
        })
        return
      }
      callback.receive('UserStat', {
        Type: checkSdkReturn(
          data.GetString('Type'),
          'UserStatEventData:GetString .emmylua/Events.d.lua:2330 #1',
          { kind: 'string' },
        ),
        Arg: checkSdkReturn(
          data.GetString('Arg'),
          'UserStatEventData:GetString .emmylua/Events.d.lua:2331 #1',
          { kind: 'string' },
        ),
      })
    }
    if (sender === undefined) Raw.SubscribeToEvent('UserStat', receive)
    else Raw.SubscribeToEvent(sender, 'UserStat', receive)
  },
  ViewBakeShadowMap: (callback, sender) => {
    const receive = function (this: void) {
      callback.receive('ViewBakeShadowMap')
    }
    if (sender === undefined) Raw.SubscribeToEvent('ViewBakeShadowMap', receive)
    else Raw.SubscribeToEvent(sender, 'ViewBakeShadowMap', receive)
  },
  ViewBuffersReady: (callback, sender) => {
    const receive = function (this: void, _type: unknown, data: Raw.ViewBuffersReadyEventData) {
      if (callback.kind === 'fields') {
        callback.receive('ViewBuffersReady', {
          View: ViewInstance.wrap(
            checkSdkReturn(
              readViewPointer(VariantWithPtr.readVoidPointer(data.View, 'View')),
              'ViewBuffersReadyEventData:GetPtr .emmylua/Events.d.lua:2343 #1',
              { kind: 'View', classes: ['View'] },
            ),
          ),
          Texture: {
            GetPtr: () => eventPointer(data.Texture, 'Texture'),
          },
          Surface: RenderSurfaceInstance.wrap(
            checkSdkReturn(
              readRenderSurfacePointer(
                VariantWithPtr.readVoidPointer(data.Surface, 'RenderSurface'),
              ),
              'ViewBuffersReadyEventData:GetPtr .emmylua/Events.d.lua:2345 #1',
              { kind: 'RenderSurface', classes: ['RenderSurface'] },
            ),
          ),
          Scene: {
            GetPtr: () => eventPointer(data.Scene, 'Scene'),
          },
          Camera: {
            GetPtr: () => eventPointer(data.Camera, 'Camera'),
          },
        })
        return
      }
      callback.receive('ViewBuffersReady', {
        View: ViewInstance.wrap(
          checkSdkReturn(
            data.GetPtr('View'),
            'ViewBuffersReadyEventData:GetPtr .emmylua/Events.d.lua:2343 #1',
            { kind: 'View', classes: ['View'] },
          ),
        ),
        Texture: TextureInstance.wrap(
          checkSdkReturn(
            data.GetPtr('Texture'),
            'ViewBuffersReadyEventData:GetPtr .emmylua/Events.d.lua:2344 #1',
            {
              kind: 'Texture',
              classes: [
                'Texture',
                'Texture2D',
                'Texture2DArray',
                'Texture3D',
                'TextureCube',
                'VideoTexture',
              ],
            },
          ),
        ),
        Surface: RenderSurfaceInstance.wrap(
          checkSdkReturn(
            data.GetPtr('Surface'),
            'ViewBuffersReadyEventData:GetPtr .emmylua/Events.d.lua:2345 #1',
            { kind: 'RenderSurface', classes: ['RenderSurface'] },
          ),
        ),
        Scene: SceneInstance.wrap(
          checkSdkReturn(
            data.GetPtr('Scene'),
            'ViewBuffersReadyEventData:GetPtr .emmylua/Events.d.lua:2346 #1',
            { kind: 'Scene', classes: ['Scene'] },
          ),
        ),
        Camera: CameraInstance.wrap(
          checkSdkReturn(
            data.GetPtr('Camera'),
            'ViewBuffersReadyEventData:GetPtr .emmylua/Events.d.lua:2347 #1',
            { kind: 'Camera', classes: ['Camera'] },
          ),
        ),
      })
    }
    if (sender === undefined) Raw.SubscribeToEvent('ViewBuffersReady', receive)
    else Raw.SubscribeToEvent(sender, 'ViewBuffersReady', receive)
  },
  ViewChanged: (callback, sender) => {
    const receive = function (this: void, _type: unknown, data: Raw.ViewChangedEventData) {
      if (callback.kind === 'fields') {
        callback.receive('ViewChanged', {
          Element: {
            GetPtr: () => eventPointer(data.Element, 'UIElement'),
          },
          X: VariantWithInt.wrap(data.X),
          Y: VariantWithInt.wrap(data.Y),
        })
        return
      }
      callback.receive('ViewChanged', {
        Element: UIElementInstance.wrap(
          checkSdkReturn(
            data.GetPtr('Element'),
            'ViewChangedEventData:GetPtr .emmylua/Events.d.lua:2356 #1',
            {
              kind: 'UIElement',
              classes: [
                'UIElement',
                'BorderImage',
                'Button',
                'CheckBox',
                'Cursor',
                'DropDownList',
                'LineEdit',
                'HierarchyContainer',
                'ListView',
                'Menu',
                'ProgressBar',
                'ScrollBar',
                'ScrollView',
                'Slider',
                'Sprite',
                'Text',
                'ToolTip',
                'UISelectable',
                'View3D',
                'Window',
              ],
            },
          ),
        ),
        X: checkSdkReturn(
          data.GetInt('X'),
          'ViewChangedEventData:GetInt .emmylua/Events.d.lua:2354 #1',
          { kind: 'integer' },
        ),
        Y: checkSdkReturn(
          data.GetInt('Y'),
          'ViewChangedEventData:GetInt .emmylua/Events.d.lua:2355 #1',
          { kind: 'integer' },
        ),
      })
    }
    if (sender === undefined) Raw.SubscribeToEvent('ViewChanged', receive)
    else Raw.SubscribeToEvent(sender, 'ViewChanged', receive)
  },
  ViewGlobalShaderParameters: (callback, sender) => {
    const receive = function (
      this: void,
      _type: unknown,
      data: Raw.ViewGlobalShaderParametersEventData,
    ) {
      if (callback.kind === 'fields') {
        callback.receive('ViewGlobalShaderParameters', {
          View: ViewInstance.wrap(
            checkSdkReturn(
              readViewPointer(VariantWithPtr.readVoidPointer(data.View, 'View')),
              'ViewGlobalShaderParametersEventData:GetPtr .emmylua/Events.d.lua:2365 #1',
              { kind: 'View', classes: ['View'] },
            ),
          ),
          Texture: {
            GetPtr: () => eventPointer(data.Texture, 'Texture'),
          },
          Surface: RenderSurfaceInstance.wrap(
            checkSdkReturn(
              readRenderSurfacePointer(
                VariantWithPtr.readVoidPointer(data.Surface, 'RenderSurface'),
              ),
              'ViewGlobalShaderParametersEventData:GetPtr .emmylua/Events.d.lua:2367 #1',
              { kind: 'RenderSurface', classes: ['RenderSurface'] },
            ),
          ),
          Scene: {
            GetPtr: () => eventPointer(data.Scene, 'Scene'),
          },
          Camera: {
            GetPtr: () => eventPointer(data.Camera, 'Camera'),
          },
        })
        return
      }
      callback.receive('ViewGlobalShaderParameters', {
        View: ViewInstance.wrap(
          checkSdkReturn(
            data.GetPtr('View'),
            'ViewGlobalShaderParametersEventData:GetPtr .emmylua/Events.d.lua:2365 #1',
            { kind: 'View', classes: ['View'] },
          ),
        ),
        Texture: TextureInstance.wrap(
          checkSdkReturn(
            data.GetPtr('Texture'),
            'ViewGlobalShaderParametersEventData:GetPtr .emmylua/Events.d.lua:2366 #1',
            {
              kind: 'Texture',
              classes: [
                'Texture',
                'Texture2D',
                'Texture2DArray',
                'Texture3D',
                'TextureCube',
                'VideoTexture',
              ],
            },
          ),
        ),
        Surface: RenderSurfaceInstance.wrap(
          checkSdkReturn(
            data.GetPtr('Surface'),
            'ViewGlobalShaderParametersEventData:GetPtr .emmylua/Events.d.lua:2367 #1',
            { kind: 'RenderSurface', classes: ['RenderSurface'] },
          ),
        ),
        Scene: SceneInstance.wrap(
          checkSdkReturn(
            data.GetPtr('Scene'),
            'ViewGlobalShaderParametersEventData:GetPtr .emmylua/Events.d.lua:2368 #1',
            { kind: 'Scene', classes: ['Scene'] },
          ),
        ),
        Camera: CameraInstance.wrap(
          checkSdkReturn(
            data.GetPtr('Camera'),
            'ViewGlobalShaderParametersEventData:GetPtr .emmylua/Events.d.lua:2369 #1',
            { kind: 'Camera', classes: ['Camera'] },
          ),
        ),
      })
    }
    if (sender === undefined) Raw.SubscribeToEvent('ViewGlobalShaderParameters', receive)
    else Raw.SubscribeToEvent(sender, 'ViewGlobalShaderParameters', receive)
  },
  VisibleChanged: (callback, sender) => {
    const receive = function (this: void, _type: unknown, data: Raw.VisibleChangedEventData) {
      if (callback.kind === 'fields') {
        callback.receive('VisibleChanged', {
          Element: {
            GetPtr: () => eventPointer(data.Element, 'UIElement'),
          },
          Visible: VariantWithBool.wrap(data.Visible),
        })
        return
      }
      callback.receive('VisibleChanged', {
        Element: UIElementInstance.wrap(
          checkSdkReturn(
            data.GetPtr('Element'),
            'VisibleChangedEventData:GetPtr .emmylua/Events.d.lua:2376 #1',
            {
              kind: 'UIElement',
              classes: [
                'UIElement',
                'BorderImage',
                'Button',
                'CheckBox',
                'Cursor',
                'DropDownList',
                'LineEdit',
                'HierarchyContainer',
                'ListView',
                'Menu',
                'ProgressBar',
                'ScrollBar',
                'ScrollView',
                'Slider',
                'Sprite',
                'Text',
                'ToolTip',
                'UISelectable',
                'View3D',
                'Window',
              ],
            },
          ),
        ),
        Visible: checkSdkReturn(
          data.GetBool('Visible'),
          'VisibleChangedEventData:GetBool .emmylua/Events.d.lua:2375 #1',
          { kind: 'boolean' },
        ),
      })
    }
    if (sender === undefined) Raw.SubscribeToEvent('VisibleChanged', receive)
    else Raw.SubscribeToEvent(sender, 'VisibleChanged', receive)
  },
  VoxelAssemblyMemberDetached: (callback, sender) => {
    const receive = function (
      this: void,
      _type: unknown,
      data: Raw.VoxelAssemblyMemberDetachedEventData,
    ) {
      if (callback.kind === 'fields') {
        callback.receive('VoxelAssemblyMemberDetached', {
          Assembly: {
            GetPtr: () => eventPointer(data.Assembly, 'VoxelAssembly'),
          },
          Volume: {
            GetPtr: () => eventPointer(data.Volume, 'VoxelVolume'),
          },
          Force: VariantWithVector3.wrap(data.Force),
          Torque: VariantWithVector3.wrap(data.Torque),
          BreakFactor: VariantWithFloat.wrap(data.BreakFactor),
          Reason: VariantInstance.wrap(data.Reason),
        })
        return
      }
      callback.receive('VoxelAssemblyMemberDetached', {
        Assembly: VoxelAssemblyInstance.wrap(
          checkSdkReturn(
            data.GetPtr('Assembly'),
            'VoxelAssemblyMemberDetachedEventData:GetPtr .emmylua/Events.d.lua:2387 #1',
            { kind: 'VoxelAssembly', classes: ['VoxelAssembly'] },
          ),
        ),
        Volume: VoxelVolumeInstance.wrap(
          checkSdkReturn(
            data.GetPtr('Volume'),
            'VoxelAssemblyMemberDetachedEventData:GetPtr .emmylua/Events.d.lua:2388 #1',
            { kind: 'VoxelVolume', classes: ['VoxelVolume'] },
          ),
        ),
        Force: Vector3Instance.wrap(
          checkSdkReturn(
            data.GetVector3('Force'),
            'VoxelAssemblyMemberDetachedEventData:GetVector3 .emmylua/Events.d.lua:2389 #1',
            { kind: 'Vector3', classes: ['Vector3'] },
          ),
        ),
        Torque: Vector3Instance.wrap(
          checkSdkReturn(
            data.GetVector3('Torque'),
            'VoxelAssemblyMemberDetachedEventData:GetVector3 .emmylua/Events.d.lua:2390 #1',
            { kind: 'Vector3', classes: ['Vector3'] },
          ),
        ),
        BreakFactor: checkSdkReturn(
          data.GetFloat('BreakFactor'),
          'VoxelAssemblyMemberDetachedEventData:GetFloat .emmylua/Events.d.lua:2386 #1',
          { kind: 'number' },
        ),
        Reason: VariantInstance.wrap(data.Reason),
      })
    }
    if (sender === undefined) Raw.SubscribeToEvent('VoxelAssemblyMemberDetached', receive)
    else Raw.SubscribeToEvent(sender, 'VoxelAssemblyMemberDetached', receive)
  },
  VoxelAssemblyRootChanged: (callback, sender) => {
    const receive = function (
      this: void,
      _type: unknown,
      data: Raw.VoxelAssemblyRootChangedEventData,
    ) {
      if (callback.kind === 'fields') {
        callback.receive('VoxelAssemblyRootChanged', {
          Assembly: {
            GetPtr: () => eventPointer(data.Assembly, 'VoxelAssembly'),
          },
          OldRoot: {
            GetPtr: () => eventPointer(data.OldRoot, 'VoxelVolume'),
          },
          NewRoot: {
            GetPtr: () => eventPointer(data.NewRoot, 'VoxelVolume'),
          },
        })
        return
      }
      callback.receive('VoxelAssemblyRootChanged', {
        Assembly: VoxelAssemblyInstance.wrap(
          checkSdkReturn(
            data.GetPtr('Assembly'),
            'VoxelAssemblyRootChangedEventData:GetPtr .emmylua/Events.d.lua:2397 #1',
            { kind: 'VoxelAssembly', classes: ['VoxelAssembly'] },
          ),
        ),
        OldRoot: VoxelVolumeInstance.wrap(
          checkSdkReturn(
            data.GetPtr('OldRoot'),
            'VoxelAssemblyRootChangedEventData:GetPtr .emmylua/Events.d.lua:2398 #1',
            { kind: 'VoxelVolume', classes: ['VoxelVolume'] },
          ),
        ),
        NewRoot: VoxelVolumeInstance.wrap(
          checkSdkReturn(
            data.GetPtr('NewRoot'),
            'VoxelAssemblyRootChangedEventData:GetPtr .emmylua/Events.d.lua:2399 #1',
            { kind: 'VoxelVolume', classes: ['VoxelVolume'] },
          ),
        ),
      })
    }
    if (sender === undefined) Raw.SubscribeToEvent('VoxelAssemblyRootChanged', receive)
    else Raw.SubscribeToEvent(sender, 'VoxelAssemblyRootChanged', receive)
  },
  VoxelContact: (callback, sender) => {
    const receive = function (this: void, _type: unknown, data: Raw.VoxelContactEventData) {
      if (callback.kind === 'fields') {
        callback.receive('VoxelContact', {
          VolumeA: {
            GetPtr: () => eventPointer(data.VolumeA, 'VoxelVolume'),
          },
          VolumeB: {
            GetPtr: () => eventPointer(data.VolumeB, 'VoxelVolume'),
          },
          Position: VariantWithVector3.wrap(data.Position),
          Velocity: VariantWithFloat.wrap(data.Velocity),
        })
        return
      }
      callback.receive('VoxelContact', {
        VolumeA: VoxelVolumeInstance.wrap(
          checkSdkReturn(
            data.GetPtr('VolumeA'),
            'VoxelContactEventData:GetPtr .emmylua/Events.d.lua:2408 #1',
            { kind: 'VoxelVolume', classes: ['VoxelVolume'] },
          ),
        ),
        VolumeB: VoxelVolumeInstance.wrap(
          checkSdkReturn(
            data.GetPtr('VolumeB'),
            'VoxelContactEventData:GetPtr .emmylua/Events.d.lua:2409 #1',
            { kind: 'VoxelVolume', classes: ['VoxelVolume'] },
          ),
        ),
        Position: Vector3Instance.wrap(
          checkSdkReturn(
            data.GetVector3('Position'),
            'VoxelContactEventData:GetVector3 .emmylua/Events.d.lua:2410 #1',
            { kind: 'Vector3', classes: ['Vector3'] },
          ),
        ),
        Velocity: checkSdkReturn(
          data.GetFloat('Velocity'),
          'VoxelContactEventData:GetFloat .emmylua/Events.d.lua:2407 #1',
          { kind: 'number' },
        ),
      })
    }
    if (sender === undefined) Raw.SubscribeToEvent('VoxelContact', receive)
    else Raw.SubscribeToEvent(sender, 'VoxelContact', receive)
  },
  VoxelContentReady: (callback, sender) => {
    const receive = function (this: void, _type: unknown, data: Raw.VoxelContentReadyEventData) {
      if (callback.kind === 'fields') {
        callback.receive('VoxelContentReady', {
          Volume: {
            GetPtr: () => eventPointer(data.Volume, 'VoxelVolume'),
          },
          CollisionReady: VariantWithBool.wrap(data.CollisionReady),
        })
        return
      }
      callback.receive('VoxelContentReady', {
        Volume: VoxelVolumeInstance.wrap(
          checkSdkReturn(
            data.GetPtr('Volume'),
            'VoxelContentReadyEventData:GetPtr .emmylua/Events.d.lua:2417 #1',
            { kind: 'VoxelVolume', classes: ['VoxelVolume'] },
          ),
        ),
        CollisionReady: checkSdkReturn(
          data.GetBool('CollisionReady'),
          'VoxelContentReadyEventData:GetBool .emmylua/Events.d.lua:2416 #1',
          { kind: 'boolean' },
        ),
      })
    }
    if (sender === undefined) Raw.SubscribeToEvent('VoxelContentReady', receive)
    else Raw.SubscribeToEvent(sender, 'VoxelContentReady', receive)
  },
  VoxelDamaged: (callback, sender) => {
    const receive = function (this: void, _type: unknown, data: Raw.VoxelDamagedEventData) {
      if (callback.kind === 'fields') {
        callback.receive('VoxelDamaged', {
          Volume: {
            GetPtr: () => eventPointer(data.Volume, 'VoxelVolume'),
          },
          Position: VariantWithVector3.wrap(data.Position),
          Radius: VariantWithFloat.wrap(data.Radius),
          Removed: VariantWithInt.wrap(data.Removed),
          Material: VariantWithInt.wrap(data.Material),
        })
        return
      }
      callback.receive('VoxelDamaged', {
        Volume: VoxelVolumeInstance.wrap(
          checkSdkReturn(
            data.GetPtr('Volume'),
            'VoxelDamagedEventData:GetPtr .emmylua/Events.d.lua:2429 #1',
            { kind: 'VoxelVolume', classes: ['VoxelVolume'] },
          ),
        ),
        Position: Vector3Instance.wrap(
          checkSdkReturn(
            data.GetVector3('Position'),
            'VoxelDamagedEventData:GetVector3 .emmylua/Events.d.lua:2430 #1',
            { kind: 'Vector3', classes: ['Vector3'] },
          ),
        ),
        Radius: checkSdkReturn(
          data.GetFloat('Radius'),
          'VoxelDamagedEventData:GetFloat .emmylua/Events.d.lua:2426 #1',
          { kind: 'number' },
        ),
        Removed: checkSdkReturn(
          data.GetInt('Removed'),
          'VoxelDamagedEventData:GetInt .emmylua/Events.d.lua:2427 #1',
          { kind: 'integer' },
        ),
        Material: checkSdkReturn(
          data.GetInt('Material'),
          'VoxelDamagedEventData:GetInt .emmylua/Events.d.lua:2428 #1',
          { kind: 'integer' },
        ),
      })
    }
    if (sender === undefined) Raw.SubscribeToEvent('VoxelDamaged', receive)
    else Raw.SubscribeToEvent(sender, 'VoxelDamaged', receive)
  },
  VoxelFragmentFrozen: (callback, sender) => {
    const receive = function (this: void, _type: unknown, data: Raw.VoxelFragmentFrozenEventData) {
      if (callback.kind === 'fields') {
        callback.receive('VoxelFragmentFrozen', {
          Volume: {
            GetPtr: () => eventPointer(data.Volume, 'VoxelVolume'),
          },
          Position: VariantWithVector3.wrap(data.Position),
        })
        return
      }
      callback.receive('VoxelFragmentFrozen', {
        Volume: VoxelVolumeInstance.wrap(
          checkSdkReturn(
            data.GetPtr('Volume'),
            'VoxelFragmentFrozenEventData:GetPtr .emmylua/Events.d.lua:2436 #1',
            { kind: 'VoxelVolume', classes: ['VoxelVolume'] },
          ),
        ),
        Position: Vector3Instance.wrap(
          checkSdkReturn(
            data.GetVector3('Position'),
            'VoxelFragmentFrozenEventData:GetVector3 .emmylua/Events.d.lua:2437 #1',
            { kind: 'Vector3', classes: ['Vector3'] },
          ),
        ),
      })
    }
    if (sender === undefined) Raw.SubscribeToEvent('VoxelFragmentFrozen', receive)
    else Raw.SubscribeToEvent(sender, 'VoxelFragmentFrozen', receive)
  },
  VoxelInitialSyncFinished: (callback, sender) => {
    const receive = function (
      this: void,
      _type: unknown,
      data: Raw.VoxelInitialSyncFinishedEventData,
    ) {
      if (callback.kind === 'fields') {
        callback.receive('VoxelInitialSyncFinished', {
          World: {
            GetPtr: () => eventPointer(data.World, 'VoxelPhysicsWorld'),
          },
        })
        return
      }
      callback.receive('VoxelInitialSyncFinished', {
        World: VoxelPhysicsWorldInstance.wrap(
          checkSdkReturn(
            data.GetPtr('World'),
            'VoxelInitialSyncFinishedEventData:GetPtr .emmylua/Events.d.lua:2442 #1',
            { kind: 'VoxelPhysicsWorld', classes: ['VoxelPhysicsWorld'] },
          ),
        ),
      })
    }
    if (sender === undefined) Raw.SubscribeToEvent('VoxelInitialSyncFinished', receive)
    else Raw.SubscribeToEvent(sender, 'VoxelInitialSyncFinished', receive)
  },
  VoxelSevered: (callback, sender) => {
    const receive = function (this: void, _type: unknown, data: Raw.VoxelSeveredEventData) {
      if (callback.kind === 'fields') {
        callback.receive('VoxelSevered', {
          Volume: {
            GetPtr: () => eventPointer(data.Volume, 'VoxelVolume'),
          },
          Fragment: {
            GetPtr: () => eventPointer(data.Fragment, 'VoxelVolume'),
          },
          Voxels: VariantWithInt.wrap(data.Voxels),
          Anchored: VariantWithBool.wrap(data.Anchored),
        })
        return
      }
      callback.receive('VoxelSevered', {
        Volume: VoxelVolumeInstance.wrap(
          checkSdkReturn(
            data.GetPtr('Volume'),
            'VoxelSeveredEventData:GetPtr .emmylua/Events.d.lua:2452 #1',
            { kind: 'VoxelVolume', classes: ['VoxelVolume'] },
          ),
        ),
        Fragment: VoxelVolumeInstance.wrap(
          checkSdkReturn(
            data.GetPtr('Fragment'),
            'VoxelSeveredEventData:GetPtr .emmylua/Events.d.lua:2453 #1',
            { kind: 'VoxelVolume', classes: ['VoxelVolume'] },
          ),
        ),
        Voxels: checkSdkReturn(
          data.GetInt('Voxels'),
          'VoxelSeveredEventData:GetInt .emmylua/Events.d.lua:2451 #1',
          { kind: 'integer' },
        ),
        Anchored: checkSdkReturn(
          data.GetBool('Anchored'),
          'VoxelSeveredEventData:GetBool .emmylua/Events.d.lua:2450 #1',
          { kind: 'boolean' },
        ),
      })
    }
    if (sender === undefined) Raw.SubscribeToEvent('VoxelSevered', receive)
    else Raw.SubscribeToEvent(sender, 'VoxelSevered', receive)
  },
  VoxelSyncFailed: (callback, sender) => {
    const receive = function (this: void, _type: unknown, data: Raw.VoxelSyncFailedEventData) {
      if (callback.kind === 'fields') {
        callback.receive('VoxelSyncFailed', { Reason: VariantWithString.wrap(data.Reason) })
        return
      }
      callback.receive('VoxelSyncFailed', {
        Reason: checkSdkReturn(
          data.GetString('Reason'),
          'VoxelSyncFailedEventData:GetString .emmylua/Events.d.lua:2458 #1',
          { kind: 'string' },
        ),
      })
    }
    if (sender === undefined) Raw.SubscribeToEvent('VoxelSyncFailed', receive)
    else Raw.SubscribeToEvent(sender, 'VoxelSyncFailed', receive)
  },
  WindowClosed: (callback, sender) => {
    const receive = function (this: void) {
      callback.receive('WindowClosed')
    }
    if (sender === undefined) Raw.SubscribeToEvent('WindowClosed', receive)
    else Raw.SubscribeToEvent(sender, 'WindowClosed', receive)
  },
  WindowPos: (callback, sender) => {
    const receive = function (this: void, _type: unknown, data: Raw.WindowPosEventData) {
      if (callback.kind === 'fields') {
        callback.receive('WindowPos', {
          X: VariantWithInt.wrap(data.X),
          Y: VariantWithInt.wrap(data.Y),
        })
        return
      }
      callback.receive('WindowPos', {
        X: checkSdkReturn(
          data.GetInt('X'),
          'WindowPosEventData:GetInt .emmylua/Events.d.lua:2467 #1',
          { kind: 'integer' },
        ),
        Y: checkSdkReturn(
          data.GetInt('Y'),
          'WindowPosEventData:GetInt .emmylua/Events.d.lua:2468 #1',
          { kind: 'integer' },
        ),
      })
    }
    if (sender === undefined) Raw.SubscribeToEvent('WindowPos', receive)
    else Raw.SubscribeToEvent(sender, 'WindowPos', receive)
  },
  WorldPartitionReady: (callback, sender) => {
    const receive = function (this: void, _type: unknown, data: Raw.WorldPartitionReadyEventData) {
      if (callback.kind === 'fields') {
        callback.receive('WorldPartitionReady', {
          Component: {
            GetPtr: () => eventPointer(data.Component, 'WorldPartitionComponent'),
          },
        })
        return
      }
      callback.receive('WorldPartitionReady', {
        Component: WorldPartitionComponentInstance.wrap(
          checkSdkReturn(
            data.GetPtr('Component'),
            'WorldPartitionReadyEventData:GetPtr .emmylua/Events.d.lua:2473 #1',
            { kind: 'WorldPartitionComponent', classes: ['WorldPartitionComponent'] },
          ),
        ),
      })
    }
    if (sender === undefined) Raw.SubscribeToEvent('WorldPartitionReady', receive)
    else Raw.SubscribeToEvent(sender, 'WorldPartitionReady', receive)
  },
}
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */

export function SubscribeToEvent<K extends keyof EventData>(
  ...args: [eventName: K, callback: EventCallback<K>, sender?: Node]
): void
export function SubscribeToEvent<K extends keyof EventData>(
  ...args: [eventName: K, callback: EventCallback<K>, sender: Scene]
): void
export function SubscribeToEvent<K extends keyof EventData>(
  ...args: [eventName: K, callback: EventCallback<K>, sender: Component]
): void
export function SubscribeToEvent<K extends keyof EventData>(
  ...args: [eventName: K, callback: EventCallback<K>, sender: UIElement]
): void
export function SubscribeToEvent<K extends keyof EventData>(
  eventName: K,
  callback: EventCallback<K>,
  sender?: { readonly native: Raw.Object },
): void {
  subscriptions[eventName]({ kind: 'snapshot', receive: callback }, sender?.native)
}

export function UnsubscribeFromEvent(...args: [eventName: string, sender?: Node]): void
export function UnsubscribeFromEvent(...args: [eventName: string, sender: Scene]): void
export function UnsubscribeFromEvent(...args: [eventName: string, sender: Component]): void
export function UnsubscribeFromEvent(...args: [eventName: string, sender: UIElement]): void
export function UnsubscribeFromEvent(
  eventName: string,
  sender?: { readonly native: Raw.Object },
): void {
  if (sender === undefined) {
    const [result] = Raw.UnsubscribeFromEvent(eventName)
    checkSdkReturn(result, 'UnsubscribeFromEvent .emmylua/LuaScript.d.lua:548 #1', { kind: 'nil' })
  } else {
    const [result] = Raw.UnsubscribeFromEvent(sender.native, eventName)
    checkSdkReturn(result, 'UnsubscribeFromEvent .emmylua/LuaScript.d.lua:553 #1', { kind: 'nil' })
  }
}

export function HasSubscribedToEvent(...args: [eventName: string, sender?: Node]): boolean
export function HasSubscribedToEvent(...args: [eventName: string, sender: Scene]): boolean
export function HasSubscribedToEvent(...args: [eventName: string, sender: Component]): boolean
export function HasSubscribedToEvent(...args: [eventName: string, sender: UIElement]): boolean
export function HasSubscribedToEvent(
  eventName: string,
  sender?: { readonly native: Raw.Object },
): boolean {
  if (sender === undefined)
    return checkSdkReturn(
      Raw.HasSubscribedToEvent(eventName),
      'HasSubscribedToEvent .emmylua/LuaScript.d.lua:568 #1',
      { kind: 'boolean' },
    )
  return checkSdkReturn(
    Raw.HasSubscribedToEvent(sender.native, eventName),
    'HasSubscribedToEvent .emmylua/LuaScript.d.lua:573 #1',
    { kind: 'boolean' },
  )
}

export function UnsubscribeFromEvents(...args: [sender: Node]): void
export function UnsubscribeFromEvents(...args: [sender: Scene]): void
export function UnsubscribeFromEvents(...args: [sender: Component]): void
export function UnsubscribeFromEvents(...args: [sender: UIElement]): void
export function UnsubscribeFromEvents(sender: { readonly native: Raw.Object }): void {
  const [result] = Raw.UnsubscribeFromEvents(sender.native)
  checkSdkReturn(result, 'UnsubscribeFromEvents .emmylua/LuaScript.d.lua:557 #1', { kind: 'nil' })
}

export function SendEvent(eventName: string, data?: VariantMap): void {
  const [result] = Raw.SendEvent(eventName, data?.native)
  checkSdkReturn(result, 'SendEvent .emmylua/LuaScript.d.lua:578 #1', { kind: 'nil' })
}

/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class VariantWithFloat {
  private readonly native: Raw.VariantWithFloat
  private constructor(value: Raw.VariantWithFloat) {
    this.native = value
  }
  /** @internal */
  public static wrap(value: Raw.VariantWithFloat): VariantWithFloat {
    return new VariantWithFloat(value)
  }
  public GetFloat(): number {
    return checkSdkReturn(
      this.native.GetFloat(),
      'VariantWithFloat:GetFloat .emmylua/Variant.manual.d.lua:22 #1',
      { kind: 'number' },
    )
  }

  public GetDouble(): number {
    return checkSdkReturn(
      this.native.GetDouble(),
      'VariantWithFloat:GetDouble .emmylua/Variant.manual.d.lua:23 #1',
      { kind: 'number' },
    )
  }
}

/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class VariantWithString {
  private readonly native: Raw.VariantWithString
  private constructor(value: Raw.VariantWithString) {
    this.native = value
  }
  /** @internal */
  public static wrap(value: Raw.VariantWithString): VariantWithString {
    return new VariantWithString(value)
  }
  public GetString(): string {
    return checkSdkReturn(
      this.native.GetString(),
      'VariantWithString:GetString .emmylua/Variant.manual.d.lua:26 #1',
      { kind: 'string' },
    )
  }
}

/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class VariantWithBool {
  private readonly native: Raw.VariantWithBool
  private constructor(value: Raw.VariantWithBool) {
    this.native = value
  }
  /** @internal */
  public static wrap(value: Raw.VariantWithBool): VariantWithBool {
    return new VariantWithBool(value)
  }
  public GetBool(): boolean {
    return checkSdkReturn(
      this.native.GetBool(),
      'VariantWithBool:GetBool .emmylua/Variant.manual.d.lua:19 #1',
      { kind: 'boolean' },
    )
  }
}

/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class VariantWithStringHash {
  private readonly native: Raw.VariantWithStringHash
  private constructor(value: Raw.VariantWithStringHash) {
    this.native = value
  }
  /** @internal */
  public static wrap(value: Raw.VariantWithStringHash): VariantWithStringHash {
    return new VariantWithStringHash(value)
  }
  public GetStringHash(): StringHash {
    const value = checkSdkReturn(
      this.native.GetStringHash(),
      'VariantWithStringHash:GetStringHash .emmylua/Variant.manual.d.lua:29 #1',
      {
        kind: 'union',
        alternatives: [{ kind: 'StringHash', classes: ['StringHash'] }, { kind: 'string' }],
      },
    )
    return typeof value === 'string' ? StringHash(value) : StringHashInstance.wrap(value)
  }
}

/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class VariantWithInt {
  private readonly native: Raw.VariantWithInt
  private constructor(value: Raw.VariantWithInt) {
    this.native = value
  }
  /** @internal */
  public static wrap(value: Raw.VariantWithInt): VariantWithInt {
    return new VariantWithInt(value)
  }
  public GetInt(): number {
    return checkSdkReturn(
      this.native.GetInt(),
      'VariantWithInt:GetInt .emmylua/Variant.manual.d.lua:11 #1',
      { kind: 'integer' },
    )
  }

  public GetUInt(): number {
    return checkSdkReturn(
      this.native.GetUInt(),
      'VariantWithInt:GetUInt .emmylua/Variant.manual.d.lua:12 #1',
      { kind: 'integer' },
    )
  }
}

/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class VariantWithVector3 {
  private readonly native: Raw.VariantWithVector3
  private constructor(value: Raw.VariantWithVector3) {
    this.native = value
  }
  /** @internal */
  public static wrap(value: Raw.VariantWithVector3): VariantWithVector3 {
    return new VariantWithVector3(value)
  }
  public GetVector3(): Vector3 {
    return Vector3Instance.wrap(
      checkSdkReturn(
        this.native.GetVector3(),
        'VariantWithVector3:GetVector3 .emmylua/Variant.manual.d.lua:35 #1',
        { kind: 'Vector3', classes: ['Vector3'] },
      ),
    )
  }
}

/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class VariantWithVariantVector {
  private readonly native: Raw.VariantWithVariantVector
  private constructor(value: Raw.VariantWithVariantVector) {
    this.native = value
  }
  /** @internal */
  public static wrap(value: Raw.VariantWithVariantVector): VariantWithVariantVector {
    return new VariantWithVariantVector(value)
  }
  public GetVariantVector(): ReadonlyArray<Variant> {
    return checkSdkReturn(
      this.native.GetVariantVector(),
      'VariantWithVariantVector:GetVariantVector .emmylua/Variant.manual.d.lua:74 #1',
      { kind: 'array', element: { kind: 'Variant', classes: ['Variant'] } },
    ).map((v) => VariantInstance.wrap(v))
  }
}

/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class VariantWithStringVector {
  private readonly native: Raw.VariantWithStringVector
  private constructor(value: Raw.VariantWithStringVector) {
    this.native = value
  }
  /** @internal */
  public static wrap(value: Raw.VariantWithStringVector): VariantWithStringVector {
    return new VariantWithStringVector(value)
  }
  public GetStringVector(): ReadonlyArray<string> {
    return checkSdkReturn(
      this.native.GetStringVector(),
      'VariantWithStringVector:GetStringVector .emmylua/Variant.manual.d.lua:77 #1',
      { kind: 'array', element: { kind: 'string' } },
    )
  }
}

/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class VariantWithInt64 {
  private readonly native: Raw.VariantWithInt64
  private constructor(value: Raw.VariantWithInt64) {
    this.native = value
  }
  /** @internal */
  public static wrap(value: Raw.VariantWithInt64): VariantWithInt64 {
    return new VariantWithInt64(value)
  }
  public GetInt64(): number {
    return checkSdkReturn(
      this.native.GetInt64(),
      'VariantWithInt64:GetInt64 .emmylua/Variant.manual.d.lua:15 #1',
      { kind: 'integer' },
    )
  }

  public GetUInt64(): number {
    return checkSdkReturn(
      this.native.GetUInt64(),
      'VariantWithInt64:GetUInt64 .emmylua/Variant.manual.d.lua:16 #1',
      { kind: 'integer' },
    )
  }
}

/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class VariantWithIntVector2 {
  private readonly native: Raw.VariantWithIntVector2
  private constructor(value: Raw.VariantWithIntVector2) {
    this.native = value
  }
  /** @internal */
  public static wrap(value: Raw.VariantWithIntVector2): VariantWithIntVector2 {
    return new VariantWithIntVector2(value)
  }
  public GetIntVector2(): IntVector2 {
    return IntVector2Instance.wrap(
      checkSdkReturn(
        this.native.GetIntVector2(),
        'VariantWithIntVector2:GetIntVector2 .emmylua/Variant.manual.d.lua:53 #1',
        { kind: 'IntVector2', classes: ['IntVector2'] },
      ),
    )
  }
}

/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class VariantWithVariantMap {
  private readonly native: Raw.VariantWithVariantMap
  private constructor(value: Raw.VariantWithVariantMap) {
    this.native = value
  }
  /** @internal */
  public static wrap(value: Raw.VariantWithVariantMap): VariantWithVariantMap {
    return new VariantWithVariantMap(value)
  }
  public GetVariantMap(): Option<VariantMap> {
    return Option.fromUndefined(
      checkSdkReturn(
        this.native.GetVariantMap(),
        'VariantWithVariantMap:GetVariantMap .emmylua/Variant.manual.d.lua:80 #1',
        {
          kind: 'union',
          alternatives: [{ kind: 'VariantMap', classes: ['VariantMap'] }, { kind: 'nil' }],
        },
      ),
    ).map((v) => VariantMapInstance.wrap(v))
  }
}

/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class VariantWithBuffer {
  private readonly native: Raw.VariantWithBuffer
  private constructor(value: Raw.VariantWithBuffer) {
    this.native = value
  }
  /** @internal */
  public static wrap(value: Raw.VariantWithBuffer): VariantWithBuffer {
    return new VariantWithBuffer(value)
  }
  public GetBuffer(): VectorBuffer {
    return VectorBufferInstance.wrap(
      checkSdkReturn(
        this.native.GetBuffer(),
        'VariantWithBuffer:GetBuffer .emmylua/Variant.manual.d.lua:96 #1',
        { kind: 'VectorBuffer', classes: ['VectorBuffer'] },
      ),
    )
  }
}
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */

export class VariantWithPtr {
  private constructor() {}
  /** @internal */
  public static readVoidPointer(field: Raw.VariantWithPtr, typeName: string): unknown {
    return checkSdkReturn(
      field.GetVoidPtr(typeName),
      'VariantWithPtr:GetVoidPtr .emmylua/Variant.manual.d.lua:85 #1',
      { kind: 'any' },
    )
  }
}
export interface EventPointer<T> {
  GetPtr(): T
}
export interface EventFields {
  AnimationAllStoppingEvent: { readonly Node: AnimationState }
  AnimationControllerPostUpdate: {
    readonly Node: EventPointer<Node>
    readonly TimeStep: VariantWithFloat
  }
  AnimationControllerPreUpdate: {
    readonly Node: EventPointer<Node>
    readonly TimeStep: VariantWithFloat
  }
  AnimationFinished: {
    readonly Node: EventPointer<Node>
    readonly Animation: EventPointer<Animation>
    readonly Name: VariantWithString
    readonly Looped: VariantWithBool
  }
  AnimationFinishedEventEx: {
    readonly Node: EventPointer<Node>
    readonly State: AnimationState
    readonly HandleHash: VariantWithStringHash
    readonly NameHash: VariantWithStringHash
    readonly Completed: VariantWithBool
    readonly Animation: EventPointer<Animation>
    readonly Name: VariantWithString
    readonly Looped: VariantWithBool
  }
  AnimationSuppressedEvent: {
    readonly Node: EventPointer<Node>
    readonly HandleHash: VariantWithStringHash
    readonly NameHash: VariantWithStringHash
    readonly Occluded: VariantWithBool
  }
  AnimationTrigger: {
    readonly Node: EventPointer<Node>
    readonly Animation: EventPointer<Animation>
    readonly Name: VariantWithString
    readonly Time: VariantWithFloat
    readonly Data: Variant
  }
  AnimationUpdate: { readonly Scene: EventPointer<Scene>; readonly TimeStep: VariantWithFloat }
  AsyncExecFinished: { readonly RequestID: VariantWithInt; readonly ExitCode: VariantWithInt }
  AsyncLoadFinished: { readonly Scene: EventPointer<Scene> }
  AsyncLoadProgress: {
    readonly Scene: EventPointer<Scene>
    readonly Progress: VariantWithFloat
    readonly LoadedNodes: VariantWithInt
    readonly TotalNodes: VariantWithInt
    readonly LoadedResources: VariantWithInt
    readonly TotalResources: VariantWithInt
  }
  AttributeAnimationAdded: {
    readonly ObjectAnimation: EventPointer<ObjectAnimation>
    readonly AttributeAnimationName: VariantWithString
  }
  AttributeAnimationRemoved: {
    readonly ObjectAnimation: EventPointer<ObjectAnimation>
    readonly AttributeAnimationName: VariantWithString
  }
  AttributeAnimationUpdate: {
    readonly Scene: EventPointer<Scene>
    readonly TimeStep: VariantWithFloat
  }
  BeforeBeginFrame: { readonly FrameNumber: VariantWithInt; readonly TimeStep: VariantWithFloat }
  BeginFrame: { readonly FrameNumber: VariantWithInt; readonly TimeStep: VariantWithFloat }
  BeginReplayFrame: { readonly FrameNumber: VariantWithInt; readonly TimeStep: VariantWithFloat }
  BeginViewRender: {
    readonly View: View
    readonly Texture: EventPointer<Texture>
    readonly Surface: RenderSurface
    readonly Scene: EventPointer<Scene>
    readonly Camera: EventPointer<Camera>
  }
  BeginViewUpdate: {
    readonly View: View
    readonly Texture: EventPointer<Texture>
    readonly Surface: RenderSurface
    readonly Scene: EventPointer<Scene>
    readonly Camera: EventPointer<Camera>
  }
  BoneHierarchyCreated: { readonly Node: EventPointer<Node> }
  Click: {
    readonly Element: EventPointer<UIElement>
    readonly X: VariantWithInt
    readonly Y: VariantWithInt
    readonly Button: VariantWithInt
    readonly Buttons: VariantWithInt
    readonly Qualifiers: VariantWithInt
  }
  ClickEnd: {
    readonly Element: EventPointer<UIElement>
    readonly BeginElement: EventPointer<UIElement>
    readonly X: VariantWithInt
    readonly Y: VariantWithInt
    readonly Button: VariantWithInt
    readonly Buttons: VariantWithInt
    readonly Qualifiers: VariantWithInt
  }
  ClientConnected: { readonly Connection: EventPointer<Connection> }
  ClientDisconnected: { readonly Connection: EventPointer<Connection> }
  ClientIdentity: { readonly Connection: EventPointer<Connection>; readonly Allow: VariantWithBool }
  ClientIdentityAccepted: { readonly Connection: EventPointer<Connection> }
  ClientSceneLoaded: { readonly Connection: EventPointer<Connection> }
  ComponentAdded: {
    readonly Scene: EventPointer<Scene>
    readonly Node: EventPointer<Node>
    readonly Component: EventPointer<Component>
  }
  ComponentCloned: {
    readonly Scene: EventPointer<Scene>
    readonly Component: EventPointer<Component>
    readonly CloneComponent: EventPointer<Component>
  }
  ComponentEnabledChanged: {
    readonly Scene: EventPointer<Scene>
    readonly Node: EventPointer<Node>
    readonly Component: EventPointer<Component>
  }
  ComponentRemoved: {
    readonly Scene: EventPointer<Scene>
    readonly Node: EventPointer<Node>
    readonly Component: EventPointer<Component>
  }
  ComputeDispatchFailed: {
    readonly Shader: VariantWithString
    readonly Sequence: VariantWithInt
    readonly Error: VariantWithString
  }
  ConsoleCommand: { readonly Command: VariantWithString; readonly Id: VariantWithString }
  CrowdAgentFailure: {
    readonly Node: EventPointer<Node>
    readonly CrowdAgent: EventPointer<CrowdAgent>
    readonly Position: VariantWithVector3
    readonly Velocity: VariantWithVector3
    readonly CrowdAgentState: VariantWithInt
    readonly CrowdTargetState: VariantWithInt
  }
  CrowdAgentFormation: {
    readonly Node: EventPointer<Node>
    readonly CrowdAgent: EventPointer<CrowdAgent>
    readonly Index: VariantWithInt
    readonly Size: VariantWithInt
    readonly Position: VariantWithVector3
  }
  CrowdAgentNodeFailure: {
    readonly Node: EventPointer<Node>
    readonly CrowdAgent: EventPointer<CrowdAgent>
    readonly Position: VariantWithVector3
    readonly Velocity: VariantWithVector3
    readonly CrowdAgentState: VariantWithInt
    readonly CrowdTargetState: VariantWithInt
  }
  CrowdAgentNodeFormation: {
    readonly Node: EventPointer<Node>
    readonly CrowdAgent: EventPointer<CrowdAgent>
    readonly Index: VariantWithInt
    readonly Size: VariantWithInt
    readonly Position: VariantWithVector3
  }
  CrowdAgentNodeReposition: {
    readonly Node: EventPointer<Node>
    readonly CrowdAgent: EventPointer<CrowdAgent>
    readonly Position: VariantWithVector3
    readonly Velocity: VariantWithVector3
    readonly Arrived: VariantWithBool
    readonly TimeStep: VariantWithFloat
  }
  CrowdAgentNodeStateChanged: {
    readonly Node: EventPointer<Node>
    readonly CrowdAgent: EventPointer<CrowdAgent>
    readonly Position: VariantWithVector3
    readonly Velocity: VariantWithVector3
    readonly CrowdAgentState: VariantWithInt
    readonly CrowdTargetState: VariantWithInt
  }
  CrowdAgentReposition: {
    readonly Node: EventPointer<Node>
    readonly CrowdAgent: EventPointer<CrowdAgent>
    readonly Position: VariantWithVector3
    readonly Velocity: VariantWithVector3
    readonly Arrived: VariantWithBool
    readonly TimeStep: VariantWithFloat
  }
  CrowdAgentStateChanged: {
    readonly Node: EventPointer<Node>
    readonly CrowdAgent: EventPointer<CrowdAgent>
    readonly Position: VariantWithVector3
    readonly Velocity: VariantWithVector3
    readonly CrowdAgentState: VariantWithInt
    readonly CrowdTargetState: VariantWithInt
  }
  DbCursor: {
    readonly DbConnection: EventPointer<DbConnection>
    readonly SQL: VariantWithString
    readonly NumCols: VariantWithInt
    readonly ColValues: VariantWithVariantVector
    readonly ColHeaders: VariantWithStringVector
    readonly Filter: VariantWithBool
    readonly Abort: VariantWithBool
  }
  Defocused: { readonly Element: EventPointer<UIElement> }
  DiskQuotaExceeded: { readonly Path: VariantWithString }
  DoubleClick: {
    readonly Element: EventPointer<UIElement>
    readonly X: VariantWithInt
    readonly Y: VariantWithInt
    readonly XBegin: VariantWithInt
    readonly YBegin: VariantWithInt
    readonly Button: VariantWithInt
    readonly Buttons: VariantWithInt
    readonly Qualifiers: VariantWithInt
  }
  DragBegin: {
    readonly Element: EventPointer<UIElement>
    readonly X: VariantWithInt
    readonly Y: VariantWithInt
    readonly ElementX: VariantWithInt
    readonly ElementY: VariantWithInt
    readonly Buttons: VariantWithInt
    readonly NumButtons: VariantWithInt
  }
  DragCancel: {
    readonly Element: EventPointer<UIElement>
    readonly X: VariantWithInt
    readonly Y: VariantWithInt
    readonly ElementX: VariantWithInt
    readonly ElementY: VariantWithInt
    readonly Buttons: VariantWithInt
    readonly NumButtons: VariantWithInt
  }
  DragDropFinish: {
    readonly Source: EventPointer<UIElement>
    readonly Target: EventPointer<UIElement>
    readonly Accept: VariantWithBool
  }
  DragDropTest: {
    readonly Source: EventPointer<UIElement>
    readonly Target: EventPointer<UIElement>
    readonly Accept: VariantWithBool
  }
  DragEnd: {
    readonly Element: EventPointer<UIElement>
    readonly X: VariantWithInt
    readonly Y: VariantWithInt
    readonly ElementX: VariantWithInt
    readonly ElementY: VariantWithInt
    readonly Buttons: VariantWithInt
    readonly NumButtons: VariantWithInt
  }
  DragMove: {
    readonly Element: EventPointer<UIElement>
    readonly X: VariantWithInt
    readonly Y: VariantWithInt
    readonly DX: VariantWithInt
    readonly DY: VariantWithInt
    readonly ElementX: VariantWithInt
    readonly ElementY: VariantWithInt
    readonly Buttons: VariantWithInt
    readonly NumButtons: VariantWithInt
  }
  DrawableBatchesChanged: { readonly Drawable: EventPointer<Drawable> }
  DropFile: { readonly FileName: VariantWithString }
  ElementAdded: {
    readonly Root: EventPointer<UIElement>
    readonly Parent: EventPointer<UIElement>
    readonly Element: EventPointer<UIElement>
  }
  ElementRemoved: {
    readonly Root: EventPointer<UIElement>
    readonly Parent: EventPointer<UIElement>
    readonly Element: EventPointer<UIElement>
  }
  EndViewRender: {
    readonly View: View
    readonly Texture: EventPointer<Texture>
    readonly Surface: RenderSurface
    readonly Scene: EventPointer<Scene>
    readonly Camera: EventPointer<Camera>
  }
  EndViewUpdate: {
    readonly View: View
    readonly Texture: EventPointer<Texture>
    readonly Surface: RenderSurface
    readonly Scene: EventPointer<Scene>
    readonly Camera: EventPointer<Camera>
  }
  FileChanged: { readonly FileName: VariantWithString; readonly ResourceName: VariantWithString }
  FileSelected: {
    readonly FileName: VariantWithString
    readonly Filter: VariantWithString
    readonly OK: VariantWithBool
  }
  FocusChanged: {
    readonly Element: EventPointer<UIElement>
    readonly ClickedElement: EventPointer<UIElement>
  }
  Focused: { readonly Element: EventPointer<UIElement>; readonly ByKey: VariantWithBool }
  FrameIdle: { readonly Budget: VariantWithInt64 }
  GameSessionStarted: {
    readonly IsReconnect: VariantWithBool
    readonly SessionId: VariantWithString
  }
  GestureInput: {
    readonly GestureID: VariantWithInt
    readonly CenterX: VariantWithInt
    readonly CenterY: VariantWithInt
    readonly NumFingers: VariantWithInt
    readonly Error: VariantWithFloat
  }
  GestureRecorded: { readonly GestureID: VariantWithInt }
  HoverBegin: {
    readonly Element: EventPointer<UIElement>
    readonly X: VariantWithInt
    readonly Y: VariantWithInt
    readonly ElementX: VariantWithInt
    readonly ElementY: VariantWithInt
  }
  HoverEnd: { readonly Element: EventPointer<UIElement> }
  IKEffectorTargetChanged: {
    readonly EffectorNode: EventPointer<Node>
    readonly TargetNode: EventPointer<Node>
  }
  InputFocus: { readonly Focus: VariantWithBool; readonly Minimized: VariantWithBool }
  InterceptNetworkUpdate: {
    readonly Serializable: EventPointer<Serializable>
    readonly TimeStamp: VariantWithInt
    readonly Index: VariantWithInt
    readonly Name: VariantWithString
    readonly Value: Variant
  }
  ItemClicked: {
    readonly Element: EventPointer<UIElement>
    readonly Item: EventPointer<UIElement>
    readonly Selection: VariantWithInt
    readonly Button: VariantWithInt
    readonly Buttons: VariantWithInt
    readonly Qualifiers: VariantWithInt
  }
  ItemDeselected: { readonly Element: EventPointer<UIElement>; readonly Selection: VariantWithInt }
  ItemDoubleClicked: {
    readonly Element: EventPointer<UIElement>
    readonly Item: EventPointer<UIElement>
    readonly Selection: VariantWithInt
    readonly Button: VariantWithInt
    readonly Buttons: VariantWithInt
    readonly Qualifiers: VariantWithInt
  }
  ItemSelected: { readonly Element: EventPointer<UIElement>; readonly Selection: VariantWithInt }
  JoystickAxisMove: {
    readonly JoystickID: VariantWithInt
    readonly Button: VariantWithInt
    readonly Position: VariantWithFloat
  }
  JoystickButtonDown: { readonly JoystickID: VariantWithInt; readonly Button: VariantWithInt }
  JoystickButtonUp: { readonly JoystickID: VariantWithInt; readonly Button: VariantWithInt }
  JoystickConnected: { readonly JoystickID: VariantWithInt }
  JoystickDisconnected: { readonly JoystickID: VariantWithInt }
  JoystickHatMove: {
    readonly JoystickID: VariantWithInt
    readonly Button: VariantWithInt
    readonly Position: VariantWithInt
  }
  KeyDown: {
    readonly Key: VariantWithInt
    readonly Scancode: VariantWithInt
    readonly Buttons: VariantWithInt
    readonly Qualifiers: VariantWithInt
    readonly Repeat: VariantWithBool
  }
  KeyUp: {
    readonly Key: VariantWithInt
    readonly Scancode: VariantWithInt
    readonly Buttons: VariantWithInt
    readonly Qualifiers: VariantWithInt
  }
  LayoutUpdated: { readonly Element: EventPointer<UIElement> }
  LoadFailed: { readonly ResourceName: VariantWithString }
  LogMessage: {
    readonly Message: VariantWithString
    readonly Level: VariantWithInt
    readonly CustomLog: VariantWithString
  }
  MenuSelected: { readonly Element: EventPointer<UIElement> }
  MessageACK: { readonly OK: VariantWithBool }
  ModalChanged: { readonly Element: EventPointer<UIElement>; readonly Modal: VariantWithBool }
  MouseButtonDown: {
    readonly X: VariantWithInt
    readonly Y: VariantWithInt
    readonly Button: VariantWithInt
    readonly Buttons: VariantWithInt
    readonly Qualifiers: VariantWithInt
  }
  MouseButtonUp: {
    readonly X: VariantWithInt
    readonly Y: VariantWithInt
    readonly Button: VariantWithInt
    readonly Buttons: VariantWithInt
    readonly Qualifiers: VariantWithInt
  }
  MouseModeChanged: { readonly Mode: VariantWithInt; readonly MouseLocked: VariantWithBool }
  MouseMove: {
    readonly X: VariantWithInt
    readonly Y: VariantWithInt
    readonly DX: VariantWithInt
    readonly DY: VariantWithInt
    readonly Buttons: VariantWithInt
    readonly Qualifiers: VariantWithInt
  }
  MouseVisibleChanged: { readonly Visible: VariantWithBool }
  MouseWheel: {
    readonly Wheel: VariantWithInt
    readonly Buttons: VariantWithInt
    readonly Qualifiers: VariantWithInt
  }
  MultiGesture: {
    readonly CenterX: VariantWithInt
    readonly CenterY: VariantWithInt
    readonly NumFingers: VariantWithInt
    readonly DTheta: VariantWithFloat
    readonly DDist: VariantWithFloat
  }
  NameChanged: { readonly Element: EventPointer<UIElement> }
  NavigationAllTilesRemoved: {
    readonly Node: EventPointer<Node>
    readonly Mesh: EventPointer<NavigationMesh>
  }
  NavigationAreaRebuilt: {
    readonly Node: EventPointer<Node>
    readonly Mesh: EventPointer<NavigationMesh>
    readonly BoundsMin: VariantWithVector3
    readonly BoundsMax: VariantWithVector3
  }
  NavigationMeshRebuilt: {
    readonly Node: EventPointer<Node>
    readonly Mesh: EventPointer<NavigationMesh>
  }
  NavigationObstacleAdded: {
    readonly Node: EventPointer<Node>
    readonly Obstacle: EventPointer<Obstacle>
    readonly Position: VariantWithVector3
    readonly Radius: VariantWithFloat
    readonly Height: VariantWithFloat
  }
  NavigationObstacleRemoved: {
    readonly Node: EventPointer<Node>
    readonly Obstacle: EventPointer<Obstacle>
    readonly Position: VariantWithVector3
    readonly Radius: VariantWithFloat
    readonly Height: VariantWithFloat
  }
  NavigationTileAdded: {
    readonly Node: EventPointer<Node>
    readonly Mesh: EventPointer<NavigationMesh>
    readonly Tile: VariantWithIntVector2
  }
  NavigationTileRemoved: {
    readonly Node: EventPointer<Node>
    readonly Mesh: EventPointer<NavigationMesh>
    readonly Tile: VariantWithIntVector2
  }
  NetworkHostDiscovered: {
    readonly Address: VariantWithString
    readonly Port: VariantWithInt
    readonly Beacon: VariantWithVariantMap
  }
  NetworkMessage: {
    readonly Connection: EventPointer<Connection>
    readonly MessageID: VariantWithInt
    readonly Data: VariantWithBuffer
  }
  NetworkNatMasterConnectionFailed: {
    readonly Address: VariantWithString
    readonly Port: VariantWithInt
  }
  NetworkNatMasterConnectionSucceeded: {
    readonly Address: VariantWithString
    readonly Port: VariantWithInt
  }
  NetworkNatPunchtroughFailed: {
    readonly Address: VariantWithString
    readonly Port: VariantWithInt
  }
  NetworkNatPunchtroughSucceeded: {
    readonly Address: VariantWithString
    readonly Port: VariantWithInt
  }
  NetworkSceneLoadFailed: { readonly Connection: EventPointer<Connection> }
  NodeAdded: {
    readonly Scene: EventPointer<Scene>
    readonly Parent: EventPointer<Node>
    readonly Node: EventPointer<Node>
  }
  NodeBeginContact2D: {
    readonly Body: EventPointer<RigidBody2D>
    readonly OtherNode: EventPointer<Node>
    readonly OtherBody: EventPointer<RigidBody2D>
    readonly Contacts: VariantWithBuffer
    readonly Shape: EventPointer<CollisionShape2D>
    readonly OtherShape: EventPointer<CollisionShape2D>
  }
  NodeCloned: {
    readonly Scene: EventPointer<Scene>
    readonly Node: EventPointer<Node>
    readonly CloneNode: EventPointer<Node>
  }
  NodeCollision: {
    readonly Node: EventPointer<Node>
    readonly Body: EventPointer<RigidBody>
    readonly OtherNode: EventPointer<Node>
    readonly OtherBody: EventPointer<RigidBody>
    readonly Trigger: VariantWithBool
    readonly Contacts: VariantWithBuffer
  }
  NodeCollisionEnd: {
    readonly Node: EventPointer<Node>
    readonly Body: EventPointer<RigidBody>
    readonly OtherNode: EventPointer<Node>
    readonly OtherBody: EventPointer<RigidBody>
    readonly Trigger: VariantWithBool
  }
  NodeCollisionStart: {
    readonly Node: EventPointer<Node>
    readonly Body: EventPointer<RigidBody>
    readonly OtherNode: EventPointer<Node>
    readonly OtherBody: EventPointer<RigidBody>
    readonly Trigger: VariantWithBool
    readonly Contacts: VariantWithBuffer
  }
  NodeEnabledChanged: { readonly Scene: EventPointer<Scene>; readonly Node: EventPointer<Node> }
  NodeEndContact2D: {
    readonly Body: EventPointer<RigidBody2D>
    readonly OtherNode: EventPointer<Node>
    readonly OtherBody: EventPointer<RigidBody2D>
    readonly Contacts: VariantWithBuffer
    readonly Shape: EventPointer<CollisionShape2D>
    readonly OtherShape: EventPointer<CollisionShape2D>
  }
  NodeNameChanged: { readonly Scene: EventPointer<Scene>; readonly Node: EventPointer<Node> }
  NodeRemoved: {
    readonly Scene: EventPointer<Scene>
    readonly Parent: EventPointer<Node>
    readonly Node: EventPointer<Node>
  }
  NodeTagAdded: {
    readonly Scene: EventPointer<Scene>
    readonly Node: EventPointer<Node>
    readonly Tag: VariantWithString
  }
  NodeTagRemoved: {
    readonly Scene: EventPointer<Scene>
    readonly Node: EventPointer<Node>
    readonly Tag: VariantWithString
  }
  NodeUpdateContact2D: {
    readonly Body: EventPointer<RigidBody2D>
    readonly OtherNode: EventPointer<Node>
    readonly OtherBody: EventPointer<RigidBody2D>
    readonly Contacts: VariantWithBuffer
    readonly Shape: EventPointer<CollisionShape2D>
    readonly OtherShape: EventPointer<CollisionShape2D>
    readonly Enabled: VariantWithBool
  }
  OrientationChanged: { readonly Orientation: VariantWithInt }
  ParticleEffectFinished: {
    readonly Node: EventPointer<Node>
    readonly Effect: EventPointer<ParticleEffect>
  }
  ParticlesDuration: {
    readonly Node: EventPointer<Node>
    readonly Effect: EventPointer<ParticleEffect2D>
  }
  ParticlesEnd: {
    readonly Node: EventPointer<Node>
    readonly Effect: EventPointer<ParticleEffect2D>
  }
  PhysicsBeginContact2D: {
    readonly World: EventPointer<PhysicsWorld2D>
    readonly BodyA: EventPointer<RigidBody2D>
    readonly BodyB: EventPointer<RigidBody2D>
    readonly NodeA: EventPointer<Node>
    readonly NodeB: EventPointer<Node>
    readonly Contacts: VariantWithBuffer
    readonly ShapeA: EventPointer<CollisionShape2D>
    readonly ShapeB: EventPointer<CollisionShape2D>
  }
  PhysicsCollision: {
    readonly World: EventPointer<PhysicsWorld>
    readonly NodeA: EventPointer<Node>
    readonly NodeB: EventPointer<Node>
    readonly BodyA: EventPointer<RigidBody>
    readonly BodyB: EventPointer<RigidBody>
    readonly Trigger: VariantWithBool
    readonly Contacts: VariantWithBuffer
  }
  PhysicsCollisionEnd: {
    readonly World: EventPointer<PhysicsWorld>
    readonly NodeA: EventPointer<Node>
    readonly NodeB: EventPointer<Node>
    readonly BodyA: EventPointer<RigidBody>
    readonly BodyB: EventPointer<RigidBody>
    readonly Trigger: VariantWithBool
  }
  PhysicsCollisionStart: {
    readonly World: EventPointer<PhysicsWorld>
    readonly NodeA: EventPointer<Node>
    readonly NodeB: EventPointer<Node>
    readonly BodyA: EventPointer<RigidBody>
    readonly BodyB: EventPointer<RigidBody>
    readonly Trigger: VariantWithBool
    readonly Contacts: VariantWithBuffer
  }
  PhysicsEndContact2D: {
    readonly World: EventPointer<PhysicsWorld2D>
    readonly BodyA: EventPointer<RigidBody2D>
    readonly BodyB: EventPointer<RigidBody2D>
    readonly NodeA: EventPointer<Node>
    readonly NodeB: EventPointer<Node>
    readonly Contacts: VariantWithBuffer
    readonly ShapeA: EventPointer<CollisionShape2D>
    readonly ShapeB: EventPointer<CollisionShape2D>
  }
  PhysicsMotionStates: {
    readonly World: EventPointer<PhysicsWorld>
    readonly TimeStep: VariantWithFloat
    readonly FrameNumber: VariantWithInt
  }
  PhysicsPostStep: {
    readonly World: EventPointer<PhysicsWorld>
    readonly TimeStep: VariantWithFloat
    readonly FrameNumber: VariantWithInt
  }
  PhysicsPreStep: {
    readonly World: EventPointer<PhysicsWorld>
    readonly TimeStep: VariantWithFloat
    readonly FrameNumber: VariantWithInt
  }
  PhysicsUpdateContact2D: {
    readonly World: EventPointer<PhysicsWorld2D>
    readonly BodyA: EventPointer<RigidBody2D>
    readonly BodyB: EventPointer<RigidBody2D>
    readonly NodeA: EventPointer<Node>
    readonly NodeB: EventPointer<Node>
    readonly Contacts: VariantWithBuffer
    readonly ShapeA: EventPointer<CollisionShape2D>
    readonly ShapeB: EventPointer<CollisionShape2D>
    readonly Enabled: VariantWithBool
  }
  PlayerSessionDisconnected: {
    readonly Connection: EventPointer<Connection>
    readonly UserId: VariantWithInt64
    readonly ReconnectTimeout: VariantWithFloat
  }
  PlayerSessionJoined: {
    readonly Connection: EventPointer<Connection>
    readonly UserId: VariantWithInt64
  }
  PlayerSessionLeft: { readonly UserId: VariantWithInt64; readonly Reason: VariantWithString }
  PlayerSessionReconnected: {
    readonly Connection: EventPointer<Connection>
    readonly UserId: VariantWithInt64
  }
  Positioned: {
    readonly Element: EventPointer<UIElement>
    readonly X: VariantWithInt
    readonly Y: VariantWithInt
  }
  PostRenderUpdate: { readonly TimeStep: VariantWithFloat }
  PostUpdate: { readonly TimeStep: VariantWithFloat }
  Pressed: { readonly Element: EventPointer<UIElement> }
  ProgressBarChanged: {
    readonly Element: EventPointer<UIElement>
    readonly Value: VariantWithFloat
  }
  Released: { readonly Element: EventPointer<UIElement> }
  RemoteEventData: { readonly Connection: EventPointer<Connection> }
  RenderPathEvent: {
    readonly Name: VariantWithString
    readonly Scene: EventPointer<Scene>
    readonly RenderTarget: EventPointer<Texture2D>
  }
  RenderUpdate: { readonly TimeStep: VariantWithFloat }
  Resized: {
    readonly Element: EventPointer<UIElement>
    readonly Width: VariantWithInt
    readonly Height: VariantWithInt
    readonly DX: VariantWithInt
    readonly DY: VariantWithInt
  }
  ResourceBackgroundLoaded: {
    readonly ResourceName: VariantWithString
    readonly Success: VariantWithBool
    readonly Resource: EventPointer<Resource>
  }
  ResourceNotFound: { readonly ResourceName: VariantWithString }
  RuntimeDebuggerSelectionChanged: {
    readonly Node: EventPointer<Node>
    readonly Component: EventPointer<Component>
  }
  SDLRawInput: { readonly SDLEvent: SDL_Event; readonly Consumed: VariantWithBool }
  SceneDrawableUpdateFinished: {
    readonly Scene: EventPointer<Scene>
    readonly TimeStep: VariantWithFloat
  }
  SceneLoadFinished: { readonly Scene: EventPointer<Scene> }
  ScenePostUpdate: { readonly Scene: EventPointer<Scene>; readonly TimeStep: VariantWithFloat }
  SceneSubsystemUpdate: { readonly Scene: EventPointer<Scene>; readonly TimeStep: VariantWithFloat }
  SceneUpdate: { readonly Scene: EventPointer<Scene>; readonly TimeStep: VariantWithFloat }
  ScreenMode: {
    readonly Width: VariantWithInt
    readonly Height: VariantWithInt
    readonly Fullscreen: VariantWithBool
    readonly Borderless: VariantWithBool
    readonly Resizable: VariantWithBool
    readonly HighDPI: VariantWithBool
    readonly Monitor: VariantWithInt
    readonly RefreshRate: VariantWithInt
  }
  ScrollBarChanged: { readonly Element: EventPointer<UIElement>; readonly Value: VariantWithFloat }
  SelectionChanged: { readonly Element: EventPointer<UIElement> }
  ShaderCompile: {
    readonly Name: VariantWithString
    readonly ShortName: VariantWithString
    readonly Status: VariantWithInt
  }
  ShaderUncompress: { readonly Name: VariantWithString }
  SliderChanged: { readonly Element: EventPointer<UIElement>; readonly Value: VariantWithFloat }
  SliderPaged: {
    readonly Element: EventPointer<UIElement>
    readonly Offset: VariantWithInt
    readonly Pressed: VariantWithBool
  }
  SoundFinished: {
    readonly Node: EventPointer<Node>
    readonly SoundSource: EventPointer<SoundSource>
    readonly Sound: EventPointer<Sound>
  }
  TemporaryChanged: { readonly Serializable: EventPointer<Serializable> }
  TerrainCreated: { readonly Node: EventPointer<Node> }
  TextChanged: { readonly Element: EventPointer<UIElement>; readonly Text: VariantWithString }
  TextEditing: {
    readonly Composition: VariantWithString
    readonly Cursor: VariantWithInt
    readonly SelectionLength: VariantWithInt
  }
  TextEntry: { readonly Element: EventPointer<UIElement>; readonly Text: VariantWithString }
  TextFinished: {
    readonly Element: EventPointer<UIElement>
    readonly Text: VariantWithString
    readonly Value: VariantWithFloat
  }
  TextInput: { readonly Text: VariantWithString }
  Toggled: { readonly Element: EventPointer<UIElement>; readonly State: VariantWithBool }
  Touch: {
    readonly Element: EventPointer<UIElement>
    readonly X: VariantWithInt
    readonly Y: VariantWithInt
  }
  TouchBegin: {
    readonly TouchID: VariantWithInt
    readonly X: VariantWithInt
    readonly Y: VariantWithInt
    readonly Pressure: VariantWithFloat
  }
  TouchEnd: {
    readonly TouchID: VariantWithInt
    readonly X: VariantWithInt
    readonly Y: VariantWithInt
    readonly Canceled: VariantWithBool
  }
  TouchMove: {
    readonly TouchID: VariantWithInt
    readonly X: VariantWithInt
    readonly Y: VariantWithInt
    readonly DX: VariantWithInt
    readonly DY: VariantWithInt
    readonly Pressure: VariantWithFloat
  }
  TransportConnectFailed: {
    readonly Address: VariantWithString
    readonly Port: VariantWithInt
    readonly Protocol: VariantWithString
    readonly Error: VariantWithString
  }
  TransportConnected: {
    readonly Address: VariantWithString
    readonly Port: VariantWithInt
    readonly Protocol: VariantWithString
  }
  TransportData: {
    readonly Address: VariantWithString
    readonly Port: VariantWithInt
    readonly Protocol: VariantWithString
    readonly Data: VariantWithBuffer
  }
  TransportDisconnected: {
    readonly Address: VariantWithString
    readonly Port: VariantWithInt
    readonly Protocol: VariantWithString
    readonly Reason: VariantWithString
  }
  UIDropFile: {
    readonly FileName: VariantWithString
    readonly Element: EventPointer<UIElement>
    readonly X: VariantWithInt
    readonly Y: VariantWithInt
    readonly ElementX: VariantWithInt
    readonly ElementY: VariantWithInt
  }
  UIMouseClick: {
    readonly Element: EventPointer<UIElement>
    readonly X: VariantWithInt
    readonly Y: VariantWithInt
    readonly Button: VariantWithInt
    readonly Buttons: VariantWithInt
    readonly Qualifiers: VariantWithInt
  }
  UIMouseClickEnd: {
    readonly Element: EventPointer<UIElement>
    readonly BeginElement: EventPointer<UIElement>
    readonly X: VariantWithInt
    readonly Y: VariantWithInt
    readonly Button: VariantWithInt
    readonly Buttons: VariantWithInt
    readonly Qualifiers: VariantWithInt
  }
  UIMouseClickReplay: {
    readonly Control: VariantWithString
    readonly X: VariantWithInt
    readonly Y: VariantWithInt
    readonly Button: VariantWithInt
    readonly Buttons: VariantWithInt
    readonly Qualifiers: VariantWithInt
  }
  UIMouseClickReplayPlay: {
    readonly Control: VariantWithString
    readonly X: VariantWithInt
    readonly Y: VariantWithInt
    readonly Button: VariantWithInt
    readonly Buttons: VariantWithInt
    readonly Qualifiers: VariantWithInt
  }
  UIMouseClicked: {
    readonly Element: EventPointer<UIElement>
    readonly BeginElement: EventPointer<UIElement>
    readonly X: VariantWithInt
    readonly Y: VariantWithInt
    readonly Button: VariantWithInt
    readonly Buttons: VariantWithInt
    readonly Qualifiers: VariantWithInt
  }
  UIMouseDoubleClick: {
    readonly Element: EventPointer<UIElement>
    readonly X: VariantWithInt
    readonly Y: VariantWithInt
    readonly XBegin: VariantWithInt
    readonly YBegin: VariantWithInt
    readonly Button: VariantWithInt
    readonly Buttons: VariantWithInt
    readonly Qualifiers: VariantWithInt
  }
  UIMouseEnter: { readonly Element: EventPointer<UIElement> }
  UIMouseLeave: { readonly Element: EventPointer<UIElement> }
  UIMouseRealClick: {
    readonly Element: EventPointer<UIElement>
    readonly X: VariantWithInt
    readonly Y: VariantWithInt
    readonly Button: VariantWithInt
    readonly Buttons: VariantWithInt
    readonly Qualifiers: VariantWithInt
  }
  UnhandledKey: {
    readonly Element: EventPointer<UIElement>
    readonly Key: VariantWithInt
    readonly Buttons: VariantWithInt
    readonly Qualifiers: VariantWithInt
  }
  UnknownResourceType: { readonly ResourceType: VariantWithStringHash }
  Update: { readonly TimeStep: VariantWithFloat }
  UpdateSmoothing: {
    readonly Constant: VariantWithFloat
    readonly SquaredSnapThreshold: VariantWithFloat
  }
  UserStat: { readonly Type: VariantWithString; readonly Arg: VariantWithString }
  ViewBuffersReady: {
    readonly View: View
    readonly Texture: EventPointer<Texture>
    readonly Surface: RenderSurface
    readonly Scene: EventPointer<Scene>
    readonly Camera: EventPointer<Camera>
  }
  ViewChanged: {
    readonly Element: EventPointer<UIElement>
    readonly X: VariantWithInt
    readonly Y: VariantWithInt
  }
  ViewGlobalShaderParameters: {
    readonly View: View
    readonly Texture: EventPointer<Texture>
    readonly Surface: RenderSurface
    readonly Scene: EventPointer<Scene>
    readonly Camera: EventPointer<Camera>
  }
  VisibleChanged: { readonly Element: EventPointer<UIElement>; readonly Visible: VariantWithBool }
  VoxelAssemblyMemberDetached: {
    readonly Assembly: EventPointer<VoxelAssembly>
    readonly Volume: EventPointer<VoxelVolume>
    readonly Force: VariantWithVector3
    readonly Torque: VariantWithVector3
    readonly BreakFactor: VariantWithFloat
    readonly Reason: Variant
  }
  VoxelAssemblyRootChanged: {
    readonly Assembly: EventPointer<VoxelAssembly>
    readonly OldRoot: EventPointer<VoxelVolume>
    readonly NewRoot: EventPointer<VoxelVolume>
  }
  VoxelContact: {
    readonly VolumeA: EventPointer<VoxelVolume>
    readonly VolumeB: EventPointer<VoxelVolume>
    readonly Position: VariantWithVector3
    readonly Velocity: VariantWithFloat
  }
  VoxelContentReady: {
    readonly Volume: EventPointer<VoxelVolume>
    readonly CollisionReady: VariantWithBool
  }
  VoxelDamaged: {
    readonly Volume: EventPointer<VoxelVolume>
    readonly Position: VariantWithVector3
    readonly Radius: VariantWithFloat
    readonly Removed: VariantWithInt
    readonly Material: VariantWithInt
  }
  VoxelFragmentFrozen: {
    readonly Volume: EventPointer<VoxelVolume>
    readonly Position: VariantWithVector3
  }
  VoxelInitialSyncFinished: { readonly World: EventPointer<VoxelPhysicsWorld> }
  VoxelSevered: {
    readonly Volume: EventPointer<VoxelVolume>
    readonly Fragment: EventPointer<VoxelVolume>
    readonly Voxels: VariantWithInt
    readonly Anchored: VariantWithBool
  }
  VoxelSyncFailed: { readonly Reason: VariantWithString }
  WindowPos: { readonly X: VariantWithInt; readonly Y: VariantWithInt }
  WorldPartitionReady: { readonly Component: EventPointer<WorldPartitionComponent> }
}
type FieldCallback<K extends keyof EventFields> = (
  this: void,
  event: K,
  fields: EventFields[K],
) => void
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */

export function SubscribeToEventFields<K extends keyof EventFields>(
  ...args: [eventName: K, callback: FieldCallback<K>, sender?: Node]
): void
export function SubscribeToEventFields<K extends keyof EventFields>(
  ...args: [eventName: K, callback: FieldCallback<K>, sender: Scene]
): void
export function SubscribeToEventFields<K extends keyof EventFields>(
  ...args: [eventName: K, callback: FieldCallback<K>, sender: Component]
): void
export function SubscribeToEventFields<K extends keyof EventFields>(
  ...args: [eventName: K, callback: FieldCallback<K>, sender: UIElement]
): void
export function SubscribeToEventFields<K extends keyof EventFields>(
  eventName: K,
  callback: FieldCallback<K>,
  sender?: { readonly native: Raw.Object },
): void {
  const subscribe: {
    readonly [P in keyof EventFields]: (
      this: void,
      receiver: { kind: 'fields'; receive: FieldCallback<P> },
      sender?: Raw.Object,
    ) => void
  } = subscriptions
  subscribe[eventName]({ kind: 'fields', receive: callback }, sender?.native)
}

function readAnimationStatePointer(value: unknown): Raw.AnimationState {
  return value as Raw.AnimationState
}

function readViewPointer(value: unknown): Raw.View {
  return value as Raw.View
}

function readRenderSurfacePointer(value: unknown): Raw.RenderSurface {
  return value as Raw.RenderSurface
}

function readSDL_EventPointer(value: unknown): Raw.SDL_Event {
  return value as Raw.SDL_Event
}

/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export function SubscribeToNamedEvent(
  name: string,
  callback: (this: void, name: string, values: VariantMap) => void,
  sender?: Node,
): void {
  const receive = function (
    this: void,
    _event: Raw.StringHash | string,
    values: Raw.VariantMap,
  ): void {
    callback(name, VariantMapInstance.wrap(values))
  }
  if (sender === undefined) Raw.SubscribeToEvent(name, receive)
  else Raw.SubscribeToEvent(sender.native, name, receive)
}

function eventPointer(field: Raw.VariantWithPtr, type: 'Node'): Node
function eventPointer(field: Raw.VariantWithPtr, type: 'Animation'): Animation
function eventPointer(field: Raw.VariantWithPtr, type: 'Scene'): Scene
function eventPointer(field: Raw.VariantWithPtr, type: 'ObjectAnimation'): ObjectAnimation
function eventPointer(field: Raw.VariantWithPtr, type: 'Texture'): Texture
function eventPointer(field: Raw.VariantWithPtr, type: 'Camera'): Camera
function eventPointer(field: Raw.VariantWithPtr, type: 'UIElement'): UIElement
function eventPointer(field: Raw.VariantWithPtr, type: 'Connection'): Connection
function eventPointer(field: Raw.VariantWithPtr, type: 'Component'): Component
function eventPointer(field: Raw.VariantWithPtr, type: 'CrowdAgent'): CrowdAgent
function eventPointer(field: Raw.VariantWithPtr, type: 'DbConnection'): DbConnection
function eventPointer(field: Raw.VariantWithPtr, type: 'Drawable'): Drawable
function eventPointer(field: Raw.VariantWithPtr, type: 'Serializable'): Serializable
function eventPointer(field: Raw.VariantWithPtr, type: 'NavigationMesh'): NavigationMesh
function eventPointer(field: Raw.VariantWithPtr, type: 'Obstacle'): Obstacle
function eventPointer(field: Raw.VariantWithPtr, type: 'RigidBody2D'): RigidBody2D
function eventPointer(field: Raw.VariantWithPtr, type: 'CollisionShape2D'): CollisionShape2D
function eventPointer(field: Raw.VariantWithPtr, type: 'RigidBody'): RigidBody
function eventPointer(field: Raw.VariantWithPtr, type: 'ParticleEffect'): ParticleEffect
function eventPointer(field: Raw.VariantWithPtr, type: 'ParticleEffect2D'): ParticleEffect2D
function eventPointer(field: Raw.VariantWithPtr, type: 'PhysicsWorld2D'): PhysicsWorld2D
function eventPointer(field: Raw.VariantWithPtr, type: 'PhysicsWorld'): PhysicsWorld
function eventPointer(field: Raw.VariantWithPtr, type: 'Texture2D'): Texture2D
function eventPointer(field: Raw.VariantWithPtr, type: 'Resource'): Resource
function eventPointer(field: Raw.VariantWithPtr, type: 'SoundSource'): SoundSource
function eventPointer(field: Raw.VariantWithPtr, type: 'Sound'): Sound
function eventPointer(field: Raw.VariantWithPtr, type: 'VoxelAssembly'): VoxelAssembly
function eventPointer(field: Raw.VariantWithPtr, type: 'VoxelVolume'): VoxelVolume
function eventPointer(field: Raw.VariantWithPtr, type: 'VoxelPhysicsWorld'): VoxelPhysicsWorld
function eventPointer(
  field: Raw.VariantWithPtr,
  type: 'WorldPartitionComponent',
): WorldPartitionComponent
function eventPointer(
  field: Raw.VariantWithPtr,
  type:
    | 'Node'
    | 'Animation'
    | 'Scene'
    | 'ObjectAnimation'
    | 'Texture'
    | 'Camera'
    | 'UIElement'
    | 'Connection'
    | 'Component'
    | 'CrowdAgent'
    | 'DbConnection'
    | 'Drawable'
    | 'Serializable'
    | 'NavigationMesh'
    | 'Obstacle'
    | 'RigidBody2D'
    | 'CollisionShape2D'
    | 'RigidBody'
    | 'ParticleEffect'
    | 'ParticleEffect2D'
    | 'PhysicsWorld2D'
    | 'PhysicsWorld'
    | 'Texture2D'
    | 'Resource'
    | 'SoundSource'
    | 'Sound'
    | 'VoxelAssembly'
    | 'VoxelVolume'
    | 'VoxelPhysicsWorld'
    | 'WorldPartitionComponent',
) {
  switch (type) {
    case 'Node':
      return NodeInstance.wrap(
        checkSdkReturn(
          field.GetPtr('Node'),
          'VariantWithPtr:GetPtr .emmylua/Variant.manual.d.lua:83 #1',
          { kind: 'Node', classes: ['Node', 'Scene'] },
        ),
      )
    case 'Animation':
      return AnimationInstance.wrap(
        checkSdkReturn(
          field.GetPtr('Animation'),
          'VariantWithPtr:GetPtr .emmylua/Variant.manual.d.lua:83 #1',
          { kind: 'Animation', classes: ['Animation'] },
        ),
      )
    case 'Scene':
      return SceneInstance.wrap(
        checkSdkReturn(
          field.GetPtr('Scene'),
          'VariantWithPtr:GetPtr .emmylua/Variant.manual.d.lua:83 #1',
          { kind: 'Scene', classes: ['Scene'] },
        ),
      )
    case 'ObjectAnimation':
      return ObjectAnimationInstance.wrap(
        checkSdkReturn(
          field.GetPtr('ObjectAnimation'),
          'VariantWithPtr:GetPtr .emmylua/Variant.manual.d.lua:83 #1',
          { kind: 'ObjectAnimation', classes: ['ObjectAnimation'] },
        ),
      )
    case 'Texture':
      return TextureInstance.wrap(
        checkSdkReturn(
          field.GetPtr('Texture'),
          'VariantWithPtr:GetPtr .emmylua/Variant.manual.d.lua:83 #1',
          {
            kind: 'Texture',
            classes: [
              'Texture',
              'Texture2D',
              'Texture2DArray',
              'Texture3D',
              'TextureCube',
              'VideoTexture',
            ],
          },
        ),
      )
    case 'Camera':
      return CameraInstance.wrap(
        checkSdkReturn(
          field.GetPtr('Camera'),
          'VariantWithPtr:GetPtr .emmylua/Variant.manual.d.lua:83 #1',
          { kind: 'Camera', classes: ['Camera'] },
        ),
      )
    case 'UIElement':
      return UIElementInstance.wrap(
        checkSdkReturn(
          field.GetPtr('UIElement'),
          'VariantWithPtr:GetPtr .emmylua/Variant.manual.d.lua:83 #1',
          {
            kind: 'UIElement',
            classes: [
              'UIElement',
              'BorderImage',
              'Button',
              'CheckBox',
              'Cursor',
              'DropDownList',
              'LineEdit',
              'HierarchyContainer',
              'ListView',
              'Menu',
              'ProgressBar',
              'ScrollBar',
              'ScrollView',
              'Slider',
              'Sprite',
              'Text',
              'ToolTip',
              'UISelectable',
              'View3D',
              'Window',
            ],
          },
        ),
      )
    case 'Connection':
      return ConnectionInstance.wrap(
        checkSdkReturn(
          field.GetPtr('Connection'),
          'VariantWithPtr:GetPtr .emmylua/Variant.manual.d.lua:83 #1',
          { kind: 'Connection', classes: ['Connection'] },
        ),
      )
    case 'Component':
      return ComponentInstance.wrap(
        checkSdkReturn(
          field.GetPtr('Component'),
          'VariantWithPtr:GetPtr .emmylua/Variant.manual.d.lua:83 #1',
          {
            kind: 'Component',
            classes: [
              'Component',
              'AimOffset',
              'AnimatedModel',
              'AnimatedSprite2D',
              'AnimationController',
              'AnimationStateMachine',
              'BillboardSet',
              'Camera',
              'CascadeParticleSystemInstance',
              'CharacterComponent',
              'CollisionBox2D',
              'CollisionChain2D',
              'CollisionCircle2D',
              'CollisionEdge2D',
              'CollisionPolygon2D',
              'CollisionShape',
              'CollisionShape2D',
              'Constraint',
              'Constraint2D',
              'ConstraintDistance2D',
              'ConstraintFriction2D',
              'ConstraintGear2D',
              'ConstraintMotor2D',
              'ConstraintMouse2D',
              'ConstraintPrismatic2D',
              'ConstraintPulley2D',
              'ConstraintRevolute2D',
              'ConstraintRope2D',
              'ConstraintWeld2D',
              'ConstraintWheel2D',
              'CrowdAgent',
              'CrowdManager',
              'CustomGeometry',
              'DebugRenderer',
              'DecalSet',
              'DepthOfField',
              'Drawable',
              'Drawable2D',
              'DynamicNavigationMesh',
              'GrassField',
              'IKConstraint',
              'IKEffector',
              'IKSolver',
              'KawaiiPhysics',
              'KinematicCharacterController',
              'Light',
              'LocalFogVolume',
              'LuaScriptInstance',
              'NavArea',
              'Navigable',
              'NavigationMesh',
              'NetworkPriority',
              'Obstacle',
              'Octree',
              'OffMeshConnection',
              'Paintable',
              'ParticleEmitter',
              'ParticleEmitter2D',
              'PhysicsWorld',
              'PhysicsWorld2D',
              'PrefabReference',
              'ProceduralSky',
              'RaycastVehicle',
              'Renderer2D',
              'RibbonTrail',
              'RigidBody',
              'RigidBody2D',
              'SkinTextureBuffer',
              'SkyAtmosphere',
              'SkyLightCapture',
              'Skybox',
              'SoundListener',
              'SoundSource',
              'SoundSource3D',
              'SplinePath',
              'StaticModel',
              'StaticModelGroup',
              'MergedStaticModel',
              'StaticModelMerger',
              'StaticSprite2D',
              'StretchableSprite2D',
              'Terrain',
              'TerrainPatch',
              'Text3D',
              'TileMap2D',
              'TileMapLayer2D',
              'UIComponent',
              'VolumetricCloud',
              'VoxelAssembly',
              'VoxelCharacterController',
              'VoxelConstraint',
              'VoxelPhysicsWorld',
              'VoxelRollingContact',
              'VoxelVehicle',
              'VoxelVolume',
              'WaterSurface',
              'PlaneWaterSurface',
              'GerstnerWaterSurface',
              'FFTWaterSurface',
              'WaterBody',
              'WaterWorld',
              'WorldPartitionComponent',
              'WorldPartitionCell',
              'Zone',
              'LogicComponent',
            ],
          },
        ),
      )
    case 'CrowdAgent':
      return CrowdAgentInstance.wrap(
        checkSdkReturn(
          field.GetPtr('CrowdAgent'),
          'VariantWithPtr:GetPtr .emmylua/Variant.manual.d.lua:83 #1',
          { kind: 'CrowdAgent', classes: ['CrowdAgent'] },
        ),
      )
    case 'DbConnection':
      return DbConnectionInstance.wrap(
        checkSdkReturn(
          field.GetPtr('DbConnection'),
          'VariantWithPtr:GetPtr .emmylua/Variant.manual.d.lua:83 #1',
          { kind: 'DbConnection', classes: ['DbConnection'] },
        ),
      )
    case 'Drawable':
      return DrawableInstance.wrap(
        checkSdkReturn(
          field.GetPtr('Drawable'),
          'VariantWithPtr:GetPtr .emmylua/Variant.manual.d.lua:83 #1',
          {
            kind: 'Drawable',
            classes: [
              'Drawable',
              'AnimatedModel',
              'AnimatedSprite2D',
              'BillboardSet',
              'CustomGeometry',
              'DecalSet',
              'Drawable2D',
              'GrassField',
              'Light',
              'ParticleEmitter',
              'ParticleEmitter2D',
              'Renderer2D',
              'RibbonTrail',
              'Skybox',
              'StaticModel',
              'StaticModelGroup',
              'MergedStaticModel',
              'StaticSprite2D',
              'StretchableSprite2D',
              'TerrainPatch',
              'Text3D',
              'Zone',
            ],
          },
        ),
      )
    case 'Serializable':
      return SerializableInstance.wrap(
        checkSdkReturn(
          field.GetPtr('Serializable'),
          'VariantWithPtr:GetPtr .emmylua/Variant.manual.d.lua:83 #1',
          {
            kind: 'Serializable',
            classes: [
              'Serializable',
              'AimOffset',
              'Animatable',
              'AnimatedModel',
              'AnimatedSprite2D',
              'AnimationController',
              'AnimationStateMachine',
              'BillboardSet',
              'BorderImage',
              'Button',
              'Camera',
              'CascadeParticleSystemInstance',
              'CharacterComponent',
              'CheckBox',
              'CollisionBox2D',
              'CollisionChain2D',
              'CollisionCircle2D',
              'CollisionEdge2D',
              'CollisionPolygon2D',
              'CollisionShape',
              'CollisionShape2D',
              'Component',
              'Constraint',
              'Constraint2D',
              'ConstraintDistance2D',
              'ConstraintFriction2D',
              'ConstraintGear2D',
              'ConstraintMotor2D',
              'ConstraintMouse2D',
              'ConstraintPrismatic2D',
              'ConstraintPulley2D',
              'ConstraintRevolute2D',
              'ConstraintRope2D',
              'ConstraintWeld2D',
              'ConstraintWheel2D',
              'CrowdAgent',
              'CrowdManager',
              'Cursor',
              'CustomGeometry',
              'DebugRenderer',
              'DecalSet',
              'DepthOfField',
              'Drawable',
              'Drawable2D',
              'DropDownList',
              'DynamicNavigationMesh',
              'GrassField',
              'IKConstraint',
              'IKEffector',
              'IKSolver',
              'KawaiiPhysics',
              'KinematicCharacterController',
              'Light',
              'LineEdit',
              'HierarchyContainer',
              'ListView',
              'LocalFogVolume',
              'LuaScriptInstance',
              'Menu',
              'NavArea',
              'Navigable',
              'NavigationMesh',
              'NetworkPriority',
              'Node',
              'Obstacle',
              'Octree',
              'OffMeshConnection',
              'Paintable',
              'ParticleEmitter',
              'ParticleEmitter2D',
              'PhysicsWorld',
              'PhysicsWorld2D',
              'PrefabReference',
              'ProceduralSky',
              'ProgressBar',
              'RaycastVehicle',
              'Renderer2D',
              'RibbonTrail',
              'RigidBody',
              'RigidBody2D',
              'Scene',
              'ScrollBar',
              'ScrollView',
              'SkinTextureBuffer',
              'SkyAtmosphere',
              'SkyLightCapture',
              'Skybox',
              'Slider',
              'SoundListener',
              'SoundSource',
              'SoundSource3D',
              'SplinePath',
              'Sprite',
              'StaticModel',
              'StaticModelGroup',
              'MergedStaticModel',
              'StaticModelMerger',
              'StaticSprite2D',
              'StretchableSprite2D',
              'Terrain',
              'TerrainPatch',
              'Text',
              'Text3D',
              'TileMap2D',
              'TileMapLayer2D',
              'ToolTip',
              'UIComponent',
              'UIElement',
              'UISelectable',
              'View3D',
              'VolumetricCloud',
              'VoxelAssembly',
              'VoxelCharacterController',
              'VoxelConstraint',
              'VoxelPhysicsWorld',
              'VoxelRollingContact',
              'VoxelVehicle',
              'VoxelVolume',
              'WaterSurface',
              'PlaneWaterSurface',
              'GerstnerWaterSurface',
              'FFTWaterSurface',
              'WaterBody',
              'WaterWorld',
              'Window',
              'WorldPartitionComponent',
              'WorldPartitionCell',
              'Zone',
              'LogicComponent',
            ],
          },
        ),
      )
    case 'NavigationMesh':
      return NavigationMeshInstance.wrap(
        checkSdkReturn(
          field.GetPtr('NavigationMesh'),
          'VariantWithPtr:GetPtr .emmylua/Variant.manual.d.lua:83 #1',
          { kind: 'NavigationMesh', classes: ['NavigationMesh', 'DynamicNavigationMesh'] },
        ),
      )
    case 'Obstacle':
      return ObstacleInstance.wrap(
        checkSdkReturn(
          field.GetPtr('Obstacle'),
          'VariantWithPtr:GetPtr .emmylua/Variant.manual.d.lua:83 #1',
          { kind: 'Obstacle', classes: ['Obstacle'] },
        ),
      )
    case 'RigidBody2D':
      return RigidBody2DInstance.wrap(
        checkSdkReturn(
          field.GetPtr('RigidBody2D'),
          'VariantWithPtr:GetPtr .emmylua/Variant.manual.d.lua:83 #1',
          { kind: 'RigidBody2D', classes: ['RigidBody2D'] },
        ),
      )
    case 'CollisionShape2D':
      return CollisionShape2DInstance.wrap(
        checkSdkReturn(
          field.GetPtr('CollisionShape2D'),
          'VariantWithPtr:GetPtr .emmylua/Variant.manual.d.lua:83 #1',
          {
            kind: 'CollisionShape2D',
            classes: [
              'CollisionShape2D',
              'CollisionBox2D',
              'CollisionChain2D',
              'CollisionCircle2D',
              'CollisionEdge2D',
              'CollisionPolygon2D',
            ],
          },
        ),
      )
    case 'RigidBody':
      return RigidBodyInstance.wrap(
        checkSdkReturn(
          field.GetPtr('RigidBody'),
          'VariantWithPtr:GetPtr .emmylua/Variant.manual.d.lua:83 #1',
          { kind: 'RigidBody', classes: ['RigidBody'] },
        ),
      )
    case 'ParticleEffect':
      return ParticleEffectInstance.wrap(
        checkSdkReturn(
          field.GetPtr('ParticleEffect'),
          'VariantWithPtr:GetPtr .emmylua/Variant.manual.d.lua:83 #1',
          { kind: 'ParticleEffect', classes: ['ParticleEffect'] },
        ),
      )
    case 'ParticleEffect2D':
      return ParticleEffect2DInstance.wrap(
        checkSdkReturn(
          field.GetPtr('ParticleEffect2D'),
          'VariantWithPtr:GetPtr .emmylua/Variant.manual.d.lua:83 #1',
          { kind: 'ParticleEffect2D', classes: ['ParticleEffect2D'] },
        ),
      )
    case 'PhysicsWorld2D':
      return PhysicsWorld2DInstance.wrap(
        checkSdkReturn(
          field.GetPtr('PhysicsWorld2D'),
          'VariantWithPtr:GetPtr .emmylua/Variant.manual.d.lua:83 #1',
          { kind: 'PhysicsWorld2D', classes: ['PhysicsWorld2D'] },
        ),
      )
    case 'PhysicsWorld':
      return PhysicsWorldInstance.wrap(
        checkSdkReturn(
          field.GetPtr('PhysicsWorld'),
          'VariantWithPtr:GetPtr .emmylua/Variant.manual.d.lua:83 #1',
          { kind: 'PhysicsWorld', classes: ['PhysicsWorld'] },
        ),
      )
    case 'Texture2D':
      return Texture2DInstance.wrap(
        checkSdkReturn(
          field.GetPtr('Texture2D'),
          'VariantWithPtr:GetPtr .emmylua/Variant.manual.d.lua:83 #1',
          { kind: 'Texture2D', classes: ['Texture2D', 'VideoTexture'] },
        ),
      )
    case 'Resource':
      return ResourceInstance.wrap(
        checkSdkReturn(
          field.GetPtr('Resource'),
          'VariantWithPtr:GetPtr .emmylua/Variant.manual.d.lua:83 #1',
          {
            kind: 'Resource',
            classes: [
              'Resource',
              'Animation',
              'AnimationSet2D',
              'BlendSpaceResource',
              'CPUTexture',
              'CascadeParticleSystem',
              'ColorLUT',
              'Font',
              'Image',
              'JSONFile',
              'SurfaceShader',
              'Material',
              'Model',
              'ObjectAnimation',
              'ParticleEffect',
              'ParticleEffect2D',
              'PrefabResource',
              'ResourceWithMetadata',
              'Sound',
              'Sprite2D',
              'SpriteSheet2D',
              'SvgResource',
              'Technique',
              'Texture',
              'Texture2D',
              'Texture2DArray',
              'Texture3D',
              'TextureCube',
              'TmxFile2D',
              'ValueAnimation',
              'VideoTexture',
              'VoxelModel',
              'XMLFile',
              'LuaFile',
            ],
          },
        ),
      )
    case 'SoundSource':
      return SoundSourceInstance.wrap(
        checkSdkReturn(
          field.GetPtr('SoundSource'),
          'VariantWithPtr:GetPtr .emmylua/Variant.manual.d.lua:83 #1',
          { kind: 'SoundSource', classes: ['SoundSource', 'SoundSource3D'] },
        ),
      )
    case 'Sound':
      return SoundInstance.wrap(
        checkSdkReturn(
          field.GetPtr('Sound'),
          'VariantWithPtr:GetPtr .emmylua/Variant.manual.d.lua:83 #1',
          { kind: 'Sound', classes: ['Sound'] },
        ),
      )
    case 'VoxelAssembly':
      return VoxelAssemblyInstance.wrap(
        checkSdkReturn(
          field.GetPtr('VoxelAssembly'),
          'VariantWithPtr:GetPtr .emmylua/Variant.manual.d.lua:83 #1',
          { kind: 'VoxelAssembly', classes: ['VoxelAssembly'] },
        ),
      )
    case 'VoxelVolume':
      return VoxelVolumeInstance.wrap(
        checkSdkReturn(
          field.GetPtr('VoxelVolume'),
          'VariantWithPtr:GetPtr .emmylua/Variant.manual.d.lua:83 #1',
          { kind: 'VoxelVolume', classes: ['VoxelVolume'] },
        ),
      )
    case 'VoxelPhysicsWorld':
      return VoxelPhysicsWorldInstance.wrap(
        checkSdkReturn(
          field.GetPtr('VoxelPhysicsWorld'),
          'VariantWithPtr:GetPtr .emmylua/Variant.manual.d.lua:83 #1',
          { kind: 'VoxelPhysicsWorld', classes: ['VoxelPhysicsWorld'] },
        ),
      )
    case 'WorldPartitionComponent':
      return WorldPartitionComponentInstance.wrap(
        checkSdkReturn(
          field.GetPtr('WorldPartitionComponent'),
          'VariantWithPtr:GetPtr .emmylua/Variant.manual.d.lua:83 #1',
          { kind: 'WorldPartitionComponent', classes: ['WorldPartitionComponent'] },
        ),
      )
  }
}
