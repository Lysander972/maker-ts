/** @noSelf */
declare module 'maker/internal' {
  interface VoxelMemberStress {
    force: Vector3
    torque: Vector3
    forceFactor: number
    torqueFactor: number
    breakFactor: number
  }
  const VoxelMemberStress: {
    (): VoxelMemberStress
    /** @noSelf */
    'new'(): VoxelMemberStress
  }
  interface VoxelAssembly extends Omit<
    Component,
    | 'volumeCount'
    | 'mass'
    | 'rootVolume'
    | 'linearVelocity'
    | 'angularVelocity'
    | 'linearDamping'
    | 'angularDamping'
    | 'gravityFactor'
    | 'useGravity'
    | 'ccdEnabled'
    | 'AddVolume'
    | 'RemoveVolume'
    | 'ContainsVolume'
    | 'GetVolumeCount'
    | 'GetVolume'
    | 'SetRootVolume'
    | 'GetRootVolume'
    | 'Dissolve'
    | 'ApplyForce'
    | 'ApplyForce'
    | 'ApplyImpulse'
    | 'ApplyImpulse'
    | 'ApplyTorque'
    | 'ApplyTorqueImpulse'
    | 'ResetForces'
    | 'GetVelocityAtPoint'
    | 'GetMass'
    | 'GetLinearVelocity'
    | 'SetLinearVelocity'
    | 'GetAngularVelocity'
    | 'SetAngularVelocity'
    | 'SetLinearDamping'
    | 'GetLinearDamping'
    | 'SetAngularDamping'
    | 'GetAngularDamping'
    | 'SetGravityFactor'
    | 'GetGravityFactor'
    | 'SetUseGravity'
    | 'GetUseGravity'
    | 'SetCcdEnabled'
    | 'IsCcdEnabled'
    | 'Activate'
    | 'IsActive'
    | 'SetMemberBreakThreshold'
    | 'ClearMemberBreakThreshold'
    | 'IsMemberBreakable'
    | 'GetMemberStress'
  > {
    volumeCount: number
    mass: number
    rootVolume: VoxelVolume
    linearVelocity: Vector3
    angularVelocity: Vector3
    linearDamping: number
    angularDamping: number
    gravityFactor: number
    useGravity: boolean
    ccdEnabled: boolean
    /**
     * Add a finalized standalone dynamic volume. Repeated additions share one
     * compound rebuild at the next physics safe point.
     */
    AddVolume(volume: VoxelVolume): boolean
    /**
     * Detach a member as a standalone body. newRoot is required only when the caller wants to
     * override deterministic root selection after removing the current root.
     */
    RemoveVolume(volume: VoxelVolume, newRoot?: VoxelVolume): boolean
    /** Return true if the volume belongs to this assembly. */
    ContainsVolume(volume: VoxelVolume): boolean
    /** Return volume count. */
    GetVolumeCount(): number
    /** Return volume. */
    GetVolume(index: number): VoxelVolume
    /** Select the member Node that defines the stable gameplay transform of the assembly. */
    SetRootVolume(volume: VoxelVolume): LuaMultiReturn<[undefined]>
    /** Return root volume. */
    GetRootVolume(): VoxelVolume
    /** Replace the shared body with one standalone dynamic body per member. */
    Dissolve(): LuaMultiReturn<[undefined]>
    /** Rigid-body façade. All values are world-space and operate on the shared body. */
    ApplyForce(force: Vector3): LuaMultiReturn<[undefined]>
    /** Apply force in newtons at the specified world-space position. */
    ApplyForce(force: Vector3, worldPosition: Vector3): LuaMultiReturn<[undefined]>
    /** Apply impulse in newton-seconds. */
    ApplyImpulse(impulse: Vector3): LuaMultiReturn<[undefined]>
    /** Apply impulse in newton-seconds. */
    ApplyImpulse(impulse: Vector3, worldPosition: Vector3): LuaMultiReturn<[undefined]>
    /** Apply torque in newton-metres. */
    ApplyTorque(torque: Vector3): LuaMultiReturn<[undefined]>
    /** Apply angular impulse in newton-metre-seconds. */
    ApplyTorqueImpulse(impulse: Vector3): LuaMultiReturn<[undefined]>
    /** Clear accumulated force and torque without clearing velocity. */
    ResetForces(): LuaMultiReturn<[undefined]>
    /** Return world-space velocity at the specified world-space point. */
    GetVelocityAtPoint(worldPosition: Vector3): Vector3
    /** Density-derived mass summed over all current members. There is intentionally no SetMass. */
    GetMass(): number
    /** Return linear velocity in world space, in metres per second. */
    GetLinearVelocity(): Vector3
    /** Set linear velocity in world space, in metres per second. */
    SetLinearVelocity(velocity: Vector3): LuaMultiReturn<[undefined]>
    /** Return angular velocity in world space, in radians per second. */
    GetAngularVelocity(): Vector3
    /** Set angular velocity in world space, in radians per second. */
    SetAngularVelocity(velocity: Vector3): LuaMultiReturn<[undefined]>
    /** Set linear damping. */
    SetLinearDamping(damping: number): LuaMultiReturn<[undefined]>
    /** Return linear damping. */
    GetLinearDamping(): number
    /** Set angular damping. */
    SetAngularDamping(damping: number): LuaMultiReturn<[undefined]>
    /** Return angular damping. */
    GetAngularDamping(): number
    /** Set gravity factor. */
    SetGravityFactor(factor: number): LuaMultiReturn<[undefined]>
    /** Return gravity factor. */
    GetGravityFactor(): number
    /** Set use gravity. */
    SetUseGravity(enable: boolean): LuaMultiReturn<[undefined]>
    /** Return true if gravity affects the shared body. */
    GetUseGravity(): boolean
    /** Set ccd enabled. */
    SetCcdEnabled(enable: boolean): LuaMultiReturn<[undefined]>
    /** Return true if continuous collision detection is enabled. */
    IsCcdEnabled(): boolean
    /** Wake the solver body. */
    Activate(): LuaMultiReturn<[undefined]>
    /** Return whether the assembly's shared rigid body is active (not sleeping). */
    IsActive(): boolean
    /**
     * Configure the intact reaction force and torque thresholds used by automatic member detachment.
     * Remaining voxel occupancy weakens these thresholds after damage. A positive finite
     * threshold enables that channel; non-positive values disable it.
     */
    SetMemberBreakThreshold(
      volume: VoxelVolume,
      breakForce: number,
      breakTorque: number,
    ): LuaMultiReturn<[undefined]>
    /** Make both break channels infinitely strong again. */
    ClearMemberBreakThreshold(volume: VoxelVolume): LuaMultiReturn<[undefined]>
    /** Whether at least one finite positive force or torque threshold is configured. */
    IsMemberBreakable(volume: VoxelVolume): boolean
    /** Return the latest post-step reaction estimate and normalized break factor. */
    GetMemberStress(volume: VoxelVolume): VoxelMemberStress
  }
  const VoxelAssembly: {}
}
