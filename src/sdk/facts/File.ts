import type { MakerApiEntry } from '../MakerApiFacts.ts'
// ---@meta
// --- Auto-generated from IO/File
// --- FileMode enum values
// ---@alias FileMode integer
// ---@type FileMode
// ---@type FileMode
// ---@type FileMode
// ---@class File : Object
// ---@overload fun(fileName: string, mode?: FileMode): File
// ---@overload fun(package: PackageFile, fileName: string): File
// ---@overload fun(): File
// ---@field mode FileMode
// ---@field open boolean
// ---@field packaged boolean
// ---@field name string
// ---@field checksum integer
// ---@field position integer
// ---@field size integer
// ---@field eof boolean
// ---@overload fun(self: File, fileName: string, mode?: FileMode): File
// ---@overload fun(fileName: string, mode?: FileMode): File
// ---@overload fun(self: File, package: PackageFile, fileName: string): File
// ---@overload fun(package: PackageFile, fileName: string): File
// ---@return File
// ---@param fileName string
// ---@param mode? FileMode
// ---@return boolean
// ---@param package PackageFile
// ---@param fileName string
// ---@return boolean
// ---@return nil
// --- 关闭文件句柄并释放 Lua 端引用 (相当于 Close() + 清空 userdata 一步到位)。
// --- Dispose 后此 File 对象在 Lua 端不可再访问。
// ---@return nil
// ---@return nil
// ---@param name string
// ---@return nil
// ---@return FileMode
// ---@return boolean
// ---@return any
// ---@return boolean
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
      source: '.emmylua/File.d.lua',
      line: 6,
      kind: 'alias',
      owner: '',
      name: 'FileMode',
      documentation: 'FileMode enum values',
      invocation: 'global',
      declaration: 'FileMode integer',
      annotations: [],
    },
    {
      source: '.emmylua/File.d.lua',
      line: 9,
      kind: 'value',
      owner: '',
      name: 'FILE_READ',
      documentation: '',
      invocation: 'global',
      declaration: 'FILE_READ = 0',
      annotations: ['@type FileMode'],
    },
    {
      source: '.emmylua/File.d.lua',
      line: 11,
      kind: 'value',
      owner: '',
      name: 'FILE_WRITE',
      documentation: '',
      invocation: 'global',
      declaration: 'FILE_WRITE = FILE_WRITE',
      annotations: ['@type FileMode'],
    },
    {
      source: '.emmylua/File.d.lua',
      line: 13,
      kind: 'value',
      owner: '',
      name: 'FILE_READWRITE',
      documentation: '',
      invocation: 'global',
      declaration: 'FILE_READWRITE = FILE_READWRITE',
      annotations: ['@type FileMode'],
    },
    {
      source: '.emmylua/File.d.lua',
      line: 15,
      kind: 'class',
      owner: '',
      name: 'File',
      documentation: '',
      invocation: 'global',
      declaration: 'File : Object',
      annotations: [],
    },
    {
      source: '.emmylua/File.d.lua',
      line: 19,
      kind: 'field',
      owner: 'File',
      name: 'mode',
      documentation: '',
      invocation: 'instance',
      declaration: 'mode FileMode',
      annotations: [],
    },
    {
      source: '.emmylua/File.d.lua',
      line: 20,
      kind: 'field',
      owner: 'File',
      name: 'open',
      documentation: '',
      invocation: 'instance',
      declaration: 'open boolean',
      annotations: [],
    },
    {
      source: '.emmylua/File.d.lua',
      line: 21,
      kind: 'field',
      owner: 'File',
      name: 'packaged',
      documentation: '',
      invocation: 'instance',
      declaration: 'packaged boolean',
      annotations: [],
    },
    {
      source: '.emmylua/File.d.lua',
      line: 22,
      kind: 'field',
      owner: 'File',
      name: 'name',
      documentation: '',
      invocation: 'instance',
      declaration: 'name string',
      annotations: [],
    },
    {
      source: '.emmylua/File.d.lua',
      line: 23,
      kind: 'field',
      owner: 'File',
      name: 'checksum',
      documentation: '',
      invocation: 'instance',
      declaration: 'checksum integer',
      annotations: [],
    },
    {
      source: '.emmylua/File.d.lua',
      line: 24,
      kind: 'field',
      owner: 'File',
      name: 'position',
      documentation: '',
      invocation: 'instance',
      declaration: 'position integer',
      annotations: [],
    },
    {
      source: '.emmylua/File.d.lua',
      line: 25,
      kind: 'field',
      owner: 'File',
      name: 'size',
      documentation: '',
      invocation: 'instance',
      declaration: 'size integer',
      annotations: [],
    },
    {
      source: '.emmylua/File.d.lua',
      line: 26,
      kind: 'field',
      owner: 'File',
      name: 'eof',
      documentation: '',
      invocation: 'instance',
      declaration: 'eof boolean',
      annotations: [],
    },
    {
      source: '.emmylua/File.d.lua',
      line: 27,
      kind: 'value',
      owner: '',
      name: 'File',
      documentation: '',
      invocation: 'global',
      declaration: 'File = {}',
      annotations: [
        '@overload fun(fileName: string, mode?: FileMode): File',
        '@overload fun(package: PackageFile, fileName: string): File',
        '@overload fun(): File',
      ],
    },
    {
      source: '.emmylua/File.d.lua',
      line: 34,
      kind: 'function',
      owner: 'File',
      name: 'new',
      documentation: '',
      invocation: 'static',
      declaration: 'File.new() end',
      annotations: [
        '@overload fun(self: File, fileName: string, mode?: FileMode): File',
        '@overload fun(fileName: string, mode?: FileMode): File',
        '@overload fun(self: File, package: PackageFile, fileName: string): File',
        '@overload fun(package: PackageFile, fileName: string): File',
        '@return File',
      ],
    },
    {
      source: '.emmylua/File.d.lua',
      line: 39,
      kind: 'function',
      owner: 'File',
      name: 'Open',
      documentation: '',
      invocation: 'instance',
      declaration: 'File:Open(fileName, mode) end',
      annotations: ['@param fileName string', '@param mode? FileMode', '@return boolean'],
    },
    {
      source: '.emmylua/File.d.lua',
      line: 44,
      kind: 'function',
      owner: 'File',
      name: 'Open',
      documentation: '',
      invocation: 'instance',
      declaration: 'File:Open(package, fileName) end',
      annotations: ['@param package PackageFile', '@param fileName string', '@return boolean'],
    },
    {
      source: '.emmylua/File.d.lua',
      line: 47,
      kind: 'function',
      owner: 'File',
      name: 'Close',
      documentation: '',
      invocation: 'instance',
      declaration: 'File:Close() end',
      annotations: ['@return nil'],
    },
    {
      source: '.emmylua/File.d.lua',
      line: 52,
      kind: 'function',
      owner: 'File',
      name: 'Dispose',
      documentation:
        '关闭文件句柄并释放 Lua 端引用 (相当于 Close() + 清空 userdata 一步到位)。\nDispose 后此 File 对象在 Lua 端不可再访问。',
      invocation: 'instance',
      declaration: 'File:Dispose() end',
      annotations: ['@return nil'],
    },
    {
      source: '.emmylua/File.d.lua',
      line: 55,
      kind: 'function',
      owner: 'File',
      name: 'Flush',
      documentation: '',
      invocation: 'instance',
      declaration: 'File:Flush() end',
      annotations: ['@return nil'],
    },
    {
      source: '.emmylua/File.d.lua',
      line: 59,
      kind: 'function',
      owner: 'File',
      name: 'SetName',
      documentation: '',
      invocation: 'instance',
      declaration: 'File:SetName(name) end',
      annotations: ['@param name string', '@return nil'],
    },
    {
      source: '.emmylua/File.d.lua',
      line: 62,
      kind: 'function',
      owner: 'File',
      name: 'GetMode',
      documentation: '',
      invocation: 'instance',
      declaration: 'File:GetMode() end',
      annotations: ['@return FileMode'],
    },
    {
      source: '.emmylua/File.d.lua',
      line: 65,
      kind: 'function',
      owner: 'File',
      name: 'IsOpen',
      documentation: '',
      invocation: 'instance',
      declaration: 'File:IsOpen() end',
      annotations: ['@return boolean'],
    },
    {
      source: '.emmylua/File.d.lua',
      line: 68,
      kind: 'function',
      owner: 'File',
      name: 'GetHandle',
      documentation: '',
      invocation: 'instance',
      declaration: 'File:GetHandle() end',
      annotations: ['@return any'],
    },
    {
      source: '.emmylua/File.d.lua',
      line: 71,
      kind: 'function',
      owner: 'File',
      name: 'IsPackaged',
      documentation: '',
      invocation: 'instance',
      declaration: 'File:IsPackaged() end',
      annotations: ['@return boolean'],
    },
    {
      source: '.emmylua/File.d.lua',
      line: 75,
      kind: 'function',
      owner: 'File',
      name: 'Read',
      documentation: '',
      invocation: 'instance',
      declaration: 'File:Read(size) end',
      annotations: ['@param size integer', '@return VectorBuffer'],
    },
    {
      source: '.emmylua/File.d.lua',
      line: 79,
      kind: 'function',
      owner: 'File',
      name: 'Seek',
      documentation: '',
      invocation: 'instance',
      declaration: 'File:Seek(position) end',
      annotations: ['@param position integer', '@return integer'],
    },
    {
      source: '.emmylua/File.d.lua',
      line: 83,
      kind: 'function',
      owner: 'File',
      name: 'SeekRelative',
      documentation: '',
      invocation: 'instance',
      declaration: 'File:SeekRelative(delta) end',
      annotations: ['@param delta integer', '@return integer'],
    },
    {
      source: '.emmylua/File.d.lua',
      line: 86,
      kind: 'function',
      owner: 'File',
      name: 'GetName',
      documentation: '',
      invocation: 'instance',
      declaration: 'File:GetName() end',
      annotations: ['@return string'],
    },
    {
      source: '.emmylua/File.d.lua',
      line: 89,
      kind: 'function',
      owner: 'File',
      name: 'GetChecksum',
      documentation: '',
      invocation: 'instance',
      declaration: 'File:GetChecksum() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/File.d.lua',
      line: 92,
      kind: 'function',
      owner: 'File',
      name: 'GetPosition',
      documentation: '',
      invocation: 'instance',
      declaration: 'File:GetPosition() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/File.d.lua',
      line: 95,
      kind: 'function',
      owner: 'File',
      name: 'Tell',
      documentation: '',
      invocation: 'instance',
      declaration: 'File:Tell() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/File.d.lua',
      line: 98,
      kind: 'function',
      owner: 'File',
      name: 'GetSize',
      documentation: '',
      invocation: 'instance',
      declaration: 'File:GetSize() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/File.d.lua',
      line: 101,
      kind: 'function',
      owner: 'File',
      name: 'IsEof',
      documentation: '',
      invocation: 'instance',
      declaration: 'File:IsEof() end',
      annotations: ['@return boolean'],
    },
    {
      source: '.emmylua/File.d.lua',
      line: 104,
      kind: 'function',
      owner: 'File',
      name: 'ReadInt',
      documentation: '',
      invocation: 'instance',
      declaration: 'File:ReadInt() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/File.d.lua',
      line: 107,
      kind: 'function',
      owner: 'File',
      name: 'ReadInt64',
      documentation: '',
      invocation: 'instance',
      declaration: 'File:ReadInt64() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/File.d.lua',
      line: 110,
      kind: 'function',
      owner: 'File',
      name: 'ReadShort',
      documentation: '',
      invocation: 'instance',
      declaration: 'File:ReadShort() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/File.d.lua',
      line: 113,
      kind: 'function',
      owner: 'File',
      name: 'ReadByte',
      documentation: '',
      invocation: 'instance',
      declaration: 'File:ReadByte() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/File.d.lua',
      line: 116,
      kind: 'function',
      owner: 'File',
      name: 'ReadUInt',
      documentation: '',
      invocation: 'instance',
      declaration: 'File:ReadUInt() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/File.d.lua',
      line: 119,
      kind: 'function',
      owner: 'File',
      name: 'ReadUInt64',
      documentation: '',
      invocation: 'instance',
      declaration: 'File:ReadUInt64() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/File.d.lua',
      line: 122,
      kind: 'function',
      owner: 'File',
      name: 'ReadUShort',
      documentation: '',
      invocation: 'instance',
      declaration: 'File:ReadUShort() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/File.d.lua',
      line: 125,
      kind: 'function',
      owner: 'File',
      name: 'ReadUByte',
      documentation: '',
      invocation: 'instance',
      declaration: 'File:ReadUByte() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/File.d.lua',
      line: 128,
      kind: 'function',
      owner: 'File',
      name: 'ReadBool',
      documentation: '',
      invocation: 'instance',
      declaration: 'File:ReadBool() end',
      annotations: ['@return boolean'],
    },
    {
      source: '.emmylua/File.d.lua',
      line: 131,
      kind: 'function',
      owner: 'File',
      name: 'ReadFloat',
      documentation: '',
      invocation: 'instance',
      declaration: 'File:ReadFloat() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/File.d.lua',
      line: 134,
      kind: 'function',
      owner: 'File',
      name: 'ReadDouble',
      documentation: '',
      invocation: 'instance',
      declaration: 'File:ReadDouble() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/File.d.lua',
      line: 137,
      kind: 'function',
      owner: 'File',
      name: 'ReadIntRect',
      documentation: '',
      invocation: 'instance',
      declaration: 'File:ReadIntRect() end',
      annotations: ['@return IntRect'],
    },
    {
      source: '.emmylua/File.d.lua',
      line: 140,
      kind: 'function',
      owner: 'File',
      name: 'ReadIntVector2',
      documentation: '',
      invocation: 'instance',
      declaration: 'File:ReadIntVector2() end',
      annotations: ['@return IntVector2'],
    },
    {
      source: '.emmylua/File.d.lua',
      line: 143,
      kind: 'function',
      owner: 'File',
      name: 'ReadIntVector3',
      documentation: '',
      invocation: 'instance',
      declaration: 'File:ReadIntVector3() end',
      annotations: ['@return IntVector3'],
    },
    {
      source: '.emmylua/File.d.lua',
      line: 146,
      kind: 'function',
      owner: 'File',
      name: 'ReadRect',
      documentation: '',
      invocation: 'instance',
      declaration: 'File:ReadRect() end',
      annotations: ['@return Rect'],
    },
    {
      source: '.emmylua/File.d.lua',
      line: 149,
      kind: 'function',
      owner: 'File',
      name: 'ReadVector2',
      documentation: '',
      invocation: 'instance',
      declaration: 'File:ReadVector2() end',
      annotations: ['@return Vector2'],
    },
    {
      source: '.emmylua/File.d.lua',
      line: 152,
      kind: 'function',
      owner: 'File',
      name: 'ReadVector3',
      documentation: '',
      invocation: 'instance',
      declaration: 'File:ReadVector3() end',
      annotations: ['@return Vector3'],
    },
    {
      source: '.emmylua/File.d.lua',
      line: 156,
      kind: 'function',
      owner: 'File',
      name: 'ReadPackedVector3',
      documentation: '',
      invocation: 'instance',
      declaration: 'File:ReadPackedVector3(maxAbsCoord) end',
      annotations: ['@param maxAbsCoord number', '@return Vector3'],
    },
    {
      source: '.emmylua/File.d.lua',
      line: 159,
      kind: 'function',
      owner: 'File',
      name: 'ReadVector4',
      documentation: '',
      invocation: 'instance',
      declaration: 'File:ReadVector4() end',
      annotations: ['@return Vector4'],
    },
    {
      source: '.emmylua/File.d.lua',
      line: 162,
      kind: 'function',
      owner: 'File',
      name: 'ReadQuaternion',
      documentation: '',
      invocation: 'instance',
      declaration: 'File:ReadQuaternion() end',
      annotations: ['@return Quaternion'],
    },
    {
      source: '.emmylua/File.d.lua',
      line: 165,
      kind: 'function',
      owner: 'File',
      name: 'ReadPackedQuaternion',
      documentation: '',
      invocation: 'instance',
      declaration: 'File:ReadPackedQuaternion() end',
      annotations: ['@return Quaternion'],
    },
    {
      source: '.emmylua/File.d.lua',
      line: 168,
      kind: 'function',
      owner: 'File',
      name: 'ReadMatrix3',
      documentation: '',
      invocation: 'instance',
      declaration: 'File:ReadMatrix3() end',
      annotations: ['@return Matrix3'],
    },
    {
      source: '.emmylua/File.d.lua',
      line: 171,
      kind: 'function',
      owner: 'File',
      name: 'ReadMatrix3x4',
      documentation: '',
      invocation: 'instance',
      declaration: 'File:ReadMatrix3x4() end',
      annotations: ['@return Matrix3x4'],
    },
    {
      source: '.emmylua/File.d.lua',
      line: 174,
      kind: 'function',
      owner: 'File',
      name: 'ReadMatrix4',
      documentation: '',
      invocation: 'instance',
      declaration: 'File:ReadMatrix4() end',
      annotations: ['@return Matrix4'],
    },
    {
      source: '.emmylua/File.d.lua',
      line: 177,
      kind: 'function',
      owner: 'File',
      name: 'ReadColor',
      documentation: '',
      invocation: 'instance',
      declaration: 'File:ReadColor() end',
      annotations: ['@return Color'],
    },
    {
      source: '.emmylua/File.d.lua',
      line: 180,
      kind: 'function',
      owner: 'File',
      name: 'ReadBoundingBox',
      documentation: '',
      invocation: 'instance',
      declaration: 'File:ReadBoundingBox() end',
      annotations: ['@return BoundingBox'],
    },
    {
      source: '.emmylua/File.d.lua',
      line: 183,
      kind: 'function',
      owner: 'File',
      name: 'ReadString',
      documentation: '',
      invocation: 'instance',
      declaration: 'File:ReadString() end',
      annotations: ['@return string'],
    },
    {
      source: '.emmylua/File.d.lua',
      line: 186,
      kind: 'function',
      owner: 'File',
      name: 'ReadFileID',
      documentation: '',
      invocation: 'instance',
      declaration: 'File:ReadFileID() end',
      annotations: ['@return string'],
    },
    {
      source: '.emmylua/File.d.lua',
      line: 189,
      kind: 'function',
      owner: 'File',
      name: 'ReadStringHash',
      documentation: '',
      invocation: 'instance',
      declaration: 'File:ReadStringHash() end',
      annotations: ['@return StringHash|string'],
    },
    {
      source: '.emmylua/File.d.lua',
      line: 192,
      kind: 'function',
      owner: 'File',
      name: 'ReadBuffer',
      documentation: '',
      invocation: 'instance',
      declaration: 'File:ReadBuffer() end',
      annotations: ['@return VectorBuffer'],
    },
    {
      source: '.emmylua/File.d.lua',
      line: 195,
      kind: 'function',
      owner: 'File',
      name: 'ReadResourceRef',
      documentation: '',
      invocation: 'instance',
      declaration: 'File:ReadResourceRef() end',
      annotations: ['@return ResourceRef'],
    },
    {
      source: '.emmylua/File.d.lua',
      line: 198,
      kind: 'function',
      owner: 'File',
      name: 'ReadResourceRefList',
      documentation: '',
      invocation: 'instance',
      declaration: 'File:ReadResourceRefList() end',
      annotations: ['@return ResourceRefList'],
    },
    {
      source: '.emmylua/File.d.lua',
      line: 201,
      kind: 'function',
      owner: 'File',
      name: 'ReadVariant',
      documentation: '',
      invocation: 'instance',
      declaration: 'File:ReadVariant() end',
      annotations: ['@return Variant'],
    },
    {
      source: '.emmylua/File.d.lua',
      line: 205,
      kind: 'function',
      owner: 'File',
      name: 'ReadVariant',
      documentation: '',
      invocation: 'instance',
      declaration: 'File:ReadVariant(type) end',
      annotations: ['@param type VariantType', '@return Variant'],
    },
    {
      source: '.emmylua/File.d.lua',
      line: 208,
      kind: 'function',
      owner: 'File',
      name: 'ReadVariantVector',
      documentation: '',
      invocation: 'instance',
      declaration: 'File:ReadVariantVector() end',
      annotations: ['@return VariantVector'],
    },
    {
      source: '.emmylua/File.d.lua',
      line: 211,
      kind: 'function',
      owner: 'File',
      name: 'ReadVariantMap',
      documentation: '',
      invocation: 'instance',
      declaration: 'File:ReadVariantMap() end',
      annotations: ['@return VariantMap'],
    },
    {
      source: '.emmylua/File.d.lua',
      line: 214,
      kind: 'function',
      owner: 'File',
      name: 'ReadVLE',
      documentation: '',
      invocation: 'instance',
      declaration: 'File:ReadVLE() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/File.d.lua',
      line: 217,
      kind: 'function',
      owner: 'File',
      name: 'ReadNetID',
      documentation: '',
      invocation: 'instance',
      declaration: 'File:ReadNetID() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/File.d.lua',
      line: 220,
      kind: 'function',
      owner: 'File',
      name: 'ReadLine',
      documentation: '',
      invocation: 'instance',
      declaration: 'File:ReadLine() end',
      annotations: ['@return string'],
    },
    {
      source: '.emmylua/File.d.lua',
      line: 224,
      kind: 'function',
      owner: 'File',
      name: 'Write',
      documentation: '',
      invocation: 'instance',
      declaration: 'File:Write(buffer) end',
      annotations: ['@param buffer VectorBuffer', '@return integer'],
    },
    {
      source: '.emmylua/File.d.lua',
      line: 228,
      kind: 'function',
      owner: 'File',
      name: 'WriteInt',
      documentation: '',
      invocation: 'instance',
      declaration: 'File:WriteInt(value) end',
      annotations: ['@param value integer', '@return boolean'],
    },
    {
      source: '.emmylua/File.d.lua',
      line: 232,
      kind: 'function',
      owner: 'File',
      name: 'WriteInt64',
      documentation: '',
      invocation: 'instance',
      declaration: 'File:WriteInt64(value) end',
      annotations: ['@param value integer', '@return boolean'],
    },
    {
      source: '.emmylua/File.d.lua',
      line: 236,
      kind: 'function',
      owner: 'File',
      name: 'WriteShort',
      documentation: '',
      invocation: 'instance',
      declaration: 'File:WriteShort(value) end',
      annotations: ['@param value integer', '@return boolean'],
    },
    {
      source: '.emmylua/File.d.lua',
      line: 240,
      kind: 'function',
      owner: 'File',
      name: 'WriteByte',
      documentation: '',
      invocation: 'instance',
      declaration: 'File:WriteByte(value) end',
      annotations: ['@param value integer', '@return boolean'],
    },
    {
      source: '.emmylua/File.d.lua',
      line: 244,
      kind: 'function',
      owner: 'File',
      name: 'WriteUInt',
      documentation: '',
      invocation: 'instance',
      declaration: 'File:WriteUInt(value) end',
      annotations: ['@param value integer', '@return boolean'],
    },
    {
      source: '.emmylua/File.d.lua',
      line: 248,
      kind: 'function',
      owner: 'File',
      name: 'WriteUInt64',
      documentation: '',
      invocation: 'instance',
      declaration: 'File:WriteUInt64(value) end',
      annotations: ['@param value integer', '@return boolean'],
    },
    {
      source: '.emmylua/File.d.lua',
      line: 252,
      kind: 'function',
      owner: 'File',
      name: 'WriteUShort',
      documentation: '',
      invocation: 'instance',
      declaration: 'File:WriteUShort(value) end',
      annotations: ['@param value integer -- unsigned short', '@return boolean'],
    },
    {
      source: '.emmylua/File.d.lua',
      line: 256,
      kind: 'function',
      owner: 'File',
      name: 'WriteUByte',
      documentation: '',
      invocation: 'instance',
      declaration: 'File:WriteUByte(value) end',
      annotations: ['@param value number -- unsigned char', '@return boolean'],
    },
    {
      source: '.emmylua/File.d.lua',
      line: 260,
      kind: 'function',
      owner: 'File',
      name: 'WriteBool',
      documentation: '',
      invocation: 'instance',
      declaration: 'File:WriteBool(value) end',
      annotations: ['@param value boolean', '@return boolean'],
    },
    {
      source: '.emmylua/File.d.lua',
      line: 264,
      kind: 'function',
      owner: 'File',
      name: 'WriteFloat',
      documentation: '',
      invocation: 'instance',
      declaration: 'File:WriteFloat(value) end',
      annotations: ['@param value number', '@return boolean'],
    },
    {
      source: '.emmylua/File.d.lua',
      line: 268,
      kind: 'function',
      owner: 'File',
      name: 'WriteDouble',
      documentation: '',
      invocation: 'instance',
      declaration: 'File:WriteDouble(value) end',
      annotations: ['@param value number', '@return boolean'],
    },
    {
      source: '.emmylua/File.d.lua',
      line: 272,
      kind: 'function',
      owner: 'File',
      name: 'WriteIntRect',
      documentation: '',
      invocation: 'instance',
      declaration: 'File:WriteIntRect(value) end',
      annotations: ['@param value IntRect', '@return boolean'],
    },
    {
      source: '.emmylua/File.d.lua',
      line: 276,
      kind: 'function',
      owner: 'File',
      name: 'WriteIntVector2',
      documentation: '',
      invocation: 'instance',
      declaration: 'File:WriteIntVector2(value) end',
      annotations: ['@param value IntVector2', '@return boolean'],
    },
    {
      source: '.emmylua/File.d.lua',
      line: 280,
      kind: 'function',
      owner: 'File',
      name: 'WriteIntVector3',
      documentation: '',
      invocation: 'instance',
      declaration: 'File:WriteIntVector3(value) end',
      annotations: ['@param value IntVector3', '@return boolean'],
    },
    {
      source: '.emmylua/File.d.lua',
      line: 284,
      kind: 'function',
      owner: 'File',
      name: 'WriteRect',
      documentation: '',
      invocation: 'instance',
      declaration: 'File:WriteRect(value) end',
      annotations: ['@param value Rect', '@return boolean'],
    },
    {
      source: '.emmylua/File.d.lua',
      line: 288,
      kind: 'function',
      owner: 'File',
      name: 'WriteVector2',
      documentation: '',
      invocation: 'instance',
      declaration: 'File:WriteVector2(value) end',
      annotations: ['@param value Vector2', '@return boolean'],
    },
    {
      source: '.emmylua/File.d.lua',
      line: 292,
      kind: 'function',
      owner: 'File',
      name: 'WriteVector3',
      documentation: '',
      invocation: 'instance',
      declaration: 'File:WriteVector3(value) end',
      annotations: ['@param value Vector3', '@return boolean'],
    },
    {
      source: '.emmylua/File.d.lua',
      line: 297,
      kind: 'function',
      owner: 'File',
      name: 'WritePackedVector3',
      documentation: '',
      invocation: 'instance',
      declaration: 'File:WritePackedVector3(value, maxAbsCoord) end',
      annotations: ['@param value Vector3', '@param maxAbsCoord number', '@return boolean'],
    },
    {
      source: '.emmylua/File.d.lua',
      line: 301,
      kind: 'function',
      owner: 'File',
      name: 'WriteVector4',
      documentation: '',
      invocation: 'instance',
      declaration: 'File:WriteVector4(value) end',
      annotations: ['@param value Vector4', '@return boolean'],
    },
    {
      source: '.emmylua/File.d.lua',
      line: 305,
      kind: 'function',
      owner: 'File',
      name: 'WriteQuaternion',
      documentation: '',
      invocation: 'instance',
      declaration: 'File:WriteQuaternion(value) end',
      annotations: ['@param value Quaternion', '@return boolean'],
    },
    {
      source: '.emmylua/File.d.lua',
      line: 309,
      kind: 'function',
      owner: 'File',
      name: 'WritePackedQuaternion',
      documentation: '',
      invocation: 'instance',
      declaration: 'File:WritePackedQuaternion(value) end',
      annotations: ['@param value Quaternion', '@return boolean'],
    },
    {
      source: '.emmylua/File.d.lua',
      line: 313,
      kind: 'function',
      owner: 'File',
      name: 'WriteMatrix3',
      documentation: '',
      invocation: 'instance',
      declaration: 'File:WriteMatrix3(value) end',
      annotations: ['@param value Matrix3', '@return boolean'],
    },
    {
      source: '.emmylua/File.d.lua',
      line: 317,
      kind: 'function',
      owner: 'File',
      name: 'WriteMatrix3x4',
      documentation: '',
      invocation: 'instance',
      declaration: 'File:WriteMatrix3x4(value) end',
      annotations: ['@param value Matrix3x4', '@return boolean'],
    },
    {
      source: '.emmylua/File.d.lua',
      line: 321,
      kind: 'function',
      owner: 'File',
      name: 'WriteMatrix4',
      documentation: '',
      invocation: 'instance',
      declaration: 'File:WriteMatrix4(value) end',
      annotations: ['@param value Matrix4', '@return boolean'],
    },
    {
      source: '.emmylua/File.d.lua',
      line: 325,
      kind: 'function',
      owner: 'File',
      name: 'WriteColor',
      documentation: '',
      invocation: 'instance',
      declaration: 'File:WriteColor(value) end',
      annotations: ['@param value Color', '@return boolean'],
    },
    {
      source: '.emmylua/File.d.lua',
      line: 329,
      kind: 'function',
      owner: 'File',
      name: 'WriteBoundingBox',
      documentation: '',
      invocation: 'instance',
      declaration: 'File:WriteBoundingBox(value) end',
      annotations: ['@param value BoundingBox', '@return boolean'],
    },
    {
      source: '.emmylua/File.d.lua',
      line: 333,
      kind: 'function',
      owner: 'File',
      name: 'WriteString',
      documentation: '',
      invocation: 'instance',
      declaration: 'File:WriteString(value) end',
      annotations: ['@param value string', '@return boolean'],
    },
    {
      source: '.emmylua/File.d.lua',
      line: 337,
      kind: 'function',
      owner: 'File',
      name: 'WriteFileID',
      documentation: '',
      invocation: 'instance',
      declaration: 'File:WriteFileID(value) end',
      annotations: ['@param value string', '@return boolean'],
    },
    {
      source: '.emmylua/File.d.lua',
      line: 341,
      kind: 'function',
      owner: 'File',
      name: 'WriteStringHash',
      documentation: '',
      invocation: 'instance',
      declaration: 'File:WriteStringHash(value) end',
      annotations: ['@param value StringHash|string', '@return boolean'],
    },
    {
      source: '.emmylua/File.d.lua',
      line: 345,
      kind: 'function',
      owner: 'File',
      name: 'WriteBuffer',
      documentation: '',
      invocation: 'instance',
      declaration: 'File:WriteBuffer(buffer) end',
      annotations: ['@param buffer VectorBuffer', '@return boolean'],
    },
    {
      source: '.emmylua/File.d.lua',
      line: 349,
      kind: 'function',
      owner: 'File',
      name: 'WriteResourceRef',
      documentation: '',
      invocation: 'instance',
      declaration: 'File:WriteResourceRef(value) end',
      annotations: ['@param value ResourceRef', '@return boolean'],
    },
    {
      source: '.emmylua/File.d.lua',
      line: 353,
      kind: 'function',
      owner: 'File',
      name: 'WriteResourceRefList',
      documentation: '',
      invocation: 'instance',
      declaration: 'File:WriteResourceRefList(value) end',
      annotations: ['@param value ResourceRefList', '@return boolean'],
    },
    {
      source: '.emmylua/File.d.lua',
      line: 357,
      kind: 'function',
      owner: 'File',
      name: 'WriteVariant',
      documentation: '',
      invocation: 'instance',
      declaration: 'File:WriteVariant(value) end',
      annotations: ['@param value VariantInput', '@return boolean'],
    },
    {
      source: '.emmylua/File.d.lua',
      line: 361,
      kind: 'function',
      owner: 'File',
      name: 'WriteVariantData',
      documentation: '',
      invocation: 'instance',
      declaration: 'File:WriteVariantData(value) end',
      annotations: ['@param value VariantInput', '@return boolean'],
    },
    {
      source: '.emmylua/File.d.lua',
      line: 365,
      kind: 'function',
      owner: 'File',
      name: 'WriteVariantVector',
      documentation: '',
      invocation: 'instance',
      declaration: 'File:WriteVariantVector(value) end',
      annotations: ['@param value VariantVector', '@return boolean'],
    },
    {
      source: '.emmylua/File.d.lua',
      line: 369,
      kind: 'function',
      owner: 'File',
      name: 'WriteVariantMap',
      documentation: '',
      invocation: 'instance',
      declaration: 'File:WriteVariantMap(value) end',
      annotations: ['@param value VariantMap', '@return boolean'],
    },
    {
      source: '.emmylua/File.d.lua',
      line: 373,
      kind: 'function',
      owner: 'File',
      name: 'WriteVLE',
      documentation: '',
      invocation: 'instance',
      declaration: 'File:WriteVLE(value) end',
      annotations: ['@param value integer', '@return boolean'],
    },
    {
      source: '.emmylua/File.d.lua',
      line: 377,
      kind: 'function',
      owner: 'File',
      name: 'WriteNetID',
      documentation: '',
      invocation: 'instance',
      declaration: 'File:WriteNetID(value) end',
      annotations: ['@param value integer', '@return boolean'],
    },
    {
      source: '.emmylua/File.d.lua',
      line: 381,
      kind: 'function',
      owner: 'File',
      name: 'WriteLine',
      documentation: '',
      invocation: 'instance',
      declaration: 'File:WriteLine(value) end',
      annotations: ['@param value string', '@return boolean'],
    },
  ]
}
