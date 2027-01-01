/** @noSelf */
declare module 'maker/internal' {
  /**
   * Union type of all known event names (262 events)
   * Can be used to constrain event name parameters for auto-completion
   */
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
  /** AnimationAllStoppingEvent event data */
  interface AnimationAllStoppingEventEventData {
    Node: VariantWithPtr
    GetPtr(field: 'Node'): AnimationState
  }
  /** AnimationControllerPostUpdate event data */
  interface AnimationControllerPostUpdateEventData {
    Node: VariantWithPtr
    TimeStep: VariantWithFloat
    GetFloat(field: 'TimeStep'): number
    GetPtr(field: 'Node'): Node
  }
  /** AnimationControllerPreUpdate event data */
  interface AnimationControllerPreUpdateEventData {
    Node: VariantWithPtr
    TimeStep: VariantWithFloat
    GetFloat(field: 'TimeStep'): number
    GetPtr(field: 'Node'): Node
  }
  /** AnimationFinished event data */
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
  /** AnimationFinishedEventEx event data */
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
  /** AnimationSuppressedEvent event data */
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
  /** AnimationTrigger event data */
  interface AnimationTriggerEventData {
    Node: VariantWithPtr
    Animation: VariantWithPtr
    Name: VariantWithString
    Time: VariantWithFloat
    /** user-defined animation trigger payload */
    Data: Variant
    GetFloat(field: 'Time'): number
    GetPtr(field: 'Node'): Node
    GetPtr(field: 'Animation'): Animation
    GetString(field: 'Name'): string
  }
  /** AnimationUpdate event data */
  interface AnimationUpdateEventData {
    Scene: VariantWithPtr
    TimeStep: VariantWithFloat
    GetFloat(field: 'TimeStep'): number
    GetPtr(field: 'Scene'): Scene
  }
  /** AppDidEnterBackground event data */
  interface AppDidEnterBackgroundEventData {}
  /** AppDidEnterForebackground event data */
  interface AppDidEnterForebackgroundEventData {}
  /** AppLowMemory event data */
  interface AppLowMemoryEventData {}
  /** AppTerminating event data */
  interface AppTerminatingEventData {}
  /** AppWillEnterBackground event data */
  interface AppWillEnterBackgroundEventData {}
  /** AppWillEnterForeground event data */
  interface AppWillEnterForegroundEventData {}
  /** AsyncExecFinished event data */
  interface AsyncExecFinishedEventData {
    RequestID: VariantWithInt
    ExitCode: VariantWithInt
    GetInt(field: 'RequestID'): number
    GetInt(field: 'ExitCode'): number
  }
  /** AsyncLoadFinished event data */
  interface AsyncLoadFinishedEventData {
    Scene: VariantWithPtr
    GetPtr(field: 'Scene'): Scene
  }
  /** AsyncLoadProgress event data */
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
  /** AttributeAnimationAdded event data */
  interface AttributeAnimationAddedEventData {
    ObjectAnimation: VariantWithPtr
    AttributeAnimationName: VariantWithString
    GetPtr(field: 'ObjectAnimation'): ObjectAnimation
    GetString(field: 'AttributeAnimationName'): string
  }
  /** AttributeAnimationRemoved event data */
  interface AttributeAnimationRemovedEventData {
    ObjectAnimation: VariantWithPtr
    AttributeAnimationName: VariantWithString
    GetPtr(field: 'ObjectAnimation'): ObjectAnimation
    GetString(field: 'AttributeAnimationName'): string
  }
  /** AttributeAnimationUpdate event data */
  interface AttributeAnimationUpdateEventData {
    Scene: VariantWithPtr
    TimeStep: VariantWithFloat
    GetFloat(field: 'TimeStep'): number
    GetPtr(field: 'Scene'): Scene
  }
  /** BeforeBeginFrame event data */
  interface BeforeBeginFrameEventData {
    FrameNumber: VariantWithInt
    TimeStep: VariantWithFloat
    GetFloat(field: 'TimeStep'): number
    GetInt(field: 'FrameNumber'): number
  }
  /** BeforeRestartGame event data */
  interface BeforeRestartGameEventData {}
  /** BeginAllViewRender event data */
  interface BeginAllViewRenderEventData {}
  /** BeginFrame event data */
  interface BeginFrameEventData {
    FrameNumber: VariantWithInt
    TimeStep: VariantWithFloat
    GetFloat(field: 'TimeStep'): number
    GetInt(field: 'FrameNumber'): number
  }
  /** BeginRendering event data */
  interface BeginRenderingEventData {}
  /** BeginReplayFrame event data */
  interface BeginReplayFrameEventData {
    FrameNumber: VariantWithInt
    TimeStep: VariantWithFloat
    GetFloat(field: 'TimeStep'): number
    GetInt(field: 'FrameNumber'): number
  }
  /** BeginViewRender event data */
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
  /** BeginViewUpdate event data */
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
  /** BoneHierarchyCreated event data */
  interface BoneHierarchyCreatedEventData {
    Node: VariantWithPtr
    GetPtr(field: 'Node'): Node
  }
  /** ChangeLanguage event data */
  interface ChangeLanguageEventData {}
  /** Click event data */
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
  /** ClickEnd event data */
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
  /** ClientConnected event data */
  interface ClientConnectedEventData {
    Connection: VariantWithPtr
    GetPtr(field: 'Connection'): Connection
  }
  /** ClientDisconnected event data */
  interface ClientDisconnectedEventData {
    Connection: VariantWithPtr
    GetPtr(field: 'Connection'): Connection
  }
  /** ClientIdentity event data */
  interface ClientIdentityEventData {
    Connection: VariantWithPtr
    Allow: VariantWithBool
    GetBool(field: 'Allow'): boolean
    GetPtr(field: 'Connection'): Connection
  }
  /** ClientIdentityAccepted event data */
  interface ClientIdentityAcceptedEventData {
    Connection: VariantWithPtr
    GetPtr(field: 'Connection'): Connection
  }
  /** ClientSceneLoaded event data */
  interface ClientSceneLoadedEventData {
    Connection: VariantWithPtr
    GetPtr(field: 'Connection'): Connection
  }
  /** ComponentAdded event data */
  interface ComponentAddedEventData {
    Scene: VariantWithPtr
    Node: VariantWithPtr
    Component: VariantWithPtr
    GetPtr(field: 'Scene'): Scene
    GetPtr(field: 'Node'): Node
    GetPtr(field: 'Component'): Component
  }
  /** ComponentCloned event data */
  interface ComponentClonedEventData {
    Scene: VariantWithPtr
    Component: VariantWithPtr
    CloneComponent: VariantWithPtr
    GetPtr(field: 'Scene'): Scene
    GetPtr(field: 'Component'): Component
    GetPtr(field: 'CloneComponent'): Component
  }
  /** ComponentEnabledChanged event data */
  interface ComponentEnabledChangedEventData {
    Scene: VariantWithPtr
    Node: VariantWithPtr
    Component: VariantWithPtr
    GetPtr(field: 'Scene'): Scene
    GetPtr(field: 'Node'): Node
    GetPtr(field: 'Component'): Component
  }
  /** ComponentRemoved event data */
  interface ComponentRemovedEventData {
    Scene: VariantWithPtr
    Node: VariantWithPtr
    Component: VariantWithPtr
    GetPtr(field: 'Scene'): Scene
    GetPtr(field: 'Node'): Node
    GetPtr(field: 'Component'): Component
  }
  /** ComputeDispatchFailed event data */
  interface ComputeDispatchFailedEventData {
    Shader: VariantWithString
    Sequence: VariantWithInt
    Error: VariantWithString
    GetInt(field: 'Sequence'): number
    GetString(field: 'Shader'): string
    GetString(field: 'Error'): string
  }
  /** ConnectFailed event data */
  interface ConnectFailedEventData {}
  /** ConsoleCommand event data */
  interface ConsoleCommandEventData {
    Command: VariantWithString
    Id: VariantWithString
    GetString(field: 'Command'): string
    GetString(field: 'Id'): string
  }
  /** CrowdAgentFailure event data */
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
  /** CrowdAgentFormation event data */
  interface CrowdAgentFormationEventData {
    Node: VariantWithPtr
    CrowdAgent: VariantWithPtr
    Index: VariantWithInt
    Size: VariantWithInt
    /** in/out */
    Position: VariantWithVector3
    GetInt(field: 'Index'): number
    GetInt(field: 'Size'): number
    GetPtr(field: 'Node'): Node
    GetPtr(field: 'CrowdAgent'): CrowdAgent
    GetVector3(field: 'Position'): Vector3
  }
  /** CrowdAgentNodeFailure event data */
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
  /** CrowdAgentNodeFormation event data */
  interface CrowdAgentNodeFormationEventData {
    Node: VariantWithPtr
    CrowdAgent: VariantWithPtr
    Index: VariantWithInt
    Size: VariantWithInt
    /** in/out */
    Position: VariantWithVector3
    GetInt(field: 'Index'): number
    GetInt(field: 'Size'): number
    GetPtr(field: 'Node'): Node
    GetPtr(field: 'CrowdAgent'): CrowdAgent
    GetVector3(field: 'Position'): Vector3
  }
  /** CrowdAgentNodeReposition event data */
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
  /** CrowdAgentNodeStateChanged event data */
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
  /** CrowdAgentReposition event data */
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
  /** CrowdAgentStateChanged event data */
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
  /** CustomValue event data */
  interface CustomValueEventData {}
  /** DbCursor event data */
  interface DbCursorEventData {
    DbConnection: VariantWithPtr
    SQL: VariantWithString
    NumCols: VariantWithInt
    ColValues: VariantWithVariantVector
    ColHeaders: VariantWithStringVector
    /** in */
    Filter: VariantWithBool
    /** in */
    Abort: VariantWithBool
    GetBool(field: 'Filter'): boolean
    GetBool(field: 'Abort'): boolean
    GetInt(field: 'NumCols'): number
    GetPtr(field: 'DbConnection'): DbConnection
    GetString(field: 'SQL'): string
    GetStringVector(field: 'ColHeaders'): ReadonlyArray<string>
    GetVariantVector(field: 'ColValues'): ReadonlyArray<Variant>
  }
  /** Defocused event data */
  interface DefocusedEventData {
    Element: VariantWithPtr
    GetPtr(field: 'Element'): UIElement
  }
  /** DeviceLost event data */
  interface DeviceLostEventData {}
  /** DeviceReset event data */
  interface DeviceResetEventData {}
  /** DiskQuotaExceeded event data */
  interface DiskQuotaExceededEventData {
    Path: VariantWithString
    GetString(field: 'Path'): string
  }
  /** DoubleClick event data */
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
  /** DragBegin event data */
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
  /** DragCancel event data */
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
  /** DragDropFinish event data */
  interface DragDropFinishEventData {
    Source: VariantWithPtr
    Target: VariantWithPtr
    Accept: VariantWithBool
    GetBool(field: 'Accept'): boolean
    GetPtr(field: 'Source'): UIElement
    GetPtr(field: 'Target'): UIElement
  }
  /** DragDropTest event data */
  interface DragDropTestEventData {
    Source: VariantWithPtr
    Target: VariantWithPtr
    Accept: VariantWithBool
    GetBool(field: 'Accept'): boolean
    GetPtr(field: 'Source'): UIElement
    GetPtr(field: 'Target'): UIElement
  }
  /** DragEnd event data */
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
  /** DragMove event data */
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
  /** DrawableBatchesChanged event data */
  interface DrawableBatchesChangedEventData {
    Drawable: VariantWithPtr
    GetPtr(field: 'Drawable'): Drawable
  }
  /** DropFile event data */
  interface DropFileEventData {
    FileName: VariantWithString
    GetString(field: 'FileName'): string
  }
  /** DumpTest event data */
  interface DumpTestEventData {}
  /** ElementAdded event data */
  interface ElementAddedEventData {
    Root: VariantWithPtr
    Parent: VariantWithPtr
    Element: VariantWithPtr
    GetPtr(field: 'Root'): UIElement
    GetPtr(field: 'Parent'): UIElement
    GetPtr(field: 'Element'): UIElement
  }
  /** ElementRemoved event data */
  interface ElementRemovedEventData {
    Root: VariantWithPtr
    Parent: VariantWithPtr
    Element: VariantWithPtr
    GetPtr(field: 'Root'): UIElement
    GetPtr(field: 'Parent'): UIElement
    GetPtr(field: 'Element'): UIElement
  }
  /** EndAllViewsRender event data */
  interface EndAllViewsRenderEventData {}
  /** EndFrame event data */
  interface EndFrameEventData {}
  /** EndRendering event data */
  interface EndRenderingEventData {}
  /** EndViewRender event data */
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
  /** EndViewUpdate event data */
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
  /** ExitRequested event data */
  interface ExitRequestedEventData {}
  /** FileChanged event data */
  interface FileChangedEventData {
    FileName: VariantWithString
    ResourceName: VariantWithString
    GetString(field: 'FileName'): string
    GetString(field: 'ResourceName'): string
  }
  /** FileSelected event data */
  interface FileSelectedEventData {
    FileName: VariantWithString
    Filter: VariantWithString
    OK: VariantWithBool
    GetBool(field: 'OK'): boolean
    GetString(field: 'FileName'): string
    GetString(field: 'Filter'): string
  }
  /** FinishResources event data */
  interface FinishResourcesEventData {}
  /** FocusChanged event data */
  interface FocusChangedEventData {
    Element: VariantWithPtr
    ClickedElement: VariantWithPtr
    GetPtr(field: 'Element'): UIElement
    GetPtr(field: 'ClickedElement'): UIElement
  }
  /** Focused event data */
  interface FocusedEventData {
    Element: VariantWithPtr
    ByKey: VariantWithBool
    GetBool(field: 'ByKey'): boolean
    GetPtr(field: 'Element'): UIElement
  }
  /** FrameIdle event data */
  interface FrameIdleEventData {
    /** microseconds left until the frame limit */
    Budget: VariantWithInt64
    GetInt64(field: 'Budget'): number
  }
  /** GPUHandleChanged event data */
  interface GPUHandleChangedEventData {}
  /** GameSessionStarted event data */
  interface GameSessionStartedEventData {
    IsReconnect: VariantWithBool
    SessionId: VariantWithString
    GetBool(field: 'IsReconnect'): boolean
    GetString(field: 'SessionId'): string
  }
  /** GestureInput event data */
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
  /** GestureRecorded event data */
  interface GestureRecordedEventData {
    GestureID: VariantWithInt
    GetInt(field: 'GestureID'): number
  }
  /** HoverBegin event data */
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
  /** HoverEnd event data */
  interface HoverEndEventData {
    Element: VariantWithPtr
    GetPtr(field: 'Element'): UIElement
  }
  /** IKEffectorTargetChanged event data */
  interface IKEffectorTargetChangedEventData {
    /** The effector node that has changed targets */
    EffectorNode: VariantWithPtr
    /** The new target node. NOTE: Can be NULL (means no target) */
    TargetNode: VariantWithPtr
    GetPtr(field: 'EffectorNode'): Node
    GetPtr(field: 'TargetNode'): Node
  }
  /** InputBegin event data */
  interface InputBeginEventData {}
  /** InputEnd event data */
  interface InputEndEventData {}
  /** InputFocus event data */
  interface InputFocusEventData {
    Focus: VariantWithBool
    Minimized: VariantWithBool
    GetBool(field: 'Focus'): boolean
    GetBool(field: 'Minimized'): boolean
  }
  /** InputReset event data */
  interface InputResetEventData {}
  /** InterceptNetworkUpdate event data */
  interface InterceptNetworkUpdateEventData {
    Serializable: VariantWithPtr
    /** 0-255 */
    TimeStamp: VariantWithInt
    Index: VariantWithInt
    Name: VariantWithString
    Value: Variant
    GetInt(field: 'TimeStamp'): number
    GetInt(field: 'Index'): number
    GetPtr(field: 'Serializable'): Serializable
    GetString(field: 'Name'): string
  }
  /** ItemClicked event data */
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
  /** ItemDeselected event data */
  interface ItemDeselectedEventData {
    Element: VariantWithPtr
    Selection: VariantWithInt
    GetInt(field: 'Selection'): number
    GetPtr(field: 'Element'): UIElement
  }
  /** ItemDoubleClicked event data */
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
  /** ItemSelected event data */
  interface ItemSelectedEventData {
    Element: VariantWithPtr
    Selection: VariantWithInt
    GetInt(field: 'Selection'): number
    GetPtr(field: 'Element'): UIElement
  }
  /** JoystickAxisMove event data */
  interface JoystickAxisMoveEventData {
    JoystickID: VariantWithInt
    Button: VariantWithInt
    Position: VariantWithFloat
    GetFloat(field: 'Position'): number
    GetInt(field: 'JoystickID'): number
    GetInt(field: 'Button'): number
  }
  /** JoystickButtonDown event data */
  interface JoystickButtonDownEventData {
    JoystickID: VariantWithInt
    Button: VariantWithInt
    GetInt(field: 'JoystickID'): number
    GetInt(field: 'Button'): number
  }
  /** JoystickButtonUp event data */
  interface JoystickButtonUpEventData {
    JoystickID: VariantWithInt
    Button: VariantWithInt
    GetInt(field: 'JoystickID'): number
    GetInt(field: 'Button'): number
  }
  /** JoystickConnected event data */
  interface JoystickConnectedEventData {
    JoystickID: VariantWithInt
    GetInt(field: 'JoystickID'): number
  }
  /** JoystickDisconnected event data */
  interface JoystickDisconnectedEventData {
    JoystickID: VariantWithInt
    GetInt(field: 'JoystickID'): number
  }
  /** JoystickHatMove event data */
  interface JoystickHatMoveEventData {
    JoystickID: VariantWithInt
    Button: VariantWithInt
    Position: VariantWithInt
    GetInt(field: 'JoystickID'): number
    GetInt(field: 'Button'): number
    GetInt(field: 'Position'): number
  }
  /** KeyDown event data */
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
  /** KeyUp event data */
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
  /** LayoutUpdated event data */
  interface LayoutUpdatedEventData {
    Element: VariantWithPtr
    GetPtr(field: 'Element'): UIElement
  }
  /** LoadFailed event data */
  interface LoadFailedEventData {
    ResourceName: VariantWithString
    GetString(field: 'ResourceName'): string
  }
  /** LogMessage event data */
  interface LogMessageEventData {
    Message: VariantWithString
    Level: VariantWithInt
    /** optional: "lua"/"game"/empty for engine */
    CustomLog: VariantWithString
    GetInt(field: 'Level'): number
    GetString(field: 'Message'): string
    GetString(field: 'CustomLog'): string
  }
  /** MenuSelected event data */
  interface MenuSelectedEventData {
    Element: VariantWithPtr
    GetPtr(field: 'Element'): UIElement
  }
  /** MergeLight event data */
  interface MergeLightEventData {}
  /** MessageACK event data */
  interface MessageACKEventData {
    OK: VariantWithBool
    GetBool(field: 'OK'): boolean
  }
  /** ModalChanged event data */
  interface ModalChangedEventData {
    Element: VariantWithPtr
    Modal: VariantWithBool
    GetBool(field: 'Modal'): boolean
    GetPtr(field: 'Element'): UIElement
  }
  /** MouseButtonDown event data */
  interface MouseButtonDownEventData {
    /** only when mouse visible */
    X: VariantWithInt
    /** only when mouse visible */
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
  /** MouseButtonUp event data */
  interface MouseButtonUpEventData {
    /** only when mouse visible */
    X: VariantWithInt
    /** only when mouse visible */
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
  /** MouseModeChanged event data */
  interface MouseModeChangedEventData {
    /** MouseMode: MM_ABSOLUTE/MM_RELATIVE/MM_WRAP/MM_FREE */
    Mode: VariantWithInt
    MouseLocked: VariantWithBool
    GetBool(field: 'MouseLocked'): boolean
    GetInt(field: 'Mode'): number
  }
  /** MouseMove event data */
  interface MouseMoveEventData {
    /** only when mouse visible */
    X: VariantWithInt
    /** only when mouse visible */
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
  /** MouseVisibleChanged event data */
  interface MouseVisibleChangedEventData {
    Visible: VariantWithBool
    GetBool(field: 'Visible'): boolean
  }
  /** MouseWheel event data */
  interface MouseWheelEventData {
    Wheel: VariantWithInt
    Buttons: VariantWithInt
    Qualifiers: VariantWithInt
    GetInt(field: 'Wheel'): number
    GetInt(field: 'Buttons'): number
    GetInt(field: 'Qualifiers'): number
  }
  /** MultiGesture event data */
  interface MultiGestureEventData {
    CenterX: VariantWithInt
    CenterY: VariantWithInt
    NumFingers: VariantWithInt
    /** degrees */
    DTheta: VariantWithFloat
    DDist: VariantWithFloat
    GetFloat(field: 'DTheta'): number
    GetFloat(field: 'DDist'): number
    GetInt(field: 'CenterX'): number
    GetInt(field: 'CenterY'): number
    GetInt(field: 'NumFingers'): number
  }
  /** NameChanged event data */
  interface NameChangedEventData {
    Element: VariantWithPtr
    GetPtr(field: 'Element'): UIElement
  }
  /** NanoVGRender event data */
  interface NanoVGRenderEventData {}
  /** NavigationAllTilesRemoved event data */
  interface NavigationAllTilesRemovedEventData {
    Node: VariantWithPtr
    Mesh: VariantWithPtr
    GetPtr(field: 'Node'): Node
    GetPtr(field: 'Mesh'): NavigationMesh
  }
  /** NavigationAreaRebuilt event data */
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
  /** NavigationMeshRebuilt event data */
  interface NavigationMeshRebuiltEventData {
    Node: VariantWithPtr
    Mesh: VariantWithPtr
    GetPtr(field: 'Node'): Node
    GetPtr(field: 'Mesh'): NavigationMesh
  }
  /** NavigationObstacleAdded event data */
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
  /** NavigationObstacleRemoved event data */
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
  /** NavigationTileAdded event data */
  interface NavigationTileAddedEventData {
    Node: VariantWithPtr
    Mesh: VariantWithPtr
    Tile: VariantWithIntVector2
    GetIntVector2(field: 'Tile'): IntVector2
    GetPtr(field: 'Node'): Node
    GetPtr(field: 'Mesh'): NavigationMesh
  }
  /** NavigationTileRemoved event data */
  interface NavigationTileRemovedEventData {
    Node: VariantWithPtr
    Mesh: VariantWithPtr
    Tile: VariantWithIntVector2
    GetIntVector2(field: 'Tile'): IntVector2
    GetPtr(field: 'Node'): Node
    GetPtr(field: 'Mesh'): NavigationMesh
  }
  /** NetworkBanned event data */
  interface NetworkBannedEventData {}
  /** NetworkHostDiscovered event data */
  interface NetworkHostDiscoveredEventData {
    Address: VariantWithString
    Port: VariantWithInt
    Beacon: VariantWithVariantMap
    GetInt(field: 'Port'): number
    GetString(field: 'Address'): string
    GetVariantMap(field: 'Beacon'): VariantMap | undefined
  }
  /** NetworkInvalidPassword event data */
  interface NetworkInvalidPasswordEventData {}
  /** NetworkMessage event data */
  interface NetworkMessageEventData {
    Connection: VariantWithPtr
    MessageID: VariantWithInt
    Data: VariantWithBuffer
    GetBuffer(field: 'Data'): VectorBuffer
    GetInt(field: 'MessageID'): number
    GetPtr(field: 'Connection'): Connection
  }
  /** NetworkNatMasterConnectionFailed event data */
  interface NetworkNatMasterConnectionFailedEventData {
    Address: VariantWithString
    Port: VariantWithInt
    GetInt(field: 'Port'): number
    GetString(field: 'Address'): string
  }
  /** NetworkNatMasterConnectionSucceeded event data */
  interface NetworkNatMasterConnectionSucceededEventData {
    Address: VariantWithString
    Port: VariantWithInt
    GetInt(field: 'Port'): number
    GetString(field: 'Address'): string
  }
  /** NetworkNatPunchtroughFailed event data */
  interface NetworkNatPunchtroughFailedEventData {
    Address: VariantWithString
    Port: VariantWithInt
    GetInt(field: 'Port'): number
    GetString(field: 'Address'): string
  }
  /** NetworkNatPunchtroughSucceeded event data */
  interface NetworkNatPunchtroughSucceededEventData {
    Address: VariantWithString
    Port: VariantWithInt
    GetInt(field: 'Port'): number
    GetString(field: 'Address'): string
  }
  /** NetworkReconnected event data */
  interface NetworkReconnectedEventData {}
  /** NetworkReconnecting event data */
  interface NetworkReconnectingEventData {}
  /** NetworkSceneLoadFailed event data */
  interface NetworkSceneLoadFailedEventData {
    Connection: VariantWithPtr
    GetPtr(field: 'Connection'): Connection
  }
  /** NetworkUpdate event data */
  interface NetworkUpdateEventData {}
  /** NetworkUpdateSent event data */
  interface NetworkUpdateSentEventData {}
  /** NodeAdded event data */
  interface NodeAddedEventData {
    Scene: VariantWithPtr
    Parent: VariantWithPtr
    Node: VariantWithPtr
    GetPtr(field: 'Scene'): Scene
    GetPtr(field: 'Parent'): Node
    GetPtr(field: 'Node'): Node
  }
  /** NodeBeginContact2D event data */
  interface NodeBeginContact2DEventData {
    Body: VariantWithPtr
    OtherNode: VariantWithPtr
    OtherBody: VariantWithPtr
    /** containing position (Vector2), normal (Vector2), negative overlap distance (float). Normal is the same for all points. */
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
  /** NodeCloned event data */
  interface NodeClonedEventData {
    Scene: VariantWithPtr
    Node: VariantWithPtr
    CloneNode: VariantWithPtr
    GetPtr(field: 'Scene'): Scene
    GetPtr(field: 'Node'): Node
    GetPtr(field: 'CloneNode'): Node
  }
  /** NodeCollision event data */
  interface NodeCollisionEventData {
    Node: VariantWithPtr
    Body: VariantWithPtr
    OtherNode: VariantWithPtr
    OtherBody: VariantWithPtr
    Trigger: VariantWithBool
    /** containing position (Vector3), normal (Vector3), distance (float), impulse (float) for each contact */
    Contacts: VariantWithBuffer
    GetBool(field: 'Trigger'): boolean
    GetBuffer(field: 'Contacts'): VectorBuffer
    GetPtr(field: 'Node'): Node
    GetPtr(field: 'Body'): RigidBody
    GetPtr(field: 'OtherNode'): Node
    GetPtr(field: 'OtherBody'): RigidBody
  }
  /** NodeCollisionEnd event data */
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
  /** NodeCollisionStart event data */
  interface NodeCollisionStartEventData {
    Node: VariantWithPtr
    Body: VariantWithPtr
    OtherNode: VariantWithPtr
    OtherBody: VariantWithPtr
    Trigger: VariantWithBool
    /** containing position (Vector3), normal (Vector3), distance (float), impulse (float) for each contact */
    Contacts: VariantWithBuffer
    GetBool(field: 'Trigger'): boolean
    GetBuffer(field: 'Contacts'): VectorBuffer
    GetPtr(field: 'Node'): Node
    GetPtr(field: 'Body'): RigidBody
    GetPtr(field: 'OtherNode'): Node
    GetPtr(field: 'OtherBody'): RigidBody
  }
  /** NodeEnabledChanged event data */
  interface NodeEnabledChangedEventData {
    Scene: VariantWithPtr
    Node: VariantWithPtr
    GetPtr(field: 'Scene'): Scene
    GetPtr(field: 'Node'): Node
  }
  /** NodeEndContact2D event data */
  interface NodeEndContact2DEventData {
    Body: VariantWithPtr
    OtherNode: VariantWithPtr
    OtherBody: VariantWithPtr
    /** containing position (Vector2), normal (Vector2), negative overlap distance (float). Normal is the same for all points. */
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
  /** NodeNameChanged event data */
  interface NodeNameChangedEventData {
    Scene: VariantWithPtr
    Node: VariantWithPtr
    GetPtr(field: 'Scene'): Scene
    GetPtr(field: 'Node'): Node
  }
  /** NodeRemoved event data */
  interface NodeRemovedEventData {
    Scene: VariantWithPtr
    Parent: VariantWithPtr
    Node: VariantWithPtr
    GetPtr(field: 'Scene'): Scene
    GetPtr(field: 'Parent'): Node
    GetPtr(field: 'Node'): Node
  }
  /** NodeTagAdded event data */
  interface NodeTagAddedEventData {
    Scene: VariantWithPtr
    Node: VariantWithPtr
    /** tag */
    Tag: VariantWithString
    GetPtr(field: 'Scene'): Scene
    GetPtr(field: 'Node'): Node
    GetString(field: 'Tag'): string
  }
  /** NodeTagRemoved event data */
  interface NodeTagRemovedEventData {
    Scene: VariantWithPtr
    Node: VariantWithPtr
    /** tag */
    Tag: VariantWithString
    GetPtr(field: 'Scene'): Scene
    GetPtr(field: 'Node'): Node
    GetString(field: 'Tag'): string
  }
  /** NodeUpdateContact2D event data */
  interface NodeUpdateContact2DEventData {
    Body: VariantWithPtr
    OtherNode: VariantWithPtr
    OtherBody: VariantWithPtr
    /** containing position (Vector2), normal (Vector2), negative overlap distance (float). Normal is the same for all points. */
    Contacts: VariantWithBuffer
    Shape: VariantWithPtr
    OtherShape: VariantWithPtr
    /** in/out */
    Enabled: VariantWithBool
    GetBool(field: 'Enabled'): boolean
    GetBuffer(field: 'Contacts'): VectorBuffer
    GetPtr(field: 'Body'): RigidBody2D
    GetPtr(field: 'OtherNode'): Node
    GetPtr(field: 'OtherBody'): RigidBody2D
    GetPtr(field: 'Shape'): CollisionShape2D
    GetPtr(field: 'OtherShape'): CollisionShape2D
  }
  /** OrientationChanged event data */
  interface OrientationChangedEventData {
    /** SDL_DisplayOrientation */
    Orientation: VariantWithInt
    GetInt(field: 'Orientation'): number
  }
  /** ParticleEffectFinished event data */
  interface ParticleEffectFinishedEventData {
    Node: VariantWithPtr
    Effect: VariantWithPtr
    GetPtr(field: 'Node'): Node
    GetPtr(field: 'Effect'): ParticleEffect
  }
  /** ParticlesDuration event data */
  interface ParticlesDurationEventData {
    Node: VariantWithPtr
    Effect: VariantWithPtr
    GetPtr(field: 'Node'): Node
    GetPtr(field: 'Effect'): ParticleEffect2D
  }
  /** ParticlesEnd event data */
  interface ParticlesEndEventData {
    Node: VariantWithPtr
    Effect: VariantWithPtr
    GetPtr(field: 'Node'): Node
    GetPtr(field: 'Effect'): ParticleEffect2D
  }
  /** PhysicsBeginContact2D event data */
  interface PhysicsBeginContact2DEventData {
    World: VariantWithPtr
    BodyA: VariantWithPtr
    BodyB: VariantWithPtr
    NodeA: VariantWithPtr
    NodeB: VariantWithPtr
    /** containing position (Vector2), normal (Vector2), negative overlap distance (float). Normal is the same for all points. */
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
  /** PhysicsCollision event data */
  interface PhysicsCollisionEventData {
    World: VariantWithPtr
    NodeA: VariantWithPtr
    NodeB: VariantWithPtr
    BodyA: VariantWithPtr
    BodyB: VariantWithPtr
    Trigger: VariantWithBool
    /** containing position (Vector3), normal (Vector3), distance (float), impulse (float) for each contact */
    Contacts: VariantWithBuffer
    GetBool(field: 'Trigger'): boolean
    GetBuffer(field: 'Contacts'): VectorBuffer
    GetPtr(field: 'World'): PhysicsWorld
    GetPtr(field: 'NodeA'): Node
    GetPtr(field: 'NodeB'): Node
    GetPtr(field: 'BodyA'): RigidBody
    GetPtr(field: 'BodyB'): RigidBody
  }
  /** PhysicsCollisionEnd event data */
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
  /** PhysicsCollisionStart event data */
  interface PhysicsCollisionStartEventData {
    World: VariantWithPtr
    NodeA: VariantWithPtr
    NodeB: VariantWithPtr
    BodyA: VariantWithPtr
    BodyB: VariantWithPtr
    Trigger: VariantWithBool
    /** containing position (Vector3), normal (Vector3), distance (float), impulse (float) for each contact */
    Contacts: VariantWithBuffer
    GetBool(field: 'Trigger'): boolean
    GetBuffer(field: 'Contacts'): VectorBuffer
    GetPtr(field: 'World'): PhysicsWorld
    GetPtr(field: 'NodeA'): Node
    GetPtr(field: 'NodeB'): Node
    GetPtr(field: 'BodyA'): RigidBody
    GetPtr(field: 'BodyB'): RigidBody
  }
  /** PhysicsEndContact2D event data */
  interface PhysicsEndContact2DEventData {
    World: VariantWithPtr
    BodyA: VariantWithPtr
    BodyB: VariantWithPtr
    NodeA: VariantWithPtr
    NodeB: VariantWithPtr
    /** containing position (Vector2), normal (Vector2), negative overlap distance (float). Normal is the same for all points. */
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
  /** PhysicsMotionStates event data */
  interface PhysicsMotionStatesEventData {
    World: VariantWithPtr
    TimeStep: VariantWithFloat
    FrameNumber: VariantWithInt
    GetFloat(field: 'TimeStep'): number
    GetInt(field: 'FrameNumber'): number
    GetPtr(field: 'World'): PhysicsWorld
  }
  /** PhysicsPostStep event data */
  interface PhysicsPostStepEventData {
    World: VariantWithPtr
    TimeStep: VariantWithFloat
    FrameNumber: VariantWithInt
    GetFloat(field: 'TimeStep'): number
    GetInt(field: 'FrameNumber'): number
    GetPtr(field: 'World'): PhysicsWorld
  }
  /** PhysicsPreStep event data */
  interface PhysicsPreStepEventData {
    World: VariantWithPtr
    TimeStep: VariantWithFloat
    FrameNumber: VariantWithInt
    GetFloat(field: 'TimeStep'): number
    GetInt(field: 'FrameNumber'): number
    GetPtr(field: 'World'): PhysicsWorld
  }
  /** PhysicsUpdateContact2D event data */
  interface PhysicsUpdateContact2DEventData {
    World: VariantWithPtr
    BodyA: VariantWithPtr
    BodyB: VariantWithPtr
    NodeA: VariantWithPtr
    NodeB: VariantWithPtr
    /** containing position (Vector2), normal (Vector2), negative overlap distance (float). Normal is the same for all points. */
    Contacts: VariantWithBuffer
    ShapeA: VariantWithPtr
    ShapeB: VariantWithPtr
    /** in/out */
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
  /** PlayerSessionDisconnected event data */
  interface PlayerSessionDisconnectedEventData {
    Connection: VariantWithPtr
    UserId: VariantWithInt64
    /** seconds */
    ReconnectTimeout: VariantWithFloat
    GetFloat(field: 'ReconnectTimeout'): number
    GetInt64(field: 'UserId'): number
    GetPtr(field: 'Connection'): Connection
  }
  /** PlayerSessionJoined event data */
  interface PlayerSessionJoinedEventData {
    /** non-null */
    Connection: VariantWithPtr
    UserId: VariantWithInt64
    GetInt64(field: 'UserId'): number
    GetPtr(field: 'Connection'): Connection
  }
  /** PlayerSessionLeft event data */
  interface PlayerSessionLeftEventData {
    UserId: VariantWithInt64
    Reason: VariantWithString
    GetInt64(field: 'UserId'): number
    GetString(field: 'Reason'): string
  }
  /** PlayerSessionReconnected event data */
  interface PlayerSessionReconnectedEventData {
    /** non-null */
    Connection: VariantWithPtr
    UserId: VariantWithInt64
    GetInt64(field: 'UserId'): number
    GetPtr(field: 'Connection'): Connection
  }
  /** Positioned event data */
  interface PositionedEventData {
    Element: VariantWithPtr
    X: VariantWithInt
    Y: VariantWithInt
    GetInt(field: 'X'): number
    GetInt(field: 'Y'): number
    GetPtr(field: 'Element'): UIElement
  }
  /** PostPreRenderUI event data */
  interface PostPreRenderUIEventData {}
  /** PostRenderUI event data */
  interface PostRenderUIEventData {}
  /** PostRenderUpdate event data */
  interface PostRenderUpdateEventData {
    TimeStep: VariantWithFloat
    GetFloat(field: 'TimeStep'): number
  }
  /** PostUpdate event data */
  interface PostUpdateEventData {
    TimeStep: VariantWithFloat
    GetFloat(field: 'TimeStep'): number
  }
  /** PreEndFrame event data */
  interface PreEndFrameEventData {}
  /** PreRenderUI event data */
  interface PreRenderUIEventData {}
  /** PreRenderUpdate event data */
  interface PreRenderUpdateEventData {}
  /** Pressed event data */
  interface PressedEventData {
    Element: VariantWithPtr
    GetPtr(field: 'Element'): UIElement
  }
  /** ProgressBarChanged event data */
  interface ProgressBarChangedEventData {
    Element: VariantWithPtr
    Value: VariantWithFloat
    GetFloat(field: 'Value'): number
    GetPtr(field: 'Element'): UIElement
  }
  /** Released event data */
  interface ReleasedEventData {
    Element: VariantWithPtr
    GetPtr(field: 'Element'): UIElement
  }
  /** ReloadFailed event data */
  interface ReloadFailedEventData {}
  /** ReloadFinished event data */
  interface ReloadFinishedEventData {}
  /** ReloadStarted event data */
  interface ReloadStartedEventData {}
  /** RemoteEventData event data */
  interface RemoteEventDataEventData {
    Connection: VariantWithPtr
    GetPtr(field: 'Connection'): Connection
  }
  /** RenderPathEvent event data */
  interface RenderPathEventEventData {
    Name: VariantWithString
    Scene: VariantWithPtr
    RenderTarget: VariantWithPtr
    GetPtr(field: 'Scene'): Scene
    GetPtr(field: 'RenderTarget'): Texture2D
    GetString(field: 'Name'): string
  }
  /** RenderQualityApply event data */
  interface RenderQualityApplyEventData {}
  /** RenderSurfaceUpdate event data */
  interface RenderSurfaceUpdateEventData {}
  /** RenderUpdate event data */
  interface RenderUpdateEventData {
    TimeStep: VariantWithFloat
    GetFloat(field: 'TimeStep'): number
  }
  /** Resized event data */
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
  /** ResourceBackgroundLoaded event data */
  interface ResourceBackgroundLoadedEventData {
    ResourceName: VariantWithString
    Success: VariantWithBool
    Resource: VariantWithPtr
    GetBool(field: 'Success'): boolean
    GetPtr(field: 'Resource'): Resource
    GetString(field: 'ResourceName'): string
  }
  /** ResourceNotFound event data */
  interface ResourceNotFoundEventData {
    ResourceName: VariantWithString
    GetString(field: 'ResourceName'): string
  }
  /** RuntimeDebuggerSelectionChanged event data */
  interface RuntimeDebuggerSelectionChangedEventData {
    /** Selected, can be null */
    Node: VariantWithPtr
    /** Selected, can be null */
    Component: VariantWithPtr
    GetPtr(field: 'Node'): Node
    GetPtr(field: 'Component'): Component
  }
  /** SDLRawInput event data */
  interface SDLRawInputEventData {
    SDLEvent: VariantWithPtr
    Consumed: VariantWithBool
    GetBool(field: 'Consumed'): boolean
    GetPtr(field: 'SDLEvent'): SDL_Event
  }
  /** SceneDrawableUpdateFinished event data */
  interface SceneDrawableUpdateFinishedEventData {
    Scene: VariantWithPtr
    TimeStep: VariantWithFloat
    GetFloat(field: 'TimeStep'): number
    GetPtr(field: 'Scene'): Scene
  }
  /** SceneLoadFinished event data */
  interface SceneLoadFinishedEventData {
    Scene: VariantWithPtr
    GetPtr(field: 'Scene'): Scene
  }
  /** ScenePostUpdate event data */
  interface ScenePostUpdateEventData {
    Scene: VariantWithPtr
    TimeStep: VariantWithFloat
    GetFloat(field: 'TimeStep'): number
    GetPtr(field: 'Scene'): Scene
  }
  /** SceneSubsystemUpdate event data */
  interface SceneSubsystemUpdateEventData {
    Scene: VariantWithPtr
    TimeStep: VariantWithFloat
    GetFloat(field: 'TimeStep'): number
    GetPtr(field: 'Scene'): Scene
  }
  /** SceneUpdate event data */
  interface SceneUpdateEventData {
    Scene: VariantWithPtr
    TimeStep: VariantWithFloat
    GetFloat(field: 'TimeStep'): number
    GetPtr(field: 'Scene'): Scene
  }
  /** ScreenMode event data */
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
  /** ScrollBarChanged event data */
  interface ScrollBarChangedEventData {
    Element: VariantWithPtr
    Value: VariantWithFloat
    GetFloat(field: 'Value'): number
    GetPtr(field: 'Element'): UIElement
  }
  /** SelectionChanged event data */
  interface SelectionChangedEventData {
    Element: VariantWithPtr
    GetPtr(field: 'Element'): UIElement
  }
  /** ServerConnected event data */
  interface ServerConnectedEventData {}
  /** ServerDisconnected event data */
  interface ServerDisconnectedEventData {}
  /** ShaderCompile event data */
  interface ShaderCompileEventData {
    Name: VariantWithString
    ShortName: VariantWithString
    Status: VariantWithInt
    GetInt(field: 'Status'): number
    GetString(field: 'Name'): string
    GetString(field: 'ShortName'): string
  }
  /** ShaderUncompress event data */
  interface ShaderUncompressEventData {
    Name: VariantWithString
    GetString(field: 'Name'): string
  }
  /** SliderChanged event data */
  interface SliderChangedEventData {
    Element: VariantWithPtr
    Value: VariantWithFloat
    GetFloat(field: 'Value'): number
    GetPtr(field: 'Element'): UIElement
  }
  /** SliderPaged event data */
  interface SliderPagedEventData {
    Element: VariantWithPtr
    Offset: VariantWithInt
    Pressed: VariantWithBool
    GetBool(field: 'Pressed'): boolean
    GetInt(field: 'Offset'): number
    GetPtr(field: 'Element'): UIElement
  }
  /** SoundFinished event data */
  interface SoundFinishedEventData {
    Node: VariantWithPtr
    SoundSource: VariantWithPtr
    Sound: VariantWithPtr
    GetPtr(field: 'Node'): Node
    GetPtr(field: 'SoundSource'): SoundSource
    GetPtr(field: 'Sound'): Sound
  }
  /** TargetPositionChanged event data */
  interface TargetPositionChangedEventData {}
  /** TargetRotationChanged event data */
  interface TargetRotationChangedEventData {}
  /** TemporaryChanged event data */
  interface TemporaryChangedEventData {
    Serializable: VariantWithPtr
    GetPtr(field: 'Serializable'): Serializable
  }
  /** TerrainCreated event data */
  interface TerrainCreatedEventData {
    Node: VariantWithPtr
    GetPtr(field: 'Node'): Node
  }
  /** TextChanged event data */
  interface TextChangedEventData {
    Element: VariantWithPtr
    Text: VariantWithString
    GetPtr(field: 'Element'): UIElement
    GetString(field: 'Text'): string
  }
  /** TextEditing event data */
  interface TextEditingEventData {
    Composition: VariantWithString
    Cursor: VariantWithInt
    SelectionLength: VariantWithInt
    GetInt(field: 'Cursor'): number
    GetInt(field: 'SelectionLength'): number
    GetString(field: 'Composition'): string
  }
  /** TextEntry event data */
  interface TextEntryEventData {
    Element: VariantWithPtr
    /** in/out */
    Text: VariantWithString
    GetPtr(field: 'Element'): UIElement
    GetString(field: 'Text'): string
  }
  /** TextFinished event data */
  interface TextFinishedEventData {
    Element: VariantWithPtr
    Text: VariantWithString
    Value: VariantWithFloat
    GetFloat(field: 'Value'): number
    GetPtr(field: 'Element'): UIElement
    GetString(field: 'Text'): string
  }
  /** TextInput event data */
  interface TextInputEventData {
    Text: VariantWithString
    GetString(field: 'Text'): string
  }
  /** TextureFroamtWarn event data */
  interface TextureFroamtWarnEventData {}
  /** Toggled event data */
  interface ToggledEventData {
    Element: VariantWithPtr
    State: VariantWithBool
    GetBool(field: 'State'): boolean
    GetPtr(field: 'Element'): UIElement
  }
  /** Touch event data */
  interface TouchEventData {
    Element: VariantWithPtr
    X: VariantWithInt
    Y: VariantWithInt
    GetInt(field: 'X'): number
    GetInt(field: 'Y'): number
    GetPtr(field: 'Element'): UIElement
  }
  /** TouchBegin event data */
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
  /** TouchEnd event data */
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
  /** TouchMove event data */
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
  /** TransportConnectFailed event data */
  interface TransportConnectFailedEventData {
    /** remote address */
    Address: VariantWithString
    /** remote port */
    Port: VariantWithInt
    /** protocol name */
    Protocol: VariantWithString
    /** error message */
    Error: VariantWithString
    GetInt(field: 'Port'): number
    GetString(field: 'Address'): string
    GetString(field: 'Protocol'): string
    GetString(field: 'Error'): string
  }
  /** TransportConnected event data */
  interface TransportConnectedEventData {
    /** remote address */
    Address: VariantWithString
    /** remote port */
    Port: VariantWithInt
    /** protocol name (udp/ws/kcp) */
    Protocol: VariantWithString
    GetInt(field: 'Port'): number
    GetString(field: 'Address'): string
    GetString(field: 'Protocol'): string
  }
  /** TransportData event data */
  interface TransportDataEventData {
    /** remote address */
    Address: VariantWithString
    /** remote port */
    Port: VariantWithInt
    /** protocol name */
    Protocol: VariantWithString
    /** raw data */
    Data: VariantWithBuffer
    GetBuffer(field: 'Data'): VectorBuffer
    GetInt(field: 'Port'): number
    GetString(field: 'Address'): string
    GetString(field: 'Protocol'): string
  }
  /** TransportDisconnected event data */
  interface TransportDisconnectedEventData {
    /** remote address */
    Address: VariantWithString
    /** remote port */
    Port: VariantWithInt
    /** protocol name */
    Protocol: VariantWithString
    /** disconnect reason */
    Reason: VariantWithString
    GetInt(field: 'Port'): number
    GetString(field: 'Address'): string
    GetString(field: 'Protocol'): string
    GetString(field: 'Reason'): string
  }
  /** UIDropFile event data */
  interface UIDropFileEventData {
    FileName: VariantWithString
    Element: VariantWithPtr
    X: VariantWithInt
    Y: VariantWithInt
    /** only if element is non-null */
    ElementX: VariantWithInt
    /** only if element is non-null */
    ElementY: VariantWithInt
    GetInt(field: 'X'): number
    GetInt(field: 'Y'): number
    GetInt(field: 'ElementX'): number
    GetInt(field: 'ElementY'): number
    GetPtr(field: 'Element'): UIElement
    GetString(field: 'FileName'): string
  }
  /** UIMouseClick event data */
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
  /** UIMouseClickEnd event data */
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
  /** UIMouseClickReplay event data */
  interface UIMouseClickReplayEventData {
    /** Control id */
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
  /** UIMouseClickReplayPlay event data */
  interface UIMouseClickReplayPlayEventData {
    /** Control id */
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
  /** UIMouseClicked event data */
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
  /** UIMouseDoubleClick event data */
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
  /** UIMouseEnter event data */
  interface UIMouseEnterEventData {
    Element: VariantWithPtr
    GetPtr(field: 'Element'): UIElement
  }
  /** UIMouseLeave event data */
  interface UIMouseLeaveEventData {
    Element: VariantWithPtr
    GetPtr(field: 'Element'): UIElement
  }
  /** UIMouseRealClick event data */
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
  /** UnhandledKey event data */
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
  /** UnknownResourceType event data */
  interface UnknownResourceTypeEventData {
    ResourceType: VariantWithStringHash
    GetStringHash(field: 'ResourceType'): StringHash
  }
  /** Update event data */
  interface UpdateEventData {
    TimeStep: VariantWithFloat
    GetFloat(field: 'TimeStep'): number
  }
  /** UpdateSmoothing event data */
  interface UpdateSmoothingEventData {
    Constant: VariantWithFloat
    SquaredSnapThreshold: VariantWithFloat
    GetFloat(field: 'Constant'): number
    GetFloat(field: 'SquaredSnapThreshold'): number
  }
  /** UserStat event data */
  interface UserStatEventData {
    /** stat type (e.g. "DownloadError") */
    Type: VariantWithString
    /** stat argument (free-form) */
    Arg: VariantWithString
    GetString(field: 'Type'): string
    GetString(field: 'Arg'): string
  }
  /** ViewBakeShadowMap event data */
  interface ViewBakeShadowMapEventData {}
  /** ViewBuffersReady event data */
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
  /** ViewChanged event data */
  interface ViewChangedEventData {
    Element: VariantWithPtr
    X: VariantWithInt
    Y: VariantWithInt
    GetInt(field: 'X'): number
    GetInt(field: 'Y'): number
    GetPtr(field: 'Element'): UIElement
  }
  /** ViewGlobalShaderParameters event data */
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
  /** VisibleChanged event data */
  interface VisibleChangedEventData {
    Element: VariantWithPtr
    Visible: VariantWithBool
    GetBool(field: 'Visible'): boolean
    GetPtr(field: 'Element'): UIElement
  }
  /** VoxelAssemblyMemberDetached event data */
  interface VoxelAssemblyMemberDetachedEventData {
    Assembly: VariantWithPtr
    /** detached */
    Volume: VariantWithPtr
    /** last member reaction force */
    Force: VariantWithVector3
    /** last member reaction torque */
    Torque: VariantWithVector3
    BreakFactor: VariantWithFloat
    /** Manual or StressBreak */
    Reason: Variant
    GetFloat(field: 'BreakFactor'): number
    GetPtr(field: 'Assembly'): VoxelAssembly
    GetPtr(field: 'Volume'): VoxelVolume
    GetVector3(field: 'Force'): Vector3
    GetVector3(field: 'Torque'): Vector3
  }
  /** VoxelAssemblyRootChanged event data */
  interface VoxelAssemblyRootChangedEventData {
    Assembly: VariantWithPtr
    OldRoot: VariantWithPtr
    NewRoot: VariantWithPtr
    GetPtr(field: 'Assembly'): VoxelAssembly
    GetPtr(field: 'OldRoot'): VoxelVolume
    GetPtr(field: 'NewRoot'): VoxelVolume
  }
  /** VoxelContact event data */
  interface VoxelContactEventData {
    /** or null (test body) */
    VolumeA: VariantWithPtr
    /** or null */
    VolumeB: VariantWithPtr
    /** world-space contact point */
    Position: VariantWithVector3
    /** closing speed along the contact normal */
    Velocity: VariantWithFloat
    GetFloat(field: 'Velocity'): number
    GetPtr(field: 'VolumeA'): VoxelVolume
    GetPtr(field: 'VolumeB'): VoxelVolume
    GetVector3(field: 'Position'): Vector3
  }
  /** VoxelContentReady event data */
  interface VoxelContentReadyEventData {
    Volume: VariantWithPtr
    CollisionReady: VariantWithBool
    GetBool(field: 'CollisionReady'): boolean
    GetPtr(field: 'Volume'): VoxelVolume
  }
  /** VoxelDamaged event data */
  interface VoxelDamagedEventData {
    Volume: VariantWithPtr
    /** world-space damage centre */
    Position: VariantWithVector3
    /** nominal damage radius */
    Radius: VariantWithFloat
    /** voxels destroyed */
    Removed: VariantWithInt
    /** dominant removed palette index */
    Material: VariantWithInt
    GetFloat(field: 'Radius'): number
    GetInt(field: 'Removed'): number
    GetInt(field: 'Material'): number
    GetPtr(field: 'Volume'): VoxelVolume
    GetVector3(field: 'Position'): Vector3
  }
  /** VoxelFragmentFrozen event data */
  interface VoxelFragmentFrozenEventData {
    Volume: VariantWithPtr
    /** world position of its node */
    Position: VariantWithVector3
    GetPtr(field: 'Volume'): VoxelVolume
    GetVector3(field: 'Position'): Vector3
  }
  /** VoxelInitialSyncFinished event data */
  interface VoxelInitialSyncFinishedEventData {
    World: VariantWithPtr
    GetPtr(field: 'World'): VoxelPhysicsWorld
  }
  /** VoxelSevered event data */
  interface VoxelSeveredEventData {
    /** the parent */
    Volume: VariantWithPtr
    /** the severed piece */
    Fragment: VariantWithPtr
    /** voxels in the piece */
    Voxels: VariantWithInt
    /** true = stayed standing as static */
    Anchored: VariantWithBool
    GetBool(field: 'Anchored'): boolean
    GetInt(field: 'Voxels'): number
    GetPtr(field: 'Volume'): VoxelVolume
    GetPtr(field: 'Fragment'): VoxelVolume
  }
  /** VoxelSyncFailed event data */
  interface VoxelSyncFailedEventData {
    Reason: VariantWithString
    GetString(field: 'Reason'): string
  }
  /** WindowClosed event data */
  interface WindowClosedEventData {}
  /** WindowPos event data */
  interface WindowPosEventData {
    X: VariantWithInt
    Y: VariantWithInt
    GetInt(field: 'X'): number
    GetInt(field: 'Y'): number
  }
  /** WorldPartitionReady event data */
  interface WorldPartitionReadyEventData {
    Component: VariantWithPtr
    GetPtr(field: 'Component'): WorldPartitionComponent
  }
}
