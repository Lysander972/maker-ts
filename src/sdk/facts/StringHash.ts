import type { MakerApiEntry } from '../MakerApiFacts.ts'
// ---@meta
// --- Auto-generated from Math/StringHash
// ---@class StringHash
// ---@overload fun(rhs: StringHash|string): StringHash
// ---@overload fun(str: string): StringHash
// ---@overload fun(): StringHash
// ---@field ZERO StringHash|string
// ---@field value integer
// ---@operator add(StringHash|string): StringHash|string
// ---@operator eq(StringHash|string): boolean
// ---@operator lt(StringHash|string): boolean
// ---@overload fun(self: StringHash, rhs: StringHash|string): StringHash
// ---@overload fun(rhs: StringHash|string): StringHash
// ---@overload fun(self: StringHash, str: string): StringHash
// ---@overload fun(str: string): StringHash
// ---@return StringHash
// ---@return integer
// ---@return string
// ---@return integer
// ---@param str string
// ---@param hash? integer
// ---@return integer
export class SourceFacts {
  private constructor() {}
  public static readonly entries: readonly MakerApiEntry[] = [
    {
      source: '.emmylua/StringHash.d.lua',
      line: 5,
      kind: 'class',
      owner: '',
      name: 'StringHash',
      documentation: '',
      invocation: 'global',
      declaration: 'StringHash',
      annotations: [],
    },
    {
      source: '.emmylua/StringHash.d.lua',
      line: 9,
      kind: 'field',
      owner: 'StringHash',
      name: 'ZERO',
      documentation: '',
      invocation: 'instance',
      declaration: 'ZERO StringHash|string',
      annotations: [],
    },
    {
      source: '.emmylua/StringHash.d.lua',
      line: 10,
      kind: 'field',
      owner: 'StringHash',
      name: 'value',
      documentation: '',
      invocation: 'instance',
      declaration: 'value integer',
      annotations: [],
    },
    {
      source: '.emmylua/StringHash.d.lua',
      line: 11,
      kind: 'operator',
      owner: 'StringHash',
      name: 'add(StringHash|string)',
      documentation: '',
      invocation: 'instance',
      declaration: 'add(StringHash|string): StringHash|string',
      annotations: [],
    },
    {
      source: '.emmylua/StringHash.d.lua',
      line: 12,
      kind: 'operator',
      owner: 'StringHash',
      name: 'eq(StringHash|string)',
      documentation: '',
      invocation: 'instance',
      declaration: 'eq(StringHash|string): boolean',
      annotations: [],
    },
    {
      source: '.emmylua/StringHash.d.lua',
      line: 13,
      kind: 'operator',
      owner: 'StringHash',
      name: 'lt(StringHash|string)',
      documentation: '',
      invocation: 'instance',
      declaration: 'lt(StringHash|string): boolean',
      annotations: [],
    },
    {
      source: '.emmylua/StringHash.d.lua',
      line: 14,
      kind: 'value',
      owner: '',
      name: 'StringHash',
      documentation: '',
      invocation: 'global',
      declaration: 'StringHash = {}',
      annotations: [
        '@overload fun(rhs: StringHash|string): StringHash',
        '@overload fun(str: string): StringHash',
        '@overload fun(): StringHash',
      ],
    },
    {
      source: '.emmylua/StringHash.d.lua',
      line: 21,
      kind: 'function',
      owner: 'StringHash',
      name: 'new',
      documentation: '',
      invocation: 'static',
      declaration: 'StringHash.new() end',
      annotations: [
        '@overload fun(self: StringHash, rhs: StringHash|string): StringHash',
        '@overload fun(rhs: StringHash|string): StringHash',
        '@overload fun(self: StringHash, str: string): StringHash',
        '@overload fun(str: string): StringHash',
        '@return StringHash',
      ],
    },
    {
      source: '.emmylua/StringHash.d.lua',
      line: 24,
      kind: 'function',
      owner: 'StringHash',
      name: 'Value',
      documentation: '',
      invocation: 'instance',
      declaration: 'StringHash:Value() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/StringHash.d.lua',
      line: 27,
      kind: 'function',
      owner: 'StringHash',
      name: 'ToString',
      documentation: '',
      invocation: 'instance',
      declaration: 'StringHash:ToString() end',
      annotations: ['@return string'],
    },
    {
      source: '.emmylua/StringHash.d.lua',
      line: 30,
      kind: 'function',
      owner: 'StringHash',
      name: 'ToHash',
      documentation: '',
      invocation: 'instance',
      declaration: 'StringHash:ToHash() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/StringHash.d.lua',
      line: 35,
      kind: 'function',
      owner: 'StringHash',
      name: 'Calculate',
      documentation: '',
      invocation: 'instance',
      declaration: 'StringHash:Calculate(str, hash) end',
      annotations: ['@param str string', '@param hash? integer', '@return integer'],
    },
  ]
}
