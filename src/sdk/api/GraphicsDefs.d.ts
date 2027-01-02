/** @noSelf */
declare module 'maker/internal' {
  /** PrimitiveType enum values */
  type PrimitiveType = number
  const TRIANGLE_LIST: PrimitiveType
  const LINE_LIST: PrimitiveType
  const POINT_LIST: PrimitiveType
  const TRIANGLE_STRIP: PrimitiveType
  const LINE_STRIP: PrimitiveType
  const TRIANGLE_FAN: PrimitiveType
  /** GeometryType enum values */
  type GeometryType = number
  const GEOM_STATIC: GeometryType
  const GEOM_SKINNED: GeometryType
  const GEOM_INSTANCED: GeometryType
  const GEOM_BILLBOARD: GeometryType
  const GEOM_STATIC_NOINSTANCING: GeometryType
  const MAX_GEOMETRYTYPES: GeometryType
  /** BlendMode enum values */
  type BlendMode = number
  const BLEND_REPLACE: BlendMode
  const BLEND_ADD: BlendMode
  const BLEND_MULTIPLY: BlendMode
  const BLEND_ALPHA: BlendMode
  const BLEND_ADDALPHA: BlendMode
  const BLEND_PREMULALPHA: BlendMode
  const BLEND_INVDESTALPHA: BlendMode
  const BLEND_SUBTRACT: BlendMode
  const BLEND_SUBTRACTALPHA: BlendMode
  const MAX_BLENDMODES: BlendMode
  /** CompareMode enum values */
  type CompareMode = number
  const CMP_ALWAYS: CompareMode
  const CMP_EQUAL: CompareMode
  const CMP_NOTEQUAL: CompareMode
  const CMP_LESS: CompareMode
  const CMP_LESSEQUAL: CompareMode
  const CMP_GREATER: CompareMode
  const CMP_GREATEREQUAL: CompareMode
  const MAX_COMPAREMODES: CompareMode
  /** CullMode enum values */
  type CullMode = number
  const CULL_NONE: CullMode
  const CULL_CCW: CullMode
  const CULL_CW: CullMode
  const MAX_CULLMODES: CullMode
  /** FillMode enum values */
  type FillMode = number
  const FILL_SOLID: FillMode
  const FILL_WIREFRAME: FillMode
  const FILL_POINT: FillMode
  /** StencilOp enum values */
  type StencilOp = number
  const OP_KEEP: StencilOp
  const OP_ZERO: StencilOp
  const OP_REF: StencilOp
  const OP_INCR: StencilOp
  const OP_DECR: StencilOp
  /** LockState enum values */
  type LockState = number
  const LOCK_NONE: LockState
  const LOCK_HARDWARE: LockState
  const LOCK_SHADOW: LockState
  const LOCK_SCRATCH: LockState
  /** LegacyVertexElement enum values */
  type LegacyVertexElement = number
  const ELEMENT_POSITION: LegacyVertexElement
  const ELEMENT_NORMAL: LegacyVertexElement
  const ELEMENT_COLOR: LegacyVertexElement
  const ELEMENT_TEXCOORD1: LegacyVertexElement
  const ELEMENT_TEXCOORD2: LegacyVertexElement
  const ELEMENT_CUBETEXCOORD1: LegacyVertexElement
  const ELEMENT_CUBETEXCOORD2: LegacyVertexElement
  const ELEMENT_TANGENT: LegacyVertexElement
  const ELEMENT_BLENDWEIGHTS: LegacyVertexElement
  const ELEMENT_BLENDINDICES: LegacyVertexElement
  const ELEMENT_INSTANCEMATRIX1: LegacyVertexElement
  const ELEMENT_INSTANCEMATRIX2: LegacyVertexElement
  const ELEMENT_INSTANCEMATRIX3: LegacyVertexElement
  const ELEMENT_OBJECTINDEX: LegacyVertexElement
  const MAX_LEGACY_VERTEX_ELEMENTS: LegacyVertexElement
  /** VertexElementType enum values */
  type VertexElementType = number
  const TYPE_INT: VertexElementType
  const TYPE_FLOAT: VertexElementType
  const TYPE_VECTOR2: VertexElementType
  const TYPE_VECTOR3: VertexElementType
  const TYPE_VECTOR4: VertexElementType
  const TYPE_UBYTE4: VertexElementType
  const TYPE_UBYTE4_NORM: VertexElementType
  const MAX_VERTEX_ELEMENT_TYPES: VertexElementType
  /** VertexElementSemantic enum values */
  type VertexElementSemantic = number
  const SEM_POSITION: VertexElementSemantic
  const SEM_NORMAL: VertexElementSemantic
  const SEM_BINORMAL: VertexElementSemantic
  const SEM_TANGENT: VertexElementSemantic
  const SEM_TEXCOORD: VertexElementSemantic
  const SEM_COLOR: VertexElementSemantic
  const SEM_BLENDWEIGHTS: VertexElementSemantic
  const SEM_BLENDINDICES: VertexElementSemantic
  const SEM_OBJECTINDEX: VertexElementSemantic
  const MAX_VERTEX_ELEMENT_SEMANTICS: VertexElementSemantic
  /** TextureFilterMode enum values */
  type TextureFilterMode = number
  const FILTER_NEAREST: TextureFilterMode
  const FILTER_BILINEAR: TextureFilterMode
  const FILTER_TRILINEAR: TextureFilterMode
  const FILTER_ANISOTROPIC: TextureFilterMode
  const FILTER_NEAREST_ANISOTROPIC: TextureFilterMode
  const FILTER_DEFAULT: TextureFilterMode
  const MAX_FILTERMODES: TextureFilterMode
  /** TextureAddressMode enum values */
  type TextureAddressMode = number
  const ADDRESS_WRAP: TextureAddressMode
  const ADDRESS_MIRROR: TextureAddressMode
  const ADDRESS_CLAMP: TextureAddressMode
  const ADDRESS_BORDER: TextureAddressMode
  const MAX_ADDRESSMODES: TextureAddressMode
  /** TextureCoordinate enum values */
  type TextureCoordinate = number
  const COORD_U: TextureCoordinate
  const COORD_V: TextureCoordinate
  const COORD_W: TextureCoordinate
  const MAX_COORDS: TextureCoordinate
  /** TextureUsage enum values */
  type TextureUsage = number
  const TEXTURE_STATIC: TextureUsage
  const TEXTURE_DYNAMIC: TextureUsage
  const TEXTURE_RENDERTARGET: TextureUsage
  const TEXTURE_DEPTHSTENCIL: TextureUsage
  /** CubeMapFace enum values */
  type CubeMapFace = number
  const FACE_POSITIVE_X: CubeMapFace
  const FACE_NEGATIVE_X: CubeMapFace
  const FACE_POSITIVE_Y: CubeMapFace
  const FACE_NEGATIVE_Y: CubeMapFace
  const FACE_POSITIVE_Z: CubeMapFace
  const FACE_NEGATIVE_Z: CubeMapFace
  const MAX_CUBEMAP_FACES: CubeMapFace
  /** RenderSurfaceUpdateMode enum values */
  type RenderSurfaceUpdateMode = number
  const SURFACE_MANUALUPDATE: RenderSurfaceUpdateMode
  const SURFACE_UPDATEVISIBLE: RenderSurfaceUpdateMode
  const SURFACE_UPDATEALWAYS: RenderSurfaceUpdateMode
  /** ShaderType enum values */
  type ShaderType = number
  const VS: ShaderType
  const PS: ShaderType
  /** BuiltinTexture enum values */
  type BuiltinTexture = number
  const BUILTIN_TEXTURE_NONE: BuiltinTexture
  const BUILTIN_TEXTURE_ENVIRONMENT_BRDF: BuiltinTexture
  const BUILTIN_TEXTURE_VOXEL_PALETTE_REPLICATED: BuiltinTexture
  const BUILTIN_TEXTURE_VOXEL_PALETTE_LOCAL: BuiltinTexture
  /** TextureUnit enum values */
  type TextureUnit = number
  const TU_DIFFUSE: TextureUnit
  const TU_ALBEDOBUFFER: TextureUnit
  const TU_NORMAL: TextureUnit
  const TU_NORMALBUFFER: TextureUnit
  const TU_SPECULAR: TextureUnit
  const TU_EMISSIVE: TextureUnit
  const TU_ENVIRONMENT: TextureUnit
  /** FaceCameraMode enum values */
  type FaceCameraMode = number
  const FC_NONE: FaceCameraMode
  const FC_ROTATE_XYZ: FaceCameraMode
  const FC_ROTATE_Y: FaceCameraMode
  const FC_LOOKAT_XYZ: FaceCameraMode
  const FC_LOOKAT_Y: FaceCameraMode
  const FC_LOOKAT_MIXED: FaceCameraMode
  const FC_DIRECTION: FaceCameraMode
  /** ShadowQuality enum values */
  type ShadowQuality = number
  const SHADOWQUALITY_SIMPLE_16BIT: ShadowQuality
  const SHADOWQUALITY_SIMPLE_24BIT: ShadowQuality
  const SHADOWQUALITY_PCF_16BIT: ShadowQuality
  const SHADOWQUALITY_PCF_24BIT: ShadowQuality
  const SHADOWQUALITY_VSM: ShadowQuality
  const SHADOWQUALITY_BLUR_VSM: ShadowQuality
  /** ShadowCascadeLayout enum values */
  type ShadowCascadeLayout = number
  const SHADOW_CASCADE_DESKTOP: ShadowCascadeLayout
  const SHADOW_CASCADE_MOBILE: ShadowCascadeLayout
  /** VolumetricFogQuality enum values */
  type VolumetricFogQuality = number
  const VOLUMETRIC_FOG_QUALITY_LOW: VolumetricFogQuality
  const VOLUMETRIC_FOG_QUALITY_HIGH: VolumetricFogQuality
  const VOLUMETRIC_FOG_QUALITY_ULTRA: VolumetricFogQuality
  /** MaterialQuality enum values */
  type MaterialQuality = number
  const QUALITY_LOW: MaterialQuality
  const QUALITY_MEDIUM: MaterialQuality
  const QUALITY_HIGH: MaterialQuality
  const QUALITY_MAX: MaterialQuality
  /** ClearTarget enum values */
  type ClearTarget = number
  const CLEAR_COLOR: ClearTarget
  const CLEAR_DEPTH: ClearTarget
  const CLEAR_STENCIL: ClearTarget
  /** VertexMask enum values */
  type VertexMask = number
  const MASK_NONE: VertexMask
  const MASK_POSITION: VertexMask
  const MASK_NORMAL: VertexMask
  const MASK_COLOR: VertexMask
  const MASK_TEXCOORD1: VertexMask
  const MASK_TEXCOORD2: VertexMask
  const MASK_CUBETEXCOORD1: VertexMask
  const MASK_CUBETEXCOORD2: VertexMask
  const MASK_TANGENT: VertexMask
  const MASK_BLENDWEIGHTS: VertexMask
  const MASK_BLENDINDICES: VertexMask
  const MASK_INSTANCEMATRIX1: VertexMask
  const MASK_INSTANCEMATRIX2: VertexMask
  const MASK_INSTANCEMATRIX3: VertexMask
  const MASK_OBJECTINDEX: VertexMask
  interface VertexElement {
    type: VertexElementType
    semantic: VertexElementSemantic
    /** unsigned char */
    index: number
    perInstance: boolean
    offset: number
  }
  const VertexElement: {
    /** @luaParameterTypes VertexElementType,VertexElementSemantic,number,boolean */
    (
      type: VertexElementType,
      semantic: VertexElementSemantic,
      index?: number,
      perInstance?: boolean,
    ): VertexElement
    (): VertexElement
    /**
     * @luaParameterTypes VertexElementType,VertexElementSemantic,number,boolean
     * @noSelf
     */
    'new'(
      type: VertexElementType,
      semantic: VertexElementSemantic,
      index?: number,
      perInstance?: boolean,
    ): VertexElement
    /** @noSelf */
    'new'(): VertexElement
  }
  const MAX_MATERIAL_TEXTURE_UNITS: number
}
