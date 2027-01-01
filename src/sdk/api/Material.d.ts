/** @noSelf */
declare module 'maker/internal' {
  interface SurfaceShader extends Omit<Resource, never> {}
  const SurfaceShader: {}
  interface Material extends Omit<
    Resource,
    | 'vertexShaderDefines'
    | 'pixelShaderDefines'
    | 'cullMode'
    | 'shadowCullMode'
    | 'fillMode'
    | 'depthBias'
    | 'alphaToCoverage'
    | 'lineAntiAlias'
    | 'renderOrder'
    | 'occlusion'
    | 'specular'
    | 'scene'
    | 'SetNumTechniques'
    | 'SetTechnique'
    | 'SetSurfaceShader'
    | 'SetSurfaceShader'
    | 'SetVertexShaderDefines'
    | 'SetPixelShaderDefines'
    | 'SetShaderParameter'
    | 'GetShaderParameter'
    | 'SetShaderParameterAnimation'
    | 'SetShaderParameterAnimationWrapMode'
    | 'SetShaderParameterAnimationSpeed'
    | 'SetTexture'
    | 'SetSurfaceTexture'
    | 'SetUVTransform'
    | 'SetUVTransform'
    | 'SetUVTiling'
    | 'SetUVOffset'
    | 'SetUVSpeed'
    | 'SetTexRotation'
    | 'GetUVTiling'
    | 'GetUVOffset'
    | 'GetUVSpeed'
    | 'GetTexRotation'
    | 'SetCullMode'
    | 'SetShadowCullMode'
    | 'SetFillMode'
    | 'SetDepthBias'
    | 'SetAlphaToCoverage'
    | 'SetLineAntiAlias'
    | 'SetRenderOrder'
    | 'SetOcclusion'
    | 'SetScene'
    | 'RemoveShaderParameter'
    | 'ClearShaderParameters'
    | 'ClearUnusedShaderParameters'
    | 'SaveJSON'
    | 'SaveJSON'
    | 'LoadJSON'
    | 'ReleaseShaders'
    | 'Clone'
    | 'SortTechniques'
    | 'MarkForAuxView'
    | 'GetNumTechniques'
    | 'GetTechnique'
    | 'GetSurfaceShader'
    | 'GetPass'
    | 'GetTexture'
    | 'GetSurfaceTexture'
    | 'GetVertexShaderDefines'
    | 'GetPixelShaderDefines'
    | 'GetShaderParameterAnimation'
    | 'GetShaderParameterAnimationWrapMode'
    | 'GetShaderParameterAnimationSpeed'
    | 'GetCullMode'
    | 'GetShadowCullMode'
    | 'GetFillMode'
    | 'GetDepthBias'
    | 'GetAlphaToCoverage'
    | 'GetLineAntiAlias'
    | 'GetRenderOrder'
    | 'GetOcclusion'
    | 'GetSpecular'
    | 'GetScene'
  > {
    vertexShaderDefines: string
    pixelShaderDefines: string
    cullMode: CullMode
    shadowCullMode: CullMode
    fillMode: FillMode
    depthBias: BiasParameters
    alphaToCoverage: boolean
    lineAntiAlias: boolean
    /** unsigned char */
    renderOrder: number
    occlusion: boolean
    specular: boolean
    scene: Scene
    SetNumTechniques(num: number): LuaMultiReturn<[undefined]>
    SetTechnique(
      index: number,
      tech: Technique,
      qualityLevel?: MaterialQuality,
      lodDistance?: number,
    ): LuaMultiReturn<[undefined]>
    SetSurfaceShader(shader: SurfaceShader): boolean
    SetSurfaceShader(resourceName: string): boolean
    SetVertexShaderDefines(defines: string): LuaMultiReturn<[undefined]>
    SetPixelShaderDefines(defines: string): LuaMultiReturn<[undefined]>
    SetShaderParameter(name: string, value: VariantInput): LuaMultiReturn<[undefined]>
    GetShaderParameter(name: string): Variant
    SetShaderParameterAnimation(
      name: string,
      animation: ValueAnimation,
      wrapMode?: WrapMode,
      speed?: number,
    ): LuaMultiReturn<[undefined]>
    SetShaderParameterAnimationWrapMode(
      name: string,
      wrapMode: WrapMode,
    ): LuaMultiReturn<[undefined]>
    SetShaderParameterAnimationSpeed(name: string, speed: number): LuaMultiReturn<[undefined]>
    SetTexture(unit: TextureUnit, texture: Texture): LuaMultiReturn<[undefined]>
    SetSurfaceTexture(sourceName: string, texture: Texture): boolean
    SetUVTransform(offset: Vector2, rotation: number, repeat_: Vector2): LuaMultiReturn<[undefined]>
    SetUVTransform(offset: Vector2, rotation: number, repeat_: number): LuaMultiReturn<[undefined]>
    SetUVTiling(tiling: Vector2): LuaMultiReturn<[undefined]>
    SetUVOffset(offset: Vector2): LuaMultiReturn<[undefined]>
    SetUVSpeed(speed: Vector2): LuaMultiReturn<[undefined]>
    SetTexRotation(rotate: number): LuaMultiReturn<[undefined]>
    GetUVTiling(): Vector2
    GetUVOffset(): Vector2
    GetUVSpeed(): Vector2
    GetTexRotation(): number
    SetCullMode(mode: CullMode): LuaMultiReturn<[undefined]>
    SetShadowCullMode(mode: CullMode): LuaMultiReturn<[undefined]>
    SetFillMode(mode: FillMode): LuaMultiReturn<[undefined]>
    SetDepthBias(parameters: BiasParameters): LuaMultiReturn<[undefined]>
    SetAlphaToCoverage(enable: boolean): LuaMultiReturn<[undefined]>
    SetLineAntiAlias(enable: boolean): LuaMultiReturn<[undefined]>
    /** @param renderOrder - unsigned char */
    SetRenderOrder(renderOrder: number): LuaMultiReturn<[undefined]>
    SetOcclusion(enable: boolean): LuaMultiReturn<[undefined]>
    SetScene(scene: Scene): LuaMultiReturn<[undefined]>
    RemoveShaderParameter(name: string): LuaMultiReturn<[undefined]>
    ClearShaderParameters(): LuaMultiReturn<[undefined]>
    ClearUnusedShaderParameters(): LuaMultiReturn<[undefined]>
    SaveJSON(dest: JSONValue): boolean
    SaveJSON(fileName: string): boolean
    LoadJSON(source: JSONValue): boolean
    ReleaseShaders(): LuaMultiReturn<[undefined]>
    Clone(cloneName?: string): Material
    SortTechniques(): LuaMultiReturn<[undefined]>
    MarkForAuxView(frameNumber: number): LuaMultiReturn<[undefined]>
    GetNumTechniques(): number
    GetTechnique(index: number): Technique
    GetSurfaceShader(): SurfaceShader
    GetPass(index: number, passName: string): Pass
    GetTexture(unit: TextureUnit): Texture
    GetSurfaceTexture(sourceName: string): Texture
    GetVertexShaderDefines(): string
    GetPixelShaderDefines(): string
    GetShaderParameterAnimation(name: string): ValueAnimation
    GetShaderParameterAnimationWrapMode(name: string): WrapMode
    GetShaderParameterAnimationSpeed(name: string): number
    GetCullMode(): CullMode
    GetShadowCullMode(): CullMode
    GetFillMode(): FillMode
    GetDepthBias(): BiasParameters
    GetAlphaToCoverage(): boolean
    GetLineAntiAlias(): boolean
    GetRenderOrder(): number
    GetOcclusion(): boolean
    GetSpecular(): boolean
    GetScene(): Scene
  }
  const Material: {
    (): Material
    /** @noSelf */
    'new'(): Material
  }
}
