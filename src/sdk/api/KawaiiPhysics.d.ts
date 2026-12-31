/** @noSelf */
declare module 'maker/internal' {
  type KawaiiPhysicsBoneForwardAxis = number
  const KAWAII_PHYSICS_BONE_FORWARD_X_POSITIVE: KawaiiPhysicsBoneForwardAxis
  const KAWAII_PHYSICS_BONE_FORWARD_X_NEGATIVE: KawaiiPhysicsBoneForwardAxis
  const KAWAII_PHYSICS_BONE_FORWARD_Y_POSITIVE: KawaiiPhysicsBoneForwardAxis
  const KAWAII_PHYSICS_BONE_FORWARD_Y_NEGATIVE: KawaiiPhysicsBoneForwardAxis
  const KAWAII_PHYSICS_BONE_FORWARD_Z_POSITIVE: KawaiiPhysicsBoneForwardAxis
  const KAWAII_PHYSICS_BONE_FORWARD_Z_NEGATIVE: KawaiiPhysicsBoneForwardAxis
  type KawaiiPhysicsPlanarConstraint = number
  const KAWAII_PHYSICS_PLANAR_CONSTRAINT_NONE: KawaiiPhysicsPlanarConstraint
  const KAWAII_PHYSICS_PLANAR_CONSTRAINT_X: KawaiiPhysicsPlanarConstraint
  const KAWAII_PHYSICS_PLANAR_CONSTRAINT_Y: KawaiiPhysicsPlanarConstraint
  const KAWAII_PHYSICS_PLANAR_CONSTRAINT_Z: KawaiiPhysicsPlanarConstraint
  type KawaiiPhysicsSphericalLimitType = number
  const KAWAII_PHYSICS_SPHERICAL_LIMIT_OUTER: KawaiiPhysicsSphericalLimitType
  const KAWAII_PHYSICS_SPHERICAL_LIMIT_INNER: KawaiiPhysicsSphericalLimitType
  type KawaiiPhysicsSimulationSpace = number
  const KAWAII_PHYSICS_SIMULATION_COMPONENT_SPACE: KawaiiPhysicsSimulationSpace
  const KAWAII_PHYSICS_SIMULATION_WORLD_SPACE: KawaiiPhysicsSimulationSpace
  const KAWAII_PHYSICS_SIMULATION_BASE_BONE_SPACE: KawaiiPhysicsSimulationSpace
  type KawaiiPhysicsXPBDComplianceType = number
  const KAWAII_PHYSICS_XPBD_COMPLIANCE_CONCRETE: KawaiiPhysicsXPBDComplianceType
  const KAWAII_PHYSICS_XPBD_COMPLIANCE_WOOD: KawaiiPhysicsXPBDComplianceType
  const KAWAII_PHYSICS_XPBD_COMPLIANCE_LEATHER: KawaiiPhysicsXPBDComplianceType
  const KAWAII_PHYSICS_XPBD_COMPLIANCE_TENDON: KawaiiPhysicsXPBDComplianceType
  const KAWAII_PHYSICS_XPBD_COMPLIANCE_RUBBER: KawaiiPhysicsXPBDComplianceType
  const KAWAII_PHYSICS_XPBD_COMPLIANCE_MUSCLE: KawaiiPhysicsXPBDComplianceType
  const KAWAII_PHYSICS_XPBD_COMPLIANCE_FAT: KawaiiPhysicsXPBDComplianceType
  type KawaiiPhysicsSyncBoneDirection = number
  const KAWAII_PHYSICS_SYNC_BONE_DIRECTION_BOTH: KawaiiPhysicsSyncBoneDirection
  const KAWAII_PHYSICS_SYNC_BONE_DIRECTION_POSITIVE: KawaiiPhysicsSyncBoneDirection
  const KAWAII_PHYSICS_SYNC_BONE_DIRECTION_NEGATIVE: KawaiiPhysicsSyncBoneDirection
  const KAWAII_PHYSICS_SYNC_BONE_DIRECTION_NONE: KawaiiPhysicsSyncBoneDirection
  interface KawaiiPhysicsSettings {
    damping: number
    stiffness: number
    worldDampingLocation: number
    worldDampingRotation: number
    radius: number
    limitAngle: number
  }
  const KawaiiPhysicsSettings: {
    (): KawaiiPhysicsSettings
    /** @noSelf */
    'new'(): KawaiiPhysicsSettings
  }
  interface KawaiiPhysicsRootBoneSetting {
    rootBone: string
    overrideExcludeBones: ReadonlyArray<string>
    useOverrideExcludeBones: boolean
  }
  const KawaiiPhysicsRootBoneSetting: {
    (): KawaiiPhysicsRootBoneSetting
    /** @noSelf */
    'new'(): KawaiiPhysicsRootBoneSetting
  }
  interface KawaiiPhysicsCollisionLimitBase {
    drivingBone: string
    offsetLocation: Vector3
    offsetRotation: Quaternion
  }
  const KawaiiPhysicsCollisionLimitBase: {}
  interface KawaiiPhysicsSphericalLimit extends Omit<
    KawaiiPhysicsCollisionLimitBase,
    'radius' | 'limitType'
  > {
    radius: number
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
    radius: number
    length: number
  }
  const KawaiiPhysicsCapsuleLimit: {
    (): KawaiiPhysicsCapsuleLimit
    /** @noSelf */
    'new'(): KawaiiPhysicsCapsuleLimit
  }
  interface KawaiiPhysicsBoxLimit extends Omit<KawaiiPhysicsCollisionLimitBase, 'extent'> {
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
    bone1: string
    bone2: string
    overrideCompliance: boolean
    complianceType: KawaiiPhysicsXPBDComplianceType
    excludeFromSubdivision: boolean
  }
  const KawaiiPhysicsModifyBoneConstraint: {
    (): KawaiiPhysicsModifyBoneConstraint
    /** @noSelf */
    'new'(): KawaiiPhysicsModifyBoneConstraint
  }
  interface KawaiiPhysicsSyncTargetRoot {
    bone: string
    includeChildBones: boolean
    scaleCurveByBoneLengthRate: FloatCurve
  }
  const KawaiiPhysicsSyncTargetRoot: {
    (): KawaiiPhysicsSyncTargetRoot
    /** @noSelf */
    'new'(): KawaiiPhysicsSyncTargetRoot
  }
  interface KawaiiPhysicsSyncBone {
    bone: string
    globalScale: Vector3
    scaleCurveByDeltaDistance: FloatCurve
    applyDirectionX: KawaiiPhysicsSyncBoneDirection
    applyDirectionY: KawaiiPhysicsSyncBoneDirection
    applyDirectionZ: KawaiiPhysicsSyncBoneDirection
    enableDistanceAttenuation: boolean
    attenuationInnerRadius: number
    attenuationOuterRadius: number
    maxAttenuationRate: number
    AddTargetRoot(value: KawaiiPhysicsSyncTargetRoot): undefined
    ClearTargetRoots(): undefined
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
    SetRootBoneName(value: string): undefined
    GetRootBoneName(): string
    SetExcludeBoneNames(value: ReadonlyArray<string>): undefined
    GetExcludeBoneNames(): ReadonlyArray<string>
    SetDummyBoneLength(value: number): undefined
    GetDummyBoneLength(): number
    SetBoneSubdivisionCount(value: number): undefined
    GetBoneSubdivisionCount(): number
    SetBoneSubdivisionCollisionOnly(value: boolean): undefined
    GetBoneSubdivisionCollisionOnly(): boolean
    SetBoneSubdivisionDensifyByRadius(value: boolean): undefined
    GetBoneSubdivisionDensifyByRadius(): boolean
    SetBoneConstraintSubdivisionCount(value: number): undefined
    GetBoneConstraintSubdivisionCount(): number
    SetBoneConstraintSubdivisionFeedbackScale(value: number): undefined
    GetBoneConstraintSubdivisionFeedbackScale(): number
    SetBoneConstraintGlobalComplianceType(value: KawaiiPhysicsXPBDComplianceType): undefined
    GetBoneConstraintGlobalComplianceType(): KawaiiPhysicsXPBDComplianceType
    SetBoneConstraintIterationCountBeforeCollision(value: number): undefined
    GetBoneConstraintIterationCountBeforeCollision(): number
    SetBoneConstraintIterationCountAfterCollision(value: number): undefined
    GetBoneConstraintIterationCountAfterCollision(): number
    SetAutoAddChildDummyBoneConstraint(value: boolean): undefined
    GetAutoAddChildDummyBoneConstraint(): boolean
    SetSimpleExternalForce(value: Vector3): undefined
    GetSimpleExternalForce(): Vector3
    SetUseWorldSpaceSimpleExternalForce(value: boolean): undefined
    GetUseWorldSpaceSimpleExternalForce(): boolean
    SetPhysicsSettings(value: KawaiiPhysicsSettings): undefined
    GetPhysicsSettings(): KawaiiPhysicsSettings
    SetGravity(value: Vector3): undefined
    GetGravity(): Vector3
    SetTeleportDistanceThreshold(value: number): undefined
    GetTeleportDistanceThreshold(): number
    SetTeleportRotationThreshold(value: number): undefined
    GetTeleportRotationThreshold(): number
    SetBoneForwardAxis(value: KawaiiPhysicsBoneForwardAxis): undefined
    GetBoneForwardAxis(): KawaiiPhysicsBoneForwardAxis
    SetTargetFramerate(value: number): undefined
    GetTargetFramerate(): number
    SetPlanarConstraint(value: KawaiiPhysicsPlanarConstraint): undefined
    GetPlanarConstraint(): KawaiiPhysicsPlanarConstraint
    SetSkelCompMoveScale(value: Vector3): undefined
    GetSkelCompMoveScale(): Vector3
    SetWarmUpFrames(value: number): undefined
    GetWarmUpFrames(): number
    SetUseWarmUpWhenResetDynamics(value: boolean): undefined
    GetUseWarmUpWhenResetDynamics(): boolean
    SetUseWorldSpaceGravity(value: boolean): undefined
    GetUseWorldSpaceGravity(): boolean
    SetUseFixedSubstepping(value: boolean): undefined
    GetUseFixedSubstepping(): boolean
    SetMaxSubsteps(value: number): undefined
    GetMaxSubsteps(): number
    SetSimulationSpace(value: KawaiiPhysicsSimulationSpace): undefined
    GetSimulationSpace(): KawaiiPhysicsSimulationSpace
    SetSimulationBaseBoneName(value: string): undefined
    GetSimulationBaseBoneName(): string
    AddAdditionalRootBone(value: KawaiiPhysicsRootBoneSetting): undefined
    ClearAdditionalRootBones(): undefined
    GetNumAdditionalRootBones(): number
    GetAdditionalRootBone(index: number): KawaiiPhysicsRootBoneSetting
    SetAdditionalRootBone(index: number, value: KawaiiPhysicsRootBoneSetting): boolean
    AddSphericalLimit(value: KawaiiPhysicsSphericalLimit): undefined
    ClearSphericalLimits(): undefined
    GetNumSphericalLimits(): number
    GetSphericalLimit(index: number): KawaiiPhysicsSphericalLimit
    SetSphericalLimit(index: number, value: KawaiiPhysicsSphericalLimit): boolean
    AddCapsuleLimit(value: KawaiiPhysicsCapsuleLimit): undefined
    ClearCapsuleLimits(): undefined
    GetNumCapsuleLimits(): number
    GetCapsuleLimit(index: number): KawaiiPhysicsCapsuleLimit
    SetCapsuleLimit(index: number, value: KawaiiPhysicsCapsuleLimit): boolean
    AddBoxLimit(value: KawaiiPhysicsBoxLimit): undefined
    ClearBoxLimits(): undefined
    GetNumBoxLimits(): number
    GetBoxLimit(index: number): KawaiiPhysicsBoxLimit
    SetBoxLimit(index: number, value: KawaiiPhysicsBoxLimit): boolean
    AddPlanarLimit(value: KawaiiPhysicsPlanarLimit): undefined
    ClearPlanarLimits(): undefined
    GetNumPlanarLimits(): number
    GetPlanarLimit(index: number): KawaiiPhysicsPlanarLimit
    SetPlanarLimit(index: number, value: KawaiiPhysicsPlanarLimit): boolean
    AddBoneConstraint(value: KawaiiPhysicsModifyBoneConstraint): undefined
    ClearBoneConstraints(): undefined
    GetNumBoneConstraints(): number
    GetBoneConstraint(index: number): KawaiiPhysicsModifyBoneConstraint
    SetBoneConstraint(index: number, value: KawaiiPhysicsModifyBoneConstraint): boolean
    AddSyncBone(value: KawaiiPhysicsSyncBone): undefined
    ClearSyncBones(): undefined
    GetNumSyncBones(): number
    GetSyncBone(index: number): KawaiiPhysicsSyncBone
    SetSyncBone(index: number, value: KawaiiPhysicsSyncBone): boolean
    SetDampingCurveData(value: FloatCurve): undefined
    GetDampingCurveData(): FloatCurve
    SetStiffnessCurveData(value: FloatCurve): undefined
    GetStiffnessCurveData(): FloatCurve
    SetWorldDampingLocationCurveData(value: FloatCurve): undefined
    GetWorldDampingLocationCurveData(): FloatCurve
    SetWorldDampingRotationCurveData(value: FloatCurve): undefined
    GetWorldDampingRotationCurveData(): FloatCurve
    SetRadiusCurveData(value: FloatCurve): undefined
    GetRadiusCurveData(): FloatCurve
    SetLimitAngleCurveData(value: FloatCurve): undefined
    GetLimitAngleCurveData(): FloatCurve
    SetAlpha(alpha: number): undefined
    GetAlpha(): number
    ResetDynamics(): undefined
    SetNeedWarmUp(value: boolean): undefined
    GetNeedWarmUp(): boolean
    GetDiagnostic(): string
  }
  const KawaiiPhysics: {
    (context: Context): KawaiiPhysics
    (): KawaiiPhysics
    /** @noSelf */
    'new'(context: Context): KawaiiPhysics
    /** @noSelf */
    'new'(context: Context): KawaiiPhysics
    /** @noSelf */
    'new'(): KawaiiPhysics
  }
}
