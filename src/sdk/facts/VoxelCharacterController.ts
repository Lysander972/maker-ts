import type { MakerApiEntry } from '../MakerApiFacts.ts'
// ---@meta
// --- Auto-generated from VoxelPhysics/VoxelCharacterController
// --- VoxelCharacterGroundState enum values
// ---@alias VoxelCharacterGroundState integer
// ---@type VoxelCharacterGroundState
// --- Supported by a walkable surface.
// ---@type VoxelCharacterGroundState
// --- Touching support that exceeds the configured maximum slope.
// ---@type VoxelCharacterGroundState
// --- Touching geometry without stable supporting contact.
// ---@type VoxelCharacterGroundState
// --- No supporting contact.
// ---@class VoxelCharacterController : Component
// ---@field collisionLayer integer Character collision category bits; default 1. With mask 0xffffffff, defaults bypass volume layer/mask checks.
// ---@field collisionMask integer Accepted VoxelVolume layers; default 0xffffffff. Zero disables body contacts, including ground support. Custom filtering is enabled only while layer or mask differs from its default.
// ---@field height number
// ---@field radius number
// ---@field supportRadius number
// ---@field gravityFactor number
// ---@field mass number
// ---@field maxStrength number
// ---@field jumpSpeed number
// ---@field maxSlopeAngle number
// ---@field stepHeight number
// ---@field stickToFloorDistance number
// ---@field penetrationRecoverySpeed number
// ---@field enhancedInternalEdgeRemoval boolean
// ---@field maxNumHits integer
// ---@field desiredVelocity Vector3
// ---@field linearVelocity Vector3
// ---@field onGround boolean
// ---@field groundState VoxelCharacterGroundState
// ---@field groundNormal Vector3
// ---@field groundVelocity Vector3
// ---@field swimming boolean
// ---@field maxHitsExceeded boolean
// ---@field created boolean
// --- Queue a jump using the configured jump speed.
// ---@return nil
// --- Queue a jump for the next world update. Repeated requests keep the strongest one.
// ---@param speed number
// ---@return nil
// --- Teleport both the virtual character and its Node. Position is at the feet.
// ---@param worldPosition Vector3
// ---@return nil
// --- Set the character's collision category bits. Default is 1. When layer is 1 and mask is
// --- M_MAX_UNSIGNED, preserve legacy collisions without checking VoxelVolume layer/mask bits.
// --- Existing body-layer exclusions still apply.
// --- Otherwise, both the volume's mask and the character's mask must accept the other's layer.
// ---@param layer integer
// ---@return nil
// --- Return the character's collision category bits.
// ---@return integer
// --- Set accepted VoxelVolume collision layers. Default is M_MAX_UNSIGNED; zero ignores all bodies.
// --- Restoring both layer and mask to their defaults disables custom filtering again.
// --- Changes affect the next physics update and subsequent capsule shape checks.
// ---@param mask integer
// ---@return nil
// --- Return the accepted VoxelVolume collision layers.
// ---@return integer
// --- Set height.
// ---@param height number
// ---@return nil
// --- Return height.
// ---@return number
// --- Set radius.
// ---@param radius number
// ---@return nil
// --- Return radius.
// ---@return number
// --- Horizontal radius of the lower capsule region that may count as support. Contacts outside
// --- this radius remain valid collisions but do not make the character grounded; values are
// --- clamped to [0, Radius].
// ---@param radius number
// ---@return nil
// --- Return support radius.
// ---@return number
// --- Set gravity factor.
// ---@param factor number
// ---@return nil
// --- Return gravity factor.
// ---@return number
// --- Set mass.
// ---@param mass number
// ---@return nil
// --- Return mass.
// ---@return number
// --- Set max strength.
// ---@param strength number
// ---@return nil
// --- Return max strength.
// ---@return number
// --- Set jump speed.
// ---@param speed number
// ---@return nil
// --- Return jump speed.
// ---@return number
// --- Set maximum walkable slope angle in degrees.
// ---@param degrees number
// ---@return nil
// --- Return maximum walkable slope angle in degrees.
// ---@return number
// --- Set step height.
// ---@param height number
// ---@return nil
// --- Return step height.
// ---@return number
// --- Set stick to floor distance.
// ---@param distance number
// ---@return nil
// --- Return stick to floor distance.
// ---@return number
// --- Set penetration recovery speed.
// ---@param speed number
// ---@return nil
// --- Return penetration recovery speed.
// ---@return number
// --- Set enhanced internal edge removal.
// ---@param enable boolean
// ---@return nil
// --- Return true if enhanced internal edge removal is enabled.
// ---@return boolean
// --- Set max num hits.
// ---@param maxHits integer
// ---@return nil
// --- Return max num hits.
// ---@return integer
// --- Persistent movement intent consumed on every VoxelPhysicsWorld update.
// ---@param velocity Vector3
// ---@return nil
// --- Return movement intent; remote replicas read the latest server value.
// ---@return Vector3
// --- Return actual world-space velocity in m/s; remote replicas read the latest server value.
// ---@return Vector3
// --- Set linear velocity in world space, in metres per second.
// ---@param velocity Vector3
// ---@return nil
// --- Return walkable support state; remote replicas read the latest server ground state.
// ---@return boolean
// --- Return ground state; remote replicas read the latest server value.
// ---@return VoxelCharacterGroundState
// --- Return stable support normal; remote replicas read the latest server value.
// ---@return Vector3
// --- Return stable support velocity; remote replicas read the latest server value.
// ---@return Vector3
// --- Return swimming state; remote replicas read the latest server value.
// ---@return boolean
// --- Return contact-limit state; remote replicas read the latest server value.
// ---@return boolean
// --- Return whether a local solver exists. Remote replicas remain false even when state is synchronized.
// ---@return boolean
export class SourceFacts {
  private constructor() {}
  public static readonly entries: readonly MakerApiEntry[] = [
    {
      source: '.emmylua/VoxelCharacterController.d.lua',
      line: 6,
      kind: 'alias',
      owner: '',
      name: 'VoxelCharacterGroundState',
      documentation: 'VoxelCharacterGroundState enum values',
      invocation: 'global',
      declaration: 'VoxelCharacterGroundState integer',
      annotations: [],
    },
    {
      source: '.emmylua/VoxelCharacterController.d.lua',
      line: 10,
      kind: 'value',
      owner: '',
      name: 'VOXEL_CHARACTER_ON_GROUND',
      documentation: 'Supported by a walkable surface.',
      invocation: 'global',
      declaration: 'VOXEL_CHARACTER_ON_GROUND = 0',
      annotations: ['@type VoxelCharacterGroundState'],
    },
    {
      source: '.emmylua/VoxelCharacterController.d.lua',
      line: 13,
      kind: 'value',
      owner: '',
      name: 'VOXEL_CHARACTER_ON_STEEP_GROUND',
      documentation: 'Touching support that exceeds the configured maximum slope.',
      invocation: 'global',
      declaration: 'VOXEL_CHARACTER_ON_STEEP_GROUND = VOXEL_CHARACTER_ON_STEEP_GROUND',
      annotations: ['@type VoxelCharacterGroundState'],
    },
    {
      source: '.emmylua/VoxelCharacterController.d.lua',
      line: 16,
      kind: 'value',
      owner: '',
      name: 'VOXEL_CHARACTER_NOT_SUPPORTED',
      documentation: 'Touching geometry without stable supporting contact.',
      invocation: 'global',
      declaration: 'VOXEL_CHARACTER_NOT_SUPPORTED = VOXEL_CHARACTER_NOT_SUPPORTED',
      annotations: ['@type VoxelCharacterGroundState'],
    },
    {
      source: '.emmylua/VoxelCharacterController.d.lua',
      line: 19,
      kind: 'value',
      owner: '',
      name: 'VOXEL_CHARACTER_IN_AIR',
      documentation: 'No supporting contact.',
      invocation: 'global',
      declaration: 'VOXEL_CHARACTER_IN_AIR = VOXEL_CHARACTER_IN_AIR',
      annotations: ['@type VoxelCharacterGroundState'],
    },
    {
      source: '.emmylua/VoxelCharacterController.d.lua',
      line: 21,
      kind: 'class',
      owner: '',
      name: 'VoxelCharacterController',
      documentation: '',
      invocation: 'global',
      declaration: 'VoxelCharacterController : Component',
      annotations: [],
    },
    {
      source: '.emmylua/VoxelCharacterController.d.lua',
      line: 22,
      kind: 'field',
      owner: 'VoxelCharacterController',
      name: 'collisionLayer',
      documentation: '',
      invocation: 'instance',
      declaration:
        'collisionLayer integer Character collision category bits; default 1. With mask 0xffffffff, defaults bypass volume layer/mask checks.',
      annotations: [],
    },
    {
      source: '.emmylua/VoxelCharacterController.d.lua',
      line: 23,
      kind: 'field',
      owner: 'VoxelCharacterController',
      name: 'collisionMask',
      documentation: '',
      invocation: 'instance',
      declaration:
        'collisionMask integer Accepted VoxelVolume layers; default 0xffffffff. Zero disables body contacts, including ground support. Custom filtering is enabled only while layer or mask differs from its default.',
      annotations: [],
    },
    {
      source: '.emmylua/VoxelCharacterController.d.lua',
      line: 24,
      kind: 'field',
      owner: 'VoxelCharacterController',
      name: 'height',
      documentation: '',
      invocation: 'instance',
      declaration: 'height number',
      annotations: [],
    },
    {
      source: '.emmylua/VoxelCharacterController.d.lua',
      line: 25,
      kind: 'field',
      owner: 'VoxelCharacterController',
      name: 'radius',
      documentation: '',
      invocation: 'instance',
      declaration: 'radius number',
      annotations: [],
    },
    {
      source: '.emmylua/VoxelCharacterController.d.lua',
      line: 26,
      kind: 'field',
      owner: 'VoxelCharacterController',
      name: 'supportRadius',
      documentation: '',
      invocation: 'instance',
      declaration: 'supportRadius number',
      annotations: [],
    },
    {
      source: '.emmylua/VoxelCharacterController.d.lua',
      line: 27,
      kind: 'field',
      owner: 'VoxelCharacterController',
      name: 'gravityFactor',
      documentation: '',
      invocation: 'instance',
      declaration: 'gravityFactor number',
      annotations: [],
    },
    {
      source: '.emmylua/VoxelCharacterController.d.lua',
      line: 28,
      kind: 'field',
      owner: 'VoxelCharacterController',
      name: 'mass',
      documentation: '',
      invocation: 'instance',
      declaration: 'mass number',
      annotations: [],
    },
    {
      source: '.emmylua/VoxelCharacterController.d.lua',
      line: 29,
      kind: 'field',
      owner: 'VoxelCharacterController',
      name: 'maxStrength',
      documentation: '',
      invocation: 'instance',
      declaration: 'maxStrength number',
      annotations: [],
    },
    {
      source: '.emmylua/VoxelCharacterController.d.lua',
      line: 30,
      kind: 'field',
      owner: 'VoxelCharacterController',
      name: 'jumpSpeed',
      documentation: '',
      invocation: 'instance',
      declaration: 'jumpSpeed number',
      annotations: [],
    },
    {
      source: '.emmylua/VoxelCharacterController.d.lua',
      line: 31,
      kind: 'field',
      owner: 'VoxelCharacterController',
      name: 'maxSlopeAngle',
      documentation: '',
      invocation: 'instance',
      declaration: 'maxSlopeAngle number',
      annotations: [],
    },
    {
      source: '.emmylua/VoxelCharacterController.d.lua',
      line: 32,
      kind: 'field',
      owner: 'VoxelCharacterController',
      name: 'stepHeight',
      documentation: '',
      invocation: 'instance',
      declaration: 'stepHeight number',
      annotations: [],
    },
    {
      source: '.emmylua/VoxelCharacterController.d.lua',
      line: 33,
      kind: 'field',
      owner: 'VoxelCharacterController',
      name: 'stickToFloorDistance',
      documentation: '',
      invocation: 'instance',
      declaration: 'stickToFloorDistance number',
      annotations: [],
    },
    {
      source: '.emmylua/VoxelCharacterController.d.lua',
      line: 34,
      kind: 'field',
      owner: 'VoxelCharacterController',
      name: 'penetrationRecoverySpeed',
      documentation: '',
      invocation: 'instance',
      declaration: 'penetrationRecoverySpeed number',
      annotations: [],
    },
    {
      source: '.emmylua/VoxelCharacterController.d.lua',
      line: 35,
      kind: 'field',
      owner: 'VoxelCharacterController',
      name: 'enhancedInternalEdgeRemoval',
      documentation: '',
      invocation: 'instance',
      declaration: 'enhancedInternalEdgeRemoval boolean',
      annotations: [],
    },
    {
      source: '.emmylua/VoxelCharacterController.d.lua',
      line: 36,
      kind: 'field',
      owner: 'VoxelCharacterController',
      name: 'maxNumHits',
      documentation: '',
      invocation: 'instance',
      declaration: 'maxNumHits integer',
      annotations: [],
    },
    {
      source: '.emmylua/VoxelCharacterController.d.lua',
      line: 37,
      kind: 'field',
      owner: 'VoxelCharacterController',
      name: 'desiredVelocity',
      documentation: '',
      invocation: 'instance',
      declaration: 'desiredVelocity Vector3',
      annotations: [],
    },
    {
      source: '.emmylua/VoxelCharacterController.d.lua',
      line: 38,
      kind: 'field',
      owner: 'VoxelCharacterController',
      name: 'linearVelocity',
      documentation: '',
      invocation: 'instance',
      declaration: 'linearVelocity Vector3',
      annotations: [],
    },
    {
      source: '.emmylua/VoxelCharacterController.d.lua',
      line: 39,
      kind: 'field',
      owner: 'VoxelCharacterController',
      name: 'onGround',
      documentation: '',
      invocation: 'instance',
      declaration: 'onGround boolean',
      annotations: [],
    },
    {
      source: '.emmylua/VoxelCharacterController.d.lua',
      line: 40,
      kind: 'field',
      owner: 'VoxelCharacterController',
      name: 'groundState',
      documentation: '',
      invocation: 'instance',
      declaration: 'groundState VoxelCharacterGroundState',
      annotations: [],
    },
    {
      source: '.emmylua/VoxelCharacterController.d.lua',
      line: 41,
      kind: 'field',
      owner: 'VoxelCharacterController',
      name: 'groundNormal',
      documentation: '',
      invocation: 'instance',
      declaration: 'groundNormal Vector3',
      annotations: [],
    },
    {
      source: '.emmylua/VoxelCharacterController.d.lua',
      line: 42,
      kind: 'field',
      owner: 'VoxelCharacterController',
      name: 'groundVelocity',
      documentation: '',
      invocation: 'instance',
      declaration: 'groundVelocity Vector3',
      annotations: [],
    },
    {
      source: '.emmylua/VoxelCharacterController.d.lua',
      line: 43,
      kind: 'field',
      owner: 'VoxelCharacterController',
      name: 'swimming',
      documentation: '',
      invocation: 'instance',
      declaration: 'swimming boolean',
      annotations: [],
    },
    {
      source: '.emmylua/VoxelCharacterController.d.lua',
      line: 44,
      kind: 'field',
      owner: 'VoxelCharacterController',
      name: 'maxHitsExceeded',
      documentation: '',
      invocation: 'instance',
      declaration: 'maxHitsExceeded boolean',
      annotations: [],
    },
    {
      source: '.emmylua/VoxelCharacterController.d.lua',
      line: 45,
      kind: 'field',
      owner: 'VoxelCharacterController',
      name: 'created',
      documentation: '',
      invocation: 'instance',
      declaration: 'created boolean',
      annotations: [],
    },
    {
      source: '.emmylua/VoxelCharacterController.d.lua',
      line: 46,
      kind: 'value',
      owner: '',
      name: 'VoxelCharacterController',
      documentation: '',
      invocation: 'global',
      declaration: 'VoxelCharacterController = {}',
      annotations: [],
    },
    {
      source: '.emmylua/VoxelCharacterController.d.lua',
      line: 50,
      kind: 'function',
      owner: 'VoxelCharacterController',
      name: 'Jump',
      documentation: 'Queue a jump using the configured jump speed.',
      invocation: 'instance',
      declaration: 'VoxelCharacterController:Jump() end',
      annotations: ['@return nil'],
    },
    {
      source: '.emmylua/VoxelCharacterController.d.lua',
      line: 55,
      kind: 'function',
      owner: 'VoxelCharacterController',
      name: 'Jump',
      documentation:
        'Queue a jump for the next world update. Repeated requests keep the strongest one.',
      invocation: 'instance',
      declaration: 'VoxelCharacterController:Jump(speed) end',
      annotations: ['@param speed number', '@return nil'],
    },
    {
      source: '.emmylua/VoxelCharacterController.d.lua',
      line: 60,
      kind: 'function',
      owner: 'VoxelCharacterController',
      name: 'Teleport',
      documentation: 'Teleport both the virtual character and its Node. Position is at the feet.',
      invocation: 'instance',
      declaration: 'VoxelCharacterController:Teleport(worldPosition) end',
      annotations: ['@param worldPosition Vector3', '@return nil'],
    },
    {
      source: '.emmylua/VoxelCharacterController.d.lua',
      line: 68,
      kind: 'function',
      owner: 'VoxelCharacterController',
      name: 'SetCollisionLayer',
      documentation:
        "Set the character's collision category bits. Default is 1. When layer is 1 and mask is\nM_MAX_UNSIGNED, preserve legacy collisions without checking VoxelVolume layer/mask bits.\nExisting body-layer exclusions still apply.\nOtherwise, both the volume's mask and the character's mask must accept the other's layer.",
      invocation: 'instance',
      declaration: 'VoxelCharacterController:SetCollisionLayer(layer) end',
      annotations: ['@param layer integer', '@return nil'],
    },
    {
      source: '.emmylua/VoxelCharacterController.d.lua',
      line: 72,
      kind: 'function',
      owner: 'VoxelCharacterController',
      name: 'GetCollisionLayer',
      documentation: "Return the character's collision category bits.",
      invocation: 'instance',
      declaration: 'VoxelCharacterController:GetCollisionLayer() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/VoxelCharacterController.d.lua',
      line: 79,
      kind: 'function',
      owner: 'VoxelCharacterController',
      name: 'SetCollisionMask',
      documentation:
        'Set accepted VoxelVolume collision layers. Default is M_MAX_UNSIGNED; zero ignores all bodies.\nRestoring both layer and mask to their defaults disables custom filtering again.\nChanges affect the next physics update and subsequent capsule shape checks.',
      invocation: 'instance',
      declaration: 'VoxelCharacterController:SetCollisionMask(mask) end',
      annotations: ['@param mask integer', '@return nil'],
    },
    {
      source: '.emmylua/VoxelCharacterController.d.lua',
      line: 83,
      kind: 'function',
      owner: 'VoxelCharacterController',
      name: 'GetCollisionMask',
      documentation: 'Return the accepted VoxelVolume collision layers.',
      invocation: 'instance',
      declaration: 'VoxelCharacterController:GetCollisionMask() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/VoxelCharacterController.d.lua',
      line: 88,
      kind: 'function',
      owner: 'VoxelCharacterController',
      name: 'SetHeight',
      documentation: 'Set height.',
      invocation: 'instance',
      declaration: 'VoxelCharacterController:SetHeight(height) end',
      annotations: ['@param height number', '@return nil'],
    },
    {
      source: '.emmylua/VoxelCharacterController.d.lua',
      line: 92,
      kind: 'function',
      owner: 'VoxelCharacterController',
      name: 'GetHeight',
      documentation: 'Return height.',
      invocation: 'instance',
      declaration: 'VoxelCharacterController:GetHeight() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/VoxelCharacterController.d.lua',
      line: 97,
      kind: 'function',
      owner: 'VoxelCharacterController',
      name: 'SetRadius',
      documentation: 'Set radius.',
      invocation: 'instance',
      declaration: 'VoxelCharacterController:SetRadius(radius) end',
      annotations: ['@param radius number', '@return nil'],
    },
    {
      source: '.emmylua/VoxelCharacterController.d.lua',
      line: 101,
      kind: 'function',
      owner: 'VoxelCharacterController',
      name: 'GetRadius',
      documentation: 'Return radius.',
      invocation: 'instance',
      declaration: 'VoxelCharacterController:GetRadius() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/VoxelCharacterController.d.lua',
      line: 108,
      kind: 'function',
      owner: 'VoxelCharacterController',
      name: 'SetSupportRadius',
      documentation:
        'Horizontal radius of the lower capsule region that may count as support. Contacts outside\nthis radius remain valid collisions but do not make the character grounded; values are\nclamped to [0, Radius].',
      invocation: 'instance',
      declaration: 'VoxelCharacterController:SetSupportRadius(radius) end',
      annotations: ['@param radius number', '@return nil'],
    },
    {
      source: '.emmylua/VoxelCharacterController.d.lua',
      line: 112,
      kind: 'function',
      owner: 'VoxelCharacterController',
      name: 'GetSupportRadius',
      documentation: 'Return support radius.',
      invocation: 'instance',
      declaration: 'VoxelCharacterController:GetSupportRadius() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/VoxelCharacterController.d.lua',
      line: 117,
      kind: 'function',
      owner: 'VoxelCharacterController',
      name: 'SetGravityFactor',
      documentation: 'Set gravity factor.',
      invocation: 'instance',
      declaration: 'VoxelCharacterController:SetGravityFactor(factor) end',
      annotations: ['@param factor number', '@return nil'],
    },
    {
      source: '.emmylua/VoxelCharacterController.d.lua',
      line: 121,
      kind: 'function',
      owner: 'VoxelCharacterController',
      name: 'GetGravityFactor',
      documentation: 'Return gravity factor.',
      invocation: 'instance',
      declaration: 'VoxelCharacterController:GetGravityFactor() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/VoxelCharacterController.d.lua',
      line: 126,
      kind: 'function',
      owner: 'VoxelCharacterController',
      name: 'SetMass',
      documentation: 'Set mass.',
      invocation: 'instance',
      declaration: 'VoxelCharacterController:SetMass(mass) end',
      annotations: ['@param mass number', '@return nil'],
    },
    {
      source: '.emmylua/VoxelCharacterController.d.lua',
      line: 130,
      kind: 'function',
      owner: 'VoxelCharacterController',
      name: 'GetMass',
      documentation: 'Return mass.',
      invocation: 'instance',
      declaration: 'VoxelCharacterController:GetMass() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/VoxelCharacterController.d.lua',
      line: 135,
      kind: 'function',
      owner: 'VoxelCharacterController',
      name: 'SetMaxStrength',
      documentation: 'Set max strength.',
      invocation: 'instance',
      declaration: 'VoxelCharacterController:SetMaxStrength(strength) end',
      annotations: ['@param strength number', '@return nil'],
    },
    {
      source: '.emmylua/VoxelCharacterController.d.lua',
      line: 139,
      kind: 'function',
      owner: 'VoxelCharacterController',
      name: 'GetMaxStrength',
      documentation: 'Return max strength.',
      invocation: 'instance',
      declaration: 'VoxelCharacterController:GetMaxStrength() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/VoxelCharacterController.d.lua',
      line: 144,
      kind: 'function',
      owner: 'VoxelCharacterController',
      name: 'SetJumpSpeed',
      documentation: 'Set jump speed.',
      invocation: 'instance',
      declaration: 'VoxelCharacterController:SetJumpSpeed(speed) end',
      annotations: ['@param speed number', '@return nil'],
    },
    {
      source: '.emmylua/VoxelCharacterController.d.lua',
      line: 148,
      kind: 'function',
      owner: 'VoxelCharacterController',
      name: 'GetJumpSpeed',
      documentation: 'Return jump speed.',
      invocation: 'instance',
      declaration: 'VoxelCharacterController:GetJumpSpeed() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/VoxelCharacterController.d.lua',
      line: 153,
      kind: 'function',
      owner: 'VoxelCharacterController',
      name: 'SetMaxSlopeAngle',
      documentation: 'Set maximum walkable slope angle in degrees.',
      invocation: 'instance',
      declaration: 'VoxelCharacterController:SetMaxSlopeAngle(degrees) end',
      annotations: ['@param degrees number', '@return nil'],
    },
    {
      source: '.emmylua/VoxelCharacterController.d.lua',
      line: 157,
      kind: 'function',
      owner: 'VoxelCharacterController',
      name: 'GetMaxSlopeAngle',
      documentation: 'Return maximum walkable slope angle in degrees.',
      invocation: 'instance',
      declaration: 'VoxelCharacterController:GetMaxSlopeAngle() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/VoxelCharacterController.d.lua',
      line: 162,
      kind: 'function',
      owner: 'VoxelCharacterController',
      name: 'SetStepHeight',
      documentation: 'Set step height.',
      invocation: 'instance',
      declaration: 'VoxelCharacterController:SetStepHeight(height) end',
      annotations: ['@param height number', '@return nil'],
    },
    {
      source: '.emmylua/VoxelCharacterController.d.lua',
      line: 166,
      kind: 'function',
      owner: 'VoxelCharacterController',
      name: 'GetStepHeight',
      documentation: 'Return step height.',
      invocation: 'instance',
      declaration: 'VoxelCharacterController:GetStepHeight() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/VoxelCharacterController.d.lua',
      line: 171,
      kind: 'function',
      owner: 'VoxelCharacterController',
      name: 'SetStickToFloorDistance',
      documentation: 'Set stick to floor distance.',
      invocation: 'instance',
      declaration: 'VoxelCharacterController:SetStickToFloorDistance(distance) end',
      annotations: ['@param distance number', '@return nil'],
    },
    {
      source: '.emmylua/VoxelCharacterController.d.lua',
      line: 175,
      kind: 'function',
      owner: 'VoxelCharacterController',
      name: 'GetStickToFloorDistance',
      documentation: 'Return stick to floor distance.',
      invocation: 'instance',
      declaration: 'VoxelCharacterController:GetStickToFloorDistance() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/VoxelCharacterController.d.lua',
      line: 180,
      kind: 'function',
      owner: 'VoxelCharacterController',
      name: 'SetPenetrationRecoverySpeed',
      documentation: 'Set penetration recovery speed.',
      invocation: 'instance',
      declaration: 'VoxelCharacterController:SetPenetrationRecoverySpeed(speed) end',
      annotations: ['@param speed number', '@return nil'],
    },
    {
      source: '.emmylua/VoxelCharacterController.d.lua',
      line: 184,
      kind: 'function',
      owner: 'VoxelCharacterController',
      name: 'GetPenetrationRecoverySpeed',
      documentation: 'Return penetration recovery speed.',
      invocation: 'instance',
      declaration: 'VoxelCharacterController:GetPenetrationRecoverySpeed() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/VoxelCharacterController.d.lua',
      line: 189,
      kind: 'function',
      owner: 'VoxelCharacterController',
      name: 'SetEnhancedInternalEdgeRemoval',
      documentation: 'Set enhanced internal edge removal.',
      invocation: 'instance',
      declaration: 'VoxelCharacterController:SetEnhancedInternalEdgeRemoval(enable) end',
      annotations: ['@param enable boolean', '@return nil'],
    },
    {
      source: '.emmylua/VoxelCharacterController.d.lua',
      line: 193,
      kind: 'function',
      owner: 'VoxelCharacterController',
      name: 'GetEnhancedInternalEdgeRemoval',
      documentation: 'Return true if enhanced internal edge removal is enabled.',
      invocation: 'instance',
      declaration: 'VoxelCharacterController:GetEnhancedInternalEdgeRemoval() end',
      annotations: ['@return boolean'],
    },
    {
      source: '.emmylua/VoxelCharacterController.d.lua',
      line: 198,
      kind: 'function',
      owner: 'VoxelCharacterController',
      name: 'SetMaxNumHits',
      documentation: 'Set max num hits.',
      invocation: 'instance',
      declaration: 'VoxelCharacterController:SetMaxNumHits(maxHits) end',
      annotations: ['@param maxHits integer', '@return nil'],
    },
    {
      source: '.emmylua/VoxelCharacterController.d.lua',
      line: 202,
      kind: 'function',
      owner: 'VoxelCharacterController',
      name: 'GetMaxNumHits',
      documentation: 'Return max num hits.',
      invocation: 'instance',
      declaration: 'VoxelCharacterController:GetMaxNumHits() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/VoxelCharacterController.d.lua',
      line: 207,
      kind: 'function',
      owner: 'VoxelCharacterController',
      name: 'SetDesiredVelocity',
      documentation: 'Persistent movement intent consumed on every VoxelPhysicsWorld update.',
      invocation: 'instance',
      declaration: 'VoxelCharacterController:SetDesiredVelocity(velocity) end',
      annotations: ['@param velocity Vector3', '@return nil'],
    },
    {
      source: '.emmylua/VoxelCharacterController.d.lua',
      line: 211,
      kind: 'function',
      owner: 'VoxelCharacterController',
      name: 'GetDesiredVelocity',
      documentation: 'Return movement intent; remote replicas read the latest server value.',
      invocation: 'instance',
      declaration: 'VoxelCharacterController:GetDesiredVelocity() end',
      annotations: ['@return Vector3'],
    },
    {
      source: '.emmylua/VoxelCharacterController.d.lua',
      line: 215,
      kind: 'function',
      owner: 'VoxelCharacterController',
      name: 'GetLinearVelocity',
      documentation:
        'Return actual world-space velocity in m/s; remote replicas read the latest server value.',
      invocation: 'instance',
      declaration: 'VoxelCharacterController:GetLinearVelocity() end',
      annotations: ['@return Vector3'],
    },
    {
      source: '.emmylua/VoxelCharacterController.d.lua',
      line: 220,
      kind: 'function',
      owner: 'VoxelCharacterController',
      name: 'SetLinearVelocity',
      documentation: 'Set linear velocity in world space, in metres per second.',
      invocation: 'instance',
      declaration: 'VoxelCharacterController:SetLinearVelocity(velocity) end',
      annotations: ['@param velocity Vector3', '@return nil'],
    },
    {
      source: '.emmylua/VoxelCharacterController.d.lua',
      line: 224,
      kind: 'function',
      owner: 'VoxelCharacterController',
      name: 'IsOnGround',
      documentation:
        'Return walkable support state; remote replicas read the latest server ground state.',
      invocation: 'instance',
      declaration: 'VoxelCharacterController:IsOnGround() end',
      annotations: ['@return boolean'],
    },
    {
      source: '.emmylua/VoxelCharacterController.d.lua',
      line: 228,
      kind: 'function',
      owner: 'VoxelCharacterController',
      name: 'GetGroundState',
      documentation: 'Return ground state; remote replicas read the latest server value.',
      invocation: 'instance',
      declaration: 'VoxelCharacterController:GetGroundState() end',
      annotations: ['@return VoxelCharacterGroundState'],
    },
    {
      source: '.emmylua/VoxelCharacterController.d.lua',
      line: 232,
      kind: 'function',
      owner: 'VoxelCharacterController',
      name: 'GetGroundNormal',
      documentation: 'Return stable support normal; remote replicas read the latest server value.',
      invocation: 'instance',
      declaration: 'VoxelCharacterController:GetGroundNormal() end',
      annotations: ['@return Vector3'],
    },
    {
      source: '.emmylua/VoxelCharacterController.d.lua',
      line: 236,
      kind: 'function',
      owner: 'VoxelCharacterController',
      name: 'GetGroundVelocity',
      documentation:
        'Return stable support velocity; remote replicas read the latest server value.',
      invocation: 'instance',
      declaration: 'VoxelCharacterController:GetGroundVelocity() end',
      annotations: ['@return Vector3'],
    },
    {
      source: '.emmylua/VoxelCharacterController.d.lua',
      line: 240,
      kind: 'function',
      owner: 'VoxelCharacterController',
      name: 'IsSwimming',
      documentation: 'Return swimming state; remote replicas read the latest server value.',
      invocation: 'instance',
      declaration: 'VoxelCharacterController:IsSwimming() end',
      annotations: ['@return boolean'],
    },
    {
      source: '.emmylua/VoxelCharacterController.d.lua',
      line: 244,
      kind: 'function',
      owner: 'VoxelCharacterController',
      name: 'GetMaxHitsExceeded',
      documentation: 'Return contact-limit state; remote replicas read the latest server value.',
      invocation: 'instance',
      declaration: 'VoxelCharacterController:GetMaxHitsExceeded() end',
      annotations: ['@return boolean'],
    },
    {
      source: '.emmylua/VoxelCharacterController.d.lua',
      line: 248,
      kind: 'function',
      owner: 'VoxelCharacterController',
      name: 'IsCreated',
      documentation:
        'Return whether a local solver exists. Remote replicas remain false even when state is synchronized.',
      invocation: 'instance',
      declaration: 'VoxelCharacterController:IsCreated() end',
      annotations: ['@return boolean'],
    },
  ]
}
