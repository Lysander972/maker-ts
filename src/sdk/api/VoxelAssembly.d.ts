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
    AddVolume(volume: VoxelVolume): boolean
    RemoveVolume(volume: VoxelVolume, newRoot?: VoxelVolume): boolean
    ContainsVolume(volume: VoxelVolume): boolean
    GetVolumeCount(): number
    GetVolume(index: number): VoxelVolume
    SetRootVolume(volume: VoxelVolume): undefined
    GetRootVolume(): VoxelVolume
    Dissolve(): undefined
    ApplyForce(force: Vector3): undefined
    ApplyForce(force: Vector3, worldPosition: Vector3): undefined
    ApplyImpulse(impulse: Vector3): undefined
    ApplyImpulse(impulse: Vector3, worldPosition: Vector3): undefined
    ApplyTorque(torque: Vector3): undefined
    ApplyTorqueImpulse(impulse: Vector3): undefined
    ResetForces(): undefined
    GetVelocityAtPoint(worldPosition: Vector3): Vector3
    GetMass(): number
    GetLinearVelocity(): Vector3
    SetLinearVelocity(velocity: Vector3): undefined
    GetAngularVelocity(): Vector3
    SetAngularVelocity(velocity: Vector3): undefined
    SetLinearDamping(damping: number): undefined
    GetLinearDamping(): number
    SetAngularDamping(damping: number): undefined
    GetAngularDamping(): number
    SetGravityFactor(factor: number): undefined
    GetGravityFactor(): number
    SetUseGravity(enable: boolean): undefined
    GetUseGravity(): boolean
    SetCcdEnabled(enable: boolean): undefined
    IsCcdEnabled(): boolean
    Activate(): undefined
    IsActive(): boolean
    SetMemberBreakThreshold(volume: VoxelVolume, breakForce: number, breakTorque: number): undefined
    ClearMemberBreakThreshold(volume: VoxelVolume): undefined
    IsMemberBreakable(volume: VoxelVolume): boolean
    GetMemberStress(volume: VoxelVolume): VoxelMemberStress
  }
  const VoxelAssembly: {}
}
