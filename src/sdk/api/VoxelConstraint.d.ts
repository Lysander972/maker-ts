/** @noSelf */
declare module 'maker/internal' {
  /** VoxelConstraintType enum values */
  type VoxelConstraintType = number
  /** One rotational degree of freedom around the local constraint axis. */
  const VOXEL_CONSTRAINT_HINGE: VoxelConstraintType
  /** Lock all relative translation and rotation. */
  const VOXEL_CONSTRAINT_FIXED: VoxelConstraintType
  /** One translational degree of freedom along the local constraint axis. */
  const VOXEL_CONSTRAINT_SLIDER: VoxelConstraintType
  /** Three-degree-of-freedom point joint for hitches and shackles. */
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
    /** Set constraint type. */
    SetConstraintType(type: VoxelConstraintType): LuaMultiReturn<[undefined]>
    /** Return constraint type. */
    GetConstraintType(): VoxelConstraintType
    /**
     * Set endpoint B. Endpoint A is the VoxelVolume on this component's Node. Endpoint B is
     * kept by Node ID, and a Node that leaves the scene gets a new ID when it is put back, so
     * call this again after endpoint B's Node returns. Endpoint A returning needs nothing: the
     * joint is rebuilt with it.
     */
    SetOtherVolume(volume: VoxelVolume): LuaMultiReturn<[undefined]>
    /** Return own volume. */
    GetOwnVolume(): VoxelVolume
    /** Return other volume. */
    GetOtherVolume(): VoxelVolume
    /** Endpoint A frame in volume-local space. Hinge uses local Z; slider uses local X as its axis. */
    SetPosition(position: Vector3): LuaMultiReturn<[undefined]>
    /** Return the constraint anchor in the owning volume's local space. */
    GetPosition(): Vector3
    /** Set rotation. */
    SetRotation(rotation: Quaternion): LuaMultiReturn<[undefined]>
    /** Return the constraint frame rotation in the owning volume's local space. */
    GetRotation(): Quaternion
    /** Endpoint B frame in the other volume's local space. */
    SetOtherPosition(position: Vector3): LuaMultiReturn<[undefined]>
    /** Return the constraint anchor in the other volume's local space. */
    GetOtherPosition(): Vector3
    /** Set other rotation. */
    SetOtherRotation(rotation: Quaternion): LuaMultiReturn<[undefined]>
    /** Return the constraint frame rotation in the other volume's local space. */
    GetOtherRotation(): Quaternion
    /** Move both local frame origins to the same world-space point without changing their axes. */
    SetWorldPosition(position: Vector3): LuaMultiReturn<[undefined]>
    /** Return the constraint anchor in world space. */
    GetWorldPosition(): Vector3
    /** Disable contacts between the two endpoint members while this constraint exists. */
    SetDisableCollision(disable: boolean): LuaMultiReturn<[undefined]>
    /** Return true if contacts between the endpoint volumes are disabled. */
    GetDisableCollision(): boolean
    /** Drive a hinge at degrees per second. maxTorque <= 0 disables the motor. */
    SetAngularMotorVelocity(
      targetDegreesPerSecond: number,
      maxTorque: number,
    ): LuaMultiReturn<[undefined]>
    /** Drive a slider at metres per second. maxForce <= 0 disables the motor. */
    SetLinearMotorVelocity(
      targetMetersPerSecond: number,
      maxForce: number,
    ): LuaMultiReturn<[undefined]>
    /**
     * Drive a hinge toward a periodic angle in degrees, normalized before applying limits.
     * maxTorque <= 0 disables the servo; maxSpeedDegreesPerSecond <= 0 removes the explicit speed limit.
     */
    SetServo(
      targetAngleDegrees: number,
      maxTorque: number,
      maxSpeedDegreesPerSecond: number,
    ): LuaMultiReturn<[undefined]>
    /** Disable the explicit motor. An enabled slider spring remains active. */
    DisableMotor(): LuaMultiReturn<[undefined]>
    /** Set max friction force. */
    SetMaxFrictionForce(force: number): LuaMultiReturn<[undefined]>
    /** Return max friction force. */
    GetMaxFrictionForce(): number
    /** Set max friction torque. */
    SetMaxFrictionTorque(torque: number): LuaMultiReturn<[undefined]>
    /** Return max friction torque. */
    GetMaxFrictionTorque(): number
    /** Set hinge stops in degrees. minimum >= maximum removes the limits. */
    SetAngularLimits(minimumDegrees: number, maximumDegrees: number): LuaMultiReturn<[undefined]>
    /** Set slider stops in metres. minimum >= maximum removes the limits. */
    SetLinearLimits(minimumMeters: number, maximumMeters: number): LuaMultiReturn<[undefined]>
    /** Configure a slider spring in physical units. This setting is retained but inactive for non-slider constraints. */
    SetLinearSpring(
      restPositionMeters: number,
      stiffnessNewtonsPerMeter: number,
      dampingNewtonSecondsPerMeter: number,
    ): LuaMultiReturn<[undefined]>
    /** Disable the slider spring without changing the authored spring values. */
    ClearLinearSpring(): LuaMultiReturn<[undefined]>
    /** Return true if the slider spring is enabled. */
    HasLinearSpring(): boolean
    /** Return the slider spring rest position in metres. */
    GetLinearSpringRestPosition(): number
    /** Return the slider spring stiffness in newtons per metre. */
    GetLinearSpringStiffness(): number
    /** Return the slider spring damping in newton-seconds per metre. */
    GetLinearSpringDamping(): number
    /** Apply damping around the constraint axis without damping the other angular axes. */
    SetAxisAngularDamping(damping: number, maxTorque?: number): LuaMultiReturn<[undefined]>
    /** Return axis angular damping. */
    GetAxisAngularDamping(): number
    /** Return axis angular damping max torque. */
    GetAxisAngularDampingMaxTorque(): number
    /**
     * Override solver velocity steps for this constraint's physics island. Values are clamped to 0..255;
     * zero uses the world default.
     */
    SetSolverVelocitySteps(steps: number): LuaMultiReturn<[undefined]>
    /** Return the solver velocity-step override. Zero uses the world default. */
    GetSolverVelocitySteps(): number
    /**
     * Override solver position steps for this constraint's physics island. Values are clamped to 0..255;
     * zero uses the world default.
     */
    SetSolverPositionSteps(steps: number): LuaMultiReturn<[undefined]>
    /** Return the solver position-step override. Zero uses the world default. */
    GetSolverPositionSteps(): number
    /** Return angular limit min. */
    GetAngularLimitMin(): number
    /** Return angular limit max. */
    GetAngularLimitMax(): number
    /** Return linear limit min. */
    GetLinearLimitMin(): number
    /** Return linear limit max. */
    GetLinearLimitMax(): number
    /**
     * (Re)create the solver joint from current settings. Returns false when either volume
     * has no body yet — ApplyAttributes then queues a retry on the world.
     */
    Rebuild(): boolean
    /** Return true if the runtime constraint has been created. */
    IsBuilt(): boolean
    /**
     * True while both endpoints resolve to the same assembly body. The persisted
     * settings are kept and rebuilt automatically after either endpoint detaches.
     */
    IsSuspended(): boolean
    /** Live joint state for gameplay (arm angle readouts). */
    GetHingeAngle(): number
    /** Return slider position. */
    GetSliderPosition(): number
    /**
     * Return the average world-space force applied to endpoint A during the last solver step, in newtons.
     * Return zero when the runtime constraint was not active in that step.
     */
    GetReactionForce(): Vector3
    /**
     * Return the average pure world-space torque applied to endpoint A during the last solver step, in newton-metres.
     * The value excludes torque induced by the constraint force's offset from the body centre of mass.
     */
    GetReactionTorque(): Vector3
  }
  const VoxelConstraint: {}
}
