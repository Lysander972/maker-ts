/** @noSelf */
declare module 'maker/internal' {
  /** CrowdAgentRequestedTarget enum values */
  type CrowdAgentRequestedTarget = number
  const CA_REQUESTEDTARGET_NONE: CrowdAgentRequestedTarget
  const CA_REQUESTEDTARGET_POSITION: CrowdAgentRequestedTarget
  const CA_REQUESTEDTARGET_VELOCITY: CrowdAgentRequestedTarget
  /** CrowdAgentTargetState enum values */
  type CrowdAgentTargetState = number
  const CA_TARGET_NONE: CrowdAgentTargetState
  const CA_TARGET_FAILED: CrowdAgentTargetState
  const CA_TARGET_VALID: CrowdAgentTargetState
  const CA_TARGET_REQUESTING: CrowdAgentTargetState
  const CA_TARGET_WAITINGFORQUEUE: CrowdAgentTargetState
  const CA_TARGET_WAITINGFORPATH: CrowdAgentTargetState
  const CA_TARGET_VELOCITY: CrowdAgentTargetState
  /** CrowdAgentState enum values */
  type CrowdAgentState = number
  const CA_STATE_INVALID: CrowdAgentState
  const CA_STATE_WALKING: CrowdAgentState
  const CA_STATE_OFFMESH: CrowdAgentState
  /** NavigationQuality enum values */
  type NavigationQuality = number
  const NAVIGATIONQUALITY_LOW: NavigationQuality
  const NAVIGATIONQUALITY_MEDIUM: NavigationQuality
  const NAVIGATIONQUALITY_HIGH: NavigationQuality
  /** NavigationPushiness enum values */
  type NavigationPushiness = number
  const NAVIGATIONPUSHINESS_LOW: NavigationPushiness
  const NAVIGATIONPUSHINESS_MEDIUM: NavigationPushiness
  const NAVIGATIONPUSHINESS_HIGH: NavigationPushiness
  const NAVIGATIONPUSHINESS_NONE: NavigationPushiness
  interface CrowdAgent extends Omit<
    Component,
    | 'targetPosition'
    | 'targetVelocity'
    | 'updateNodePosition'
    | 'maxAccel'
    | 'maxSpeed'
    | 'radius'
    | 'height'
    | 'queryFilterType'
    | 'obstacleAvoidanceType'
    | 'navigationQuality'
    | 'navigationPushiness'
    | 'position'
    | 'desiredVelocity'
    | 'actualVelocity'
    | 'requestedTargetType'
    | 'agentState'
    | 'targetState'
    | 'requestedTarget'
    | 'arrived'
    | 'inCrowd'
    | 'DrawDebugGeometry'
    | 'SetTargetPosition'
    | 'SetTargetVelocity'
    | 'ResetTarget'
    | 'SetUpdateNodePosition'
    | 'SetMaxAccel'
    | 'SetMaxSpeed'
    | 'SetRadius'
    | 'SetHeight'
    | 'SetQueryFilterType'
    | 'SetObstacleAvoidanceType'
    | 'SetNavigationQuality'
    | 'SetNavigationPushiness'
    | 'GetPosition'
    | 'GetDesiredVelocity'
    | 'GetActualVelocity'
    | 'GetTargetPosition'
    | 'GetTargetVelocity'
    | 'GetRequestedTargetType'
    | 'GetAgentState'
    | 'GetTargetState'
    | 'GetUpdateNodePosition'
    | 'GetMaxAccel'
    | 'GetMaxSpeed'
    | 'GetRadius'
    | 'GetHeight'
    | 'GetQueryFilterType'
    | 'GetObstacleAvoidanceType'
    | 'GetNavigationQuality'
    | 'GetNavigationPushiness'
    | 'HasRequestedTarget'
    | 'HasArrived'
    | 'IsInCrowd'
  > {
    targetPosition: Vector3
    targetVelocity: Vector3
    updateNodePosition: boolean
    maxAccel: number
    maxSpeed: number
    radius: number
    height: number
    queryFilterType: number
    obstacleAvoidanceType: number
    navigationQuality: NavigationQuality
    navigationPushiness: NavigationPushiness
    position: Vector3
    desiredVelocity: Vector3
    actualVelocity: Vector3
    requestedTargetType: CrowdAgentRequestedTarget
    agentState: CrowdAgentState
    targetState: CrowdAgentTargetState
    requestedTarget: boolean
    arrived: boolean
    inCrowd: boolean
    DrawDebugGeometry(depthTest: boolean): LuaMultiReturn<[undefined]>
    SetTargetPosition(position: Vector3): LuaMultiReturn<[undefined]>
    SetTargetVelocity(velocity: Vector3): LuaMultiReturn<[undefined]>
    ResetTarget(): LuaMultiReturn<[undefined]>
    SetUpdateNodePosition(unodepos: boolean): LuaMultiReturn<[undefined]>
    SetMaxAccel(maxAccel: number): LuaMultiReturn<[undefined]>
    SetMaxSpeed(maxSpeed: number): LuaMultiReturn<[undefined]>
    SetRadius(radius: number): LuaMultiReturn<[undefined]>
    SetHeight(height: number): LuaMultiReturn<[undefined]>
    SetQueryFilterType(queryFilterType: number): LuaMultiReturn<[undefined]>
    SetObstacleAvoidanceType(obstacleOvoidanceType: number): LuaMultiReturn<[undefined]>
    SetNavigationQuality(val: NavigationQuality): LuaMultiReturn<[undefined]>
    SetNavigationPushiness(val: NavigationPushiness): LuaMultiReturn<[undefined]>
    GetPosition(): Vector3
    GetDesiredVelocity(): Vector3
    GetActualVelocity(): Vector3
    GetTargetPosition(): Vector3
    GetTargetVelocity(): Vector3
    GetRequestedTargetType(): CrowdAgentRequestedTarget
    GetAgentState(): CrowdAgentState
    GetTargetState(): CrowdAgentTargetState
    GetUpdateNodePosition(): boolean
    GetMaxAccel(): number
    GetMaxSpeed(): number
    GetRadius(): number
    GetHeight(): number
    GetQueryFilterType(): number
    GetObstacleAvoidanceType(): number
    GetNavigationQuality(): NavigationQuality
    GetNavigationPushiness(): NavigationPushiness
    HasRequestedTarget(): boolean
    HasArrived(): boolean
    IsInCrowd(): boolean
  }
  const CrowdAgent: {}
}
