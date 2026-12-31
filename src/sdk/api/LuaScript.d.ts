/** @noSelf */
declare module 'maker/internal' {
  function SubscribeToEvent(
    eventName: string,
    functionOrFunctionName:
      ((eventType: StringHash | string, eventData: VariantMap) => void) | string,
  ): void
  function SubscribeToEvent(
    eventName: 'AnimationAllStoppingEvent',
    callback: (
      eventType: StringHash | string,
      eventData: AnimationAllStoppingEventEventData,
    ) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'AnimationControllerPostUpdate',
    callback: (
      eventType: StringHash | string,
      eventData: AnimationControllerPostUpdateEventData,
    ) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'AnimationControllerPreUpdate',
    callback: (
      eventType: StringHash | string,
      eventData: AnimationControllerPreUpdateEventData,
    ) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'AnimationFinished',
    callback: (eventType: StringHash | string, eventData: AnimationFinishedEventData) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'AnimationFinishedEventEx',
    callback: (
      eventType: StringHash | string,
      eventData: AnimationFinishedEventExEventData,
    ) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'AnimationSuppressedEvent',
    callback: (
      eventType: StringHash | string,
      eventData: AnimationSuppressedEventEventData,
    ) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'AnimationTrigger',
    callback: (eventType: StringHash | string, eventData: AnimationTriggerEventData) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'AnimationUpdate',
    callback: (eventType: StringHash | string, eventData: AnimationUpdateEventData) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'AppDidEnterBackground',
    callback: (eventType: StringHash | string, eventData: AppDidEnterBackgroundEventData) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'AppDidEnterForebackground',
    callback: (
      eventType: StringHash | string,
      eventData: AppDidEnterForebackgroundEventData,
    ) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'AppLowMemory',
    callback: (eventType: StringHash | string, eventData: AppLowMemoryEventData) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'AppTerminating',
    callback: (eventType: StringHash | string, eventData: AppTerminatingEventData) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'AppWillEnterBackground',
    callback: (eventType: StringHash | string, eventData: AppWillEnterBackgroundEventData) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'AppWillEnterForeground',
    callback: (eventType: StringHash | string, eventData: AppWillEnterForegroundEventData) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'AsyncExecFinished',
    callback: (eventType: StringHash | string, eventData: AsyncExecFinishedEventData) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'AsyncLoadFinished',
    callback: (eventType: StringHash | string, eventData: AsyncLoadFinishedEventData) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'AsyncLoadProgress',
    callback: (eventType: StringHash | string, eventData: AsyncLoadProgressEventData) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'AttributeAnimationAdded',
    callback: (eventType: StringHash | string, eventData: AttributeAnimationAddedEventData) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'AttributeAnimationRemoved',
    callback: (
      eventType: StringHash | string,
      eventData: AttributeAnimationRemovedEventData,
    ) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'AttributeAnimationUpdate',
    callback: (
      eventType: StringHash | string,
      eventData: AttributeAnimationUpdateEventData,
    ) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'BeforeBeginFrame',
    callback: (eventType: StringHash | string, eventData: BeforeBeginFrameEventData) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'BeforeRestartGame',
    callback: (eventType: StringHash | string, eventData: BeforeRestartGameEventData) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'BeginAllViewRender',
    callback: (eventType: StringHash | string, eventData: BeginAllViewRenderEventData) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'BeginFrame',
    callback: (eventType: StringHash | string, eventData: BeginFrameEventData) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'BeginRendering',
    callback: (eventType: StringHash | string, eventData: BeginRenderingEventData) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'BeginReplayFrame',
    callback: (eventType: StringHash | string, eventData: BeginReplayFrameEventData) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'BeginViewRender',
    callback: (eventType: StringHash | string, eventData: BeginViewRenderEventData) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'BeginViewUpdate',
    callback: (eventType: StringHash | string, eventData: BeginViewUpdateEventData) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'BoneHierarchyCreated',
    callback: (eventType: StringHash | string, eventData: BoneHierarchyCreatedEventData) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'ChangeLanguage',
    callback: (eventType: StringHash | string, eventData: ChangeLanguageEventData) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'Click',
    callback: (eventType: StringHash | string, eventData: ClickEventData) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'ClickEnd',
    callback: (eventType: StringHash | string, eventData: ClickEndEventData) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'ClientConnected',
    callback: (eventType: StringHash | string, eventData: ClientConnectedEventData) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'ClientDisconnected',
    callback: (eventType: StringHash | string, eventData: ClientDisconnectedEventData) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'ClientIdentity',
    callback: (eventType: StringHash | string, eventData: ClientIdentityEventData) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'ClientIdentityAccepted',
    callback: (eventType: StringHash | string, eventData: ClientIdentityAcceptedEventData) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'ClientSceneLoaded',
    callback: (eventType: StringHash | string, eventData: ClientSceneLoadedEventData) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'ComponentAdded',
    callback: (eventType: StringHash | string, eventData: ComponentAddedEventData) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'ComponentCloned',
    callback: (eventType: StringHash | string, eventData: ComponentClonedEventData) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'ComponentEnabledChanged',
    callback: (eventType: StringHash | string, eventData: ComponentEnabledChangedEventData) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'ComponentRemoved',
    callback: (eventType: StringHash | string, eventData: ComponentRemovedEventData) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'ComputeDispatchFailed',
    callback: (eventType: StringHash | string, eventData: ComputeDispatchFailedEventData) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'ConnectFailed',
    callback: (eventType: StringHash | string, eventData: ConnectFailedEventData) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'ConsoleCommand',
    callback: (eventType: StringHash | string, eventData: ConsoleCommandEventData) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'CrowdAgentFailure',
    callback: (eventType: StringHash | string, eventData: CrowdAgentFailureEventData) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'CrowdAgentFormation',
    callback: (eventType: StringHash | string, eventData: CrowdAgentFormationEventData) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'CrowdAgentNodeFailure',
    callback: (eventType: StringHash | string, eventData: CrowdAgentNodeFailureEventData) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'CrowdAgentNodeFormation',
    callback: (eventType: StringHash | string, eventData: CrowdAgentNodeFormationEventData) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'CrowdAgentNodeReposition',
    callback: (
      eventType: StringHash | string,
      eventData: CrowdAgentNodeRepositionEventData,
    ) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'CrowdAgentNodeStateChanged',
    callback: (
      eventType: StringHash | string,
      eventData: CrowdAgentNodeStateChangedEventData,
    ) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'CrowdAgentReposition',
    callback: (eventType: StringHash | string, eventData: CrowdAgentRepositionEventData) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'CrowdAgentStateChanged',
    callback: (eventType: StringHash | string, eventData: CrowdAgentStateChangedEventData) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'CustomValue',
    callback: (eventType: StringHash | string, eventData: CustomValueEventData) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'DbCursor',
    callback: (eventType: StringHash | string, eventData: DbCursorEventData) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'Defocused',
    callback: (eventType: StringHash | string, eventData: DefocusedEventData) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'DeviceLost',
    callback: (eventType: StringHash | string, eventData: DeviceLostEventData) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'DeviceReset',
    callback: (eventType: StringHash | string, eventData: DeviceResetEventData) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'DiskQuotaExceeded',
    callback: (eventType: StringHash | string, eventData: DiskQuotaExceededEventData) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'DoubleClick',
    callback: (eventType: StringHash | string, eventData: DoubleClickEventData) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'DragBegin',
    callback: (eventType: StringHash | string, eventData: DragBeginEventData) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'DragCancel',
    callback: (eventType: StringHash | string, eventData: DragCancelEventData) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'DragDropFinish',
    callback: (eventType: StringHash | string, eventData: DragDropFinishEventData) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'DragDropTest',
    callback: (eventType: StringHash | string, eventData: DragDropTestEventData) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'DragEnd',
    callback: (eventType: StringHash | string, eventData: DragEndEventData) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'DragMove',
    callback: (eventType: StringHash | string, eventData: DragMoveEventData) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'DrawableBatchesChanged',
    callback: (eventType: StringHash | string, eventData: DrawableBatchesChangedEventData) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'DropFile',
    callback: (eventType: StringHash | string, eventData: DropFileEventData) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'DumpTest',
    callback: (eventType: StringHash | string, eventData: DumpTestEventData) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'ElementAdded',
    callback: (eventType: StringHash | string, eventData: ElementAddedEventData) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'ElementRemoved',
    callback: (eventType: StringHash | string, eventData: ElementRemovedEventData) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'EndAllViewsRender',
    callback: (eventType: StringHash | string, eventData: EndAllViewsRenderEventData) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'EndFrame',
    callback: (eventType: StringHash | string, eventData: EndFrameEventData) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'EndRendering',
    callback: (eventType: StringHash | string, eventData: EndRenderingEventData) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'EndViewRender',
    callback: (eventType: StringHash | string, eventData: EndViewRenderEventData) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'EndViewUpdate',
    callback: (eventType: StringHash | string, eventData: EndViewUpdateEventData) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'ExitRequested',
    callback: (eventType: StringHash | string, eventData: ExitRequestedEventData) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'FileChanged',
    callback: (eventType: StringHash | string, eventData: FileChangedEventData) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'FileSelected',
    callback: (eventType: StringHash | string, eventData: FileSelectedEventData) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'FinishResources',
    callback: (eventType: StringHash | string, eventData: FinishResourcesEventData) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'FocusChanged',
    callback: (eventType: StringHash | string, eventData: FocusChangedEventData) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'Focused',
    callback: (eventType: StringHash | string, eventData: FocusedEventData) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'FrameIdle',
    callback: (eventType: StringHash | string, eventData: FrameIdleEventData) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'GPUHandleChanged',
    callback: (eventType: StringHash | string, eventData: GPUHandleChangedEventData) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'GameSessionStarted',
    callback: (eventType: StringHash | string, eventData: GameSessionStartedEventData) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'GestureInput',
    callback: (eventType: StringHash | string, eventData: GestureInputEventData) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'GestureRecorded',
    callback: (eventType: StringHash | string, eventData: GestureRecordedEventData) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'HoverBegin',
    callback: (eventType: StringHash | string, eventData: HoverBeginEventData) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'HoverEnd',
    callback: (eventType: StringHash | string, eventData: HoverEndEventData) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'IKEffectorTargetChanged',
    callback: (eventType: StringHash | string, eventData: IKEffectorTargetChangedEventData) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'InputBegin',
    callback: (eventType: StringHash | string, eventData: InputBeginEventData) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'InputEnd',
    callback: (eventType: StringHash | string, eventData: InputEndEventData) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'InputFocus',
    callback: (eventType: StringHash | string, eventData: InputFocusEventData) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'InputReset',
    callback: (eventType: StringHash | string, eventData: InputResetEventData) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'InterceptNetworkUpdate',
    callback: (eventType: StringHash | string, eventData: InterceptNetworkUpdateEventData) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'ItemClicked',
    callback: (eventType: StringHash | string, eventData: ItemClickedEventData) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'ItemDeselected',
    callback: (eventType: StringHash | string, eventData: ItemDeselectedEventData) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'ItemDoubleClicked',
    callback: (eventType: StringHash | string, eventData: ItemDoubleClickedEventData) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'ItemSelected',
    callback: (eventType: StringHash | string, eventData: ItemSelectedEventData) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'JoystickAxisMove',
    callback: (eventType: StringHash | string, eventData: JoystickAxisMoveEventData) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'JoystickButtonDown',
    callback: (eventType: StringHash | string, eventData: JoystickButtonDownEventData) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'JoystickButtonUp',
    callback: (eventType: StringHash | string, eventData: JoystickButtonUpEventData) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'JoystickConnected',
    callback: (eventType: StringHash | string, eventData: JoystickConnectedEventData) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'JoystickDisconnected',
    callback: (eventType: StringHash | string, eventData: JoystickDisconnectedEventData) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'JoystickHatMove',
    callback: (eventType: StringHash | string, eventData: JoystickHatMoveEventData) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'KeyDown',
    callback: (eventType: StringHash | string, eventData: KeyDownEventData) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'KeyUp',
    callback: (eventType: StringHash | string, eventData: KeyUpEventData) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'LayoutUpdated',
    callback: (eventType: StringHash | string, eventData: LayoutUpdatedEventData) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'LoadFailed',
    callback: (eventType: StringHash | string, eventData: LoadFailedEventData) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'LogMessage',
    callback: (eventType: StringHash | string, eventData: LogMessageEventData) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'MenuSelected',
    callback: (eventType: StringHash | string, eventData: MenuSelectedEventData) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'MergeLight',
    callback: (eventType: StringHash | string, eventData: MergeLightEventData) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'MessageACK',
    callback: (eventType: StringHash | string, eventData: MessageACKEventData) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'ModalChanged',
    callback: (eventType: StringHash | string, eventData: ModalChangedEventData) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'MouseButtonDown',
    callback: (eventType: StringHash | string, eventData: MouseButtonDownEventData) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'MouseButtonUp',
    callback: (eventType: StringHash | string, eventData: MouseButtonUpEventData) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'MouseModeChanged',
    callback: (eventType: StringHash | string, eventData: MouseModeChangedEventData) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'MouseMove',
    callback: (eventType: StringHash | string, eventData: MouseMoveEventData) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'MouseVisibleChanged',
    callback: (eventType: StringHash | string, eventData: MouseVisibleChangedEventData) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'MouseWheel',
    callback: (eventType: StringHash | string, eventData: MouseWheelEventData) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'MultiGesture',
    callback: (eventType: StringHash | string, eventData: MultiGestureEventData) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'NameChanged',
    callback: (eventType: StringHash | string, eventData: NameChangedEventData) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'NanoVGRender',
    callback: (eventType: StringHash | string, eventData: NanoVGRenderEventData) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'NavigationAllTilesRemoved',
    callback: (
      eventType: StringHash | string,
      eventData: NavigationAllTilesRemovedEventData,
    ) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'NavigationAreaRebuilt',
    callback: (eventType: StringHash | string, eventData: NavigationAreaRebuiltEventData) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'NavigationMeshRebuilt',
    callback: (eventType: StringHash | string, eventData: NavigationMeshRebuiltEventData) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'NavigationObstacleAdded',
    callback: (eventType: StringHash | string, eventData: NavigationObstacleAddedEventData) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'NavigationObstacleRemoved',
    callback: (
      eventType: StringHash | string,
      eventData: NavigationObstacleRemovedEventData,
    ) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'NavigationTileAdded',
    callback: (eventType: StringHash | string, eventData: NavigationTileAddedEventData) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'NavigationTileRemoved',
    callback: (eventType: StringHash | string, eventData: NavigationTileRemovedEventData) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'NetworkBanned',
    callback: (eventType: StringHash | string, eventData: NetworkBannedEventData) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'NetworkHostDiscovered',
    callback: (eventType: StringHash | string, eventData: NetworkHostDiscoveredEventData) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'NetworkInvalidPassword',
    callback: (eventType: StringHash | string, eventData: NetworkInvalidPasswordEventData) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'NetworkMessage',
    callback: (eventType: StringHash | string, eventData: NetworkMessageEventData) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'NetworkNatMasterConnectionFailed',
    callback: (
      eventType: StringHash | string,
      eventData: NetworkNatMasterConnectionFailedEventData,
    ) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'NetworkNatMasterConnectionSucceeded',
    callback: (
      eventType: StringHash | string,
      eventData: NetworkNatMasterConnectionSucceededEventData,
    ) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'NetworkNatPunchtroughFailed',
    callback: (
      eventType: StringHash | string,
      eventData: NetworkNatPunchtroughFailedEventData,
    ) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'NetworkNatPunchtroughSucceeded',
    callback: (
      eventType: StringHash | string,
      eventData: NetworkNatPunchtroughSucceededEventData,
    ) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'NetworkReconnected',
    callback: (eventType: StringHash | string, eventData: NetworkReconnectedEventData) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'NetworkReconnecting',
    callback: (eventType: StringHash | string, eventData: NetworkReconnectingEventData) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'NetworkSceneLoadFailed',
    callback: (eventType: StringHash | string, eventData: NetworkSceneLoadFailedEventData) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'NetworkUpdate',
    callback: (eventType: StringHash | string, eventData: NetworkUpdateEventData) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'NetworkUpdateSent',
    callback: (eventType: StringHash | string, eventData: NetworkUpdateSentEventData) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'NodeAdded',
    callback: (eventType: StringHash | string, eventData: NodeAddedEventData) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'NodeBeginContact2D',
    callback: (eventType: StringHash | string, eventData: NodeBeginContact2DEventData) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'NodeCloned',
    callback: (eventType: StringHash | string, eventData: NodeClonedEventData) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'NodeCollision',
    callback: (eventType: StringHash | string, eventData: NodeCollisionEventData) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'NodeCollisionEnd',
    callback: (eventType: StringHash | string, eventData: NodeCollisionEndEventData) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'NodeCollisionStart',
    callback: (eventType: StringHash | string, eventData: NodeCollisionStartEventData) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'NodeEnabledChanged',
    callback: (eventType: StringHash | string, eventData: NodeEnabledChangedEventData) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'NodeEndContact2D',
    callback: (eventType: StringHash | string, eventData: NodeEndContact2DEventData) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'NodeNameChanged',
    callback: (eventType: StringHash | string, eventData: NodeNameChangedEventData) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'NodeRemoved',
    callback: (eventType: StringHash | string, eventData: NodeRemovedEventData) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'NodeTagAdded',
    callback: (eventType: StringHash | string, eventData: NodeTagAddedEventData) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'NodeTagRemoved',
    callback: (eventType: StringHash | string, eventData: NodeTagRemovedEventData) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'NodeUpdateContact2D',
    callback: (eventType: StringHash | string, eventData: NodeUpdateContact2DEventData) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'OrientationChanged',
    callback: (eventType: StringHash | string, eventData: OrientationChangedEventData) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'ParticleEffectFinished',
    callback: (eventType: StringHash | string, eventData: ParticleEffectFinishedEventData) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'ParticlesDuration',
    callback: (eventType: StringHash | string, eventData: ParticlesDurationEventData) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'ParticlesEnd',
    callback: (eventType: StringHash | string, eventData: ParticlesEndEventData) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'PhysicsBeginContact2D',
    callback: (eventType: StringHash | string, eventData: PhysicsBeginContact2DEventData) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'PhysicsCollision',
    callback: (eventType: StringHash | string, eventData: PhysicsCollisionEventData) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'PhysicsCollisionEnd',
    callback: (eventType: StringHash | string, eventData: PhysicsCollisionEndEventData) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'PhysicsCollisionStart',
    callback: (eventType: StringHash | string, eventData: PhysicsCollisionStartEventData) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'PhysicsEndContact2D',
    callback: (eventType: StringHash | string, eventData: PhysicsEndContact2DEventData) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'PhysicsMotionStates',
    callback: (eventType: StringHash | string, eventData: PhysicsMotionStatesEventData) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'PhysicsPostStep',
    callback: (eventType: StringHash | string, eventData: PhysicsPostStepEventData) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'PhysicsPreStep',
    callback: (eventType: StringHash | string, eventData: PhysicsPreStepEventData) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'PhysicsUpdateContact2D',
    callback: (eventType: StringHash | string, eventData: PhysicsUpdateContact2DEventData) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'PlayerSessionDisconnected',
    callback: (
      eventType: StringHash | string,
      eventData: PlayerSessionDisconnectedEventData,
    ) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'PlayerSessionJoined',
    callback: (eventType: StringHash | string, eventData: PlayerSessionJoinedEventData) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'PlayerSessionLeft',
    callback: (eventType: StringHash | string, eventData: PlayerSessionLeftEventData) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'PlayerSessionReconnected',
    callback: (
      eventType: StringHash | string,
      eventData: PlayerSessionReconnectedEventData,
    ) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'Positioned',
    callback: (eventType: StringHash | string, eventData: PositionedEventData) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'PostPreRenderUI',
    callback: (eventType: StringHash | string, eventData: PostPreRenderUIEventData) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'PostRenderUI',
    callback: (eventType: StringHash | string, eventData: PostRenderUIEventData) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'PostRenderUpdate',
    callback: (eventType: StringHash | string, eventData: PostRenderUpdateEventData) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'PostUpdate',
    callback: (eventType: StringHash | string, eventData: PostUpdateEventData) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'PreEndFrame',
    callback: (eventType: StringHash | string, eventData: PreEndFrameEventData) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'PreRenderUI',
    callback: (eventType: StringHash | string, eventData: PreRenderUIEventData) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'PreRenderUpdate',
    callback: (eventType: StringHash | string, eventData: PreRenderUpdateEventData) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'Pressed',
    callback: (eventType: StringHash | string, eventData: PressedEventData) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'ProgressBarChanged',
    callback: (eventType: StringHash | string, eventData: ProgressBarChangedEventData) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'Released',
    callback: (eventType: StringHash | string, eventData: ReleasedEventData) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'ReloadFailed',
    callback: (eventType: StringHash | string, eventData: ReloadFailedEventData) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'ReloadFinished',
    callback: (eventType: StringHash | string, eventData: ReloadFinishedEventData) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'ReloadStarted',
    callback: (eventType: StringHash | string, eventData: ReloadStartedEventData) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'RemoteEventData',
    callback: (eventType: StringHash | string, eventData: RemoteEventDataEventData) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'RenderPathEvent',
    callback: (eventType: StringHash | string, eventData: RenderPathEventEventData) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'RenderQualityApply',
    callback: (eventType: StringHash | string, eventData: RenderQualityApplyEventData) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'RenderSurfaceUpdate',
    callback: (eventType: StringHash | string, eventData: RenderSurfaceUpdateEventData) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'RenderUpdate',
    callback: (eventType: StringHash | string, eventData: RenderUpdateEventData) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'Resized',
    callback: (eventType: StringHash | string, eventData: ResizedEventData) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'ResourceBackgroundLoaded',
    callback: (
      eventType: StringHash | string,
      eventData: ResourceBackgroundLoadedEventData,
    ) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'ResourceNotFound',
    callback: (eventType: StringHash | string, eventData: ResourceNotFoundEventData) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'RuntimeDebuggerSelectionChanged',
    callback: (
      eventType: StringHash | string,
      eventData: RuntimeDebuggerSelectionChangedEventData,
    ) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'SDLRawInput',
    callback: (eventType: StringHash | string, eventData: SDLRawInputEventData) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'SceneDrawableUpdateFinished',
    callback: (
      eventType: StringHash | string,
      eventData: SceneDrawableUpdateFinishedEventData,
    ) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'SceneLoadFinished',
    callback: (eventType: StringHash | string, eventData: SceneLoadFinishedEventData) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'ScenePostUpdate',
    callback: (eventType: StringHash | string, eventData: ScenePostUpdateEventData) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'SceneSubsystemUpdate',
    callback: (eventType: StringHash | string, eventData: SceneSubsystemUpdateEventData) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'SceneUpdate',
    callback: (eventType: StringHash | string, eventData: SceneUpdateEventData) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'ScreenMode',
    callback: (eventType: StringHash | string, eventData: ScreenModeEventData) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'ScrollBarChanged',
    callback: (eventType: StringHash | string, eventData: ScrollBarChangedEventData) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'SelectionChanged',
    callback: (eventType: StringHash | string, eventData: SelectionChangedEventData) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'ServerConnected',
    callback: (eventType: StringHash | string, eventData: ServerConnectedEventData) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'ServerDisconnected',
    callback: (eventType: StringHash | string, eventData: ServerDisconnectedEventData) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'ShaderCompile',
    callback: (eventType: StringHash | string, eventData: ShaderCompileEventData) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'ShaderUncompress',
    callback: (eventType: StringHash | string, eventData: ShaderUncompressEventData) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'SliderChanged',
    callback: (eventType: StringHash | string, eventData: SliderChangedEventData) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'SliderPaged',
    callback: (eventType: StringHash | string, eventData: SliderPagedEventData) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'SoundFinished',
    callback: (eventType: StringHash | string, eventData: SoundFinishedEventData) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'TargetPositionChanged',
    callback: (eventType: StringHash | string, eventData: TargetPositionChangedEventData) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'TargetRotationChanged',
    callback: (eventType: StringHash | string, eventData: TargetRotationChangedEventData) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'TemporaryChanged',
    callback: (eventType: StringHash | string, eventData: TemporaryChangedEventData) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'TerrainCreated',
    callback: (eventType: StringHash | string, eventData: TerrainCreatedEventData) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'TextChanged',
    callback: (eventType: StringHash | string, eventData: TextChangedEventData) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'TextEditing',
    callback: (eventType: StringHash | string, eventData: TextEditingEventData) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'TextEntry',
    callback: (eventType: StringHash | string, eventData: TextEntryEventData) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'TextFinished',
    callback: (eventType: StringHash | string, eventData: TextFinishedEventData) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'TextInput',
    callback: (eventType: StringHash | string, eventData: TextInputEventData) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'TextureFroamtWarn',
    callback: (eventType: StringHash | string, eventData: TextureFroamtWarnEventData) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'Toggled',
    callback: (eventType: StringHash | string, eventData: ToggledEventData) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'Touch',
    callback: (eventType: StringHash | string, eventData: TouchEventData) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'TouchBegin',
    callback: (eventType: StringHash | string, eventData: TouchBeginEventData) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'TouchEnd',
    callback: (eventType: StringHash | string, eventData: TouchEndEventData) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'TouchMove',
    callback: (eventType: StringHash | string, eventData: TouchMoveEventData) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'TransportConnectFailed',
    callback: (eventType: StringHash | string, eventData: TransportConnectFailedEventData) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'TransportConnected',
    callback: (eventType: StringHash | string, eventData: TransportConnectedEventData) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'TransportData',
    callback: (eventType: StringHash | string, eventData: TransportDataEventData) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'TransportDisconnected',
    callback: (eventType: StringHash | string, eventData: TransportDisconnectedEventData) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'UIDropFile',
    callback: (eventType: StringHash | string, eventData: UIDropFileEventData) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'UIMouseClick',
    callback: (eventType: StringHash | string, eventData: UIMouseClickEventData) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'UIMouseClickEnd',
    callback: (eventType: StringHash | string, eventData: UIMouseClickEndEventData) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'UIMouseClickReplay',
    callback: (eventType: StringHash | string, eventData: UIMouseClickReplayEventData) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'UIMouseClickReplayPlay',
    callback: (eventType: StringHash | string, eventData: UIMouseClickReplayPlayEventData) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'UIMouseClicked',
    callback: (eventType: StringHash | string, eventData: UIMouseClickedEventData) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'UIMouseDoubleClick',
    callback: (eventType: StringHash | string, eventData: UIMouseDoubleClickEventData) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'UIMouseEnter',
    callback: (eventType: StringHash | string, eventData: UIMouseEnterEventData) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'UIMouseLeave',
    callback: (eventType: StringHash | string, eventData: UIMouseLeaveEventData) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'UIMouseRealClick',
    callback: (eventType: StringHash | string, eventData: UIMouseRealClickEventData) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'UnhandledKey',
    callback: (eventType: StringHash | string, eventData: UnhandledKeyEventData) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'UnknownResourceType',
    callback: (eventType: StringHash | string, eventData: UnknownResourceTypeEventData) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'Update',
    callback: (eventType: StringHash | string, eventData: UpdateEventData) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'UpdateSmoothing',
    callback: (eventType: StringHash | string, eventData: UpdateSmoothingEventData) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'UserStat',
    callback: (eventType: StringHash | string, eventData: UserStatEventData) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'ViewBakeShadowMap',
    callback: (eventType: StringHash | string, eventData: ViewBakeShadowMapEventData) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'ViewBuffersReady',
    callback: (eventType: StringHash | string, eventData: ViewBuffersReadyEventData) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'ViewChanged',
    callback: (eventType: StringHash | string, eventData: ViewChangedEventData) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'ViewGlobalShaderParameters',
    callback: (
      eventType: StringHash | string,
      eventData: ViewGlobalShaderParametersEventData,
    ) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'VisibleChanged',
    callback: (eventType: StringHash | string, eventData: VisibleChangedEventData) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'VoxelAssemblyMemberDetached',
    callback: (
      eventType: StringHash | string,
      eventData: VoxelAssemblyMemberDetachedEventData,
    ) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'VoxelAssemblyRootChanged',
    callback: (
      eventType: StringHash | string,
      eventData: VoxelAssemblyRootChangedEventData,
    ) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'VoxelContact',
    callback: (eventType: StringHash | string, eventData: VoxelContactEventData) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'VoxelContentReady',
    callback: (eventType: StringHash | string, eventData: VoxelContentReadyEventData) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'VoxelDamaged',
    callback: (eventType: StringHash | string, eventData: VoxelDamagedEventData) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'VoxelFragmentFrozen',
    callback: (eventType: StringHash | string, eventData: VoxelFragmentFrozenEventData) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'VoxelInitialSyncFinished',
    callback: (
      eventType: StringHash | string,
      eventData: VoxelInitialSyncFinishedEventData,
    ) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'VoxelSevered',
    callback: (eventType: StringHash | string, eventData: VoxelSeveredEventData) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'VoxelSyncFailed',
    callback: (eventType: StringHash | string, eventData: VoxelSyncFailedEventData) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'WindowClosed',
    callback: (eventType: StringHash | string, eventData: WindowClosedEventData) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'WindowPos',
    callback: (eventType: StringHash | string, eventData: WindowPosEventData) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'WorldPartitionReady',
    callback: (eventType: StringHash | string, eventData: WorldPartitionReadyEventData) => void,
  ): void
  function SubscribeToEvent(eventName: unknown, functionOrFunctionName: unknown): void
  function SubscribeToEvent(
    sender: Object,
    eventName: string,
    functionOrFunctionName:
      ((eventType: StringHash | string, eventData: VariantMap) => void) | string,
  ): void
  function SubscribeToEvent(
    sender: Object,
    eventName: 'AnimationAllStoppingEvent',
    callback: (
      eventType: StringHash | string,
      eventData: AnimationAllStoppingEventEventData,
    ) => void,
  ): void
  function SubscribeToEvent(
    sender: Object,
    eventName: 'AnimationControllerPostUpdate',
    callback: (
      eventType: StringHash | string,
      eventData: AnimationControllerPostUpdateEventData,
    ) => void,
  ): void
  function SubscribeToEvent(
    sender: Object,
    eventName: 'AnimationControllerPreUpdate',
    callback: (
      eventType: StringHash | string,
      eventData: AnimationControllerPreUpdateEventData,
    ) => void,
  ): void
  function SubscribeToEvent(
    sender: Object,
    eventName: 'AnimationFinished',
    callback: (eventType: StringHash | string, eventData: AnimationFinishedEventData) => void,
  ): void
  function SubscribeToEvent(
    sender: Object,
    eventName: 'AnimationFinishedEventEx',
    callback: (
      eventType: StringHash | string,
      eventData: AnimationFinishedEventExEventData,
    ) => void,
  ): void
  function SubscribeToEvent(
    sender: Object,
    eventName: 'AnimationSuppressedEvent',
    callback: (
      eventType: StringHash | string,
      eventData: AnimationSuppressedEventEventData,
    ) => void,
  ): void
  function SubscribeToEvent(
    sender: Object,
    eventName: 'AnimationTrigger',
    callback: (eventType: StringHash | string, eventData: AnimationTriggerEventData) => void,
  ): void
  function SubscribeToEvent(
    sender: Object,
    eventName: 'AnimationUpdate',
    callback: (eventType: StringHash | string, eventData: AnimationUpdateEventData) => void,
  ): void
  function SubscribeToEvent(
    sender: Object,
    eventName: 'AppDidEnterBackground',
    callback: (eventType: StringHash | string, eventData: AppDidEnterBackgroundEventData) => void,
  ): void
  function SubscribeToEvent(
    sender: Object,
    eventName: 'AppDidEnterForebackground',
    callback: (
      eventType: StringHash | string,
      eventData: AppDidEnterForebackgroundEventData,
    ) => void,
  ): void
  function SubscribeToEvent(
    sender: Object,
    eventName: 'AppLowMemory',
    callback: (eventType: StringHash | string, eventData: AppLowMemoryEventData) => void,
  ): void
  function SubscribeToEvent(
    sender: Object,
    eventName: 'AppTerminating',
    callback: (eventType: StringHash | string, eventData: AppTerminatingEventData) => void,
  ): void
  function SubscribeToEvent(
    sender: Object,
    eventName: 'AppWillEnterBackground',
    callback: (eventType: StringHash | string, eventData: AppWillEnterBackgroundEventData) => void,
  ): void
  function SubscribeToEvent(
    sender: Object,
    eventName: 'AppWillEnterForeground',
    callback: (eventType: StringHash | string, eventData: AppWillEnterForegroundEventData) => void,
  ): void
  function SubscribeToEvent(
    sender: Object,
    eventName: 'AsyncExecFinished',
    callback: (eventType: StringHash | string, eventData: AsyncExecFinishedEventData) => void,
  ): void
  function SubscribeToEvent(
    sender: Object,
    eventName: 'AsyncLoadFinished',
    callback: (eventType: StringHash | string, eventData: AsyncLoadFinishedEventData) => void,
  ): void
  function SubscribeToEvent(
    sender: Object,
    eventName: 'AsyncLoadProgress',
    callback: (eventType: StringHash | string, eventData: AsyncLoadProgressEventData) => void,
  ): void
  function SubscribeToEvent(
    sender: Object,
    eventName: 'AttributeAnimationAdded',
    callback: (eventType: StringHash | string, eventData: AttributeAnimationAddedEventData) => void,
  ): void
  function SubscribeToEvent(
    sender: Object,
    eventName: 'AttributeAnimationRemoved',
    callback: (
      eventType: StringHash | string,
      eventData: AttributeAnimationRemovedEventData,
    ) => void,
  ): void
  function SubscribeToEvent(
    sender: Object,
    eventName: 'AttributeAnimationUpdate',
    callback: (
      eventType: StringHash | string,
      eventData: AttributeAnimationUpdateEventData,
    ) => void,
  ): void
  function SubscribeToEvent(
    sender: Object,
    eventName: 'BeforeBeginFrame',
    callback: (eventType: StringHash | string, eventData: BeforeBeginFrameEventData) => void,
  ): void
  function SubscribeToEvent(
    sender: Object,
    eventName: 'BeforeRestartGame',
    callback: (eventType: StringHash | string, eventData: BeforeRestartGameEventData) => void,
  ): void
  function SubscribeToEvent(
    sender: Object,
    eventName: 'BeginAllViewRender',
    callback: (eventType: StringHash | string, eventData: BeginAllViewRenderEventData) => void,
  ): void
  function SubscribeToEvent(
    sender: Object,
    eventName: 'BeginFrame',
    callback: (eventType: StringHash | string, eventData: BeginFrameEventData) => void,
  ): void
  function SubscribeToEvent(
    sender: Object,
    eventName: 'BeginRendering',
    callback: (eventType: StringHash | string, eventData: BeginRenderingEventData) => void,
  ): void
  function SubscribeToEvent(
    sender: Object,
    eventName: 'BeginReplayFrame',
    callback: (eventType: StringHash | string, eventData: BeginReplayFrameEventData) => void,
  ): void
  function SubscribeToEvent(
    sender: Object,
    eventName: 'BeginViewRender',
    callback: (eventType: StringHash | string, eventData: BeginViewRenderEventData) => void,
  ): void
  function SubscribeToEvent(
    sender: Object,
    eventName: 'BeginViewUpdate',
    callback: (eventType: StringHash | string, eventData: BeginViewUpdateEventData) => void,
  ): void
  function SubscribeToEvent(
    sender: Object,
    eventName: 'BoneHierarchyCreated',
    callback: (eventType: StringHash | string, eventData: BoneHierarchyCreatedEventData) => void,
  ): void
  function SubscribeToEvent(
    sender: Object,
    eventName: 'ChangeLanguage',
    callback: (eventType: StringHash | string, eventData: ChangeLanguageEventData) => void,
  ): void
  function SubscribeToEvent(
    sender: Object,
    eventName: 'Click',
    callback: (eventType: StringHash | string, eventData: ClickEventData) => void,
  ): void
  function SubscribeToEvent(
    sender: Object,
    eventName: 'ClickEnd',
    callback: (eventType: StringHash | string, eventData: ClickEndEventData) => void,
  ): void
  function SubscribeToEvent(
    sender: Object,
    eventName: 'ClientConnected',
    callback: (eventType: StringHash | string, eventData: ClientConnectedEventData) => void,
  ): void
  function SubscribeToEvent(
    sender: Object,
    eventName: 'ClientDisconnected',
    callback: (eventType: StringHash | string, eventData: ClientDisconnectedEventData) => void,
  ): void
  function SubscribeToEvent(
    sender: Object,
    eventName: 'ClientIdentity',
    callback: (eventType: StringHash | string, eventData: ClientIdentityEventData) => void,
  ): void
  function SubscribeToEvent(
    sender: Object,
    eventName: 'ClientIdentityAccepted',
    callback: (eventType: StringHash | string, eventData: ClientIdentityAcceptedEventData) => void,
  ): void
  function SubscribeToEvent(
    sender: Object,
    eventName: 'ClientSceneLoaded',
    callback: (eventType: StringHash | string, eventData: ClientSceneLoadedEventData) => void,
  ): void
  function SubscribeToEvent(
    sender: Object,
    eventName: 'ComponentAdded',
    callback: (eventType: StringHash | string, eventData: ComponentAddedEventData) => void,
  ): void
  function SubscribeToEvent(
    sender: Object,
    eventName: 'ComponentCloned',
    callback: (eventType: StringHash | string, eventData: ComponentClonedEventData) => void,
  ): void
  function SubscribeToEvent(
    sender: Object,
    eventName: 'ComponentEnabledChanged',
    callback: (eventType: StringHash | string, eventData: ComponentEnabledChangedEventData) => void,
  ): void
  function SubscribeToEvent(
    sender: Object,
    eventName: 'ComponentRemoved',
    callback: (eventType: StringHash | string, eventData: ComponentRemovedEventData) => void,
  ): void
  function SubscribeToEvent(
    sender: Object,
    eventName: 'ComputeDispatchFailed',
    callback: (eventType: StringHash | string, eventData: ComputeDispatchFailedEventData) => void,
  ): void
  function SubscribeToEvent(
    sender: Object,
    eventName: 'ConnectFailed',
    callback: (eventType: StringHash | string, eventData: ConnectFailedEventData) => void,
  ): void
  function SubscribeToEvent(
    sender: Object,
    eventName: 'ConsoleCommand',
    callback: (eventType: StringHash | string, eventData: ConsoleCommandEventData) => void,
  ): void
  function SubscribeToEvent(
    sender: Object,
    eventName: 'CrowdAgentFailure',
    callback: (eventType: StringHash | string, eventData: CrowdAgentFailureEventData) => void,
  ): void
  function SubscribeToEvent(
    sender: Object,
    eventName: 'CrowdAgentFormation',
    callback: (eventType: StringHash | string, eventData: CrowdAgentFormationEventData) => void,
  ): void
  function SubscribeToEvent(
    sender: Object,
    eventName: 'CrowdAgentNodeFailure',
    callback: (eventType: StringHash | string, eventData: CrowdAgentNodeFailureEventData) => void,
  ): void
  function SubscribeToEvent(
    sender: Object,
    eventName: 'CrowdAgentNodeFormation',
    callback: (eventType: StringHash | string, eventData: CrowdAgentNodeFormationEventData) => void,
  ): void
  function SubscribeToEvent(
    sender: Object,
    eventName: 'CrowdAgentNodeReposition',
    callback: (
      eventType: StringHash | string,
      eventData: CrowdAgentNodeRepositionEventData,
    ) => void,
  ): void
  function SubscribeToEvent(
    sender: Object,
    eventName: 'CrowdAgentNodeStateChanged',
    callback: (
      eventType: StringHash | string,
      eventData: CrowdAgentNodeStateChangedEventData,
    ) => void,
  ): void
  function SubscribeToEvent(
    sender: Object,
    eventName: 'CrowdAgentReposition',
    callback: (eventType: StringHash | string, eventData: CrowdAgentRepositionEventData) => void,
  ): void
  function SubscribeToEvent(
    sender: Object,
    eventName: 'CrowdAgentStateChanged',
    callback: (eventType: StringHash | string, eventData: CrowdAgentStateChangedEventData) => void,
  ): void
  function SubscribeToEvent(
    sender: Object,
    eventName: 'CustomValue',
    callback: (eventType: StringHash | string, eventData: CustomValueEventData) => void,
  ): void
  function SubscribeToEvent(
    sender: Object,
    eventName: 'DbCursor',
    callback: (eventType: StringHash | string, eventData: DbCursorEventData) => void,
  ): void
  function SubscribeToEvent(
    sender: Object,
    eventName: 'Defocused',
    callback: (eventType: StringHash | string, eventData: DefocusedEventData) => void,
  ): void
  function SubscribeToEvent(
    sender: Object,
    eventName: 'DeviceLost',
    callback: (eventType: StringHash | string, eventData: DeviceLostEventData) => void,
  ): void
  function SubscribeToEvent(
    sender: Object,
    eventName: 'DeviceReset',
    callback: (eventType: StringHash | string, eventData: DeviceResetEventData) => void,
  ): void
  function SubscribeToEvent(
    sender: Object,
    eventName: 'DiskQuotaExceeded',
    callback: (eventType: StringHash | string, eventData: DiskQuotaExceededEventData) => void,
  ): void
  function SubscribeToEvent(
    sender: Object,
    eventName: 'DoubleClick',
    callback: (eventType: StringHash | string, eventData: DoubleClickEventData) => void,
  ): void
  function SubscribeToEvent(
    sender: Object,
    eventName: 'DragBegin',
    callback: (eventType: StringHash | string, eventData: DragBeginEventData) => void,
  ): void
  function SubscribeToEvent(
    sender: Object,
    eventName: 'DragCancel',
    callback: (eventType: StringHash | string, eventData: DragCancelEventData) => void,
  ): void
  function SubscribeToEvent(
    sender: Object,
    eventName: 'DragDropFinish',
    callback: (eventType: StringHash | string, eventData: DragDropFinishEventData) => void,
  ): void
  function SubscribeToEvent(
    sender: Object,
    eventName: 'DragDropTest',
    callback: (eventType: StringHash | string, eventData: DragDropTestEventData) => void,
  ): void
  function SubscribeToEvent(
    sender: Object,
    eventName: 'DragEnd',
    callback: (eventType: StringHash | string, eventData: DragEndEventData) => void,
  ): void
  function SubscribeToEvent(
    sender: Object,
    eventName: 'DragMove',
    callback: (eventType: StringHash | string, eventData: DragMoveEventData) => void,
  ): void
  function SubscribeToEvent(
    sender: Object,
    eventName: 'DrawableBatchesChanged',
    callback: (eventType: StringHash | string, eventData: DrawableBatchesChangedEventData) => void,
  ): void
  function SubscribeToEvent(
    sender: Object,
    eventName: 'DropFile',
    callback: (eventType: StringHash | string, eventData: DropFileEventData) => void,
  ): void
  function SubscribeToEvent(
    sender: Object,
    eventName: 'DumpTest',
    callback: (eventType: StringHash | string, eventData: DumpTestEventData) => void,
  ): void
  function SubscribeToEvent(
    sender: Object,
    eventName: 'ElementAdded',
    callback: (eventType: StringHash | string, eventData: ElementAddedEventData) => void,
  ): void
  function SubscribeToEvent(
    sender: Object,
    eventName: 'ElementRemoved',
    callback: (eventType: StringHash | string, eventData: ElementRemovedEventData) => void,
  ): void
  function SubscribeToEvent(
    sender: Object,
    eventName: 'EndAllViewsRender',
    callback: (eventType: StringHash | string, eventData: EndAllViewsRenderEventData) => void,
  ): void
  function SubscribeToEvent(
    sender: Object,
    eventName: 'EndFrame',
    callback: (eventType: StringHash | string, eventData: EndFrameEventData) => void,
  ): void
  function SubscribeToEvent(
    sender: Object,
    eventName: 'EndRendering',
    callback: (eventType: StringHash | string, eventData: EndRenderingEventData) => void,
  ): void
  function SubscribeToEvent(
    sender: Object,
    eventName: 'EndViewRender',
    callback: (eventType: StringHash | string, eventData: EndViewRenderEventData) => void,
  ): void
  function SubscribeToEvent(
    sender: Object,
    eventName: 'EndViewUpdate',
    callback: (eventType: StringHash | string, eventData: EndViewUpdateEventData) => void,
  ): void
  function SubscribeToEvent(
    sender: Object,
    eventName: 'ExitRequested',
    callback: (eventType: StringHash | string, eventData: ExitRequestedEventData) => void,
  ): void
  function SubscribeToEvent(
    sender: Object,
    eventName: 'FileChanged',
    callback: (eventType: StringHash | string, eventData: FileChangedEventData) => void,
  ): void
  function SubscribeToEvent(
    sender: Object,
    eventName: 'FileSelected',
    callback: (eventType: StringHash | string, eventData: FileSelectedEventData) => void,
  ): void
  function SubscribeToEvent(
    sender: Object,
    eventName: 'FinishResources',
    callback: (eventType: StringHash | string, eventData: FinishResourcesEventData) => void,
  ): void
  function SubscribeToEvent(
    sender: Object,
    eventName: 'FocusChanged',
    callback: (eventType: StringHash | string, eventData: FocusChangedEventData) => void,
  ): void
  function SubscribeToEvent(
    sender: Object,
    eventName: 'Focused',
    callback: (eventType: StringHash | string, eventData: FocusedEventData) => void,
  ): void
  function SubscribeToEvent(
    sender: Object,
    eventName: 'FrameIdle',
    callback: (eventType: StringHash | string, eventData: FrameIdleEventData) => void,
  ): void
  function SubscribeToEvent(
    sender: Object,
    eventName: 'GPUHandleChanged',
    callback: (eventType: StringHash | string, eventData: GPUHandleChangedEventData) => void,
  ): void
  function SubscribeToEvent(
    sender: Object,
    eventName: 'GameSessionStarted',
    callback: (eventType: StringHash | string, eventData: GameSessionStartedEventData) => void,
  ): void
  function SubscribeToEvent(
    sender: Object,
    eventName: 'GestureInput',
    callback: (eventType: StringHash | string, eventData: GestureInputEventData) => void,
  ): void
  function SubscribeToEvent(
    sender: Object,
    eventName: 'GestureRecorded',
    callback: (eventType: StringHash | string, eventData: GestureRecordedEventData) => void,
  ): void
  function SubscribeToEvent(
    sender: Object,
    eventName: 'HoverBegin',
    callback: (eventType: StringHash | string, eventData: HoverBeginEventData) => void,
  ): void
  function SubscribeToEvent(
    sender: Object,
    eventName: 'HoverEnd',
    callback: (eventType: StringHash | string, eventData: HoverEndEventData) => void,
  ): void
  function SubscribeToEvent(
    sender: Object,
    eventName: 'IKEffectorTargetChanged',
    callback: (eventType: StringHash | string, eventData: IKEffectorTargetChangedEventData) => void,
  ): void
  function SubscribeToEvent(
    sender: Object,
    eventName: 'InputBegin',
    callback: (eventType: StringHash | string, eventData: InputBeginEventData) => void,
  ): void
  function SubscribeToEvent(
    sender: Object,
    eventName: 'InputEnd',
    callback: (eventType: StringHash | string, eventData: InputEndEventData) => void,
  ): void
  function SubscribeToEvent(
    sender: Object,
    eventName: 'InputFocus',
    callback: (eventType: StringHash | string, eventData: InputFocusEventData) => void,
  ): void
  function SubscribeToEvent(
    sender: Object,
    eventName: 'InputReset',
    callback: (eventType: StringHash | string, eventData: InputResetEventData) => void,
  ): void
  function SubscribeToEvent(
    sender: Object,
    eventName: 'InterceptNetworkUpdate',
    callback: (eventType: StringHash | string, eventData: InterceptNetworkUpdateEventData) => void,
  ): void
  function SubscribeToEvent(
    sender: Object,
    eventName: 'ItemClicked',
    callback: (eventType: StringHash | string, eventData: ItemClickedEventData) => void,
  ): void
  function SubscribeToEvent(
    sender: Object,
    eventName: 'ItemDeselected',
    callback: (eventType: StringHash | string, eventData: ItemDeselectedEventData) => void,
  ): void
  function SubscribeToEvent(
    sender: Object,
    eventName: 'ItemDoubleClicked',
    callback: (eventType: StringHash | string, eventData: ItemDoubleClickedEventData) => void,
  ): void
  function SubscribeToEvent(
    sender: Object,
    eventName: 'ItemSelected',
    callback: (eventType: StringHash | string, eventData: ItemSelectedEventData) => void,
  ): void
  function SubscribeToEvent(
    sender: Object,
    eventName: 'JoystickAxisMove',
    callback: (eventType: StringHash | string, eventData: JoystickAxisMoveEventData) => void,
  ): void
  function SubscribeToEvent(
    sender: Object,
    eventName: 'JoystickButtonDown',
    callback: (eventType: StringHash | string, eventData: JoystickButtonDownEventData) => void,
  ): void
  function SubscribeToEvent(
    sender: Object,
    eventName: 'JoystickButtonUp',
    callback: (eventType: StringHash | string, eventData: JoystickButtonUpEventData) => void,
  ): void
  function SubscribeToEvent(
    sender: Object,
    eventName: 'JoystickConnected',
    callback: (eventType: StringHash | string, eventData: JoystickConnectedEventData) => void,
  ): void
  function SubscribeToEvent(
    sender: Object,
    eventName: 'JoystickDisconnected',
    callback: (eventType: StringHash | string, eventData: JoystickDisconnectedEventData) => void,
  ): void
  function SubscribeToEvent(
    sender: Object,
    eventName: 'JoystickHatMove',
    callback: (eventType: StringHash | string, eventData: JoystickHatMoveEventData) => void,
  ): void
  function SubscribeToEvent(
    sender: Object,
    eventName: 'KeyDown',
    callback: (eventType: StringHash | string, eventData: KeyDownEventData) => void,
  ): void
  function SubscribeToEvent(
    sender: Object,
    eventName: 'KeyUp',
    callback: (eventType: StringHash | string, eventData: KeyUpEventData) => void,
  ): void
  function SubscribeToEvent(
    sender: Object,
    eventName: 'LayoutUpdated',
    callback: (eventType: StringHash | string, eventData: LayoutUpdatedEventData) => void,
  ): void
  function SubscribeToEvent(
    sender: Object,
    eventName: 'LoadFailed',
    callback: (eventType: StringHash | string, eventData: LoadFailedEventData) => void,
  ): void
  function SubscribeToEvent(
    sender: Object,
    eventName: 'LogMessage',
    callback: (eventType: StringHash | string, eventData: LogMessageEventData) => void,
  ): void
  function SubscribeToEvent(
    sender: Object,
    eventName: 'MenuSelected',
    callback: (eventType: StringHash | string, eventData: MenuSelectedEventData) => void,
  ): void
  function SubscribeToEvent(
    sender: Object,
    eventName: 'MergeLight',
    callback: (eventType: StringHash | string, eventData: MergeLightEventData) => void,
  ): void
  function SubscribeToEvent(
    sender: Object,
    eventName: 'MessageACK',
    callback: (eventType: StringHash | string, eventData: MessageACKEventData) => void,
  ): void
  function SubscribeToEvent(
    sender: Object,
    eventName: 'ModalChanged',
    callback: (eventType: StringHash | string, eventData: ModalChangedEventData) => void,
  ): void
  function SubscribeToEvent(
    sender: Object,
    eventName: 'MouseButtonDown',
    callback: (eventType: StringHash | string, eventData: MouseButtonDownEventData) => void,
  ): void
  function SubscribeToEvent(
    sender: Object,
    eventName: 'MouseButtonUp',
    callback: (eventType: StringHash | string, eventData: MouseButtonUpEventData) => void,
  ): void
  function SubscribeToEvent(
    sender: Object,
    eventName: 'MouseModeChanged',
    callback: (eventType: StringHash | string, eventData: MouseModeChangedEventData) => void,
  ): void
  function SubscribeToEvent(
    sender: Object,
    eventName: 'MouseMove',
    callback: (eventType: StringHash | string, eventData: MouseMoveEventData) => void,
  ): void
  function SubscribeToEvent(
    sender: Object,
    eventName: 'MouseVisibleChanged',
    callback: (eventType: StringHash | string, eventData: MouseVisibleChangedEventData) => void,
  ): void
  function SubscribeToEvent(
    sender: Object,
    eventName: 'MouseWheel',
    callback: (eventType: StringHash | string, eventData: MouseWheelEventData) => void,
  ): void
  function SubscribeToEvent(
    sender: Object,
    eventName: 'MultiGesture',
    callback: (eventType: StringHash | string, eventData: MultiGestureEventData) => void,
  ): void
  function SubscribeToEvent(
    sender: Object,
    eventName: 'NameChanged',
    callback: (eventType: StringHash | string, eventData: NameChangedEventData) => void,
  ): void
  function SubscribeToEvent(
    sender: Object,
    eventName: 'NanoVGRender',
    callback: (eventType: StringHash | string, eventData: NanoVGRenderEventData) => void,
  ): void
  function SubscribeToEvent(
    sender: Object,
    eventName: 'NavigationAllTilesRemoved',
    callback: (
      eventType: StringHash | string,
      eventData: NavigationAllTilesRemovedEventData,
    ) => void,
  ): void
  function SubscribeToEvent(
    sender: Object,
    eventName: 'NavigationAreaRebuilt',
    callback: (eventType: StringHash | string, eventData: NavigationAreaRebuiltEventData) => void,
  ): void
  function SubscribeToEvent(
    sender: Object,
    eventName: 'NavigationMeshRebuilt',
    callback: (eventType: StringHash | string, eventData: NavigationMeshRebuiltEventData) => void,
  ): void
  function SubscribeToEvent(
    sender: Object,
    eventName: 'NavigationObstacleAdded',
    callback: (eventType: StringHash | string, eventData: NavigationObstacleAddedEventData) => void,
  ): void
  function SubscribeToEvent(
    sender: Object,
    eventName: 'NavigationObstacleRemoved',
    callback: (
      eventType: StringHash | string,
      eventData: NavigationObstacleRemovedEventData,
    ) => void,
  ): void
  function SubscribeToEvent(
    sender: Object,
    eventName: 'NavigationTileAdded',
    callback: (eventType: StringHash | string, eventData: NavigationTileAddedEventData) => void,
  ): void
  function SubscribeToEvent(
    sender: Object,
    eventName: 'NavigationTileRemoved',
    callback: (eventType: StringHash | string, eventData: NavigationTileRemovedEventData) => void,
  ): void
  function SubscribeToEvent(
    sender: Object,
    eventName: 'NetworkBanned',
    callback: (eventType: StringHash | string, eventData: NetworkBannedEventData) => void,
  ): void
  function SubscribeToEvent(
    sender: Object,
    eventName: 'NetworkHostDiscovered',
    callback: (eventType: StringHash | string, eventData: NetworkHostDiscoveredEventData) => void,
  ): void
  function SubscribeToEvent(
    sender: Object,
    eventName: 'NetworkInvalidPassword',
    callback: (eventType: StringHash | string, eventData: NetworkInvalidPasswordEventData) => void,
  ): void
  function SubscribeToEvent(
    sender: Object,
    eventName: 'NetworkMessage',
    callback: (eventType: StringHash | string, eventData: NetworkMessageEventData) => void,
  ): void
  function SubscribeToEvent(
    sender: Object,
    eventName: 'NetworkNatMasterConnectionFailed',
    callback: (
      eventType: StringHash | string,
      eventData: NetworkNatMasterConnectionFailedEventData,
    ) => void,
  ): void
  function SubscribeToEvent(
    sender: Object,
    eventName: 'NetworkNatMasterConnectionSucceeded',
    callback: (
      eventType: StringHash | string,
      eventData: NetworkNatMasterConnectionSucceededEventData,
    ) => void,
  ): void
  function SubscribeToEvent(
    sender: Object,
    eventName: 'NetworkNatPunchtroughFailed',
    callback: (
      eventType: StringHash | string,
      eventData: NetworkNatPunchtroughFailedEventData,
    ) => void,
  ): void
  function SubscribeToEvent(
    sender: Object,
    eventName: 'NetworkNatPunchtroughSucceeded',
    callback: (
      eventType: StringHash | string,
      eventData: NetworkNatPunchtroughSucceededEventData,
    ) => void,
  ): void
  function SubscribeToEvent(
    sender: Object,
    eventName: 'NetworkReconnected',
    callback: (eventType: StringHash | string, eventData: NetworkReconnectedEventData) => void,
  ): void
  function SubscribeToEvent(
    sender: Object,
    eventName: 'NetworkReconnecting',
    callback: (eventType: StringHash | string, eventData: NetworkReconnectingEventData) => void,
  ): void
  function SubscribeToEvent(
    sender: Object,
    eventName: 'NetworkSceneLoadFailed',
    callback: (eventType: StringHash | string, eventData: NetworkSceneLoadFailedEventData) => void,
  ): void
  function SubscribeToEvent(
    sender: Object,
    eventName: 'NetworkUpdate',
    callback: (eventType: StringHash | string, eventData: NetworkUpdateEventData) => void,
  ): void
  function SubscribeToEvent(
    sender: Object,
    eventName: 'NetworkUpdateSent',
    callback: (eventType: StringHash | string, eventData: NetworkUpdateSentEventData) => void,
  ): void
  function SubscribeToEvent(
    sender: Object,
    eventName: 'NodeAdded',
    callback: (eventType: StringHash | string, eventData: NodeAddedEventData) => void,
  ): void
  function SubscribeToEvent(
    sender: Object,
    eventName: 'NodeBeginContact2D',
    callback: (eventType: StringHash | string, eventData: NodeBeginContact2DEventData) => void,
  ): void
  function SubscribeToEvent(
    sender: Object,
    eventName: 'NodeCloned',
    callback: (eventType: StringHash | string, eventData: NodeClonedEventData) => void,
  ): void
  function SubscribeToEvent(
    sender: Object,
    eventName: 'NodeCollision',
    callback: (eventType: StringHash | string, eventData: NodeCollisionEventData) => void,
  ): void
  function SubscribeToEvent(
    sender: Object,
    eventName: 'NodeCollisionEnd',
    callback: (eventType: StringHash | string, eventData: NodeCollisionEndEventData) => void,
  ): void
  function SubscribeToEvent(
    sender: Object,
    eventName: 'NodeCollisionStart',
    callback: (eventType: StringHash | string, eventData: NodeCollisionStartEventData) => void,
  ): void
  function SubscribeToEvent(
    sender: Object,
    eventName: 'NodeEnabledChanged',
    callback: (eventType: StringHash | string, eventData: NodeEnabledChangedEventData) => void,
  ): void
  function SubscribeToEvent(
    sender: Object,
    eventName: 'NodeEndContact2D',
    callback: (eventType: StringHash | string, eventData: NodeEndContact2DEventData) => void,
  ): void
  function SubscribeToEvent(
    sender: Object,
    eventName: 'NodeNameChanged',
    callback: (eventType: StringHash | string, eventData: NodeNameChangedEventData) => void,
  ): void
  function SubscribeToEvent(
    sender: Object,
    eventName: 'NodeRemoved',
    callback: (eventType: StringHash | string, eventData: NodeRemovedEventData) => void,
  ): void
  function SubscribeToEvent(
    sender: Object,
    eventName: 'NodeTagAdded',
    callback: (eventType: StringHash | string, eventData: NodeTagAddedEventData) => void,
  ): void
  function SubscribeToEvent(
    sender: Object,
    eventName: 'NodeTagRemoved',
    callback: (eventType: StringHash | string, eventData: NodeTagRemovedEventData) => void,
  ): void
  function SubscribeToEvent(
    sender: Object,
    eventName: 'NodeUpdateContact2D',
    callback: (eventType: StringHash | string, eventData: NodeUpdateContact2DEventData) => void,
  ): void
  function SubscribeToEvent(
    sender: Object,
    eventName: 'OrientationChanged',
    callback: (eventType: StringHash | string, eventData: OrientationChangedEventData) => void,
  ): void
  function SubscribeToEvent(
    sender: Object,
    eventName: 'ParticleEffectFinished',
    callback: (eventType: StringHash | string, eventData: ParticleEffectFinishedEventData) => void,
  ): void
  function SubscribeToEvent(
    sender: Object,
    eventName: 'ParticlesDuration',
    callback: (eventType: StringHash | string, eventData: ParticlesDurationEventData) => void,
  ): void
  function SubscribeToEvent(
    sender: Object,
    eventName: 'ParticlesEnd',
    callback: (eventType: StringHash | string, eventData: ParticlesEndEventData) => void,
  ): void
  function SubscribeToEvent(
    sender: Object,
    eventName: 'PhysicsBeginContact2D',
    callback: (eventType: StringHash | string, eventData: PhysicsBeginContact2DEventData) => void,
  ): void
  function SubscribeToEvent(
    sender: Object,
    eventName: 'PhysicsCollision',
    callback: (eventType: StringHash | string, eventData: PhysicsCollisionEventData) => void,
  ): void
  function SubscribeToEvent(
    sender: Object,
    eventName: 'PhysicsCollisionEnd',
    callback: (eventType: StringHash | string, eventData: PhysicsCollisionEndEventData) => void,
  ): void
  function SubscribeToEvent(
    sender: Object,
    eventName: 'PhysicsCollisionStart',
    callback: (eventType: StringHash | string, eventData: PhysicsCollisionStartEventData) => void,
  ): void
  function SubscribeToEvent(
    sender: Object,
    eventName: 'PhysicsEndContact2D',
    callback: (eventType: StringHash | string, eventData: PhysicsEndContact2DEventData) => void,
  ): void
  function SubscribeToEvent(
    sender: Object,
    eventName: 'PhysicsMotionStates',
    callback: (eventType: StringHash | string, eventData: PhysicsMotionStatesEventData) => void,
  ): void
  function SubscribeToEvent(
    sender: Object,
    eventName: 'PhysicsPostStep',
    callback: (eventType: StringHash | string, eventData: PhysicsPostStepEventData) => void,
  ): void
  function SubscribeToEvent(
    sender: Object,
    eventName: 'PhysicsPreStep',
    callback: (eventType: StringHash | string, eventData: PhysicsPreStepEventData) => void,
  ): void
  function SubscribeToEvent(
    sender: Object,
    eventName: 'PhysicsUpdateContact2D',
    callback: (eventType: StringHash | string, eventData: PhysicsUpdateContact2DEventData) => void,
  ): void
  function SubscribeToEvent(
    sender: Object,
    eventName: 'PlayerSessionDisconnected',
    callback: (
      eventType: StringHash | string,
      eventData: PlayerSessionDisconnectedEventData,
    ) => void,
  ): void
  function SubscribeToEvent(
    sender: Object,
    eventName: 'PlayerSessionJoined',
    callback: (eventType: StringHash | string, eventData: PlayerSessionJoinedEventData) => void,
  ): void
  function SubscribeToEvent(
    sender: Object,
    eventName: 'PlayerSessionLeft',
    callback: (eventType: StringHash | string, eventData: PlayerSessionLeftEventData) => void,
  ): void
  function SubscribeToEvent(
    sender: Object,
    eventName: 'PlayerSessionReconnected',
    callback: (
      eventType: StringHash | string,
      eventData: PlayerSessionReconnectedEventData,
    ) => void,
  ): void
  function SubscribeToEvent(
    sender: Object,
    eventName: 'Positioned',
    callback: (eventType: StringHash | string, eventData: PositionedEventData) => void,
  ): void
  function SubscribeToEvent(
    sender: Object,
    eventName: 'PostPreRenderUI',
    callback: (eventType: StringHash | string, eventData: PostPreRenderUIEventData) => void,
  ): void
  function SubscribeToEvent(
    sender: Object,
    eventName: 'PostRenderUI',
    callback: (eventType: StringHash | string, eventData: PostRenderUIEventData) => void,
  ): void
  function SubscribeToEvent(
    sender: Object,
    eventName: 'PostRenderUpdate',
    callback: (eventType: StringHash | string, eventData: PostRenderUpdateEventData) => void,
  ): void
  function SubscribeToEvent(
    sender: Object,
    eventName: 'PostUpdate',
    callback: (eventType: StringHash | string, eventData: PostUpdateEventData) => void,
  ): void
  function SubscribeToEvent(
    sender: Object,
    eventName: 'PreEndFrame',
    callback: (eventType: StringHash | string, eventData: PreEndFrameEventData) => void,
  ): void
  function SubscribeToEvent(
    sender: Object,
    eventName: 'PreRenderUI',
    callback: (eventType: StringHash | string, eventData: PreRenderUIEventData) => void,
  ): void
  function SubscribeToEvent(
    sender: Object,
    eventName: 'PreRenderUpdate',
    callback: (eventType: StringHash | string, eventData: PreRenderUpdateEventData) => void,
  ): void
  function SubscribeToEvent(
    sender: Object,
    eventName: 'Pressed',
    callback: (eventType: StringHash | string, eventData: PressedEventData) => void,
  ): void
  function SubscribeToEvent(
    sender: Object,
    eventName: 'ProgressBarChanged',
    callback: (eventType: StringHash | string, eventData: ProgressBarChangedEventData) => void,
  ): void
  function SubscribeToEvent(
    sender: Object,
    eventName: 'Released',
    callback: (eventType: StringHash | string, eventData: ReleasedEventData) => void,
  ): void
  function SubscribeToEvent(
    sender: Object,
    eventName: 'ReloadFailed',
    callback: (eventType: StringHash | string, eventData: ReloadFailedEventData) => void,
  ): void
  function SubscribeToEvent(
    sender: Object,
    eventName: 'ReloadFinished',
    callback: (eventType: StringHash | string, eventData: ReloadFinishedEventData) => void,
  ): void
  function SubscribeToEvent(
    sender: Object,
    eventName: 'ReloadStarted',
    callback: (eventType: StringHash | string, eventData: ReloadStartedEventData) => void,
  ): void
  function SubscribeToEvent(
    sender: Object,
    eventName: 'RemoteEventData',
    callback: (eventType: StringHash | string, eventData: RemoteEventDataEventData) => void,
  ): void
  function SubscribeToEvent(
    sender: Object,
    eventName: 'RenderPathEvent',
    callback: (eventType: StringHash | string, eventData: RenderPathEventEventData) => void,
  ): void
  function SubscribeToEvent(
    sender: Object,
    eventName: 'RenderQualityApply',
    callback: (eventType: StringHash | string, eventData: RenderQualityApplyEventData) => void,
  ): void
  function SubscribeToEvent(
    sender: Object,
    eventName: 'RenderSurfaceUpdate',
    callback: (eventType: StringHash | string, eventData: RenderSurfaceUpdateEventData) => void,
  ): void
  function SubscribeToEvent(
    sender: Object,
    eventName: 'RenderUpdate',
    callback: (eventType: StringHash | string, eventData: RenderUpdateEventData) => void,
  ): void
  function SubscribeToEvent(
    sender: Object,
    eventName: 'Resized',
    callback: (eventType: StringHash | string, eventData: ResizedEventData) => void,
  ): void
  function SubscribeToEvent(
    sender: Object,
    eventName: 'ResourceBackgroundLoaded',
    callback: (
      eventType: StringHash | string,
      eventData: ResourceBackgroundLoadedEventData,
    ) => void,
  ): void
  function SubscribeToEvent(
    sender: Object,
    eventName: 'ResourceNotFound',
    callback: (eventType: StringHash | string, eventData: ResourceNotFoundEventData) => void,
  ): void
  function SubscribeToEvent(
    sender: Object,
    eventName: 'RuntimeDebuggerSelectionChanged',
    callback: (
      eventType: StringHash | string,
      eventData: RuntimeDebuggerSelectionChangedEventData,
    ) => void,
  ): void
  function SubscribeToEvent(
    sender: Object,
    eventName: 'SDLRawInput',
    callback: (eventType: StringHash | string, eventData: SDLRawInputEventData) => void,
  ): void
  function SubscribeToEvent(
    sender: Object,
    eventName: 'SceneDrawableUpdateFinished',
    callback: (
      eventType: StringHash | string,
      eventData: SceneDrawableUpdateFinishedEventData,
    ) => void,
  ): void
  function SubscribeToEvent(
    sender: Object,
    eventName: 'SceneLoadFinished',
    callback: (eventType: StringHash | string, eventData: SceneLoadFinishedEventData) => void,
  ): void
  function SubscribeToEvent(
    sender: Object,
    eventName: 'ScenePostUpdate',
    callback: (eventType: StringHash | string, eventData: ScenePostUpdateEventData) => void,
  ): void
  function SubscribeToEvent(
    sender: Object,
    eventName: 'SceneSubsystemUpdate',
    callback: (eventType: StringHash | string, eventData: SceneSubsystemUpdateEventData) => void,
  ): void
  function SubscribeToEvent(
    sender: Object,
    eventName: 'SceneUpdate',
    callback: (eventType: StringHash | string, eventData: SceneUpdateEventData) => void,
  ): void
  function SubscribeToEvent(
    sender: Object,
    eventName: 'ScreenMode',
    callback: (eventType: StringHash | string, eventData: ScreenModeEventData) => void,
  ): void
  function SubscribeToEvent(
    sender: Object,
    eventName: 'ScrollBarChanged',
    callback: (eventType: StringHash | string, eventData: ScrollBarChangedEventData) => void,
  ): void
  function SubscribeToEvent(
    sender: Object,
    eventName: 'SelectionChanged',
    callback: (eventType: StringHash | string, eventData: SelectionChangedEventData) => void,
  ): void
  function SubscribeToEvent(
    sender: Object,
    eventName: 'ServerConnected',
    callback: (eventType: StringHash | string, eventData: ServerConnectedEventData) => void,
  ): void
  function SubscribeToEvent(
    sender: Object,
    eventName: 'ServerDisconnected',
    callback: (eventType: StringHash | string, eventData: ServerDisconnectedEventData) => void,
  ): void
  function SubscribeToEvent(
    sender: Object,
    eventName: 'ShaderCompile',
    callback: (eventType: StringHash | string, eventData: ShaderCompileEventData) => void,
  ): void
  function SubscribeToEvent(
    sender: Object,
    eventName: 'ShaderUncompress',
    callback: (eventType: StringHash | string, eventData: ShaderUncompressEventData) => void,
  ): void
  function SubscribeToEvent(
    sender: Object,
    eventName: 'SliderChanged',
    callback: (eventType: StringHash | string, eventData: SliderChangedEventData) => void,
  ): void
  function SubscribeToEvent(
    sender: Object,
    eventName: 'SliderPaged',
    callback: (eventType: StringHash | string, eventData: SliderPagedEventData) => void,
  ): void
  function SubscribeToEvent(
    sender: Object,
    eventName: 'SoundFinished',
    callback: (eventType: StringHash | string, eventData: SoundFinishedEventData) => void,
  ): void
  function SubscribeToEvent(
    sender: Object,
    eventName: 'TargetPositionChanged',
    callback: (eventType: StringHash | string, eventData: TargetPositionChangedEventData) => void,
  ): void
  function SubscribeToEvent(
    sender: Object,
    eventName: 'TargetRotationChanged',
    callback: (eventType: StringHash | string, eventData: TargetRotationChangedEventData) => void,
  ): void
  function SubscribeToEvent(
    sender: Object,
    eventName: 'TemporaryChanged',
    callback: (eventType: StringHash | string, eventData: TemporaryChangedEventData) => void,
  ): void
  function SubscribeToEvent(
    sender: Object,
    eventName: 'TerrainCreated',
    callback: (eventType: StringHash | string, eventData: TerrainCreatedEventData) => void,
  ): void
  function SubscribeToEvent(
    sender: Object,
    eventName: 'TextChanged',
    callback: (eventType: StringHash | string, eventData: TextChangedEventData) => void,
  ): void
  function SubscribeToEvent(
    sender: Object,
    eventName: 'TextEditing',
    callback: (eventType: StringHash | string, eventData: TextEditingEventData) => void,
  ): void
  function SubscribeToEvent(
    sender: Object,
    eventName: 'TextEntry',
    callback: (eventType: StringHash | string, eventData: TextEntryEventData) => void,
  ): void
  function SubscribeToEvent(
    sender: Object,
    eventName: 'TextFinished',
    callback: (eventType: StringHash | string, eventData: TextFinishedEventData) => void,
  ): void
  function SubscribeToEvent(
    sender: Object,
    eventName: 'TextInput',
    callback: (eventType: StringHash | string, eventData: TextInputEventData) => void,
  ): void
  function SubscribeToEvent(
    sender: Object,
    eventName: 'TextureFroamtWarn',
    callback: (eventType: StringHash | string, eventData: TextureFroamtWarnEventData) => void,
  ): void
  function SubscribeToEvent(
    sender: Object,
    eventName: 'Toggled',
    callback: (eventType: StringHash | string, eventData: ToggledEventData) => void,
  ): void
  function SubscribeToEvent(
    sender: Object,
    eventName: 'Touch',
    callback: (eventType: StringHash | string, eventData: TouchEventData) => void,
  ): void
  function SubscribeToEvent(
    sender: Object,
    eventName: 'TouchBegin',
    callback: (eventType: StringHash | string, eventData: TouchBeginEventData) => void,
  ): void
  function SubscribeToEvent(
    sender: Object,
    eventName: 'TouchEnd',
    callback: (eventType: StringHash | string, eventData: TouchEndEventData) => void,
  ): void
  function SubscribeToEvent(
    sender: Object,
    eventName: 'TouchMove',
    callback: (eventType: StringHash | string, eventData: TouchMoveEventData) => void,
  ): void
  function SubscribeToEvent(
    sender: Object,
    eventName: 'TransportConnectFailed',
    callback: (eventType: StringHash | string, eventData: TransportConnectFailedEventData) => void,
  ): void
  function SubscribeToEvent(
    sender: Object,
    eventName: 'TransportConnected',
    callback: (eventType: StringHash | string, eventData: TransportConnectedEventData) => void,
  ): void
  function SubscribeToEvent(
    sender: Object,
    eventName: 'TransportData',
    callback: (eventType: StringHash | string, eventData: TransportDataEventData) => void,
  ): void
  function SubscribeToEvent(
    sender: Object,
    eventName: 'TransportDisconnected',
    callback: (eventType: StringHash | string, eventData: TransportDisconnectedEventData) => void,
  ): void
  function SubscribeToEvent(
    sender: Object,
    eventName: 'UIDropFile',
    callback: (eventType: StringHash | string, eventData: UIDropFileEventData) => void,
  ): void
  function SubscribeToEvent(
    sender: Object,
    eventName: 'UIMouseClick',
    callback: (eventType: StringHash | string, eventData: UIMouseClickEventData) => void,
  ): void
  function SubscribeToEvent(
    sender: Object,
    eventName: 'UIMouseClickEnd',
    callback: (eventType: StringHash | string, eventData: UIMouseClickEndEventData) => void,
  ): void
  function SubscribeToEvent(
    sender: Object,
    eventName: 'UIMouseClickReplay',
    callback: (eventType: StringHash | string, eventData: UIMouseClickReplayEventData) => void,
  ): void
  function SubscribeToEvent(
    sender: Object,
    eventName: 'UIMouseClickReplayPlay',
    callback: (eventType: StringHash | string, eventData: UIMouseClickReplayPlayEventData) => void,
  ): void
  function SubscribeToEvent(
    sender: Object,
    eventName: 'UIMouseClicked',
    callback: (eventType: StringHash | string, eventData: UIMouseClickedEventData) => void,
  ): void
  function SubscribeToEvent(
    sender: Object,
    eventName: 'UIMouseDoubleClick',
    callback: (eventType: StringHash | string, eventData: UIMouseDoubleClickEventData) => void,
  ): void
  function SubscribeToEvent(
    sender: Object,
    eventName: 'UIMouseEnter',
    callback: (eventType: StringHash | string, eventData: UIMouseEnterEventData) => void,
  ): void
  function SubscribeToEvent(
    sender: Object,
    eventName: 'UIMouseLeave',
    callback: (eventType: StringHash | string, eventData: UIMouseLeaveEventData) => void,
  ): void
  function SubscribeToEvent(
    sender: Object,
    eventName: 'UIMouseRealClick',
    callback: (eventType: StringHash | string, eventData: UIMouseRealClickEventData) => void,
  ): void
  function SubscribeToEvent(
    sender: Object,
    eventName: 'UnhandledKey',
    callback: (eventType: StringHash | string, eventData: UnhandledKeyEventData) => void,
  ): void
  function SubscribeToEvent(
    sender: Object,
    eventName: 'UnknownResourceType',
    callback: (eventType: StringHash | string, eventData: UnknownResourceTypeEventData) => void,
  ): void
  function SubscribeToEvent(
    sender: Object,
    eventName: 'Update',
    callback: (eventType: StringHash | string, eventData: UpdateEventData) => void,
  ): void
  function SubscribeToEvent(
    sender: Object,
    eventName: 'UpdateSmoothing',
    callback: (eventType: StringHash | string, eventData: UpdateSmoothingEventData) => void,
  ): void
  function SubscribeToEvent(
    sender: Object,
    eventName: 'UserStat',
    callback: (eventType: StringHash | string, eventData: UserStatEventData) => void,
  ): void
  function SubscribeToEvent(
    sender: Object,
    eventName: 'ViewBakeShadowMap',
    callback: (eventType: StringHash | string, eventData: ViewBakeShadowMapEventData) => void,
  ): void
  function SubscribeToEvent(
    sender: Object,
    eventName: 'ViewBuffersReady',
    callback: (eventType: StringHash | string, eventData: ViewBuffersReadyEventData) => void,
  ): void
  function SubscribeToEvent(
    sender: Object,
    eventName: 'ViewChanged',
    callback: (eventType: StringHash | string, eventData: ViewChangedEventData) => void,
  ): void
  function SubscribeToEvent(
    sender: Object,
    eventName: 'ViewGlobalShaderParameters',
    callback: (
      eventType: StringHash | string,
      eventData: ViewGlobalShaderParametersEventData,
    ) => void,
  ): void
  function SubscribeToEvent(
    sender: Object,
    eventName: 'VisibleChanged',
    callback: (eventType: StringHash | string, eventData: VisibleChangedEventData) => void,
  ): void
  function SubscribeToEvent(
    sender: Object,
    eventName: 'VoxelAssemblyMemberDetached',
    callback: (
      eventType: StringHash | string,
      eventData: VoxelAssemblyMemberDetachedEventData,
    ) => void,
  ): void
  function SubscribeToEvent(
    sender: Object,
    eventName: 'VoxelAssemblyRootChanged',
    callback: (
      eventType: StringHash | string,
      eventData: VoxelAssemblyRootChangedEventData,
    ) => void,
  ): void
  function SubscribeToEvent(
    sender: Object,
    eventName: 'VoxelContact',
    callback: (eventType: StringHash | string, eventData: VoxelContactEventData) => void,
  ): void
  function SubscribeToEvent(
    sender: Object,
    eventName: 'VoxelContentReady',
    callback: (eventType: StringHash | string, eventData: VoxelContentReadyEventData) => void,
  ): void
  function SubscribeToEvent(
    sender: Object,
    eventName: 'VoxelDamaged',
    callback: (eventType: StringHash | string, eventData: VoxelDamagedEventData) => void,
  ): void
  function SubscribeToEvent(
    sender: Object,
    eventName: 'VoxelFragmentFrozen',
    callback: (eventType: StringHash | string, eventData: VoxelFragmentFrozenEventData) => void,
  ): void
  function SubscribeToEvent(
    sender: Object,
    eventName: 'VoxelInitialSyncFinished',
    callback: (
      eventType: StringHash | string,
      eventData: VoxelInitialSyncFinishedEventData,
    ) => void,
  ): void
  function SubscribeToEvent(
    sender: Object,
    eventName: 'VoxelSevered',
    callback: (eventType: StringHash | string, eventData: VoxelSeveredEventData) => void,
  ): void
  function SubscribeToEvent(
    sender: Object,
    eventName: 'VoxelSyncFailed',
    callback: (eventType: StringHash | string, eventData: VoxelSyncFailedEventData) => void,
  ): void
  function SubscribeToEvent(
    sender: Object,
    eventName: 'WindowClosed',
    callback: (eventType: StringHash | string, eventData: WindowClosedEventData) => void,
  ): void
  function SubscribeToEvent(
    sender: Object,
    eventName: 'WindowPos',
    callback: (eventType: StringHash | string, eventData: WindowPosEventData) => void,
  ): void
  function SubscribeToEvent(
    sender: Object,
    eventName: 'WorldPartitionReady',
    callback: (eventType: StringHash | string, eventData: WorldPartitionReadyEventData) => void,
  ): void
  function SubscribeToEvent(
    sender: unknown,
    eventName: unknown,
    functionOrFunctionName: unknown,
  ): void
  function UnsubscribeFromEvent(eventName: string): undefined
  function UnsubscribeFromEvent(sender: Object, eventName: string): undefined
  function UnsubscribeFromEvents(sender: Object): undefined
  function UnsubscribeFromAllEvents(): undefined
  function UnsubscribeFromAllEventsExcept(exceptionNames: ReadonlyArray<string>): undefined
  function HasSubscribedToEvent(eventName: string): boolean
  function HasSubscribedToEvent(sender: Object, eventName: string): boolean
  function SendEvent(eventName: string, eventData?: VariantMap): undefined
  function SetExecuteConsoleCommands(enable: boolean): undefined
  function GetExecuteConsoleCommands(): boolean
  function SetGlobalVar(key: string, value: Variant): undefined
  function GetGlobalVar(key: string): Variant
  function GetGlobalVars(): VariantMap
  function RegisterEventName(eventName: string): undefined
}
