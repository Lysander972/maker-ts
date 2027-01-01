/** @noSelf */
declare module 'maker/internal' {
  /** VoxelCharacterGroundState enum values */
  type VoxelCharacterGroundState = number
  /** Supported by a walkable surface. */
  const VOXEL_CHARACTER_ON_GROUND: VoxelCharacterGroundState
  /** Touching support that exceeds the configured maximum slope. */
  const VOXEL_CHARACTER_ON_STEEP_GROUND: VoxelCharacterGroundState
  /** Touching geometry without stable supporting contact. */
  const VOXEL_CHARACTER_NOT_SUPPORTED: VoxelCharacterGroundState
  /** No supporting contact. */
  const VOXEL_CHARACTER_IN_AIR: VoxelCharacterGroundState
  interface VoxelCharacterController extends Omit<
    Component,
    | 'collisionLayer'
    | 'collisionMask'
    | 'height'
    | 'radius'
    | 'supportRadius'
    | 'gravityFactor'
    | 'mass'
    | 'maxStrength'
    | 'jumpSpeed'
    | 'maxSlopeAngle'
    | 'stepHeight'
    | 'stickToFloorDistance'
    | 'penetrationRecoverySpeed'
    | 'enhancedInternalEdgeRemoval'
    | 'maxNumHits'
    | 'desiredVelocity'
    | 'linearVelocity'
    | 'onGround'
    | 'groundState'
    | 'groundNormal'
    | 'groundVelocity'
    | 'swimming'
    | 'maxHitsExceeded'
    | 'created'
    | 'Jump'
    | 'Jump'
    | 'Teleport'
    | 'SetCollisionLayer'
    | 'GetCollisionLayer'
    | 'SetCollisionMask'
    | 'GetCollisionMask'
    | 'SetHeight'
    | 'GetHeight'
    | 'SetRadius'
    | 'GetRadius'
    | 'SetSupportRadius'
    | 'GetSupportRadius'
    | 'SetGravityFactor'
    | 'GetGravityFactor'
    | 'SetMass'
    | 'GetMass'
    | 'SetMaxStrength'
    | 'GetMaxStrength'
    | 'SetJumpSpeed'
    | 'GetJumpSpeed'
    | 'SetMaxSlopeAngle'
    | 'GetMaxSlopeAngle'
    | 'SetStepHeight'
    | 'GetStepHeight'
    | 'SetStickToFloorDistance'
    | 'GetStickToFloorDistance'
    | 'SetPenetrationRecoverySpeed'
    | 'GetPenetrationRecoverySpeed'
    | 'SetEnhancedInternalEdgeRemoval'
    | 'GetEnhancedInternalEdgeRemoval'
    | 'SetMaxNumHits'
    | 'GetMaxNumHits'
    | 'SetDesiredVelocity'
    | 'GetDesiredVelocity'
    | 'GetLinearVelocity'
    | 'SetLinearVelocity'
    | 'IsOnGround'
    | 'GetGroundState'
    | 'GetGroundNormal'
    | 'GetGroundVelocity'
    | 'IsSwimming'
    | 'GetMaxHitsExceeded'
    | 'IsCreated'
  > {
    /** Character collision category bits; default 1. With mask 0xffffffff, defaults bypass volume layer/mask checks. */
    collisionLayer: number
    /** Accepted VoxelVolume layers; default 0xffffffff. Zero disables body contacts, including ground support. Custom filtering is enabled only while layer or mask differs from its default. */
    collisionMask: number
    height: number
    radius: number
    supportRadius: number
    gravityFactor: number
    mass: number
    maxStrength: number
    jumpSpeed: number
    maxSlopeAngle: number
    stepHeight: number
    stickToFloorDistance: number
    penetrationRecoverySpeed: number
    enhancedInternalEdgeRemoval: boolean
    maxNumHits: number
    desiredVelocity: Vector3
    linearVelocity: Vector3
    onGround: boolean
    groundState: VoxelCharacterGroundState
    groundNormal: Vector3
    groundVelocity: Vector3
    swimming: boolean
    maxHitsExceeded: boolean
    created: boolean
    /** Queue a jump using the configured jump speed. */
    Jump(): LuaMultiReturn<[undefined]>
    /** Queue a jump for the next world update. Repeated requests keep the strongest one. */
    Jump(speed: number): LuaMultiReturn<[undefined]>
    /** Teleport both the virtual character and its Node. Position is at the feet. */
    Teleport(worldPosition: Vector3): LuaMultiReturn<[undefined]>
    /**
     * Set the character's collision category bits. Default is 1. When layer is 1 and mask is
     * M_MAX_UNSIGNED, preserve legacy collisions without checking VoxelVolume layer/mask bits.
     * Existing body-layer exclusions still apply.
     * Otherwise, both the volume's mask and the character's mask must accept the other's layer.
     */
    SetCollisionLayer(layer: number): LuaMultiReturn<[undefined]>
    /** Return the character's collision category bits. */
    GetCollisionLayer(): number
    /**
     * Set accepted VoxelVolume collision layers. Default is M_MAX_UNSIGNED; zero ignores all bodies.
     * Restoring both layer and mask to their defaults disables custom filtering again.
     * Changes affect the next physics update and subsequent capsule shape checks.
     */
    SetCollisionMask(mask: number): LuaMultiReturn<[undefined]>
    /** Return the accepted VoxelVolume collision layers. */
    GetCollisionMask(): number
    /** Set height. */
    SetHeight(height: number): LuaMultiReturn<[undefined]>
    /** Return height. */
    GetHeight(): number
    /** Set radius. */
    SetRadius(radius: number): LuaMultiReturn<[undefined]>
    /** Return radius. */
    GetRadius(): number
    /**
     * Horizontal radius of the lower capsule region that may count as support. Contacts outside
     * this radius remain valid collisions but do not make the character grounded; values are
     * clamped to [0, Radius].
     */
    SetSupportRadius(radius: number): LuaMultiReturn<[undefined]>
    /** Return support radius. */
    GetSupportRadius(): number
    /** Set gravity factor. */
    SetGravityFactor(factor: number): LuaMultiReturn<[undefined]>
    /** Return gravity factor. */
    GetGravityFactor(): number
    /** Set mass. */
    SetMass(mass: number): LuaMultiReturn<[undefined]>
    /** Return mass. */
    GetMass(): number
    /** Set max strength. */
    SetMaxStrength(strength: number): LuaMultiReturn<[undefined]>
    /** Return max strength. */
    GetMaxStrength(): number
    /** Set jump speed. */
    SetJumpSpeed(speed: number): LuaMultiReturn<[undefined]>
    /** Return jump speed. */
    GetJumpSpeed(): number
    /** Set maximum walkable slope angle in degrees. */
    SetMaxSlopeAngle(degrees: number): LuaMultiReturn<[undefined]>
    /** Return maximum walkable slope angle in degrees. */
    GetMaxSlopeAngle(): number
    /** Set step height. */
    SetStepHeight(height: number): LuaMultiReturn<[undefined]>
    /** Return step height. */
    GetStepHeight(): number
    /** Set stick to floor distance. */
    SetStickToFloorDistance(distance: number): LuaMultiReturn<[undefined]>
    /** Return stick to floor distance. */
    GetStickToFloorDistance(): number
    /** Set penetration recovery speed. */
    SetPenetrationRecoverySpeed(speed: number): LuaMultiReturn<[undefined]>
    /** Return penetration recovery speed. */
    GetPenetrationRecoverySpeed(): number
    /** Set enhanced internal edge removal. */
    SetEnhancedInternalEdgeRemoval(enable: boolean): LuaMultiReturn<[undefined]>
    /** Return true if enhanced internal edge removal is enabled. */
    GetEnhancedInternalEdgeRemoval(): boolean
    /** Set max num hits. */
    SetMaxNumHits(maxHits: number): LuaMultiReturn<[undefined]>
    /** Return max num hits. */
    GetMaxNumHits(): number
    /** Persistent movement intent consumed on every VoxelPhysicsWorld update. */
    SetDesiredVelocity(velocity: Vector3): LuaMultiReturn<[undefined]>
    /** Return movement intent; remote replicas read the latest server value. */
    GetDesiredVelocity(): Vector3
    /** Return actual world-space velocity in m/s; remote replicas read the latest server value. */
    GetLinearVelocity(): Vector3
    /** Set linear velocity in world space, in metres per second. */
    SetLinearVelocity(velocity: Vector3): LuaMultiReturn<[undefined]>
    /** Return walkable support state; remote replicas read the latest server ground state. */
    IsOnGround(): boolean
    /** Return ground state; remote replicas read the latest server value. */
    GetGroundState(): VoxelCharacterGroundState
    /** Return stable support normal; remote replicas read the latest server value. */
    GetGroundNormal(): Vector3
    /** Return stable support velocity; remote replicas read the latest server value. */
    GetGroundVelocity(): Vector3
    /** Return swimming state; remote replicas read the latest server value. */
    IsSwimming(): boolean
    /** Return contact-limit state; remote replicas read the latest server value. */
    GetMaxHitsExceeded(): boolean
    /** Return whether a local solver exists. Remote replicas remain false even when state is synchronized. */
    IsCreated(): boolean
  }
  const VoxelCharacterController: {}
}
