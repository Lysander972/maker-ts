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
  public get frameNumber(): number {
    return this.native.frameNumber
  }
  public get timeStep(): number {
    return this.native.timeStep
  }
  public get timerPeriod(): number {
    return this.native.timerPeriod
  }
  public get elapsedTime(): number {
    return this.native.elapsedTime
  }
  public GetFrameNumber(): number {
    return checkSdkReturn(
      this.native.GetFrameNumber(),
      'Time:GetFrameNumber .emmylua/Timer.d.lua:12 #1',
      { kind: 'integer' },
    )
  }
  public GetTimeStep(): number {
    return checkSdkReturn(
      this.native.GetTimeStep(),
      'Time:GetTimeStep .emmylua/Timer.d.lua:15 #1',
      { kind: 'number' },
    )
  }
  public GetTimerPeriod(): number {
    return checkSdkReturn(
      this.native.GetTimerPeriod(),
      'Time:GetTimerPeriod .emmylua/Timer.d.lua:18 #1',
      { kind: 'integer' },
    )
  }
  public GetElapsedTime(): number {
    return checkSdkReturn(
      this.native.GetElapsedTime(),
      'Time:GetElapsedTime .emmylua/Timer.d.lua:21 #1',
      { kind: 'number' },
    )
  }
  public GetFramesPerSecond(): number {
    return checkSdkReturn(
      this.native.GetFramesPerSecond(),
      'Time:GetFramesPerSecond .emmylua/Timer.d.lua:24 #1',
      { kind: 'number' },
    )
  }
  public GetSystemTime(): number {
    return checkSdkReturn(
      this.native.GetSystemTime(),
      'Time:GetSystemTime .emmylua/Timer.d.lua:27 #1',
      { kind: 'integer' },
    )
  }
  public GetTimeSinceEpoch(): number {
    return checkSdkReturn(
      this.native.GetTimeSinceEpoch(),
      'Time:GetTimeSinceEpoch .emmylua/Timer.d.lua:30 #1',
      { kind: 'integer' },
    )
  }

  public GetTimeStamp(): string {
    return checkSdkReturn(
      this.native.GetTimeStamp(),
      'Time:GetTimeStamp .emmylua/Timer.d.lua:36 #1',
      { kind: 'string' },
    )
  }
  public Sleep(mSec: number): void {
    const [result] = this.native.Sleep(mSec)
    checkSdkReturn(result, 'Time:Sleep .emmylua/Timer.d.lua:40 #1', {
      kind: 'nil',
    })
  }
  public static GetTimeSinceEpochMs(): number {
    return checkSdkReturn(
      Raw.Time.GetTimeSinceEpochMs(),
      'Time:GetTimeSinceEpochMs .emmylua/Timer.d.lua:33 #1',
      { kind: 'integer' },
    )
  }
}
export type Time = TimeInstance
export const time: Time = TimeInstance.wrap(Raw.time)

