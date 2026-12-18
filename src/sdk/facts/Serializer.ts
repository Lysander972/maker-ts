import type { MakerApiEntry } from '../MakerApiFacts.ts'
// ---@meta
// --- Auto-generated from IO/Serializer
// ---@class Serializer
// ---@param buffer VectorBuffer
// ---@return integer
// ---@param value integer
// ---@return boolean
// ---@param value integer
// ---@return boolean
// ---@param value integer
// ---@return boolean
// ---@param value integer
// ---@return boolean
// ---@param value integer
// ---@return boolean
// ---@param value integer
// ---@return boolean
// ---@param value integer -- unsigned short
// ---@return boolean
// ---@param value number -- unsigned char
// ---@return boolean
// ---@param value boolean
// ---@return boolean
// ---@param value number
// ---@return boolean
// ---@param value number
// ---@return boolean
// ---@param value IntRect
// ---@return boolean
// ---@param value IntVector2
// ---@return boolean
// ---@param value IntVector3
// ---@return boolean
// ---@param value Rect
// ---@return boolean
// ---@param value Vector2
// ---@return boolean
// ---@param value Vector3
// ---@return boolean
// ---@param value Vector3
// ---@param maxAbsCoord number
// ---@return boolean
// ---@param value Vector4
// ---@return boolean
// ---@param value Quaternion
// ---@return boolean
// ---@param value Quaternion
// ---@return boolean
// ---@param value Matrix3
// ---@return boolean
// ---@param value Matrix3x4
// ---@return boolean
// ---@param value Matrix4
// ---@return boolean
// ---@param value Color
// ---@return boolean
// ---@param value BoundingBox
// ---@return boolean
// ---@param value string
// ---@return boolean
// ---@param value string
// ---@return boolean
// ---@param value StringHash|string
// ---@return boolean
// ---@param buffer VectorBuffer
// ---@return boolean
// ---@param value ResourceRef
// ---@return boolean
// ---@param value ResourceRefList
// ---@return boolean
// ---@param value VariantInput
// ---@return boolean
// ---@param value VariantInput
// ---@return boolean
// ---@param value VariantVector
// ---@return boolean
// ---@param value VariantMap
// ---@return boolean
// ---@param value integer
// ---@return boolean
// ---@param value integer
// ---@return boolean
// ---@param value string
// ---@return boolean
export class SourceFacts {
  private constructor() {}
  public static readonly entries: readonly MakerApiEntry[] = [
    {
      source: '.emmylua/Serializer.d.lua',
      line: 5,
      kind: 'class',
      owner: '',
      name: 'Serializer',
      documentation: '',
      invocation: 'global',
      declaration: 'Serializer',
      annotations: [],
    },
    {
      source: '.emmylua/Serializer.d.lua',
      line: 6,
      kind: 'value',
      owner: '',
      name: 'Serializer',
      documentation: '',
      invocation: 'global',
      declaration: 'Serializer = {}',
      annotations: [],
    },
    {
      source: '.emmylua/Serializer.d.lua',
      line: 10,
      kind: 'function',
      owner: 'Serializer',
      name: 'Write',
      documentation: '',
      invocation: 'instance',
      declaration: 'Serializer:Write(buffer) end',
      annotations: ['@param buffer VectorBuffer', '@return integer'],
    },
    {
      source: '.emmylua/Serializer.d.lua',
      line: 14,
      kind: 'function',
      owner: 'Serializer',
      name: 'WriteInt',
      documentation: '',
      invocation: 'instance',
      declaration: 'Serializer:WriteInt(value) end',
      annotations: ['@param value integer', '@return boolean'],
    },
    {
      source: '.emmylua/Serializer.d.lua',
      line: 18,
      kind: 'function',
      owner: 'Serializer',
      name: 'WriteInt64',
      documentation: '',
      invocation: 'instance',
      declaration: 'Serializer:WriteInt64(value) end',
      annotations: ['@param value integer', '@return boolean'],
    },
    {
      source: '.emmylua/Serializer.d.lua',
      line: 22,
      kind: 'function',
      owner: 'Serializer',
      name: 'WriteShort',
      documentation: '',
      invocation: 'instance',
      declaration: 'Serializer:WriteShort(value) end',
      annotations: ['@param value integer', '@return boolean'],
    },
    {
      source: '.emmylua/Serializer.d.lua',
      line: 26,
      kind: 'function',
      owner: 'Serializer',
      name: 'WriteByte',
      documentation: '',
      invocation: 'instance',
      declaration: 'Serializer:WriteByte(value) end',
      annotations: ['@param value integer', '@return boolean'],
    },
    {
      source: '.emmylua/Serializer.d.lua',
      line: 30,
      kind: 'function',
      owner: 'Serializer',
      name: 'WriteUInt',
      documentation: '',
      invocation: 'instance',
      declaration: 'Serializer:WriteUInt(value) end',
      annotations: ['@param value integer', '@return boolean'],
    },
    {
      source: '.emmylua/Serializer.d.lua',
      line: 34,
      kind: 'function',
      owner: 'Serializer',
      name: 'WriteUInt64',
      documentation: '',
      invocation: 'instance',
      declaration: 'Serializer:WriteUInt64(value) end',
      annotations: ['@param value integer', '@return boolean'],
    },
    {
      source: '.emmylua/Serializer.d.lua',
      line: 38,
      kind: 'function',
      owner: 'Serializer',
      name: 'WriteUShort',
      documentation: '',
      invocation: 'instance',
      declaration: 'Serializer:WriteUShort(value) end',
      annotations: ['@param value integer -- unsigned short', '@return boolean'],
    },
    {
      source: '.emmylua/Serializer.d.lua',
      line: 42,
      kind: 'function',
      owner: 'Serializer',
      name: 'WriteUByte',
      documentation: '',
      invocation: 'instance',
      declaration: 'Serializer:WriteUByte(value) end',
      annotations: ['@param value number -- unsigned char', '@return boolean'],
    },
    {
      source: '.emmylua/Serializer.d.lua',
      line: 46,
      kind: 'function',
      owner: 'Serializer',
      name: 'WriteBool',
      documentation: '',
      invocation: 'instance',
      declaration: 'Serializer:WriteBool(value) end',
      annotations: ['@param value boolean', '@return boolean'],
    },
    {
      source: '.emmylua/Serializer.d.lua',
      line: 50,
      kind: 'function',
      owner: 'Serializer',
      name: 'WriteFloat',
      documentation: '',
      invocation: 'instance',
      declaration: 'Serializer:WriteFloat(value) end',
      annotations: ['@param value number', '@return boolean'],
    },
    {
      source: '.emmylua/Serializer.d.lua',
      line: 54,
      kind: 'function',
      owner: 'Serializer',
      name: 'WriteDouble',
      documentation: '',
      invocation: 'instance',
      declaration: 'Serializer:WriteDouble(value) end',
      annotations: ['@param value number', '@return boolean'],
    },
    {
      source: '.emmylua/Serializer.d.lua',
      line: 58,
      kind: 'function',
      owner: 'Serializer',
      name: 'WriteIntRect',
      documentation: '',
      invocation: 'instance',
      declaration: 'Serializer:WriteIntRect(value) end',
      annotations: ['@param value IntRect', '@return boolean'],
    },
    {
      source: '.emmylua/Serializer.d.lua',
      line: 62,
      kind: 'function',
      owner: 'Serializer',
      name: 'WriteIntVector2',
      documentation: '',
      invocation: 'instance',
      declaration: 'Serializer:WriteIntVector2(value) end',
      annotations: ['@param value IntVector2', '@return boolean'],
    },
    {
      source: '.emmylua/Serializer.d.lua',
      line: 66,
      kind: 'function',
      owner: 'Serializer',
      name: 'WriteIntVector3',
      documentation: '',
      invocation: 'instance',
      declaration: 'Serializer:WriteIntVector3(value) end',
      annotations: ['@param value IntVector3', '@return boolean'],
    },
    {
      source: '.emmylua/Serializer.d.lua',
      line: 70,
      kind: 'function',
      owner: 'Serializer',
      name: 'WriteRect',
      documentation: '',
      invocation: 'instance',
      declaration: 'Serializer:WriteRect(value) end',
      annotations: ['@param value Rect', '@return boolean'],
    },
    {
      source: '.emmylua/Serializer.d.lua',
      line: 74,
      kind: 'function',
      owner: 'Serializer',
      name: 'WriteVector2',
      documentation: '',
      invocation: 'instance',
      declaration: 'Serializer:WriteVector2(value) end',
      annotations: ['@param value Vector2', '@return boolean'],
    },
    {
      source: '.emmylua/Serializer.d.lua',
      line: 78,
      kind: 'function',
      owner: 'Serializer',
      name: 'WriteVector3',
      documentation: '',
      invocation: 'instance',
      declaration: 'Serializer:WriteVector3(value) end',
      annotations: ['@param value Vector3', '@return boolean'],
    },
    {
      source: '.emmylua/Serializer.d.lua',
      line: 83,
      kind: 'function',
      owner: 'Serializer',
      name: 'WritePackedVector3',
      documentation: '',
      invocation: 'instance',
      declaration: 'Serializer:WritePackedVector3(value, maxAbsCoord) end',
      annotations: ['@param value Vector3', '@param maxAbsCoord number', '@return boolean'],
    },
    {
      source: '.emmylua/Serializer.d.lua',
      line: 87,
      kind: 'function',
      owner: 'Serializer',
      name: 'WriteVector4',
      documentation: '',
      invocation: 'instance',
      declaration: 'Serializer:WriteVector4(value) end',
      annotations: ['@param value Vector4', '@return boolean'],
    },
    {
      source: '.emmylua/Serializer.d.lua',
      line: 91,
      kind: 'function',
      owner: 'Serializer',
      name: 'WriteQuaternion',
      documentation: '',
      invocation: 'instance',
      declaration: 'Serializer:WriteQuaternion(value) end',
      annotations: ['@param value Quaternion', '@return boolean'],
    },
    {
      source: '.emmylua/Serializer.d.lua',
      line: 95,
      kind: 'function',
      owner: 'Serializer',
      name: 'WritePackedQuaternion',
      documentation: '',
      invocation: 'instance',
      declaration: 'Serializer:WritePackedQuaternion(value) end',
      annotations: ['@param value Quaternion', '@return boolean'],
    },
    {
      source: '.emmylua/Serializer.d.lua',
      line: 99,
      kind: 'function',
      owner: 'Serializer',
      name: 'WriteMatrix3',
      documentation: '',
      invocation: 'instance',
      declaration: 'Serializer:WriteMatrix3(value) end',
      annotations: ['@param value Matrix3', '@return boolean'],
    },
    {
      source: '.emmylua/Serializer.d.lua',
      line: 103,
      kind: 'function',
      owner: 'Serializer',
      name: 'WriteMatrix3x4',
      documentation: '',
      invocation: 'instance',
      declaration: 'Serializer:WriteMatrix3x4(value) end',
      annotations: ['@param value Matrix3x4', '@return boolean'],
    },
    {
      source: '.emmylua/Serializer.d.lua',
      line: 107,
      kind: 'function',
      owner: 'Serializer',
      name: 'WriteMatrix4',
      documentation: '',
      invocation: 'instance',
      declaration: 'Serializer:WriteMatrix4(value) end',
      annotations: ['@param value Matrix4', '@return boolean'],
    },
    {
      source: '.emmylua/Serializer.d.lua',
      line: 111,
      kind: 'function',
      owner: 'Serializer',
      name: 'WriteColor',
      documentation: '',
      invocation: 'instance',
      declaration: 'Serializer:WriteColor(value) end',
      annotations: ['@param value Color', '@return boolean'],
    },
    {
      source: '.emmylua/Serializer.d.lua',
      line: 115,
      kind: 'function',
      owner: 'Serializer',
      name: 'WriteBoundingBox',
      documentation: '',
      invocation: 'instance',
      declaration: 'Serializer:WriteBoundingBox(value) end',
      annotations: ['@param value BoundingBox', '@return boolean'],
    },
    {
      source: '.emmylua/Serializer.d.lua',
      line: 119,
      kind: 'function',
      owner: 'Serializer',
      name: 'WriteString',
      documentation: '',
      invocation: 'instance',
      declaration: 'Serializer:WriteString(value) end',
      annotations: ['@param value string', '@return boolean'],
    },
    {
      source: '.emmylua/Serializer.d.lua',
      line: 123,
      kind: 'function',
      owner: 'Serializer',
      name: 'WriteFileID',
      documentation: '',
      invocation: 'instance',
      declaration: 'Serializer:WriteFileID(value) end',
      annotations: ['@param value string', '@return boolean'],
    },
    {
      source: '.emmylua/Serializer.d.lua',
      line: 127,
      kind: 'function',
      owner: 'Serializer',
      name: 'WriteStringHash',
      documentation: '',
      invocation: 'instance',
      declaration: 'Serializer:WriteStringHash(value) end',
      annotations: ['@param value StringHash|string', '@return boolean'],
    },
    {
      source: '.emmylua/Serializer.d.lua',
      line: 131,
      kind: 'function',
      owner: 'Serializer',
      name: 'WriteBuffer',
      documentation: '',
      invocation: 'instance',
      declaration: 'Serializer:WriteBuffer(buffer) end',
      annotations: ['@param buffer VectorBuffer', '@return boolean'],
    },
    {
      source: '.emmylua/Serializer.d.lua',
      line: 135,
      kind: 'function',
      owner: 'Serializer',
      name: 'WriteResourceRef',
      documentation: '',
      invocation: 'instance',
      declaration: 'Serializer:WriteResourceRef(value) end',
      annotations: ['@param value ResourceRef', '@return boolean'],
    },
    {
      source: '.emmylua/Serializer.d.lua',
      line: 139,
      kind: 'function',
      owner: 'Serializer',
      name: 'WriteResourceRefList',
      documentation: '',
      invocation: 'instance',
      declaration: 'Serializer:WriteResourceRefList(value) end',
      annotations: ['@param value ResourceRefList', '@return boolean'],
    },
    {
      source: '.emmylua/Serializer.d.lua',
      line: 143,
      kind: 'function',
      owner: 'Serializer',
      name: 'WriteVariant',
      documentation: '',
      invocation: 'instance',
      declaration: 'Serializer:WriteVariant(value) end',
      annotations: ['@param value VariantInput', '@return boolean'],
    },
    {
      source: '.emmylua/Serializer.d.lua',
      line: 147,
      kind: 'function',
      owner: 'Serializer',
      name: 'WriteVariantData',
      documentation: '',
      invocation: 'instance',
      declaration: 'Serializer:WriteVariantData(value) end',
      annotations: ['@param value VariantInput', '@return boolean'],
    },
    {
      source: '.emmylua/Serializer.d.lua',
      line: 151,
      kind: 'function',
      owner: 'Serializer',
      name: 'WriteVariantVector',
      documentation: '',
      invocation: 'instance',
      declaration: 'Serializer:WriteVariantVector(value) end',
      annotations: ['@param value VariantVector', '@return boolean'],
    },
    {
      source: '.emmylua/Serializer.d.lua',
      line: 155,
      kind: 'function',
      owner: 'Serializer',
      name: 'WriteVariantMap',
      documentation: '',
      invocation: 'instance',
      declaration: 'Serializer:WriteVariantMap(value) end',
      annotations: ['@param value VariantMap', '@return boolean'],
    },
    {
      source: '.emmylua/Serializer.d.lua',
      line: 159,
      kind: 'function',
      owner: 'Serializer',
      name: 'WriteVLE',
      documentation: '',
      invocation: 'instance',
      declaration: 'Serializer:WriteVLE(value) end',
      annotations: ['@param value integer', '@return boolean'],
    },
    {
      source: '.emmylua/Serializer.d.lua',
      line: 163,
      kind: 'function',
      owner: 'Serializer',
      name: 'WriteNetID',
      documentation: '',
      invocation: 'instance',
      declaration: 'Serializer:WriteNetID(value) end',
      annotations: ['@param value integer', '@return boolean'],
    },
    {
      source: '.emmylua/Serializer.d.lua',
      line: 167,
      kind: 'function',
      owner: 'Serializer',
      name: 'WriteLine',
      documentation: '',
      invocation: 'instance',
      declaration: 'Serializer:WriteLine(value) end',
      annotations: ['@param value string', '@return boolean'],
    },
  ]
}
