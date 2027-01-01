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
    SetRootVolume(volume: VoxelVolume): LuaMultiReturn<[undefined]>
    GetRootVolume(): VoxelVolume
    Dissolve(): LuaMultiReturn<[undefined]>
    ApplyForce(force: Vector3): LuaMultiReturn<[undefined]>
    ApplyForce(force: Vector3, worldPosition: Vector3): LuaMultiReturn<[undefined]>
    ApplyImpulse(impulse: Vector3): LuaMultiReturn<[undefined]>
    ApplyImpulse(impulse: Vector3, worldPosition: Vector3): LuaMultiReturn<[undefined]>
    ApplyTorque(torque: Vector3): LuaMultiReturn<[undefined]>
    ApplyTorqueImpulse(impulse: Vector3): LuaMultiReturn<[undefined]>
    ResetForces(): LuaMultiReturn<[undefined]>
    GetVelocityAtPoint(worldPosition: Vector3): Vector3
    GetMass(): number
    GetLinearVelocity(): Vector3
    SetLinearVelocity(velocity: Vector3): LuaMultiReturn<[undefined]>
    GetAngularVelocity(): Vector3
    SetAngularVelocity(velocity: Vector3): LuaMultiReturn<[undefined]>
    SetLinearDamping(damping: number): LuaMultiReturn<[undefined]>
    GetLinearDamping(): number
    SetAngularDamping(damping: number): LuaMultiReturn<[undefined]>
    GetAngularDamping(): number
    SetGravityFactor(factor: number): LuaMultiReturn<[undefined]>
    GetGravityFactor(): number
    SetUseGravity(enable: boolean): LuaMultiReturn<[undefined]>
    GetUseGravity(): boolean
    SetCcdEnabled(enable: boolean): LuaMultiReturn<[undefined]>
    IsCcdEnabled(): boolean
    Activate(): LuaMultiReturn<[undefined]>
    IsActive(): boolean
    SetMemberBreakThreshold(
      volume: VoxelVolume,
      breakForce: number,
      breakTorque: number,
    ): LuaMultiReturn<[undefined]>
    ClearMemberBreakThreshold(volume: VoxelVolume): LuaMultiReturn<[undefined]>
    IsMemberBreakable(volume: VoxelVolume): boolean
    GetMemberStress(volume: VoxelVolume): VoxelMemberStress
  }
  const VoxelAssembly: {}
}
