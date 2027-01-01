/** @noSelf */
declare module 'maker/internal' {
  interface Serializer {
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
  const Serializer: {}
}
