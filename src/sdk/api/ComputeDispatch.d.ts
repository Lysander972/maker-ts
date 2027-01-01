/** @noSelf */
declare module 'maker/internal' {
  interface ComputeReadback extends Omit<Object, 'IsReady' | 'HasError' | 'GetError' | 'GetData'> {
    /** Return whether data or an error is available without waiting for the GPU. */
    IsReady(): boolean
    /** Return whether the request failed or was cancelled. */
    HasError(): boolean
    /** Return the failure diagnostic, or an empty string. */
    GetError(): string
    /** Return a copy of the completed snapshot, or an empty buffer before success. */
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
    /** Allocate zero-initialized storage with 1..2^24 elements; failure preserves previous storage. */
    SetSize(elementType: string, count: number): boolean
    /** Allocate storage initialized with exactly count * stride bytes. */
    SetSize(elementType: string, count: number, data: VectorBuffer): boolean
    /** Release storage and invalidate queued bindings. */
    Release(): LuaMultiReturn<[undefined]>
    /** Return the element spelling used by shader buffer declarations. */
    GetElementType(): string
    /** Return the allocated element count. */
    GetCount(): number
    /** Return the element size in bytes. */
    GetStride(): number
    /**
     * Queue an asynchronous snapshot at this point in the compute queue.
     * Lua retains the returned request after completion, rejection or cancellation.
     */
    RequestReadback(): ComputeReadback
    /** Return the most recent allocation error; readback requests carry their own diagnostics. */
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
    /** Load and prepare a compute .shader for the active device; failure preserves previous state. */
    SetShader(resourceName: string): boolean
    /** Bind a compute resource, resetting parameters and bindings after successful preparation. */
    SetShader(shader: SurfaceShader): boolean
    /** Set a uniform by source name; dense Lua tables represent vectors, matrices or uniform arrays. */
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
    /** Bind a single-sample Texture2D sampler input, or nil to clear it. */
    SetTexture(name: string, texture: Texture): boolean
    /** Bind a linear storage image with matching format, mip and compute-write capability. */
    SetImage(name: string, texture: Texture, mip?: number): boolean
    /** Bind independently created storage with matching element type, or nil to clear it. */
    SetBuffer(name: string, buffer: ComputeBuffer): boolean
    /**
     * Create and bind a writable single-mip texture using the declared image format.
     * Lua retains the texture after unbinding or resetting the shader; failure returns nil.
     */
    CreateImage2D(name: string, width: number, height: number): Texture2D
    /**
     * Create and bind zero-initialized storage using the declared element type.
     * Lua retains the buffer after unbinding or resetting the shader; failure returns nil.
     */
    CreateBuffer(name: string, count: number): ComputeBuffer
    /**
     * Create and bind storage initialized with exactly count * stride bytes.
     * Lua retains the buffer after unbinding or resetting the shader; failure returns nil.
     */
    CreateBuffer(name: string, count: number, data: VectorBuffer): ComputeBuffer
    /** Return the declared local workgroup dimensions, or zero before successful preparation. */
    GetWorkgroupSize(): IntVector3
    /** Queue logical threads; padded invocations are masked. Axes must be nonnegative integers. */
    DispatchThreads(x: number, y?: number, z?: number): boolean
    /** Queue complete workgroups; the shader must guard its own data bounds. */
    DispatchGroups(x: number, y?: number, z?: number): boolean
    /** Return the most recent preparation, binding or submission error. */
    GetLastError(): string
  }
  const ComputeDispatch: {
    (): ComputeDispatch
    /** @noSelf */
    'new'(): ComputeDispatch
  }
}
