import type { MakerApiEntry } from '../MakerApiFacts.ts'
// ---@meta
// --- Auto-generated from Graphics/ComputeDispatch
// ---@class ComputeReadback : Object
// --- Return whether data or an error is available without waiting for the GPU.
// ---@return boolean
// --- Return whether the request failed or was cancelled.
// ---@return boolean
// --- Return the failure diagnostic, or an empty string.
// ---@return string
// --- Return a copy of the completed snapshot, or an empty buffer before success.
// ---@return VectorBuffer
// ---@class ComputeBuffer : Object
// ---@overload fun(): ComputeBuffer
// ---@return ComputeBuffer
// --- Allocate zero-initialized storage with 1..2^24 elements; failure preserves previous storage.
// ---@param elementType string
// ---@param count integer
// ---@return boolean
// --- Allocate storage initialized with exactly count * stride bytes.
// ---@param elementType string
// ---@param count integer
// ---@param data VectorBuffer
// ---@return boolean
// --- Release storage and invalidate queued bindings.
// ---@return nil
// --- Return the element spelling used by shader buffer declarations.
// ---@return string
// --- Return the allocated element count.
// ---@return integer
// --- Return the element size in bytes.
// ---@return integer
// --- Queue an asynchronous snapshot at this point in the compute queue.
// --- Lua retains the returned request after completion, rejection or cancellation.
// ---@return ComputeReadback
// --- Return the most recent allocation error; readback requests carry their own diagnostics.
// ---@return string
// ---@class ComputeDispatch : Object
// ---@overload fun(): ComputeDispatch
// ---@return ComputeDispatch
// --- Load and prepare a compute .shader for the active device; failure preserves previous state.
// ---@param resourceName string
// ---@return boolean
// --- Bind a compute resource, resetting parameters and bindings after successful preparation.
// ---@param shader SurfaceShader
// ---@return boolean
// --- Set a uniform by source name; dense Lua tables represent vectors, matrices or uniform arrays.
// ---@param value number|boolean|Vector2|Vector3|Vector4|Color|IntVector2|IntVector3|Matrix3|Matrix4|table|VectorBuffer|Variant
// ---@param name string
// ---@return boolean
// --- Bind a single-sample Texture2D sampler input, or nil to clear it.
// ---@param name string
// ---@param texture Texture
// ---@return boolean
// --- Bind a linear storage image with matching format, mip and compute-write capability.
// ---@param name string
// ---@param texture Texture
// ---@param mip? integer
// ---@return boolean
// --- Bind independently created storage with matching element type, or nil to clear it.
// ---@param name string
// ---@param buffer ComputeBuffer
// ---@return boolean
// --- Create and bind a writable single-mip texture using the declared image format.
// --- Lua retains the texture after unbinding or resetting the shader; failure returns nil.
// ---@param name string
// ---@param width integer
// ---@param height integer
// ---@return Texture2D
// --- Create and bind zero-initialized storage using the declared element type.
// --- Lua retains the buffer after unbinding or resetting the shader; failure returns nil.
// ---@param name string
// ---@param count integer
// ---@return ComputeBuffer
// --- Create and bind storage initialized with exactly count * stride bytes.
// --- Lua retains the buffer after unbinding or resetting the shader; failure returns nil.
// ---@param name string
// ---@param count integer
// ---@param data VectorBuffer
// ---@return ComputeBuffer
// --- Return the declared local workgroup dimensions, or zero before successful preparation.
// ---@return IntVector3
// --- Queue logical threads; padded invocations are masked. Axes must be nonnegative integers.
// ---@param x number
// ---@param y? number
// ---@param z? number
// ---@return boolean
// --- Queue complete workgroups; the shader must guard its own data bounds.
// ---@param x number
// ---@param y? number
// ---@param z? number
// ---@return boolean
// --- Return the most recent preparation, binding or submission error.
// ---@return string
export class SourceFacts {
  private constructor() {}
  public static readonly entries: readonly MakerApiEntry[] = [
    {
      source: '.emmylua/ComputeDispatch.d.lua',
      line: 5,
      kind: 'class',
      owner: '',
      name: 'ComputeReadback',
      documentation: '',
      invocation: 'global',
      declaration: 'ComputeReadback : Object',
      annotations: [],
    },
    {
      source: '.emmylua/ComputeDispatch.d.lua',
      line: 6,
      kind: 'value',
      owner: '',
      name: 'ComputeReadback',
      documentation: '',
      invocation: 'global',
      declaration: 'ComputeReadback = {}',
      annotations: [],
    },
    {
      source: '.emmylua/ComputeDispatch.d.lua',
      line: 10,
      kind: 'function',
      owner: 'ComputeReadback',
      name: 'IsReady',
      documentation: 'Return whether data or an error is available without waiting for the GPU.',
      invocation: 'instance',
      declaration: 'ComputeReadback:IsReady() end',
      annotations: ['@return boolean'],
    },
    {
      source: '.emmylua/ComputeDispatch.d.lua',
      line: 14,
      kind: 'function',
      owner: 'ComputeReadback',
      name: 'HasError',
      documentation: 'Return whether the request failed or was cancelled.',
      invocation: 'instance',
      declaration: 'ComputeReadback:HasError() end',
      annotations: ['@return boolean'],
    },
    {
      source: '.emmylua/ComputeDispatch.d.lua',
      line: 18,
      kind: 'function',
      owner: 'ComputeReadback',
      name: 'GetError',
      documentation: 'Return the failure diagnostic, or an empty string.',
      invocation: 'instance',
      declaration: 'ComputeReadback:GetError() end',
      annotations: ['@return string'],
    },
    {
      source: '.emmylua/ComputeDispatch.d.lua',
      line: 22,
      kind: 'function',
      owner: 'ComputeReadback',
      name: 'GetData',
      documentation: 'Return a copy of the completed snapshot, or an empty buffer before success.',
      invocation: 'instance',
      declaration: 'ComputeReadback:GetData() end',
      annotations: ['@return VectorBuffer'],
    },
    {
      source: '.emmylua/ComputeDispatch.d.lua',
      line: 25,
      kind: 'class',
      owner: '',
      name: 'ComputeBuffer',
      documentation: '',
      invocation: 'global',
      declaration: 'ComputeBuffer : Object',
      annotations: [],
    },
    {
      source: '.emmylua/ComputeDispatch.d.lua',
      line: 27,
      kind: 'value',
      owner: '',
      name: 'ComputeBuffer',
      documentation: '',
      invocation: 'global',
      declaration: 'ComputeBuffer = {}',
      annotations: ['@overload fun(): ComputeBuffer'],
    },
    {
      source: '.emmylua/ComputeDispatch.d.lua',
      line: 30,
      kind: 'function',
      owner: 'ComputeBuffer',
      name: 'new',
      documentation: '',
      invocation: 'static',
      declaration: 'ComputeBuffer.new() end',
      annotations: ['@return ComputeBuffer'],
    },
    {
      source: '.emmylua/ComputeDispatch.d.lua',
      line: 36,
      kind: 'function',
      owner: 'ComputeBuffer',
      name: 'SetSize',
      documentation:
        'Allocate zero-initialized storage with 1..2^24 elements; failure preserves previous storage.',
      invocation: 'instance',
      declaration: 'ComputeBuffer:SetSize(elementType, count) end',
      annotations: ['@param elementType string', '@param count integer', '@return boolean'],
    },
    {
      source: '.emmylua/ComputeDispatch.d.lua',
      line: 43,
      kind: 'function',
      owner: 'ComputeBuffer',
      name: 'SetSize',
      documentation: 'Allocate storage initialized with exactly count * stride bytes.',
      invocation: 'instance',
      declaration: 'ComputeBuffer:SetSize(elementType, count, data) end',
      annotations: [
        '@param elementType string',
        '@param count integer',
        '@param data VectorBuffer',
        '@return boolean',
      ],
    },
    {
      source: '.emmylua/ComputeDispatch.d.lua',
      line: 47,
      kind: 'function',
      owner: 'ComputeBuffer',
      name: 'Release',
      documentation: 'Release storage and invalidate queued bindings.',
      invocation: 'instance',
      declaration: 'ComputeBuffer:Release() end',
      annotations: ['@return nil'],
    },
    {
      source: '.emmylua/ComputeDispatch.d.lua',
      line: 51,
      kind: 'function',
      owner: 'ComputeBuffer',
      name: 'GetElementType',
      documentation: 'Return the element spelling used by shader buffer declarations.',
      invocation: 'instance',
      declaration: 'ComputeBuffer:GetElementType() end',
      annotations: ['@return string'],
    },
    {
      source: '.emmylua/ComputeDispatch.d.lua',
      line: 55,
      kind: 'function',
      owner: 'ComputeBuffer',
      name: 'GetCount',
      documentation: 'Return the allocated element count.',
      invocation: 'instance',
      declaration: 'ComputeBuffer:GetCount() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/ComputeDispatch.d.lua',
      line: 59,
      kind: 'function',
      owner: 'ComputeBuffer',
      name: 'GetStride',
      documentation: 'Return the element size in bytes.',
      invocation: 'instance',
      declaration: 'ComputeBuffer:GetStride() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/ComputeDispatch.d.lua',
      line: 64,
      kind: 'function',
      owner: 'ComputeBuffer',
      name: 'RequestReadback',
      documentation:
        'Queue an asynchronous snapshot at this point in the compute queue.\nLua retains the returned request after completion, rejection or cancellation.',
      invocation: 'instance',
      declaration: 'ComputeBuffer:RequestReadback() end',
      annotations: ['@return ComputeReadback'],
    },
    {
      source: '.emmylua/ComputeDispatch.d.lua',
      line: 68,
      kind: 'function',
      owner: 'ComputeBuffer',
      name: 'GetLastError',
      documentation:
        'Return the most recent allocation error; readback requests carry their own diagnostics.',
      invocation: 'instance',
      declaration: 'ComputeBuffer:GetLastError() end',
      annotations: ['@return string'],
    },
    {
      source: '.emmylua/ComputeDispatch.d.lua',
      line: 71,
      kind: 'class',
      owner: '',
      name: 'ComputeDispatch',
      documentation: '',
      invocation: 'global',
      declaration: 'ComputeDispatch : Object',
      annotations: [],
    },
    {
      source: '.emmylua/ComputeDispatch.d.lua',
      line: 73,
      kind: 'value',
      owner: '',
      name: 'ComputeDispatch',
      documentation: '',
      invocation: 'global',
      declaration: 'ComputeDispatch = {}',
      annotations: ['@overload fun(): ComputeDispatch'],
    },
    {
      source: '.emmylua/ComputeDispatch.d.lua',
      line: 76,
      kind: 'function',
      owner: 'ComputeDispatch',
      name: 'new',
      documentation: '',
      invocation: 'static',
      declaration: 'ComputeDispatch.new() end',
      annotations: ['@return ComputeDispatch'],
    },
    {
      source: '.emmylua/ComputeDispatch.d.lua',
      line: 81,
      kind: 'function',
      owner: 'ComputeDispatch',
      name: 'SetShader',
      documentation:
        'Load and prepare a compute .shader for the active device; failure preserves previous state.',
      invocation: 'instance',
      declaration: 'ComputeDispatch:SetShader(resourceName) end',
      annotations: ['@param resourceName string', '@return boolean'],
    },
    {
      source: '.emmylua/ComputeDispatch.d.lua',
      line: 86,
      kind: 'function',
      owner: 'ComputeDispatch',
      name: 'SetShader',
      documentation:
        'Bind a compute resource, resetting parameters and bindings after successful preparation.',
      invocation: 'instance',
      declaration: 'ComputeDispatch:SetShader(shader) end',
      annotations: ['@param shader SurfaceShader', '@return boolean'],
    },
    {
      source: '.emmylua/ComputeDispatch.d.lua',
      line: 92,
      kind: 'function',
      owner: 'ComputeDispatch',
      name: 'SetShaderParameter',
      documentation:
        'Set a uniform by source name; dense Lua tables represent vectors, matrices or uniform arrays.',
      invocation: 'instance',
      declaration: 'ComputeDispatch:SetShaderParameter(name, value) end',
      annotations: [
        '@param value number|boolean|Vector2|Vector3|Vector4|Color|IntVector2|IntVector3|Matrix3|Matrix4|table|VectorBuffer|Variant',
        '@param name string',
        '@return boolean',
      ],
    },
    {
      source: '.emmylua/ComputeDispatch.d.lua',
      line: 98,
      kind: 'function',
      owner: 'ComputeDispatch',
      name: 'SetTexture',
      documentation: 'Bind a single-sample Texture2D sampler input, or nil to clear it.',
      invocation: 'instance',
      declaration: 'ComputeDispatch:SetTexture(name, texture) end',
      annotations: ['@param name string', '@param texture Texture', '@return boolean'],
    },
    {
      source: '.emmylua/ComputeDispatch.d.lua',
      line: 105,
      kind: 'function',
      owner: 'ComputeDispatch',
      name: 'SetImage',
      documentation:
        'Bind a linear storage image with matching format, mip and compute-write capability.',
      invocation: 'instance',
      declaration: 'ComputeDispatch:SetImage(name, texture, mip) end',
      annotations: [
        '@param name string',
        '@param texture Texture',
        '@param mip? integer',
        '@return boolean',
      ],
    },
    {
      source: '.emmylua/ComputeDispatch.d.lua',
      line: 111,
      kind: 'function',
      owner: 'ComputeDispatch',
      name: 'SetBuffer',
      documentation:
        'Bind independently created storage with matching element type, or nil to clear it.',
      invocation: 'instance',
      declaration: 'ComputeDispatch:SetBuffer(name, buffer) end',
      annotations: ['@param name string', '@param buffer ComputeBuffer', '@return boolean'],
    },
    {
      source: '.emmylua/ComputeDispatch.d.lua',
      line: 119,
      kind: 'function',
      owner: 'ComputeDispatch',
      name: 'CreateImage2D',
      documentation:
        'Create and bind a writable single-mip texture using the declared image format.\nLua retains the texture after unbinding or resetting the shader; failure returns nil.',
      invocation: 'instance',
      declaration: 'ComputeDispatch:CreateImage2D(name, width, height) end',
      annotations: [
        '@param name string',
        '@param width integer',
        '@param height integer',
        '@return Texture2D',
      ],
    },
    {
      source: '.emmylua/ComputeDispatch.d.lua',
      line: 126,
      kind: 'function',
      owner: 'ComputeDispatch',
      name: 'CreateBuffer',
      documentation:
        'Create and bind zero-initialized storage using the declared element type.\nLua retains the buffer after unbinding or resetting the shader; failure returns nil.',
      invocation: 'instance',
      declaration: 'ComputeDispatch:CreateBuffer(name, count) end',
      annotations: ['@param name string', '@param count integer', '@return ComputeBuffer'],
    },
    {
      source: '.emmylua/ComputeDispatch.d.lua',
      line: 134,
      kind: 'function',
      owner: 'ComputeDispatch',
      name: 'CreateBuffer',
      documentation:
        'Create and bind storage initialized with exactly count * stride bytes.\nLua retains the buffer after unbinding or resetting the shader; failure returns nil.',
      invocation: 'instance',
      declaration: 'ComputeDispatch:CreateBuffer(name, count, data) end',
      annotations: [
        '@param name string',
        '@param count integer',
        '@param data VectorBuffer',
        '@return ComputeBuffer',
      ],
    },
    {
      source: '.emmylua/ComputeDispatch.d.lua',
      line: 138,
      kind: 'function',
      owner: 'ComputeDispatch',
      name: 'GetWorkgroupSize',
      documentation:
        'Return the declared local workgroup dimensions, or zero before successful preparation.',
      invocation: 'instance',
      declaration: 'ComputeDispatch:GetWorkgroupSize() end',
      annotations: ['@return IntVector3'],
    },
    {
      source: '.emmylua/ComputeDispatch.d.lua',
      line: 145,
      kind: 'function',
      owner: 'ComputeDispatch',
      name: 'DispatchThreads',
      documentation:
        'Queue logical threads; padded invocations are masked. Axes must be nonnegative integers.',
      invocation: 'instance',
      declaration: 'ComputeDispatch:DispatchThreads(x, y, z) end',
      annotations: ['@param x number', '@param y? number', '@param z? number', '@return boolean'],
    },
    {
      source: '.emmylua/ComputeDispatch.d.lua',
      line: 152,
      kind: 'function',
      owner: 'ComputeDispatch',
      name: 'DispatchGroups',
      documentation: 'Queue complete workgroups; the shader must guard its own data bounds.',
      invocation: 'instance',
      declaration: 'ComputeDispatch:DispatchGroups(x, y, z) end',
      annotations: ['@param x number', '@param y? number', '@param z? number', '@return boolean'],
    },
    {
      source: '.emmylua/ComputeDispatch.d.lua',
      line: 156,
      kind: 'function',
      owner: 'ComputeDispatch',
      name: 'GetLastError',
      documentation: 'Return the most recent preparation, binding or submission error.',
      invocation: 'instance',
      declaration: 'ComputeDispatch:GetLastError() end',
      annotations: ['@return string'],
    },
  ]
}
