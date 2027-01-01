/** @noSelf */
declare module 'maker/internal' {
  interface ComputeReadback extends Omit<Object, 'IsReady' | 'HasError' | 'GetError' | 'GetData'> {
    IsReady(): boolean
    HasError(): boolean
    GetError(): string
    GetData(): VectorBuffer
  }
  const ComputeReadback: {}
  interface ComputeBuffer extends Omit<
    Object,
    | 'SetSize'
    | 'SetSize'
    | 'Release'
    | 'GetElementType'
    | 'GetCount'
    | 'GetStride'
    | 'RequestReadback'
    | 'GetLastError'
  > {
    SetSize(elementType: string, count: number): boolean
    SetSize(elementType: string, count: number, data: VectorBuffer): boolean
    Release(): LuaMultiReturn<[undefined]>
    GetElementType(): string
    GetCount(): number
    GetStride(): number
    RequestReadback(): ComputeReadback
    GetLastError(): string
  }
  const ComputeBuffer: {
    (): ComputeBuffer
    /** @noSelf */
    'new'(): ComputeBuffer
  }
  interface ComputeDispatch extends Omit<
    Object,
    | 'SetShader'
    | 'SetShader'
    | 'SetShaderParameter'
    | 'SetTexture'
    | 'SetImage'
    | 'SetBuffer'
    | 'CreateImage2D'
    | 'CreateBuffer'
    | 'CreateBuffer'
    | 'GetWorkgroupSize'
    | 'DispatchThreads'
    | 'DispatchGroups'
    | 'GetLastError'
  > {
    SetShader(resourceName: string): boolean
    SetShader(shader: SurfaceShader): boolean
    SetShaderParameter(
      name: string,
      value:
        | number
        | boolean
        | Vector2
        | Vector3
        | Vector4
        | Color
        | IntVector2
        | IntVector3
        | Matrix3
        | Matrix4
        | Record<string | number, unknown>
        | VectorBuffer
        | Variant,
    ): boolean
    SetTexture(name: string, texture: Texture): boolean
    SetImage(name: string, texture: Texture, mip?: number): boolean
    SetBuffer(name: string, buffer: ComputeBuffer): boolean
    CreateImage2D(name: string, width: number, height: number): Texture2D
    CreateBuffer(name: string, count: number): ComputeBuffer
    CreateBuffer(name: string, count: number, data: VectorBuffer): ComputeBuffer
    GetWorkgroupSize(): IntVector3
    DispatchThreads(x: number, y?: number, z?: number): boolean
    DispatchGroups(x: number, y?: number, z?: number): boolean
    GetLastError(): string
  }
  const ComputeDispatch: {
    (): ComputeDispatch
    /** @noSelf */
    'new'(): ComputeDispatch
  }
}
