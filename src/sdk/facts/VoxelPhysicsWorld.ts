import type { MakerApiEntry } from '../MakerApiFacts.ts'
// ---@meta
// --- Auto-generated from VoxelPhysics/VoxelPhysicsWorld
// --- VoxelShadowVolumeQuery enum values
// ---@alias VoxelShadowVolumeQuery integer
// ---@type VoxelShadowVolumeQuery
// --- Trace the complete voxel occupancy hierarchy for every shadow ray.
// ---@type VoxelShadowVolumeQuery
// --- Trace the sparse hierarchy used by the default lighting path.
// ---@type VoxelShadowVolumeQuery
// --- Use the cheapest banded ambient shadow approximation.
// ---@class VoxelRaycastResult
// ---@overload fun(): VoxelRaycastResult
// ---@field hit boolean
// ---@field position Vector3
// ---@field normal Vector3
// ---@field distance number
// ---@field volume VoxelVolume
// ---@field assembly VoxelAssembly
// ---@field voxel IntVector3
// ---@field material integer
// ---@field paletteDomain integer Domain in which the material index is interpreted.
// ---@field volumeId integer
// ---@return VoxelRaycastResult
// ---@class VoxelPaletteSlotStats
// ---@overload fun(): VoxelPaletteSlotStats
// ---@field capacity integer Slots in the palette atlas (256 with the Legacy layout).
// ---@field resident integer Slots currently holding a bank, referenced or cached.
// ---@field pinned integer Slots referenced by at least one attached volume.
// ---@field peakPinned integer Highest pinned count observed.
// ---@field overflows integer Requests that found no free slot and rendered with bank 0 instead.
// ---@field evictions integer Cached banks evicted to make room for another bank.
// ---@return VoxelPaletteSlotStats
// ---@class VoxelPhysicsWorld : Component
// ---@field ddaRenderingEnabled boolean
// ---@field bodyCount integer
// ---@field gravity Vector3
// ---@field volumeCount integer
// ---@field minFragmentVoxels integer
// ---@field maxFrozenFragments integer
// ---@field frozenFragmentCount integer
// ---@field spallChunkVoxels integer
// ---@field spallSpeed number
// ---@field maxSpallChunks integer
// ---@field damageNoise number
// ---@field stressBreakFactor number
// ---@field contactEventThreshold number
// ---@field minDamageableVoxels integer
// ---@field debrisMaxAge number
// ---@field defaultFriction number
// ---@field lastSpawnedFragmentCount integer
// ---@field waterEnabled boolean
// ---@field waterLevel number
// ---@field updateEnabled boolean
// ---@field collisionSteps integer
// --- Step the simulation. collisionSteps is the solver's substep count. Called
// --- automatically on the scene subsystem update; call directly only when self-pacing
// --- with SetUpdateEnabled(false).
// ---@param timeStep number
// ---@param collisionSteps? integer
// ---@return nil
// --- Number of bodies currently in the world. Present so callers can observe the
// --- world without reaching for the solver.
// ---@return integer
// --- Gravity shared by dynamic voxel bodies, vehicles, debris and characters. Individual
// --- bodies and characters multiply this vector by their gravity factor.
// ---@param gravity Vector3
// ---@return nil
// --- Return gravity acceleration in world space, in metres per second squared.
// ---@return Vector3
// --- Create volume.
// ---@param dimX integer
// ---@param dimY integer
// ---@param dimZ integer
// ---@param voxelSize number
// ---@param position Vector3
// ---@param rotation? Quaternion
// ---@param mode? integer
// ---@return VoxelVolume
// --- Create a Scene-owned assembly and immediately adopt rootVolume as its first member.
// ---@param rootVolume VoxelVolume
// ---@return VoxelAssembly
// --- Whether the component steps itself on the scene subsystem update (default true).
// --- Turn off to pace the simulation manually through Update — fixed-timestep loops,
// --- lockstep netcode, tests.
// ---@param enable boolean
// ---@return nil
// --- Disable derived voxel rendering while retaining CPU data, physics and queries.
// ---@param enable boolean
// ---@return nil
// ---@return boolean
// --- Return true if fixed-step simulation updates are enabled.
// ---@return boolean
// --- Freeze solver stepping while continuing rendering, residency and background jobs.
// ---@param paused boolean
// ---@return nil
// --- Return true if solver stepping is paused for editor or tool use.
// ---@return boolean
// --- Solver substep count used by the automatic step.
// ---@param steps integer
// ---@return nil
// --- Return collision steps.
// ---@return integer
// --- Create an empty volume as a child of this world's Node, and fill it through the
// --- component's grid.
// ---@param model VoxelModel
// ---@param voxelSize number
// ---@param position Vector3
// ---@param rotation? Quaternion
// ---@param mode? integer
// ---@return VoxelVolume
// --- Create a kinematic character backed by Jolt CharacterVirtual. height is the full standing
// --- height (capsule top to bottom); position and GetCharacterPosition refer to the FEET.
// ---@param height number
// ---@param radius number
// ---@param position Vector3
// ---@return integer
// --- Remove the character referenced by the handle.
// ---@param handle integer
// ---@return nil
// --- Drive one frame of movement. desiredVelocity is walk intent in the XZ plane (its Y is
// --- ignored on land); gravity integrates internally, and jumpSpeed > 0 while grounded
// --- launches a jump. Call once per rendered frame with that frame's timeStep — the character
// --- sweeps against whatever the world looks like right now, including this frame's damage.
// ---@param handle integer
// ---@param desiredVelocity Vector3
// ---@param jumpSpeed number
// ---@param timeStep number
// ---@return nil
// --- World position of the feet.
// ---@param handle integer
// ---@return Vector3
// --- Set character position.
// ---@param handle integer
// ---@param position Vector3
// ---@return nil
// --- Return character linear velocity.
// ---@param handle integer
// ---@return Vector3
// --- Set character linear velocity.
// ---@param handle integer
// ---@param velocity Vector3
// ---@return nil
// --- Return true if the character has walkable support.
// ---@param handle integer
// ---@return boolean
// --- Return character ground state.
// ---@param handle integer
// ---@return VoxelCharacterGroundState
// --- Return character ground normal.
// ---@param handle integer
// ---@return Vector3
// --- Return character ground velocity.
// ---@param handle integer
// ---@return Vector3
// --- True while MoveCharacter is in swim mode (water enabled and past chest depth). While
// --- swimming, desiredVelocity.y is the dive/ascend intent. Use this for animation, camera bob
// --- and UI hints.
// ---@param handle integer
// ---@return boolean
// --- Set character gravity factor.
// ---@param handle integer
// ---@param factor number
// ---@return nil
// --- Return character gravity factor.
// ---@param handle integer
// ---@return number
// --- Set character mass.
// ---@param handle integer
// ---@param mass number
// ---@return nil
// --- Return character mass.
// ---@param handle integer
// ---@return number
// --- Set character max strength.
// ---@param handle integer
// ---@param strength number
// ---@return nil
// --- Return character max strength.
// ---@param handle integer
// ---@return number
// --- Set character max slope angle.
// ---@param handle integer
// ---@param degrees number
// ---@return nil
// --- Return character max slope angle.
// ---@param handle integer
// ---@return number
// --- Set character step height.
// ---@param handle integer
// ---@param height number
// ---@return nil
// --- Return character step height.
// ---@param handle integer
// ---@return number
// --- Set character stick to floor distance.
// ---@param handle integer
// ---@param distance number
// ---@return nil
// --- Return character stick to floor distance.
// ---@param handle integer
// ---@return number
// --- Set character penetration recovery speed.
// ---@param handle integer
// ---@param speed number
// ---@return nil
// --- Return character penetration recovery speed.
// ---@param handle integer
// ---@return number
// --- Set character enhanced internal edge removal.
// ---@param handle integer
// ---@param enable boolean
// ---@return nil
// --- Return true if enhanced internal edge removal is enabled for the character.
// ---@param handle integer
// ---@return boolean
// --- Set character max num hits.
// ---@param handle integer
// ---@param maxHits integer
// ---@return nil
// --- Return character max num hits.
// ---@param handle integer
// ---@return integer
// --- Return true if the character's last update exceeded its contact limit.
// ---@param handle integer
// ---@return boolean
// --- Change capsule dimensions without moving its feet. Returns false when growing would
// --- overlap the world (standing up below a low ceiling).
// ---@param handle integer
// ---@param height number
// ---@param radius number
// ---@return boolean
// --- Begin a generic constraint-solver grab using a kinematic anchor and compliant leash. The
// --- same grab drags loose debris, swings hinged doors and slides drawers. Frozen debris is a
// --- legitimate target and is woken; authored static structure refuses and returns INVALID_GRAB.
// --- UpdateGrab returns false once released, the volume dies or the load falls breakDistance
// --- behind.
// ---@param volume VoxelVolume
// ---@param worldPoint Vector3
// ---@return integer
// --- Steer the anchor toward target (the hand), speed-clamped to maxSpeed. Returns false
// --- once the grab has ended — released, the volume died or moved to another assembly body,
// --- or the load fell more than breakDistance behind the hand (stuck behind a wall, door at
// --- its limit while the player keeps walking, too heavy to follow). Callers drop the handle
// --- on false.
// ---@param handle integer
// ---@param target Vector3
// ---@param timeStep number
// ---@param maxSpeed? number
// ---@param breakDistance? number
// ---@return boolean
// --- End the grab and retire its runtime handle.
// ---@param handle integer
// ---@return nil
// --- Return the volume referenced by a live grab handle, or null.
// ---@param handle integer
// ---@return VoxelVolume
// --- Publish a volume's collision to the simulation as immovable world geometry. Call once its
// --- voxels are filled in. This and FinalizeVolumeAsDynamic give a script-created volume, or one
// --- loaded non-collidable, its first body and pick its type; SetCollidable and re-enabling never
// --- do. Does nothing when the volume already has a body, and ignores the collidable flag.
// ---@param volume VoxelVolume
// ---@return nil
// --- Same, but as a movable body: a vehicle chassis, a wheel, a pushable crate. A part may be
// --- made non-collidable, finalized and jointed, and turned collidable once it is assembled.
// ---@param volume VoxelVolume
// ---@return nil
// --- Rebuild a dynamic volume's collision from its current voxels after editing its grid
// --- directly. Damage operations do this automatically.
// ---@param volume VoxelVolume
// ---@return nil
// --- Components smaller than this are deleted rather than released as fragments.
// ---@param voxels integer
// ---@return nil
// --- Return min fragment voxels.
// ---@return integer
// --- Cap on simultaneously existing frozen fragments. Exceeding it evicts the oldest.
// ---@param count integer
// ---@return nil
// --- Return max frozen fragments.
// ---@return integer
// --- Return frozen fragment count.
// ---@return integer
// --- Side length, in voxels, of the lattice that removed material is grouped into before being
// --- thrown clear as debris. Severing alone yields almost no rubble because a hole through the
// --- middle of a building disconnects nothing. Zero — the default — disables spall entirely and
// --- restores pure subtraction.
// ---@param voxelsPerSide integer
// ---@return nil
// --- Return spall chunk voxels.
// ---@return integer
// --- Speed, in m/s, that debris is thrown away from the point of impact.
// ---@param speed number
// ---@return nil
// --- Return spall speed.
// ---@return number
// --- Upper bound on debris chunks thrown by one damage event. Default 12. Raise together with a
// --- smaller chunk size or finer rubble is silently truncated.
// ---@param count integer
// ---@return nil
// --- Return max spall chunks.
// ---@return integer
// --- Raggedness of the damage boundary, 0 (off, default) to 1. Fine voxels approximate the
// --- damage shape so precisely that holes look machined; noise restores a smashed edge.
// ---@param amount number
// ---@return nil
// --- Stress-break heuristic: after damage, a nearly-severed structure snaps at its weakest
// --- horizontal layer instead of hanging off a sliver forever.
// ---@param factor number
// ---@return nil
// --- Return stress break factor.
// ---@return number
// --- Contact events (E_VOXELCONTACT): bodies hitting each other harder than this closing
// --- speed (m/s) raise an event — the hook for impact sounds and hit-by-debris damage.
// --- 0 (the default) disables collection entirely.
// ---@param minClosingSpeed number
// ---@return nil
// --- Return contact event threshold.
// ---@return number
// --- Return damage noise.
// ---@return number
// --- Rubble at or below this many voxels ignores further damage (Teardown-style inert pebbles).
// --- Zero (default) disables.
// ---@param voxels integer
// ---@return nil
// --- Return min damageable voxels.
// ---@return integer
// --- Seconds a frozen piece of rubble may exist before being quietly removed. Zero (default)
// --- disables. Only evictable rubble ages; structure never expires. Together with the cap this
// --- gives the debris field a lifetime as well as a size.
// ---@param seconds number
// ---@return nil
// --- Return debris max age.
// ---@return number
// --- Remove a volume's Node from the scene and destroy it. A standalone volume's solver body
// --- leaves at once; the rest of its world state goes at the next safe point. A volume that a
// --- script still holds stays alive, detached from this world, until the script lets go.
// --- Putting its Node back rejoins it with the joints on that Node. A joint on another Node
// --- that names it needs VoxelConstraint::SetOtherVolume again.
// ---@param volume VoxelVolume
// ---@return nil
// --- Push everything dynamic within radius away from a point, waking frozen rubble first
// --- so a blast scatters the debris field instead of only nudging what already moves.
// --- impulse is in N*s at the centre, falling off linearly to zero at the radius.
// ---@param worldCenter Vector3
// ---@param radius number
// ---@param impulse number
// ---@return nil
// --- Remove every voxel whose centre falls inside a world-space sphere, then re-check
// --- connectivity.
// ---@param volume VoxelVolume
// ---@param worldCenter Vector3
// ---@param radius number
// ---@param power? number
// ---@param scorchMaterial? integer
// ---@param onlyMaterial? integer
// ---@return integer
// --- Damage whatever is at a world position, without the caller having to know which volume that
// --- is. A non-zero scorchMaterial repaints the surviving shell just outside the carve with that
// --- palette slot for burn or saw marks. Only volumes in this world's scene count: one whose
// --- Node was removed is skipped at once, even while a script still holds it.
// ---@param worldCenter Vector3
// ---@param radius number
// ---@param power? number
// ---@param scorchMaterial? integer
// ---@param onlyMaterial? integer
// ---@return integer
// --- Segment-swept damage: everything within `radius` of the segment [worldA, worldB] is
// --- carved. The saw/slash/laser primitive — a thin long capsule cuts a wall in half.
// --- Broadcast like ApplyDamageAtWorldPoint: every volume the capsule's bounds reach.
// ---@param worldA Vector3
// ---@param worldB Vector3
// ---@param radius number
// ---@param power? number
// ---@param scorchMaterial? integer
// ---@param onlyMaterial? integer
// ---@return integer
// --- Oriented-box damage. A thin box is the plane-cut primitive.
// ---@param worldCenter Vector3
// ---@param halfExtent Vector3
// ---@param rotation Quaternion
// ---@param power? number
// ---@param scorchMaterial? integer
// ---@param onlyMaterial? integer
// ---@return integer
// --- Directional cone damage: apex at `apex`, opening `halfAngleDeg` around `direction`,
// --- reaching `range`. The breaching-charge/shotgun-blast primitive — carves forward, not
// --- isotropically.
// ---@param apex Vector3
// ---@param direction Vector3
// ---@param halfAngleDeg number
// ---@param range number
// ---@param power? number
// ---@param scorchMaterial? integer
// ---@param onlyMaterial? integer
// ---@return integer
// --- Palette index of the solid voxel at a world position, or -1 if the point is empty or
// --- outside every volume. The non-destructive read tools want before deciding what to do:
// --- footstep sounds, hit sparks vs splinters, "this is rock, bring explosives" prompts.
// ---@param worldPos Vector3
// ---@return integer
// --- The build counterpart of ApplyDamageAtWorldPoint: fill EMPTY voxels within the sphere
// --- with `material`, in every existing volume the sphere reaches. Existing solids are left
// --- untouched (their material included). Dynamic volumes get their proxy and mass rebuilt.
// --- Returns the number of voxels added. Does NOT create new volumes where none exist.
// --- Skips volumes outside this world's scene, like ApplyDamageAtWorldPoint.
// ---@param worldCenter Vector3
// ---@param radius number
// ---@param material integer
// ---@return integer
// --- Volumes this world is simulating, in creation order. A removed volume can keep its slot
// --- until the end of the world's next Update, so the count may drop a frame late. Until then
// --- GetVolume may return nil for it, or the removed volume itself while a script holds it.
// ---@return integer
// --- Return volume.
// ---@param index integer
// ---@return VoxelVolume
// --- Indexed view of the same list. Scripts cannot hand over a caller-owned array, so they
// --- walk it instead.
// ---@return integer
// --- Return last spawned fragment.
// ---@param index integer
// ---@return VoxelVolume
// --- Rebuild the broad phase. Worth one call after the initial batch of static bodies.
// ---@return nil
// --- Enable distance-based mesh streaming. The render mesh is a discardable cache of the grid:
// --- when enabled (default), distant volumes drop their GPU mesh and rebuild in the background
// --- when the camera returns; when disabled, everything stays meshed permanently. Damage
// --- remeshing stays asynchronous either way. This per-world scene attribute is serialized and replicated.
// ---@param enable boolean
// ---@return nil
// --- Return true if distance-based mesh streaming is enabled.
// ---@return boolean
// --- Distance (meters, from the streaming reference position to the volume's world
// --- bounds) beyond which a volume's mesh is dropped. Rebuild kicks in at a hysteresis
// --- margin inside this, so a camera hovering on the boundary does not thrash.
// --- Serialized and replicated; defaults to 400. The setter clamps to at least 1.
// ---@param distance number
// ---@return nil
// --- Return mesh streaming distance.
// ---@return number
// --- Where "the camera" is for streaming decisions. Auto-follows viewport 0's camera
// --- every frame when one exists; setting this pins it explicitly — for split-screen
// --- policy, server-side authority, or headless tests, where no Renderer camera exists.
// ---@param position Vector3
// ---@return nil
// --- Back to auto-following viewport 0.
// ---@return nil
// --- Add or update a scene-scoped secondary DDA residency source. It forms a
// --- union with the primary pin/camera source. Zero and ~0ull are reserved;
// --- Lua callers should use positive IDs no greater than 2^53 so identity is exact.
// ---@param sourceId integer
// ---@param position Vector3
// ---@return boolean
// --- Remove one secondary source without changing the primary source. Lua callers
// --- should use positive IDs no greater than 2^53 so identity is exact.
// ---@param sourceId integer
// ---@return boolean
// --- Remove every secondary source. The primary pin/camera is unchanged.
// ---@return nil
// --- Background mesh jobs submitted but not yet landed. "Volume not dirty" alone does
// --- not mean its surface is current — dirty clears at submission; this is the other
// --- half of convergence. Tests and load-progress UI poll it.
// ---@return integer
// --- Stable key=value Dense DDA atlas/upload/job telemetry. The query never creates
// --- atlas or table resources and is intended for deterministic baseline fixtures.
// ---@return string
// --- Read current voxel content synchronization diagnostics without changing state.
// ---@return string
// --- Distance (meters) of the first LOD ring boundary: volumes closer than this mesh
// --- at full resolution, then each ring doubles (LOD1 to 2x, LOD2 to 4x, capped at
// --- VOXEL_MAX_MESH_LOD). 0 disables LOD entirely (everything meshes at level 0 — the
// --- PR2 behaviour and the triage lever when a LOD artefact is suspected). Ring
// --- changes rebuild through the async pipeline build-before-teardown, so crossing a
// --- boundary never blanks a building. Serialized and replicated; defaults to 100.
// --- The setter clamps negative distances to zero.
// ---@param distance number
// ---@return nil
// --- Return mesh lod distance.
// ---@return number
// --- Screen-size cull: a volume whose world bounds project smaller than this many
// --- pixels (vertically, against viewport 0's camera) is streamed out entirely — at
// --- that size it is sub-pixel noise, and distant scenes are mostly such volumes.
// --- Needs a real camera for the pixel conversion; with none (headless, pinned
// --- reference without a Renderer) the cull is inert. 0 disables. Default 4.
// ---@param pixels number
// ---@return nil
// --- Return mesh screen cull size.
// ---@return number
// --- Define a palette entry: the flat colour its voxels render with, and the hardness a damage
// --- call must match or exceed to remove them. Entry 0 defaults to white with hardness 0.
// --- debrisStyle: 0 = removed material spalls into lumps as usual; 1 = shatters to dust
// --- (glass) — the hole appears but no debris spawns from it.
// --- index is GLOBAL (bank * 256 + slot); writing past the current bank count allocates
// --- banks up to it (below GetPaletteBankLimit()). Indices 0-255 remain the original scene-wide
// --- bank 0, so pre-bank scripts keep working; a volume's bank is chosen at bake.
// ---@param index integer
// ---@param color Color
// ---@param hardness number
// ---@param debrisStyle? integer
// ---@param domain? integer
// ---@return nil
// --- Banks allocated so far (>= 1; bank 0 always exists).
// ---@param domain? integer
// ---@return integer
// --- Highest bank count this world may allocate per palette domain: 256 with the Legacy
// --- palette layout, 16384 with the Virtualized layout (engine.json voxel.palette.layout).
// ---@return integer
// --- GPU palette slot occupancy for a domain; use it to tune engine.json
// --- voxel.palette.slot_capacity (overflows > 0 means some banks rendered as bank 0).
// ---@param domain? integer
// ---@return VoxelPaletteSlotStats
// --- Return palette debris style.
// ---@param index integer
// ---@param domain? integer
// ---@return integer
// --- Return a color from the selected domain.
// ---@param index integer
// ---@param domain? integer
// ---@return Color
// --- Return palette hardness.
// ---@param index integer
// ---@param domain? integer
// ---@return number
// --- PBR surface parameters of an entry: how its voxels respond to light, on top of the flat
// --- colour above. Defaults (roughness 0.85, metallic 0, specular 0.5, no emission) match
// --- what the voxel technique hard-coded before the palette carried materials, so untouched
// --- entries render exactly as they always did. emissive is a colour whose ALPHA is the
// --- intensity, 0..16: final emission = rgb * a. The ceiling exists because the texture
// --- mirror is plain RGBA8 — intensity quantises to 1/16 steps, plenty for bloom while
// --- keeping the palette a dumb small texture. Imported .vox MATL chunks land here; this
// --- override wins over the import, same contract as SetPaletteEntry vs the MATL hardness
// --- table.
// ---@param index integer
// ---@param roughness number
// ---@param metallic number
// ---@param specular number
// ---@param emissive? Color
// ---@param domain? integer
// ---@return nil
// --- Return palette roughness.
// ---@param index integer
// ---@param domain? integer
// ---@return number
// --- Return palette metallic.
// ---@param index integer
// ---@param domain? integer
// ---@return number
// --- Return palette specular.
// ---@param index integer
// ---@param domain? integer
// ---@return number
// --- Return palette emissive.
// ---@param index integer
// ---@param domain? integer
// ---@return Color
// --- Colour freshly exposed cross-sections of this entry render with (the interior-bit path;
// --- see VoxelGrid's interior mask). Unset entries derive albedo * 0.6 — material seen in
// --- section reads darker than its painted skin, the Teardown default. Setting it makes the
// --- cut a material of its own: pale timber inside dark bark, mortar grey inside brick.
// ---@param index integer
// ---@param color Color
// ---@param domain? integer
// ---@return nil
// --- Return palette cut color.
// ---@param index integer
// ---@param domain? integer
// ---@return Color
// --- The palette atlas the voxel shaders sample, one per domain. Each resident bank occupies a
// --- 256 x 4 slot: row 0 albedo, row 1 roughness/metallic/specular, row 2 emissive
// --- (a = intensity/16), row 3 cut-face colour. The layout follows engine.json
// --- voxel.palette.layout (Legacy 256 x 1024 with slot == bank; Virtualized 2048-wide slot pool).
// --- Allocated once at full size, so a binding stays valid for the world's lifetime. Null in
// --- headless contexts (no Graphics).
// --- Plain RGBA8 (no sRGB view): albedo / emissive.rgb / cut rows are sRGB bytes and need
// --- a manual linear decode after sample; the PBR row is linear scalar data and must not
// --- be decoded.
// --- This is the UGC hook: a custom SurfaceShader material binds it via
// --- material:SetSurfaceTexture("<sampler name>", world:GetPaletteTexture()) and addresses it
// --- with voxel_palette_uv from #include "res://Shaders/BLGL/Voxel/VoxelPalette.shaderinc";
// --- the engine writes the volume's slot into the material. Never hardcode texture units.
// ---@param domain? integer
// ---@return Texture2D
// --- This world's default voxel material for a bank: Materials/VoxelPalette.xml cloned
// --- with the palette texture bound and the bank's row offset set as the
// --- "VoxelPaletteBank" shader parameter. One clone per (world, bank), shared by every
// --- volume in that bank so batching stays intact. A clone because both the texture and
// --- the bank offset are per-world state that must not leak into the shared cache
// --- resource. Volumes get their bank's material by default at CreateVolume, at bake and
// --- on load; an explicit SetMaterial (fragments inheriting a parent's skin) overrides it.
// --- Allocates the bank if missing (a handed-out material must only ever sample uploaded
// --- atlas rows); null at or past GetPaletteBankLimit() or without the template resource.
// ---@param bank? integer
// ---@param domain? integer
// ---@return Material
// --- World-palette volumes use DDA when this is on and the deferred pipeline is selected
// --- (Settings::IsDeferredRendering()); DDA render paths draw them via deferredvox or voxelhit.
// --- Enabled by default on all platforms. Lua: world:SetDdaRenderingEnabled(false) to opt out.
// ---@param enable boolean
// ---@return nil
// --- Return true if DDA rendering is enabled for eligible volumes.
// ---@return boolean
// --- Fixed world-space shadow volume for Teardown-style voxel shadow rendering.
// --- Disabled by default; enabled by calling InitializeShadowVolume(). texelSize should usually
// --- be 2 * voxelSize so one texel represents 2x2x2 subvoxels.
// ---@param boundsMin Vector3
// ---@param boundsMax Vector3
// ---@param texelSize number
// ---@return boolean
// --- One-shot bounds from current volumes, padded by sunExtend on every axis.
// --- Does not track future spawn; re-call after the level is fully placed.
// ---@param texelSize number
// ---@param sunExtend? number
// ---@return boolean
// --- Destroy the optional voxel shadow volume.
// ---@return nil
// --- Return true if the optional voxel shadow volume is initialized.
// ---@return boolean
// --- Switch Teardown query: Accurate / Sparse (default) / SuperSparse. Takes effect next frame.
// ---@param query VoxelShadowVolumeQuery
// ---@return nil
// --- Return shadow volume query.
// ---@return VoxelShadowVolumeQuery
// --- 0 = no random tangent jitter. 1 = full Teardown jitterPosition (default).
// --- Systematic light/normal bias is always on. Takes effect next frame.
// ---@param scale number
// ---@return nil
// --- Return shadow volume jitter.
// ---@return number
// ---@param ray Ray
// ---@param maxDistance number
// ---@param collisionMask? integer
// ---@return VoxelRaycastResult[]
// ---@param ray Ray
// ---@param maxDistance number
// ---@param collisionMask? integer
// ---@return VoxelRaycastResult
// ---@param ray Ray
// ---@param maxDistance number
// ---@param layerMask? integer
// ---@param ignoreVolume? VoxelVolume
// ---@return VoxelRaycastResult[]
// ---@param ray Ray
// ---@param maxDistance number
// ---@param layerMask? integer
// ---@param ignoreVolume? VoxelVolume
// ---@return VoxelRaycastResult
// ---@param sphere Sphere
// ---@param direction Vector3
// ---@param maxDistance number
// ---@param collisionMask? integer
// ---@return VoxelRaycastResult
// --- Coulomb friction given to every body created from now on. Existing bodies are unchanged, so
// --- set this before building the level.
// ---@param friction number
// ---@return nil
// --- Return default friction.
// ---@return number
// --- Enable the global water plane. Dynamic volumes below it receive buoyancy derived from
// --- density (1000 / density) or the volume's explicit buoyancy override. See
// --- VoxelVolume.buoyancy.
// ---@param enable boolean
// ---@return nil
// --- Return true if the global water plane is enabled.
// ---@return boolean
// --- Set the world-space height of the water plane.
// ---@param level number
// ---@return nil
// --- Return the world-space height of the water plane.
// ---@return number
// --- Drag factors for submerged bodies (Jolt linear/angular drag, defaults 0.4 / 0.6).
// ---@param linearDrag number
// ---@param angularDrag number
// ---@return nil
// -- Global variables
// ---@type integer
// ---@type integer
export class SourceFacts {
  private constructor() {}
  public static readonly entries: readonly MakerApiEntry[] = [
    {
      source: '.emmylua/VoxelPhysicsWorld.d.lua',
      line: 6,
      kind: 'alias',
      owner: '',
      name: 'VoxelShadowVolumeQuery',
      documentation: 'VoxelShadowVolumeQuery enum values',
      invocation: 'global',
      declaration: 'VoxelShadowVolumeQuery integer',
      annotations: [],
    },
    {
      source: '.emmylua/VoxelPhysicsWorld.d.lua',
      line: 10,
      kind: 'value',
      owner: '',
      name: 'VOXEL_SHADOW_QUERY_ACCURATE',
      documentation: 'Trace the complete voxel occupancy hierarchy for every shadow ray.',
      invocation: 'global',
      declaration: 'VOXEL_SHADOW_QUERY_ACCURATE = 0',
      annotations: ['@type VoxelShadowVolumeQuery'],
    },
    {
      source: '.emmylua/VoxelPhysicsWorld.d.lua',
      line: 13,
      kind: 'value',
      owner: '',
      name: 'VOXEL_SHADOW_QUERY_SPARSE',
      documentation: 'Trace the sparse hierarchy used by the default lighting path.',
      invocation: 'global',
      declaration: 'VOXEL_SHADOW_QUERY_SPARSE = 1',
      annotations: ['@type VoxelShadowVolumeQuery'],
    },
    {
      source: '.emmylua/VoxelPhysicsWorld.d.lua',
      line: 16,
      kind: 'value',
      owner: '',
      name: 'VOXEL_SHADOW_QUERY_SUPER_SPARSE',
      documentation: 'Use the cheapest banded ambient shadow approximation.',
      invocation: 'global',
      declaration: 'VOXEL_SHADOW_QUERY_SUPER_SPARSE = 2',
      annotations: ['@type VoxelShadowVolumeQuery'],
    },
    {
      source: '.emmylua/VoxelPhysicsWorld.d.lua',
      line: 18,
      kind: 'class',
      owner: '',
      name: 'VoxelRaycastResult',
      documentation: '',
      invocation: 'global',
      declaration: 'VoxelRaycastResult',
      annotations: [],
    },
    {
      source: '.emmylua/VoxelPhysicsWorld.d.lua',
      line: 20,
      kind: 'field',
      owner: 'VoxelRaycastResult',
      name: 'hit',
      documentation: '',
      invocation: 'instance',
      declaration: 'hit boolean',
      annotations: [],
    },
    {
      source: '.emmylua/VoxelPhysicsWorld.d.lua',
      line: 21,
      kind: 'field',
      owner: 'VoxelRaycastResult',
      name: 'position',
      documentation: '',
      invocation: 'instance',
      declaration: 'position Vector3',
      annotations: [],
    },
    {
      source: '.emmylua/VoxelPhysicsWorld.d.lua',
      line: 22,
      kind: 'field',
      owner: 'VoxelRaycastResult',
      name: 'normal',
      documentation: '',
      invocation: 'instance',
      declaration: 'normal Vector3',
      annotations: [],
    },
    {
      source: '.emmylua/VoxelPhysicsWorld.d.lua',
      line: 23,
      kind: 'field',
      owner: 'VoxelRaycastResult',
      name: 'distance',
      documentation: '',
      invocation: 'instance',
      declaration: 'distance number',
      annotations: [],
    },
    {
      source: '.emmylua/VoxelPhysicsWorld.d.lua',
      line: 24,
      kind: 'field',
      owner: 'VoxelRaycastResult',
      name: 'volume',
      documentation: '',
      invocation: 'instance',
      declaration: 'volume VoxelVolume',
      annotations: [],
    },
    {
      source: '.emmylua/VoxelPhysicsWorld.d.lua',
      line: 25,
      kind: 'field',
      owner: 'VoxelRaycastResult',
      name: 'assembly',
      documentation: '',
      invocation: 'instance',
      declaration: 'assembly VoxelAssembly',
      annotations: [],
    },
    {
      source: '.emmylua/VoxelPhysicsWorld.d.lua',
      line: 26,
      kind: 'field',
      owner: 'VoxelRaycastResult',
      name: 'voxel',
      documentation: '',
      invocation: 'instance',
      declaration: 'voxel IntVector3',
      annotations: [],
    },
    {
      source: '.emmylua/VoxelPhysicsWorld.d.lua',
      line: 27,
      kind: 'field',
      owner: 'VoxelRaycastResult',
      name: 'material',
      documentation: '',
      invocation: 'instance',
      declaration: 'material integer',
      annotations: [],
    },
    {
      source: '.emmylua/VoxelPhysicsWorld.d.lua',
      line: 28,
      kind: 'field',
      owner: 'VoxelRaycastResult',
      name: 'paletteDomain',
      documentation: '',
      invocation: 'instance',
      declaration: 'paletteDomain integer Domain in which the material index is interpreted.',
      annotations: [],
    },
    {
      source: '.emmylua/VoxelPhysicsWorld.d.lua',
      line: 29,
      kind: 'field',
      owner: 'VoxelRaycastResult',
      name: 'volumeId',
      documentation: '',
      invocation: 'instance',
      declaration: 'volumeId integer',
      annotations: [],
    },
    {
      source: '.emmylua/VoxelPhysicsWorld.d.lua',
      line: 30,
      kind: 'value',
      owner: '',
      name: 'VoxelRaycastResult',
      documentation: '',
      invocation: 'global',
      declaration: 'VoxelRaycastResult = {}',
      annotations: ['@overload fun(): VoxelRaycastResult'],
    },
    {
      source: '.emmylua/VoxelPhysicsWorld.d.lua',
      line: 33,
      kind: 'function',
      owner: 'VoxelRaycastResult',
      name: 'new',
      documentation: '',
      invocation: 'static',
      declaration: 'VoxelRaycastResult.new() end',
      annotations: ['@return VoxelRaycastResult'],
    },
    {
      source: '.emmylua/VoxelPhysicsWorld.d.lua',
      line: 36,
      kind: 'class',
      owner: '',
      name: 'VoxelPaletteSlotStats',
      documentation: '',
      invocation: 'global',
      declaration: 'VoxelPaletteSlotStats',
      annotations: [],
    },
    {
      source: '.emmylua/VoxelPhysicsWorld.d.lua',
      line: 38,
      kind: 'field',
      owner: 'VoxelPaletteSlotStats',
      name: 'capacity',
      documentation: '',
      invocation: 'instance',
      declaration: 'capacity integer Slots in the palette atlas (256 with the Legacy layout).',
      annotations: [],
    },
    {
      source: '.emmylua/VoxelPhysicsWorld.d.lua',
      line: 39,
      kind: 'field',
      owner: 'VoxelPaletteSlotStats',
      name: 'resident',
      documentation: '',
      invocation: 'instance',
      declaration: 'resident integer Slots currently holding a bank, referenced or cached.',
      annotations: [],
    },
    {
      source: '.emmylua/VoxelPhysicsWorld.d.lua',
      line: 40,
      kind: 'field',
      owner: 'VoxelPaletteSlotStats',
      name: 'pinned',
      documentation: '',
      invocation: 'instance',
      declaration: 'pinned integer Slots referenced by at least one attached volume.',
      annotations: [],
    },
    {
      source: '.emmylua/VoxelPhysicsWorld.d.lua',
      line: 41,
      kind: 'field',
      owner: 'VoxelPaletteSlotStats',
      name: 'peakPinned',
      documentation: '',
      invocation: 'instance',
      declaration: 'peakPinned integer Highest pinned count observed.',
      annotations: [],
    },
    {
      source: '.emmylua/VoxelPhysicsWorld.d.lua',
      line: 42,
      kind: 'field',
      owner: 'VoxelPaletteSlotStats',
      name: 'overflows',
      documentation: '',
      invocation: 'instance',
      declaration:
        'overflows integer Requests that found no free slot and rendered with bank 0 instead.',
      annotations: [],
    },
    {
      source: '.emmylua/VoxelPhysicsWorld.d.lua',
      line: 43,
      kind: 'field',
      owner: 'VoxelPaletteSlotStats',
      name: 'evictions',
      documentation: '',
      invocation: 'instance',
      declaration: 'evictions integer Cached banks evicted to make room for another bank.',
      annotations: [],
    },
    {
      source: '.emmylua/VoxelPhysicsWorld.d.lua',
      line: 44,
      kind: 'value',
      owner: '',
      name: 'VoxelPaletteSlotStats',
      documentation: '',
      invocation: 'global',
      declaration: 'VoxelPaletteSlotStats = {}',
      annotations: ['@overload fun(): VoxelPaletteSlotStats'],
    },
    {
      source: '.emmylua/VoxelPhysicsWorld.d.lua',
      line: 47,
      kind: 'function',
      owner: 'VoxelPaletteSlotStats',
      name: 'new',
      documentation: '',
      invocation: 'static',
      declaration: 'VoxelPaletteSlotStats.new() end',
      annotations: ['@return VoxelPaletteSlotStats'],
    },
    {
      source: '.emmylua/VoxelPhysicsWorld.d.lua',
      line: 50,
      kind: 'class',
      owner: '',
      name: 'VoxelPhysicsWorld',
      documentation: '',
      invocation: 'global',
      declaration: 'VoxelPhysicsWorld : Component',
      annotations: [],
    },
    {
      source: '.emmylua/VoxelPhysicsWorld.d.lua',
      line: 51,
      kind: 'field',
      owner: 'VoxelPhysicsWorld',
      name: 'ddaRenderingEnabled',
      documentation: '',
      invocation: 'instance',
      declaration: 'ddaRenderingEnabled boolean',
      annotations: [],
    },
    {
      source: '.emmylua/VoxelPhysicsWorld.d.lua',
      line: 52,
      kind: 'field',
      owner: 'VoxelPhysicsWorld',
      name: 'bodyCount',
      documentation: '',
      invocation: 'instance',
      declaration: 'bodyCount integer',
      annotations: [],
    },
    {
      source: '.emmylua/VoxelPhysicsWorld.d.lua',
      line: 53,
      kind: 'field',
      owner: 'VoxelPhysicsWorld',
      name: 'gravity',
      documentation: '',
      invocation: 'instance',
      declaration: 'gravity Vector3',
      annotations: [],
    },
    {
      source: '.emmylua/VoxelPhysicsWorld.d.lua',
      line: 54,
      kind: 'field',
      owner: 'VoxelPhysicsWorld',
      name: 'volumeCount',
      documentation: '',
      invocation: 'instance',
      declaration: 'volumeCount integer',
      annotations: [],
    },
    {
      source: '.emmylua/VoxelPhysicsWorld.d.lua',
      line: 55,
      kind: 'field',
      owner: 'VoxelPhysicsWorld',
      name: 'minFragmentVoxels',
      documentation: '',
      invocation: 'instance',
      declaration: 'minFragmentVoxels integer',
      annotations: [],
    },
    {
      source: '.emmylua/VoxelPhysicsWorld.d.lua',
      line: 56,
      kind: 'field',
      owner: 'VoxelPhysicsWorld',
      name: 'maxFrozenFragments',
      documentation: '',
      invocation: 'instance',
      declaration: 'maxFrozenFragments integer',
      annotations: [],
    },
    {
      source: '.emmylua/VoxelPhysicsWorld.d.lua',
      line: 57,
      kind: 'field',
      owner: 'VoxelPhysicsWorld',
      name: 'frozenFragmentCount',
      documentation: '',
      invocation: 'instance',
      declaration: 'frozenFragmentCount integer',
      annotations: [],
    },
    {
      source: '.emmylua/VoxelPhysicsWorld.d.lua',
      line: 58,
      kind: 'field',
      owner: 'VoxelPhysicsWorld',
      name: 'spallChunkVoxels',
      documentation: '',
      invocation: 'instance',
      declaration: 'spallChunkVoxels integer',
      annotations: [],
    },
    {
      source: '.emmylua/VoxelPhysicsWorld.d.lua',
      line: 59,
      kind: 'field',
      owner: 'VoxelPhysicsWorld',
      name: 'spallSpeed',
      documentation: '',
      invocation: 'instance',
      declaration: 'spallSpeed number',
      annotations: [],
    },
    {
      source: '.emmylua/VoxelPhysicsWorld.d.lua',
      line: 60,
      kind: 'field',
      owner: 'VoxelPhysicsWorld',
      name: 'maxSpallChunks',
      documentation: '',
      invocation: 'instance',
      declaration: 'maxSpallChunks integer',
      annotations: [],
    },
    {
      source: '.emmylua/VoxelPhysicsWorld.d.lua',
      line: 61,
      kind: 'field',
      owner: 'VoxelPhysicsWorld',
      name: 'damageNoise',
      documentation: '',
      invocation: 'instance',
      declaration: 'damageNoise number',
      annotations: [],
    },
    {
      source: '.emmylua/VoxelPhysicsWorld.d.lua',
      line: 62,
      kind: 'field',
      owner: 'VoxelPhysicsWorld',
      name: 'stressBreakFactor',
      documentation: '',
      invocation: 'instance',
      declaration: 'stressBreakFactor number',
      annotations: [],
    },
    {
      source: '.emmylua/VoxelPhysicsWorld.d.lua',
      line: 63,
      kind: 'field',
      owner: 'VoxelPhysicsWorld',
      name: 'contactEventThreshold',
      documentation: '',
      invocation: 'instance',
      declaration: 'contactEventThreshold number',
      annotations: [],
    },
    {
      source: '.emmylua/VoxelPhysicsWorld.d.lua',
      line: 64,
      kind: 'field',
      owner: 'VoxelPhysicsWorld',
      name: 'minDamageableVoxels',
      documentation: '',
      invocation: 'instance',
      declaration: 'minDamageableVoxels integer',
      annotations: [],
    },
    {
      source: '.emmylua/VoxelPhysicsWorld.d.lua',
      line: 65,
      kind: 'field',
      owner: 'VoxelPhysicsWorld',
      name: 'debrisMaxAge',
      documentation: '',
      invocation: 'instance',
      declaration: 'debrisMaxAge number',
      annotations: [],
    },
    {
      source: '.emmylua/VoxelPhysicsWorld.d.lua',
      line: 66,
      kind: 'field',
      owner: 'VoxelPhysicsWorld',
      name: 'defaultFriction',
      documentation: '',
      invocation: 'instance',
      declaration: 'defaultFriction number',
      annotations: [],
    },
    {
      source: '.emmylua/VoxelPhysicsWorld.d.lua',
      line: 67,
      kind: 'field',
      owner: 'VoxelPhysicsWorld',
      name: 'lastSpawnedFragmentCount',
      documentation: '',
      invocation: 'instance',
      declaration: 'lastSpawnedFragmentCount integer',
      annotations: [],
    },
    {
      source: '.emmylua/VoxelPhysicsWorld.d.lua',
      line: 68,
      kind: 'field',
      owner: 'VoxelPhysicsWorld',
      name: 'waterEnabled',
      documentation: '',
      invocation: 'instance',
      declaration: 'waterEnabled boolean',
      annotations: [],
    },
    {
      source: '.emmylua/VoxelPhysicsWorld.d.lua',
      line: 69,
      kind: 'field',
      owner: 'VoxelPhysicsWorld',
      name: 'waterLevel',
      documentation: '',
      invocation: 'instance',
      declaration: 'waterLevel number',
      annotations: [],
    },
    {
      source: '.emmylua/VoxelPhysicsWorld.d.lua',
      line: 70,
      kind: 'field',
      owner: 'VoxelPhysicsWorld',
      name: 'updateEnabled',
      documentation: '',
      invocation: 'instance',
      declaration: 'updateEnabled boolean',
      annotations: [],
    },
    {
      source: '.emmylua/VoxelPhysicsWorld.d.lua',
      line: 71,
      kind: 'field',
      owner: 'VoxelPhysicsWorld',
      name: 'collisionSteps',
      documentation: '',
      invocation: 'instance',
      declaration: 'collisionSteps integer',
      annotations: [],
    },
    {
      source: '.emmylua/VoxelPhysicsWorld.d.lua',
      line: 72,
      kind: 'value',
      owner: '',
      name: 'VoxelPhysicsWorld',
      documentation: '',
      invocation: 'global',
      declaration: 'VoxelPhysicsWorld = {}',
      annotations: [],
    },
    {
      source: '.emmylua/VoxelPhysicsWorld.d.lua',
      line: 80,
      kind: 'function',
      owner: 'VoxelPhysicsWorld',
      name: 'Update',
      documentation:
        "Step the simulation. collisionSteps is the solver's substep count. Called\nautomatically on the scene subsystem update; call directly only when self-pacing\nwith SetUpdateEnabled(false).",
      invocation: 'instance',
      declaration: 'VoxelPhysicsWorld:Update(timeStep, collisionSteps) end',
      annotations: ['@param timeStep number', '@param collisionSteps? integer', '@return nil'],
    },
    {
      source: '.emmylua/VoxelPhysicsWorld.d.lua',
      line: 85,
      kind: 'function',
      owner: 'VoxelPhysicsWorld',
      name: 'GetBodyCount',
      documentation:
        'Number of bodies currently in the world. Present so callers can observe the\nworld without reaching for the solver.',
      invocation: 'instance',
      declaration: 'VoxelPhysicsWorld:GetBodyCount() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/VoxelPhysicsWorld.d.lua',
      line: 91,
      kind: 'function',
      owner: 'VoxelPhysicsWorld',
      name: 'SetGravity',
      documentation:
        'Gravity shared by dynamic voxel bodies, vehicles, debris and characters. Individual\nbodies and characters multiply this vector by their gravity factor.',
      invocation: 'instance',
      declaration: 'VoxelPhysicsWorld:SetGravity(gravity) end',
      annotations: ['@param gravity Vector3', '@return nil'],
    },
    {
      source: '.emmylua/VoxelPhysicsWorld.d.lua',
      line: 95,
      kind: 'function',
      owner: 'VoxelPhysicsWorld',
      name: 'GetGravity',
      documentation: 'Return gravity acceleration in world space, in metres per second squared.',
      invocation: 'instance',
      declaration: 'VoxelPhysicsWorld:GetGravity() end',
      annotations: ['@return Vector3'],
    },
    {
      source: '.emmylua/VoxelPhysicsWorld.d.lua',
      line: 106,
      kind: 'function',
      owner: 'VoxelPhysicsWorld',
      name: 'CreateVolume',
      documentation: 'Create volume.',
      invocation: 'instance',
      declaration:
        'VoxelPhysicsWorld:CreateVolume(dimX, dimY, dimZ, voxelSize, position, rotation, mode) end',
      annotations: [
        '@param dimX integer',
        '@param dimY integer',
        '@param dimZ integer',
        '@param voxelSize number',
        '@param position Vector3',
        '@param rotation? Quaternion',
        '@param mode? integer',
        '@return VoxelVolume',
      ],
    },
    {
      source: '.emmylua/VoxelPhysicsWorld.d.lua',
      line: 111,
      kind: 'function',
      owner: 'VoxelPhysicsWorld',
      name: 'CreateAssembly',
      documentation:
        'Create a Scene-owned assembly and immediately adopt rootVolume as its first member.',
      invocation: 'instance',
      declaration: 'VoxelPhysicsWorld:CreateAssembly(rootVolume) end',
      annotations: ['@param rootVolume VoxelVolume', '@return VoxelAssembly'],
    },
    {
      source: '.emmylua/VoxelPhysicsWorld.d.lua',
      line: 118,
      kind: 'function',
      owner: 'VoxelPhysicsWorld',
      name: 'SetUpdateEnabled',
      documentation:
        'Whether the component steps itself on the scene subsystem update (default true).\nTurn off to pace the simulation manually through Update — fixed-timestep loops,\nlockstep netcode, tests.',
      invocation: 'instance',
      declaration: 'VoxelPhysicsWorld:SetUpdateEnabled(enable) end',
      annotations: ['@param enable boolean', '@return nil'],
    },
    {
      source: '.emmylua/VoxelPhysicsWorld.d.lua',
      line: 123,
      kind: 'function',
      owner: 'VoxelPhysicsWorld',
      name: 'SetDerivedRenderingEnabled',
      documentation:
        'Disable derived voxel rendering while retaining CPU data, physics and queries.',
      invocation: 'instance',
      declaration: 'VoxelPhysicsWorld:SetDerivedRenderingEnabled(enable) end',
      annotations: ['@param enable boolean', '@return nil'],
    },
    {
      source: '.emmylua/VoxelPhysicsWorld.d.lua',
      line: 126,
      kind: 'function',
      owner: 'VoxelPhysicsWorld',
      name: 'IsDerivedRenderingEnabled',
      documentation: '',
      invocation: 'instance',
      declaration: 'VoxelPhysicsWorld:IsDerivedRenderingEnabled() end',
      annotations: ['@return boolean'],
    },
    {
      source: '.emmylua/VoxelPhysicsWorld.d.lua',
      line: 130,
      kind: 'function',
      owner: 'VoxelPhysicsWorld',
      name: 'IsUpdateEnabled',
      documentation: 'Return true if fixed-step simulation updates are enabled.',
      invocation: 'instance',
      declaration: 'VoxelPhysicsWorld:IsUpdateEnabled() end',
      annotations: ['@return boolean'],
    },
    {
      source: '.emmylua/VoxelPhysicsWorld.d.lua',
      line: 135,
      kind: 'function',
      owner: 'VoxelPhysicsWorld',
      name: 'SetSimulationPaused',
      documentation:
        'Freeze solver stepping while continuing rendering, residency and background jobs.',
      invocation: 'instance',
      declaration: 'VoxelPhysicsWorld:SetSimulationPaused(paused) end',
      annotations: ['@param paused boolean', '@return nil'],
    },
    {
      source: '.emmylua/VoxelPhysicsWorld.d.lua',
      line: 139,
      kind: 'function',
      owner: 'VoxelPhysicsWorld',
      name: 'IsSimulationPaused',
      documentation: 'Return true if solver stepping is paused for editor or tool use.',
      invocation: 'instance',
      declaration: 'VoxelPhysicsWorld:IsSimulationPaused() end',
      annotations: ['@return boolean'],
    },
    {
      source: '.emmylua/VoxelPhysicsWorld.d.lua',
      line: 144,
      kind: 'function',
      owner: 'VoxelPhysicsWorld',
      name: 'SetCollisionSteps',
      documentation: 'Solver substep count used by the automatic step.',
      invocation: 'instance',
      declaration: 'VoxelPhysicsWorld:SetCollisionSteps(steps) end',
      annotations: ['@param steps integer', '@return nil'],
    },
    {
      source: '.emmylua/VoxelPhysicsWorld.d.lua',
      line: 148,
      kind: 'function',
      owner: 'VoxelPhysicsWorld',
      name: 'GetCollisionSteps',
      documentation: 'Return collision steps.',
      invocation: 'instance',
      declaration: 'VoxelPhysicsWorld:GetCollisionSteps() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/VoxelPhysicsWorld.d.lua',
      line: 158,
      kind: 'function',
      owner: 'VoxelPhysicsWorld',
      name: 'CreateVolumeFromModel',
      documentation:
        "Create an empty volume as a child of this world's Node, and fill it through the\ncomponent's grid.",
      invocation: 'instance',
      declaration:
        'VoxelPhysicsWorld:CreateVolumeFromModel(model, voxelSize, position, rotation, mode) end',
      annotations: [
        '@param model VoxelModel',
        '@param voxelSize number',
        '@param position Vector3',
        '@param rotation? Quaternion',
        '@param mode? integer',
        '@return VoxelVolume',
      ],
    },
    {
      source: '.emmylua/VoxelPhysicsWorld.d.lua',
      line: 166,
      kind: 'function',
      owner: 'VoxelPhysicsWorld',
      name: 'CreateCharacter',
      documentation:
        'Create a kinematic character backed by Jolt CharacterVirtual. height is the full standing\nheight (capsule top to bottom); position and GetCharacterPosition refer to the FEET.',
      invocation: 'instance',
      declaration: 'VoxelPhysicsWorld:CreateCharacter(height, radius, position) end',
      annotations: [
        '@param height number',
        '@param radius number',
        '@param position Vector3',
        '@return integer',
      ],
    },
    {
      source: '.emmylua/VoxelPhysicsWorld.d.lua',
      line: 171,
      kind: 'function',
      owner: 'VoxelPhysicsWorld',
      name: 'RemoveCharacter',
      documentation: 'Remove the character referenced by the handle.',
      invocation: 'instance',
      declaration: 'VoxelPhysicsWorld:RemoveCharacter(handle) end',
      annotations: ['@param handle integer', '@return nil'],
    },
    {
      source: '.emmylua/VoxelPhysicsWorld.d.lua',
      line: 182,
      kind: 'function',
      owner: 'VoxelPhysicsWorld',
      name: 'MoveCharacter',
      documentation:
        "Drive one frame of movement. desiredVelocity is walk intent in the XZ plane (its Y is\nignored on land); gravity integrates internally, and jumpSpeed > 0 while grounded\nlaunches a jump. Call once per rendered frame with that frame's timeStep — the character\nsweeps against whatever the world looks like right now, including this frame's damage.",
      invocation: 'instance',
      declaration:
        'VoxelPhysicsWorld:MoveCharacter(handle, desiredVelocity, jumpSpeed, timeStep) end',
      annotations: [
        '@param handle integer',
        '@param desiredVelocity Vector3',
        '@param jumpSpeed number',
        '@param timeStep number',
        '@return nil',
      ],
    },
    {
      source: '.emmylua/VoxelPhysicsWorld.d.lua',
      line: 187,
      kind: 'function',
      owner: 'VoxelPhysicsWorld',
      name: 'GetCharacterPosition',
      documentation: 'World position of the feet.',
      invocation: 'instance',
      declaration: 'VoxelPhysicsWorld:GetCharacterPosition(handle) end',
      annotations: ['@param handle integer', '@return Vector3'],
    },
    {
      source: '.emmylua/VoxelPhysicsWorld.d.lua',
      line: 193,
      kind: 'function',
      owner: 'VoxelPhysicsWorld',
      name: 'SetCharacterPosition',
      documentation: 'Set character position.',
      invocation: 'instance',
      declaration: 'VoxelPhysicsWorld:SetCharacterPosition(handle, position) end',
      annotations: ['@param handle integer', '@param position Vector3', '@return nil'],
    },
    {
      source: '.emmylua/VoxelPhysicsWorld.d.lua',
      line: 198,
      kind: 'function',
      owner: 'VoxelPhysicsWorld',
      name: 'GetCharacterLinearVelocity',
      documentation: 'Return character linear velocity.',
      invocation: 'instance',
      declaration: 'VoxelPhysicsWorld:GetCharacterLinearVelocity(handle) end',
      annotations: ['@param handle integer', '@return Vector3'],
    },
    {
      source: '.emmylua/VoxelPhysicsWorld.d.lua',
      line: 204,
      kind: 'function',
      owner: 'VoxelPhysicsWorld',
      name: 'SetCharacterLinearVelocity',
      documentation: 'Set character linear velocity.',
      invocation: 'instance',
      declaration: 'VoxelPhysicsWorld:SetCharacterLinearVelocity(handle, velocity) end',
      annotations: ['@param handle integer', '@param velocity Vector3', '@return nil'],
    },
    {
      source: '.emmylua/VoxelPhysicsWorld.d.lua',
      line: 209,
      kind: 'function',
      owner: 'VoxelPhysicsWorld',
      name: 'IsCharacterOnGround',
      documentation: 'Return true if the character has walkable support.',
      invocation: 'instance',
      declaration: 'VoxelPhysicsWorld:IsCharacterOnGround(handle) end',
      annotations: ['@param handle integer', '@return boolean'],
    },
    {
      source: '.emmylua/VoxelPhysicsWorld.d.lua',
      line: 214,
      kind: 'function',
      owner: 'VoxelPhysicsWorld',
      name: 'GetCharacterGroundState',
      documentation: 'Return character ground state.',
      invocation: 'instance',
      declaration: 'VoxelPhysicsWorld:GetCharacterGroundState(handle) end',
      annotations: ['@param handle integer', '@return VoxelCharacterGroundState'],
    },
    {
      source: '.emmylua/VoxelPhysicsWorld.d.lua',
      line: 219,
      kind: 'function',
      owner: 'VoxelPhysicsWorld',
      name: 'GetCharacterGroundNormal',
      documentation: 'Return character ground normal.',
      invocation: 'instance',
      declaration: 'VoxelPhysicsWorld:GetCharacterGroundNormal(handle) end',
      annotations: ['@param handle integer', '@return Vector3'],
    },
    {
      source: '.emmylua/VoxelPhysicsWorld.d.lua',
      line: 224,
      kind: 'function',
      owner: 'VoxelPhysicsWorld',
      name: 'GetCharacterGroundVelocity',
      documentation: 'Return character ground velocity.',
      invocation: 'instance',
      declaration: 'VoxelPhysicsWorld:GetCharacterGroundVelocity(handle) end',
      annotations: ['@param handle integer', '@return Vector3'],
    },
    {
      source: '.emmylua/VoxelPhysicsWorld.d.lua',
      line: 231,
      kind: 'function',
      owner: 'VoxelPhysicsWorld',
      name: 'IsCharacterSwimming',
      documentation:
        'True while MoveCharacter is in swim mode (water enabled and past chest depth). While\nswimming, desiredVelocity.y is the dive/ascend intent. Use this for animation, camera bob\nand UI hints.',
      invocation: 'instance',
      declaration: 'VoxelPhysicsWorld:IsCharacterSwimming(handle) end',
      annotations: ['@param handle integer', '@return boolean'],
    },
    {
      source: '.emmylua/VoxelPhysicsWorld.d.lua',
      line: 237,
      kind: 'function',
      owner: 'VoxelPhysicsWorld',
      name: 'SetCharacterGravityFactor',
      documentation: 'Set character gravity factor.',
      invocation: 'instance',
      declaration: 'VoxelPhysicsWorld:SetCharacterGravityFactor(handle, factor) end',
      annotations: ['@param handle integer', '@param factor number', '@return nil'],
    },
    {
      source: '.emmylua/VoxelPhysicsWorld.d.lua',
      line: 242,
      kind: 'function',
      owner: 'VoxelPhysicsWorld',
      name: 'GetCharacterGravityFactor',
      documentation: 'Return character gravity factor.',
      invocation: 'instance',
      declaration: 'VoxelPhysicsWorld:GetCharacterGravityFactor(handle) end',
      annotations: ['@param handle integer', '@return number'],
    },
    {
      source: '.emmylua/VoxelPhysicsWorld.d.lua',
      line: 248,
      kind: 'function',
      owner: 'VoxelPhysicsWorld',
      name: 'SetCharacterMass',
      documentation: 'Set character mass.',
      invocation: 'instance',
      declaration: 'VoxelPhysicsWorld:SetCharacterMass(handle, mass) end',
      annotations: ['@param handle integer', '@param mass number', '@return nil'],
    },
    {
      source: '.emmylua/VoxelPhysicsWorld.d.lua',
      line: 253,
      kind: 'function',
      owner: 'VoxelPhysicsWorld',
      name: 'GetCharacterMass',
      documentation: 'Return character mass.',
      invocation: 'instance',
      declaration: 'VoxelPhysicsWorld:GetCharacterMass(handle) end',
      annotations: ['@param handle integer', '@return number'],
    },
    {
      source: '.emmylua/VoxelPhysicsWorld.d.lua',
      line: 259,
      kind: 'function',
      owner: 'VoxelPhysicsWorld',
      name: 'SetCharacterMaxStrength',
      documentation: 'Set character max strength.',
      invocation: 'instance',
      declaration: 'VoxelPhysicsWorld:SetCharacterMaxStrength(handle, strength) end',
      annotations: ['@param handle integer', '@param strength number', '@return nil'],
    },
    {
      source: '.emmylua/VoxelPhysicsWorld.d.lua',
      line: 264,
      kind: 'function',
      owner: 'VoxelPhysicsWorld',
      name: 'GetCharacterMaxStrength',
      documentation: 'Return character max strength.',
      invocation: 'instance',
      declaration: 'VoxelPhysicsWorld:GetCharacterMaxStrength(handle) end',
      annotations: ['@param handle integer', '@return number'],
    },
    {
      source: '.emmylua/VoxelPhysicsWorld.d.lua',
      line: 270,
      kind: 'function',
      owner: 'VoxelPhysicsWorld',
      name: 'SetCharacterMaxSlopeAngle',
      documentation: 'Set character max slope angle.',
      invocation: 'instance',
      declaration: 'VoxelPhysicsWorld:SetCharacterMaxSlopeAngle(handle, degrees) end',
      annotations: ['@param handle integer', '@param degrees number', '@return nil'],
    },
    {
      source: '.emmylua/VoxelPhysicsWorld.d.lua',
      line: 275,
      kind: 'function',
      owner: 'VoxelPhysicsWorld',
      name: 'GetCharacterMaxSlopeAngle',
      documentation: 'Return character max slope angle.',
      invocation: 'instance',
      declaration: 'VoxelPhysicsWorld:GetCharacterMaxSlopeAngle(handle) end',
      annotations: ['@param handle integer', '@return number'],
    },
    {
      source: '.emmylua/VoxelPhysicsWorld.d.lua',
      line: 281,
      kind: 'function',
      owner: 'VoxelPhysicsWorld',
      name: 'SetCharacterStepHeight',
      documentation: 'Set character step height.',
      invocation: 'instance',
      declaration: 'VoxelPhysicsWorld:SetCharacterStepHeight(handle, height) end',
      annotations: ['@param handle integer', '@param height number', '@return nil'],
    },
    {
      source: '.emmylua/VoxelPhysicsWorld.d.lua',
      line: 286,
      kind: 'function',
      owner: 'VoxelPhysicsWorld',
      name: 'GetCharacterStepHeight',
      documentation: 'Return character step height.',
      invocation: 'instance',
      declaration: 'VoxelPhysicsWorld:GetCharacterStepHeight(handle) end',
      annotations: ['@param handle integer', '@return number'],
    },
    {
      source: '.emmylua/VoxelPhysicsWorld.d.lua',
      line: 292,
      kind: 'function',
      owner: 'VoxelPhysicsWorld',
      name: 'SetCharacterStickToFloorDistance',
      documentation: 'Set character stick to floor distance.',
      invocation: 'instance',
      declaration: 'VoxelPhysicsWorld:SetCharacterStickToFloorDistance(handle, distance) end',
      annotations: ['@param handle integer', '@param distance number', '@return nil'],
    },
    {
      source: '.emmylua/VoxelPhysicsWorld.d.lua',
      line: 297,
      kind: 'function',
      owner: 'VoxelPhysicsWorld',
      name: 'GetCharacterStickToFloorDistance',
      documentation: 'Return character stick to floor distance.',
      invocation: 'instance',
      declaration: 'VoxelPhysicsWorld:GetCharacterStickToFloorDistance(handle) end',
      annotations: ['@param handle integer', '@return number'],
    },
    {
      source: '.emmylua/VoxelPhysicsWorld.d.lua',
      line: 303,
      kind: 'function',
      owner: 'VoxelPhysicsWorld',
      name: 'SetCharacterPenetrationRecoverySpeed',
      documentation: 'Set character penetration recovery speed.',
      invocation: 'instance',
      declaration: 'VoxelPhysicsWorld:SetCharacterPenetrationRecoverySpeed(handle, speed) end',
      annotations: ['@param handle integer', '@param speed number', '@return nil'],
    },
    {
      source: '.emmylua/VoxelPhysicsWorld.d.lua',
      line: 308,
      kind: 'function',
      owner: 'VoxelPhysicsWorld',
      name: 'GetCharacterPenetrationRecoverySpeed',
      documentation: 'Return character penetration recovery speed.',
      invocation: 'instance',
      declaration: 'VoxelPhysicsWorld:GetCharacterPenetrationRecoverySpeed(handle) end',
      annotations: ['@param handle integer', '@return number'],
    },
    {
      source: '.emmylua/VoxelPhysicsWorld.d.lua',
      line: 314,
      kind: 'function',
      owner: 'VoxelPhysicsWorld',
      name: 'SetCharacterEnhancedInternalEdgeRemoval',
      documentation: 'Set character enhanced internal edge removal.',
      invocation: 'instance',
      declaration: 'VoxelPhysicsWorld:SetCharacterEnhancedInternalEdgeRemoval(handle, enable) end',
      annotations: ['@param handle integer', '@param enable boolean', '@return nil'],
    },
    {
      source: '.emmylua/VoxelPhysicsWorld.d.lua',
      line: 319,
      kind: 'function',
      owner: 'VoxelPhysicsWorld',
      name: 'GetCharacterEnhancedInternalEdgeRemoval',
      documentation: 'Return true if enhanced internal edge removal is enabled for the character.',
      invocation: 'instance',
      declaration: 'VoxelPhysicsWorld:GetCharacterEnhancedInternalEdgeRemoval(handle) end',
      annotations: ['@param handle integer', '@return boolean'],
    },
    {
      source: '.emmylua/VoxelPhysicsWorld.d.lua',
      line: 325,
      kind: 'function',
      owner: 'VoxelPhysicsWorld',
      name: 'SetCharacterMaxNumHits',
      documentation: 'Set character max num hits.',
      invocation: 'instance',
      declaration: 'VoxelPhysicsWorld:SetCharacterMaxNumHits(handle, maxHits) end',
      annotations: ['@param handle integer', '@param maxHits integer', '@return nil'],
    },
    {
      source: '.emmylua/VoxelPhysicsWorld.d.lua',
      line: 330,
      kind: 'function',
      owner: 'VoxelPhysicsWorld',
      name: 'GetCharacterMaxNumHits',
      documentation: 'Return character max num hits.',
      invocation: 'instance',
      declaration: 'VoxelPhysicsWorld:GetCharacterMaxNumHits(handle) end',
      annotations: ['@param handle integer', '@return integer'],
    },
    {
      source: '.emmylua/VoxelPhysicsWorld.d.lua',
      line: 335,
      kind: 'function',
      owner: 'VoxelPhysicsWorld',
      name: 'GetCharacterMaxHitsExceeded',
      documentation: "Return true if the character's last update exceeded its contact limit.",
      invocation: 'instance',
      declaration: 'VoxelPhysicsWorld:GetCharacterMaxHitsExceeded(handle) end',
      annotations: ['@param handle integer', '@return boolean'],
    },
    {
      source: '.emmylua/VoxelPhysicsWorld.d.lua',
      line: 343,
      kind: 'function',
      owner: 'VoxelPhysicsWorld',
      name: 'SetCharacterShape',
      documentation:
        'Change capsule dimensions without moving its feet. Returns false when growing would\noverlap the world (standing up below a low ceiling).',
      invocation: 'instance',
      declaration: 'VoxelPhysicsWorld:SetCharacterShape(handle, height, radius) end',
      annotations: [
        '@param handle integer',
        '@param height number',
        '@param radius number',
        '@return boolean',
      ],
    },
    {
      source: '.emmylua/VoxelPhysicsWorld.d.lua',
      line: 353,
      kind: 'function',
      owner: 'VoxelPhysicsWorld',
      name: 'BeginGrab',
      documentation:
        'Begin a generic constraint-solver grab using a kinematic anchor and compliant leash. The\nsame grab drags loose debris, swings hinged doors and slides drawers. Frozen debris is a\nlegitimate target and is woken; authored static structure refuses and returns INVALID_GRAB.\nUpdateGrab returns false once released, the volume dies or the load falls breakDistance\nbehind.',
      invocation: 'instance',
      declaration: 'VoxelPhysicsWorld:BeginGrab(volume, worldPoint) end',
      annotations: ['@param volume VoxelVolume', '@param worldPoint Vector3', '@return integer'],
    },
    {
      source: '.emmylua/VoxelPhysicsWorld.d.lua',
      line: 366,
      kind: 'function',
      owner: 'VoxelPhysicsWorld',
      name: 'UpdateGrab',
      documentation:
        'Steer the anchor toward target (the hand), speed-clamped to maxSpeed. Returns false\nonce the grab has ended — released, the volume died or moved to another assembly body,\nor the load fell more than breakDistance behind the hand (stuck behind a wall, door at\nits limit while the player keeps walking, too heavy to follow). Callers drop the handle\non false.',
      invocation: 'instance',
      declaration:
        'VoxelPhysicsWorld:UpdateGrab(handle, target, timeStep, maxSpeed, breakDistance) end',
      annotations: [
        '@param handle integer',
        '@param target Vector3',
        '@param timeStep number',
        '@param maxSpeed? number',
        '@param breakDistance? number',
        '@return boolean',
      ],
    },
    {
      source: '.emmylua/VoxelPhysicsWorld.d.lua',
      line: 371,
      kind: 'function',
      owner: 'VoxelPhysicsWorld',
      name: 'EndGrab',
      documentation: 'End the grab and retire its runtime handle.',
      invocation: 'instance',
      declaration: 'VoxelPhysicsWorld:EndGrab(handle) end',
      annotations: ['@param handle integer', '@return nil'],
    },
    {
      source: '.emmylua/VoxelPhysicsWorld.d.lua',
      line: 376,
      kind: 'function',
      owner: 'VoxelPhysicsWorld',
      name: 'GetGrabbedVolume',
      documentation: 'Return the volume referenced by a live grab handle, or null.',
      invocation: 'instance',
      declaration: 'VoxelPhysicsWorld:GetGrabbedVolume(handle) end',
      annotations: ['@param handle integer', '@return VoxelVolume'],
    },
    {
      source: '.emmylua/VoxelPhysicsWorld.d.lua',
      line: 384,
      kind: 'function',
      owner: 'VoxelPhysicsWorld',
      name: 'FinalizeVolume',
      documentation:
        "Publish a volume's collision to the simulation as immovable world geometry. Call once its\nvoxels are filled in. This and FinalizeVolumeAsDynamic give a script-created volume, or one\nloaded non-collidable, its first body and pick its type; SetCollidable and re-enabling never\ndo. Does nothing when the volume already has a body, and ignores the collidable flag.",
      invocation: 'instance',
      declaration: 'VoxelPhysicsWorld:FinalizeVolume(volume) end',
      annotations: ['@param volume VoxelVolume', '@return nil'],
    },
    {
      source: '.emmylua/VoxelPhysicsWorld.d.lua',
      line: 390,
      kind: 'function',
      owner: 'VoxelPhysicsWorld',
      name: 'FinalizeVolumeAsDynamic',
      documentation:
        'Same, but as a movable body: a vehicle chassis, a wheel, a pushable crate. A part may be\nmade non-collidable, finalized and jointed, and turned collidable once it is assembled.',
      invocation: 'instance',
      declaration: 'VoxelPhysicsWorld:FinalizeVolumeAsDynamic(volume) end',
      annotations: ['@param volume VoxelVolume', '@return nil'],
    },
    {
      source: '.emmylua/VoxelPhysicsWorld.d.lua',
      line: 396,
      kind: 'function',
      owner: 'VoxelPhysicsWorld',
      name: 'RebuildDynamicProxy',
      documentation:
        "Rebuild a dynamic volume's collision from its current voxels after editing its grid\ndirectly. Damage operations do this automatically.",
      invocation: 'instance',
      declaration: 'VoxelPhysicsWorld:RebuildDynamicProxy(volume) end',
      annotations: ['@param volume VoxelVolume', '@return nil'],
    },
    {
      source: '.emmylua/VoxelPhysicsWorld.d.lua',
      line: 401,
      kind: 'function',
      owner: 'VoxelPhysicsWorld',
      name: 'SetMinFragmentVoxels',
      documentation: 'Components smaller than this are deleted rather than released as fragments.',
      invocation: 'instance',
      declaration: 'VoxelPhysicsWorld:SetMinFragmentVoxels(voxels) end',
      annotations: ['@param voxels integer', '@return nil'],
    },
    {
      source: '.emmylua/VoxelPhysicsWorld.d.lua',
      line: 405,
      kind: 'function',
      owner: 'VoxelPhysicsWorld',
      name: 'GetMinFragmentVoxels',
      documentation: 'Return min fragment voxels.',
      invocation: 'instance',
      declaration: 'VoxelPhysicsWorld:GetMinFragmentVoxels() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/VoxelPhysicsWorld.d.lua',
      line: 410,
      kind: 'function',
      owner: 'VoxelPhysicsWorld',
      name: 'SetMaxFrozenFragments',
      documentation:
        'Cap on simultaneously existing frozen fragments. Exceeding it evicts the oldest.',
      invocation: 'instance',
      declaration: 'VoxelPhysicsWorld:SetMaxFrozenFragments(count) end',
      annotations: ['@param count integer', '@return nil'],
    },
    {
      source: '.emmylua/VoxelPhysicsWorld.d.lua',
      line: 414,
      kind: 'function',
      owner: 'VoxelPhysicsWorld',
      name: 'GetMaxFrozenFragments',
      documentation: 'Return max frozen fragments.',
      invocation: 'instance',
      declaration: 'VoxelPhysicsWorld:GetMaxFrozenFragments() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/VoxelPhysicsWorld.d.lua',
      line: 418,
      kind: 'function',
      owner: 'VoxelPhysicsWorld',
      name: 'GetFrozenFragmentCount',
      documentation: 'Return frozen fragment count.',
      invocation: 'instance',
      declaration: 'VoxelPhysicsWorld:GetFrozenFragmentCount() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/VoxelPhysicsWorld.d.lua',
      line: 426,
      kind: 'function',
      owner: 'VoxelPhysicsWorld',
      name: 'SetSpallChunkVoxels',
      documentation:
        'Side length, in voxels, of the lattice that removed material is grouped into before being\nthrown clear as debris. Severing alone yields almost no rubble because a hole through the\nmiddle of a building disconnects nothing. Zero — the default — disables spall entirely and\nrestores pure subtraction.',
      invocation: 'instance',
      declaration: 'VoxelPhysicsWorld:SetSpallChunkVoxels(voxelsPerSide) end',
      annotations: ['@param voxelsPerSide integer', '@return nil'],
    },
    {
      source: '.emmylua/VoxelPhysicsWorld.d.lua',
      line: 430,
      kind: 'function',
      owner: 'VoxelPhysicsWorld',
      name: 'GetSpallChunkVoxels',
      documentation: 'Return spall chunk voxels.',
      invocation: 'instance',
      declaration: 'VoxelPhysicsWorld:GetSpallChunkVoxels() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/VoxelPhysicsWorld.d.lua',
      line: 435,
      kind: 'function',
      owner: 'VoxelPhysicsWorld',
      name: 'SetSpallSpeed',
      documentation: 'Speed, in m/s, that debris is thrown away from the point of impact.',
      invocation: 'instance',
      declaration: 'VoxelPhysicsWorld:SetSpallSpeed(speed) end',
      annotations: ['@param speed number', '@return nil'],
    },
    {
      source: '.emmylua/VoxelPhysicsWorld.d.lua',
      line: 439,
      kind: 'function',
      owner: 'VoxelPhysicsWorld',
      name: 'GetSpallSpeed',
      documentation: 'Return spall speed.',
      invocation: 'instance',
      declaration: 'VoxelPhysicsWorld:GetSpallSpeed() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/VoxelPhysicsWorld.d.lua',
      line: 445,
      kind: 'function',
      owner: 'VoxelPhysicsWorld',
      name: 'SetMaxSpallChunks',
      documentation:
        'Upper bound on debris chunks thrown by one damage event. Default 12. Raise together with a\nsmaller chunk size or finer rubble is silently truncated.',
      invocation: 'instance',
      declaration: 'VoxelPhysicsWorld:SetMaxSpallChunks(count) end',
      annotations: ['@param count integer', '@return nil'],
    },
    {
      source: '.emmylua/VoxelPhysicsWorld.d.lua',
      line: 449,
      kind: 'function',
      owner: 'VoxelPhysicsWorld',
      name: 'GetMaxSpallChunks',
      documentation: 'Return max spall chunks.',
      invocation: 'instance',
      declaration: 'VoxelPhysicsWorld:GetMaxSpallChunks() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/VoxelPhysicsWorld.d.lua',
      line: 455,
      kind: 'function',
      owner: 'VoxelPhysicsWorld',
      name: 'SetDamageNoise',
      documentation:
        'Raggedness of the damage boundary, 0 (off, default) to 1. Fine voxels approximate the\ndamage shape so precisely that holes look machined; noise restores a smashed edge.',
      invocation: 'instance',
      declaration: 'VoxelPhysicsWorld:SetDamageNoise(amount) end',
      annotations: ['@param amount number', '@return nil'],
    },
    {
      source: '.emmylua/VoxelPhysicsWorld.d.lua',
      line: 461,
      kind: 'function',
      owner: 'VoxelPhysicsWorld',
      name: 'SetStressBreakFactor',
      documentation:
        'Stress-break heuristic: after damage, a nearly-severed structure snaps at its weakest\nhorizontal layer instead of hanging off a sliver forever.',
      invocation: 'instance',
      declaration: 'VoxelPhysicsWorld:SetStressBreakFactor(factor) end',
      annotations: ['@param factor number', '@return nil'],
    },
    {
      source: '.emmylua/VoxelPhysicsWorld.d.lua',
      line: 465,
      kind: 'function',
      owner: 'VoxelPhysicsWorld',
      name: 'GetStressBreakFactor',
      documentation: 'Return stress break factor.',
      invocation: 'instance',
      declaration: 'VoxelPhysicsWorld:GetStressBreakFactor() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/VoxelPhysicsWorld.d.lua',
      line: 472,
      kind: 'function',
      owner: 'VoxelPhysicsWorld',
      name: 'SetContactEventThreshold',
      documentation:
        'Contact events (E_VOXELCONTACT): bodies hitting each other harder than this closing\nspeed (m/s) raise an event — the hook for impact sounds and hit-by-debris damage.\n0 (the default) disables collection entirely.',
      invocation: 'instance',
      declaration: 'VoxelPhysicsWorld:SetContactEventThreshold(minClosingSpeed) end',
      annotations: ['@param minClosingSpeed number', '@return nil'],
    },
    {
      source: '.emmylua/VoxelPhysicsWorld.d.lua',
      line: 476,
      kind: 'function',
      owner: 'VoxelPhysicsWorld',
      name: 'GetContactEventThreshold',
      documentation: 'Return contact event threshold.',
      invocation: 'instance',
      declaration: 'VoxelPhysicsWorld:GetContactEventThreshold() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/VoxelPhysicsWorld.d.lua',
      line: 480,
      kind: 'function',
      owner: 'VoxelPhysicsWorld',
      name: 'GetDamageNoise',
      documentation: 'Return damage noise.',
      invocation: 'instance',
      declaration: 'VoxelPhysicsWorld:GetDamageNoise() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/VoxelPhysicsWorld.d.lua',
      line: 486,
      kind: 'function',
      owner: 'VoxelPhysicsWorld',
      name: 'SetMinDamageableVoxels',
      documentation:
        'Rubble at or below this many voxels ignores further damage (Teardown-style inert pebbles).\nZero (default) disables.',
      invocation: 'instance',
      declaration: 'VoxelPhysicsWorld:SetMinDamageableVoxels(voxels) end',
      annotations: ['@param voxels integer', '@return nil'],
    },
    {
      source: '.emmylua/VoxelPhysicsWorld.d.lua',
      line: 490,
      kind: 'function',
      owner: 'VoxelPhysicsWorld',
      name: 'GetMinDamageableVoxels',
      documentation: 'Return min damageable voxels.',
      invocation: 'instance',
      declaration: 'VoxelPhysicsWorld:GetMinDamageableVoxels() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/VoxelPhysicsWorld.d.lua',
      line: 497,
      kind: 'function',
      owner: 'VoxelPhysicsWorld',
      name: 'SetDebrisMaxAge',
      documentation:
        'Seconds a frozen piece of rubble may exist before being quietly removed. Zero (default)\ndisables. Only evictable rubble ages; structure never expires. Together with the cap this\ngives the debris field a lifetime as well as a size.',
      invocation: 'instance',
      declaration: 'VoxelPhysicsWorld:SetDebrisMaxAge(seconds) end',
      annotations: ['@param seconds number', '@return nil'],
    },
    {
      source: '.emmylua/VoxelPhysicsWorld.d.lua',
      line: 501,
      kind: 'function',
      owner: 'VoxelPhysicsWorld',
      name: 'GetDebrisMaxAge',
      documentation: 'Return debris max age.',
      invocation: 'instance',
      declaration: 'VoxelPhysicsWorld:GetDebrisMaxAge() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/VoxelPhysicsWorld.d.lua',
      line: 510,
      kind: 'function',
      owner: 'VoxelPhysicsWorld',
      name: 'RemoveVolume',
      documentation:
        "Remove a volume's Node from the scene and destroy it. A standalone volume's solver body\nleaves at once; the rest of its world state goes at the next safe point. A volume that a\nscript still holds stays alive, detached from this world, until the script lets go.\nPutting its Node back rejoins it with the joints on that Node. A joint on another Node\nthat names it needs VoxelConstraint::SetOtherVolume again.",
      invocation: 'instance',
      declaration: 'VoxelPhysicsWorld:RemoveVolume(volume) end',
      annotations: ['@param volume VoxelVolume', '@return nil'],
    },
    {
      source: '.emmylua/VoxelPhysicsWorld.d.lua',
      line: 519,
      kind: 'function',
      owner: 'VoxelPhysicsWorld',
      name: 'ApplyRadialImpulse',
      documentation:
        'Push everything dynamic within radius away from a point, waking frozen rubble first\nso a blast scatters the debris field instead of only nudging what already moves.\nimpulse is in N*s at the centre, falling off linearly to zero at the radius.',
      invocation: 'instance',
      declaration: 'VoxelPhysicsWorld:ApplyRadialImpulse(worldCenter, radius, impulse) end',
      annotations: [
        '@param worldCenter Vector3',
        '@param radius number',
        '@param impulse number',
        '@return nil',
      ],
    },
    {
      source: '.emmylua/VoxelPhysicsWorld.d.lua',
      line: 530,
      kind: 'function',
      owner: 'VoxelPhysicsWorld',
      name: 'ApplyDamage',
      documentation:
        'Remove every voxel whose centre falls inside a world-space sphere, then re-check\nconnectivity.',
      invocation: 'instance',
      declaration:
        'VoxelPhysicsWorld:ApplyDamage(volume, worldCenter, radius, power, scorchMaterial, onlyMaterial) end',
      annotations: [
        '@param volume VoxelVolume',
        '@param worldCenter Vector3',
        '@param radius number',
        '@param power? number',
        '@param scorchMaterial? integer',
        '@param onlyMaterial? integer',
        '@return integer',
      ],
    },
    {
      source: '.emmylua/VoxelPhysicsWorld.d.lua',
      line: 542,
      kind: 'function',
      owner: 'VoxelPhysicsWorld',
      name: 'ApplyDamageAtWorldPoint',
      documentation:
        "Damage whatever is at a world position, without the caller having to know which volume that\nis. A non-zero scorchMaterial repaints the surviving shell just outside the carve with that\npalette slot for burn or saw marks. Only volumes in this world's scene count: one whose\nNode was removed is skipped at once, even while a script still holds it.",
      invocation: 'instance',
      declaration:
        'VoxelPhysicsWorld:ApplyDamageAtWorldPoint(worldCenter, radius, power, scorchMaterial, onlyMaterial) end',
      annotations: [
        '@param worldCenter Vector3',
        '@param radius number',
        '@param power? number',
        '@param scorchMaterial? integer',
        '@param onlyMaterial? integer',
        '@return integer',
      ],
    },
    {
      source: '.emmylua/VoxelPhysicsWorld.d.lua',
      line: 554,
      kind: 'function',
      owner: 'VoxelPhysicsWorld',
      name: 'ApplyDamageCapsule',
      documentation:
        "Segment-swept damage: everything within `radius` of the segment [worldA, worldB] is\ncarved. The saw/slash/laser primitive — a thin long capsule cuts a wall in half.\nBroadcast like ApplyDamageAtWorldPoint: every volume the capsule's bounds reach.",
      invocation: 'instance',
      declaration:
        'VoxelPhysicsWorld:ApplyDamageCapsule(worldA, worldB, radius, power, scorchMaterial, onlyMaterial) end',
      annotations: [
        '@param worldA Vector3',
        '@param worldB Vector3',
        '@param radius number',
        '@param power? number',
        '@param scorchMaterial? integer',
        '@param onlyMaterial? integer',
        '@return integer',
      ],
    },
    {
      source: '.emmylua/VoxelPhysicsWorld.d.lua',
      line: 564,
      kind: 'function',
      owner: 'VoxelPhysicsWorld',
      name: 'ApplyDamageBox',
      documentation: 'Oriented-box damage. A thin box is the plane-cut primitive.',
      invocation: 'instance',
      declaration:
        'VoxelPhysicsWorld:ApplyDamageBox(worldCenter, halfExtent, rotation, power, scorchMaterial, onlyMaterial) end',
      annotations: [
        '@param worldCenter Vector3',
        '@param halfExtent Vector3',
        '@param rotation Quaternion',
        '@param power? number',
        '@param scorchMaterial? integer',
        '@param onlyMaterial? integer',
        '@return integer',
      ],
    },
    {
      source: '.emmylua/VoxelPhysicsWorld.d.lua',
      line: 577,
      kind: 'function',
      owner: 'VoxelPhysicsWorld',
      name: 'ApplyDamageCone',
      documentation:
        'Directional cone damage: apex at `apex`, opening `halfAngleDeg` around `direction`,\nreaching `range`. The breaching-charge/shotgun-blast primitive — carves forward, not\nisotropically.',
      invocation: 'instance',
      declaration:
        'VoxelPhysicsWorld:ApplyDamageCone(apex, direction, halfAngleDeg, range, power, scorchMaterial, onlyMaterial) end',
      annotations: [
        '@param apex Vector3',
        '@param direction Vector3',
        '@param halfAngleDeg number',
        '@param range number',
        '@param power? number',
        '@param scorchMaterial? integer',
        '@param onlyMaterial? integer',
        '@return integer',
      ],
    },
    {
      source: '.emmylua/VoxelPhysicsWorld.d.lua',
      line: 584,
      kind: 'function',
      owner: 'VoxelPhysicsWorld',
      name: 'GetMaterialAtWorldPoint',
      documentation:
        'Palette index of the solid voxel at a world position, or -1 if the point is empty or\noutside every volume. The non-destructive read tools want before deciding what to do:\nfootstep sounds, hit sparks vs splinters, "this is rock, bring explosives" prompts.',
      invocation: 'instance',
      declaration: 'VoxelPhysicsWorld:GetMaterialAtWorldPoint(worldPos) end',
      annotations: ['@param worldPos Vector3', '@return integer'],
    },
    {
      source: '.emmylua/VoxelPhysicsWorld.d.lua',
      line: 595,
      kind: 'function',
      owner: 'VoxelPhysicsWorld',
      name: 'ApplyFillAtWorldPoint',
      documentation:
        "The build counterpart of ApplyDamageAtWorldPoint: fill EMPTY voxels within the sphere\nwith `material`, in every existing volume the sphere reaches. Existing solids are left\nuntouched (their material included). Dynamic volumes get their proxy and mass rebuilt.\nReturns the number of voxels added. Does NOT create new volumes where none exist.\nSkips volumes outside this world's scene, like ApplyDamageAtWorldPoint.",
      invocation: 'instance',
      declaration: 'VoxelPhysicsWorld:ApplyFillAtWorldPoint(worldCenter, radius, material) end',
      annotations: [
        '@param worldCenter Vector3',
        '@param radius number',
        '@param material integer',
        '@return integer',
      ],
    },
    {
      source: '.emmylua/VoxelPhysicsWorld.d.lua',
      line: 601,
      kind: 'function',
      owner: 'VoxelPhysicsWorld',
      name: 'GetVolumeCount',
      documentation:
        "Volumes this world is simulating, in creation order. A removed volume can keep its slot\nuntil the end of the world's next Update, so the count may drop a frame late. Until then\nGetVolume may return nil for it, or the removed volume itself while a script holds it.",
      invocation: 'instance',
      declaration: 'VoxelPhysicsWorld:GetVolumeCount() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/VoxelPhysicsWorld.d.lua',
      line: 606,
      kind: 'function',
      owner: 'VoxelPhysicsWorld',
      name: 'GetVolume',
      documentation: 'Return volume.',
      invocation: 'instance',
      declaration: 'VoxelPhysicsWorld:GetVolume(index) end',
      annotations: ['@param index integer', '@return VoxelVolume'],
    },
    {
      source: '.emmylua/VoxelPhysicsWorld.d.lua',
      line: 611,
      kind: 'function',
      owner: 'VoxelPhysicsWorld',
      name: 'GetLastSpawnedFragmentCount',
      documentation:
        'Indexed view of the same list. Scripts cannot hand over a caller-owned array, so they\nwalk it instead.',
      invocation: 'instance',
      declaration: 'VoxelPhysicsWorld:GetLastSpawnedFragmentCount() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/VoxelPhysicsWorld.d.lua',
      line: 616,
      kind: 'function',
      owner: 'VoxelPhysicsWorld',
      name: 'GetLastSpawnedFragment',
      documentation: 'Return last spawned fragment.',
      invocation: 'instance',
      declaration: 'VoxelPhysicsWorld:GetLastSpawnedFragment(index) end',
      annotations: ['@param index integer', '@return VoxelVolume'],
    },
    {
      source: '.emmylua/VoxelPhysicsWorld.d.lua',
      line: 620,
      kind: 'function',
      owner: 'VoxelPhysicsWorld',
      name: 'OptimizeBroadPhase',
      documentation:
        'Rebuild the broad phase. Worth one call after the initial batch of static bodies.',
      invocation: 'instance',
      declaration: 'VoxelPhysicsWorld:OptimizeBroadPhase() end',
      annotations: ['@return nil'],
    },
    {
      source: '.emmylua/VoxelPhysicsWorld.d.lua',
      line: 628,
      kind: 'function',
      owner: 'VoxelPhysicsWorld',
      name: 'SetMeshStreamingEnabled',
      documentation:
        'Enable distance-based mesh streaming. The render mesh is a discardable cache of the grid:\nwhen enabled (default), distant volumes drop their GPU mesh and rebuild in the background\nwhen the camera returns; when disabled, everything stays meshed permanently. Damage\nremeshing stays asynchronous either way. This per-world scene attribute is serialized and replicated.',
      invocation: 'instance',
      declaration: 'VoxelPhysicsWorld:SetMeshStreamingEnabled(enable) end',
      annotations: ['@param enable boolean', '@return nil'],
    },
    {
      source: '.emmylua/VoxelPhysicsWorld.d.lua',
      line: 632,
      kind: 'function',
      owner: 'VoxelPhysicsWorld',
      name: 'IsMeshStreamingEnabled',
      documentation: 'Return true if distance-based mesh streaming is enabled.',
      invocation: 'instance',
      declaration: 'VoxelPhysicsWorld:IsMeshStreamingEnabled() end',
      annotations: ['@return boolean'],
    },
    {
      source: '.emmylua/VoxelPhysicsWorld.d.lua',
      line: 640,
      kind: 'function',
      owner: 'VoxelPhysicsWorld',
      name: 'SetMeshStreamingDistance',
      documentation:
        "Distance (meters, from the streaming reference position to the volume's world\nbounds) beyond which a volume's mesh is dropped. Rebuild kicks in at a hysteresis\nmargin inside this, so a camera hovering on the boundary does not thrash.\nSerialized and replicated; defaults to 400. The setter clamps to at least 1.",
      invocation: 'instance',
      declaration: 'VoxelPhysicsWorld:SetMeshStreamingDistance(distance) end',
      annotations: ['@param distance number', '@return nil'],
    },
    {
      source: '.emmylua/VoxelPhysicsWorld.d.lua',
      line: 644,
      kind: 'function',
      owner: 'VoxelPhysicsWorld',
      name: 'GetMeshStreamingDistance',
      documentation: 'Return mesh streaming distance.',
      invocation: 'instance',
      declaration: 'VoxelPhysicsWorld:GetMeshStreamingDistance() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/VoxelPhysicsWorld.d.lua',
      line: 651,
      kind: 'function',
      owner: 'VoxelPhysicsWorld',
      name: 'SetMeshStreamingReferencePosition',
      documentation:
        'Where "the camera" is for streaming decisions. Auto-follows viewport 0\'s camera\nevery frame when one exists; setting this pins it explicitly — for split-screen\npolicy, server-side authority, or headless tests, where no Renderer camera exists.',
      invocation: 'instance',
      declaration: 'VoxelPhysicsWorld:SetMeshStreamingReferencePosition(position) end',
      annotations: ['@param position Vector3', '@return nil'],
    },
    {
      source: '.emmylua/VoxelPhysicsWorld.d.lua',
      line: 655,
      kind: 'function',
      owner: 'VoxelPhysicsWorld',
      name: 'ClearMeshStreamingReferencePosition',
      documentation: 'Back to auto-following viewport 0.',
      invocation: 'instance',
      declaration: 'VoxelPhysicsWorld:ClearMeshStreamingReferencePosition() end',
      annotations: ['@return nil'],
    },
    {
      source: '.emmylua/VoxelPhysicsWorld.d.lua',
      line: 663,
      kind: 'function',
      owner: 'VoxelPhysicsWorld',
      name: 'SetDdaResidencySourcePosition',
      documentation:
        'Add or update a scene-scoped secondary DDA residency source. It forms a\nunion with the primary pin/camera source. Zero and ~0ull are reserved;\nLua callers should use positive IDs no greater than 2^53 so identity is exact.',
      invocation: 'instance',
      declaration: 'VoxelPhysicsWorld:SetDdaResidencySourcePosition(sourceId, position) end',
      annotations: ['@param sourceId integer', '@param position Vector3', '@return boolean'],
    },
    {
      source: '.emmylua/VoxelPhysicsWorld.d.lua',
      line: 669,
      kind: 'function',
      owner: 'VoxelPhysicsWorld',
      name: 'RemoveDdaResidencySource',
      documentation:
        'Remove one secondary source without changing the primary source. Lua callers\nshould use positive IDs no greater than 2^53 so identity is exact.',
      invocation: 'instance',
      declaration: 'VoxelPhysicsWorld:RemoveDdaResidencySource(sourceId) end',
      annotations: ['@param sourceId integer', '@return boolean'],
    },
    {
      source: '.emmylua/VoxelPhysicsWorld.d.lua',
      line: 673,
      kind: 'function',
      owner: 'VoxelPhysicsWorld',
      name: 'ClearDdaResidencySources',
      documentation: 'Remove every secondary source. The primary pin/camera is unchanged.',
      invocation: 'instance',
      declaration: 'VoxelPhysicsWorld:ClearDdaResidencySources() end',
      annotations: ['@return nil'],
    },
    {
      source: '.emmylua/VoxelPhysicsWorld.d.lua',
      line: 679,
      kind: 'function',
      owner: 'VoxelPhysicsWorld',
      name: 'GetPendingMeshJobCount',
      documentation:
        'Background mesh jobs submitted but not yet landed. "Volume not dirty" alone does\nnot mean its surface is current — dirty clears at submission; this is the other\nhalf of convergence. Tests and load-progress UI poll it.',
      invocation: 'instance',
      declaration: 'VoxelPhysicsWorld:GetPendingMeshJobCount() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/VoxelPhysicsWorld.d.lua',
      line: 684,
      kind: 'function',
      owner: 'VoxelPhysicsWorld',
      name: 'GetDdaStatsString',
      documentation:
        'Stable key=value Dense DDA atlas/upload/job telemetry. The query never creates\natlas or table resources and is intended for deterministic baseline fixtures.',
      invocation: 'instance',
      declaration: 'VoxelPhysicsWorld:GetDdaStatsString() end',
      annotations: ['@return string'],
    },
    {
      source: '.emmylua/VoxelPhysicsWorld.d.lua',
      line: 688,
      kind: 'function',
      owner: 'VoxelPhysicsWorld',
      name: 'GetNetworkStatsString',
      documentation:
        'Read current voxel content synchronization diagnostics without changing state.',
      invocation: 'instance',
      declaration: 'VoxelPhysicsWorld:GetNetworkStatsString() end',
      annotations: ['@return string'],
    },
    {
      source: '.emmylua/VoxelPhysicsWorld.d.lua',
      line: 699,
      kind: 'function',
      owner: 'VoxelPhysicsWorld',
      name: 'SetMeshLodDistance',
      documentation:
        'Distance (meters) of the first LOD ring boundary: volumes closer than this mesh\nat full resolution, then each ring doubles (LOD1 to 2x, LOD2 to 4x, capped at\nVOXEL_MAX_MESH_LOD). 0 disables LOD entirely (everything meshes at level 0 — the\nPR2 behaviour and the triage lever when a LOD artefact is suspected). Ring\nchanges rebuild through the async pipeline build-before-teardown, so crossing a\nboundary never blanks a building. Serialized and replicated; defaults to 100.\nThe setter clamps negative distances to zero.',
      invocation: 'instance',
      declaration: 'VoxelPhysicsWorld:SetMeshLodDistance(distance) end',
      annotations: ['@param distance number', '@return nil'],
    },
    {
      source: '.emmylua/VoxelPhysicsWorld.d.lua',
      line: 703,
      kind: 'function',
      owner: 'VoxelPhysicsWorld',
      name: 'GetMeshLodDistance',
      documentation: 'Return mesh lod distance.',
      invocation: 'instance',
      declaration: 'VoxelPhysicsWorld:GetMeshLodDistance() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/VoxelPhysicsWorld.d.lua',
      line: 712,
      kind: 'function',
      owner: 'VoxelPhysicsWorld',
      name: 'SetMeshScreenCullSize',
      documentation:
        "Screen-size cull: a volume whose world bounds project smaller than this many\npixels (vertically, against viewport 0's camera) is streamed out entirely — at\nthat size it is sub-pixel noise, and distant scenes are mostly such volumes.\nNeeds a real camera for the pixel conversion; with none (headless, pinned\nreference without a Renderer) the cull is inert. 0 disables. Default 4.",
      invocation: 'instance',
      declaration: 'VoxelPhysicsWorld:SetMeshScreenCullSize(pixels) end',
      annotations: ['@param pixels number', '@return nil'],
    },
    {
      source: '.emmylua/VoxelPhysicsWorld.d.lua',
      line: 716,
      kind: 'function',
      owner: 'VoxelPhysicsWorld',
      name: 'GetMeshScreenCullSize',
      documentation: 'Return mesh screen cull size.',
      invocation: 'instance',
      declaration: 'VoxelPhysicsWorld:GetMeshScreenCullSize() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/VoxelPhysicsWorld.d.lua',
      line: 731,
      kind: 'function',
      owner: 'VoxelPhysicsWorld',
      name: 'SetPaletteEntry',
      documentation:
        "Define a palette entry: the flat colour its voxels render with, and the hardness a damage\ncall must match or exceed to remove them. Entry 0 defaults to white with hardness 0.\ndebrisStyle: 0 = removed material spalls into lumps as usual; 1 = shatters to dust\n(glass) — the hole appears but no debris spawns from it.\nindex is GLOBAL (bank * 256 + slot); writing past the current bank count allocates\nbanks up to it (below GetPaletteBankLimit()). Indices 0-255 remain the original scene-wide\nbank 0, so pre-bank scripts keep working; a volume's bank is chosen at bake.",
      invocation: 'instance',
      declaration:
        'VoxelPhysicsWorld:SetPaletteEntry(index, color, hardness, debrisStyle, domain) end',
      annotations: [
        '@param index integer',
        '@param color Color',
        '@param hardness number',
        '@param debrisStyle? integer',
        '@param domain? integer',
        '@return nil',
      ],
    },
    {
      source: '.emmylua/VoxelPhysicsWorld.d.lua',
      line: 736,
      kind: 'function',
      owner: 'VoxelPhysicsWorld',
      name: 'GetPaletteBankCount',
      documentation: 'Banks allocated so far (>= 1; bank 0 always exists).',
      invocation: 'instance',
      declaration: 'VoxelPhysicsWorld:GetPaletteBankCount(domain) end',
      annotations: ['@param domain? integer', '@return integer'],
    },
    {
      source: '.emmylua/VoxelPhysicsWorld.d.lua',
      line: 741,
      kind: 'function',
      owner: 'VoxelPhysicsWorld',
      name: 'GetPaletteBankLimit',
      documentation:
        'Highest bank count this world may allocate per palette domain: 256 with the Legacy\npalette layout, 16384 with the Virtualized layout (engine.json voxel.palette.layout).',
      invocation: 'instance',
      declaration: 'VoxelPhysicsWorld:GetPaletteBankLimit() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/VoxelPhysicsWorld.d.lua',
      line: 747,
      kind: 'function',
      owner: 'VoxelPhysicsWorld',
      name: 'GetPaletteSlotStats',
      documentation:
        'GPU palette slot occupancy for a domain; use it to tune engine.json\nvoxel.palette.slot_capacity (overflows > 0 means some banks rendered as bank 0).',
      invocation: 'instance',
      declaration: 'VoxelPhysicsWorld:GetPaletteSlotStats(domain) end',
      annotations: ['@param domain? integer', '@return VoxelPaletteSlotStats'],
    },
    {
      source: '.emmylua/VoxelPhysicsWorld.d.lua',
      line: 753,
      kind: 'function',
      owner: 'VoxelPhysicsWorld',
      name: 'GetPaletteDebrisStyle',
      documentation: 'Return palette debris style.',
      invocation: 'instance',
      declaration: 'VoxelPhysicsWorld:GetPaletteDebrisStyle(index, domain) end',
      annotations: ['@param index integer', '@param domain? integer', '@return integer'],
    },
    {
      source: '.emmylua/VoxelPhysicsWorld.d.lua',
      line: 759,
      kind: 'function',
      owner: 'VoxelPhysicsWorld',
      name: 'GetPaletteColor',
      documentation: 'Return a color from the selected domain.',
      invocation: 'instance',
      declaration: 'VoxelPhysicsWorld:GetPaletteColor(index, domain) end',
      annotations: ['@param index integer', '@param domain? integer', '@return Color'],
    },
    {
      source: '.emmylua/VoxelPhysicsWorld.d.lua',
      line: 765,
      kind: 'function',
      owner: 'VoxelPhysicsWorld',
      name: 'GetPaletteHardness',
      documentation: 'Return palette hardness.',
      invocation: 'instance',
      declaration: 'VoxelPhysicsWorld:GetPaletteHardness(index, domain) end',
      annotations: ['@param index integer', '@param domain? integer', '@return number'],
    },
    {
      source: '.emmylua/VoxelPhysicsWorld.d.lua',
      line: 783,
      kind: 'function',
      owner: 'VoxelPhysicsWorld',
      name: 'SetPaletteEntryPBR',
      documentation:
        'PBR surface parameters of an entry: how its voxels respond to light, on top of the flat\ncolour above. Defaults (roughness 0.85, metallic 0, specular 0.5, no emission) match\nwhat the voxel technique hard-coded before the palette carried materials, so untouched\nentries render exactly as they always did. emissive is a colour whose ALPHA is the\nintensity, 0..16: final emission = rgb * a. The ceiling exists because the texture\nmirror is plain RGBA8 — intensity quantises to 1/16 steps, plenty for bloom while\nkeeping the palette a dumb small texture. Imported .vox MATL chunks land here; this\noverride wins over the import, same contract as SetPaletteEntry vs the MATL hardness\ntable.',
      invocation: 'instance',
      declaration:
        'VoxelPhysicsWorld:SetPaletteEntryPBR(index, roughness, metallic, specular, emissive, domain) end',
      annotations: [
        '@param index integer',
        '@param roughness number',
        '@param metallic number',
        '@param specular number',
        '@param emissive? Color',
        '@param domain? integer',
        '@return nil',
      ],
    },
    {
      source: '.emmylua/VoxelPhysicsWorld.d.lua',
      line: 789,
      kind: 'function',
      owner: 'VoxelPhysicsWorld',
      name: 'GetPaletteRoughness',
      documentation: 'Return palette roughness.',
      invocation: 'instance',
      declaration: 'VoxelPhysicsWorld:GetPaletteRoughness(index, domain) end',
      annotations: ['@param index integer', '@param domain? integer', '@return number'],
    },
    {
      source: '.emmylua/VoxelPhysicsWorld.d.lua',
      line: 795,
      kind: 'function',
      owner: 'VoxelPhysicsWorld',
      name: 'GetPaletteMetallic',
      documentation: 'Return palette metallic.',
      invocation: 'instance',
      declaration: 'VoxelPhysicsWorld:GetPaletteMetallic(index, domain) end',
      annotations: ['@param index integer', '@param domain? integer', '@return number'],
    },
    {
      source: '.emmylua/VoxelPhysicsWorld.d.lua',
      line: 801,
      kind: 'function',
      owner: 'VoxelPhysicsWorld',
      name: 'GetPaletteSpecular',
      documentation: 'Return palette specular.',
      invocation: 'instance',
      declaration: 'VoxelPhysicsWorld:GetPaletteSpecular(index, domain) end',
      annotations: ['@param index integer', '@param domain? integer', '@return number'],
    },
    {
      source: '.emmylua/VoxelPhysicsWorld.d.lua',
      line: 807,
      kind: 'function',
      owner: 'VoxelPhysicsWorld',
      name: 'GetPaletteEmissive',
      documentation: 'Return palette emissive.',
      invocation: 'instance',
      declaration: 'VoxelPhysicsWorld:GetPaletteEmissive(index, domain) end',
      annotations: ['@param index integer', '@param domain? integer', '@return Color'],
    },
    {
      source: '.emmylua/VoxelPhysicsWorld.d.lua',
      line: 817,
      kind: 'function',
      owner: 'VoxelPhysicsWorld',
      name: 'SetPaletteCutColor',
      documentation:
        "Colour freshly exposed cross-sections of this entry render with (the interior-bit path;\nsee VoxelGrid's interior mask). Unset entries derive albedo * 0.6 — material seen in\nsection reads darker than its painted skin, the Teardown default. Setting it makes the\ncut a material of its own: pale timber inside dark bark, mortar grey inside brick.",
      invocation: 'instance',
      declaration: 'VoxelPhysicsWorld:SetPaletteCutColor(index, color, domain) end',
      annotations: [
        '@param index integer',
        '@param color Color',
        '@param domain? integer',
        '@return nil',
      ],
    },
    {
      source: '.emmylua/VoxelPhysicsWorld.d.lua',
      line: 823,
      kind: 'function',
      owner: 'VoxelPhysicsWorld',
      name: 'GetPaletteCutColor',
      documentation: 'Return palette cut color.',
      invocation: 'instance',
      declaration: 'VoxelPhysicsWorld:GetPaletteCutColor(index, domain) end',
      annotations: ['@param index integer', '@param domain? integer', '@return Color'],
    },
    {
      source: '.emmylua/VoxelPhysicsWorld.d.lua',
      line: 840,
      kind: 'function',
      owner: 'VoxelPhysicsWorld',
      name: 'GetPaletteTexture',
      documentation:
        'The palette atlas the voxel shaders sample, one per domain. Each resident bank occupies a\n256 x 4 slot: row 0 albedo, row 1 roughness/metallic/specular, row 2 emissive\n(a = intensity/16), row 3 cut-face colour. The layout follows engine.json\nvoxel.palette.layout (Legacy 256 x 1024 with slot == bank; Virtualized 2048-wide slot pool).\nAllocated once at full size, so a binding stays valid for the world\'s lifetime. Null in\nheadless contexts (no Graphics).\nPlain RGBA8 (no sRGB view): albedo / emissive.rgb / cut rows are sRGB bytes and need\na manual linear decode after sample; the PBR row is linear scalar data and must not\nbe decoded.\nThis is the UGC hook: a custom SurfaceShader material binds it via\nmaterial:SetSurfaceTexture("<sampler name>", world:GetPaletteTexture()) and addresses it\nwith voxel_palette_uv from #include "res://Shaders/BLGL/Voxel/VoxelPalette.shaderinc";\nthe engine writes the volume\'s slot into the material. Never hardcode texture units.',
      invocation: 'instance',
      declaration: 'VoxelPhysicsWorld:GetPaletteTexture(domain) end',
      annotations: ['@param domain? integer', '@return Texture2D'],
    },
    {
      source: '.emmylua/VoxelPhysicsWorld.d.lua',
      line: 854,
      kind: 'function',
      owner: 'VoxelPhysicsWorld',
      name: 'GetPaletteMaterial',
      documentation:
        "This world's default voxel material for a bank: Materials/VoxelPalette.xml cloned\nwith the palette texture bound and the bank's row offset set as the\n\"VoxelPaletteBank\" shader parameter. One clone per (world, bank), shared by every\nvolume in that bank so batching stays intact. A clone because both the texture and\nthe bank offset are per-world state that must not leak into the shared cache\nresource. Volumes get their bank's material by default at CreateVolume, at bake and\non load; an explicit SetMaterial (fragments inheriting a parent's skin) overrides it.\nAllocates the bank if missing (a handed-out material must only ever sample uploaded\natlas rows); null at or past GetPaletteBankLimit() or without the template resource.",
      invocation: 'instance',
      declaration: 'VoxelPhysicsWorld:GetPaletteMaterial(bank, domain) end',
      annotations: ['@param bank? integer', '@param domain? integer', '@return Material'],
    },
    {
      source: '.emmylua/VoxelPhysicsWorld.d.lua',
      line: 861,
      kind: 'function',
      owner: 'VoxelPhysicsWorld',
      name: 'SetDdaRenderingEnabled',
      documentation:
        'World-palette volumes use DDA when this is on and the deferred pipeline is selected\n(Settings::IsDeferredRendering()); DDA render paths draw them via deferredvox or voxelhit.\nEnabled by default on all platforms. Lua: world:SetDdaRenderingEnabled(false) to opt out.',
      invocation: 'instance',
      declaration: 'VoxelPhysicsWorld:SetDdaRenderingEnabled(enable) end',
      annotations: ['@param enable boolean', '@return nil'],
    },
    {
      source: '.emmylua/VoxelPhysicsWorld.d.lua',
      line: 865,
      kind: 'function',
      owner: 'VoxelPhysicsWorld',
      name: 'IsDdaRenderingEnabled',
      documentation: 'Return true if DDA rendering is enabled for eligible volumes.',
      invocation: 'instance',
      declaration: 'VoxelPhysicsWorld:IsDdaRenderingEnabled() end',
      annotations: ['@return boolean'],
    },
    {
      source: '.emmylua/VoxelPhysicsWorld.d.lua',
      line: 874,
      kind: 'function',
      owner: 'VoxelPhysicsWorld',
      name: 'InitializeShadowVolume',
      documentation:
        'Fixed world-space shadow volume for Teardown-style voxel shadow rendering.\nDisabled by default; enabled by calling InitializeShadowVolume(). texelSize should usually\nbe 2 * voxelSize so one texel represents 2x2x2 subvoxels.',
      invocation: 'instance',
      declaration: 'VoxelPhysicsWorld:InitializeShadowVolume(boundsMin, boundsMax, texelSize) end',
      annotations: [
        '@param boundsMin Vector3',
        '@param boundsMax Vector3',
        '@param texelSize number',
        '@return boolean',
      ],
    },
    {
      source: '.emmylua/VoxelPhysicsWorld.d.lua',
      line: 881,
      kind: 'function',
      owner: 'VoxelPhysicsWorld',
      name: 'InitializeShadowVolumeFromCurrentVolumes',
      documentation:
        'One-shot bounds from current volumes, padded by sunExtend on every axis.\nDoes not track future spawn; re-call after the level is fully placed.',
      invocation: 'instance',
      declaration:
        'VoxelPhysicsWorld:InitializeShadowVolumeFromCurrentVolumes(texelSize, sunExtend) end',
      annotations: ['@param texelSize number', '@param sunExtend? number', '@return boolean'],
    },
    {
      source: '.emmylua/VoxelPhysicsWorld.d.lua',
      line: 885,
      kind: 'function',
      owner: 'VoxelPhysicsWorld',
      name: 'ShutdownShadowVolume',
      documentation: 'Destroy the optional voxel shadow volume.',
      invocation: 'instance',
      declaration: 'VoxelPhysicsWorld:ShutdownShadowVolume() end',
      annotations: ['@return nil'],
    },
    {
      source: '.emmylua/VoxelPhysicsWorld.d.lua',
      line: 889,
      kind: 'function',
      owner: 'VoxelPhysicsWorld',
      name: 'IsShadowVolumeEnabled',
      documentation: 'Return true if the optional voxel shadow volume is initialized.',
      invocation: 'instance',
      declaration: 'VoxelPhysicsWorld:IsShadowVolumeEnabled() end',
      annotations: ['@return boolean'],
    },
    {
      source: '.emmylua/VoxelPhysicsWorld.d.lua',
      line: 894,
      kind: 'function',
      owner: 'VoxelPhysicsWorld',
      name: 'SetShadowVolumeQuery',
      documentation:
        'Switch Teardown query: Accurate / Sparse (default) / SuperSparse. Takes effect next frame.',
      invocation: 'instance',
      declaration: 'VoxelPhysicsWorld:SetShadowVolumeQuery(query) end',
      annotations: ['@param query VoxelShadowVolumeQuery', '@return nil'],
    },
    {
      source: '.emmylua/VoxelPhysicsWorld.d.lua',
      line: 898,
      kind: 'function',
      owner: 'VoxelPhysicsWorld',
      name: 'GetShadowVolumeQuery',
      documentation: 'Return shadow volume query.',
      invocation: 'instance',
      declaration: 'VoxelPhysicsWorld:GetShadowVolumeQuery() end',
      annotations: ['@return VoxelShadowVolumeQuery'],
    },
    {
      source: '.emmylua/VoxelPhysicsWorld.d.lua',
      line: 904,
      kind: 'function',
      owner: 'VoxelPhysicsWorld',
      name: 'SetShadowVolumeJitter',
      documentation:
        '0 = no random tangent jitter. 1 = full Teardown jitterPosition (default).\nSystematic light/normal bias is always on. Takes effect next frame.',
      invocation: 'instance',
      declaration: 'VoxelPhysicsWorld:SetShadowVolumeJitter(scale) end',
      annotations: ['@param scale number', '@return nil'],
    },
    {
      source: '.emmylua/VoxelPhysicsWorld.d.lua',
      line: 908,
      kind: 'function',
      owner: 'VoxelPhysicsWorld',
      name: 'GetShadowVolumeJitter',
      documentation: 'Return shadow volume jitter.',
      invocation: 'instance',
      declaration: 'VoxelPhysicsWorld:GetShadowVolumeJitter() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/VoxelPhysicsWorld.d.lua',
      line: 914,
      kind: 'function',
      owner: 'VoxelPhysicsWorld',
      name: 'Raycast',
      documentation: '',
      invocation: 'instance',
      declaration: 'VoxelPhysicsWorld:Raycast(ray, maxDistance, collisionMask) end',
      annotations: [
        '@param ray Ray',
        '@param maxDistance number',
        '@param collisionMask? integer',
        '@return VoxelRaycastResult[]',
      ],
    },
    {
      source: '.emmylua/VoxelPhysicsWorld.d.lua',
      line: 920,
      kind: 'function',
      owner: 'VoxelPhysicsWorld',
      name: 'RaycastSingle',
      documentation: '',
      invocation: 'instance',
      declaration: 'VoxelPhysicsWorld:RaycastSingle(ray, maxDistance, collisionMask) end',
      annotations: [
        '@param ray Ray',
        '@param maxDistance number',
        '@param collisionMask? integer',
        '@return VoxelRaycastResult',
      ],
    },
    {
      source: '.emmylua/VoxelPhysicsWorld.d.lua',
      line: 927,
      kind: 'function',
      owner: 'VoxelPhysicsWorld',
      name: 'RaycastGrid',
      documentation: '',
      invocation: 'instance',
      declaration: 'VoxelPhysicsWorld:RaycastGrid(ray, maxDistance, layerMask, ignoreVolume) end',
      annotations: [
        '@param ray Ray',
        '@param maxDistance number',
        '@param layerMask? integer',
        '@param ignoreVolume? VoxelVolume',
        '@return VoxelRaycastResult[]',
      ],
    },
    {
      source: '.emmylua/VoxelPhysicsWorld.d.lua',
      line: 934,
      kind: 'function',
      owner: 'VoxelPhysicsWorld',
      name: 'RaycastGridSingle',
      documentation: '',
      invocation: 'instance',
      declaration:
        'VoxelPhysicsWorld:RaycastGridSingle(ray, maxDistance, layerMask, ignoreVolume) end',
      annotations: [
        '@param ray Ray',
        '@param maxDistance number',
        '@param layerMask? integer',
        '@param ignoreVolume? VoxelVolume',
        '@return VoxelRaycastResult',
      ],
    },
    {
      source: '.emmylua/VoxelPhysicsWorld.d.lua',
      line: 941,
      kind: 'function',
      owner: 'VoxelPhysicsWorld',
      name: 'SphereCast',
      documentation: '',
      invocation: 'instance',
      declaration:
        'VoxelPhysicsWorld:SphereCast(sphere, direction, maxDistance, collisionMask) end',
      annotations: [
        '@param sphere Sphere',
        '@param direction Vector3',
        '@param maxDistance number',
        '@param collisionMask? integer',
        '@return VoxelRaycastResult',
      ],
    },
    {
      source: '.emmylua/VoxelPhysicsWorld.d.lua',
      line: 947,
      kind: 'function',
      owner: 'VoxelPhysicsWorld',
      name: 'SetDefaultFriction',
      documentation:
        'Coulomb friction given to every body created from now on. Existing bodies are unchanged, so\nset this before building the level.',
      invocation: 'instance',
      declaration: 'VoxelPhysicsWorld:SetDefaultFriction(friction) end',
      annotations: ['@param friction number', '@return nil'],
    },
    {
      source: '.emmylua/VoxelPhysicsWorld.d.lua',
      line: 951,
      kind: 'function',
      owner: 'VoxelPhysicsWorld',
      name: 'GetDefaultFriction',
      documentation: 'Return default friction.',
      invocation: 'instance',
      declaration: 'VoxelPhysicsWorld:GetDefaultFriction() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/VoxelPhysicsWorld.d.lua',
      line: 958,
      kind: 'function',
      owner: 'VoxelPhysicsWorld',
      name: 'SetWaterEnabled',
      documentation:
        "Enable the global water plane. Dynamic volumes below it receive buoyancy derived from\ndensity (1000 / density) or the volume's explicit buoyancy override. See\nVoxelVolume.buoyancy.",
      invocation: 'instance',
      declaration: 'VoxelPhysicsWorld:SetWaterEnabled(enable) end',
      annotations: ['@param enable boolean', '@return nil'],
    },
    {
      source: '.emmylua/VoxelPhysicsWorld.d.lua',
      line: 962,
      kind: 'function',
      owner: 'VoxelPhysicsWorld',
      name: 'IsWaterEnabled',
      documentation: 'Return true if the global water plane is enabled.',
      invocation: 'instance',
      declaration: 'VoxelPhysicsWorld:IsWaterEnabled() end',
      annotations: ['@return boolean'],
    },
    {
      source: '.emmylua/VoxelPhysicsWorld.d.lua',
      line: 967,
      kind: 'function',
      owner: 'VoxelPhysicsWorld',
      name: 'SetWaterLevel',
      documentation: 'Set the world-space height of the water plane.',
      invocation: 'instance',
      declaration: 'VoxelPhysicsWorld:SetWaterLevel(level) end',
      annotations: ['@param level number', '@return nil'],
    },
    {
      source: '.emmylua/VoxelPhysicsWorld.d.lua',
      line: 971,
      kind: 'function',
      owner: 'VoxelPhysicsWorld',
      name: 'GetWaterLevel',
      documentation: 'Return the world-space height of the water plane.',
      invocation: 'instance',
      declaration: 'VoxelPhysicsWorld:GetWaterLevel() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/VoxelPhysicsWorld.d.lua',
      line: 977,
      kind: 'function',
      owner: 'VoxelPhysicsWorld',
      name: 'SetWaterDrag',
      documentation:
        'Drag factors for submerged bodies (Jolt linear/angular drag, defaults 0.4 / 0.6).',
      invocation: 'instance',
      declaration: 'VoxelPhysicsWorld:SetWaterDrag(linearDrag, angularDrag) end',
      annotations: ['@param linearDrag number', '@param angularDrag number', '@return nil'],
    },
    {
      source: '.emmylua/VoxelPhysicsWorld.d.lua',
      line: 982,
      kind: 'value',
      owner: '',
      name: 'VOXEL_PALETTE_REPLICATED',
      documentation: '',
      invocation: 'global',
      declaration: 'VOXEL_PALETTE_REPLICATED = nil',
      annotations: ['@type integer'],
    },
    {
      source: '.emmylua/VoxelPhysicsWorld.d.lua',
      line: 984,
      kind: 'value',
      owner: '',
      name: 'VOXEL_PALETTE_LOCAL',
      documentation: '',
      invocation: 'global',
      declaration: 'VOXEL_PALETTE_LOCAL = nil',
      annotations: ['@type integer'],
    },
  ]
}
