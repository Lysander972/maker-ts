/** @noSelf */
declare module 'maker/internal' {
  /** VoxelCollisionShapeType enum values */
  type VoxelCollisionShapeType = number
  /** Derive collision directly from voxel occupancy. */
  const VOXEL_COLLISION_SHAPE_AUTO: VoxelCollisionShapeType
  /** Use an authored analytic box. */
  const VOXEL_COLLISION_SHAPE_BOX: VoxelCollisionShapeType
  /** Use an authored analytic sphere. */
  const VOXEL_COLLISION_SHAPE_SPHERE: VoxelCollisionShapeType
  /** Use an authored analytic capsule. */
  const VOXEL_COLLISION_SHAPE_CAPSULE: VoxelCollisionShapeType
  /** Use an authored analytic cylinder. */
  const VOXEL_COLLISION_SHAPE_CYLINDER: VoxelCollisionShapeType
  interface VoxelVolume extends Omit<
    Component,
    | 'clientBodyMode'
    | 'contentReady'
    | 'remoteReplica'
    | 'voxelSize'
    | 'destructible'
    | 'evictable'
    | 'density'
    | 'mass'
    | 'solidVolume'
    | 'buoyancy'
    | 'comOffset'
    | 'linearVelocity'
    | 'angularVelocity'
    | 'linearDamping'
    | 'angularDamping'
    | 'gravityFactor'
    | 'useGravity'
    | 'friction'
    | 'restitution'
    | 'collisionLayer'
    | 'collisionMask'
    | 'collisionGroup'
    | 'volumeId'
    | 'collisionShapeType'
    | 'collisionShapeSize'
    | 'collisionShapeOffset'
    | 'collisionShapeRotation'
    | 'assembly'
    | 'assemblyRootVolume'
    | 'assemblyRoot'
    | 'ccdEnabled'
    | 'grid'
    | 'voxelModel'
    | 'voxelModelName'
    | 'material'
    | 'vertexCount'
    | 'geometryDirty'
    | 'static'
    | 'tumbling'
    | 'reSettling'
    | 'IsContentReady'
    | 'IsRemoteReplica'
    | 'SetClientBodyMode'
    | 'GetClientBodyMode'
    | 'SetDimensions'
    | 'SetVoxelSize'
    | 'GetVoxelSize'
    | 'GetGrid'
    | 'GetSolidCount'
    | 'MarkGeometryDirty'
    | 'MarkRegionDirty'
    | 'IsGeometryDirty'
    | 'RebuildGeometry'
    | 'SetMaterial'
    | 'GetMaterial'
    | 'GetPaletteDomain'
    | 'GetPaletteBank'
    | 'GetPaletteSlot'
    | 'SetPaletteBank'
    | 'GetVertexCount'
    | 'GetMeshLodLevel'
    | 'IsStatic'
    | 'IsTumbling'
    | 'IsReSettling'
    | 'SetDestructible'
    | 'IsDestructible'
    | 'SetEvictable'
    | 'IsEvictable'
    | 'SetCollidable'
    | 'IsCollidable'
    | 'SetDensity'
    | 'GetDensity'
    | 'GetMass'
    | 'GetSolidVolume'
    | 'SetBuoyancy'
    | 'GetBuoyancy'
    | 'SetComOffset'
    | 'GetComOffset'
    | 'GetLinearVelocity'
    | 'SetLinearVelocity'
    | 'GetAngularVelocity'
    | 'SetAngularVelocity'
    | 'SetLinearDamping'
    | 'GetLinearDamping'
    | 'SetAngularDamping'
    | 'GetAngularDamping'
    | 'SetGravityFactor'
    | 'GetGravityFactor'
    | 'SetUseGravity'
    | 'GetUseGravity'
    | 'SetCcdEnabled'
    | 'IsCcdEnabled'
    | 'SetDirectionalAngularDamping'
    | 'ClearDirectionalAngularDamping'
    | 'ApplyForce'
    | 'ApplyForce'
    | 'ApplyImpulse'
    | 'ApplyImpulse'
    | 'ApplyTorque'
    | 'ApplyTorqueImpulse'
    | 'ResetForces'
    | 'GetVelocityAtPoint'
    | 'Activate'
    | 'IsActive'
    | 'SetFriction'
    | 'GetFriction'
    | 'ResetFrictionToWorldDefault'
    | 'HasFrictionOverride'
    | 'SetRestitution'
    | 'GetRestitution'
    | 'ResetRestitutionToWorldDefault'
    | 'HasRestitutionOverride'
    | 'SetCollisionLayer'
    | 'GetCollisionLayer'
    | 'SetCollisionMask'
    | 'GetCollisionMask'
    | 'SetCollisionLayerAndMask'
    | 'SetCollisionGroup'
    | 'GetCollisionGroup'
    | 'GetVolumeId'
    | 'SetCollisionShapeAuto'
    | 'SetCollisionBox'
    | 'SetCollisionSphere'
    | 'SetCollisionCapsule'
    | 'SetCollisionCylinder'
    | 'SetCollisionCylinderAuto'
    | 'GetCollisionShapeType'
    | 'GetCollisionShapeSize'
    | 'GetCollisionShapeOffset'
    | 'GetCollisionShapeRotation'
    | 'GetAssembly'
    | 'GetAssemblyRootVolume'
    | 'IsAssemblyRoot'
    | 'SetVoxelModel'
    | 'GetVoxelModel'
    | 'GetVoxelModelName'
    | 'HasVoxelModel'
    | 'DetachFromVoxelModel'
  > {
    clientBodyMode: number
    contentReady: boolean
    remoteReplica: boolean
    voxelSize: number
    destructible: boolean
    evictable: boolean
    density: number
    mass: number
    solidVolume: number
    buoyancy: number
    comOffset: Vector3
    linearVelocity: Vector3
    angularVelocity: Vector3
    linearDamping: number
    angularDamping: number
    gravityFactor: number
    useGravity: boolean
    friction: number
    restitution: number
    collisionLayer: number
    collisionMask: number
    collisionGroup: number
    volumeId: number
    collisionShapeType: VoxelCollisionShapeType
    collisionShapeSize: Vector3
    collisionShapeOffset: Vector3
    collisionShapeRotation: Quaternion
    assembly: VoxelAssembly
    assemblyRootVolume: VoxelVolume
    assemblyRoot: boolean
    ccdEnabled: boolean
    /** Same as GetGrid(): rebuilds released CPU voxel data and keeps it resident; may be nil. */
    grid: VoxelGrid
    /** Writable: assignment swaps the model and re-bakes in place. */
    voxelModel: VoxelModel
    voxelModelName: string
    material: Material
    vertexCount: number
    geometryDirty: boolean
    static: boolean
    tumbling: boolean
    reSettling: boolean
    /** True once complete authoritative content has been installed; later diffs keep it ready. */
    IsContentReady(): boolean
    IsRemoteReplica(): boolean
    /** CollisionProxy is the default. Simulated is reserved and rejected in Phase 1. */
    SetClientBodyMode(mode: number): LuaMultiReturn<[undefined]>
    GetClientBodyMode(): number
    /**
     * Allocate the grid. Voxels start empty; fill them and then call MarkGeometryDirty.
     * Allocation happens here, inside the engine module, because grid storage grows through
     * engine code and freeing it from another binary would hit the wrong heap — see
     * docs/gotchas/development-gotchas.md.
     */
    SetDimensions(dimX: number, dimY: number, dimZ: number): LuaMultiReturn<[undefined]>
    /** Set the voxel edge length in world units. */
    SetVoxelSize(size: number): LuaMultiReturn<[undefined]>
    /** Return the voxel edge length in world units. */
    GetVoxelSize(): number
    /**
     * Mutable access so damage and fragment extraction can write voxels.
     * VoxelGrid tracks content and occupancy revisions itself; callers still
     * mark geometry dirty to schedule render work after a direct edit.
     * With voxel.dda.release_cpu_grid enabled, a display-only volume whose CPU voxel data was
     * released is rebuilt from its model here (about the cost of loading it once) and then
     * stays resident for the rest of its life. Use GetSolidCount() when only the count is
     * needed. Returns nil when the volume has no grid or the rebuild fails.
     */
    GetGrid(): VoxelGrid
    /** Number of solid voxels. Never rebuilds or pins released CPU voxel data. */
    GetSolidCount(): number
    /**
     * Request a surface rebuild. Coalesced: several hits in one frame cost one remesh.
     * Also clears any coalesced DDA damage box — a full-dirty request overrides it.
     */
    MarkGeometryDirty(): LuaMultiReturn<[undefined]>
    /**
     * Mark only the chunks overlapping an inclusive voxel region (plus one voxel of margin —
     * removing a voxel exposes faces of its NEIGHBOURS, which may live in the next chunk).
     * This is what keeps a blast from re-meshing an entire building.
     */
    MarkRegionDirty(
      x0: number,
      y0: number,
      z0: number,
      x1: number,
      y1: number,
      z1: number,
    ): LuaMultiReturn<[undefined]>
    /** Return true if render geometry is waiting to be rebuilt. */
    IsGeometryDirty(): boolean
    /**
     * Rebuild the render surface now. Normally driven by the world once per frame; exposed so
     * tests and tools can force it.
     */
    RebuildGeometry(): LuaMultiReturn<[undefined]>
    /** Set material. */
    SetMaterial(material: Material): LuaMultiReturn<[undefined]>
    /** Return material. */
    GetMaterial(): Material
    /**
     * Which palette bank this volume's grid bytes index (see the bank section in
     * VoxelPhysicsWorld.h). Serialized; default 0, so every pre-bank scene loads
     * unchanged. Set by the bake (bank chosen for the model) and inherited by fragments
     * and spall — a piece must keep meaning the same colours it meant on its parent.
     * Changing it on a live volume re-skins on the next rebuild (the default material is
     * per bank). Custom SurfaceShaders address the palette through the engine include
     * (voxel_palette_uv); the engine writes this volume's slot into their material.
     * Effective palette domain, latched when the volume is adopted or baked.
     */
    GetPaletteDomain(): number
    GetPaletteBank(): number
    /**
     * GPU palette atlas slot currently holding this volume's bank (equal to the bank with the
     * Legacy layout), or 4294967295 when not attached to a world in a scene. Diagnostics only.
     */
    GetPaletteSlot(): number
    /** Set palette bank. */
    SetPaletteBank(bank: number): LuaMultiReturn<[undefined]>
    /**
     * Vertices in the current surface mesh. Zero means nothing has been built yet.
     * During a LOD transition this counts BOTH tables — the retired level still on
     * screen and the new one building — because both hold GPU buffers and the point of
     * this number is honest memory accounting.
     */
    GetVertexCount(): number
    /**
     * The level the current chunk table meshes at: level L covers cells of 2^L voxels
     * in groups of 32*2^L per axis (one whole 256^3 volume is a single group at level
     * 3). Uniform per volume — mixing levels inside one volume would open seams at
     * internal level boundaries that any-solid dilation only prevents ACROSS volumes,
     * and the target scale (a building per volume, far smaller than a ring's width)
     * never straddles rings anyway. Read-only from script because the world's ring pass owns it;
     * debug overlays and tests may inspect it.
     */
    GetMeshLodLevel(): number
    /**
     * Predicates alongside GetState because the Lua bindings cannot express a scoped enum —
     * every .pkg in this engine uses plain enums — and three named questions read better from
     * script than an integer compared against invented constants.
     */
    IsStatic(): boolean
    /** Return true if the volume is in the tumbling state. */
    IsTumbling(): boolean
    /** Return true if the volume is settling on its exact proxy before freezing. */
    IsReSettling(): boolean
    /**
     * Set whether damage may modify this volume. Terrain usually clears this because world-point
     * damage cannot otherwise distinguish scenery from a target; without it a vehicle carrying
     * an impact probe digs a trench along its route. With voxel.dda.release_cpu_grid enabled,
     * enabling it rebuilds released CPU voxel data first; if that fails (failed model reload)
     * the flag stays unchanged and an error is logged.
     */
    SetDestructible(destructible: boolean): LuaMultiReturn<[undefined]>
    /** Whether damage may remove voxels from this volume. True by default. */
    IsDestructible(): boolean
    /**
     * Set whether the debris budget may delete this volume. Spall rubble starts evictable;
     * severed pieces inherit their parent's policy, so a fallen roof is not deleted to make room
     * for pebbles.
     */
    SetEvictable(evictable: boolean): LuaMultiReturn<[undefined]>
    /** Whether the debris budget may delete this volume to make room. False by default. */
    IsEvictable(): boolean
    /**
     * Set whether this volume takes part in collision. Takes effect at once, in both directions,
     * and never builds or removes a body: a body the volume has keeps simulating with its mass,
     * velocity, constraints and grabs, and only contacts, physics rays, shape casts and character
     * controllers stop or start seeing it. Use it for vehicle visual wheels (a body of their own
     * would pin the car on its suspension anchors) and for parts that pass through the world while
     * staying jointed, such as stowed crane outriggers. A volume without a body (created by script,
     * or loaded non-collidable like a vehicle prefab's chassis) still gets its first body only from
     * FinalizeVolume or FinalizeVolumeAsDynamic, which pick static or dynamic.
     * With voxel.dda.release_cpu_grid enabled, enabling it rebuilds released CPU voxel data
     * first; if that fails (failed model reload) the flag stays unchanged and an error is logged.
     */
    SetCollidable(collidable: boolean): LuaMultiReturn<[undefined]>
    /**
     * Whether this volume takes part in collision: false filters it out of contacts, physics rays,
     * shape casts and character controllers without removing its body. The exact grid queries
     * (RaycastGrid, RaycastGridSingle) still see it. Scene-load adoption builds no body for a
     * volume saved non-collidable; an explicit Finalize call builds one regardless of this flag.
     */
    IsCollidable(): boolean
    /**
     * Set density in kilograms per cubic metre for dynamic mass calculation. Fragments inherit
     * it from their parent.
     */
    SetDensity(density: number): LuaMultiReturn<[undefined]>
    /**
     * Density in kg/m^3, used for this volume's own mass when dynamic and inherited by anything
     * broken off it. Fragments of a wooden hut should not weigh like concrete.
     */
    GetDensity(): number
    /**
     * Derived from density and current solid voxel volume. There is
     * intentionally no SetMass.
     */
    GetMass(): number
    /** Return occupied voxel volume in cubic metres. */
    GetSolidVolume(): number
    /**
     * Buoyancy factor override for the world's water plane. 0 (default) = automatic from
     * density (1000/density: wood floats, stone sinks — Jolt convention, 1 = neutral).
     * Boats override upward to represent the sealed hull's trapped air, and scale it back
     * down as the hull is breached, which is what makes a shot-up yacht sink believably.
     */
    SetBuoyancy(buoyancy: number): LuaMultiReturn<[undefined]>
    /** Return buoyancy. */
    GetBuoyancy(): number
    /**
     * Centre-of-mass offset in volume-local metres. Boats push it below the keel (negative y)
     * for passive self-righting: near-square hull sections have a stable ~45-degree heeled
     * equilibrium (the square-log-floats-diagonally problem), and script-side control loops
     * failed twice at fixing it (undamped P diverges at the roll natural frequency; PD with
     * finite-difference rate injects energy through its one-frame lag). Set before
     * FinalizeVolumeAsDynamic; every later damage-rebuild proxy inherits it automatically.
     */
    SetComOffset(offset: Vector3): LuaMultiReturn<[undefined]>
    /** Return the centre-of-mass offset in volume-local space. */
    GetComOffset(): Vector3
    /**
     * World-space velocity of the simulation body. Zero for static or body-less volumes;
     * setters are ignored for those. This is the flight-model API: lift and drag need
     * airspeed, and control loops that difference node poses instead are frame-rate coupled.
     */
    GetLinearVelocity(): Vector3
    /** Set linear velocity in world space, in metres per second. */
    SetLinearVelocity(velocity: Vector3): LuaMultiReturn<[undefined]>
    /** Return angular velocity in world space, in radians per second. */
    GetAngularVelocity(): Vector3
    /** Set angular velocity in world space, in radians per second. */
    SetAngularVelocity(velocity: Vector3): LuaMultiReturn<[undefined]>
    /**
     * Motion damping, Jolt semantics (roughly the fraction of velocity shed per second;
     * default 0.05). Aircraft raise angular damping for attitude stability instead of
     * hand-writing counter-torques every frame. Live changes apply immediately.
     */
    SetLinearDamping(damping: number): LuaMultiReturn<[undefined]>
    /** Return linear damping. */
    GetLinearDamping(): number
    /** Set angular damping. */
    SetAngularDamping(damping: number): LuaMultiReturn<[undefined]>
    /** Return angular damping. */
    GetAngularDamping(): number
    /**
     * Gravity multiplier for this body: 1 = normal (default), 0 = weightless. Hover
     * assistance for helicopters; pieces broken off always fall at 1.
     */
    SetGravityFactor(factor: number): LuaMultiReturn<[undefined]>
    /** Return gravity factor. */
    GetGravityFactor(): number
    /** Set use gravity. */
    SetUseGravity(enable: boolean): LuaMultiReturn<[undefined]>
    /** Return true if world gravity affects the volume. */
    GetUseGravity(): boolean
    /**
     * Continuous collision detection (Jolt LinearCast), off by default. A fast mover
     * crosses more than a voxel wall's thickness per step (200 m/s at 60 Hz is 3.3 m),
     * so discrete collision tunnels straight through — fast movers must opt in.
     */
    SetCcdEnabled(enable: boolean): LuaMultiReturn<[undefined]>
    /** Return true if continuous collision detection is enabled. */
    IsCcdEnabled(): boolean
    /**
     * Damp only one volume-local angular axis. For an assembly member the axis
     * is transformed by that member and the torque is applied to the shared
     * body.
     */
    SetDirectionalAngularDamping(
      localAxis: Vector3,
      damping: number,
      maxTorque?: number,
    ): LuaMultiReturn<[undefined]>
    /** Clear directional angular damping. */
    ClearDirectionalAngularDamping(localAxis: Vector3): LuaMultiReturn<[undefined]>
    /**
     * RigidBody-style force API, always world-space and automatically waking the
     * shared body.
     */
    ApplyForce(force: Vector3): LuaMultiReturn<[undefined]>
    /** Apply force in newtons at the specified world-space position. */
    ApplyForce(force: Vector3, worldPosition: Vector3): LuaMultiReturn<[undefined]>
    /** Apply impulse in newton-seconds. */
    ApplyImpulse(impulse: Vector3): LuaMultiReturn<[undefined]>
    /** Apply impulse in newton-seconds. */
    ApplyImpulse(impulse: Vector3, worldPosition: Vector3): LuaMultiReturn<[undefined]>
    /** Apply torque in newton-metres. */
    ApplyTorque(torque: Vector3): LuaMultiReturn<[undefined]>
    /** Apply angular impulse in newton-metre-seconds. */
    ApplyTorqueImpulse(torqueImpulse: Vector3): LuaMultiReturn<[undefined]>
    /** Clear accumulated force and torque without clearing velocity. */
    ResetForces(): LuaMultiReturn<[undefined]>
    /** Return world-space velocity at the specified world-space point. */
    GetVelocityAtPoint(worldPosition: Vector3): Vector3
    /** Wake the solver body. */
    Activate(): LuaMultiReturn<[undefined]>
    /** Return whether the underlying shared rigid body is active (not sleeping). */
    IsActive(): boolean
    /**
     * Per-volume contact material. Negative serialized values mean inherit the
     * world default.
     */
    SetFriction(friction: number): LuaMultiReturn<[undefined]>
    /** Return friction. */
    GetFriction(): number
    /** Reset friction to world default. */
    ResetFrictionToWorldDefault(): LuaMultiReturn<[undefined]>
    /** Return true if friction overrides the world default. */
    HasFrictionOverride(): boolean
    /** Set restitution. */
    SetRestitution(restitution: number): LuaMultiReturn<[undefined]>
    /** Return restitution. */
    GetRestitution(): number
    /** Reset restitution to world default. */
    ResetRestitutionToWorldDefault(): LuaMultiReturn<[undefined]>
    /** Return true if restitution overrides the world default. */
    HasRestitutionOverride(): boolean
    /**
     * Member-level collision filtering. Layer is this volume's category; mask contains the
     * categories it accepts. Assembly contacts and scene queries resolve the exact member before
     * applying these values, even though all members share one broad-phase body.
     */
    SetCollisionLayer(layer: number): LuaMultiReturn<[undefined]>
    /** Return collision layer. */
    GetCollisionLayer(): number
    /** Set collision mask. */
    SetCollisionMask(mask: number): LuaMultiReturn<[undefined]>
    /** Return collision mask. */
    GetCollisionMask(): number
    /** Set collision layer and mask. */
    SetCollisionLayerAndMask(layer: number, mask: number): LuaMultiReturn<[undefined]>
    /** Set collision group. */
    SetCollisionGroup(group: number): LuaMultiReturn<[undefined]>
    /** Return collision group. */
    GetCollisionGroup(): number
    /** Return volume id. */
    GetVolumeId(): number
    /**
     * Analytic proxies affect physics only and never duplicate or replace the voxel grid used by
     * rendering and destruction. Any later occupancy mutation resets the policy to Auto; material
     * or palette edits preserve it because they do not change the occupied shape.
     */
    SetCollisionShapeAuto(): LuaMultiReturn<[undefined]>
    /** Use a box proxy with full local size. localOffset is relative to the occupied-bounds center. */
    SetCollisionBox(
      size: Vector3,
      localOffset?: Vector3,
      localRotation?: Quaternion,
    ): LuaMultiReturn<[undefined]>
    /** Use a sphere proxy. diameter is the full diameter and localOffset is relative to the occupied-bounds center. */
    SetCollisionSphere(diameter: number, localOffset?: Vector3): LuaMultiReturn<[undefined]>
    /** Use a capsule whose height is the total end-to-end height including both caps. */
    SetCollisionCapsule(
      diameter: number,
      height: number,
      localOffset?: Vector3,
      localRotation?: Quaternion,
    ): LuaMultiReturn<[undefined]>
    /** Use a cylinder proxy. Zero diameter and height derive both dimensions from occupied bounds. */
    SetCollisionCylinder(
      diameter?: number,
      height?: number,
      localOffset?: Vector3,
      localRotation?: Quaternion,
    ): LuaMultiReturn<[undefined]>
    /** Derive cylinder dimensions from occupied bounds and orient its main axis to localAxis. */
    SetCollisionCylinderAuto(localAxis: Vector3): LuaMultiReturn<[undefined]>
    /** Return collision shape type. */
    GetCollisionShapeType(): VoxelCollisionShapeType
    /** Return collision shape size. */
    GetCollisionShapeSize(): Vector3
    /** Return collision shape offset. */
    GetCollisionShapeOffset(): Vector3
    /** Return collision shape rotation. */
    GetCollisionShapeRotation(): Quaternion
    /**
     * Assembly membership is introduced by VoxelAssembly; standalone volumes
     * return null.
     */
    GetAssembly(): VoxelAssembly
    /** Return assembly root volume. */
    GetAssemblyRootVolume(): VoxelVolume
    /** Return true if this volume owns its assembly's shared body. */
    IsAssemblyRoot(): boolean
    /**
     * Bind a different source .vox and re-bake the grid from it in place (body, constraints
     * and collision group survive). Null detaches; a model without a cache name is rejected,
     * because it could not re-bake on load. This is the script-facing model swap — a setter
     * that only recorded the reference would silently diverge it from the grid, and the
     * divergence would surface as a content swap on the next load. While bound, scene loading
     * re-bakes from the resource and skips voxel blob serialization; the first damage write
     * detaches automatically. Script that mutates the grid directly must call
     * DetachFromVoxelModel or those edits are lost on save. Detaching first rebuilds released
     * CPU voxel data (voxel.dda.release_cpu_grid); if that fails the volume stays bound and an
     * error is logged.
     */
    SetVoxelModel(model: VoxelModel): LuaMultiReturn<[undefined]>
    /**
     * Resolve the source model through the resource cache (loading it if needed). Null when
     * detached or when the volume was never baked from a named resource. By default the volume
     * stores only the name. With voxel.dda.release_cpu_grid enabled, a display-only volume
     * holds the model while its CPU voxel data may be released, so it can be rebuilt, picked
     * and uploaded from it; cache:ReleaseResources() cannot free the model meanwhile. The
     * reference is dropped once GetGrid() or a physics/edit change pins the data resident.
     */
    GetVoxelModel(): VoxelModel
    /** Return voxel model name. */
    GetVoxelModelName(): string
    /** Return true if a source voxel model is assigned. */
    HasVoxelModel(): boolean
    /**
     * Sever the link to the source .vox so the current grid serializes as blobs, and stop
     * following its reloads. The world calls this on the first damage write; script that
     * mutates the grid directly must call it itself, or those edits are lost on the next save.
     */
    DetachFromVoxelModel(): LuaMultiReturn<[undefined]>
  }
  const VoxelVolume: {}
  const VOXEL_CLIENT_PRESENTATION_ONLY: number
  const VOXEL_CLIENT_SIMULATED: number
  const VOXEL_CLIENT_COLLISION_PROXY: number
}
