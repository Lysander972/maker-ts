import * as ApiMath from './math.js';
import * as ApiResources from './resources.js';
import { Option } from 'static-oop-for-aot';
import { type BoundingBox, type Color, type IntRect, type IntVector2, type IntVector3, type Matrix3, type Matrix3x4, type Matrix4, type Quaternion, type Rect, type Vector2, type Vector3, type Vector4, StringHash } from './math.js';
import { type File, type Image, type JSONValue, type PackageFile, type ResourceRef, type ResourceRefList, type Variant, type VariantMap, type VectorBuffer, type XMLFile, type Deserializer } from './resources.js';
import { type Component, type Node, type Scene, type Text, type UIElement } from './scene.js';
import { type BorderImage, type LineEdit, type Button, type Window, type ListView, type DropDownList } from './widgets.js';
/**
 * 查询帧号、帧间隔和引擎运行时间。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class TimeInstance {
    private constructor();
    /** 引擎当前帧的序号。 */
    get frameNumber(): number;
    /** 上一帧到当前帧的时间间隔，单位为秒。 */
    get timeStep(): number;
    /** The Time timer period. */
    get timerPeriod(): number;
    /** The Time elapsed time. */
    get elapsedTime(): number;
    /** 返回当前帧的序号。 */
    GetFrameNumber(): number;
    /** 返回帧间隔，单位为秒。 */
    GetTimeStep(): number;
    /** Return Time timer period. */
    GetTimerPeriod(): number;
    /** Return Time elapsed time. */
    GetElapsedTime(): number;
    /** Return Time frames per second. */
    GetFramesPerSecond(): number;
    /** Return Time system time. */
    GetSystemTime(): number;
    /** Return Time time since epoch. */
    GetTimeSinceEpoch(): number;
    /** Return Time time stamp. */
    GetTimeStamp(): string;
    /** 使当前线程暂停指定时长。 */
    Sleep(mSec: number): void;
    /** 返回自 Unix 纪元以来的毫秒数。 */
    static GetTimeSinceEpochMs(): number;
}
/** 查询帧号、帧间隔和引擎运行时间。 */
export type Time = TimeInstance;
/** 全局计时服务，用于读取帧号和帧间隔。 */
export declare const time: Time;
/**
 * 按日志级别输出消息并管理日志文件。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class LogInstance {
    private constructor();
    /** The Log level. */
    get level(): number;
    /** Set the Log level. */
    set level(value: number);
    /** Whether time stamp is enabled for Log. */
    get timeStamp(): boolean;
    /** Enable or disable time stamp for Log. */
    set timeStamp(value: boolean);
    /** Whether quiet is enabled for Log. */
    get quiet(): boolean;
    /** Enable or disable quiet for Log. */
    set quiet(value: boolean);
    /** 按指定模式打开文件或数据源。 */
    Open(fileName: string): void;
    /** 关闭当前打开的资源。 */
    Close(): void;
    /** Set Log level. */
    SetLevel(level: number): void;
    /** Set Log time stamp. */
    SetTimeStamp(enable: boolean): void;
    /** Set Log quiet. */
    SetQuiet(quiet: boolean): void;
    /** Return Log level. */
    GetLevel(): number;
    /** Return Log time stamp. */
    GetTimeStamp(): boolean;
    /** Return Log last message. */
    GetLastMessage(): string;
    /** Check whether Log is quiet. */
    IsQuiet(): boolean;
    /** 将给定缓冲区的内容写入输出流。 */
    Write(level: number, message: string): void;
    /** Write raw to Log. */
    WriteRaw(message: string, ...options: [error?: boolean]): void;
}
/** 按日志级别输出消息并管理日志文件。 */
export type Log = LogInstance;
/** 按日志级别输出消息并管理日志文件。 */
export declare const log: Log;
/**
 * 查询键盘、鼠标、触摸和手柄的当前状态及本帧变化。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class InputInstance {
    private constructor();
    /** The Input qualifiers. */
    get qualifiers(): number;
    /** The Input mouse position. */
    get mousePosition(): IntVector2;
    /** Set the Input mouse position. */
    set mousePosition(value: IntVector2);
    /** The Input mouse move. */
    get mouseMove(): IntVector2;
    /** The Input mouse move X. */
    get mouseMoveX(): number;
    /** The Input mouse move Y. */
    get mouseMoveY(): number;
    /** The Input mouse move wheel. */
    get mouseMoveWheel(): number;
    /** The Input input scale. */
    get inputScale(): Vector2;
    /** The Input number of touches. */
    get numTouches(): number;
    /** The Input api level. */
    get apiLevel(): number;
    /** The Input number of joysticks. */
    get numJoysticks(): number;
    /** Whether toggle fullscreen is enabled for Input. */
    get toggleFullscreen(): boolean;
    /** Enable or disable toggle fullscreen for Input. */
    set toggleFullscreen(value: boolean);
    /** Whether screen keyboard support is enabled for Input. */
    get screenKeyboardSupport(): boolean;
    /** Whether web gamepad picker support is enabled for Input. */
    get webGamepadPickerSupport(): boolean;
    /** The Input mouse mode. */
    get mouseMode(): number;
    /** Whether screen keyboard visible is enabled for Input. */
    get screenKeyboardVisible(): boolean;
    /** Enable or disable screen keyboard visible for Input. */
    set screenKeyboardVisible(value: boolean);
    /** Whether touch emulation is enabled for Input. */
    get touchEmulation(): boolean;
    /** Enable or disable touch emulation for Input. */
    set touchEmulation(value: boolean);
    /** 是否显示鼠标指针。 */
    get mouseVisible(): boolean;
    /** 是否捕获鼠标输入。 */
    get mouseGrabbed(): boolean;
    /** 是否锁定鼠标指针。 */
    get mouseLocked(): boolean;
    /** 是否拥有焦点。 */
    get focus(): boolean;
    /** 是否处于最小化状态。 */
    get minimized(): boolean;
    /** Set Input toggle fullscreen. */
    SetToggleFullscreen(enable: boolean): void;
    /** Set Input mouse visible. */
    SetMouseVisible(enable: boolean, ...options: [suppressEvent?: boolean]): void;
    /** Reset Input mouse visible. */
    ResetMouseVisible(): void;
    /** Set Input mouse grabbed. */
    SetMouseGrabbed(grab: boolean, ...options: [suppressEvent?: boolean]): void;
    /** Reset Input mouse grabbed. */
    ResetMouseGrabbed(): void;
    /** Set Input mouse mode. */
    SetMouseMode(mode: number, ...options: [suppressEvent?: boolean]): void;
    /** Reset Input mouse mode. */
    ResetMouseMode(): void;
    /** 判断是否锁定鼠标指针。 */
    IsMouseLocked(): boolean;
    /** Remove Input screen joystick. */
    RemoveScreenJoystick(id: number): boolean;
    /** Set Input screen joystick visible. */
    SetScreenJoystickVisible(id: number, enable: boolean): void;
    /** Set Input screen keyboard visible. */
    SetScreenKeyboardVisible(enable: boolean): void;
    /** Show web gamepad picker on Input. */
    ShowWebGamepadPicker(): boolean;
    /** Set Input touch emulation. */
    SetTouchEmulation(enable: boolean): void;
    /** Enable Input accelerometer. */
    EnableAccelerometer(): void;
    /** Disable Input accelerometer. */
    DisableAccelerometer(): void;
    /** Check whether Input is accelerometer enabled. */
    IsAccelerometerEnabled(): boolean;
    /** Record gesture on Input. */
    RecordGesture(): boolean;
    /** Save Input gestures to file. */
    SaveGesturesToFile(dest: File): boolean;
    /** Save Input gestures. */
    SaveGestures(fileName: string): boolean;
    /** Save Input gesture to file. */
    SaveGestureToFile(dest: File, gestureID: number): boolean;
    /** Save Input gesture. */
    SaveGesture(fileName: string, gestureID: number): boolean;
    /** Load Input gestures from file. */
    LoadGesturesFromFile(source: File): number;
    /** Load Input gestures. */
    LoadGestures(fileName: string): number;
    /** Remove Input gesture. */
    RemoveGesture(gestureID: number): boolean;
    /** Remove Input all gestures. */
    RemoveAllGestures(): void;
    /** Set Input mouse position. */
    SetMousePosition(position: IntVector2): void;
    /** Center mouse position on Input. */
    CenterMousePosition(): void;
    /** Return Input key from name. */
    GetKeyFromName(name: string): number;
    /** Return Input key from scancode. */
    GetKeyFromScancode(scancode: number): number;
    /** Return Input key name. */
    GetKeyName(key: number): string;
    /** Return Input scancode from key. */
    GetScancodeFromKey(key: number): number;
    /** Return Input scancode from name. */
    GetScancodeFromName(name: string): number;
    /** Return Input scancode name. */
    GetScancodeName(scancode: number): string;
    /** 检查按键当前是否按住，使用 KEY_* 常量指定按键。 */
    GetKeyDown(key: number): boolean;
    /** 检查按键是否在本帧刚按下。持续按住请用 GetKeyDown。 */
    GetKeyPress(key: number): boolean;
    /** 检查按键是否在本帧松开。 */
    GetKeyRelease(key: number): boolean;
    /** Return Input scancode down. */
    GetScancodeDown(scancode: number): boolean;
    /** Return Input scancode press. */
    GetScancodePress(scancode: number): boolean;
    /** Return Input scancode release. */
    GetScancodeRelease(scancode: number): boolean;
    /** 检查指定鼠标按钮是否按住，使用 MOUSEB_* 位掩码。 */
    GetMouseButtonDown(button: number): boolean;
    /** 检查鼠标按钮是否在本帧刚按下。 */
    GetMouseButtonPress(button: number): boolean;
    /** 检查鼠标按钮是否在本帧松开。 */
    GetMouseButtonRelease(button: number): boolean;
    /** Return Input qualifier down. */
    GetQualifierDown(qualifier: number): boolean;
    /** Return Input qualifier press. */
    GetQualifierPress(qualifier: number): boolean;
    /** Return Input qualifier release. */
    GetQualifierRelease(qualifier: number): boolean;
    /** Return Input qualifiers. */
    GetQualifiers(): number;
    /** 返回鼠标当前的屏幕坐标。 */
    GetMousePosition(): IntVector2;
    /** 返回本帧鼠标移动的水平和垂直增量。 */
    GetMouseMove(): IntVector2;
    /** Return Input mouse move X. */
    GetMouseMoveX(): number;
    /** Return Input mouse move Y. */
    GetMouseMoveY(): number;
    /** Return Input mouse move wheel. */
    GetMouseMoveWheel(): number;
    /** Return Input input scale. */
    GetInputScale(): Vector2;
    /** Return Input number of touches. */
    GetNumTouches(): number;
    /** Return Input touch. */
    GetTouch(index: number): TouchState;
    /** Return Input api level. */
    GetApiLevel(): number;
    /** Return Input number of joysticks. */
    GetNumJoysticks(): number;
    /** Return Input joystick. */
    GetJoystick(id: number): JoystickState;
    /** Return Input joystick by index. */
    GetJoystickByIndex(index: number): JoystickState;
    /** Return Input joystick by name. */
    GetJoystickByName(name: string): JoystickState;
    /** Return Input toggle fullscreen. */
    GetToggleFullscreen(): boolean;
    /** Return Input screen keyboard support. */
    GetScreenKeyboardSupport(): boolean;
    /** Return Input web gamepad picker support. */
    GetWebGamepadPickerSupport(): boolean;
    /** Check whether Input is screen joystick visible. */
    IsScreenJoystickVisible(id: number): boolean;
    /** Check whether Input is screen keyboard visible. */
    IsScreenKeyboardVisible(): boolean;
    /** Return Input touch emulation. */
    GetTouchEmulation(): boolean;
    /** 判断是否显示鼠标指针。 */
    IsMouseVisible(): boolean;
    /** 判断是否捕获鼠标输入。 */
    IsMouseGrabbed(): boolean;
    /** Return Input mouse mode. */
    GetMouseMode(): number;
    /** Check for focus on Input. */
    HasFocus(): boolean;
    /** 判断是否处于最小化状态。 */
    IsMinimized(): boolean;
    /** Add Input screen joystick. */
    AddScreenJoystick(...args: []): number;
    /** Add Input screen joystick. */
    AddScreenJoystick(...args: [layoutFile: XMLFile]): number;
    /** Add Input screen joystick. */
    AddScreenJoystick(...args: [layoutFile: XMLFile, styleFile: XMLFile]): number;
}
/** 查询键盘、鼠标、触摸和手柄的当前状态及本帧变化。 */
export type Input = InputInstance;
/** 全局输入服务，用于查询按键、鼠标、触摸和手柄。 */
export declare const input: Input;
/**
 * Touch state service interface.
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class TouchStateInstance {
    private constructor();
    /** The TouchState touch ID. */
    get touchID(): number;
    /** 当前位置。 */
    get position(): IntVector2;
    /** The TouchState last position. */
    get lastPosition(): IntVector2;
    /** The TouchState delta. */
    get delta(): IntVector2;
    /** The TouchState pressure. */
    get pressure(): number;
    /** The TouchState touched element. */
    get touchedElement(): UIElement;
    /** Return TouchState touched element. */
    GetTouchedElement(): UIElement;
}
/** 以 TouchStateInstance 访问 TouchState 的属性和实例方法。 */
export type TouchState = TouchStateInstance;
/**
 * Joystick state service interface.
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class JoystickStateInstance {
    private constructor();
    /** 对象名称。 */
    get name(): string;
    /** The JoystickState joystick ID. */
    get joystickID(): number;
    /** Whether controller is enabled for JoystickState. */
    get controller(): boolean;
    /** The JoystickState number of buttons. */
    get numButtons(): number;
    /** The JoystickState number of axes. */
    get numAxes(): number;
    /** The JoystickState number of hats. */
    get numHats(): number;
    /** Check whether JoystickState is controller. */
    IsController(): boolean;
    /** Return JoystickState number of buttons. */
    GetNumButtons(): number;
    /** Return JoystickState number of axes. */
    GetNumAxes(): number;
    /** Return JoystickState number of hats. */
    GetNumHats(): number;
    /** Return JoystickState button down. */
    GetButtonDown(index: number): boolean;
    /** Return JoystickState button press. */
    GetButtonPress(index: number): boolean;
    /** Return JoystickState axis position. */
    GetAxisPosition(index: number): number;
    /** Return JoystickState hat position. */
    GetHatPosition(index: number): number;
}
/** 以 JoystickStateInstance 访问 JoystickState 的属性和实例方法。 */
export type JoystickState = JoystickStateInstance;
/**
 * 读取显示尺寸和图形设备状态，配置显示模式。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class GraphicsInstance {
    private constructor();
    /** 是否已完成初始化。 */
    get initialized(): boolean;
    /** The Graphics window title. */
    get windowTitle(): string;
    /** Set the Graphics window title. */
    set windowTitle(value: string);
    /** The Graphics api name. */
    get apiName(): string;
    /** The Graphics window position. */
    get windowPosition(): IntVector2;
    /** Set the Graphics window position. */
    set windowPosition(value: IntVector2);
    /** 宽度。 */
    get width(): number;
    /** 高度。 */
    get height(): number;
    /** The Graphics multi sample. */
    get multiSample(): number;
    /** 尺寸或大小。 */
    get size(): IntVector2;
    /** 是否全屏显示。 */
    get fullscreen(): boolean;
    /** 是否允许调整窗口大小。 */
    get resizable(): boolean;
    /** 是否使用无边框窗口。 */
    get borderless(): boolean;
    /** 是否启用了垂直同步。 */
    get vSync(): boolean;
    /** Enable or disable v sync for Graphics. */
    set vSync(value: boolean);
    /** The Graphics refresh rate. */
    get refreshRate(): number;
    /** The Graphics monitor. */
    get monitor(): number;
    /** 是否启用了三重缓冲。 */
    get tripleBuffer(): boolean;
    /** 是否使用 sRGB 色彩空间。 */
    get sRGB(): boolean;
    /** Enable or disable s RGB for Graphics. */
    set sRGB(value: boolean);
    /** Whether dither is enabled for Graphics. */
    get dither(): boolean;
    /** Enable or disable dither for Graphics. */
    set dither(value: boolean);
    /** Whether flush GPU is enabled for Graphics. */
    get flushGPU(): boolean;
    /** Enable or disable flush GPU for Graphics. */
    set flushGPU(value: boolean);
    /** Read-only. Use common.setDeviceOrientation({ value = "portrait"|"landscape" }). */
    get orientations(): string;
    /** Set orientations for Graphics. Read-only. Use common.setDeviceOrientation({ value = "portrait"|"landscape" }). */
    set orientations(value: string);
    /** 是否已丢失图形设备。 */
    get deviceLost(): boolean;
    /** The Graphics number of primitives. */
    get numPrimitives(): number;
    /** The Graphics number of batches. */
    get numBatches(): number;
    /** The Graphics dummy color format. */
    get dummyColorFormat(): number;
    /** The Graphics shadow map format. */
    get shadowMapFormat(): number;
    /** The Graphics hires shadow map format. */
    get hiresShadowMapFormat(): number;
    /** Whether instancing support is enabled for Graphics. */
    get instancingSupport(): boolean;
    /** Whether deferred support is enabled for Graphics. */
    get deferredSupport(): boolean;
    /** Whether hardware shadow support is enabled for Graphics. */
    get hardwareShadowSupport(): boolean;
    /** Whether readable depth support is enabled for Graphics. */
    get readableDepthSupport(): boolean;
    /** Whether s RGB support is enabled for Graphics. */
    get sRGBSupport(): boolean;
    /** Whether s RGB write support is enabled for Graphics. */
    get sRGBWriteSupport(): boolean;
    /** The Graphics monitor count. */
    get monitorCount(): number;
    /** The Graphics shader cache dir. */
    get shaderCacheDir(): string;
    /** Set the Graphics shader cache dir. */
    set shaderCacheDir(value: string);
    /** 是否使用透明背景。 */
    get transparent(): boolean;
    /** Enable or disable transparent for Graphics. */
    set transparent(value: boolean);
    /** 是否允许点击穿透。 */
    get clickThrough(): boolean;
    /** Enable or disable click through for Graphics. */
    set clickThrough(value: boolean);
    /** 是否保持窗口置顶。 */
    get topmost(): boolean;
    /** Enable or disable topmost for Graphics. */
    set topmost(value: boolean);
    /** Whether composition backed is enabled for Graphics. */
    get compositionBacked(): boolean;
    /** Return whether the current graphics backend supports compute shaders. */
    GetComputeShaderSupport(): boolean;
    /** Set Graphics window title. */
    SetWindowTitle(windowTitle: string): void;
    /** Set Graphics window icon. */
    SetWindowIcon(windowIcon: Image): void;
    /** Set Graphics window position. */
    SetWindowPosition(position: IntVector2): void;
    /** Set Graphics mode. */
    SetMode(width: number, height: number, fullscreen: boolean, borderless: boolean, resizable: boolean, highDPI: boolean, vsync: boolean, tripleBuffer: boolean, multiSample: number, monitor: number, refreshRate: number): boolean;
    /** Set Graphics transparent. */
    SetTransparent(enable: boolean): void;
    /** Set Graphics click through. */
    SetClickThrough(enable: boolean): void;
    /** Set Graphics topmost. */
    SetTopmost(enable: boolean): void;
    /** Set Graphics SRGB. */
    SetSRGB(enable: boolean): void;
    /** Set Graphics dither. */
    SetDither(enable: boolean): void;
    /** Set Graphics flush GPU. */
    SetFlushGPU(enable: boolean): void;
    /** Disabled. Use common.setDeviceOrientation({ value = "portrait"|"landscape" }). */
    SetOrientations(orientations: string): void;
    /** Toggle Graphics fullscreen. */
    ToggleFullscreen(): boolean;
    /** Maximize on Graphics. */
    Maximize(): void;
    /** Minimize on Graphics. */
    Minimize(): void;
    /** Raise on Graphics. */
    Raise(): void;
    /** 关闭当前打开的资源。 */
    Close(): void;
    /** 将当前画面保存到目标图像。 */
    TakeScreenShot(destImage: Image): boolean;
    /** Begin Graphics dump shaders. */
    BeginDumpShaders(fileName: string): void;
    /** End Graphics dump shaders. */
    EndDumpShaders(): void;
    /** Precache shaders on Graphics using fileName. */
    PrecacheShaders(fileName: string): void;
    /** Set Graphics shader cache dir. */
    SetShaderCacheDir(path: string): void;
    /** Clear Graphics shader cache. */
    ClearShaderCache(): boolean;
    /** 判断是否已完成初始化。 */
    IsInitialized(): boolean;
    /** Return Graphics window title. */
    GetWindowTitle(): string;
    /** Return Graphics api name. */
    GetApiName(): string;
    /** Return Graphics window position. */
    GetWindowPosition(): IntVector2;
    /** 返回水平方向的尺寸。 */
    GetWidth(): number;
    /** 返回垂直方向的尺寸。 */
    GetHeight(): number;
    /** Return Graphics DPR. */
    GetDPR(): number;
    /** Return Graphics multi sample. */
    GetMultiSample(): number;
    /** 返回当前大小。 */
    GetSize(): IntVector2;
    /** Return Graphics fullscreen. */
    GetFullscreen(): boolean;
    /** Return Graphics resizable. */
    GetResizable(): boolean;
    /** Return Graphics borderless. */
    GetBorderless(): boolean;
    /** 判断是否使用透明背景。 */
    IsTransparent(): boolean;
    /** 判断是否允许点击穿透。 */
    IsClickThrough(): boolean;
    /** 判断是否保持窗口置顶。 */
    IsTopmost(): boolean;
    /** Check whether Graphics is composition backed. */
    IsCompositionBacked(): boolean;
    /** Set Graphics V sync. */
    SetVSync(enable: boolean): void;
    /** Return Graphics V sync. */
    GetVSync(): boolean;
    /** Return Graphics monitor. */
    GetMonitor(): number;
    /** Return Graphics refresh rate. */
    GetRefreshRate(): number;
    /** Return Graphics triple buffer. */
    GetTripleBuffer(): boolean;
    /** Return Graphics SRGB. */
    GetSRGB(): boolean;
    /** Return Graphics dither. */
    GetDither(): boolean;
    /** Return Graphics flush GPU. */
    GetFlushGPU(): boolean;
    /** Return Graphics orientations. */
    GetOrientations(): string;
    /** 判断是否已丢失图形设备。 */
    IsDeviceLost(): boolean;
    /** Return Graphics number of primitives. */
    GetNumPrimitives(): number;
    /** Return Graphics number of batches. */
    GetNumBatches(): number;
    /** Return Graphics dummy color format. */
    GetDummyColorFormat(): number;
    /** Return Graphics shadow map format. */
    GetShadowMapFormat(): number;
    /** Return Graphics hires shadow map format. */
    GetHiresShadowMapFormat(): number;
    /** Return Graphics instancing support. */
    GetInstancingSupport(): boolean;
    /** Return Graphics deferred support. */
    GetDeferredSupport(): boolean;
    /** Return Graphics hardware shadow support. */
    GetHardwareShadowSupport(): boolean;
    /** Return Graphics readable depth support. */
    GetReadableDepthSupport(): boolean;
    /** Return Graphics SRGB support. */
    GetSRGBSupport(): boolean;
    /** Return Graphics SRGB write support. */
    GetSRGBWriteSupport(): boolean;
    /**
     * Enable optional per-view GPU timestamps and names in profiling builds. Defaults to false.
     * This adds GPU query overhead; samples returned by GetGpuTimingStatsString are asynchronous.
     */
    SetProfilerEnabled(profilerEnabled: boolean): void;
    /** Return the latest GPU frame and optional per-view timestamp report, including sample identity and availability. */
    GetGpuTimingStatsString(): string;
    /**
     * Return how long the main thread worked on the last rendered frame in milliseconds, waits for the GPU, the render
     * thread, vsync and the frame limiter left out; a frame interval clearly longer than it means the frame waits on
     * the GPU. -1 before the first rendered frame.
     */
    GetMainThreadFrameTime(): number;
    /** Return Graphics desktop resolution. */
    GetDesktopResolution(monitor: number): IntVector2;
    /** Return Graphics monitor count. */
    GetMonitorCount(): number;
    /** Return Graphics shader cache dir. */
    GetShaderCacheDir(): string;
    /** Return Graphics current monitor. */
    GetCurrentMonitor(): number;
    /** Return Graphics maximized. */
    GetMaximized(): boolean;
    /** Return Graphics display DPI. */
    GetDisplayDPI(...options: [monitor?: number]): Vector3;
    /** Return Graphics alpha format. */
    GetAlphaFormat(): number;
    /** Return Graphics luminance format. */
    GetLuminanceFormat(): number;
    /** Return Graphics luminance alpha format. */
    GetLuminanceAlphaFormat(): number;
    /** Return Graphics RGB format. */
    GetRGBFormat(): number;
    /** Return Graphics RGBA format. */
    GetRGBAFormat(): number;
    /** Return Graphics RGBA16 format. */
    GetRGBA16Format(): number;
    /** Return Graphics RGBA float16 format. */
    GetRGBAFloat16Format(): number;
    /** Return Graphics RGBA float32 format. */
    GetRGBAFloat32Format(): number;
    /** Return Graphics RG16 format. */
    GetRG16Format(): number;
    /** Return Graphics RG float16 format. */
    GetRGFloat16Format(): number;
    /** Return Graphics RG float32 format. */
    GetRGFloat32Format(): number;
    /** Return Graphics float16 format. */
    GetFloat16Format(): number;
    /** Return Graphics float32 format. */
    GetFloat32Format(): number;
    /** Return Graphics linear depth format. */
    GetLinearDepthFormat(): number;
    /** Return Graphics depth stencil format. */
    GetDepthStencilFormat(): number;
    /** Return Graphics readable depth format. */
    GetReadableDepthFormat(): number;
    /** Return Graphics format. */
    GetFormat(formatName: string): number;
    /** Return Graphics maximum bones. */
    GetMaxBones(): number;
    /** Set Graphics window position XY. */
    SetWindowPositionXY(x: number, y: number): void;
    /** Set Graphics mode by width. */
    SetModeByWidth(width: number, height: number): boolean;
    /** Precache shaders by deserializer on Graphics using source. */
    PrecacheShadersByDeserializer(source: Deserializer): void;
    /** Return Graphics external window. */
    GetExternalWindow(): CloudValue;
}
/** 读取显示尺寸和图形设备状态，配置显示模式。 */
export type Graphics = GraphicsInstance;
/** 读取显示尺寸和图形设备状态，配置显示模式。 */
export declare const graphics: Graphics;
/**
 * 控制引擎主循环、帧率和退出流程。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class EngineInstance {
    private constructor();
    /** The Engine minimum fps. */
    get minFps(): number;
    /** Set the Engine minimum fps. */
    set minFps(value: number);
    /** The Engine maximum fps. */
    get maxFps(): number;
    /** Set the Engine maximum fps. */
    set maxFps(value: number);
    /** The Engine maximum inactive fps. */
    get maxInactiveFps(): number;
    /** Set the Engine maximum inactive fps. */
    set maxInactiveFps(value: number);
    /** The Engine time step smoothing. */
    get timeStepSmoothing(): number;
    /** Set the Engine time step smoothing. */
    set timeStepSmoothing(value: number);
    /** Whether pause minimized is enabled for Engine. */
    get pauseMinimized(): boolean;
    /** Enable or disable pause minimized for Engine. */
    set pauseMinimized(value: boolean);
    /** 是否自动退出。 */
    get autoExit(): boolean;
    /** Enable or disable auto exit for Engine. */
    set autoExit(value: boolean);
    /** 是否已完成初始化。 */
    get initialized(): boolean;
    /** 是否正在退出。 */
    get exiting(): boolean;
    /** 是否以无头模式运行。 */
    get headless(): boolean;
    /** Run frame on Engine. */
    RunFrame(): void;
    /** Create Engine console. */
    CreateConsole(): Console;
    /** Set Engine minimum fps. */
    SetMinFps(fps: number): void;
    /** Set Engine maximum fps. */
    SetMaxFps(fps: number): void;
    /** Set Engine maximum inactive fps. */
    SetMaxInactiveFps(fps: number): void;
    /** Set Engine time step smoothing. */
    SetTimeStepSmoothing(frames: number): void;
    /** Set Engine pause minimized. */
    SetPauseMinimized(enable: boolean): void;
    /** Set Engine auto exit. */
    SetAutoExit(enable: boolean): void;
    /** Exit on Engine. */
    Exit(): void;
    /** Dump profiler on Engine. */
    DumpProfiler(): void;
    /** Dump resources on Engine using dumpFileName. */
    DumpResources(...options: [dumpFileName?: boolean]): void;
    /** Dump memory on Engine. */
    DumpMemory(): void;
    /** Begin Engine long task. */
    BeginLongTask(): void;
    /** End Engine long task. */
    EndLongTask(): void;
    /** Return Engine minimum fps. */
    GetMinFps(): number;
    /** Return Engine maximum fps. */
    GetMaxFps(): number;
    /** Return Engine maximum inactive fps. */
    GetMaxInactiveFps(): number;
    /** Return Engine time step smoothing. */
    GetTimeStepSmoothing(): number;
    /** Return Engine pause minimized. */
    GetPauseMinimized(): boolean;
    /** Return Engine auto exit. */
    GetAutoExit(): boolean;
    /** 判断是否已完成初始化。 */
    IsInitialized(): boolean;
    /** 判断是否正在退出。 */
    IsExiting(): boolean;
    /** 判断是否以无头模式运行。 */
    IsHeadless(): boolean;
    /** Create Engine debug hud. */
    CreateDebugHud(): DebugHud;
}
/** 控制引擎主循环、帧率和退出流程。 */
export type Engine = EngineInstance;
/** 控制引擎主循环、帧率和退出流程。 */
export declare const engine: Engine;
/**
 * 选择当前语言并按键查找本地化文本。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class LocalizationInstance {
    private constructor();
    /** The Localization number of languages. */
    get numLanguages(): number;
    /** The Localization language index. */
    get languageIndex(): number;
    /** The Localization language. */
    get language(): string;
    /** Set the Localization language. */
    set language(value: string);
    /** Return Localization number of languages. */
    GetNumLanguages(): number;
    /** Return Localization language index. */
    GetLanguageIndex(): number;
    /** Return Localization language. */
    GetLanguage(): string;
    /** Set Localization language. */
    SetLanguage(language: string): void;
    /** 读取Localization 的数据。 */
    Get(id: string): string;
    /** Reset on Localization. */
    Reset(): void;
    /** 从 JSON 数据恢复当前状态。 */
    LoadJSON(source: JSONValue): void;
    /** Load Localization JSON file. */
    LoadJSONFile(name: string): void;
    /** Set Localization user pref path. */
    SetUserPrefPath(path: string): void;
    /** Read user pref language from Localization. */
    ReadUserPrefLanguage(): string;
    /** Save Localization user pref language. */
    SaveUserPrefLanguage(language: string): void;
    /** Return Localization system language. */
    GetSystemLanguage(): string;
    /** Match language on Localization using lang. */
    MatchLanguage(lang: string): string;
    /** Return Localization language index by language. */
    GetLanguageIndexByLanguage(language: string): number;
    /** Return Localization language by index. */
    GetLanguageByIndex(index: number): string;
    /** Set Localization language by index. */
    SetLanguageByIndex(index: number): void;
    /** Match language by available langs on Localization using lang, availableLangs. */
    MatchLanguageByAvailableLangs(lang: string, availableLangs: string): string;
}
/** 选择当前语言并按键查找本地化文本。 */
export type Localization = LocalizationInstance;
/** 选择当前语言并按键查找本地化文本。 */
export declare const localization: Localization;
/**
 * 管理网络连接、消息发送和远程事件。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class NetworkInstance {
    private constructor();
    /** The Network update fps. */
    get updateFps(): number;
    /** Set the Network update fps. */
    set updateFps(value: number);
    /** The Network simulated latency. */
    get simulatedLatency(): number;
    /** Set the Network simulated latency. */
    set simulatedLatency(value: number);
    /** The Network simulated packet loss. */
    get simulatedPacketLoss(): number;
    /** Set the Network simulated packet loss. */
    set simulatedPacketLoss(value: number);
    /** The Network client connection timeout. */
    get clientConnectionTimeout(): number;
    /** Set the Network client connection timeout. */
    set clientConnectionTimeout(value: number);
    /** The Network server connection timeout. */
    get serverConnectionTimeout(): number;
    /** Set the Network server connection timeout. */
    set serverConnectionTimeout(value: number);
    /** The Network paused timeout. */
    get pausedTimeout(): number;
    /** Set the Network paused timeout. */
    set pausedTimeout(value: number);
    /** Whether replicate removal on detach is enabled for Network. */
    get replicateRemovalOnDetach(): boolean;
    /** Enable or disable replicate removal on detach for Network. */
    set replicateRemovalOnDetach(value: boolean);
    /** 是否正在运行服务器。 */
    get serverRunning(): boolean;
    /** The Network package cache dir. */
    get packageCacheDir(): string;
    /** Set the Network package cache dir. */
    set packageCacheDir(value: string);
    /** 断开当前网络连接。 */
    Disconnect(...options: [waitMSec?: number]): void;
    /**
     * Start Network server.
     * @param port - unsigned short
     */
    StartServer(port: number): boolean;
    /**
     * Start Network server with transport.
     * @param port - unsigned short
     */
    StartServerWithTransport(port: number, protocol: number): boolean;
    /**
     * Add Network server transport.
     * @param port - unsigned short
     */
    AddServerTransport(port: number, protocol: number): boolean;
    /** Stop Network server transport. */
    StopServerTransport(protocol: number): boolean;
    /** Stop Network server. */
    StopServer(): void;
    /** Return Network transport protocol. */
    GetTransportProtocol(): number;
    /** Return Network server transport protocols. */
    GetServerTransportProtocols(): ReadonlyArray<number>;
    /** Check whether Network is server transport running. */
    IsServerTransportRunning(protocol: number): boolean;
    /** Set Network preferred transport. */
    SetPreferredTransport(protocol: number): void;
    /** Broadcast Network message. */
    BroadcastMessage(msgID: number, reliable: boolean, inOrder: boolean, msg: VectorBuffer, ...options: [contentID?: number]): void;
    /** Set Network update fps. */
    SetUpdateFps(fps: number): void;
    /** Set Network simulated latency. */
    SetSimulatedLatency(ms: number): void;
    /** Set Network simulated packet loss. */
    SetSimulatedPacketLoss(loss: number): void;
    /** Set Network client connection timeout. */
    SetClientConnectionTimeout(timeoutMs: number): void;
    /** Return Network client connection timeout. */
    GetClientConnectionTimeout(): number;
    /** Set Network server connection timeout. */
    SetServerConnectionTimeout(timeoutMs: number): void;
    /** Return Network server connection timeout. */
    GetServerConnectionTimeout(): number;
    /** Set Network paused timeout. */
    SetPausedTimeout(timeoutMs: number): void;
    /** Return Network paused timeout. */
    GetPausedTimeout(): number;
    /**
     * Replicate node/component removal as soon as the object leaves the scene, even if Lua still references it.
     * Default false (legacy: removal is sent only after the object is destroyed). Enable on both server and client.
     */
    SetReplicateRemovalOnDetach(enable: boolean): void;
    /** Return whether node/component removal is replicated as soon as the object leaves the scene. */
    GetReplicateRemovalOnDetach(): boolean;
    /** Register Network remote event. */
    RegisterRemoteEvent(eventType: string): void;
    /** Unregister Network remote event. */
    UnregisterRemoteEvent(eventType: string): void;
    /** Unregister Network all remote events. */
    UnregisterAllRemoteEvents(): void;
    /** Set Network package cache dir. */
    SetPackageCacheDir(path: string): void;
    /** Return Network update fps. */
    GetUpdateFps(): number;
    /** Return Network simulated latency. */
    GetSimulatedLatency(): number;
    /** Return Network simulated packet loss. */
    GetSimulatedPacketLoss(): number;
    /** Check whether Network is reconnect session. */
    IsReconnectSession(): boolean;
    /** Return Network session id. */
    GetSessionId(): string;
    /** 判断是否正在运行服务器。 */
    IsServerRunning(): boolean;
    /** Return Network package cache dir. */
    GetPackageCacheDir(): string;
    /** Set Network password. */
    SetPassword(password: string): void;
    /** Start Network NAT client. */
    StartNATClient(): void;
    /** Return Network GUID. */
    GetGUID(): string;
    /** 在指定端口查找可用的网络主机。 */
    DiscoverHosts(port: number): void;
    /**
     * Set Network NAT server info.
     * @param port - unsigned short
     */
    SetNATServerInfo(address: string, port: number): void;
    /** The Network server connection. */
    get serverConnection(): Connection;
    /** Send Network package to clients. */
    SendPackageToClients(scene: Scene, packageValue: PackageFile): void;
    /** Make Network http request. */
    MakeHttpRequest(url: string, ...options: [verb?: string, headers?: ReadonlyArray<string>]): HttpRequest;
    /** Return Network server connection. */
    GetServerConnection(): Connection;
    /** Return Network client connections. */
    GetClientConnections(): ReadonlyArray<Connection>;
    /** Set Network discovery beacon. */
    SetDiscoveryBeacon(data: VariantMap): void;
    /**
     * 使用指定的连接参数连接到远端。
     * @param args - port — unsigned short
     */
    Connect(...args: [address: string, port: number]): boolean;
    /**
     * 使用指定的连接参数连接到远端。
     * @param args - port — unsigned short
     */
    Connect(...args: [address: string, port: number, scene: Scene]): boolean;
    /**
     * 使用指定的连接参数连接到远端。
     * @param args - port — unsigned short
     */
    Connect(...args: [address: string, port: number, scene: Scene, identity: VariantMap]): boolean;
    /**
     * Connect with transport on Network using address, port, scene, protocol.
     * @param args - port — unsigned short
     */
    ConnectWithTransport(...args: [address: string, port: number, scene: Scene, protocol: number]): boolean;
    /**
     * Connect with transport on Network using address, port, scene, protocol, identity.
     * @param args - port — unsigned short
     */
    ConnectWithTransport(...args: [address: string, port: number, scene: Scene, protocol: number, identity: VariantMap]): boolean;
    /** Broadcast Network remote event. */
    BroadcastRemoteEvent(...args: [eventType: string, inOrder: boolean]): void;
    /** Broadcast Network remote event. */
    BroadcastRemoteEvent(...args: [eventType: string, inOrder: boolean, eventData: VariantMap]): void;
    /** Broadcast Network remote event by scene. */
    BroadcastRemoteEventByScene(...args: [scene: Scene, eventType: string, inOrder: boolean]): void;
    /** Broadcast Network remote event by scene. */
    BroadcastRemoteEventByScene(...args: [scene: Scene, eventType: string, inOrder: boolean, eventData: VariantMap]): void;
    /** Broadcast Network remote event by scene hash. */
    BroadcastRemoteEventBySceneHash(scene: Scene, eventType: ApiMath.StringHash, inOrder: boolean, eventData?: VariantMap): void;
    /** Broadcast Network remote event by node. */
    BroadcastRemoteEventByNode(...args: [node: Node, eventType: string, inOrder: boolean]): void;
    /** Broadcast Network remote event by node. */
    BroadcastRemoteEventByNode(...args: [node: Node, eventType: string, inOrder: boolean, eventData: VariantMap]): void;
    /** Broadcast Network remote event by node hash. */
    BroadcastRemoteEventByNodeHash(node: Node, eventType: ApiMath.StringHash, inOrder: boolean, eventData?: VariantMap): void;
    /** Check Network remote event. */
    CheckRemoteEvent(eventType: string): boolean;
    /** Attempt NAT punchtrough on Network using guid. */
    AttemptNATPunchtrough(...args: [guid: string]): void;
    /** Attempt NAT punchtrough on Network using guid, scene. */
    AttemptNATPunchtrough(...args: [guid: string, scene: Scene]): void;
    /** Attempt NAT punchtrough on Network using guid, scene, identity. */
    AttemptNATPunchtrough(...args: [guid: string, scene: Scene, identity: VariantMap]): void;
    /** Broadcast Network remote event by hash. */
    BroadcastRemoteEventByHash(eventType: ApiMath.StringHash, inOrder: boolean, eventData?: ApiResources.VariantMapInstance): void;
    /** Register Network remote event by hash. */
    RegisterRemoteEventByHash(eventType: ApiMath.StringHash): void;
    /** Unregister Network remote event by hash. */
    UnregisterRemoteEventByHash(eventType: ApiMath.StringHash): void;
}
/** 管理网络连接、消息发送和远程事件。 */
export type Network = NetworkInstance;
/** 管理网络连接、消息发送和远程事件。 */
export declare const network: Network;
/**
 * 在引擎控制台查看日志并执行命令。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class ConsoleInstance {
    private constructor();
    /** The Console default style. */
    get defaultStyle(): XMLFile;
    /** Set the Console default style. */
    set defaultStyle(value: XMLFile);
    /** 可见状态。 */
    get visible(): boolean;
    /** 设置可见状态。 */
    set visible(value: boolean);
    /** Whether auto visible on error is enabled for Console. */
    get autoVisibleOnError(): boolean;
    /** Enable or disable auto visible on error for Console. */
    set autoVisibleOnError(value: boolean);
    /** The Console command interpreter. */
    get commandInterpreter(): string;
    /** Set the Console command interpreter. */
    set commandInterpreter(value: string);
    /** The Console number of buffered rows. */
    get numBufferedRows(): number;
    /** Set the Console number of buffered rows. */
    set numBufferedRows(value: number);
    /** The Console number of rows. */
    get numRows(): number;
    /** Set the Console number of rows. */
    set numRows(value: number);
    /** The Console number of history rows. */
    get numHistoryRows(): number;
    /** Set the Console number of history rows. */
    set numHistoryRows(value: number);
    /** The Console history position. */
    get historyPosition(): number;
    /** Whether focus on show is enabled for Console. */
    get focusOnShow(): boolean;
    /** Enable or disable focus on show for Console. */
    set focusOnShow(value: boolean);
    /** Set Console default style. */
    SetDefaultStyle(style: XMLFile): void;
    /** 控制当前对象是否可见。 */
    SetVisible(enable: boolean): void;
    /** Toggle on Console. */
    Toggle(): void;
    /** Set Console auto visible on error. */
    SetAutoVisibleOnError(enable: boolean): void;
    /** Set Console command interpreter. */
    SetCommandInterpreter(interpreter: string): void;
    /** Set Console number of buffered rows. */
    SetNumBufferedRows(rows: number): void;
    /** Set Console number of rows. */
    SetNumRows(rows: number): void;
    /** Set Console number of history rows. */
    SetNumHistoryRows(rows: number): void;
    /** Set Console focus on show. */
    SetFocusOnShow(enable: boolean): void;
    /** Add Console auto complete. */
    AddAutoComplete(option: string): void;
    /** Remove Console auto complete. */
    RemoveAutoComplete(option: string): void;
    /** Update Console elements. */
    UpdateElements(): void;
    /** Return Console default style. */
    GetDefaultStyle(): XMLFile;
    /** 判断当前对象是否可见。 */
    IsVisible(): boolean;
    /** Check whether Console is auto visible on error. */
    IsAutoVisibleOnError(): boolean;
    /** Return Console command interpreter. */
    GetCommandInterpreter(): string;
    /** Return Console number of buffered rows. */
    GetNumBufferedRows(): number;
    /** Return Console number of rows. */
    GetNumRows(): number;
    /** Copy Console selected rows. */
    CopySelectedRows(): void;
    /** Return Console number of history rows. */
    GetNumHistoryRows(): number;
    /** Return Console history position. */
    GetHistoryPosition(): number;
    /** Return Console history row. */
    GetHistoryRow(index: number): string;
    /** Return Console focus on show. */
    GetFocusOnShow(): boolean;
    /** The Console background. */
    get background(): BorderImage;
    /** The Console line edit. */
    get lineEdit(): LineEdit;
    /** The Console close button. */
    get closeButton(): Button;
    /** Return Console background. */
    GetBackground(): BorderImage;
    /** Return Console line edit. */
    GetLineEdit(): LineEdit;
    /** Return Console close button. */
    GetCloseButton(): Button;
}
/** 在引擎控制台查看日志并执行命令。 */
export type Console = ConsoleInstance;
/** 在引擎控制台查看日志并执行命令。 */
export declare const console: Console;
/**
 * 服务端云变量全局对象
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class ServerCloudInstance {
    private constructor();
    /** 当前地图名称 */
    get mapName(): string;
    /** 货币操作 */
    get money(): ServerCloudMoney;
    /** 列表操作 */
    get list(): ServerCloudList;
    /** 道具操作 */
    get item(): ServerCloudItem;
    /** 消息操作 */
    get message(): ServerCloudMessage;
    /** 配额计数器操作 */
    get quota(): ServerCloudQuota;
    /**
     * 批量读取（链式调用）
     * 单人: serverCloud:BatchGet(uid):Key("k1"):Key("k2"):Fetch(events)
     *   ok(scores, iscores, sscores)
     * 多人: serverCloud:BatchGet():Player(uid1):Player(uid2):Key("k1"):Fetch(events)
     *   ok(results)  -- results[i] = {userId, score, iscore, sscore}
     * @param options - userId — 用户 ID（传入则为单人模式，不传则需调用 Player()）
     */
    BatchGet(...options: [userId?: number]): ServerCloudBatchGet;
    /**
     * 批量写入（链式调用）
     * 用法: serverCloud:BatchSet(uid):Set("k",v):SetInt("k",n):Save("desc", events)
     * @param userId - 用户 ID
     */
    BatchSet(userId: number): ServerCloudBatchSet;
    /**
     * 创建事务提交对象（可混合多用户、多类型操作）
     * 用法: serverCloud:BatchCommit("desc"):ScoreSet(uid,"k",v):MoneyAdd(uid,"gold",100):Commit(events)
     * @param description - 操作描述
     */
    BatchCommit(description: string): ServerCloudCommit;
    /**
     * 在帧末采集场景及附加数据，分块异步上传。返回任务标识或同步错误，最终结果由 listener 通知。
     * @param data - 随场景保存的附加数据，编码后上限为 1 MiB。
     * @param compress - 默认启用 LZ4 分块压缩。
     * @param blockSize - 内部块大小，范围为 4096 至 262144 字节。
     * @param slot - 1-32 个 ASCII 字母、数字或短横线
     */
    SaveScene(target: CloudTarget, slot: string, scene: Scene, listener: SaveListener, data?: CloudValue, compress?: boolean, blockSize?: number): ArchiveTask;
    /** 异步加载指定槽位的场景。返回任务标识或同步错误，加载成功后通过 listener 交付新场景。 */
    LoadScene(target: CloudTarget, slot: string, listener: LoadListener): ArchiveTask;
    /**
     * 单个读取
     * 回调签名: ok = function(scores, iscores, sscores)
     * @param userId - 用户 ID
     * @param key - 云变量 key
     * @param events - 回调表
     */
    Get(userId: number, key: string, events: CloudListener): void;
    /**
     * 单个写入任意类型值
     * @param userId - 用户 ID
     * @param key - 云变量 key
     * @param value - 任意类型值
     * @param events - 回调表
     */
    Set(userId: number, key: string, value: CloudValue, events?: CloudListener): void;
    /**
     * 单个写入整数值
     * @param userId - 用户 ID
     * @param key - 云变量 key
     * @param value - 整数值
     * @param events - 回调表
     */
    SetInt(userId: number, key: string, value: number, events?: CloudListener): void;
    /**
     * 单个整数增量
     * @param userId - 用户 ID
     * @param key - 云变量 key
     * @param delta - 增量
     * @param events - 回调表
     */
    Add(userId: number, key: string, delta: number, events?: CloudListener): void;
    /**
     * 单个删除
     * @param userId - 用户 ID
     * @param key - 云变量 key
     * @param events - 回调表
     */
    Delete(userId: number, key: string, events?: CloudListener): void;
    /**
     * 从指定排名开始读取排行榜，起始位置从 0 计数。按默认降序返回。
     * @param key - 排序 key
     * @param start - 起始位置（1 开始）
     * @param count - 获取数量
     * @param events - 回调表
     */
    GetRankList(key: string, start: number, count: number, events: QueryListener<ServerCloudRankItem>): void;
    /**
     * 从指定排名开始读取排行榜，起始位置从 0 计数。orderAsc 为 true 时按升序返回。
     * @param key - 排序 key
     * @param start - 起始位置（1 开始）
     * @param count - 获取数量
     * @param orderAsc - true 为升序排列，默认降序
     * @param events - 回调表
     */
    GetOrderedRankList(key: string, start: number, count: number, orderAsc: boolean, events: CloudListener): void;
    /**
     * 获取用户排名
     * @param userId - 用户 ID
     * @param key - 排序 key
     */
    GetUserRank(userId: number, key: string, events: CloudListener): void;
    /**
     * 获取排行榜总人数
     * @param key - 排序 key
     */
    GetRankTotal(key: string, events: CloudListener): void;
    /**
     * 查询是否为老玩家
     * @param userId - 用户 ID
     */
    IsOldPlayer(userId: number, events: CloudListener): void;
    /**
     * 搜索命名积分（已废弃）
     * @param key - key
     * @param nameSubstr - 名字子串
     * @param events - 回调表
     */
    NameSearch(key: string, nameSubstr: string, events?: CloudListener): void;
    /**
     * 检查名字是否存在（已废弃）
     * @param key - key
     * @param name - 名字
     * @param events - 回调表
     */
    NameExist(key: string, name: string, events?: CloudListener): void;
}
/** 服务端云变量全局对象 */
export type ServerCloud = ServerCloudInstance;
/** 服务端云变量服务，按玩家或世界目标读写数据。 */
export declare const serverCloud: ServerCloud;
/**
 * 事务提交对象
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class ServerCloudCommitInstance {
    private constructor();
    /**
     * 设置整数云变量
     * @param userId - 用户 ID
     * @param key - 云变量 key
     * @param value - 整数值
     */
    ScoreSetInt(userId: number, key: string, value: number): ServerCloudCommit;
    /**
     * 整数增量
     * @param userId - 用户 ID
     * @param key - 云变量 key
     * @param delta - 增量
     */
    ScoreAddInt(userId: number, key: string, delta: number): ServerCloudCommit;
    /**
     * 设置字符串云变量
     * @param userId - 用户 ID
     * @param key - 云变量 key
     * @param value - 字符串值
     */
    ScoreSetStr(userId: number, key: string, value: string): ServerCloudCommit;
    /**
     * 删除任意类型云变量
     * @param userId - 用户 ID
     * @param key - 云变量 key
     */
    ScoreDelete(userId: number, key: string): ServerCloudCommit;
    /**
     * 删除整数云变量
     * @param userId - 用户 ID
     * @param key - 云变量 key
     */
    ScoreDeleteInt(userId: number, key: string): ServerCloudCommit;
    /**
     * 删除字符串云变量
     * @param userId - 用户 ID
     * @param key - 云变量 key
     */
    ScoreDeleteStr(userId: number, key: string): ServerCloudCommit;
    /**
     * 增加货币
     * @param userId - 用户 ID
     * @param key - 货币 key
     * @param amount - 金额
     */
    MoneyAdd(userId: number, key: string, amount: number): ServerCloudCommit;
    /**
     * 扣除货币
     * @param userId - 用户 ID
     * @param key - 货币 key
     * @param amount - 金额（必须 > 0）
     */
    MoneyCost(userId: number, key: string, amount: number): ServerCloudCommit;
    /**
     * 修改列表项 key
     * @param listId - 列表项 ID
     * @param key - 新 key
     */
    ListModifyKey(listId: number, key: string): ServerCloudCommit;
    /**
     * 删除列表项
     * @param listId - 列表项 ID
     */
    ListDelete(listId: number): ServerCloudCommit;
    /**
     * 添加配额计数器（有限次云变量）
     * @param userId - 用户 ID
     * @param key - 云变量 key
     * @param value - 增加的值
     * @param limit - 上限
     * @param options - refreshType — 刷新类型 ("hour"/"day"/"week_monday"/etc.)；refreshCount — 刷新周期
     */
    QuotaAdd(userId: number, key: string, value: number, limit: number, ...options: [refreshType?: string, refreshCount?: number]): ServerCloudCommit;
    /**
     * 重置配额计数器
     * @param userId - 用户 ID
     * @param key - 云变量 key
     */
    QuotaReset(userId: number, key: string): ServerCloudCommit;
    /**
     * 删除命名积分（已废弃）
     * @param key - key
     * @param name - 名字
     */
    NameDelete(key: string, name: string): ServerCloudCommit;
    /**
     * 提交所有操作
     * @param events - 回调表
     */
    Commit(events?: CloudListener): void;
    /**
     * 设置任意类型云变量
     * @param userId - 用户 ID
     * @param key - 云变量 key
     * @param value - 值
     */
    ScoreSet(userId: number, key: string, value: CloudValue): ServerCloudCommit;
    /**
     * 添加列表项
     * @param userId - 用户 ID
     * @param key - 列表 key
     * @param value - 值
     * @returns listId
     */
    ListAdd(userId: number, key: string, value: CloudValue): [ServerCloudCommit, number];
    /**
     * 修改列表项
     * @param listId - 列表项 ID
     * @param value - 新值
     */
    ListModify(listId: number, value: CloudValue): ServerCloudCommit;
    /**
     * 创建命名积分（已废弃）
     * @param key - key
     * @param name - 名字
     * @param value - 值
     */
    NameNew(key: string, name: string, value: CloudValue): ServerCloudCommit;
}
/** 事务提交对象 */
export type ServerCloudCommit = ServerCloudCommitInstance;
/**
 * 批量读取构建器
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class ServerCloudBatchGetInstance {
    private constructor();
    /**
     * 添加查询玩家（多玩家模式）
     * 调用 :Player() 后进入多玩家模式，Fetch 回调变为数组格式
     * 用法: serverCloud:BatchGet():Player(uid1):Player(uid2):Key("k"):Fetch(events)
     * @param userId - 用户 ID
     */
    Player(userId: number): ServerCloudBatchGet;
    /**
     * 添加要查询的 key
     * @param key - 云变量 key
     */
    Key(key: string): ServerCloudBatchGet;
    /**
     * 执行批量读取
     * 单人模式 (BatchGet(uid)):  ok = function(scores, iscores, sscores)
     * 多人模式 (BatchGet():Player()):  ok = function(results)
     *   results[i] = { userId = number, score = {}, iscore = {}, sscore = {} }
     * @param events - 回调表
     */
    Fetch(events: QueryListener<ServerCloudBatchGetResult>): void;
}
/** 批量读取构建器 */
export type ServerCloudBatchGet = ServerCloudBatchGetInstance;
/**
 * 批量写入构建器
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class ServerCloudBatchSetInstance {
    private constructor();
    /**
     * 设置整数值
     * @param key - 云变量 key
     * @param value - 整数值
     */
    SetInt(key: string, value: number): ServerCloudBatchSet;
    /**
     * 整数增量操作
     * @param key - 云变量 key
     * @param delta - 增量
     */
    Add(key: string, delta: number): ServerCloudBatchSet;
    /**
     * 删除 key
     * @param key - 云变量 key
     */
    Delete(key: string): ServerCloudBatchSet;
    /**
     * 设置任意类型值
     * @param key - 云变量 key
     * @param value - 任意类型值
     */
    Set(key: string, value: CloudValue): ServerCloudBatchSet;
    /**
     * 提交批量写入
     * @param description - 操作描述
     * @param events - 回调表
     */
    Save(description: string, events?: CloudListener): void;
}
/** 批量写入构建器 */
export type ServerCloudBatchSet = ServerCloudBatchSetInstance;
/**
 * 客户端云变量全局对象
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class ClientCloudInstance {
    private constructor();
    /** 当前用户 ID */
    get userId(): number;
    /** 当前地图名称 */
    get mapName(): string;
    /** 批量读取（链式调用） */
    BatchGet(): ClientCloudBatchGet;
    /** 批量写入（链式调用） */
    BatchSet(): ClientCloudBatchSet;
    /**
     * 在帧末采集场景及附加数据，分块异步上传。返回任务标识或同步错误，最终结果由 listener 通知。
     * @param data - 随场景保存的附加数据，编码后上限为 1 MiB。
     * @param compress - 默认启用 LZ4 分块压缩。
     * @param blockSize - 内部块大小，范围为 4096 至 262144 字节。
     * @param slot - 1-32 个 ASCII 字母、数字或短横线
     */
    SaveScene(slot: string, scene: Scene, listener: SaveListener, data?: CloudValue, compress?: boolean, blockSize?: number): ArchiveTask;
    /** 异步加载指定槽位的场景。返回任务标识或同步错误，加载成功后通过 listener 交付新场景。 */
    LoadScene(slot: string, listener: LoadListener): ArchiveTask;
    /**
     * 单个读取
     * 回调签名: ok = function(values, iscores)
     *   - values: 通过 Set 写入的任意类型值
     *   - iscores: 通过 SetInt/Add 写入的整数值
     * @param key - 云变量 key
     */
    Get(key: string, events: CloudListener): void;
    /**
     * 将 CloudValue 写入当前玩家的云变量，随后可在查询结果的 values 中读取。
     * @param key - 云变量 key
     * @param value - 任意类型值
     * @param events - 回调表
     */
    Set(key: string, value: CloudValue, events?: CloudListener): void;
    /**
     * 单个写入整数值 (写入到 iscores 表，可参与排行榜排序)
     * @param key - 云变量 key
     * @param value - 整数值
     * @param events - 回调表
     */
    SetInt(key: string, value: number, events?: CloudListener): void;
    /**
     * 单个整数增量操作 (写入到 iscores 表)
     * @param key - 云变量 key
     * @param delta - 增量（可为负数）
     * @param events - 回调表
     */
    Add(key: string, delta: number, events?: CloudListener): void;
    /**
     * 从指定排名开始读取排行榜，起始位置从 0 计数。按默认降序返回。
     * @param key - 排序 key (必须是 iscores 中的 key)
     * @param start - 起始位置（0 开始）
     * @param count - 获取数量
     * @param args - 可选的附加字段名
     */
    GetRankList(key: string, start: number, count: number, events: QueryListener<ClientCloudRankItem>, ...args: string[]): void;
    /**
     * 从指定排名开始读取排行榜，起始位置从 0 计数。orderAsc 为 true 时按升序返回。
     * @param key - 排序 key (必须是 iscores 中的 key)
     * @param start - 起始位置（0 开始）
     * @param count - 获取数量
     * @param orderAsc - true 为升序排列，默认降序
     * @param args - 可选的附加字段名
     */
    GetOrderedRankList(key: string, start: number, count: number, orderAsc: boolean, events: CloudListener, ...args: string[]): void;
    /**
     * 获取用户排名
     * @param userId - 用户 ID
     * @param key - 排序 key (必须是 iscores 中的 key)
     */
    GetUserRank(userId: number, key: string, events: CloudListener): void;
    /**
     * 获取排行榜总人数
     * @param key - 排序 key (必须是 iscores 中的 key)
     */
    GetRankTotal(key: string, events: CloudListener): void;
}
/** 客户端云变量全局对象 */
export type ClientCloud = ClientCloudInstance;
/** 客户端云变量服务，读写当前玩家的数据和场景存档。 */
export declare const clientCloud: ClientCloud;
/**
 * 客户端云变量服务的旧入口。
 * @deprecated 请改用 clientCloud。
 */
