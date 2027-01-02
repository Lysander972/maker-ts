/** @noSelf */
declare module 'maker/internal' {
  interface VectorBuffer {
    name: string
    checksum: number
    position: number
    size: number
    eof: boolean
    SetData(source: Deserializer, size: number): LuaMultiReturn<[undefined]>
    Clear(): LuaMultiReturn<[undefined]>
    Resize(size: number): LuaMultiReturn<[undefined]>
    GetData(): unknown
    GetModifiableData(): unknown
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
  const VectorBuffer: {
    /** @luaParameterTypes Deserializer,integer */
    (source: Deserializer, size: number): VectorBuffer
    (): VectorBuffer
    /**
     * @luaParameterTypes Deserializer,integer
     * @noSelf
     */
    'new'(source: Deserializer, size: number): VectorBuffer
    /** @noSelf */
    'new'(): VectorBuffer
  }
}
