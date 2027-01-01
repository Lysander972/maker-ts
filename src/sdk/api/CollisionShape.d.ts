/** @noSelf */
declare module 'maker/internal' {
  /** ShapeType enum values */
  type ShapeType = number
  const SHAPE_BOX: ShapeType
  const SHAPE_SPHERE: ShapeType
  const SHAPE_STATICPLANE: ShapeType
  const SHAPE_CYLINDER: ShapeType
  const SHAPE_CAPSULE: ShapeType
  const SHAPE_CONE: ShapeType
  const SHAPE_TRIANGLEMESH: ShapeType
  const SHAPE_CONVEXHULL: ShapeType
  const SHAPE_TERRAIN: ShapeType
  interface CollisionShape extends Omit<
    Component,
    | 'physicsWorld'
    | 'shapeType'
    | 'size'
    | 'position'
    | 'rotation'
    | 'margin'
    | 'model'
    | 'lodLevel'
    | 'worldBoundingBox'
    | 'modelAttr'
    | 'SetBox'
    | 'SetSphere'
    | 'SetStaticPlane'
    | 'SetCylinder'
    | 'SetCapsule'
    | 'SetCone'
    | 'SetTriangleMesh'
    | 'SetCustomTriangleMesh'
    | 'SetConvexHull'
    | 'SetCustomConvexHull'
    | 'SetTerrain'
    | 'SetShapeType'
    | 'SetSize'
    | 'SetPosition'
    | 'SetRotation'
    | 'SetTransform'
    | 'SetMargin'
    | 'SetModel'
    | 'SetLodLevel'
    | 'GetPhysicsWorld'
    | 'GetShapeType'
    | 'GetSize'
    | 'GetPosition'
    | 'GetRotation'
    | 'GetMargin'
    | 'GetModel'
    | 'GetLodLevel'
    | 'GetWorldBoundingBox'
  > {
    physicsWorld: PhysicsWorld
    shapeType: ShapeType
    size: Vector3
    position: Vector3
    rotation: Quaternion
    margin: number
    model: Model
    lodLevel: number
    worldBoundingBox: BoundingBox
    modelAttr: ResourceRef
    SetBox(size: Vector3, position?: Vector3, rotation?: Quaternion): LuaMultiReturn<[undefined]>
    SetSphere(
      diameter: number,
      position?: Vector3,
      rotation?: Quaternion,
    ): LuaMultiReturn<[undefined]>
    SetStaticPlane(position?: Vector3, rotation?: Quaternion): LuaMultiReturn<[undefined]>
    SetCylinder(
      diameter: number,
      height: number,
      position?: Vector3,
      rotation?: Quaternion,
    ): LuaMultiReturn<[undefined]>
    SetCapsule(
      diameter: number,
      height: number,
      position?: Vector3,
      rotation?: Quaternion,
    ): LuaMultiReturn<[undefined]>
    SetCone(
      diameter: number,
      height: number,
      position?: Vector3,
      rotation?: Quaternion,
    ): LuaMultiReturn<[undefined]>
    SetTriangleMesh(
      model: Model,
      lodLevel?: number,
      scale?: Vector3,
      position?: Vector3,
      rotation?: Quaternion,
    ): LuaMultiReturn<[undefined]>
    SetCustomTriangleMesh(
      custom: CustomGeometry,
      scale?: Vector3,
      position?: Vector3,
      rotation?: Quaternion,
    ): LuaMultiReturn<[undefined]>
    SetConvexHull(
      model: Model,
      lodLevel?: number,
      scale?: Vector3,
      position?: Vector3,
      rotation?: Quaternion,
    ): LuaMultiReturn<[undefined]>
    SetCustomConvexHull(
      custom: CustomGeometry,
      scale?: Vector3,
      position?: Vector3,
      rotation?: Quaternion,
    ): LuaMultiReturn<[undefined]>
    SetTerrain(lodLevel?: number): LuaMultiReturn<[undefined]>
    SetShapeType(type: ShapeType): LuaMultiReturn<[undefined]>
    SetSize(size: Vector3): LuaMultiReturn<[undefined]>
    SetPosition(position: Vector3): LuaMultiReturn<[undefined]>
    SetRotation(rotation: Quaternion): LuaMultiReturn<[undefined]>
    SetTransform(position: Vector3, rotation: Quaternion): LuaMultiReturn<[undefined]>
    SetMargin(margin: number): LuaMultiReturn<[undefined]>
    SetModel(model: Model): LuaMultiReturn<[undefined]>
    SetLodLevel(lodLevel: number): LuaMultiReturn<[undefined]>
    GetPhysicsWorld(): PhysicsWorld
    GetShapeType(): ShapeType
    GetSize(): Vector3
    GetPosition(): Vector3
    GetRotation(): Quaternion
    GetMargin(): number
    GetModel(): Model
    GetLodLevel(): number
    GetWorldBoundingBox(): BoundingBox
  }
  const CollisionShape: {
    (): CollisionShape
    /** @noSelf */
    'new'(): CollisionShape
  }
}