/**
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
  public get level(): number {
    return this.native.level
  }
  public set level(value: number) {
    this.native.level = value
  }
  public get timeStamp(): boolean {
    return this.native.timeStamp
  }
  public set timeStamp(value: boolean) {
    this.native.timeStamp = value
  }
  public get quiet(): boolean {
    return this.native.quiet
  }
  public set quiet(value: boolean) {
    this.native.quiet = value
  }
  public Open(fileName: string): void {
    const [result] = this.native.Open(fileName)
    checkSdkReturn(result, 'Log:Open .emmylua/Log.d.lua:12 #1', { kind: 'nil' })
  }
  public Close(): void {
    const [result] = this.native.Close()
    checkSdkReturn(result, 'Log:Close .emmylua/Log.d.lua:15 #1', { kind: 'nil' })
  }
  public SetLevel(level: number): void {
    const [result] = this.native.SetLevel(level)
    checkSdkReturn(result, 'Log:SetLevel .emmylua/Log.d.lua:19 #1', {
      kind: 'nil',
    })
  }
  public SetTimeStamp(enable: boolean): void {
    const [result] = this.native.SetTimeStamp(enable)
    checkSdkReturn(result, 'Log:SetTimeStamp .emmylua/Log.d.lua:23 #1', {
      kind: 'nil',
    })
  }
  public SetQuiet(quiet: boolean): void {
    const [result] = this.native.SetQuiet(quiet)
    checkSdkReturn(result, 'Log:SetQuiet .emmylua/Log.d.lua:27 #1', {
      kind: 'nil',
    })
  }
  public GetLevel(): number {
    return checkSdkReturn(this.native.GetLevel(), 'Log:GetLevel .emmylua/Log.d.lua:30 #1', {
      kind: 'integer',
    })
  }
  public GetTimeStamp(): boolean {
    return checkSdkReturn(this.native.GetTimeStamp(), 'Log:GetTimeStamp .emmylua/Log.d.lua:33 #1', {
      kind: 'boolean',
    })
  }
  public GetLastMessage(): string {
    return checkSdkReturn(
      this.native.GetLastMessage(),
      'Log:GetLastMessage .emmylua/Log.d.lua:36 #1',
      { kind: 'string' },
    )
  }
  public IsQuiet(): boolean {
    return checkSdkReturn(this.native.IsQuiet(), 'Log:IsQuiet .emmylua/Log.d.lua:39 #1', {
      kind: 'boolean',
    })
  }
  public Write(level: number, message: string): void {
    const [result] = this.native.Write(level, message)
    checkSdkReturn(result, 'Log:Write .emmylua/Log.d.lua:44 #1', {
      kind: 'nil',
    })
  }
  public WriteRaw(message: string, ...options: [error?: boolean]): void {
    const [result] = this.native.WriteRaw(message, ...options)
    checkSdkReturn(result, 'Log:WriteRaw .emmylua/Log.d.lua:49 #1', { kind: 'nil' })
  }
}
export type Log = LogInstance
export const log: Log = LogInstance.wrap(Raw.log)

/**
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
  public get qualifiers(): number {
    return this.native.qualifiers
  }
  public get mousePosition(): IntVector2 {
    return IntVector2Instance.wrap(this.native.mousePosition)
  }
  public set mousePosition(value: IntVector2) {
    this.native.mousePosition = value.native
  }
  public get mouseMove(): IntVector2 {
    return IntVector2Instance.wrap(this.native.mouseMove)
  }
  public get mouseMoveX(): number {
    return this.native.mouseMoveX
  }
  public get mouseMoveY(): number {
    return this.native.mouseMoveY
  }
  public get mouseMoveWheel(): number {
    return this.native.mouseMoveWheel
  }
  public get inputScale(): Vector2 {
    return Vector2Instance.wrap(this.native.inputScale)
  }
  public get numTouches(): number {
    return this.native.numTouches
  }
  public get apiLevel(): number {
    return this.native.apiLevel
  }
  public get numJoysticks(): number {
    return this.native.numJoysticks
  }
  public get toggleFullscreen(): boolean {
    return this.native.toggleFullscreen
  }
  public set toggleFullscreen(value: boolean) {
    this.native.toggleFullscreen = value
  }
  public get screenKeyboardSupport(): boolean {
    return this.native.screenKeyboardSupport
  }
  public get webGamepadPickerSupport(): boolean {
    return this.native.webGamepadPickerSupport
  }
  public get mouseMode(): number {
    return this.native.mouseMode
  }
  public get screenKeyboardVisible(): boolean {
    return this.native.screenKeyboardVisible
  }
  public set screenKeyboardVisible(value: boolean) {
    this.native.screenKeyboardVisible = value
  }
  public get touchEmulation(): boolean {
    return this.native.touchEmulation
  }
  public set touchEmulation(value: boolean) {
    this.native.touchEmulation = value
  }
  public get mouseVisible(): boolean {
    return this.native.mouseVisible
  }
  public get mouseGrabbed(): boolean {
    return this.native.mouseGrabbed
  }
  public get mouseLocked(): boolean {
    return this.native.mouseLocked
  }
  public get focus(): boolean {
    return this.native.focus
  }
  public get minimized(): boolean {
    return this.native.minimized
  }
  public SetToggleFullscreen(enable: boolean): void {
    const [result] = this.native.SetToggleFullscreen(enable)
    checkSdkReturn(result, 'Input:SetToggleFullscreen .emmylua/Input.d.lua:93 #1', { kind: 'nil' })
  }
  public SetMouseVisible(enable: boolean, ...options: [suppressEvent?: boolean]): void {
    const [result] = this.native.SetMouseVisible(enable, ...options)
    checkSdkReturn(result, 'Input:SetMouseVisible .emmylua/Input.d.lua:98 #1', { kind: 'nil' })
  }
  public ResetMouseVisible(): void {
    const [result] = this.native.ResetMouseVisible()
    checkSdkReturn(result, 'Input:ResetMouseVisible .emmylua/Input.d.lua:101 #1', { kind: 'nil' })
  }
  public SetMouseGrabbed(grab: boolean, ...options: [suppressEvent?: boolean]): void {
    const [result] = this.native.SetMouseGrabbed(grab, ...options)
    checkSdkReturn(result, 'Input:SetMouseGrabbed .emmylua/Input.d.lua:106 #1', { kind: 'nil' })
  }
  public ResetMouseGrabbed(): void {
    const [result] = this.native.ResetMouseGrabbed()
    checkSdkReturn(result, 'Input:ResetMouseGrabbed .emmylua/Input.d.lua:109 #1', { kind: 'nil' })
  }
  public SetMouseMode(mode: number, ...options: [suppressEvent?: boolean]): void {
    const [result] = this.native.SetMouseMode(mode, ...options)
    checkSdkReturn(result, 'Input:SetMouseMode .emmylua/Input.d.lua:114 #1', { kind: 'nil' })
  }
  public ResetMouseMode(): void {
    const [result] = this.native.ResetMouseMode()
    checkSdkReturn(result, 'Input:ResetMouseMode .emmylua/Input.d.lua:117 #1', { kind: 'nil' })
  }
  public IsMouseLocked(): boolean {
    return checkSdkReturn(
      this.native.IsMouseLocked(),
      'Input:IsMouseLocked .emmylua/Input.d.lua:120 #1',
      { kind: 'boolean' },
    )
  }
  public RemoveScreenJoystick(id: number): boolean {
    return checkSdkReturn(
      this.native.RemoveScreenJoystick(id),
      'Input:RemoveScreenJoystick .emmylua/Input.d.lua:129 #1',
      { kind: 'boolean' },
    )
  }
  public SetScreenJoystickVisible(id: number, enable: boolean): void {
    const [result] = this.native.SetScreenJoystickVisible(id, enable)
    checkSdkReturn(result, 'Input:SetScreenJoystickVisible .emmylua/Input.d.lua:134 #1', {
      kind: 'nil',
    })
  }
  public SetScreenKeyboardVisible(enable: boolean): void {
    const [result] = this.native.SetScreenKeyboardVisible(enable)
    checkSdkReturn(result, 'Input:SetScreenKeyboardVisible .emmylua/Input.d.lua:138 #1', {
      kind: 'nil',
    })
  }
  public ShowWebGamepadPicker(): boolean {
    return checkSdkReturn(
      this.native.ShowWebGamepadPicker(),
      'Input:ShowWebGamepadPicker .emmylua/Input.d.lua:141 #1',
      { kind: 'boolean' },
    )
  }
  public SetTouchEmulation(enable: boolean): void {
    const [result] = this.native.SetTouchEmulation(enable)
    checkSdkReturn(result, 'Input:SetTouchEmulation .emmylua/Input.d.lua:145 #1', { kind: 'nil' })
  }
  public EnableAccelerometer(): void {
    const [result] = this.native.EnableAccelerometer()
    checkSdkReturn(result, 'Input:EnableAccelerometer .emmylua/Input.d.lua:148 #1', { kind: 'nil' })
  }
  public DisableAccelerometer(): void {
    const [result] = this.native.DisableAccelerometer()
    checkSdkReturn(result, 'Input:DisableAccelerometer .emmylua/Input.d.lua:151 #1', {
      kind: 'nil',
    })
  }
  public IsAccelerometerEnabled(): boolean {
    return checkSdkReturn(
      this.native.IsAccelerometerEnabled(),
      'Input:IsAccelerometerEnabled .emmylua/Input.d.lua:154 #1',
      { kind: 'boolean' },
    )
  }
  public RecordGesture(): boolean {
    return checkSdkReturn(
      this.native.RecordGesture(),
      'Input:RecordGesture .emmylua/Input.d.lua:157 #1',
      { kind: 'boolean' },
    )
  }
  public SaveGesturesToFile(dest: File): boolean {
    return checkSdkReturn(
      this.native.SaveGestures(dest.native),
      'Input:SaveGestures .emmylua/Input.d.lua:161 #1',
      { kind: 'boolean' },
    )
  }
  public SaveGestures(fileName: string): boolean {
    return checkSdkReturn(
      this.native.SaveGestures(fileName),
      'Input:SaveGestures .emmylua/Input.d.lua:165 #1',
      { kind: 'boolean' },
    )
  }
  public SaveGestureToFile(dest: File, gestureID: number): boolean {
    return checkSdkReturn(
      this.native.SaveGesture(dest.native, gestureID),
      'Input:SaveGesture .emmylua/Input.d.lua:170 #1',
      { kind: 'boolean' },
    )
  }
  public SaveGesture(fileName: string, gestureID: number): boolean {
    return checkSdkReturn(
      this.native.SaveGesture(fileName, gestureID),
      'Input:SaveGesture .emmylua/Input.d.lua:175 #1',
      { kind: 'boolean' },
    )
  }
  public LoadGesturesFromFile(source: File): number {
    return checkSdkReturn(
      this.native.LoadGestures(source.native),
      'Input:LoadGestures .emmylua/Input.d.lua:179 #1',
      { kind: 'integer' },
    )
  }
  public LoadGestures(fileName: string): number {
    return checkSdkReturn(
      this.native.LoadGestures(fileName),
      'Input:LoadGestures .emmylua/Input.d.lua:183 #1',
      { kind: 'integer' },
    )
  }
  public RemoveGesture(gestureID: number): boolean {
    return checkSdkReturn(
      this.native.RemoveGesture(gestureID),
      'Input:RemoveGesture .emmylua/Input.d.lua:187 #1',
      { kind: 'boolean' },
    )
  }
  public RemoveAllGestures(): void {
    const [result] = this.native.RemoveAllGestures()
    checkSdkReturn(result, 'Input:RemoveAllGestures .emmylua/Input.d.lua:190 #1', { kind: 'nil' })
  }
  public SetMousePosition(position: IntVector2): void {
    const [result] = this.native.SetMousePosition(position.native)
    checkSdkReturn(result, 'Input:SetMousePosition .emmylua/Input.d.lua:194 #1', { kind: 'nil' })
  }
  public CenterMousePosition(): void {
    const [result] = this.native.CenterMousePosition()
    checkSdkReturn(result, 'Input:CenterMousePosition .emmylua/Input.d.lua:197 #1', { kind: 'nil' })
  }
  public GetKeyFromName(name: string): number {
    return checkSdkReturn(
      this.native.GetKeyFromName(name),
      'Input:GetKeyFromName .emmylua/Input.d.lua:201 #1',
      { kind: 'integer' },
    )
  }
  public GetKeyFromScancode(scancode: number): number {
    return checkSdkReturn(
      this.native.GetKeyFromScancode(scancode),
      'Input:GetKeyFromScancode .emmylua/Input.d.lua:205 #1',
      { kind: 'integer' },
    )
  }
  public GetKeyName(key: number): string {
    return checkSdkReturn(
      this.native.GetKeyName(key),
      'Input:GetKeyName .emmylua/Input.d.lua:209 #1',
      { kind: 'string' },
    )
  }
  public GetScancodeFromKey(key: number): number {
    return checkSdkReturn(
      this.native.GetScancodeFromKey(key),
      'Input:GetScancodeFromKey .emmylua/Input.d.lua:213 #1',
      { kind: 'integer' },
    )
  }
  public GetScancodeFromName(name: string): number {
    return checkSdkReturn(
      this.native.GetScancodeFromName(name),
      'Input:GetScancodeFromName .emmylua/Input.d.lua:217 #1',
      { kind: 'integer' },
    )
  }
  public GetScancodeName(scancode: number): string {
    return checkSdkReturn(
      this.native.GetScancodeName(scancode),
      'Input:GetScancodeName .emmylua/Input.d.lua:221 #1',
      { kind: 'string' },
    )
  }
  public GetKeyDown(key: number): boolean {
    return checkSdkReturn(
      this.native.GetKeyDown(key),
      'Input:GetKeyDown .emmylua/Input.d.lua:225 #1',
      { kind: 'boolean' },
    )
  }
  public GetKeyPress(key: number): boolean {
    return checkSdkReturn(
      this.native.GetKeyPress(key),
      'Input:GetKeyPress .emmylua/Input.d.lua:229 #1',
      { kind: 'boolean' },
    )
  }
  public GetKeyRelease(key: number): boolean {
    return checkSdkReturn(
      this.native.GetKeyRelease(key),
      'Input:GetKeyRelease .emmylua/Input.d.lua:233 #1',
      { kind: 'boolean' },
    )
  }
  public GetScancodeDown(scancode: number): boolean {
    return checkSdkReturn(
      this.native.GetScancodeDown(scancode),
      'Input:GetScancodeDown .emmylua/Input.d.lua:237 #1',
      { kind: 'boolean' },
    )
  }
  public GetScancodePress(scancode: number): boolean {
    return checkSdkReturn(
      this.native.GetScancodePress(scancode),
      'Input:GetScancodePress .emmylua/Input.d.lua:241 #1',
      { kind: 'boolean' },
    )
  }
  public GetScancodeRelease(scancode: number): boolean {
    return checkSdkReturn(
      this.native.GetScancodeRelease(scancode),
      'Input:GetScancodeRelease .emmylua/Input.d.lua:245 #1',
      { kind: 'boolean' },
    )
  }
  public GetMouseButtonDown(button: number): boolean {
    return checkSdkReturn(
      this.native.GetMouseButtonDown(button),
      'Input:GetMouseButtonDown .emmylua/Input.d.lua:249 #1',
      { kind: 'boolean' },
    )
  }
  public GetMouseButtonPress(button: number): boolean {
    return checkSdkReturn(
      this.native.GetMouseButtonPress(button),
      'Input:GetMouseButtonPress .emmylua/Input.d.lua:253 #1',
      { kind: 'boolean' },
    )
  }
  public GetMouseButtonRelease(button: number): boolean {
    return checkSdkReturn(
      this.native.GetMouseButtonRelease(button),
      'Input:GetMouseButtonRelease .emmylua/Input.d.lua:257 #1',
      { kind: 'boolean' },
    )
  }
  public GetQualifierDown(qualifier: number): boolean {
    return checkSdkReturn(
      this.native.GetQualifierDown(qualifier),
      'Input:GetQualifierDown .emmylua/Input.d.lua:261 #1',
      { kind: 'boolean' },
    )
  }
  public GetQualifierPress(qualifier: number): boolean {
    return checkSdkReturn(
      this.native.GetQualifierPress(qualifier),
      'Input:GetQualifierPress .emmylua/Input.d.lua:265 #1',
      { kind: 'boolean' },
    )
  }
  public GetQualifierRelease(qualifier: number): boolean {
    return checkSdkReturn(
      this.native.GetQualifierRelease(qualifier),
      'Input:GetQualifierRelease .emmylua/Input.d.lua:269 #1',
      { kind: 'boolean' },
    )
  }
  public GetQualifiers(): number {
    return checkSdkReturn(
      this.native.GetQualifiers(),
      'Input:GetQualifiers .emmylua/Input.d.lua:272 #1',
      { kind: 'integer' },
    )
  }
  public GetMousePosition(): IntVector2 {
    return IntVector2Instance.wrap(
      checkSdkReturn(
        this.native.GetMousePosition(),
        'Input:GetMousePosition .emmylua/Input.d.lua:275 #1',
        { kind: 'IntVector2', classes: ['IntVector2'] },
      ),
    )
  }
  public GetMouseMove(): IntVector2 {
    return IntVector2Instance.wrap(
      checkSdkReturn(this.native.GetMouseMove(), 'Input:GetMouseMove .emmylua/Input.d.lua:278 #1', {
        kind: 'IntVector2',
        classes: ['IntVector2'],
      }),
    )
  }
  public GetMouseMoveX(): number {
    return checkSdkReturn(
      this.native.GetMouseMoveX(),
      'Input:GetMouseMoveX .emmylua/Input.d.lua:281 #1',
      { kind: 'integer' },
    )
  }
  public GetMouseMoveY(): number {
    return checkSdkReturn(
      this.native.GetMouseMoveY(),
      'Input:GetMouseMoveY .emmylua/Input.d.lua:284 #1',
      { kind: 'integer' },
    )
  }
  public GetMouseMoveWheel(): number {
    return checkSdkReturn(
      this.native.GetMouseMoveWheel(),
      'Input:GetMouseMoveWheel .emmylua/Input.d.lua:287 #1',
      { kind: 'integer' },
    )
  }
  public GetInputScale(): Vector2 {
    return Vector2Instance.wrap(
      checkSdkReturn(
        this.native.GetInputScale(),
        'Input:GetInputScale .emmylua/Input.d.lua:290 #1',
        { kind: 'Vector2', classes: ['Vector2'] },
      ),
    )
  }
  public GetNumTouches(): number {
    return checkSdkReturn(
      this.native.GetNumTouches(),
      'Input:GetNumTouches .emmylua/Input.d.lua:293 #1',
      { kind: 'integer' },
    )
  }
  public GetTouch(index: number): TouchState {
    return TouchStateInstance.wrap(
      checkSdkReturn(this.native.GetTouch(index), 'Input:GetTouch .emmylua/Input.d.lua:297 #1', {
        kind: 'TouchState',
        classes: ['TouchState'],
      }),
    )
  }
  public GetApiLevel(): number {
    return checkSdkReturn(
      this.native.GetApiLevel(),
      'Input:GetApiLevel .emmylua/Input.d.lua:300 #1',
      { kind: 'integer' },
    )
  }
  public GetNumJoysticks(): number {
    return checkSdkReturn(
      this.native.GetNumJoysticks(),
      'Input:GetNumJoysticks .emmylua/Input.d.lua:303 #1',
      { kind: 'integer' },
    )
  }
  public GetJoystick(id: number): JoystickState {
    return JoystickStateInstance.wrap(
      checkSdkReturn(this.native.GetJoystick(id), 'Input:GetJoystick .emmylua/Input.d.lua:307 #1', {
        kind: 'JoystickState',
        classes: ['JoystickState'],
      }),
    )
  }
  public GetJoystickByIndex(index: number): JoystickState {
    return JoystickStateInstance.wrap(
      checkSdkReturn(
        this.native.GetJoystickByIndex(index),
        'Input:GetJoystickByIndex .emmylua/Input.d.lua:311 #1',
        { kind: 'JoystickState', classes: ['JoystickState'] },
      ),
    )
  }
  public GetJoystickByName(name: string): JoystickState {
    return JoystickStateInstance.wrap(
      checkSdkReturn(
        this.native.GetJoystickByName(name),
        'Input:GetJoystickByName .emmylua/Input.d.lua:315 #1',
        { kind: 'JoystickState', classes: ['JoystickState'] },
      ),
    )
  }
  public GetToggleFullscreen(): boolean {
    return checkSdkReturn(
      this.native.GetToggleFullscreen(),
      'Input:GetToggleFullscreen .emmylua/Input.d.lua:318 #1',
      { kind: 'boolean' },
    )
  }
  public GetScreenKeyboardSupport(): boolean {
    return checkSdkReturn(
      this.native.GetScreenKeyboardSupport(),
      'Input:GetScreenKeyboardSupport .emmylua/Input.d.lua:321 #1',
      { kind: 'boolean' },
    )
  }
  public GetWebGamepadPickerSupport(): boolean {
    return checkSdkReturn(
      this.native.GetWebGamepadPickerSupport(),
      'Input:GetWebGamepadPickerSupport .emmylua/Input.d.lua:324 #1',
      { kind: 'boolean' },
    )
  }
  public IsScreenJoystickVisible(id: number): boolean {
    return checkSdkReturn(
      this.native.IsScreenJoystickVisible(id),
      'Input:IsScreenJoystickVisible .emmylua/Input.d.lua:328 #1',
      { kind: 'boolean' },
    )
  }
  public IsScreenKeyboardVisible(): boolean {
    return checkSdkReturn(
      this.native.IsScreenKeyboardVisible(),
      'Input:IsScreenKeyboardVisible .emmylua/Input.d.lua:331 #1',
      { kind: 'boolean' },
    )
  }
  public GetTouchEmulation(): boolean {
    return checkSdkReturn(
      this.native.GetTouchEmulation(),
      'Input:GetTouchEmulation .emmylua/Input.d.lua:334 #1',
      { kind: 'boolean' },
    )
  }
  public IsMouseVisible(): boolean {
    return checkSdkReturn(
      this.native.IsMouseVisible(),
      'Input:IsMouseVisible .emmylua/Input.d.lua:337 #1',
      { kind: 'boolean' },
    )
  }
  public IsMouseGrabbed(): boolean {
    return checkSdkReturn(
      this.native.IsMouseGrabbed(),
      'Input:IsMouseGrabbed .emmylua/Input.d.lua:340 #1',
      { kind: 'boolean' },
    )
  }
  public GetMouseMode(): number {
    return checkSdkReturn(
      this.native.GetMouseMode(),
      'Input:GetMouseMode .emmylua/Input.d.lua:343 #1',
      { kind: 'integer' },
    )
  }
  public HasFocus(): boolean {
    return checkSdkReturn(this.native.HasFocus(), 'Input:HasFocus .emmylua/Input.d.lua:346 #1', {
      kind: 'boolean',
    })
  }
  public IsMinimized(): boolean {
    return checkSdkReturn(
      this.native.IsMinimized(),
      'Input:IsMinimized .emmylua/Input.d.lua:349 #1',
      { kind: 'boolean' },
    )
  }
  public AddScreenJoystick(...args: []): number
  public AddScreenJoystick(...args: [layoutFile: XMLFile]): number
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
export type Input = InputInstance
export const input: Input = InputInstance.wrap(Raw.input)

/**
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
  public get touchID(): number {
    return this.native.touchID
  }
  public get position(): IntVector2 {
    return IntVector2Instance.wrap(this.native.position)
  }
  public get lastPosition(): IntVector2 {
    return IntVector2Instance.wrap(this.native.lastPosition)
  }
  public get delta(): IntVector2 {
    return IntVector2Instance.wrap(this.native.delta)
  }
  public get pressure(): number {
    return this.native.pressure
  }
  public get touchedElement(): UIElement {
    return UIElementInstance.wrap(this.native.touchedElement)
  }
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
export type TouchState = TouchStateInstance

/**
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
  public get name(): string {
    return this.native.name
  }
  public get joystickID(): number {
    return this.native.joystickID
  }
  public get controller(): boolean {
    return this.native.controller
  }
  public get numButtons(): number {
    return this.native.numButtons
  }
  public get numAxes(): number {
    return this.native.numAxes
  }
  public get numHats(): number {
    return this.native.numHats
  }
  public IsController(): boolean {
    return checkSdkReturn(
      this.native.IsController(),
      'JoystickState:IsController .emmylua/Input.d.lua:39 #1',
      { kind: 'boolean' },
    )
  }
  public GetNumButtons(): number {
    return checkSdkReturn(
      this.native.GetNumButtons(),
      'JoystickState:GetNumButtons .emmylua/Input.d.lua:42 #1',
      { kind: 'integer' },
    )
  }
  public GetNumAxes(): number {
    return checkSdkReturn(
      this.native.GetNumAxes(),
      'JoystickState:GetNumAxes .emmylua/Input.d.lua:45 #1',
      { kind: 'integer' },
    )
  }
  public GetNumHats(): number {
    return checkSdkReturn(
      this.native.GetNumHats(),
      'JoystickState:GetNumHats .emmylua/Input.d.lua:48 #1',
      { kind: 'integer' },
    )
  }
  public GetButtonDown(index: number): boolean {
    return checkSdkReturn(
      this.native.GetButtonDown(index),
      'JoystickState:GetButtonDown .emmylua/Input.d.lua:52 #1',
      { kind: 'boolean' },
    )
  }
  public GetButtonPress(index: number): boolean {
    return checkSdkReturn(
      this.native.GetButtonPress(index),
      'JoystickState:GetButtonPress .emmylua/Input.d.lua:56 #1',
      { kind: 'boolean' },
    )
  }
  public GetAxisPosition(index: number): number {
    return checkSdkReturn(
      this.native.GetAxisPosition(index),
      'JoystickState:GetAxisPosition .emmylua/Input.d.lua:60 #1',
      { kind: 'number' },
    )
  }
  public GetHatPosition(index: number): number {
    return checkSdkReturn(
      this.native.GetHatPosition(index),
      'JoystickState:GetHatPosition .emmylua/Input.d.lua:64 #1',
      { kind: 'integer' },
    )
  }
}
export type JoystickState = JoystickStateInstance

/**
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
  public get initialized(): boolean {
    return this.native.initialized
  }
  public get windowTitle(): string {
    return this.native.windowTitle
  }
  public set windowTitle(value: string) {
    this.native.windowTitle = value
  }
  public get apiName(): string {
    return this.native.apiName
  }
  public get windowPosition(): IntVector2 {
    return IntVector2Instance.wrap(this.native.windowPosition)
  }
  public set windowPosition(value: IntVector2) {
    this.native.windowPosition = value.native
  }
  public get width(): number {
    return this.native.width
  }
  public get height(): number {
    return this.native.height
  }
  public get multiSample(): number {
    return this.native.multiSample
  }
  public get size(): IntVector2 {
    return IntVector2Instance.wrap(this.native.size)
  }
  public get fullscreen(): boolean {
    return this.native.fullscreen
  }
  public get resizable(): boolean {
    return this.native.resizable
  }
  public get borderless(): boolean {
    return this.native.borderless
  }
  public get vSync(): boolean {
    return this.native.vSync
  }
  public set vSync(value: boolean) {
    this.native.vSync = value
  }
  public get refreshRate(): number {
    return this.native.refreshRate
  }
  public get monitor(): number {
    return this.native.monitor
  }
  public get tripleBuffer(): boolean {
    return this.native.tripleBuffer
  }
  public get sRGB(): boolean {
    return this.native.sRGB
  }
  public set sRGB(value: boolean) {
    this.native.sRGB = value
  }
  public get dither(): boolean {
    return this.native.dither
  }
  public set dither(value: boolean) {
    this.native.dither = value
  }
  public get flushGPU(): boolean {
    return this.native.flushGPU
  }
  public set flushGPU(value: boolean) {
    this.native.flushGPU = value
  }
  public get orientations(): string {
    return this.native.orientations
  }
  public set orientations(value: string) {
    this.native.orientations = value
  }
  public get deviceLost(): boolean {
    return this.native.deviceLost
  }
  public get numPrimitives(): number {
    return this.native.numPrimitives
  }
  public get numBatches(): number {
    return this.native.numBatches
  }
  public get dummyColorFormat(): number {
    return this.native.dummyColorFormat
  }
  public get shadowMapFormat(): number {
    return this.native.shadowMapFormat
  }
  public get hiresShadowMapFormat(): number {
    return this.native.hiresShadowMapFormat
  }
  public get instancingSupport(): boolean {
    return this.native.instancingSupport
  }
  public get deferredSupport(): boolean {
    return this.native.deferredSupport
  }
  public get hardwareShadowSupport(): boolean {
    return this.native.hardwareShadowSupport
  }
  public get readableDepthSupport(): boolean {
    return this.native.readableDepthSupport
  }
  public get sRGBSupport(): boolean {
    return this.native.sRGBSupport
  }
  public get sRGBWriteSupport(): boolean {
    return this.native.sRGBWriteSupport
  }
  public get monitorCount(): number {
    return this.native.monitorCount
  }
  public get shaderCacheDir(): string {
    return this.native.shaderCacheDir
  }
  public set shaderCacheDir(value: string) {
    this.native.shaderCacheDir = value
  }
  public get transparent(): boolean {
    return this.native.transparent
  }
  public set transparent(value: boolean) {
    this.native.transparent = value
  }
  public get clickThrough(): boolean {
    return this.native.clickThrough
  }
  public set clickThrough(value: boolean) {
    this.native.clickThrough = value
  }
  public get topmost(): boolean {
    return this.native.topmost
  }
  public set topmost(value: boolean) {
    this.native.topmost = value
  }
  public get compositionBacked(): boolean {
    return this.native.compositionBacked
  }
  public GetComputeShaderSupport(): boolean {
    return checkSdkReturn(
      this.native.GetComputeShaderSupport(),
      'Graphics:GetComputeShaderSupport .emmylua/Graphics.d.lua:46 #1',
      { kind: 'boolean' },
    )
  }
  public SetWindowTitle(windowTitle: string): void {
    const [result] = this.native.SetWindowTitle(windowTitle)
    checkSdkReturn(result, 'Graphics:SetWindowTitle .emmylua/Graphics.d.lua:50 #1', { kind: 'nil' })
  }
  public SetWindowIcon(windowIcon: Image): void {
    const [result] = this.native.SetWindowIcon(windowIcon.native)
    checkSdkReturn(result, 'Graphics:SetWindowIcon .emmylua/Graphics.d.lua:54 #1', { kind: 'nil' })
  }
  public SetWindowPosition(position: IntVector2): void {
    const [result] = this.native.SetWindowPosition(position.native)
    checkSdkReturn(result, 'Graphics:SetWindowPosition .emmylua/Graphics.d.lua:58 #1', {
      kind: 'nil',
    })
  }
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
  public SetTransparent(enable: boolean): void {
    const [result] = this.native.SetTransparent(enable)
    checkSdkReturn(result, 'Graphics:SetTransparent .emmylua/Graphics.d.lua:86 #1', { kind: 'nil' })
  }
  public SetClickThrough(enable: boolean): void {
    const [result] = this.native.SetClickThrough(enable)
    checkSdkReturn(result, 'Graphics:SetClickThrough .emmylua/Graphics.d.lua:90 #1', {
      kind: 'nil',
    })
  }
  public SetTopmost(enable: boolean): void {
    const [result] = this.native.SetTopmost(enable)
    checkSdkReturn(result, 'Graphics:SetTopmost .emmylua/Graphics.d.lua:94 #1', { kind: 'nil' })
  }
  public SetSRGB(enable: boolean): void {
    const [result] = this.native.SetSRGB(enable)
    checkSdkReturn(result, 'Graphics:SetSRGB .emmylua/Graphics.d.lua:98 #1', {
      kind: 'nil',
    })
  }
  public SetDither(enable: boolean): void {
    const [result] = this.native.SetDither(enable)
    checkSdkReturn(result, 'Graphics:SetDither .emmylua/Graphics.d.lua:102 #1', { kind: 'nil' })
  }
  public SetFlushGPU(enable: boolean): void {
    const [result] = this.native.SetFlushGPU(enable)
    checkSdkReturn(result, 'Graphics:SetFlushGPU .emmylua/Graphics.d.lua:106 #1', { kind: 'nil' })
  }
  public SetOrientations(orientations: string): void {
    const [result] = this.native.SetOrientations(orientations)
    checkSdkReturn(result, 'Graphics:SetOrientations .emmylua/Graphics.d.lua:112 #1', {
      kind: 'nil',
    })
  }
  public ToggleFullscreen(): boolean {
    return checkSdkReturn(
      this.native.ToggleFullscreen(),
      'Graphics:ToggleFullscreen .emmylua/Graphics.d.lua:115 #1',
      { kind: 'boolean' },
    )
  }
  public Maximize(): void {
    const [result] = this.native.Maximize()
    checkSdkReturn(result, 'Graphics:Maximize .emmylua/Graphics.d.lua:118 #1', {
      kind: 'nil',
    })
  }
  public Minimize(): void {
    const [result] = this.native.Minimize()
    checkSdkReturn(result, 'Graphics:Minimize .emmylua/Graphics.d.lua:121 #1', {
      kind: 'nil',
    })
  }
  public Raise(): void {
    const [result] = this.native.Raise()
    checkSdkReturn(result, 'Graphics:Raise .emmylua/Graphics.d.lua:124 #1', {
      kind: 'nil',
    })
  }
  public Close(): void {
    const [result] = this.native.Close()
    checkSdkReturn(result, 'Graphics:Close .emmylua/Graphics.d.lua:130 #1', {
      kind: 'nil',
    })
  }
  public TakeScreenShot(destImage: Image): boolean {
    return checkSdkReturn(
      this.native.TakeScreenShot(destImage.native),
      'Graphics:TakeScreenShot .emmylua/Graphics.d.lua:134 #1',
      { kind: 'boolean' },
    )
  }
  public BeginDumpShaders(fileName: string): void {
    const [result] = this.native.BeginDumpShaders(fileName)
    checkSdkReturn(result, 'Graphics:BeginDumpShaders .emmylua/Graphics.d.lua:138 #1', {
      kind: 'nil',
    })
  }
  public EndDumpShaders(): void {
    const [result] = this.native.EndDumpShaders()
    checkSdkReturn(result, 'Graphics:EndDumpShaders .emmylua/Graphics.d.lua:141 #1', {
      kind: 'nil',
    })
  }
  public PrecacheShaders(fileName: string): void {
    const [result] = this.native.PrecacheShaders(fileName)
    checkSdkReturn(result, 'Graphics:PrecacheShaders .emmylua/Graphics.d.lua:149 #1', {
      kind: 'nil',
    })
  }
  public SetShaderCacheDir(path: string): void {
    const [result] = this.native.SetShaderCacheDir(path)
    checkSdkReturn(result, 'Graphics:SetShaderCacheDir .emmylua/Graphics.d.lua:153 #1', {
      kind: 'nil',
    })
  }
  public ClearShaderCache(): boolean {
    return checkSdkReturn(
      this.native.ClearShaderCache(),
      'Graphics:ClearShaderCache .emmylua/Graphics.d.lua:156 #1',
      { kind: 'boolean' },
    )
  }
  public IsInitialized(): boolean {
    return checkSdkReturn(
      this.native.IsInitialized(),
      'Graphics:IsInitialized .emmylua/Graphics.d.lua:159 #1',
      { kind: 'boolean' },
    )
  }
  public GetWindowTitle(): string {
    return checkSdkReturn(
      this.native.GetWindowTitle(),
      'Graphics:GetWindowTitle .emmylua/Graphics.d.lua:165 #1',
      { kind: 'string' },
    )
  }
  public GetApiName(): string {
    return checkSdkReturn(
      this.native.GetApiName(),
      'Graphics:GetApiName .emmylua/Graphics.d.lua:168 #1',
      { kind: 'string' },
    )
  }
  public GetWindowPosition(): IntVector2 {
    return IntVector2Instance.wrap(
      checkSdkReturn(
        this.native.GetWindowPosition(),
        'Graphics:GetWindowPosition .emmylua/Graphics.d.lua:171 #1',
        { kind: 'IntVector2', classes: ['IntVector2'] },
      ),
    )
  }
  public GetWidth(): number {
    return checkSdkReturn(
      this.native.GetWidth(),
      'Graphics:GetWidth .emmylua/Graphics.d.lua:174 #1',
      { kind: 'integer' },
    )
  }
  public GetHeight(): number {
    return checkSdkReturn(
      this.native.GetHeight(),
      'Graphics:GetHeight .emmylua/Graphics.d.lua:177 #1',
      { kind: 'integer' },
    )
  }
  public GetDPR(): number {
    return checkSdkReturn(this.native.GetDPR(), 'Graphics:GetDPR .emmylua/Graphics.d.lua:180 #1', {
      kind: 'number',
    })
  }
  public GetMultiSample(): number {
    return checkSdkReturn(
      this.native.GetMultiSample(),
      'Graphics:GetMultiSample .emmylua/Graphics.d.lua:183 #1',
      { kind: 'integer' },
    )
  }
  public GetSize(): IntVector2 {
    return IntVector2Instance.wrap(
      checkSdkReturn(this.native.GetSize(), 'Graphics:GetSize .emmylua/Graphics.d.lua:186 #1', {
        kind: 'IntVector2',
        classes: ['IntVector2'],
      }),
    )
  }
  public GetFullscreen(): boolean {
    return checkSdkReturn(
      this.native.GetFullscreen(),
      'Graphics:GetFullscreen .emmylua/Graphics.d.lua:189 #1',
      { kind: 'boolean' },
    )
  }
  public GetResizable(): boolean {
    return checkSdkReturn(
      this.native.GetResizable(),
      'Graphics:GetResizable .emmylua/Graphics.d.lua:192 #1',
      { kind: 'boolean' },
    )
  }
  public GetBorderless(): boolean {
    return checkSdkReturn(
      this.native.GetBorderless(),
      'Graphics:GetBorderless .emmylua/Graphics.d.lua:195 #1',
      { kind: 'boolean' },
    )
  }
  public IsTransparent(): boolean {
    return checkSdkReturn(
      this.native.IsTransparent(),
      'Graphics:IsTransparent .emmylua/Graphics.d.lua:198 #1',
      { kind: 'boolean' },
    )
  }
  public IsClickThrough(): boolean {
    return checkSdkReturn(
      this.native.IsClickThrough(),
      'Graphics:IsClickThrough .emmylua/Graphics.d.lua:201 #1',
      { kind: 'boolean' },
    )
  }
  public IsTopmost(): boolean {
    return checkSdkReturn(
      this.native.IsTopmost(),
      'Graphics:IsTopmost .emmylua/Graphics.d.lua:204 #1',
      { kind: 'boolean' },
    )
  }
  public IsCompositionBacked(): boolean {
    return checkSdkReturn(
      this.native.IsCompositionBacked(),
      'Graphics:IsCompositionBacked .emmylua/Graphics.d.lua:207 #1',
      { kind: 'boolean' },
    )
  }
  public SetVSync(enable: boolean): void {
    const [result] = this.native.SetVSync(enable)
    checkSdkReturn(result, 'Graphics:SetVSync .emmylua/Graphics.d.lua:211 #1', { kind: 'nil' })
  }
  public GetVSync(): boolean {
    return checkSdkReturn(
      this.native.GetVSync(),
      'Graphics:GetVSync .emmylua/Graphics.d.lua:214 #1',
      { kind: 'boolean' },
    )
  }
  public GetMonitor(): number {
    return checkSdkReturn(
      this.native.GetMonitor(),
      'Graphics:GetMonitor .emmylua/Graphics.d.lua:217 #1',
      { kind: 'integer' },
    )
  }
  public GetRefreshRate(): number {
    return checkSdkReturn(
      this.native.GetRefreshRate(),
      'Graphics:GetRefreshRate .emmylua/Graphics.d.lua:220 #1',
      { kind: 'integer' },
    )
  }
  public GetTripleBuffer(): boolean {
    return checkSdkReturn(
      this.native.GetTripleBuffer(),
      'Graphics:GetTripleBuffer .emmylua/Graphics.d.lua:223 #1',
      { kind: 'boolean' },
    )
  }
  public GetSRGB(): boolean {
    return checkSdkReturn(
      this.native.GetSRGB(),
      'Graphics:GetSRGB .emmylua/Graphics.d.lua:226 #1',
      { kind: 'boolean' },
    )
  }
  public GetDither(): boolean {
    return checkSdkReturn(
      this.native.GetDither(),
      'Graphics:GetDither .emmylua/Graphics.d.lua:229 #1',
      { kind: 'boolean' },
    )
  }
  public GetFlushGPU(): boolean {
    return checkSdkReturn(
      this.native.GetFlushGPU(),
      'Graphics:GetFlushGPU .emmylua/Graphics.d.lua:232 #1',
      { kind: 'boolean' },
    )
  }
  public GetOrientations(): string {
    return checkSdkReturn(
      this.native.GetOrientations(),
      'Graphics:GetOrientations .emmylua/Graphics.d.lua:235 #1',
      { kind: 'string' },
    )
  }
  public IsDeviceLost(): boolean {
    return checkSdkReturn(
      this.native.IsDeviceLost(),
      'Graphics:IsDeviceLost .emmylua/Graphics.d.lua:238 #1',
      { kind: 'boolean' },
    )
  }
  public GetNumPrimitives(): number {
    return checkSdkReturn(
      this.native.GetNumPrimitives(),
      'Graphics:GetNumPrimitives .emmylua/Graphics.d.lua:241 #1',
      { kind: 'integer' },
    )
  }
  public GetNumBatches(): number {
    return checkSdkReturn(
      this.native.GetNumBatches(),
      'Graphics:GetNumBatches .emmylua/Graphics.d.lua:244 #1',
      { kind: 'integer' },
    )
  }
  public GetDummyColorFormat(): number {
    return checkSdkReturn(
      this.native.GetDummyColorFormat(),
      'Graphics:GetDummyColorFormat .emmylua/Graphics.d.lua:247 #1',
      { kind: 'integer' },
    )
  }
  public GetShadowMapFormat(): number {
    return checkSdkReturn(
      this.native.GetShadowMapFormat(),
      'Graphics:GetShadowMapFormat .emmylua/Graphics.d.lua:250 #1',
      { kind: 'integer' },
    )
  }
  public GetHiresShadowMapFormat(): number {
    return checkSdkReturn(
      this.native.GetHiresShadowMapFormat(),
      'Graphics:GetHiresShadowMapFormat .emmylua/Graphics.d.lua:253 #1',
      { kind: 'integer' },
    )
  }
  public GetInstancingSupport(): boolean {
    return checkSdkReturn(
      this.native.GetInstancingSupport(),
      'Graphics:GetInstancingSupport .emmylua/Graphics.d.lua:256 #1',
      { kind: 'boolean' },
    )
  }
  public GetDeferredSupport(): boolean {
    return checkSdkReturn(
      this.native.GetDeferredSupport(),
      'Graphics:GetDeferredSupport .emmylua/Graphics.d.lua:259 #1',
      { kind: 'boolean' },
    )
  }
  public GetHardwareShadowSupport(): boolean {
    return checkSdkReturn(
      this.native.GetHardwareShadowSupport(),
      'Graphics:GetHardwareShadowSupport .emmylua/Graphics.d.lua:262 #1',
      { kind: 'boolean' },
    )
  }
  public GetReadableDepthSupport(): boolean {
    return checkSdkReturn(
      this.native.GetReadableDepthSupport(),
      'Graphics:GetReadableDepthSupport .emmylua/Graphics.d.lua:265 #1',
      { kind: 'boolean' },
    )
  }
  public GetSRGBSupport(): boolean {
    return checkSdkReturn(
      this.native.GetSRGBSupport(),
      'Graphics:GetSRGBSupport .emmylua/Graphics.d.lua:268 #1',
      { kind: 'boolean' },
    )
  }
  public GetSRGBWriteSupport(): boolean {
    return checkSdkReturn(
      this.native.GetSRGBWriteSupport(),
      'Graphics:GetSRGBWriteSupport .emmylua/Graphics.d.lua:271 #1',
      { kind: 'boolean' },
    )
  }
  public SetProfilerEnabled(profilerEnabled: boolean): void {
    const [result] = this.native.SetProfilerEnabled(profilerEnabled)
    checkSdkReturn(result, 'Graphics:SetProfilerEnabled .emmylua/Graphics.d.lua:277 #1', {
      kind: 'nil',
    })
  }
  public GetGpuTimingStatsString(): string {
    return checkSdkReturn(
      this.native.GetGpuTimingStatsString(),
      'Graphics:GetGpuTimingStatsString .emmylua/Graphics.d.lua:281 #1',
      { kind: 'string' },
    )
  }
  public GetMainThreadFrameTime(): number {
    return checkSdkReturn(
      this.native.GetMainThreadFrameTime(),
      'Graphics:GetMainThreadFrameTime .emmylua/Graphics.d.lua:287 #1',
      { kind: 'number' },
    )
  }
  public GetDesktopResolution(monitor: number): IntVector2 {
    return IntVector2Instance.wrap(
      checkSdkReturn(
        this.native.GetDesktopResolution(monitor),
        'Graphics:GetDesktopResolution .emmylua/Graphics.d.lua:291 #1',
        { kind: 'IntVector2', classes: ['IntVector2'] },
      ),
    )
  }
  public GetMonitorCount(): number {
    return checkSdkReturn(
      this.native.GetMonitorCount(),
      'Graphics:GetMonitorCount .emmylua/Graphics.d.lua:294 #1',
      { kind: 'integer' },
    )
  }
  public GetShaderCacheDir(): string {
    return checkSdkReturn(
      this.native.GetShaderCacheDir(),
      'Graphics:GetShaderCacheDir .emmylua/Graphics.d.lua:297 #1',
      { kind: 'string' },
    )
  }
  public GetCurrentMonitor(): number {
    return checkSdkReturn(
      this.native.GetCurrentMonitor(),
      'Graphics:GetCurrentMonitor .emmylua/Graphics.d.lua:300 #1',
      { kind: 'integer' },
    )
  }
  public GetMaximized(): boolean {
    return checkSdkReturn(
      this.native.GetMaximized(),
      'Graphics:GetMaximized .emmylua/Graphics.d.lua:303 #1',
      { kind: 'boolean' },
    )
  }
  public GetDisplayDPI(...options: [monitor?: number]): Vector3 {
    return Vector3Instance.wrap(
      checkSdkReturn(
        this.native.GetDisplayDPI(...options),
        'Graphics:GetDisplayDPI .emmylua/Graphics.d.lua:307 #1',
        { kind: 'Vector3', classes: ['Vector3'] },
      ),
    )
  }
  public GetAlphaFormat(): number {
    return checkSdkReturn(
      this.native.GetAlphaFormat(),
      'Graphics:GetAlphaFormat .emmylua/Graphics.d.lua:310 #1',
      { kind: 'integer' },
    )
  }
  public GetLuminanceFormat(): number {
    return checkSdkReturn(
      this.native.GetLuminanceFormat(),
      'Graphics:GetLuminanceFormat .emmylua/Graphics.d.lua:313 #1',
      { kind: 'integer' },
    )
  }
  public GetLuminanceAlphaFormat(): number {
    return checkSdkReturn(
      this.native.GetLuminanceAlphaFormat(),
      'Graphics:GetLuminanceAlphaFormat .emmylua/Graphics.d.lua:316 #1',
      { kind: 'integer' },
    )
  }
  public GetRGBFormat(): number {
    return checkSdkReturn(
      this.native.GetRGBFormat(),
      'Graphics:GetRGBFormat .emmylua/Graphics.d.lua:319 #1',
      { kind: 'integer' },
    )
  }
  public GetRGBAFormat(): number {
    return checkSdkReturn(
      this.native.GetRGBAFormat(),
      'Graphics:GetRGBAFormat .emmylua/Graphics.d.lua:322 #1',
      { kind: 'integer' },
    )
  }
  public GetRGBA16Format(): number {
    return checkSdkReturn(
      this.native.GetRGBA16Format(),
      'Graphics:GetRGBA16Format .emmylua/Graphics.d.lua:325 #1',
      { kind: 'integer' },
    )
  }
  public GetRGBAFloat16Format(): number {
    return checkSdkReturn(
      this.native.GetRGBAFloat16Format(),
      'Graphics:GetRGBAFloat16Format .emmylua/Graphics.d.lua:328 #1',
      { kind: 'integer' },
    )
  }
  public GetRGBAFloat32Format(): number {
    return checkSdkReturn(
      this.native.GetRGBAFloat32Format(),
      'Graphics:GetRGBAFloat32Format .emmylua/Graphics.d.lua:331 #1',
      { kind: 'integer' },
    )
  }
  public GetRG16Format(): number {
    return checkSdkReturn(
      this.native.GetRG16Format(),
      'Graphics:GetRG16Format .emmylua/Graphics.d.lua:334 #1',
      { kind: 'integer' },
    )
  }
  public GetRGFloat16Format(): number {
    return checkSdkReturn(
      this.native.GetRGFloat16Format(),
      'Graphics:GetRGFloat16Format .emmylua/Graphics.d.lua:337 #1',
      { kind: 'integer' },
    )
  }
  public GetRGFloat32Format(): number {
    return checkSdkReturn(
      this.native.GetRGFloat32Format(),
      'Graphics:GetRGFloat32Format .emmylua/Graphics.d.lua:340 #1',
      { kind: 'integer' },
    )
  }
  public GetFloat16Format(): number {
    return checkSdkReturn(
      this.native.GetFloat16Format(),
      'Graphics:GetFloat16Format .emmylua/Graphics.d.lua:343 #1',
      { kind: 'integer' },
    )
  }
  public GetFloat32Format(): number {
    return checkSdkReturn(
      this.native.GetFloat32Format(),
      'Graphics:GetFloat32Format .emmylua/Graphics.d.lua:346 #1',
      { kind: 'integer' },
    )
  }
  public GetLinearDepthFormat(): number {
    return checkSdkReturn(
      this.native.GetLinearDepthFormat(),
      'Graphics:GetLinearDepthFormat .emmylua/Graphics.d.lua:349 #1',
      { kind: 'integer' },
    )
  }
  public GetDepthStencilFormat(): number {
    return checkSdkReturn(
      this.native.GetDepthStencilFormat(),
      'Graphics:GetDepthStencilFormat .emmylua/Graphics.d.lua:352 #1',
      { kind: 'integer' },
    )
  }
  public GetReadableDepthFormat(): number {
    return checkSdkReturn(
      this.native.GetReadableDepthFormat(),
      'Graphics:GetReadableDepthFormat .emmylua/Graphics.d.lua:355 #1',
      { kind: 'integer' },
    )
  }
  public GetFormat(formatName: string): number {
    return checkSdkReturn(
      this.native.GetFormat(formatName),
      'Graphics:GetFormat .emmylua/Graphics.d.lua:359 #1',
      { kind: 'integer' },
    )
  }
  public GetMaxBones(): number {
    return checkSdkReturn(
      this.native.GetMaxBones(),
      'Graphics:GetMaxBones .emmylua/Graphics.d.lua:362 #1',
      { kind: 'integer' },
    )
  }
  public SetWindowPositionXY(x: number, y: number): void {
    const [result] = this.native.SetWindowPosition(x, y)
    checkSdkReturn(result, 'Graphics:SetWindowPosition .emmylua/Graphics.d.lua:63 #1', {
      kind: 'nil',
    })
  }

  public SetModeByWidth(width: number, height: number): boolean {
    return checkSdkReturn(
      this.native.SetMode(width, height),
      'Graphics:SetMode .emmylua/Graphics.d.lua:82 #1',
      { kind: 'boolean' },
    )
  }

  public PrecacheShadersByDeserializer(source: Deserializer): void {
    const [result] = this.native.PrecacheShaders(source.native)
    checkSdkReturn(result, 'Graphics:PrecacheShaders .emmylua/Graphics.d.lua:145 #1', {
      kind: 'nil',
    })
  }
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
export type Graphics = GraphicsInstance
export const graphics: Graphics = GraphicsInstance.wrap(Raw.graphics)

/**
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
  public get minFps(): number {
    return this.native.minFps
  }
  public set minFps(value: number) {
    this.native.minFps = value
  }
  public get maxFps(): number {
    return this.native.maxFps
  }
  public set maxFps(value: number) {
    this.native.maxFps = value
  }
  public get maxInactiveFps(): number {
    return this.native.maxInactiveFps
  }
  public set maxInactiveFps(value: number) {
    this.native.maxInactiveFps = value
  }
  public get timeStepSmoothing(): number {
    return this.native.timeStepSmoothing
  }
  public set timeStepSmoothing(value: number) {
    this.native.timeStepSmoothing = value
  }
  public get pauseMinimized(): boolean {
    return this.native.pauseMinimized
  }
  public set pauseMinimized(value: boolean) {
    this.native.pauseMinimized = value
  }
  public get autoExit(): boolean {
    return this.native.autoExit
  }
  public set autoExit(value: boolean) {
    this.native.autoExit = value
  }
  public get initialized(): boolean {
    return this.native.initialized
  }
  public get exiting(): boolean {
    return this.native.exiting
  }
  public get headless(): boolean {
    return this.native.headless
  }
  public RunFrame(): void {
    const [result] = this.native.RunFrame()
    checkSdkReturn(result, 'Engine:RunFrame .emmylua/Engine.d.lua:17 #1', {
      kind: 'nil',
    })
  }
  public CreateConsole(): Console {
    return ConsoleInstance.wrap(
      checkSdkReturn(
        this.native.CreateConsole(),
        'Engine:CreateConsole .emmylua/Engine.d.lua:20 #1',
        { kind: 'Console', classes: ['Console'] },
      ),
    )
  }
  public SetMinFps(fps: number): void {
    const [result] = this.native.SetMinFps(fps)
    checkSdkReturn(result, 'Engine:SetMinFps .emmylua/Engine.d.lua:27 #1', {
      kind: 'nil',
    })
  }
  public SetMaxFps(fps: number): void {
    const [result] = this.native.SetMaxFps(fps)
    checkSdkReturn(result, 'Engine:SetMaxFps .emmylua/Engine.d.lua:31 #1', {
      kind: 'nil',
    })
  }
  public SetMaxInactiveFps(fps: number): void {
    const [result] = this.native.SetMaxInactiveFps(fps)
    checkSdkReturn(result, 'Engine:SetMaxInactiveFps .emmylua/Engine.d.lua:35 #1', { kind: 'nil' })
  }
  public SetTimeStepSmoothing(frames: number): void {
    const [result] = this.native.SetTimeStepSmoothing(frames)
    checkSdkReturn(result, 'Engine:SetTimeStepSmoothing .emmylua/Engine.d.lua:39 #1', {
      kind: 'nil',
    })
  }
  public SetPauseMinimized(enable: boolean): void {
    const [result] = this.native.SetPauseMinimized(enable)
    checkSdkReturn(result, 'Engine:SetPauseMinimized .emmylua/Engine.d.lua:43 #1', { kind: 'nil' })
  }
  public SetAutoExit(enable: boolean): void {
    const [result] = this.native.SetAutoExit(enable)
    checkSdkReturn(result, 'Engine:SetAutoExit .emmylua/Engine.d.lua:47 #1', { kind: 'nil' })
  }
  public Exit(): void {
    const [result] = this.native.Exit()
    checkSdkReturn(result, 'Engine:Exit .emmylua/Engine.d.lua:50 #1', { kind: 'nil' })
  }
  public DumpProfiler(): void {
    const [result] = this.native.DumpProfiler()
    checkSdkReturn(result, 'Engine:DumpProfiler .emmylua/Engine.d.lua:53 #1', {
      kind: 'nil',
    })
  }
  public DumpResources(...options: [dumpFileName?: boolean]): void {
    const [result] = this.native.DumpResources(...options)
    checkSdkReturn(result, 'Engine:DumpResources .emmylua/Engine.d.lua:57 #1', { kind: 'nil' })
  }
  public DumpMemory(): void {
    const [result] = this.native.DumpMemory()
    checkSdkReturn(result, 'Engine:DumpMemory .emmylua/Engine.d.lua:60 #1', {
      kind: 'nil',
    })
  }
  public BeginLongTask(): void {
    const [result] = this.native.BeginLongTask()
    checkSdkReturn(result, 'Engine:BeginLongTask .emmylua/Engine.d.lua:63 #1', { kind: 'nil' })
  }
  public EndLongTask(): void {
    const [result] = this.native.EndLongTask()
    checkSdkReturn(result, 'Engine:EndLongTask .emmylua/Engine.d.lua:66 #1', {
      kind: 'nil',
    })
  }
  public GetMinFps(): number {
    return checkSdkReturn(this.native.GetMinFps(), 'Engine:GetMinFps .emmylua/Engine.d.lua:69 #1', {
      kind: 'integer',
    })
  }
  public GetMaxFps(): number {
    return checkSdkReturn(this.native.GetMaxFps(), 'Engine:GetMaxFps .emmylua/Engine.d.lua:72 #1', {
      kind: 'integer',
    })
  }
  public GetMaxInactiveFps(): number {
    return checkSdkReturn(
      this.native.GetMaxInactiveFps(),
      'Engine:GetMaxInactiveFps .emmylua/Engine.d.lua:75 #1',
      { kind: 'integer' },
    )
  }
  public GetTimeStepSmoothing(): number {
    return checkSdkReturn(
      this.native.GetTimeStepSmoothing(),
      'Engine:GetTimeStepSmoothing .emmylua/Engine.d.lua:78 #1',
      { kind: 'integer' },
    )
  }
  public GetPauseMinimized(): boolean {
    return checkSdkReturn(
      this.native.GetPauseMinimized(),
      'Engine:GetPauseMinimized .emmylua/Engine.d.lua:81 #1',
      { kind: 'boolean' },
    )
  }
  public GetAutoExit(): boolean {
    return checkSdkReturn(
      this.native.GetAutoExit(),
      'Engine:GetAutoExit .emmylua/Engine.d.lua:84 #1',
      { kind: 'boolean' },
    )
  }
  public IsInitialized(): boolean {
    return checkSdkReturn(
      this.native.IsInitialized(),
      'Engine:IsInitialized .emmylua/Engine.d.lua:87 #1',
      { kind: 'boolean' },
    )
  }
  public IsExiting(): boolean {
    return checkSdkReturn(this.native.IsExiting(), 'Engine:IsExiting .emmylua/Engine.d.lua:90 #1', {
      kind: 'boolean',
    })
  }
  public IsHeadless(): boolean {
    return checkSdkReturn(
      this.native.IsHeadless(),
      'Engine:IsHeadless .emmylua/Engine.d.lua:93 #1',
      { kind: 'boolean' },
    )
  }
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
export type Engine = EngineInstance
export const engine: Engine = EngineInstance.wrap(Raw.engine)

/**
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
  public get numLanguages(): number {
    return this.native.numLanguages
  }
  public get languageIndex(): number {
    return this.native.languageIndex
  }
  public get language(): string {
    return this.native.language
  }
  public set language(value: string) {
    this.native.language = value
  }
  public GetNumLanguages(): number {
    return checkSdkReturn(
      this.native.GetNumLanguages(),
      'Localization:GetNumLanguages .emmylua/Localization.d.lua:11 #1',
      { kind: 'integer' },
    )
  }
  public GetLanguageIndex(): number {
    return checkSdkReturn(
      this.native.GetLanguageIndex(),
      'Localization:GetLanguageIndex .emmylua/Localization.d.lua:14 #1',
      { kind: 'integer' },
    )
  }
  public GetLanguage(): string {
    return checkSdkReturn(
      this.native.GetLanguage(),
      'Localization:GetLanguage .emmylua/Localization.d.lua:21 #1',
      { kind: 'string' },
    )
  }
  public SetLanguage(language: string): void {
    const [result] = this.native.SetLanguage(language)
    checkSdkReturn(result, 'Localization:SetLanguage .emmylua/Localization.d.lua:29 #1', {
      kind: 'nil',
    })
  }
  public Get(id: string): string {
    return checkSdkReturn(
      this.native.Get(id),
      'Localization:Get .emmylua/Localization.d.lua:37 #1',
      { kind: 'string' },
    )
  }
  public Reset(): void {
    const [result] = this.native.Reset()
    checkSdkReturn(result, 'Localization:Reset .emmylua/Localization.d.lua:40 #1', {
      kind: 'nil',
    })
  }
  public LoadJSON(source: JSONValue): void {
    const [result] = this.native.LoadJSON(source.native)
    checkSdkReturn(result, 'Localization:LoadJSON .emmylua/Localization.d.lua:44 #1', {
      kind: 'nil',
    })
  }
  public LoadJSONFile(name: string): void {
    const [result] = this.native.LoadJSONFile(name)
    checkSdkReturn(result, 'Localization:LoadJSONFile .emmylua/Localization.d.lua:48 #1', {
      kind: 'nil',
    })
  }
  public SetUserPrefPath(path: string): void {
    const [result] = this.native.SetUserPrefPath(path)
    checkSdkReturn(result, 'Localization:SetUserPrefPath .emmylua/Localization.d.lua:52 #1', {
      kind: 'nil',
    })
  }
  public ReadUserPrefLanguage(): string {
    return checkSdkReturn(
      this.native.ReadUserPrefLanguage(),
      'Localization:ReadUserPrefLanguage .emmylua/Localization.d.lua:55 #1',
      { kind: 'string' },
    )
  }
  public SaveUserPrefLanguage(language: string): void {
    const [result] = this.native.SaveUserPrefLanguage(language)
    checkSdkReturn(result, 'Localization:SaveUserPrefLanguage .emmylua/Localization.d.lua:59 #1', {
      kind: 'nil',
    })
  }
  public GetSystemLanguage(): string {
    return checkSdkReturn(
      this.native.GetSystemLanguage(),
      'Localization:GetSystemLanguage .emmylua/Localization.d.lua:62 #1',
      { kind: 'string' },
    )
  }
  public MatchLanguage(lang: string): string {
    return checkSdkReturn(
      this.native.MatchLanguage(lang),
      'Localization:MatchLanguage .emmylua/Localization.d.lua:66 #1',
      { kind: 'string' },
    )
  }
  public GetLanguageIndexByLanguage(language: string): number {
    return checkSdkReturn(
      this.native.GetLanguageIndex(language),
      'Localization:GetLanguageIndex .emmylua/Localization.d.lua:18 #1',
      { kind: 'integer' },
    )
  }

  public GetLanguageByIndex(index: number): string {
    return checkSdkReturn(
      this.native.GetLanguage(index),
      'Localization:GetLanguage .emmylua/Localization.d.lua:25 #1',
      { kind: 'string' },
    )
  }

  public SetLanguageByIndex(index: number): void {
    const [result] = this.native.SetLanguage(index)
    checkSdkReturn(result, 'Localization:SetLanguage .emmylua/Localization.d.lua:33 #1', {
      kind: 'nil',
    })
  }

  public MatchLanguageByAvailableLangs(lang: string, availableLangs: string): string {
    return checkSdkReturn(
      this.native.MatchLanguage(lang, availableLangs),
      'Localization:MatchLanguage .emmylua/Localization.d.lua:71 #1',
      { kind: 'string' },
    )
  }
}
export type Localization = LocalizationInstance
export const localization: Localization = LocalizationInstance.wrap(Raw.localization)

/**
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
  public get updateFps(): number {
    return this.native.updateFps
  }
  public set updateFps(value: number) {
    this.native.updateFps = value
  }
  public get simulatedLatency(): number {
    return this.native.simulatedLatency
  }
  public set simulatedLatency(value: number) {
    this.native.simulatedLatency = value
  }
  public get simulatedPacketLoss(): number {
    return this.native.simulatedPacketLoss
  }
  public set simulatedPacketLoss(value: number) {
    this.native.simulatedPacketLoss = value
  }
  public get clientConnectionTimeout(): number {
    return this.native.clientConnectionTimeout
  }
  public set clientConnectionTimeout(value: number) {
    this.native.clientConnectionTimeout = value
  }
  public get serverConnectionTimeout(): number {
    return this.native.serverConnectionTimeout
  }
  public set serverConnectionTimeout(value: number) {
    this.native.serverConnectionTimeout = value
  }
  public get pausedTimeout(): number {
    return this.native.pausedTimeout
  }
  public set pausedTimeout(value: number) {
    this.native.pausedTimeout = value
  }
  public get replicateRemovalOnDetach(): boolean {
    return this.native.replicateRemovalOnDetach
  }
  public set replicateRemovalOnDetach(value: boolean) {
    this.native.replicateRemovalOnDetach = value
  }
  public get serverRunning(): boolean {
    return this.native.serverRunning
  }
  public get packageCacheDir(): string {
    return this.native.packageCacheDir
  }
  public set packageCacheDir(value: string) {
    this.native.packageCacheDir = value
  }
  public Disconnect(...options: [waitMSec?: number]): void {
    const [result] = this.native.Disconnect(...options)
    checkSdkReturn(result, 'Network:Disconnect .emmylua/Network.d.lua:34 #1', { kind: 'nil' })
  }
  public StartServer(port: number): boolean {
    return checkSdkReturn(
      this.native.StartServer(port),
      'Network:StartServer .emmylua/Network.d.lua:38 #1',
      { kind: 'boolean' },
    )
  }
  public StartServerWithTransport(port: number, protocol: number): boolean {
    return checkSdkReturn(
      this.native.StartServerWithTransport(port, protocol),
      'Network:StartServerWithTransport .emmylua/Network.d.lua:43 #1',
      { kind: 'boolean' },
    )
  }
  public AddServerTransport(port: number, protocol: number): boolean {
    return checkSdkReturn(
      this.native.AddServerTransport(port, protocol),
      'Network:AddServerTransport .emmylua/Network.d.lua:48 #1',
      { kind: 'boolean' },
    )
  }
  public StopServerTransport(protocol: number): boolean {
    return checkSdkReturn(
      this.native.StopServerTransport(protocol),
      'Network:StopServerTransport .emmylua/Network.d.lua:52 #1',
      { kind: 'boolean' },
    )
  }
  public StopServer(): void {
    const [result] = this.native.StopServer()
    checkSdkReturn(result, 'Network:StopServer .emmylua/Network.d.lua:55 #1', {
      kind: 'nil',
    })
  }
  public GetTransportProtocol(): number {
    return checkSdkReturn(
      this.native.GetTransportProtocol(),
      'Network:GetTransportProtocol .emmylua/Network.d.lua:58 #1',
      { kind: 'integer' },
    )
  }
  public GetServerTransportProtocols(): ReadonlyArray<number> {
    return checkSdkReturn(
      this.native.GetServerTransportProtocols(),
      'Network:GetServerTransportProtocols .emmylua/Network.d.lua:61 #1',
      { kind: 'array', element: { kind: 'integer' } },
    )
  }
  public IsServerTransportRunning(protocol: number): boolean {
    return checkSdkReturn(
      this.native.IsServerTransportRunning(protocol),
      'Network:IsServerTransportRunning .emmylua/Network.d.lua:65 #1',
      { kind: 'boolean' },
    )
  }
  public SetPreferredTransport(protocol: number): void {
    const [result] = this.native.SetPreferredTransport(protocol)
    checkSdkReturn(result, 'Network:SetPreferredTransport .emmylua/Network.d.lua:69 #1', {
      kind: 'nil',
    })
  }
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
  public SetUpdateFps(fps: number): void {
    const [result] = this.native.SetUpdateFps(fps)
    checkSdkReturn(result, 'Network:SetUpdateFps .emmylua/Network.d.lua:121 #1', { kind: 'nil' })
  }
  public SetSimulatedLatency(ms: number): void {
    const [result] = this.native.SetSimulatedLatency(ms)
    checkSdkReturn(result, 'Network:SetSimulatedLatency .emmylua/Network.d.lua:125 #1', {
      kind: 'nil',
    })
  }
  public SetSimulatedPacketLoss(loss: number): void {
    const [result] = this.native.SetSimulatedPacketLoss(loss)
    checkSdkReturn(result, 'Network:SetSimulatedPacketLoss .emmylua/Network.d.lua:129 #1', {
      kind: 'nil',
    })
  }
  public SetClientConnectionTimeout(timeoutMs: number): void {
    const [result] = this.native.SetClientConnectionTimeout(timeoutMs)
    checkSdkReturn(result, 'Network:SetClientConnectionTimeout .emmylua/Network.d.lua:133 #1', {
      kind: 'nil',
    })
  }
  public GetClientConnectionTimeout(): number {
    return checkSdkReturn(
      this.native.GetClientConnectionTimeout(),
      'Network:GetClientConnectionTimeout .emmylua/Network.d.lua:136 #1',
      { kind: 'integer' },
    )
  }
  public SetServerConnectionTimeout(timeoutMs: number): void {
    const [result] = this.native.SetServerConnectionTimeout(timeoutMs)
    checkSdkReturn(result, 'Network:SetServerConnectionTimeout .emmylua/Network.d.lua:140 #1', {
      kind: 'nil',
    })
  }
  public GetServerConnectionTimeout(): number {
    return checkSdkReturn(
      this.native.GetServerConnectionTimeout(),
      'Network:GetServerConnectionTimeout .emmylua/Network.d.lua:143 #1',
      { kind: 'integer' },
    )
  }
  public SetPausedTimeout(timeoutMs: number): void {
    const [result] = this.native.SetPausedTimeout(timeoutMs)
    checkSdkReturn(result, 'Network:SetPausedTimeout .emmylua/Network.d.lua:147 #1', {
      kind: 'nil',
    })
  }
  public GetPausedTimeout(): number {
    return checkSdkReturn(
      this.native.GetPausedTimeout(),
      'Network:GetPausedTimeout .emmylua/Network.d.lua:150 #1',
      { kind: 'integer' },
    )
  }
  public SetReplicateRemovalOnDetach(enable: boolean): void {
    const [result] = this.native.SetReplicateRemovalOnDetach(enable)
    checkSdkReturn(result, 'Network:SetReplicateRemovalOnDetach .emmylua/Network.d.lua:156 #1', {
      kind: 'nil',
    })
  }
  public GetReplicateRemovalOnDetach(): boolean {
    return checkSdkReturn(
      this.native.GetReplicateRemovalOnDetach(),
      'Network:GetReplicateRemovalOnDetach .emmylua/Network.d.lua:160 #1',
      { kind: 'boolean' },
    )
  }
  public RegisterRemoteEvent(eventType: string): void {
    const [result] = this.native.RegisterRemoteEvent(eventType)
    checkSdkReturn(result, 'Network:RegisterRemoteEvent .emmylua/Network.d.lua:168 #1', {
      kind: 'nil',
    })
  }
  public UnregisterRemoteEvent(eventType: string): void {
    const [result] = this.native.UnregisterRemoteEvent(eventType)
    checkSdkReturn(result, 'Network:UnregisterRemoteEvent .emmylua/Network.d.lua:176 #1', {
      kind: 'nil',
    })
  }
  public UnregisterAllRemoteEvents(): void {
    const [result] = this.native.UnregisterAllRemoteEvents()
    checkSdkReturn(result, 'Network:UnregisterAllRemoteEvents .emmylua/Network.d.lua:179 #1', {
      kind: 'nil',
    })
  }
  public SetPackageCacheDir(path: string): void {
    const [result] = this.native.SetPackageCacheDir(path)
    checkSdkReturn(result, 'Network:SetPackageCacheDir .emmylua/Network.d.lua:183 #1', {
      kind: 'nil',
    })
  }
  public GetUpdateFps(): number {
    return checkSdkReturn(
      this.native.GetUpdateFps(),
      'Network:GetUpdateFps .emmylua/Network.d.lua:197 #1',
      { kind: 'integer' },
    )
  }
  public GetSimulatedLatency(): number {
    return checkSdkReturn(
      this.native.GetSimulatedLatency(),
      'Network:GetSimulatedLatency .emmylua/Network.d.lua:200 #1',
      { kind: 'integer' },
    )
  }
  public GetSimulatedPacketLoss(): number {
    return checkSdkReturn(
      this.native.GetSimulatedPacketLoss(),
      'Network:GetSimulatedPacketLoss .emmylua/Network.d.lua:203 #1',
      { kind: 'number' },
    )
  }
  public IsReconnectSession(): boolean {
    return checkSdkReturn(
      this.native.IsReconnectSession(),
      'Network:IsReconnectSession .emmylua/Network.d.lua:209 #1',
      { kind: 'boolean' },
    )
  }
  public GetSessionId(): string {
    return checkSdkReturn(
      this.native.GetSessionId(),
      'Network:GetSessionId .emmylua/Network.d.lua:212 #1',
      { kind: 'string' },
    )
  }
  public IsServerRunning(): boolean {
    return checkSdkReturn(
      this.native.IsServerRunning(),
      'Network:IsServerRunning .emmylua/Network.d.lua:215 #1',
      { kind: 'boolean' },
    )
  }
  public GetPackageCacheDir(): string {
    return checkSdkReturn(
      this.native.GetPackageCacheDir(),
      'Network:GetPackageCacheDir .emmylua/Network.d.lua:222 #1',
      { kind: 'string' },
    )
  }
  public SetPassword(password: string): void {
    const [result] = this.native.SetPassword(password)
    checkSdkReturn(result, 'Network:SetPassword .emmylua/Network.d.lua:229 #1', { kind: 'nil' })
  }
  public StartNATClient(): void {
    const [result] = this.native.StartNATClient()
    checkSdkReturn(result, 'Network:StartNATClient .emmylua/Network.d.lua:232 #1', { kind: 'nil' })
  }
  public GetGUID(): string {
    return checkSdkReturn(this.native.GetGUID(), 'Network:GetGUID .emmylua/Network.d.lua:235 #1', {
      kind: 'string',
    })
  }
  public DiscoverHosts(port: number): void {
    const [result] = this.native.DiscoverHosts(port)
    checkSdkReturn(result, 'Network:DiscoverHosts .emmylua/Network.d.lua:239 #1', { kind: 'nil' })
  }
  public SetNATServerInfo(address: string, port: number): void {
    const [result] = this.native.SetNATServerInfo(address, port)
    checkSdkReturn(result, 'Network:SetNATServerInfo .emmylua/Network.d.lua:248 #1', {
      kind: 'nil',
    })
  }
  public get serverConnection(): Connection {
    return ConnectionInstance.wrap(this.native.serverConnection)
  }
  public SendPackageToClients(scene: Scene, packageValue: PackageFile): void {
    const [result] = this.native.SendPackageToClients(scene.native, packageValue.native)
    checkSdkReturn(result, 'Network:SendPackageToClients .emmylua/Network.d.lua:188 #1', {
      kind: 'nil',
    })
  }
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
  public GetServerConnection(): Connection {
    return ConnectionInstance.wrap(
      checkSdkReturn(
        this.native.GetServerConnection(),
        'Network:GetServerConnection .emmylua/Network.d.lua:206 #1',
        { kind: 'Connection', classes: ['Connection'] },
      ),
    )
  }
  public GetClientConnections(): ReadonlyArray<Connection> {
    return checkSdkReturn(
      this.native.GetClientConnections(),
      'Network:GetClientConnections .emmylua/Network.d.lua:225 #1',
      { kind: 'array', element: { kind: 'Connection', classes: ['Connection'] } },
    ).map((v) => ConnectionInstance.wrap(v))
  }
  public SetDiscoveryBeacon(data: VariantMap): void {
    const [result] = this.native.SetDiscoveryBeacon(data.native)
    checkSdkReturn(result, 'Network:SetDiscoveryBeacon .emmylua/Network.d.lua:243 #1', {
      kind: 'nil',
    })
  }
  public Connect(...args: [address: string, port: number]): boolean
  public Connect(...args: [address: string, port: number, scene: Scene]): boolean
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

  public ConnectWithTransport(
    ...args: [address: string, port: number, scene: Scene, protocol: number]
  ): boolean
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

  public BroadcastRemoteEvent(...args: [eventType: string, inOrder: boolean]): void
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

  public BroadcastRemoteEventByScene(
    ...args: [scene: Scene, eventType: string, inOrder: boolean]
  ): void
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

  public BroadcastRemoteEventByNode(
    ...args: [node: Node, eventType: string, inOrder: boolean]
  ): void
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

  public CheckRemoteEvent(eventType: string): boolean {
    return checkSdkReturn(
      this.native.CheckRemoteEvent(eventType),
      'Network:CheckRemoteEvent .emmylua/Network.d.lua:219 #1',
      { kind: 'boolean' },
    )
  }

  public AttemptNATPunchtrough(...args: [guid: string]): void
  public AttemptNATPunchtrough(...args: [guid: string, scene: Scene]): void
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
  public RegisterRemoteEventByHash(eventType: ApiMath.StringHash): void {
    const [result] = this.native.RegisterRemoteEvent(eventType.native)
    checkSdkReturn(result, 'Network:RegisterRemoteEvent .emmylua/Network.d.lua:164 #1', {
      kind: 'nil',
    })
  }
  public UnregisterRemoteEventByHash(eventType: ApiMath.StringHash): void {
    const [result] = this.native.UnregisterRemoteEvent(eventType.native)
    checkSdkReturn(result, 'Network:UnregisterRemoteEvent .emmylua/Network.d.lua:172 #1', {
      kind: 'nil',
    })
  }
}
export type Network = NetworkInstance
export const network: Network = NetworkInstance.wrap(Raw.network)

/**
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
  public get defaultStyle(): XMLFile {
    return XMLFileInstance.wrap(this.native.defaultStyle)
  }
  public set defaultStyle(value: XMLFile) {
    this.native.defaultStyle = value.native
  }
  public get visible(): boolean {
    return this.native.visible
  }
  public set visible(value: boolean) {
    this.native.visible = value
  }
  public get autoVisibleOnError(): boolean {
    return this.native.autoVisibleOnError
  }
  public set autoVisibleOnError(value: boolean) {
    this.native.autoVisibleOnError = value
  }
  public get commandInterpreter(): string {
    return this.native.commandInterpreter
  }
  public set commandInterpreter(value: string) {
    this.native.commandInterpreter = value
  }
  public get numBufferedRows(): number {
    return this.native.numBufferedRows
  }
  public set numBufferedRows(value: number) {
    this.native.numBufferedRows = value
  }
  public get numRows(): number {
    return this.native.numRows
  }
  public set numRows(value: number) {
    this.native.numRows = value
  }
  public get numHistoryRows(): number {
    return this.native.numHistoryRows
  }
  public set numHistoryRows(value: number) {
    this.native.numHistoryRows = value
  }
  public get historyPosition(): number {
    return this.native.historyPosition
  }
  public get focusOnShow(): boolean {
    return this.native.focusOnShow
  }
  public set focusOnShow(value: boolean) {
    this.native.focusOnShow = value
  }
  public SetDefaultStyle(style: XMLFile): void {
    const [result] = this.native.SetDefaultStyle(style.native)
    checkSdkReturn(result, 'Console:SetDefaultStyle .emmylua/Console.d.lua:21 #1', { kind: 'nil' })
  }
  public SetVisible(enable: boolean): void {
    const [result] = this.native.SetVisible(enable)
    checkSdkReturn(result, 'Console:SetVisible .emmylua/Console.d.lua:25 #1', { kind: 'nil' })
  }
  public Toggle(): void {
    const [result] = this.native.Toggle()
    checkSdkReturn(result, 'Console:Toggle .emmylua/Console.d.lua:28 #1', {
      kind: 'nil',
    })
  }
  public SetAutoVisibleOnError(enable: boolean): void {
    const [result] = this.native.SetAutoVisibleOnError(enable)
    checkSdkReturn(result, 'Console:SetAutoVisibleOnError .emmylua/Console.d.lua:32 #1', {
      kind: 'nil',
    })
  }
  public SetCommandInterpreter(interpreter: string): void {
    const [result] = this.native.SetCommandInterpreter(interpreter)
    checkSdkReturn(result, 'Console:SetCommandInterpreter .emmylua/Console.d.lua:36 #1', {
      kind: 'nil',
    })
  }
  public SetNumBufferedRows(rows: number): void {
    const [result] = this.native.SetNumBufferedRows(rows)
    checkSdkReturn(result, 'Console:SetNumBufferedRows .emmylua/Console.d.lua:40 #1', {
      kind: 'nil',
    })
  }
  public SetNumRows(rows: number): void {
    const [result] = this.native.SetNumRows(rows)
    checkSdkReturn(result, 'Console:SetNumRows .emmylua/Console.d.lua:44 #1', { kind: 'nil' })
  }
  public SetNumHistoryRows(rows: number): void {
    const [result] = this.native.SetNumHistoryRows(rows)
    checkSdkReturn(result, 'Console:SetNumHistoryRows .emmylua/Console.d.lua:48 #1', {
      kind: 'nil',
    })
  }
  public SetFocusOnShow(enable: boolean): void {
    const [result] = this.native.SetFocusOnShow(enable)
    checkSdkReturn(result, 'Console:SetFocusOnShow .emmylua/Console.d.lua:52 #1', { kind: 'nil' })
  }
  public AddAutoComplete(option: string): void {
    const [result] = this.native.AddAutoComplete(option)
    checkSdkReturn(result, 'Console:AddAutoComplete .emmylua/Console.d.lua:56 #1', { kind: 'nil' })
  }
  public RemoveAutoComplete(option: string): void {
    const [result] = this.native.RemoveAutoComplete(option)
    checkSdkReturn(result, 'Console:RemoveAutoComplete .emmylua/Console.d.lua:60 #1', {
      kind: 'nil',
    })
  }
  public UpdateElements(): void {
    const [result] = this.native.UpdateElements()
    checkSdkReturn(result, 'Console:UpdateElements .emmylua/Console.d.lua:63 #1', { kind: 'nil' })
  }
  public GetDefaultStyle(): XMLFile {
    return XMLFileInstance.wrap(
      checkSdkReturn(
        this.native.GetDefaultStyle(),
        'Console:GetDefaultStyle .emmylua/Console.d.lua:66 #1',
        { kind: 'XMLFile', classes: ['XMLFile'] },
      ),
    )
  }
  public IsVisible(): boolean {
    return checkSdkReturn(
      this.native.IsVisible(),
      'Console:IsVisible .emmylua/Console.d.lua:78 #1',
      { kind: 'boolean' },
    )
  }
  public IsAutoVisibleOnError(): boolean {
    return checkSdkReturn(
      this.native.IsAutoVisibleOnError(),
      'Console:IsAutoVisibleOnError .emmylua/Console.d.lua:81 #1',
      { kind: 'boolean' },
    )
  }
  public GetCommandInterpreter(): string {
    return checkSdkReturn(
      this.native.GetCommandInterpreter(),
      'Console:GetCommandInterpreter .emmylua/Console.d.lua:84 #1',
      { kind: 'string' },
    )
  }
  public GetNumBufferedRows(): number {
    return checkSdkReturn(
      this.native.GetNumBufferedRows(),
      'Console:GetNumBufferedRows .emmylua/Console.d.lua:87 #1',
      { kind: 'integer' },
    )
  }
  public GetNumRows(): number {
    return checkSdkReturn(
      this.native.GetNumRows(),
      'Console:GetNumRows .emmylua/Console.d.lua:90 #1',
      { kind: 'integer' },
    )
  }
  public CopySelectedRows(): void {
    const [result] = this.native.CopySelectedRows()
    checkSdkReturn(result, 'Console:CopySelectedRows .emmylua/Console.d.lua:93 #1', { kind: 'nil' })
  }
  public GetNumHistoryRows(): number {
    return checkSdkReturn(
      this.native.GetNumHistoryRows(),
      'Console:GetNumHistoryRows .emmylua/Console.d.lua:96 #1',
      { kind: 'integer' },
    )
  }
  public GetHistoryPosition(): number {
    return checkSdkReturn(
      this.native.GetHistoryPosition(),
      'Console:GetHistoryPosition .emmylua/Console.d.lua:99 #1',
      { kind: 'integer' },
    )
  }
  public GetHistoryRow(index: number): string {
    return checkSdkReturn(
      this.native.GetHistoryRow(index),
      'Console:GetHistoryRow .emmylua/Console.d.lua:103 #1',
      { kind: 'string' },
    )
  }
  public GetFocusOnShow(): boolean {
    return checkSdkReturn(
      this.native.GetFocusOnShow(),
      'Console:GetFocusOnShow .emmylua/Console.d.lua:106 #1',
      { kind: 'boolean' },
    )
  }
  public get background(): BorderImage {
    return BorderImageInstance.wrap(this.native.background)
  }

  public get lineEdit(): LineEdit {
    return LineEditInstance.wrap(this.native.lineEdit)
  }

  public get closeButton(): Button {
    return ButtonInstance.wrap(this.native.closeButton)
  }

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

  public GetLineEdit(): LineEdit {
    return LineEditInstance.wrap(
      checkSdkReturn(
        this.native.GetLineEdit(),
        'Console:GetLineEdit .emmylua/Console.d.lua:72 #1',
        { kind: 'LineEdit', classes: ['LineEdit'] },
      ),
    )
  }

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
export type Console = ConsoleInstance
export const console: Console = ConsoleInstance.wrap(Raw.console)

/**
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
  public get mapName(): string {
    return this.native.mapName
  }
  public get money(): ServerCloudMoney {
    return ServerCloudMoneyInstance.wrap(this.native.money)
  }
  public get list(): ServerCloudList {
    return ServerCloudListInstance.wrap(this.native.list)
  }
  public get item(): ServerCloudItem {
    return ServerCloudItemInstance.wrap(this.native.item)
  }
  public get message(): ServerCloudMessage {
    return ServerCloudMessageInstance.wrap(this.native.message)
  }
  public get quota(): ServerCloudQuota {
    return ServerCloudQuotaInstance.wrap(this.native.quota)
  }
  public BatchGet(...options: [userId?: number]): ServerCloudBatchGet {
    return ServerCloudBatchGetInstance.wrap(
      checkSdkReturn(
        this.native.BatchGet(...options),
        'ServerCloud:BatchGet .emmylua/ServerCloud.d.lua:437 #1',
        { kind: 'ServerCloudBatchGet', classes: ['ServerCloudBatchGet'] },
      ),
    )
  }
  public BatchSet(userId: number): ServerCloudBatchSet {
    return ServerCloudBatchSetInstance.wrap(
      checkSdkReturn(
        this.native.BatchSet(userId),
        'ServerCloud:BatchSet .emmylua/ServerCloud.d.lua:443 #1',
        { kind: 'ServerCloudBatchSet', classes: ['ServerCloudBatchSet'] },
      ),
    )
  }
  public BatchCommit(description: string): ServerCloudCommit {
    return ServerCloudCommitInstance.wrap(
      checkSdkReturn(
        this.native.BatchCommit(description),
        'ServerCloud:BatchCommit .emmylua/ServerCloud.d.lua:449 #1',
        { kind: 'ServerCloudCommit', classes: ['ServerCloudCommit'] },
      ),
    )
  }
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
  public Get(userId: number, key: string, events: CloudListener): void {
    this.native.Get(userId, key, cloudEvents(events))
  }
  public Set(userId: number, key: string, value: CloudValue, events?: CloudListener): void {
    if (events === undefined) {
      this.native.Set(userId, key, value.native)
      return
    }
    this.native.Set(userId, key, value.native, cloudEvents(events))
  }
  public SetInt(userId: number, key: string, value: number, events?: CloudListener): void {
    if (events === undefined) {
      this.native.SetInt(userId, key, value)
      return
    }
    this.native.SetInt(userId, key, value, cloudEvents(events))
  }
  public Add(userId: number, key: string, delta: number, events?: CloudListener): void {
    if (events === undefined) {
      this.native.Add(userId, key, delta)
      return
    }
    this.native.Add(userId, key, delta, cloudEvents(events))
  }
  public Delete(userId: number, key: string, events?: CloudListener): void {
    if (events === undefined) {
      this.native.Delete(userId, key)
      return
    }
    this.native.Delete(userId, key, cloudEvents(events))
  }
  public GetRankList(
    key: string,
    start: number,
    count: number,
    events: QueryListener<ServerCloudRankItem>,
  ): void {
    this.native.GetRankList(key, start, count, queryEvents(events, readServerCloudRankItem))
  }
  public GetOrderedRankList(
    key: string,
    start: number,
    count: number,
    orderAsc: boolean,
    events: CloudListener,
  ): void {
    this.native.GetRankList(key, start, count, orderAsc, cloudEvents(events))
  }
  public GetUserRank(userId: number, key: string, events: CloudListener): void {
    this.native.GetUserRank(userId, key, cloudEvents(events))
  }
  public GetRankTotal(key: string, events: CloudListener): void {
    this.native.GetRankTotal(key, cloudEvents(events))
  }
  public IsOldPlayer(userId: number, events: CloudListener): void {
    this.native.IsOldPlayer(userId, cloudEvents(events))
  }
  public NameSearch(key: string, nameSubstr: string, events?: CloudListener): void {
    if (events === undefined) {
      this.native.NameSearch(key, nameSubstr)
      return
    }
    this.native.NameSearch(key, nameSubstr, cloudEvents(events))
  }
  public NameExist(key: string, name: string, events?: CloudListener): void {
    if (events === undefined) {
      this.native.NameExist(key, name)
      return
    }
    this.native.NameExist(key, name, cloudEvents(events))
  }
}
export type ServerCloud = ServerCloudInstance
export const serverCloud: ServerCloud = ServerCloudInstance.wrap(Raw.serverCloud)

/**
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
  public ScoreSetInt(userId: number, key: string, value: number): ServerCloudCommit {
    return ServerCloudCommitInstance.wrap(
      checkSdkReturn(
        this.native.ScoreSetInt(userId, key, value),
        'ServerCloudCommit:ScoreSetInt .emmylua/ServerCloud.d.lua:102 #1',
        { kind: 'ServerCloudCommit', classes: ['ServerCloudCommit'] },
      ),
    )
  }
  public ScoreAddInt(userId: number, key: string, delta: number): ServerCloudCommit {
    return ServerCloudCommitInstance.wrap(
      checkSdkReturn(
        this.native.ScoreAddInt(userId, key, delta),
        'ServerCloudCommit:ScoreAddInt .emmylua/ServerCloud.d.lua:109 #1',
        { kind: 'ServerCloudCommit', classes: ['ServerCloudCommit'] },
      ),
    )
  }
  public ScoreSetStr(userId: number, key: string, value: string): ServerCloudCommit {
    return ServerCloudCommitInstance.wrap(
      checkSdkReturn(
        this.native.ScoreSetStr(userId, key, value),
        'ServerCloudCommit:ScoreSetStr .emmylua/ServerCloud.d.lua:116 #1',
        { kind: 'ServerCloudCommit', classes: ['ServerCloudCommit'] },
      ),
    )
  }
  public ScoreDelete(userId: number, key: string): ServerCloudCommit {
    return ServerCloudCommitInstance.wrap(
      checkSdkReturn(
        this.native.ScoreDelete(userId, key),
        'ServerCloudCommit:ScoreDelete .emmylua/ServerCloud.d.lua:122 #1',
        { kind: 'ServerCloudCommit', classes: ['ServerCloudCommit'] },
      ),
    )
  }
  public ScoreDeleteInt(userId: number, key: string): ServerCloudCommit {
    return ServerCloudCommitInstance.wrap(
      checkSdkReturn(
        this.native.ScoreDeleteInt(userId, key),
        'ServerCloudCommit:ScoreDeleteInt .emmylua/ServerCloud.d.lua:128 #1',
        { kind: 'ServerCloudCommit', classes: ['ServerCloudCommit'] },
      ),
    )
  }
  public ScoreDeleteStr(userId: number, key: string): ServerCloudCommit {
    return ServerCloudCommitInstance.wrap(
      checkSdkReturn(
        this.native.ScoreDeleteStr(userId, key),
        'ServerCloudCommit:ScoreDeleteStr .emmylua/ServerCloud.d.lua:134 #1',
        { kind: 'ServerCloudCommit', classes: ['ServerCloudCommit'] },
      ),
    )
  }
  public MoneyAdd(userId: number, key: string, amount: number): ServerCloudCommit {
    return ServerCloudCommitInstance.wrap(
      checkSdkReturn(
        this.native.MoneyAdd(userId, key, amount),
        'ServerCloudCommit:MoneyAdd .emmylua/ServerCloud.d.lua:141 #1',
        { kind: 'ServerCloudCommit', classes: ['ServerCloudCommit'] },
      ),
    )
  }
  public MoneyCost(userId: number, key: string, amount: number): ServerCloudCommit {
    return ServerCloudCommitInstance.wrap(
      checkSdkReturn(
        this.native.MoneyCost(userId, key, amount),
        'ServerCloudCommit:MoneyCost .emmylua/ServerCloud.d.lua:148 #1',
        { kind: 'ServerCloudCommit', classes: ['ServerCloudCommit'] },
      ),
    )
  }
  public ListModifyKey(listId: number, key: string): ServerCloudCommit {
    return ServerCloudCommitInstance.wrap(
      checkSdkReturn(
        this.native.ListModifyKey(listId, key),
        'ServerCloudCommit:ListModifyKey .emmylua/ServerCloud.d.lua:167 #1',
        { kind: 'ServerCloudCommit', classes: ['ServerCloudCommit'] },
      ),
    )
  }
  public ListDelete(listId: number): ServerCloudCommit {
    return ServerCloudCommitInstance.wrap(
      checkSdkReturn(
        this.native.ListDelete(listId),
        'ServerCloudCommit:ListDelete .emmylua/ServerCloud.d.lua:172 #1',
        { kind: 'ServerCloudCommit', classes: ['ServerCloudCommit'] },
      ),
    )
  }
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
  public QuotaReset(userId: number, key: string): ServerCloudCommit {
    return ServerCloudCommitInstance.wrap(
      checkSdkReturn(
        this.native.QuotaReset(userId, key),
        'ServerCloudCommit:QuotaReset .emmylua/ServerCloud.d.lua:188 #1',
        { kind: 'ServerCloudCommit', classes: ['ServerCloudCommit'] },
      ),
    )
  }
  public NameDelete(key: string, name: string): ServerCloudCommit {
    return ServerCloudCommitInstance.wrap(
      checkSdkReturn(
        this.native.NameDelete(key, name),
        'ServerCloudCommit:NameDelete .emmylua/ServerCloud.d.lua:201 #1',
        { kind: 'ServerCloudCommit', classes: ['ServerCloudCommit'] },
      ),
    )
  }
  public Commit(events?: CloudListener): void {
    if (events === undefined) {
      this.native.Commit()
      return
    }
    this.native.Commit(cloudEvents(events))
  }
  public ScoreSet(userId: number, key: string, value: CloudValue): ServerCloudCommit {
    return ServerCloudCommitInstance.wrap(
      checkSdkReturn(
        this.native.ScoreSet(userId, key, value.native),
        'ServerCloudCommit:ScoreSet .emmylua/ServerCloud.d.lua:95 #1',
        { kind: 'ServerCloudCommit', classes: ['ServerCloudCommit'] },
      ),
    )
  }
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
  public ListModify(listId: number, value: CloudValue): ServerCloudCommit {
    return ServerCloudCommitInstance.wrap(
      checkSdkReturn(
        this.native.ListModify(listId, value.native),
        'ServerCloudCommit:ListModify .emmylua/ServerCloud.d.lua:161 #1',
        { kind: 'ServerCloudCommit', classes: ['ServerCloudCommit'] },
      ),
    )
  }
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
export type ServerCloudCommit = ServerCloudCommitInstance

/**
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
  public Player(userId: number): ServerCloudBatchGet {
    return ServerCloudBatchGetInstance.wrap(
      checkSdkReturn(
        this.native.Player(userId),
        'ServerCloudBatchGet:Player .emmylua/ServerCloud.d.lua:25 #1',
        { kind: 'ServerCloudBatchGet', classes: ['ServerCloudBatchGet'] },
      ),
    )
  }
  public Key(key: string): ServerCloudBatchGet {
    return ServerCloudBatchGetInstance.wrap(
      checkSdkReturn(
        this.native.Key(key),
        'ServerCloudBatchGet:Key .emmylua/ServerCloud.d.lua:30 #1',
        { kind: 'ServerCloudBatchGet', classes: ['ServerCloudBatchGet'] },
      ),
    )
  }
  public Fetch(events: QueryListener<ServerCloudBatchGetResult>): void {
    this.native.Fetch(queryEvents(events, readServerCloudBatchGetResult))
  }
}
export type ServerCloudBatchGet = ServerCloudBatchGetInstance

/**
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
  public SetInt(key: string, value: number): ServerCloudBatchSet {
    return ServerCloudBatchSetInstance.wrap(
      checkSdkReturn(
        this.native.SetInt(key, value),
        'ServerCloudBatchSet:SetInt .emmylua/ServerCloud.d.lua:65 #1',
        { kind: 'ServerCloudBatchSet', classes: ['ServerCloudBatchSet'] },
      ),
    )
  }
  public Add(key: string, delta: number): ServerCloudBatchSet {
    return ServerCloudBatchSetInstance.wrap(
      checkSdkReturn(
        this.native.Add(key, delta),
        'ServerCloudBatchSet:Add .emmylua/ServerCloud.d.lua:71 #1',
        { kind: 'ServerCloudBatchSet', classes: ['ServerCloudBatchSet'] },
      ),
    )
  }
  public Delete(key: string): ServerCloudBatchSet {
    return ServerCloudBatchSetInstance.wrap(
      checkSdkReturn(
        this.native.Delete(key),
        'ServerCloudBatchSet:Delete .emmylua/ServerCloud.d.lua:76 #1',
        { kind: 'ServerCloudBatchSet', classes: ['ServerCloudBatchSet'] },
      ),
    )
  }
  public Set(key: string, value: CloudValue): ServerCloudBatchSet {
    return ServerCloudBatchSetInstance.wrap(
      checkSdkReturn(
        this.native.Set(key, value.native),
        'ServerCloudBatchSet:Set .emmylua/ServerCloud.d.lua:59 #1',
        { kind: 'ServerCloudBatchSet', classes: ['ServerCloudBatchSet'] },
      ),
    )
  }
  public Save(description: string, events?: CloudListener): void {
    this.native.Save(description, ...batchCallbacks(events))
  }
}
export type ServerCloudBatchSet = ServerCloudBatchSetInstance

/**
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
  public get userId(): number {
    return this.native.userId
  }
  public get mapName(): string {
    return this.native.mapName
  }
  public BatchGet(): ClientCloudBatchGet {
    return ClientCloudBatchGetInstance.wrap(
      checkSdkReturn(
        this.native.BatchGet(),
        'ClientCloud:BatchGet .emmylua/ClientCloud.d.lua:127 #1',
        { kind: 'ClientCloudBatchGet', classes: ['ClientCloudBatchGet'] },
      ),
    )
  }
  public BatchSet(): ClientCloudBatchSet {
    return ClientCloudBatchSetInstance.wrap(
      checkSdkReturn(
        this.native.BatchSet(),
        'ClientCloud:BatchSet .emmylua/ClientCloud.d.lua:131 #1',
        { kind: 'ClientCloudBatchSet', classes: ['ClientCloudBatchSet'] },
      ),
    )
  }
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
  public Get(key: string, events: CloudListener): void {
    this.native.Get(key, cloudEvents(events))
  }
  public Set(key: string, value: CloudValue, events?: CloudListener): void {
    if (events === undefined) {
      this.native.Set(key, value.native)
      return
    }
    this.native.Set(key, value.native, cloudEvents(events))
  }
  public SetInt(key: string, value: number, events?: CloudListener): void {
    if (events === undefined) {
      this.native.SetInt(key, value)
      return
    }
    this.native.SetInt(key, value, cloudEvents(events))
  }
  public Add(key: string, delta: number, events?: CloudListener): void {
    if (events === undefined) {
      this.native.Add(key, delta)
      return
    }
    this.native.Add(key, delta, cloudEvents(events))
  }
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
  public GetUserRank(userId: number, key: string, events: CloudListener): void {
    this.native.GetUserRank(userId, key, cloudEvents(events))
  }
  public GetRankTotal(key: string, events: CloudListener): void {
    this.native.GetRankTotal(key, cloudEvents(events))
  }
}
export type ClientCloud = ClientCloudInstance
export const clientCloud: ClientCloud = ClientCloudInstance.wrap(Raw.clientCloud)
export const clientScore: ClientCloud = ClientCloudInstance.wrap(Raw.clientScore)

/**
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
  public Key(key: string): ClientCloudBatchGet {
    return ClientCloudBatchGetInstance.wrap(
      checkSdkReturn(
        this.native.Key(key),
        'ClientCloudBatchGet:Key .emmylua/ClientCloud.d.lua:22 #1',
        { kind: 'ClientCloudBatchGet', classes: ['ClientCloudBatchGet'] },
      ),
    )
  }
  public Fetch(events: CloudListener): void {
    this.native.Fetch(cloudEvents(events))
  }
}
export type ClientCloudBatchGet = ClientCloudBatchGetInstance

/**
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
  public SetInt(key: string, value: number): ClientCloudBatchSet {
    return ClientCloudBatchSetInstance.wrap(
      checkSdkReturn(
        this.native.SetInt(key, value),
        'ClientCloudBatchSet:SetInt .emmylua/ClientCloud.d.lua:41 #1',
        { kind: 'ClientCloudBatchSet', classes: ['ClientCloudBatchSet'] },
      ),
    )
  }
  public Add(key: string, delta: number): ClientCloudBatchSet {
    return ClientCloudBatchSetInstance.wrap(
      checkSdkReturn(
        this.native.Add(key, delta),
        'ClientCloudBatchSet:Add .emmylua/ClientCloud.d.lua:47 #1',
        { kind: 'ClientCloudBatchSet', classes: ['ClientCloudBatchSet'] },
      ),
    )
  }
  public Delete(key: string): ClientCloudBatchSet {
    return ClientCloudBatchSetInstance.wrap(
      checkSdkReturn(
        this.native.Delete(key),
        'ClientCloudBatchSet:Delete .emmylua/ClientCloud.d.lua:51 #1',
        { kind: 'ClientCloudBatchSet', classes: ['ClientCloudBatchSet'] },
      ),
    )
  }
  public Set(key: string, value: CloudValue): ClientCloudBatchSet {
    return ClientCloudBatchSetInstance.wrap(
      checkSdkReturn(
        this.native.Set(key, value.native),
        'ClientCloudBatchSet:Set .emmylua/ClientCloud.d.lua:35 #1',
        { kind: 'ClientCloudBatchSet', classes: ['ClientCloudBatchSet'] },
      ),
    )
  }
  public Save(description: string, events?: CloudListener): void {
    this.native.Save(description, ...batchCallbacks(events))
  }
}
export type ClientCloudBatchSet = ClientCloudBatchSetInstance

/**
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

  public Add(userId: number, key: string, amount: number, events?: CloudListener): void {
    if (events === undefined) {
      this.native.Add(userId, key, amount)
      return
    }
    this.native.Add(userId, key, amount, cloudEvents(events))
  }
  public Cost(userId: number, key: string, amount: number, events?: CloudListener): void {
    if (events === undefined) {
      this.native.Cost(userId, key, amount)
      return
    }
    this.native.Cost(userId, key, amount, cloudEvents(events))
  }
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
export type ServerCloudMoney = ServerCloudMoneyInstance

/**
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
  public Get(userId: number, key: string, events: CloudListener): void {
    this.native.Get(userId, key, cloudEvents(events))
  }
  public GetById(listId: number, events: CloudListener): void {
    this.native.GetById(listId, cloudEvents(events))
  }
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
  public Modify(listId: number, value: CloudValue, events?: CloudListener): void {
    if (events === undefined) {
      this.native.Modify(listId, value.native)
      return
    }
    this.native.Modify(listId, value.native, cloudEvents(events))
  }
  public ModifyKey(listId: number, key: string, events?: CloudListener): void {
    if (events === undefined) {
      this.native.ModifyKey(listId, key)
      return
    }
    this.native.ModifyKey(listId, key, cloudEvents(events))
  }
  public Delete(listId: number, events?: CloudListener): void {
    if (events === undefined) {
      this.native.Delete(listId)
      return
    }
    this.native.Delete(listId, cloudEvents(events))
  }
}
export type ServerCloudList = ServerCloudListInstance

/**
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
  public Get(userId: number, key: Option<string>, events: CloudListener): void {
    this.native.Get(userId, key.toUndefined(), cloudEvents(events))
  }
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
  public Use(userId: number, itemId: number, count?: number, events?: CloudListener): void {
    if (events === undefined) {
      this.native.Use(userId, itemId, count)
      return
    }
    this.native.Use(userId, itemId, count, cloudEvents(events))
  }
}
export type ServerCloudItem = ServerCloudItemInstance

/**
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
  public Get(userId: number, key: string, events: CloudListener): void {
    this.native.Get(userId, key, cloudEvents(events))
  }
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
  public Reset(userId: number, key: string, events?: CloudListener): void {
    if (events === undefined) {
      this.native.Reset(userId, key)
      return
    }
    this.native.Reset(userId, key, cloudEvents(events))
  }
}
export type ServerCloudQuota = ServerCloudQuotaInstance

/**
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
  public Get(
    userId: number,
    key: string,
    read: boolean,
    events: QueryListener<ServerCloudMessageItem>,
  ): void {
    this.native.Get(userId, key, read, queryEvents(events, readServerCloudMessageItem))
  }
  public MarkRead(messageId: number, events?: CloudListener): void {
    if (events === undefined) {
      this.native.MarkRead(messageId)
      return
    }
    this.native.MarkRead(messageId, cloudEvents(events))
  }
  public Delete(messageId: number, events?: CloudListener): void {
    if (events === undefined) {
      this.native.Delete(messageId)
      return
    }
    this.native.Delete(messageId, cloudEvents(events))
  }
}
export type ServerCloudMessage = ServerCloudMessageInstance
export function GetConsole(): Console {
  return ConsoleInstance.wrap(
    checkSdkReturn(Raw.GetConsole(), 'GetConsole .emmylua/Console.d.lua:111 #1', {
      kind: 'Console',
      classes: ['Console'],
    }),
  )
}
export function GetEngine(): Engine {
  return EngineInstance.wrap(
    checkSdkReturn(Raw.GetEngine(), 'GetEngine .emmylua/Engine.d.lua:98 #1', {
      kind: 'Engine',
      classes: ['Engine'],
    }),
  )
}
export function GetGraphics(): Graphics {
  return GraphicsInstance.wrap(
    checkSdkReturn(Raw.GetGraphics(), 'GetGraphics .emmylua/Graphics.d.lua:367 #1', {
      kind: 'Graphics',
      classes: ['Graphics'],
    }),
  )
}
export function GetInput(): Input {
  return InputInstance.wrap(
    checkSdkReturn(Raw.GetInput(), 'GetInput .emmylua/Input.d.lua:354 #1', {
      kind: 'Input',
      classes: ['Input'],
    }),
  )
}
export function GetLocalization(): Localization {
  return LocalizationInstance.wrap(
    checkSdkReturn(Raw.GetLocalization(), 'GetLocalization .emmylua/Localization.d.lua:76 #1', {
      kind: 'Localization',
      classes: ['Localization'],
    }),
  )
}
export function GetLog(): Log {
  return LogInstance.wrap(
    checkSdkReturn(Raw.GetLog(), 'GetLog .emmylua/Log.d.lua:54 #1', {
      kind: 'Log',
      classes: ['Log'],
    }),
  )
}
export function GetNetwork(): Network {
  return NetworkInstance.wrap(
    checkSdkReturn(Raw.GetNetwork(), 'GetNetwork .emmylua/Network.d.lua:259 #1', {
      kind: 'Network',
      classes: ['Network'],
    }),
  )
}
export function GetTime(): Time {
  return TimeInstance.wrap(
    checkSdkReturn(Raw.GetTime(), 'GetTime .emmylua/Timer.d.lua:45 #1', {
      kind: 'Time',
      classes: ['Time'],
    }),
  )
}
export const Time = TimeInstance

/**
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
  public get identity(): VariantMap {
    return VariantMapInstance.wrap(this.native.identity)
  }
  public set identity(value: VariantMap) {
    this.native.identity = value.native
  }
  public get scene(): Scene {
    return SceneInstance.wrap(this.native.scene)
  }
  public set scene(value: Scene) {
    this.native.scene = value.native
  }
  public get controls(): Controls {
    return ControlsInstance.wrap(this.native.controls)
  }
  public set controls(value: Controls) {
    this.native.controls = value.native
  }
  public get timeStamp(): number {
    return this.native.timeStamp
  }
  public get position(): Vector3 {
    return Vector3Instance.wrap(this.native.position)
  }
  public set position(value: Vector3) {
    this.native.position = value.native
  }
  public get rotation(): Quaternion {
    return QuaternionInstance.wrap(this.native.rotation)
  }
  public set rotation(value: Quaternion) {
    this.native.rotation = value.native
  }
  public get client(): boolean {
    return this.native.client
  }
  public get connected(): boolean {
    return this.native.connected
  }
  public get connectPending(): boolean {
    return this.native.connectPending
  }
  public set connectPending(value: boolean) {
    this.native.connectPending = value
  }
  public get sceneLoaded(): boolean {
    return this.native.sceneLoaded
  }
  public get logStatistics(): boolean {
    return this.native.logStatistics
  }
  public set logStatistics(value: boolean) {
    this.native.logStatistics = value
  }
  public get address(): string {
    return this.native.address
  }
  public get port(): number {
    return this.native.port
  }
  public get roundTripTime(): number {
    return this.native.roundTripTime
  }
  public get lastHeardTime(): number {
    return this.native.lastHeardTime
  }
  public get bytesInPerSec(): number {
    return this.native.bytesInPerSec
  }
  public get bytesOutPerSec(): number {
    return this.native.bytesOutPerSec
  }
  public get packetsInPerSec(): number {
    return this.native.packetsInPerSec
  }
  public get packetsOutPerSec(): number {
    return this.native.packetsOutPerSec
  }
  public get numDownloads(): number {
    return this.native.numDownloads
  }
  public get downloadName(): string {
    return this.native.downloadName
  }
  public get downloadProgress(): number {
    return this.native.downloadProgress
  }
  public get pulseButtonMask(): number {
    return this.native.pulseButtonMask
  }
  public set pulseButtonMask(value: number) {
    this.native.pulseButtonMask = value
  }
  public SendMessage(msgID: number, reliable: boolean, inOrder: boolean, msg: VectorBuffer): void {
    const [result] = this.native.SendMessage(msgID, reliable, inOrder, msg.native)
    checkSdkReturn(result, 'Connection:SendMessage .emmylua/Connection.d.lua:51 #1', {
      kind: 'nil',
    })
  }
  public SetScene(newScene: Scene): void {
    const [result] = this.native.SetScene(newScene.native)
    checkSdkReturn(result, 'Connection:SetScene .emmylua/Connection.d.lua:81 #1', { kind: 'nil' })
  }
  public GetSceneSyncMode(): number {
    return checkSdkReturn(
      this.native.GetSceneSyncMode(),
      'Connection:GetSceneSyncMode .emmylua/Connection.d.lua:89 #1',
      { kind: 'integer' },
    )
  }
  public SetIdentity(identity: VariantMap): void {
    const [result] = this.native.SetIdentity(identity.native)
    checkSdkReturn(result, 'Connection:SetIdentity .emmylua/Connection.d.lua:93 #1', {
      kind: 'nil',
    })
  }
  public SetControls(newControls: Controls): void {
    const [result] = this.native.SetControls(newControls.native)
    checkSdkReturn(result, 'Connection:SetControls .emmylua/Connection.d.lua:97 #1', {
      kind: 'nil',
    })
  }
  public SetPosition(position: Vector3): void {
    const [result] = this.native.SetPosition(position.native)
    checkSdkReturn(result, 'Connection:SetPosition .emmylua/Connection.d.lua:101 #1', {
      kind: 'nil',
    })
  }
  public SetRotation(rotation: Quaternion): void {
    const [result] = this.native.SetRotation(rotation.native)
    checkSdkReturn(result, 'Connection:SetRotation .emmylua/Connection.d.lua:105 #1', {
      kind: 'nil',
    })
  }
  public SetConnectPending(connectPending: boolean): void {
    const [result] = this.native.SetConnectPending(connectPending)
    checkSdkReturn(result, 'Connection:SetConnectPending .emmylua/Connection.d.lua:109 #1', {
      kind: 'nil',
    })
  }
  public SetLogStatistics(enable: boolean): void {
    const [result] = this.native.SetLogStatistics(enable)
    checkSdkReturn(result, 'Connection:SetLogStatistics .emmylua/Connection.d.lua:113 #1', {
      kind: 'nil',
    })
  }
  public Disconnect(...options: [waitMSec?: number]): void {
    const [result] = this.native.Disconnect(...options)
    checkSdkReturn(result, 'Connection:Disconnect .emmylua/Connection.d.lua:117 #1', {
      kind: 'nil',
    })
  }
  public SendPackageToClient(packageValue: PackageFile): void {
    const [result] = this.native.SendPackageToClient(packageValue.native)
    checkSdkReturn(result, 'Connection:SendPackageToClient .emmylua/Connection.d.lua:121 #1', {
      kind: 'nil',
    })
  }
  public SetPulseButtonMask(mask: number): void {
    const [result] = this.native.SetPulseButtonMask(mask)
    checkSdkReturn(result, 'Connection:SetPulseButtonMask .emmylua/Connection.d.lua:125 #1', {
      kind: 'nil',
    })
  }
  public GetPulseButtonMask(): number {
    return checkSdkReturn(
      this.native.GetPulseButtonMask(),
      'Connection:GetPulseButtonMask .emmylua/Connection.d.lua:128 #1',
      { kind: 'integer' },
    )
  }
  public GetIdentity(): VariantMap {
    return VariantMapInstance.wrap(
      checkSdkReturn(
        this.native.GetIdentity(),
        'Connection:GetIdentity .emmylua/Connection.d.lua:131 #1',
        { kind: 'VariantMap', classes: ['VariantMap'] },
      ),
    )
  }
  public GetScene(): Scene {
    return SceneInstance.wrap(
      checkSdkReturn(
        this.native.GetScene(),
        'Connection:GetScene .emmylua/Connection.d.lua:134 #1',
        { kind: 'Scene', classes: ['Scene'] },
      ),
    )
  }
  public GetControls(): Controls {
    return ControlsInstance.wrap(
      checkSdkReturn(
        this.native.GetControls(),
        'Connection:GetControls .emmylua/Connection.d.lua:137 #1',
        { kind: 'Controls', classes: ['Controls'] },
      ),
    )
  }
  public GetTimeStamp(): number {
    return checkSdkReturn(
      this.native.GetTimeStamp(),
      'Connection:GetTimeStamp .emmylua/Connection.d.lua:140 #1',
      { kind: 'number' },
    )
  }
  public GetPosition(): Vector3 {
    return Vector3Instance.wrap(
      checkSdkReturn(
        this.native.GetPosition(),
        'Connection:GetPosition .emmylua/Connection.d.lua:143 #1',
        { kind: 'Vector3', classes: ['Vector3'] },
      ),
    )
  }
  public GetRotation(): Quaternion {
    return QuaternionInstance.wrap(
      checkSdkReturn(
        this.native.GetRotation(),
        'Connection:GetRotation .emmylua/Connection.d.lua:146 #1',
        { kind: 'Quaternion', classes: ['Quaternion'] },
      ),
    )
  }
  public IsClient(): boolean {
    return checkSdkReturn(
      this.native.IsClient(),
      'Connection:IsClient .emmylua/Connection.d.lua:149 #1',
      { kind: 'boolean' },
    )
  }
  public IsConnected(): boolean {
    return checkSdkReturn(
      this.native.IsConnected(),
      'Connection:IsConnected .emmylua/Connection.d.lua:152 #1',
      { kind: 'boolean' },
    )
  }
  public IsConnectPending(): boolean {
    return checkSdkReturn(
      this.native.IsConnectPending(),
      'Connection:IsConnectPending .emmylua/Connection.d.lua:155 #1',
      { kind: 'boolean' },
    )
  }
  public IsSceneLoaded(): boolean {
    return checkSdkReturn(
      this.native.IsSceneLoaded(),
      'Connection:IsSceneLoaded .emmylua/Connection.d.lua:158 #1',
      { kind: 'boolean' },
    )
  }
  public GetLogStatistics(): boolean {
    return checkSdkReturn(
      this.native.GetLogStatistics(),
      'Connection:GetLogStatistics .emmylua/Connection.d.lua:161 #1',
      { kind: 'boolean' },
    )
  }
  public GetAddress(): string {
    return checkSdkReturn(
      this.native.GetAddress(),
      'Connection:GetAddress .emmylua/Connection.d.lua:164 #1',
      { kind: 'string' },
    )
  }
  public GetPort(): number {
    return checkSdkReturn(
      this.native.GetPort(),
      'Connection:GetPort .emmylua/Connection.d.lua:167 #1',
      { kind: 'integer' },
    )
  }
  public GetRoundTripTime(): number {
    return checkSdkReturn(
      this.native.GetRoundTripTime(),
      'Connection:GetRoundTripTime .emmylua/Connection.d.lua:170 #1',
      { kind: 'number' },
    )
  }
  public GetLastHeardTime(): number {
    return checkSdkReturn(
      this.native.GetLastHeardTime(),
      'Connection:GetLastHeardTime .emmylua/Connection.d.lua:173 #1',
      { kind: 'number' },
    )
  }
  public GetBytesInPerSec(): number {
    return checkSdkReturn(
      this.native.GetBytesInPerSec(),
      'Connection:GetBytesInPerSec .emmylua/Connection.d.lua:176 #1',
      { kind: 'number' },
    )
  }
  public GetBytesOutPerSec(): number {
    return checkSdkReturn(
      this.native.GetBytesOutPerSec(),
      'Connection:GetBytesOutPerSec .emmylua/Connection.d.lua:179 #1',
      { kind: 'number' },
    )
  }
  public GetPacketsInPerSec(): number {
    return checkSdkReturn(
      this.native.GetPacketsInPerSec(),
      'Connection:GetPacketsInPerSec .emmylua/Connection.d.lua:182 #1',
      { kind: 'number' },
    )
  }
  public GetPacketsOutPerSec(): number {
    return checkSdkReturn(
      this.native.GetPacketsOutPerSec(),
      'Connection:GetPacketsOutPerSec .emmylua/Connection.d.lua:185 #1',
      { kind: 'number' },
    )
  }
  public ToString(): string {
    return checkSdkReturn(
      this.native.ToString(),
      'Connection:ToString .emmylua/Connection.d.lua:188 #1',
      { kind: 'string' },
    )
  }
  public GetNumDownloads(): number {
    return checkSdkReturn(
      this.native.GetNumDownloads(),
      'Connection:GetNumDownloads .emmylua/Connection.d.lua:191 #1',
      { kind: 'integer' },
    )
  }
  public GetDownloadName(): string {
    return checkSdkReturn(
      this.native.GetDownloadName(),
      'Connection:GetDownloadName .emmylua/Connection.d.lua:194 #1',
      { kind: 'string' },
    )
  }
  public GetDownloadProgress(): number {
    return checkSdkReturn(
      this.native.GetDownloadProgress(),
      'Connection:GetDownloadProgress .emmylua/Connection.d.lua:197 #1',
      { kind: 'number' },
    )
  }
  public SendRemoteEvent(...args: [eventType: string, inOrder: boolean]): void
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

  public SendRemoteEventByNode(...args: [node: Node, eventType: string, inOrder: boolean]): void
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

  public SetSceneByMode(newScene: Scene, mode: number): void {
    const [result] = this.native.SetScene(newScene.native, mode)
    checkSdkReturn(result, 'Connection:SetScene .emmylua/Connection.d.lua:86 #1', { kind: 'nil' })
  }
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
export type Connection = ConnectionInstance

/**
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
  public get buttons(): number {
    return this.native.buttons
  }
  public get yaw(): number {
    return this.native.yaw
  }
  public get pitch(): number {
    return this.native.pitch
  }
  public get extraData(): VariantMap {
    return VariantMapInstance.wrap(this.native.extraData)
  }
  public Reset(): void {
    const [result] = this.native.Reset()
    checkSdkReturn(result, 'Controls:Reset .emmylua/Controls.d.lua:16 #1', {
      kind: 'nil',
    })
  }
  public Set(buttons: number, ...options: [down?: boolean]): void {
    const [result] = this.native.Set(buttons, ...options)
    checkSdkReturn(result, 'Controls:Set .emmylua/Controls.d.lua:21 #1', { kind: 'nil' })
  }
  public IsDown(button: number): boolean {
    return checkSdkReturn(
      this.native.IsDown(button),
      'Controls:IsDown .emmylua/Controls.d.lua:25 #1',
      { kind: 'boolean' },
    )
  }
  public IsPressed(button: number, previousControls: Controls): boolean {
    return checkSdkReturn(
      this.native.IsPressed(button, previousControls.native),
      'Controls:IsPressed .emmylua/Controls.d.lua:30 #1',
      { kind: 'boolean' },
    )
  }
  public static new(): Controls {
    return ControlsInstance.wrap(
      checkSdkReturn(Raw.Controls.new(), 'Controls.new .emmylua/Controls.d.lua:13 #1', {
        kind: 'Controls',
        classes: ['Controls'],
      }),
    )
  }
}
export type Controls = ControlsInstance
export function Controls(): Controls {
  return ControlsInstance.wrap(
    checkSdkReturn(Raw.Controls(), 'Controls .emmylua/Controls.d.lua:6 #1', {
      kind: 'Controls',
      classes: ['Controls'],
    }),
  )
}

/**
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
  public get pooling(): boolean {
    return this.native.pooling
  }
  public get poolSize(): number {
    return this.native.poolSize
  }
  public set poolSize(value: number) {
    this.native.poolSize = value
  }
  public Connect(connectionString: string): DbConnection {
    return DbConnectionInstance.wrap(
      checkSdkReturn(
        this.native.Connect(connectionString),
        'Database:Connect .emmylua/Database.d.lua:19 #1',
        { kind: 'DbConnection', classes: ['DbConnection'] },
      ),
    )
  }
  public Disconnect(connection: DbConnection): void {
    const [result] = this.native.Disconnect(connection.native)
    checkSdkReturn(result, 'Database:Disconnect .emmylua/Database.d.lua:23 #1', { kind: 'nil' })
  }
  public IsPooling(): boolean {
    return checkSdkReturn(
      this.native.IsPooling(),
      'Database:IsPooling .emmylua/Database.d.lua:26 #1',
      { kind: 'boolean' },
    )
  }
  public GetPoolSize(): number {
    return checkSdkReturn(
      this.native.GetPoolSize(),
      'Database:GetPoolSize .emmylua/Database.d.lua:29 #1',
      { kind: 'integer' },
    )
  }
  public SetPoolSize(poolSize: number): void {
    const [result] = this.native.SetPoolSize(poolSize)
    checkSdkReturn(result, 'Database:SetPoolSize .emmylua/Database.d.lua:33 #1', { kind: 'nil' })
  }
}
export type Database = DatabaseInstance
export const database: Database = DatabaseInstance.wrap(Raw.database)

/**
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
  public get connectionString(): string {
    return this.native.connectionString
  }
  public get connected(): boolean {
    return this.native.connected
  }
  public Finalize(): void {
    const [result] = this.native.Finalize()
    checkSdkReturn(result, 'DbConnection:Finalize .emmylua/DbConnection.d.lua:10 #1', {
      kind: 'nil',
    })
  }
  public Execute(sql: string, ...options: [useCursorEvent?: boolean]): DbResult {
    return DbResultInstance.wrap(
      checkSdkReturn(
        this.native.Execute(sql, ...options),
        'DbConnection:Execute .emmylua/DbConnection.d.lua:15 #1',
        { kind: 'DbResult', classes: ['DbResult'] },
      ),
    )
  }
  public GetConnectionString(): string {
    return checkSdkReturn(
      this.native.GetConnectionString(),
      'DbConnection:GetConnectionString .emmylua/DbConnection.d.lua:18 #1',
      { kind: 'string' },
    )
  }
  public IsConnected(): boolean {
    return checkSdkReturn(
      this.native.IsConnected(),
      'DbConnection:IsConnected .emmylua/DbConnection.d.lua:21 #1',
      { kind: 'boolean' },
    )
  }
}
export type DbConnection = DbConnectionInstance

/**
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
  public get numColumns(): number {
    return this.native.numColumns
  }
  public get numRows(): number {
    return this.native.numRows
  }
  public get numAffectedRows(): number {
    return this.native.numAffectedRows
  }
  public GetNumColumns(): number {
    return checkSdkReturn(
      this.native.GetNumColumns(),
      'DbResult:GetNumColumns .emmylua/DbResult.d.lua:11 #1',
      { kind: 'integer' },
    )
  }
  public GetNumRows(): number {
    return checkSdkReturn(
      this.native.GetNumRows(),
      'DbResult:GetNumRows .emmylua/DbResult.d.lua:14 #1',
      { kind: 'integer' },
    )
  }
  public GetNumAffectedRows(): number {
    return checkSdkReturn(
      this.native.GetNumAffectedRows(),
      'DbResult:GetNumAffectedRows .emmylua/DbResult.d.lua:17 #1',
      { kind: 'integer' },
    )
  }
}
export type DbResult = DbResultInstance

/**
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
  public get defaultStyle(): XMLFile {
    return XMLFileInstance.wrap(this.native.defaultStyle)
  }
  public set defaultStyle(value: XMLFile) {
    this.native.defaultStyle = value.native
  }
  public get statsText(): Text {
    return TextInstance.wrap(this.native.statsText)
  }
  public get modeText(): Text {
    return TextInstance.wrap(this.native.modeText)
  }
  public get profilerText(): Text {
    return TextInstance.wrap(this.native.profilerText)
  }
  public get mode(): number {
    return this.native.mode
  }
  public set mode(value: number) {
    this.native.mode = value
  }
  public get profilerMaxDepth(): number {
    return this.native.profilerMaxDepth
  }
  public set profilerMaxDepth(value: number) {
    this.native.profilerMaxDepth = value
  }
  public get profilerInterval(): number {
    return this.native.profilerInterval
  }
  public set profilerInterval(value: number) {
    this.native.profilerInterval = value
  }
  public get useRendererStats(): boolean {
    return this.native.useRendererStats
  }
  public set useRendererStats(value: boolean) {
    this.native.useRendererStats = value
  }
  public Update(): void {
    const [result] = this.native.Update()
    checkSdkReturn(result, 'DebugHud:Update .emmylua/DebugHud.d.lua:16 #1', {
      kind: 'nil',
    })
  }
  public SetDefaultStyle(style: XMLFile): void {
    const [result] = this.native.SetDefaultStyle(style.native)
    checkSdkReturn(result, 'DebugHud:SetDefaultStyle .emmylua/DebugHud.d.lua:20 #1', {
      kind: 'nil',
    })
  }
  public SetMode(mode: number): void {
    const [result] = this.native.SetMode(mode)
    checkSdkReturn(result, 'DebugHud:SetMode .emmylua/DebugHud.d.lua:24 #1', {
      kind: 'nil',
    })
  }
  public SetProfilerMaxDepth(depth: number): void {
    const [result] = this.native.SetProfilerMaxDepth(depth)
    checkSdkReturn(result, 'DebugHud:SetProfilerMaxDepth .emmylua/DebugHud.d.lua:28 #1', {
      kind: 'nil',
    })
  }
  public SetProfilerInterval(interval: number): void {
    const [result] = this.native.SetProfilerInterval(interval)
    checkSdkReturn(result, 'DebugHud:SetProfilerInterval .emmylua/DebugHud.d.lua:32 #1', {
      kind: 'nil',
    })
  }
  public SetUseRendererStats(enable: boolean): void {
    const [result] = this.native.SetUseRendererStats(enable)
    checkSdkReturn(result, 'DebugHud:SetUseRendererStats .emmylua/DebugHud.d.lua:36 #1', {
      kind: 'nil',
    })
  }
  public Toggle(mode: number): void {
    const [result] = this.native.Toggle(mode)
    checkSdkReturn(result, 'DebugHud:Toggle .emmylua/DebugHud.d.lua:40 #1', {
      kind: 'nil',
    })
  }
  public ToggleAll(): void {
    const [result] = this.native.ToggleAll()
    checkSdkReturn(result, 'DebugHud:ToggleAll .emmylua/DebugHud.d.lua:43 #1', {
      kind: 'nil',
    })
  }
  public GetDefaultStyle(): XMLFile {
    return XMLFileInstance.wrap(
      checkSdkReturn(
        this.native.GetDefaultStyle(),
        'DebugHud:GetDefaultStyle .emmylua/DebugHud.d.lua:46 #1',
        { kind: 'XMLFile', classes: ['XMLFile'] },
      ),
    )
  }
  public GetStatsText(): Text {
    return TextInstance.wrap(
      checkSdkReturn(
        this.native.GetStatsText(),
        'DebugHud:GetStatsText .emmylua/DebugHud.d.lua:49 #1',
        { kind: 'Text', classes: ['Text'] },
      ),
    )
  }
  public GetModeText(): Text {
    return TextInstance.wrap(
      checkSdkReturn(
        this.native.GetModeText(),
        'DebugHud:GetModeText .emmylua/DebugHud.d.lua:52 #1',
        { kind: 'Text', classes: ['Text'] },
      ),
    )
  }
  public GetProfilerText(): Text {
    return TextInstance.wrap(
      checkSdkReturn(
        this.native.GetProfilerText(),
        'DebugHud:GetProfilerText .emmylua/DebugHud.d.lua:55 #1',
        { kind: 'Text', classes: ['Text'] },
      ),
    )
  }
  public GetMode(): number {
    return checkSdkReturn(this.native.GetMode(), 'DebugHud:GetMode .emmylua/DebugHud.d.lua:58 #1', {
      kind: 'integer',
    })
  }
  public GetProfilerMaxDepth(): number {
    return checkSdkReturn(
      this.native.GetProfilerMaxDepth(),
      'DebugHud:GetProfilerMaxDepth .emmylua/DebugHud.d.lua:61 #1',
      { kind: 'integer' },
    )
  }
  public GetProfilerInterval(): number {
    return checkSdkReturn(
      this.native.GetProfilerInterval(),
      'DebugHud:GetProfilerInterval .emmylua/DebugHud.d.lua:64 #1',
      { kind: 'number' },
    )
  }
  public GetUseRendererStats(): boolean {
    return checkSdkReturn(
      this.native.GetUseRendererStats(),
      'DebugHud:GetUseRendererStats .emmylua/DebugHud.d.lua:67 #1',
      { kind: 'boolean' },
    )
  }
  public SetAppStats(label: string, stats: string): void {
    const [result] = this.native.SetAppStats(label, stats)
    checkSdkReturn(result, 'DebugHud:SetAppStats .emmylua/DebugHud.d.lua:77 #1', { kind: 'nil' })
  }
  public SetVariantStats(label: string, stats: ApiResources.Variant): void {
    const [result] = this.native.SetAppStats(label, stats.native)
    checkSdkReturn(result, 'DebugHud:SetAppStats .emmylua/DebugHud.d.lua:72 #1', { kind: 'nil' })
  }
  public ResetAppStats(label: string): boolean {
    return checkSdkReturn(
      this.native.ResetAppStats(label),
      'DebugHud:ResetAppStats .emmylua/DebugHud.d.lua:81 #1',
      { kind: 'boolean' },
    )
  }
  public ClearAppStats(): void {
    const [result] = this.native.ClearAppStats()
    checkSdkReturn(result, 'DebugHud:ClearAppStats .emmylua/DebugHud.d.lua:84 #1', { kind: 'nil' })
  }
}
export type DebugHud = DebugHudInstance
export const debugHud: DebugHud = DebugHudInstance.wrap(Raw.debugHud)

/**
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
  public get concurrency(): number {
    return this.native.concurrency
  }
  public set concurrency(value: number) {
    this.native.concurrency = value
  }
  public get maxRetry(): number {
    return this.native.maxRetry
  }
  public set maxRetry(value: number) {
    this.native.maxRetry = value
  }
  public get timeout(): number {
    return this.native.timeout
  }
  public set timeout(value: number) {
    this.native.timeout = value
  }
  public get defaultDirectory(): string {
    return this.native.defaultDirectory
  }
  public get compressionEnabled(): boolean {
    return this.native.compressionEnabled
  }
  public set compressionEnabled(value: boolean) {
    this.native.compressionEnabled = value
  }
  public get activeCount(): number {
    return this.native.activeCount
  }
  public get pendingCount(): number {
    return this.native.pendingCount
  }
  public SetConcurrency(count: number): void {
    const [result] = this.native.SetConcurrency(count)
    checkSdkReturn(result, 'DownloadManager:SetConcurrency .emmylua/DownloadManager.d.lua:59 #1', {
      kind: 'nil',
    })
  }
  public GetConcurrency(): number {
    return checkSdkReturn(
      this.native.GetConcurrency(),
      'DownloadManager:GetConcurrency .emmylua/DownloadManager.d.lua:63 #1',
      { kind: 'integer' },
    )
  }
  public SetMaxRetry(count: number): void {
    const [result] = this.native.SetMaxRetry(count)
    checkSdkReturn(result, 'DownloadManager:SetMaxRetry .emmylua/DownloadManager.d.lua:68 #1', {
      kind: 'nil',
    })
  }
  public GetMaxRetry(): number {
    return checkSdkReturn(
      this.native.GetMaxRetry(),
      'DownloadManager:GetMaxRetry .emmylua/DownloadManager.d.lua:72 #1',
      { kind: 'integer' },
    )
  }
  public SetTimeout(ms: number): void {
    const [result] = this.native.SetTimeout(ms)
    checkSdkReturn(result, 'DownloadManager:SetTimeout .emmylua/DownloadManager.d.lua:77 #1', {
      kind: 'nil',
    })
  }
  public GetTimeout(): number {
    return checkSdkReturn(
      this.native.GetTimeout(),
      'DownloadManager:GetTimeout .emmylua/DownloadManager.d.lua:81 #1',
      { kind: 'integer' },
    )
  }
  public GetDefaultDirectory(): string {
    return checkSdkReturn(
      this.native.GetDefaultDirectory(),
      'DownloadManager:GetDefaultDirectory .emmylua/DownloadManager.d.lua:85 #1',
      { kind: 'string' },
    )
  }
  public SetCompressionEnabled(enabled: boolean): void {
    const [result] = this.native.SetCompressionEnabled(enabled)
    checkSdkReturn(
      result,
      'DownloadManager:SetCompressionEnabled .emmylua/DownloadManager.d.lua:92 #1',
      { kind: 'nil' },
    )
  }
  public GetCompressionEnabled(): boolean {
    return checkSdkReturn(
      this.native.GetCompressionEnabled(),
      'DownloadManager:GetCompressionEnabled .emmylua/DownloadManager.d.lua:96 #1',
      { kind: 'boolean' },
    )
  }
  public SetStreamThreshold(bytes: number): void {
    const [result] = this.native.SetStreamThreshold(bytes)
    checkSdkReturn(
      result,
      'DownloadManager:SetStreamThreshold .emmylua/DownloadManager.d.lua:102 #1',
      { kind: 'nil' },
    )
  }
  public GetStreamThreshold(): number {
    return checkSdkReturn(
      this.native.GetStreamThreshold(),
      'DownloadManager:GetStreamThreshold .emmylua/DownloadManager.d.lua:106 #1',
      { kind: 'integer' },
    )
  }
  public CanResolve(resourcePath: string): boolean {
    return checkSdkReturn(
      this.native.CanResolve(resourcePath),
      'DownloadManager:CanResolve .emmylua/DownloadManager.d.lua:111 #1',
      { kind: 'boolean' },
    )
  }
  public DownloadResource(resourcePath: string): void {
    const [result] = this.native.DownloadResource(resourcePath)
    checkSdkReturn(
      result,
      'DownloadManager:DownloadResource .emmylua/DownloadManager.d.lua:116 #1',
      { kind: 'nil' },
    )
  }
  public CancelResourceTask(resourcePath: string): boolean {
    return checkSdkReturn(
      this.native.CancelResourceTask(resourcePath),
      'DownloadManager:CancelResourceTask .emmylua/DownloadManager.d.lua:126 #1',
      { kind: 'boolean' },
    )
  }
  public CancelGroup(groupId: number): void {
    const [result] = this.native.CancelGroup(groupId)
    checkSdkReturn(result, 'DownloadManager:CancelGroup .emmylua/DownloadManager.d.lua:131 #1', {
      kind: 'nil',
    })
  }
  public CancelAll(): void {
    const [result] = this.native.CancelAll()
    checkSdkReturn(result, 'DownloadManager:CancelAll .emmylua/DownloadManager.d.lua:135 #1', {
      kind: 'nil',
    })
  }
  public GetResourceTaskState(resourcePath: string): number {
    return checkSdkReturn(
      this.native.GetResourceTaskState(resourcePath),
      'DownloadManager:GetResourceTaskState .emmylua/DownloadManager.d.lua:140 #1',
      { kind: 'integer' },
    )
  }
  public GetActiveCount(): number {
    return checkSdkReturn(
      this.native.GetActiveCount(),
      'DownloadManager:GetActiveCount .emmylua/DownloadManager.d.lua:144 #1',
      { kind: 'integer' },
    )
  }
  public GetPendingCount(): number {
    return checkSdkReturn(
      this.native.GetPendingCount(),
      'DownloadManager:GetPendingCount .emmylua/DownloadManager.d.lua:148 #1',
      { kind: 'integer' },
    )
  }
  public SetDownloadObserver(): void {
    const [result] = this.native.SetDownloadObserver()
    checkSdkReturn(
      result,
      'DownloadManager:SetDownloadObserver .emmylua/DownloadManager.d.lua:153 #1',
      { kind: 'nil' },
    )
  }
  public ClearDownloadObserver(): void {
    const [result] = this.native.ClearDownloadObserver()
    checkSdkReturn(
      result,
      'DownloadManager:ClearDownloadObserver .emmylua/DownloadManager.d.lua:157 #1',
      { kind: 'nil' },
    )
  }
  public DownloadResources(resourcePaths: ReadonlyArray<string>): number {
    return checkSdkReturn(
      this.native.DownloadResources(resourcePaths),
      'DownloadManager:DownloadResources .emmylua/DownloadManager.d.lua:121 #1',
      { kind: 'integer' },
    )
  }
}
export type DownloadManager = DownloadManagerInstance

/**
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
  public get state(): number {
    return this.native.state
  }
  public get errorMessage(): string {
    return this.native.errorMessage
  }
  public get downloadedBytes(): number {
    return this.native.downloadedBytes
  }
  public get totalBytes(): number {
    return this.native.totalBytes
  }
  public IsSuccess(): boolean {
    return checkSdkReturn(
      this.native.IsSuccess(),
      'DownloadTask:IsSuccess .emmylua/DownloadManager.d.lua:39 #1',
      { kind: 'boolean' },
    )
  }
  public IsFailed(): boolean {
    return checkSdkReturn(
      this.native.IsFailed(),
      'DownloadTask:IsFailed .emmylua/DownloadManager.d.lua:43 #1',
      { kind: 'boolean' },
    )
  }
}
export type DownloadTask = DownloadTaskInstance

/**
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
  public get defaultStyle(): XMLFile {
    return XMLFileInstance.wrap(this.native.defaultStyle)
  }
  public set defaultStyle(value: XMLFile) {
    this.native.defaultStyle = value.native
  }
  public get titleText(): Text {
    return TextInstance.wrap(this.native.titleText)
  }
  public get title(): string {
    return this.native.title
  }
  public set title(value: string) {
    this.native.title = value
  }
  public get path(): string {
    return this.native.path
  }
  public set path(value: string) {
    this.native.path = value
  }
  public get fileName(): string {
    return this.native.fileName
  }
  public set fileName(value: string) {
    this.native.fileName = value
  }
  public get filter(): string {
    return this.native.filter
  }
  public get filterIndex(): number {
    return this.native.filterIndex
  }
  public get directoryMode(): boolean {
    return this.native.directoryMode
  }
  public set directoryMode(value: boolean) {
    this.native.directoryMode = value
  }
  public SetDefaultStyle(style: XMLFile): void {
    const [result] = this.native.SetDefaultStyle(style.native)
    checkSdkReturn(result, 'FileSelector:SetDefaultStyle .emmylua/FileSelector.d.lua:35 #1', {
      kind: 'nil',
    })
  }
  public SetTitle(text: string): void {
    const [result] = this.native.SetTitle(text)
    checkSdkReturn(result, 'FileSelector:SetTitle .emmylua/FileSelector.d.lua:39 #1', {
      kind: 'nil',
    })
  }
  public SetButtonTexts(okText: string, cancelText: string): void {
    const [result] = this.native.SetButtonTexts(okText, cancelText)
    checkSdkReturn(result, 'FileSelector:SetButtonTexts .emmylua/FileSelector.d.lua:44 #1', {
      kind: 'nil',
    })
  }
  public SetPath(path: string): void {
    const [result] = this.native.SetPath(path)
    checkSdkReturn(result, 'FileSelector:SetPath .emmylua/FileSelector.d.lua:48 #1', {
      kind: 'nil',
    })
  }
  public SetFileName(fileName: string): void {
    const [result] = this.native.SetFileName(fileName)
    checkSdkReturn(result, 'FileSelector:SetFileName .emmylua/FileSelector.d.lua:52 #1', {
      kind: 'nil',
    })
  }
  public SetFilters(filters: ReadonlyArray<string>, defaultIndex: number): void {
    const [result] = this.native.SetFilters(filters, defaultIndex)
    checkSdkReturn(result, 'FileSelector:SetFilters .emmylua/FileSelector.d.lua:57 #1', {
      kind: 'nil',
    })
  }
  public SetDirectoryMode(enable: boolean): void {
    const [result] = this.native.SetDirectoryMode(enable)
    checkSdkReturn(result, 'FileSelector:SetDirectoryMode .emmylua/FileSelector.d.lua:61 #1', {
      kind: 'nil',
    })
  }
  public UpdateElements(): void {
    const [result] = this.native.UpdateElements()
    checkSdkReturn(result, 'FileSelector:UpdateElements .emmylua/FileSelector.d.lua:64 #1', {
      kind: 'nil',
    })
  }
  public GetDefaultStyle(): XMLFile {
    return XMLFileInstance.wrap(
      checkSdkReturn(
        this.native.GetDefaultStyle(),
        'FileSelector:GetDefaultStyle .emmylua/FileSelector.d.lua:67 #1',
        { kind: 'XMLFile', classes: ['XMLFile'] },
      ),
    )
  }
  public GetTitleText(): Text {
    return TextInstance.wrap(
      checkSdkReturn(
        this.native.GetTitleText(),
        'FileSelector:GetTitleText .emmylua/FileSelector.d.lua:73 #1',
        { kind: 'Text', classes: ['Text'] },
      ),
    )
  }
  public GetTitle(): string {
    return checkSdkReturn(
      this.native.GetTitle(),
      'FileSelector:GetTitle .emmylua/FileSelector.d.lua:97 #1',
      { kind: 'string' },
    )
  }
  public GetPath(): string {
    return checkSdkReturn(
      this.native.GetPath(),
      'FileSelector:GetPath .emmylua/FileSelector.d.lua:100 #1',
      { kind: 'string' },
    )
  }
  public GetFileName(): string {
    return checkSdkReturn(
      this.native.GetFileName(),
      'FileSelector:GetFileName .emmylua/FileSelector.d.lua:103 #1',
      { kind: 'string' },
    )
  }
  public GetFilter(): string {
    return checkSdkReturn(
      this.native.GetFilter(),
      'FileSelector:GetFilter .emmylua/FileSelector.d.lua:106 #1',
      { kind: 'string' },
    )
  }
  public GetFilterIndex(): number {
    return checkSdkReturn(
      this.native.GetFilterIndex(),
      'FileSelector:GetFilterIndex .emmylua/FileSelector.d.lua:109 #1',
      { kind: 'integer' },
    )
  }
  public GetDirectoryMode(): boolean {
    return checkSdkReturn(
      this.native.GetDirectoryMode(),
      'FileSelector:GetDirectoryMode .emmylua/FileSelector.d.lua:112 #1',
      { kind: 'boolean' },
    )
  }
  public static new(): FileSelector {
    return FileSelectorInstance.wrap(
      checkSdkReturn(Raw.FileSelector.new(), 'FileSelector.new .emmylua/FileSelector.d.lua:31 #1', {
        kind: 'FileSelector',
        classes: ['FileSelector'],
      }),
    )
  }
  public get window(): Window {
    return WindowInstance.wrap(this.native.window)
  }

  public get fileList(): ListView {
    return ListViewInstance.wrap(this.native.fileList)
  }

  public get pathEdit(): LineEdit {
    return LineEditInstance.wrap(this.native.pathEdit)
  }

  public get fileNameEdit(): LineEdit {
    return LineEditInstance.wrap(this.native.fileNameEdit)
  }

  public get filterList(): DropDownList {
    return DropDownListInstance.wrap(this.native.filterList)
  }

  public get okButton(): Button {
    return ButtonInstance.wrap(this.native.okButton)
  }

  public get cancelButton(): Button {
    return ButtonInstance.wrap(this.native.cancelButton)
  }

  public get closeButton(): Button {
    return ButtonInstance.wrap(this.native.closeButton)
  }

  public GetWindow(): Window {
    return WindowInstance.wrap(
      checkSdkReturn(
        this.native.GetWindow(),
        'FileSelector:GetWindow .emmylua/FileSelector.d.lua:70 #1',
        { kind: 'Window', classes: ['Window', 'View3D'] },
      ),
    )
  }

  public GetFileList(): ListView {
    return ListViewInstance.wrap(
      checkSdkReturn(
        this.native.GetFileList(),
        'FileSelector:GetFileList .emmylua/FileSelector.d.lua:76 #1',
        { kind: 'ListView', classes: ['ListView'] },
      ),
    )
  }

  public GetPathEdit(): LineEdit {
    return LineEditInstance.wrap(
      checkSdkReturn(
        this.native.GetPathEdit(),
        'FileSelector:GetPathEdit .emmylua/FileSelector.d.lua:79 #1',
        { kind: 'LineEdit', classes: ['LineEdit'] },
      ),
    )
  }

  public GetFileNameEdit(): LineEdit {
    return LineEditInstance.wrap(
      checkSdkReturn(
        this.native.GetFileNameEdit(),
        'FileSelector:GetFileNameEdit .emmylua/FileSelector.d.lua:82 #1',
        { kind: 'LineEdit', classes: ['LineEdit'] },
      ),
    )
  }

  public GetFilterList(): DropDownList {
    return DropDownListInstance.wrap(
      checkSdkReturn(
        this.native.GetFilterList(),
        'FileSelector:GetFilterList .emmylua/FileSelector.d.lua:85 #1',
        { kind: 'DropDownList', classes: ['DropDownList'] },
      ),
    )
  }

  public GetOKButton(): Button {
    return ButtonInstance.wrap(
      checkSdkReturn(
        this.native.GetOKButton(),
        'FileSelector:GetOKButton .emmylua/FileSelector.d.lua:88 #1',
        { kind: 'Button', classes: ['Button', 'DropDownList', 'Menu'] },
      ),
    )
  }

  public GetCancelButton(): Button {
    return ButtonInstance.wrap(
      checkSdkReturn(
        this.native.GetCancelButton(),
        'FileSelector:GetCancelButton .emmylua/FileSelector.d.lua:91 #1',
        { kind: 'Button', classes: ['Button', 'DropDownList', 'Menu'] },
      ),
    )
  }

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
export type FileSelector = FileSelectorInstance
export function FileSelector(): FileSelector {
  return FileSelectorInstance.wrap(
    checkSdkReturn(Raw.FileSelector(), 'FileSelector .emmylua/FileSelector.d.lua:12 #1', {
      kind: 'FileSelector',
      classes: ['FileSelector'],
    }),
  )
}

/**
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
  public SetUrl(url: string): HttpClient {
    return HttpClientInstance.wrap(
      checkSdkReturn(this.native.SetUrl(url), 'HttpClient:SetUrl .emmylua/HttpClient.d.lua:23 #1', {
        kind: 'HttpClient',
        classes: ['HttpClient'],
      }),
    )
  }
  public SetMethod(method: number): HttpClient {
    return HttpClientInstance.wrap(
      checkSdkReturn(
        this.native.SetMethod(method),
        'HttpClient:SetMethod .emmylua/HttpClient.d.lua:27 #1',
        { kind: 'HttpClient', classes: ['HttpClient'] },
      ),
    )
  }
  public AddQuery(key: string, value: string): HttpClient {
    return HttpClientInstance.wrap(
      checkSdkReturn(
        this.native.AddQuery(key, value),
        'HttpClient:AddQuery .emmylua/HttpClient.d.lua:32 #1',
        { kind: 'HttpClient', classes: ['HttpClient'] },
      ),
    )
  }
  public AddHeader(key: string, value: string): HttpClient {
    return HttpClientInstance.wrap(
      checkSdkReturn(
        this.native.AddHeader(key, value),
        'HttpClient:AddHeader .emmylua/HttpClient.d.lua:37 #1',
        { kind: 'HttpClient', classes: ['HttpClient'] },
      ),
    )
  }
  public SetBody(data: string): HttpClient {
    return HttpClientInstance.wrap(
      checkSdkReturn(
        this.native.SetBody(data),
        'HttpClient:SetBody .emmylua/HttpClient.d.lua:41 #1',
        { kind: 'HttpClient', classes: ['HttpClient'] },
      ),
    )
  }
  public SetContentType(contentType: string): HttpClient {
    return HttpClientInstance.wrap(
      checkSdkReturn(
        this.native.SetContentType(contentType),
        'HttpClient:SetContentType .emmylua/HttpClient.d.lua:45 #1',
        { kind: 'HttpClient', classes: ['HttpClient'] },
      ),
    )
  }
  public SetTimeout(msecs: number): HttpClient {
    return HttpClientInstance.wrap(
      checkSdkReturn(
        this.native.SetTimeout(msecs),
        'HttpClient:SetTimeout .emmylua/HttpClient.d.lua:49 #1',
        { kind: 'HttpClient', classes: ['HttpClient'] },
      ),
    )
  }
  public Send(): void {
    const [result] = this.native.Send()
    checkSdkReturn(result, 'HttpClient:Send .emmylua/HttpClient.d.lua:64 #1', {
      kind: 'nil',
    })
  }
  public Cancel(): void {
    const [result] = this.native.Cancel()
    checkSdkReturn(result, 'HttpClient:Cancel .emmylua/HttpClient.d.lua:67 #1', {
      kind: 'nil',
    })
  }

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
export type HttpClient = HttpClientInstance

/**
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
  public get activeRequestCount(): number {
    return this.native.activeRequestCount
  }
  public Create(): HttpClient {
    return HttpClientInstance.wrap(
      checkSdkReturn(this.native.Create(), 'HttpManager:Create .emmylua/HttpManager.d.lua:9 #1', {
        kind: 'HttpClient',
        classes: ['HttpClient'],
      }),
    )
  }
  public CancelAllRequests(): void {
    const [result] = this.native.CancelAllRequests()
    checkSdkReturn(result, 'HttpManager:CancelAllRequests .emmylua/HttpManager.d.lua:13 #1', {
      kind: 'nil',
    })
  }
  public GetActiveRequestCount(): number {
    return checkSdkReturn(
      this.native.GetActiveRequestCount(),
      'HttpManager:GetActiveRequestCount .emmylua/HttpManager.d.lua:17 #1',
      { kind: 'integer' },
    )
  }
}
export type HttpManager = HttpManagerInstance
export const http: HttpManager = HttpManagerInstance.wrap(Raw.http)

/**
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
  public get URL(): string {
    return this.native.URL
  }
  public get verb(): string {
    return this.native.verb
  }
  public get error(): string {
    return this.native.error
  }
  public get state(): number {
    return this.native.state
  }
  public get availableSize(): number {
    return this.native.availableSize
  }
  public get open(): boolean {
    return this.native.open
  }
  public GetURL(): string {
    return checkSdkReturn(
      this.native.GetURL(),
      'HttpRequest:GetURL .emmylua/HttpRequest.d.lua:26 #1',
      { kind: 'string' },
    )
  }
  public GetVerb(): string {
    return checkSdkReturn(
      this.native.GetVerb(),
      'HttpRequest:GetVerb .emmylua/HttpRequest.d.lua:29 #1',
      { kind: 'string' },
    )
  }
  public GetError(): string {
    return checkSdkReturn(
      this.native.GetError(),
      'HttpRequest:GetError .emmylua/HttpRequest.d.lua:32 #1',
      { kind: 'string' },
    )
  }
  public GetState(): number {
    return checkSdkReturn(
      this.native.GetState(),
      'HttpRequest:GetState .emmylua/HttpRequest.d.lua:35 #1',
      { kind: 'integer' },
    )
  }
  public GetAvailableSize(): number {
    return checkSdkReturn(
      this.native.GetAvailableSize(),
      'HttpRequest:GetAvailableSize .emmylua/HttpRequest.d.lua:38 #1',
      { kind: 'integer' },
    )
  }
  public IsOpen(): boolean {
    return checkSdkReturn(
      this.native.IsOpen(),
      'HttpRequest:IsOpen .emmylua/HttpRequest.d.lua:41 #1',
      { kind: 'boolean' },
    )
  }
  public Read(size: number): VectorBuffer {
    return VectorBufferInstance.wrap(
      checkSdkReturn(this.native.Read(size), 'HttpRequest:Read .emmylua/HttpRequest.d.lua:45 #1', {
        kind: 'VectorBuffer',
        classes: ['VectorBuffer'],
      }),
    )
  }
  public IsEof(): boolean {
    return checkSdkReturn(
      this.native.IsEof(),
      'HttpRequest:IsEof .emmylua/HttpRequest.d.lua:48 #1',
      { kind: 'boolean' },
    )
  }
  public ReadInt(): number {
    return checkSdkReturn(
      this.native.ReadInt(),
      'HttpRequest:ReadInt .emmylua/HttpRequest.d.lua:51 #1',
      { kind: 'integer' },
    )
  }
  public ReadShort(): number {
    return checkSdkReturn(
      this.native.ReadShort(),
      'HttpRequest:ReadShort .emmylua/HttpRequest.d.lua:54 #1',
      { kind: 'integer' },
    )
  }
  public ReadByte(): number {
    return checkSdkReturn(
      this.native.ReadByte(),
      'HttpRequest:ReadByte .emmylua/HttpRequest.d.lua:57 #1',
      { kind: 'integer' },
    )
  }
  public ReadUInt(): number {
    return checkSdkReturn(
      this.native.ReadUInt(),
      'HttpRequest:ReadUInt .emmylua/HttpRequest.d.lua:60 #1',
      { kind: 'integer' },
    )
  }
  public ReadUShort(): number {
    return checkSdkReturn(
      this.native.ReadUShort(),
      'HttpRequest:ReadUShort .emmylua/HttpRequest.d.lua:63 #1',
      { kind: 'integer' },
    )
  }
  public ReadUByte(): number {
    return checkSdkReturn(
      this.native.ReadUByte(),
      'HttpRequest:ReadUByte .emmylua/HttpRequest.d.lua:66 #1',
      { kind: 'number' },
    )
  }
  public ReadBool(): boolean {
    return checkSdkReturn(
      this.native.ReadBool(),
      'HttpRequest:ReadBool .emmylua/HttpRequest.d.lua:69 #1',
      { kind: 'boolean' },
    )
  }
  public ReadFloat(): number {
    return checkSdkReturn(
      this.native.ReadFloat(),
      'HttpRequest:ReadFloat .emmylua/HttpRequest.d.lua:72 #1',
      { kind: 'number' },
    )
  }
  public ReadDouble(): number {
    return checkSdkReturn(
      this.native.ReadDouble(),
      'HttpRequest:ReadDouble .emmylua/HttpRequest.d.lua:75 #1',
      { kind: 'number' },
    )
  }
  public ReadIntRect(): IntRect {
    return IntRectInstance.wrap(
      checkSdkReturn(
        this.native.ReadIntRect(),
        'HttpRequest:ReadIntRect .emmylua/HttpRequest.d.lua:78 #1',
        { kind: 'IntRect', classes: ['IntRect'] },
      ),
    )
  }
  public ReadIntVector2(): IntVector2 {
    return IntVector2Instance.wrap(
      checkSdkReturn(
        this.native.ReadIntVector2(),
        'HttpRequest:ReadIntVector2 .emmylua/HttpRequest.d.lua:81 #1',
        { kind: 'IntVector2', classes: ['IntVector2'] },
      ),
    )
  }
  public ReadIntVector3(): IntVector3 {
    return IntVector3Instance.wrap(
      checkSdkReturn(
        this.native.ReadIntVector3(),
        'HttpRequest:ReadIntVector3 .emmylua/HttpRequest.d.lua:84 #1',
        { kind: 'IntVector3', classes: ['IntVector3'] },
      ),
    )
  }
  public ReadRect(): Rect {
    return RectInstance.wrap(
      checkSdkReturn(
        this.native.ReadRect(),
        'HttpRequest:ReadRect .emmylua/HttpRequest.d.lua:87 #1',
        { kind: 'Rect', classes: ['Rect'] },
      ),
    )
  }
  public ReadVector2(): Vector2 {
    return Vector2Instance.wrap(
      checkSdkReturn(
        this.native.ReadVector2(),
        'HttpRequest:ReadVector2 .emmylua/HttpRequest.d.lua:90 #1',
        { kind: 'Vector2', classes: ['Vector2'] },
      ),
    )
  }
  public ReadVector3(): Vector3 {
    return Vector3Instance.wrap(
      checkSdkReturn(
        this.native.ReadVector3(),
        'HttpRequest:ReadVector3 .emmylua/HttpRequest.d.lua:93 #1',
        { kind: 'Vector3', classes: ['Vector3'] },
      ),
    )
  }
  public ReadPackedVector3(maxAbsCoord: number): Vector3 {
    return Vector3Instance.wrap(
      checkSdkReturn(
        this.native.ReadPackedVector3(maxAbsCoord),
        'HttpRequest:ReadPackedVector3 .emmylua/HttpRequest.d.lua:97 #1',
        { kind: 'Vector3', classes: ['Vector3'] },
      ),
    )
  }
  public ReadVector4(): Vector4 {
    return Vector4Instance.wrap(
      checkSdkReturn(
        this.native.ReadVector4(),
        'HttpRequest:ReadVector4 .emmylua/HttpRequest.d.lua:100 #1',
        { kind: 'Vector4', classes: ['Vector4'] },
      ),
    )
  }
  public ReadQuaternion(): Quaternion {
    return QuaternionInstance.wrap(
      checkSdkReturn(
        this.native.ReadQuaternion(),
        'HttpRequest:ReadQuaternion .emmylua/HttpRequest.d.lua:103 #1',
        { kind: 'Quaternion', classes: ['Quaternion'] },
      ),
    )
  }
  public ReadPackedQuaternion(): Quaternion {
    return QuaternionInstance.wrap(
      checkSdkReturn(
        this.native.ReadPackedQuaternion(),
        'HttpRequest:ReadPackedQuaternion .emmylua/HttpRequest.d.lua:106 #1',
        { kind: 'Quaternion', classes: ['Quaternion'] },
      ),
    )
  }
  public ReadMatrix3(): Matrix3 {
    return Matrix3Instance.wrap(
      checkSdkReturn(
        this.native.ReadMatrix3(),
        'HttpRequest:ReadMatrix3 .emmylua/HttpRequest.d.lua:109 #1',
        { kind: 'Matrix3', classes: ['Matrix3'] },
      ),
    )
  }
  public ReadMatrix3x4(): Matrix3x4 {
    return Matrix3x4Instance.wrap(
      checkSdkReturn(
        this.native.ReadMatrix3x4(),
        'HttpRequest:ReadMatrix3x4 .emmylua/HttpRequest.d.lua:112 #1',
        { kind: 'Matrix3x4', classes: ['Matrix3x4'] },
      ),
    )
  }
  public ReadMatrix4(): Matrix4 {
    return Matrix4Instance.wrap(
      checkSdkReturn(
        this.native.ReadMatrix4(),
        'HttpRequest:ReadMatrix4 .emmylua/HttpRequest.d.lua:115 #1',
        { kind: 'Matrix4', classes: ['Matrix4'] },
      ),
    )
  }
  public ReadColor(): Color {
    return ColorInstance.wrap(
      checkSdkReturn(
        this.native.ReadColor(),
        'HttpRequest:ReadColor .emmylua/HttpRequest.d.lua:118 #1',
        { kind: 'Color', classes: ['Color'] },
      ),
    )
  }
  public ReadBoundingBox(): BoundingBox {
    return BoundingBoxInstance.wrap(
      checkSdkReturn(
        this.native.ReadBoundingBox(),
        'HttpRequest:ReadBoundingBox .emmylua/HttpRequest.d.lua:121 #1',
        { kind: 'BoundingBox', classes: ['BoundingBox'] },
      ),
    )
  }
  public ReadString(): string {
    return checkSdkReturn(
      this.native.ReadString(),
      'HttpRequest:ReadString .emmylua/HttpRequest.d.lua:124 #1',
      { kind: 'string' },
    )
  }
  public ReadFileID(): string {
    return checkSdkReturn(
      this.native.ReadFileID(),
      'HttpRequest:ReadFileID .emmylua/HttpRequest.d.lua:127 #1',
      { kind: 'string' },
    )
  }
  public ReadBuffer(): VectorBuffer {
    return VectorBufferInstance.wrap(
      checkSdkReturn(
        this.native.ReadBuffer(),
        'HttpRequest:ReadBuffer .emmylua/HttpRequest.d.lua:133 #1',
        { kind: 'VectorBuffer', classes: ['VectorBuffer'] },
      ),
    )
  }
  public ReadResourceRef(): ResourceRef {
    return ResourceRefInstance.wrap(
      checkSdkReturn(
        this.native.ReadResourceRef(),
        'HttpRequest:ReadResourceRef .emmylua/HttpRequest.d.lua:136 #1',
        { kind: 'ResourceRef', classes: ['ResourceRef'] },
      ),
    )
  }
  public ReadResourceRefList(): ResourceRefList {
    return ResourceRefListInstance.wrap(
      checkSdkReturn(
        this.native.ReadResourceRefList(),
        'HttpRequest:ReadResourceRefList .emmylua/HttpRequest.d.lua:139 #1',
        { kind: 'ResourceRefList', classes: ['ResourceRefList'] },
      ),
    )
  }
  public ReadVariant(): Variant {
    return VariantInstance.wrap(
      checkSdkReturn(
        this.native.ReadVariant(),
        'HttpRequest:ReadVariant .emmylua/HttpRequest.d.lua:142 #1',
        { kind: 'Variant', classes: ['Variant'] },
      ),
    )
  }
  public ReadVariantMap(): VariantMap {
    return VariantMapInstance.wrap(
      checkSdkReturn(
        this.native.ReadVariantMap(),
        'HttpRequest:ReadVariantMap .emmylua/HttpRequest.d.lua:152 #1',
        { kind: 'VariantMap', classes: ['VariantMap'] },
      ),
    )
  }
  public ReadVLE(): number {
    return checkSdkReturn(
      this.native.ReadVLE(),
      'HttpRequest:ReadVLE .emmylua/HttpRequest.d.lua:155 #1',
      { kind: 'integer' },
    )
  }
  public ReadNetID(): number {
    return checkSdkReturn(
      this.native.ReadNetID(),
      'HttpRequest:ReadNetID .emmylua/HttpRequest.d.lua:158 #1',
      { kind: 'integer' },
    )
  }
  public ReadLine(): string {
    return checkSdkReturn(
      this.native.ReadLine(),
      'HttpRequest:ReadLine .emmylua/HttpRequest.d.lua:161 #1',
      { kind: 'string' },
    )
  }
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

  public ReadVariantByType(typeValue: number): Variant {
    return VariantInstance.wrap(
      checkSdkReturn(
        this.native.ReadVariant(typeValue),
        'HttpRequest:ReadVariant .emmylua/HttpRequest.d.lua:146 #1',
        { kind: 'Variant', classes: ['Variant'] },
      ),
    )
  }
  public ReadVariantVector(): ReadonlyArray<ApiResources.VariantInstance> {
    return checkSdkReturn(
      this.native.ReadVariantVector(),
      'HttpRequest:ReadVariantVector .emmylua/HttpRequest.d.lua:149 #1',
      { kind: 'array', element: { kind: 'Variant', classes: ['Variant'] } },
    ).map((value) => ApiResources.VariantInstance.wrap(value))
  }
}
export type HttpRequest = HttpRequestInstance

/**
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
  public get statusCode(): number {
    return this.native.statusCode
  }
  public get statusText(): string {
    return this.native.statusText
  }
  public get success(): boolean {
    return this.native.success
  }
  public get dataAsString(): string {
    return this.native.dataAsString
  }
  public get downloadedBytes(): number {
    return this.native.downloadedBytes
  }
  public get totalBytes(): number {
    return this.native.totalBytes
  }
  public get progress(): number {
    return this.native.progress
  }
  public GetStatusCode(): number {
    return checkSdkReturn(
      this.native.GetStatusCode(),
      'HttpResponse:GetStatusCode .emmylua/HttpResponse.d.lua:16 #1',
      { kind: 'integer' },
    )
  }
  public GetStatusText(): string {
    return checkSdkReturn(
      this.native.GetStatusText(),
      'HttpResponse:GetStatusText .emmylua/HttpResponse.d.lua:20 #1',
      { kind: 'string' },
    )
  }
  public IsSuccess(): boolean {
    return checkSdkReturn(
      this.native.IsSuccess(),
      'HttpResponse:IsSuccess .emmylua/HttpResponse.d.lua:24 #1',
      { kind: 'boolean' },
    )
  }
  public GetDataAsString(): string {
    return checkSdkReturn(
      this.native.GetDataAsString(),
      'HttpResponse:GetDataAsString .emmylua/HttpResponse.d.lua:28 #1',
      { kind: 'string' },
    )
  }
  public GetHeader(name: string): string {
    return checkSdkReturn(
      this.native.GetHeader(name),
      'HttpResponse:GetHeader .emmylua/HttpResponse.d.lua:33 #1',
      { kind: 'string' },
    )
  }
  public GetDownloadedBytes(): number {
    return checkSdkReturn(
      this.native.GetDownloadedBytes(),
      'HttpResponse:GetDownloadedBytes .emmylua/HttpResponse.d.lua:37 #1',
      { kind: 'integer' },
    )
  }
  public GetTotalBytes(): number {
    return checkSdkReturn(
      this.native.GetTotalBytes(),
      'HttpResponse:GetTotalBytes .emmylua/HttpResponse.d.lua:41 #1',
      { kind: 'integer' },
    )
  }
  public GetProgress(): number {
    return checkSdkReturn(
      this.native.GetProgress(),
      'HttpResponse:GetProgress .emmylua/HttpResponse.d.lua:45 #1',
      { kind: 'number' },
    )
  }
}
export type HttpResponse = HttpResponseInstance

/**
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
  public get name(): string {
    return this.native.name
  }
  public get eof(): boolean {
    return this.native.eof
  }
  public get open(): boolean {
    return this.native.open
  }
  public Open(pipeName: string, isServer: boolean): boolean {
    return checkSdkReturn(
      this.native.Open(pipeName, isServer),
      'NamedPipe:Open .emmylua/NamedPipe.d.lua:20 #1',
      { kind: 'boolean' },
    )
  }
  public Close(): void {
    const [result] = this.native.Close()
    checkSdkReturn(result, 'NamedPipe:Close .emmylua/NamedPipe.d.lua:23 #1', {
      kind: 'nil',
    })
  }
  public IsOpen(): boolean {
    return checkSdkReturn(this.native.IsOpen(), 'NamedPipe:IsOpen .emmylua/NamedPipe.d.lua:26 #1', {
      kind: 'boolean',
    })
  }
  public Read(size: number): VectorBuffer {
    return VectorBufferInstance.wrap(
      checkSdkReturn(this.native.Read(size), 'NamedPipe:Read .emmylua/NamedPipe.d.lua:30 #1', {
        kind: 'VectorBuffer',
        classes: ['VectorBuffer'],
      }),
    )
  }
  public GetName(): string {
    return checkSdkReturn(
      this.native.GetName(),
      'NamedPipe:GetName .emmylua/NamedPipe.d.lua:33 #1',
      { kind: 'string' },
    )
  }
  public IsEof(): boolean {
    return checkSdkReturn(this.native.IsEof(), 'NamedPipe:IsEof .emmylua/NamedPipe.d.lua:36 #1', {
      kind: 'boolean',
    })
  }
  public ReadInt(): number {
    return checkSdkReturn(
      this.native.ReadInt(),
      'NamedPipe:ReadInt .emmylua/NamedPipe.d.lua:39 #1',
      { kind: 'integer' },
    )
  }
  public ReadShort(): number {
    return checkSdkReturn(
      this.native.ReadShort(),
      'NamedPipe:ReadShort .emmylua/NamedPipe.d.lua:42 #1',
      { kind: 'integer' },
    )
  }
  public ReadByte(): number {
    return checkSdkReturn(
      this.native.ReadByte(),
      'NamedPipe:ReadByte .emmylua/NamedPipe.d.lua:45 #1',
      { kind: 'integer' },
    )
  }
  public ReadUInt(): number {
    return checkSdkReturn(
      this.native.ReadUInt(),
      'NamedPipe:ReadUInt .emmylua/NamedPipe.d.lua:48 #1',
      { kind: 'integer' },
    )
  }
  public ReadUShort(): number {
    return checkSdkReturn(
      this.native.ReadUShort(),
      'NamedPipe:ReadUShort .emmylua/NamedPipe.d.lua:51 #1',
      { kind: 'integer' },
    )
  }
  public ReadUByte(): number {
    return checkSdkReturn(
      this.native.ReadUByte(),
      'NamedPipe:ReadUByte .emmylua/NamedPipe.d.lua:54 #1',
      { kind: 'number' },
    )
  }
  public ReadBool(): boolean {
    return checkSdkReturn(
      this.native.ReadBool(),
      'NamedPipe:ReadBool .emmylua/NamedPipe.d.lua:57 #1',
      { kind: 'boolean' },
    )
  }
  public ReadFloat(): number {
    return checkSdkReturn(
      this.native.ReadFloat(),
      'NamedPipe:ReadFloat .emmylua/NamedPipe.d.lua:60 #1',
      { kind: 'number' },
    )
  }
  public ReadDouble(): number {
    return checkSdkReturn(
      this.native.ReadDouble(),
      'NamedPipe:ReadDouble .emmylua/NamedPipe.d.lua:63 #1',
      { kind: 'number' },
    )
  }
  public ReadIntRect(): IntRect {
    return IntRectInstance.wrap(
      checkSdkReturn(
        this.native.ReadIntRect(),
        'NamedPipe:ReadIntRect .emmylua/NamedPipe.d.lua:66 #1',
        { kind: 'IntRect', classes: ['IntRect'] },
      ),
    )
  }
  public ReadIntVector2(): IntVector2 {
    return IntVector2Instance.wrap(
      checkSdkReturn(
        this.native.ReadIntVector2(),
        'NamedPipe:ReadIntVector2 .emmylua/NamedPipe.d.lua:69 #1',
        { kind: 'IntVector2', classes: ['IntVector2'] },
      ),
    )
  }
  public ReadIntVector3(): IntVector3 {
    return IntVector3Instance.wrap(
      checkSdkReturn(
        this.native.ReadIntVector3(),
        'NamedPipe:ReadIntVector3 .emmylua/NamedPipe.d.lua:72 #1',
        { kind: 'IntVector3', classes: ['IntVector3'] },
      ),
    )
  }
  public ReadRect(): Rect {
    return RectInstance.wrap(
      checkSdkReturn(this.native.ReadRect(), 'NamedPipe:ReadRect .emmylua/NamedPipe.d.lua:75 #1', {
        kind: 'Rect',
        classes: ['Rect'],
      }),
    )
  }
  public ReadVector2(): Vector2 {
    return Vector2Instance.wrap(
      checkSdkReturn(
        this.native.ReadVector2(),
        'NamedPipe:ReadVector2 .emmylua/NamedPipe.d.lua:78 #1',
        { kind: 'Vector2', classes: ['Vector2'] },
      ),
    )
  }
  public ReadVector3(): Vector3 {
    return Vector3Instance.wrap(
      checkSdkReturn(
        this.native.ReadVector3(),
        'NamedPipe:ReadVector3 .emmylua/NamedPipe.d.lua:81 #1',
        { kind: 'Vector3', classes: ['Vector3'] },
      ),
    )
  }
  public ReadPackedVector3(maxAbsCoord: number): Vector3 {
    return Vector3Instance.wrap(
      checkSdkReturn(
        this.native.ReadPackedVector3(maxAbsCoord),
        'NamedPipe:ReadPackedVector3 .emmylua/NamedPipe.d.lua:85 #1',
        { kind: 'Vector3', classes: ['Vector3'] },
      ),
    )
  }
  public ReadVector4(): Vector4 {
    return Vector4Instance.wrap(
      checkSdkReturn(
        this.native.ReadVector4(),
        'NamedPipe:ReadVector4 .emmylua/NamedPipe.d.lua:88 #1',
        { kind: 'Vector4', classes: ['Vector4'] },
      ),
    )
  }
  public ReadQuaternion(): Quaternion {
    return QuaternionInstance.wrap(
      checkSdkReturn(
        this.native.ReadQuaternion(),
        'NamedPipe:ReadQuaternion .emmylua/NamedPipe.d.lua:91 #1',
        { kind: 'Quaternion', classes: ['Quaternion'] },
      ),
    )
  }
  public ReadPackedQuaternion(): Quaternion {
    return QuaternionInstance.wrap(
      checkSdkReturn(
        this.native.ReadPackedQuaternion(),
        'NamedPipe:ReadPackedQuaternion .emmylua/NamedPipe.d.lua:94 #1',
        { kind: 'Quaternion', classes: ['Quaternion'] },
      ),
    )
  }
  public ReadMatrix3(): Matrix3 {
    return Matrix3Instance.wrap(
      checkSdkReturn(
        this.native.ReadMatrix3(),
        'NamedPipe:ReadMatrix3 .emmylua/NamedPipe.d.lua:97 #1',
        { kind: 'Matrix3', classes: ['Matrix3'] },
      ),
    )
  }
  public ReadMatrix3x4(): Matrix3x4 {
    return Matrix3x4Instance.wrap(
      checkSdkReturn(
        this.native.ReadMatrix3x4(),
        'NamedPipe:ReadMatrix3x4 .emmylua/NamedPipe.d.lua:100 #1',
        { kind: 'Matrix3x4', classes: ['Matrix3x4'] },
      ),
    )
  }
  public ReadMatrix4(): Matrix4 {
    return Matrix4Instance.wrap(
      checkSdkReturn(
        this.native.ReadMatrix4(),
        'NamedPipe:ReadMatrix4 .emmylua/NamedPipe.d.lua:103 #1',
        { kind: 'Matrix4', classes: ['Matrix4'] },
      ),
    )
  }
  public ReadColor(): Color {
    return ColorInstance.wrap(
      checkSdkReturn(
        this.native.ReadColor(),
        'NamedPipe:ReadColor .emmylua/NamedPipe.d.lua:106 #1',
        { kind: 'Color', classes: ['Color'] },
      ),
    )
  }
  public ReadBoundingBox(): BoundingBox {
    return BoundingBoxInstance.wrap(
      checkSdkReturn(
        this.native.ReadBoundingBox(),
        'NamedPipe:ReadBoundingBox .emmylua/NamedPipe.d.lua:109 #1',
        { kind: 'BoundingBox', classes: ['BoundingBox'] },
      ),
    )
  }
  public ReadString(): string {
    return checkSdkReturn(
      this.native.ReadString(),
      'NamedPipe:ReadString .emmylua/NamedPipe.d.lua:112 #1',
      { kind: 'string' },
    )
  }
  public ReadFileID(): string {
    return checkSdkReturn(
      this.native.ReadFileID(),
      'NamedPipe:ReadFileID .emmylua/NamedPipe.d.lua:115 #1',
      { kind: 'string' },
    )
  }
  public ReadBuffer(): VectorBuffer {
    return VectorBufferInstance.wrap(
      checkSdkReturn(
        this.native.ReadBuffer(),
        'NamedPipe:ReadBuffer .emmylua/NamedPipe.d.lua:121 #1',
        { kind: 'VectorBuffer', classes: ['VectorBuffer'] },
      ),
    )
  }
  public ReadResourceRef(): ResourceRef {
    return ResourceRefInstance.wrap(
      checkSdkReturn(
        this.native.ReadResourceRef(),
        'NamedPipe:ReadResourceRef .emmylua/NamedPipe.d.lua:124 #1',
        { kind: 'ResourceRef', classes: ['ResourceRef'] },
      ),
    )
  }
  public ReadResourceRefList(): ResourceRefList {
    return ResourceRefListInstance.wrap(
      checkSdkReturn(
        this.native.ReadResourceRefList(),
        'NamedPipe:ReadResourceRefList .emmylua/NamedPipe.d.lua:127 #1',
        { kind: 'ResourceRefList', classes: ['ResourceRefList'] },
      ),
    )
  }
  public ReadVariant(): Variant {
    return VariantInstance.wrap(
      checkSdkReturn(
        this.native.ReadVariant(),
        'NamedPipe:ReadVariant .emmylua/NamedPipe.d.lua:130 #1',
        { kind: 'Variant', classes: ['Variant'] },
      ),
    )
  }
  public ReadVariantMap(): VariantMap {
    return VariantMapInstance.wrap(
      checkSdkReturn(
        this.native.ReadVariantMap(),
        'NamedPipe:ReadVariantMap .emmylua/NamedPipe.d.lua:140 #1',
        { kind: 'VariantMap', classes: ['VariantMap'] },
      ),
    )
  }
  public ReadVLE(): number {
    return checkSdkReturn(
      this.native.ReadVLE(),
      'NamedPipe:ReadVLE .emmylua/NamedPipe.d.lua:143 #1',
      { kind: 'integer' },
    )
  }
  public ReadNetID(): number {
    return checkSdkReturn(
      this.native.ReadNetID(),
      'NamedPipe:ReadNetID .emmylua/NamedPipe.d.lua:146 #1',
      { kind: 'integer' },
    )
  }
  public ReadLine(): string {
    return checkSdkReturn(
      this.native.ReadLine(),
      'NamedPipe:ReadLine .emmylua/NamedPipe.d.lua:149 #1',
      { kind: 'string' },
    )
  }
  public Write(buffer: VectorBuffer): number {
    return checkSdkReturn(
      this.native.Write(buffer.native),
      'NamedPipe:Write .emmylua/NamedPipe.d.lua:153 #1',
      { kind: 'integer' },
    )
  }
  public WriteInt(value: number): boolean {
    return checkSdkReturn(
      this.native.WriteInt(value),
      'NamedPipe:WriteInt .emmylua/NamedPipe.d.lua:157 #1',
      { kind: 'boolean' },
    )
  }
  public WriteShort(value: number): boolean {
    return checkSdkReturn(
      this.native.WriteShort(value),
      'NamedPipe:WriteShort .emmylua/NamedPipe.d.lua:161 #1',
      { kind: 'boolean' },
    )
  }
  public WriteByte(value: number): boolean {
    return checkSdkReturn(
      this.native.WriteByte(value),
      'NamedPipe:WriteByte .emmylua/NamedPipe.d.lua:165 #1',
      { kind: 'boolean' },
    )
  }
  public WriteUInt(value: number): boolean {
    return checkSdkReturn(
      this.native.WriteUInt(value),
      'NamedPipe:WriteUInt .emmylua/NamedPipe.d.lua:169 #1',
      { kind: 'boolean' },
    )
  }
  public WriteUShort(value: number): boolean {
    return checkSdkReturn(
      this.native.WriteUShort(value),
      'NamedPipe:WriteUShort .emmylua/NamedPipe.d.lua:173 #1',
      { kind: 'boolean' },
    )
  }
  public WriteUByte(value: number): boolean {
    return checkSdkReturn(
      this.native.WriteUByte(value),
      'NamedPipe:WriteUByte .emmylua/NamedPipe.d.lua:177 #1',
      { kind: 'boolean' },
    )
  }
  public WriteBool(value: boolean): boolean {
    return checkSdkReturn(
      this.native.WriteBool(value),
      'NamedPipe:WriteBool .emmylua/NamedPipe.d.lua:181 #1',
      { kind: 'boolean' },
    )
  }
  public WriteFloat(value: number): boolean {
    return checkSdkReturn(
      this.native.WriteFloat(value),
      'NamedPipe:WriteFloat .emmylua/NamedPipe.d.lua:185 #1',
      { kind: 'boolean' },
    )
  }
  public WriteDouble(value: number): boolean {
    return checkSdkReturn(
      this.native.WriteDouble(value),
      'NamedPipe:WriteDouble .emmylua/NamedPipe.d.lua:189 #1',
      { kind: 'boolean' },
    )
  }
  public WriteIntRect(value: IntRect): boolean {
    return checkSdkReturn(
      this.native.WriteIntRect(value.native),
      'NamedPipe:WriteIntRect .emmylua/NamedPipe.d.lua:193 #1',
      { kind: 'boolean' },
    )
  }
  public WriteIntVector2(value: IntVector2): boolean {
    return checkSdkReturn(
      this.native.WriteIntVector2(value.native),
      'NamedPipe:WriteIntVector2 .emmylua/NamedPipe.d.lua:197 #1',
      { kind: 'boolean' },
    )
  }
  public WriteIntVector3(value: IntVector3): boolean {
    return checkSdkReturn(
      this.native.WriteIntVector3(value.native),
      'NamedPipe:WriteIntVector3 .emmylua/NamedPipe.d.lua:201 #1',
      { kind: 'boolean' },
    )
  }
  public WriteRect(value: Rect): boolean {
    return checkSdkReturn(
      this.native.WriteRect(value.native),
      'NamedPipe:WriteRect .emmylua/NamedPipe.d.lua:205 #1',
      { kind: 'boolean' },
    )
  }
  public WriteVector2(value: Vector2): boolean {
    return checkSdkReturn(
      this.native.WriteVector2(value.native),
      'NamedPipe:WriteVector2 .emmylua/NamedPipe.d.lua:209 #1',
      { kind: 'boolean' },
    )
  }
  public WriteVector3(value: Vector3): boolean {
    return checkSdkReturn(
      this.native.WriteVector3(value.native),
      'NamedPipe:WriteVector3 .emmylua/NamedPipe.d.lua:213 #1',
      { kind: 'boolean' },
    )
  }
  public WritePackedVector3(value: Vector3, maxAbsCoord: number): boolean {
    return checkSdkReturn(
      this.native.WritePackedVector3(value.native, maxAbsCoord),
      'NamedPipe:WritePackedVector3 .emmylua/NamedPipe.d.lua:218 #1',
      { kind: 'boolean' },
    )
  }
  public WriteVector4(value: Vector4): boolean {
    return checkSdkReturn(
      this.native.WriteVector4(value.native),
      'NamedPipe:WriteVector4 .emmylua/NamedPipe.d.lua:222 #1',
      { kind: 'boolean' },
    )
  }
  public WriteQuaternion(value: Quaternion): boolean {
    return checkSdkReturn(
      this.native.WriteQuaternion(value.native),
      'NamedPipe:WriteQuaternion .emmylua/NamedPipe.d.lua:226 #1',
      { kind: 'boolean' },
    )
  }
  public WritePackedQuaternion(value: Quaternion): boolean {
    return checkSdkReturn(
      this.native.WritePackedQuaternion(value.native),
      'NamedPipe:WritePackedQuaternion .emmylua/NamedPipe.d.lua:230 #1',
      { kind: 'boolean' },
    )
  }
  public WriteMatrix3(value: Matrix3): boolean {
    return checkSdkReturn(
      this.native.WriteMatrix3(value.native),
      'NamedPipe:WriteMatrix3 .emmylua/NamedPipe.d.lua:234 #1',
      { kind: 'boolean' },
    )
  }
  public WriteMatrix3x4(value: Matrix3x4): boolean {
    return checkSdkReturn(
      this.native.WriteMatrix3x4(value.native),
      'NamedPipe:WriteMatrix3x4 .emmylua/NamedPipe.d.lua:238 #1',
      { kind: 'boolean' },
    )
  }
  public WriteMatrix4(value: Matrix4): boolean {
    return checkSdkReturn(
      this.native.WriteMatrix4(value.native),
      'NamedPipe:WriteMatrix4 .emmylua/NamedPipe.d.lua:242 #1',
      { kind: 'boolean' },
    )
  }
  public WriteColor(value: Color): boolean {
    return checkSdkReturn(
      this.native.WriteColor(value.native),
      'NamedPipe:WriteColor .emmylua/NamedPipe.d.lua:246 #1',
      { kind: 'boolean' },
    )
  }
  public WriteBoundingBox(value: BoundingBox): boolean {
    return checkSdkReturn(
      this.native.WriteBoundingBox(value.native),
      'NamedPipe:WriteBoundingBox .emmylua/NamedPipe.d.lua:250 #1',
      { kind: 'boolean' },
    )
  }
  public WriteString(value: string): boolean {
    return checkSdkReturn(
      this.native.WriteString(value),
      'NamedPipe:WriteString .emmylua/NamedPipe.d.lua:254 #1',
      { kind: 'boolean' },
    )
  }
  public WriteFileID(value: string): boolean {
    return checkSdkReturn(
      this.native.WriteFileID(value),
      'NamedPipe:WriteFileID .emmylua/NamedPipe.d.lua:258 #1',
      { kind: 'boolean' },
    )
  }
  public WriteBuffer(buffer: VectorBuffer): boolean {
    return checkSdkReturn(
      this.native.WriteBuffer(buffer.native),
      'NamedPipe:WriteBuffer .emmylua/NamedPipe.d.lua:266 #1',
      { kind: 'boolean' },
    )
  }
  public WriteResourceRef(value: ResourceRef): boolean {
    return checkSdkReturn(
      this.native.WriteResourceRef(value.native),
      'NamedPipe:WriteResourceRef .emmylua/NamedPipe.d.lua:270 #1',
      { kind: 'boolean' },
    )
  }
  public WriteResourceRefList(value: ResourceRefList): boolean {
    return checkSdkReturn(
      this.native.WriteResourceRefList(value.native),
      'NamedPipe:WriteResourceRefList .emmylua/NamedPipe.d.lua:274 #1',
      { kind: 'boolean' },
    )
  }
  public WriteVariantMap(value: VariantMap): boolean {
    return checkSdkReturn(
      this.native.WriteVariantMap(value.native),
      'NamedPipe:WriteVariantMap .emmylua/NamedPipe.d.lua:290 #1',
      { kind: 'boolean' },
    )
  }
  public WriteVLE(value: number): boolean {
    return checkSdkReturn(
      this.native.WriteVLE(value),
      'NamedPipe:WriteVLE .emmylua/NamedPipe.d.lua:294 #1',
      { kind: 'boolean' },
    )
  }
  public WriteNetID(value: number): boolean {
    return checkSdkReturn(
      this.native.WriteNetID(value),
      'NamedPipe:WriteNetID .emmylua/NamedPipe.d.lua:298 #1',
      { kind: 'boolean' },
    )
  }
  public WriteLine(value: string): boolean {
    return checkSdkReturn(
      this.native.WriteLine(value),
      'NamedPipe:WriteLine .emmylua/NamedPipe.d.lua:302 #1',
      { kind: 'boolean' },
    )
  }
  public static new(pipeName: string, isServer: boolean): NamedPipe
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

  public ReadVariantByType(typeValue: number): Variant {
    return VariantInstance.wrap(
      checkSdkReturn(
        this.native.ReadVariant(typeValue),
        'NamedPipe:ReadVariant .emmylua/NamedPipe.d.lua:134 #1',
        { kind: 'Variant', classes: ['Variant'] },
      ),
    )
  }

  public WriteStringHash(value: string): boolean {
    return checkSdkReturn(
      this.native.WriteStringHash(value),
      'NamedPipe:WriteStringHash .emmylua/NamedPipe.d.lua:262 #1',
      { kind: 'boolean' },
    )
  }

  public WriteVariant(value: Variant): boolean {
    return checkSdkReturn(
      this.native.WriteVariant(value.native),
      'NamedPipe:WriteVariant .emmylua/NamedPipe.d.lua:278 #1',
      { kind: 'boolean' },
    )
  }

  public WriteVariantData(value: Variant): boolean {
    return checkSdkReturn(
      this.native.WriteVariantData(value.native),
      'NamedPipe:WriteVariantData .emmylua/NamedPipe.d.lua:282 #1',
      { kind: 'boolean' },
    )
  }
  public ReadVariantVector(): ReadonlyArray<ApiResources.VariantInstance> {
    return checkSdkReturn(
      this.native.ReadVariantVector(),
      'NamedPipe:ReadVariantVector .emmylua/NamedPipe.d.lua:137 #1',
      { kind: 'array', element: { kind: 'Variant', classes: ['Variant'] } },
    ).map((value) => ApiResources.VariantInstance.wrap(value))
  }

  public WriteVariantVector(value: ReadonlyArray<ApiResources.VariantInstance>): boolean {
    return checkSdkReturn(
      this.native.WriteVariantVector(value.map((value) => value.native)),
      'NamedPipe:WriteVariantVector .emmylua/NamedPipe.d.lua:286 #1',
      { kind: 'boolean' },
    )
  }
}
export type NamedPipe = NamedPipeInstance

export function NamedPipe(pipeName: string, isServer: boolean): NamedPipe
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
  public get visible(): boolean {
    return this.native.visible
  }
  public get paused(): boolean {
    return this.native.paused
  }
  public Show(): void {
    const [result] = this.native.Show()
    checkSdkReturn(result, 'RuntimeDebugger:Show .emmylua/RuntimeDebugger.d.lua:10 #1', {
      kind: 'nil',
    })
  }
  public Hide(): void {
    const [result] = this.native.Hide()
    checkSdkReturn(result, 'RuntimeDebugger:Hide .emmylua/RuntimeDebugger.d.lua:13 #1', {
      kind: 'nil',
    })
  }
  public Toggle(): void {
    const [result] = this.native.Toggle()
    checkSdkReturn(result, 'RuntimeDebugger:Toggle .emmylua/RuntimeDebugger.d.lua:16 #1', {
      kind: 'nil',
    })
  }
  public IsVisible(): boolean {
    return checkSdkReturn(
      this.native.IsVisible(),
      'RuntimeDebugger:IsVisible .emmylua/RuntimeDebugger.d.lua:19 #1',
      { kind: 'boolean' },
    )
  }
  public Pause(): void {
    const [result] = this.native.Pause()
    checkSdkReturn(result, 'RuntimeDebugger:Pause .emmylua/RuntimeDebugger.d.lua:22 #1', {
      kind: 'nil',
    })
  }
  public Resume(): void {
    const [result] = this.native.Resume()
    checkSdkReturn(result, 'RuntimeDebugger:Resume .emmylua/RuntimeDebugger.d.lua:25 #1', {
      kind: 'nil',
    })
  }
  public TogglePause(): void {
    const [result] = this.native.TogglePause()
    checkSdkReturn(result, 'RuntimeDebugger:TogglePause .emmylua/RuntimeDebugger.d.lua:28 #1', {
      kind: 'nil',
    })
  }
  public Step(): void {
    const [result] = this.native.Step()
    checkSdkReturn(result, 'RuntimeDebugger:Step .emmylua/RuntimeDebugger.d.lua:31 #1', {
      kind: 'nil',
    })
  }
  public IsPaused(): boolean {
    return checkSdkReturn(
      this.native.IsPaused(),
      'RuntimeDebugger:IsPaused .emmylua/RuntimeDebugger.d.lua:34 #1',
      { kind: 'boolean' },
    )
  }
  public GetSelectedNode(): Node {
    return NodeInstance.wrap(
      checkSdkReturn(
        this.native.GetSelectedNode(),
        'RuntimeDebugger:GetSelectedNode .emmylua/RuntimeDebugger.d.lua:37 #1',
        { kind: 'Node', classes: ['Node', 'Scene'] },
      ),
    )
  }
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
  public SetSelectedNode(node: Node): void {
    const [result] = this.native.SetSelectedNode(node.native)
    checkSdkReturn(result, 'RuntimeDebugger:SetSelectedNode .emmylua/RuntimeDebugger.d.lua:44 #1', {
      kind: 'nil',
    })
  }
  public SetSelectedComponent(component: Component): void {
    const [result] = this.native.SetSelectedComponent(component.native)
    checkSdkReturn(
      result,
      'RuntimeDebugger:SetSelectedComponent .emmylua/RuntimeDebugger.d.lua:48 #1',
      { kind: 'nil' },
    )
  }
}
export type RuntimeDebugger = RuntimeDebuggerInstance
export const runtimeDebugger: RuntimeDebugger = RuntimeDebuggerInstance.wrap(Raw.runtimeDebugger)
export function GetDatabase(): Database {
  return DatabaseInstance.wrap(
    checkSdkReturn(Raw.GetDatabase(), 'GetDatabase .emmylua/Database.d.lua:41 #1', {
      kind: 'Database',
      classes: ['Database'],
    }),
  )
}
export function GetDebugHud(): DebugHud {
  return DebugHudInstance.wrap(
    checkSdkReturn(Raw.GetDebugHud(), 'GetDebugHud .emmylua/DebugHud.d.lua:89 #1', {
      kind: 'DebugHud',
      classes: ['DebugHud'],
    }),
  )
}
export function GetDownloadManager(): DownloadManager {
  return DownloadManagerInstance.wrap(
    checkSdkReturn(
      Raw.GetDownloadManager(),
      'GetDownloadManager .emmylua/DownloadManager.d.lua:163 #1',
      { kind: 'DownloadManager', classes: ['DownloadManager'] },
    ),
  )
}
export function GetHttp(): HttpManager {
  return HttpManagerInstance.wrap(
    checkSdkReturn(Raw.GetHttp(), 'GetHttp .emmylua/HttpManager.d.lua:22 #1', {
      kind: 'HttpManager',
      classes: ['HttpManager'],
    }),
  )
}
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
export type FontManager = FontManagerInstance

/**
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
  public static player(playerId: number): CloudTarget {
    return new CloudTarget('player', playerId)
  }
  public static world(ownerId: number, worldId: number): CloudTarget {
    return new CloudTarget('world', ownerId, worldId)
  }
  public get playerId(): Option<number> {
    return Option.fromUndefined(this.native.playerId)
  }
  public get ownerId(): Option<number> {
    return Option.fromUndefined(this.native.ownerId)
  }
  public get worldId(): Option<number> {
    return Option.fromUndefined(this.native.worldId)
  }
}
export interface ArchiveInfo {
  readonly version: string
  readonly totalBytes: number
  readonly chunkCount: number
}
export interface ArchiveTask {
  readonly taskId: Option<string>
  readonly error: Option<string>
}
export interface SaveListener {
  saved(info: ArchiveInfo): void
  failed(code: string, reason: string): void
}
export interface LoadListener {
  loaded(scene: Scene, data: CloudValue, info: ArchiveInfo): void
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
  public static text(value: string): CloudValue {
    return new CloudValue(value)
  }
  public static number(value: number): CloudValue {
    return new CloudValue(value)
  }
  public static flag(value: boolean): CloudValue {
    return new CloudValue(value)
  }
  public static record(values: Readonly<Record<string, CloudValue>>): CloudValue {
    const data: Record<string, unknown> = {}
    for (const [key, entry] of Object.entries(values)) data[key] = entry.native
    return new CloudValue(data)
  }
  public asText(): Option<string> {
    return typeof this.native === 'string' ? Option.Some(this.native) : Option.None()
  }
  public asNumber(): Option<number> {
    return typeof this.native === 'number' ? Option.Some(this.native) : Option.None()
  }
  public asFlag(): Option<boolean> {
    return typeof this.native === 'boolean' ? Option.Some(this.native) : Option.None()
  }
  public field(key: string): Option<CloudValue> {
    if (typeof this.native !== 'object' || this.native === null) return Option.None()
    for (const [name, value] of Object.entries(this.native))
      if (name === key) return Option.Some(new CloudValue(value))
    return Option.None()
  }
}
export interface CloudListener {
  ok(...values: CloudValue[]): void
  error(code: number, reason: string): void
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
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */

