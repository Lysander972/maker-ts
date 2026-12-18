import type { MakerApiEntry } from '../MakerApiFacts.ts'
// ---@meta
// --- Auto-generated from VoxelPhysics/VoxelVolume
// --- VoxelCollisionShapeType enum values
// ---@alias VoxelCollisionShapeType integer
// ---@type VoxelCollisionShapeType
// --- Derive collision directly from voxel occupancy.
// ---@type VoxelCollisionShapeType
// --- Use an authored analytic box.
// ---@type VoxelCollisionShapeType
// --- Use an authored analytic sphere.
// ---@type VoxelCollisionShapeType
// --- Use an authored analytic capsule.
// ---@type VoxelCollisionShapeType
// --- Use an authored analytic cylinder.
// ---@class VoxelVolume : Component
// ---@field clientBodyMode integer
// ---@field contentReady boolean
// ---@field remoteReplica boolean
// ---@field voxelSize number
// ---@field destructible boolean
// ---@field evictable boolean
// ---@field density number
// ---@field mass number
// ---@field solidVolume number
// ---@field buoyancy number
// ---@field comOffset Vector3
// ---@field linearVelocity Vector3
// ---@field angularVelocity Vector3
// ---@field linearDamping number
// ---@field angularDamping number
// ---@field gravityFactor number
// ---@field useGravity boolean
// ---@field friction number
// ---@field restitution number
// ---@field collisionLayer integer
// ---@field collisionMask integer
// ---@field collisionGroup integer
// ---@field volumeId integer
// ---@field collisionShapeType VoxelCollisionShapeType
// ---@field collisionShapeSize Vector3
// ---@field collisionShapeOffset Vector3
// ---@field collisionShapeRotation Quaternion
// ---@field assembly VoxelAssembly
// ---@field assemblyRootVolume VoxelVolume
// ---@field assemblyRoot boolean
// ---@field ccdEnabled boolean
// ---@field grid VoxelGrid Same as GetGrid(): rebuilds released CPU voxel data and keeps it resident; may be nil.
// ---@field voxelModel VoxelModel Writable: assignment swaps the model and re-bakes in place.
// ---@field voxelModelName string
// ---@field material Material
// ---@field vertexCount integer
// ---@field geometryDirty boolean
// ---@field static boolean
// ---@field tumbling boolean
// ---@field reSettling boolean
// --- True once complete authoritative content has been installed; later diffs keep it ready.
// ---@return boolean
// ---@return boolean
// --- CollisionProxy is the default. Simulated is reserved and rejected in Phase 1.
// ---@param mode integer
// ---@return nil
// ---@return integer
// --- Allocate the grid. Voxels start empty; fill them and then call MarkGeometryDirty.
// --- Allocation happens here, inside the engine module, because grid storage grows through
// --- engine code and freeing it from another binary would hit the wrong heap — see
// --- docs/gotchas/development-gotchas.md.
// ---@param dimX integer
// ---@param dimY integer
// ---@param dimZ integer
// ---@return nil
// --- Set the voxel edge length in world units.
// ---@param size number
// ---@return nil
// --- Return the voxel edge length in world units.
// ---@return number
// --- Mutable access so damage and fragment extraction can write voxels.
// --- VoxelGrid tracks content and occupancy revisions itself; callers still
// --- mark geometry dirty to schedule render work after a direct edit.
// --- With voxel.dda.release_cpu_grid enabled, a display-only volume whose CPU voxel data was
// --- released is rebuilt from its model here (about the cost of loading it once) and then
// --- stays resident for the rest of its life. Use GetSolidCount() when only the count is
// --- needed. Returns nil when the volume has no grid or the rebuild fails.
// ---@return VoxelGrid
// --- Number of solid voxels. Never rebuilds or pins released CPU voxel data.
// ---@return integer
// --- Request a surface rebuild. Coalesced: several hits in one frame cost one remesh.
// --- Also clears any coalesced DDA damage box — a full-dirty request overrides it.
// ---@return nil
// --- Mark only the chunks overlapping an inclusive voxel region (plus one voxel of margin —
// --- removing a voxel exposes faces of its NEIGHBOURS, which may live in the next chunk).
// --- This is what keeps a blast from re-meshing an entire building.
// ---@param x0 integer
// ---@param y0 integer
// ---@param z0 integer
// ---@param x1 integer
// ---@param y1 integer
// ---@param z1 integer
// ---@return nil
// --- Return true if render geometry is waiting to be rebuilt.
// ---@return boolean
// --- Rebuild the render surface now. Normally driven by the world once per frame; exposed so
// --- tests and tools can force it.
// ---@return nil
// --- Set material.
// ---@param material Material
// ---@return nil
// --- Return material.
// ---@return Material
// --- Which palette bank this volume's grid bytes index (see the bank section in
// --- VoxelPhysicsWorld.h). Serialized; default 0, so every pre-bank scene loads
// --- unchanged. Set by the bake (bank chosen for the model) and inherited by fragments
// --- and spall — a piece must keep meaning the same colours it meant on its parent.
// --- Changing it on a live volume re-skins on the next rebuild (the default material is
// --- per bank). Custom SurfaceShaders address the palette through the engine include
// --- (voxel_palette_uv); the engine writes this volume's slot into their material.
// --- Effective palette domain, latched when the volume is adopted or baked.
// ---@return integer
// ---@return integer
// --- GPU palette atlas slot currently holding this volume's bank (equal to the bank with the
// --- Legacy layout), or 4294967295 when not attached to a world in a scene. Diagnostics only.
// ---@return integer
// --- Set palette bank.
// ---@param bank integer
// ---@return nil
// --- Vertices in the current surface mesh. Zero means nothing has been built yet.
// --- During a LOD transition this counts BOTH tables — the retired level still on
// --- screen and the new one building — because both hold GPU buffers and the point of
// --- this number is honest memory accounting.
// ---@return integer
// --- The level the current chunk table meshes at: level L covers cells of 2^L voxels
// --- in groups of 32*2^L per axis (one whole 256^3 volume is a single group at level
// --- 3). Uniform per volume — mixing levels inside one volume would open seams at
// --- internal level boundaries that any-solid dilation only prevents ACROSS volumes,
// --- and the target scale (a building per volume, far smaller than a ring's width)
// --- never straddles rings anyway. Read-only from script because the world's ring pass owns it;
// --- debug overlays and tests may inspect it.
// ---@return integer
// --- Predicates alongside GetState because the Lua bindings cannot express a scoped enum —
// --- every .pkg in this engine uses plain enums — and three named questions read better from
// --- script than an integer compared against invented constants.
// ---@return boolean
// --- Return true if the volume is in the tumbling state.
// ---@return boolean
// --- Return true if the volume is settling on its exact proxy before freezing.
// ---@return boolean
// --- Set whether damage may modify this volume. Terrain usually clears this because world-point
// --- damage cannot otherwise distinguish scenery from a target; without it a vehicle carrying
// --- an impact probe digs a trench along its route. With voxel.dda.release_cpu_grid enabled,
// --- enabling it rebuilds released CPU voxel data first; if that fails (failed model reload)
// --- the flag stays unchanged and an error is logged.
// ---@param destructible boolean
// ---@return nil
// --- Whether damage may remove voxels from this volume. True by default.
// ---@return boolean
// --- Set whether the debris budget may delete this volume. Spall rubble starts evictable;
// --- severed pieces inherit their parent's policy, so a fallen roof is not deleted to make room
// --- for pebbles.
// ---@param evictable boolean
// ---@return nil
// --- Whether the debris budget may delete this volume to make room. False by default.
// ---@return boolean
// --- Set whether this volume takes part in collision. Takes effect at once, in both directions,
// --- and never builds or removes a body: a body the volume has keeps simulating with its mass,
// --- velocity, constraints and grabs, and only contacts, physics rays, shape casts and character
// --- controllers stop or start seeing it. Use it for vehicle visual wheels (a body of their own
// --- would pin the car on its suspension anchors) and for parts that pass through the world while
// --- staying jointed, such as stowed crane outriggers. A volume without a body (created by script,
// --- or loaded non-collidable like a vehicle prefab's chassis) still gets its first body only from
// --- FinalizeVolume or FinalizeVolumeAsDynamic, which pick static or dynamic.
// --- With voxel.dda.release_cpu_grid enabled, enabling it rebuilds released CPU voxel data
// --- first; if that fails (failed model reload) the flag stays unchanged and an error is logged.
// ---@param collidable boolean
// ---@return nil
// --- Whether this volume takes part in collision: false filters it out of contacts, physics rays,
// --- shape casts and character controllers without removing its body. The exact grid queries
// --- (RaycastGrid, RaycastGridSingle) still see it. Scene-load adoption builds no body for a
// --- volume saved non-collidable; an explicit Finalize call builds one regardless of this flag.
// ---@return boolean
// --- Set density in kilograms per cubic metre for dynamic mass calculation. Fragments inherit
// --- it from their parent.
// ---@param density number
// ---@return nil
// --- Density in kg/m^3, used for this volume's own mass when dynamic and inherited by anything
// --- broken off it. Fragments of a wooden hut should not weigh like concrete.
// ---@return number
// --- Derived from density and current solid voxel volume. There is
// --- intentionally no SetMass.
// ---@return number
// --- Return occupied voxel volume in cubic metres.
// ---@return number
// --- Buoyancy factor override for the world's water plane. 0 (default) = automatic from
// --- density (1000/density: wood floats, stone sinks — Jolt convention, 1 = neutral).
// --- Boats override upward to represent the sealed hull's trapped air, and scale it back
// --- down as the hull is breached, which is what makes a shot-up yacht sink believably.
// ---@param buoyancy number
// ---@return nil
// --- Return buoyancy.
// ---@return number
// --- Centre-of-mass offset in volume-local metres. Boats push it below the keel (negative y)
// --- for passive self-righting: near-square hull sections have a stable ~45-degree heeled
// --- equilibrium (the square-log-floats-diagonally problem), and script-side control loops
// --- failed twice at fixing it (undamped P diverges at the roll natural frequency; PD with
// --- finite-difference rate injects energy through its one-frame lag). Set before
// --- FinalizeVolumeAsDynamic; every later damage-rebuild proxy inherits it automatically.
// ---@param offset Vector3
// ---@return nil
// --- Return the centre-of-mass offset in volume-local space.
// ---@return Vector3
// --- World-space velocity of the simulation body. Zero for static or body-less volumes;
// --- setters are ignored for those. This is the flight-model API: lift and drag need
// --- airspeed, and control loops that difference node poses instead are frame-rate coupled.
// ---@return Vector3
// --- Set linear velocity in world space, in metres per second.
// ---@param velocity Vector3
// ---@return nil
// --- Return angular velocity in world space, in radians per second.
// ---@return Vector3
// --- Set angular velocity in world space, in radians per second.
// ---@param velocity Vector3
// ---@return nil
// --- Motion damping, Jolt semantics (roughly the fraction of velocity shed per second;
// --- default 0.05). Aircraft raise angular damping for attitude stability instead of
// --- hand-writing counter-torques every frame. Live changes apply immediately.
// ---@param damping number
// ---@return nil
// --- Return linear damping.
// ---@return number
// --- Set angular damping.
// ---@param damping number
// ---@return nil
// --- Return angular damping.
// ---@return number
// --- Gravity multiplier for this body: 1 = normal (default), 0 = weightless. Hover
// --- assistance for helicopters; pieces broken off always fall at 1.
// ---@param factor number
// ---@return nil
// --- Return gravity factor.
// ---@return number
// --- Set use gravity.
// ---@param enable boolean
// ---@return nil
// --- Return true if world gravity affects the volume.
// ---@return boolean
// --- Continuous collision detection (Jolt LinearCast), off by default. A fast mover
// --- crosses more than a voxel wall's thickness per step (200 m/s at 60 Hz is 3.3 m),
// --- so discrete collision tunnels straight through — fast movers must opt in.
// ---@param enable boolean
// ---@return nil
// --- Return true if continuous collision detection is enabled.
// ---@return boolean
// --- Damp only one volume-local angular axis. For an assembly member the axis
// --- is transformed by that member and the torque is applied to the shared
// --- body.
// ---@param localAxis Vector3
// ---@param damping number
// ---@param maxTorque? number
// ---@return nil
// --- Clear directional angular damping.
// ---@param localAxis Vector3
// ---@return nil
// --- RigidBody-style force API, always world-space and automatically waking the
// --- shared body.
// ---@param force Vector3
// ---@return nil
// --- Apply force in newtons at the specified world-space position.
// ---@param force Vector3
// ---@param worldPosition Vector3
// ---@return nil
// --- Apply impulse in newton-seconds.
// ---@param impulse Vector3
// ---@return nil
// --- Apply impulse in newton-seconds.
// ---@param impulse Vector3
// ---@param worldPosition Vector3
// ---@return nil
// --- Apply torque in newton-metres.
// ---@param torque Vector3
// ---@return nil
// --- Apply angular impulse in newton-metre-seconds.
// ---@param torqueImpulse Vector3
// ---@return nil
// --- Clear accumulated force and torque without clearing velocity.
// ---@return nil
// --- Return world-space velocity at the specified world-space point.
// ---@param worldPosition Vector3
// ---@return Vector3
// --- Wake the solver body.
// ---@return nil
// --- Return whether the underlying shared rigid body is active (not sleeping).
// ---@return boolean
// --- Per-volume contact material. Negative serialized values mean inherit the
// --- world default.
// ---@param friction number
// ---@return nil
// --- Return friction.
// ---@return number
// --- Reset friction to world default.
// ---@return nil
// --- Return true if friction overrides the world default.
// ---@return boolean
// --- Set restitution.
// ---@param restitution number
// ---@return nil
// --- Return restitution.
// ---@return number
// --- Reset restitution to world default.
// ---@return nil
// --- Return true if restitution overrides the world default.
// ---@return boolean
// --- Member-level collision filtering. Layer is this volume's category; mask contains the
// --- categories it accepts. Assembly contacts and scene queries resolve the exact member before
// --- applying these values, even though all members share one broad-phase body.
// ---@param layer integer
// ---@return nil
// --- Return collision layer.
// ---@return integer
// --- Set collision mask.
// ---@param mask integer
// ---@return nil
// --- Return collision mask.
// ---@return integer
// --- Set collision layer and mask.
// ---@param layer integer
// ---@param mask integer
// ---@return nil
// --- Set collision group.
// ---@param group integer
// ---@return nil
// --- Return collision group.
// ---@return integer
// --- Return volume id.
// ---@return integer
// --- Analytic proxies affect physics only and never duplicate or replace the voxel grid used by
// --- rendering and destruction. Any later occupancy mutation resets the policy to Auto; material
// --- or palette edits preserve it because they do not change the occupied shape.
// ---@return nil
// --- Use a box proxy with full local size. localOffset is relative to the occupied-bounds center.
// ---@param size Vector3
// ---@param localOffset? Vector3
// ---@param localRotation? Quaternion
// ---@return nil
// --- Use a sphere proxy. diameter is the full diameter and localOffset is relative to the occupied-bounds center.
// ---@param diameter number
// ---@param localOffset? Vector3
// ---@return nil
// --- Use a capsule whose height is the total end-to-end height including both caps.
// ---@param diameter number
// ---@param height number
// ---@param localOffset? Vector3
// ---@param localRotation? Quaternion
// ---@return nil
// --- Use a cylinder proxy. Zero diameter and height derive both dimensions from occupied bounds.
// ---@param diameter? number
// ---@param height? number
// ---@param localOffset? Vector3
// ---@param localRotation? Quaternion
// ---@return nil
// --- Derive cylinder dimensions from occupied bounds and orient its main axis to localAxis.
// ---@param localAxis Vector3
// ---@return nil
// --- Return collision shape type.
// ---@return VoxelCollisionShapeType
// --- Return collision shape size.
// ---@return Vector3
// --- Return collision shape offset.
// ---@return Vector3
// --- Return collision shape rotation.
// ---@return Quaternion
// --- Assembly membership is introduced by VoxelAssembly; standalone volumes
// --- return null.
// ---@return VoxelAssembly
// --- Return assembly root volume.
// ---@return VoxelVolume
// --- Return true if this volume owns its assembly's shared body.
// ---@return boolean
// --- Bind a different source .vox and re-bake the grid from it in place (body, constraints
// --- and collision group survive). Null detaches; a model without a cache name is rejected,
// --- because it could not re-bake on load. This is the script-facing model swap — a setter
// --- that only recorded the reference would silently diverge it from the grid, and the
// --- divergence would surface as a content swap on the next load. While bound, scene loading
// --- re-bakes from the resource and skips voxel blob serialization; the first damage write
// --- detaches automatically. Script that mutates the grid directly must call
// --- DetachFromVoxelModel or those edits are lost on save. Detaching first rebuilds released
// --- CPU voxel data (voxel.dda.release_cpu_grid); if that fails the volume stays bound and an
// --- error is logged.
// ---@param model VoxelModel
// ---@return nil
// --- Resolve the source model through the resource cache (loading it if needed). Null when
// --- detached or when the volume was never baked from a named resource. By default the volume
// --- stores only the name. With voxel.dda.release_cpu_grid enabled, a display-only volume
// --- holds the model while its CPU voxel data may be released, so it can be rebuilt, picked
// --- and uploaded from it; cache:ReleaseResources() cannot free the model meanwhile. The
// --- reference is dropped once GetGrid() or a physics/edit change pins the data resident.
// ---@return VoxelModel
// --- Return voxel model name.
// ---@return string
// --- Return true if a source voxel model is assigned.
// ---@return boolean
// --- Sever the link to the source .vox so the current grid serializes as blobs, and stop
// --- following its reloads. The world calls this on the first damage write; script that
// --- mutates the grid directly must call it itself, or those edits are lost on the next save.
// ---@return nil
// -- Global variables
// ---@type integer
// ---@type integer
// ---@type integer
export class SourceFacts {
  private constructor() {}
  public static readonly entries: readonly MakerApiEntry[] = [
    {
      source: '.emmylua/VoxelVolume.d.lua',
      line: 6,
      kind: 'alias',
      owner: '',
      name: 'VoxelCollisionShapeType',
      documentation: 'VoxelCollisionShapeType enum values',
      invocation: 'global',
      declaration: 'VoxelCollisionShapeType integer',
      annotations: [],
    },
    {
      source: '.emmylua/VoxelVolume.d.lua',
      line: 10,
      kind: 'value',
      owner: '',
      name: 'VOXEL_COLLISION_SHAPE_AUTO',
      documentation: 'Derive collision directly from voxel occupancy.',
      invocation: 'global',
      declaration: 'VOXEL_COLLISION_SHAPE_AUTO = 0',
      annotations: ['@type VoxelCollisionShapeType'],
    },
    {
      source: '.emmylua/VoxelVolume.d.lua',
      line: 13,
      kind: 'value',
      owner: '',
      name: 'VOXEL_COLLISION_SHAPE_BOX',
      documentation: 'Use an authored analytic box.',
      invocation: 'global',
      declaration: 'VOXEL_COLLISION_SHAPE_BOX = VOXEL_COLLISION_SHAPE_BOX',
      annotations: ['@type VoxelCollisionShapeType'],
    },
    {
      source: '.emmylua/VoxelVolume.d.lua',
      line: 16,
      kind: 'value',
      owner: '',
      name: 'VOXEL_COLLISION_SHAPE_SPHERE',
      documentation: 'Use an authored analytic sphere.',
      invocation: 'global',
      declaration: 'VOXEL_COLLISION_SHAPE_SPHERE = VOXEL_COLLISION_SHAPE_SPHERE',
      annotations: ['@type VoxelCollisionShapeType'],
    },
    {
      source: '.emmylua/VoxelVolume.d.lua',
      line: 19,
      kind: 'value',
      owner: '',
      name: 'VOXEL_COLLISION_SHAPE_CAPSULE',
      documentation: 'Use an authored analytic capsule.',
      invocation: 'global',
      declaration: 'VOXEL_COLLISION_SHAPE_CAPSULE = VOXEL_COLLISION_SHAPE_CAPSULE',
      annotations: ['@type VoxelCollisionShapeType'],
    },
    {
      source: '.emmylua/VoxelVolume.d.lua',
      line: 22,
      kind: 'value',
      owner: '',
      name: 'VOXEL_COLLISION_SHAPE_CYLINDER',
      documentation: 'Use an authored analytic cylinder.',
      invocation: 'global',
      declaration: 'VOXEL_COLLISION_SHAPE_CYLINDER = VOXEL_COLLISION_SHAPE_CYLINDER',
      annotations: ['@type VoxelCollisionShapeType'],
    },
    {
      source: '.emmylua/VoxelVolume.d.lua',
      line: 24,
      kind: 'class',
      owner: '',
      name: 'VoxelVolume',
      documentation: '',
      invocation: 'global',
      declaration: 'VoxelVolume : Component',
      annotations: [],
    },
    {
      source: '.emmylua/VoxelVolume.d.lua',
      line: 25,
      kind: 'field',
      owner: 'VoxelVolume',
      name: 'clientBodyMode',
      documentation: '',
      invocation: 'instance',
      declaration: 'clientBodyMode integer',
      annotations: [],
    },
    {
      source: '.emmylua/VoxelVolume.d.lua',
      line: 26,
      kind: 'field',
      owner: 'VoxelVolume',
      name: 'contentReady',
      documentation: '',
      invocation: 'instance',
      declaration: 'contentReady boolean',
      annotations: [],
    },
    {
      source: '.emmylua/VoxelVolume.d.lua',
      line: 27,
      kind: 'field',
      owner: 'VoxelVolume',
      name: 'remoteReplica',
      documentation: '',
      invocation: 'instance',
      declaration: 'remoteReplica boolean',
      annotations: [],
    },
    {
      source: '.emmylua/VoxelVolume.d.lua',
      line: 28,
      kind: 'field',
      owner: 'VoxelVolume',
      name: 'voxelSize',
      documentation: '',
      invocation: 'instance',
      declaration: 'voxelSize number',
      annotations: [],
    },
    {
      source: '.emmylua/VoxelVolume.d.lua',
      line: 29,
      kind: 'field',
      owner: 'VoxelVolume',
      name: 'destructible',
      documentation: '',
      invocation: 'instance',
      declaration: 'destructible boolean',
      annotations: [],
    },
    {
      source: '.emmylua/VoxelVolume.d.lua',
      line: 30,
      kind: 'field',
      owner: 'VoxelVolume',
      name: 'evictable',
      documentation: '',
      invocation: 'instance',
      declaration: 'evictable boolean',
      annotations: [],
    },
    {
      source: '.emmylua/VoxelVolume.d.lua',
      line: 31,
      kind: 'field',
      owner: 'VoxelVolume',
      name: 'density',
      documentation: '',
      invocation: 'instance',
      declaration: 'density number',
      annotations: [],
    },
    {
      source: '.emmylua/VoxelVolume.d.lua',
      line: 32,
      kind: 'field',
      owner: 'VoxelVolume',
      name: 'mass',
      documentation: '',
      invocation: 'instance',
      declaration: 'mass number',
      annotations: [],
    },
    {
      source: '.emmylua/VoxelVolume.d.lua',
      line: 33,
      kind: 'field',
      owner: 'VoxelVolume',
      name: 'solidVolume',
      documentation: '',
      invocation: 'instance',
      declaration: 'solidVolume number',
      annotations: [],
    },
    {
      source: '.emmylua/VoxelVolume.d.lua',
      line: 34,
      kind: 'field',
      owner: 'VoxelVolume',
      name: 'buoyancy',
      documentation: '',
      invocation: 'instance',
      declaration: 'buoyancy number',
      annotations: [],
    },
    {
      source: '.emmylua/VoxelVolume.d.lua',
      line: 35,
      kind: 'field',
      owner: 'VoxelVolume',
      name: 'comOffset',
      documentation: '',
      invocation: 'instance',
      declaration: 'comOffset Vector3',
      annotations: [],
    },
    {
      source: '.emmylua/VoxelVolume.d.lua',
      line: 36,
      kind: 'field',
      owner: 'VoxelVolume',
      name: 'linearVelocity',
      documentation: '',
      invocation: 'instance',
      declaration: 'linearVelocity Vector3',
      annotations: [],
    },
    {
      source: '.emmylua/VoxelVolume.d.lua',
      line: 37,
      kind: 'field',
      owner: 'VoxelVolume',
      name: 'angularVelocity',
      documentation: '',
      invocation: 'instance',
      declaration: 'angularVelocity Vector3',
      annotations: [],
    },
    {
      source: '.emmylua/VoxelVolume.d.lua',
      line: 38,
      kind: 'field',
      owner: 'VoxelVolume',
      name: 'linearDamping',
      documentation: '',
      invocation: 'instance',
      declaration: 'linearDamping number',
      annotations: [],
    },
    {
      source: '.emmylua/VoxelVolume.d.lua',
      line: 39,
      kind: 'field',
      owner: 'VoxelVolume',
      name: 'angularDamping',
      documentation: '',
      invocation: 'instance',
      declaration: 'angularDamping number',
      annotations: [],
    },
    {
      source: '.emmylua/VoxelVolume.d.lua',
      line: 40,
      kind: 'field',
      owner: 'VoxelVolume',
      name: 'gravityFactor',
      documentation: '',
      invocation: 'instance',
      declaration: 'gravityFactor number',
      annotations: [],
    },
    {
      source: '.emmylua/VoxelVolume.d.lua',
      line: 41,
      kind: 'field',
      owner: 'VoxelVolume',
      name: 'useGravity',
      documentation: '',
      invocation: 'instance',
      declaration: 'useGravity boolean',
      annotations: [],
    },
    {
      source: '.emmylua/VoxelVolume.d.lua',
      line: 42,
      kind: 'field',
      owner: 'VoxelVolume',
      name: 'friction',
      documentation: '',
      invocation: 'instance',
      declaration: 'friction number',
      annotations: [],
    },
    {
      source: '.emmylua/VoxelVolume.d.lua',
      line: 43,
      kind: 'field',
      owner: 'VoxelVolume',
      name: 'restitution',
      documentation: '',
      invocation: 'instance',
      declaration: 'restitution number',
      annotations: [],
    },
    {
      source: '.emmylua/VoxelVolume.d.lua',
      line: 44,
      kind: 'field',
      owner: 'VoxelVolume',
      name: 'collisionLayer',
      documentation: '',
      invocation: 'instance',
      declaration: 'collisionLayer integer',
      annotations: [],
    },
    {
      source: '.emmylua/VoxelVolume.d.lua',
      line: 45,
      kind: 'field',
      owner: 'VoxelVolume',
      name: 'collisionMask',
      documentation: '',
      invocation: 'instance',
      declaration: 'collisionMask integer',
      annotations: [],
    },
    {
      source: '.emmylua/VoxelVolume.d.lua',
      line: 46,
      kind: 'field',
      owner: 'VoxelVolume',
      name: 'collisionGroup',
      documentation: '',
      invocation: 'instance',
      declaration: 'collisionGroup integer',
      annotations: [],
    },
    {
      source: '.emmylua/VoxelVolume.d.lua',
      line: 47,
      kind: 'field',
      owner: 'VoxelVolume',
      name: 'volumeId',
      documentation: '',
      invocation: 'instance',
      declaration: 'volumeId integer',
      annotations: [],
    },
    {
      source: '.emmylua/VoxelVolume.d.lua',
      line: 48,
      kind: 'field',
      owner: 'VoxelVolume',
      name: 'collisionShapeType',
      documentation: '',
      invocation: 'instance',
      declaration: 'collisionShapeType VoxelCollisionShapeType',
      annotations: [],
    },
    {
      source: '.emmylua/VoxelVolume.d.lua',
      line: 49,
      kind: 'field',
      owner: 'VoxelVolume',
      name: 'collisionShapeSize',
      documentation: '',
      invocation: 'instance',
      declaration: 'collisionShapeSize Vector3',
      annotations: [],
    },
    {
      source: '.emmylua/VoxelVolume.d.lua',
      line: 50,
      kind: 'field',
      owner: 'VoxelVolume',
      name: 'collisionShapeOffset',
      documentation: '',
      invocation: 'instance',
      declaration: 'collisionShapeOffset Vector3',
      annotations: [],
    },
    {
      source: '.emmylua/VoxelVolume.d.lua',
      line: 51,
      kind: 'field',
      owner: 'VoxelVolume',
      name: 'collisionShapeRotation',
      documentation: '',
      invocation: 'instance',
      declaration: 'collisionShapeRotation Quaternion',
      annotations: [],
    },
    {
      source: '.emmylua/VoxelVolume.d.lua',
      line: 52,
      kind: 'field',
      owner: 'VoxelVolume',
      name: 'assembly',
      documentation: '',
      invocation: 'instance',
      declaration: 'assembly VoxelAssembly',
      annotations: [],
    },
    {
      source: '.emmylua/VoxelVolume.d.lua',
      line: 53,
      kind: 'field',
      owner: 'VoxelVolume',
      name: 'assemblyRootVolume',
      documentation: '',
      invocation: 'instance',
      declaration: 'assemblyRootVolume VoxelVolume',
      annotations: [],
    },
    {
      source: '.emmylua/VoxelVolume.d.lua',
      line: 54,
      kind: 'field',
      owner: 'VoxelVolume',
      name: 'assemblyRoot',
      documentation: '',
      invocation: 'instance',
      declaration: 'assemblyRoot boolean',
      annotations: [],
    },
    {
      source: '.emmylua/VoxelVolume.d.lua',
      line: 55,
      kind: 'field',
      owner: 'VoxelVolume',
      name: 'ccdEnabled',
      documentation: '',
      invocation: 'instance',
      declaration: 'ccdEnabled boolean',
      annotations: [],
    },
    {
      source: '.emmylua/VoxelVolume.d.lua',
      line: 56,
      kind: 'field',
      owner: 'VoxelVolume',
      name: 'grid',
      documentation: '',
      invocation: 'instance',
      declaration:
        'grid VoxelGrid Same as GetGrid(): rebuilds released CPU voxel data and keeps it resident; may be nil.',
      annotations: [],
    },
    {
      source: '.emmylua/VoxelVolume.d.lua',
      line: 57,
      kind: 'field',
      owner: 'VoxelVolume',
      name: 'voxelModel',
      documentation: '',
      invocation: 'instance',
      declaration:
        'voxelModel VoxelModel Writable: assignment swaps the model and re-bakes in place.',
      annotations: [],
    },
    {
      source: '.emmylua/VoxelVolume.d.lua',
      line: 58,
      kind: 'field',
      owner: 'VoxelVolume',
      name: 'voxelModelName',
      documentation: '',
      invocation: 'instance',
      declaration: 'voxelModelName string',
      annotations: [],
    },
    {
      source: '.emmylua/VoxelVolume.d.lua',
      line: 59,
      kind: 'field',
      owner: 'VoxelVolume',
      name: 'material',
      documentation: '',
      invocation: 'instance',
      declaration: 'material Material',
      annotations: [],
    },
    {
      source: '.emmylua/VoxelVolume.d.lua',
      line: 60,
      kind: 'field',
      owner: 'VoxelVolume',
      name: 'vertexCount',
      documentation: '',
      invocation: 'instance',
      declaration: 'vertexCount integer',
      annotations: [],
    },
    {
      source: '.emmylua/VoxelVolume.d.lua',
      line: 61,
      kind: 'field',
      owner: 'VoxelVolume',
      name: 'geometryDirty',
      documentation: '',
      invocation: 'instance',
      declaration: 'geometryDirty boolean',
      annotations: [],
    },
    {
      source: '.emmylua/VoxelVolume.d.lua',
      line: 62,
      kind: 'field',
      owner: 'VoxelVolume',
      name: 'static',
      documentation: '',
      invocation: 'instance',
      declaration: 'static boolean',
      annotations: [],
    },
    {
      source: '.emmylua/VoxelVolume.d.lua',
      line: 63,
      kind: 'field',
      owner: 'VoxelVolume',
      name: 'tumbling',
      documentation: '',
      invocation: 'instance',
      declaration: 'tumbling boolean',
      annotations: [],
    },
    {
      source: '.emmylua/VoxelVolume.d.lua',
      line: 64,
      kind: 'field',
      owner: 'VoxelVolume',
      name: 'reSettling',
      documentation: '',
      invocation: 'instance',
      declaration: 'reSettling boolean',
      annotations: [],
    },
    {
      source: '.emmylua/VoxelVolume.d.lua',
      line: 65,
      kind: 'value',
      owner: '',
      name: 'VoxelVolume',
      documentation: '',
      invocation: 'global',
      declaration: 'VoxelVolume = {}',
      annotations: [],
    },
    {
      source: '.emmylua/VoxelVolume.d.lua',
      line: 69,
      kind: 'function',
      owner: 'VoxelVolume',
      name: 'IsContentReady',
      documentation:
        'True once complete authoritative content has been installed; later diffs keep it ready.',
      invocation: 'instance',
      declaration: 'VoxelVolume:IsContentReady() end',
      annotations: ['@return boolean'],
    },
    {
      source: '.emmylua/VoxelVolume.d.lua',
      line: 72,
      kind: 'function',
      owner: 'VoxelVolume',
      name: 'IsRemoteReplica',
      documentation: '',
      invocation: 'instance',
      declaration: 'VoxelVolume:IsRemoteReplica() end',
      annotations: ['@return boolean'],
    },
    {
      source: '.emmylua/VoxelVolume.d.lua',
      line: 77,
      kind: 'function',
      owner: 'VoxelVolume',
      name: 'SetClientBodyMode',
      documentation:
        'CollisionProxy is the default. Simulated is reserved and rejected in Phase 1.',
      invocation: 'instance',
      declaration: 'VoxelVolume:SetClientBodyMode(mode) end',
      annotations: ['@param mode integer', '@return nil'],
    },
    {
      source: '.emmylua/VoxelVolume.d.lua',
      line: 80,
      kind: 'function',
      owner: 'VoxelVolume',
      name: 'GetClientBodyMode',
      documentation: '',
      invocation: 'instance',
      declaration: 'VoxelVolume:GetClientBodyMode() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/VoxelVolume.d.lua',
      line: 90,
      kind: 'function',
      owner: 'VoxelVolume',
      name: 'SetDimensions',
      documentation:
        'Allocate the grid. Voxels start empty; fill them and then call MarkGeometryDirty.\nAllocation happens here, inside the engine module, because grid storage grows through\nengine code and freeing it from another binary would hit the wrong heap — see\ndocs/gotchas/development-gotchas.md.',
      invocation: 'instance',
      declaration: 'VoxelVolume:SetDimensions(dimX, dimY, dimZ) end',
      annotations: [
        '@param dimX integer',
        '@param dimY integer',
        '@param dimZ integer',
        '@return nil',
      ],
    },
    {
      source: '.emmylua/VoxelVolume.d.lua',
      line: 95,
      kind: 'function',
      owner: 'VoxelVolume',
      name: 'SetVoxelSize',
      documentation: 'Set the voxel edge length in world units.',
      invocation: 'instance',
      declaration: 'VoxelVolume:SetVoxelSize(size) end',
      annotations: ['@param size number', '@return nil'],
    },
    {
      source: '.emmylua/VoxelVolume.d.lua',
      line: 99,
      kind: 'function',
      owner: 'VoxelVolume',
      name: 'GetVoxelSize',
      documentation: 'Return the voxel edge length in world units.',
      invocation: 'instance',
      declaration: 'VoxelVolume:GetVoxelSize() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/VoxelVolume.d.lua',
      line: 109,
      kind: 'function',
      owner: 'VoxelVolume',
      name: 'GetGrid',
      documentation:
        'Mutable access so damage and fragment extraction can write voxels.\nVoxelGrid tracks content and occupancy revisions itself; callers still\nmark geometry dirty to schedule render work after a direct edit.\nWith voxel.dda.release_cpu_grid enabled, a display-only volume whose CPU voxel data was\nreleased is rebuilt from its model here (about the cost of loading it once) and then\nstays resident for the rest of its life. Use GetSolidCount() when only the count is\nneeded. Returns nil when the volume has no grid or the rebuild fails.',
      invocation: 'instance',
      declaration: 'VoxelVolume:GetGrid() end',
      annotations: ['@return VoxelGrid'],
    },
    {
      source: '.emmylua/VoxelVolume.d.lua',
      line: 113,
      kind: 'function',
      owner: 'VoxelVolume',
      name: 'GetSolidCount',
      documentation: 'Number of solid voxels. Never rebuilds or pins released CPU voxel data.',
      invocation: 'instance',
      declaration: 'VoxelVolume:GetSolidCount() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/VoxelVolume.d.lua',
      line: 118,
      kind: 'function',
      owner: 'VoxelVolume',
      name: 'MarkGeometryDirty',
      documentation:
        'Request a surface rebuild. Coalesced: several hits in one frame cost one remesh.\nAlso clears any coalesced DDA damage box — a full-dirty request overrides it.',
      invocation: 'instance',
      declaration: 'VoxelVolume:MarkGeometryDirty() end',
      annotations: ['@return nil'],
    },
    {
      source: '.emmylua/VoxelVolume.d.lua',
      line: 130,
      kind: 'function',
      owner: 'VoxelVolume',
      name: 'MarkRegionDirty',
      documentation:
        'Mark only the chunks overlapping an inclusive voxel region (plus one voxel of margin —\nremoving a voxel exposes faces of its NEIGHBOURS, which may live in the next chunk).\nThis is what keeps a blast from re-meshing an entire building.',
      invocation: 'instance',
      declaration: 'VoxelVolume:MarkRegionDirty(x0, y0, z0, x1, y1, z1) end',
      annotations: [
        '@param x0 integer',
        '@param y0 integer',
        '@param z0 integer',
        '@param x1 integer',
        '@param y1 integer',
        '@param z1 integer',
        '@return nil',
      ],
    },
    {
      source: '.emmylua/VoxelVolume.d.lua',
      line: 134,
      kind: 'function',
      owner: 'VoxelVolume',
      name: 'IsGeometryDirty',
      documentation: 'Return true if render geometry is waiting to be rebuilt.',
      invocation: 'instance',
      declaration: 'VoxelVolume:IsGeometryDirty() end',
      annotations: ['@return boolean'],
    },
    {
      source: '.emmylua/VoxelVolume.d.lua',
      line: 139,
      kind: 'function',
      owner: 'VoxelVolume',
      name: 'RebuildGeometry',
      documentation:
        'Rebuild the render surface now. Normally driven by the world once per frame; exposed so\ntests and tools can force it.',
      invocation: 'instance',
      declaration: 'VoxelVolume:RebuildGeometry() end',
      annotations: ['@return nil'],
    },
    {
      source: '.emmylua/VoxelVolume.d.lua',
      line: 144,
      kind: 'function',
      owner: 'VoxelVolume',
      name: 'SetMaterial',
      documentation: 'Set material.',
      invocation: 'instance',
      declaration: 'VoxelVolume:SetMaterial(material) end',
      annotations: ['@param material Material', '@return nil'],
    },
    {
      source: '.emmylua/VoxelVolume.d.lua',
      line: 148,
      kind: 'function',
      owner: 'VoxelVolume',
      name: 'GetMaterial',
      documentation: 'Return material.',
      invocation: 'instance',
      declaration: 'VoxelVolume:GetMaterial() end',
      annotations: ['@return Material'],
    },
    {
      source: '.emmylua/VoxelVolume.d.lua',
      line: 159,
      kind: 'function',
      owner: 'VoxelVolume',
      name: 'GetPaletteDomain',
      documentation:
        "Which palette bank this volume's grid bytes index (see the bank section in\nVoxelPhysicsWorld.h). Serialized; default 0, so every pre-bank scene loads\nunchanged. Set by the bake (bank chosen for the model) and inherited by fragments\nand spall — a piece must keep meaning the same colours it meant on its parent.\nChanging it on a live volume re-skins on the next rebuild (the default material is\nper bank). Custom SurfaceShaders address the palette through the engine include\n(voxel_palette_uv); the engine writes this volume's slot into their material.\nEffective palette domain, latched when the volume is adopted or baked.",
      invocation: 'instance',
      declaration: 'VoxelVolume:GetPaletteDomain() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/VoxelVolume.d.lua',
      line: 162,
      kind: 'function',
      owner: 'VoxelVolume',
      name: 'GetPaletteBank',
      documentation: '',
      invocation: 'instance',
      declaration: 'VoxelVolume:GetPaletteBank() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/VoxelVolume.d.lua',
      line: 167,
      kind: 'function',
      owner: 'VoxelVolume',
      name: 'GetPaletteSlot',
      documentation:
        "GPU palette atlas slot currently holding this volume's bank (equal to the bank with the\nLegacy layout), or 4294967295 when not attached to a world in a scene. Diagnostics only.",
      invocation: 'instance',
      declaration: 'VoxelVolume:GetPaletteSlot() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/VoxelVolume.d.lua',
      line: 172,
      kind: 'function',
      owner: 'VoxelVolume',
      name: 'SetPaletteBank',
      documentation: 'Set palette bank.',
      invocation: 'instance',
      declaration: 'VoxelVolume:SetPaletteBank(bank) end',
      annotations: ['@param bank integer', '@return nil'],
    },
    {
      source: '.emmylua/VoxelVolume.d.lua',
      line: 179,
      kind: 'function',
      owner: 'VoxelVolume',
      name: 'GetVertexCount',
      documentation:
        'Vertices in the current surface mesh. Zero means nothing has been built yet.\nDuring a LOD transition this counts BOTH tables — the retired level still on\nscreen and the new one building — because both hold GPU buffers and the point of\nthis number is honest memory accounting.',
      invocation: 'instance',
      declaration: 'VoxelVolume:GetVertexCount() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/VoxelVolume.d.lua',
      line: 189,
      kind: 'function',
      owner: 'VoxelVolume',
      name: 'GetMeshLodLevel',
      documentation:
        "The level the current chunk table meshes at: level L covers cells of 2^L voxels\nin groups of 32*2^L per axis (one whole 256^3 volume is a single group at level\n3). Uniform per volume — mixing levels inside one volume would open seams at\ninternal level boundaries that any-solid dilation only prevents ACROSS volumes,\nand the target scale (a building per volume, far smaller than a ring's width)\nnever straddles rings anyway. Read-only from script because the world's ring pass owns it;\ndebug overlays and tests may inspect it.",
      invocation: 'instance',
      declaration: 'VoxelVolume:GetMeshLodLevel() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/VoxelVolume.d.lua',
      line: 195,
      kind: 'function',
      owner: 'VoxelVolume',
      name: 'IsStatic',
      documentation:
        'Predicates alongside GetState because the Lua bindings cannot express a scoped enum —\nevery .pkg in this engine uses plain enums — and three named questions read better from\nscript than an integer compared against invented constants.',
      invocation: 'instance',
      declaration: 'VoxelVolume:IsStatic() end',
      annotations: ['@return boolean'],
    },
    {
      source: '.emmylua/VoxelVolume.d.lua',
      line: 199,
      kind: 'function',
      owner: 'VoxelVolume',
      name: 'IsTumbling',
      documentation: 'Return true if the volume is in the tumbling state.',
      invocation: 'instance',
      declaration: 'VoxelVolume:IsTumbling() end',
      annotations: ['@return boolean'],
    },
    {
      source: '.emmylua/VoxelVolume.d.lua',
      line: 203,
      kind: 'function',
      owner: 'VoxelVolume',
      name: 'IsReSettling',
      documentation: 'Return true if the volume is settling on its exact proxy before freezing.',
      invocation: 'instance',
      declaration: 'VoxelVolume:IsReSettling() end',
      annotations: ['@return boolean'],
    },
    {
      source: '.emmylua/VoxelVolume.d.lua',
      line: 212,
      kind: 'function',
      owner: 'VoxelVolume',
      name: 'SetDestructible',
      documentation:
        'Set whether damage may modify this volume. Terrain usually clears this because world-point\ndamage cannot otherwise distinguish scenery from a target; without it a vehicle carrying\nan impact probe digs a trench along its route. With voxel.dda.release_cpu_grid enabled,\nenabling it rebuilds released CPU voxel data first; if that fails (failed model reload)\nthe flag stays unchanged and an error is logged.',
      invocation: 'instance',
      declaration: 'VoxelVolume:SetDestructible(destructible) end',
      annotations: ['@param destructible boolean', '@return nil'],
    },
    {
      source: '.emmylua/VoxelVolume.d.lua',
      line: 216,
      kind: 'function',
      owner: 'VoxelVolume',
      name: 'IsDestructible',
      documentation: 'Whether damage may remove voxels from this volume. True by default.',
      invocation: 'instance',
      declaration: 'VoxelVolume:IsDestructible() end',
      annotations: ['@return boolean'],
    },
    {
      source: '.emmylua/VoxelVolume.d.lua',
      line: 223,
      kind: 'function',
      owner: 'VoxelVolume',
      name: 'SetEvictable',
      documentation:
        "Set whether the debris budget may delete this volume. Spall rubble starts evictable;\nsevered pieces inherit their parent's policy, so a fallen roof is not deleted to make room\nfor pebbles.",
      invocation: 'instance',
      declaration: 'VoxelVolume:SetEvictable(evictable) end',
      annotations: ['@param evictable boolean', '@return nil'],
    },
    {
      source: '.emmylua/VoxelVolume.d.lua',
      line: 227,
      kind: 'function',
      owner: 'VoxelVolume',
      name: 'IsEvictable',
      documentation:
        'Whether the debris budget may delete this volume to make room. False by default.',
      invocation: 'instance',
      declaration: 'VoxelVolume:IsEvictable() end',
      annotations: ['@return boolean'],
    },
    {
      source: '.emmylua/VoxelVolume.d.lua',
      line: 241,
      kind: 'function',
      owner: 'VoxelVolume',
      name: 'SetCollidable',
      documentation:
        "Set whether this volume takes part in collision. Takes effect at once, in both directions,\nand never builds or removes a body: a body the volume has keeps simulating with its mass,\nvelocity, constraints and grabs, and only contacts, physics rays, shape casts and character\ncontrollers stop or start seeing it. Use it for vehicle visual wheels (a body of their own\nwould pin the car on its suspension anchors) and for parts that pass through the world while\nstaying jointed, such as stowed crane outriggers. A volume without a body (created by script,\nor loaded non-collidable like a vehicle prefab's chassis) still gets its first body only from\nFinalizeVolume or FinalizeVolumeAsDynamic, which pick static or dynamic.\nWith voxel.dda.release_cpu_grid enabled, enabling it rebuilds released CPU voxel data\nfirst; if that fails (failed model reload) the flag stays unchanged and an error is logged.",
      invocation: 'instance',
      declaration: 'VoxelVolume:SetCollidable(collidable) end',
      annotations: ['@param collidable boolean', '@return nil'],
    },
    {
      source: '.emmylua/VoxelVolume.d.lua',
      line: 248,
      kind: 'function',
      owner: 'VoxelVolume',
      name: 'IsCollidable',
      documentation:
        'Whether this volume takes part in collision: false filters it out of contacts, physics rays,\nshape casts and character controllers without removing its body. The exact grid queries\n(RaycastGrid, RaycastGridSingle) still see it. Scene-load adoption builds no body for a\nvolume saved non-collidable; an explicit Finalize call builds one regardless of this flag.',
      invocation: 'instance',
      declaration: 'VoxelVolume:IsCollidable() end',
      annotations: ['@return boolean'],
    },
    {
      source: '.emmylua/VoxelVolume.d.lua',
      line: 254,
      kind: 'function',
      owner: 'VoxelVolume',
      name: 'SetDensity',
      documentation:
        'Set density in kilograms per cubic metre for dynamic mass calculation. Fragments inherit\nit from their parent.',
      invocation: 'instance',
      declaration: 'VoxelVolume:SetDensity(density) end',
      annotations: ['@param density number', '@return nil'],
    },
    {
      source: '.emmylua/VoxelVolume.d.lua',
      line: 259,
      kind: 'function',
      owner: 'VoxelVolume',
      name: 'GetDensity',
      documentation:
        "Density in kg/m^3, used for this volume's own mass when dynamic and inherited by anything\nbroken off it. Fragments of a wooden hut should not weigh like concrete.",
      invocation: 'instance',
      declaration: 'VoxelVolume:GetDensity() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/VoxelVolume.d.lua',
      line: 264,
      kind: 'function',
      owner: 'VoxelVolume',
      name: 'GetMass',
      documentation:
        'Derived from density and current solid voxel volume. There is\nintentionally no SetMass.',
      invocation: 'instance',
      declaration: 'VoxelVolume:GetMass() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/VoxelVolume.d.lua',
      line: 268,
      kind: 'function',
      owner: 'VoxelVolume',
      name: 'GetSolidVolume',
      documentation: 'Return occupied voxel volume in cubic metres.',
      invocation: 'instance',
      declaration: 'VoxelVolume:GetSolidVolume() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/VoxelVolume.d.lua',
      line: 276,
      kind: 'function',
      owner: 'VoxelVolume',
      name: 'SetBuoyancy',
      documentation:
        "Buoyancy factor override for the world's water plane. 0 (default) = automatic from\ndensity (1000/density: wood floats, stone sinks — Jolt convention, 1 = neutral).\nBoats override upward to represent the sealed hull's trapped air, and scale it back\ndown as the hull is breached, which is what makes a shot-up yacht sink believably.",
      invocation: 'instance',
      declaration: 'VoxelVolume:SetBuoyancy(buoyancy) end',
      annotations: ['@param buoyancy number', '@return nil'],
    },
    {
      source: '.emmylua/VoxelVolume.d.lua',
      line: 280,
      kind: 'function',
      owner: 'VoxelVolume',
      name: 'GetBuoyancy',
      documentation: 'Return buoyancy.',
      invocation: 'instance',
      declaration: 'VoxelVolume:GetBuoyancy() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/VoxelVolume.d.lua',
      line: 290,
      kind: 'function',
      owner: 'VoxelVolume',
      name: 'SetComOffset',
      documentation:
        'Centre-of-mass offset in volume-local metres. Boats push it below the keel (negative y)\nfor passive self-righting: near-square hull sections have a stable ~45-degree heeled\nequilibrium (the square-log-floats-diagonally problem), and script-side control loops\nfailed twice at fixing it (undamped P diverges at the roll natural frequency; PD with\nfinite-difference rate injects energy through its one-frame lag). Set before\nFinalizeVolumeAsDynamic; every later damage-rebuild proxy inherits it automatically.',
      invocation: 'instance',
      declaration: 'VoxelVolume:SetComOffset(offset) end',
      annotations: ['@param offset Vector3', '@return nil'],
    },
    {
      source: '.emmylua/VoxelVolume.d.lua',
      line: 294,
      kind: 'function',
      owner: 'VoxelVolume',
      name: 'GetComOffset',
      documentation: 'Return the centre-of-mass offset in volume-local space.',
      invocation: 'instance',
      declaration: 'VoxelVolume:GetComOffset() end',
      annotations: ['@return Vector3'],
    },
    {
      source: '.emmylua/VoxelVolume.d.lua',
      line: 300,
      kind: 'function',
      owner: 'VoxelVolume',
      name: 'GetLinearVelocity',
      documentation:
        'World-space velocity of the simulation body. Zero for static or body-less volumes;\nsetters are ignored for those. This is the flight-model API: lift and drag need\nairspeed, and control loops that difference node poses instead are frame-rate coupled.',
      invocation: 'instance',
      declaration: 'VoxelVolume:GetLinearVelocity() end',
      annotations: ['@return Vector3'],
    },
    {
      source: '.emmylua/VoxelVolume.d.lua',
      line: 305,
      kind: 'function',
      owner: 'VoxelVolume',
      name: 'SetLinearVelocity',
      documentation: 'Set linear velocity in world space, in metres per second.',
      invocation: 'instance',
      declaration: 'VoxelVolume:SetLinearVelocity(velocity) end',
      annotations: ['@param velocity Vector3', '@return nil'],
    },
    {
      source: '.emmylua/VoxelVolume.d.lua',
      line: 309,
      kind: 'function',
      owner: 'VoxelVolume',
      name: 'GetAngularVelocity',
      documentation: 'Return angular velocity in world space, in radians per second.',
      invocation: 'instance',
      declaration: 'VoxelVolume:GetAngularVelocity() end',
      annotations: ['@return Vector3'],
    },
    {
      source: '.emmylua/VoxelVolume.d.lua',
      line: 314,
      kind: 'function',
      owner: 'VoxelVolume',
      name: 'SetAngularVelocity',
      documentation: 'Set angular velocity in world space, in radians per second.',
      invocation: 'instance',
      declaration: 'VoxelVolume:SetAngularVelocity(velocity) end',
      annotations: ['@param velocity Vector3', '@return nil'],
    },
    {
      source: '.emmylua/VoxelVolume.d.lua',
      line: 321,
      kind: 'function',
      owner: 'VoxelVolume',
      name: 'SetLinearDamping',
      documentation:
        'Motion damping, Jolt semantics (roughly the fraction of velocity shed per second;\ndefault 0.05). Aircraft raise angular damping for attitude stability instead of\nhand-writing counter-torques every frame. Live changes apply immediately.',
      invocation: 'instance',
      declaration: 'VoxelVolume:SetLinearDamping(damping) end',
      annotations: ['@param damping number', '@return nil'],
    },
    {
      source: '.emmylua/VoxelVolume.d.lua',
      line: 325,
      kind: 'function',
      owner: 'VoxelVolume',
      name: 'GetLinearDamping',
      documentation: 'Return linear damping.',
      invocation: 'instance',
      declaration: 'VoxelVolume:GetLinearDamping() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/VoxelVolume.d.lua',
      line: 330,
      kind: 'function',
      owner: 'VoxelVolume',
      name: 'SetAngularDamping',
      documentation: 'Set angular damping.',
      invocation: 'instance',
      declaration: 'VoxelVolume:SetAngularDamping(damping) end',
      annotations: ['@param damping number', '@return nil'],
    },
    {
      source: '.emmylua/VoxelVolume.d.lua',
      line: 334,
      kind: 'function',
      owner: 'VoxelVolume',
      name: 'GetAngularDamping',
      documentation: 'Return angular damping.',
      invocation: 'instance',
      declaration: 'VoxelVolume:GetAngularDamping() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/VoxelVolume.d.lua',
      line: 340,
      kind: 'function',
      owner: 'VoxelVolume',
      name: 'SetGravityFactor',
      documentation:
        'Gravity multiplier for this body: 1 = normal (default), 0 = weightless. Hover\nassistance for helicopters; pieces broken off always fall at 1.',
      invocation: 'instance',
      declaration: 'VoxelVolume:SetGravityFactor(factor) end',
      annotations: ['@param factor number', '@return nil'],
    },
    {
      source: '.emmylua/VoxelVolume.d.lua',
      line: 344,
      kind: 'function',
      owner: 'VoxelVolume',
      name: 'GetGravityFactor',
      documentation: 'Return gravity factor.',
      invocation: 'instance',
      declaration: 'VoxelVolume:GetGravityFactor() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/VoxelVolume.d.lua',
      line: 349,
      kind: 'function',
      owner: 'VoxelVolume',
      name: 'SetUseGravity',
      documentation: 'Set use gravity.',
      invocation: 'instance',
      declaration: 'VoxelVolume:SetUseGravity(enable) end',
      annotations: ['@param enable boolean', '@return nil'],
    },
    {
      source: '.emmylua/VoxelVolume.d.lua',
      line: 353,
      kind: 'function',
      owner: 'VoxelVolume',
      name: 'GetUseGravity',
      documentation: 'Return true if world gravity affects the volume.',
      invocation: 'instance',
      declaration: 'VoxelVolume:GetUseGravity() end',
      annotations: ['@return boolean'],
    },
    {
      source: '.emmylua/VoxelVolume.d.lua',
      line: 360,
      kind: 'function',
      owner: 'VoxelVolume',
      name: 'SetCcdEnabled',
      documentation:
        "Continuous collision detection (Jolt LinearCast), off by default. A fast mover\ncrosses more than a voxel wall's thickness per step (200 m/s at 60 Hz is 3.3 m),\nso discrete collision tunnels straight through — fast movers must opt in.",
      invocation: 'instance',
      declaration: 'VoxelVolume:SetCcdEnabled(enable) end',
      annotations: ['@param enable boolean', '@return nil'],
    },
    {
      source: '.emmylua/VoxelVolume.d.lua',
      line: 364,
      kind: 'function',
      owner: 'VoxelVolume',
      name: 'IsCcdEnabled',
      documentation: 'Return true if continuous collision detection is enabled.',
      invocation: 'instance',
      declaration: 'VoxelVolume:IsCcdEnabled() end',
      annotations: ['@return boolean'],
    },
    {
      source: '.emmylua/VoxelVolume.d.lua',
      line: 373,
      kind: 'function',
      owner: 'VoxelVolume',
      name: 'SetDirectionalAngularDamping',
      documentation:
        'Damp only one volume-local angular axis. For an assembly member the axis\nis transformed by that member and the torque is applied to the shared\nbody.',
      invocation: 'instance',
      declaration: 'VoxelVolume:SetDirectionalAngularDamping(localAxis, damping, maxTorque) end',
      annotations: [
        '@param localAxis Vector3',
        '@param damping number',
        '@param maxTorque? number',
        '@return nil',
      ],
    },
    {
      source: '.emmylua/VoxelVolume.d.lua',
      line: 378,
      kind: 'function',
      owner: 'VoxelVolume',
      name: 'ClearDirectionalAngularDamping',
      documentation: 'Clear directional angular damping.',
      invocation: 'instance',
      declaration: 'VoxelVolume:ClearDirectionalAngularDamping(localAxis) end',
      annotations: ['@param localAxis Vector3', '@return nil'],
    },
    {
      source: '.emmylua/VoxelVolume.d.lua',
      line: 384,
      kind: 'function',
      owner: 'VoxelVolume',
      name: 'ApplyForce',
      documentation:
        'RigidBody-style force API, always world-space and automatically waking the\nshared body.',
      invocation: 'instance',
      declaration: 'VoxelVolume:ApplyForce(force) end',
      annotations: ['@param force Vector3', '@return nil'],
    },
    {
      source: '.emmylua/VoxelVolume.d.lua',
      line: 390,
      kind: 'function',
      owner: 'VoxelVolume',
      name: 'ApplyForce',
      documentation: 'Apply force in newtons at the specified world-space position.',
      invocation: 'instance',
      declaration: 'VoxelVolume:ApplyForce(force, worldPosition) end',
      annotations: ['@param force Vector3', '@param worldPosition Vector3', '@return nil'],
    },
    {
      source: '.emmylua/VoxelVolume.d.lua',
      line: 395,
      kind: 'function',
      owner: 'VoxelVolume',
      name: 'ApplyImpulse',
      documentation: 'Apply impulse in newton-seconds.',
      invocation: 'instance',
      declaration: 'VoxelVolume:ApplyImpulse(impulse) end',
      annotations: ['@param impulse Vector3', '@return nil'],
    },
    {
      source: '.emmylua/VoxelVolume.d.lua',
      line: 401,
      kind: 'function',
      owner: 'VoxelVolume',
      name: 'ApplyImpulse',
      documentation: 'Apply impulse in newton-seconds.',
      invocation: 'instance',
      declaration: 'VoxelVolume:ApplyImpulse(impulse, worldPosition) end',
      annotations: ['@param impulse Vector3', '@param worldPosition Vector3', '@return nil'],
    },
    {
      source: '.emmylua/VoxelVolume.d.lua',
      line: 406,
      kind: 'function',
      owner: 'VoxelVolume',
      name: 'ApplyTorque',
      documentation: 'Apply torque in newton-metres.',
      invocation: 'instance',
      declaration: 'VoxelVolume:ApplyTorque(torque) end',
      annotations: ['@param torque Vector3', '@return nil'],
    },
    {
      source: '.emmylua/VoxelVolume.d.lua',
      line: 411,
      kind: 'function',
      owner: 'VoxelVolume',
      name: 'ApplyTorqueImpulse',
      documentation: 'Apply angular impulse in newton-metre-seconds.',
      invocation: 'instance',
      declaration: 'VoxelVolume:ApplyTorqueImpulse(torqueImpulse) end',
      annotations: ['@param torqueImpulse Vector3', '@return nil'],
    },
    {
      source: '.emmylua/VoxelVolume.d.lua',
      line: 415,
      kind: 'function',
      owner: 'VoxelVolume',
      name: 'ResetForces',
      documentation: 'Clear accumulated force and torque without clearing velocity.',
      invocation: 'instance',
      declaration: 'VoxelVolume:ResetForces() end',
      annotations: ['@return nil'],
    },
    {
      source: '.emmylua/VoxelVolume.d.lua',
      line: 420,
      kind: 'function',
      owner: 'VoxelVolume',
      name: 'GetVelocityAtPoint',
      documentation: 'Return world-space velocity at the specified world-space point.',
      invocation: 'instance',
      declaration: 'VoxelVolume:GetVelocityAtPoint(worldPosition) end',
      annotations: ['@param worldPosition Vector3', '@return Vector3'],
    },
    {
      source: '.emmylua/VoxelVolume.d.lua',
      line: 424,
      kind: 'function',
      owner: 'VoxelVolume',
      name: 'Activate',
      documentation: 'Wake the solver body.',
      invocation: 'instance',
      declaration: 'VoxelVolume:Activate() end',
      annotations: ['@return nil'],
    },
    {
      source: '.emmylua/VoxelVolume.d.lua',
      line: 428,
      kind: 'function',
      owner: 'VoxelVolume',
      name: 'IsActive',
      documentation: 'Return whether the underlying shared rigid body is active (not sleeping).',
      invocation: 'instance',
      declaration: 'VoxelVolume:IsActive() end',
      annotations: ['@return boolean'],
    },
    {
      source: '.emmylua/VoxelVolume.d.lua',
      line: 434,
      kind: 'function',
      owner: 'VoxelVolume',
      name: 'SetFriction',
      documentation:
        'Per-volume contact material. Negative serialized values mean inherit the\nworld default.',
      invocation: 'instance',
      declaration: 'VoxelVolume:SetFriction(friction) end',
      annotations: ['@param friction number', '@return nil'],
    },
    {
      source: '.emmylua/VoxelVolume.d.lua',
      line: 438,
      kind: 'function',
      owner: 'VoxelVolume',
      name: 'GetFriction',
      documentation: 'Return friction.',
      invocation: 'instance',
      declaration: 'VoxelVolume:GetFriction() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/VoxelVolume.d.lua',
      line: 442,
      kind: 'function',
      owner: 'VoxelVolume',
      name: 'ResetFrictionToWorldDefault',
      documentation: 'Reset friction to world default.',
      invocation: 'instance',
      declaration: 'VoxelVolume:ResetFrictionToWorldDefault() end',
      annotations: ['@return nil'],
    },
    {
      source: '.emmylua/VoxelVolume.d.lua',
      line: 446,
      kind: 'function',
      owner: 'VoxelVolume',
      name: 'HasFrictionOverride',
      documentation: 'Return true if friction overrides the world default.',
      invocation: 'instance',
      declaration: 'VoxelVolume:HasFrictionOverride() end',
      annotations: ['@return boolean'],
    },
    {
      source: '.emmylua/VoxelVolume.d.lua',
      line: 451,
      kind: 'function',
      owner: 'VoxelVolume',
      name: 'SetRestitution',
      documentation: 'Set restitution.',
      invocation: 'instance',
      declaration: 'VoxelVolume:SetRestitution(restitution) end',
      annotations: ['@param restitution number', '@return nil'],
    },
    {
      source: '.emmylua/VoxelVolume.d.lua',
      line: 455,
      kind: 'function',
      owner: 'VoxelVolume',
      name: 'GetRestitution',
      documentation: 'Return restitution.',
      invocation: 'instance',
      declaration: 'VoxelVolume:GetRestitution() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/VoxelVolume.d.lua',
      line: 459,
      kind: 'function',
      owner: 'VoxelVolume',
      name: 'ResetRestitutionToWorldDefault',
      documentation: 'Reset restitution to world default.',
      invocation: 'instance',
      declaration: 'VoxelVolume:ResetRestitutionToWorldDefault() end',
      annotations: ['@return nil'],
    },
    {
      source: '.emmylua/VoxelVolume.d.lua',
      line: 463,
      kind: 'function',
      owner: 'VoxelVolume',
      name: 'HasRestitutionOverride',
      documentation: 'Return true if restitution overrides the world default.',
      invocation: 'instance',
      declaration: 'VoxelVolume:HasRestitutionOverride() end',
      annotations: ['@return boolean'],
    },
    {
      source: '.emmylua/VoxelVolume.d.lua',
      line: 470,
      kind: 'function',
      owner: 'VoxelVolume',
      name: 'SetCollisionLayer',
      documentation:
        "Member-level collision filtering. Layer is this volume's category; mask contains the\ncategories it accepts. Assembly contacts and scene queries resolve the exact member before\napplying these values, even though all members share one broad-phase body.",
      invocation: 'instance',
      declaration: 'VoxelVolume:SetCollisionLayer(layer) end',
      annotations: ['@param layer integer', '@return nil'],
    },
    {
      source: '.emmylua/VoxelVolume.d.lua',
      line: 474,
      kind: 'function',
      owner: 'VoxelVolume',
      name: 'GetCollisionLayer',
      documentation: 'Return collision layer.',
      invocation: 'instance',
      declaration: 'VoxelVolume:GetCollisionLayer() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/VoxelVolume.d.lua',
      line: 479,
      kind: 'function',
      owner: 'VoxelVolume',
      name: 'SetCollisionMask',
      documentation: 'Set collision mask.',
      invocation: 'instance',
      declaration: 'VoxelVolume:SetCollisionMask(mask) end',
      annotations: ['@param mask integer', '@return nil'],
    },
    {
      source: '.emmylua/VoxelVolume.d.lua',
      line: 483,
      kind: 'function',
      owner: 'VoxelVolume',
      name: 'GetCollisionMask',
      documentation: 'Return collision mask.',
      invocation: 'instance',
      declaration: 'VoxelVolume:GetCollisionMask() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/VoxelVolume.d.lua',
      line: 489,
      kind: 'function',
      owner: 'VoxelVolume',
      name: 'SetCollisionLayerAndMask',
      documentation: 'Set collision layer and mask.',
      invocation: 'instance',
      declaration: 'VoxelVolume:SetCollisionLayerAndMask(layer, mask) end',
      annotations: ['@param layer integer', '@param mask integer', '@return nil'],
    },
    {
      source: '.emmylua/VoxelVolume.d.lua',
      line: 494,
      kind: 'function',
      owner: 'VoxelVolume',
      name: 'SetCollisionGroup',
      documentation: 'Set collision group.',
      invocation: 'instance',
      declaration: 'VoxelVolume:SetCollisionGroup(group) end',
      annotations: ['@param group integer', '@return nil'],
    },
    {
      source: '.emmylua/VoxelVolume.d.lua',
      line: 498,
      kind: 'function',
      owner: 'VoxelVolume',
      name: 'GetCollisionGroup',
      documentation: 'Return collision group.',
      invocation: 'instance',
      declaration: 'VoxelVolume:GetCollisionGroup() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/VoxelVolume.d.lua',
      line: 502,
      kind: 'function',
      owner: 'VoxelVolume',
      name: 'GetVolumeId',
      documentation: 'Return volume id.',
      invocation: 'instance',
      declaration: 'VoxelVolume:GetVolumeId() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/VoxelVolume.d.lua',
      line: 508,
      kind: 'function',
      owner: 'VoxelVolume',
      name: 'SetCollisionShapeAuto',
      documentation:
        'Analytic proxies affect physics only and never duplicate or replace the voxel grid used by\nrendering and destruction. Any later occupancy mutation resets the policy to Auto; material\nor palette edits preserve it because they do not change the occupied shape.',
      invocation: 'instance',
      declaration: 'VoxelVolume:SetCollisionShapeAuto() end',
      annotations: ['@return nil'],
    },
    {
      source: '.emmylua/VoxelVolume.d.lua',
      line: 515,
      kind: 'function',
      owner: 'VoxelVolume',
      name: 'SetCollisionBox',
      documentation:
        'Use a box proxy with full local size. localOffset is relative to the occupied-bounds center.',
      invocation: 'instance',
      declaration: 'VoxelVolume:SetCollisionBox(size, localOffset, localRotation) end',
      annotations: [
        '@param size Vector3',
        '@param localOffset? Vector3',
        '@param localRotation? Quaternion',
        '@return nil',
      ],
    },
    {
      source: '.emmylua/VoxelVolume.d.lua',
      line: 521,
      kind: 'function',
      owner: 'VoxelVolume',
      name: 'SetCollisionSphere',
      documentation:
        'Use a sphere proxy. diameter is the full diameter and localOffset is relative to the occupied-bounds center.',
      invocation: 'instance',
      declaration: 'VoxelVolume:SetCollisionSphere(diameter, localOffset) end',
      annotations: ['@param diameter number', '@param localOffset? Vector3', '@return nil'],
    },
    {
      source: '.emmylua/VoxelVolume.d.lua',
      line: 529,
      kind: 'function',
      owner: 'VoxelVolume',
      name: 'SetCollisionCapsule',
      documentation:
        'Use a capsule whose height is the total end-to-end height including both caps.',
      invocation: 'instance',
      declaration:
        'VoxelVolume:SetCollisionCapsule(diameter, height, localOffset, localRotation) end',
      annotations: [
        '@param diameter number',
        '@param height number',
        '@param localOffset? Vector3',
        '@param localRotation? Quaternion',
        '@return nil',
      ],
    },
    {
      source: '.emmylua/VoxelVolume.d.lua',
      line: 537,
      kind: 'function',
      owner: 'VoxelVolume',
      name: 'SetCollisionCylinder',
      documentation:
        'Use a cylinder proxy. Zero diameter and height derive both dimensions from occupied bounds.',
      invocation: 'instance',
      declaration:
        'VoxelVolume:SetCollisionCylinder(diameter, height, localOffset, localRotation) end',
      annotations: [
        '@param diameter? number',
        '@param height? number',
        '@param localOffset? Vector3',
        '@param localRotation? Quaternion',
        '@return nil',
      ],
    },
    {
      source: '.emmylua/VoxelVolume.d.lua',
      line: 542,
      kind: 'function',
      owner: 'VoxelVolume',
      name: 'SetCollisionCylinderAuto',
      documentation:
        'Derive cylinder dimensions from occupied bounds and orient its main axis to localAxis.',
      invocation: 'instance',
      declaration: 'VoxelVolume:SetCollisionCylinderAuto(localAxis) end',
      annotations: ['@param localAxis Vector3', '@return nil'],
    },
    {
      source: '.emmylua/VoxelVolume.d.lua',
      line: 546,
      kind: 'function',
      owner: 'VoxelVolume',
      name: 'GetCollisionShapeType',
      documentation: 'Return collision shape type.',
      invocation: 'instance',
      declaration: 'VoxelVolume:GetCollisionShapeType() end',
      annotations: ['@return VoxelCollisionShapeType'],
    },
    {
      source: '.emmylua/VoxelVolume.d.lua',
      line: 550,
      kind: 'function',
      owner: 'VoxelVolume',
      name: 'GetCollisionShapeSize',
      documentation: 'Return collision shape size.',
      invocation: 'instance',
      declaration: 'VoxelVolume:GetCollisionShapeSize() end',
      annotations: ['@return Vector3'],
    },
    {
      source: '.emmylua/VoxelVolume.d.lua',
      line: 554,
      kind: 'function',
      owner: 'VoxelVolume',
      name: 'GetCollisionShapeOffset',
      documentation: 'Return collision shape offset.',
      invocation: 'instance',
      declaration: 'VoxelVolume:GetCollisionShapeOffset() end',
      annotations: ['@return Vector3'],
    },
    {
      source: '.emmylua/VoxelVolume.d.lua',
      line: 558,
      kind: 'function',
      owner: 'VoxelVolume',
      name: 'GetCollisionShapeRotation',
      documentation: 'Return collision shape rotation.',
      invocation: 'instance',
      declaration: 'VoxelVolume:GetCollisionShapeRotation() end',
      annotations: ['@return Quaternion'],
    },
    {
      source: '.emmylua/VoxelVolume.d.lua',
      line: 563,
      kind: 'function',
      owner: 'VoxelVolume',
      name: 'GetAssembly',
      documentation:
        'Assembly membership is introduced by VoxelAssembly; standalone volumes\nreturn null.',
      invocation: 'instance',
      declaration: 'VoxelVolume:GetAssembly() end',
      annotations: ['@return VoxelAssembly'],
    },
    {
      source: '.emmylua/VoxelVolume.d.lua',
      line: 567,
      kind: 'function',
      owner: 'VoxelVolume',
      name: 'GetAssemblyRootVolume',
      documentation: 'Return assembly root volume.',
      invocation: 'instance',
      declaration: 'VoxelVolume:GetAssemblyRootVolume() end',
      annotations: ['@return VoxelVolume'],
    },
    {
      source: '.emmylua/VoxelVolume.d.lua',
      line: 571,
      kind: 'function',
      owner: 'VoxelVolume',
      name: 'IsAssemblyRoot',
      documentation: "Return true if this volume owns its assembly's shared body.",
      invocation: 'instance',
      declaration: 'VoxelVolume:IsAssemblyRoot() end',
      annotations: ['@return boolean'],
    },
    {
      source: '.emmylua/VoxelVolume.d.lua',
      line: 585,
      kind: 'function',
      owner: 'VoxelVolume',
      name: 'SetVoxelModel',
      documentation:
        'Bind a different source .vox and re-bake the grid from it in place (body, constraints\nand collision group survive). Null detaches; a model without a cache name is rejected,\nbecause it could not re-bake on load. This is the script-facing model swap — a setter\nthat only recorded the reference would silently diverge it from the grid, and the\ndivergence would surface as a content swap on the next load. While bound, scene loading\nre-bakes from the resource and skips voxel blob serialization; the first damage write\ndetaches automatically. Script that mutates the grid directly must call\nDetachFromVoxelModel or those edits are lost on save. Detaching first rebuilds released\nCPU voxel data (voxel.dda.release_cpu_grid); if that fails the volume stays bound and an\nerror is logged.',
      invocation: 'instance',
      declaration: 'VoxelVolume:SetVoxelModel(model) end',
      annotations: ['@param model VoxelModel', '@return nil'],
    },
    {
      source: '.emmylua/VoxelVolume.d.lua',
      line: 594,
      kind: 'function',
      owner: 'VoxelVolume',
      name: 'GetVoxelModel',
      documentation:
        'Resolve the source model through the resource cache (loading it if needed). Null when\ndetached or when the volume was never baked from a named resource. By default the volume\nstores only the name. With voxel.dda.release_cpu_grid enabled, a display-only volume\nholds the model while its CPU voxel data may be released, so it can be rebuilt, picked\nand uploaded from it; cache:ReleaseResources() cannot free the model meanwhile. The\nreference is dropped once GetGrid() or a physics/edit change pins the data resident.',
      invocation: 'instance',
      declaration: 'VoxelVolume:GetVoxelModel() end',
      annotations: ['@return VoxelModel'],
    },
    {
      source: '.emmylua/VoxelVolume.d.lua',
      line: 598,
      kind: 'function',
      owner: 'VoxelVolume',
      name: 'GetVoxelModelName',
      documentation: 'Return voxel model name.',
      invocation: 'instance',
      declaration: 'VoxelVolume:GetVoxelModelName() end',
      annotations: ['@return string'],
    },
    {
      source: '.emmylua/VoxelVolume.d.lua',
      line: 602,
      kind: 'function',
      owner: 'VoxelVolume',
      name: 'HasVoxelModel',
      documentation: 'Return true if a source voxel model is assigned.',
      invocation: 'instance',
      declaration: 'VoxelVolume:HasVoxelModel() end',
      annotations: ['@return boolean'],
    },
    {
      source: '.emmylua/VoxelVolume.d.lua',
      line: 608,
      kind: 'function',
      owner: 'VoxelVolume',
      name: 'DetachFromVoxelModel',
      documentation:
        'Sever the link to the source .vox so the current grid serializes as blobs, and stop\nfollowing its reloads. The world calls this on the first damage write; script that\nmutates the grid directly must call it itself, or those edits are lost on the next save.',
      invocation: 'instance',
      declaration: 'VoxelVolume:DetachFromVoxelModel() end',
      annotations: ['@return nil'],
    },
    {
      source: '.emmylua/VoxelVolume.d.lua',
      line: 613,
      kind: 'value',
      owner: '',
      name: 'VOXEL_CLIENT_PRESENTATION_ONLY',
      documentation: '',
      invocation: 'global',
      declaration: 'VOXEL_CLIENT_PRESENTATION_ONLY = nil',
      annotations: ['@type integer'],
    },
    {
      source: '.emmylua/VoxelVolume.d.lua',
      line: 615,
      kind: 'value',
      owner: '',
      name: 'VOXEL_CLIENT_SIMULATED',
      documentation: '',
      invocation: 'global',
      declaration: 'VOXEL_CLIENT_SIMULATED = nil',
      annotations: ['@type integer'],
    },
    {
      source: '.emmylua/VoxelVolume.d.lua',
      line: 617,
      kind: 'value',
      owner: '',
      name: 'VOXEL_CLIENT_COLLISION_PROXY',
      documentation: '',
      invocation: 'global',
      declaration: 'VOXEL_CLIENT_COLLISION_PROXY = nil',
      annotations: ['@type integer'],
    },
  ]
}
