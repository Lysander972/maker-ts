/** @noSelf */
declare module 'maker/internal' {
  /** PassLightingMode enum values */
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
    SetBlendMode(mode: BlendMode): LuaMultiReturn<[undefined]>
    SetCullMode(mode: CullMode): LuaMultiReturn<[undefined]>
    SetDepthTestMode(mode: CompareMode): LuaMultiReturn<[undefined]>
    SetLightingMode(mode: PassLightingMode): LuaMultiReturn<[undefined]>
    SetDepthWrite(enable: boolean): LuaMultiReturn<[undefined]>
    SetAlphaToCoverage(enable: boolean): LuaMultiReturn<[undefined]>
    SetIsDesktop(enable: boolean): LuaMultiReturn<[undefined]>
    SetVertexShader(name: string): LuaMultiReturn<[undefined]>
    SetPixelShader(name: string): LuaMultiReturn<[undefined]>
    SetVertexShaderDefines(defines: string): LuaMultiReturn<[undefined]>
    SetPixelShaderDefines(defines: string): LuaMultiReturn<[undefined]>
    SetVertexShaderDefineExcludes(excludes: string): LuaMultiReturn<[undefined]>
    SetPixelShaderDefineExcludes(excludes: string): LuaMultiReturn<[undefined]>
    ReleaseShaders(): LuaMultiReturn<[undefined]>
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
    SetIsDesktop(enable: boolean): LuaMultiReturn<[undefined]>
    CreatePass(passName: string): Pass
    RemovePass(passName: string): LuaMultiReturn<[undefined]>
    ReleaseShaders(): LuaMultiReturn<[undefined]>
    Clone(cloneName?: string): Technique
    HasPass(type: string): boolean
    GetPass(type: string): Pass
    GetSupportedPass(type: string): Pass
    IsSupported(): boolean
    IsDesktop(): boolean
    GetNumPasses(): number
    /** Return a snapshot of the current pass names. */
    GetPassTypes(): ReadonlyArray<string>
    /** Return a snapshot of current passes; Lua retains each Pass until its handle is collected. */
    GetPasses(): ReadonlyArray<Pass>
  }
  const Technique: {}
}
