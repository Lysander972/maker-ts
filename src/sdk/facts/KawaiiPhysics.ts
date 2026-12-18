import type { MakerApiEntry } from '../MakerApiFacts.ts'
// ---@meta
// --- Auto-generated from Animation/KawaiiPhysics
// --- KawaiiPhysicsBoneForwardAxis enum values
// ---@alias KawaiiPhysicsBoneForwardAxis integer
// ---@type KawaiiPhysicsBoneForwardAxis
// --- Serialized as "X_Positive".
// ---@type KawaiiPhysicsBoneForwardAxis
// --- Serialized as "X_Negative".
// ---@type KawaiiPhysicsBoneForwardAxis
// --- Serialized as "Y_Positive".
// ---@type KawaiiPhysicsBoneForwardAxis
// --- Serialized as "Y_Negative".
// ---@type KawaiiPhysicsBoneForwardAxis
// --- Serialized as "Z_Positive".
// ---@type KawaiiPhysicsBoneForwardAxis
// --- Serialized as "Z_Negative".
// --- KawaiiPhysicsPlanarConstraint enum values
// ---@alias KawaiiPhysicsPlanarConstraint integer
// ---@type KawaiiPhysicsPlanarConstraint
// --- Serialized as "None".
// ---@type KawaiiPhysicsPlanarConstraint
// --- Serialized as "X".
// ---@type KawaiiPhysicsPlanarConstraint
// --- Serialized as "Y".
// ---@type KawaiiPhysicsPlanarConstraint
// --- Serialized as "Z".
// --- KawaiiPhysicsSphericalLimitType enum values
// ---@alias KawaiiPhysicsSphericalLimitType integer
// ---@type KawaiiPhysicsSphericalLimitType
// --- Serialized as "Outer".
// ---@type KawaiiPhysicsSphericalLimitType
// --- Serialized as "Inner".
// --- KawaiiPhysicsSimulationSpace enum values
// ---@alias KawaiiPhysicsSimulationSpace integer
// ---@type KawaiiPhysicsSimulationSpace
// --- Serialized as "ComponentSpace".
// ---@type KawaiiPhysicsSimulationSpace
// --- Serialized as "WorldSpace".
// ---@type KawaiiPhysicsSimulationSpace
// --- Serialized as "BaseBoneSpace".
// --- KawaiiPhysicsXPBDComplianceType enum values
// ---@alias KawaiiPhysicsXPBDComplianceType integer
// ---@type KawaiiPhysicsXPBDComplianceType
// --- Serialized as "Concrete".
// ---@type KawaiiPhysicsXPBDComplianceType
// --- Serialized as "Wood".
// ---@type KawaiiPhysicsXPBDComplianceType
// --- Serialized as "Leather".
// ---@type KawaiiPhysicsXPBDComplianceType
// --- Serialized as "Tendon".
// ---@type KawaiiPhysicsXPBDComplianceType
// --- Serialized as "Rubber".
// ---@type KawaiiPhysicsXPBDComplianceType
// --- Serialized as "Muscle".
// ---@type KawaiiPhysicsXPBDComplianceType
// --- Serialized as "Fat".
// --- KawaiiPhysicsSyncBoneDirection enum values
// ---@alias KawaiiPhysicsSyncBoneDirection integer
// ---@type KawaiiPhysicsSyncBoneDirection
// --- Serialized as "Both".
// ---@type KawaiiPhysicsSyncBoneDirection
// --- Serialized as "Positive".
// ---@type KawaiiPhysicsSyncBoneDirection
// --- Serialized as "Negative".
// ---@type KawaiiPhysicsSyncBoneDirection
// --- Serialized as "None".
// ---@class KawaiiPhysicsSettings
// ---@overload fun(): KawaiiPhysicsSettings
// ---@field damping number Serialized as "Damping".
// ---@field stiffness number Serialized as "Stiffness".
// ---@field worldDampingLocation number Serialized as "World Damping Location".
// ---@field worldDampingRotation number Serialized as "World Damping Rotation".
// ---@field radius number Serialized as "Radius".
// ---@field limitAngle number Serialized as "Limit Angle".
// ---@return KawaiiPhysicsSettings
// ---@class KawaiiPhysicsRootBoneSetting
// ---@overload fun(): KawaiiPhysicsRootBoneSetting
// ---@field rootBone string Serialized as "Root Bone".
// ---@field overrideExcludeBones string[] Serialized as "Override Exclude Bones".
// ---@field useOverrideExcludeBones boolean Serialized as "Use Override Exclude Bones".
// ---@return KawaiiPhysicsRootBoneSetting
// ---@class KawaiiPhysicsCollisionLimitBase
// ---@field drivingBone string Serialized as "Driving Bone".
// ---@field offsetLocation Vector3 Serialized as "Offset Location".
// ---@field offsetRotation Quaternion Serialized as "Offset Rotation".
// ---@class KawaiiPhysicsSphericalLimit : KawaiiPhysicsCollisionLimitBase
// ---@overload fun(): KawaiiPhysicsSphericalLimit
// ---@field radius number Serialized as "Radius".
// ---@field limitType KawaiiPhysicsSphericalLimitType Serialized as "Limit Type".
// ---@return KawaiiPhysicsSphericalLimit
// ---@class KawaiiPhysicsCapsuleLimit : KawaiiPhysicsCollisionLimitBase
// ---@overload fun(): KawaiiPhysicsCapsuleLimit
// ---@field radius number Serialized as "Radius".
// ---@field length number Serialized as "Length".
// ---@return KawaiiPhysicsCapsuleLimit
// ---@class KawaiiPhysicsBoxLimit : KawaiiPhysicsCollisionLimitBase
// ---@overload fun(): KawaiiPhysicsBoxLimit
// ---@field extent Vector3 Half size of the box along its local axes. Serialized as "Extent".
// ---@return KawaiiPhysicsBoxLimit
// ---@class KawaiiPhysicsPlanarLimit : KawaiiPhysicsCollisionLimitBase
// ---@overload fun(): KawaiiPhysicsPlanarLimit
// ---@return KawaiiPhysicsPlanarLimit
// ---@class KawaiiPhysicsModifyBoneConstraint
// ---@overload fun(): KawaiiPhysicsModifyBoneConstraint
// ---@field bone1 string Serialized as "Bone 1".
// ---@field bone2 string Serialized as "Bone 2".
// ---@field overrideCompliance boolean Serialized as "Override Compliance".
// ---@field complianceType KawaiiPhysicsXPBDComplianceType Serialized as "Compliance Type".
// ---@field excludeFromSubdivision boolean Serialized as "Exclude From Subdivision".
// ---@return KawaiiPhysicsModifyBoneConstraint
// ---@class KawaiiPhysicsSyncTargetRoot
// ---@overload fun(): KawaiiPhysicsSyncTargetRoot
// ---@field bone string Serialized as "Bone".
// ---@field includeChildBones boolean Serialized as "Include Child Bones".
// ---@field scaleCurveByBoneLengthRate FloatCurve Scale by length rate from this root (X: length rate, Y: scale); empty applies the full movement. Serialized as "Scale Curve By Bone Length Rate".
// ---@return KawaiiPhysicsSyncTargetRoot
// ---@class KawaiiPhysicsSyncBone
// ---@overload fun(): KawaiiPhysicsSyncBone
// ---@field bone string Serialized as "Bone".
// ---@field globalScale Vector3 Overall scale per axis, clamped to [0, 1] when applied to the component. Serialized as "Global Scale".
// ---@field scaleCurveByDeltaDistance FloatCurve Scale by movement distance (X: distance, Y: scale); empty applies the full movement. Serialized as "Scale Curve By Delta Distance".
// ---@field applyDirectionX KawaiiPhysicsSyncBoneDirection Serialized as "Apply Direction X".
// ---@field applyDirectionY KawaiiPhysicsSyncBoneDirection Serialized as "Apply Direction Y".
// ---@field applyDirectionZ KawaiiPhysicsSyncBoneDirection Serialized as "Apply Direction Z".
// ---@field enableDistanceAttenuation boolean Serialized as "Enable Distance Attenuation".
// ---@field attenuationInnerRadius number Serialized as "Attenuation Inner Radius".
// ---@field attenuationOuterRadius number Serialized as "Attenuation Outer Radius".
// ---@field maxAttenuationRate number Serialized as "Max Attenuation Rate".
// ---@return KawaiiPhysicsSyncBone
// --- Add, read or replace target roots; indices are zero-based. Serialized as "Target Roots".
// ---@param value KawaiiPhysicsSyncTargetRoot
// ---@return nil
// ---@return nil
// ---@return integer
// ---@param index integer
// ---@return KawaiiPhysicsSyncTargetRoot
// ---@param index integer
// ---@param value KawaiiPhysicsSyncTargetRoot
// ---@return boolean
// ---@class KawaiiPhysics : Component
// ---@overload fun(context: Context): KawaiiPhysics
// ---@overload fun(): KawaiiPhysics
// ---@field alpha number
// ---@field diagnostic string
// ---@overload fun(self: KawaiiPhysics, context: Context): KawaiiPhysics
// ---@overload fun(context: Context): KawaiiPhysics
// ---@return KawaiiPhysics
// --- Rebuild the simulated hierarchy from this root bone. Serialized as "Root Bone".
// ---@param value string
// ---@return nil
// ---@return string
// --- Exclude these bones and their descendants from simulation; output descendants still follow their parent. Serialized as "Exclude Bones".
// ---@param value string[]
// ---@return nil
// ---@return string[]
// --- Set terminal dummy length in simulation units; zero disables terminal dummies. Serialized as "Dummy Bone Length".
// ---@param value number
// ---@return nil
// ---@return number
// --- Set the minimum inter-bone dummy count, clamped to [0, 10]; zero disables bone subdivision. Serialized as "Bone Subdivision Count".
// ---@param value integer
// ---@return nil
// ---@return integer
// --- Inter-bone dummies skip integration and are placed between their real endpoints. Serialized as "Bone Subdivision Collision Only".
// ---@param value boolean
// ---@return nil
// ---@return boolean
// --- Add dummies where a segment is long relative to the collision radius. Serialized as "Bone Subdivision Densify By Radius".
// ---@param value boolean
// ---@return nil
// ---@return boolean
// --- Bridge collision-proxy dummies per bone constraint, clamped to [0, 10]; zero disables them. Serialized as "Bone Constraint Subdivision Count".
// ---@param value integer
// ---@return nil
// ---@return integer
// --- Strength of passing a bridge dummy's collision push to its endpoints, clamped to [0, 2]. Serialized as "Bone Constraint Subdivision Feedback Scale".
// ---@param value number
// ---@return nil
// ---@return number
// --- Compliance of bone constraints that do not override it. Serialized as "Bone Constraint Global Compliance Type".
// ---@param value KawaiiPhysicsXPBDComplianceType
// ---@return nil
// ---@return KawaiiPhysicsXPBDComplianceType
// --- Bone constraint passes before and after collision, clamped to nonnegative. Serialized as "Bone Constraint Iteration Count Before Collision".
// ---@param value integer
// ---@return nil
// ---@return integer
// --- Serialized as "Bone Constraint Iteration Count After Collision".
// ---@param value integer
// ---@return nil
// ---@return integer
// --- Also constrain the virtual tips and inter-bone dummies of constrained bones. Serialized as "Auto Add Child Dummy Bone Constraint".
// ---@param value boolean
// ---@return nil
// ---@return boolean
// --- Simple external force: a constant velocity added to positions, in world space by default. Serialized as "Simple External Force".
// ---@param value Vector3
// ---@return nil
// ---@return Vector3
// --- Serialized as "Use World Space Simple External Force".
// ---@param value boolean
// ---@return nil
// ---@return boolean
// --- Set base physics settings; curves multiply these values.
// ---@param value KawaiiPhysicsSettings
// ---@return nil
// ---@return KawaiiPhysicsSettings
// --- Set gravity acceleration, in world space by default. Serialized as "Gravity".
// ---@param value Vector3
// ---@return nil
// ---@return Vector3
// --- Set automatic teleport distance; zero disables the distance test. Serialized as "Teleport Distance Threshold".
// ---@param value number
// ---@return nil
// ---@return number
// --- Set automatic teleport angle in degrees; zero disables the angle test. Serialized as "Teleport Rotation Threshold".
// ---@param value number
// ---@return nil
// ---@return number
// --- Select the imported bone local forward axis. Serialized as "Bone Forward Axis".
// ---@param value KawaiiPhysicsBoneForwardAxis
// ---@return nil
// ---@return KawaiiPhysicsBoneForwardAxis
// --- Set simulation frequency in Hz; values below 1 are clamped to 1. Serialized as "Target Framerate".
// ---@param value integer
// ---@return nil
// ---@return integer
// --- Constrain particles to the selected parent-pose plane. Serialized as "Planar Constraint".
// ---@param value KawaiiPhysicsPlanarConstraint
// ---@return nil
// ---@return KawaiiPhysicsPlanarConstraint
// --- Scale each component of character motion before applying movement following. Serialized as "Skel Comp Move Scale".
// ---@param value Vector3
// ---@return nil
// ---@return Vector3
// --- Set the number of simulation iterations used by requested warm-up. Serialized as "Warm Up Frames".
// ---@param value integer
// ---@return nil
// ---@return integer
// --- Request warm-up when dynamics are reset or teleported. Serialized as "Use Warm Up When Reset Dynamics".
// ---@param value boolean
// ---@return nil
// ---@return boolean
// --- Interpret gravity in world space when true, otherwise in component space. Serialized as "Use World Space Gravity".
// ---@param value boolean
// ---@return nil
// ---@return boolean
// --- Use fixed substeps; configuration is per component. Serialized as "Use Fixed Substepping".
// ---@param value boolean
// ---@return nil
// ---@return boolean
// --- Limit fixed substeps per evaluation, clamped to 1..16; excess elapsed time is discarded. Serialized as "Max Substeps".
// ---@param value integer
// ---@return nil
// ---@return integer
// --- Select simulation reference space; existing particle history is converted. Serialized as "Simulation Space".
// ---@param value KawaiiPhysicsSimulationSpace
// ---@return nil
// ---@return KawaiiPhysicsSimulationSpace
// --- Set the reference bone used by BaseBoneSpace. Serialized as "Simulation Base Bone".
// ---@param value string
// ---@return nil
// ---@return string
// --- Add, read or replace configuration values; indices are zero-based. Out-of-range fields are clamped. Serialized as "Additional Root Bones".
// ---@param value KawaiiPhysicsRootBoneSetting
// ---@return nil
// ---@return nil
// ---@return integer
// ---@param index integer
// ---@return KawaiiPhysicsRootBoneSetting
// ---@param index integer
// ---@param value KawaiiPhysicsRootBoneSetting
// ---@return boolean
// --- Add, read or replace configuration values; indices are zero-based. Out-of-range fields are clamped. Serialized as "Spherical Limits".
// ---@param value KawaiiPhysicsSphericalLimit
// ---@return nil
// ---@return nil
// ---@return integer
// ---@param index integer
// ---@return KawaiiPhysicsSphericalLimit
// ---@param index integer
// ---@param value KawaiiPhysicsSphericalLimit
// ---@return boolean
// --- Add, read or replace configuration values; indices are zero-based. Out-of-range fields are clamped. Serialized as "Capsule Limits".
// ---@param value KawaiiPhysicsCapsuleLimit
// ---@return nil
// ---@return nil
// ---@return integer
// ---@param index integer
// ---@return KawaiiPhysicsCapsuleLimit
// ---@param index integer
// ---@param value KawaiiPhysicsCapsuleLimit
// ---@return boolean
// --- Add, read or replace configuration values; indices are zero-based. Out-of-range fields are clamped. Serialized as "Box Limits".
// ---@param value KawaiiPhysicsBoxLimit
// ---@return nil
// ---@return nil
// ---@return integer
// ---@param index integer
// ---@return KawaiiPhysicsBoxLimit
// ---@param index integer
// ---@param value KawaiiPhysicsBoxLimit
// ---@return boolean
// --- Add, read or replace configuration values; indices are zero-based. Out-of-range fields are clamped. Serialized as "Planar Limits".
// ---@param value KawaiiPhysicsPlanarLimit
// ---@return nil
// ---@return nil
// ---@return integer
// ---@param index integer
// ---@return KawaiiPhysicsPlanarLimit
// ---@param index integer
// ---@param value KawaiiPhysicsPlanarLimit
// ---@return boolean
// --- Add, read or replace bone constraints; a change re-pairs them on the existing chain and keeps the swing. Serialized as "Bone Constraints".
// ---@param value KawaiiPhysicsModifyBoneConstraint
// ---@return nil
// ---@return nil
// ---@return integer
// ---@param index integer
// ---@return KawaiiPhysicsModifyBoneConstraint
// ---@param index integer
// ---@param value KawaiiPhysicsModifyBoneConstraint
// ---@return boolean
// --- Add, read or replace sync bones; a change re-resolves targets and keeps the swing. Out-of-range fields are clamped. Serialized as "Sync Bones".
// ---@param value KawaiiPhysicsSyncBone
// ---@return nil
// ---@return nil
// ---@return integer
// ---@param index integer
// ---@return KawaiiPhysicsSyncBone
// ---@param index integer
// ---@param value KawaiiPhysicsSyncBone
// ---@return boolean
// --- Set the multiplier curve sampled at normalized bone-chain length. Serialized as "Damping Curve Data".
// ---@param value FloatCurve
// ---@return nil
// ---@return FloatCurve
// --- Set the multiplier curve sampled at normalized bone-chain length. Serialized as "Stiffness Curve Data".
// ---@param value FloatCurve
// ---@return nil
// ---@return FloatCurve
// --- Set the multiplier curve sampled at normalized bone-chain length. Serialized as "World Damping Location Curve Data".
// ---@param value FloatCurve
// ---@return nil
// ---@return FloatCurve
// --- Set the multiplier curve sampled at normalized bone-chain length. Serialized as "World Damping Rotation Curve Data".
// ---@param value FloatCurve
// ---@return nil
// ---@return FloatCurve
// --- Set the multiplier curve sampled at normalized bone-chain length. Serialized as "Radius Curve Data".
// ---@param value FloatCurve
// ---@return nil
// ---@return FloatCurve
// --- Set the multiplier curve sampled at normalized bone-chain length. Serialized as "Limit Angle Curve Data".
// ---@param value FloatCurve
// ---@return nil
// ---@return FloatCurve
// --- Blend in local space; zero removes this component's contribution and freezes simulation. Serialized as "Alpha".
// ---@param alpha number
// ---@return nil
// ---@return number
// --- Reset at the next effective evaluation; requests survive invisibility and pause.
// ---@return nil
// --- Serialized as "Need Warm Up".
// ---@param value boolean
// ---@return nil
// ---@return boolean
// ---@return string
export class SourceFacts {
  private constructor() {}
  public static readonly entries: readonly MakerApiEntry[] = [
    {
      source: '.emmylua/KawaiiPhysics.d.lua',
      line: 6,
      kind: 'alias',
      owner: '',
      name: 'KawaiiPhysicsBoneForwardAxis',
      documentation: 'KawaiiPhysicsBoneForwardAxis enum values',
      invocation: 'global',
      declaration: 'KawaiiPhysicsBoneForwardAxis integer',
      annotations: [],
    },
    {
      source: '.emmylua/KawaiiPhysics.d.lua',
      line: 10,
      kind: 'value',
      owner: '',
      name: 'KAWAII_PHYSICS_BONE_FORWARD_X_POSITIVE',
      documentation: 'Serialized as "X_Positive".',
      invocation: 'global',
      declaration:
        'KAWAII_PHYSICS_BONE_FORWARD_X_POSITIVE = KAWAII_PHYSICS_BONE_FORWARD_X_POSITIVE',
      annotations: ['@type KawaiiPhysicsBoneForwardAxis'],
    },
    {
      source: '.emmylua/KawaiiPhysics.d.lua',
      line: 13,
      kind: 'value',
      owner: '',
      name: 'KAWAII_PHYSICS_BONE_FORWARD_X_NEGATIVE',
      documentation: 'Serialized as "X_Negative".',
      invocation: 'global',
      declaration:
        'KAWAII_PHYSICS_BONE_FORWARD_X_NEGATIVE = KAWAII_PHYSICS_BONE_FORWARD_X_NEGATIVE',
      annotations: ['@type KawaiiPhysicsBoneForwardAxis'],
    },
    {
      source: '.emmylua/KawaiiPhysics.d.lua',
      line: 16,
      kind: 'value',
      owner: '',
      name: 'KAWAII_PHYSICS_BONE_FORWARD_Y_POSITIVE',
      documentation: 'Serialized as "Y_Positive".',
      invocation: 'global',
      declaration:
        'KAWAII_PHYSICS_BONE_FORWARD_Y_POSITIVE = KAWAII_PHYSICS_BONE_FORWARD_Y_POSITIVE',
      annotations: ['@type KawaiiPhysicsBoneForwardAxis'],
    },
    {
      source: '.emmylua/KawaiiPhysics.d.lua',
      line: 19,
      kind: 'value',
      owner: '',
      name: 'KAWAII_PHYSICS_BONE_FORWARD_Y_NEGATIVE',
      documentation: 'Serialized as "Y_Negative".',
      invocation: 'global',
      declaration:
        'KAWAII_PHYSICS_BONE_FORWARD_Y_NEGATIVE = KAWAII_PHYSICS_BONE_FORWARD_Y_NEGATIVE',
      annotations: ['@type KawaiiPhysicsBoneForwardAxis'],
    },
    {
      source: '.emmylua/KawaiiPhysics.d.lua',
      line: 22,
      kind: 'value',
      owner: '',
      name: 'KAWAII_PHYSICS_BONE_FORWARD_Z_POSITIVE',
      documentation: 'Serialized as "Z_Positive".',
      invocation: 'global',
      declaration:
        'KAWAII_PHYSICS_BONE_FORWARD_Z_POSITIVE = KAWAII_PHYSICS_BONE_FORWARD_Z_POSITIVE',
      annotations: ['@type KawaiiPhysicsBoneForwardAxis'],
    },
    {
      source: '.emmylua/KawaiiPhysics.d.lua',
      line: 25,
      kind: 'value',
      owner: '',
      name: 'KAWAII_PHYSICS_BONE_FORWARD_Z_NEGATIVE',
      documentation: 'Serialized as "Z_Negative".',
      invocation: 'global',
      declaration:
        'KAWAII_PHYSICS_BONE_FORWARD_Z_NEGATIVE = KAWAII_PHYSICS_BONE_FORWARD_Z_NEGATIVE',
      annotations: ['@type KawaiiPhysicsBoneForwardAxis'],
    },
    {
      source: '.emmylua/KawaiiPhysics.d.lua',
      line: 28,
      kind: 'alias',
      owner: '',
      name: 'KawaiiPhysicsPlanarConstraint',
      documentation: 'KawaiiPhysicsPlanarConstraint enum values',
      invocation: 'global',
      declaration: 'KawaiiPhysicsPlanarConstraint integer',
      annotations: [],
    },
    {
      source: '.emmylua/KawaiiPhysics.d.lua',
      line: 32,
      kind: 'value',
      owner: '',
      name: 'KAWAII_PHYSICS_PLANAR_CONSTRAINT_NONE',
      documentation: 'Serialized as "None".',
      invocation: 'global',
      declaration: 'KAWAII_PHYSICS_PLANAR_CONSTRAINT_NONE = KAWAII_PHYSICS_PLANAR_CONSTRAINT_NONE',
      annotations: ['@type KawaiiPhysicsPlanarConstraint'],
    },
    {
      source: '.emmylua/KawaiiPhysics.d.lua',
      line: 35,
      kind: 'value',
      owner: '',
      name: 'KAWAII_PHYSICS_PLANAR_CONSTRAINT_X',
      documentation: 'Serialized as "X".',
      invocation: 'global',
      declaration: 'KAWAII_PHYSICS_PLANAR_CONSTRAINT_X = KAWAII_PHYSICS_PLANAR_CONSTRAINT_X',
      annotations: ['@type KawaiiPhysicsPlanarConstraint'],
    },
    {
      source: '.emmylua/KawaiiPhysics.d.lua',
      line: 38,
      kind: 'value',
      owner: '',
      name: 'KAWAII_PHYSICS_PLANAR_CONSTRAINT_Y',
      documentation: 'Serialized as "Y".',
      invocation: 'global',
      declaration: 'KAWAII_PHYSICS_PLANAR_CONSTRAINT_Y = KAWAII_PHYSICS_PLANAR_CONSTRAINT_Y',
      annotations: ['@type KawaiiPhysicsPlanarConstraint'],
    },
    {
      source: '.emmylua/KawaiiPhysics.d.lua',
      line: 41,
      kind: 'value',
      owner: '',
      name: 'KAWAII_PHYSICS_PLANAR_CONSTRAINT_Z',
      documentation: 'Serialized as "Z".',
      invocation: 'global',
      declaration: 'KAWAII_PHYSICS_PLANAR_CONSTRAINT_Z = KAWAII_PHYSICS_PLANAR_CONSTRAINT_Z',
      annotations: ['@type KawaiiPhysicsPlanarConstraint'],
    },
    {
      source: '.emmylua/KawaiiPhysics.d.lua',
      line: 44,
      kind: 'alias',
      owner: '',
      name: 'KawaiiPhysicsSphericalLimitType',
      documentation: 'KawaiiPhysicsSphericalLimitType enum values',
      invocation: 'global',
      declaration: 'KawaiiPhysicsSphericalLimitType integer',
      annotations: [],
    },
    {
      source: '.emmylua/KawaiiPhysics.d.lua',
      line: 48,
      kind: 'value',
      owner: '',
      name: 'KAWAII_PHYSICS_SPHERICAL_LIMIT_OUTER',
      documentation: 'Serialized as "Outer".',
      invocation: 'global',
      declaration: 'KAWAII_PHYSICS_SPHERICAL_LIMIT_OUTER = KAWAII_PHYSICS_SPHERICAL_LIMIT_OUTER',
      annotations: ['@type KawaiiPhysicsSphericalLimitType'],
    },
    {
      source: '.emmylua/KawaiiPhysics.d.lua',
      line: 51,
      kind: 'value',
      owner: '',
      name: 'KAWAII_PHYSICS_SPHERICAL_LIMIT_INNER',
      documentation: 'Serialized as "Inner".',
      invocation: 'global',
      declaration: 'KAWAII_PHYSICS_SPHERICAL_LIMIT_INNER = KAWAII_PHYSICS_SPHERICAL_LIMIT_INNER',
      annotations: ['@type KawaiiPhysicsSphericalLimitType'],
    },
    {
      source: '.emmylua/KawaiiPhysics.d.lua',
      line: 54,
      kind: 'alias',
      owner: '',
      name: 'KawaiiPhysicsSimulationSpace',
      documentation: 'KawaiiPhysicsSimulationSpace enum values',
      invocation: 'global',
      declaration: 'KawaiiPhysicsSimulationSpace integer',
      annotations: [],
    },
    {
      source: '.emmylua/KawaiiPhysics.d.lua',
      line: 58,
      kind: 'value',
      owner: '',
      name: 'KAWAII_PHYSICS_SIMULATION_COMPONENT_SPACE',
      documentation: 'Serialized as "ComponentSpace".',
      invocation: 'global',
      declaration:
        'KAWAII_PHYSICS_SIMULATION_COMPONENT_SPACE = KAWAII_PHYSICS_SIMULATION_COMPONENT_SPACE',
      annotations: ['@type KawaiiPhysicsSimulationSpace'],
    },
    {
      source: '.emmylua/KawaiiPhysics.d.lua',
      line: 61,
      kind: 'value',
      owner: '',
      name: 'KAWAII_PHYSICS_SIMULATION_WORLD_SPACE',
      documentation: 'Serialized as "WorldSpace".',
      invocation: 'global',
      declaration: 'KAWAII_PHYSICS_SIMULATION_WORLD_SPACE = KAWAII_PHYSICS_SIMULATION_WORLD_SPACE',
      annotations: ['@type KawaiiPhysicsSimulationSpace'],
    },
    {
      source: '.emmylua/KawaiiPhysics.d.lua',
      line: 64,
      kind: 'value',
      owner: '',
      name: 'KAWAII_PHYSICS_SIMULATION_BASE_BONE_SPACE',
      documentation: 'Serialized as "BaseBoneSpace".',
      invocation: 'global',
      declaration:
        'KAWAII_PHYSICS_SIMULATION_BASE_BONE_SPACE = KAWAII_PHYSICS_SIMULATION_BASE_BONE_SPACE',
      annotations: ['@type KawaiiPhysicsSimulationSpace'],
    },
    {
      source: '.emmylua/KawaiiPhysics.d.lua',
      line: 67,
      kind: 'alias',
      owner: '',
      name: 'KawaiiPhysicsXPBDComplianceType',
      documentation: 'KawaiiPhysicsXPBDComplianceType enum values',
      invocation: 'global',
      declaration: 'KawaiiPhysicsXPBDComplianceType integer',
      annotations: [],
    },
    {
      source: '.emmylua/KawaiiPhysics.d.lua',
      line: 71,
      kind: 'value',
      owner: '',
      name: 'KAWAII_PHYSICS_XPBD_COMPLIANCE_CONCRETE',
      documentation: 'Serialized as "Concrete".',
      invocation: 'global',
      declaration:
        'KAWAII_PHYSICS_XPBD_COMPLIANCE_CONCRETE = KAWAII_PHYSICS_XPBD_COMPLIANCE_CONCRETE',
      annotations: ['@type KawaiiPhysicsXPBDComplianceType'],
    },
    {
      source: '.emmylua/KawaiiPhysics.d.lua',
      line: 74,
      kind: 'value',
      owner: '',
      name: 'KAWAII_PHYSICS_XPBD_COMPLIANCE_WOOD',
      documentation: 'Serialized as "Wood".',
      invocation: 'global',
      declaration: 'KAWAII_PHYSICS_XPBD_COMPLIANCE_WOOD = KAWAII_PHYSICS_XPBD_COMPLIANCE_WOOD',
      annotations: ['@type KawaiiPhysicsXPBDComplianceType'],
    },
    {
      source: '.emmylua/KawaiiPhysics.d.lua',
      line: 77,
      kind: 'value',
      owner: '',
      name: 'KAWAII_PHYSICS_XPBD_COMPLIANCE_LEATHER',
      documentation: 'Serialized as "Leather".',
      invocation: 'global',
      declaration:
        'KAWAII_PHYSICS_XPBD_COMPLIANCE_LEATHER = KAWAII_PHYSICS_XPBD_COMPLIANCE_LEATHER',
      annotations: ['@type KawaiiPhysicsXPBDComplianceType'],
    },
    {
      source: '.emmylua/KawaiiPhysics.d.lua',
      line: 80,
      kind: 'value',
      owner: '',
      name: 'KAWAII_PHYSICS_XPBD_COMPLIANCE_TENDON',
      documentation: 'Serialized as "Tendon".',
      invocation: 'global',
      declaration: 'KAWAII_PHYSICS_XPBD_COMPLIANCE_TENDON = KAWAII_PHYSICS_XPBD_COMPLIANCE_TENDON',
      annotations: ['@type KawaiiPhysicsXPBDComplianceType'],
    },
    {
      source: '.emmylua/KawaiiPhysics.d.lua',
      line: 83,
      kind: 'value',
      owner: '',
      name: 'KAWAII_PHYSICS_XPBD_COMPLIANCE_RUBBER',
      documentation: 'Serialized as "Rubber".',
      invocation: 'global',
      declaration: 'KAWAII_PHYSICS_XPBD_COMPLIANCE_RUBBER = KAWAII_PHYSICS_XPBD_COMPLIANCE_RUBBER',
      annotations: ['@type KawaiiPhysicsXPBDComplianceType'],
    },
    {
      source: '.emmylua/KawaiiPhysics.d.lua',
      line: 86,
      kind: 'value',
      owner: '',
      name: 'KAWAII_PHYSICS_XPBD_COMPLIANCE_MUSCLE',
      documentation: 'Serialized as "Muscle".',
      invocation: 'global',
      declaration: 'KAWAII_PHYSICS_XPBD_COMPLIANCE_MUSCLE = KAWAII_PHYSICS_XPBD_COMPLIANCE_MUSCLE',
      annotations: ['@type KawaiiPhysicsXPBDComplianceType'],
    },
    {
      source: '.emmylua/KawaiiPhysics.d.lua',
      line: 89,
      kind: 'value',
      owner: '',
      name: 'KAWAII_PHYSICS_XPBD_COMPLIANCE_FAT',
      documentation: 'Serialized as "Fat".',
      invocation: 'global',
      declaration: 'KAWAII_PHYSICS_XPBD_COMPLIANCE_FAT = KAWAII_PHYSICS_XPBD_COMPLIANCE_FAT',
      annotations: ['@type KawaiiPhysicsXPBDComplianceType'],
    },
    {
      source: '.emmylua/KawaiiPhysics.d.lua',
      line: 92,
      kind: 'alias',
      owner: '',
      name: 'KawaiiPhysicsSyncBoneDirection',
      documentation: 'KawaiiPhysicsSyncBoneDirection enum values',
      invocation: 'global',
      declaration: 'KawaiiPhysicsSyncBoneDirection integer',
      annotations: [],
    },
    {
      source: '.emmylua/KawaiiPhysics.d.lua',
      line: 96,
      kind: 'value',
      owner: '',
      name: 'KAWAII_PHYSICS_SYNC_BONE_DIRECTION_BOTH',
      documentation: 'Serialized as "Both".',
      invocation: 'global',
      declaration:
        'KAWAII_PHYSICS_SYNC_BONE_DIRECTION_BOTH = KAWAII_PHYSICS_SYNC_BONE_DIRECTION_BOTH',
      annotations: ['@type KawaiiPhysicsSyncBoneDirection'],
    },
    {
      source: '.emmylua/KawaiiPhysics.d.lua',
      line: 99,
      kind: 'value',
      owner: '',
      name: 'KAWAII_PHYSICS_SYNC_BONE_DIRECTION_POSITIVE',
      documentation: 'Serialized as "Positive".',
      invocation: 'global',
      declaration:
        'KAWAII_PHYSICS_SYNC_BONE_DIRECTION_POSITIVE = KAWAII_PHYSICS_SYNC_BONE_DIRECTION_POSITIVE',
      annotations: ['@type KawaiiPhysicsSyncBoneDirection'],
    },
    {
      source: '.emmylua/KawaiiPhysics.d.lua',
      line: 102,
      kind: 'value',
      owner: '',
      name: 'KAWAII_PHYSICS_SYNC_BONE_DIRECTION_NEGATIVE',
      documentation: 'Serialized as "Negative".',
      invocation: 'global',
      declaration:
        'KAWAII_PHYSICS_SYNC_BONE_DIRECTION_NEGATIVE = KAWAII_PHYSICS_SYNC_BONE_DIRECTION_NEGATIVE',
      annotations: ['@type KawaiiPhysicsSyncBoneDirection'],
    },
    {
      source: '.emmylua/KawaiiPhysics.d.lua',
      line: 105,
      kind: 'value',
      owner: '',
      name: 'KAWAII_PHYSICS_SYNC_BONE_DIRECTION_NONE',
      documentation: 'Serialized as "None".',
      invocation: 'global',
      declaration:
        'KAWAII_PHYSICS_SYNC_BONE_DIRECTION_NONE = KAWAII_PHYSICS_SYNC_BONE_DIRECTION_NONE',
      annotations: ['@type KawaiiPhysicsSyncBoneDirection'],
    },
    {
      source: '.emmylua/KawaiiPhysics.d.lua',
      line: 107,
      kind: 'class',
      owner: '',
      name: 'KawaiiPhysicsSettings',
      documentation: '',
      invocation: 'global',
      declaration: 'KawaiiPhysicsSettings',
      annotations: [],
    },
    {
      source: '.emmylua/KawaiiPhysics.d.lua',
      line: 109,
      kind: 'field',
      owner: 'KawaiiPhysicsSettings',
      name: 'damping',
      documentation: '',
      invocation: 'instance',
      declaration: 'damping number Serialized as "Damping".',
      annotations: [],
    },
    {
      source: '.emmylua/KawaiiPhysics.d.lua',
      line: 110,
      kind: 'field',
      owner: 'KawaiiPhysicsSettings',
      name: 'stiffness',
      documentation: '',
      invocation: 'instance',
      declaration: 'stiffness number Serialized as "Stiffness".',
      annotations: [],
    },
    {
      source: '.emmylua/KawaiiPhysics.d.lua',
      line: 111,
      kind: 'field',
      owner: 'KawaiiPhysicsSettings',
      name: 'worldDampingLocation',
      documentation: '',
      invocation: 'instance',
      declaration: 'worldDampingLocation number Serialized as "World Damping Location".',
      annotations: [],
    },
    {
      source: '.emmylua/KawaiiPhysics.d.lua',
      line: 112,
      kind: 'field',
      owner: 'KawaiiPhysicsSettings',
      name: 'worldDampingRotation',
      documentation: '',
      invocation: 'instance',
      declaration: 'worldDampingRotation number Serialized as "World Damping Rotation".',
      annotations: [],
    },
    {
      source: '.emmylua/KawaiiPhysics.d.lua',
      line: 113,
      kind: 'field',
      owner: 'KawaiiPhysicsSettings',
      name: 'radius',
      documentation: '',
      invocation: 'instance',
      declaration: 'radius number Serialized as "Radius".',
      annotations: [],
    },
    {
      source: '.emmylua/KawaiiPhysics.d.lua',
      line: 114,
      kind: 'field',
      owner: 'KawaiiPhysicsSettings',
      name: 'limitAngle',
      documentation: '',
      invocation: 'instance',
      declaration: 'limitAngle number Serialized as "Limit Angle".',
      annotations: [],
    },
    {
      source: '.emmylua/KawaiiPhysics.d.lua',
      line: 115,
      kind: 'value',
      owner: '',
      name: 'KawaiiPhysicsSettings',
      documentation: '',
      invocation: 'global',
      declaration: 'KawaiiPhysicsSettings = {}',
      annotations: ['@overload fun(): KawaiiPhysicsSettings'],
    },
    {
      source: '.emmylua/KawaiiPhysics.d.lua',
      line: 118,
      kind: 'function',
      owner: 'KawaiiPhysicsSettings',
      name: 'new',
      documentation: '',
      invocation: 'static',
      declaration: 'KawaiiPhysicsSettings.new() end',
      annotations: ['@return KawaiiPhysicsSettings'],
    },
    {
      source: '.emmylua/KawaiiPhysics.d.lua',
      line: 121,
      kind: 'class',
      owner: '',
      name: 'KawaiiPhysicsRootBoneSetting',
      documentation: '',
      invocation: 'global',
      declaration: 'KawaiiPhysicsRootBoneSetting',
      annotations: [],
    },
    {
      source: '.emmylua/KawaiiPhysics.d.lua',
      line: 123,
      kind: 'field',
      owner: 'KawaiiPhysicsRootBoneSetting',
      name: 'rootBone',
      documentation: '',
      invocation: 'instance',
      declaration: 'rootBone string Serialized as "Root Bone".',
      annotations: [],
    },
    {
      source: '.emmylua/KawaiiPhysics.d.lua',
      line: 124,
      kind: 'field',
      owner: 'KawaiiPhysicsRootBoneSetting',
      name: 'overrideExcludeBones',
      documentation: '',
      invocation: 'instance',
      declaration: 'overrideExcludeBones string[] Serialized as "Override Exclude Bones".',
      annotations: [],
    },
    {
      source: '.emmylua/KawaiiPhysics.d.lua',
      line: 125,
      kind: 'field',
      owner: 'KawaiiPhysicsRootBoneSetting',
      name: 'useOverrideExcludeBones',
      documentation: '',
      invocation: 'instance',
      declaration: 'useOverrideExcludeBones boolean Serialized as "Use Override Exclude Bones".',
      annotations: [],
    },
    {
      source: '.emmylua/KawaiiPhysics.d.lua',
      line: 126,
      kind: 'value',
      owner: '',
      name: 'KawaiiPhysicsRootBoneSetting',
      documentation: '',
      invocation: 'global',
      declaration: 'KawaiiPhysicsRootBoneSetting = {}',
      annotations: ['@overload fun(): KawaiiPhysicsRootBoneSetting'],
    },
    {
      source: '.emmylua/KawaiiPhysics.d.lua',
      line: 129,
      kind: 'function',
      owner: 'KawaiiPhysicsRootBoneSetting',
      name: 'new',
      documentation: '',
      invocation: 'static',
      declaration: 'KawaiiPhysicsRootBoneSetting.new() end',
      annotations: ['@return KawaiiPhysicsRootBoneSetting'],
    },
    {
      source: '.emmylua/KawaiiPhysics.d.lua',
      line: 132,
      kind: 'class',
      owner: '',
      name: 'KawaiiPhysicsCollisionLimitBase',
      documentation: '',
      invocation: 'global',
      declaration: 'KawaiiPhysicsCollisionLimitBase',
      annotations: [],
    },
    {
      source: '.emmylua/KawaiiPhysics.d.lua',
      line: 133,
      kind: 'field',
      owner: 'KawaiiPhysicsCollisionLimitBase',
      name: 'drivingBone',
      documentation: '',
      invocation: 'instance',
      declaration: 'drivingBone string Serialized as "Driving Bone".',
      annotations: [],
    },
    {
      source: '.emmylua/KawaiiPhysics.d.lua',
      line: 134,
      kind: 'field',
      owner: 'KawaiiPhysicsCollisionLimitBase',
      name: 'offsetLocation',
      documentation: '',
      invocation: 'instance',
      declaration: 'offsetLocation Vector3 Serialized as "Offset Location".',
      annotations: [],
    },
    {
      source: '.emmylua/KawaiiPhysics.d.lua',
      line: 135,
      kind: 'field',
      owner: 'KawaiiPhysicsCollisionLimitBase',
      name: 'offsetRotation',
      documentation: '',
      invocation: 'instance',
      declaration: 'offsetRotation Quaternion Serialized as "Offset Rotation".',
      annotations: [],
    },
    {
      source: '.emmylua/KawaiiPhysics.d.lua',
      line: 136,
      kind: 'value',
      owner: '',
      name: 'KawaiiPhysicsCollisionLimitBase',
      documentation: '',
      invocation: 'global',
      declaration: 'KawaiiPhysicsCollisionLimitBase = {}',
      annotations: [],
    },
    {
      source: '.emmylua/KawaiiPhysics.d.lua',
      line: 139,
      kind: 'class',
      owner: '',
      name: 'KawaiiPhysicsSphericalLimit',
      documentation: '',
      invocation: 'global',
      declaration: 'KawaiiPhysicsSphericalLimit : KawaiiPhysicsCollisionLimitBase',
      annotations: [],
    },
    {
      source: '.emmylua/KawaiiPhysics.d.lua',
      line: 141,
      kind: 'field',
      owner: 'KawaiiPhysicsSphericalLimit',
      name: 'radius',
      documentation: '',
      invocation: 'instance',
      declaration: 'radius number Serialized as "Radius".',
      annotations: [],
    },
    {
      source: '.emmylua/KawaiiPhysics.d.lua',
      line: 142,
      kind: 'field',
      owner: 'KawaiiPhysicsSphericalLimit',
      name: 'limitType',
      documentation: '',
      invocation: 'instance',
      declaration: 'limitType KawaiiPhysicsSphericalLimitType Serialized as "Limit Type".',
      annotations: [],
    },
    {
      source: '.emmylua/KawaiiPhysics.d.lua',
      line: 143,
      kind: 'value',
      owner: '',
      name: 'KawaiiPhysicsSphericalLimit',
      documentation: '',
      invocation: 'global',
      declaration: 'KawaiiPhysicsSphericalLimit = {}',
      annotations: ['@overload fun(): KawaiiPhysicsSphericalLimit'],
    },
    {
      source: '.emmylua/KawaiiPhysics.d.lua',
      line: 146,
      kind: 'function',
      owner: 'KawaiiPhysicsSphericalLimit',
      name: 'new',
      documentation: '',
      invocation: 'static',
      declaration: 'KawaiiPhysicsSphericalLimit.new() end',
      annotations: ['@return KawaiiPhysicsSphericalLimit'],
    },
    {
      source: '.emmylua/KawaiiPhysics.d.lua',
      line: 149,
      kind: 'class',
      owner: '',
      name: 'KawaiiPhysicsCapsuleLimit',
      documentation: '',
      invocation: 'global',
      declaration: 'KawaiiPhysicsCapsuleLimit : KawaiiPhysicsCollisionLimitBase',
      annotations: [],
    },
    {
      source: '.emmylua/KawaiiPhysics.d.lua',
      line: 151,
      kind: 'field',
      owner: 'KawaiiPhysicsCapsuleLimit',
      name: 'radius',
      documentation: '',
      invocation: 'instance',
      declaration: 'radius number Serialized as "Radius".',
      annotations: [],
    },
    {
      source: '.emmylua/KawaiiPhysics.d.lua',
      line: 152,
      kind: 'field',
      owner: 'KawaiiPhysicsCapsuleLimit',
      name: 'length',
      documentation: '',
      invocation: 'instance',
      declaration: 'length number Serialized as "Length".',
      annotations: [],
    },
    {
      source: '.emmylua/KawaiiPhysics.d.lua',
      line: 153,
      kind: 'value',
      owner: '',
      name: 'KawaiiPhysicsCapsuleLimit',
      documentation: '',
      invocation: 'global',
      declaration: 'KawaiiPhysicsCapsuleLimit = {}',
      annotations: ['@overload fun(): KawaiiPhysicsCapsuleLimit'],
    },
    {
      source: '.emmylua/KawaiiPhysics.d.lua',
      line: 156,
      kind: 'function',
      owner: 'KawaiiPhysicsCapsuleLimit',
      name: 'new',
      documentation: '',
      invocation: 'static',
      declaration: 'KawaiiPhysicsCapsuleLimit.new() end',
      annotations: ['@return KawaiiPhysicsCapsuleLimit'],
    },
    {
      source: '.emmylua/KawaiiPhysics.d.lua',
      line: 159,
      kind: 'class',
      owner: '',
      name: 'KawaiiPhysicsBoxLimit',
      documentation: '',
      invocation: 'global',
      declaration: 'KawaiiPhysicsBoxLimit : KawaiiPhysicsCollisionLimitBase',
      annotations: [],
    },
    {
      source: '.emmylua/KawaiiPhysics.d.lua',
      line: 161,
      kind: 'field',
      owner: 'KawaiiPhysicsBoxLimit',
      name: 'extent',
      documentation: '',
      invocation: 'instance',
      declaration:
        'extent Vector3 Half size of the box along its local axes. Serialized as "Extent".',
      annotations: [],
    },
    {
      source: '.emmylua/KawaiiPhysics.d.lua',
      line: 162,
      kind: 'value',
      owner: '',
      name: 'KawaiiPhysicsBoxLimit',
      documentation: '',
      invocation: 'global',
      declaration: 'KawaiiPhysicsBoxLimit = {}',
      annotations: ['@overload fun(): KawaiiPhysicsBoxLimit'],
    },
    {
      source: '.emmylua/KawaiiPhysics.d.lua',
      line: 165,
      kind: 'function',
      owner: 'KawaiiPhysicsBoxLimit',
      name: 'new',
      documentation: '',
      invocation: 'static',
      declaration: 'KawaiiPhysicsBoxLimit.new() end',
      annotations: ['@return KawaiiPhysicsBoxLimit'],
    },
    {
      source: '.emmylua/KawaiiPhysics.d.lua',
      line: 168,
      kind: 'class',
      owner: '',
      name: 'KawaiiPhysicsPlanarLimit',
      documentation: '',
      invocation: 'global',
      declaration: 'KawaiiPhysicsPlanarLimit : KawaiiPhysicsCollisionLimitBase',
      annotations: [],
    },
    {
      source: '.emmylua/KawaiiPhysics.d.lua',
      line: 170,
      kind: 'value',
      owner: '',
      name: 'KawaiiPhysicsPlanarLimit',
      documentation: '',
      invocation: 'global',
      declaration: 'KawaiiPhysicsPlanarLimit = {}',
      annotations: ['@overload fun(): KawaiiPhysicsPlanarLimit'],
    },
    {
      source: '.emmylua/KawaiiPhysics.d.lua',
      line: 173,
      kind: 'function',
      owner: 'KawaiiPhysicsPlanarLimit',
      name: 'new',
      documentation: '',
      invocation: 'static',
      declaration: 'KawaiiPhysicsPlanarLimit.new() end',
      annotations: ['@return KawaiiPhysicsPlanarLimit'],
    },
    {
      source: '.emmylua/KawaiiPhysics.d.lua',
      line: 176,
      kind: 'class',
      owner: '',
      name: 'KawaiiPhysicsModifyBoneConstraint',
      documentation: '',
      invocation: 'global',
      declaration: 'KawaiiPhysicsModifyBoneConstraint',
      annotations: [],
    },
    {
      source: '.emmylua/KawaiiPhysics.d.lua',
      line: 178,
      kind: 'field',
      owner: 'KawaiiPhysicsModifyBoneConstraint',
      name: 'bone1',
      documentation: '',
      invocation: 'instance',
      declaration: 'bone1 string Serialized as "Bone 1".',
      annotations: [],
    },
    {
      source: '.emmylua/KawaiiPhysics.d.lua',
      line: 179,
      kind: 'field',
      owner: 'KawaiiPhysicsModifyBoneConstraint',
      name: 'bone2',
      documentation: '',
      invocation: 'instance',
      declaration: 'bone2 string Serialized as "Bone 2".',
      annotations: [],
    },
    {
      source: '.emmylua/KawaiiPhysics.d.lua',
      line: 180,
      kind: 'field',
      owner: 'KawaiiPhysicsModifyBoneConstraint',
      name: 'overrideCompliance',
      documentation: '',
      invocation: 'instance',
      declaration: 'overrideCompliance boolean Serialized as "Override Compliance".',
      annotations: [],
    },
    {
      source: '.emmylua/KawaiiPhysics.d.lua',
      line: 181,
      kind: 'field',
      owner: 'KawaiiPhysicsModifyBoneConstraint',
      name: 'complianceType',
      documentation: '',
      invocation: 'instance',
      declaration:
        'complianceType KawaiiPhysicsXPBDComplianceType Serialized as "Compliance Type".',
      annotations: [],
    },
    {
      source: '.emmylua/KawaiiPhysics.d.lua',
      line: 182,
      kind: 'field',
      owner: 'KawaiiPhysicsModifyBoneConstraint',
      name: 'excludeFromSubdivision',
      documentation: '',
      invocation: 'instance',
      declaration: 'excludeFromSubdivision boolean Serialized as "Exclude From Subdivision".',
      annotations: [],
    },
    {
      source: '.emmylua/KawaiiPhysics.d.lua',
      line: 183,
      kind: 'value',
      owner: '',
      name: 'KawaiiPhysicsModifyBoneConstraint',
      documentation: '',
      invocation: 'global',
      declaration: 'KawaiiPhysicsModifyBoneConstraint = {}',
      annotations: ['@overload fun(): KawaiiPhysicsModifyBoneConstraint'],
    },
    {
      source: '.emmylua/KawaiiPhysics.d.lua',
      line: 186,
      kind: 'function',
      owner: 'KawaiiPhysicsModifyBoneConstraint',
      name: 'new',
      documentation: '',
      invocation: 'static',
      declaration: 'KawaiiPhysicsModifyBoneConstraint.new() end',
      annotations: ['@return KawaiiPhysicsModifyBoneConstraint'],
    },
    {
      source: '.emmylua/KawaiiPhysics.d.lua',
      line: 189,
      kind: 'class',
      owner: '',
      name: 'KawaiiPhysicsSyncTargetRoot',
      documentation: '',
      invocation: 'global',
      declaration: 'KawaiiPhysicsSyncTargetRoot',
      annotations: [],
    },
    {
      source: '.emmylua/KawaiiPhysics.d.lua',
      line: 191,
      kind: 'field',
      owner: 'KawaiiPhysicsSyncTargetRoot',
      name: 'bone',
      documentation: '',
      invocation: 'instance',
      declaration: 'bone string Serialized as "Bone".',
      annotations: [],
    },
    {
      source: '.emmylua/KawaiiPhysics.d.lua',
      line: 192,
      kind: 'field',
      owner: 'KawaiiPhysicsSyncTargetRoot',
      name: 'includeChildBones',
      documentation: '',
      invocation: 'instance',
      declaration: 'includeChildBones boolean Serialized as "Include Child Bones".',
      annotations: [],
    },
    {
      source: '.emmylua/KawaiiPhysics.d.lua',
      line: 193,
      kind: 'field',
      owner: 'KawaiiPhysicsSyncTargetRoot',
      name: 'scaleCurveByBoneLengthRate',
      documentation: '',
      invocation: 'instance',
      declaration:
        'scaleCurveByBoneLengthRate FloatCurve Scale by length rate from this root (X: length rate, Y: scale); empty applies the full movement. Serialized as "Scale Curve By Bone Length Rate".',
      annotations: [],
    },
    {
      source: '.emmylua/KawaiiPhysics.d.lua',
      line: 194,
      kind: 'value',
      owner: '',
      name: 'KawaiiPhysicsSyncTargetRoot',
      documentation: '',
      invocation: 'global',
      declaration: 'KawaiiPhysicsSyncTargetRoot = {}',
      annotations: ['@overload fun(): KawaiiPhysicsSyncTargetRoot'],
    },
    {
      source: '.emmylua/KawaiiPhysics.d.lua',
      line: 197,
      kind: 'function',
      owner: 'KawaiiPhysicsSyncTargetRoot',
      name: 'new',
      documentation: '',
      invocation: 'static',
      declaration: 'KawaiiPhysicsSyncTargetRoot.new() end',
      annotations: ['@return KawaiiPhysicsSyncTargetRoot'],
    },
    {
      source: '.emmylua/KawaiiPhysics.d.lua',
      line: 200,
      kind: 'class',
      owner: '',
      name: 'KawaiiPhysicsSyncBone',
      documentation: '',
      invocation: 'global',
      declaration: 'KawaiiPhysicsSyncBone',
      annotations: [],
    },
    {
      source: '.emmylua/KawaiiPhysics.d.lua',
      line: 202,
      kind: 'field',
      owner: 'KawaiiPhysicsSyncBone',
      name: 'bone',
      documentation: '',
      invocation: 'instance',
      declaration: 'bone string Serialized as "Bone".',
      annotations: [],
    },
    {
      source: '.emmylua/KawaiiPhysics.d.lua',
      line: 203,
      kind: 'field',
      owner: 'KawaiiPhysicsSyncBone',
      name: 'globalScale',
      documentation: '',
      invocation: 'instance',
      declaration:
        'globalScale Vector3 Overall scale per axis, clamped to [0, 1] when applied to the component. Serialized as "Global Scale".',
      annotations: [],
    },
    {
      source: '.emmylua/KawaiiPhysics.d.lua',
      line: 204,
      kind: 'field',
      owner: 'KawaiiPhysicsSyncBone',
      name: 'scaleCurveByDeltaDistance',
      documentation: '',
      invocation: 'instance',
      declaration:
        'scaleCurveByDeltaDistance FloatCurve Scale by movement distance (X: distance, Y: scale); empty applies the full movement. Serialized as "Scale Curve By Delta Distance".',
      annotations: [],
    },
    {
      source: '.emmylua/KawaiiPhysics.d.lua',
      line: 205,
      kind: 'field',
      owner: 'KawaiiPhysicsSyncBone',
      name: 'applyDirectionX',
      documentation: '',
      invocation: 'instance',
      declaration:
        'applyDirectionX KawaiiPhysicsSyncBoneDirection Serialized as "Apply Direction X".',
      annotations: [],
    },
    {
      source: '.emmylua/KawaiiPhysics.d.lua',
      line: 206,
      kind: 'field',
      owner: 'KawaiiPhysicsSyncBone',
      name: 'applyDirectionY',
      documentation: '',
      invocation: 'instance',
      declaration:
        'applyDirectionY KawaiiPhysicsSyncBoneDirection Serialized as "Apply Direction Y".',
      annotations: [],
    },
    {
      source: '.emmylua/KawaiiPhysics.d.lua',
      line: 207,
      kind: 'field',
      owner: 'KawaiiPhysicsSyncBone',
      name: 'applyDirectionZ',
      documentation: '',
      invocation: 'instance',
      declaration:
        'applyDirectionZ KawaiiPhysicsSyncBoneDirection Serialized as "Apply Direction Z".',
      annotations: [],
    },
    {
      source: '.emmylua/KawaiiPhysics.d.lua',
      line: 208,
      kind: 'field',
      owner: 'KawaiiPhysicsSyncBone',
      name: 'enableDistanceAttenuation',
      documentation: '',
      invocation: 'instance',
      declaration: 'enableDistanceAttenuation boolean Serialized as "Enable Distance Attenuation".',
      annotations: [],
    },
    {
      source: '.emmylua/KawaiiPhysics.d.lua',
      line: 209,
      kind: 'field',
      owner: 'KawaiiPhysicsSyncBone',
      name: 'attenuationInnerRadius',
      documentation: '',
      invocation: 'instance',
      declaration: 'attenuationInnerRadius number Serialized as "Attenuation Inner Radius".',
      annotations: [],
    },
    {
      source: '.emmylua/KawaiiPhysics.d.lua',
      line: 210,
      kind: 'field',
      owner: 'KawaiiPhysicsSyncBone',
      name: 'attenuationOuterRadius',
      documentation: '',
      invocation: 'instance',
      declaration: 'attenuationOuterRadius number Serialized as "Attenuation Outer Radius".',
      annotations: [],
    },
    {
      source: '.emmylua/KawaiiPhysics.d.lua',
      line: 211,
      kind: 'field',
      owner: 'KawaiiPhysicsSyncBone',
      name: 'maxAttenuationRate',
      documentation: '',
      invocation: 'instance',
      declaration: 'maxAttenuationRate number Serialized as "Max Attenuation Rate".',
      annotations: [],
    },
    {
      source: '.emmylua/KawaiiPhysics.d.lua',
      line: 212,
      kind: 'value',
      owner: '',
      name: 'KawaiiPhysicsSyncBone',
      documentation: '',
      invocation: 'global',
      declaration: 'KawaiiPhysicsSyncBone = {}',
      annotations: ['@overload fun(): KawaiiPhysicsSyncBone'],
    },
    {
      source: '.emmylua/KawaiiPhysics.d.lua',
      line: 215,
      kind: 'function',
      owner: 'KawaiiPhysicsSyncBone',
      name: 'new',
      documentation: '',
      invocation: 'static',
      declaration: 'KawaiiPhysicsSyncBone.new() end',
      annotations: ['@return KawaiiPhysicsSyncBone'],
    },
    {
      source: '.emmylua/KawaiiPhysics.d.lua',
      line: 220,
      kind: 'function',
      owner: 'KawaiiPhysicsSyncBone',
      name: 'AddTargetRoot',
      documentation:
        'Add, read or replace target roots; indices are zero-based. Serialized as "Target Roots".',
      invocation: 'instance',
      declaration: 'KawaiiPhysicsSyncBone:AddTargetRoot(value) end',
      annotations: ['@param value KawaiiPhysicsSyncTargetRoot', '@return nil'],
    },
    {
      source: '.emmylua/KawaiiPhysics.d.lua',
      line: 223,
      kind: 'function',
      owner: 'KawaiiPhysicsSyncBone',
      name: 'ClearTargetRoots',
      documentation: '',
      invocation: 'instance',
      declaration: 'KawaiiPhysicsSyncBone:ClearTargetRoots() end',
      annotations: ['@return nil'],
    },
    {
      source: '.emmylua/KawaiiPhysics.d.lua',
      line: 226,
      kind: 'function',
      owner: 'KawaiiPhysicsSyncBone',
      name: 'GetNumTargetRoots',
      documentation: '',
      invocation: 'instance',
      declaration: 'KawaiiPhysicsSyncBone:GetNumTargetRoots() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/KawaiiPhysics.d.lua',
      line: 230,
      kind: 'function',
      owner: 'KawaiiPhysicsSyncBone',
      name: 'GetTargetRoot',
      documentation: '',
      invocation: 'instance',
      declaration: 'KawaiiPhysicsSyncBone:GetTargetRoot(index) end',
      annotations: ['@param index integer', '@return KawaiiPhysicsSyncTargetRoot'],
    },
    {
      source: '.emmylua/KawaiiPhysics.d.lua',
      line: 235,
      kind: 'function',
      owner: 'KawaiiPhysicsSyncBone',
      name: 'SetTargetRoot',
      documentation: '',
      invocation: 'instance',
      declaration: 'KawaiiPhysicsSyncBone:SetTargetRoot(index, value) end',
      annotations: [
        '@param index integer',
        '@param value KawaiiPhysicsSyncTargetRoot',
        '@return boolean',
      ],
    },
    {
      source: '.emmylua/KawaiiPhysics.d.lua',
      line: 238,
      kind: 'class',
      owner: '',
      name: 'KawaiiPhysics',
      documentation: '',
      invocation: 'global',
      declaration: 'KawaiiPhysics : Component',
      annotations: [],
    },
    {
      source: '.emmylua/KawaiiPhysics.d.lua',
      line: 241,
      kind: 'field',
      owner: 'KawaiiPhysics',
      name: 'alpha',
      documentation: '',
      invocation: 'instance',
      declaration: 'alpha number',
      annotations: [],
    },
    {
      source: '.emmylua/KawaiiPhysics.d.lua',
      line: 242,
      kind: 'field',
      owner: 'KawaiiPhysics',
      name: 'diagnostic',
      documentation: '',
      invocation: 'instance',
      declaration: 'diagnostic string',
      annotations: [],
    },
    {
      source: '.emmylua/KawaiiPhysics.d.lua',
      line: 243,
      kind: 'value',
      owner: '',
      name: 'KawaiiPhysics',
      documentation: '',
      invocation: 'global',
      declaration: 'KawaiiPhysics = {}',
      annotations: [
        '@overload fun(context: Context): KawaiiPhysics',
        '@overload fun(): KawaiiPhysics',
      ],
    },
    {
      source: '.emmylua/KawaiiPhysics.d.lua',
      line: 248,
      kind: 'function',
      owner: 'KawaiiPhysics',
      name: 'new',
      documentation: '',
      invocation: 'static',
      declaration: 'KawaiiPhysics.new() end',
      annotations: [
        '@overload fun(self: KawaiiPhysics, context: Context): KawaiiPhysics',
        '@overload fun(context: Context): KawaiiPhysics',
        '@return KawaiiPhysics',
      ],
    },
    {
      source: '.emmylua/KawaiiPhysics.d.lua',
      line: 253,
      kind: 'function',
      owner: 'KawaiiPhysics',
      name: 'SetRootBoneName',
      documentation:
        'Rebuild the simulated hierarchy from this root bone. Serialized as "Root Bone".',
      invocation: 'instance',
      declaration: 'KawaiiPhysics:SetRootBoneName(value) end',
      annotations: ['@param value string', '@return nil'],
    },
    {
      source: '.emmylua/KawaiiPhysics.d.lua',
      line: 256,
      kind: 'function',
      owner: 'KawaiiPhysics',
      name: 'GetRootBoneName',
      documentation: '',
      invocation: 'instance',
      declaration: 'KawaiiPhysics:GetRootBoneName() end',
      annotations: ['@return string'],
    },
    {
      source: '.emmylua/KawaiiPhysics.d.lua',
      line: 261,
      kind: 'function',
      owner: 'KawaiiPhysics',
      name: 'SetExcludeBoneNames',
      documentation:
        'Exclude these bones and their descendants from simulation; output descendants still follow their parent. Serialized as "Exclude Bones".',
      invocation: 'instance',
      declaration: 'KawaiiPhysics:SetExcludeBoneNames(value) end',
      annotations: ['@param value string[]', '@return nil'],
    },
    {
      source: '.emmylua/KawaiiPhysics.d.lua',
      line: 264,
      kind: 'function',
      owner: 'KawaiiPhysics',
      name: 'GetExcludeBoneNames',
      documentation: '',
      invocation: 'instance',
      declaration: 'KawaiiPhysics:GetExcludeBoneNames() end',
      annotations: ['@return string[]'],
    },
    {
      source: '.emmylua/KawaiiPhysics.d.lua',
      line: 269,
      kind: 'function',
      owner: 'KawaiiPhysics',
      name: 'SetDummyBoneLength',
      documentation:
        'Set terminal dummy length in simulation units; zero disables terminal dummies. Serialized as "Dummy Bone Length".',
      invocation: 'instance',
      declaration: 'KawaiiPhysics:SetDummyBoneLength(value) end',
      annotations: ['@param value number', '@return nil'],
    },
    {
      source: '.emmylua/KawaiiPhysics.d.lua',
      line: 272,
      kind: 'function',
      owner: 'KawaiiPhysics',
      name: 'GetDummyBoneLength',
      documentation: '',
      invocation: 'instance',
      declaration: 'KawaiiPhysics:GetDummyBoneLength() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/KawaiiPhysics.d.lua',
      line: 277,
      kind: 'function',
      owner: 'KawaiiPhysics',
      name: 'SetBoneSubdivisionCount',
      documentation:
        'Set the minimum inter-bone dummy count, clamped to [0, 10]; zero disables bone subdivision. Serialized as "Bone Subdivision Count".',
      invocation: 'instance',
      declaration: 'KawaiiPhysics:SetBoneSubdivisionCount(value) end',
      annotations: ['@param value integer', '@return nil'],
    },
    {
      source: '.emmylua/KawaiiPhysics.d.lua',
      line: 280,
      kind: 'function',
      owner: 'KawaiiPhysics',
      name: 'GetBoneSubdivisionCount',
      documentation: '',
      invocation: 'instance',
      declaration: 'KawaiiPhysics:GetBoneSubdivisionCount() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/KawaiiPhysics.d.lua',
      line: 285,
      kind: 'function',
      owner: 'KawaiiPhysics',
      name: 'SetBoneSubdivisionCollisionOnly',
      documentation:
        'Inter-bone dummies skip integration and are placed between their real endpoints. Serialized as "Bone Subdivision Collision Only".',
      invocation: 'instance',
      declaration: 'KawaiiPhysics:SetBoneSubdivisionCollisionOnly(value) end',
      annotations: ['@param value boolean', '@return nil'],
    },
    {
      source: '.emmylua/KawaiiPhysics.d.lua',
      line: 288,
      kind: 'function',
      owner: 'KawaiiPhysics',
      name: 'GetBoneSubdivisionCollisionOnly',
      documentation: '',
      invocation: 'instance',
      declaration: 'KawaiiPhysics:GetBoneSubdivisionCollisionOnly() end',
      annotations: ['@return boolean'],
    },
    {
      source: '.emmylua/KawaiiPhysics.d.lua',
      line: 293,
      kind: 'function',
      owner: 'KawaiiPhysics',
      name: 'SetBoneSubdivisionDensifyByRadius',
      documentation:
        'Add dummies where a segment is long relative to the collision radius. Serialized as "Bone Subdivision Densify By Radius".',
      invocation: 'instance',
      declaration: 'KawaiiPhysics:SetBoneSubdivisionDensifyByRadius(value) end',
      annotations: ['@param value boolean', '@return nil'],
    },
    {
      source: '.emmylua/KawaiiPhysics.d.lua',
      line: 296,
      kind: 'function',
      owner: 'KawaiiPhysics',
      name: 'GetBoneSubdivisionDensifyByRadius',
      documentation: '',
      invocation: 'instance',
      declaration: 'KawaiiPhysics:GetBoneSubdivisionDensifyByRadius() end',
      annotations: ['@return boolean'],
    },
    {
      source: '.emmylua/KawaiiPhysics.d.lua',
      line: 301,
      kind: 'function',
      owner: 'KawaiiPhysics',
      name: 'SetBoneConstraintSubdivisionCount',
      documentation:
        'Bridge collision-proxy dummies per bone constraint, clamped to [0, 10]; zero disables them. Serialized as "Bone Constraint Subdivision Count".',
      invocation: 'instance',
      declaration: 'KawaiiPhysics:SetBoneConstraintSubdivisionCount(value) end',
      annotations: ['@param value integer', '@return nil'],
    },
    {
      source: '.emmylua/KawaiiPhysics.d.lua',
      line: 304,
      kind: 'function',
      owner: 'KawaiiPhysics',
      name: 'GetBoneConstraintSubdivisionCount',
      documentation: '',
      invocation: 'instance',
      declaration: 'KawaiiPhysics:GetBoneConstraintSubdivisionCount() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/KawaiiPhysics.d.lua',
      line: 309,
      kind: 'function',
      owner: 'KawaiiPhysics',
      name: 'SetBoneConstraintSubdivisionFeedbackScale',
      documentation:
        'Strength of passing a bridge dummy\'s collision push to its endpoints, clamped to [0, 2]. Serialized as "Bone Constraint Subdivision Feedback Scale".',
      invocation: 'instance',
      declaration: 'KawaiiPhysics:SetBoneConstraintSubdivisionFeedbackScale(value) end',
      annotations: ['@param value number', '@return nil'],
    },
    {
      source: '.emmylua/KawaiiPhysics.d.lua',
      line: 312,
      kind: 'function',
      owner: 'KawaiiPhysics',
      name: 'GetBoneConstraintSubdivisionFeedbackScale',
      documentation: '',
      invocation: 'instance',
      declaration: 'KawaiiPhysics:GetBoneConstraintSubdivisionFeedbackScale() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/KawaiiPhysics.d.lua',
      line: 317,
      kind: 'function',
      owner: 'KawaiiPhysics',
      name: 'SetBoneConstraintGlobalComplianceType',
      documentation:
        'Compliance of bone constraints that do not override it. Serialized as "Bone Constraint Global Compliance Type".',
      invocation: 'instance',
      declaration: 'KawaiiPhysics:SetBoneConstraintGlobalComplianceType(value) end',
      annotations: ['@param value KawaiiPhysicsXPBDComplianceType', '@return nil'],
    },
    {
      source: '.emmylua/KawaiiPhysics.d.lua',
      line: 320,
      kind: 'function',
      owner: 'KawaiiPhysics',
      name: 'GetBoneConstraintGlobalComplianceType',
      documentation: '',
      invocation: 'instance',
      declaration: 'KawaiiPhysics:GetBoneConstraintGlobalComplianceType() end',
      annotations: ['@return KawaiiPhysicsXPBDComplianceType'],
    },
    {
      source: '.emmylua/KawaiiPhysics.d.lua',
      line: 325,
      kind: 'function',
      owner: 'KawaiiPhysics',
      name: 'SetBoneConstraintIterationCountBeforeCollision',
      documentation:
        'Bone constraint passes before and after collision, clamped to nonnegative. Serialized as "Bone Constraint Iteration Count Before Collision".',
      invocation: 'instance',
      declaration: 'KawaiiPhysics:SetBoneConstraintIterationCountBeforeCollision(value) end',
      annotations: ['@param value integer', '@return nil'],
    },
    {
      source: '.emmylua/KawaiiPhysics.d.lua',
      line: 328,
      kind: 'function',
      owner: 'KawaiiPhysics',
      name: 'GetBoneConstraintIterationCountBeforeCollision',
      documentation: '',
      invocation: 'instance',
      declaration: 'KawaiiPhysics:GetBoneConstraintIterationCountBeforeCollision() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/KawaiiPhysics.d.lua',
      line: 333,
      kind: 'function',
      owner: 'KawaiiPhysics',
      name: 'SetBoneConstraintIterationCountAfterCollision',
      documentation: 'Serialized as "Bone Constraint Iteration Count After Collision".',
      invocation: 'instance',
      declaration: 'KawaiiPhysics:SetBoneConstraintIterationCountAfterCollision(value) end',
      annotations: ['@param value integer', '@return nil'],
    },
    {
      source: '.emmylua/KawaiiPhysics.d.lua',
      line: 336,
      kind: 'function',
      owner: 'KawaiiPhysics',
      name: 'GetBoneConstraintIterationCountAfterCollision',
      documentation: '',
      invocation: 'instance',
      declaration: 'KawaiiPhysics:GetBoneConstraintIterationCountAfterCollision() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/KawaiiPhysics.d.lua',
      line: 341,
      kind: 'function',
      owner: 'KawaiiPhysics',
      name: 'SetAutoAddChildDummyBoneConstraint',
      documentation:
        'Also constrain the virtual tips and inter-bone dummies of constrained bones. Serialized as "Auto Add Child Dummy Bone Constraint".',
      invocation: 'instance',
      declaration: 'KawaiiPhysics:SetAutoAddChildDummyBoneConstraint(value) end',
      annotations: ['@param value boolean', '@return nil'],
    },
    {
      source: '.emmylua/KawaiiPhysics.d.lua',
      line: 344,
      kind: 'function',
      owner: 'KawaiiPhysics',
      name: 'GetAutoAddChildDummyBoneConstraint',
      documentation: '',
      invocation: 'instance',
      declaration: 'KawaiiPhysics:GetAutoAddChildDummyBoneConstraint() end',
      annotations: ['@return boolean'],
    },
    {
      source: '.emmylua/KawaiiPhysics.d.lua',
      line: 349,
      kind: 'function',
      owner: 'KawaiiPhysics',
      name: 'SetSimpleExternalForce',
      documentation:
        'Simple external force: a constant velocity added to positions, in world space by default. Serialized as "Simple External Force".',
      invocation: 'instance',
      declaration: 'KawaiiPhysics:SetSimpleExternalForce(value) end',
      annotations: ['@param value Vector3', '@return nil'],
    },
    {
      source: '.emmylua/KawaiiPhysics.d.lua',
      line: 352,
      kind: 'function',
      owner: 'KawaiiPhysics',
      name: 'GetSimpleExternalForce',
      documentation: '',
      invocation: 'instance',
      declaration: 'KawaiiPhysics:GetSimpleExternalForce() end',
      annotations: ['@return Vector3'],
    },
    {
      source: '.emmylua/KawaiiPhysics.d.lua',
      line: 357,
      kind: 'function',
      owner: 'KawaiiPhysics',
      name: 'SetUseWorldSpaceSimpleExternalForce',
      documentation: 'Serialized as "Use World Space Simple External Force".',
      invocation: 'instance',
      declaration: 'KawaiiPhysics:SetUseWorldSpaceSimpleExternalForce(value) end',
      annotations: ['@param value boolean', '@return nil'],
    },
    {
      source: '.emmylua/KawaiiPhysics.d.lua',
      line: 360,
      kind: 'function',
      owner: 'KawaiiPhysics',
      name: 'GetUseWorldSpaceSimpleExternalForce',
      documentation: '',
      invocation: 'instance',
      declaration: 'KawaiiPhysics:GetUseWorldSpaceSimpleExternalForce() end',
      annotations: ['@return boolean'],
    },
    {
      source: '.emmylua/KawaiiPhysics.d.lua',
      line: 365,
      kind: 'function',
      owner: 'KawaiiPhysics',
      name: 'SetPhysicsSettings',
      documentation: 'Set base physics settings; curves multiply these values.',
      invocation: 'instance',
      declaration: 'KawaiiPhysics:SetPhysicsSettings(value) end',
      annotations: ['@param value KawaiiPhysicsSettings', '@return nil'],
    },
    {
      source: '.emmylua/KawaiiPhysics.d.lua',
      line: 368,
      kind: 'function',
      owner: 'KawaiiPhysics',
      name: 'GetPhysicsSettings',
      documentation: '',
      invocation: 'instance',
      declaration: 'KawaiiPhysics:GetPhysicsSettings() end',
      annotations: ['@return KawaiiPhysicsSettings'],
    },
    {
      source: '.emmylua/KawaiiPhysics.d.lua',
      line: 373,
      kind: 'function',
      owner: 'KawaiiPhysics',
      name: 'SetGravity',
      documentation:
        'Set gravity acceleration, in world space by default. Serialized as "Gravity".',
      invocation: 'instance',
      declaration: 'KawaiiPhysics:SetGravity(value) end',
      annotations: ['@param value Vector3', '@return nil'],
    },
    {
      source: '.emmylua/KawaiiPhysics.d.lua',
      line: 376,
      kind: 'function',
      owner: 'KawaiiPhysics',
      name: 'GetGravity',
      documentation: '',
      invocation: 'instance',
      declaration: 'KawaiiPhysics:GetGravity() end',
      annotations: ['@return Vector3'],
    },
    {
      source: '.emmylua/KawaiiPhysics.d.lua',
      line: 381,
      kind: 'function',
      owner: 'KawaiiPhysics',
      name: 'SetTeleportDistanceThreshold',
      documentation:
        'Set automatic teleport distance; zero disables the distance test. Serialized as "Teleport Distance Threshold".',
      invocation: 'instance',
      declaration: 'KawaiiPhysics:SetTeleportDistanceThreshold(value) end',
      annotations: ['@param value number', '@return nil'],
    },
    {
      source: '.emmylua/KawaiiPhysics.d.lua',
      line: 384,
      kind: 'function',
      owner: 'KawaiiPhysics',
      name: 'GetTeleportDistanceThreshold',
      documentation: '',
      invocation: 'instance',
      declaration: 'KawaiiPhysics:GetTeleportDistanceThreshold() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/KawaiiPhysics.d.lua',
      line: 389,
      kind: 'function',
      owner: 'KawaiiPhysics',
      name: 'SetTeleportRotationThreshold',
      documentation:
        'Set automatic teleport angle in degrees; zero disables the angle test. Serialized as "Teleport Rotation Threshold".',
      invocation: 'instance',
      declaration: 'KawaiiPhysics:SetTeleportRotationThreshold(value) end',
      annotations: ['@param value number', '@return nil'],
    },
    {
      source: '.emmylua/KawaiiPhysics.d.lua',
      line: 392,
      kind: 'function',
      owner: 'KawaiiPhysics',
      name: 'GetTeleportRotationThreshold',
      documentation: '',
      invocation: 'instance',
      declaration: 'KawaiiPhysics:GetTeleportRotationThreshold() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/KawaiiPhysics.d.lua',
      line: 397,
      kind: 'function',
      owner: 'KawaiiPhysics',
      name: 'SetBoneForwardAxis',
      documentation:
        'Select the imported bone local forward axis. Serialized as "Bone Forward Axis".',
      invocation: 'instance',
      declaration: 'KawaiiPhysics:SetBoneForwardAxis(value) end',
      annotations: ['@param value KawaiiPhysicsBoneForwardAxis', '@return nil'],
    },
    {
      source: '.emmylua/KawaiiPhysics.d.lua',
      line: 400,
      kind: 'function',
      owner: 'KawaiiPhysics',
      name: 'GetBoneForwardAxis',
      documentation: '',
      invocation: 'instance',
      declaration: 'KawaiiPhysics:GetBoneForwardAxis() end',
      annotations: ['@return KawaiiPhysicsBoneForwardAxis'],
    },
    {
      source: '.emmylua/KawaiiPhysics.d.lua',
      line: 405,
      kind: 'function',
      owner: 'KawaiiPhysics',
      name: 'SetTargetFramerate',
      documentation:
        'Set simulation frequency in Hz; values below 1 are clamped to 1. Serialized as "Target Framerate".',
      invocation: 'instance',
      declaration: 'KawaiiPhysics:SetTargetFramerate(value) end',
      annotations: ['@param value integer', '@return nil'],
    },
    {
      source: '.emmylua/KawaiiPhysics.d.lua',
      line: 408,
      kind: 'function',
      owner: 'KawaiiPhysics',
      name: 'GetTargetFramerate',
      documentation: '',
      invocation: 'instance',
      declaration: 'KawaiiPhysics:GetTargetFramerate() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/KawaiiPhysics.d.lua',
      line: 413,
      kind: 'function',
      owner: 'KawaiiPhysics',
      name: 'SetPlanarConstraint',
      documentation:
        'Constrain particles to the selected parent-pose plane. Serialized as "Planar Constraint".',
      invocation: 'instance',
      declaration: 'KawaiiPhysics:SetPlanarConstraint(value) end',
      annotations: ['@param value KawaiiPhysicsPlanarConstraint', '@return nil'],
    },
    {
      source: '.emmylua/KawaiiPhysics.d.lua',
      line: 416,
      kind: 'function',
      owner: 'KawaiiPhysics',
      name: 'GetPlanarConstraint',
      documentation: '',
      invocation: 'instance',
      declaration: 'KawaiiPhysics:GetPlanarConstraint() end',
      annotations: ['@return KawaiiPhysicsPlanarConstraint'],
    },
    {
      source: '.emmylua/KawaiiPhysics.d.lua',
      line: 421,
      kind: 'function',
      owner: 'KawaiiPhysics',
      name: 'SetSkelCompMoveScale',
      documentation:
        'Scale each component of character motion before applying movement following. Serialized as "Skel Comp Move Scale".',
      invocation: 'instance',
      declaration: 'KawaiiPhysics:SetSkelCompMoveScale(value) end',
      annotations: ['@param value Vector3', '@return nil'],
    },
    {
      source: '.emmylua/KawaiiPhysics.d.lua',
      line: 424,
      kind: 'function',
      owner: 'KawaiiPhysics',
      name: 'GetSkelCompMoveScale',
      documentation: '',
      invocation: 'instance',
      declaration: 'KawaiiPhysics:GetSkelCompMoveScale() end',
      annotations: ['@return Vector3'],
    },
    {
      source: '.emmylua/KawaiiPhysics.d.lua',
      line: 429,
      kind: 'function',
      owner: 'KawaiiPhysics',
      name: 'SetWarmUpFrames',
      documentation:
        'Set the number of simulation iterations used by requested warm-up. Serialized as "Warm Up Frames".',
      invocation: 'instance',
      declaration: 'KawaiiPhysics:SetWarmUpFrames(value) end',
      annotations: ['@param value integer', '@return nil'],
    },
    {
      source: '.emmylua/KawaiiPhysics.d.lua',
      line: 432,
      kind: 'function',
      owner: 'KawaiiPhysics',
      name: 'GetWarmUpFrames',
      documentation: '',
      invocation: 'instance',
      declaration: 'KawaiiPhysics:GetWarmUpFrames() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/KawaiiPhysics.d.lua',
      line: 437,
      kind: 'function',
      owner: 'KawaiiPhysics',
      name: 'SetUseWarmUpWhenResetDynamics',
      documentation:
        'Request warm-up when dynamics are reset or teleported. Serialized as "Use Warm Up When Reset Dynamics".',
      invocation: 'instance',
      declaration: 'KawaiiPhysics:SetUseWarmUpWhenResetDynamics(value) end',
      annotations: ['@param value boolean', '@return nil'],
    },
    {
      source: '.emmylua/KawaiiPhysics.d.lua',
      line: 440,
      kind: 'function',
      owner: 'KawaiiPhysics',
      name: 'GetUseWarmUpWhenResetDynamics',
      documentation: '',
      invocation: 'instance',
      declaration: 'KawaiiPhysics:GetUseWarmUpWhenResetDynamics() end',
      annotations: ['@return boolean'],
    },
    {
      source: '.emmylua/KawaiiPhysics.d.lua',
      line: 445,
      kind: 'function',
      owner: 'KawaiiPhysics',
      name: 'SetUseWorldSpaceGravity',
      documentation:
        'Interpret gravity in world space when true, otherwise in component space. Serialized as "Use World Space Gravity".',
      invocation: 'instance',
      declaration: 'KawaiiPhysics:SetUseWorldSpaceGravity(value) end',
      annotations: ['@param value boolean', '@return nil'],
    },
    {
      source: '.emmylua/KawaiiPhysics.d.lua',
      line: 448,
      kind: 'function',
      owner: 'KawaiiPhysics',
      name: 'GetUseWorldSpaceGravity',
      documentation: '',
      invocation: 'instance',
      declaration: 'KawaiiPhysics:GetUseWorldSpaceGravity() end',
      annotations: ['@return boolean'],
    },
    {
      source: '.emmylua/KawaiiPhysics.d.lua',
      line: 453,
      kind: 'function',
      owner: 'KawaiiPhysics',
      name: 'SetUseFixedSubstepping',
      documentation:
        'Use fixed substeps; configuration is per component. Serialized as "Use Fixed Substepping".',
      invocation: 'instance',
      declaration: 'KawaiiPhysics:SetUseFixedSubstepping(value) end',
      annotations: ['@param value boolean', '@return nil'],
    },
    {
      source: '.emmylua/KawaiiPhysics.d.lua',
      line: 456,
      kind: 'function',
      owner: 'KawaiiPhysics',
      name: 'GetUseFixedSubstepping',
      documentation: '',
      invocation: 'instance',
      declaration: 'KawaiiPhysics:GetUseFixedSubstepping() end',
      annotations: ['@return boolean'],
    },
    {
      source: '.emmylua/KawaiiPhysics.d.lua',
      line: 461,
      kind: 'function',
      owner: 'KawaiiPhysics',
      name: 'SetMaxSubsteps',
      documentation:
        'Limit fixed substeps per evaluation, clamped to 1..16; excess elapsed time is discarded. Serialized as "Max Substeps".',
      invocation: 'instance',
      declaration: 'KawaiiPhysics:SetMaxSubsteps(value) end',
      annotations: ['@param value integer', '@return nil'],
    },
    {
      source: '.emmylua/KawaiiPhysics.d.lua',
      line: 464,
      kind: 'function',
      owner: 'KawaiiPhysics',
      name: 'GetMaxSubsteps',
      documentation: '',
      invocation: 'instance',
      declaration: 'KawaiiPhysics:GetMaxSubsteps() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/KawaiiPhysics.d.lua',
      line: 469,
      kind: 'function',
      owner: 'KawaiiPhysics',
      name: 'SetSimulationSpace',
      documentation:
        'Select simulation reference space; existing particle history is converted. Serialized as "Simulation Space".',
      invocation: 'instance',
      declaration: 'KawaiiPhysics:SetSimulationSpace(value) end',
      annotations: ['@param value KawaiiPhysicsSimulationSpace', '@return nil'],
    },
    {
      source: '.emmylua/KawaiiPhysics.d.lua',
      line: 472,
      kind: 'function',
      owner: 'KawaiiPhysics',
      name: 'GetSimulationSpace',
      documentation: '',
      invocation: 'instance',
      declaration: 'KawaiiPhysics:GetSimulationSpace() end',
      annotations: ['@return KawaiiPhysicsSimulationSpace'],
    },
    {
      source: '.emmylua/KawaiiPhysics.d.lua',
      line: 477,
      kind: 'function',
      owner: 'KawaiiPhysics',
      name: 'SetSimulationBaseBoneName',
      documentation:
        'Set the reference bone used by BaseBoneSpace. Serialized as "Simulation Base Bone".',
      invocation: 'instance',
      declaration: 'KawaiiPhysics:SetSimulationBaseBoneName(value) end',
      annotations: ['@param value string', '@return nil'],
    },
    {
      source: '.emmylua/KawaiiPhysics.d.lua',
      line: 480,
      kind: 'function',
      owner: 'KawaiiPhysics',
      name: 'GetSimulationBaseBoneName',
      documentation: '',
      invocation: 'instance',
      declaration: 'KawaiiPhysics:GetSimulationBaseBoneName() end',
      annotations: ['@return string'],
    },
    {
      source: '.emmylua/KawaiiPhysics.d.lua',
      line: 485,
      kind: 'function',
      owner: 'KawaiiPhysics',
      name: 'AddAdditionalRootBone',
      documentation:
        'Add, read or replace configuration values; indices are zero-based. Out-of-range fields are clamped. Serialized as "Additional Root Bones".',
      invocation: 'instance',
      declaration: 'KawaiiPhysics:AddAdditionalRootBone(value) end',
      annotations: ['@param value KawaiiPhysicsRootBoneSetting', '@return nil'],
    },
    {
      source: '.emmylua/KawaiiPhysics.d.lua',
      line: 488,
      kind: 'function',
      owner: 'KawaiiPhysics',
      name: 'ClearAdditionalRootBones',
      documentation: '',
      invocation: 'instance',
      declaration: 'KawaiiPhysics:ClearAdditionalRootBones() end',
      annotations: ['@return nil'],
    },
    {
      source: '.emmylua/KawaiiPhysics.d.lua',
      line: 491,
      kind: 'function',
      owner: 'KawaiiPhysics',
      name: 'GetNumAdditionalRootBones',
      documentation: '',
      invocation: 'instance',
      declaration: 'KawaiiPhysics:GetNumAdditionalRootBones() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/KawaiiPhysics.d.lua',
      line: 495,
      kind: 'function',
      owner: 'KawaiiPhysics',
      name: 'GetAdditionalRootBone',
      documentation: '',
      invocation: 'instance',
      declaration: 'KawaiiPhysics:GetAdditionalRootBone(index) end',
      annotations: ['@param index integer', '@return KawaiiPhysicsRootBoneSetting'],
    },
    {
      source: '.emmylua/KawaiiPhysics.d.lua',
      line: 500,
      kind: 'function',
      owner: 'KawaiiPhysics',
      name: 'SetAdditionalRootBone',
      documentation: '',
      invocation: 'instance',
      declaration: 'KawaiiPhysics:SetAdditionalRootBone(index, value) end',
      annotations: [
        '@param index integer',
        '@param value KawaiiPhysicsRootBoneSetting',
        '@return boolean',
      ],
    },
    {
      source: '.emmylua/KawaiiPhysics.d.lua',
      line: 505,
      kind: 'function',
      owner: 'KawaiiPhysics',
      name: 'AddSphericalLimit',
      documentation:
        'Add, read or replace configuration values; indices are zero-based. Out-of-range fields are clamped. Serialized as "Spherical Limits".',
      invocation: 'instance',
      declaration: 'KawaiiPhysics:AddSphericalLimit(value) end',
      annotations: ['@param value KawaiiPhysicsSphericalLimit', '@return nil'],
    },
    {
      source: '.emmylua/KawaiiPhysics.d.lua',
      line: 508,
      kind: 'function',
      owner: 'KawaiiPhysics',
      name: 'ClearSphericalLimits',
      documentation: '',
      invocation: 'instance',
      declaration: 'KawaiiPhysics:ClearSphericalLimits() end',
      annotations: ['@return nil'],
    },
    {
      source: '.emmylua/KawaiiPhysics.d.lua',
      line: 511,
      kind: 'function',
      owner: 'KawaiiPhysics',
      name: 'GetNumSphericalLimits',
      documentation: '',
      invocation: 'instance',
      declaration: 'KawaiiPhysics:GetNumSphericalLimits() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/KawaiiPhysics.d.lua',
      line: 515,
      kind: 'function',
      owner: 'KawaiiPhysics',
      name: 'GetSphericalLimit',
      documentation: '',
      invocation: 'instance',
      declaration: 'KawaiiPhysics:GetSphericalLimit(index) end',
      annotations: ['@param index integer', '@return KawaiiPhysicsSphericalLimit'],
    },
    {
      source: '.emmylua/KawaiiPhysics.d.lua',
      line: 520,
      kind: 'function',
      owner: 'KawaiiPhysics',
      name: 'SetSphericalLimit',
      documentation: '',
      invocation: 'instance',
      declaration: 'KawaiiPhysics:SetSphericalLimit(index, value) end',
      annotations: [
        '@param index integer',
        '@param value KawaiiPhysicsSphericalLimit',
        '@return boolean',
      ],
    },
    {
      source: '.emmylua/KawaiiPhysics.d.lua',
      line: 525,
      kind: 'function',
      owner: 'KawaiiPhysics',
      name: 'AddCapsuleLimit',
      documentation:
        'Add, read or replace configuration values; indices are zero-based. Out-of-range fields are clamped. Serialized as "Capsule Limits".',
      invocation: 'instance',
      declaration: 'KawaiiPhysics:AddCapsuleLimit(value) end',
      annotations: ['@param value KawaiiPhysicsCapsuleLimit', '@return nil'],
    },
    {
      source: '.emmylua/KawaiiPhysics.d.lua',
      line: 528,
      kind: 'function',
      owner: 'KawaiiPhysics',
      name: 'ClearCapsuleLimits',
      documentation: '',
      invocation: 'instance',
      declaration: 'KawaiiPhysics:ClearCapsuleLimits() end',
      annotations: ['@return nil'],
    },
    {
      source: '.emmylua/KawaiiPhysics.d.lua',
      line: 531,
      kind: 'function',
      owner: 'KawaiiPhysics',
      name: 'GetNumCapsuleLimits',
      documentation: '',
      invocation: 'instance',
      declaration: 'KawaiiPhysics:GetNumCapsuleLimits() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/KawaiiPhysics.d.lua',
      line: 535,
      kind: 'function',
      owner: 'KawaiiPhysics',
      name: 'GetCapsuleLimit',
      documentation: '',
      invocation: 'instance',
      declaration: 'KawaiiPhysics:GetCapsuleLimit(index) end',
      annotations: ['@param index integer', '@return KawaiiPhysicsCapsuleLimit'],
    },
    {
      source: '.emmylua/KawaiiPhysics.d.lua',
      line: 540,
      kind: 'function',
      owner: 'KawaiiPhysics',
      name: 'SetCapsuleLimit',
      documentation: '',
      invocation: 'instance',
      declaration: 'KawaiiPhysics:SetCapsuleLimit(index, value) end',
      annotations: [
        '@param index integer',
        '@param value KawaiiPhysicsCapsuleLimit',
        '@return boolean',
      ],
    },
    {
      source: '.emmylua/KawaiiPhysics.d.lua',
      line: 545,
      kind: 'function',
      owner: 'KawaiiPhysics',
      name: 'AddBoxLimit',
      documentation:
        'Add, read or replace configuration values; indices are zero-based. Out-of-range fields are clamped. Serialized as "Box Limits".',
      invocation: 'instance',
      declaration: 'KawaiiPhysics:AddBoxLimit(value) end',
      annotations: ['@param value KawaiiPhysicsBoxLimit', '@return nil'],
    },
    {
      source: '.emmylua/KawaiiPhysics.d.lua',
      line: 548,
      kind: 'function',
      owner: 'KawaiiPhysics',
      name: 'ClearBoxLimits',
      documentation: '',
      invocation: 'instance',
      declaration: 'KawaiiPhysics:ClearBoxLimits() end',
      annotations: ['@return nil'],
    },
    {
      source: '.emmylua/KawaiiPhysics.d.lua',
      line: 551,
      kind: 'function',
      owner: 'KawaiiPhysics',
      name: 'GetNumBoxLimits',
      documentation: '',
      invocation: 'instance',
      declaration: 'KawaiiPhysics:GetNumBoxLimits() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/KawaiiPhysics.d.lua',
      line: 555,
      kind: 'function',
      owner: 'KawaiiPhysics',
      name: 'GetBoxLimit',
      documentation: '',
      invocation: 'instance',
      declaration: 'KawaiiPhysics:GetBoxLimit(index) end',
      annotations: ['@param index integer', '@return KawaiiPhysicsBoxLimit'],
    },
    {
      source: '.emmylua/KawaiiPhysics.d.lua',
      line: 560,
      kind: 'function',
      owner: 'KawaiiPhysics',
      name: 'SetBoxLimit',
      documentation: '',
      invocation: 'instance',
      declaration: 'KawaiiPhysics:SetBoxLimit(index, value) end',
      annotations: [
        '@param index integer',
        '@param value KawaiiPhysicsBoxLimit',
        '@return boolean',
      ],
    },
    {
      source: '.emmylua/KawaiiPhysics.d.lua',
      line: 565,
      kind: 'function',
      owner: 'KawaiiPhysics',
      name: 'AddPlanarLimit',
      documentation:
        'Add, read or replace configuration values; indices are zero-based. Out-of-range fields are clamped. Serialized as "Planar Limits".',
      invocation: 'instance',
      declaration: 'KawaiiPhysics:AddPlanarLimit(value) end',
      annotations: ['@param value KawaiiPhysicsPlanarLimit', '@return nil'],
    },
    {
      source: '.emmylua/KawaiiPhysics.d.lua',
      line: 568,
      kind: 'function',
      owner: 'KawaiiPhysics',
      name: 'ClearPlanarLimits',
      documentation: '',
      invocation: 'instance',
      declaration: 'KawaiiPhysics:ClearPlanarLimits() end',
      annotations: ['@return nil'],
    },
    {
      source: '.emmylua/KawaiiPhysics.d.lua',
      line: 571,
      kind: 'function',
      owner: 'KawaiiPhysics',
      name: 'GetNumPlanarLimits',
      documentation: '',
      invocation: 'instance',
      declaration: 'KawaiiPhysics:GetNumPlanarLimits() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/KawaiiPhysics.d.lua',
      line: 575,
      kind: 'function',
      owner: 'KawaiiPhysics',
      name: 'GetPlanarLimit',
      documentation: '',
      invocation: 'instance',
      declaration: 'KawaiiPhysics:GetPlanarLimit(index) end',
      annotations: ['@param index integer', '@return KawaiiPhysicsPlanarLimit'],
    },
    {
      source: '.emmylua/KawaiiPhysics.d.lua',
      line: 580,
      kind: 'function',
      owner: 'KawaiiPhysics',
      name: 'SetPlanarLimit',
      documentation: '',
      invocation: 'instance',
      declaration: 'KawaiiPhysics:SetPlanarLimit(index, value) end',
      annotations: [
        '@param index integer',
        '@param value KawaiiPhysicsPlanarLimit',
        '@return boolean',
      ],
    },
    {
      source: '.emmylua/KawaiiPhysics.d.lua',
      line: 585,
      kind: 'function',
      owner: 'KawaiiPhysics',
      name: 'AddBoneConstraint',
      documentation:
        'Add, read or replace bone constraints; a change re-pairs them on the existing chain and keeps the swing. Serialized as "Bone Constraints".',
      invocation: 'instance',
      declaration: 'KawaiiPhysics:AddBoneConstraint(value) end',
      annotations: ['@param value KawaiiPhysicsModifyBoneConstraint', '@return nil'],
    },
    {
      source: '.emmylua/KawaiiPhysics.d.lua',
      line: 588,
      kind: 'function',
      owner: 'KawaiiPhysics',
      name: 'ClearBoneConstraints',
      documentation: '',
      invocation: 'instance',
      declaration: 'KawaiiPhysics:ClearBoneConstraints() end',
      annotations: ['@return nil'],
    },
    {
      source: '.emmylua/KawaiiPhysics.d.lua',
      line: 591,
      kind: 'function',
      owner: 'KawaiiPhysics',
      name: 'GetNumBoneConstraints',
      documentation: '',
      invocation: 'instance',
      declaration: 'KawaiiPhysics:GetNumBoneConstraints() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/KawaiiPhysics.d.lua',
      line: 595,
      kind: 'function',
      owner: 'KawaiiPhysics',
      name: 'GetBoneConstraint',
      documentation: '',
      invocation: 'instance',
      declaration: 'KawaiiPhysics:GetBoneConstraint(index) end',
      annotations: ['@param index integer', '@return KawaiiPhysicsModifyBoneConstraint'],
    },
    {
      source: '.emmylua/KawaiiPhysics.d.lua',
      line: 600,
      kind: 'function',
      owner: 'KawaiiPhysics',
      name: 'SetBoneConstraint',
      documentation: '',
      invocation: 'instance',
      declaration: 'KawaiiPhysics:SetBoneConstraint(index, value) end',
      annotations: [
        '@param index integer',
        '@param value KawaiiPhysicsModifyBoneConstraint',
        '@return boolean',
      ],
    },
    {
      source: '.emmylua/KawaiiPhysics.d.lua',
      line: 605,
      kind: 'function',
      owner: 'KawaiiPhysics',
      name: 'AddSyncBone',
      documentation:
        'Add, read or replace sync bones; a change re-resolves targets and keeps the swing. Out-of-range fields are clamped. Serialized as "Sync Bones".',
      invocation: 'instance',
      declaration: 'KawaiiPhysics:AddSyncBone(value) end',
      annotations: ['@param value KawaiiPhysicsSyncBone', '@return nil'],
    },
    {
      source: '.emmylua/KawaiiPhysics.d.lua',
      line: 608,
      kind: 'function',
      owner: 'KawaiiPhysics',
      name: 'ClearSyncBones',
      documentation: '',
      invocation: 'instance',
      declaration: 'KawaiiPhysics:ClearSyncBones() end',
      annotations: ['@return nil'],
    },
    {
      source: '.emmylua/KawaiiPhysics.d.lua',
      line: 611,
      kind: 'function',
      owner: 'KawaiiPhysics',
      name: 'GetNumSyncBones',
      documentation: '',
      invocation: 'instance',
      declaration: 'KawaiiPhysics:GetNumSyncBones() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/KawaiiPhysics.d.lua',
      line: 615,
      kind: 'function',
      owner: 'KawaiiPhysics',
      name: 'GetSyncBone',
      documentation: '',
      invocation: 'instance',
      declaration: 'KawaiiPhysics:GetSyncBone(index) end',
      annotations: ['@param index integer', '@return KawaiiPhysicsSyncBone'],
    },
    {
      source: '.emmylua/KawaiiPhysics.d.lua',
      line: 620,
      kind: 'function',
      owner: 'KawaiiPhysics',
      name: 'SetSyncBone',
      documentation: '',
      invocation: 'instance',
      declaration: 'KawaiiPhysics:SetSyncBone(index, value) end',
      annotations: [
        '@param index integer',
        '@param value KawaiiPhysicsSyncBone',
        '@return boolean',
      ],
    },
    {
      source: '.emmylua/KawaiiPhysics.d.lua',
      line: 625,
      kind: 'function',
      owner: 'KawaiiPhysics',
      name: 'SetDampingCurveData',
      documentation:
        'Set the multiplier curve sampled at normalized bone-chain length. Serialized as "Damping Curve Data".',
      invocation: 'instance',
      declaration: 'KawaiiPhysics:SetDampingCurveData(value) end',
      annotations: ['@param value FloatCurve', '@return nil'],
    },
    {
      source: '.emmylua/KawaiiPhysics.d.lua',
      line: 628,
      kind: 'function',
      owner: 'KawaiiPhysics',
      name: 'GetDampingCurveData',
      documentation: '',
      invocation: 'instance',
      declaration: 'KawaiiPhysics:GetDampingCurveData() end',
      annotations: ['@return FloatCurve'],
    },
    {
      source: '.emmylua/KawaiiPhysics.d.lua',
      line: 633,
      kind: 'function',
      owner: 'KawaiiPhysics',
      name: 'SetStiffnessCurveData',
      documentation:
        'Set the multiplier curve sampled at normalized bone-chain length. Serialized as "Stiffness Curve Data".',
      invocation: 'instance',
      declaration: 'KawaiiPhysics:SetStiffnessCurveData(value) end',
      annotations: ['@param value FloatCurve', '@return nil'],
    },
    {
      source: '.emmylua/KawaiiPhysics.d.lua',
      line: 636,
      kind: 'function',
      owner: 'KawaiiPhysics',
      name: 'GetStiffnessCurveData',
      documentation: '',
      invocation: 'instance',
      declaration: 'KawaiiPhysics:GetStiffnessCurveData() end',
      annotations: ['@return FloatCurve'],
    },
    {
      source: '.emmylua/KawaiiPhysics.d.lua',
      line: 641,
      kind: 'function',
      owner: 'KawaiiPhysics',
      name: 'SetWorldDampingLocationCurveData',
      documentation:
        'Set the multiplier curve sampled at normalized bone-chain length. Serialized as "World Damping Location Curve Data".',
      invocation: 'instance',
      declaration: 'KawaiiPhysics:SetWorldDampingLocationCurveData(value) end',
      annotations: ['@param value FloatCurve', '@return nil'],
    },
    {
      source: '.emmylua/KawaiiPhysics.d.lua',
      line: 644,
      kind: 'function',
      owner: 'KawaiiPhysics',
      name: 'GetWorldDampingLocationCurveData',
      documentation: '',
      invocation: 'instance',
      declaration: 'KawaiiPhysics:GetWorldDampingLocationCurveData() end',
      annotations: ['@return FloatCurve'],
    },
    {
      source: '.emmylua/KawaiiPhysics.d.lua',
      line: 649,
      kind: 'function',
      owner: 'KawaiiPhysics',
      name: 'SetWorldDampingRotationCurveData',
      documentation:
        'Set the multiplier curve sampled at normalized bone-chain length. Serialized as "World Damping Rotation Curve Data".',
      invocation: 'instance',
      declaration: 'KawaiiPhysics:SetWorldDampingRotationCurveData(value) end',
      annotations: ['@param value FloatCurve', '@return nil'],
    },
    {
      source: '.emmylua/KawaiiPhysics.d.lua',
      line: 652,
      kind: 'function',
      owner: 'KawaiiPhysics',
      name: 'GetWorldDampingRotationCurveData',
      documentation: '',
      invocation: 'instance',
      declaration: 'KawaiiPhysics:GetWorldDampingRotationCurveData() end',
      annotations: ['@return FloatCurve'],
    },
    {
      source: '.emmylua/KawaiiPhysics.d.lua',
      line: 657,
      kind: 'function',
      owner: 'KawaiiPhysics',
      name: 'SetRadiusCurveData',
      documentation:
        'Set the multiplier curve sampled at normalized bone-chain length. Serialized as "Radius Curve Data".',
      invocation: 'instance',
      declaration: 'KawaiiPhysics:SetRadiusCurveData(value) end',
      annotations: ['@param value FloatCurve', '@return nil'],
    },
    {
      source: '.emmylua/KawaiiPhysics.d.lua',
      line: 660,
      kind: 'function',
      owner: 'KawaiiPhysics',
      name: 'GetRadiusCurveData',
      documentation: '',
      invocation: 'instance',
      declaration: 'KawaiiPhysics:GetRadiusCurveData() end',
      annotations: ['@return FloatCurve'],
    },
    {
      source: '.emmylua/KawaiiPhysics.d.lua',
      line: 665,
      kind: 'function',
      owner: 'KawaiiPhysics',
      name: 'SetLimitAngleCurveData',
      documentation:
        'Set the multiplier curve sampled at normalized bone-chain length. Serialized as "Limit Angle Curve Data".',
      invocation: 'instance',
      declaration: 'KawaiiPhysics:SetLimitAngleCurveData(value) end',
      annotations: ['@param value FloatCurve', '@return nil'],
    },
    {
      source: '.emmylua/KawaiiPhysics.d.lua',
      line: 668,
      kind: 'function',
      owner: 'KawaiiPhysics',
      name: 'GetLimitAngleCurveData',
      documentation: '',
      invocation: 'instance',
      declaration: 'KawaiiPhysics:GetLimitAngleCurveData() end',
      annotations: ['@return FloatCurve'],
    },
    {
      source: '.emmylua/KawaiiPhysics.d.lua',
      line: 673,
      kind: 'function',
      owner: 'KawaiiPhysics',
      name: 'SetAlpha',
      documentation:
        'Blend in local space; zero removes this component\'s contribution and freezes simulation. Serialized as "Alpha".',
      invocation: 'instance',
      declaration: 'KawaiiPhysics:SetAlpha(alpha) end',
      annotations: ['@param alpha number', '@return nil'],
    },
    {
      source: '.emmylua/KawaiiPhysics.d.lua',
      line: 676,
      kind: 'function',
      owner: 'KawaiiPhysics',
      name: 'GetAlpha',
      documentation: '',
      invocation: 'instance',
      declaration: 'KawaiiPhysics:GetAlpha() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/KawaiiPhysics.d.lua',
      line: 680,
      kind: 'function',
      owner: 'KawaiiPhysics',
      name: 'ResetDynamics',
      documentation:
        'Reset at the next effective evaluation; requests survive invisibility and pause.',
      invocation: 'instance',
      declaration: 'KawaiiPhysics:ResetDynamics() end',
      annotations: ['@return nil'],
    },
    {
      source: '.emmylua/KawaiiPhysics.d.lua',
      line: 685,
      kind: 'function',
      owner: 'KawaiiPhysics',
      name: 'SetNeedWarmUp',
      documentation: 'Serialized as "Need Warm Up".',
      invocation: 'instance',
      declaration: 'KawaiiPhysics:SetNeedWarmUp(value) end',
      annotations: ['@param value boolean', '@return nil'],
    },
    {
      source: '.emmylua/KawaiiPhysics.d.lua',
      line: 688,
      kind: 'function',
      owner: 'KawaiiPhysics',
      name: 'GetNeedWarmUp',
      documentation: '',
      invocation: 'instance',
      declaration: 'KawaiiPhysics:GetNeedWarmUp() end',
      annotations: ['@return boolean'],
    },
    {
      source: '.emmylua/KawaiiPhysics.d.lua',
      line: 691,
      kind: 'function',
      owner: 'KawaiiPhysics',
      name: 'GetDiagnostic',
      documentation: '',
      invocation: 'instance',
      declaration: 'KawaiiPhysics:GetDiagnostic() end',
      annotations: ['@return string'],
    },
  ]
}
