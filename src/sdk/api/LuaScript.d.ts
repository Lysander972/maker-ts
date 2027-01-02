/** @noSelf */
declare module 'maker/internal' {
  function SubscribeToEvent(
    eventName: string,
    functionOrFunctionName:
      ((this: void, eventType: StringHash | string, eventData: VariantMap) => void) | string,
  ): void
  function SubscribeToEvent(
    eventName: 'AnimationAllStoppingEvent',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: AnimationAllStoppingEventEventData,
    ) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'AnimationControllerPostUpdate',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: AnimationControllerPostUpdateEventData,
    ) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'AnimationControllerPreUpdate',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: AnimationControllerPreUpdateEventData,
    ) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'AnimationFinished',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: AnimationFinishedEventData,
    ) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'AnimationFinishedEventEx',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: AnimationFinishedEventExEventData,
    ) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'AnimationSuppressedEvent',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: AnimationSuppressedEventEventData,
    ) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'AnimationTrigger',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: AnimationTriggerEventData,
    ) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'AnimationUpdate',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: AnimationUpdateEventData,
    ) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'AppDidEnterBackground',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: AppDidEnterBackgroundEventData,
    ) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'AppDidEnterForebackground',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: AppDidEnterForebackgroundEventData,
    ) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'AppLowMemory',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: AppLowMemoryEventData,
    ) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'AppTerminating',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: AppTerminatingEventData,
    ) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'AppWillEnterBackground',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: AppWillEnterBackgroundEventData,
    ) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'AppWillEnterForeground',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: AppWillEnterForegroundEventData,
    ) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'AsyncExecFinished',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: AsyncExecFinishedEventData,
    ) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'AsyncLoadFinished',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: AsyncLoadFinishedEventData,
    ) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'AsyncLoadProgress',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: AsyncLoadProgressEventData,
    ) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'AttributeAnimationAdded',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: AttributeAnimationAddedEventData,
    ) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'AttributeAnimationRemoved',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: AttributeAnimationRemovedEventData,
    ) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'AttributeAnimationUpdate',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: AttributeAnimationUpdateEventData,
    ) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'BeforeBeginFrame',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: BeforeBeginFrameEventData,
    ) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'BeforeRestartGame',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: BeforeRestartGameEventData,
    ) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'BeginAllViewRender',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: BeginAllViewRenderEventData,
    ) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'BeginFrame',
    callback: (this: void, eventType: StringHash | string, eventData: BeginFrameEventData) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'BeginRendering',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: BeginRenderingEventData,
    ) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'BeginReplayFrame',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: BeginReplayFrameEventData,
    ) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'BeginViewRender',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: BeginViewRenderEventData,
    ) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'BeginViewUpdate',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: BeginViewUpdateEventData,
    ) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'BoneHierarchyCreated',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: BoneHierarchyCreatedEventData,
    ) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'ChangeLanguage',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: ChangeLanguageEventData,
    ) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'Click',
    callback: (this: void, eventType: StringHash | string, eventData: ClickEventData) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'ClickEnd',
    callback: (this: void, eventType: StringHash | string, eventData: ClickEndEventData) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'ClientConnected',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: ClientConnectedEventData,
    ) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'ClientDisconnected',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: ClientDisconnectedEventData,
    ) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'ClientIdentity',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: ClientIdentityEventData,
    ) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'ClientIdentityAccepted',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: ClientIdentityAcceptedEventData,
    ) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'ClientSceneLoaded',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: ClientSceneLoadedEventData,
    ) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'ComponentAdded',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: ComponentAddedEventData,
    ) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'ComponentCloned',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: ComponentClonedEventData,
    ) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'ComponentEnabledChanged',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: ComponentEnabledChangedEventData,
    ) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'ComponentRemoved',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: ComponentRemovedEventData,
    ) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'ComputeDispatchFailed',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: ComputeDispatchFailedEventData,
    ) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'ConnectFailed',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: ConnectFailedEventData,
    ) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'ConsoleCommand',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: ConsoleCommandEventData,
    ) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'CrowdAgentFailure',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: CrowdAgentFailureEventData,
    ) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'CrowdAgentFormation',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: CrowdAgentFormationEventData,
    ) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'CrowdAgentNodeFailure',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: CrowdAgentNodeFailureEventData,
    ) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'CrowdAgentNodeFormation',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: CrowdAgentNodeFormationEventData,
    ) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'CrowdAgentNodeReposition',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: CrowdAgentNodeRepositionEventData,
    ) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'CrowdAgentNodeStateChanged',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: CrowdAgentNodeStateChangedEventData,
    ) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'CrowdAgentReposition',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: CrowdAgentRepositionEventData,
    ) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'CrowdAgentStateChanged',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: CrowdAgentStateChangedEventData,
    ) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'CustomValue',
    callback: (this: void, eventType: StringHash | string, eventData: CustomValueEventData) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'DbCursor',
    callback: (this: void, eventType: StringHash | string, eventData: DbCursorEventData) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'Defocused',
    callback: (this: void, eventType: StringHash | string, eventData: DefocusedEventData) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'DeviceLost',
    callback: (this: void, eventType: StringHash | string, eventData: DeviceLostEventData) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'DeviceReset',
    callback: (this: void, eventType: StringHash | string, eventData: DeviceResetEventData) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'DiskQuotaExceeded',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: DiskQuotaExceededEventData,
    ) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'DoubleClick',
    callback: (this: void, eventType: StringHash | string, eventData: DoubleClickEventData) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'DragBegin',
    callback: (this: void, eventType: StringHash | string, eventData: DragBeginEventData) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'DragCancel',
    callback: (this: void, eventType: StringHash | string, eventData: DragCancelEventData) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'DragDropFinish',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: DragDropFinishEventData,
    ) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'DragDropTest',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: DragDropTestEventData,
    ) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'DragEnd',
    callback: (this: void, eventType: StringHash | string, eventData: DragEndEventData) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'DragMove',
    callback: (this: void, eventType: StringHash | string, eventData: DragMoveEventData) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'DrawableBatchesChanged',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: DrawableBatchesChangedEventData,
    ) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'DropFile',
    callback: (this: void, eventType: StringHash | string, eventData: DropFileEventData) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'DumpTest',
    callback: (this: void, eventType: StringHash | string, eventData: DumpTestEventData) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'ElementAdded',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: ElementAddedEventData,
    ) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'ElementRemoved',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: ElementRemovedEventData,
    ) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'EndAllViewsRender',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: EndAllViewsRenderEventData,
    ) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'EndFrame',
    callback: (this: void, eventType: StringHash | string, eventData: EndFrameEventData) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'EndRendering',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: EndRenderingEventData,
    ) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'EndViewRender',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: EndViewRenderEventData,
    ) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'EndViewUpdate',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: EndViewUpdateEventData,
    ) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'ExitRequested',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: ExitRequestedEventData,
    ) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'FileChanged',
    callback: (this: void, eventType: StringHash | string, eventData: FileChangedEventData) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'FileSelected',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: FileSelectedEventData,
    ) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'FinishResources',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: FinishResourcesEventData,
    ) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'FocusChanged',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: FocusChangedEventData,
    ) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'Focused',
    callback: (this: void, eventType: StringHash | string, eventData: FocusedEventData) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'FrameIdle',
    callback: (this: void, eventType: StringHash | string, eventData: FrameIdleEventData) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'GPUHandleChanged',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: GPUHandleChangedEventData,
    ) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'GameSessionStarted',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: GameSessionStartedEventData,
    ) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'GestureInput',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: GestureInputEventData,
    ) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'GestureRecorded',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: GestureRecordedEventData,
    ) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'HoverBegin',
    callback: (this: void, eventType: StringHash | string, eventData: HoverBeginEventData) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'HoverEnd',
    callback: (this: void, eventType: StringHash | string, eventData: HoverEndEventData) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'IKEffectorTargetChanged',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: IKEffectorTargetChangedEventData,
    ) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'InputBegin',
    callback: (this: void, eventType: StringHash | string, eventData: InputBeginEventData) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'InputEnd',
    callback: (this: void, eventType: StringHash | string, eventData: InputEndEventData) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'InputFocus',
    callback: (this: void, eventType: StringHash | string, eventData: InputFocusEventData) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'InputReset',
    callback: (this: void, eventType: StringHash | string, eventData: InputResetEventData) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'InterceptNetworkUpdate',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: InterceptNetworkUpdateEventData,
    ) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'ItemClicked',
    callback: (this: void, eventType: StringHash | string, eventData: ItemClickedEventData) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'ItemDeselected',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: ItemDeselectedEventData,
    ) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'ItemDoubleClicked',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: ItemDoubleClickedEventData,
    ) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'ItemSelected',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: ItemSelectedEventData,
    ) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'JoystickAxisMove',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: JoystickAxisMoveEventData,
    ) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'JoystickButtonDown',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: JoystickButtonDownEventData,
    ) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'JoystickButtonUp',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: JoystickButtonUpEventData,
    ) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'JoystickConnected',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: JoystickConnectedEventData,
    ) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'JoystickDisconnected',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: JoystickDisconnectedEventData,
    ) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'JoystickHatMove',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: JoystickHatMoveEventData,
    ) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'KeyDown',
    callback: (this: void, eventType: StringHash | string, eventData: KeyDownEventData) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'KeyUp',
    callback: (this: void, eventType: StringHash | string, eventData: KeyUpEventData) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'LayoutUpdated',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: LayoutUpdatedEventData,
    ) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'LoadFailed',
    callback: (this: void, eventType: StringHash | string, eventData: LoadFailedEventData) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'LogMessage',
    callback: (this: void, eventType: StringHash | string, eventData: LogMessageEventData) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'MenuSelected',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: MenuSelectedEventData,
    ) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'MergeLight',
    callback: (this: void, eventType: StringHash | string, eventData: MergeLightEventData) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'MessageACK',
    callback: (this: void, eventType: StringHash | string, eventData: MessageACKEventData) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'ModalChanged',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: ModalChangedEventData,
    ) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'MouseButtonDown',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: MouseButtonDownEventData,
    ) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'MouseButtonUp',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: MouseButtonUpEventData,
    ) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'MouseModeChanged',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: MouseModeChangedEventData,
    ) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'MouseMove',
    callback: (this: void, eventType: StringHash | string, eventData: MouseMoveEventData) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'MouseVisibleChanged',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: MouseVisibleChangedEventData,
    ) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'MouseWheel',
    callback: (this: void, eventType: StringHash | string, eventData: MouseWheelEventData) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'MultiGesture',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: MultiGestureEventData,
    ) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'NameChanged',
    callback: (this: void, eventType: StringHash | string, eventData: NameChangedEventData) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'NanoVGRender',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: NanoVGRenderEventData,
    ) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'NavigationAllTilesRemoved',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: NavigationAllTilesRemovedEventData,
    ) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'NavigationAreaRebuilt',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: NavigationAreaRebuiltEventData,
    ) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'NavigationMeshRebuilt',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: NavigationMeshRebuiltEventData,
    ) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'NavigationObstacleAdded',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: NavigationObstacleAddedEventData,
    ) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'NavigationObstacleRemoved',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: NavigationObstacleRemovedEventData,
    ) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'NavigationTileAdded',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: NavigationTileAddedEventData,
    ) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'NavigationTileRemoved',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: NavigationTileRemovedEventData,
    ) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'NetworkBanned',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: NetworkBannedEventData,
    ) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'NetworkHostDiscovered',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: NetworkHostDiscoveredEventData,
    ) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'NetworkInvalidPassword',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: NetworkInvalidPasswordEventData,
    ) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'NetworkMessage',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: NetworkMessageEventData,
    ) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'NetworkNatMasterConnectionFailed',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: NetworkNatMasterConnectionFailedEventData,
    ) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'NetworkNatMasterConnectionSucceeded',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: NetworkNatMasterConnectionSucceededEventData,
    ) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'NetworkNatPunchtroughFailed',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: NetworkNatPunchtroughFailedEventData,
    ) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'NetworkNatPunchtroughSucceeded',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: NetworkNatPunchtroughSucceededEventData,
    ) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'NetworkReconnected',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: NetworkReconnectedEventData,
    ) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'NetworkReconnecting',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: NetworkReconnectingEventData,
    ) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'NetworkSceneLoadFailed',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: NetworkSceneLoadFailedEventData,
    ) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'NetworkUpdate',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: NetworkUpdateEventData,
    ) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'NetworkUpdateSent',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: NetworkUpdateSentEventData,
    ) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'NodeAdded',
    callback: (this: void, eventType: StringHash | string, eventData: NodeAddedEventData) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'NodeBeginContact2D',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: NodeBeginContact2DEventData,
    ) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'NodeCloned',
    callback: (this: void, eventType: StringHash | string, eventData: NodeClonedEventData) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'NodeCollision',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: NodeCollisionEventData,
    ) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'NodeCollisionEnd',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: NodeCollisionEndEventData,
    ) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'NodeCollisionStart',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: NodeCollisionStartEventData,
    ) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'NodeEnabledChanged',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: NodeEnabledChangedEventData,
    ) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'NodeEndContact2D',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: NodeEndContact2DEventData,
    ) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'NodeNameChanged',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: NodeNameChangedEventData,
    ) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'NodeRemoved',
    callback: (this: void, eventType: StringHash | string, eventData: NodeRemovedEventData) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'NodeTagAdded',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: NodeTagAddedEventData,
    ) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'NodeTagRemoved',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: NodeTagRemovedEventData,
    ) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'NodeUpdateContact2D',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: NodeUpdateContact2DEventData,
    ) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'OrientationChanged',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: OrientationChangedEventData,
    ) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'ParticleEffectFinished',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: ParticleEffectFinishedEventData,
    ) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'ParticlesDuration',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: ParticlesDurationEventData,
    ) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'ParticlesEnd',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: ParticlesEndEventData,
    ) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'PhysicsBeginContact2D',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: PhysicsBeginContact2DEventData,
    ) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'PhysicsCollision',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: PhysicsCollisionEventData,
    ) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'PhysicsCollisionEnd',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: PhysicsCollisionEndEventData,
    ) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'PhysicsCollisionStart',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: PhysicsCollisionStartEventData,
    ) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'PhysicsEndContact2D',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: PhysicsEndContact2DEventData,
    ) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'PhysicsMotionStates',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: PhysicsMotionStatesEventData,
    ) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'PhysicsPostStep',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: PhysicsPostStepEventData,
    ) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'PhysicsPreStep',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: PhysicsPreStepEventData,
    ) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'PhysicsUpdateContact2D',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: PhysicsUpdateContact2DEventData,
    ) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'PlayerSessionDisconnected',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: PlayerSessionDisconnectedEventData,
    ) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'PlayerSessionJoined',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: PlayerSessionJoinedEventData,
    ) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'PlayerSessionLeft',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: PlayerSessionLeftEventData,
    ) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'PlayerSessionReconnected',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: PlayerSessionReconnectedEventData,
    ) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'Positioned',
    callback: (this: void, eventType: StringHash | string, eventData: PositionedEventData) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'PostPreRenderUI',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: PostPreRenderUIEventData,
    ) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'PostRenderUI',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: PostRenderUIEventData,
    ) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'PostRenderUpdate',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: PostRenderUpdateEventData,
    ) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'PostUpdate',
    callback: (this: void, eventType: StringHash | string, eventData: PostUpdateEventData) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'PreEndFrame',
    callback: (this: void, eventType: StringHash | string, eventData: PreEndFrameEventData) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'PreRenderUI',
    callback: (this: void, eventType: StringHash | string, eventData: PreRenderUIEventData) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'PreRenderUpdate',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: PreRenderUpdateEventData,
    ) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'Pressed',
    callback: (this: void, eventType: StringHash | string, eventData: PressedEventData) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'ProgressBarChanged',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: ProgressBarChangedEventData,
    ) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'Released',
    callback: (this: void, eventType: StringHash | string, eventData: ReleasedEventData) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'ReloadFailed',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: ReloadFailedEventData,
    ) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'ReloadFinished',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: ReloadFinishedEventData,
    ) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'ReloadStarted',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: ReloadStartedEventData,
    ) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'RemoteEventData',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: RemoteEventDataEventData,
    ) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'RenderPathEvent',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: RenderPathEventEventData,
    ) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'RenderQualityApply',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: RenderQualityApplyEventData,
    ) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'RenderSurfaceUpdate',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: RenderSurfaceUpdateEventData,
    ) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'RenderUpdate',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: RenderUpdateEventData,
    ) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'Resized',
    callback: (this: void, eventType: StringHash | string, eventData: ResizedEventData) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'ResourceBackgroundLoaded',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: ResourceBackgroundLoadedEventData,
    ) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'ResourceNotFound',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: ResourceNotFoundEventData,
    ) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'RuntimeDebuggerSelectionChanged',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: RuntimeDebuggerSelectionChangedEventData,
    ) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'SDLRawInput',
    callback: (this: void, eventType: StringHash | string, eventData: SDLRawInputEventData) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'SceneDrawableUpdateFinished',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: SceneDrawableUpdateFinishedEventData,
    ) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'SceneLoadFinished',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: SceneLoadFinishedEventData,
    ) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'ScenePostUpdate',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: ScenePostUpdateEventData,
    ) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'SceneSubsystemUpdate',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: SceneSubsystemUpdateEventData,
    ) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'SceneUpdate',
    callback: (this: void, eventType: StringHash | string, eventData: SceneUpdateEventData) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'ScreenMode',
    callback: (this: void, eventType: StringHash | string, eventData: ScreenModeEventData) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'ScrollBarChanged',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: ScrollBarChangedEventData,
    ) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'SelectionChanged',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: SelectionChangedEventData,
    ) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'ServerConnected',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: ServerConnectedEventData,
    ) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'ServerDisconnected',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: ServerDisconnectedEventData,
    ) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'ShaderCompile',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: ShaderCompileEventData,
    ) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'ShaderUncompress',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: ShaderUncompressEventData,
    ) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'SliderChanged',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: SliderChangedEventData,
    ) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'SliderPaged',
    callback: (this: void, eventType: StringHash | string, eventData: SliderPagedEventData) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'SoundFinished',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: SoundFinishedEventData,
    ) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'TargetPositionChanged',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: TargetPositionChangedEventData,
    ) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'TargetRotationChanged',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: TargetRotationChangedEventData,
    ) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'TemporaryChanged',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: TemporaryChangedEventData,
    ) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'TerrainCreated',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: TerrainCreatedEventData,
    ) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'TextChanged',
    callback: (this: void, eventType: StringHash | string, eventData: TextChangedEventData) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'TextEditing',
    callback: (this: void, eventType: StringHash | string, eventData: TextEditingEventData) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'TextEntry',
    callback: (this: void, eventType: StringHash | string, eventData: TextEntryEventData) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'TextFinished',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: TextFinishedEventData,
    ) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'TextInput',
    callback: (this: void, eventType: StringHash | string, eventData: TextInputEventData) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'TextureFroamtWarn',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: TextureFroamtWarnEventData,
    ) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'Toggled',
    callback: (this: void, eventType: StringHash | string, eventData: ToggledEventData) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'Touch',
    callback: (this: void, eventType: StringHash | string, eventData: TouchEventData) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'TouchBegin',
    callback: (this: void, eventType: StringHash | string, eventData: TouchBeginEventData) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'TouchEnd',
    callback: (this: void, eventType: StringHash | string, eventData: TouchEndEventData) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'TouchMove',
    callback: (this: void, eventType: StringHash | string, eventData: TouchMoveEventData) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'TransportConnectFailed',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: TransportConnectFailedEventData,
    ) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'TransportConnected',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: TransportConnectedEventData,
    ) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'TransportData',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: TransportDataEventData,
    ) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'TransportDisconnected',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: TransportDisconnectedEventData,
    ) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'UIDropFile',
    callback: (this: void, eventType: StringHash | string, eventData: UIDropFileEventData) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'UIMouseClick',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: UIMouseClickEventData,
    ) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'UIMouseClickEnd',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: UIMouseClickEndEventData,
    ) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'UIMouseClickReplay',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: UIMouseClickReplayEventData,
    ) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'UIMouseClickReplayPlay',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: UIMouseClickReplayPlayEventData,
    ) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'UIMouseClicked',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: UIMouseClickedEventData,
    ) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'UIMouseDoubleClick',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: UIMouseDoubleClickEventData,
    ) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'UIMouseEnter',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: UIMouseEnterEventData,
    ) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'UIMouseLeave',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: UIMouseLeaveEventData,
    ) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'UIMouseRealClick',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: UIMouseRealClickEventData,
    ) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'UnhandledKey',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: UnhandledKeyEventData,
    ) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'UnknownResourceType',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: UnknownResourceTypeEventData,
    ) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'Update',
    callback: (this: void, eventType: StringHash | string, eventData: UpdateEventData) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'UpdateSmoothing',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: UpdateSmoothingEventData,
    ) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'UserStat',
    callback: (this: void, eventType: StringHash | string, eventData: UserStatEventData) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'ViewBakeShadowMap',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: ViewBakeShadowMapEventData,
    ) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'ViewBuffersReady',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: ViewBuffersReadyEventData,
    ) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'ViewChanged',
    callback: (this: void, eventType: StringHash | string, eventData: ViewChangedEventData) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'ViewGlobalShaderParameters',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: ViewGlobalShaderParametersEventData,
    ) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'VisibleChanged',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: VisibleChangedEventData,
    ) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'VoxelAssemblyMemberDetached',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: VoxelAssemblyMemberDetachedEventData,
    ) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'VoxelAssemblyRootChanged',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: VoxelAssemblyRootChangedEventData,
    ) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'VoxelContact',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: VoxelContactEventData,
    ) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'VoxelContentReady',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: VoxelContentReadyEventData,
    ) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'VoxelDamaged',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: VoxelDamagedEventData,
    ) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'VoxelFragmentFrozen',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: VoxelFragmentFrozenEventData,
    ) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'VoxelInitialSyncFinished',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: VoxelInitialSyncFinishedEventData,
    ) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'VoxelSevered',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: VoxelSeveredEventData,
    ) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'VoxelSyncFailed',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: VoxelSyncFailedEventData,
    ) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'WindowClosed',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: WindowClosedEventData,
    ) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'WindowPos',
    callback: (this: void, eventType: StringHash | string, eventData: WindowPosEventData) => void,
  ): void
  function SubscribeToEvent(
    eventName: 'WorldPartitionReady',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: WorldPartitionReadyEventData,
    ) => void,
  ): void
  function SubscribeToEvent(
    sender: Object,
    eventName: string,
    functionOrFunctionName:
      ((this: void, eventType: StringHash | string, eventData: VariantMap) => void) | string,
  ): void
  /** @luaParameterTypes Object,"AnimationAllStoppingEvent",fun(eventType: StringHash|string, eventData: AnimationAllStoppingEventEventData) */
  function SubscribeToEvent(
    sender: Object,
    eventName: 'AnimationAllStoppingEvent',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: AnimationAllStoppingEventEventData,
    ) => void,
  ): void
  /** @luaParameterTypes Object,"AnimationControllerPostUpdate",fun(eventType: StringHash|string, eventData: AnimationControllerPostUpdateEventData) */
  function SubscribeToEvent(
    sender: Object,
    eventName: 'AnimationControllerPostUpdate',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: AnimationControllerPostUpdateEventData,
    ) => void,
  ): void
  /** @luaParameterTypes Object,"AnimationControllerPreUpdate",fun(eventType: StringHash|string, eventData: AnimationControllerPreUpdateEventData) */
  function SubscribeToEvent(
    sender: Object,
    eventName: 'AnimationControllerPreUpdate',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: AnimationControllerPreUpdateEventData,
    ) => void,
  ): void
  /** @luaParameterTypes Object,"AnimationFinished",fun(eventType: StringHash|string, eventData: AnimationFinishedEventData) */
  function SubscribeToEvent(
    sender: Object,
    eventName: 'AnimationFinished',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: AnimationFinishedEventData,
    ) => void,
  ): void
  /** @luaParameterTypes Object,"AnimationFinishedEventEx",fun(eventType: StringHash|string, eventData: AnimationFinishedEventExEventData) */
  function SubscribeToEvent(
    sender: Object,
    eventName: 'AnimationFinishedEventEx',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: AnimationFinishedEventExEventData,
    ) => void,
  ): void
  /** @luaParameterTypes Object,"AnimationSuppressedEvent",fun(eventType: StringHash|string, eventData: AnimationSuppressedEventEventData) */
  function SubscribeToEvent(
    sender: Object,
    eventName: 'AnimationSuppressedEvent',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: AnimationSuppressedEventEventData,
    ) => void,
  ): void
  /** @luaParameterTypes Object,"AnimationTrigger",fun(eventType: StringHash|string, eventData: AnimationTriggerEventData) */
  function SubscribeToEvent(
    sender: Object,
    eventName: 'AnimationTrigger',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: AnimationTriggerEventData,
    ) => void,
  ): void
  /** @luaParameterTypes Object,"AnimationUpdate",fun(eventType: StringHash|string, eventData: AnimationUpdateEventData) */
  function SubscribeToEvent(
    sender: Object,
    eventName: 'AnimationUpdate',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: AnimationUpdateEventData,
    ) => void,
  ): void
  /** @luaParameterTypes Object,"AppDidEnterBackground",fun(eventType: StringHash|string, eventData: AppDidEnterBackgroundEventData) */
  function SubscribeToEvent(
    sender: Object,
    eventName: 'AppDidEnterBackground',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: AppDidEnterBackgroundEventData,
    ) => void,
  ): void
  /** @luaParameterTypes Object,"AppDidEnterForebackground",fun(eventType: StringHash|string, eventData: AppDidEnterForebackgroundEventData) */
  function SubscribeToEvent(
    sender: Object,
    eventName: 'AppDidEnterForebackground',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: AppDidEnterForebackgroundEventData,
    ) => void,
  ): void
  /** @luaParameterTypes Object,"AppLowMemory",fun(eventType: StringHash|string, eventData: AppLowMemoryEventData) */
  function SubscribeToEvent(
    sender: Object,
    eventName: 'AppLowMemory',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: AppLowMemoryEventData,
    ) => void,
  ): void
  /** @luaParameterTypes Object,"AppTerminating",fun(eventType: StringHash|string, eventData: AppTerminatingEventData) */
  function SubscribeToEvent(
    sender: Object,
    eventName: 'AppTerminating',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: AppTerminatingEventData,
    ) => void,
  ): void
  /** @luaParameterTypes Object,"AppWillEnterBackground",fun(eventType: StringHash|string, eventData: AppWillEnterBackgroundEventData) */
  function SubscribeToEvent(
    sender: Object,
    eventName: 'AppWillEnterBackground',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: AppWillEnterBackgroundEventData,
    ) => void,
  ): void
  /** @luaParameterTypes Object,"AppWillEnterForeground",fun(eventType: StringHash|string, eventData: AppWillEnterForegroundEventData) */
  function SubscribeToEvent(
    sender: Object,
    eventName: 'AppWillEnterForeground',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: AppWillEnterForegroundEventData,
    ) => void,
  ): void
  /** @luaParameterTypes Object,"AsyncExecFinished",fun(eventType: StringHash|string, eventData: AsyncExecFinishedEventData) */
  function SubscribeToEvent(
    sender: Object,
    eventName: 'AsyncExecFinished',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: AsyncExecFinishedEventData,
    ) => void,
  ): void
  /** @luaParameterTypes Object,"AsyncLoadFinished",fun(eventType: StringHash|string, eventData: AsyncLoadFinishedEventData) */
  function SubscribeToEvent(
    sender: Object,
    eventName: 'AsyncLoadFinished',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: AsyncLoadFinishedEventData,
    ) => void,
  ): void
  /** @luaParameterTypes Object,"AsyncLoadProgress",fun(eventType: StringHash|string, eventData: AsyncLoadProgressEventData) */
  function SubscribeToEvent(
    sender: Object,
    eventName: 'AsyncLoadProgress',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: AsyncLoadProgressEventData,
    ) => void,
  ): void
  /** @luaParameterTypes Object,"AttributeAnimationAdded",fun(eventType: StringHash|string, eventData: AttributeAnimationAddedEventData) */
  function SubscribeToEvent(
    sender: Object,
    eventName: 'AttributeAnimationAdded',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: AttributeAnimationAddedEventData,
    ) => void,
  ): void
  /** @luaParameterTypes Object,"AttributeAnimationRemoved",fun(eventType: StringHash|string, eventData: AttributeAnimationRemovedEventData) */
  function SubscribeToEvent(
    sender: Object,
    eventName: 'AttributeAnimationRemoved',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: AttributeAnimationRemovedEventData,
    ) => void,
  ): void
  /** @luaParameterTypes Object,"AttributeAnimationUpdate",fun(eventType: StringHash|string, eventData: AttributeAnimationUpdateEventData) */
  function SubscribeToEvent(
    sender: Object,
    eventName: 'AttributeAnimationUpdate',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: AttributeAnimationUpdateEventData,
    ) => void,
  ): void
  /** @luaParameterTypes Object,"BeforeBeginFrame",fun(eventType: StringHash|string, eventData: BeforeBeginFrameEventData) */
  function SubscribeToEvent(
    sender: Object,
    eventName: 'BeforeBeginFrame',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: BeforeBeginFrameEventData,
    ) => void,
  ): void
  /** @luaParameterTypes Object,"BeforeRestartGame",fun(eventType: StringHash|string, eventData: BeforeRestartGameEventData) */
  function SubscribeToEvent(
    sender: Object,
    eventName: 'BeforeRestartGame',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: BeforeRestartGameEventData,
    ) => void,
  ): void
  /** @luaParameterTypes Object,"BeginAllViewRender",fun(eventType: StringHash|string, eventData: BeginAllViewRenderEventData) */
  function SubscribeToEvent(
    sender: Object,
    eventName: 'BeginAllViewRender',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: BeginAllViewRenderEventData,
    ) => void,
  ): void
  /** @luaParameterTypes Object,"BeginFrame",fun(eventType: StringHash|string, eventData: BeginFrameEventData) */
  function SubscribeToEvent(
    sender: Object,
    eventName: 'BeginFrame',
    callback: (this: void, eventType: StringHash | string, eventData: BeginFrameEventData) => void,
  ): void
  /** @luaParameterTypes Object,"BeginRendering",fun(eventType: StringHash|string, eventData: BeginRenderingEventData) */
  function SubscribeToEvent(
    sender: Object,
    eventName: 'BeginRendering',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: BeginRenderingEventData,
    ) => void,
  ): void
  /** @luaParameterTypes Object,"BeginReplayFrame",fun(eventType: StringHash|string, eventData: BeginReplayFrameEventData) */
  function SubscribeToEvent(
    sender: Object,
    eventName: 'BeginReplayFrame',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: BeginReplayFrameEventData,
    ) => void,
  ): void
  /** @luaParameterTypes Object,"BeginViewRender",fun(eventType: StringHash|string, eventData: BeginViewRenderEventData) */
  function SubscribeToEvent(
    sender: Object,
    eventName: 'BeginViewRender',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: BeginViewRenderEventData,
    ) => void,
  ): void
  /** @luaParameterTypes Object,"BeginViewUpdate",fun(eventType: StringHash|string, eventData: BeginViewUpdateEventData) */
  function SubscribeToEvent(
    sender: Object,
    eventName: 'BeginViewUpdate',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: BeginViewUpdateEventData,
    ) => void,
  ): void
  /** @luaParameterTypes Object,"BoneHierarchyCreated",fun(eventType: StringHash|string, eventData: BoneHierarchyCreatedEventData) */
  function SubscribeToEvent(
    sender: Object,
    eventName: 'BoneHierarchyCreated',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: BoneHierarchyCreatedEventData,
    ) => void,
  ): void
  /** @luaParameterTypes Object,"ChangeLanguage",fun(eventType: StringHash|string, eventData: ChangeLanguageEventData) */
  function SubscribeToEvent(
    sender: Object,
    eventName: 'ChangeLanguage',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: ChangeLanguageEventData,
    ) => void,
  ): void
  /** @luaParameterTypes Object,"Click",fun(eventType: StringHash|string, eventData: ClickEventData) */
  function SubscribeToEvent(
    sender: Object,
    eventName: 'Click',
    callback: (this: void, eventType: StringHash | string, eventData: ClickEventData) => void,
  ): void
  /** @luaParameterTypes Object,"ClickEnd",fun(eventType: StringHash|string, eventData: ClickEndEventData) */
  function SubscribeToEvent(
    sender: Object,
    eventName: 'ClickEnd',
    callback: (this: void, eventType: StringHash | string, eventData: ClickEndEventData) => void,
  ): void
  /** @luaParameterTypes Object,"ClientConnected",fun(eventType: StringHash|string, eventData: ClientConnectedEventData) */
  function SubscribeToEvent(
    sender: Object,
    eventName: 'ClientConnected',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: ClientConnectedEventData,
    ) => void,
  ): void
  /** @luaParameterTypes Object,"ClientDisconnected",fun(eventType: StringHash|string, eventData: ClientDisconnectedEventData) */
  function SubscribeToEvent(
    sender: Object,
    eventName: 'ClientDisconnected',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: ClientDisconnectedEventData,
    ) => void,
  ): void
  /** @luaParameterTypes Object,"ClientIdentity",fun(eventType: StringHash|string, eventData: ClientIdentityEventData) */
  function SubscribeToEvent(
    sender: Object,
    eventName: 'ClientIdentity',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: ClientIdentityEventData,
    ) => void,
  ): void
  /** @luaParameterTypes Object,"ClientIdentityAccepted",fun(eventType: StringHash|string, eventData: ClientIdentityAcceptedEventData) */
  function SubscribeToEvent(
    sender: Object,
    eventName: 'ClientIdentityAccepted',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: ClientIdentityAcceptedEventData,
    ) => void,
  ): void
  /** @luaParameterTypes Object,"ClientSceneLoaded",fun(eventType: StringHash|string, eventData: ClientSceneLoadedEventData) */
  function SubscribeToEvent(
    sender: Object,
    eventName: 'ClientSceneLoaded',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: ClientSceneLoadedEventData,
    ) => void,
  ): void
  /** @luaParameterTypes Object,"ComponentAdded",fun(eventType: StringHash|string, eventData: ComponentAddedEventData) */
  function SubscribeToEvent(
    sender: Object,
    eventName: 'ComponentAdded',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: ComponentAddedEventData,
    ) => void,
  ): void
  /** @luaParameterTypes Object,"ComponentCloned",fun(eventType: StringHash|string, eventData: ComponentClonedEventData) */
  function SubscribeToEvent(
    sender: Object,
    eventName: 'ComponentCloned',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: ComponentClonedEventData,
    ) => void,
  ): void
  /** @luaParameterTypes Object,"ComponentEnabledChanged",fun(eventType: StringHash|string, eventData: ComponentEnabledChangedEventData) */
  function SubscribeToEvent(
    sender: Object,
    eventName: 'ComponentEnabledChanged',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: ComponentEnabledChangedEventData,
    ) => void,
  ): void
  /** @luaParameterTypes Object,"ComponentRemoved",fun(eventType: StringHash|string, eventData: ComponentRemovedEventData) */
  function SubscribeToEvent(
    sender: Object,
    eventName: 'ComponentRemoved',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: ComponentRemovedEventData,
    ) => void,
  ): void
  /** @luaParameterTypes Object,"ComputeDispatchFailed",fun(eventType: StringHash|string, eventData: ComputeDispatchFailedEventData) */
  function SubscribeToEvent(
    sender: Object,
    eventName: 'ComputeDispatchFailed',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: ComputeDispatchFailedEventData,
    ) => void,
  ): void
  /** @luaParameterTypes Object,"ConnectFailed",fun(eventType: StringHash|string, eventData: ConnectFailedEventData) */
  function SubscribeToEvent(
    sender: Object,
    eventName: 'ConnectFailed',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: ConnectFailedEventData,
    ) => void,
  ): void
  /** @luaParameterTypes Object,"ConsoleCommand",fun(eventType: StringHash|string, eventData: ConsoleCommandEventData) */
  function SubscribeToEvent(
    sender: Object,
    eventName: 'ConsoleCommand',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: ConsoleCommandEventData,
    ) => void,
  ): void
  /** @luaParameterTypes Object,"CrowdAgentFailure",fun(eventType: StringHash|string, eventData: CrowdAgentFailureEventData) */
  function SubscribeToEvent(
    sender: Object,
    eventName: 'CrowdAgentFailure',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: CrowdAgentFailureEventData,
    ) => void,
  ): void
  /** @luaParameterTypes Object,"CrowdAgentFormation",fun(eventType: StringHash|string, eventData: CrowdAgentFormationEventData) */
  function SubscribeToEvent(
    sender: Object,
    eventName: 'CrowdAgentFormation',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: CrowdAgentFormationEventData,
    ) => void,
  ): void
  /** @luaParameterTypes Object,"CrowdAgentNodeFailure",fun(eventType: StringHash|string, eventData: CrowdAgentNodeFailureEventData) */
  function SubscribeToEvent(
    sender: Object,
    eventName: 'CrowdAgentNodeFailure',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: CrowdAgentNodeFailureEventData,
    ) => void,
  ): void
  /** @luaParameterTypes Object,"CrowdAgentNodeFormation",fun(eventType: StringHash|string, eventData: CrowdAgentNodeFormationEventData) */
  function SubscribeToEvent(
    sender: Object,
    eventName: 'CrowdAgentNodeFormation',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: CrowdAgentNodeFormationEventData,
    ) => void,
  ): void
  /** @luaParameterTypes Object,"CrowdAgentNodeReposition",fun(eventType: StringHash|string, eventData: CrowdAgentNodeRepositionEventData) */
  function SubscribeToEvent(
    sender: Object,
    eventName: 'CrowdAgentNodeReposition',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: CrowdAgentNodeRepositionEventData,
    ) => void,
  ): void
  /** @luaParameterTypes Object,"CrowdAgentNodeStateChanged",fun(eventType: StringHash|string, eventData: CrowdAgentNodeStateChangedEventData) */
  function SubscribeToEvent(
    sender: Object,
    eventName: 'CrowdAgentNodeStateChanged',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: CrowdAgentNodeStateChangedEventData,
    ) => void,
  ): void
  /** @luaParameterTypes Object,"CrowdAgentReposition",fun(eventType: StringHash|string, eventData: CrowdAgentRepositionEventData) */
  function SubscribeToEvent(
    sender: Object,
    eventName: 'CrowdAgentReposition',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: CrowdAgentRepositionEventData,
    ) => void,
  ): void
  /** @luaParameterTypes Object,"CrowdAgentStateChanged",fun(eventType: StringHash|string, eventData: CrowdAgentStateChangedEventData) */
  function SubscribeToEvent(
    sender: Object,
    eventName: 'CrowdAgentStateChanged',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: CrowdAgentStateChangedEventData,
    ) => void,
  ): void
  /** @luaParameterTypes Object,"CustomValue",fun(eventType: StringHash|string, eventData: CustomValueEventData) */
  function SubscribeToEvent(
    sender: Object,
    eventName: 'CustomValue',
    callback: (this: void, eventType: StringHash | string, eventData: CustomValueEventData) => void,
  ): void
  /** @luaParameterTypes Object,"DbCursor",fun(eventType: StringHash|string, eventData: DbCursorEventData) */
  function SubscribeToEvent(
    sender: Object,
    eventName: 'DbCursor',
    callback: (this: void, eventType: StringHash | string, eventData: DbCursorEventData) => void,
  ): void
  /** @luaParameterTypes Object,"Defocused",fun(eventType: StringHash|string, eventData: DefocusedEventData) */
  function SubscribeToEvent(
    sender: Object,
    eventName: 'Defocused',
    callback: (this: void, eventType: StringHash | string, eventData: DefocusedEventData) => void,
  ): void
  /** @luaParameterTypes Object,"DeviceLost",fun(eventType: StringHash|string, eventData: DeviceLostEventData) */
  function SubscribeToEvent(
    sender: Object,
    eventName: 'DeviceLost',
    callback: (this: void, eventType: StringHash | string, eventData: DeviceLostEventData) => void,
  ): void
  /** @luaParameterTypes Object,"DeviceReset",fun(eventType: StringHash|string, eventData: DeviceResetEventData) */
  function SubscribeToEvent(
    sender: Object,
    eventName: 'DeviceReset',
    callback: (this: void, eventType: StringHash | string, eventData: DeviceResetEventData) => void,
  ): void
  /** @luaParameterTypes Object,"DiskQuotaExceeded",fun(eventType: StringHash|string, eventData: DiskQuotaExceededEventData) */
  function SubscribeToEvent(
    sender: Object,
    eventName: 'DiskQuotaExceeded',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: DiskQuotaExceededEventData,
    ) => void,
  ): void
  /** @luaParameterTypes Object,"DoubleClick",fun(eventType: StringHash|string, eventData: DoubleClickEventData) */
  function SubscribeToEvent(
    sender: Object,
    eventName: 'DoubleClick',
    callback: (this: void, eventType: StringHash | string, eventData: DoubleClickEventData) => void,
  ): void
  /** @luaParameterTypes Object,"DragBegin",fun(eventType: StringHash|string, eventData: DragBeginEventData) */
  function SubscribeToEvent(
    sender: Object,
    eventName: 'DragBegin',
    callback: (this: void, eventType: StringHash | string, eventData: DragBeginEventData) => void,
  ): void
  /** @luaParameterTypes Object,"DragCancel",fun(eventType: StringHash|string, eventData: DragCancelEventData) */
  function SubscribeToEvent(
    sender: Object,
    eventName: 'DragCancel',
    callback: (this: void, eventType: StringHash | string, eventData: DragCancelEventData) => void,
  ): void
  /** @luaParameterTypes Object,"DragDropFinish",fun(eventType: StringHash|string, eventData: DragDropFinishEventData) */
  function SubscribeToEvent(
    sender: Object,
    eventName: 'DragDropFinish',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: DragDropFinishEventData,
    ) => void,
  ): void
  /** @luaParameterTypes Object,"DragDropTest",fun(eventType: StringHash|string, eventData: DragDropTestEventData) */
  function SubscribeToEvent(
    sender: Object,
    eventName: 'DragDropTest',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: DragDropTestEventData,
    ) => void,
  ): void
  /** @luaParameterTypes Object,"DragEnd",fun(eventType: StringHash|string, eventData: DragEndEventData) */
  function SubscribeToEvent(
    sender: Object,
    eventName: 'DragEnd',
    callback: (this: void, eventType: StringHash | string, eventData: DragEndEventData) => void,
  ): void
  /** @luaParameterTypes Object,"DragMove",fun(eventType: StringHash|string, eventData: DragMoveEventData) */
  function SubscribeToEvent(
    sender: Object,
    eventName: 'DragMove',
    callback: (this: void, eventType: StringHash | string, eventData: DragMoveEventData) => void,
  ): void
  /** @luaParameterTypes Object,"DrawableBatchesChanged",fun(eventType: StringHash|string, eventData: DrawableBatchesChangedEventData) */
  function SubscribeToEvent(
    sender: Object,
    eventName: 'DrawableBatchesChanged',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: DrawableBatchesChangedEventData,
    ) => void,
  ): void
  /** @luaParameterTypes Object,"DropFile",fun(eventType: StringHash|string, eventData: DropFileEventData) */
  function SubscribeToEvent(
    sender: Object,
    eventName: 'DropFile',
    callback: (this: void, eventType: StringHash | string, eventData: DropFileEventData) => void,
  ): void
  /** @luaParameterTypes Object,"DumpTest",fun(eventType: StringHash|string, eventData: DumpTestEventData) */
  function SubscribeToEvent(
    sender: Object,
    eventName: 'DumpTest',
    callback: (this: void, eventType: StringHash | string, eventData: DumpTestEventData) => void,
  ): void
  /** @luaParameterTypes Object,"ElementAdded",fun(eventType: StringHash|string, eventData: ElementAddedEventData) */
  function SubscribeToEvent(
    sender: Object,
    eventName: 'ElementAdded',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: ElementAddedEventData,
    ) => void,
  ): void
  /** @luaParameterTypes Object,"ElementRemoved",fun(eventType: StringHash|string, eventData: ElementRemovedEventData) */
  function SubscribeToEvent(
    sender: Object,
    eventName: 'ElementRemoved',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: ElementRemovedEventData,
    ) => void,
  ): void
  /** @luaParameterTypes Object,"EndAllViewsRender",fun(eventType: StringHash|string, eventData: EndAllViewsRenderEventData) */
  function SubscribeToEvent(
    sender: Object,
    eventName: 'EndAllViewsRender',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: EndAllViewsRenderEventData,
    ) => void,
  ): void
  /** @luaParameterTypes Object,"EndFrame",fun(eventType: StringHash|string, eventData: EndFrameEventData) */
  function SubscribeToEvent(
    sender: Object,
    eventName: 'EndFrame',
    callback: (this: void, eventType: StringHash | string, eventData: EndFrameEventData) => void,
  ): void
  /** @luaParameterTypes Object,"EndRendering",fun(eventType: StringHash|string, eventData: EndRenderingEventData) */
  function SubscribeToEvent(
    sender: Object,
    eventName: 'EndRendering',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: EndRenderingEventData,
    ) => void,
  ): void
  /** @luaParameterTypes Object,"EndViewRender",fun(eventType: StringHash|string, eventData: EndViewRenderEventData) */
  function SubscribeToEvent(
    sender: Object,
    eventName: 'EndViewRender',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: EndViewRenderEventData,
    ) => void,
  ): void
  /** @luaParameterTypes Object,"EndViewUpdate",fun(eventType: StringHash|string, eventData: EndViewUpdateEventData) */
  function SubscribeToEvent(
    sender: Object,
    eventName: 'EndViewUpdate',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: EndViewUpdateEventData,
    ) => void,
  ): void
  /** @luaParameterTypes Object,"ExitRequested",fun(eventType: StringHash|string, eventData: ExitRequestedEventData) */
  function SubscribeToEvent(
    sender: Object,
    eventName: 'ExitRequested',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: ExitRequestedEventData,
    ) => void,
  ): void
  /** @luaParameterTypes Object,"FileChanged",fun(eventType: StringHash|string, eventData: FileChangedEventData) */
  function SubscribeToEvent(
    sender: Object,
    eventName: 'FileChanged',
    callback: (this: void, eventType: StringHash | string, eventData: FileChangedEventData) => void,
  ): void
  /** @luaParameterTypes Object,"FileSelected",fun(eventType: StringHash|string, eventData: FileSelectedEventData) */
  function SubscribeToEvent(
    sender: Object,
    eventName: 'FileSelected',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: FileSelectedEventData,
    ) => void,
  ): void
  /** @luaParameterTypes Object,"FinishResources",fun(eventType: StringHash|string, eventData: FinishResourcesEventData) */
  function SubscribeToEvent(
    sender: Object,
    eventName: 'FinishResources',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: FinishResourcesEventData,
    ) => void,
  ): void
  /** @luaParameterTypes Object,"FocusChanged",fun(eventType: StringHash|string, eventData: FocusChangedEventData) */
  function SubscribeToEvent(
    sender: Object,
    eventName: 'FocusChanged',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: FocusChangedEventData,
    ) => void,
  ): void
  /** @luaParameterTypes Object,"Focused",fun(eventType: StringHash|string, eventData: FocusedEventData) */
  function SubscribeToEvent(
    sender: Object,
    eventName: 'Focused',
    callback: (this: void, eventType: StringHash | string, eventData: FocusedEventData) => void,
  ): void
  /** @luaParameterTypes Object,"FrameIdle",fun(eventType: StringHash|string, eventData: FrameIdleEventData) */
  function SubscribeToEvent(
    sender: Object,
    eventName: 'FrameIdle',
    callback: (this: void, eventType: StringHash | string, eventData: FrameIdleEventData) => void,
  ): void
  /** @luaParameterTypes Object,"GPUHandleChanged",fun(eventType: StringHash|string, eventData: GPUHandleChangedEventData) */
  function SubscribeToEvent(
    sender: Object,
    eventName: 'GPUHandleChanged',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: GPUHandleChangedEventData,
    ) => void,
  ): void
  /** @luaParameterTypes Object,"GameSessionStarted",fun(eventType: StringHash|string, eventData: GameSessionStartedEventData) */
  function SubscribeToEvent(
    sender: Object,
    eventName: 'GameSessionStarted',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: GameSessionStartedEventData,
    ) => void,
  ): void
  /** @luaParameterTypes Object,"GestureInput",fun(eventType: StringHash|string, eventData: GestureInputEventData) */
  function SubscribeToEvent(
    sender: Object,
    eventName: 'GestureInput',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: GestureInputEventData,
    ) => void,
  ): void
  /** @luaParameterTypes Object,"GestureRecorded",fun(eventType: StringHash|string, eventData: GestureRecordedEventData) */
  function SubscribeToEvent(
    sender: Object,
    eventName: 'GestureRecorded',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: GestureRecordedEventData,
    ) => void,
  ): void
  /** @luaParameterTypes Object,"HoverBegin",fun(eventType: StringHash|string, eventData: HoverBeginEventData) */
  function SubscribeToEvent(
    sender: Object,
    eventName: 'HoverBegin',
    callback: (this: void, eventType: StringHash | string, eventData: HoverBeginEventData) => void,
  ): void
  /** @luaParameterTypes Object,"HoverEnd",fun(eventType: StringHash|string, eventData: HoverEndEventData) */
  function SubscribeToEvent(
    sender: Object,
    eventName: 'HoverEnd',
    callback: (this: void, eventType: StringHash | string, eventData: HoverEndEventData) => void,
  ): void
  /** @luaParameterTypes Object,"IKEffectorTargetChanged",fun(eventType: StringHash|string, eventData: IKEffectorTargetChangedEventData) */
  function SubscribeToEvent(
    sender: Object,
    eventName: 'IKEffectorTargetChanged',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: IKEffectorTargetChangedEventData,
    ) => void,
  ): void
  /** @luaParameterTypes Object,"InputBegin",fun(eventType: StringHash|string, eventData: InputBeginEventData) */
  function SubscribeToEvent(
    sender: Object,
    eventName: 'InputBegin',
    callback: (this: void, eventType: StringHash | string, eventData: InputBeginEventData) => void,
  ): void
  /** @luaParameterTypes Object,"InputEnd",fun(eventType: StringHash|string, eventData: InputEndEventData) */
  function SubscribeToEvent(
    sender: Object,
    eventName: 'InputEnd',
    callback: (this: void, eventType: StringHash | string, eventData: InputEndEventData) => void,
  ): void
  /** @luaParameterTypes Object,"InputFocus",fun(eventType: StringHash|string, eventData: InputFocusEventData) */
  function SubscribeToEvent(
    sender: Object,
    eventName: 'InputFocus',
    callback: (this: void, eventType: StringHash | string, eventData: InputFocusEventData) => void,
  ): void
  /** @luaParameterTypes Object,"InputReset",fun(eventType: StringHash|string, eventData: InputResetEventData) */
  function SubscribeToEvent(
    sender: Object,
    eventName: 'InputReset',
    callback: (this: void, eventType: StringHash | string, eventData: InputResetEventData) => void,
  ): void
  /** @luaParameterTypes Object,"InterceptNetworkUpdate",fun(eventType: StringHash|string, eventData: InterceptNetworkUpdateEventData) */
  function SubscribeToEvent(
    sender: Object,
    eventName: 'InterceptNetworkUpdate',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: InterceptNetworkUpdateEventData,
    ) => void,
  ): void
  /** @luaParameterTypes Object,"ItemClicked",fun(eventType: StringHash|string, eventData: ItemClickedEventData) */
  function SubscribeToEvent(
    sender: Object,
    eventName: 'ItemClicked',
    callback: (this: void, eventType: StringHash | string, eventData: ItemClickedEventData) => void,
  ): void
  /** @luaParameterTypes Object,"ItemDeselected",fun(eventType: StringHash|string, eventData: ItemDeselectedEventData) */
  function SubscribeToEvent(
    sender: Object,
    eventName: 'ItemDeselected',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: ItemDeselectedEventData,
    ) => void,
  ): void
  /** @luaParameterTypes Object,"ItemDoubleClicked",fun(eventType: StringHash|string, eventData: ItemDoubleClickedEventData) */
  function SubscribeToEvent(
    sender: Object,
    eventName: 'ItemDoubleClicked',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: ItemDoubleClickedEventData,
    ) => void,
  ): void
  /** @luaParameterTypes Object,"ItemSelected",fun(eventType: StringHash|string, eventData: ItemSelectedEventData) */
  function SubscribeToEvent(
    sender: Object,
    eventName: 'ItemSelected',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: ItemSelectedEventData,
    ) => void,
  ): void
  /** @luaParameterTypes Object,"JoystickAxisMove",fun(eventType: StringHash|string, eventData: JoystickAxisMoveEventData) */
  function SubscribeToEvent(
    sender: Object,
    eventName: 'JoystickAxisMove',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: JoystickAxisMoveEventData,
    ) => void,
  ): void
  /** @luaParameterTypes Object,"JoystickButtonDown",fun(eventType: StringHash|string, eventData: JoystickButtonDownEventData) */
  function SubscribeToEvent(
    sender: Object,
    eventName: 'JoystickButtonDown',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: JoystickButtonDownEventData,
    ) => void,
  ): void
  /** @luaParameterTypes Object,"JoystickButtonUp",fun(eventType: StringHash|string, eventData: JoystickButtonUpEventData) */
  function SubscribeToEvent(
    sender: Object,
    eventName: 'JoystickButtonUp',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: JoystickButtonUpEventData,
    ) => void,
  ): void
  /** @luaParameterTypes Object,"JoystickConnected",fun(eventType: StringHash|string, eventData: JoystickConnectedEventData) */
  function SubscribeToEvent(
    sender: Object,
    eventName: 'JoystickConnected',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: JoystickConnectedEventData,
    ) => void,
  ): void
  /** @luaParameterTypes Object,"JoystickDisconnected",fun(eventType: StringHash|string, eventData: JoystickDisconnectedEventData) */
  function SubscribeToEvent(
    sender: Object,
    eventName: 'JoystickDisconnected',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: JoystickDisconnectedEventData,
    ) => void,
  ): void
  /** @luaParameterTypes Object,"JoystickHatMove",fun(eventType: StringHash|string, eventData: JoystickHatMoveEventData) */
  function SubscribeToEvent(
    sender: Object,
    eventName: 'JoystickHatMove',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: JoystickHatMoveEventData,
    ) => void,
  ): void
  /** @luaParameterTypes Object,"KeyDown",fun(eventType: StringHash|string, eventData: KeyDownEventData) */
  function SubscribeToEvent(
    sender: Object,
    eventName: 'KeyDown',
    callback: (this: void, eventType: StringHash | string, eventData: KeyDownEventData) => void,
  ): void
  /** @luaParameterTypes Object,"KeyUp",fun(eventType: StringHash|string, eventData: KeyUpEventData) */
  function SubscribeToEvent(
    sender: Object,
    eventName: 'KeyUp',
    callback: (this: void, eventType: StringHash | string, eventData: KeyUpEventData) => void,
  ): void
  /** @luaParameterTypes Object,"LayoutUpdated",fun(eventType: StringHash|string, eventData: LayoutUpdatedEventData) */
  function SubscribeToEvent(
    sender: Object,
    eventName: 'LayoutUpdated',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: LayoutUpdatedEventData,
    ) => void,
  ): void
  /** @luaParameterTypes Object,"LoadFailed",fun(eventType: StringHash|string, eventData: LoadFailedEventData) */
  function SubscribeToEvent(
    sender: Object,
    eventName: 'LoadFailed',
    callback: (this: void, eventType: StringHash | string, eventData: LoadFailedEventData) => void,
  ): void
  /** @luaParameterTypes Object,"LogMessage",fun(eventType: StringHash|string, eventData: LogMessageEventData) */
  function SubscribeToEvent(
    sender: Object,
    eventName: 'LogMessage',
    callback: (this: void, eventType: StringHash | string, eventData: LogMessageEventData) => void,
  ): void
  /** @luaParameterTypes Object,"MenuSelected",fun(eventType: StringHash|string, eventData: MenuSelectedEventData) */
  function SubscribeToEvent(
    sender: Object,
    eventName: 'MenuSelected',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: MenuSelectedEventData,
    ) => void,
  ): void
  /** @luaParameterTypes Object,"MergeLight",fun(eventType: StringHash|string, eventData: MergeLightEventData) */
  function SubscribeToEvent(
    sender: Object,
    eventName: 'MergeLight',
    callback: (this: void, eventType: StringHash | string, eventData: MergeLightEventData) => void,
  ): void
  /** @luaParameterTypes Object,"MessageACK",fun(eventType: StringHash|string, eventData: MessageACKEventData) */
  function SubscribeToEvent(
    sender: Object,
    eventName: 'MessageACK',
    callback: (this: void, eventType: StringHash | string, eventData: MessageACKEventData) => void,
  ): void
  /** @luaParameterTypes Object,"ModalChanged",fun(eventType: StringHash|string, eventData: ModalChangedEventData) */
  function SubscribeToEvent(
    sender: Object,
    eventName: 'ModalChanged',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: ModalChangedEventData,
    ) => void,
  ): void
  /** @luaParameterTypes Object,"MouseButtonDown",fun(eventType: StringHash|string, eventData: MouseButtonDownEventData) */
  function SubscribeToEvent(
    sender: Object,
    eventName: 'MouseButtonDown',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: MouseButtonDownEventData,
    ) => void,
  ): void
  /** @luaParameterTypes Object,"MouseButtonUp",fun(eventType: StringHash|string, eventData: MouseButtonUpEventData) */
  function SubscribeToEvent(
    sender: Object,
    eventName: 'MouseButtonUp',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: MouseButtonUpEventData,
    ) => void,
  ): void
  /** @luaParameterTypes Object,"MouseModeChanged",fun(eventType: StringHash|string, eventData: MouseModeChangedEventData) */
  function SubscribeToEvent(
    sender: Object,
    eventName: 'MouseModeChanged',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: MouseModeChangedEventData,
    ) => void,
  ): void
  /** @luaParameterTypes Object,"MouseMove",fun(eventType: StringHash|string, eventData: MouseMoveEventData) */
  function SubscribeToEvent(
    sender: Object,
    eventName: 'MouseMove',
    callback: (this: void, eventType: StringHash | string, eventData: MouseMoveEventData) => void,
  ): void
  /** @luaParameterTypes Object,"MouseVisibleChanged",fun(eventType: StringHash|string, eventData: MouseVisibleChangedEventData) */
  function SubscribeToEvent(
    sender: Object,
    eventName: 'MouseVisibleChanged',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: MouseVisibleChangedEventData,
    ) => void,
  ): void
  /** @luaParameterTypes Object,"MouseWheel",fun(eventType: StringHash|string, eventData: MouseWheelEventData) */
  function SubscribeToEvent(
    sender: Object,
    eventName: 'MouseWheel',
    callback: (this: void, eventType: StringHash | string, eventData: MouseWheelEventData) => void,
  ): void
  /** @luaParameterTypes Object,"MultiGesture",fun(eventType: StringHash|string, eventData: MultiGestureEventData) */
  function SubscribeToEvent(
    sender: Object,
    eventName: 'MultiGesture',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: MultiGestureEventData,
    ) => void,
  ): void
  /** @luaParameterTypes Object,"NameChanged",fun(eventType: StringHash|string, eventData: NameChangedEventData) */
  function SubscribeToEvent(
    sender: Object,
    eventName: 'NameChanged',
    callback: (this: void, eventType: StringHash | string, eventData: NameChangedEventData) => void,
  ): void
  /** @luaParameterTypes Object,"NanoVGRender",fun(eventType: StringHash|string, eventData: NanoVGRenderEventData) */
  function SubscribeToEvent(
    sender: Object,
    eventName: 'NanoVGRender',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: NanoVGRenderEventData,
    ) => void,
  ): void
  /** @luaParameterTypes Object,"NavigationAllTilesRemoved",fun(eventType: StringHash|string, eventData: NavigationAllTilesRemovedEventData) */
  function SubscribeToEvent(
    sender: Object,
    eventName: 'NavigationAllTilesRemoved',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: NavigationAllTilesRemovedEventData,
    ) => void,
  ): void
  /** @luaParameterTypes Object,"NavigationAreaRebuilt",fun(eventType: StringHash|string, eventData: NavigationAreaRebuiltEventData) */
  function SubscribeToEvent(
    sender: Object,
    eventName: 'NavigationAreaRebuilt',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: NavigationAreaRebuiltEventData,
    ) => void,
  ): void
  /** @luaParameterTypes Object,"NavigationMeshRebuilt",fun(eventType: StringHash|string, eventData: NavigationMeshRebuiltEventData) */
  function SubscribeToEvent(
    sender: Object,
    eventName: 'NavigationMeshRebuilt',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: NavigationMeshRebuiltEventData,
    ) => void,
  ): void
  /** @luaParameterTypes Object,"NavigationObstacleAdded",fun(eventType: StringHash|string, eventData: NavigationObstacleAddedEventData) */
  function SubscribeToEvent(
    sender: Object,
    eventName: 'NavigationObstacleAdded',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: NavigationObstacleAddedEventData,
    ) => void,
  ): void
  /** @luaParameterTypes Object,"NavigationObstacleRemoved",fun(eventType: StringHash|string, eventData: NavigationObstacleRemovedEventData) */
  function SubscribeToEvent(
    sender: Object,
    eventName: 'NavigationObstacleRemoved',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: NavigationObstacleRemovedEventData,
    ) => void,
  ): void
  /** @luaParameterTypes Object,"NavigationTileAdded",fun(eventType: StringHash|string, eventData: NavigationTileAddedEventData) */
  function SubscribeToEvent(
    sender: Object,
    eventName: 'NavigationTileAdded',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: NavigationTileAddedEventData,
    ) => void,
  ): void
  /** @luaParameterTypes Object,"NavigationTileRemoved",fun(eventType: StringHash|string, eventData: NavigationTileRemovedEventData) */
  function SubscribeToEvent(
    sender: Object,
    eventName: 'NavigationTileRemoved',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: NavigationTileRemovedEventData,
    ) => void,
  ): void
  /** @luaParameterTypes Object,"NetworkBanned",fun(eventType: StringHash|string, eventData: NetworkBannedEventData) */
  function SubscribeToEvent(
    sender: Object,
    eventName: 'NetworkBanned',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: NetworkBannedEventData,
    ) => void,
  ): void
  /** @luaParameterTypes Object,"NetworkHostDiscovered",fun(eventType: StringHash|string, eventData: NetworkHostDiscoveredEventData) */
  function SubscribeToEvent(
    sender: Object,
    eventName: 'NetworkHostDiscovered',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: NetworkHostDiscoveredEventData,
    ) => void,
  ): void
  /** @luaParameterTypes Object,"NetworkInvalidPassword",fun(eventType: StringHash|string, eventData: NetworkInvalidPasswordEventData) */
  function SubscribeToEvent(
    sender: Object,
    eventName: 'NetworkInvalidPassword',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: NetworkInvalidPasswordEventData,
    ) => void,
  ): void
  /** @luaParameterTypes Object,"NetworkMessage",fun(eventType: StringHash|string, eventData: NetworkMessageEventData) */
  function SubscribeToEvent(
    sender: Object,
    eventName: 'NetworkMessage',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: NetworkMessageEventData,
    ) => void,
  ): void
  /** @luaParameterTypes Object,"NetworkNatMasterConnectionFailed",fun(eventType: StringHash|string, eventData: NetworkNatMasterConnectionFailedEventData) */
  function SubscribeToEvent(
    sender: Object,
    eventName: 'NetworkNatMasterConnectionFailed',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: NetworkNatMasterConnectionFailedEventData,
    ) => void,
  ): void
  /** @luaParameterTypes Object,"NetworkNatMasterConnectionSucceeded",fun(eventType: StringHash|string, eventData: NetworkNatMasterConnectionSucceededEventData) */
  function SubscribeToEvent(
    sender: Object,
    eventName: 'NetworkNatMasterConnectionSucceeded',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: NetworkNatMasterConnectionSucceededEventData,
    ) => void,
  ): void
  /** @luaParameterTypes Object,"NetworkNatPunchtroughFailed",fun(eventType: StringHash|string, eventData: NetworkNatPunchtroughFailedEventData) */
  function SubscribeToEvent(
    sender: Object,
    eventName: 'NetworkNatPunchtroughFailed',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: NetworkNatPunchtroughFailedEventData,
    ) => void,
  ): void
  /** @luaParameterTypes Object,"NetworkNatPunchtroughSucceeded",fun(eventType: StringHash|string, eventData: NetworkNatPunchtroughSucceededEventData) */
  function SubscribeToEvent(
    sender: Object,
    eventName: 'NetworkNatPunchtroughSucceeded',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: NetworkNatPunchtroughSucceededEventData,
    ) => void,
  ): void
  /** @luaParameterTypes Object,"NetworkReconnected",fun(eventType: StringHash|string, eventData: NetworkReconnectedEventData) */
  function SubscribeToEvent(
    sender: Object,
    eventName: 'NetworkReconnected',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: NetworkReconnectedEventData,
    ) => void,
  ): void
  /** @luaParameterTypes Object,"NetworkReconnecting",fun(eventType: StringHash|string, eventData: NetworkReconnectingEventData) */
  function SubscribeToEvent(
    sender: Object,
    eventName: 'NetworkReconnecting',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: NetworkReconnectingEventData,
    ) => void,
  ): void
  /** @luaParameterTypes Object,"NetworkSceneLoadFailed",fun(eventType: StringHash|string, eventData: NetworkSceneLoadFailedEventData) */
  function SubscribeToEvent(
    sender: Object,
    eventName: 'NetworkSceneLoadFailed',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: NetworkSceneLoadFailedEventData,
    ) => void,
  ): void
  /** @luaParameterTypes Object,"NetworkUpdate",fun(eventType: StringHash|string, eventData: NetworkUpdateEventData) */
  function SubscribeToEvent(
    sender: Object,
    eventName: 'NetworkUpdate',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: NetworkUpdateEventData,
    ) => void,
  ): void
  /** @luaParameterTypes Object,"NetworkUpdateSent",fun(eventType: StringHash|string, eventData: NetworkUpdateSentEventData) */
  function SubscribeToEvent(
    sender: Object,
    eventName: 'NetworkUpdateSent',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: NetworkUpdateSentEventData,
    ) => void,
  ): void
  /** @luaParameterTypes Object,"NodeAdded",fun(eventType: StringHash|string, eventData: NodeAddedEventData) */
  function SubscribeToEvent(
    sender: Object,
    eventName: 'NodeAdded',
    callback: (this: void, eventType: StringHash | string, eventData: NodeAddedEventData) => void,
  ): void
  /** @luaParameterTypes Object,"NodeBeginContact2D",fun(eventType: StringHash|string, eventData: NodeBeginContact2DEventData) */
  function SubscribeToEvent(
    sender: Object,
    eventName: 'NodeBeginContact2D',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: NodeBeginContact2DEventData,
    ) => void,
  ): void
  /** @luaParameterTypes Object,"NodeCloned",fun(eventType: StringHash|string, eventData: NodeClonedEventData) */
  function SubscribeToEvent(
    sender: Object,
    eventName: 'NodeCloned',
    callback: (this: void, eventType: StringHash | string, eventData: NodeClonedEventData) => void,
  ): void
  /** @luaParameterTypes Object,"NodeCollision",fun(eventType: StringHash|string, eventData: NodeCollisionEventData) */
  function SubscribeToEvent(
    sender: Object,
    eventName: 'NodeCollision',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: NodeCollisionEventData,
    ) => void,
  ): void
  /** @luaParameterTypes Object,"NodeCollisionEnd",fun(eventType: StringHash|string, eventData: NodeCollisionEndEventData) */
  function SubscribeToEvent(
    sender: Object,
    eventName: 'NodeCollisionEnd',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: NodeCollisionEndEventData,
    ) => void,
  ): void
  /** @luaParameterTypes Object,"NodeCollisionStart",fun(eventType: StringHash|string, eventData: NodeCollisionStartEventData) */
  function SubscribeToEvent(
    sender: Object,
    eventName: 'NodeCollisionStart',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: NodeCollisionStartEventData,
    ) => void,
  ): void
  /** @luaParameterTypes Object,"NodeEnabledChanged",fun(eventType: StringHash|string, eventData: NodeEnabledChangedEventData) */
  function SubscribeToEvent(
    sender: Object,
    eventName: 'NodeEnabledChanged',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: NodeEnabledChangedEventData,
    ) => void,
  ): void
  /** @luaParameterTypes Object,"NodeEndContact2D",fun(eventType: StringHash|string, eventData: NodeEndContact2DEventData) */
  function SubscribeToEvent(
    sender: Object,
    eventName: 'NodeEndContact2D',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: NodeEndContact2DEventData,
    ) => void,
  ): void
  /** @luaParameterTypes Object,"NodeNameChanged",fun(eventType: StringHash|string, eventData: NodeNameChangedEventData) */
  function SubscribeToEvent(
    sender: Object,
    eventName: 'NodeNameChanged',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: NodeNameChangedEventData,
    ) => void,
  ): void
  /** @luaParameterTypes Object,"NodeRemoved",fun(eventType: StringHash|string, eventData: NodeRemovedEventData) */
  function SubscribeToEvent(
    sender: Object,
    eventName: 'NodeRemoved',
    callback: (this: void, eventType: StringHash | string, eventData: NodeRemovedEventData) => void,
  ): void
  /** @luaParameterTypes Object,"NodeTagAdded",fun(eventType: StringHash|string, eventData: NodeTagAddedEventData) */
  function SubscribeToEvent(
    sender: Object,
    eventName: 'NodeTagAdded',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: NodeTagAddedEventData,
    ) => void,
  ): void
  /** @luaParameterTypes Object,"NodeTagRemoved",fun(eventType: StringHash|string, eventData: NodeTagRemovedEventData) */
  function SubscribeToEvent(
    sender: Object,
    eventName: 'NodeTagRemoved',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: NodeTagRemovedEventData,
    ) => void,
  ): void
  /** @luaParameterTypes Object,"NodeUpdateContact2D",fun(eventType: StringHash|string, eventData: NodeUpdateContact2DEventData) */
  function SubscribeToEvent(
    sender: Object,
    eventName: 'NodeUpdateContact2D',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: NodeUpdateContact2DEventData,
    ) => void,
  ): void
  /** @luaParameterTypes Object,"OrientationChanged",fun(eventType: StringHash|string, eventData: OrientationChangedEventData) */
  function SubscribeToEvent(
    sender: Object,
    eventName: 'OrientationChanged',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: OrientationChangedEventData,
    ) => void,
  ): void
  /** @luaParameterTypes Object,"ParticleEffectFinished",fun(eventType: StringHash|string, eventData: ParticleEffectFinishedEventData) */
  function SubscribeToEvent(
    sender: Object,
    eventName: 'ParticleEffectFinished',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: ParticleEffectFinishedEventData,
    ) => void,
  ): void
  /** @luaParameterTypes Object,"ParticlesDuration",fun(eventType: StringHash|string, eventData: ParticlesDurationEventData) */
  function SubscribeToEvent(
    sender: Object,
    eventName: 'ParticlesDuration',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: ParticlesDurationEventData,
    ) => void,
  ): void
  /** @luaParameterTypes Object,"ParticlesEnd",fun(eventType: StringHash|string, eventData: ParticlesEndEventData) */
  function SubscribeToEvent(
    sender: Object,
    eventName: 'ParticlesEnd',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: ParticlesEndEventData,
    ) => void,
  ): void
  /** @luaParameterTypes Object,"PhysicsBeginContact2D",fun(eventType: StringHash|string, eventData: PhysicsBeginContact2DEventData) */
  function SubscribeToEvent(
    sender: Object,
    eventName: 'PhysicsBeginContact2D',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: PhysicsBeginContact2DEventData,
    ) => void,
  ): void
  /** @luaParameterTypes Object,"PhysicsCollision",fun(eventType: StringHash|string, eventData: PhysicsCollisionEventData) */
  function SubscribeToEvent(
    sender: Object,
    eventName: 'PhysicsCollision',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: PhysicsCollisionEventData,
    ) => void,
  ): void
  /** @luaParameterTypes Object,"PhysicsCollisionEnd",fun(eventType: StringHash|string, eventData: PhysicsCollisionEndEventData) */
  function SubscribeToEvent(
    sender: Object,
    eventName: 'PhysicsCollisionEnd',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: PhysicsCollisionEndEventData,
    ) => void,
  ): void
  /** @luaParameterTypes Object,"PhysicsCollisionStart",fun(eventType: StringHash|string, eventData: PhysicsCollisionStartEventData) */
  function SubscribeToEvent(
    sender: Object,
    eventName: 'PhysicsCollisionStart',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: PhysicsCollisionStartEventData,
    ) => void,
  ): void
  /** @luaParameterTypes Object,"PhysicsEndContact2D",fun(eventType: StringHash|string, eventData: PhysicsEndContact2DEventData) */
  function SubscribeToEvent(
    sender: Object,
    eventName: 'PhysicsEndContact2D',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: PhysicsEndContact2DEventData,
    ) => void,
  ): void
  /** @luaParameterTypes Object,"PhysicsMotionStates",fun(eventType: StringHash|string, eventData: PhysicsMotionStatesEventData) */
  function SubscribeToEvent(
    sender: Object,
    eventName: 'PhysicsMotionStates',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: PhysicsMotionStatesEventData,
    ) => void,
  ): void
  /** @luaParameterTypes Object,"PhysicsPostStep",fun(eventType: StringHash|string, eventData: PhysicsPostStepEventData) */
  function SubscribeToEvent(
    sender: Object,
    eventName: 'PhysicsPostStep',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: PhysicsPostStepEventData,
    ) => void,
  ): void
  /** @luaParameterTypes Object,"PhysicsPreStep",fun(eventType: StringHash|string, eventData: PhysicsPreStepEventData) */
  function SubscribeToEvent(
    sender: Object,
    eventName: 'PhysicsPreStep',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: PhysicsPreStepEventData,
    ) => void,
  ): void
  /** @luaParameterTypes Object,"PhysicsUpdateContact2D",fun(eventType: StringHash|string, eventData: PhysicsUpdateContact2DEventData) */
  function SubscribeToEvent(
    sender: Object,
    eventName: 'PhysicsUpdateContact2D',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: PhysicsUpdateContact2DEventData,
    ) => void,
  ): void
  /** @luaParameterTypes Object,"PlayerSessionDisconnected",fun(eventType: StringHash|string, eventData: PlayerSessionDisconnectedEventData) */
  function SubscribeToEvent(
    sender: Object,
    eventName: 'PlayerSessionDisconnected',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: PlayerSessionDisconnectedEventData,
    ) => void,
  ): void
  /** @luaParameterTypes Object,"PlayerSessionJoined",fun(eventType: StringHash|string, eventData: PlayerSessionJoinedEventData) */
  function SubscribeToEvent(
    sender: Object,
    eventName: 'PlayerSessionJoined',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: PlayerSessionJoinedEventData,
    ) => void,
  ): void
  /** @luaParameterTypes Object,"PlayerSessionLeft",fun(eventType: StringHash|string, eventData: PlayerSessionLeftEventData) */
  function SubscribeToEvent(
    sender: Object,
    eventName: 'PlayerSessionLeft',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: PlayerSessionLeftEventData,
    ) => void,
  ): void
  /** @luaParameterTypes Object,"PlayerSessionReconnected",fun(eventType: StringHash|string, eventData: PlayerSessionReconnectedEventData) */
  function SubscribeToEvent(
    sender: Object,
    eventName: 'PlayerSessionReconnected',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: PlayerSessionReconnectedEventData,
    ) => void,
  ): void
  /** @luaParameterTypes Object,"Positioned",fun(eventType: StringHash|string, eventData: PositionedEventData) */
  function SubscribeToEvent(
    sender: Object,
    eventName: 'Positioned',
    callback: (this: void, eventType: StringHash | string, eventData: PositionedEventData) => void,
  ): void
  /** @luaParameterTypes Object,"PostPreRenderUI",fun(eventType: StringHash|string, eventData: PostPreRenderUIEventData) */
  function SubscribeToEvent(
    sender: Object,
    eventName: 'PostPreRenderUI',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: PostPreRenderUIEventData,
    ) => void,
  ): void
  /** @luaParameterTypes Object,"PostRenderUI",fun(eventType: StringHash|string, eventData: PostRenderUIEventData) */
  function SubscribeToEvent(
    sender: Object,
    eventName: 'PostRenderUI',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: PostRenderUIEventData,
    ) => void,
  ): void
  /** @luaParameterTypes Object,"PostRenderUpdate",fun(eventType: StringHash|string, eventData: PostRenderUpdateEventData) */
  function SubscribeToEvent(
    sender: Object,
    eventName: 'PostRenderUpdate',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: PostRenderUpdateEventData,
    ) => void,
  ): void
  /** @luaParameterTypes Object,"PostUpdate",fun(eventType: StringHash|string, eventData: PostUpdateEventData) */
  function SubscribeToEvent(
    sender: Object,
    eventName: 'PostUpdate',
    callback: (this: void, eventType: StringHash | string, eventData: PostUpdateEventData) => void,
  ): void
  /** @luaParameterTypes Object,"PreEndFrame",fun(eventType: StringHash|string, eventData: PreEndFrameEventData) */
  function SubscribeToEvent(
    sender: Object,
    eventName: 'PreEndFrame',
    callback: (this: void, eventType: StringHash | string, eventData: PreEndFrameEventData) => void,
  ): void
  /** @luaParameterTypes Object,"PreRenderUI",fun(eventType: StringHash|string, eventData: PreRenderUIEventData) */
  function SubscribeToEvent(
    sender: Object,
    eventName: 'PreRenderUI',
    callback: (this: void, eventType: StringHash | string, eventData: PreRenderUIEventData) => void,
  ): void
  /** @luaParameterTypes Object,"PreRenderUpdate",fun(eventType: StringHash|string, eventData: PreRenderUpdateEventData) */
  function SubscribeToEvent(
    sender: Object,
    eventName: 'PreRenderUpdate',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: PreRenderUpdateEventData,
    ) => void,
  ): void
  /** @luaParameterTypes Object,"Pressed",fun(eventType: StringHash|string, eventData: PressedEventData) */
  function SubscribeToEvent(
    sender: Object,
    eventName: 'Pressed',
    callback: (this: void, eventType: StringHash | string, eventData: PressedEventData) => void,
  ): void
  /** @luaParameterTypes Object,"ProgressBarChanged",fun(eventType: StringHash|string, eventData: ProgressBarChangedEventData) */
  function SubscribeToEvent(
    sender: Object,
    eventName: 'ProgressBarChanged',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: ProgressBarChangedEventData,
    ) => void,
  ): void
  /** @luaParameterTypes Object,"Released",fun(eventType: StringHash|string, eventData: ReleasedEventData) */
  function SubscribeToEvent(
    sender: Object,
    eventName: 'Released',
    callback: (this: void, eventType: StringHash | string, eventData: ReleasedEventData) => void,
  ): void
  /** @luaParameterTypes Object,"ReloadFailed",fun(eventType: StringHash|string, eventData: ReloadFailedEventData) */
  function SubscribeToEvent(
    sender: Object,
    eventName: 'ReloadFailed',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: ReloadFailedEventData,
    ) => void,
  ): void
  /** @luaParameterTypes Object,"ReloadFinished",fun(eventType: StringHash|string, eventData: ReloadFinishedEventData) */
  function SubscribeToEvent(
    sender: Object,
    eventName: 'ReloadFinished',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: ReloadFinishedEventData,
    ) => void,
  ): void
  /** @luaParameterTypes Object,"ReloadStarted",fun(eventType: StringHash|string, eventData: ReloadStartedEventData) */
  function SubscribeToEvent(
    sender: Object,
    eventName: 'ReloadStarted',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: ReloadStartedEventData,
    ) => void,
  ): void
  /** @luaParameterTypes Object,"RemoteEventData",fun(eventType: StringHash|string, eventData: RemoteEventDataEventData) */
  function SubscribeToEvent(
    sender: Object,
    eventName: 'RemoteEventData',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: RemoteEventDataEventData,
    ) => void,
  ): void
  /** @luaParameterTypes Object,"RenderPathEvent",fun(eventType: StringHash|string, eventData: RenderPathEventEventData) */
  function SubscribeToEvent(
    sender: Object,
    eventName: 'RenderPathEvent',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: RenderPathEventEventData,
    ) => void,
  ): void
  /** @luaParameterTypes Object,"RenderQualityApply",fun(eventType: StringHash|string, eventData: RenderQualityApplyEventData) */
  function SubscribeToEvent(
    sender: Object,
    eventName: 'RenderQualityApply',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: RenderQualityApplyEventData,
    ) => void,
  ): void
  /** @luaParameterTypes Object,"RenderSurfaceUpdate",fun(eventType: StringHash|string, eventData: RenderSurfaceUpdateEventData) */
  function SubscribeToEvent(
    sender: Object,
    eventName: 'RenderSurfaceUpdate',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: RenderSurfaceUpdateEventData,
    ) => void,
  ): void
  /** @luaParameterTypes Object,"RenderUpdate",fun(eventType: StringHash|string, eventData: RenderUpdateEventData) */
  function SubscribeToEvent(
    sender: Object,
    eventName: 'RenderUpdate',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: RenderUpdateEventData,
    ) => void,
  ): void
  /** @luaParameterTypes Object,"Resized",fun(eventType: StringHash|string, eventData: ResizedEventData) */
  function SubscribeToEvent(
    sender: Object,
    eventName: 'Resized',
    callback: (this: void, eventType: StringHash | string, eventData: ResizedEventData) => void,
  ): void
  /** @luaParameterTypes Object,"ResourceBackgroundLoaded",fun(eventType: StringHash|string, eventData: ResourceBackgroundLoadedEventData) */
  function SubscribeToEvent(
    sender: Object,
    eventName: 'ResourceBackgroundLoaded',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: ResourceBackgroundLoadedEventData,
    ) => void,
  ): void
  /** @luaParameterTypes Object,"ResourceNotFound",fun(eventType: StringHash|string, eventData: ResourceNotFoundEventData) */
  function SubscribeToEvent(
    sender: Object,
    eventName: 'ResourceNotFound',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: ResourceNotFoundEventData,
    ) => void,
  ): void
  /** @luaParameterTypes Object,"RuntimeDebuggerSelectionChanged",fun(eventType: StringHash|string, eventData: RuntimeDebuggerSelectionChangedEventData) */
  function SubscribeToEvent(
    sender: Object,
    eventName: 'RuntimeDebuggerSelectionChanged',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: RuntimeDebuggerSelectionChangedEventData,
    ) => void,
  ): void
  /** @luaParameterTypes Object,"SDLRawInput",fun(eventType: StringHash|string, eventData: SDLRawInputEventData) */
  function SubscribeToEvent(
    sender: Object,
    eventName: 'SDLRawInput',
    callback: (this: void, eventType: StringHash | string, eventData: SDLRawInputEventData) => void,
  ): void
  /** @luaParameterTypes Object,"SceneDrawableUpdateFinished",fun(eventType: StringHash|string, eventData: SceneDrawableUpdateFinishedEventData) */
  function SubscribeToEvent(
    sender: Object,
    eventName: 'SceneDrawableUpdateFinished',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: SceneDrawableUpdateFinishedEventData,
    ) => void,
  ): void
  /** @luaParameterTypes Object,"SceneLoadFinished",fun(eventType: StringHash|string, eventData: SceneLoadFinishedEventData) */
  function SubscribeToEvent(
    sender: Object,
    eventName: 'SceneLoadFinished',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: SceneLoadFinishedEventData,
    ) => void,
  ): void
  /** @luaParameterTypes Object,"ScenePostUpdate",fun(eventType: StringHash|string, eventData: ScenePostUpdateEventData) */
  function SubscribeToEvent(
    sender: Object,
    eventName: 'ScenePostUpdate',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: ScenePostUpdateEventData,
    ) => void,
  ): void
  /** @luaParameterTypes Object,"SceneSubsystemUpdate",fun(eventType: StringHash|string, eventData: SceneSubsystemUpdateEventData) */
  function SubscribeToEvent(
    sender: Object,
    eventName: 'SceneSubsystemUpdate',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: SceneSubsystemUpdateEventData,
    ) => void,
  ): void
  /** @luaParameterTypes Object,"SceneUpdate",fun(eventType: StringHash|string, eventData: SceneUpdateEventData) */
  function SubscribeToEvent(
    sender: Object,
    eventName: 'SceneUpdate',
    callback: (this: void, eventType: StringHash | string, eventData: SceneUpdateEventData) => void,
  ): void
  /** @luaParameterTypes Object,"ScreenMode",fun(eventType: StringHash|string, eventData: ScreenModeEventData) */
  function SubscribeToEvent(
    sender: Object,
    eventName: 'ScreenMode',
    callback: (this: void, eventType: StringHash | string, eventData: ScreenModeEventData) => void,
  ): void
  /** @luaParameterTypes Object,"ScrollBarChanged",fun(eventType: StringHash|string, eventData: ScrollBarChangedEventData) */
  function SubscribeToEvent(
    sender: Object,
    eventName: 'ScrollBarChanged',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: ScrollBarChangedEventData,
    ) => void,
  ): void
  /** @luaParameterTypes Object,"SelectionChanged",fun(eventType: StringHash|string, eventData: SelectionChangedEventData) */
  function SubscribeToEvent(
    sender: Object,
    eventName: 'SelectionChanged',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: SelectionChangedEventData,
    ) => void,
  ): void
  /** @luaParameterTypes Object,"ServerConnected",fun(eventType: StringHash|string, eventData: ServerConnectedEventData) */
  function SubscribeToEvent(
    sender: Object,
    eventName: 'ServerConnected',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: ServerConnectedEventData,
    ) => void,
  ): void
  /** @luaParameterTypes Object,"ServerDisconnected",fun(eventType: StringHash|string, eventData: ServerDisconnectedEventData) */
  function SubscribeToEvent(
    sender: Object,
    eventName: 'ServerDisconnected',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: ServerDisconnectedEventData,
    ) => void,
  ): void
  /** @luaParameterTypes Object,"ShaderCompile",fun(eventType: StringHash|string, eventData: ShaderCompileEventData) */
  function SubscribeToEvent(
    sender: Object,
    eventName: 'ShaderCompile',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: ShaderCompileEventData,
    ) => void,
  ): void
  /** @luaParameterTypes Object,"ShaderUncompress",fun(eventType: StringHash|string, eventData: ShaderUncompressEventData) */
  function SubscribeToEvent(
    sender: Object,
    eventName: 'ShaderUncompress',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: ShaderUncompressEventData,
    ) => void,
  ): void
  /** @luaParameterTypes Object,"SliderChanged",fun(eventType: StringHash|string, eventData: SliderChangedEventData) */
  function SubscribeToEvent(
    sender: Object,
    eventName: 'SliderChanged',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: SliderChangedEventData,
    ) => void,
  ): void
  /** @luaParameterTypes Object,"SliderPaged",fun(eventType: StringHash|string, eventData: SliderPagedEventData) */
  function SubscribeToEvent(
    sender: Object,
    eventName: 'SliderPaged',
    callback: (this: void, eventType: StringHash | string, eventData: SliderPagedEventData) => void,
  ): void
  /** @luaParameterTypes Object,"SoundFinished",fun(eventType: StringHash|string, eventData: SoundFinishedEventData) */
  function SubscribeToEvent(
    sender: Object,
    eventName: 'SoundFinished',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: SoundFinishedEventData,
    ) => void,
  ): void
  /** @luaParameterTypes Object,"TargetPositionChanged",fun(eventType: StringHash|string, eventData: TargetPositionChangedEventData) */
  function SubscribeToEvent(
    sender: Object,
    eventName: 'TargetPositionChanged',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: TargetPositionChangedEventData,
    ) => void,
  ): void
  /** @luaParameterTypes Object,"TargetRotationChanged",fun(eventType: StringHash|string, eventData: TargetRotationChangedEventData) */
  function SubscribeToEvent(
    sender: Object,
    eventName: 'TargetRotationChanged',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: TargetRotationChangedEventData,
    ) => void,
  ): void
  /** @luaParameterTypes Object,"TemporaryChanged",fun(eventType: StringHash|string, eventData: TemporaryChangedEventData) */
  function SubscribeToEvent(
    sender: Object,
    eventName: 'TemporaryChanged',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: TemporaryChangedEventData,
    ) => void,
  ): void
  /** @luaParameterTypes Object,"TerrainCreated",fun(eventType: StringHash|string, eventData: TerrainCreatedEventData) */
  function SubscribeToEvent(
    sender: Object,
    eventName: 'TerrainCreated',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: TerrainCreatedEventData,
    ) => void,
  ): void
  /** @luaParameterTypes Object,"TextChanged",fun(eventType: StringHash|string, eventData: TextChangedEventData) */
  function SubscribeToEvent(
    sender: Object,
    eventName: 'TextChanged',
    callback: (this: void, eventType: StringHash | string, eventData: TextChangedEventData) => void,
  ): void
  /** @luaParameterTypes Object,"TextEditing",fun(eventType: StringHash|string, eventData: TextEditingEventData) */
  function SubscribeToEvent(
    sender: Object,
    eventName: 'TextEditing',
    callback: (this: void, eventType: StringHash | string, eventData: TextEditingEventData) => void,
  ): void
  /** @luaParameterTypes Object,"TextEntry",fun(eventType: StringHash|string, eventData: TextEntryEventData) */
  function SubscribeToEvent(
    sender: Object,
    eventName: 'TextEntry',
    callback: (this: void, eventType: StringHash | string, eventData: TextEntryEventData) => void,
  ): void
  /** @luaParameterTypes Object,"TextFinished",fun(eventType: StringHash|string, eventData: TextFinishedEventData) */
  function SubscribeToEvent(
    sender: Object,
    eventName: 'TextFinished',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: TextFinishedEventData,
    ) => void,
  ): void
  /** @luaParameterTypes Object,"TextInput",fun(eventType: StringHash|string, eventData: TextInputEventData) */
  function SubscribeToEvent(
    sender: Object,
    eventName: 'TextInput',
    callback: (this: void, eventType: StringHash | string, eventData: TextInputEventData) => void,
  ): void
  /** @luaParameterTypes Object,"TextureFroamtWarn",fun(eventType: StringHash|string, eventData: TextureFroamtWarnEventData) */
  function SubscribeToEvent(
    sender: Object,
    eventName: 'TextureFroamtWarn',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: TextureFroamtWarnEventData,
    ) => void,
  ): void
  /** @luaParameterTypes Object,"Toggled",fun(eventType: StringHash|string, eventData: ToggledEventData) */
  function SubscribeToEvent(
    sender: Object,
    eventName: 'Toggled',
    callback: (this: void, eventType: StringHash | string, eventData: ToggledEventData) => void,
  ): void
  /** @luaParameterTypes Object,"Touch",fun(eventType: StringHash|string, eventData: TouchEventData) */
  function SubscribeToEvent(
    sender: Object,
    eventName: 'Touch',
    callback: (this: void, eventType: StringHash | string, eventData: TouchEventData) => void,
  ): void
  /** @luaParameterTypes Object,"TouchBegin",fun(eventType: StringHash|string, eventData: TouchBeginEventData) */
  function SubscribeToEvent(
    sender: Object,
    eventName: 'TouchBegin',
    callback: (this: void, eventType: StringHash | string, eventData: TouchBeginEventData) => void,
  ): void
  /** @luaParameterTypes Object,"TouchEnd",fun(eventType: StringHash|string, eventData: TouchEndEventData) */
  function SubscribeToEvent(
    sender: Object,
    eventName: 'TouchEnd',
    callback: (this: void, eventType: StringHash | string, eventData: TouchEndEventData) => void,
  ): void
  /** @luaParameterTypes Object,"TouchMove",fun(eventType: StringHash|string, eventData: TouchMoveEventData) */
  function SubscribeToEvent(
    sender: Object,
    eventName: 'TouchMove',
    callback: (this: void, eventType: StringHash | string, eventData: TouchMoveEventData) => void,
  ): void
  /** @luaParameterTypes Object,"TransportConnectFailed",fun(eventType: StringHash|string, eventData: TransportConnectFailedEventData) */
  function SubscribeToEvent(
    sender: Object,
    eventName: 'TransportConnectFailed',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: TransportConnectFailedEventData,
    ) => void,
  ): void
  /** @luaParameterTypes Object,"TransportConnected",fun(eventType: StringHash|string, eventData: TransportConnectedEventData) */
  function SubscribeToEvent(
    sender: Object,
    eventName: 'TransportConnected',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: TransportConnectedEventData,
    ) => void,
  ): void
  /** @luaParameterTypes Object,"TransportData",fun(eventType: StringHash|string, eventData: TransportDataEventData) */
  function SubscribeToEvent(
    sender: Object,
    eventName: 'TransportData',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: TransportDataEventData,
    ) => void,
  ): void
  /** @luaParameterTypes Object,"TransportDisconnected",fun(eventType: StringHash|string, eventData: TransportDisconnectedEventData) */
  function SubscribeToEvent(
    sender: Object,
    eventName: 'TransportDisconnected',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: TransportDisconnectedEventData,
    ) => void,
  ): void
  /** @luaParameterTypes Object,"UIDropFile",fun(eventType: StringHash|string, eventData: UIDropFileEventData) */
  function SubscribeToEvent(
    sender: Object,
    eventName: 'UIDropFile',
    callback: (this: void, eventType: StringHash | string, eventData: UIDropFileEventData) => void,
  ): void
  /** @luaParameterTypes Object,"UIMouseClick",fun(eventType: StringHash|string, eventData: UIMouseClickEventData) */
  function SubscribeToEvent(
    sender: Object,
    eventName: 'UIMouseClick',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: UIMouseClickEventData,
    ) => void,
  ): void
  /** @luaParameterTypes Object,"UIMouseClickEnd",fun(eventType: StringHash|string, eventData: UIMouseClickEndEventData) */
  function SubscribeToEvent(
    sender: Object,
    eventName: 'UIMouseClickEnd',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: UIMouseClickEndEventData,
    ) => void,
  ): void
  /** @luaParameterTypes Object,"UIMouseClickReplay",fun(eventType: StringHash|string, eventData: UIMouseClickReplayEventData) */
  function SubscribeToEvent(
    sender: Object,
    eventName: 'UIMouseClickReplay',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: UIMouseClickReplayEventData,
    ) => void,
  ): void
  /** @luaParameterTypes Object,"UIMouseClickReplayPlay",fun(eventType: StringHash|string, eventData: UIMouseClickReplayPlayEventData) */
  function SubscribeToEvent(
    sender: Object,
    eventName: 'UIMouseClickReplayPlay',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: UIMouseClickReplayPlayEventData,
    ) => void,
  ): void
  /** @luaParameterTypes Object,"UIMouseClicked",fun(eventType: StringHash|string, eventData: UIMouseClickedEventData) */
  function SubscribeToEvent(
    sender: Object,
    eventName: 'UIMouseClicked',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: UIMouseClickedEventData,
    ) => void,
  ): void
  /** @luaParameterTypes Object,"UIMouseDoubleClick",fun(eventType: StringHash|string, eventData: UIMouseDoubleClickEventData) */
  function SubscribeToEvent(
    sender: Object,
    eventName: 'UIMouseDoubleClick',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: UIMouseDoubleClickEventData,
    ) => void,
  ): void
  /** @luaParameterTypes Object,"UIMouseEnter",fun(eventType: StringHash|string, eventData: UIMouseEnterEventData) */
  function SubscribeToEvent(
    sender: Object,
    eventName: 'UIMouseEnter',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: UIMouseEnterEventData,
    ) => void,
  ): void
  /** @luaParameterTypes Object,"UIMouseLeave",fun(eventType: StringHash|string, eventData: UIMouseLeaveEventData) */
  function SubscribeToEvent(
    sender: Object,
    eventName: 'UIMouseLeave',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: UIMouseLeaveEventData,
    ) => void,
  ): void
  /** @luaParameterTypes Object,"UIMouseRealClick",fun(eventType: StringHash|string, eventData: UIMouseRealClickEventData) */
  function SubscribeToEvent(
    sender: Object,
    eventName: 'UIMouseRealClick',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: UIMouseRealClickEventData,
    ) => void,
  ): void
  /** @luaParameterTypes Object,"UnhandledKey",fun(eventType: StringHash|string, eventData: UnhandledKeyEventData) */
  function SubscribeToEvent(
    sender: Object,
    eventName: 'UnhandledKey',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: UnhandledKeyEventData,
    ) => void,
  ): void
  /** @luaParameterTypes Object,"UnknownResourceType",fun(eventType: StringHash|string, eventData: UnknownResourceTypeEventData) */
  function SubscribeToEvent(
    sender: Object,
    eventName: 'UnknownResourceType',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: UnknownResourceTypeEventData,
    ) => void,
  ): void
  /** @luaParameterTypes Object,"Update",fun(eventType: StringHash|string, eventData: UpdateEventData) */
  function SubscribeToEvent(
    sender: Object,
    eventName: 'Update',
    callback: (this: void, eventType: StringHash | string, eventData: UpdateEventData) => void,
  ): void
  /** @luaParameterTypes Object,"UpdateSmoothing",fun(eventType: StringHash|string, eventData: UpdateSmoothingEventData) */
  function SubscribeToEvent(
    sender: Object,
    eventName: 'UpdateSmoothing',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: UpdateSmoothingEventData,
    ) => void,
  ): void
  /** @luaParameterTypes Object,"UserStat",fun(eventType: StringHash|string, eventData: UserStatEventData) */
  function SubscribeToEvent(
    sender: Object,
    eventName: 'UserStat',
    callback: (this: void, eventType: StringHash | string, eventData: UserStatEventData) => void,
  ): void
  /** @luaParameterTypes Object,"ViewBakeShadowMap",fun(eventType: StringHash|string, eventData: ViewBakeShadowMapEventData) */
  function SubscribeToEvent(
    sender: Object,
    eventName: 'ViewBakeShadowMap',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: ViewBakeShadowMapEventData,
    ) => void,
  ): void
  /** @luaParameterTypes Object,"ViewBuffersReady",fun(eventType: StringHash|string, eventData: ViewBuffersReadyEventData) */
  function SubscribeToEvent(
    sender: Object,
    eventName: 'ViewBuffersReady',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: ViewBuffersReadyEventData,
    ) => void,
  ): void
  /** @luaParameterTypes Object,"ViewChanged",fun(eventType: StringHash|string, eventData: ViewChangedEventData) */
  function SubscribeToEvent(
    sender: Object,
    eventName: 'ViewChanged',
    callback: (this: void, eventType: StringHash | string, eventData: ViewChangedEventData) => void,
  ): void
  /** @luaParameterTypes Object,"ViewGlobalShaderParameters",fun(eventType: StringHash|string, eventData: ViewGlobalShaderParametersEventData) */
  function SubscribeToEvent(
    sender: Object,
    eventName: 'ViewGlobalShaderParameters',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: ViewGlobalShaderParametersEventData,
    ) => void,
  ): void
  /** @luaParameterTypes Object,"VisibleChanged",fun(eventType: StringHash|string, eventData: VisibleChangedEventData) */
  function SubscribeToEvent(
    sender: Object,
    eventName: 'VisibleChanged',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: VisibleChangedEventData,
    ) => void,
  ): void
  /** @luaParameterTypes Object,"VoxelAssemblyMemberDetached",fun(eventType: StringHash|string, eventData: VoxelAssemblyMemberDetachedEventData) */
  function SubscribeToEvent(
    sender: Object,
    eventName: 'VoxelAssemblyMemberDetached',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: VoxelAssemblyMemberDetachedEventData,
    ) => void,
  ): void
  /** @luaParameterTypes Object,"VoxelAssemblyRootChanged",fun(eventType: StringHash|string, eventData: VoxelAssemblyRootChangedEventData) */
  function SubscribeToEvent(
    sender: Object,
    eventName: 'VoxelAssemblyRootChanged',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: VoxelAssemblyRootChangedEventData,
    ) => void,
  ): void
  /** @luaParameterTypes Object,"VoxelContact",fun(eventType: StringHash|string, eventData: VoxelContactEventData) */
  function SubscribeToEvent(
    sender: Object,
    eventName: 'VoxelContact',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: VoxelContactEventData,
    ) => void,
  ): void
  /** @luaParameterTypes Object,"VoxelContentReady",fun(eventType: StringHash|string, eventData: VoxelContentReadyEventData) */
  function SubscribeToEvent(
    sender: Object,
    eventName: 'VoxelContentReady',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: VoxelContentReadyEventData,
    ) => void,
  ): void
  /** @luaParameterTypes Object,"VoxelDamaged",fun(eventType: StringHash|string, eventData: VoxelDamagedEventData) */
  function SubscribeToEvent(
    sender: Object,
    eventName: 'VoxelDamaged',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: VoxelDamagedEventData,
    ) => void,
  ): void
  /** @luaParameterTypes Object,"VoxelFragmentFrozen",fun(eventType: StringHash|string, eventData: VoxelFragmentFrozenEventData) */
  function SubscribeToEvent(
    sender: Object,
    eventName: 'VoxelFragmentFrozen',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: VoxelFragmentFrozenEventData,
    ) => void,
  ): void
  /** @luaParameterTypes Object,"VoxelInitialSyncFinished",fun(eventType: StringHash|string, eventData: VoxelInitialSyncFinishedEventData) */
  function SubscribeToEvent(
    sender: Object,
    eventName: 'VoxelInitialSyncFinished',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: VoxelInitialSyncFinishedEventData,
    ) => void,
  ): void
  /** @luaParameterTypes Object,"VoxelSevered",fun(eventType: StringHash|string, eventData: VoxelSeveredEventData) */
  function SubscribeToEvent(
    sender: Object,
    eventName: 'VoxelSevered',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: VoxelSeveredEventData,
    ) => void,
  ): void
  /** @luaParameterTypes Object,"VoxelSyncFailed",fun(eventType: StringHash|string, eventData: VoxelSyncFailedEventData) */
  function SubscribeToEvent(
    sender: Object,
    eventName: 'VoxelSyncFailed',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: VoxelSyncFailedEventData,
    ) => void,
  ): void
  /** @luaParameterTypes Object,"WindowClosed",fun(eventType: StringHash|string, eventData: WindowClosedEventData) */
  function SubscribeToEvent(
    sender: Object,
    eventName: 'WindowClosed',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: WindowClosedEventData,
    ) => void,
  ): void
  /** @luaParameterTypes Object,"WindowPos",fun(eventType: StringHash|string, eventData: WindowPosEventData) */
  function SubscribeToEvent(
    sender: Object,
    eventName: 'WindowPos',
    callback: (this: void, eventType: StringHash | string, eventData: WindowPosEventData) => void,
  ): void
  /** @luaParameterTypes Object,"WorldPartitionReady",fun(eventType: StringHash|string, eventData: WorldPartitionReadyEventData) */
  function SubscribeToEvent(
    sender: Object,
    eventName: 'WorldPartitionReady',
    callback: (
      this: void,
      eventType: StringHash | string,
      eventData: WorldPartitionReadyEventData,
    ) => void,
  ): void
  function UnsubscribeFromEvent(eventName: string): LuaMultiReturn<[undefined]>
  function UnsubscribeFromEvent(sender: Object, eventName: string): LuaMultiReturn<[undefined]>
  function UnsubscribeFromEvents(sender: Object): LuaMultiReturn<[undefined]>
  function UnsubscribeFromAllEvents(): LuaMultiReturn<[undefined]>
  function UnsubscribeFromAllEventsExcept(
    exceptionNames: ReadonlyArray<string>,
  ): LuaMultiReturn<[undefined]>
  function HasSubscribedToEvent(eventName: string): boolean
  function HasSubscribedToEvent(sender: Object, eventName: string): boolean
  function SendEvent(eventName: string, eventData?: VariantMap): LuaMultiReturn<[undefined]>
  function SetExecuteConsoleCommands(enable: boolean): LuaMultiReturn<[undefined]>
  function GetExecuteConsoleCommands(): boolean
  function SetGlobalVar(key: string, value: Variant): LuaMultiReturn<[undefined]>
  function GetGlobalVar(key: string): Variant
  function GetGlobalVars(): VariantMap
  function RegisterEventName(eventName: string): LuaMultiReturn<[undefined]>
}
