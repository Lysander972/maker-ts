/** @noSelf */
declare module 'maker/internal' {
  /** KawaiiPhysicsBoneForwardAxis enum values */
  type KawaiiPhysicsBoneForwardAxis = number
  /** Serialized as "X_Positive". */
  const KAWAII_PHYSICS_BONE_FORWARD_X_POSITIVE: KawaiiPhysicsBoneForwardAxis
  /** Serialized as "X_Negative". */
  const KAWAII_PHYSICS_BONE_FORWARD_X_NEGATIVE: KawaiiPhysicsBoneForwardAxis
  /** Serialized as "Y_Positive". */
  const KAWAII_PHYSICS_BONE_FORWARD_Y_POSITIVE: KawaiiPhysicsBoneForwardAxis
  /** Serialized as "Y_Negative". */
  const KAWAII_PHYSICS_BONE_FORWARD_Y_NEGATIVE: KawaiiPhysicsBoneForwardAxis
  /** Serialized as "Z_Positive". */
  const KAWAII_PHYSICS_BONE_FORWARD_Z_POSITIVE: KawaiiPhysicsBoneForwardAxis
  /** Serialized as "Z_Negative". */
  const KAWAII_PHYSICS_BONE_FORWARD_Z_NEGATIVE: KawaiiPhysicsBoneForwardAxis
  /** KawaiiPhysicsPlanarConstraint enum values */
  type KawaiiPhysicsPlanarConstraint = number
  /** Serialized as "None". */
  const KAWAII_PHYSICS_PLANAR_CONSTRAINT_NONE: KawaiiPhysicsPlanarConstraint
  /** Serialized as "X". */
  const KAWAII_PHYSICS_PLANAR_CONSTRAINT_X: KawaiiPhysicsPlanarConstraint
  /** Serialized as "Y". */
  const KAWAII_PHYSICS_PLANAR_CONSTRAINT_Y: KawaiiPhysicsPlanarConstraint
  /** Serialized as "Z". */
  const KAWAII_PHYSICS_PLANAR_CONSTRAINT_Z: KawaiiPhysicsPlanarConstraint
  /** KawaiiPhysicsSphericalLimitType enum values */
  type KawaiiPhysicsSphericalLimitType = number
  /** Serialized as "Outer". */
  const KAWAII_PHYSICS_SPHERICAL_LIMIT_OUTER: KawaiiPhysicsSphericalLimitType
  /** Serialized as "Inner". */
  const KAWAII_PHYSICS_SPHERICAL_LIMIT_INNER: KawaiiPhysicsSphericalLimitType
  /** KawaiiPhysicsSimulationSpace enum values */
  type KawaiiPhysicsSimulationSpace = number
  /** Serialized as "ComponentSpace". */
  const KAWAII_PHYSICS_SIMULATION_COMPONENT_SPACE: KawaiiPhysicsSimulationSpace
  /** Serialized as "WorldSpace". */
  const KAWAII_PHYSICS_SIMULATION_WORLD_SPACE: KawaiiPhysicsSimulationSpace
  /** Serialized as "BaseBoneSpace". */
  const KAWAII_PHYSICS_SIMULATION_BASE_BONE_SPACE: KawaiiPhysicsSimulationSpace
  /** KawaiiPhysicsXPBDComplianceType enum values */
  type KawaiiPhysicsXPBDComplianceType = number
  /** Serialized as "Concrete". */
  const KAWAII_PHYSICS_XPBD_COMPLIANCE_CONCRETE: KawaiiPhysicsXPBDComplianceType
  /** Serialized as "Wood". */
  const KAWAII_PHYSICS_XPBD_COMPLIANCE_WOOD: KawaiiPhysicsXPBDComplianceType
  /** Serialized as "Leather". */
  const KAWAII_PHYSICS_XPBD_COMPLIANCE_LEATHER: KawaiiPhysicsXPBDComplianceType
  /** Serialized as "Tendon". */
  const KAWAII_PHYSICS_XPBD_COMPLIANCE_TENDON: KawaiiPhysicsXPBDComplianceType
  /** Serialized as "Rubber". */
  const KAWAII_PHYSICS_XPBD_COMPLIANCE_RUBBER: KawaiiPhysicsXPBDComplianceType
  /** Serialized as "Muscle". */
  const KAWAII_PHYSICS_XPBD_COMPLIANCE_MUSCLE: KawaiiPhysicsXPBDComplianceType
  /** Serialized as "Fat". */
  const KAWAII_PHYSICS_XPBD_COMPLIANCE_FAT: KawaiiPhysicsXPBDComplianceType
  /** KawaiiPhysicsSyncBoneDirection enum values */
  type KawaiiPhysicsSyncBoneDirection = number
  /** Serialized as "Both". */
  const KAWAII_PHYSICS_SYNC_BONE_DIRECTION_BOTH: KawaiiPhysicsSyncBoneDirection
  /** Serialized as "Positive". */
  const KAWAII_PHYSICS_SYNC_BONE_DIRECTION_POSITIVE: KawaiiPhysicsSyncBoneDirection
  /** Serialized as "Negative". */
  const KAWAII_PHYSICS_SYNC_BONE_DIRECTION_NEGATIVE: KawaiiPhysicsSyncBoneDirection
  /** Serialized as "None". */
  const KAWAII_PHYSICS_SYNC_BONE_DIRECTION_NONE: KawaiiPhysicsSyncBoneDirection
  interface KawaiiPhysicsSettings {
    /** Serialized as "Damping". */
    damping: number
    /** Serialized as "Stiffness". */
    stiffness: number
    /** Serialized as "World Damping Location". */
    worldDampingLocation: number
    /** Serialized as "World Damping Rotation". */
    worldDampingRotation: number
    /** Serialized as "Radius". */
    radius: number
    /** Serialized as "Limit Angle". */
    limitAngle: number
  }
  const KawaiiPhysicsSettings: {
    (): KawaiiPhysicsSettings
    /** @noSelf */
    'new'(): KawaiiPhysicsSettings
  }
  interface KawaiiPhysicsRootBoneSetting {
    /** Serialized as "Root Bone". */
    rootBone: string
    /** Serialized as "Override Exclude Bones". */
    overrideExcludeBones: ReadonlyArray<string>
    /** Serialized as "Use Override Exclude Bones". */
    useOverrideExcludeBones: boolean
  }
  const KawaiiPhysicsRootBoneSetting: {
    (): KawaiiPhysicsRootBoneSetting
    /** @noSelf */
    'new'(): KawaiiPhysicsRootBoneSetting
  }
  interface KawaiiPhysicsCollisionLimitBase {
    /** Serialized as "Driving Bone". */
    drivingBone: string
    /** Serialized as "Offset Location". */
    offsetLocation: Vector3
    /** Serialized as "Offset Rotation". */
    offsetRotation: Quaternion
  }
  const KawaiiPhysicsCollisionLimitBase: {}
  interface KawaiiPhysicsSphericalLimit extends Omit<
    KawaiiPhysicsCollisionLimitBase,
    'radius' | 'limitType'
  > {
    /** Serialized as "Radius". */
    radius: number
    /** Serialized as "Limit Type". */
    limitType: KawaiiPhysicsSphericalLimitType
  }
  const KawaiiPhysicsSphericalLimit: {
    (): KawaiiPhysicsSphericalLimit
    /** @noSelf */
    'new'(): KawaiiPhysicsSphericalLimit
  }
  interface KawaiiPhysicsCapsuleLimit extends Omit<
    KawaiiPhysicsCollisionLimitBase,
    'radius' | 'length'
  > {
    /** Serialized as "Radius". */
    radius: number
    /** Serialized as "Length". */
    length: number
  }
  const KawaiiPhysicsCapsuleLimit: {
    (): KawaiiPhysicsCapsuleLimit
    /** @noSelf */
    'new'(): KawaiiPhysicsCapsuleLimit
  }
  interface KawaiiPhysicsBoxLimit extends Omit<KawaiiPhysicsCollisionLimitBase, 'extent'> {
    /** Half size of the box along its local axes. Serialized as "Extent". */
    extent: Vector3
  }
  const KawaiiPhysicsBoxLimit: {
    (): KawaiiPhysicsBoxLimit
    /** @noSelf */
    'new'(): KawaiiPhysicsBoxLimit
  }
  interface KawaiiPhysicsPlanarLimit extends Omit<KawaiiPhysicsCollisionLimitBase, never> {}
  const KawaiiPhysicsPlanarLimit: {
    (): KawaiiPhysicsPlanarLimit
    /** @noSelf */
    'new'(): KawaiiPhysicsPlanarLimit
  }
  interface KawaiiPhysicsModifyBoneConstraint {
    /** Serialized as "Bone 1". */
    bone1: string
    /** Serialized as "Bone 2". */
    bone2: string
    /** Serialized as "Override Compliance". */
    overrideCompliance: boolean
    /** Serialized as "Compliance Type". */
    complianceType: KawaiiPhysicsXPBDComplianceType
    /** Serialized as "Exclude From Subdivision". */
    excludeFromSubdivision: boolean
  }
  const KawaiiPhysicsModifyBoneConstraint: {
    (): KawaiiPhysicsModifyBoneConstraint
    /** @noSelf */
    'new'(): KawaiiPhysicsModifyBoneConstraint
  }
  interface KawaiiPhysicsSyncTargetRoot {
    /** Serialized as "Bone". */
    bone: string
    /** Serialized as "Include Child Bones". */
    includeChildBones: boolean
    /** Scale by length rate from this root (X: length rate, Y: scale); empty applies the full movement. Serialized as "Scale Curve By Bone Length Rate". */
    scaleCurveByBoneLengthRate: FloatCurve
  }
  const KawaiiPhysicsSyncTargetRoot: {
    (): KawaiiPhysicsSyncTargetRoot
    /** @noSelf */
    'new'(): KawaiiPhysicsSyncTargetRoot
  }
  interface KawaiiPhysicsSyncBone {
    /** Serialized as "Bone". */
    bone: string
    /** Overall scale per axis, clamped to [0, 1] when applied to the component. Serialized as "Global Scale". */
    globalScale: Vector3
    /** Scale by movement distance (X: distance, Y: scale); empty applies the full movement. Serialized as "Scale Curve By Delta Distance". */
    scaleCurveByDeltaDistance: FloatCurve
    /** Serialized as "Apply Direction X". */
    applyDirectionX: KawaiiPhysicsSyncBoneDirection
    /** Serialized as "Apply Direction Y". */
    applyDirectionY: KawaiiPhysicsSyncBoneDirection
    /** Serialized as "Apply Direction Z". */
    applyDirectionZ: KawaiiPhysicsSyncBoneDirection
    /** Serialized as "Enable Distance Attenuation". */
    enableDistanceAttenuation: boolean
    /** Serialized as "Attenuation Inner Radius". */
    attenuationInnerRadius: number
    /** Serialized as "Attenuation Outer Radius". */
    attenuationOuterRadius: number
    /** Serialized as "Max Attenuation Rate". */
    maxAttenuationRate: number
    /** Add, read or replace target roots; indices are zero-based. Serialized as "Target Roots". */
    AddTargetRoot(value: KawaiiPhysicsSyncTargetRoot): LuaMultiReturn<[undefined]>
    ClearTargetRoots(): LuaMultiReturn<[undefined]>
    GetNumTargetRoots(): number
    GetTargetRoot(index: number): KawaiiPhysicsSyncTargetRoot
    SetTargetRoot(index: number, value: KawaiiPhysicsSyncTargetRoot): boolean
  }
  const KawaiiPhysicsSyncBone: {
    (): KawaiiPhysicsSyncBone
    /** @noSelf */
    'new'(): KawaiiPhysicsSyncBone
  }
  interface KawaiiPhysics extends Omit<
    Component,
    | 'alpha'
    | 'diagnostic'
    | 'SetRootBoneName'
    | 'GetRootBoneName'
    | 'SetExcludeBoneNames'
    | 'GetExcludeBoneNames'
    | 'SetDummyBoneLength'
    | 'GetDummyBoneLength'
    | 'SetBoneSubdivisionCount'
    | 'GetBoneSubdivisionCount'
    | 'SetBoneSubdivisionCollisionOnly'
    | 'GetBoneSubdivisionCollisionOnly'
    | 'SetBoneSubdivisionDensifyByRadius'
    | 'GetBoneSubdivisionDensifyByRadius'
    | 'SetBoneConstraintSubdivisionCount'
    | 'GetBoneConstraintSubdivisionCount'
    | 'SetBoneConstraintSubdivisionFeedbackScale'
    | 'GetBoneConstraintSubdivisionFeedbackScale'
    | 'SetBoneConstraintGlobalComplianceType'
    | 'GetBoneConstraintGlobalComplianceType'
    | 'SetBoneConstraintIterationCountBeforeCollision'
    | 'GetBoneConstraintIterationCountBeforeCollision'
    | 'SetBoneConstraintIterationCountAfterCollision'
    | 'GetBoneConstraintIterationCountAfterCollision'
    | 'SetAutoAddChildDummyBoneConstraint'
    | 'GetAutoAddChildDummyBoneConstraint'
    | 'SetSimpleExternalForce'
    | 'GetSimpleExternalForce'
    | 'SetUseWorldSpaceSimpleExternalForce'
    | 'GetUseWorldSpaceSimpleExternalForce'
    | 'SetPhysicsSettings'
    | 'GetPhysicsSettings'
    | 'SetGravity'
    | 'GetGravity'
    | 'SetTeleportDistanceThreshold'
    | 'GetTeleportDistanceThreshold'
    | 'SetTeleportRotationThreshold'
    | 'GetTeleportRotationThreshold'
    | 'SetBoneForwardAxis'
    | 'GetBoneForwardAxis'
    | 'SetTargetFramerate'
    | 'GetTargetFramerate'
    | 'SetPlanarConstraint'
    | 'GetPlanarConstraint'
    | 'SetSkelCompMoveScale'
    | 'GetSkelCompMoveScale'
    | 'SetWarmUpFrames'
    | 'GetWarmUpFrames'
    | 'SetUseWarmUpWhenResetDynamics'
    | 'GetUseWarmUpWhenResetDynamics'
    | 'SetUseWorldSpaceGravity'
    | 'GetUseWorldSpaceGravity'
    | 'SetUseFixedSubstepping'
    | 'GetUseFixedSubstepping'
    | 'SetMaxSubsteps'
    | 'GetMaxSubsteps'
    | 'SetSimulationSpace'
    | 'GetSimulationSpace'
    | 'SetSimulationBaseBoneName'
    | 'GetSimulationBaseBoneName'
    | 'AddAdditionalRootBone'
    | 'ClearAdditionalRootBones'
    | 'GetNumAdditionalRootBones'
    | 'GetAdditionalRootBone'
    | 'SetAdditionalRootBone'
    | 'AddSphericalLimit'
    | 'ClearSphericalLimits'
    | 'GetNumSphericalLimits'
    | 'GetSphericalLimit'
    | 'SetSphericalLimit'
    | 'AddCapsuleLimit'
    | 'ClearCapsuleLimits'
    | 'GetNumCapsuleLimits'
    | 'GetCapsuleLimit'
    | 'SetCapsuleLimit'
    | 'AddBoxLimit'
    | 'ClearBoxLimits'
    | 'GetNumBoxLimits'
    | 'GetBoxLimit'
    | 'SetBoxLimit'
    | 'AddPlanarLimit'
    | 'ClearPlanarLimits'
    | 'GetNumPlanarLimits'
    | 'GetPlanarLimit'
    | 'SetPlanarLimit'
    | 'AddBoneConstraint'
    | 'ClearBoneConstraints'
    | 'GetNumBoneConstraints'
    | 'GetBoneConstraint'
    | 'SetBoneConstraint'
    | 'AddSyncBone'
    | 'ClearSyncBones'
    | 'GetNumSyncBones'
    | 'GetSyncBone'
    | 'SetSyncBone'
    | 'SetDampingCurveData'
    | 'GetDampingCurveData'
    | 'SetStiffnessCurveData'
    | 'GetStiffnessCurveData'
    | 'SetWorldDampingLocationCurveData'
    | 'GetWorldDampingLocationCurveData'
    | 'SetWorldDampingRotationCurveData'
    | 'GetWorldDampingRotationCurveData'
    | 'SetRadiusCurveData'
    | 'GetRadiusCurveData'
    | 'SetLimitAngleCurveData'
    | 'GetLimitAngleCurveData'
    | 'SetAlpha'
    | 'GetAlpha'
    | 'ResetDynamics'
    | 'SetNeedWarmUp'
    | 'GetNeedWarmUp'
    | 'GetDiagnostic'
  > {
    alpha: number
    diagnostic: string
    /** Rebuild the simulated hierarchy from this root bone. Serialized as "Root Bone". */
    SetRootBoneName(value: string): LuaMultiReturn<[undefined]>
    GetRootBoneName(): string
    /** Exclude these bones and their descendants from simulation; output descendants still follow their parent. Serialized as "Exclude Bones". */
    SetExcludeBoneNames(value: ReadonlyArray<string>): LuaMultiReturn<[undefined]>
    GetExcludeBoneNames(): ReadonlyArray<string>
    /** Set terminal dummy length in simulation units; zero disables terminal dummies. Serialized as "Dummy Bone Length". */
    SetDummyBoneLength(value: number): LuaMultiReturn<[undefined]>
    GetDummyBoneLength(): number
    /** Set the minimum inter-bone dummy count, clamped to [0, 10]; zero disables bone subdivision. Serialized as "Bone Subdivision Count". */
    SetBoneSubdivisionCount(value: number): LuaMultiReturn<[undefined]>
    GetBoneSubdivisionCount(): number
    /** Inter-bone dummies skip integration and are placed between their real endpoints. Serialized as "Bone Subdivision Collision Only". */
    SetBoneSubdivisionCollisionOnly(value: boolean): LuaMultiReturn<[undefined]>
    GetBoneSubdivisionCollisionOnly(): boolean
    /** Add dummies where a segment is long relative to the collision radius. Serialized as "Bone Subdivision Densify By Radius". */
    SetBoneSubdivisionDensifyByRadius(value: boolean): LuaMultiReturn<[undefined]>
    GetBoneSubdivisionDensifyByRadius(): boolean
    /** Bridge collision-proxy dummies per bone constraint, clamped to [0, 10]; zero disables them. Serialized as "Bone Constraint Subdivision Count". */
    SetBoneConstraintSubdivisionCount(value: number): LuaMultiReturn<[undefined]>
    GetBoneConstraintSubdivisionCount(): number
    /** Strength of passing a bridge dummy's collision push to its endpoints, clamped to [0, 2]. Serialized as "Bone Constraint Subdivision Feedback Scale". */
    SetBoneConstraintSubdivisionFeedbackScale(value: number): LuaMultiReturn<[undefined]>
    GetBoneConstraintSubdivisionFeedbackScale(): number
    /** Compliance of bone constraints that do not override it. Serialized as "Bone Constraint Global Compliance Type". */
    SetBoneConstraintGlobalComplianceType(
      value: KawaiiPhysicsXPBDComplianceType,
    ): LuaMultiReturn<[undefined]>
    GetBoneConstraintGlobalComplianceType(): KawaiiPhysicsXPBDComplianceType
    /** Bone constraint passes before and after collision, clamped to nonnegative. Serialized as "Bone Constraint Iteration Count Before Collision". */
    SetBoneConstraintIterationCountBeforeCollision(value: number): LuaMultiReturn<[undefined]>
    GetBoneConstraintIterationCountBeforeCollision(): number
    /** Serialized as "Bone Constraint Iteration Count After Collision". */
    SetBoneConstraintIterationCountAfterCollision(value: number): LuaMultiReturn<[undefined]>
    GetBoneConstraintIterationCountAfterCollision(): number
    /** Also constrain the virtual tips and inter-bone dummies of constrained bones. Serialized as "Auto Add Child Dummy Bone Constraint". */
    SetAutoAddChildDummyBoneConstraint(value: boolean): LuaMultiReturn<[undefined]>
    GetAutoAddChildDummyBoneConstraint(): boolean
    /** Simple external force: a constant velocity added to positions, in world space by default. Serialized as "Simple External Force". */
    SetSimpleExternalForce(value: Vector3): LuaMultiReturn<[undefined]>
    GetSimpleExternalForce(): Vector3
    /** Serialized as "Use World Space Simple External Force". */
    SetUseWorldSpaceSimpleExternalForce(value: boolean): LuaMultiReturn<[undefined]>
    GetUseWorldSpaceSimpleExternalForce(): boolean
    /** Set base physics settings; curves multiply these values. */
    SetPhysicsSettings(value: KawaiiPhysicsSettings): LuaMultiReturn<[undefined]>
    GetPhysicsSettings(): KawaiiPhysicsSettings
    /** Set gravity acceleration, in world space by default. Serialized as "Gravity". */
    SetGravity(value: Vector3): LuaMultiReturn<[undefined]>
    GetGravity(): Vector3
    /** Set automatic teleport distance; zero disables the distance test. Serialized as "Teleport Distance Threshold". */
    SetTeleportDistanceThreshold(value: number): LuaMultiReturn<[undefined]>
    GetTeleportDistanceThreshold(): number
    /** Set automatic teleport angle in degrees; zero disables the angle test. Serialized as "Teleport Rotation Threshold". */
    SetTeleportRotationThreshold(value: number): LuaMultiReturn<[undefined]>
    GetTeleportRotationThreshold(): number
    /** Select the imported bone local forward axis. Serialized as "Bone Forward Axis". */
    SetBoneForwardAxis(value: KawaiiPhysicsBoneForwardAxis): LuaMultiReturn<[undefined]>
    GetBoneForwardAxis(): KawaiiPhysicsBoneForwardAxis
    /** Set simulation frequency in Hz; values below 1 are clamped to 1. Serialized as "Target Framerate". */
    SetTargetFramerate(value: number): LuaMultiReturn<[undefined]>
    GetTargetFramerate(): number
    /** Constrain particles to the selected parent-pose plane. Serialized as "Planar Constraint". */
    SetPlanarConstraint(value: KawaiiPhysicsPlanarConstraint): LuaMultiReturn<[undefined]>
    GetPlanarConstraint(): KawaiiPhysicsPlanarConstraint
    /** Scale each component of character motion before applying movement following. Serialized as "Skel Comp Move Scale". */
    SetSkelCompMoveScale(value: Vector3): LuaMultiReturn<[undefined]>
    GetSkelCompMoveScale(): Vector3
    /** Set the number of simulation iterations used by requested warm-up. Serialized as "Warm Up Frames". */
    SetWarmUpFrames(value: number): LuaMultiReturn<[undefined]>
    GetWarmUpFrames(): number
    /** Request warm-up when dynamics are reset or teleported. Serialized as "Use Warm Up When Reset Dynamics". */
    SetUseWarmUpWhenResetDynamics(value: boolean): LuaMultiReturn<[undefined]>
    GetUseWarmUpWhenResetDynamics(): boolean
    /** Interpret gravity in world space when true, otherwise in component space. Serialized as "Use World Space Gravity". */
    SetUseWorldSpaceGravity(value: boolean): LuaMultiReturn<[undefined]>
    GetUseWorldSpaceGravity(): boolean
    /** Use fixed substeps; configuration is per component. Serialized as "Use Fixed Substepping". */
    SetUseFixedSubstepping(value: boolean): LuaMultiReturn<[undefined]>
    GetUseFixedSubstepping(): boolean
    /** Limit fixed substeps per evaluation, clamped to 1..16; excess elapsed time is discarded. Serialized as "Max Substeps". */
    SetMaxSubsteps(value: number): LuaMultiReturn<[undefined]>
    GetMaxSubsteps(): number
    /** Select simulation reference space; existing particle history is converted. Serialized as "Simulation Space". */
    SetSimulationSpace(value: KawaiiPhysicsSimulationSpace): LuaMultiReturn<[undefined]>
    GetSimulationSpace(): KawaiiPhysicsSimulationSpace
    /** Set the reference bone used by BaseBoneSpace. Serialized as "Simulation Base Bone". */
    SetSimulationBaseBoneName(value: string): LuaMultiReturn<[undefined]>
    GetSimulationBaseBoneName(): string
    /** Add, read or replace configuration values; indices are zero-based. Out-of-range fields are clamped. Serialized as "Additional Root Bones". */
    AddAdditionalRootBone(value: KawaiiPhysicsRootBoneSetting): LuaMultiReturn<[undefined]>
    ClearAdditionalRootBones(): LuaMultiReturn<[undefined]>
    GetNumAdditionalRootBones(): number
    GetAdditionalRootBone(index: number): KawaiiPhysicsRootBoneSetting
    SetAdditionalRootBone(index: number, value: KawaiiPhysicsRootBoneSetting): boolean
    /** Add, read or replace configuration values; indices are zero-based. Out-of-range fields are clamped. Serialized as "Spherical Limits". */
    AddSphericalLimit(value: KawaiiPhysicsSphericalLimit): LuaMultiReturn<[undefined]>
    ClearSphericalLimits(): LuaMultiReturn<[undefined]>
    GetNumSphericalLimits(): number
    GetSphericalLimit(index: number): KawaiiPhysicsSphericalLimit
    SetSphericalLimit(index: number, value: KawaiiPhysicsSphericalLimit): boolean
    /** Add, read or replace configuration values; indices are zero-based. Out-of-range fields are clamped. Serialized as "Capsule Limits". */
    AddCapsuleLimit(value: KawaiiPhysicsCapsuleLimit): LuaMultiReturn<[undefined]>
    ClearCapsuleLimits(): LuaMultiReturn<[undefined]>
    GetNumCapsuleLimits(): number
    GetCapsuleLimit(index: number): KawaiiPhysicsCapsuleLimit
    SetCapsuleLimit(index: number, value: KawaiiPhysicsCapsuleLimit): boolean
    /** Add, read or replace configuration values; indices are zero-based. Out-of-range fields are clamped. Serialized as "Box Limits". */
    AddBoxLimit(value: KawaiiPhysicsBoxLimit): LuaMultiReturn<[undefined]>
    ClearBoxLimits(): LuaMultiReturn<[undefined]>
    GetNumBoxLimits(): number
    GetBoxLimit(index: number): KawaiiPhysicsBoxLimit
    SetBoxLimit(index: number, value: KawaiiPhysicsBoxLimit): boolean
    /** Add, read or replace configuration values; indices are zero-based. Out-of-range fields are clamped. Serialized as "Planar Limits". */
    AddPlanarLimit(value: KawaiiPhysicsPlanarLimit): LuaMultiReturn<[undefined]>
    ClearPlanarLimits(): LuaMultiReturn<[undefined]>
    GetNumPlanarLimits(): number
    GetPlanarLimit(index: number): KawaiiPhysicsPlanarLimit
    SetPlanarLimit(index: number, value: KawaiiPhysicsPlanarLimit): boolean
    /** Add, read or replace bone constraints; a change re-pairs them on the existing chain and keeps the swing. Serialized as "Bone Constraints". */
    AddBoneConstraint(value: KawaiiPhysicsModifyBoneConstraint): LuaMultiReturn<[undefined]>
    ClearBoneConstraints(): LuaMultiReturn<[undefined]>
    GetNumBoneConstraints(): number
    GetBoneConstraint(index: number): KawaiiPhysicsModifyBoneConstraint
    SetBoneConstraint(index: number, value: KawaiiPhysicsModifyBoneConstraint): boolean
    /** Add, read or replace sync bones; a change re-resolves targets and keeps the swing. Out-of-range fields are clamped. Serialized as "Sync Bones". */
    AddSyncBone(value: KawaiiPhysicsSyncBone): LuaMultiReturn<[undefined]>
    ClearSyncBones(): LuaMultiReturn<[undefined]>
    GetNumSyncBones(): number
    GetSyncBone(index: number): KawaiiPhysicsSyncBone
    SetSyncBone(index: number, value: KawaiiPhysicsSyncBone): boolean
    /** Set the multiplier curve sampled at normalized bone-chain length. Serialized as "Damping Curve Data". */
    SetDampingCurveData(value: FloatCurve): LuaMultiReturn<[undefined]>
    GetDampingCurveData(): FloatCurve
    /** Set the multiplier curve sampled at normalized bone-chain length. Serialized as "Stiffness Curve Data". */
    SetStiffnessCurveData(value: FloatCurve): LuaMultiReturn<[undefined]>
    GetStiffnessCurveData(): FloatCurve
    /** Set the multiplier curve sampled at normalized bone-chain length. Serialized as "World Damping Location Curve Data". */
    SetWorldDampingLocationCurveData(value: FloatCurve): LuaMultiReturn<[undefined]>
    GetWorldDampingLocationCurveData(): FloatCurve
    /** Set the multiplier curve sampled at normalized bone-chain length. Serialized as "World Damping Rotation Curve Data". */
    SetWorldDampingRotationCurveData(value: FloatCurve): LuaMultiReturn<[undefined]>
    GetWorldDampingRotationCurveData(): FloatCurve
    /** Set the multiplier curve sampled at normalized bone-chain length. Serialized as "Radius Curve Data". */
    SetRadiusCurveData(value: FloatCurve): LuaMultiReturn<[undefined]>
    GetRadiusCurveData(): FloatCurve
    /** Set the multiplier curve sampled at normalized bone-chain length. Serialized as "Limit Angle Curve Data". */
    SetLimitAngleCurveData(value: FloatCurve): LuaMultiReturn<[undefined]>
    GetLimitAngleCurveData(): FloatCurve
    /** Blend in local space; zero removes this component's contribution and freezes simulation. Serialized as "Alpha". */
    SetAlpha(alpha: number): LuaMultiReturn<[undefined]>
    GetAlpha(): number
    /** Reset at the next effective evaluation; requests survive invisibility and pause. */
    ResetDynamics(): LuaMultiReturn<[undefined]>
    /** Serialized as "Need Warm Up". */
    SetNeedWarmUp(value: boolean): LuaMultiReturn<[undefined]>
    GetNeedWarmUp(): boolean
    GetDiagnostic(): string
  }
  const KawaiiPhysics: {
    /** @luaParameterTypes Context */
    (context: Context): KawaiiPhysics
    (): KawaiiPhysics
    /**
     * @luaParameterTypes Context
     * @noSelf
     */
    'new'(context: Context): KawaiiPhysics
    /** @noSelf */
    'new'(): KawaiiPhysics
  }
}
