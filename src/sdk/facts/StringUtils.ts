import type { MakerApiEntry } from '../MakerApiFacts.ts'
// ---@meta
// --- Auto-generated from Core/StringUtils
// -- Global functions
// ---@param source string
// ---@return boolean
// ---@param source string
// ---@return number
// ---@param source string
// ---@param base? integer
// ---@return integer
// ---@param source string
// ---@param base? integer
// ---@return integer
// ---@param source string
// ---@param base? integer
// ---@return integer
// ---@param source string
// ---@param base? integer
// ---@return integer
// ---@param source string
// ---@return Color
// ---@param source string
// ---@return IntRect
// ---@param source string
// ---@return IntVector2
// ---@param source string
// ---@return IntVector3
// ---@param source string
// ---@return Quaternion
// ---@param source string
// ---@return Rect
// ---@param source string
// ---@return Vector2
// ---@param source string
// ---@return Vector3
// ---@param source string
// ---@param allowMissingCoords? boolean
// ---@return Vector4
// ---@param source string
// ---@return Matrix3
// ---@param source string
// ---@return Matrix3x4
// ---@param source string
// ---@return Matrix4
// ---@param value function|string -- function or function name
// ---@return string
// ---@param value integer
// ---@return string
// ---@param ch integer
// ---@return boolean
// ---@param ch integer
// ---@return boolean
// ---@param ch integer
// ---@return integer
// ---@param ch integer
// ---@return integer
export class SourceFacts {
  private constructor() {}
  public static readonly entries: readonly MakerApiEntry[] = [
    {
      source: '.emmylua/StringUtils.d.lua',
      line: 8,
      kind: 'function',
      owner: '',
      name: 'ToBool',
      documentation: '',
      invocation: 'global',
      declaration: 'ToBool(source) end',
      annotations: ['@param source string', '@return boolean'],
    },
    {
      source: '.emmylua/StringUtils.d.lua',
      line: 12,
      kind: 'function',
      owner: '',
      name: 'ToFloat',
      documentation: '',
      invocation: 'global',
      declaration: 'ToFloat(source) end',
      annotations: ['@param source string', '@return number'],
    },
    {
      source: '.emmylua/StringUtils.d.lua',
      line: 17,
      kind: 'function',
      owner: '',
      name: 'ToInt',
      documentation: '',
      invocation: 'global',
      declaration: 'ToInt(source, base) end',
      annotations: ['@param source string', '@param base? integer', '@return integer'],
    },
    {
      source: '.emmylua/StringUtils.d.lua',
      line: 22,
      kind: 'function',
      owner: '',
      name: 'ToUInt',
      documentation: '',
      invocation: 'global',
      declaration: 'ToUInt(source, base) end',
      annotations: ['@param source string', '@param base? integer', '@return integer'],
    },
    {
      source: '.emmylua/StringUtils.d.lua',
      line: 27,
      kind: 'function',
      owner: '',
      name: 'ToInt64',
      documentation: '',
      invocation: 'global',
      declaration: 'ToInt64(source, base) end',
      annotations: ['@param source string', '@param base? integer', '@return integer'],
    },
    {
      source: '.emmylua/StringUtils.d.lua',
      line: 32,
      kind: 'function',
      owner: '',
      name: 'ToUInt64',
      documentation: '',
      invocation: 'global',
      declaration: 'ToUInt64(source, base) end',
      annotations: ['@param source string', '@param base? integer', '@return integer'],
    },
    {
      source: '.emmylua/StringUtils.d.lua',
      line: 36,
      kind: 'function',
      owner: '',
      name: 'ToColor',
      documentation: '',
      invocation: 'global',
      declaration: 'ToColor(source) end',
      annotations: ['@param source string', '@return Color'],
    },
    {
      source: '.emmylua/StringUtils.d.lua',
      line: 40,
      kind: 'function',
      owner: '',
      name: 'ToIntRect',
      documentation: '',
      invocation: 'global',
      declaration: 'ToIntRect(source) end',
      annotations: ['@param source string', '@return IntRect'],
    },
    {
      source: '.emmylua/StringUtils.d.lua',
      line: 44,
      kind: 'function',
      owner: '',
      name: 'ToIntVector2',
      documentation: '',
      invocation: 'global',
      declaration: 'ToIntVector2(source) end',
      annotations: ['@param source string', '@return IntVector2'],
    },
    {
      source: '.emmylua/StringUtils.d.lua',
      line: 48,
      kind: 'function',
      owner: '',
      name: 'ToIntVector3',
      documentation: '',
      invocation: 'global',
      declaration: 'ToIntVector3(source) end',
      annotations: ['@param source string', '@return IntVector3'],
    },
    {
      source: '.emmylua/StringUtils.d.lua',
      line: 52,
      kind: 'function',
      owner: '',
      name: 'ToQuaternion',
      documentation: '',
      invocation: 'global',
      declaration: 'ToQuaternion(source) end',
      annotations: ['@param source string', '@return Quaternion'],
    },
    {
      source: '.emmylua/StringUtils.d.lua',
      line: 56,
      kind: 'function',
      owner: '',
      name: 'ToRect',
      documentation: '',
      invocation: 'global',
      declaration: 'ToRect(source) end',
      annotations: ['@param source string', '@return Rect'],
    },
    {
      source: '.emmylua/StringUtils.d.lua',
      line: 60,
      kind: 'function',
      owner: '',
      name: 'ToVector2',
      documentation: '',
      invocation: 'global',
      declaration: 'ToVector2(source) end',
      annotations: ['@param source string', '@return Vector2'],
    },
    {
      source: '.emmylua/StringUtils.d.lua',
      line: 64,
      kind: 'function',
      owner: '',
      name: 'ToVector3',
      documentation: '',
      invocation: 'global',
      declaration: 'ToVector3(source) end',
      annotations: ['@param source string', '@return Vector3'],
    },
    {
      source: '.emmylua/StringUtils.d.lua',
      line: 69,
      kind: 'function',
      owner: '',
      name: 'ToVector4',
      documentation: '',
      invocation: 'global',
      declaration: 'ToVector4(source, allowMissingCoords) end',
      annotations: [
        '@param source string',
        '@param allowMissingCoords? boolean',
        '@return Vector4',
      ],
    },
    {
      source: '.emmylua/StringUtils.d.lua',
      line: 73,
      kind: 'function',
      owner: '',
      name: 'ToMatrix3',
      documentation: '',
      invocation: 'global',
      declaration: 'ToMatrix3(source) end',
      annotations: ['@param source string', '@return Matrix3'],
    },
    {
      source: '.emmylua/StringUtils.d.lua',
      line: 77,
      kind: 'function',
      owner: '',
      name: 'ToMatrix3x4',
      documentation: '',
      invocation: 'global',
      declaration: 'ToMatrix3x4(source) end',
      annotations: ['@param source string', '@return Matrix3x4'],
    },
    {
      source: '.emmylua/StringUtils.d.lua',
      line: 81,
      kind: 'function',
      owner: '',
      name: 'ToMatrix4',
      documentation: '',
      invocation: 'global',
      declaration: 'ToMatrix4(source) end',
      annotations: ['@param source string', '@return Matrix4'],
    },
    {
      source: '.emmylua/StringUtils.d.lua',
      line: 85,
      kind: 'function',
      owner: '',
      name: 'ToString',
      documentation: '',
      invocation: 'global',
      declaration: 'ToString(value) end',
      annotations: ['@param value function|string -- function or function name', '@return string'],
    },
    {
      source: '.emmylua/StringUtils.d.lua',
      line: 89,
      kind: 'function',
      owner: '',
      name: 'ToStringHex',
      documentation: '',
      invocation: 'global',
      declaration: 'ToStringHex(value) end',
      annotations: ['@param value integer', '@return string'],
    },
    {
      source: '.emmylua/StringUtils.d.lua',
      line: 93,
      kind: 'function',
      owner: '',
      name: 'IsAlpha',
      documentation: '',
      invocation: 'global',
      declaration: 'IsAlpha(ch) end',
      annotations: ['@param ch integer', '@return boolean'],
    },
    {
      source: '.emmylua/StringUtils.d.lua',
      line: 97,
      kind: 'function',
      owner: '',
      name: 'IsDigit',
      documentation: '',
      invocation: 'global',
      declaration: 'IsDigit(ch) end',
      annotations: ['@param ch integer', '@return boolean'],
    },
    {
      source: '.emmylua/StringUtils.d.lua',
      line: 101,
      kind: 'function',
      owner: '',
      name: 'ToUpper',
      documentation: '',
      invocation: 'global',
      declaration: 'ToUpper(ch) end',
      annotations: ['@param ch integer', '@return integer'],
    },
    {
      source: '.emmylua/StringUtils.d.lua',
      line: 105,
      kind: 'function',
      owner: '',
      name: 'ToLower',
      documentation: '',
      invocation: 'global',
      declaration: 'ToLower(ch) end',
      annotations: ['@param ch integer', '@return integer'],
    },
  ]
}
