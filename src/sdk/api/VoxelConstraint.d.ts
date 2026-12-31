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
    SetConstraintType(type: VoxelConstraintType): undefined
    GetConstraintType(): VoxelConstraintType
    SetOtherVolume(volume: VoxelVolume): undefined
    GetOwnVolume(): VoxelVolume
    GetOtherVolume(): VoxelVolume
    SetPosition(position: Vector3): undefined
    GetPosition(): Vector3
    SetRotation(rotation: Quaternion): undefined
    GetRotation(): Quaternion
    SetOtherPosition(position: Vector3): undefined
    GetOtherPosition(): Vector3
    SetOtherRotation(rotation: Quaternion): undefined
    GetOtherRotation(): Quaternion
    SetWorldPosition(position: Vector3): undefined
    GetWorldPosition(): Vector3
    SetDisableCollision(disable: boolean): undefined
    GetDisableCollision(): boolean
    SetAngularMotorVelocity(targetDegreesPerSecond: number, maxTorque: number): undefined
    SetLinearMotorVelocity(targetMetersPerSecond: number, maxForce: number): undefined
    SetServo(
      targetAngleDegrees: number,
      maxTorque: number,
      maxSpeedDegreesPerSecond: number,
    ): undefined
    DisableMotor(): undefined
    SetMaxFrictionForce(force: number): undefined
    GetMaxFrictionForce(): number
    SetMaxFrictionTorque(torque: number): undefined
    GetMaxFrictionTorque(): number
    SetAngularLimits(minimumDegrees: number, maximumDegrees: number): undefined
    SetLinearLimits(minimumMeters: number, maximumMeters: number): undefined
    SetLinearSpring(
      restPositionMeters: number,
      stiffnessNewtonsPerMeter: number,
      dampingNewtonSecondsPerMeter: number,
    ): undefined
    ClearLinearSpring(): undefined
    HasLinearSpring(): boolean
    GetLinearSpringRestPosition(): number
    GetLinearSpringStiffness(): number
    GetLinearSpringDamping(): number
    SetAxisAngularDamping(damping: number, maxTorque?: number): undefined
    GetAxisAngularDamping(): number
    GetAxisAngularDampingMaxTorque(): number
    SetSolverVelocitySteps(steps: number): undefined
    GetSolverVelocitySteps(): number
    SetSolverPositionSteps(steps: number): undefined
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
