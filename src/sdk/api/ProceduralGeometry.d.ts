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
    /**
     * Transform by an affine matrix in the geometry's own coordinates (engine axes). Normals stay perpendicular to
     * the surface, and a mirroring matrix (negative determinant) also reverses winding so faces keep facing outward.
     */
    ApplyMatrix4(matrix: Matrix3x4): ProceduralGeometry
    /** Rotate in the geometry's own coordinates (engine axes). */
    ApplyQuaternion(rotation: Quaternion): ProceduralGeometry
    /** Translate in the geometry's own coordinates (engine axes). */
    Translate(x: number, y: number, z: number): ProceduralGeometry
    /** Scale per axis in the geometry's own coordinates (engine axes). */
    Scale(x: number, y: number, z: number): ProceduralGeometry
    /**
     * Recompute smooth normals from the triangles. By default only vertices shared through the index buffer are
     * smoothed, so a box keeps its hard edges. With weldPositions, all vertices at the same position share one
     * normal: seams close, but hard edges such as box corners get rounded too (ToCreasedNormals() keeps them).
     */
    ComputeVertexNormals(weldPositions?: boolean): ProceduralGeometry
    /**
     * Scale the UVs so one UV unit spans `meters` on the surface (default 1), for textures that tile by real size.
     * Each UV island scales u and v separately by its average length per UV unit: box faces, cylinder sides and
     * caps, lathe and tube surfaces get UVs in metres; spheres and cones, whose scale varies, get the average. UV
     * seams and hard edges keep their islands apart. Uses the current positions, so call it after scaling.
     * Tangents are refreshed. `meters` must be greater than 0.
     */
    ScaleUVToMeters(meters?: number): ProceduralGeometry
    /**
     * Map every UV to uv * scale + offset, component-wise: for example to place a 0..1 mapping inside a rectangle of
     * an atlas texture, or to repeat a texture. Tangents are refreshed; a negative scale component mirrors the
     * mapping. No-op without UVs. Every component must be a finite number.
     */
    TransformUV(scale: Vector2, offset?: Vector2): ProceduralGeometry
    /** Return a deep copy. */
    Clone(): ProceduralGeometry
    /** Replace every vertex color. */
    SetVertexColor(color: Color): ProceduralGeometry
    /** Multiply every vertex color by color (missing colors start as white), on top of earlier color operations. */
    MultiplyVertexColor(color: Color): ProceduralGeometry
    /**
     * Bind every vertex rigidly to skeleton bone boneIndex (0-based, at most 255) with full weight, replacing an
     * earlier binding. Only ToModel(skeleton) uses the binding. MergeGeometries() keeps it and binds the inputs that
     * have none to bone 0.
     */
    SetBone(boneIndex: number): ProceduralGeometry
    /**
     * Multiply vertex RGB by base + range * noise, with noise in [0, 1) sampled at the current vertex positions.
     * Fields (default): scale (1) noise frequency, a number or a per-axis Vector3 (a zero component ignores that
     * axis: Vector3(4, 0, 4) varies only across X and Z); base (0.8) factor where the noise is 0; range (0.2) added
     * where the noise is 1; seed (0) integer in [0, 4294967295], the same seed always gives the same pattern.
     */
    ApplyNoiseColor(params?: {
      scale?: number | Vector3
      base?: number
      range?: number
      seed?: number
    }): ProceduralGeometry
    /**
     * Multiply vertex colors by a linear blend from colorFrom to colorTo along axis, at the current vertex positions.
     * Fields (default): axis (Vector3.UP, normalized); from (0) and to (1) are positions along the axis, that is
     * dot(position, axis): at or below from the factor is colorFrom, at or above to it is colorTo; colorFrom and
     * colorTo (both Color.WHITE, so pass at least one of them or nothing changes).
     */
    ApplyGradientColor(params?: {
      axis?: Vector3
      from?: number
      to?: number
      colorFrom?: Color
      colorTo?: Color
    }): ProceduralGeometry
    /**
     * Multiply vertex RGB by a grime pattern computed from the current vertex positions and normals: call it on the
     * assembled prop in its own coordinates, with the ground at y = 0. Fields (default): strength (1) 0 = no effect,
     * 1 = full effect; seed (0) integer pattern seed; largeScale (1.9) and largeAmount (0.18) frequency and darkening
     * of the large blotches; smallScale (9) and smallAmount (0.08) the same for fine speckles; upFacingAmount (0.24)
     * extra darkening that grows from up-facing to down-facing faces; groundHeight (0.2) height of the dirt band above
     * y = 0 (<= 0 disables it); groundDarken (0.42) darkening at y = 0; groundTint (Color(1, 0.95, 0.88)) color
     * multiplier reached at y = 0, which warms the band.
     */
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
    /**
     * Move every vertex through fn(x, y, z), which returns the new position as x, y, z or as a Vector3. Positions are
     * in the geometry's own coordinates (engine axes). One Lua call per vertex: keep it to parts with a few hundred
     * vertices, and do not edit or delete this geometry inside fn. Tangents and the bounding box are refreshed
     * afterwards; normals are not, so call ComputeVertexNormals() when the shape changes noticeably.
     */
    Deform(
      fn: (
        this: void,
        x: number,
        y: number,
        z: number,
      ) => LuaMultiReturn<[number | Vector3, number | undefined, number | undefined]>,
    ): ProceduralGeometry
    /**
     * Build a Model. With a skeleton the model is skinned for an AnimatedModel: it carries the bone bindings (see
     * SetBone(); unbound vertices use bone 0) and a copy of the skeleton whose bones get bounding boxes around their
     * vertices, which AnimatedModel culls with. Returns nil, logging an error, when the skeleton is empty or has
     * more than 256 bones, or a bound bone index is out of its range.
     */
    ToModel(skeleton?: Skeleton): Model
    FillCustomGeometry(geometry: CustomGeometry): boolean
    GetVertexCount(): number
    GetIndexCount(): number
    GetGroupCount(): number
    /** Bounding box in engine space (matches the Model produced by ToModel()). */
    GetBoundingBox(): BoundingBox
    /** Whether the data has been baked into engine space by an edit or merge. */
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
  /** @param func - Built-in surface: enum index (0=Klein 1=Plane 2=Mobius 3=Mobius3D) or a case-insensitive name */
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
  /** @param sections - Array of cross-sections, each a Lua array of Vector3 (uniform length) */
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
  /**
   * Box with narrow flat chamfers on every edge and corner (chamfer defaults to 0.008 and is clamped to 90% of the
   * smallest half extent), which gives soft highlights along the edges. UVs are in length units (one UV unit per
   * meter), so a tiling texture keeps one density on every face; textures meant to cover a whole face once do not
   * fit. 96 vertices, 44 triangles.
   */
  function ChamferBoxGeometry(
    width?: number,
    height?: number,
    depth?: number,
    chamfer?: number,
  ): ProceduralGeometry
  /**
   * Concatenate geometries into a new one (three.js mergeGeometries); the inputs are not modified. With useGroups,
   * entry i becomes material group i - 1, which is sub-geometry i - 1 of ToModel(). Unlike three.js, the inputs may
   * have different attributes: when any input has vertex colors the others get white ones, and missing UVs become
   * zero. Returns nil (and logs an error) when triangle and line geometries are mixed.
   */
  function MergeGeometries(
    geometries: ReadonlyArray<ProceduralGeometry>,
    useGroups?: boolean,
  ): ProceduralGeometry | undefined
  /**
   * Return a copy in which vertices whose position, normal, UV and color all match within tolerance (default 1e-4)
   * are merged (three.js mergeVertices). Vertices on hard edges differ in normal and stay separate.
   */
  function MergeVertices(geometry: ProceduralGeometry, tolerance?: number): ProceduralGeometry
  /**
   * Return a copy whose normals are smoothed across faces meeting at less than creaseAngle radians (default pi / 3)
   * and stay hard above it (three.js toCreasedNormals). The result is non-indexed: three vertices per triangle.
   */
  function ToCreasedNormals(geometry: ProceduralGeometry, creaseAngle?: number): ProceduralGeometry
}