export class ScoreValue {
  public read(): CloudValue {
    return CloudValue.wrap(this.native)
  }
  /** @internal */
  public readonly native: Raw.ScoreValue
  private constructor(value: Raw.ScoreValue) {
    this.native = value
  }
  public static number(value: number): ScoreValue {
    return new ScoreValue(value)
  }
  public static text(value: string): ScoreValue {
    return new ScoreValue(value)
  }
  public static record(values: Readonly<Record<string, CloudValue>>): ScoreValue {
    const result: Record<string, unknown> = {}
    for (const [key, value] of Object.entries(values)) result[key] = value.native
    return new ScoreValue(result)
  }
}
/**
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
  public commit(description: string, events?: CloudListener): void {
    if (events === undefined) {
      const [result] = this.native.commit(description)
      checkSdkReturn(result, 'ScoreCommit:commit .emmylua/Score.d.lua:59 #1', { kind: 'nil' })
      return
    }
    const [result] = this.native.commit(description, cloudEvents(events))
    checkSdkReturn(result, 'ScoreCommit:commit .emmylua/Score.d.lua:59 #1', { kind: 'nil' })
  }

  public client_score_set(key: string, value: ScoreValue): void {
    const [result] = this.native.client_score_set(key, value.native)
    checkSdkReturn(result, 'ScoreCommit:client_score_set .emmylua/Score.d.lua:65 #1', {
      kind: 'nil',
    })
  }

  public client_score_seti(key: string, value: number): void {
    const [result] = this.native.client_score_seti(key, value)
    checkSdkReturn(result, 'ScoreCommit:client_score_seti .emmylua/Score.d.lua:71 #1', {
      kind: 'nil',
    })
  }

  public client_score_addi(key: string, delta: number): void {
    const [result] = this.native.client_score_addi(key, delta)
    checkSdkReturn(result, 'ScoreCommit:client_score_addi .emmylua/Score.d.lua:77 #1', {
      kind: 'nil',
    })
  }

  public client_score_delete(key: string): void {
    const [result] = this.native.client_score_delete(key)
    checkSdkReturn(result, 'ScoreCommit:client_score_delete .emmylua/Score.d.lua:82 #1', {
      kind: 'nil',
    })
  }

  public client_score_deletei(key: string): void {
    const [result] = this.native.client_score_deletei(key)
    checkSdkReturn(result, 'ScoreCommit:client_score_deletei .emmylua/Score.d.lua:87 #1', {
      kind: 'nil',
    })
  }

  public score_set(player_id: number, key: string, value: ScoreValue): void {
    const [result] = this.native.score_set(player_id, key, value.native)
    checkSdkReturn(result, 'ScoreCommit:score_set .emmylua/Score.d.lua:94 #1', { kind: 'nil' })
  }

  public score_seti(player_id: number, key: string, value: number): void {
    const [result] = this.native.score_seti(player_id, key, value)
    checkSdkReturn(result, 'ScoreCommit:score_seti .emmylua/Score.d.lua:101 #1', { kind: 'nil' })
  }

  public score_addi(player_id: number, key: string, delta: number, target_map?: string): void {
    const [result] = this.native.score_addi(player_id, key, delta, target_map)
    checkSdkReturn(result, 'ScoreCommit:score_addi .emmylua/Score.d.lua:109 #1', { kind: 'nil' })
  }

  public score_sets(player_id: number, key: string, value: string): void {
    const [result] = this.native.score_sets(player_id, key, value)
    checkSdkReturn(result, 'ScoreCommit:score_sets .emmylua/Score.d.lua:116 #1', { kind: 'nil' })
  }

  public score_delete(player_id: number, key: string): void {
    const [result] = this.native.score_delete(player_id, key)
    checkSdkReturn(result, 'ScoreCommit:score_delete .emmylua/Score.d.lua:122 #1', { kind: 'nil' })
  }

  public score_deletei(player_id: number, key: string): void {
    const [result] = this.native.score_deletei(player_id, key)
    checkSdkReturn(result, 'ScoreCommit:score_deletei .emmylua/Score.d.lua:128 #1', { kind: 'nil' })
  }

  public score_deletes(player_id: number, key: string): void {
    const [result] = this.native.score_deletes(player_id, key)
    checkSdkReturn(result, 'ScoreCommit:score_deletes .emmylua/Score.d.lua:134 #1', { kind: 'nil' })
  }

  public money_add(player_id: number, key: string, amount: number): void {
    const [result] = this.native.money_add(player_id, key, amount)
    checkSdkReturn(result, 'ScoreCommit:money_add .emmylua/Score.d.lua:141 #1', { kind: 'nil' })
  }

  public money_cost(player_id: number, key: string, amount: number): void {
    const [result] = this.native.money_cost(player_id, key, amount)
    checkSdkReturn(result, 'ScoreCommit:money_cost .emmylua/Score.d.lua:148 #1', { kind: 'nil' })
  }

  public platform_money_cost(player_id: number, order: CloudValue): void {
    const [result] = this.native.platform_money_cost(player_id, order.native)
    checkSdkReturn(result, 'ScoreCommit:platform_money_cost .emmylua/Score.d.lua:154 #1', {
      kind: 'nil',
    })
  }

  public list_add(player_id: number, key: string, value: CloudValue): number {
    return checkSdkReturn(
      this.native.list_add(player_id, key, value.native),
      'ScoreCommit:list_add .emmylua/Score.d.lua:161 #1',
      { kind: 'integer' },
    )
  }

  public list_modify(list_id: number, value: CloudValue): void {
    const [result] = this.native.list_modify(undefined, undefined, list_id, value.native)
    checkSdkReturn(result, 'ScoreCommit:list_modify .emmylua/Score.d.lua:169 #1', { kind: 'nil' })
  }

  public list_delete(list_id: number): void {
    const [result] = this.native.list_delete(undefined, undefined, list_id)
    checkSdkReturn(result, 'ScoreCommit:list_delete .emmylua/Score.d.lua:176 #1', { kind: 'nil' })
  }

  public list_modify_key(list_id: number, key: string): void {
    const [result] = this.native.list_modify_key(list_id, key)
    checkSdkReturn(result, 'ScoreCommit:list_modify_key .emmylua/Score.d.lua:182 #1', {
      kind: 'nil',
    })
  }

  public item_add(
    player_id: number,
    key: string,
    item_name: string,
    count: number,
    value: CloudValue,
    expire_type: number,
    expire_time?: number,
  ): void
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

  public item_use(player_id: number, item_id: number, count: number): void {
    const [result] = this.native.item_use(player_id, item_id, count)
    checkSdkReturn(result, 'ScoreCommit:item_use .emmylua/Score.d.lua:200 #1', { kind: 'nil' })
  }

  public name_new(key: string, name: string, value: CloudValue): void {
    const [result] = this.native.name_new(key, name, value.native)
    checkSdkReturn(result, 'ScoreCommit:name_new .emmylua/Score.d.lua:207 #1', { kind: 'nil' })
  }

  public name_delete(key: string, name: string): void {
    const [result] = this.native.name_delete(key, name)
    checkSdkReturn(result, 'ScoreCommit:name_delete .emmylua/Score.d.lua:213 #1', { kind: 'nil' })
  }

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

  public withlimit_reset(player_id: number, key: string): void {
    const [result] = this.native.withlimit_reset(player_id, key)
    checkSdkReturn(result, 'ScoreCommit:withlimit_reset .emmylua/Score.d.lua:229 #1', {
      kind: 'nil',
    })
  }

  public world_data_set(player_id: number, key: string, world_id: number, value: CloudValue): void {
    const [result] = this.native.world_data_set(player_id, key, world_id, value.native)
    checkSdkReturn(result, 'ScoreCommit:world_data_set .emmylua/Score.d.lua:237 #1', {
      kind: 'nil',
    })
  }

  public world_data_delete(player_id: number, key: string, world_id: number): void {
    const [result] = this.native.world_data_delete(player_id, key, world_id)
    checkSdkReturn(result, 'ScoreCommit:world_data_delete .emmylua/Score.d.lua:244 #1', {
      kind: 'nil',
    })
  }

  public world_list_add(player_id: number, key: string, world_id: number, value: CloudValue): void {
    const [result] = this.native.world_list_add(player_id, key, world_id, value.native)
    checkSdkReturn(result, 'ScoreCommit:world_list_add .emmylua/Score.d.lua:252 #1', {
      kind: 'nil',
    })
  }

  public world_list_modify(list_id: number, value: CloudValue): void {
    const [result] = this.native.world_list_modify(list_id, value.native)
    checkSdkReturn(result, 'ScoreCommit:world_list_modify .emmylua/Score.d.lua:258 #1', {
      kind: 'nil',
    })
  }

  public world_list_delete(list_id: number): void {
    const [result] = this.native.world_list_delete(list_id)
    checkSdkReturn(result, 'ScoreCommit:world_list_delete .emmylua/Score.d.lua:263 #1', {
      kind: 'nil',
    })
  }
}
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */

