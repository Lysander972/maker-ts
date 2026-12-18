import type { MakerApiEntry } from '../MakerApiFacts.ts'
// ---@meta
// -- Lua version API compatibility.
// ---@param x number
// ---@param y number
// ---@return number
// ---@param y number
// ---@param x? number
// ---@return number
// ---@param x number
// ---@return number
// ---@param x number
// ---@return number
// ---@param x number
// ---@return number
// ---@param x number
// ---@return number, integer
// ---@param x number
// ---@param e integer
// ---@return number
// ---@param x number
// ---@return number
export class SourceFacts {
  private constructor() {}
  public static readonly entries: readonly MakerApiEntry[] = [
    {
      source: '.emmylua/lua_compat.d.lua',
      line: 8,
      kind: 'function',
      owner: 'math',
      name: 'pow',
      documentation: '',
      invocation: 'static',
      declaration: 'math.pow(x, y) end',
      annotations: ['@param x number', '@param y number', '@return number'],
    },
    {
      source: '.emmylua/lua_compat.d.lua',
      line: 13,
      kind: 'function',
      owner: 'math',
      name: 'atan2',
      documentation: '',
      invocation: 'static',
      declaration: 'math.atan2(y, x) end',
      annotations: ['@param y number', '@param x? number', '@return number'],
    },
    {
      source: '.emmylua/lua_compat.d.lua',
      line: 17,
      kind: 'function',
      owner: 'math',
      name: 'cosh',
      documentation: '',
      invocation: 'static',
      declaration: 'math.cosh(x) end',
      annotations: ['@param x number', '@return number'],
    },
    {
      source: '.emmylua/lua_compat.d.lua',
      line: 21,
      kind: 'function',
      owner: 'math',
      name: 'sinh',
      documentation: '',
      invocation: 'static',
      declaration: 'math.sinh(x) end',
      annotations: ['@param x number', '@return number'],
    },
    {
      source: '.emmylua/lua_compat.d.lua',
      line: 25,
      kind: 'function',
      owner: 'math',
      name: 'tanh',
      documentation: '',
      invocation: 'static',
      declaration: 'math.tanh(x) end',
      annotations: ['@param x number', '@return number'],
    },
    {
      source: '.emmylua/lua_compat.d.lua',
      line: 29,
      kind: 'function',
      owner: 'math',
      name: 'frexp',
      documentation: '',
      invocation: 'static',
      declaration: 'math.frexp(x) end',
      annotations: ['@param x number', '@return number, integer'],
    },
    {
      source: '.emmylua/lua_compat.d.lua',
      line: 34,
      kind: 'function',
      owner: 'math',
      name: 'ldexp',
      documentation: '',
      invocation: 'static',
      declaration: 'math.ldexp(x, e) end',
      annotations: ['@param x number', '@param e integer', '@return number'],
    },
    {
      source: '.emmylua/lua_compat.d.lua',
      line: 38,
      kind: 'function',
      owner: 'math',
      name: 'log10',
      documentation: '',
      invocation: 'static',
      declaration: 'math.log10(x) end',
      annotations: ['@param x number', '@return number'],
    },
  ]
}
