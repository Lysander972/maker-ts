import type { MakerApiEntry } from '../MakerApiFacts.ts'
// ---@meta
// --- Auto-generated from IO/VectorBuffer
// ---@class VectorBuffer
// ---@overload fun(source: Deserializer, size: integer): VectorBuffer
// ---@overload fun(): VectorBuffer
// ---@field name string
// ---@field checksum integer
// ---@field position integer
// ---@field size integer
// ---@field eof boolean
// ---@overload fun(self: VectorBuffer, source: Deserializer, size: integer): VectorBuffer
// ---@overload fun(source: Deserializer, size: integer): VectorBuffer
// ---@return VectorBuffer
// ---@param source Deserializer
// ---@param size integer
// ---@return nil
// ---@return nil
// ---@param size integer
// ---@return nil
// ---@return any
// ---@return any
// ---@param size integer
// ---@return VectorBuffer
// ---@param position integer
// ---@return integer
// ---@param delta integer
// ---@return integer
// ---@return string
// ---@return integer
// ---@return integer
// ---@return integer
// ---@return integer
// ---@return boolean
// ---@return integer
// ---@return integer
// ---@return integer
// ---@return integer
// ---@return integer
// ---@return integer
// ---@return integer
// ---@return number
// ---@return boolean
// ---@return number
// ---@return number
// ---@return IntRect
// ---@return IntVector2
// ---@return IntVector3
// ---@return Rect
// ---@return Vector2
// ---@return Vector3
// ---@param maxAbsCoord number
// ---@return Vector3
// ---@return Vector4
// ---@return Quaternion
// ---@return Quaternion
// ---@return Matrix3
// ---@return Matrix3x4
// ---@return Matrix4
// ---@return Color
// ---@return BoundingBox
// ---@return string
// ---@return string
// ---@return StringHash|string
// ---@return VectorBuffer
// ---@return ResourceRef
// ---@return ResourceRefList
// ---@return Variant
// ---@param type VariantType
// ---@return Variant
// ---@return VariantVector
// ---@return VariantMap
// ---@return integer
// ---@return integer
// ---@return string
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
      source: '.emmylua/VectorBuffer.d.lua',
      line: 5,
      kind: 'class',
      owner: '',
      name: 'VectorBuffer',
      documentation: '',
      invocation: 'global',
      declaration: 'VectorBuffer',
      annotations: [],
    },
    {
      source: '.emmylua/VectorBuffer.d.lua',
      line: 8,
      kind: 'field',
      owner: 'VectorBuffer',
      name: 'name',
      documentation: '',
      invocation: 'instance',
      declaration: 'name string',
      annotations: [],
    },
    {
      source: '.emmylua/VectorBuffer.d.lua',
      line: 9,
      kind: 'field',
      owner: 'VectorBuffer',
      name: 'checksum',
      documentation: '',
      invocation: 'instance',
      declaration: 'checksum integer',
      annotations: [],
    },
    {
      source: '.emmylua/VectorBuffer.d.lua',
      line: 10,
      kind: 'field',
      owner: 'VectorBuffer',
      name: 'position',
      documentation: '',
      invocation: 'instance',
      declaration: 'position integer',
      annotations: [],
    },
    {
      source: '.emmylua/VectorBuffer.d.lua',
      line: 11,
      kind: 'field',
      owner: 'VectorBuffer',
      name: 'size',
      documentation: '',
      invocation: 'instance',
      declaration: 'size integer',
      annotations: [],
    },
    {
      source: '.emmylua/VectorBuffer.d.lua',
      line: 12,
      kind: 'field',
      owner: 'VectorBuffer',
      name: 'eof',
      documentation: '',
      invocation: 'instance',
      declaration: 'eof boolean',
      annotations: [],
    },
    {
      source: '.emmylua/VectorBuffer.d.lua',
      line: 13,
      kind: 'value',
      owner: '',
      name: 'VectorBuffer',
      documentation: '',
      invocation: 'global',
      declaration: 'VectorBuffer = {}',
      annotations: [
        '@overload fun(source: Deserializer, size: integer): VectorBuffer',
        '@overload fun(): VectorBuffer',
      ],
    },
    {
      source: '.emmylua/VectorBuffer.d.lua',
      line: 18,
      kind: 'function',
      owner: 'VectorBuffer',
      name: 'new',
      documentation: '',
      invocation: 'static',
      declaration: 'VectorBuffer.new() end',
      annotations: [
        '@overload fun(self: VectorBuffer, source: Deserializer, size: integer): VectorBuffer',
        '@overload fun(source: Deserializer, size: integer): VectorBuffer',
        '@return VectorBuffer',
      ],
    },
    {
      source: '.emmylua/VectorBuffer.d.lua',
      line: 23,
      kind: 'function',
      owner: 'VectorBuffer',
      name: 'SetData',
      documentation: '',
      invocation: 'instance',
      declaration: 'VectorBuffer:SetData(source, size) end',
      annotations: ['@param source Deserializer', '@param size integer', '@return nil'],
    },
    {
      source: '.emmylua/VectorBuffer.d.lua',
      line: 26,
      kind: 'function',
      owner: 'VectorBuffer',
      name: 'Clear',
      documentation: '',
      invocation: 'instance',
      declaration: 'VectorBuffer:Clear() end',
      annotations: ['@return nil'],
    },
    {
      source: '.emmylua/VectorBuffer.d.lua',
      line: 30,
      kind: 'function',
      owner: 'VectorBuffer',
      name: 'Resize',
      documentation: '',
      invocation: 'instance',
      declaration: 'VectorBuffer:Resize(size) end',
      annotations: ['@param size integer', '@return nil'],
    },
    {
      source: '.emmylua/VectorBuffer.d.lua',
      line: 33,
      kind: 'function',
      owner: 'VectorBuffer',
      name: 'GetData',
      documentation: '',
      invocation: 'instance',
      declaration: 'VectorBuffer:GetData() end',
      annotations: ['@return any'],
    },
    {
      source: '.emmylua/VectorBuffer.d.lua',
      line: 36,
      kind: 'function',
      owner: 'VectorBuffer',
      name: 'GetModifiableData',
      documentation: '',
      invocation: 'instance',
      declaration: 'VectorBuffer:GetModifiableData() end',
      annotations: ['@return any'],
    },
    {
      source: '.emmylua/VectorBuffer.d.lua',
      line: 40,
      kind: 'function',
      owner: 'VectorBuffer',
      name: 'Read',
      documentation: '',
      invocation: 'instance',
      declaration: 'VectorBuffer:Read(size) end',
      annotations: ['@param size integer', '@return VectorBuffer'],
    },
    {
      source: '.emmylua/VectorBuffer.d.lua',
      line: 44,
      kind: 'function',
      owner: 'VectorBuffer',
      name: 'Seek',
      documentation: '',
      invocation: 'instance',
      declaration: 'VectorBuffer:Seek(position) end',
      annotations: ['@param position integer', '@return integer'],
    },
    {
      source: '.emmylua/VectorBuffer.d.lua',
      line: 48,
      kind: 'function',
      owner: 'VectorBuffer',
      name: 'SeekRelative',
      documentation: '',
      invocation: 'instance',
      declaration: 'VectorBuffer:SeekRelative(delta) end',
      annotations: ['@param delta integer', '@return integer'],
    },
    {
      source: '.emmylua/VectorBuffer.d.lua',
      line: 51,
      kind: 'function',
      owner: 'VectorBuffer',
      name: 'GetName',
      documentation: '',
      invocation: 'instance',
      declaration: 'VectorBuffer:GetName() end',
      annotations: ['@return string'],
    },
    {
      source: '.emmylua/VectorBuffer.d.lua',
      line: 54,
      kind: 'function',
      owner: 'VectorBuffer',
      name: 'GetChecksum',
      documentation: '',
      invocation: 'instance',
      declaration: 'VectorBuffer:GetChecksum() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/VectorBuffer.d.lua',
      line: 57,
      kind: 'function',
      owner: 'VectorBuffer',
      name: 'GetPosition',
      documentation: '',
      invocation: 'instance',
      declaration: 'VectorBuffer:GetPosition() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/VectorBuffer.d.lua',
      line: 60,
      kind: 'function',
      owner: 'VectorBuffer',
      name: 'Tell',
      documentation: '',
      invocation: 'instance',
      declaration: 'VectorBuffer:Tell() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/VectorBuffer.d.lua',
      line: 63,
      kind: 'function',
      owner: 'VectorBuffer',
      name: 'GetSize',
      documentation: '',
      invocation: 'instance',
      declaration: 'VectorBuffer:GetSize() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/VectorBuffer.d.lua',
      line: 66,
      kind: 'function',
      owner: 'VectorBuffer',
      name: 'IsEof',
      documentation: '',
      invocation: 'instance',
      declaration: 'VectorBuffer:IsEof() end',
      annotations: ['@return boolean'],
    },
    {
      source: '.emmylua/VectorBuffer.d.lua',
      line: 69,
      kind: 'function',
      owner: 'VectorBuffer',
      name: 'ReadInt',
      documentation: '',
      invocation: 'instance',
      declaration: 'VectorBuffer:ReadInt() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/VectorBuffer.d.lua',
      line: 72,
      kind: 'function',
      owner: 'VectorBuffer',
      name: 'ReadInt64',
      documentation: '',
      invocation: 'instance',
      declaration: 'VectorBuffer:ReadInt64() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/VectorBuffer.d.lua',
      line: 75,
      kind: 'function',
      owner: 'VectorBuffer',
      name: 'ReadShort',
      documentation: '',
      invocation: 'instance',
      declaration: 'VectorBuffer:ReadShort() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/VectorBuffer.d.lua',
      line: 78,
      kind: 'function',
      owner: 'VectorBuffer',
      name: 'ReadByte',
      documentation: '',
      invocation: 'instance',
      declaration: 'VectorBuffer:ReadByte() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/VectorBuffer.d.lua',
      line: 81,
      kind: 'function',
      owner: 'VectorBuffer',
      name: 'ReadUInt',
      documentation: '',
      invocation: 'instance',
      declaration: 'VectorBuffer:ReadUInt() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/VectorBuffer.d.lua',
      line: 84,
      kind: 'function',
      owner: 'VectorBuffer',
      name: 'ReadUInt64',
      documentation: '',
      invocation: 'instance',
      declaration: 'VectorBuffer:ReadUInt64() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/VectorBuffer.d.lua',
      line: 87,
      kind: 'function',
      owner: 'VectorBuffer',
      name: 'ReadUShort',
      documentation: '',
      invocation: 'instance',
      declaration: 'VectorBuffer:ReadUShort() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/VectorBuffer.d.lua',
      line: 90,
      kind: 'function',
      owner: 'VectorBuffer',
      name: 'ReadUByte',
      documentation: '',
      invocation: 'instance',
      declaration: 'VectorBuffer:ReadUByte() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/VectorBuffer.d.lua',
      line: 93,
      kind: 'function',
      owner: 'VectorBuffer',
      name: 'ReadBool',
      documentation: '',
      invocation: 'instance',
      declaration: 'VectorBuffer:ReadBool() end',
      annotations: ['@return boolean'],
    },
    {
      source: '.emmylua/VectorBuffer.d.lua',
      line: 96,
      kind: 'function',
      owner: 'VectorBuffer',
      name: 'ReadFloat',
      documentation: '',
      invocation: 'instance',
      declaration: 'VectorBuffer:ReadFloat() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/VectorBuffer.d.lua',
      line: 99,
      kind: 'function',
      owner: 'VectorBuffer',
      name: 'ReadDouble',
      documentation: '',
      invocation: 'instance',
      declaration: 'VectorBuffer:ReadDouble() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/VectorBuffer.d.lua',
      line: 102,
      kind: 'function',
      owner: 'VectorBuffer',
      name: 'ReadIntRect',
      documentation: '',
      invocation: 'instance',
      declaration: 'VectorBuffer:ReadIntRect() end',
      annotations: ['@return IntRect'],
    },
    {
      source: '.emmylua/VectorBuffer.d.lua',
      line: 105,
      kind: 'function',
      owner: 'VectorBuffer',
      name: 'ReadIntVector2',
      documentation: '',
      invocation: 'instance',
      declaration: 'VectorBuffer:ReadIntVector2() end',
      annotations: ['@return IntVector2'],
    },
    {
      source: '.emmylua/VectorBuffer.d.lua',
      line: 108,
      kind: 'function',
      owner: 'VectorBuffer',
      name: 'ReadIntVector3',
      documentation: '',
      invocation: 'instance',
      declaration: 'VectorBuffer:ReadIntVector3() end',
      annotations: ['@return IntVector3'],
    },
    {
      source: '.emmylua/VectorBuffer.d.lua',
      line: 111,
      kind: 'function',
      owner: 'VectorBuffer',
      name: 'ReadRect',
      documentation: '',
      invocation: 'instance',
      declaration: 'VectorBuffer:ReadRect() end',
      annotations: ['@return Rect'],
    },
    {
      source: '.emmylua/VectorBuffer.d.lua',
      line: 114,
      kind: 'function',
      owner: 'VectorBuffer',
      name: 'ReadVector2',
      documentation: '',
      invocation: 'instance',
      declaration: 'VectorBuffer:ReadVector2() end',
      annotations: ['@return Vector2'],
    },
    {
      source: '.emmylua/VectorBuffer.d.lua',
      line: 117,
      kind: 'function',
      owner: 'VectorBuffer',
      name: 'ReadVector3',
      documentation: '',
      invocation: 'instance',
      declaration: 'VectorBuffer:ReadVector3() end',
      annotations: ['@return Vector3'],
    },
    {
      source: '.emmylua/VectorBuffer.d.lua',
      line: 121,
      kind: 'function',
      owner: 'VectorBuffer',
      name: 'ReadPackedVector3',
      documentation: '',
      invocation: 'instance',
      declaration: 'VectorBuffer:ReadPackedVector3(maxAbsCoord) end',
      annotations: ['@param maxAbsCoord number', '@return Vector3'],
    },
    {
      source: '.emmylua/VectorBuffer.d.lua',
      line: 124,
      kind: 'function',
      owner: 'VectorBuffer',
      name: 'ReadVector4',
      documentation: '',
      invocation: 'instance',
      declaration: 'VectorBuffer:ReadVector4() end',
      annotations: ['@return Vector4'],
    },
    {
      source: '.emmylua/VectorBuffer.d.lua',
      line: 127,
      kind: 'function',
      owner: 'VectorBuffer',
      name: 'ReadQuaternion',
      documentation: '',
      invocation: 'instance',
      declaration: 'VectorBuffer:ReadQuaternion() end',
      annotations: ['@return Quaternion'],
    },
    {
      source: '.emmylua/VectorBuffer.d.lua',
      line: 130,
      kind: 'function',
      owner: 'VectorBuffer',
      name: 'ReadPackedQuaternion',
      documentation: '',
      invocation: 'instance',
      declaration: 'VectorBuffer:ReadPackedQuaternion() end',
      annotations: ['@return Quaternion'],
    },
    {
      source: '.emmylua/VectorBuffer.d.lua',
      line: 133,
      kind: 'function',
      owner: 'VectorBuffer',
      name: 'ReadMatrix3',
      documentation: '',
      invocation: 'instance',
      declaration: 'VectorBuffer:ReadMatrix3() end',
      annotations: ['@return Matrix3'],
    },
    {
      source: '.emmylua/VectorBuffer.d.lua',
      line: 136,
      kind: 'function',
      owner: 'VectorBuffer',
      name: 'ReadMatrix3x4',
      documentation: '',
      invocation: 'instance',
      declaration: 'VectorBuffer:ReadMatrix3x4() end',
      annotations: ['@return Matrix3x4'],
    },
    {
      source: '.emmylua/VectorBuffer.d.lua',
      line: 139,
      kind: 'function',
      owner: 'VectorBuffer',
      name: 'ReadMatrix4',
      documentation: '',
      invocation: 'instance',
      declaration: 'VectorBuffer:ReadMatrix4() end',
      annotations: ['@return Matrix4'],
    },
    {
      source: '.emmylua/VectorBuffer.d.lua',
      line: 142,
      kind: 'function',
      owner: 'VectorBuffer',
      name: 'ReadColor',
      documentation: '',
      invocation: 'instance',
      declaration: 'VectorBuffer:ReadColor() end',
      annotations: ['@return Color'],
    },
    {
      source: '.emmylua/VectorBuffer.d.lua',
      line: 145,
      kind: 'function',
      owner: 'VectorBuffer',
      name: 'ReadBoundingBox',
      documentation: '',
      invocation: 'instance',
      declaration: 'VectorBuffer:ReadBoundingBox() end',
      annotations: ['@return BoundingBox'],
    },
    {
      source: '.emmylua/VectorBuffer.d.lua',
      line: 148,
      kind: 'function',
      owner: 'VectorBuffer',
      name: 'ReadString',
      documentation: '',
      invocation: 'instance',
      declaration: 'VectorBuffer:ReadString() end',
      annotations: ['@return string'],
    },
    {
      source: '.emmylua/VectorBuffer.d.lua',
      line: 151,
      kind: 'function',
      owner: 'VectorBuffer',
      name: 'ReadFileID',
      documentation: '',
      invocation: 'instance',
      declaration: 'VectorBuffer:ReadFileID() end',
      annotations: ['@return string'],
    },
    {
      source: '.emmylua/VectorBuffer.d.lua',
      line: 154,
      kind: 'function',
      owner: 'VectorBuffer',
      name: 'ReadStringHash',
      documentation: '',
      invocation: 'instance',
      declaration: 'VectorBuffer:ReadStringHash() end',
      annotations: ['@return StringHash|string'],
    },
    {
      source: '.emmylua/VectorBuffer.d.lua',
      line: 157,
      kind: 'function',
      owner: 'VectorBuffer',
      name: 'ReadBuffer',
      documentation: '',
      invocation: 'instance',
      declaration: 'VectorBuffer:ReadBuffer() end',
      annotations: ['@return VectorBuffer'],
    },
    {
      source: '.emmylua/VectorBuffer.d.lua',
      line: 160,
      kind: 'function',
      owner: 'VectorBuffer',
      name: 'ReadResourceRef',
      documentation: '',
      invocation: 'instance',
      declaration: 'VectorBuffer:ReadResourceRef() end',
      annotations: ['@return ResourceRef'],
    },
    {
      source: '.emmylua/VectorBuffer.d.lua',
      line: 163,
      kind: 'function',
      owner: 'VectorBuffer',
      name: 'ReadResourceRefList',
      documentation: '',
      invocation: 'instance',
      declaration: 'VectorBuffer:ReadResourceRefList() end',
      annotations: ['@return ResourceRefList'],
    },
    {
      source: '.emmylua/VectorBuffer.d.lua',
      line: 166,
      kind: 'function',
      owner: 'VectorBuffer',
      name: 'ReadVariant',
      documentation: '',
      invocation: 'instance',
      declaration: 'VectorBuffer:ReadVariant() end',
      annotations: ['@return Variant'],
    },
    {
      source: '.emmylua/VectorBuffer.d.lua',
      line: 170,
      kind: 'function',
      owner: 'VectorBuffer',
      name: 'ReadVariant',
      documentation: '',
      invocation: 'instance',
      declaration: 'VectorBuffer:ReadVariant(type) end',
      annotations: ['@param type VariantType', '@return Variant'],
    },
    {
      source: '.emmylua/VectorBuffer.d.lua',
      line: 173,
      kind: 'function',
      owner: 'VectorBuffer',
      name: 'ReadVariantVector',
      documentation: '',
      invocation: 'instance',
      declaration: 'VectorBuffer:ReadVariantVector() end',
      annotations: ['@return VariantVector'],
    },
    {
      source: '.emmylua/VectorBuffer.d.lua',
      line: 176,
      kind: 'function',
      owner: 'VectorBuffer',
      name: 'ReadVariantMap',
      documentation: '',
      invocation: 'instance',
      declaration: 'VectorBuffer:ReadVariantMap() end',
      annotations: ['@return VariantMap'],
    },
    {
      source: '.emmylua/VectorBuffer.d.lua',
      line: 179,
      kind: 'function',
      owner: 'VectorBuffer',
      name: 'ReadVLE',
      documentation: '',
      invocation: 'instance',
      declaration: 'VectorBuffer:ReadVLE() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/VectorBuffer.d.lua',
      line: 182,
      kind: 'function',
      owner: 'VectorBuffer',
      name: 'ReadNetID',
      documentation: '',
      invocation: 'instance',
      declaration: 'VectorBuffer:ReadNetID() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/VectorBuffer.d.lua',
      line: 185,
      kind: 'function',
      owner: 'VectorBuffer',
      name: 'ReadLine',
      documentation: '',
      invocation: 'instance',
      declaration: 'VectorBuffer:ReadLine() end',
      annotations: ['@return string'],
    },
    {
      source: '.emmylua/VectorBuffer.d.lua',
      line: 189,
      kind: 'function',
      owner: 'VectorBuffer',
      name: 'Write',
      documentation: '',
      invocation: 'instance',
      declaration: 'VectorBuffer:Write(buffer) end',
      annotations: ['@param buffer VectorBuffer', '@return integer'],
    },
    {
      source: '.emmylua/VectorBuffer.d.lua',
      line: 193,
      kind: 'function',
      owner: 'VectorBuffer',
      name: 'WriteInt',
      documentation: '',
      invocation: 'instance',
      declaration: 'VectorBuffer:WriteInt(value) end',
      annotations: ['@param value integer', '@return boolean'],
    },
    {
      source: '.emmylua/VectorBuffer.d.lua',
      line: 197,
      kind: 'function',
      owner: 'VectorBuffer',
      name: 'WriteInt64',
      documentation: '',
      invocation: 'instance',
      declaration: 'VectorBuffer:WriteInt64(value) end',
      annotations: ['@param value integer', '@return boolean'],
    },
    {
      source: '.emmylua/VectorBuffer.d.lua',
      line: 201,
      kind: 'function',
      owner: 'VectorBuffer',
      name: 'WriteShort',
      documentation: '',
      invocation: 'instance',
      declaration: 'VectorBuffer:WriteShort(value) end',
      annotations: ['@param value integer', '@return boolean'],
    },
    {
      source: '.emmylua/VectorBuffer.d.lua',
      line: 205,
      kind: 'function',
      owner: 'VectorBuffer',
      name: 'WriteByte',
      documentation: '',
      invocation: 'instance',
      declaration: 'VectorBuffer:WriteByte(value) end',
      annotations: ['@param value integer', '@return boolean'],
    },
    {
      source: '.emmylua/VectorBuffer.d.lua',
      line: 209,
      kind: 'function',
      owner: 'VectorBuffer',
      name: 'WriteUInt',
      documentation: '',
      invocation: 'instance',
      declaration: 'VectorBuffer:WriteUInt(value) end',
      annotations: ['@param value integer', '@return boolean'],
    },
    {
      source: '.emmylua/VectorBuffer.d.lua',
      line: 213,
      kind: 'function',
      owner: 'VectorBuffer',
      name: 'WriteUInt64',
      documentation: '',
      invocation: 'instance',
      declaration: 'VectorBuffer:WriteUInt64(value) end',
      annotations: ['@param value integer', '@return boolean'],
    },
    {
      source: '.emmylua/VectorBuffer.d.lua',
      line: 217,
      kind: 'function',
      owner: 'VectorBuffer',
      name: 'WriteUShort',
      documentation: '',
      invocation: 'instance',
      declaration: 'VectorBuffer:WriteUShort(value) end',
      annotations: ['@param value integer -- unsigned short', '@return boolean'],
    },
    {
      source: '.emmylua/VectorBuffer.d.lua',
      line: 221,
      kind: 'function',
      owner: 'VectorBuffer',
      name: 'WriteUByte',
      documentation: '',
      invocation: 'instance',
      declaration: 'VectorBuffer:WriteUByte(value) end',
      annotations: ['@param value number -- unsigned char', '@return boolean'],
    },
    {
      source: '.emmylua/VectorBuffer.d.lua',
      line: 225,
      kind: 'function',
      owner: 'VectorBuffer',
      name: 'WriteBool',
      documentation: '',
      invocation: 'instance',
      declaration: 'VectorBuffer:WriteBool(value) end',
      annotations: ['@param value boolean', '@return boolean'],
    },
    {
      source: '.emmylua/VectorBuffer.d.lua',
      line: 229,
      kind: 'function',
      owner: 'VectorBuffer',
      name: 'WriteFloat',
      documentation: '',
      invocation: 'instance',
      declaration: 'VectorBuffer:WriteFloat(value) end',
      annotations: ['@param value number', '@return boolean'],
    },
    {
      source: '.emmylua/VectorBuffer.d.lua',
      line: 233,
      kind: 'function',
      owner: 'VectorBuffer',
      name: 'WriteDouble',
      documentation: '',
      invocation: 'instance',
      declaration: 'VectorBuffer:WriteDouble(value) end',
      annotations: ['@param value number', '@return boolean'],
    },
    {
      source: '.emmylua/VectorBuffer.d.lua',
      line: 237,
      kind: 'function',
      owner: 'VectorBuffer',
      name: 'WriteIntRect',
      documentation: '',
      invocation: 'instance',
      declaration: 'VectorBuffer:WriteIntRect(value) end',
      annotations: ['@param value IntRect', '@return boolean'],
    },
    {
      source: '.emmylua/VectorBuffer.d.lua',
      line: 241,
      kind: 'function',
      owner: 'VectorBuffer',
      name: 'WriteIntVector2',
      documentation: '',
      invocation: 'instance',
      declaration: 'VectorBuffer:WriteIntVector2(value) end',
      annotations: ['@param value IntVector2', '@return boolean'],
    },
    {
      source: '.emmylua/VectorBuffer.d.lua',
      line: 245,
      kind: 'function',
      owner: 'VectorBuffer',
      name: 'WriteIntVector3',
      documentation: '',
      invocation: 'instance',
      declaration: 'VectorBuffer:WriteIntVector3(value) end',
      annotations: ['@param value IntVector3', '@return boolean'],
    },
    {
      source: '.emmylua/VectorBuffer.d.lua',
      line: 249,
      kind: 'function',
      owner: 'VectorBuffer',
      name: 'WriteRect',
      documentation: '',
      invocation: 'instance',
      declaration: 'VectorBuffer:WriteRect(value) end',
      annotations: ['@param value Rect', '@return boolean'],
    },
    {
      source: '.emmylua/VectorBuffer.d.lua',
      line: 253,
      kind: 'function',
      owner: 'VectorBuffer',
      name: 'WriteVector2',
      documentation: '',
      invocation: 'instance',
      declaration: 'VectorBuffer:WriteVector2(value) end',
      annotations: ['@param value Vector2', '@return boolean'],
    },
    {
      source: '.emmylua/VectorBuffer.d.lua',
      line: 257,
      kind: 'function',
      owner: 'VectorBuffer',
      name: 'WriteVector3',
      documentation: '',
      invocation: 'instance',
      declaration: 'VectorBuffer:WriteVector3(value) end',
      annotations: ['@param value Vector3', '@return boolean'],
    },
    {
      source: '.emmylua/VectorBuffer.d.lua',
      line: 262,
      kind: 'function',
      owner: 'VectorBuffer',
      name: 'WritePackedVector3',
      documentation: '',
      invocation: 'instance',
      declaration: 'VectorBuffer:WritePackedVector3(value, maxAbsCoord) end',
      annotations: ['@param value Vector3', '@param maxAbsCoord number', '@return boolean'],
    },
    {
      source: '.emmylua/VectorBuffer.d.lua',
      line: 266,
      kind: 'function',
      owner: 'VectorBuffer',
      name: 'WriteVector4',
      documentation: '',
      invocation: 'instance',
      declaration: 'VectorBuffer:WriteVector4(value) end',
      annotations: ['@param value Vector4', '@return boolean'],
    },
    {
      source: '.emmylua/VectorBuffer.d.lua',
      line: 270,
      kind: 'function',
      owner: 'VectorBuffer',
      name: 'WriteQuaternion',
      documentation: '',
      invocation: 'instance',
      declaration: 'VectorBuffer:WriteQuaternion(value) end',
      annotations: ['@param value Quaternion', '@return boolean'],
    },
    {
      source: '.emmylua/VectorBuffer.d.lua',
      line: 274,
      kind: 'function',
      owner: 'VectorBuffer',
      name: 'WritePackedQuaternion',
      documentation: '',
      invocation: 'instance',
      declaration: 'VectorBuffer:WritePackedQuaternion(value) end',
      annotations: ['@param value Quaternion', '@return boolean'],
    },
    {
      source: '.emmylua/VectorBuffer.d.lua',
      line: 278,
      kind: 'function',
      owner: 'VectorBuffer',
      name: 'WriteMatrix3',
      documentation: '',
      invocation: 'instance',
      declaration: 'VectorBuffer:WriteMatrix3(value) end',
      annotations: ['@param value Matrix3', '@return boolean'],
    },
    {
      source: '.emmylua/VectorBuffer.d.lua',
      line: 282,
      kind: 'function',
      owner: 'VectorBuffer',
      name: 'WriteMatrix3x4',
      documentation: '',
      invocation: 'instance',
      declaration: 'VectorBuffer:WriteMatrix3x4(value) end',
      annotations: ['@param value Matrix3x4', '@return boolean'],
    },
    {
      source: '.emmylua/VectorBuffer.d.lua',
      line: 286,
      kind: 'function',
      owner: 'VectorBuffer',
      name: 'WriteMatrix4',
      documentation: '',
      invocation: 'instance',
      declaration: 'VectorBuffer:WriteMatrix4(value) end',
      annotations: ['@param value Matrix4', '@return boolean'],
    },
    {
      source: '.emmylua/VectorBuffer.d.lua',
      line: 290,
      kind: 'function',
      owner: 'VectorBuffer',
      name: 'WriteColor',
      documentation: '',
      invocation: 'instance',
      declaration: 'VectorBuffer:WriteColor(value) end',
      annotations: ['@param value Color', '@return boolean'],
    },
    {
      source: '.emmylua/VectorBuffer.d.lua',
      line: 294,
      kind: 'function',
      owner: 'VectorBuffer',
      name: 'WriteBoundingBox',
      documentation: '',
      invocation: 'instance',
      declaration: 'VectorBuffer:WriteBoundingBox(value) end',
      annotations: ['@param value BoundingBox', '@return boolean'],
    },
    {
      source: '.emmylua/VectorBuffer.d.lua',
      line: 298,
      kind: 'function',
      owner: 'VectorBuffer',
      name: 'WriteString',
      documentation: '',
      invocation: 'instance',
      declaration: 'VectorBuffer:WriteString(value) end',
      annotations: ['@param value string', '@return boolean'],
    },
    {
      source: '.emmylua/VectorBuffer.d.lua',
      line: 302,
      kind: 'function',
      owner: 'VectorBuffer',
      name: 'WriteFileID',
      documentation: '',
      invocation: 'instance',
      declaration: 'VectorBuffer:WriteFileID(value) end',
      annotations: ['@param value string', '@return boolean'],
    },
    {
      source: '.emmylua/VectorBuffer.d.lua',
      line: 306,
      kind: 'function',
      owner: 'VectorBuffer',
      name: 'WriteStringHash',
      documentation: '',
      invocation: 'instance',
      declaration: 'VectorBuffer:WriteStringHash(value) end',
      annotations: ['@param value StringHash|string', '@return boolean'],
    },
    {
      source: '.emmylua/VectorBuffer.d.lua',
      line: 310,
      kind: 'function',
      owner: 'VectorBuffer',
      name: 'WriteBuffer',
      documentation: '',
      invocation: 'instance',
      declaration: 'VectorBuffer:WriteBuffer(buffer) end',
      annotations: ['@param buffer VectorBuffer', '@return boolean'],
    },
    {
      source: '.emmylua/VectorBuffer.d.lua',
      line: 314,
      kind: 'function',
      owner: 'VectorBuffer',
      name: 'WriteResourceRef',
      documentation: '',
      invocation: 'instance',
      declaration: 'VectorBuffer:WriteResourceRef(value) end',
      annotations: ['@param value ResourceRef', '@return boolean'],
    },
    {
      source: '.emmylua/VectorBuffer.d.lua',
      line: 318,
      kind: 'function',
      owner: 'VectorBuffer',
      name: 'WriteResourceRefList',
      documentation: '',
      invocation: 'instance',
      declaration: 'VectorBuffer:WriteResourceRefList(value) end',
      annotations: ['@param value ResourceRefList', '@return boolean'],
    },
    {
      source: '.emmylua/VectorBuffer.d.lua',
      line: 322,
      kind: 'function',
      owner: 'VectorBuffer',
      name: 'WriteVariant',
      documentation: '',
      invocation: 'instance',
      declaration: 'VectorBuffer:WriteVariant(value) end',
      annotations: ['@param value VariantInput', '@return boolean'],
    },
    {
      source: '.emmylua/VectorBuffer.d.lua',
      line: 326,
      kind: 'function',
      owner: 'VectorBuffer',
      name: 'WriteVariantData',
      documentation: '',
      invocation: 'instance',
      declaration: 'VectorBuffer:WriteVariantData(value) end',
      annotations: ['@param value VariantInput', '@return boolean'],
    },
    {
      source: '.emmylua/VectorBuffer.d.lua',
      line: 330,
      kind: 'function',
      owner: 'VectorBuffer',
      name: 'WriteVariantVector',
      documentation: '',
      invocation: 'instance',
      declaration: 'VectorBuffer:WriteVariantVector(value) end',
      annotations: ['@param value VariantVector', '@return boolean'],
    },
    {
      source: '.emmylua/VectorBuffer.d.lua',
      line: 334,
      kind: 'function',
      owner: 'VectorBuffer',
      name: 'WriteVariantMap',
      documentation: '',
      invocation: 'instance',
      declaration: 'VectorBuffer:WriteVariantMap(value) end',
      annotations: ['@param value VariantMap', '@return boolean'],
    },
    {
      source: '.emmylua/VectorBuffer.d.lua',
      line: 338,
      kind: 'function',
      owner: 'VectorBuffer',
      name: 'WriteVLE',
      documentation: '',
      invocation: 'instance',
      declaration: 'VectorBuffer:WriteVLE(value) end',
      annotations: ['@param value integer', '@return boolean'],
    },
    {
      source: '.emmylua/VectorBuffer.d.lua',
      line: 342,
      kind: 'function',
      owner: 'VectorBuffer',
      name: 'WriteNetID',
      documentation: '',
      invocation: 'instance',
      declaration: 'VectorBuffer:WriteNetID(value) end',
      annotations: ['@param value integer', '@return boolean'],
    },
    {
      source: '.emmylua/VectorBuffer.d.lua',
      line: 346,
      kind: 'function',
      owner: 'VectorBuffer',
      name: 'WriteLine',
      documentation: '',
      invocation: 'instance',
      declaration: 'VectorBuffer:WriteLine(value) end',
      annotations: ['@param value string', '@return boolean'],
    },
  ]
}
