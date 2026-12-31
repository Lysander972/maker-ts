/** @noSelf */
declare module 'maker/internal' {
  type KnownEventName =
    | 'AnimationAllStoppingEvent'
    | 'AnimationControllerPostUpdate'
    | 'AnimationControllerPreUpdate'
    | 'AnimationFinished'
    | 'AnimationFinishedEventEx'
    | 'AnimationSuppressedEvent'
    | 'AnimationTrigger'
    | 'AnimationUpdate'
    | 'AppDidEnterBackground'
    | 'AppDidEnterForebackground'
    | 'AppLowMemory'
    | 'AppTerminating'
    | 'AppWillEnterBackground'
    | 'AppWillEnterForeground'
    | 'AsyncExecFinished'
    | 'AsyncLoadFinished'
    | 'AsyncLoadProgress'
    | 'AttributeAnimationAdded'
    | 'AttributeAnimationRemoved'
    | 'AttributeAnimationUpdate'
    | 'BeforeBeginFrame'
    | 'BeforeRestartGame'
    | 'BeginAllViewRender'
    | 'BeginFrame'
    | 'BeginRendering'
    | 'BeginReplayFrame'
    | 'BeginViewRender'
    | 'BeginViewUpdate'
    | 'BoneHierarchyCreated'
    | 'ChangeLanguage'
    | 'Click'
    | 'ClickEnd'
    | 'ClientConnected'
    | 'ClientDisconnected'
    | 'ClientIdentity'
    | 'ClientIdentityAccepted'
    | 'ClientSceneLoaded'
    | 'ComponentAdded'
    | 'ComponentCloned'
    | 'ComponentEnabledChanged'
    | 'ComponentRemoved'
    | 'ComputeDispatchFailed'
    | 'ConnectFailed'
    | 'ConsoleCommand'
    | 'CrowdAgentFailure'
    | 'CrowdAgentFormation'
    | 'CrowdAgentNodeFailure'
    | 'CrowdAgentNodeFormation'
    | 'CrowdAgentNodeReposition'
    | 'CrowdAgentNodeStateChanged'
    | 'CrowdAgentReposition'
    | 'CrowdAgentStateChanged'
    | 'CustomValue'
    | 'DbCursor'
    | 'Defocused'
    | 'DeviceLost'
    | 'DeviceReset'
    | 'DiskQuotaExceeded'
    | 'DoubleClick'
    | 'DragBegin'
    | 'DragCancel'
    | 'DragDropFinish'
    | 'DragDropTest'
    | 'DragEnd'
    | 'DragMove'
    | 'DrawableBatchesChanged'
    | 'DropFile'
    | 'DumpTest'
    | 'ElementAdded'
    | 'ElementRemoved'
    | 'EndAllViewsRender'
    | 'EndFrame'
    | 'EndRendering'
    | 'EndViewRender'
    | 'EndViewUpdate'
    | 'ExitRequested'
    | 'FileChanged'
    | 'FileSelected'
    | 'FinishResources'
    | 'FocusChanged'
    | 'Focused'
    | 'FrameIdle'
    | 'GPUHandleChanged'
    | 'GameSessionStarted'
    | 'GestureInput'
    | 'GestureRecorded'
    | 'HoverBegin'
    | 'HoverEnd'
    | 'IKEffectorTargetChanged'
    | 'InputBegin'
    | 'InputEnd'
    | 'InputFocus'
    | 'InputReset'
    | 'InterceptNetworkUpdate'
    | 'ItemClicked'
    | 'ItemDeselected'
    | 'ItemDoubleClicked'
    | 'ItemSelected'
    | 'JoystickAxisMove'
    | 'JoystickButtonDown'
    | 'JoystickButtonUp'
    | 'JoystickConnected'
    | 'JoystickDisconnected'
    | 'JoystickHatMove'
    | 'KeyDown'
    | 'KeyUp'
    | 'LayoutUpdated'
    | 'LoadFailed'
    | 'LogMessage'
    | 'MenuSelected'
    | 'MergeLight'
    | 'MessageACK'
    | 'ModalChanged'
    | 'MouseButtonDown'
    | 'MouseButtonUp'
    | 'MouseModeChanged'
    | 'MouseMove'
    | 'MouseVisibleChanged'
    | 'MouseWheel'
    | 'MultiGesture'
    | 'NameChanged'
    | 'NanoVGRender'
    | 'NavigationAllTilesRemoved'
    | 'NavigationAreaRebuilt'
    | 'NavigationMeshRebuilt'
    | 'NavigationObstacleAdded'
    | 'NavigationObstacleRemoved'
    | 'NavigationTileAdded'
    | 'NavigationTileRemoved'
    | 'NetworkBanned'
    | 'NetworkHostDiscovered'
    | 'NetworkInvalidPassword'
    | 'NetworkMessage'
    | 'NetworkNatMasterConnectionFailed'
    | 'NetworkNatMasterConnectionSucceeded'
    | 'NetworkNatPunchtroughFailed'
    | 'NetworkNatPunchtroughSucceeded'
    | 'NetworkReconnected'
    | 'NetworkReconnecting'
    | 'NetworkSceneLoadFailed'
    | 'NetworkUpdate'
    | 'NetworkUpdateSent'
    | 'NodeAdded'
    | 'NodeBeginContact2D'
    | 'NodeCloned'
    | 'NodeCollision'
    | 'NodeCollisionEnd'
    | 'NodeCollisionStart'
    | 'NodeEnabledChanged'
    | 'NodeEndContact2D'
    | 'NodeNameChanged'
    | 'NodeRemoved'
    | 'NodeTagAdded'
    | 'NodeTagRemoved'
    | 'NodeUpdateContact2D'
    | 'OrientationChanged'
    | 'ParticleEffectFinished'
    | 'ParticlesDuration'
    | 'ParticlesEnd'
    | 'PhysicsBeginContact2D'
    | 'PhysicsCollision'
    | 'PhysicsCollisionEnd'
    | 'PhysicsCollisionStart'
    | 'PhysicsEndContact2D'
    | 'PhysicsMotionStates'
    | 'PhysicsPostStep'
    | 'PhysicsPreStep'
    | 'PhysicsUpdateContact2D'
    | 'PlayerSessionDisconnected'
    | 'PlayerSessionJoined'
    | 'PlayerSessionLeft'
    | 'PlayerSessionReconnected'
    | 'Positioned'
    | 'PostPreRenderUI'
    | 'PostRenderUI'
    | 'PostRenderUpdate'
    | 'PostUpdate'
    | 'PreEndFrame'
    | 'PreRenderUI'
    | 'PreRenderUpdate'
    | 'Pressed'
    | 'ProgressBarChanged'
    | 'Released'
    | 'ReloadFailed'
    | 'ReloadFinished'
    | 'ReloadStarted'
    | 'RemoteEventData'
    | 'RenderPathEvent'
    | 'RenderQualityApply'
    | 'RenderSurfaceUpdate'
    | 'RenderUpdate'
    | 'Resized'
    | 'ResourceBackgroundLoaded'
    | 'ResourceNotFound'
    | 'RuntimeDebuggerSelectionChanged'
    | 'SDLRawInput'
    | 'SceneDrawableUpdateFinished'
    | 'SceneLoadFinished'
    | 'ScenePostUpdate'
    | 'SceneSubsystemUpdate'
    | 'SceneUpdate'
    | 'ScreenMode'
    | 'ScrollBarChanged'
    | 'SelectionChanged'
    | 'ServerConnected'
    | 'ServerDisconnected'
    | 'ShaderCompile'
    | 'ShaderUncompress'
    | 'SliderChanged'
    | 'SliderPaged'
    | 'SoundFinished'
    | 'TargetPositionChanged'
    | 'TargetRotationChanged'
    | 'TemporaryChanged'
    | 'TerrainCreated'
    | 'TextChanged'
    | 'TextEditing'
    | 'TextEntry'
    | 'TextFinished'
    | 'TextInput'
    | 'TextureFroamtWarn'
    | 'Toggled'
    | 'Touch'
    | 'TouchBegin'
    | 'TouchEnd'
    | 'TouchMove'
    | 'TransportConnectFailed'
    | 'TransportConnected'
    | 'TransportData'
    | 'TransportDisconnected'
    | 'UIDropFile'
    | 'UIMouseClick'
    | 'UIMouseClickEnd'
    | 'UIMouseClickReplay'
    | 'UIMouseClickReplayPlay'
    | 'UIMouseClicked'
    | 'UIMouseDoubleClick'
    | 'UIMouseEnter'
    | 'UIMouseLeave'
    | 'UIMouseRealClick'
    | 'UnhandledKey'
    | 'UnknownResourceType'
    | 'Update'
    | 'UpdateSmoothing'
    | 'UserStat'
    | 'ViewBakeShadowMap'
    | 'ViewBuffersReady'
    | 'ViewChanged'
    | 'ViewGlobalShaderParameters'
    | 'VisibleChanged'
    | 'VoxelAssemblyMemberDetached'
    | 'VoxelAssemblyRootChanged'
    | 'VoxelContact'
    | 'VoxelContentReady'
    | 'VoxelDamaged'
    | 'VoxelFragmentFrozen'
    | 'VoxelInitialSyncFinished'
    | 'VoxelSevered'
    | 'VoxelSyncFailed'
    | 'WindowClosed'
    | 'WindowPos'
    | 'WorldPartitionReady'
  interface AnimationAllStoppingEventEventData {
    Node: VariantWithPtr
    GetPtr(field: 'Node'): AnimationState
  }
  interface AnimationControllerPostUpdateEventData {
    Node: VariantWithPtr
    TimeStep: VariantWithFloat
    GetFloat(field: 'TimeStep'): number
    GetPtr(field: 'Node'): Node
  }
  interface AnimationControllerPreUpdateEventData {
    Node: VariantWithPtr
    TimeStep: VariantWithFloat
    GetFloat(field: 'TimeStep'): number
    GetPtr(field: 'Node'): Node
  }
  interface AnimationFinishedEventData {
    Node: VariantWithPtr
    Animation: VariantWithPtr
    Name: VariantWithString
    Looped: VariantWithBool
    GetBool(field: 'Looped'): boolean
    GetPtr(field: 'Node'): Node
    GetPtr(field: 'Animation'): Animation
    GetString(field: 'Name'): string
  }
  interface AnimationFinishedEventExEventData {
    Node: VariantWithPtr
    State: VariantWithPtr
    HandleHash: VariantWithStringHash
    NameHash: VariantWithStringHash
    Completed: VariantWithBool
    Animation: VariantWithPtr
    Name: VariantWithString
    Looped: VariantWithBool
    GetBool(field: 'Completed'): boolean
    GetBool(field: 'Looped'): boolean
    GetPtr(field: 'Node'): Node
    GetPtr(field: 'State'): AnimationState
    GetPtr(field: 'Animation'): Animation
    GetString(field: 'Name'): string
    GetStringHash(field: 'HandleHash'): StringHash
    GetStringHash(field: 'NameHash'): StringHash
  }
  interface AnimationSuppressedEventEventData {
    Node: VariantWithPtr
    HandleHash: VariantWithStringHash
    NameHash: VariantWithStringHash
    Occluded: VariantWithBool
    GetBool(field: 'Occluded'): boolean
    GetPtr(field: 'Node'): Node
    GetStringHash(field: 'HandleHash'): StringHash
    GetStringHash(field: 'NameHash'): StringHash
  }
  interface AnimationTriggerEventData {
    Node: VariantWithPtr
    Animation: VariantWithPtr
    Name: VariantWithString
    Time: VariantWithFloat
    Data: Variant
    GetFloat(field: 'Time'): number
    GetPtr(field: 'Node'): Node
    GetPtr(field: 'Animation'): Animation
    GetString(field: 'Name'): string
  }
  interface AnimationUpdateEventData {
    Scene: VariantWithPtr
    TimeStep: VariantWithFloat
    GetFloat(field: 'TimeStep'): number
    GetPtr(field: 'Scene'): Scene
  }
  interface AppDidEnterBackgroundEventData {}
  interface AppDidEnterForebackgroundEventData {}
  interface AppLowMemoryEventData {}
  interface AppTerminatingEventData {}
  interface AppWillEnterBackgroundEventData {}
  interface AppWillEnterForegroundEventData {}
  interface AsyncExecFinishedEventData {
    RequestID: VariantWithInt
    ExitCode: VariantWithInt
    GetInt(field: 'RequestID'): number
    GetInt(field: 'ExitCode'): number
  }
  interface AsyncLoadFinishedEventData {
    Scene: VariantWithPtr
    GetPtr(field: 'Scene'): Scene
  }
  interface AsyncLoadProgressEventData {
    Scene: VariantWithPtr
    Progress: VariantWithFloat
    LoadedNodes: VariantWithInt
    TotalNodes: VariantWithInt
    LoadedResources: VariantWithInt
    TotalResources: VariantWithInt
    GetFloat(field: 'Progress'): number
    GetInt(field: 'LoadedNodes'): number
    GetInt(field: 'TotalNodes'): number
    GetInt(field: 'LoadedResources'): number
    GetInt(field: 'TotalResources'): number
    GetPtr(field: 'Scene'): Scene
  }
  interface AttributeAnimationAddedEventData {
    ObjectAnimation: VariantWithPtr
    AttributeAnimationName: VariantWithString
    GetPtr(field: 'ObjectAnimation'): ObjectAnimation
    GetString(field: 'AttributeAnimationName'): string
  }
  interface AttributeAnimationRemovedEventData {
    ObjectAnimation: VariantWithPtr
    AttributeAnimationName: VariantWithString
    GetPtr(field: 'ObjectAnimation'): ObjectAnimation
    GetString(field: 'AttributeAnimationName'): string
  }
  interface AttributeAnimationUpdateEventData {
    Scene: VariantWithPtr
    TimeStep: VariantWithFloat
    GetFloat(field: 'TimeStep'): number
    GetPtr(field: 'Scene'): Scene
  }
  interface BeforeBeginFrameEventData {
    FrameNumber: VariantWithInt
    TimeStep: VariantWithFloat
    GetFloat(field: 'TimeStep'): number
    GetInt(field: 'FrameNumber'): number
  }
  interface BeforeRestartGameEventData {}
  interface BeginAllViewRenderEventData {}
  interface BeginFrameEventData {
    FrameNumber: VariantWithInt
    TimeStep: VariantWithFloat
    GetFloat(field: 'TimeStep'): number
    GetInt(field: 'FrameNumber'): number
  }
  interface BeginRenderingEventData {}
  interface BeginReplayFrameEventData {
    FrameNumber: VariantWithInt
    TimeStep: VariantWithFloat
    GetFloat(field: 'TimeStep'): number
    GetInt(field: 'FrameNumber'): number
  }
  interface BeginViewRenderEventData {
    View: VariantWithPtr
    Texture: VariantWithPtr
    Surface: VariantWithPtr
    Scene: VariantWithPtr
    Camera: VariantWithPtr
    GetPtr(field: 'View'): View
    GetPtr(field: 'Texture'): Texture
    GetPtr(field: 'Surface'): RenderSurface
    GetPtr(field: 'Scene'): Scene
    GetPtr(field: 'Camera'): Camera
  }
  interface BeginViewUpdateEventData {
    View: VariantWithPtr
    Texture: VariantWithPtr
    Surface: VariantWithPtr
    Scene: VariantWithPtr
    Camera: VariantWithPtr
    GetPtr(field: 'View'): View
    GetPtr(field: 'Texture'): Texture
    GetPtr(field: 'Surface'): RenderSurface
    GetPtr(field: 'Scene'): Scene
    GetPtr(field: 'Camera'): Camera
  }
  interface BoneHierarchyCreatedEventData {
    Node: VariantWithPtr
    GetPtr(field: 'Node'): Node
  }
  interface ChangeLanguageEventData {}
  interface ClickEventData {
    Element: VariantWithPtr
    X: VariantWithInt
    Y: VariantWithInt
    Button: VariantWithInt
    Buttons: VariantWithInt
    Qualifiers: VariantWithInt
    GetInt(field: 'X'): number
    GetInt(field: 'Y'): number
    GetInt(field: 'Button'): number
    GetInt(field: 'Buttons'): number
    GetInt(field: 'Qualifiers'): number
    GetPtr(field: 'Element'): UIElement
  }
  interface ClickEndEventData {
    Element: VariantWithPtr
    BeginElement: VariantWithPtr
    X: VariantWithInt
    Y: VariantWithInt
    Button: VariantWithInt
    Buttons: VariantWithInt
    Qualifiers: VariantWithInt
    GetInt(field: 'X'): number
    GetInt(field: 'Y'): number
    GetInt(field: 'Button'): number
    GetInt(field: 'Buttons'): number
    GetInt(field: 'Qualifiers'): number
    GetPtr(field: 'Element'): UIElement
    GetPtr(field: 'BeginElement'): UIElement
  }
  interface ClientConnectedEventData {
    Connection: VariantWithPtr
    GetPtr(field: 'Connection'): Connection
  }
  interface ClientDisconnectedEventData {
    Connection: VariantWithPtr
    GetPtr(field: 'Connection'): Connection
  }
  interface ClientIdentityEventData {
    Connection: VariantWithPtr
    Allow: VariantWithBool
    GetBool(field: 'Allow'): boolean
    GetPtr(field: 'Connection'): Connection
  }
  interface ClientIdentityAcceptedEventData {
    Connection: VariantWithPtr
    GetPtr(field: 'Connection'): Connection
  }
  interface ClientSceneLoadedEventData {
    Connection: VariantWithPtr
    GetPtr(field: 'Connection'): Connection
  }
  interface ComponentAddedEventData {
    Scene: VariantWithPtr
    Node: VariantWithPtr
    Component: VariantWithPtr
    GetPtr(field: 'Scene'): Scene
    GetPtr(field: 'Node'): Node
    GetPtr(field: 'Component'): Component
  }
  interface ComponentClonedEventData {
    Scene: VariantWithPtr
    Component: VariantWithPtr
    CloneComponent: VariantWithPtr
    GetPtr(field: 'Scene'): Scene
    GetPtr(field: 'Component'): Component
    GetPtr(field: 'CloneComponent'): Component
  }
  interface ComponentEnabledChangedEventData {
    Scene: VariantWithPtr
    Node: VariantWithPtr
    Component: VariantWithPtr
    GetPtr(field: 'Scene'): Scene
    GetPtr(field: 'Node'): Node
    GetPtr(field: 'Component'): Component
  }
  interface ComponentRemovedEventData {
    Scene: VariantWithPtr
    Node: VariantWithPtr
    Component: VariantWithPtr
    GetPtr(field: 'Scene'): Scene
    GetPtr(field: 'Node'): Node
    GetPtr(field: 'Component'): Component
  }
  interface ComputeDispatchFailedEventData {
    Shader: VariantWithString
    Sequence: VariantWithInt
    Error: VariantWithString
    GetInt(field: 'Sequence'): number
    GetString(field: 'Shader'): string
    GetString(field: 'Error'): string
  }
  interface ConnectFailedEventData {}
  interface ConsoleCommandEventData {
    Command: VariantWithString
    Id: VariantWithString
    GetString(field: 'Command'): string
    GetString(field: 'Id'): string
  }
  interface CrowdAgentFailureEventData {
    Node: VariantWithPtr
    CrowdAgent: VariantWithPtr
    Position: VariantWithVector3
    Velocity: VariantWithVector3
    CrowdAgentState: VariantWithInt
    CrowdTargetState: VariantWithInt
    GetInt(field: 'CrowdAgentState'): number
    GetInt(field: 'CrowdTargetState'): number
    GetPtr(field: 'Node'): Node
    GetPtr(field: 'CrowdAgent'): CrowdAgent
    GetVector3(field: 'Position'): Vector3
    GetVector3(field: 'Velocity'): Vector3
  }
  interface CrowdAgentFormationEventData {
    Node: VariantWithPtr
    CrowdAgent: VariantWithPtr
    Index: VariantWithInt
    Size: VariantWithInt
    Position: VariantWithVector3
    GetInt(field: 'Index'): number
    GetInt(field: 'Size'): number
    GetPtr(field: 'Node'): Node
    GetPtr(field: 'CrowdAgent'): CrowdAgent
    GetVector3(field: 'Position'): Vector3
  }
  interface CrowdAgentNodeFailureEventData {
    Node: VariantWithPtr
    CrowdAgent: VariantWithPtr
    Position: VariantWithVector3
    Velocity: VariantWithVector3
    CrowdAgentState: VariantWithInt
    CrowdTargetState: VariantWithInt
    GetInt(field: 'CrowdAgentState'): number
    GetInt(field: 'CrowdTargetState'): number
    GetPtr(field: 'Node'): Node
    GetPtr(field: 'CrowdAgent'): CrowdAgent
    GetVector3(field: 'Position'): Vector3
    GetVector3(field: 'Velocity'): Vector3
  }
  interface CrowdAgentNodeFormationEventData {
    Node: VariantWithPtr
    CrowdAgent: VariantWithPtr
    Index: VariantWithInt
    Size: VariantWithInt
    Position: VariantWithVector3
    GetInt(field: 'Index'): number
    GetInt(field: 'Size'): number
    GetPtr(field: 'Node'): Node
    GetPtr(field: 'CrowdAgent'): CrowdAgent
    GetVector3(field: 'Position'): Vector3
  }
  interface CrowdAgentNodeRepositionEventData {
    Node: VariantWithPtr
    CrowdAgent: VariantWithPtr
    Position: VariantWithVector3
    Velocity: VariantWithVector3
    Arrived: VariantWithBool
    TimeStep: VariantWithFloat
    GetBool(field: 'Arrived'): boolean
    GetFloat(field: 'TimeStep'): number
    GetPtr(field: 'Node'): Node
    GetPtr(field: 'CrowdAgent'): CrowdAgent
    GetVector3(field: 'Position'): Vector3
    GetVector3(field: 'Velocity'): Vector3
  }
  interface CrowdAgentNodeStateChangedEventData {
    Node: VariantWithPtr
    CrowdAgent: VariantWithPtr
    Position: VariantWithVector3
    Velocity: VariantWithVector3
    CrowdAgentState: VariantWithInt
    CrowdTargetState: VariantWithInt
    GetInt(field: 'CrowdAgentState'): number
    GetInt(field: 'CrowdTargetState'): number
    GetPtr(field: 'Node'): Node
    GetPtr(field: 'CrowdAgent'): CrowdAgent
    GetVector3(field: 'Position'): Vector3
    GetVector3(field: 'Velocity'): Vector3
  }
  interface CrowdAgentRepositionEventData {
    Node: VariantWithPtr
    CrowdAgent: VariantWithPtr
    Position: VariantWithVector3
    Velocity: VariantWithVector3
    Arrived: VariantWithBool
    TimeStep: VariantWithFloat
    GetBool(field: 'Arrived'): boolean
    GetFloat(field: 'TimeStep'): number
    GetPtr(field: 'Node'): Node
    GetPtr(field: 'CrowdAgent'): CrowdAgent
    GetVector3(field: 'Position'): Vector3
    GetVector3(field: 'Velocity'): Vector3
  }
  interface CrowdAgentStateChangedEventData {
    Node: VariantWithPtr
    CrowdAgent: VariantWithPtr
    Position: VariantWithVector3
    Velocity: VariantWithVector3
    CrowdAgentState: VariantWithInt
    CrowdTargetState: VariantWithInt
    GetInt(field: 'CrowdAgentState'): number
    GetInt(field: 'CrowdTargetState'): number
    GetPtr(field: 'Node'): Node
    GetPtr(field: 'CrowdAgent'): CrowdAgent
    GetVector3(field: 'Position'): Vector3
    GetVector3(field: 'Velocity'): Vector3
  }
  interface CustomValueEventData {}
  interface DbCursorEventData {
    DbConnection: VariantWithPtr
    SQL: VariantWithString
    NumCols: VariantWithInt
    ColValues: VariantWithVariantVector
    ColHeaders: VariantWithStringVector
    Filter: VariantWithBool
    Abort: VariantWithBool
    GetBool(field: 'Filter'): boolean
    GetBool(field: 'Abort'): boolean
    GetInt(field: 'NumCols'): number
    GetPtr(field: 'DbConnection'): DbConnection
    GetString(field: 'SQL'): string
    GetStringVector(field: 'ColHeaders'): ReadonlyArray<string>
    GetVariantVector(field: 'ColValues'): ReadonlyArray<Variant>
  }
  interface DefocusedEventData {
    Element: VariantWithPtr
    GetPtr(field: 'Element'): UIElement
  }
  interface DeviceLostEventData {}
  interface DeviceResetEventData {}
  interface DiskQuotaExceededEventData {
    Path: VariantWithString
    GetString(field: 'Path'): string
  }
  interface DoubleClickEventData {
    Element: VariantWithPtr
    X: VariantWithInt
    Y: VariantWithInt
    XBegin: VariantWithInt
    YBegin: VariantWithInt
    Button: VariantWithInt
    Buttons: VariantWithInt
    Qualifiers: VariantWithInt
    GetInt(field: 'X'): number
    GetInt(field: 'Y'): number
    GetInt(field: 'XBegin'): number
    GetInt(field: 'YBegin'): number
    GetInt(field: 'Button'): number
    GetInt(field: 'Buttons'): number
    GetInt(field: 'Qualifiers'): number
    GetPtr(field: 'Element'): UIElement
  }
  interface DragBeginEventData {
    Element: VariantWithPtr
    X: VariantWithInt
    Y: VariantWithInt
    ElementX: VariantWithInt
    ElementY: VariantWithInt
    Buttons: VariantWithInt
    NumButtons: VariantWithInt
    GetInt(field: 'X'): number
    GetInt(field: 'Y'): number
    GetInt(field: 'ElementX'): number
    GetInt(field: 'ElementY'): number
    GetInt(field: 'Buttons'): number
    GetInt(field: 'NumButtons'): number
    GetPtr(field: 'Element'): UIElement
  }
  interface DragCancelEventData {
    Element: VariantWithPtr
    X: VariantWithInt
    Y: VariantWithInt
    ElementX: VariantWithInt
    ElementY: VariantWithInt
    Buttons: VariantWithInt
    NumButtons: VariantWithInt
    GetInt(field: 'X'): number
    GetInt(field: 'Y'): number
    GetInt(field: 'ElementX'): number
    GetInt(field: 'ElementY'): number
    GetInt(field: 'Buttons'): number
    GetInt(field: 'NumButtons'): number
    GetPtr(field: 'Element'): UIElement
  }
  interface DragDropFinishEventData {
    Source: VariantWithPtr
    Target: VariantWithPtr
    Accept: VariantWithBool
    GetBool(field: 'Accept'): boolean
    GetPtr(field: 'Source'): UIElement
    GetPtr(field: 'Target'): UIElement
  }
  interface DragDropTestEventData {
    Source: VariantWithPtr
    Target: VariantWithPtr
    Accept: VariantWithBool
    GetBool(field: 'Accept'): boolean
    GetPtr(field: 'Source'): UIElement
    GetPtr(field: 'Target'): UIElement
  }
  interface DragEndEventData {
    Element: VariantWithPtr
    X: VariantWithInt
    Y: VariantWithInt
    ElementX: VariantWithInt
    ElementY: VariantWithInt
    Buttons: VariantWithInt
    NumButtons: VariantWithInt
    GetInt(field: 'X'): number
    GetInt(field: 'Y'): number
    GetInt(field: 'ElementX'): number
    GetInt(field: 'ElementY'): number
    GetInt(field: 'Buttons'): number
    GetInt(field: 'NumButtons'): number
    GetPtr(field: 'Element'): UIElement
  }
  interface DragMoveEventData {
    Element: VariantWithPtr
    X: VariantWithInt
    Y: VariantWithInt
    DX: VariantWithInt
    DY: VariantWithInt
    ElementX: VariantWithInt
    ElementY: VariantWithInt
    Buttons: VariantWithInt
    NumButtons: VariantWithInt
    GetInt(field: 'X'): number
    GetInt(field: 'Y'): number
    GetInt(field: 'DX'): number
    GetInt(field: 'DY'): number
    GetInt(field: 'ElementX'): number
    GetInt(field: 'ElementY'): number
    GetInt(field: 'Buttons'): number
    GetInt(field: 'NumButtons'): number
    GetPtr(field: 'Element'): UIElement
  }
  interface DrawableBatchesChangedEventData {
    Drawable: VariantWithPtr
    GetPtr(field: 'Drawable'): Drawable
  }
  interface DropFileEventData {
    FileName: VariantWithString
    GetString(field: 'FileName'): string
  }
  interface DumpTestEventData {}
  interface ElementAddedEventData {
    Root: VariantWithPtr
    Parent: VariantWithPtr
    Element: VariantWithPtr
    GetPtr(field: 'Root'): UIElement
    GetPtr(field: 'Parent'): UIElement
    GetPtr(field: 'Element'): UIElement
  }
  interface ElementRemovedEventData {
    Root: VariantWithPtr
    Parent: VariantWithPtr
    Element: VariantWithPtr
    GetPtr(field: 'Root'): UIElement
    GetPtr(field: 'Parent'): UIElement
    GetPtr(field: 'Element'): UIElement
  }
  interface EndAllViewsRenderEventData {}
  interface EndFrameEventData {}
  interface EndRenderingEventData {}
  interface EndViewRenderEventData {
    View: VariantWithPtr
    Texture: VariantWithPtr
    Surface: VariantWithPtr
    Scene: VariantWithPtr
    Camera: VariantWithPtr
    GetPtr(field: 'View'): View
    GetPtr(field: 'Texture'): Texture
    GetPtr(field: 'Surface'): RenderSurface
    GetPtr(field: 'Scene'): Scene
    GetPtr(field: 'Camera'): Camera
  }
  interface EndViewUpdateEventData {
    View: VariantWithPtr
    Texture: VariantWithPtr
    Surface: VariantWithPtr
    Scene: VariantWithPtr
    Camera: VariantWithPtr
    GetPtr(field: 'View'): View
    GetPtr(field: 'Texture'): Texture
    GetPtr(field: 'Surface'): RenderSurface
    GetPtr(field: 'Scene'): Scene
    GetPtr(field: 'Camera'): Camera
  }
  interface ExitRequestedEventData {}
  interface FileChangedEventData {
    FileName: VariantWithString
    ResourceName: VariantWithString
    GetString(field: 'FileName'): string
    GetString(field: 'ResourceName'): string
  }
  interface FileSelectedEventData {
    FileName: VariantWithString
    Filter: VariantWithString
    OK: VariantWithBool
    GetBool(field: 'OK'): boolean
    GetString(field: 'FileName'): string
    GetString(field: 'Filter'): string
  }
  interface FinishResourcesEventData {}
  interface FocusChangedEventData {
    Element: VariantWithPtr
    ClickedElement: VariantWithPtr
    GetPtr(field: 'Element'): UIElement
    GetPtr(field: 'ClickedElement'): UIElement
  }
  interface FocusedEventData {
    Element: VariantWithPtr
    ByKey: VariantWithBool
    GetBool(field: 'ByKey'): boolean
    GetPtr(field: 'Element'): UIElement
  }
  interface FrameIdleEventData {
    Budget: VariantWithInt64
    GetInt64(field: 'Budget'): number
  }
  interface GPUHandleChangedEventData {}
  interface GameSessionStartedEventData {
    IsReconnect: VariantWithBool
    SessionId: VariantWithString
    GetBool(field: 'IsReconnect'): boolean
    GetString(field: 'SessionId'): string
  }
  interface GestureInputEventData {
    GestureID: VariantWithInt
    CenterX: VariantWithInt
    CenterY: VariantWithInt
    NumFingers: VariantWithInt
    Error: VariantWithFloat
    GetFloat(field: 'Error'): number
    GetInt(field: 'GestureID'): number
    GetInt(field: 'CenterX'): number
    GetInt(field: 'CenterY'): number
    GetInt(field: 'NumFingers'): number
  }
  interface GestureRecordedEventData {
    GestureID: VariantWithInt
    GetInt(field: 'GestureID'): number
  }
  interface HoverBeginEventData {
    Element: VariantWithPtr
    X: VariantWithInt
    Y: VariantWithInt
    ElementX: VariantWithInt
    ElementY: VariantWithInt
    GetInt(field: 'X'): number
    GetInt(field: 'Y'): number
    GetInt(field: 'ElementX'): number
    GetInt(field: 'ElementY'): number
    GetPtr(field: 'Element'): UIElement
  }
  interface HoverEndEventData {
    Element: VariantWithPtr
    GetPtr(field: 'Element'): UIElement
  }
  interface IKEffectorTargetChangedEventData {
    EffectorNode: VariantWithPtr
    TargetNode: VariantWithPtr
    GetPtr(field: 'EffectorNode'): Node
    GetPtr(field: 'TargetNode'): Node
  }
  interface InputBeginEventData {}
  interface InputEndEventData {}
  interface InputFocusEventData {
    Focus: VariantWithBool
    Minimized: VariantWithBool
    GetBool(field: 'Focus'): boolean
    GetBool(field: 'Minimized'): boolean
  }
  interface InputResetEventData {}
  interface InterceptNetworkUpdateEventData {
    Serializable: VariantWithPtr
    TimeStamp: VariantWithInt
    Index: VariantWithInt
    Name: VariantWithString
    Value: Variant
    GetInt(field: 'TimeStamp'): number
    GetInt(field: 'Index'): number
    GetPtr(field: 'Serializable'): Serializable
    GetString(field: 'Name'): string
  }
  interface ItemClickedEventData {
    Element: VariantWithPtr
    Item: VariantWithPtr
    Selection: VariantWithInt
    Button: VariantWithInt
    Buttons: VariantWithInt
    Qualifiers: VariantWithInt
    GetInt(field: 'Selection'): number
    GetInt(field: 'Button'): number
    GetInt(field: 'Buttons'): number
    GetInt(field: 'Qualifiers'): number
    GetPtr(field: 'Element'): UIElement
    GetPtr(field: 'Item'): UIElement
  }
  interface ItemDeselectedEventData {
    Element: VariantWithPtr
    Selection: VariantWithInt
    GetInt(field: 'Selection'): number
    GetPtr(field: 'Element'): UIElement
  }
  interface ItemDoubleClickedEventData {
    Element: VariantWithPtr
    Item: VariantWithPtr
    Selection: VariantWithInt
    Button: VariantWithInt
    Buttons: VariantWithInt
    Qualifiers: VariantWithInt
    GetInt(field: 'Selection'): number
    GetInt(field: 'Button'): number
    GetInt(field: 'Buttons'): number
    GetInt(field: 'Qualifiers'): number
    GetPtr(field: 'Element'): UIElement
    GetPtr(field: 'Item'): UIElement
  }
  interface ItemSelectedEventData {
    Element: VariantWithPtr
    Selection: VariantWithInt
    GetInt(field: 'Selection'): number
    GetPtr(field: 'Element'): UIElement
  }
  interface JoystickAxisMoveEventData {
    JoystickID: VariantWithInt
    Button: VariantWithInt
    Position: VariantWithFloat
    GetFloat(field: 'Position'): number
    GetInt(field: 'JoystickID'): number
    GetInt(field: 'Button'): number
  }
  interface JoystickButtonDownEventData {
    JoystickID: VariantWithInt
    Button: VariantWithInt
    GetInt(field: 'JoystickID'): number
    GetInt(field: 'Button'): number
  }
  interface JoystickButtonUpEventData {
    JoystickID: VariantWithInt
    Button: VariantWithInt
    GetInt(field: 'JoystickID'): number
    GetInt(field: 'Button'): number
  }
  interface JoystickConnectedEventData {
    JoystickID: VariantWithInt
    GetInt(field: 'JoystickID'): number
  }
  interface JoystickDisconnectedEventData {
    JoystickID: VariantWithInt
    GetInt(field: 'JoystickID'): number
  }
  interface JoystickHatMoveEventData {
    JoystickID: VariantWithInt
    Button: VariantWithInt
    Position: VariantWithInt
    GetInt(field: 'JoystickID'): number
    GetInt(field: 'Button'): number
    GetInt(field: 'Position'): number
  }
  interface KeyDownEventData {
    Key: VariantWithInt
    Scancode: VariantWithInt
    Buttons: VariantWithInt
    Qualifiers: VariantWithInt
    Repeat: VariantWithBool
    GetBool(field: 'Repeat'): boolean
    GetInt(field: 'Key'): number
    GetInt(field: 'Scancode'): number
    GetInt(field: 'Buttons'): number
    GetInt(field: 'Qualifiers'): number
  }
  interface KeyUpEventData {
    Key: VariantWithInt
    Scancode: VariantWithInt
    Buttons: VariantWithInt
    Qualifiers: VariantWithInt
    GetInt(field: 'Key'): number
    GetInt(field: 'Scancode'): number
    GetInt(field: 'Buttons'): number
    GetInt(field: 'Qualifiers'): number
  }
  interface LayoutUpdatedEventData {
    Element: VariantWithPtr
    GetPtr(field: 'Element'): UIElement
  }
  interface LoadFailedEventData {
    ResourceName: VariantWithString
    GetString(field: 'ResourceName'): string
  }
  interface LogMessageEventData {
    Message: VariantWithString
    Level: VariantWithInt
    CustomLog: VariantWithString
    GetInt(field: 'Level'): number
    GetString(field: 'Message'): string
    GetString(field: 'CustomLog'): string
  }
  interface MenuSelectedEventData {
    Element: VariantWithPtr
    GetPtr(field: 'Element'): UIElement
  }
  interface MergeLightEventData {}
  interface MessageACKEventData {
    OK: VariantWithBool
    GetBool(field: 'OK'): boolean
  }
  interface ModalChangedEventData {
    Element: VariantWithPtr
    Modal: VariantWithBool
    GetBool(field: 'Modal'): boolean
    GetPtr(field: 'Element'): UIElement
  }
  interface MouseButtonDownEventData {
    X: VariantWithInt
    Y: VariantWithInt
    Button: VariantWithInt
    Buttons: VariantWithInt
    Qualifiers: VariantWithInt
    GetInt(field: 'X'): number
    GetInt(field: 'Y'): number
    GetInt(field: 'Button'): number
    GetInt(field: 'Buttons'): number
    GetInt(field: 'Qualifiers'): number
  }
  interface MouseButtonUpEventData {
    X: VariantWithInt
    Y: VariantWithInt
    Button: VariantWithInt
    Buttons: VariantWithInt
    Qualifiers: VariantWithInt
    GetInt(field: 'X'): number
    GetInt(field: 'Y'): number
    GetInt(field: 'Button'): number
    GetInt(field: 'Buttons'): number
    GetInt(field: 'Qualifiers'): number
  }
  interface MouseModeChangedEventData {
    Mode: VariantWithInt
    MouseLocked: VariantWithBool
    GetBool(field: 'MouseLocked'): boolean
    GetInt(field: 'Mode'): number
  }
  interface MouseMoveEventData {
    X: VariantWithInt
    Y: VariantWithInt
    DX: VariantWithInt
    DY: VariantWithInt
    Buttons: VariantWithInt
    Qualifiers: VariantWithInt
    GetInt(field: 'X'): number
    GetInt(field: 'Y'): number
    GetInt(field: 'DX'): number
    GetInt(field: 'DY'): number
    GetInt(field: 'Buttons'): number
    GetInt(field: 'Qualifiers'): number
  }
  interface MouseVisibleChangedEventData {
    Visible: VariantWithBool
    GetBool(field: 'Visible'): boolean
  }
  interface MouseWheelEventData {
    Wheel: VariantWithInt
    Buttons: VariantWithInt
    Qualifiers: VariantWithInt
    GetInt(field: 'Wheel'): number
    GetInt(field: 'Buttons'): number
    GetInt(field: 'Qualifiers'): number
  }
  interface MultiGestureEventData {
    CenterX: VariantWithInt
    CenterY: VariantWithInt
    NumFingers: VariantWithInt
    DTheta: VariantWithFloat
    DDist: VariantWithFloat
    GetFloat(field: 'DTheta'): number
    GetFloat(field: 'DDist'): number
    GetInt(field: 'CenterX'): number
    GetInt(field: 'CenterY'): number
    GetInt(field: 'NumFingers'): number
  }
  interface NameChangedEventData {
    Element: VariantWithPtr
    GetPtr(field: 'Element'): UIElement
  }
  interface NanoVGRenderEventData {}
  interface NavigationAllTilesRemovedEventData {
    Node: VariantWithPtr
    Mesh: VariantWithPtr
    GetPtr(field: 'Node'): Node
    GetPtr(field: 'Mesh'): NavigationMesh
  }
  interface NavigationAreaRebuiltEventData {
    Node: VariantWithPtr
    Mesh: VariantWithPtr
    BoundsMin: VariantWithVector3
    BoundsMax: VariantWithVector3
    GetPtr(field: 'Node'): Node
    GetPtr(field: 'Mesh'): NavigationMesh
    GetVector3(field: 'BoundsMin'): Vector3
    GetVector3(field: 'BoundsMax'): Vector3
  }
  interface NavigationMeshRebuiltEventData {
    Node: VariantWithPtr
    Mesh: VariantWithPtr
    GetPtr(field: 'Node'): Node
    GetPtr(field: 'Mesh'): NavigationMesh
  }
  interface NavigationObstacleAddedEventData {
    Node: VariantWithPtr
    Obstacle: VariantWithPtr
    Position: VariantWithVector3
    Radius: VariantWithFloat
    Height: VariantWithFloat
    GetFloat(field: 'Radius'): number
    GetFloat(field: 'Height'): number
    GetPtr(field: 'Node'): Node
    GetPtr(field: 'Obstacle'): Obstacle
    GetVector3(field: 'Position'): Vector3
  }
  interface NavigationObstacleRemovedEventData {
    Node: VariantWithPtr
    Obstacle: VariantWithPtr
    Position: VariantWithVector3
    Radius: VariantWithFloat
    Height: VariantWithFloat
    GetFloat(field: 'Radius'): number
    GetFloat(field: 'Height'): number
    GetPtr(field: 'Node'): Node
    GetPtr(field: 'Obstacle'): Obstacle
    GetVector3(field: 'Position'): Vector3
  }
  interface NavigationTileAddedEventData {
    Node: VariantWithPtr
    Mesh: VariantWithPtr
    Tile: VariantWithIntVector2
    GetIntVector2(field: 'Tile'): IntVector2
    GetPtr(field: 'Node'): Node
    GetPtr(field: 'Mesh'): NavigationMesh
  }
  interface NavigationTileRemovedEventData {
    Node: VariantWithPtr
    Mesh: VariantWithPtr
    Tile: VariantWithIntVector2
    GetIntVector2(field: 'Tile'): IntVector2
    GetPtr(field: 'Node'): Node
    GetPtr(field: 'Mesh'): NavigationMesh
  }
  interface NetworkBannedEventData {}
  interface NetworkHostDiscoveredEventData {
    Address: VariantWithString
    Port: VariantWithInt
    Beacon: VariantWithVariantMap
    GetInt(field: 'Port'): number
    GetString(field: 'Address'): string
    GetVariantMap(field: 'Beacon'): VariantMap | undefined
  }
  interface NetworkInvalidPasswordEventData {}
  interface NetworkMessageEventData {
    Connection: VariantWithPtr
    MessageID: VariantWithInt
    Data: VariantWithBuffer
    GetBuffer(field: 'Data'): VectorBuffer
    GetInt(field: 'MessageID'): number
    GetPtr(field: 'Connection'): Connection
  }
  interface NetworkNatMasterConnectionFailedEventData {
    Address: VariantWithString
    Port: VariantWithInt
    GetInt(field: 'Port'): number
    GetString(field: 'Address'): string
  }
  interface NetworkNatMasterConnectionSucceededEventData {
    Address: VariantWithString
    Port: VariantWithInt
    GetInt(field: 'Port'): number
    GetString(field: 'Address'): string
  }
  interface NetworkNatPunchtroughFailedEventData {
    Address: VariantWithString
    Port: VariantWithInt
    GetInt(field: 'Port'): number
    GetString(field: 'Address'): string
  }
  interface NetworkNatPunchtroughSucceededEventData {
    Address: VariantWithString
    Port: VariantWithInt
    GetInt(field: 'Port'): number
    GetString(field: 'Address'): string
  }
  interface NetworkReconnectedEventData {}
  interface NetworkReconnectingEventData {}
  interface NetworkSceneLoadFailedEventData {
    Connection: VariantWithPtr
    GetPtr(field: 'Connection'): Connection
  }
  interface NetworkUpdateEventData {}
  interface NetworkUpdateSentEventData {}
  interface NodeAddedEventData {
    Scene: VariantWithPtr
    Parent: VariantWithPtr
    Node: VariantWithPtr
    GetPtr(field: 'Scene'): Scene
    GetPtr(field: 'Parent'): Node
    GetPtr(field: 'Node'): Node
  }
  interface NodeBeginContact2DEventData {
    Body: VariantWithPtr
    OtherNode: VariantWithPtr
    OtherBody: VariantWithPtr
    Contacts: VariantWithBuffer
    Shape: VariantWithPtr
    OtherShape: VariantWithPtr
    GetBuffer(field: 'Contacts'): VectorBuffer
    GetPtr(field: 'Body'): RigidBody2D
    GetPtr(field: 'OtherNode'): Node
    GetPtr(field: 'OtherBody'): RigidBody2D
    GetPtr(field: 'Shape'): CollisionShape2D
    GetPtr(field: 'OtherShape'): CollisionShape2D
  }
  interface NodeClonedEventData {
    Scene: VariantWithPtr
    Node: VariantWithPtr
    CloneNode: VariantWithPtr
    GetPtr(field: 'Scene'): Scene
    GetPtr(field: 'Node'): Node
    GetPtr(field: 'CloneNode'): Node
  }
  interface NodeCollisionEventData {
    Node: VariantWithPtr
    Body: VariantWithPtr
    OtherNode: VariantWithPtr
    OtherBody: VariantWithPtr
    Trigger: VariantWithBool
    Contacts: VariantWithBuffer
    GetBool(field: 'Trigger'): boolean
    GetBuffer(field: 'Contacts'): VectorBuffer
    GetPtr(field: 'Node'): Node
    GetPtr(field: 'Body'): RigidBody
    GetPtr(field: 'OtherNode'): Node
    GetPtr(field: 'OtherBody'): RigidBody
  }
  interface NodeCollisionEndEventData {
    Node: VariantWithPtr
    Body: VariantWithPtr
    OtherNode: VariantWithPtr
    OtherBody: VariantWithPtr
    Trigger: VariantWithBool
    GetBool(field: 'Trigger'): boolean
    GetPtr(field: 'Node'): Node
    GetPtr(field: 'Body'): RigidBody
    GetPtr(field: 'OtherNode'): Node
    GetPtr(field: 'OtherBody'): RigidBody
  }
  interface NodeCollisionStartEventData {
    Node: VariantWithPtr
    Body: VariantWithPtr
    OtherNode: VariantWithPtr
    OtherBody: VariantWithPtr
    Trigger: VariantWithBool
    Contacts: VariantWithBuffer
    GetBool(field: 'Trigger'): boolean
    GetBuffer(field: 'Contacts'): VectorBuffer
    GetPtr(field: 'Node'): Node
    GetPtr(field: 'Body'): RigidBody
    GetPtr(field: 'OtherNode'): Node
    GetPtr(field: 'OtherBody'): RigidBody
  }
  interface NodeEnabledChangedEventData {
    Scene: VariantWithPtr
    Node: VariantWithPtr
    GetPtr(field: 'Scene'): Scene
    GetPtr(field: 'Node'): Node
  }
  interface NodeEndContact2DEventData {
    Body: VariantWithPtr
    OtherNode: VariantWithPtr
    OtherBody: VariantWithPtr
    Contacts: VariantWithBuffer
    Shape: VariantWithPtr
    OtherShape: VariantWithPtr
    GetBuffer(field: 'Contacts'): VectorBuffer
    GetPtr(field: 'Body'): RigidBody2D
    GetPtr(field: 'OtherNode'): Node
    GetPtr(field: 'OtherBody'): RigidBody2D
    GetPtr(field: 'Shape'): CollisionShape2D
    GetPtr(field: 'OtherShape'): CollisionShape2D
  }
  interface NodeNameChangedEventData {
    Scene: VariantWithPtr
    Node: VariantWithPtr
    GetPtr(field: 'Scene'): Scene
    GetPtr(field: 'Node'): Node
  }
  interface NodeRemovedEventData {
    Scene: VariantWithPtr
    Parent: VariantWithPtr
    Node: VariantWithPtr
    GetPtr(field: 'Scene'): Scene
    GetPtr(field: 'Parent'): Node
    GetPtr(field: 'Node'): Node
  }
  interface NodeTagAddedEventData {
    Scene: VariantWithPtr
    Node: VariantWithPtr
    Tag: VariantWithString
    GetPtr(field: 'Scene'): Scene
    GetPtr(field: 'Node'): Node
    GetString(field: 'Tag'): string
  }
  interface NodeTagRemovedEventData {
    Scene: VariantWithPtr
    Node: VariantWithPtr
    Tag: VariantWithString
    GetPtr(field: 'Scene'): Scene
    GetPtr(field: 'Node'): Node
    GetString(field: 'Tag'): string
  }
  interface NodeUpdateContact2DEventData {
    Body: VariantWithPtr
    OtherNode: VariantWithPtr
    OtherBody: VariantWithPtr
    Contacts: VariantWithBuffer
    Shape: VariantWithPtr
    OtherShape: VariantWithPtr
    Enabled: VariantWithBool
    GetBool(field: 'Enabled'): boolean
    GetBuffer(field: 'Contacts'): VectorBuffer
    GetPtr(field: 'Body'): RigidBody2D
    GetPtr(field: 'OtherNode'): Node
    GetPtr(field: 'OtherBody'): RigidBody2D
    GetPtr(field: 'Shape'): CollisionShape2D
    GetPtr(field: 'OtherShape'): CollisionShape2D
  }
  interface OrientationChangedEventData {
    Orientation: VariantWithInt
    GetInt(field: 'Orientation'): number
  }
  interface ParticleEffectFinishedEventData {
    Node: VariantWithPtr
    Effect: VariantWithPtr
    GetPtr(field: 'Node'): Node
    GetPtr(field: 'Effect'): ParticleEffect
  }
  interface ParticlesDurationEventData {
    Node: VariantWithPtr
    Effect: VariantWithPtr
    GetPtr(field: 'Node'): Node
    GetPtr(field: 'Effect'): ParticleEffect2D
  }
  interface ParticlesEndEventData {
    Node: VariantWithPtr
    Effect: VariantWithPtr
    GetPtr(field: 'Node'): Node
    GetPtr(field: 'Effect'): ParticleEffect2D
  }
  interface PhysicsBeginContact2DEventData {
    World: VariantWithPtr
    BodyA: VariantWithPtr
    BodyB: VariantWithPtr
    NodeA: VariantWithPtr
    NodeB: VariantWithPtr
    Contacts: VariantWithBuffer
    ShapeA: VariantWithPtr
    ShapeB: VariantWithPtr
    GetBuffer(field: 'Contacts'): VectorBuffer
    GetPtr(field: 'World'): PhysicsWorld2D
    GetPtr(field: 'BodyA'): RigidBody2D
    GetPtr(field: 'BodyB'): RigidBody2D
    GetPtr(field: 'NodeA'): Node
    GetPtr(field: 'NodeB'): Node
    GetPtr(field: 'ShapeA'): CollisionShape2D
    GetPtr(field: 'ShapeB'): CollisionShape2D
  }
  interface PhysicsCollisionEventData {
    World: VariantWithPtr
    NodeA: VariantWithPtr
    NodeB: VariantWithPtr
    BodyA: VariantWithPtr
    BodyB: VariantWithPtr
    Trigger: VariantWithBool
    Contacts: VariantWithBuffer
    GetBool(field: 'Trigger'): boolean
    GetBuffer(field: 'Contacts'): VectorBuffer
    GetPtr(field: 'World'): PhysicsWorld
    GetPtr(field: 'NodeA'): Node
    GetPtr(field: 'NodeB'): Node
    GetPtr(field: 'BodyA'): RigidBody
    GetPtr(field: 'BodyB'): RigidBody
  }
  interface PhysicsCollisionEndEventData {
    World: VariantWithPtr
    NodeA: VariantWithPtr
    NodeB: VariantWithPtr
    BodyA: VariantWithPtr
    BodyB: VariantWithPtr
    Trigger: VariantWithBool
    GetBool(field: 'Trigger'): boolean
    GetPtr(field: 'World'): PhysicsWorld
    GetPtr(field: 'NodeA'): Node
    GetPtr(field: 'NodeB'): Node
    GetPtr(field: 'BodyA'): RigidBody
    GetPtr(field: 'BodyB'): RigidBody
  }
  interface PhysicsCollisionStartEventData {
    World: VariantWithPtr
    NodeA: VariantWithPtr
    NodeB: VariantWithPtr
    BodyA: VariantWithPtr
    BodyB: VariantWithPtr
    Trigger: VariantWithBool
    Contacts: VariantWithBuffer
    GetBool(field: 'Trigger'): boolean
    GetBuffer(field: 'Contacts'): VectorBuffer
    GetPtr(field: 'World'): PhysicsWorld
    GetPtr(field: 'NodeA'): Node
    GetPtr(field: 'NodeB'): Node
    GetPtr(field: 'BodyA'): RigidBody
    GetPtr(field: 'BodyB'): RigidBody
  }
  interface PhysicsEndContact2DEventData {
    World: VariantWithPtr
    BodyA: VariantWithPtr
    BodyB: VariantWithPtr
    NodeA: VariantWithPtr
    NodeB: VariantWithPtr
    Contacts: VariantWithBuffer
    ShapeA: VariantWithPtr
    ShapeB: VariantWithPtr
    GetBuffer(field: 'Contacts'): VectorBuffer
    GetPtr(field: 'World'): PhysicsWorld2D
    GetPtr(field: 'BodyA'): RigidBody2D
    GetPtr(field: 'BodyB'): RigidBody2D
    GetPtr(field: 'NodeA'): Node
    GetPtr(field: 'NodeB'): Node
    GetPtr(field: 'ShapeA'): CollisionShape2D
    GetPtr(field: 'ShapeB'): CollisionShape2D
  }
  interface PhysicsMotionStatesEventData {
    World: VariantWithPtr
    TimeStep: VariantWithFloat
    FrameNumber: VariantWithInt
    GetFloat(field: 'TimeStep'): number
    GetInt(field: 'FrameNumber'): number
    GetPtr(field: 'World'): PhysicsWorld
  }
  interface PhysicsPostStepEventData {
    World: VariantWithPtr
    TimeStep: VariantWithFloat
    FrameNumber: VariantWithInt
    GetFloat(field: 'TimeStep'): number
    GetInt(field: 'FrameNumber'): number
    GetPtr(field: 'World'): PhysicsWorld
  }
  interface PhysicsPreStepEventData {
    World: VariantWithPtr
    TimeStep: VariantWithFloat
    FrameNumber: VariantWithInt
    GetFloat(field: 'TimeStep'): number
    GetInt(field: 'FrameNumber'): number
    GetPtr(field: 'World'): PhysicsWorld
  }
  interface PhysicsUpdateContact2DEventData {
    World: VariantWithPtr
    BodyA: VariantWithPtr
    BodyB: VariantWithPtr
    NodeA: VariantWithPtr
    NodeB: VariantWithPtr
    Contacts: VariantWithBuffer
    ShapeA: VariantWithPtr
    ShapeB: VariantWithPtr
    Enabled: VariantWithBool
    GetBool(field: 'Enabled'): boolean
    GetBuffer(field: 'Contacts'): VectorBuffer
    GetPtr(field: 'World'): PhysicsWorld2D
    GetPtr(field: 'BodyA'): RigidBody2D
    GetPtr(field: 'BodyB'): RigidBody2D
    GetPtr(field: 'NodeA'): Node
    GetPtr(field: 'NodeB'): Node
    GetPtr(field: 'ShapeA'): CollisionShape2D
    GetPtr(field: 'ShapeB'): CollisionShape2D
  }
  interface PlayerSessionDisconnectedEventData {
    Connection: VariantWithPtr
    UserId: VariantWithInt64
    ReconnectTimeout: VariantWithFloat
    GetFloat(field: 'ReconnectTimeout'): number
    GetInt64(field: 'UserId'): number
    GetPtr(field: 'Connection'): Connection
  }
  interface PlayerSessionJoinedEventData {
    Connection: VariantWithPtr
    UserId: VariantWithInt64
    GetInt64(field: 'UserId'): number
    GetPtr(field: 'Connection'): Connection
  }
  interface PlayerSessionLeftEventData {
    UserId: VariantWithInt64
    Reason: VariantWithString
    GetInt64(field: 'UserId'): number
    GetString(field: 'Reason'): string
  }
  interface PlayerSessionReconnectedEventData {
    Connection: VariantWithPtr
    UserId: VariantWithInt64
    GetInt64(field: 'UserId'): number
    GetPtr(field: 'Connection'): Connection
  }
  interface PositionedEventData {
    Element: VariantWithPtr
    X: VariantWithInt
    Y: VariantWithInt
    GetInt(field: 'X'): number
    GetInt(field: 'Y'): number
    GetPtr(field: 'Element'): UIElement
  }
  interface PostPreRenderUIEventData {}
  interface PostRenderUIEventData {}
  interface PostRenderUpdateEventData {
    TimeStep: VariantWithFloat
    GetFloat(field: 'TimeStep'): number
  }
  interface PostUpdateEventData {
    TimeStep: VariantWithFloat
    GetFloat(field: 'TimeStep'): number
  }
  interface PreEndFrameEventData {}
  interface PreRenderUIEventData {}
  interface PreRenderUpdateEventData {}
  interface PressedEventData {
    Element: VariantWithPtr
    GetPtr(field: 'Element'): UIElement
  }
  interface ProgressBarChangedEventData {
    Element: VariantWithPtr
    Value: VariantWithFloat
    GetFloat(field: 'Value'): number
    GetPtr(field: 'Element'): UIElement
  }
  interface ReleasedEventData {
    Element: VariantWithPtr
    GetPtr(field: 'Element'): UIElement
  }
  interface ReloadFailedEventData {}
  interface ReloadFinishedEventData {}
  interface ReloadStartedEventData {}
  interface RemoteEventDataEventData {
    Connection: VariantWithPtr
    GetPtr(field: 'Connection'): Connection
  }
  interface RenderPathEventEventData {
    Name: VariantWithString
    Scene: VariantWithPtr
    RenderTarget: VariantWithPtr
    GetPtr(field: 'Scene'): Scene
    GetPtr(field: 'RenderTarget'): Texture2D
    GetString(field: 'Name'): string
  }
  interface RenderQualityApplyEventData {}
  interface RenderSurfaceUpdateEventData {}
  interface RenderUpdateEventData {
    TimeStep: VariantWithFloat
    GetFloat(field: 'TimeStep'): number
  }
  interface ResizedEventData {
    Element: VariantWithPtr
    Width: VariantWithInt
    Height: VariantWithInt
    DX: VariantWithInt
    DY: VariantWithInt
    GetInt(field: 'Width'): number
    GetInt(field: 'Height'): number
    GetInt(field: 'DX'): number
    GetInt(field: 'DY'): number
    GetPtr(field: 'Element'): UIElement
  }
  interface ResourceBackgroundLoadedEventData {
    ResourceName: VariantWithString
    Success: VariantWithBool
    Resource: VariantWithPtr
    GetBool(field: 'Success'): boolean
    GetPtr(field: 'Resource'): Resource
    GetString(field: 'ResourceName'): string
  }
  interface ResourceNotFoundEventData {
    ResourceName: VariantWithString
    GetString(field: 'ResourceName'): string
  }
  interface RuntimeDebuggerSelectionChangedEventData {
    Node: VariantWithPtr
    Component: VariantWithPtr
    GetPtr(field: 'Node'): Node
    GetPtr(field: 'Component'): Component
  }
  interface SDLRawInputEventData {
    SDLEvent: VariantWithPtr
    Consumed: VariantWithBool
    GetBool(field: 'Consumed'): boolean
    GetPtr(field: 'SDLEvent'): SDL_Event
  }
  interface SceneDrawableUpdateFinishedEventData {
    Scene: VariantWithPtr
    TimeStep: VariantWithFloat
    GetFloat(field: 'TimeStep'): number
    GetPtr(field: 'Scene'): Scene
  }
  interface SceneLoadFinishedEventData {
    Scene: VariantWithPtr
    GetPtr(field: 'Scene'): Scene
  }
  interface ScenePostUpdateEventData {
    Scene: VariantWithPtr
    TimeStep: VariantWithFloat
    GetFloat(field: 'TimeStep'): number
    GetPtr(field: 'Scene'): Scene
  }
  interface SceneSubsystemUpdateEventData {
    Scene: VariantWithPtr
    TimeStep: VariantWithFloat
    GetFloat(field: 'TimeStep'): number
    GetPtr(field: 'Scene'): Scene
  }
  interface SceneUpdateEventData {
    Scene: VariantWithPtr
    TimeStep: VariantWithFloat
    GetFloat(field: 'TimeStep'): number
    GetPtr(field: 'Scene'): Scene
  }
  interface ScreenModeEventData {
    Width: VariantWithInt
    Height: VariantWithInt
    Fullscreen: VariantWithBool
    Borderless: VariantWithBool
    Resizable: VariantWithBool
    HighDPI: VariantWithBool
    Monitor: VariantWithInt
    RefreshRate: VariantWithInt
    GetBool(field: 'Fullscreen'): boolean
    GetBool(field: 'Borderless'): boolean
    GetBool(field: 'Resizable'): boolean
    GetBool(field: 'HighDPI'): boolean
    GetInt(field: 'Width'): number
    GetInt(field: 'Height'): number
    GetInt(field: 'Monitor'): number
    GetInt(field: 'RefreshRate'): number
  }
  interface ScrollBarChangedEventData {
    Element: VariantWithPtr
    Value: VariantWithFloat
    GetFloat(field: 'Value'): number
    GetPtr(field: 'Element'): UIElement
  }
  interface SelectionChangedEventData {
    Element: VariantWithPtr
    GetPtr(field: 'Element'): UIElement
  }
  interface ServerConnectedEventData {}
  interface ServerDisconnectedEventData {}
  interface ShaderCompileEventData {
    Name: VariantWithString
    ShortName: VariantWithString
    Status: VariantWithInt
    GetInt(field: 'Status'): number
    GetString(field: 'Name'): string
    GetString(field: 'ShortName'): string
  }
  interface ShaderUncompressEventData {
    Name: VariantWithString
    GetString(field: 'Name'): string
  }
  interface SliderChangedEventData {
    Element: VariantWithPtr
    Value: VariantWithFloat
    GetFloat(field: 'Value'): number
    GetPtr(field: 'Element'): UIElement
  }
  interface SliderPagedEventData {
    Element: VariantWithPtr
    Offset: VariantWithInt
    Pressed: VariantWithBool
    GetBool(field: 'Pressed'): boolean
    GetInt(field: 'Offset'): number
    GetPtr(field: 'Element'): UIElement
  }
  interface SoundFinishedEventData {
    Node: VariantWithPtr
    SoundSource: VariantWithPtr
    Sound: VariantWithPtr
    GetPtr(field: 'Node'): Node
    GetPtr(field: 'SoundSource'): SoundSource
    GetPtr(field: 'Sound'): Sound
  }
  interface TargetPositionChangedEventData {}
  interface TargetRotationChangedEventData {}
  interface TemporaryChangedEventData {
    Serializable: VariantWithPtr
    GetPtr(field: 'Serializable'): Serializable
  }
  interface TerrainCreatedEventData {
    Node: VariantWithPtr
    GetPtr(field: 'Node'): Node
  }
  interface TextChangedEventData {
    Element: VariantWithPtr
    Text: VariantWithString
    GetPtr(field: 'Element'): UIElement
    GetString(field: 'Text'): string
  }
  interface TextEditingEventData {
    Composition: VariantWithString
    Cursor: VariantWithInt
    SelectionLength: VariantWithInt
    GetInt(field: 'Cursor'): number
    GetInt(field: 'SelectionLength'): number
    GetString(field: 'Composition'): string
  }
  interface TextEntryEventData {
    Element: VariantWithPtr
    Text: VariantWithString
    GetPtr(field: 'Element'): UIElement
    GetString(field: 'Text'): string
  }
  interface TextFinishedEventData {
    Element: VariantWithPtr
    Text: VariantWithString
    Value: VariantWithFloat
    GetFloat(field: 'Value'): number
    GetPtr(field: 'Element'): UIElement
    GetString(field: 'Text'): string
  }
  interface TextInputEventData {
    Text: VariantWithString
    GetString(field: 'Text'): string
  }
  interface TextureFroamtWarnEventData {}
  interface ToggledEventData {
    Element: VariantWithPtr
    State: VariantWithBool
    GetBool(field: 'State'): boolean
    GetPtr(field: 'Element'): UIElement
  }
  interface TouchEventData {
    Element: VariantWithPtr
    X: VariantWithInt
    Y: VariantWithInt
    GetInt(field: 'X'): number
    GetInt(field: 'Y'): number
    GetPtr(field: 'Element'): UIElement
  }
  interface TouchBeginEventData {
    TouchID: VariantWithInt
    X: VariantWithInt
    Y: VariantWithInt
    Pressure: VariantWithFloat
    GetFloat(field: 'Pressure'): number
    GetInt(field: 'TouchID'): number
    GetInt(field: 'X'): number
    GetInt(field: 'Y'): number
  }
  interface TouchEndEventData {
    TouchID: VariantWithInt
    X: VariantWithInt
    Y: VariantWithInt
    Canceled: VariantWithBool
    GetBool(field: 'Canceled'): boolean
    GetInt(field: 'TouchID'): number
    GetInt(field: 'X'): number
    GetInt(field: 'Y'): number
  }
  interface TouchMoveEventData {
    TouchID: VariantWithInt
    X: VariantWithInt
    Y: VariantWithInt
    DX: VariantWithInt
    DY: VariantWithInt
    Pressure: VariantWithFloat
    GetFloat(field: 'Pressure'): number
    GetInt(field: 'TouchID'): number
    GetInt(field: 'X'): number
    GetInt(field: 'Y'): number
    GetInt(field: 'DX'): number
    GetInt(field: 'DY'): number
  }
  interface TransportConnectFailedEventData {
    Address: VariantWithString
    Port: VariantWithInt
    Protocol: VariantWithString
    Error: VariantWithString
    GetInt(field: 'Port'): number
    GetString(field: 'Address'): string
    GetString(field: 'Protocol'): string
    GetString(field: 'Error'): string
  }
  interface TransportConnectedEventData {
    Address: VariantWithString
    Port: VariantWithInt
    Protocol: VariantWithString
    GetInt(field: 'Port'): number
    GetString(field: 'Address'): string
    GetString(field: 'Protocol'): string
  }
  interface TransportDataEventData {
    Address: VariantWithString
    Port: VariantWithInt
    Protocol: VariantWithString
    Data: VariantWithBuffer
    GetBuffer(field: 'Data'): VectorBuffer
    GetInt(field: 'Port'): number
    GetString(field: 'Address'): string
    GetString(field: 'Protocol'): string
  }
  interface TransportDisconnectedEventData {
    Address: VariantWithString
    Port: VariantWithInt
    Protocol: VariantWithString
    Reason: VariantWithString
    GetInt(field: 'Port'): number
    GetString(field: 'Address'): string
    GetString(field: 'Protocol'): string
    GetString(field: 'Reason'): string
  }
  interface UIDropFileEventData {
    FileName: VariantWithString
    Element: VariantWithPtr
    X: VariantWithInt
    Y: VariantWithInt
    ElementX: VariantWithInt
    ElementY: VariantWithInt
    GetInt(field: 'X'): number
    GetInt(field: 'Y'): number
    GetInt(field: 'ElementX'): number
    GetInt(field: 'ElementY'): number
    GetPtr(field: 'Element'): UIElement
    GetString(field: 'FileName'): string
  }
  interface UIMouseClickEventData {
    Element: VariantWithPtr
    X: VariantWithInt
    Y: VariantWithInt
    Button: VariantWithInt
    Buttons: VariantWithInt
    Qualifiers: VariantWithInt
    GetInt(field: 'X'): number
    GetInt(field: 'Y'): number
    GetInt(field: 'Button'): number
    GetInt(field: 'Buttons'): number
    GetInt(field: 'Qualifiers'): number
    GetPtr(field: 'Element'): UIElement
  }
  interface UIMouseClickEndEventData {
    Element: VariantWithPtr
    BeginElement: VariantWithPtr
    X: VariantWithInt
    Y: VariantWithInt
    Button: VariantWithInt
    Buttons: VariantWithInt
    Qualifiers: VariantWithInt
    GetInt(field: 'X'): number
    GetInt(field: 'Y'): number
    GetInt(field: 'Button'): number
    GetInt(field: 'Buttons'): number
    GetInt(field: 'Qualifiers'): number
    GetPtr(field: 'Element'): UIElement
    GetPtr(field: 'BeginElement'): UIElement
  }
  interface UIMouseClickReplayEventData {
    Control: VariantWithString
    X: VariantWithInt
    Y: VariantWithInt
    Button: VariantWithInt
    Buttons: VariantWithInt
    Qualifiers: VariantWithInt
    GetInt(field: 'X'): number
    GetInt(field: 'Y'): number
    GetInt(field: 'Button'): number
    GetInt(field: 'Buttons'): number
    GetInt(field: 'Qualifiers'): number
    GetString(field: 'Control'): string
  }
  interface UIMouseClickReplayPlayEventData {
    Control: VariantWithString
    X: VariantWithInt
    Y: VariantWithInt
    Button: VariantWithInt
    Buttons: VariantWithInt
    Qualifiers: VariantWithInt
    GetInt(field: 'X'): number
    GetInt(field: 'Y'): number
    GetInt(field: 'Button'): number
    GetInt(field: 'Buttons'): number
    GetInt(field: 'Qualifiers'): number
    GetString(field: 'Control'): string
  }
  interface UIMouseClickedEventData {
    Element: VariantWithPtr
    BeginElement: VariantWithPtr
    X: VariantWithInt
    Y: VariantWithInt
    Button: VariantWithInt
    Buttons: VariantWithInt
    Qualifiers: VariantWithInt
    GetInt(field: 'X'): number
    GetInt(field: 'Y'): number
    GetInt(field: 'Button'): number
    GetInt(field: 'Buttons'): number
    GetInt(field: 'Qualifiers'): number
    GetPtr(field: 'Element'): UIElement
    GetPtr(field: 'BeginElement'): UIElement
  }
  interface UIMouseDoubleClickEventData {
    Element: VariantWithPtr
    X: VariantWithInt
    Y: VariantWithInt
    XBegin: VariantWithInt
    YBegin: VariantWithInt
    Button: VariantWithInt
    Buttons: VariantWithInt
    Qualifiers: VariantWithInt
    GetInt(field: 'X'): number
    GetInt(field: 'Y'): number
    GetInt(field: 'XBegin'): number
    GetInt(field: 'YBegin'): number
    GetInt(field: 'Button'): number
    GetInt(field: 'Buttons'): number
    GetInt(field: 'Qualifiers'): number
    GetPtr(field: 'Element'): UIElement
  }
  interface UIMouseEnterEventData {
    Element: VariantWithPtr
    GetPtr(field: 'Element'): UIElement
  }
  interface UIMouseLeaveEventData {
    Element: VariantWithPtr
    GetPtr(field: 'Element'): UIElement
  }
  interface UIMouseRealClickEventData {
    Element: VariantWithPtr
    X: VariantWithInt
    Y: VariantWithInt
    Button: VariantWithInt
    Buttons: VariantWithInt
    Qualifiers: VariantWithInt
    GetInt(field: 'X'): number
    GetInt(field: 'Y'): number
    GetInt(field: 'Button'): number
    GetInt(field: 'Buttons'): number
    GetInt(field: 'Qualifiers'): number
    GetPtr(field: 'Element'): UIElement
  }
  interface UnhandledKeyEventData {
    Element: VariantWithPtr
    Key: VariantWithInt
    Buttons: VariantWithInt
    Qualifiers: VariantWithInt
    GetInt(field: 'Key'): number
    GetInt(field: 'Buttons'): number
    GetInt(field: 'Qualifiers'): number
    GetPtr(field: 'Element'): UIElement
  }
  interface UnknownResourceTypeEventData {
    ResourceType: VariantWithStringHash
    GetStringHash(field: 'ResourceType'): StringHash
  }
  interface UpdateEventData {
    TimeStep: VariantWithFloat
    GetFloat(field: 'TimeStep'): number
  }
  interface UpdateSmoothingEventData {
    Constant: VariantWithFloat
    SquaredSnapThreshold: VariantWithFloat
    GetFloat(field: 'Constant'): number
    GetFloat(field: 'SquaredSnapThreshold'): number
  }
  interface UserStatEventData {
    Type: VariantWithString
    Arg: VariantWithString
    GetString(field: 'Type'): string
    GetString(field: 'Arg'): string
  }
  interface ViewBakeShadowMapEventData {}
  interface ViewBuffersReadyEventData {
    View: VariantWithPtr
    Texture: VariantWithPtr
    Surface: VariantWithPtr
    Scene: VariantWithPtr
    Camera: VariantWithPtr
    GetPtr(field: 'View'): View
    GetPtr(field: 'Texture'): Texture
    GetPtr(field: 'Surface'): RenderSurface
    GetPtr(field: 'Scene'): Scene
    GetPtr(field: 'Camera'): Camera
  }
  interface ViewChangedEventData {
    Element: VariantWithPtr
    X: VariantWithInt
    Y: VariantWithInt
    GetInt(field: 'X'): number
    GetInt(field: 'Y'): number
    GetPtr(field: 'Element'): UIElement
  }
  interface ViewGlobalShaderParametersEventData {
    View: VariantWithPtr
    Texture: VariantWithPtr
    Surface: VariantWithPtr
    Scene: VariantWithPtr
    Camera: VariantWithPtr
    GetPtr(field: 'View'): View
    GetPtr(field: 'Texture'): Texture
    GetPtr(field: 'Surface'): RenderSurface
    GetPtr(field: 'Scene'): Scene
    GetPtr(field: 'Camera'): Camera
  }
  interface VisibleChangedEventData {
    Element: VariantWithPtr
    Visible: VariantWithBool
    GetBool(field: 'Visible'): boolean
    GetPtr(field: 'Element'): UIElement
  }
  interface VoxelAssemblyMemberDetachedEventData {
    Assembly: VariantWithPtr
    Volume: VariantWithPtr
    Force: VariantWithVector3
    Torque: VariantWithVector3
    BreakFactor: VariantWithFloat
    Reason: Variant
    GetFloat(field: 'BreakFactor'): number
    GetPtr(field: 'Assembly'): VoxelAssembly
    GetPtr(field: 'Volume'): VoxelVolume
    GetVector3(field: 'Force'): Vector3
    GetVector3(field: 'Torque'): Vector3
  }
  interface VoxelAssemblyRootChangedEventData {
    Assembly: VariantWithPtr
    OldRoot: VariantWithPtr
    NewRoot: VariantWithPtr
    GetPtr(field: 'Assembly'): VoxelAssembly
    GetPtr(field: 'OldRoot'): VoxelVolume
    GetPtr(field: 'NewRoot'): VoxelVolume
  }
  interface VoxelContactEventData {
    VolumeA: VariantWithPtr
    VolumeB: VariantWithPtr
    Position: VariantWithVector3
    Velocity: VariantWithFloat
    GetFloat(field: 'Velocity'): number
    GetPtr(field: 'VolumeA'): VoxelVolume
    GetPtr(field: 'VolumeB'): VoxelVolume
    GetVector3(field: 'Position'): Vector3
  }
  interface VoxelContentReadyEventData {
    Volume: VariantWithPtr
    CollisionReady: VariantWithBool
    GetBool(field: 'CollisionReady'): boolean
    GetPtr(field: 'Volume'): VoxelVolume
  }
  interface VoxelDamagedEventData {
    Volume: VariantWithPtr
    Position: VariantWithVector3
    Radius: VariantWithFloat
    Removed: VariantWithInt
    Material: VariantWithInt
    GetFloat(field: 'Radius'): number
    GetInt(field: 'Removed'): number
    GetInt(field: 'Material'): number
    GetPtr(field: 'Volume'): VoxelVolume
    GetVector3(field: 'Position'): Vector3
  }
  interface VoxelFragmentFrozenEventData {
    Volume: VariantWithPtr
    Position: VariantWithVector3
    GetPtr(field: 'Volume'): VoxelVolume
    GetVector3(field: 'Position'): Vector3
  }
  interface VoxelInitialSyncFinishedEventData {
    World: VariantWithPtr
    GetPtr(field: 'World'): VoxelPhysicsWorld
  }
  interface VoxelSeveredEventData {
    Volume: VariantWithPtr
    Fragment: VariantWithPtr
    Voxels: VariantWithInt
    Anchored: VariantWithBool
    GetBool(field: 'Anchored'): boolean
    GetInt(field: 'Voxels'): number
    GetPtr(field: 'Volume'): VoxelVolume
    GetPtr(field: 'Fragment'): VoxelVolume
  }
  interface VoxelSyncFailedEventData {
    Reason: VariantWithString
    GetString(field: 'Reason'): string
  }
  interface WindowClosedEventData {}
  interface WindowPosEventData {
    X: VariantWithInt
    Y: VariantWithInt
    GetInt(field: 'X'): number
    GetInt(field: 'Y'): number
  }
  interface WorldPartitionReadyEventData {
    Component: VariantWithPtr
    GetPtr(field: 'Component'): WorldPartitionComponent
  }
}
