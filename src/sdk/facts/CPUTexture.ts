import type { MakerApiEntry } from '../MakerApiFacts.ts'
// ---@meta
// --- Auto-generated from Graphics/CPUTexture
// ---@class CPUTexture : Resource
// ---@field format integer
// ---@field width integer
// ---@field height integer
// ---@field numMips integer
// --- Return the format of the stored pixels. After a readback this is the GPU storage format, which is BGRA8
// --- when the GPU does not support the texture's format.
// ---@return integer
// --- Return the pixel width of mip zero.
// ---@return integer
// --- Return the pixel height of mip zero.
// ---@return integer
// --- Return the number of stored mip levels.
// ---@return integer
// --- Save R32F/RGBA16F/RGBA32F bits as NPY (height, width, channels), without conversion or row flipping.
// --- Return false for unsupported layout, format, mip or file write failure. Call during the readback callback.
// ---@param filePath string
// ---@param level? integer
// ---@return boolean
export class SourceFacts {
  private constructor() {}
  public static readonly entries: readonly MakerApiEntry[] = [
    {
      source: '.emmylua/CPUTexture.d.lua',
      line: 5,
      kind: 'class',
      owner: '',
      name: 'CPUTexture',
      documentation: '',
      invocation: 'global',
      declaration: 'CPUTexture : Resource',
      annotations: [],
    },
    {
      source: '.emmylua/CPUTexture.d.lua',
      line: 6,
      kind: 'field',
      owner: 'CPUTexture',
      name: 'format',
      documentation: '',
      invocation: 'instance',
      declaration: 'format integer',
      annotations: [],
    },
    {
      source: '.emmylua/CPUTexture.d.lua',
      line: 7,
      kind: 'field',
      owner: 'CPUTexture',
      name: 'width',
      documentation: '',
      invocation: 'instance',
      declaration: 'width integer',
      annotations: [],
    },
    {
      source: '.emmylua/CPUTexture.d.lua',
      line: 8,
      kind: 'field',
      owner: 'CPUTexture',
      name: 'height',
      documentation: '',
      invocation: 'instance',
      declaration: 'height integer',
      annotations: [],
    },
    {
      source: '.emmylua/CPUTexture.d.lua',
      line: 9,
      kind: 'field',
      owner: 'CPUTexture',
      name: 'numMips',
      documentation: '',
      invocation: 'instance',
      declaration: 'numMips integer',
      annotations: [],
    },
    {
      source: '.emmylua/CPUTexture.d.lua',
      line: 10,
      kind: 'value',
      owner: '',
      name: 'CPUTexture',
      documentation: '',
      invocation: 'global',
      declaration: 'CPUTexture = {}',
      annotations: [],
    },
    {
      source: '.emmylua/CPUTexture.d.lua',
      line: 15,
      kind: 'function',
      owner: 'CPUTexture',
      name: 'GetFormat',
      documentation:
        "Return the format of the stored pixels. After a readback this is the GPU storage format, which is BGRA8\nwhen the GPU does not support the texture's format.",
      invocation: 'instance',
      declaration: 'CPUTexture:GetFormat() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/CPUTexture.d.lua',
      line: 19,
      kind: 'function',
      owner: 'CPUTexture',
      name: 'GetWidth',
      documentation: 'Return the pixel width of mip zero.',
      invocation: 'instance',
      declaration: 'CPUTexture:GetWidth() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/CPUTexture.d.lua',
      line: 23,
      kind: 'function',
      owner: 'CPUTexture',
      name: 'GetHeight',
      documentation: 'Return the pixel height of mip zero.',
      invocation: 'instance',
      declaration: 'CPUTexture:GetHeight() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/CPUTexture.d.lua',
      line: 27,
      kind: 'function',
      owner: 'CPUTexture',
      name: 'GetNumMips',
      documentation: 'Return the number of stored mip levels.',
      invocation: 'instance',
      declaration: 'CPUTexture:GetNumMips() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/CPUTexture.d.lua',
      line: 34,
      kind: 'function',
      owner: 'CPUTexture',
      name: 'SaveNPY',
      documentation:
        'Save R32F/RGBA16F/RGBA32F bits as NPY (height, width, channels), without conversion or row flipping.\nReturn false for unsupported layout, format, mip or file write failure. Call during the readback callback.',
      invocation: 'instance',
      declaration: 'CPUTexture:SaveNPY(filePath, level) end',
      annotations: ['@param filePath string', '@param level? integer', '@return boolean'],
    },
  ]
}
