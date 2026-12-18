import type { MakerApiEntry } from '../MakerApiFacts.ts'
// ---@meta
// --- Auto-generated from VoxelPhysics/VoxelConstraint
// --- VoxelConstraintType enum values
// ---@alias VoxelConstraintType integer
// ---@type VoxelConstraintType
// --- One rotational degree of freedom around the local constraint axis.
// ---@type VoxelConstraintType
// --- Lock all relative translation and rotation.
// ---@type VoxelConstraintType
// --- One translational degree of freedom along the local constraint axis.
// ---@type VoxelConstraintType
// --- Three-degree-of-freedom point joint for hitches and shackles.
// ---@class VoxelConstraint : Component
// ---@field constraintType VoxelConstraintType
// ---@field otherVolume VoxelVolume
// ---@field ownVolume VoxelVolume
// ---@field position Vector3
// ---@field rotation Quaternion
// ---@field otherPosition Vector3
// ---@field otherRotation Quaternion
// ---@field worldPosition Vector3
// ---@field disableCollision boolean
// ---@field maxFrictionForce number
// ---@field maxFrictionTorque number
// ---@field axisAngularDamping number
// ---@field axisAngularDampingMaxTorque number
// ---@field solverVelocitySteps integer
// ---@field solverPositionSteps integer
// ---@field angularLimitMin number
// ---@field angularLimitMax number
// ---@field linearLimitMin number
// ---@field linearLimitMax number
// ---@field linearSpring boolean
// ---@field linearSpringRestPosition number
// ---@field linearSpringStiffness number
// ---@field linearSpringDamping number
// ---@field built boolean
// ---@field suspended boolean
// ---@field reactionForce Vector3
// ---@field reactionTorque Vector3
// ---@field hingeAngle number
// ---@field sliderPosition number
// --- Set constraint type.
// ---@param type VoxelConstraintType
// ---@return nil
// --- Return constraint type.
// ---@return VoxelConstraintType
// --- Set endpoint B. Endpoint A is the VoxelVolume on this component's Node. Endpoint B is
// --- kept by Node ID, and a Node that leaves the scene gets a new ID when it is put back, so
// --- call this again after endpoint B's Node returns. Endpoint A returning needs nothing: the
// --- joint is rebuilt with it.
// ---@param volume VoxelVolume
// ---@return nil
// --- Return own volume.
// ---@return VoxelVolume
// --- Return other volume.
// ---@return VoxelVolume
// --- Endpoint A frame in volume-local space. Hinge uses local Z; slider uses local X as its axis.
// ---@param position Vector3
// ---@return nil
// --- Return the constraint anchor in the owning volume's local space.
// ---@return Vector3
// --- Set rotation.
// ---@param rotation Quaternion
// ---@return nil
// --- Return the constraint frame rotation in the owning volume's local space.
// ---@return Quaternion
// --- Endpoint B frame in the other volume's local space.
// ---@param position Vector3
// ---@return nil
// --- Return the constraint anchor in the other volume's local space.
// ---@return Vector3
// --- Set other rotation.
// ---@param rotation Quaternion
// ---@return nil
// --- Return the constraint frame rotation in the other volume's local space.
// ---@return Quaternion
// --- Move both local frame origins to the same world-space point without changing their axes.
// ---@param position Vector3
// ---@return nil
// --- Return the constraint anchor in world space.
// ---@return Vector3
// --- Disable contacts between the two endpoint members while this constraint exists.
// ---@param disable boolean
// ---@return nil
// --- Return true if contacts between the endpoint volumes are disabled.
// ---@return boolean
// --- Drive a hinge at degrees per second. maxTorque <= 0 disables the motor.
// ---@param targetDegreesPerSecond number
// ---@param maxTorque number
// ---@return nil
// --- Drive a slider at metres per second. maxForce <= 0 disables the motor.
// ---@param targetMetersPerSecond number
// ---@param maxForce number
// ---@return nil
// --- Drive a hinge toward a periodic angle in degrees, normalized before applying limits.
// --- maxTorque <= 0 disables the servo; maxSpeedDegreesPerSecond <= 0 removes the explicit speed limit.
// ---@param targetAngleDegrees number
// ---@param maxTorque number
// ---@param maxSpeedDegreesPerSecond number
// ---@return nil
// --- Disable the explicit motor. An enabled slider spring remains active.
// ---@return nil
// --- Set max friction force.
// ---@param force number
// ---@return nil
// --- Return max friction force.
// ---@return number
// --- Set max friction torque.
// ---@param torque number
// ---@return nil
// --- Return max friction torque.
// ---@return number
// --- Set hinge stops in degrees. minimum >= maximum removes the limits.
// ---@param minimumDegrees number
// ---@param maximumDegrees number
// ---@return nil
// --- Set slider stops in metres. minimum >= maximum removes the limits.
// ---@param minimumMeters number
// ---@param maximumMeters number
// ---@return nil
// --- Configure a slider spring in physical units. This setting is retained but inactive for non-slider constraints.
// ---@param restPositionMeters number
// ---@param stiffnessNewtonsPerMeter number
// ---@param dampingNewtonSecondsPerMeter number
// ---@return nil
// --- Disable the slider spring without changing the authored spring values.
// ---@return nil
// --- Return true if the slider spring is enabled.
// ---@return boolean
// --- Return the slider spring rest position in metres.
// ---@return number
// --- Return the slider spring stiffness in newtons per metre.
// ---@return number
// --- Return the slider spring damping in newton-seconds per metre.
// ---@return number
// --- Apply damping around the constraint axis without damping the other angular axes.
// ---@param damping number
// ---@param maxTorque? number
// ---@return nil
// --- Return axis angular damping.
// ---@return number
// --- Return axis angular damping max torque.
// ---@return number
// --- Override solver velocity steps for this constraint's physics island. Values are clamped to 0..255;
// --- zero uses the world default.
// ---@param steps integer
// ---@return nil
// --- Return the solver velocity-step override. Zero uses the world default.
// ---@return integer
// --- Override solver position steps for this constraint's physics island. Values are clamped to 0..255;
// --- zero uses the world default.
// ---@param steps integer
// ---@return nil
// --- Return the solver position-step override. Zero uses the world default.
// ---@return integer
// --- Return angular limit min.
// ---@return number
// --- Return angular limit max.
// ---@return number
// --- Return linear limit min.
// ---@return number
// --- Return linear limit max.
// ---@return number
// --- (Re)create the solver joint from current settings. Returns false when either volume
// --- has no body yet — ApplyAttributes then queues a retry on the world.
// ---@return boolean
// --- Return true if the runtime constraint has been created.
// ---@return boolean
// --- True while both endpoints resolve to the same assembly body. The persisted
// --- settings are kept and rebuilt automatically after either endpoint detaches.
// ---@return boolean
// --- Live joint state for gameplay (arm angle readouts).
// ---@return number
// --- Return slider position.
// ---@return number
// --- Return the average world-space force applied to endpoint A during the last solver step, in newtons.
// --- Return zero when the runtime constraint was not active in that step.
// ---@return Vector3
// --- Return the average pure world-space torque applied to endpoint A during the last solver step, in newton-metres.
// --- The value excludes torque induced by the constraint force's offset from the body centre of mass.
// ---@return Vector3
export class SourceFacts {
  private constructor() {}
  public static readonly entries: readonly MakerApiEntry[] = [
    {
      source: '.emmylua/VoxelConstraint.d.lua',
      line: 6,
      kind: 'alias',
      owner: '',
      name: 'VoxelConstraintType',
      documentation: 'VoxelConstraintType enum values',
      invocation: 'global',
      declaration: 'VoxelConstraintType integer',
      annotations: [],
    },
    {
      source: '.emmylua/VoxelConstraint.d.lua',
      line: 10,
      kind: 'value',
      owner: '',
      name: 'VOXEL_CONSTRAINT_HINGE',
      documentation: 'One rotational degree of freedom around the local constraint axis.',
      invocation: 'global',
      declaration: 'VOXEL_CONSTRAINT_HINGE = 0',
      annotations: ['@type VoxelConstraintType'],
    },
    {
      source: '.emmylua/VoxelConstraint.d.lua',
      line: 13,
      kind: 'value',
      owner: '',
      name: 'VOXEL_CONSTRAINT_FIXED',
      documentation: 'Lock all relative translation and rotation.',
      invocation: 'global',
      declaration: 'VOXEL_CONSTRAINT_FIXED = VOXEL_CONSTRAINT_FIXED',
      annotations: ['@type VoxelConstraintType'],
    },
    {
      source: '.emmylua/VoxelConstraint.d.lua',
      line: 16,
      kind: 'value',
      owner: '',
      name: 'VOXEL_CONSTRAINT_SLIDER',
      documentation: 'One translational degree of freedom along the local constraint axis.',
      invocation: 'global',
      declaration: 'VOXEL_CONSTRAINT_SLIDER = VOXEL_CONSTRAINT_SLIDER',
      annotations: ['@type VoxelConstraintType'],
    },
    {
      source: '.emmylua/VoxelConstraint.d.lua',
      line: 19,
      kind: 'value',
      owner: '',
      name: 'VOXEL_CONSTRAINT_BALL',
      documentation: 'Three-degree-of-freedom point joint for hitches and shackles.',
      invocation: 'global',
      declaration: 'VOXEL_CONSTRAINT_BALL = VOXEL_CONSTRAINT_BALL',
      annotations: ['@type VoxelConstraintType'],
    },
    {
      source: '.emmylua/VoxelConstraint.d.lua',
      line: 21,
      kind: 'class',
      owner: '',
      name: 'VoxelConstraint',
      documentation: '',
      invocation: 'global',
      declaration: 'VoxelConstraint : Component',
      annotations: [],
    },
    {
      source: '.emmylua/VoxelConstraint.d.lua',
      line: 22,
      kind: 'field',
      owner: 'VoxelConstraint',
      name: 'constraintType',
      documentation: '',
      invocation: 'instance',
      declaration: 'constraintType VoxelConstraintType',
      annotations: [],
    },
    {
      source: '.emmylua/VoxelConstraint.d.lua',
      line: 23,
      kind: 'field',
      owner: 'VoxelConstraint',
      name: 'otherVolume',
      documentation: '',
      invocation: 'instance',
      declaration: 'otherVolume VoxelVolume',
      annotations: [],
    },
    {
      source: '.emmylua/VoxelConstraint.d.lua',
      line: 24,
      kind: 'field',
      owner: 'VoxelConstraint',
      name: 'ownVolume',
      documentation: '',
      invocation: 'instance',
      declaration: 'ownVolume VoxelVolume',
      annotations: [],
    },
    {
      source: '.emmylua/VoxelConstraint.d.lua',
      line: 25,
      kind: 'field',
      owner: 'VoxelConstraint',
      name: 'position',
      documentation: '',
      invocation: 'instance',
      declaration: 'position Vector3',
      annotations: [],
    },
    {
      source: '.emmylua/VoxelConstraint.d.lua',
      line: 26,
      kind: 'field',
      owner: 'VoxelConstraint',
      name: 'rotation',
      documentation: '',
      invocation: 'instance',
      declaration: 'rotation Quaternion',
      annotations: [],
    },
    {
      source: '.emmylua/VoxelConstraint.d.lua',
      line: 27,
      kind: 'field',
      owner: 'VoxelConstraint',
      name: 'otherPosition',
      documentation: '',
      invocation: 'instance',
      declaration: 'otherPosition Vector3',
      annotations: [],
    },
    {
      source: '.emmylua/VoxelConstraint.d.lua',
      line: 28,
      kind: 'field',
      owner: 'VoxelConstraint',
      name: 'otherRotation',
      documentation: '',
      invocation: 'instance',
      declaration: 'otherRotation Quaternion',
      annotations: [],
    },
    {
      source: '.emmylua/VoxelConstraint.d.lua',
      line: 29,
      kind: 'field',
      owner: 'VoxelConstraint',
      name: 'worldPosition',
      documentation: '',
      invocation: 'instance',
      declaration: 'worldPosition Vector3',
      annotations: [],
    },
    {
      source: '.emmylua/VoxelConstraint.d.lua',
      line: 30,
      kind: 'field',
      owner: 'VoxelConstraint',
      name: 'disableCollision',
      documentation: '',
      invocation: 'instance',
      declaration: 'disableCollision boolean',
      annotations: [],
    },
    {
      source: '.emmylua/VoxelConstraint.d.lua',
      line: 31,
      kind: 'field',
      owner: 'VoxelConstraint',
      name: 'maxFrictionForce',
      documentation: '',
      invocation: 'instance',
      declaration: 'maxFrictionForce number',
      annotations: [],
    },
    {
      source: '.emmylua/VoxelConstraint.d.lua',
      line: 32,
      kind: 'field',
      owner: 'VoxelConstraint',
      name: 'maxFrictionTorque',
      documentation: '',
      invocation: 'instance',
      declaration: 'maxFrictionTorque number',
      annotations: [],
    },
    {
      source: '.emmylua/VoxelConstraint.d.lua',
      line: 33,
      kind: 'field',
      owner: 'VoxelConstraint',
      name: 'axisAngularDamping',
      documentation: '',
      invocation: 'instance',
      declaration: 'axisAngularDamping number',
      annotations: [],
    },
    {
      source: '.emmylua/VoxelConstraint.d.lua',
      line: 34,
      kind: 'field',
      owner: 'VoxelConstraint',
      name: 'axisAngularDampingMaxTorque',
      documentation: '',
      invocation: 'instance',
      declaration: 'axisAngularDampingMaxTorque number',
      annotations: [],
    },
    {
      source: '.emmylua/VoxelConstraint.d.lua',
      line: 35,
      kind: 'field',
      owner: 'VoxelConstraint',
      name: 'solverVelocitySteps',
      documentation: '',
      invocation: 'instance',
      declaration: 'solverVelocitySteps integer',
      annotations: [],
    },
    {
      source: '.emmylua/VoxelConstraint.d.lua',
      line: 36,
      kind: 'field',
      owner: 'VoxelConstraint',
      name: 'solverPositionSteps',
      documentation: '',
      invocation: 'instance',
      declaration: 'solverPositionSteps integer',
      annotations: [],
    },
    {
      source: '.emmylua/VoxelConstraint.d.lua',
      line: 37,
      kind: 'field',
      owner: 'VoxelConstraint',
      name: 'angularLimitMin',
      documentation: '',
      invocation: 'instance',
      declaration: 'angularLimitMin number',
      annotations: [],
    },
    {
      source: '.emmylua/VoxelConstraint.d.lua',
      line: 38,
      kind: 'field',
      owner: 'VoxelConstraint',
      name: 'angularLimitMax',
      documentation: '',
      invocation: 'instance',
      declaration: 'angularLimitMax number',
      annotations: [],
    },
    {
      source: '.emmylua/VoxelConstraint.d.lua',
      line: 39,
      kind: 'field',
      owner: 'VoxelConstraint',
      name: 'linearLimitMin',
      documentation: '',
      invocation: 'instance',
      declaration: 'linearLimitMin number',
      annotations: [],
    },
    {
      source: '.emmylua/VoxelConstraint.d.lua',
      line: 40,
      kind: 'field',
      owner: 'VoxelConstraint',
      name: 'linearLimitMax',
      documentation: '',
      invocation: 'instance',
      declaration: 'linearLimitMax number',
      annotations: [],
    },
    {
      source: '.emmylua/VoxelConstraint.d.lua',
      line: 41,
      kind: 'field',
      owner: 'VoxelConstraint',
      name: 'linearSpring',
      documentation: '',
      invocation: 'instance',
      declaration: 'linearSpring boolean',
      annotations: [],
    },
    {
      source: '.emmylua/VoxelConstraint.d.lua',
      line: 42,
      kind: 'field',
      owner: 'VoxelConstraint',
      name: 'linearSpringRestPosition',
      documentation: '',
      invocation: 'instance',
      declaration: 'linearSpringRestPosition number',
      annotations: [],
    },
    {
      source: '.emmylua/VoxelConstraint.d.lua',
      line: 43,
      kind: 'field',
      owner: 'VoxelConstraint',
      name: 'linearSpringStiffness',
      documentation: '',
      invocation: 'instance',
      declaration: 'linearSpringStiffness number',
      annotations: [],
    },
    {
      source: '.emmylua/VoxelConstraint.d.lua',
      line: 44,
      kind: 'field',
      owner: 'VoxelConstraint',
      name: 'linearSpringDamping',
      documentation: '',
      invocation: 'instance',
      declaration: 'linearSpringDamping number',
      annotations: [],
    },
    {
      source: '.emmylua/VoxelConstraint.d.lua',
      line: 45,
      kind: 'field',
      owner: 'VoxelConstraint',
      name: 'built',
      documentation: '',
      invocation: 'instance',
      declaration: 'built boolean',
      annotations: [],
    },
    {
      source: '.emmylua/VoxelConstraint.d.lua',
      line: 46,
      kind: 'field',
      owner: 'VoxelConstraint',
      name: 'suspended',
      documentation: '',
      invocation: 'instance',
      declaration: 'suspended boolean',
      annotations: [],
    },
    {
      source: '.emmylua/VoxelConstraint.d.lua',
      line: 47,
      kind: 'field',
      owner: 'VoxelConstraint',
      name: 'reactionForce',
      documentation: '',
      invocation: 'instance',
      declaration: 'reactionForce Vector3',
      annotations: [],
    },
    {
      source: '.emmylua/VoxelConstraint.d.lua',
      line: 48,
      kind: 'field',
      owner: 'VoxelConstraint',
      name: 'reactionTorque',
      documentation: '',
      invocation: 'instance',
      declaration: 'reactionTorque Vector3',
      annotations: [],
    },
    {
      source: '.emmylua/VoxelConstraint.d.lua',
      line: 49,
      kind: 'field',
      owner: 'VoxelConstraint',
      name: 'hingeAngle',
      documentation: '',
      invocation: 'instance',
      declaration: 'hingeAngle number',
      annotations: [],
    },
    {
      source: '.emmylua/VoxelConstraint.d.lua',
      line: 50,
      kind: 'field',
      owner: 'VoxelConstraint',
      name: 'sliderPosition',
      documentation: '',
      invocation: 'instance',
      declaration: 'sliderPosition number',
      annotations: [],
    },
    {
      source: '.emmylua/VoxelConstraint.d.lua',
      line: 51,
      kind: 'value',
      owner: '',
      name: 'VoxelConstraint',
      documentation: '',
      invocation: 'global',
      declaration: 'VoxelConstraint = {}',
      annotations: [],
    },
    {
      source: '.emmylua/VoxelConstraint.d.lua',
      line: 56,
      kind: 'function',
      owner: 'VoxelConstraint',
      name: 'SetConstraintType',
      documentation: 'Set constraint type.',
      invocation: 'instance',
      declaration: 'VoxelConstraint:SetConstraintType(type) end',
      annotations: ['@param type VoxelConstraintType', '@return nil'],
    },
    {
      source: '.emmylua/VoxelConstraint.d.lua',
      line: 60,
      kind: 'function',
      owner: 'VoxelConstraint',
      name: 'GetConstraintType',
      documentation: 'Return constraint type.',
      invocation: 'instance',
      declaration: 'VoxelConstraint:GetConstraintType() end',
      annotations: ['@return VoxelConstraintType'],
    },
    {
      source: '.emmylua/VoxelConstraint.d.lua',
      line: 68,
      kind: 'function',
      owner: 'VoxelConstraint',
      name: 'SetOtherVolume',
      documentation:
        "Set endpoint B. Endpoint A is the VoxelVolume on this component's Node. Endpoint B is\nkept by Node ID, and a Node that leaves the scene gets a new ID when it is put back, so\ncall this again after endpoint B's Node returns. Endpoint A returning needs nothing: the\njoint is rebuilt with it.",
      invocation: 'instance',
      declaration: 'VoxelConstraint:SetOtherVolume(volume) end',
      annotations: ['@param volume VoxelVolume', '@return nil'],
    },
    {
      source: '.emmylua/VoxelConstraint.d.lua',
      line: 72,
      kind: 'function',
      owner: 'VoxelConstraint',
      name: 'GetOwnVolume',
      documentation: 'Return own volume.',
      invocation: 'instance',
      declaration: 'VoxelConstraint:GetOwnVolume() end',
      annotations: ['@return VoxelVolume'],
    },
    {
      source: '.emmylua/VoxelConstraint.d.lua',
      line: 76,
      kind: 'function',
      owner: 'VoxelConstraint',
      name: 'GetOtherVolume',
      documentation: 'Return other volume.',
      invocation: 'instance',
      declaration: 'VoxelConstraint:GetOtherVolume() end',
      annotations: ['@return VoxelVolume'],
    },
    {
      source: '.emmylua/VoxelConstraint.d.lua',
      line: 81,
      kind: 'function',
      owner: 'VoxelConstraint',
      name: 'SetPosition',
      documentation:
        'Endpoint A frame in volume-local space. Hinge uses local Z; slider uses local X as its axis.',
      invocation: 'instance',
      declaration: 'VoxelConstraint:SetPosition(position) end',
      annotations: ['@param position Vector3', '@return nil'],
    },
    {
      source: '.emmylua/VoxelConstraint.d.lua',
      line: 85,
      kind: 'function',
      owner: 'VoxelConstraint',
      name: 'GetPosition',
      documentation: "Return the constraint anchor in the owning volume's local space.",
      invocation: 'instance',
      declaration: 'VoxelConstraint:GetPosition() end',
      annotations: ['@return Vector3'],
    },
    {
      source: '.emmylua/VoxelConstraint.d.lua',
      line: 90,
      kind: 'function',
      owner: 'VoxelConstraint',
      name: 'SetRotation',
      documentation: 'Set rotation.',
      invocation: 'instance',
      declaration: 'VoxelConstraint:SetRotation(rotation) end',
      annotations: ['@param rotation Quaternion', '@return nil'],
    },
    {
      source: '.emmylua/VoxelConstraint.d.lua',
      line: 94,
      kind: 'function',
      owner: 'VoxelConstraint',
      name: 'GetRotation',
      documentation: "Return the constraint frame rotation in the owning volume's local space.",
      invocation: 'instance',
      declaration: 'VoxelConstraint:GetRotation() end',
      annotations: ['@return Quaternion'],
    },
    {
      source: '.emmylua/VoxelConstraint.d.lua',
      line: 99,
      kind: 'function',
      owner: 'VoxelConstraint',
      name: 'SetOtherPosition',
      documentation: "Endpoint B frame in the other volume's local space.",
      invocation: 'instance',
      declaration: 'VoxelConstraint:SetOtherPosition(position) end',
      annotations: ['@param position Vector3', '@return nil'],
    },
    {
      source: '.emmylua/VoxelConstraint.d.lua',
      line: 103,
      kind: 'function',
      owner: 'VoxelConstraint',
      name: 'GetOtherPosition',
      documentation: "Return the constraint anchor in the other volume's local space.",
      invocation: 'instance',
      declaration: 'VoxelConstraint:GetOtherPosition() end',
      annotations: ['@return Vector3'],
    },
    {
      source: '.emmylua/VoxelConstraint.d.lua',
      line: 108,
      kind: 'function',
      owner: 'VoxelConstraint',
      name: 'SetOtherRotation',
      documentation: 'Set other rotation.',
      invocation: 'instance',
      declaration: 'VoxelConstraint:SetOtherRotation(rotation) end',
      annotations: ['@param rotation Quaternion', '@return nil'],
    },
    {
      source: '.emmylua/VoxelConstraint.d.lua',
      line: 112,
      kind: 'function',
      owner: 'VoxelConstraint',
      name: 'GetOtherRotation',
      documentation: "Return the constraint frame rotation in the other volume's local space.",
      invocation: 'instance',
      declaration: 'VoxelConstraint:GetOtherRotation() end',
      annotations: ['@return Quaternion'],
    },
    {
      source: '.emmylua/VoxelConstraint.d.lua',
      line: 117,
      kind: 'function',
      owner: 'VoxelConstraint',
      name: 'SetWorldPosition',
      documentation:
        'Move both local frame origins to the same world-space point without changing their axes.',
      invocation: 'instance',
      declaration: 'VoxelConstraint:SetWorldPosition(position) end',
      annotations: ['@param position Vector3', '@return nil'],
    },
    {
      source: '.emmylua/VoxelConstraint.d.lua',
      line: 121,
      kind: 'function',
      owner: 'VoxelConstraint',
      name: 'GetWorldPosition',
      documentation: 'Return the constraint anchor in world space.',
      invocation: 'instance',
      declaration: 'VoxelConstraint:GetWorldPosition() end',
      annotations: ['@return Vector3'],
    },
    {
      source: '.emmylua/VoxelConstraint.d.lua',
      line: 126,
      kind: 'function',
      owner: 'VoxelConstraint',
      name: 'SetDisableCollision',
      documentation:
        'Disable contacts between the two endpoint members while this constraint exists.',
      invocation: 'instance',
      declaration: 'VoxelConstraint:SetDisableCollision(disable) end',
      annotations: ['@param disable boolean', '@return nil'],
    },
    {
      source: '.emmylua/VoxelConstraint.d.lua',
      line: 130,
      kind: 'function',
      owner: 'VoxelConstraint',
      name: 'GetDisableCollision',
      documentation: 'Return true if contacts between the endpoint volumes are disabled.',
      invocation: 'instance',
      declaration: 'VoxelConstraint:GetDisableCollision() end',
      annotations: ['@return boolean'],
    },
    {
      source: '.emmylua/VoxelConstraint.d.lua',
      line: 136,
      kind: 'function',
      owner: 'VoxelConstraint',
      name: 'SetAngularMotorVelocity',
      documentation: 'Drive a hinge at degrees per second. maxTorque <= 0 disables the motor.',
      invocation: 'instance',
      declaration: 'VoxelConstraint:SetAngularMotorVelocity(targetDegreesPerSecond, maxTorque) end',
      annotations: [
        '@param targetDegreesPerSecond number',
        '@param maxTorque number',
        '@return nil',
      ],
    },
    {
      source: '.emmylua/VoxelConstraint.d.lua',
      line: 142,
      kind: 'function',
      owner: 'VoxelConstraint',
      name: 'SetLinearMotorVelocity',
      documentation: 'Drive a slider at metres per second. maxForce <= 0 disables the motor.',
      invocation: 'instance',
      declaration: 'VoxelConstraint:SetLinearMotorVelocity(targetMetersPerSecond, maxForce) end',
      annotations: ['@param targetMetersPerSecond number', '@param maxForce number', '@return nil'],
    },
    {
      source: '.emmylua/VoxelConstraint.d.lua',
      line: 150,
      kind: 'function',
      owner: 'VoxelConstraint',
      name: 'SetServo',
      documentation:
        'Drive a hinge toward a periodic angle in degrees, normalized before applying limits.\nmaxTorque <= 0 disables the servo; maxSpeedDegreesPerSecond <= 0 removes the explicit speed limit.',
      invocation: 'instance',
      declaration:
        'VoxelConstraint:SetServo(targetAngleDegrees, maxTorque, maxSpeedDegreesPerSecond) end',
      annotations: [
        '@param targetAngleDegrees number',
        '@param maxTorque number',
        '@param maxSpeedDegreesPerSecond number',
        '@return nil',
      ],
    },
    {
      source: '.emmylua/VoxelConstraint.d.lua',
      line: 154,
      kind: 'function',
      owner: 'VoxelConstraint',
      name: 'DisableMotor',
      documentation: 'Disable the explicit motor. An enabled slider spring remains active.',
      invocation: 'instance',
      declaration: 'VoxelConstraint:DisableMotor() end',
      annotations: ['@return nil'],
    },
    {
      source: '.emmylua/VoxelConstraint.d.lua',
      line: 159,
      kind: 'function',
      owner: 'VoxelConstraint',
      name: 'SetMaxFrictionForce',
      documentation: 'Set max friction force.',
      invocation: 'instance',
      declaration: 'VoxelConstraint:SetMaxFrictionForce(force) end',
      annotations: ['@param force number', '@return nil'],
    },
    {
      source: '.emmylua/VoxelConstraint.d.lua',
      line: 163,
      kind: 'function',
      owner: 'VoxelConstraint',
      name: 'GetMaxFrictionForce',
      documentation: 'Return max friction force.',
      invocation: 'instance',
      declaration: 'VoxelConstraint:GetMaxFrictionForce() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/VoxelConstraint.d.lua',
      line: 168,
      kind: 'function',
      owner: 'VoxelConstraint',
      name: 'SetMaxFrictionTorque',
      documentation: 'Set max friction torque.',
      invocation: 'instance',
      declaration: 'VoxelConstraint:SetMaxFrictionTorque(torque) end',
      annotations: ['@param torque number', '@return nil'],
    },
    {
      source: '.emmylua/VoxelConstraint.d.lua',
      line: 172,
      kind: 'function',
      owner: 'VoxelConstraint',
      name: 'GetMaxFrictionTorque',
      documentation: 'Return max friction torque.',
      invocation: 'instance',
      declaration: 'VoxelConstraint:GetMaxFrictionTorque() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/VoxelConstraint.d.lua',
      line: 178,
      kind: 'function',
      owner: 'VoxelConstraint',
      name: 'SetAngularLimits',
      documentation: 'Set hinge stops in degrees. minimum >= maximum removes the limits.',
      invocation: 'instance',
      declaration: 'VoxelConstraint:SetAngularLimits(minimumDegrees, maximumDegrees) end',
      annotations: ['@param minimumDegrees number', '@param maximumDegrees number', '@return nil'],
    },
    {
      source: '.emmylua/VoxelConstraint.d.lua',
      line: 184,
      kind: 'function',
      owner: 'VoxelConstraint',
      name: 'SetLinearLimits',
      documentation: 'Set slider stops in metres. minimum >= maximum removes the limits.',
      invocation: 'instance',
      declaration: 'VoxelConstraint:SetLinearLimits(minimumMeters, maximumMeters) end',
      annotations: ['@param minimumMeters number', '@param maximumMeters number', '@return nil'],
    },
    {
      source: '.emmylua/VoxelConstraint.d.lua',
      line: 191,
      kind: 'function',
      owner: 'VoxelConstraint',
      name: 'SetLinearSpring',
      documentation:
        'Configure a slider spring in physical units. This setting is retained but inactive for non-slider constraints.',
      invocation: 'instance',
      declaration:
        'VoxelConstraint:SetLinearSpring(restPositionMeters, stiffnessNewtonsPerMeter, dampingNewtonSecondsPerMeter) end',
      annotations: [
        '@param restPositionMeters number',
        '@param stiffnessNewtonsPerMeter number',
        '@param dampingNewtonSecondsPerMeter number',
        '@return nil',
      ],
    },
    {
      source: '.emmylua/VoxelConstraint.d.lua',
      line: 195,
      kind: 'function',
      owner: 'VoxelConstraint',
      name: 'ClearLinearSpring',
      documentation: 'Disable the slider spring without changing the authored spring values.',
      invocation: 'instance',
      declaration: 'VoxelConstraint:ClearLinearSpring() end',
      annotations: ['@return nil'],
    },
    {
      source: '.emmylua/VoxelConstraint.d.lua',
      line: 199,
      kind: 'function',
      owner: 'VoxelConstraint',
      name: 'HasLinearSpring',
      documentation: 'Return true if the slider spring is enabled.',
      invocation: 'instance',
      declaration: 'VoxelConstraint:HasLinearSpring() end',
      annotations: ['@return boolean'],
    },
    {
      source: '.emmylua/VoxelConstraint.d.lua',
      line: 203,
      kind: 'function',
      owner: 'VoxelConstraint',
      name: 'GetLinearSpringRestPosition',
      documentation: 'Return the slider spring rest position in metres.',
      invocation: 'instance',
      declaration: 'VoxelConstraint:GetLinearSpringRestPosition() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/VoxelConstraint.d.lua',
      line: 207,
      kind: 'function',
      owner: 'VoxelConstraint',
      name: 'GetLinearSpringStiffness',
      documentation: 'Return the slider spring stiffness in newtons per metre.',
      invocation: 'instance',
      declaration: 'VoxelConstraint:GetLinearSpringStiffness() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/VoxelConstraint.d.lua',
      line: 211,
      kind: 'function',
      owner: 'VoxelConstraint',
      name: 'GetLinearSpringDamping',
      documentation: 'Return the slider spring damping in newton-seconds per metre.',
      invocation: 'instance',
      declaration: 'VoxelConstraint:GetLinearSpringDamping() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/VoxelConstraint.d.lua',
      line: 217,
      kind: 'function',
      owner: 'VoxelConstraint',
      name: 'SetAxisAngularDamping',
      documentation:
        'Apply damping around the constraint axis without damping the other angular axes.',
      invocation: 'instance',
      declaration: 'VoxelConstraint:SetAxisAngularDamping(damping, maxTorque) end',
      annotations: ['@param damping number', '@param maxTorque? number', '@return nil'],
    },
    {
      source: '.emmylua/VoxelConstraint.d.lua',
      line: 221,
      kind: 'function',
      owner: 'VoxelConstraint',
      name: 'GetAxisAngularDamping',
      documentation: 'Return axis angular damping.',
      invocation: 'instance',
      declaration: 'VoxelConstraint:GetAxisAngularDamping() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/VoxelConstraint.d.lua',
      line: 225,
      kind: 'function',
      owner: 'VoxelConstraint',
      name: 'GetAxisAngularDampingMaxTorque',
      documentation: 'Return axis angular damping max torque.',
      invocation: 'instance',
      declaration: 'VoxelConstraint:GetAxisAngularDampingMaxTorque() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/VoxelConstraint.d.lua',
      line: 231,
      kind: 'function',
      owner: 'VoxelConstraint',
      name: 'SetSolverVelocitySteps',
      documentation:
        "Override solver velocity steps for this constraint's physics island. Values are clamped to 0..255;\nzero uses the world default.",
      invocation: 'instance',
      declaration: 'VoxelConstraint:SetSolverVelocitySteps(steps) end',
      annotations: ['@param steps integer', '@return nil'],
    },
    {
      source: '.emmylua/VoxelConstraint.d.lua',
      line: 235,
      kind: 'function',
      owner: 'VoxelConstraint',
      name: 'GetSolverVelocitySteps',
      documentation: 'Return the solver velocity-step override. Zero uses the world default.',
      invocation: 'instance',
      declaration: 'VoxelConstraint:GetSolverVelocitySteps() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/VoxelConstraint.d.lua',
      line: 241,
      kind: 'function',
      owner: 'VoxelConstraint',
      name: 'SetSolverPositionSteps',
      documentation:
        "Override solver position steps for this constraint's physics island. Values are clamped to 0..255;\nzero uses the world default.",
      invocation: 'instance',
      declaration: 'VoxelConstraint:SetSolverPositionSteps(steps) end',
      annotations: ['@param steps integer', '@return nil'],
    },
    {
      source: '.emmylua/VoxelConstraint.d.lua',
      line: 245,
      kind: 'function',
      owner: 'VoxelConstraint',
      name: 'GetSolverPositionSteps',
      documentation: 'Return the solver position-step override. Zero uses the world default.',
      invocation: 'instance',
      declaration: 'VoxelConstraint:GetSolverPositionSteps() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/VoxelConstraint.d.lua',
      line: 249,
      kind: 'function',
      owner: 'VoxelConstraint',
      name: 'GetAngularLimitMin',
      documentation: 'Return angular limit min.',
      invocation: 'instance',
      declaration: 'VoxelConstraint:GetAngularLimitMin() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/VoxelConstraint.d.lua',
      line: 253,
      kind: 'function',
      owner: 'VoxelConstraint',
      name: 'GetAngularLimitMax',
      documentation: 'Return angular limit max.',
      invocation: 'instance',
      declaration: 'VoxelConstraint:GetAngularLimitMax() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/VoxelConstraint.d.lua',
      line: 257,
      kind: 'function',
      owner: 'VoxelConstraint',
      name: 'GetLinearLimitMin',
      documentation: 'Return linear limit min.',
      invocation: 'instance',
      declaration: 'VoxelConstraint:GetLinearLimitMin() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/VoxelConstraint.d.lua',
      line: 261,
      kind: 'function',
      owner: 'VoxelConstraint',
      name: 'GetLinearLimitMax',
      documentation: 'Return linear limit max.',
      invocation: 'instance',
      declaration: 'VoxelConstraint:GetLinearLimitMax() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/VoxelConstraint.d.lua',
      line: 266,
      kind: 'function',
      owner: 'VoxelConstraint',
      name: 'Rebuild',
      documentation:
        '(Re)create the solver joint from current settings. Returns false when either volume\nhas no body yet — ApplyAttributes then queues a retry on the world.',
      invocation: 'instance',
      declaration: 'VoxelConstraint:Rebuild() end',
      annotations: ['@return boolean'],
    },
    {
      source: '.emmylua/VoxelConstraint.d.lua',
      line: 270,
      kind: 'function',
      owner: 'VoxelConstraint',
      name: 'IsBuilt',
      documentation: 'Return true if the runtime constraint has been created.',
      invocation: 'instance',
      declaration: 'VoxelConstraint:IsBuilt() end',
      annotations: ['@return boolean'],
    },
    {
      source: '.emmylua/VoxelConstraint.d.lua',
      line: 275,
      kind: 'function',
      owner: 'VoxelConstraint',
      name: 'IsSuspended',
      documentation:
        'True while both endpoints resolve to the same assembly body. The persisted\nsettings are kept and rebuilt automatically after either endpoint detaches.',
      invocation: 'instance',
      declaration: 'VoxelConstraint:IsSuspended() end',
      annotations: ['@return boolean'],
    },
    {
      source: '.emmylua/VoxelConstraint.d.lua',
      line: 279,
      kind: 'function',
      owner: 'VoxelConstraint',
      name: 'GetHingeAngle',
      documentation: 'Live joint state for gameplay (arm angle readouts).',
      invocation: 'instance',
      declaration: 'VoxelConstraint:GetHingeAngle() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/VoxelConstraint.d.lua',
      line: 283,
      kind: 'function',
      owner: 'VoxelConstraint',
      name: 'GetSliderPosition',
      documentation: 'Return slider position.',
      invocation: 'instance',
      declaration: 'VoxelConstraint:GetSliderPosition() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/VoxelConstraint.d.lua',
      line: 288,
      kind: 'function',
      owner: 'VoxelConstraint',
      name: 'GetReactionForce',
      documentation:
        'Return the average world-space force applied to endpoint A during the last solver step, in newtons.\nReturn zero when the runtime constraint was not active in that step.',
      invocation: 'instance',
      declaration: 'VoxelConstraint:GetReactionForce() end',
      annotations: ['@return Vector3'],
    },
    {
      source: '.emmylua/VoxelConstraint.d.lua',
      line: 293,
      kind: 'function',
      owner: 'VoxelConstraint',
      name: 'GetReactionTorque',
      documentation:
        "Return the average pure world-space torque applied to endpoint A during the last solver step, in newton-metres.\nThe value excludes torque induced by the constraint force's offset from the body centre of mass.",
      invocation: 'instance',
      declaration: 'VoxelConstraint:GetReactionTorque() end',
      annotations: ['@return Vector3'],
    },
  ]
}
