import type { MakerApiEntry } from '../MakerApiFacts.ts'
// ---@meta
// --- Auto-generated from Graphics/ProceduralGeometry
// ---@class ProceduralGeometry : RefCounted
// ---@param enable boolean
// ---@return nil
// ---@param enable boolean
// ---@return nil
// ---@param enable boolean
// ---@return nil
// ---@param enable boolean
// ---@return nil
// --- Transform by an affine matrix in the geometry's own coordinates (engine axes). Normals stay perpendicular to
// --- the surface, and a mirroring matrix (negative determinant) also reverses winding so faces keep facing outward.
// ---@param matrix Matrix3x4
// ---@return ProceduralGeometry
// --- Rotate in the geometry's own coordinates (engine axes).
// ---@param rotation Quaternion
// ---@return ProceduralGeometry
// --- Translate in the geometry's own coordinates (engine axes).
// ---@param x number
// ---@param y number
// ---@param z number
// ---@return ProceduralGeometry
// --- Scale per axis in the geometry's own coordinates (engine axes).
// ---@param x number
// ---@param y number
// ---@param z number
// ---@return ProceduralGeometry
// --- Recompute smooth normals from the triangles. By default only vertices shared through the index buffer are
// --- smoothed, so a box keeps its hard edges. With weldPositions, all vertices at the same position share one
// --- normal: seams close, but hard edges such as box corners get rounded too (ToCreasedNormals() keeps them).
// ---@param weldPositions? boolean
// ---@return ProceduralGeometry
// --- Scale the UVs so one UV unit spans `meters` on the surface (default 1), for textures that tile by real size.
// --- Each UV island scales u and v separately by its average length per UV unit: box faces, cylinder sides and
// --- caps, lathe and tube surfaces get UVs in metres; spheres and cones, whose scale varies, get the average. UV
// --- seams and hard edges keep their islands apart. Uses the current positions, so call it after scaling.
// --- Tangents are refreshed. `meters` must be greater than 0.
// ---@param meters? number
// ---@return ProceduralGeometry
// --- Map every UV to uv * scale + offset, component-wise: for example to place a 0..1 mapping inside a rectangle of
// --- an atlas texture, or to repeat a texture. Tangents are refreshed; a negative scale component mirrors the
// --- mapping. No-op without UVs. Every component must be a finite number.
// ---@param scale Vector2
// ---@param offset? Vector2
// ---@return ProceduralGeometry
// --- Return a deep copy.
// ---@return ProceduralGeometry
// --- Replace every vertex color.
// ---@param color Color
// ---@return ProceduralGeometry
// --- Multiply every vertex color by color (missing colors start as white), on top of earlier color operations.
// ---@param color Color
// ---@return ProceduralGeometry
// --- Bind every vertex rigidly to skeleton bone boneIndex (0-based, at most 255) with full weight, replacing an
// --- earlier binding. Only ToModel(skeleton) uses the binding. MergeGeometries() keeps it and binds the inputs that
// --- have none to bone 0.
// ---@param boneIndex integer
// ---@return ProceduralGeometry
// --- Multiply vertex RGB by base + range * noise, with noise in [0, 1) sampled at the current vertex positions.
// --- Fields (default): scale (1) noise frequency, a number or a per-axis Vector3 (a zero component ignores that
// --- axis: Vector3(4, 0, 4) varies only across X and Z); base (0.8) factor where the noise is 0; range (0.2) added
// --- where the noise is 1; seed (0) integer in [0, 4294967295], the same seed always gives the same pattern.
// ---@param params? {scale?: number|Vector3, base?: number, range?: number, seed?: integer}
// ---@return ProceduralGeometry
// --- Multiply vertex colors by a linear blend from colorFrom to colorTo along axis, at the current vertex positions.
// --- Fields (default): axis (Vector3.UP, normalized); from (0) and to (1) are positions along the axis, that is
// --- dot(position, axis): at or below from the factor is colorFrom, at or above to it is colorTo; colorFrom and
// --- colorTo (both Color.WHITE, so pass at least one of them or nothing changes).
// ---@param params? {axis?: Vector3, from?: number, to?: number, colorFrom?: Color, colorTo?: Color}
// ---@return ProceduralGeometry
// --- Multiply vertex RGB by a grime pattern computed from the current vertex positions and normals: call it on the
// --- assembled prop in its own coordinates, with the ground at y = 0. Fields (default): strength (1) 0 = no effect,
// --- 1 = full effect; seed (0) integer pattern seed; largeScale (1.9) and largeAmount (0.18) frequency and darkening
// --- of the large blotches; smallScale (9) and smallAmount (0.08) the same for fine speckles; upFacingAmount (0.24)
// --- extra darkening that grows from up-facing to down-facing faces; groundHeight (0.2) height of the dirt band above
// --- y = 0 (<= 0 disables it); groundDarken (0.42) darkening at y = 0; groundTint (Color(1, 0.95, 0.88)) color
// --- multiplier reached at y = 0, which warms the band.
// ---@param params? {strength?: number, seed?: integer, largeScale?: number, largeAmount?: number, smallScale?: number, smallAmount?: number, upFacingAmount?: number, groundHeight?: number, groundDarken?: number, groundTint?: Color}
// ---@return ProceduralGeometry
// --- Move every vertex through fn(x, y, z), which returns the new position as x, y, z or as a Vector3. Positions are
// --- in the geometry's own coordinates (engine axes). One Lua call per vertex: keep it to parts with a few hundred
// --- vertices, and do not edit or delete this geometry inside fn. Tangents and the bounding box are refreshed
// --- afterwards; normals are not, so call ComputeVertexNormals() when the shape changes noticeably.
// ---@param fn fun(x: number, y: number, z: number): number|Vector3, number?, number?
// ---@return ProceduralGeometry
// --- Build a Model. With a skeleton the model is skinned for an AnimatedModel: it carries the bone bindings (see
// --- SetBone(); unbound vertices use bone 0) and a copy of the skeleton whose bones get bounding boxes around their
// --- vertices, which AnimatedModel culls with. Returns nil, logging an error, when the skeleton is empty or has
// --- more than 256 bones, or a bound bone index is out of its range.
// ---@param skeleton? Skeleton
// ---@return Model
// ---@param geometry CustomGeometry
// ---@return boolean
// ---@return integer
// ---@return integer
// ---@return integer
// --- Bounding box in engine space (matches the Model produced by ToModel()).
// ---@return BoundingBox
// --- Whether the data has been baked into engine space by an edit or merge.
// ---@return boolean
// -- Global functions
// ---@param width? number
// ---@param height? number
// ---@param widthSegments? integer
// ---@param heightSegments? integer
// ---@return ProceduralGeometry
// ---@param width? number
// ---@param height? number
// ---@param depth? number
// ---@param widthSegments? integer
// ---@param heightSegments? integer
// ---@param depthSegments? integer
// ---@return ProceduralGeometry
// ---@param radius? number
// ---@param widthSegments? integer
// ---@param heightSegments? integer
// ---@param phiStart? number
// ---@param phiLength? number
// ---@param thetaStart? number
// ---@param thetaLength? number
// ---@return ProceduralGeometry
// ---@param radiusTop? number
// ---@param radiusBottom? number
// ---@param height? number
// ---@param radialSegments? integer
// ---@param heightSegments? integer
// ---@param openEnded? boolean
// ---@param thetaStart? number
// ---@param thetaLength? number
// ---@return ProceduralGeometry
// ---@param radius? number
// ---@param height? number
// ---@param radialSegments? integer
// ---@param heightSegments? integer
// ---@param openEnded? boolean
// ---@param thetaStart? number
// ---@param thetaLength? number
// ---@return ProceduralGeometry
// ---@param radius? number
// ---@param segments? integer
// ---@param thetaStart? number
// ---@param thetaLength? number
// ---@return ProceduralGeometry
// ---@param innerRadius? number
// ---@param outerRadius? number
// ---@param thetaSegments? integer
// ---@param phiSegments? integer
// ---@param thetaStart? number
// ---@param thetaLength? number
// ---@return ProceduralGeometry
// ---@param radius? number
// ---@param tube? number
// ---@param radialSegments? integer
// ---@param tubularSegments? integer
// ---@param arc? number
// ---@return ProceduralGeometry
// ---@param radius? number
// ---@param detail? integer
// ---@return ProceduralGeometry
// ---@param radius? number
// ---@param detail? integer
// ---@return ProceduralGeometry
// ---@param radius? number
// ---@param detail? integer
// ---@return ProceduralGeometry
// ---@param radius? number
// ---@param detail? integer
// ---@return ProceduralGeometry
// ---@param vertices number[]
// ---@param indices integer[]
// ---@param radius? number
// ---@param detail? integer
// ---@return ProceduralGeometry
// ---@param func integer|string Built-in surface: enum index (0=Klein 1=Plane 2=Mobius 3=Mobius3D) or a case-insensitive name
// ---@param slices? integer
// ---@param stacks? integer
// ---@return ProceduralGeometry
// ---@param geometry ProceduralGeometry
// ---@return ProceduralGeometry
// ---@param geometry ProceduralGeometry
// ---@param thresholdAngle? number
// ---@return ProceduralGeometry
// ---@param width? number
// ---@param height? number
// ---@param depth? number
// ---@param widthSegments? integer
// ---@param heightSegments? integer
// ---@param depthSegments? integer
// ---@return ProceduralGeometry
// ---@param radius? number
// ---@param tube? number
// ---@param tubularSegments? integer
// ---@param radialSegments? integer
// ---@param p? integer
// ---@param q? integer
// ---@return ProceduralGeometry
// ---@param points Vector2[]
// ---@param segments? integer
// ---@param phiStart? number
// ---@param phiLength? number
// ---@return ProceduralGeometry
// ---@param points Vector3[]
// ---@param tubularSegments? integer
// ---@param radius? number
// ---@param radialSegments? integer
// ---@param closed? boolean
// ---@return ProceduralGeometry
// ---@param radius? number
// ---@param height? number
// ---@param capSegments? integer
// ---@param radialSegments? integer
// ---@param heightSegments? integer
// ---@return ProceduralGeometry
// ---@param width? number
// ---@param height? number
// ---@param depth? number
// ---@param segments? integer
// ---@param radius? number
// ---@return ProceduralGeometry
// ---@param points Vector3[]
// ---@return ProceduralGeometry
// ---@param sections Vector3[][] Array of cross-sections, each a Lua array of Vector3 (uniform length)
// ---@param closedSections? boolean
// ---@return ProceduralGeometry
// ---@param contour Vector2[]
// ---@return ProceduralGeometry
// ---@param contour Vector2[]
// ---@param depth? number
// ---@return ProceduralGeometry
// ---@param mesh ProceduralGeometry
// ---@param position Vector3
// ---@param orientation Quaternion
// ---@param size Vector3
// ---@return ProceduralGeometry
// ---@param size? number
// ---@param segments? integer
// ---@param bottom? boolean
// ---@param lid? boolean
// ---@param body? boolean
// ---@param fitLid? boolean
// ---@param blinn? boolean
// ---@return ProceduralGeometry
// --- Box with narrow flat chamfers on every edge and corner (chamfer defaults to 0.008 and is clamped to 90% of the
// --- smallest half extent), which gives soft highlights along the edges. UVs are in length units (one UV unit per
// --- meter), so a tiling texture keeps one density on every face; textures meant to cover a whole face once do not
// --- fit. 96 vertices, 44 triangles.
// ---@param width? number
// ---@param height? number
// ---@param depth? number
// ---@param chamfer? number
// ---@return ProceduralGeometry
// --- Concatenate geometries into a new one (three.js mergeGeometries); the inputs are not modified. With useGroups,
// --- entry i becomes material group i - 1, which is sub-geometry i - 1 of ToModel(). Unlike three.js, the inputs may
// --- have different attributes: when any input has vertex colors the others get white ones, and missing UVs become
// --- zero. Returns nil (and logs an error) when triangle and line geometries are mixed.
// ---@param geometries ProceduralGeometry[]
// ---@param useGroups? boolean
// ---@return ProceduralGeometry|nil
// --- Return a copy in which vertices whose position, normal, UV and color all match within tolerance (default 1e-4)
// --- are merged (three.js mergeVertices). Vertices on hard edges differ in normal and stay separate.
// ---@param geometry ProceduralGeometry
// ---@param tolerance? number
// ---@return ProceduralGeometry
// --- Return a copy whose normals are smoothed across faces meeting at less than creaseAngle radians (default pi / 3)
// --- and stay hard above it (three.js toCreasedNormals). The result is non-indexed: three vertices per triangle.
// ---@param geometry ProceduralGeometry
// ---@param creaseAngle? number
// ---@return ProceduralGeometry
export class SourceFacts {
  private constructor() {}
  public static readonly entries: readonly MakerApiEntry[] = [
    {
      source: '.emmylua/ProceduralGeometry.d.lua',
      line: 5,
      kind: 'class',
      owner: '',
      name: 'ProceduralGeometry',
      documentation: '',
      invocation: 'global',
      declaration: 'ProceduralGeometry : RefCounted',
      annotations: [],
    },
    {
      source: '.emmylua/ProceduralGeometry.d.lua',
      line: 6,
      kind: 'value',
      owner: '',
      name: 'ProceduralGeometry',
      documentation: '',
      invocation: 'global',
      declaration: 'ProceduralGeometry = {}',
      annotations: [],
    },
    {
      source: '.emmylua/ProceduralGeometry.d.lua',
      line: 10,
      kind: 'function',
      owner: 'ProceduralGeometry',
      name: 'SetConvertHandedness',
      documentation: '',
      invocation: 'instance',
      declaration: 'ProceduralGeometry:SetConvertHandedness(enable) end',
      annotations: ['@param enable boolean', '@return nil'],
    },
    {
      source: '.emmylua/ProceduralGeometry.d.lua',
      line: 14,
      kind: 'function',
      owner: 'ProceduralGeometry',
      name: 'SetDynamic',
      documentation: '',
      invocation: 'instance',
      declaration: 'ProceduralGeometry:SetDynamic(enable) end',
      annotations: ['@param enable boolean', '@return nil'],
    },
    {
      source: '.emmylua/ProceduralGeometry.d.lua',
      line: 18,
      kind: 'function',
      owner: 'ProceduralGeometry',
      name: 'SetShadowed',
      documentation: '',
      invocation: 'instance',
      declaration: 'ProceduralGeometry:SetShadowed(enable) end',
      annotations: ['@param enable boolean', '@return nil'],
    },
    {
      source: '.emmylua/ProceduralGeometry.d.lua',
      line: 22,
      kind: 'function',
      owner: 'ProceduralGeometry',
      name: 'SetGenerateTangents',
      documentation: '',
      invocation: 'instance',
      declaration: 'ProceduralGeometry:SetGenerateTangents(enable) end',
      annotations: ['@param enable boolean', '@return nil'],
    },
    {
      source: '.emmylua/ProceduralGeometry.d.lua',
      line: 28,
      kind: 'function',
      owner: 'ProceduralGeometry',
      name: 'ApplyMatrix4',
      documentation:
        "Transform by an affine matrix in the geometry's own coordinates (engine axes). Normals stay perpendicular to\nthe surface, and a mirroring matrix (negative determinant) also reverses winding so faces keep facing outward.",
      invocation: 'instance',
      declaration: 'ProceduralGeometry:ApplyMatrix4(matrix) end',
      annotations: ['@param matrix Matrix3x4', '@return ProceduralGeometry'],
    },
    {
      source: '.emmylua/ProceduralGeometry.d.lua',
      line: 33,
      kind: 'function',
      owner: 'ProceduralGeometry',
      name: 'ApplyQuaternion',
      documentation: "Rotate in the geometry's own coordinates (engine axes).",
      invocation: 'instance',
      declaration: 'ProceduralGeometry:ApplyQuaternion(rotation) end',
      annotations: ['@param rotation Quaternion', '@return ProceduralGeometry'],
    },
    {
      source: '.emmylua/ProceduralGeometry.d.lua',
      line: 40,
      kind: 'function',
      owner: 'ProceduralGeometry',
      name: 'Translate',
      documentation: "Translate in the geometry's own coordinates (engine axes).",
      invocation: 'instance',
      declaration: 'ProceduralGeometry:Translate(x, y, z) end',
      annotations: [
        '@param x number',
        '@param y number',
        '@param z number',
        '@return ProceduralGeometry',
      ],
    },
    {
      source: '.emmylua/ProceduralGeometry.d.lua',
      line: 47,
      kind: 'function',
      owner: 'ProceduralGeometry',
      name: 'Scale',
      documentation: "Scale per axis in the geometry's own coordinates (engine axes).",
      invocation: 'instance',
      declaration: 'ProceduralGeometry:Scale(x, y, z) end',
      annotations: [
        '@param x number',
        '@param y number',
        '@param z number',
        '@return ProceduralGeometry',
      ],
    },
    {
      source: '.emmylua/ProceduralGeometry.d.lua',
      line: 54,
      kind: 'function',
      owner: 'ProceduralGeometry',
      name: 'ComputeVertexNormals',
      documentation:
        'Recompute smooth normals from the triangles. By default only vertices shared through the index buffer are\nsmoothed, so a box keeps its hard edges. With weldPositions, all vertices at the same position share one\nnormal: seams close, but hard edges such as box corners get rounded too (ToCreasedNormals() keeps them).',
      invocation: 'instance',
      declaration: 'ProceduralGeometry:ComputeVertexNormals(weldPositions) end',
      annotations: ['@param weldPositions? boolean', '@return ProceduralGeometry'],
    },
    {
      source: '.emmylua/ProceduralGeometry.d.lua',
      line: 63,
      kind: 'function',
      owner: 'ProceduralGeometry',
      name: 'ScaleUVToMeters',
      documentation:
        'Scale the UVs so one UV unit spans `meters` on the surface (default 1), for textures that tile by real size.\nEach UV island scales u and v separately by its average length per UV unit: box faces, cylinder sides and\ncaps, lathe and tube surfaces get UVs in metres; spheres and cones, whose scale varies, get the average. UV\nseams and hard edges keep their islands apart. Uses the current positions, so call it after scaling.\nTangents are refreshed. `meters` must be greater than 0.',
      invocation: 'instance',
      declaration: 'ProceduralGeometry:ScaleUVToMeters(meters) end',
      annotations: ['@param meters? number', '@return ProceduralGeometry'],
    },
    {
      source: '.emmylua/ProceduralGeometry.d.lua',
      line: 71,
      kind: 'function',
      owner: 'ProceduralGeometry',
      name: 'TransformUV',
      documentation:
        'Map every UV to uv * scale + offset, component-wise: for example to place a 0..1 mapping inside a rectangle of\nan atlas texture, or to repeat a texture. Tangents are refreshed; a negative scale component mirrors the\nmapping. No-op without UVs. Every component must be a finite number.',
      invocation: 'instance',
      declaration: 'ProceduralGeometry:TransformUV(scale, offset) end',
      annotations: ['@param scale Vector2', '@param offset? Vector2', '@return ProceduralGeometry'],
    },
    {
      source: '.emmylua/ProceduralGeometry.d.lua',
      line: 75,
      kind: 'function',
      owner: 'ProceduralGeometry',
      name: 'Clone',
      documentation: 'Return a deep copy.',
      invocation: 'instance',
      declaration: 'ProceduralGeometry:Clone() end',
      annotations: ['@return ProceduralGeometry'],
    },
    {
      source: '.emmylua/ProceduralGeometry.d.lua',
      line: 80,
      kind: 'function',
      owner: 'ProceduralGeometry',
      name: 'SetVertexColor',
      documentation: 'Replace every vertex color.',
      invocation: 'instance',
      declaration: 'ProceduralGeometry:SetVertexColor(color) end',
      annotations: ['@param color Color', '@return ProceduralGeometry'],
    },
    {
      source: '.emmylua/ProceduralGeometry.d.lua',
      line: 85,
      kind: 'function',
      owner: 'ProceduralGeometry',
      name: 'MultiplyVertexColor',
      documentation:
        'Multiply every vertex color by color (missing colors start as white), on top of earlier color operations.',
      invocation: 'instance',
      declaration: 'ProceduralGeometry:MultiplyVertexColor(color) end',
      annotations: ['@param color Color', '@return ProceduralGeometry'],
    },
    {
      source: '.emmylua/ProceduralGeometry.d.lua',
      line: 92,
      kind: 'function',
      owner: 'ProceduralGeometry',
      name: 'SetBone',
      documentation:
        'Bind every vertex rigidly to skeleton bone boneIndex (0-based, at most 255) with full weight, replacing an\nearlier binding. Only ToModel(skeleton) uses the binding. MergeGeometries() keeps it and binds the inputs that\nhave none to bone 0.',
      invocation: 'instance',
      declaration: 'ProceduralGeometry:SetBone(boneIndex) end',
      annotations: ['@param boneIndex integer', '@return ProceduralGeometry'],
    },
    {
      source: '.emmylua/ProceduralGeometry.d.lua',
      line: 100,
      kind: 'function',
      owner: 'ProceduralGeometry',
      name: 'ApplyNoiseColor',
      documentation:
        'Multiply vertex RGB by base + range * noise, with noise in [0, 1) sampled at the current vertex positions.\nFields (default): scale (1) noise frequency, a number or a per-axis Vector3 (a zero component ignores that\naxis: Vector3(4, 0, 4) varies only across X and Z); base (0.8) factor where the noise is 0; range (0.2) added\nwhere the noise is 1; seed (0) integer in [0, 4294967295], the same seed always gives the same pattern.',
      invocation: 'instance',
      declaration: 'ProceduralGeometry:ApplyNoiseColor(params) end',
      annotations: [
        '@param params? {scale?: number|Vector3, base?: number, range?: number, seed?: integer}',
        '@return ProceduralGeometry',
      ],
    },
    {
      source: '.emmylua/ProceduralGeometry.d.lua',
      line: 108,
      kind: 'function',
      owner: 'ProceduralGeometry',
      name: 'ApplyGradientColor',
      documentation:
        'Multiply vertex colors by a linear blend from colorFrom to colorTo along axis, at the current vertex positions.\nFields (default): axis (Vector3.UP, normalized); from (0) and to (1) are positions along the axis, that is\ndot(position, axis): at or below from the factor is colorFrom, at or above to it is colorTo; colorFrom and\ncolorTo (both Color.WHITE, so pass at least one of them or nothing changes).',
      invocation: 'instance',
      declaration: 'ProceduralGeometry:ApplyGradientColor(params) end',
      annotations: [
        '@param params? {axis?: Vector3, from?: number, to?: number, colorFrom?: Color, colorTo?: Color}',
        '@return ProceduralGeometry',
      ],
    },
    {
      source: '.emmylua/ProceduralGeometry.d.lua',
      line: 119,
      kind: 'function',
      owner: 'ProceduralGeometry',
      name: 'ApplyGrime',
      documentation:
        'Multiply vertex RGB by a grime pattern computed from the current vertex positions and normals: call it on the\nassembled prop in its own coordinates, with the ground at y = 0. Fields (default): strength (1) 0 = no effect,\n1 = full effect; seed (0) integer pattern seed; largeScale (1.9) and largeAmount (0.18) frequency and darkening\nof the large blotches; smallScale (9) and smallAmount (0.08) the same for fine speckles; upFacingAmount (0.24)\nextra darkening that grows from up-facing to down-facing faces; groundHeight (0.2) height of the dirt band above\ny = 0 (<= 0 disables it); groundDarken (0.42) darkening at y = 0; groundTint (Color(1, 0.95, 0.88)) color\nmultiplier reached at y = 0, which warms the band.',
      invocation: 'instance',
      declaration: 'ProceduralGeometry:ApplyGrime(params) end',
      annotations: [
        '@param params? {strength?: number, seed?: integer, largeScale?: number, largeAmount?: number, smallScale?: number, smallAmount?: number, upFacingAmount?: number, groundHeight?: number, groundDarken?: number, groundTint?: Color}',
        '@return ProceduralGeometry',
      ],
    },
    {
      source: '.emmylua/ProceduralGeometry.d.lua',
      line: 127,
      kind: 'function',
      owner: 'ProceduralGeometry',
      name: 'Deform',
      documentation:
        "Move every vertex through fn(x, y, z), which returns the new position as x, y, z or as a Vector3. Positions are\nin the geometry's own coordinates (engine axes). One Lua call per vertex: keep it to parts with a few hundred\nvertices, and do not edit or delete this geometry inside fn. Tangents and the bounding box are refreshed\nafterwards; normals are not, so call ComputeVertexNormals() when the shape changes noticeably.",
      invocation: 'instance',
      declaration: 'ProceduralGeometry:Deform(fn) end',
      annotations: [
        '@param fn fun(x: number, y: number, z: number): number|Vector3, number?, number?',
        '@return ProceduralGeometry',
      ],
    },
    {
      source: '.emmylua/ProceduralGeometry.d.lua',
      line: 135,
      kind: 'function',
      owner: 'ProceduralGeometry',
      name: 'ToModel',
      documentation:
        'Build a Model. With a skeleton the model is skinned for an AnimatedModel: it carries the bone bindings (see\nSetBone(); unbound vertices use bone 0) and a copy of the skeleton whose bones get bounding boxes around their\nvertices, which AnimatedModel culls with. Returns nil, logging an error, when the skeleton is empty or has\nmore than 256 bones, or a bound bone index is out of its range.',
      invocation: 'instance',
      declaration: 'ProceduralGeometry:ToModel(skeleton) end',
      annotations: ['@param skeleton? Skeleton', '@return Model'],
    },
    {
      source: '.emmylua/ProceduralGeometry.d.lua',
      line: 139,
      kind: 'function',
      owner: 'ProceduralGeometry',
      name: 'FillCustomGeometry',
      documentation: '',
      invocation: 'instance',
      declaration: 'ProceduralGeometry:FillCustomGeometry(geometry) end',
      annotations: ['@param geometry CustomGeometry', '@return boolean'],
    },
    {
      source: '.emmylua/ProceduralGeometry.d.lua',
      line: 142,
      kind: 'function',
      owner: 'ProceduralGeometry',
      name: 'GetVertexCount',
      documentation: '',
      invocation: 'instance',
      declaration: 'ProceduralGeometry:GetVertexCount() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/ProceduralGeometry.d.lua',
      line: 145,
      kind: 'function',
      owner: 'ProceduralGeometry',
      name: 'GetIndexCount',
      documentation: '',
      invocation: 'instance',
      declaration: 'ProceduralGeometry:GetIndexCount() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/ProceduralGeometry.d.lua',
      line: 148,
      kind: 'function',
      owner: 'ProceduralGeometry',
      name: 'GetGroupCount',
      documentation: '',
      invocation: 'instance',
      declaration: 'ProceduralGeometry:GetGroupCount() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/ProceduralGeometry.d.lua',
      line: 152,
      kind: 'function',
      owner: 'ProceduralGeometry',
      name: 'GetBoundingBox',
      documentation: 'Bounding box in engine space (matches the Model produced by ToModel()).',
      invocation: 'instance',
      declaration: 'ProceduralGeometry:GetBoundingBox() end',
      annotations: ['@return BoundingBox'],
    },
    {
      source: '.emmylua/ProceduralGeometry.d.lua',
      line: 156,
      kind: 'function',
      owner: 'ProceduralGeometry',
      name: 'IsBaked',
      documentation: 'Whether the data has been baked into engine space by an edit or merge.',
      invocation: 'instance',
      declaration: 'ProceduralGeometry:IsBaked() end',
      annotations: ['@return boolean'],
    },
    {
      source: '.emmylua/ProceduralGeometry.d.lua',
      line: 165,
      kind: 'function',
      owner: '',
      name: 'PlaneGeometry',
      documentation: '',
      invocation: 'global',
      declaration: 'PlaneGeometry(width, height, widthSegments, heightSegments) end',
      annotations: [
        '@param width? number',
        '@param height? number',
        '@param widthSegments? integer',
        '@param heightSegments? integer',
        '@return ProceduralGeometry',
      ],
    },
    {
      source: '.emmylua/ProceduralGeometry.d.lua',
      line: 174,
      kind: 'function',
      owner: '',
      name: 'BoxGeometry',
      documentation: '',
      invocation: 'global',
      declaration:
        'BoxGeometry(width, height, depth, widthSegments, heightSegments, depthSegments) end',
      annotations: [
        '@param width? number',
        '@param height? number',
        '@param depth? number',
        '@param widthSegments? integer',
        '@param heightSegments? integer',
        '@param depthSegments? integer',
        '@return ProceduralGeometry',
      ],
    },
    {
      source: '.emmylua/ProceduralGeometry.d.lua',
      line: 184,
      kind: 'function',
      owner: '',
      name: 'SphereGeometry',
      documentation: '',
      invocation: 'global',
      declaration:
        'SphereGeometry(radius, widthSegments, heightSegments, phiStart, phiLength, thetaStart, thetaLength) end',
      annotations: [
        '@param radius? number',
        '@param widthSegments? integer',
        '@param heightSegments? integer',
        '@param phiStart? number',
        '@param phiLength? number',
        '@param thetaStart? number',
        '@param thetaLength? number',
        '@return ProceduralGeometry',
      ],
    },
    {
      source: '.emmylua/ProceduralGeometry.d.lua',
      line: 195,
      kind: 'function',
      owner: '',
      name: 'CylinderGeometry',
      documentation: '',
      invocation: 'global',
      declaration:
        'CylinderGeometry(radiusTop, radiusBottom, height, radialSegments, heightSegments, openEnded, thetaStart, thetaLength) end',
      annotations: [
        '@param radiusTop? number',
        '@param radiusBottom? number',
        '@param height? number',
        '@param radialSegments? integer',
        '@param heightSegments? integer',
        '@param openEnded? boolean',
        '@param thetaStart? number',
        '@param thetaLength? number',
        '@return ProceduralGeometry',
      ],
    },
    {
      source: '.emmylua/ProceduralGeometry.d.lua',
      line: 205,
      kind: 'function',
      owner: '',
      name: 'ConeGeometry',
      documentation: '',
      invocation: 'global',
      declaration:
        'ConeGeometry(radius, height, radialSegments, heightSegments, openEnded, thetaStart, thetaLength) end',
      annotations: [
        '@param radius? number',
        '@param height? number',
        '@param radialSegments? integer',
        '@param heightSegments? integer',
        '@param openEnded? boolean',
        '@param thetaStart? number',
        '@param thetaLength? number',
        '@return ProceduralGeometry',
      ],
    },
    {
      source: '.emmylua/ProceduralGeometry.d.lua',
      line: 212,
      kind: 'function',
      owner: '',
      name: 'CircleGeometry',
      documentation: '',
      invocation: 'global',
      declaration: 'CircleGeometry(radius, segments, thetaStart, thetaLength) end',
      annotations: [
        '@param radius? number',
        '@param segments? integer',
        '@param thetaStart? number',
        '@param thetaLength? number',
        '@return ProceduralGeometry',
      ],
    },
    {
      source: '.emmylua/ProceduralGeometry.d.lua',
      line: 221,
      kind: 'function',
      owner: '',
      name: 'RingGeometry',
      documentation: '',
      invocation: 'global',
      declaration:
        'RingGeometry(innerRadius, outerRadius, thetaSegments, phiSegments, thetaStart, thetaLength) end',
      annotations: [
        '@param innerRadius? number',
        '@param outerRadius? number',
        '@param thetaSegments? integer',
        '@param phiSegments? integer',
        '@param thetaStart? number',
        '@param thetaLength? number',
        '@return ProceduralGeometry',
      ],
    },
    {
      source: '.emmylua/ProceduralGeometry.d.lua',
      line: 229,
      kind: 'function',
      owner: '',
      name: 'TorusGeometry',
      documentation: '',
      invocation: 'global',
      declaration: 'TorusGeometry(radius, tube, radialSegments, tubularSegments, arc) end',
      annotations: [
        '@param radius? number',
        '@param tube? number',
        '@param radialSegments? integer',
        '@param tubularSegments? integer',
        '@param arc? number',
        '@return ProceduralGeometry',
      ],
    },
    {
      source: '.emmylua/ProceduralGeometry.d.lua',
      line: 234,
      kind: 'function',
      owner: '',
      name: 'TetrahedronGeometry',
      documentation: '',
      invocation: 'global',
      declaration: 'TetrahedronGeometry(radius, detail) end',
      annotations: [
        '@param radius? number',
        '@param detail? integer',
        '@return ProceduralGeometry',
      ],
    },
    {
      source: '.emmylua/ProceduralGeometry.d.lua',
      line: 239,
      kind: 'function',
      owner: '',
      name: 'OctahedronGeometry',
      documentation: '',
      invocation: 'global',
      declaration: 'OctahedronGeometry(radius, detail) end',
      annotations: [
        '@param radius? number',
        '@param detail? integer',
        '@return ProceduralGeometry',
      ],
    },
    {
      source: '.emmylua/ProceduralGeometry.d.lua',
      line: 244,
      kind: 'function',
      owner: '',
      name: 'IcosahedronGeometry',
      documentation: '',
      invocation: 'global',
      declaration: 'IcosahedronGeometry(radius, detail) end',
      annotations: [
        '@param radius? number',
        '@param detail? integer',
        '@return ProceduralGeometry',
      ],
    },
    {
      source: '.emmylua/ProceduralGeometry.d.lua',
      line: 249,
      kind: 'function',
      owner: '',
      name: 'DodecahedronGeometry',
      documentation: '',
      invocation: 'global',
      declaration: 'DodecahedronGeometry(radius, detail) end',
      annotations: [
        '@param radius? number',
        '@param detail? integer',
        '@return ProceduralGeometry',
      ],
    },
    {
      source: '.emmylua/ProceduralGeometry.d.lua',
      line: 256,
      kind: 'function',
      owner: '',
      name: 'PolyhedronGeometry',
      documentation: '',
      invocation: 'global',
      declaration: 'PolyhedronGeometry(vertices, indices, radius, detail) end',
      annotations: [
        '@param vertices number[]',
        '@param indices integer[]',
        '@param radius? number',
        '@param detail? integer',
        '@return ProceduralGeometry',
      ],
    },
    {
      source: '.emmylua/ProceduralGeometry.d.lua',
      line: 262,
      kind: 'function',
      owner: '',
      name: 'ParametricGeometry',
      documentation: '',
      invocation: 'global',
      declaration: 'ParametricGeometry(func, slices, stacks) end',
      annotations: [
        '@param func integer|string Built-in surface: enum index (0=Klein 1=Plane 2=Mobius 3=Mobius3D) or a case-insensitive name',
        '@param slices? integer',
        '@param stacks? integer',
        '@return ProceduralGeometry',
      ],
    },
    {
      source: '.emmylua/ProceduralGeometry.d.lua',
      line: 266,
      kind: 'function',
      owner: '',
      name: 'WireframeGeometry',
      documentation: '',
      invocation: 'global',
      declaration: 'WireframeGeometry(geometry) end',
      annotations: ['@param geometry ProceduralGeometry', '@return ProceduralGeometry'],
    },
    {
      source: '.emmylua/ProceduralGeometry.d.lua',
      line: 271,
      kind: 'function',
      owner: '',
      name: 'EdgesGeometry',
      documentation: '',
      invocation: 'global',
      declaration: 'EdgesGeometry(geometry, thresholdAngle) end',
      annotations: [
        '@param geometry ProceduralGeometry',
        '@param thresholdAngle? number',
        '@return ProceduralGeometry',
      ],
    },
    {
      source: '.emmylua/ProceduralGeometry.d.lua',
      line: 280,
      kind: 'function',
      owner: '',
      name: 'BoxLineGeometry',
      documentation: '',
      invocation: 'global',
      declaration:
        'BoxLineGeometry(width, height, depth, widthSegments, heightSegments, depthSegments) end',
      annotations: [
        '@param width? number',
        '@param height? number',
        '@param depth? number',
        '@param widthSegments? integer',
        '@param heightSegments? integer',
        '@param depthSegments? integer',
        '@return ProceduralGeometry',
      ],
    },
    {
      source: '.emmylua/ProceduralGeometry.d.lua',
      line: 289,
      kind: 'function',
      owner: '',
      name: 'TorusKnotGeometry',
      documentation: '',
      invocation: 'global',
      declaration: 'TorusKnotGeometry(radius, tube, tubularSegments, radialSegments, p, q) end',
      annotations: [
        '@param radius? number',
        '@param tube? number',
        '@param tubularSegments? integer',
        '@param radialSegments? integer',
        '@param p? integer',
        '@param q? integer',
        '@return ProceduralGeometry',
      ],
    },
    {
      source: '.emmylua/ProceduralGeometry.d.lua',
      line: 296,
      kind: 'function',
      owner: '',
      name: 'LatheGeometry',
      documentation: '',
      invocation: 'global',
      declaration: 'LatheGeometry(points, segments, phiStart, phiLength) end',
      annotations: [
        '@param points Vector2[]',
        '@param segments? integer',
        '@param phiStart? number',
        '@param phiLength? number',
        '@return ProceduralGeometry',
      ],
    },
    {
      source: '.emmylua/ProceduralGeometry.d.lua',
      line: 304,
      kind: 'function',
      owner: '',
      name: 'TubeGeometry',
      documentation: '',
      invocation: 'global',
      declaration: 'TubeGeometry(points, tubularSegments, radius, radialSegments, closed) end',
      annotations: [
        '@param points Vector3[]',
        '@param tubularSegments? integer',
        '@param radius? number',
        '@param radialSegments? integer',
        '@param closed? boolean',
        '@return ProceduralGeometry',
      ],
    },
    {
      source: '.emmylua/ProceduralGeometry.d.lua',
      line: 312,
      kind: 'function',
      owner: '',
      name: 'CapsuleGeometry',
      documentation: '',
      invocation: 'global',
      declaration:
        'CapsuleGeometry(radius, height, capSegments, radialSegments, heightSegments) end',
      annotations: [
        '@param radius? number',
        '@param height? number',
        '@param capSegments? integer',
        '@param radialSegments? integer',
        '@param heightSegments? integer',
        '@return ProceduralGeometry',
      ],
    },
    {
      source: '.emmylua/ProceduralGeometry.d.lua',
      line: 320,
      kind: 'function',
      owner: '',
      name: 'RoundedBoxGeometry',
      documentation: '',
      invocation: 'global',
      declaration: 'RoundedBoxGeometry(width, height, depth, segments, radius) end',
      annotations: [
        '@param width? number',
        '@param height? number',
        '@param depth? number',
        '@param segments? integer',
        '@param radius? number',
        '@return ProceduralGeometry',
      ],
    },
    {
      source: '.emmylua/ProceduralGeometry.d.lua',
      line: 324,
      kind: 'function',
      owner: '',
      name: 'ConvexGeometry',
      documentation: '',
      invocation: 'global',
      declaration: 'ConvexGeometry(points) end',
      annotations: ['@param points Vector3[]', '@return ProceduralGeometry'],
    },
    {
      source: '.emmylua/ProceduralGeometry.d.lua',
      line: 329,
      kind: 'function',
      owner: '',
      name: 'LoftGeometry',
      documentation: '',
      invocation: 'global',
      declaration: 'LoftGeometry(sections, closedSections) end',
      annotations: [
        '@param sections Vector3[][] Array of cross-sections, each a Lua array of Vector3 (uniform length)',
        '@param closedSections? boolean',
        '@return ProceduralGeometry',
      ],
    },
    {
      source: '.emmylua/ProceduralGeometry.d.lua',
      line: 333,
      kind: 'function',
      owner: '',
      name: 'ShapeGeometry',
      documentation: '',
      invocation: 'global',
      declaration: 'ShapeGeometry(contour) end',
      annotations: ['@param contour Vector2[]', '@return ProceduralGeometry'],
    },
    {
      source: '.emmylua/ProceduralGeometry.d.lua',
      line: 338,
      kind: 'function',
      owner: '',
      name: 'ExtrudeGeometry',
      documentation: '',
      invocation: 'global',
      declaration: 'ExtrudeGeometry(contour, depth) end',
      annotations: [
        '@param contour Vector2[]',
        '@param depth? number',
        '@return ProceduralGeometry',
      ],
    },
    {
      source: '.emmylua/ProceduralGeometry.d.lua',
      line: 345,
      kind: 'function',
      owner: '',
      name: 'DecalGeometry',
      documentation: '',
      invocation: 'global',
      declaration: 'DecalGeometry(mesh, position, orientation, size) end',
      annotations: [
        '@param mesh ProceduralGeometry',
        '@param position Vector3',
        '@param orientation Quaternion',
        '@param size Vector3',
        '@return ProceduralGeometry',
      ],
    },
    {
      source: '.emmylua/ProceduralGeometry.d.lua',
      line: 355,
      kind: 'function',
      owner: '',
      name: 'TeapotGeometry',
      documentation: '',
      invocation: 'global',
      declaration: 'TeapotGeometry(size, segments, bottom, lid, body, fitLid, blinn) end',
      annotations: [
        '@param size? number',
        '@param segments? integer',
        '@param bottom? boolean',
        '@param lid? boolean',
        '@param body? boolean',
        '@param fitLid? boolean',
        '@param blinn? boolean',
        '@return ProceduralGeometry',
      ],
    },
    {
      source: '.emmylua/ProceduralGeometry.d.lua',
      line: 366,
      kind: 'function',
      owner: '',
      name: 'ChamferBoxGeometry',
      documentation:
        'Box with narrow flat chamfers on every edge and corner (chamfer defaults to 0.008 and is clamped to 90% of the\nsmallest half extent), which gives soft highlights along the edges. UVs are in length units (one UV unit per\nmeter), so a tiling texture keeps one density on every face; textures meant to cover a whole face once do not\nfit. 96 vertices, 44 triangles.',
      invocation: 'global',
      declaration: 'ChamferBoxGeometry(width, height, depth, chamfer) end',
      annotations: [
        '@param width? number',
        '@param height? number',
        '@param depth? number',
        '@param chamfer? number',
        '@return ProceduralGeometry',
      ],
    },
    {
      source: '.emmylua/ProceduralGeometry.d.lua',
      line: 375,
      kind: 'function',
      owner: '',
      name: 'MergeGeometries',
      documentation:
        'Concatenate geometries into a new one (three.js mergeGeometries); the inputs are not modified. With useGroups,\nentry i becomes material group i - 1, which is sub-geometry i - 1 of ToModel(). Unlike three.js, the inputs may\nhave different attributes: when any input has vertex colors the others get white ones, and missing UVs become\nzero. Returns nil (and logs an error) when triangle and line geometries are mixed.',
      invocation: 'global',
      declaration: 'MergeGeometries(geometries, useGroups) end',
      annotations: [
        '@param geometries ProceduralGeometry[]',
        '@param useGroups? boolean',
        '@return ProceduralGeometry|nil',
      ],
    },
    {
      source: '.emmylua/ProceduralGeometry.d.lua',
      line: 382,
      kind: 'function',
      owner: '',
      name: 'MergeVertices',
      documentation:
        'Return a copy in which vertices whose position, normal, UV and color all match within tolerance (default 1e-4)\nare merged (three.js mergeVertices). Vertices on hard edges differ in normal and stay separate.',
      invocation: 'global',
      declaration: 'MergeVertices(geometry, tolerance) end',
      annotations: [
        '@param geometry ProceduralGeometry',
        '@param tolerance? number',
        '@return ProceduralGeometry',
      ],
    },
    {
      source: '.emmylua/ProceduralGeometry.d.lua',
      line: 389,
      kind: 'function',
      owner: '',
      name: 'ToCreasedNormals',
      documentation:
        'Return a copy whose normals are smoothed across faces meeting at less than creaseAngle radians (default pi / 3)\nand stay hard above it (three.js toCreasedNormals). The result is non-indexed: three vertices per triangle.',
      invocation: 'global',
      declaration: 'ToCreasedNormals(geometry, creaseAngle) end',
      annotations: [
        '@param geometry ProceduralGeometry',
        '@param creaseAngle? number',
        '@return ProceduralGeometry',
      ],
    },
  ]
}
