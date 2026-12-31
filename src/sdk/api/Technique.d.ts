/** @noSelf */
declare module 'maker/internal' {
  type PassLightingMode = number
  const LIGHTING_UNLIT: PassLightingMode
  const LIGHTING_PERVERTEX: PassLightingMode
  const LIGHTING_PERPIXEL: PassLightingMode
  interface Pass extends Omit<
    RefCounted,
    | 'name'
    | 'index'
    | 'blendMode'
    | 'cullMode'
    | 'depthTestMode'
    | 'lightingMode'
    | 'depthWrite'
    | 'alphaToCoverage'
    | 'desktop'
    | 'vertexShader'
    | 'pixelShader'
    | 'vertexShaderDefines'
    | 'pixelShaderDefines'
    | 'vertexShaderDefineExcludes'
    | 'pixelShaderDefineExcludes'
    | 'SetBlendMode'
    | 'SetCullMode'
    | 'SetDepthTestMode'
    | 'SetLightingMode'
    | 'SetDepthWrite'
    | 'SetAlphaToCoverage'
    | 'SetIsDesktop'
    | 'SetVertexShader'
    | 'SetPixelShader'
    | 'SetVertexShaderDefines'
    | 'SetPixelShaderDefines'
    | 'SetVertexShaderDefineExcludes'
    | 'SetPixelShaderDefineExcludes'
    | 'ReleaseShaders'
    | 'GetName'
    | 'GetIndex'
    | 'GetCullMode'
    | 'GetBlendMode'
    | 'GetDepthTestMode'
    | 'GetLightingMode'
    | 'GetDepthWrite'
    | 'GetAlphaToCoverage'
    | 'IsDesktop'
    | 'GetVertexShader'
    | 'GetPixelShader'
    | 'GetVertexShaderDefines'
    | 'GetPixelShaderDefines'
    | 'GetVertexShaderDefineExcludes'
    | 'GetPixelShaderDefineExcludes'
  > {
    name: string
    index: number
    blendMode: BlendMode
    cullMode: CullMode
    depthTestMode: CompareMode
    lightingMode: PassLightingMode
    depthWrite: boolean
    alphaToCoverage: boolean
    desktop: boolean
    vertexShader: string
    pixelShader: string
    vertexShaderDefines: string
    pixelShaderDefines: string
    vertexShaderDefineExcludes: string
    pixelShaderDefineExcludes: string
    SetBlendMode(mode: BlendMode): undefined
    SetCullMode(mode: CullMode): undefined
    SetDepthTestMode(mode: CompareMode): undefined
    SetLightingMode(mode: PassLightingMode): undefined
    SetDepthWrite(enable: boolean): undefined
    SetAlphaToCoverage(enable: boolean): undefined
    SetIsDesktop(enable: boolean): undefined
    SetVertexShader(name: string): undefined
    SetPixelShader(name: string): undefined
    SetVertexShaderDefines(defines: string): undefined
    SetPixelShaderDefines(defines: string): undefined
    SetVertexShaderDefineExcludes(excludes: string): undefined
    SetPixelShaderDefineExcludes(excludes: string): undefined
    ReleaseShaders(): undefined
    GetName(): string
    GetIndex(): number
    GetCullMode(): CullMode
    GetBlendMode(): BlendMode
    GetDepthTestMode(): CompareMode
    GetLightingMode(): PassLightingMode
    GetDepthWrite(): boolean
    GetAlphaToCoverage(): boolean
    IsDesktop(): boolean
    GetVertexShader(): string
    GetPixelShader(): string
    GetVertexShaderDefines(): string
    GetPixelShaderDefines(): string
    GetVertexShaderDefineExcludes(): string
    GetPixelShaderDefineExcludes(): string
  }
  const Pass: {}
  interface Technique extends Omit<
    Resource,
    | 'supported'
    | 'desktop'
    | 'numPasses'
    | 'SetIsDesktop'
    | 'CreatePass'
    | 'RemovePass'
    | 'ReleaseShaders'
    | 'Clone'
    | 'HasPass'
    | 'GetPass'
    | 'GetSupportedPass'
    | 'IsSupported'
    | 'IsDesktop'
    | 'GetNumPasses'
    | 'GetPassTypes'
    | 'GetPasses'
  > {
    supported: boolean
    desktop: boolean
    numPasses: number
    SetIsDesktop(enable: boolean): undefined
    CreatePass(passName: string): Pass
    RemovePass(passName: string): undefined
    ReleaseShaders(): undefined
    Clone(cloneName?: string): Technique
    HasPass(type: string): boolean
    GetPass(type: string): Pass
    GetSupportedPass(type: string): Pass
    IsSupported(): boolean
    IsDesktop(): boolean
    GetNumPasses(): number
    GetPassTypes(): ReadonlyArray<string>
    GetPasses(): ReadonlyArray<Pass>
  }
  const Technique: {}
}