export class Score {
  private constructor() {}
  public static get readonly_map(): string {
    return Raw.score.readonly_map
  }
  public static get readwrite_map(): string {
    return Raw.score.readwrite_map
  }
  public static client_score_init_keys(
    player_id: Option<number>,
    key1: string,
    ...args: string[]
  ): void {
    const [result] = Raw.score.client_score_init(player_id.toUndefined(), key1, ...args)
    checkSdkReturn(result, 'score.client_score_init .emmylua/Score.d.lua:286 #1', { kind: 'nil' })
  }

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

  public static get_commit(): ScoreCommit {
    return ScoreCommit.wrap(
      checkSdkReturn(Raw.score.get_commit(), 'score.get_commit .emmylua/Score.d.lua:315 #1', {
        kind: 'ScoreCommit',
        classes: ['ScoreCommit'],
      }),
    )
  }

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

  public static message_delete(message_id: number, events?: CloudListener): void {
    if (events === undefined) {
      const [result] = Raw.score.message_delete(undefined, message_id)
      checkSdkReturn(result, 'score.message_delete .emmylua/Score.d.lua:367 #1', { kind: 'nil' })
      return
    }
    const [result] = Raw.score.message_delete(undefined, message_id, cloudEvents(events))
    checkSdkReturn(result, 'score.message_delete .emmylua/Score.d.lua:367 #1', { kind: 'nil' })
  }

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

