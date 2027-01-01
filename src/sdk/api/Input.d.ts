/** @noSelf */
declare module 'maker/internal' {
  /** MouseMode enum values */
  type MouseMode = number
  const MM_ABSOLUTE: MouseMode
  const MM_RELATIVE: MouseMode
  const MM_WRAP: MouseMode
  const MM_FREE: MouseMode
  interface TouchState {
    touchID: number
    position: IntVector2
    lastPosition: IntVector2
    delta: IntVector2
    pressure: number
    touchedElement: UIElement
    GetTouchedElement(): UIElement
  }
  const TouchState: {}
  interface JoystickState {
    name: string
    joystickID: number
    controller: boolean
    numButtons: number
    numAxes: number
    numHats: number
    IsController(): boolean
    GetNumButtons(): number
    GetNumAxes(): number
    GetNumHats(): number
    GetButtonDown(index: number): boolean
    GetButtonPress(index: number): boolean
    GetAxisPosition(index: number): number
    GetHatPosition(index: number): number
  }
  const JoystickState: {}
  interface Input extends Omit<
    Object,
    | 'qualifiers'
    | 'mousePosition'
    | 'mouseMove'
    | 'mouseMoveX'
    | 'mouseMoveY'
    | 'mouseMoveWheel'
    | 'inputScale'
    | 'numTouches'
    | 'apiLevel'
    | 'numJoysticks'
    | 'toggleFullscreen'
    | 'screenKeyboardSupport'
    | 'webGamepadPickerSupport'
    | 'mouseMode'
    | 'screenKeyboardVisible'
    | 'touchEmulation'
    | 'mouseVisible'
    | 'mouseGrabbed'
    | 'mouseLocked'
    | 'focus'
    | 'minimized'
    | 'SetToggleFullscreen'
    | 'SetMouseVisible'
    | 'ResetMouseVisible'
    | 'SetMouseGrabbed'
    | 'ResetMouseGrabbed'
    | 'SetMouseMode'
    | 'ResetMouseMode'
    | 'IsMouseLocked'
    | 'AddScreenJoystick'
    | 'RemoveScreenJoystick'
    | 'SetScreenJoystickVisible'
    | 'SetScreenKeyboardVisible'
    | 'ShowWebGamepadPicker'
    | 'SetTouchEmulation'
    | 'EnableAccelerometer'
    | 'DisableAccelerometer'
    | 'IsAccelerometerEnabled'
    | 'RecordGesture'
    | 'SaveGestures'
    | 'SaveGestures'
    | 'SaveGesture'
    | 'SaveGesture'
    | 'LoadGestures'
    | 'LoadGestures'
    | 'RemoveGesture'
    | 'RemoveAllGestures'
    | 'SetMousePosition'
    | 'CenterMousePosition'
    | 'GetKeyFromName'
    | 'GetKeyFromScancode'
    | 'GetKeyName'
    | 'GetScancodeFromKey'
    | 'GetScancodeFromName'
    | 'GetScancodeName'
    | 'GetKeyDown'
    | 'GetKeyPress'
    | 'GetKeyRelease'
    | 'GetScancodeDown'
    | 'GetScancodePress'
    | 'GetScancodeRelease'
    | 'GetMouseButtonDown'
    | 'GetMouseButtonPress'
    | 'GetMouseButtonRelease'
    | 'GetQualifierDown'
    | 'GetQualifierPress'
    | 'GetQualifierRelease'
    | 'GetQualifiers'
    | 'GetMousePosition'
    | 'GetMouseMove'
    | 'GetMouseMoveX'
    | 'GetMouseMoveY'
    | 'GetMouseMoveWheel'
    | 'GetInputScale'
    | 'GetNumTouches'
    | 'GetTouch'
    | 'GetApiLevel'
    | 'GetNumJoysticks'
    | 'GetJoystick'
    | 'GetJoystickByIndex'
    | 'GetJoystickByName'
    | 'GetToggleFullscreen'
    | 'GetScreenKeyboardSupport'
    | 'GetWebGamepadPickerSupport'
    | 'IsScreenJoystickVisible'
    | 'IsScreenKeyboardVisible'
    | 'GetTouchEmulation'
    | 'IsMouseVisible'
    | 'IsMouseGrabbed'
    | 'GetMouseMode'
    | 'HasFocus'
    | 'IsMinimized'
  > {
    qualifiers: number
    mousePosition: IntVector2
    mouseMove: IntVector2
    mouseMoveX: number
    mouseMoveY: number
    mouseMoveWheel: number
    inputScale: Vector2
    numTouches: number
    apiLevel: number
    numJoysticks: number
    toggleFullscreen: boolean
    screenKeyboardSupport: boolean
    webGamepadPickerSupport: boolean
    mouseMode: MouseMode
    screenKeyboardVisible: boolean
    touchEmulation: boolean
    mouseVisible: boolean
    mouseGrabbed: boolean
    mouseLocked: boolean
    focus: boolean
    minimized: boolean
    SetToggleFullscreen(enable: boolean): LuaMultiReturn<[undefined]>
    SetMouseVisible(enable: boolean, suppressEvent?: boolean): LuaMultiReturn<[undefined]>
    ResetMouseVisible(): LuaMultiReturn<[undefined]>
    SetMouseGrabbed(grab: boolean, suppressEvent?: boolean): LuaMultiReturn<[undefined]>
    ResetMouseGrabbed(): LuaMultiReturn<[undefined]>
    SetMouseMode(mode: MouseMode, suppressEvent?: boolean): LuaMultiReturn<[undefined]>
    ResetMouseMode(): LuaMultiReturn<[undefined]>
    IsMouseLocked(): boolean
    AddScreenJoystick(layoutFile?: XMLFile, styleFile?: XMLFile): number
    RemoveScreenJoystick(id: number): boolean
    SetScreenJoystickVisible(id: number, enable: boolean): LuaMultiReturn<[undefined]>
    SetScreenKeyboardVisible(enable: boolean): LuaMultiReturn<[undefined]>
    ShowWebGamepadPicker(): boolean
    SetTouchEmulation(enable: boolean): LuaMultiReturn<[undefined]>
    EnableAccelerometer(): LuaMultiReturn<[undefined]>
    DisableAccelerometer(): LuaMultiReturn<[undefined]>
    IsAccelerometerEnabled(): boolean
    RecordGesture(): boolean
    SaveGestures(dest: File): boolean
    SaveGestures(fileName: string): boolean
    SaveGesture(dest: File, gestureID: number): boolean
    SaveGesture(fileName: string, gestureID: number): boolean
    LoadGestures(source: File): number
    LoadGestures(fileName: string): number
    RemoveGesture(gestureID: number): boolean
    RemoveAllGestures(): LuaMultiReturn<[undefined]>
    SetMousePosition(position: IntVector2): LuaMultiReturn<[undefined]>
    CenterMousePosition(): LuaMultiReturn<[undefined]>
    GetKeyFromName(name: string): Key
    GetKeyFromScancode(scancode: Scancode): Key
    GetKeyName(key: Key): string
    GetScancodeFromKey(key: Key): Scancode
    GetScancodeFromName(name: string): Scancode
    GetScancodeName(scancode: Scancode): string
    GetKeyDown(key: Key): boolean
    GetKeyPress(key: Key): boolean
    GetKeyRelease(key: Key): boolean
    GetScancodeDown(scancode: Scancode): boolean
    GetScancodePress(scancode: Scancode): boolean
    GetScancodeRelease(scancode: Scancode): boolean
    GetMouseButtonDown(button: MouseButton): boolean
    GetMouseButtonPress(button: MouseButton): boolean
    GetMouseButtonRelease(button: MouseButton): boolean
    GetQualifierDown(qualifier: Qualifier): boolean
    GetQualifierPress(qualifier: Qualifier): boolean
    GetQualifierRelease(qualifier: Qualifier): boolean
    GetQualifiers(): number
    GetMousePosition(): IntVector2
    GetMouseMove(): IntVector2
    GetMouseMoveX(): number
    GetMouseMoveY(): number
    GetMouseMoveWheel(): number
    GetInputScale(): Vector2
    GetNumTouches(): number
    GetTouch(index: number): TouchState
    GetApiLevel(): number
    GetNumJoysticks(): number
    GetJoystick(id: number): JoystickState
    GetJoystickByIndex(index: number): JoystickState
    GetJoystickByName(name: string): JoystickState
    GetToggleFullscreen(): boolean
    GetScreenKeyboardSupport(): boolean
    GetWebGamepadPickerSupport(): boolean
    IsScreenJoystickVisible(id: number): boolean
    IsScreenKeyboardVisible(): boolean
    GetTouchEmulation(): boolean
    IsMouseVisible(): boolean
    IsMouseGrabbed(): boolean
    GetMouseMode(): MouseMode
    HasFocus(): boolean
    IsMinimized(): boolean
  }
  const Input: {}
  function GetInput(): Input
  const input: Input
}
