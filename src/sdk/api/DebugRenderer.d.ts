/** @noSelf */
declare module 'maker/internal' {
  interface DebugRenderer extends Omit<
    Component,
    | 'lineAntiAlias'
    | 'view'
    | 'projection'
    | 'frustum'
    | 'SetLineAntiAlias'
    | 'SetView'
    | 'AddLine'
    | 'AddLine'
    | 'AddTriangle'
    | 'AddTriangle'
    | 'AddPolygon'
    | 'AddPolygon'
    | 'AddNode'
    | 'AddBoundingBox'
    | 'AddBoundingBox'
    | 'AddFrustum'
    | 'AddPolyhedron'
    | 'AddSphere'
    | 'AddSphereSector'
    | 'AddSkeleton'
    | 'AddCircle'
    | 'AddCross'
    | 'AddQuad'
    | 'Render'
    | 'GetLineAntiAlias'
    | 'GetView'
    | 'GetProjection'
    | 'GetFrustum'
    | 'IsInside'
  > {
    lineAntiAlias: boolean
    view: Matrix3x4
    projection: Matrix4
    frustum: Frustum
    SetLineAntiAlias(enable: boolean): LuaMultiReturn<[undefined]>
    SetView(camera: Camera): LuaMultiReturn<[undefined]>
    AddLine(
      start: Vector3,
      end_: Vector3,
      color: Color,
      depthTest?: boolean,
    ): LuaMultiReturn<[undefined]>
    AddLine(
      start: Vector3,
      end_: Vector3,
      color: number,
      depthTest?: boolean,
    ): LuaMultiReturn<[undefined]>
    AddTriangle(
      v1: Vector3,
      v2: Vector3,
      v3: Vector3,
      color: Color,
      depthTest?: boolean,
    ): LuaMultiReturn<[undefined]>
    AddTriangle(
      v1: Vector3,
      v2: Vector3,
      v3: Vector3,
      color: number,
      depthTest?: boolean,
    ): LuaMultiReturn<[undefined]>
    AddPolygon(
      v1: Vector3,
      v2: Vector3,
      v3: Vector3,
      v4: Vector3,
      color: Color,
      depthTest?: boolean,
    ): LuaMultiReturn<[undefined]>
    AddPolygon(
      v1: Vector3,
      v2: Vector3,
      v3: Vector3,
      v4: Vector3,
      color: number,
      depthTest?: boolean,
    ): LuaMultiReturn<[undefined]>
    AddNode(node: Node, scale?: number, depthTest?: boolean): LuaMultiReturn<[undefined]>
    AddBoundingBox(
      box: BoundingBox,
      color: Color,
      depthTest?: boolean,
      solid?: boolean,
    ): LuaMultiReturn<[undefined]>
    AddBoundingBox(
      box: BoundingBox,
      transform: Matrix3x4,
      color: Color,
      depthTest?: boolean,
      solid?: boolean,
    ): LuaMultiReturn<[undefined]>
    AddFrustum(frustum: Frustum, color: Color, depthTest?: boolean): LuaMultiReturn<[undefined]>
    AddPolyhedron(poly: Polyhedron, color: Color, depthTest?: boolean): LuaMultiReturn<[undefined]>
    AddSphere(sphere: Sphere, color: Color, depthTest?: boolean): LuaMultiReturn<[undefined]>
    AddSphereSector(
      sphere: Sphere,
      rotation: Quaternion,
      angle: number,
      drawLines: boolean,
      color: Color,
      depthTest?: boolean,
    ): LuaMultiReturn<[undefined]>
    AddSkeleton(skeleton: Skeleton, color: Color, depthTest?: boolean): LuaMultiReturn<[undefined]>
    AddCircle(
      center: Vector3,
      normal: Vector3,
      radius: number,
      color: Color,
      steps?: number,
      depthTest?: boolean,
    ): LuaMultiReturn<[undefined]>
    AddCross(
      center: Vector3,
      size: number,
      color: Color,
      depthTest?: boolean,
    ): LuaMultiReturn<[undefined]>
    AddQuad(
      center: Vector3,
      width: number,
      height: number,
      color: Color,
      depthTest?: boolean,
    ): LuaMultiReturn<[undefined]>
    Render(): LuaMultiReturn<[undefined]>
    GetLineAntiAlias(): boolean
    GetView(): Matrix3x4
    GetProjection(): Matrix4
    GetFrustum(): Frustum
    IsInside(box: BoundingBox): boolean
  }
  const DebugRenderer: {}
}