  public static subscribe_message(channel_name: string, events: CloudListener): boolean {
    return checkSdkReturn(
      Raw.score.subscribe_message(channel_name, cloudEvents(events)),
      'score.subscribe_message .emmylua/Score.d.lua:380 #1',
      { kind: 'boolean' },
    )
  }

  public static unsubscribe_message(channel_name: string): boolean {
    return checkSdkReturn(
      Raw.score.unsubscribe_message(channel_name),
      'score.unsubscribe_message .emmylua/Score.d.lua:385 #1',
      { kind: 'boolean' },
    )
  }

  public static publish_message(channel_name: string, value: CloudValue): void {
    const [result] = Raw.score.publish_message(channel_name, value.native)
    checkSdkReturn(result, 'score.publish_message .emmylua/Score.d.lua:391 #1', { kind: 'nil' })
  }

  public static unsubscribe_channel(player_id: number, channel_name: string): void {
    const [result] = Raw.score.unsubscribe_channel(player_id, channel_name)
    checkSdkReturn(result, 'score.unsubscribe_channel .emmylua/Score.d.lua:397 #1', { kind: 'nil' })
  }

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

  public static query_item(player_id: number, events: QueryListener<Item>, key?: string): void {
    const [result] = Raw.score.query_item(player_id, queryEvents(events, readItem), key)
    checkSdkReturn(result, 'score.query_item .emmylua/Score.d.lua:422 #1', { kind: 'nil' })
  }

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