export declare const clientScore: ClientCloud;
/**
 * 批量读取构建器
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class ClientCloudBatchGetInstance {
    private constructor();
    /**
     * 选择ClientCloudBatchGet 的指定键值。
     * @param key - 云变量 key
     */
    Key(key: string): ClientCloudBatchGet;
    /** 执行批量读取 */
    Fetch(events: CloudListener): void;
}
/** 批量读取构建器 */
export type ClientCloudBatchGet = ClientCloudBatchGetInstance;
/**
 * 批量写入构建器
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class ClientCloudBatchSetInstance {
    private constructor();
    /**
     * 设置整数值 (写入到 iscores 表，可参与排行榜排序)
     * @param key - 云变量 key
     * @param value - 整数值
     */
    SetInt(key: string, value: number): ClientCloudBatchSet;
    /**
     * 整数增量操作 (写入到 iscores 表)
     * @param key - 云变量 key
     * @param delta - 增量（可为负数）
     */
    Add(key: string, delta: number): ClientCloudBatchSet;
    /**
     * 删除ClientCloudBatchSet 的指定键值。
     * @param key - 云变量 key
     */
    Delete(key: string): ClientCloudBatchSet;
    /**
     * 设置任意类型值 (写入到 values 表)
     * @param key - 云变量 key
     * @param value - 任意类型值
     */
    Set(key: string, value: CloudValue): ClientCloudBatchSet;
    /**
     * 保存ClientCloudBatchSet 的数据。
     * @param description - 操作描述
     * @param events - 回调表
     */
    Save(description: string, events?: CloudListener): void;
}
/** 批量写入构建器 */
export type ClientCloudBatchSet = ClientCloudBatchSetInstance;
/**
 * 货币子对象
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class ServerCloudMoneyInstance {
    private constructor();
    /**
     * 增加货币
     * @param userId - 用户 ID
     * @param key - 货币 key
     * @param amount - 金额
     * @param events - 回调表
     */
    Add(userId: number, key: string, amount: number, events?: CloudListener): void;
    /**
     * 扣除货币
     * @param userId - 用户 ID
     * @param key - 货币 key
     * @param amount - 金额（必须 > 0）
     * @param events - 回调表
     */
    Cost(userId: number, key: string, amount: number, events?: CloudListener): void;
    /**
     * 查询货币余额
     * 回调签名: ok = function(moneys) 其中 moneys = {key = amount, ...}
     * @param userId - 用户 ID
     */
    Get(userId: number, listener: QueryListener<MoneyDetail>): void;
}
/** 货币子对象 */
export type ServerCloudMoney = ServerCloudMoneyInstance;
/**
 * 列表子对象
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class ServerCloudListInstance {
    private constructor();
    /**
     * 查询列表
     * 回调签名: ok = function(list) 其中 list = {{user_id, key, value, list_id, time}, ...}
     * @param userId - 用户 ID
     * @param key - 列表 key
     * @param events - 回调表
     */
    Get(userId: number, key: string, events: CloudListener): void;
    /**
     * 通过 list_id 查询列表项
     * @param listId - 列表项 ID
     * @param events - 回调表
     */
    GetById(listId: number, events: CloudListener): void;
    /**
     * 添加列表项
     * @param userId - 用户 ID
     * @param key - 列表 key
     * @param value - 值
     * @param events - 回调表
     * @returns listId 列表项 ID
     */
    Add(userId: number, key: string, value: CloudValue, events?: CloudListener): number;
    /**
     * 修改列表项
     * @param listId - 列表项 ID
     * @param value - 新值
     * @param events - 回调表
     */
    Modify(listId: number, value: CloudValue, events?: CloudListener): void;
    /**
     * 修改列表项 key
     * @param listId - 列表项 ID
     * @param key - 新 key
     * @param events - 回调表
     */
    ModifyKey(listId: number, key: string, events?: CloudListener): void;
    /**
     * 删除列表项
     * @param listId - 列表项 ID
     * @param events - 回调表
     */
    Delete(listId: number, events?: CloudListener): void;
}
/** 列表子对象 */
export type ServerCloudList = ServerCloudListInstance;
/**
 * 道具子对象
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class ServerCloudItemInstance {
    private constructor();
    /**
     * 查询道具
     * @param userId - 用户 ID
     * @param key - 道具 key 过滤
     * @param events - 回调表
     */
    Get(userId: number, key: Option<string>, events: CloudListener): void;
    /**
     * 添加道具
     * @param userId - 用户 ID
     * @param key - 道具 key
     * @param name - 道具名称
     * @param count - 数量
     * @param value - 道具数据
     * @param expireType - 过期类型
     * @param expireTime - 过期时间
     * @param events - 回调表
     * @returns itemId 道具 ID
     */
    Add(userId: number, key: string, name: string, count: number, value: CloudValue, expireType?: number, expireTime?: string, events?: CloudListener): number;
    /**
     * 使用道具
     * @param userId - 用户 ID
     * @param itemId - 道具 ID
     * @param count - 使用数量（默认 1）
     * @param events - 回调表
     */
    Use(userId: number, itemId: number, count?: number, events?: CloudListener): void;
}
/** 道具子对象 */
export type ServerCloudItem = ServerCloudItemInstance;
/**
 * 配额计数器子对象（有限次云变量）
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class ServerCloudQuotaInstance {
    private constructor();
    /**
     * 查询配额计数器
     * @param userId - 用户 ID
     * @param key - 云变量 key
     */
    Get(userId: number, key: string, events: CloudListener): void;
    /**
     * 增加配额计数
     * @param userId - 用户 ID
     * @param key - 云变量 key
     * @param value - 增加的值
     * @param limit - 上限
     * @param refreshType - 刷新类型 ("hour"/"day"/"week_monday"/etc.)
     * @param refreshCount - 刷新周期
     * @param events - 回调表
     */
    Add(userId: number, key: string, value: number, limit: number, refreshType?: string, refreshCount?: number, events?: CloudListener): void;
    /**
     * 重置配额计数器
     * @param userId - 用户 ID
     * @param key - 云变量 key
     * @param events - 回调表
     */
    Reset(userId: number, key: string, events?: CloudListener): void;
}
/** 配额计数器子对象（有限次云变量） */
export type ServerCloudQuota = ServerCloudQuotaInstance;
/**
 * 消息子对象
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class ServerCloudMessageInstance {
    private constructor();
    /**
     * 发送消息
     * @param userId - 发送者 ID
     * @param key - 消息类型 key
     * @param targetUserId - 接收者 ID
     * @param value - 消息内容
     */
    Send(userId: number, key: string, targetUserId: number, value: CloudValue, events?: CloudListener): void;
    /**
     * 查询消息
     * @param userId - 用户 ID
     * @param key - 消息类型 key
     * @param read - 是否只查已读
     */
    Get(userId: number, key: string, read: boolean, events: QueryListener<ServerCloudMessageItem>): void;
    /**
     * 标记消息已读
     * @param messageId - 消息 ID
     * @param events - 回调表
     */
    MarkRead(messageId: number, events?: CloudListener): void;
    /**
     * 删除消息
     * @param messageId - 消息 ID
     * @param events - 回调表
     */
    Delete(messageId: number, events?: CloudListener): void;
}
/** 消息子对象 */
export type ServerCloudMessage = ServerCloudMessageInstance;
/** Return console. */
export declare function GetConsole(): Console;
/** Return engine. */
export declare function GetEngine(): Engine;
/** Return graphics. */
export declare function GetGraphics(): Graphics;
/** Return input. */
export declare function GetInput(): Input;
/** Return localization. */
export declare function GetLocalization(): Localization;
/** Return log. */
export declare function GetLog(): Log;
/** Return network. */
export declare function GetNetwork(): Network;
/** Return time. */
export declare function GetTime(): Time;
/** 查询帧号、帧间隔和引擎运行时间。 */
export declare const Time: typeof TimeInstance;
/**
 * Connection，继承自 Object。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class ConnectionInstance {
    private constructor();
    /** The Connection identity. */
    get identity(): VariantMap;
    /** Set the Connection identity. */
    set identity(value: VariantMap);
    /** 所属场景。 */
    get scene(): Scene;
    /** 设置所属场景。 */
    set scene(value: Scene);
    /** The Connection controls. */
    get controls(): Controls;
    /** Set the Connection controls. */
    set controls(value: Controls);
    /** unsigned char */
    get timeStamp(): number;
    /** 当前位置。 */
    get position(): Vector3;
    /** 设置当前位置。 */
    set position(value: Vector3);
    /** 相对父级的旋转。 */
    get rotation(): Quaternion;
    /** 设置相对父级的旋转。 */
    set rotation(value: Quaternion);
    /** Whether client is enabled for Connection. */
    get client(): boolean;
    /** 是否已连接。 */
    get connected(): boolean;
    /** 是否正在等待连接。 */
    get connectPending(): boolean;
    /** Enable or disable connect pending for Connection. */
    set connectPending(value: boolean);
    /** 是否已加载场景。 */
    get sceneLoaded(): boolean;
    /** Whether log statistics is enabled for Connection. */
    get logStatistics(): boolean;
    /** Enable or disable log statistics for Connection. */
    set logStatistics(value: boolean);
    /** The Connection address. */
    get address(): string;
    /** unsigned short */
    get port(): number;
    /** The Connection round trip time. */
    get roundTripTime(): number;
    /** The Connection last heard time. */
    get lastHeardTime(): number;
    /** The Connection bytes in per sec. */
    get bytesInPerSec(): number;
    /** The Connection bytes out per sec. */
    get bytesOutPerSec(): number;
    /** The Connection packets in per sec. */
    get packetsInPerSec(): number;
    /** The Connection packets out per sec. */
    get packetsOutPerSec(): number;
    /** The Connection number of downloads. */
    get numDownloads(): number;
    /** The Connection download name. */
    get downloadName(): string;
    /** The Connection download progress. */
    get downloadProgress(): number;
    /** The Connection pulse button mask. */
    get pulseButtonMask(): number;
    /** Set the Connection pulse button mask. */
    set pulseButtonMask(value: number);
    /** Send Connection message. */
    SendMessage(msgID: number, reliable: boolean, inOrder: boolean, msg: VectorBuffer): void;
    /** Set Connection scene. */
    SetScene(newScene: Scene): void;
    /** Return Connection scene sync mode. */
    GetSceneSyncMode(): number;
    /** Set Connection identity. */
    SetIdentity(identity: VariantMap): void;
    /** Set Connection controls. */
    SetControls(newControls: Controls): void;
    /** 设置当前对象的位置。 */
    SetPosition(position: Vector3): void;
    /** 设置当前对象的旋转。 */
    SetRotation(rotation: Quaternion): void;
    /** Set Connection connect pending. */
    SetConnectPending(connectPending: boolean): void;
    /** Set Connection log statistics. */
    SetLogStatistics(enable: boolean): void;
    /** 断开当前网络连接。 */
    Disconnect(...options: [waitMSec?: number]): void;
    /** Send Connection package to client. */
    SendPackageToClient(packageValue: PackageFile): void;
    /** Set Connection pulse button mask. */
    SetPulseButtonMask(mask: number): void;
    /** Return Connection pulse button mask. */
    GetPulseButtonMask(): number;
    /** Return Connection identity. */
    GetIdentity(): VariantMap;
    /** 返回当前对象所属的场景。 */
    GetScene(): Scene;
    /** Return Connection controls. */
    GetControls(): Controls;
    /** Return Connection time stamp. */
    GetTimeStamp(): number;
    /** 返回当前对象的位置。 */
    GetPosition(): Vector3;
    /** 返回当前对象的旋转。 */
    GetRotation(): Quaternion;
    /** Check whether Connection is client. */
    IsClient(): boolean;
    /** 判断是否已连接。 */
    IsConnected(): boolean;
    /** 判断是否正在等待连接。 */
    IsConnectPending(): boolean;
    /** 判断是否已加载场景。 */
    IsSceneLoaded(): boolean;
    /** Return Connection log statistics. */
    GetLogStatistics(): boolean;
    /** Return Connection address. */
    GetAddress(): string;
    /** Return Connection port. */
    GetPort(): number;
    /** Return Connection round trip time. */
    GetRoundTripTime(): number;
    /** Return Connection last heard time. */
    GetLastHeardTime(): number;
    /** Return Connection bytes in per sec. */
    GetBytesInPerSec(): number;
    /** Return Connection bytes out per sec. */
    GetBytesOutPerSec(): number;
    /** Return Connection packets in per sec. */
    GetPacketsInPerSec(): number;
    /** Return Connection packets out per sec. */
    GetPacketsOutPerSec(): number;
    /** 返回当前值的字符串表示。 */
    ToString(): string;
    /** Return Connection number of downloads. */
    GetNumDownloads(): number;
    /** Return Connection download name. */
    GetDownloadName(): string;
    /** Return Connection download progress. */
    GetDownloadProgress(): number;
    /** Send Connection remote event. */
    SendRemoteEvent(...args: [eventType: string, inOrder: boolean]): void;
    /** Send Connection remote event. */
    SendRemoteEvent(...args: [eventType: string, inOrder: boolean, eventData: VariantMap]): void;
    /** Send Connection remote event by node. */
    SendRemoteEventByNode(...args: [node: Node, eventType: string, inOrder: boolean]): void;
    /** Send Connection remote event by node. */
    SendRemoteEventByNode(...args: [node: Node, eventType: string, inOrder: boolean, eventData: VariantMap]): void;
    /** Send Connection remote event by node hash. */
    SendRemoteEventByNodeHash(node: Node, eventType: ApiMath.StringHash, inOrder: boolean, eventData?: VariantMap): void;
    /** Set Connection scene by mode. */
    SetSceneByMode(newScene: Scene, mode: number): void;
    /** Send Connection remote event by hash. */
    SendRemoteEventByHash(eventType: ApiMath.StringHash, inOrder: boolean, eventData?: ApiResources.VariantMapInstance): void;
}
/** 以 ConnectionInstance 访问 Connection 的属性和实例方法。 */
export type Connection = ConnectionInstance;
/**
 * Controls service interface.
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class ControlsInstance {
    private constructor();
    /** The Controls buttons. */
    get buttons(): number;
    /** The Controls yaw. */
    get yaw(): number;
    /** The Controls pitch. */
    get pitch(): number;
    /** The Controls extra data. */
    get extraData(): VariantMap;
    /** Reset on Controls. */
    Reset(): void;
    /** 设置Controls 的数据。 */
    Set(buttons: number, ...options: [down?: boolean]): void;
    /** Check whether Controls is down. */
    IsDown(button: number): boolean;
    /** 判断是否处于按下状态。 */
    IsPressed(button: number, previousControls: Controls): boolean;
    /** 创建使用默认参数的 Controls。 */
    static new(): Controls;
}
/** 以 ControlsInstance 访问 Controls 的属性和实例方法。 */
export type Controls = ControlsInstance;
/** 创建使用默认参数的 Controls。 */
export declare function Controls(): Controls;
/**
 * 创建和释放数据库连接。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class DatabaseInstance {
    private constructor();
    /** Whether pooling is enabled for Database. */
    get pooling(): boolean;
    /** The Database pool size. */
    get poolSize(): number;
    /** Set the Database pool size. */
    set poolSize(value: number);
    /** 使用指定的连接参数连接到远端。 */
    Connect(connectionString: string): DbConnection;
    /** 断开当前网络连接。 */
    Disconnect(connection: DbConnection): void;
    /** Check whether Database is pooling. */
    IsPooling(): boolean;
    /** Return Database pool size. */
    GetPoolSize(): number;
    /** Set Database pool size. */
    SetPoolSize(poolSize: number): void;
}
/** 创建和释放数据库连接。 */
export type Database = DatabaseInstance;
/** 创建和释放数据库连接。 */
export declare const database: Database;
/**
 * Db connection，继承自 Object。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class DbConnectionInstance {
    private constructor();
    /** The DbConnection connection string. */
    get connectionString(): string;
    /** 是否已连接。 */
    get connected(): boolean;
    /** Finalize on DbConnection. */
    Finalize(): void;
    /** 执行指定命令并返回结果。 */
    Execute(sql: string, ...options: [useCursorEvent?: boolean]): DbResult;
    /** Return DbConnection connection string. */
    GetConnectionString(): string;
    /** 判断是否已连接。 */
    IsConnected(): boolean;
}
/** 以 DbConnectionInstance 访问 DbConnection 的属性和实例方法。 */
export type DbConnection = DbConnectionInstance;
/**
 * Db result service interface.
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class DbResultInstance {
    private constructor();
    /** The DbResult number of columns. */
    get numColumns(): number;
    /** The DbResult number of rows. */
    get numRows(): number;
    /** The DbResult number of affected rows. */
    get numAffectedRows(): number;
    /** Return DbResult number of columns. */
    GetNumColumns(): number;
    /** Return DbResult number of rows. */
    GetNumRows(): number;
    /** Return DbResult number of affected rows. */
    GetNumAffectedRows(): number;
}
/** 以 DbResultInstance 访问 DbResult 的属性和实例方法。 */
export type DbResult = DbResultInstance;
/**
 * 控制帧率、内存和性能分析信息的屏幕显示。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class DebugHudInstance {
    private constructor();
    /** The DebugHud default style. */
    get defaultStyle(): XMLFile;
    /** Set the DebugHud default style. */
    set defaultStyle(value: XMLFile);
    /** The DebugHud stats text. */
    get statsText(): Text;
    /** The DebugHud mode text. */
    get modeText(): Text;
    /** The DebugHud profiler text. */
    get profilerText(): Text;
    /** The DebugHud mode. */
    get mode(): number;
    /** Set the DebugHud mode. */
    set mode(value: number);
    /** The DebugHud profiler maximum depth. */
    get profilerMaxDepth(): number;
    /** Set the DebugHud profiler maximum depth. */
    set profilerMaxDepth(value: number);
    /** The DebugHud profiler interval. */
    get profilerInterval(): number;
    /** Set the DebugHud profiler interval. */
    set profilerInterval(value: number);
    /** Whether use renderer stats is enabled for DebugHud. */
    get useRendererStats(): boolean;
    /** Enable or disable use renderer stats for DebugHud. */
    set useRendererStats(value: boolean);
    /** Update on DebugHud. */
    Update(): void;
    /** Set DebugHud default style. */
    SetDefaultStyle(style: XMLFile): void;
    /** Set DebugHud mode. */
    SetMode(mode: number): void;
    /** Set DebugHud profiler maximum depth. */
    SetProfilerMaxDepth(depth: number): void;
    /** Set DebugHud profiler interval. */
    SetProfilerInterval(interval: number): void;
    /** Set DebugHud use renderer stats. */
    SetUseRendererStats(enable: boolean): void;
    /** Toggle on DebugHud using mode. */
    Toggle(mode: number): void;
    /** Toggle DebugHud all. */
    ToggleAll(): void;
    /** Return DebugHud default style. */
    GetDefaultStyle(): XMLFile;
    /** Return DebugHud stats text. */
    GetStatsText(): Text;
    /** Return DebugHud mode text. */
    GetModeText(): Text;
    /** Return DebugHud profiler text. */
    GetProfilerText(): Text;
    /** Return DebugHud mode. */
    GetMode(): number;
    /** Return DebugHud profiler maximum depth. */
    GetProfilerMaxDepth(): number;
    /** Return DebugHud profiler interval. */
    GetProfilerInterval(): number;
    /** Return DebugHud use renderer stats. */
    GetUseRendererStats(): boolean;
    /** Set DebugHud app stats. */
    SetAppStats(label: string, stats: string): void;
    /** Set DebugHud variant stats. */
    SetVariantStats(label: string, stats: ApiResources.Variant): void;
    /** Reset DebugHud app stats. */
    ResetAppStats(label: string): boolean;
    /** Clear DebugHud app stats. */
    ClearAppStats(): void;
}
/** 控制帧率、内存和性能分析信息的屏幕显示。 */
export type DebugHud = DebugHudInstance;
/** 控制帧率、内存和性能分析信息的屏幕显示。 */
export declare const debugHud: DebugHud;
/**
 * Download manager，继承自 Object。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class DownloadManagerInstance {
    private constructor();
    /** The DownloadManager concurrency. */
    get concurrency(): number;
    /** Set the DownloadManager concurrency. */
    set concurrency(value: number);
    /** The DownloadManager maximum retry. */
    get maxRetry(): number;
    /** Set the DownloadManager maximum retry. */
    set maxRetry(value: number);
    /** The DownloadManager timeout. */
    get timeout(): number;
    /** Set the DownloadManager timeout. */
    set timeout(value: number);
    /** The DownloadManager default directory. */
    get defaultDirectory(): string;
    /** Whether compression is enabled for DownloadManager. */
    get compressionEnabled(): boolean;
    /** Enable or disable compression for DownloadManager. */
    set compressionEnabled(value: boolean);
    /** The DownloadManager active count. */
    get activeCount(): number;
    /** The DownloadManager pending count. */
    get pendingCount(): number;
    /** Set maximum concurrent downloads (default: 5) */
    SetConcurrency(count: number): void;
    /** Get maximum concurrent downloads */
    GetConcurrency(): number;
    /** Set maximum retry count for failed downloads (default: 3) */
    SetMaxRetry(count: number): void;
    /** Get maximum retry count */
    GetMaxRetry(): number;
    /** Set download timeout in milliseconds (default: 30000) */
    SetTimeout(ms: number): void;
    /** Get download timeout in milliseconds */
    GetTimeout(): number;
    /** Get default download directory */
    GetDefaultDirectory(): string;
    /**
     * Enable/disable HTTP compression (gzip/deflate)
     * When enabled, server compresses response data, reducing transfer by 60-90%
     * Default: enabled. Streaming mode does inflate-on-the-fly.
     */
    SetCompressionEnabled(enabled: boolean): void;
    /** Check if HTTP compression is enabled */
    GetCompressionEnabled(): boolean;
    /**
     * Set streaming download size threshold in bytes (default: 10MB)
     * Resources larger than this are streamed to disk instead of buffered in memory
     */
    SetStreamThreshold(bytes: number): void;
    /** Get streaming download size threshold */
    GetStreamThreshold(): number;
    /**
     * Check if any resolver can handle the resource path
     * @param resourcePath - Resource path (uuid://{uuid} or virtualPath)
     * @returns true if resolvable
     */
    CanResolve(resourcePath: string): boolean;
    /**
     * Download a single resource (via resolver)
     * @param resourcePath - Resource path (uuid://{uuid} or virtualPath)
     */
    DownloadResource(resourcePath: string): void;
    /**
     * Cancel a resource download task (via resolver)
     * @param resourcePath - Resource path (uuid://{uuid} or virtualPath)
     * @returns true if cancelled
     */
    CancelResourceTask(resourcePath: string): boolean;
    /** Cancel a download group by groupId */
    CancelGroup(groupId: number): void;
    /** Cancel all downloads */
    CancelAll(): void;
    /**
     * Get resource download state (via resolver)
     * @param resourcePath - Resource path (uuid://{uuid} or virtualPath)
     * @returns download state
     */
    GetResourceTaskState(resourcePath: string): number;
    /** Get number of active downloads */
    GetActiveCount(): number;
    /** Get number of pending downloads */
    GetPendingCount(): number;
    /**
     * Set global download observer callback: function(activeCount, completedTaskBytes)
     * Fires when activeCount changes (task start or complete)
     */
    SetDownloadObserver(): void;
    /** Clear global download observer */
    ClearDownloadObserver(): void;
    /**
     * Download multiple resources (via resolver)
     * @param resourcePaths - Resource path list
     * @returns groupId
     */
    DownloadResources(resourcePaths: ReadonlyArray<string>): number;
}
/** 以 DownloadManagerInstance 访问 DownloadManager 的属性和实例方法。 */
export type DownloadManager = DownloadManagerInstance;
/**
 * Download task，继承自 RefCounted。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class DownloadTaskInstance {
    private constructor();
    /** Current download state */
    get state(): number;
    /** Error message (when failed) */
    get errorMessage(): string;
    /** Progress info for UI display */
    get downloadedBytes(): number;
    /** 归档总字节数。 */
    get totalBytes(): number;
    /** Check if download succeeded */
    IsSuccess(): boolean;
    /** Check if download failed */
    IsFailed(): boolean;
}
/** 以 DownloadTaskInstance 访问 DownloadTask 的属性和实例方法。 */
export type DownloadTask = DownloadTaskInstance;
/**
 * File selector，继承自 Object。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class FileSelectorInstance {
    private constructor();
    /** The FileSelector default style. */
    get defaultStyle(): XMLFile;
    /** Set the FileSelector default style. */
    set defaultStyle(value: XMLFile);
    /** The FileSelector title text. */
    get titleText(): Text;
    /** The FileSelector title. */
    get title(): string;
    /** Set the FileSelector title. */
    set title(value: string);
    /** The FileSelector path. */
    get path(): string;
    /** Set the FileSelector path. */
    set path(value: string);
    /** 文件名。 */
    get fileName(): string;
    /** 设置文件名。 */
    set fileName(value: string);
    /** The FileSelector filter. */
    get filter(): string;
    /** The FileSelector filter index. */
    get filterIndex(): number;
    /** Whether directory mode is enabled for FileSelector. */
    get directoryMode(): boolean;
    /** Enable or disable directory mode for FileSelector. */
    set directoryMode(value: boolean);
    /** Set FileSelector default style. */
    SetDefaultStyle(style: XMLFile): void;
    /** Set FileSelector title. */
    SetTitle(text: string): void;
    /** Set FileSelector button texts. */
    SetButtonTexts(okText: string, cancelText: string): void;
    /** Set FileSelector path. */
    SetPath(path: string): void;
    /** Set FileSelector file name. */
    SetFileName(fileName: string): void;
    /** Set FileSelector filters. */
    SetFilters(filters: ReadonlyArray<string>, defaultIndex: number): void;
    /** Set FileSelector directory mode. */
    SetDirectoryMode(enable: boolean): void;
    /** Update FileSelector elements. */
    UpdateElements(): void;
    /** Return FileSelector default style. */
    GetDefaultStyle(): XMLFile;
    /** Return FileSelector title text. */
    GetTitleText(): Text;
    /** Return FileSelector title. */
    GetTitle(): string;
    /** 提取文件路径中的目录部分。 */
    GetPath(): string;
    /** 从路径中提取不含扩展名的文件名。 */
    GetFileName(): string;
    /** Return FileSelector filter. */
    GetFilter(): string;
    /** Return FileSelector filter index. */
    GetFilterIndex(): number;
    /** Return FileSelector directory mode. */
    GetDirectoryMode(): boolean;
    /** 创建使用默认参数的 FileSelector。 */
    static new(): FileSelector;
    /** The FileSelector window. */
    get window(): Window;
    /** The FileSelector file list. */
    get fileList(): ListView;
    /** The FileSelector path edit. */
    get pathEdit(): LineEdit;
    /** The FileSelector file name edit. */
    get fileNameEdit(): LineEdit;
    /** The FileSelector filter list. */
    get filterList(): DropDownList;
    /** The FileSelector ok button. */
    get okButton(): Button;
    /** The FileSelector cancel button. */
    get cancelButton(): Button;
    /** The FileSelector close button. */
    get closeButton(): Button;
    /** Return FileSelector window. */
    GetWindow(): Window;
    /** Return FileSelector file list. */
    GetFileList(): ListView;
    /** Return FileSelector path edit. */
    GetPathEdit(): LineEdit;
    /** Return FileSelector file name edit. */
    GetFileNameEdit(): LineEdit;
    /** Return FileSelector filter list. */
    GetFilterList(): DropDownList;
    /** Return FileSelector OK button. */
    GetOKButton(): Button;
    /** Return FileSelector cancel button. */
    GetCancelButton(): Button;
    /** Return FileSelector close button. */
    GetCloseButton(): Button;
}
/** 以 FileSelectorInstance 访问 FileSelector 的属性和实例方法。 */
export type FileSelector = FileSelectorInstance;
/** 创建使用默认参数的 FileSelector。 */
export declare function FileSelector(): FileSelector;
/**
 * 与指定服务端交换 HTTP 请求和响应。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class HttpClientInstance {
    private constructor();
    /** Set HttpClient url. */
    SetUrl(url: string): HttpClient;
    /** Set HttpClient method. */
    SetMethod(method: number): HttpClient;
    /** Add HttpClient query. */
    AddQuery(key: string, value: string): HttpClient;
    /** Add HttpClient header. */
    AddHeader(key: string, value: string): HttpClient;
    /** Set HttpClient body. */
    SetBody(data: string): HttpClient;
    /** Set HttpClient content type. */
    SetContentType(contentType: string): HttpClient;
    /** Set HttpClient timeout. */
    SetTimeout(msecs: number): HttpClient;
    /** Send on HttpClient. */
    Send(): void;
    /** Cancel on HttpClient. */
    Cancel(): void;
    /** On success on HttpClient using callback. */
    OnSuccess(callback: (this: void, client: HttpClientInstance, response: HttpResponseInstance) => void): HttpClientInstance;
    /** On error on HttpClient using callback. */
    OnError(callback: (this: void, client: HttpClientInstance, statusCode: number, message: string) => void): HttpClientInstance;
    /** On progress on HttpClient using callback. */
    OnProgress(callback: (this: void, client: HttpClientInstance, downloaded: number, total: number) => void): HttpClientInstance;
}
/** 与指定服务端交换 HTTP 请求和响应。 */
export type HttpClient = HttpClientInstance;
/**
 * 发起 HTTP 请求并管理下载任务。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class HttpManagerInstance {
    private constructor();
    /** The HttpManager active request count. */
    get activeRequestCount(): number;
    /** Create on HttpManager. */
    Create(): HttpClient;
    /** 取消所有进行中的请求 */
    CancelAllRequests(): void;
    /** 获取当前活动的请求数量 */
    GetActiveRequestCount(): number;
}
/** 发起 HTTP 请求并管理下载任务。 */
export type HttpManager = HttpManagerInstance;
/** 发起 HTTP 请求并管理下载任务。 */
export declare const http: HttpManager;
/**
 * Http request，继承自 RefCounted。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class HttpRequestInstance {
    private constructor();
    /** The HttpRequest URL. */
    get URL(): string;
    /** The HttpRequest verb. */
    get verb(): string;
    /** 失败时的错误信息。 */
    get error(): string;
    /** The HttpRequest state. */
    get state(): number;
    /** The HttpRequest available size. */
    get availableSize(): number;
    /** 是否已打开。 */
    get open(): boolean;
    /** Return HttpRequest URL. */
    GetURL(): string;
    /** Return HttpRequest verb. */
    GetVerb(): string;
    /** Return HttpRequest error. */
    GetError(): string;
    /** Return HttpRequest state. */
    GetState(): number;
    /** Return HttpRequest available size. */
    GetAvailableSize(): number;
    /** 判断文件或连接是否已经打开。 */
    IsOpen(): boolean;
    /** 从当前位置读取指定字节数的数据。 */
    Read(size: number): VectorBuffer;
    /** Check whether HttpRequest is eof. */
    IsEof(): boolean;
    /** Read int from HttpRequest. */
    ReadInt(): number;
    /** Read short from HttpRequest. */
    ReadShort(): number;
    /** Read byte from HttpRequest. */
    ReadByte(): number;
    /** Read U int from HttpRequest. */
    ReadUInt(): number;
    /** Read U short from HttpRequest. */
    ReadUShort(): number;
    /** Read U byte from HttpRequest. */
    ReadUByte(): number;
    /** Read bool from HttpRequest. */
    ReadBool(): boolean;
    /** Read float from HttpRequest. */
    ReadFloat(): number;
    /** Read double from HttpRequest. */
    ReadDouble(): number;
    /** Read integer rect from HttpRequest. */
    ReadIntRect(): IntRect;
    /** Read integer vector2 from HttpRequest. */
    ReadIntVector2(): IntVector2;
    /** Read integer vector3 from HttpRequest. */
    ReadIntVector3(): IntVector3;
    /** Read rect from HttpRequest. */
    ReadRect(): Rect;
    /** Read vector2 from HttpRequest. */
    ReadVector2(): Vector2;
    /** Read vector3 from HttpRequest. */
    ReadVector3(): Vector3;
    /** Read packed vector3 from HttpRequest. */
    ReadPackedVector3(maxAbsCoord: number): Vector3;
    /** Read vector4 from HttpRequest. */
    ReadVector4(): Vector4;
    /** Read quaternion from HttpRequest. */
    ReadQuaternion(): Quaternion;
    /** Read packed quaternion from HttpRequest. */
    ReadPackedQuaternion(): Quaternion;
    /** Read matrix3 from HttpRequest. */
    ReadMatrix3(): Matrix3;
    /** Read matrix3x4 from HttpRequest. */
    ReadMatrix3x4(): Matrix3x4;
    /** Read matrix4 from HttpRequest. */
    ReadMatrix4(): Matrix4;
    /** Read color from HttpRequest. */
    ReadColor(): Color;
    /** Read bounding box from HttpRequest. */
    ReadBoundingBox(): BoundingBox;
    /** Read string from HttpRequest. */
    ReadString(): string;
    /** Read file ID from HttpRequest. */
    ReadFileID(): string;
    /** Read buffer from HttpRequest. */
    ReadBuffer(): VectorBuffer;
    /** Read resource ref from HttpRequest. */
    ReadResourceRef(): ResourceRef;
    /** Read resource ref list from HttpRequest. */
    ReadResourceRefList(): ResourceRefList;
    /** Read variant from HttpRequest. */
    ReadVariant(): Variant;
    /** Read variant map from HttpRequest. */
    ReadVariantMap(): VariantMap;
    /** Read VLE from HttpRequest. */
    ReadVLE(): number;
    /** Read net ID from HttpRequest. */
    ReadNetID(): number;
    /** Read line from HttpRequest. */
    ReadLine(): string;
    /** Read string hash from HttpRequest. */
    ReadStringHash(): StringHash;
    /** Read variant by type from HttpRequest. */
    ReadVariantByType(typeValue: number): Variant;
    /** Read variant vector from HttpRequest. */
    ReadVariantVector(): ReadonlyArray<ApiResources.VariantInstance>;
}
/** 以 HttpRequestInstance 访问 HttpRequest 的属性和实例方法。 */
export type HttpRequest = HttpRequestInstance;
/**
 * HTTP 请求的状态、响应头和正文。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class HttpResponseInstance {
    private constructor();
    /** 状态码 (等同于 GetStatusCode()) */
    get statusCode(): number;
    /** 状态文本 (等同于 GetStatusText()) */
    get statusText(): string;
    /** 是否成功 (等同于 IsSuccess()) */
    get success(): boolean;
    /** 响应数据字符串 (等同于 GetDataAsString()) */
    get dataAsString(): string;
    /** 已下载字节数 (等同于 GetDownloadedBytes()) */
    get downloadedBytes(): number;
    /** 总字节数 (等同于 GetTotalBytes()) */
    get totalBytes(): number;
    /** 进度 0.0-1.0 (等同于 GetProgress()) */
    get progress(): number;
    /** 获取状态码 */
    GetStatusCode(): number;
    /** 获取状态文本 */
    GetStatusText(): string;
    /** 判断请求是否成功（2xx） */
    IsSuccess(): boolean;
    /** 获取响应数据（字符串形式） */
    GetDataAsString(): string;
    /** 获取指定响应头 */
    GetHeader(name: string): string;
    /** 获取已下载字节数 */
    GetDownloadedBytes(): number;
    /** 获取总字节数 */
    GetTotalBytes(): number;
    /** 获取进度（0.0 - 1.0） */
    GetProgress(): number;
}
/** HTTP 请求的状态、响应头和正文。 */
export type HttpResponse = HttpResponseInstance;
/**
 * Named pipe，继承自 Object。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class NamedPipeInstance {
    private constructor();
    /** 对象名称。 */
    get name(): string;
    /** 是否已到达数据末尾。 */
    get eof(): boolean;
    /** 是否已打开。 */
    get open(): boolean;
    /** 按指定模式打开文件或数据源。 */
    Open(pipeName: string, isServer: boolean): boolean;
    /** 关闭当前打开的资源。 */
    Close(): void;
    /** 判断文件或连接是否已经打开。 */
    IsOpen(): boolean;
    /** 从当前位置读取指定字节数的数据。 */
    Read(size: number): VectorBuffer;
    /** 返回当前对象的名称。 */
    GetName(): string;
    /** Check whether NamedPipe is eof. */
    IsEof(): boolean;
    /** Read int from NamedPipe. */
    ReadInt(): number;
    /** Read short from NamedPipe. */
    ReadShort(): number;
    /** Read byte from NamedPipe. */
    ReadByte(): number;
    /** Read U int from NamedPipe. */
    ReadUInt(): number;
    /** Read U short from NamedPipe. */
    ReadUShort(): number;
    /** Read U byte from NamedPipe. */
    ReadUByte(): number;
    /** Read bool from NamedPipe. */
    ReadBool(): boolean;
    /** Read float from NamedPipe. */
    ReadFloat(): number;
    /** Read double from NamedPipe. */
    ReadDouble(): number;
    /** Read integer rect from NamedPipe. */
    ReadIntRect(): IntRect;
    /** Read integer vector2 from NamedPipe. */
    ReadIntVector2(): IntVector2;
    /** Read integer vector3 from NamedPipe. */
    ReadIntVector3(): IntVector3;
    /** Read rect from NamedPipe. */
    ReadRect(): Rect;
    /** Read vector2 from NamedPipe. */
    ReadVector2(): Vector2;
    /** Read vector3 from NamedPipe. */
    ReadVector3(): Vector3;
    /** Read packed vector3 from NamedPipe. */
    ReadPackedVector3(maxAbsCoord: number): Vector3;
    /** Read vector4 from NamedPipe. */
    ReadVector4(): Vector4;
    /** Read quaternion from NamedPipe. */
    ReadQuaternion(): Quaternion;
    /** Read packed quaternion from NamedPipe. */
    ReadPackedQuaternion(): Quaternion;
    /** Read matrix3 from NamedPipe. */
    ReadMatrix3(): Matrix3;
    /** Read matrix3x4 from NamedPipe. */
    ReadMatrix3x4(): Matrix3x4;
    /** Read matrix4 from NamedPipe. */
    ReadMatrix4(): Matrix4;
    /** Read color from NamedPipe. */
    ReadColor(): Color;
    /** Read bounding box from NamedPipe. */
    ReadBoundingBox(): BoundingBox;
    /** Read string from NamedPipe. */
    ReadString(): string;
    /** Read file ID from NamedPipe. */
    ReadFileID(): string;
    /** Read buffer from NamedPipe. */
    ReadBuffer(): VectorBuffer;
    /** Read resource ref from NamedPipe. */
    ReadResourceRef(): ResourceRef;
    /** Read resource ref list from NamedPipe. */
    ReadResourceRefList(): ResourceRefList;
    /** Read variant from NamedPipe. */
    ReadVariant(): Variant;
    /** Read variant map from NamedPipe. */
    ReadVariantMap(): VariantMap;
    /** Read VLE from NamedPipe. */
    ReadVLE(): number;
    /** Read net ID from NamedPipe. */
    ReadNetID(): number;
    /** Read line from NamedPipe. */
    ReadLine(): string;
    /** 将给定缓冲区的内容写入输出流。 */
    Write(buffer: VectorBuffer): number;
    /** Write int to NamedPipe. */
    WriteInt(value: number): boolean;
    /** Write short to NamedPipe. */
    WriteShort(value: number): boolean;
    /** Write byte to NamedPipe. */
    WriteByte(value: number): boolean;
    /** Write U int to NamedPipe. */
    WriteUInt(value: number): boolean;
    /**
     * Write U short to NamedPipe.
     * @param value - unsigned short
     */
    WriteUShort(value: number): boolean;
    /**
     * Write U byte to NamedPipe.
     * @param value - unsigned char
     */
    WriteUByte(value: number): boolean;
    /** Write bool to NamedPipe. */
    WriteBool(value: boolean): boolean;
    /** Write float to NamedPipe. */
    WriteFloat(value: number): boolean;
    /** Write double to NamedPipe. */
    WriteDouble(value: number): boolean;
    /** Write integer rect to NamedPipe. */
    WriteIntRect(value: IntRect): boolean;
    /** Write integer vector2 to NamedPipe. */
    WriteIntVector2(value: IntVector2): boolean;
    /** Write integer vector3 to NamedPipe. */
    WriteIntVector3(value: IntVector3): boolean;
    /** Write rect to NamedPipe. */
    WriteRect(value: Rect): boolean;
    /** Write vector2 to NamedPipe. */
    WriteVector2(value: Vector2): boolean;
    /** Write vector3 to NamedPipe. */
    WriteVector3(value: Vector3): boolean;
    /** Write packed vector3 to NamedPipe. */
    WritePackedVector3(value: Vector3, maxAbsCoord: number): boolean;
    /** Write vector4 to NamedPipe. */
    WriteVector4(value: Vector4): boolean;
    /** Write quaternion to NamedPipe. */
    WriteQuaternion(value: Quaternion): boolean;
    /** Write packed quaternion to NamedPipe. */
    WritePackedQuaternion(value: Quaternion): boolean;
    /** Write matrix3 to NamedPipe. */
    WriteMatrix3(value: Matrix3): boolean;
    /** Write matrix3x4 to NamedPipe. */
    WriteMatrix3x4(value: Matrix3x4): boolean;
    /** Write matrix4 to NamedPipe. */
    WriteMatrix4(value: Matrix4): boolean;
    /** Write color to NamedPipe. */
    WriteColor(value: Color): boolean;
    /** Write bounding box to NamedPipe. */
    WriteBoundingBox(value: BoundingBox): boolean;
    /** Write string to NamedPipe. */
    WriteString(value: string): boolean;
    /** Write file ID to NamedPipe. */
    WriteFileID(value: string): boolean;
    /** Write buffer to NamedPipe. */
    WriteBuffer(buffer: VectorBuffer): boolean;
    /** Write resource ref to NamedPipe. */
    WriteResourceRef(value: ResourceRef): boolean;
    /** Write resource ref list to NamedPipe. */
    WriteResourceRefList(value: ResourceRefList): boolean;
    /** Write variant map to NamedPipe. */
    WriteVariantMap(value: VariantMap): boolean;
    /** Write VLE to NamedPipe. */
    WriteVLE(value: number): boolean;
    /** Write net ID to NamedPipe. */
    WriteNetID(value: number): boolean;
    /** Write line to NamedPipe. */
    WriteLine(value: string): boolean;
    /** 用 pipeName、isServer 创建 NamedPipe。 */
    static new(pipeName: string, isServer: boolean): NamedPipe;
    /** 创建使用默认参数的 NamedPipe。 */
    static new(): NamedPipe;
    /** Read string hash from NamedPipe. */
    ReadStringHash(): StringHash;
    /** Read variant by type from NamedPipe. */
    ReadVariantByType(typeValue: number): Variant;
    /** Write string hash to NamedPipe. */
    WriteStringHash(value: string): boolean;
    /** Write variant to NamedPipe. */
    WriteVariant(value: Variant): boolean;
    /** Write variant data to NamedPipe. */
    WriteVariantData(value: Variant): boolean;
    /** Read variant vector from NamedPipe. */
    ReadVariantVector(): ReadonlyArray<ApiResources.VariantInstance>;
    /** Write variant vector to NamedPipe. */
    WriteVariantVector(value: ReadonlyArray<ApiResources.VariantInstance>): boolean;
}
/** 以 NamedPipeInstance 访问 NamedPipe 的属性和实例方法。 */
export type NamedPipe = NamedPipeInstance;
/** 用 pipeName、isServer 创建 NamedPipe。 */
export declare function NamedPipe(pipeName: string, isServer: boolean): NamedPipe;
/** 创建使用默认参数的 NamedPipe。 */
export declare function NamedPipe(): NamedPipe;
/**
 * Runtime debugger，继承自 Object。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class RuntimeDebuggerInstance {
    private constructor();
    /** 可见状态。 */
    get visible(): boolean;
    /** 是否已暂停。 */
    get paused(): boolean;
    /** Show on RuntimeDebugger. */
    Show(): void;
    /** Hide on RuntimeDebugger. */
    Hide(): void;
    /** Toggle on RuntimeDebugger. */
    Toggle(): void;
    /** 判断当前对象是否可见。 */
    IsVisible(): boolean;
    /** Pause on RuntimeDebugger. */
    Pause(): void;
    /** Resume on RuntimeDebugger. */
    Resume(): void;
    /** Toggle RuntimeDebugger pause. */
    TogglePause(): void;
    /** Step on RuntimeDebugger. */
    Step(): void;
    /** 判断是否已暂停。 */
    IsPaused(): boolean;
    /** Return RuntimeDebugger selected node. */
    GetSelectedNode(): Node;
    /** Return RuntimeDebugger selected component. */
    GetSelectedComponent(): Component;
    /** Set RuntimeDebugger selected node. */
    SetSelectedNode(node: Node): void;
    /** Set RuntimeDebugger selected component. */
    SetSelectedComponent(component: Component): void;
}
/** 以 RuntimeDebuggerInstance 访问 RuntimeDebugger 的属性和实例方法。 */
export type RuntimeDebugger = RuntimeDebuggerInstance;
/** 访问运行时调试功能。 */
export declare const runtimeDebugger: RuntimeDebugger;
/** Return database. */
export declare function GetDatabase(): Database;
/** Return debug hud. */
export declare function GetDebugHud(): DebugHud;
/** Get the DownloadManager subsystem */
export declare function GetDownloadManager(): DownloadManager;
/** Return http. */
export declare function GetHttp(): HttpManager;
/** Return runtime debugger. */
export declare function GetRuntimeDebugger(): RuntimeDebugger;
/**
 * Font manager，继承自 Object。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class FontManagerInstance {
    private constructor();
    /** 返回引擎注册的类型名称。 */
    GetTypeName(): string;
}
/** 以 FontManagerInstance 访问 FontManager 的属性和实例方法。 */
export type FontManager = FontManagerInstance;
/**
 * 选择玩家存档或由所有者和世界编号确定的世界存档。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class CloudTarget {
    private constructor();
    /** 按玩家编号选择个人云存档。 */
    static player(playerId: number): CloudTarget;
    /** 按所有者编号和世界编号选择世界云存档。 */
    static world(ownerId: number, worldId: number): CloudTarget;
    /** kind=player 时指定玩家 */
    get playerId(): Option<number>;
    /** kind=world 时必须使用世界元数据中的真实所有者 */
    get ownerId(): Option<number>;
    /** kind=world 时指定世界 */
    get worldId(): Option<number>;
}
/** 已保存或加载的归档版本、字节数与分块数。 */
export interface ArchiveInfo {
    /** 不可变归档版本 */
    readonly version: string;
    /** 压缩后的归档字节数 */
    readonly totalBytes: number;
    /** 云分块数量 */
    readonly chunkCount: number;
}
/** 云存档请求的同步结果。受理时有 taskId，提交失败时有 error，最终结果由监听器通知。 */
export interface ArchiveTask {
    /** 已入队的任务标识，可用于区分并发请求。 */
    readonly taskId: Option<string>;
    /** 提交时同步返回的错误，任务已入队时为空。 */
    readonly error: Option<string>;
}
/** 接收云存档提交后的完成或失败通知。 */
export interface SaveListener {
    /** 云端确认归档发布后收到归档信息。 */
    saved(info: ArchiveInfo): void;
    /** 接收保存错误。PublishUnknown 表示归档可能已经发布。 */
    failed(code: string, reason: string): void;
}
/** 接收云存档加载后的新场景、附加数据或错误。 */
export interface LoadListener {
    /** 接收校验后的新场景和附加数据。调用方负责替换并释放旧场景。 */
    loaded(scene: Scene, data: CloudValue, info: ArchiveInfo): void;
    /** 加载失败时接收错误码和原因。 */
    failed(code: string, reason: string): void;
}
/** 云变量中的值。通过 asText、asNumber、asFlag 或 field 按预期类型读取。 */
export declare class CloudValue {
    private constructor();
    /** 构造文本类型的值。 */
    static text(value: string): CloudValue;
    /** 构造数值类型的值。 */
    static number(value: number): CloudValue;
    /** 构造布尔类型的值。 */
    static flag(value: boolean): CloudValue;
    /** 将一组命名的 CloudValue 字段组成记录值。 */
    static record(values: Readonly<Record<string, CloudValue>>): CloudValue;
    /** 按字符串读取，类型不符时返回 Option.None()。 */
    asText(): Option<string>;
    /** 按数值读取，类型不符时返回 Option.None()。 */
    asNumber(): Option<number>;
    /** 按布尔值读取，类型不符时返回 Option.None()。 */
    asFlag(): Option<boolean>;
    /** 从记录中读取指定字段。值不是记录或字段不存在时返回 Option.None()。 */
    field(key: string): Option<CloudValue>;
}
/** Cloud listener service interface. */
export interface CloudListener {
    /** Success callback */
    ok(...values: CloudValue[]): void;
    /** Error callback */
    error(code: number, reason: string): void;
    /** Timeout callback */
    timeout(): void;
}
/**
 * 用于计分事务的数字、字符串或记录值。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class ScoreValue {
    /** 将计分值作为 CloudValue 读取。 */
    read(): CloudValue;
    private constructor();
    /** 构造数值类型的值。 */
    static number(value: number): ScoreValue;
    /** 构造文本类型的值。 */
    static text(value: string): ScoreValue;
    /** 构造记录类型的值。 */
    static record(values: Readonly<Record<string, CloudValue>>): ScoreValue;
}
/**
 * Commit object for batch operations
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class ScoreCommit {
    private readonly native;
    private constructor();
    /**
     * 一次提交当前事务中累积的修改，通过 events 接收结果。
     * @param description - Operation description
     * @param events - Callback table
     */
    commit(description: string, events?: CloudListener): void;
    /**
     * Set any type client score (client only, no player_id needed)
     * @param key - Score key
     * @param value - Score value
     */
    client_score_set(key: string, value: ScoreValue): void;
    /**
     * Set integer client score (client only, no player_id needed)
     * @param key - Score key
     * @param value - Score value
     */
    client_score_seti(key: string, value: number): void;
    /**
     * Add integer client score (client only, no player_id needed)
     * @param key - Score key
     * @param delta - Delta value
     */
    client_score_addi(key: string, delta: number): void;
    /**
     * Delete any type client score (client only, no player_id needed)
     * @param key - Score key
     */
    client_score_delete(key: string): void;
    /**
     * Delete integer client score (client only, no player_id needed)
     * @param key - Score key
     */
    client_score_deletei(key: string): void;
    /**
     * Set any type server score (server only)
     * @param player_id - Player ID
     * @param key - Score key
     * @param value - Score value
     */
    score_set(player_id: number, key: string, value: ScoreValue): void;
    /**
     * Set integer server score (server only)
     * @param player_id - Player ID
     * @param key - Score key
     * @param value - Score value
     */
    score_seti(player_id: number, key: string, value: number): void;
    /**
     * Add integer server score (server only)
     * @param player_id - Player ID
     * @param key - Score key
     * @param delta - Delta value
     * @param target_map - Target map name
     */
    score_addi(player_id: number, key: string, delta: number, target_map?: string): void;
    /**
     * Set string server score (server only)
     * @param player_id - Player ID
     * @param key - Score key
     * @param value - Score value
     */
    score_sets(player_id: number, key: string, value: string): void;
    /**
     * Delete any type server score (server only)
     * @param player_id - Player ID
     * @param key - Score key
     */
    score_delete(player_id: number, key: string): void;
    /**
     * Delete integer server score (server only)
     * @param player_id - Player ID
     * @param key - Score key
     */
    score_deletei(player_id: number, key: string): void;
    /**
     * Delete string server score (server only)
     * @param player_id - Player ID
     * @param key - Score key
     */
    score_deletes(player_id: number, key: string): void;
    /**
     * Add money (server only)
     * @param player_id - Player ID
     * @param key - Currency key
     * @param amount - Amount to add
     */
    money_add(player_id: number, key: string, amount: number): void;
    /**
     * Cost money (server only, amount must > 0)
     * @param player_id - Player ID
     * @param key - Currency key
     * @param amount - Amount to cost
     */
    money_cost(player_id: number, key: string, amount: number): void;
    /**
     * Platform money cost (server only)
     * @param player_id - Player ID
     * @param order - Order data
     */
    platform_money_cost(player_id: number, order: CloudValue): void;
    /**
     * Add list item (server only)
     * @param player_id - Player ID
     * @param key - List key
     * @param value - Item value
     * @returns list_id
     */
    list_add(player_id: number, key: string, value: CloudValue): number;
    /**
     * Modify list item (server only)
     * @param list_id - List ID
     * @param value - New value
     */
    list_modify(list_id: number, value: CloudValue): void;
    /**
     * Delete list item (server only)
     * @param list_id - List ID
     */
    list_delete(list_id: number): void;
    /**
     * Modify list item key (server only)
     * @param list_id - List ID
     * @param key - New key
     */
    list_modify_key(list_id: number, key: string): void;
    /**
     * Add item (server only)
     * @param player_id - Player ID
     * @param key - Item key
     * @param item_name - Item name
     * @param count - Item count
     * @param value - Extra data
     * @param expire_type - Expire type: 0=permanent, 1=deadline, 2=duration
     * @param expire_time - Expire time
     */
    item_add(player_id: number, key: string, item_name: string, count: number, value: CloudValue, expire_type: number, expire_time?: number): void;
    /**
     * Add item (server only)
     * @param player_id - Player ID
     * @param key - Item key
     * @param item_name - Item name
     * @param count - Item count
     * @param value - Extra data
     * @param expire_type - Expire type: 0=permanent, 1=deadline, 2=duration
     * @param expire_time - Expire time
     */
    item_add(player_id: number, key: string, item_name: string, count: number, value: CloudValue, expire_type: number, expire_time: string): void;
    /**
     * Use item (server only)
     * @param player_id - Player ID
     * @param item_id - Item ID
     * @param count - Use count
     */
    item_use(player_id: number, item_id: number, count: number): void;
    /**
     * Create named score (server only)
     * @param key - Score key
     * @param name - Name
     * @param value - Value
     */
    name_new(key: string, name: string, value: CloudValue): void;
    /**
     * Delete named score (server only)
     * @param key - Score key
     * @param name - Name
     */
    name_delete(key: string, name: string): void;
    /**
     * Add score with limit (server only)
     * @param player_id - Player ID
     * @param key - Score key
     * @param value - Value to add
     * @param limit - Max limit
     * @param refresh_type - Refresh type
     * @param refresh_count - Refresh count
     */
    withlimit_add(player_id: number, key: string, value: number, limit: number, refresh_type?: string, refresh_count?: number): void;
    /**
     * Reset score with limit (server only)
     * @param player_id - Player ID
     * @param key - Score key
     */
    withlimit_reset(player_id: number, key: string): void;
    /**
     * Set world data (server only)
     * @param player_id - Player ID
     * @param key - Data key
     * @param world_id - World ID
     * @param value - Data value
     */
    world_data_set(player_id: number, key: string, world_id: number, value: CloudValue): void;
    /**
     * Delete world data (server only)
     * @param player_id - Player ID
     * @param key - Data key
     * @param world_id - World ID
     */
    world_data_delete(player_id: number, key: string, world_id: number): void;
    /**
     * Add world list item (server only)
     * @param player_id - Player ID
     * @param key - List key
     * @param world_id - World ID
     * @param value - Item value
     */
    world_list_add(player_id: number, key: string, world_id: number, value: CloudValue): void;
    /**
     * Modify world list item (server only)
     * @param list_id - List ID
     * @param value - New value
     */
    world_list_modify(list_id: number, value: CloudValue): void;
    /**
     * Delete world list item (server only)
     * @param list_id - List ID
     */
    world_list_delete(list_id: number): void;
}
/**
 * 查询计分数据，通过 get_commit 创建写入事务。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class Score {
    private constructor();
    /** Client readonly map identifier */
    static get readonly_map(): string;
    /** Client read-write map identifier */
    static get readwrite_map(): string;
    /** Client score init keys on Score using player_id, key1, args. */
    static client_score_init_keys(player_id: Option<number>, key1: string, ...args: string[]): void;
    /**
     * Query client score data
     * @param player_id - Player ID, None for current player
     * @param events - Callback table
     * @param args - Score keys to query
     */
    static client_score_init(player_id: Option<number>, events?: CloudListener, ...args: string[]): void;
    /**
     * Get client score rank list
     * @param key - Rank key
     * @param start - Start rank (0-based)
     * @param count - Number of items to get
     * @param type - Score type, default "iscore"
     * @param events - Callback table
     * @param args - Additional score keys to return
     */
    static client_get_rank_list(key: string, start: number, count: number, type: Option<string>, events: QueryListener<RankItem>, ...args: string[]): void;
    /**
     * Get player's rank in client score leaderboard
     * @param player_id - Player ID
     * @param key - Rank key
     * @param type - Score type, default "iscore"
     * @param events - Callback table
     */
    static client_get_user_rank(player_id: number, key: string, type?: string, events?: CloudListener): void;
    /**
     * Get total count of client score leaderboard
     * @param key - Rank key
     * @param type - Score type, default "iscore"
     * @param events - Callback table
     */
    static client_get_rank_total(key: string, type: Option<string>, events: CloudListener): void;
    /** Get a commit object for batch operations (client version) */
    static get_commit(): ScoreCommit;
    /**
     * Query server score data (server only)
     * @param map_name - Map name, None for current map
     * @param player_id - Player ID, array for multi-player query, None for current player
     * @param events - Callback table
     * @param args - Score keys to query
     */
    static score_init(map_name: Option<string>, player_id: Option<ReadonlyArray<number>>, events?: CloudListener, ...args: string[]): void;
    /**
     * Query money data (server only)
     * @param map_name - Map name
     * @param player_id - Player ID, supports array for multi-player query
     * @param events - Callback table
     * @param args - Currency keys
     */
    static money_init(map_name: Option<string>, player_id: Option<ReadonlyArray<number>>, events?: CloudListener, ...args: string[]): void;
    /**
     * Query message list (server only)
     * @param player_id - Player ID
     * @param key - Message type key
     * @param read - Filter by read status, None for all
     * @param events - Callback table
     */
    static message_query(player_id: Option<number>, key: string, read: Option<boolean>, events: QueryListener<MessageItem>): void;
    /**
     * Send message (server only)
     * @param player_id - Sender player ID
     * @param key - Message type key
     * @param target_user_id - Receiver user ID
     * @param value - Message content
     * @param events - Callback table
     * @returns message_id
     */
    static message_send(player_id: number, key: string, target_user_id: number, value: CloudValue, events?: CloudListener): number;
    /**
     * Modify message read status (server only)
     * @param message_id - Message ID
     * @param read - Read status
     * @param events - Callback table
     */
    static message_modify_read(message_id: number, read: boolean, events?: CloudListener): void;
    /**
     * Delete message (server only)
     * @param message_id - Message ID
     * @param events - Callback table
     */
    static message_delete(message_id: number, events?: CloudListener): void;
    /**
     * Subscribe to channel (server only)
     * @param player_id - Player ID
     * @param channel_name - Channel name
     * @param events - Callback table
     * @returns success
     */
    static subscribe_channel(player_id: number, channel_name: string, events: CloudListener): boolean;
    /**
     * Subscribe to channel message without user ID (server only)
     * @param channel_name - Channel name
     * @param events - Callback table
     * @returns success
     */
    static subscribe_message(channel_name: string, events: CloudListener): boolean;
    /**
     * Unsubscribe from channel message (server only)
     * @param channel_name - Channel name
     * @returns success
     */
    static unsubscribe_message(channel_name: string): boolean;
    /**
     * Publish message to channel (server only)
     * @param channel_name - Channel name
     * @param value - Message content
     */
    static publish_message(channel_name: string, value: CloudValue): void;
    /**
     * Unsubscribe from channel (server only)
     * @param player_id - Player ID
     * @param channel_name - Channel name
     */
    static unsubscribe_channel(player_id: number, channel_name: string): void;
    /**
     * Query list data (server only)
     * @param map_name - Map name
     * @param player_id - Player ID
     * @param key - List key
     * @param limit - Number limit
     * @param events - Callback table
     * @param timetype - Time type
     */
    static list_query(map_name: Option<string>, player_id: Option<number>, key: string, limit: Option<number>, events: QueryListener<ListItem>, timetype?: string): void;
    /**
     * Query list item by list_id (server only)
     * @param map_name - Map name
     * @param list_id - List ID
     * @param events - Callback table
     * @param timetype - Time type
     */
    static list_query_by_listid(map_name: Option<string>, list_id: number, events: CloudListener, timetype?: string): void;
    /**
     * Query items (server only)
     * @param player_id - Player ID
     * @param events - Callback table
     * @param key - Item key filter
     */
    static query_item(player_id: number, events: QueryListener<Item>, key?: string): void;
    /**
     * Search by name (server only)
     * @param map_name - Map name
     * @param key - Score key
     * @param name_substr - Name substring to search
     * @param events - Callback table
     */
    static name_search(map_name: Option<string>, key: string, name_substr: string, events?: CloudListener): void;
    /**
     * Check if name exists (server only)
     * @param map_name - Map name
     * @param key - Score key
     * @param name - Name to check
     * @param events - Callback table
     */
    static name_exist(map_name: Option<string>, key: string, name: string, events?: CloudListener): void;
    /**
     * Get user status synchronously (server only)
     * @param player_id - Player ID
     * @returns status
     */
    static get_user_status(player_id: number): CloudValue;
    /**
     * Get user status asynchronously (server only)
     * @param player_or_players - Player ID or array of IDs
     * @param events - Callback table
     */
    static async_get_user_status(player_or_players: ReadonlyArray<number>, events: CloudListener): void;
    /**
     * Set user status asynchronously (server only)
     * @param player_id - Player ID
     * @param status - Status data
     */
    static async_set_user_status(player_id: number, status: CloudValue): void;
    /**
     * Query world data (server only)
     * @param map_name - Map name
     * @param world_id - World ID
     * @param player_id - Player ID
     * @param events - Callback table
     * @param args - Data keys to query
     */
    static world_data_init(map_name: Option<string>, world_id: number, player_id: Option<number>, events?: CloudListener, ...args: string[]): void;
    /**
     * Query world list data (server only)
     * @param map_name - Map name
     * @param world_id - World ID
     * @param player_id - Player ID
     * @param key - List key
     * @param limit - Number limit
     * @param events - Callback table
     * @param timetype - Time type
     */
    static world_list_query(map_name: Option<string>, world_id: number, player_id: Option<number>, key: string, limit: Option<number>, events: CloudListener, timetype?: string): void;
    /**
     * Query world list item by list_id (server only)
     * @param map_name - Map name
     * @param list_id - List ID
     * @param events - Callback table
     * @param timetype - Time type
     */
    static world_list_query_by_listid(map_name: Option<string>, list_id: number, events: CloudListener, timetype?: string): void;
    /**
     * Query score with limit (server only)
     * @param map_name - Map name
     * @param player_id - Player ID
     * @param key - Score key
     * @param events - Callback table
     */
    static withlimit_query(map_name: Option<string>, player_id: Option<number>, key: string, events: CloudListener): void;
    /**
     * Async Redis HSET operation (server only)
     * @param key - Redis key
     * @param field - Hash field
     * @param value - Value
     */
    static async_hset(key: string, field: string, value: CloudValue): void;
    /**
     * Async Redis HDEL operation (server only)
     * @param key - Redis key
     * @param field - Hash field
     */
    static async_hdel(key: string, field: string): void;
    /**
     * Redis channel push (server only)
     * @param channel - Channel name
     * @param value - Value to push
     */
    static channel_push(channel: string, value: CloudValue): void;
    /**
     * Upload statistics data (server only)
     * @param player_id - Player ID
     * @param key - Stat key
     * @param value - Stat value
     * @param events - Callback table
     */
    static stat_upload(player_id: number, key: string, value: CloudValue, events?: CloudListener): void;
    /**
     * Rollback score operation (server only)
     * @param map_name - Map name
     * @param player_id - Player ID
     * @param req_id - Request ID to rollback
     * @param events - Callback table
     */
    static rollback_score(map_name: string, player_id: Option<number>, req_id: string, events?: CloudListener): void;
    /**
     * Check if player is an old player (server only)
     * @param player_id - Player ID
     * @param events - Callback table
     */
    static is_old_player(player_id: number, events: CloudListener): void;
    /**
     * Test cloud value serialization size (server only)
     * @param value - Value to test
     * @param events - Callback table
     */
    static test_cloud_value(value: CloudValue, events: CloudListener): void;
}
/** 计分服务入口，用于查询和提交事务。 */
export declare const score: typeof Score;
/**
 * 按键读取排行榜条目中的计分数据。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class ScoreFields {
    private readonly entries;
    private constructor();
    /** 按键读取计分数据。缺少该键时返回空 Option。 */
    get(key: string): Option<CloudValue>;
}
/** GetRankList 返回的排行榜项 */
export interface ClientCloudRankItem {
    /** 用户 ID（推荐使用） */
    readonly userId: number;
    /** 用户 ID（已废弃，请用 userId） */
    readonly player: number;
    /** 整数类型云变量（通过 SetInt/Add 写入） */
    readonly iscore: Record<string, number>;
    /** 任意类型云变量（通过 Set 写入） */
    readonly score: CloudValue;
    /** 已废弃，总是空表 */
    readonly sscore: Record<string, string>;
}
/** 排行榜条目 */
export interface ServerCloudRankItem {
    /** 用户 ID（推荐使用） */
    readonly userId: number;
    /** 用户 ID（已废弃，请用 userId） */
    readonly player: number;
    /** 任意类型云变量 */
    readonly score: CloudValue;
    /** 整数类型云变量 */
    readonly iscore: Record<string, number>;
    /** 已废弃，总是空表 */
    readonly sscore: Record<string, string>;
}
/** 多玩家查询返回项 */
export interface ServerCloudBatchGetResult {
    /** 用户 ID */
    readonly userId: number;
    /** 任意类型云变量 */
    readonly score: CloudValue;
    /** 整数类型云变量 */
    readonly iscore: Record<string, number>;
    /** 已废弃，总是空表 */
    readonly sscore: Record<string, string>;
}
/** 消息查询返回的单条消息 */
export interface ServerCloudMessageItem {
    /** 消息 ID */
    readonly message_id: number;
    /** 消息类型 key */
    readonly key: string;
    /** 消息内容 */
    readonly value: CloudValue;
    /** 消息发送时间（由积分服返回） */
    readonly time: Option<string>;
}
/** List item data */
export interface ListItem {
    /** User ID */
    readonly user_id: number;
    /** List key */
    readonly key: string;
    /** Item value */
    readonly value: CloudValue;
    /** List ID */
    readonly list_id: number;
    /** Timestamp */
    readonly time: number;
}
/** Rank list item */
export interface RankItem {
    /** Player user ID (注意是 number 不是 string) */
    readonly player: number;
    /** Any type score data (通过 Set 写入) */
    readonly score: ScoreFields;
    /** Integer type score data (通过 SetInt/Add 写入) */
    readonly iscore: ScoreFields;
    /** String type score data (已废弃，总是空表) */
    readonly sscore: ScoreFields;
}
/** Money detail */
export interface MoneyDetail {
    /** Currency key */
    readonly key: string;
    /** Currency amount */
    readonly value: number;
    /** User ID */
    readonly user_id: number;
}
/** Item data */
export interface Item {
    /** User ID */
    readonly user_id: number;
    /** Item key */
    readonly key: string;
    /** Item name */
    readonly item_name: string;
    /** Expire type: 0=permanent, 1=deadline, 2=duration */
    readonly expire_type: number;
    /** Expire time */
    readonly expire_time: CloudValue;
    /** Item count */
    readonly count: number;
    /** Extra data */
    readonly value: CloudValue;
    /** Item ID */
    readonly item_id: number;
}
/** Message data */
export interface MessageItem {
    /** Message ID */
    readonly message_id: number;
    /** Sender user ID */
    readonly src_user_id: number;
    /** Receiver user ID */
    readonly target_user_id: number;
    /** Message type key */
    readonly key: string;
    /** Is read */
    readonly read: boolean;
    /** Message content */
    readonly value: CloudValue;
    /** Timestamp */
    readonly time: number;
}
/** 接收查询返回的条目列表、错误或超时通知。 */
export interface QueryListener<T> {
    /** 查询成功时接收本次返回的条目列表。 */
    ok(items: ReadonlyArray<T>): void;
    /** 查询失败时接收错误码和原因。 */
    error(code: number, reason: string): void;
    /** 查询超时时触发。 */
    timeout(): void;
}
