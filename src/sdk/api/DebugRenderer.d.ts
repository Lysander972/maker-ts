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
    SetLineAntiAlias(enable: boolean): undefined
    SetView(camera: Camera): undefined
    AddLine(start: Vector3, end_: Vector3, color: Color, depthTest?: boolean): undefined
    AddLine(start: Vector3, end_: Vector3, color: number, depthTest?: boolean): undefined
    AddTriangle(v1: Vector3, v2: Vector3, v3: Vector3, color: Color, depthTest?: boolean): undefined
    AddTriangle(
      v1: Vector3,
      v2: Vector3,
      v3: Vector3,
      color: number,
      depthTest?: boolean,
    ): undefined
    AddPolygon(
      v1: Vector3,
      v2: Vector3,
      v3: Vector3,
      v4: Vector3,
      color: Color,
      depthTest?: boolean,
    ): undefined
    AddPolygon(
      v1: Vector3,
      v2: Vector3,
      v3: Vector3,
      v4: Vector3,
      color: number,
      depthTest?: boolean,
    ): undefined
    AddNode(node: Node, scale?: number, depthTest?: boolean): undefined
    AddBoundingBox(box: BoundingBox, color: Color, depthTest?: boolean, solid?: boolean): undefined
    AddBoundingBox(
      box: BoundingBox,
      transform: Matrix3x4,
      color: Color,
      depthTest?: boolean,
      solid?: boolean,
    ): undefined
    AddFrustum(frustum: Frustum, color: Color, depthTest?: boolean): undefined
    AddPolyhedron(poly: Polyhedron, color: Color, depthTest?: boolean): undefined
    AddSphere(sphere: Sphere, color: Color, depthTest?: boolean): undefined
    AddSphereSector(
      sphere: Sphere,
      rotation: Quaternion,
      angle: number,
      drawLines: boolean,
      color: Color,
      depthTest?: boolean,
    ): undefined
    AddSkeleton(skeleton: Skeleton, color: Color, depthTest?: boolean): undefined
    AddCircle(
      center: Vector3,
      normal: Vector3,
      radius: number,
      color: Color,
      steps?: number,
      depthTest?: boolean,
    ): undefined
    AddCross(center: Vector3, size: number, color: Color, depthTest?: boolean): undefined
    AddQuad(
      center: Vector3,
      width: number,
      height: number,
      color: Color,
      depthTest?: boolean,
    ): undefined
    Render(): undefined
    GetLineAntiAlias(): boolean
    GetView(): Matrix3x4
    GetProjection(): Matrix4
    GetFrustum(): Frustum
    IsInside(box: BoundingBox): boolean
  }
  const DebugRenderer: {}
}