  public static get_user_status(player_id: number): CloudValue {
    return CloudValue.wrap(
      checkSdkReturn(
        Raw.score.get_user_status(player_id),
        'score.get_user_status .emmylua/Score.d.lua:443 #1',
        { kind: 'any' },
      ),
    )
  }

  public static async_get_user_status(
    player_or_players: ReadonlyArray<number>,
    events: CloudListener,
  ): void {
    const [result] = Raw.score.async_get_user_status(player_or_players, cloudEvents(events))
    checkSdkReturn(result, 'score.async_get_user_status .emmylua/Score.d.lua:449 #1', {
      kind: 'nil',
    })
  }

  public static async_set_user_status(player_id: number, status: CloudValue): void {
    const [result] = Raw.score.async_set_user_status(player_id, status.native)
    checkSdkReturn(result, 'score.async_set_user_status .emmylua/Score.d.lua:455 #1', {
      kind: 'nil',
    })
  }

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

  public static async_hset(key: string, field: string, value: CloudValue): void {
    const [result] = Raw.score.async_hset(key, field, value.native)
    checkSdkReturn(result, 'score.async_hset .emmylua/Score.d.lua:498 #1', { kind: 'nil' })
  }

  public static async_hdel(key: string, field: string): void {
    const [result] = Raw.score.async_hdel(key, field)
    checkSdkReturn(result, 'score.async_hdel .emmylua/Score.d.lua:504 #1', { kind: 'nil' })
  }

