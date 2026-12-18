import type { MakerApiEntry } from '../MakerApiFacts.ts'
// ---@meta
// --- Auto-generated from IO/NamedPipe
// ---@class NamedPipe : Object
// ---@overload fun(pipeName: string, isServer: boolean): NamedPipe
// ---@overload fun(): NamedPipe
// ---@field name string
// ---@field eof boolean
// ---@field open boolean
// ---@overload fun(self: NamedPipe, pipeName: string, isServer: boolean): NamedPipe
// ---@overload fun(pipeName: string, isServer: boolean): NamedPipe
// ---@return NamedPipe
// ---@param pipeName string
// ---@param isServer boolean
// ---@return boolean
// ---@return nil
// ---@return boolean
// ---@param size integer
// ---@return VectorBuffer
// ---@return string
// ---@return boolean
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
      source: '.emmylua/NamedPipe.d.lua',
      line: 5,
      kind: 'class',
      owner: '',
      name: 'NamedPipe',
      documentation: '',
      invocation: 'global',
      declaration: 'NamedPipe : Object',
      annotations: [],
    },
    {
      source: '.emmylua/NamedPipe.d.lua',
      line: 8,
      kind: 'field',
      owner: 'NamedPipe',
      name: 'name',
      documentation: '',
      invocation: 'instance',
      declaration: 'name string',
      annotations: [],
    },
    {
      source: '.emmylua/NamedPipe.d.lua',
      line: 9,
      kind: 'field',
      owner: 'NamedPipe',
      name: 'eof',
      documentation: '',
      invocation: 'instance',
      declaration: 'eof boolean',
      annotations: [],
    },
    {
      source: '.emmylua/NamedPipe.d.lua',
      line: 10,
      kind: 'field',
      owner: 'NamedPipe',
      name: 'open',
      documentation: '',
      invocation: 'instance',
      declaration: 'open boolean',
      annotations: [],
    },
    {
      source: '.emmylua/NamedPipe.d.lua',
      line: 11,
      kind: 'value',
      owner: '',
      name: 'NamedPipe',
      documentation: '',
      invocation: 'global',
      declaration: 'NamedPipe = {}',
      annotations: [
        '@overload fun(pipeName: string, isServer: boolean): NamedPipe',
        '@overload fun(): NamedPipe',
      ],
    },
    {
      source: '.emmylua/NamedPipe.d.lua',
      line: 16,
      kind: 'function',
      owner: 'NamedPipe',
      name: 'new',
      documentation: '',
      invocation: 'static',
      declaration: 'NamedPipe.new() end',
      annotations: [
        '@overload fun(self: NamedPipe, pipeName: string, isServer: boolean): NamedPipe',
        '@overload fun(pipeName: string, isServer: boolean): NamedPipe',
        '@return NamedPipe',
      ],
    },
    {
      source: '.emmylua/NamedPipe.d.lua',
      line: 21,
      kind: 'function',
      owner: 'NamedPipe',
      name: 'Open',
      documentation: '',
      invocation: 'instance',
      declaration: 'NamedPipe:Open(pipeName, isServer) end',
      annotations: ['@param pipeName string', '@param isServer boolean', '@return boolean'],
    },
    {
      source: '.emmylua/NamedPipe.d.lua',
      line: 24,
      kind: 'function',
      owner: 'NamedPipe',
      name: 'Close',
      documentation: '',
      invocation: 'instance',
      declaration: 'NamedPipe:Close() end',
      annotations: ['@return nil'],
    },
    {
      source: '.emmylua/NamedPipe.d.lua',
      line: 27,
      kind: 'function',
      owner: 'NamedPipe',
      name: 'IsOpen',
      documentation: '',
      invocation: 'instance',
      declaration: 'NamedPipe:IsOpen() end',
      annotations: ['@return boolean'],
    },
    {
      source: '.emmylua/NamedPipe.d.lua',
      line: 31,
      kind: 'function',
      owner: 'NamedPipe',
      name: 'Read',
      documentation: '',
      invocation: 'instance',
      declaration: 'NamedPipe:Read(size) end',
      annotations: ['@param size integer', '@return VectorBuffer'],
    },
    {
      source: '.emmylua/NamedPipe.d.lua',
      line: 34,
      kind: 'function',
      owner: 'NamedPipe',
      name: 'GetName',
      documentation: '',
      invocation: 'instance',
      declaration: 'NamedPipe:GetName() end',
      annotations: ['@return string'],
    },
    {
      source: '.emmylua/NamedPipe.d.lua',
      line: 37,
      kind: 'function',
      owner: 'NamedPipe',
      name: 'IsEof',
      documentation: '',
      invocation: 'instance',
      declaration: 'NamedPipe:IsEof() end',
      annotations: ['@return boolean'],
    },
    {
      source: '.emmylua/NamedPipe.d.lua',
      line: 40,
      kind: 'function',
      owner: 'NamedPipe',
      name: 'ReadInt',
      documentation: '',
      invocation: 'instance',
      declaration: 'NamedPipe:ReadInt() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/NamedPipe.d.lua',
      line: 43,
      kind: 'function',
      owner: 'NamedPipe',
      name: 'ReadShort',
      documentation: '',
      invocation: 'instance',
      declaration: 'NamedPipe:ReadShort() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/NamedPipe.d.lua',
      line: 46,
      kind: 'function',
      owner: 'NamedPipe',
      name: 'ReadByte',
      documentation: '',
      invocation: 'instance',
      declaration: 'NamedPipe:ReadByte() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/NamedPipe.d.lua',
      line: 49,
      kind: 'function',
      owner: 'NamedPipe',
      name: 'ReadUInt',
      documentation: '',
      invocation: 'instance',
      declaration: 'NamedPipe:ReadUInt() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/NamedPipe.d.lua',
      line: 52,
      kind: 'function',
      owner: 'NamedPipe',
      name: 'ReadUShort',
      documentation: '',
      invocation: 'instance',
      declaration: 'NamedPipe:ReadUShort() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/NamedPipe.d.lua',
      line: 55,
      kind: 'function',
      owner: 'NamedPipe',
      name: 'ReadUByte',
      documentation: '',
      invocation: 'instance',
      declaration: 'NamedPipe:ReadUByte() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/NamedPipe.d.lua',
      line: 58,
      kind: 'function',
      owner: 'NamedPipe',
      name: 'ReadBool',
      documentation: '',
      invocation: 'instance',
      declaration: 'NamedPipe:ReadBool() end',
      annotations: ['@return boolean'],
    },
    {
      source: '.emmylua/NamedPipe.d.lua',
      line: 61,
      kind: 'function',
      owner: 'NamedPipe',
      name: 'ReadFloat',
      documentation: '',
      invocation: 'instance',
      declaration: 'NamedPipe:ReadFloat() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/NamedPipe.d.lua',
      line: 64,
      kind: 'function',
      owner: 'NamedPipe',
      name: 'ReadDouble',
      documentation: '',
      invocation: 'instance',
      declaration: 'NamedPipe:ReadDouble() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/NamedPipe.d.lua',
      line: 67,
      kind: 'function',
      owner: 'NamedPipe',
      name: 'ReadIntRect',
      documentation: '',
      invocation: 'instance',
      declaration: 'NamedPipe:ReadIntRect() end',
      annotations: ['@return IntRect'],
    },
    {
      source: '.emmylua/NamedPipe.d.lua',
      line: 70,
      kind: 'function',
      owner: 'NamedPipe',
      name: 'ReadIntVector2',
      documentation: '',
      invocation: 'instance',
      declaration: 'NamedPipe:ReadIntVector2() end',
      annotations: ['@return IntVector2'],
    },
    {
      source: '.emmylua/NamedPipe.d.lua',
      line: 73,
      kind: 'function',
      owner: 'NamedPipe',
      name: 'ReadIntVector3',
      documentation: '',
      invocation: 'instance',
      declaration: 'NamedPipe:ReadIntVector3() end',
      annotations: ['@return IntVector3'],
    },
    {
      source: '.emmylua/NamedPipe.d.lua',
      line: 76,
      kind: 'function',
      owner: 'NamedPipe',
      name: 'ReadRect',
      documentation: '',
      invocation: 'instance',
      declaration: 'NamedPipe:ReadRect() end',
      annotations: ['@return Rect'],
    },
    {
      source: '.emmylua/NamedPipe.d.lua',
      line: 79,
      kind: 'function',
      owner: 'NamedPipe',
      name: 'ReadVector2',
      documentation: '',
      invocation: 'instance',
      declaration: 'NamedPipe:ReadVector2() end',
      annotations: ['@return Vector2'],
    },
    {
      source: '.emmylua/NamedPipe.d.lua',
      line: 82,
      kind: 'function',
      owner: 'NamedPipe',
      name: 'ReadVector3',
      documentation: '',
      invocation: 'instance',
      declaration: 'NamedPipe:ReadVector3() end',
      annotations: ['@return Vector3'],
    },
    {
      source: '.emmylua/NamedPipe.d.lua',
      line: 86,
      kind: 'function',
      owner: 'NamedPipe',
      name: 'ReadPackedVector3',
      documentation: '',
      invocation: 'instance',
      declaration: 'NamedPipe:ReadPackedVector3(maxAbsCoord) end',
      annotations: ['@param maxAbsCoord number', '@return Vector3'],
    },
    {
      source: '.emmylua/NamedPipe.d.lua',
      line: 89,
      kind: 'function',
      owner: 'NamedPipe',
      name: 'ReadVector4',
      documentation: '',
      invocation: 'instance',
      declaration: 'NamedPipe:ReadVector4() end',
      annotations: ['@return Vector4'],
    },
    {
      source: '.emmylua/NamedPipe.d.lua',
      line: 92,
      kind: 'function',
      owner: 'NamedPipe',
      name: 'ReadQuaternion',
      documentation: '',
      invocation: 'instance',
      declaration: 'NamedPipe:ReadQuaternion() end',
      annotations: ['@return Quaternion'],
    },
    {
      source: '.emmylua/NamedPipe.d.lua',
      line: 95,
      kind: 'function',
      owner: 'NamedPipe',
      name: 'ReadPackedQuaternion',
      documentation: '',
      invocation: 'instance',
      declaration: 'NamedPipe:ReadPackedQuaternion() end',
      annotations: ['@return Quaternion'],
    },
    {
      source: '.emmylua/NamedPipe.d.lua',
      line: 98,
      kind: 'function',
      owner: 'NamedPipe',
      name: 'ReadMatrix3',
      documentation: '',
      invocation: 'instance',
      declaration: 'NamedPipe:ReadMatrix3() end',
      annotations: ['@return Matrix3'],
    },
    {
      source: '.emmylua/NamedPipe.d.lua',
      line: 101,
      kind: 'function',
      owner: 'NamedPipe',
      name: 'ReadMatrix3x4',
      documentation: '',
      invocation: 'instance',
      declaration: 'NamedPipe:ReadMatrix3x4() end',
      annotations: ['@return Matrix3x4'],
    },
    {
      source: '.emmylua/NamedPipe.d.lua',
      line: 104,
      kind: 'function',
      owner: 'NamedPipe',
      name: 'ReadMatrix4',
      documentation: '',
      invocation: 'instance',
      declaration: 'NamedPipe:ReadMatrix4() end',
      annotations: ['@return Matrix4'],
    },
    {
      source: '.emmylua/NamedPipe.d.lua',
      line: 107,
      kind: 'function',
      owner: 'NamedPipe',
      name: 'ReadColor',
      documentation: '',
      invocation: 'instance',
      declaration: 'NamedPipe:ReadColor() end',
      annotations: ['@return Color'],
    },
    {
      source: '.emmylua/NamedPipe.d.lua',
      line: 110,
      kind: 'function',
      owner: 'NamedPipe',
      name: 'ReadBoundingBox',
      documentation: '',
      invocation: 'instance',
      declaration: 'NamedPipe:ReadBoundingBox() end',
      annotations: ['@return BoundingBox'],
    },
    {
      source: '.emmylua/NamedPipe.d.lua',
      line: 113,
      kind: 'function',
      owner: 'NamedPipe',
      name: 'ReadString',
      documentation: '',
      invocation: 'instance',
      declaration: 'NamedPipe:ReadString() end',
      annotations: ['@return string'],
    },
    {
      source: '.emmylua/NamedPipe.d.lua',
      line: 116,
      kind: 'function',
      owner: 'NamedPipe',
      name: 'ReadFileID',
      documentation: '',
      invocation: 'instance',
      declaration: 'NamedPipe:ReadFileID() end',
      annotations: ['@return string'],
    },
    {
      source: '.emmylua/NamedPipe.d.lua',
      line: 119,
      kind: 'function',
      owner: 'NamedPipe',
      name: 'ReadStringHash',
      documentation: '',
      invocation: 'instance',
      declaration: 'NamedPipe:ReadStringHash() end',
      annotations: ['@return StringHash|string'],
    },
    {
      source: '.emmylua/NamedPipe.d.lua',
      line: 122,
      kind: 'function',
      owner: 'NamedPipe',
      name: 'ReadBuffer',
      documentation: '',
      invocation: 'instance',
      declaration: 'NamedPipe:ReadBuffer() end',
      annotations: ['@return VectorBuffer'],
    },
    {
      source: '.emmylua/NamedPipe.d.lua',
      line: 125,
      kind: 'function',
      owner: 'NamedPipe',
      name: 'ReadResourceRef',
      documentation: '',
      invocation: 'instance',
      declaration: 'NamedPipe:ReadResourceRef() end',
      annotations: ['@return ResourceRef'],
    },
    {
      source: '.emmylua/NamedPipe.d.lua',
      line: 128,
      kind: 'function',
      owner: 'NamedPipe',
      name: 'ReadResourceRefList',
      documentation: '',
      invocation: 'instance',
      declaration: 'NamedPipe:ReadResourceRefList() end',
      annotations: ['@return ResourceRefList'],
    },
    {
      source: '.emmylua/NamedPipe.d.lua',
      line: 131,
      kind: 'function',
      owner: 'NamedPipe',
      name: 'ReadVariant',
      documentation: '',
      invocation: 'instance',
      declaration: 'NamedPipe:ReadVariant() end',
      annotations: ['@return Variant'],
    },
    {
      source: '.emmylua/NamedPipe.d.lua',
      line: 135,
      kind: 'function',
      owner: 'NamedPipe',
      name: 'ReadVariant',
      documentation: '',
      invocation: 'instance',
      declaration: 'NamedPipe:ReadVariant(type) end',
      annotations: ['@param type VariantType', '@return Variant'],
    },
    {
      source: '.emmylua/NamedPipe.d.lua',
      line: 138,
      kind: 'function',
      owner: 'NamedPipe',
      name: 'ReadVariantVector',
      documentation: '',
      invocation: 'instance',
      declaration: 'NamedPipe:ReadVariantVector() end',
      annotations: ['@return VariantVector'],
    },
    {
      source: '.emmylua/NamedPipe.d.lua',
      line: 141,
      kind: 'function',
      owner: 'NamedPipe',
      name: 'ReadVariantMap',
      documentation: '',
      invocation: 'instance',
      declaration: 'NamedPipe:ReadVariantMap() end',
      annotations: ['@return VariantMap'],
    },
    {
      source: '.emmylua/NamedPipe.d.lua',
      line: 144,
      kind: 'function',
      owner: 'NamedPipe',
      name: 'ReadVLE',
      documentation: '',
      invocation: 'instance',
      declaration: 'NamedPipe:ReadVLE() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/NamedPipe.d.lua',
      line: 147,
      kind: 'function',
      owner: 'NamedPipe',
      name: 'ReadNetID',
      documentation: '',
      invocation: 'instance',
      declaration: 'NamedPipe:ReadNetID() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/NamedPipe.d.lua',
      line: 150,
      kind: 'function',
      owner: 'NamedPipe',
      name: 'ReadLine',
      documentation: '',
      invocation: 'instance',
      declaration: 'NamedPipe:ReadLine() end',
      annotations: ['@return string'],
    },
    {
      source: '.emmylua/NamedPipe.d.lua',
      line: 154,
      kind: 'function',
      owner: 'NamedPipe',
      name: 'Write',
      documentation: '',
      invocation: 'instance',
      declaration: 'NamedPipe:Write(buffer) end',
      annotations: ['@param buffer VectorBuffer', '@return integer'],
    },
    {
      source: '.emmylua/NamedPipe.d.lua',
      line: 158,
      kind: 'function',
      owner: 'NamedPipe',
      name: 'WriteInt',
      documentation: '',
      invocation: 'instance',
      declaration: 'NamedPipe:WriteInt(value) end',
      annotations: ['@param value integer', '@return boolean'],
    },
    {
      source: '.emmylua/NamedPipe.d.lua',
      line: 162,
      kind: 'function',
      owner: 'NamedPipe',
      name: 'WriteShort',
      documentation: '',
      invocation: 'instance',
      declaration: 'NamedPipe:WriteShort(value) end',
      annotations: ['@param value integer', '@return boolean'],
    },
    {
      source: '.emmylua/NamedPipe.d.lua',
      line: 166,
      kind: 'function',
      owner: 'NamedPipe',
      name: 'WriteByte',
      documentation: '',
      invocation: 'instance',
      declaration: 'NamedPipe:WriteByte(value) end',
      annotations: ['@param value integer', '@return boolean'],
    },
    {
      source: '.emmylua/NamedPipe.d.lua',
      line: 170,
      kind: 'function',
      owner: 'NamedPipe',
      name: 'WriteUInt',
      documentation: '',
      invocation: 'instance',
      declaration: 'NamedPipe:WriteUInt(value) end',
      annotations: ['@param value integer', '@return boolean'],
    },
    {
      source: '.emmylua/NamedPipe.d.lua',
      line: 174,
      kind: 'function',
      owner: 'NamedPipe',
      name: 'WriteUShort',
      documentation: '',
      invocation: 'instance',
      declaration: 'NamedPipe:WriteUShort(value) end',
      annotations: ['@param value integer -- unsigned short', '@return boolean'],
    },
    {
      source: '.emmylua/NamedPipe.d.lua',
      line: 178,
      kind: 'function',
      owner: 'NamedPipe',
      name: 'WriteUByte',
      documentation: '',
      invocation: 'instance',
      declaration: 'NamedPipe:WriteUByte(value) end',
      annotations: ['@param value number -- unsigned char', '@return boolean'],
    },
    {
      source: '.emmylua/NamedPipe.d.lua',
      line: 182,
      kind: 'function',
      owner: 'NamedPipe',
      name: 'WriteBool',
      documentation: '',
      invocation: 'instance',
      declaration: 'NamedPipe:WriteBool(value) end',
      annotations: ['@param value boolean', '@return boolean'],
    },
    {
      source: '.emmylua/NamedPipe.d.lua',
      line: 186,
      kind: 'function',
      owner: 'NamedPipe',
      name: 'WriteFloat',
      documentation: '',
      invocation: 'instance',
      declaration: 'NamedPipe:WriteFloat(value) end',
      annotations: ['@param value number', '@return boolean'],
    },
    {
      source: '.emmylua/NamedPipe.d.lua',
      line: 190,
      kind: 'function',
      owner: 'NamedPipe',
      name: 'WriteDouble',
      documentation: '',
      invocation: 'instance',
      declaration: 'NamedPipe:WriteDouble(value) end',
      annotations: ['@param value number', '@return boolean'],
    },
    {
      source: '.emmylua/NamedPipe.d.lua',
      line: 194,
      kind: 'function',
      owner: 'NamedPipe',
      name: 'WriteIntRect',
      documentation: '',
      invocation: 'instance',
      declaration: 'NamedPipe:WriteIntRect(value) end',
      annotations: ['@param value IntRect', '@return boolean'],
    },
    {
      source: '.emmylua/NamedPipe.d.lua',
      line: 198,
      kind: 'function',
      owner: 'NamedPipe',
      name: 'WriteIntVector2',
      documentation: '',
      invocation: 'instance',
      declaration: 'NamedPipe:WriteIntVector2(value) end',
      annotations: ['@param value IntVector2', '@return boolean'],
    },
    {
      source: '.emmylua/NamedPipe.d.lua',
      line: 202,
      kind: 'function',
      owner: 'NamedPipe',
      name: 'WriteIntVector3',
      documentation: '',
      invocation: 'instance',
      declaration: 'NamedPipe:WriteIntVector3(value) end',
      annotations: ['@param value IntVector3', '@return boolean'],
    },
    {
      source: '.emmylua/NamedPipe.d.lua',
      line: 206,
      kind: 'function',
      owner: 'NamedPipe',
      name: 'WriteRect',
      documentation: '',
      invocation: 'instance',
      declaration: 'NamedPipe:WriteRect(value) end',
      annotations: ['@param value Rect', '@return boolean'],
    },
    {
      source: '.emmylua/NamedPipe.d.lua',
      line: 210,
      kind: 'function',
      owner: 'NamedPipe',
      name: 'WriteVector2',
      documentation: '',
      invocation: 'instance',
      declaration: 'NamedPipe:WriteVector2(value) end',
      annotations: ['@param value Vector2', '@return boolean'],
    },
    {
      source: '.emmylua/NamedPipe.d.lua',
      line: 214,
      kind: 'function',
      owner: 'NamedPipe',
      name: 'WriteVector3',
      documentation: '',
      invocation: 'instance',
      declaration: 'NamedPipe:WriteVector3(value) end',
      annotations: ['@param value Vector3', '@return boolean'],
    },
    {
      source: '.emmylua/NamedPipe.d.lua',
      line: 219,
      kind: 'function',
      owner: 'NamedPipe',
      name: 'WritePackedVector3',
      documentation: '',
      invocation: 'instance',
      declaration: 'NamedPipe:WritePackedVector3(value, maxAbsCoord) end',
      annotations: ['@param value Vector3', '@param maxAbsCoord number', '@return boolean'],
    },
    {
      source: '.emmylua/NamedPipe.d.lua',
      line: 223,
      kind: 'function',
      owner: 'NamedPipe',
      name: 'WriteVector4',
      documentation: '',
      invocation: 'instance',
      declaration: 'NamedPipe:WriteVector4(value) end',
      annotations: ['@param value Vector4', '@return boolean'],
    },
    {
      source: '.emmylua/NamedPipe.d.lua',
      line: 227,
      kind: 'function',
      owner: 'NamedPipe',
      name: 'WriteQuaternion',
      documentation: '',
      invocation: 'instance',
      declaration: 'NamedPipe:WriteQuaternion(value) end',
      annotations: ['@param value Quaternion', '@return boolean'],
    },
    {
      source: '.emmylua/NamedPipe.d.lua',
      line: 231,
      kind: 'function',
      owner: 'NamedPipe',
      name: 'WritePackedQuaternion',
      documentation: '',
      invocation: 'instance',
      declaration: 'NamedPipe:WritePackedQuaternion(value) end',
      annotations: ['@param value Quaternion', '@return boolean'],
    },
    {
      source: '.emmylua/NamedPipe.d.lua',
      line: 235,
      kind: 'function',
      owner: 'NamedPipe',
      name: 'WriteMatrix3',
      documentation: '',
      invocation: 'instance',
      declaration: 'NamedPipe:WriteMatrix3(value) end',
      annotations: ['@param value Matrix3', '@return boolean'],
    },
    {
      source: '.emmylua/NamedPipe.d.lua',
      line: 239,
      kind: 'function',
      owner: 'NamedPipe',
      name: 'WriteMatrix3x4',
      documentation: '',
      invocation: 'instance',
      declaration: 'NamedPipe:WriteMatrix3x4(value) end',
      annotations: ['@param value Matrix3x4', '@return boolean'],
    },
    {
      source: '.emmylua/NamedPipe.d.lua',
      line: 243,
      kind: 'function',
      owner: 'NamedPipe',
      name: 'WriteMatrix4',
      documentation: '',
      invocation: 'instance',
      declaration: 'NamedPipe:WriteMatrix4(value) end',
      annotations: ['@param value Matrix4', '@return boolean'],
    },
    {
      source: '.emmylua/NamedPipe.d.lua',
      line: 247,
      kind: 'function',
      owner: 'NamedPipe',
      name: 'WriteColor',
      documentation: '',
      invocation: 'instance',
      declaration: 'NamedPipe:WriteColor(value) end',
      annotations: ['@param value Color', '@return boolean'],
    },
    {
      source: '.emmylua/NamedPipe.d.lua',
      line: 251,
      kind: 'function',
      owner: 'NamedPipe',
      name: 'WriteBoundingBox',
      documentation: '',
      invocation: 'instance',
      declaration: 'NamedPipe:WriteBoundingBox(value) end',
      annotations: ['@param value BoundingBox', '@return boolean'],
    },
    {
      source: '.emmylua/NamedPipe.d.lua',
      line: 255,
      kind: 'function',
      owner: 'NamedPipe',
      name: 'WriteString',
      documentation: '',
      invocation: 'instance',
      declaration: 'NamedPipe:WriteString(value) end',
      annotations: ['@param value string', '@return boolean'],
    },
    {
      source: '.emmylua/NamedPipe.d.lua',
      line: 259,
      kind: 'function',
      owner: 'NamedPipe',
      name: 'WriteFileID',
      documentation: '',
      invocation: 'instance',
      declaration: 'NamedPipe:WriteFileID(value) end',
      annotations: ['@param value string', '@return boolean'],
    },
    {
      source: '.emmylua/NamedPipe.d.lua',
      line: 263,
      kind: 'function',
      owner: 'NamedPipe',
      name: 'WriteStringHash',
      documentation: '',
      invocation: 'instance',
      declaration: 'NamedPipe:WriteStringHash(value) end',
      annotations: ['@param value StringHash|string', '@return boolean'],
    },
    {
      source: '.emmylua/NamedPipe.d.lua',
      line: 267,
      kind: 'function',
      owner: 'NamedPipe',
      name: 'WriteBuffer',
      documentation: '',
      invocation: 'instance',
      declaration: 'NamedPipe:WriteBuffer(buffer) end',
      annotations: ['@param buffer VectorBuffer', '@return boolean'],
    },
    {
      source: '.emmylua/NamedPipe.d.lua',
      line: 271,
      kind: 'function',
      owner: 'NamedPipe',
      name: 'WriteResourceRef',
      documentation: '',
      invocation: 'instance',
      declaration: 'NamedPipe:WriteResourceRef(value) end',
      annotations: ['@param value ResourceRef', '@return boolean'],
    },
    {
      source: '.emmylua/NamedPipe.d.lua',
      line: 275,
      kind: 'function',
      owner: 'NamedPipe',
      name: 'WriteResourceRefList',
      documentation: '',
      invocation: 'instance',
      declaration: 'NamedPipe:WriteResourceRefList(value) end',
      annotations: ['@param value ResourceRefList', '@return boolean'],
    },
    {
      source: '.emmylua/NamedPipe.d.lua',
      line: 279,
      kind: 'function',
      owner: 'NamedPipe',
      name: 'WriteVariant',
      documentation: '',
      invocation: 'instance',
      declaration: 'NamedPipe:WriteVariant(value) end',
      annotations: ['@param value VariantInput', '@return boolean'],
    },
    {
      source: '.emmylua/NamedPipe.d.lua',
      line: 283,
      kind: 'function',
      owner: 'NamedPipe',
      name: 'WriteVariantData',
      documentation: '',
      invocation: 'instance',
      declaration: 'NamedPipe:WriteVariantData(value) end',
      annotations: ['@param value VariantInput', '@return boolean'],
    },
    {
      source: '.emmylua/NamedPipe.d.lua',
      line: 287,
      kind: 'function',
      owner: 'NamedPipe',
      name: 'WriteVariantVector',
      documentation: '',
      invocation: 'instance',
      declaration: 'NamedPipe:WriteVariantVector(value) end',
      annotations: ['@param value VariantVector', '@return boolean'],
    },
    {
      source: '.emmylua/NamedPipe.d.lua',
      line: 291,
      kind: 'function',
      owner: 'NamedPipe',
      name: 'WriteVariantMap',
      documentation: '',
      invocation: 'instance',
      declaration: 'NamedPipe:WriteVariantMap(value) end',
      annotations: ['@param value VariantMap', '@return boolean'],
    },
    {
      source: '.emmylua/NamedPipe.d.lua',
      line: 295,
      kind: 'function',
      owner: 'NamedPipe',
      name: 'WriteVLE',
      documentation: '',
      invocation: 'instance',
      declaration: 'NamedPipe:WriteVLE(value) end',
      annotations: ['@param value integer', '@return boolean'],
    },
    {
      source: '.emmylua/NamedPipe.d.lua',
      line: 299,
      kind: 'function',
      owner: 'NamedPipe',
      name: 'WriteNetID',
      documentation: '',
      invocation: 'instance',
      declaration: 'NamedPipe:WriteNetID(value) end',
      annotations: ['@param value integer', '@return boolean'],
    },
    {
      source: '.emmylua/NamedPipe.d.lua',
      line: 303,
      kind: 'function',
      owner: 'NamedPipe',
      name: 'WriteLine',
      documentation: '',
      invocation: 'instance',
      declaration: 'NamedPipe:WriteLine(value) end',
      annotations: ['@param value string', '@return boolean'],
    },
  ]
}
