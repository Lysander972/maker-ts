import type { MakerApiEntry } from '../MakerApiFacts.ts'
// ---@meta
// --- Auto-generated from IO/Compression
// -- Global functions
// ---@param src VectorBuffer
// ---@return VectorBuffer
// ---@param src VectorBuffer
// ---@return VectorBuffer
export class SourceFacts {
  private constructor() {}
  public static readonly entries: readonly MakerApiEntry[] = [
    {
      source: '.emmylua/Compression.d.lua',
      line: 8,
      kind: 'function',
      owner: '',
      name: 'CompressVectorBuffer',
      documentation: '',
      invocation: 'global',
      declaration: 'CompressVectorBuffer(src) end',
      annotations: ['@param src VectorBuffer', '@return VectorBuffer'],
    },
    {
      source: '.emmylua/Compression.d.lua',
      line: 12,
      kind: 'function',
      owner: '',
      name: 'DecompressVectorBuffer',
      documentation: '',
      invocation: 'global',
      declaration: 'DecompressVectorBuffer(src) end',
      annotations: ['@param src VectorBuffer', '@return VectorBuffer'],
    },
  ]
}
