/** @noSelf */
declare module 'maker/internal' {
  type VoxelCharacterGroundState = number
  const VOXEL_CHARACTER_ON_GROUND: VoxelCharacterGroundState
  const VOXEL_CHARACTER_ON_STEEP_GROUND: VoxelCharacterGroundState
  const VOXEL_CHARACTER_NOT_SUPPORTED: VoxelCharacterGroundState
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
    collisionLayer: number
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
    Jump(): undefined
    Jump(speed: number): undefined
    Teleport(worldPosition: Vector3): undefined
    SetCollisionLayer(layer: number): undefined
    GetCollisionLayer(): number
    SetCollisionMask(mask: number): undefined
    GetCollisionMask(): number
    SetHeight(height: number): undefined
    GetHeight(): number
    SetRadius(radius: number): undefined
    GetRadius(): number
    SetSupportRadius(radius: number): undefined
    GetSupportRadius(): number
    SetGravityFactor(factor: number): undefined
    GetGravityFactor(): number
    SetMass(mass: number): undefined
    GetMass(): number
    SetMaxStrength(strength: number): undefined
    GetMaxStrength(): number
    SetJumpSpeed(speed: number): undefined
    GetJumpSpeed(): number
    SetMaxSlopeAngle(degrees: number): undefined
    GetMaxSlopeAngle(): number
    SetStepHeight(height: number): undefined
    GetStepHeight(): number
    SetStickToFloorDistance(distance: number): undefined
    GetStickToFloorDistance(): number
    SetPenetrationRecoverySpeed(speed: number): undefined
    GetPenetrationRecoverySpeed(): number
    SetEnhancedInternalEdgeRemoval(enable: boolean): undefined
    GetEnhancedInternalEdgeRemoval(): boolean
    SetMaxNumHits(maxHits: number): undefined
    GetMaxNumHits(): number
    SetDesiredVelocity(velocity: Vector3): undefined
    GetDesiredVelocity(): Vector3
    GetLinearVelocity(): Vector3
    SetLinearVelocity(velocity: Vector3): undefined
    IsOnGround(): boolean
    GetGroundState(): VoxelCharacterGroundState
    GetGroundNormal(): Vector3
    GetGroundVelocity(): Vector3
    IsSwimming(): boolean
    GetMaxHitsExceeded(): boolean
    IsCreated(): boolean
  }
  const VoxelCharacterController: {}
}
