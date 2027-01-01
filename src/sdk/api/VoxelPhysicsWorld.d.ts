/** @noSelf */
declare module 'maker/internal' {
  type VoxelShadowVolumeQuery = number
  const VOXEL_SHADOW_QUERY_ACCURATE: VoxelShadowVolumeQuery
  const VOXEL_SHADOW_QUERY_SPARSE: VoxelShadowVolumeQuery
  const VOXEL_SHADOW_QUERY_SUPER_SPARSE: VoxelShadowVolumeQuery
  interface VoxelRaycastResult {
    hit: boolean
    position: Vector3
    normal: Vector3
    distance: number
    volume: VoxelVolume
    assembly: VoxelAssembly
    voxel: IntVector3
    material: number
    paletteDomain: number
    volumeId: number
  }
  const VoxelRaycastResult: {
    (): VoxelRaycastResult
    /** @noSelf */
    'new'(): VoxelRaycastResult
  }
  interface VoxelPaletteSlotStats {
    capacity: number
    resident: number
    pinned: number
    peakPinned: number
    overflows: number
    evictions: number
  }
  const VoxelPaletteSlotStats: {
    (): VoxelPaletteSlotStats
    /** @noSelf */
    'new'(): VoxelPaletteSlotStats
  }
  interface VoxelPhysicsWorld extends Omit<
    Component,
    | 'ddaRenderingEnabled'
    | 'bodyCount'
    | 'gravity'
    | 'volumeCount'
    | 'minFragmentVoxels'
    | 'maxFrozenFragments'
    | 'frozenFragmentCount'
    | 'spallChunkVoxels'
    | 'spallSpeed'
    | 'maxSpallChunks'
    | 'damageNoise'
    | 'stressBreakFactor'
    | 'contactEventThreshold'
    | 'minDamageableVoxels'
    | 'debrisMaxAge'
    | 'defaultFriction'
    | 'lastSpawnedFragmentCount'
    | 'waterEnabled'
    | 'waterLevel'
    | 'updateEnabled'
    | 'collisionSteps'
    | 'Update'
    | 'GetBodyCount'
    | 'SetGravity'
    | 'GetGravity'
    | 'CreateVolume'
    | 'CreateAssembly'
    | 'SetUpdateEnabled'
    | 'SetDerivedRenderingEnabled'
    | 'IsDerivedRenderingEnabled'
    | 'IsUpdateEnabled'
    | 'SetSimulationPaused'
    | 'IsSimulationPaused'
    | 'SetCollisionSteps'
    | 'GetCollisionSteps'
    | 'CreateVolumeFromModel'
    | 'CreateCharacter'
    | 'RemoveCharacter'
    | 'MoveCharacter'
    | 'GetCharacterPosition'
    | 'SetCharacterPosition'
    | 'GetCharacterLinearVelocity'
    | 'SetCharacterLinearVelocity'
    | 'IsCharacterOnGround'
    | 'GetCharacterGroundState'
    | 'GetCharacterGroundNormal'
    | 'GetCharacterGroundVelocity'
    | 'IsCharacterSwimming'
    | 'SetCharacterGravityFactor'
    | 'GetCharacterGravityFactor'
    | 'SetCharacterMass'
    | 'GetCharacterMass'
    | 'SetCharacterMaxStrength'
    | 'GetCharacterMaxStrength'
    | 'SetCharacterMaxSlopeAngle'
    | 'GetCharacterMaxSlopeAngle'
    | 'SetCharacterStepHeight'
    | 'GetCharacterStepHeight'
    | 'SetCharacterStickToFloorDistance'
    | 'GetCharacterStickToFloorDistance'
    | 'SetCharacterPenetrationRecoverySpeed'
    | 'GetCharacterPenetrationRecoverySpeed'
    | 'SetCharacterEnhancedInternalEdgeRemoval'
    | 'GetCharacterEnhancedInternalEdgeRemoval'
    | 'SetCharacterMaxNumHits'
    | 'GetCharacterMaxNumHits'
    | 'GetCharacterMaxHitsExceeded'
    | 'SetCharacterShape'
    | 'BeginGrab'
    | 'UpdateGrab'
    | 'EndGrab'
    | 'GetGrabbedVolume'
    | 'FinalizeVolume'
    | 'FinalizeVolumeAsDynamic'
    | 'RebuildDynamicProxy'
    | 'SetMinFragmentVoxels'
    | 'GetMinFragmentVoxels'
    | 'SetMaxFrozenFragments'
    | 'GetMaxFrozenFragments'
    | 'GetFrozenFragmentCount'
    | 'SetSpallChunkVoxels'
    | 'GetSpallChunkVoxels'
    | 'SetSpallSpeed'
    | 'GetSpallSpeed'
    | 'SetMaxSpallChunks'
    | 'GetMaxSpallChunks'
    | 'SetDamageNoise'
    | 'SetStressBreakFactor'
    | 'GetStressBreakFactor'
    | 'SetContactEventThreshold'
    | 'GetContactEventThreshold'
    | 'GetDamageNoise'
    | 'SetMinDamageableVoxels'
    | 'GetMinDamageableVoxels'
    | 'SetDebrisMaxAge'
    | 'GetDebrisMaxAge'
    | 'RemoveVolume'
    | 'ApplyRadialImpulse'
    | 'ApplyDamage'
    | 'ApplyDamageAtWorldPoint'
    | 'ApplyDamageCapsule'
    | 'ApplyDamageBox'
    | 'ApplyDamageCone'
    | 'GetMaterialAtWorldPoint'
    | 'ApplyFillAtWorldPoint'
    | 'GetVolumeCount'
    | 'GetVolume'
    | 'GetLastSpawnedFragmentCount'
    | 'GetLastSpawnedFragment'
    | 'OptimizeBroadPhase'
    | 'SetMeshStreamingEnabled'
    | 'IsMeshStreamingEnabled'
    | 'SetMeshStreamingDistance'
    | 'GetMeshStreamingDistance'
    | 'SetMeshStreamingReferencePosition'
    | 'ClearMeshStreamingReferencePosition'
    | 'SetDdaResidencySourcePosition'
    | 'RemoveDdaResidencySource'
    | 'ClearDdaResidencySources'
    | 'GetPendingMeshJobCount'
    | 'GetDdaStatsString'
    | 'GetNetworkStatsString'
    | 'SetMeshLodDistance'
    | 'GetMeshLodDistance'
    | 'SetMeshScreenCullSize'
    | 'GetMeshScreenCullSize'
    | 'SetPaletteEntry'
    | 'GetPaletteBankCount'
    | 'GetPaletteBankLimit'
    | 'GetPaletteSlotStats'
    | 'GetPaletteDebrisStyle'
    | 'GetPaletteColor'
    | 'GetPaletteHardness'
    | 'SetPaletteEntryPBR'
    | 'GetPaletteRoughness'
    | 'GetPaletteMetallic'
    | 'GetPaletteSpecular'
    | 'GetPaletteEmissive'
    | 'SetPaletteCutColor'
    | 'GetPaletteCutColor'
    | 'GetPaletteTexture'
    | 'GetPaletteMaterial'
    | 'SetDdaRenderingEnabled'
    | 'IsDdaRenderingEnabled'
    | 'InitializeShadowVolume'
    | 'InitializeShadowVolumeFromCurrentVolumes'
    | 'ShutdownShadowVolume'
    | 'IsShadowVolumeEnabled'
    | 'SetShadowVolumeQuery'
    | 'GetShadowVolumeQuery'
    | 'SetShadowVolumeJitter'
    | 'GetShadowVolumeJitter'
    | 'Raycast'
    | 'RaycastSingle'
    | 'RaycastGrid'
    | 'RaycastGridSingle'
    | 'SphereCast'
    | 'SetDefaultFriction'
    | 'GetDefaultFriction'
    | 'SetWaterEnabled'
    | 'IsWaterEnabled'
    | 'SetWaterLevel'
    | 'GetWaterLevel'
    | 'SetWaterDrag'
  > {
    ddaRenderingEnabled: boolean
    bodyCount: number
    gravity: Vector3
    volumeCount: number
    minFragmentVoxels: number
    maxFrozenFragments: number
    frozenFragmentCount: number
    spallChunkVoxels: number
    spallSpeed: number
    maxSpallChunks: number
    damageNoise: number
    stressBreakFactor: number
    contactEventThreshold: number
    minDamageableVoxels: number
    debrisMaxAge: number
    defaultFriction: number
    lastSpawnedFragmentCount: number
    waterEnabled: boolean
    waterLevel: number
    updateEnabled: boolean
    collisionSteps: number
    Update(timeStep: number, collisionSteps?: number): LuaMultiReturn<[undefined]>
    GetBodyCount(): number
    SetGravity(gravity: Vector3): LuaMultiReturn<[undefined]>
    GetGravity(): Vector3
    CreateVolume(
      dimX: number,
      dimY: number,
      dimZ: number,
      voxelSize: number,
      position: Vector3,
      rotation?: Quaternion,
      mode?: number,
    ): VoxelVolume
    CreateAssembly(rootVolume: VoxelVolume): VoxelAssembly
    SetUpdateEnabled(enable: boolean): LuaMultiReturn<[undefined]>
    SetDerivedRenderingEnabled(enable: boolean): LuaMultiReturn<[undefined]>
    IsDerivedRenderingEnabled(): boolean
    IsUpdateEnabled(): boolean
    SetSimulationPaused(paused: boolean): LuaMultiReturn<[undefined]>
    IsSimulationPaused(): boolean
    SetCollisionSteps(steps: number): LuaMultiReturn<[undefined]>
    GetCollisionSteps(): number
    CreateVolumeFromModel(
      model: VoxelModel,
      voxelSize: number,
      position: Vector3,
      rotation?: Quaternion,
      mode?: number,
    ): VoxelVolume
    CreateCharacter(height: number, radius: number, position: Vector3): number
    RemoveCharacter(handle: number): LuaMultiReturn<[undefined]>
    MoveCharacter(
      handle: number,
      desiredVelocity: Vector3,
      jumpSpeed: number,
      timeStep: number,
    ): LuaMultiReturn<[undefined]>
    GetCharacterPosition(handle: number): Vector3
    SetCharacterPosition(handle: number, position: Vector3): LuaMultiReturn<[undefined]>
    GetCharacterLinearVelocity(handle: number): Vector3
    SetCharacterLinearVelocity(handle: number, velocity: Vector3): LuaMultiReturn<[undefined]>
    IsCharacterOnGround(handle: number): boolean
    GetCharacterGroundState(handle: number): VoxelCharacterGroundState
    GetCharacterGroundNormal(handle: number): Vector3
    GetCharacterGroundVelocity(handle: number): Vector3
    IsCharacterSwimming(handle: number): boolean
    SetCharacterGravityFactor(handle: number, factor: number): LuaMultiReturn<[undefined]>
    GetCharacterGravityFactor(handle: number): number
    SetCharacterMass(handle: number, mass: number): LuaMultiReturn<[undefined]>
    GetCharacterMass(handle: number): number
    SetCharacterMaxStrength(handle: number, strength: number): LuaMultiReturn<[undefined]>
    GetCharacterMaxStrength(handle: number): number
    SetCharacterMaxSlopeAngle(handle: number, degrees: number): LuaMultiReturn<[undefined]>
    GetCharacterMaxSlopeAngle(handle: number): number
    SetCharacterStepHeight(handle: number, height: number): LuaMultiReturn<[undefined]>
    GetCharacterStepHeight(handle: number): number
    SetCharacterStickToFloorDistance(handle: number, distance: number): LuaMultiReturn<[undefined]>
    GetCharacterStickToFloorDistance(handle: number): number
    SetCharacterPenetrationRecoverySpeed(handle: number, speed: number): LuaMultiReturn<[undefined]>
    GetCharacterPenetrationRecoverySpeed(handle: number): number
    SetCharacterEnhancedInternalEdgeRemoval(
      handle: number,
      enable: boolean,
    ): LuaMultiReturn<[undefined]>
    GetCharacterEnhancedInternalEdgeRemoval(handle: number): boolean
    SetCharacterMaxNumHits(handle: number, maxHits: number): LuaMultiReturn<[undefined]>
    GetCharacterMaxNumHits(handle: number): number
    GetCharacterMaxHitsExceeded(handle: number): boolean
    SetCharacterShape(handle: number, height: number, radius: number): boolean
    BeginGrab(volume: VoxelVolume, worldPoint: Vector3): number
    UpdateGrab(
      handle: number,
      target: Vector3,
      timeStep: number,
      maxSpeed?: number,
      breakDistance?: number,
    ): boolean
    EndGrab(handle: number): LuaMultiReturn<[undefined]>
    GetGrabbedVolume(handle: number): VoxelVolume
    FinalizeVolume(volume: VoxelVolume): LuaMultiReturn<[undefined]>
    FinalizeVolumeAsDynamic(volume: VoxelVolume): LuaMultiReturn<[undefined]>
    RebuildDynamicProxy(volume: VoxelVolume): LuaMultiReturn<[undefined]>
    SetMinFragmentVoxels(voxels: number): LuaMultiReturn<[undefined]>
    GetMinFragmentVoxels(): number
    SetMaxFrozenFragments(count: number): LuaMultiReturn<[undefined]>
    GetMaxFrozenFragments(): number
    GetFrozenFragmentCount(): number
    SetSpallChunkVoxels(voxelsPerSide: number): LuaMultiReturn<[undefined]>
    GetSpallChunkVoxels(): number
    SetSpallSpeed(speed: number): LuaMultiReturn<[undefined]>
    GetSpallSpeed(): number
    SetMaxSpallChunks(count: number): LuaMultiReturn<[undefined]>
    GetMaxSpallChunks(): number
    SetDamageNoise(amount: number): LuaMultiReturn<[undefined]>
    SetStressBreakFactor(factor: number): LuaMultiReturn<[undefined]>
    GetStressBreakFactor(): number
    SetContactEventThreshold(minClosingSpeed: number): LuaMultiReturn<[undefined]>
    GetContactEventThreshold(): number
    GetDamageNoise(): number
    SetMinDamageableVoxels(voxels: number): LuaMultiReturn<[undefined]>
    GetMinDamageableVoxels(): number
    SetDebrisMaxAge(seconds: number): LuaMultiReturn<[undefined]>
    GetDebrisMaxAge(): number
    RemoveVolume(volume: VoxelVolume): LuaMultiReturn<[undefined]>
    ApplyRadialImpulse(
      worldCenter: Vector3,
      radius: number,
      impulse: number,
    ): LuaMultiReturn<[undefined]>
    ApplyDamage(
      volume: VoxelVolume,
      worldCenter: Vector3,
      radius: number,
      power?: number,
      scorchMaterial?: number,
      onlyMaterial?: number,
    ): number
    ApplyDamageAtWorldPoint(
      worldCenter: Vector3,
      radius: number,
      power?: number,
      scorchMaterial?: number,
      onlyMaterial?: number,
    ): number
    ApplyDamageCapsule(
      worldA: Vector3,
      worldB: Vector3,
      radius: number,
      power?: number,
      scorchMaterial?: number,
      onlyMaterial?: number,
    ): number
    ApplyDamageBox(
      worldCenter: Vector3,
      halfExtent: Vector3,
      rotation: Quaternion,
      power?: number,
      scorchMaterial?: number,
      onlyMaterial?: number,
    ): number
    ApplyDamageCone(
      apex: Vector3,
      direction: Vector3,
      halfAngleDeg: number,
      range: number,
      power?: number,
      scorchMaterial?: number,
      onlyMaterial?: number,
    ): number
    GetMaterialAtWorldPoint(worldPos: Vector3): number
    ApplyFillAtWorldPoint(worldCenter: Vector3, radius: number, material: number): number
    GetVolumeCount(): number
    GetVolume(index: number): VoxelVolume
    GetLastSpawnedFragmentCount(): number
    GetLastSpawnedFragment(index: number): VoxelVolume
    OptimizeBroadPhase(): LuaMultiReturn<[undefined]>
    SetMeshStreamingEnabled(enable: boolean): LuaMultiReturn<[undefined]>
    IsMeshStreamingEnabled(): boolean
    SetMeshStreamingDistance(distance: number): LuaMultiReturn<[undefined]>
    GetMeshStreamingDistance(): number
    SetMeshStreamingReferencePosition(position: Vector3): LuaMultiReturn<[undefined]>
    ClearMeshStreamingReferencePosition(): LuaMultiReturn<[undefined]>
    SetDdaResidencySourcePosition(sourceId: number, position: Vector3): boolean
    RemoveDdaResidencySource(sourceId: number): boolean
    ClearDdaResidencySources(): LuaMultiReturn<[undefined]>
    GetPendingMeshJobCount(): number
    GetDdaStatsString(): string
    GetNetworkStatsString(): string
    SetMeshLodDistance(distance: number): LuaMultiReturn<[undefined]>
    GetMeshLodDistance(): number
    SetMeshScreenCullSize(pixels: number): LuaMultiReturn<[undefined]>
    GetMeshScreenCullSize(): number
    SetPaletteEntry(
      index: number,
      color: Color,
      hardness: number,
      debrisStyle?: number,
      domain?: number,
    ): LuaMultiReturn<[undefined]>
    GetPaletteBankCount(domain?: number): number
    GetPaletteBankLimit(): number
    GetPaletteSlotStats(domain?: number): VoxelPaletteSlotStats
    GetPaletteDebrisStyle(index: number, domain?: number): number
    GetPaletteColor(index: number, domain?: number): Color
    GetPaletteHardness(index: number, domain?: number): number
    SetPaletteEntryPBR(
      index: number,
      roughness: number,
      metallic: number,
      specular: number,
      emissive?: Color,
      domain?: number,
    ): LuaMultiReturn<[undefined]>
    GetPaletteRoughness(index: number, domain?: number): number
    GetPaletteMetallic(index: number, domain?: number): number
    GetPaletteSpecular(index: number, domain?: number): number
    GetPaletteEmissive(index: number, domain?: number): Color
    SetPaletteCutColor(index: number, color: Color, domain?: number): LuaMultiReturn<[undefined]>
    GetPaletteCutColor(index: number, domain?: number): Color
    GetPaletteTexture(domain?: number): Texture2D
    GetPaletteMaterial(bank?: number, domain?: number): Material
    SetDdaRenderingEnabled(enable: boolean): LuaMultiReturn<[undefined]>
    IsDdaRenderingEnabled(): boolean
    InitializeShadowVolume(boundsMin: Vector3, boundsMax: Vector3, texelSize: number): boolean
    InitializeShadowVolumeFromCurrentVolumes(texelSize: number, sunExtend?: number): boolean
    ShutdownShadowVolume(): LuaMultiReturn<[undefined]>
    IsShadowVolumeEnabled(): boolean
    SetShadowVolumeQuery(query: VoxelShadowVolumeQuery): LuaMultiReturn<[undefined]>
    GetShadowVolumeQuery(): VoxelShadowVolumeQuery
    SetShadowVolumeJitter(scale: number): LuaMultiReturn<[undefined]>
    GetShadowVolumeJitter(): number
    Raycast(
      ray: Ray,
      maxDistance: number,
      collisionMask?: number,
    ): ReadonlyArray<VoxelRaycastResult>
    RaycastSingle(ray: Ray, maxDistance: number, collisionMask?: number): VoxelRaycastResult
    RaycastGrid(
      ray: Ray,
      maxDistance: number,
      layerMask?: number,
      ignoreVolume?: VoxelVolume,
    ): ReadonlyArray<VoxelRaycastResult>
    RaycastGridSingle(
      ray: Ray,
      maxDistance: number,
      layerMask?: number,
      ignoreVolume?: VoxelVolume,
    ): VoxelRaycastResult
    SphereCast(
      sphere: Sphere,
      direction: Vector3,
      maxDistance: number,
      collisionMask?: number,
    ): VoxelRaycastResult
    SetDefaultFriction(friction: number): LuaMultiReturn<[undefined]>
    GetDefaultFriction(): number
    SetWaterEnabled(enable: boolean): LuaMultiReturn<[undefined]>
    IsWaterEnabled(): boolean
    SetWaterLevel(level: number): LuaMultiReturn<[undefined]>
    GetWaterLevel(): number
    SetWaterDrag(linearDrag: number, angularDrag: number): LuaMultiReturn<[undefined]>
  }
  const VoxelPhysicsWorld: {}
  const VOXEL_PALETTE_REPLICATED: number
  const VOXEL_PALETTE_LOCAL: number
}
