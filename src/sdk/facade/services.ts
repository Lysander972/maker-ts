import * as ApiMath from './math.js'

import * as ApiResources from './resources.js'
import * as Raw from 'maker/internal'
import { checkSdkReturn } from './checkSdkReturn.js'
import { Option } from 'static-oop-for-aot'
import {
  BoundingBoxInstance,
  ColorInstance,
  IntRectInstance,
  IntVector2Instance,
  IntVector3Instance,
  Matrix3Instance,
  Matrix3x4Instance,
  Matrix4Instance,
  QuaternionInstance,
  RectInstance,
  Vector2Instance,
  Vector3Instance,
  Vector4Instance,
  type BoundingBox,
  type Color,
  type IntRect,
  type IntVector2,
  type IntVector3,
  type Matrix3,
  type Matrix3x4,
  type Matrix4,
  type Quaternion,
  type Rect,
  type Vector2,
  type Vector3,
  type Vector4,
  StringHash,
  StringHashInstance,
} from './math.js'
import {
  ResourceRefInstance,
  ResourceRefListInstance,
  VariantInstance,
  VariantMapInstance,
  VectorBufferInstance,
  XMLFileInstance,
  type File,
  type Image,
  type JSONValue,
  type PackageFile,
  type ResourceRef,
  type ResourceRefList,
  type Variant,
  type VariantMap,
  type VectorBuffer,
  type XMLFile,
  type Deserializer,
} from './resources.js'
import {
  ComponentInstance,
  NodeInstance,
  SceneInstance,
  TextInstance,
  UIElementInstance,
  type Component,
  type Node,
  type Scene,
  type Text,
  type UIElement,
} from './scene.js'
import {
  type BorderImage,
  BorderImageInstance,
  type LineEdit,
  LineEditInstance,
  type Button,
  ButtonInstance,
  type Window,
  WindowInstance,
  type ListView,
  ListViewInstance,
  type DropDownList,
  DropDownListInstance,
} from './widgets.js'

/**
 * 查询帧号、帧间隔和引擎运行时间。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class TimeInstance {
  /** @internal */
  public readonly native: Raw.Time
  private constructor(value: Raw.Time) {
    this.native = value
  }
  /** @internal */
  public static wrap(value: Raw.Time): TimeInstance {
    return new TimeInstance(value)
  }
  /** 引擎当前帧的序号。 */
  public get frameNumber(): number {
    return this.native.frameNumber
  }
  /** 上一帧到当前帧的时间间隔，单位为秒。 */
  public get timeStep(): number {
    return this.native.timeStep
  }
  /** The Time timer period. */
  public get timerPeriod(): number {
    return this.native.timerPeriod
  }
  /** The Time elapsed time. */
  public get elapsedTime(): number {
    return this.native.elapsedTime
  }
  /** 返回当前帧的序号。 */
  public GetFrameNumber(): number {
    return checkSdkReturn(
      this.native.GetFrameNumber(),
      'Time:GetFrameNumber .emmylua/Timer.d.lua:12 #1',
      { kind: 'integer' },
    )
  }
  /** 返回帧间隔，单位为秒。 */
  public GetTimeStep(): number {
    return checkSdkReturn(
      this.native.GetTimeStep(),
      'Time:GetTimeStep .emmylua/Timer.d.lua:15 #1',
      { kind: 'number' },
    )
  }
  /** Return Time timer period. */
  public GetTimerPeriod(): number {
    return checkSdkReturn(
      this.native.GetTimerPeriod(),
      'Time:GetTimerPeriod .emmylua/Timer.d.lua:18 #1',
      { kind: 'integer' },
    )
  }
  /** Return Time elapsed time. */
  public GetElapsedTime(): number {
    return checkSdkReturn(
      this.native.GetElapsedTime(),
      'Time:GetElapsedTime .emmylua/Timer.d.lua:21 #1',
      { kind: 'number' },
    )
  }
  /** Return Time frames per second. */
  public GetFramesPerSecond(): number {
    return checkSdkReturn(
      this.native.GetFramesPerSecond(),
      'Time:GetFramesPerSecond .emmylua/Timer.d.lua:24 #1',
      { kind: 'number' },
    )
  }
  /** Return Time system time. */
  public GetSystemTime(): number {
    return checkSdkReturn(
      this.native.GetSystemTime(),
      'Time:GetSystemTime .emmylua/Timer.d.lua:27 #1',
      { kind: 'integer' },
    )
  }
  /** Return Time time since epoch. */
  public GetTimeSinceEpoch(): number {
    return checkSdkReturn(
      this.native.GetTimeSinceEpoch(),
      'Time:GetTimeSinceEpoch .emmylua/Timer.d.lua:30 #1',
      { kind: 'integer' },
    )
  }

  /** Return Time time stamp. */
  public GetTimeStamp(): string {
    return checkSdkReturn(
      this.native.GetTimeStamp(),
      'Time:GetTimeStamp .emmylua/Timer.d.lua:36 #1',
      { kind: 'string' },
    )
  }
  /** 使当前线程暂停指定时长。 */
  public Sleep(mSec: number): void {
    const [result] = this.native.Sleep(mSec)
    checkSdkReturn(result, 'Time:Sleep .emmylua/Timer.d.lua:40 #1', {
      kind: 'nil',
    })
  }
  /** 返回自 Unix 纪元以来的毫秒数。 */
  public static GetTimeSinceEpochMs(): number {
    return checkSdkReturn(
      Raw.Time.GetTimeSinceEpochMs(),
      'Time:GetTimeSinceEpochMs .emmylua/Timer.d.lua:33 #1',
      { kind: 'integer' },
    )
  }
}
/** 查询帧号、帧间隔和引擎运行时间。 */
export type Time = TimeInstance
/** 全局计时服务，用于读取帧号和帧间隔。 */
export const time: Time = TimeInstance.wrap(Raw.time)

/**
 * 按日志级别输出消息并管理日志文件。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class LogInstance {
  /** @internal */
  public readonly native: Raw.Log
  private constructor(value: Raw.Log) {
    this.native = value
  }
  /** @internal */
  public static wrap(value: Raw.Log): LogInstance {
    return new LogInstance(value)
  }
  /** The Log level. */
  public get level(): number {
    return this.native.level
  }
  /** Set the Log level. */
  public set level(value: number) {
    this.native.level = value
  }
  /** Whether time stamp is enabled for Log. */
  public get timeStamp(): boolean {
    return this.native.timeStamp
  }
  /** Enable or disable time stamp for Log. */
  public set timeStamp(value: boolean) {
    this.native.timeStamp = value
  }
  /** Whether quiet is enabled for Log. */
  public get quiet(): boolean {
    return this.native.quiet
  }
  /** Enable or disable quiet for Log. */
  public set quiet(value: boolean) {
    this.native.quiet = value
  }
  /** 按指定模式打开文件或数据源。 */
  public Open(fileName: string): void {
    const [result] = this.native.Open(fileName)
    checkSdkReturn(result, 'Log:Open .emmylua/Log.d.lua:12 #1', { kind: 'nil' })
  }
  /** 关闭当前打开的资源。 */
  public Close(): void {
    const [result] = this.native.Close()
    checkSdkReturn(result, 'Log:Close .emmylua/Log.d.lua:15 #1', { kind: 'nil' })
  }
  /** Set Log level. */
  public SetLevel(level: number): void {
    const [result] = this.native.SetLevel(level)
    checkSdkReturn(result, 'Log:SetLevel .emmylua/Log.d.lua:19 #1', {
      kind: 'nil',
    })
  }
  /** Set Log time stamp. */
  public SetTimeStamp(enable: boolean): void {
    const [result] = this.native.SetTimeStamp(enable)
    checkSdkReturn(result, 'Log:SetTimeStamp .emmylua/Log.d.lua:23 #1', {
      kind: 'nil',
    })
  }
  /** Set Log quiet. */
  public SetQuiet(quiet: boolean): void {
    const [result] = this.native.SetQuiet(quiet)
    checkSdkReturn(result, 'Log:SetQuiet .emmylua/Log.d.lua:27 #1', {
      kind: 'nil',
    })
  }
  /** Return Log level. */
  public GetLevel(): number {
    return checkSdkReturn(this.native.GetLevel(), 'Log:GetLevel .emmylua/Log.d.lua:30 #1', {
      kind: 'integer',
    })
  }
  /** Return Log time stamp. */
  public GetTimeStamp(): boolean {
    return checkSdkReturn(this.native.GetTimeStamp(), 'Log:GetTimeStamp .emmylua/Log.d.lua:33 #1', {
      kind: 'boolean',
    })
  }
  /** Return Log last message. */
  public GetLastMessage(): string {
    return checkSdkReturn(
      this.native.GetLastMessage(),
      'Log:GetLastMessage .emmylua/Log.d.lua:36 #1',
      { kind: 'string' },
    )
  }
  /** Check whether Log is quiet. */
  public IsQuiet(): boolean {
    return checkSdkReturn(this.native.IsQuiet(), 'Log:IsQuiet .emmylua/Log.d.lua:39 #1', {
      kind: 'boolean',
    })
  }
  /** 将给定缓冲区的内容写入输出流。 */
  public Write(level: number, message: string): void {
    const [result] = this.native.Write(level, message)
    checkSdkReturn(result, 'Log:Write .emmylua/Log.d.lua:44 #1', {
      kind: 'nil',
    })
  }
  /** Write raw to Log. */
  public WriteRaw(message: string, ...options: [error?: boolean]): void {
    const [result] = this.native.WriteRaw(message, ...options)
    checkSdkReturn(result, 'Log:WriteRaw .emmylua/Log.d.lua:49 #1', { kind: 'nil' })
  }
}
/** 按日志级别输出消息并管理日志文件。 */
export type Log = LogInstance
/** 按日志级别输出消息并管理日志文件。 */
export const log: Log = LogInstance.wrap(Raw.log)

/**
 * 查询键盘、鼠标、触摸和手柄的当前状态及本帧变化。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class InputInstance {
  /** @internal */
  public readonly native: Raw.Input
  private constructor(value: Raw.Input) {
    this.native = value
  }
  /** @internal */
  public static wrap(value: Raw.Input): InputInstance {
    return new InputInstance(value)
  }
  /** The Input qualifiers. */
  public get qualifiers(): number {
    return this.native.qualifiers
  }
  /** The Input mouse position. */
  public get mousePosition(): IntVector2 {
    return IntVector2Instance.wrap(this.native.mousePosition)
  }
  /** Set the Input mouse position. */
  public set mousePosition(value: IntVector2) {
    this.native.mousePosition = value.native
  }
  /** The Input mouse move. */
  public get mouseMove(): IntVector2 {
    return IntVector2Instance.wrap(this.native.mouseMove)
  }
  /** The Input mouse move X. */
  public get mouseMoveX(): number {
    return this.native.mouseMoveX
  }
  /** The Input mouse move Y. */
  public get mouseMoveY(): number {
    return this.native.mouseMoveY
  }
  /** The Input mouse move wheel. */
  public get mouseMoveWheel(): number {
    return this.native.mouseMoveWheel
  }
  /** The Input input scale. */
  public get inputScale(): Vector2 {
    return Vector2Instance.wrap(this.native.inputScale)
  }
  /** The Input number of touches. */
  public get numTouches(): number {
    return this.native.numTouches
  }
  /** The Input api level. */
  public get apiLevel(): number {
    return this.native.apiLevel
  }
  /** The Input number of joysticks. */
  public get numJoysticks(): number {
    return this.native.numJoysticks
  }
  /** Whether toggle fullscreen is enabled for Input. */
  public get toggleFullscreen(): boolean {
    return this.native.toggleFullscreen
  }
  /** Enable or disable toggle fullscreen for Input. */
  public set toggleFullscreen(value: boolean) {
    this.native.toggleFullscreen = value
  }
  /** Whether screen keyboard support is enabled for Input. */
  public get screenKeyboardSupport(): boolean {
    return this.native.screenKeyboardSupport
  }
  /** Whether web gamepad picker support is enabled for Input. */
  public get webGamepadPickerSupport(): boolean {
    return this.native.webGamepadPickerSupport
  }
  /** The Input mouse mode. */
  public get mouseMode(): number {
    return this.native.mouseMode
  }
  /** Whether screen keyboard visible is enabled for Input. */
  public get screenKeyboardVisible(): boolean {
    return this.native.screenKeyboardVisible
  }
  /** Enable or disable screen keyboard visible for Input. */
  public set screenKeyboardVisible(value: boolean) {
    this.native.screenKeyboardVisible = value
  }
  /** Whether touch emulation is enabled for Input. */
  public get touchEmulation(): boolean {
    return this.native.touchEmulation
  }
  /** Enable or disable touch emulation for Input. */
  public set touchEmulation(value: boolean) {
    this.native.touchEmulation = value
  }
  /** 是否显示鼠标指针。 */
  public get mouseVisible(): boolean {
    return this.native.mouseVisible
  }
  /** 是否捕获鼠标输入。 */
  public get mouseGrabbed(): boolean {
    return this.native.mouseGrabbed
  }
  /** 是否锁定鼠标指针。 */
  public get mouseLocked(): boolean {
    return this.native.mouseLocked
  }
  /** 是否拥有焦点。 */
  public get focus(): boolean {
    return this.native.focus
  }
  /** 是否处于最小化状态。 */
  public get minimized(): boolean {
    return this.native.minimized
  }
  /** Set Input toggle fullscreen. */
  public SetToggleFullscreen(enable: boolean): void {
    const [result] = this.native.SetToggleFullscreen(enable)
    checkSdkReturn(result, 'Input:SetToggleFullscreen .emmylua/Input.d.lua:93 #1', { kind: 'nil' })
  }
  /** Set Input mouse visible. */
  public SetMouseVisible(enable: boolean, ...options: [suppressEvent?: boolean]): void {
    const [result] = this.native.SetMouseVisible(enable, ...options)
    checkSdkReturn(result, 'Input:SetMouseVisible .emmylua/Input.d.lua:98 #1', { kind: 'nil' })
  }
  /** Reset Input mouse visible. */
  public ResetMouseVisible(): void {
    const [result] = this.native.ResetMouseVisible()
    checkSdkReturn(result, 'Input:ResetMouseVisible .emmylua/Input.d.lua:101 #1', { kind: 'nil' })
  }
  /** Set Input mouse grabbed. */
  public SetMouseGrabbed(grab: boolean, ...options: [suppressEvent?: boolean]): void {
    const [result] = this.native.SetMouseGrabbed(grab, ...options)
    checkSdkReturn(result, 'Input:SetMouseGrabbed .emmylua/Input.d.lua:106 #1', { kind: 'nil' })
  }
  /** Reset Input mouse grabbed. */
  public ResetMouseGrabbed(): void {
    const [result] = this.native.ResetMouseGrabbed()
    checkSdkReturn(result, 'Input:ResetMouseGrabbed .emmylua/Input.d.lua:109 #1', { kind: 'nil' })
  }
  /** Set Input mouse mode. */
  public SetMouseMode(mode: number, ...options: [suppressEvent?: boolean]): void {
    const [result] = this.native.SetMouseMode(mode, ...options)
    checkSdkReturn(result, 'Input:SetMouseMode .emmylua/Input.d.lua:114 #1', { kind: 'nil' })
  }
  /** Reset Input mouse mode. */
  public ResetMouseMode(): void {
    const [result] = this.native.ResetMouseMode()
    checkSdkReturn(result, 'Input:ResetMouseMode .emmylua/Input.d.lua:117 #1', { kind: 'nil' })
  }
  /** 判断是否锁定鼠标指针。 */
  public IsMouseLocked(): boolean {
    return checkSdkReturn(
      this.native.IsMouseLocked(),
      'Input:IsMouseLocked .emmylua/Input.d.lua:120 #1',
      { kind: 'boolean' },
    )
  }
  /** Remove Input screen joystick. */
  public RemoveScreenJoystick(id: number): boolean {
    return checkSdkReturn(
      this.native.RemoveScreenJoystick(id),
      'Input:RemoveScreenJoystick .emmylua/Input.d.lua:129 #1',
      { kind: 'boolean' },
    )
  }
  /** Set Input screen joystick visible. */
  public SetScreenJoystickVisible(id: number, enable: boolean): void {
    const [result] = this.native.SetScreenJoystickVisible(id, enable)
    checkSdkReturn(result, 'Input:SetScreenJoystickVisible .emmylua/Input.d.lua:134 #1', {
      kind: 'nil',
    })
  }
  /** Set Input screen keyboard visible. */
  public SetScreenKeyboardVisible(enable: boolean): void {
    const [result] = this.native.SetScreenKeyboardVisible(enable)
    checkSdkReturn(result, 'Input:SetScreenKeyboardVisible .emmylua/Input.d.lua:138 #1', {
      kind: 'nil',
    })
  }
  /** Show web gamepad picker on Input. */
  public ShowWebGamepadPicker(): boolean {
    return checkSdkReturn(
      this.native.ShowWebGamepadPicker(),
      'Input:ShowWebGamepadPicker .emmylua/Input.d.lua:141 #1',
      { kind: 'boolean' },
    )
  }
  /** Set Input touch emulation. */
  public SetTouchEmulation(enable: boolean): void {
    const [result] = this.native.SetTouchEmulation(enable)
    checkSdkReturn(result, 'Input:SetTouchEmulation .emmylua/Input.d.lua:145 #1', { kind: 'nil' })
  }
  /** Enable Input accelerometer. */
  public EnableAccelerometer(): void {
    const [result] = this.native.EnableAccelerometer()
    checkSdkReturn(result, 'Input:EnableAccelerometer .emmylua/Input.d.lua:148 #1', { kind: 'nil' })
  }
  /** Disable Input accelerometer. */
  public DisableAccelerometer(): void {
    const [result] = this.native.DisableAccelerometer()
    checkSdkReturn(result, 'Input:DisableAccelerometer .emmylua/Input.d.lua:151 #1', {
      kind: 'nil',
    })
  }
  /** Check whether Input is accelerometer enabled. */
  public IsAccelerometerEnabled(): boolean {
    return checkSdkReturn(
      this.native.IsAccelerometerEnabled(),
      'Input:IsAccelerometerEnabled .emmylua/Input.d.lua:154 #1',
      { kind: 'boolean' },
    )
  }
  /** Record gesture on Input. */
  public RecordGesture(): boolean {
    return checkSdkReturn(
      this.native.RecordGesture(),
      'Input:RecordGesture .emmylua/Input.d.lua:157 #1',
      { kind: 'boolean' },
    )
  }
  /** Save Input gestures to file. */
  public SaveGesturesToFile(dest: File): boolean {
    return checkSdkReturn(
      this.native.SaveGestures(dest.native),
      'Input:SaveGestures .emmylua/Input.d.lua:161 #1',
      { kind: 'boolean' },
    )
  }
  /** Save Input gestures. */
  public SaveGestures(fileName: string): boolean {
    return checkSdkReturn(
      this.native.SaveGestures(fileName),
      'Input:SaveGestures .emmylua/Input.d.lua:165 #1',
      { kind: 'boolean' },
    )
  }
  /** Save Input gesture to file. */
  public SaveGestureToFile(dest: File, gestureID: number): boolean {
    return checkSdkReturn(
      this.native.SaveGesture(dest.native, gestureID),
      'Input:SaveGesture .emmylua/Input.d.lua:170 #1',
      { kind: 'boolean' },
    )
  }
  /** Save Input gesture. */
  public SaveGesture(fileName: string, gestureID: number): boolean {
    return checkSdkReturn(
      this.native.SaveGesture(fileName, gestureID),
      'Input:SaveGesture .emmylua/Input.d.lua:175 #1',
      { kind: 'boolean' },
    )
  }
  /** Load Input gestures from file. */
  public LoadGesturesFromFile(source: File): number {
    return checkSdkReturn(
      this.native.LoadGestures(source.native),
      'Input:LoadGestures .emmylua/Input.d.lua:179 #1',
      { kind: 'integer' },
    )
  }
  /** Load Input gestures. */
  public LoadGestures(fileName: string): number {
    return checkSdkReturn(
      this.native.LoadGestures(fileName),
      'Input:LoadGestures .emmylua/Input.d.lua:183 #1',
      { kind: 'integer' },
    )
  }
  /** Remove Input gesture. */
  public RemoveGesture(gestureID: number): boolean {
    return checkSdkReturn(
      this.native.RemoveGesture(gestureID),
      'Input:RemoveGesture .emmylua/Input.d.lua:187 #1',
      { kind: 'boolean' },
    )
  }
  /** Remove Input all gestures. */
  public RemoveAllGestures(): void {
    const [result] = this.native.RemoveAllGestures()
    checkSdkReturn(result, 'Input:RemoveAllGestures .emmylua/Input.d.lua:190 #1', { kind: 'nil' })
  }
  /** Set Input mouse position. */
  public SetMousePosition(position: IntVector2): void {
    const [result] = this.native.SetMousePosition(position.native)
    checkSdkReturn(result, 'Input:SetMousePosition .emmylua/Input.d.lua:194 #1', { kind: 'nil' })
  }
  /** Center mouse position on Input. */
  public CenterMousePosition(): void {
    const [result] = this.native.CenterMousePosition()
    checkSdkReturn(result, 'Input:CenterMousePosition .emmylua/Input.d.lua:197 #1', { kind: 'nil' })
  }
  /** Return Input key from name. */
  public GetKeyFromName(name: string): number {
    return checkSdkReturn(
      this.native.GetKeyFromName(name),
      'Input:GetKeyFromName .emmylua/Input.d.lua:201 #1',
      { kind: 'integer' },
    )
  }
  /** Return Input key from scancode. */
  public GetKeyFromScancode(scancode: number): number {
    return checkSdkReturn(
      this.native.GetKeyFromScancode(scancode),
      'Input:GetKeyFromScancode .emmylua/Input.d.lua:205 #1',
      { kind: 'integer' },
    )
  }
  /** Return Input key name. */
  public GetKeyName(key: number): string {
    return checkSdkReturn(
      this.native.GetKeyName(key),
      'Input:GetKeyName .emmylua/Input.d.lua:209 #1',
      { kind: 'string' },
    )
  }
  /** Return Input scancode from key. */
  public GetScancodeFromKey(key: number): number {
    return checkSdkReturn(
      this.native.GetScancodeFromKey(key),
      'Input:GetScancodeFromKey .emmylua/Input.d.lua:213 #1',
      { kind: 'integer' },
    )
  }
  /** Return Input scancode from name. */
  public GetScancodeFromName(name: string): number {
    return checkSdkReturn(
      this.native.GetScancodeFromName(name),
      'Input:GetScancodeFromName .emmylua/Input.d.lua:217 #1',
      { kind: 'integer' },
    )
  }
  /** Return Input scancode name. */
  public GetScancodeName(scancode: number): string {
    return checkSdkReturn(
      this.native.GetScancodeName(scancode),
      'Input:GetScancodeName .emmylua/Input.d.lua:221 #1',
      { kind: 'string' },
    )
  }
  /** 检查按键当前是否按住，使用 KEY_* 常量指定按键。 */
  public GetKeyDown(key: number): boolean {
    return checkSdkReturn(
      this.native.GetKeyDown(key),
      'Input:GetKeyDown .emmylua/Input.d.lua:225 #1',
      { kind: 'boolean' },
    )
  }
  /** 检查按键是否在本帧刚按下。持续按住请用 GetKeyDown。 */
  public GetKeyPress(key: number): boolean {
    return checkSdkReturn(
      this.native.GetKeyPress(key),
      'Input:GetKeyPress .emmylua/Input.d.lua:229 #1',
      { kind: 'boolean' },
    )
  }
  /** 检查按键是否在本帧松开。 */
  public GetKeyRelease(key: number): boolean {
    return checkSdkReturn(
      this.native.GetKeyRelease(key),
      'Input:GetKeyRelease .emmylua/Input.d.lua:233 #1',
      { kind: 'boolean' },
    )
  }
  /** Return Input scancode down. */
  public GetScancodeDown(scancode: number): boolean {
    return checkSdkReturn(
      this.native.GetScancodeDown(scancode),
      'Input:GetScancodeDown .emmylua/Input.d.lua:237 #1',
      { kind: 'boolean' },
    )
  }
  /** Return Input scancode press. */
  public GetScancodePress(scancode: number): boolean {
    return checkSdkReturn(
      this.native.GetScancodePress(scancode),
      'Input:GetScancodePress .emmylua/Input.d.lua:241 #1',
      { kind: 'boolean' },
    )
  }
  /** Return Input scancode release. */
  public GetScancodeRelease(scancode: number): boolean {
    return checkSdkReturn(
      this.native.GetScancodeRelease(scancode),
      'Input:GetScancodeRelease .emmylua/Input.d.lua:245 #1',
      { kind: 'boolean' },
    )
  }
  /** 检查指定鼠标按钮是否按住，使用 MOUSEB_* 位掩码。 */
  public GetMouseButtonDown(button: number): boolean {
    return checkSdkReturn(
      this.native.GetMouseButtonDown(button),
      'Input:GetMouseButtonDown .emmylua/Input.d.lua:249 #1',
      { kind: 'boolean' },
    )
  }
  /** 检查鼠标按钮是否在本帧刚按下。 */
  public GetMouseButtonPress(button: number): boolean {
    return checkSdkReturn(
      this.native.GetMouseButtonPress(button),
      'Input:GetMouseButtonPress .emmylua/Input.d.lua:253 #1',
      { kind: 'boolean' },
    )
  }
  /** 检查鼠标按钮是否在本帧松开。 */
  public GetMouseButtonRelease(button: number): boolean {
    return checkSdkReturn(
      this.native.GetMouseButtonRelease(button),
      'Input:GetMouseButtonRelease .emmylua/Input.d.lua:257 #1',
      { kind: 'boolean' },
    )
  }
  /** Return Input qualifier down. */
  public GetQualifierDown(qualifier: number): boolean {
    return checkSdkReturn(
      this.native.GetQualifierDown(qualifier),
      'Input:GetQualifierDown .emmylua/Input.d.lua:261 #1',
      { kind: 'boolean' },
    )
  }
  /** Return Input qualifier press. */
  public GetQualifierPress(qualifier: number): boolean {
    return checkSdkReturn(
      this.native.GetQualifierPress(qualifier),
      'Input:GetQualifierPress .emmylua/Input.d.lua:265 #1',
      { kind: 'boolean' },
    )
  }
  /** Return Input qualifier release. */
  public GetQualifierRelease(qualifier: number): boolean {
    return checkSdkReturn(
      this.native.GetQualifierRelease(qualifier),
      'Input:GetQualifierRelease .emmylua/Input.d.lua:269 #1',
      { kind: 'boolean' },
    )
  }
  /** Return Input qualifiers. */
  public GetQualifiers(): number {
    return checkSdkReturn(
      this.native.GetQualifiers(),
      'Input:GetQualifiers .emmylua/Input.d.lua:272 #1',
      { kind: 'integer' },
    )
  }
  /** 返回鼠标当前的屏幕坐标。 */
  public GetMousePosition(): IntVector2 {
    return IntVector2Instance.wrap(
      checkSdkReturn(
        this.native.GetMousePosition(),
        'Input:GetMousePosition .emmylua/Input.d.lua:275 #1',
        { kind: 'IntVector2', classes: ['IntVector2'] },
      ),
    )
  }
  /** 返回本帧鼠标移动的水平和垂直增量。 */
  public GetMouseMove(): IntVector2 {
    return IntVector2Instance.wrap(
      checkSdkReturn(this.native.GetMouseMove(), 'Input:GetMouseMove .emmylua/Input.d.lua:278 #1', {
        kind: 'IntVector2',
        classes: ['IntVector2'],
      }),
    )
  }
  /** Return Input mouse move X. */
  public GetMouseMoveX(): number {
    return checkSdkReturn(
      this.native.GetMouseMoveX(),
      'Input:GetMouseMoveX .emmylua/Input.d.lua:281 #1',
      { kind: 'integer' },
    )
  }
  /** Return Input mouse move Y. */
  public GetMouseMoveY(): number {
    return checkSdkReturn(
      this.native.GetMouseMoveY(),
      'Input:GetMouseMoveY .emmylua/Input.d.lua:284 #1',
      { kind: 'integer' },
    )
  }
  /** Return Input mouse move wheel. */
  public GetMouseMoveWheel(): number {
    return checkSdkReturn(
      this.native.GetMouseMoveWheel(),
      'Input:GetMouseMoveWheel .emmylua/Input.d.lua:287 #1',
      { kind: 'integer' },
    )
  }
  /** Return Input input scale. */
  public GetInputScale(): Vector2 {
    return Vector2Instance.wrap(
      checkSdkReturn(
        this.native.GetInputScale(),
        'Input:GetInputScale .emmylua/Input.d.lua:290 #1',
        { kind: 'Vector2', classes: ['Vector2'] },
      ),
    )
  }
  /** Return Input number of touches. */
  public GetNumTouches(): number {
    return checkSdkReturn(
      this.native.GetNumTouches(),
      'Input:GetNumTouches .emmylua/Input.d.lua:293 #1',
      { kind: 'integer' },
    )
  }
  /** Return Input touch. */
  public GetTouch(index: number): TouchState {
    return TouchStateInstance.wrap(
      checkSdkReturn(this.native.GetTouch(index), 'Input:GetTouch .emmylua/Input.d.lua:297 #1', {
        kind: 'TouchState',
        classes: ['TouchState'],
      }),
    )
  }
  /** Return Input api level. */
  public GetApiLevel(): number {
    return checkSdkReturn(
      this.native.GetApiLevel(),
      'Input:GetApiLevel .emmylua/Input.d.lua:300 #1',
      { kind: 'integer' },
    )
  }
  /** Return Input number of joysticks. */
  public GetNumJoysticks(): number {
    return checkSdkReturn(
      this.native.GetNumJoysticks(),
      'Input:GetNumJoysticks .emmylua/Input.d.lua:303 #1',
      { kind: 'integer' },
    )
  }
  /** Return Input joystick. */
  public GetJoystick(id: number): JoystickState {
    return JoystickStateInstance.wrap(
      checkSdkReturn(this.native.GetJoystick(id), 'Input:GetJoystick .emmylua/Input.d.lua:307 #1', {
        kind: 'JoystickState',
        classes: ['JoystickState'],
      }),
    )
  }
  /** Return Input joystick by index. */
  public GetJoystickByIndex(index: number): JoystickState {
    return JoystickStateInstance.wrap(
      checkSdkReturn(
        this.native.GetJoystickByIndex(index),
        'Input:GetJoystickByIndex .emmylua/Input.d.lua:311 #1',
        { kind: 'JoystickState', classes: ['JoystickState'] },
      ),
    )
  }
  /** Return Input joystick by name. */
  public GetJoystickByName(name: string): JoystickState {
    return JoystickStateInstance.wrap(
      checkSdkReturn(
        this.native.GetJoystickByName(name),
        'Input:GetJoystickByName .emmylua/Input.d.lua:315 #1',
        { kind: 'JoystickState', classes: ['JoystickState'] },
      ),
    )
  }
  /** Return Input toggle fullscreen. */
  public GetToggleFullscreen(): boolean {
    return checkSdkReturn(
      this.native.GetToggleFullscreen(),
      'Input:GetToggleFullscreen .emmylua/Input.d.lua:318 #1',
      { kind: 'boolean' },
    )
  }
  /** Return Input screen keyboard support. */
  public GetScreenKeyboardSupport(): boolean {
    return checkSdkReturn(
      this.native.GetScreenKeyboardSupport(),
      'Input:GetScreenKeyboardSupport .emmylua/Input.d.lua:321 #1',
      { kind: 'boolean' },
    )
  }
  /** Return Input web gamepad picker support. */
  public GetWebGamepadPickerSupport(): boolean {
    return checkSdkReturn(
      this.native.GetWebGamepadPickerSupport(),
      'Input:GetWebGamepadPickerSupport .emmylua/Input.d.lua:324 #1',
      { kind: 'boolean' },
    )
  }
  /** Check whether Input is screen joystick visible. */
  public IsScreenJoystickVisible(id: number): boolean {
    return checkSdkReturn(
      this.native.IsScreenJoystickVisible(id),
      'Input:IsScreenJoystickVisible .emmylua/Input.d.lua:328 #1',
      { kind: 'boolean' },
    )
  }
  /** Check whether Input is screen keyboard visible. */
  public IsScreenKeyboardVisible(): boolean {
    return checkSdkReturn(
      this.native.IsScreenKeyboardVisible(),
      'Input:IsScreenKeyboardVisible .emmylua/Input.d.lua:331 #1',
      { kind: 'boolean' },
    )
  }
  /** Return Input touch emulation. */
  public GetTouchEmulation(): boolean {
    return checkSdkReturn(
      this.native.GetTouchEmulation(),
      'Input:GetTouchEmulation .emmylua/Input.d.lua:334 #1',
      { kind: 'boolean' },
    )
  }
  /** 判断是否显示鼠标指针。 */
  public IsMouseVisible(): boolean {
    return checkSdkReturn(
      this.native.IsMouseVisible(),
      'Input:IsMouseVisible .emmylua/Input.d.lua:337 #1',
      { kind: 'boolean' },
    )
  }
  /** 判断是否捕获鼠标输入。 */
  public IsMouseGrabbed(): boolean {
    return checkSdkReturn(
      this.native.IsMouseGrabbed(),
      'Input:IsMouseGrabbed .emmylua/Input.d.lua:340 #1',
      { kind: 'boolean' },
    )
  }
  /** Return Input mouse mode. */
  public GetMouseMode(): number {
    return checkSdkReturn(
      this.native.GetMouseMode(),
      'Input:GetMouseMode .emmylua/Input.d.lua:343 #1',
      { kind: 'integer' },
    )
  }
  /** Check for focus on Input. */
  public HasFocus(): boolean {
    return checkSdkReturn(this.native.HasFocus(), 'Input:HasFocus .emmylua/Input.d.lua:346 #1', {
      kind: 'boolean',
    })
  }
  /** 判断是否处于最小化状态。 */
  public IsMinimized(): boolean {
    return checkSdkReturn(
      this.native.IsMinimized(),
      'Input:IsMinimized .emmylua/Input.d.lua:349 #1',
      { kind: 'boolean' },
    )
  }
  /** Add Input screen joystick. */
  public AddScreenJoystick(...args: []): number
  /** Add Input screen joystick. */
  public AddScreenJoystick(...args: [layoutFile: XMLFile]): number
  /** Add Input screen joystick. */
  public AddScreenJoystick(...args: [layoutFile: XMLFile, styleFile: XMLFile]): number
  public AddScreenJoystick(
    ...options: [] | [layoutFile: XMLFile] | [layoutFile: XMLFile, styleFile: XMLFile]
  ): number {
    switch (options.length) {
      case 0: {
        return checkSdkReturn(
          this.native.AddScreenJoystick(),
          'Input:AddScreenJoystick .emmylua/Input.d.lua:125 #1',
          { kind: 'integer' },
        )
      }
      case 1: {
        const [layoutFile] = options
        return checkSdkReturn(
          this.native.AddScreenJoystick(layoutFile.native),
          'Input:AddScreenJoystick .emmylua/Input.d.lua:125 #1',
          { kind: 'integer' },
        )
      }
      case 2: {
        const [layoutFile, styleFile] = options
        return checkSdkReturn(
          this.native.AddScreenJoystick(layoutFile.native, styleFile.native),
          'Input:AddScreenJoystick .emmylua/Input.d.lua:125 #1',
          { kind: 'integer' },
        )
      }
    }
  }
}
/** 查询键盘、鼠标、触摸和手柄的当前状态及本帧变化。 */
export type Input = InputInstance
/** 全局输入服务，用于查询按键、鼠标、触摸和手柄。 */
export const input: Input = InputInstance.wrap(Raw.input)

/**
 * Touch state service interface.
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class TouchStateInstance {
  /** @internal */
  public readonly native: Raw.TouchState
  private constructor(value: Raw.TouchState) {
    this.native = value
  }
  /** @internal */
  public static wrap(value: Raw.TouchState): TouchStateInstance {
    return new TouchStateInstance(value)
  }
  /** The TouchState touch ID. */
  public get touchID(): number {
    return this.native.touchID
  }
  /** 当前位置。 */
  public get position(): IntVector2 {
    return IntVector2Instance.wrap(this.native.position)
  }
  /** The TouchState last position. */
  public get lastPosition(): IntVector2 {
    return IntVector2Instance.wrap(this.native.lastPosition)
  }
  /** The TouchState delta. */
  public get delta(): IntVector2 {
    return IntVector2Instance.wrap(this.native.delta)
  }
  /** The TouchState pressure. */
  public get pressure(): number {
    return this.native.pressure
  }
  /** The TouchState touched element. */
  public get touchedElement(): UIElement {
    return UIElementInstance.wrap(this.native.touchedElement)
  }
  /** Return TouchState touched element. */
  public GetTouchedElement(): UIElement {
    return UIElementInstance.wrap(
      checkSdkReturn(
        this.native.GetTouchedElement(),
        'TouchState:GetTouchedElement .emmylua/Input.d.lua:26 #1',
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
  }
}
/** 以 TouchStateInstance 访问 TouchState 的属性和实例方法。 */
export type TouchState = TouchStateInstance

/**
 * Joystick state service interface.
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class JoystickStateInstance {
  /** @internal */
  public readonly native: Raw.JoystickState
  private constructor(value: Raw.JoystickState) {
    this.native = value
  }
  /** @internal */
  public static wrap(value: Raw.JoystickState): JoystickStateInstance {
    return new JoystickStateInstance(value)
  }
  /** 对象名称。 */
  public get name(): string {
    return this.native.name
  }
  /** The JoystickState joystick ID. */
  public get joystickID(): number {
    return this.native.joystickID
  }
  /** Whether controller is enabled for JoystickState. */
  public get controller(): boolean {
    return this.native.controller
  }
  /** The JoystickState number of buttons. */
  public get numButtons(): number {
    return this.native.numButtons
  }
  /** The JoystickState number of axes. */
  public get numAxes(): number {
    return this.native.numAxes
  }
  /** The JoystickState number of hats. */
  public get numHats(): number {
    return this.native.numHats
  }
  /** Check whether JoystickState is controller. */
  public IsController(): boolean {
    return checkSdkReturn(
      this.native.IsController(),
      'JoystickState:IsController .emmylua/Input.d.lua:39 #1',
      { kind: 'boolean' },
    )
  }
  /** Return JoystickState number of buttons. */
  public GetNumButtons(): number {
    return checkSdkReturn(
      this.native.GetNumButtons(),
      'JoystickState:GetNumButtons .emmylua/Input.d.lua:42 #1',
      { kind: 'integer' },
    )
  }
  /** Return JoystickState number of axes. */
  public GetNumAxes(): number {
    return checkSdkReturn(
      this.native.GetNumAxes(),
      'JoystickState:GetNumAxes .emmylua/Input.d.lua:45 #1',
      { kind: 'integer' },
    )
  }
  /** Return JoystickState number of hats. */
  public GetNumHats(): number {
    return checkSdkReturn(
      this.native.GetNumHats(),
      'JoystickState:GetNumHats .emmylua/Input.d.lua:48 #1',
      { kind: 'integer' },
    )
  }
  /** Return JoystickState button down. */
  public GetButtonDown(index: number): boolean {
    return checkSdkReturn(
      this.native.GetButtonDown(index),
      'JoystickState:GetButtonDown .emmylua/Input.d.lua:52 #1',
      { kind: 'boolean' },
    )
  }
  /** Return JoystickState button press. */
  public GetButtonPress(index: number): boolean {
    return checkSdkReturn(
      this.native.GetButtonPress(index),
      'JoystickState:GetButtonPress .emmylua/Input.d.lua:56 #1',
      { kind: 'boolean' },
    )
  }
  /** Return JoystickState axis position. */
  public GetAxisPosition(index: number): number {
    return checkSdkReturn(
      this.native.GetAxisPosition(index),
      'JoystickState:GetAxisPosition .emmylua/Input.d.lua:60 #1',
      { kind: 'number' },
    )
  }
  /** Return JoystickState hat position. */
  public GetHatPosition(index: number): number {
    return checkSdkReturn(
      this.native.GetHatPosition(index),
      'JoystickState:GetHatPosition .emmylua/Input.d.lua:64 #1',
      { kind: 'integer' },
    )
  }
}
/** 以 JoystickStateInstance 访问 JoystickState 的属性和实例方法。 */
export type JoystickState = JoystickStateInstance

/**
 * 读取显示尺寸和图形设备状态，配置显示模式。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class GraphicsInstance {
  /** @internal */
  public readonly native: Raw.Graphics
  private constructor(value: Raw.Graphics) {
    this.native = value
  }
  /** @internal */
  public static wrap(value: Raw.Graphics): GraphicsInstance {
    return new GraphicsInstance(value)
  }
  /** 是否已完成初始化。 */
  public get initialized(): boolean {
    return this.native.initialized
  }
  /** The Graphics window title. */
  public get windowTitle(): string {
    return this.native.windowTitle
  }
  /** Set the Graphics window title. */
  public set windowTitle(value: string) {
    this.native.windowTitle = value
  }
  /** The Graphics api name. */
  public get apiName(): string {
    return this.native.apiName
  }
  /** The Graphics window position. */
  public get windowPosition(): IntVector2 {
    return IntVector2Instance.wrap(this.native.windowPosition)
  }
  /** Set the Graphics window position. */
  public set windowPosition(value: IntVector2) {
    this.native.windowPosition = value.native
  }
  /** 宽度。 */
  public get width(): number {
    return this.native.width
  }
  /** 高度。 */
  public get height(): number {
    return this.native.height
  }
  /** The Graphics multi sample. */
  public get multiSample(): number {
    return this.native.multiSample
  }
  /** 尺寸或大小。 */
  public get size(): IntVector2 {
    return IntVector2Instance.wrap(this.native.size)
  }
  /** 是否全屏显示。 */
  public get fullscreen(): boolean {
    return this.native.fullscreen
  }
  /** 是否允许调整窗口大小。 */
  public get resizable(): boolean {
    return this.native.resizable
  }
  /** 是否使用无边框窗口。 */
  public get borderless(): boolean {
    return this.native.borderless
  }
  /** 是否启用了垂直同步。 */
  public get vSync(): boolean {
    return this.native.vSync
  }
  /** Enable or disable v sync for Graphics. */
  public set vSync(value: boolean) {
    this.native.vSync = value
  }
  /** The Graphics refresh rate. */
  public get refreshRate(): number {
    return this.native.refreshRate
  }
  /** The Graphics monitor. */
  public get monitor(): number {
    return this.native.monitor
  }
  /** 是否启用了三重缓冲。 */
  public get tripleBuffer(): boolean {
    return this.native.tripleBuffer
  }
  /** 是否使用 sRGB 色彩空间。 */
  public get sRGB(): boolean {
    return this.native.sRGB
  }
  /** Enable or disable s RGB for Graphics. */
  public set sRGB(value: boolean) {
    this.native.sRGB = value
  }
  /** Whether dither is enabled for Graphics. */
  public get dither(): boolean {
    return this.native.dither
  }
  /** Enable or disable dither for Graphics. */
  public set dither(value: boolean) {
    this.native.dither = value
  }
  /** Whether flush GPU is enabled for Graphics. */
  public get flushGPU(): boolean {
    return this.native.flushGPU
  }
  /** Enable or disable flush GPU for Graphics. */
  public set flushGPU(value: boolean) {
    this.native.flushGPU = value
  }
  /** Read-only. Use common.setDeviceOrientation({ value = "portrait"|"landscape" }). */
  public get orientations(): string {
    return this.native.orientations
  }
  /** Set orientations for Graphics. Read-only. Use common.setDeviceOrientation({ value = "portrait"|"landscape" }). */
  public set orientations(value: string) {
    this.native.orientations = value
  }
  /** 是否已丢失图形设备。 */
  public get deviceLost(): boolean {
    return this.native.deviceLost
  }
  /** The Graphics number of primitives. */
  public get numPrimitives(): number {
    return this.native.numPrimitives
  }
  /** The Graphics number of batches. */
  public get numBatches(): number {
    return this.native.numBatches
  }
  /** The Graphics dummy color format. */
  public get dummyColorFormat(): number {
    return this.native.dummyColorFormat
  }
  /** The Graphics shadow map format. */
  public get shadowMapFormat(): number {
    return this.native.shadowMapFormat
  }
  /** The Graphics hires shadow map format. */
  public get hiresShadowMapFormat(): number {
    return this.native.hiresShadowMapFormat
  }
  /** Whether instancing support is enabled for Graphics. */
  public get instancingSupport(): boolean {
    return this.native.instancingSupport
  }
  /** Whether deferred support is enabled for Graphics. */
  public get deferredSupport(): boolean {
    return this.native.deferredSupport
  }
  /** Whether hardware shadow support is enabled for Graphics. */
  public get hardwareShadowSupport(): boolean {
    return this.native.hardwareShadowSupport
  }
  /** Whether readable depth support is enabled for Graphics. */
  public get readableDepthSupport(): boolean {
    return this.native.readableDepthSupport
  }
  /** Whether s RGB support is enabled for Graphics. */
  public get sRGBSupport(): boolean {
    return this.native.sRGBSupport
  }
  /** Whether s RGB write support is enabled for Graphics. */
  public get sRGBWriteSupport(): boolean {
    return this.native.sRGBWriteSupport
  }
  /** The Graphics monitor count. */
  public get monitorCount(): number {
    return this.native.monitorCount
  }
  /** The Graphics shader cache dir. */
  public get shaderCacheDir(): string {
    return this.native.shaderCacheDir
  }
  /** Set the Graphics shader cache dir. */
  public set shaderCacheDir(value: string) {
    this.native.shaderCacheDir = value
  }
  /** 是否使用透明背景。 */
  public get transparent(): boolean {
    return this.native.transparent
  }
  /** Enable or disable transparent for Graphics. */
  public set transparent(value: boolean) {
    this.native.transparent = value
  }
  /** 是否允许点击穿透。 */
  public get clickThrough(): boolean {
    return this.native.clickThrough
  }
  /** Enable or disable click through for Graphics. */
  public set clickThrough(value: boolean) {
    this.native.clickThrough = value
  }
  /** 是否保持窗口置顶。 */
  public get topmost(): boolean {
    return this.native.topmost
  }
  /** Enable or disable topmost for Graphics. */
  public set topmost(value: boolean) {
    this.native.topmost = value
  }
  /** Whether composition backed is enabled for Graphics. */
  public get compositionBacked(): boolean {
    return this.native.compositionBacked
  }
  /** Return whether the current graphics backend supports compute shaders. */
  public GetComputeShaderSupport(): boolean {
    return checkSdkReturn(
      this.native.GetComputeShaderSupport(),
      'Graphics:GetComputeShaderSupport .emmylua/Graphics.d.lua:46 #1',
      { kind: 'boolean' },
    )
  }
  /** Set Graphics window title. */
  public SetWindowTitle(windowTitle: string): void {
    const [result] = this.native.SetWindowTitle(windowTitle)
    checkSdkReturn(result, 'Graphics:SetWindowTitle .emmylua/Graphics.d.lua:50 #1', { kind: 'nil' })
  }
  /** Set Graphics window icon. */
  public SetWindowIcon(windowIcon: Image): void {
    const [result] = this.native.SetWindowIcon(windowIcon.native)
    checkSdkReturn(result, 'Graphics:SetWindowIcon .emmylua/Graphics.d.lua:54 #1', { kind: 'nil' })
  }
  /** Set Graphics window position. */
  public SetWindowPosition(position: IntVector2): void {
    const [result] = this.native.SetWindowPosition(position.native)
    checkSdkReturn(result, 'Graphics:SetWindowPosition .emmylua/Graphics.d.lua:58 #1', {
      kind: 'nil',
    })
  }
  /** Set Graphics mode. */
  public SetMode(
    width: number,
    height: number,
    fullscreen: boolean,
    borderless: boolean,
    resizable: boolean,
    highDPI: boolean,
    vsync: boolean,
    tripleBuffer: boolean,
    multiSample: number,
    monitor: number,
    refreshRate: number,
  ): boolean {
    return checkSdkReturn(
      this.native.SetMode(
        width,
        height,
        fullscreen,
        borderless,
        resizable,
        highDPI,
        vsync,
        tripleBuffer,
        multiSample,
        monitor,
        refreshRate,
      ),
      'Graphics:SetMode .emmylua/Graphics.d.lua:77 #1',
      { kind: 'boolean' },
    )
  }
  /** Set Graphics transparent. */
  public SetTransparent(enable: boolean): void {
    const [result] = this.native.SetTransparent(enable)
    checkSdkReturn(result, 'Graphics:SetTransparent .emmylua/Graphics.d.lua:86 #1', { kind: 'nil' })
  }
  /** Set Graphics click through. */
  public SetClickThrough(enable: boolean): void {
    const [result] = this.native.SetClickThrough(enable)
    checkSdkReturn(result, 'Graphics:SetClickThrough .emmylua/Graphics.d.lua:90 #1', {
      kind: 'nil',
    })
  }
  /** Set Graphics topmost. */
  public SetTopmost(enable: boolean): void {
    const [result] = this.native.SetTopmost(enable)
    checkSdkReturn(result, 'Graphics:SetTopmost .emmylua/Graphics.d.lua:94 #1', { kind: 'nil' })
  }
  /** Set Graphics SRGB. */
  public SetSRGB(enable: boolean): void {
    const [result] = this.native.SetSRGB(enable)
    checkSdkReturn(result, 'Graphics:SetSRGB .emmylua/Graphics.d.lua:98 #1', {
      kind: 'nil',
    })
  }
  /** Set Graphics dither. */
  public SetDither(enable: boolean): void {
    const [result] = this.native.SetDither(enable)
    checkSdkReturn(result, 'Graphics:SetDither .emmylua/Graphics.d.lua:102 #1', { kind: 'nil' })
  }
  /** Set Graphics flush GPU. */
  public SetFlushGPU(enable: boolean): void {
    const [result] = this.native.SetFlushGPU(enable)
    checkSdkReturn(result, 'Graphics:SetFlushGPU .emmylua/Graphics.d.lua:106 #1', { kind: 'nil' })
  }
  /** Disabled. Use common.setDeviceOrientation({ value = "portrait"|"landscape" }). */
  public SetOrientations(orientations: string): void {
    const [result] = this.native.SetOrientations(orientations)
    checkSdkReturn(result, 'Graphics:SetOrientations .emmylua/Graphics.d.lua:112 #1', {
      kind: 'nil',
    })
  }
  /** Toggle Graphics fullscreen. */
  public ToggleFullscreen(): boolean {
    return checkSdkReturn(
      this.native.ToggleFullscreen(),
      'Graphics:ToggleFullscreen .emmylua/Graphics.d.lua:115 #1',
      { kind: 'boolean' },
    )
  }
  /** Maximize on Graphics. */
  public Maximize(): void {
    const [result] = this.native.Maximize()
    checkSdkReturn(result, 'Graphics:Maximize .emmylua/Graphics.d.lua:118 #1', {
      kind: 'nil',
    })
  }
  /** Minimize on Graphics. */
  public Minimize(): void {
    const [result] = this.native.Minimize()
    checkSdkReturn(result, 'Graphics:Minimize .emmylua/Graphics.d.lua:121 #1', {
      kind: 'nil',
    })
  }
  /** Raise on Graphics. */
  public Raise(): void {
    const [result] = this.native.Raise()
    checkSdkReturn(result, 'Graphics:Raise .emmylua/Graphics.d.lua:124 #1', {
      kind: 'nil',
    })
  }
  /** 关闭当前打开的资源。 */
  public Close(): void {
    const [result] = this.native.Close()
    checkSdkReturn(result, 'Graphics:Close .emmylua/Graphics.d.lua:130 #1', {
      kind: 'nil',
    })
  }
  /** 将当前画面保存到目标图像。 */
  public TakeScreenShot(destImage: Image): boolean {
    return checkSdkReturn(
      this.native.TakeScreenShot(destImage.native),
      'Graphics:TakeScreenShot .emmylua/Graphics.d.lua:134 #1',
      { kind: 'boolean' },
    )
  }
  /** Begin Graphics dump shaders. */
  public BeginDumpShaders(fileName: string): void {
    const [result] = this.native.BeginDumpShaders(fileName)
    checkSdkReturn(result, 'Graphics:BeginDumpShaders .emmylua/Graphics.d.lua:138 #1', {
      kind: 'nil',
    })
  }
  /** End Graphics dump shaders. */
  public EndDumpShaders(): void {
    const [result] = this.native.EndDumpShaders()
    checkSdkReturn(result, 'Graphics:EndDumpShaders .emmylua/Graphics.d.lua:141 #1', {
      kind: 'nil',
    })
  }
  /** Precache shaders on Graphics using fileName. */
  public PrecacheShaders(fileName: string): void {
    const [result] = this.native.PrecacheShaders(fileName)
    checkSdkReturn(result, 'Graphics:PrecacheShaders .emmylua/Graphics.d.lua:149 #1', {
      kind: 'nil',
    })
  }
  /** Set Graphics shader cache dir. */
  public SetShaderCacheDir(path: string): void {
    const [result] = this.native.SetShaderCacheDir(path)
    checkSdkReturn(result, 'Graphics:SetShaderCacheDir .emmylua/Graphics.d.lua:153 #1', {
      kind: 'nil',
    })
  }
  /** Clear Graphics shader cache. */
  public ClearShaderCache(): boolean {
    return checkSdkReturn(
      this.native.ClearShaderCache(),
      'Graphics:ClearShaderCache .emmylua/Graphics.d.lua:156 #1',
      { kind: 'boolean' },
    )
  }
  /** 判断是否已完成初始化。 */
  public IsInitialized(): boolean {
    return checkSdkReturn(
      this.native.IsInitialized(),
      'Graphics:IsInitialized .emmylua/Graphics.d.lua:159 #1',
      { kind: 'boolean' },
    )
  }
  /** Return Graphics window title. */
  public GetWindowTitle(): string {
    return checkSdkReturn(
      this.native.GetWindowTitle(),
      'Graphics:GetWindowTitle .emmylua/Graphics.d.lua:165 #1',
      { kind: 'string' },
    )
  }
  /** Return Graphics api name. */
  public GetApiName(): string {
    return checkSdkReturn(
      this.native.GetApiName(),
      'Graphics:GetApiName .emmylua/Graphics.d.lua:168 #1',
      { kind: 'string' },
    )
  }
  /** Return Graphics window position. */
  public GetWindowPosition(): IntVector2 {
    return IntVector2Instance.wrap(
      checkSdkReturn(
        this.native.GetWindowPosition(),
        'Graphics:GetWindowPosition .emmylua/Graphics.d.lua:171 #1',
        { kind: 'IntVector2', classes: ['IntVector2'] },
      ),
    )
  }
  /** 返回水平方向的尺寸。 */
  public GetWidth(): number {
    return checkSdkReturn(
      this.native.GetWidth(),
      'Graphics:GetWidth .emmylua/Graphics.d.lua:174 #1',
      { kind: 'integer' },
    )
  }
  /** 返回垂直方向的尺寸。 */
  public GetHeight(): number {
    return checkSdkReturn(
      this.native.GetHeight(),
      'Graphics:GetHeight .emmylua/Graphics.d.lua:177 #1',
      { kind: 'integer' },
    )
  }
  /** Return Graphics DPR. */
  public GetDPR(): number {
    return checkSdkReturn(this.native.GetDPR(), 'Graphics:GetDPR .emmylua/Graphics.d.lua:180 #1', {
      kind: 'number',
    })
  }
  /** Return Graphics multi sample. */
  public GetMultiSample(): number {
    return checkSdkReturn(
      this.native.GetMultiSample(),
      'Graphics:GetMultiSample .emmylua/Graphics.d.lua:183 #1',
      { kind: 'integer' },
    )
  }
  /** 返回当前大小。 */
  public GetSize(): IntVector2 {
    return IntVector2Instance.wrap(
      checkSdkReturn(this.native.GetSize(), 'Graphics:GetSize .emmylua/Graphics.d.lua:186 #1', {
        kind: 'IntVector2',
        classes: ['IntVector2'],
      }),
    )
  }
  /** Return Graphics fullscreen. */
  public GetFullscreen(): boolean {
    return checkSdkReturn(
      this.native.GetFullscreen(),
      'Graphics:GetFullscreen .emmylua/Graphics.d.lua:189 #1',
      { kind: 'boolean' },
    )
  }
  /** Return Graphics resizable. */
  public GetResizable(): boolean {
    return checkSdkReturn(
      this.native.GetResizable(),
      'Graphics:GetResizable .emmylua/Graphics.d.lua:192 #1',
      { kind: 'boolean' },
    )
  }
  /** Return Graphics borderless. */
  public GetBorderless(): boolean {
    return checkSdkReturn(
      this.native.GetBorderless(),
      'Graphics:GetBorderless .emmylua/Graphics.d.lua:195 #1',
      { kind: 'boolean' },
    )
  }
  /** 判断是否使用透明背景。 */
  public IsTransparent(): boolean {
    return checkSdkReturn(
      this.native.IsTransparent(),
      'Graphics:IsTransparent .emmylua/Graphics.d.lua:198 #1',
      { kind: 'boolean' },
    )
  }
  /** 判断是否允许点击穿透。 */
  public IsClickThrough(): boolean {
    return checkSdkReturn(
      this.native.IsClickThrough(),
      'Graphics:IsClickThrough .emmylua/Graphics.d.lua:201 #1',
      { kind: 'boolean' },
    )
  }
  /** 判断是否保持窗口置顶。 */
  public IsTopmost(): boolean {
    return checkSdkReturn(
      this.native.IsTopmost(),
      'Graphics:IsTopmost .emmylua/Graphics.d.lua:204 #1',
      { kind: 'boolean' },
    )
  }
  /** Check whether Graphics is composition backed. */
  public IsCompositionBacked(): boolean {
    return checkSdkReturn(
      this.native.IsCompositionBacked(),
      'Graphics:IsCompositionBacked .emmylua/Graphics.d.lua:207 #1',
      { kind: 'boolean' },
    )
  }
  /** Set Graphics V sync. */
  public SetVSync(enable: boolean): void {
    const [result] = this.native.SetVSync(enable)
    checkSdkReturn(result, 'Graphics:SetVSync .emmylua/Graphics.d.lua:211 #1', { kind: 'nil' })
  }
  /** Return Graphics V sync. */
  public GetVSync(): boolean {
    return checkSdkReturn(
      this.native.GetVSync(),
      'Graphics:GetVSync .emmylua/Graphics.d.lua:214 #1',
      { kind: 'boolean' },
    )
  }
  /** Return Graphics monitor. */
  public GetMonitor(): number {
    return checkSdkReturn(
      this.native.GetMonitor(),
      'Graphics:GetMonitor .emmylua/Graphics.d.lua:217 #1',
      { kind: 'integer' },
    )
  }
  /** Return Graphics refresh rate. */
  public GetRefreshRate(): number {
    return checkSdkReturn(
      this.native.GetRefreshRate(),
      'Graphics:GetRefreshRate .emmylua/Graphics.d.lua:220 #1',
      { kind: 'integer' },
    )
  }
  /** Return Graphics triple buffer. */
  public GetTripleBuffer(): boolean {
    return checkSdkReturn(
      this.native.GetTripleBuffer(),
      'Graphics:GetTripleBuffer .emmylua/Graphics.d.lua:223 #1',
      { kind: 'boolean' },
    )
  }
  /** Return Graphics SRGB. */
  public GetSRGB(): boolean {
    return checkSdkReturn(
      this.native.GetSRGB(),
      'Graphics:GetSRGB .emmylua/Graphics.d.lua:226 #1',
      { kind: 'boolean' },
    )
  }
  /** Return Graphics dither. */
  public GetDither(): boolean {
    return checkSdkReturn(
      this.native.GetDither(),
      'Graphics:GetDither .emmylua/Graphics.d.lua:229 #1',
      { kind: 'boolean' },
    )
  }
  /** Return Graphics flush GPU. */
  public GetFlushGPU(): boolean {
    return checkSdkReturn(
      this.native.GetFlushGPU(),
      'Graphics:GetFlushGPU .emmylua/Graphics.d.lua:232 #1',
      { kind: 'boolean' },
    )
  }
  /** Return Graphics orientations. */
  public GetOrientations(): string {
    return checkSdkReturn(
      this.native.GetOrientations(),
      'Graphics:GetOrientations .emmylua/Graphics.d.lua:235 #1',
      { kind: 'string' },
    )
  }
  /** 判断是否已丢失图形设备。 */
  public IsDeviceLost(): boolean {
    return checkSdkReturn(
      this.native.IsDeviceLost(),
      'Graphics:IsDeviceLost .emmylua/Graphics.d.lua:238 #1',
      { kind: 'boolean' },
    )
  }
  /** Return Graphics number of primitives. */
  public GetNumPrimitives(): number {
    return checkSdkReturn(
      this.native.GetNumPrimitives(),
      'Graphics:GetNumPrimitives .emmylua/Graphics.d.lua:241 #1',
      { kind: 'integer' },
    )
  }
  /** Return Graphics number of batches. */
  public GetNumBatches(): number {
    return checkSdkReturn(
      this.native.GetNumBatches(),
      'Graphics:GetNumBatches .emmylua/Graphics.d.lua:244 #1',
      { kind: 'integer' },
    )
  }
  /** Return Graphics dummy color format. */
  public GetDummyColorFormat(): number {
    return checkSdkReturn(
      this.native.GetDummyColorFormat(),
      'Graphics:GetDummyColorFormat .emmylua/Graphics.d.lua:247 #1',
      { kind: 'integer' },
    )
  }
  /** Return Graphics shadow map format. */
  public GetShadowMapFormat(): number {
    return checkSdkReturn(
      this.native.GetShadowMapFormat(),
      'Graphics:GetShadowMapFormat .emmylua/Graphics.d.lua:250 #1',
      { kind: 'integer' },
    )
  }
  /** Return Graphics hires shadow map format. */
  public GetHiresShadowMapFormat(): number {
    return checkSdkReturn(
      this.native.GetHiresShadowMapFormat(),
      'Graphics:GetHiresShadowMapFormat .emmylua/Graphics.d.lua:253 #1',
      { kind: 'integer' },
    )
  }
  /** Return Graphics instancing support. */
  public GetInstancingSupport(): boolean {
    return checkSdkReturn(
      this.native.GetInstancingSupport(),
      'Graphics:GetInstancingSupport .emmylua/Graphics.d.lua:256 #1',
      { kind: 'boolean' },
    )
  }
  /** Return Graphics deferred support. */
  public GetDeferredSupport(): boolean {
    return checkSdkReturn(
      this.native.GetDeferredSupport(),
      'Graphics:GetDeferredSupport .emmylua/Graphics.d.lua:259 #1',
      { kind: 'boolean' },
    )
  }
  /** Return Graphics hardware shadow support. */
  public GetHardwareShadowSupport(): boolean {
    return checkSdkReturn(
      this.native.GetHardwareShadowSupport(),
      'Graphics:GetHardwareShadowSupport .emmylua/Graphics.d.lua:262 #1',
      { kind: 'boolean' },
    )
  }
  /** Return Graphics readable depth support. */
  public GetReadableDepthSupport(): boolean {
    return checkSdkReturn(
      this.native.GetReadableDepthSupport(),
      'Graphics:GetReadableDepthSupport .emmylua/Graphics.d.lua:265 #1',
      { kind: 'boolean' },
    )
  }
  /** Return Graphics SRGB support. */
  public GetSRGBSupport(): boolean {
    return checkSdkReturn(
      this.native.GetSRGBSupport(),
      'Graphics:GetSRGBSupport .emmylua/Graphics.d.lua:268 #1',
      { kind: 'boolean' },
    )
  }
  /** Return Graphics SRGB write support. */
  public GetSRGBWriteSupport(): boolean {
    return checkSdkReturn(
      this.native.GetSRGBWriteSupport(),
      'Graphics:GetSRGBWriteSupport .emmylua/Graphics.d.lua:271 #1',
      { kind: 'boolean' },
    )
  }
  /**
   * Enable optional per-view GPU timestamps and names in profiling builds. Defaults to false.
   * This adds GPU query overhead; samples returned by GetGpuTimingStatsString are asynchronous.
   */
  public SetProfilerEnabled(profilerEnabled: boolean): void {
    const [result] = this.native.SetProfilerEnabled(profilerEnabled)
    checkSdkReturn(result, 'Graphics:SetProfilerEnabled .emmylua/Graphics.d.lua:277 #1', {
      kind: 'nil',
    })
  }
  /** Return the latest GPU frame and optional per-view timestamp report, including sample identity and availability. */
  public GetGpuTimingStatsString(): string {
    return checkSdkReturn(
      this.native.GetGpuTimingStatsString(),
      'Graphics:GetGpuTimingStatsString .emmylua/Graphics.d.lua:281 #1',
      { kind: 'string' },
    )
  }
  /**
   * Return how long the main thread worked on the last rendered frame in milliseconds, waits for the GPU, the render
   * thread, vsync and the frame limiter left out; a frame interval clearly longer than it means the frame waits on
   * the GPU. -1 before the first rendered frame.
   */
  public GetMainThreadFrameTime(): number {
    return checkSdkReturn(
      this.native.GetMainThreadFrameTime(),
      'Graphics:GetMainThreadFrameTime .emmylua/Graphics.d.lua:287 #1',
      { kind: 'number' },
    )
  }
  /** Return Graphics desktop resolution. */
  public GetDesktopResolution(monitor: number): IntVector2 {
    return IntVector2Instance.wrap(
      checkSdkReturn(
        this.native.GetDesktopResolution(monitor),
        'Graphics:GetDesktopResolution .emmylua/Graphics.d.lua:291 #1',
        { kind: 'IntVector2', classes: ['IntVector2'] },
      ),
    )
  }
  /** Return Graphics monitor count. */
  public GetMonitorCount(): number {
    return checkSdkReturn(
      this.native.GetMonitorCount(),
      'Graphics:GetMonitorCount .emmylua/Graphics.d.lua:294 #1',
      { kind: 'integer' },
    )
  }
  /** Return Graphics shader cache dir. */
  public GetShaderCacheDir(): string {
    return checkSdkReturn(
      this.native.GetShaderCacheDir(),
      'Graphics:GetShaderCacheDir .emmylua/Graphics.d.lua:297 #1',
      { kind: 'string' },
    )
  }
  /** Return Graphics current monitor. */
  public GetCurrentMonitor(): number {
    return checkSdkReturn(
      this.native.GetCurrentMonitor(),
      'Graphics:GetCurrentMonitor .emmylua/Graphics.d.lua:300 #1',
      { kind: 'integer' },
    )
  }
  /** Return Graphics maximized. */
  public GetMaximized(): boolean {
    return checkSdkReturn(
      this.native.GetMaximized(),
      'Graphics:GetMaximized .emmylua/Graphics.d.lua:303 #1',
      { kind: 'boolean' },
    )
  }
  /** Return Graphics display DPI. */
  public GetDisplayDPI(...options: [monitor?: number]): Vector3 {
    return Vector3Instance.wrap(
      checkSdkReturn(
        this.native.GetDisplayDPI(...options),
        'Graphics:GetDisplayDPI .emmylua/Graphics.d.lua:307 #1',
        { kind: 'Vector3', classes: ['Vector3'] },
      ),
    )
  }
  /** Return Graphics alpha format. */
  public GetAlphaFormat(): number {
    return checkSdkReturn(
      this.native.GetAlphaFormat(),
      'Graphics:GetAlphaFormat .emmylua/Graphics.d.lua:310 #1',
      { kind: 'integer' },
    )
  }
  /** Return Graphics luminance format. */
  public GetLuminanceFormat(): number {
    return checkSdkReturn(
      this.native.GetLuminanceFormat(),
      'Graphics:GetLuminanceFormat .emmylua/Graphics.d.lua:313 #1',
      { kind: 'integer' },
    )
  }
  /** Return Graphics luminance alpha format. */
  public GetLuminanceAlphaFormat(): number {
    return checkSdkReturn(
      this.native.GetLuminanceAlphaFormat(),
      'Graphics:GetLuminanceAlphaFormat .emmylua/Graphics.d.lua:316 #1',
      { kind: 'integer' },
    )
  }
  /** Return Graphics RGB format. */
  public GetRGBFormat(): number {
    return checkSdkReturn(
      this.native.GetRGBFormat(),
      'Graphics:GetRGBFormat .emmylua/Graphics.d.lua:319 #1',
      { kind: 'integer' },
    )
  }
  /** Return Graphics RGBA format. */
  public GetRGBAFormat(): number {
    return checkSdkReturn(
      this.native.GetRGBAFormat(),
      'Graphics:GetRGBAFormat .emmylua/Graphics.d.lua:322 #1',
      { kind: 'integer' },
    )
  }
  /** Return Graphics RGBA16 format. */
  public GetRGBA16Format(): number {
    return checkSdkReturn(
      this.native.GetRGBA16Format(),
      'Graphics:GetRGBA16Format .emmylua/Graphics.d.lua:325 #1',
      { kind: 'integer' },
    )
  }
  /** Return Graphics RGBA float16 format. */
  public GetRGBAFloat16Format(): number {
    return checkSdkReturn(
      this.native.GetRGBAFloat16Format(),
      'Graphics:GetRGBAFloat16Format .emmylua/Graphics.d.lua:328 #1',
      { kind: 'integer' },
    )
  }
  /** Return Graphics RGBA float32 format. */
  public GetRGBAFloat32Format(): number {
    return checkSdkReturn(
      this.native.GetRGBAFloat32Format(),
      'Graphics:GetRGBAFloat32Format .emmylua/Graphics.d.lua:331 #1',
      { kind: 'integer' },
    )
  }
  /** Return Graphics RG16 format. */
  public GetRG16Format(): number {
    return checkSdkReturn(
      this.native.GetRG16Format(),
      'Graphics:GetRG16Format .emmylua/Graphics.d.lua:334 #1',
      { kind: 'integer' },
    )
  }
  /** Return Graphics RG float16 format. */
  public GetRGFloat16Format(): number {
    return checkSdkReturn(
      this.native.GetRGFloat16Format(),
      'Graphics:GetRGFloat16Format .emmylua/Graphics.d.lua:337 #1',
      { kind: 'integer' },
    )
  }
  /** Return Graphics RG float32 format. */
  public GetRGFloat32Format(): number {
    return checkSdkReturn(
      this.native.GetRGFloat32Format(),
      'Graphics:GetRGFloat32Format .emmylua/Graphics.d.lua:340 #1',
      { kind: 'integer' },
    )
  }
  /** Return Graphics float16 format. */
  public GetFloat16Format(): number {
    return checkSdkReturn(
      this.native.GetFloat16Format(),
      'Graphics:GetFloat16Format .emmylua/Graphics.d.lua:343 #1',
      { kind: 'integer' },
    )
  }
  /** Return Graphics float32 format. */
  public GetFloat32Format(): number {
    return checkSdkReturn(
      this.native.GetFloat32Format(),
      'Graphics:GetFloat32Format .emmylua/Graphics.d.lua:346 #1',
      { kind: 'integer' },
    )
  }
  /** Return Graphics linear depth format. */
  public GetLinearDepthFormat(): number {
    return checkSdkReturn(
      this.native.GetLinearDepthFormat(),
      'Graphics:GetLinearDepthFormat .emmylua/Graphics.d.lua:349 #1',
      { kind: 'integer' },
    )
  }
  /** Return Graphics depth stencil format. */
  public GetDepthStencilFormat(): number {
    return checkSdkReturn(
      this.native.GetDepthStencilFormat(),
      'Graphics:GetDepthStencilFormat .emmylua/Graphics.d.lua:352 #1',
      { kind: 'integer' },
    )
  }
  /** Return Graphics readable depth format. */
  public GetReadableDepthFormat(): number {
    return checkSdkReturn(
      this.native.GetReadableDepthFormat(),
      'Graphics:GetReadableDepthFormat .emmylua/Graphics.d.lua:355 #1',
      { kind: 'integer' },
    )
  }
  /** Return Graphics format. */
  public GetFormat(formatName: string): number {
    return checkSdkReturn(
      this.native.GetFormat(formatName),
      'Graphics:GetFormat .emmylua/Graphics.d.lua:359 #1',
      { kind: 'integer' },
    )
  }
  /** Return Graphics maximum bones. */
  public GetMaxBones(): number {
    return checkSdkReturn(
      this.native.GetMaxBones(),
      'Graphics:GetMaxBones .emmylua/Graphics.d.lua:362 #1',
      { kind: 'integer' },
    )
  }
  /** Set Graphics window position XY. */
  public SetWindowPositionXY(x: number, y: number): void {
    const [result] = this.native.SetWindowPosition(x, y)
    checkSdkReturn(result, 'Graphics:SetWindowPosition .emmylua/Graphics.d.lua:63 #1', {
      kind: 'nil',
    })
  }

  /** Set Graphics mode by width. */
  public SetModeByWidth(width: number, height: number): boolean {
    return checkSdkReturn(
      this.native.SetMode(width, height),
      'Graphics:SetMode .emmylua/Graphics.d.lua:82 #1',
      { kind: 'boolean' },
    )
  }

  /** Precache shaders by deserializer on Graphics using source. */
  public PrecacheShadersByDeserializer(source: Deserializer): void {
    const [result] = this.native.PrecacheShaders(source.native)
    checkSdkReturn(result, 'Graphics:PrecacheShaders .emmylua/Graphics.d.lua:145 #1', {
      kind: 'nil',
    })
  }
  /** Return Graphics external window. */
  public GetExternalWindow(): CloudValue {
    return CloudValue.wrap(
      checkSdkReturn(
        this.native.GetExternalWindow(),
        'Graphics:GetExternalWindow .emmylua/Graphics.d.lua:162 #1',
        { kind: 'any' },
      ),
    )
  }
}
/** 读取显示尺寸和图形设备状态，配置显示模式。 */
export type Graphics = GraphicsInstance
/** 读取显示尺寸和图形设备状态，配置显示模式。 */
export const graphics: Graphics = GraphicsInstance.wrap(Raw.graphics)

/**
 * 控制引擎主循环、帧率和退出流程。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class EngineInstance {
  /** @internal */
  public readonly native: Raw.Engine
  private constructor(value: Raw.Engine) {
    this.native = value
  }
  /** @internal */
  public static wrap(value: Raw.Engine): EngineInstance {
    return new EngineInstance(value)
  }
  /** The Engine minimum fps. */
  public get minFps(): number {
    return this.native.minFps
  }
  /** Set the Engine minimum fps. */
  public set minFps(value: number) {
    this.native.minFps = value
  }
  /** The Engine maximum fps. */
  public get maxFps(): number {
    return this.native.maxFps
  }
  /** Set the Engine maximum fps. */
  public set maxFps(value: number) {
    this.native.maxFps = value
  }
  /** The Engine maximum inactive fps. */
  public get maxInactiveFps(): number {
    return this.native.maxInactiveFps
  }
  /** Set the Engine maximum inactive fps. */
  public set maxInactiveFps(value: number) {
    this.native.maxInactiveFps = value
  }
  /** The Engine time step smoothing. */
  public get timeStepSmoothing(): number {
    return this.native.timeStepSmoothing
  }
  /** Set the Engine time step smoothing. */
  public set timeStepSmoothing(value: number) {
    this.native.timeStepSmoothing = value
  }
  /** Whether pause minimized is enabled for Engine. */
  public get pauseMinimized(): boolean {
    return this.native.pauseMinimized
  }
  /** Enable or disable pause minimized for Engine. */
  public set pauseMinimized(value: boolean) {
    this.native.pauseMinimized = value
  }
  /** 是否自动退出。 */
  public get autoExit(): boolean {
    return this.native.autoExit
  }
  /** Enable or disable auto exit for Engine. */
  public set autoExit(value: boolean) {
    this.native.autoExit = value
  }
  /** 是否已完成初始化。 */
  public get initialized(): boolean {
    return this.native.initialized
  }
  /** 是否正在退出。 */
  public get exiting(): boolean {
    return this.native.exiting
  }
  /** 是否以无头模式运行。 */
  public get headless(): boolean {
    return this.native.headless
  }
  /** Run frame on Engine. */
  public RunFrame(): void {
    const [result] = this.native.RunFrame()
    checkSdkReturn(result, 'Engine:RunFrame .emmylua/Engine.d.lua:17 #1', {
      kind: 'nil',
    })
  }
  /** Create Engine console. */
  public CreateConsole(): Console {
    return ConsoleInstance.wrap(
      checkSdkReturn(
        this.native.CreateConsole(),
        'Engine:CreateConsole .emmylua/Engine.d.lua:20 #1',
        { kind: 'Console', classes: ['Console'] },
      ),
    )
  }
  /** Set Engine minimum fps. */
  public SetMinFps(fps: number): void {
    const [result] = this.native.SetMinFps(fps)
    checkSdkReturn(result, 'Engine:SetMinFps .emmylua/Engine.d.lua:27 #1', {
      kind: 'nil',
    })
  }
  /** Set Engine maximum fps. */
  public SetMaxFps(fps: number): void {
    const [result] = this.native.SetMaxFps(fps)
    checkSdkReturn(result, 'Engine:SetMaxFps .emmylua/Engine.d.lua:31 #1', {
      kind: 'nil',
    })
  }
  /** Set Engine maximum inactive fps. */
  public SetMaxInactiveFps(fps: number): void {
    const [result] = this.native.SetMaxInactiveFps(fps)
    checkSdkReturn(result, 'Engine:SetMaxInactiveFps .emmylua/Engine.d.lua:35 #1', { kind: 'nil' })
  }
  /** Set Engine time step smoothing. */
  public SetTimeStepSmoothing(frames: number): void {
    const [result] = this.native.SetTimeStepSmoothing(frames)
    checkSdkReturn(result, 'Engine:SetTimeStepSmoothing .emmylua/Engine.d.lua:39 #1', {
      kind: 'nil',
    })
  }
  /** Set Engine pause minimized. */
  public SetPauseMinimized(enable: boolean): void {
    const [result] = this.native.SetPauseMinimized(enable)
    checkSdkReturn(result, 'Engine:SetPauseMinimized .emmylua/Engine.d.lua:43 #1', { kind: 'nil' })
  }
  /** Set Engine auto exit. */
  public SetAutoExit(enable: boolean): void {
    const [result] = this.native.SetAutoExit(enable)
    checkSdkReturn(result, 'Engine:SetAutoExit .emmylua/Engine.d.lua:47 #1', { kind: 'nil' })
  }
  /** Exit on Engine. */
  public Exit(): void {
    const [result] = this.native.Exit()
    checkSdkReturn(result, 'Engine:Exit .emmylua/Engine.d.lua:50 #1', { kind: 'nil' })
  }
  /** Dump profiler on Engine. */
  public DumpProfiler(): void {
    const [result] = this.native.DumpProfiler()
    checkSdkReturn(result, 'Engine:DumpProfiler .emmylua/Engine.d.lua:53 #1', {
      kind: 'nil',
    })
  }
  /** Dump resources on Engine using dumpFileName. */
  public DumpResources(...options: [dumpFileName?: boolean]): void {
    const [result] = this.native.DumpResources(...options)
    checkSdkReturn(result, 'Engine:DumpResources .emmylua/Engine.d.lua:57 #1', { kind: 'nil' })
  }
  /** Dump memory on Engine. */
  public DumpMemory(): void {
    const [result] = this.native.DumpMemory()
    checkSdkReturn(result, 'Engine:DumpMemory .emmylua/Engine.d.lua:60 #1', {
      kind: 'nil',
    })
  }
  /** Begin Engine long task. */
  public BeginLongTask(): void {
    const [result] = this.native.BeginLongTask()
    checkSdkReturn(result, 'Engine:BeginLongTask .emmylua/Engine.d.lua:63 #1', { kind: 'nil' })
  }
  /** End Engine long task. */
  public EndLongTask(): void {
    const [result] = this.native.EndLongTask()
    checkSdkReturn(result, 'Engine:EndLongTask .emmylua/Engine.d.lua:66 #1', {
      kind: 'nil',
    })
  }
  /** Return Engine minimum fps. */
  public GetMinFps(): number {
    return checkSdkReturn(this.native.GetMinFps(), 'Engine:GetMinFps .emmylua/Engine.d.lua:69 #1', {
      kind: 'integer',
    })
  }
  /** Return Engine maximum fps. */
  public GetMaxFps(): number {
    return checkSdkReturn(this.native.GetMaxFps(), 'Engine:GetMaxFps .emmylua/Engine.d.lua:72 #1', {
      kind: 'integer',
    })
  }
  /** Return Engine maximum inactive fps. */
  public GetMaxInactiveFps(): number {
    return checkSdkReturn(
      this.native.GetMaxInactiveFps(),
      'Engine:GetMaxInactiveFps .emmylua/Engine.d.lua:75 #1',
      { kind: 'integer' },
    )
  }
  /** Return Engine time step smoothing. */
  public GetTimeStepSmoothing(): number {
    return checkSdkReturn(
      this.native.GetTimeStepSmoothing(),
      'Engine:GetTimeStepSmoothing .emmylua/Engine.d.lua:78 #1',
      { kind: 'integer' },
    )
  }
  /** Return Engine pause minimized. */
  public GetPauseMinimized(): boolean {
    return checkSdkReturn(
      this.native.GetPauseMinimized(),
      'Engine:GetPauseMinimized .emmylua/Engine.d.lua:81 #1',
      { kind: 'boolean' },
    )
  }
  /** Return Engine auto exit. */
  public GetAutoExit(): boolean {
    return checkSdkReturn(
      this.native.GetAutoExit(),
      'Engine:GetAutoExit .emmylua/Engine.d.lua:84 #1',
      { kind: 'boolean' },
    )
  }
  /** 判断是否已完成初始化。 */
  public IsInitialized(): boolean {
    return checkSdkReturn(
      this.native.IsInitialized(),
      'Engine:IsInitialized .emmylua/Engine.d.lua:87 #1',
      { kind: 'boolean' },
    )
  }
  /** 判断是否正在退出。 */
  public IsExiting(): boolean {
    return checkSdkReturn(this.native.IsExiting(), 'Engine:IsExiting .emmylua/Engine.d.lua:90 #1', {
      kind: 'boolean',
    })
  }
  /** 判断是否以无头模式运行。 */
  public IsHeadless(): boolean {
    return checkSdkReturn(
      this.native.IsHeadless(),
      'Engine:IsHeadless .emmylua/Engine.d.lua:93 #1',
      { kind: 'boolean' },
    )
  }
  /** Create Engine debug hud. */
  public CreateDebugHud(): DebugHud {
    return DebugHudInstance.wrap(
      checkSdkReturn(
        this.native.CreateDebugHud(),
        'Engine:CreateDebugHud .emmylua/Engine.d.lua:23 #1',
        { kind: 'DebugHud', classes: ['DebugHud'] },
      ),
    )
  }
}
/** 控制引擎主循环、帧率和退出流程。 */
export type Engine = EngineInstance
/** 控制引擎主循环、帧率和退出流程。 */
export const engine: Engine = EngineInstance.wrap(Raw.engine)

/**
 * 选择当前语言并按键查找本地化文本。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class LocalizationInstance {
  /** @internal */
  public readonly native: Raw.Localization
  private constructor(value: Raw.Localization) {
    this.native = value
  }
  /** @internal */
  public static wrap(value: Raw.Localization): LocalizationInstance {
    return new LocalizationInstance(value)
  }
  /** The Localization number of languages. */
  public get numLanguages(): number {
    return this.native.numLanguages
  }
  /** The Localization language index. */
  public get languageIndex(): number {
    return this.native.languageIndex
  }
  /** The Localization language. */
  public get language(): string {
    return this.native.language
  }
  /** Set the Localization language. */
  public set language(value: string) {
    this.native.language = value
  }
  /** Return Localization number of languages. */
  public GetNumLanguages(): number {
    return checkSdkReturn(
      this.native.GetNumLanguages(),
      'Localization:GetNumLanguages .emmylua/Localization.d.lua:11 #1',
      { kind: 'integer' },
    )
  }
  /** Return Localization language index. */
  public GetLanguageIndex(): number {
    return checkSdkReturn(
      this.native.GetLanguageIndex(),
      'Localization:GetLanguageIndex .emmylua/Localization.d.lua:14 #1',
      { kind: 'integer' },
    )
  }
  /** Return Localization language. */
  public GetLanguage(): string {
    return checkSdkReturn(
      this.native.GetLanguage(),
      'Localization:GetLanguage .emmylua/Localization.d.lua:21 #1',
      { kind: 'string' },
    )
  }
  /** Set Localization language. */
  public SetLanguage(language: string): void {
    const [result] = this.native.SetLanguage(language)
    checkSdkReturn(result, 'Localization:SetLanguage .emmylua/Localization.d.lua:29 #1', {
      kind: 'nil',
    })
  }
  /** 读取Localization 的数据。 */
  public Get(id: string): string {
    return checkSdkReturn(
      this.native.Get(id),
      'Localization:Get .emmylua/Localization.d.lua:37 #1',
      { kind: 'string' },
    )
  }
  /** Reset on Localization. */
  public Reset(): void {
    const [result] = this.native.Reset()
    checkSdkReturn(result, 'Localization:Reset .emmylua/Localization.d.lua:40 #1', {
      kind: 'nil',
    })
  }
  /** 从 JSON 数据恢复当前状态。 */
  public LoadJSON(source: JSONValue): void {
    const [result] = this.native.LoadJSON(source.native)
    checkSdkReturn(result, 'Localization:LoadJSON .emmylua/Localization.d.lua:44 #1', {
      kind: 'nil',
    })
  }
  /** Load Localization JSON file. */
  public LoadJSONFile(name: string): void {
    const [result] = this.native.LoadJSONFile(name)
    checkSdkReturn(result, 'Localization:LoadJSONFile .emmylua/Localization.d.lua:48 #1', {
      kind: 'nil',
    })
  }
  /** Set Localization user pref path. */
  public SetUserPrefPath(path: string): void {
    const [result] = this.native.SetUserPrefPath(path)
    checkSdkReturn(result, 'Localization:SetUserPrefPath .emmylua/Localization.d.lua:52 #1', {
      kind: 'nil',
    })
  }
  /** Read user pref language from Localization. */
  public ReadUserPrefLanguage(): string {
    return checkSdkReturn(
      this.native.ReadUserPrefLanguage(),
      'Localization:ReadUserPrefLanguage .emmylua/Localization.d.lua:55 #1',
      { kind: 'string' },
    )
  }
  /** Save Localization user pref language. */
  public SaveUserPrefLanguage(language: string): void {
    const [result] = this.native.SaveUserPrefLanguage(language)
    checkSdkReturn(result, 'Localization:SaveUserPrefLanguage .emmylua/Localization.d.lua:59 #1', {
      kind: 'nil',
    })
  }
  /** Return Localization system language. */
  public GetSystemLanguage(): string {
    return checkSdkReturn(
      this.native.GetSystemLanguage(),
      'Localization:GetSystemLanguage .emmylua/Localization.d.lua:62 #1',
      { kind: 'string' },
    )
  }
  /** Match language on Localization using lang. */
  public MatchLanguage(lang: string): string {
    return checkSdkReturn(
      this.native.MatchLanguage(lang),
      'Localization:MatchLanguage .emmylua/Localization.d.lua:66 #1',
      { kind: 'string' },
    )
  }
  /** Return Localization language index by language. */
  public GetLanguageIndexByLanguage(language: string): number {
    return checkSdkReturn(
      this.native.GetLanguageIndex(language),
      'Localization:GetLanguageIndex .emmylua/Localization.d.lua:18 #1',
      { kind: 'integer' },
    )
  }

  /** Return Localization language by index. */
  public GetLanguageByIndex(index: number): string {
    return checkSdkReturn(
      this.native.GetLanguage(index),
      'Localization:GetLanguage .emmylua/Localization.d.lua:25 #1',
      { kind: 'string' },
    )
  }

  /** Set Localization language by index. */
  public SetLanguageByIndex(index: number): void {
    const [result] = this.native.SetLanguage(index)
    checkSdkReturn(result, 'Localization:SetLanguage .emmylua/Localization.d.lua:33 #1', {
      kind: 'nil',
    })
  }

  /** Match language by available langs on Localization using lang, availableLangs. */
  public MatchLanguageByAvailableLangs(lang: string, availableLangs: string): string {
    return checkSdkReturn(
      this.native.MatchLanguage(lang, availableLangs),
      'Localization:MatchLanguage .emmylua/Localization.d.lua:71 #1',
      { kind: 'string' },
    )
  }
}
/** 选择当前语言并按键查找本地化文本。 */
export type Localization = LocalizationInstance
/** 选择当前语言并按键查找本地化文本。 */
export const localization: Localization = LocalizationInstance.wrap(Raw.localization)

/**
 * 管理网络连接、消息发送和远程事件。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class NetworkInstance {
  /** @internal */
  public readonly native: Raw.Network
  private constructor(value: Raw.Network) {
    this.native = value
  }
  /** @internal */
  public static wrap(value: Raw.Network): NetworkInstance {
    return new NetworkInstance(value)
  }
  /** The Network update fps. */
  public get updateFps(): number {
    return this.native.updateFps
  }
  /** Set the Network update fps. */
  public set updateFps(value: number) {
    this.native.updateFps = value
  }
  /** The Network simulated latency. */
  public get simulatedLatency(): number {
    return this.native.simulatedLatency
  }
  /** Set the Network simulated latency. */
  public set simulatedLatency(value: number) {
    this.native.simulatedLatency = value
  }
  /** The Network simulated packet loss. */
  public get simulatedPacketLoss(): number {
    return this.native.simulatedPacketLoss
  }
  /** Set the Network simulated packet loss. */
  public set simulatedPacketLoss(value: number) {
    this.native.simulatedPacketLoss = value
  }
  /** The Network client connection timeout. */
  public get clientConnectionTimeout(): number {
    return this.native.clientConnectionTimeout
  }
  /** Set the Network client connection timeout. */
  public set clientConnectionTimeout(value: number) {
    this.native.clientConnectionTimeout = value
  }
  /** The Network server connection timeout. */
  public get serverConnectionTimeout(): number {
    return this.native.serverConnectionTimeout
  }
  /** Set the Network server connection timeout. */
  public set serverConnectionTimeout(value: number) {
    this.native.serverConnectionTimeout = value
  }
  /** The Network paused timeout. */
  public get pausedTimeout(): number {
    return this.native.pausedTimeout
  }
  /** Set the Network paused timeout. */
  public set pausedTimeout(value: number) {
    this.native.pausedTimeout = value
  }
  /** Whether replicate removal on detach is enabled for Network. */
  public get replicateRemovalOnDetach(): boolean {
    return this.native.replicateRemovalOnDetach
  }
  /** Enable or disable replicate removal on detach for Network. */
  public set replicateRemovalOnDetach(value: boolean) {
    this.native.replicateRemovalOnDetach = value
  }
  /** 是否正在运行服务器。 */
  public get serverRunning(): boolean {
    return this.native.serverRunning
  }
  /** The Network package cache dir. */
  public get packageCacheDir(): string {
    return this.native.packageCacheDir
  }
  /** Set the Network package cache dir. */
  public set packageCacheDir(value: string) {
    this.native.packageCacheDir = value
  }
  /** 断开当前网络连接。 */
  public Disconnect(...options: [waitMSec?: number]): void {
    const [result] = this.native.Disconnect(...options)
    checkSdkReturn(result, 'Network:Disconnect .emmylua/Network.d.lua:34 #1', { kind: 'nil' })
  }
  /**
   * Start Network server.
   * @param port - unsigned short
   */
  public StartServer(port: number): boolean {
    return checkSdkReturn(
      this.native.StartServer(port),
      'Network:StartServer .emmylua/Network.d.lua:38 #1',
      { kind: 'boolean' },
    )
  }
  /**
   * Start Network server with transport.
   * @param port - unsigned short
   */
  public StartServerWithTransport(port: number, protocol: number): boolean {
    return checkSdkReturn(
      this.native.StartServerWithTransport(port, protocol),
      'Network:StartServerWithTransport .emmylua/Network.d.lua:43 #1',
      { kind: 'boolean' },
    )
  }
  /**
   * Add Network server transport.
   * @param port - unsigned short
   */
  public AddServerTransport(port: number, protocol: number): boolean {
    return checkSdkReturn(
      this.native.AddServerTransport(port, protocol),
      'Network:AddServerTransport .emmylua/Network.d.lua:48 #1',
      { kind: 'boolean' },
    )
  }
  /** Stop Network server transport. */
  public StopServerTransport(protocol: number): boolean {
    return checkSdkReturn(
      this.native.StopServerTransport(protocol),
      'Network:StopServerTransport .emmylua/Network.d.lua:52 #1',
      { kind: 'boolean' },
    )
  }
  /** Stop Network server. */
  public StopServer(): void {
    const [result] = this.native.StopServer()
    checkSdkReturn(result, 'Network:StopServer .emmylua/Network.d.lua:55 #1', {
      kind: 'nil',
    })
  }
  /** Return Network transport protocol. */
  public GetTransportProtocol(): number {
    return checkSdkReturn(
      this.native.GetTransportProtocol(),
      'Network:GetTransportProtocol .emmylua/Network.d.lua:58 #1',
      { kind: 'integer' },
    )
  }
  /** Return Network server transport protocols. */
  public GetServerTransportProtocols(): ReadonlyArray<number> {
    return checkSdkReturn(
      this.native.GetServerTransportProtocols(),
      'Network:GetServerTransportProtocols .emmylua/Network.d.lua:61 #1',
      { kind: 'array', element: { kind: 'integer' } },
    )
  }
  /** Check whether Network is server transport running. */
  public IsServerTransportRunning(protocol: number): boolean {
    return checkSdkReturn(
      this.native.IsServerTransportRunning(protocol),
      'Network:IsServerTransportRunning .emmylua/Network.d.lua:65 #1',
      { kind: 'boolean' },
    )
  }
  /** Set Network preferred transport. */
  public SetPreferredTransport(protocol: number): void {
    const [result] = this.native.SetPreferredTransport(protocol)
    checkSdkReturn(result, 'Network:SetPreferredTransport .emmylua/Network.d.lua:69 #1', {
      kind: 'nil',
    })
  }
  /** Broadcast Network message. */
  public BroadcastMessage(
    msgID: number,
    reliable: boolean,
    inOrder: boolean,
    msg: VectorBuffer,
    ...options: [contentID?: number]
  ): void {
    const [result] = this.native.BroadcastMessage(msgID, reliable, inOrder, msg.native, ...options)
    checkSdkReturn(result, 'Network:BroadcastMessage .emmylua/Network.d.lua:77 #1', { kind: 'nil' })
  }
  /** Set Network update fps. */
  public SetUpdateFps(fps: number): void {
    const [result] = this.native.SetUpdateFps(fps)
    checkSdkReturn(result, 'Network:SetUpdateFps .emmylua/Network.d.lua:121 #1', { kind: 'nil' })
  }
  /** Set Network simulated latency. */
  public SetSimulatedLatency(ms: number): void {
    const [result] = this.native.SetSimulatedLatency(ms)
    checkSdkReturn(result, 'Network:SetSimulatedLatency .emmylua/Network.d.lua:125 #1', {
      kind: 'nil',
    })
  }
  /** Set Network simulated packet loss. */
  public SetSimulatedPacketLoss(loss: number): void {
    const [result] = this.native.SetSimulatedPacketLoss(loss)
    checkSdkReturn(result, 'Network:SetSimulatedPacketLoss .emmylua/Network.d.lua:129 #1', {
      kind: 'nil',
    })
  }
  /** Set Network client connection timeout. */
  public SetClientConnectionTimeout(timeoutMs: number): void {
    const [result] = this.native.SetClientConnectionTimeout(timeoutMs)
    checkSdkReturn(result, 'Network:SetClientConnectionTimeout .emmylua/Network.d.lua:133 #1', {
      kind: 'nil',
    })
  }
  /** Return Network client connection timeout. */
  public GetClientConnectionTimeout(): number {
    return checkSdkReturn(
      this.native.GetClientConnectionTimeout(),
      'Network:GetClientConnectionTimeout .emmylua/Network.d.lua:136 #1',
      { kind: 'integer' },
    )
  }
  /** Set Network server connection timeout. */
  public SetServerConnectionTimeout(timeoutMs: number): void {
    const [result] = this.native.SetServerConnectionTimeout(timeoutMs)
    checkSdkReturn(result, 'Network:SetServerConnectionTimeout .emmylua/Network.d.lua:140 #1', {
      kind: 'nil',
    })
  }
  /** Return Network server connection timeout. */
  public GetServerConnectionTimeout(): number {
    return checkSdkReturn(
      this.native.GetServerConnectionTimeout(),
      'Network:GetServerConnectionTimeout .emmylua/Network.d.lua:143 #1',
      { kind: 'integer' },
    )
  }
  /** Set Network paused timeout. */
  public SetPausedTimeout(timeoutMs: number): void {
    const [result] = this.native.SetPausedTimeout(timeoutMs)
    checkSdkReturn(result, 'Network:SetPausedTimeout .emmylua/Network.d.lua:147 #1', {
      kind: 'nil',
    })
  }
  /** Return Network paused timeout. */
  public GetPausedTimeout(): number {
    return checkSdkReturn(
      this.native.GetPausedTimeout(),
      'Network:GetPausedTimeout .emmylua/Network.d.lua:150 #1',
      { kind: 'integer' },
    )
  }
  /**
   * Replicate node/component removal as soon as the object leaves the scene, even if Lua still references it.
   * Default false (legacy: removal is sent only after the object is destroyed). Enable on both server and client.
   */
  public SetReplicateRemovalOnDetach(enable: boolean): void {
    const [result] = this.native.SetReplicateRemovalOnDetach(enable)
    checkSdkReturn(result, 'Network:SetReplicateRemovalOnDetach .emmylua/Network.d.lua:156 #1', {
      kind: 'nil',
    })
  }
  /** Return whether node/component removal is replicated as soon as the object leaves the scene. */
  public GetReplicateRemovalOnDetach(): boolean {
    return checkSdkReturn(
      this.native.GetReplicateRemovalOnDetach(),
      'Network:GetReplicateRemovalOnDetach .emmylua/Network.d.lua:160 #1',
      { kind: 'boolean' },
    )
  }
  /** Register Network remote event. */
  public RegisterRemoteEvent(eventType: string): void {
    const [result] = this.native.RegisterRemoteEvent(eventType)
    checkSdkReturn(result, 'Network:RegisterRemoteEvent .emmylua/Network.d.lua:168 #1', {
      kind: 'nil',
    })
  }
  /** Unregister Network remote event. */
  public UnregisterRemoteEvent(eventType: string): void {
    const [result] = this.native.UnregisterRemoteEvent(eventType)
    checkSdkReturn(result, 'Network:UnregisterRemoteEvent .emmylua/Network.d.lua:176 #1', {
      kind: 'nil',
    })
  }
  /** Unregister Network all remote events. */
  public UnregisterAllRemoteEvents(): void {
    const [result] = this.native.UnregisterAllRemoteEvents()
    checkSdkReturn(result, 'Network:UnregisterAllRemoteEvents .emmylua/Network.d.lua:179 #1', {
      kind: 'nil',
    })
  }
  /** Set Network package cache dir. */
  public SetPackageCacheDir(path: string): void {
    const [result] = this.native.SetPackageCacheDir(path)
    checkSdkReturn(result, 'Network:SetPackageCacheDir .emmylua/Network.d.lua:183 #1', {
      kind: 'nil',
    })
  }
  /** Return Network update fps. */
  public GetUpdateFps(): number {
    return checkSdkReturn(
      this.native.GetUpdateFps(),
      'Network:GetUpdateFps .emmylua/Network.d.lua:197 #1',
      { kind: 'integer' },
    )
  }
  /** Return Network simulated latency. */
  public GetSimulatedLatency(): number {
    return checkSdkReturn(
      this.native.GetSimulatedLatency(),
      'Network:GetSimulatedLatency .emmylua/Network.d.lua:200 #1',
      { kind: 'integer' },
    )
  }
  /** Return Network simulated packet loss. */
  public GetSimulatedPacketLoss(): number {
    return checkSdkReturn(
      this.native.GetSimulatedPacketLoss(),
      'Network:GetSimulatedPacketLoss .emmylua/Network.d.lua:203 #1',
      { kind: 'number' },
    )
  }
  /** Check whether Network is reconnect session. */
  public IsReconnectSession(): boolean {
    return checkSdkReturn(
      this.native.IsReconnectSession(),
      'Network:IsReconnectSession .emmylua/Network.d.lua:209 #1',
      { kind: 'boolean' },
    )
  }
  /** Return Network session id. */
  public GetSessionId(): string {
    return checkSdkReturn(
      this.native.GetSessionId(),
      'Network:GetSessionId .emmylua/Network.d.lua:212 #1',
      { kind: 'string' },
    )
  }
  /** 判断是否正在运行服务器。 */
  public IsServerRunning(): boolean {
    return checkSdkReturn(
      this.native.IsServerRunning(),
      'Network:IsServerRunning .emmylua/Network.d.lua:215 #1',
      { kind: 'boolean' },
    )
  }
  /** Return Network package cache dir. */
  public GetPackageCacheDir(): string {
    return checkSdkReturn(
      this.native.GetPackageCacheDir(),
      'Network:GetPackageCacheDir .emmylua/Network.d.lua:222 #1',
      { kind: 'string' },
    )
  }
  /** Set Network password. */
  public SetPassword(password: string): void {
    const [result] = this.native.SetPassword(password)
    checkSdkReturn(result, 'Network:SetPassword .emmylua/Network.d.lua:229 #1', { kind: 'nil' })
  }
  /** Start Network NAT client. */
  public StartNATClient(): void {
    const [result] = this.native.StartNATClient()
    checkSdkReturn(result, 'Network:StartNATClient .emmylua/Network.d.lua:232 #1', { kind: 'nil' })
  }
  /** Return Network GUID. */
  public GetGUID(): string {
    return checkSdkReturn(this.native.GetGUID(), 'Network:GetGUID .emmylua/Network.d.lua:235 #1', {
      kind: 'string',
    })
  }
  /** 在指定端口查找可用的网络主机。 */
  public DiscoverHosts(port: number): void {
    const [result] = this.native.DiscoverHosts(port)
    checkSdkReturn(result, 'Network:DiscoverHosts .emmylua/Network.d.lua:239 #1', { kind: 'nil' })
  }
  /**
   * Set Network NAT server info.
   * @param port - unsigned short
   */
  public SetNATServerInfo(address: string, port: number): void {
    const [result] = this.native.SetNATServerInfo(address, port)
    checkSdkReturn(result, 'Network:SetNATServerInfo .emmylua/Network.d.lua:248 #1', {
      kind: 'nil',
    })
  }
  /** The Network server connection. */
  public get serverConnection(): Connection {
    return ConnectionInstance.wrap(this.native.serverConnection)
  }
  /** Send Network package to clients. */
  public SendPackageToClients(scene: Scene, packageValue: PackageFile): void {
    const [result] = this.native.SendPackageToClients(scene.native, packageValue.native)
    checkSdkReturn(result, 'Network:SendPackageToClients .emmylua/Network.d.lua:188 #1', {
      kind: 'nil',
    })
  }
  /** Make Network http request. */
  public MakeHttpRequest(
    url: string,
    ...options: [verb?: string, headers?: ReadonlyArray<string>]
  ): HttpRequest {
    return HttpRequestInstance.wrap(
      checkSdkReturn(
        this.native.MakeHttpRequest(url, ...options),
        'Network:MakeHttpRequest .emmylua/Network.d.lua:194 #1',
        { kind: 'HttpRequest', classes: ['HttpRequest'] },
      ),
    )
  }
  /** Return Network server connection. */
  public GetServerConnection(): Connection {
    return ConnectionInstance.wrap(
      checkSdkReturn(
        this.native.GetServerConnection(),
        'Network:GetServerConnection .emmylua/Network.d.lua:206 #1',
        { kind: 'Connection', classes: ['Connection'] },
      ),
    )
  }
  /** Return Network client connections. */
  public GetClientConnections(): ReadonlyArray<Connection> {
    return checkSdkReturn(
      this.native.GetClientConnections(),
      'Network:GetClientConnections .emmylua/Network.d.lua:225 #1',
      { kind: 'array', element: { kind: 'Connection', classes: ['Connection'] } },
    ).map((v) => ConnectionInstance.wrap(v))
  }
  /** Set Network discovery beacon. */
  public SetDiscoveryBeacon(data: VariantMap): void {
    const [result] = this.native.SetDiscoveryBeacon(data.native)
    checkSdkReturn(result, 'Network:SetDiscoveryBeacon .emmylua/Network.d.lua:243 #1', {
      kind: 'nil',
    })
  }
  /**
   * 使用指定的连接参数连接到远端。
   * @param args - port — unsigned short
   */
  public Connect(...args: [address: string, port: number]): boolean
  /**
   * 使用指定的连接参数连接到远端。
   * @param args - port — unsigned short
   */
  public Connect(...args: [address: string, port: number, scene: Scene]): boolean
  /**
   * 使用指定的连接参数连接到远端。
   * @param args - port — unsigned short
   */
  public Connect(
    ...args: [address: string, port: number, scene: Scene, identity: VariantMap]
  ): boolean
  public Connect(
    address: string,
    port: number,
    ...options: [] | [scene: Scene] | [scene: Scene, identity: VariantMap]
  ): boolean {
    switch (options.length) {
      case 0: {
        return checkSdkReturn(
          this.native.Connect(address, port),
          'Network:Connect .emmylua/Network.d.lua:22 #1',
          { kind: 'boolean' },
        )
      }
      case 1: {
        const [scene] = options
        return checkSdkReturn(
          this.native.Connect(address, port, scene.native),
          'Network:Connect .emmylua/Network.d.lua:22 #1',
          { kind: 'boolean' },
        )
      }
      case 2: {
        const [scene, identity] = options
        return checkSdkReturn(
          this.native.Connect(address, port, scene.native, identity.native),
          'Network:Connect .emmylua/Network.d.lua:22 #1',
          { kind: 'boolean' },
        )
      }
    }
  }

  /**
   * Connect with transport on Network using address, port, scene, protocol.
   * @param args - port — unsigned short
   */
  public ConnectWithTransport(
    ...args: [address: string, port: number, scene: Scene, protocol: number]
  ): boolean
  /**
   * Connect with transport on Network using address, port, scene, protocol, identity.
   * @param args - port — unsigned short
   */
  public ConnectWithTransport(
    ...args: [address: string, port: number, scene: Scene, protocol: number, identity: VariantMap]
  ): boolean
  public ConnectWithTransport(
    address: string,
    port: number,
    scene: Scene,
    protocol: number,
    ...options: [] | [identity: VariantMap]
  ): boolean {
    switch (options.length) {
      case 0: {
        return checkSdkReturn(
          this.native.ConnectWithTransport(address, port, scene.native, protocol),
          'Network:ConnectWithTransport .emmylua/Network.d.lua:30 #1',
          { kind: 'boolean' },
        )
      }
      case 1: {
        const [identity] = options
        return checkSdkReturn(
          this.native.ConnectWithTransport(address, port, scene.native, protocol, identity.native),
          'Network:ConnectWithTransport .emmylua/Network.d.lua:30 #1',
          { kind: 'boolean' },
        )
      }
    }
  }

  /** Broadcast Network remote event. */
  public BroadcastRemoteEvent(...args: [eventType: string, inOrder: boolean]): void
  /** Broadcast Network remote event. */
  public BroadcastRemoteEvent(
    ...args: [eventType: string, inOrder: boolean, eventData: VariantMap]
  ): void
  public BroadcastRemoteEvent(
    eventType: string,
    inOrder: boolean,
    ...options: [] | [eventData: VariantMap]
  ): void {
    switch (options.length) {
      case 0: {
        const [result] = this.native.BroadcastRemoteEvent(eventType, inOrder)
        checkSdkReturn(result, 'Network:BroadcastRemoteEvent .emmylua/Network.d.lua:89 #1', {
          kind: 'nil',
        })
        return
      }
      case 1: {
        const [eventData] = options
        const [result] = this.native.BroadcastRemoteEvent(eventType, inOrder, eventData.native)
        checkSdkReturn(result, 'Network:BroadcastRemoteEvent .emmylua/Network.d.lua:89 #1', {
          kind: 'nil',
        })
        return
      }
    }
  }

  /** Broadcast Network remote event by scene. */
  public BroadcastRemoteEventByScene(
    ...args: [scene: Scene, eventType: string, inOrder: boolean]
  ): void
  /** Broadcast Network remote event by scene. */
  public BroadcastRemoteEventByScene(
    ...args: [scene: Scene, eventType: string, inOrder: boolean, eventData: VariantMap]
  ): void
  public BroadcastRemoteEventByScene(
    scene: Scene,
    eventType: string,
    inOrder: boolean,
    ...options: [] | [eventData: VariantMap]
  ): void {
    switch (options.length) {
      case 0: {
        const [result] = this.native.BroadcastRemoteEvent(scene.native, eventType, inOrder)
        checkSdkReturn(result, 'Network:BroadcastRemoteEvent .emmylua/Network.d.lua:103 #1', {
          kind: 'nil',
        })
        return
      }
      case 1: {
        const [eventData] = options
        const [result] = this.native.BroadcastRemoteEvent(
          scene.native,
          eventType,
          inOrder,
          eventData.native,
        )
        checkSdkReturn(result, 'Network:BroadcastRemoteEvent .emmylua/Network.d.lua:103 #1', {
          kind: 'nil',
        })
        return
      }
    }
  }
  /** Broadcast Network remote event by scene hash. */
  public BroadcastRemoteEventBySceneHash(
    scene: Scene,
    eventType: ApiMath.StringHash,
    inOrder: boolean,
    eventData?: VariantMap,
  ): void {
    const [result] = this.native.BroadcastRemoteEvent(
      scene.native,
      eventType.native,
      inOrder,
      eventData?.native,
    )
    checkSdkReturn(result, 'Network:BroadcastRemoteEvent .emmylua/Network.d.lua:96 #1', {
      kind: 'nil',
    })
  }

  /** Broadcast Network remote event by node. */
  public BroadcastRemoteEventByNode(
    ...args: [node: Node, eventType: string, inOrder: boolean]
  ): void
  /** Broadcast Network remote event by node. */
  public BroadcastRemoteEventByNode(
    ...args: [node: Node, eventType: string, inOrder: boolean, eventData: VariantMap]
  ): void
  public BroadcastRemoteEventByNode(
    node: Node,
    eventType: string,
    inOrder: boolean,
    ...options: [] | [eventData: VariantMap]
  ): void {
    switch (options.length) {
      case 0: {
        const [result] = this.native.BroadcastRemoteEvent(node.native, eventType, inOrder)
        checkSdkReturn(result, 'Network:BroadcastRemoteEvent .emmylua/Network.d.lua:117 #1', {
          kind: 'nil',
        })
        return
      }
      case 1: {
        const [eventData] = options
        const [result] = this.native.BroadcastRemoteEvent(
          node.native,
          eventType,
          inOrder,
          eventData.native,
        )
        checkSdkReturn(result, 'Network:BroadcastRemoteEvent .emmylua/Network.d.lua:117 #1', {
          kind: 'nil',
        })
        return
      }
    }
  }
  /** Broadcast Network remote event by node hash. */
  public BroadcastRemoteEventByNodeHash(
    node: Node,
    eventType: ApiMath.StringHash,
    inOrder: boolean,
    eventData?: VariantMap,
  ): void {
    const [result] = this.native.BroadcastRemoteEvent(
      node.native,
      eventType.native,
      inOrder,
      eventData?.native,
    )
    checkSdkReturn(result, 'Network:BroadcastRemoteEvent .emmylua/Network.d.lua:110 #1', {
      kind: 'nil',
    })
  }

  /** Check Network remote event. */
  public CheckRemoteEvent(eventType: string): boolean {
    return checkSdkReturn(
      this.native.CheckRemoteEvent(eventType),
      'Network:CheckRemoteEvent .emmylua/Network.d.lua:219 #1',
      { kind: 'boolean' },
    )
  }

  /** Attempt NAT punchtrough on Network using guid. */
  public AttemptNATPunchtrough(...args: [guid: string]): void
  /** Attempt NAT punchtrough on Network using guid, scene. */
  public AttemptNATPunchtrough(...args: [guid: string, scene: Scene]): void
  /** Attempt NAT punchtrough on Network using guid, scene, identity. */
  public AttemptNATPunchtrough(...args: [guid: string, scene: Scene, identity: VariantMap]): void
  public AttemptNATPunchtrough(
    guid: string,
    ...options: [] | [scene: Scene] | [scene: Scene, identity: VariantMap]
  ): void {
    switch (options.length) {
      case 0: {
        const [result] = this.native.AttemptNATPunchtrough(guid)
        checkSdkReturn(result, 'Network:AttemptNATPunchtrough .emmylua/Network.d.lua:254 #1', {
          kind: 'nil',
        })
        return
      }
      case 1: {
        const [scene] = options
        const [result] = this.native.AttemptNATPunchtrough(guid, scene.native)
        checkSdkReturn(result, 'Network:AttemptNATPunchtrough .emmylua/Network.d.lua:254 #1', {
          kind: 'nil',
        })
        return
      }
      case 2: {
        const [scene, identity] = options
        const [result] = this.native.AttemptNATPunchtrough(guid, scene.native, identity.native)
        checkSdkReturn(result, 'Network:AttemptNATPunchtrough .emmylua/Network.d.lua:254 #1', {
          kind: 'nil',
        })
        return
      }
    }
  }
  /** Broadcast Network remote event by hash. */
  public BroadcastRemoteEventByHash(
    eventType: ApiMath.StringHash,
    inOrder: boolean,
    eventData?: ApiResources.VariantMapInstance,
  ): void {
    const [result] = this.native.BroadcastRemoteEvent(eventType.native, inOrder, eventData?.native)
    checkSdkReturn(result, 'Network:BroadcastRemoteEvent .emmylua/Network.d.lua:83 #1', {
      kind: 'nil',
    })
  }
  /** Register Network remote event by hash. */
  public RegisterRemoteEventByHash(eventType: ApiMath.StringHash): void {
    const [result] = this.native.RegisterRemoteEvent(eventType.native)
    checkSdkReturn(result, 'Network:RegisterRemoteEvent .emmylua/Network.d.lua:164 #1', {
      kind: 'nil',
    })
  }
  /** Unregister Network remote event by hash. */
  public UnregisterRemoteEventByHash(eventType: ApiMath.StringHash): void {
    const [result] = this.native.UnregisterRemoteEvent(eventType.native)
    checkSdkReturn(result, 'Network:UnregisterRemoteEvent .emmylua/Network.d.lua:172 #1', {
      kind: 'nil',
    })
  }
}
/** 管理网络连接、消息发送和远程事件。 */
export type Network = NetworkInstance
/** 管理网络连接、消息发送和远程事件。 */
export const network: Network = NetworkInstance.wrap(Raw.network)

/**
 * 在引擎控制台查看日志并执行命令。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class ConsoleInstance {
  /** @internal */
  public readonly native: Raw.Console
  private constructor(value: Raw.Console) {
    this.native = value
  }
  /** @internal */
  public static wrap(value: Raw.Console): ConsoleInstance {
    return new ConsoleInstance(value)
  }
  /** The Console default style. */
  public get defaultStyle(): XMLFile {
    return XMLFileInstance.wrap(this.native.defaultStyle)
  }
  /** Set the Console default style. */
  public set defaultStyle(value: XMLFile) {
    this.native.defaultStyle = value.native
  }
  /** 可见状态。 */
  public get visible(): boolean {
    return this.native.visible
  }
  /** 设置可见状态。 */
  public set visible(value: boolean) {
    this.native.visible = value
  }
  /** Whether auto visible on error is enabled for Console. */
  public get autoVisibleOnError(): boolean {
    return this.native.autoVisibleOnError
  }
  /** Enable or disable auto visible on error for Console. */
  public set autoVisibleOnError(value: boolean) {
    this.native.autoVisibleOnError = value
  }
  /** The Console command interpreter. */
  public get commandInterpreter(): string {
    return this.native.commandInterpreter
  }
  /** Set the Console command interpreter. */
  public set commandInterpreter(value: string) {
    this.native.commandInterpreter = value
  }
  /** The Console number of buffered rows. */
  public get numBufferedRows(): number {
    return this.native.numBufferedRows
  }
  /** Set the Console number of buffered rows. */
  public set numBufferedRows(value: number) {
    this.native.numBufferedRows = value
  }
  /** The Console number of rows. */
  public get numRows(): number {
    return this.native.numRows
  }
  /** Set the Console number of rows. */
  public set numRows(value: number) {
    this.native.numRows = value
  }
  /** The Console number of history rows. */
  public get numHistoryRows(): number {
    return this.native.numHistoryRows
  }
  /** Set the Console number of history rows. */
  public set numHistoryRows(value: number) {
    this.native.numHistoryRows = value
  }
  /** The Console history position. */
  public get historyPosition(): number {
    return this.native.historyPosition
  }
  /** Whether focus on show is enabled for Console. */
  public get focusOnShow(): boolean {
    return this.native.focusOnShow
  }
  /** Enable or disable focus on show for Console. */
  public set focusOnShow(value: boolean) {
    this.native.focusOnShow = value
  }
  /** Set Console default style. */
  public SetDefaultStyle(style: XMLFile): void {
    const [result] = this.native.SetDefaultStyle(style.native)
    checkSdkReturn(result, 'Console:SetDefaultStyle .emmylua/Console.d.lua:21 #1', { kind: 'nil' })
  }
  /** 控制当前对象是否可见。 */
  public SetVisible(enable: boolean): void {
    const [result] = this.native.SetVisible(enable)
    checkSdkReturn(result, 'Console:SetVisible .emmylua/Console.d.lua:25 #1', { kind: 'nil' })
  }
  /** Toggle on Console. */
  public Toggle(): void {
    const [result] = this.native.Toggle()
    checkSdkReturn(result, 'Console:Toggle .emmylua/Console.d.lua:28 #1', {
      kind: 'nil',
    })
  }
  /** Set Console auto visible on error. */
  public SetAutoVisibleOnError(enable: boolean): void {
    const [result] = this.native.SetAutoVisibleOnError(enable)
    checkSdkReturn(result, 'Console:SetAutoVisibleOnError .emmylua/Console.d.lua:32 #1', {
      kind: 'nil',
    })
  }
  /** Set Console command interpreter. */
  public SetCommandInterpreter(interpreter: string): void {
    const [result] = this.native.SetCommandInterpreter(interpreter)
    checkSdkReturn(result, 'Console:SetCommandInterpreter .emmylua/Console.d.lua:36 #1', {
      kind: 'nil',
    })
  }
  /** Set Console number of buffered rows. */
  public SetNumBufferedRows(rows: number): void {
    const [result] = this.native.SetNumBufferedRows(rows)
    checkSdkReturn(result, 'Console:SetNumBufferedRows .emmylua/Console.d.lua:40 #1', {
      kind: 'nil',
    })
  }
  /** Set Console number of rows. */
  public SetNumRows(rows: number): void {
    const [result] = this.native.SetNumRows(rows)
    checkSdkReturn(result, 'Console:SetNumRows .emmylua/Console.d.lua:44 #1', { kind: 'nil' })
  }
  /** Set Console number of history rows. */
  public SetNumHistoryRows(rows: number): void {
    const [result] = this.native.SetNumHistoryRows(rows)
    checkSdkReturn(result, 'Console:SetNumHistoryRows .emmylua/Console.d.lua:48 #1', {
      kind: 'nil',
    })
  }
  /** Set Console focus on show. */
  public SetFocusOnShow(enable: boolean): void {
    const [result] = this.native.SetFocusOnShow(enable)
    checkSdkReturn(result, 'Console:SetFocusOnShow .emmylua/Console.d.lua:52 #1', { kind: 'nil' })
  }
  /** Add Console auto complete. */
  public AddAutoComplete(option: string): void {
    const [result] = this.native.AddAutoComplete(option)
    checkSdkReturn(result, 'Console:AddAutoComplete .emmylua/Console.d.lua:56 #1', { kind: 'nil' })
  }
  /** Remove Console auto complete. */
  public RemoveAutoComplete(option: string): void {
    const [result] = this.native.RemoveAutoComplete(option)
    checkSdkReturn(result, 'Console:RemoveAutoComplete .emmylua/Console.d.lua:60 #1', {
      kind: 'nil',
    })
  }
  /** Update Console elements. */
  public UpdateElements(): void {
    const [result] = this.native.UpdateElements()
    checkSdkReturn(result, 'Console:UpdateElements .emmylua/Console.d.lua:63 #1', { kind: 'nil' })
  }
  /** Return Console default style. */
  public GetDefaultStyle(): XMLFile {
    return XMLFileInstance.wrap(
      checkSdkReturn(
        this.native.GetDefaultStyle(),
        'Console:GetDefaultStyle .emmylua/Console.d.lua:66 #1',
        { kind: 'XMLFile', classes: ['XMLFile'] },
      ),
    )
  }
  /** 判断当前对象是否可见。 */
  public IsVisible(): boolean {
    return checkSdkReturn(
      this.native.IsVisible(),
      'Console:IsVisible .emmylua/Console.d.lua:78 #1',
      { kind: 'boolean' },
    )
  }
  /** Check whether Console is auto visible on error. */
  public IsAutoVisibleOnError(): boolean {
    return checkSdkReturn(
      this.native.IsAutoVisibleOnError(),
      'Console:IsAutoVisibleOnError .emmylua/Console.d.lua:81 #1',
      { kind: 'boolean' },
    )
  }
  /** Return Console command interpreter. */
  public GetCommandInterpreter(): string {
    return checkSdkReturn(
      this.native.GetCommandInterpreter(),
      'Console:GetCommandInterpreter .emmylua/Console.d.lua:84 #1',
      { kind: 'string' },
    )
  }
  /** Return Console number of buffered rows. */
  public GetNumBufferedRows(): number {
    return checkSdkReturn(
      this.native.GetNumBufferedRows(),
      'Console:GetNumBufferedRows .emmylua/Console.d.lua:87 #1',
      { kind: 'integer' },
    )
  }
  /** Return Console number of rows. */
  public GetNumRows(): number {
    return checkSdkReturn(
      this.native.GetNumRows(),
      'Console:GetNumRows .emmylua/Console.d.lua:90 #1',
      { kind: 'integer' },
    )
  }
  /** Copy Console selected rows. */
  public CopySelectedRows(): void {
    const [result] = this.native.CopySelectedRows()
    checkSdkReturn(result, 'Console:CopySelectedRows .emmylua/Console.d.lua:93 #1', { kind: 'nil' })
  }
  /** Return Console number of history rows. */
  public GetNumHistoryRows(): number {
    return checkSdkReturn(
      this.native.GetNumHistoryRows(),
      'Console:GetNumHistoryRows .emmylua/Console.d.lua:96 #1',
      { kind: 'integer' },
    )
  }
  /** Return Console history position. */
  public GetHistoryPosition(): number {
    return checkSdkReturn(
      this.native.GetHistoryPosition(),
      'Console:GetHistoryPosition .emmylua/Console.d.lua:99 #1',
      { kind: 'integer' },
    )
  }
  /** Return Console history row. */
  public GetHistoryRow(index: number): string {
    return checkSdkReturn(
      this.native.GetHistoryRow(index),
      'Console:GetHistoryRow .emmylua/Console.d.lua:103 #1',
      { kind: 'string' },
    )
  }
  /** Return Console focus on show. */
  public GetFocusOnShow(): boolean {
    return checkSdkReturn(
      this.native.GetFocusOnShow(),
      'Console:GetFocusOnShow .emmylua/Console.d.lua:106 #1',
      { kind: 'boolean' },
    )
  }
  /** The Console background. */
  public get background(): BorderImage {
    return BorderImageInstance.wrap(this.native.background)
  }

  /** The Console line edit. */
  public get lineEdit(): LineEdit {
    return LineEditInstance.wrap(this.native.lineEdit)
  }

  /** The Console close button. */
  public get closeButton(): Button {
    return ButtonInstance.wrap(this.native.closeButton)
  }

  /** Return Console background. */
  public GetBackground(): BorderImage {
    return BorderImageInstance.wrap(
      checkSdkReturn(
        this.native.GetBackground(),
        'Console:GetBackground .emmylua/Console.d.lua:69 #1',
        {
          kind: 'BorderImage',
          classes: [
            'BorderImage',
            'Button',
            'CheckBox',
            'Cursor',
            'DropDownList',
            'LineEdit',
            'Menu',
            'ProgressBar',
            'ScrollBar',
            'Slider',
            'View3D',
            'Window',
          ],
        },
      ),
    )
  }

  /** Return Console line edit. */
  public GetLineEdit(): LineEdit {
    return LineEditInstance.wrap(
      checkSdkReturn(
        this.native.GetLineEdit(),
        'Console:GetLineEdit .emmylua/Console.d.lua:72 #1',
        { kind: 'LineEdit', classes: ['LineEdit'] },
      ),
    )
  }

  /** Return Console close button. */
  public GetCloseButton(): Button {
    return ButtonInstance.wrap(
      checkSdkReturn(
        this.native.GetCloseButton(),
        'Console:GetCloseButton .emmylua/Console.d.lua:75 #1',
        { kind: 'Button', classes: ['Button', 'DropDownList', 'Menu'] },
      ),
    )
  }
}
/** 在引擎控制台查看日志并执行命令。 */
export type Console = ConsoleInstance
/** 在引擎控制台查看日志并执行命令。 */
export const console: Console = ConsoleInstance.wrap(Raw.console)

/**
 * 服务端云变量全局对象
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class ServerCloudInstance {
  /** @internal */
  public readonly native: Raw.ServerCloud
  private constructor(value: Raw.ServerCloud) {
    this.native = value
  }
  /** @internal */
  public static wrap(value: Raw.ServerCloud): ServerCloudInstance {
    return new ServerCloudInstance(value)
  }
  /** 当前地图名称 */
  public get mapName(): string {
    return this.native.mapName
  }
  /** 货币操作 */
  public get money(): ServerCloudMoney {
    return ServerCloudMoneyInstance.wrap(this.native.money)
  }
  /** 列表操作 */
  public get list(): ServerCloudList {
    return ServerCloudListInstance.wrap(this.native.list)
  }
  /** 道具操作 */
  public get item(): ServerCloudItem {
    return ServerCloudItemInstance.wrap(this.native.item)
  }
  /** 消息操作 */
  public get message(): ServerCloudMessage {
    return ServerCloudMessageInstance.wrap(this.native.message)
  }
  /** 配额计数器操作 */
  public get quota(): ServerCloudQuota {
    return ServerCloudQuotaInstance.wrap(this.native.quota)
  }
  /**
   * 批量读取（链式调用）
   * 单人: serverCloud:BatchGet(uid):Key("k1"):Key("k2"):Fetch(events)
   *   ok(scores, iscores, sscores)
   * 多人: serverCloud:BatchGet():Player(uid1):Player(uid2):Key("k1"):Fetch(events)
   *   ok(results)  -- results[i] = {userId, score, iscore, sscore}
   * @param options - userId — 用户 ID（传入则为单人模式，不传则需调用 Player()）
   */
  public BatchGet(...options: [userId?: number]): ServerCloudBatchGet {
    return ServerCloudBatchGetInstance.wrap(
      checkSdkReturn(
        this.native.BatchGet(...options),
        'ServerCloud:BatchGet .emmylua/ServerCloud.d.lua:437 #1',
        { kind: 'ServerCloudBatchGet', classes: ['ServerCloudBatchGet'] },
      ),
    )
  }
  /**
   * 批量写入（链式调用）
   * 用法: serverCloud:BatchSet(uid):Set("k",v):SetInt("k",n):Save("desc", events)
   * @param userId - 用户 ID
   */
  public BatchSet(userId: number): ServerCloudBatchSet {
    return ServerCloudBatchSetInstance.wrap(
      checkSdkReturn(
        this.native.BatchSet(userId),
        'ServerCloud:BatchSet .emmylua/ServerCloud.d.lua:443 #1',
        { kind: 'ServerCloudBatchSet', classes: ['ServerCloudBatchSet'] },
      ),
    )
  }
  /**
   * 创建事务提交对象（可混合多用户、多类型操作）
   * 用法: serverCloud:BatchCommit("desc"):ScoreSet(uid,"k",v):MoneyAdd(uid,"gold",100):Commit(events)
   * @param description - 操作描述
   */
  public BatchCommit(description: string): ServerCloudCommit {
    return ServerCloudCommitInstance.wrap(
      checkSdkReturn(
        this.native.BatchCommit(description),
        'ServerCloud:BatchCommit .emmylua/ServerCloud.d.lua:449 #1',
        { kind: 'ServerCloudCommit', classes: ['ServerCloudCommit'] },
      ),
    )
  }
  /**
   * 在帧末采集场景及附加数据，分块异步上传。返回任务标识或同步错误，最终结果由 listener 通知。
   * @param data - 随场景保存的附加数据，编码后上限为 1 MiB。
   * @param compress - 默认启用 LZ4 分块压缩。
   * @param blockSize - 内部块大小，范围为 4096 至 262144 字节。
   * @param slot - 1-32 个 ASCII 字母、数字或短横线
   */
  public SaveScene(
    target: CloudTarget,
    slot: string,
    scene: Scene,
    listener: SaveListener,
    data?: CloudValue,
    compress?: boolean,
    blockSize?: number,
  ): ArchiveTask {
    const options = sceneSaveOptions(data, compress, blockSize)
    const [taskId, error] = this.native.SaveScene(
      target.native,
      slot,
      scene.native,
      options,
      saveEvents(listener),
    )
    return {
      taskId: Option.fromUndefined(
        checkSdkReturn(taskId, 'ServerCloud:SaveScene .emmylua/ServerCloud.d.lua:384 #1', {
          kind: 'union',
          alternatives: [{ kind: 'string' }, { kind: 'nil' }],
        }),
      ),
      error: Option.fromUndefined(
        checkSdkReturn(error, 'ServerCloud:SaveScene .emmylua/ServerCloud.d.lua:385 #2', {
          kind: 'union',
          alternatives: [{ kind: 'string' }, { kind: 'nil' }],
        }),
      ),
    }
  }
  /** 异步加载指定槽位的场景。返回任务标识或同步错误，加载成功后通过 listener 交付新场景。 */
  public LoadScene(target: CloudTarget, slot: string, listener: LoadListener): ArchiveTask {
    const [taskId, error] = this.native.LoadScene(target.native, slot, {}, loadEvents(listener))
    return {
      taskId: Option.fromUndefined(
        checkSdkReturn(taskId, 'ServerCloud:LoadScene .emmylua/ServerCloud.d.lua:393 #1', {
          kind: 'union',
          alternatives: [{ kind: 'string' }, { kind: 'nil' }],
        }),
      ),
      error: Option.fromUndefined(
        checkSdkReturn(error, 'ServerCloud:LoadScene .emmylua/ServerCloud.d.lua:394 #2', {
          kind: 'union',
          alternatives: [{ kind: 'string' }, { kind: 'nil' }],
        }),
      ),
    }
  }
  /**
   * 单个读取
   * 回调签名: ok = function(scores, iscores, sscores)
   * @param userId - 用户 ID
   * @param key - 云变量 key
   * @param events - 回调表
   */
  public Get(userId: number, key: string, events: CloudListener): void {
    this.native.Get(userId, key, cloudEvents(events))
  }
  /**
   * 单个写入任意类型值
   * @param userId - 用户 ID
   * @param key - 云变量 key
   * @param value - 任意类型值
   * @param events - 回调表
   */
  public Set(userId: number, key: string, value: CloudValue, events?: CloudListener): void {
    if (events === undefined) {
      this.native.Set(userId, key, value.native)
      return
    }
    this.native.Set(userId, key, value.native, cloudEvents(events))
  }
  /**
   * 单个写入整数值
   * @param userId - 用户 ID
   * @param key - 云变量 key
   * @param value - 整数值
   * @param events - 回调表
   */
  public SetInt(userId: number, key: string, value: number, events?: CloudListener): void {
    if (events === undefined) {
      this.native.SetInt(userId, key, value)
      return
    }
    this.native.SetInt(userId, key, value, cloudEvents(events))
  }
  /**
   * 单个整数增量
   * @param userId - 用户 ID
   * @param key - 云变量 key
   * @param delta - 增量
   * @param events - 回调表
   */
  public Add(userId: number, key: string, delta: number, events?: CloudListener): void {
    if (events === undefined) {
      this.native.Add(userId, key, delta)
      return
    }
    this.native.Add(userId, key, delta, cloudEvents(events))
  }
  /**
   * 单个删除
   * @param userId - 用户 ID
   * @param key - 云变量 key
   * @param events - 回调表
   */
  public Delete(userId: number, key: string, events?: CloudListener): void {
    if (events === undefined) {
      this.native.Delete(userId, key)
      return
    }
    this.native.Delete(userId, key, cloudEvents(events))
  }
  /**
   * 从指定排名开始读取排行榜，起始位置从 0 计数。按默认降序返回。
   * @param key - 排序 key
   * @param start - 起始位置（1 开始）
   * @param count - 获取数量
   * @param events - 回调表
   */
  public GetRankList(
    key: string,
    start: number,
    count: number,
    events: QueryListener<ServerCloudRankItem>,
  ): void {
    this.native.GetRankList(key, start, count, queryEvents(events, readServerCloudRankItem))
  }
  /**
   * 从指定排名开始读取排行榜，起始位置从 0 计数。orderAsc 为 true 时按升序返回。
   * @param key - 排序 key
   * @param start - 起始位置（1 开始）
   * @param count - 获取数量
   * @param orderAsc - true 为升序排列，默认降序
   * @param events - 回调表
   */
  public GetOrderedRankList(
    key: string,
    start: number,
    count: number,
    orderAsc: boolean,
    events: CloudListener,
  ): void {
    this.native.GetRankList(key, start, count, orderAsc, cloudEvents(events))
  }
  /**
   * 获取用户排名
   * @param userId - 用户 ID
   * @param key - 排序 key
   */
  public GetUserRank(userId: number, key: string, events: CloudListener): void {
    this.native.GetUserRank(userId, key, cloudEvents(events))
  }
  /**
   * 获取排行榜总人数
   * @param key - 排序 key
   */
  public GetRankTotal(key: string, events: CloudListener): void {
    this.native.GetRankTotal(key, cloudEvents(events))
  }
  /**
   * 查询是否为老玩家
   * @param userId - 用户 ID
   */
  public IsOldPlayer(userId: number, events: CloudListener): void {
    this.native.IsOldPlayer(userId, cloudEvents(events))
  }
  /**
   * 搜索命名积分（已废弃）
   * @param key - key
   * @param nameSubstr - 名字子串
   * @param events - 回调表
   */
  public NameSearch(key: string, nameSubstr: string, events?: CloudListener): void {
    if (events === undefined) {
      this.native.NameSearch(key, nameSubstr)
      return
    }
    this.native.NameSearch(key, nameSubstr, cloudEvents(events))
  }
  /**
   * 检查名字是否存在（已废弃）
   * @param key - key
   * @param name - 名字
   * @param events - 回调表
   */
  public NameExist(key: string, name: string, events?: CloudListener): void {
    if (events === undefined) {
      this.native.NameExist(key, name)
      return
    }
    this.native.NameExist(key, name, cloudEvents(events))
  }
}
/** 服务端云变量全局对象 */
export type ServerCloud = ServerCloudInstance
/** 服务端云变量服务，按玩家或世界目标读写数据。 */
export const serverCloud: ServerCloud = ServerCloudInstance.wrap(Raw.serverCloud)

/**
 * 事务提交对象
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class ServerCloudCommitInstance {
  /** @internal */
  public readonly native: Raw.ServerCloudCommit
  private constructor(value: Raw.ServerCloudCommit) {
    this.native = value
  }
  /** @internal */
  public static wrap(value: Raw.ServerCloudCommit): ServerCloudCommitInstance {
    return new ServerCloudCommitInstance(value)
  }
  /**
   * 设置整数云变量
   * @param userId - 用户 ID
   * @param key - 云变量 key
   * @param value - 整数值
   */
  public ScoreSetInt(userId: number, key: string, value: number): ServerCloudCommit {
    return ServerCloudCommitInstance.wrap(
      checkSdkReturn(
        this.native.ScoreSetInt(userId, key, value),
        'ServerCloudCommit:ScoreSetInt .emmylua/ServerCloud.d.lua:102 #1',
        { kind: 'ServerCloudCommit', classes: ['ServerCloudCommit'] },
      ),
    )
  }
  /**
   * 整数增量
   * @param userId - 用户 ID
   * @param key - 云变量 key
   * @param delta - 增量
   */
  public ScoreAddInt(userId: number, key: string, delta: number): ServerCloudCommit {
    return ServerCloudCommitInstance.wrap(
      checkSdkReturn(
        this.native.ScoreAddInt(userId, key, delta),
        'ServerCloudCommit:ScoreAddInt .emmylua/ServerCloud.d.lua:109 #1',
        { kind: 'ServerCloudCommit', classes: ['ServerCloudCommit'] },
      ),
    )
  }
  /**
   * 设置字符串云变量
   * @param userId - 用户 ID
   * @param key - 云变量 key
   * @param value - 字符串值
   */
  public ScoreSetStr(userId: number, key: string, value: string): ServerCloudCommit {
    return ServerCloudCommitInstance.wrap(
      checkSdkReturn(
        this.native.ScoreSetStr(userId, key, value),
        'ServerCloudCommit:ScoreSetStr .emmylua/ServerCloud.d.lua:116 #1',
        { kind: 'ServerCloudCommit', classes: ['ServerCloudCommit'] },
      ),
    )
  }
  /**
   * 删除任意类型云变量
   * @param userId - 用户 ID
   * @param key - 云变量 key
   */
  public ScoreDelete(userId: number, key: string): ServerCloudCommit {
    return ServerCloudCommitInstance.wrap(
      checkSdkReturn(
        this.native.ScoreDelete(userId, key),
        'ServerCloudCommit:ScoreDelete .emmylua/ServerCloud.d.lua:122 #1',
        { kind: 'ServerCloudCommit', classes: ['ServerCloudCommit'] },
      ),
    )
  }
  /**
   * 删除整数云变量
   * @param userId - 用户 ID
   * @param key - 云变量 key
   */
  public ScoreDeleteInt(userId: number, key: string): ServerCloudCommit {
    return ServerCloudCommitInstance.wrap(
      checkSdkReturn(
        this.native.ScoreDeleteInt(userId, key),
        'ServerCloudCommit:ScoreDeleteInt .emmylua/ServerCloud.d.lua:128 #1',
        { kind: 'ServerCloudCommit', classes: ['ServerCloudCommit'] },
      ),
    )
  }
  /**
   * 删除字符串云变量
   * @param userId - 用户 ID
   * @param key - 云变量 key
   */
  public ScoreDeleteStr(userId: number, key: string): ServerCloudCommit {
    return ServerCloudCommitInstance.wrap(
      checkSdkReturn(
        this.native.ScoreDeleteStr(userId, key),
        'ServerCloudCommit:ScoreDeleteStr .emmylua/ServerCloud.d.lua:134 #1',
        { kind: 'ServerCloudCommit', classes: ['ServerCloudCommit'] },
      ),
    )
  }
  /**
   * 增加货币
   * @param userId - 用户 ID
   * @param key - 货币 key
   * @param amount - 金额
   */
  public MoneyAdd(userId: number, key: string, amount: number): ServerCloudCommit {
    return ServerCloudCommitInstance.wrap(
      checkSdkReturn(
        this.native.MoneyAdd(userId, key, amount),
        'ServerCloudCommit:MoneyAdd .emmylua/ServerCloud.d.lua:141 #1',
        { kind: 'ServerCloudCommit', classes: ['ServerCloudCommit'] },
      ),
    )
  }
  /**
   * 扣除货币
   * @param userId - 用户 ID
   * @param key - 货币 key
   * @param amount - 金额（必须 > 0）
   */
  public MoneyCost(userId: number, key: string, amount: number): ServerCloudCommit {
    return ServerCloudCommitInstance.wrap(
      checkSdkReturn(
        this.native.MoneyCost(userId, key, amount),
        'ServerCloudCommit:MoneyCost .emmylua/ServerCloud.d.lua:148 #1',
        { kind: 'ServerCloudCommit', classes: ['ServerCloudCommit'] },
      ),
    )
  }
  /**
   * 修改列表项 key
   * @param listId - 列表项 ID
   * @param key - 新 key
   */
  public ListModifyKey(listId: number, key: string): ServerCloudCommit {
    return ServerCloudCommitInstance.wrap(
      checkSdkReturn(
        this.native.ListModifyKey(listId, key),
        'ServerCloudCommit:ListModifyKey .emmylua/ServerCloud.d.lua:167 #1',
        { kind: 'ServerCloudCommit', classes: ['ServerCloudCommit'] },
      ),
    )
  }
  /**
   * 删除列表项
   * @param listId - 列表项 ID
   */
  public ListDelete(listId: number): ServerCloudCommit {
    return ServerCloudCommitInstance.wrap(
      checkSdkReturn(
        this.native.ListDelete(listId),
        'ServerCloudCommit:ListDelete .emmylua/ServerCloud.d.lua:172 #1',
        { kind: 'ServerCloudCommit', classes: ['ServerCloudCommit'] },
      ),
    )
  }
  /**
   * 添加配额计数器（有限次云变量）
   * @param userId - 用户 ID
   * @param key - 云变量 key
   * @param value - 增加的值
   * @param limit - 上限
   * @param options - refreshType — 刷新类型 ("hour"/"day"/"week_monday"/etc.)；refreshCount — 刷新周期
   */
  public QuotaAdd(
    userId: number,
    key: string,
    value: number,
    limit: number,
    ...options: [refreshType?: string, refreshCount?: number]
  ): ServerCloudCommit {
    return ServerCloudCommitInstance.wrap(
      checkSdkReturn(
        this.native.QuotaAdd(userId, key, value, limit, ...options),
        'ServerCloudCommit:QuotaAdd .emmylua/ServerCloud.d.lua:182 #1',
        { kind: 'ServerCloudCommit', classes: ['ServerCloudCommit'] },
      ),
    )
  }
  /**
   * 重置配额计数器
   * @param userId - 用户 ID
   * @param key - 云变量 key
   */
  public QuotaReset(userId: number, key: string): ServerCloudCommit {
    return ServerCloudCommitInstance.wrap(
      checkSdkReturn(
        this.native.QuotaReset(userId, key),
        'ServerCloudCommit:QuotaReset .emmylua/ServerCloud.d.lua:188 #1',
        { kind: 'ServerCloudCommit', classes: ['ServerCloudCommit'] },
      ),
    )
  }
  /**
   * 删除命名积分（已废弃）
   * @param key - key
   * @param name - 名字
   */
  public NameDelete(key: string, name: string): ServerCloudCommit {
    return ServerCloudCommitInstance.wrap(
      checkSdkReturn(
        this.native.NameDelete(key, name),
        'ServerCloudCommit:NameDelete .emmylua/ServerCloud.d.lua:201 #1',
        { kind: 'ServerCloudCommit', classes: ['ServerCloudCommit'] },
      ),
    )
  }
  /**
   * 提交所有操作
   * @param events - 回调表
   */
  public Commit(events?: CloudListener): void {
    if (events === undefined) {
      this.native.Commit()
      return
    }
    this.native.Commit(cloudEvents(events))
  }
  /**
   * 设置任意类型云变量
   * @param userId - 用户 ID
   * @param key - 云变量 key
   * @param value - 值
   */
  public ScoreSet(userId: number, key: string, value: CloudValue): ServerCloudCommit {
    return ServerCloudCommitInstance.wrap(
      checkSdkReturn(
        this.native.ScoreSet(userId, key, value.native),
        'ServerCloudCommit:ScoreSet .emmylua/ServerCloud.d.lua:95 #1',
        { kind: 'ServerCloudCommit', classes: ['ServerCloudCommit'] },
      ),
    )
  }
  /**
   * 添加列表项
   * @param userId - 用户 ID
   * @param key - 列表 key
   * @param value - 值
   * @returns listId
   */
  public ListAdd(userId: number, key: string, value: CloudValue): [ServerCloudCommit, number] {
    const [commit, id] = this.native.ListAdd(userId, key, value.native)
    return [
      ServerCloudCommitInstance.wrap(
        checkSdkReturn(commit, 'ServerCloudCommit:ListAdd .emmylua/ServerCloud.d.lua:155 #1', {
          kind: 'ServerCloudCommit',
          classes: ['ServerCloudCommit'],
        }),
      ),
      checkSdkReturn(id, 'ServerCloudCommit:ListAdd .emmylua/ServerCloud.d.lua:155 #2', {
        kind: 'integer',
      }),
    ]
  }
  /**
   * 修改列表项
   * @param listId - 列表项 ID
   * @param value - 新值
   */
  public ListModify(listId: number, value: CloudValue): ServerCloudCommit {
    return ServerCloudCommitInstance.wrap(
      checkSdkReturn(
        this.native.ListModify(listId, value.native),
        'ServerCloudCommit:ListModify .emmylua/ServerCloud.d.lua:161 #1',
        { kind: 'ServerCloudCommit', classes: ['ServerCloudCommit'] },
      ),
    )
  }
  /**
   * 创建命名积分（已废弃）
   * @param key - key
   * @param name - 名字
   * @param value - 值
   */
  public NameNew(key: string, name: string, value: CloudValue): ServerCloudCommit {
    return ServerCloudCommitInstance.wrap(
      checkSdkReturn(
        this.native.NameNew(key, name, value.native),
        'ServerCloudCommit:NameNew .emmylua/ServerCloud.d.lua:195 #1',
        { kind: 'ServerCloudCommit', classes: ['ServerCloudCommit'] },
      ),
    )
  }
}
/** 事务提交对象 */
export type ServerCloudCommit = ServerCloudCommitInstance

/**
 * 批量读取构建器
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class ServerCloudBatchGetInstance {
  /** @internal */
  public readonly native: Raw.ServerCloudBatchGet
  private constructor(value: Raw.ServerCloudBatchGet) {
    this.native = value
  }
  /** @internal */
  public static wrap(value: Raw.ServerCloudBatchGet): ServerCloudBatchGetInstance {
    return new ServerCloudBatchGetInstance(value)
  }
  /**
   * 添加查询玩家（多玩家模式）
   * 调用 :Player() 后进入多玩家模式，Fetch 回调变为数组格式
   * 用法: serverCloud:BatchGet():Player(uid1):Player(uid2):Key("k"):Fetch(events)
   * @param userId - 用户 ID
   */
  public Player(userId: number): ServerCloudBatchGet {
    return ServerCloudBatchGetInstance.wrap(
      checkSdkReturn(
        this.native.Player(userId),
        'ServerCloudBatchGet:Player .emmylua/ServerCloud.d.lua:25 #1',
        { kind: 'ServerCloudBatchGet', classes: ['ServerCloudBatchGet'] },
      ),
    )
  }
  /**
   * 添加要查询的 key
   * @param key - 云变量 key
   */
  public Key(key: string): ServerCloudBatchGet {
    return ServerCloudBatchGetInstance.wrap(
      checkSdkReturn(
        this.native.Key(key),
        'ServerCloudBatchGet:Key .emmylua/ServerCloud.d.lua:30 #1',
        { kind: 'ServerCloudBatchGet', classes: ['ServerCloudBatchGet'] },
      ),
    )
  }
  /**
   * 执行批量读取
   * 单人模式 (BatchGet(uid)):  ok = function(scores, iscores, sscores)
   * 多人模式 (BatchGet():Player()):  ok = function(results)
   *   results[i] = { userId = number, score = {}, iscore = {}, sscore = {} }
   * @param events - 回调表
   */
  public Fetch(events: QueryListener<ServerCloudBatchGetResult>): void {
    this.native.Fetch(queryEvents(events, readServerCloudBatchGetResult))
  }
}
/** 批量读取构建器 */
export type ServerCloudBatchGet = ServerCloudBatchGetInstance

/**
 * 批量写入构建器
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class ServerCloudBatchSetInstance {
  /** @internal */
  public readonly native: Raw.ServerCloudBatchSet
  private constructor(value: Raw.ServerCloudBatchSet) {
    this.native = value
  }
  /** @internal */
  public static wrap(value: Raw.ServerCloudBatchSet): ServerCloudBatchSetInstance {
    return new ServerCloudBatchSetInstance(value)
  }
  /**
   * 设置整数值
   * @param key - 云变量 key
   * @param value - 整数值
   */
  public SetInt(key: string, value: number): ServerCloudBatchSet {
    return ServerCloudBatchSetInstance.wrap(
      checkSdkReturn(
        this.native.SetInt(key, value),
        'ServerCloudBatchSet:SetInt .emmylua/ServerCloud.d.lua:65 #1',
        { kind: 'ServerCloudBatchSet', classes: ['ServerCloudBatchSet'] },
      ),
    )
  }
  /**
   * 整数增量操作
   * @param key - 云变量 key
   * @param delta - 增量
   */
  public Add(key: string, delta: number): ServerCloudBatchSet {
    return ServerCloudBatchSetInstance.wrap(
      checkSdkReturn(
        this.native.Add(key, delta),
        'ServerCloudBatchSet:Add .emmylua/ServerCloud.d.lua:71 #1',
        { kind: 'ServerCloudBatchSet', classes: ['ServerCloudBatchSet'] },
      ),
    )
  }
  /**
   * 删除 key
   * @param key - 云变量 key
   */
  public Delete(key: string): ServerCloudBatchSet {
    return ServerCloudBatchSetInstance.wrap(
      checkSdkReturn(
        this.native.Delete(key),
        'ServerCloudBatchSet:Delete .emmylua/ServerCloud.d.lua:76 #1',
        { kind: 'ServerCloudBatchSet', classes: ['ServerCloudBatchSet'] },
      ),
    )
  }
  /**
   * 设置任意类型值
   * @param key - 云变量 key
   * @param value - 任意类型值
   */
  public Set(key: string, value: CloudValue): ServerCloudBatchSet {
    return ServerCloudBatchSetInstance.wrap(
      checkSdkReturn(
        this.native.Set(key, value.native),
        'ServerCloudBatchSet:Set .emmylua/ServerCloud.d.lua:59 #1',
        { kind: 'ServerCloudBatchSet', classes: ['ServerCloudBatchSet'] },
      ),
    )
  }
  /**
   * 提交批量写入
   * @param description - 操作描述
   * @param events - 回调表
   */
  public Save(description: string, events?: CloudListener): void {
    this.native.Save(description, ...batchCallbacks(events))
  }
}
/** 批量写入构建器 */
export type ServerCloudBatchSet = ServerCloudBatchSetInstance

/**
 * 客户端云变量全局对象
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class ClientCloudInstance {
  /** @internal */
  public readonly native: Raw.ClientCloud
  private constructor(value: Raw.ClientCloud) {
    this.native = value
  }
  /** @internal */
  public static wrap(value: Raw.ClientCloud): ClientCloudInstance {
    return new ClientCloudInstance(value)
  }
  /** 当前用户 ID */
  public get userId(): number {
    return this.native.userId
  }
  /** 当前地图名称 */
  public get mapName(): string {
    return this.native.mapName
  }
  /** 批量读取（链式调用） */
  public BatchGet(): ClientCloudBatchGet {
    return ClientCloudBatchGetInstance.wrap(
      checkSdkReturn(
        this.native.BatchGet(),
        'ClientCloud:BatchGet .emmylua/ClientCloud.d.lua:127 #1',
        { kind: 'ClientCloudBatchGet', classes: ['ClientCloudBatchGet'] },
      ),
    )
  }
  /** 批量写入（链式调用） */
  public BatchSet(): ClientCloudBatchSet {
    return ClientCloudBatchSetInstance.wrap(
      checkSdkReturn(
        this.native.BatchSet(),
        'ClientCloud:BatchSet .emmylua/ClientCloud.d.lua:131 #1',
        { kind: 'ClientCloudBatchSet', classes: ['ClientCloudBatchSet'] },
      ),
    )
  }
  /**
   * 在帧末采集场景及附加数据，分块异步上传。返回任务标识或同步错误，最终结果由 listener 通知。
   * @param data - 随场景保存的附加数据，编码后上限为 1 MiB。
   * @param compress - 默认启用 LZ4 分块压缩。
   * @param blockSize - 内部块大小，范围为 4096 至 262144 字节。
   * @param slot - 1-32 个 ASCII 字母、数字或短横线
   */
  public SaveScene(
    slot: string,
    scene: Scene,
    listener: SaveListener,
    data?: CloudValue,
    compress?: boolean,
    blockSize?: number,
  ): ArchiveTask {
    const options = sceneSaveOptions(data, compress, blockSize)
    const [taskId, error] = this.native.SaveScene(slot, scene.native, options, saveEvents(listener))
    return {
      taskId: Option.fromUndefined(
        checkSdkReturn(taskId, 'ClientCloud:SaveScene .emmylua/ClientCloud.d.lua:87 #1', {
          kind: 'union',
          alternatives: [{ kind: 'string' }, { kind: 'nil' }],
        }),
      ),
      error: Option.fromUndefined(
        checkSdkReturn(error, 'ClientCloud:SaveScene .emmylua/ClientCloud.d.lua:88 #2', {
          kind: 'union',
          alternatives: [{ kind: 'string' }, { kind: 'nil' }],
        }),
      ),
    }
  }
  /** 异步加载指定槽位的场景。返回任务标识或同步错误，加载成功后通过 listener 交付新场景。 */
  public LoadScene(slot: string, listener: LoadListener): ArchiveTask {
    const [taskId, error] = this.native.LoadScene(slot, {}, loadEvents(listener))
    return {
      taskId: Option.fromUndefined(
        checkSdkReturn(taskId, 'ClientCloud:LoadScene .emmylua/ClientCloud.d.lua:95 #1', {
          kind: 'union',
          alternatives: [{ kind: 'string' }, { kind: 'nil' }],
        }),
      ),
      error: Option.fromUndefined(
        checkSdkReturn(error, 'ClientCloud:LoadScene .emmylua/ClientCloud.d.lua:96 #2', {
          kind: 'union',
          alternatives: [{ kind: 'string' }, { kind: 'nil' }],
        }),
      ),
    }
  }
  /**
   * 单个读取
   * 回调签名: ok = function(values, iscores)
   *   - values: 通过 Set 写入的任意类型值
   *   - iscores: 通过 SetInt/Add 写入的整数值
   * @param key - 云变量 key
   */
  public Get(key: string, events: CloudListener): void {
    this.native.Get(key, cloudEvents(events))
  }
  /**
   * 将 CloudValue 写入当前玩家的云变量，随后可在查询结果的 values 中读取。
   * @param key - 云变量 key
   * @param value - 任意类型值
   * @param events - 回调表
   */
  public Set(key: string, value: CloudValue, events?: CloudListener): void {
    if (events === undefined) {
      this.native.Set(key, value.native)
      return
    }
    this.native.Set(key, value.native, cloudEvents(events))
  }
  /**
   * 单个写入整数值 (写入到 iscores 表，可参与排行榜排序)
   * @param key - 云变量 key
   * @param value - 整数值
   * @param events - 回调表
   */
  public SetInt(key: string, value: number, events?: CloudListener): void {
    if (events === undefined) {
      this.native.SetInt(key, value)
      return
    }
    this.native.SetInt(key, value, cloudEvents(events))
  }
  /**
   * 单个整数增量操作 (写入到 iscores 表)
   * @param key - 云变量 key
   * @param delta - 增量（可为负数）
   * @param events - 回调表
   */
  public Add(key: string, delta: number, events?: CloudListener): void {
    if (events === undefined) {
      this.native.Add(key, delta)
      return
    }
    this.native.Add(key, delta, cloudEvents(events))
  }
  /**
   * 从指定排名开始读取排行榜，起始位置从 0 计数。按默认降序返回。
   * @param key - 排序 key (必须是 iscores 中的 key)
   * @param start - 起始位置（0 开始）
   * @param count - 获取数量
   * @param args - 可选的附加字段名
   */
  public GetRankList(
    key: string,
    start: number,
    count: number,
    events: QueryListener<ClientCloudRankItem>,
    ...args: string[]
  ): void {
    this.native.GetRankList(
      key,
      start,
      count,
      queryEvents(events, readClientCloudRankItem),
      ...args,
    )
  }
  /**
   * 从指定排名开始读取排行榜，起始位置从 0 计数。orderAsc 为 true 时按升序返回。
   * @param key - 排序 key (必须是 iscores 中的 key)
   * @param start - 起始位置（0 开始）
   * @param count - 获取数量
   * @param orderAsc - true 为升序排列，默认降序
   * @param args - 可选的附加字段名
   */
  public GetOrderedRankList(
    key: string,
    start: number,
    count: number,
    orderAsc: boolean,
    events: CloudListener,
    ...args: string[]
  ): void {
    this.native.GetRankList(key, start, count, orderAsc, cloudEvents(events), ...args)
  }
  /**
   * 获取用户排名
   * @param userId - 用户 ID
   * @param key - 排序 key (必须是 iscores 中的 key)
   */
  public GetUserRank(userId: number, key: string, events: CloudListener): void {
    this.native.GetUserRank(userId, key, cloudEvents(events))
  }
  /**
   * 获取排行榜总人数
   * @param key - 排序 key (必须是 iscores 中的 key)
   */
  public GetRankTotal(key: string, events: CloudListener): void {
    this.native.GetRankTotal(key, cloudEvents(events))
  }
}
/** 客户端云变量全局对象 */
export type ClientCloud = ClientCloudInstance
/** 客户端云变量服务，读写当前玩家的数据和场景存档。 */
export const clientCloud: ClientCloud = ClientCloudInstance.wrap(Raw.clientCloud)
/**
 * 客户端云变量服务的旧入口。
 * @deprecated 请改用 clientCloud。
 */
export const clientScore: ClientCloud = ClientCloudInstance.wrap(Raw.clientScore)

/**
 * 批量读取构建器
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class ClientCloudBatchGetInstance {
  /** @internal */
  public readonly native: Raw.ClientCloudBatchGet
  private constructor(value: Raw.ClientCloudBatchGet) {
    this.native = value
  }
  /** @internal */
  public static wrap(value: Raw.ClientCloudBatchGet): ClientCloudBatchGetInstance {
    return new ClientCloudBatchGetInstance(value)
  }
  /**
   * 选择ClientCloudBatchGet 的指定键值。
   * @param key - 云变量 key
   */
  public Key(key: string): ClientCloudBatchGet {
    return ClientCloudBatchGetInstance.wrap(
      checkSdkReturn(
        this.native.Key(key),
        'ClientCloudBatchGet:Key .emmylua/ClientCloud.d.lua:22 #1',
        { kind: 'ClientCloudBatchGet', classes: ['ClientCloudBatchGet'] },
      ),
    )
  }
  /** 执行批量读取 */
  public Fetch(events: CloudListener): void {
    this.native.Fetch(cloudEvents(events))
  }
}
/** 批量读取构建器 */
export type ClientCloudBatchGet = ClientCloudBatchGetInstance

/**
 * 批量写入构建器
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class ClientCloudBatchSetInstance {
  /** @internal */
  public readonly native: Raw.ClientCloudBatchSet
  private constructor(value: Raw.ClientCloudBatchSet) {
    this.native = value
  }
  /** @internal */
  public static wrap(value: Raw.ClientCloudBatchSet): ClientCloudBatchSetInstance {
    return new ClientCloudBatchSetInstance(value)
  }
  /**
   * 设置整数值 (写入到 iscores 表，可参与排行榜排序)
   * @param key - 云变量 key
   * @param value - 整数值
   */
  public SetInt(key: string, value: number): ClientCloudBatchSet {
    return ClientCloudBatchSetInstance.wrap(
      checkSdkReturn(
        this.native.SetInt(key, value),
        'ClientCloudBatchSet:SetInt .emmylua/ClientCloud.d.lua:41 #1',
        { kind: 'ClientCloudBatchSet', classes: ['ClientCloudBatchSet'] },
      ),
    )
  }
  /**
   * 整数增量操作 (写入到 iscores 表)
   * @param key - 云变量 key
   * @param delta - 增量（可为负数）
   */
  public Add(key: string, delta: number): ClientCloudBatchSet {
    return ClientCloudBatchSetInstance.wrap(
      checkSdkReturn(
        this.native.Add(key, delta),
        'ClientCloudBatchSet:Add .emmylua/ClientCloud.d.lua:47 #1',
        { kind: 'ClientCloudBatchSet', classes: ['ClientCloudBatchSet'] },
      ),
    )
  }
  /**
   * 删除ClientCloudBatchSet 的指定键值。
   * @param key - 云变量 key
   */
  public Delete(key: string): ClientCloudBatchSet {
    return ClientCloudBatchSetInstance.wrap(
      checkSdkReturn(
        this.native.Delete(key),
        'ClientCloudBatchSet:Delete .emmylua/ClientCloud.d.lua:51 #1',
        { kind: 'ClientCloudBatchSet', classes: ['ClientCloudBatchSet'] },
      ),
    )
  }
  /**
   * 设置任意类型值 (写入到 values 表)
   * @param key - 云变量 key
   * @param value - 任意类型值
   */
  public Set(key: string, value: CloudValue): ClientCloudBatchSet {
    return ClientCloudBatchSetInstance.wrap(
      checkSdkReturn(
        this.native.Set(key, value.native),
        'ClientCloudBatchSet:Set .emmylua/ClientCloud.d.lua:35 #1',
        { kind: 'ClientCloudBatchSet', classes: ['ClientCloudBatchSet'] },
      ),
    )
  }
  /**
   * 保存ClientCloudBatchSet 的数据。
   * @param description - 操作描述
   * @param events - 回调表
   */
  public Save(description: string, events?: CloudListener): void {
    this.native.Save(description, ...batchCallbacks(events))
  }
}
/** 批量写入构建器 */
export type ClientCloudBatchSet = ClientCloudBatchSetInstance

/**
 * 货币子对象
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class ServerCloudMoneyInstance {
  /** @internal */
  public readonly native: Raw.ServerCloudMoney
  private constructor(value: Raw.ServerCloudMoney) {
    this.native = value
  }
  /** @internal */
  public static wrap(value: Raw.ServerCloudMoney): ServerCloudMoneyInstance {
    return new ServerCloudMoneyInstance(value)
  }

  /**
   * 增加货币
   * @param userId - 用户 ID
   * @param key - 货币 key
   * @param amount - 金额
   * @param events - 回调表
   */
  public Add(userId: number, key: string, amount: number, events?: CloudListener): void {
    if (events === undefined) {
      this.native.Add(userId, key, amount)
      return
    }
    this.native.Add(userId, key, amount, cloudEvents(events))
  }
  /**
   * 扣除货币
   * @param userId - 用户 ID
   * @param key - 货币 key
   * @param amount - 金额（必须 > 0）
   * @param events - 回调表
   */
  public Cost(userId: number, key: string, amount: number, events?: CloudListener): void {
    if (events === undefined) {
      this.native.Cost(userId, key, amount)
      return
    }
    this.native.Cost(userId, key, amount, cloudEvents(events))
  }
  /**
   * 查询货币余额
   * 回调签名: ok = function(moneys) 其中 moneys = {key = amount, ...}
   * @param userId - 用户 ID
   */
  public Get(userId: number, listener: QueryListener<MoneyDetail>): void {
    this.native.Get(
      userId,
      scoreEvents(listener, (...args) => {
        const amounts = args[0] as Record<string, number>
        listener.ok(
          Object.entries(amounts).map(([key, value]) =>
            readMoneyDetail({ key, value, user_id: userId }),
          ),
        )
      }),
    )
  }
}
/** 货币子对象 */
export type ServerCloudMoney = ServerCloudMoneyInstance

/**
 * 列表子对象
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class ServerCloudListInstance {
  /** @internal */
  public readonly native: Raw.ServerCloudList
  private constructor(value: Raw.ServerCloudList) {
    this.native = value
  }
  /** @internal */
  public static wrap(value: Raw.ServerCloudList): ServerCloudListInstance {
    return new ServerCloudListInstance(value)
  }
  /**
   * 查询列表
   * 回调签名: ok = function(list) 其中 list = {{user_id, key, value, list_id, time}, ...}
   * @param userId - 用户 ID
   * @param key - 列表 key
   * @param events - 回调表
   */
  public Get(userId: number, key: string, events: CloudListener): void {
    this.native.Get(userId, key, cloudEvents(events))
  }
  /**
   * 通过 list_id 查询列表项
   * @param listId - 列表项 ID
   * @param events - 回调表
   */
  public GetById(listId: number, events: CloudListener): void {
    this.native.GetById(listId, cloudEvents(events))
  }
  /**
   * 添加列表项
   * @param userId - 用户 ID
   * @param key - 列表 key
   * @param value - 值
   * @param events - 回调表
   * @returns listId 列表项 ID
   */
  public Add(userId: number, key: string, value: CloudValue, events?: CloudListener): number {
    if (events === undefined) {
      return checkSdkReturn(
        this.native.Add(userId, key, value.native),
        'ServerCloudList:Add .emmylua/ServerCloud.d.lua:251 #1',
        { kind: 'integer' },
      )
    }
    return checkSdkReturn(
      this.native.Add(userId, key, value.native, cloudEvents(events)),
      'ServerCloudList:Add .emmylua/ServerCloud.d.lua:251 #1',
      { kind: 'integer' },
    )
  }
  /**
   * 修改列表项
   * @param listId - 列表项 ID
   * @param value - 新值
   * @param events - 回调表
   */
  public Modify(listId: number, value: CloudValue, events?: CloudListener): void {
    if (events === undefined) {
      this.native.Modify(listId, value.native)
      return
    }
    this.native.Modify(listId, value.native, cloudEvents(events))
  }
  /**
   * 修改列表项 key
   * @param listId - 列表项 ID
   * @param key - 新 key
   * @param events - 回调表
   */
  public ModifyKey(listId: number, key: string, events?: CloudListener): void {
    if (events === undefined) {
      this.native.ModifyKey(listId, key)
      return
    }
    this.native.ModifyKey(listId, key, cloudEvents(events))
  }
  /**
   * 删除列表项
   * @param listId - 列表项 ID
   * @param events - 回调表
   */
  public Delete(listId: number, events?: CloudListener): void {
    if (events === undefined) {
      this.native.Delete(listId)
      return
    }
    this.native.Delete(listId, cloudEvents(events))
  }
}
/** 列表子对象 */
export type ServerCloudList = ServerCloudListInstance

/**
 * 道具子对象
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class ServerCloudItemInstance {
  /** @internal */
  public readonly native: Raw.ServerCloudItem
  private constructor(value: Raw.ServerCloudItem) {
    this.native = value
  }
  /** @internal */
  public static wrap(value: Raw.ServerCloudItem): ServerCloudItemInstance {
    return new ServerCloudItemInstance(value)
  }
  /**
   * 查询道具
   * @param userId - 用户 ID
   * @param key - 道具 key 过滤
   * @param events - 回调表
   */
  public Get(userId: number, key: Option<string>, events: CloudListener): void {
    this.native.Get(userId, key.toUndefined(), cloudEvents(events))
  }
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
  public Add(
    userId: number,
    key: string,
    name: string,
    count: number,
    value: CloudValue,
    expireType?: number,
    expireTime?: string,
    events?: CloudListener,
  ): number {
    if (events === undefined) {
      return checkSdkReturn(
        this.native.Add(userId, key, name, count, value.native, expireType, expireTime),
        'ServerCloudItem:Add .emmylua/ServerCloud.d.lua:289 #1',
        { kind: 'integer' },
      )
    }
    return checkSdkReturn(
      this.native.Add(
        userId,
        key,
        name,
        count,
        value.native,
        expireType,
        expireTime,
        cloudEvents(events),
      ),
      'ServerCloudItem:Add .emmylua/ServerCloud.d.lua:289 #1',
      { kind: 'integer' },
    )
  }
  /**
   * 使用道具
   * @param userId - 用户 ID
   * @param itemId - 道具 ID
   * @param count - 使用数量（默认 1）
   * @param events - 回调表
   */
  public Use(userId: number, itemId: number, count?: number, events?: CloudListener): void {
    if (events === undefined) {
      this.native.Use(userId, itemId, count)
      return
    }
    this.native.Use(userId, itemId, count, cloudEvents(events))
  }
}
/** 道具子对象 */
export type ServerCloudItem = ServerCloudItemInstance

/**
 * 配额计数器子对象（有限次云变量）
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class ServerCloudQuotaInstance {
  /** @internal */
  public readonly native: Raw.ServerCloudQuota
  private constructor(value: Raw.ServerCloudQuota) {
    this.native = value
  }
  /** @internal */
  public static wrap(value: Raw.ServerCloudQuota): ServerCloudQuotaInstance {
    return new ServerCloudQuotaInstance(value)
  }
  /**
   * 查询配额计数器
   * @param userId - 用户 ID
   * @param key - 云变量 key
   */
  public Get(userId: number, key: string, events: CloudListener): void {
    this.native.Get(userId, key, cloudEvents(events))
  }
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
  public Add(
    userId: number,
    key: string,
    value: number,
    limit: number,
    refreshType?: string,
    refreshCount?: number,
    events?: CloudListener,
  ): void {
    if (events === undefined) {
      this.native.Add(userId, key, value, limit, refreshType, refreshCount)
      return
    }
    this.native.Add(userId, key, value, limit, refreshType, refreshCount, cloudEvents(events))
  }
  /**
   * 重置配额计数器
   * @param userId - 用户 ID
   * @param key - 云变量 key
   * @param events - 回调表
   */
  public Reset(userId: number, key: string, events?: CloudListener): void {
    if (events === undefined) {
      this.native.Reset(userId, key)
      return
    }
    this.native.Reset(userId, key, cloudEvents(events))
  }
}
/** 配额计数器子对象（有限次云变量） */
export type ServerCloudQuota = ServerCloudQuotaInstance

/**
 * 消息子对象
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class ServerCloudMessageInstance {
  /** @internal */
  public readonly native: Raw.ServerCloudMessage
  private constructor(value: Raw.ServerCloudMessage) {
    this.native = value
  }
  /** @internal */
  public static wrap(value: Raw.ServerCloudMessage): ServerCloudMessageInstance {
    return new ServerCloudMessageInstance(value)
  }
  /**
   * 发送消息
   * @param userId - 发送者 ID
   * @param key - 消息类型 key
   * @param targetUserId - 接收者 ID
   * @param value - 消息内容
   */
  public Send(
    userId: number,
    key: string,
    targetUserId: number,
    value: CloudValue,
    events?: CloudListener,
  ): void {
    if (events === undefined) {
      this.native.Send(userId, key, targetUserId, value.native)
      return
    }
    this.native.Send(userId, key, targetUserId, value.native, cloudEvents(events))
  }
  /**
   * 查询消息
   * @param userId - 用户 ID
   * @param key - 消息类型 key
   * @param read - 是否只查已读
   */
  public Get(
    userId: number,
    key: string,
    read: boolean,
    events: QueryListener<ServerCloudMessageItem>,
  ): void {
    this.native.Get(userId, key, read, queryEvents(events, readServerCloudMessageItem))
  }
  /**
   * 标记消息已读
   * @param messageId - 消息 ID
   * @param events - 回调表
   */
  public MarkRead(messageId: number, events?: CloudListener): void {
    if (events === undefined) {
      this.native.MarkRead(messageId)
      return
    }
    this.native.MarkRead(messageId, cloudEvents(events))
  }
  /**
   * 删除消息
   * @param messageId - 消息 ID
   * @param events - 回调表
   */
  public Delete(messageId: number, events?: CloudListener): void {
    if (events === undefined) {
      this.native.Delete(messageId)
      return
    }
    this.native.Delete(messageId, cloudEvents(events))
  }
}
/** 消息子对象 */
export type ServerCloudMessage = ServerCloudMessageInstance
/** Return console. */
export function GetConsole(): Console {
  return ConsoleInstance.wrap(
    checkSdkReturn(Raw.GetConsole(), 'GetConsole .emmylua/Console.d.lua:111 #1', {
      kind: 'Console',
      classes: ['Console'],
    }),
  )
}
/** Return engine. */
export function GetEngine(): Engine {
  return EngineInstance.wrap(
    checkSdkReturn(Raw.GetEngine(), 'GetEngine .emmylua/Engine.d.lua:98 #1', {
      kind: 'Engine',
      classes: ['Engine'],
    }),
  )
}
/** Return graphics. */
export function GetGraphics(): Graphics {
  return GraphicsInstance.wrap(
    checkSdkReturn(Raw.GetGraphics(), 'GetGraphics .emmylua/Graphics.d.lua:367 #1', {
      kind: 'Graphics',
      classes: ['Graphics'],
    }),
  )
}
/** Return input. */
export function GetInput(): Input {
  return InputInstance.wrap(
    checkSdkReturn(Raw.GetInput(), 'GetInput .emmylua/Input.d.lua:354 #1', {
      kind: 'Input',
      classes: ['Input'],
    }),
  )
}
/** Return localization. */
export function GetLocalization(): Localization {
  return LocalizationInstance.wrap(
    checkSdkReturn(Raw.GetLocalization(), 'GetLocalization .emmylua/Localization.d.lua:76 #1', {
      kind: 'Localization',
      classes: ['Localization'],
    }),
  )
}
/** Return log. */
export function GetLog(): Log {
  return LogInstance.wrap(
    checkSdkReturn(Raw.GetLog(), 'GetLog .emmylua/Log.d.lua:54 #1', {
      kind: 'Log',
      classes: ['Log'],
    }),
  )
}
/** Return network. */
export function GetNetwork(): Network {
  return NetworkInstance.wrap(
    checkSdkReturn(Raw.GetNetwork(), 'GetNetwork .emmylua/Network.d.lua:259 #1', {
      kind: 'Network',
      classes: ['Network'],
    }),
  )
}
/** Return time. */
export function GetTime(): Time {
  return TimeInstance.wrap(
    checkSdkReturn(Raw.GetTime(), 'GetTime .emmylua/Timer.d.lua:45 #1', {
      kind: 'Time',
      classes: ['Time'],
    }),
  )
}
/** 查询帧号、帧间隔和引擎运行时间。 */
export const Time = TimeInstance

/**
 * Connection，继承自 Object。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class ConnectionInstance {
  /** @internal */
  public readonly native: Raw.Connection
  private constructor(value: Raw.Connection) {
    this.native = value
  }
  /** @internal */
  public static wrap(value: Raw.Connection): ConnectionInstance {
    return new ConnectionInstance(value)
  }
  /** The Connection identity. */
  public get identity(): VariantMap {
    return VariantMapInstance.wrap(this.native.identity)
  }
  /** Set the Connection identity. */
  public set identity(value: VariantMap) {
    this.native.identity = value.native
  }
  /** 所属场景。 */
  public get scene(): Scene {
    return SceneInstance.wrap(this.native.scene)
  }
  /** 设置所属场景。 */
  public set scene(value: Scene) {
    this.native.scene = value.native
  }
  /** The Connection controls. */
  public get controls(): Controls {
    return ControlsInstance.wrap(this.native.controls)
  }
  /** Set the Connection controls. */
  public set controls(value: Controls) {
    this.native.controls = value.native
  }
  /** unsigned char */
  public get timeStamp(): number {
    return this.native.timeStamp
  }
  /** 当前位置。 */
  public get position(): Vector3 {
    return Vector3Instance.wrap(this.native.position)
  }
  /** 设置当前位置。 */
  public set position(value: Vector3) {
    this.native.position = value.native
  }
  /** 相对父级的旋转。 */
  public get rotation(): Quaternion {
    return QuaternionInstance.wrap(this.native.rotation)
  }
  /** 设置相对父级的旋转。 */
  public set rotation(value: Quaternion) {
    this.native.rotation = value.native
  }
  /** Whether client is enabled for Connection. */
  public get client(): boolean {
    return this.native.client
  }
  /** 是否已连接。 */
  public get connected(): boolean {
    return this.native.connected
  }
  /** 是否正在等待连接。 */
  public get connectPending(): boolean {
    return this.native.connectPending
  }
  /** Enable or disable connect pending for Connection. */
  public set connectPending(value: boolean) {
    this.native.connectPending = value
  }
  /** 是否已加载场景。 */
  public get sceneLoaded(): boolean {
    return this.native.sceneLoaded
  }
  /** Whether log statistics is enabled for Connection. */
  public get logStatistics(): boolean {
    return this.native.logStatistics
  }
  /** Enable or disable log statistics for Connection. */
  public set logStatistics(value: boolean) {
    this.native.logStatistics = value
  }
  /** The Connection address. */
  public get address(): string {
    return this.native.address
  }
  /** unsigned short */
  public get port(): number {
    return this.native.port
  }
  /** The Connection round trip time. */
  public get roundTripTime(): number {
    return this.native.roundTripTime
  }
  /** The Connection last heard time. */
  public get lastHeardTime(): number {
    return this.native.lastHeardTime
  }
  /** The Connection bytes in per sec. */
  public get bytesInPerSec(): number {
    return this.native.bytesInPerSec
  }
  /** The Connection bytes out per sec. */
  public get bytesOutPerSec(): number {
    return this.native.bytesOutPerSec
  }
  /** The Connection packets in per sec. */
  public get packetsInPerSec(): number {
    return this.native.packetsInPerSec
  }
  /** The Connection packets out per sec. */
  public get packetsOutPerSec(): number {
    return this.native.packetsOutPerSec
  }
  /** The Connection number of downloads. */
  public get numDownloads(): number {
    return this.native.numDownloads
  }
  /** The Connection download name. */
  public get downloadName(): string {
    return this.native.downloadName
  }
  /** The Connection download progress. */
  public get downloadProgress(): number {
    return this.native.downloadProgress
  }
  /** The Connection pulse button mask. */
  public get pulseButtonMask(): number {
    return this.native.pulseButtonMask
  }
  /** Set the Connection pulse button mask. */
  public set pulseButtonMask(value: number) {
    this.native.pulseButtonMask = value
  }
  /** Send Connection message. */
  public SendMessage(msgID: number, reliable: boolean, inOrder: boolean, msg: VectorBuffer): void {
    const [result] = this.native.SendMessage(msgID, reliable, inOrder, msg.native)
    checkSdkReturn(result, 'Connection:SendMessage .emmylua/Connection.d.lua:51 #1', {
      kind: 'nil',
    })
  }
  /** Set Connection scene. */
  public SetScene(newScene: Scene): void {
    const [result] = this.native.SetScene(newScene.native)
    checkSdkReturn(result, 'Connection:SetScene .emmylua/Connection.d.lua:81 #1', { kind: 'nil' })
  }
  /** Return Connection scene sync mode. */
  public GetSceneSyncMode(): number {
    return checkSdkReturn(
      this.native.GetSceneSyncMode(),
      'Connection:GetSceneSyncMode .emmylua/Connection.d.lua:89 #1',
      { kind: 'integer' },
    )
  }
  /** Set Connection identity. */
  public SetIdentity(identity: VariantMap): void {
    const [result] = this.native.SetIdentity(identity.native)
    checkSdkReturn(result, 'Connection:SetIdentity .emmylua/Connection.d.lua:93 #1', {
      kind: 'nil',
    })
  }
  /** Set Connection controls. */
  public SetControls(newControls: Controls): void {
    const [result] = this.native.SetControls(newControls.native)
    checkSdkReturn(result, 'Connection:SetControls .emmylua/Connection.d.lua:97 #1', {
      kind: 'nil',
    })
  }
  /** 设置当前对象的位置。 */
  public SetPosition(position: Vector3): void {
    const [result] = this.native.SetPosition(position.native)
    checkSdkReturn(result, 'Connection:SetPosition .emmylua/Connection.d.lua:101 #1', {
      kind: 'nil',
    })
  }
  /** 设置当前对象的旋转。 */
  public SetRotation(rotation: Quaternion): void {
    const [result] = this.native.SetRotation(rotation.native)
    checkSdkReturn(result, 'Connection:SetRotation .emmylua/Connection.d.lua:105 #1', {
      kind: 'nil',
    })
  }
  /** Set Connection connect pending. */
  public SetConnectPending(connectPending: boolean): void {
    const [result] = this.native.SetConnectPending(connectPending)
    checkSdkReturn(result, 'Connection:SetConnectPending .emmylua/Connection.d.lua:109 #1', {
      kind: 'nil',
    })
  }
  /** Set Connection log statistics. */
  public SetLogStatistics(enable: boolean): void {
    const [result] = this.native.SetLogStatistics(enable)
    checkSdkReturn(result, 'Connection:SetLogStatistics .emmylua/Connection.d.lua:113 #1', {
      kind: 'nil',
    })
  }
  /** 断开当前网络连接。 */
  public Disconnect(...options: [waitMSec?: number]): void {
    const [result] = this.native.Disconnect(...options)
    checkSdkReturn(result, 'Connection:Disconnect .emmylua/Connection.d.lua:117 #1', {
      kind: 'nil',
    })
  }
  /** Send Connection package to client. */
  public SendPackageToClient(packageValue: PackageFile): void {
    const [result] = this.native.SendPackageToClient(packageValue.native)
    checkSdkReturn(result, 'Connection:SendPackageToClient .emmylua/Connection.d.lua:121 #1', {
      kind: 'nil',
    })
  }
  /** Set Connection pulse button mask. */
  public SetPulseButtonMask(mask: number): void {
    const [result] = this.native.SetPulseButtonMask(mask)
    checkSdkReturn(result, 'Connection:SetPulseButtonMask .emmylua/Connection.d.lua:125 #1', {
      kind: 'nil',
    })
  }
  /** Return Connection pulse button mask. */
  public GetPulseButtonMask(): number {
    return checkSdkReturn(
      this.native.GetPulseButtonMask(),
      'Connection:GetPulseButtonMask .emmylua/Connection.d.lua:128 #1',
      { kind: 'integer' },
    )
  }
  /** Return Connection identity. */
  public GetIdentity(): VariantMap {
    return VariantMapInstance.wrap(
      checkSdkReturn(
        this.native.GetIdentity(),
        'Connection:GetIdentity .emmylua/Connection.d.lua:131 #1',
        { kind: 'VariantMap', classes: ['VariantMap'] },
      ),
    )
  }
  /** 返回当前对象所属的场景。 */
  public GetScene(): Scene {
    return SceneInstance.wrap(
      checkSdkReturn(
        this.native.GetScene(),
        'Connection:GetScene .emmylua/Connection.d.lua:134 #1',
        { kind: 'Scene', classes: ['Scene'] },
      ),
    )
  }
  /** Return Connection controls. */
  public GetControls(): Controls {
    return ControlsInstance.wrap(
      checkSdkReturn(
        this.native.GetControls(),
        'Connection:GetControls .emmylua/Connection.d.lua:137 #1',
        { kind: 'Controls', classes: ['Controls'] },
      ),
    )
  }
  /** Return Connection time stamp. */
  public GetTimeStamp(): number {
    return checkSdkReturn(
      this.native.GetTimeStamp(),
      'Connection:GetTimeStamp .emmylua/Connection.d.lua:140 #1',
      { kind: 'number' },
    )
  }
  /** 返回当前对象的位置。 */
  public GetPosition(): Vector3 {
    return Vector3Instance.wrap(
      checkSdkReturn(
        this.native.GetPosition(),
        'Connection:GetPosition .emmylua/Connection.d.lua:143 #1',
        { kind: 'Vector3', classes: ['Vector3'] },
      ),
    )
  }
  /** 返回当前对象的旋转。 */
  public GetRotation(): Quaternion {
    return QuaternionInstance.wrap(
      checkSdkReturn(
        this.native.GetRotation(),
        'Connection:GetRotation .emmylua/Connection.d.lua:146 #1',
        { kind: 'Quaternion', classes: ['Quaternion'] },
      ),
    )
  }
  /** Check whether Connection is client. */
  public IsClient(): boolean {
    return checkSdkReturn(
      this.native.IsClient(),
      'Connection:IsClient .emmylua/Connection.d.lua:149 #1',
      { kind: 'boolean' },
    )
  }
  /** 判断是否已连接。 */
  public IsConnected(): boolean {
    return checkSdkReturn(
      this.native.IsConnected(),
      'Connection:IsConnected .emmylua/Connection.d.lua:152 #1',
      { kind: 'boolean' },
    )
  }
  /** 判断是否正在等待连接。 */
  public IsConnectPending(): boolean {
    return checkSdkReturn(
      this.native.IsConnectPending(),
      'Connection:IsConnectPending .emmylua/Connection.d.lua:155 #1',
      { kind: 'boolean' },
    )
  }
  /** 判断是否已加载场景。 */
  public IsSceneLoaded(): boolean {
    return checkSdkReturn(
      this.native.IsSceneLoaded(),
      'Connection:IsSceneLoaded .emmylua/Connection.d.lua:158 #1',
      { kind: 'boolean' },
    )
  }
  /** Return Connection log statistics. */
  public GetLogStatistics(): boolean {
    return checkSdkReturn(
      this.native.GetLogStatistics(),
      'Connection:GetLogStatistics .emmylua/Connection.d.lua:161 #1',
      { kind: 'boolean' },
    )
  }
  /** Return Connection address. */
  public GetAddress(): string {
    return checkSdkReturn(
      this.native.GetAddress(),
      'Connection:GetAddress .emmylua/Connection.d.lua:164 #1',
      { kind: 'string' },
    )
  }
  /** Return Connection port. */
  public GetPort(): number {
    return checkSdkReturn(
      this.native.GetPort(),
      'Connection:GetPort .emmylua/Connection.d.lua:167 #1',
      { kind: 'integer' },
    )
  }
  /** Return Connection round trip time. */
  public GetRoundTripTime(): number {
    return checkSdkReturn(
      this.native.GetRoundTripTime(),
      'Connection:GetRoundTripTime .emmylua/Connection.d.lua:170 #1',
      { kind: 'number' },
    )
  }
  /** Return Connection last heard time. */
  public GetLastHeardTime(): number {
    return checkSdkReturn(
      this.native.GetLastHeardTime(),
      'Connection:GetLastHeardTime .emmylua/Connection.d.lua:173 #1',
      { kind: 'number' },
    )
  }
  /** Return Connection bytes in per sec. */
  public GetBytesInPerSec(): number {
    return checkSdkReturn(
      this.native.GetBytesInPerSec(),
      'Connection:GetBytesInPerSec .emmylua/Connection.d.lua:176 #1',
      { kind: 'number' },
    )
  }
  /** Return Connection bytes out per sec. */
  public GetBytesOutPerSec(): number {
    return checkSdkReturn(
      this.native.GetBytesOutPerSec(),
      'Connection:GetBytesOutPerSec .emmylua/Connection.d.lua:179 #1',
      { kind: 'number' },
    )
  }
  /** Return Connection packets in per sec. */
  public GetPacketsInPerSec(): number {
    return checkSdkReturn(
      this.native.GetPacketsInPerSec(),
      'Connection:GetPacketsInPerSec .emmylua/Connection.d.lua:182 #1',
      { kind: 'number' },
    )
  }
  /** Return Connection packets out per sec. */
  public GetPacketsOutPerSec(): number {
    return checkSdkReturn(
      this.native.GetPacketsOutPerSec(),
      'Connection:GetPacketsOutPerSec .emmylua/Connection.d.lua:185 #1',
      { kind: 'number' },
    )
  }
  /** 返回当前值的字符串表示。 */
  public ToString(): string {
    return checkSdkReturn(
      this.native.ToString(),
      'Connection:ToString .emmylua/Connection.d.lua:188 #1',
      { kind: 'string' },
    )
  }
  /** Return Connection number of downloads. */
  public GetNumDownloads(): number {
    return checkSdkReturn(
      this.native.GetNumDownloads(),
      'Connection:GetNumDownloads .emmylua/Connection.d.lua:191 #1',
      { kind: 'integer' },
    )
  }
  /** Return Connection download name. */
  public GetDownloadName(): string {
    return checkSdkReturn(
      this.native.GetDownloadName(),
      'Connection:GetDownloadName .emmylua/Connection.d.lua:194 #1',
      { kind: 'string' },
    )
  }
  /** Return Connection download progress. */
  public GetDownloadProgress(): number {
    return checkSdkReturn(
      this.native.GetDownloadProgress(),
      'Connection:GetDownloadProgress .emmylua/Connection.d.lua:197 #1',
      { kind: 'number' },
    )
  }
  /** Send Connection remote event. */
  public SendRemoteEvent(...args: [eventType: string, inOrder: boolean]): void
  /** Send Connection remote event. */
  public SendRemoteEvent(
    ...args: [eventType: string, inOrder: boolean, eventData: VariantMap]
  ): void
  public SendRemoteEvent(
    eventType: string,
    inOrder: boolean,
    ...options: [] | [eventData: VariantMap]
  ): void {
    switch (options.length) {
      case 0: {
        const [result] = this.native.SendRemoteEvent(eventType, inOrder)
        checkSdkReturn(result, 'Connection:SendRemoteEvent .emmylua/Connection.d.lua:63 #1', {
          kind: 'nil',
        })
        return
      }
      case 1: {
        const [eventData] = options
        const [result] = this.native.SendRemoteEvent(eventType, inOrder, eventData.native)
        checkSdkReturn(result, 'Connection:SendRemoteEvent .emmylua/Connection.d.lua:63 #1', {
          kind: 'nil',
        })
        return
      }
    }
  }

  /** Send Connection remote event by node. */
  public SendRemoteEventByNode(...args: [node: Node, eventType: string, inOrder: boolean]): void
  /** Send Connection remote event by node. */
  public SendRemoteEventByNode(
    ...args: [node: Node, eventType: string, inOrder: boolean, eventData: VariantMap]
  ): void
  public SendRemoteEventByNode(
    node: Node,
    eventType: string,
    inOrder: boolean,
    ...options: [] | [eventData: VariantMap]
  ): void {
    switch (options.length) {
      case 0: {
        const [result] = this.native.SendRemoteEvent(node.native, eventType, inOrder)
        checkSdkReturn(result, 'Connection:SendRemoteEvent .emmylua/Connection.d.lua:77 #1', {
          kind: 'nil',
        })
        return
      }
      case 1: {
        const [eventData] = options
        const [result] = this.native.SendRemoteEvent(
          node.native,
          eventType,
          inOrder,
          eventData.native,
        )
        checkSdkReturn(result, 'Connection:SendRemoteEvent .emmylua/Connection.d.lua:77 #1', {
          kind: 'nil',
        })
        return
      }
    }
  }
  /** Send Connection remote event by node hash. */
  public SendRemoteEventByNodeHash(
    node: Node,
    eventType: ApiMath.StringHash,
    inOrder: boolean,
    eventData?: VariantMap,
  ): void {
    const [result] = this.native.SendRemoteEvent(
      node.native,
      eventType.native,
      inOrder,
      eventData?.native,
    )
    checkSdkReturn(result, 'Connection:SendRemoteEvent .emmylua/Connection.d.lua:70 #1', {
      kind: 'nil',
    })
  }

  /** Set Connection scene by mode. */
  public SetSceneByMode(newScene: Scene, mode: number): void {
    const [result] = this.native.SetScene(newScene.native, mode)
    checkSdkReturn(result, 'Connection:SetScene .emmylua/Connection.d.lua:86 #1', { kind: 'nil' })
  }
  /** Send Connection remote event by hash. */
  public SendRemoteEventByHash(
    eventType: ApiMath.StringHash,
    inOrder: boolean,
    eventData?: ApiResources.VariantMapInstance,
  ): void {
    const [result] = this.native.SendRemoteEvent(eventType.native, inOrder, eventData?.native)
    checkSdkReturn(result, 'Connection:SendRemoteEvent .emmylua/Connection.d.lua:57 #1', {
      kind: 'nil',
    })
  }
}
/** 以 ConnectionInstance 访问 Connection 的属性和实例方法。 */
export type Connection = ConnectionInstance

/**
 * Controls service interface.
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class ControlsInstance {
  /** @internal */
  public readonly native: Raw.Controls
  private constructor(value: Raw.Controls) {
    this.native = value
  }
  /** @internal */
  public static wrap(value: Raw.Controls): ControlsInstance {
    return new ControlsInstance(value)
  }
  /** The Controls buttons. */
  public get buttons(): number {
    return this.native.buttons
  }
  /** The Controls yaw. */
  public get yaw(): number {
    return this.native.yaw
  }
  /** The Controls pitch. */
  public get pitch(): number {
    return this.native.pitch
  }
  /** The Controls extra data. */
  public get extraData(): VariantMap {
    return VariantMapInstance.wrap(this.native.extraData)
  }
  /** Reset on Controls. */
  public Reset(): void {
    const [result] = this.native.Reset()
    checkSdkReturn(result, 'Controls:Reset .emmylua/Controls.d.lua:16 #1', {
      kind: 'nil',
    })
  }
  /** 设置Controls 的数据。 */
  public Set(buttons: number, ...options: [down?: boolean]): void {
    const [result] = this.native.Set(buttons, ...options)
    checkSdkReturn(result, 'Controls:Set .emmylua/Controls.d.lua:21 #1', { kind: 'nil' })
  }
  /** Check whether Controls is down. */
  public IsDown(button: number): boolean {
    return checkSdkReturn(
      this.native.IsDown(button),
      'Controls:IsDown .emmylua/Controls.d.lua:25 #1',
      { kind: 'boolean' },
    )
  }
  /** 判断是否处于按下状态。 */
  public IsPressed(button: number, previousControls: Controls): boolean {
    return checkSdkReturn(
      this.native.IsPressed(button, previousControls.native),
      'Controls:IsPressed .emmylua/Controls.d.lua:30 #1',
      { kind: 'boolean' },
    )
  }
  /** 创建使用默认参数的 Controls。 */
  public static new(): Controls {
    return ControlsInstance.wrap(
      checkSdkReturn(Raw.Controls.new(), 'Controls.new .emmylua/Controls.d.lua:13 #1', {
        kind: 'Controls',
        classes: ['Controls'],
      }),
    )
  }
}
/** 以 ControlsInstance 访问 Controls 的属性和实例方法。 */
export type Controls = ControlsInstance
/** 创建使用默认参数的 Controls。 */
export function Controls(): Controls {
  return ControlsInstance.wrap(
    checkSdkReturn(Raw.Controls(), 'Controls .emmylua/Controls.d.lua:6 #1', {
      kind: 'Controls',
      classes: ['Controls'],
    }),
  )
}

/**
 * 创建和释放数据库连接。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class DatabaseInstance {
  /** @internal */
  public readonly native: Raw.Database
  private constructor(value: Raw.Database) {
    this.native = value
  }
  /** @internal */
  public static wrap(value: Raw.Database): DatabaseInstance {
    return new DatabaseInstance(value)
  }
  /** Whether pooling is enabled for Database. */
  public get pooling(): boolean {
    return this.native.pooling
  }
  /** The Database pool size. */
  public get poolSize(): number {
    return this.native.poolSize
  }
  /** Set the Database pool size. */
  public set poolSize(value: number) {
    this.native.poolSize = value
  }
  /** 使用指定的连接参数连接到远端。 */
  public Connect(connectionString: string): DbConnection {
    return DbConnectionInstance.wrap(
      checkSdkReturn(
        this.native.Connect(connectionString),
        'Database:Connect .emmylua/Database.d.lua:19 #1',
        { kind: 'DbConnection', classes: ['DbConnection'] },
      ),
    )
  }
  /** 断开当前网络连接。 */
  public Disconnect(connection: DbConnection): void {
    const [result] = this.native.Disconnect(connection.native)
    checkSdkReturn(result, 'Database:Disconnect .emmylua/Database.d.lua:23 #1', { kind: 'nil' })
  }
  /** Check whether Database is pooling. */
  public IsPooling(): boolean {
    return checkSdkReturn(
      this.native.IsPooling(),
      'Database:IsPooling .emmylua/Database.d.lua:26 #1',
      { kind: 'boolean' },
    )
  }
  /** Return Database pool size. */
  public GetPoolSize(): number {
    return checkSdkReturn(
      this.native.GetPoolSize(),
      'Database:GetPoolSize .emmylua/Database.d.lua:29 #1',
      { kind: 'integer' },
    )
  }
  /** Set Database pool size. */
  public SetPoolSize(poolSize: number): void {
    const [result] = this.native.SetPoolSize(poolSize)
    checkSdkReturn(result, 'Database:SetPoolSize .emmylua/Database.d.lua:33 #1', { kind: 'nil' })
  }
}
/** 创建和释放数据库连接。 */
export type Database = DatabaseInstance
/** 创建和释放数据库连接。 */
export const database: Database = DatabaseInstance.wrap(Raw.database)

/**
 * Db connection，继承自 Object。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class DbConnectionInstance {
  /** @internal */
  public readonly native: Raw.DbConnection
  private constructor(value: Raw.DbConnection) {
    this.native = value
  }
  /** @internal */
  public static wrap(value: Raw.DbConnection): DbConnectionInstance {
    return new DbConnectionInstance(value)
  }
  /** The DbConnection connection string. */
  public get connectionString(): string {
    return this.native.connectionString
  }
  /** 是否已连接。 */
  public get connected(): boolean {
    return this.native.connected
  }
  /** Finalize on DbConnection. */
  public Finalize(): void {
    const [result] = this.native.Finalize()
    checkSdkReturn(result, 'DbConnection:Finalize .emmylua/DbConnection.d.lua:10 #1', {
      kind: 'nil',
    })
  }
  /** 执行指定命令并返回结果。 */
  public Execute(sql: string, ...options: [useCursorEvent?: boolean]): DbResult {
    return DbResultInstance.wrap(
      checkSdkReturn(
        this.native.Execute(sql, ...options),
        'DbConnection:Execute .emmylua/DbConnection.d.lua:15 #1',
        { kind: 'DbResult', classes: ['DbResult'] },
      ),
    )
  }
  /** Return DbConnection connection string. */
  public GetConnectionString(): string {
    return checkSdkReturn(
      this.native.GetConnectionString(),
      'DbConnection:GetConnectionString .emmylua/DbConnection.d.lua:18 #1',
      { kind: 'string' },
    )
  }
  /** 判断是否已连接。 */
  public IsConnected(): boolean {
    return checkSdkReturn(
      this.native.IsConnected(),
      'DbConnection:IsConnected .emmylua/DbConnection.d.lua:21 #1',
      { kind: 'boolean' },
    )
  }
}
/** 以 DbConnectionInstance 访问 DbConnection 的属性和实例方法。 */
export type DbConnection = DbConnectionInstance

/**
 * Db result service interface.
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class DbResultInstance {
  /** @internal */
  public readonly native: Raw.DbResult
  private constructor(value: Raw.DbResult) {
    this.native = value
  }
  /** @internal */
  public static wrap(value: Raw.DbResult): DbResultInstance {
    return new DbResultInstance(value)
  }
  /** The DbResult number of columns. */
  public get numColumns(): number {
    return this.native.numColumns
  }
  /** The DbResult number of rows. */
  public get numRows(): number {
    return this.native.numRows
  }
  /** The DbResult number of affected rows. */
  public get numAffectedRows(): number {
    return this.native.numAffectedRows
  }
  /** Return DbResult number of columns. */
  public GetNumColumns(): number {
    return checkSdkReturn(
      this.native.GetNumColumns(),
      'DbResult:GetNumColumns .emmylua/DbResult.d.lua:11 #1',
      { kind: 'integer' },
    )
  }
  /** Return DbResult number of rows. */
  public GetNumRows(): number {
    return checkSdkReturn(
      this.native.GetNumRows(),
      'DbResult:GetNumRows .emmylua/DbResult.d.lua:14 #1',
      { kind: 'integer' },
    )
  }
  /** Return DbResult number of affected rows. */
  public GetNumAffectedRows(): number {
    return checkSdkReturn(
      this.native.GetNumAffectedRows(),
      'DbResult:GetNumAffectedRows .emmylua/DbResult.d.lua:17 #1',
      { kind: 'integer' },
    )
  }
}
/** 以 DbResultInstance 访问 DbResult 的属性和实例方法。 */
export type DbResult = DbResultInstance

/**
 * 控制帧率、内存和性能分析信息的屏幕显示。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class DebugHudInstance {
  /** @internal */
  public readonly native: Raw.DebugHud
  private constructor(value: Raw.DebugHud) {
    this.native = value
  }
  /** @internal */
  public static wrap(value: Raw.DebugHud): DebugHudInstance {
    return new DebugHudInstance(value)
  }
  /** The DebugHud default style. */
  public get defaultStyle(): XMLFile {
    return XMLFileInstance.wrap(this.native.defaultStyle)
  }
  /** Set the DebugHud default style. */
  public set defaultStyle(value: XMLFile) {
    this.native.defaultStyle = value.native
  }
  /** The DebugHud stats text. */
  public get statsText(): Text {
    return TextInstance.wrap(this.native.statsText)
  }
  /** The DebugHud mode text. */
  public get modeText(): Text {
    return TextInstance.wrap(this.native.modeText)
  }
  /** The DebugHud profiler text. */
  public get profilerText(): Text {
    return TextInstance.wrap(this.native.profilerText)
  }
  /** The DebugHud mode. */
  public get mode(): number {
    return this.native.mode
  }
  /** Set the DebugHud mode. */
  public set mode(value: number) {
    this.native.mode = value
  }
  /** The DebugHud profiler maximum depth. */
  public get profilerMaxDepth(): number {
    return this.native.profilerMaxDepth
  }
  /** Set the DebugHud profiler maximum depth. */
  public set profilerMaxDepth(value: number) {
    this.native.profilerMaxDepth = value
  }
  /** The DebugHud profiler interval. */
  public get profilerInterval(): number {
    return this.native.profilerInterval
  }
  /** Set the DebugHud profiler interval. */
  public set profilerInterval(value: number) {
    this.native.profilerInterval = value
  }
  /** Whether use renderer stats is enabled for DebugHud. */
  public get useRendererStats(): boolean {
    return this.native.useRendererStats
  }
  /** Enable or disable use renderer stats for DebugHud. */
  public set useRendererStats(value: boolean) {
    this.native.useRendererStats = value
  }
  /** Update on DebugHud. */
  public Update(): void {
    const [result] = this.native.Update()
    checkSdkReturn(result, 'DebugHud:Update .emmylua/DebugHud.d.lua:16 #1', {
      kind: 'nil',
    })
  }
  /** Set DebugHud default style. */
  public SetDefaultStyle(style: XMLFile): void {
    const [result] = this.native.SetDefaultStyle(style.native)
    checkSdkReturn(result, 'DebugHud:SetDefaultStyle .emmylua/DebugHud.d.lua:20 #1', {
      kind: 'nil',
    })
  }
  /** Set DebugHud mode. */
  public SetMode(mode: number): void {
    const [result] = this.native.SetMode(mode)
    checkSdkReturn(result, 'DebugHud:SetMode .emmylua/DebugHud.d.lua:24 #1', {
      kind: 'nil',
    })
  }
  /** Set DebugHud profiler maximum depth. */
  public SetProfilerMaxDepth(depth: number): void {
    const [result] = this.native.SetProfilerMaxDepth(depth)
    checkSdkReturn(result, 'DebugHud:SetProfilerMaxDepth .emmylua/DebugHud.d.lua:28 #1', {
      kind: 'nil',
    })
  }
  /** Set DebugHud profiler interval. */
  public SetProfilerInterval(interval: number): void {
    const [result] = this.native.SetProfilerInterval(interval)
    checkSdkReturn(result, 'DebugHud:SetProfilerInterval .emmylua/DebugHud.d.lua:32 #1', {
      kind: 'nil',
    })
  }
  /** Set DebugHud use renderer stats. */
  public SetUseRendererStats(enable: boolean): void {
    const [result] = this.native.SetUseRendererStats(enable)
    checkSdkReturn(result, 'DebugHud:SetUseRendererStats .emmylua/DebugHud.d.lua:36 #1', {
      kind: 'nil',
    })
  }
  /** Toggle on DebugHud using mode. */
  public Toggle(mode: number): void {
    const [result] = this.native.Toggle(mode)
    checkSdkReturn(result, 'DebugHud:Toggle .emmylua/DebugHud.d.lua:40 #1', {
      kind: 'nil',
    })
  }
  /** Toggle DebugHud all. */
  public ToggleAll(): void {
    const [result] = this.native.ToggleAll()
    checkSdkReturn(result, 'DebugHud:ToggleAll .emmylua/DebugHud.d.lua:43 #1', {
      kind: 'nil',
    })
  }
  /** Return DebugHud default style. */
  public GetDefaultStyle(): XMLFile {
    return XMLFileInstance.wrap(
      checkSdkReturn(
        this.native.GetDefaultStyle(),
        'DebugHud:GetDefaultStyle .emmylua/DebugHud.d.lua:46 #1',
        { kind: 'XMLFile', classes: ['XMLFile'] },
      ),
    )
  }
  /** Return DebugHud stats text. */
  public GetStatsText(): Text {
    return TextInstance.wrap(
      checkSdkReturn(
        this.native.GetStatsText(),
        'DebugHud:GetStatsText .emmylua/DebugHud.d.lua:49 #1',
        { kind: 'Text', classes: ['Text'] },
      ),
    )
  }
  /** Return DebugHud mode text. */
  public GetModeText(): Text {
    return TextInstance.wrap(
      checkSdkReturn(
        this.native.GetModeText(),
        'DebugHud:GetModeText .emmylua/DebugHud.d.lua:52 #1',
        { kind: 'Text', classes: ['Text'] },
      ),
    )
  }
  /** Return DebugHud profiler text. */
  public GetProfilerText(): Text {
    return TextInstance.wrap(
      checkSdkReturn(
        this.native.GetProfilerText(),
        'DebugHud:GetProfilerText .emmylua/DebugHud.d.lua:55 #1',
        { kind: 'Text', classes: ['Text'] },
      ),
    )
  }
  /** Return DebugHud mode. */
  public GetMode(): number {
    return checkSdkReturn(this.native.GetMode(), 'DebugHud:GetMode .emmylua/DebugHud.d.lua:58 #1', {
      kind: 'integer',
    })
  }
  /** Return DebugHud profiler maximum depth. */
  public GetProfilerMaxDepth(): number {
    return checkSdkReturn(
      this.native.GetProfilerMaxDepth(),
      'DebugHud:GetProfilerMaxDepth .emmylua/DebugHud.d.lua:61 #1',
      { kind: 'integer' },
    )
  }
  /** Return DebugHud profiler interval. */
  public GetProfilerInterval(): number {
    return checkSdkReturn(
      this.native.GetProfilerInterval(),
      'DebugHud:GetProfilerInterval .emmylua/DebugHud.d.lua:64 #1',
      { kind: 'number' },
    )
  }
  /** Return DebugHud use renderer stats. */
  public GetUseRendererStats(): boolean {
    return checkSdkReturn(
      this.native.GetUseRendererStats(),
      'DebugHud:GetUseRendererStats .emmylua/DebugHud.d.lua:67 #1',
      { kind: 'boolean' },
    )
  }
  /** Set DebugHud app stats. */
  public SetAppStats(label: string, stats: string): void {
    const [result] = this.native.SetAppStats(label, stats)
    checkSdkReturn(result, 'DebugHud:SetAppStats .emmylua/DebugHud.d.lua:77 #1', { kind: 'nil' })
  }
  /** Set DebugHud variant stats. */
  public SetVariantStats(label: string, stats: ApiResources.Variant): void {
    const [result] = this.native.SetAppStats(label, stats.native)
    checkSdkReturn(result, 'DebugHud:SetAppStats .emmylua/DebugHud.d.lua:72 #1', { kind: 'nil' })
  }
  /** Reset DebugHud app stats. */
  public ResetAppStats(label: string): boolean {
    return checkSdkReturn(
      this.native.ResetAppStats(label),
      'DebugHud:ResetAppStats .emmylua/DebugHud.d.lua:81 #1',
      { kind: 'boolean' },
    )
  }
  /** Clear DebugHud app stats. */
  public ClearAppStats(): void {
    const [result] = this.native.ClearAppStats()
    checkSdkReturn(result, 'DebugHud:ClearAppStats .emmylua/DebugHud.d.lua:84 #1', { kind: 'nil' })
  }
}
/** 控制帧率、内存和性能分析信息的屏幕显示。 */
export type DebugHud = DebugHudInstance
/** 控制帧率、内存和性能分析信息的屏幕显示。 */
export const debugHud: DebugHud = DebugHudInstance.wrap(Raw.debugHud)

/**
 * Download manager，继承自 Object。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class DownloadManagerInstance {
  /** @internal */
  public readonly native: Raw.DownloadManager
  private constructor(value: Raw.DownloadManager) {
    this.native = value
  }
  /** @internal */
  public static wrap(value: Raw.DownloadManager): DownloadManagerInstance {
    return new DownloadManagerInstance(value)
  }
  /** The DownloadManager concurrency. */
  public get concurrency(): number {
    return this.native.concurrency
  }
  /** Set the DownloadManager concurrency. */
  public set concurrency(value: number) {
    this.native.concurrency = value
  }
  /** The DownloadManager maximum retry. */
  public get maxRetry(): number {
    return this.native.maxRetry
  }
  /** Set the DownloadManager maximum retry. */
  public set maxRetry(value: number) {
    this.native.maxRetry = value
  }
  /** The DownloadManager timeout. */
  public get timeout(): number {
    return this.native.timeout
  }
  /** Set the DownloadManager timeout. */
  public set timeout(value: number) {
    this.native.timeout = value
  }
  /** The DownloadManager default directory. */
  public get defaultDirectory(): string {
    return this.native.defaultDirectory
  }
  /** Whether compression is enabled for DownloadManager. */
  public get compressionEnabled(): boolean {
    return this.native.compressionEnabled
  }
  /** Enable or disable compression for DownloadManager. */
  public set compressionEnabled(value: boolean) {
    this.native.compressionEnabled = value
  }
  /** The DownloadManager active count. */
  public get activeCount(): number {
    return this.native.activeCount
  }
  /** The DownloadManager pending count. */
  public get pendingCount(): number {
    return this.native.pendingCount
  }
  /** Set maximum concurrent downloads (default: 5) */
  public SetConcurrency(count: number): void {
    const [result] = this.native.SetConcurrency(count)
    checkSdkReturn(result, 'DownloadManager:SetConcurrency .emmylua/DownloadManager.d.lua:59 #1', {
      kind: 'nil',
    })
  }
  /** Get maximum concurrent downloads */
  public GetConcurrency(): number {
    return checkSdkReturn(
      this.native.GetConcurrency(),
      'DownloadManager:GetConcurrency .emmylua/DownloadManager.d.lua:63 #1',
      { kind: 'integer' },
    )
  }
  /** Set maximum retry count for failed downloads (default: 3) */
  public SetMaxRetry(count: number): void {
    const [result] = this.native.SetMaxRetry(count)
    checkSdkReturn(result, 'DownloadManager:SetMaxRetry .emmylua/DownloadManager.d.lua:68 #1', {
      kind: 'nil',
    })
  }
  /** Get maximum retry count */
  public GetMaxRetry(): number {
    return checkSdkReturn(
      this.native.GetMaxRetry(),
      'DownloadManager:GetMaxRetry .emmylua/DownloadManager.d.lua:72 #1',
      { kind: 'integer' },
    )
  }
  /** Set download timeout in milliseconds (default: 30000) */
  public SetTimeout(ms: number): void {
    const [result] = this.native.SetTimeout(ms)
    checkSdkReturn(result, 'DownloadManager:SetTimeout .emmylua/DownloadManager.d.lua:77 #1', {
      kind: 'nil',
    })
  }
  /** Get download timeout in milliseconds */
  public GetTimeout(): number {
    return checkSdkReturn(
      this.native.GetTimeout(),
      'DownloadManager:GetTimeout .emmylua/DownloadManager.d.lua:81 #1',
      { kind: 'integer' },
    )
  }
  /** Get default download directory */
  public GetDefaultDirectory(): string {
    return checkSdkReturn(
      this.native.GetDefaultDirectory(),
      'DownloadManager:GetDefaultDirectory .emmylua/DownloadManager.d.lua:85 #1',
      { kind: 'string' },
    )
  }
  /**
   * Enable/disable HTTP compression (gzip/deflate)
   * When enabled, server compresses response data, reducing transfer by 60-90%
   * Default: enabled. Streaming mode does inflate-on-the-fly.
   */
  public SetCompressionEnabled(enabled: boolean): void {
    const [result] = this.native.SetCompressionEnabled(enabled)
    checkSdkReturn(
      result,
      'DownloadManager:SetCompressionEnabled .emmylua/DownloadManager.d.lua:92 #1',
      { kind: 'nil' },
    )
  }
  /** Check if HTTP compression is enabled */
  public GetCompressionEnabled(): boolean {
    return checkSdkReturn(
      this.native.GetCompressionEnabled(),
      'DownloadManager:GetCompressionEnabled .emmylua/DownloadManager.d.lua:96 #1',
      { kind: 'boolean' },
    )
  }
  /**
   * Set streaming download size threshold in bytes (default: 10MB)
   * Resources larger than this are streamed to disk instead of buffered in memory
   */
  public SetStreamThreshold(bytes: number): void {
    const [result] = this.native.SetStreamThreshold(bytes)
    checkSdkReturn(
      result,
      'DownloadManager:SetStreamThreshold .emmylua/DownloadManager.d.lua:102 #1',
      { kind: 'nil' },
    )
  }
  /** Get streaming download size threshold */
  public GetStreamThreshold(): number {
    return checkSdkReturn(
      this.native.GetStreamThreshold(),
      'DownloadManager:GetStreamThreshold .emmylua/DownloadManager.d.lua:106 #1',
      { kind: 'integer' },
    )
  }
  /**
   * Check if any resolver can handle the resource path
   * @param resourcePath - Resource path (uuid://{uuid} or virtualPath)
   * @returns true if resolvable
   */
  public CanResolve(resourcePath: string): boolean {
    return checkSdkReturn(
      this.native.CanResolve(resourcePath),
      'DownloadManager:CanResolve .emmylua/DownloadManager.d.lua:111 #1',
      { kind: 'boolean' },
    )
  }
  /**
   * Download a single resource (via resolver)
   * @param resourcePath - Resource path (uuid://{uuid} or virtualPath)
   */
  public DownloadResource(resourcePath: string): void {
    const [result] = this.native.DownloadResource(resourcePath)
    checkSdkReturn(
      result,
      'DownloadManager:DownloadResource .emmylua/DownloadManager.d.lua:116 #1',
      { kind: 'nil' },
    )
  }
  /**
   * Cancel a resource download task (via resolver)
   * @param resourcePath - Resource path (uuid://{uuid} or virtualPath)
   * @returns true if cancelled
   */
  public CancelResourceTask(resourcePath: string): boolean {
    return checkSdkReturn(
      this.native.CancelResourceTask(resourcePath),
      'DownloadManager:CancelResourceTask .emmylua/DownloadManager.d.lua:126 #1',
      { kind: 'boolean' },
    )
  }
  /** Cancel a download group by groupId */
  public CancelGroup(groupId: number): void {
    const [result] = this.native.CancelGroup(groupId)
    checkSdkReturn(result, 'DownloadManager:CancelGroup .emmylua/DownloadManager.d.lua:131 #1', {
      kind: 'nil',
    })
  }
  /** Cancel all downloads */
  public CancelAll(): void {
    const [result] = this.native.CancelAll()
    checkSdkReturn(result, 'DownloadManager:CancelAll .emmylua/DownloadManager.d.lua:135 #1', {
      kind: 'nil',
    })
  }
  /**
   * Get resource download state (via resolver)
   * @param resourcePath - Resource path (uuid://{uuid} or virtualPath)
   * @returns download state
   */
  public GetResourceTaskState(resourcePath: string): number {
    return checkSdkReturn(
      this.native.GetResourceTaskState(resourcePath),
      'DownloadManager:GetResourceTaskState .emmylua/DownloadManager.d.lua:140 #1',
      { kind: 'integer' },
    )
  }
  /** Get number of active downloads */
  public GetActiveCount(): number {
    return checkSdkReturn(
      this.native.GetActiveCount(),
      'DownloadManager:GetActiveCount .emmylua/DownloadManager.d.lua:144 #1',
      { kind: 'integer' },
    )
  }
  /** Get number of pending downloads */
  public GetPendingCount(): number {
    return checkSdkReturn(
      this.native.GetPendingCount(),
      'DownloadManager:GetPendingCount .emmylua/DownloadManager.d.lua:148 #1',
      { kind: 'integer' },
    )
  }
  /**
   * Set global download observer callback: function(activeCount, completedTaskBytes)
   * Fires when activeCount changes (task start or complete)
   */
  public SetDownloadObserver(): void {
    const [result] = this.native.SetDownloadObserver()
    checkSdkReturn(
      result,
      'DownloadManager:SetDownloadObserver .emmylua/DownloadManager.d.lua:153 #1',
      { kind: 'nil' },
    )
  }
  /** Clear global download observer */
  public ClearDownloadObserver(): void {
    const [result] = this.native.ClearDownloadObserver()
    checkSdkReturn(
      result,
      'DownloadManager:ClearDownloadObserver .emmylua/DownloadManager.d.lua:157 #1',
      { kind: 'nil' },
    )
  }
  /**
   * Download multiple resources (via resolver)
   * @param resourcePaths - Resource path list
   * @returns groupId
   */
  public DownloadResources(resourcePaths: ReadonlyArray<string>): number {
    return checkSdkReturn(
      this.native.DownloadResources(resourcePaths),
      'DownloadManager:DownloadResources .emmylua/DownloadManager.d.lua:121 #1',
      { kind: 'integer' },
    )
  }
}
/** 以 DownloadManagerInstance 访问 DownloadManager 的属性和实例方法。 */
export type DownloadManager = DownloadManagerInstance

/**
 * Download task，继承自 RefCounted。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class DownloadTaskInstance {
  /** @internal */
  public readonly native: Raw.DownloadTask
  private constructor(value: Raw.DownloadTask) {
    this.native = value
  }
  /** @internal */
  public static wrap(value: Raw.DownloadTask): DownloadTaskInstance {
    return new DownloadTaskInstance(value)
  }
  /** Current download state */
  public get state(): number {
    return this.native.state
  }
  /** Error message (when failed) */
  public get errorMessage(): string {
    return this.native.errorMessage
  }
  /** Progress info for UI display */
  public get downloadedBytes(): number {
    return this.native.downloadedBytes
  }
  /** 归档总字节数。 */
  public get totalBytes(): number {
    return this.native.totalBytes
  }
  /** Check if download succeeded */
  public IsSuccess(): boolean {
    return checkSdkReturn(
      this.native.IsSuccess(),
      'DownloadTask:IsSuccess .emmylua/DownloadManager.d.lua:39 #1',
      { kind: 'boolean' },
    )
  }
  /** Check if download failed */
  public IsFailed(): boolean {
    return checkSdkReturn(
      this.native.IsFailed(),
      'DownloadTask:IsFailed .emmylua/DownloadManager.d.lua:43 #1',
      { kind: 'boolean' },
    )
  }
}
/** 以 DownloadTaskInstance 访问 DownloadTask 的属性和实例方法。 */
export type DownloadTask = DownloadTaskInstance

/**
 * File selector，继承自 Object。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class FileSelectorInstance {
  /** @internal */
  public readonly native: Raw.FileSelector
  private constructor(value: Raw.FileSelector) {
    this.native = value
  }
  /** @internal */
  public static wrap(value: Raw.FileSelector): FileSelectorInstance {
    return new FileSelectorInstance(value)
  }
  /** The FileSelector default style. */
  public get defaultStyle(): XMLFile {
    return XMLFileInstance.wrap(this.native.defaultStyle)
  }
  /** Set the FileSelector default style. */
  public set defaultStyle(value: XMLFile) {
    this.native.defaultStyle = value.native
  }
  /** The FileSelector title text. */
  public get titleText(): Text {
    return TextInstance.wrap(this.native.titleText)
  }
  /** The FileSelector title. */
  public get title(): string {
    return this.native.title
  }
  /** Set the FileSelector title. */
  public set title(value: string) {
    this.native.title = value
  }
  /** The FileSelector path. */
  public get path(): string {
    return this.native.path
  }
  /** Set the FileSelector path. */
  public set path(value: string) {
    this.native.path = value
  }
  /** 文件名。 */
  public get fileName(): string {
    return this.native.fileName
  }
  /** 设置文件名。 */
  public set fileName(value: string) {
    this.native.fileName = value
  }
  /** The FileSelector filter. */
  public get filter(): string {
    return this.native.filter
  }
  /** The FileSelector filter index. */
  public get filterIndex(): number {
    return this.native.filterIndex
  }
  /** Whether directory mode is enabled for FileSelector. */
  public get directoryMode(): boolean {
    return this.native.directoryMode
  }
  /** Enable or disable directory mode for FileSelector. */
  public set directoryMode(value: boolean) {
    this.native.directoryMode = value
  }
  /** Set FileSelector default style. */
  public SetDefaultStyle(style: XMLFile): void {
    const [result] = this.native.SetDefaultStyle(style.native)
    checkSdkReturn(result, 'FileSelector:SetDefaultStyle .emmylua/FileSelector.d.lua:35 #1', {
      kind: 'nil',
    })
  }
  /** Set FileSelector title. */
  public SetTitle(text: string): void {
    const [result] = this.native.SetTitle(text)
    checkSdkReturn(result, 'FileSelector:SetTitle .emmylua/FileSelector.d.lua:39 #1', {
      kind: 'nil',
    })
  }
  /** Set FileSelector button texts. */
  public SetButtonTexts(okText: string, cancelText: string): void {
    const [result] = this.native.SetButtonTexts(okText, cancelText)
    checkSdkReturn(result, 'FileSelector:SetButtonTexts .emmylua/FileSelector.d.lua:44 #1', {
      kind: 'nil',
    })
  }
  /** Set FileSelector path. */
  public SetPath(path: string): void {
    const [result] = this.native.SetPath(path)
    checkSdkReturn(result, 'FileSelector:SetPath .emmylua/FileSelector.d.lua:48 #1', {
      kind: 'nil',
    })
  }
  /** Set FileSelector file name. */
  public SetFileName(fileName: string): void {
    const [result] = this.native.SetFileName(fileName)
    checkSdkReturn(result, 'FileSelector:SetFileName .emmylua/FileSelector.d.lua:52 #1', {
      kind: 'nil',
    })
  }
  /** Set FileSelector filters. */
  public SetFilters(filters: ReadonlyArray<string>, defaultIndex: number): void {
    const [result] = this.native.SetFilters(filters, defaultIndex)
    checkSdkReturn(result, 'FileSelector:SetFilters .emmylua/FileSelector.d.lua:57 #1', {
      kind: 'nil',
    })
  }
  /** Set FileSelector directory mode. */
  public SetDirectoryMode(enable: boolean): void {
    const [result] = this.native.SetDirectoryMode(enable)
    checkSdkReturn(result, 'FileSelector:SetDirectoryMode .emmylua/FileSelector.d.lua:61 #1', {
      kind: 'nil',
    })
  }
  /** Update FileSelector elements. */
  public UpdateElements(): void {
    const [result] = this.native.UpdateElements()
    checkSdkReturn(result, 'FileSelector:UpdateElements .emmylua/FileSelector.d.lua:64 #1', {
      kind: 'nil',
    })
  }
  /** Return FileSelector default style. */
  public GetDefaultStyle(): XMLFile {
    return XMLFileInstance.wrap(
      checkSdkReturn(
        this.native.GetDefaultStyle(),
        'FileSelector:GetDefaultStyle .emmylua/FileSelector.d.lua:67 #1',
        { kind: 'XMLFile', classes: ['XMLFile'] },
      ),
    )
  }
  /** Return FileSelector title text. */
  public GetTitleText(): Text {
    return TextInstance.wrap(
      checkSdkReturn(
        this.native.GetTitleText(),
        'FileSelector:GetTitleText .emmylua/FileSelector.d.lua:73 #1',
        { kind: 'Text', classes: ['Text'] },
      ),
    )
  }
  /** Return FileSelector title. */
  public GetTitle(): string {
    return checkSdkReturn(
      this.native.GetTitle(),
      'FileSelector:GetTitle .emmylua/FileSelector.d.lua:97 #1',
      { kind: 'string' },
    )
  }
  /** 提取文件路径中的目录部分。 */
  public GetPath(): string {
    return checkSdkReturn(
      this.native.GetPath(),
      'FileSelector:GetPath .emmylua/FileSelector.d.lua:100 #1',
      { kind: 'string' },
    )
  }
  /** 从路径中提取不含扩展名的文件名。 */
  public GetFileName(): string {
    return checkSdkReturn(
      this.native.GetFileName(),
      'FileSelector:GetFileName .emmylua/FileSelector.d.lua:103 #1',
      { kind: 'string' },
    )
  }
  /** Return FileSelector filter. */
  public GetFilter(): string {
    return checkSdkReturn(
      this.native.GetFilter(),
      'FileSelector:GetFilter .emmylua/FileSelector.d.lua:106 #1',
      { kind: 'string' },
    )
  }
  /** Return FileSelector filter index. */
  public GetFilterIndex(): number {
    return checkSdkReturn(
      this.native.GetFilterIndex(),
      'FileSelector:GetFilterIndex .emmylua/FileSelector.d.lua:109 #1',
      { kind: 'integer' },
    )
  }
  /** Return FileSelector directory mode. */
  public GetDirectoryMode(): boolean {
    return checkSdkReturn(
      this.native.GetDirectoryMode(),
      'FileSelector:GetDirectoryMode .emmylua/FileSelector.d.lua:112 #1',
      { kind: 'boolean' },
    )
  }
  /** 创建使用默认参数的 FileSelector。 */
  public static new(): FileSelector {
    return FileSelectorInstance.wrap(
      checkSdkReturn(Raw.FileSelector.new(), 'FileSelector.new .emmylua/FileSelector.d.lua:31 #1', {
        kind: 'FileSelector',
        classes: ['FileSelector'],
      }),
    )
  }
  /** The FileSelector window. */
  public get window(): Window {
    return WindowInstance.wrap(this.native.window)
  }

  /** The FileSelector file list. */
  public get fileList(): ListView {
    return ListViewInstance.wrap(this.native.fileList)
  }

  /** The FileSelector path edit. */
  public get pathEdit(): LineEdit {
    return LineEditInstance.wrap(this.native.pathEdit)
  }

  /** The FileSelector file name edit. */
  public get fileNameEdit(): LineEdit {
    return LineEditInstance.wrap(this.native.fileNameEdit)
  }

  /** The FileSelector filter list. */
  public get filterList(): DropDownList {
    return DropDownListInstance.wrap(this.native.filterList)
  }

  /** The FileSelector ok button. */
  public get okButton(): Button {
    return ButtonInstance.wrap(this.native.okButton)
  }

  /** The FileSelector cancel button. */
  public get cancelButton(): Button {
    return ButtonInstance.wrap(this.native.cancelButton)
  }

  /** The FileSelector close button. */
  public get closeButton(): Button {
    return ButtonInstance.wrap(this.native.closeButton)
  }

  /** Return FileSelector window. */
  public GetWindow(): Window {
    return WindowInstance.wrap(
      checkSdkReturn(
        this.native.GetWindow(),
        'FileSelector:GetWindow .emmylua/FileSelector.d.lua:70 #1',
        { kind: 'Window', classes: ['Window', 'View3D'] },
      ),
    )
  }

  /** Return FileSelector file list. */
  public GetFileList(): ListView {
    return ListViewInstance.wrap(
      checkSdkReturn(
        this.native.GetFileList(),
        'FileSelector:GetFileList .emmylua/FileSelector.d.lua:76 #1',
        { kind: 'ListView', classes: ['ListView'] },
      ),
    )
  }

  /** Return FileSelector path edit. */
  public GetPathEdit(): LineEdit {
    return LineEditInstance.wrap(
      checkSdkReturn(
        this.native.GetPathEdit(),
        'FileSelector:GetPathEdit .emmylua/FileSelector.d.lua:79 #1',
        { kind: 'LineEdit', classes: ['LineEdit'] },
      ),
    )
  }

  /** Return FileSelector file name edit. */
  public GetFileNameEdit(): LineEdit {
    return LineEditInstance.wrap(
      checkSdkReturn(
        this.native.GetFileNameEdit(),
        'FileSelector:GetFileNameEdit .emmylua/FileSelector.d.lua:82 #1',
        { kind: 'LineEdit', classes: ['LineEdit'] },
      ),
    )
  }

  /** Return FileSelector filter list. */
  public GetFilterList(): DropDownList {
    return DropDownListInstance.wrap(
      checkSdkReturn(
        this.native.GetFilterList(),
        'FileSelector:GetFilterList .emmylua/FileSelector.d.lua:85 #1',
        { kind: 'DropDownList', classes: ['DropDownList'] },
      ),
    )
  }

  /** Return FileSelector OK button. */
  public GetOKButton(): Button {
    return ButtonInstance.wrap(
      checkSdkReturn(
        this.native.GetOKButton(),
        'FileSelector:GetOKButton .emmylua/FileSelector.d.lua:88 #1',
        { kind: 'Button', classes: ['Button', 'DropDownList', 'Menu'] },
      ),
    )
  }

  /** Return FileSelector cancel button. */
  public GetCancelButton(): Button {
    return ButtonInstance.wrap(
      checkSdkReturn(
        this.native.GetCancelButton(),
        'FileSelector:GetCancelButton .emmylua/FileSelector.d.lua:91 #1',
        { kind: 'Button', classes: ['Button', 'DropDownList', 'Menu'] },
      ),
    )
  }

  /** Return FileSelector close button. */
  public GetCloseButton(): Button {
    return ButtonInstance.wrap(
      checkSdkReturn(
        this.native.GetCloseButton(),
        'FileSelector:GetCloseButton .emmylua/FileSelector.d.lua:94 #1',
        { kind: 'Button', classes: ['Button', 'DropDownList', 'Menu'] },
      ),
    )
  }
}
/** 以 FileSelectorInstance 访问 FileSelector 的属性和实例方法。 */
export type FileSelector = FileSelectorInstance
/** 创建使用默认参数的 FileSelector。 */
export function FileSelector(): FileSelector {
  return FileSelectorInstance.wrap(
    checkSdkReturn(Raw.FileSelector(), 'FileSelector .emmylua/FileSelector.d.lua:12 #1', {
      kind: 'FileSelector',
      classes: ['FileSelector'],
    }),
  )
}

/**
 * 与指定服务端交换 HTTP 请求和响应。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class HttpClientInstance {
  /** @internal */
  public readonly native: Raw.HttpClient
  private constructor(value: Raw.HttpClient) {
    this.native = value
  }
  /** @internal */
  public static wrap(value: Raw.HttpClient): HttpClientInstance {
    return new HttpClientInstance(value)
  }
  /** Set HttpClient url. */
  public SetUrl(url: string): HttpClient {
    return HttpClientInstance.wrap(
      checkSdkReturn(this.native.SetUrl(url), 'HttpClient:SetUrl .emmylua/HttpClient.d.lua:23 #1', {
        kind: 'HttpClient',
        classes: ['HttpClient'],
      }),
    )
  }
  /** Set HttpClient method. */
  public SetMethod(method: number): HttpClient {
    return HttpClientInstance.wrap(
      checkSdkReturn(
        this.native.SetMethod(method),
        'HttpClient:SetMethod .emmylua/HttpClient.d.lua:27 #1',
        { kind: 'HttpClient', classes: ['HttpClient'] },
      ),
    )
  }
  /** Add HttpClient query. */
  public AddQuery(key: string, value: string): HttpClient {
    return HttpClientInstance.wrap(
      checkSdkReturn(
        this.native.AddQuery(key, value),
        'HttpClient:AddQuery .emmylua/HttpClient.d.lua:32 #1',
        { kind: 'HttpClient', classes: ['HttpClient'] },
      ),
    )
  }
  /** Add HttpClient header. */
  public AddHeader(key: string, value: string): HttpClient {
    return HttpClientInstance.wrap(
      checkSdkReturn(
        this.native.AddHeader(key, value),
        'HttpClient:AddHeader .emmylua/HttpClient.d.lua:37 #1',
        { kind: 'HttpClient', classes: ['HttpClient'] },
      ),
    )
  }
  /** Set HttpClient body. */
  public SetBody(data: string): HttpClient {
    return HttpClientInstance.wrap(
      checkSdkReturn(
        this.native.SetBody(data),
        'HttpClient:SetBody .emmylua/HttpClient.d.lua:41 #1',
        { kind: 'HttpClient', classes: ['HttpClient'] },
      ),
    )
  }
  /** Set HttpClient content type. */
  public SetContentType(contentType: string): HttpClient {
    return HttpClientInstance.wrap(
      checkSdkReturn(
        this.native.SetContentType(contentType),
        'HttpClient:SetContentType .emmylua/HttpClient.d.lua:45 #1',
        { kind: 'HttpClient', classes: ['HttpClient'] },
      ),
    )
  }
  /** Set HttpClient timeout. */
  public SetTimeout(msecs: number): HttpClient {
    return HttpClientInstance.wrap(
      checkSdkReturn(
        this.native.SetTimeout(msecs),
        'HttpClient:SetTimeout .emmylua/HttpClient.d.lua:49 #1',
        { kind: 'HttpClient', classes: ['HttpClient'] },
      ),
    )
  }
  /** Send on HttpClient. */
  public Send(): void {
    const [result] = this.native.Send()
    checkSdkReturn(result, 'HttpClient:Send .emmylua/HttpClient.d.lua:64 #1', {
      kind: 'nil',
    })
  }
  /** Cancel on HttpClient. */
  public Cancel(): void {
    const [result] = this.native.Cancel()
    checkSdkReturn(result, 'HttpClient:Cancel .emmylua/HttpClient.d.lua:67 #1', {
      kind: 'nil',
    })
  }

  /** On success on HttpClient using callback. */
  public OnSuccess(
    callback: (this: void, client: HttpClientInstance, response: HttpResponseInstance) => void,
  ): HttpClientInstance {
    return HttpClientInstance.wrap(
      checkSdkReturn(
        this.native.OnSuccess((client, response) => {
          callback(HttpClientInstance.wrap(client), HttpResponseInstance.wrap(response))
        }),
        'HttpClient:OnSuccess .emmylua/HttpClient.d.lua:53 #1',
        { kind: 'HttpClient', classes: ['HttpClient'] },
      ),
    )
  }

  /** On error on HttpClient using callback. */
  public OnError(
    callback: (this: void, client: HttpClientInstance, statusCode: number, message: string) => void,
  ): HttpClientInstance {
    return HttpClientInstance.wrap(
      checkSdkReturn(
        this.native.OnError((client, statusCode, message) => {
          callback(HttpClientInstance.wrap(client), statusCode, message)
        }),
        'HttpClient:OnError .emmylua/HttpClient.d.lua:57 #1',
        { kind: 'HttpClient', classes: ['HttpClient'] },
      ),
    )
  }

  /** On progress on HttpClient using callback. */
  public OnProgress(
    callback: (this: void, client: HttpClientInstance, downloaded: number, total: number) => void,
  ): HttpClientInstance {
    return HttpClientInstance.wrap(
      checkSdkReturn(
        this.native.OnProgress((client, downloaded, total) => {
          callback(HttpClientInstance.wrap(client), downloaded, total)
        }),
        'HttpClient:OnProgress .emmylua/HttpClient.d.lua:61 #1',
        { kind: 'HttpClient', classes: ['HttpClient'] },
      ),
    )
  }
}
/** 与指定服务端交换 HTTP 请求和响应。 */
export type HttpClient = HttpClientInstance

/**
 * 发起 HTTP 请求并管理下载任务。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class HttpManagerInstance {
  /** @internal */
  public readonly native: Raw.HttpManager
  private constructor(value: Raw.HttpManager) {
    this.native = value
  }
  /** @internal */
  public static wrap(value: Raw.HttpManager): HttpManagerInstance {
    return new HttpManagerInstance(value)
  }
  /** The HttpManager active request count. */
  public get activeRequestCount(): number {
    return this.native.activeRequestCount
  }
  /** Create on HttpManager. */
  public Create(): HttpClient {
    return HttpClientInstance.wrap(
      checkSdkReturn(this.native.Create(), 'HttpManager:Create .emmylua/HttpManager.d.lua:9 #1', {
        kind: 'HttpClient',
        classes: ['HttpClient'],
      }),
    )
  }
  /** 取消所有进行中的请求 */
  public CancelAllRequests(): void {
    const [result] = this.native.CancelAllRequests()
    checkSdkReturn(result, 'HttpManager:CancelAllRequests .emmylua/HttpManager.d.lua:13 #1', {
      kind: 'nil',
    })
  }
  /** 获取当前活动的请求数量 */
  public GetActiveRequestCount(): number {
    return checkSdkReturn(
      this.native.GetActiveRequestCount(),
      'HttpManager:GetActiveRequestCount .emmylua/HttpManager.d.lua:17 #1',
      { kind: 'integer' },
    )
  }
}
/** 发起 HTTP 请求并管理下载任务。 */
export type HttpManager = HttpManagerInstance
/** 发起 HTTP 请求并管理下载任务。 */
export const http: HttpManager = HttpManagerInstance.wrap(Raw.http)

/**
 * Http request，继承自 RefCounted。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class HttpRequestInstance {
  /** @internal */
  public readonly native: Raw.HttpRequest
  private constructor(value: Raw.HttpRequest) {
    this.native = value
  }
  /** @internal */
  public static wrap(value: Raw.HttpRequest): HttpRequestInstance {
    return new HttpRequestInstance(value)
  }
  /** The HttpRequest URL. */
  public get URL(): string {
    return this.native.URL
  }
  /** The HttpRequest verb. */
  public get verb(): string {
    return this.native.verb
  }
  /** 失败时的错误信息。 */
  public get error(): string {
    return this.native.error
  }
  /** The HttpRequest state. */
  public get state(): number {
    return this.native.state
  }
  /** The HttpRequest available size. */
  public get availableSize(): number {
    return this.native.availableSize
  }
  /** 是否已打开。 */
  public get open(): boolean {
    return this.native.open
  }
  /** Return HttpRequest URL. */
  public GetURL(): string {
    return checkSdkReturn(
      this.native.GetURL(),
      'HttpRequest:GetURL .emmylua/HttpRequest.d.lua:26 #1',
      { kind: 'string' },
    )
  }
  /** Return HttpRequest verb. */
  public GetVerb(): string {
    return checkSdkReturn(
      this.native.GetVerb(),
      'HttpRequest:GetVerb .emmylua/HttpRequest.d.lua:29 #1',
      { kind: 'string' },
    )
  }
  /** Return HttpRequest error. */
  public GetError(): string {
    return checkSdkReturn(
      this.native.GetError(),
      'HttpRequest:GetError .emmylua/HttpRequest.d.lua:32 #1',
      { kind: 'string' },
    )
  }
  /** Return HttpRequest state. */
  public GetState(): number {
    return checkSdkReturn(
      this.native.GetState(),
      'HttpRequest:GetState .emmylua/HttpRequest.d.lua:35 #1',
      { kind: 'integer' },
    )
  }
  /** Return HttpRequest available size. */
  public GetAvailableSize(): number {
    return checkSdkReturn(
      this.native.GetAvailableSize(),
      'HttpRequest:GetAvailableSize .emmylua/HttpRequest.d.lua:38 #1',
      { kind: 'integer' },
    )
  }
  /** 判断文件或连接是否已经打开。 */
  public IsOpen(): boolean {
    return checkSdkReturn(
      this.native.IsOpen(),
      'HttpRequest:IsOpen .emmylua/HttpRequest.d.lua:41 #1',
      { kind: 'boolean' },
    )
  }
  /** 从当前位置读取指定字节数的数据。 */
  public Read(size: number): VectorBuffer {
    return VectorBufferInstance.wrap(
      checkSdkReturn(this.native.Read(size), 'HttpRequest:Read .emmylua/HttpRequest.d.lua:45 #1', {
        kind: 'VectorBuffer',
        classes: ['VectorBuffer'],
      }),
    )
  }
  /** Check whether HttpRequest is eof. */
  public IsEof(): boolean {
    return checkSdkReturn(
      this.native.IsEof(),
      'HttpRequest:IsEof .emmylua/HttpRequest.d.lua:48 #1',
      { kind: 'boolean' },
    )
  }
  /** Read int from HttpRequest. */
  public ReadInt(): number {
    return checkSdkReturn(
      this.native.ReadInt(),
      'HttpRequest:ReadInt .emmylua/HttpRequest.d.lua:51 #1',
      { kind: 'integer' },
    )
  }
  /** Read short from HttpRequest. */
  public ReadShort(): number {
    return checkSdkReturn(
      this.native.ReadShort(),
      'HttpRequest:ReadShort .emmylua/HttpRequest.d.lua:54 #1',
      { kind: 'integer' },
    )
  }
  /** Read byte from HttpRequest. */
  public ReadByte(): number {
    return checkSdkReturn(
      this.native.ReadByte(),
      'HttpRequest:ReadByte .emmylua/HttpRequest.d.lua:57 #1',
      { kind: 'integer' },
    )
  }
  /** Read U int from HttpRequest. */
  public ReadUInt(): number {
    return checkSdkReturn(
      this.native.ReadUInt(),
      'HttpRequest:ReadUInt .emmylua/HttpRequest.d.lua:60 #1',
      { kind: 'integer' },
    )
  }
  /** Read U short from HttpRequest. */
  public ReadUShort(): number {
    return checkSdkReturn(
      this.native.ReadUShort(),
      'HttpRequest:ReadUShort .emmylua/HttpRequest.d.lua:63 #1',
      { kind: 'integer' },
    )
  }
  /** Read U byte from HttpRequest. */
  public ReadUByte(): number {
    return checkSdkReturn(
      this.native.ReadUByte(),
      'HttpRequest:ReadUByte .emmylua/HttpRequest.d.lua:66 #1',
      { kind: 'number' },
    )
  }
  /** Read bool from HttpRequest. */
  public ReadBool(): boolean {
    return checkSdkReturn(
      this.native.ReadBool(),
      'HttpRequest:ReadBool .emmylua/HttpRequest.d.lua:69 #1',
      { kind: 'boolean' },
    )
  }
  /** Read float from HttpRequest. */
  public ReadFloat(): number {
    return checkSdkReturn(
      this.native.ReadFloat(),
      'HttpRequest:ReadFloat .emmylua/HttpRequest.d.lua:72 #1',
      { kind: 'number' },
    )
  }
  /** Read double from HttpRequest. */
  public ReadDouble(): number {
    return checkSdkReturn(
      this.native.ReadDouble(),
      'HttpRequest:ReadDouble .emmylua/HttpRequest.d.lua:75 #1',
      { kind: 'number' },
    )
  }
  /** Read integer rect from HttpRequest. */
  public ReadIntRect(): IntRect {
    return IntRectInstance.wrap(
      checkSdkReturn(
        this.native.ReadIntRect(),
        'HttpRequest:ReadIntRect .emmylua/HttpRequest.d.lua:78 #1',
        { kind: 'IntRect', classes: ['IntRect'] },
      ),
    )
  }
  /** Read integer vector2 from HttpRequest. */
  public ReadIntVector2(): IntVector2 {
    return IntVector2Instance.wrap(
      checkSdkReturn(
        this.native.ReadIntVector2(),
        'HttpRequest:ReadIntVector2 .emmylua/HttpRequest.d.lua:81 #1',
        { kind: 'IntVector2', classes: ['IntVector2'] },
      ),
    )
  }
  /** Read integer vector3 from HttpRequest. */
  public ReadIntVector3(): IntVector3 {
    return IntVector3Instance.wrap(
      checkSdkReturn(
        this.native.ReadIntVector3(),
        'HttpRequest:ReadIntVector3 .emmylua/HttpRequest.d.lua:84 #1',
        { kind: 'IntVector3', classes: ['IntVector3'] },
      ),
    )
  }
  /** Read rect from HttpRequest. */
  public ReadRect(): Rect {
    return RectInstance.wrap(
      checkSdkReturn(
        this.native.ReadRect(),
        'HttpRequest:ReadRect .emmylua/HttpRequest.d.lua:87 #1',
        { kind: 'Rect', classes: ['Rect'] },
      ),
    )
  }
  /** Read vector2 from HttpRequest. */
  public ReadVector2(): Vector2 {
    return Vector2Instance.wrap(
      checkSdkReturn(
        this.native.ReadVector2(),
        'HttpRequest:ReadVector2 .emmylua/HttpRequest.d.lua:90 #1',
        { kind: 'Vector2', classes: ['Vector2'] },
      ),
    )
  }
  /** Read vector3 from HttpRequest. */
  public ReadVector3(): Vector3 {
    return Vector3Instance.wrap(
      checkSdkReturn(
        this.native.ReadVector3(),
        'HttpRequest:ReadVector3 .emmylua/HttpRequest.d.lua:93 #1',
        { kind: 'Vector3', classes: ['Vector3'] },
      ),
    )
  }
  /** Read packed vector3 from HttpRequest. */
  public ReadPackedVector3(maxAbsCoord: number): Vector3 {
    return Vector3Instance.wrap(
      checkSdkReturn(
        this.native.ReadPackedVector3(maxAbsCoord),
        'HttpRequest:ReadPackedVector3 .emmylua/HttpRequest.d.lua:97 #1',
        { kind: 'Vector3', classes: ['Vector3'] },
      ),
    )
  }
  /** Read vector4 from HttpRequest. */
  public ReadVector4(): Vector4 {
    return Vector4Instance.wrap(
      checkSdkReturn(
        this.native.ReadVector4(),
        'HttpRequest:ReadVector4 .emmylua/HttpRequest.d.lua:100 #1',
        { kind: 'Vector4', classes: ['Vector4'] },
      ),
    )
  }
  /** Read quaternion from HttpRequest. */
  public ReadQuaternion(): Quaternion {
    return QuaternionInstance.wrap(
      checkSdkReturn(
        this.native.ReadQuaternion(),
        'HttpRequest:ReadQuaternion .emmylua/HttpRequest.d.lua:103 #1',
        { kind: 'Quaternion', classes: ['Quaternion'] },
      ),
    )
  }
  /** Read packed quaternion from HttpRequest. */
  public ReadPackedQuaternion(): Quaternion {
    return QuaternionInstance.wrap(
      checkSdkReturn(
        this.native.ReadPackedQuaternion(),
        'HttpRequest:ReadPackedQuaternion .emmylua/HttpRequest.d.lua:106 #1',
        { kind: 'Quaternion', classes: ['Quaternion'] },
      ),
    )
  }
  /** Read matrix3 from HttpRequest. */
  public ReadMatrix3(): Matrix3 {
    return Matrix3Instance.wrap(
      checkSdkReturn(
        this.native.ReadMatrix3(),
        'HttpRequest:ReadMatrix3 .emmylua/HttpRequest.d.lua:109 #1',
        { kind: 'Matrix3', classes: ['Matrix3'] },
      ),
    )
  }
  /** Read matrix3x4 from HttpRequest. */
  public ReadMatrix3x4(): Matrix3x4 {
    return Matrix3x4Instance.wrap(
      checkSdkReturn(
        this.native.ReadMatrix3x4(),
        'HttpRequest:ReadMatrix3x4 .emmylua/HttpRequest.d.lua:112 #1',
        { kind: 'Matrix3x4', classes: ['Matrix3x4'] },
      ),
    )
  }
  /** Read matrix4 from HttpRequest. */
  public ReadMatrix4(): Matrix4 {
    return Matrix4Instance.wrap(
      checkSdkReturn(
        this.native.ReadMatrix4(),
        'HttpRequest:ReadMatrix4 .emmylua/HttpRequest.d.lua:115 #1',
        { kind: 'Matrix4', classes: ['Matrix4'] },
      ),
    )
  }
  /** Read color from HttpRequest. */
  public ReadColor(): Color {
    return ColorInstance.wrap(
      checkSdkReturn(
        this.native.ReadColor(),
        'HttpRequest:ReadColor .emmylua/HttpRequest.d.lua:118 #1',
        { kind: 'Color', classes: ['Color'] },
      ),
    )
  }
  /** Read bounding box from HttpRequest. */
  public ReadBoundingBox(): BoundingBox {
    return BoundingBoxInstance.wrap(
      checkSdkReturn(
        this.native.ReadBoundingBox(),
        'HttpRequest:ReadBoundingBox .emmylua/HttpRequest.d.lua:121 #1',
        { kind: 'BoundingBox', classes: ['BoundingBox'] },
      ),
    )
  }
  /** Read string from HttpRequest. */
  public ReadString(): string {
    return checkSdkReturn(
      this.native.ReadString(),
      'HttpRequest:ReadString .emmylua/HttpRequest.d.lua:124 #1',
      { kind: 'string' },
    )
  }
  /** Read file ID from HttpRequest. */
  public ReadFileID(): string {
    return checkSdkReturn(
      this.native.ReadFileID(),
      'HttpRequest:ReadFileID .emmylua/HttpRequest.d.lua:127 #1',
      { kind: 'string' },
    )
  }
  /** Read buffer from HttpRequest. */
  public ReadBuffer(): VectorBuffer {
    return VectorBufferInstance.wrap(
      checkSdkReturn(
        this.native.ReadBuffer(),
        'HttpRequest:ReadBuffer .emmylua/HttpRequest.d.lua:133 #1',
        { kind: 'VectorBuffer', classes: ['VectorBuffer'] },
      ),
    )
  }
  /** Read resource ref from HttpRequest. */
  public ReadResourceRef(): ResourceRef {
    return ResourceRefInstance.wrap(
      checkSdkReturn(
        this.native.ReadResourceRef(),
        'HttpRequest:ReadResourceRef .emmylua/HttpRequest.d.lua:136 #1',
        { kind: 'ResourceRef', classes: ['ResourceRef'] },
      ),
    )
  }
  /** Read resource ref list from HttpRequest. */
  public ReadResourceRefList(): ResourceRefList {
    return ResourceRefListInstance.wrap(
      checkSdkReturn(
        this.native.ReadResourceRefList(),
        'HttpRequest:ReadResourceRefList .emmylua/HttpRequest.d.lua:139 #1',
        { kind: 'ResourceRefList', classes: ['ResourceRefList'] },
      ),
    )
  }
  /** Read variant from HttpRequest. */
  public ReadVariant(): Variant {
    return VariantInstance.wrap(
      checkSdkReturn(
        this.native.ReadVariant(),
        'HttpRequest:ReadVariant .emmylua/HttpRequest.d.lua:142 #1',
        { kind: 'Variant', classes: ['Variant'] },
      ),
    )
  }
  /** Read variant map from HttpRequest. */
  public ReadVariantMap(): VariantMap {
    return VariantMapInstance.wrap(
      checkSdkReturn(
        this.native.ReadVariantMap(),
        'HttpRequest:ReadVariantMap .emmylua/HttpRequest.d.lua:152 #1',
        { kind: 'VariantMap', classes: ['VariantMap'] },
      ),
    )
  }
  /** Read VLE from HttpRequest. */
  public ReadVLE(): number {
    return checkSdkReturn(
      this.native.ReadVLE(),
      'HttpRequest:ReadVLE .emmylua/HttpRequest.d.lua:155 #1',
      { kind: 'integer' },
    )
  }
  /** Read net ID from HttpRequest. */
  public ReadNetID(): number {
    return checkSdkReturn(
      this.native.ReadNetID(),
      'HttpRequest:ReadNetID .emmylua/HttpRequest.d.lua:158 #1',
      { kind: 'integer' },
    )
  }
  /** Read line from HttpRequest. */
  public ReadLine(): string {
    return checkSdkReturn(
      this.native.ReadLine(),
      'HttpRequest:ReadLine .emmylua/HttpRequest.d.lua:161 #1',
      { kind: 'string' },
    )
  }
  /** Read string hash from HttpRequest. */
  public ReadStringHash(): StringHash {
    const hash = checkSdkReturn(
      this.native.ReadStringHash(),
      'HttpRequest:ReadStringHash .emmylua/HttpRequest.d.lua:130 #1',
      {
        kind: 'union',
        alternatives: [{ kind: 'StringHash', classes: ['StringHash'] }, { kind: 'string' }],
      },
    )
    return typeof hash === 'string' ? StringHash(hash) : StringHashInstance.wrap(hash)
  }

  /** Read variant by type from HttpRequest. */
  public ReadVariantByType(typeValue: number): Variant {
    return VariantInstance.wrap(
      checkSdkReturn(
        this.native.ReadVariant(typeValue),
        'HttpRequest:ReadVariant .emmylua/HttpRequest.d.lua:146 #1',
        { kind: 'Variant', classes: ['Variant'] },
      ),
    )
  }
  /** Read variant vector from HttpRequest. */
  public ReadVariantVector(): ReadonlyArray<ApiResources.VariantInstance> {
    return checkSdkReturn(
      this.native.ReadVariantVector(),
      'HttpRequest:ReadVariantVector .emmylua/HttpRequest.d.lua:149 #1',
      { kind: 'array', element: { kind: 'Variant', classes: ['Variant'] } },
    ).map((value) => ApiResources.VariantInstance.wrap(value))
  }
}
/** 以 HttpRequestInstance 访问 HttpRequest 的属性和实例方法。 */
export type HttpRequest = HttpRequestInstance

/**
 * HTTP 请求的状态、响应头和正文。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class HttpResponseInstance {
  /** @internal */
  public readonly native: Raw.HttpResponse
  private constructor(value: Raw.HttpResponse) {
    this.native = value
  }
  /** @internal */
  public static wrap(value: Raw.HttpResponse): HttpResponseInstance {
    return new HttpResponseInstance(value)
  }
  /** 状态码 (等同于 GetStatusCode()) */
  public get statusCode(): number {
    return this.native.statusCode
  }
  /** 状态文本 (等同于 GetStatusText()) */
  public get statusText(): string {
    return this.native.statusText
  }
  /** 是否成功 (等同于 IsSuccess()) */
  public get success(): boolean {
    return this.native.success
  }
  /** 响应数据字符串 (等同于 GetDataAsString()) */
  public get dataAsString(): string {
    return this.native.dataAsString
  }
  /** 已下载字节数 (等同于 GetDownloadedBytes()) */
  public get downloadedBytes(): number {
    return this.native.downloadedBytes
  }
  /** 总字节数 (等同于 GetTotalBytes()) */
  public get totalBytes(): number {
    return this.native.totalBytes
  }
  /** 进度 0.0-1.0 (等同于 GetProgress()) */
  public get progress(): number {
    return this.native.progress
  }
  /** 获取状态码 */
  public GetStatusCode(): number {
    return checkSdkReturn(
      this.native.GetStatusCode(),
      'HttpResponse:GetStatusCode .emmylua/HttpResponse.d.lua:16 #1',
      { kind: 'integer' },
    )
  }
  /** 获取状态文本 */
  public GetStatusText(): string {
    return checkSdkReturn(
      this.native.GetStatusText(),
      'HttpResponse:GetStatusText .emmylua/HttpResponse.d.lua:20 #1',
      { kind: 'string' },
    )
  }
  /** 判断请求是否成功（2xx） */
  public IsSuccess(): boolean {
    return checkSdkReturn(
      this.native.IsSuccess(),
      'HttpResponse:IsSuccess .emmylua/HttpResponse.d.lua:24 #1',
      { kind: 'boolean' },
    )
  }
  /** 获取响应数据（字符串形式） */
  public GetDataAsString(): string {
    return checkSdkReturn(
      this.native.GetDataAsString(),
      'HttpResponse:GetDataAsString .emmylua/HttpResponse.d.lua:28 #1',
      { kind: 'string' },
    )
  }
  /** 获取指定响应头 */
  public GetHeader(name: string): string {
    return checkSdkReturn(
      this.native.GetHeader(name),
      'HttpResponse:GetHeader .emmylua/HttpResponse.d.lua:33 #1',
      { kind: 'string' },
    )
  }
  /** 获取已下载字节数 */
  public GetDownloadedBytes(): number {
    return checkSdkReturn(
      this.native.GetDownloadedBytes(),
      'HttpResponse:GetDownloadedBytes .emmylua/HttpResponse.d.lua:37 #1',
      { kind: 'integer' },
    )
  }
  /** 获取总字节数 */
  public GetTotalBytes(): number {
    return checkSdkReturn(
      this.native.GetTotalBytes(),
      'HttpResponse:GetTotalBytes .emmylua/HttpResponse.d.lua:41 #1',
      { kind: 'integer' },
    )
  }
  /** 获取进度（0.0 - 1.0） */
  public GetProgress(): number {
    return checkSdkReturn(
      this.native.GetProgress(),
      'HttpResponse:GetProgress .emmylua/HttpResponse.d.lua:45 #1',
      { kind: 'number' },
    )
  }
}
/** HTTP 请求的状态、响应头和正文。 */
export type HttpResponse = HttpResponseInstance

/**
 * Named pipe，继承自 Object。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class NamedPipeInstance {
  /** @internal */
  public readonly native: Raw.NamedPipe
  private constructor(value: Raw.NamedPipe) {
    this.native = value
  }
  /** @internal */
  public static wrap(value: Raw.NamedPipe): NamedPipeInstance {
    return new NamedPipeInstance(value)
  }
  /** 对象名称。 */
  public get name(): string {
    return this.native.name
  }
  /** 是否已到达数据末尾。 */
  public get eof(): boolean {
    return this.native.eof
  }
  /** 是否已打开。 */
  public get open(): boolean {
    return this.native.open
  }
  /** 按指定模式打开文件或数据源。 */
  public Open(pipeName: string, isServer: boolean): boolean {
    return checkSdkReturn(
      this.native.Open(pipeName, isServer),
      'NamedPipe:Open .emmylua/NamedPipe.d.lua:20 #1',
      { kind: 'boolean' },
    )
  }
  /** 关闭当前打开的资源。 */
  public Close(): void {
    const [result] = this.native.Close()
    checkSdkReturn(result, 'NamedPipe:Close .emmylua/NamedPipe.d.lua:23 #1', {
      kind: 'nil',
    })
  }
  /** 判断文件或连接是否已经打开。 */
  public IsOpen(): boolean {
    return checkSdkReturn(this.native.IsOpen(), 'NamedPipe:IsOpen .emmylua/NamedPipe.d.lua:26 #1', {
      kind: 'boolean',
    })
  }
  /** 从当前位置读取指定字节数的数据。 */
  public Read(size: number): VectorBuffer {
    return VectorBufferInstance.wrap(
      checkSdkReturn(this.native.Read(size), 'NamedPipe:Read .emmylua/NamedPipe.d.lua:30 #1', {
        kind: 'VectorBuffer',
        classes: ['VectorBuffer'],
      }),
    )
  }
  /** 返回当前对象的名称。 */
  public GetName(): string {
    return checkSdkReturn(
      this.native.GetName(),
      'NamedPipe:GetName .emmylua/NamedPipe.d.lua:33 #1',
      { kind: 'string' },
    )
  }
  /** Check whether NamedPipe is eof. */
  public IsEof(): boolean {
    return checkSdkReturn(this.native.IsEof(), 'NamedPipe:IsEof .emmylua/NamedPipe.d.lua:36 #1', {
      kind: 'boolean',
    })
  }
  /** Read int from NamedPipe. */
  public ReadInt(): number {
    return checkSdkReturn(
      this.native.ReadInt(),
      'NamedPipe:ReadInt .emmylua/NamedPipe.d.lua:39 #1',
      { kind: 'integer' },
    )
  }
  /** Read short from NamedPipe. */
  public ReadShort(): number {
    return checkSdkReturn(
      this.native.ReadShort(),
      'NamedPipe:ReadShort .emmylua/NamedPipe.d.lua:42 #1',
      { kind: 'integer' },
    )
  }
  /** Read byte from NamedPipe. */
  public ReadByte(): number {
    return checkSdkReturn(
      this.native.ReadByte(),
      'NamedPipe:ReadByte .emmylua/NamedPipe.d.lua:45 #1',
      { kind: 'integer' },
    )
  }
  /** Read U int from NamedPipe. */
  public ReadUInt(): number {
    return checkSdkReturn(
      this.native.ReadUInt(),
      'NamedPipe:ReadUInt .emmylua/NamedPipe.d.lua:48 #1',
      { kind: 'integer' },
    )
  }
  /** Read U short from NamedPipe. */
  public ReadUShort(): number {
    return checkSdkReturn(
      this.native.ReadUShort(),
      'NamedPipe:ReadUShort .emmylua/NamedPipe.d.lua:51 #1',
      { kind: 'integer' },
    )
  }
  /** Read U byte from NamedPipe. */
  public ReadUByte(): number {
    return checkSdkReturn(
      this.native.ReadUByte(),
      'NamedPipe:ReadUByte .emmylua/NamedPipe.d.lua:54 #1',
      { kind: 'number' },
    )
  }
  /** Read bool from NamedPipe. */
  public ReadBool(): boolean {
    return checkSdkReturn(
      this.native.ReadBool(),
      'NamedPipe:ReadBool .emmylua/NamedPipe.d.lua:57 #1',
      { kind: 'boolean' },
    )
  }
  /** Read float from NamedPipe. */
  public ReadFloat(): number {
    return checkSdkReturn(
      this.native.ReadFloat(),
      'NamedPipe:ReadFloat .emmylua/NamedPipe.d.lua:60 #1',
      { kind: 'number' },
    )
  }
  /** Read double from NamedPipe. */
  public ReadDouble(): number {
    return checkSdkReturn(
      this.native.ReadDouble(),
      'NamedPipe:ReadDouble .emmylua/NamedPipe.d.lua:63 #1',
      { kind: 'number' },
    )
  }
  /** Read integer rect from NamedPipe. */
  public ReadIntRect(): IntRect {
    return IntRectInstance.wrap(
      checkSdkReturn(
        this.native.ReadIntRect(),
        'NamedPipe:ReadIntRect .emmylua/NamedPipe.d.lua:66 #1',
        { kind: 'IntRect', classes: ['IntRect'] },
      ),
    )
  }
  /** Read integer vector2 from NamedPipe. */
  public ReadIntVector2(): IntVector2 {
    return IntVector2Instance.wrap(
      checkSdkReturn(
        this.native.ReadIntVector2(),
        'NamedPipe:ReadIntVector2 .emmylua/NamedPipe.d.lua:69 #1',
        { kind: 'IntVector2', classes: ['IntVector2'] },
      ),
    )
  }
  /** Read integer vector3 from NamedPipe. */
  public ReadIntVector3(): IntVector3 {
    return IntVector3Instance.wrap(
      checkSdkReturn(
        this.native.ReadIntVector3(),
        'NamedPipe:ReadIntVector3 .emmylua/NamedPipe.d.lua:72 #1',
        { kind: 'IntVector3', classes: ['IntVector3'] },
      ),
    )
  }
  /** Read rect from NamedPipe. */
  public ReadRect(): Rect {
    return RectInstance.wrap(
      checkSdkReturn(this.native.ReadRect(), 'NamedPipe:ReadRect .emmylua/NamedPipe.d.lua:75 #1', {
        kind: 'Rect',
        classes: ['Rect'],
      }),
    )
  }
  /** Read vector2 from NamedPipe. */
  public ReadVector2(): Vector2 {
    return Vector2Instance.wrap(
      checkSdkReturn(
        this.native.ReadVector2(),
        'NamedPipe:ReadVector2 .emmylua/NamedPipe.d.lua:78 #1',
        { kind: 'Vector2', classes: ['Vector2'] },
      ),
    )
  }
  /** Read vector3 from NamedPipe. */
  public ReadVector3(): Vector3 {
    return Vector3Instance.wrap(
      checkSdkReturn(
        this.native.ReadVector3(),
        'NamedPipe:ReadVector3 .emmylua/NamedPipe.d.lua:81 #1',
        { kind: 'Vector3', classes: ['Vector3'] },
      ),
    )
  }
  /** Read packed vector3 from NamedPipe. */
  public ReadPackedVector3(maxAbsCoord: number): Vector3 {
    return Vector3Instance.wrap(
      checkSdkReturn(
        this.native.ReadPackedVector3(maxAbsCoord),
        'NamedPipe:ReadPackedVector3 .emmylua/NamedPipe.d.lua:85 #1',
        { kind: 'Vector3', classes: ['Vector3'] },
      ),
    )
  }
  /** Read vector4 from NamedPipe. */
  public ReadVector4(): Vector4 {
    return Vector4Instance.wrap(
      checkSdkReturn(
        this.native.ReadVector4(),
        'NamedPipe:ReadVector4 .emmylua/NamedPipe.d.lua:88 #1',
        { kind: 'Vector4', classes: ['Vector4'] },
      ),
    )
  }
  /** Read quaternion from NamedPipe. */
  public ReadQuaternion(): Quaternion {
    return QuaternionInstance.wrap(
      checkSdkReturn(
        this.native.ReadQuaternion(),
        'NamedPipe:ReadQuaternion .emmylua/NamedPipe.d.lua:91 #1',
        { kind: 'Quaternion', classes: ['Quaternion'] },
      ),
    )
  }
  /** Read packed quaternion from NamedPipe. */
  public ReadPackedQuaternion(): Quaternion {
    return QuaternionInstance.wrap(
      checkSdkReturn(
        this.native.ReadPackedQuaternion(),
        'NamedPipe:ReadPackedQuaternion .emmylua/NamedPipe.d.lua:94 #1',
        { kind: 'Quaternion', classes: ['Quaternion'] },
      ),
    )
  }
  /** Read matrix3 from NamedPipe. */
  public ReadMatrix3(): Matrix3 {
    return Matrix3Instance.wrap(
      checkSdkReturn(
        this.native.ReadMatrix3(),
        'NamedPipe:ReadMatrix3 .emmylua/NamedPipe.d.lua:97 #1',
        { kind: 'Matrix3', classes: ['Matrix3'] },
      ),
    )
  }
  /** Read matrix3x4 from NamedPipe. */
  public ReadMatrix3x4(): Matrix3x4 {
    return Matrix3x4Instance.wrap(
      checkSdkReturn(
        this.native.ReadMatrix3x4(),
        'NamedPipe:ReadMatrix3x4 .emmylua/NamedPipe.d.lua:100 #1',
        { kind: 'Matrix3x4', classes: ['Matrix3x4'] },
      ),
    )
  }
  /** Read matrix4 from NamedPipe. */
  public ReadMatrix4(): Matrix4 {
    return Matrix4Instance.wrap(
      checkSdkReturn(
        this.native.ReadMatrix4(),
        'NamedPipe:ReadMatrix4 .emmylua/NamedPipe.d.lua:103 #1',
        { kind: 'Matrix4', classes: ['Matrix4'] },
      ),
    )
  }
  /** Read color from NamedPipe. */
  public ReadColor(): Color {
    return ColorInstance.wrap(
      checkSdkReturn(
        this.native.ReadColor(),
        'NamedPipe:ReadColor .emmylua/NamedPipe.d.lua:106 #1',
        { kind: 'Color', classes: ['Color'] },
      ),
    )
  }
  /** Read bounding box from NamedPipe. */
  public ReadBoundingBox(): BoundingBox {
    return BoundingBoxInstance.wrap(
      checkSdkReturn(
        this.native.ReadBoundingBox(),
        'NamedPipe:ReadBoundingBox .emmylua/NamedPipe.d.lua:109 #1',
        { kind: 'BoundingBox', classes: ['BoundingBox'] },
      ),
    )
  }
  /** Read string from NamedPipe. */
  public ReadString(): string {
    return checkSdkReturn(
      this.native.ReadString(),
      'NamedPipe:ReadString .emmylua/NamedPipe.d.lua:112 #1',
      { kind: 'string' },
    )
  }
  /** Read file ID from NamedPipe. */
  public ReadFileID(): string {
    return checkSdkReturn(
      this.native.ReadFileID(),
      'NamedPipe:ReadFileID .emmylua/NamedPipe.d.lua:115 #1',
      { kind: 'string' },
    )
  }
  /** Read buffer from NamedPipe. */
  public ReadBuffer(): VectorBuffer {
    return VectorBufferInstance.wrap(
      checkSdkReturn(
        this.native.ReadBuffer(),
        'NamedPipe:ReadBuffer .emmylua/NamedPipe.d.lua:121 #1',
        { kind: 'VectorBuffer', classes: ['VectorBuffer'] },
      ),
    )
  }
  /** Read resource ref from NamedPipe. */
  public ReadResourceRef(): ResourceRef {
    return ResourceRefInstance.wrap(
      checkSdkReturn(
        this.native.ReadResourceRef(),
        'NamedPipe:ReadResourceRef .emmylua/NamedPipe.d.lua:124 #1',
        { kind: 'ResourceRef', classes: ['ResourceRef'] },
      ),
    )
  }
  /** Read resource ref list from NamedPipe. */
  public ReadResourceRefList(): ResourceRefList {
    return ResourceRefListInstance.wrap(
      checkSdkReturn(
        this.native.ReadResourceRefList(),
        'NamedPipe:ReadResourceRefList .emmylua/NamedPipe.d.lua:127 #1',
        { kind: 'ResourceRefList', classes: ['ResourceRefList'] },
      ),
    )
  }
  /** Read variant from NamedPipe. */
  public ReadVariant(): Variant {
    return VariantInstance.wrap(
      checkSdkReturn(
        this.native.ReadVariant(),
        'NamedPipe:ReadVariant .emmylua/NamedPipe.d.lua:130 #1',
        { kind: 'Variant', classes: ['Variant'] },
      ),
    )
  }
  /** Read variant map from NamedPipe. */
  public ReadVariantMap(): VariantMap {
    return VariantMapInstance.wrap(
      checkSdkReturn(
        this.native.ReadVariantMap(),
        'NamedPipe:ReadVariantMap .emmylua/NamedPipe.d.lua:140 #1',
        { kind: 'VariantMap', classes: ['VariantMap'] },
      ),
    )
  }
  /** Read VLE from NamedPipe. */
  public ReadVLE(): number {
    return checkSdkReturn(
      this.native.ReadVLE(),
      'NamedPipe:ReadVLE .emmylua/NamedPipe.d.lua:143 #1',
      { kind: 'integer' },
    )
  }
  /** Read net ID from NamedPipe. */
  public ReadNetID(): number {
    return checkSdkReturn(
      this.native.ReadNetID(),
      'NamedPipe:ReadNetID .emmylua/NamedPipe.d.lua:146 #1',
      { kind: 'integer' },
    )
  }
  /** Read line from NamedPipe. */
  public ReadLine(): string {
    return checkSdkReturn(
      this.native.ReadLine(),
      'NamedPipe:ReadLine .emmylua/NamedPipe.d.lua:149 #1',
      { kind: 'string' },
    )
  }
  /** 将给定缓冲区的内容写入输出流。 */
  public Write(buffer: VectorBuffer): number {
    return checkSdkReturn(
      this.native.Write(buffer.native),
      'NamedPipe:Write .emmylua/NamedPipe.d.lua:153 #1',
      { kind: 'integer' },
    )
  }
  /** Write int to NamedPipe. */
  public WriteInt(value: number): boolean {
    return checkSdkReturn(
      this.native.WriteInt(value),
      'NamedPipe:WriteInt .emmylua/NamedPipe.d.lua:157 #1',
      { kind: 'boolean' },
    )
  }
  /** Write short to NamedPipe. */
  public WriteShort(value: number): boolean {
    return checkSdkReturn(
      this.native.WriteShort(value),
      'NamedPipe:WriteShort .emmylua/NamedPipe.d.lua:161 #1',
      { kind: 'boolean' },
    )
  }
  /** Write byte to NamedPipe. */
  public WriteByte(value: number): boolean {
    return checkSdkReturn(
      this.native.WriteByte(value),
      'NamedPipe:WriteByte .emmylua/NamedPipe.d.lua:165 #1',
      { kind: 'boolean' },
    )
  }
  /** Write U int to NamedPipe. */
  public WriteUInt(value: number): boolean {
    return checkSdkReturn(
      this.native.WriteUInt(value),
      'NamedPipe:WriteUInt .emmylua/NamedPipe.d.lua:169 #1',
      { kind: 'boolean' },
    )
  }
  /**
   * Write U short to NamedPipe.
   * @param value - unsigned short
   */
  public WriteUShort(value: number): boolean {
    return checkSdkReturn(
      this.native.WriteUShort(value),
      'NamedPipe:WriteUShort .emmylua/NamedPipe.d.lua:173 #1',
      { kind: 'boolean' },
    )
  }
  /**
   * Write U byte to NamedPipe.
   * @param value - unsigned char
   */
  public WriteUByte(value: number): boolean {
    return checkSdkReturn(
      this.native.WriteUByte(value),
      'NamedPipe:WriteUByte .emmylua/NamedPipe.d.lua:177 #1',
      { kind: 'boolean' },
    )
  }
  /** Write bool to NamedPipe. */
  public WriteBool(value: boolean): boolean {
    return checkSdkReturn(
      this.native.WriteBool(value),
      'NamedPipe:WriteBool .emmylua/NamedPipe.d.lua:181 #1',
      { kind: 'boolean' },
    )
  }
  /** Write float to NamedPipe. */
  public WriteFloat(value: number): boolean {
    return checkSdkReturn(
      this.native.WriteFloat(value),
      'NamedPipe:WriteFloat .emmylua/NamedPipe.d.lua:185 #1',
      { kind: 'boolean' },
    )
  }
  /** Write double to NamedPipe. */
  public WriteDouble(value: number): boolean {
    return checkSdkReturn(
      this.native.WriteDouble(value),
      'NamedPipe:WriteDouble .emmylua/NamedPipe.d.lua:189 #1',
      { kind: 'boolean' },
    )
  }
  /** Write integer rect to NamedPipe. */
  public WriteIntRect(value: IntRect): boolean {
    return checkSdkReturn(
      this.native.WriteIntRect(value.native),
      'NamedPipe:WriteIntRect .emmylua/NamedPipe.d.lua:193 #1',
      { kind: 'boolean' },
    )
  }
  /** Write integer vector2 to NamedPipe. */
  public WriteIntVector2(value: IntVector2): boolean {
    return checkSdkReturn(
      this.native.WriteIntVector2(value.native),
      'NamedPipe:WriteIntVector2 .emmylua/NamedPipe.d.lua:197 #1',
      { kind: 'boolean' },
    )
  }
  /** Write integer vector3 to NamedPipe. */
  public WriteIntVector3(value: IntVector3): boolean {
    return checkSdkReturn(
      this.native.WriteIntVector3(value.native),
      'NamedPipe:WriteIntVector3 .emmylua/NamedPipe.d.lua:201 #1',
      { kind: 'boolean' },
    )
  }
  /** Write rect to NamedPipe. */
  public WriteRect(value: Rect): boolean {
    return checkSdkReturn(
      this.native.WriteRect(value.native),
      'NamedPipe:WriteRect .emmylua/NamedPipe.d.lua:205 #1',
      { kind: 'boolean' },
    )
  }
  /** Write vector2 to NamedPipe. */
  public WriteVector2(value: Vector2): boolean {
    return checkSdkReturn(
      this.native.WriteVector2(value.native),
      'NamedPipe:WriteVector2 .emmylua/NamedPipe.d.lua:209 #1',
      { kind: 'boolean' },
    )
  }
  /** Write vector3 to NamedPipe. */
  public WriteVector3(value: Vector3): boolean {
    return checkSdkReturn(
      this.native.WriteVector3(value.native),
      'NamedPipe:WriteVector3 .emmylua/NamedPipe.d.lua:213 #1',
      { kind: 'boolean' },
    )
  }
  /** Write packed vector3 to NamedPipe. */
  public WritePackedVector3(value: Vector3, maxAbsCoord: number): boolean {
    return checkSdkReturn(
      this.native.WritePackedVector3(value.native, maxAbsCoord),
      'NamedPipe:WritePackedVector3 .emmylua/NamedPipe.d.lua:218 #1',
      { kind: 'boolean' },
    )
  }
  /** Write vector4 to NamedPipe. */
  public WriteVector4(value: Vector4): boolean {
    return checkSdkReturn(
      this.native.WriteVector4(value.native),
      'NamedPipe:WriteVector4 .emmylua/NamedPipe.d.lua:222 #1',
      { kind: 'boolean' },
    )
  }
  /** Write quaternion to NamedPipe. */
  public WriteQuaternion(value: Quaternion): boolean {
    return checkSdkReturn(
      this.native.WriteQuaternion(value.native),
      'NamedPipe:WriteQuaternion .emmylua/NamedPipe.d.lua:226 #1',
      { kind: 'boolean' },
    )
  }
  /** Write packed quaternion to NamedPipe. */
  public WritePackedQuaternion(value: Quaternion): boolean {
    return checkSdkReturn(
      this.native.WritePackedQuaternion(value.native),
      'NamedPipe:WritePackedQuaternion .emmylua/NamedPipe.d.lua:230 #1',
      { kind: 'boolean' },
    )
  }
  /** Write matrix3 to NamedPipe. */
  public WriteMatrix3(value: Matrix3): boolean {
    return checkSdkReturn(
      this.native.WriteMatrix3(value.native),
      'NamedPipe:WriteMatrix3 .emmylua/NamedPipe.d.lua:234 #1',
      { kind: 'boolean' },
    )
  }
  /** Write matrix3x4 to NamedPipe. */
  public WriteMatrix3x4(value: Matrix3x4): boolean {
    return checkSdkReturn(
      this.native.WriteMatrix3x4(value.native),
      'NamedPipe:WriteMatrix3x4 .emmylua/NamedPipe.d.lua:238 #1',
      { kind: 'boolean' },
    )
  }
  /** Write matrix4 to NamedPipe. */
  public WriteMatrix4(value: Matrix4): boolean {
    return checkSdkReturn(
      this.native.WriteMatrix4(value.native),
      'NamedPipe:WriteMatrix4 .emmylua/NamedPipe.d.lua:242 #1',
      { kind: 'boolean' },
    )
  }
  /** Write color to NamedPipe. */
  public WriteColor(value: Color): boolean {
    return checkSdkReturn(
      this.native.WriteColor(value.native),
      'NamedPipe:WriteColor .emmylua/NamedPipe.d.lua:246 #1',
      { kind: 'boolean' },
    )
  }
  /** Write bounding box to NamedPipe. */
  public WriteBoundingBox(value: BoundingBox): boolean {
    return checkSdkReturn(
      this.native.WriteBoundingBox(value.native),
      'NamedPipe:WriteBoundingBox .emmylua/NamedPipe.d.lua:250 #1',
      { kind: 'boolean' },
    )
  }
  /** Write string to NamedPipe. */
  public WriteString(value: string): boolean {
    return checkSdkReturn(
      this.native.WriteString(value),
      'NamedPipe:WriteString .emmylua/NamedPipe.d.lua:254 #1',
      { kind: 'boolean' },
    )
  }
  /** Write file ID to NamedPipe. */
  public WriteFileID(value: string): boolean {
    return checkSdkReturn(
      this.native.WriteFileID(value),
      'NamedPipe:WriteFileID .emmylua/NamedPipe.d.lua:258 #1',
      { kind: 'boolean' },
    )
  }
  /** Write buffer to NamedPipe. */
  public WriteBuffer(buffer: VectorBuffer): boolean {
    return checkSdkReturn(
      this.native.WriteBuffer(buffer.native),
      'NamedPipe:WriteBuffer .emmylua/NamedPipe.d.lua:266 #1',
      { kind: 'boolean' },
    )
  }
  /** Write resource ref to NamedPipe. */
  public WriteResourceRef(value: ResourceRef): boolean {
    return checkSdkReturn(
      this.native.WriteResourceRef(value.native),
      'NamedPipe:WriteResourceRef .emmylua/NamedPipe.d.lua:270 #1',
      { kind: 'boolean' },
    )
  }
  /** Write resource ref list to NamedPipe. */
  public WriteResourceRefList(value: ResourceRefList): boolean {
    return checkSdkReturn(
      this.native.WriteResourceRefList(value.native),
      'NamedPipe:WriteResourceRefList .emmylua/NamedPipe.d.lua:274 #1',
      { kind: 'boolean' },
    )
  }
  /** Write variant map to NamedPipe. */
  public WriteVariantMap(value: VariantMap): boolean {
    return checkSdkReturn(
      this.native.WriteVariantMap(value.native),
      'NamedPipe:WriteVariantMap .emmylua/NamedPipe.d.lua:290 #1',
      { kind: 'boolean' },
    )
  }
  /** Write VLE to NamedPipe. */
  public WriteVLE(value: number): boolean {
    return checkSdkReturn(
      this.native.WriteVLE(value),
      'NamedPipe:WriteVLE .emmylua/NamedPipe.d.lua:294 #1',
      { kind: 'boolean' },
    )
  }
  /** Write net ID to NamedPipe. */
  public WriteNetID(value: number): boolean {
    return checkSdkReturn(
      this.native.WriteNetID(value),
      'NamedPipe:WriteNetID .emmylua/NamedPipe.d.lua:298 #1',
      { kind: 'boolean' },
    )
  }
  /** Write line to NamedPipe. */
  public WriteLine(value: string): boolean {
    return checkSdkReturn(
      this.native.WriteLine(value),
      'NamedPipe:WriteLine .emmylua/NamedPipe.d.lua:302 #1',
      { kind: 'boolean' },
    )
  }
  /** 用 pipeName、isServer 创建 NamedPipe。 */
  public static new(pipeName: string, isServer: boolean): NamedPipe
  /** 创建使用默认参数的 NamedPipe。 */
  public static new(): NamedPipe
  public static new(...args: [pipeName: string, isServer: boolean] | []): NamedPipe {
    switch (args.length) {
      case 0: {
        return NamedPipeInstance.wrap(
          checkSdkReturn(Raw.NamedPipe.new(), 'NamedPipe.new .emmylua/NamedPipe.d.lua:15 #1', {
            kind: 'NamedPipe',
            classes: ['NamedPipe'],
          }),
        )
      }
      case 2: {
        const [v0, v1] = args
        return NamedPipeInstance.wrap(
          checkSdkReturn(
            Raw.NamedPipe.new(v0, v1),
            'NamedPipe.new .emmylua/NamedPipe.d.lua:13 #1',
            { kind: 'NamedPipe', classes: ['NamedPipe'] },
          ),
        )
      }
    }
  }
  /** Read string hash from NamedPipe. */
  public ReadStringHash(): StringHash {
    const hash = checkSdkReturn(
      this.native.ReadStringHash(),
      'NamedPipe:ReadStringHash .emmylua/NamedPipe.d.lua:118 #1',
      {
        kind: 'union',
        alternatives: [{ kind: 'StringHash', classes: ['StringHash'] }, { kind: 'string' }],
      },
    )
    return typeof hash === 'string' ? StringHash(hash) : StringHashInstance.wrap(hash)
  }

  /** Read variant by type from NamedPipe. */
  public ReadVariantByType(typeValue: number): Variant {
    return VariantInstance.wrap(
      checkSdkReturn(
        this.native.ReadVariant(typeValue),
        'NamedPipe:ReadVariant .emmylua/NamedPipe.d.lua:134 #1',
        { kind: 'Variant', classes: ['Variant'] },
      ),
    )
  }

  /** Write string hash to NamedPipe. */
  public WriteStringHash(value: string): boolean {
    return checkSdkReturn(
      this.native.WriteStringHash(value),
      'NamedPipe:WriteStringHash .emmylua/NamedPipe.d.lua:262 #1',
      { kind: 'boolean' },
    )
  }

  /** Write variant to NamedPipe. */
  public WriteVariant(value: Variant): boolean {
    return checkSdkReturn(
      this.native.WriteVariant(value.native),
      'NamedPipe:WriteVariant .emmylua/NamedPipe.d.lua:278 #1',
      { kind: 'boolean' },
    )
  }

  /** Write variant data to NamedPipe. */
  public WriteVariantData(value: Variant): boolean {
    return checkSdkReturn(
      this.native.WriteVariantData(value.native),
      'NamedPipe:WriteVariantData .emmylua/NamedPipe.d.lua:282 #1',
      { kind: 'boolean' },
    )
  }
  /** Read variant vector from NamedPipe. */
  public ReadVariantVector(): ReadonlyArray<ApiResources.VariantInstance> {
    return checkSdkReturn(
      this.native.ReadVariantVector(),
      'NamedPipe:ReadVariantVector .emmylua/NamedPipe.d.lua:137 #1',
      { kind: 'array', element: { kind: 'Variant', classes: ['Variant'] } },
    ).map((value) => ApiResources.VariantInstance.wrap(value))
  }

  /** Write variant vector to NamedPipe. */
  public WriteVariantVector(value: ReadonlyArray<ApiResources.VariantInstance>): boolean {
    return checkSdkReturn(
      this.native.WriteVariantVector(value.map((value) => value.native)),
      'NamedPipe:WriteVariantVector .emmylua/NamedPipe.d.lua:286 #1',
      { kind: 'boolean' },
    )
  }
}
/** 以 NamedPipeInstance 访问 NamedPipe 的属性和实例方法。 */
export type NamedPipe = NamedPipeInstance

/** 用 pipeName、isServer 创建 NamedPipe。 */
export function NamedPipe(pipeName: string, isServer: boolean): NamedPipe
/** 创建使用默认参数的 NamedPipe。 */
export function NamedPipe(): NamedPipe
export function NamedPipe(...values: [pipeName: string, isServer: boolean] | []): NamedPipe {
  switch (values.length) {
    case 0: {
      return NamedPipeInstance.wrap(
        checkSdkReturn(Raw.NamedPipe(), 'NamedPipe .emmylua/NamedPipe.d.lua:7 #1', {
          kind: 'NamedPipe',
          classes: ['NamedPipe'],
        }),
      )
    }
    case 2: {
      const [arg0, arg1] = values
      return NamedPipeInstance.wrap(
        checkSdkReturn(Raw.NamedPipe(arg0, arg1), 'NamedPipe .emmylua/NamedPipe.d.lua:6 #1', {
          kind: 'NamedPipe',
          classes: ['NamedPipe'],
        }),
      )
    }
  }
}

/**
 * Runtime debugger，继承自 Object。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class RuntimeDebuggerInstance {
  /** @internal */
  public readonly native: Raw.RuntimeDebugger
  private constructor(value: Raw.RuntimeDebugger) {
    this.native = value
  }
  /** @internal */
  public static wrap(value: Raw.RuntimeDebugger): RuntimeDebuggerInstance {
    return new RuntimeDebuggerInstance(value)
  }
  /** 可见状态。 */
  public get visible(): boolean {
    return this.native.visible
  }
  /** 是否已暂停。 */
  public get paused(): boolean {
    return this.native.paused
  }
  /** Show on RuntimeDebugger. */
  public Show(): void {
    const [result] = this.native.Show()
    checkSdkReturn(result, 'RuntimeDebugger:Show .emmylua/RuntimeDebugger.d.lua:10 #1', {
      kind: 'nil',
    })
  }
  /** Hide on RuntimeDebugger. */
  public Hide(): void {
    const [result] = this.native.Hide()
    checkSdkReturn(result, 'RuntimeDebugger:Hide .emmylua/RuntimeDebugger.d.lua:13 #1', {
      kind: 'nil',
    })
  }
  /** Toggle on RuntimeDebugger. */
  public Toggle(): void {
    const [result] = this.native.Toggle()
    checkSdkReturn(result, 'RuntimeDebugger:Toggle .emmylua/RuntimeDebugger.d.lua:16 #1', {
      kind: 'nil',
    })
  }
  /** 判断当前对象是否可见。 */
  public IsVisible(): boolean {
    return checkSdkReturn(
      this.native.IsVisible(),
      'RuntimeDebugger:IsVisible .emmylua/RuntimeDebugger.d.lua:19 #1',
      { kind: 'boolean' },
    )
  }
  /** Pause on RuntimeDebugger. */
  public Pause(): void {
    const [result] = this.native.Pause()
    checkSdkReturn(result, 'RuntimeDebugger:Pause .emmylua/RuntimeDebugger.d.lua:22 #1', {
      kind: 'nil',
    })
  }
  /** Resume on RuntimeDebugger. */
  public Resume(): void {
    const [result] = this.native.Resume()
    checkSdkReturn(result, 'RuntimeDebugger:Resume .emmylua/RuntimeDebugger.d.lua:25 #1', {
      kind: 'nil',
    })
  }
  /** Toggle RuntimeDebugger pause. */
  public TogglePause(): void {
    const [result] = this.native.TogglePause()
    checkSdkReturn(result, 'RuntimeDebugger:TogglePause .emmylua/RuntimeDebugger.d.lua:28 #1', {
      kind: 'nil',
    })
  }
  /** Step on RuntimeDebugger. */
  public Step(): void {
    const [result] = this.native.Step()
    checkSdkReturn(result, 'RuntimeDebugger:Step .emmylua/RuntimeDebugger.d.lua:31 #1', {
      kind: 'nil',
    })
  }
  /** 判断是否已暂停。 */
  public IsPaused(): boolean {
    return checkSdkReturn(
      this.native.IsPaused(),
      'RuntimeDebugger:IsPaused .emmylua/RuntimeDebugger.d.lua:34 #1',
      { kind: 'boolean' },
    )
  }
  /** Return RuntimeDebugger selected node. */
  public GetSelectedNode(): Node {
    return NodeInstance.wrap(
      checkSdkReturn(
        this.native.GetSelectedNode(),
        'RuntimeDebugger:GetSelectedNode .emmylua/RuntimeDebugger.d.lua:37 #1',
        { kind: 'Node', classes: ['Node', 'Scene'] },
      ),
    )
  }
  /** Return RuntimeDebugger selected component. */
  public GetSelectedComponent(): Component {
    return ComponentInstance.wrap(
      checkSdkReturn(
        this.native.GetSelectedComponent(),
        'RuntimeDebugger:GetSelectedComponent .emmylua/RuntimeDebugger.d.lua:40 #1',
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
  }
  /** Set RuntimeDebugger selected node. */
  public SetSelectedNode(node: Node): void {
    const [result] = this.native.SetSelectedNode(node.native)
    checkSdkReturn(result, 'RuntimeDebugger:SetSelectedNode .emmylua/RuntimeDebugger.d.lua:44 #1', {
      kind: 'nil',
    })
  }
  /** Set RuntimeDebugger selected component. */
  public SetSelectedComponent(component: Component): void {
    const [result] = this.native.SetSelectedComponent(component.native)
    checkSdkReturn(
      result,
      'RuntimeDebugger:SetSelectedComponent .emmylua/RuntimeDebugger.d.lua:48 #1',
      { kind: 'nil' },
    )
  }
}
/** 以 RuntimeDebuggerInstance 访问 RuntimeDebugger 的属性和实例方法。 */
export type RuntimeDebugger = RuntimeDebuggerInstance
/** 访问运行时调试功能。 */
export const runtimeDebugger: RuntimeDebugger = RuntimeDebuggerInstance.wrap(Raw.runtimeDebugger)
/** Return database. */
export function GetDatabase(): Database {
  return DatabaseInstance.wrap(
    checkSdkReturn(Raw.GetDatabase(), 'GetDatabase .emmylua/Database.d.lua:41 #1', {
      kind: 'Database',
      classes: ['Database'],
    }),
  )
}
/** Return debug hud. */
export function GetDebugHud(): DebugHud {
  return DebugHudInstance.wrap(
    checkSdkReturn(Raw.GetDebugHud(), 'GetDebugHud .emmylua/DebugHud.d.lua:89 #1', {
      kind: 'DebugHud',
      classes: ['DebugHud'],
    }),
  )
}
/** Get the DownloadManager subsystem */
export function GetDownloadManager(): DownloadManager {
  return DownloadManagerInstance.wrap(
    checkSdkReturn(
      Raw.GetDownloadManager(),
      'GetDownloadManager .emmylua/DownloadManager.d.lua:163 #1',
      { kind: 'DownloadManager', classes: ['DownloadManager'] },
    ),
  )
}
/** Return http. */
export function GetHttp(): HttpManager {
  return HttpManagerInstance.wrap(
    checkSdkReturn(Raw.GetHttp(), 'GetHttp .emmylua/HttpManager.d.lua:22 #1', {
      kind: 'HttpManager',
      classes: ['HttpManager'],
    }),
  )
}
/** Return runtime debugger. */
export function GetRuntimeDebugger(): RuntimeDebugger {
  return RuntimeDebuggerInstance.wrap(
    checkSdkReturn(
      Raw.GetRuntimeDebugger(),
      'GetRuntimeDebugger .emmylua/RuntimeDebugger.d.lua:53 #1',
      { kind: 'RuntimeDebugger', classes: ['RuntimeDebugger'] },
    ),
  )
}

/**
 * Font manager，继承自 Object。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class FontManagerInstance {
  /** @internal */
  public readonly native: Raw.FontManager
  private constructor(value: Raw.FontManager) {
    this.native = value
  }
  /** @internal */
  public static wrap(value: Raw.FontManager): FontManagerInstance {
    return new FontManagerInstance(value)
  }
  /** 返回引擎注册的类型名称。 */
  public GetTypeName(): string {
    return FontManagerInstance.objectTypeName(this.native)
  }
  /** @internal */
  public static objectTypeName(value: Raw.Object): string {
    return checkSdkReturn(value.GetTypeName(), 'Object:GetTypeName .emmylua/Object.d.lua:14 #1', {
      kind: 'string',
    })
  }
}
/** 以 FontManagerInstance 访问 FontManager 的属性和实例方法。 */
export type FontManager = FontManagerInstance

/**
 * 选择玩家存档或由所有者和世界编号确定的世界存档。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */

export class CloudTarget {
  /** @internal */
  public readonly native: Raw.CloudSceneTarget
  private constructor(
    ...target:
      [kind: 'player', playerId: number] | [kind: 'world', ownerId: number, worldId: number]
  ) {
    this.native =
      target[0] === 'player'
        ? { kind: target[0], playerId: target[1] }
        : { kind: target[0], ownerId: target[1], worldId: target[2] }
  }
  /** 按玩家编号选择个人云存档。 */
  public static player(playerId: number): CloudTarget {
    return new CloudTarget('player', playerId)
  }
  /** 按所有者编号和世界编号选择世界云存档。 */
  public static world(ownerId: number, worldId: number): CloudTarget {
    return new CloudTarget('world', ownerId, worldId)
  }
  /** kind=player 时指定玩家 */
  public get playerId(): Option<number> {
    return Option.fromUndefined(this.native.playerId)
  }
  /** kind=world 时必须使用世界元数据中的真实所有者 */
  public get ownerId(): Option<number> {
    return Option.fromUndefined(this.native.ownerId)
  }
  /** kind=world 时指定世界 */
  public get worldId(): Option<number> {
    return Option.fromUndefined(this.native.worldId)
  }
}
/** 已保存或加载的归档版本、字节数与分块数。 */
export interface ArchiveInfo {
  /** 不可变归档版本 */
  readonly version: string
  /** 压缩后的归档字节数 */
  readonly totalBytes: number
  /** 云分块数量 */
  readonly chunkCount: number
}
/** 云存档请求的同步结果。受理时有 taskId，提交失败时有 error，最终结果由监听器通知。 */
export interface ArchiveTask {
  /** 已入队的任务标识，可用于区分并发请求。 */
  readonly taskId: Option<string>
  /** 提交时同步返回的错误，任务已入队时为空。 */
  readonly error: Option<string>
}
/** 接收云存档提交后的完成或失败通知。 */
export interface SaveListener {
  /** 云端确认归档发布后收到归档信息。 */
  saved(info: ArchiveInfo): void
  /** 接收保存错误。PublishUnknown 表示归档可能已经发布。 */
  failed(code: string, reason: string): void
}
/** 接收云存档加载后的新场景、附加数据或错误。 */
export interface LoadListener {
  /** 接收校验后的新场景和附加数据。调用方负责替换并释放旧场景。 */
  loaded(scene: Scene, data: CloudValue, info: ArchiveInfo): void
  /** 加载失败时接收错误码和原因。 */
  failed(code: string, reason: string): void
}
function archiveInfo(info: Raw.CloudSceneInfo): ArchiveInfo {
  return { version: info.version, totalBytes: info.totalBytes, chunkCount: info.chunkCount }
}
function saveEvents(listener: SaveListener): Raw.CloudSceneSaveEvents {
  return {
    ok: (info) => {
      listener.saved(archiveInfo(info))
    },
    error: (code, reason) => {
      listener.failed(code, reason)
    },
  }
}
function loadEvents(listener: LoadListener): Raw.CloudSceneLoadEvents {
  return {
    ok: (scene, data, info) => {
      listener.loaded(SceneInstance.wrap(scene), CloudValue.wrap(data), archiveInfo(info))
    },
    error: (code, reason) => {
      listener.failed(code, reason)
    },
  }
}
/** 云变量中的值。通过 asText、asNumber、asFlag 或 field 按预期类型读取。 */
export class CloudValue {
  /** @internal */
  public readonly native: unknown
  private constructor(value: unknown) {
    this.native = value
  }
  /** @internal */
  public static wrap(value: unknown): CloudValue {
    return new CloudValue(value)
  }
  /** 构造文本类型的值。 */
  public static text(value: string): CloudValue {
    return new CloudValue(value)
  }
  /** 构造数值类型的值。 */
  public static number(value: number): CloudValue {
    return new CloudValue(value)
  }
  /** 构造布尔类型的值。 */
  public static flag(value: boolean): CloudValue {
    return new CloudValue(value)
  }
  /** 将一组命名的 CloudValue 字段组成记录值。 */
  public static record(values: Readonly<Record<string, CloudValue>>): CloudValue {
    const data: Record<string, unknown> = {}
    for (const [key, entry] of Object.entries(values)) data[key] = entry.native
    return new CloudValue(data)
  }
  /** 按字符串读取，类型不符时返回 Option.None()。 */
  public asText(): Option<string> {
    return typeof this.native === 'string' ? Option.Some(this.native) : Option.None()
  }
  /** 按数值读取，类型不符时返回 Option.None()。 */
  public asNumber(): Option<number> {
    return typeof this.native === 'number' ? Option.Some(this.native) : Option.None()
  }
  /** 按布尔值读取，类型不符时返回 Option.None()。 */
  public asFlag(): Option<boolean> {
    return typeof this.native === 'boolean' ? Option.Some(this.native) : Option.None()
  }
  /** 从记录中读取指定字段。值不是记录或字段不存在时返回 Option.None()。 */
  public field(key: string): Option<CloudValue> {
    if (typeof this.native !== 'object' || this.native === null) return Option.None()
    for (const [name, value] of Object.entries(this.native))
      if (name === key) return Option.Some(new CloudValue(value))
    return Option.None()
  }
}
/** Cloud listener service interface. */
export interface CloudListener {
  /** Success callback */
  ok(...values: CloudValue[]): void
  /** Error callback */
  error(code: number, reason: string): void
  /** Timeout callback */
  timeout(): void
}
function batchCallbacks(events?: CloudListener): [] | [Raw.ScoreEvents] {
  return events === undefined ? [] : [cloudEvents(events)]
}
function cloudEvents(listener: CloudListener): Raw.ScoreEvents {
  return scoreEvents(listener, (...values) => {
    listener.ok(...values.map((value) => CloudValue.wrap(value)))
  })
}
function scoreEvents(
  listener: Pick<CloudListener, 'error' | 'timeout'>,
  ok: (this: void, ...args: unknown[]) => void,
): Raw.ScoreEvents {
  return {
    ok: ok,
    error: (code, reason) => {
      listener.error(code, reason)
    },
    timeout: () => {
      listener.timeout()
    },
  }
}

/**
 * 用于计分事务的数字、字符串或记录值。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */

export class ScoreValue {
  /** 将计分值作为 CloudValue 读取。 */
  public read(): CloudValue {
    return CloudValue.wrap(this.native)
  }
  /** @internal */
  public readonly native: Raw.ScoreValue
  private constructor(value: Raw.ScoreValue) {
    this.native = value
  }
  /** 构造数值类型的值。 */
  public static number(value: number): ScoreValue {
    return new ScoreValue(value)
  }
  /** 构造文本类型的值。 */
  public static text(value: string): ScoreValue {
    return new ScoreValue(value)
  }
  /** 构造记录类型的值。 */
  public static record(values: Readonly<Record<string, CloudValue>>): ScoreValue {
    const result: Record<string, unknown> = {}
    for (const [key, value] of Object.entries(values)) result[key] = value.native
    return new ScoreValue(result)
  }
}
/**
 * Commit object for batch operations
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */

export class ScoreCommit {
  private readonly native: Raw.ScoreCommit
  private constructor(value: Raw.ScoreCommit) {
    this.native = value
  }
  /** @internal */
  public static wrap(value: Raw.ScoreCommit): ScoreCommit {
    return new ScoreCommit(value)
  }
  /**
   * 一次提交当前事务中累积的修改，通过 events 接收结果。
   * @param description - Operation description
   * @param events - Callback table
   */
  public commit(description: string, events?: CloudListener): void {
    if (events === undefined) {
      const [result] = this.native.commit(description)
      checkSdkReturn(result, 'ScoreCommit:commit .emmylua/Score.d.lua:59 #1', { kind: 'nil' })
      return
    }
    const [result] = this.native.commit(description, cloudEvents(events))
    checkSdkReturn(result, 'ScoreCommit:commit .emmylua/Score.d.lua:59 #1', { kind: 'nil' })
  }

  /**
   * Set any type client score (client only, no player_id needed)
   * @param key - Score key
   * @param value - Score value
   */
  public client_score_set(key: string, value: ScoreValue): void {
    const [result] = this.native.client_score_set(key, value.native)
    checkSdkReturn(result, 'ScoreCommit:client_score_set .emmylua/Score.d.lua:65 #1', {
      kind: 'nil',
    })
  }

  /**
   * Set integer client score (client only, no player_id needed)
   * @param key - Score key
   * @param value - Score value
   */
  public client_score_seti(key: string, value: number): void {
    const [result] = this.native.client_score_seti(key, value)
    checkSdkReturn(result, 'ScoreCommit:client_score_seti .emmylua/Score.d.lua:71 #1', {
      kind: 'nil',
    })
  }

  /**
   * Add integer client score (client only, no player_id needed)
   * @param key - Score key
   * @param delta - Delta value
   */
  public client_score_addi(key: string, delta: number): void {
    const [result] = this.native.client_score_addi(key, delta)
    checkSdkReturn(result, 'ScoreCommit:client_score_addi .emmylua/Score.d.lua:77 #1', {
      kind: 'nil',
    })
  }

  /**
   * Delete any type client score (client only, no player_id needed)
   * @param key - Score key
   */
  public client_score_delete(key: string): void {
    const [result] = this.native.client_score_delete(key)
    checkSdkReturn(result, 'ScoreCommit:client_score_delete .emmylua/Score.d.lua:82 #1', {
      kind: 'nil',
    })
  }

  /**
   * Delete integer client score (client only, no player_id needed)
   * @param key - Score key
   */
  public client_score_deletei(key: string): void {
    const [result] = this.native.client_score_deletei(key)
    checkSdkReturn(result, 'ScoreCommit:client_score_deletei .emmylua/Score.d.lua:87 #1', {
      kind: 'nil',
    })
  }

  /**
   * Set any type server score (server only)
   * @param player_id - Player ID
   * @param key - Score key
   * @param value - Score value
   */
  public score_set(player_id: number, key: string, value: ScoreValue): void {
    const [result] = this.native.score_set(player_id, key, value.native)
    checkSdkReturn(result, 'ScoreCommit:score_set .emmylua/Score.d.lua:94 #1', { kind: 'nil' })
  }

  /**
   * Set integer server score (server only)
   * @param player_id - Player ID
   * @param key - Score key
   * @param value - Score value
   */
  public score_seti(player_id: number, key: string, value: number): void {
    const [result] = this.native.score_seti(player_id, key, value)
    checkSdkReturn(result, 'ScoreCommit:score_seti .emmylua/Score.d.lua:101 #1', { kind: 'nil' })
  }

  /**
   * Add integer server score (server only)
   * @param player_id - Player ID
   * @param key - Score key
   * @param delta - Delta value
   * @param target_map - Target map name
   */
  public score_addi(player_id: number, key: string, delta: number, target_map?: string): void {
    const [result] = this.native.score_addi(player_id, key, delta, target_map)
    checkSdkReturn(result, 'ScoreCommit:score_addi .emmylua/Score.d.lua:109 #1', { kind: 'nil' })
  }

  /**
   * Set string server score (server only)
   * @param player_id - Player ID
   * @param key - Score key
   * @param value - Score value
   */
  public score_sets(player_id: number, key: string, value: string): void {
    const [result] = this.native.score_sets(player_id, key, value)
    checkSdkReturn(result, 'ScoreCommit:score_sets .emmylua/Score.d.lua:116 #1', { kind: 'nil' })
  }

  /**
   * Delete any type server score (server only)
   * @param player_id - Player ID
   * @param key - Score key
   */
  public score_delete(player_id: number, key: string): void {
    const [result] = this.native.score_delete(player_id, key)
    checkSdkReturn(result, 'ScoreCommit:score_delete .emmylua/Score.d.lua:122 #1', { kind: 'nil' })
  }

  /**
   * Delete integer server score (server only)
   * @param player_id - Player ID
   * @param key - Score key
   */
  public score_deletei(player_id: number, key: string): void {
    const [result] = this.native.score_deletei(player_id, key)
    checkSdkReturn(result, 'ScoreCommit:score_deletei .emmylua/Score.d.lua:128 #1', { kind: 'nil' })
  }

  /**
   * Delete string server score (server only)
   * @param player_id - Player ID
   * @param key - Score key
   */
  public score_deletes(player_id: number, key: string): void {
    const [result] = this.native.score_deletes(player_id, key)
    checkSdkReturn(result, 'ScoreCommit:score_deletes .emmylua/Score.d.lua:134 #1', { kind: 'nil' })
  }

  /**
   * Add money (server only)
   * @param player_id - Player ID
   * @param key - Currency key
   * @param amount - Amount to add
   */
  public money_add(player_id: number, key: string, amount: number): void {
    const [result] = this.native.money_add(player_id, key, amount)
    checkSdkReturn(result, 'ScoreCommit:money_add .emmylua/Score.d.lua:141 #1', { kind: 'nil' })
  }

  /**
   * Cost money (server only, amount must > 0)
   * @param player_id - Player ID
   * @param key - Currency key
   * @param amount - Amount to cost
   */
  public money_cost(player_id: number, key: string, amount: number): void {
    const [result] = this.native.money_cost(player_id, key, amount)
    checkSdkReturn(result, 'ScoreCommit:money_cost .emmylua/Score.d.lua:148 #1', { kind: 'nil' })
  }

  /**
   * Platform money cost (server only)
   * @param player_id - Player ID
   * @param order - Order data
   */
  public platform_money_cost(player_id: number, order: CloudValue): void {
    const [result] = this.native.platform_money_cost(player_id, order.native)
    checkSdkReturn(result, 'ScoreCommit:platform_money_cost .emmylua/Score.d.lua:154 #1', {
      kind: 'nil',
    })
  }

  /**
   * Add list item (server only)
   * @param player_id - Player ID
   * @param key - List key
   * @param value - Item value
   * @returns list_id
   */
  public list_add(player_id: number, key: string, value: CloudValue): number {
    return checkSdkReturn(
      this.native.list_add(player_id, key, value.native),
      'ScoreCommit:list_add .emmylua/Score.d.lua:161 #1',
      { kind: 'integer' },
    )
  }

  /**
   * Modify list item (server only)
   * @param list_id - List ID
   * @param value - New value
   */
  public list_modify(list_id: number, value: CloudValue): void {
    const [result] = this.native.list_modify(undefined, undefined, list_id, value.native)
    checkSdkReturn(result, 'ScoreCommit:list_modify .emmylua/Score.d.lua:169 #1', { kind: 'nil' })
  }

  /**
   * Delete list item (server only)
   * @param list_id - List ID
   */
  public list_delete(list_id: number): void {
    const [result] = this.native.list_delete(undefined, undefined, list_id)
    checkSdkReturn(result, 'ScoreCommit:list_delete .emmylua/Score.d.lua:176 #1', { kind: 'nil' })
  }

  /**
   * Modify list item key (server only)
   * @param list_id - List ID
   * @param key - New key
   */
  public list_modify_key(list_id: number, key: string): void {
    const [result] = this.native.list_modify_key(list_id, key)
    checkSdkReturn(result, 'ScoreCommit:list_modify_key .emmylua/Score.d.lua:182 #1', {
      kind: 'nil',
    })
  }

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
  public item_add(
    player_id: number,
    key: string,
    item_name: string,
    count: number,
    value: CloudValue,
    expire_type: number,
    expire_time?: number,
  ): void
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
  public item_add(
    player_id: number,
    key: string,
    item_name: string,
    count: number,
    value: CloudValue,
    expire_type: number,
    expire_time: string,
  ): void
  public item_add(
    player_id: number,
    key: string,
    item_name: string,
    count: number,
    value: CloudValue,
    expire_type: number,
    expire_time?: number | string,
  ): void {
    const [result] = this.native.item_add(
      player_id,
      key,
      item_name,
      count,
      value.native,
      expire_type,
      expire_time,
    )
    checkSdkReturn(result, 'ScoreCommit:item_add .emmylua/Score.d.lua:193 #1', { kind: 'nil' })
  }

  /**
   * Use item (server only)
   * @param player_id - Player ID
   * @param item_id - Item ID
   * @param count - Use count
   */
  public item_use(player_id: number, item_id: number, count: number): void {
    const [result] = this.native.item_use(player_id, item_id, count)
    checkSdkReturn(result, 'ScoreCommit:item_use .emmylua/Score.d.lua:200 #1', { kind: 'nil' })
  }

  /**
   * Create named score (server only)
   * @param key - Score key
   * @param name - Name
   * @param value - Value
   */
  public name_new(key: string, name: string, value: CloudValue): void {
    const [result] = this.native.name_new(key, name, value.native)
    checkSdkReturn(result, 'ScoreCommit:name_new .emmylua/Score.d.lua:207 #1', { kind: 'nil' })
  }

  /**
   * Delete named score (server only)
   * @param key - Score key
   * @param name - Name
   */
  public name_delete(key: string, name: string): void {
    const [result] = this.native.name_delete(key, name)
    checkSdkReturn(result, 'ScoreCommit:name_delete .emmylua/Score.d.lua:213 #1', { kind: 'nil' })
  }

  /**
   * Add score with limit (server only)
   * @param player_id - Player ID
   * @param key - Score key
   * @param value - Value to add
   * @param limit - Max limit
   * @param refresh_type - Refresh type
   * @param refresh_count - Refresh count
   */
  public withlimit_add(
    player_id: number,
    key: string,
    value: number,
    limit: number,
    refresh_type?: string,
    refresh_count?: number,
  ): void {
    const [result] = this.native.withlimit_add(
      player_id,
      key,
      value,
      limit,
      refresh_type,
      refresh_count,
    )
    checkSdkReturn(result, 'ScoreCommit:withlimit_add .emmylua/Score.d.lua:223 #1', { kind: 'nil' })
  }

  /**
   * Reset score with limit (server only)
   * @param player_id - Player ID
   * @param key - Score key
   */
  public withlimit_reset(player_id: number, key: string): void {
    const [result] = this.native.withlimit_reset(player_id, key)
    checkSdkReturn(result, 'ScoreCommit:withlimit_reset .emmylua/Score.d.lua:229 #1', {
      kind: 'nil',
    })
  }

  /**
   * Set world data (server only)
   * @param player_id - Player ID
   * @param key - Data key
   * @param world_id - World ID
   * @param value - Data value
   */
  public world_data_set(player_id: number, key: string, world_id: number, value: CloudValue): void {
    const [result] = this.native.world_data_set(player_id, key, world_id, value.native)
    checkSdkReturn(result, 'ScoreCommit:world_data_set .emmylua/Score.d.lua:237 #1', {
      kind: 'nil',
    })
  }

  /**
   * Delete world data (server only)
   * @param player_id - Player ID
   * @param key - Data key
   * @param world_id - World ID
   */
  public world_data_delete(player_id: number, key: string, world_id: number): void {
    const [result] = this.native.world_data_delete(player_id, key, world_id)
    checkSdkReturn(result, 'ScoreCommit:world_data_delete .emmylua/Score.d.lua:244 #1', {
      kind: 'nil',
    })
  }

  /**
   * Add world list item (server only)
   * @param player_id - Player ID
   * @param key - List key
   * @param world_id - World ID
   * @param value - Item value
   */
  public world_list_add(player_id: number, key: string, world_id: number, value: CloudValue): void {
    const [result] = this.native.world_list_add(player_id, key, world_id, value.native)
    checkSdkReturn(result, 'ScoreCommit:world_list_add .emmylua/Score.d.lua:252 #1', {
      kind: 'nil',
    })
  }

  /**
   * Modify world list item (server only)
   * @param list_id - List ID
   * @param value - New value
   */
  public world_list_modify(list_id: number, value: CloudValue): void {
    const [result] = this.native.world_list_modify(list_id, value.native)
    checkSdkReturn(result, 'ScoreCommit:world_list_modify .emmylua/Score.d.lua:258 #1', {
      kind: 'nil',
    })
  }

  /**
   * Delete world list item (server only)
   * @param list_id - List ID
   */
  public world_list_delete(list_id: number): void {
    const [result] = this.native.world_list_delete(list_id)
    checkSdkReturn(result, 'ScoreCommit:world_list_delete .emmylua/Score.d.lua:263 #1', {
      kind: 'nil',
    })
  }
}
/**
 * 查询计分数据，通过 get_commit 创建写入事务。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */

export class Score {
  private constructor() {}
  /** Client readonly map identifier */
  public static get readonly_map(): string {
    return Raw.score.readonly_map
  }
  /** Client read-write map identifier */
  public static get readwrite_map(): string {
    return Raw.score.readwrite_map
  }
  /** Client score init keys on Score using player_id, key1, args. */
  public static client_score_init_keys(
    player_id: Option<number>,
    key1: string,
    ...args: string[]
  ): void {
    const [result] = Raw.score.client_score_init(player_id.toUndefined(), key1, ...args)
    checkSdkReturn(result, 'score.client_score_init .emmylua/Score.d.lua:286 #1', { kind: 'nil' })
  }

  /**
   * Query client score data
   * @param player_id - Player ID, None for current player
   * @param events - Callback table
   * @param args - Score keys to query
   */
  public static client_score_init(
    player_id: Option<number>,
    events?: CloudListener,
    ...args: string[]
  ): void {
    const [result] = Raw.score.client_score_init(
      player_id.toUndefined(),
      events === undefined ? undefined : cloudEvents(events),
      ...args,
    )
    checkSdkReturn(result, 'score.client_score_init .emmylua/Score.d.lua:285 #1', { kind: 'nil' })
  }

  /**
   * Get client score rank list
   * @param key - Rank key
   * @param start - Start rank (0-based)
   * @param count - Number of items to get
   * @param type - Score type, default "iscore"
   * @param events - Callback table
   * @param args - Additional score keys to return
   */
  public static client_get_rank_list(
    key: string,
    start: number,
    count: number,
    type: Option<string>,
    events: QueryListener<RankItem>,
    ...args: string[]
  ): void {
    const [result] = Raw.score.client_get_rank_list(
      key,
      start,
      count,
      type.toUndefined(),
      queryEvents(events, readRankItem),
      ...args,
    )
    checkSdkReturn(result, 'score.client_get_rank_list .emmylua/Score.d.lua:296 #1', {
      kind: 'nil',
    })
  }

  /**
   * Get player's rank in client score leaderboard
   * @param player_id - Player ID
   * @param key - Rank key
   * @param type - Score type, default "iscore"
   * @param events - Callback table
   */
  public static client_get_user_rank(
    player_id: number,
    key: string,
    type?: string,
    events?: CloudListener,
  ): void {
    if (events === undefined) {
      const [result] = Raw.score.client_get_user_rank(player_id, key, type)
      checkSdkReturn(result, 'score.client_get_user_rank .emmylua/Score.d.lua:304 #1', {
        kind: 'nil',
      })
      return
    }
    const [result] = Raw.score.client_get_user_rank(player_id, key, type, cloudEvents(events))
    checkSdkReturn(result, 'score.client_get_user_rank .emmylua/Score.d.lua:304 #1', {
      kind: 'nil',
    })
  }

  /**
   * Get total count of client score leaderboard
   * @param key - Rank key
   * @param type - Score type, default "iscore"
   * @param events - Callback table
   */
  public static client_get_rank_total(
    key: string,
    type: Option<string>,
    events: CloudListener,
  ): void {
    const [result] = Raw.score.client_get_rank_total(key, type.toUndefined(), cloudEvents(events))
    checkSdkReturn(result, 'score.client_get_rank_total .emmylua/Score.d.lua:311 #1', {
      kind: 'nil',
    })
  }

  /** Get a commit object for batch operations (client version) */
  public static get_commit(): ScoreCommit {
    return ScoreCommit.wrap(
      checkSdkReturn(Raw.score.get_commit(), 'score.get_commit .emmylua/Score.d.lua:315 #1', {
        kind: 'ScoreCommit',
        classes: ['ScoreCommit'],
      }),
    )
  }

  /**
   * Query server score data (server only)
   * @param map_name - Map name, None for current map
   * @param player_id - Player ID, array for multi-player query, None for current player
   * @param events - Callback table
   * @param args - Score keys to query
   */
  public static score_init(
    map_name: Option<string>,
    player_id: Option<ReadonlyArray<number>>,
    events?: CloudListener,
    ...args: string[]
  ): void {
    const [result] = Raw.score.score_init(
      map_name.toUndefined(),
      player_id.toUndefined(),
      events === undefined ? undefined : cloudEvents(events),
      ...args,
    )
    checkSdkReturn(result, 'score.score_init .emmylua/Score.d.lua:327 #1', { kind: 'nil' })
  }

  /**
   * Query money data (server only)
   * @param map_name - Map name
   * @param player_id - Player ID, supports array for multi-player query
   * @param events - Callback table
   * @param args - Currency keys
   */
  public static money_init(
    map_name: Option<string>,
    player_id: Option<ReadonlyArray<number>>,
    events?: CloudListener,
    ...args: string[]
  ): void {
    const [result] = Raw.score.money_init(
      map_name.toUndefined(),
      player_id.toUndefined(),
      events === undefined ? undefined : cloudEvents(events),
      ...args,
    )
    checkSdkReturn(result, 'score.money_init .emmylua/Score.d.lua:335 #1', { kind: 'nil' })
  }

  /**
   * Query message list (server only)
   * @param player_id - Player ID
   * @param key - Message type key
   * @param read - Filter by read status, None for all
   * @param events - Callback table
   */
  public static message_query(
    player_id: Option<number>,
    key: string,
    read: Option<boolean>,
    events: QueryListener<MessageItem>,
  ): void {
    const [result] = Raw.score.message_query(
      player_id.toUndefined(),
      key,
      read.toUndefined(),
      queryEvents(events, readMessageItem),
    )
    checkSdkReturn(result, 'score.message_query .emmylua/Score.d.lua:343 #1', { kind: 'nil' })
  }

  /**
   * Send message (server only)
   * @param player_id - Sender player ID
   * @param key - Message type key
   * @param target_user_id - Receiver user ID
   * @param value - Message content
   * @param events - Callback table
   * @returns message_id
   */
  public static message_send(
    player_id: number,
    key: string,
    target_user_id: number,
    value: CloudValue,
    events?: CloudListener,
  ): number {
    if (events === undefined) {
      return checkSdkReturn(
        Raw.score.message_send(player_id, key, target_user_id, value.native),
        'score.message_send .emmylua/Score.d.lua:352 #1',
        { kind: 'integer' },
      )
    }
    return checkSdkReturn(
      Raw.score.message_send(player_id, key, target_user_id, value.native, cloudEvents(events)),
      'score.message_send .emmylua/Score.d.lua:352 #1',
      { kind: 'integer' },
    )
  }

  /**
   * Modify message read status (server only)
   * @param message_id - Message ID
   * @param read - Read status
   * @param events - Callback table
   */
  public static message_modify_read(
    message_id: number,
    read: boolean,
    events?: CloudListener,
  ): void {
    if (events === undefined) {
      const [result] = Raw.score.message_modify_read(undefined, message_id, read)
      checkSdkReturn(result, 'score.message_modify_read .emmylua/Score.d.lua:360 #1', {
        kind: 'nil',
      })
      return
    }
    const [result] = Raw.score.message_modify_read(undefined, message_id, read, cloudEvents(events))
    checkSdkReturn(result, 'score.message_modify_read .emmylua/Score.d.lua:360 #1', { kind: 'nil' })
  }

  /**
   * Delete message (server only)
   * @param message_id - Message ID
   * @param events - Callback table
   */
  public static message_delete(message_id: number, events?: CloudListener): void {
    if (events === undefined) {
      const [result] = Raw.score.message_delete(undefined, message_id)
      checkSdkReturn(result, 'score.message_delete .emmylua/Score.d.lua:367 #1', { kind: 'nil' })
      return
    }
    const [result] = Raw.score.message_delete(undefined, message_id, cloudEvents(events))
    checkSdkReturn(result, 'score.message_delete .emmylua/Score.d.lua:367 #1', { kind: 'nil' })
  }

  /**
   * Subscribe to channel (server only)
   * @param player_id - Player ID
   * @param channel_name - Channel name
   * @param events - Callback table
   * @returns success
   */
  public static subscribe_channel(
    player_id: number,
    channel_name: string,
    events: CloudListener,
  ): boolean {
    return checkSdkReturn(
      Raw.score.subscribe_channel(player_id, channel_name, cloudEvents(events)),
      'score.subscribe_channel .emmylua/Score.d.lua:374 #1',
      { kind: 'boolean' },
    )
  }

  /**
   * Subscribe to channel message without user ID (server only)
   * @param channel_name - Channel name
   * @param events - Callback table
   * @returns success
   */
  public static subscribe_message(channel_name: string, events: CloudListener): boolean {
    return checkSdkReturn(
      Raw.score.subscribe_message(channel_name, cloudEvents(events)),
      'score.subscribe_message .emmylua/Score.d.lua:380 #1',
      { kind: 'boolean' },
    )
  }

  /**
   * Unsubscribe from channel message (server only)
   * @param channel_name - Channel name
   * @returns success
   */
  public static unsubscribe_message(channel_name: string): boolean {
    return checkSdkReturn(
      Raw.score.unsubscribe_message(channel_name),
      'score.unsubscribe_message .emmylua/Score.d.lua:385 #1',
      { kind: 'boolean' },
    )
  }

  /**
   * Publish message to channel (server only)
   * @param channel_name - Channel name
   * @param value - Message content
   */
  public static publish_message(channel_name: string, value: CloudValue): void {
    const [result] = Raw.score.publish_message(channel_name, value.native)
    checkSdkReturn(result, 'score.publish_message .emmylua/Score.d.lua:391 #1', { kind: 'nil' })
  }

  /**
   * Unsubscribe from channel (server only)
   * @param player_id - Player ID
   * @param channel_name - Channel name
   */
  public static unsubscribe_channel(player_id: number, channel_name: string): void {
    const [result] = Raw.score.unsubscribe_channel(player_id, channel_name)
    checkSdkReturn(result, 'score.unsubscribe_channel .emmylua/Score.d.lua:397 #1', { kind: 'nil' })
  }

  /**
   * Query list data (server only)
   * @param map_name - Map name
   * @param player_id - Player ID
   * @param key - List key
   * @param limit - Number limit
   * @param events - Callback table
   * @param timetype - Time type
   */
  public static list_query(
    map_name: Option<string>,
    player_id: Option<number>,
    key: string,
    limit: Option<number>,
    events: QueryListener<ListItem>,
    timetype?: string,
  ): void {
    const [result] = Raw.score.list_query(
      map_name.toUndefined(),
      player_id.toUndefined(),
      key,
      limit.toUndefined(),
      queryEvents(events, readListItem),
      timetype,
    )
    checkSdkReturn(result, 'score.list_query .emmylua/Score.d.lua:407 #1', { kind: 'nil' })
  }

  /**
   * Query list item by list_id (server only)
   * @param map_name - Map name
   * @param list_id - List ID
   * @param events - Callback table
   * @param timetype - Time type
   */
  public static list_query_by_listid(
    map_name: Option<string>,
    list_id: number,
    events: CloudListener,
    timetype?: string,
  ): void {
    const [result] = Raw.score.list_query_by_listid(
      map_name.toUndefined(),
      list_id,
      cloudEvents(events),
      timetype,
    )
    checkSdkReturn(result, 'score.list_query_by_listid .emmylua/Score.d.lua:415 #1', {
      kind: 'nil',
    })
  }

  /**
   * Query items (server only)
   * @param player_id - Player ID
   * @param events - Callback table
   * @param key - Item key filter
   */
  public static query_item(player_id: number, events: QueryListener<Item>, key?: string): void {
    const [result] = Raw.score.query_item(player_id, queryEvents(events, readItem), key)
    checkSdkReturn(result, 'score.query_item .emmylua/Score.d.lua:422 #1', { kind: 'nil' })
  }

  /**
   * Search by name (server only)
   * @param map_name - Map name
   * @param key - Score key
   * @param name_substr - Name substring to search
   * @param events - Callback table
   */
  public static name_search(
    map_name: Option<string>,
    key: string,
    name_substr: string,
    events?: CloudListener,
  ): void {
    if (events === undefined) {
      const [result] = Raw.score.name_search(map_name.toUndefined(), key, name_substr)
      checkSdkReturn(result, 'score.name_search .emmylua/Score.d.lua:430 #1', { kind: 'nil' })
      return
    }
    const [result] = Raw.score.name_search(
      map_name.toUndefined(),
      key,
      name_substr,
      cloudEvents(events),
    )
    checkSdkReturn(result, 'score.name_search .emmylua/Score.d.lua:430 #1', { kind: 'nil' })
  }

  /**
   * Check if name exists (server only)
   * @param map_name - Map name
   * @param key - Score key
   * @param name - Name to check
   * @param events - Callback table
   */
  public static name_exist(
    map_name: Option<string>,
    key: string,
    name: string,
    events?: CloudListener,
  ): void {
    if (events === undefined) {
      const [result] = Raw.score.name_exist(map_name.toUndefined(), key, name)
      checkSdkReturn(result, 'score.name_exist .emmylua/Score.d.lua:438 #1', { kind: 'nil' })
      return
    }
    const [result] = Raw.score.name_exist(map_name.toUndefined(), key, name, cloudEvents(events))
    checkSdkReturn(result, 'score.name_exist .emmylua/Score.d.lua:438 #1', { kind: 'nil' })
  }

  /**
   * Get user status synchronously (server only)
   * @param player_id - Player ID
   * @returns status
   */
  public static get_user_status(player_id: number): CloudValue {
    return CloudValue.wrap(
      checkSdkReturn(
        Raw.score.get_user_status(player_id),
        'score.get_user_status .emmylua/Score.d.lua:443 #1',
        { kind: 'any' },
      ),
    )
  }

  /**
   * Get user status asynchronously (server only)
   * @param player_or_players - Player ID or array of IDs
   * @param events - Callback table
   */
  public static async_get_user_status(
    player_or_players: ReadonlyArray<number>,
    events: CloudListener,
  ): void {
    const [result] = Raw.score.async_get_user_status(player_or_players, cloudEvents(events))
    checkSdkReturn(result, 'score.async_get_user_status .emmylua/Score.d.lua:449 #1', {
      kind: 'nil',
    })
  }

  /**
   * Set user status asynchronously (server only)
   * @param player_id - Player ID
   * @param status - Status data
   */
  public static async_set_user_status(player_id: number, status: CloudValue): void {
    const [result] = Raw.score.async_set_user_status(player_id, status.native)
    checkSdkReturn(result, 'score.async_set_user_status .emmylua/Score.d.lua:455 #1', {
      kind: 'nil',
    })
  }

  /**
   * Query world data (server only)
   * @param map_name - Map name
   * @param world_id - World ID
   * @param player_id - Player ID
   * @param events - Callback table
   * @param args - Data keys to query
   */
  public static world_data_init(
    map_name: Option<string>,
    world_id: number,
    player_id: Option<number>,
    events?: CloudListener,
    ...args: string[]
  ): void {
    const [result] = Raw.score.world_data_init(
      map_name.toUndefined(),
      world_id,
      player_id.toUndefined(),
      events === undefined ? undefined : cloudEvents(events),
      ...args,
    )
    checkSdkReturn(result, 'score.world_data_init .emmylua/Score.d.lua:464 #1', { kind: 'nil' })
  }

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
  public static world_list_query(
    map_name: Option<string>,
    world_id: number,
    player_id: Option<number>,
    key: string,
    limit: Option<number>,
    events: CloudListener,
    timetype?: string,
  ): void {
    const [result] = Raw.score.world_list_query(
      map_name.toUndefined(),
      world_id,
      player_id.toUndefined(),
      key,
      limit.toUndefined(),
      cloudEvents(events),
      timetype,
    )
    checkSdkReturn(result, 'score.world_list_query .emmylua/Score.d.lua:475 #1', { kind: 'nil' })
  }

  /**
   * Query world list item by list_id (server only)
   * @param map_name - Map name
   * @param list_id - List ID
   * @param events - Callback table
   * @param timetype - Time type
   */
  public static world_list_query_by_listid(
    map_name: Option<string>,
    list_id: number,
    events: CloudListener,
    timetype?: string,
  ): void {
    const [result] = Raw.score.world_list_query_by_listid(
      map_name.toUndefined(),
      list_id,
      cloudEvents(events),
      timetype,
    )
    checkSdkReturn(result, 'score.world_list_query_by_listid .emmylua/Score.d.lua:483 #1', {
      kind: 'nil',
    })
  }

  /**
   * Query score with limit (server only)
   * @param map_name - Map name
   * @param player_id - Player ID
   * @param key - Score key
   * @param events - Callback table
   */
  public static withlimit_query(
    map_name: Option<string>,
    player_id: Option<number>,
    key: string,
    events: CloudListener,
  ): void {
    const [result] = Raw.score.withlimit_query(
      map_name.toUndefined(),
      player_id.toUndefined(),
      key,
      cloudEvents(events),
    )
    checkSdkReturn(result, 'score.withlimit_query .emmylua/Score.d.lua:491 #1', { kind: 'nil' })
  }

  /**
   * Async Redis HSET operation (server only)
   * @param key - Redis key
   * @param field - Hash field
   * @param value - Value
   */
  public static async_hset(key: string, field: string, value: CloudValue): void {
    const [result] = Raw.score.async_hset(key, field, value.native)
    checkSdkReturn(result, 'score.async_hset .emmylua/Score.d.lua:498 #1', { kind: 'nil' })
  }

  /**
   * Async Redis HDEL operation (server only)
   * @param key - Redis key
   * @param field - Hash field
   */
  public static async_hdel(key: string, field: string): void {
    const [result] = Raw.score.async_hdel(key, field)
    checkSdkReturn(result, 'score.async_hdel .emmylua/Score.d.lua:504 #1', { kind: 'nil' })
  }

  /**
   * Redis channel push (server only)
   * @param channel - Channel name
   * @param value - Value to push
   */
  public static channel_push(channel: string, value: CloudValue): void {
    const [result] = Raw.score.channel_push(channel, value.native)
    checkSdkReturn(result, 'score.channel_push .emmylua/Score.d.lua:510 #1', { kind: 'nil' })
  }

  /**
   * Upload statistics data (server only)
   * @param player_id - Player ID
   * @param key - Stat key
   * @param value - Stat value
   * @param events - Callback table
   */
  public static stat_upload(
    player_id: number,
    key: string,
    value: CloudValue,
    events?: CloudListener,
  ): void {
    if (events === undefined) {
      const [result] = Raw.score.stat_upload(player_id, key, value.native)
      checkSdkReturn(result, 'score.stat_upload .emmylua/Score.d.lua:518 #1', { kind: 'nil' })
      return
    }
    const [result] = Raw.score.stat_upload(player_id, key, value.native, cloudEvents(events))
    checkSdkReturn(result, 'score.stat_upload .emmylua/Score.d.lua:518 #1', { kind: 'nil' })
  }

  /**
   * Rollback score operation (server only)
   * @param map_name - Map name
   * @param player_id - Player ID
   * @param req_id - Request ID to rollback
   * @param events - Callback table
   */
  public static rollback_score(
    map_name: string,
    player_id: Option<number>,
    req_id: string,
    events?: CloudListener,
  ): void {
    if (events === undefined) {
      const [result] = Raw.score.rollback_score(map_name, player_id.toUndefined(), req_id)
      checkSdkReturn(result, 'score.rollback_score .emmylua/Score.d.lua:526 #1', { kind: 'nil' })
      return
    }
    const [result] = Raw.score.rollback_score(
      map_name,
      player_id.toUndefined(),
      req_id,
      cloudEvents(events),
    )
    checkSdkReturn(result, 'score.rollback_score .emmylua/Score.d.lua:526 #1', { kind: 'nil' })
  }

  /**
   * Check if player is an old player (server only)
   * @param player_id - Player ID
   * @param events - Callback table
   */
  public static is_old_player(player_id: number, events: CloudListener): void {
    const [result] = Raw.score.is_old_player(player_id, cloudEvents(events))
    checkSdkReturn(result, 'score.is_old_player .emmylua/Score.d.lua:532 #1', { kind: 'nil' })
  }

  /**
   * Test cloud value serialization size (server only)
   * @param value - Value to test
   * @param events - Callback table
   */
  public static test_cloud_value(value: CloudValue, events: CloudListener): void {
    const [result] = Raw.score.test_cloud_value(value.native, cloudEvents(events))
    checkSdkReturn(result, 'score.test_cloud_value .emmylua/Score.d.lua:538 #1', { kind: 'nil' })
  }
}
/** 计分服务入口，用于查询和提交事务。 */
export const score = Score

/**
 * 按键读取排行榜条目中的计分数据。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */

export class ScoreFields {
  private readonly entries: Raw.ScoreData
  private constructor(entries: Raw.ScoreData) {
    this.entries = entries
  }
  /** @internal */
  public static wrap(entries: Raw.ScoreData): ScoreFields {
    return new ScoreFields(entries)
  }
  /** 按键读取计分数据。缺少该键时返回空 Option。 */
  public get(key: string): Option<CloudValue> {
    const value = this.entries[key]
    if (typeof value === 'function') return Option.None()
    return Option.fromUndefined(value).map((item) => CloudValue.wrap(item))
  }
}
/** GetRankList 返回的排行榜项 */
export interface ClientCloudRankItem {
  /** 用户 ID（推荐使用） */
  readonly userId: number
  /** 用户 ID（已废弃，请用 userId） */
  readonly player: number
  /** 整数类型云变量（通过 SetInt/Add 写入） */
  readonly iscore: Record<string, number>
  /** 任意类型云变量（通过 Set 写入） */
  readonly score: CloudValue
  /** 已废弃，总是空表 */
  readonly sscore: Record<string, string>
}
function readClientCloudRankItem(item: Raw.ClientCloudRankItem): ClientCloudRankItem {
  return {
    userId: item.userId,
    player: item.player,
    iscore: item.iscore,
    score: CloudValue.wrap(item.score),
    sscore: item.sscore,
  }
}
/** 排行榜条目 */
export interface ServerCloudRankItem {
  /** 用户 ID（推荐使用） */
  readonly userId: number
  /** 用户 ID（已废弃，请用 userId） */
  readonly player: number
  /** 任意类型云变量 */
  readonly score: CloudValue
  /** 整数类型云变量 */
  readonly iscore: Record<string, number>
  /** 已废弃，总是空表 */
  readonly sscore: Record<string, string>
}
function readServerCloudRankItem(item: Raw.ServerCloudRankItem): ServerCloudRankItem {
  return {
    userId: item.userId,
    player: item.player,
    score: CloudValue.wrap(item.score),
    iscore: item.iscore,
    sscore: item.sscore,
  }
}
/** 多玩家查询返回项 */
export interface ServerCloudBatchGetResult {
  /** 用户 ID */
  readonly userId: number
  /** 任意类型云变量 */
  readonly score: CloudValue
  /** 整数类型云变量 */
  readonly iscore: Record<string, number>
  /** 已废弃，总是空表 */
  readonly sscore: Record<string, string>
}
function readServerCloudBatchGetResult(
  item: Raw.ServerCloudBatchGetResult,
): ServerCloudBatchGetResult {
  return {
    userId: item.userId,
    score: CloudValue.wrap(item.score),
    iscore: item.iscore,
    sscore: item.sscore,
  }
}
/** 消息查询返回的单条消息 */
export interface ServerCloudMessageItem {
  /** 消息 ID */
  readonly message_id: number
  /** 消息类型 key */
  readonly key: string
  /** 消息内容 */
  readonly value: CloudValue
  /** 消息发送时间（由积分服返回） */
  readonly time: Option<string>
}
function readServerCloudMessageItem(item: Raw.ServerCloudMessageItem): ServerCloudMessageItem {
  return {
    message_id: item.message_id,
    key: item.key,
    value: CloudValue.wrap(item.value),
    time: Option.fromUndefined(item.time),
  }
}
/** List item data */
export interface ListItem {
  /** User ID */
  readonly user_id: number
  /** List key */
  readonly key: string
  /** Item value */
  readonly value: CloudValue
  /** List ID */
  readonly list_id: number
  /** Timestamp */
  readonly time: number
}
function readListItem(item: Raw.ListItem): ListItem {
  return {
    user_id: item.user_id,
    key: item.key,
    value: CloudValue.wrap(item.value),
    list_id: item.list_id,
    time: item.time,
  }
}
/** Rank list item */
export interface RankItem {
  /** Player user ID (注意是 number 不是 string) */
  readonly player: number
  /** Any type score data (通过 Set 写入) */
  readonly score: ScoreFields
  /** Integer type score data (通过 SetInt/Add 写入) */
  readonly iscore: ScoreFields
  /** String type score data (已废弃，总是空表) */
  readonly sscore: ScoreFields
}
function readRankItem(item: Raw.RankItem): RankItem {
  return {
    player: item.player,
    score: ScoreFields.wrap(item.score),
    iscore: ScoreFields.wrap(item.iscore),
    sscore: ScoreFields.wrap(item.sscore),
  }
}
/** Money detail */
export interface MoneyDetail {
  /** Currency key */
  readonly key: string
  /** Currency amount */
  readonly value: number
  /** User ID */
  readonly user_id: number
}
function readMoneyDetail(item: Raw.MoneyDetail): MoneyDetail {
  return { key: item.key, value: item.value, user_id: item.user_id }
}
/** Item data */
export interface Item {
  /** User ID */
  readonly user_id: number
  /** Item key */
  readonly key: string
  /** Item name */
  readonly item_name: string
  /** Expire type: 0=permanent, 1=deadline, 2=duration */
  readonly expire_type: number
  /** Expire time */
  readonly expire_time: CloudValue
  /** Item count */
  readonly count: number
  /** Extra data */
  readonly value: CloudValue
  /** Item ID */
  readonly item_id: number
}
function readItem(item: Raw.Item): Item {
  return {
    user_id: item.user_id,
    key: item.key,
    item_name: item.item_name,
    expire_type: item.expire_type,
    expire_time: CloudValue.wrap(item.expire_time),
    count: item.count,
    value: CloudValue.wrap(item.value),
    item_id: item.item_id,
  }
}
/** Message data */
export interface MessageItem {
  /** Message ID */
  readonly message_id: number
  /** Sender user ID */
  readonly src_user_id: number
  /** Receiver user ID */
  readonly target_user_id: number
  /** Message type key */
  readonly key: string
  /** Is read */
  readonly read: boolean
  /** Message content */
  readonly value: CloudValue
  /** Timestamp */
  readonly time: number
}
function readMessageItem(item: Raw.MessageItem): MessageItem {
  return {
    message_id: item.message_id,
    src_user_id: item.src_user_id,
    target_user_id: item.target_user_id,
    key: item.key,
    read: item.read,
    value: CloudValue.wrap(item.value),
    time: item.time,
  }
}
/** 接收查询返回的条目列表、错误或超时通知。 */
export interface QueryListener<T> {
  /** 查询成功时接收本次返回的条目列表。 */
  ok(items: ReadonlyArray<T>): void
  /** 查询失败时接收错误码和原因。 */
  error(code: number, reason: string): void
  /** 查询超时时触发。 */
  timeout(): void
}
function queryEvents<T, U>(
  listener: QueryListener<U>,
  decode: (value: T, index: number, rows: readonly T[]) => U,
): Raw.ScoreEvents {
  return scoreEvents(listener, (...args) => {
    const values = args[0] as ReadonlyArray<T>
    listener.ok(values.map(decode))
  })
}

function sceneSaveOptions(
  data?: CloudValue,
  compress?: boolean,
  blockSize?: number,
): Raw.CloudSceneSaveOptions {
  const options: Raw.CloudSceneSaveOptions = {}
  if (data !== undefined) options.data = data.native
  if (compress !== undefined) options.compress = compress
  if (blockSize !== undefined) options.blockSize = blockSize
  return options
}
