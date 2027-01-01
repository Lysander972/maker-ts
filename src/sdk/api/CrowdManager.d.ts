/** @noSelf */
declare module 'maker/internal' {
  interface CrowdManager extends Omit<
    Component,
    | 'maxAgents'
    | 'maxAgentRadius'
    | 'navigationMesh'
    | 'DrawDebugGeometry'
    | 'SetCrowdTarget'
    | 'SetCrowdVelocity'
    | 'ResetCrowdTarget'
    | 'SetMaxAgents'
    | 'SetMaxAgentRadius'
    | 'SetNavigationMesh'
    | 'SetIncludeFlags'
    | 'SetExcludeFlags'
    | 'SetAreaCost'
    | 'SetObstacleAvoidanceParams'
    | 'GetAgents'
    | 'FindNearestPoint'
    | 'MoveAlongSurface'
    | 'FindPath'
    | 'GetRandomPoint'
    | 'GetRandomPointInCircle'
    | 'GetDistanceToWall'
    | 'Raycast'
    | 'GetMaxAgents'
    | 'GetMaxAgentRadius'
    | 'GetNavigationMesh'
    | 'GetNumQueryFilterTypes'
    | 'GetNumAreas'
    | 'GetIncludeFlags'
    | 'GetExcludeFlags'
    | 'GetAreaCost'
    | 'GetNumObstacleAvoidanceTypes'
    | 'GetObstacleAvoidanceParams'
  > {
    maxAgents: number
    maxAgentRadius: number
    navigationMesh: NavigationMesh
    DrawDebugGeometry(depthTest: boolean): LuaMultiReturn<[undefined]>
    SetCrowdTarget(position: Vector3, node?: Node): LuaMultiReturn<[undefined]>
    SetCrowdVelocity(velocity: Vector3, node?: Node): LuaMultiReturn<[undefined]>
    ResetCrowdTarget(node?: Node): LuaMultiReturn<[undefined]>
    SetMaxAgents(agentCt: number): LuaMultiReturn<[undefined]>
    SetMaxAgentRadius(maxAgentRadius: number): LuaMultiReturn<[undefined]>
    SetNavigationMesh(navMesh: NavigationMesh): LuaMultiReturn<[undefined]>
    /** @param flags - unsigned short */
    SetIncludeFlags(queryFilterType: number, flags: number): LuaMultiReturn<[undefined]>
    /** @param flags - unsigned short */
    SetExcludeFlags(queryFilterType: number, flags: number): LuaMultiReturn<[undefined]>
    SetAreaCost(queryFilterType: number, areaID: number, cost: number): LuaMultiReturn<[undefined]>
    SetObstacleAvoidanceParams(
      obstacleAvoidanceType: number,
      params: CrowdObstacleAvoidanceParams,
    ): LuaMultiReturn<[undefined]>
    GetAgents(node?: Node, inCrowdFilter?: boolean): ReadonlyArray<CrowdAgent>
    FindNearestPoint(point: Vector3, queryFilterType: number): Vector3
    MoveAlongSurface(
      start: Vector3,
      end_: Vector3,
      queryFilterType: number,
      maxVisited?: number,
    ): Vector3
    FindPath(start: Vector3, end_: Vector3, queryFilterType: number): ReadonlyArray<Vector3>
    GetRandomPoint(queryFilterType: number): Vector3
    GetRandomPointInCircle(center: Vector3, radius: number, queryFilterType: number): Vector3
    GetDistanceToWall(
      point: Vector3,
      radius: number,
      queryFilterType: number,
      hitPos?: Vector3,
      hitNormal?: Vector3,
    ): number
    Raycast(start: Vector3, end_: Vector3, queryFilterType: number, hitNormal?: Vector3): Vector3
    GetMaxAgents(): number
    GetMaxAgentRadius(): number
    GetNavigationMesh(): NavigationMesh
    GetNumQueryFilterTypes(): number
    GetNumAreas(queryFilterType: number): number
    GetIncludeFlags(queryFilterType: number): number
    GetExcludeFlags(queryFilterType: number): number
    GetAreaCost(queryFilterType: number, areaID: number): number
    GetNumObstacleAvoidanceTypes(): number
    GetObstacleAvoidanceParams(obstacleAvoidanceType: number): CrowdObstacleAvoidanceParams
  }
  const CrowdManager: {}
}
