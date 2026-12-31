/** @noSelf */
declare module 'maker/internal' {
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
    SetBox(size: Vector3, position?: Vector3, rotation?: Quaternion): undefined
    SetSphere(diameter: number, position?: Vector3, rotation?: Quaternion): undefined
    SetStaticPlane(position?: Vector3, rotation?: Quaternion): undefined
    SetCylinder(
      diameter: number,
      height: number,
      position?: Vector3,
      rotation?: Quaternion,
    ): undefined
    SetCapsule(
      diameter: number,
      height: number,
      position?: Vector3,
      rotation?: Quaternion,
    ): undefined
    SetCone(diameter: number, height: number, position?: Vector3, rotation?: Quaternion): undefined
    SetTriangleMesh(
      model: Model,
      lodLevel?: number,
      scale?: Vector3,
      position?: Vector3,
      rotation?: Quaternion,
    ): undefined
    SetCustomTriangleMesh(
      custom: CustomGeometry,
      scale?: Vector3,
      position?: Vector3,
      rotation?: Quaternion,
    ): undefined
    SetConvexHull(
      model: Model,
      lodLevel?: number,
      scale?: Vector3,
      position?: Vector3,
      rotation?: Quaternion,
    ): undefined
    SetCustomConvexHull(
      custom: CustomGeometry,
      scale?: Vector3,
      position?: Vector3,
      rotation?: Quaternion,
    ): undefined
    SetTerrain(lodLevel?: number): undefined
    SetShapeType(type: ShapeType): undefined
    SetSize(size: Vector3): undefined
    SetPosition(position: Vector3): undefined
    SetRotation(rotation: Quaternion): undefined
    SetTransform(position: Vector3, rotation: Quaternion): undefined
    SetMargin(margin: number): undefined
    SetModel(model: Model): undefined
    SetLodLevel(lodLevel: number): undefined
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
