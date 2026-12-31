/** @noSelf */
declare module 'maker/internal' {
  interface Deserializer {
    name: string
    checksum: number
    position: number
    size: number
    eof: boolean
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
  }
  const Deserializer: {}
}
