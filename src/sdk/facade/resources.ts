import * as ApiMath from './math.js'

import * as Raw from 'maker/internal'
import { checkSdkReturn } from './checkSdkReturn.js'
import { Option } from 'static-oop-for-aot'
import {
  BoundingBoxInstance,
  ColorInstance,
  IntRectInstance,
  IntVector2Instance,
  IntVector3Instance,
  Matrix3Instance,
  Matrix3x4Instance,
  Matrix4Instance,
  QuaternionInstance,
  RectInstance,
  StringHashInstance,
  Vector2Instance,
  Vector3Instance,
  Vector4Instance,
  type BoundingBox,
  type Color,
  type IntRect,
  type IntVector2,
  type IntVector3,
  type Matrix3,
  type Matrix3x4,
  type Matrix4,
  type Quaternion,
  type RandomGenerator,
  type Rect,
  StringHash,
  type Vector2,
  type Vector3,
  type Vector4,
} from './math.js'

/**
 * 读写文件并管理当前字节位置。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class FileInstance {
  /** @internal */
  public readonly native: Raw.File
  private constructor(value: Raw.File) {
    this.native = value
  }
  /** @internal */
  public static wrap(value: Raw.File): FileInstance {
    return new FileInstance(value)
  }
  /** The File mode. */
  public get mode(): number {
    return this.native.mode
  }
  /** 是否已打开。 */
  public get open(): boolean {
    return this.native.open
  }
  /** 是否来自资源包。 */
  public get packaged(): boolean {
    return this.native.packaged
  }
  /** 对象名称。 */
  public get name(): string {
    return this.native.name
  }
  /** 设置对象名称。 */
  public set name(value: string) {
    this.native.name = value
  }
  /** The File checksum. */
  public get checksum(): number {
    return this.native.checksum
  }
  /** 文件读写指针相对文件开头的字节偏移量。 */
  public get position(): number {
    return this.native.position
  }
  /** 尺寸或大小。 */
  public get size(): number {
    return this.native.size
  }
  /** 是否已到达数据末尾。 */
  public get eof(): boolean {
    return this.native.eof
  }
  /** 按指定模式打开文件或数据源。 */
  public Open(fileName: string, ...options: [mode?: number]): boolean {
    return checkSdkReturn(
      this.native.Open(fileName, ...options),
      'File:Open .emmylua/File.d.lua:38 #1',
      { kind: 'boolean' },
    )
  }
  /** 关闭当前打开的资源。 */
  public Close(): void {
    const [result] = this.native.Close()
    checkSdkReturn(result, 'File:Close .emmylua/File.d.lua:46 #1', { kind: 'nil' })
  }
  /**
   * 关闭文件句柄并释放 Lua 端引用 (相当于 Close() + 清空 userdata 一步到位)。
   * Dispose 后此 File 对象在 Lua 端不可再访问。
   */
  public Dispose(): void {
    const [result] = this.native.Dispose()
    checkSdkReturn(result, 'File:Dispose .emmylua/File.d.lua:51 #1', { kind: 'nil' })
  }
  /** 将缓冲区中待写入的数据送至目标。 */
  public Flush(): void {
    const [result] = this.native.Flush()
    checkSdkReturn(result, 'File:Flush .emmylua/File.d.lua:54 #1', { kind: 'nil' })
  }
  /** 更改当前对象的名称。 */
  public SetName(name: string): void {
    const [result] = this.native.SetName(name)
    checkSdkReturn(result, 'File:SetName .emmylua/File.d.lua:58 #1', {
      kind: 'nil',
    })
  }
  /** Return File mode. */
  public GetMode(): number {
    return checkSdkReturn(this.native.GetMode(), 'File:GetMode .emmylua/File.d.lua:61 #1', {
      kind: 'integer',
    })
  }
  /** 判断文件或连接是否已经打开。 */
  public IsOpen(): boolean {
    return checkSdkReturn(this.native.IsOpen(), 'File:IsOpen .emmylua/File.d.lua:64 #1', {
      kind: 'boolean',
    })
  }
  /** 判断是否来自资源包。 */
  public IsPackaged(): boolean {
    return checkSdkReturn(this.native.IsPackaged(), 'File:IsPackaged .emmylua/File.d.lua:70 #1', {
      kind: 'boolean',
    })
  }
  /** 从当前位置读取指定字节数的数据。 */
  public Read(size: number): VectorBuffer {
    return VectorBufferInstance.wrap(
      checkSdkReturn(this.native.Read(size), 'File:Read .emmylua/File.d.lua:74 #1', {
        kind: 'VectorBuffer',
        classes: ['VectorBuffer'],
      }),
    )
  }
  /** 把读写或播放位置移动到指定位置。 */
  public Seek(position: number): number {
    return checkSdkReturn(this.native.Seek(position), 'File:Seek .emmylua/File.d.lua:78 #1', {
      kind: 'integer',
    })
  }
  /** 相对当前字节位置移动读写指针。 */
  public SeekRelative(delta: number): number {
    return checkSdkReturn(
      this.native.SeekRelative(delta),
      'File:SeekRelative .emmylua/File.d.lua:82 #1',
      { kind: 'integer' },
    )
  }
  /** 返回当前对象的名称。 */
  public GetName(): string {
    return checkSdkReturn(this.native.GetName(), 'File:GetName .emmylua/File.d.lua:85 #1', {
      kind: 'string',
    })
  }
  /** Return File checksum. */
  public GetChecksum(): number {
    return checkSdkReturn(this.native.GetChecksum(), 'File:GetChecksum .emmylua/File.d.lua:88 #1', {
      kind: 'integer',
    })
  }
  /** 返回文件读写指针的字节偏移量。 */
  public GetPosition(): number {
    return checkSdkReturn(this.native.GetPosition(), 'File:GetPosition .emmylua/File.d.lua:91 #1', {
      kind: 'integer',
    })
  }
  /** 返回当前的字节偏移量。 */
  public Tell(): number {
    return checkSdkReturn(this.native.Tell(), 'File:Tell .emmylua/File.d.lua:94 #1', {
      kind: 'integer',
    })
  }
  /** 返回文件长度，单位为字节。 */
  public GetSize(): number {
    return checkSdkReturn(this.native.GetSize(), 'File:GetSize .emmylua/File.d.lua:97 #1', {
      kind: 'integer',
    })
  }
  /** Check whether File is eof. */
  public IsEof(): boolean {
    return checkSdkReturn(this.native.IsEof(), 'File:IsEof .emmylua/File.d.lua:100 #1', {
      kind: 'boolean',
    })
  }
  /** Read int from File. */
  public ReadInt(): number {
    return checkSdkReturn(this.native.ReadInt(), 'File:ReadInt .emmylua/File.d.lua:103 #1', {
      kind: 'integer',
    })
  }
  /** Read int64 from File. */
  public ReadInt64(): number {
    return checkSdkReturn(this.native.ReadInt64(), 'File:ReadInt64 .emmylua/File.d.lua:106 #1', {
      kind: 'integer',
    })
  }
  /** Read short from File. */
  public ReadShort(): number {
    return checkSdkReturn(this.native.ReadShort(), 'File:ReadShort .emmylua/File.d.lua:109 #1', {
      kind: 'integer',
    })
  }
  /** Read byte from File. */
  public ReadByte(): number {
    return checkSdkReturn(this.native.ReadByte(), 'File:ReadByte .emmylua/File.d.lua:112 #1', {
      kind: 'integer',
    })
  }
  /** Read U int from File. */
  public ReadUInt(): number {
    return checkSdkReturn(this.native.ReadUInt(), 'File:ReadUInt .emmylua/File.d.lua:115 #1', {
      kind: 'integer',
    })
  }
  /** Read U int64 from File. */
  public ReadUInt64(): number {
    return checkSdkReturn(this.native.ReadUInt64(), 'File:ReadUInt64 .emmylua/File.d.lua:118 #1', {
      kind: 'integer',
    })
  }
  /** Read U short from File. */
  public ReadUShort(): number {
    return checkSdkReturn(this.native.ReadUShort(), 'File:ReadUShort .emmylua/File.d.lua:121 #1', {
      kind: 'integer',
    })
  }
  /** Read U byte from File. */
  public ReadUByte(): number {
    return checkSdkReturn(this.native.ReadUByte(), 'File:ReadUByte .emmylua/File.d.lua:124 #1', {
      kind: 'number',
    })
  }
  /** Read bool from File. */
  public ReadBool(): boolean {
    return checkSdkReturn(this.native.ReadBool(), 'File:ReadBool .emmylua/File.d.lua:127 #1', {
      kind: 'boolean',
    })
  }
  /** Read float from File. */
  public ReadFloat(): number {
    return checkSdkReturn(this.native.ReadFloat(), 'File:ReadFloat .emmylua/File.d.lua:130 #1', {
      kind: 'number',
    })
  }
  /** Read double from File. */
  public ReadDouble(): number {
    return checkSdkReturn(this.native.ReadDouble(), 'File:ReadDouble .emmylua/File.d.lua:133 #1', {
      kind: 'number',
    })
  }
  /** Read integer rect from File. */
  public ReadIntRect(): IntRect {
    return IntRectInstance.wrap(
      checkSdkReturn(this.native.ReadIntRect(), 'File:ReadIntRect .emmylua/File.d.lua:136 #1', {
        kind: 'IntRect',
        classes: ['IntRect'],
      }),
    )
  }
  /** Read integer vector2 from File. */
  public ReadIntVector2(): IntVector2 {
    return IntVector2Instance.wrap(
      checkSdkReturn(
        this.native.ReadIntVector2(),
        'File:ReadIntVector2 .emmylua/File.d.lua:139 #1',
        { kind: 'IntVector2', classes: ['IntVector2'] },
      ),
    )
  }
  /** Read integer vector3 from File. */
  public ReadIntVector3(): IntVector3 {
    return IntVector3Instance.wrap(
      checkSdkReturn(
        this.native.ReadIntVector3(),
        'File:ReadIntVector3 .emmylua/File.d.lua:142 #1',
        { kind: 'IntVector3', classes: ['IntVector3'] },
      ),
    )
  }
  /** Read rect from File. */
  public ReadRect(): Rect {
    return RectInstance.wrap(
      checkSdkReturn(this.native.ReadRect(), 'File:ReadRect .emmylua/File.d.lua:145 #1', {
        kind: 'Rect',
        classes: ['Rect'],
      }),
    )
  }
  /** Read vector2 from File. */
  public ReadVector2(): Vector2 {
    return Vector2Instance.wrap(
      checkSdkReturn(this.native.ReadVector2(), 'File:ReadVector2 .emmylua/File.d.lua:148 #1', {
        kind: 'Vector2',
        classes: ['Vector2'],
      }),
    )
  }
  /** Read vector3 from File. */
  public ReadVector3(): Vector3 {
    return Vector3Instance.wrap(
      checkSdkReturn(this.native.ReadVector3(), 'File:ReadVector3 .emmylua/File.d.lua:151 #1', {
        kind: 'Vector3',
        classes: ['Vector3'],
      }),
    )
  }
  /** Read packed vector3 from File. */
  public ReadPackedVector3(maxAbsCoord: number): Vector3 {
    return Vector3Instance.wrap(
      checkSdkReturn(
        this.native.ReadPackedVector3(maxAbsCoord),
        'File:ReadPackedVector3 .emmylua/File.d.lua:155 #1',
        { kind: 'Vector3', classes: ['Vector3'] },
      ),
    )
  }
  /** Read vector4 from File. */
  public ReadVector4(): Vector4 {
    return Vector4Instance.wrap(
      checkSdkReturn(this.native.ReadVector4(), 'File:ReadVector4 .emmylua/File.d.lua:158 #1', {
        kind: 'Vector4',
        classes: ['Vector4'],
      }),
    )
  }
  /** Read quaternion from File. */
  public ReadQuaternion(): Quaternion {
    return QuaternionInstance.wrap(
      checkSdkReturn(
        this.native.ReadQuaternion(),
        'File:ReadQuaternion .emmylua/File.d.lua:161 #1',
        { kind: 'Quaternion', classes: ['Quaternion'] },
      ),
    )
  }
  /** Read packed quaternion from File. */
  public ReadPackedQuaternion(): Quaternion {
    return QuaternionInstance.wrap(
      checkSdkReturn(
        this.native.ReadPackedQuaternion(),
        'File:ReadPackedQuaternion .emmylua/File.d.lua:164 #1',
        { kind: 'Quaternion', classes: ['Quaternion'] },
      ),
    )
  }
  /** Read matrix3 from File. */
  public ReadMatrix3(): Matrix3 {
    return Matrix3Instance.wrap(
      checkSdkReturn(this.native.ReadMatrix3(), 'File:ReadMatrix3 .emmylua/File.d.lua:167 #1', {
        kind: 'Matrix3',
        classes: ['Matrix3'],
      }),
    )
  }
  /** Read matrix3x4 from File. */
  public ReadMatrix3x4(): Matrix3x4 {
    return Matrix3x4Instance.wrap(
      checkSdkReturn(this.native.ReadMatrix3x4(), 'File:ReadMatrix3x4 .emmylua/File.d.lua:170 #1', {
        kind: 'Matrix3x4',
        classes: ['Matrix3x4'],
      }),
    )
  }
  /** Read matrix4 from File. */
  public ReadMatrix4(): Matrix4 {
    return Matrix4Instance.wrap(
      checkSdkReturn(this.native.ReadMatrix4(), 'File:ReadMatrix4 .emmylua/File.d.lua:173 #1', {
        kind: 'Matrix4',
        classes: ['Matrix4'],
      }),
    )
  }
  /** Read color from File. */
  public ReadColor(): Color {
    return ColorInstance.wrap(
      checkSdkReturn(this.native.ReadColor(), 'File:ReadColor .emmylua/File.d.lua:176 #1', {
        kind: 'Color',
        classes: ['Color'],
      }),
    )
  }
  /** Read bounding box from File. */
  public ReadBoundingBox(): BoundingBox {
    return BoundingBoxInstance.wrap(
      checkSdkReturn(
        this.native.ReadBoundingBox(),
        'File:ReadBoundingBox .emmylua/File.d.lua:179 #1',
        { kind: 'BoundingBox', classes: ['BoundingBox'] },
      ),
    )
  }
  /** Read string from File. */
  public ReadString(): string {
    return checkSdkReturn(this.native.ReadString(), 'File:ReadString .emmylua/File.d.lua:182 #1', {
      kind: 'string',
    })
  }
  /** Read file ID from File. */
  public ReadFileID(): string {
    return checkSdkReturn(this.native.ReadFileID(), 'File:ReadFileID .emmylua/File.d.lua:185 #1', {
      kind: 'string',
    })
  }
  /** Read buffer from File. */
  public ReadBuffer(): VectorBuffer {
    return VectorBufferInstance.wrap(
      checkSdkReturn(this.native.ReadBuffer(), 'File:ReadBuffer .emmylua/File.d.lua:191 #1', {
        kind: 'VectorBuffer',
        classes: ['VectorBuffer'],
      }),
    )
  }
  /** Read VLE from File. */
  public ReadVLE(): number {
    return checkSdkReturn(this.native.ReadVLE(), 'File:ReadVLE .emmylua/File.d.lua:213 #1', {
      kind: 'integer',
    })
  }
  /** Read net ID from File. */
  public ReadNetID(): number {
    return checkSdkReturn(this.native.ReadNetID(), 'File:ReadNetID .emmylua/File.d.lua:216 #1', {
      kind: 'integer',
    })
  }
  /** Read line from File. */
  public ReadLine(): string {
    return checkSdkReturn(this.native.ReadLine(), 'File:ReadLine .emmylua/File.d.lua:219 #1', {
      kind: 'string',
    })
  }
  /** 将给定缓冲区的内容写入输出流。 */
  public Write(buffer: VectorBuffer): number {
    return checkSdkReturn(
      this.native.Write(buffer.native),
      'File:Write .emmylua/File.d.lua:223 #1',
      { kind: 'integer' },
    )
  }
  /** Write int to File. */
  public WriteInt(value: number): boolean {
    return checkSdkReturn(this.native.WriteInt(value), 'File:WriteInt .emmylua/File.d.lua:227 #1', {
      kind: 'boolean',
    })
  }
  /** Write int64 to File. */
  public WriteInt64(value: number): boolean {
    return checkSdkReturn(
      this.native.WriteInt64(value),
      'File:WriteInt64 .emmylua/File.d.lua:231 #1',
      { kind: 'boolean' },
    )
  }
  /** Write short to File. */
  public WriteShort(value: number): boolean {
    return checkSdkReturn(
      this.native.WriteShort(value),
      'File:WriteShort .emmylua/File.d.lua:235 #1',
      { kind: 'boolean' },
    )
  }
  /** Write byte to File. */
  public WriteByte(value: number): boolean {
    return checkSdkReturn(
      this.native.WriteByte(value),
      'File:WriteByte .emmylua/File.d.lua:239 #1',
      { kind: 'boolean' },
    )
  }
  /** Write U int to File. */
  public WriteUInt(value: number): boolean {
    return checkSdkReturn(
      this.native.WriteUInt(value),
      'File:WriteUInt .emmylua/File.d.lua:243 #1',
      { kind: 'boolean' },
    )
  }
  /** Write U int64 to File. */
  public WriteUInt64(value: number): boolean {
    return checkSdkReturn(
      this.native.WriteUInt64(value),
      'File:WriteUInt64 .emmylua/File.d.lua:247 #1',
      { kind: 'boolean' },
    )
  }
  /**
   * Write U short to File.
   * @param value - unsigned short
   */
  public WriteUShort(value: number): boolean {
    return checkSdkReturn(
      this.native.WriteUShort(value),
      'File:WriteUShort .emmylua/File.d.lua:251 #1',
      { kind: 'boolean' },
    )
  }
  /**
   * Write U byte to File.
   * @param value - unsigned char
   */
  public WriteUByte(value: number): boolean {
    return checkSdkReturn(
      this.native.WriteUByte(value),
      'File:WriteUByte .emmylua/File.d.lua:255 #1',
      { kind: 'boolean' },
    )
  }
  /** Write bool to File. */
  public WriteBool(value: boolean): boolean {
    return checkSdkReturn(
      this.native.WriteBool(value),
      'File:WriteBool .emmylua/File.d.lua:259 #1',
      { kind: 'boolean' },
    )
  }
  /** Write float to File. */
  public WriteFloat(value: number): boolean {
    return checkSdkReturn(
      this.native.WriteFloat(value),
      'File:WriteFloat .emmylua/File.d.lua:263 #1',
      { kind: 'boolean' },
    )
  }
  /** Write double to File. */
  public WriteDouble(value: number): boolean {
    return checkSdkReturn(
      this.native.WriteDouble(value),
      'File:WriteDouble .emmylua/File.d.lua:267 #1',
      { kind: 'boolean' },
    )
  }
  /** Write integer rect to File. */
  public WriteIntRect(value: IntRect): boolean {
    return checkSdkReturn(
      this.native.WriteIntRect(value.native),
      'File:WriteIntRect .emmylua/File.d.lua:271 #1',
      { kind: 'boolean' },
    )
  }
  /** Write integer vector2 to File. */
  public WriteIntVector2(value: IntVector2): boolean {
    return checkSdkReturn(
      this.native.WriteIntVector2(value.native),
      'File:WriteIntVector2 .emmylua/File.d.lua:275 #1',
      { kind: 'boolean' },
    )
  }
  /** Write integer vector3 to File. */
  public WriteIntVector3(value: IntVector3): boolean {
    return checkSdkReturn(
      this.native.WriteIntVector3(value.native),
      'File:WriteIntVector3 .emmylua/File.d.lua:279 #1',
      { kind: 'boolean' },
    )
  }
  /** Write rect to File. */
  public WriteRect(value: Rect): boolean {
    return checkSdkReturn(
      this.native.WriteRect(value.native),
      'File:WriteRect .emmylua/File.d.lua:283 #1',
      { kind: 'boolean' },
    )
  }
  /** Write vector2 to File. */
  public WriteVector2(value: Vector2): boolean {
    return checkSdkReturn(
      this.native.WriteVector2(value.native),
      'File:WriteVector2 .emmylua/File.d.lua:287 #1',
      { kind: 'boolean' },
    )
  }
  /** Write vector3 to File. */
  public WriteVector3(value: Vector3): boolean {
    return checkSdkReturn(
      this.native.WriteVector3(value.native),
      'File:WriteVector3 .emmylua/File.d.lua:291 #1',
      { kind: 'boolean' },
    )
  }
  /** Write packed vector3 to File. */
  public WritePackedVector3(value: Vector3, maxAbsCoord: number): boolean {
    return checkSdkReturn(
      this.native.WritePackedVector3(value.native, maxAbsCoord),
      'File:WritePackedVector3 .emmylua/File.d.lua:296 #1',
      { kind: 'boolean' },
    )
  }
  /** Write vector4 to File. */
  public WriteVector4(value: Vector4): boolean {
    return checkSdkReturn(
      this.native.WriteVector4(value.native),
      'File:WriteVector4 .emmylua/File.d.lua:300 #1',
      { kind: 'boolean' },
    )
  }
  /** Write quaternion to File. */
  public WriteQuaternion(value: Quaternion): boolean {
    return checkSdkReturn(
      this.native.WriteQuaternion(value.native),
      'File:WriteQuaternion .emmylua/File.d.lua:304 #1',
      { kind: 'boolean' },
    )
  }
  /** Write packed quaternion to File. */
  public WritePackedQuaternion(value: Quaternion): boolean {
    return checkSdkReturn(
      this.native.WritePackedQuaternion(value.native),
      'File:WritePackedQuaternion .emmylua/File.d.lua:308 #1',
      { kind: 'boolean' },
    )
  }
  /** Write matrix3 to File. */
  public WriteMatrix3(value: Matrix3): boolean {
    return checkSdkReturn(
      this.native.WriteMatrix3(value.native),
      'File:WriteMatrix3 .emmylua/File.d.lua:312 #1',
      { kind: 'boolean' },
    )
  }
  /** Write matrix3x4 to File. */
  public WriteMatrix3x4(value: Matrix3x4): boolean {
    return checkSdkReturn(
      this.native.WriteMatrix3x4(value.native),
      'File:WriteMatrix3x4 .emmylua/File.d.lua:316 #1',
      { kind: 'boolean' },
    )
  }
  /** Write matrix4 to File. */
  public WriteMatrix4(value: Matrix4): boolean {
    return checkSdkReturn(
      this.native.WriteMatrix4(value.native),
      'File:WriteMatrix4 .emmylua/File.d.lua:320 #1',
      { kind: 'boolean' },
    )
  }
  /** Write color to File. */
  public WriteColor(value: Color): boolean {
    return checkSdkReturn(
      this.native.WriteColor(value.native),
      'File:WriteColor .emmylua/File.d.lua:324 #1',
      { kind: 'boolean' },
    )
  }
  /** Write bounding box to File. */
  public WriteBoundingBox(value: BoundingBox): boolean {
    return checkSdkReturn(
      this.native.WriteBoundingBox(value.native),
      'File:WriteBoundingBox .emmylua/File.d.lua:328 #1',
      { kind: 'boolean' },
    )
  }
  /** Write string to File. */
  public WriteString(value: string): boolean {
    return checkSdkReturn(
      this.native.WriteString(value),
      'File:WriteString .emmylua/File.d.lua:332 #1',
      { kind: 'boolean' },
    )
  }
  /** Write file ID to File. */
  public WriteFileID(value: string): boolean {
    return checkSdkReturn(
      this.native.WriteFileID(value),
      'File:WriteFileID .emmylua/File.d.lua:336 #1',
      { kind: 'boolean' },
    )
  }
  /** Write buffer to File. */
  public WriteBuffer(buffer: VectorBuffer): boolean {
    return checkSdkReturn(
      this.native.WriteBuffer(buffer.native),
      'File:WriteBuffer .emmylua/File.d.lua:344 #1',
      { kind: 'boolean' },
    )
  }
  /** Write VLE to File. */
  public WriteVLE(value: number): boolean {
    return checkSdkReturn(this.native.WriteVLE(value), 'File:WriteVLE .emmylua/File.d.lua:372 #1', {
      kind: 'boolean',
    })
  }
  /** Write net ID to File. */
  public WriteNetID(value: number): boolean {
    return checkSdkReturn(
      this.native.WriteNetID(value),
      'File:WriteNetID .emmylua/File.d.lua:376 #1',
      { kind: 'boolean' },
    )
  }
  /** Write line to File. */
  public WriteLine(value: string): boolean {
    return checkSdkReturn(
      this.native.WriteLine(value),
      'File:WriteLine .emmylua/File.d.lua:380 #1',
      { kind: 'boolean' },
    )
  }
  /** Read resource ref from File. */
  public ReadResourceRef(): ResourceRef {
    return ResourceRefInstance.wrap(
      checkSdkReturn(
        this.native.ReadResourceRef(),
        'File:ReadResourceRef .emmylua/File.d.lua:194 #1',
        { kind: 'ResourceRef', classes: ['ResourceRef'] },
      ),
    )
  }
  /** Read resource ref list from File. */
  public ReadResourceRefList(): ResourceRefList {
    return ResourceRefListInstance.wrap(
      checkSdkReturn(
        this.native.ReadResourceRefList(),
        'File:ReadResourceRefList .emmylua/File.d.lua:197 #1',
        { kind: 'ResourceRefList', classes: ['ResourceRefList'] },
      ),
    )
  }
  /** Read variant map from File. */
  public ReadVariantMap(): VariantMap {
    return VariantMapInstance.wrap(
      checkSdkReturn(
        this.native.ReadVariantMap(),
        'File:ReadVariantMap .emmylua/File.d.lua:210 #1',
        { kind: 'VariantMap', classes: ['VariantMap'] },
      ),
    )
  }
  /** Write resource ref to File. */
  public WriteResourceRef(value: ResourceRef): boolean {
    return checkSdkReturn(
      this.native.WriteResourceRef(value.native),
      'File:WriteResourceRef .emmylua/File.d.lua:348 #1',
      { kind: 'boolean' },
    )
  }
  /** Write resource ref list to File. */
  public WriteResourceRefList(value: ResourceRefList): boolean {
    return checkSdkReturn(
      this.native.WriteResourceRefList(value.native),
      'File:WriteResourceRefList .emmylua/File.d.lua:352 #1',
      { kind: 'boolean' },
    )
  }
  /** Write variant map to File. */
  public WriteVariantMap(value: VariantMap): boolean {
    return checkSdkReturn(
      this.native.WriteVariantMap(value.native),
      'File:WriteVariantMap .emmylua/File.d.lua:368 #1',
      { kind: 'boolean' },
    )
  }
  /** 用 packageValue、fileName 创建 File。 */
  public static new(packageValue: PackageFile, fileName: string): File
  /** 创建使用默认参数的 File。 */
  public static new(): File
  public static new(...args: [packageValue: PackageFile, fileName: string] | []): File {
    switch (args.length) {
      case 0: {
        return FileInstance.wrap(
          checkSdkReturn(Raw.File.new(), 'File.new .emmylua/File.d.lua:33 #1', {
            kind: 'File',
            classes: ['File'],
          }),
        )
      }
      case 2: {
        const [v0, v1] = args
        return FileInstance.wrap(
          checkSdkReturn(Raw.File.new(v0.native, v1), 'File.new .emmylua/File.d.lua:31 #1', {
            kind: 'File',
            classes: ['File'],
          }),
        )
      }
    }
  }
  /** Read variant from File. */
  public ReadVariant(): Variant {
    return VariantInstance.wrap(
      checkSdkReturn(this.native.ReadVariant(), 'File:ReadVariant .emmylua/File.d.lua:200 #1', {
        kind: 'Variant',
        classes: ['Variant'],
      }),
    )
  }
  /** Open File by package file. */
  public OpenByPackageFile(packageValue: PackageFile, fileName: string): boolean {
    return checkSdkReturn(
      this.native.Open(packageValue.native, fileName),
      'File:Open .emmylua/File.d.lua:43 #1',
      { kind: 'boolean' },
    )
  }

  /** Read string hash from File. */
  public ReadStringHash(): StringHash {
    const hash = checkSdkReturn(
      this.native.ReadStringHash(),
      'File:ReadStringHash .emmylua/File.d.lua:188 #1',
      {
        kind: 'union',
        alternatives: [{ kind: 'StringHash', classes: ['StringHash'] }, { kind: 'string' }],
      },
    )
    return typeof hash === 'string' ? StringHash(hash) : StringHashInstance.wrap(hash)
  }

  /** Read variant by type from File. */
  public ReadVariantByType(typeValue: number): Variant {
    return VariantInstance.wrap(
      checkSdkReturn(
        this.native.ReadVariant(typeValue),
        'File:ReadVariant .emmylua/File.d.lua:204 #1',
        { kind: 'Variant', classes: ['Variant'] },
      ),
    )
  }

  /** Write string hash to File. */
  public WriteStringHash(value: string): boolean {
    return checkSdkReturn(
      this.native.WriteStringHash(value),
      'File:WriteStringHash .emmylua/File.d.lua:340 #1',
      { kind: 'boolean' },
    )
  }

  /** Write variant to File. */
  public WriteVariant(value: Variant): boolean {
    return checkSdkReturn(
      this.native.WriteVariant(value.native),
      'File:WriteVariant .emmylua/File.d.lua:356 #1',
      { kind: 'boolean' },
    )
  }

  /** Write variant data to File. */
  public WriteVariantData(value: Variant): boolean {
    return checkSdkReturn(
      this.native.WriteVariantData(value.native),
      'File:WriteVariantData .emmylua/File.d.lua:360 #1',
      { kind: 'boolean' },
    )
  }

  /** Read variant vector from File. */
  public ReadVariantVector(): ReadonlyArray<VariantInstance> {
    return checkSdkReturn(
      this.native.ReadVariantVector(),
      'File:ReadVariantVector .emmylua/File.d.lua:207 #1',
      { kind: 'array', element: { kind: 'Variant', classes: ['Variant'] } },
    ).map((value) => VariantInstance.wrap(value))
  }

  /** Write variant vector to File. */
  public WriteVariantVector(value: ReadonlyArray<VariantInstance>): boolean {
    return checkSdkReturn(
      this.native.WriteVariantVector(value.map((value) => value.native)),
      'File:WriteVariantVector .emmylua/File.d.lua:364 #1',
      { kind: 'boolean' },
    )
  }
  /** 按指定模式打开文件或数据源。 */
  public static open(fileName: string, ...options: [mode?: number]): File {
    return FileInstance.wrap(
      checkSdkReturn(Raw.File.new(fileName, ...options), 'File.new .emmylua/File.d.lua:29 #1', {
        kind: 'File',
        classes: ['File'],
      }),
    )
  }
}
/** 读写文件并管理当前字节位置。 */
export type File = FileInstance
/** 用 fileName、mode 创建 File。 */
export function File(fileName: string, ...options: [mode?: number]): File {
  return FileInstance.wrap(
    checkSdkReturn(Raw.File(fileName, ...options), 'File .emmylua/File.d.lua:16 #1', {
      kind: 'File',
      classes: ['File'],
    }),
  )
}

/**
 * Resource metadata returned by GetResInfo
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export interface ResInfo {
  /** The ResInfo uuid. */
  readonly uuid: string
  /** The ResInfo fs path. */
  readonly fsPath: string
  /** 尺寸或大小。 */
  readonly size: number
  /** The ResInfo source. */
  readonly source: string
  /** The ResInfo ext. */
  readonly ext: string
  /** The ResInfo alias. */
  readonly alias: Option<string>
}
/**
 * 按资源类型和名称加载、缓存和释放资源。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */

export class ResourceCacheInstance {
  /** @internal */
  public readonly native: Raw.ResourceCache
  private constructor(value: Raw.ResourceCache) {
    this.native = value
  }
  /** @internal */
  public static wrap(value: Raw.ResourceCache): ResourceCacheInstance {
    return new ResourceCacheInstance(value)
  }
  /** The ResourceCache total memory use. */
  public get totalMemoryUse(): number {
    return this.native.totalMemoryUse
  }
  /** 是否自动重新加载已修改资源。 */
  public get autoReloadResources(): boolean {
    return this.native.autoReloadResources
  }
  /** Enable or disable auto reload resources for ResourceCache. */
  public set autoReloadResources(value: boolean) {
    this.native.autoReloadResources = value
  }
  /** 是否返回加载失败的资源。 */
  public get returnFailedResources(): boolean {
    return this.native.returnFailedResources
  }
  /** Enable or disable return failed resources for ResourceCache. */
  public set returnFailedResources(value: boolean) {
    this.native.returnFailedResources = value
  }
  /** 是否优先在资源包中查找。 */
  public get searchPackagesFirst(): boolean {
    return this.native.searchPackagesFirst
  }
  /** Enable or disable search packages first for ResourceCache. */
  public set searchPackagesFirst(value: boolean) {
    this.native.searchPackagesFirst = value
  }
  /** The ResourceCache number of background load resources. */
  public get numBackgroundLoadResources(): number {
    return this.native.numBackgroundLoadResources
  }
  /** The ResourceCache resource dirs. */
  public get resourceDirs(): ReadonlyArray<string> {
    return this.native.resourceDirs
  }
  /** The ResourceCache finish background resources milliseconds. */
  public get finishBackgroundResourcesMs(): number {
    return this.native.finishBackgroundResourcesMs
  }
  /** Set the ResourceCache finish background resources milliseconds. */
  public set finishBackgroundResourcesMs(value: number) {
    this.native.finishBackgroundResourcesMs = value
  }

  /** 按资源类型和名称从缓存取用资源，返回类型由 type 决定。 */
  public GetResource<T extends keyof ResourceTypes>(
    type: T,
    name: string,
    ...options: [sendEventOnFailure?: boolean]
  ): ResourceTypes[T]
  public GetResource(
    type: keyof ResourceTypes,
    name: string,
    ...options: [sendEventOnFailure?: boolean]
  ) {
    switch (type) {
      case 'Animation':
        return AnimationInstance.wrap(
          checkSdkReturn(
            this.native.GetResource('Animation', name, ...options),
            'ResourceCache:GetResource .emmylua/ResourceCache.d.lua:13 #1',
            { kind: 'Animation', classes: ['Animation'] },
          ),
        )
      case 'AnimationSet2D':
        return AnimationSet2DInstance.wrap(
          checkSdkReturn(
            this.native.GetResource('AnimationSet2D', name, ...options),
            'ResourceCache:GetResource .emmylua/ResourceCache.d.lua:13 #1',
            { kind: 'AnimationSet2D', classes: ['AnimationSet2D'] },
          ),
        )
      case 'BlendSpaceResource':
        return BlendSpaceResourceInstance.wrap(
          checkSdkReturn(
            this.native.GetResource('BlendSpaceResource', name, ...options),
            'ResourceCache:GetResource .emmylua/ResourceCache.d.lua:13 #1',
            { kind: 'BlendSpaceResource', classes: ['BlendSpaceResource'] },
          ),
        )
      case 'CPUTexture':
        return CPUTextureInstance.wrap(
          checkSdkReturn(
            this.native.GetResource('CPUTexture', name, ...options),
            'ResourceCache:GetResource .emmylua/ResourceCache.d.lua:13 #1',
            { kind: 'CPUTexture', classes: ['CPUTexture'] },
          ),
        )
      case 'CascadeParticleSystem':
        return CascadeParticleSystemResource.wrap(
          checkSdkReturn(
            this.native.GetResource('CascadeParticleSystem', name, ...options),
            'ResourceCache:GetResource .emmylua/ResourceCache.d.lua:13 #1',
            { kind: 'CascadeParticleSystem', classes: ['CascadeParticleSystem'] },
          ),
        )
      case 'ColorLUT':
        return ColorLUTInstance.wrap(
          checkSdkReturn(
            this.native.GetResource('ColorLUT', name, ...options),
            'ResourceCache:GetResource .emmylua/ResourceCache.d.lua:13 #1',
            { kind: 'ColorLUT', classes: ['ColorLUT'] },
          ),
        )
      case 'Font':
        return FontInstance.wrap(
          checkSdkReturn(
            this.native.GetResource('Font', name, ...options),
            'ResourceCache:GetResource .emmylua/ResourceCache.d.lua:13 #1',
            { kind: 'Font', classes: ['Font'] },
          ),
        )
      case 'Image':
        return ImageInstance.wrap(
          checkSdkReturn(
            this.native.GetResource('Image', name, ...options),
            'ResourceCache:GetResource .emmylua/ResourceCache.d.lua:13 #1',
            { kind: 'Image', classes: ['Image'] },
          ),
        )
      case 'JSONFile':
        return JSONFileInstance.wrap(
          checkSdkReturn(
            this.native.GetResource('JSONFile', name, ...options),
            'ResourceCache:GetResource .emmylua/ResourceCache.d.lua:13 #1',
            { kind: 'JSONFile', classes: ['JSONFile'] },
          ),
        )
      case 'Material':
        return MaterialInstance.wrap(
          checkSdkReturn(
            this.native.GetResource('Material', name, ...options),
            'ResourceCache:GetResource .emmylua/ResourceCache.d.lua:13 #1',
            { kind: 'Material', classes: ['Material'] },
          ),
        )
      case 'Model':
        return ModelInstance.wrap(
          checkSdkReturn(
            this.native.GetResource('Model', name, ...options),
            'ResourceCache:GetResource .emmylua/ResourceCache.d.lua:13 #1',
            { kind: 'Model', classes: ['Model'] },
          ),
        )
      case 'ObjectAnimation':
        return ObjectAnimationInstance.wrap(
          checkSdkReturn(
            this.native.GetResource('ObjectAnimation', name, ...options),
            'ResourceCache:GetResource .emmylua/ResourceCache.d.lua:13 #1',
            { kind: 'ObjectAnimation', classes: ['ObjectAnimation'] },
          ),
        )
      case 'ParticleEffect':
        return ParticleEffectInstance.wrap(
          checkSdkReturn(
            this.native.GetResource('ParticleEffect', name, ...options),
            'ResourceCache:GetResource .emmylua/ResourceCache.d.lua:13 #1',
            { kind: 'ParticleEffect', classes: ['ParticleEffect'] },
          ),
        )
      case 'ParticleEffect2D':
        return ParticleEffect2DInstance.wrap(
          checkSdkReturn(
            this.native.GetResource('ParticleEffect2D', name, ...options),
            'ResourceCache:GetResource .emmylua/ResourceCache.d.lua:13 #1',
            { kind: 'ParticleEffect2D', classes: ['ParticleEffect2D'] },
          ),
        )
      case 'PrefabResource':
        return PrefabResourceInstance.wrap(
          checkSdkReturn(
            this.native.GetResource('PrefabResource', name, ...options),
            'ResourceCache:GetResource .emmylua/ResourceCache.d.lua:13 #1',
            { kind: 'PrefabResource', classes: ['PrefabResource'] },
          ),
        )
      case 'Resource':
        return ResourceInstance.wrap(
          checkSdkReturn(
            this.native.GetResource('Resource', name, ...options),
            'ResourceCache:GetResource .emmylua/ResourceCache.d.lua:13 #1',
            {
              kind: 'Resource',
              classes: [
                'Resource',
                'Animation',
                'AnimationSet2D',
                'BlendSpaceResource',
                'CPUTexture',
                'CascadeParticleSystem',
                'ColorLUT',
                'Font',
                'Image',
                'JSONFile',
                'SurfaceShader',
                'Material',
                'Model',
                'ObjectAnimation',
                'ParticleEffect',
                'ParticleEffect2D',
                'PrefabResource',
                'ResourceWithMetadata',
                'Sound',
                'Sprite2D',
                'SpriteSheet2D',
                'SvgResource',
                'Technique',
                'Texture',
                'Texture2D',
                'Texture2DArray',
                'Texture3D',
                'TextureCube',
                'TmxFile2D',
                'ValueAnimation',
                'VideoTexture',
                'VoxelModel',
                'XMLFile',
                'LuaFile',
              ],
            },
          ),
        )
      case 'ResourceWithMetadata':
        return ResourceWithMetadataInstance.wrap(
          checkSdkReturn(
            this.native.GetResource('ResourceWithMetadata', name, ...options),
            'ResourceCache:GetResource .emmylua/ResourceCache.d.lua:13 #1',
            {
              kind: 'ResourceWithMetadata',
              classes: [
                'ResourceWithMetadata',
                'Animation',
                'Model',
                'Sound',
                'Texture',
                'Texture2D',
                'Texture2DArray',
                'Texture3D',
                'TextureCube',
                'VideoTexture',
              ],
            },
          ),
        )
      case 'Sound':
        return SoundInstance.wrap(
          checkSdkReturn(
            this.native.GetResource('Sound', name, ...options),
            'ResourceCache:GetResource .emmylua/ResourceCache.d.lua:13 #1',
            { kind: 'Sound', classes: ['Sound'] },
          ),
        )
      case 'Sprite2D':
        return Sprite2DInstance.wrap(
          checkSdkReturn(
            this.native.GetResource('Sprite2D', name, ...options),
            'ResourceCache:GetResource .emmylua/ResourceCache.d.lua:13 #1',
            { kind: 'Sprite2D', classes: ['Sprite2D'] },
          ),
        )
      case 'SpriteSheet2D':
        return SpriteSheet2DInstance.wrap(
          checkSdkReturn(
            this.native.GetResource('SpriteSheet2D', name, ...options),
            'ResourceCache:GetResource .emmylua/ResourceCache.d.lua:13 #1',
            { kind: 'SpriteSheet2D', classes: ['SpriteSheet2D'] },
          ),
        )
      case 'SurfaceShader':
        return SurfaceShaderInstance.wrap(
          checkSdkReturn(
            this.native.GetResource('SurfaceShader', name, ...options),
            'ResourceCache:GetResource .emmylua/ResourceCache.d.lua:13 #1',
            { kind: 'SurfaceShader', classes: ['SurfaceShader'] },
          ),
        )
      case 'SvgResource':
        return SvgResourceInstance.wrap(
          checkSdkReturn(
            this.native.GetResource('SvgResource', name, ...options),
            'ResourceCache:GetResource .emmylua/ResourceCache.d.lua:13 #1',
            { kind: 'SvgResource', classes: ['SvgResource'] },
          ),
        )
      case 'Technique':
        return TechniqueInstance.wrap(
          checkSdkReturn(
            this.native.GetResource('Technique', name, ...options),
            'ResourceCache:GetResource .emmylua/ResourceCache.d.lua:13 #1',
            { kind: 'Technique', classes: ['Technique'] },
          ),
        )
      case 'Texture':
        return TextureInstance.wrap(
          checkSdkReturn(
            this.native.GetResource('Texture', name, ...options),
            'ResourceCache:GetResource .emmylua/ResourceCache.d.lua:13 #1',
            {
              kind: 'Texture',
              classes: [
                'Texture',
                'Texture2D',
                'Texture2DArray',
                'Texture3D',
                'TextureCube',
                'VideoTexture',
              ],
            },
          ),
        )
      case 'Texture2D':
        return Texture2DInstance.wrap(
          checkSdkReturn(
            this.native.GetResource('Texture2D', name, ...options),
            'ResourceCache:GetResource .emmylua/ResourceCache.d.lua:13 #1',
            { kind: 'Texture2D', classes: ['Texture2D', 'VideoTexture'] },
          ),
        )
      case 'Texture2DArray':
        return Texture2DArrayInstance.wrap(
          checkSdkReturn(
            this.native.GetResource('Texture2DArray', name, ...options),
            'ResourceCache:GetResource .emmylua/ResourceCache.d.lua:13 #1',
            { kind: 'Texture2DArray', classes: ['Texture2DArray'] },
          ),
        )
      case 'Texture3D':
        return Texture3DInstance.wrap(
          checkSdkReturn(
            this.native.GetResource('Texture3D', name, ...options),
            'ResourceCache:GetResource .emmylua/ResourceCache.d.lua:13 #1',
            { kind: 'Texture3D', classes: ['Texture3D'] },
          ),
        )
      case 'TextureCube':
        return TextureCubeInstance.wrap(
          checkSdkReturn(
            this.native.GetResource('TextureCube', name, ...options),
            'ResourceCache:GetResource .emmylua/ResourceCache.d.lua:13 #1',
            { kind: 'TextureCube', classes: ['TextureCube'] },
          ),
        )
      case 'TmxFile2D':
        return TmxFile2DInstance.wrap(
          checkSdkReturn(
            this.native.GetResource('TmxFile2D', name, ...options),
            'ResourceCache:GetResource .emmylua/ResourceCache.d.lua:13 #1',
            { kind: 'TmxFile2D', classes: ['TmxFile2D'] },
          ),
        )
      case 'ValueAnimation':
        return ValueAnimationInstance.wrap(
          checkSdkReturn(
            this.native.GetResource('ValueAnimation', name, ...options),
            'ResourceCache:GetResource .emmylua/ResourceCache.d.lua:13 #1',
            { kind: 'ValueAnimation', classes: ['ValueAnimation'] },
          ),
        )
      case 'VideoTexture':
        return VideoTextureInstance.wrap(
          checkSdkReturn(
            this.native.GetResource('VideoTexture', name, ...options),
            'ResourceCache:GetResource .emmylua/ResourceCache.d.lua:13 #1',
            { kind: 'VideoTexture', classes: ['VideoTexture'] },
          ),
        )
      case 'VoxelModel':
        return VoxelModelInstance.wrap(
          checkSdkReturn(
            this.native.GetResource('VoxelModel', name, ...options),
            'ResourceCache:GetResource .emmylua/ResourceCache.d.lua:13 #1',
            { kind: 'VoxelModel', classes: ['VoxelModel'] },
          ),
        )
      case 'XMLFile':
        return XMLFileInstance.wrap(
          checkSdkReturn(
            this.native.GetResource('XMLFile', name, ...options),
            'ResourceCache:GetResource .emmylua/ResourceCache.d.lua:13 #1',
            { kind: 'XMLFile', classes: ['XMLFile'] },
          ),
        )
    }
  }

  /**
   * Get resource metadata
   * @param uri - Resource URI
   * @returns info Resource info table, or Option.None() if not found
   */
  public GetResInfo(uri: string): Option<ResInfo> {
    return Option.fromUndefined(
      checkSdkReturn(
        this.native.GetResInfo(uri),
        'ResourceCache:GetResInfo .emmylua/ResourceCache.extensions.d.lua:32 #1',
        {
          kind: 'union',
          alternatives: [
            {
              kind: 'ResInfo',
              classes: ['ResInfo'],
              fields: {
                uuid: { kind: 'string' },
                fsPath: { kind: 'string' },
                size: { kind: 'integer' },
                source: { kind: 'string' },
                ext: { kind: 'string' },
                alias: { kind: 'union', alternatives: [{ kind: 'string' }, { kind: 'nil' }] },
              },
            },
            { kind: 'nil' },
          ],
        },
      ),
    ).map((info) => ({
      uuid: info.uuid,
      fsPath: info.fsPath,
      size: info.size,
      source: info.source,
      ext: info.ext,
      alias: Option.fromUndefined(info.alias),
    }))
  }
  /**
   * 异步加载资源，加载失败时回调收到空 Option。
   * @param typeName - Resource type name (e.g. "JSONFile", "XMLFile", "BinaryFile")
   * @param uri - Resource URI (uuid://, alias://, fs_path)
   * @param callback - Completion callback
   */
  public GetResourceAsync(
    typeName: string,
    uri: string,
    callback: (this: void, resource: Option<Resource>) => void,
  ): void {
    this.native.GetResourceAsync(typeName, uri, (resource) => {
      callback(Option.fromUndefined(resource).map((v) => ResourceInstance.wrap(v)))
    })
  }
  /** Return ResourceCache res refs for uris. */
  public GetResRefsForUris(
    uris: ReadonlyArray<string>,
    ...options: [includeSelf?: boolean]
  ): ReadonlyArray<string> {
    return checkSdkReturn(
      this.native.GetResRefs(uris, ...options),
      'ResourceCache:GetResRefs .emmylua/ResourceCache.extensions.d.lua:27 #1',
      { kind: 'array', element: { kind: 'string' } },
    )
  }
  /**
   * Download a single resource
   * @param uri - Resource URI (uuid://, alias://, fs_path)
   * @param options - onComplete — Completion callback
   */
  public DownloadResource(
    uri: string,
    ...options: [onComplete?: (this: void, success: boolean, errorMessage: string) => void]
  ): void {
    this.native.DownloadResource(uri, ...options)
  }
  /**
   * Download multiple resources
   * @param uris - Array of resource URIs
   * @param options - onComplete — Completion callback；onProgress — Progress callback
   * @returns groupId Download group ID
   */
  public DownloadResources(
    uris: ReadonlyArray<string>,
    ...options: [
      onComplete?: (this: void, success: boolean, failedCount: number) => void,
      onProgress?: (
        this: void,
        completed: number,
        total: number,
        downloadedBytes: number,
        totalBytes: number,
      ) => void,
    ]
  ): number {
    return checkSdkReturn(
      this.native.DownloadResources(uris, ...options),
      'ResourceCache:DownloadResources .emmylua/ResourceCache.extensions.d.lua:63 #1',
      { kind: 'integer' },
    )
  }
  /**
   * Start observing background download activity.
   * Monitors activeCount changes and accumulates downloaded bytes.
   * With onComplete: auto-ends when activeCount reaches 0.
   * Without onComplete: persists until StopObservingDownloads is called.
   * @param onProgress - Progress callback
   * @param options - onComplete — Called when activeCount reaches 0 (enables auto-end)
   * @returns observerId Use with StopObservingDownloads to cancel
   */
  public ObserveDownloads(
    onProgress: (
      this: void,
      completedCount: number,
      totalCount: number,
      completedBytes: number,
    ) => void,
    ...options: [onComplete?: (this: void, completedBytes: number) => void]
  ): number {
    return checkSdkReturn(
      this.native.ObserveDownloads(onProgress, ...options),
      'ResourceCache:ObserveDownloads .emmylua/ResourceCache.extensions.d.lua:101 #1',
      { kind: 'integer' },
    )
  }
  /** Add ResourceCache resource dir. */
  public AddResourceDir(pathName: string, ...options: [append?: boolean]): boolean {
    return checkSdkReturn(
      this.native.AddResourceDir(pathName, ...options),
      'ResourceCache:AddResourceDir .emmylua/ResourceCache.d.lua:18 #1',
      { kind: 'boolean' },
    )
  }
  /** Release ResourceCache all resources. */
  public ReleaseAllResources(...options: [force?: boolean]): void {
    const [result] = this.native.ReleaseAllResources(...options)
    checkSdkReturn(result, 'ResourceCache:ReleaseAllResources .emmylua/ResourceCache.d.lua:22 #1', {
      kind: 'nil',
    })
  }
  /** Reload ResourceCache resource. */
  public ReloadResource(resource: Resource): boolean {
    return checkSdkReturn(
      this.native.ReloadResource(resource.native),
      'ResourceCache:ReloadResource .emmylua/ResourceCache.d.lua:26 #1',
      { kind: 'boolean' },
    )
  }
  /** Reload ResourceCache resource with dependencies. */
  public ReloadResourceWithDependencies(fileName: string): void {
    const [result] = this.native.ReloadResourceWithDependencies(fileName)
    checkSdkReturn(
      result,
      'ResourceCache:ReloadResourceWithDependencies .emmylua/ResourceCache.d.lua:30 #1',
      { kind: 'nil' },
    )
  }
  /** Set ResourceCache memory budget. */
  public SetMemoryBudget(typeValue: string, budget: number): void {
    const [result] = this.native.SetMemoryBudget(typeValue, budget)
    checkSdkReturn(result, 'ResourceCache:SetMemoryBudget .emmylua/ResourceCache.d.lua:40 #1', {
      kind: 'nil',
    })
  }
  /** Set ResourceCache auto reload resources. */
  public SetAutoReloadResources(enable: boolean): void {
    const [result] = this.native.SetAutoReloadResources(enable)
    checkSdkReturn(
      result,
      'ResourceCache:SetAutoReloadResources .emmylua/ResourceCache.d.lua:44 #1',
      { kind: 'nil' },
    )
  }
  /** Set ResourceCache return failed resources. */
  public SetReturnFailedResources(enable: boolean): void {
    const [result] = this.native.SetReturnFailedResources(enable)
    checkSdkReturn(
      result,
      'ResourceCache:SetReturnFailedResources .emmylua/ResourceCache.d.lua:48 #1',
      { kind: 'nil' },
    )
  }
  /** Set ResourceCache search packages first. */
  public SetSearchPackagesFirst(value: boolean): void {
    const [result] = this.native.SetSearchPackagesFirst(value)
    checkSdkReturn(
      result,
      'ResourceCache:SetSearchPackagesFirst .emmylua/ResourceCache.d.lua:52 #1',
      { kind: 'nil' },
    )
  }
  /** Set ResourceCache finish background resources milliseconds. */
  public SetFinishBackgroundResourcesMs(ms: number): void {
    const [result] = this.native.SetFinishBackgroundResourcesMs(ms)
    checkSdkReturn(
      result,
      'ResourceCache:SetFinishBackgroundResourcesMs .emmylua/ResourceCache.d.lua:56 #1',
      { kind: 'nil' },
    )
  }
  /** Return ResourceCache file. */
  public GetFile(name: string): File {
    return FileInstance.wrap(
      checkSdkReturn(
        this.native.GetFile(name),
        'ResourceCache:GetFile .emmylua/ResourceCache.d.lua:60 #1',
        { kind: 'File', classes: ['File'] },
      ),
    )
  }
  /** Return ResourceCache resource async ex. */
  public GetResourceAsyncEx(
    typeValue: string,
    name: string,
    ...options: [sendEventOnFailure?: boolean]
  ): Resource {
    return ResourceInstance.wrap(
      checkSdkReturn(
        this.native.GetResourceAsyncEx(typeValue, name, ...options),
        'ResourceCache:GetResourceAsyncEx .emmylua/ResourceCache.d.lua:66 #1',
        {
          kind: 'Resource',
          classes: [
            'Resource',
            'Animation',
            'AnimationSet2D',
            'BlendSpaceResource',
            'CPUTexture',
            'CascadeParticleSystem',
            'ColorLUT',
            'Font',
            'Image',
            'JSONFile',
            'SurfaceShader',
            'Material',
            'Model',
            'ObjectAnimation',
            'ParticleEffect',
            'ParticleEffect2D',
            'PrefabResource',
            'ResourceWithMetadata',
            'Sound',
            'Sprite2D',
            'SpriteSheet2D',
            'SvgResource',
            'Technique',
            'Texture',
            'Texture2D',
            'Texture2DArray',
            'Texture3D',
            'TextureCube',
            'TmxFile2D',
            'ValueAnimation',
            'VideoTexture',
            'VoxelModel',
            'XMLFile',
            'LuaFile',
          ],
        },
      ),
    )
  }
  /** Return ResourceCache existing resource. */
  public GetExistingResource(typeValue: string, name: string): Resource {
    return ResourceInstance.wrap(
      checkSdkReturn(
        this.native.GetExistingResource(typeValue, name),
        'ResourceCache:GetExistingResource .emmylua/ResourceCache.d.lua:71 #1',
        {
          kind: 'Resource',
          classes: [
            'Resource',
            'Animation',
            'AnimationSet2D',
            'BlendSpaceResource',
            'CPUTexture',
            'CascadeParticleSystem',
            'ColorLUT',
            'Font',
            'Image',
            'JSONFile',
            'SurfaceShader',
            'Material',
            'Model',
            'ObjectAnimation',
            'ParticleEffect',
            'ParticleEffect2D',
            'PrefabResource',
            'ResourceWithMetadata',
            'Sound',
            'Sprite2D',
            'SpriteSheet2D',
            'SvgResource',
            'Technique',
            'Texture',
            'Texture2D',
            'Texture2DArray',
            'Texture3D',
            'TextureCube',
            'TmxFile2D',
            'ValueAnimation',
            'VideoTexture',
            'VoxelModel',
            'XMLFile',
            'LuaFile',
          ],
        },
      ),
    )
  }
  /** 在后台请求加载指定类型和名称的资源。 */
  public BackgroundLoadResource(
    typeValue: string,
    name: string,
    ...options: [sendEventOnFailure?: boolean]
  ): boolean {
    return checkSdkReturn(
      this.native.BackgroundLoadResource(typeValue, name, ...options),
      'ResourceCache:BackgroundLoadResource .emmylua/ResourceCache.d.lua:77 #1',
      { kind: 'boolean' },
    )
  }
  /** Return ResourceCache number of background load resources. */
  public GetNumBackgroundLoadResources(): number {
    return checkSdkReturn(
      this.native.GetNumBackgroundLoadResources(),
      'ResourceCache:GetNumBackgroundLoadResources .emmylua/ResourceCache.d.lua:80 #1',
      { kind: 'integer' },
    )
  }
  /** Return ResourceCache resource dirs. */
  public GetResourceDirs(): ReadonlyArray<string> {
    return checkSdkReturn(
      this.native.GetResourceDirs(),
      'ResourceCache:GetResourceDirs .emmylua/ResourceCache.d.lua:83 #1',
      { kind: 'array', element: { kind: 'string' } },
    )
  }
  /** 检查给定名称的条目是否存在。 */
  public Exists(name: string): boolean {
    return checkSdkReturn(
      this.native.Exists(name),
      'ResourceCache:Exists .emmylua/ResourceCache.d.lua:87 #1',
      { kind: 'boolean' },
    )
  }
  /** Return ResourceCache total memory use. */
  public GetTotalMemoryUse(): number {
    return checkSdkReturn(
      this.native.GetTotalMemoryUse(),
      'ResourceCache:GetTotalMemoryUse .emmylua/ResourceCache.d.lua:98 #1',
      { kind: 'integer' },
    )
  }
  /** Return ResourceCache resource file name. */
  public GetResourceFileName(name: string): string {
    return checkSdkReturn(
      this.native.GetResourceFileName(name),
      'ResourceCache:GetResourceFileName .emmylua/ResourceCache.d.lua:102 #1',
      { kind: 'string' },
    )
  }
  /** Return ResourceCache auto reload resources. */
  public GetAutoReloadResources(): boolean {
    return checkSdkReturn(
      this.native.GetAutoReloadResources(),
      'ResourceCache:GetAutoReloadResources .emmylua/ResourceCache.d.lua:105 #1',
      { kind: 'boolean' },
    )
  }
  /** Return ResourceCache return failed resources. */
  public GetReturnFailedResources(): boolean {
    return checkSdkReturn(
      this.native.GetReturnFailedResources(),
      'ResourceCache:GetReturnFailedResources .emmylua/ResourceCache.d.lua:108 #1',
      { kind: 'boolean' },
    )
  }
  /** Return ResourceCache search packages first. */
  public GetSearchPackagesFirst(): boolean {
    return checkSdkReturn(
      this.native.GetSearchPackagesFirst(),
      'ResourceCache:GetSearchPackagesFirst .emmylua/ResourceCache.d.lua:111 #1',
      { kind: 'boolean' },
    )
  }
  /** Return ResourceCache finish background resources milliseconds. */
  public GetFinishBackgroundResourcesMs(): number {
    return checkSdkReturn(
      this.native.GetFinishBackgroundResourcesMs(),
      'ResourceCache:GetFinishBackgroundResourcesMs .emmylua/ResourceCache.d.lua:114 #1',
      { kind: 'integer' },
    )
  }
  /** Return ResourceCache preferred resource dir. */
  public GetPreferredResourceDir(path: string): string {
    return checkSdkReturn(
      this.native.GetPreferredResourceDir(path),
      'ResourceCache:GetPreferredResourceDir .emmylua/ResourceCache.d.lua:118 #1',
      { kind: 'string' },
    )
  }
  /** Sanitate resource name on ResourceCache using name. */
  public SanitateResourceName(name: string): string {
    return checkSdkReturn(
      this.native.SanitateResourceName(name),
      'ResourceCache:SanitateResourceName .emmylua/ResourceCache.d.lua:122 #1',
      { kind: 'string' },
    )
  }
  /** Sanitate resource dir name on ResourceCache using name. */
  public SanitateResourceDirName(name: string): string {
    return checkSdkReturn(
      this.native.SanitateResourceDirName(name),
      'ResourceCache:SanitateResourceDirName .emmylua/ResourceCache.d.lua:126 #1',
      { kind: 'string' },
    )
  }
  /** Release ResourceCache resource. */
  public ReleaseResource(typeValue: string, name: string, ...options: [force?: boolean]): void {
    const [result] = this.native.ReleaseResource(typeValue, name, ...options)
    checkSdkReturn(result, 'ResourceCache:ReleaseResource .emmylua/ResourceCache.d.lua:132 #1', {
      kind: 'nil',
    })
  }

  /**
   * Get recursive refs for a resource URI or array of URIs (merged, deduplicated)
   * @param uri - Resource URI (uuid://, alias://, fs_path)
   * @param options - includeSelf — Include the input URI(s) themselves (default false)
   * @returns refs Array of uuid:// refs
   */
  public GetResRefs(uri: string, ...options: [includeSelf?: boolean]): ReadonlyArray<string> {
    return checkSdkReturn(
      this.native.GetResRefs(uri, ...options),
      'ResourceCache:GetResRefs .emmylua/ResourceCache.extensions.d.lua:26 #1',
      { kind: 'array', element: { kind: 'string' } },
    )
  }
  /**
   * Get fs_path (virtual path) for a resource URI
   * @param uri - Resource URI
   * @returns fsPath
   */
  public GetResVirtualPath(uri: string): string {
    return checkSdkReturn(
      this.native.GetResVirtualPath(uri),
      'ResourceCache:GetResVirtualPath .emmylua/ResourceCache.extensions.d.lua:37 #1',
      { kind: 'string' },
    )
  }
  /**
   * Get raw UUID for a resource
   * @param uri - Resource URI (fs_path, alias://, uuid://)
   * @returns uuid Raw UUID string (e.g. "B_J0gVyL...")
   */
  public GetResUuid(uri: string): string {
    return checkSdkReturn(
      this.native.GetResUuid(uri),
      'ResourceCache:GetResUuid .emmylua/ResourceCache.extensions.d.lua:42 #1',
      { kind: 'string' },
    )
  }
  /**
   * Get uuid:// path for a resource
   * @param uri - Resource URI (fs_path, alias://, uuid://)
   * @returns uuidPath Full UUID path (e.g. "uuid://B_J0gVyL...")
   */
  public GetResUuidPath(uri: string): string {
    return checkSdkReturn(
      this.native.GetResUuidPath(uri),
      'ResourceCache:GetResUuidPath .emmylua/ResourceCache.extensions.d.lua:47 #1',
      { kind: 'string' },
    )
  }
  /**
   * Cancel a resource download
   * @param uri - Resource URI
   * @returns cancelled
   */
  public CancelDownload(uri: string): boolean {
    return checkSdkReturn(
      this.native.CancelDownload(uri),
      'ResourceCache:CancelDownload .emmylua/ResourceCache.extensions.d.lua:68 #1',
      { kind: 'boolean' },
    )
  }
  /**
   * Cancel a download group (returned by DownloadResources)
   * @param groupId - Group ID from DownloadResources
   */
  public CancelDownloadGroup(groupId: number): void {
    this.native.CancelDownloadGroup(groupId)
  }
  /**
   * Get download state of a resource
   * @param uri - Resource URI
   * @returns state
   */
  public GetDownloadState(uri: string): number {
    return checkSdkReturn(
      this.native.GetDownloadState(uri),
      'ResourceCache:GetDownloadState .emmylua/ResourceCache.extensions.d.lua:77 #1',
      { kind: 'integer' },
    )
  }
  /**
   * Stop observing downloads early (before activeCount reaches 0).
   * @param observerId - ID returned by ObserveDownloads
   */
  public StopObservingDownloads(observerId: number): void {
    this.native.StopObservingDownloads(observerId)
  }
  /** Return ResourceCache memory budget. */
  public GetMemoryBudget(typeValue: string): number {
    return checkSdkReturn(
      this.native.GetMemoryBudget(typeValue),
      'ResourceCache:GetMemoryBudget .emmylua/ResourceCache.d.lua:91 #1',
      { kind: 'integer' },
    )
  }

  /** Return ResourceCache memory use. */
  public GetMemoryUse(typeValue: string): number {
    return checkSdkReturn(
      this.native.GetMemoryUse(typeValue),
      'ResourceCache:GetMemoryUse .emmylua/ResourceCache.d.lua:95 #1',
      { kind: 'integer' },
    )
  }
  /** Set ResourceCache memory budget by hash. */
  public SetMemoryBudgetByHash(typeValue: ApiMath.StringHash, budget: number): void {
    const [result] = this.native.SetMemoryBudget(typeValue.native, budget)
    checkSdkReturn(result, 'ResourceCache:SetMemoryBudget .emmylua/ResourceCache.d.lua:35 #1', {
      kind: 'nil',
    })
  }
}
/** 按资源类型和名称加载、缓存和释放资源。 */
export type ResourceCache = ResourceCacheInstance
/** 全局资源缓存，按资源类型和名称加载或取回资源。 */
export const cache: ResourceCache = ResourceCacheInstance.wrap(Raw.cache)

/**
 * 可由资源缓存按名称查找的引擎资源。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class ResourceInstance {
  /** @internal */
  public readonly native: Raw.Resource
  private constructor(value: Raw.Resource) {
    this.native = value
  }
  /** @internal */
  public static wrap(value: Raw.Resource): ResourceInstance {
    return new ResourceInstance(value)
  }
  /** 对象名称。 */
  public get name(): string {
    return this.native.name
  }
  /** The Resource memory use. */
  public get memoryUse(): number {
    return this.native.memoryUse
  }
  /** 从指定数据源加载对象内容。 */
  public Load(fileName: string): boolean {
    return checkSdkReturn(
      this.native.Load(fileName),
      'Resource:Load .emmylua/Resource.d.lua:16 #1',
      { kind: 'boolean' },
    )
  }
  /** 保存Resource 的数据。 */
  public Save(fileName: string): boolean {
    return checkSdkReturn(
      this.native.Save(fileName),
      'Resource:Save .emmylua/Resource.d.lua:24 #1',
      { kind: 'boolean' },
    )
  }
  /** 返回当前对象的名称。 */
  public GetName(): string {
    return checkSdkReturn(this.native.GetName(), 'Resource:GetName .emmylua/Resource.d.lua:27 #1', {
      kind: 'string',
    })
  }
  /** Return Resource memory use. */
  public GetMemoryUse(): number {
    return checkSdkReturn(
      this.native.GetMemoryUse(),
      'Resource:GetMemoryUse .emmylua/Resource.d.lua:33 #1',
      { kind: 'integer' },
    )
  }
  /** Load Resource by deserializer. */
  public LoadByDeserializer(source: Deserializer): boolean {
    return checkSdkReturn(
      this.native.Load(source.native),
      'Resource:Load .emmylua/Resource.d.lua:12 #1',
      { kind: 'boolean' },
    )
  }
  /** Save Resource by serializer. */
  public SaveBySerializer(dest: Serializer): boolean {
    return checkSdkReturn(
      this.native.Save(dest.native),
      'Resource:Save .emmylua/Resource.d.lua:20 #1',
      { kind: 'boolean' },
    )
  }
  /** 名称的哈希值。 */
  public get nameHash(): StringHash {
    const hash = this.native.nameHash
    return typeof hash === 'string' ? StringHash(hash) : StringHashInstance.wrap(hash)
  }

  /** Return Resource name hash. */
  public GetNameHash(): StringHash {
    const hash = checkSdkReturn(
      this.native.GetNameHash(),
      'Resource:GetNameHash .emmylua/Resource.d.lua:30 #1',
      {
        kind: 'union',
        alternatives: [{ kind: 'StringHash', classes: ['StringHash'] }, { kind: 'string' }],
      },
    )
    return typeof hash === 'string' ? StringHash(hash) : StringHashInstance.wrap(hash)
  }
}
/** 可由资源缓存按名称查找的引擎资源。 */
export type Resource = ResourceInstance

/**
 * Texture，继承自 ResourceWithMetadata。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class TextureInstance {
  /** @internal */
  public readonly native: Raw.Texture
  private constructor(value: Raw.Texture) {
    this.native = value
  }
  /** @internal */
  public static wrap(value: Raw.Texture): TextureInstance {
    return new TextureInstance(value)
  }
  /** The Texture format. */
  public get format(): number {
    return this.native.format
  }
  /** 是否使用了压缩格式。 */
  public get compressed(): boolean {
    return this.native.compressed
  }
  /** The Texture levels. */
  public get levels(): number {
    return this.native.levels
  }
  /** 宽度。 */
  public get width(): number {
    return this.native.width
  }
  /** 高度。 */
  public get height(): number {
    return this.native.height
  }
  /** The Texture components. */
  public get components(): number {
    return this.native.components
  }
  /** The Texture filter mode. */
  public get filterMode(): number {
    return this.native.filterMode
  }
  /** Set the Texture filter mode. */
  public set filterMode(value: number) {
    this.native.filterMode = value
  }
  /** The Texture anisotropy. */
  public get anisotropy(): number {
    return this.native.anisotropy
  }
  /** Set the Texture anisotropy. */
  public set anisotropy(value: number) {
    this.native.anisotropy = value
  }
  /** The Texture border color. */
  public get borderColor(): Color {
    return ColorInstance.wrap(this.native.borderColor)
  }
  /** Set the Texture border color. */
  public set borderColor(value: Color) {
    this.native.borderColor = value.native
  }
  /** 是否使用 sRGB 色彩空间。 */
  public get sRGB(): boolean {
    return this.native.sRGB
  }
  /** Enable or disable s RGB for Texture. */
  public set sRGB(value: boolean) {
    this.native.sRGB = value
  }
  /** The Texture multi sample. */
  public get multiSample(): number {
    return this.native.multiSample
  }
  /** Whether auto resolve is enabled for Texture. */
  public get autoResolve(): boolean {
    return this.native.autoResolve
  }
  /** 是否需要重新解析渲染结果。 */
  public get resolveDirty(): boolean {
    return this.native.resolveDirty
  }
  /** Whether levels dirty is enabled for Texture. */
  public get levelsDirty(): boolean {
    return this.native.levelsDirty
  }
  /** The Texture backup texture. */
  public get backupTexture(): Texture {
    return TextureInstance.wrap(this.native.backupTexture)
  }
  /** Set the Texture backup texture. */
  public set backupTexture(value: Texture) {
    this.native.backupTexture = value.native
  }
  /** The Texture usage. */
  public get usage(): number {
    return this.native.usage
  }
  /** Enable storage-image writes before allocating the texture. */
  public SetComputeWrite(enabled: boolean): void {
    const [result] = this.native.SetComputeWrite(enabled)
    checkSdkReturn(result, 'Texture:SetComputeWrite .emmylua/Texture.d.lua:26 #1', { kind: 'nil' })
  }
  /** Return the requested allocation flag; set it before SetSize to enable storage-image writes. */
  public IsComputeWrite(): boolean {
    return checkSdkReturn(
      this.native.IsComputeWrite(),
      'Texture:IsComputeWrite .emmylua/Texture.d.lua:30 #1',
      { kind: 'boolean' },
    )
  }
  /** Set Texture number of levels. */
  public SetNumLevels(levels: number): void {
    const [result] = this.native.SetNumLevels(levels)
    checkSdkReturn(result, 'Texture:SetNumLevels .emmylua/Texture.d.lua:34 #1', { kind: 'nil' })
  }
  /** Set Texture filter mode. */
  public SetFilterMode(filter: number): void {
    const [result] = this.native.SetFilterMode(filter)
    checkSdkReturn(result, 'Texture:SetFilterMode .emmylua/Texture.d.lua:38 #1', { kind: 'nil' })
  }
  /** Set Texture address mode. */
  public SetAddressMode(coord: number, address: number): void {
    const [result] = this.native.SetAddressMode(coord, address)
    checkSdkReturn(result, 'Texture:SetAddressMode .emmylua/Texture.d.lua:43 #1', { kind: 'nil' })
  }
  /** Set Texture anisotropy. */
  public SetAnisotropy(level: number): void {
    const [result] = this.native.SetAnisotropy(level)
    checkSdkReturn(result, 'Texture:SetAnisotropy .emmylua/Texture.d.lua:47 #1', { kind: 'nil' })
  }
  /** Set Texture border color. */
  public SetBorderColor(color: Color): void {
    const [result] = this.native.SetBorderColor(color.native)
    checkSdkReturn(result, 'Texture:SetBorderColor .emmylua/Texture.d.lua:51 #1', { kind: 'nil' })
  }
  /** Enable depth comparison sampling for a shadow texture. */
  public SetShadowCompare(enable: boolean): void {
    const [result] = this.native.SetShadowCompare(enable)
    checkSdkReturn(result, 'Texture:SetShadowCompare .emmylua/Texture.d.lua:56 #1', { kind: 'nil' })
  }
  /** Set Texture SRGB. */
  public SetSRGB(enable: boolean): void {
    const [result] = this.native.SetSRGB(enable)
    checkSdkReturn(result, 'Texture:SetSRGB .emmylua/Texture.d.lua:60 #1', {
      kind: 'nil',
    })
  }
  /** Set Texture backup texture. */
  public SetBackupTexture(texture: Texture): void {
    const [result] = this.native.SetBackupTexture(texture.native)
    checkSdkReturn(result, 'Texture:SetBackupTexture .emmylua/Texture.d.lua:64 #1', { kind: 'nil' })
  }
  /** Set Texture mips to skip. */
  public SetMipsToSkip(quality: number, toSkip: number): void {
    const [result] = this.native.SetMipsToSkip(quality, toSkip)
    checkSdkReturn(result, 'Texture:SetMipsToSkip .emmylua/Texture.d.lua:69 #1', { kind: 'nil' })
  }
  /** Return Texture format. */
  public GetFormat(): number {
    return checkSdkReturn(
      this.native.GetFormat(),
      'Texture:GetFormat .emmylua/Texture.d.lua:72 #1',
      { kind: 'integer' },
    )
  }
  /** 判断是否使用了压缩格式。 */
  public IsCompressed(): boolean {
    return checkSdkReturn(
      this.native.IsCompressed(),
      'Texture:IsCompressed .emmylua/Texture.d.lua:75 #1',
      { kind: 'boolean' },
    )
  }
  /** Return Texture levels. */
  public GetLevels(): number {
    return checkSdkReturn(
      this.native.GetLevels(),
      'Texture:GetLevels .emmylua/Texture.d.lua:78 #1',
      { kind: 'integer' },
    )
  }
  /** 返回水平方向的尺寸。 */
  public GetWidth(): number {
    return checkSdkReturn(this.native.GetWidth(), 'Texture:GetWidth .emmylua/Texture.d.lua:81 #1', {
      kind: 'integer',
    })
  }
  /** 返回垂直方向的尺寸。 */
  public GetHeight(): number {
    return checkSdkReturn(
      this.native.GetHeight(),
      'Texture:GetHeight .emmylua/Texture.d.lua:84 #1',
      { kind: 'integer' },
    )
  }
  /** Return Texture filter mode. */
  public GetFilterMode(): number {
    return checkSdkReturn(
      this.native.GetFilterMode(),
      'Texture:GetFilterMode .emmylua/Texture.d.lua:87 #1',
      { kind: 'integer' },
    )
  }
  /** Return Texture address mode. */
  public GetAddressMode(coord: number): number {
    return checkSdkReturn(
      this.native.GetAddressMode(coord),
      'Texture:GetAddressMode .emmylua/Texture.d.lua:91 #1',
      { kind: 'integer' },
    )
  }
  /** Return Texture anisotropy. */
  public GetAnisotropy(): number {
    return checkSdkReturn(
      this.native.GetAnisotropy(),
      'Texture:GetAnisotropy .emmylua/Texture.d.lua:94 #1',
      { kind: 'integer' },
    )
  }
  /** Return Texture border color. */
  public GetBorderColor(): Color {
    return ColorInstance.wrap(
      checkSdkReturn(
        this.native.GetBorderColor(),
        'Texture:GetBorderColor .emmylua/Texture.d.lua:97 #1',
        { kind: 'Color', classes: ['Color'] },
      ),
    )
  }
  /** Return whether depth comparison sampling is enabled. */
  public GetShadowCompare(): boolean {
    return checkSdkReturn(
      this.native.GetShadowCompare(),
      'Texture:GetShadowCompare .emmylua/Texture.d.lua:101 #1',
      { kind: 'boolean' },
    )
  }
  /** Return Texture SRGB. */
  public GetSRGB(): boolean {
    return checkSdkReturn(this.native.GetSRGB(), 'Texture:GetSRGB .emmylua/Texture.d.lua:104 #1', {
      kind: 'boolean',
    })
  }
  /** Return Texture multi sample. */
  public GetMultiSample(): number {
    return checkSdkReturn(
      this.native.GetMultiSample(),
      'Texture:GetMultiSample .emmylua/Texture.d.lua:107 #1',
      { kind: 'integer' },
    )
  }
  /** Return Texture auto resolve. */
  public GetAutoResolve(): boolean {
    return checkSdkReturn(
      this.native.GetAutoResolve(),
      'Texture:GetAutoResolve .emmylua/Texture.d.lua:110 #1',
      { kind: 'boolean' },
    )
  }
  /** 判断是否需要重新解析渲染结果。 */
  public IsResolveDirty(): boolean {
    return checkSdkReturn(
      this.native.IsResolveDirty(),
      'Texture:IsResolveDirty .emmylua/Texture.d.lua:113 #1',
      { kind: 'boolean' },
    )
  }
  /** Return Texture levels dirty. */
  public GetLevelsDirty(): boolean {
    return checkSdkReturn(
      this.native.GetLevelsDirty(),
      'Texture:GetLevelsDirty .emmylua/Texture.d.lua:116 #1',
      { kind: 'boolean' },
    )
  }
  /** Return Texture backup texture. */
  public GetBackupTexture(): Texture {
    return TextureInstance.wrap(
      checkSdkReturn(
        this.native.GetBackupTexture(),
        'Texture:GetBackupTexture .emmylua/Texture.d.lua:119 #1',
        {
          kind: 'Texture',
          classes: [
            'Texture',
            'Texture2D',
            'Texture2DArray',
            'Texture3D',
            'TextureCube',
            'VideoTexture',
          ],
        },
      ),
    )
  }
  /** Return Texture mips to skip. */
  public GetMipsToSkip(quality: number): number {
    return checkSdkReturn(
      this.native.GetMipsToSkip(quality),
      'Texture:GetMipsToSkip .emmylua/Texture.d.lua:123 #1',
      { kind: 'integer' },
    )
  }
  /** Return Texture level width. */
  public GetLevelWidth(level: number): number {
    return checkSdkReturn(
      this.native.GetLevelWidth(level),
      'Texture:GetLevelWidth .emmylua/Texture.d.lua:127 #1',
      { kind: 'integer' },
    )
  }
  /** Return Texture level height. */
  public GetLevelHeight(level: number): number {
    return checkSdkReturn(
      this.native.GetLevelHeight(level),
      'Texture:GetLevelHeight .emmylua/Texture.d.lua:131 #1',
      { kind: 'integer' },
    )
  }
  /** Return Texture usage. */
  public GetUsage(): number {
    return checkSdkReturn(
      this.native.GetUsage(),
      'Texture:GetUsage .emmylua/Texture.d.lua:134 #1',
      { kind: 'integer' },
    )
  }
  /** Return Texture data size. */
  public GetDataSize(width: number, height: number): number {
    return checkSdkReturn(
      this.native.GetDataSize(width, height),
      'Texture:GetDataSize .emmylua/Texture.d.lua:139 #1',
      { kind: 'integer' },
    )
  }
  /** Return Texture row data size. */
  public GetRowDataSize(width: number): number {
    return checkSdkReturn(
      this.native.GetRowDataSize(width),
      'Texture:GetRowDataSize .emmylua/Texture.d.lua:143 #1',
      { kind: 'integer' },
    )
  }
  /** Return Texture components. */
  public GetComponents(): number {
    return checkSdkReturn(
      this.native.GetComponents(),
      'Texture:GetComponents .emmylua/Texture.d.lua:146 #1',
      { kind: 'integer' },
    )
  }
  /**
   * Read a mip asynchronously as an RGBA8 Image. Texture types without asynchronous readback (only Texture2D has it)
   * log an error and call back with failure.
   * @param level - Mip level, starting at zero
   * @param callback - RGBA8 pixels, valid only during callback and raises an error if used afterwards; None on failure
   */
  public GetDataAsync(
    level: number,
    callback: (this: void, success: boolean, image: ImageInstance) => void,
  ): void {
    const [result] = this.native.GetDataAsync(level, (ok, image) => {
      callback(ok, ImageInstance.wrap(image))
      return undefined
    })
    checkSdkReturn(result, 'Texture:GetDataAsync .emmylua/Texture.d.lua:153 #1', { kind: 'nil' })
  }

  /**
   * Read a mip asynchronously in the GPU storage format, without conversion. The storage format is BGRA8 when the GPU
   * does not support this texture's format; compare texture.format with self.format when the original format is required.
   * Texture types without asynchronous readback (only Texture2D has it) log an error and call back with failure.
   * @param level - Mip level, starting at zero
   * @param callback - Storage-format pixels, valid only during callback and raises an error if used afterwards; None on failure
   */
  public GetDataAsyncCPU(
    level: number,
    callback: (this: void, success: boolean, image: CPUTextureInstance) => void,
  ): void {
    const [result] = this.native.GetDataAsyncCPU(level, (ok, image) => {
      callback(ok, CPUTextureInstance.wrap(image))
      return undefined
    })
    checkSdkReturn(result, 'Texture:GetDataAsyncCPU .emmylua/Texture.d.lua:161 #1', { kind: 'nil' })
  }
}
/** 以 TextureInstance 访问 Texture 的属性和实例方法。 */
export type Texture = TextureInstance

/**
 * 可从图像加载或用作渲染目标的二维纹理。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class Texture2DInstance {
  /** @internal */
  public readonly native: Raw.Texture2D
  private constructor(value: Raw.Texture2D) {
    this.native = value
  }
  /** @internal */
  public static wrap(value: Raw.Texture2D): Texture2DInstance {
    return new Texture2DInstance(value)
  }
  /** Set Texture2D size. */
  public SetSize(
    width: number,
    height: number,
    format: number,
    ...options: [usage?: number, multiSample?: number, autoResolve?: boolean]
  ): boolean {
    return checkSdkReturn(
      this.native.SetSize(width, height, format, ...options),
      'Texture2D:SetSize .emmylua/Texture2D.d.lua:20 #1',
      { kind: 'boolean' },
    )
  }
  /** Set Texture2D data. */
  public SetData(image: Image, ...options: [useAlpha?: boolean]): boolean {
    return checkSdkReturn(
      this.native.SetData(image.native, ...options),
      'Texture2D:SetData .emmylua/Texture2D.d.lua:25 #1',
      { kind: 'boolean' },
    )
  }
  /**
   * Asynchronous counterpart of GetImage(): the callback receives the Image GetImage() would return.
   * Works on every renderer, including WebGPU where GetImage() is unavailable.
   * The image arrives from a later frame; a request the renderer rejects outright calls back with Option.None() before returning.
   * @param callback - Image owned by the caller like GetImage(); may be kept or disposed. None on readback failure.
   */
  public GetImageAsync(callback: (this: void, image: Option<Image>) => void): void {
    const [result] = this.native.GetImageAsync((image) => {
      callback(Option.fromUndefined(image).map((v) => ImageInstance.wrap(v)))
      return undefined
    })
    checkSdkReturn(result, 'Texture2D:GetImageAsync .emmylua/Texture2D.d.lua:38 #1', {
      kind: 'nil',
    })
  }
  /**
   * Read mip zero synchronously.
   * Renderers without synchronous texture readback (such as WebGPU) log an Error and return Option.None() immediately without blocking.
   * On those renderers, use GetImageAsync(callback) and process the image in the callback.
   * @returns Image owned by the caller; Option.None() on readback failure.
   */
  public GetImage(): Option<Image> {
    return Option.fromUndefined(
      checkSdkReturn(this.native.GetImage(), 'Texture2D:GetImage .emmylua/Texture2D.d.lua:31 #1', {
        kind: 'union',
        alternatives: [{ kind: 'Image', classes: ['Image'] }, { kind: 'nil' }],
      }),
    ).map((v) => ImageInstance.wrap(v))
  }
  /** 创建使用默认参数的 Texture2D。 */
  public static new(): Texture2D {
    return Texture2DInstance.wrap(
      checkSdkReturn(Raw.Texture2D.new(), 'Texture2D.new .emmylua/Texture2D.d.lua:11 #1', {
        kind: 'Texture2D',
        classes: ['Texture2D', 'VideoTexture'],
      }),
    )
  }
}
/** 可从图像加载或用作渲染目标的二维纹理。 */
export type Texture2D = Texture2DInstance
/** 创建使用默认参数的 Texture2D。 */
export function Texture2D(): Texture2D {
  return Texture2DInstance.wrap(
    checkSdkReturn(Raw.Texture2D(), 'Texture2D .emmylua/Texture2D.d.lua:7 #1', {
      kind: 'Texture2D',
      classes: ['Texture2D', 'VideoTexture'],
    }),
  )
}

/**
 * Image，继承自 Resource。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class ImageInstance {
  /** @internal */
  public readonly native: Raw.Image
  private constructor(value: Raw.Image) {
    this.native = value
  }
  /** @internal */
  public static wrap(value: Raw.Image): ImageInstance {
    return new ImageInstance(value)
  }
  /** 宽度。 */
  public get width(): number {
    return this.native.width
  }
  /** 高度。 */
  public get height(): number {
    return this.native.height
  }
  /** The Image depth. */
  public get depth(): number {
    return this.native.depth
  }
  /** The Image components. */
  public get components(): number {
    return this.native.components
  }
  /** 是否使用了压缩格式。 */
  public get compressed(): boolean {
    return this.native.compressed
  }
  /** The Image compressed format. */
  public get compressedFormat(): number {
    return this.native.compressedFormat
  }
  /** The Image number of compressed levels. */
  public get numCompressedLevels(): number {
    return this.native.numCompressedLevels
  }
  /** 是否为立方体贴图。 */
  public get cubemap(): boolean {
    return this.native.cubemap
  }
  /** 是否为数组。 */
  public get array(): boolean {
    return this.native.array
  }
  /** 是否使用 sRGB 色彩空间。 */
  public get sRGB(): boolean {
    return this.native.sRGB
  }
  /** Set Image size. */
  public SetSize(width: number, height: number, components: number): boolean {
    return checkSdkReturn(
      this.native.SetSize(width, height, components),
      'Image:SetSize .emmylua/Image.d.lua:49 #1',
      { kind: 'boolean' },
    )
  }
  /** Set Image pixel. */
  public SetPixel(x: number, y: number, color: Color): void {
    const [result] = this.native.SetPixel(x, y, color.native)
    checkSdkReturn(result, 'Image:SetPixel .emmylua/Image.d.lua:62 #1', { kind: 'nil' })
  }
  /** Set Image pixel int. */
  public SetPixelInt(x: number, y: number, uintColor: number): void {
    const [result] = this.native.SetPixelInt(x, y, uintColor)
    checkSdkReturn(result, 'Image:SetPixelInt .emmylua/Image.d.lua:75 #1', { kind: 'nil' })
  }
  /** Load Image color LUT. */
  public LoadColorLUT(fileName: string): boolean {
    return checkSdkReturn(
      this.native.LoadColorLUT(fileName),
      'Image:LoadColorLUT .emmylua/Image.d.lua:90 #1',
      { kind: 'boolean' },
    )
  }
  /** Flip horizontal on Image. */
  public FlipHorizontal(): boolean {
    return checkSdkReturn(
      this.native.FlipHorizontal(),
      'Image:FlipHorizontal .emmylua/Image.d.lua:93 #1',
      { kind: 'boolean' },
    )
  }
  /** Flip vertical on Image. */
  public FlipVertical(): boolean {
    return checkSdkReturn(
      this.native.FlipVertical(),
      'Image:FlipVertical .emmylua/Image.d.lua:96 #1',
      { kind: 'boolean' },
    )
  }
  /** 调整当前对象的尺寸。 */
  public Resize(width: number, height: number): boolean {
    return checkSdkReturn(
      this.native.Resize(width, height),
      'Image:Resize .emmylua/Image.d.lua:101 #1',
      { kind: 'boolean' },
    )
  }
  /** 清空当前内容。 */
  public Clear(color: Color): void {
    const [result] = this.native.Clear(color.native)
    checkSdkReturn(result, 'Image:Clear .emmylua/Image.d.lua:105 #1', {
      kind: 'nil',
    })
  }
  /** Clear Image int. */
  public ClearInt(uintColor: number): void {
    const [result] = this.native.ClearInt(uintColor)
    checkSdkReturn(result, 'Image:ClearInt .emmylua/Image.d.lua:109 #1', {
      kind: 'nil',
    })
  }
  /** Save Image BMP. */
  public SaveBMP(fileName: string): boolean {
    return checkSdkReturn(
      this.native.SaveBMP(fileName),
      'Image:SaveBMP .emmylua/Image.d.lua:113 #1',
      { kind: 'boolean' },
    )
  }
  /** Save Image PNG. */
  public SavePNG(fileName: string): boolean {
    return checkSdkReturn(
      this.native.SavePNG(fileName),
      'Image:SavePNG .emmylua/Image.d.lua:117 #1',
      { kind: 'boolean' },
    )
  }
  /** Save Image TGA. */
  public SaveTGA(fileName: string): boolean {
    return checkSdkReturn(
      this.native.SaveTGA(fileName),
      'Image:SaveTGA .emmylua/Image.d.lua:121 #1',
      { kind: 'boolean' },
    )
  }
  /** Save Image JPG. */
  public SaveJPG(fileName: string, quality: number): boolean {
    return checkSdkReturn(
      this.native.SaveJPG(fileName, quality),
      'Image:SaveJPG .emmylua/Image.d.lua:126 #1',
      { kind: 'boolean' },
    )
  }
  /** Save Image DDS. */
  public SaveDDS(fileName: string): boolean {
    return checkSdkReturn(
      this.native.SaveDDS(fileName),
      'Image:SaveDDS .emmylua/Image.d.lua:130 #1',
      { kind: 'boolean' },
    )
  }
  /** Save Image WEBP. */
  public SaveWEBP(fileName: string, ...options: [compression?: number]): boolean {
    return checkSdkReturn(
      this.native.SaveWEBP(fileName, ...options),
      'Image:SaveWEBP .emmylua/Image.d.lua:135 #1',
      { kind: 'boolean' },
    )
  }
  /** Return Image pixel. */
  public GetPixel(x: number, y: number): Color {
    return ColorInstance.wrap(
      checkSdkReturn(this.native.GetPixel(x, y), 'Image:GetPixel .emmylua/Image.d.lua:140 #1', {
        kind: 'Color',
        classes: ['Color'],
      }),
    )
  }
  /** Return Image pixel int. */
  public GetPixelInt(x: number, y: number): number {
    return checkSdkReturn(
      this.native.GetPixelInt(x, y),
      'Image:GetPixelInt .emmylua/Image.d.lua:151 #1',
      { kind: 'integer' },
    )
  }
  /** Return Image pixel bilinear. */
  public GetPixelBilinear(x: number, y: number): Color {
    return ColorInstance.wrap(
      checkSdkReturn(
        this.native.GetPixelBilinear(x, y),
        'Image:GetPixelBilinear .emmylua/Image.d.lua:162 #1',
        { kind: 'Color', classes: ['Color'] },
      ),
    )
  }
  /** Return Image pixel trilinear. */
  public GetPixelTrilinear(x: number, y: number, z: number): Color {
    return ColorInstance.wrap(
      checkSdkReturn(
        this.native.GetPixelTrilinear(x, y, z),
        'Image:GetPixelTrilinear .emmylua/Image.d.lua:168 #1',
        { kind: 'Color', classes: ['Color'] },
      ),
    )
  }
  /** 返回水平方向的尺寸。 */
  public GetWidth(): number {
    return checkSdkReturn(this.native.GetWidth(), 'Image:GetWidth .emmylua/Image.d.lua:171 #1', {
      kind: 'integer',
    })
  }
  /** 返回垂直方向的尺寸。 */
  public GetHeight(): number {
    return checkSdkReturn(this.native.GetHeight(), 'Image:GetHeight .emmylua/Image.d.lua:174 #1', {
      kind: 'integer',
    })
  }
  /** Return Image depth. */
  public GetDepth(): number {
    return checkSdkReturn(this.native.GetDepth(), 'Image:GetDepth .emmylua/Image.d.lua:177 #1', {
      kind: 'integer',
    })
  }
  /** Return Image components. */
  public GetComponents(): number {
    return checkSdkReturn(
      this.native.GetComponents(),
      'Image:GetComponents .emmylua/Image.d.lua:180 #1',
      { kind: 'integer' },
    )
  }
  /** 判断是否使用了压缩格式。 */
  public IsCompressed(): boolean {
    return checkSdkReturn(
      this.native.IsCompressed(),
      'Image:IsCompressed .emmylua/Image.d.lua:183 #1',
      { kind: 'boolean' },
    )
  }
  /** Return Image compressed format. */
  public GetCompressedFormat(): number {
    return checkSdkReturn(
      this.native.GetCompressedFormat(),
      'Image:GetCompressedFormat .emmylua/Image.d.lua:186 #1',
      { kind: 'integer' },
    )
  }
  /** Return Image number of compressed levels. */
  public GetNumCompressedLevels(): number {
    return checkSdkReturn(
      this.native.GetNumCompressedLevels(),
      'Image:GetNumCompressedLevels .emmylua/Image.d.lua:189 #1',
      { kind: 'integer' },
    )
  }
  /** Return Image subimage. */
  public GetSubimage(rect: IntRect): Image {
    return ImageInstance.wrap(
      checkSdkReturn(
        this.native.GetSubimage(rect.native),
        'Image:GetSubimage .emmylua/Image.d.lua:193 #1',
        { kind: 'Image', classes: ['Image'] },
      ),
    )
  }
  /** Set Image subimage. */
  public SetSubimage(image: Image, rect: IntRect): boolean {
    return checkSdkReturn(
      this.native.SetSubimage(image.native, rect.native),
      'Image:SetSubimage .emmylua/Image.d.lua:198 #1',
      { kind: 'boolean' },
    )
  }
  /** 判断是否为立方体贴图。 */
  public IsCubemap(): boolean {
    return checkSdkReturn(this.native.IsCubemap(), 'Image:IsCubemap .emmylua/Image.d.lua:201 #1', {
      kind: 'boolean',
    })
  }
  /** 判断是否为数组。 */
  public IsArray(): boolean {
    return checkSdkReturn(this.native.IsArray(), 'Image:IsArray .emmylua/Image.d.lua:204 #1', {
      kind: 'boolean',
    })
  }
  /** 判断是否使用 sRGB 色彩空间。 */
  public IsSRGB(): boolean {
    return checkSdkReturn(this.native.IsSRGB(), 'Image:IsSRGB .emmylua/Image.d.lua:207 #1', {
      kind: 'boolean',
    })
  }
  /** Check for alpha channel on Image. */
  public HasAlphaChannel(): boolean {
    return checkSdkReturn(
      this.native.HasAlphaChannel(),
      'Image:HasAlphaChannel .emmylua/Image.d.lua:210 #1',
      { kind: 'boolean' },
    )
  }
  /** 创建使用默认参数的 Image。 */
  public static new(): Image {
    return ImageInstance.wrap(
      checkSdkReturn(Raw.Image.new(), 'Image.new .emmylua/Image.d.lua:43 #1', {
        kind: 'Image',
        classes: ['Image'],
      }),
    )
  }
  /** Set Image size by dimensions. */
  public SetSizeByDimensions(
    width: number,
    height: number,
    depth: number,
    components: number,
  ): boolean {
    return checkSdkReturn(
      this.native.SetSize(width, height, depth, components),
      'Image:SetSize .emmylua/Image.d.lua:56 #1',
      { kind: 'boolean' },
    )
  }

  /** Set Image pixel by color. */
  public SetPixelByColor(x: number, y: number, z: number, color: Color): void {
    const [result] = this.native.SetPixel(x, y, z, color.native)
    checkSdkReturn(result, 'Image:SetPixel .emmylua/Image.d.lua:69 #1', { kind: 'nil' })
  }

  /** Set Image pixel int3D. */
  public SetPixelInt3D(x: number, y: number, z: number, uintColor: number): void {
    const [result] = this.native.SetPixelInt(x, y, z, uintColor)
    checkSdkReturn(result, 'Image:SetPixelInt .emmylua/Image.d.lua:82 #1', { kind: 'nil' })
  }

  /** Load Image color LUT by deserializer. */
  public LoadColorLUTByDeserializer(source: Deserializer): boolean {
    return checkSdkReturn(
      this.native.LoadColorLUT(source.native),
      'Image:LoadColorLUT .emmylua/Image.d.lua:86 #1',
      { kind: 'boolean' },
    )
  }

  /** Return Image pixel3D. */
  public GetPixel3D(x: number, y: number, z: number): Color {
    return ColorInstance.wrap(
      checkSdkReturn(this.native.GetPixel(x, y, z), 'Image:GetPixel .emmylua/Image.d.lua:146 #1', {
        kind: 'Color',
        classes: ['Color'],
      }),
    )
  }

  /** Return Image pixel int3D. */
  public GetPixelInt3D(x: number, y: number, z: number): number {
    return checkSdkReturn(
      this.native.GetPixelInt(x, y, z),
      'Image:GetPixelInt .emmylua/Image.d.lua:157 #1',
      { kind: 'integer' },
    )
  }
}
/** 以 ImageInstance 访问 Image 的属性和实例方法。 */
export type Image = ImageInstance
/** 创建使用默认参数的 Image。 */
export function Image(): Image {
  return ImageInstance.wrap(
    checkSdkReturn(Raw.Image(), 'Image .emmylua/Image.d.lua:30 #1', {
      kind: 'Image',
      classes: ['Image'],
    }),
  )
}

/**
 * 控制音频输出、混音总线和监听器。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class AudioInstance {
  /** @internal */
  public readonly native: Raw.Audio
  private constructor(value: Raw.Audio) {
    this.native = value
  }
  /** @internal */
  public static wrap(value: Raw.Audio): AudioInstance {
    return new AudioInstance(value)
  }
  /** Bytes per mixed output frame. */
  public get sampleSize(): number {
    return this.native.sampleSize
  }
  /** Actual output mix rate in Hz. */
  public get mixRate(): number {
    return this.native.mixRate
  }
  /** Whether source sample interpolation is enabled. */
  public get interpolation(): boolean {
    return this.native.interpolation
  }
  /** Whether the output device is stereo. */
  public get stereo(): boolean {
    return this.native.stereo
  }
  /** Whether the output device is currently mixing. */
  public get playing(): boolean {
    return this.native.playing
  }
  /** Whether an output device is initialized. */
  public get initialized(): boolean {
    return this.native.initialized
  }
  /**
   * Initialize the output device and start playback.
   * @param bufferLengthMSec - Requested output buffer length in milliseconds; values below 20 are clamped.
   * @param mixRate - Requested mix rate in Hz; the backend clamps it to its supported range.
   * @param stereo - Whether to request stereo output.
   * @param options - interpolation — Whether sound samples use interpolation during mixing.
   * @returns true when the device was initialized and playback started.
   */
  public SetMode(
    bufferLengthMSec: number,
    mixRate: number,
    stereo: boolean,
    ...options: [interpolation?: boolean]
  ): boolean {
    return checkSdkReturn(
      this.native.SetMode(bufferLengthMSec, mixRate, stereo, ...options),
      'Audio:SetMode .emmylua/Audio.d.lua:20 #1',
      { kind: 'boolean' },
    )
  }
  /**
   * Start mixing to an initialized output device. Calling this repeatedly is harmless.
   * @returns false when SetMode has not initialized an output device.
   */
  public Play(): boolean {
    return checkSdkReturn(this.native.Play(), 'Audio:Play .emmylua/Audio.d.lua:24 #1', {
      kind: 'boolean',
    })
  }
  /** Stop mixing without releasing the initialized output device. */
  public Stop(): void {
    const [result] = this.native.Stop()
    checkSdkReturn(result, 'Audio:Stop .emmylua/Audio.d.lua:28 #1', { kind: 'nil' })
  }
  /**
   * Set the linear master gain for a sound type. Values are clamped to [0, 1].
   * Use SOUND_MASTER, SOUND_EFFECT, SOUND_AMBIENT, SOUND_VOICE, or SOUND_MUSIC.
   */
  public SetMasterGain(typeValue: string, gain: number): void {
    const [result] = this.native.SetMasterGain(typeValue, gain)
    checkSdkReturn(result, 'Audio:SetMasterGain .emmylua/Audio.d.lua:35 #1', { kind: 'nil' })
  }
  /** Pause all sound sources whose sound type matches type. This does not stop the output device. */
  public PauseSoundType(typeValue: string): void {
    const [result] = this.native.PauseSoundType(typeValue)
    checkSdkReturn(result, 'Audio:PauseSoundType .emmylua/Audio.d.lua:40 #1', { kind: 'nil' })
  }
  /** Resume sound sources whose sound type matches type. */
  public ResumeSoundType(typeValue: string): void {
    const [result] = this.native.ResumeSoundType(typeValue)
    checkSdkReturn(result, 'Audio:ResumeSoundType .emmylua/Audio.d.lua:45 #1', { kind: 'nil' })
  }
  /** Clear all sound-type pauses. This does not unlock a browser AudioContext or start a stopped device. */
  public ResumeAll(): void {
    const [result] = this.native.ResumeAll()
    checkSdkReturn(result, 'Audio:ResumeAll .emmylua/Audio.d.lua:49 #1', {
      kind: 'nil',
    })
  }
  /** Stop every registered source currently playing the specified sound resource. */
  public StopSound(sound: Sound): void {
    const [result] = this.native.StopSound(sound.native)
    checkSdkReturn(result, 'Audio:StopSound .emmylua/Audio.d.lua:60 #1', { kind: 'nil' })
  }
  /**
   * Set the bus a mixer bus outputs to. A bus is a sound type (SoundSource:SetSoundType, custom names allowed);
   * every bus outputs to "Master" by default and "Master" outputs to the device. An empty target means no direct
   * output, so the bus only feeds its sends. Returns false (and logs an error) for "Master" as the bus and for routes
   * that form a cycle. Applies from the next mixing fragment.
   */
  public SetBusOutput(bus: string, target: string): boolean {
    return checkSdkReturn(
      this.native.SetBusOutput(bus, target),
      'Audio:SetBusOutput .emmylua/Audio.d.lua:69 #1',
      { kind: 'boolean' },
    )
  }
  /** Return the bus a mixer bus outputs to; empty for none and for "Master". */
  public GetBusOutput(bus: string): string {
    return checkSdkReturn(
      this.native.GetBusOutput(bus),
      'Audio:GetBusOutput .emmylua/Audio.d.lua:74 #1',
      { kind: 'string' },
    )
  }
  /**
   * Append an effect to the chain of a mixer bus ("Master" included). The chain runs in order on the sum of the
   * bus's sources and of the buses routed into it. Returns false if the effect is already on a bus.
   */
  public AddBusEffect(bus: string, effect: AudioEffect): boolean {
    return checkSdkReturn(
      this.native.AddBusEffect(bus, effect.native),
      'Audio:AddBusEffect .emmylua/Audio.d.lua:81 #1',
      { kind: 'boolean' },
    )
  }
  /** Remove an effect from the chain of a mixer bus. Returns false if it is not on that bus. */
  public RemoveBusEffect(bus: string, effect: AudioEffect): boolean {
    return checkSdkReturn(
      this.native.RemoveBusEffect(bus, effect.native),
      'Audio:RemoveBusEffect .emmylua/Audio.d.lua:87 #1',
      { kind: 'boolean' },
    )
  }
  /** Remove all effects from the chain of a mixer bus. */
  public ClearBusEffects(bus: string): void {
    const [result] = this.native.ClearBusEffects(bus)
    checkSdkReturn(result, 'Audio:ClearBusEffects .emmylua/Audio.d.lua:92 #1', { kind: 'nil' })
  }
  /** Return the number of effects on a mixer bus. */
  public GetNumBusEffects(bus: string): number {
    return checkSdkReturn(
      this.native.GetNumBusEffects(bus),
      'Audio:GetNumBusEffects .emmylua/Audio.d.lua:97 #1',
      { kind: 'integer' },
    )
  }
  /** Return an effect of a mixer bus by index (from 0) as its own class, or Option.None(). */
  public GetBusEffect(bus: string, index: number): Option<AudioEffect> {
    return Option.fromUndefined(
      checkSdkReturn(
        this.native.GetBusEffect(bus, index),
        'Audio:GetBusEffect .emmylua/Audio.d.lua:103 #1',
        {
          kind: 'union',
          alternatives: [
            {
              kind: 'AudioEffect',
              classes: [
                'AudioEffect',
                'AudioGainEffect',
                'AudioBiquadEffect',
                'AudioCompressorEffect',
                'AudioSoftClipEffect',
                'AudioReverbEffect',
              ],
            },
            { kind: 'nil' },
          ],
        },
      ),
    ).map((v) => AudioEffectInstance.wrap(v))
  }
  /**
   * Send a mixer bus, after its effects, to another bus with a gain of 0 or more (0 removes the send), in addition
   * to its output; for example to feed a reverb bus. Changing the gain of an existing send is cheap enough for every
   * frame and ramps over 128 frames. Returns false for "Master" as the bus and for routes that form a cycle.
   */
  public SetBusSend(bus: string, target: string, gain: number): boolean {
    return checkSdkReturn(
      this.native.SetBusSend(bus, target, gain),
      'Audio:SetBusSend .emmylua/Audio.d.lua:112 #1',
      { kind: 'boolean' },
    )
  }
  /** Return the gain of a send between mixer buses, 0 if none. */
  public GetBusSend(bus: string, target: string): number {
    return checkSdkReturn(
      this.native.GetBusSend(bus, target),
      'Audio:GetBusSend .emmylua/Audio.d.lua:118 #1',
      { kind: 'number' },
    )
  }
  /** Return bytes per mixed output frame (typically 2 for mono or 4 for stereo 16-bit output). */
  public GetSampleSize(): number {
    return checkSdkReturn(
      this.native.GetSampleSize(),
      'Audio:GetSampleSize .emmylua/Audio.d.lua:122 #1',
      { kind: 'integer' },
    )
  }
  /** Return the actual output mix rate selected by the backend, in Hz. */
  public GetMixRate(): number {
    return checkSdkReturn(
      this.native.GetMixRate(),
      'Audio:GetMixRate .emmylua/Audio.d.lua:126 #1',
      { kind: 'integer' },
    )
  }
  /** Return whether sample interpolation is enabled for source mixing. */
  public GetInterpolation(): boolean {
    return checkSdkReturn(
      this.native.GetInterpolation(),
      'Audio:GetInterpolation .emmylua/Audio.d.lua:130 #1',
      { kind: 'boolean' },
    )
  }
  /** Return whether the initialized output device has two channels. */
  public IsStereo(): boolean {
    return checkSdkReturn(this.native.IsStereo(), 'Audio:IsStereo .emmylua/Audio.d.lua:134 #1', {
      kind: 'boolean',
    })
  }
  /** Return whether the output device is currently mixing. This is not a browser AudioContext state query. */
  public IsPlaying(): boolean {
    return checkSdkReturn(this.native.IsPlaying(), 'Audio:IsPlaying .emmylua/Audio.d.lua:138 #1', {
      kind: 'boolean',
    })
  }
  /** Return whether an output device is initialized. An initialized device may still be stopped or suspended by the host. */
  public IsInitialized(): boolean {
    return checkSdkReturn(
      this.native.IsInitialized(),
      'Audio:IsInitialized .emmylua/Audio.d.lua:142 #1',
      { kind: 'boolean' },
    )
  }
  /** Return whether an explicit master gain entry exists for the sound type. */
  public HasMasterGain(typeValue: string): boolean {
    return checkSdkReturn(
      this.native.HasMasterGain(typeValue),
      'Audio:HasMasterGain .emmylua/Audio.d.lua:147 #1',
      { kind: 'boolean' },
    )
  }
  /** Return the explicit gain for a sound type. Unknown types return 1; source mixing separately applies SOUND_MASTER. */
  public GetMasterGain(typeValue: string): number {
    return checkSdkReturn(
      this.native.GetMasterGain(typeValue),
      'Audio:GetMasterGain .emmylua/Audio.d.lua:152 #1',
      { kind: 'number' },
    )
  }
  /** Return whether the sound type is currently paused. */
  public IsSoundTypePaused(typeValue: string): boolean {
    return checkSdkReturn(
      this.native.IsSoundTypePaused(typeValue),
      'Audio:IsSoundTypePaused .emmylua/Audio.d.lua:157 #1',
      { kind: 'boolean' },
    )
  }
}
/** 控制音频输出、混音总线和监听器。 */
export type Audio = AudioInstance
/** 控制音频输出、混音总线和监听器。 */
export const audio: Audio = AudioInstance.wrap(Raw.audio)

/**
 * Audio effect，继承自 RefCounted。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class AudioEffectInstance {
  /** @internal */
  public readonly native: Raw.AudioEffect
  private constructor(value: Raw.AudioEffect) {
    this.native = value
  }
  /** @internal */
  public static wrap(value: Raw.AudioEffect): AudioEffectInstance {
    return new AudioEffectInstance(value)
  }
  /** Whether the effect processes its bus. */
  public get enabled(): boolean {
    return this.native.enabled
  }
  /** Set enabled for AudioEffect. Whether the effect processes its bus. */
  public set enabled(value: boolean) {
    this.native.enabled = value
  }
  /** Whether the effect is on a bus. */
  public get attached(): boolean {
    return this.native.attached
  }
  /**
   * Set whether the effect processes its bus. A disabled effect passes the signal through unchanged; enabling it
   * again starts from a cleared state.
   */
  public SetEnabled(enable: boolean): void {
    const [result] = this.native.SetEnabled(enable)
    checkSdkReturn(result, 'AudioEffect:SetEnabled .emmylua/AudioEffect.d.lua:13 #1', {
      kind: 'nil',
    })
  }
  /** Return whether the effect processes its bus. */
  public IsEnabled(): boolean {
    return checkSdkReturn(
      this.native.IsEnabled(),
      'AudioEffect:IsEnabled .emmylua/AudioEffect.d.lua:17 #1',
      { kind: 'boolean' },
    )
  }
  /** Return whether the effect is on a bus. */
  public IsAttached(): boolean {
    return checkSdkReturn(
      this.native.IsAttached(),
      'AudioEffect:IsAttached .emmylua/AudioEffect.d.lua:21 #1',
      { kind: 'boolean' },
    )
  }
}
/** 以 AudioEffectInstance 访问 AudioEffect 的属性和实例方法。 */
export type AudioEffect = AudioEffectInstance

/**
 * Sound，继承自 ResourceWithMetadata。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class SoundInstance {
  /** @internal */
  public readonly native: Raw.Sound
  private constructor(value: Raw.Sound) {
    this.native = value
  }
  /** @internal */
  public static wrap(value: Raw.Sound): SoundInstance {
    return new SoundInstance(value)
  }
  /** Length in seconds. */
  public get length(): number {
    return this.native.length
  }
  /** Raw data size in bytes. */
  public get dataSize(): number {
    return this.native.dataSize
  }
  /** Bytes per interleaved sample frame. */
  public get sampleSize(): number {
    return this.native.sampleSize
  }
  /** Default sample rate in Hz as a float. */
  public get frequency(): number {
    return this.native.frequency
  }
  /** Default sample rate in Hz as an integer. */
  public get intFrequency(): number {
    return this.native.intFrequency
  }
  /** Whether playback loops. */
  public get looped(): boolean {
    return this.native.looped
  }
  /** Set looped for Sound. Whether playback loops. */
  public set looped(value: boolean) {
    this.native.looped = value
  }
  /** Whether samples use 16-bit encoding. */
  public get sixteenBit(): boolean {
    return this.native.sixteenBit
  }
  /** Whether samples have two interleaved channels. */
  public get stereo(): boolean {
    return this.native.stereo
  }
  /** Whether the resource is compressed. */
  public get compressed(): boolean {
    return this.native.compressed
  }
  /** Load raw bytes from a file path using the Sound object's current format; call SetFormat explicitly. */
  public LoadRaw(fileName: string): boolean {
    return checkSdkReturn(
      this.native.LoadRaw(fileName),
      'Sound:LoadRaw .emmylua/Sound.d.lua:28 #1',
      { kind: 'boolean' },
    )
  }
  /** Load WAV data from a file path. */
  public LoadWav(fileName: string): boolean {
    return checkSdkReturn(
      this.native.LoadWav(fileName),
      'Sound:LoadWav .emmylua/Sound.d.lua:38 #1',
      { kind: 'boolean' },
    )
  }
  /** Load Ogg Vorbis data from a file path. */
  public LoadOggVorbis(fileName: string): boolean {
    return checkSdkReturn(
      this.native.LoadOggVorbis(fileName),
      'Sound:LoadOggVorbis .emmylua/Sound.d.lua:48 #1',
      { kind: 'boolean' },
    )
  }
  /** Load MP3 data from a file path. */
  public LoadMp3(fileName: string): boolean {
    return checkSdkReturn(
      this.native.LoadMp3(fileName),
      'Sound:LoadMp3 .emmylua/Sound.d.lua:58 #1',
      { kind: 'boolean' },
    )
  }
  /** Allocate uncompressed sound data. This resets the sound to one-shot raw data. */
  public SetSize(dataSize: number): void {
    const [result] = this.native.SetSize(dataSize)
    checkSdkReturn(result, 'Sound:SetSize .emmylua/Sound.d.lua:63 #1', {
      kind: 'nil',
    })
  }
  /**
   * Set uncompressed sound data format.
   * @param frequency - Sample rate in Hz
   * @param sixteenBit - Whether samples use 16-bit encoding
   * @param stereo - Whether samples have two channels
   */
  public SetFormat(frequency: number, sixteenBit: boolean, stereo: boolean): void {
    const [result] = this.native.SetFormat(frequency, sixteenBit, stereo)
    checkSdkReturn(result, 'Sound:SetFormat .emmylua/Sound.d.lua:72 #1', { kind: 'nil' })
  }
  /** Enable or disable looping. Enabling uses the entire sound as the loop range. */
  public SetLooped(enable: boolean): void {
    const [result] = this.native.SetLooped(enable)
    checkSdkReturn(result, 'Sound:SetLooped .emmylua/Sound.d.lua:77 #1', {
      kind: 'nil',
    })
  }
  /**
   * Set the loop range for uncompressed data. Offsets are bytes and are aligned to sample boundaries.
   * For compressed data, the range is not used; the decoded stream is either looped or not.
   */
  public SetLoop(repeatOffset: number, endOffset: number): void {
    const [result] = this.native.SetLoop(repeatOffset, endOffset)
    checkSdkReturn(result, 'Sound:SetLoop .emmylua/Sound.d.lua:84 #1', { kind: 'nil' })
  }
  /** Rebuild interpolation safety samples after modifying raw data or loop boundaries. */
  public FixInterpolation(): void {
    const [result] = this.native.FixInterpolation()
    checkSdkReturn(result, 'Sound:FixInterpolation .emmylua/Sound.d.lua:88 #1', { kind: 'nil' })
  }
  /** Return the sound length in seconds. */
  public GetLength(): number {
    return checkSdkReturn(this.native.GetLength(), 'Sound:GetLength .emmylua/Sound.d.lua:92 #1', {
      kind: 'number',
    })
  }
  /** Return the raw data size in bytes. */
  public GetDataSize(): number {
    return checkSdkReturn(
      this.native.GetDataSize(),
      'Sound:GetDataSize .emmylua/Sound.d.lua:96 #1',
      { kind: 'integer' },
    )
  }
  /** Return bytes per interleaved sample frame (1 or 2 bytes per channel sample, multiplied by channel count). */
  public GetSampleSize(): number {
    return checkSdkReturn(
      this.native.GetSampleSize(),
      'Sound:GetSampleSize .emmylua/Sound.d.lua:100 #1',
      { kind: 'integer' },
    )
  }
  /**
   * Return the sound resource's default sample rate without changing it.
   * @returns sample rate in Hz
   */
  public GetFrequency(): number {
    return checkSdkReturn(
      this.native.GetFrequency(),
      'Sound:GetFrequency .emmylua/Sound.d.lua:104 #1',
      { kind: 'number' },
    )
  }
  /**
   * Return the sound resource's default sample rate as an integer without changing it.
   * @returns sample rate in Hz
   */
  public GetIntFrequency(): number {
    return checkSdkReturn(
      this.native.GetIntFrequency(),
      'Sound:GetIntFrequency .emmylua/Sound.d.lua:108 #1',
      { kind: 'integer' },
    )
  }
  /** Return whether playback loops. */
  public IsLooped(): boolean {
    return checkSdkReturn(this.native.IsLooped(), 'Sound:IsLooped .emmylua/Sound.d.lua:112 #1', {
      kind: 'boolean',
    })
  }
  /** Return whether samples use 16-bit encoding. */
  public IsSixteenBit(): boolean {
    return checkSdkReturn(
      this.native.IsSixteenBit(),
      'Sound:IsSixteenBit .emmylua/Sound.d.lua:116 #1',
      { kind: 'boolean' },
    )
  }
  /** Return whether samples have two interleaved channels. */
  public IsStereo(): boolean {
    return checkSdkReturn(this.native.IsStereo(), 'Sound:IsStereo .emmylua/Sound.d.lua:120 #1', {
      kind: 'boolean',
    })
  }
  /** Return whether the resource is compressed and decoded through a streaming decoder. */
  public IsCompressed(): boolean {
    return checkSdkReturn(
      this.native.IsCompressed(),
      'Sound:IsCompressed .emmylua/Sound.d.lua:124 #1',
      { kind: 'boolean' },
    )
  }
  /** 创建使用默认参数的 Sound。 */
  public static new(): Sound {
    return SoundInstance.wrap(
      checkSdkReturn(Raw.Sound.new(), 'Sound.new .emmylua/Sound.d.lua:18 #1', {
        kind: 'Sound',
        classes: ['Sound'],
      }),
    )
  }
  /** Load raw bytes. Raw data keeps the Sound object's current format; call SetFormat explicitly because raw bytes do not carry format metadata. */
  public LoadRawByDeserializer(source: Deserializer): boolean {
    return checkSdkReturn(
      this.native.LoadRaw(source.native),
      'Sound:LoadRaw .emmylua/Sound.d.lua:23 #1',
      { kind: 'boolean' },
    )
  }

  /** Load an uncompressed WAV resource and read its format from the file header. */
  public LoadWavByDeserializer(source: Deserializer): boolean {
    return checkSdkReturn(
      this.native.LoadWav(source.native),
      'Sound:LoadWav .emmylua/Sound.d.lua:33 #1',
      { kind: 'boolean' },
    )
  }

  /** Load Ogg Vorbis data. Decoding is performed while the sound is played. */
  public LoadOggVorbisByDeserializer(source: Deserializer): boolean {
    return checkSdkReturn(
      this.native.LoadOggVorbis(source.native),
      'Sound:LoadOggVorbis .emmylua/Sound.d.lua:43 #1',
      { kind: 'boolean' },
    )
  }

  /** Load MP3 data. Decoding is performed while the sound is played. */
  public LoadMp3ByDeserializer(source: Deserializer): boolean {
    return checkSdkReturn(
      this.native.LoadMp3(source.native),
      'Sound:LoadMp3 .emmylua/Sound.d.lua:53 #1',
      { kind: 'boolean' },
    )
  }
}
/** 以 SoundInstance 访问 Sound 的属性和实例方法。 */
export type Sound = SoundInstance
/** 创建使用默认参数的 Sound。 */
export function Sound(): Sound {
  return SoundInstance.wrap(
    checkSdkReturn(Raw.Sound(), 'Sound .emmylua/Sound.d.lua:6 #1', {
      kind: 'Sound',
      classes: ['Sound'],
    }),
  )
}

/**
 * 查询目录、文件及路径，执行文件系统操作。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class FileSystemInstance {
  /** @internal */
  public readonly native: Raw.FileSystem
  private constructor(value: Raw.FileSystem) {
    this.native = value
  }
  /** @internal */
  public static wrap(value: Raw.FileSystem): FileSystemInstance {
    return new FileSystemInstance(value)
  }
  /** Set FileSystem current dir. */
  public SetCurrentDir(pathName: string): boolean {
    return checkSdkReturn(
      this.native.SetCurrentDir(pathName),
      'FileSystem:SetCurrentDir .emmylua/FileSystem.d.lua:9 #1',
      { kind: 'boolean' },
    )
  }
  /** Create a directory and any missing parents. If existOk is false, an existing target is an error. */
  public CreateDir(pathName: string, ...options: [existOk?: boolean]): boolean {
    return checkSdkReturn(
      this.native.CreateDir(pathName, ...options),
      'FileSystem:CreateDir .emmylua/FileSystem.d.lua:15 #1',
      { kind: 'boolean' },
    )
  }
  /** Set FileSystem execute console commands. */
  public SetExecuteConsoleCommands(enable: boolean): void {
    const [result] = this.native.SetExecuteConsoleCommands(enable)
    checkSdkReturn(result, 'FileSystem:SetExecuteConsoleCommands .emmylua/FileSystem.d.lua:19 #1', {
      kind: 'nil',
    })
  }
  /** 执行系统命令并返回执行结果。 */
  public SystemCommand(commandLine: string, ...options: [redirectStdOutToLog?: boolean]): number {
    return checkSdkReturn(
      this.native.SystemCommand(commandLine, ...options),
      'FileSystem:SystemCommand .emmylua/FileSystem.d.lua:24 #1',
      { kind: 'integer' },
    )
  }
  /** System run on FileSystem using fileName, argumentsValue. */
  public SystemRun(fileName: string, argumentsValue: ReadonlyArray<string>): number {
    return checkSdkReturn(
      this.native.SystemRun(fileName, argumentsValue),
      'FileSystem:SystemRun .emmylua/FileSystem.d.lua:29 #1',
      { kind: 'integer' },
    )
  }
  /** System command async on FileSystem using commandLine. */
  public SystemCommandAsync(commandLine: string): number {
    return checkSdkReturn(
      this.native.SystemCommandAsync(commandLine),
      'FileSystem:SystemCommandAsync .emmylua/FileSystem.d.lua:33 #1',
      { kind: 'integer' },
    )
  }
  /** System run async on FileSystem using fileName, argumentsValue. */
  public SystemRunAsync(fileName: string, argumentsValue: ReadonlyArray<string>): number {
    return checkSdkReturn(
      this.native.SystemRunAsync(fileName, argumentsValue),
      'FileSystem:SystemRunAsync .emmylua/FileSystem.d.lua:38 #1',
      { kind: 'integer' },
    )
  }
  /** 用系统关联的应用打开指定路径。 */
  public SystemOpen(fileName: string, ...options: [mode?: string]): boolean {
    return checkSdkReturn(
      this.native.SystemOpen(fileName, ...options),
      'FileSystem:SystemOpen .emmylua/FileSystem.d.lua:43 #1',
      { kind: 'boolean' },
    )
  }
  /** 将源文件复制到指定位置。 */
  public Copy(srcFileName: string, destFileName: string): boolean {
    return checkSdkReturn(
      this.native.Copy(srcFileName, destFileName),
      'FileSystem:Copy .emmylua/FileSystem.d.lua:48 #1',
      { kind: 'boolean' },
    )
  }
  /** Rename a file or directory. Windows Shell fallback may merge directories and is not atomic. */
  public Rename(
    srcFileName: string,
    destFileName: string,
    ...options: [allowFallback?: boolean]
  ): boolean {
    return checkSdkReturn(
      this.native.Rename(srcFileName, destFileName, ...options),
      'FileSystem:Rename .emmylua/FileSystem.d.lua:55 #1',
      { kind: 'boolean' },
    )
  }
  /** 删除FileSystem 的数据。 */
  public Delete(fileName: string): boolean {
    return checkSdkReturn(
      this.native.Delete(fileName),
      'FileSystem:Delete .emmylua/FileSystem.d.lua:59 #1',
      { kind: 'boolean' },
    )
  }
  /** Set FileSystem last modified time. */
  public SetLastModifiedTime(fileName: string, newTime: number): boolean {
    return checkSdkReturn(
      this.native.SetLastModifiedTime(fileName, newTime),
      'FileSystem:SetLastModifiedTime .emmylua/FileSystem.d.lua:64 #1',
      { kind: 'boolean' },
    )
  }
  /** Return FileSystem current dir. */
  public GetCurrentDir(): string {
    return checkSdkReturn(
      this.native.GetCurrentDir(),
      'FileSystem:GetCurrentDir .emmylua/FileSystem.d.lua:67 #1',
      { kind: 'string' },
    )
  }
  /** Return FileSystem execute console commands. */
  public GetExecuteConsoleCommands(): boolean {
    return checkSdkReturn(
      this.native.GetExecuteConsoleCommands(),
      'FileSystem:GetExecuteConsoleCommands .emmylua/FileSystem.d.lua:70 #1',
      { kind: 'boolean' },
    )
  }
  /** Check for registered paths on FileSystem. */
  public HasRegisteredPaths(): boolean {
    return checkSdkReturn(
      this.native.HasRegisteredPaths(),
      'FileSystem:HasRegisteredPaths .emmylua/FileSystem.d.lua:73 #1',
      { kind: 'boolean' },
    )
  }
  /** Check FileSystem access. */
  public CheckAccess(pathName: string): boolean {
    return checkSdkReturn(
      this.native.CheckAccess(pathName),
      'FileSystem:CheckAccess .emmylua/FileSystem.d.lua:77 #1',
      { kind: 'boolean' },
    )
  }
  /** Return FileSystem last modified time. */
  public GetLastModifiedTime(fileName: string): number {
    return checkSdkReturn(
      this.native.GetLastModifiedTime(fileName),
      'FileSystem:GetLastModifiedTime .emmylua/FileSystem.d.lua:81 #1',
      { kind: 'integer' },
    )
  }
  /** 检查给定路径是否指向已有文件。 */
  public FileExists(fileName: string): boolean {
    return checkSdkReturn(
      this.native.FileExists(fileName),
      'FileSystem:FileExists .emmylua/FileSystem.d.lua:85 #1',
      { kind: 'boolean' },
    )
  }
  /** 检查给定目录是否存在。 */
  public DirExists(pathName: string): boolean {
    return checkSdkReturn(
      this.native.DirExists(pathName),
      'FileSystem:DirExists .emmylua/FileSystem.d.lua:89 #1',
      { kind: 'boolean' },
    )
  }
  /** 按文件筛选条件扫描指定目录。 */
  public ScanDir(
    pathName: string,
    filter: string,
    flags: number,
    recursive: boolean,
  ): ReadonlyArray<string> {
    return checkSdkReturn(
      this.native.ScanDir(pathName, filter, flags, recursive),
      'FileSystem:ScanDir .emmylua/FileSystem.d.lua:96 #1',
      { kind: 'array', element: { kind: 'string' } },
    )
  }
  /** Return FileSystem program dir. */
  public GetProgramDir(): string {
    return checkSdkReturn(
      this.native.GetProgramDir(),
      'FileSystem:GetProgramDir .emmylua/FileSystem.d.lua:99 #1',
      { kind: 'string' },
    )
  }
  /** Return FileSystem user documents dir. */
  public GetUserDocumentsDir(): string {
    return checkSdkReturn(
      this.native.GetUserDocumentsDir(),
      'FileSystem:GetUserDocumentsDir .emmylua/FileSystem.d.lua:102 #1',
      { kind: 'string' },
    )
  }
  /** Return FileSystem app preferences dir. */
  public GetAppPreferencesDir(org: string, app: string): string {
    return checkSdkReturn(
      this.native.GetAppPreferencesDir(org, app),
      'FileSystem:GetAppPreferencesDir .emmylua/FileSystem.d.lua:107 #1',
      { kind: 'string' },
    )
  }
  /** Return FileSystem temporary dir. */
  public GetTemporaryDir(): string {
    return checkSdkReturn(
      this.native.GetTemporaryDir(),
      'FileSystem:GetTemporaryDir .emmylua/FileSystem.d.lua:110 #1',
      { kind: 'string' },
    )
  }
  /** Check for persistent FS on FileSystem. */
  public HasPersistentFS(): boolean {
    return checkSdkReturn(
      this.native.HasPersistentFS(),
      'FileSystem:HasPersistentFS .emmylua/FileSystem.d.lua:113 #1',
      { kind: 'boolean' },
    )
  }
}
/** 查询目录、文件及路径，执行文件系统操作。 */
export type FileSystem = FileSystemInstance
/** 查询目录、文件及路径，执行文件系统操作。 */
export const fileSystem: FileSystem = FileSystemInstance.wrap(Raw.fileSystem)

/**
 * 定义网格使用的渲染技术、纹理和着色器参数。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class MaterialInstance {
  /** @internal */
  public readonly native: Raw.Material
  private constructor(value: Raw.Material) {
    this.native = value
  }
  /** @internal */
  public static wrap(value: Raw.Material): MaterialInstance {
    return new MaterialInstance(value)
  }
  /** The Material vertex shader defines. */
  public get vertexShaderDefines(): string {
    return this.native.vertexShaderDefines
  }
  /** Set the Material vertex shader defines. */
  public set vertexShaderDefines(value: string) {
    this.native.vertexShaderDefines = value
  }
  /** The Material pixel shader defines. */
  public get pixelShaderDefines(): string {
    return this.native.pixelShaderDefines
  }
  /** Set the Material pixel shader defines. */
  public set pixelShaderDefines(value: string) {
    this.native.pixelShaderDefines = value
  }
  /** The Material cull mode. */
  public get cullMode(): number {
    return this.native.cullMode
  }
  /** Set the Material cull mode. */
  public set cullMode(value: number) {
    this.native.cullMode = value
  }
  /** The Material shadow cull mode. */
  public get shadowCullMode(): number {
    return this.native.shadowCullMode
  }
  /** Set the Material shadow cull mode. */
  public set shadowCullMode(value: number) {
    this.native.shadowCullMode = value
  }
  /** The Material fill mode. */
  public get fillMode(): number {
    return this.native.fillMode
  }
  /** Set the Material fill mode. */
  public set fillMode(value: number) {
    this.native.fillMode = value
  }
  /** 是否使用透明度控制采样覆盖率。 */
  public get alphaToCoverage(): boolean {
    return this.native.alphaToCoverage
  }
  /** Enable or disable alpha to coverage for Material. */
  public set alphaToCoverage(value: boolean) {
    this.native.alphaToCoverage = value
  }
  /** Whether line anti alias is enabled for Material. */
  public get lineAntiAlias(): boolean {
    return this.native.lineAntiAlias
  }
  /** Enable or disable line anti alias for Material. */
  public set lineAntiAlias(value: boolean) {
    this.native.lineAntiAlias = value
  }
  /** unsigned char */
  public get renderOrder(): number {
    return this.native.renderOrder
  }
  /** Set render order for Material. unsigned char */
  public set renderOrder(value: number) {
    this.native.renderOrder = value
  }
  /** Whether occlusion is enabled for Material. */
  public get occlusion(): boolean {
    return this.native.occlusion
  }
  /** Enable or disable occlusion for Material. */
  public set occlusion(value: boolean) {
    this.native.occlusion = value
  }
  /** 是否计算镜面反射。 */
  public get specular(): boolean {
    return this.native.specular
  }
  /** Set Material number of techniques. */
  public SetNumTechniques(num: number): void {
    const [result] = this.native.SetNumTechniques(num)
    checkSdkReturn(result, 'Material:SetNumTechniques .emmylua/Material.d.lua:31 #1', {
      kind: 'nil',
    })
  }
  /** Set Material surface shader. */
  public SetSurfaceShader(resourceName: string): boolean {
    return checkSdkReturn(
      this.native.SetSurfaceShader(resourceName),
      'Material:SetSurfaceShader .emmylua/Material.d.lua:46 #1',
      { kind: 'boolean' },
    )
  }
  /** Set Material vertex shader defines. */
  public SetVertexShaderDefines(defines: string): void {
    const [result] = this.native.SetVertexShaderDefines(defines)
    checkSdkReturn(result, 'Material:SetVertexShaderDefines .emmylua/Material.d.lua:50 #1', {
      kind: 'nil',
    })
  }
  /** Set Material pixel shader defines. */
  public SetPixelShaderDefines(defines: string): void {
    const [result] = this.native.SetPixelShaderDefines(defines)
    checkSdkReturn(result, 'Material:SetPixelShaderDefines .emmylua/Material.d.lua:54 #1', {
      kind: 'nil',
    })
  }
  /** Set Material shader parameter animation wrap mode. */
  public SetShaderParameterAnimationWrapMode(name: string, wrapMode: number): void {
    const [result] = this.native.SetShaderParameterAnimationWrapMode(name, wrapMode)
    checkSdkReturn(
      result,
      'Material:SetShaderParameterAnimationWrapMode .emmylua/Material.d.lua:75 #1',
      { kind: 'nil' },
    )
  }
  /** Set Material shader parameter animation speed. */
  public SetShaderParameterAnimationSpeed(name: string, speed: number): void {
    const [result] = this.native.SetShaderParameterAnimationSpeed(name, speed)
    checkSdkReturn(
      result,
      'Material:SetShaderParameterAnimationSpeed .emmylua/Material.d.lua:80 #1',
      { kind: 'nil' },
    )
  }
  /** 绑定绘制所用的纹理资源。 */
  public SetTexture(unit: number, texture: Texture): void {
    const [result] = this.native.SetTexture(unit, texture.native)
    checkSdkReturn(result, 'Material:SetTexture .emmylua/Material.d.lua:85 #1', { kind: 'nil' })
  }
  /** Set Material surface texture. */
  public SetSurfaceTexture(sourceName: string, texture: Texture): boolean {
    return checkSdkReturn(
      this.native.SetSurfaceTexture(sourceName, texture.native),
      'Material:SetSurfaceTexture .emmylua/Material.d.lua:90 #1',
      { kind: 'boolean' },
    )
  }
  /** Set Material UV transform. */
  public SetUVTransform(offset: Vector2, rotation: number, repeat_: Vector2): void {
    const [result] = this.native.SetUVTransform(offset.native, rotation, repeat_.native)
    checkSdkReturn(result, 'Material:SetUVTransform .emmylua/Material.d.lua:96 #1', { kind: 'nil' })
  }
  /** Set Material UV tiling. */
  public SetUVTiling(tiling: Vector2): void {
    const [result] = this.native.SetUVTiling(tiling.native)
    checkSdkReturn(result, 'Material:SetUVTiling .emmylua/Material.d.lua:106 #1', { kind: 'nil' })
  }
  /** Set Material UV offset. */
  public SetUVOffset(offset: Vector2): void {
    const [result] = this.native.SetUVOffset(offset.native)
    checkSdkReturn(result, 'Material:SetUVOffset .emmylua/Material.d.lua:110 #1', { kind: 'nil' })
  }
  /** Set Material UV speed. */
  public SetUVSpeed(speed: Vector2): void {
    const [result] = this.native.SetUVSpeed(speed.native)
    checkSdkReturn(result, 'Material:SetUVSpeed .emmylua/Material.d.lua:114 #1', { kind: 'nil' })
  }
  /** Set Material tex rotation. */
  public SetTexRotation(rotate: number): void {
    const [result] = this.native.SetTexRotation(rotate)
    checkSdkReturn(result, 'Material:SetTexRotation .emmylua/Material.d.lua:118 #1', {
      kind: 'nil',
    })
  }
  /** Return Material UV tiling. */
  public GetUVTiling(): Vector2 {
    return Vector2Instance.wrap(
      checkSdkReturn(
        this.native.GetUVTiling(),
        'Material:GetUVTiling .emmylua/Material.d.lua:121 #1',
        { kind: 'Vector2', classes: ['Vector2'] },
      ),
    )
  }
  /** Return Material UV offset. */
  public GetUVOffset(): Vector2 {
    return Vector2Instance.wrap(
      checkSdkReturn(
        this.native.GetUVOffset(),
        'Material:GetUVOffset .emmylua/Material.d.lua:124 #1',
        { kind: 'Vector2', classes: ['Vector2'] },
      ),
    )
  }
  /** Return Material UV speed. */
  public GetUVSpeed(): Vector2 {
    return Vector2Instance.wrap(
      checkSdkReturn(
        this.native.GetUVSpeed(),
        'Material:GetUVSpeed .emmylua/Material.d.lua:127 #1',
        { kind: 'Vector2', classes: ['Vector2'] },
      ),
    )
  }
  /** Return Material tex rotation. */
  public GetTexRotation(): number {
    return checkSdkReturn(
      this.native.GetTexRotation(),
      'Material:GetTexRotation .emmylua/Material.d.lua:130 #1',
      { kind: 'number' },
    )
  }
  /** Set Material cull mode. */
  public SetCullMode(mode: number): void {
    const [result] = this.native.SetCullMode(mode)
    checkSdkReturn(result, 'Material:SetCullMode .emmylua/Material.d.lua:134 #1', { kind: 'nil' })
  }
  /** Set Material shadow cull mode. */
  public SetShadowCullMode(mode: number): void {
    const [result] = this.native.SetShadowCullMode(mode)
    checkSdkReturn(result, 'Material:SetShadowCullMode .emmylua/Material.d.lua:138 #1', {
      kind: 'nil',
    })
  }
  /** Set Material fill mode. */
  public SetFillMode(mode: number): void {
    const [result] = this.native.SetFillMode(mode)
    checkSdkReturn(result, 'Material:SetFillMode .emmylua/Material.d.lua:142 #1', { kind: 'nil' })
  }
  /** Set Material alpha to coverage. */
  public SetAlphaToCoverage(enable: boolean): void {
    const [result] = this.native.SetAlphaToCoverage(enable)
    checkSdkReturn(result, 'Material:SetAlphaToCoverage .emmylua/Material.d.lua:150 #1', {
      kind: 'nil',
    })
  }
  /** Set Material line anti alias. */
  public SetLineAntiAlias(enable: boolean): void {
    const [result] = this.native.SetLineAntiAlias(enable)
    checkSdkReturn(result, 'Material:SetLineAntiAlias .emmylua/Material.d.lua:154 #1', {
      kind: 'nil',
    })
  }
  /**
   * Set Material render order.
   * @param renderOrder - unsigned char
   */
  public SetRenderOrder(renderOrder: number): void {
    const [result] = this.native.SetRenderOrder(renderOrder)
    checkSdkReturn(result, 'Material:SetRenderOrder .emmylua/Material.d.lua:158 #1', {
      kind: 'nil',
    })
  }
  /** Set Material occlusion. */
  public SetOcclusion(enable: boolean): void {
    const [result] = this.native.SetOcclusion(enable)
    checkSdkReturn(result, 'Material:SetOcclusion .emmylua/Material.d.lua:162 #1', { kind: 'nil' })
  }
  /** Remove Material shader parameter. */
  public RemoveShaderParameter(name: string): void {
    const [result] = this.native.RemoveShaderParameter(name)
    checkSdkReturn(result, 'Material:RemoveShaderParameter .emmylua/Material.d.lua:170 #1', {
      kind: 'nil',
    })
  }
  /** Clear Material shader parameters. */
  public ClearShaderParameters(): void {
    const [result] = this.native.ClearShaderParameters()
    checkSdkReturn(result, 'Material:ClearShaderParameters .emmylua/Material.d.lua:173 #1', {
      kind: 'nil',
    })
  }
  /** Clear Material unused shader parameters. */
  public ClearUnusedShaderParameters(): void {
    const [result] = this.native.ClearUnusedShaderParameters()
    checkSdkReturn(result, 'Material:ClearUnusedShaderParameters .emmylua/Material.d.lua:176 #1', {
      kind: 'nil',
    })
  }
  /** 将当前状态以 JSON 格式写入目标。 */
  public SaveJSON(dest: JSONValue): boolean {
    return checkSdkReturn(
      this.native.SaveJSON(dest.native),
      'Material:SaveJSON .emmylua/Material.d.lua:180 #1',
      { kind: 'boolean' },
    )
  }
  /** 从 JSON 数据恢复当前状态。 */
  public LoadJSON(source: JSONValue): boolean {
    return checkSdkReturn(
      this.native.LoadJSON(source.native),
      'Material:LoadJSON .emmylua/Material.d.lua:188 #1',
      { kind: 'boolean' },
    )
  }
  /** Release Material shaders. */
  public ReleaseShaders(): void {
    const [result] = this.native.ReleaseShaders()
    checkSdkReturn(result, 'Material:ReleaseShaders .emmylua/Material.d.lua:191 #1', {
      kind: 'nil',
    })
  }
  /** 创建当前对象的副本。 */
  public Clone(...options: [cloneName?: string]): Material {
    return MaterialInstance.wrap(
      checkSdkReturn(
        this.native.Clone(...options),
        'Material:Clone .emmylua/Material.d.lua:195 #1',
        { kind: 'Material', classes: ['Material'] },
      ),
    )
  }
  /** Sort Material techniques. */
  public SortTechniques(): void {
    const [result] = this.native.SortTechniques()
    checkSdkReturn(result, 'Material:SortTechniques .emmylua/Material.d.lua:198 #1', {
      kind: 'nil',
    })
  }
  /** Mark Material for aux view. */
  public MarkForAuxView(frameNumber: number): void {
    const [result] = this.native.MarkForAuxView(frameNumber)
    checkSdkReturn(result, 'Material:MarkForAuxView .emmylua/Material.d.lua:202 #1', {
      kind: 'nil',
    })
  }
  /** Return Material number of techniques. */
  public GetNumTechniques(): number {
    return checkSdkReturn(
      this.native.GetNumTechniques(),
      'Material:GetNumTechniques .emmylua/Material.d.lua:205 #1',
      { kind: 'integer' },
    )
  }
  /** 读取绑定的纹理资源。 */
  public GetTexture(unit: number): Texture {
    return TextureInstance.wrap(
      checkSdkReturn(
        this.native.GetTexture(unit),
        'Material:GetTexture .emmylua/Material.d.lua:221 #1',
        {
          kind: 'Texture',
          classes: [
            'Texture',
            'Texture2D',
            'Texture2DArray',
            'Texture3D',
            'TextureCube',
            'VideoTexture',
          ],
        },
      ),
    )
  }
  /** Return Material surface texture. */
  public GetSurfaceTexture(sourceName: string): Texture {
    return TextureInstance.wrap(
      checkSdkReturn(
        this.native.GetSurfaceTexture(sourceName),
        'Material:GetSurfaceTexture .emmylua/Material.d.lua:225 #1',
        {
          kind: 'Texture',
          classes: [
            'Texture',
            'Texture2D',
            'Texture2DArray',
            'Texture3D',
            'TextureCube',
            'VideoTexture',
          ],
        },
      ),
    )
  }
  /** Return Material vertex shader defines. */
  public GetVertexShaderDefines(): string {
    return checkSdkReturn(
      this.native.GetVertexShaderDefines(),
      'Material:GetVertexShaderDefines .emmylua/Material.d.lua:228 #1',
      { kind: 'string' },
    )
  }
  /** Return Material pixel shader defines. */
  public GetPixelShaderDefines(): string {
    return checkSdkReturn(
      this.native.GetPixelShaderDefines(),
      'Material:GetPixelShaderDefines .emmylua/Material.d.lua:231 #1',
      { kind: 'string' },
    )
  }
  /** Return Material shader parameter animation wrap mode. */
  public GetShaderParameterAnimationWrapMode(name: string): number {
    return checkSdkReturn(
      this.native.GetShaderParameterAnimationWrapMode(name),
      'Material:GetShaderParameterAnimationWrapMode .emmylua/Material.d.lua:239 #1',
      { kind: 'integer' },
    )
  }
  /** Return Material shader parameter animation speed. */
  public GetShaderParameterAnimationSpeed(name: string): number {
    return checkSdkReturn(
      this.native.GetShaderParameterAnimationSpeed(name),
      'Material:GetShaderParameterAnimationSpeed .emmylua/Material.d.lua:243 #1',
      { kind: 'number' },
    )
  }
  /** Return Material cull mode. */
  public GetCullMode(): number {
    return checkSdkReturn(
      this.native.GetCullMode(),
      'Material:GetCullMode .emmylua/Material.d.lua:246 #1',
      { kind: 'integer' },
    )
  }
  /** Return Material shadow cull mode. */
  public GetShadowCullMode(): number {
    return checkSdkReturn(
      this.native.GetShadowCullMode(),
      'Material:GetShadowCullMode .emmylua/Material.d.lua:249 #1',
      { kind: 'integer' },
    )
  }
  /** Return Material fill mode. */
  public GetFillMode(): number {
    return checkSdkReturn(
      this.native.GetFillMode(),
      'Material:GetFillMode .emmylua/Material.d.lua:252 #1',
      { kind: 'integer' },
    )
  }
  /** Return Material alpha to coverage. */
  public GetAlphaToCoverage(): boolean {
    return checkSdkReturn(
      this.native.GetAlphaToCoverage(),
      'Material:GetAlphaToCoverage .emmylua/Material.d.lua:258 #1',
      { kind: 'boolean' },
    )
  }
  /** Return Material line anti alias. */
  public GetLineAntiAlias(): boolean {
    return checkSdkReturn(
      this.native.GetLineAntiAlias(),
      'Material:GetLineAntiAlias .emmylua/Material.d.lua:261 #1',
      { kind: 'boolean' },
    )
  }
  /** Return Material render order. */
  public GetRenderOrder(): number {
    return checkSdkReturn(
      this.native.GetRenderOrder(),
      'Material:GetRenderOrder .emmylua/Material.d.lua:264 #1',
      { kind: 'number' },
    )
  }
  /** Return Material occlusion. */
  public GetOcclusion(): boolean {
    return checkSdkReturn(
      this.native.GetOcclusion(),
      'Material:GetOcclusion .emmylua/Material.d.lua:267 #1',
      { kind: 'boolean' },
    )
  }
  /** Return Material specular. */
  public GetSpecular(): boolean {
    return checkSdkReturn(
      this.native.GetSpecular(),
      'Material:GetSpecular .emmylua/Material.d.lua:270 #1',
      { kind: 'boolean' },
    )
  }
  /** The Material depth bias. */
  public get depthBias(): BiasParameters {
    return BiasParametersInstance.wrap(this.native.depthBias)
  }
  /** Set Material technique. */
  public SetTechnique(
    index: number,
    tech: Technique,
    ...options: [qualityLevel?: number, lodDistance?: number]
  ): void {
    const [result] = this.native.SetTechnique(index, tech.native, ...options)
    checkSdkReturn(result, 'Material:SetTechnique .emmylua/Material.d.lua:38 #1', { kind: 'nil' })
  }
  /** Return Material shader parameter. */
  public GetShaderParameter(name: string): Variant {
    return VariantInstance.wrap(
      checkSdkReturn(
        this.native.GetShaderParameter(name),
        'Material:GetShaderParameter .emmylua/Material.d.lua:63 #1',
        { kind: 'Variant', classes: ['Variant'] },
      ),
    )
  }
  /** Set Material shader parameter animation. */
  public SetShaderParameterAnimation(
    name: string,
    animation: ValueAnimation,
    ...options: [wrapMode?: number, speed?: number]
  ): void {
    const [result] = this.native.SetShaderParameterAnimation(name, animation.native, ...options)
    checkSdkReturn(result, 'Material:SetShaderParameterAnimation .emmylua/Material.d.lua:70 #1', {
      kind: 'nil',
    })
  }
  /** Set Material depth bias. */
  public SetDepthBias(parameters: BiasParameters): void {
    const [result] = this.native.SetDepthBias(parameters.native)
    checkSdkReturn(result, 'Material:SetDepthBias .emmylua/Material.d.lua:146 #1', { kind: 'nil' })
  }
  /** Return Material technique. */
  public GetTechnique(index: number): Technique {
    return TechniqueInstance.wrap(
      checkSdkReturn(
        this.native.GetTechnique(index),
        'Material:GetTechnique .emmylua/Material.d.lua:209 #1',
        { kind: 'Technique', classes: ['Technique'] },
      ),
    )
  }
  /** Return Material surface shader. */
  public GetSurfaceShader(): SurfaceShader {
    return SurfaceShaderInstance.wrap(
      checkSdkReturn(
        this.native.GetSurfaceShader(),
        'Material:GetSurfaceShader .emmylua/Material.d.lua:212 #1',
        { kind: 'SurfaceShader', classes: ['SurfaceShader'] },
      ),
    )
  }
  /** Return Material pass. */
  public GetPass(index: number, passName: string): Pass {
    return PassInstance.wrap(
      checkSdkReturn(
        this.native.GetPass(index, passName),
        'Material:GetPass .emmylua/Material.d.lua:217 #1',
        { kind: 'Pass', classes: ['Pass'] },
      ),
    )
  }
  /** Return Material shader parameter animation. */
  public GetShaderParameterAnimation(name: string): ValueAnimation {
    return ValueAnimationInstance.wrap(
      checkSdkReturn(
        this.native.GetShaderParameterAnimation(name),
        'Material:GetShaderParameterAnimation .emmylua/Material.d.lua:235 #1',
        { kind: 'ValueAnimation', classes: ['ValueAnimation'] },
      ),
    )
  }
  /** Return Material depth bias. */
  public GetDepthBias(): BiasParameters {
    return BiasParametersInstance.wrap(
      checkSdkReturn(
        this.native.GetDepthBias(),
        'Material:GetDepthBias .emmylua/Material.d.lua:255 #1',
        { kind: 'BiasParameters', classes: ['BiasParameters'] },
      ),
    )
  }
  /** 创建使用默认参数的 Material。 */
  public static new(): Material {
    return MaterialInstance.wrap(
      checkSdkReturn(Raw.Material.new(), 'Material.new .emmylua/Material.d.lua:27 #1', {
        kind: 'Material',
        classes: ['Material'],
      }),
    )
  }
  /** Save Material JSON by file name. */
  public SaveJSONByFileName(fileName: string): boolean {
    return checkSdkReturn(
      this.native.SaveJSON(fileName),
      'Material:SaveJSON .emmylua/Material.d.lua:184 #1',
      { kind: 'boolean' },
    )
  }
  /** Set Material surface shader by surface shader. */
  public SetSurfaceShaderBySurfaceShader(shader: SurfaceShader): boolean {
    return checkSdkReturn(
      this.native.SetSurfaceShader(shader.native),
      'Material:SetSurfaceShader .emmylua/Material.d.lua:42 #1',
      { kind: 'boolean' },
    )
  }

  /** Set Material shader parameter. */
  public SetShaderParameter(name: string, value: Variant): void {
    const [result] = this.native.SetShaderParameter(name, value.native)
    checkSdkReturn(result, 'Material:SetShaderParameter .emmylua/Material.d.lua:59 #1', {
      kind: 'nil',
    })
  }

  /** Set Material UV transform by repeat. */
  public SetUVTransformByRepeat_(offset: Vector2, rotation: number, repeat_: number): void {
    const [result] = this.native.SetUVTransform(offset.native, rotation, repeat_)
    checkSdkReturn(result, 'Material:SetUVTransform .emmylua/Material.d.lua:102 #1', {
      kind: 'nil',
    })
  }
}
/** 定义网格使用的渲染技术、纹理和着色器参数。 */
export type Material = MaterialInstance
/** 创建使用默认参数的 Material。 */
export function Material(): Material {
  return MaterialInstance.wrap(
    checkSdkReturn(Raw.Material(), 'Material .emmylua/Material.d.lua:12 #1', {
      kind: 'Material',
      classes: ['Material'],
    }),
  )
}

/**
 * Model，继承自 ResourceWithMetadata。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class ModelInstance {
  /** @internal */
  public readonly native: Raw.Model
  private constructor(value: Raw.Model) {
    this.native = value
  }
  /** @internal */
  public static wrap(value: Raw.Model): ModelInstance {
    return new ModelInstance(value)
  }
  /** The Model bounding box. */
  public get boundingBox(): BoundingBox {
    return BoundingBoxInstance.wrap(this.native.boundingBox)
  }
  /** Set the Model bounding box. */
  public set boundingBox(value: BoundingBox) {
    this.native.boundingBox = value.native
  }
  /** The Model number of geometries. */
  public get numGeometries(): number {
    return this.native.numGeometries
  }
  /** Set the Model number of geometries. */
  public set numGeometries(value: number) {
    this.native.numGeometries = value
  }
  /** The Model number of morphs. */
  public get numMorphs(): number {
    return this.native.numMorphs
  }
  /** 创建当前对象的副本。 */
  public Clone(...options: [cloneName?: string]): Model {
    return ModelInstance.wrap(
      checkSdkReturn(this.native.Clone(...options), 'Model:Clone .emmylua/Model.d.lua:23 #1', {
        kind: 'Model',
        classes: ['Model'],
      }),
    )
  }
  /** Set Model bounding box. */
  public SetBoundingBox(box: BoundingBox): void {
    const [result] = this.native.SetBoundingBox(box.native)
    checkSdkReturn(result, 'Model:SetBoundingBox .emmylua/Model.d.lua:27 #1', { kind: 'nil' })
  }
  /** Set Model number of geometries. */
  public SetNumGeometries(num: number): void {
    const [result] = this.native.SetNumGeometries(num)
    checkSdkReturn(result, 'Model:SetNumGeometries .emmylua/Model.d.lua:41 #1', { kind: 'nil' })
  }
  /** Set Model number of geometry lod levels. */
  public SetNumGeometryLodLevels(index: number, num: number): boolean {
    return checkSdkReturn(
      this.native.SetNumGeometryLodLevels(index, num),
      'Model:SetNumGeometryLodLevels .emmylua/Model.d.lua:46 #1',
      { kind: 'boolean' },
    )
  }
  /** Set Model geometry center. */
  public SetGeometryCenter(index: number, center: Vector3): boolean {
    return checkSdkReturn(
      this.native.SetGeometryCenter(index, center.native),
      'Model:SetGeometryCenter .emmylua/Model.d.lua:57 #1',
      { kind: 'boolean' },
    )
  }
  /** Return Model bounding box. */
  public GetBoundingBox(): BoundingBox {
    return BoundingBoxInstance.wrap(
      checkSdkReturn(
        this.native.GetBoundingBox(),
        'Model:GetBoundingBox .emmylua/Model.d.lua:60 #1',
        { kind: 'BoundingBox', classes: ['BoundingBox'] },
      ),
    )
  }
  /** Return Model number of geometries. */
  public GetNumGeometries(): number {
    return checkSdkReturn(
      this.native.GetNumGeometries(),
      'Model:GetNumGeometries .emmylua/Model.d.lua:66 #1',
      { kind: 'integer' },
    )
  }
  /** Return Model number of geometry lod levels. */
  public GetNumGeometryLodLevels(index: number): number {
    return checkSdkReturn(
      this.native.GetNumGeometryLodLevels(index),
      'Model:GetNumGeometryLodLevels .emmylua/Model.d.lua:70 #1',
      { kind: 'integer' },
    )
  }
  /** Return Model geometry center. */
  public GetGeometryCenter(index: number): Vector3 {
    return Vector3Instance.wrap(
      checkSdkReturn(
        this.native.GetGeometryCenter(index),
        'Model:GetGeometryCenter .emmylua/Model.d.lua:79 #1',
        { kind: 'Vector3', classes: ['Vector3'] },
      ),
    )
  }
  /** Return Model number of morphs. */
  public GetNumMorphs(): number {
    return checkSdkReturn(
      this.native.GetNumMorphs(),
      'Model:GetNumMorphs .emmylua/Model.d.lua:82 #1',
      { kind: 'integer' },
    )
  }
  /** Return Model morph range start. */
  public GetMorphRangeStart(bufferIndex: number): number {
    return checkSdkReturn(
      this.native.GetMorphRangeStart(bufferIndex),
      'Model:GetMorphRangeStart .emmylua/Model.d.lua:101 #1',
      { kind: 'integer' },
    )
  }
  /** Return Model morph range count. */
  public GetMorphRangeCount(bufferIndex: number): number {
    return checkSdkReturn(
      this.native.GetMorphRangeCount(bufferIndex),
      'Model:GetMorphRangeCount .emmylua/Model.d.lua:105 #1',
      { kind: 'integer' },
    )
  }
  /** The Model skeleton. */
  public get skeleton(): Skeleton {
    return SkeletonInstance.wrap(this.native.skeleton)
  }
  /** Set Model index buffers. */
  public SetIndexBuffers(buffers: ReadonlyArray<IndexBuffer>): boolean {
    return checkSdkReturn(
      this.native.SetIndexBuffers(buffers.map((v) => v.native)),
      'Model:SetIndexBuffers .emmylua/Model.d.lua:37 #1',
      { kind: 'boolean' },
    )
  }
  /** Set Model geometry. */
  public SetGeometry(index: number, lodLevel: number, geometry: Geometry): boolean {
    return checkSdkReturn(
      this.native.SetGeometry(index, lodLevel, geometry.native),
      'Model:SetGeometry .emmylua/Model.d.lua:52 #1',
      { kind: 'boolean' },
    )
  }
  /** Return Model skeleton. */
  public GetSkeleton(): Skeleton {
    return SkeletonInstance.wrap(
      checkSdkReturn(this.native.GetSkeleton(), 'Model:GetSkeleton .emmylua/Model.d.lua:63 #1', {
        kind: 'Skeleton',
        classes: ['Skeleton'],
      }),
    )
  }
  /** Return Model geometry. */
  public GetGeometry(index: number, lodLevel: number): Geometry {
    return GeometryInstance.wrap(
      checkSdkReturn(
        this.native.GetGeometry(index, lodLevel),
        'Model:GetGeometry .emmylua/Model.d.lua:75 #1',
        { kind: 'Geometry', classes: ['Geometry'] },
      ),
    )
  }
  /** 创建使用默认参数的 Model。 */
  public static new(): Model {
    return ModelInstance.wrap(
      checkSdkReturn(Raw.Model.new(), 'Model.new .emmylua/Model.d.lua:19 #1', {
        kind: 'Model',
        classes: ['Model'],
      }),
    )
  }
  /**
   * Set vertex buffers with morph range data
   * @param buffers - Array of vertex buffers
   * @param morphRangeStarts - Starting indices for morph ranges
   * @param morphRangeCounts - Counts for morph ranges
   * @returns True if successful
   */
  public SetVertexBuffers(
    buffers: ReadonlyArray<VertexBuffer>,
    morphRangeStarts: ReadonlyArray<number>,
    morphRangeCounts: ReadonlyArray<number>,
  ): boolean {
    return checkSdkReturn(
      this.native.SetVertexBuffers(
        buffers.map((item) => item.native),
        morphRangeStarts,
        morphRangeCounts,
      ),
      'Model:SetVertexBuffers .emmylua/__manual_types.d.lua:125 #1',
      { kind: 'boolean' },
    )
  }
}
/** 以 ModelInstance 访问 Model 的属性和实例方法。 */
export type Model = ModelInstance
/** 创建使用默认参数的 Model。 */
export function Model(): Model {
  return ModelInstance.wrap(
    checkSdkReturn(Raw.Model(), 'Model .emmylua/Model.d.lua:12 #1', {
      kind: 'Model',
      classes: ['Model'],
    }),
  )
}

/**
 * Animation，继承自 ResourceWithMetadata。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class AnimationInstance {
  /** @internal */
  public readonly native: Raw.Animation
  private constructor(value: Raw.Animation) {
    this.native = value
  }
  /** @internal */
  public static wrap(value: Raw.Animation): AnimationInstance {
    return new AnimationInstance(value)
  }
  /** The Animation animation name. */
  public get animationName(): string {
    return this.native.animationName
  }
  /** Set the Animation animation name. */
  public set animationName(value: string) {
    this.native.animationName = value
  }
  /** 长度。 */
  public get length(): number {
    return this.native.length
  }
  /** 设置长度。 */
  public set length(value: number) {
    this.native.length = value
  }
  /** The Animation number of tracks. */
  public get numTracks(): number {
    return this.native.numTracks
  }
  /** The Animation number of triggers. */
  public get numTriggers(): number {
    return this.native.numTriggers
  }
  /** Set Animation animation name. */
  public SetAnimationName(name: string): void {
    const [result] = this.native.SetAnimationName(name)
    checkSdkReturn(result, 'Animation:SetAnimationName .emmylua/Animation.d.lua:72 #1', {
      kind: 'nil',
    })
  }
  /** Set Animation length. */
  public SetLength(length: number): void {
    const [result] = this.native.SetLength(length)
    checkSdkReturn(result, 'Animation:SetLength .emmylua/Animation.d.lua:76 #1', { kind: 'nil' })
  }
  /** Remove Animation track. */
  public RemoveTrack(name: string): boolean {
    return checkSdkReturn(
      this.native.RemoveTrack(name),
      'Animation:RemoveTrack .emmylua/Animation.d.lua:84 #1',
      { kind: 'boolean' },
    )
  }
  /** Remove Animation all tracks. */
  public RemoveAllTracks(): void {
    const [result] = this.native.RemoveAllTracks()
    checkSdkReturn(result, 'Animation:RemoveAllTracks .emmylua/Animation.d.lua:87 #1', {
      kind: 'nil',
    })
  }
  /** Remove Animation trigger. */
  public RemoveTrigger(index: number): void {
    const [result] = this.native.RemoveTrigger(index)
    checkSdkReturn(result, 'Animation:RemoveTrigger .emmylua/Animation.d.lua:106 #1', {
      kind: 'nil',
    })
  }
  /** Remove Animation all triggers. */
  public RemoveAllTriggers(): void {
    const [result] = this.native.RemoveAllTriggers()
    checkSdkReturn(result, 'Animation:RemoveAllTriggers .emmylua/Animation.d.lua:109 #1', {
      kind: 'nil',
    })
  }
  /** 创建当前对象的副本。 */
  public Clone(...options: [cloneName?: string]): Animation {
    return AnimationInstance.wrap(
      checkSdkReturn(
        this.native.Clone(...options),
        'Animation:Clone .emmylua/Animation.d.lua:113 #1',
        { kind: 'Animation', classes: ['Animation'] },
      ),
    )
  }
  /** Return Animation animation name. */
  public GetAnimationName(): string {
    return checkSdkReturn(
      this.native.GetAnimationName(),
      'Animation:GetAnimationName .emmylua/Animation.d.lua:116 #1',
      { kind: 'string' },
    )
  }
  /** Return Animation length. */
  public GetLength(): number {
    return checkSdkReturn(
      this.native.GetLength(),
      'Animation:GetLength .emmylua/Animation.d.lua:119 #1',
      { kind: 'number' },
    )
  }
  /** Return Animation number of tracks. */
  public GetNumTracks(): number {
    return checkSdkReturn(
      this.native.GetNumTracks(),
      'Animation:GetNumTracks .emmylua/Animation.d.lua:122 #1',
      { kind: 'integer' },
    )
  }
  /** Return Animation number of triggers. */
  public GetNumTriggers(): number {
    return checkSdkReturn(
      this.native.GetNumTriggers(),
      'Animation:GetNumTriggers .emmylua/Animation.d.lua:137 #1',
      { kind: 'integer' },
    )
  }
  /** Create Animation track. */
  public CreateTrack(name: string): AnimationTrack {
    return AnimationTrackInstance.wrap(
      checkSdkReturn(
        this.native.CreateTrack(name),
        'Animation:CreateTrack .emmylua/Animation.d.lua:80 #1',
        { kind: 'AnimationTrack', classes: ['AnimationTrack'] },
      ),
    )
  }
  /** Set Animation trigger. */
  public SetTrigger(index: number, trigger: AnimationTriggerPoint): void {
    const [result] = this.native.SetTrigger(index, trigger.native)
    checkSdkReturn(result, 'Animation:SetTrigger .emmylua/Animation.d.lua:92 #1', { kind: 'nil' })
  }
  /** Return Animation trigger. */
  public GetTrigger(index: number): AnimationTriggerPoint {
    return AnimationTriggerPointInstance.wrap(
      checkSdkReturn(
        this.native.GetTrigger(index),
        'Animation:GetTrigger .emmylua/Animation.d.lua:141 #1',
        { kind: 'AnimationTriggerPoint', classes: ['AnimationTriggerPoint'] },
      ),
    )
  }
  /** 创建使用默认参数的 Animation。 */
  public static new(): Animation {
    return AnimationInstance.wrap(
      checkSdkReturn(Raw.Animation.new(), 'Animation.new .emmylua/Animation.d.lua:68 #1', {
        kind: 'Animation',
        classes: ['Animation'],
      }),
    )
  }
  /** Add Animation trigger. */
  public AddTrigger(trigger: AnimationTriggerPoint): void {
    const [result] = this.native.AddTrigger(trigger.native)
    checkSdkReturn(result, 'Animation:AddTrigger .emmylua/Animation.d.lua:96 #1', { kind: 'nil' })
  }
  /** Return Animation track. */
  public GetTrack(name: string): AnimationTrack {
    return AnimationTrackInstance.wrap(
      checkSdkReturn(
        this.native.GetTrack(name),
        'Animation:GetTrack .emmylua/Animation.d.lua:126 #1',
        { kind: 'AnimationTrack', classes: ['AnimationTrack'] },
      ),
    )
  }
  /** Add Animation trigger by time. */
  public AddTriggerByTime(time: number, timeIsNormalized: boolean, data: Variant): void {
    const [result] = this.native.AddTrigger(time, timeIsNormalized, data.native)
    checkSdkReturn(result, 'Animation:AddTrigger .emmylua/Animation.d.lua:102 #1', { kind: 'nil' })
  }

  /** Return Animation track by hash. */
  public GetTrackByHash(nameHash: StringHash): AnimationTrack {
    return AnimationTrackInstance.wrap(
      checkSdkReturn(
        this.native.GetTrack(nameHash.native),
        'Animation:GetTrack .emmylua/Animation.d.lua:130 #1',
        { kind: 'AnimationTrack', classes: ['AnimationTrack'] },
      ),
    )
  }

  /** Return Animation track by index. */
  public GetTrackByIndex(index: number): AnimationTrack {
    return AnimationTrackInstance.wrap(
      checkSdkReturn(
        this.native.GetTrack(index),
        'Animation:GetTrack .emmylua/Animation.d.lua:134 #1',
        { kind: 'AnimationTrack', classes: ['AnimationTrack'] },
      ),
    )
  }
}
/** 以 AnimationInstance 访问 Animation 的属性和实例方法。 */
export type Animation = AnimationInstance
/** 创建使用默认参数的 Animation。 */
export function Animation(): Animation {
  return AnimationInstance.wrap(
    checkSdkReturn(Raw.Animation(), 'Animation .emmylua/Animation.d.lua:61 #1', {
      kind: 'Animation',
      classes: ['Animation'],
    }),
  )
}

/**
 * Texture cube，继承自 Texture。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class TextureCubeInstance {
  /** @internal */
  public readonly native: Raw.TextureCube
  private constructor(value: Raw.TextureCube) {
    this.native = value
  }
  /** @internal */
  public static wrap(value: Raw.TextureCube): TextureCubeInstance {
    return new TextureCubeInstance(value)
  }
  /** Set TextureCube size. */
  public SetSize(
    size: number,
    format: number,
    ...options: [usage?: number, multiSample?: number]
  ): boolean {
    return checkSdkReturn(
      this.native.SetSize(size, format, ...options),
      'TextureCube:SetSize .emmylua/TextureCube.d.lua:16 #1',
      { kind: 'boolean' },
    )
  }
  /** Set TextureCube data. */
  public SetData(face: number, image: Image, ...options: [useAlpha?: boolean]): boolean {
    return checkSdkReturn(
      this.native.SetData(face, image.native, ...options),
      'TextureCube:SetData .emmylua/TextureCube.d.lua:22 #1',
      { kind: 'boolean' },
    )
  }
  /** Return TextureCube image. */
  public GetImage(face: number): Image {
    return ImageInstance.wrap(
      checkSdkReturn(
        this.native.GetImage(face),
        'TextureCube:GetImage .emmylua/TextureCube.d.lua:26 #1',
        { kind: 'Image', classes: ['Image'] },
      ),
    )
  }
  /** 创建使用默认参数的 TextureCube。 */
  public static new(): TextureCube {
    return TextureCubeInstance.wrap(
      checkSdkReturn(Raw.TextureCube.new(), 'TextureCube.new .emmylua/TextureCube.d.lua:9 #1', {
        kind: 'TextureCube',
        classes: ['TextureCube'],
      }),
    )
  }
}
/** 以 TextureCubeInstance 访问 TextureCube 的属性和实例方法。 */
export type TextureCube = TextureCubeInstance
/** 创建使用默认参数的 TextureCube。 */
export function TextureCube(): TextureCube {
  return TextureCubeInstance.wrap(
    checkSdkReturn(Raw.TextureCube(), 'TextureCube .emmylua/TextureCube.d.lua:6 #1', {
      kind: 'TextureCube',
      classes: ['TextureCube'],
    }),
  )
}

/**
 * XML file，继承自 Resource。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class XMLFileInstance {
  /** @internal */
  public readonly native: Raw.XMLFile
  private constructor(value: Raw.XMLFile) {
    this.native = value
  }
  /** @internal */
  public static wrap(value: Raw.XMLFile): XMLFileInstance {
    return new XMLFileInstance(value)
  }
  /** Initialize from string. */
  public FromString(source: string): boolean {
    return checkSdkReturn(
      this.native.FromString(source),
      'XMLFile:FromString .emmylua/XMLFile.d.lua:13 #1',
      { kind: 'boolean' },
    )
  }
  /** 返回当前值的字符串表示。 */
  public ToString(...options: [indentation?: string]): string {
    return checkSdkReturn(
      this.native.ToString(...options),
      'XMLFile:ToString .emmylua/XMLFile.d.lua:29 #1',
      { kind: 'string' },
    )
  }
  /** Patch on XMLFile using patchFile. */
  public Patch(patchFile: XMLFile): void {
    const [result] = this.native.Patch(patchFile.native)
    checkSdkReturn(result, 'XMLFile:Patch .emmylua/XMLFile.d.lua:33 #1', { kind: 'nil' })
  }
  /** 保存XMLFile 的数据。 */
  public Save(fileName: string, ...options: [indentation?: string]): boolean {
    return checkSdkReturn(
      this.native.Save(fileName, ...options),
      'XMLFile:Save .emmylua/XMLFile.d.lua:42 #1',
      { kind: 'boolean' },
    )
  }
  /** Create XMLFile root. */
  public CreateRoot(...options: [name?: string]): XMLElement {
    return XMLElementInstance.wrap(
      checkSdkReturn(
        this.native.CreateRoot(...options),
        'XMLFile:CreateRoot .emmylua/XMLFile.d.lua:17 #1',
        { kind: 'XMLElement', classes: ['XMLElement'] },
      ),
    )
  }
  /** Return XMLFile or create root. */
  public GetOrCreateRoot(...options: [name?: string]): XMLElement {
    return XMLElementInstance.wrap(
      checkSdkReturn(
        this.native.GetOrCreateRoot(...options),
        'XMLFile:GetOrCreateRoot .emmylua/XMLFile.d.lua:21 #1',
        { kind: 'XMLElement', classes: ['XMLElement'] },
      ),
    )
  }
  /** 获取层级的根对象。 */
  public GetRoot(...options: [name?: string]): XMLElement {
    return XMLElementInstance.wrap(
      checkSdkReturn(
        this.native.GetRoot(...options),
        'XMLFile:GetRoot .emmylua/XMLFile.d.lua:25 #1',
        { kind: 'XMLElement', classes: ['XMLElement'] },
      ),
    )
  }
  /** 创建使用默认参数的 XMLFile。 */
  public static new(): XMLFile {
    return XMLFileInstance.wrap(
      checkSdkReturn(Raw.XMLFile.new(), 'XMLFile.new .emmylua/XMLFile.d.lua:9 #1', {
        kind: 'XMLFile',
        classes: ['XMLFile'],
      }),
    )
  }
  /** Patch by XML element on XMLFile using patchElement. */
  public PatchByXMLElement(patchElement: XMLElement): void {
    const [result] = this.native.Patch(patchElement.native)
    checkSdkReturn(result, 'XMLFile:Patch .emmylua/XMLFile.d.lua:37 #1', { kind: 'nil' })
  }
}
/** 以 XMLFileInstance 访问 XMLFile 的属性和实例方法。 */
export type XMLFile = XMLFileInstance
/** 创建使用默认参数的 XMLFile。 */
export function XMLFile(): XMLFile {
  return XMLFileInstance.wrap(
    checkSdkReturn(Raw.XMLFile(), 'XMLFile .emmylua/XMLFile.d.lua:6 #1', {
      kind: 'XMLFile',
      classes: ['XMLFile'],
    }),
  )
}

/**
 * JSON file，继承自 Resource。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class JSONFileInstance {
  /** @internal */
  public readonly native: Raw.JSONFile
  private constructor(value: Raw.JSONFile) {
    this.native = value
  }
  /** @internal */
  public static wrap(value: Raw.JSONFile): JSONFileInstance {
    return new JSONFileInstance(value)
  }
  /** Initialize from string. */
  public FromString(source: string): boolean {
    return checkSdkReturn(
      this.native.FromString(source),
      'JSONFile:FromString .emmylua/JSONFile.d.lua:13 #1',
      { kind: 'boolean' },
    )
  }
  /** 返回当前值的字符串表示。 */
  public ToString(...options: [indendation?: string]): string {
    return checkSdkReturn(
      this.native.ToString(...options),
      'JSONFile:ToString .emmylua/JSONFile.d.lua:17 #1',
      { kind: 'string' },
    )
  }
  /** 获取层级的根对象。 */
  public GetRoot(): JSONValue {
    return JSONValueInstance.wrap(
      checkSdkReturn(this.native.GetRoot(), 'JSONFile:GetRoot .emmylua/JSONFile.d.lua:20 #1', {
        kind: 'JSONValue',
        classes: ['JSONValue'],
      }),
    )
  }
  /** 保存JSONFile 的数据。 */
  public Save(fileName: string, ...options: [indentation?: string]): boolean {
    return checkSdkReturn(
      this.native.Save(fileName, ...options),
      'JSONFile:Save .emmylua/JSONFile.d.lua:25 #1',
      { kind: 'boolean' },
    )
  }
  /** 创建使用默认参数的 JSONFile。 */
  public static new(): JSONFile {
    return JSONFileInstance.wrap(
      checkSdkReturn(Raw.JSONFile.new(), 'JSONFile.new .emmylua/JSONFile.d.lua:9 #1', {
        kind: 'JSONFile',
        classes: ['JSONFile'],
      }),
    )
  }
}
/** 以 JSONFileInstance 访问 JSONFile 的属性和实例方法。 */
export type JSONFile = JSONFileInstance
/** 创建使用默认参数的 JSONFile。 */
export function JSONFile(): JSONFile {
  return JSONFileInstance.wrap(
    checkSdkReturn(Raw.JSONFile(), 'JSONFile .emmylua/JSONFile.d.lua:6 #1', {
      kind: 'JSONFile',
      classes: ['JSONFile'],
    }),
  )
}

/**
 * 存储单个 JSON 值，按实际类型读取标量、对象或数组。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class JSONValueInstance {
  /** @internal */
  public readonly native: Raw.JSONValue
  private constructor(value: Raw.JSONValue) {
    this.native = value
  }
  /** @internal */
  public static wrap(value: Raw.JSONValue): JSONValueInstance {
    return new JSONValueInstance(value)
  }
  /** The JSONValue EMPTY. */
  public get EMPTY(): JSONValue {
    return JSONValueInstance.wrap(this.native.EMPTY)
  }
  /** 是否表示空值。 */
  public get null(): boolean {
    return this.native.null
  }
  /** The JSONValue value type. */
  public get valueType(): number {
    return this.native.valueType
  }
  /** The JSONValue number type. */
  public get numberType(): number {
    return this.native.numberType
  }
  /** The JSONValue value type name. */
  public get valueTypeName(): string {
    return this.native.valueTypeName
  }
  /** The JSONValue number type name. */
  public get numberTypeName(): string {
    return this.native.numberTypeName
  }
  /** Set JSONValue bool. */
  public SetBool(value: boolean): void {
    const [result] = this.native.SetBool(value)
    checkSdkReturn(result, 'JSONValue:SetBool .emmylua/JSONValue.d.lua:75 #1', {
      kind: 'nil',
    })
  }
  /** Set JSONValue int. */
  public SetInt(value: number): void {
    const [result] = this.native.SetInt(value)
    checkSdkReturn(result, 'JSONValue:SetInt .emmylua/JSONValue.d.lua:79 #1', {
      kind: 'nil',
    })
  }
  /** Set JSONValue uint. */
  public SetUint(value: number): void {
    const [result] = this.native.SetUint(value)
    checkSdkReturn(result, 'JSONValue:SetUint .emmylua/JSONValue.d.lua:83 #1', {
      kind: 'nil',
    })
  }
  /** Set JSONValue float. */
  public SetFloat(value: number): void {
    const [result] = this.native.SetFloat(value)
    checkSdkReturn(result, 'JSONValue:SetFloat .emmylua/JSONValue.d.lua:87 #1', { kind: 'nil' })
  }
  /** Set JSONValue double. */
  public SetDouble(value: number): void {
    const [result] = this.native.SetDouble(value)
    checkSdkReturn(result, 'JSONValue:SetDouble .emmylua/JSONValue.d.lua:91 #1', { kind: 'nil' })
  }
  /** Set JSONValue string. */
  public SetString(value: string): void {
    const [result] = this.native.SetString(value)
    checkSdkReturn(result, 'JSONValue:SetString .emmylua/JSONValue.d.lua:95 #1', { kind: 'nil' })
  }
  /** Return JSONValue value type. */
  public GetValueType(): number {
    return checkSdkReturn(
      this.native.GetValueType(),
      'JSONValue:GetValueType .emmylua/JSONValue.d.lua:114 #1',
      { kind: 'integer' },
    )
  }
  /** Return JSONValue number type. */
  public GetNumberType(): number {
    return checkSdkReturn(
      this.native.GetNumberType(),
      'JSONValue:GetNumberType .emmylua/JSONValue.d.lua:117 #1',
      { kind: 'integer' },
    )
  }
  /** Return JSONValue value type name. */
  public GetValueTypeName(): string {
    return checkSdkReturn(
      this.native.GetValueTypeName(),
      'JSONValue:GetValueTypeName .emmylua/JSONValue.d.lua:120 #1',
      { kind: 'string' },
    )
  }
  /** Return JSONValue number type name. */
  public GetNumberTypeName(): string {
    return checkSdkReturn(
      this.native.GetNumberTypeName(),
      'JSONValue:GetNumberTypeName .emmylua/JSONValue.d.lua:123 #1',
      { kind: 'string' },
    )
  }
  /** 判断是否表示空值。 */
  public IsNull(): boolean {
    return checkSdkReturn(
      this.native.IsNull(),
      'JSONValue:IsNull .emmylua/JSONValue.d.lua:126 #1',
      { kind: 'boolean' },
    )
  }
  /** Check whether JSONValue is bool. */
  public IsBool(): boolean {
    return checkSdkReturn(
      this.native.IsBool(),
      'JSONValue:IsBool .emmylua/JSONValue.d.lua:129 #1',
      { kind: 'boolean' },
    )
  }
  /** Check whether JSONValue is number. */
  public IsNumber(): boolean {
    return checkSdkReturn(
      this.native.IsNumber(),
      'JSONValue:IsNumber .emmylua/JSONValue.d.lua:132 #1',
      { kind: 'boolean' },
    )
  }
  /** Check whether JSONValue is string. */
  public IsString(): boolean {
    return checkSdkReturn(
      this.native.IsString(),
      'JSONValue:IsString .emmylua/JSONValue.d.lua:135 #1',
      { kind: 'boolean' },
    )
  }
  /** 判断是否为数组。 */
  public IsArray(): boolean {
    return checkSdkReturn(
      this.native.IsArray(),
      'JSONValue:IsArray .emmylua/JSONValue.d.lua:138 #1',
      { kind: 'boolean' },
    )
  }
  /** Check whether JSONValue is object. */
  public IsObject(): boolean {
    return checkSdkReturn(
      this.native.IsObject(),
      'JSONValue:IsObject .emmylua/JSONValue.d.lua:141 #1',
      { kind: 'boolean' },
    )
  }
  /** Return JSONValue bool. */
  public GetBool(): boolean {
    return checkSdkReturn(
      this.native.GetBool(),
      'JSONValue:GetBool .emmylua/JSONValue.d.lua:144 #1',
      { kind: 'boolean' },
    )
  }
  /** Return JSONValue int. */
  public GetInt(): number {
    return checkSdkReturn(
      this.native.GetInt(),
      'JSONValue:GetInt .emmylua/JSONValue.d.lua:147 #1',
      { kind: 'integer' },
    )
  }
  /** Return JSONValue U int. */
  public GetUInt(): number {
    return checkSdkReturn(
      this.native.GetUInt(),
      'JSONValue:GetUInt .emmylua/JSONValue.d.lua:150 #1',
      { kind: 'integer' },
    )
  }
  /** Return JSONValue float. */
  public GetFloat(): number {
    return checkSdkReturn(
      this.native.GetFloat(),
      'JSONValue:GetFloat .emmylua/JSONValue.d.lua:153 #1',
      { kind: 'number' },
    )
  }
  /** Return JSONValue double. */
  public GetDouble(): number {
    return checkSdkReturn(
      this.native.GetDouble(),
      'JSONValue:GetDouble .emmylua/JSONValue.d.lua:156 #1',
      { kind: 'number' },
    )
  }
  /** Return JSONValue string. */
  public GetString(): string {
    return checkSdkReturn(
      this.native.GetString(),
      'JSONValue:GetString .emmylua/JSONValue.d.lua:159 #1',
      { kind: 'string' },
    )
  }
  /** Push on JSONValue using value. */
  public Push(value: JSONValue): void {
    const [result] = this.native.Push(value.native)
    checkSdkReturn(result, 'JSONValue:Push .emmylua/JSONValue.d.lua:175 #1', { kind: 'nil' })
  }
  /** Pop on JSONValue. */
  public Pop(): void {
    const [result] = this.native.Pop()
    checkSdkReturn(result, 'JSONValue:Pop .emmylua/JSONValue.d.lua:178 #1', {
      kind: 'nil',
    })
  }
  /** Insert on JSONValue using pos, value. */
  public Insert(pos: number, value: JSONValue): void {
    const [result] = this.native.Insert(pos, value.native)
    checkSdkReturn(result, 'JSONValue:Insert .emmylua/JSONValue.d.lua:183 #1', { kind: 'nil' })
  }
  /** Erase on JSONValue using pos, length. */
  public Erase(pos: number, ...options: [length?: number]): void {
    const [result] = this.native.Erase(pos, ...options)
    checkSdkReturn(result, 'JSONValue:Erase .emmylua/JSONValue.d.lua:188 #1', { kind: 'nil' })
  }
  /** 调整当前对象的尺寸。 */
  public Resize(newSize: number): void {
    const [result] = this.native.Resize(newSize)
    checkSdkReturn(result, 'JSONValue:Resize .emmylua/JSONValue.d.lua:196 #1', { kind: 'nil' })
  }
  /** Size on JSONValue. */
  public Size(): number {
    return checkSdkReturn(this.native.Size(), 'JSONValue:Size .emmylua/JSONValue.d.lua:199 #1', {
      kind: 'integer',
    })
  }
  /** 设置JSONValue 的指定键值。 */
  public Set(key: string, value: JSONValue): void {
    const [result] = this.native.Set(key, value.native)
    checkSdkReturn(result, 'JSONValue:Set .emmylua/JSONValue.d.lua:204 #1', { kind: 'nil' })
  }
  /** 读取JSONValue 的指定键值。 */
  public Get(key: string): JSONValue {
    return JSONValueInstance.wrap(
      checkSdkReturn(this.native.Get(key), 'JSONValue:Get .emmylua/JSONValue.d.lua:208 #1', {
        kind: 'JSONValue',
        classes: ['JSONValue'],
      }),
    )
  }
  /** Contains on JSONValue using key. */
  public Contains(key: string): boolean {
    return checkSdkReturn(
      this.native.Contains(key),
      'JSONValue:Contains .emmylua/JSONValue.d.lua:212 #1',
      { kind: 'boolean' },
    )
  }
  /** 清空当前内容。 */
  public Clear(): void {
    const [result] = this.native.Clear()
    checkSdkReturn(result, 'JSONValue:Clear .emmylua/JSONValue.d.lua:215 #1', {
      kind: 'nil',
    })
  }
  /** Set JSONValue variant map. */
  public SetVariantMap(value: VariantMap): void {
    const [result] = this.native.SetVariantMap(value.native)
    checkSdkReturn(result, 'JSONValue:SetVariantMap .emmylua/JSONValue.d.lua:111 #1', {
      kind: 'nil',
    })
  }
  /** Return JSONValue variant. */
  public GetVariant(): Variant {
    return VariantInstance.wrap(
      checkSdkReturn(
        this.native.GetVariant(),
        'JSONValue:GetVariant .emmylua/JSONValue.d.lua:168 #1',
        { kind: 'Variant', classes: ['Variant'] },
      ),
    )
  }
  /** Return JSONValue variant map. */
  public GetVariantMap(): VariantMap {
    return VariantMapInstance.wrap(
      checkSdkReturn(
        this.native.GetVariantMap(),
        'JSONValue:GetVariantMap .emmylua/JSONValue.d.lua:171 #1',
        { kind: 'VariantMap', classes: ['VariantMap'] },
      ),
    )
  }
  /** 用 value 创建 JSONValue。 */
  public static new(...args: [value: boolean]): JSONValue
  /** 用 value 创建 JSONValue。 */
  public static new(...args: [value: string]): JSONValue
  /** 用 value 创建 JSONValue。 */
  public static new(...args: [value: number]): JSONValue
  /** 从已有的 JSONValue 创建副本。 */
  public static new(...args: [value: JSONValue]): JSONValue
  /** 创建使用默认参数的 JSONValue。 */
  public static new(...args: []): JSONValue
  public static new(
    ...args: [value: boolean] | [value: string] | [value: number] | [value: JSONValue] | []
  ): JSONValue {
    switch (args.length) {
      case 0: {
        return JSONValueInstance.wrap(
          checkSdkReturn(Raw.JSONValue.new(), 'JSONValue.new .emmylua/JSONValue.d.lua:71 #1', {
            kind: 'JSONValue',
            classes: ['JSONValue'],
          }),
        )
      }
      case 1: {
        const [v0] = args
        if (typeof v0 === 'boolean')
          return JSONValueInstance.wrap(
            checkSdkReturn(Raw.JSONValue.new(v0), 'JSONValue.new .emmylua/JSONValue.d.lua:59 #1', {
              kind: 'JSONValue',
              classes: ['JSONValue'],
            }),
          )
        if (typeof v0 === 'string')
          return JSONValueInstance.wrap(
            checkSdkReturn(Raw.JSONValue.new(v0), 'JSONValue.new .emmylua/JSONValue.d.lua:61 #1', {
              kind: 'JSONValue',
              classes: ['JSONValue'],
            }),
          )
        if (typeof v0 === 'number')
          return JSONValueInstance.wrap(
            checkSdkReturn(Raw.JSONValue.new(v0), 'JSONValue.new .emmylua/JSONValue.d.lua:63 #1', {
              kind: 'JSONValue',
              classes: ['JSONValue'],
            }),
          )
        return JSONValueInstance.wrap(
          checkSdkReturn(
            Raw.JSONValue.new(v0.native),
            'JSONValue.new .emmylua/JSONValue.d.lua:69 #1',
            { kind: 'JSONValue', classes: ['JSONValue'] },
          ),
        )
      }
    }
  }
  /** Set JSONValue variant. */
  public SetVariant(value: Variant): void {
    const [result] = this.native.SetVariant(value.native)
    checkSdkReturn(result, 'JSONValue:SetVariant .emmylua/JSONValue.d.lua:107 #1', { kind: 'nil' })
  }

  /** Erase by key on JSONValue using key. */
  public EraseByKey(key: string): boolean {
    return checkSdkReturn(
      this.native.Erase(key),
      'JSONValue:Erase .emmylua/JSONValue.d.lua:192 #1',
      { kind: 'boolean' },
    )
  }
}
/** 存储单个 JSON 值，按实际类型读取标量、对象或数组。 */
export type JSONValue = JSONValueInstance

/** 用 value 创建 JSONValue。 */
export function JSONValue(...args: [value: boolean]): JSONValue
/** 用 value 创建 JSONValue。 */
export function JSONValue(...args: [value: string]): JSONValue
/** 用 value 创建 JSONValue。 */
export function JSONValue(...args: [value: number]): JSONValue
/** 从已有的 JSONValue 创建副本。 */
export function JSONValue(...args: [value: JSONValue]): JSONValue
/** 创建使用默认参数的 JSONValue。 */
export function JSONValue(...args: []): JSONValue
export function JSONValue(
  ...values: [value: boolean] | [value: string] | [value: number] | [value: JSONValue] | []
): JSONValue {
  switch (values.length) {
    case 0: {
      return JSONValueInstance.wrap(
        checkSdkReturn(Raw.JSONValue(), 'JSONValue .emmylua/JSONValue.d.lua:48 #1', {
          kind: 'JSONValue',
          classes: ['JSONValue'],
        }),
      )
    }
    case 1: {
      const [arg0] = values
      if (typeof arg0 === 'boolean')
        return JSONValueInstance.wrap(
          checkSdkReturn(Raw.JSONValue(arg0), 'JSONValue .emmylua/JSONValue.d.lua:42 #1', {
            kind: 'JSONValue',
            classes: ['JSONValue'],
          }),
        )
      if (typeof arg0 === 'string')
        return JSONValueInstance.wrap(
          checkSdkReturn(Raw.JSONValue(arg0), 'JSONValue .emmylua/JSONValue.d.lua:43 #1', {
            kind: 'JSONValue',
            classes: ['JSONValue'],
          }),
        )
      if (typeof arg0 === 'number')
        return JSONValueInstance.wrap(
          checkSdkReturn(Raw.JSONValue(arg0), 'JSONValue .emmylua/JSONValue.d.lua:44 #1', {
            kind: 'JSONValue',
            classes: ['JSONValue'],
          }),
        )
      return JSONValueInstance.wrap(
        checkSdkReturn(Raw.JSONValue(arg0.native), 'JSONValue .emmylua/JSONValue.d.lua:47 #1', {
          kind: 'JSONValue',
          classes: ['JSONValue'],
        }),
      )
    }
  }
}

/**
 * 可按字节位置读写的内存缓冲区。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class VectorBufferInstance {
  /** @internal */
  public readonly native: Raw.VectorBuffer
  private constructor(value: Raw.VectorBuffer) {
    this.native = value
  }
  /** @internal */
  public static wrap(value: Raw.VectorBuffer): VectorBufferInstance {
    return new VectorBufferInstance(value)
  }
  /** 对象名称。 */
  public get name(): string {
    return this.native.name
  }
  /** The VectorBuffer checksum. */
  public get checksum(): number {
    return this.native.checksum
  }
  /** 当前缓冲区读写位置，以字节为单位。 */
  public get position(): number {
    return this.native.position
  }
  /** 尺寸或大小。 */
  public get size(): number {
    return this.native.size
  }
  /** 是否已到达数据末尾。 */
  public get eof(): boolean {
    return this.native.eof
  }
  /** 清空当前内容。 */
  public Clear(): void {
    const [result] = this.native.Clear()
    checkSdkReturn(result, 'VectorBuffer:Clear .emmylua/VectorBuffer.d.lua:25 #1', {
      kind: 'nil',
    })
  }
  /** 调整当前对象的尺寸。 */
  public Resize(size: number): void {
    const [result] = this.native.Resize(size)
    checkSdkReturn(result, 'VectorBuffer:Resize .emmylua/VectorBuffer.d.lua:29 #1', { kind: 'nil' })
  }
  /** 从当前位置读取指定字节数的数据。 */
  public Read(size: number): VectorBuffer {
    return VectorBufferInstance.wrap(
      checkSdkReturn(
        this.native.Read(size),
        'VectorBuffer:Read .emmylua/VectorBuffer.d.lua:39 #1',
        { kind: 'VectorBuffer', classes: ['VectorBuffer'] },
      ),
    )
  }
  /** 把读写或播放位置移动到指定位置。 */
  public Seek(position: number): number {
    return checkSdkReturn(
      this.native.Seek(position),
      'VectorBuffer:Seek .emmylua/VectorBuffer.d.lua:43 #1',
      { kind: 'integer' },
    )
  }
  /** 相对当前字节位置移动读写指针。 */
  public SeekRelative(delta: number): number {
    return checkSdkReturn(
      this.native.SeekRelative(delta),
      'VectorBuffer:SeekRelative .emmylua/VectorBuffer.d.lua:47 #1',
      { kind: 'integer' },
    )
  }
  /** 返回当前对象的名称。 */
  public GetName(): string {
    return checkSdkReturn(
      this.native.GetName(),
      'VectorBuffer:GetName .emmylua/VectorBuffer.d.lua:50 #1',
      { kind: 'string' },
    )
  }
  /** Return VectorBuffer checksum. */
  public GetChecksum(): number {
    return checkSdkReturn(
      this.native.GetChecksum(),
      'VectorBuffer:GetChecksum .emmylua/VectorBuffer.d.lua:53 #1',
      { kind: 'integer' },
    )
  }
  /** 返回当前对象的位置。 */
  public GetPosition(): number {
    return checkSdkReturn(
      this.native.GetPosition(),
      'VectorBuffer:GetPosition .emmylua/VectorBuffer.d.lua:56 #1',
      { kind: 'integer' },
    )
  }
  /** 返回当前的字节偏移量。 */
  public Tell(): number {
    return checkSdkReturn(
      this.native.Tell(),
      'VectorBuffer:Tell .emmylua/VectorBuffer.d.lua:59 #1',
      { kind: 'integer' },
    )
  }
  /** 返回当前大小。 */
  public GetSize(): number {
    return checkSdkReturn(
      this.native.GetSize(),
      'VectorBuffer:GetSize .emmylua/VectorBuffer.d.lua:62 #1',
      { kind: 'integer' },
    )
  }
  /** Check whether VectorBuffer is eof. */
  public IsEof(): boolean {
    return checkSdkReturn(
      this.native.IsEof(),
      'VectorBuffer:IsEof .emmylua/VectorBuffer.d.lua:65 #1',
      { kind: 'boolean' },
    )
  }
  /** Read int from VectorBuffer. */
  public ReadInt(): number {
    return checkSdkReturn(
      this.native.ReadInt(),
      'VectorBuffer:ReadInt .emmylua/VectorBuffer.d.lua:68 #1',
      { kind: 'integer' },
    )
  }
  /** Read int64 from VectorBuffer. */
  public ReadInt64(): number {
    return checkSdkReturn(
      this.native.ReadInt64(),
      'VectorBuffer:ReadInt64 .emmylua/VectorBuffer.d.lua:71 #1',
      { kind: 'integer' },
    )
  }
  /** Read short from VectorBuffer. */
  public ReadShort(): number {
    return checkSdkReturn(
      this.native.ReadShort(),
      'VectorBuffer:ReadShort .emmylua/VectorBuffer.d.lua:74 #1',
      { kind: 'integer' },
    )
  }
  /** Read byte from VectorBuffer. */
  public ReadByte(): number {
    return checkSdkReturn(
      this.native.ReadByte(),
      'VectorBuffer:ReadByte .emmylua/VectorBuffer.d.lua:77 #1',
      { kind: 'integer' },
    )
  }
  /** Read U int from VectorBuffer. */
  public ReadUInt(): number {
    return checkSdkReturn(
      this.native.ReadUInt(),
      'VectorBuffer:ReadUInt .emmylua/VectorBuffer.d.lua:80 #1',
      { kind: 'integer' },
    )
  }
  /** Read U int64 from VectorBuffer. */
  public ReadUInt64(): number {
    return checkSdkReturn(
      this.native.ReadUInt64(),
      'VectorBuffer:ReadUInt64 .emmylua/VectorBuffer.d.lua:83 #1',
      { kind: 'integer' },
    )
  }
  /** Read U short from VectorBuffer. */
  public ReadUShort(): number {
    return checkSdkReturn(
      this.native.ReadUShort(),
      'VectorBuffer:ReadUShort .emmylua/VectorBuffer.d.lua:86 #1',
      { kind: 'integer' },
    )
  }
  /** Read U byte from VectorBuffer. */
  public ReadUByte(): number {
    return checkSdkReturn(
      this.native.ReadUByte(),
      'VectorBuffer:ReadUByte .emmylua/VectorBuffer.d.lua:89 #1',
      { kind: 'number' },
    )
  }
  /** Read bool from VectorBuffer. */
  public ReadBool(): boolean {
    return checkSdkReturn(
      this.native.ReadBool(),
      'VectorBuffer:ReadBool .emmylua/VectorBuffer.d.lua:92 #1',
      { kind: 'boolean' },
    )
  }
  /** Read float from VectorBuffer. */
  public ReadFloat(): number {
    return checkSdkReturn(
      this.native.ReadFloat(),
      'VectorBuffer:ReadFloat .emmylua/VectorBuffer.d.lua:95 #1',
      { kind: 'number' },
    )
  }
  /** Read double from VectorBuffer. */
  public ReadDouble(): number {
    return checkSdkReturn(
      this.native.ReadDouble(),
      'VectorBuffer:ReadDouble .emmylua/VectorBuffer.d.lua:98 #1',
      { kind: 'number' },
    )
  }
  /** Read integer rect from VectorBuffer. */
  public ReadIntRect(): IntRect {
    return IntRectInstance.wrap(
      checkSdkReturn(
        this.native.ReadIntRect(),
        'VectorBuffer:ReadIntRect .emmylua/VectorBuffer.d.lua:101 #1',
        { kind: 'IntRect', classes: ['IntRect'] },
      ),
    )
  }
  /** Read integer vector2 from VectorBuffer. */
  public ReadIntVector2(): IntVector2 {
    return IntVector2Instance.wrap(
      checkSdkReturn(
        this.native.ReadIntVector2(),
        'VectorBuffer:ReadIntVector2 .emmylua/VectorBuffer.d.lua:104 #1',
        { kind: 'IntVector2', classes: ['IntVector2'] },
      ),
    )
  }
  /** Read integer vector3 from VectorBuffer. */
  public ReadIntVector3(): IntVector3 {
    return IntVector3Instance.wrap(
      checkSdkReturn(
        this.native.ReadIntVector3(),
        'VectorBuffer:ReadIntVector3 .emmylua/VectorBuffer.d.lua:107 #1',
        { kind: 'IntVector3', classes: ['IntVector3'] },
      ),
    )
  }
  /** Read rect from VectorBuffer. */
  public ReadRect(): Rect {
    return RectInstance.wrap(
      checkSdkReturn(
        this.native.ReadRect(),
        'VectorBuffer:ReadRect .emmylua/VectorBuffer.d.lua:110 #1',
        { kind: 'Rect', classes: ['Rect'] },
      ),
    )
  }
  /** Read vector2 from VectorBuffer. */
  public ReadVector2(): Vector2 {
    return Vector2Instance.wrap(
      checkSdkReturn(
        this.native.ReadVector2(),
        'VectorBuffer:ReadVector2 .emmylua/VectorBuffer.d.lua:113 #1',
        { kind: 'Vector2', classes: ['Vector2'] },
      ),
    )
  }
  /** Read vector3 from VectorBuffer. */
  public ReadVector3(): Vector3 {
    return Vector3Instance.wrap(
      checkSdkReturn(
        this.native.ReadVector3(),
        'VectorBuffer:ReadVector3 .emmylua/VectorBuffer.d.lua:116 #1',
        { kind: 'Vector3', classes: ['Vector3'] },
      ),
    )
  }
  /** Read packed vector3 from VectorBuffer. */
  public ReadPackedVector3(maxAbsCoord: number): Vector3 {
    return Vector3Instance.wrap(
      checkSdkReturn(
        this.native.ReadPackedVector3(maxAbsCoord),
        'VectorBuffer:ReadPackedVector3 .emmylua/VectorBuffer.d.lua:120 #1',
        { kind: 'Vector3', classes: ['Vector3'] },
      ),
    )
  }
  /** Read vector4 from VectorBuffer. */
  public ReadVector4(): Vector4 {
    return Vector4Instance.wrap(
      checkSdkReturn(
        this.native.ReadVector4(),
        'VectorBuffer:ReadVector4 .emmylua/VectorBuffer.d.lua:123 #1',
        { kind: 'Vector4', classes: ['Vector4'] },
      ),
    )
  }
  /** Read quaternion from VectorBuffer. */
  public ReadQuaternion(): Quaternion {
    return QuaternionInstance.wrap(
      checkSdkReturn(
        this.native.ReadQuaternion(),
        'VectorBuffer:ReadQuaternion .emmylua/VectorBuffer.d.lua:126 #1',
        { kind: 'Quaternion', classes: ['Quaternion'] },
      ),
    )
  }
  /** Read packed quaternion from VectorBuffer. */
  public ReadPackedQuaternion(): Quaternion {
    return QuaternionInstance.wrap(
      checkSdkReturn(
        this.native.ReadPackedQuaternion(),
        'VectorBuffer:ReadPackedQuaternion .emmylua/VectorBuffer.d.lua:129 #1',
        { kind: 'Quaternion', classes: ['Quaternion'] },
      ),
    )
  }
  /** Read matrix3 from VectorBuffer. */
  public ReadMatrix3(): Matrix3 {
    return Matrix3Instance.wrap(
      checkSdkReturn(
        this.native.ReadMatrix3(),
        'VectorBuffer:ReadMatrix3 .emmylua/VectorBuffer.d.lua:132 #1',
        { kind: 'Matrix3', classes: ['Matrix3'] },
      ),
    )
  }
  /** Read matrix3x4 from VectorBuffer. */
  public ReadMatrix3x4(): Matrix3x4 {
    return Matrix3x4Instance.wrap(
      checkSdkReturn(
        this.native.ReadMatrix3x4(),
        'VectorBuffer:ReadMatrix3x4 .emmylua/VectorBuffer.d.lua:135 #1',
        { kind: 'Matrix3x4', classes: ['Matrix3x4'] },
      ),
    )
  }
  /** Read matrix4 from VectorBuffer. */
  public ReadMatrix4(): Matrix4 {
    return Matrix4Instance.wrap(
      checkSdkReturn(
        this.native.ReadMatrix4(),
        'VectorBuffer:ReadMatrix4 .emmylua/VectorBuffer.d.lua:138 #1',
        { kind: 'Matrix4', classes: ['Matrix4'] },
      ),
    )
  }
  /** Read color from VectorBuffer. */
  public ReadColor(): Color {
    return ColorInstance.wrap(
      checkSdkReturn(
        this.native.ReadColor(),
        'VectorBuffer:ReadColor .emmylua/VectorBuffer.d.lua:141 #1',
        { kind: 'Color', classes: ['Color'] },
      ),
    )
  }
  /** Read bounding box from VectorBuffer. */
  public ReadBoundingBox(): BoundingBox {
    return BoundingBoxInstance.wrap(
      checkSdkReturn(
        this.native.ReadBoundingBox(),
        'VectorBuffer:ReadBoundingBox .emmylua/VectorBuffer.d.lua:144 #1',
        { kind: 'BoundingBox', classes: ['BoundingBox'] },
      ),
    )
  }
  /** Read string from VectorBuffer. */
  public ReadString(): string {
    return checkSdkReturn(
      this.native.ReadString(),
      'VectorBuffer:ReadString .emmylua/VectorBuffer.d.lua:147 #1',
      { kind: 'string' },
    )
  }
  /** Read file ID from VectorBuffer. */
  public ReadFileID(): string {
    return checkSdkReturn(
      this.native.ReadFileID(),
      'VectorBuffer:ReadFileID .emmylua/VectorBuffer.d.lua:150 #1',
      { kind: 'string' },
    )
  }
  /** Read buffer from VectorBuffer. */
  public ReadBuffer(): VectorBuffer {
    return VectorBufferInstance.wrap(
      checkSdkReturn(
        this.native.ReadBuffer(),
        'VectorBuffer:ReadBuffer .emmylua/VectorBuffer.d.lua:156 #1',
        { kind: 'VectorBuffer', classes: ['VectorBuffer'] },
      ),
    )
  }
  /** Read VLE from VectorBuffer. */
  public ReadVLE(): number {
    return checkSdkReturn(
      this.native.ReadVLE(),
      'VectorBuffer:ReadVLE .emmylua/VectorBuffer.d.lua:178 #1',
      { kind: 'integer' },
    )
  }
  /** Read net ID from VectorBuffer. */
  public ReadNetID(): number {
    return checkSdkReturn(
      this.native.ReadNetID(),
      'VectorBuffer:ReadNetID .emmylua/VectorBuffer.d.lua:181 #1',
      { kind: 'integer' },
    )
  }
  /** Read line from VectorBuffer. */
  public ReadLine(): string {
    return checkSdkReturn(
      this.native.ReadLine(),
      'VectorBuffer:ReadLine .emmylua/VectorBuffer.d.lua:184 #1',
      { kind: 'string' },
    )
  }
  /** 将给定缓冲区的内容写入输出流。 */
  public Write(buffer: VectorBuffer): number {
    return checkSdkReturn(
      this.native.Write(buffer.native),
      'VectorBuffer:Write .emmylua/VectorBuffer.d.lua:188 #1',
      { kind: 'integer' },
    )
  }
  /** Write int to VectorBuffer. */
  public WriteInt(value: number): boolean {
    return checkSdkReturn(
      this.native.WriteInt(value),
      'VectorBuffer:WriteInt .emmylua/VectorBuffer.d.lua:192 #1',
      { kind: 'boolean' },
    )
  }
  /** Write int64 to VectorBuffer. */
  public WriteInt64(value: number): boolean {
    return checkSdkReturn(
      this.native.WriteInt64(value),
      'VectorBuffer:WriteInt64 .emmylua/VectorBuffer.d.lua:196 #1',
      { kind: 'boolean' },
    )
  }
  /** Write short to VectorBuffer. */
  public WriteShort(value: number): boolean {
    return checkSdkReturn(
      this.native.WriteShort(value),
      'VectorBuffer:WriteShort .emmylua/VectorBuffer.d.lua:200 #1',
      { kind: 'boolean' },
    )
  }
  /** Write byte to VectorBuffer. */
  public WriteByte(value: number): boolean {
    return checkSdkReturn(
      this.native.WriteByte(value),
      'VectorBuffer:WriteByte .emmylua/VectorBuffer.d.lua:204 #1',
      { kind: 'boolean' },
    )
  }
  /** Write U int to VectorBuffer. */
  public WriteUInt(value: number): boolean {
    return checkSdkReturn(
      this.native.WriteUInt(value),
      'VectorBuffer:WriteUInt .emmylua/VectorBuffer.d.lua:208 #1',
      { kind: 'boolean' },
    )
  }
  /** Write U int64 to VectorBuffer. */
  public WriteUInt64(value: number): boolean {
    return checkSdkReturn(
      this.native.WriteUInt64(value),
      'VectorBuffer:WriteUInt64 .emmylua/VectorBuffer.d.lua:212 #1',
      { kind: 'boolean' },
    )
  }
  /**
   * Write U short to VectorBuffer.
   * @param value - unsigned short
   */
  public WriteUShort(value: number): boolean {
    return checkSdkReturn(
      this.native.WriteUShort(value),
      'VectorBuffer:WriteUShort .emmylua/VectorBuffer.d.lua:216 #1',
      { kind: 'boolean' },
    )
  }
  /**
   * Write U byte to VectorBuffer.
   * @param value - unsigned char
   */
  public WriteUByte(value: number): boolean {
    return checkSdkReturn(
      this.native.WriteUByte(value),
      'VectorBuffer:WriteUByte .emmylua/VectorBuffer.d.lua:220 #1',
      { kind: 'boolean' },
    )
  }
  /** Write bool to VectorBuffer. */
  public WriteBool(value: boolean): boolean {
    return checkSdkReturn(
      this.native.WriteBool(value),
      'VectorBuffer:WriteBool .emmylua/VectorBuffer.d.lua:224 #1',
      { kind: 'boolean' },
    )
  }
  /** Write float to VectorBuffer. */
  public WriteFloat(value: number): boolean {
    return checkSdkReturn(
      this.native.WriteFloat(value),
      'VectorBuffer:WriteFloat .emmylua/VectorBuffer.d.lua:228 #1',
      { kind: 'boolean' },
    )
  }
  /** Write double to VectorBuffer. */
  public WriteDouble(value: number): boolean {
    return checkSdkReturn(
      this.native.WriteDouble(value),
      'VectorBuffer:WriteDouble .emmylua/VectorBuffer.d.lua:232 #1',
      { kind: 'boolean' },
    )
  }
  /** Write integer rect to VectorBuffer. */
  public WriteIntRect(value: IntRect): boolean {
    return checkSdkReturn(
      this.native.WriteIntRect(value.native),
      'VectorBuffer:WriteIntRect .emmylua/VectorBuffer.d.lua:236 #1',
      { kind: 'boolean' },
    )
  }
  /** Write integer vector2 to VectorBuffer. */
  public WriteIntVector2(value: IntVector2): boolean {
    return checkSdkReturn(
      this.native.WriteIntVector2(value.native),
      'VectorBuffer:WriteIntVector2 .emmylua/VectorBuffer.d.lua:240 #1',
      { kind: 'boolean' },
    )
  }
  /** Write integer vector3 to VectorBuffer. */
  public WriteIntVector3(value: IntVector3): boolean {
    return checkSdkReturn(
      this.native.WriteIntVector3(value.native),
      'VectorBuffer:WriteIntVector3 .emmylua/VectorBuffer.d.lua:244 #1',
      { kind: 'boolean' },
    )
  }
  /** Write rect to VectorBuffer. */
  public WriteRect(value: Rect): boolean {
    return checkSdkReturn(
      this.native.WriteRect(value.native),
      'VectorBuffer:WriteRect .emmylua/VectorBuffer.d.lua:248 #1',
      { kind: 'boolean' },
    )
  }
  /** Write vector2 to VectorBuffer. */
  public WriteVector2(value: Vector2): boolean {
    return checkSdkReturn(
      this.native.WriteVector2(value.native),
      'VectorBuffer:WriteVector2 .emmylua/VectorBuffer.d.lua:252 #1',
      { kind: 'boolean' },
    )
  }
  /** Write vector3 to VectorBuffer. */
  public WriteVector3(value: Vector3): boolean {
    return checkSdkReturn(
      this.native.WriteVector3(value.native),
      'VectorBuffer:WriteVector3 .emmylua/VectorBuffer.d.lua:256 #1',
      { kind: 'boolean' },
    )
  }
  /** Write packed vector3 to VectorBuffer. */
  public WritePackedVector3(value: Vector3, maxAbsCoord: number): boolean {
    return checkSdkReturn(
      this.native.WritePackedVector3(value.native, maxAbsCoord),
      'VectorBuffer:WritePackedVector3 .emmylua/VectorBuffer.d.lua:261 #1',
      { kind: 'boolean' },
    )
  }
  /** Write vector4 to VectorBuffer. */
  public WriteVector4(value: Vector4): boolean {
    return checkSdkReturn(
      this.native.WriteVector4(value.native),
      'VectorBuffer:WriteVector4 .emmylua/VectorBuffer.d.lua:265 #1',
      { kind: 'boolean' },
    )
  }
  /** Write quaternion to VectorBuffer. */
  public WriteQuaternion(value: Quaternion): boolean {
    return checkSdkReturn(
      this.native.WriteQuaternion(value.native),
      'VectorBuffer:WriteQuaternion .emmylua/VectorBuffer.d.lua:269 #1',
      { kind: 'boolean' },
    )
  }
  /** Write packed quaternion to VectorBuffer. */
  public WritePackedQuaternion(value: Quaternion): boolean {
    return checkSdkReturn(
      this.native.WritePackedQuaternion(value.native),
      'VectorBuffer:WritePackedQuaternion .emmylua/VectorBuffer.d.lua:273 #1',
      { kind: 'boolean' },
    )
  }
  /** Write matrix3 to VectorBuffer. */
  public WriteMatrix3(value: Matrix3): boolean {
    return checkSdkReturn(
      this.native.WriteMatrix3(value.native),
      'VectorBuffer:WriteMatrix3 .emmylua/VectorBuffer.d.lua:277 #1',
      { kind: 'boolean' },
    )
  }
  /** Write matrix3x4 to VectorBuffer. */
  public WriteMatrix3x4(value: Matrix3x4): boolean {
    return checkSdkReturn(
      this.native.WriteMatrix3x4(value.native),
      'VectorBuffer:WriteMatrix3x4 .emmylua/VectorBuffer.d.lua:281 #1',
      { kind: 'boolean' },
    )
  }
  /** Write matrix4 to VectorBuffer. */
  public WriteMatrix4(value: Matrix4): boolean {
    return checkSdkReturn(
      this.native.WriteMatrix4(value.native),
      'VectorBuffer:WriteMatrix4 .emmylua/VectorBuffer.d.lua:285 #1',
      { kind: 'boolean' },
    )
  }
  /** Write color to VectorBuffer. */
  public WriteColor(value: Color): boolean {
    return checkSdkReturn(
      this.native.WriteColor(value.native),
      'VectorBuffer:WriteColor .emmylua/VectorBuffer.d.lua:289 #1',
      { kind: 'boolean' },
    )
  }
  /** Write bounding box to VectorBuffer. */
  public WriteBoundingBox(value: BoundingBox): boolean {
    return checkSdkReturn(
      this.native.WriteBoundingBox(value.native),
      'VectorBuffer:WriteBoundingBox .emmylua/VectorBuffer.d.lua:293 #1',
      { kind: 'boolean' },
    )
  }
  /** Write string to VectorBuffer. */
  public WriteString(value: string): boolean {
    return checkSdkReturn(
      this.native.WriteString(value),
      'VectorBuffer:WriteString .emmylua/VectorBuffer.d.lua:297 #1',
      { kind: 'boolean' },
    )
  }
  /** Write file ID to VectorBuffer. */
  public WriteFileID(value: string): boolean {
    return checkSdkReturn(
      this.native.WriteFileID(value),
      'VectorBuffer:WriteFileID .emmylua/VectorBuffer.d.lua:301 #1',
      { kind: 'boolean' },
    )
  }
  /** Write buffer to VectorBuffer. */
  public WriteBuffer(buffer: VectorBuffer): boolean {
    return checkSdkReturn(
      this.native.WriteBuffer(buffer.native),
      'VectorBuffer:WriteBuffer .emmylua/VectorBuffer.d.lua:309 #1',
      { kind: 'boolean' },
    )
  }
  /** Write VLE to VectorBuffer. */
  public WriteVLE(value: number): boolean {
    return checkSdkReturn(
      this.native.WriteVLE(value),
      'VectorBuffer:WriteVLE .emmylua/VectorBuffer.d.lua:337 #1',
      { kind: 'boolean' },
    )
  }
  /** Write net ID to VectorBuffer. */
  public WriteNetID(value: number): boolean {
    return checkSdkReturn(
      this.native.WriteNetID(value),
      'VectorBuffer:WriteNetID .emmylua/VectorBuffer.d.lua:341 #1',
      { kind: 'boolean' },
    )
  }
  /** Write line to VectorBuffer. */
  public WriteLine(value: string): boolean {
    return checkSdkReturn(
      this.native.WriteLine(value),
      'VectorBuffer:WriteLine .emmylua/VectorBuffer.d.lua:345 #1',
      { kind: 'boolean' },
    )
  }
  /** Set VectorBuffer data. */
  public SetData(source: Deserializer, size: number): void {
    const [result] = this.native.SetData(source.native, size)
    checkSdkReturn(result, 'VectorBuffer:SetData .emmylua/VectorBuffer.d.lua:22 #1', {
      kind: 'nil',
    })
  }
  /** Read resource ref from VectorBuffer. */
  public ReadResourceRef(): ResourceRef {
    return ResourceRefInstance.wrap(
      checkSdkReturn(
        this.native.ReadResourceRef(),
        'VectorBuffer:ReadResourceRef .emmylua/VectorBuffer.d.lua:159 #1',
        { kind: 'ResourceRef', classes: ['ResourceRef'] },
      ),
    )
  }
  /** Read resource ref list from VectorBuffer. */
  public ReadResourceRefList(): ResourceRefList {
    return ResourceRefListInstance.wrap(
      checkSdkReturn(
        this.native.ReadResourceRefList(),
        'VectorBuffer:ReadResourceRefList .emmylua/VectorBuffer.d.lua:162 #1',
        { kind: 'ResourceRefList', classes: ['ResourceRefList'] },
      ),
    )
  }
  /** Read variant map from VectorBuffer. */
  public ReadVariantMap(): VariantMap {
    return VariantMapInstance.wrap(
      checkSdkReturn(
        this.native.ReadVariantMap(),
        'VectorBuffer:ReadVariantMap .emmylua/VectorBuffer.d.lua:175 #1',
        { kind: 'VariantMap', classes: ['VariantMap'] },
      ),
    )
  }
  /** Write resource ref to VectorBuffer. */
  public WriteResourceRef(value: ResourceRef): boolean {
    return checkSdkReturn(
      this.native.WriteResourceRef(value.native),
      'VectorBuffer:WriteResourceRef .emmylua/VectorBuffer.d.lua:313 #1',
      { kind: 'boolean' },
    )
  }
  /** Write resource ref list to VectorBuffer. */
  public WriteResourceRefList(value: ResourceRefList): boolean {
    return checkSdkReturn(
      this.native.WriteResourceRefList(value.native),
      'VectorBuffer:WriteResourceRefList .emmylua/VectorBuffer.d.lua:317 #1',
      { kind: 'boolean' },
    )
  }
  /** Write variant map to VectorBuffer. */
  public WriteVariantMap(value: VariantMap): boolean {
    return checkSdkReturn(
      this.native.WriteVariantMap(value.native),
      'VectorBuffer:WriteVariantMap .emmylua/VectorBuffer.d.lua:333 #1',
      { kind: 'boolean' },
    )
  }
  /** 用 source、size 创建 VectorBuffer。 */
  public static new(source: Deserializer, size: number): VectorBuffer
  /** 创建使用默认参数的 VectorBuffer。 */
  public static new(): VectorBuffer
  public static new(...args: [source: Deserializer, size: number] | []): VectorBuffer {
    switch (args.length) {
      case 0: {
        return VectorBufferInstance.wrap(
          checkSdkReturn(
            Raw.VectorBuffer.new(),
            'VectorBuffer.new .emmylua/VectorBuffer.d.lua:17 #1',
            { kind: 'VectorBuffer', classes: ['VectorBuffer'] },
          ),
        )
      }
      case 2: {
        const [v0, v1] = args
        return VectorBufferInstance.wrap(
          checkSdkReturn(
            Raw.VectorBuffer.new(v0.native, v1),
            'VectorBuffer.new .emmylua/VectorBuffer.d.lua:15 #1',
            { kind: 'VectorBuffer', classes: ['VectorBuffer'] },
          ),
        )
      }
    }
  }
  /** Read variant from VectorBuffer. */
  public ReadVariant(): Variant {
    return VariantInstance.wrap(
      checkSdkReturn(
        this.native.ReadVariant(),
        'VectorBuffer:ReadVariant .emmylua/VectorBuffer.d.lua:165 #1',
        { kind: 'Variant', classes: ['Variant'] },
      ),
    )
  }
  /** Read string hash from VectorBuffer. */
  public ReadStringHash(): StringHash {
    const hash = checkSdkReturn(
      this.native.ReadStringHash(),
      'VectorBuffer:ReadStringHash .emmylua/VectorBuffer.d.lua:153 #1',
      {
        kind: 'union',
        alternatives: [{ kind: 'StringHash', classes: ['StringHash'] }, { kind: 'string' }],
      },
    )
    return typeof hash === 'string' ? StringHash(hash) : StringHashInstance.wrap(hash)
  }

  /** Read variant by type from VectorBuffer. */
  public ReadVariantByType(typeValue: number): Variant {
    return VariantInstance.wrap(
      checkSdkReturn(
        this.native.ReadVariant(typeValue),
        'VectorBuffer:ReadVariant .emmylua/VectorBuffer.d.lua:169 #1',
        { kind: 'Variant', classes: ['Variant'] },
      ),
    )
  }

  /** Write string hash to VectorBuffer. */
  public WriteStringHash(value: string): boolean {
    return checkSdkReturn(
      this.native.WriteStringHash(value),
      'VectorBuffer:WriteStringHash .emmylua/VectorBuffer.d.lua:305 #1',
      { kind: 'boolean' },
    )
  }

  /** Write variant to VectorBuffer. */
  public WriteVariant(value: Variant): boolean {
    return checkSdkReturn(
      this.native.WriteVariant(value.native),
      'VectorBuffer:WriteVariant .emmylua/VectorBuffer.d.lua:321 #1',
      { kind: 'boolean' },
    )
  }

  /** Write variant data to VectorBuffer. */
  public WriteVariantData(value: Variant): boolean {
    return checkSdkReturn(
      this.native.WriteVariantData(value.native),
      'VectorBuffer:WriteVariantData .emmylua/VectorBuffer.d.lua:325 #1',
      { kind: 'boolean' },
    )
  }

  /** Read variant vector from VectorBuffer. */
  public ReadVariantVector(): ReadonlyArray<VariantInstance> {
    return checkSdkReturn(
      this.native.ReadVariantVector(),
      'VectorBuffer:ReadVariantVector .emmylua/VectorBuffer.d.lua:172 #1',
      { kind: 'array', element: { kind: 'Variant', classes: ['Variant'] } },
    ).map((value) => VariantInstance.wrap(value))
  }

  /** Write variant vector to VectorBuffer. */
  public WriteVariantVector(value: ReadonlyArray<VariantInstance>): boolean {
    return checkSdkReturn(
      this.native.WriteVariantVector(value.map((value) => value.native)),
      'VectorBuffer:WriteVariantVector .emmylua/VectorBuffer.d.lua:329 #1',
      { kind: 'boolean' },
    )
  }
}
/** 可按字节位置读写的内存缓冲区。 */
export type VectorBuffer = VectorBufferInstance

/** 用 source、size 创建 VectorBuffer。 */
export function VectorBuffer(source: Deserializer, size: number): VectorBuffer
/** 创建使用默认参数的 VectorBuffer。 */
export function VectorBuffer(): VectorBuffer
export function VectorBuffer(...values: [source: Deserializer, size: number] | []): VectorBuffer {
  switch (values.length) {
    case 0: {
      return VectorBufferInstance.wrap(
        checkSdkReturn(Raw.VectorBuffer(), 'VectorBuffer .emmylua/VectorBuffer.d.lua:7 #1', {
          kind: 'VectorBuffer',
          classes: ['VectorBuffer'],
        }),
      )
    }
    case 2: {
      const [arg0, arg1] = values
      return VectorBufferInstance.wrap(
        checkSdkReturn(
          Raw.VectorBuffer(arg0.native, arg1),
          'VectorBuffer .emmylua/VectorBuffer.d.lua:6 #1',
          { kind: 'VectorBuffer', classes: ['VectorBuffer'] },
        ),
      )
    }
  }
}

/** Return audio. */
export function GetAudio(): Audio {
  return AudioInstance.wrap(
    checkSdkReturn(Raw.GetAudio(), 'GetAudio .emmylua/Audio.d.lua:172 #1', {
      kind: 'Audio',
      classes: ['Audio'],
    }),
  )
}
/** Compress vector buffer using src. */
export function CompressVectorBuffer(src: VectorBuffer): VectorBuffer {
  return VectorBufferInstance.wrap(
    checkSdkReturn(
      Raw.CompressVectorBuffer(src.native),
      'CompressVectorBuffer .emmylua/Compression.d.lua:7 #1',
      { kind: 'VectorBuffer', classes: ['VectorBuffer'] },
    ),
  )
}
/** Decompress vector buffer using src. */
export function DecompressVectorBuffer(src: VectorBuffer): VectorBuffer {
  return VectorBufferInstance.wrap(
    checkSdkReturn(
      Raw.DecompressVectorBuffer(src.native),
      'DecompressVectorBuffer .emmylua/Compression.d.lua:11 #1',
      { kind: 'VectorBuffer', classes: ['VectorBuffer'] },
    ),
  )
}
/** Return file system. */
export function GetFileSystem(): FileSystem {
  return FileSystemInstance.wrap(
    checkSdkReturn(Raw.GetFileSystem(), 'GetFileSystem .emmylua/FileSystem.d.lua:169 #1', {
      kind: 'FileSystem',
      classes: ['FileSystem'],
    }),
  )
}
/** Return cache. */
export function GetCache(): ResourceCache {
  return ResourceCacheInstance.wrap(
    checkSdkReturn(Raw.GetCache(), 'GetCache .emmylua/ResourceCache.d.lua:137 #1', {
      kind: 'ResourceCache',
      classes: ['ResourceCache'],
    }),
  )
}

/** 资源类型名与缓存返回类型的对应表。 */
interface ResourceTypes {
  /** 以类型名 Animation 查询时返回的资源类型。 */
  readonly Animation: Animation
  /** 以类型名 AnimationSet2D 查询时返回的资源类型。 */
  readonly AnimationSet2D: AnimationSet2D
  /** 以类型名 BlendSpaceResource 查询时返回的资源类型。 */
  readonly BlendSpaceResource: BlendSpaceResource
  /** 以类型名 CPUTexture 查询时返回的资源类型。 */
  readonly CPUTexture: CPUTexture
  /** 以类型名 CascadeParticleSystem 查询时返回的资源类型。 */
  readonly CascadeParticleSystem: CascadeParticleSystem
  /** 以类型名 ColorLUT 查询时返回的资源类型。 */
  readonly ColorLUT: ColorLUT
  /** 以类型名 Font 查询时返回的资源类型。 */
  readonly Font: Font
  /** 以类型名 Image 查询时返回的资源类型。 */
  readonly Image: Image
  /** 以类型名 JSONFile 查询时返回的资源类型。 */
  readonly JSONFile: JSONFile
  /** 以类型名 Material 查询时返回的资源类型。 */
  readonly Material: Material
  /** 以类型名 Model 查询时返回的资源类型。 */
  readonly Model: Model
  /** 以类型名 ObjectAnimation 查询时返回的资源类型。 */
  readonly ObjectAnimation: ObjectAnimation
  /** 以类型名 ParticleEffect 查询时返回的资源类型。 */
  readonly ParticleEffect: ParticleEffect
  /** 以类型名 ParticleEffect2D 查询时返回的资源类型。 */
  readonly ParticleEffect2D: ParticleEffect2D
  /** 以类型名 PrefabResource 查询时返回的资源类型。 */
  readonly PrefabResource: PrefabResource
  /** 以类型名 Resource 查询时返回的资源类型。 */
  readonly Resource: Resource
  /** 以类型名 ResourceWithMetadata 查询时返回的资源类型。 */
  readonly ResourceWithMetadata: ResourceWithMetadata
  /** 以类型名 Sound 查询时返回的资源类型。 */
  readonly Sound: Sound
  /** 以类型名 Sprite2D 查询时返回的资源类型。 */
  readonly Sprite2D: Sprite2D
  /** 以类型名 SpriteSheet2D 查询时返回的资源类型。 */
  readonly SpriteSheet2D: SpriteSheet2D
  /** 以类型名 SurfaceShader 查询时返回的资源类型。 */
  readonly SurfaceShader: SurfaceShader
  /** 以类型名 SvgResource 查询时返回的资源类型。 */
  readonly SvgResource: SvgResource
  /** 以类型名 Technique 查询时返回的资源类型。 */
  readonly Technique: Technique
  /** 以类型名 Texture 查询时返回的资源类型。 */
  readonly Texture: Texture
  /** 以类型名 Texture2D 查询时返回的资源类型。 */
  readonly Texture2D: Texture2D
  /** 以类型名 Texture2DArray 查询时返回的资源类型。 */
  readonly Texture2DArray: Texture2DArray
  /** 以类型名 Texture3D 查询时返回的资源类型。 */
  readonly Texture3D: Texture3D
  /** 以类型名 TextureCube 查询时返回的资源类型。 */
  readonly TextureCube: TextureCube
  /** 以类型名 TmxFile2D 查询时返回的资源类型。 */
  readonly TmxFile2D: TmxFile2D
  /** 以类型名 ValueAnimation 查询时返回的资源类型。 */
  readonly ValueAnimation: ValueAnimation
  /** 以类型名 VideoTexture 查询时返回的资源类型。 */
  readonly VideoTexture: VideoTexture
  /** 以类型名 VoxelModel 查询时返回的资源类型。 */
  readonly VoxelModel: VoxelModel
  /** 以类型名 XMLFile 查询时返回的资源类型。 */
  readonly XMLFile: XMLFile
}
/**
 * Animation set2D，继承自 Resource。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class AnimationSet2DInstance {
  /** @internal */
  public readonly native: Raw.AnimationSet2D
  private constructor(value: Raw.AnimationSet2D) {
    this.native = value
  }
  /** @internal */
  public static wrap(value: Raw.AnimationSet2D): AnimationSet2DInstance {
    return new AnimationSet2DInstance(value)
  }
  /** The AnimationSet2D number of animations. */
  public get numAnimations(): number {
    return this.native.numAnimations
  }
  /** Return AnimationSet2D number of animations. */
  public GetNumAnimations(): number {
    return checkSdkReturn(
      this.native.GetNumAnimations(),
      'AnimationSet2D:GetNumAnimations .emmylua/AnimationSet2D.d.lua:9 #1',
      { kind: 'integer' },
    )
  }
  /** Return AnimationSet2D animation. */
  public GetAnimation(index: number): string {
    return checkSdkReturn(
      this.native.GetAnimation(index),
      'AnimationSet2D:GetAnimation .emmylua/AnimationSet2D.d.lua:13 #1',
      { kind: 'string' },
    )
  }
}
/** 以 AnimationSet2DInstance 访问 AnimationSet2D 的属性和实例方法。 */
export type AnimationSet2D = AnimationSet2DInstance

/**
 * Blend space resource，继承自 Resource。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class BlendSpaceResourceInstance {
  /** @internal */
  public readonly native: Raw.BlendSpaceResource
  private constructor(value: Raw.BlendSpaceResource) {
    this.native = value
  }
  /** @internal */
  public static wrap(value: Raw.BlendSpaceResource): BlendSpaceResourceInstance {
    return new BlendSpaceResourceInstance(value)
  }
  /** Return BlendSpaceResource blend space. */
  public GetBlendSpace(): BlendSpaceBase {
    return BlendSpaceBaseInstance.wrap(
      checkSdkReturn(
        this.native.GetBlendSpace(),
        'BlendSpaceResource:GetBlendSpace .emmylua/BlendSpace.d.lua:33 #1',
        { kind: 'BlendSpaceBase', classes: ['BlendSpaceBase', 'BlendSpace1D', 'BlendSpace2D'] },
      ),
    )
  }
}
/** 以 BlendSpaceResourceInstance 访问 BlendSpaceResource 的属性和实例方法。 */
export type BlendSpaceResource = BlendSpaceResourceInstance

/**
 * CPU texture，继承自 Resource。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class CPUTextureInstance {
  /** @internal */
  public readonly native: Raw.CPUTexture
  private constructor(value: Raw.CPUTexture) {
    this.native = value
  }
  /** @internal */
  public static wrap(value: Raw.CPUTexture): CPUTextureInstance {
    return new CPUTextureInstance(value)
  }
  /** The CPUTexture format. */
  public get format(): number {
    return this.native.format
  }
  /** 宽度。 */
  public get width(): number {
    return this.native.width
  }
  /** 高度。 */
  public get height(): number {
    return this.native.height
  }
  /** The CPUTexture number of mips. */
  public get numMips(): number {
    return this.native.numMips
  }
  /**
   * Return the format of the stored pixels. After a readback this is the GPU storage format, which is BGRA8
   * when the GPU does not support the texture's format.
   */
  public GetFormat(): number {
    return checkSdkReturn(
      this.native.GetFormat(),
      'CPUTexture:GetFormat .emmylua/CPUTexture.d.lua:14 #1',
      { kind: 'integer' },
    )
  }
  /** Return the pixel width of mip zero. */
  public GetWidth(): number {
    return checkSdkReturn(
      this.native.GetWidth(),
      'CPUTexture:GetWidth .emmylua/CPUTexture.d.lua:18 #1',
      { kind: 'integer' },
    )
  }
  /** Return the pixel height of mip zero. */
  public GetHeight(): number {
    return checkSdkReturn(
      this.native.GetHeight(),
      'CPUTexture:GetHeight .emmylua/CPUTexture.d.lua:22 #1',
      { kind: 'integer' },
    )
  }
  /** Return the number of stored mip levels. */
  public GetNumMips(): number {
    return checkSdkReturn(
      this.native.GetNumMips(),
      'CPUTexture:GetNumMips .emmylua/CPUTexture.d.lua:26 #1',
      { kind: 'integer' },
    )
  }
  /**
   * Save R32F/RGBA16F/RGBA32F bits as NPY (height, width, channels), without conversion or row flipping.
   * Return false for unsupported layout, format, mip or file write failure. Call during the readback callback.
   */
  public SaveNPY(filePath: string, ...options: [level?: number]): boolean {
    return checkSdkReturn(
      this.native.SaveNPY(filePath, ...options),
      'CPUTexture:SaveNPY .emmylua/CPUTexture.d.lua:33 #1',
      { kind: 'boolean' },
    )
  }
}
/** 以 CPUTextureInstance 访问 CPUTexture 的属性和实例方法。 */
export type CPUTexture = CPUTextureInstance

/**
 * Cascade particle system resource，用于访问引擎资源数据。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class CascadeParticleSystemResource {
  /** @internal */
  public readonly native: Raw.CascadeParticleSystem
  private constructor(value: Raw.CascadeParticleSystem) {
    this.native = value
  }
  /** @internal */
  public static wrap(value: Raw.CascadeParticleSystem): CascadeParticleSystemResource {
    return new CascadeParticleSystemResource(value)
  }
  /** Return CascadeParticleSystemResource number of emitters. */
  public GetNumEmitters(): number {
    return checkSdkReturn(
      this.native.GetNumEmitters(),
      'CascadeParticleSystem:GetNumEmitters .emmylua/CascadeParticleSystem.d.lua:8 #1',
      { kind: 'integer' },
    )
  }
}
/** 以 CascadeParticleSystemResource 访问 CascadeParticleSystem 的属性和实例方法。 */
export type CascadeParticleSystem = CascadeParticleSystemResource

/**
 * Color LUT，继承自 Resource。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class ColorLUTInstance {
  /** @internal */
  public readonly native: Raw.ColorLUT
  private constructor(value: Raw.ColorLUT) {
    this.native = value
  }
  /** @internal */
  public static wrap(value: Raw.ColorLUT): ColorLUTInstance {
    return new ColorLUTInstance(value)
  }
  /** The ColorLUT texture3D. */
  public get texture3D(): Texture3D {
    return Texture3DInstance.wrap(this.native.texture3D)
  }
  /** The ColorLUT texture2D strip. */
  public get texture2DStrip(): Texture2D {
    return Texture2DInstance.wrap(this.native.texture2DStrip)
  }
  /** 尺寸或大小。 */
  public get size(): number {
    return this.native.size
  }
  /** The ColorLUT format. */
  public get format(): number {
    return this.native.format
  }
  /** The ColorLUT title. */
  public get title(): string {
    return this.native.title
  }
  /** Return ColorLUT texture3D. */
  public GetTexture3D(): Texture3D {
    return Texture3DInstance.wrap(
      checkSdkReturn(
        this.native.GetTexture3D(),
        'ColorLUT:GetTexture3D .emmylua/ColorLUT.d.lua:21 #1',
        { kind: 'Texture3D', classes: ['Texture3D'] },
      ),
    )
  }
  /** Return ColorLUT texture2D strip. */
  public GetTexture2DStrip(): Texture2D {
    return Texture2DInstance.wrap(
      checkSdkReturn(
        this.native.GetTexture2DStrip(),
        'ColorLUT:GetTexture2DStrip .emmylua/ColorLUT.d.lua:24 #1',
        { kind: 'Texture2D', classes: ['Texture2D', 'VideoTexture'] },
      ),
    )
  }
  /** 返回当前大小。 */
  public GetSize(): number {
    return checkSdkReturn(this.native.GetSize(), 'ColorLUT:GetSize .emmylua/ColorLUT.d.lua:27 #1', {
      kind: 'integer',
    })
  }
  /** Return ColorLUT format. */
  public GetFormat(): number {
    return checkSdkReturn(
      this.native.GetFormat(),
      'ColorLUT:GetFormat .emmylua/ColorLUT.d.lua:30 #1',
      { kind: 'integer' },
    )
  }
  /** Return ColorLUT title. */
  public GetTitle(): string {
    return checkSdkReturn(
      this.native.GetTitle(),
      'ColorLUT:GetTitle .emmylua/ColorLUT.d.lua:33 #1',
      { kind: 'string' },
    )
  }
  /** Sample ColorLUT CPU. */
  public SampleCPU(input: Color): Color {
    return ColorInstance.wrap(
      checkSdkReturn(
        this.native.SampleCPU(input.native),
        'ColorLUT:SampleCPU .emmylua/ColorLUT.d.lua:37 #1',
        { kind: 'Color', classes: ['Color'] },
      ),
    )
  }
}
/** 以 ColorLUTInstance 访问 ColorLUT 的属性和实例方法。 */
export type ColorLUT = ColorLUTInstance

/**
 * Font，继承自 Resource。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class FontInstance {
  /** @internal */
  public readonly native: Raw.Font
  private constructor(value: Raw.Font) {
    this.native = value
  }
  /** @internal */
  public static wrap(value: Raw.Font): FontInstance {
    return new FontInstance(value)
  }
  /** The Font absolute glyph offset. */
  public get absoluteGlyphOffset(): IntVector2 {
    return IntVector2Instance.wrap(this.native.absoluteGlyphOffset)
  }
  /** Set the Font absolute glyph offset. */
  public set absoluteGlyphOffset(value: IntVector2) {
    this.native.absoluteGlyphOffset = value.native
  }
  /** The Font scaled glyph offset. */
  public get scaledGlyphOffset(): Vector2 {
    return Vector2Instance.wrap(this.native.scaledGlyphOffset)
  }
  /** Set the Font scaled glyph offset. */
  public set scaledGlyphOffset(value: Vector2) {
    this.native.scaledGlyphOffset = value.native
  }
  /** The Font font type. */
  public get fontType(): number {
    return this.native.fontType
  }
  /** Set Font absolute glyph offset. */
  public SetAbsoluteGlyphOffset(offset: IntVector2): void {
    const [result] = this.native.SetAbsoluteGlyphOffset(offset.native)
    checkSdkReturn(result, 'Font:SetAbsoluteGlyphOffset .emmylua/Font.d.lua:24 #1', { kind: 'nil' })
  }
  /** Set Font scaled glyph offset. */
  public SetScaledGlyphOffset(offset: Vector2): void {
    const [result] = this.native.SetScaledGlyphOffset(offset.native)
    checkSdkReturn(result, 'Font:SetScaledGlyphOffset .emmylua/Font.d.lua:28 #1', { kind: 'nil' })
  }
  /** Return Font absolute glyph offset. */
  public GetAbsoluteGlyphOffset(): IntVector2 {
    return IntVector2Instance.wrap(
      checkSdkReturn(
        this.native.GetAbsoluteGlyphOffset(),
        'Font:GetAbsoluteGlyphOffset .emmylua/Font.d.lua:31 #1',
        { kind: 'IntVector2', classes: ['IntVector2'] },
      ),
    )
  }
  /** Return Font scaled glyph offset. */
  public GetScaledGlyphOffset(): Vector2 {
    return Vector2Instance.wrap(
      checkSdkReturn(
        this.native.GetScaledGlyphOffset(),
        'Font:GetScaledGlyphOffset .emmylua/Font.d.lua:34 #1',
        { kind: 'Vector2', classes: ['Vector2'] },
      ),
    )
  }
  /** Return Font total glyph offset. */
  public GetTotalGlyphOffset(pointSize: number): IntVector2 {
    return IntVector2Instance.wrap(
      checkSdkReturn(
        this.native.GetTotalGlyphOffset(pointSize),
        'Font:GetTotalGlyphOffset .emmylua/Font.d.lua:38 #1',
        { kind: 'IntVector2', classes: ['IntVector2'] },
      ),
    )
  }
  /** Return Font font type. */
  public GetFontType(): number {
    return checkSdkReturn(this.native.GetFontType(), 'Font:GetFontType .emmylua/Font.d.lua:41 #1', {
      kind: 'integer',
    })
  }
  /** Check whether Font is SDF font. */
  public IsSDFFont(): boolean {
    return checkSdkReturn(this.native.IsSDFFont(), 'Font:IsSDFFont .emmylua/Font.d.lua:44 #1', {
      kind: 'boolean',
    })
  }
}
/** 以 FontInstance 访问 Font 的属性和实例方法。 */
export type Font = FontInstance

/**
 * Object animation，继承自 Resource。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class ObjectAnimationInstance {
  /** @internal */
  public readonly native: Raw.ObjectAnimation
  private constructor(value: Raw.ObjectAnimation) {
    this.native = value
  }
  /** @internal */
  public static wrap(value: Raw.ObjectAnimation): ObjectAnimationInstance {
    return new ObjectAnimationInstance(value)
  }
  /** Add ObjectAnimation attribute animation. */
  public AddAttributeAnimation(
    name: string,
    attributeAnimation: ValueAnimation,
    ...options: [wrapMode?: number, speed?: number]
  ): void {
    const [result] = this.native.AddAttributeAnimation(name, attributeAnimation.native, ...options)
    checkSdkReturn(
      result,
      'ObjectAnimation:AddAttributeAnimation .emmylua/ObjectAnimation.d.lua:26 #1',
      { kind: 'nil' },
    )
  }
  /** Remove ObjectAnimation attribute animation. */
  public RemoveAttributeAnimation(name: string): void {
    const [result] = this.native.RemoveAttributeAnimation(name)
    checkSdkReturn(
      result,
      'ObjectAnimation:RemoveAttributeAnimation .emmylua/ObjectAnimation.d.lua:30 #1',
      { kind: 'nil' },
    )
  }
  /** Return ObjectAnimation attribute animation. */
  public GetAttributeAnimation(name: string): ValueAnimation {
    return ValueAnimationInstance.wrap(
      checkSdkReturn(
        this.native.GetAttributeAnimation(name),
        'ObjectAnimation:GetAttributeAnimation .emmylua/ObjectAnimation.d.lua:38 #1',
        { kind: 'ValueAnimation', classes: ['ValueAnimation'] },
      ),
    )
  }
  /** Return ObjectAnimation attribute animation wrap mode. */
  public GetAttributeAnimationWrapMode(name: string): number {
    return checkSdkReturn(
      this.native.GetAttributeAnimationWrapMode(name),
      'ObjectAnimation:GetAttributeAnimationWrapMode .emmylua/ObjectAnimation.d.lua:42 #1',
      { kind: 'integer' },
    )
  }
  /** Return ObjectAnimation attribute animation speed. */
  public GetAttributeAnimationSpeed(name: string): number {
    return checkSdkReturn(
      this.native.GetAttributeAnimationSpeed(name),
      'ObjectAnimation:GetAttributeAnimationSpeed .emmylua/ObjectAnimation.d.lua:46 #1',
      { kind: 'number' },
    )
  }
  /** 创建使用默认参数的 ObjectAnimation。 */
  public static new(): ObjectAnimation {
    return ObjectAnimationInstance.wrap(
      checkSdkReturn(
        Raw.ObjectAnimation.new(),
        'ObjectAnimation.new .emmylua/ObjectAnimation.d.lua:19 #1',
        { kind: 'ObjectAnimation', classes: ['ObjectAnimation'] },
      ),
    )
  }
  /** Remove ObjectAnimation attribute animation by value animation. */
  public RemoveAttributeAnimationByValueAnimation(attributeAnimation: ValueAnimation): void {
    const [result] = this.native.RemoveAttributeAnimation(attributeAnimation.native)
    checkSdkReturn(
      result,
      'ObjectAnimation:RemoveAttributeAnimation .emmylua/ObjectAnimation.d.lua:34 #1',
      { kind: 'nil' },
    )
  }
}
/** 以 ObjectAnimationInstance 访问 ObjectAnimation 的属性和实例方法。 */
export type ObjectAnimation = ObjectAnimationInstance
/** 创建使用默认参数的 ObjectAnimation。 */
export function ObjectAnimation(): ObjectAnimation {
  return ObjectAnimationInstance.wrap(
    checkSdkReturn(Raw.ObjectAnimation(), 'ObjectAnimation .emmylua/ObjectAnimation.d.lua:16 #1', {
      kind: 'ObjectAnimation',
      classes: ['ObjectAnimation'],
    }),
  )
}

/**
 * Particle effect，继承自 Resource。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class ParticleEffectInstance {
  /** @internal */
  public readonly native: Raw.ParticleEffect
  private constructor(value: Raw.ParticleEffect) {
    this.native = value
  }
  /** @internal */
  public static wrap(value: Raw.ParticleEffect): ParticleEffectInstance {
    return new ParticleEffectInstance(value)
  }
  /** The ParticleEffect material. */
  public get material(): Material {
    return MaterialInstance.wrap(this.native.material)
  }
  /** Set the ParticleEffect material. */
  public set material(value: Material) {
    this.native.material = value.native
  }
  /** The ParticleEffect number of particles. */
  public get numParticles(): number {
    return this.native.numParticles
  }
  /** Set the ParticleEffect number of particles. */
  public set numParticles(value: number) {
    this.native.numParticles = value
  }
  /** 是否在不可见时继续更新。 */
  public get updateInvisible(): boolean {
    return this.native.updateInvisible
  }
  /** Enable or disable update invisible for ParticleEffect. */
  public set updateInvisible(value: boolean) {
    this.native.updateInvisible = value
  }
  /** 是否使用相对坐标。 */
  public get relative(): boolean {
    return this.native.relative
  }
  /** Enable or disable relative for ParticleEffect. */
  public set relative(value: boolean) {
    this.native.relative = value
  }
  /** 是否应用缩放。 */
  public get scaled(): boolean {
    return this.native.scaled
  }
  /** Enable or disable scaled for ParticleEffect. */
  public set scaled(value: boolean) {
    this.native.scaled = value
  }
  /** 是否经过排序。 */
  public get sorted(): boolean {
    return this.native.sorted
  }
  /** Enable or disable sorted for ParticleEffect. */
  public set sorted(value: boolean) {
    this.native.sorted = value
  }
  /** 是否保持固定屏幕尺寸。 */
  public get fixedScreenSize(): boolean {
    return this.native.fixedScreenSize
  }
  /** Enable or disable fixed screen size for ParticleEffect. */
  public set fixedScreenSize(value: boolean) {
    this.native.fixedScreenSize = value
  }
  /** The ParticleEffect animation lod bias. */
  public get animationLodBias(): number {
    return this.native.animationLodBias
  }
  /** Set the ParticleEffect animation lod bias. */
  public set animationLodBias(value: number) {
    this.native.animationLodBias = value
  }
  /** The ParticleEffect emitter type. */
  public get emitterType(): number {
    return this.native.emitterType
  }
  /** Set the ParticleEffect emitter type. */
  public set emitterType(value: number) {
    this.native.emitterType = value
  }
  /** The ParticleEffect emitter size. */
  public get emitterSize(): Vector3 {
    return Vector3Instance.wrap(this.native.emitterSize)
  }
  /** Set the ParticleEffect emitter size. */
  public set emitterSize(value: Vector3) {
    this.native.emitterSize = value.native
  }
  /** The ParticleEffect minimum direction. */
  public get minDirection(): Vector3 {
    return Vector3Instance.wrap(this.native.minDirection)
  }
  /** Set the ParticleEffect minimum direction. */
  public set minDirection(value: Vector3) {
    this.native.minDirection = value.native
  }
  /** The ParticleEffect maximum direction. */
  public get maxDirection(): Vector3 {
    return Vector3Instance.wrap(this.native.maxDirection)
  }
  /** Set the ParticleEffect maximum direction. */
  public set maxDirection(value: Vector3) {
    this.native.maxDirection = value.native
  }
  /** The ParticleEffect constant force. */
  public get constantForce(): Vector3 {
    return Vector3Instance.wrap(this.native.constantForce)
  }
  /** Set the ParticleEffect constant force. */
  public set constantForce(value: Vector3) {
    this.native.constantForce = value.native
  }
  /** The ParticleEffect damping force. */
  public get dampingForce(): number {
    return this.native.dampingForce
  }
  /** Set the ParticleEffect damping force. */
  public set dampingForce(value: number) {
    this.native.dampingForce = value
  }
  /** The ParticleEffect active time. */
  public get activeTime(): number {
    return this.native.activeTime
  }
  /** Set the ParticleEffect active time. */
  public set activeTime(value: number) {
    this.native.activeTime = value
  }
  /** The ParticleEffect inactive time. */
  public get inactiveTime(): number {
    return this.native.inactiveTime
  }
  /** Set the ParticleEffect inactive time. */
  public set inactiveTime(value: number) {
    this.native.inactiveTime = value
  }
  /** The ParticleEffect minimum emission rate. */
  public get minEmissionRate(): number {
    return this.native.minEmissionRate
  }
  /** Set the ParticleEffect minimum emission rate. */
  public set minEmissionRate(value: number) {
    this.native.minEmissionRate = value
  }
  /** The ParticleEffect maximum emission rate. */
  public get maxEmissionRate(): number {
    return this.native.maxEmissionRate
  }
  /** Set the ParticleEffect maximum emission rate. */
  public set maxEmissionRate(value: number) {
    this.native.maxEmissionRate = value
  }
  /** The ParticleEffect minimum particle size. */
  public get minParticleSize(): Vector2 {
    return Vector2Instance.wrap(this.native.minParticleSize)
  }
  /** Set the ParticleEffect minimum particle size. */
  public set minParticleSize(value: Vector2) {
    this.native.minParticleSize = value.native
  }
  /** The ParticleEffect maximum particle size. */
  public get maxParticleSize(): Vector2 {
    return Vector2Instance.wrap(this.native.maxParticleSize)
  }
  /** Set the ParticleEffect maximum particle size. */
  public set maxParticleSize(value: Vector2) {
    this.native.maxParticleSize = value.native
  }
  /** The ParticleEffect minimum time to live. */
  public get minTimeToLive(): number {
    return this.native.minTimeToLive
  }
  /** Set the ParticleEffect minimum time to live. */
  public set minTimeToLive(value: number) {
    this.native.minTimeToLive = value
  }
  /** The ParticleEffect maximum time to live. */
  public get maxTimeToLive(): number {
    return this.native.maxTimeToLive
  }
  /** Set the ParticleEffect maximum time to live. */
  public set maxTimeToLive(value: number) {
    this.native.maxTimeToLive = value
  }
  /** The ParticleEffect minimum velocity. */
  public get minVelocity(): number {
    return this.native.minVelocity
  }
  /** Set the ParticleEffect minimum velocity. */
  public set minVelocity(value: number) {
    this.native.minVelocity = value
  }
  /** The ParticleEffect maximum velocity. */
  public get maxVelocity(): number {
    return this.native.maxVelocity
  }
  /** Set the ParticleEffect maximum velocity. */
  public set maxVelocity(value: number) {
    this.native.maxVelocity = value
  }
  /** The ParticleEffect minimum rotation. */
  public get minRotation(): number {
    return this.native.minRotation
  }
  /** Set the ParticleEffect minimum rotation. */
  public set minRotation(value: number) {
    this.native.minRotation = value
  }
  /** The ParticleEffect maximum rotation. */
  public get maxRotation(): number {
    return this.native.maxRotation
  }
  /** Set the ParticleEffect maximum rotation. */
  public set maxRotation(value: number) {
    this.native.maxRotation = value
  }
  /** The ParticleEffect minimum rotation speed. */
  public get minRotationSpeed(): number {
    return this.native.minRotationSpeed
  }
  /** Set the ParticleEffect minimum rotation speed. */
  public set minRotationSpeed(value: number) {
    this.native.minRotationSpeed = value
  }
  /** The ParticleEffect maximum rotation speed. */
  public get maxRotationSpeed(): number {
    return this.native.maxRotationSpeed
  }
  /** Set the ParticleEffect maximum rotation speed. */
  public set maxRotationSpeed(value: number) {
    this.native.maxRotationSpeed = value
  }
  /** The ParticleEffect size add. */
  public get sizeAdd(): number {
    return this.native.sizeAdd
  }
  /** Set the ParticleEffect size add. */
  public set sizeAdd(value: number) {
    this.native.sizeAdd = value
  }
  /** The ParticleEffect size mul. */
  public get sizeMul(): number {
    return this.native.sizeMul
  }
  /** Set the ParticleEffect size mul. */
  public set sizeMul(value: number) {
    this.native.sizeMul = value
  }
  /** The ParticleEffect number of color frames. */
  public get numColorFrames(): number {
    return this.native.numColorFrames
  }
  /** Set the ParticleEffect number of color frames. */
  public set numColorFrames(value: number) {
    this.native.numColorFrames = value
  }
  /** The ParticleEffect number of texture frames. */
  public get numTextureFrames(): number {
    return this.native.numTextureFrames
  }
  /** Set the ParticleEffect number of texture frames. */
  public set numTextureFrames(value: number) {
    this.native.numTextureFrames = value
  }
  /** 指定绘制时使用的材质。 */
  public SetMaterial(material: Material): void {
    const [result] = this.native.SetMaterial(material.native)
    checkSdkReturn(result, 'ParticleEffect:SetMaterial .emmylua/ParticleEffect.d.lua:84 #1', {
      kind: 'nil',
    })
  }
  /** Set ParticleEffect number of particles. */
  public SetNumParticles(num: number): void {
    const [result] = this.native.SetNumParticles(num)
    checkSdkReturn(result, 'ParticleEffect:SetNumParticles .emmylua/ParticleEffect.d.lua:88 #1', {
      kind: 'nil',
    })
  }
  /** Set ParticleEffect update invisible. */
  public SetUpdateInvisible(enable: boolean): void {
    const [result] = this.native.SetUpdateInvisible(enable)
    checkSdkReturn(
      result,
      'ParticleEffect:SetUpdateInvisible .emmylua/ParticleEffect.d.lua:92 #1',
      { kind: 'nil' },
    )
  }
  /** Set ParticleEffect relative. */
  public SetRelative(enable: boolean): void {
    const [result] = this.native.SetRelative(enable)
    checkSdkReturn(result, 'ParticleEffect:SetRelative .emmylua/ParticleEffect.d.lua:96 #1', {
      kind: 'nil',
    })
  }
  /** Set ParticleEffect scaled. */
  public SetScaled(enable: boolean): void {
    const [result] = this.native.SetScaled(enable)
    checkSdkReturn(result, 'ParticleEffect:SetScaled .emmylua/ParticleEffect.d.lua:100 #1', {
      kind: 'nil',
    })
  }
  /** Set ParticleEffect sorted. */
  public SetSorted(enable: boolean): void {
    const [result] = this.native.SetSorted(enable)
    checkSdkReturn(result, 'ParticleEffect:SetSorted .emmylua/ParticleEffect.d.lua:104 #1', {
      kind: 'nil',
    })
  }
  /** Set ParticleEffect fixed screen size. */
  public SetFixedScreenSize(enable: boolean): void {
    const [result] = this.native.SetFixedScreenSize(enable)
    checkSdkReturn(
      result,
      'ParticleEffect:SetFixedScreenSize .emmylua/ParticleEffect.d.lua:108 #1',
      { kind: 'nil' },
    )
  }
  /** Set ParticleEffect animation lod bias. */
  public SetAnimationLodBias(lodBias: number): void {
    const [result] = this.native.SetAnimationLodBias(lodBias)
    checkSdkReturn(
      result,
      'ParticleEffect:SetAnimationLodBias .emmylua/ParticleEffect.d.lua:112 #1',
      { kind: 'nil' },
    )
  }
  /** Set ParticleEffect emitter type. */
  public SetEmitterType(typeValue: number): void {
    const [result] = this.native.SetEmitterType(typeValue)
    checkSdkReturn(result, 'ParticleEffect:SetEmitterType .emmylua/ParticleEffect.d.lua:116 #1', {
      kind: 'nil',
    })
  }
  /** Set ParticleEffect emitter size. */
  public SetEmitterSize(size: Vector3): void {
    const [result] = this.native.SetEmitterSize(size.native)
    checkSdkReturn(result, 'ParticleEffect:SetEmitterSize .emmylua/ParticleEffect.d.lua:120 #1', {
      kind: 'nil',
    })
  }
  /** Set ParticleEffect minimum direction. */
  public SetMinDirection(direction: Vector3): void {
    const [result] = this.native.SetMinDirection(direction.native)
    checkSdkReturn(result, 'ParticleEffect:SetMinDirection .emmylua/ParticleEffect.d.lua:124 #1', {
      kind: 'nil',
    })
  }
  /** Set ParticleEffect maximum direction. */
  public SetMaxDirection(direction: Vector3): void {
    const [result] = this.native.SetMaxDirection(direction.native)
    checkSdkReturn(result, 'ParticleEffect:SetMaxDirection .emmylua/ParticleEffect.d.lua:128 #1', {
      kind: 'nil',
    })
  }
  /** Set ParticleEffect constant force. */
  public SetConstantForce(force: Vector3): void {
    const [result] = this.native.SetConstantForce(force.native)
    checkSdkReturn(result, 'ParticleEffect:SetConstantForce .emmylua/ParticleEffect.d.lua:132 #1', {
      kind: 'nil',
    })
  }
  /** Set ParticleEffect damping force. */
  public SetDampingForce(force: number): void {
    const [result] = this.native.SetDampingForce(force)
    checkSdkReturn(result, 'ParticleEffect:SetDampingForce .emmylua/ParticleEffect.d.lua:136 #1', {
      kind: 'nil',
    })
  }
  /** Set ParticleEffect active time. */
  public SetActiveTime(time: number): void {
    const [result] = this.native.SetActiveTime(time)
    checkSdkReturn(result, 'ParticleEffect:SetActiveTime .emmylua/ParticleEffect.d.lua:140 #1', {
      kind: 'nil',
    })
  }
  /** Set ParticleEffect inactive time. */
  public SetInactiveTime(time: number): void {
    const [result] = this.native.SetInactiveTime(time)
    checkSdkReturn(result, 'ParticleEffect:SetInactiveTime .emmylua/ParticleEffect.d.lua:144 #1', {
      kind: 'nil',
    })
  }
  /** Set ParticleEffect minimum emission rate. */
  public SetMinEmissionRate(rate: number): void {
    const [result] = this.native.SetMinEmissionRate(rate)
    checkSdkReturn(
      result,
      'ParticleEffect:SetMinEmissionRate .emmylua/ParticleEffect.d.lua:148 #1',
      { kind: 'nil' },
    )
  }
  /** Set ParticleEffect maximum emission rate. */
  public SetMaxEmissionRate(rate: number): void {
    const [result] = this.native.SetMaxEmissionRate(rate)
    checkSdkReturn(
      result,
      'ParticleEffect:SetMaxEmissionRate .emmylua/ParticleEffect.d.lua:152 #1',
      { kind: 'nil' },
    )
  }
  /** Set ParticleEffect minimum particle size. */
  public SetMinParticleSize(size: Vector2): void {
    const [result] = this.native.SetMinParticleSize(size.native)
    checkSdkReturn(
      result,
      'ParticleEffect:SetMinParticleSize .emmylua/ParticleEffect.d.lua:156 #1',
      { kind: 'nil' },
    )
  }
  /** Set ParticleEffect maximum particle size. */
  public SetMaxParticleSize(size: Vector2): void {
    const [result] = this.native.SetMaxParticleSize(size.native)
    checkSdkReturn(
      result,
      'ParticleEffect:SetMaxParticleSize .emmylua/ParticleEffect.d.lua:160 #1',
      { kind: 'nil' },
    )
  }
  /** Set ParticleEffect minimum time to live. */
  public SetMinTimeToLive(time: number): void {
    const [result] = this.native.SetMinTimeToLive(time)
    checkSdkReturn(result, 'ParticleEffect:SetMinTimeToLive .emmylua/ParticleEffect.d.lua:164 #1', {
      kind: 'nil',
    })
  }
  /** Set ParticleEffect maximum time to live. */
  public SetMaxTimeToLive(time: number): void {
    const [result] = this.native.SetMaxTimeToLive(time)
    checkSdkReturn(result, 'ParticleEffect:SetMaxTimeToLive .emmylua/ParticleEffect.d.lua:168 #1', {
      kind: 'nil',
    })
  }
  /** Set ParticleEffect minimum velocity. */
  public SetMinVelocity(velocity: number): void {
    const [result] = this.native.SetMinVelocity(velocity)
    checkSdkReturn(result, 'ParticleEffect:SetMinVelocity .emmylua/ParticleEffect.d.lua:172 #1', {
      kind: 'nil',
    })
  }
  /** Set ParticleEffect maximum velocity. */
  public SetMaxVelocity(velocity: number): void {
    const [result] = this.native.SetMaxVelocity(velocity)
    checkSdkReturn(result, 'ParticleEffect:SetMaxVelocity .emmylua/ParticleEffect.d.lua:176 #1', {
      kind: 'nil',
    })
  }
  /** Set ParticleEffect minimum rotation. */
  public SetMinRotation(rotation: number): void {
    const [result] = this.native.SetMinRotation(rotation)
    checkSdkReturn(result, 'ParticleEffect:SetMinRotation .emmylua/ParticleEffect.d.lua:180 #1', {
      kind: 'nil',
    })
  }
  /** Set ParticleEffect maximum rotation. */
  public SetMaxRotation(rotation: number): void {
    const [result] = this.native.SetMaxRotation(rotation)
    checkSdkReturn(result, 'ParticleEffect:SetMaxRotation .emmylua/ParticleEffect.d.lua:184 #1', {
      kind: 'nil',
    })
  }
  /** Set ParticleEffect minimum rotation speed. */
  public SetMinRotationSpeed(speed: number): void {
    const [result] = this.native.SetMinRotationSpeed(speed)
    checkSdkReturn(
      result,
      'ParticleEffect:SetMinRotationSpeed .emmylua/ParticleEffect.d.lua:188 #1',
      { kind: 'nil' },
    )
  }
  /** Set ParticleEffect maximum rotation speed. */
  public SetMaxRotationSpeed(speed: number): void {
    const [result] = this.native.SetMaxRotationSpeed(speed)
    checkSdkReturn(
      result,
      'ParticleEffect:SetMaxRotationSpeed .emmylua/ParticleEffect.d.lua:192 #1',
      { kind: 'nil' },
    )
  }
  /** Set ParticleEffect size add. */
  public SetSizeAdd(sizeAdd: number): void {
    const [result] = this.native.SetSizeAdd(sizeAdd)
    checkSdkReturn(result, 'ParticleEffect:SetSizeAdd .emmylua/ParticleEffect.d.lua:196 #1', {
      kind: 'nil',
    })
  }
  /** Set ParticleEffect size mul. */
  public SetSizeMul(sizeMul: number): void {
    const [result] = this.native.SetSizeMul(sizeMul)
    checkSdkReturn(result, 'ParticleEffect:SetSizeMul .emmylua/ParticleEffect.d.lua:200 #1', {
      kind: 'nil',
    })
  }
  /** Add ParticleEffect color time. */
  public AddColorTime(color: Color, time: number): void {
    const [result] = this.native.AddColorTime(color.native, time)
    checkSdkReturn(result, 'ParticleEffect:AddColorTime .emmylua/ParticleEffect.d.lua:205 #1', {
      kind: 'nil',
    })
  }
  /** Add ParticleEffect color frame. */
  public AddColorFrame(colorFrame: ColorFrame): void {
    const [result] = this.native.AddColorFrame(colorFrame.native)
    checkSdkReturn(result, 'ParticleEffect:AddColorFrame .emmylua/ParticleEffect.d.lua:209 #1', {
      kind: 'nil',
    })
  }
  /** Remove ParticleEffect color frame. */
  public RemoveColorFrame(index: number): void {
    const [result] = this.native.RemoveColorFrame(index)
    checkSdkReturn(result, 'ParticleEffect:RemoveColorFrame .emmylua/ParticleEffect.d.lua:213 #1', {
      kind: 'nil',
    })
  }
  /** Set ParticleEffect color frame. */
  public SetColorFrame(index: number, colorFrame: ColorFrame): void {
    const [result] = this.native.SetColorFrame(index, colorFrame.native)
    checkSdkReturn(result, 'ParticleEffect:SetColorFrame .emmylua/ParticleEffect.d.lua:218 #1', {
      kind: 'nil',
    })
  }
  /** Set ParticleEffect number of color frames. */
  public SetNumColorFrames(numberValue: number): void {
    const [result] = this.native.SetNumColorFrames(numberValue)
    checkSdkReturn(
      result,
      'ParticleEffect:SetNumColorFrames .emmylua/ParticleEffect.d.lua:222 #1',
      { kind: 'nil' },
    )
  }
  /** Sort ParticleEffect color frames. */
  public SortColorFrames(): void {
    const [result] = this.native.SortColorFrames()
    checkSdkReturn(result, 'ParticleEffect:SortColorFrames .emmylua/ParticleEffect.d.lua:225 #1', {
      kind: 'nil',
    })
  }
  /** Add ParticleEffect texture time. */
  public AddTextureTime(uv: Rect, time: number): void {
    const [result] = this.native.AddTextureTime(uv.native, time)
    checkSdkReturn(result, 'ParticleEffect:AddTextureTime .emmylua/ParticleEffect.d.lua:230 #1', {
      kind: 'nil',
    })
  }
  /** Add ParticleEffect texture frame. */
  public AddTextureFrame(textureFrame: TextureFrame): void {
    const [result] = this.native.AddTextureFrame(textureFrame.native)
    checkSdkReturn(result, 'ParticleEffect:AddTextureFrame .emmylua/ParticleEffect.d.lua:234 #1', {
      kind: 'nil',
    })
  }
  /** Remove ParticleEffect texture frame. */
  public RemoveTextureFrame(index: number): void {
    const [result] = this.native.RemoveTextureFrame(index)
    checkSdkReturn(
      result,
      'ParticleEffect:RemoveTextureFrame .emmylua/ParticleEffect.d.lua:238 #1',
      { kind: 'nil' },
    )
  }
  /** Set ParticleEffect texture frame. */
  public SetTextureFrame(index: number, textureFrame: TextureFrame): void {
    const [result] = this.native.SetTextureFrame(index, textureFrame.native)
    checkSdkReturn(result, 'ParticleEffect:SetTextureFrame .emmylua/ParticleEffect.d.lua:243 #1', {
      kind: 'nil',
    })
  }
  /** Set ParticleEffect number of texture frames. */
  public SetNumTextureFrames(numberValue: number): void {
    const [result] = this.native.SetNumTextureFrames(numberValue)
    checkSdkReturn(
      result,
      'ParticleEffect:SetNumTextureFrames .emmylua/ParticleEffect.d.lua:247 #1',
      { kind: 'nil' },
    )
  }
  /** Sort ParticleEffect texture frames. */
  public SortTextureFrames(): void {
    const [result] = this.native.SortTextureFrames()
    checkSdkReturn(
      result,
      'ParticleEffect:SortTextureFrames .emmylua/ParticleEffect.d.lua:250 #1',
      { kind: 'nil' },
    )
  }
  /** 创建当前对象的副本。 */
  public Clone(...options: [cloneName?: string]): ParticleEffect {
    return ParticleEffectInstance.wrap(
      checkSdkReturn(
        this.native.Clone(...options),
        'ParticleEffect:Clone .emmylua/ParticleEffect.d.lua:254 #1',
        { kind: 'ParticleEffect', classes: ['ParticleEffect'] },
      ),
    )
  }
  /** 返回指定的渲染材质。 */
  public GetMaterial(): Material {
    return MaterialInstance.wrap(
      checkSdkReturn(
        this.native.GetMaterial(),
        'ParticleEffect:GetMaterial .emmylua/ParticleEffect.d.lua:257 #1',
        { kind: 'Material', classes: ['Material'] },
      ),
    )
  }
  /** Return ParticleEffect number of particles. */
  public GetNumParticles(): number {
    return checkSdkReturn(
      this.native.GetNumParticles(),
      'ParticleEffect:GetNumParticles .emmylua/ParticleEffect.d.lua:260 #1',
      { kind: 'integer' },
    )
  }
  /** Return ParticleEffect update invisible. */
  public GetUpdateInvisible(): boolean {
    return checkSdkReturn(
      this.native.GetUpdateInvisible(),
      'ParticleEffect:GetUpdateInvisible .emmylua/ParticleEffect.d.lua:263 #1',
      { kind: 'boolean' },
    )
  }
  /** 判断是否使用相对坐标。 */
  public IsRelative(): boolean {
    return checkSdkReturn(
      this.native.IsRelative(),
      'ParticleEffect:IsRelative .emmylua/ParticleEffect.d.lua:266 #1',
      { kind: 'boolean' },
    )
  }
  /** 判断是否应用缩放。 */
  public IsScaled(): boolean {
    return checkSdkReturn(
      this.native.IsScaled(),
      'ParticleEffect:IsScaled .emmylua/ParticleEffect.d.lua:269 #1',
      { kind: 'boolean' },
    )
  }
  /** 判断是否经过排序。 */
  public IsSorted(): boolean {
    return checkSdkReturn(
      this.native.IsSorted(),
      'ParticleEffect:IsSorted .emmylua/ParticleEffect.d.lua:272 #1',
      { kind: 'boolean' },
    )
  }
  /** 判断是否保持固定屏幕尺寸。 */
  public IsFixedScreenSize(): boolean {
    return checkSdkReturn(
      this.native.IsFixedScreenSize(),
      'ParticleEffect:IsFixedScreenSize .emmylua/ParticleEffect.d.lua:275 #1',
      { kind: 'boolean' },
    )
  }
  /** Return ParticleEffect animation lod bias. */
  public GetAnimationLodBias(): number {
    return checkSdkReturn(
      this.native.GetAnimationLodBias(),
      'ParticleEffect:GetAnimationLodBias .emmylua/ParticleEffect.d.lua:278 #1',
      { kind: 'number' },
    )
  }
  /** Return ParticleEffect emitter type. */
  public GetEmitterType(): number {
    return checkSdkReturn(
      this.native.GetEmitterType(),
      'ParticleEffect:GetEmitterType .emmylua/ParticleEffect.d.lua:281 #1',
      { kind: 'integer' },
    )
  }
  /** Return ParticleEffect emitter size. */
  public GetEmitterSize(): Vector3 {
    return Vector3Instance.wrap(
      checkSdkReturn(
        this.native.GetEmitterSize(),
        'ParticleEffect:GetEmitterSize .emmylua/ParticleEffect.d.lua:284 #1',
        { kind: 'Vector3', classes: ['Vector3'] },
      ),
    )
  }
  /** Return ParticleEffect minimum direction. */
  public GetMinDirection(): Vector3 {
    return Vector3Instance.wrap(
      checkSdkReturn(
        this.native.GetMinDirection(),
        'ParticleEffect:GetMinDirection .emmylua/ParticleEffect.d.lua:287 #1',
        { kind: 'Vector3', classes: ['Vector3'] },
      ),
    )
  }
  /** Return ParticleEffect maximum direction. */
  public GetMaxDirection(): Vector3 {
    return Vector3Instance.wrap(
      checkSdkReturn(
        this.native.GetMaxDirection(),
        'ParticleEffect:GetMaxDirection .emmylua/ParticleEffect.d.lua:290 #1',
        { kind: 'Vector3', classes: ['Vector3'] },
      ),
    )
  }
  /** Return ParticleEffect constant force. */
  public GetConstantForce(): Vector3 {
    return Vector3Instance.wrap(
      checkSdkReturn(
        this.native.GetConstantForce(),
        'ParticleEffect:GetConstantForce .emmylua/ParticleEffect.d.lua:293 #1',
        { kind: 'Vector3', classes: ['Vector3'] },
      ),
    )
  }
  /** Return ParticleEffect damping force. */
  public GetDampingForce(): number {
    return checkSdkReturn(
      this.native.GetDampingForce(),
      'ParticleEffect:GetDampingForce .emmylua/ParticleEffect.d.lua:296 #1',
      { kind: 'number' },
    )
  }
  /** Return ParticleEffect active time. */
  public GetActiveTime(): number {
    return checkSdkReturn(
      this.native.GetActiveTime(),
      'ParticleEffect:GetActiveTime .emmylua/ParticleEffect.d.lua:299 #1',
      { kind: 'number' },
    )
  }
  /** Return ParticleEffect inactive time. */
  public GetInactiveTime(): number {
    return checkSdkReturn(
      this.native.GetInactiveTime(),
      'ParticleEffect:GetInactiveTime .emmylua/ParticleEffect.d.lua:302 #1',
      { kind: 'number' },
    )
  }
  /** Return ParticleEffect minimum emission rate. */
  public GetMinEmissionRate(): number {
    return checkSdkReturn(
      this.native.GetMinEmissionRate(),
      'ParticleEffect:GetMinEmissionRate .emmylua/ParticleEffect.d.lua:305 #1',
      { kind: 'number' },
    )
  }
  /** Return ParticleEffect maximum emission rate. */
  public GetMaxEmissionRate(): number {
    return checkSdkReturn(
      this.native.GetMaxEmissionRate(),
      'ParticleEffect:GetMaxEmissionRate .emmylua/ParticleEffect.d.lua:308 #1',
      { kind: 'number' },
    )
  }
  /** Return ParticleEffect minimum particle size. */
  public GetMinParticleSize(): Vector2 {
    return Vector2Instance.wrap(
      checkSdkReturn(
        this.native.GetMinParticleSize(),
        'ParticleEffect:GetMinParticleSize .emmylua/ParticleEffect.d.lua:311 #1',
        { kind: 'Vector2', classes: ['Vector2'] },
      ),
    )
  }
  /** Return ParticleEffect maximum particle size. */
  public GetMaxParticleSize(): Vector2 {
    return Vector2Instance.wrap(
      checkSdkReturn(
        this.native.GetMaxParticleSize(),
        'ParticleEffect:GetMaxParticleSize .emmylua/ParticleEffect.d.lua:314 #1',
        { kind: 'Vector2', classes: ['Vector2'] },
      ),
    )
  }
  /** Return ParticleEffect minimum time to live. */
  public GetMinTimeToLive(): number {
    return checkSdkReturn(
      this.native.GetMinTimeToLive(),
      'ParticleEffect:GetMinTimeToLive .emmylua/ParticleEffect.d.lua:317 #1',
      { kind: 'number' },
    )
  }
  /** Return ParticleEffect maximum time to live. */
  public GetMaxTimeToLive(): number {
    return checkSdkReturn(
      this.native.GetMaxTimeToLive(),
      'ParticleEffect:GetMaxTimeToLive .emmylua/ParticleEffect.d.lua:320 #1',
      { kind: 'number' },
    )
  }
  /** Return ParticleEffect minimum velocity. */
  public GetMinVelocity(): number {
    return checkSdkReturn(
      this.native.GetMinVelocity(),
      'ParticleEffect:GetMinVelocity .emmylua/ParticleEffect.d.lua:323 #1',
      { kind: 'number' },
    )
  }
  /** Return ParticleEffect maximum velocity. */
  public GetMaxVelocity(): number {
    return checkSdkReturn(
      this.native.GetMaxVelocity(),
      'ParticleEffect:GetMaxVelocity .emmylua/ParticleEffect.d.lua:326 #1',
      { kind: 'number' },
    )
  }
  /** Return ParticleEffect minimum rotation. */
  public GetMinRotation(): number {
    return checkSdkReturn(
      this.native.GetMinRotation(),
      'ParticleEffect:GetMinRotation .emmylua/ParticleEffect.d.lua:329 #1',
      { kind: 'number' },
    )
  }
  /** Return ParticleEffect maximum rotation. */
  public GetMaxRotation(): number {
    return checkSdkReturn(
      this.native.GetMaxRotation(),
      'ParticleEffect:GetMaxRotation .emmylua/ParticleEffect.d.lua:332 #1',
      { kind: 'number' },
    )
  }
  /** Return ParticleEffect minimum rotation speed. */
  public GetMinRotationSpeed(): number {
    return checkSdkReturn(
      this.native.GetMinRotationSpeed(),
      'ParticleEffect:GetMinRotationSpeed .emmylua/ParticleEffect.d.lua:335 #1',
      { kind: 'number' },
    )
  }
  /** Return ParticleEffect maximum rotation speed. */
  public GetMaxRotationSpeed(): number {
    return checkSdkReturn(
      this.native.GetMaxRotationSpeed(),
      'ParticleEffect:GetMaxRotationSpeed .emmylua/ParticleEffect.d.lua:338 #1',
      { kind: 'number' },
    )
  }
  /** Return ParticleEffect size add. */
  public GetSizeAdd(): number {
    return checkSdkReturn(
      this.native.GetSizeAdd(),
      'ParticleEffect:GetSizeAdd .emmylua/ParticleEffect.d.lua:341 #1',
      { kind: 'number' },
    )
  }
  /** Return ParticleEffect size mul. */
  public GetSizeMul(): number {
    return checkSdkReturn(
      this.native.GetSizeMul(),
      'ParticleEffect:GetSizeMul .emmylua/ParticleEffect.d.lua:344 #1',
      { kind: 'number' },
    )
  }
  /** Return ParticleEffect number of color frames. */
  public GetNumColorFrames(): number {
    return checkSdkReturn(
      this.native.GetNumColorFrames(),
      'ParticleEffect:GetNumColorFrames .emmylua/ParticleEffect.d.lua:347 #1',
      { kind: 'integer' },
    )
  }
  /** Return ParticleEffect color frame. */
  public GetColorFrame(index: number): ColorFrame {
    return ColorFrameInstance.wrap(
      checkSdkReturn(
        this.native.GetColorFrame(index),
        'ParticleEffect:GetColorFrame .emmylua/ParticleEffect.d.lua:351 #1',
        { kind: 'ColorFrame', classes: ['ColorFrame'] },
      ),
    )
  }
  /** Return ParticleEffect number of texture frames. */
  public GetNumTextureFrames(): number {
    return checkSdkReturn(
      this.native.GetNumTextureFrames(),
      'ParticleEffect:GetNumTextureFrames .emmylua/ParticleEffect.d.lua:354 #1',
      { kind: 'integer' },
    )
  }
  /** Return ParticleEffect texture frame. */
  public GetTextureFrame(index: number): TextureFrame {
    return TextureFrameInstance.wrap(
      checkSdkReturn(
        this.native.GetTextureFrame(index),
        'ParticleEffect:GetTextureFrame .emmylua/ParticleEffect.d.lua:358 #1',
        { kind: 'TextureFrame', classes: ['TextureFrame'] },
      ),
    )
  }
  /** 创建使用默认参数的 ParticleEffect。 */
  public static new(): ParticleEffect {
    return ParticleEffectInstance.wrap(
      checkSdkReturn(
        Raw.ParticleEffect.new(),
        'ParticleEffect.new .emmylua/ParticleEffect.d.lua:80 #1',
        { kind: 'ParticleEffect', classes: ['ParticleEffect'] },
      ),
    )
  }
}
/** 以 ParticleEffectInstance 访问 ParticleEffect 的属性和实例方法。 */
export type ParticleEffect = ParticleEffectInstance
/** 创建使用默认参数的 ParticleEffect。 */
export function ParticleEffect(): ParticleEffect {
  return ParticleEffectInstance.wrap(
    checkSdkReturn(Raw.ParticleEffect(), 'ParticleEffect .emmylua/ParticleEffect.d.lua:45 #1', {
      kind: 'ParticleEffect',
      classes: ['ParticleEffect'],
    }),
  )
}

/**
 * Particle effect2D，继承自 Resource。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class ParticleEffect2DInstance {
  /** @internal */
  public readonly native: Raw.ParticleEffect2D
  private constructor(value: Raw.ParticleEffect2D) {
    this.native = value
  }
  /** @internal */
  public static wrap(value: Raw.ParticleEffect2D): ParticleEffect2DInstance {
    return new ParticleEffect2DInstance(value)
  }
  /** 创建当前对象的副本。 */
  public Clone(...options: [cloneName?: string]): ParticleEffect2D {
    return ParticleEffect2DInstance.wrap(
      checkSdkReturn(
        this.native.Clone(...options),
        'ParticleEffect2D:Clone .emmylua/ParticleEffect2D.d.lua:17 #1',
        { kind: 'ParticleEffect2D', classes: ['ParticleEffect2D'] },
      ),
    )
  }
}
/** 以 ParticleEffect2DInstance 访问 ParticleEffect2D 的属性和实例方法。 */
export type ParticleEffect2D = ParticleEffect2DInstance

/**
 * Prefab resource，继承自 Resource。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class PrefabResourceInstance {
  /** @internal */
  public readonly native: Raw.PrefabResource
  private constructor(value: Raw.PrefabResource) {
    this.native = value
  }
  /** @internal */
  public static wrap(value: Raw.PrefabResource): PrefabResourceInstance {
    return new PrefabResourceInstance(value)
  }
  /** Return the prefab's root node element. */
  public GetRootElement(): XMLElement {
    return XMLElementInstance.wrap(
      checkSdkReturn(
        this.native.GetRootElement(),
        'PrefabResource:GetRootElement .emmylua/PrefabResource.d.lua:9 #1',
        { kind: 'XMLElement', classes: ['XMLElement'] },
      ),
    )
  }
  /** Return the XML resource that owns the prefab definition. */
  public GetXMLFile(): XMLFile {
    return XMLFileInstance.wrap(
      checkSdkReturn(
        this.native.GetXMLFile(),
        'PrefabResource:GetXMLFile .emmylua/PrefabResource.d.lua:13 #1',
        { kind: 'XMLFile', classes: ['XMLFile'] },
      ),
    )
  }
}
/** 以 PrefabResourceInstance 访问 PrefabResource 的属性和实例方法。 */
export type PrefabResource = PrefabResourceInstance

/**
 * Resource with metadata，继承自 Resource。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class ResourceWithMetadataInstance {
  /** @internal */
  public readonly native: Raw.ResourceWithMetadata
  private constructor(value: Raw.ResourceWithMetadata) {
    this.native = value
  }
  /** @internal */
  public static wrap(value: Raw.ResourceWithMetadata): ResourceWithMetadataInstance {
    return new ResourceWithMetadataInstance(value)
  }
  /** Remove ResourceWithMetadata metadata. */
  public RemoveMetadata(name: string): void {
    const [result] = this.native.RemoveMetadata(name)
    checkSdkReturn(result, 'ResourceWithMetadata:RemoveMetadata .emmylua/Resource.d.lua:46 #1', {
      kind: 'nil',
    })
  }
  /** Remove ResourceWithMetadata all metadata. */
  public RemoveAllMetadata(): void {
    const [result] = this.native.RemoveAllMetadata()
    checkSdkReturn(result, 'ResourceWithMetadata:RemoveAllMetadata .emmylua/Resource.d.lua:49 #1', {
      kind: 'nil',
    })
  }
  /** Return ResourceWithMetadata metadata. */
  public GetMetadata(name: string): Variant {
    return VariantInstance.wrap(
      checkSdkReturn(
        this.native.GetMetadata(name),
        'ResourceWithMetadata:GetMetadata .emmylua/Resource.d.lua:53 #1',
        { kind: 'Variant', classes: ['Variant'] },
      ),
    )
  }
  /** Check for metadata on ResourceWithMetadata. */
  public HasMetadata(): boolean {
    return checkSdkReturn(
      this.native.HasMetadata(),
      'ResourceWithMetadata:HasMetadata .emmylua/Resource.d.lua:56 #1',
      { kind: 'boolean' },
    )
  }
  /** Add ResourceWithMetadata metadata. */
  public AddMetadata(name: string, value: Variant): void {
    const [result] = this.native.AddMetadata(name, value.native)
    checkSdkReturn(result, 'ResourceWithMetadata:AddMetadata .emmylua/Resource.d.lua:42 #1', {
      kind: 'nil',
    })
  }
}
/** 以 ResourceWithMetadataInstance 访问 ResourceWithMetadata 的属性和实例方法。 */
export type ResourceWithMetadata = ResourceWithMetadataInstance

/**
 * Sprite2D，继承自 Resource。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class Sprite2DInstance {
  /** @internal */
  public readonly native: Raw.Sprite2D
  private constructor(value: Raw.Sprite2D) {
    this.native = value
  }
  /** @internal */
  public static wrap(value: Raw.Sprite2D): Sprite2DInstance {
    return new Sprite2DInstance(value)
  }
  /** The Sprite2D texture. */
  public get texture(): Texture2D {
    return Texture2DInstance.wrap(this.native.texture)
  }
  /** Set the Sprite2D texture. */
  public set texture(value: Texture2D) {
    this.native.texture = value.native
  }
  /** The Sprite2D rectangle. */
  public get rectangle(): IntRect {
    return IntRectInstance.wrap(this.native.rectangle)
  }
  /** Set the Sprite2D rectangle. */
  public set rectangle(value: IntRect) {
    this.native.rectangle = value.native
  }
  /** The Sprite2D hot spot. */
  public get hotSpot(): Vector2 {
    return Vector2Instance.wrap(this.native.hotSpot)
  }
  /** Set the Sprite2D hot spot. */
  public set hotSpot(value: Vector2) {
    this.native.hotSpot = value.native
  }
  /** The Sprite2D offset. */
  public get offset(): IntVector2 {
    return IntVector2Instance.wrap(this.native.offset)
  }
  /** Set the Sprite2D offset. */
  public set offset(value: IntVector2) {
    this.native.offset = value.native
  }
  /** The Sprite2D texture edge offset. */
  public get textureEdgeOffset(): number {
    return this.native.textureEdgeOffset
  }
  /** Set the Sprite2D texture edge offset. */
  public set textureEdgeOffset(value: number) {
    this.native.textureEdgeOffset = value
  }
  /** The Sprite2D sprite sheet. */
  public get spriteSheet(): SpriteSheet2D {
    return SpriteSheet2DInstance.wrap(this.native.spriteSheet)
  }
  /** Set the Sprite2D sprite sheet. */
  public set spriteSheet(value: SpriteSheet2D) {
    this.native.spriteSheet = value.native
  }
  /** 绑定绘制所用的纹理资源。 */
  public SetTexture(texture: Texture2D): void {
    const [result] = this.native.SetTexture(texture.native)
    checkSdkReturn(result, 'Sprite2D:SetTexture .emmylua/Sprite2D.d.lua:15 #1', { kind: 'nil' })
  }
  /** Set Sprite2D rectangle. */
  public SetRectangle(rectangle: IntRect): void {
    const [result] = this.native.SetRectangle(rectangle.native)
    checkSdkReturn(result, 'Sprite2D:SetRectangle .emmylua/Sprite2D.d.lua:19 #1', { kind: 'nil' })
  }
  /** Set Sprite2D hot spot. */
  public SetHotSpot(hotSpot: Vector2): void {
    const [result] = this.native.SetHotSpot(hotSpot.native)
    checkSdkReturn(result, 'Sprite2D:SetHotSpot .emmylua/Sprite2D.d.lua:23 #1', { kind: 'nil' })
  }
  /** Set Sprite2D offset. */
  public SetOffset(offset: IntVector2): void {
    const [result] = this.native.SetOffset(offset.native)
    checkSdkReturn(result, 'Sprite2D:SetOffset .emmylua/Sprite2D.d.lua:27 #1', { kind: 'nil' })
  }
  /** Set Sprite2D texture edge offset. */
  public SetTextureEdgeOffset(offset: number): void {
    const [result] = this.native.SetTextureEdgeOffset(offset)
    checkSdkReturn(result, 'Sprite2D:SetTextureEdgeOffset .emmylua/Sprite2D.d.lua:31 #1', {
      kind: 'nil',
    })
  }
  /** Set Sprite2D sprite sheet. */
  public SetSpriteSheet(spriteSheet: SpriteSheet2D): void {
    const [result] = this.native.SetSpriteSheet(spriteSheet.native)
    checkSdkReturn(result, 'Sprite2D:SetSpriteSheet .emmylua/Sprite2D.d.lua:35 #1', { kind: 'nil' })
  }
  /** 读取绑定的纹理资源。 */
  public GetTexture(): Texture2D {
    return Texture2DInstance.wrap(
      checkSdkReturn(
        this.native.GetTexture(),
        'Sprite2D:GetTexture .emmylua/Sprite2D.d.lua:38 #1',
        { kind: 'Texture2D', classes: ['Texture2D', 'VideoTexture'] },
      ),
    )
  }
  /** Return Sprite2D rectangle. */
  public GetRectangle(): IntRect {
    return IntRectInstance.wrap(
      checkSdkReturn(
        this.native.GetRectangle(),
        'Sprite2D:GetRectangle .emmylua/Sprite2D.d.lua:41 #1',
        { kind: 'IntRect', classes: ['IntRect'] },
      ),
    )
  }
  /** Return Sprite2D hot spot. */
  public GetHotSpot(): Vector2 {
    return Vector2Instance.wrap(
      checkSdkReturn(
        this.native.GetHotSpot(),
        'Sprite2D:GetHotSpot .emmylua/Sprite2D.d.lua:44 #1',
        { kind: 'Vector2', classes: ['Vector2'] },
      ),
    )
  }
  /** Return Sprite2D offset. */
  public GetOffset(): IntVector2 {
    return IntVector2Instance.wrap(
      checkSdkReturn(this.native.GetOffset(), 'Sprite2D:GetOffset .emmylua/Sprite2D.d.lua:47 #1', {
        kind: 'IntVector2',
        classes: ['IntVector2'],
      }),
    )
  }
  /** Return Sprite2D texture edge offset. */
  public GetTextureEdgeOffset(): number {
    return checkSdkReturn(
      this.native.GetTextureEdgeOffset(),
      'Sprite2D:GetTextureEdgeOffset .emmylua/Sprite2D.d.lua:50 #1',
      { kind: 'number' },
    )
  }
  /** Return Sprite2D sprite sheet. */
  public GetSpriteSheet(): SpriteSheet2D {
    return SpriteSheet2DInstance.wrap(
      checkSdkReturn(
        this.native.GetSpriteSheet(),
        'Sprite2D:GetSpriteSheet .emmylua/Sprite2D.d.lua:53 #1',
        { kind: 'SpriteSheet2D', classes: ['SpriteSheet2D'] },
      ),
    )
  }
}
/** 以 Sprite2DInstance 访问 Sprite2D 的属性和实例方法。 */
export type Sprite2D = Sprite2DInstance

/**
 * Sprite sheet2D，继承自 Resource。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class SpriteSheet2DInstance {
  /** @internal */
  public readonly native: Raw.SpriteSheet2D
  private constructor(value: Raw.SpriteSheet2D) {
    this.native = value
  }
  /** @internal */
  public static wrap(value: Raw.SpriteSheet2D): SpriteSheet2DInstance {
    return new SpriteSheet2DInstance(value)
  }
  /** The SpriteSheet2D texture. */
  public get texture(): Texture2D {
    return Texture2DInstance.wrap(this.native.texture)
  }
  /** Set the SpriteSheet2D texture. */
  public set texture(value: Texture2D) {
    this.native.texture = value.native
  }
  /** 绑定绘制所用的纹理资源。 */
  public SetTexture(texture: Texture2D): void {
    const [result] = this.native.SetTexture(texture.native)
    checkSdkReturn(result, 'SpriteSheet2D:SetTexture .emmylua/SpriteSheet2D.d.lua:10 #1', {
      kind: 'nil',
    })
  }
  /** 读取绑定的纹理资源。 */
  public GetTexture(): Texture2D {
    return Texture2DInstance.wrap(
      checkSdkReturn(
        this.native.GetTexture(),
        'SpriteSheet2D:GetTexture .emmylua/SpriteSheet2D.d.lua:13 #1',
        { kind: 'Texture2D', classes: ['Texture2D', 'VideoTexture'] },
      ),
    )
  }
  /** Return SpriteSheet2D sprite. */
  public GetSprite(name: string): Sprite2D {
    return Sprite2DInstance.wrap(
      checkSdkReturn(
        this.native.GetSprite(name),
        'SpriteSheet2D:GetSprite .emmylua/SpriteSheet2D.d.lua:17 #1',
        { kind: 'Sprite2D', classes: ['Sprite2D'] },
      ),
    )
  }
  /** Define SpriteSheet2D sprite. */
  public DefineSprite(...args: [name: string, rectangle: IntRect]): void
  /** Define SpriteSheet2D sprite. */
  public DefineSprite(...args: [name: string, rectangle: IntRect, hotSpot: Vector2]): void
  public DefineSprite(name: string, rectangle: IntRect, ...options: [] | [hotSpot: Vector2]): void {
    switch (options.length) {
      case 0: {
        const [result] = this.native.DefineSprite(name, rectangle.native)
        checkSdkReturn(result, 'SpriteSheet2D:DefineSprite .emmylua/SpriteSheet2D.d.lua:23 #1', {
          kind: 'nil',
        })
        return
      }
      case 1: {
        const [hotSpot] = options
        const [result] = this.native.DefineSprite(name, rectangle.native, hotSpot.native)
        checkSdkReturn(result, 'SpriteSheet2D:DefineSprite .emmylua/SpriteSheet2D.d.lua:23 #1', {
          kind: 'nil',
        })
        return
      }
    }
  }
}
/** 以 SpriteSheet2DInstance 访问 SpriteSheet2D 的属性和实例方法。 */
export type SpriteSheet2D = SpriteSheet2DInstance

/**
 * Surface shader，继承自 Resource。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class SurfaceShaderInstance {
  /** @internal */
  public readonly native: Raw.SurfaceShader
  private constructor(value: Raw.SurfaceShader) {
    this.native = value
  }
  /** @internal */
  public static wrap(value: Raw.SurfaceShader): SurfaceShaderInstance {
    return new SurfaceShaderInstance(value)
  }
}
/** 以 SurfaceShaderInstance 访问 SurfaceShader 的属性和实例方法。 */
export type SurfaceShader = SurfaceShaderInstance

/**
 * Svg resource，继承自 Resource。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class SvgResourceInstance {
  /** @internal */
  public readonly native: Raw.SvgResource
  private constructor(value: Raw.SvgResource) {
    this.native = value
  }
  /** @internal */
  public static wrap(value: Raw.SvgResource): SvgResourceInstance {
    return new SvgResourceInstance(value)
  }
}
/** 以 SvgResourceInstance 访问 SvgResource 的属性和实例方法。 */
export type SvgResource = SvgResourceInstance

/**
 * Technique，继承自 Resource。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class TechniqueInstance {
  /** @internal */
  public readonly native: Raw.Technique
  private constructor(value: Raw.Technique) {
    this.native = value
  }
  /** @internal */
  public static wrap(value: Raw.Technique): TechniqueInstance {
    return new TechniqueInstance(value)
  }
  /** 是否受当前运行时支持。 */
  public get supported(): boolean {
    return this.native.supported
  }
  /** 是否使用桌面模式。 */
  public get desktop(): boolean {
    return this.native.desktop
  }
  /** The Technique number of passes. */
  public get numPasses(): number {
    return this.native.numPasses
  }
  /** Set Technique is desktop. */
  public SetIsDesktop(enable: boolean): void {
    const [result] = this.native.SetIsDesktop(enable)
    checkSdkReturn(result, 'Technique:SetIsDesktop .emmylua/Technique.d.lua:141 #1', {
      kind: 'nil',
    })
  }
  /** Create Technique pass. */
  public CreatePass(passName: string): Pass {
    return PassInstance.wrap(
      checkSdkReturn(
        this.native.CreatePass(passName),
        'Technique:CreatePass .emmylua/Technique.d.lua:145 #1',
        { kind: 'Pass', classes: ['Pass'] },
      ),
    )
  }
  /** Remove Technique pass. */
  public RemovePass(passName: string): void {
    const [result] = this.native.RemovePass(passName)
    checkSdkReturn(result, 'Technique:RemovePass .emmylua/Technique.d.lua:149 #1', { kind: 'nil' })
  }
  /** Release Technique shaders. */
  public ReleaseShaders(): void {
    const [result] = this.native.ReleaseShaders()
    checkSdkReturn(result, 'Technique:ReleaseShaders .emmylua/Technique.d.lua:152 #1', {
      kind: 'nil',
    })
  }
  /** 创建当前对象的副本。 */
  public Clone(...options: [cloneName?: string]): Technique {
    return TechniqueInstance.wrap(
      checkSdkReturn(
        this.native.Clone(...options),
        'Technique:Clone .emmylua/Technique.d.lua:156 #1',
        { kind: 'Technique', classes: ['Technique'] },
      ),
    )
  }
  /** Check for pass on Technique. */
  public HasPass(typeValue: string): boolean {
    return checkSdkReturn(
      this.native.HasPass(typeValue),
      'Technique:HasPass .emmylua/Technique.d.lua:160 #1',
      { kind: 'boolean' },
    )
  }
  /** Return Technique pass. */
  public GetPass(typeValue: string): Pass {
    return PassInstance.wrap(
      checkSdkReturn(
        this.native.GetPass(typeValue),
        'Technique:GetPass .emmylua/Technique.d.lua:164 #1',
        { kind: 'Pass', classes: ['Pass'] },
      ),
    )
  }
  /** Return Technique supported pass. */
  public GetSupportedPass(typeValue: string): Pass {
    return PassInstance.wrap(
      checkSdkReturn(
        this.native.GetSupportedPass(typeValue),
        'Technique:GetSupportedPass .emmylua/Technique.d.lua:168 #1',
        { kind: 'Pass', classes: ['Pass'] },
      ),
    )
  }
  /** 判断是否受当前运行时支持。 */
  public IsSupported(): boolean {
    return checkSdkReturn(
      this.native.IsSupported(),
      'Technique:IsSupported .emmylua/Technique.d.lua:171 #1',
      { kind: 'boolean' },
    )
  }
  /** 判断是否使用桌面模式。 */
  public IsDesktop(): boolean {
    return checkSdkReturn(
      this.native.IsDesktop(),
      'Technique:IsDesktop .emmylua/Technique.d.lua:174 #1',
      { kind: 'boolean' },
    )
  }
  /** Return Technique number of passes. */
  public GetNumPasses(): number {
    return checkSdkReturn(
      this.native.GetNumPasses(),
      'Technique:GetNumPasses .emmylua/Technique.d.lua:177 #1',
      { kind: 'integer' },
    )
  }
  /** Return a snapshot of the current pass names. */
  public GetPassTypes(): ReadonlyArray<string> {
    return checkSdkReturn(
      this.native.GetPassTypes(),
      'Technique:GetPassTypes .emmylua/Technique.d.lua:181 #1',
      { kind: 'array', element: { kind: 'string' } },
    )
  }
  /** Return a snapshot of current passes; Lua retains each Pass until its handle is collected. */
  public GetPasses(): ReadonlyArray<Pass> {
    return checkSdkReturn(
      this.native.GetPasses(),
      'Technique:GetPasses .emmylua/Technique.d.lua:185 #1',
      { kind: 'array', element: { kind: 'Pass', classes: ['Pass'] } },
    ).map((v) => PassInstance.wrap(v))
  }
}
/** 以 TechniqueInstance 访问 Technique 的属性和实例方法。 */
export type Technique = TechniqueInstance

/**
 * Texture2D array，继承自 Texture。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class Texture2DArrayInstance {
  /** @internal */
  public readonly native: Raw.Texture2DArray
  private constructor(value: Raw.Texture2DArray) {
    this.native = value
  }
  /** @internal */
  public static wrap(value: Raw.Texture2DArray): Texture2DArrayInstance {
    return new Texture2DArrayInstance(value)
  }
  /** The Texture2DArray layers. */
  public get layers(): number {
    return this.native.layers
  }
  /** Set the Texture2DArray layers. */
  public set layers(value: number) {
    this.native.layers = value
  }
  /** Set Texture2DArray layers. */
  public SetLayers(layers: number): void {
    const [result] = this.native.SetLayers(layers)
    checkSdkReturn(result, 'Texture2DArray:SetLayers .emmylua/Texture2DArray.d.lua:16 #1', {
      kind: 'nil',
    })
  }
  /**
   * Set layers, size in pixels, format and usage. Zero layers preserves the existing count.
   * Replaces old resources and surfaces. Depth-stencil arrays have one mip and a surface per layer.
   * Return false for invalid dimensions or unsupported device configurations.
   */
  public SetSize(
    layers: number,
    width: number,
    height: number,
    format: number,
    ...options: [usage?: number]
  ): boolean {
    return checkSdkReturn(
      this.native.SetSize(layers, width, height, format, ...options),
      'Texture2DArray:SetSize .emmylua/Texture2DArray.d.lua:27 #1',
      { kind: 'boolean' },
    )
  }
  /** Set Texture2DArray data. */
  public SetData(layer: number, image: Image, ...options: [useAlpha?: boolean]): boolean {
    return checkSdkReturn(
      this.native.SetData(layer, image.native, ...options),
      'Texture2DArray:SetData .emmylua/Texture2DArray.d.lua:33 #1',
      { kind: 'boolean' },
    )
  }
  /** Return Texture2DArray layers. */
  public GetLayers(): number {
    return checkSdkReturn(
      this.native.GetLayers(),
      'Texture2DArray:GetLayers .emmylua/Texture2DArray.d.lua:36 #1',
      { kind: 'integer' },
    )
  }
  /** 创建使用默认参数的 Texture2DArray。 */
  public static new(): Texture2DArray {
    return Texture2DArrayInstance.wrap(
      checkSdkReturn(
        Raw.Texture2DArray.new(),
        'Texture2DArray.new .emmylua/Texture2DArray.d.lua:12 #1',
        { kind: 'Texture2DArray', classes: ['Texture2DArray'] },
      ),
    )
  }
}
/** 以 Texture2DArrayInstance 访问 Texture2DArray 的属性和实例方法。 */
export type Texture2DArray = Texture2DArrayInstance
/** 创建使用默认参数的 Texture2DArray。 */
export function Texture2DArray(): Texture2DArray {
  return Texture2DArrayInstance.wrap(
    checkSdkReturn(Raw.Texture2DArray(), 'Texture2DArray .emmylua/Texture2DArray.d.lua:7 #1', {
      kind: 'Texture2DArray',
      classes: ['Texture2DArray'],
    }),
  )
}

/**
 * Texture3D，继承自 Texture。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class Texture3DInstance {
  /** @internal */
  public readonly native: Raw.Texture3D
  private constructor(value: Raw.Texture3D) {
    this.native = value
  }
  /** @internal */
  public static wrap(value: Raw.Texture3D): Texture3DInstance {
    return new Texture3DInstance(value)
  }
  /** Set Texture3D size. */
  public SetSize(
    width: number,
    height: number,
    depth: number,
    format: number,
    ...options: [usage?: number]
  ): boolean {
    return checkSdkReturn(
      this.native.SetSize(width, height, depth, format, ...options),
      'Texture3D:SetSize .emmylua/Texture3D.d.lua:18 #1',
      { kind: 'boolean' },
    )
  }
  /** Set Texture3D data. */
  public SetData(image: Image, ...options: [useAlpha?: boolean]): boolean {
    return checkSdkReturn(
      this.native.SetData(image.native, ...options),
      'Texture3D:SetData .emmylua/Texture3D.d.lua:23 #1',
      { kind: 'boolean' },
    )
  }
  /** 创建使用默认参数的 Texture3D。 */
  public static new(): Texture3D {
    return Texture3DInstance.wrap(
      checkSdkReturn(Raw.Texture3D.new(), 'Texture3D.new .emmylua/Texture3D.d.lua:10 #1', {
        kind: 'Texture3D',
        classes: ['Texture3D'],
      }),
    )
  }
}
/** 以 Texture3DInstance 访问 Texture3D 的属性和实例方法。 */
export type Texture3D = Texture3DInstance
/** 创建使用默认参数的 Texture3D。 */
export function Texture3D(): Texture3D {
  return Texture3DInstance.wrap(
    checkSdkReturn(Raw.Texture3D(), 'Texture3D .emmylua/Texture3D.d.lua:7 #1', {
      kind: 'Texture3D',
      classes: ['Texture3D'],
    }),
  )
}

/**
 * Tmx file2D，继承自 Resource。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class TmxFile2DInstance {
  /** @internal */
  public readonly native: Raw.TmxFile2D
  private constructor(value: Raw.TmxFile2D) {
    this.native = value
  }
  /** @internal */
  public static wrap(value: Raw.TmxFile2D): TmxFile2DInstance {
    return new TmxFile2DInstance(value)
  }
  /** The TmxFile2D edge offset. */
  public get edgeOffset(): number {
    return this.native.edgeOffset
  }
  /** Set TmxFile2D sprite texture edge offset. */
  public SetSpriteTextureEdgeOffset(offset: number): void {
    const [result] = this.native.SetSpriteTextureEdgeOffset(offset)
    checkSdkReturn(result, 'TmxFile2D:SetSpriteTextureEdgeOffset .emmylua/TmxFile2D.d.lua:10 #1', {
      kind: 'nil',
    })
  }
  /** Return TmxFile2D sprite texture edge offset. */
  public GetSpriteTextureEdgeOffset(): number {
    return checkSdkReturn(
      this.native.GetSpriteTextureEdgeOffset(),
      'TmxFile2D:GetSpriteTextureEdgeOffset .emmylua/TmxFile2D.d.lua:13 #1',
      { kind: 'number' },
    )
  }
}
/** 以 TmxFile2DInstance 访问 TmxFile2D 的属性和实例方法。 */
export type TmxFile2D = TmxFile2DInstance

/**
 * Value animation，继承自 Resource。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class ValueAnimationInstance {
  /** @internal */
  public readonly native: Raw.ValueAnimation
  private constructor(value: Raw.ValueAnimation) {
    this.native = value
  }
  /** @internal */
  public static wrap(value: Raw.ValueAnimation): ValueAnimationInstance {
    return new ValueAnimationInstance(value)
  }
  /** The ValueAnimation interpolation method. */
  public get interpolationMethod(): number {
    return this.native.interpolationMethod
  }
  /** Set the ValueAnimation interpolation method. */
  public set interpolationMethod(value: number) {
    this.native.interpolationMethod = value
  }
  /** The ValueAnimation spline tension. */
  public get splineTension(): number {
    return this.native.splineTension
  }
  /** Set the ValueAnimation spline tension. */
  public set splineTension(value: number) {
    this.native.splineTension = value
  }
  /** The ValueAnimation value type. */
  public get valueType(): number {
    return this.native.valueType
  }
  /** Set the ValueAnimation value type. */
  public set valueType(value: number) {
    this.native.valueType = value
  }
  /** Set ValueAnimation interpolation method. */
  public SetInterpolationMethod(method: number): void {
    const [result] = this.native.SetInterpolationMethod(method)
    checkSdkReturn(
      result,
      'ValueAnimation:SetInterpolationMethod .emmylua/ValueAnimation.d.lua:26 #1',
      { kind: 'nil' },
    )
  }
  /** Set ValueAnimation spline tension. */
  public SetSplineTension(tension: number): void {
    const [result] = this.native.SetSplineTension(tension)
    checkSdkReturn(result, 'ValueAnimation:SetSplineTension .emmylua/ValueAnimation.d.lua:30 #1', {
      kind: 'nil',
    })
  }
  /** Set ValueAnimation value type. */
  public SetValueType(valueType: number): void {
    const [result] = this.native.SetValueType(valueType)
    checkSdkReturn(result, 'ValueAnimation:SetValueType .emmylua/ValueAnimation.d.lua:34 #1', {
      kind: 'nil',
    })
  }
  /** Return ValueAnimation interpolation method. */
  public GetInterpolationMethod(): number {
    return checkSdkReturn(
      this.native.GetInterpolationMethod(),
      'ValueAnimation:GetInterpolationMethod .emmylua/ValueAnimation.d.lua:48 #1',
      { kind: 'integer' },
    )
  }
  /** Return ValueAnimation spline tension. */
  public GetSplineTension(): number {
    return checkSdkReturn(
      this.native.GetSplineTension(),
      'ValueAnimation:GetSplineTension .emmylua/ValueAnimation.d.lua:51 #1',
      { kind: 'number' },
    )
  }
  /** Return ValueAnimation value type. */
  public GetValueType(): number {
    return checkSdkReturn(
      this.native.GetValueType(),
      'ValueAnimation:GetValueType .emmylua/ValueAnimation.d.lua:54 #1',
      { kind: 'integer' },
    )
  }
  /** 创建使用默认参数的 ValueAnimation。 */
  public static new(): ValueAnimation {
    return ValueAnimationInstance.wrap(
      checkSdkReturn(
        Raw.ValueAnimation.new(),
        'ValueAnimation.new .emmylua/ValueAnimation.d.lua:22 #1',
        { kind: 'ValueAnimation', classes: ['ValueAnimation'] },
      ),
    )
  }
  /** Set ValueAnimation key frame. */
  public SetKeyFrame(time: number, value: Variant): boolean {
    return checkSdkReturn(
      this.native.SetKeyFrame(time, value.native),
      'ValueAnimation:SetKeyFrame .emmylua/ValueAnimation.d.lua:39 #1',
      { kind: 'boolean' },
    )
  }

  /** Set ValueAnimation event frame. */
  public SetEventFrame(...args: [time: number, eventType: string]): void
  /** Set ValueAnimation event frame. */
  public SetEventFrame(...args: [time: number, eventType: string, eventData: VariantMap]): void
  public SetEventFrame(
    time: number,
    eventType: string,
    ...options: [] | [eventData: VariantMap]
  ): void {
    switch (options.length) {
      case 0: {
        const [result] = this.native.SetEventFrame(time, eventType)
        checkSdkReturn(result, 'ValueAnimation:SetEventFrame .emmylua/ValueAnimation.d.lua:45 #1', {
          kind: 'nil',
        })
        return
      }
      case 1: {
        const [eventData] = options
        const [result] = this.native.SetEventFrame(time, eventType, eventData.native)
        checkSdkReturn(result, 'ValueAnimation:SetEventFrame .emmylua/ValueAnimation.d.lua:45 #1', {
          kind: 'nil',
        })
        return
      }
    }
  }
}
/** 以 ValueAnimationInstance 访问 ValueAnimation 的属性和实例方法。 */
export type ValueAnimation = ValueAnimationInstance
/** 创建使用默认参数的 ValueAnimation。 */
export function ValueAnimation(): ValueAnimation {
  return ValueAnimationInstance.wrap(
    checkSdkReturn(Raw.ValueAnimation(), 'ValueAnimation .emmylua/ValueAnimation.d.lua:16 #1', {
      kind: 'ValueAnimation',
      classes: ['ValueAnimation'],
    }),
  )
}

/**
 * Video texture，继承自 Texture2D。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class VideoTextureInstance {
  /** @internal */
  public readonly native: Raw.VideoTexture
  private constructor(value: Raw.VideoTexture) {
    this.native = value
  }
  /** @internal */
  public static wrap(value: Raw.VideoTexture): VideoTextureInstance {
    return new VideoTextureInstance(value)
  }
  /** The VideoTexture video width. */
  public get videoWidth(): number {
    return this.native.videoWidth
  }
  /** The VideoTexture video height. */
  public get videoHeight(): number {
    return this.native.videoHeight
  }
  /** Initialize on VideoTexture using width, height. */
  public Initialize(width: number, height: number): boolean {
    return checkSdkReturn(
      this.native.Initialize(width, height),
      'VideoTexture:Initialize .emmylua/VideoPlayer.d.lua:50 #1',
      { kind: 'boolean' },
    )
  }
  /** Notify update on VideoTexture. */
  public NotifyUpdate(): void {
    const [result] = this.native.NotifyUpdate()
    checkSdkReturn(result, 'VideoTexture:NotifyUpdate .emmylua/VideoPlayer.d.lua:53 #1', {
      kind: 'nil',
    })
  }
  /** Return VideoTexture video width. */
  public GetVideoWidth(): number {
    return checkSdkReturn(
      this.native.GetVideoWidth(),
      'VideoTexture:GetVideoWidth .emmylua/VideoPlayer.d.lua:56 #1',
      { kind: 'integer' },
    )
  }
  /** Return VideoTexture video height. */
  public GetVideoHeight(): number {
    return checkSdkReturn(
      this.native.GetVideoHeight(),
      'VideoTexture:GetVideoHeight .emmylua/VideoPlayer.d.lua:59 #1',
      { kind: 'integer' },
    )
  }
  /** 创建使用默认参数的 VideoTexture。 */
  public static new(): VideoTexture {
    return VideoTextureInstance.wrap(
      checkSdkReturn(Raw.VideoTexture.new(), 'VideoTexture.new .emmylua/VideoPlayer.d.lua:45 #1', {
        kind: 'VideoTexture',
        classes: ['VideoTexture'],
      }),
    )
  }
}
/** 以 VideoTextureInstance 访问 VideoTexture 的属性和实例方法。 */
export type VideoTexture = VideoTextureInstance
/** 创建使用默认参数的 VideoTexture。 */
export function VideoTexture(): VideoTexture {
  return VideoTextureInstance.wrap(
    checkSdkReturn(Raw.VideoTexture(), 'VideoTexture .emmylua/VideoPlayer.d.lua:40 #1', {
      kind: 'VideoTexture',
      classes: ['VideoTexture'],
    }),
  )
}

/**
 * Voxel model，继承自 Resource。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class VoxelModelInstance {
  /** @internal */
  public readonly native: Raw.VoxelModel
  private constructor(value: Raw.VoxelModel) {
    this.native = value
  }
  /** @internal */
  public static wrap(value: Raw.VoxelModel): VoxelModelInstance {
    return new VoxelModelInstance(value)
  }
  /** The VoxelModel dimensions. */
  public get dimensions(): IntVector3 {
    return IntVector3Instance.wrap(this.native.dimensions)
  }
  /** The VoxelModel voxel count. */
  public get voxelCount(): number {
    return this.native.voxelCount
  }
  /** Return VoxelModel dimensions. */
  public GetDimensions(): IntVector3 {
    return IntVector3Instance.wrap(
      checkSdkReturn(
        this.native.GetDimensions(),
        'VoxelModel:GetDimensions .emmylua/VoxelModel.d.lua:10 #1',
        { kind: 'IntVector3', classes: ['IntVector3'] },
      ),
    )
  }
  /** Return VoxelModel index at. */
  public GetIndexAt(x: number, y: number, z: number): number {
    return checkSdkReturn(
      this.native.GetIndexAt(x, y, z),
      'VoxelModel:GetIndexAt .emmylua/VoxelModel.d.lua:16 #1',
      { kind: 'number' },
    )
  }
  /** Return VoxelModel palette color. */
  public GetPaletteColor(index: number): Color {
    return ColorInstance.wrap(
      checkSdkReturn(
        this.native.GetPaletteColor(index),
        'VoxelModel:GetPaletteColor .emmylua/VoxelModel.d.lua:20 #1',
        { kind: 'Color', classes: ['Color'] },
      ),
    )
  }
  /** Check whether VoxelModel is palette index used. */
  public IsPaletteIndexUsed(index: number): boolean {
    return checkSdkReturn(
      this.native.IsPaletteIndexUsed(index),
      'VoxelModel:IsPaletteIndexUsed .emmylua/VoxelModel.d.lua:24 #1',
      { kind: 'boolean' },
    )
  }
  /** Return VoxelModel voxel count. */
  public GetVoxelCount(): number {
    return checkSdkReturn(
      this.native.GetVoxelCount(),
      'VoxelModel:GetVoxelCount .emmylua/VoxelModel.d.lua:27 #1',
      { kind: 'integer' },
    )
  }
}
/** 以 VoxelModelInstance 访问 VoxelModel 的属性和实例方法。 */
export type VoxelModel = VoxelModelInstance

/**
 * 按时间排列的位置、旋转和缩放关键帧。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class AnimationTrackInstance {
  /** @internal */
  public readonly native: Raw.AnimationTrack
  private constructor(value: Raw.AnimationTrack) {
    this.native = value
  }
  /** @internal */
  public static wrap(value: Raw.AnimationTrack): AnimationTrackInstance {
    return new AnimationTrackInstance(value)
  }
  /** 对象名称。 */
  public get name(): string {
    return this.native.name
  }
  /** unsigned char */
  public get channelMask(): number {
    return this.native.channelMask
  }
  /** The AnimationTrack number of key frames. */
  public get numKeyFrames(): number {
    return this.native.numKeyFrames
  }
  /** Remove AnimationTrack key frame. */
  public RemoveKeyFrame(index: number): void {
    const [result] = this.native.RemoveKeyFrame(index)
    checkSdkReturn(result, 'AnimationTrack:RemoveKeyFrame .emmylua/Animation.d.lua:36 #1', {
      kind: 'nil',
    })
  }
  /** Remove AnimationTrack all key frames. */
  public RemoveAllKeyFrames(): void {
    const [result] = this.native.RemoveAllKeyFrames()
    checkSdkReturn(result, 'AnimationTrack:RemoveAllKeyFrames .emmylua/Animation.d.lua:39 #1', {
      kind: 'nil',
    })
  }
  /** Return AnimationTrack number of key frames. */
  public GetNumKeyFrames(): number {
    return checkSdkReturn(
      this.native.GetNumKeyFrames(),
      'AnimationTrack:GetNumKeyFrames .emmylua/Animation.d.lua:46 #1',
      { kind: 'integer' },
    )
  }
  /** 名称的哈希值。 */
  public get nameHash(): StringHash {
    const hash = this.native.nameHash
    return typeof hash === 'string' ? StringHash(hash) : StringHashInstance.wrap(hash)
  }
}
/** 按时间排列的位置、旋转和缩放关键帧。 */
export type AnimationTrack = AnimationTrackInstance

/**
 * 在指定动画时间发出事件的触发点。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class AnimationTriggerPointInstance {
  /** @internal */
  public readonly native: Raw.AnimationTriggerPoint
  private constructor(value: Raw.AnimationTriggerPoint) {
    this.native = value
  }
  /** @internal */
  public static wrap(value: Raw.AnimationTriggerPoint): AnimationTriggerPointInstance {
    return new AnimationTriggerPointInstance(value)
  }
  /** 时间值。 */
  public get time(): number {
    return this.native.time
  }
  /** 随场景保存的附加数据。 */
  public get data(): Variant {
    return VariantInstance.wrap(this.native.data)
  }
  /** 创建使用默认参数的 AnimationTriggerPoint。 */
  public static new(): AnimationTriggerPoint {
    return AnimationTriggerPointInstance.wrap(
      checkSdkReturn(
        Raw.AnimationTriggerPoint.new(),
        'AnimationTriggerPoint.new .emmylua/Animation.d.lua:56 #1',
        { kind: 'AnimationTriggerPoint', classes: ['AnimationTriggerPoint'] },
      ),
    )
  }
}
/** 在指定动画时间发出事件的触发点。 */
export type AnimationTriggerPoint = AnimationTriggerPointInstance
/** 创建使用默认参数的 AnimationTriggerPoint。 */
export function AnimationTriggerPoint(): AnimationTriggerPoint {
  return AnimationTriggerPointInstance.wrap(
    checkSdkReturn(
      Raw.AnimationTriggerPoint(),
      'AnimationTriggerPoint .emmylua/Animation.d.lua:51 #1',
      { kind: 'AnimationTriggerPoint', classes: ['AnimationTriggerPoint'] },
    ),
  )
}

/**
 * Animation control，用于配置动画和骨骼数据。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class AnimationControlInstance {
  /** @internal */
  public readonly native: Raw.AnimationControl
  private constructor(value: Raw.AnimationControl) {
    this.native = value
  }
  /** @internal */
  public static wrap(value: Raw.AnimationControl): AnimationControlInstance {
    return new AnimationControlInstance(value)
  }
  /** 对象名称。 */
  public get name(): string {
    return this.native.name
  }
  /** The AnimationControl speed. */
  public get speed(): number {
    return this.native.speed
  }
  /** The AnimationControl target weight. */
  public get targetWeight(): number {
    return this.native.targetWeight
  }
  /** The AnimationControl fade time. */
  public get fadeTime(): number {
    return this.native.fadeTime
  }
  /** The AnimationControl auto fade time. */
  public get autoFadeTime(): number {
    return this.native.autoFadeTime
  }
  /** 是否在完成后自动移除。 */
  public get removeOnCompletion(): boolean {
    return this.native.removeOnCompletion
  }
  /** 创建使用默认参数的 AnimationControl。 */
  public static new(): AnimationControl {
    return AnimationControlInstance.wrap(
      checkSdkReturn(
        Raw.AnimationControl.new(),
        'AnimationControl.new .emmylua/AnimationController.d.lua:16 #1',
        { kind: 'AnimationControl', classes: ['AnimationControl'] },
      ),
    )
  }
  /** The AnimationControl hash. */
  public get hash(): StringHash {
    const hash = this.native.hash
    return typeof hash === 'string' ? StringHash(hash) : StringHashInstance.wrap(hash)
  }
}
/** 以 AnimationControlInstance 访问 AnimationControl 的属性和实例方法。 */
export type AnimationControl = AnimationControlInstance
/** 创建使用默认参数的 AnimationControl。 */
export function AnimationControl(): AnimationControl {
  return AnimationControlInstance.wrap(
    checkSdkReturn(
      Raw.AnimationControl(),
      'AnimationControl .emmylua/AnimationController.d.lua:6 #1',
      { kind: 'AnimationControl', classes: ['AnimationControl'] },
    ),
  )
}

/**
 * Root motion delta，用于访问引擎资源数据。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class RootMotionDeltaInstance {
  /** @internal */
  public readonly native: Raw.RootMotionDelta
  private constructor(value: Raw.RootMotionDelta) {
    this.native = value
  }
  /** @internal */
  public static wrap(value: Raw.RootMotionDelta): RootMotionDeltaInstance {
    return new RootMotionDeltaInstance(value)
  }
  /** The RootMotionDelta translation. */
  public get translation(): Vector3 {
    return Vector3Instance.wrap(this.native.translation)
  }
  /** 相对父级的旋转。 */
  public get rotation(): Quaternion {
    return QuaternionInstance.wrap(this.native.rotation)
  }
  /** The RootMotionDelta position weights. */
  public get positionWeights(): Vector3 {
    return Vector3Instance.wrap(this.native.positionWeights)
  }
  /** The RootMotionDelta rotation weight. */
  public get rotationWeight(): number {
    return this.native.rotationWeight
  }
  /** The RootMotionDelta channels. */
  public get channels(): number {
    return this.native.channels
  }
  /** 持续时间。 */
  public get duration(): number {
    return this.native.duration
  }
  /** The RootMotionDelta sequence. */
  public get sequence(): number {
    return this.native.sequence
  }
  /** Check whether RootMotionDelta is identity. */
  public IsIdentity(): boolean {
    return checkSdkReturn(
      this.native.IsIdentity(),
      'RootMotionDelta:IsIdentity .emmylua/AnimationStateMachine.d.lua:31 #1',
      { kind: 'boolean' },
    )
  }
}
/** 以 RootMotionDeltaInstance 访问 RootMotionDelta 的属性和实例方法。 */
export type RootMotionDelta = RootMotionDeltaInstance

/**
 * Animation blend weight，用于配置动画和骨骼数据。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class AnimationBlendWeightInstance {
  /** @internal */
  public readonly native: Raw.AnimationBlendWeight
  private constructor(value: Raw.AnimationBlendWeight) {
    this.native = value
  }
  /** @internal */
  public static wrap(value: Raw.AnimationBlendWeight): AnimationBlendWeightInstance {
    return new AnimationBlendWeightInstance(value)
  }
  /** The AnimationBlendWeight animation path. */
  public get animationPath(): string {
    return this.native.animationPath
  }
  /** The AnimationBlendWeight weight. */
  public get weight(): number {
    return this.native.weight
  }
  /** The AnimationBlendWeight speed. */
  public get speed(): number {
    return this.native.speed
  }
  /** 创建使用默认参数的 AnimationBlendWeight。 */
  public static new(): AnimationBlendWeight
  /** 用 path、w、s 创建 AnimationBlendWeight。 */
  public static new(path: string, w: number, ...options: [s?: number]): AnimationBlendWeight
  public static new(...args: [] | [path: string, w: number, s?: number]): AnimationBlendWeight {
    if (args.length === 0)
      return AnimationBlendWeightInstance.wrap(
        checkSdkReturn(
          Raw.AnimationBlendWeight.new(),
          'AnimationBlendWeight.new .emmylua/BlendSpace.d.lua:15 #1',
          { kind: 'AnimationBlendWeight', classes: ['AnimationBlendWeight'] },
        ),
      )
    const [path, w, ...options] = args
    return AnimationBlendWeightInstance.wrap(
      checkSdkReturn(
        Raw.AnimationBlendWeight.new(path, w, ...options),
        'AnimationBlendWeight.new .emmylua/BlendSpace.d.lua:13 #1',
        { kind: 'AnimationBlendWeight', classes: ['AnimationBlendWeight'] },
      ),
    )
  }
}
/** 以 AnimationBlendWeightInstance 访问 AnimationBlendWeight 的属性和实例方法。 */
export type AnimationBlendWeight = AnimationBlendWeightInstance
/** 创建使用默认参数的 AnimationBlendWeight。 */
export function AnimationBlendWeight(): AnimationBlendWeight
/** 用 path、w、s 创建 AnimationBlendWeight。 */
export function AnimationBlendWeight(
  path: string,
  w: number,
  ...options: [s?: number]
): AnimationBlendWeight
export function AnimationBlendWeight(
  ...args: [] | [path: string, w: number, s?: number]
): AnimationBlendWeight {
  if (args.length === 0)
    return AnimationBlendWeightInstance.wrap(
      checkSdkReturn(
        Raw.AnimationBlendWeight(),
        'AnimationBlendWeight .emmylua/BlendSpace.d.lua:7 #1',
        { kind: 'AnimationBlendWeight', classes: ['AnimationBlendWeight'] },
      ),
    )
  const [path, w, ...options] = args
  return AnimationBlendWeightInstance.wrap(
    checkSdkReturn(
      Raw.AnimationBlendWeight(path, w, ...options),
      'AnimationBlendWeight .emmylua/BlendSpace.d.lua:6 #1',
      { kind: 'AnimationBlendWeight', classes: ['AnimationBlendWeight'] },
    ),
  )
}

/**
 * Blend space base，继承自 Object。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class BlendSpaceBaseInstance {
  /** @internal */
  public readonly native: Raw.BlendSpaceBase
  private constructor(value: Raw.BlendSpaceBase) {
    this.native = value
  }
  /** @internal */
  public static wrap(value: Raw.BlendSpaceBase): BlendSpaceBaseInstance {
    return new BlendSpaceBaseInstance(value)
  }
  /** The BlendSpaceBase blend space name. */
  public get blendSpaceName(): string {
    return this.native.blendSpaceName
  }
  /** Return BlendSpaceBase blend space name. */
  public GetBlendSpaceName(): string {
    return checkSdkReturn(
      this.native.GetBlendSpaceName(),
      'BlendSpaceBase:GetBlendSpaceName .emmylua/BlendSpace.d.lua:23 #1',
      { kind: 'string' },
    )
  }
  /** Return BlendSpaceBase blend space type. */
  public GetBlendSpaceType(): string {
    return checkSdkReturn(
      this.native.GetBlendSpaceType(),
      'BlendSpaceBase:GetBlendSpaceType .emmylua/BlendSpace.d.lua:26 #1',
      { kind: 'string' },
    )
  }
}
/** 以 BlendSpaceBaseInstance 访问 BlendSpaceBase 的属性和实例方法。 */
export type BlendSpaceBase = BlendSpaceBaseInstance

/**
 * Blend space1 D，继承自 BlendSpaceBase。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class BlendSpace1DInstance {
  /** @internal */
  public readonly native: Raw.BlendSpace1D
  private constructor(value: Raw.BlendSpace1D) {
    this.native = value
  }
  /** @internal */
  public static wrap(value: Raw.BlendSpace1D): BlendSpace1DInstance {
    return new BlendSpace1DInstance(value)
  }
  /** The BlendSpace1D parameter name. */
  public get parameterName(): string {
    return this.native.parameterName
  }
  /** Return BlendSpace1D parameter name. */
  public GetParameterName(): string {
    return checkSdkReturn(
      this.native.GetParameterName(),
      'BlendSpace1D:GetParameterName .emmylua/BlendSpace.d.lua:41 #1',
      { kind: 'string' },
    )
  }
  /** Add BlendSpace1D point. */
  public AddPoint(value: number, animation: string, ...options: [speed?: number]): void {
    const [result] = this.native.AddPoint(value, animation, ...options)
    checkSdkReturn(result, 'BlendSpace1D:AddPoint .emmylua/BlendSpace.d.lua:47 #1', { kind: 'nil' })
  }
  /** Clear BlendSpace1D points. */
  public ClearPoints(): void {
    const [result] = this.native.ClearPoints()
    checkSdkReturn(result, 'BlendSpace1D:ClearPoints .emmylua/BlendSpace.d.lua:50 #1', {
      kind: 'nil',
    })
  }
}
/** 以 BlendSpace1DInstance 访问 BlendSpace1D 的属性和实例方法。 */
export type BlendSpace1D = BlendSpace1DInstance

/**
 * Blend space2D，继承自 BlendSpaceBase。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class BlendSpace2DInstance {
  /** @internal */
  public readonly native: Raw.BlendSpace2D
  private constructor(value: Raw.BlendSpace2D) {
    this.native = value
  }
  /** @internal */
  public static wrap(value: Raw.BlendSpace2D): BlendSpace2DInstance {
    return new BlendSpace2DInstance(value)
  }
  /** The BlendSpace2D parameter name X. */
  public get parameterNameX(): string {
    return this.native.parameterNameX
  }
  /** The BlendSpace2D parameter name Y. */
  public get parameterNameY(): string {
    return this.native.parameterNameY
  }
  /** Return BlendSpace2D parameter name X. */
  public GetParameterNameX(): string {
    return checkSdkReturn(
      this.native.GetParameterNameX(),
      'BlendSpace2D:GetParameterNameX .emmylua/BlendSpace.d.lua:59 #1',
      { kind: 'string' },
    )
  }
  /** Return BlendSpace2D parameter name Y. */
  public GetParameterNameY(): string {
    return checkSdkReturn(
      this.native.GetParameterNameY(),
      'BlendSpace2D:GetParameterNameY .emmylua/BlendSpace.d.lua:62 #1',
      { kind: 'string' },
    )
  }
  /** Add BlendSpace2D point. */
  public AddPoint(x: number, y: number, animation: string, ...options: [speed?: number]): void {
    const [result] = this.native.AddPoint(x, y, animation, ...options)
    checkSdkReturn(result, 'BlendSpace2D:AddPoint .emmylua/BlendSpace.d.lua:69 #1', { kind: 'nil' })
  }
  /** Clear BlendSpace2D points. */
  public ClearPoints(): void {
    const [result] = this.native.ClearPoints()
    checkSdkReturn(result, 'BlendSpace2D:ClearPoints .emmylua/BlendSpace.d.lua:72 #1', {
      kind: 'nil',
    })
  }
  /** Build BlendSpace2D triangulation. */
  public BuildTriangulation(): void {
    const [result] = this.native.BuildTriangulation()
    checkSdkReturn(result, 'BlendSpace2D:BuildTriangulation .emmylua/BlendSpace.d.lua:75 #1', {
      kind: 'nil',
    })
  }
}
/** 以 BlendSpace2DInstance 访问 BlendSpace2D 的属性和实例方法。 */
export type BlendSpace2D = BlendSpace2DInstance

/**
 * Audio buffer，继承自 RefCounted。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class AudioBufferInstance {
  /** @internal */
  public readonly native: Raw.AudioBuffer
  private constructor(value: Raw.AudioBuffer) {
    this.native = value
  }
  /** @internal */
  public static wrap(value: Raw.AudioBuffer): AudioBufferInstance {
    return new AudioBufferInstance(value)
  }
  /** Sample rate in Hz. */
  public get sampleRate(): number {
    return this.native.sampleRate
  }
  /** Number of frames (0 after Release()). */
  public get frames(): number {
    return this.native.frames
  }
  /** Duration in seconds. */
  public get duration(): number {
    return this.native.duration
  }
  /** Whether Release() freed the samples. */
  public get released(): boolean {
    return this.native.released
  }
  /** Return one channel (0 left, 1 right) of an uncompressed Sound (8 or 16 bits) as a new buffer. */
  public FromSound(sound: Sound, ...options: [channel?: number]): AudioBuffer {
    return AudioBufferInstance.wrap(
      checkSdkReturn(
        this.native.FromSound(sound.native, ...options),
        'AudioBuffer:FromSound .emmylua/AudioBuffer.d.lua:44 #1',
        { kind: 'AudioBuffer', classes: ['AudioBuffer'] },
      ),
    )
  }
  /** Return the sample rate in Hz. */
  public GetSampleRate(): number {
    return checkSdkReturn(
      this.native.GetSampleRate(),
      'AudioBuffer:GetSampleRate .emmylua/AudioBuffer.d.lua:48 #1',
      { kind: 'integer' },
    )
  }
  /** Return the number of frames (0 after Release()). */
  public GetFrames(): number {
    return checkSdkReturn(
      this.native.GetFrames(),
      'AudioBuffer:GetFrames .emmylua/AudioBuffer.d.lua:52 #1',
      { kind: 'integer' },
    )
  }
  /** Return the duration in seconds. */
  public GetDuration(): number {
    return checkSdkReturn(
      this.native.GetDuration(),
      'AudioBuffer:GetDuration .emmylua/AudioBuffer.d.lua:56 #1',
      { kind: 'number' },
    )
  }
  /** Return whether Release() freed the samples. */
  public IsReleased(): boolean {
    return checkSdkReturn(
      this.native.IsReleased(),
      'AudioBuffer:IsReleased .emmylua/AudioBuffer.d.lua:60 #1',
      { kind: 'boolean' },
    )
  }
  /** Return the largest absolute sample. */
  public GetPeak(): number {
    return checkSdkReturn(
      this.native.GetPeak(),
      'AudioBuffer:GetPeak .emmylua/AudioBuffer.d.lua:64 #1',
      { kind: 'number' },
    )
  }
  /** Return a deep copy. */
  public Clone(): AudioBuffer {
    return AudioBufferInstance.wrap(
      checkSdkReturn(this.native.Clone(), 'AudioBuffer:Clone .emmylua/AudioBuffer.d.lua:68 #1', {
        kind: 'AudioBuffer',
        classes: ['AudioBuffer'],
      }),
    )
  }
  /** Change the number of frames (at least 1, at most 120 seconds); new frames are silent. */
  public Resize(frames: number): AudioBuffer {
    return AudioBufferInstance.wrap(
      checkSdkReturn(
        this.native.Resize(frames),
        'AudioBuffer:Resize .emmylua/AudioBuffer.d.lua:73 #1',
        { kind: 'AudioBuffer', classes: ['AudioBuffer'] },
      ),
    )
  }
  /** Return the sample at a frame index (0 to frames - 1). */
  public GetSample(frame: number): number {
    return checkSdkReturn(
      this.native.GetSample(frame),
      'AudioBuffer:GetSample .emmylua/AudioBuffer.d.lua:78 #1',
      { kind: 'number' },
    )
  }
  /** Set the sample at a frame index (0 to frames - 1). */
  public SetSample(frame: number, value: number): void {
    const [result] = this.native.SetSample(frame, value)
    checkSdkReturn(result, 'AudioBuffer:SetSample .emmylua/AudioBuffer.d.lua:84 #1', {
      kind: 'nil',
    })
  }
  /** Free the samples now instead of waiting for the garbage collector; other operations raise errors afterwards. */
  public Release(): void {
    const [result] = this.native.Release()
    checkSdkReturn(result, 'AudioBuffer:Release .emmylua/AudioBuffer.d.lua:88 #1', {
      kind: 'nil',
    })
  }
  /** Set every sample to a value. */
  public Fill(value: number): AudioBuffer {
    return AudioBufferInstance.wrap(
      checkSdkReturn(this.native.Fill(value), 'AudioBuffer:Fill .emmylua/AudioBuffer.d.lua:93 #1', {
        kind: 'AudioBuffer',
        classes: ['AudioBuffer'],
      }),
    )
  }
  /** Set every sample to its time in seconds. */
  public Time(): AudioBuffer {
    return AudioBufferInstance.wrap(
      checkSdkReturn(this.native.Time(), 'AudioBuffer:Time .emmylua/AudioBuffer.d.lua:97 #1', {
        kind: 'AudioBuffer',
        classes: ['AudioBuffer'],
      }),
    )
  }
  /** Set every sample to its position in the buffer, frame / frames (0 to just below 1). */
  public Position(): AudioBuffer {
    return AudioBufferInstance.wrap(
      checkSdkReturn(
        this.native.Position(),
        'AudioBuffer:Position .emmylua/AudioBuffer.d.lua:101 #1',
        { kind: 'AudioBuffer', classes: ['AudioBuffer'] },
      ),
    )
  }
  /**
   * Add source * gain starting at atSeconds; samples beyond the end are dropped, or with wrap continue from the
   * beginning (for loops). The source needs the same sample rate and may have any length.
   */
  public Mix(
    source: AudioBuffer,
    ...options: [atSeconds?: number, gain?: number, wrap?: boolean]
  ): AudioBuffer {
    return AudioBufferInstance.wrap(
      checkSdkReturn(
        this.native.Mix(source.native, ...options),
        'AudioBuffer:Mix .emmylua/AudioBuffer.d.lua:120 #1',
        { kind: 'AudioBuffer', classes: ['AudioBuffer'] },
      ),
    )
  }
  /** Replace every sample by its sine. */
  public Sin(): AudioBuffer {
    return AudioBufferInstance.wrap(
      checkSdkReturn(this.native.Sin(), 'AudioBuffer:Sin .emmylua/AudioBuffer.d.lua:124 #1', {
        kind: 'AudioBuffer',
        classes: ['AudioBuffer'],
      }),
    )
  }
  /** Replace every sample by its exponential. */
  public Exp(): AudioBuffer {
    return AudioBufferInstance.wrap(
      checkSdkReturn(this.native.Exp(), 'AudioBuffer:Exp .emmylua/AudioBuffer.d.lua:128 #1', {
        kind: 'AudioBuffer',
        classes: ['AudioBuffer'],
      }),
    )
  }
  /** Raise every sample to a power. */
  public Pow(exponent: number): AudioBuffer {
    return AudioBufferInstance.wrap(
      checkSdkReturn(
        this.native.Pow(exponent),
        'AudioBuffer:Pow .emmylua/AudioBuffer.d.lua:133 #1',
        { kind: 'AudioBuffer', classes: ['AudioBuffer'] },
      ),
    )
  }
  /** Replace every sample by its absolute value. */
  public Abs(): AudioBuffer {
    return AudioBufferInstance.wrap(
      checkSdkReturn(this.native.Abs(), 'AudioBuffer:Abs .emmylua/AudioBuffer.d.lua:137 #1', {
        kind: 'AudioBuffer',
        classes: ['AudioBuffer'],
      }),
    )
  }
  /** Replace every sample by its hyperbolic tangent. */
  public Tanh(): AudioBuffer {
    return AudioBufferInstance.wrap(
      checkSdkReturn(this.native.Tanh(), 'AudioBuffer:Tanh .emmylua/AudioBuffer.d.lua:141 #1', {
        kind: 'AudioBuffer',
        classes: ['AudioBuffer'],
      }),
    )
  }
  /** Replace every sample by its fractional part, x - floor(x): wraps phases and times into periods. */
  public Fract(): AudioBuffer {
    return AudioBufferInstance.wrap(
      checkSdkReturn(this.native.Fract(), 'AudioBuffer:Fract .emmylua/AudioBuffer.d.lua:145 #1', {
        kind: 'AudioBuffer',
        classes: ['AudioBuffer'],
      }),
    )
  }
  /** Clamp every sample to [min, max]. */
  public Clamp(min: number, max: number): AudioBuffer {
    return AudioBufferInstance.wrap(
      checkSdkReturn(
        this.native.Clamp(min, max),
        'AudioBuffer:Clamp .emmylua/AudioBuffer.d.lua:151 #1',
        { kind: 'AudioBuffer', classes: ['AudioBuffer'] },
      ),
    )
  }
  /**
   * Add random steps: a value drawn from [min, max) at the first frame and every interval seconds, held until the
   * next step.
   */
  public AddSteps(
    random: RandomGenerator,
    interval: number,
    min: number,
    max: number,
  ): AudioBuffer {
    return AudioBufferInstance.wrap(
      checkSdkReturn(
        this.native.AddSteps(random.native, interval, min, max),
        'AudioBuffer:AddSteps .emmylua/AudioBuffer.d.lua:175 #1',
        { kind: 'AudioBuffer', classes: ['AudioBuffer'] },
      ),
    )
  }
  /** Multiply by e^(-t / tau), and by 1 - e^(-t / attack) when attack is above 0. */
  public Decay(tau: number, ...options: [attack?: number]): AudioBuffer {
    return AudioBufferInstance.wrap(
      checkSdkReturn(
        this.native.Decay(tau, ...options),
        'AudioBuffer:Decay .emmylua/AudioBuffer.d.lua:230 #1',
        { kind: 'AudioBuffer', classes: ['AudioBuffer'] },
      ),
    )
  }
  /** Fade in linearly over inSeconds and out quadratically over outSeconds, each limited to half the buffer. */
  public Fade(inSeconds: number, outSeconds: number): AudioBuffer {
    return AudioBufferInstance.wrap(
      checkSdkReturn(
        this.native.Fade(inSeconds, outSeconds),
        'AudioBuffer:Fade .emmylua/AudioBuffer.d.lua:236 #1',
        { kind: 'AudioBuffer', classes: ['AudioBuffer'] },
      ),
    )
  }
  /** Replace x by tanh(x * drive) / tanh(drive). */
  public SoftClip(drive: number): AudioBuffer {
    return AudioBufferInstance.wrap(
      checkSdkReturn(
        this.native.SoftClip(drive),
        'AudioBuffer:SoftClip .emmylua/AudioBuffer.d.lua:241 #1',
        { kind: 'AudioBuffer', classes: ['AudioBuffer'] },
      ),
    )
  }
  /** Scale so the largest absolute sample becomes peak; a silent buffer stays silent. */
  public Normalize(...options: [peak?: number]): AudioBuffer {
    return AudioBufferInstance.wrap(
      checkSdkReturn(
        this.native.Normalize(...options),
        'AudioBuffer:Normalize .emmylua/AudioBuffer.d.lua:246 #1',
        { kind: 'AudioBuffer', classes: ['AudioBuffer'] },
      ),
    )
  }
  /**
   * Make a seamless loop seconds long: the samples beyond it are crossfaded into the beginning (equal power, or
   * linear when equalPower is false) and the buffer is cut to that length.
   */
  public LoopCrossfade(seconds: number, ...options: [equalPower?: boolean]): AudioBuffer {
    return AudioBufferInstance.wrap(
      checkSdkReturn(
        this.native.LoopCrossfade(seconds, ...options),
        'AudioBuffer:LoopCrossfade .emmylua/AudioBuffer.d.lua:253 #1',
        { kind: 'AudioBuffer', classes: ['AudioBuffer'] },
      ),
    )
  }
  /** 用 sampleRate、seconds 创建 AudioBuffer。 */
  public static new(sampleRate: number, seconds: number): AudioBuffer
  /** 创建使用默认参数的 AudioBuffer。 */
  public static new(): AudioBuffer
  public static new(...args: [sampleRate: number, seconds: number] | []): AudioBuffer {
    switch (args.length) {
      case 0: {
        return AudioBufferInstance.wrap(
          checkSdkReturn(
            Raw.AudioBuffer.new(),
            'AudioBuffer.new .emmylua/AudioBuffer.d.lua:38 #1',
            { kind: 'AudioBuffer', classes: ['AudioBuffer'] },
          ),
        )
      }
      case 2: {
        const [v0, v1] = args
        return AudioBufferInstance.wrap(
          checkSdkReturn(
            Raw.AudioBuffer.new(v0, v1),
            'AudioBuffer.new .emmylua/AudioBuffer.d.lua:36 #1',
            { kind: 'AudioBuffer', classes: ['AudioBuffer'] },
          ),
        )
      }
    }
  }
  /**
   * Create a 16-bit Sound, stereo with right (same frames and sample rate); samples beyond [-1, 1] are clamped and
   * non-finite samples raise an error.
   */
  public ToSound(...args: []): Sound
  /**
   * Create a 16-bit Sound, stereo with right (same frames and sample rate); samples beyond [-1, 1] are clamped and
   * non-finite samples raise an error.
   */
  public ToSound(...args: [right: AudioBuffer]): Sound
  /**
   * Create a 16-bit Sound, stereo with right (same frames and sample rate); samples beyond [-1, 1] are clamped and
   * non-finite samples raise an error.
   */
  public ToSound(...args: [right: AudioBuffer, looped: boolean]): Sound
  public ToSound(
    ...options: [] | [right: AudioBuffer] | [right: AudioBuffer, looped: boolean]
  ): Sound {
    switch (options.length) {
      case 0: {
        return SoundInstance.wrap(
          checkSdkReturn(
            this.native.ToSound(),
            'AudioBuffer:ToSound .emmylua/AudioBuffer.d.lua:260 #1',
            { kind: 'Sound', classes: ['Sound'] },
          ),
        )
      }
      case 1: {
        const [right] = options
        return SoundInstance.wrap(
          checkSdkReturn(
            this.native.ToSound(right.native),
            'AudioBuffer:ToSound .emmylua/AudioBuffer.d.lua:260 #1',
            { kind: 'Sound', classes: ['Sound'] },
          ),
        )
      }
      case 2: {
        const [right, looped] = options
        return SoundInstance.wrap(
          checkSdkReturn(
            this.native.ToSound(right.native, looped),
            'AudioBuffer:ToSound .emmylua/AudioBuffer.d.lua:260 #1',
            { kind: 'Sound', classes: ['Sound'] },
          ),
        )
      }
    }
  }
  /** Add a constant or a buffer. */
  public Add(...args: [value: number]): AudioBuffer
  /** Add a constant or a buffer. */
  public Add(...args: [value: AudioBuffer]): AudioBuffer
  public Add(value: number | AudioBuffer): AudioBuffer {
    return AudioBufferInstance.wrap(
      checkSdkReturn(
        this.native.Add(typeof value === 'number' ? value : value.native),
        'AudioBuffer:Add .emmylua/AudioBuffer.d.lua:106 #1',
        { kind: 'AudioBuffer', classes: ['AudioBuffer'] },
      ),
    )
  }

  /** Multiply by a constant or a buffer. */
  public Multiply(...args: [value: number]): AudioBuffer
  /** Multiply by a constant or a buffer. */
  public Multiply(...args: [value: AudioBuffer]): AudioBuffer
  public Multiply(value: number | AudioBuffer): AudioBuffer {
    return AudioBufferInstance.wrap(
      checkSdkReturn(
        this.native.Multiply(typeof value === 'number' ? value : value.native),
        'AudioBuffer:Multiply .emmylua/AudioBuffer.d.lua:111 #1',
        { kind: 'AudioBuffer', classes: ['AudioBuffer'] },
      ),
    )
  }

  /**
   * Add gain * sin(multiplier * phase + offset), with the phase read per sample from a buffer: harmonics of one
   * phase without temporary buffers.
   */
  public AddSin(
    phase: AudioBuffer,
    multiplier?: number,
    offset?: number,
    gain?: AudioLevel,
  ): AudioBuffer {
    return AudioBufferInstance.wrap(
      checkSdkReturn(
        this.native.AddSin(phase.native, multiplier, offset, gain?.native),
        'AudioBuffer:AddSin .emmylua/AudioBuffer.d.lua:160 #1',
        { kind: 'AudioBuffer', classes: ['AudioBuffer'] },
      ),
    )
  }

  /** Add white noise in [-gain, gain). */
  public AddNoise(random: ApiMath.RandomGeneratorInstance, gain?: AudioLevel): AudioBuffer {
    return AudioBufferInstance.wrap(
      checkSdkReturn(
        this.native.AddNoise(random.native, gain?.native),
        'AudioBuffer:AddNoise .emmylua/AudioBuffer.d.lua:166 #1',
        { kind: 'AudioBuffer', classes: ['AudioBuffer'] },
      ),
    )
  }

  /**
   * Add an oscillator (WAVE_SINE, WAVE_SAW, WAVE_SQUARE or WAVE_TRIANGLE, not band-limited). The phase is in
   * cycles and advances by frequency / sampleRate before each sample.
   */
  public AddOscillator(
    wave: number,
    frequency: AudioLevel,
    phase?: number,
    gain?: AudioLevel,
  ): AudioBuffer {
    return AudioBufferInstance.wrap(
      checkSdkReturn(
        this.native.AddOscillator(wave, frequency.native, phase, gain?.native),
        'AudioBuffer:AddOscillator .emmylua/AudioBuffer.d.lua:184 #1',
        { kind: 'AudioBuffer', classes: ['AudioBuffer'] },
      ),
    )
  }

  /**
   * Add decaying sines, one per mode { frequency (Hz), decay (time constant in seconds), amplitude }, each with a
   * random phase (zero without a generator); modes above 0.46 times the sample rate are skipped. The sum fades in
   * over attack seconds. For struck metal, glass and bells.
   */
  public AddModes(
    modes: ReadonlyArray<ReadonlyArray<number>>,
    random?: ApiMath.RandomGeneratorInstance,
    attack?: number,
  ): AudioBuffer {
    return AudioBufferInstance.wrap(
      checkSdkReturn(
        this.native.AddModes(modes, random?.native, attack),
        'AudioBuffer:AddModes .emmylua/AudioBuffer.d.lua:193 #1',
        { kind: 'AudioBuffer', classes: ['AudioBuffer'] },
      ),
    )
  }

  /**
   * Add count grains of noise, each decaying as e^(-decay t / length). Options (default): from (0) and to (the
   * buffer's duration) bound the start times; fall (1) is the exponent of the start distribution, above 1 crowding
   * grains towards from; minLength (0.001) and maxLength (0.004, at most 120) in seconds; minGain (0.2) and maxGain
   * (1) with gainCurve (1) as the exponent of the amplitude distribution, above 1 making loud grains rarer;
   * gainDecay (0, off) is a time constant over which amplitudes fall with the start time; decay (4); wrap (false)
   * continues grains past the end from the beginning, for loops. For debris, sparks, droplets and rain.
   */
  public AddGrains(
    random: ApiMath.RandomGeneratorInstance,
    count: number,
    options?: GrainOptions,
  ): AudioBuffer {
    return AudioBufferInstance.wrap(
      checkSdkReturn(
        this.native.AddGrains(random.native, count, options?.native),
        'AudioBuffer:AddGrains .emmylua/AudioBuffer.d.lua:205 #1',
        { kind: 'AudioBuffer', classes: ['AudioBuffer'] },
      ),
    )
  }

  /**
   * Filter with a biquad: BIQUAD_LOWPASS, BIQUAD_HIGHPASS or BIQUAD_BANDPASS (0 dB peak). The frequency is clamped
   * to [10, 0.47 * sampleRate]; q defaults to 0.7071. With a per-sample frequency or q, the coefficients are
   * recomputed every options.interval frames (default 32). With options.passes above 1 (default 1), the earlier
   * passes only warm the filter state up, so a looping buffer starts with the state its end leaves.
   */
  public Biquad(
    kind: number,
    frequency: AudioLevel,
    q?: AudioLevel,
    options?: FilterOptions,
  ): AudioBuffer {
    return AudioBufferInstance.wrap(
      checkSdkReturn(
        this.native.Biquad(kind, frequency.native, q?.native, options?.native),
        'AudioBuffer:Biquad .emmylua/AudioBuffer.d.lua:216 #1',
        { kind: 'AudioBuffer', classes: ['AudioBuffer'] },
      ),
    )
  }

  /**
   * Filter with a one-pole lowpass, y += (x - y) * (1 - e^(-2 pi frequency / sampleRate)), starting from
   * options.initial (default 0). With a per-sample frequency the coefficient is recomputed every options.interval
   * frames (default 32).
   */
  public OnePole(frequency: AudioLevel, options?: PoleOptions): AudioBuffer {
    return AudioBufferInstance.wrap(
      checkSdkReturn(
        this.native.OnePole(frequency.native, options?.native),
        'AudioBuffer:OnePole .emmylua/AudioBuffer.d.lua:224 #1',
        { kind: 'AudioBuffer', classes: ['AudioBuffer'] },
      ),
    )
  }
}
/** 以 AudioBufferInstance 访问 AudioBuffer 的属性和实例方法。 */
export type AudioBuffer = AudioBufferInstance

/** 用 sampleRate、seconds 创建 AudioBuffer。 */
export function AudioBuffer(sampleRate: number, seconds: number): AudioBuffer
/** 创建使用默认参数的 AudioBuffer。 */
export function AudioBuffer(): AudioBuffer
export function AudioBuffer(...values: [sampleRate: number, seconds: number] | []): AudioBuffer {
  switch (values.length) {
    case 0: {
      return AudioBufferInstance.wrap(
        checkSdkReturn(Raw.AudioBuffer(), 'AudioBuffer .emmylua/AudioBuffer.d.lua:29 #1', {
          kind: 'AudioBuffer',
          classes: ['AudioBuffer'],
        }),
      )
    }
    case 2: {
      const [arg0, arg1] = values
      return AudioBufferInstance.wrap(
        checkSdkReturn(
          Raw.AudioBuffer(arg0, arg1),
          'AudioBuffer .emmylua/AudioBuffer.d.lua:28 #1',
          { kind: 'AudioBuffer', classes: ['AudioBuffer'] },
        ),
      )
    }
  }
}

/**
 * Audio gain effect，继承自 AudioEffect。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class AudioGainEffectInstance {
  /** @internal */
  public readonly native: Raw.AudioGainEffect
  private constructor(value: Raw.AudioGainEffect) {
    this.native = value
  }
  /** @internal */
  public static wrap(value: Raw.AudioGainEffect): AudioGainEffectInstance {
    return new AudioGainEffectInstance(value)
  }
  /** Gain, 0 or more. */
  public get gain(): number {
    return this.native.gain
  }
  /** Set gain for AudioGainEffect. Gain, 0 or more. */
  public set gain(value: number) {
    this.native.gain = value
  }
  /** Set the gain (0 or more; other values are ignored). */
  public SetGain(gain: number): void {
    const [result] = this.native.SetGain(gain)
    checkSdkReturn(result, 'AudioGainEffect:SetGain .emmylua/AudioEffect.d.lua:38 #1', {
      kind: 'nil',
    })
  }
  /** Return the gain. */
  public GetGain(): number {
    return checkSdkReturn(
      this.native.GetGain(),
      'AudioGainEffect:GetGain .emmylua/AudioEffect.d.lua:42 #1',
      { kind: 'number' },
    )
  }
  /** 用 gain 创建 AudioGainEffect。 */
  public static new(...options: [gain?: number]): AudioGainEffect {
    if (options.length === 0)
      return AudioGainEffectInstance.wrap(
        checkSdkReturn(
          Raw.AudioGainEffect.new(),
          'AudioGainEffect.new .emmylua/AudioEffect.d.lua:33 #1',
          { kind: 'AudioGainEffect', classes: ['AudioGainEffect'] },
        ),
      )
    return AudioGainEffectInstance.wrap(
      checkSdkReturn(
        Raw.AudioGainEffect.new(...options),
        'AudioGainEffect.new .emmylua/AudioEffect.d.lua:31 #1',
        { kind: 'AudioGainEffect', classes: ['AudioGainEffect'] },
      ),
    )
  }
}
/** 以 AudioGainEffectInstance 访问 AudioGainEffect 的属性和实例方法。 */
export type AudioGainEffect = AudioGainEffectInstance
/** 用 gain 创建 AudioGainEffect。 */
export function AudioGainEffect(...options: [gain?: number]): AudioGainEffect {
  if (options.length === 0)
    return AudioGainEffectInstance.wrap(
      checkSdkReturn(Raw.AudioGainEffect(), 'AudioGainEffect .emmylua/AudioEffect.d.lua:27 #1', {
        kind: 'AudioGainEffect',
        classes: ['AudioGainEffect'],
      }),
    )
  return AudioGainEffectInstance.wrap(
    checkSdkReturn(
      Raw.AudioGainEffect(...options),
      'AudioGainEffect .emmylua/AudioEffect.d.lua:26 #1',
      { kind: 'AudioGainEffect', classes: ['AudioGainEffect'] },
    ),
  )
}

/**
 * Audio biquad effect，继承自 AudioEffect。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class AudioBiquadEffectInstance {
  /** @internal */
  public readonly native: Raw.AudioBiquadEffect
  private constructor(value: Raw.AudioBiquadEffect) {
    this.native = value
  }
  /** @internal */
  public static wrap(value: Raw.AudioBiquadEffect): AudioBiquadEffectInstance {
    return new AudioBiquadEffectInstance(value)
  }
  /** Response: BIQUAD_LOWPASS, BIQUAD_HIGHPASS or BIQUAD_BANDPASS. */
  public get type(): number {
    return this.native.type
  }
  /** Set type for AudioBiquadEffect. Response: BIQUAD_LOWPASS, BIQUAD_HIGHPASS or BIQUAD_BANDPASS. */
  public set type(value: number) {
    this.native.type = value
  }
  /** Cutoff or centre frequency in Hz. */
  public get frequency(): number {
    return this.native.frequency
  }
  /** Set frequency for AudioBiquadEffect. Cutoff or centre frequency in Hz. */
  public set frequency(value: number) {
    this.native.frequency = value
  }
  /** Linear q. */
  public get q(): number {
    return this.native.q
  }
  /** Set q for AudioBiquadEffect. Linear q. */
  public set q(value: number) {
    this.native.q = value
  }
  /** Set the response. */
  public SetType(typeValue: number): void {
    const [result] = this.native.SetType(typeValue)
    checkSdkReturn(result, 'AudioBiquadEffect:SetType .emmylua/AudioEffect.d.lua:58 #1', {
      kind: 'nil',
    })
  }
  /** Return the response. */
  public GetType(): number {
    return checkSdkReturn(
      this.native.GetType(),
      'AudioBiquadEffect:GetType .emmylua/AudioEffect.d.lua:62 #1',
      { kind: 'integer' },
    )
  }
  /** Set the cutoff or centre frequency in Hz (above 0; other values are ignored). */
  public SetFrequency(frequency: number): void {
    const [result] = this.native.SetFrequency(frequency)
    checkSdkReturn(result, 'AudioBiquadEffect:SetFrequency .emmylua/AudioEffect.d.lua:67 #1', {
      kind: 'nil',
    })
  }
  /** Return the cutoff or centre frequency in Hz. */
  public GetFrequency(): number {
    return checkSdkReturn(
      this.native.GetFrequency(),
      'AudioBiquadEffect:GetFrequency .emmylua/AudioEffect.d.lua:71 #1',
      { kind: 'number' },
    )
  }
  /** Set the linear q (above 0; other values are ignored). For WebAudio's lowpass or highpass Q in dB, pass 10^(Q / 20). */
  public SetQ(q: number): void {
    const [result] = this.native.SetQ(q)
    checkSdkReturn(result, 'AudioBiquadEffect:SetQ .emmylua/AudioEffect.d.lua:76 #1', {
      kind: 'nil',
    })
  }
  /** Return the linear q. */
  public GetQ(): number {
    return checkSdkReturn(
      this.native.GetQ(),
      'AudioBiquadEffect:GetQ .emmylua/AudioEffect.d.lua:80 #1',
      { kind: 'number' },
    )
  }
  /** 创建使用默认参数的 AudioBiquadEffect。 */
  public static new(): AudioBiquadEffect {
    return AudioBiquadEffectInstance.wrap(
      checkSdkReturn(
        Raw.AudioBiquadEffect.new(),
        'AudioBiquadEffect.new .emmylua/AudioEffect.d.lua:53 #1',
        { kind: 'AudioBiquadEffect', classes: ['AudioBiquadEffect'] },
      ),
    )
  }
}
/** 以 AudioBiquadEffectInstance 访问 AudioBiquadEffect 的属性和实例方法。 */
export type AudioBiquadEffect = AudioBiquadEffectInstance
/** 创建使用默认参数的 AudioBiquadEffect。 */
export function AudioBiquadEffect(): AudioBiquadEffect {
  return AudioBiquadEffectInstance.wrap(
    checkSdkReturn(Raw.AudioBiquadEffect(), 'AudioBiquadEffect .emmylua/AudioEffect.d.lua:47 #1', {
      kind: 'AudioBiquadEffect',
      classes: ['AudioBiquadEffect'],
    }),
  )
}

/**
 * Audio compressor effect，继承自 AudioEffect。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class AudioCompressorEffectInstance {
  /** @internal */
  public readonly native: Raw.AudioCompressorEffect
  private constructor(value: Raw.AudioCompressorEffect) {
    this.native = value
  }
  /** @internal */
  public static wrap(value: Raw.AudioCompressorEffect): AudioCompressorEffectInstance {
    return new AudioCompressorEffectInstance(value)
  }
  /** Threshold in dB, -100 to 0. */
  public get threshold(): number {
    return this.native.threshold
  }
  /** Set threshold for AudioCompressorEffect. Threshold in dB, -100 to 0. */
  public set threshold(value: number) {
    this.native.threshold = value
  }
  /** Knee width in dB, 0 to 40. */
  public get knee(): number {
    return this.native.knee
  }
  /** Set knee for AudioCompressorEffect. Knee width in dB, 0 to 40. */
  public set knee(value: number) {
    this.native.knee = value
  }
  /** Ratio, 1 to 20. */
  public get ratio(): number {
    return this.native.ratio
  }
  /** Set ratio for AudioCompressorEffect. Ratio, 1 to 20. */
  public set ratio(value: number) {
    this.native.ratio = value
  }
  /** Attack time in seconds, 0 to 1. */
  public get attack(): number {
    return this.native.attack
  }
  /** Set attack for AudioCompressorEffect. Attack time in seconds, 0 to 1. */
  public set attack(value: number) {
    this.native.attack = value
  }
  /** Release time in seconds, 0 to 1. */
  public get release(): number {
    return this.native.release
  }
  /** Set release for AudioCompressorEffect. Release time in seconds, 0 to 1. */
  public set release(value: number) {
    this.native.release = value
  }
  /** Set the threshold in dB, -100 to 0. */
  public SetThreshold(db: number): void {
    const [result] = this.native.SetThreshold(db)
    checkSdkReturn(result, 'AudioCompressorEffect:SetThreshold .emmylua/AudioEffect.d.lua:98 #1', {
      kind: 'nil',
    })
  }
  /** Return the threshold in dB. */
  public GetThreshold(): number {
    return checkSdkReturn(
      this.native.GetThreshold(),
      'AudioCompressorEffect:GetThreshold .emmylua/AudioEffect.d.lua:102 #1',
      { kind: 'number' },
    )
  }
  /** Set the knee width in dB, 0 to 40. */
  public SetKnee(db: number): void {
    const [result] = this.native.SetKnee(db)
    checkSdkReturn(result, 'AudioCompressorEffect:SetKnee .emmylua/AudioEffect.d.lua:107 #1', {
      kind: 'nil',
    })
  }
  /** Return the knee width in dB. */
  public GetKnee(): number {
    return checkSdkReturn(
      this.native.GetKnee(),
      'AudioCompressorEffect:GetKnee .emmylua/AudioEffect.d.lua:111 #1',
      { kind: 'number' },
    )
  }
  /** Set the ratio, 1 to 20. */
  public SetRatio(ratio: number): void {
    const [result] = this.native.SetRatio(ratio)
    checkSdkReturn(result, 'AudioCompressorEffect:SetRatio .emmylua/AudioEffect.d.lua:116 #1', {
      kind: 'nil',
    })
  }
  /** Return the ratio. */
  public GetRatio(): number {
    return checkSdkReturn(
      this.native.GetRatio(),
      'AudioCompressorEffect:GetRatio .emmylua/AudioEffect.d.lua:120 #1',
      { kind: 'number' },
    )
  }
  /** Set the attack time in seconds, 0 to 1. */
  public SetAttack(seconds: number): void {
    const [result] = this.native.SetAttack(seconds)
    checkSdkReturn(result, 'AudioCompressorEffect:SetAttack .emmylua/AudioEffect.d.lua:125 #1', {
      kind: 'nil',
    })
  }
  /** Return the attack time in seconds. */
  public GetAttack(): number {
    return checkSdkReturn(
      this.native.GetAttack(),
      'AudioCompressorEffect:GetAttack .emmylua/AudioEffect.d.lua:129 #1',
      { kind: 'number' },
    )
  }
  /** Set the release time in seconds, 0 to 1. */
  public SetRelease(seconds: number): void {
    const [result] = this.native.SetRelease(seconds)
    checkSdkReturn(result, 'AudioCompressorEffect:SetRelease .emmylua/AudioEffect.d.lua:134 #1', {
      kind: 'nil',
    })
  }
  /** Return the release time in seconds. */
  public GetRelease(): number {
    return checkSdkReturn(
      this.native.GetRelease(),
      'AudioCompressorEffect:GetRelease .emmylua/AudioEffect.d.lua:138 #1',
      { kind: 'number' },
    )
  }
  /** 创建使用默认参数的 AudioCompressorEffect。 */
  public static new(): AudioCompressorEffect {
    return AudioCompressorEffectInstance.wrap(
      checkSdkReturn(
        Raw.AudioCompressorEffect.new(),
        'AudioCompressorEffect.new .emmylua/AudioEffect.d.lua:93 #1',
        { kind: 'AudioCompressorEffect', classes: ['AudioCompressorEffect'] },
      ),
    )
  }
}
/** 以 AudioCompressorEffectInstance 访问 AudioCompressorEffect 的属性和实例方法。 */
export type AudioCompressorEffect = AudioCompressorEffectInstance
/** 创建使用默认参数的 AudioCompressorEffect。 */
export function AudioCompressorEffect(): AudioCompressorEffect {
  return AudioCompressorEffectInstance.wrap(
    checkSdkReturn(
      Raw.AudioCompressorEffect(),
      'AudioCompressorEffect .emmylua/AudioEffect.d.lua:85 #1',
      { kind: 'AudioCompressorEffect', classes: ['AudioCompressorEffect'] },
    ),
  )
}

/**
 * Audio soft clip effect，继承自 AudioEffect。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class AudioSoftClipEffectInstance {
  /** @internal */
  public readonly native: Raw.AudioSoftClipEffect
  private constructor(value: Raw.AudioSoftClipEffect) {
    this.native = value
  }
  /** @internal */
  public static wrap(value: Raw.AudioSoftClipEffect): AudioSoftClipEffectInstance {
    return new AudioSoftClipEffectInstance(value)
  }
  /** Threshold in [0, 1). */
  public get threshold(): number {
    return this.native.threshold
  }
  /** Set threshold for AudioSoftClipEffect. Threshold in [0, 1). */
  public set threshold(value: number) {
    this.native.threshold = value
  }
  /** Set the threshold in [0, 1) (other values are ignored). */
  public SetThreshold(threshold: number): void {
    const [result] = this.native.SetThreshold(threshold)
    checkSdkReturn(result, 'AudioSoftClipEffect:SetThreshold .emmylua/AudioEffect.d.lua:155 #1', {
      kind: 'nil',
    })
  }
  /** Return the threshold. */
  public GetThreshold(): number {
    return checkSdkReturn(
      this.native.GetThreshold(),
      'AudioSoftClipEffect:GetThreshold .emmylua/AudioEffect.d.lua:159 #1',
      { kind: 'number' },
    )
  }
  /** 用 threshold 创建 AudioSoftClipEffect。 */
  public static new(...options: [threshold?: number]): AudioSoftClipEffect {
    if (options.length === 0)
      return AudioSoftClipEffectInstance.wrap(
        checkSdkReturn(
          Raw.AudioSoftClipEffect.new(),
          'AudioSoftClipEffect.new .emmylua/AudioEffect.d.lua:150 #1',
          { kind: 'AudioSoftClipEffect', classes: ['AudioSoftClipEffect'] },
        ),
      )
    return AudioSoftClipEffectInstance.wrap(
      checkSdkReturn(
        Raw.AudioSoftClipEffect.new(...options),
        'AudioSoftClipEffect.new .emmylua/AudioEffect.d.lua:148 #1',
        { kind: 'AudioSoftClipEffect', classes: ['AudioSoftClipEffect'] },
      ),
    )
  }
}
/** 以 AudioSoftClipEffectInstance 访问 AudioSoftClipEffect 的属性和实例方法。 */
export type AudioSoftClipEffect = AudioSoftClipEffectInstance
/** 用 threshold 创建 AudioSoftClipEffect。 */
export function AudioSoftClipEffect(...options: [threshold?: number]): AudioSoftClipEffect {
  if (options.length === 0)
    return AudioSoftClipEffectInstance.wrap(
      checkSdkReturn(
        Raw.AudioSoftClipEffect(),
        'AudioSoftClipEffect .emmylua/AudioEffect.d.lua:144 #1',
        { kind: 'AudioSoftClipEffect', classes: ['AudioSoftClipEffect'] },
      ),
    )
  return AudioSoftClipEffectInstance.wrap(
    checkSdkReturn(
      Raw.AudioSoftClipEffect(...options),
      'AudioSoftClipEffect .emmylua/AudioEffect.d.lua:143 #1',
      { kind: 'AudioSoftClipEffect', classes: ['AudioSoftClipEffect'] },
    ),
  )
}

/**
 * Audio reverb effect，继承自 AudioEffect。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class AudioReverbEffectInstance {
  /** @internal */
  public readonly native: Raw.AudioReverbEffect
  private constructor(value: Raw.AudioReverbEffect) {
    this.native = value
  }
  /** @internal */
  public static wrap(value: Raw.AudioReverbEffect): AudioReverbEffectInstance {
    return new AudioReverbEffectInstance(value)
  }
  /** Delay before the late reverb in seconds. */
  public get preDelay(): number {
    return this.native.preDelay
  }
  /** Set pre delay for AudioReverbEffect. Delay before the late reverb in seconds. */
  public set preDelay(value: number) {
    this.native.preDelay = value
  }
  /** Decay time (T60) in seconds. */
  public get decayTime(): number {
    return this.native.decayTime
  }
  /** Set decay time for AudioReverbEffect. Decay time (T60) in seconds. */
  public set decayTime(value: number) {
    this.native.decayTime = value
  }
  /** High-frequency damping, 0 to 0.95. */
  public get damping(): number {
    return this.native.damping
  }
  /** Set damping for AudioReverbEffect. High-frequency damping, 0 to 0.95. */
  public set damping(value: number) {
    this.native.damping = value
  }
  /** Room size, 0.1 to 3. */
  public get roomSize(): number {
    return this.native.roomSize
  }
  /** Set room size for AudioReverbEffect. Room size, 0.1 to 3. */
  public set roomSize(value: number) {
    this.native.roomSize = value
  }
  /** Stereo width, 0 to 1. */
  public get width(): number {
    return this.native.width
  }
  /** Set width for AudioReverbEffect. Stereo width, 0 to 1. */
  public set width(value: number) {
    this.native.width = value
  }
  /** Gain of the late reverb. */
  public get lateGain(): number {
    return this.native.lateGain
  }
  /** Set late gain for AudioReverbEffect. Gain of the late reverb. */
  public set lateGain(value: number) {
    this.native.lateGain = value
  }
  /** Set the delay before the late reverb, 0 to 0.5 seconds. */
  public SetPreDelay(seconds: number): void {
    const [result] = this.native.SetPreDelay(seconds)
    checkSdkReturn(result, 'AudioReverbEffect:SetPreDelay .emmylua/AudioEffect.d.lua:178 #1', {
      kind: 'nil',
    })
  }
  /** Return the pre-delay in seconds. */
  public GetPreDelay(): number {
    return checkSdkReturn(
      this.native.GetPreDelay(),
      'AudioReverbEffect:GetPreDelay .emmylua/AudioEffect.d.lua:182 #1',
      { kind: 'number' },
    )
  }
  /** Set the decay time (T60, the time to fall by 60 dB) of low frequencies, 0.1 to 30 seconds. */
  public SetDecayTime(seconds: number): void {
    const [result] = this.native.SetDecayTime(seconds)
    checkSdkReturn(result, 'AudioReverbEffect:SetDecayTime .emmylua/AudioEffect.d.lua:187 #1', {
      kind: 'nil',
    })
  }
  /** Return the decay time in seconds. */
  public GetDecayTime(): number {
    return checkSdkReturn(
      this.native.GetDecayTime(),
      'AudioReverbEffect:GetDecayTime .emmylua/AudioEffect.d.lua:191 #1',
      { kind: 'number' },
    )
  }
  /** Set how much faster high frequencies decay, 0 to 0.95: their decay time is decayTime * (1 - damping). */
  public SetDamping(damping: number): void {
    const [result] = this.native.SetDamping(damping)
    checkSdkReturn(result, 'AudioReverbEffect:SetDamping .emmylua/AudioEffect.d.lua:196 #1', {
      kind: 'nil',
    })
  }
  /** Return the damping. */
  public GetDamping(): number {
    return checkSdkReturn(
      this.native.GetDamping(),
      'AudioReverbEffect:GetDamping .emmylua/AudioEffect.d.lua:200 #1',
      { kind: 'number' },
    )
  }
  /** Set the room size, 0.1 to 3: scales the delays (larger rooms have sparser, slower echoes); the decay time stays. */
  public SetRoomSize(size: number): void {
    const [result] = this.native.SetRoomSize(size)
    checkSdkReturn(result, 'AudioReverbEffect:SetRoomSize .emmylua/AudioEffect.d.lua:205 #1', {
      kind: 'nil',
    })
  }
  /** Return the room size. */
  public GetRoomSize(): number {
    return checkSdkReturn(
      this.native.GetRoomSize(),
      'AudioReverbEffect:GetRoomSize .emmylua/AudioEffect.d.lua:209 #1',
      { kind: 'number' },
    )
  }
  /** Set the stereo width of the reverb, 0 (mono) to 1. */
  public SetWidth(width: number): void {
    const [result] = this.native.SetWidth(width)
    checkSdkReturn(result, 'AudioReverbEffect:SetWidth .emmylua/AudioEffect.d.lua:214 #1', {
      kind: 'nil',
    })
  }
  /** Return the width. */
  public GetWidth(): number {
    return checkSdkReturn(
      this.native.GetWidth(),
      'AudioReverbEffect:GetWidth .emmylua/AudioEffect.d.lua:218 #1',
      { kind: 'number' },
    )
  }
  /** Set the gain of the late reverb (0 or more); the early reflections have their own gains. */
  public SetLateGain(gain: number): void {
    const [result] = this.native.SetLateGain(gain)
    checkSdkReturn(result, 'AudioReverbEffect:SetLateGain .emmylua/AudioEffect.d.lua:223 #1', {
      kind: 'nil',
    })
  }
  /** Return the gain of the late reverb. */
  public GetLateGain(): number {
    return checkSdkReturn(
      this.native.GetLateGain(),
      'AudioReverbEffect:GetLateGain .emmylua/AudioEffect.d.lua:227 #1',
      { kind: 'number' },
    )
  }
  /** Remove the early reflections. */
  public ClearReflections(): void {
    const [result] = this.native.ClearReflections()
    checkSdkReturn(result, 'AudioReverbEffect:ClearReflections .emmylua/AudioEffect.d.lua:241 #1', {
      kind: 'nil',
    })
  }
  /** 创建使用默认参数的 AudioReverbEffect。 */
  public static new(): AudioReverbEffect {
    return AudioReverbEffectInstance.wrap(
      checkSdkReturn(
        Raw.AudioReverbEffect.new(),
        'AudioReverbEffect.new .emmylua/AudioEffect.d.lua:173 #1',
        { kind: 'AudioReverbEffect', classes: ['AudioReverbEffect'] },
      ),
    )
  }
  /**
   * Replace the early reflections with a list of { time (s, 0 to 1), gain, pan (-1 left to 1 right) }, at most 32.
   * Each is a copy of the input after its time, panned with equal power. An empty list removes them.
   */
  public SetReflections(reflections: ReadonlyArray<ReadonlyArray<number>>): void {
    const [result] = this.native.SetReflections(reflections)
    checkSdkReturn(result, 'AudioReverbEffect:SetReflections .emmylua/AudioEffect.d.lua:233 #1', {
      kind: 'nil',
    })
  }

  /** Return the early reflections as { time, gain, pan } lists. */
  public GetReflections(): ReadonlyArray<ReadonlyArray<number>> {
    return checkSdkReturn(
      this.native.GetReflections(),
      'AudioReverbEffect:GetReflections .emmylua/AudioEffect.d.lua:237 #1',
      { kind: 'array', element: { kind: 'array', element: { kind: 'number' } } },
    ).map((value) => value)
  }
}
/** 以 AudioReverbEffectInstance 访问 AudioReverbEffect 的属性和实例方法。 */
export type AudioReverbEffect = AudioReverbEffectInstance
/** 创建使用默认参数的 AudioReverbEffect。 */
export function AudioReverbEffect(): AudioReverbEffect {
  return AudioReverbEffectInstance.wrap(
    checkSdkReturn(Raw.AudioReverbEffect(), 'AudioReverbEffect .emmylua/AudioEffect.d.lua:164 #1', {
      kind: 'AudioReverbEffect',
      classes: ['AudioReverbEffect'],
    }),
  )
}

/**
 * Bias parameters，用于访问引擎资源数据。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class BiasParametersInstance {
  /** @internal */
  public readonly native: Raw.BiasParameters
  private constructor(value: Raw.BiasParameters) {
    this.native = value
  }
  /** @internal */
  public static wrap(value: Raw.BiasParameters): BiasParametersInstance {
    return new BiasParametersInstance(value)
  }
  /** The BiasParameters constant bias. */
  public get constantBias(): number {
    return this.native.constantBias
  }
  /** The BiasParameters slope scaled bias. */
  public get slopeScaledBias(): number {
    return this.native.slopeScaledBias
  }
  /** The BiasParameters normal offset. */
  public get normalOffset(): number {
    return this.native.normalOffset
  }
  /** 创建使用默认参数的 BiasParameters。 */
  public static new(): BiasParameters
  /** 用 constantBias、slopeScaledBias、normalOffset 创建 BiasParameters。 */
  public static new(
    constantBias: number,
    slopeScaledBias: number,
    ...options: [normalOffset?: number]
  ): BiasParameters
  public static new(
    ...args: [] | [constantBias: number, slopeScaledBias: number, normalOffset?: number]
  ): BiasParameters {
    if (args.length === 0)
      return BiasParametersInstance.wrap(
        checkSdkReturn(Raw.BiasParameters.new(), 'BiasParameters.new .emmylua/Light.d.lua:27 #1', {
          kind: 'BiasParameters',
          classes: ['BiasParameters'],
        }),
      )
    const [constantBias, slopeScaledBias, ...options] = args
    return BiasParametersInstance.wrap(
      checkSdkReturn(
        Raw.BiasParameters.new(constantBias, slopeScaledBias, ...options),
        'BiasParameters.new .emmylua/Light.d.lua:25 #1',
        { kind: 'BiasParameters', classes: ['BiasParameters'] },
      ),
    )
  }
}
/** 以 BiasParametersInstance 访问 BiasParameters 的属性和实例方法。 */
export type BiasParameters = BiasParametersInstance
/** 创建使用默认参数的 BiasParameters。 */
export function BiasParameters(): BiasParameters
/** 用 constantBias、slopeScaledBias、normalOffset 创建 BiasParameters。 */
export function BiasParameters(
  constantBias: number,
  slopeScaledBias: number,
  ...options: [normalOffset?: number]
): BiasParameters
export function BiasParameters(
  ...args: [] | [constantBias: number, slopeScaledBias: number, normalOffset?: number]
): BiasParameters {
  if (args.length === 0)
    return BiasParametersInstance.wrap(
      checkSdkReturn(Raw.BiasParameters(), 'BiasParameters .emmylua/Light.d.lua:19 #1', {
        kind: 'BiasParameters',
        classes: ['BiasParameters'],
      }),
    )
  const [constantBias, slopeScaledBias, ...options] = args
  return BiasParametersInstance.wrap(
    checkSdkReturn(
      Raw.BiasParameters(constantBias, slopeScaledBias, ...options),
      'BiasParameters .emmylua/Light.d.lua:18 #1',
      { kind: 'BiasParameters', classes: ['BiasParameters'] },
    ),
  )
}

/**
 * Cascade parameters，用于访问引擎资源数据。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class CascadeParametersInstance {
  /** @internal */
  public readonly native: Raw.CascadeParameters
  private constructor(value: Raw.CascadeParameters) {
    this.native = value
  }
  /** @internal */
  public static wrap(value: Raw.CascadeParameters): CascadeParametersInstance {
    return new CascadeParametersInstance(value)
  }
  /** The CascadeParameters fade start. */
  public get fadeStart(): number {
    return this.native.fadeStart
  }
  /** The CascadeParameters bias auto adjust. */
  public get biasAutoAdjust(): number {
    return this.native.biasAutoAdjust
  }
  /** 创建使用默认参数的 CascadeParameters。 */
  public static new(): CascadeParameters
  /** 用 split1、split2、split3、split4、fadeStart、biasAutoAdjust 创建 CascadeParameters。 */
  public static new(
    split1: number,
    split2: number,
    split3: number,
    split4: number,
    fadeStart: number,
    ...options: [biasAutoAdjust?: number]
  ): CascadeParameters
  public static new(
    ...args:
      | []
      | [
          split1: number,
          split2: number,
          split3: number,
          split4: number,
          fadeStart: number,
          biasAutoAdjust?: number,
        ]
  ): CascadeParameters {
    if (args.length === 0)
      return CascadeParametersInstance.wrap(
        checkSdkReturn(
          Raw.CascadeParameters.new(),
          'CascadeParameters.new .emmylua/Light.d.lua:40 #1',
          { kind: 'CascadeParameters', classes: ['CascadeParameters'] },
        ),
      )
    const [split1, split2, split3, split4, fadeStart, ...options] = args
    return CascadeParametersInstance.wrap(
      checkSdkReturn(
        Raw.CascadeParameters.new(split1, split2, split3, split4, fadeStart, ...options),
        'CascadeParameters.new .emmylua/Light.d.lua:38 #1',
        { kind: 'CascadeParameters', classes: ['CascadeParameters'] },
      ),
    )
  }
}
/** 以 CascadeParametersInstance 访问 CascadeParameters 的属性和实例方法。 */
export type CascadeParameters = CascadeParametersInstance
/** 创建使用默认参数的 CascadeParameters。 */
export function CascadeParameters(): CascadeParameters
/** 用 split1、split2、split3、split4、fadeStart、biasAutoAdjust 创建 CascadeParameters。 */
export function CascadeParameters(
  split1: number,
  split2: number,
  split3: number,
  split4: number,
  fadeStart: number,
  ...options: [biasAutoAdjust?: number]
): CascadeParameters
export function CascadeParameters(
  ...args:
    | []
    | [
        split1: number,
        split2: number,
        split3: number,
        split4: number,
        fadeStart: number,
        biasAutoAdjust?: number,
      ]
): CascadeParameters {
  if (args.length === 0)
    return CascadeParametersInstance.wrap(
      checkSdkReturn(Raw.CascadeParameters(), 'CascadeParameters .emmylua/Light.d.lua:33 #1', {
        kind: 'CascadeParameters',
        classes: ['CascadeParameters'],
      }),
    )
  const [split1, split2, split3, split4, fadeStart, ...options] = args
  return CascadeParametersInstance.wrap(
    checkSdkReturn(
      Raw.CascadeParameters(split1, split2, split3, split4, fadeStart, ...options),
      'CascadeParameters .emmylua/Light.d.lua:32 #1',
      { kind: 'CascadeParameters', classes: ['CascadeParameters'] },
    ),
  )
}

/**
 * Focus parameters，用于访问引擎资源数据。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class FocusParametersInstance {
  /** @internal */
  public readonly native: Raw.FocusParameters
  private constructor(value: Raw.FocusParameters) {
    this.native = value
  }
  /** @internal */
  public static wrap(value: Raw.FocusParameters): FocusParametersInstance {
    return new FocusParametersInstance(value)
  }
  /** 是否拥有焦点。 */
  public get focus(): boolean {
    return this.native.focus
  }
  /** Whether non uniform is enabled for FocusParameters. */
  public get nonUniform(): boolean {
    return this.native.nonUniform
  }
  /** 是否自动调整尺寸。 */
  public get autoSize(): boolean {
    return this.native.autoSize
  }
  /** The FocusParameters quantize. */
  public get quantize(): number {
    return this.native.quantize
  }
  /** The FocusParameters minimum view. */
  public get minView(): number {
    return this.native.minView
  }
  /** 用 focus、nonUniform、autoSize、quantize、minView 创建 FocusParameters。 */
  public static new(
    focus: boolean,
    nonUniform: boolean,
    autoSize: boolean,
    quantize: number,
    minView: number,
  ): FocusParameters
  /** 创建使用默认参数的 FocusParameters。 */
  public static new(): FocusParameters
  public static new(
    ...args:
      | [focus: boolean, nonUniform: boolean, autoSize: boolean, quantize: number, minView: number]
      | []
  ): FocusParameters {
    switch (args.length) {
      case 0: {
        return FocusParametersInstance.wrap(
          checkSdkReturn(
            Raw.FocusParameters.new(),
            'FocusParameters.new .emmylua/Light.d.lua:56 #1',
            { kind: 'FocusParameters', classes: ['FocusParameters'] },
          ),
        )
      }
      case 5: {
        const [v0, v1, v2, v3, v4] = args
        return FocusParametersInstance.wrap(
          checkSdkReturn(
            Raw.FocusParameters.new(v0, v1, v2, v3, v4),
            'FocusParameters.new .emmylua/Light.d.lua:54 #1',
            { kind: 'FocusParameters', classes: ['FocusParameters'] },
          ),
        )
      }
    }
  }
}
/** 以 FocusParametersInstance 访问 FocusParameters 的属性和实例方法。 */
export type FocusParameters = FocusParametersInstance

/** 用 focus、nonUniform、autoSize、quantize、minView 创建 FocusParameters。 */
export function FocusParameters(
  focus: boolean,
  nonUniform: boolean,
  autoSize: boolean,
  quantize: number,
  minView: number,
): FocusParameters
/** 创建使用默认参数的 FocusParameters。 */
export function FocusParameters(): FocusParameters
export function FocusParameters(
  ...values:
    [focus: boolean, nonUniform: boolean, autoSize: boolean, quantize: number, minView: number] | []
): FocusParameters {
  switch (values.length) {
    case 0: {
      return FocusParametersInstance.wrap(
        checkSdkReturn(Raw.FocusParameters(), 'FocusParameters .emmylua/Light.d.lua:46 #1', {
          kind: 'FocusParameters',
          classes: ['FocusParameters'],
        }),
      )
    }
    case 5: {
      const [arg0, arg1, arg2, arg3, arg4] = values
      return FocusParametersInstance.wrap(
        checkSdkReturn(
          Raw.FocusParameters(arg0, arg1, arg2, arg3, arg4),
          'FocusParameters .emmylua/Light.d.lua:45 #1',
          { kind: 'FocusParameters', classes: ['FocusParameters'] },
        ),
      )
    }
  }
}

/**
 * Float curve key，用于访问引擎资源数据。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class FloatCurveKeyInstance {
  /** @internal */
  public readonly native: Raw.FloatCurveKey
  private constructor(value: Raw.FloatCurveKey) {
    this.native = value
  }
  /** @internal */
  public static wrap(value: Raw.FloatCurveKey): FloatCurveKeyInstance {
    return new FloatCurveKeyInstance(value)
  }
  /** Serialized as "Time". */
  public get time(): number {
    return this.native.time
  }
  /** Serialized as "Value". */
  public get value(): number {
    return this.native.value
  }
  /** Serialized as "Interp Mode". */
  public get interpMode(): number {
    return this.native.interpMode
  }
  /** Serialized as "Tangent Mode". */
  public get tangentMode(): number {
    return this.native.tangentMode
  }
  /** Serialized as "Arrive Tangent". */
  public get arriveTangent(): number {
    return this.native.arriveTangent
  }
  /** Serialized as "Leave Tangent". */
  public get leaveTangent(): number {
    return this.native.leaveTangent
  }
  /** Serialized as "Tangent Weight Mode". */
  public get tangentWeightMode(): number {
    return this.native.tangentWeightMode
  }
  /** Serialized as "Arrive Tangent Weight". */
  public get arriveTangentWeight(): number {
    return this.native.arriveTangentWeight
  }
  /** Serialized as "Leave Tangent Weight". */
  public get leaveTangentWeight(): number {
    return this.native.leaveTangentWeight
  }
  /** 创建使用默认参数的 FloatCurveKey。 */
  public static new(): FloatCurveKey
  /** 用 time、value、interpMode 创建 FloatCurveKey。 */
  public static new(time: number, value: number, ...options: [interpMode?: number]): FloatCurveKey
  public static new(
    ...args: [] | [time: number, value: number, interpMode?: number]
  ): FloatCurveKey {
    if (args.length === 0)
      return FloatCurveKeyInstance.wrap(
        checkSdkReturn(
          Raw.FloatCurveKey.new(),
          'FloatCurveKey.new .emmylua/FloatCurve.d.lua:82 #1',
          { kind: 'FloatCurveKey', classes: ['FloatCurveKey'] },
        ),
      )
    const [time, value, ...options] = args
    return FloatCurveKeyInstance.wrap(
      checkSdkReturn(
        Raw.FloatCurveKey.new(time, value, ...options),
        'FloatCurveKey.new .emmylua/FloatCurve.d.lua:80 #1',
        { kind: 'FloatCurveKey', classes: ['FloatCurveKey'] },
      ),
    )
  }
}
/** 以 FloatCurveKeyInstance 访问 FloatCurveKey 的属性和实例方法。 */
export type FloatCurveKey = FloatCurveKeyInstance
/** 创建使用默认参数的 FloatCurveKey。 */
export function FloatCurveKey(): FloatCurveKey
/** 用 time、value、interpMode 创建 FloatCurveKey。 */
export function FloatCurveKey(
  time: number,
  value: number,
  ...options: [interpMode?: number]
): FloatCurveKey
export function FloatCurveKey(
  ...args: [] | [time: number, value: number, interpMode?: number]
): FloatCurveKey {
  if (args.length === 0)
    return FloatCurveKeyInstance.wrap(
      checkSdkReturn(Raw.FloatCurveKey(), 'FloatCurveKey .emmylua/FloatCurve.d.lua:68 #1', {
        kind: 'FloatCurveKey',
        classes: ['FloatCurveKey'],
      }),
    )
  const [time, value, ...options] = args
  return FloatCurveKeyInstance.wrap(
    checkSdkReturn(
      Raw.FloatCurveKey(time, value, ...options),
      'FloatCurveKey .emmylua/FloatCurve.d.lua:67 #1',
      { kind: 'FloatCurveKey', classes: ['FloatCurveKey'] },
    ),
  )
}

/**
 * Float curve，用于访问引擎资源数据。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class FloatCurveInstance {
  /** @internal */
  public readonly native: Raw.FloatCurve
  private constructor(value: Raw.FloatCurve) {
    this.native = value
  }
  /** @internal */
  public static wrap(value: Raw.FloatCurve): FloatCurveInstance {
    return new FloatCurveInstance(value)
  }
  /** The FloatCurve number of keys. */
  public get numKeys(): number {
    return this.native.numKeys
  }
  /** The FloatCurve pre infinity extrap. */
  public get preInfinityExtrap(): number {
    return this.native.preInfinityExtrap
  }
  /** Set the FloatCurve pre infinity extrap. */
  public set preInfinityExtrap(value: number) {
    this.native.preInfinityExtrap = value
  }
  /** The FloatCurve post infinity extrap. */
  public get postInfinityExtrap(): number {
    return this.native.postInfinityExtrap
  }
  /** Set the FloatCurve post infinity extrap. */
  public set postInfinityExtrap(value: number) {
    this.native.postInfinityExtrap = value
  }
  /** The FloatCurve tension. */
  public get tension(): number {
    return this.native.tension
  }
  /** Set the FloatCurve tension. */
  public set tension(value: number) {
    this.native.tension = value
  }
  /** Empty curves and non-finite time return defaultValue. */
  public Eval(time: number, ...options: [defaultValue?: number]): number {
    return checkSdkReturn(
      this.native.Eval(time, ...options),
      'FloatCurve:Eval .emmylua/FloatCurve.d.lua:103 #1',
      { kind: 'number' },
    )
  }
  /** Add or replace by time; returns the sorted zero-based index. Out-of-range enums and negative weights are clamped; a non-finite time is rejected and returns M_MAX_UNSIGNED. Serialized as "Keys". */
  public AddKey(key: FloatCurveKey): number {
    return checkSdkReturn(
      this.native.AddKey(key.native),
      'FloatCurve:AddKey .emmylua/FloatCurve.d.lua:108 #1',
      { kind: 'integer' },
    )
  }
  /** Set FloatCurve key. */
  public SetKey(index: number, key: FloatCurveKey): boolean {
    return checkSdkReturn(
      this.native.SetKey(index, key.native),
      'FloatCurve:SetKey .emmylua/FloatCurve.d.lua:113 #1',
      { kind: 'boolean' },
    )
  }
  /** Return FloatCurve key. */
  public GetKey(index: number): FloatCurveKey {
    return FloatCurveKeyInstance.wrap(
      checkSdkReturn(
        this.native.GetKey(index),
        'FloatCurve:GetKey .emmylua/FloatCurve.d.lua:117 #1',
        { kind: 'FloatCurveKey', classes: ['FloatCurveKey'] },
      ),
    )
  }
  /** Remove FloatCurve key. */
  public RemoveKey(index: number): boolean {
    return checkSdkReturn(
      this.native.RemoveKey(index),
      'FloatCurve:RemoveKey .emmylua/FloatCurve.d.lua:121 #1',
      { kind: 'boolean' },
    )
  }
  /** Clear FloatCurve keys. */
  public ClearKeys(): void {
    const [result] = this.native.ClearKeys()
    checkSdkReturn(result, 'FloatCurve:ClearKeys .emmylua/FloatCurve.d.lua:124 #1', { kind: 'nil' })
  }
  /** Return FloatCurve number of keys. */
  public GetNumKeys(): number {
    return checkSdkReturn(
      this.native.GetNumKeys(),
      'FloatCurve:GetNumKeys .emmylua/FloatCurve.d.lua:127 #1',
      { kind: 'integer' },
    )
  }
  /** Serialized as "Pre Infinity Extrap". */
  public SetPreInfinityExtrap(mode: number): void {
    const [result] = this.native.SetPreInfinityExtrap(mode)
    checkSdkReturn(result, 'FloatCurve:SetPreInfinityExtrap .emmylua/FloatCurve.d.lua:132 #1', {
      kind: 'nil',
    })
  }
  /** Return FloatCurve pre infinity extrap. */
  public GetPreInfinityExtrap(): number {
    return checkSdkReturn(
      this.native.GetPreInfinityExtrap(),
      'FloatCurve:GetPreInfinityExtrap .emmylua/FloatCurve.d.lua:135 #1',
      { kind: 'integer' },
    )
  }
  /** Serialized as "Post Infinity Extrap". */
  public SetPostInfinityExtrap(mode: number): void {
    const [result] = this.native.SetPostInfinityExtrap(mode)
    checkSdkReturn(result, 'FloatCurve:SetPostInfinityExtrap .emmylua/FloatCurve.d.lua:140 #1', {
      kind: 'nil',
    })
  }
  /** Return FloatCurve post infinity extrap. */
  public GetPostInfinityExtrap(): number {
    return checkSdkReturn(
      this.native.GetPostInfinityExtrap(),
      'FloatCurve:GetPostInfinityExtrap .emmylua/FloatCurve.d.lua:143 #1',
      { kind: 'integer' },
    )
  }
  /** Serialized as "Tension". */
  public SetTension(tension: number): void {
    const [result] = this.native.SetTension(tension)
    checkSdkReturn(result, 'FloatCurve:SetTension .emmylua/FloatCurve.d.lua:148 #1', {
      kind: 'nil',
    })
  }
  /** Return FloatCurve tension. */
  public GetTension(): number {
    return checkSdkReturn(
      this.native.GetTension(),
      'FloatCurve:GetTension .emmylua/FloatCurve.d.lua:151 #1',
      { kind: 'number' },
    )
  }
  /** 从已有的 FloatCurve 创建副本。 */
  public static new(...args: [other: FloatCurve]): FloatCurve
  /** 创建使用默认参数的 FloatCurve。 */
  public static new(...args: []): FloatCurve
  public static new(...args: [other: FloatCurve] | []): FloatCurve {
    switch (args.length) {
      case 0: {
        return FloatCurveInstance.wrap(
          checkSdkReturn(Raw.FloatCurve.new(), 'FloatCurve.new .emmylua/FloatCurve.d.lua:97 #1', {
            kind: 'FloatCurve',
            classes: ['FloatCurve'],
          }),
        )
      }
      case 1: {
        const [v0] = args
        return FloatCurveInstance.wrap(
          checkSdkReturn(
            Raw.FloatCurve.new(v0.native),
            'FloatCurve.new .emmylua/FloatCurve.d.lua:95 #1',
            { kind: 'FloatCurve', classes: ['FloatCurve'] },
          ),
        )
      }
    }
  }
}
/** 以 FloatCurveInstance 访问 FloatCurve 的属性和实例方法。 */
export type FloatCurve = FloatCurveInstance

/** 从已有的 FloatCurve 创建副本。 */
export function FloatCurve(...args: [other: FloatCurve]): FloatCurve
/** 创建使用默认参数的 FloatCurve。 */
export function FloatCurve(...args: []): FloatCurve
export function FloatCurve(...values: [other: FloatCurve] | []): FloatCurve {
  switch (values.length) {
    case 0: {
      return FloatCurveInstance.wrap(
        checkSdkReturn(Raw.FloatCurve(), 'FloatCurve .emmylua/FloatCurve.d.lua:88 #1', {
          kind: 'FloatCurve',
          classes: ['FloatCurve'],
        }),
      )
    }
    case 1: {
      const [arg0] = values
      return FloatCurveInstance.wrap(
        checkSdkReturn(Raw.FloatCurve(arg0.native), 'FloatCurve .emmylua/FloatCurve.d.lua:87 #1', {
          kind: 'FloatCurve',
          classes: ['FloatCurve'],
        }),
      )
    }
  }
}

/**
 * Geometry，继承自 Object。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class GeometryInstance {
  /** @internal */
  public readonly native: Raw.Geometry
  private constructor(value: Raw.Geometry) {
    this.native = value
  }
  /** @internal */
  public static wrap(value: Raw.Geometry): GeometryInstance {
    return new GeometryInstance(value)
  }
  /** The Geometry number of vertex buffers. */
  public get numVertexBuffers(): number {
    return this.native.numVertexBuffers
  }
  /** Set the Geometry number of vertex buffers. */
  public set numVertexBuffers(value: number) {
    this.native.numVertexBuffers = value
  }
  /** The Geometry index buffer. */
  public get indexBuffer(): IndexBuffer {
    return IndexBufferInstance.wrap(this.native.indexBuffer)
  }
  /** Set the Geometry index buffer. */
  public set indexBuffer(value: IndexBuffer) {
    this.native.indexBuffer = value.native
  }
  /** The Geometry primitive type. */
  public get primitiveType(): number {
    return this.native.primitiveType
  }
  /** The Geometry index start. */
  public get indexStart(): number {
    return this.native.indexStart
  }
  /** The Geometry index count. */
  public get indexCount(): number {
    return this.native.indexCount
  }
  /** The Geometry vertex start. */
  public get vertexStart(): number {
    return this.native.vertexStart
  }
  /** The Geometry vertex count. */
  public get vertexCount(): number {
    return this.native.vertexCount
  }
  /** The Geometry lod distance. */
  public get lodDistance(): number {
    return this.native.lodDistance
  }
  /** Set the Geometry lod distance. */
  public set lodDistance(value: number) {
    this.native.lodDistance = value
  }
  /** 是否内容为空。 */
  public get empty(): boolean {
    return this.native.empty
  }
  /** Set Geometry number of vertex buffers. */
  public SetNumVertexBuffers(num: number): boolean {
    return checkSdkReturn(
      this.native.SetNumVertexBuffers(num),
      'Geometry:SetNumVertexBuffers .emmylua/Geometry.d.lua:22 #1',
      { kind: 'boolean' },
    )
  }
  /** Set Geometry vertex buffer. */
  public SetVertexBuffer(index: number, buffer: VertexBuffer): boolean {
    return checkSdkReturn(
      this.native.SetVertexBuffer(index, buffer.native),
      'Geometry:SetVertexBuffer .emmylua/Geometry.d.lua:27 #1',
      { kind: 'boolean' },
    )
  }
  /** Set Geometry index buffer. */
  public SetIndexBuffer(buffer: IndexBuffer): void {
    const [result] = this.native.SetIndexBuffer(buffer.native)
    checkSdkReturn(result, 'Geometry:SetIndexBuffer .emmylua/Geometry.d.lua:31 #1', { kind: 'nil' })
  }
  /** Set Geometry draw range. */
  public SetDrawRange(
    typeValue: number,
    indexStart: number,
    indexCount: number,
    ...options: [getUsedVertexRange?: boolean]
  ): boolean {
    return checkSdkReturn(
      this.native.SetDrawRange(typeValue, indexStart, indexCount, ...options),
      'Geometry:SetDrawRange .emmylua/Geometry.d.lua:38 #1',
      { kind: 'boolean' },
    )
  }
  /** Set Geometry lod distance. */
  public SetLodDistance(distance: number): void {
    const [result] = this.native.SetLodDistance(distance)
    checkSdkReturn(result, 'Geometry:SetLodDistance .emmylua/Geometry.d.lua:51 #1', { kind: 'nil' })
  }
  /** Return Geometry number of vertex buffers. */
  public GetNumVertexBuffers(): number {
    return checkSdkReturn(
      this.native.GetNumVertexBuffers(),
      'Geometry:GetNumVertexBuffers .emmylua/Geometry.d.lua:54 #1',
      { kind: 'integer' },
    )
  }
  /** Return Geometry vertex buffer. */
  public GetVertexBuffer(index: number): VertexBuffer {
    return VertexBufferInstance.wrap(
      checkSdkReturn(
        this.native.GetVertexBuffer(index),
        'Geometry:GetVertexBuffer .emmylua/Geometry.d.lua:58 #1',
        { kind: 'VertexBuffer', classes: ['VertexBuffer'] },
      ),
    )
  }
  /** Return Geometry index buffer. */
  public GetIndexBuffer(): IndexBuffer {
    return IndexBufferInstance.wrap(
      checkSdkReturn(
        this.native.GetIndexBuffer(),
        'Geometry:GetIndexBuffer .emmylua/Geometry.d.lua:61 #1',
        { kind: 'IndexBuffer', classes: ['IndexBuffer'] },
      ),
    )
  }
  /** Return Geometry primitive type. */
  public GetPrimitiveType(): number {
    return checkSdkReturn(
      this.native.GetPrimitiveType(),
      'Geometry:GetPrimitiveType .emmylua/Geometry.d.lua:64 #1',
      { kind: 'integer' },
    )
  }
  /** Return Geometry index start. */
  public GetIndexStart(): number {
    return checkSdkReturn(
      this.native.GetIndexStart(),
      'Geometry:GetIndexStart .emmylua/Geometry.d.lua:67 #1',
      { kind: 'integer' },
    )
  }
  /** Return Geometry index count. */
  public GetIndexCount(): number {
    return checkSdkReturn(
      this.native.GetIndexCount(),
      'Geometry:GetIndexCount .emmylua/Geometry.d.lua:70 #1',
      { kind: 'integer' },
    )
  }
  /** Return Geometry vertex start. */
  public GetVertexStart(): number {
    return checkSdkReturn(
      this.native.GetVertexStart(),
      'Geometry:GetVertexStart .emmylua/Geometry.d.lua:73 #1',
      { kind: 'integer' },
    )
  }
  /** Return Geometry vertex count. */
  public GetVertexCount(): number {
    return checkSdkReturn(
      this.native.GetVertexCount(),
      'Geometry:GetVertexCount .emmylua/Geometry.d.lua:76 #1',
      { kind: 'integer' },
    )
  }
  /** Return Geometry lod distance. */
  public GetLodDistance(): number {
    return checkSdkReturn(
      this.native.GetLodDistance(),
      'Geometry:GetLodDistance .emmylua/Geometry.d.lua:79 #1',
      { kind: 'number' },
    )
  }
  /** 判断当前是否为空。 */
  public IsEmpty(): boolean {
    return checkSdkReturn(this.native.IsEmpty(), 'Geometry:IsEmpty .emmylua/Geometry.d.lua:82 #1', {
      kind: 'boolean',
    })
  }
  /** 创建使用默认参数的 Geometry。 */
  public static new(): Geometry {
    return GeometryInstance.wrap(
      checkSdkReturn(Raw.Geometry.new(), 'Geometry.new .emmylua/Geometry.d.lua:18 #1', {
        kind: 'Geometry',
        classes: ['Geometry'],
      }),
    )
  }
  /** Set Geometry draw range by vertex start. */
  public SetDrawRangeByVertexStart(
    typeValue: number,
    indexStart: number,
    indexCount: number,
    vertexStart: number,
    vertexCount: number,
    ...options: [checkIllegal?: boolean]
  ): boolean {
    return checkSdkReturn(
      this.native.SetDrawRange(
        typeValue,
        indexStart,
        indexCount,
        vertexStart,
        vertexCount,
        ...options,
      ),
      'Geometry:SetDrawRange .emmylua/Geometry.d.lua:47 #1',
      { kind: 'boolean' },
    )
  }
}
/** 以 GeometryInstance 访问 Geometry 的属性和实例方法。 */
export type Geometry = GeometryInstance
/** 创建使用默认参数的 Geometry。 */
export function Geometry(): Geometry {
  return GeometryInstance.wrap(
    checkSdkReturn(Raw.Geometry(), 'Geometry .emmylua/Geometry.d.lua:6 #1', {
      kind: 'Geometry',
      classes: ['Geometry'],
    }),
  )
}

/**
 * Vertex element，用于描述顶点缓冲区的数据布局。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class VertexElementInstance {
  /** @internal */
  public readonly native: Raw.VertexElement
  private constructor(value: Raw.VertexElement) {
    this.native = value
  }
  /** @internal */
  public static wrap(value: Raw.VertexElement): VertexElementInstance {
    return new VertexElementInstance(value)
  }
  /** The VertexElement type. */
  public get type(): number {
    return this.native.type
  }
  /** The VertexElement semantic. */
  public get semantic(): number {
    return this.native.semantic
  }
  /** unsigned char */
  public get index(): number {
    return this.native.index
  }
  /** Whether per instance is enabled for VertexElement. */
  public get perInstance(): boolean {
    return this.native.perInstance
  }
  /** The VertexElement offset. */
  public get offset(): number {
    return this.native.offset
  }
  /** 创建使用默认参数的 VertexElement。 */
  public static new(): VertexElement
  /** 用 typeValue、semantic、index、perInstance 创建 VertexElement。 */
  public static new(
    typeValue: number,
    semantic: number,
    ...options: [index?: number, perInstance?: boolean]
  ): VertexElement
  public static new(
    ...args: [] | [typeValue: number, semantic: number, index?: number, perInstance?: boolean]
  ): VertexElement {
    if (args.length === 0)
      return VertexElementInstance.wrap(
        checkSdkReturn(
          Raw.VertexElement.new(),
          'VertexElement.new .emmylua/GraphicsDefs.d.lua:449 #1',
          { kind: 'VertexElement', classes: ['VertexElement'] },
        ),
      )
    const [typeValue, semantic, ...options] = args
    return VertexElementInstance.wrap(
      checkSdkReturn(
        Raw.VertexElement.new(typeValue, semantic, ...options),
        'VertexElement.new .emmylua/GraphicsDefs.d.lua:447 #1',
        { kind: 'VertexElement', classes: ['VertexElement'] },
      ),
    )
  }
}
/** 以 VertexElementInstance 访问 VertexElement 的属性和实例方法。 */
export type VertexElement = VertexElementInstance
/** 创建使用默认参数的 VertexElement。 */
export function VertexElement(): VertexElement
/** 用 typeValue、semantic、index、perInstance 创建 VertexElement。 */
export function VertexElement(
  typeValue: number,
  semantic: number,
  ...options: [index?: number, perInstance?: boolean]
): VertexElement
export function VertexElement(
  ...args: [] | [typeValue: number, semantic: number, index?: number, perInstance?: boolean]
): VertexElement {
  if (args.length === 0)
    return VertexElementInstance.wrap(
      checkSdkReturn(Raw.VertexElement(), 'VertexElement .emmylua/GraphicsDefs.d.lua:439 #1', {
        kind: 'VertexElement',
        classes: ['VertexElement'],
      }),
    )
  const [typeValue, semantic, ...options] = args
  return VertexElementInstance.wrap(
    checkSdkReturn(
      Raw.VertexElement(typeValue, semantic, ...options),
      'VertexElement .emmylua/GraphicsDefs.d.lua:438 #1',
      { kind: 'VertexElement', classes: ['VertexElement'] },
    ),
  )
}

/**
 * Index buffer，继承自 Object。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class IndexBufferInstance {
  /** @internal */
  public readonly native: Raw.IndexBuffer
  private constructor(value: Raw.IndexBuffer) {
    this.native = value
  }
  /** @internal */
  public static wrap(value: Raw.IndexBuffer): IndexBufferInstance {
    return new IndexBufferInstance(value)
  }
  /** Whether shadowed is enabled for IndexBuffer. */
  public get shadowed(): boolean {
    return this.native.shadowed
  }
  /** Enable or disable shadowed for IndexBuffer. */
  public set shadowed(value: boolean) {
    this.native.shadowed = value
  }
  /** 是否允许动态更新。 */
  public get dynamic(): boolean {
    return this.native.dynamic
  }
  /** The IndexBuffer index count. */
  public get indexCount(): number {
    return this.native.indexCount
  }
  /** The IndexBuffer index size. */
  public get indexSize(): number {
    return this.native.indexSize
  }
  /** Set IndexBuffer shadowed. */
  public SetShadowed(enable: boolean): void {
    const [result] = this.native.SetShadowed(enable)
    checkSdkReturn(result, 'IndexBuffer:SetShadowed .emmylua/IndexBuffer.d.lua:17 #1', {
      kind: 'nil',
    })
  }
  /** Set IndexBuffer size. */
  public SetSize(
    indexCount: number,
    largeIndices: boolean,
    ...options: [dynamic?: boolean]
  ): boolean {
    return checkSdkReturn(
      this.native.SetSize(indexCount, largeIndices, ...options),
      'IndexBuffer:SetSize .emmylua/IndexBuffer.d.lua:23 #1',
      { kind: 'boolean' },
    )
  }
  /** Set IndexBuffer data. */
  public SetData(data: VectorBuffer): boolean {
    return checkSdkReturn(
      this.native.SetData(data.native),
      'IndexBuffer:SetData .emmylua/IndexBuffer.d.lua:27 #1',
      { kind: 'boolean' },
    )
  }
  /** Set IndexBuffer data range. */
  public SetDataRange(
    data: VectorBuffer,
    start: number,
    count: number,
    ...options: [discard?: boolean]
  ): boolean {
    return checkSdkReturn(
      this.native.SetDataRange(data.native, start, count, ...options),
      'IndexBuffer:SetDataRange .emmylua/IndexBuffer.d.lua:34 #1',
      { kind: 'boolean' },
    )
  }
  /** Return IndexBuffer data. */
  public GetData(): VectorBuffer {
    return VectorBufferInstance.wrap(
      checkSdkReturn(
        this.native.GetData(),
        'IndexBuffer:GetData .emmylua/IndexBuffer.d.lua:37 #1',
        { kind: 'VectorBuffer', classes: ['VectorBuffer'] },
      ),
    )
  }
  /** Check whether IndexBuffer is shadowed. */
  public IsShadowed(): boolean {
    return checkSdkReturn(
      this.native.IsShadowed(),
      'IndexBuffer:IsShadowed .emmylua/IndexBuffer.d.lua:40 #1',
      { kind: 'boolean' },
    )
  }
  /** 判断是否允许动态更新。 */
  public IsDynamic(): boolean {
    return checkSdkReturn(
      this.native.IsDynamic(),
      'IndexBuffer:IsDynamic .emmylua/IndexBuffer.d.lua:43 #1',
      { kind: 'boolean' },
    )
  }
  /** Return IndexBuffer index count. */
  public GetIndexCount(): number {
    return checkSdkReturn(
      this.native.GetIndexCount(),
      'IndexBuffer:GetIndexCount .emmylua/IndexBuffer.d.lua:46 #1',
      { kind: 'integer' },
    )
  }
  /** Return IndexBuffer index size. */
  public GetIndexSize(): number {
    return checkSdkReturn(
      this.native.GetIndexSize(),
      'IndexBuffer:GetIndexSize .emmylua/IndexBuffer.d.lua:49 #1',
      { kind: 'integer' },
    )
  }
  /** 创建使用默认参数的 IndexBuffer。 */
  public static new(): IndexBuffer {
    return IndexBufferInstance.wrap(
      checkSdkReturn(Raw.IndexBuffer.new(), 'IndexBuffer.new .emmylua/IndexBuffer.d.lua:13 #1', {
        kind: 'IndexBuffer',
        classes: ['IndexBuffer'],
      }),
    )
  }
}
/** 以 IndexBufferInstance 访问 IndexBuffer 的属性和实例方法。 */
export type IndexBuffer = IndexBufferInstance
/** 创建使用默认参数的 IndexBuffer。 */
export function IndexBuffer(): IndexBuffer {
  return IndexBufferInstance.wrap(
    checkSdkReturn(Raw.IndexBuffer(), 'IndexBuffer .emmylua/IndexBuffer.d.lua:6 #1', {
      kind: 'IndexBuffer',
      classes: ['IndexBuffer'],
    }),
  )
}

/**
 * Vertex buffer，继承自 Object。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class VertexBufferInstance {
  /** @internal */
  public readonly native: Raw.VertexBuffer
  private constructor(value: Raw.VertexBuffer) {
    this.native = value
  }
  /** @internal */
  public static wrap(value: Raw.VertexBuffer): VertexBufferInstance {
    return new VertexBufferInstance(value)
  }
  /** Whether shadowed is enabled for VertexBuffer. */
  public get shadowed(): boolean {
    return this.native.shadowed
  }
  /** Enable or disable shadowed for VertexBuffer. */
  public set shadowed(value: boolean) {
    this.native.shadowed = value
  }
  /** 是否允许动态更新。 */
  public get dynamic(): boolean {
    return this.native.dynamic
  }
  /** The VertexBuffer vertex count. */
  public get vertexCount(): number {
    return this.native.vertexCount
  }
  /** The VertexBuffer vertex size. */
  public get vertexSize(): number {
    return this.native.vertexSize
  }
  /** The VertexBuffer element mask. */
  public get elementMask(): number {
    return this.native.elementMask
  }
  /** Set VertexBuffer shadowed. */
  public SetShadowed(enable: boolean): void {
    const [result] = this.native.SetShadowed(enable)
    checkSdkReturn(result, 'VertexBuffer:SetShadowed .emmylua/VertexBuffer.d.lua:18 #1', {
      kind: 'nil',
    })
  }
  /** Set VertexBuffer size. */
  public SetSize(
    vertexCount: number,
    elements: ReadonlyArray<VertexElement>,
    ...options: [dynamic?: boolean]
  ): boolean {
    return checkSdkReturn(
      this.native.SetSize(
        vertexCount,
        elements.map((v) => v.native),
        ...options,
      ),
      'VertexBuffer:SetSize .emmylua/VertexBuffer.d.lua:24 #1',
      { kind: 'boolean' },
    )
  }
  /** Set VertexBuffer data. */
  public SetData(data: VectorBuffer): boolean {
    return checkSdkReturn(
      this.native.SetData(data.native),
      'VertexBuffer:SetData .emmylua/VertexBuffer.d.lua:34 #1',
      { kind: 'boolean' },
    )
  }
  /** Set VertexBuffer data range. */
  public SetDataRange(
    data: VectorBuffer,
    start: number,
    count: number,
    ...options: [discard?: boolean]
  ): boolean {
    return checkSdkReturn(
      this.native.SetDataRange(data.native, start, count, ...options),
      'VertexBuffer:SetDataRange .emmylua/VertexBuffer.d.lua:41 #1',
      { kind: 'boolean' },
    )
  }
  /** Return VertexBuffer data. */
  public GetData(): VectorBuffer {
    return VectorBufferInstance.wrap(
      checkSdkReturn(
        this.native.GetData(),
        'VertexBuffer:GetData .emmylua/VertexBuffer.d.lua:44 #1',
        { kind: 'VectorBuffer', classes: ['VectorBuffer'] },
      ),
    )
  }
  /** Check whether VertexBuffer is shadowed. */
  public IsShadowed(): boolean {
    return checkSdkReturn(
      this.native.IsShadowed(),
      'VertexBuffer:IsShadowed .emmylua/VertexBuffer.d.lua:47 #1',
      { kind: 'boolean' },
    )
  }
  /** 判断是否允许动态更新。 */
  public IsDynamic(): boolean {
    return checkSdkReturn(
      this.native.IsDynamic(),
      'VertexBuffer:IsDynamic .emmylua/VertexBuffer.d.lua:50 #1',
      { kind: 'boolean' },
    )
  }
  /** Return VertexBuffer vertex count. */
  public GetVertexCount(): number {
    return checkSdkReturn(
      this.native.GetVertexCount(),
      'VertexBuffer:GetVertexCount .emmylua/VertexBuffer.d.lua:53 #1',
      { kind: 'integer' },
    )
  }
  /** Return VertexBuffer vertex size. */
  public GetVertexSize(): number {
    return checkSdkReturn(
      this.native.GetVertexSize(),
      'VertexBuffer:GetVertexSize .emmylua/VertexBuffer.d.lua:56 #1',
      { kind: 'integer' },
    )
  }
  /** Return VertexBuffer elements. */
  public GetElements(): ReadonlyArray<VertexElement> {
    return checkSdkReturn(
      this.native.GetElements(),
      'VertexBuffer:GetElements .emmylua/VertexBuffer.d.lua:59 #1',
      { kind: 'array', element: { kind: 'VertexElement', classes: ['VertexElement'] } },
    ).map((v) => VertexElementInstance.wrap(v))
  }
  /**
   * Check for element on VertexBuffer.
   * @param options - index — unsigned char
   */
  public HasElement(semantic: number, ...options: [index?: number]): boolean {
    return checkSdkReturn(
      this.native.HasElement(semantic, ...options),
      'VertexBuffer:HasElement .emmylua/VertexBuffer.d.lua:64 #1',
      { kind: 'boolean' },
    )
  }
  /**
   * Return VertexBuffer element offset.
   * @param options - index — unsigned char
   */
  public GetElementOffset(semantic: number, ...options: [index?: number]): number {
    return checkSdkReturn(
      this.native.GetElementOffset(semantic, ...options),
      'VertexBuffer:GetElementOffset .emmylua/VertexBuffer.d.lua:75 #1',
      { kind: 'integer' },
    )
  }
  /** Return VertexBuffer element mask. */
  public GetElementMask(): number {
    return checkSdkReturn(
      this.native.GetElementMask(),
      'VertexBuffer:GetElementMask .emmylua/VertexBuffer.d.lua:84 #1',
      { kind: 'integer' },
    )
  }
  /** 创建使用默认参数的 VertexBuffer。 */
  public static new(): VertexBuffer {
    return VertexBufferInstance.wrap(
      checkSdkReturn(Raw.VertexBuffer.new(), 'VertexBuffer.new .emmylua/VertexBuffer.d.lua:14 #1', {
        kind: 'VertexBuffer',
        classes: ['VertexBuffer'],
      }),
    )
  }
  /** Set VertexBuffer size by dimensions. */
  public SetSizeByDimensions(
    vertexCount: number,
    elementMask: number,
    ...options: [dynamic?: boolean]
  ): boolean {
    return checkSdkReturn(
      this.native.SetSize(vertexCount, elementMask, ...options),
      'VertexBuffer:SetSize .emmylua/VertexBuffer.d.lua:30 #1',
      { kind: 'boolean' },
    )
  }

  /**
   * Check for element by type on VertexBuffer.
   * @param options - index — unsigned char
   */
  public HasElementByType(
    typeValue: number,
    semantic: number,
    ...options: [index?: number]
  ): boolean {
    return checkSdkReturn(
      this.native.HasElement(typeValue, semantic, ...options),
      'VertexBuffer:HasElement .emmylua/VertexBuffer.d.lua:70 #1',
      { kind: 'boolean' },
    )
  }

  /**
   * Return VertexBuffer element offset by type.
   * @param options - index — unsigned char
   */
  public GetElementOffsetByType(
    typeValue: number,
    semantic: number,
    ...options: [index?: number]
  ): number {
    return checkSdkReturn(
      this.native.GetElementOffset(typeValue, semantic, ...options),
      'VertexBuffer:GetElementOffset .emmylua/VertexBuffer.d.lua:81 #1',
      { kind: 'integer' },
    )
  }
}
/** 以 VertexBufferInstance 访问 VertexBuffer 的属性和实例方法。 */
export type VertexBuffer = VertexBufferInstance
/** 创建使用默认参数的 VertexBuffer。 */
export function VertexBuffer(): VertexBuffer {
  return VertexBufferInstance.wrap(
    checkSdkReturn(Raw.VertexBuffer(), 'VertexBuffer .emmylua/VertexBuffer.d.lua:6 #1', {
      kind: 'VertexBuffer',
      classes: ['VertexBuffer'],
    }),
  )
}

/**
 * Kawaii physics settings，用于配置骨骼物理模拟。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class KawaiiPhysicsSettingsInstance {
  /** @internal */
  public readonly native: Raw.KawaiiPhysicsSettings
  private constructor(value: Raw.KawaiiPhysicsSettings) {
    this.native = value
  }
  /** @internal */
  public static wrap(value: Raw.KawaiiPhysicsSettings): KawaiiPhysicsSettingsInstance {
    return new KawaiiPhysicsSettingsInstance(value)
  }
  /** Serialized as "Damping". */
  public get damping(): number {
    return this.native.damping
  }
  /** Serialized as "Stiffness". */
  public get stiffness(): number {
    return this.native.stiffness
  }
  /** Serialized as "World Damping Location". */
  public get worldDampingLocation(): number {
    return this.native.worldDampingLocation
  }
  /** Serialized as "World Damping Rotation". */
  public get worldDampingRotation(): number {
    return this.native.worldDampingRotation
  }
  /** Serialized as "Radius". */
  public get radius(): number {
    return this.native.radius
  }
  /** Serialized as "Limit Angle". */
  public get limitAngle(): number {
    return this.native.limitAngle
  }
  /** 创建使用默认参数的 KawaiiPhysicsSettings。 */
  public static new(): KawaiiPhysicsSettings {
    return KawaiiPhysicsSettingsInstance.wrap(
      checkSdkReturn(
        Raw.KawaiiPhysicsSettings.new(),
        'KawaiiPhysicsSettings.new .emmylua/KawaiiPhysics.d.lua:117 #1',
        { kind: 'KawaiiPhysicsSettings', classes: ['KawaiiPhysicsSettings'] },
      ),
    )
  }
}
/** 以 KawaiiPhysicsSettingsInstance 访问 KawaiiPhysicsSettings 的属性和实例方法。 */
export type KawaiiPhysicsSettings = KawaiiPhysicsSettingsInstance
/** 创建使用默认参数的 KawaiiPhysicsSettings。 */
export function KawaiiPhysicsSettings(): KawaiiPhysicsSettings {
  return KawaiiPhysicsSettingsInstance.wrap(
    checkSdkReturn(
      Raw.KawaiiPhysicsSettings(),
      'KawaiiPhysicsSettings .emmylua/KawaiiPhysics.d.lua:108 #1',
      { kind: 'KawaiiPhysicsSettings', classes: ['KawaiiPhysicsSettings'] },
    ),
  )
}

/**
 * Kawaii physics root bone setting，用于配置动画和骨骼数据。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class KawaiiPhysicsRootBoneSettingInstance {
  /** @internal */
  public readonly native: Raw.KawaiiPhysicsRootBoneSetting
  private constructor(value: Raw.KawaiiPhysicsRootBoneSetting) {
    this.native = value
  }
  /** @internal */
  public static wrap(
    value: Raw.KawaiiPhysicsRootBoneSetting,
  ): KawaiiPhysicsRootBoneSettingInstance {
    return new KawaiiPhysicsRootBoneSettingInstance(value)
  }
  /** Serialized as "Root Bone". */
  public get rootBone(): string {
    return this.native.rootBone
  }
  /** Serialized as "Override Exclude Bones". */
  public get overrideExcludeBones(): ReadonlyArray<string> {
    return this.native.overrideExcludeBones
  }
  /** Serialized as "Use Override Exclude Bones". */
  public get useOverrideExcludeBones(): boolean {
    return this.native.useOverrideExcludeBones
  }
  /** 创建使用默认参数的 KawaiiPhysicsRootBoneSetting。 */
  public static new(): KawaiiPhysicsRootBoneSetting {
    return KawaiiPhysicsRootBoneSettingInstance.wrap(
      checkSdkReturn(
        Raw.KawaiiPhysicsRootBoneSetting.new(),
        'KawaiiPhysicsRootBoneSetting.new .emmylua/KawaiiPhysics.d.lua:128 #1',
        { kind: 'KawaiiPhysicsRootBoneSetting', classes: ['KawaiiPhysicsRootBoneSetting'] },
      ),
    )
  }
}
/** 以 KawaiiPhysicsRootBoneSettingInstance 访问 KawaiiPhysicsRootBoneSetting 的属性和实例方法。 */
export type KawaiiPhysicsRootBoneSetting = KawaiiPhysicsRootBoneSettingInstance
/** 创建使用默认参数的 KawaiiPhysicsRootBoneSetting。 */
export function KawaiiPhysicsRootBoneSetting(): KawaiiPhysicsRootBoneSetting {
  return KawaiiPhysicsRootBoneSettingInstance.wrap(
    checkSdkReturn(
      Raw.KawaiiPhysicsRootBoneSetting(),
      'KawaiiPhysicsRootBoneSetting .emmylua/KawaiiPhysics.d.lua:122 #1',
      { kind: 'KawaiiPhysicsRootBoneSetting', classes: ['KawaiiPhysicsRootBoneSetting'] },
    ),
  )
}

/**
 * Kawaii physics spherical limit，继承自 KawaiiPhysicsCollisionLimitBase。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class KawaiiPhysicsSphericalLimitInstance {
  /** @internal */
  public readonly native: Raw.KawaiiPhysicsSphericalLimit
  private constructor(value: Raw.KawaiiPhysicsSphericalLimit) {
    this.native = value
  }
  /** @internal */
  public static wrap(value: Raw.KawaiiPhysicsSphericalLimit): KawaiiPhysicsSphericalLimitInstance {
    return new KawaiiPhysicsSphericalLimitInstance(value)
  }
  /** Serialized as "Radius". */
  public get radius(): number {
    return this.native.radius
  }
  /** Serialized as "Limit Type". */
  public get limitType(): number {
    return this.native.limitType
  }
  /** 创建使用默认参数的 KawaiiPhysicsSphericalLimit。 */
  public static new(): KawaiiPhysicsSphericalLimit {
    return KawaiiPhysicsSphericalLimitInstance.wrap(
      checkSdkReturn(
        Raw.KawaiiPhysicsSphericalLimit.new(),
        'KawaiiPhysicsSphericalLimit.new .emmylua/KawaiiPhysics.d.lua:145 #1',
        { kind: 'KawaiiPhysicsSphericalLimit', classes: ['KawaiiPhysicsSphericalLimit'] },
      ),
    )
  }
}
/** 以 KawaiiPhysicsSphericalLimitInstance 访问 KawaiiPhysicsSphericalLimit 的属性和实例方法。 */
export type KawaiiPhysicsSphericalLimit = KawaiiPhysicsSphericalLimitInstance
/** 创建使用默认参数的 KawaiiPhysicsSphericalLimit。 */
export function KawaiiPhysicsSphericalLimit(): KawaiiPhysicsSphericalLimit {
  return KawaiiPhysicsSphericalLimitInstance.wrap(
    checkSdkReturn(
      Raw.KawaiiPhysicsSphericalLimit(),
      'KawaiiPhysicsSphericalLimit .emmylua/KawaiiPhysics.d.lua:140 #1',
      { kind: 'KawaiiPhysicsSphericalLimit', classes: ['KawaiiPhysicsSphericalLimit'] },
    ),
  )
}

/**
 * Kawaii physics capsule limit，继承自 KawaiiPhysicsCollisionLimitBase。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class KawaiiPhysicsCapsuleLimitInstance {
  /** @internal */
  public readonly native: Raw.KawaiiPhysicsCapsuleLimit
  private constructor(value: Raw.KawaiiPhysicsCapsuleLimit) {
    this.native = value
  }
  /** @internal */
  public static wrap(value: Raw.KawaiiPhysicsCapsuleLimit): KawaiiPhysicsCapsuleLimitInstance {
    return new KawaiiPhysicsCapsuleLimitInstance(value)
  }
  /** Serialized as "Radius". */
  public get radius(): number {
    return this.native.radius
  }
  /** Serialized as "Length". */
  public get length(): number {
    return this.native.length
  }
  /** 创建使用默认参数的 KawaiiPhysicsCapsuleLimit。 */
  public static new(): KawaiiPhysicsCapsuleLimit {
    return KawaiiPhysicsCapsuleLimitInstance.wrap(
      checkSdkReturn(
        Raw.KawaiiPhysicsCapsuleLimit.new(),
        'KawaiiPhysicsCapsuleLimit.new .emmylua/KawaiiPhysics.d.lua:155 #1',
        { kind: 'KawaiiPhysicsCapsuleLimit', classes: ['KawaiiPhysicsCapsuleLimit'] },
      ),
    )
  }
}
/** 以 KawaiiPhysicsCapsuleLimitInstance 访问 KawaiiPhysicsCapsuleLimit 的属性和实例方法。 */
export type KawaiiPhysicsCapsuleLimit = KawaiiPhysicsCapsuleLimitInstance
/** 创建使用默认参数的 KawaiiPhysicsCapsuleLimit。 */
export function KawaiiPhysicsCapsuleLimit(): KawaiiPhysicsCapsuleLimit {
  return KawaiiPhysicsCapsuleLimitInstance.wrap(
    checkSdkReturn(
      Raw.KawaiiPhysicsCapsuleLimit(),
      'KawaiiPhysicsCapsuleLimit .emmylua/KawaiiPhysics.d.lua:150 #1',
      { kind: 'KawaiiPhysicsCapsuleLimit', classes: ['KawaiiPhysicsCapsuleLimit'] },
    ),
  )
}

/**
 * Kawaii physics box limit，继承自 KawaiiPhysicsCollisionLimitBase。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class KawaiiPhysicsBoxLimitInstance {
  /** @internal */
  public readonly native: Raw.KawaiiPhysicsBoxLimit
  private constructor(value: Raw.KawaiiPhysicsBoxLimit) {
    this.native = value
  }
  /** @internal */
  public static wrap(value: Raw.KawaiiPhysicsBoxLimit): KawaiiPhysicsBoxLimitInstance {
    return new KawaiiPhysicsBoxLimitInstance(value)
  }
  /** Half size of the box along its local axes. Serialized as "Extent". */
  public get extent(): Vector3 {
    return Vector3Instance.wrap(this.native.extent)
  }
  /** 创建使用默认参数的 KawaiiPhysicsBoxLimit。 */
  public static new(): KawaiiPhysicsBoxLimit {
    return KawaiiPhysicsBoxLimitInstance.wrap(
      checkSdkReturn(
        Raw.KawaiiPhysicsBoxLimit.new(),
        'KawaiiPhysicsBoxLimit.new .emmylua/KawaiiPhysics.d.lua:164 #1',
        { kind: 'KawaiiPhysicsBoxLimit', classes: ['KawaiiPhysicsBoxLimit'] },
      ),
    )
  }
}
/** 以 KawaiiPhysicsBoxLimitInstance 访问 KawaiiPhysicsBoxLimit 的属性和实例方法。 */
export type KawaiiPhysicsBoxLimit = KawaiiPhysicsBoxLimitInstance
/** 创建使用默认参数的 KawaiiPhysicsBoxLimit。 */
export function KawaiiPhysicsBoxLimit(): KawaiiPhysicsBoxLimit {
  return KawaiiPhysicsBoxLimitInstance.wrap(
    checkSdkReturn(
      Raw.KawaiiPhysicsBoxLimit(),
      'KawaiiPhysicsBoxLimit .emmylua/KawaiiPhysics.d.lua:160 #1',
      { kind: 'KawaiiPhysicsBoxLimit', classes: ['KawaiiPhysicsBoxLimit'] },
    ),
  )
}

/**
 * Kawaii physics planar limit，继承自 KawaiiPhysicsCollisionLimitBase。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class KawaiiPhysicsPlanarLimitInstance {
  /** @internal */
  public readonly native: Raw.KawaiiPhysicsPlanarLimit
  private constructor(value: Raw.KawaiiPhysicsPlanarLimit) {
    this.native = value
  }
  /** @internal */
  public static wrap(value: Raw.KawaiiPhysicsPlanarLimit): KawaiiPhysicsPlanarLimitInstance {
    return new KawaiiPhysicsPlanarLimitInstance(value)
  }
  /** 创建使用默认参数的 KawaiiPhysicsPlanarLimit。 */
  public static new(): KawaiiPhysicsPlanarLimit {
    return KawaiiPhysicsPlanarLimitInstance.wrap(
      checkSdkReturn(
        Raw.KawaiiPhysicsPlanarLimit.new(),
        'KawaiiPhysicsPlanarLimit.new .emmylua/KawaiiPhysics.d.lua:172 #1',
        { kind: 'KawaiiPhysicsPlanarLimit', classes: ['KawaiiPhysicsPlanarLimit'] },
      ),
    )
  }
}
/** 以 KawaiiPhysicsPlanarLimitInstance 访问 KawaiiPhysicsPlanarLimit 的属性和实例方法。 */
export type KawaiiPhysicsPlanarLimit = KawaiiPhysicsPlanarLimitInstance
/** 创建使用默认参数的 KawaiiPhysicsPlanarLimit。 */
export function KawaiiPhysicsPlanarLimit(): KawaiiPhysicsPlanarLimit {
  return KawaiiPhysicsPlanarLimitInstance.wrap(
    checkSdkReturn(
      Raw.KawaiiPhysicsPlanarLimit(),
      'KawaiiPhysicsPlanarLimit .emmylua/KawaiiPhysics.d.lua:169 #1',
      { kind: 'KawaiiPhysicsPlanarLimit', classes: ['KawaiiPhysicsPlanarLimit'] },
    ),
  )
}

/**
 * Kawaii physics modify bone constraint，用于配置动画和骨骼数据。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class KawaiiPhysicsModifyBoneConstraintInstance {
  /** @internal */
  public readonly native: Raw.KawaiiPhysicsModifyBoneConstraint
  private constructor(value: Raw.KawaiiPhysicsModifyBoneConstraint) {
    this.native = value
  }
  /** @internal */
  public static wrap(
    value: Raw.KawaiiPhysicsModifyBoneConstraint,
  ): KawaiiPhysicsModifyBoneConstraintInstance {
    return new KawaiiPhysicsModifyBoneConstraintInstance(value)
  }
  /** Serialized as "Bone 1". */
  public get bone1(): string {
    return this.native.bone1
  }
  /** Serialized as "Bone 2". */
  public get bone2(): string {
    return this.native.bone2
  }
  /** Serialized as "Override Compliance". */
  public get overrideCompliance(): boolean {
    return this.native.overrideCompliance
  }
  /** Serialized as "Compliance Type". */
  public get complianceType(): number {
    return this.native.complianceType
  }
  /** Serialized as "Exclude From Subdivision". */
  public get excludeFromSubdivision(): boolean {
    return this.native.excludeFromSubdivision
  }
  /** 创建使用默认参数的 KawaiiPhysicsModifyBoneConstraint。 */
  public static new(): KawaiiPhysicsModifyBoneConstraint {
    return KawaiiPhysicsModifyBoneConstraintInstance.wrap(
      checkSdkReturn(
        Raw.KawaiiPhysicsModifyBoneConstraint.new(),
        'KawaiiPhysicsModifyBoneConstraint.new .emmylua/KawaiiPhysics.d.lua:185 #1',
        {
          kind: 'KawaiiPhysicsModifyBoneConstraint',
          classes: ['KawaiiPhysicsModifyBoneConstraint'],
        },
      ),
    )
  }
}
/** 以 KawaiiPhysicsModifyBoneConstraintInstance 访问 KawaiiPhysicsModifyBoneConstraint 的属性和实例方法。 */
export type KawaiiPhysicsModifyBoneConstraint = KawaiiPhysicsModifyBoneConstraintInstance
/** 创建使用默认参数的 KawaiiPhysicsModifyBoneConstraint。 */
export function KawaiiPhysicsModifyBoneConstraint(): KawaiiPhysicsModifyBoneConstraint {
  return KawaiiPhysicsModifyBoneConstraintInstance.wrap(
    checkSdkReturn(
      Raw.KawaiiPhysicsModifyBoneConstraint(),
      'KawaiiPhysicsModifyBoneConstraint .emmylua/KawaiiPhysics.d.lua:177 #1',
      { kind: 'KawaiiPhysicsModifyBoneConstraint', classes: ['KawaiiPhysicsModifyBoneConstraint'] },
    ),
  )
}

/**
 * Kawaii physics sync target root，用于配置骨骼物理模拟。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class KawaiiPhysicsSyncTargetRootInstance {
  /** @internal */
  public readonly native: Raw.KawaiiPhysicsSyncTargetRoot
  private constructor(value: Raw.KawaiiPhysicsSyncTargetRoot) {
    this.native = value
  }
  /** @internal */
  public static wrap(value: Raw.KawaiiPhysicsSyncTargetRoot): KawaiiPhysicsSyncTargetRootInstance {
    return new KawaiiPhysicsSyncTargetRootInstance(value)
  }
  /** Serialized as "Bone". */
  public get bone(): string {
    return this.native.bone
  }
  /** Serialized as "Include Child Bones". */
  public get includeChildBones(): boolean {
    return this.native.includeChildBones
  }
  /** Scale by length rate from this root (X: length rate, Y: scale); empty applies the full movement. Serialized as "Scale Curve By Bone Length Rate". */
  public get scaleCurveByBoneLengthRate(): FloatCurve {
    return FloatCurveInstance.wrap(this.native.scaleCurveByBoneLengthRate)
  }
  /** 创建使用默认参数的 KawaiiPhysicsSyncTargetRoot。 */
  public static new(): KawaiiPhysicsSyncTargetRoot {
    return KawaiiPhysicsSyncTargetRootInstance.wrap(
      checkSdkReturn(
        Raw.KawaiiPhysicsSyncTargetRoot.new(),
        'KawaiiPhysicsSyncTargetRoot.new .emmylua/KawaiiPhysics.d.lua:196 #1',
        { kind: 'KawaiiPhysicsSyncTargetRoot', classes: ['KawaiiPhysicsSyncTargetRoot'] },
      ),
    )
  }
}
/** 以 KawaiiPhysicsSyncTargetRootInstance 访问 KawaiiPhysicsSyncTargetRoot 的属性和实例方法。 */
export type KawaiiPhysicsSyncTargetRoot = KawaiiPhysicsSyncTargetRootInstance
/** 创建使用默认参数的 KawaiiPhysicsSyncTargetRoot。 */
export function KawaiiPhysicsSyncTargetRoot(): KawaiiPhysicsSyncTargetRoot {
  return KawaiiPhysicsSyncTargetRootInstance.wrap(
    checkSdkReturn(
      Raw.KawaiiPhysicsSyncTargetRoot(),
      'KawaiiPhysicsSyncTargetRoot .emmylua/KawaiiPhysics.d.lua:190 #1',
      { kind: 'KawaiiPhysicsSyncTargetRoot', classes: ['KawaiiPhysicsSyncTargetRoot'] },
    ),
  )
}

/**
 * Kawaii physics sync bone，用于配置动画和骨骼数据。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class KawaiiPhysicsSyncBoneInstance {
  /** @internal */
  public readonly native: Raw.KawaiiPhysicsSyncBone
  private constructor(value: Raw.KawaiiPhysicsSyncBone) {
    this.native = value
  }
  /** @internal */
  public static wrap(value: Raw.KawaiiPhysicsSyncBone): KawaiiPhysicsSyncBoneInstance {
    return new KawaiiPhysicsSyncBoneInstance(value)
  }
  /** Serialized as "Bone". */
  public get bone(): string {
    return this.native.bone
  }
  /** Overall scale per axis, clamped to [0, 1] when applied to the component. Serialized as "Global Scale". */
  public get globalScale(): Vector3 {
    return Vector3Instance.wrap(this.native.globalScale)
  }
  /** Scale by movement distance (X: distance, Y: scale); empty applies the full movement. Serialized as "Scale Curve By Delta Distance". */
  public get scaleCurveByDeltaDistance(): FloatCurve {
    return FloatCurveInstance.wrap(this.native.scaleCurveByDeltaDistance)
  }
  /** Serialized as "Apply Direction X". */
  public get applyDirectionX(): number {
    return this.native.applyDirectionX
  }
  /** Serialized as "Apply Direction Y". */
  public get applyDirectionY(): number {
    return this.native.applyDirectionY
  }
  /** Serialized as "Apply Direction Z". */
  public get applyDirectionZ(): number {
    return this.native.applyDirectionZ
  }
  /** Serialized as "Enable Distance Attenuation". */
  public get enableDistanceAttenuation(): boolean {
    return this.native.enableDistanceAttenuation
  }
  /** Serialized as "Attenuation Inner Radius". */
  public get attenuationInnerRadius(): number {
    return this.native.attenuationInnerRadius
  }
  /** Serialized as "Attenuation Outer Radius". */
  public get attenuationOuterRadius(): number {
    return this.native.attenuationOuterRadius
  }
  /** Serialized as "Max Attenuation Rate". */
  public get maxAttenuationRate(): number {
    return this.native.maxAttenuationRate
  }
  /** Add, read or replace target roots; indices are zero-based. Serialized as "Target Roots". */
  public AddTargetRoot(value: KawaiiPhysicsSyncTargetRoot): void {
    const [result] = this.native.AddTargetRoot(value.native)
    checkSdkReturn(
      result,
      'KawaiiPhysicsSyncBone:AddTargetRoot .emmylua/KawaiiPhysics.d.lua:219 #1',
      { kind: 'nil' },
    )
  }
  /** Clear KawaiiPhysicsSyncBone target roots. */
  public ClearTargetRoots(): void {
    const [result] = this.native.ClearTargetRoots()
    checkSdkReturn(
      result,
      'KawaiiPhysicsSyncBone:ClearTargetRoots .emmylua/KawaiiPhysics.d.lua:222 #1',
      { kind: 'nil' },
    )
  }
  /** Return KawaiiPhysicsSyncBone number of target roots. */
  public GetNumTargetRoots(): number {
    return checkSdkReturn(
      this.native.GetNumTargetRoots(),
      'KawaiiPhysicsSyncBone:GetNumTargetRoots .emmylua/KawaiiPhysics.d.lua:225 #1',
      { kind: 'integer' },
    )
  }
  /** Return KawaiiPhysicsSyncBone target root. */
  public GetTargetRoot(index: number): KawaiiPhysicsSyncTargetRoot {
    return KawaiiPhysicsSyncTargetRootInstance.wrap(
      checkSdkReturn(
        this.native.GetTargetRoot(index),
        'KawaiiPhysicsSyncBone:GetTargetRoot .emmylua/KawaiiPhysics.d.lua:229 #1',
        { kind: 'KawaiiPhysicsSyncTargetRoot', classes: ['KawaiiPhysicsSyncTargetRoot'] },
      ),
    )
  }
  /** Set KawaiiPhysicsSyncBone target root. */
  public SetTargetRoot(index: number, value: KawaiiPhysicsSyncTargetRoot): boolean {
    return checkSdkReturn(
      this.native.SetTargetRoot(index, value.native),
      'KawaiiPhysicsSyncBone:SetTargetRoot .emmylua/KawaiiPhysics.d.lua:234 #1',
      { kind: 'boolean' },
    )
  }
  /** 创建使用默认参数的 KawaiiPhysicsSyncBone。 */
  public static new(): KawaiiPhysicsSyncBone {
    return KawaiiPhysicsSyncBoneInstance.wrap(
      checkSdkReturn(
        Raw.KawaiiPhysicsSyncBone.new(),
        'KawaiiPhysicsSyncBone.new .emmylua/KawaiiPhysics.d.lua:214 #1',
        { kind: 'KawaiiPhysicsSyncBone', classes: ['KawaiiPhysicsSyncBone'] },
      ),
    )
  }
}
/** 以 KawaiiPhysicsSyncBoneInstance 访问 KawaiiPhysicsSyncBone 的属性和实例方法。 */
export type KawaiiPhysicsSyncBone = KawaiiPhysicsSyncBoneInstance
/** 创建使用默认参数的 KawaiiPhysicsSyncBone。 */
export function KawaiiPhysicsSyncBone(): KawaiiPhysicsSyncBone {
  return KawaiiPhysicsSyncBoneInstance.wrap(
    checkSdkReturn(
      Raw.KawaiiPhysicsSyncBone(),
      'KawaiiPhysicsSyncBone .emmylua/KawaiiPhysics.d.lua:201 #1',
      { kind: 'KawaiiPhysicsSyncBone', classes: ['KawaiiPhysicsSyncBone'] },
    ),
  )
}

/**
 * Color frame，用于访问引擎资源数据。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class ColorFrameInstance {
  /** @internal */
  public readonly native: Raw.ColorFrame
  private constructor(value: Raw.ColorFrame) {
    this.native = value
  }
  /** @internal */
  public static wrap(value: Raw.ColorFrame): ColorFrameInstance {
    return new ColorFrameInstance(value)
  }
  /** 绘制颜色。 */
  public get color(): Color {
    return ColorInstance.wrap(this.native.color)
  }
  /** 时间值。 */
  public get time(): number {
    return this.native.time
  }
  /** 在相邻采样点之间计算给定位置的插值。 */
  public Interpolate(next: ColorFrame, time: number): Color {
    return ColorInstance.wrap(
      checkSdkReturn(
        this.native.Interpolate(next.native, time),
        'ColorFrame:Interpolate .emmylua/ParticleEffect.d.lua:30 #1',
        { kind: 'Color', classes: ['Color'] },
      ),
    )
  }
  /** 用 color 创建 ColorFrame。 */
  public static new(...args: [color: Color]): ColorFrame
  /** 用 color、time 创建 ColorFrame。 */
  public static new(...args: [color: Color, time: number]): ColorFrame
  /** 创建使用默认参数的 ColorFrame。 */
  public static new(...args: []): ColorFrame
  public static new(...args: [color: Color] | [color: Color, time: number] | []): ColorFrame {
    switch (args.length) {
      case 0: {
        return ColorFrameInstance.wrap(
          checkSdkReturn(
            Raw.ColorFrame.new(),
            'ColorFrame.new .emmylua/ParticleEffect.d.lua:25 #1',
            { kind: 'ColorFrame', classes: ['ColorFrame'] },
          ),
        )
      }
      case 1: {
        const [v0] = args
        return ColorFrameInstance.wrap(
          checkSdkReturn(
            Raw.ColorFrame.new(v0.native),
            'ColorFrame.new .emmylua/ParticleEffect.d.lua:21 #1',
            { kind: 'ColorFrame', classes: ['ColorFrame'] },
          ),
        )
      }
      case 2: {
        const [v0, v1] = args
        return ColorFrameInstance.wrap(
          checkSdkReturn(
            Raw.ColorFrame.new(v0.native, v1),
            'ColorFrame.new .emmylua/ParticleEffect.d.lua:23 #1',
            { kind: 'ColorFrame', classes: ['ColorFrame'] },
          ),
        )
      }
    }
  }
}
/** 以 ColorFrameInstance 访问 ColorFrame 的属性和实例方法。 */
export type ColorFrame = ColorFrameInstance

/** 用 color 创建 ColorFrame。 */
export function ColorFrame(...args: [color: Color]): ColorFrame
/** 用 color、time 创建 ColorFrame。 */
export function ColorFrame(...args: [color: Color, time: number]): ColorFrame
/** 创建使用默认参数的 ColorFrame。 */
export function ColorFrame(...args: []): ColorFrame
export function ColorFrame(
  ...values: [color: Color] | [color: Color, time: number] | []
): ColorFrame {
  switch (values.length) {
    case 0: {
      return ColorFrameInstance.wrap(
        checkSdkReturn(Raw.ColorFrame(), 'ColorFrame .emmylua/ParticleEffect.d.lua:16 #1', {
          kind: 'ColorFrame',
          classes: ['ColorFrame'],
        }),
      )
    }
    case 1: {
      const [arg0] = values
      return ColorFrameInstance.wrap(
        checkSdkReturn(
          Raw.ColorFrame(arg0.native),
          'ColorFrame .emmylua/ParticleEffect.d.lua:14 #1',
          { kind: 'ColorFrame', classes: ['ColorFrame'] },
        ),
      )
    }
    case 2: {
      const [arg0, arg1] = values
      return ColorFrameInstance.wrap(
        checkSdkReturn(
          Raw.ColorFrame(arg0.native, arg1),
          'ColorFrame .emmylua/ParticleEffect.d.lua:15 #1',
          { kind: 'ColorFrame', classes: ['ColorFrame'] },
        ),
      )
    }
  }
}

/**
 * Texture frame，用于访问引擎资源数据。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class TextureFrameInstance {
  /** @internal */
  public readonly native: Raw.TextureFrame
  private constructor(value: Raw.TextureFrame) {
    this.native = value
  }
  /** @internal */
  public static wrap(value: Raw.TextureFrame): TextureFrameInstance {
    return new TextureFrameInstance(value)
  }
  /** The TextureFrame uv. */
  public get uv(): Rect {
    return RectInstance.wrap(this.native.uv)
  }
  /** 时间值。 */
  public get time(): number {
    return this.native.time
  }
  /** 创建使用默认参数的 TextureFrame。 */
  public static new(): TextureFrame {
    return TextureFrameInstance.wrap(
      checkSdkReturn(
        Raw.TextureFrame.new(),
        'TextureFrame.new .emmylua/ParticleEffect.d.lua:40 #1',
        { kind: 'TextureFrame', classes: ['TextureFrame'] },
      ),
    )
  }
}
/** 以 TextureFrameInstance 访问 TextureFrame 的属性和实例方法。 */
export type TextureFrame = TextureFrameInstance
/** 创建使用默认参数的 TextureFrame。 */
export function TextureFrame(): TextureFrame {
  return TextureFrameInstance.wrap(
    checkSdkReturn(Raw.TextureFrame(), 'TextureFrame .emmylua/ParticleEffect.d.lua:35 #1', {
      kind: 'TextureFrame',
      classes: ['TextureFrame'],
    }),
  )
}

/**
 * Pass，继承自 RefCounted。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class PassInstance {
  /** @internal */
  public readonly native: Raw.Pass
  private constructor(value: Raw.Pass) {
    this.native = value
  }
  /** @internal */
  public static wrap(value: Raw.Pass): PassInstance {
    return new PassInstance(value)
  }
  /** 对象名称。 */
  public get name(): string {
    return this.native.name
  }
  /** The Pass index. */
  public get index(): number {
    return this.native.index
  }
  /** The Pass blend mode. */
  public get blendMode(): number {
    return this.native.blendMode
  }
  /** Set the Pass blend mode. */
  public set blendMode(value: number) {
    this.native.blendMode = value
  }
  /** The Pass cull mode. */
  public get cullMode(): number {
    return this.native.cullMode
  }
  /** Set the Pass cull mode. */
  public set cullMode(value: number) {
    this.native.cullMode = value
  }
  /** The Pass depth test mode. */
  public get depthTestMode(): number {
    return this.native.depthTestMode
  }
  /** Set the Pass depth test mode. */
  public set depthTestMode(value: number) {
    this.native.depthTestMode = value
  }
  /** The Pass lighting mode. */
  public get lightingMode(): number {
    return this.native.lightingMode
  }
  /** Set the Pass lighting mode. */
  public set lightingMode(value: number) {
    this.native.lightingMode = value
  }
  /** 是否写入深度缓冲区。 */
  public get depthWrite(): boolean {
    return this.native.depthWrite
  }
  /** Enable or disable depth write for Pass. */
  public set depthWrite(value: boolean) {
    this.native.depthWrite = value
  }
  /** 是否使用透明度控制采样覆盖率。 */
  public get alphaToCoverage(): boolean {
    return this.native.alphaToCoverage
  }
  /** Enable or disable alpha to coverage for Pass. */
  public set alphaToCoverage(value: boolean) {
    this.native.alphaToCoverage = value
  }
  /** 是否使用桌面模式。 */
  public get desktop(): boolean {
    return this.native.desktop
  }
  /** The Pass vertex shader. */
  public get vertexShader(): string {
    return this.native.vertexShader
  }
  /** Set the Pass vertex shader. */
  public set vertexShader(value: string) {
    this.native.vertexShader = value
  }
  /** The Pass pixel shader. */
  public get pixelShader(): string {
    return this.native.pixelShader
  }
  /** Set the Pass pixel shader. */
  public set pixelShader(value: string) {
    this.native.pixelShader = value
  }
  /** The Pass vertex shader defines. */
  public get vertexShaderDefines(): string {
    return this.native.vertexShaderDefines
  }
  /** Set the Pass vertex shader defines. */
  public set vertexShaderDefines(value: string) {
    this.native.vertexShaderDefines = value
  }
  /** The Pass pixel shader defines. */
  public get pixelShaderDefines(): string {
    return this.native.pixelShaderDefines
  }
  /** Set the Pass pixel shader defines. */
  public set pixelShaderDefines(value: string) {
    this.native.pixelShaderDefines = value
  }
  /** The Pass vertex shader define excludes. */
  public get vertexShaderDefineExcludes(): string {
    return this.native.vertexShaderDefineExcludes
  }
  /** Set the Pass vertex shader define excludes. */
  public set vertexShaderDefineExcludes(value: string) {
    this.native.vertexShaderDefineExcludes = value
  }
  /** The Pass pixel shader define excludes. */
  public get pixelShaderDefineExcludes(): string {
    return this.native.pixelShaderDefineExcludes
  }
  /** Set the Pass pixel shader define excludes. */
  public set pixelShaderDefineExcludes(value: string) {
    this.native.pixelShaderDefineExcludes = value
  }
  /** Set Pass blend mode. */
  public SetBlendMode(mode: number): void {
    const [result] = this.native.SetBlendMode(mode)
    checkSdkReturn(result, 'Pass:SetBlendMode .emmylua/Technique.d.lua:34 #1', { kind: 'nil' })
  }
  /** Set Pass cull mode. */
  public SetCullMode(mode: number): void {
    const [result] = this.native.SetCullMode(mode)
    checkSdkReturn(result, 'Pass:SetCullMode .emmylua/Technique.d.lua:38 #1', { kind: 'nil' })
  }
  /** Set Pass depth test mode. */
  public SetDepthTestMode(mode: number): void {
    const [result] = this.native.SetDepthTestMode(mode)
    checkSdkReturn(result, 'Pass:SetDepthTestMode .emmylua/Technique.d.lua:42 #1', { kind: 'nil' })
  }
  /** Set Pass lighting mode. */
  public SetLightingMode(mode: number): void {
    const [result] = this.native.SetLightingMode(mode)
    checkSdkReturn(result, 'Pass:SetLightingMode .emmylua/Technique.d.lua:46 #1', { kind: 'nil' })
  }
  /** Set Pass depth write. */
  public SetDepthWrite(enable: boolean): void {
    const [result] = this.native.SetDepthWrite(enable)
    checkSdkReturn(result, 'Pass:SetDepthWrite .emmylua/Technique.d.lua:50 #1', { kind: 'nil' })
  }
  /** Set Pass alpha to coverage. */
  public SetAlphaToCoverage(enable: boolean): void {
    const [result] = this.native.SetAlphaToCoverage(enable)
    checkSdkReturn(result, 'Pass:SetAlphaToCoverage .emmylua/Technique.d.lua:54 #1', {
      kind: 'nil',
    })
  }
  /** Set Pass is desktop. */
  public SetIsDesktop(enable: boolean): void {
    const [result] = this.native.SetIsDesktop(enable)
    checkSdkReturn(result, 'Pass:SetIsDesktop .emmylua/Technique.d.lua:58 #1', { kind: 'nil' })
  }
  /** Set Pass vertex shader. */
  public SetVertexShader(name: string): void {
    const [result] = this.native.SetVertexShader(name)
    checkSdkReturn(result, 'Pass:SetVertexShader .emmylua/Technique.d.lua:62 #1', { kind: 'nil' })
  }
  /** Set Pass pixel shader. */
  public SetPixelShader(name: string): void {
    const [result] = this.native.SetPixelShader(name)
    checkSdkReturn(result, 'Pass:SetPixelShader .emmylua/Technique.d.lua:66 #1', { kind: 'nil' })
  }
  /** Set Pass vertex shader defines. */
  public SetVertexShaderDefines(defines: string): void {
    const [result] = this.native.SetVertexShaderDefines(defines)
    checkSdkReturn(result, 'Pass:SetVertexShaderDefines .emmylua/Technique.d.lua:70 #1', {
      kind: 'nil',
    })
  }
  /** Set Pass pixel shader defines. */
  public SetPixelShaderDefines(defines: string): void {
    const [result] = this.native.SetPixelShaderDefines(defines)
    checkSdkReturn(result, 'Pass:SetPixelShaderDefines .emmylua/Technique.d.lua:74 #1', {
      kind: 'nil',
    })
  }
  /** Set Pass vertex shader define excludes. */
  public SetVertexShaderDefineExcludes(excludes: string): void {
    const [result] = this.native.SetVertexShaderDefineExcludes(excludes)
    checkSdkReturn(result, 'Pass:SetVertexShaderDefineExcludes .emmylua/Technique.d.lua:78 #1', {
      kind: 'nil',
    })
  }
  /** Set Pass pixel shader define excludes. */
  public SetPixelShaderDefineExcludes(excludes: string): void {
    const [result] = this.native.SetPixelShaderDefineExcludes(excludes)
    checkSdkReturn(result, 'Pass:SetPixelShaderDefineExcludes .emmylua/Technique.d.lua:82 #1', {
      kind: 'nil',
    })
  }
  /** Release Pass shaders. */
  public ReleaseShaders(): void {
    const [result] = this.native.ReleaseShaders()
    checkSdkReturn(result, 'Pass:ReleaseShaders .emmylua/Technique.d.lua:85 #1', { kind: 'nil' })
  }
  /** 返回当前对象的名称。 */
  public GetName(): string {
    return checkSdkReturn(this.native.GetName(), 'Pass:GetName .emmylua/Technique.d.lua:88 #1', {
      kind: 'string',
    })
  }
  /** Return Pass index. */
  public GetIndex(): number {
    return checkSdkReturn(this.native.GetIndex(), 'Pass:GetIndex .emmylua/Technique.d.lua:91 #1', {
      kind: 'integer',
    })
  }
  /** Return Pass cull mode. */
  public GetCullMode(): number {
    return checkSdkReturn(
      this.native.GetCullMode(),
      'Pass:GetCullMode .emmylua/Technique.d.lua:94 #1',
      { kind: 'integer' },
    )
  }
  /** Return Pass blend mode. */
  public GetBlendMode(): number {
    return checkSdkReturn(
      this.native.GetBlendMode(),
      'Pass:GetBlendMode .emmylua/Technique.d.lua:97 #1',
      { kind: 'integer' },
    )
  }
  /** Return Pass depth test mode. */
  public GetDepthTestMode(): number {
    return checkSdkReturn(
      this.native.GetDepthTestMode(),
      'Pass:GetDepthTestMode .emmylua/Technique.d.lua:100 #1',
      { kind: 'integer' },
    )
  }
  /** Return Pass lighting mode. */
  public GetLightingMode(): number {
    return checkSdkReturn(
      this.native.GetLightingMode(),
      'Pass:GetLightingMode .emmylua/Technique.d.lua:103 #1',
      { kind: 'integer' },
    )
  }
  /** Return Pass depth write. */
  public GetDepthWrite(): boolean {
    return checkSdkReturn(
      this.native.GetDepthWrite(),
      'Pass:GetDepthWrite .emmylua/Technique.d.lua:106 #1',
      { kind: 'boolean' },
    )
  }
  /** Return Pass alpha to coverage. */
  public GetAlphaToCoverage(): boolean {
    return checkSdkReturn(
      this.native.GetAlphaToCoverage(),
      'Pass:GetAlphaToCoverage .emmylua/Technique.d.lua:109 #1',
      { kind: 'boolean' },
    )
  }
  /** 判断是否使用桌面模式。 */
  public IsDesktop(): boolean {
    return checkSdkReturn(
      this.native.IsDesktop(),
      'Pass:IsDesktop .emmylua/Technique.d.lua:112 #1',
      { kind: 'boolean' },
    )
  }
  /** Return Pass vertex shader. */
  public GetVertexShader(): string {
    return checkSdkReturn(
      this.native.GetVertexShader(),
      'Pass:GetVertexShader .emmylua/Technique.d.lua:115 #1',
      { kind: 'string' },
    )
  }
  /** Return Pass pixel shader. */
  public GetPixelShader(): string {
    return checkSdkReturn(
      this.native.GetPixelShader(),
      'Pass:GetPixelShader .emmylua/Technique.d.lua:118 #1',
      { kind: 'string' },
    )
  }
  /** Return Pass vertex shader defines. */
  public GetVertexShaderDefines(): string {
    return checkSdkReturn(
      this.native.GetVertexShaderDefines(),
      'Pass:GetVertexShaderDefines .emmylua/Technique.d.lua:121 #1',
      { kind: 'string' },
    )
  }
  /** Return Pass pixel shader defines. */
  public GetPixelShaderDefines(): string {
    return checkSdkReturn(
      this.native.GetPixelShaderDefines(),
      'Pass:GetPixelShaderDefines .emmylua/Technique.d.lua:124 #1',
      { kind: 'string' },
    )
  }
  /** Return Pass vertex shader define excludes. */
  public GetVertexShaderDefineExcludes(): string {
    return checkSdkReturn(
      this.native.GetVertexShaderDefineExcludes(),
      'Pass:GetVertexShaderDefineExcludes .emmylua/Technique.d.lua:127 #1',
      { kind: 'string' },
    )
  }
  /** Return Pass pixel shader define excludes. */
  public GetPixelShaderDefineExcludes(): string {
    return checkSdkReturn(
      this.native.GetPixelShaderDefineExcludes(),
      'Pass:GetPixelShaderDefineExcludes .emmylua/Technique.d.lua:130 #1',
      { kind: 'string' },
    )
  }
}
/** 以 PassInstance 访问 Pass 的属性和实例方法。 */
export type Pass = PassInstance

/**
 * Tile map info2D，用于读取二维瓦片地图数据。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class TileMapInfo2DInstance {
  /** @internal */
  public readonly native: Raw.TileMapInfo2D
  private constructor(value: Raw.TileMapInfo2D) {
    this.native = value
  }
  /** @internal */
  public static wrap(value: Raw.TileMapInfo2D): TileMapInfo2DInstance {
    return new TileMapInfo2DInstance(value)
  }
  /** The TileMapInfo2D orientation. */
  public get orientation(): number {
    return this.native.orientation
  }
  /** 宽度。 */
  public get width(): number {
    return this.native.width
  }
  /** 高度。 */
  public get height(): number {
    return this.native.height
  }
  /** The TileMapInfo2D tile width. */
  public get tileWidth(): number {
    return this.native.tileWidth
  }
  /** The TileMapInfo2D tile height. */
  public get tileHeight(): number {
    return this.native.tileHeight
  }
  /** The TileMapInfo2D map width. */
  public get mapWidth(): number {
    return this.native.mapWidth
  }
  /** The TileMapInfo2D map height. */
  public get mapHeight(): number {
    return this.native.mapHeight
  }
  /** Return TileMapInfo2D map width. */
  public GetMapWidth(): number {
    return checkSdkReturn(
      this.native.GetMapWidth(),
      'TileMapInfo2D:GetMapWidth .emmylua/TileMapDefs2D.d.lua:55 #1',
      { kind: 'number' },
    )
  }
  /** Return TileMapInfo2D map height. */
  public GetMapHeight(): number {
    return checkSdkReturn(
      this.native.GetMapHeight(),
      'TileMapInfo2D:GetMapHeight .emmylua/TileMapDefs2D.d.lua:58 #1',
      { kind: 'number' },
    )
  }
}
/** 以 TileMapInfo2DInstance 访问 TileMapInfo2D 的属性和实例方法。 */
export type TileMapInfo2D = TileMapInfo2DInstance

/**
 * Property set2D，用于访问引擎资源数据。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class PropertySet2DInstance {
  /** @internal */
  public readonly native: Raw.PropertySet2D
  private constructor(value: Raw.PropertySet2D) {
    this.native = value
  }
  /** @internal */
  public static wrap(value: Raw.PropertySet2D): PropertySet2DInstance {
    return new PropertySet2DInstance(value)
  }
  /** Check for property on PropertySet2D. */
  public HasProperty(name: string): boolean {
    return checkSdkReturn(
      this.native.HasProperty(name),
      'PropertySet2D:HasProperty .emmylua/TileMapDefs2D.d.lua:66 #1',
      { kind: 'boolean' },
    )
  }
  /** Return PropertySet2D property. */
  public GetProperty(name: string): string {
    return checkSdkReturn(
      this.native.GetProperty(name),
      'PropertySet2D:GetProperty .emmylua/TileMapDefs2D.d.lua:70 #1',
      { kind: 'string' },
    )
  }
}
/** 以 PropertySet2DInstance 访问 PropertySet2D 的属性和实例方法。 */
export type PropertySet2D = PropertySet2DInstance

/**
 * Tile2D，用于读取二维瓦片地图数据。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class Tile2DInstance {
  /** @internal */
  public readonly native: Raw.Tile2D
  private constructor(value: Raw.Tile2D) {
    this.native = value
  }
  /** @internal */
  public static wrap(value: Raw.Tile2D): Tile2DInstance {
    return new Tile2DInstance(value)
  }
  /** The Tile2D gid. */
  public get gid(): number {
    return this.native.gid
  }
  /** The Tile2D sprite. */
  public get sprite(): Sprite2D {
    return Sprite2DInstance.wrap(this.native.sprite)
  }
  /** Return Tile2D gid. */
  public GetGid(): number {
    return checkSdkReturn(
      this.native.GetGid(),
      'Tile2D:GetGid .emmylua/TileMapDefs2D.d.lua:79 #1',
      { kind: 'integer' },
    )
  }
  /** Return Tile2D flip X. */
  public GetFlipX(): boolean {
    return checkSdkReturn(
      this.native.GetFlipX(),
      'Tile2D:GetFlipX .emmylua/TileMapDefs2D.d.lua:82 #1',
      { kind: 'boolean' },
    )
  }
  /** Return Tile2D flip Y. */
  public GetFlipY(): boolean {
    return checkSdkReturn(
      this.native.GetFlipY(),
      'Tile2D:GetFlipY .emmylua/TileMapDefs2D.d.lua:85 #1',
      { kind: 'boolean' },
    )
  }
  /** Return Tile2D swap XY. */
  public GetSwapXY(): boolean {
    return checkSdkReturn(
      this.native.GetSwapXY(),
      'Tile2D:GetSwapXY .emmylua/TileMapDefs2D.d.lua:88 #1',
      { kind: 'boolean' },
    )
  }
  /** Return Tile2D sprite. */
  public GetSprite(): Sprite2D {
    return Sprite2DInstance.wrap(
      checkSdkReturn(
        this.native.GetSprite(),
        'Tile2D:GetSprite .emmylua/TileMapDefs2D.d.lua:91 #1',
        { kind: 'Sprite2D', classes: ['Sprite2D'] },
      ),
    )
  }
  /** Check for property on Tile2D. */
  public HasProperty(name: string): boolean {
    return checkSdkReturn(
      this.native.HasProperty(name),
      'Tile2D:HasProperty .emmylua/TileMapDefs2D.d.lua:95 #1',
      { kind: 'boolean' },
    )
  }
  /** Return Tile2D property. */
  public GetProperty(name: string): string {
    return checkSdkReturn(
      this.native.GetProperty(name),
      'Tile2D:GetProperty .emmylua/TileMapDefs2D.d.lua:99 #1',
      { kind: 'string' },
    )
  }
}
/** 以 Tile2DInstance 访问 Tile2D 的属性和实例方法。 */
export type Tile2D = Tile2DInstance

/**
 * Tile map object2D，用于读取二维瓦片地图数据。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class TileMapObject2DInstance {
  /** @internal */
  public readonly native: Raw.TileMapObject2D
  private constructor(value: Raw.TileMapObject2D) {
    this.native = value
  }
  /** @internal */
  public static wrap(value: Raw.TileMapObject2D): TileMapObject2DInstance {
    return new TileMapObject2DInstance(value)
  }
  /** The TileMapObject2D object type. */
  public get objectType(): number {
    return this.native.objectType
  }
  /** 对象名称。 */
  public get name(): string {
    return this.native.name
  }
  /** The TileMapObject2D type. */
  public get type(): string {
    return this.native.type
  }
  /** 当前位置。 */
  public get position(): Vector2 {
    return Vector2Instance.wrap(this.native.position)
  }
  /** 尺寸或大小。 */
  public get size(): Vector2 {
    return Vector2Instance.wrap(this.native.size)
  }
  /** The TileMapObject2D number of points. */
  public get numPoints(): number {
    return this.native.numPoints
  }
  /** The TileMapObject2D tile gid. */
  public get tileGid(): number {
    return this.native.tileGid
  }
  /** The TileMapObject2D tile sprite. */
  public get tileSprite(): Sprite2D {
    return Sprite2DInstance.wrap(this.native.tileSprite)
  }
  /** Return TileMapObject2D object type. */
  public GetObjectType(): number {
    return checkSdkReturn(
      this.native.GetObjectType(),
      'TileMapObject2D:GetObjectType .emmylua/TileMapDefs2D.d.lua:114 #1',
      { kind: 'integer' },
    )
  }
  /** 返回当前对象的名称。 */
  public GetName(): string {
    return checkSdkReturn(
      this.native.GetName(),
      'TileMapObject2D:GetName .emmylua/TileMapDefs2D.d.lua:117 #1',
      { kind: 'string' },
    )
  }
  /** 返回当前值的类型标识。 */
  public GetType(): string {
    return checkSdkReturn(
      this.native.GetType(),
      'TileMapObject2D:GetType .emmylua/TileMapDefs2D.d.lua:120 #1',
      { kind: 'string' },
    )
  }
  /** 返回当前对象的位置。 */
  public GetPosition(): Vector2 {
    return Vector2Instance.wrap(
      checkSdkReturn(
        this.native.GetPosition(),
        'TileMapObject2D:GetPosition .emmylua/TileMapDefs2D.d.lua:123 #1',
        { kind: 'Vector2', classes: ['Vector2'] },
      ),
    )
  }
  /** 返回当前大小。 */
  public GetSize(): Vector2 {
    return Vector2Instance.wrap(
      checkSdkReturn(
        this.native.GetSize(),
        'TileMapObject2D:GetSize .emmylua/TileMapDefs2D.d.lua:126 #1',
        { kind: 'Vector2', classes: ['Vector2'] },
      ),
    )
  }
  /** Return TileMapObject2D number of points. */
  public GetNumPoints(): number {
    return checkSdkReturn(
      this.native.GetNumPoints(),
      'TileMapObject2D:GetNumPoints .emmylua/TileMapDefs2D.d.lua:129 #1',
      { kind: 'integer' },
    )
  }
  /** Return TileMapObject2D point. */
  public GetPoint(index: number): Vector2 {
    return Vector2Instance.wrap(
      checkSdkReturn(
        this.native.GetPoint(index),
        'TileMapObject2D:GetPoint .emmylua/TileMapDefs2D.d.lua:133 #1',
        { kind: 'Vector2', classes: ['Vector2'] },
      ),
    )
  }
  /** Return TileMapObject2D tile gid. */
  public GetTileGid(): number {
    return checkSdkReturn(
      this.native.GetTileGid(),
      'TileMapObject2D:GetTileGid .emmylua/TileMapDefs2D.d.lua:136 #1',
      { kind: 'integer' },
    )
  }
  /** Return TileMapObject2D tile flip X. */
  public GetTileFlipX(): boolean {
    return checkSdkReturn(
      this.native.GetTileFlipX(),
      'TileMapObject2D:GetTileFlipX .emmylua/TileMapDefs2D.d.lua:139 #1',
      { kind: 'boolean' },
    )
  }
  /** Return TileMapObject2D tile flip Y. */
  public GetTileFlipY(): boolean {
    return checkSdkReturn(
      this.native.GetTileFlipY(),
      'TileMapObject2D:GetTileFlipY .emmylua/TileMapDefs2D.d.lua:142 #1',
      { kind: 'boolean' },
    )
  }
  /** Return TileMapObject2D tile swap XY. */
  public GetTileSwapXY(): boolean {
    return checkSdkReturn(
      this.native.GetTileSwapXY(),
      'TileMapObject2D:GetTileSwapXY .emmylua/TileMapDefs2D.d.lua:145 #1',
      { kind: 'boolean' },
    )
  }
  /** Return TileMapObject2D tile sprite. */
  public GetTileSprite(): Sprite2D {
    return Sprite2DInstance.wrap(
      checkSdkReturn(
        this.native.GetTileSprite(),
        'TileMapObject2D:GetTileSprite .emmylua/TileMapDefs2D.d.lua:148 #1',
        { kind: 'Sprite2D', classes: ['Sprite2D'] },
      ),
    )
  }
  /** Check for property on TileMapObject2D. */
  public HasProperty(name: string): boolean {
    return checkSdkReturn(
      this.native.HasProperty(name),
      'TileMapObject2D:HasProperty .emmylua/TileMapDefs2D.d.lua:152 #1',
      { kind: 'boolean' },
    )
  }
  /** Return TileMapObject2D property. */
  public GetProperty(name: string): string {
    return checkSdkReturn(
      this.native.GetProperty(name),
      'TileMapObject2D:GetProperty .emmylua/TileMapDefs2D.d.lua:156 #1',
      { kind: 'string' },
    )
  }
}
/** 以 TileMapObject2DInstance 访问 TileMapObject2D 的属性和实例方法。 */
export type TileMapObject2D = TileMapObject2DInstance

/**
 * 以类型和资源名标识一项资源。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class ResourceRefInstance {
  /** @internal */
  public readonly native: Raw.ResourceRef
  private constructor(value: Raw.ResourceRef) {
    this.native = value
  }
  /** @internal */
  public static wrap(value: Raw.ResourceRef): ResourceRefInstance {
    return new ResourceRefInstance(value)
  }
  /** 对象名称。 */
  public get name(): string {
    return this.native.name
  }
  /** 用 typeValue、name 创建 ResourceRef。 */
  public static new(...args: [typeValue: string, name: string]): ResourceRef
  /** 从已有的 ResourceRef 创建副本。 */
  public static new(...args: [rhs: ResourceRef]): ResourceRef
  /** 创建使用默认参数的 ResourceRef。 */
  public static new(...args: []): ResourceRef
  public static new(
    ...args: [typeValue: string, name: string] | [rhs: ResourceRef] | []
  ): ResourceRef {
    switch (args.length) {
      case 0: {
        return ResourceRefInstance.wrap(
          checkSdkReturn(Raw.ResourceRef.new(), 'ResourceRef.new .emmylua/Variant.d.lua:90 #1', {
            kind: 'ResourceRef',
            classes: ['ResourceRef'],
          }),
        )
      }
      case 1: {
        const [v0] = args
        return ResourceRefInstance.wrap(
          checkSdkReturn(
            Raw.ResourceRef.new(v0.native),
            'ResourceRef.new .emmylua/Variant.d.lua:88 #1',
            { kind: 'ResourceRef', classes: ['ResourceRef'] },
          ),
        )
      }
      case 2: {
        const [v0, v1] = args
        return ResourceRefInstance.wrap(
          checkSdkReturn(
            Raw.ResourceRef.new(v0, v1),
            'ResourceRef.new .emmylua/Variant.d.lua:86 #1',
            { kind: 'ResourceRef', classes: ['ResourceRef'] },
          ),
        )
      }
    }
  }
  /** Named by hash on ResourceRef using type, name. */
  public static namedByHash(type: StringHash, name: string): ResourceRef {
    return ResourceRefInstance.wrap(
      checkSdkReturn(
        Raw.ResourceRef.new(type.native, name),
        'ResourceRef.new .emmylua/Variant.d.lua:84 #1',
        { kind: 'ResourceRef', classes: ['ResourceRef'] },
      ),
    )
  }
  /** The ResourceRef type. */
  public get type(): StringHash {
    const hash = this.native.type
    return typeof hash === 'string' ? StringHash(hash) : StringHashInstance.wrap(hash)
  }
  /** For type on ResourceRef using type. */
  public static forType(type: string): ResourceRef {
    return ResourceRefInstance.wrap(
      checkSdkReturn(Raw.ResourceRef.new(type), 'ResourceRef.new .emmylua/Variant.d.lua:82 #1', {
        kind: 'ResourceRef',
        classes: ['ResourceRef'],
      }),
    )
  }
}
/** 以类型和资源名标识一项资源。 */
export type ResourceRef = ResourceRefInstance
/** 创建使用默认参数的 ResourceRef。 */
export function ResourceRef(): ResourceRef {
  return ResourceRefInstance.wrap(
    checkSdkReturn(Raw.ResourceRef(), 'ResourceRef .emmylua/Variant.d.lua:76 #1', {
      kind: 'ResourceRef',
      classes: ['ResourceRef'],
    }),
  )
}

/**
 * 由资源类型和一组资源名称组成的引用列表。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class ResourceRefListInstance {
  /** @internal */
  public readonly native: Raw.ResourceRefList
  private constructor(value: Raw.ResourceRefList) {
    this.native = value
  }
  /** @internal */
  public static wrap(value: Raw.ResourceRefList): ResourceRefListInstance {
    return new ResourceRefListInstance(value)
  }
  /** 创建使用默认参数的 ResourceRefList。 */
  public static new(): ResourceRefList {
    return ResourceRefListInstance.wrap(
      checkSdkReturn(
        Raw.ResourceRefList.new(),
        'ResourceRefList.new .emmylua/Variant.d.lua:103 #1',
        { kind: 'ResourceRefList', classes: ['ResourceRefList'] },
      ),
    )
  }
  /** The ResourceRefList type. */
  public get type(): StringHash {
    const hash = this.native.type
    return typeof hash === 'string' ? StringHash(hash) : StringHashInstance.wrap(hash)
  }
  /** For type on ResourceRefList using type. */
  public static forType(type: string): ResourceRefList {
    return ResourceRefListInstance.wrap(
      checkSdkReturn(
        Raw.ResourceRefList.new(type),
        'ResourceRefList.new .emmylua/Variant.d.lua:101 #1',
        { kind: 'ResourceRefList', classes: ['ResourceRefList'] },
      ),
    )
  }
}
/** 由资源类型和一组资源名称组成的引用列表。 */
export type ResourceRefList = ResourceRefListInstance
/** 创建使用默认参数的 ResourceRefList。 */
export function ResourceRefList(): ResourceRefList {
  return ResourceRefListInstance.wrap(
    checkSdkReturn(Raw.ResourceRefList(), 'ResourceRefList .emmylua/Variant.d.lua:96 #1', {
      kind: 'ResourceRefList',
      classes: ['ResourceRefList'],
    }),
  )
}

/**
 * 封装一个带引擎类型标识的值，按实际类型选用读取方法。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class VariantInstance {
  /** @internal */
  public readonly native: Raw.Variant
  private constructor(value: Raw.Variant) {
    this.native = value
  }
  /** @internal */
  public static wrap(value: Raw.Variant): VariantInstance {
    return new VariantInstance(value)
  }
  /** The Variant type. */
  public get type(): number {
    return this.native.type
  }
  /** The Variant type name. */
  public get typeName(): string {
    return this.native.typeName
  }
  /** 是否为零。 */
  public get zero(): boolean {
    return this.native.zero
  }
  /** 是否内容为空。 */
  public get empty(): boolean {
    return this.native.empty
  }
  /** Setup on Variant using typeValue. */
  public _Setup(typeValue: string): void {
    const [result] = this.native._Setup(typeValue)
    checkSdkReturn(result, 'Variant:_Setup .emmylua/Variant.d.lua:154 #1', {
      kind: 'nil',
    })
  }
  /** 清空当前内容。 */
  public Clear(): void {
    const [result] = this.native.Clear()
    checkSdkReturn(result, 'Variant:Clear .emmylua/Variant.d.lua:157 #1', {
      kind: 'nil',
    })
  }
  /** Return Variant int. */
  public GetInt(): number {
    return checkSdkReturn(this.native.GetInt(), 'Variant:GetInt .emmylua/Variant.d.lua:168 #1', {
      kind: 'integer',
    })
  }
  /** Return Variant U int. */
  public GetUInt(): number {
    return checkSdkReturn(this.native.GetUInt(), 'Variant:GetUInt .emmylua/Variant.d.lua:171 #1', {
      kind: 'integer',
    })
  }
  /** Return Variant int64. */
  public GetInt64(): number {
    return checkSdkReturn(
      this.native.GetInt64(),
      'Variant:GetInt64 .emmylua/Variant.d.lua:174 #1',
      { kind: 'integer' },
    )
  }
  /** Return Variant U int64. */
  public GetUInt64(): number {
    return checkSdkReturn(
      this.native.GetUInt64(),
      'Variant:GetUInt64 .emmylua/Variant.d.lua:177 #1',
      { kind: 'integer' },
    )
  }
  /** Return Variant bool. */
  public GetBool(): boolean {
    return checkSdkReturn(this.native.GetBool(), 'Variant:GetBool .emmylua/Variant.d.lua:183 #1', {
      kind: 'boolean',
    })
  }
  /** Return Variant float. */
  public GetFloat(): number {
    return checkSdkReturn(
      this.native.GetFloat(),
      'Variant:GetFloat .emmylua/Variant.d.lua:186 #1',
      { kind: 'number' },
    )
  }
  /** Return Variant double. */
  public GetDouble(): number {
    return checkSdkReturn(
      this.native.GetDouble(),
      'Variant:GetDouble .emmylua/Variant.d.lua:189 #1',
      { kind: 'number' },
    )
  }
  /** Return Variant vector2. */
  public GetVector2(): Vector2 {
    return Vector2Instance.wrap(
      checkSdkReturn(this.native.GetVector2(), 'Variant:GetVector2 .emmylua/Variant.d.lua:192 #1', {
        kind: 'Vector2',
        classes: ['Vector2'],
      }),
    )
  }
  /** Return Variant vector3. */
  public GetVector3(): Vector3 {
    return Vector3Instance.wrap(
      checkSdkReturn(this.native.GetVector3(), 'Variant:GetVector3 .emmylua/Variant.d.lua:195 #1', {
        kind: 'Vector3',
        classes: ['Vector3'],
      }),
    )
  }
  /** Return Variant vector4. */
  public GetVector4(): Vector4 {
    return Vector4Instance.wrap(
      checkSdkReturn(this.native.GetVector4(), 'Variant:GetVector4 .emmylua/Variant.d.lua:198 #1', {
        kind: 'Vector4',
        classes: ['Vector4'],
      }),
    )
  }
  /** Return Variant quaternion. */
  public GetQuaternion(): Quaternion {
    return QuaternionInstance.wrap(
      checkSdkReturn(
        this.native.GetQuaternion(),
        'Variant:GetQuaternion .emmylua/Variant.d.lua:201 #1',
        { kind: 'Quaternion', classes: ['Quaternion'] },
      ),
    )
  }
  /** 返回当前使用的颜色。 */
  public GetColor(): Color {
    return ColorInstance.wrap(
      checkSdkReturn(this.native.GetColor(), 'Variant:GetColor .emmylua/Variant.d.lua:204 #1', {
        kind: 'Color',
        classes: ['Color'],
      }),
    )
  }
  /** Return Variant string. */
  public GetString(): string {
    return checkSdkReturn(
      this.native.GetString(),
      'Variant:GetString .emmylua/Variant.d.lua:207 #1',
      { kind: 'string' },
    )
  }
  /** Return Variant raw buffer. */
  public GetRawBuffer(): ReadonlyArray<number> {
    return checkSdkReturn(
      this.native.GetRawBuffer(),
      'Variant:GetRawBuffer .emmylua/Variant.d.lua:210 #1',
      { kind: 'array', element: { kind: 'number' } },
    )
  }
  /** Return Variant buffer. */
  public GetBuffer(): VectorBuffer {
    return VectorBufferInstance.wrap(
      checkSdkReturn(this.native.GetBuffer(), 'Variant:GetBuffer .emmylua/Variant.d.lua:213 #1', {
        kind: 'VectorBuffer',
        classes: ['VectorBuffer'],
      }),
    )
  }
  /** Return Variant resource ref. */
  public GetResourceRef(): ResourceRef {
    return ResourceRefInstance.wrap(
      checkSdkReturn(
        this.native.GetResourceRef(),
        'Variant:GetResourceRef .emmylua/Variant.d.lua:220 #1',
        { kind: 'ResourceRef', classes: ['ResourceRef'] },
      ),
    )
  }
  /** Return Variant resource ref list. */
  public GetResourceRefList(): ResourceRefList {
    return ResourceRefListInstance.wrap(
      checkSdkReturn(
        this.native.GetResourceRefList(),
        'Variant:GetResourceRefList .emmylua/Variant.d.lua:223 #1',
        { kind: 'ResourceRefList', classes: ['ResourceRefList'] },
      ),
    )
  }
  /** Return Variant variant vector. */
  public GetVariantVector(): ReadonlyArray<Variant> {
    return checkSdkReturn(
      this.native.GetVariantVector(),
      'Variant:GetVariantVector .emmylua/Variant.d.lua:226 #1',
      { kind: 'array', element: { kind: 'Variant', classes: ['Variant'] } },
    ).map((v) => VariantInstance.wrap(v))
  }
  /** Return Variant variant map. */
  public GetVariantMap(): Option<VariantMap> {
    return Option.fromUndefined(
      checkSdkReturn(
        this.native.GetVariantMap(),
        'Variant:GetVariantMap .emmylua/Variant.manual.d.lua:93 #1',
        {
          kind: 'union',
          alternatives: [{ kind: 'VariantMap', classes: ['VariantMap'] }, { kind: 'nil' }],
        },
      ),
    ).map((value) => VariantMapInstance.wrap(value))
  }
  /** Return Variant string vector. */
  public GetStringVector(): ReadonlyArray<string> {
    return checkSdkReturn(
      this.native.GetStringVector(),
      'Variant:GetStringVector .emmylua/Variant.d.lua:232 #1',
      { kind: 'array', element: { kind: 'string' } },
    )
  }
  /** Return Variant rect. */
  public GetRect(): Rect {
    return RectInstance.wrap(
      checkSdkReturn(this.native.GetRect(), 'Variant:GetRect .emmylua/Variant.d.lua:235 #1', {
        kind: 'Rect',
        classes: ['Rect'],
      }),
    )
  }
  /** Return Variant integer rect. */
  public GetIntRect(): IntRect {
    return IntRectInstance.wrap(
      checkSdkReturn(this.native.GetIntRect(), 'Variant:GetIntRect .emmylua/Variant.d.lua:238 #1', {
        kind: 'IntRect',
        classes: ['IntRect'],
      }),
    )
  }
  /** Return Variant integer vector2. */
  public GetIntVector2(): IntVector2 {
    return IntVector2Instance.wrap(
      checkSdkReturn(
        this.native.GetIntVector2(),
        'Variant:GetIntVector2 .emmylua/Variant.d.lua:241 #1',
        { kind: 'IntVector2', classes: ['IntVector2'] },
      ),
    )
  }
  /** Return Variant integer vector3. */
  public GetIntVector3(): IntVector3 {
    return IntVector3Instance.wrap(
      checkSdkReturn(
        this.native.GetIntVector3(),
        'Variant:GetIntVector3 .emmylua/Variant.d.lua:244 #1',
        { kind: 'IntVector3', classes: ['IntVector3'] },
      ),
    )
  }
  /** Return Variant matrix3. */
  public GetMatrix3(): Matrix3 {
    return Matrix3Instance.wrap(
      checkSdkReturn(this.native.GetMatrix3(), 'Variant:GetMatrix3 .emmylua/Variant.d.lua:247 #1', {
        kind: 'Matrix3',
        classes: ['Matrix3'],
      }),
    )
  }
  /** Return Variant matrix3x4. */
  public GetMatrix3x4(): Matrix3x4 {
    return Matrix3x4Instance.wrap(
      checkSdkReturn(
        this.native.GetMatrix3x4(),
        'Variant:GetMatrix3x4 .emmylua/Variant.d.lua:250 #1',
        { kind: 'Matrix3x4', classes: ['Matrix3x4'] },
      ),
    )
  }
  /** Return Variant matrix4. */
  public GetMatrix4(): Matrix4 {
    return Matrix4Instance.wrap(
      checkSdkReturn(this.native.GetMatrix4(), 'Variant:GetMatrix4 .emmylua/Variant.d.lua:253 #1', {
        kind: 'Matrix4',
        classes: ['Matrix4'],
      }),
    )
  }
  /** 返回当前值的类型标识。 */
  public GetType(): number {
    return checkSdkReturn(this.native.GetType(), 'Variant:GetType .emmylua/Variant.d.lua:256 #1', {
      kind: 'integer',
    })
  }
  /** 返回引擎注册的类型名称。 */
  public GetTypeName(): string {
    return checkSdkReturn(
      this.native.GetTypeName(),
      'Variant:GetTypeName .emmylua/Variant.d.lua:259 #1',
      { kind: 'string' },
    )
  }
  /** 返回当前值的字符串表示。 */
  public ToString(): string {
    return checkSdkReturn(
      this.native.ToString(),
      'Variant:ToString .emmylua/Variant.d.lua:262 #1',
      { kind: 'string' },
    )
  }
  /** 判断是否为零。 */
  public IsZero(): boolean {
    return checkSdkReturn(this.native.IsZero(), 'Variant:IsZero .emmylua/Variant.d.lua:265 #1', {
      kind: 'boolean',
    })
  }
  /** 判断当前是否为空。 */
  public IsEmpty(): boolean {
    return checkSdkReturn(this.native.IsEmpty(), 'Variant:IsEmpty .emmylua/Variant.d.lua:268 #1', {
      kind: 'boolean',
    })
  }
  /** 用 value 创建 Variant。 */
  public static new(...args: [value: boolean]): Variant
  /** 用 value 创建 Variant。 */
  public static new(...args: [value: number]): Variant
  /** 用 value 创建 Variant。 */
  public static new(...args: [value: string]): Variant
  /** 用 value 创建 Variant。 */
  public static new(...args: [value: Vector2]): Variant
  /** 用 value 创建 Variant。 */
  public static new(...args: [value: Vector3]): Variant
  /** 用 value 创建 Variant。 */
  public static new(...args: [value: Vector4]): Variant
  /** 用 value 创建 Variant。 */
  public static new(...args: [value: Quaternion]): Variant
  /** 用 value 创建 Variant。 */
  public static new(...args: [value: Color]): Variant
  /** 用 value 创建 Variant。 */
  public static new(...args: [value: IntRect]): Variant
  /** 用 value 创建 Variant。 */
  public static new(...args: [value: IntVector2]): Variant
  /** 用 value 创建 Variant。 */
  public static new(...args: [value: IntVector3]): Variant
  /** 用 typeValue、value 创建 Variant。 */
  public static new(...args: [typeValue: string, value: string]): Variant
  /** 用 typeValue、value 创建 Variant。 */
  public static new(...args: [typeValue: number, value: string]): Variant
  /** 创建尚未存入值的 Variant。 */
  public static new(...args: []): Variant
  public static new(
    ...args:
      | [value: boolean]
      | [value: number]
      | [value: string]
      | [value: Vector2]
      | [value: Vector3]
      | [value: Vector4]
      | [value: Quaternion]
      | [value: Color]
      | [value: IntRect]
      | [value: IntVector2]
      | [value: IntVector3]
      | [typeValue: string, value: string]
      | [typeValue: number, value: string]
      | []
  ): Variant {
    switch (args.length) {
      case 0: {
        return VariantInstance.wrap(
          checkSdkReturn(Raw.Variant.new(), 'Variant.new .emmylua/Variant.d.lua:150 #1', {
            kind: 'Variant',
            classes: ['Variant'],
          }),
        )
      }
      case 1:
        return VariantInstance.fromValue(args[0])

      case 2: {
        const [v0, v1] = args
        if (typeof v0 === 'string')
          return VariantInstance.wrap(
            checkSdkReturn(Raw.Variant.new(v0, v1), 'Variant.new .emmylua/Variant.d.lua:146 #1', {
              kind: 'Variant',
              classes: ['Variant'],
            }),
          )
        return VariantInstance.wrap(
          checkSdkReturn(Raw.Variant.new(v0, v1), 'Variant.new .emmylua/Variant.d.lua:148 #1', {
            kind: 'Variant',
            classes: ['Variant'],
          }),
        )
      }
    }
  }
  private static fromValue(
    v0:
      | boolean
      | number
      | string
      | Vector2
      | Vector3
      | Vector4
      | Quaternion
      | Color
      | IntRect
      | IntVector2
      | IntVector3,
  ): Variant {
    if (typeof v0 === 'boolean')
      return VariantInstance.wrap(
        checkSdkReturn(Raw.Variant.new(v0), 'Variant.new .emmylua/Variant.d.lua:132 #1', {
          kind: 'Variant',
          classes: ['Variant'],
        }),
      )
    if (typeof v0 === 'number')
      return VariantInstance.wrap(
        checkSdkReturn(Raw.Variant.new(v0), 'Variant.new .emmylua/Variant.d.lua:133 #1', {
          kind: 'Variant',
          classes: ['Variant'],
        }),
      )
    if (typeof v0 === 'string')
      return VariantInstance.wrap(
        checkSdkReturn(Raw.Variant.new(v0), 'Variant.new .emmylua/Variant.d.lua:134 #1', {
          kind: 'Variant',
          classes: ['Variant'],
        }),
      )
    if (v0 instanceof Vector2Instance)
      return VariantInstance.wrap(
        checkSdkReturn(Raw.Variant.new(v0.native), 'Variant.new .emmylua/Variant.d.lua:135 #1', {
          kind: 'Variant',
          classes: ['Variant'],
        }),
      )
    if (v0 instanceof Vector3Instance)
      return VariantInstance.wrap(
        checkSdkReturn(Raw.Variant.new(v0.native), 'Variant.new .emmylua/Variant.d.lua:136 #1', {
          kind: 'Variant',
          classes: ['Variant'],
        }),
      )
    if (v0 instanceof Vector4Instance)
      return VariantInstance.wrap(
        checkSdkReturn(Raw.Variant.new(v0.native), 'Variant.new .emmylua/Variant.d.lua:137 #1', {
          kind: 'Variant',
          classes: ['Variant'],
        }),
      )
    if (v0 instanceof QuaternionInstance)
      return VariantInstance.wrap(
        checkSdkReturn(Raw.Variant.new(v0.native), 'Variant.new .emmylua/Variant.d.lua:138 #1', {
          kind: 'Variant',
          classes: ['Variant'],
        }),
      )
    if (v0 instanceof ColorInstance)
      return VariantInstance.wrap(
        checkSdkReturn(Raw.Variant.new(v0.native), 'Variant.new .emmylua/Variant.d.lua:139 #1', {
          kind: 'Variant',
          classes: ['Variant'],
        }),
      )
    if (v0 instanceof IntRectInstance)
      return VariantInstance.wrap(
        checkSdkReturn(Raw.Variant.new(v0.native), 'Variant.new .emmylua/Variant.d.lua:140 #1', {
          kind: 'Variant',
          classes: ['Variant'],
        }),
      )
    if (v0 instanceof IntVector2Instance)
      return VariantInstance.wrap(
        checkSdkReturn(Raw.Variant.new(v0.native), 'Variant.new .emmylua/Variant.d.lua:141 #1', {
          kind: 'Variant',
          classes: ['Variant'],
        }),
      )
    return VariantInstance.wrap(
      checkSdkReturn(Raw.Variant.new(v0.native), 'Variant.new .emmylua/Variant.d.lua:142 #1', {
        kind: 'Variant',
        classes: ['Variant'],
      }),
    )
  }
  /** 设置Variant 的数据。 */
  public Set(rhs: Variant): void {
    const [result] = this.native.Set(rhs.native)
    checkSdkReturn(result, 'Variant:Set .emmylua/Variant.d.lua:161 #1', {
      kind: 'nil',
    })
  }

  /** Return Variant string hash. */
  public GetStringHash(): StringHash {
    const hash = checkSdkReturn(
      this.native.GetStringHash(),
      'Variant:GetStringHash .emmylua/Variant.d.lua:180 #1',
      {
        kind: 'union',
        alternatives: [{ kind: 'StringHash', classes: ['StringHash'] }, { kind: 'string' }],
      },
    )
    return typeof hash === 'string' ? StringHash(hash) : StringHashInstance.wrap(hash)
  }
}
/** 封装一个带引擎类型标识的值，按实际类型选用读取方法。 */
export type Variant = VariantInstance
/** 用 value 创建 Variant。 */
export function Variant(...args: [value: boolean]): Variant
/** 用 value 创建 Variant。 */
export function Variant(...args: [value: number]): Variant
/** 用 value 创建 Variant。 */
export function Variant(...args: [value: string]): Variant
/** 用 value 创建 Variant。 */
export function Variant(...args: [value: Vector2]): Variant
/** 用 value 创建 Variant。 */
export function Variant(...args: [value: Vector3]): Variant
/** 用 value 创建 Variant。 */
export function Variant(...args: [value: Vector4]): Variant
/** 用 value 创建 Variant。 */
export function Variant(...args: [value: Quaternion]): Variant
/** 用 value 创建 Variant。 */
export function Variant(...args: [value: Color]): Variant
/** 用 value 创建 Variant。 */
export function Variant(...args: [value: IntRect]): Variant
/** 用 value 创建 Variant。 */
export function Variant(...args: [value: IntVector2]): Variant
/** 用 value 创建 Variant。 */
export function Variant(...args: [value: IntVector3]): Variant
/** 创建尚未存入值的 Variant。 */
export function Variant(...args: []): Variant
/** 用 type、value 创建 Variant。 */
export function Variant(...args: [type: string, value: string]): Variant
/** 用 type、value 创建 Variant。 */
export function Variant(...args: [type: number, value: string]): Variant
export function Variant(
  ...args:
    | []
    | [
        value:
          | boolean
          | number
          | string
          | Vector2
          | Vector3
          | Vector4
          | Quaternion
          | Color
          | IntRect
          | IntVector2
          | IntVector3,
      ]
    | [type: number | string, value: string]
): Variant {
  if (args.length === 0)
    return VariantInstance.wrap(
      checkSdkReturn(Raw.Variant(), 'Variant .emmylua/Variant.d.lua:123 #1', {
        kind: 'Variant',
        classes: ['Variant'],
      }),
    )
  if (args.length === 2) {
    const [type, value] = args
    if (typeof type === 'number')
      return VariantInstance.wrap(
        checkSdkReturn(Raw.Variant(type, value), 'Variant .emmylua/Variant.d.lua:122 #1', {
          kind: 'Variant',
          classes: ['Variant'],
        }),
      )
    return VariantInstance.wrap(
      checkSdkReturn(Raw.Variant(type, value), 'Variant .emmylua/Variant.d.lua:121 #1', {
        kind: 'Variant',
        classes: ['Variant'],
      }),
    )
  }
  const value = args[0]
  if (typeof value === 'boolean')
    return VariantInstance.wrap(
      checkSdkReturn(Raw.Variant(value), 'Variant .emmylua/Variant.d.lua:108 #1', {
        kind: 'Variant',
        classes: ['Variant'],
      }),
    )
  if (typeof value === 'number')
    return VariantInstance.wrap(
      checkSdkReturn(Raw.Variant(value), 'Variant .emmylua/Variant.d.lua:109 #1', {
        kind: 'Variant',
        classes: ['Variant'],
      }),
    )
  if (typeof value === 'string')
    return VariantInstance.wrap(
      checkSdkReturn(Raw.Variant(value), 'Variant .emmylua/Variant.d.lua:110 #1', {
        kind: 'Variant',
        classes: ['Variant'],
      }),
    )
  if (value instanceof Vector2Instance)
    return VariantInstance.wrap(
      checkSdkReturn(Raw.Variant(value.native), 'Variant .emmylua/Variant.d.lua:111 #1', {
        kind: 'Variant',
        classes: ['Variant'],
      }),
    )
  if (value instanceof Vector3Instance)
    return VariantInstance.wrap(
      checkSdkReturn(Raw.Variant(value.native), 'Variant .emmylua/Variant.d.lua:112 #1', {
        kind: 'Variant',
        classes: ['Variant'],
      }),
    )
  if (value instanceof Vector4Instance)
    return VariantInstance.wrap(
      checkSdkReturn(Raw.Variant(value.native), 'Variant .emmylua/Variant.d.lua:113 #1', {
        kind: 'Variant',
        classes: ['Variant'],
      }),
    )
  if (value instanceof QuaternionInstance)
    return VariantInstance.wrap(
      checkSdkReturn(Raw.Variant(value.native), 'Variant .emmylua/Variant.d.lua:114 #1', {
        kind: 'Variant',
        classes: ['Variant'],
      }),
    )
  if (value instanceof ColorInstance)
    return VariantInstance.wrap(
      checkSdkReturn(Raw.Variant(value.native), 'Variant .emmylua/Variant.d.lua:115 #1', {
        kind: 'Variant',
        classes: ['Variant'],
      }),
    )
  if (value instanceof IntRectInstance)
    return VariantInstance.wrap(
      checkSdkReturn(Raw.Variant(value.native), 'Variant .emmylua/Variant.d.lua:116 #1', {
        kind: 'Variant',
        classes: ['Variant'],
      }),
    )
  if (value instanceof IntVector2Instance)
    return VariantInstance.wrap(
      checkSdkReturn(Raw.Variant(value.native), 'Variant .emmylua/Variant.d.lua:117 #1', {
        kind: 'Variant',
        classes: ['Variant'],
      }),
    )
  return VariantInstance.wrap(
    checkSdkReturn(Raw.Variant(value.native), 'Variant .emmylua/Variant.d.lua:118 #1', {
      kind: 'Variant',
      classes: ['Variant'],
    }),
  )
}

/**
 * 以名称为键保存 Variant 值，常用于传递事件参数。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class VariantMapInstance {
  /** @internal */
  public readonly native: Raw.VariantMap
  private constructor(value: Raw.VariantMap) {
    this.native = value
  }
  /** @internal */
  public static wrap(value: Raw.VariantMap): VariantMapInstance {
    return new VariantMapInstance(value)
  }
  /** Setup on VariantMap using typeValue. */
  public _Setup(typeValue: string): void {
    const [result] = this.native._Setup(typeValue)
    checkSdkReturn(result, 'VariantMap:_Setup .emmylua/Variant.d.lua:280 #1', { kind: 'nil' })
  }
  /** Get an integer value from the VariantMap by key */
  public GetInt(key: string): number {
    return checkSdkReturn(
      this.native.GetInt(key),
      'VariantMap:GetInt .emmylua/Variant.manual.d.lua:112 #1',
      { kind: 'integer' },
    )
  }
  /** Get a string value from the VariantMap by key */
  public GetString(key: string): string {
    return checkSdkReturn(
      this.native.GetString(key),
      'VariantMap:GetString .emmylua/Variant.manual.d.lua:117 #1',
      { kind: 'string' },
    )
  }
  /** Get a boolean value from the VariantMap by key */
  public GetBool(key: string): boolean {
    return checkSdkReturn(
      this.native.GetBool(key),
      'VariantMap:GetBool .emmylua/Variant.manual.d.lua:122 #1',
      { kind: 'boolean' },
    )
  }
  /** Get a float value from the VariantMap by key */
  public GetFloat(key: string): number {
    return checkSdkReturn(
      this.native.GetFloat(key),
      'VariantMap:GetFloat .emmylua/Variant.manual.d.lua:127 #1',
      { kind: 'number' },
    )
  }
  /** Get a Vector2 value from the VariantMap by key */
  public GetVector2(key: string): Vector2 {
    return Vector2Instance.wrap(
      checkSdkReturn(
        this.native.GetVector2(key),
        'VariantMap:GetVector2 .emmylua/Variant.manual.d.lua:132 #1',
        { kind: 'Vector2', classes: ['Vector2'] },
      ),
    )
  }
  /** Get a Vector3 value from the VariantMap by key */
  public GetVector3(key: string): Vector3 {
    return Vector3Instance.wrap(
      checkSdkReturn(
        this.native.GetVector3(key),
        'VariantMap:GetVector3 .emmylua/Variant.manual.d.lua:137 #1',
        { kind: 'Vector3', classes: ['Vector3'] },
      ),
    )
  }
  /** Get a Quaternion value from the VariantMap by key */
  public GetQuaternion(key: string): Quaternion {
    return QuaternionInstance.wrap(
      checkSdkReturn(
        this.native.GetQuaternion(key),
        'VariantMap:GetQuaternion .emmylua/Variant.manual.d.lua:142 #1',
        { kind: 'Quaternion', classes: ['Quaternion'] },
      ),
    )
  }
  /** Get a Color value from the VariantMap by key */
  public GetColor(key: string): Color {
    return ColorInstance.wrap(
      checkSdkReturn(
        this.native.GetColor(key),
        'VariantMap:GetColor .emmylua/Variant.manual.d.lua:147 #1',
        { kind: 'Color', classes: ['Color'] },
      ),
    )
  }
  /** Get a StringHash value from the VariantMap by key */
  public GetStringHash(key: string): StringHash {
    return StringHashInstance.wrap(
      checkSdkReturn(
        this.native.GetStringHash(key),
        'VariantMap:GetStringHash .emmylua/Variant.manual.d.lua:152 #1',
        { kind: 'StringHash', classes: ['StringHash'] },
      ),
    )
  }
  /** Get a buffer value from the VariantMap by key (returns a VectorBuffer copy) */
  public GetBuffer(key: string): VectorBuffer {
    return VectorBufferInstance.wrap(
      checkSdkReturn(
        this.native.GetBuffer(key),
        'VariantMap:GetBuffer .emmylua/Variant.manual.d.lua:162 #1',
        { kind: 'VectorBuffer', classes: ['VectorBuffer'] },
      ),
    )
  }
  /** Get a variant vector value from the VariantMap by key (returns a Lua table) */
  public GetVariantVector(key: string): ReadonlyArray<Variant> {
    return checkSdkReturn(
      this.native.GetVariantVector(key),
      'VariantMap:GetVariantVector .emmylua/Variant.manual.d.lua:167 #1',
      { kind: 'array', element: { kind: 'Variant', classes: ['Variant'] } },
    ).map((v) => VariantInstance.wrap(v))
  }
  /** Get a string vector value from the VariantMap by key (returns a Lua table) */
  public GetStringVector(key: string): ReadonlyArray<string> {
    return checkSdkReturn(
      this.native.GetStringVector(key),
      'VariantMap:GetStringVector .emmylua/Variant.manual.d.lua:172 #1',
      { kind: 'array', element: { kind: 'string' } },
    )
  }
  /** Get a nested variant map by key; Option.None() when the value is not a VariantMap */
  public GetVariantMap(key: string): Option<VariantMap> {
    return Option.fromUndefined(
      checkSdkReturn(
        this.native.GetVariantMap(key),
        'VariantMap:GetVariantMap .emmylua/Variant.manual.d.lua:177 #1',
        {
          kind: 'union',
          alternatives: [{ kind: 'VariantMap', classes: ['VariantMap'] }, { kind: 'nil' }],
        },
      ),
    ).map((v) => VariantMapInstance.wrap(v))
  }
  /** Get an IntRect value from the VariantMap by key */
  public GetIntRect(key: string): IntRect {
    return IntRectInstance.wrap(
      checkSdkReturn(
        this.native.GetIntRect(key),
        'VariantMap:GetIntRect .emmylua/Variant.manual.d.lua:182 #1',
        { kind: 'IntRect', classes: ['IntRect'] },
      ),
    )
  }
  /** Get an IntVector2 value from the VariantMap by key */
  public GetIntVector2(key: string): IntVector2 {
    return IntVector2Instance.wrap(
      checkSdkReturn(
        this.native.GetIntVector2(key),
        'VariantMap:GetIntVector2 .emmylua/Variant.manual.d.lua:187 #1',
        { kind: 'IntVector2', classes: ['IntVector2'] },
      ),
    )
  }
  /** Get an IntVector3 value from the VariantMap by key */
  public GetIntVector3(key: string): IntVector3 {
    return IntVector3Instance.wrap(
      checkSdkReturn(
        this.native.GetIntVector3(key),
        'VariantMap:GetIntVector3 .emmylua/Variant.manual.d.lua:192 #1',
        { kind: 'IntVector3', classes: ['IntVector3'] },
      ),
    )
  }
  /** Get a Matrix3 value from the VariantMap by key */
  public GetMatrix3(key: string): Matrix3 {
    return Matrix3Instance.wrap(
      checkSdkReturn(
        this.native.GetMatrix3(key),
        'VariantMap:GetMatrix3 .emmylua/Variant.manual.d.lua:197 #1',
        { kind: 'Matrix3', classes: ['Matrix3'] },
      ),
    )
  }
  /** Get a Matrix3x4 value from the VariantMap by key */
  public GetMatrix3x4(key: string): Matrix3x4 {
    return Matrix3x4Instance.wrap(
      checkSdkReturn(
        this.native.GetMatrix3x4(key),
        'VariantMap:GetMatrix3x4 .emmylua/Variant.manual.d.lua:202 #1',
        { kind: 'Matrix3x4', classes: ['Matrix3x4'] },
      ),
    )
  }
  /** Get a Matrix4 value from the VariantMap by key */
  public GetMatrix4(key: string): Matrix4 {
    return Matrix4Instance.wrap(
      checkSdkReturn(
        this.native.GetMatrix4(key),
        'VariantMap:GetMatrix4 .emmylua/Variant.manual.d.lua:207 #1',
        { kind: 'Matrix4', classes: ['Matrix4'] },
      ),
    )
  }
  /** 创建使用默认参数的 VariantMap。 */
  public static new(): VariantMap {
    return VariantMapInstance.wrap(
      checkSdkReturn(Raw.VariantMap.new(), 'VariantMap.new .emmylua/Variant.d.lua:276 #1', {
        kind: 'VariantMap',
        classes: ['VariantMap'],
      }),
    )
  }
}
/** 以名称为键保存 Variant 值，常用于传递事件参数。 */
export type VariantMap = VariantMapInstance
/** 创建使用默认参数的 VariantMap。 */
export function VariantMap(): VariantMap {
  return VariantMapInstance.wrap(
    checkSdkReturn(Raw.VariantMap(), 'VariantMap .emmylua/Variant.d.lua:273 #1', {
      kind: 'VariantMap',
      classes: ['VariantMap'],
    }),
  )
}

/**
 * Voxel grid，用于访问引擎资源数据。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class VoxelGridInstance {
  /** @internal */
  public readonly native: Raw.VoxelGrid
  private constructor(value: Raw.VoxelGrid) {
    this.native = value
  }
  /** @internal */
  public static wrap(value: Raw.VoxelGrid): VoxelGridInstance {
    return new VoxelGridInstance(value)
  }
  /** The VoxelGrid dimensions. */
  public get dimensions(): IntVector3 {
    return IntVector3Instance.wrap(this.native.dimensions)
  }
  /** The VoxelGrid solid count. */
  public get solidCount(): number {
    return this.native.solidCount
  }
  /** Check whether VoxelGrid is solid. */
  public IsSolid(x: number, y: number, z: number): boolean {
    return checkSdkReturn(
      this.native.IsSolid(x, y, z),
      'VoxelGrid:IsSolid .emmylua/VoxelGrid.d.lua:13 #1',
      { kind: 'boolean' },
    )
  }
  /** Set VoxelGrid solid. */
  public SetSolid(x: number, y: number, z: number, solid: boolean): void {
    const [result] = this.native.SetSolid(x, y, z, solid)
    checkSdkReturn(result, 'VoxelGrid:SetSolid .emmylua/VoxelGrid.d.lua:20 #1', { kind: 'nil' })
  }
  /** Return VoxelGrid voxel material. */
  public GetVoxelMaterial(x: number, y: number, z: number): number {
    return checkSdkReturn(
      this.native.GetVoxelMaterial(x, y, z),
      'VoxelGrid:GetVoxelMaterial .emmylua/VoxelGrid.d.lua:26 #1',
      { kind: 'number' },
    )
  }
  /**
   * Set VoxelGrid voxel material.
   * @param material - unsigned char
   */
  public SetVoxelMaterial(x: number, y: number, z: number, material: number): void {
    const [result] = this.native.SetVoxelMaterial(x, y, z, material)
    checkSdkReturn(result, 'VoxelGrid:SetVoxelMaterial .emmylua/VoxelGrid.d.lua:33 #1', {
      kind: 'nil',
    })
  }
  /**
   * Paint box on VoxelGrid using x0, y0, z0, x1, y1, z1, material.
   * @param material - unsigned char
   */
  public PaintBox(
    x0: number,
    y0: number,
    z0: number,
    x1: number,
    y1: number,
    z1: number,
    material: number,
  ): void {
    const [result] = this.native.PaintBox(x0, y0, z0, x1, y1, z1, material)
    checkSdkReturn(result, 'VoxelGrid:PaintBox .emmylua/VoxelGrid.d.lua:43 #1', { kind: 'nil' })
  }
  /** Fill box on VoxelGrid using x0, y0, z0, x1, y1, z1, solid. */
  public FillBox(
    x0: number,
    y0: number,
    z0: number,
    x1: number,
    y1: number,
    z1: number,
    solid: boolean,
  ): void {
    const [result] = this.native.FillBox(x0, y0, z0, x1, y1, z1, solid)
    checkSdkReturn(result, 'VoxelGrid:FillBox .emmylua/VoxelGrid.d.lua:53 #1', { kind: 'nil' })
  }
  /** 清空当前内容。 */
  public Clear(): void {
    const [result] = this.native.Clear()
    checkSdkReturn(result, 'VoxelGrid:Clear .emmylua/VoxelGrid.d.lua:56 #1', {
      kind: 'nil',
    })
  }
  /** Check whether VoxelGrid is face exposed. */
  public IsFaceExposed(x: number, y: number, z: number, face: number): boolean {
    return checkSdkReturn(
      this.native.IsFaceExposed(x, y, z, face),
      'VoxelGrid:IsFaceExposed .emmylua/VoxelGrid.d.lua:63 #1',
      { kind: 'boolean' },
    )
  }
  /** Return VoxelGrid dimensions. */
  public GetDimensions(): IntVector3 {
    return IntVector3Instance.wrap(
      checkSdkReturn(
        this.native.GetDimensions(),
        'VoxelGrid:GetDimensions .emmylua/VoxelGrid.d.lua:66 #1',
        { kind: 'IntVector3', classes: ['IntVector3'] },
      ),
    )
  }
  /** Return VoxelGrid solid count. */
  public GetSolidCount(): number {
    return checkSdkReturn(
      this.native.GetSolidCount(),
      'VoxelGrid:GetSolidCount .emmylua/VoxelGrid.d.lua:69 #1',
      { kind: 'integer' },
    )
  }
}
/** 以 VoxelGridInstance 访问 VoxelGrid 的属性和实例方法。 */
export type VoxelGrid = VoxelGridInstance

/**
 * Voxel palette slot stats，用于访问引擎资源数据。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class VoxelPaletteSlotStatsInstance {
  /** @internal */
  public readonly native: Raw.VoxelPaletteSlotStats
  private constructor(value: Raw.VoxelPaletteSlotStats) {
    this.native = value
  }
  /** @internal */
  public static wrap(value: Raw.VoxelPaletteSlotStats): VoxelPaletteSlotStatsInstance {
    return new VoxelPaletteSlotStatsInstance(value)
  }
  /** Slots in the palette atlas (256 with the Legacy layout). */
  public get capacity(): number {
    return this.native.capacity
  }
  /** Slots currently holding a bank, referenced or cached. */
  public get resident(): number {
    return this.native.resident
  }
  /** Slots referenced by at least one attached volume. */
  public get pinned(): number {
    return this.native.pinned
  }
  /** Highest pinned count observed. */
  public get peakPinned(): number {
    return this.native.peakPinned
  }
  /** Requests that found no free slot and rendered with bank 0 instead. */
  public get overflows(): number {
    return this.native.overflows
  }
  /** Cached banks evicted to make room for another bank. */
  public get evictions(): number {
    return this.native.evictions
  }
  /** 创建使用默认参数的 VoxelPaletteSlotStats。 */
  public static new(): VoxelPaletteSlotStats {
    return VoxelPaletteSlotStatsInstance.wrap(
      checkSdkReturn(
        Raw.VoxelPaletteSlotStats.new(),
        'VoxelPaletteSlotStats.new .emmylua/VoxelPhysicsWorld.d.lua:46 #1',
        { kind: 'VoxelPaletteSlotStats', classes: ['VoxelPaletteSlotStats'] },
      ),
    )
  }
}
/** 以 VoxelPaletteSlotStatsInstance 访问 VoxelPaletteSlotStats 的属性和实例方法。 */
export type VoxelPaletteSlotStats = VoxelPaletteSlotStatsInstance
/** 创建使用默认参数的 VoxelPaletteSlotStats。 */
export function VoxelPaletteSlotStats(): VoxelPaletteSlotStats {
  return VoxelPaletteSlotStatsInstance.wrap(
    checkSdkReturn(
      Raw.VoxelPaletteSlotStats(),
      'VoxelPaletteSlotStats .emmylua/VoxelPhysicsWorld.d.lua:37 #1',
      { kind: 'VoxelPaletteSlotStats', classes: ['VoxelPaletteSlotStats'] },
    ),
  )
}

/**
 * Water surface sample，用于读取水面采样结果。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class WaterSurfaceSampleInstance {
  /** @internal */
  public readonly native: Raw.WaterSurfaceSample
  private constructor(value: Raw.WaterSurfaceSample) {
    this.native = value
  }
  /** @internal */
  public static wrap(value: Raw.WaterSurfaceSample): WaterSurfaceSampleInstance {
    return new WaterSurfaceSampleInstance(value)
  }
  /** The WaterSurfaceSample status. */
  public get status(): number {
    return this.native.status
  }
  /** The WaterSurfaceSample query position. */
  public get queryPosition(): Vector3 {
    return Vector3Instance.wrap(this.native.queryPosition)
  }
  /** 时间值。 */
  public get time(): number {
    return this.native.time
  }
  /** The WaterSurfaceSample body ID. */
  public get bodyID(): number {
    return this.native.bodyID
  }
  /** 当前位置。 */
  public get position(): Vector3 {
    return Vector3Instance.wrap(this.native.position)
  }
  /** The WaterSurfaceSample normal. */
  public get normal(): Vector3 {
    return Vector3Instance.wrap(this.native.normal)
  }
  /** The WaterSurfaceSample immersion depth. */
  public get immersionDepth(): number {
    return this.native.immersionDepth
  }
  /** The WaterSurfaceSample velocity. */
  public get velocity(): Vector3 {
    return Vector3Instance.wrap(this.native.velocity)
  }
  /** 是否包含速度数据。 */
  public get hasVelocity(): boolean {
    return this.native.hasVelocity
  }
  /** The WaterSurfaceSample density. */
  public get density(): number {
    return this.native.density
  }
  /** Check whether WaterSurfaceSample is valid. */
  public IsValid(): boolean {
    return checkSdkReturn(
      this.native.IsValid(),
      'WaterSurfaceSample:IsValid .emmylua/WaterBody.d.lua:34 #1',
      { kind: 'boolean' },
    )
  }
  /** 创建使用默认参数的 WaterSurfaceSample。 */
  public static new(): WaterSurfaceSample {
    return WaterSurfaceSampleInstance.wrap(
      checkSdkReturn(
        Raw.WaterSurfaceSample.new(),
        'WaterSurfaceSample.new .emmylua/WaterBody.d.lua:31 #1',
        { kind: 'WaterSurfaceSample', classes: ['WaterSurfaceSample'] },
      ),
    )
  }
}
/** 以 WaterSurfaceSampleInstance 访问 WaterSurfaceSample 的属性和实例方法。 */
export type WaterSurfaceSample = WaterSurfaceSampleInstance
/** 创建使用默认参数的 WaterSurfaceSample。 */
export function WaterSurfaceSample(): WaterSurfaceSample {
  return WaterSurfaceSampleInstance.wrap(
    checkSdkReturn(Raw.WaterSurfaceSample(), 'WaterSurfaceSample .emmylua/WaterBody.d.lua:18 #1', {
      kind: 'WaterSurfaceSample',
      classes: ['WaterSurfaceSample'],
    }),
  )
}

/**
 * Water view state，继承自 Object。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class WaterViewStateInstance {
  /** @internal */
  public readonly native: Raw.WaterViewState
  private constructor(value: Raw.WaterViewState) {
    this.native = value
  }
  /** @internal */
  public static wrap(value: Raw.WaterViewState): WaterViewStateInstance {
    return new WaterViewStateInstance(value)
  }
  /**
   * Return whether this view's actual attachments and backend support the Water pipeline. Water materials are
   * not drawn without an enabled water pass, linear HDR, compute and single sampling or forward 4x MSAA, so scripts
   * can use a fallback material. Graphics must support readable depth at the actual format/sample count.
   * Capability eligibility is independent of backend validation coverage. Frozen once per rendered frame.
   */
  public IsSupported(): boolean {
    return checkSdkReturn(
      this.native.IsSupported(),
      'WaterViewState:IsSupported .emmylua/WaterViewState.d.lua:24 #1',
      { kind: 'boolean' },
    )
  }
  /** Return WaterViewState status. */
  public GetStatus(): number {
    return checkSdkReturn(
      this.native.GetStatus(),
      'WaterViewState:GetStatus .emmylua/WaterViewState.d.lua:27 #1',
      { kind: 'integer' },
    )
  }
  /** Check whether WaterViewState is valid. */
  public IsValid(): boolean {
    return checkSdkReturn(
      this.native.IsValid(),
      'WaterViewState:IsValid .emmylua/WaterViewState.d.lua:30 #1',
      { kind: 'boolean' },
    )
  }
  /** Check whether WaterViewState is underwater. */
  public IsUnderwater(): boolean {
    return checkSdkReturn(
      this.native.IsUnderwater(),
      'WaterViewState:IsUnderwater .emmylua/WaterViewState.d.lua:33 #1',
      { kind: 'boolean' },
    )
  }
  /** Check whether WaterViewState is waterline active. */
  public IsWaterlineActive(): boolean {
    return checkSdkReturn(
      this.native.IsWaterlineActive(),
      'WaterViewState:IsWaterlineActive .emmylua/WaterViewState.d.lua:36 #1',
      { kind: 'boolean' },
    )
  }
  /** Return WaterViewState immersion depth. */
  public GetImmersionDepth(): number {
    return checkSdkReturn(
      this.native.GetImmersionDepth(),
      'WaterViewState:GetImmersionDepth .emmylua/WaterViewState.d.lua:42 #1',
      { kind: 'number' },
    )
  }
  /** Return WaterViewState query position. */
  public GetQueryPosition(): Vector3 {
    return Vector3Instance.wrap(
      checkSdkReturn(
        this.native.GetQueryPosition(),
        'WaterViewState:GetQueryPosition .emmylua/WaterViewState.d.lua:45 #1',
        { kind: 'Vector3', classes: ['Vector3'] },
      ),
    )
  }
  /** Return WaterViewState query time. */
  public GetQueryTime(): number {
    return checkSdkReturn(
      this.native.GetQueryTime(),
      'WaterViewState:GetQueryTime .emmylua/WaterViewState.d.lua:48 #1',
      { kind: 'number' },
    )
  }
  /** Return WaterViewState latency frames. */
  public GetLatencyFrames(): number {
    return checkSdkReturn(
      this.native.GetLatencyFrames(),
      'WaterViewState:GetLatencyFrames .emmylua/WaterViewState.d.lua:51 #1',
      { kind: 'integer' },
    )
  }
  /** Return WaterViewState latency M sec. */
  public GetLatencyMSec(): number {
    return checkSdkReturn(
      this.native.GetLatencyMSec(),
      'WaterViewState:GetLatencyMSec .emmylua/WaterViewState.d.lua:54 #1',
      { kind: 'integer' },
    )
  }
  /** Return WaterViewState last error. */
  public GetLastError(): string {
    return checkSdkReturn(
      this.native.GetLastError(),
      'WaterViewState:GetLastError .emmylua/WaterViewState.d.lua:57 #1',
      { kind: 'string' },
    )
  }
}
/** 以 WaterViewStateInstance 访问 WaterViewState 的属性和实例方法。 */
export type WaterViewState = WaterViewStateInstance

/**
 * XML element，用于访问引擎资源数据。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class XMLElementInstance {
  /** @internal */
  public readonly native: Raw.XMLElement
  private constructor(value: Raw.XMLElement) {
    this.native = value
  }
  /** @internal */
  public static wrap(value: Raw.XMLElement): XMLElementInstance {
    return new XMLElementInstance(value)
  }
  /** The XMLElement EMPTY. */
  public get EMPTY(): XMLElement {
    return XMLElementInstance.wrap(this.native.EMPTY)
  }
  /** 是否表示空值。 */
  public get null(): boolean {
    return this.native.null
  }
  /** 对象名称。 */
  public get name(): string {
    return this.native.name
  }
  /** 直接父级。 */
  public get parent(): XMLElement {
    return XMLElementInstance.wrap(this.native.parent)
  }
  /** 当前值。 */
  public get value(): string {
    return this.native.value
  }
  /** 设置当前值。 */
  public set value(value: string) {
    this.native.value = value
  }
  /** The XMLElement number of attributes. */
  public get numAttributes(): number {
    return this.native.numAttributes
  }
  /** The XMLElement file. */
  public get file(): XMLFile {
    return XMLFileInstance.wrap(this.native.file)
  }
  /** Append XMLElement child. */
  public AppendChild(element: XMLElement, asCopy: boolean): boolean {
    return checkSdkReturn(
      this.native.AppendChild(element.native, asCopy),
      'XMLElement:AppendChild .emmylua/XMLElement.d.lua:17 #1',
      { kind: 'boolean' },
    )
  }
  /** Create XMLElement child. */
  public CreateChild(name: string): XMLElement {
    return XMLElementInstance.wrap(
      checkSdkReturn(
        this.native.CreateChild(name),
        'XMLElement:CreateChild .emmylua/XMLElement.d.lua:21 #1',
        { kind: 'XMLElement', classes: ['XMLElement'] },
      ),
    )
  }
  /** Return XMLElement or create child. */
  public GetOrCreateChild(name: string): XMLElement {
    return XMLElementInstance.wrap(
      checkSdkReturn(
        this.native.GetOrCreateChild(name),
        'XMLElement:GetOrCreateChild .emmylua/XMLElement.d.lua:25 #1',
        { kind: 'XMLElement', classes: ['XMLElement'] },
      ),
    )
  }
  /** Remove XMLElement child. */
  public RemoveChild(element: XMLElement): boolean {
    return checkSdkReturn(
      this.native.RemoveChild(element.native),
      'XMLElement:RemoveChild .emmylua/XMLElement.d.lua:29 #1',
      { kind: 'boolean' },
    )
  }
  /** Remove XMLElement children. */
  public RemoveChildren(...options: [name?: string]): boolean {
    return checkSdkReturn(
      this.native.RemoveChildren(...options),
      'XMLElement:RemoveChildren .emmylua/XMLElement.d.lua:37 #1',
      { kind: 'boolean' },
    )
  }
  /** Remove XMLElement attribute. */
  public RemoveAttribute(...options: [name?: string]): boolean {
    return checkSdkReturn(
      this.native.RemoveAttribute(...options),
      'XMLElement:RemoveAttribute .emmylua/XMLElement.d.lua:41 #1',
      { kind: 'boolean' },
    )
  }
  /** Remove on XMLElement. */
  public Remove(): boolean {
    return checkSdkReturn(
      this.native.Remove(),
      'XMLElement:Remove .emmylua/XMLElement.d.lua:44 #1',
      { kind: 'boolean' },
    )
  }
  /** 写入当前值。 */
  public SetValue(value: string): boolean {
    return checkSdkReturn(
      this.native.SetValue(value),
      'XMLElement:SetValue .emmylua/XMLElement.d.lua:48 #1',
      { kind: 'boolean' },
    )
  }
  /** 写入指定属性的值。 */
  public SetAttribute(name: string, value: string): boolean {
    return checkSdkReturn(
      this.native.SetAttribute(name, value),
      'XMLElement:SetAttribute .emmylua/XMLElement.d.lua:53 #1',
      { kind: 'boolean' },
    )
  }
  /** Set XMLElement bool. */
  public SetBool(name: string, value: boolean): boolean {
    return checkSdkReturn(
      this.native.SetBool(name, value),
      'XMLElement:SetBool .emmylua/XMLElement.d.lua:62 #1',
      { kind: 'boolean' },
    )
  }
  /** Set XMLElement bounding box. */
  public SetBoundingBox(value: BoundingBox): boolean {
    return checkSdkReturn(
      this.native.SetBoundingBox(value.native),
      'XMLElement:SetBoundingBox .emmylua/XMLElement.d.lua:66 #1',
      { kind: 'boolean' },
    )
  }
  /** 设置当前使用的颜色。 */
  public SetColor(name: string, value: Color): boolean {
    return checkSdkReturn(
      this.native.SetColor(name, value.native),
      'XMLElement:SetColor .emmylua/XMLElement.d.lua:71 #1',
      { kind: 'boolean' },
    )
  }
  /** Set XMLElement float. */
  public SetFloat(name: string, value: number): boolean {
    return checkSdkReturn(
      this.native.SetFloat(name, value),
      'XMLElement:SetFloat .emmylua/XMLElement.d.lua:76 #1',
      { kind: 'boolean' },
    )
  }
  /** Set XMLElement double. */
  public SetDouble(name: string, value: number): boolean {
    return checkSdkReturn(
      this.native.SetDouble(name, value),
      'XMLElement:SetDouble .emmylua/XMLElement.d.lua:81 #1',
      { kind: 'boolean' },
    )
  }
  /** Set XMLElement U int. */
  public SetUInt(name: string, value: number): boolean {
    return checkSdkReturn(
      this.native.SetUInt(name, value),
      'XMLElement:SetUInt .emmylua/XMLElement.d.lua:86 #1',
      { kind: 'boolean' },
    )
  }
  /** Set XMLElement int. */
  public SetInt(name: string, value: number): boolean {
    return checkSdkReturn(
      this.native.SetInt(name, value),
      'XMLElement:SetInt .emmylua/XMLElement.d.lua:91 #1',
      { kind: 'boolean' },
    )
  }
  /** Set XMLElement U int64. */
  public SetUInt64(name: string, value: number): boolean {
    return checkSdkReturn(
      this.native.SetUInt64(name, value),
      'XMLElement:SetUInt64 .emmylua/XMLElement.d.lua:96 #1',
      { kind: 'boolean' },
    )
  }
  /** Set XMLElement int64. */
  public SetInt64(name: string, value: number): boolean {
    return checkSdkReturn(
      this.native.SetInt64(name, value),
      'XMLElement:SetInt64 .emmylua/XMLElement.d.lua:101 #1',
      { kind: 'boolean' },
    )
  }
  /** Set XMLElement integer rect. */
  public SetIntRect(name: string, value: IntRect): boolean {
    return checkSdkReturn(
      this.native.SetIntRect(name, value.native),
      'XMLElement:SetIntRect .emmylua/XMLElement.d.lua:106 #1',
      { kind: 'boolean' },
    )
  }
  /** Set XMLElement integer vector2. */
  public SetIntVector2(name: string, value: IntVector2): boolean {
    return checkSdkReturn(
      this.native.SetIntVector2(name, value.native),
      'XMLElement:SetIntVector2 .emmylua/XMLElement.d.lua:111 #1',
      { kind: 'boolean' },
    )
  }
  /** Set XMLElement integer vector3. */
  public SetIntVector3(name: string, value: IntVector3): boolean {
    return checkSdkReturn(
      this.native.SetIntVector3(name, value.native),
      'XMLElement:SetIntVector3 .emmylua/XMLElement.d.lua:116 #1',
      { kind: 'boolean' },
    )
  }
  /** Set XMLElement rect. */
  public SetRect(name: string, value: Rect): boolean {
    return checkSdkReturn(
      this.native.SetRect(name, value.native),
      'XMLElement:SetRect .emmylua/XMLElement.d.lua:121 #1',
      { kind: 'boolean' },
    )
  }
  /** Set XMLElement quaternion. */
  public SetQuaternion(name: string, value: Quaternion): boolean {
    return checkSdkReturn(
      this.native.SetQuaternion(name, value.native),
      'XMLElement:SetQuaternion .emmylua/XMLElement.d.lua:126 #1',
      { kind: 'boolean' },
    )
  }
  /** Set XMLElement string. */
  public SetString(name: string, value: string): boolean {
    return checkSdkReturn(
      this.native.SetString(name, value),
      'XMLElement:SetString .emmylua/XMLElement.d.lua:131 #1',
      { kind: 'boolean' },
    )
  }
  /** Set XMLElement resource ref. */
  public SetResourceRef(value: ResourceRef): boolean {
    return checkSdkReturn(
      this.native.SetResourceRef(value.native),
      'XMLElement:SetResourceRef .emmylua/XMLElement.d.lua:143 #1',
      { kind: 'boolean' },
    )
  }
  /** Set XMLElement resource ref list. */
  public SetResourceRefList(value: ResourceRefList): boolean {
    return checkSdkReturn(
      this.native.SetResourceRefList(value.native),
      'XMLElement:SetResourceRefList .emmylua/XMLElement.d.lua:147 #1',
      { kind: 'boolean' },
    )
  }
  /** Set XMLElement vector2. */
  public SetVector2(name: string, value: Vector2): boolean {
    return checkSdkReturn(
      this.native.SetVector2(name, value.native),
      'XMLElement:SetVector2 .emmylua/XMLElement.d.lua:152 #1',
      { kind: 'boolean' },
    )
  }
  /** Set XMLElement vector3. */
  public SetVector3(name: string, value: Vector3): boolean {
    return checkSdkReturn(
      this.native.SetVector3(name, value.native),
      'XMLElement:SetVector3 .emmylua/XMLElement.d.lua:157 #1',
      { kind: 'boolean' },
    )
  }
  /** Set XMLElement vector4. */
  public SetVector4(name: string, value: Vector4): boolean {
    return checkSdkReturn(
      this.native.SetVector4(name, value.native),
      'XMLElement:SetVector4 .emmylua/XMLElement.d.lua:162 #1',
      { kind: 'boolean' },
    )
  }
  /** Set XMLElement matrix3. */
  public SetMatrix3(name: string, value: Matrix3): boolean {
    return checkSdkReturn(
      this.native.SetMatrix3(name, value.native),
      'XMLElement:SetMatrix3 .emmylua/XMLElement.d.lua:172 #1',
      { kind: 'boolean' },
    )
  }
  /** Set XMLElement matrix3x4. */
  public SetMatrix3x4(name: string, value: Matrix3x4): boolean {
    return checkSdkReturn(
      this.native.SetMatrix3x4(name, value.native),
      'XMLElement:SetMatrix3x4 .emmylua/XMLElement.d.lua:177 #1',
      { kind: 'boolean' },
    )
  }
  /** Set XMLElement matrix4. */
  public SetMatrix4(name: string, value: Matrix4): boolean {
    return checkSdkReturn(
      this.native.SetMatrix4(name, value.native),
      'XMLElement:SetMatrix4 .emmylua/XMLElement.d.lua:182 #1',
      { kind: 'boolean' },
    )
  }
  /** 判断是否表示空值。 */
  public IsNull(): boolean {
    return checkSdkReturn(
      this.native.IsNull(),
      'XMLElement:IsNull .emmylua/XMLElement.d.lua:185 #1',
      { kind: 'boolean' },
    )
  }
  /** Not null on XMLElement. */
  public NotNull(): boolean {
    return checkSdkReturn(
      this.native.NotNull(),
      'XMLElement:NotNull .emmylua/XMLElement.d.lua:188 #1',
      { kind: 'boolean' },
    )
  }
  /** 返回当前对象的名称。 */
  public GetName(): string {
    return checkSdkReturn(
      this.native.GetName(),
      'XMLElement:GetName .emmylua/XMLElement.d.lua:191 #1',
      { kind: 'string' },
    )
  }
  /** Check for child on XMLElement. */
  public HasChild(name: string): boolean {
    return checkSdkReturn(
      this.native.HasChild(name),
      'XMLElement:HasChild .emmylua/XMLElement.d.lua:195 #1',
      { kind: 'boolean' },
    )
  }
  /** Return XMLElement child. */
  public GetChild(...options: [name?: string]): XMLElement {
    return XMLElementInstance.wrap(
      checkSdkReturn(
        this.native.GetChild(...options),
        'XMLElement:GetChild .emmylua/XMLElement.d.lua:199 #1',
        { kind: 'XMLElement', classes: ['XMLElement'] },
      ),
    )
  }
  /** Return XMLElement next. */
  public GetNext(...options: [name?: string]): XMLElement {
    return XMLElementInstance.wrap(
      checkSdkReturn(
        this.native.GetNext(...options),
        'XMLElement:GetNext .emmylua/XMLElement.d.lua:203 #1',
        { kind: 'XMLElement', classes: ['XMLElement'] },
      ),
    )
  }
  /** 返回当前对象的直接父级。 */
  public GetParent(): XMLElement {
    return XMLElementInstance.wrap(
      checkSdkReturn(
        this.native.GetParent(),
        'XMLElement:GetParent .emmylua/XMLElement.d.lua:206 #1',
        { kind: 'XMLElement', classes: ['XMLElement'] },
      ),
    )
  }
  /** Return XMLElement number of attributes. */
  public GetNumAttributes(): number {
    return checkSdkReturn(
      this.native.GetNumAttributes(),
      'XMLElement:GetNumAttributes .emmylua/XMLElement.d.lua:209 #1',
      { kind: 'integer' },
    )
  }
  /** Check for attribute on XMLElement. */
  public HasAttribute(name: string): boolean {
    return checkSdkReturn(
      this.native.HasAttribute(name),
      'XMLElement:HasAttribute .emmylua/XMLElement.d.lua:213 #1',
      { kind: 'boolean' },
    )
  }
  /** 读取当前值。 */
  public GetValue(): string {
    return checkSdkReturn(
      this.native.GetValue(),
      'XMLElement:GetValue .emmylua/XMLElement.d.lua:216 #1',
      { kind: 'string' },
    )
  }
  /** 读取指定属性的当前值。 */
  public GetAttribute(...options: [name?: string]): string {
    return checkSdkReturn(
      this.native.GetAttribute(...options),
      'XMLElement:GetAttribute .emmylua/XMLElement.d.lua:220 #1',
      { kind: 'string' },
    )
  }
  /** Return XMLElement attribute lower. */
  public GetAttributeLower(name: string): string {
    return checkSdkReturn(
      this.native.GetAttributeLower(name),
      'XMLElement:GetAttributeLower .emmylua/XMLElement.d.lua:224 #1',
      { kind: 'string' },
    )
  }
  /** Return XMLElement attribute upper. */
  public GetAttributeUpper(name: string): string {
    return checkSdkReturn(
      this.native.GetAttributeUpper(name),
      'XMLElement:GetAttributeUpper .emmylua/XMLElement.d.lua:228 #1',
      { kind: 'string' },
    )
  }
  /** Return XMLElement attribute names. */
  public GetAttributeNames(): ReadonlyArray<string> {
    return checkSdkReturn(
      this.native.GetAttributeNames(),
      'XMLElement:GetAttributeNames .emmylua/XMLElement.d.lua:231 #1',
      { kind: 'array', element: { kind: 'string' } },
    )
  }
  /** Return XMLElement bool. */
  public GetBool(name: string): boolean {
    return checkSdkReturn(
      this.native.GetBool(name),
      'XMLElement:GetBool .emmylua/XMLElement.d.lua:235 #1',
      { kind: 'boolean' },
    )
  }
  /** Return XMLElement bounding box. */
  public GetBoundingBox(): BoundingBox {
    return BoundingBoxInstance.wrap(
      checkSdkReturn(
        this.native.GetBoundingBox(),
        'XMLElement:GetBoundingBox .emmylua/XMLElement.d.lua:238 #1',
        { kind: 'BoundingBox', classes: ['BoundingBox'] },
      ),
    )
  }
  /** 返回当前使用的颜色。 */
  public GetColor(name: string): Color {
    return ColorInstance.wrap(
      checkSdkReturn(
        this.native.GetColor(name),
        'XMLElement:GetColor .emmylua/XMLElement.d.lua:242 #1',
        { kind: 'Color', classes: ['Color'] },
      ),
    )
  }
  /** Return XMLElement float. */
  public GetFloat(name: string): number {
    return checkSdkReturn(
      this.native.GetFloat(name),
      'XMLElement:GetFloat .emmylua/XMLElement.d.lua:246 #1',
      { kind: 'number' },
    )
  }
  /** Return XMLElement double. */
  public GetDouble(name: string): number {
    return checkSdkReturn(
      this.native.GetDouble(name),
      'XMLElement:GetDouble .emmylua/XMLElement.d.lua:250 #1',
      { kind: 'number' },
    )
  }
  /** Return XMLElement U int. */
  public GetUInt(name: string): number {
    return checkSdkReturn(
      this.native.GetUInt(name),
      'XMLElement:GetUInt .emmylua/XMLElement.d.lua:254 #1',
      { kind: 'integer' },
    )
  }
  /** Return XMLElement int. */
  public GetInt(name: string): number {
    return checkSdkReturn(
      this.native.GetInt(name),
      'XMLElement:GetInt .emmylua/XMLElement.d.lua:258 #1',
      { kind: 'integer' },
    )
  }
  /** Return XMLElement U int64. */
  public GetUInt64(name: string): number {
    return checkSdkReturn(
      this.native.GetUInt64(name),
      'XMLElement:GetUInt64 .emmylua/XMLElement.d.lua:262 #1',
      { kind: 'integer' },
    )
  }
  /** Return XMLElement int64. */
  public GetInt64(name: string): number {
    return checkSdkReturn(
      this.native.GetInt64(name),
      'XMLElement:GetInt64 .emmylua/XMLElement.d.lua:266 #1',
      { kind: 'integer' },
    )
  }
  /** Return XMLElement integer rect. */
  public GetIntRect(name: string): IntRect {
    return IntRectInstance.wrap(
      checkSdkReturn(
        this.native.GetIntRect(name),
        'XMLElement:GetIntRect .emmylua/XMLElement.d.lua:270 #1',
        { kind: 'IntRect', classes: ['IntRect'] },
      ),
    )
  }
  /** Return XMLElement integer vector2. */
  public GetIntVector2(name: string): IntVector2 {
    return IntVector2Instance.wrap(
      checkSdkReturn(
        this.native.GetIntVector2(name),
        'XMLElement:GetIntVector2 .emmylua/XMLElement.d.lua:274 #1',
        { kind: 'IntVector2', classes: ['IntVector2'] },
      ),
    )
  }
  /** Return XMLElement integer vector3. */
  public GetIntVector3(name: string): IntVector3 {
    return IntVector3Instance.wrap(
      checkSdkReturn(
        this.native.GetIntVector3(name),
        'XMLElement:GetIntVector3 .emmylua/XMLElement.d.lua:278 #1',
        { kind: 'IntVector3', classes: ['IntVector3'] },
      ),
    )
  }
  /** Return XMLElement rect. */
  public GetRect(name: string): Rect {
    return RectInstance.wrap(
      checkSdkReturn(
        this.native.GetRect(name),
        'XMLElement:GetRect .emmylua/XMLElement.d.lua:282 #1',
        { kind: 'Rect', classes: ['Rect'] },
      ),
    )
  }
  /** Return XMLElement quaternion. */
  public GetQuaternion(name: string): Quaternion {
    return QuaternionInstance.wrap(
      checkSdkReturn(
        this.native.GetQuaternion(name),
        'XMLElement:GetQuaternion .emmylua/XMLElement.d.lua:286 #1',
        { kind: 'Quaternion', classes: ['Quaternion'] },
      ),
    )
  }
  /** Return XMLElement variant. */
  public GetVariant(): Variant {
    return VariantInstance.wrap(
      checkSdkReturn(
        this.native.GetVariant(),
        'XMLElement:GetVariant .emmylua/XMLElement.d.lua:289 #1',
        { kind: 'Variant', classes: ['Variant'] },
      ),
    )
  }
  /** Return XMLElement variant value. */
  public GetVariantValue(typeValue: number): Variant {
    return VariantInstance.wrap(
      checkSdkReturn(
        this.native.GetVariantValue(typeValue),
        'XMLElement:GetVariantValue .emmylua/XMLElement.d.lua:293 #1',
        { kind: 'Variant', classes: ['Variant'] },
      ),
    )
  }
  /** Return XMLElement resource ref. */
  public GetResourceRef(): ResourceRef {
    return ResourceRefInstance.wrap(
      checkSdkReturn(
        this.native.GetResourceRef(),
        'XMLElement:GetResourceRef .emmylua/XMLElement.d.lua:296 #1',
        { kind: 'ResourceRef', classes: ['ResourceRef'] },
      ),
    )
  }
  /** Return XMLElement resource ref list. */
  public GetResourceRefList(): ResourceRefList {
    return ResourceRefListInstance.wrap(
      checkSdkReturn(
        this.native.GetResourceRefList(),
        'XMLElement:GetResourceRefList .emmylua/XMLElement.d.lua:299 #1',
        { kind: 'ResourceRefList', classes: ['ResourceRefList'] },
      ),
    )
  }
  /** Return XMLElement variant map. */
  public GetVariantMap(): VariantMap {
    return VariantMapInstance.wrap(
      checkSdkReturn(
        this.native.GetVariantMap(),
        'XMLElement:GetVariantMap .emmylua/XMLElement.d.lua:302 #1',
        { kind: 'VariantMap', classes: ['VariantMap'] },
      ),
    )
  }
  /** Return XMLElement vector2. */
  public GetVector2(name: string): Vector2 {
    return Vector2Instance.wrap(
      checkSdkReturn(
        this.native.GetVector2(name),
        'XMLElement:GetVector2 .emmylua/XMLElement.d.lua:306 #1',
        { kind: 'Vector2', classes: ['Vector2'] },
      ),
    )
  }
  /** Return XMLElement vector3. */
  public GetVector3(name: string): Vector3 {
    return Vector3Instance.wrap(
      checkSdkReturn(
        this.native.GetVector3(name),
        'XMLElement:GetVector3 .emmylua/XMLElement.d.lua:310 #1',
        { kind: 'Vector3', classes: ['Vector3'] },
      ),
    )
  }
  /** Return XMLElement vector4. */
  public GetVector4(name: string): Vector4 {
    return Vector4Instance.wrap(
      checkSdkReturn(
        this.native.GetVector4(name),
        'XMLElement:GetVector4 .emmylua/XMLElement.d.lua:314 #1',
        { kind: 'Vector4', classes: ['Vector4'] },
      ),
    )
  }
  /** Return XMLElement vector. */
  public GetVector(name: string): Vector4 {
    return Vector4Instance.wrap(
      checkSdkReturn(
        this.native.GetVector(name),
        'XMLElement:GetVector .emmylua/XMLElement.d.lua:318 #1',
        { kind: 'Vector4', classes: ['Vector4'] },
      ),
    )
  }
  /** Return XMLElement matrix3. */
  public GetMatrix3(name: string): Matrix3 {
    return Matrix3Instance.wrap(
      checkSdkReturn(
        this.native.GetMatrix3(name),
        'XMLElement:GetMatrix3 .emmylua/XMLElement.d.lua:322 #1',
        { kind: 'Matrix3', classes: ['Matrix3'] },
      ),
    )
  }
  /** Return XMLElement matrix3x4. */
  public GetMatrix3x4(name: string): Matrix3x4 {
    return Matrix3x4Instance.wrap(
      checkSdkReturn(
        this.native.GetMatrix3x4(name),
        'XMLElement:GetMatrix3x4 .emmylua/XMLElement.d.lua:326 #1',
        { kind: 'Matrix3x4', classes: ['Matrix3x4'] },
      ),
    )
  }
  /** Return XMLElement matrix4. */
  public GetMatrix4(name: string): Matrix4 {
    return Matrix4Instance.wrap(
      checkSdkReturn(
        this.native.GetMatrix4(name),
        'XMLElement:GetMatrix4 .emmylua/XMLElement.d.lua:330 #1',
        { kind: 'Matrix4', classes: ['Matrix4'] },
      ),
    )
  }
  /** Return XMLElement file. */
  public GetFile(): XMLFile {
    return XMLFileInstance.wrap(
      checkSdkReturn(this.native.GetFile(), 'XMLElement:GetFile .emmylua/XMLElement.d.lua:333 #1', {
        kind: 'XMLFile',
        classes: ['XMLFile'],
      }),
    )
  }
  /** Remove XMLElement child by name. */
  public RemoveChildByName(name: string): boolean {
    return checkSdkReturn(
      this.native.RemoveChild(name),
      'XMLElement:RemoveChild .emmylua/XMLElement.d.lua:33 #1',
      { kind: 'boolean' },
    )
  }
  /** Set XMLElement variant. */
  public SetVariant(value: Variant): boolean {
    return checkSdkReturn(
      this.native.SetVariant(value.native),
      'XMLElement:SetVariant .emmylua/XMLElement.d.lua:135 #1',
      { kind: 'boolean' },
    )
  }

  /** Set XMLElement variant value. */
  public SetVariantValue(value: Variant): boolean {
    return checkSdkReturn(
      this.native.SetVariantValue(value.native),
      'XMLElement:SetVariantValue .emmylua/XMLElement.d.lua:139 #1',
      { kind: 'boolean' },
    )
  }

  /** Set XMLElement vector variant. */
  public SetVectorVariant(name: string, value: Variant): boolean {
    return checkSdkReturn(
      this.native.SetVectorVariant(name, value.native),
      'XMLElement:SetVectorVariant .emmylua/XMLElement.d.lua:167 #1',
      { kind: 'boolean' },
    )
  }
  /** Set XMLElement attribute by name. */
  public SetAttributeByName(value: string): boolean {
    return checkSdkReturn(
      this.native.SetAttribute(value),
      'XMLElement:SetAttribute .emmylua/XMLElement.d.lua:57 #1',
      { kind: 'boolean' },
    )
  }
}
/** 以 XMLElementInstance 访问 XMLElement 的属性和实例方法。 */
export type XMLElement = XMLElementInstance

/**
 * Toon shading params，用于访问引擎资源数据。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class ToonShadingParamsInstance {
  /** @internal */
  public readonly native: Raw.ToonShadingParams
  private constructor(value: Raw.ToonShadingParams) {
    this.native = value
  }
  /** @internal */
  public static wrap(value: Raw.ToonShadingParams): ToonShadingParamsInstance {
    return new ToonShadingParamsInstance(value)
  }
  /** The ToonShadingParams shadow HSV. */
  public get shadowHSV(): Vector3 {
    return Vector3Instance.wrap(this.native.shadowHSV)
  }
  /** The ToonShadingParams skin shadow tint. */
  public get skinShadowTint(): Color {
    return ColorInstance.wrap(this.native.skinShadowTint)
  }
  /** The ToonShadingParams main light maximum contribution. */
  public get mainLightMaxContribution(): Color {
    return ColorInstance.wrap(this.native.mainLightMaxContribution)
  }
  /** The ToonShadingParams main light multiplier. */
  public get mainLightMultiplier(): Color {
    return ColorInstance.wrap(this.native.mainLightMultiplier)
  }
  /** The ToonShadingParams rim tint. */
  public get rimTint(): Color {
    return ColorInstance.wrap(this.native.rimTint)
  }
  /** The ToonShadingParams rim intensity. */
  public get rimIntensity(): number {
    return this.native.rimIntensity
  }
  /** The ToonShadingParams depth effects simple offset. */
  public get depthEffectsSimpleOffset(): number {
    return this.native.depthEffectsSimpleOffset
  }
  /** The ToonShadingParams rim depth threshold. */
  public get rimDepthThreshold(): number {
    return this.native.rimDepthThreshold
  }
  /** The ToonShadingParams rim depth fade range. */
  public get rimDepthFadeRange(): number {
    return this.native.rimDepthFadeRange
  }
  /** The ToonShadingParams face depth effects simple offset multiplier. */
  public get faceDepthEffectsSimpleOffsetMultiplier(): number {
    return this.native.faceDepthEffectsSimpleOffsetMultiplier
  }
  /** The ToonShadingParams depth shadow influence. */
  public get depthShadowInfluence(): number {
    return this.native.depthShadowInfluence
  }
  /** The ToonShadingParams depth shadow threshold. */
  public get depthShadowThreshold(): number {
    return this.native.depthShadowThreshold
  }
  /** The ToonShadingParams depth shadow fade range. */
  public get depthShadowFadeRange(): number {
    return this.native.depthShadowFadeRange
  }
  /** 创建使用默认参数的 ToonShadingParams。 */
  public static new(): ToonShadingParams {
    return ToonShadingParamsInstance.wrap(
      checkSdkReturn(
        Raw.ToonShadingParams.new(),
        'ToonShadingParams.new .emmylua/Zone.d.lua:90 #1',
        { kind: 'ToonShadingParams', classes: ['ToonShadingParams'] },
      ),
    )
  }
}
/** 以 ToonShadingParamsInstance 访问 ToonShadingParams 的属性和实例方法。 */
export type ToonShadingParams = ToonShadingParamsInstance
/** 创建使用默认参数的 ToonShadingParams。 */
export function ToonShadingParams(): ToonShadingParams {
  return ToonShadingParamsInstance.wrap(
    checkSdkReturn(Raw.ToonShadingParams(), 'ToonShadingParams .emmylua/Zone.d.lua:74 #1', {
      kind: 'ToonShadingParams',
      classes: ['ToonShadingParams'],
    }),
  )
}

/**
 * Package file，继承自 Object。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class PackageFileInstance {
  /** @internal */
  public readonly native: Raw.PackageFile
  private constructor(value: Raw.PackageFile) {
    this.native = value
  }
  /** @internal */
  public static wrap(value: Raw.PackageFile): PackageFileInstance {
    return new PackageFileInstance(value)
  }
  /** 对象名称。 */
  public get name(): string {
    return this.native.name
  }
  /** The PackageFile number of files. */
  public get numFiles(): number {
    return this.native.numFiles
  }
  /** The PackageFile total size. */
  public get totalSize(): number {
    return this.native.totalSize
  }
  /** The PackageFile total data size. */
  public get totalDataSize(): number {
    return this.native.totalDataSize
  }
  /** The PackageFile checksum. */
  public get checksum(): number {
    return this.native.checksum
  }
  /** 是否使用了压缩格式。 */
  public get compressed(): boolean {
    return this.native.compressed
  }
  /** 按指定模式打开文件或数据源。 */
  public Open(fileName: string, ...options: [mode?: number, startOffset?: number]): boolean {
    return checkSdkReturn(
      this.native.Open(fileName, ...options),
      'PackageFile:Open .emmylua/PackageFile.d.lua:42 #1',
      { kind: 'boolean' },
    )
  }
  /** 检查给定名称的条目是否存在。 */
  public Exists(fileName: string): boolean {
    return checkSdkReturn(
      this.native.Exists(fileName),
      'PackageFile:Exists .emmylua/PackageFile.d.lua:46 #1',
      { kind: 'boolean' },
    )
  }
  /** 返回当前对象的名称。 */
  public GetName(): string {
    return checkSdkReturn(
      this.native.GetName(),
      'PackageFile:GetName .emmylua/PackageFile.d.lua:53 #1',
      { kind: 'string' },
    )
  }
  /** Return PackageFile number of files. */
  public GetNumFiles(): number {
    return checkSdkReturn(
      this.native.GetNumFiles(),
      'PackageFile:GetNumFiles .emmylua/PackageFile.d.lua:59 #1',
      { kind: 'integer' },
    )
  }
  /** Return PackageFile total size. */
  public GetTotalSize(): number {
    return checkSdkReturn(
      this.native.GetTotalSize(),
      'PackageFile:GetTotalSize .emmylua/PackageFile.d.lua:62 #1',
      { kind: 'integer' },
    )
  }
  /** Return PackageFile total data size. */
  public GetTotalDataSize(): number {
    return checkSdkReturn(
      this.native.GetTotalDataSize(),
      'PackageFile:GetTotalDataSize .emmylua/PackageFile.d.lua:65 #1',
      { kind: 'integer' },
    )
  }
  /** Return PackageFile checksum. */
  public GetChecksum(): number {
    return checkSdkReturn(
      this.native.GetChecksum(),
      'PackageFile:GetChecksum .emmylua/PackageFile.d.lua:68 #1',
      { kind: 'integer' },
    )
  }
  /** 判断是否使用了压缩格式。 */
  public IsCompressed(): boolean {
    return checkSdkReturn(
      this.native.IsCompressed(),
      'PackageFile:IsCompressed .emmylua/PackageFile.d.lua:71 #1',
      { kind: 'boolean' },
    )
  }
  /** 创建使用默认参数的 PackageFile。 */
  public static new(...args: []): PackageFile
  /** 用 fileName、mode、startOffset 创建 PackageFile。 */
  public static new(...args: [fileName: string, mode?: number, startOffset?: number]): PackageFile
  public static new(
    ...args: [] | [fileName: string, mode?: number, startOffset?: number]
  ): PackageFile {
    if (args.length === 0)
      return PackageFileInstance.wrap(
        checkSdkReturn(Raw.PackageFile.new(), 'PackageFile.new .emmylua/PackageFile.d.lua:36 #1', {
          kind: 'PackageFile',
          classes: ['PackageFile'],
        }),
      )
    const [fileName, ...options] = args
    return PackageFileInstance.wrap(
      checkSdkReturn(
        Raw.PackageFile.new(fileName, ...options),
        'PackageFile.new .emmylua/PackageFile.d.lua:34 #1',
        { kind: 'PackageFile', classes: ['PackageFile'] },
      ),
    )
  }
  /** 名称的哈希值。 */
  public get nameHash(): StringHash {
    const hash = this.native.nameHash
    return typeof hash === 'string' ? StringHash(hash) : StringHashInstance.wrap(hash)
  }

  /** Return PackageFile name hash. */
  public GetNameHash(): StringHash {
    const hash = checkSdkReturn(
      this.native.GetNameHash(),
      'PackageFile:GetNameHash .emmylua/PackageFile.d.lua:56 #1',
      {
        kind: 'union',
        alternatives: [{ kind: 'StringHash', classes: ['StringHash'] }, { kind: 'string' }],
      },
    )
    return typeof hash === 'string' ? StringHash(hash) : StringHashInstance.wrap(hash)
  }
}
/** 以 PackageFileInstance 访问 PackageFile 的属性和实例方法。 */
export type PackageFile = PackageFileInstance
/** 创建使用默认参数的 PackageFile。 */
export function PackageFile(...args: []): PackageFile
/** 用 fileName、mode、startOffset 创建 PackageFile。 */
export function PackageFile(
  ...args: [fileName: string, mode?: number, startOffset?: number]
): PackageFile
export function PackageFile(
  ...args: [] | [fileName: string, mode?: number, startOffset?: number]
): PackageFile {
  if (args.length === 0)
    return PackageFileInstance.wrap(
      checkSdkReturn(Raw.PackageFile(), 'PackageFile .emmylua/PackageFile.d.lua:24 #1', {
        kind: 'PackageFile',
        classes: ['PackageFile'],
      }),
    )
  const [fileName, ...options] = args
  return PackageFileInstance.wrap(
    checkSdkReturn(
      Raw.PackageFile(fileName, ...options),
      'PackageFile .emmylua/PackageFile.d.lua:23 #1',
      { kind: 'PackageFile', classes: ['PackageFile'] },
    ),
  )
}

/**
 * Render target info，用于访问引擎资源数据。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class RenderTargetInfoInstance {
  /** @internal */
  public readonly native: Raw.RenderTargetInfo
  private constructor(value: Raw.RenderTargetInfo) {
    this.native = value
  }
  /** @internal */
  public static wrap(value: Raw.RenderTargetInfo): RenderTargetInfoInstance {
    return new RenderTargetInfoInstance(value)
  }
  /** 对象名称。 */
  public get name(): string {
    return this.native.name
  }
  /** The RenderTargetInfo tag. */
  public get tag(): string {
    return this.native.tag
  }
  /** The RenderTargetInfo format. */
  public get format(): number {
    return this.native.format
  }
  /** 尺寸或大小。 */
  public get size(): Vector2 {
    return Vector2Instance.wrap(this.native.size)
  }
  /** The RenderTargetInfo size mode. */
  public get sizeMode(): number {
    return this.native.sizeMode
  }
  /** The RenderTargetInfo multi sample. */
  public get multiSample(): number {
    return this.native.multiSample
  }
  /** Whether auto resolve is enabled for RenderTargetInfo. */
  public get autoResolve(): boolean {
    return this.native.autoResolve
  }
  /** 启用状态。 */
  public get enabled(): boolean {
    return this.native.enabled
  }
  /** 是否为立方体贴图。 */
  public get cubemap(): boolean {
    return this.native.cubemap
  }
  /** Whether filtered is enabled for RenderTargetInfo. */
  public get filtered(): boolean {
    return this.native.filtered
  }
  /** 是否使用 sRGB 色彩空间。 */
  public get sRGB(): boolean {
    return this.native.sRGB
  }
  /** Whether persistent is enabled for RenderTargetInfo. */
  public get persistent(): boolean {
    return this.native.persistent
  }
  /** Whether round up size is enabled for RenderTargetInfo. */
  public get roundUpSize(): boolean {
    return this.native.roundUpSize
  }
  /** 从指定数据源加载对象内容。 */
  public Load(element: XMLElement): void {
    const [result] = this.native.Load(element.native)
    checkSdkReturn(result, 'RenderTargetInfo:Load .emmylua/RenderPath.d.lua:128 #1', {
      kind: 'nil',
    })
  }
  /** 创建使用默认参数的 RenderTargetInfo。 */
  public static new(): RenderTargetInfo {
    return RenderTargetInfoInstance.wrap(
      checkSdkReturn(
        Raw.RenderTargetInfo.new(),
        'RenderTargetInfo.new .emmylua/RenderPath.d.lua:124 #1',
        { kind: 'RenderTargetInfo', classes: ['RenderTargetInfo'] },
      ),
    )
  }
}
/** 以 RenderTargetInfoInstance 访问 RenderTargetInfo 的属性和实例方法。 */
export type RenderTargetInfo = RenderTargetInfoInstance
/** 创建使用默认参数的 RenderTargetInfo。 */
export function RenderTargetInfo(): RenderTargetInfo {
  return RenderTargetInfoInstance.wrap(
    checkSdkReturn(Raw.RenderTargetInfo(), 'RenderTargetInfo .emmylua/RenderPath.d.lua:108 #1', {
      kind: 'RenderTargetInfo',
      classes: ['RenderTargetInfo'],
    }),
  )
}

/**
 * Render path command，用于访问引擎资源数据。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class RenderPathCommandInstance {
  /** @internal */
  public readonly native: Raw.RenderPathCommand
  private constructor(value: Raw.RenderPathCommand) {
    this.native = value
  }
  /** @internal */
  public static wrap(value: Raw.RenderPathCommand): RenderPathCommandInstance {
    return new RenderPathCommandInstance(value)
  }
  /** The RenderPathCommand tag. */
  public get tag(): string {
    return this.native.tag
  }
  /** The RenderPathCommand type. */
  public get type(): number {
    return this.native.type
  }
  /** The RenderPathCommand role. */
  public get role(): number {
    return this.native.role
  }
  /** The RenderPathCommand temporal shadow contract. */
  public get temporalShadowContract(): number {
    return this.native.temporalShadowContract
  }
  /** Whether resolve depth is enabled for RenderPathCommand. */
  public get resolveDepth(): boolean {
    return this.native.resolveDepth
  }
  /** The RenderPathCommand sort mode. */
  public get sortMode(): number {
    return this.native.sortMode
  }
  /** The RenderPathCommand pass. */
  public get pass(): string {
    return this.native.pass
  }
  /** The RenderPathCommand metadata. */
  public get metadata(): string {
    return this.native.metadata
  }
  /** The RenderPathCommand vertex shader name. */
  public get vertexShaderName(): string {
    return this.native.vertexShaderName
  }
  /** The RenderPathCommand pixel shader name. */
  public get pixelShaderName(): string {
    return this.native.pixelShaderName
  }
  /** The RenderPathCommand vertex shader defines. */
  public get vertexShaderDefines(): string {
    return this.native.vertexShaderDefines
  }
  /** The RenderPathCommand pixel shader defines. */
  public get pixelShaderDefines(): string {
    return this.native.pixelShaderDefines
  }
  /** The RenderPathCommand clear flags. */
  public get clearFlags(): number {
    return this.native.clearFlags
  }
  /** The RenderPathCommand clear color. */
  public get clearColor(): Color {
    return ColorInstance.wrap(this.native.clearColor)
  }
  /** The RenderPathCommand clear depth. */
  public get clearDepth(): number {
    return this.native.clearDepth
  }
  /** The RenderPathCommand clear stencil. */
  public get clearStencil(): number {
    return this.native.clearStencil
  }
  /** The RenderPathCommand blend mode. */
  public get blendMode(): number {
    return this.native.blendMode
  }
  /** 启用状态。 */
  public get enabled(): boolean {
    return this.native.enabled
  }
  /** Whether use fog color is enabled for RenderPathCommand. */
  public get useFogColor(): boolean {
    return this.native.useFogColor
  }
  /** Whether mark to stencil is enabled for RenderPathCommand. */
  public get markToStencil(): boolean {
    return this.native.markToStencil
  }
  /** Whether use lit base is enabled for RenderPathCommand. */
  public get useLitBase(): boolean {
    return this.native.useLitBase
  }
  /** Whether vertex lights is enabled for RenderPathCommand. */
  public get vertexLights(): boolean {
    return this.native.vertexLights
  }
  /** The RenderPathCommand event name. */
  public get eventName(): string {
    return this.native.eventName
  }
  /** 从指定数据源加载对象内容。 */
  public Load(element: XMLElement): void {
    const [result] = this.native.Load(element.native)
    checkSdkReturn(result, 'RenderPathCommand:Load .emmylua/RenderPath.d.lua:163 #1', {
      kind: 'nil',
    })
  }
  /** Set RenderPathCommand texture name. */
  public SetTextureName(unit: number, name: string): void {
    const [result] = this.native.SetTextureName(unit, name)
    checkSdkReturn(result, 'RenderPathCommand:SetTextureName .emmylua/RenderPath.d.lua:168 #1', {
      kind: 'nil',
    })
  }
  /** Set RenderPathCommand builtin texture. */
  public SetBuiltinTexture(unit: number, texture: number): void {
    const [result] = this.native.SetBuiltinTexture(unit, texture)
    checkSdkReturn(result, 'RenderPathCommand:SetBuiltinTexture .emmylua/RenderPath.d.lua:173 #1', {
      kind: 'nil',
    })
  }
  /** Set RenderPathCommand input. */
  public SetInput(
    semantic: string,
    name: string,
    ...options: [typeValue?: number, optional?: boolean]
  ): void {
    const [result] = this.native.SetInput(semantic, name, ...options)
    checkSdkReturn(result, 'RenderPathCommand:SetInput .emmylua/RenderPath.d.lua:180 #1', {
      kind: 'nil',
    })
  }
  /** Remove RenderPathCommand input. */
  public RemoveInput(semantic: string): void {
    const [result] = this.native.RemoveInput(semantic)
    checkSdkReturn(result, 'RenderPathCommand:RemoveInput .emmylua/RenderPath.d.lua:184 #1', {
      kind: 'nil',
    })
  }
  /** Set RenderPathCommand conditional shader defines. */
  public SetConditionalShaderDefines(
    condition: string,
    vsDefines: string,
    psDefines: string,
  ): void {
    const [result] = this.native.SetConditionalShaderDefines(condition, vsDefines, psDefines)
    checkSdkReturn(
      result,
      'RenderPathCommand:SetConditionalShaderDefines .emmylua/RenderPath.d.lua:190 #1',
      { kind: 'nil' },
    )
  }
  /** Remove RenderPathCommand shader parameter. */
  public RemoveShaderParameter(name: string): void {
    const [result] = this.native.RemoveShaderParameter(name)
    checkSdkReturn(
      result,
      'RenderPathCommand:RemoveShaderParameter .emmylua/RenderPath.d.lua:199 #1',
      { kind: 'nil' },
    )
  }
  /** Set RenderPathCommand number of outputs. */
  public SetNumOutputs(num: number): void {
    const [result] = this.native.SetNumOutputs(num)
    checkSdkReturn(result, 'RenderPathCommand:SetNumOutputs .emmylua/RenderPath.d.lua:203 #1', {
      kind: 'nil',
    })
  }
  /** Set RenderPathCommand output. */
  public SetOutput(index: number, name: string, face: number): void {
    const [result] = this.native.SetOutput(index, name, face)
    checkSdkReturn(result, 'RenderPathCommand:SetOutput .emmylua/RenderPath.d.lua:209 #1', {
      kind: 'nil',
    })
  }
  /** Set RenderPathCommand output name. */
  public SetOutputName(index: number, name: string): void {
    const [result] = this.native.SetOutputName(index, name)
    checkSdkReturn(result, 'RenderPathCommand:SetOutputName .emmylua/RenderPath.d.lua:214 #1', {
      kind: 'nil',
    })
  }
  /** Set RenderPathCommand output face. */
  public SetOutputFace(index: number, face: number): void {
    const [result] = this.native.SetOutputFace(index, face)
    checkSdkReturn(result, 'RenderPathCommand:SetOutputFace .emmylua/RenderPath.d.lua:219 #1', {
      kind: 'nil',
    })
  }
  /** Set RenderPathCommand depth stencil name. */
  public SetDepthStencilName(name: string): void {
    const [result] = this.native.SetDepthStencilName(name)
    checkSdkReturn(
      result,
      'RenderPathCommand:SetDepthStencilName .emmylua/RenderPath.d.lua:223 #1',
      { kind: 'nil' },
    )
  }
  /** Return RenderPathCommand texture name. */
  public GetTextureName(unit: number): string {
    return checkSdkReturn(
      this.native.GetTextureName(unit),
      'RenderPathCommand:GetTextureName .emmylua/RenderPath.d.lua:227 #1',
      { kind: 'string' },
    )
  }
  /** Return RenderPathCommand builtin texture. */
  public GetBuiltinTexture(unit: number): number {
    return checkSdkReturn(
      this.native.GetBuiltinTexture(unit),
      'RenderPathCommand:GetBuiltinTexture .emmylua/RenderPath.d.lua:231 #1',
      { kind: 'integer' },
    )
  }
  /** Return RenderPathCommand shader parameter. */
  public GetShaderParameter(name: string): Variant {
    return VariantInstance.wrap(
      checkSdkReturn(
        this.native.GetShaderParameter(name),
        'RenderPathCommand:GetShaderParameter .emmylua/RenderPath.d.lua:235 #1',
        { kind: 'Variant', classes: ['Variant'] },
      ),
    )
  }
  /** Return RenderPathCommand number of outputs. */
  public GetNumOutputs(): number {
    return checkSdkReturn(
      this.native.GetNumOutputs(),
      'RenderPathCommand:GetNumOutputs .emmylua/RenderPath.d.lua:238 #1',
      { kind: 'integer' },
    )
  }
  /** Return RenderPathCommand output name. */
  public GetOutputName(index: number): string {
    return checkSdkReturn(
      this.native.GetOutputName(index),
      'RenderPathCommand:GetOutputName .emmylua/RenderPath.d.lua:242 #1',
      { kind: 'string' },
    )
  }
  /** Return RenderPathCommand output face. */
  public GetOutputFace(index: number): number {
    return checkSdkReturn(
      this.native.GetOutputFace(index),
      'RenderPathCommand:GetOutputFace .emmylua/RenderPath.d.lua:246 #1',
      { kind: 'integer' },
    )
  }
  /** Return RenderPathCommand depth stencil name. */
  public GetDepthStencilName(): string {
    return checkSdkReturn(
      this.native.GetDepthStencilName(),
      'RenderPathCommand:GetDepthStencilName .emmylua/RenderPath.d.lua:249 #1',
      { kind: 'string' },
    )
  }
  /** 创建使用默认参数的 RenderPathCommand。 */
  public static new(): RenderPathCommand {
    return RenderPathCommandInstance.wrap(
      checkSdkReturn(
        Raw.RenderPathCommand.new(),
        'RenderPathCommand.new .emmylua/RenderPath.d.lua:159 #1',
        { kind: 'RenderPathCommand', classes: ['RenderPathCommand'] },
      ),
    )
  }
  /** Set RenderPathCommand shader parameter. */
  public SetShaderParameter(name: string, value: Variant): void {
    const [result] = this.native.SetShaderParameter(name, value.native)
    checkSdkReturn(
      result,
      'RenderPathCommand:SetShaderParameter .emmylua/RenderPath.d.lua:195 #1',
      { kind: 'nil' },
    )
  }
}
/** 以 RenderPathCommandInstance 访问 RenderPathCommand 的属性和实例方法。 */
export type RenderPathCommand = RenderPathCommandInstance
/** 创建使用默认参数的 RenderPathCommand。 */
export function RenderPathCommand(): RenderPathCommand {
  return RenderPathCommandInstance.wrap(
    checkSdkReturn(Raw.RenderPathCommand(), 'RenderPathCommand .emmylua/RenderPath.d.lua:133 #1', {
      kind: 'RenderPathCommand',
      classes: ['RenderPathCommand'],
    }),
  )
}

/**
 * 控制视口的渲染目标和绘制命令顺序。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class RenderPathInstance {
  /** @internal */
  public readonly native: Raw.RenderPath
  private constructor(value: Raw.RenderPath) {
    this.native = value
  }
  /** @internal */
  public static wrap(value: Raw.RenderPath): RenderPathInstance {
    return new RenderPathInstance(value)
  }
  /** 创建当前对象的副本。 */
  public Clone(): RenderPath {
    return RenderPathInstance.wrap(
      checkSdkReturn(this.native.Clone(), 'RenderPath:Clone .emmylua/RenderPath.d.lua:256 #1', {
        kind: 'RenderPath',
        classes: ['RenderPath'],
      }),
    )
  }
  /** 从指定数据源加载对象内容。 */
  public Load(file: XMLFile): boolean {
    return checkSdkReturn(
      this.native.Load(file.native),
      'RenderPath:Load .emmylua/RenderPath.d.lua:260 #1',
      { kind: 'boolean' },
    )
  }
  /** 将新内容追加到现有数据的末尾。 */
  public Append(file: XMLFile): boolean {
    return checkSdkReturn(
      this.native.Append(file.native),
      'RenderPath:Append .emmylua/RenderPath.d.lua:264 #1',
      { kind: 'boolean' },
    )
  }
  /** 启用或停用当前对象。 */
  public SetEnabled(tag: string, active: boolean): void {
    const [result] = this.native.SetEnabled(tag, active)
    checkSdkReturn(result, 'RenderPath:SetEnabled .emmylua/RenderPath.d.lua:269 #1', {
      kind: 'nil',
    })
  }
  /** 检查当前对象是否启用。 */
  public IsEnabled(tag: string): boolean {
    return checkSdkReturn(
      this.native.IsEnabled(tag),
      'RenderPath:IsEnabled .emmylua/RenderPath.d.lua:273 #1',
      { kind: 'boolean' },
    )
  }
  /** Check whether RenderPath is added. */
  public IsAdded(tag: string): boolean {
    return checkSdkReturn(
      this.native.IsAdded(tag),
      'RenderPath:IsAdded .emmylua/RenderPath.d.lua:277 #1',
      { kind: 'boolean' },
    )
  }
  /** Toggle RenderPath enabled. */
  public ToggleEnabled(tag: string): void {
    const [result] = this.native.ToggleEnabled(tag)
    checkSdkReturn(result, 'RenderPath:ToggleEnabled .emmylua/RenderPath.d.lua:281 #1', {
      kind: 'nil',
    })
  }
  /** Set RenderPath render target. */
  public SetRenderTarget(index: number, info: RenderTargetInfo): void {
    const [result] = this.native.SetRenderTarget(index, info.native)
    checkSdkReturn(result, 'RenderPath:SetRenderTarget .emmylua/RenderPath.d.lua:286 #1', {
      kind: 'nil',
    })
  }
  /** Add RenderPath render target. */
  public AddRenderTarget(info: RenderTargetInfo): void {
    const [result] = this.native.AddRenderTarget(info.native)
    checkSdkReturn(result, 'RenderPath:AddRenderTarget .emmylua/RenderPath.d.lua:290 #1', {
      kind: 'nil',
    })
  }
  /** Remove RenderPath render target. */
  public RemoveRenderTarget(name: string): void {
    const [result] = this.native.RemoveRenderTarget(name)
    checkSdkReturn(result, 'RenderPath:RemoveRenderTarget .emmylua/RenderPath.d.lua:294 #1', {
      kind: 'nil',
    })
  }
  /** Remove RenderPath render targets. */
  public RemoveRenderTargets(tag: string): void {
    const [result] = this.native.RemoveRenderTargets(tag)
    checkSdkReturn(result, 'RenderPath:RemoveRenderTargets .emmylua/RenderPath.d.lua:302 #1', {
      kind: 'nil',
    })
  }
  /** Set RenderPath command. */
  public SetCommand(index: number, command: RenderPathCommand): void {
    const [result] = this.native.SetCommand(index, command.native)
    checkSdkReturn(result, 'RenderPath:SetCommand .emmylua/RenderPath.d.lua:307 #1', {
      kind: 'nil',
    })
  }
  /** Add RenderPath command. */
  public AddCommand(command: RenderPathCommand): void {
    const [result] = this.native.AddCommand(command.native)
    checkSdkReturn(result, 'RenderPath:AddCommand .emmylua/RenderPath.d.lua:311 #1', {
      kind: 'nil',
    })
  }
  /** Insert RenderPath command. */
  public InsertCommand(index: number, command: RenderPathCommand): void {
    const [result] = this.native.InsertCommand(index, command.native)
    checkSdkReturn(result, 'RenderPath:InsertCommand .emmylua/RenderPath.d.lua:316 #1', {
      kind: 'nil',
    })
  }
  /** Remove RenderPath command. */
  public RemoveCommand(index: number): void {
    const [result] = this.native.RemoveCommand(index)
    checkSdkReturn(result, 'RenderPath:RemoveCommand .emmylua/RenderPath.d.lua:320 #1', {
      kind: 'nil',
    })
  }
  /** Remove RenderPath commands. */
  public RemoveCommands(tag: string): void {
    const [result] = this.native.RemoveCommands(tag)
    checkSdkReturn(result, 'RenderPath:RemoveCommands .emmylua/RenderPath.d.lua:324 #1', {
      kind: 'nil',
    })
  }
  /** Return RenderPath number of render targets. */
  public GetNumRenderTargets(): number {
    return checkSdkReturn(
      this.native.GetNumRenderTargets(),
      'RenderPath:GetNumRenderTargets .emmylua/RenderPath.d.lua:332 #1',
      { kind: 'integer' },
    )
  }
  /** Return RenderPath number of commands. */
  public GetNumCommands(): number {
    return checkSdkReturn(
      this.native.GetNumCommands(),
      'RenderPath:GetNumCommands .emmylua/RenderPath.d.lua:335 #1',
      { kind: 'integer' },
    )
  }
  /** Return RenderPath command. */
  public GetCommand(index: number): RenderPathCommand {
    return RenderPathCommandInstance.wrap(
      checkSdkReturn(
        this.native.GetCommand(index),
        'RenderPath:GetCommand .emmylua/RenderPath.d.lua:339 #1',
        { kind: 'RenderPathCommand', classes: ['RenderPathCommand'] },
      ),
    )
  }
  /** Return RenderPath shader parameter. */
  public GetShaderParameter(name: string): Variant {
    return VariantInstance.wrap(
      checkSdkReturn(
        this.native.GetShaderParameter(name),
        'RenderPath:GetShaderParameter .emmylua/RenderPath.d.lua:343 #1',
        { kind: 'Variant', classes: ['Variant'] },
      ),
    )
  }
  /** Remove RenderPath render target by index. */
  public RemoveRenderTargetByIndex(index: number): void {
    const [result] = this.native.RemoveRenderTarget(index)
    checkSdkReturn(result, 'RenderPath:RemoveRenderTarget .emmylua/RenderPath.d.lua:298 #1', {
      kind: 'nil',
    })
  }

  /** Set RenderPath shader parameter. */
  public SetShaderParameter(name: string, value: Variant): void {
    const [result] = this.native.SetShaderParameter(name, value.native)
    checkSdkReturn(result, 'RenderPath:SetShaderParameter .emmylua/RenderPath.d.lua:329 #1', {
      kind: 'nil',
    })
  }
}
/** 控制视口的渲染目标和绘制命令顺序。 */
export type RenderPath = RenderPathInstance

/**
 * 按指定的数据类型写入输出流。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class SerializerInstance {
  /** @internal */
  public readonly native: Raw.Serializer
  private constructor(value: Raw.Serializer) {
    this.native = value
  }
  /** @internal */
  public static wrap(value: Raw.Serializer): SerializerInstance {
    return new SerializerInstance(value)
  }
  /** 将给定缓冲区的内容写入输出流。 */
  public Write(buffer: VectorBuffer): number {
    return checkSdkReturn(
      this.native.Write(buffer.native),
      'Serializer:Write .emmylua/Serializer.d.lua:9 #1',
      { kind: 'integer' },
    )
  }
  /** Write int to Serializer. */
  public WriteInt(value: number): boolean {
    return checkSdkReturn(
      this.native.WriteInt(value),
      'Serializer:WriteInt .emmylua/Serializer.d.lua:13 #1',
      { kind: 'boolean' },
    )
  }
  /** Write int64 to Serializer. */
  public WriteInt64(value: number): boolean {
    return checkSdkReturn(
      this.native.WriteInt64(value),
      'Serializer:WriteInt64 .emmylua/Serializer.d.lua:17 #1',
      { kind: 'boolean' },
    )
  }
  /** Write short to Serializer. */
  public WriteShort(value: number): boolean {
    return checkSdkReturn(
      this.native.WriteShort(value),
      'Serializer:WriteShort .emmylua/Serializer.d.lua:21 #1',
      { kind: 'boolean' },
    )
  }
  /** Write byte to Serializer. */
  public WriteByte(value: number): boolean {
    return checkSdkReturn(
      this.native.WriteByte(value),
      'Serializer:WriteByte .emmylua/Serializer.d.lua:25 #1',
      { kind: 'boolean' },
    )
  }
  /** Write U int to Serializer. */
  public WriteUInt(value: number): boolean {
    return checkSdkReturn(
      this.native.WriteUInt(value),
      'Serializer:WriteUInt .emmylua/Serializer.d.lua:29 #1',
      { kind: 'boolean' },
    )
  }
  /** Write U int64 to Serializer. */
  public WriteUInt64(value: number): boolean {
    return checkSdkReturn(
      this.native.WriteUInt64(value),
      'Serializer:WriteUInt64 .emmylua/Serializer.d.lua:33 #1',
      { kind: 'boolean' },
    )
  }
  /**
   * Write U short to Serializer.
   * @param value - unsigned short
   */
  public WriteUShort(value: number): boolean {
    return checkSdkReturn(
      this.native.WriteUShort(value),
      'Serializer:WriteUShort .emmylua/Serializer.d.lua:37 #1',
      { kind: 'boolean' },
    )
  }
  /**
   * Write U byte to Serializer.
   * @param value - unsigned char
   */
  public WriteUByte(value: number): boolean {
    return checkSdkReturn(
      this.native.WriteUByte(value),
      'Serializer:WriteUByte .emmylua/Serializer.d.lua:41 #1',
      { kind: 'boolean' },
    )
  }
  /** Write bool to Serializer. */
  public WriteBool(value: boolean): boolean {
    return checkSdkReturn(
      this.native.WriteBool(value),
      'Serializer:WriteBool .emmylua/Serializer.d.lua:45 #1',
      { kind: 'boolean' },
    )
  }
  /** Write float to Serializer. */
  public WriteFloat(value: number): boolean {
    return checkSdkReturn(
      this.native.WriteFloat(value),
      'Serializer:WriteFloat .emmylua/Serializer.d.lua:49 #1',
      { kind: 'boolean' },
    )
  }
  /** Write double to Serializer. */
  public WriteDouble(value: number): boolean {
    return checkSdkReturn(
      this.native.WriteDouble(value),
      'Serializer:WriteDouble .emmylua/Serializer.d.lua:53 #1',
      { kind: 'boolean' },
    )
  }
  /** Write integer rect to Serializer. */
  public WriteIntRect(value: IntRect): boolean {
    return checkSdkReturn(
      this.native.WriteIntRect(value.native),
      'Serializer:WriteIntRect .emmylua/Serializer.d.lua:57 #1',
      { kind: 'boolean' },
    )
  }
  /** Write integer vector2 to Serializer. */
  public WriteIntVector2(value: IntVector2): boolean {
    return checkSdkReturn(
      this.native.WriteIntVector2(value.native),
      'Serializer:WriteIntVector2 .emmylua/Serializer.d.lua:61 #1',
      { kind: 'boolean' },
    )
  }
  /** Write integer vector3 to Serializer. */
  public WriteIntVector3(value: IntVector3): boolean {
    return checkSdkReturn(
      this.native.WriteIntVector3(value.native),
      'Serializer:WriteIntVector3 .emmylua/Serializer.d.lua:65 #1',
      { kind: 'boolean' },
    )
  }
  /** Write rect to Serializer. */
  public WriteRect(value: Rect): boolean {
    return checkSdkReturn(
      this.native.WriteRect(value.native),
      'Serializer:WriteRect .emmylua/Serializer.d.lua:69 #1',
      { kind: 'boolean' },
    )
  }
  /** Write vector2 to Serializer. */
  public WriteVector2(value: Vector2): boolean {
    return checkSdkReturn(
      this.native.WriteVector2(value.native),
      'Serializer:WriteVector2 .emmylua/Serializer.d.lua:73 #1',
      { kind: 'boolean' },
    )
  }
  /** Write vector3 to Serializer. */
  public WriteVector3(value: Vector3): boolean {
    return checkSdkReturn(
      this.native.WriteVector3(value.native),
      'Serializer:WriteVector3 .emmylua/Serializer.d.lua:77 #1',
      { kind: 'boolean' },
    )
  }
  /** Write packed vector3 to Serializer. */
  public WritePackedVector3(value: Vector3, maxAbsCoord: number): boolean {
    return checkSdkReturn(
      this.native.WritePackedVector3(value.native, maxAbsCoord),
      'Serializer:WritePackedVector3 .emmylua/Serializer.d.lua:82 #1',
      { kind: 'boolean' },
    )
  }
  /** Write vector4 to Serializer. */
  public WriteVector4(value: Vector4): boolean {
    return checkSdkReturn(
      this.native.WriteVector4(value.native),
      'Serializer:WriteVector4 .emmylua/Serializer.d.lua:86 #1',
      { kind: 'boolean' },
    )
  }
  /** Write quaternion to Serializer. */
  public WriteQuaternion(value: Quaternion): boolean {
    return checkSdkReturn(
      this.native.WriteQuaternion(value.native),
      'Serializer:WriteQuaternion .emmylua/Serializer.d.lua:90 #1',
      { kind: 'boolean' },
    )
  }
  /** Write packed quaternion to Serializer. */
  public WritePackedQuaternion(value: Quaternion): boolean {
    return checkSdkReturn(
      this.native.WritePackedQuaternion(value.native),
      'Serializer:WritePackedQuaternion .emmylua/Serializer.d.lua:94 #1',
      { kind: 'boolean' },
    )
  }
  /** Write matrix3 to Serializer. */
  public WriteMatrix3(value: Matrix3): boolean {
    return checkSdkReturn(
      this.native.WriteMatrix3(value.native),
      'Serializer:WriteMatrix3 .emmylua/Serializer.d.lua:98 #1',
      { kind: 'boolean' },
    )
  }
  /** Write matrix3x4 to Serializer. */
  public WriteMatrix3x4(value: Matrix3x4): boolean {
    return checkSdkReturn(
      this.native.WriteMatrix3x4(value.native),
      'Serializer:WriteMatrix3x4 .emmylua/Serializer.d.lua:102 #1',
      { kind: 'boolean' },
    )
  }
  /** Write matrix4 to Serializer. */
  public WriteMatrix4(value: Matrix4): boolean {
    return checkSdkReturn(
      this.native.WriteMatrix4(value.native),
      'Serializer:WriteMatrix4 .emmylua/Serializer.d.lua:106 #1',
      { kind: 'boolean' },
    )
  }
  /** Write color to Serializer. */
  public WriteColor(value: Color): boolean {
    return checkSdkReturn(
      this.native.WriteColor(value.native),
      'Serializer:WriteColor .emmylua/Serializer.d.lua:110 #1',
      { kind: 'boolean' },
    )
  }
  /** Write bounding box to Serializer. */
  public WriteBoundingBox(value: BoundingBox): boolean {
    return checkSdkReturn(
      this.native.WriteBoundingBox(value.native),
      'Serializer:WriteBoundingBox .emmylua/Serializer.d.lua:114 #1',
      { kind: 'boolean' },
    )
  }
  /** Write string to Serializer. */
  public WriteString(value: string): boolean {
    return checkSdkReturn(
      this.native.WriteString(value),
      'Serializer:WriteString .emmylua/Serializer.d.lua:118 #1',
      { kind: 'boolean' },
    )
  }
  /** Write file ID to Serializer. */
  public WriteFileID(value: string): boolean {
    return checkSdkReturn(
      this.native.WriteFileID(value),
      'Serializer:WriteFileID .emmylua/Serializer.d.lua:122 #1',
      { kind: 'boolean' },
    )
  }
  /** Write buffer to Serializer. */
  public WriteBuffer(buffer: VectorBuffer): boolean {
    return checkSdkReturn(
      this.native.WriteBuffer(buffer.native),
      'Serializer:WriteBuffer .emmylua/Serializer.d.lua:130 #1',
      { kind: 'boolean' },
    )
  }
  /** Write resource ref to Serializer. */
  public WriteResourceRef(value: ResourceRef): boolean {
    return checkSdkReturn(
      this.native.WriteResourceRef(value.native),
      'Serializer:WriteResourceRef .emmylua/Serializer.d.lua:134 #1',
      { kind: 'boolean' },
    )
  }
  /** Write resource ref list to Serializer. */
  public WriteResourceRefList(value: ResourceRefList): boolean {
    return checkSdkReturn(
      this.native.WriteResourceRefList(value.native),
      'Serializer:WriteResourceRefList .emmylua/Serializer.d.lua:138 #1',
      { kind: 'boolean' },
    )
  }
  /** Write variant map to Serializer. */
  public WriteVariantMap(value: VariantMap): boolean {
    return checkSdkReturn(
      this.native.WriteVariantMap(value.native),
      'Serializer:WriteVariantMap .emmylua/Serializer.d.lua:154 #1',
      { kind: 'boolean' },
    )
  }
  /** Write VLE to Serializer. */
  public WriteVLE(value: number): boolean {
    return checkSdkReturn(
      this.native.WriteVLE(value),
      'Serializer:WriteVLE .emmylua/Serializer.d.lua:158 #1',
      { kind: 'boolean' },
    )
  }
  /** Write net ID to Serializer. */
  public WriteNetID(value: number): boolean {
    return checkSdkReturn(
      this.native.WriteNetID(value),
      'Serializer:WriteNetID .emmylua/Serializer.d.lua:162 #1',
      { kind: 'boolean' },
    )
  }
  /** Write line to Serializer. */
  public WriteLine(value: string): boolean {
    return checkSdkReturn(
      this.native.WriteLine(value),
      'Serializer:WriteLine .emmylua/Serializer.d.lua:166 #1',
      { kind: 'boolean' },
    )
  }
  /** Write string hash to Serializer. */
  public WriteStringHash(value: string): boolean {
    return checkSdkReturn(
      this.native.WriteStringHash(value),
      'Serializer:WriteStringHash .emmylua/Serializer.d.lua:126 #1',
      { kind: 'boolean' },
    )
  }

  /** Write variant to Serializer. */
  public WriteVariant(value: Variant): boolean {
    return checkSdkReturn(
      this.native.WriteVariant(value.native),
      'Serializer:WriteVariant .emmylua/Serializer.d.lua:142 #1',
      { kind: 'boolean' },
    )
  }

  /** Write variant data to Serializer. */
  public WriteVariantData(value: Variant): boolean {
    return checkSdkReturn(
      this.native.WriteVariantData(value.native),
      'Serializer:WriteVariantData .emmylua/Serializer.d.lua:146 #1',
      { kind: 'boolean' },
    )
  }
  /** Write variant vector to Serializer. */
  public WriteVariantVector(value: ReadonlyArray<VariantInstance>): boolean {
    return checkSdkReturn(
      this.native.WriteVariantVector(value.map((value) => value.native)),
      'Serializer:WriteVariantVector .emmylua/Serializer.d.lua:150 #1',
      { kind: 'boolean' },
    )
  }
}
/** 按指定的数据类型写入输出流。 */
export type Serializer = SerializerInstance

/**
 * 按写入时的数据类型和次序读取输入流。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class DeserializerInstance {
  /** @internal */
  public readonly native: Raw.Deserializer
  private constructor(value: Raw.Deserializer) {
    this.native = value
  }
  /** @internal */
  public static wrap(value: Raw.Deserializer): DeserializerInstance {
    return new DeserializerInstance(value)
  }
  /** 对象名称。 */
  public get name(): string {
    return this.native.name
  }
  /** The Deserializer checksum. */
  public get checksum(): number {
    return this.native.checksum
  }
  /** 当前位置。 */
  public get position(): number {
    return this.native.position
  }
  /** 尺寸或大小。 */
  public get size(): number {
    return this.native.size
  }
  /** 是否已到达数据末尾。 */
  public get eof(): boolean {
    return this.native.eof
  }
  /** 从当前位置读取指定字节数的数据。 */
  public Read(size: number): VectorBuffer {
    return VectorBufferInstance.wrap(
      checkSdkReturn(
        this.native.Read(size),
        'Deserializer:Read .emmylua/Deserializer.d.lua:14 #1',
        { kind: 'VectorBuffer', classes: ['VectorBuffer'] },
      ),
    )
  }
  /** 把读写或播放位置移动到指定位置。 */
  public Seek(position: number): number {
    return checkSdkReturn(
      this.native.Seek(position),
      'Deserializer:Seek .emmylua/Deserializer.d.lua:18 #1',
      { kind: 'integer' },
    )
  }
  /** 相对当前字节位置移动读写指针。 */
  public SeekRelative(delta: number): number {
    return checkSdkReturn(
      this.native.SeekRelative(delta),
      'Deserializer:SeekRelative .emmylua/Deserializer.d.lua:22 #1',
      { kind: 'integer' },
    )
  }
  /** 返回当前对象的名称。 */
  public GetName(): string {
    return checkSdkReturn(
      this.native.GetName(),
      'Deserializer:GetName .emmylua/Deserializer.d.lua:25 #1',
      { kind: 'string' },
    )
  }
  /** Return Deserializer checksum. */
  public GetChecksum(): number {
    return checkSdkReturn(
      this.native.GetChecksum(),
      'Deserializer:GetChecksum .emmylua/Deserializer.d.lua:28 #1',
      { kind: 'integer' },
    )
  }
  /** 返回当前对象的位置。 */
  public GetPosition(): number {
    return checkSdkReturn(
      this.native.GetPosition(),
      'Deserializer:GetPosition .emmylua/Deserializer.d.lua:31 #1',
      { kind: 'integer' },
    )
  }
  /** 返回当前的字节偏移量。 */
  public Tell(): number {
    return checkSdkReturn(
      this.native.Tell(),
      'Deserializer:Tell .emmylua/Deserializer.d.lua:34 #1',
      { kind: 'integer' },
    )
  }
  /** 返回当前大小。 */
  public GetSize(): number {
    return checkSdkReturn(
      this.native.GetSize(),
      'Deserializer:GetSize .emmylua/Deserializer.d.lua:37 #1',
      { kind: 'integer' },
    )
  }
  /** Check whether Deserializer is eof. */
  public IsEof(): boolean {
    return checkSdkReturn(
      this.native.IsEof(),
      'Deserializer:IsEof .emmylua/Deserializer.d.lua:40 #1',
      { kind: 'boolean' },
    )
  }
  /** Read int from Deserializer. */
  public ReadInt(): number {
    return checkSdkReturn(
      this.native.ReadInt(),
      'Deserializer:ReadInt .emmylua/Deserializer.d.lua:43 #1',
      { kind: 'integer' },
    )
  }
  /** Read int64 from Deserializer. */
  public ReadInt64(): number {
    return checkSdkReturn(
      this.native.ReadInt64(),
      'Deserializer:ReadInt64 .emmylua/Deserializer.d.lua:46 #1',
      { kind: 'integer' },
    )
  }
  /** Read short from Deserializer. */
  public ReadShort(): number {
    return checkSdkReturn(
      this.native.ReadShort(),
      'Deserializer:ReadShort .emmylua/Deserializer.d.lua:49 #1',
      { kind: 'integer' },
    )
  }
  /** Read byte from Deserializer. */
  public ReadByte(): number {
    return checkSdkReturn(
      this.native.ReadByte(),
      'Deserializer:ReadByte .emmylua/Deserializer.d.lua:52 #1',
      { kind: 'integer' },
    )
  }
  /** Read U int from Deserializer. */
  public ReadUInt(): number {
    return checkSdkReturn(
      this.native.ReadUInt(),
      'Deserializer:ReadUInt .emmylua/Deserializer.d.lua:55 #1',
      { kind: 'integer' },
    )
  }
  /** Read U int64 from Deserializer. */
  public ReadUInt64(): number {
    return checkSdkReturn(
      this.native.ReadUInt64(),
      'Deserializer:ReadUInt64 .emmylua/Deserializer.d.lua:58 #1',
      { kind: 'integer' },
    )
  }
  /** Read U short from Deserializer. */
  public ReadUShort(): number {
    return checkSdkReturn(
      this.native.ReadUShort(),
      'Deserializer:ReadUShort .emmylua/Deserializer.d.lua:61 #1',
      { kind: 'integer' },
    )
  }
  /** Read U byte from Deserializer. */
  public ReadUByte(): number {
    return checkSdkReturn(
      this.native.ReadUByte(),
      'Deserializer:ReadUByte .emmylua/Deserializer.d.lua:64 #1',
      { kind: 'number' },
    )
  }
  /** Read bool from Deserializer. */
  public ReadBool(): boolean {
    return checkSdkReturn(
      this.native.ReadBool(),
      'Deserializer:ReadBool .emmylua/Deserializer.d.lua:67 #1',
      { kind: 'boolean' },
    )
  }
  /** Read float from Deserializer. */
  public ReadFloat(): number {
    return checkSdkReturn(
      this.native.ReadFloat(),
      'Deserializer:ReadFloat .emmylua/Deserializer.d.lua:70 #1',
      { kind: 'number' },
    )
  }
  /** Read double from Deserializer. */
  public ReadDouble(): number {
    return checkSdkReturn(
      this.native.ReadDouble(),
      'Deserializer:ReadDouble .emmylua/Deserializer.d.lua:73 #1',
      { kind: 'number' },
    )
  }
  /** Read integer rect from Deserializer. */
  public ReadIntRect(): IntRect {
    return IntRectInstance.wrap(
      checkSdkReturn(
        this.native.ReadIntRect(),
        'Deserializer:ReadIntRect .emmylua/Deserializer.d.lua:76 #1',
        { kind: 'IntRect', classes: ['IntRect'] },
      ),
    )
  }
  /** Read integer vector2 from Deserializer. */
  public ReadIntVector2(): IntVector2 {
    return IntVector2Instance.wrap(
      checkSdkReturn(
        this.native.ReadIntVector2(),
        'Deserializer:ReadIntVector2 .emmylua/Deserializer.d.lua:79 #1',
        { kind: 'IntVector2', classes: ['IntVector2'] },
      ),
    )
  }
  /** Read integer vector3 from Deserializer. */
  public ReadIntVector3(): IntVector3 {
    return IntVector3Instance.wrap(
      checkSdkReturn(
        this.native.ReadIntVector3(),
        'Deserializer:ReadIntVector3 .emmylua/Deserializer.d.lua:82 #1',
        { kind: 'IntVector3', classes: ['IntVector3'] },
      ),
    )
  }
  /** Read rect from Deserializer. */
  public ReadRect(): Rect {
    return RectInstance.wrap(
      checkSdkReturn(
        this.native.ReadRect(),
        'Deserializer:ReadRect .emmylua/Deserializer.d.lua:85 #1',
        { kind: 'Rect', classes: ['Rect'] },
      ),
    )
  }
  /** Read vector2 from Deserializer. */
  public ReadVector2(): Vector2 {
    return Vector2Instance.wrap(
      checkSdkReturn(
        this.native.ReadVector2(),
        'Deserializer:ReadVector2 .emmylua/Deserializer.d.lua:88 #1',
        { kind: 'Vector2', classes: ['Vector2'] },
      ),
    )
  }
  /** Read vector3 from Deserializer. */
  public ReadVector3(): Vector3 {
    return Vector3Instance.wrap(
      checkSdkReturn(
        this.native.ReadVector3(),
        'Deserializer:ReadVector3 .emmylua/Deserializer.d.lua:91 #1',
        { kind: 'Vector3', classes: ['Vector3'] },
      ),
    )
  }
  /** Read packed vector3 from Deserializer. */
  public ReadPackedVector3(maxAbsCoord: number): Vector3 {
    return Vector3Instance.wrap(
      checkSdkReturn(
        this.native.ReadPackedVector3(maxAbsCoord),
        'Deserializer:ReadPackedVector3 .emmylua/Deserializer.d.lua:95 #1',
        { kind: 'Vector3', classes: ['Vector3'] },
      ),
    )
  }
  /** Read vector4 from Deserializer. */
  public ReadVector4(): Vector4 {
    return Vector4Instance.wrap(
      checkSdkReturn(
        this.native.ReadVector4(),
        'Deserializer:ReadVector4 .emmylua/Deserializer.d.lua:98 #1',
        { kind: 'Vector4', classes: ['Vector4'] },
      ),
    )
  }
  /** Read quaternion from Deserializer. */
  public ReadQuaternion(): Quaternion {
    return QuaternionInstance.wrap(
      checkSdkReturn(
        this.native.ReadQuaternion(),
        'Deserializer:ReadQuaternion .emmylua/Deserializer.d.lua:101 #1',
        { kind: 'Quaternion', classes: ['Quaternion'] },
      ),
    )
  }
  /** Read packed quaternion from Deserializer. */
  public ReadPackedQuaternion(): Quaternion {
    return QuaternionInstance.wrap(
      checkSdkReturn(
        this.native.ReadPackedQuaternion(),
        'Deserializer:ReadPackedQuaternion .emmylua/Deserializer.d.lua:104 #1',
        { kind: 'Quaternion', classes: ['Quaternion'] },
      ),
    )
  }
  /** Read matrix3 from Deserializer. */
  public ReadMatrix3(): Matrix3 {
    return Matrix3Instance.wrap(
      checkSdkReturn(
        this.native.ReadMatrix3(),
        'Deserializer:ReadMatrix3 .emmylua/Deserializer.d.lua:107 #1',
        { kind: 'Matrix3', classes: ['Matrix3'] },
      ),
    )
  }
  /** Read matrix3x4 from Deserializer. */
  public ReadMatrix3x4(): Matrix3x4 {
    return Matrix3x4Instance.wrap(
      checkSdkReturn(
        this.native.ReadMatrix3x4(),
        'Deserializer:ReadMatrix3x4 .emmylua/Deserializer.d.lua:110 #1',
        { kind: 'Matrix3x4', classes: ['Matrix3x4'] },
      ),
    )
  }
  /** Read matrix4 from Deserializer. */
  public ReadMatrix4(): Matrix4 {
    return Matrix4Instance.wrap(
      checkSdkReturn(
        this.native.ReadMatrix4(),
        'Deserializer:ReadMatrix4 .emmylua/Deserializer.d.lua:113 #1',
        { kind: 'Matrix4', classes: ['Matrix4'] },
      ),
    )
  }
  /** Read color from Deserializer. */
  public ReadColor(): Color {
    return ColorInstance.wrap(
      checkSdkReturn(
        this.native.ReadColor(),
        'Deserializer:ReadColor .emmylua/Deserializer.d.lua:116 #1',
        { kind: 'Color', classes: ['Color'] },
      ),
    )
  }
  /** Read bounding box from Deserializer. */
  public ReadBoundingBox(): BoundingBox {
    return BoundingBoxInstance.wrap(
      checkSdkReturn(
        this.native.ReadBoundingBox(),
        'Deserializer:ReadBoundingBox .emmylua/Deserializer.d.lua:119 #1',
        { kind: 'BoundingBox', classes: ['BoundingBox'] },
      ),
    )
  }
  /** Read string from Deserializer. */
  public ReadString(): string {
    return checkSdkReturn(
      this.native.ReadString(),
      'Deserializer:ReadString .emmylua/Deserializer.d.lua:122 #1',
      { kind: 'string' },
    )
  }
  /** Read file ID from Deserializer. */
  public ReadFileID(): string {
    return checkSdkReturn(
      this.native.ReadFileID(),
      'Deserializer:ReadFileID .emmylua/Deserializer.d.lua:125 #1',
      { kind: 'string' },
    )
  }
  /** Read buffer from Deserializer. */
  public ReadBuffer(): VectorBuffer {
    return VectorBufferInstance.wrap(
      checkSdkReturn(
        this.native.ReadBuffer(),
        'Deserializer:ReadBuffer .emmylua/Deserializer.d.lua:131 #1',
        { kind: 'VectorBuffer', classes: ['VectorBuffer'] },
      ),
    )
  }
  /** Read resource ref from Deserializer. */
  public ReadResourceRef(): ResourceRef {
    return ResourceRefInstance.wrap(
      checkSdkReturn(
        this.native.ReadResourceRef(),
        'Deserializer:ReadResourceRef .emmylua/Deserializer.d.lua:134 #1',
        { kind: 'ResourceRef', classes: ['ResourceRef'] },
      ),
    )
  }
  /** Read resource ref list from Deserializer. */
  public ReadResourceRefList(): ResourceRefList {
    return ResourceRefListInstance.wrap(
      checkSdkReturn(
        this.native.ReadResourceRefList(),
        'Deserializer:ReadResourceRefList .emmylua/Deserializer.d.lua:137 #1',
        { kind: 'ResourceRefList', classes: ['ResourceRefList'] },
      ),
    )
  }
  /** Read variant from Deserializer. */
  public ReadVariant(): Variant {
    return VariantInstance.wrap(
      checkSdkReturn(
        this.native.ReadVariant(),
        'Deserializer:ReadVariant .emmylua/Deserializer.d.lua:140 #1',
        { kind: 'Variant', classes: ['Variant'] },
      ),
    )
  }
  /** Read variant map from Deserializer. */
  public ReadVariantMap(): VariantMap {
    return VariantMapInstance.wrap(
      checkSdkReturn(
        this.native.ReadVariantMap(),
        'Deserializer:ReadVariantMap .emmylua/Deserializer.d.lua:150 #1',
        { kind: 'VariantMap', classes: ['VariantMap'] },
      ),
    )
  }
  /** Read VLE from Deserializer. */
  public ReadVLE(): number {
    return checkSdkReturn(
      this.native.ReadVLE(),
      'Deserializer:ReadVLE .emmylua/Deserializer.d.lua:153 #1',
      { kind: 'integer' },
    )
  }
  /** Read net ID from Deserializer. */
  public ReadNetID(): number {
    return checkSdkReturn(
      this.native.ReadNetID(),
      'Deserializer:ReadNetID .emmylua/Deserializer.d.lua:156 #1',
      { kind: 'integer' },
    )
  }
  /** Read line from Deserializer. */
  public ReadLine(): string {
    return checkSdkReturn(
      this.native.ReadLine(),
      'Deserializer:ReadLine .emmylua/Deserializer.d.lua:159 #1',
      { kind: 'string' },
    )
  }
  /** Read string hash from Deserializer. */
  public ReadStringHash(): StringHash {
    const hash = checkSdkReturn(
      this.native.ReadStringHash(),
      'Deserializer:ReadStringHash .emmylua/Deserializer.d.lua:128 #1',
      {
        kind: 'union',
        alternatives: [{ kind: 'StringHash', classes: ['StringHash'] }, { kind: 'string' }],
      },
    )
    return typeof hash === 'string' ? StringHash(hash) : StringHashInstance.wrap(hash)
  }

  /** Read variant by type from Deserializer. */
  public ReadVariantByType(typeValue: number): Variant {
    return VariantInstance.wrap(
      checkSdkReturn(
        this.native.ReadVariant(typeValue),
        'Deserializer:ReadVariant .emmylua/Deserializer.d.lua:144 #1',
        { kind: 'Variant', classes: ['Variant'] },
      ),
    )
  }
  /** Read variant vector from Deserializer. */
  public ReadVariantVector(): ReadonlyArray<VariantInstance> {
    return checkSdkReturn(
      this.native.ReadVariantVector(),
      'Deserializer:ReadVariantVector .emmylua/Deserializer.d.lua:147 #1',
      { kind: 'array', element: { kind: 'Variant', classes: ['Variant'] } },
    ).map((value) => VariantInstance.wrap(value))
  }
}
/** 按写入时的数据类型和次序读取输入流。 */
export type Deserializer = DeserializerInstance

/**
 * Svg element，继承自 RefCounted。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class SvgElementInstance {
  /** @internal */
  public readonly native: Raw.SvgElement
  private constructor(value: Raw.SvgElement) {
    this.native = value
  }
  /** @internal */
  public static wrap(value: Raw.SvgElement): SvgElementInstance {
    return new SvgElementInstance(value)
  }
  /** Whether the instance still owns this element generation. */
  public get valid(): boolean {
    return this.native.valid
  }
  /** Original SVG id; empty for anonymous or invalid elements. */
  public get id(): string {
    return this.native.id
  }
  /** Parsed SVG tag name; empty after invalidation. */
  public get tagName(): string {
    return this.native.tagName
  }
  /** Local SVG tag name; empty after invalidation. */
  public get localName(): string {
    return this.native.localName
  }
  /** 当前 SVG 实例元素的父元素，需在有效的非根元素上读取。 */
  public get parentElement(): SvgElement {
    return SvgElementInstance.wrap(this.native.parentElement)
  }
  /** Local script origin, excluding authored transforms; writes use SetTransformOrigin. */
  public get transformOrigin(): Vector2 {
    return Vector2Instance.wrap(this.native.transformOrigin)
  }
  /** Set transform origin for SvgElement. Local script origin, excluding authored transforms; writes use SetTransformOrigin. */
  public set transformOrigin(value: Vector2) {
    this.native.transformOrigin = value.native
  }
  /** Local script translation, excluding authored transforms; writes use SetTranslate. */
  public get translate(): Vector2 {
    return Vector2Instance.wrap(this.native.translate)
  }
  /** Set translate for SvgElement. Local script translation, excluding authored transforms; writes use SetTranslate. */
  public set translate(value: Vector2) {
    this.native.translate = value.native
  }
  /** Script rotation in degrees, excluding authored transforms; writes use SetRotate. */
  public get rotate(): number {
    return this.native.rotate
  }
  /** Set rotate for SvgElement. Script rotation in degrees, excluding authored transforms; writes use SetRotate. */
  public set rotate(value: number) {
    this.native.rotate = value
  }
  /** Script scale, excluding authored transforms; writes use SetScale. */
  public get scale(): Vector2 {
    return Vector2Instance.wrap(this.native.scale)
  }
  /** Set scale for SvgElement. Script scale, excluding authored transforms; writes use SetScale. */
  public set scale(value: Vector2) {
    this.native.scale = value.native
  }
  /** Evaluated CSS paint string; accepts colors, none, currentColor and local url(#id) with fallback. For Color use SetFill. */
  public get fill(): string {
    return this.native.fill
  }
  /** Set fill for SvgElement. Evaluated CSS paint string; accepts colors, none, currentColor and local url(#id) with fallback. For Color use SetFill. */
  public set fill(value: string) {
    this.native.fill = value
  }
  /** Evaluated CSS stroke paint string; same syntax as fill. For Color use SetStroke. */
  public get stroke(): string {
    return this.native.stroke
  }
  /** Set stroke for SvgElement. Evaluated CSS stroke paint string; same syntax as fill. For Color use SetStroke. */
  public set stroke(value: string) {
    this.native.stroke = value
  }
  /** Evaluated currentColor value copied as Color; writes use SetColor. Use SetColor(string) for CSS colors. */
  public get color(): Color {
    return ColorInstance.wrap(this.native.color)
  }
  /** Set color for SvgElement. Evaluated currentColor value copied as Color; writes use SetColor. Use SetColor(string) for CSS colors. */
  public set color(value: Color) {
    this.native.color = value.native
  }
  /** CSS color or currentColor string; for Color use SetStopColor. Other paint syntax is unsupported. */
  public get stopColor(): string {
    return this.native.stopColor
  }
  /** Set stop color for SvgElement. CSS color or currentColor string; for Color use SetStopColor. Other paint syntax is unsupported. */
  public set stopColor(value: string) {
    this.native.stopColor = value
  }
  /** Finite stop opacity in [0,1]; invalid writes are ignored. */
  public get stopOpacity(): number {
    return this.native.stopOpacity
  }
  /** Set stop opacity for SvgElement. Finite stop opacity in [0,1]; invalid writes are ignored. */
  public set stopOpacity(value: number) {
    this.native.stopOpacity = value
  }
  /** Evaluated element opacity; writes use SetOpacity. */
  public get opacity(): number {
    return this.native.opacity
  }
  /** Set opacity for SvgElement. Evaluated element opacity; writes use SetOpacity. */
  public set opacity(value: number) {
    this.native.opacity = value
  }
  /** Evaluated inline/none display eligibility; writes use SetDisplay. */
  public get display(): string {
    return this.native.display
  }
  /** Set display for SvgElement. Evaluated inline/none display eligibility; writes use SetDisplay. */
  public set display(value: string) {
    this.native.display = value
  }
  /** Evaluated visibility, independent of display; writes use SetVisibility. */
  public get visibility(): string {
    return this.native.visibility
  }
  /** Set visibility for SvgElement. Evaluated visibility, independent of display; writes use SetVisibility. */
  public set visibility(value: string) {
    this.native.visibility = value
  }
  /** Fill opacity in [0,1], excluding group compositing. Writes use SetFillOpacity; invalid writes are ignored. */
  public get fillOpacity(): number {
    return this.native.fillOpacity
  }
  /** Set fill opacity for SvgElement. Fill opacity in [0,1], excluding group compositing. Writes use SetFillOpacity; invalid writes are ignored. */
  public set fillOpacity(value: number) {
    this.native.fillOpacity = value
  }
  /** Stroke opacity in [0,1], excluding group compositing. Writes use SetStrokeOpacity; invalid writes are ignored. */
  public get strokeOpacity(): number {
    return this.native.strokeOpacity
  }
  /** Set stroke opacity for SvgElement. Stroke opacity in [0,1], excluding group compositing. Writes use SetStrokeOpacity; invalid writes are ignored. */
  public set strokeOpacity(value: number) {
    this.native.strokeOpacity = value
  }
  /** Stroke miter limit, at least 1. Writes use SetStrokeMiterlimit; invalid writes are ignored. */
  public get strokeMiterlimit(): number {
    return this.native.strokeMiterlimit
  }
  /** Set stroke miterlimit for SvgElement. Stroke miter limit, at least 1. Writes use SetStrokeMiterlimit; invalid writes are ignored. */
  public set strokeMiterlimit(value: number) {
    this.native.strokeMiterlimit = value
  }
  /** Evaluated none/url(#id); writes accept local references and resolve missing/wrong-type targets to none. */
  public get clipPath(): string {
    return this.native.clipPath
  }
  /** Set clip path for SvgElement. Evaluated none/url(#id); writes accept local references and resolve missing/wrong-type targets to none. */
  public set clipPath(value: string) {
    this.native.clipPath = value
  }
  /** Evaluated nonnegative user-unit width; use SetStrokeWidth(string) for units and percentages. */
  public get strokeWidth(): number {
    return this.native.strokeWidth
  }
  /** Set stroke width for SvgElement. Evaluated nonnegative user-unit width; use SetStrokeWidth(string) for units and percentages. */
  public set strokeWidth(value: number) {
    this.native.strokeWidth = value
  }
  /** Evaluated signed user-unit dash offset; use SetStrokeDashoffset(string) for units and percentages. */
  public get strokeDashoffset(): number {
    return this.native.strokeDashoffset
  }
  /** Set stroke dashoffset for SvgElement. Evaluated signed user-unit dash offset; use SetStrokeDashoffset(string) for units and percentages. */
  public set strokeDashoffset(value: number) {
    this.native.strokeDashoffset = value
  }
  /** Copied user-unit lengths (at most 256 nonnegative values); empty means none. Use SetStrokeDasharray(string) for units. */
  public get strokeDasharray(): ReadonlyArray<number> {
    return this.native.strokeDasharray
  }
  /** Set stroke dasharray for SvgElement. Copied user-unit lengths (at most 256 nonnegative values); empty means none. Use SetStrokeDasharray(string) for units. */
  public set strokeDasharray(value: ReadonlyArray<number>) {
    this.native.strokeDasharray = value
  }
  /** Normalized cubic points copied into a Lua array; writes use SetCubicPathPoints with fixed topology. */
  public get cubicPathPoints(): ReadonlyArray<Vector2> {
    return this.native.cubicPathPoints.map((v) => Vector2Instance.wrap(v))
  }
  /** Set cubic path points for SvgElement. Normalized cubic points copied into a Lua array; writes use SetCubicPathPoints with fixed topology. */
  public set cubicPathPoints(value: ReadonlyArray<Vector2>) {
    this.native.cubicPathPoints = value.map((v) => v.native)
  }
  /** Return false after the owning instance is destroyed, unloaded or reloaded. */
  public IsValid(): boolean {
    return checkSdkReturn(this.native.IsValid(), 'SvgElement:IsValid .emmylua/Svg.d.lua:46 #1', {
      kind: 'boolean',
    })
  }
  /** Return the original SVG id. */
  public GetId(): string {
    return checkSdkReturn(this.native.GetId(), 'SvgElement:GetId .emmylua/Svg.d.lua:50 #1', {
      kind: 'string',
    })
  }
  /** Return the parsed SVG tag name; empty after invalidation. */
  public GetTagName(): string {
    return checkSdkReturn(
      this.native.GetTagName(),
      'SvgElement:GetTagName .emmylua/Svg.d.lua:54 #1',
      { kind: 'string' },
    )
  }
  /** Return the local tag name; supported SVG element names have no prefix. */
  public GetLocalName(): string {
    return checkSdkReturn(
      this.native.GetLocalName(),
      'SvgElement:GetLocalName .emmylua/Svg.d.lua:58 #1',
      { kind: 'string' },
    )
  }
  /** 返回包含当前 SVG 元素的父元素，需在非根元素上使用。 */
  public GetParentElement(): SvgElement {
    return SvgElementInstance.wrap(
      checkSdkReturn(
        this.native.GetParentElement(),
        'SvgElement:GetParentElement .emmylua/Svg.d.lua:62 #1',
        { kind: 'SvgElement', classes: ['SvgElement'] },
      ),
    )
  }
  /** Find a descendant within this group or use instance. */
  public GetElementById(id: string): SvgElement {
    return SvgElementInstance.wrap(
      checkSdkReturn(
        this.native.GetElementById(id),
        'SvgElement:GetElementById .emmylua/Svg.d.lua:67 #1',
        { kind: 'SvgElement', classes: ['SvgElement'] },
      ),
    )
  }
  /** Set the local script rotation/scale pivot. */
  public SetTransformOrigin(x: number, y: number): boolean {
    return checkSdkReturn(
      this.native.SetTransformOrigin(x, y),
      'SvgElement:SetTransformOrigin .emmylua/Svg.d.lua:73 #1',
      { kind: 'boolean' },
    )
  }
  /** Return the local script rotation/scale origin, excluding authored transforms; zero after invalidation. */
  public GetTransformOrigin(): Vector2 {
    return Vector2Instance.wrap(
      checkSdkReturn(
        this.native.GetTransformOrigin(),
        'SvgElement:GetTransformOrigin .emmylua/Svg.d.lua:82 #1',
        { kind: 'Vector2', classes: ['Vector2'] },
      ),
    )
  }
  /** Set the local script translation modifier. */
  public SetTranslate(x: number, y: number): boolean {
    return checkSdkReturn(
      this.native.SetTranslate(x, y),
      'SvgElement:SetTranslate .emmylua/Svg.d.lua:88 #1',
      { kind: 'boolean' },
    )
  }
  /** Return the local script translation modifier, excluding authored transforms; zero after invalidation. */
  public GetTranslate(): Vector2 {
    return Vector2Instance.wrap(
      checkSdkReturn(
        this.native.GetTranslate(),
        'SvgElement:GetTranslate .emmylua/Svg.d.lua:97 #1',
        { kind: 'Vector2', classes: ['Vector2'] },
      ),
    )
  }
  /** Set clockwise script rotation in degrees. */
  public SetRotate(degrees: number): boolean {
    return checkSdkReturn(
      this.native.SetRotate(degrees),
      'SvgElement:SetRotate .emmylua/Svg.d.lua:102 #1',
      { kind: 'boolean' },
    )
  }
  /** Return script rotation in degrees, excluding authored transforms; zero after invalidation. */
  public GetRotate(): number {
    return checkSdkReturn(
      this.native.GetRotate(),
      'SvgElement:GetRotate .emmylua/Svg.d.lua:106 #1',
      { kind: 'number' },
    )
  }
  /** Set the local script scale modifier. */
  public SetScale(x: number, y: number): boolean {
    return checkSdkReturn(
      this.native.SetScale(x, y),
      'SvgElement:SetScale .emmylua/Svg.d.lua:112 #1',
      { kind: 'boolean' },
    )
  }
  /** Return the local script scale modifier, excluding authored transforms; one after invalidation. */
  public GetScale(): Vector2 {
    return Vector2Instance.wrap(
      checkSdkReturn(this.native.GetScale(), 'SvgElement:GetScale .emmylua/Svg.d.lua:121 #1', {
        kind: 'Vector2',
        classes: ['Vector2'],
      }),
    )
  }
  /** Override the complete local matrix, preserving underlying animation. */
  public SetTransformOverride(
    a: number,
    b: number,
    c: number,
    d: number,
    e: number,
    f: number,
  ): boolean {
    return checkSdkReturn(
      this.native.SetTransformOverride(a, b, c, d, e, f),
      'SvgElement:SetTransformOverride .emmylua/Svg.d.lua:131 #1',
      { kind: 'boolean' },
    )
  }
  /** Restore the animated matrix times the script modifier. */
  public ClearTransformOverride(): boolean {
    return checkSdkReturn(
      this.native.ClearTransformOverride(),
      'SvgElement:ClearTransformOverride .emmylua/Svg.d.lua:135 #1',
      { kind: 'boolean' },
    )
  }
  /** Override fill with a solid Color, including descendants that inherit fill. */
  public SetFill(color: Color): boolean {
    return checkSdkReturn(
      this.native.SetFill(color.native),
      'SvgElement:SetFill .emmylua/Svg.d.lua:140 #1',
      { kind: 'boolean' },
    )
  }
  /** Return evaluated paint with symbolic values and fallback preserved; empty after invalidation. */
  public GetFill(): string {
    return checkSdkReturn(this.native.GetFill(), 'SvgElement:GetFill .emmylua/Svg.d.lua:150 #1', {
      kind: 'string',
    })
  }
  /** Override stroke with a finite solid color; invalid input or handles return false without changes. */
  public SetStroke(color: Color): boolean {
    return checkSdkReturn(
      this.native.SetStroke(color.native),
      'SvgElement:SetStroke .emmylua/Svg.d.lua:155 #1',
      { kind: 'boolean' },
    )
  }
  /** Return evaluated stroke paint; empty after invalidation. */
  public GetStroke(): string {
    return checkSdkReturn(
      this.native.GetStroke(),
      'SvgElement:GetStroke .emmylua/Svg.d.lua:164 #1',
      { kind: 'string' },
    )
  }
  /** Override inherited currentColor with a finite solid color; return false without changes on failure. */
  public SetColor(color: Color): boolean {
    return checkSdkReturn(
      this.native.SetColor(color.native),
      'SvgElement:SetColor .emmylua/Svg.d.lua:169 #1',
      { kind: 'boolean' },
    )
  }
  /** Return evaluated currentColor, excluding paint opacity; transparent black after invalidation. */
  public GetColor(): Color {
    return ColorInstance.wrap(
      checkSdkReturn(this.native.GetColor(), 'SvgElement:GetColor .emmylua/Svg.d.lua:178 #1', {
        kind: 'Color',
        classes: ['Color'],
      }),
    )
  }
  /** Override stop-color with a finite solid color, clearing currentColor; return false on failure. */
  public SetStopColor(color: Color): boolean {
    return checkSdkReturn(
      this.native.SetStopColor(color.native),
      'SvgElement:SetStopColor .emmylua/Svg.d.lua:183 #1',
      { kind: 'boolean' },
    )
  }
  /** Return evaluated stop-color, preserving currentColor; empty after invalidation. */
  public GetStopColor(): string {
    return checkSdkReturn(
      this.native.GetStopColor(),
      'SvgElement:GetStopColor .emmylua/Svg.d.lua:192 #1',
      { kind: 'string' },
    )
  }
  /** Override stop opacity with a finite value in [0,1]; return false without changes on failure. */
  public SetStopOpacity(value: number): boolean {
    return checkSdkReturn(
      this.native.SetStopOpacity(value),
      'SvgElement:SetStopOpacity .emmylua/Svg.d.lua:197 #1',
      { kind: 'boolean' },
    )
  }
  /** Return evaluated stop opacity, excluding the color's alpha; zero after invalidation. */
  public GetStopOpacity(): number {
    return checkSdkReturn(
      this.native.GetStopOpacity(),
      'SvgElement:GetStopOpacity .emmylua/Svg.d.lua:201 #1',
      { kind: 'number' },
    )
  }
  /** Remove fill override and restore the current animated/inherited value. */
  public ClearFillOverride(): boolean {
    return checkSdkReturn(
      this.native.ClearFillOverride(),
      'SvgElement:ClearFillOverride .emmylua/Svg.d.lua:215 #1',
      { kind: 'boolean' },
    )
  }
  /** Set element/group opacity in [0,1]. */
  public SetOpacity(opacity: number): boolean {
    return checkSdkReturn(
      this.native.SetOpacity(opacity),
      'SvgElement:SetOpacity .emmylua/Svg.d.lua:220 #1',
      { kind: 'boolean' },
    )
  }
  /** Return evaluated element opacity, excluding ancestor group compositing; zero after invalidation. */
  public GetOpacity(): number {
    return checkSdkReturn(
      this.native.GetOpacity(),
      'SvgElement:GetOpacity .emmylua/Svg.d.lua:224 #1',
      { kind: 'number' },
    )
  }
  /** Set subtree display eligibility with inline or none; reject invalid values without changes. */
  public SetDisplay(display: string): boolean {
    return checkSdkReturn(
      this.native.SetDisplay(display),
      'SvgElement:SetDisplay .emmylua/Svg.d.lua:229 #1',
      { kind: 'boolean' },
    )
  }
  /** Return evaluated subtree display eligibility as inline or none; empty after invalidation. */
  public GetDisplay(): string {
    return checkSdkReturn(
      this.native.GetDisplay(),
      'SvgElement:GetDisplay .emmylua/Svg.d.lua:233 #1',
      { kind: 'string' },
    )
  }
  /** Return evaluated visible/hidden, normalizing collapse to hidden; empty after invalidation. */
  public GetVisibility(): string {
    return checkSdkReturn(
      this.native.GetVisibility(),
      'SvgElement:GetVisibility .emmylua/Svg.d.lua:237 #1',
      { kind: 'string' },
    )
  }
  /** Override inherited/animated visibility with visible, hidden or collapse; reject invalid input/handles. */
  public SetVisibility(visibility: string): boolean {
    return checkSdkReturn(
      this.native.SetVisibility(visibility),
      'SvgElement:SetVisibility .emmylua/Svg.d.lua:242 #1',
      { kind: 'boolean' },
    )
  }
  /**
   * Fill opacity in [0,1], excluding group compositing.
   * Override this instance; invalid input/handles return false without changes.
   */
  public SetFillOpacity(value: number): boolean {
    return checkSdkReturn(
      this.native.SetFillOpacity(value),
      'SvgElement:SetFillOpacity .emmylua/Svg.d.lua:308 #1',
      { kind: 'boolean' },
    )
  }
  /** Return the evaluated value; zero after invalidation. */
  public GetFillOpacity(): number {
    return checkSdkReturn(
      this.native.GetFillOpacity(),
      'SvgElement:GetFillOpacity .emmylua/Svg.d.lua:312 #1',
      { kind: 'number' },
    )
  }
  /**
   * Stroke opacity in [0,1], excluding group compositing.
   * Override this instance; invalid input/handles return false without changes.
   */
  public SetStrokeOpacity(value: number): boolean {
    return checkSdkReturn(
      this.native.SetStrokeOpacity(value),
      'SvgElement:SetStrokeOpacity .emmylua/Svg.d.lua:318 #1',
      { kind: 'boolean' },
    )
  }
  /** Return the evaluated value; zero after invalidation. */
  public GetStrokeOpacity(): number {
    return checkSdkReturn(
      this.native.GetStrokeOpacity(),
      'SvgElement:GetStrokeOpacity .emmylua/Svg.d.lua:322 #1',
      { kind: 'number' },
    )
  }
  /**
   * Stroke miter limit, at least 1.
   * Override this instance; invalid input/handles return false without changes.
   */
  public SetStrokeMiterlimit(value: number): boolean {
    return checkSdkReturn(
      this.native.SetStrokeMiterlimit(value),
      'SvgElement:SetStrokeMiterlimit .emmylua/Svg.d.lua:328 #1',
      { kind: 'boolean' },
    )
  }
  /** Return the evaluated value; zero after invalidation. */
  public GetStrokeMiterlimit(): number {
    return checkSdkReturn(
      this.native.GetStrokeMiterlimit(),
      'SvgElement:GetStrokeMiterlimit .emmylua/Svg.d.lua:332 #1',
      { kind: 'number' },
    )
  }
  /**
   * Override clipping with none or a local url(#id), accepting optional quotes and whitespace.
   * Missing/non-clipPath targets resolve to none as during loading; malformed/external values are rejected.
   */
  public SetClipPath(value: string): boolean {
    return checkSdkReturn(
      this.native.SetClipPath(value),
      'SvgElement:SetClipPath .emmylua/Svg.d.lua:338 #1',
      { kind: 'boolean' },
    )
  }
  /** Return evaluated none/url(#id), or empty after invalidation; clip-path does not inherit by default. */
  public GetClipPath(): string {
    return checkSdkReturn(
      this.native.GetClipPath(),
      'SvgElement:GetClipPath .emmylua/Svg.d.lua:342 #1',
      { kind: 'string' },
    )
  }
  /**
   * Override stroke width with a nonnegative length. Supports unitless, px/pt/pc/mm/cm/in/em/ex and percent.
   * Percentages follow the current viewport diagonal; em/ex use the declaring element's loaded font size.
   */
  public SetStrokeWidth(value: string): boolean {
    return checkSdkReturn(
      this.native.SetStrokeWidth(value),
      'SvgElement:SetStrokeWidth .emmylua/Svg.d.lua:348 #1',
      { kind: 'boolean' },
    )
  }
  /** Return evaluated stroke width in SVG user units; zero after invalidation. */
  public GetStrokeWidth(): number {
    return checkSdkReturn(
      this.native.GetStrokeWidth(),
      'SvgElement:GetStrokeWidth .emmylua/Svg.d.lua:357 #1',
      { kind: 'number' },
    )
  }
  /** Override dash offset with the same length syntax as stroke width, including negative lengths/percentages. */
  public SetStrokeDashoffset(value: string): boolean {
    return checkSdkReturn(
      this.native.SetStrokeDashoffset(value),
      'SvgElement:SetStrokeDashoffset .emmylua/Svg.d.lua:362 #1',
      { kind: 'boolean' },
    )
  }
  /** Return evaluated dash offset in SVG user units; zero after invalidation. */
  public GetStrokeDashoffset(): number {
    return checkSdkReturn(
      this.native.GetStrokeDashoffset(),
      'SvgElement:GetStrokeDashoffset .emmylua/Svg.d.lua:371 #1',
      { kind: 'number' },
    )
  }
  /**
   * Override dashes with none or up to 256 comma/space-separated lengths using stroke width's units.
   * Retain percentages through inheritance and viewport changes; invalid input leaves the override unchanged.
   */
  public SetStrokeDasharray(value: string): boolean {
    return checkSdkReturn(
      this.native.SetStrokeDasharray(value),
      'SvgElement:SetStrokeDasharray .emmylua/Svg.d.lua:377 #1',
      { kind: 'boolean' },
    )
  }
  /** Return a copy of evaluated dash lengths in user units; empty for none or after invalidation. */
  public GetStrokeDasharray(): ReadonlyArray<number> {
    return checkSdkReturn(
      this.native.GetStrokeDasharray(),
      'SvgElement:GetStrokeDasharray .emmylua/Svg.d.lua:387 #1',
      { kind: 'array', element: { kind: 'number' } },
    )
  }
  /** Replace instance line geometry without changing the shared resource. */
  public SetLine(x1: number, y1: number, x2: number, y2: number): boolean {
    return checkSdkReturn(
      this.native.SetLine(x1, y1, x2, y2),
      'SvgElement:SetLine .emmylua/Svg.d.lua:411 #1',
      { kind: 'boolean' },
    )
  }
  /** Return normalized cubic control points in subpath order. */
  public GetCubicPathPoints(): ReadonlyArray<Vector2> {
    return checkSdkReturn(
      this.native.GetCubicPathPoints(),
      'SvgElement:GetCubicPathPoints .emmylua/Svg.d.lua:415 #1',
      { kind: 'array', element: { kind: 'Vector2', classes: ['Vector2'] } },
    ).map((v) => Vector2Instance.wrap(v))
  }
  /** Set points using exactly the current normalized subpath layout. */
  public SetCubicPathPoints(points: ReadonlyArray<Vector2>): boolean {
    return checkSdkReturn(
      this.native.SetCubicPathPoints(points.map((v) => v.native)),
      'SvgElement:SetCubicPathPoints .emmylua/Svg.d.lua:420 #1',
      { kind: 'boolean' },
    )
  }
  /** Bind SVG values/keyTimes lists once for native sampling; no per-frame parsing. */
  public BindKeyframes(
    property: string,
    values: string,
    keyTimes: string,
    duration: number,
    loop: boolean,
    ...options: [transformType?: string]
  ): boolean {
    return checkSdkReturn(
      this.native.BindKeyframes(property, values, keyTimes, duration, loop, ...options),
      'SvgElement:BindKeyframes .emmylua/Svg.d.lua:430 #1',
      { kind: 'boolean' },
    )
  }
  /** Set the local script scale modifier through the scalar setter. */
  public SetScaleByVector2(scale: Vector2): boolean {
    return checkSdkReturn(
      this.native.SetScale(scale.native),
      'SvgElement:SetScale .emmylua/Svg.d.lua:117 #1',
      { kind: 'boolean' },
    )
  }
  /** Gradient interpolation only; auto reads as sRGB, empty after invalidation. Invalid writes are ignored. */
  public get colorInterpolation(): 'sRGB' | 'linearRGB' | 'auto' | '' {
    return this.native.colorInterpolation
  }

  /** Hit-test eligibility; bounding-box is unsupported. Writes use SetPointerEvents; invalid writes are ignored. */
  public get pointerEvents():
    | 'none'
    | 'auto'
    | 'visiblePainted'
    | 'visibleFill'
    | 'visibleStroke'
    | 'visible'
    | 'painted'
    | 'fill'
    | 'stroke'
    | 'all'
    | '' {
    return this.native.pointerEvents
  }

  /** Stroke endpoint shape. Writes use SetStrokeLinecap; invalid writes are ignored. */
  public get strokeLinecap(): 'butt' | 'round' | 'square' | '' {
    return this.native.strokeLinecap
  }

  /** Stroke corner shape; arcs and miter-clip are unsupported. Writes use SetStrokeLinejoin; invalid writes are ignored. */
  public get strokeLinejoin(): 'miter' | 'round' | 'bevel' | '' {
    return this.native.strokeLinejoin
  }

  /** Fill winding rule. Writes use SetFillRule; invalid writes are ignored. */
  public get fillRule(): 'nonzero' | 'evenodd' | '' {
    return this.native.fillRule
  }

  /** Winding rule for geometry inside a clipPath. Writes use SetClipRule; invalid writes are ignored. */
  public get clipRule(): 'nonzero' | 'evenodd' | '' {
    return this.native.clipRule
  }

  /** Paint order; markers tokens are accepted but markers are not rendered. Reads normalize to fill stroke or stroke fill. Writes use SetPaintOrder; invalid writes are ignored. */
  public get paintOrder():
    | 'normal'
    | 'fill'
    | 'stroke'
    | 'markers'
    | 'fill stroke'
    | 'fill markers'
    | 'stroke fill'
    | 'stroke markers'
    | 'markers fill'
    | 'markers stroke'
    | 'fill stroke markers'
    | 'fill markers stroke'
    | 'stroke fill markers'
    | 'stroke markers fill'
    | 'markers fill stroke'
    | 'markers stroke fill'
    | '' {
    return this.native.paintOrder
  }

  /** Viewport overflow; scroll reads as hidden and auto reads as visible. Empty after invalidation; invalid writes are ignored. */
  public get overflow(): 'visible' | 'hidden' | 'scroll' | 'auto' | '' {
    return this.native.overflow
  }

  /** Set the local script rotation/scale origin through the scalar setter. */
  public SetTransformOriginVector(origin: Vector2): boolean {
    return checkSdkReturn(
      this.native.SetTransformOrigin(origin.native),
      'SvgElement:SetTransformOrigin .emmylua/Svg.d.lua:78 #1',
      { kind: 'boolean' },
    )
  }

  /** Set the local script translation modifier through the scalar setter. */
  public SetTranslateVector(translate: Vector2): boolean {
    return checkSdkReturn(
      this.native.SetTranslate(translate.native),
      'SvgElement:SetTranslate .emmylua/Svg.d.lua:93 #1',
      { kind: 'boolean' },
    )
  }

  /**
   * Override fill with a CSS color, none, currentColor or url(#id) with an optional color/none fallback.
   * External paint servers are unsupported. Invalid input or handles return false without changes.
   */
  public SetFillText(value: string): boolean {
    return checkSdkReturn(
      this.native.SetFill(value),
      'SvgElement:SetFill .emmylua/Svg.d.lua:146 #1',
      { kind: 'boolean' },
    )
  }

  /** Override stroke with the same supported syntax as SetFill(String). */
  public SetStrokeText(value: string): boolean {
    return checkSdkReturn(
      this.native.SetStroke(value),
      'SvgElement:SetStroke .emmylua/Svg.d.lua:160 #1',
      { kind: 'boolean' },
    )
  }

  /** Override inherited currentColor with a supported CSS color; CSS-wide keywords are not accepted. */
  public SetColorText(value: string): boolean {
    return checkSdkReturn(
      this.native.SetColor(value),
      'SvgElement:SetColor .emmylua/Svg.d.lua:174 #1',
      { kind: 'boolean' },
    )
  }

  /** Override stop-color with a supported CSS color or currentColor; invalid values are rejected. */
  public SetStopColorText(value: string): boolean {
    return checkSdkReturn(
      this.native.SetStopColor(value),
      'SvgElement:SetStopColor .emmylua/Svg.d.lua:188 #1',
      { kind: 'boolean' },
    )
  }

  /**
   * Override inherited gradient interpolation with sRGB, linearRGB or auto (resolved to sRGB).
   * Return false for invalid input or handles; this does not enable other SVG interpolation effects.
   */
  public SetColorInterpolation(value: 'sRGB' | 'linearRGB' | 'auto'): boolean {
    return checkSdkReturn(
      this.native.SetColorInterpolation(value),
      'SvgElement:SetColorInterpolation .emmylua/Svg.d.lua:207 #1',
      { kind: 'boolean' },
    )
  }

  /** Return evaluated sRGB/linearRGB gradient interpolation; empty after invalidation. */
  public GetColorInterpolation(): 'sRGB' | 'linearRGB' | '' {
    return checkSdkReturn(
      this.native.GetColorInterpolation(),
      'SvgElement:GetColorInterpolation .emmylua/Svg.d.lua:211 #1',
      {
        kind: 'union',
        alternatives: [
          { kind: 'literal', literal: 'sRGB' },
          { kind: 'literal', literal: 'linearRGB' },
          { kind: 'literal', literal: '' },
        ],
      },
    )
  }

  /**
   * Hit-test eligibility; bounding-box is unsupported.
   * Override this instance; invalid input/handles return false without changes.
   */
  public SetPointerEvents(
    value:
      | 'none'
      | 'auto'
      | 'visiblePainted'
      | 'visibleFill'
      | 'visibleStroke'
      | 'visible'
      | 'painted'
      | 'fill'
      | 'stroke'
      | 'all',
  ): boolean {
    return checkSdkReturn(
      this.native.SetPointerEvents(value),
      'SvgElement:SetPointerEvents .emmylua/Svg.d.lua:248 #1',
      { kind: 'boolean' },
    )
  }

  /** Return the evaluated value; empty after invalidation. */
  public GetPointerEvents():
    | 'none'
    | 'auto'
    | 'visiblePainted'
    | 'visibleFill'
    | 'visibleStroke'
    | 'visible'
    | 'painted'
    | 'fill'
    | 'stroke'
    | 'all'
    | '' {
    return checkSdkReturn(
      this.native.GetPointerEvents(),
      'SvgElement:GetPointerEvents .emmylua/Svg.d.lua:252 #1',
      {
        kind: 'union',
        alternatives: [
          { kind: 'literal', literal: 'none' },
          { kind: 'literal', literal: 'auto' },
          { kind: 'literal', literal: 'visiblePainted' },
          { kind: 'literal', literal: 'visibleFill' },
          { kind: 'literal', literal: 'visibleStroke' },
          { kind: 'literal', literal: 'visible' },
          { kind: 'literal', literal: 'painted' },
          { kind: 'literal', literal: 'fill' },
          { kind: 'literal', literal: 'stroke' },
          { kind: 'literal', literal: 'all' },
          { kind: 'literal', literal: '' },
        ],
      },
    )
  }

  /**
   * Stroke endpoint shape.
   * Override this instance; invalid input/handles return false without changes.
   */
  public SetStrokeLinecap(value: 'butt' | 'round' | 'square'): boolean {
    return checkSdkReturn(
      this.native.SetStrokeLinecap(value),
      'SvgElement:SetStrokeLinecap .emmylua/Svg.d.lua:258 #1',
      { kind: 'boolean' },
    )
  }

  /** Return the evaluated value; empty after invalidation. */
  public GetStrokeLinecap(): 'butt' | 'round' | 'square' | '' {
    return checkSdkReturn(
      this.native.GetStrokeLinecap(),
      'SvgElement:GetStrokeLinecap .emmylua/Svg.d.lua:262 #1',
      {
        kind: 'union',
        alternatives: [
          { kind: 'literal', literal: 'butt' },
          { kind: 'literal', literal: 'round' },
          { kind: 'literal', literal: 'square' },
          { kind: 'literal', literal: '' },
        ],
      },
    )
  }

  /**
   * Stroke corner shape; arcs and miter-clip are unsupported.
   * Override this instance; invalid input/handles return false without changes.
   */
  public SetStrokeLinejoin(value: 'miter' | 'round' | 'bevel'): boolean {
    return checkSdkReturn(
      this.native.SetStrokeLinejoin(value),
      'SvgElement:SetStrokeLinejoin .emmylua/Svg.d.lua:268 #1',
      { kind: 'boolean' },
    )
  }

  /** Return the evaluated value; empty after invalidation. */
  public GetStrokeLinejoin(): 'miter' | 'round' | 'bevel' | '' {
    return checkSdkReturn(
      this.native.GetStrokeLinejoin(),
      'SvgElement:GetStrokeLinejoin .emmylua/Svg.d.lua:272 #1',
      {
        kind: 'union',
        alternatives: [
          { kind: 'literal', literal: 'miter' },
          { kind: 'literal', literal: 'round' },
          { kind: 'literal', literal: 'bevel' },
          { kind: 'literal', literal: '' },
        ],
      },
    )
  }

  /**
   * Fill winding rule.
   * Override this instance; invalid input/handles return false without changes.
   */
  public SetFillRule(value: 'nonzero' | 'evenodd'): boolean {
    return checkSdkReturn(
      this.native.SetFillRule(value),
      'SvgElement:SetFillRule .emmylua/Svg.d.lua:278 #1',
      { kind: 'boolean' },
    )
  }

  /** Return the evaluated value; empty after invalidation. */
  public GetFillRule(): 'nonzero' | 'evenodd' | '' {
    return checkSdkReturn(
      this.native.GetFillRule(),
      'SvgElement:GetFillRule .emmylua/Svg.d.lua:282 #1',
      {
        kind: 'union',
        alternatives: [
          { kind: 'literal', literal: 'nonzero' },
          { kind: 'literal', literal: 'evenodd' },
          { kind: 'literal', literal: '' },
        ],
      },
    )
  }

  /**
   * Winding rule for geometry inside a clipPath.
   * Override this instance; invalid input/handles return false without changes.
   */
  public SetClipRule(value: 'nonzero' | 'evenodd'): boolean {
    return checkSdkReturn(
      this.native.SetClipRule(value),
      'SvgElement:SetClipRule .emmylua/Svg.d.lua:288 #1',
      { kind: 'boolean' },
    )
  }

  /** Return the evaluated value; empty after invalidation. */
  public GetClipRule(): 'nonzero' | 'evenodd' | '' {
    return checkSdkReturn(
      this.native.GetClipRule(),
      'SvgElement:GetClipRule .emmylua/Svg.d.lua:292 #1',
      {
        kind: 'union',
        alternatives: [
          { kind: 'literal', literal: 'nonzero' },
          { kind: 'literal', literal: 'evenodd' },
          { kind: 'literal', literal: '' },
        ],
      },
    )
  }

  /**
   * Paint order; markers tokens are accepted but markers are not rendered. Reads normalize to fill stroke or stroke fill.
   * Override this instance; invalid input/handles return false without changes.
   */
  public SetPaintOrder(
    value:
      | 'normal'
      | 'fill'
      | 'stroke'
      | 'markers'
      | 'fill stroke'
      | 'fill markers'
      | 'stroke fill'
      | 'stroke markers'
      | 'markers fill'
      | 'markers stroke'
      | 'fill stroke markers'
      | 'fill markers stroke'
      | 'stroke fill markers'
      | 'stroke markers fill'
      | 'markers fill stroke'
      | 'markers stroke fill',
  ): boolean {
    return checkSdkReturn(
      this.native.SetPaintOrder(value),
      'SvgElement:SetPaintOrder .emmylua/Svg.d.lua:298 #1',
      { kind: 'boolean' },
    )
  }

  /** Return the evaluated value; empty after invalidation. */
  public GetPaintOrder(): 'fill stroke' | 'stroke fill' | '' {
    return checkSdkReturn(
      this.native.GetPaintOrder(),
      'SvgElement:GetPaintOrder .emmylua/Svg.d.lua:302 #1',
      {
        kind: 'union',
        alternatives: [
          { kind: 'literal', literal: 'fill stroke' },
          { kind: 'literal', literal: 'stroke fill' },
          { kind: 'literal', literal: '' },
        ],
      },
    )
  }

  /**
   * Override dashes with up to 256 finite nonnegative user-unit lengths; an empty array means none.
   * Odd lists repeat during stroking, and all-zero lists produce a solid stroke. Return false on failure.
   */
  public SetStrokeDasharrayByValues(values: ReadonlyArray<number>): boolean {
    return checkSdkReturn(
      this.native.SetStrokeDasharray(values),
      'SvgElement:SetStrokeDasharray .emmylua/Svg.d.lua:383 #1',
      { kind: 'boolean' },
    )
  }

  /**
   * Override viewport overflow; scroll clips like hidden and auto resolves to visible. No scrolling UI is created.
   * Invalid input/handles return false without changes; only viewport containers clip.
   */
  public SetOverflow(value: 'visible' | 'hidden' | 'scroll' | 'auto'): boolean {
    return checkSdkReturn(
      this.native.SetOverflow(value),
      'SvgElement:SetOverflow .emmylua/Svg.d.lua:393 #1',
      { kind: 'boolean' },
    )
  }

  /** Return evaluated visible/hidden overflow; empty after invalidation. */
  public GetOverflow(): 'visible' | 'hidden' | '' {
    return checkSdkReturn(
      this.native.GetOverflow(),
      'SvgElement:GetOverflow .emmylua/Svg.d.lua:397 #1',
      {
        kind: 'union',
        alternatives: [
          { kind: 'literal', literal: 'visible' },
          { kind: 'literal', literal: 'hidden' },
          { kind: 'literal', literal: '' },
        ],
      },
    )
  }

  /**
   * Remove one script override by its SVG property name, restoring authored/animated/inherited style.
   * Other overrides are retained; unsupported names or invalid handles return false.
   */
  public ClearStyleOverride(
    property:
      | 'fill'
      | 'stroke'
      | 'color'
      | 'opacity'
      | 'fill-opacity'
      | 'stroke-opacity'
      | 'stroke-width'
      | 'stroke-miterlimit'
      | 'stroke-dasharray'
      | 'stroke-dashoffset'
      | 'paint-order'
      | 'stroke-linecap'
      | 'stroke-linejoin'
      | 'fill-rule'
      | 'clip-rule'
      | 'visibility'
      | 'display'
      | 'clip-path'
      | 'pointer-events'
      | 'stop-color'
      | 'stop-opacity'
      | 'overflow'
      | 'color-interpolation',
  ): boolean {
    return checkSdkReturn(
      this.native.ClearStyleOverride(property),
      'SvgElement:ClearStyleOverride .emmylua/Svg.d.lua:403 #1',
      { kind: 'boolean' },
    )
  }
  /** Override stroke width with finite nonnegative SVG user units; return false without changes on failure. */
  public SetStrokeWidthNumber(value: number): boolean {
    return checkSdkReturn(
      this.native.SetStrokeWidth(value),
      'SvgElement:SetStrokeWidth .emmylua/Svg.d.lua:353 #1',
      { kind: 'boolean' },
    )
  }

  /** Override dash offset with finite SVG user units, including negative values; return false on failure. */
  public SetStrokeDashoffsetNumber(value: number): boolean {
    return checkSdkReturn(
      this.native.SetStrokeDashoffset(value),
      'SvgElement:SetStrokeDashoffset .emmylua/Svg.d.lua:367 #1',
      { kind: 'boolean' },
    )
  }
}
/** 以 SvgElementInstance 访问 SvgElement 的属性和实例方法。 */
export type SvgElement = SvgElementInstance

/**
 * Svg instance，继承自 Object。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class SvgInstanceInstance {
  /** @internal */
  public readonly native: Raw.SvgInstance
  private constructor(value: Raw.SvgInstance) {
    this.native = value
  }
  /** @internal */
  public static wrap(value: Raw.SvgInstance): SvgInstanceInstance {
    return new SvgInstanceInstance(value)
  }
  /** Non-wrapped time in seconds; writes use SetCurrentTime without changing playback state. */
  public get currentTime(): number {
    return this.native.currentTime
  }
  /** Set current time for SvgInstance. Non-wrapped time in seconds; writes use SetCurrentTime without changing playback state. */
  public set currentTime(value: number) {
    this.native.currentTime = value
  }
  /** Nonnegative timeline multiplier; writes use SetPlaybackRate. */
  public get playbackRate(): number {
    return this.native.playbackRate
  }
  /** Set playback rate for SvgInstance. Nonnegative timeline multiplier; writes use SetPlaybackRate. */
  public set playbackRate(value: number) {
    this.native.playbackRate = value
  }
  /** Whether timeline advancement is paused; use PauseAnimations/UnpauseAnimations to change it. */
  public get animationsPaused(): boolean {
    return this.native.animationsPaused
  }
  /** Whether a document is loaded. */
  public get loaded(): boolean {
    return this.native.loaded
  }
  /** Most recent load or rendering error. */
  public get error(): string {
    return this.native.error
  }
  /** Root viewport width in SVG logical units. */
  public get width(): number {
    return this.native.width
  }
  /** Root viewport height in SVG logical units. */
  public get height(): number {
    return this.native.height
  }
  /** Load a .svg resource; failure preserves the previous document and node handles. */
  public Load(path: string): boolean {
    return checkSdkReturn(this.native.Load(path), 'SvgInstance:Load .emmylua/Svg.d.lua:446 #1', {
      kind: 'boolean',
    })
  }
  /** Unload and invalidate all existing node handles. */
  public Unload(): void {
    const [result] = this.native.Unload()
    checkSdkReturn(result, 'SvgInstance:Unload .emmylua/Svg.d.lua:450 #1', {
      kind: 'nil',
    })
  }
  /** Advance the playing clock by nonnegative seconds. */
  public Update(dt: number): void {
    const [result] = this.native.Update(dt)
    checkSdkReturn(result, 'SvgInstance:Update .emmylua/Svg.d.lua:455 #1', {
      kind: 'nil',
    })
  }
  /** Evaluate an absolute nonnegative time without changing playback state. */
  public SetCurrentTime(seconds: number): boolean {
    return checkSdkReturn(
      this.native.SetCurrentTime(seconds),
      'SvgInstance:SetCurrentTime .emmylua/Svg.d.lua:460 #1',
      { kind: 'boolean' },
    )
  }
  /** Resume Update-driven playback. */
  public UnpauseAnimations(): void {
    const [result] = this.native.UnpauseAnimations()
    checkSdkReturn(result, 'SvgInstance:UnpauseAnimations .emmylua/Svg.d.lua:464 #1', {
      kind: 'nil',
    })
  }
  /** PauseAnimations clock advancement. */
  public PauseAnimations(): void {
    const [result] = this.native.PauseAnimations()
    checkSdkReturn(result, 'SvgInstance:PauseAnimations .emmylua/Svg.d.lua:468 #1', { kind: 'nil' })
  }
  /** Set a finite nonnegative playback multiplier. */
  public SetPlaybackRate(speed: number): boolean {
    return checkSdkReturn(
      this.native.SetPlaybackRate(speed),
      'SvgInstance:SetPlaybackRate .emmylua/Svg.d.lua:473 #1',
      { kind: 'boolean' },
    )
  }
  /** Return the nonnegative timeline multiplier. */
  public GetPlaybackRate(): number {
    return checkSdkReturn(
      this.native.GetPlaybackRate(),
      'SvgInstance:GetPlaybackRate .emmylua/Svg.d.lua:477 #1',
      { kind: 'number' },
    )
  }
  /** Return the unwrapped time in seconds. */
  public GetCurrentTime(): number {
    return checkSdkReturn(
      this.native.GetCurrentTime(),
      'SvgInstance:GetCurrentTime .emmylua/Svg.d.lua:481 #1',
      { kind: 'number' },
    )
  }
  /** Return whether timeline advancement is paused. */
  public AnimationsPaused(): boolean {
    return checkSdkReturn(
      this.native.AnimationsPaused(),
      'SvgInstance:AnimationsPaused .emmylua/Svg.d.lua:485 #1',
      { kind: 'boolean' },
    )
  }
  /** Return whether a document is loaded. */
  public IsLoaded(): boolean {
    return checkSdkReturn(
      this.native.IsLoaded(),
      'SvgInstance:IsLoaded .emmylua/Svg.d.lua:489 #1',
      { kind: 'boolean' },
    )
  }
  /** Return the most recent error. */
  public GetError(): string {
    return checkSdkReturn(
      this.native.GetError(),
      'SvgInstance:GetError .emmylua/Svg.d.lua:493 #1',
      { kind: 'string' },
    )
  }
  /** Return the SVG viewport width. */
  public GetWidth(): number {
    return checkSdkReturn(
      this.native.GetWidth(),
      'SvgInstance:GetWidth .emmylua/Svg.d.lua:497 #1',
      { kind: 'number' },
    )
  }
  /** Return the SVG viewport height. */
  public GetHeight(): number {
    return checkSdkReturn(
      this.native.GetHeight(),
      'SvgInstance:GetHeight .emmylua/Svg.d.lua:501 #1',
      { kind: 'number' },
    )
  }
  /** Find an instance node by SVG id. */
  public GetElementById(id: string): SvgElement {
    return SvgElementInstance.wrap(
      checkSdkReturn(
        this.native.GetElementById(id),
        'SvgInstance:GetElementById .emmylua/Svg.d.lua:506 #1',
        { kind: 'SvgElement', classes: ['SvgElement'] },
      ),
    )
  }
  /**
   * Pick in SVG viewport coordinates; tolerance is in viewport units and should account for display scale.
   * Return the first ElementsFromPoint result, including an eligible root SVG in blank space, or Lua nil.
   * The viewport's right and bottom edges are excluded.
   * Hits inside a use instance return its outermost use host in the loaded document.
   * pointer-events="bounding-box" is unsupported; that declaration is ignored.
   * 封装要求返回有效对象，原生返回空值时会触发 SDK 返回值检查。
   */
  public ElementFromPoint(x: number, y: number, ...options: [tolerance?: number]): SvgElement {
    return SvgElementInstance.wrap(
      checkSdkReturn(
        this.native.ElementFromPoint(x, y, ...options),
        'SvgInstance:ElementFromPoint .emmylua/Svg.d.lua:517 #1',
        { kind: 'SvgElement', classes: ['SvgElement'] },
      ),
    )
  }
  /**
   * Return all eligible elements, topmost first and without duplicates, using ElementFromPoint's content hit rules.
   * The root SVG viewport is included last, even in blank space, subject to display, visibility, pointer-events and clipping.
   * The viewport's right and bottom edges are excluded. pointer-events="bounding-box" is unsupported and ignored.
   * Each use instance contributes its outermost use host once, rather than its shadow-tree descendants.
   * Coordinates are in SVG viewport units; tolerance defaults to 0.1. No prior draw is required.
   * Return an empty array for no hits, an unloaded instance or invalid coordinates/tolerance.
   */
  public ElementsFromPoint(
    x: number,
    y: number,
    ...options: [tolerance?: number]
  ): ReadonlyArray<SvgElement> {
    return checkSdkReturn(
      this.native.ElementsFromPoint(x, y, ...options),
      'SvgInstance:ElementsFromPoint .emmylua/Svg.d.lua:529 #1',
      { kind: 'array', element: { kind: 'SvgElement', classes: ['SvgElement'] } },
    ).map((v) => SvgElementInstance.wrap(v))
  }
}
/** 以 SvgInstanceInstance 访问 SvgInstance 的属性和实例方法。 */
export type SvgInstance = SvgInstanceInstance

/**
 * 描述骨骼层级、绑定姿势和关联节点。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class BoneInstance {
  /** @internal */
  public readonly native: Raw.Bone
  private constructor(value: Raw.Bone) {
    this.native = value
  }
  /** @internal */
  public static wrap(value: Raw.Bone): BoneInstance {
    return new BoneInstance(value)
  }
  /** 对象名称。 */
  public get name(): string {
    return this.native.name
  }
  /** The Bone parent index. */
  public get parentIndex(): number {
    return this.native.parentIndex
  }
  /** The Bone initial position. */
  public get initialPosition(): Vector3 {
    return Vector3Instance.wrap(this.native.initialPosition)
  }
  /** The Bone initial rotation. */
  public get initialRotation(): Quaternion {
    return QuaternionInstance.wrap(this.native.initialRotation)
  }
  /** The Bone initial scale. */
  public get initialScale(): Vector3 {
    return Vector3Instance.wrap(this.native.initialScale)
  }
  /** The Bone offset matrix. */
  public get offsetMatrix(): Matrix3x4 {
    return Matrix3x4Instance.wrap(this.native.offsetMatrix)
  }
  /** 是否使用动画。 */
  public get animated(): boolean {
    return this.native.animated
  }
  /** unsigned char */
  public get collisionMask(): number {
    return this.native.collisionMask
  }
  /** 半径。 */
  public get radius(): number {
    return this.native.radius
  }
  /** The Bone bounding box. */
  public get boundingBox(): BoundingBox {
    return BoundingBoxInstance.wrap(this.native.boundingBox)
  }
  /** Return Bone final world transform. */
  public GetFinalWorldTransform(): Matrix3x4 {
    return Matrix3x4Instance.wrap(
      checkSdkReturn(
        this.native.GetFinalWorldTransform(),
        'Bone:GetFinalWorldTransform .emmylua/Skeleton.d.lua:24 #1',
        { kind: 'Matrix3x4', classes: ['Matrix3x4'] },
      ),
    )
  }
  /** 创建使用默认参数的 Bone。 */
  public static new(): Bone {
    return BoneInstance.wrap(
      checkSdkReturn(Raw.Bone.new(), 'Bone.new .emmylua/Skeleton.d.lua:21 #1', {
        kind: 'Bone',
        classes: ['Bone'],
      }),
    )
  }
  /** 名称的哈希值。 */
  public get nameHash(): StringHash {
    const hash = this.native.nameHash
    return typeof hash === 'string' ? StringHash(hash) : StringHashInstance.wrap(hash)
  }
}
/** 描述骨骼层级、绑定姿势和关联节点。 */
export type Bone = BoneInstance
/** 创建使用默认参数的 Bone。 */
export function Bone(): Bone {
  return BoneInstance.wrap(
    checkSdkReturn(Raw.Bone(), 'Bone .emmylua/Skeleton.d.lua:6 #1', {
      kind: 'Bone',
      classes: ['Bone'],
    }),
  )
}

/**
 * 管理模型的骨骼层级并按名称或索引查找骨骼。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class SkeletonInstance {
  /** @internal */
  public readonly native: Raw.Skeleton
  private constructor(value: Raw.Skeleton) {
    this.native = value
  }
  /** @internal */
  public static wrap(value: Raw.Skeleton): SkeletonInstance {
    return new SkeletonInstance(value)
  }
  /** The Skeleton number of bones. */
  public get numBones(): number {
    return this.native.numBones
  }
  /** The Skeleton root bone. */
  public get rootBone(): Bone {
    return BoneInstance.wrap(this.native.rootBone)
  }
  /** Return Skeleton number of bones. */
  public GetNumBones(): number {
    return checkSdkReturn(
      this.native.GetNumBones(),
      'Skeleton:GetNumBones .emmylua/Skeleton.d.lua:46 #1',
      { kind: 'integer' },
    )
  }
  /** Return Skeleton root bone. */
  public GetRootBone(): Bone {
    return BoneInstance.wrap(
      checkSdkReturn(
        this.native.GetRootBone(),
        'Skeleton:GetRootBone .emmylua/Skeleton.d.lua:49 #1',
        { kind: 'Bone', classes: ['Bone'] },
      ),
    )
  }
  /** Return Skeleton bone. */
  public GetBone(name: string): Bone {
    return BoneInstance.wrap(
      checkSdkReturn(this.native.GetBone(name), 'Skeleton:GetBone .emmylua/Skeleton.d.lua:53 #1', {
        kind: 'Bone',
        classes: ['Bone'],
      }),
    )
  }
  /** Return Skeleton bone index. */
  public GetBoneIndex(boneName: string): number {
    return checkSdkReturn(
      this.native.GetBoneIndex(boneName),
      'Skeleton:GetBoneIndex .emmylua/Skeleton.d.lua:61 #1',
      { kind: 'integer' },
    )
  }
  /** Return Skeleton bone parent. */
  public GetBoneParent(bone: Bone): Bone {
    return BoneInstance.wrap(
      checkSdkReturn(
        this.native.GetBoneParent(bone.native),
        'Skeleton:GetBoneParent .emmylua/Skeleton.d.lua:69 #1',
        { kind: 'Bone', classes: ['Bone'] },
      ),
    )
  }
  /** 创建使用默认参数的 Skeleton。 */
  public static new(): Skeleton {
    return SkeletonInstance.wrap(
      checkSdkReturn(Raw.Skeleton.new(), 'Skeleton.new .emmylua/Skeleton.d.lua:34 #1', {
        kind: 'Skeleton',
        classes: ['Skeleton'],
      }),
    )
  }
  /** Return Skeleton bone by index. */
  public GetBoneByIndex(index: number): Bone {
    return BoneInstance.wrap(
      checkSdkReturn(this.native.GetBone(index), 'Skeleton:GetBone .emmylua/Skeleton.d.lua:57 #1', {
        kind: 'Bone',
        classes: ['Bone'],
      }),
    )
  }
  /** Return Skeleton bone index by bone. */
  public GetBoneIndexByBone(bone: Bone): number {
    return checkSdkReturn(
      this.native.GetBoneIndex(bone.native),
      'Skeleton:GetBoneIndex .emmylua/Skeleton.d.lua:65 #1',
      { kind: 'integer' },
    )
  }
  /**
   * Build a skeleton in one call, for example to pass to ProceduralGeometry:ToModel(): one entry per bone, parents
   * before their children, each { name, parent = name of an earlier entry (none for a root bone), position,
   * rotation, scale } with the initial transform relative to the parent (defaults: origin, no rotation, scale 1).
   * Bone indices follow the list from 0. Names must be non-empty and unique; a bad entry or an unknown key raises
   * an error naming the entry. Lua cannot add bones to a skeleton afterwards.
   */
  public FromBones(bones: ReadonlyArray<BoneDefinition>): Skeleton {
    return SkeletonInstance.wrap(
      checkSdkReturn(
        this.native.FromBones(bones.map((bone) => bone.native)),
        'Skeleton:FromBones .emmylua/Skeleton.d.lua:43 #1',
        { kind: 'Skeleton', classes: ['Skeleton'] },
      ),
    )
  }
}
/** 管理模型的骨骼层级并按名称或索引查找骨骼。 */
export type Skeleton = SkeletonInstance
/** 创建使用默认参数的 Skeleton。 */
export function Skeleton(): Skeleton {
  return SkeletonInstance.wrap(
    checkSdkReturn(Raw.Skeleton(), 'Skeleton .emmylua/Skeleton.d.lua:29 #1', {
      kind: 'Skeleton',
      classes: ['Skeleton'],
    }),
  )
}

/**
 * 通过一组控制点进行插值的曲线。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class SplineInstance {
  /** @internal */
  public readonly native: Raw.Spline
  private constructor(value: Raw.Spline) {
    this.native = value
  }
  /** @internal */
  public static wrap(value: Raw.Spline): SplineInstance {
    return new SplineInstance(value)
  }
  /** The Spline interpolation mode. */
  public get interpolationMode(): number {
    return this.native.interpolationMode
  }
  /** Return Spline point. */
  public GetPoint(f: number): Variant {
    return VariantInstance.wrap(
      checkSdkReturn(this.native.GetPoint(f), 'Spline:GetPoint .emmylua/Spline.d.lua:33 #1', {
        kind: 'Variant',
        classes: ['Variant'],
      }),
    )
  }
  /** Return Spline knot. */
  public GetKnot(index: number): Variant {
    return VariantInstance.wrap(
      checkSdkReturn(this.native.GetKnot(index), 'Spline:GetKnot .emmylua/Spline.d.lua:37 #1', {
        kind: 'Variant',
        classes: ['Variant'],
      }),
    )
  }
  /** Remove Spline knot. */
  public RemoveKnot(): void {
    const [result] = this.native.RemoveKnot()
    checkSdkReturn(result, 'Spline:RemoveKnot .emmylua/Spline.d.lua:54 #1', {
      kind: 'nil',
    })
  }
  /** 清空当前内容。 */
  public Clear(): void {
    const [result] = this.native.Clear()
    checkSdkReturn(result, 'Spline:Clear .emmylua/Spline.d.lua:61 #1', { kind: 'nil' })
  }

  /** 用 mode 创建 Spline。 */
  public static new(...args: [mode: number]): Spline
  /** 从已有的 Spline 创建副本。 */
  public static new(...args: [rhs: Spline]): Spline
  /** 创建使用默认参数的 Spline。 */
  public static new(...args: []): Spline
  public static new(...values: [mode: number] | [rhs: Spline] | []): Spline {
    switch (values.length) {
      case 0: {
        return SplineInstance.wrap(
          checkSdkReturn(Raw.Spline.new(), 'Spline.new .emmylua/Spline.d.lua:29 #1', {
            kind: 'Spline',
            classes: ['Spline'],
          }),
        )
      }
      case 1: {
        const [arg0] = values
        if (typeof arg0 === 'number')
          return SplineInstance.wrap(
            checkSdkReturn(Raw.Spline.new(arg0), 'Spline.new .emmylua/Spline.d.lua:25 #1', {
              kind: 'Spline',
              classes: ['Spline'],
            }),
          )
        return SplineInstance.wrap(
          checkSdkReturn(Raw.Spline.new(arg0.native), 'Spline.new .emmylua/Spline.d.lua:27 #1', {
            kind: 'Spline',
            classes: ['Spline'],
          }),
        )
      }
    }
  }
  /** Set Spline knot. */
  public SetKnot(knot: Variant, param1: number): void {
    const [result] = this.native.SetKnot(knot.native, param1)
    checkSdkReturn(result, 'Spline:SetKnot .emmylua/Spline.d.lua:42 #1', { kind: 'nil' })
  }

  /** Add Spline knot. */
  public AddKnot(knot: Variant): void {
    const [result] = this.native.AddKnot(knot.native)
    checkSdkReturn(result, 'Spline:AddKnot .emmylua/Spline.d.lua:46 #1', {
      kind: 'nil',
    })
  }

  /** Add Spline knot by index. */
  public AddKnotByIndex(knot: Variant, index: number): void {
    const [result] = this.native.AddKnot(knot.native, index)
    checkSdkReturn(result, 'Spline:AddKnot .emmylua/Spline.d.lua:51 #1', { kind: 'nil' })
  }

  /** Remove Spline knot by index. */
  public RemoveKnotByIndex(index: number): void {
    const [result] = this.native.RemoveKnot(index)
    checkSdkReturn(result, 'Spline:RemoveKnot .emmylua/Spline.d.lua:58 #1', {
      kind: 'nil',
    })
  }
}
/** 通过一组控制点进行插值的曲线。 */
export type Spline = SplineInstance

/** 用 mode 创建 Spline。 */
export function Spline(...args: [mode: number]): Spline
/** 从已有的 Spline 创建副本。 */
export function Spline(...args: [rhs: Spline]): Spline
/** 创建使用默认参数的 Spline。 */
export function Spline(...args: []): Spline
export function Spline(...values: [mode: number] | [rhs: Spline] | []): Spline {
  switch (values.length) {
    case 0: {
      return SplineInstance.wrap(
        checkSdkReturn(Raw.Spline(), 'Spline .emmylua/Spline.d.lua:20 #1', {
          kind: 'Spline',
          classes: ['Spline'],
        }),
      )
    }
    case 1: {
      const [arg0] = values
      if (typeof arg0 === 'number')
        return SplineInstance.wrap(
          checkSdkReturn(Raw.Spline(arg0), 'Spline .emmylua/Spline.d.lua:18 #1', {
            kind: 'Spline',
            classes: ['Spline'],
          }),
        )
      return SplineInstance.wrap(
        checkSdkReturn(Raw.Spline(arg0.native), 'Spline .emmylua/Spline.d.lua:19 #1', {
          kind: 'Spline',
          classes: ['Spline'],
        }),
      )
    }
  }
}

/** Set global var. */
export function SetGlobalVar(key: string, value: Variant): void {
  const [result] = Raw.SetGlobalVar(key, value.native satisfies Raw.VariantGeneric)
  checkSdkReturn(result, 'SetGlobalVar .emmylua/LuaScript.d.lua:590 #1', { kind: 'nil' })
}
/** Return global var. */
export function GetGlobalVar(key: string): Variant {
  return VariantInstance.wrap(
    checkSdkReturn(Raw.GetGlobalVar(key), 'GetGlobalVar .emmylua/LuaScript.d.lua:594 #1', {
      kind: 'Variant',
      classes: ['Variant'],
    }),
  )
}
/** Return global vars. */
export function GetGlobalVars(): VariantMap {
  return VariantMapInstance.wrap(
    checkSdkReturn(Raw.GetGlobalVars(), 'GetGlobalVars .emmylua/LuaScript.d.lua:597 #1', {
      kind: 'VariantMap',
      classes: ['VariantMap'],
    }),
  )
}

/**
 * Audio level，用于访问引擎资源数据。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class AudioLevel {
  /** @internal */
  public readonly native: number | Raw.AudioBuffer
  private constructor(value: number | Raw.AudioBuffer) {
    this.native = value
  }
  /** 用固定数值作为整个时段的电平。 */
  public static constant(value: number): AudioLevel {
    return new AudioLevel(value)
  }
  /** 使用一组采样值描述随时间变化的电平。 */
  public static samples(value: AudioBuffer): AudioLevel {
    return new AudioLevel(value.native)
  }
}

/**
 * Grain options，用于访问引擎资源数据。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class GrainOptions {
  /** @internal */
  public readonly native: NonNullable<Parameters<Raw.AudioBuffer['AddGrains']>[2]> = {}
  /** Set GrainOptions from. */
  public setFrom(value: number): this {
    this.native.from = value
    return this
  }
  /** Set GrainOptions to. */
  public setTo(value: number): this {
    this.native.to = value
    return this
  }
  /** Set GrainOptions fall. */
  public setFall(value: number): this {
    this.native.fall = value
    return this
  }
  /** Set GrainOptions minimum length. */
  public setMinLength(value: number): this {
    this.native.minLength = value
    return this
  }
  /** Set GrainOptions maximum length. */
  public setMaxLength(value: number): this {
    this.native.maxLength = value
    return this
  }
  /** Set GrainOptions minimum gain. */
  public setMinGain(value: number): this {
    this.native.minGain = value
    return this
  }
  /** Set GrainOptions maximum gain. */
  public setMaxGain(value: number): this {
    this.native.maxGain = value
    return this
  }
  /** Set GrainOptions gain curve. */
  public setGainCurve(value: number): this {
    this.native.gainCurve = value
    return this
  }
  /** Set GrainOptions gain decay. */
  public setGainDecay(value: number): this {
    this.native.gainDecay = value
    return this
  }
  /** Set GrainOptions decay. */
  public setDecay(value: number): this {
    this.native.decay = value
    return this
  }
  /** Set GrainOptions wrap. */
  public setWrap(value: boolean): this {
    this.native.wrap = value
    return this
  }
}

/**
 * Filter options，用于访问引擎资源数据。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class FilterOptions {
  /** @internal */
  public readonly native: NonNullable<Parameters<Raw.AudioBuffer['Biquad']>[3]> = {}
  /** Set FilterOptions interval. */
  public setInterval(value: number): this {
    this.native.interval = value
    return this
  }
  /** Set FilterOptions passes. */
  public setPasses(value: number): this {
    this.native.passes = value
    return this
  }
}

/**
 * Pole options，用于访问引擎资源数据。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class PoleOptions {
  /** @internal */
  public readonly native: NonNullable<Parameters<Raw.AudioBuffer['OnePole']>[1]> = {}
  /** Set PoleOptions interval. */
  public setInterval(value: number): this {
    this.native.interval = value
    return this
  }
  /** Set PoleOptions initial. */
  public setInitial(value: number): this {
    this.native.initial = value
    return this
  }
}

/**
 * Open package file.
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export function OpenPackageFile(container: PackageFile, fileName: string): File {
  return FileInstance.wrap(
    checkSdkReturn(Raw.File(container.native, fileName), 'File .emmylua/File.d.lua:17 #1', {
      kind: 'File',
      classes: ['File'],
    }),
  )
}

/**
 * Empty file.
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export function EmptyFile(): File {
  return FileInstance.wrap(
    checkSdkReturn(Raw.File(), 'File .emmylua/File.d.lua:18 #1', {
      kind: 'File',
      classes: ['File'],
    }),
  )
}

/**
 * Resource ref for type using type.
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export function ResourceRefForType(type: string): ResourceRef {
  return ResourceRefInstance.wrap(
    checkSdkReturn(Raw.ResourceRef(type), 'ResourceRef .emmylua/Variant.d.lua:72 #1', {
      kind: 'ResourceRef',
      classes: ['ResourceRef'],
    }),
  )
}

/**
 * Resource ref list for type using type.
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export function ResourceRefListForType(type: string): ResourceRefList {
  return ResourceRefListInstance.wrap(
    checkSdkReturn(Raw.ResourceRefList(type), 'ResourceRefList .emmylua/Variant.d.lua:95 #1', {
      kind: 'ResourceRefList',
      classes: ['ResourceRefList'],
    }),
  )
}

/**
 * Named resource ref using type, name.
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export function NamedResourceRef(type: string, name: string): ResourceRef {
  return ResourceRefInstance.wrap(
    checkSdkReturn(Raw.ResourceRef(type, name), 'ResourceRef .emmylua/Variant.d.lua:74 #1', {
      kind: 'ResourceRef',
      classes: ['ResourceRef'],
    }),
  )
}
/** Named resource ref by hash using type, name. */
export function NamedResourceRefByHash(type: StringHash, name: string): ResourceRef {
  return ResourceRefInstance.wrap(
    checkSdkReturn(Raw.ResourceRef(type.native, name), 'ResourceRef .emmylua/Variant.d.lua:73 #1', {
      kind: 'ResourceRef',
      classes: ['ResourceRef'],
    }),
  )
}

/**
 * Copy resource ref.
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export function CopyResourceRef(other: ResourceRef): ResourceRef {
  return ResourceRefInstance.wrap(
    checkSdkReturn(Raw.ResourceRef(other.native), 'ResourceRef .emmylua/Variant.d.lua:75 #1', {
      kind: 'ResourceRef',
      classes: ['ResourceRef'],
    }),
  )
}

/**
 * 构建骨架时使用的单根骨骼定义，支持链式指定父级和局部变换。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class BoneDefinition {
  /** @internal */
  public readonly native: Parameters<Raw.Skeleton['FromBones']>[0][number]
  /** 以骨骼名创建定义，供 Skeleton.FromBones 构建骨架。 */
  public constructor(name: string) {
    this.native = { name }
  }
  /** 指定父骨骼的名称。 */
  public parent(name: string): this {
    this.native.parent = name
    return this
  }
  /** 设置相对父骨骼的局部位置。 */
  public position(value: Vector3): this {
    this.native.position = value.native
    return this
  }
  /** 设置相对父骨骼的局部旋转。 */
  public rotation(value: Quaternion): this {
    this.native.rotation = value.native
    return this
  }
  /** 设置相对父骨骼的局部缩放。 */
  public scale(value: Vector3): this {
    this.native.scale = value.native
    return this
  }
}
