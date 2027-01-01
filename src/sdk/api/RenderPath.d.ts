/** @noSelf */
declare module 'maker/internal' {
  /** RenderCommandType enum values */
  type RenderCommandType = number
  const CMD_NONE: RenderCommandType
  const CMD_CLEAR: RenderCommandType
  const CMD_SCENEPASS: RenderCommandType
  const CMD_QUAD: RenderCommandType
  const CMD_FORWARDLIGHTS: RenderCommandType
  const CMD_LIGHTVOLUMES: RenderCommandType
  const CMD_RENDERUI: RenderCommandType
  const CMD_SENDEVENT: RenderCommandType
  const CMD_GBUFFERPOSTPROCESS: RenderCommandType
  const CMD_VOLUMETRIC_CLOUD: RenderCommandType
  const CMD_VOLUMETRIC_CLOUD_SHADOW: RenderCommandType
  const CMD_VOLUMETRIC_CLOUD_TEMPORAL: RenderCommandType
  const CMD_VOLUMETRIC_CLOUD_SKY_AO: RenderCommandType
  const CMD_SKY_ATMOSPHERE: RenderCommandType
  const CMD_SKY_ATMOSPHERE_VIEW: RenderCommandType
  const CMD_LIGHT_FUNCTION: RenderCommandType
  const CMD_VOLUMETRIC_CLOUD_COMPOSE: RenderCommandType
  /** RenderCommandSortMode enum values */
  type RenderCommandSortMode = number
  const SORT_FRONTTOBACK: RenderCommandSortMode
  const SORT_BACKTOFRONT: RenderCommandSortMode
  /** RenderCommandRole enum values */
  type RenderCommandRole = number
  const RP_ROLE_NONE: RenderCommandRole
  const RP_ROLE_TAA_RESOLVE: RenderCommandRole
  const RP_ROLE_CAMERA_MOTION: RenderCommandRole
  const RP_ROLE_OBJECT_MOTION: RenderCommandRole
  const RP_ROLE_COMPUTE_SSAO: RenderCommandRole
  const RP_ROLE_VDM_DEPTH: RenderCommandRole
  const RP_ROLE_GBUFFER: RenderCommandRole
  const RP_ROLE_SCENE_DEPTH_HISTORY: RenderCommandRole
  const RP_ROLE_WATERLINE: RenderCommandRole
  const RP_ROLE_REFLECTION_HISTORY: RenderCommandRole
  /** TemporalShadowContract enum values */
  type TemporalShadowContract = number
  const TEMPORAL_SHADOW_CONTRACT_NONE: TemporalShadowContract
  const TEMPORAL_SHADOW_CONTRACT_DEFERRED_V1: TemporalShadowContract
  /** RenderPathInputType enum values */
  type RenderPathInputType = number
  const RP_INPUT_TEXTURE: RenderPathInputType
  const RP_INPUT_TEXTURE2D: RenderPathInputType
  const RP_INPUT_TEXTURE3D: RenderPathInputType
  const RP_INPUT_TEXTURECUBE: RenderPathInputType
  const RP_INPUT_TEXTURE2DARRAY: RenderPathInputType
  /** RenderTargetSizeMode enum values */
  type RenderTargetSizeMode = number
  const SIZE_ABSOLUTE: RenderTargetSizeMode
  const SIZE_VIEWPORTDIVISOR: RenderTargetSizeMode
  const SIZE_VIEWPORTMULTIPLIER: RenderTargetSizeMode
  interface RenderTargetInfo {
    name: string
    tag: string
    format: number
    size: Vector2
    sizeMode: RenderTargetSizeMode
    multiSample: number
    autoResolve: boolean
    enabled: boolean
    cubemap: boolean
    filtered: boolean
    sRGB: boolean
    persistent: boolean
    roundUpSize: boolean
    Load(element: XMLElement): LuaMultiReturn<[undefined]>
  }
  const RenderTargetInfo: {
    (): RenderTargetInfo
    /** @noSelf */
    'new'(): RenderTargetInfo
  }
  interface RenderPathCommand {
    tag: string
    type: RenderCommandType
    role: RenderCommandRole
    temporalShadowContract: TemporalShadowContract
    resolveDepth: boolean
    sortMode: RenderCommandSortMode
    pass: string
    metadata: string
    vertexShaderName: string
    pixelShaderName: string
    vertexShaderDefines: string
    pixelShaderDefines: string
    clearFlags: number
    clearColor: Color
    clearDepth: number
    clearStencil: number
    blendMode: BlendMode
    enabled: boolean
    useFogColor: boolean
    markToStencil: boolean
    useLitBase: boolean
    vertexLights: boolean
    eventName: string
    Load(element: XMLElement): LuaMultiReturn<[undefined]>
    SetTextureName(unit: TextureUnit, name: string): LuaMultiReturn<[undefined]>
    SetBuiltinTexture(unit: TextureUnit, texture: BuiltinTexture): LuaMultiReturn<[undefined]>
    SetInput(
      semantic: string,
      name: string,
      type?: RenderPathInputType,
      optional?: boolean,
    ): LuaMultiReturn<[undefined]>
    RemoveInput(semantic: string): LuaMultiReturn<[undefined]>
    SetConditionalShaderDefines(
      condition: string,
      vsDefines: string,
      psDefines: string,
    ): LuaMultiReturn<[undefined]>
    SetShaderParameter(name: string, value: VariantInput): LuaMultiReturn<[undefined]>
    RemoveShaderParameter(name: string): LuaMultiReturn<[undefined]>
    SetNumOutputs(num: number): LuaMultiReturn<[undefined]>
    SetOutput(index: number, name: string, face: CubeMapFace): LuaMultiReturn<[undefined]>
    SetOutputName(index: number, name: string): LuaMultiReturn<[undefined]>
    SetOutputFace(index: number, face: CubeMapFace): LuaMultiReturn<[undefined]>
    SetDepthStencilName(name: string): LuaMultiReturn<[undefined]>
    GetTextureName(unit: TextureUnit): string
    GetBuiltinTexture(unit: TextureUnit): BuiltinTexture
    GetShaderParameter(name: string): Variant
    GetNumOutputs(): number
    GetOutputName(index: number): string
    GetOutputFace(index: number): CubeMapFace
    GetDepthStencilName(): string
  }
  const RenderPathCommand: {
    (): RenderPathCommand
    /** @noSelf */
    'new'(): RenderPathCommand
  }
  interface RenderPath {
    Clone(): RenderPath
    Load(file: XMLFile): boolean
    Append(file: XMLFile): boolean
    SetEnabled(tag: string, active: boolean): LuaMultiReturn<[undefined]>
    IsEnabled(tag: string): boolean
    IsAdded(tag: string): boolean
    ToggleEnabled(tag: string): LuaMultiReturn<[undefined]>
    SetRenderTarget(index: number, info: RenderTargetInfo): LuaMultiReturn<[undefined]>
    AddRenderTarget(info: RenderTargetInfo): LuaMultiReturn<[undefined]>
    RemoveRenderTarget(name: string): LuaMultiReturn<[undefined]>
    RemoveRenderTarget(index: number): LuaMultiReturn<[undefined]>
    RemoveRenderTargets(tag: string): LuaMultiReturn<[undefined]>
    SetCommand(index: number, command: RenderPathCommand): LuaMultiReturn<[undefined]>
    AddCommand(command: RenderPathCommand): LuaMultiReturn<[undefined]>
    InsertCommand(index: number, command: RenderPathCommand): LuaMultiReturn<[undefined]>
    RemoveCommand(index: number): LuaMultiReturn<[undefined]>
    RemoveCommands(tag: string): LuaMultiReturn<[undefined]>
    SetShaderParameter(name: string, value: VariantInput): LuaMultiReturn<[undefined]>
    GetNumRenderTargets(): number
    GetNumCommands(): number
    GetCommand(index: number): RenderPathCommand
    GetShaderParameter(name: string): Variant
  }
  const RenderPath: {}
}
