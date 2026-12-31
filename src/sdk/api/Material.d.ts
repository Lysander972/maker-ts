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
    renderOrder: number
    occlusion: boolean
    specular: boolean
    scene: Scene
    SetNumTechniques(num: number): undefined
    SetTechnique(
      index: number,
      tech: Technique,
      qualityLevel?: MaterialQuality,
      lodDistance?: number,
    ): undefined
    SetSurfaceShader(shader: SurfaceShader): boolean
    SetSurfaceShader(resourceName: string): boolean
    SetVertexShaderDefines(defines: string): undefined
    SetPixelShaderDefines(defines: string): undefined
    SetShaderParameter(name: string, value: VariantInput): undefined
    GetShaderParameter(name: string): Variant
    SetShaderParameterAnimation(
      name: string,
      animation: ValueAnimation,
      wrapMode?: WrapMode,
      speed?: number,
    ): undefined
    SetShaderParameterAnimationWrapMode(name: string, wrapMode: WrapMode): undefined
    SetShaderParameterAnimationSpeed(name: string, speed: number): undefined
    SetTexture(unit: TextureUnit, texture: Texture): undefined
    SetSurfaceTexture(sourceName: string, texture: Texture): boolean
    SetUVTransform(offset: Vector2, rotation: number, repeat_: Vector2): undefined
    SetUVTransform(offset: Vector2, rotation: number, repeat_: number): undefined
    SetUVTiling(tiling: Vector2): undefined
    SetUVOffset(offset: Vector2): undefined
    SetUVSpeed(speed: Vector2): undefined
    SetTexRotation(rotate: number): undefined
    GetUVTiling(): Vector2
    GetUVOffset(): Vector2
    GetUVSpeed(): Vector2
    GetTexRotation(): number
    SetCullMode(mode: CullMode): undefined
    SetShadowCullMode(mode: CullMode): undefined
    SetFillMode(mode: FillMode): undefined
    SetDepthBias(parameters: BiasParameters): undefined
    SetAlphaToCoverage(enable: boolean): undefined
    SetLineAntiAlias(enable: boolean): undefined
    SetRenderOrder(renderOrder: number): undefined
    SetOcclusion(enable: boolean): undefined
    SetScene(scene: Scene): undefined
    RemoveShaderParameter(name: string): undefined
    ClearShaderParameters(): undefined
    ClearUnusedShaderParameters(): undefined
    SaveJSON(dest: JSONValue): boolean
    SaveJSON(fileName: string): boolean
    LoadJSON(source: JSONValue): boolean
    ReleaseShaders(): undefined
    Clone(cloneName?: string): Material
    SortTechniques(): undefined
    MarkForAuxView(frameNumber: number): undefined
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
