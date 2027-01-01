/** @noSelf */
declare module 'maker/internal' {
  type VoxelConstraintType = number
  const VOXEL_CONSTRAINT_HINGE: VoxelConstraintType
  const VOXEL_CONSTRAINT_FIXED: VoxelConstraintType
  const VOXEL_CONSTRAINT_SLIDER: VoxelConstraintType
  const VOXEL_CONSTRAINT_BALL: VoxelConstraintType
  interface VoxelConstraint extends Omit<
    Component,
    | 'constraintType'
    | 'otherVolume'
    | 'ownVolume'
    | 'position'
    | 'rotation'
    | 'otherPosition'
    | 'otherRotation'
    | 'worldPosition'
    | 'disableCollision'
    | 'maxFrictionForce'
    | 'maxFrictionTorque'
    | 'axisAngularDamping'
    | 'axisAngularDampingMaxTorque'
    | 'solverVelocitySteps'
    | 'solverPositionSteps'
    | 'angularLimitMin'
    | 'angularLimitMax'
    | 'linearLimitMin'
    | 'linearLimitMax'
    | 'linearSpring'
    | 'linearSpringRestPosition'
    | 'linearSpringStiffness'
    | 'linearSpringDamping'
    | 'built'
    | 'suspended'
    | 'reactionForce'
    | 'reactionTorque'
    | 'hingeAngle'
    | 'sliderPosition'
    | 'SetConstraintType'
    | 'GetConstraintType'
    | 'SetOtherVolume'
    | 'GetOwnVolume'
    | 'GetOtherVolume'
    | 'SetPosition'
    | 'GetPosition'
    | 'SetRotation'
    | 'GetRotation'
    | 'SetOtherPosition'
    | 'GetOtherPosition'
    | 'SetOtherRotation'
    | 'GetOtherRotation'
    | 'SetWorldPosition'
    | 'GetWorldPosition'
    | 'SetDisableCollision'
    | 'GetDisableCollision'
    | 'SetAngularMotorVelocity'
    | 'SetLinearMotorVelocity'
    | 'SetServo'
    | 'DisableMotor'
    | 'SetMaxFrictionForce'
    | 'GetMaxFrictionForce'
    | 'SetMaxFrictionTorque'
    | 'GetMaxFrictionTorque'
    | 'SetAngularLimits'
    | 'SetLinearLimits'
    | 'SetLinearSpring'
    | 'ClearLinearSpring'
    | 'HasLinearSpring'
    | 'GetLinearSpringRestPosition'
    | 'GetLinearSpringStiffness'
    | 'GetLinearSpringDamping'
    | 'SetAxisAngularDamping'
    | 'GetAxisAngularDamping'
    | 'GetAxisAngularDampingMaxTorque'
    | 'SetSolverVelocitySteps'
    | 'GetSolverVelocitySteps'
    | 'SetSolverPositionSteps'
    | 'GetSolverPositionSteps'
    | 'GetAngularLimitMin'
    | 'GetAngularLimitMax'
    | 'GetLinearLimitMin'
    | 'GetLinearLimitMax'
    | 'Rebuild'
    | 'IsBuilt'
    | 'IsSuspended'
    | 'GetHingeAngle'
    | 'GetSliderPosition'
    | 'GetReactionForce'
    | 'GetReactionTorque'
  > {
    constraintType: VoxelConstraintType
    otherVolume: VoxelVolume
    ownVolume: VoxelVolume
    position: Vector3
    rotation: Quaternion
    otherPosition: Vector3
    otherRotation: Quaternion
    worldPosition: Vector3
    disableCollision: boolean
    maxFrictionForce: number
    maxFrictionTorque: number
    axisAngularDamping: number
    axisAngularDampingMaxTorque: number
    solverVelocitySteps: number
    solverPositionSteps: number
    angularLimitMin: number
    angularLimitMax: number
    linearLimitMin: number
    linearLimitMax: number
    linearSpring: boolean
    linearSpringRestPosition: number
    linearSpringStiffness: number
    linearSpringDamping: number
    built: boolean
    suspended: boolean
    reactionForce: Vector3
    reactionTorque: Vector3
    hingeAngle: number
    sliderPosition: number
    SetConstraintType(type: VoxelConstraintType): LuaMultiReturn<[undefined]>
    GetConstraintType(): VoxelConstraintType
    SetOtherVolume(volume: VoxelVolume): LuaMultiReturn<[undefined]>
    GetOwnVolume(): VoxelVolume
    GetOtherVolume(): VoxelVolume
    SetPosition(position: Vector3): LuaMultiReturn<[undefined]>
    GetPosition(): Vector3
    SetRotation(rotation: Quaternion): LuaMultiReturn<[undefined]>
    GetRotation(): Quaternion
    SetOtherPosition(position: Vector3): LuaMultiReturn<[undefined]>
    GetOtherPosition(): Vector3
    SetOtherRotation(rotation: Quaternion): LuaMultiReturn<[undefined]>
    GetOtherRotation(): Quaternion
    SetWorldPosition(position: Vector3): LuaMultiReturn<[undefined]>
    GetWorldPosition(): Vector3
    SetDisableCollision(disable: boolean): LuaMultiReturn<[undefined]>
    GetDisableCollision(): boolean
    SetAngularMotorVelocity(
      targetDegreesPerSecond: number,
      maxTorque: number,
    ): LuaMultiReturn<[undefined]>
    SetLinearMotorVelocity(
      targetMetersPerSecond: number,
      maxForce: number,
    ): LuaMultiReturn<[undefined]>
    SetServo(
      targetAngleDegrees: number,
      maxTorque: number,
      maxSpeedDegreesPerSecond: number,
    ): LuaMultiReturn<[undefined]>
    DisableMotor(): LuaMultiReturn<[undefined]>
    SetMaxFrictionForce(force: number): LuaMultiReturn<[undefined]>
    GetMaxFrictionForce(): number
    SetMaxFrictionTorque(torque: number): LuaMultiReturn<[undefined]>
    GetMaxFrictionTorque(): number
    SetAngularLimits(minimumDegrees: number, maximumDegrees: number): LuaMultiReturn<[undefined]>
    SetLinearLimits(minimumMeters: number, maximumMeters: number): LuaMultiReturn<[undefined]>
    SetLinearSpring(
      restPositionMeters: number,
      stiffnessNewtonsPerMeter: number,
      dampingNewtonSecondsPerMeter: number,
    ): LuaMultiReturn<[undefined]>
    ClearLinearSpring(): LuaMultiReturn<[undefined]>
    HasLinearSpring(): boolean
    GetLinearSpringRestPosition(): number
    GetLinearSpringStiffness(): number
    GetLinearSpringDamping(): number
    SetAxisAngularDamping(damping: number, maxTorque?: number): LuaMultiReturn<[undefined]>
    GetAxisAngularDamping(): number
    GetAxisAngularDampingMaxTorque(): number
    SetSolverVelocitySteps(steps: number): LuaMultiReturn<[undefined]>
    GetSolverVelocitySteps(): number
    SetSolverPositionSteps(steps: number): LuaMultiReturn<[undefined]>
    GetSolverPositionSteps(): number
    GetAngularLimitMin(): number
    GetAngularLimitMax(): number
    GetLinearLimitMin(): number
    GetLinearLimitMax(): number
    Rebuild(): boolean
    IsBuilt(): boolean
    IsSuspended(): boolean
    GetHingeAngle(): number
    GetSliderPosition(): number
    GetReactionForce(): Vector3
    GetReactionTorque(): Vector3
  }
  const VoxelConstraint: {}
}
