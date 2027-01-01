/** @noSelf */
declare module 'maker/internal' {
  type VoxelCollisionShapeType = number
  const VOXEL_COLLISION_SHAPE_AUTO: VoxelCollisionShapeType
  const VOXEL_COLLISION_SHAPE_BOX: VoxelCollisionShapeType
  const VOXEL_COLLISION_SHAPE_SPHERE: VoxelCollisionShapeType
  const VOXEL_COLLISION_SHAPE_CAPSULE: VoxelCollisionShapeType
  const VOXEL_COLLISION_SHAPE_CYLINDER: VoxelCollisionShapeType
  interface VoxelVolume extends Omit<
    Component,
    | 'clientBodyMode'
    | 'contentReady'
    | 'remoteReplica'
    | 'voxelSize'
    | 'destructible'
    | 'evictable'
    | 'density'
    | 'mass'
    | 'solidVolume'
    | 'buoyancy'
    | 'comOffset'
    | 'linearVelocity'
    | 'angularVelocity'
    | 'linearDamping'
    | 'angularDamping'
    | 'gravityFactor'
    | 'useGravity'
    | 'friction'
    | 'restitution'
    | 'collisionLayer'
    | 'collisionMask'
    | 'collisionGroup'
    | 'volumeId'
    | 'collisionShapeType'
    | 'collisionShapeSize'
    | 'collisionShapeOffset'
    | 'collisionShapeRotation'
    | 'assembly'
    | 'assemblyRootVolume'
    | 'assemblyRoot'
    | 'ccdEnabled'
    | 'grid'
    | 'voxelModel'
    | 'voxelModelName'
    | 'material'
    | 'vertexCount'
    | 'geometryDirty'
    | 'static'
    | 'tumbling'
    | 'reSettling'
    | 'IsContentReady'
    | 'IsRemoteReplica'
    | 'SetClientBodyMode'
    | 'GetClientBodyMode'
    | 'SetDimensions'
    | 'SetVoxelSize'
    | 'GetVoxelSize'
    | 'GetGrid'
    | 'GetSolidCount'
    | 'MarkGeometryDirty'
    | 'MarkRegionDirty'
    | 'IsGeometryDirty'
    | 'RebuildGeometry'
    | 'SetMaterial'
    | 'GetMaterial'
    | 'GetPaletteDomain'
    | 'GetPaletteBank'
    | 'GetPaletteSlot'
    | 'SetPaletteBank'
    | 'GetVertexCount'
    | 'GetMeshLodLevel'
    | 'IsStatic'
    | 'IsTumbling'
    | 'IsReSettling'
    | 'SetDestructible'
    | 'IsDestructible'
    | 'SetEvictable'
    | 'IsEvictable'
    | 'SetCollidable'
    | 'IsCollidable'
    | 'SetDensity'
    | 'GetDensity'
    | 'GetMass'
    | 'GetSolidVolume'
    | 'SetBuoyancy'
    | 'GetBuoyancy'
    | 'SetComOffset'
    | 'GetComOffset'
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
    | 'SetDirectionalAngularDamping'
    | 'ClearDirectionalAngularDamping'
    | 'ApplyForce'
    | 'ApplyForce'
    | 'ApplyImpulse'
    | 'ApplyImpulse'
    | 'ApplyTorque'
    | 'ApplyTorqueImpulse'
    | 'ResetForces'
    | 'GetVelocityAtPoint'
    | 'Activate'
    | 'IsActive'
    | 'SetFriction'
    | 'GetFriction'
    | 'ResetFrictionToWorldDefault'
    | 'HasFrictionOverride'
    | 'SetRestitution'
    | 'GetRestitution'
    | 'ResetRestitutionToWorldDefault'
    | 'HasRestitutionOverride'
    | 'SetCollisionLayer'
    | 'GetCollisionLayer'
    | 'SetCollisionMask'
    | 'GetCollisionMask'
    | 'SetCollisionLayerAndMask'
    | 'SetCollisionGroup'
    | 'GetCollisionGroup'
    | 'GetVolumeId'
    | 'SetCollisionShapeAuto'
    | 'SetCollisionBox'
    | 'SetCollisionSphere'
    | 'SetCollisionCapsule'
    | 'SetCollisionCylinder'
    | 'SetCollisionCylinderAuto'
    | 'GetCollisionShapeType'
    | 'GetCollisionShapeSize'
    | 'GetCollisionShapeOffset'
    | 'GetCollisionShapeRotation'
    | 'GetAssembly'
    | 'GetAssemblyRootVolume'
    | 'IsAssemblyRoot'
    | 'SetVoxelModel'
    | 'GetVoxelModel'
    | 'GetVoxelModelName'
    | 'HasVoxelModel'
    | 'DetachFromVoxelModel'
  > {
    clientBodyMode: number
    contentReady: boolean
    remoteReplica: boolean
    voxelSize: number
    destructible: boolean
    evictable: boolean
    density: number
    mass: number
    solidVolume: number
    buoyancy: number
    comOffset: Vector3
    linearVelocity: Vector3
    angularVelocity: Vector3
    linearDamping: number
    angularDamping: number
    gravityFactor: number
    useGravity: boolean
    friction: number
    restitution: number
    collisionLayer: number
    collisionMask: number
    collisionGroup: number
    volumeId: number
    collisionShapeType: VoxelCollisionShapeType
    collisionShapeSize: Vector3
    collisionShapeOffset: Vector3
    collisionShapeRotation: Quaternion
    assembly: VoxelAssembly
    assemblyRootVolume: VoxelVolume
    assemblyRoot: boolean
    ccdEnabled: boolean
    grid: VoxelGrid
    voxelModel: VoxelModel
    voxelModelName: string
    material: Material
    vertexCount: number
    geometryDirty: boolean
    static: boolean
    tumbling: boolean
    reSettling: boolean
    IsContentReady(): boolean
    IsRemoteReplica(): boolean
    SetClientBodyMode(mode: number): LuaMultiReturn<[undefined]>
    GetClientBodyMode(): number
    SetDimensions(dimX: number, dimY: number, dimZ: number): LuaMultiReturn<[undefined]>
    SetVoxelSize(size: number): LuaMultiReturn<[undefined]>
    GetVoxelSize(): number
    GetGrid(): VoxelGrid
    GetSolidCount(): number
    MarkGeometryDirty(): LuaMultiReturn<[undefined]>
    MarkRegionDirty(
      x0: number,
      y0: number,
      z0: number,
      x1: number,
      y1: number,
      z1: number,
    ): LuaMultiReturn<[undefined]>
    IsGeometryDirty(): boolean
    RebuildGeometry(): LuaMultiReturn<[undefined]>
    SetMaterial(material: Material): LuaMultiReturn<[undefined]>
    GetMaterial(): Material
    GetPaletteDomain(): number
    GetPaletteBank(): number
    GetPaletteSlot(): number
    SetPaletteBank(bank: number): LuaMultiReturn<[undefined]>
    GetVertexCount(): number
    GetMeshLodLevel(): number
    IsStatic(): boolean
    IsTumbling(): boolean
    IsReSettling(): boolean
    SetDestructible(destructible: boolean): LuaMultiReturn<[undefined]>
    IsDestructible(): boolean
    SetEvictable(evictable: boolean): LuaMultiReturn<[undefined]>
    IsEvictable(): boolean
    SetCollidable(collidable: boolean): LuaMultiReturn<[undefined]>
    IsCollidable(): boolean
    SetDensity(density: number): LuaMultiReturn<[undefined]>
    GetDensity(): number
    GetMass(): number
    GetSolidVolume(): number
    SetBuoyancy(buoyancy: number): LuaMultiReturn<[undefined]>
    GetBuoyancy(): number
    SetComOffset(offset: Vector3): LuaMultiReturn<[undefined]>
    GetComOffset(): Vector3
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
    SetDirectionalAngularDamping(
      localAxis: Vector3,
      damping: number,
      maxTorque?: number,
    ): LuaMultiReturn<[undefined]>
    ClearDirectionalAngularDamping(localAxis: Vector3): LuaMultiReturn<[undefined]>
    ApplyForce(force: Vector3): LuaMultiReturn<[undefined]>
    ApplyForce(force: Vector3, worldPosition: Vector3): LuaMultiReturn<[undefined]>
    ApplyImpulse(impulse: Vector3): LuaMultiReturn<[undefined]>
    ApplyImpulse(impulse: Vector3, worldPosition: Vector3): LuaMultiReturn<[undefined]>
    ApplyTorque(torque: Vector3): LuaMultiReturn<[undefined]>
    ApplyTorqueImpulse(torqueImpulse: Vector3): LuaMultiReturn<[undefined]>
    ResetForces(): LuaMultiReturn<[undefined]>
    GetVelocityAtPoint(worldPosition: Vector3): Vector3
    Activate(): LuaMultiReturn<[undefined]>
    IsActive(): boolean
    SetFriction(friction: number): LuaMultiReturn<[undefined]>
    GetFriction(): number
    ResetFrictionToWorldDefault(): LuaMultiReturn<[undefined]>
    HasFrictionOverride(): boolean
    SetRestitution(restitution: number): LuaMultiReturn<[undefined]>
    GetRestitution(): number
    ResetRestitutionToWorldDefault(): LuaMultiReturn<[undefined]>
    HasRestitutionOverride(): boolean
    SetCollisionLayer(layer: number): LuaMultiReturn<[undefined]>
    GetCollisionLayer(): number
    SetCollisionMask(mask: number): LuaMultiReturn<[undefined]>
    GetCollisionMask(): number
    SetCollisionLayerAndMask(layer: number, mask: number): LuaMultiReturn<[undefined]>
    SetCollisionGroup(group: number): LuaMultiReturn<[undefined]>
    GetCollisionGroup(): number
    GetVolumeId(): number
    SetCollisionShapeAuto(): LuaMultiReturn<[undefined]>
    SetCollisionBox(
      size: Vector3,
      localOffset?: Vector3,
      localRotation?: Quaternion,
    ): LuaMultiReturn<[undefined]>
    SetCollisionSphere(diameter: number, localOffset?: Vector3): LuaMultiReturn<[undefined]>
    SetCollisionCapsule(
      diameter: number,
      height: number,
      localOffset?: Vector3,
      localRotation?: Quaternion,
    ): LuaMultiReturn<[undefined]>
    SetCollisionCylinder(
      diameter?: number,
      height?: number,
      localOffset?: Vector3,
      localRotation?: Quaternion,
    ): LuaMultiReturn<[undefined]>
    SetCollisionCylinderAuto(localAxis: Vector3): LuaMultiReturn<[undefined]>
    GetCollisionShapeType(): VoxelCollisionShapeType
    GetCollisionShapeSize(): Vector3
    GetCollisionShapeOffset(): Vector3
    GetCollisionShapeRotation(): Quaternion
    GetAssembly(): VoxelAssembly
    GetAssemblyRootVolume(): VoxelVolume
    IsAssemblyRoot(): boolean
    SetVoxelModel(model: VoxelModel): LuaMultiReturn<[undefined]>
    GetVoxelModel(): VoxelModel
    GetVoxelModelName(): string
    HasVoxelModel(): boolean
    DetachFromVoxelModel(): LuaMultiReturn<[undefined]>
  }
  const VoxelVolume: {}
  const VOXEL_CLIENT_PRESENTATION_ONLY: number
  const VOXEL_CLIENT_SIMULATED: number
  const VOXEL_CLIENT_COLLISION_PROXY: number
}
