import * as ApiMath from './math.js';
import * as ApiResources from './resources.js';
import { Option } from 'static-oop-for-aot';
import { type BoundingBox, type Color, type IntRect, type IntVector2, type IntVector3, type Matrix3, type Matrix3x4, type Matrix4, type Quaternion, type Rect, type Vector2, type Vector3, type Vector4, StringHash } from './math.js';
import { type File, type Image, type JSONValue, type PackageFile, type ResourceRef, type ResourceRefList, type Variant, type VariantMap, type VectorBuffer, type XMLFile, type Deserializer } from './resources.js';
import { type Component, type Node, type Scene, type Text, type UIElement } from './scene.js';
import { type BorderImage, type LineEdit, type Button, type Window, type ListView, type DropDownList } from './widgets.js';
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class TimeInstance {
    private constructor();
    get frameNumber(): number;
    get timeStep(): number;
    get timerPeriod(): number;
    get elapsedTime(): number;
    GetFrameNumber(): number;
    GetTimeStep(): number;
    GetTimerPeriod(): number;
    GetElapsedTime(): number;
    GetFramesPerSecond(): number;
    GetSystemTime(): number;
    GetTimeSinceEpoch(): number;
    GetTimeStamp(): string;
    Sleep(mSec: number): void;
    static GetTimeSinceEpochMs(): number;
}
export type Time = TimeInstance;
export declare const time: Time;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class LogInstance {
    private constructor();
    get level(): number;
    set level(value: number);
    get timeStamp(): boolean;
    set timeStamp(value: boolean);
    get quiet(): boolean;
    set quiet(value: boolean);
    Open(fileName: string): void;
    Close(): void;
    SetLevel(level: number): void;
    SetTimeStamp(enable: boolean): void;
    SetQuiet(quiet: boolean): void;
    GetLevel(): number;
    GetTimeStamp(): boolean;
    GetLastMessage(): string;
    IsQuiet(): boolean;
    Write(level: number, message: string): void;
    WriteRaw(message: string, ...options: [error?: boolean]): void;
}
export type Log = LogInstance;
export declare const log: Log;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class InputInstance {
    private constructor();
    get qualifiers(): number;
    get mousePosition(): IntVector2;
    set mousePosition(value: IntVector2);
    get mouseMove(): IntVector2;
    get mouseMoveX(): number;
    get mouseMoveY(): number;
    get mouseMoveWheel(): number;
    get inputScale(): Vector2;
    get numTouches(): number;
    get apiLevel(): number;
    get numJoysticks(): number;
    get toggleFullscreen(): boolean;
    set toggleFullscreen(value: boolean);
    get screenKeyboardSupport(): boolean;
    get webGamepadPickerSupport(): boolean;
    get mouseMode(): number;
    get screenKeyboardVisible(): boolean;
    set screenKeyboardVisible(value: boolean);
    get touchEmulation(): boolean;
    set touchEmulation(value: boolean);
    get mouseVisible(): boolean;
    get mouseGrabbed(): boolean;
    get mouseLocked(): boolean;
    get focus(): boolean;
    get minimized(): boolean;
    SetToggleFullscreen(enable: boolean): void;
    SetMouseVisible(enable: boolean, ...options: [suppressEvent?: boolean]): void;
    ResetMouseVisible(): void;
    SetMouseGrabbed(grab: boolean, ...options: [suppressEvent?: boolean]): void;
    ResetMouseGrabbed(): void;
    SetMouseMode(mode: number, ...options: [suppressEvent?: boolean]): void;
    ResetMouseMode(): void;
    IsMouseLocked(): boolean;
    RemoveScreenJoystick(id: number): boolean;
    SetScreenJoystickVisible(id: number, enable: boolean): void;
    SetScreenKeyboardVisible(enable: boolean): void;
    ShowWebGamepadPicker(): boolean;
    SetTouchEmulation(enable: boolean): void;
    EnableAccelerometer(): void;
    DisableAccelerometer(): void;
    IsAccelerometerEnabled(): boolean;
    RecordGesture(): boolean;
    SaveGesturesToFile(dest: File): boolean;
    SaveGestures(fileName: string): boolean;
    SaveGestureToFile(dest: File, gestureID: number): boolean;
    SaveGesture(fileName: string, gestureID: number): boolean;
    LoadGesturesFromFile(source: File): number;
    LoadGestures(fileName: string): number;
    RemoveGesture(gestureID: number): boolean;
    RemoveAllGestures(): void;
    SetMousePosition(position: IntVector2): void;
    CenterMousePosition(): void;
    GetKeyFromName(name: string): number;
    GetKeyFromScancode(scancode: number): number;
    GetKeyName(key: number): string;
    GetScancodeFromKey(key: number): number;
    GetScancodeFromName(name: string): number;
    GetScancodeName(scancode: number): string;
    GetKeyDown(key: number): boolean;
    GetKeyPress(key: number): boolean;
    GetKeyRelease(key: number): boolean;
    GetScancodeDown(scancode: number): boolean;
    GetScancodePress(scancode: number): boolean;
    GetScancodeRelease(scancode: number): boolean;
    GetMouseButtonDown(button: number): boolean;
    GetMouseButtonPress(button: number): boolean;
    GetMouseButtonRelease(button: number): boolean;
    GetQualifierDown(qualifier: number): boolean;
    GetQualifierPress(qualifier: number): boolean;
    GetQualifierRelease(qualifier: number): boolean;
    GetQualifiers(): number;
    GetMousePosition(): IntVector2;
    GetMouseMove(): IntVector2;
    GetMouseMoveX(): number;
    GetMouseMoveY(): number;
    GetMouseMoveWheel(): number;
    GetInputScale(): Vector2;
    GetNumTouches(): number;
    GetTouch(index: number): TouchState;
    GetApiLevel(): number;
    GetNumJoysticks(): number;
    GetJoystick(id: number): JoystickState;
    GetJoystickByIndex(index: number): JoystickState;
    GetJoystickByName(name: string): JoystickState;
    GetToggleFullscreen(): boolean;
    GetScreenKeyboardSupport(): boolean;
    GetWebGamepadPickerSupport(): boolean;
    IsScreenJoystickVisible(id: number): boolean;
    IsScreenKeyboardVisible(): boolean;
    GetTouchEmulation(): boolean;
    IsMouseVisible(): boolean;
    IsMouseGrabbed(): boolean;
    GetMouseMode(): number;
    HasFocus(): boolean;
    IsMinimized(): boolean;
    AddScreenJoystick(...args: []): number;
    AddScreenJoystick(...args: [layoutFile: XMLFile]): number;
    AddScreenJoystick(...args: [layoutFile: XMLFile, styleFile: XMLFile]): number;
}
export type Input = InputInstance;
export declare const input: Input;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class TouchStateInstance {
    private constructor();
    get touchID(): number;
    get position(): IntVector2;
    get lastPosition(): IntVector2;
    get delta(): IntVector2;
    get pressure(): number;
    get touchedElement(): UIElement;
    GetTouchedElement(): UIElement;
}
export type TouchState = TouchStateInstance;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class JoystickStateInstance {
    private constructor();
    get name(): string;
    get joystickID(): number;
    get controller(): boolean;
    get numButtons(): number;
    get numAxes(): number;
    get numHats(): number;
    IsController(): boolean;
    GetNumButtons(): number;
    GetNumAxes(): number;
    GetNumHats(): number;
    GetButtonDown(index: number): boolean;
    GetButtonPress(index: number): boolean;
    GetAxisPosition(index: number): number;
    GetHatPosition(index: number): number;
}
export type JoystickState = JoystickStateInstance;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class GraphicsInstance {
    private constructor();
    get initialized(): boolean;
    get windowTitle(): string;
    set windowTitle(value: string);
    get apiName(): string;
    get windowPosition(): IntVector2;
    set windowPosition(value: IntVector2);
    get width(): number;
    get height(): number;
    get multiSample(): number;
    get size(): IntVector2;
    get fullscreen(): boolean;
    get resizable(): boolean;
    get borderless(): boolean;
    get vSync(): boolean;
    set vSync(value: boolean);
    get refreshRate(): number;
    get monitor(): number;
    get tripleBuffer(): boolean;
    get sRGB(): boolean;
    set sRGB(value: boolean);
    get dither(): boolean;
    set dither(value: boolean);
    get flushGPU(): boolean;
    set flushGPU(value: boolean);
    get orientations(): string;
    set orientations(value: string);
    get deviceLost(): boolean;
    get numPrimitives(): number;
    get numBatches(): number;
    get dummyColorFormat(): number;
    get shadowMapFormat(): number;
    get hiresShadowMapFormat(): number;
    get instancingSupport(): boolean;
    get deferredSupport(): boolean;
    get hardwareShadowSupport(): boolean;
    get readableDepthSupport(): boolean;
    get sRGBSupport(): boolean;
    get sRGBWriteSupport(): boolean;
    get monitorCount(): number;
    get shaderCacheDir(): string;
    set shaderCacheDir(value: string);
    get transparent(): boolean;
    set transparent(value: boolean);
    get clickThrough(): boolean;
    set clickThrough(value: boolean);
    get topmost(): boolean;
    set topmost(value: boolean);
    get compositionBacked(): boolean;
    GetComputeShaderSupport(): boolean;
    SetWindowTitle(windowTitle: string): void;
    SetWindowIcon(windowIcon: Image): void;
    SetWindowPosition(position: IntVector2): void;
    SetMode(width: number, height: number, fullscreen: boolean, borderless: boolean, resizable: boolean, highDPI: boolean, vsync: boolean, tripleBuffer: boolean, multiSample: number, monitor: number, refreshRate: number): boolean;
    SetTransparent(enable: boolean): void;
    SetClickThrough(enable: boolean): void;
    SetTopmost(enable: boolean): void;
    SetSRGB(enable: boolean): void;
    SetDither(enable: boolean): void;
    SetFlushGPU(enable: boolean): void;
    SetOrientations(orientations: string): void;
    ToggleFullscreen(): boolean;
    Maximize(): void;
    Minimize(): void;
    Raise(): void;
    Close(): void;
    TakeScreenShot(destImage: Image): boolean;
    BeginDumpShaders(fileName: string): void;
    EndDumpShaders(): void;
    PrecacheShaders(fileName: string): void;
    SetShaderCacheDir(path: string): void;
    ClearShaderCache(): boolean;
    IsInitialized(): boolean;
    GetWindowTitle(): string;
    GetApiName(): string;
    GetWindowPosition(): IntVector2;
    GetWidth(): number;
    GetHeight(): number;
    GetDPR(): number;
    GetMultiSample(): number;
    GetSize(): IntVector2;
    GetFullscreen(): boolean;
    GetResizable(): boolean;
    GetBorderless(): boolean;
    IsTransparent(): boolean;
    IsClickThrough(): boolean;
    IsTopmost(): boolean;
    IsCompositionBacked(): boolean;
    SetVSync(enable: boolean): void;
    GetVSync(): boolean;
    GetMonitor(): number;
    GetRefreshRate(): number;
    GetTripleBuffer(): boolean;
    GetSRGB(): boolean;
    GetDither(): boolean;
    GetFlushGPU(): boolean;
    GetOrientations(): string;
    IsDeviceLost(): boolean;
    GetNumPrimitives(): number;
    GetNumBatches(): number;
    GetDummyColorFormat(): number;
    GetShadowMapFormat(): number;
    GetHiresShadowMapFormat(): number;
    GetInstancingSupport(): boolean;
    GetDeferredSupport(): boolean;
    GetHardwareShadowSupport(): boolean;
    GetReadableDepthSupport(): boolean;
    GetSRGBSupport(): boolean;
    GetSRGBWriteSupport(): boolean;
    SetProfilerEnabled(profilerEnabled: boolean): void;
    GetGpuTimingStatsString(): string;
    GetMainThreadFrameTime(): number;
    GetDesktopResolution(monitor: number): IntVector2;
    GetMonitorCount(): number;
    GetShaderCacheDir(): string;
    GetCurrentMonitor(): number;
    GetMaximized(): boolean;
    GetDisplayDPI(...options: [monitor?: number]): Vector3;
    GetAlphaFormat(): number;
    GetLuminanceFormat(): number;
    GetLuminanceAlphaFormat(): number;
    GetRGBFormat(): number;
    GetRGBAFormat(): number;
    GetRGBA16Format(): number;
    GetRGBAFloat16Format(): number;
    GetRGBAFloat32Format(): number;
    GetRG16Format(): number;
    GetRGFloat16Format(): number;
    GetRGFloat32Format(): number;
    GetFloat16Format(): number;
    GetFloat32Format(): number;
    GetLinearDepthFormat(): number;
    GetDepthStencilFormat(): number;
    GetReadableDepthFormat(): number;
    GetFormat(formatName: string): number;
    GetMaxBones(): number;
    SetWindowPositionXY(x: number, y: number): void;
    SetModeByWidth(width: number, height: number): boolean;
    PrecacheShadersByDeserializer(source: Deserializer): void;
    GetExternalWindow(): CloudValue;
}
export type Graphics = GraphicsInstance;
export declare const graphics: Graphics;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class EngineInstance {
    private constructor();
    get minFps(): number;
    set minFps(value: number);
    get maxFps(): number;
    set maxFps(value: number);
    get maxInactiveFps(): number;
    set maxInactiveFps(value: number);
    get timeStepSmoothing(): number;
    set timeStepSmoothing(value: number);
    get pauseMinimized(): boolean;
    set pauseMinimized(value: boolean);
    get autoExit(): boolean;
    set autoExit(value: boolean);
    get initialized(): boolean;
    get exiting(): boolean;
    get headless(): boolean;
    RunFrame(): void;
    CreateConsole(): Console;
    SetMinFps(fps: number): void;
    SetMaxFps(fps: number): void;
    SetMaxInactiveFps(fps: number): void;
    SetTimeStepSmoothing(frames: number): void;
    SetPauseMinimized(enable: boolean): void;
    SetAutoExit(enable: boolean): void;
    Exit(): void;
    DumpProfiler(): void;
    DumpResources(...options: [dumpFileName?: boolean]): void;
    DumpMemory(): void;
    BeginLongTask(): void;
    EndLongTask(): void;
    GetMinFps(): number;
    GetMaxFps(): number;
    GetMaxInactiveFps(): number;
    GetTimeStepSmoothing(): number;
    GetPauseMinimized(): boolean;
    GetAutoExit(): boolean;
    IsInitialized(): boolean;
    IsExiting(): boolean;
    IsHeadless(): boolean;
    CreateDebugHud(): DebugHud;
}
export type Engine = EngineInstance;
export declare const engine: Engine;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class LocalizationInstance {
    private constructor();
    get numLanguages(): number;
    get languageIndex(): number;
    get language(): string;
    set language(value: string);
    GetNumLanguages(): number;
    GetLanguageIndex(): number;
    GetLanguage(): string;
    SetLanguage(language: string): void;
    Get(id: string): string;
    Reset(): void;
    LoadJSON(source: JSONValue): void;
    LoadJSONFile(name: string): void;
    SetUserPrefPath(path: string): void;
    ReadUserPrefLanguage(): string;
    SaveUserPrefLanguage(language: string): void;
    GetSystemLanguage(): string;
    MatchLanguage(lang: string): string;
    GetLanguageIndexByLanguage(language: string): number;
    GetLanguageByIndex(index: number): string;
    SetLanguageByIndex(index: number): void;
    MatchLanguageByAvailableLangs(lang: string, availableLangs: string): string;
}
export type Localization = LocalizationInstance;
export declare const localization: Localization;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class NetworkInstance {
    private constructor();
    get updateFps(): number;
    set updateFps(value: number);
    get simulatedLatency(): number;
    set simulatedLatency(value: number);
    get simulatedPacketLoss(): number;
    set simulatedPacketLoss(value: number);
    get clientConnectionTimeout(): number;
    set clientConnectionTimeout(value: number);
    get serverConnectionTimeout(): number;
    set serverConnectionTimeout(value: number);
    get pausedTimeout(): number;
    set pausedTimeout(value: number);
    get replicateRemovalOnDetach(): boolean;
    set replicateRemovalOnDetach(value: boolean);
    get serverRunning(): boolean;
    get packageCacheDir(): string;
    set packageCacheDir(value: string);
    Disconnect(...options: [waitMSec?: number]): void;
    StartServer(port: number): boolean;
    StartServerWithTransport(port: number, protocol: number): boolean;
    AddServerTransport(port: number, protocol: number): boolean;
    StopServerTransport(protocol: number): boolean;
    StopServer(): void;
    GetTransportProtocol(): number;
    GetServerTransportProtocols(): ReadonlyArray<number>;
    IsServerTransportRunning(protocol: number): boolean;
    SetPreferredTransport(protocol: number): void;
    BroadcastMessage(msgID: number, reliable: boolean, inOrder: boolean, msg: VectorBuffer, ...options: [contentID?: number]): void;
    SetUpdateFps(fps: number): void;
    SetSimulatedLatency(ms: number): void;
    SetSimulatedPacketLoss(loss: number): void;
    SetClientConnectionTimeout(timeoutMs: number): void;
    GetClientConnectionTimeout(): number;
    SetServerConnectionTimeout(timeoutMs: number): void;
    GetServerConnectionTimeout(): number;
    SetPausedTimeout(timeoutMs: number): void;
    GetPausedTimeout(): number;
    SetReplicateRemovalOnDetach(enable: boolean): void;
    GetReplicateRemovalOnDetach(): boolean;
    RegisterRemoteEvent(eventType: string): void;
    UnregisterRemoteEvent(eventType: string): void;
    UnregisterAllRemoteEvents(): void;
    SetPackageCacheDir(path: string): void;
    GetUpdateFps(): number;
    GetSimulatedLatency(): number;
    GetSimulatedPacketLoss(): number;
    IsReconnectSession(): boolean;
    GetSessionId(): string;
    IsServerRunning(): boolean;
    GetPackageCacheDir(): string;
    SetPassword(password: string): void;
    StartNATClient(): void;
    GetGUID(): string;
    DiscoverHosts(port: number): void;
    SetNATServerInfo(address: string, port: number): void;
    get serverConnection(): Connection;
    SendPackageToClients(scene: Scene, packageValue: PackageFile): void;
    MakeHttpRequest(url: string, ...options: [verb?: string, headers?: ReadonlyArray<string>]): HttpRequest;
    GetServerConnection(): Connection;
    GetClientConnections(): ReadonlyArray<Connection>;
    SetDiscoveryBeacon(data: VariantMap): void;
    Connect(...args: [address: string, port: number]): boolean;
    Connect(...args: [address: string, port: number, scene: Scene]): boolean;
    Connect(...args: [address: string, port: number, scene: Scene, identity: VariantMap]): boolean;
    ConnectWithTransport(...args: [address: string, port: number, scene: Scene, protocol: number]): boolean;
    ConnectWithTransport(...args: [address: string, port: number, scene: Scene, protocol: number, identity: VariantMap]): boolean;
    BroadcastRemoteEvent(...args: [eventType: string, inOrder: boolean]): void;
    BroadcastRemoteEvent(...args: [eventType: string, inOrder: boolean, eventData: VariantMap]): void;
    BroadcastRemoteEventByScene(...args: [scene: Scene, eventType: string, inOrder: boolean]): void;
    BroadcastRemoteEventByScene(...args: [scene: Scene, eventType: string, inOrder: boolean, eventData: VariantMap]): void;
    BroadcastRemoteEventBySceneHash(scene: Scene, eventType: ApiMath.StringHash, inOrder: boolean, eventData?: VariantMap): void;
    BroadcastRemoteEventByNode(...args: [node: Node, eventType: string, inOrder: boolean]): void;
    BroadcastRemoteEventByNode(...args: [node: Node, eventType: string, inOrder: boolean, eventData: VariantMap]): void;
    BroadcastRemoteEventByNodeHash(node: Node, eventType: ApiMath.StringHash, inOrder: boolean, eventData?: VariantMap): void;
    CheckRemoteEvent(eventType: string): boolean;
    AttemptNATPunchtrough(...args: [guid: string]): void;
    AttemptNATPunchtrough(...args: [guid: string, scene: Scene]): void;
    AttemptNATPunchtrough(...args: [guid: string, scene: Scene, identity: VariantMap]): void;
    BroadcastRemoteEventByHash(eventType: ApiMath.StringHash, inOrder: boolean, eventData?: ApiResources.VariantMapInstance): void;
    RegisterRemoteEventByHash(eventType: ApiMath.StringHash): void;
    UnregisterRemoteEventByHash(eventType: ApiMath.StringHash): void;
}
export type Network = NetworkInstance;
export declare const network: Network;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class ConsoleInstance {
    private constructor();
    get defaultStyle(): XMLFile;
    set defaultStyle(value: XMLFile);
    get visible(): boolean;
    set visible(value: boolean);
    get autoVisibleOnError(): boolean;
    set autoVisibleOnError(value: boolean);
    get commandInterpreter(): string;
    set commandInterpreter(value: string);
    get numBufferedRows(): number;
    set numBufferedRows(value: number);
    get numRows(): number;
    set numRows(value: number);
    get numHistoryRows(): number;
    set numHistoryRows(value: number);
    get historyPosition(): number;
    get focusOnShow(): boolean;
    set focusOnShow(value: boolean);
    SetDefaultStyle(style: XMLFile): void;
    SetVisible(enable: boolean): void;
    Toggle(): void;
    SetAutoVisibleOnError(enable: boolean): void;
    SetCommandInterpreter(interpreter: string): void;
    SetNumBufferedRows(rows: number): void;
    SetNumRows(rows: number): void;
    SetNumHistoryRows(rows: number): void;
    SetFocusOnShow(enable: boolean): void;
    AddAutoComplete(option: string): void;
    RemoveAutoComplete(option: string): void;
    UpdateElements(): void;
    GetDefaultStyle(): XMLFile;
    IsVisible(): boolean;
    IsAutoVisibleOnError(): boolean;
    GetCommandInterpreter(): string;
    GetNumBufferedRows(): number;
    GetNumRows(): number;
    CopySelectedRows(): void;
    GetNumHistoryRows(): number;
    GetHistoryPosition(): number;
    GetHistoryRow(index: number): string;
    GetFocusOnShow(): boolean;
    get background(): BorderImage;
    get lineEdit(): LineEdit;
    get closeButton(): Button;
    GetBackground(): BorderImage;
    GetLineEdit(): LineEdit;
    GetCloseButton(): Button;
}
export type Console = ConsoleInstance;
export declare const console: Console;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class ServerCloudInstance {
    private constructor();
    get mapName(): string;
    get money(): ServerCloudMoney;
    get list(): ServerCloudList;
    get item(): ServerCloudItem;
    get message(): ServerCloudMessage;
    get quota(): ServerCloudQuota;
    BatchGet(...options: [userId?: number]): ServerCloudBatchGet;
    BatchSet(userId: number): ServerCloudBatchSet;
    BatchCommit(description: string): ServerCloudCommit;
    SaveScene(target: CloudTarget, slot: string, scene: Scene, listener: SaveListener, data?: CloudValue, compress?: boolean, blockSize?: number): ArchiveTask;
    LoadScene(target: CloudTarget, slot: string, listener: LoadListener): ArchiveTask;
    Get(userId: number, key: string, events: CloudListener): void;
    Set(userId: number, key: string, value: CloudValue, events?: CloudListener): void;
    SetInt(userId: number, key: string, value: number, events?: CloudListener): void;
    Add(userId: number, key: string, delta: number, events?: CloudListener): void;
    Delete(userId: number, key: string, events?: CloudListener): void;
    GetRankList(key: string, start: number, count: number, events: QueryListener<ServerCloudRankItem>): void;
    GetOrderedRankList(key: string, start: number, count: number, orderAsc: boolean, events: CloudListener): void;
    GetUserRank(userId: number, key: string, events: CloudListener): void;
    GetRankTotal(key: string, events: CloudListener): void;
    IsOldPlayer(userId: number, events: CloudListener): void;
    NameSearch(key: string, nameSubstr: string, events?: CloudListener): void;
    NameExist(key: string, name: string, events?: CloudListener): void;
}
export type ServerCloud = ServerCloudInstance;
export declare const serverCloud: ServerCloud;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class ServerCloudCommitInstance {
    private constructor();
    ScoreSetInt(userId: number, key: string, value: number): ServerCloudCommit;
    ScoreAddInt(userId: number, key: string, delta: number): ServerCloudCommit;
    ScoreSetStr(userId: number, key: string, value: string): ServerCloudCommit;
    ScoreDelete(userId: number, key: string): ServerCloudCommit;
    ScoreDeleteInt(userId: number, key: string): ServerCloudCommit;
    ScoreDeleteStr(userId: number, key: string): ServerCloudCommit;
    MoneyAdd(userId: number, key: string, amount: number): ServerCloudCommit;
    MoneyCost(userId: number, key: string, amount: number): ServerCloudCommit;
    ListModifyKey(listId: number, key: string): ServerCloudCommit;
    ListDelete(listId: number): ServerCloudCommit;
    QuotaAdd(userId: number, key: string, value: number, limit: number, ...options: [refreshType?: string, refreshCount?: number]): ServerCloudCommit;
    QuotaReset(userId: number, key: string): ServerCloudCommit;
    NameDelete(key: string, name: string): ServerCloudCommit;
    Commit(events?: CloudListener): void;
    ScoreSet(userId: number, key: string, value: CloudValue): ServerCloudCommit;
    ListAdd(userId: number, key: string, value: CloudValue): [ServerCloudCommit, number];
    ListModify(listId: number, value: CloudValue): ServerCloudCommit;
    NameNew(key: string, name: string, value: CloudValue): ServerCloudCommit;
}
export type ServerCloudCommit = ServerCloudCommitInstance;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class ServerCloudBatchGetInstance {
    private constructor();
    Player(userId: number): ServerCloudBatchGet;
    Key(key: string): ServerCloudBatchGet;
    Fetch(events: QueryListener<ServerCloudBatchGetResult>): void;
}
export type ServerCloudBatchGet = ServerCloudBatchGetInstance;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class ServerCloudBatchSetInstance {
    private constructor();
    SetInt(key: string, value: number): ServerCloudBatchSet;
    Add(key: string, delta: number): ServerCloudBatchSet;
    Delete(key: string): ServerCloudBatchSet;
    Set(key: string, value: CloudValue): ServerCloudBatchSet;
    Save(description: string, events?: CloudListener): void;
}
export type ServerCloudBatchSet = ServerCloudBatchSetInstance;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class ClientCloudInstance {
    private constructor();
    get userId(): number;
    get mapName(): string;
    BatchGet(): ClientCloudBatchGet;
    BatchSet(): ClientCloudBatchSet;
    SaveScene(slot: string, scene: Scene, listener: SaveListener, data?: CloudValue, compress?: boolean, blockSize?: number): ArchiveTask;
    LoadScene(slot: string, listener: LoadListener): ArchiveTask;
    Get(key: string, events: CloudListener): void;
    Set(key: string, value: CloudValue, events?: CloudListener): void;
    SetInt(key: string, value: number, events?: CloudListener): void;
    Add(key: string, delta: number, events?: CloudListener): void;
    GetRankList(key: string, start: number, count: number, events: QueryListener<ClientCloudRankItem>, ...args: string[]): void;
    GetOrderedRankList(key: string, start: number, count: number, orderAsc: boolean, events: CloudListener, ...args: string[]): void;
    GetUserRank(userId: number, key: string, events: CloudListener): void;
    GetRankTotal(key: string, events: CloudListener): void;
}
export type ClientCloud = ClientCloudInstance;
export declare const clientCloud: ClientCloud;
export declare const clientScore: ClientCloud;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class ClientCloudBatchGetInstance {
    private constructor();
    Key(key: string): ClientCloudBatchGet;
    Fetch(events: CloudListener): void;
}
export type ClientCloudBatchGet = ClientCloudBatchGetInstance;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class ClientCloudBatchSetInstance {
    private constructor();
    SetInt(key: string, value: number): ClientCloudBatchSet;
    Add(key: string, delta: number): ClientCloudBatchSet;
    Delete(key: string): ClientCloudBatchSet;
    Set(key: string, value: CloudValue): ClientCloudBatchSet;
    Save(description: string, events?: CloudListener): void;
}
export type ClientCloudBatchSet = ClientCloudBatchSetInstance;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class ServerCloudMoneyInstance {
    private constructor();
    Add(userId: number, key: string, amount: number, events?: CloudListener): void;
    Cost(userId: number, key: string, amount: number, events?: CloudListener): void;
    Get(userId: number, listener: QueryListener<MoneyDetail>): void;
}
export type ServerCloudMoney = ServerCloudMoneyInstance;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class ServerCloudListInstance {
    private constructor();
    Get(userId: number, key: string, events: CloudListener): void;
    GetById(listId: number, events: CloudListener): void;
    Add(userId: number, key: string, value: CloudValue, events?: CloudListener): number;
    Modify(listId: number, value: CloudValue, events?: CloudListener): void;
    ModifyKey(listId: number, key: string, events?: CloudListener): void;
    Delete(listId: number, events?: CloudListener): void;
}
export type ServerCloudList = ServerCloudListInstance;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class ServerCloudItemInstance {
    private constructor();
    Get(userId: number, key: Option<string>, events: CloudListener): void;
    Add(userId: number, key: string, name: string, count: number, value: CloudValue, expireType?: number, expireTime?: string, events?: CloudListener): number;
    Use(userId: number, itemId: number, count?: number, events?: CloudListener): void;
}
export type ServerCloudItem = ServerCloudItemInstance;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class ServerCloudQuotaInstance {
    private constructor();
    Get(userId: number, key: string, events: CloudListener): void;
    Add(userId: number, key: string, value: number, limit: number, refreshType?: string, refreshCount?: number, events?: CloudListener): void;
    Reset(userId: number, key: string, events?: CloudListener): void;
}
export type ServerCloudQuota = ServerCloudQuotaInstance;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class ServerCloudMessageInstance {
    private constructor();
    Send(userId: number, key: string, targetUserId: number, value: CloudValue, events?: CloudListener): void;
    Get(userId: number, key: string, read: boolean, events: QueryListener<ServerCloudMessageItem>): void;
    MarkRead(messageId: number, events?: CloudListener): void;
    Delete(messageId: number, events?: CloudListener): void;
}
export type ServerCloudMessage = ServerCloudMessageInstance;
export declare function GetConsole(): Console;
export declare function GetEngine(): Engine;
export declare function GetGraphics(): Graphics;
export declare function GetInput(): Input;
export declare function GetLocalization(): Localization;
export declare function GetLog(): Log;
export declare function GetNetwork(): Network;
export declare function GetTime(): Time;
export declare const Time: typeof TimeInstance;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class ConnectionInstance {
    private constructor();
    get identity(): VariantMap;
    set identity(value: VariantMap);
    get scene(): Scene;
    set scene(value: Scene);
    get controls(): Controls;
    set controls(value: Controls);
    get timeStamp(): number;
    get position(): Vector3;
    set position(value: Vector3);
    get rotation(): Quaternion;
    set rotation(value: Quaternion);
    get client(): boolean;
    get connected(): boolean;
    get connectPending(): boolean;
    set connectPending(value: boolean);
    get sceneLoaded(): boolean;
    get logStatistics(): boolean;
    set logStatistics(value: boolean);
    get address(): string;
    get port(): number;
    get roundTripTime(): number;
    get lastHeardTime(): number;
    get bytesInPerSec(): number;
    get bytesOutPerSec(): number;
    get packetsInPerSec(): number;
    get packetsOutPerSec(): number;
    get numDownloads(): number;
    get downloadName(): string;
    get downloadProgress(): number;
    get pulseButtonMask(): number;
    set pulseButtonMask(value: number);
    SendMessage(msgID: number, reliable: boolean, inOrder: boolean, msg: VectorBuffer): void;
    SetScene(newScene: Scene): void;
    GetSceneSyncMode(): number;
    SetIdentity(identity: VariantMap): void;
    SetControls(newControls: Controls): void;
    SetPosition(position: Vector3): void;
    SetRotation(rotation: Quaternion): void;
    SetConnectPending(connectPending: boolean): void;
    SetLogStatistics(enable: boolean): void;
    Disconnect(...options: [waitMSec?: number]): void;
    SendPackageToClient(packageValue: PackageFile): void;
    SetPulseButtonMask(mask: number): void;
    GetPulseButtonMask(): number;
    GetIdentity(): VariantMap;
    GetScene(): Scene;
    GetControls(): Controls;
    GetTimeStamp(): number;
    GetPosition(): Vector3;
    GetRotation(): Quaternion;
    IsClient(): boolean;
    IsConnected(): boolean;
    IsConnectPending(): boolean;
    IsSceneLoaded(): boolean;
    GetLogStatistics(): boolean;
    GetAddress(): string;
    GetPort(): number;
    GetRoundTripTime(): number;
    GetLastHeardTime(): number;
    GetBytesInPerSec(): number;
    GetBytesOutPerSec(): number;
    GetPacketsInPerSec(): number;
    GetPacketsOutPerSec(): number;
    ToString(): string;
    GetNumDownloads(): number;
    GetDownloadName(): string;
    GetDownloadProgress(): number;
    SendRemoteEvent(...args: [eventType: string, inOrder: boolean]): void;
    SendRemoteEvent(...args: [eventType: string, inOrder: boolean, eventData: VariantMap]): void;
    SendRemoteEventByNode(...args: [node: Node, eventType: string, inOrder: boolean]): void;
    SendRemoteEventByNode(...args: [node: Node, eventType: string, inOrder: boolean, eventData: VariantMap]): void;
    SendRemoteEventByNodeHash(node: Node, eventType: ApiMath.StringHash, inOrder: boolean, eventData?: VariantMap): void;
    SetSceneByMode(newScene: Scene, mode: number): void;
    SendRemoteEventByHash(eventType: ApiMath.StringHash, inOrder: boolean, eventData?: ApiResources.VariantMapInstance): void;
}
export type Connection = ConnectionInstance;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class ControlsInstance {
    private constructor();
    get buttons(): number;
    get yaw(): number;
    get pitch(): number;
    get extraData(): VariantMap;
    Reset(): void;
    Set(buttons: number, ...options: [down?: boolean]): void;
    IsDown(button: number): boolean;
    IsPressed(button: number, previousControls: Controls): boolean;
    static new(): Controls;
}
export type Controls = ControlsInstance;
export declare function Controls(): Controls;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class DatabaseInstance {
    private constructor();
    get pooling(): boolean;
    get poolSize(): number;
    set poolSize(value: number);
    Connect(connectionString: string): DbConnection;
    Disconnect(connection: DbConnection): void;
    IsPooling(): boolean;
    GetPoolSize(): number;
    SetPoolSize(poolSize: number): void;
}
export type Database = DatabaseInstance;
export declare const database: Database;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class DbConnectionInstance {
    private constructor();
    get connectionString(): string;
    get connected(): boolean;
    Finalize(): void;
    Execute(sql: string, ...options: [useCursorEvent?: boolean]): DbResult;
    GetConnectionString(): string;
    IsConnected(): boolean;
}
export type DbConnection = DbConnectionInstance;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class DbResultInstance {
    private constructor();
    get numColumns(): number;
    get numRows(): number;
    get numAffectedRows(): number;
    GetNumColumns(): number;
    GetNumRows(): number;
    GetNumAffectedRows(): number;
}
export type DbResult = DbResultInstance;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class DebugHudInstance {
    private constructor();
    get defaultStyle(): XMLFile;
    set defaultStyle(value: XMLFile);
    get statsText(): Text;
    get modeText(): Text;
    get profilerText(): Text;
    get mode(): number;
    set mode(value: number);
    get profilerMaxDepth(): number;
    set profilerMaxDepth(value: number);
    get profilerInterval(): number;
    set profilerInterval(value: number);
    get useRendererStats(): boolean;
    set useRendererStats(value: boolean);
    Update(): void;
    SetDefaultStyle(style: XMLFile): void;
    SetMode(mode: number): void;
    SetProfilerMaxDepth(depth: number): void;
    SetProfilerInterval(interval: number): void;
    SetUseRendererStats(enable: boolean): void;
    Toggle(mode: number): void;
    ToggleAll(): void;
    GetDefaultStyle(): XMLFile;
    GetStatsText(): Text;
    GetModeText(): Text;
    GetProfilerText(): Text;
    GetMode(): number;
    GetProfilerMaxDepth(): number;
    GetProfilerInterval(): number;
    GetUseRendererStats(): boolean;
    SetAppStats(label: string, stats: string): void;
    SetVariantStats(label: string, stats: ApiResources.Variant): void;
    ResetAppStats(label: string): boolean;
    ClearAppStats(): void;
}
export type DebugHud = DebugHudInstance;
export declare const debugHud: DebugHud;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class DownloadManagerInstance {
    private constructor();
    get concurrency(): number;
    set concurrency(value: number);
    get maxRetry(): number;
    set maxRetry(value: number);
    get timeout(): number;
    set timeout(value: number);
    get defaultDirectory(): string;
    get compressionEnabled(): boolean;
    set compressionEnabled(value: boolean);
    get activeCount(): number;
    get pendingCount(): number;
    SetConcurrency(count: number): void;
    GetConcurrency(): number;
    SetMaxRetry(count: number): void;
    GetMaxRetry(): number;
    SetTimeout(ms: number): void;
    GetTimeout(): number;
    GetDefaultDirectory(): string;
    SetCompressionEnabled(enabled: boolean): void;
    GetCompressionEnabled(): boolean;
    SetStreamThreshold(bytes: number): void;
    GetStreamThreshold(): number;
    CanResolve(resourcePath: string): boolean;
    DownloadResource(resourcePath: string): void;
    CancelResourceTask(resourcePath: string): boolean;
    CancelGroup(groupId: number): void;
    CancelAll(): void;
    GetResourceTaskState(resourcePath: string): number;
    GetActiveCount(): number;
    GetPendingCount(): number;
    SetDownloadObserver(): void;
    ClearDownloadObserver(): void;
    DownloadResources(resourcePaths: ReadonlyArray<string>): number;
}
export type DownloadManager = DownloadManagerInstance;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class DownloadTaskInstance {
    private constructor();
    get state(): number;
    get errorMessage(): string;
    get downloadedBytes(): number;
    get totalBytes(): number;
    IsSuccess(): boolean;
    IsFailed(): boolean;
}
export type DownloadTask = DownloadTaskInstance;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class FileSelectorInstance {
    private constructor();
    get defaultStyle(): XMLFile;
    set defaultStyle(value: XMLFile);
    get titleText(): Text;
    get title(): string;
    set title(value: string);
    get path(): string;
    set path(value: string);
    get fileName(): string;
    set fileName(value: string);
    get filter(): string;
    get filterIndex(): number;
    get directoryMode(): boolean;
    set directoryMode(value: boolean);
    SetDefaultStyle(style: XMLFile): void;
    SetTitle(text: string): void;
    SetButtonTexts(okText: string, cancelText: string): void;
    SetPath(path: string): void;
    SetFileName(fileName: string): void;
    SetFilters(filters: ReadonlyArray<string>, defaultIndex: number): void;
    SetDirectoryMode(enable: boolean): void;
    UpdateElements(): void;
    GetDefaultStyle(): XMLFile;
    GetTitleText(): Text;
    GetTitle(): string;
    GetPath(): string;
    GetFileName(): string;
    GetFilter(): string;
    GetFilterIndex(): number;
    GetDirectoryMode(): boolean;
    static new(): FileSelector;
    get window(): Window;
    get fileList(): ListView;
    get pathEdit(): LineEdit;
    get fileNameEdit(): LineEdit;
    get filterList(): DropDownList;
    get okButton(): Button;
    get cancelButton(): Button;
    get closeButton(): Button;
    GetWindow(): Window;
    GetFileList(): ListView;
    GetPathEdit(): LineEdit;
    GetFileNameEdit(): LineEdit;
    GetFilterList(): DropDownList;
    GetOKButton(): Button;
    GetCancelButton(): Button;
    GetCloseButton(): Button;
}
export type FileSelector = FileSelectorInstance;
export declare function FileSelector(): FileSelector;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class HttpClientInstance {
    private constructor();
    SetUrl(url: string): HttpClient;
    SetMethod(method: number): HttpClient;
    AddQuery(key: string, value: string): HttpClient;
    AddHeader(key: string, value: string): HttpClient;
    SetBody(data: string): HttpClient;
    SetContentType(contentType: string): HttpClient;
    SetTimeout(msecs: number): HttpClient;
    Send(): void;
    Cancel(): void;
    OnSuccess(callback: (this: void, client: HttpClientInstance, response: HttpResponseInstance) => void): HttpClientInstance;
    OnError(callback: (this: void, client: HttpClientInstance, statusCode: number, message: string) => void): HttpClientInstance;
    OnProgress(callback: (this: void, client: HttpClientInstance, downloaded: number, total: number) => void): HttpClientInstance;
}
export type HttpClient = HttpClientInstance;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class HttpManagerInstance {
    private constructor();
    get activeRequestCount(): number;
    Create(): HttpClient;
    CancelAllRequests(): void;
    GetActiveRequestCount(): number;
}
export type HttpManager = HttpManagerInstance;
export declare const http: HttpManager;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class HttpRequestInstance {
    private constructor();
    get URL(): string;
    get verb(): string;
    get error(): string;
    get state(): number;
    get availableSize(): number;
    get open(): boolean;
    GetURL(): string;
    GetVerb(): string;
    GetError(): string;
    GetState(): number;
    GetAvailableSize(): number;
    IsOpen(): boolean;
    Read(size: number): VectorBuffer;
    IsEof(): boolean;
    ReadInt(): number;
    ReadShort(): number;
    ReadByte(): number;
    ReadUInt(): number;
    ReadUShort(): number;
    ReadUByte(): number;
    ReadBool(): boolean;
    ReadFloat(): number;
    ReadDouble(): number;
    ReadIntRect(): IntRect;
    ReadIntVector2(): IntVector2;
    ReadIntVector3(): IntVector3;
    ReadRect(): Rect;
    ReadVector2(): Vector2;
    ReadVector3(): Vector3;
    ReadPackedVector3(maxAbsCoord: number): Vector3;
    ReadVector4(): Vector4;
    ReadQuaternion(): Quaternion;
    ReadPackedQuaternion(): Quaternion;
    ReadMatrix3(): Matrix3;
    ReadMatrix3x4(): Matrix3x4;
    ReadMatrix4(): Matrix4;
    ReadColor(): Color;
    ReadBoundingBox(): BoundingBox;
    ReadString(): string;
    ReadFileID(): string;
    ReadBuffer(): VectorBuffer;
    ReadResourceRef(): ResourceRef;
    ReadResourceRefList(): ResourceRefList;
    ReadVariant(): Variant;
    ReadVariantMap(): VariantMap;
    ReadVLE(): number;
    ReadNetID(): number;
    ReadLine(): string;
    ReadStringHash(): StringHash;
    ReadVariantByType(typeValue: number): Variant;
    ReadVariantVector(): ReadonlyArray<ApiResources.VariantInstance>;
}
export type HttpRequest = HttpRequestInstance;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class HttpResponseInstance {
    private constructor();
    get statusCode(): number;
    get statusText(): string;
    get success(): boolean;
    get dataAsString(): string;
    get downloadedBytes(): number;
    get totalBytes(): number;
    get progress(): number;
    GetStatusCode(): number;
    GetStatusText(): string;
    IsSuccess(): boolean;
    GetDataAsString(): string;
    GetHeader(name: string): string;
    GetDownloadedBytes(): number;
    GetTotalBytes(): number;
    GetProgress(): number;
}
export type HttpResponse = HttpResponseInstance;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class NamedPipeInstance {
    private constructor();
    get name(): string;
    get eof(): boolean;
    get open(): boolean;
    Open(pipeName: string, isServer: boolean): boolean;
    Close(): void;
    IsOpen(): boolean;
    Read(size: number): VectorBuffer;
    GetName(): string;
    IsEof(): boolean;
    ReadInt(): number;
    ReadShort(): number;
    ReadByte(): number;
    ReadUInt(): number;
    ReadUShort(): number;
    ReadUByte(): number;
    ReadBool(): boolean;
    ReadFloat(): number;
    ReadDouble(): number;
    ReadIntRect(): IntRect;
    ReadIntVector2(): IntVector2;
    ReadIntVector3(): IntVector3;
    ReadRect(): Rect;
    ReadVector2(): Vector2;
    ReadVector3(): Vector3;
    ReadPackedVector3(maxAbsCoord: number): Vector3;
    ReadVector4(): Vector4;
    ReadQuaternion(): Quaternion;
    ReadPackedQuaternion(): Quaternion;
    ReadMatrix3(): Matrix3;
    ReadMatrix3x4(): Matrix3x4;
    ReadMatrix4(): Matrix4;
    ReadColor(): Color;
    ReadBoundingBox(): BoundingBox;
    ReadString(): string;
    ReadFileID(): string;
    ReadBuffer(): VectorBuffer;
    ReadResourceRef(): ResourceRef;
    ReadResourceRefList(): ResourceRefList;
    ReadVariant(): Variant;
    ReadVariantMap(): VariantMap;
    ReadVLE(): number;
    ReadNetID(): number;
    ReadLine(): string;
    Write(buffer: VectorBuffer): number;
    WriteInt(value: number): boolean;
    WriteShort(value: number): boolean;
    WriteByte(value: number): boolean;
    WriteUInt(value: number): boolean;
    WriteUShort(value: number): boolean;
    WriteUByte(value: number): boolean;
    WriteBool(value: boolean): boolean;
    WriteFloat(value: number): boolean;
    WriteDouble(value: number): boolean;
    WriteIntRect(value: IntRect): boolean;
    WriteIntVector2(value: IntVector2): boolean;
    WriteIntVector3(value: IntVector3): boolean;
    WriteRect(value: Rect): boolean;
    WriteVector2(value: Vector2): boolean;
    WriteVector3(value: Vector3): boolean;
    WritePackedVector3(value: Vector3, maxAbsCoord: number): boolean;
    WriteVector4(value: Vector4): boolean;
    WriteQuaternion(value: Quaternion): boolean;
    WritePackedQuaternion(value: Quaternion): boolean;
    WriteMatrix3(value: Matrix3): boolean;
    WriteMatrix3x4(value: Matrix3x4): boolean;
    WriteMatrix4(value: Matrix4): boolean;
    WriteColor(value: Color): boolean;
    WriteBoundingBox(value: BoundingBox): boolean;
    WriteString(value: string): boolean;
    WriteFileID(value: string): boolean;
    WriteBuffer(buffer: VectorBuffer): boolean;
    WriteResourceRef(value: ResourceRef): boolean;
    WriteResourceRefList(value: ResourceRefList): boolean;
    WriteVariantMap(value: VariantMap): boolean;
    WriteVLE(value: number): boolean;
    WriteNetID(value: number): boolean;
    WriteLine(value: string): boolean;
    static new(pipeName: string, isServer: boolean): NamedPipe;
    static new(): NamedPipe;
    ReadStringHash(): StringHash;
    ReadVariantByType(typeValue: number): Variant;
    WriteStringHash(value: string): boolean;
    WriteVariant(value: Variant): boolean;
    WriteVariantData(value: Variant): boolean;
    ReadVariantVector(): ReadonlyArray<ApiResources.VariantInstance>;
    WriteVariantVector(value: ReadonlyArray<ApiResources.VariantInstance>): boolean;
}
export type NamedPipe = NamedPipeInstance;
export declare function NamedPipe(pipeName: string, isServer: boolean): NamedPipe;
export declare function NamedPipe(): NamedPipe;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class RuntimeDebuggerInstance {
    private constructor();
    get visible(): boolean;
    get paused(): boolean;
    Show(): void;
    Hide(): void;
    Toggle(): void;
    IsVisible(): boolean;
    Pause(): void;
    Resume(): void;
    TogglePause(): void;
    Step(): void;
    IsPaused(): boolean;
    GetSelectedNode(): Node;
    GetSelectedComponent(): Component;
    SetSelectedNode(node: Node): void;
    SetSelectedComponent(component: Component): void;
}
export type RuntimeDebugger = RuntimeDebuggerInstance;
export declare const runtimeDebugger: RuntimeDebugger;
export declare function GetDatabase(): Database;
export declare function GetDebugHud(): DebugHud;
export declare function GetDownloadManager(): DownloadManager;
export declare function GetHttp(): HttpManager;
export declare function GetRuntimeDebugger(): RuntimeDebugger;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class FontManagerInstance {
    private constructor();
    GetTypeName(): string;
}
export type FontManager = FontManagerInstance;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class CloudTarget {
    private constructor();
    static player(playerId: number): CloudTarget;
    static world(ownerId: number, worldId: number): CloudTarget;
    get playerId(): Option<number>;
    get ownerId(): Option<number>;
    get worldId(): Option<number>;
}
export interface ArchiveInfo {
    readonly version: string;
    readonly totalBytes: number;
    readonly chunkCount: number;
}
export interface ArchiveTask {
    readonly taskId: Option<string>;
    readonly error: Option<string>;
}
export interface SaveListener {
    saved(info: ArchiveInfo): void;
    failed(code: string, reason: string): void;
}
export interface LoadListener {
    loaded(scene: Scene, data: CloudValue, info: ArchiveInfo): void;
    failed(code: string, reason: string): void;
}
export declare class CloudValue {
    private constructor();
    static text(value: string): CloudValue;
    static number(value: number): CloudValue;
    static flag(value: boolean): CloudValue;
    static record(values: Readonly<Record<string, CloudValue>>): CloudValue;
    asText(): Option<string>;
    asNumber(): Option<number>;
    asFlag(): Option<boolean>;
    field(key: string): Option<CloudValue>;
}
export interface CloudListener {
    ok(...values: CloudValue[]): void;
    error(code: number, reason: string): void;
    timeout(): void;
}
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class ScoreValue {
    read(): CloudValue;
    private constructor();
    static number(value: number): ScoreValue;
    static text(value: string): ScoreValue;
    static record(values: Readonly<Record<string, CloudValue>>): ScoreValue;
}
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class ScoreCommit {
    private readonly native;
    private constructor();
    commit(description: string, events?: CloudListener): void;
    client_score_set(key: string, value: ScoreValue): void;
    client_score_seti(key: string, value: number): void;
    client_score_addi(key: string, delta: number): void;
    client_score_delete(key: string): void;
    client_score_deletei(key: string): void;
    score_set(player_id: number, key: string, value: ScoreValue): void;
    score_seti(player_id: number, key: string, value: number): void;
    score_addi(player_id: number, key: string, delta: number, target_map?: string): void;
    score_sets(player_id: number, key: string, value: string): void;
    score_delete(player_id: number, key: string): void;
    score_deletei(player_id: number, key: string): void;
    score_deletes(player_id: number, key: string): void;
    money_add(player_id: number, key: string, amount: number): void;
    money_cost(player_id: number, key: string, amount: number): void;
    platform_money_cost(player_id: number, order: CloudValue): void;
    list_add(player_id: number, key: string, value: CloudValue): number;
    list_modify(list_id: number, value: CloudValue): void;
    list_delete(list_id: number): void;
    list_modify_key(list_id: number, key: string): void;
    item_add(player_id: number, key: string, item_name: string, count: number, value: CloudValue, expire_type: number, expire_time?: number): void;
    item_add(player_id: number, key: string, item_name: string, count: number, value: CloudValue, expire_type: number, expire_time: string): void;
    item_use(player_id: number, item_id: number, count: number): void;
    name_new(key: string, name: string, value: CloudValue): void;
    name_delete(key: string, name: string): void;
    withlimit_add(player_id: number, key: string, value: number, limit: number, refresh_type?: string, refresh_count?: number): void;
    withlimit_reset(player_id: number, key: string): void;
    world_data_set(player_id: number, key: string, world_id: number, value: CloudValue): void;
    world_data_delete(player_id: number, key: string, world_id: number): void;
    world_list_add(player_id: number, key: string, world_id: number, value: CloudValue): void;
    world_list_modify(list_id: number, value: CloudValue): void;
    world_list_delete(list_id: number): void;
}
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class Score {
    private constructor();
    static get readonly_map(): string;
    static get readwrite_map(): string;
    static client_score_init_keys(player_id: Option<number>, key1: string, ...args: string[]): void;
    static client_score_init(player_id: Option<number>, events?: CloudListener, ...args: string[]): void;
    static client_get_rank_list(key: string, start: number, count: number, type: Option<string>, events: QueryListener<RankItem>, ...args: string[]): void;
    static client_get_user_rank(player_id: number, key: string, type?: string, events?: CloudListener): void;
    static client_get_rank_total(key: string, type: Option<string>, events: CloudListener): void;
    static get_commit(): ScoreCommit;
    static score_init(map_name: Option<string>, player_id: Option<ReadonlyArray<number>>, events?: CloudListener, ...args: string[]): void;
    static money_init(map_name: Option<string>, player_id: Option<ReadonlyArray<number>>, events?: CloudListener, ...args: string[]): void;
    static message_query(player_id: Option<number>, key: string, read: Option<boolean>, events: QueryListener<MessageItem>): void;
    static message_send(player_id: number, key: string, target_user_id: number, value: CloudValue, events?: CloudListener): number;
    static message_modify_read(message_id: number, read: boolean, events?: CloudListener): void;
    static message_delete(message_id: number, events?: CloudListener): void;
    static subscribe_channel(player_id: number, channel_name: string, events: CloudListener): boolean;
    static subscribe_message(channel_name: string, events: CloudListener): boolean;
    static unsubscribe_message(channel_name: string): boolean;
    static publish_message(channel_name: string, value: CloudValue): void;
    static unsubscribe_channel(player_id: number, channel_name: string): void;
    static list_query(map_name: Option<string>, player_id: Option<number>, key: string, limit: Option<number>, events: QueryListener<ListItem>, timetype?: string): void;
    static list_query_by_listid(map_name: Option<string>, list_id: number, events: CloudListener, timetype?: string): void;
    static query_item(player_id: number, events: QueryListener<Item>, key?: string): void;
    static name_search(map_name: Option<string>, key: string, name_substr: string, events?: CloudListener): void;
    static name_exist(map_name: Option<string>, key: string, name: string, events?: CloudListener): void;
    static get_user_status(player_id: number): CloudValue;
    static async_get_user_status(player_or_players: ReadonlyArray<number>, events: CloudListener): void;
    static async_set_user_status(player_id: number, status: CloudValue): void;
    static world_data_init(map_name: Option<string>, world_id: number, player_id: Option<number>, events?: CloudListener, ...args: string[]): void;
    static world_list_query(map_name: Option<string>, world_id: number, player_id: Option<number>, key: string, limit: Option<number>, events: CloudListener, timetype?: string): void;
    static world_list_query_by_listid(map_name: Option<string>, list_id: number, events: CloudListener, timetype?: string): void;
    static withlimit_query(map_name: Option<string>, player_id: Option<number>, key: string, events: CloudListener): void;
    static async_hset(key: string, field: string, value: CloudValue): void;
    static async_hdel(key: string, field: string): void;
    static channel_push(channel: string, value: CloudValue): void;
    static stat_upload(player_id: number, key: string, value: CloudValue, events?: CloudListener): void;
    static rollback_score(map_name: string, player_id: Option<number>, req_id: string, events?: CloudListener): void;
    static is_old_player(player_id: number, events: CloudListener): void;
    static test_cloud_value(value: CloudValue, events: CloudListener): void;
}
export declare const score: typeof Score;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class ScoreFields {
    private readonly entries;
    private constructor();
    get(key: string): Option<CloudValue>;
}
export interface ClientCloudRankItem {
    readonly userId: number;
    readonly player: number;
    readonly iscore: Record<string, number>;
    readonly score: CloudValue;
    readonly sscore: Record<string, string>;
}
export interface ServerCloudRankItem {
    readonly userId: number;
    readonly player: number;
    readonly score: CloudValue;
    readonly iscore: Record<string, number>;
    readonly sscore: Record<string, string>;
}
export interface ServerCloudBatchGetResult {
    readonly userId: number;
    readonly score: CloudValue;
    readonly iscore: Record<string, number>;
    readonly sscore: Record<string, string>;
}
export interface ServerCloudMessageItem {
    readonly message_id: number;
    readonly key: string;
    readonly value: CloudValue;
    readonly time: Option<string>;
}
export interface ListItem {
    readonly user_id: number;
    readonly key: string;
    readonly value: CloudValue;
    readonly list_id: number;
    readonly time: number;
}
export interface RankItem {
    readonly player: number;
    readonly score: ScoreFields;
    readonly iscore: ScoreFields;
    readonly sscore: ScoreFields;
}
export interface MoneyDetail {
    readonly key: string;
    readonly value: number;
    readonly user_id: number;
}
export interface Item {
    readonly user_id: number;
    readonly key: string;
    readonly item_name: string;
    readonly expire_type: number;
    readonly expire_time: CloudValue;
    readonly count: number;
    readonly value: CloudValue;
    readonly item_id: number;
}
export interface MessageItem {
    readonly message_id: number;
    readonly src_user_id: number;
    readonly target_user_id: number;
    readonly key: string;
    readonly read: boolean;
    readonly value: CloudValue;
    readonly time: number;
}
export interface QueryListener<T> {
    ok(items: ReadonlyArray<T>): void;
    error(code: number, reason: string): void;
    timeout(): void;
}
