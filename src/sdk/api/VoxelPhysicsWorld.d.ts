/** @noSelf */
declare module 'maker/internal' {
  /** VoxelShadowVolumeQuery enum values */
  type VoxelShadowVolumeQuery = number
  /** Trace the complete voxel occupancy hierarchy for every shadow ray. */
  const VOXEL_SHADOW_QUERY_ACCURATE: VoxelShadowVolumeQuery
  /** Trace the sparse hierarchy used by the default lighting path. */
  const VOXEL_SHADOW_QUERY_SPARSE: VoxelShadowVolumeQuery
  /** Use the cheapest banded ambient shadow approximation. */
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
    /** Domain in which the material index is interpreted. */
    paletteDomain: number
    volumeId: number
  }
  const VoxelRaycastResult: {
    (): VoxelRaycastResult
    /** @noSelf */
    'new'(): VoxelRaycastResult
  }
  interface VoxelPaletteSlotStats {
    /** Slots in the palette atlas (256 with the Legacy layout). */
    capacity: number
    /** Slots currently holding a bank, referenced or cached. */
    resident: number
    /** Slots referenced by at least one attached volume. */
    pinned: number
    /** Highest pinned count observed. */
    peakPinned: number
    /** Requests that found no free slot and rendered with bank 0 instead. */
    overflows: number
    /** Cached banks evicted to make room for another bank. */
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
    /**
     * Step the simulation. collisionSteps is the solver's substep count. Called
     * automatically on the scene subsystem update; call directly only when self-pacing
     * with SetUpdateEnabled(false).
     */
    Update(timeStep: number, collisionSteps?: number): LuaMultiReturn<[undefined]>
    /**
     * Number of bodies currently in the world. Present so callers can observe the
     * world without reaching for the solver.
     */
    GetBodyCount(): number
    /**
     * Gravity shared by dynamic voxel bodies, vehicles, debris and characters. Individual
     * bodies and characters multiply this vector by their gravity factor.
     */
    SetGravity(gravity: Vector3): LuaMultiReturn<[undefined]>
    /** Return gravity acceleration in world space, in metres per second squared. */
    GetGravity(): Vector3
    /** Create volume. */
    CreateVolume(
      dimX: number,
      dimY: number,
      dimZ: number,
      voxelSize: number,
      position: Vector3,
      rotation?: Quaternion,
      mode?: number,
    ): VoxelVolume
    /** Create a Scene-owned assembly and immediately adopt rootVolume as its first member. */
    CreateAssembly(rootVolume: VoxelVolume): VoxelAssembly
    /**
     * Whether the component steps itself on the scene subsystem update (default true).
     * Turn off to pace the simulation manually through Update — fixed-timestep loops,
     * lockstep netcode, tests.
     */
    SetUpdateEnabled(enable: boolean): LuaMultiReturn<[undefined]>
    /** Disable derived voxel rendering while retaining CPU data, physics and queries. */
    SetDerivedRenderingEnabled(enable: boolean): LuaMultiReturn<[undefined]>
    IsDerivedRenderingEnabled(): boolean
    /** Return true if fixed-step simulation updates are enabled. */
    IsUpdateEnabled(): boolean
    /** Freeze solver stepping while continuing rendering, residency and background jobs. */
    SetSimulationPaused(paused: boolean): LuaMultiReturn<[undefined]>
    /** Return true if solver stepping is paused for editor or tool use. */
    IsSimulationPaused(): boolean
    /** Solver substep count used by the automatic step. */
    SetCollisionSteps(steps: number): LuaMultiReturn<[undefined]>
    /** Return collision steps. */
    GetCollisionSteps(): number
    /**
     * Create an empty volume as a child of this world's Node, and fill it through the
     * component's grid.
     */
    CreateVolumeFromModel(
      model: VoxelModel,
      voxelSize: number,
      position: Vector3,
      rotation?: Quaternion,
      mode?: number,
    ): VoxelVolume
    /**
     * Create a kinematic character backed by Jolt CharacterVirtual. height is the full standing
     * height (capsule top to bottom); position and GetCharacterPosition refer to the FEET.
     */
    CreateCharacter(height: number, radius: number, position: Vector3): number
    /** Remove the character referenced by the handle. */
    RemoveCharacter(handle: number): LuaMultiReturn<[undefined]>
    /**
     * Drive one frame of movement. desiredVelocity is walk intent in the XZ plane (its Y is
     * ignored on land); gravity integrates internally, and jumpSpeed > 0 while grounded
     * launches a jump. Call once per rendered frame with that frame's timeStep — the character
     * sweeps against whatever the world looks like right now, including this frame's damage.
     */
    MoveCharacter(
      handle: number,
      desiredVelocity: Vector3,
      jumpSpeed: number,
      timeStep: number,
    ): LuaMultiReturn<[undefined]>
    /** World position of the feet. */
    GetCharacterPosition(handle: number): Vector3
    /** Set character position. */
    SetCharacterPosition(handle: number, position: Vector3): LuaMultiReturn<[undefined]>
    /** Return character linear velocity. */
    GetCharacterLinearVelocity(handle: number): Vector3
    /** Set character linear velocity. */
    SetCharacterLinearVelocity(handle: number, velocity: Vector3): LuaMultiReturn<[undefined]>
    /** Return true if the character has walkable support. */
    IsCharacterOnGround(handle: number): boolean
    /** Return character ground state. */
    GetCharacterGroundState(handle: number): VoxelCharacterGroundState
    /** Return character ground normal. */
    GetCharacterGroundNormal(handle: number): Vector3
    /** Return character ground velocity. */
    GetCharacterGroundVelocity(handle: number): Vector3
    /**
     * True while MoveCharacter is in swim mode (water enabled and past chest depth). While
     * swimming, desiredVelocity.y is the dive/ascend intent. Use this for animation, camera bob
     * and UI hints.
     */
    IsCharacterSwimming(handle: number): boolean
    /** Set character gravity factor. */
    SetCharacterGravityFactor(handle: number, factor: number): LuaMultiReturn<[undefined]>
    /** Return character gravity factor. */
    GetCharacterGravityFactor(handle: number): number
    /** Set character mass. */
    SetCharacterMass(handle: number, mass: number): LuaMultiReturn<[undefined]>
    /** Return character mass. */
    GetCharacterMass(handle: number): number
    /** Set character max strength. */
    SetCharacterMaxStrength(handle: number, strength: number): LuaMultiReturn<[undefined]>
    /** Return character max strength. */
    GetCharacterMaxStrength(handle: number): number
    /** Set character max slope angle. */
    SetCharacterMaxSlopeAngle(handle: number, degrees: number): LuaMultiReturn<[undefined]>
    /** Return character max slope angle. */
    GetCharacterMaxSlopeAngle(handle: number): number
    /** Set character step height. */
    SetCharacterStepHeight(handle: number, height: number): LuaMultiReturn<[undefined]>
    /** Return character step height. */
    GetCharacterStepHeight(handle: number): number
    /** Set character stick to floor distance. */
    SetCharacterStickToFloorDistance(handle: number, distance: number): LuaMultiReturn<[undefined]>
    /** Return character stick to floor distance. */
    GetCharacterStickToFloorDistance(handle: number): number
    /** Set character penetration recovery speed. */
    SetCharacterPenetrationRecoverySpeed(handle: number, speed: number): LuaMultiReturn<[undefined]>
    /** Return character penetration recovery speed. */
    GetCharacterPenetrationRecoverySpeed(handle: number): number
    /** Set character enhanced internal edge removal. */
    SetCharacterEnhancedInternalEdgeRemoval(
      handle: number,
      enable: boolean,
    ): LuaMultiReturn<[undefined]>
    /** Return true if enhanced internal edge removal is enabled for the character. */
    GetCharacterEnhancedInternalEdgeRemoval(handle: number): boolean
    /** Set character max num hits. */
    SetCharacterMaxNumHits(handle: number, maxHits: number): LuaMultiReturn<[undefined]>
    /** Return character max num hits. */
    GetCharacterMaxNumHits(handle: number): number
    /** Return true if the character's last update exceeded its contact limit. */
    GetCharacterMaxHitsExceeded(handle: number): boolean
    /**
     * Change capsule dimensions without moving its feet. Returns false when growing would
     * overlap the world (standing up below a low ceiling).
     */
    SetCharacterShape(handle: number, height: number, radius: number): boolean
    /**
     * Begin a generic constraint-solver grab using a kinematic anchor and compliant leash. The
     * same grab drags loose debris, swings hinged doors and slides drawers. Frozen debris is a
     * legitimate target and is woken; authored static structure refuses and returns INVALID_GRAB.
     * UpdateGrab returns false once released, the volume dies or the load falls breakDistance
     * behind.
     */
    BeginGrab(volume: VoxelVolume, worldPoint: Vector3): number
    /**
     * Steer the anchor toward target (the hand), speed-clamped to maxSpeed. Returns false
     * once the grab has ended — released, the volume died or moved to another assembly body,
     * or the load fell more than breakDistance behind the hand (stuck behind a wall, door at
     * its limit while the player keeps walking, too heavy to follow). Callers drop the handle
     * on false.
     */
    UpdateGrab(
      handle: number,
      target: Vector3,
      timeStep: number,
      maxSpeed?: number,
      breakDistance?: number,
    ): boolean
    /** End the grab and retire its runtime handle. */
    EndGrab(handle: number): LuaMultiReturn<[undefined]>
    /** Return the volume referenced by a live grab handle, or null. */
    GetGrabbedVolume(handle: number): VoxelVolume
    /**
     * Publish a volume's collision to the simulation as immovable world geometry. Call once its
     * voxels are filled in. This and FinalizeVolumeAsDynamic give a script-created volume, or one
     * loaded non-collidable, its first body and pick its type; SetCollidable and re-enabling never
     * do. Does nothing when the volume already has a body, and ignores the collidable flag.
     */
    FinalizeVolume(volume: VoxelVolume): LuaMultiReturn<[undefined]>
    /**
     * Same, but as a movable body: a vehicle chassis, a wheel, a pushable crate. A part may be
     * made non-collidable, finalized and jointed, and turned collidable once it is assembled.
     */
    FinalizeVolumeAsDynamic(volume: VoxelVolume): LuaMultiReturn<[undefined]>
    /**
     * Rebuild a dynamic volume's collision from its current voxels after editing its grid
     * directly. Damage operations do this automatically.
     */
    RebuildDynamicProxy(volume: VoxelVolume): LuaMultiReturn<[undefined]>
    /** Components smaller than this are deleted rather than released as fragments. */
    SetMinFragmentVoxels(voxels: number): LuaMultiReturn<[undefined]>
    /** Return min fragment voxels. */
    GetMinFragmentVoxels(): number
    /** Cap on simultaneously existing frozen fragments. Exceeding it evicts the oldest. */
    SetMaxFrozenFragments(count: number): LuaMultiReturn<[undefined]>
    /** Return max frozen fragments. */
    GetMaxFrozenFragments(): number
    /** Return frozen fragment count. */
    GetFrozenFragmentCount(): number
    /**
     * Side length, in voxels, of the lattice that removed material is grouped into before being
     * thrown clear as debris. Severing alone yields almost no rubble because a hole through the
     * middle of a building disconnects nothing. Zero — the default — disables spall entirely and
     * restores pure subtraction.
     */
    SetSpallChunkVoxels(voxelsPerSide: number): LuaMultiReturn<[undefined]>
    /** Return spall chunk voxels. */
    GetSpallChunkVoxels(): number
    /** Speed, in m/s, that debris is thrown away from the point of impact. */
    SetSpallSpeed(speed: number): LuaMultiReturn<[undefined]>
    /** Return spall speed. */
    GetSpallSpeed(): number
    /**
     * Upper bound on debris chunks thrown by one damage event. Default 12. Raise together with a
     * smaller chunk size or finer rubble is silently truncated.
     */
    SetMaxSpallChunks(count: number): LuaMultiReturn<[undefined]>
    /** Return max spall chunks. */
    GetMaxSpallChunks(): number
    /**
     * Raggedness of the damage boundary, 0 (off, default) to 1. Fine voxels approximate the
     * damage shape so precisely that holes look machined; noise restores a smashed edge.
     */
    SetDamageNoise(amount: number): LuaMultiReturn<[undefined]>
    /**
     * Stress-break heuristic: after damage, a nearly-severed structure snaps at its weakest
     * horizontal layer instead of hanging off a sliver forever.
     */
    SetStressBreakFactor(factor: number): LuaMultiReturn<[undefined]>
    /** Return stress break factor. */
    GetStressBreakFactor(): number
    /**
     * Contact events (E_VOXELCONTACT): bodies hitting each other harder than this closing
     * speed (m/s) raise an event — the hook for impact sounds and hit-by-debris damage.
     * 0 (the default) disables collection entirely.
     */
    SetContactEventThreshold(minClosingSpeed: number): LuaMultiReturn<[undefined]>
    /** Return contact event threshold. */
    GetContactEventThreshold(): number
    /** Return damage noise. */
    GetDamageNoise(): number
    /**
     * Rubble at or below this many voxels ignores further damage (Teardown-style inert pebbles).
     * Zero (default) disables.
     */
    SetMinDamageableVoxels(voxels: number): LuaMultiReturn<[undefined]>
    /** Return min damageable voxels. */
    GetMinDamageableVoxels(): number
    /**
     * Seconds a frozen piece of rubble may exist before being quietly removed. Zero (default)
     * disables. Only evictable rubble ages; structure never expires. Together with the cap this
     * gives the debris field a lifetime as well as a size.
     */
    SetDebrisMaxAge(seconds: number): LuaMultiReturn<[undefined]>
    /** Return debris max age. */
    GetDebrisMaxAge(): number
    /**
     * Remove a volume's Node from the scene and destroy it. A standalone volume's solver body
     * leaves at once; the rest of its world state goes at the next safe point. A volume that a
     * script still holds stays alive, detached from this world, until the script lets go.
     * Putting its Node back rejoins it with the joints on that Node. A joint on another Node
     * that names it needs VoxelConstraint::SetOtherVolume again.
     */
    RemoveVolume(volume: VoxelVolume): LuaMultiReturn<[undefined]>
    /**
     * Push everything dynamic within radius away from a point, waking frozen rubble first
     * so a blast scatters the debris field instead of only nudging what already moves.
     * impulse is in N*s at the centre, falling off linearly to zero at the radius.
     */
    ApplyRadialImpulse(
      worldCenter: Vector3,
      radius: number,
      impulse: number,
    ): LuaMultiReturn<[undefined]>
    /**
     * Remove every voxel whose centre falls inside a world-space sphere, then re-check
     * connectivity.
     */
    ApplyDamage(
      volume: VoxelVolume,
      worldCenter: Vector3,
      radius: number,
      power?: number,
      scorchMaterial?: number,
      onlyMaterial?: number,
    ): number
    /**
     * Damage whatever is at a world position, without the caller having to know which volume that
     * is. A non-zero scorchMaterial repaints the surviving shell just outside the carve with that
     * palette slot for burn or saw marks. Only volumes in this world's scene count: one whose
     * Node was removed is skipped at once, even while a script still holds it.
     */
    ApplyDamageAtWorldPoint(
      worldCenter: Vector3,
      radius: number,
      power?: number,
      scorchMaterial?: number,
      onlyMaterial?: number,
    ): number
    /**
     * Segment-swept damage: everything within `radius` of the segment [worldA, worldB] is
     * carved. The saw/slash/laser primitive — a thin long capsule cuts a wall in half.
     * Broadcast like ApplyDamageAtWorldPoint: every volume the capsule's bounds reach.
     */
    ApplyDamageCapsule(
      worldA: Vector3,
      worldB: Vector3,
      radius: number,
      power?: number,
      scorchMaterial?: number,
      onlyMaterial?: number,
    ): number
    /** Oriented-box damage. A thin box is the plane-cut primitive. */
    ApplyDamageBox(
      worldCenter: Vector3,
      halfExtent: Vector3,
      rotation: Quaternion,
      power?: number,
      scorchMaterial?: number,
      onlyMaterial?: number,
    ): number
    /**
     * Directional cone damage: apex at `apex`, opening `halfAngleDeg` around `direction`,
     * reaching `range`. The breaching-charge/shotgun-blast primitive — carves forward, not
     * isotropically.
     */
    ApplyDamageCone(
      apex: Vector3,
      direction: Vector3,
      halfAngleDeg: number,
      range: number,
      power?: number,
      scorchMaterial?: number,
      onlyMaterial?: number,
    ): number
    /**
     * Palette index of the solid voxel at a world position, or -1 if the point is empty or
     * outside every volume. The non-destructive read tools want before deciding what to do:
     * footstep sounds, hit sparks vs splinters, "this is rock, bring explosives" prompts.
     */
    GetMaterialAtWorldPoint(worldPos: Vector3): number
    /**
     * The build counterpart of ApplyDamageAtWorldPoint: fill EMPTY voxels within the sphere
     * with `material`, in every existing volume the sphere reaches. Existing solids are left
     * untouched (their material included). Dynamic volumes get their proxy and mass rebuilt.
     * Returns the number of voxels added. Does NOT create new volumes where none exist.
     * Skips volumes outside this world's scene, like ApplyDamageAtWorldPoint.
     */
    ApplyFillAtWorldPoint(worldCenter: Vector3, radius: number, material: number): number
    /**
     * Volumes this world is simulating, in creation order. A removed volume can keep its slot
     * until the end of the world's next Update, so the count may drop a frame late. Until then
     * GetVolume may return nil for it, or the removed volume itself while a script holds it.
     */
    GetVolumeCount(): number
    /** Return volume. */
    GetVolume(index: number): VoxelVolume
    /**
     * Indexed view of the same list. Scripts cannot hand over a caller-owned array, so they
     * walk it instead.
     */
    GetLastSpawnedFragmentCount(): number
    /** Return last spawned fragment. */
    GetLastSpawnedFragment(index: number): VoxelVolume
    /** Rebuild the broad phase. Worth one call after the initial batch of static bodies. */
    OptimizeBroadPhase(): LuaMultiReturn<[undefined]>
    /**
     * Enable distance-based mesh streaming. The render mesh is a discardable cache of the grid:
     * when enabled (default), distant volumes drop their GPU mesh and rebuild in the background
     * when the camera returns; when disabled, everything stays meshed permanently. Damage
     * remeshing stays asynchronous either way. This per-world scene attribute is serialized and replicated.
     */
    SetMeshStreamingEnabled(enable: boolean): LuaMultiReturn<[undefined]>
    /** Return true if distance-based mesh streaming is enabled. */
    IsMeshStreamingEnabled(): boolean
    /**
     * Distance (meters, from the streaming reference position to the volume's world
     * bounds) beyond which a volume's mesh is dropped. Rebuild kicks in at a hysteresis
     * margin inside this, so a camera hovering on the boundary does not thrash.
     * Serialized and replicated; defaults to 400. The setter clamps to at least 1.
     */
    SetMeshStreamingDistance(distance: number): LuaMultiReturn<[undefined]>
    /** Return mesh streaming distance. */
    GetMeshStreamingDistance(): number
    /**
     * Where "the camera" is for streaming decisions. Auto-follows viewport 0's camera
     * every frame when one exists; setting this pins it explicitly — for split-screen
     * policy, server-side authority, or headless tests, where no Renderer camera exists.
     */
    SetMeshStreamingReferencePosition(position: Vector3): LuaMultiReturn<[undefined]>
    /** Back to auto-following viewport 0. */
    ClearMeshStreamingReferencePosition(): LuaMultiReturn<[undefined]>
    /**
     * Add or update a scene-scoped secondary DDA residency source. It forms a
     * union with the primary pin/camera source. Zero and ~0ull are reserved;
     * Lua callers should use positive IDs no greater than 2^53 so identity is exact.
     */
    SetDdaResidencySourcePosition(sourceId: number, position: Vector3): boolean
    /**
     * Remove one secondary source without changing the primary source. Lua callers
     * should use positive IDs no greater than 2^53 so identity is exact.
     */
    RemoveDdaResidencySource(sourceId: number): boolean
    /** Remove every secondary source. The primary pin/camera is unchanged. */
    ClearDdaResidencySources(): LuaMultiReturn<[undefined]>
    /**
     * Background mesh jobs submitted but not yet landed. "Volume not dirty" alone does
     * not mean its surface is current — dirty clears at submission; this is the other
     * half of convergence. Tests and load-progress UI poll it.
     */
    GetPendingMeshJobCount(): number
    /**
     * Stable key=value Dense DDA atlas/upload/job telemetry. The query never creates
     * atlas or table resources and is intended for deterministic baseline fixtures.
     */
    GetDdaStatsString(): string
    /** Read current voxel content synchronization diagnostics without changing state. */
    GetNetworkStatsString(): string
    /**
     * Distance (meters) of the first LOD ring boundary: volumes closer than this mesh
     * at full resolution, then each ring doubles (LOD1 to 2x, LOD2 to 4x, capped at
     * VOXEL_MAX_MESH_LOD). 0 disables LOD entirely (everything meshes at level 0 — the
     * PR2 behaviour and the triage lever when a LOD artefact is suspected). Ring
     * changes rebuild through the async pipeline build-before-teardown, so crossing a
     * boundary never blanks a building. Serialized and replicated; defaults to 100.
     * The setter clamps negative distances to zero.
     */
    SetMeshLodDistance(distance: number): LuaMultiReturn<[undefined]>
    /** Return mesh lod distance. */
    GetMeshLodDistance(): number
    /**
     * Screen-size cull: a volume whose world bounds project smaller than this many
     * pixels (vertically, against viewport 0's camera) is streamed out entirely — at
     * that size it is sub-pixel noise, and distant scenes are mostly such volumes.
     * Needs a real camera for the pixel conversion; with none (headless, pinned
     * reference without a Renderer) the cull is inert. 0 disables. Default 4.
     */
    SetMeshScreenCullSize(pixels: number): LuaMultiReturn<[undefined]>
    /** Return mesh screen cull size. */
    GetMeshScreenCullSize(): number
    /**
     * Define a palette entry: the flat colour its voxels render with, and the hardness a damage
     * call must match or exceed to remove them. Entry 0 defaults to white with hardness 0.
     * debrisStyle: 0 = removed material spalls into lumps as usual; 1 = shatters to dust
     * (glass) — the hole appears but no debris spawns from it.
     * index is GLOBAL (bank * 256 + slot); writing past the current bank count allocates
     * banks up to it (below GetPaletteBankLimit()). Indices 0-255 remain the original scene-wide
     * bank 0, so pre-bank scripts keep working; a volume's bank is chosen at bake.
     */
    SetPaletteEntry(
      index: number,
      color: Color,
      hardness: number,
      debrisStyle?: number,
      domain?: number,
    ): LuaMultiReturn<[undefined]>
    /** Banks allocated so far (>= 1; bank 0 always exists). */
    GetPaletteBankCount(domain?: number): number
    /**
     * Highest bank count this world may allocate per palette domain: 256 with the Legacy
     * palette layout, 16384 with the Virtualized layout (engine.json voxel.palette.layout).
     */
    GetPaletteBankLimit(): number
    /**
     * GPU palette slot occupancy for a domain; use it to tune engine.json
     * voxel.palette.slot_capacity (overflows > 0 means some banks rendered as bank 0).
     */
    GetPaletteSlotStats(domain?: number): VoxelPaletteSlotStats
    /** Return palette debris style. */
    GetPaletteDebrisStyle(index: number, domain?: number): number
    /** Return a color from the selected domain. */
    GetPaletteColor(index: number, domain?: number): Color
    /** Return palette hardness. */
    GetPaletteHardness(index: number, domain?: number): number
    /**
     * PBR surface parameters of an entry: how its voxels respond to light, on top of the flat
     * colour above. Defaults (roughness 0.85, metallic 0, specular 0.5, no emission) match
     * what the voxel technique hard-coded before the palette carried materials, so untouched
     * entries render exactly as they always did. emissive is a colour whose ALPHA is the
     * intensity, 0..16: final emission = rgb * a. The ceiling exists because the texture
     * mirror is plain RGBA8 — intensity quantises to 1/16 steps, plenty for bloom while
     * keeping the palette a dumb small texture. Imported .vox MATL chunks land here; this
     * override wins over the import, same contract as SetPaletteEntry vs the MATL hardness
     * table.
     */
    SetPaletteEntryPBR(
      index: number,
      roughness: number,
      metallic: number,
      specular: number,
      emissive?: Color,
      domain?: number,
    ): LuaMultiReturn<[undefined]>
    /** Return palette roughness. */
    GetPaletteRoughness(index: number, domain?: number): number
    /** Return palette metallic. */
    GetPaletteMetallic(index: number, domain?: number): number
    /** Return palette specular. */
    GetPaletteSpecular(index: number, domain?: number): number
    /** Return palette emissive. */
    GetPaletteEmissive(index: number, domain?: number): Color
    /**
     * Colour freshly exposed cross-sections of this entry render with (the interior-bit path;
     * see VoxelGrid's interior mask). Unset entries derive albedo * 0.6 — material seen in
     * section reads darker than its painted skin, the Teardown default. Setting it makes the
     * cut a material of its own: pale timber inside dark bark, mortar grey inside brick.
     */
    SetPaletteCutColor(index: number, color: Color, domain?: number): LuaMultiReturn<[undefined]>
    /** Return palette cut color. */
    GetPaletteCutColor(index: number, domain?: number): Color
    /**
     * The palette atlas the voxel shaders sample, one per domain. Each resident bank occupies a
     * 256 x 4 slot: row 0 albedo, row 1 roughness/metallic/specular, row 2 emissive
     * (a = intensity/16), row 3 cut-face colour. The layout follows engine.json
     * voxel.palette.layout (Legacy 256 x 1024 with slot == bank; Virtualized 2048-wide slot pool).
     * Allocated once at full size, so a binding stays valid for the world's lifetime. Null in
     * headless contexts (no Graphics).
     * Plain RGBA8 (no sRGB view): albedo / emissive.rgb / cut rows are sRGB bytes and need
     * a manual linear decode after sample; the PBR row is linear scalar data and must not
     * be decoded.
     * This is the UGC hook: a custom SurfaceShader material binds it via
     * material:SetSurfaceTexture("<sampler name>", world:GetPaletteTexture()) and addresses it
     * with voxel_palette_uv from #include "res://Shaders/BLGL/Voxel/VoxelPalette.shaderinc";
     * the engine writes the volume's slot into the material. Never hardcode texture units.
     */
    GetPaletteTexture(domain?: number): Texture2D
    /**
     * This world's default voxel material for a bank: Materials/VoxelPalette.xml cloned
     * with the palette texture bound and the bank's row offset set as the
     * "VoxelPaletteBank" shader parameter. One clone per (world, bank), shared by every
     * volume in that bank so batching stays intact. A clone because both the texture and
     * the bank offset are per-world state that must not leak into the shared cache
     * resource. Volumes get their bank's material by default at CreateVolume, at bake and
     * on load; an explicit SetMaterial (fragments inheriting a parent's skin) overrides it.
     * Allocates the bank if missing (a handed-out material must only ever sample uploaded
     * atlas rows); null at or past GetPaletteBankLimit() or without the template resource.
     */
    GetPaletteMaterial(bank?: number, domain?: number): Material
    /**
     * World-palette volumes use DDA when this is on and the deferred pipeline is selected
     * (Settings::IsDeferredRendering()); DDA render paths draw them via deferredvox or voxelhit.
     * Enabled by default on all platforms. Lua: world:SetDdaRenderingEnabled(false) to opt out.
     */
    SetDdaRenderingEnabled(enable: boolean): LuaMultiReturn<[undefined]>
    /** Return true if DDA rendering is enabled for eligible volumes. */
    IsDdaRenderingEnabled(): boolean
    /**
     * Fixed world-space shadow volume for Teardown-style voxel shadow rendering.
     * Disabled by default; enabled by calling InitializeShadowVolume(). texelSize should usually
     * be 2 * voxelSize so one texel represents 2x2x2 subvoxels.
     */
    InitializeShadowVolume(boundsMin: Vector3, boundsMax: Vector3, texelSize: number): boolean
    /**
     * One-shot bounds from current volumes, padded by sunExtend on every axis.
     * Does not track future spawn; re-call after the level is fully placed.
     */
    InitializeShadowVolumeFromCurrentVolumes(texelSize: number, sunExtend?: number): boolean
    /** Destroy the optional voxel shadow volume. */
    ShutdownShadowVolume(): LuaMultiReturn<[undefined]>
    /** Return true if the optional voxel shadow volume is initialized. */
    IsShadowVolumeEnabled(): boolean
    /** Switch Teardown query: Accurate / Sparse (default) / SuperSparse. Takes effect next frame. */
    SetShadowVolumeQuery(query: VoxelShadowVolumeQuery): LuaMultiReturn<[undefined]>
    /** Return shadow volume query. */
    GetShadowVolumeQuery(): VoxelShadowVolumeQuery
    /**
     * 0 = no random tangent jitter. 1 = full Teardown jitterPosition (default).
     * Systematic light/normal bias is always on. Takes effect next frame.
     */
    SetShadowVolumeJitter(scale: number): LuaMultiReturn<[undefined]>
    /** Return shadow volume jitter. */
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
    /**
     * Coulomb friction given to every body created from now on. Existing bodies are unchanged, so
     * set this before building the level.
     */
    SetDefaultFriction(friction: number): LuaMultiReturn<[undefined]>
    /** Return default friction. */
    GetDefaultFriction(): number
    /**
     * Enable the global water plane. Dynamic volumes below it receive buoyancy derived from
     * density (1000 / density) or the volume's explicit buoyancy override. See
     * VoxelVolume.buoyancy.
     */
    SetWaterEnabled(enable: boolean): LuaMultiReturn<[undefined]>
    /** Return true if the global water plane is enabled. */
    IsWaterEnabled(): boolean
    /** Set the world-space height of the water plane. */
    SetWaterLevel(level: number): LuaMultiReturn<[undefined]>
    /** Return the world-space height of the water plane. */
    GetWaterLevel(): number
    /** Drag factors for submerged bodies (Jolt linear/angular drag, defaults 0.4 / 0.6). */
    SetWaterDrag(linearDrag: number, angularDrag: number): LuaMultiReturn<[undefined]>
  }
  const VoxelPhysicsWorld: {}
  const VOXEL_PALETTE_REPLICATED: number
  const VOXEL_PALETTE_LOCAL: number
}
