/** @noSelf */
declare module 'maker/internal' {
  interface CharacterComponent extends Omit<
    Component,
    | 'controls'
    | 'rotationSpeed'
    | 'autoRotateToMoveDir'
    | 'airControlFactor'
    | 'airFriction'
    | 'airSpeedRatio'
    | 'walkSpeed'
    | 'runSpeed'
    | 'enableWalkMode'
    | 'applyRootMotion'
    | 'applyRootMotionChannels'
    | 'moveSpeed'
    | 'moving'
    | 'onGround'
    | 'jumping'
    | 'jumpStarted'
    | 'localVelocityX'
    | 'localVelocityY'
    | 'smoothMoveSpeed'
    | 'moveDirection'
    | 'SetRotationSpeed'
    | 'GetRotationSpeed'
    | 'SetAutoRotateToMoveDir'
    | 'GetAutoRotateToMoveDir'
    | 'SetAirControlFactor'
    | 'GetAirControlFactor'
    | 'SetAirFriction'
    | 'GetAirFriction'
    | 'SetAirSpeedRatio'
    | 'GetAirSpeedRatio'
    | 'SetWalkSpeed'
    | 'GetWalkSpeed'
    | 'SetRunSpeed'
    | 'GetRunSpeed'
    | 'SetEnableWalkMode'
    | 'GetEnableWalkMode'
    | 'SetApplyRootMotion'
    | 'GetApplyRootMotion'
    | 'SetApplyRootMotionChannels'
    | 'GetApplyRootMotionChannels'
    | 'GetMoveSpeed'
    | 'IsMoving'
    | 'IsOnGround'
    | 'IsJumping'
    | 'IsJumpStarted'
    | 'GetLocalVelocityX'
    | 'GetLocalVelocityY'
    | 'GetSmoothMoveSpeed'
    | 'GetMoveDirection'
  > {
    controls: Controls
    rotationSpeed: number
    autoRotateToMoveDir: boolean
    airControlFactor: number
    airFriction: number
    airSpeedRatio: number
    walkSpeed: number
    runSpeed: number
    enableWalkMode: boolean
    applyRootMotion: boolean
    applyRootMotionChannels: number
    moveSpeed: number
    moving: boolean
    onGround: boolean
    jumping: boolean
    jumpStarted: boolean
    localVelocityX: number
    localVelocityY: number
    smoothMoveSpeed: number
    moveDirection: number
    SetRotationSpeed(speed: number): LuaMultiReturn<[undefined]>
    GetRotationSpeed(): number
    SetAutoRotateToMoveDir(enable: boolean): LuaMultiReturn<[undefined]>
    GetAutoRotateToMoveDir(): boolean
    SetAirControlFactor(factor: number): LuaMultiReturn<[undefined]>
    GetAirControlFactor(): number
    SetAirFriction(friction: number): LuaMultiReturn<[undefined]>
    GetAirFriction(): number
    SetAirSpeedRatio(ratio: number): LuaMultiReturn<[undefined]>
    GetAirSpeedRatio(): number
    SetWalkSpeed(speed: number): LuaMultiReturn<[undefined]>
    GetWalkSpeed(): number
    SetRunSpeed(speed: number): LuaMultiReturn<[undefined]>
    GetRunSpeed(): number
    SetEnableWalkMode(enable: boolean): LuaMultiReturn<[undefined]>
    GetEnableWalkMode(): boolean
    SetApplyRootMotion(enable: boolean): LuaMultiReturn<[undefined]>
    GetApplyRootMotion(): boolean
    SetApplyRootMotionChannels(channels: number): LuaMultiReturn<[undefined]>
    GetApplyRootMotionChannels(): number
    GetMoveSpeed(): number
    IsMoving(): boolean
    IsOnGround(): boolean
    IsJumping(): boolean
    IsJumpStarted(): boolean
    GetLocalVelocityX(): number
    GetLocalVelocityY(): number
    GetSmoothMoveSpeed(): number
    GetMoveDirection(): number
  }
  const CharacterComponent: {
    (): CharacterComponent
    /** @noSelf */
    'new'(): CharacterComponent
  }
  const CTRL_FORWARD: number
  const CTRL_BACK: number
  const CTRL_LEFT: number
  const CTRL_RIGHT: number
  const CTRL_JUMP: number
  const CTRL_RUN: number
  const WALK_SPEED: number
  const RUN_SPEED: number
  const WALK_FORCE: number
  const MOVE_FORCE: number
  const INAIR_MOVE_FORCE: number
  const BRAKE_FORCE: number
  const JUMP_FORCE: number
  const YAW_SENSITIVITY: number
  const INAIR_THRESHOLD_TIME: number
}
