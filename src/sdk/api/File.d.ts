/** @noSelf */
declare module 'maker/internal' {
  /** FileMode enum values */
  type FileMode = number
  const FILE_READ: FileMode
  const FILE_WRITE: FileMode
  const FILE_READWRITE: FileMode
  interface File extends Omit<
    Object,
    | 'mode'
    | 'open'
    | 'packaged'
    | 'name'
    | 'checksum'
    | 'position'
    | 'size'
    | 'eof'
    | 'Open'
    | 'Open'
    | 'Close'
    | 'Dispose'
    | 'Flush'
    | 'SetName'
    | 'GetMode'
    | 'IsOpen'
    | 'GetHandle'
    | 'IsPackaged'
    | 'Read'
    | 'Seek'
    | 'SeekRelative'
    | 'GetName'
    | 'GetChecksum'
    | 'GetPosition'
    | 'Tell'
    | 'GetSize'
    | 'IsEof'
    | 'ReadInt'
    | 'ReadInt64'
    | 'ReadShort'
    | 'ReadByte'
    | 'ReadUInt'
    | 'ReadUInt64'
    | 'ReadUShort'
    | 'ReadUByte'
    | 'ReadBool'
    | 'ReadFloat'
    | 'ReadDouble'
    | 'ReadIntRect'
    | 'ReadIntVector2'
    | 'ReadIntVector3'
    | 'ReadRect'
    | 'ReadVector2'
    | 'ReadVector3'
    | 'ReadPackedVector3'
    | 'ReadVector4'
    | 'ReadQuaternion'
    | 'ReadPackedQuaternion'
    | 'ReadMatrix3'
    | 'ReadMatrix3x4'
    | 'ReadMatrix4'
    | 'ReadColor'
    | 'ReadBoundingBox'
    | 'ReadString'
    | 'ReadFileID'
    | 'ReadStringHash'
    | 'ReadBuffer'
    | 'ReadResourceRef'
    | 'ReadResourceRefList'
    | 'ReadVariant'
    | 'ReadVariant'
    | 'ReadVariantVector'
    | 'ReadVariantMap'
    | 'ReadVLE'
    | 'ReadNetID'
    | 'ReadLine'
    | 'Write'
    | 'WriteInt'
    | 'WriteInt64'
    | 'WriteShort'
    | 'WriteByte'
    | 'WriteUInt'
    | 'WriteUInt64'
    | 'WriteUShort'
    | 'WriteUByte'
    | 'WriteBool'
    | 'WriteFloat'
    | 'WriteDouble'
    | 'WriteIntRect'
    | 'WriteIntVector2'
    | 'WriteIntVector3'
    | 'WriteRect'
    | 'WriteVector2'
    | 'WriteVector3'
    | 'WritePackedVector3'
    | 'WriteVector4'
    | 'WriteQuaternion'
    | 'WritePackedQuaternion'
    | 'WriteMatrix3'
    | 'WriteMatrix3x4'
    | 'WriteMatrix4'
    | 'WriteColor'
    | 'WriteBoundingBox'
    | 'WriteString'
    | 'WriteFileID'
    | 'WriteStringHash'
    | 'WriteBuffer'
    | 'WriteResourceRef'
    | 'WriteResourceRefList'
    | 'WriteVariant'
    | 'WriteVariantData'
    | 'WriteVariantVector'
    | 'WriteVariantMap'
    | 'WriteVLE'
    | 'WriteNetID'
    | 'WriteLine'
  > {
    mode: FileMode
    open: boolean
    packaged: boolean
    name: string
    checksum: number
    position: number
    size: number
    eof: boolean
    Open(fileName: string, mode?: FileMode): boolean
    Open(package: PackageFile, fileName: string): boolean
    Close(): LuaMultiReturn<[undefined]>
    /**
     * 关闭文件句柄并释放 Lua 端引用 (相当于 Close() + 清空 userdata 一步到位)。
     * Dispose 后此 File 对象在 Lua 端不可再访问。
     */
    Dispose(): LuaMultiReturn<[undefined]>
    Flush(): LuaMultiReturn<[undefined]>
    SetName(name: string): LuaMultiReturn<[undefined]>
    GetMode(): FileMode
    IsOpen(): boolean
    GetHandle(): unknown
    IsPackaged(): boolean
    Read(size: number): VectorBuffer
    Seek(position: number): number
    SeekRelative(delta: number): number
    GetName(): string
    GetChecksum(): number
    GetPosition(): number
    Tell(): number
    GetSize(): number
    IsEof(): boolean
    ReadInt(): number
    ReadInt64(): number
    ReadShort(): number
    ReadByte(): number
    ReadUInt(): number
    ReadUInt64(): number
    ReadUShort(): number
    ReadUByte(): number
    ReadBool(): boolean
    ReadFloat(): number
    ReadDouble(): number
    ReadIntRect(): IntRect
    ReadIntVector2(): IntVector2
    ReadIntVector3(): IntVector3
    ReadRect(): Rect
    ReadVector2(): Vector2
    ReadVector3(): Vector3
    ReadPackedVector3(maxAbsCoord: number): Vector3
    ReadVector4(): Vector4
    ReadQuaternion(): Quaternion
    ReadPackedQuaternion(): Quaternion
    ReadMatrix3(): Matrix3
    ReadMatrix3x4(): Matrix3x4
    ReadMatrix4(): Matrix4
    ReadColor(): Color
    ReadBoundingBox(): BoundingBox
    ReadString(): string
    ReadFileID(): string
    ReadStringHash(): StringHash | string
    ReadBuffer(): VectorBuffer
    ReadResourceRef(): ResourceRef
    ReadResourceRefList(): ResourceRefList
    ReadVariant(): Variant
    ReadVariant(type: VariantType): Variant
    ReadVariantVector(): VariantVector
    ReadVariantMap(): VariantMap
    ReadVLE(): number
    ReadNetID(): number
    ReadLine(): string
    Write(buffer: VectorBuffer): number
    WriteInt(value: number): boolean
    WriteInt64(value: number): boolean
    WriteShort(value: number): boolean
    WriteByte(value: number): boolean
    WriteUInt(value: number): boolean
    WriteUInt64(value: number): boolean
    /** @param value - unsigned short */
    WriteUShort(value: number): boolean
    /** @param value - unsigned char */
    WriteUByte(value: number): boolean
    WriteBool(value: boolean): boolean
    WriteFloat(value: number): boolean
    WriteDouble(value: number): boolean
    WriteIntRect(value: IntRect): boolean
    WriteIntVector2(value: IntVector2): boolean
    WriteIntVector3(value: IntVector3): boolean
    WriteRect(value: Rect): boolean
    WriteVector2(value: Vector2): boolean
    WriteVector3(value: Vector3): boolean
    WritePackedVector3(value: Vector3, maxAbsCoord: number): boolean
    WriteVector4(value: Vector4): boolean
    WriteQuaternion(value: Quaternion): boolean
    WritePackedQuaternion(value: Quaternion): boolean
    WriteMatrix3(value: Matrix3): boolean
    WriteMatrix3x4(value: Matrix3x4): boolean
    WriteMatrix4(value: Matrix4): boolean
    WriteColor(value: Color): boolean
    WriteBoundingBox(value: BoundingBox): boolean
    WriteString(value: string): boolean
    WriteFileID(value: string): boolean
    WriteStringHash(value: StringHash | string): boolean
    WriteBuffer(buffer: VectorBuffer): boolean
    WriteResourceRef(value: ResourceRef): boolean
    WriteResourceRefList(value: ResourceRefList): boolean
    WriteVariant(value: VariantInput): boolean
    WriteVariantData(value: VariantInput): boolean
    WriteVariantVector(value: VariantVector): boolean
    WriteVariantMap(value: VariantMap): boolean
    WriteVLE(value: number): boolean
    WriteNetID(value: number): boolean
    WriteLine(value: string): boolean
  }
  const File: {
    /** @luaParameterTypes string,FileMode */
    (fileName: string, mode?: FileMode): File
    /** @luaParameterTypes PackageFile,string */
    (package: PackageFile, fileName: string): File
    (): File
    /**
     * @luaParameterTypes string,FileMode
     * @noSelf
     */
    'new'(fileName: string, mode?: FileMode): File
    /**
     * @luaParameterTypes PackageFile,string
     * @noSelf
     */
    'new'(package: PackageFile, fileName: string): File
    /** @noSelf */
    'new'(): File
  }
}
