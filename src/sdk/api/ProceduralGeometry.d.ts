/** @noSelf */
declare module 'maker/internal' {
  interface ProceduralGeometry extends Omit<
    RefCounted,
    | 'SetConvertHandedness'
    | 'SetDynamic'
    | 'SetShadowed'
    | 'SetGenerateTangents'
    | 'ApplyMatrix4'
    | 'ApplyQuaternion'
    | 'Translate'
    | 'Scale'
    | 'ComputeVertexNormals'
    | 'ScaleUVToMeters'
    | 'TransformUV'
    | 'Clone'
    | 'SetVertexColor'
    | 'MultiplyVertexColor'
    | 'SetBone'
    | 'ApplyNoiseColor'
    | 'ApplyGradientColor'
    | 'ApplyGrime'
    | 'Deform'
    | 'ToModel'
    | 'FillCustomGeometry'
    | 'GetVertexCount'
    | 'GetIndexCount'
    | 'GetGroupCount'
    | 'GetBoundingBox'
    | 'IsBaked'
  > {
    SetConvertHandedness(enable: boolean): LuaMultiReturn<[undefined]>
    SetDynamic(enable: boolean): LuaMultiReturn<[undefined]>
    SetShadowed(enable: boolean): LuaMultiReturn<[undefined]>
    SetGenerateTangents(enable: boolean): LuaMultiReturn<[undefined]>
    ApplyMatrix4(matrix: Matrix3x4): ProceduralGeometry
    ApplyQuaternion(rotation: Quaternion): ProceduralGeometry
    Translate(x: number, y: number, z: number): ProceduralGeometry
    Scale(x: number, y: number, z: number): ProceduralGeometry
    ComputeVertexNormals(weldPositions?: boolean): ProceduralGeometry
    ScaleUVToMeters(meters?: number): ProceduralGeometry
    TransformUV(scale: Vector2, offset?: Vector2): ProceduralGeometry
    Clone(): ProceduralGeometry
    SetVertexColor(color: Color): ProceduralGeometry
    MultiplyVertexColor(color: Color): ProceduralGeometry
    SetBone(boneIndex: number): ProceduralGeometry
    ApplyNoiseColor(params?: {
      scale?: number | Vector3
      base?: number
      range?: number
      seed?: number
    }): ProceduralGeometry
    ApplyGradientColor(params?: {
      axis?: Vector3
      from?: number
      to?: number
      colorFrom?: Color
      colorTo?: Color
    }): ProceduralGeometry
    ApplyGrime(params?: {
      strength?: number
      seed?: number
      largeScale?: number
      largeAmount?: number
      smallScale?: number
      smallAmount?: number
      upFacingAmount?: number
      groundHeight?: number
      groundDarken?: number
      groundTint?: Color
    }): ProceduralGeometry
    Deform(
      fn: (
        this: void,
        x: number,
        y: number,
        z: number,
      ) => LuaMultiReturn<[number | Vector3, number | undefined, number | undefined]>,
    ): ProceduralGeometry
    ToModel(skeleton?: Skeleton): Model
    FillCustomGeometry(geometry: CustomGeometry): boolean
    GetVertexCount(): number
    GetIndexCount(): number
    GetGroupCount(): number
    GetBoundingBox(): BoundingBox
    IsBaked(): boolean
  }
  const ProceduralGeometry: {}
  function PlaneGeometry(
    width?: number,
    height?: number,
    widthSegments?: number,
    heightSegments?: number,
  ): ProceduralGeometry
  function BoxGeometry(
    width?: number,
    height?: number,
    depth?: number,
    widthSegments?: number,
    heightSegments?: number,
    depthSegments?: number,
  ): ProceduralGeometry
  function SphereGeometry(
    radius?: number,
    widthSegments?: number,
    heightSegments?: number,
    phiStart?: number,
    phiLength?: number,
    thetaStart?: number,
    thetaLength?: number,
  ): ProceduralGeometry
  function CylinderGeometry(
    radiusTop?: number,
    radiusBottom?: number,
    height?: number,
    radialSegments?: number,
    heightSegments?: number,
    openEnded?: boolean,
    thetaStart?: number,
    thetaLength?: number,
  ): ProceduralGeometry
  function ConeGeometry(
    radius?: number,
    height?: number,
    radialSegments?: number,
    heightSegments?: number,
    openEnded?: boolean,
    thetaStart?: number,
    thetaLength?: number,
  ): ProceduralGeometry
  function CircleGeometry(
    radius?: number,
    segments?: number,
    thetaStart?: number,
    thetaLength?: number,
  ): ProceduralGeometry
  function RingGeometry(
    innerRadius?: number,
    outerRadius?: number,
    thetaSegments?: number,
    phiSegments?: number,
    thetaStart?: number,
    thetaLength?: number,
  ): ProceduralGeometry
  function TorusGeometry(
    radius?: number,
    tube?: number,
    radialSegments?: number,
    tubularSegments?: number,
    arc?: number,
  ): ProceduralGeometry
  function TetrahedronGeometry(radius?: number, detail?: number): ProceduralGeometry
  function OctahedronGeometry(radius?: number, detail?: number): ProceduralGeometry
  function IcosahedronGeometry(radius?: number, detail?: number): ProceduralGeometry
  function DodecahedronGeometry(radius?: number, detail?: number): ProceduralGeometry
  function PolyhedronGeometry(
    vertices: ReadonlyArray<number>,
    indices: ReadonlyArray<number>,
    radius?: number,
    detail?: number,
  ): ProceduralGeometry
  function ParametricGeometry(
    func: number | string,
    slices?: number,
    stacks?: number,
  ): ProceduralGeometry
  function WireframeGeometry(geometry: ProceduralGeometry): ProceduralGeometry
  function EdgesGeometry(geometry: ProceduralGeometry, thresholdAngle?: number): ProceduralGeometry
  function BoxLineGeometry(
    width?: number,
    height?: number,
    depth?: number,
    widthSegments?: number,
    heightSegments?: number,
    depthSegments?: number,
  ): ProceduralGeometry
  function TorusKnotGeometry(
    radius?: number,
    tube?: number,
    tubularSegments?: number,
    radialSegments?: number,
    p?: number,
    q?: number,
  ): ProceduralGeometry
  function LatheGeometry(
    points: ReadonlyArray<Vector2>,
    segments?: number,
    phiStart?: number,
    phiLength?: number,
  ): ProceduralGeometry
  function TubeGeometry(
    points: ReadonlyArray<Vector3>,
    tubularSegments?: number,
    radius?: number,
    radialSegments?: number,
    closed?: boolean,
  ): ProceduralGeometry
  function CapsuleGeometry(
    radius?: number,
    height?: number,
    capSegments?: number,
    radialSegments?: number,
    heightSegments?: number,
  ): ProceduralGeometry
  function RoundedBoxGeometry(
    width?: number,
    height?: number,
    depth?: number,
    segments?: number,
    radius?: number,
  ): ProceduralGeometry
  function ConvexGeometry(points: ReadonlyArray<Vector3>): ProceduralGeometry
  function LoftGeometry(
    sections: ReadonlyArray<ReadonlyArray<Vector3>>,
    closedSections?: boolean,
  ): ProceduralGeometry
  function ShapeGeometry(contour: ReadonlyArray<Vector2>): ProceduralGeometry
  function ExtrudeGeometry(contour: ReadonlyArray<Vector2>, depth?: number): ProceduralGeometry
  function DecalGeometry(
    mesh: ProceduralGeometry,
    position: Vector3,
    orientation: Quaternion,
    size: Vector3,
  ): ProceduralGeometry
  function TeapotGeometry(
    size?: number,
    segments?: number,
    bottom?: boolean,
    lid?: boolean,
    body?: boolean,
    fitLid?: boolean,
    blinn?: boolean,
  ): ProceduralGeometry
  function ChamferBoxGeometry(
    width?: number,
    height?: number,
    depth?: number,
    chamfer?: number,
  ): ProceduralGeometry
  function MergeGeometries(
    geometries: ReadonlyArray<ProceduralGeometry>,
    useGroups?: boolean,
  ): ProceduralGeometry | undefined
  function MergeVertices(geometry: ProceduralGeometry, tolerance?: number): ProceduralGeometry
  function ToCreasedNormals(geometry: ProceduralGeometry, creaseAngle?: number): ProceduralGeometry
}