  public static channel_push(channel: string, value: CloudValue): void {
    const [result] = Raw.score.channel_push(channel, value.native)
    checkSdkReturn(result, 'score.channel_push .emmylua/Score.d.lua:510 #1', { kind: 'nil' })
  }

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

  public static is_old_player(player_id: number, events: CloudListener): void {
    const [result] = Raw.score.is_old_player(player_id, cloudEvents(events))
    checkSdkReturn(result, 'score.is_old_player .emmylua/Score.d.lua:532 #1', { kind: 'nil' })
  }

  public static test_cloud_value(value: CloudValue, events: CloudListener): void {
    const [result] = Raw.score.test_cloud_value(value.native, cloudEvents(events))
    checkSdkReturn(result, 'score.test_cloud_value .emmylua/Score.d.lua:538 #1', { kind: 'nil' })
  }
}
export const score = Score

/**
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
  public get(key: string): Option<CloudValue> {
    const value = this.entries[key]
    if (typeof value === 'function') return Option.None()
    return Option.fromUndefined(value).map((item) => CloudValue.wrap(item))
  }
}
export interface ClientCloudRankItem {
  readonly userId: number
  readonly player: number
  readonly iscore: Record<string, number>
  readonly score: CloudValue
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
export interface ServerCloudRankItem {
  readonly userId: number
  readonly player: number
  readonly score: CloudValue
  readonly iscore: Record<string, number>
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
export interface ServerCloudBatchGetResult {
  readonly userId: number
  readonly score: CloudValue
  readonly iscore: Record<string, number>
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
export interface ServerCloudMessageItem {
  readonly message_id: number
  readonly key: string
  readonly value: CloudValue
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
export interface ListItem {
  readonly user_id: number
  readonly key: string
  readonly value: CloudValue
  readonly list_id: number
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
export interface RankItem {
  readonly player: number
  readonly score: ScoreFields
  readonly iscore: ScoreFields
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
export interface MoneyDetail {
  readonly key: string
  readonly value: number
  readonly user_id: number
}
function readMoneyDetail(item: Raw.MoneyDetail): MoneyDetail {
  return { key: item.key, value: item.value, user_id: item.user_id }
}
export interface Item {
  readonly user_id: number
  readonly key: string
  readonly item_name: string
  readonly expire_type: number
  readonly expire_time: CloudValue
  readonly count: number
  readonly value: CloudValue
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
export interface MessageItem {
  readonly message_id: number
  readonly src_user_id: number
  readonly target_user_id: number
  readonly key: string
  readonly read: boolean
  readonly value: CloudValue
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
export interface QueryListener<T> {
  ok(items: ReadonlyArray<T>): void
  error(code: number, reason: string): void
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
