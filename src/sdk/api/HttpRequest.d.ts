/** @noSelf */
declare module 'maker/internal' {
  /** HttpRequestState enum values */
  type HttpRequestState = number
  const HTTP_INITIALIZING: HttpRequestState
  const HTTP_ERROR: HttpRequestState
  const HTTP_OPEN: HttpRequestState
  const HTTP_CLOSED: HttpRequestState
  interface HttpRequest extends Omit<
    RefCounted,
    | 'URL'
    | 'verb'
    | 'error'
    | 'state'
    | 'availableSize'
    | 'open'
    | 'GetURL'
    | 'GetVerb'
    | 'GetError'
    | 'GetState'
    | 'GetAvailableSize'
    | 'IsOpen'
    | 'Read'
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
  > {
    URL: string
    verb: string
    error: string
    state: HttpRequestState
    availableSize: number
    open: boolean
    GetURL(): string
    GetVerb(): string
    GetError(): string
    GetState(): HttpRequestState
    GetAvailableSize(): number
    IsOpen(): boolean
    Read(size: number): VectorBuffer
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
  }
  const HttpRequest: {}
}
