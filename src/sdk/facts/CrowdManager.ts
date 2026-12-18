import type { MakerApiEntry } from '../MakerApiFacts.ts'
// ---@meta
// --- Auto-generated from Navigation/CrowdManager
// ---@class CrowdManager : Component
// ---@field maxAgents integer
// ---@field maxAgentRadius number
// ---@field navigationMesh NavigationMesh
// ---@param depthTest boolean
// ---@return nil
// ---@param position Vector3
// ---@param node? Node
// ---@return nil
// ---@param velocity Vector3
// ---@param node? Node
// ---@return nil
// ---@param node? Node
// ---@return nil
// ---@param agentCt integer
// ---@return nil
// ---@param maxAgentRadius number
// ---@return nil
// ---@param navMesh NavigationMesh
// ---@return nil
// ---@param queryFilterType integer
// ---@param flags integer -- unsigned short
// ---@return nil
// ---@param queryFilterType integer
// ---@param flags integer -- unsigned short
// ---@return nil
// ---@param queryFilterType integer
// ---@param areaID integer
// ---@param cost number
// ---@return nil
// ---@param obstacleAvoidanceType integer
// ---@param params CrowdObstacleAvoidanceParams
// ---@return nil
// ---@param node? Node
// ---@param inCrowdFilter? boolean
// ---@return CrowdAgent[]
// ---@param point Vector3
// ---@param queryFilterType integer
// ---@return Vector3
// ---@param start Vector3
// ---@param end_ Vector3
// ---@param queryFilterType integer
// ---@param maxVisited? integer
// ---@return Vector3
// ---@param start Vector3
// ---@param end_ Vector3
// ---@param queryFilterType integer
// ---@return Vector3[]
// ---@param queryFilterType integer
// ---@return Vector3
// ---@param center Vector3
// ---@param radius number
// ---@param queryFilterType integer
// ---@return Vector3
// ---@param point Vector3
// ---@param radius number
// ---@param queryFilterType integer
// ---@param hitPos? Vector3
// ---@param hitNormal? Vector3
// ---@return number
// ---@param start Vector3
// ---@param end_ Vector3
// ---@param queryFilterType integer
// ---@param hitNormal? Vector3
// ---@return Vector3
// ---@return integer
// ---@return number
// ---@return NavigationMesh
// ---@return integer
// ---@param queryFilterType integer
// ---@return integer
// ---@param queryFilterType integer
// ---@return integer
// ---@param queryFilterType integer
// ---@return integer
// ---@param queryFilterType integer
// ---@param areaID integer
// ---@return number
// ---@return integer
// ---@param obstacleAvoidanceType integer
// ---@return CrowdObstacleAvoidanceParams
export class SourceFacts {
  private constructor() {}
  public static readonly entries: readonly MakerApiEntry[] = [
    {
      source: '.emmylua/CrowdManager.d.lua',
      line: 5,
      kind: 'class',
      owner: '',
      name: 'CrowdManager',
      documentation: '',
      invocation: 'global',
      declaration: 'CrowdManager : Component',
      annotations: [],
    },
    {
      source: '.emmylua/CrowdManager.d.lua',
      line: 6,
      kind: 'field',
      owner: 'CrowdManager',
      name: 'maxAgents',
      documentation: '',
      invocation: 'instance',
      declaration: 'maxAgents integer',
      annotations: [],
    },
    {
      source: '.emmylua/CrowdManager.d.lua',
      line: 7,
      kind: 'field',
      owner: 'CrowdManager',
      name: 'maxAgentRadius',
      documentation: '',
      invocation: 'instance',
      declaration: 'maxAgentRadius number',
      annotations: [],
    },
    {
      source: '.emmylua/CrowdManager.d.lua',
      line: 8,
      kind: 'field',
      owner: 'CrowdManager',
      name: 'navigationMesh',
      documentation: '',
      invocation: 'instance',
      declaration: 'navigationMesh NavigationMesh',
      annotations: [],
    },
    {
      source: '.emmylua/CrowdManager.d.lua',
      line: 9,
      kind: 'value',
      owner: '',
      name: 'CrowdManager',
      documentation: '',
      invocation: 'global',
      declaration: 'CrowdManager = {}',
      annotations: [],
    },
    {
      source: '.emmylua/CrowdManager.d.lua',
      line: 13,
      kind: 'function',
      owner: 'CrowdManager',
      name: 'DrawDebugGeometry',
      documentation: '',
      invocation: 'instance',
      declaration: 'CrowdManager:DrawDebugGeometry(depthTest) end',
      annotations: ['@param depthTest boolean', '@return nil'],
    },
    {
      source: '.emmylua/CrowdManager.d.lua',
      line: 18,
      kind: 'function',
      owner: 'CrowdManager',
      name: 'SetCrowdTarget',
      documentation: '',
      invocation: 'instance',
      declaration: 'CrowdManager:SetCrowdTarget(position, node) end',
      annotations: ['@param position Vector3', '@param node? Node', '@return nil'],
    },
    {
      source: '.emmylua/CrowdManager.d.lua',
      line: 23,
      kind: 'function',
      owner: 'CrowdManager',
      name: 'SetCrowdVelocity',
      documentation: '',
      invocation: 'instance',
      declaration: 'CrowdManager:SetCrowdVelocity(velocity, node) end',
      annotations: ['@param velocity Vector3', '@param node? Node', '@return nil'],
    },
    {
      source: '.emmylua/CrowdManager.d.lua',
      line: 27,
      kind: 'function',
      owner: 'CrowdManager',
      name: 'ResetCrowdTarget',
      documentation: '',
      invocation: 'instance',
      declaration: 'CrowdManager:ResetCrowdTarget(node) end',
      annotations: ['@param node? Node', '@return nil'],
    },
    {
      source: '.emmylua/CrowdManager.d.lua',
      line: 31,
      kind: 'function',
      owner: 'CrowdManager',
      name: 'SetMaxAgents',
      documentation: '',
      invocation: 'instance',
      declaration: 'CrowdManager:SetMaxAgents(agentCt) end',
      annotations: ['@param agentCt integer', '@return nil'],
    },
    {
      source: '.emmylua/CrowdManager.d.lua',
      line: 35,
      kind: 'function',
      owner: 'CrowdManager',
      name: 'SetMaxAgentRadius',
      documentation: '',
      invocation: 'instance',
      declaration: 'CrowdManager:SetMaxAgentRadius(maxAgentRadius) end',
      annotations: ['@param maxAgentRadius number', '@return nil'],
    },
    {
      source: '.emmylua/CrowdManager.d.lua',
      line: 39,
      kind: 'function',
      owner: 'CrowdManager',
      name: 'SetNavigationMesh',
      documentation: '',
      invocation: 'instance',
      declaration: 'CrowdManager:SetNavigationMesh(navMesh) end',
      annotations: ['@param navMesh NavigationMesh', '@return nil'],
    },
    {
      source: '.emmylua/CrowdManager.d.lua',
      line: 44,
      kind: 'function',
      owner: 'CrowdManager',
      name: 'SetIncludeFlags',
      documentation: '',
      invocation: 'instance',
      declaration: 'CrowdManager:SetIncludeFlags(queryFilterType, flags) end',
      annotations: [
        '@param queryFilterType integer',
        '@param flags integer -- unsigned short',
        '@return nil',
      ],
    },
    {
      source: '.emmylua/CrowdManager.d.lua',
      line: 49,
      kind: 'function',
      owner: 'CrowdManager',
      name: 'SetExcludeFlags',
      documentation: '',
      invocation: 'instance',
      declaration: 'CrowdManager:SetExcludeFlags(queryFilterType, flags) end',
      annotations: [
        '@param queryFilterType integer',
        '@param flags integer -- unsigned short',
        '@return nil',
      ],
    },
    {
      source: '.emmylua/CrowdManager.d.lua',
      line: 55,
      kind: 'function',
      owner: 'CrowdManager',
      name: 'SetAreaCost',
      documentation: '',
      invocation: 'instance',
      declaration: 'CrowdManager:SetAreaCost(queryFilterType, areaID, cost) end',
      annotations: [
        '@param queryFilterType integer',
        '@param areaID integer',
        '@param cost number',
        '@return nil',
      ],
    },
    {
      source: '.emmylua/CrowdManager.d.lua',
      line: 60,
      kind: 'function',
      owner: 'CrowdManager',
      name: 'SetObstacleAvoidanceParams',
      documentation: '',
      invocation: 'instance',
      declaration: 'CrowdManager:SetObstacleAvoidanceParams(obstacleAvoidanceType, params) end',
      annotations: [
        '@param obstacleAvoidanceType integer',
        '@param params CrowdObstacleAvoidanceParams',
        '@return nil',
      ],
    },
    {
      source: '.emmylua/CrowdManager.d.lua',
      line: 65,
      kind: 'function',
      owner: 'CrowdManager',
      name: 'GetAgents',
      documentation: '',
      invocation: 'instance',
      declaration: 'CrowdManager:GetAgents(node, inCrowdFilter) end',
      annotations: ['@param node? Node', '@param inCrowdFilter? boolean', '@return CrowdAgent[]'],
    },
    {
      source: '.emmylua/CrowdManager.d.lua',
      line: 70,
      kind: 'function',
      owner: 'CrowdManager',
      name: 'FindNearestPoint',
      documentation: '',
      invocation: 'instance',
      declaration: 'CrowdManager:FindNearestPoint(point, queryFilterType) end',
      annotations: ['@param point Vector3', '@param queryFilterType integer', '@return Vector3'],
    },
    {
      source: '.emmylua/CrowdManager.d.lua',
      line: 77,
      kind: 'function',
      owner: 'CrowdManager',
      name: 'MoveAlongSurface',
      documentation: '',
      invocation: 'instance',
      declaration: 'CrowdManager:MoveAlongSurface(start, end_, queryFilterType, maxVisited) end',
      annotations: [
        '@param start Vector3',
        '@param end_ Vector3',
        '@param queryFilterType integer',
        '@param maxVisited? integer',
        '@return Vector3',
      ],
    },
    {
      source: '.emmylua/CrowdManager.d.lua',
      line: 83,
      kind: 'function',
      owner: 'CrowdManager',
      name: 'FindPath',
      documentation: '',
      invocation: 'instance',
      declaration: 'CrowdManager:FindPath(start, end_, queryFilterType) end',
      annotations: [
        '@param start Vector3',
        '@param end_ Vector3',
        '@param queryFilterType integer',
        '@return Vector3[]',
      ],
    },
    {
      source: '.emmylua/CrowdManager.d.lua',
      line: 87,
      kind: 'function',
      owner: 'CrowdManager',
      name: 'GetRandomPoint',
      documentation: '',
      invocation: 'instance',
      declaration: 'CrowdManager:GetRandomPoint(queryFilterType) end',
      annotations: ['@param queryFilterType integer', '@return Vector3'],
    },
    {
      source: '.emmylua/CrowdManager.d.lua',
      line: 93,
      kind: 'function',
      owner: 'CrowdManager',
      name: 'GetRandomPointInCircle',
      documentation: '',
      invocation: 'instance',
      declaration: 'CrowdManager:GetRandomPointInCircle(center, radius, queryFilterType) end',
      annotations: [
        '@param center Vector3',
        '@param radius number',
        '@param queryFilterType integer',
        '@return Vector3',
      ],
    },
    {
      source: '.emmylua/CrowdManager.d.lua',
      line: 101,
      kind: 'function',
      owner: 'CrowdManager',
      name: 'GetDistanceToWall',
      documentation: '',
      invocation: 'instance',
      declaration:
        'CrowdManager:GetDistanceToWall(point, radius, queryFilterType, hitPos, hitNormal) end',
      annotations: [
        '@param point Vector3',
        '@param radius number',
        '@param queryFilterType integer',
        '@param hitPos? Vector3',
        '@param hitNormal? Vector3',
        '@return number',
      ],
    },
    {
      source: '.emmylua/CrowdManager.d.lua',
      line: 108,
      kind: 'function',
      owner: 'CrowdManager',
      name: 'Raycast',
      documentation: '',
      invocation: 'instance',
      declaration: 'CrowdManager:Raycast(start, end_, queryFilterType, hitNormal) end',
      annotations: [
        '@param start Vector3',
        '@param end_ Vector3',
        '@param queryFilterType integer',
        '@param hitNormal? Vector3',
        '@return Vector3',
      ],
    },
    {
      source: '.emmylua/CrowdManager.d.lua',
      line: 111,
      kind: 'function',
      owner: 'CrowdManager',
      name: 'GetMaxAgents',
      documentation: '',
      invocation: 'instance',
      declaration: 'CrowdManager:GetMaxAgents() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/CrowdManager.d.lua',
      line: 114,
      kind: 'function',
      owner: 'CrowdManager',
      name: 'GetMaxAgentRadius',
      documentation: '',
      invocation: 'instance',
      declaration: 'CrowdManager:GetMaxAgentRadius() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/CrowdManager.d.lua',
      line: 117,
      kind: 'function',
      owner: 'CrowdManager',
      name: 'GetNavigationMesh',
      documentation: '',
      invocation: 'instance',
      declaration: 'CrowdManager:GetNavigationMesh() end',
      annotations: ['@return NavigationMesh'],
    },
    {
      source: '.emmylua/CrowdManager.d.lua',
      line: 120,
      kind: 'function',
      owner: 'CrowdManager',
      name: 'GetNumQueryFilterTypes',
      documentation: '',
      invocation: 'instance',
      declaration: 'CrowdManager:GetNumQueryFilterTypes() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/CrowdManager.d.lua',
      line: 124,
      kind: 'function',
      owner: 'CrowdManager',
      name: 'GetNumAreas',
      documentation: '',
      invocation: 'instance',
      declaration: 'CrowdManager:GetNumAreas(queryFilterType) end',
      annotations: ['@param queryFilterType integer', '@return integer'],
    },
    {
      source: '.emmylua/CrowdManager.d.lua',
      line: 128,
      kind: 'function',
      owner: 'CrowdManager',
      name: 'GetIncludeFlags',
      documentation: '',
      invocation: 'instance',
      declaration: 'CrowdManager:GetIncludeFlags(queryFilterType) end',
      annotations: ['@param queryFilterType integer', '@return integer'],
    },
    {
      source: '.emmylua/CrowdManager.d.lua',
      line: 132,
      kind: 'function',
      owner: 'CrowdManager',
      name: 'GetExcludeFlags',
      documentation: '',
      invocation: 'instance',
      declaration: 'CrowdManager:GetExcludeFlags(queryFilterType) end',
      annotations: ['@param queryFilterType integer', '@return integer'],
    },
    {
      source: '.emmylua/CrowdManager.d.lua',
      line: 137,
      kind: 'function',
      owner: 'CrowdManager',
      name: 'GetAreaCost',
      documentation: '',
      invocation: 'instance',
      declaration: 'CrowdManager:GetAreaCost(queryFilterType, areaID) end',
      annotations: ['@param queryFilterType integer', '@param areaID integer', '@return number'],
    },
    {
      source: '.emmylua/CrowdManager.d.lua',
      line: 140,
      kind: 'function',
      owner: 'CrowdManager',
      name: 'GetNumObstacleAvoidanceTypes',
      documentation: '',
      invocation: 'instance',
      declaration: 'CrowdManager:GetNumObstacleAvoidanceTypes() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/CrowdManager.d.lua',
      line: 144,
      kind: 'function',
      owner: 'CrowdManager',
      name: 'GetObstacleAvoidanceParams',
      documentation: '',
      invocation: 'instance',
      declaration: 'CrowdManager:GetObstacleAvoidanceParams(obstacleAvoidanceType) end',
      annotations: ['@param obstacleAvoidanceType integer', '@return CrowdObstacleAvoidanceParams'],
    },
  ]
}
