/** @noSelf */
declare module 'maker/internal' {
  interface NamedPipe extends Omit<
    Object,
    | 'name'
    | 'eof'
    | 'open'
    | 'Open'
    | 'Close'
    | 'IsOpen'
    | 'Read'
    | 'GetName'
    | 'IsEof'
    | 'ReadInt'
    | 'ReadShort'
    | 'ReadByte'
    | 'ReadUInt'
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
    | 'WriteShort'
    | 'WriteByte'
    | 'WriteUInt'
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
    name: string
    eof: boolean
    open: boolean
    Open(pipeName: string, isServer: boolean): boolean
    Close(): LuaMultiReturn<[undefined]>
    IsOpen(): boolean
    Read(size: number): VectorBuffer
    GetName(): string
    IsEof(): boolean
    ReadInt(): number
    ReadShort(): number
    ReadByte(): number
    ReadUInt(): number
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
    WriteShort(value: number): boolean
    WriteByte(value: number): boolean
    WriteUInt(value: number): boolean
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
  const NamedPipe: {
    (pipeName: string, isServer: boolean): NamedPipe
    (): NamedPipe
    /** @noSelf */
    'new'(pipeName: string, isServer: boolean): NamedPipe
    /** @noSelf */
    'new'(): NamedPipe
  }
}
