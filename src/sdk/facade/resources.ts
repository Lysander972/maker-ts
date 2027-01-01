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
  public get mode(): number {
    return this.native.mode
  }
  public get open(): boolean {
    return this.native.open
  }
  public get packaged(): boolean {
    return this.native.packaged
  }
  public get name(): string {
    return this.native.name
  }
  public set name(value: string) {
    this.native.name = value
  }
  public get checksum(): number {
    return this.native.checksum
  }
  public get position(): number {
    return this.native.position
  }
  public get size(): number {
    return this.native.size
  }
  public get eof(): boolean {
    return this.native.eof
  }
  public Open(fileName: string, ...options: [mode?: number]): boolean {
    return checkSdkReturn(
      this.native.Open(fileName, ...options),
      'File:Open .emmylua/File.d.lua:38 #1',
      { kind: 'boolean' },
    )
  }
  public Close(): void {
    const [result] = this.native.Close()
    checkSdkReturn(result, 'File:Close .emmylua/File.d.lua:46 #1', { kind: 'nil' })
  }
  public Dispose(): void {
    const [result] = this.native.Dispose()
    checkSdkReturn(result, 'File:Dispose .emmylua/File.d.lua:51 #1', { kind: 'nil' })
  }
  public Flush(): void {
    const [result] = this.native.Flush()
    checkSdkReturn(result, 'File:Flush .emmylua/File.d.lua:54 #1', { kind: 'nil' })
  }
  public SetName(name: string): void {
    const [result] = this.native.SetName(name)
    checkSdkReturn(result, 'File:SetName .emmylua/File.d.lua:58 #1', {
      kind: 'nil',
    })
  }
  public GetMode(): number {
    return checkSdkReturn(this.native.GetMode(), 'File:GetMode .emmylua/File.d.lua:61 #1', {
      kind: 'integer',
    })
  }
  public IsOpen(): boolean {
    return checkSdkReturn(this.native.IsOpen(), 'File:IsOpen .emmylua/File.d.lua:64 #1', {
      kind: 'boolean',
    })
  }
  public IsPackaged(): boolean {
    return checkSdkReturn(this.native.IsPackaged(), 'File:IsPackaged .emmylua/File.d.lua:70 #1', {
      kind: 'boolean',
    })
  }
  public Read(size: number): VectorBuffer {
    return VectorBufferInstance.wrap(
      checkSdkReturn(this.native.Read(size), 'File:Read .emmylua/File.d.lua:74 #1', {
        kind: 'VectorBuffer',
        classes: ['VectorBuffer'],
      }),
    )
  }
  public Seek(position: number): number {
    return checkSdkReturn(this.native.Seek(position), 'File:Seek .emmylua/File.d.lua:78 #1', {
      kind: 'integer',
    })
  }
  public SeekRelative(delta: number): number {
    return checkSdkReturn(
      this.native.SeekRelative(delta),
      'File:SeekRelative .emmylua/File.d.lua:82 #1',
      { kind: 'integer' },
    )
  }
  public GetName(): string {
    return checkSdkReturn(this.native.GetName(), 'File:GetName .emmylua/File.d.lua:85 #1', {
      kind: 'string',
    })
  }
  public GetChecksum(): number {
    return checkSdkReturn(this.native.GetChecksum(), 'File:GetChecksum .emmylua/File.d.lua:88 #1', {
      kind: 'integer',
    })
  }
  public GetPosition(): number {
    return checkSdkReturn(this.native.GetPosition(), 'File:GetPosition .emmylua/File.d.lua:91 #1', {
      kind: 'integer',
    })
  }
  public Tell(): number {
    return checkSdkReturn(this.native.Tell(), 'File:Tell .emmylua/File.d.lua:94 #1', {
      kind: 'integer',
    })
  }
  public GetSize(): number {
    return checkSdkReturn(this.native.GetSize(), 'File:GetSize .emmylua/File.d.lua:97 #1', {
      kind: 'integer',
    })
  }
  public IsEof(): boolean {
    return checkSdkReturn(this.native.IsEof(), 'File:IsEof .emmylua/File.d.lua:100 #1', {
      kind: 'boolean',
    })
  }
  public ReadInt(): number {
    return checkSdkReturn(this.native.ReadInt(), 'File:ReadInt .emmylua/File.d.lua:103 #1', {
      kind: 'integer',
    })
  }
  public ReadInt64(): number {
    return checkSdkReturn(this.native.ReadInt64(), 'File:ReadInt64 .emmylua/File.d.lua:106 #1', {
      kind: 'integer',
    })
  }
  public ReadShort(): number {
    return checkSdkReturn(this.native.ReadShort(), 'File:ReadShort .emmylua/File.d.lua:109 #1', {
      kind: 'integer',
    })
  }
  public ReadByte(): number {
    return checkSdkReturn(this.native.ReadByte(), 'File:ReadByte .emmylua/File.d.lua:112 #1', {
      kind: 'integer',
    })
  }
  public ReadUInt(): number {
    return checkSdkReturn(this.native.ReadUInt(), 'File:ReadUInt .emmylua/File.d.lua:115 #1', {
      kind: 'integer',
    })
  }
  public ReadUInt64(): number {
    return checkSdkReturn(this.native.ReadUInt64(), 'File:ReadUInt64 .emmylua/File.d.lua:118 #1', {
      kind: 'integer',
    })
  }
  public ReadUShort(): number {
    return checkSdkReturn(this.native.ReadUShort(), 'File:ReadUShort .emmylua/File.d.lua:121 #1', {
      kind: 'integer',
    })
  }
  public ReadUByte(): number {
    return checkSdkReturn(this.native.ReadUByte(), 'File:ReadUByte .emmylua/File.d.lua:124 #1', {
      kind: 'number',
    })
  }
  public ReadBool(): boolean {
    return checkSdkReturn(this.native.ReadBool(), 'File:ReadBool .emmylua/File.d.lua:127 #1', {
      kind: 'boolean',
    })
  }
  public ReadFloat(): number {
    return checkSdkReturn(this.native.ReadFloat(), 'File:ReadFloat .emmylua/File.d.lua:130 #1', {
      kind: 'number',
    })
  }
  public ReadDouble(): number {
    return checkSdkReturn(this.native.ReadDouble(), 'File:ReadDouble .emmylua/File.d.lua:133 #1', {
      kind: 'number',
    })
  }
  public ReadIntRect(): IntRect {
    return IntRectInstance.wrap(
      checkSdkReturn(this.native.ReadIntRect(), 'File:ReadIntRect .emmylua/File.d.lua:136 #1', {
        kind: 'IntRect',
        classes: ['IntRect'],
      }),
    )
  }
  public ReadIntVector2(): IntVector2 {
    return IntVector2Instance.wrap(
      checkSdkReturn(
        this.native.ReadIntVector2(),
        'File:ReadIntVector2 .emmylua/File.d.lua:139 #1',
        { kind: 'IntVector2', classes: ['IntVector2'] },
      ),
    )
  }
  public ReadIntVector3(): IntVector3 {
    return IntVector3Instance.wrap(
      checkSdkReturn(
        this.native.ReadIntVector3(),
        'File:ReadIntVector3 .emmylua/File.d.lua:142 #1',
        { kind: 'IntVector3', classes: ['IntVector3'] },
      ),
    )
  }
  public ReadRect(): Rect {
    return RectInstance.wrap(
      checkSdkReturn(this.native.ReadRect(), 'File:ReadRect .emmylua/File.d.lua:145 #1', {
        kind: 'Rect',
        classes: ['Rect'],
      }),
    )
  }
  public ReadVector2(): Vector2 {
    return Vector2Instance.wrap(
      checkSdkReturn(this.native.ReadVector2(), 'File:ReadVector2 .emmylua/File.d.lua:148 #1', {
        kind: 'Vector2',
        classes: ['Vector2'],
      }),
    )
  }
  public ReadVector3(): Vector3 {
    return Vector3Instance.wrap(
      checkSdkReturn(this.native.ReadVector3(), 'File:ReadVector3 .emmylua/File.d.lua:151 #1', {
        kind: 'Vector3',
        classes: ['Vector3'],
      }),
    )
  }
  public ReadPackedVector3(maxAbsCoord: number): Vector3 {
    return Vector3Instance.wrap(
      checkSdkReturn(
        this.native.ReadPackedVector3(maxAbsCoord),
        'File:ReadPackedVector3 .emmylua/File.d.lua:155 #1',
        { kind: 'Vector3', classes: ['Vector3'] },
      ),
    )
  }
  public ReadVector4(): Vector4 {
    return Vector4Instance.wrap(
      checkSdkReturn(this.native.ReadVector4(), 'File:ReadVector4 .emmylua/File.d.lua:158 #1', {
        kind: 'Vector4',
        classes: ['Vector4'],
      }),
    )
  }
  public ReadQuaternion(): Quaternion {
    return QuaternionInstance.wrap(
      checkSdkReturn(
        this.native.ReadQuaternion(),
        'File:ReadQuaternion .emmylua/File.d.lua:161 #1',
        { kind: 'Quaternion', classes: ['Quaternion'] },
      ),
    )
  }
  public ReadPackedQuaternion(): Quaternion {
    return QuaternionInstance.wrap(
      checkSdkReturn(
        this.native.ReadPackedQuaternion(),
        'File:ReadPackedQuaternion .emmylua/File.d.lua:164 #1',
        { kind: 'Quaternion', classes: ['Quaternion'] },
      ),
    )
  }
  public ReadMatrix3(): Matrix3 {
    return Matrix3Instance.wrap(
      checkSdkReturn(this.native.ReadMatrix3(), 'File:ReadMatrix3 .emmylua/File.d.lua:167 #1', {
        kind: 'Matrix3',
        classes: ['Matrix3'],
      }),
    )
  }
  public ReadMatrix3x4(): Matrix3x4 {
    return Matrix3x4Instance.wrap(
      checkSdkReturn(this.native.ReadMatrix3x4(), 'File:ReadMatrix3x4 .emmylua/File.d.lua:170 #1', {
        kind: 'Matrix3x4',
        classes: ['Matrix3x4'],
      }),
    )
  }
  public ReadMatrix4(): Matrix4 {
    return Matrix4Instance.wrap(
      checkSdkReturn(this.native.ReadMatrix4(), 'File:ReadMatrix4 .emmylua/File.d.lua:173 #1', {
        kind: 'Matrix4',
        classes: ['Matrix4'],
      }),
    )
  }
  public ReadColor(): Color {
    return ColorInstance.wrap(
      checkSdkReturn(this.native.ReadColor(), 'File:ReadColor .emmylua/File.d.lua:176 #1', {
        kind: 'Color',
        classes: ['Color'],
      }),
    )
  }
  public ReadBoundingBox(): BoundingBox {
    return BoundingBoxInstance.wrap(
      checkSdkReturn(
        this.native.ReadBoundingBox(),
        'File:ReadBoundingBox .emmylua/File.d.lua:179 #1',
        { kind: 'BoundingBox', classes: ['BoundingBox'] },
      ),
    )
  }
  public ReadString(): string {
    return checkSdkReturn(this.native.ReadString(), 'File:ReadString .emmylua/File.d.lua:182 #1', {
      kind: 'string',
    })
  }
  public ReadFileID(): string {
    return checkSdkReturn(this.native.ReadFileID(), 'File:ReadFileID .emmylua/File.d.lua:185 #1', {
      kind: 'string',
    })
  }
  public ReadBuffer(): VectorBuffer {
    return VectorBufferInstance.wrap(
      checkSdkReturn(this.native.ReadBuffer(), 'File:ReadBuffer .emmylua/File.d.lua:191 #1', {
        kind: 'VectorBuffer',
        classes: ['VectorBuffer'],
      }),
    )
  }
  public ReadVLE(): number {
    return checkSdkReturn(this.native.ReadVLE(), 'File:ReadVLE .emmylua/File.d.lua:213 #1', {
      kind: 'integer',
    })
  }
  public ReadNetID(): number {
    return checkSdkReturn(this.native.ReadNetID(), 'File:ReadNetID .emmylua/File.d.lua:216 #1', {
      kind: 'integer',
    })
  }
  public ReadLine(): string {
    return checkSdkReturn(this.native.ReadLine(), 'File:ReadLine .emmylua/File.d.lua:219 #1', {
      kind: 'string',
    })
  }
  public Write(buffer: VectorBuffer): number {
    return checkSdkReturn(
      this.native.Write(buffer.native),
      'File:Write .emmylua/File.d.lua:223 #1',
      { kind: 'integer' },
    )
  }
  public WriteInt(value: number): boolean {
    return checkSdkReturn(this.native.WriteInt(value), 'File:WriteInt .emmylua/File.d.lua:227 #1', {
      kind: 'boolean',
    })
  }
  public WriteInt64(value: number): boolean {
    return checkSdkReturn(
      this.native.WriteInt64(value),
      'File:WriteInt64 .emmylua/File.d.lua:231 #1',
      { kind: 'boolean' },
    )
  }
  public WriteShort(value: number): boolean {
    return checkSdkReturn(
      this.native.WriteShort(value),
      'File:WriteShort .emmylua/File.d.lua:235 #1',
      { kind: 'boolean' },
    )
  }
  public WriteByte(value: number): boolean {
    return checkSdkReturn(
      this.native.WriteByte(value),
      'File:WriteByte .emmylua/File.d.lua:239 #1',
      { kind: 'boolean' },
    )
  }
  public WriteUInt(value: number): boolean {
    return checkSdkReturn(
      this.native.WriteUInt(value),
      'File:WriteUInt .emmylua/File.d.lua:243 #1',
      { kind: 'boolean' },
    )
  }
  public WriteUInt64(value: number): boolean {
    return checkSdkReturn(
      this.native.WriteUInt64(value),
      'File:WriteUInt64 .emmylua/File.d.lua:247 #1',
      { kind: 'boolean' },
    )
  }
  public WriteUShort(value: number): boolean {
    return checkSdkReturn(
      this.native.WriteUShort(value),
      'File:WriteUShort .emmylua/File.d.lua:251 #1',
      { kind: 'boolean' },
    )
  }
  public WriteUByte(value: number): boolean {
    return checkSdkReturn(
      this.native.WriteUByte(value),
      'File:WriteUByte .emmylua/File.d.lua:255 #1',
      { kind: 'boolean' },
    )
  }
  public WriteBool(value: boolean): boolean {
    return checkSdkReturn(
      this.native.WriteBool(value),
      'File:WriteBool .emmylua/File.d.lua:259 #1',
      { kind: 'boolean' },
    )
  }
  public WriteFloat(value: number): boolean {
    return checkSdkReturn(
      this.native.WriteFloat(value),
      'File:WriteFloat .emmylua/File.d.lua:263 #1',
      { kind: 'boolean' },
    )
  }
  public WriteDouble(value: number): boolean {
    return checkSdkReturn(
      this.native.WriteDouble(value),
      'File:WriteDouble .emmylua/File.d.lua:267 #1',
      { kind: 'boolean' },
    )
  }
  public WriteIntRect(value: IntRect): boolean {
    return checkSdkReturn(
      this.native.WriteIntRect(value.native),
      'File:WriteIntRect .emmylua/File.d.lua:271 #1',
      { kind: 'boolean' },
    )
  }
  public WriteIntVector2(value: IntVector2): boolean {
    return checkSdkReturn(
      this.native.WriteIntVector2(value.native),
      'File:WriteIntVector2 .emmylua/File.d.lua:275 #1',
      { kind: 'boolean' },
    )
  }
  public WriteIntVector3(value: IntVector3): boolean {
    return checkSdkReturn(
      this.native.WriteIntVector3(value.native),
      'File:WriteIntVector3 .emmylua/File.d.lua:279 #1',
      { kind: 'boolean' },
    )
  }
  public WriteRect(value: Rect): boolean {
    return checkSdkReturn(
      this.native.WriteRect(value.native),
      'File:WriteRect .emmylua/File.d.lua:283 #1',
      { kind: 'boolean' },
    )
  }
  public WriteVector2(value: Vector2): boolean {
    return checkSdkReturn(
      this.native.WriteVector2(value.native),
      'File:WriteVector2 .emmylua/File.d.lua:287 #1',
      { kind: 'boolean' },
    )
  }
  public WriteVector3(value: Vector3): boolean {
    return checkSdkReturn(
      this.native.WriteVector3(value.native),
      'File:WriteVector3 .emmylua/File.d.lua:291 #1',
      { kind: 'boolean' },
    )
  }
  public WritePackedVector3(value: Vector3, maxAbsCoord: number): boolean {
    return checkSdkReturn(
      this.native.WritePackedVector3(value.native, maxAbsCoord),
      'File:WritePackedVector3 .emmylua/File.d.lua:296 #1',
      { kind: 'boolean' },
    )
  }
  public WriteVector4(value: Vector4): boolean {
    return checkSdkReturn(
      this.native.WriteVector4(value.native),
      'File:WriteVector4 .emmylua/File.d.lua:300 #1',
      { kind: 'boolean' },
    )
  }
  public WriteQuaternion(value: Quaternion): boolean {
    return checkSdkReturn(
      this.native.WriteQuaternion(value.native),
      'File:WriteQuaternion .emmylua/File.d.lua:304 #1',
      { kind: 'boolean' },
    )
  }
  public WritePackedQuaternion(value: Quaternion): boolean {
    return checkSdkReturn(
      this.native.WritePackedQuaternion(value.native),
      'File:WritePackedQuaternion .emmylua/File.d.lua:308 #1',
      { kind: 'boolean' },
    )
  }
  public WriteMatrix3(value: Matrix3): boolean {
    return checkSdkReturn(
      this.native.WriteMatrix3(value.native),
      'File:WriteMatrix3 .emmylua/File.d.lua:312 #1',
      { kind: 'boolean' },
    )
  }
  public WriteMatrix3x4(value: Matrix3x4): boolean {
    return checkSdkReturn(
      this.native.WriteMatrix3x4(value.native),
      'File:WriteMatrix3x4 .emmylua/File.d.lua:316 #1',
      { kind: 'boolean' },
    )
  }
  public WriteMatrix4(value: Matrix4): boolean {
    return checkSdkReturn(
      this.native.WriteMatrix4(value.native),
      'File:WriteMatrix4 .emmylua/File.d.lua:320 #1',
      { kind: 'boolean' },
    )
  }
  public WriteColor(value: Color): boolean {
    return checkSdkReturn(
      this.native.WriteColor(value.native),
      'File:WriteColor .emmylua/File.d.lua:324 #1',
      { kind: 'boolean' },
    )
  }
  public WriteBoundingBox(value: BoundingBox): boolean {
    return checkSdkReturn(
      this.native.WriteBoundingBox(value.native),
      'File:WriteBoundingBox .emmylua/File.d.lua:328 #1',
      { kind: 'boolean' },
    )
  }
  public WriteString(value: string): boolean {
    return checkSdkReturn(
      this.native.WriteString(value),
      'File:WriteString .emmylua/File.d.lua:332 #1',
      { kind: 'boolean' },
    )
  }
  public WriteFileID(value: string): boolean {
    return checkSdkReturn(
      this.native.WriteFileID(value),
      'File:WriteFileID .emmylua/File.d.lua:336 #1',
      { kind: 'boolean' },
    )
  }
  public WriteBuffer(buffer: VectorBuffer): boolean {
    return checkSdkReturn(
      this.native.WriteBuffer(buffer.native),
      'File:WriteBuffer .emmylua/File.d.lua:344 #1',
      { kind: 'boolean' },
    )
  }
  public WriteVLE(value: number): boolean {
    return checkSdkReturn(this.native.WriteVLE(value), 'File:WriteVLE .emmylua/File.d.lua:372 #1', {
      kind: 'boolean',
    })
  }
  public WriteNetID(value: number): boolean {
    return checkSdkReturn(
      this.native.WriteNetID(value),
      'File:WriteNetID .emmylua/File.d.lua:376 #1',
      { kind: 'boolean' },
    )
  }
  public WriteLine(value: string): boolean {
    return checkSdkReturn(
      this.native.WriteLine(value),
      'File:WriteLine .emmylua/File.d.lua:380 #1',
      { kind: 'boolean' },
    )
  }
  public ReadResourceRef(): ResourceRef {
    return ResourceRefInstance.wrap(
      checkSdkReturn(
        this.native.ReadResourceRef(),
        'File:ReadResourceRef .emmylua/File.d.lua:194 #1',
        { kind: 'ResourceRef', classes: ['ResourceRef'] },
      ),
    )
  }
  public ReadResourceRefList(): ResourceRefList {
    return ResourceRefListInstance.wrap(
      checkSdkReturn(
        this.native.ReadResourceRefList(),
        'File:ReadResourceRefList .emmylua/File.d.lua:197 #1',
        { kind: 'ResourceRefList', classes: ['ResourceRefList'] },
      ),
    )
  }
  public ReadVariantMap(): VariantMap {
    return VariantMapInstance.wrap(
      checkSdkReturn(
        this.native.ReadVariantMap(),
        'File:ReadVariantMap .emmylua/File.d.lua:210 #1',
        { kind: 'VariantMap', classes: ['VariantMap'] },
      ),
    )
  }
  public WriteResourceRef(value: ResourceRef): boolean {
    return checkSdkReturn(
      this.native.WriteResourceRef(value.native),
      'File:WriteResourceRef .emmylua/File.d.lua:348 #1',
      { kind: 'boolean' },
    )
  }
  public WriteResourceRefList(value: ResourceRefList): boolean {
    return checkSdkReturn(
      this.native.WriteResourceRefList(value.native),
      'File:WriteResourceRefList .emmylua/File.d.lua:352 #1',
      { kind: 'boolean' },
    )
  }
  public WriteVariantMap(value: VariantMap): boolean {
    return checkSdkReturn(
      this.native.WriteVariantMap(value.native),
      'File:WriteVariantMap .emmylua/File.d.lua:368 #1',
      { kind: 'boolean' },
    )
  }
  public static new(packageValue: PackageFile, fileName: string): File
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
  public ReadVariant(): Variant {
    return VariantInstance.wrap(
      checkSdkReturn(this.native.ReadVariant(), 'File:ReadVariant .emmylua/File.d.lua:200 #1', {
        kind: 'Variant',
        classes: ['Variant'],
      }),
    )
  }
  public OpenByPackageFile(packageValue: PackageFile, fileName: string): boolean {
    return checkSdkReturn(
      this.native.Open(packageValue.native, fileName),
      'File:Open .emmylua/File.d.lua:43 #1',
      { kind: 'boolean' },
    )
  }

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

  public ReadVariantByType(typeValue: number): Variant {
    return VariantInstance.wrap(
      checkSdkReturn(
        this.native.ReadVariant(typeValue),
        'File:ReadVariant .emmylua/File.d.lua:204 #1',
        { kind: 'Variant', classes: ['Variant'] },
      ),
    )
  }

  public WriteStringHash(value: string): boolean {
    return checkSdkReturn(
      this.native.WriteStringHash(value),
      'File:WriteStringHash .emmylua/File.d.lua:340 #1',
      { kind: 'boolean' },
    )
  }

  public WriteVariant(value: Variant): boolean {
    return checkSdkReturn(
      this.native.WriteVariant(value.native),
      'File:WriteVariant .emmylua/File.d.lua:356 #1',
      { kind: 'boolean' },
    )
  }

  public WriteVariantData(value: Variant): boolean {
    return checkSdkReturn(
      this.native.WriteVariantData(value.native),
      'File:WriteVariantData .emmylua/File.d.lua:360 #1',
      { kind: 'boolean' },
    )
  }

  public ReadVariantVector(): ReadonlyArray<VariantInstance> {
    return checkSdkReturn(
      this.native.ReadVariantVector(),
      'File:ReadVariantVector .emmylua/File.d.lua:207 #1',
      { kind: 'array', element: { kind: 'Variant', classes: ['Variant'] } },
    ).map((value) => VariantInstance.wrap(value))
  }

  public WriteVariantVector(value: ReadonlyArray<VariantInstance>): boolean {
    return checkSdkReturn(
      this.native.WriteVariantVector(value.map((value) => value.native)),
      'File:WriteVariantVector .emmylua/File.d.lua:364 #1',
      { kind: 'boolean' },
    )
  }
  public static open(fileName: string, ...options: [mode?: number]): File {
    return FileInstance.wrap(
      checkSdkReturn(Raw.File.new(fileName, ...options), 'File.new .emmylua/File.d.lua:29 #1', {
        kind: 'File',
        classes: ['File'],
      }),
    )
  }
}
export type File = FileInstance
export function File(fileName: string, ...options: [mode?: number]): File {
  return FileInstance.wrap(
    checkSdkReturn(Raw.File(fileName, ...options), 'File .emmylua/File.d.lua:16 #1', {
      kind: 'File',
      classes: ['File'],
    }),
  )
}

/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export interface ResInfo {
  readonly uuid: string
  readonly fsPath: string
  readonly size: number
  readonly source: string
  readonly ext: string
  readonly alias: Option<string>
}
/**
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
  public get totalMemoryUse(): number {
    return this.native.totalMemoryUse
  }
  public get autoReloadResources(): boolean {
    return this.native.autoReloadResources
  }
  public set autoReloadResources(value: boolean) {
    this.native.autoReloadResources = value
  }
  public get returnFailedResources(): boolean {
    return this.native.returnFailedResources
  }
  public set returnFailedResources(value: boolean) {
    this.native.returnFailedResources = value
  }
  public get searchPackagesFirst(): boolean {
    return this.native.searchPackagesFirst
  }
  public set searchPackagesFirst(value: boolean) {
    this.native.searchPackagesFirst = value
  }
  public get numBackgroundLoadResources(): number {
    return this.native.numBackgroundLoadResources
  }
  public get resourceDirs(): ReadonlyArray<string> {
    return this.native.resourceDirs
  }
  public get finishBackgroundResourcesMs(): number {
    return this.native.finishBackgroundResourcesMs
  }
  public set finishBackgroundResourcesMs(value: number) {
    this.native.finishBackgroundResourcesMs = value
  }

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
  public GetResourceAsync(
    typeName: string,
    uri: string,
    callback: (this: void, resource: Option<Resource>) => void,
  ): void {
    this.native.GetResourceAsync(typeName, uri, (resource) => {
      callback(Option.fromUndefined(resource).map((v) => ResourceInstance.wrap(v)))
    })
  }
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
  public DownloadResource(
    uri: string,
    ...options: [onComplete?: (this: void, success: boolean, errorMessage: string) => void]
  ): void {
    this.native.DownloadResource(uri, ...options)
  }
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
  public AddResourceDir(pathName: string, ...options: [append?: boolean]): boolean {
    return checkSdkReturn(
      this.native.AddResourceDir(pathName, ...options),
      'ResourceCache:AddResourceDir .emmylua/ResourceCache.d.lua:18 #1',
      { kind: 'boolean' },
    )
  }
  public ReleaseAllResources(...options: [force?: boolean]): void {
    const [result] = this.native.ReleaseAllResources(...options)
    checkSdkReturn(result, 'ResourceCache:ReleaseAllResources .emmylua/ResourceCache.d.lua:22 #1', {
      kind: 'nil',
    })
  }
  public ReloadResource(resource: Resource): boolean {
    return checkSdkReturn(
      this.native.ReloadResource(resource.native),
      'ResourceCache:ReloadResource .emmylua/ResourceCache.d.lua:26 #1',
      { kind: 'boolean' },
    )
  }
  public ReloadResourceWithDependencies(fileName: string): void {
    const [result] = this.native.ReloadResourceWithDependencies(fileName)
    checkSdkReturn(
      result,
      'ResourceCache:ReloadResourceWithDependencies .emmylua/ResourceCache.d.lua:30 #1',
      { kind: 'nil' },
    )
  }
  public SetMemoryBudget(typeValue: string, budget: number): void {
    const [result] = this.native.SetMemoryBudget(typeValue, budget)
    checkSdkReturn(result, 'ResourceCache:SetMemoryBudget .emmylua/ResourceCache.d.lua:40 #1', {
      kind: 'nil',
    })
  }
  public SetAutoReloadResources(enable: boolean): void {
    const [result] = this.native.SetAutoReloadResources(enable)
    checkSdkReturn(
      result,
      'ResourceCache:SetAutoReloadResources .emmylua/ResourceCache.d.lua:44 #1',
      { kind: 'nil' },
    )
  }
  public SetReturnFailedResources(enable: boolean): void {
    const [result] = this.native.SetReturnFailedResources(enable)
    checkSdkReturn(
      result,
      'ResourceCache:SetReturnFailedResources .emmylua/ResourceCache.d.lua:48 #1',
      { kind: 'nil' },
    )
  }
  public SetSearchPackagesFirst(value: boolean): void {
    const [result] = this.native.SetSearchPackagesFirst(value)
    checkSdkReturn(
      result,
      'ResourceCache:SetSearchPackagesFirst .emmylua/ResourceCache.d.lua:52 #1',
      { kind: 'nil' },
    )
  }
  public SetFinishBackgroundResourcesMs(ms: number): void {
    const [result] = this.native.SetFinishBackgroundResourcesMs(ms)
    checkSdkReturn(
      result,
      'ResourceCache:SetFinishBackgroundResourcesMs .emmylua/ResourceCache.d.lua:56 #1',
      { kind: 'nil' },
    )
  }
  public GetFile(name: string): File {
    return FileInstance.wrap(
      checkSdkReturn(
        this.native.GetFile(name),
        'ResourceCache:GetFile .emmylua/ResourceCache.d.lua:60 #1',
        { kind: 'File', classes: ['File'] },
      ),
    )
  }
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
  public GetNumBackgroundLoadResources(): number {
    return checkSdkReturn(
      this.native.GetNumBackgroundLoadResources(),
      'ResourceCache:GetNumBackgroundLoadResources .emmylua/ResourceCache.d.lua:80 #1',
      { kind: 'integer' },
    )
  }
  public GetResourceDirs(): ReadonlyArray<string> {
    return checkSdkReturn(
      this.native.GetResourceDirs(),
      'ResourceCache:GetResourceDirs .emmylua/ResourceCache.d.lua:83 #1',
      { kind: 'array', element: { kind: 'string' } },
    )
  }
  public Exists(name: string): boolean {
    return checkSdkReturn(
      this.native.Exists(name),
      'ResourceCache:Exists .emmylua/ResourceCache.d.lua:87 #1',
      { kind: 'boolean' },
    )
  }
  public GetTotalMemoryUse(): number {
    return checkSdkReturn(
      this.native.GetTotalMemoryUse(),
      'ResourceCache:GetTotalMemoryUse .emmylua/ResourceCache.d.lua:98 #1',
      { kind: 'integer' },
    )
  }
  public GetResourceFileName(name: string): string {
    return checkSdkReturn(
      this.native.GetResourceFileName(name),
      'ResourceCache:GetResourceFileName .emmylua/ResourceCache.d.lua:102 #1',
      { kind: 'string' },
    )
  }
  public GetAutoReloadResources(): boolean {
    return checkSdkReturn(
      this.native.GetAutoReloadResources(),
      'ResourceCache:GetAutoReloadResources .emmylua/ResourceCache.d.lua:105 #1',
      { kind: 'boolean' },
    )
  }
  public GetReturnFailedResources(): boolean {
    return checkSdkReturn(
      this.native.GetReturnFailedResources(),
      'ResourceCache:GetReturnFailedResources .emmylua/ResourceCache.d.lua:108 #1',
      { kind: 'boolean' },
    )
  }
  public GetSearchPackagesFirst(): boolean {
    return checkSdkReturn(
      this.native.GetSearchPackagesFirst(),
      'ResourceCache:GetSearchPackagesFirst .emmylua/ResourceCache.d.lua:111 #1',
      { kind: 'boolean' },
    )
  }
  public GetFinishBackgroundResourcesMs(): number {
    return checkSdkReturn(
      this.native.GetFinishBackgroundResourcesMs(),
      'ResourceCache:GetFinishBackgroundResourcesMs .emmylua/ResourceCache.d.lua:114 #1',
      { kind: 'integer' },
    )
  }
  public GetPreferredResourceDir(path: string): string {
    return checkSdkReturn(
      this.native.GetPreferredResourceDir(path),
      'ResourceCache:GetPreferredResourceDir .emmylua/ResourceCache.d.lua:118 #1',
      { kind: 'string' },
    )
  }
  public SanitateResourceName(name: string): string {
    return checkSdkReturn(
      this.native.SanitateResourceName(name),
      'ResourceCache:SanitateResourceName .emmylua/ResourceCache.d.lua:122 #1',
      { kind: 'string' },
    )
  }
  public SanitateResourceDirName(name: string): string {
    return checkSdkReturn(
      this.native.SanitateResourceDirName(name),
      'ResourceCache:SanitateResourceDirName .emmylua/ResourceCache.d.lua:126 #1',
      { kind: 'string' },
    )
  }
  public ReleaseResource(typeValue: string, name: string, ...options: [force?: boolean]): void {
    const [result] = this.native.ReleaseResource(typeValue, name, ...options)
    checkSdkReturn(result, 'ResourceCache:ReleaseResource .emmylua/ResourceCache.d.lua:132 #1', {
      kind: 'nil',
    })
  }

  public GetResRefs(uri: string, ...options: [includeSelf?: boolean]): ReadonlyArray<string> {
    return checkSdkReturn(
      this.native.GetResRefs(uri, ...options),
      'ResourceCache:GetResRefs .emmylua/ResourceCache.extensions.d.lua:26 #1',
      { kind: 'array', element: { kind: 'string' } },
    )
  }
  public GetResVirtualPath(uri: string): string {
    return checkSdkReturn(
      this.native.GetResVirtualPath(uri),
      'ResourceCache:GetResVirtualPath .emmylua/ResourceCache.extensions.d.lua:37 #1',
      { kind: 'string' },
    )
  }
  public GetResUuid(uri: string): string {
    return checkSdkReturn(
      this.native.GetResUuid(uri),
      'ResourceCache:GetResUuid .emmylua/ResourceCache.extensions.d.lua:42 #1',
      { kind: 'string' },
    )
  }
  public GetResUuidPath(uri: string): string {
    return checkSdkReturn(
      this.native.GetResUuidPath(uri),
      'ResourceCache:GetResUuidPath .emmylua/ResourceCache.extensions.d.lua:47 #1',
      { kind: 'string' },
    )
  }
  public CancelDownload(uri: string): boolean {
    return checkSdkReturn(
      this.native.CancelDownload(uri),
      'ResourceCache:CancelDownload .emmylua/ResourceCache.extensions.d.lua:68 #1',
      { kind: 'boolean' },
    )
  }
  public CancelDownloadGroup(groupId: number): void {
    this.native.CancelDownloadGroup(groupId)
  }
  public GetDownloadState(uri: string): number {
    return checkSdkReturn(
      this.native.GetDownloadState(uri),
      'ResourceCache:GetDownloadState .emmylua/ResourceCache.extensions.d.lua:77 #1',
      { kind: 'integer' },
    )
  }
  public StopObservingDownloads(observerId: number): void {
    this.native.StopObservingDownloads(observerId)
  }
  public GetMemoryBudget(typeValue: string): number {
    return checkSdkReturn(
      this.native.GetMemoryBudget(typeValue),
      'ResourceCache:GetMemoryBudget .emmylua/ResourceCache.d.lua:91 #1',
      { kind: 'integer' },
    )
  }

  public GetMemoryUse(typeValue: string): number {
    return checkSdkReturn(
      this.native.GetMemoryUse(typeValue),
      'ResourceCache:GetMemoryUse .emmylua/ResourceCache.d.lua:95 #1',
      { kind: 'integer' },
    )
  }
  public SetMemoryBudgetByHash(typeValue: ApiMath.StringHash, budget: number): void {
    const [result] = this.native.SetMemoryBudget(typeValue.native, budget)
    checkSdkReturn(result, 'ResourceCache:SetMemoryBudget .emmylua/ResourceCache.d.lua:35 #1', {
      kind: 'nil',
    })
  }
}
export type ResourceCache = ResourceCacheInstance
export const cache: ResourceCache = ResourceCacheInstance.wrap(Raw.cache)

/**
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
  public get name(): string {
    return this.native.name
  }
  public get memoryUse(): number {
    return this.native.memoryUse
  }
  public Load(fileName: string): boolean {
    return checkSdkReturn(
      this.native.Load(fileName),
      'Resource:Load .emmylua/Resource.d.lua:16 #1',
      { kind: 'boolean' },
    )
  }
  public Save(fileName: string): boolean {
    return checkSdkReturn(
      this.native.Save(fileName),
      'Resource:Save .emmylua/Resource.d.lua:24 #1',
      { kind: 'boolean' },
    )
  }
  public GetName(): string {
    return checkSdkReturn(this.native.GetName(), 'Resource:GetName .emmylua/Resource.d.lua:27 #1', {
      kind: 'string',
    })
  }
  public GetMemoryUse(): number {
    return checkSdkReturn(
      this.native.GetMemoryUse(),
      'Resource:GetMemoryUse .emmylua/Resource.d.lua:33 #1',
      { kind: 'integer' },
    )
  }
  public LoadByDeserializer(source: Deserializer): boolean {
    return checkSdkReturn(
      this.native.Load(source.native),
      'Resource:Load .emmylua/Resource.d.lua:12 #1',
      { kind: 'boolean' },
    )
  }
  public SaveBySerializer(dest: Serializer): boolean {
    return checkSdkReturn(
      this.native.Save(dest.native),
      'Resource:Save .emmylua/Resource.d.lua:20 #1',
      { kind: 'boolean' },
    )
  }
  public get nameHash(): StringHash {
    const hash = this.native.nameHash
    return typeof hash === 'string' ? StringHash(hash) : StringHashInstance.wrap(hash)
  }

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
export type Resource = ResourceInstance

/**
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
  public get format(): number {
    return this.native.format
  }
  public get compressed(): boolean {
    return this.native.compressed
  }
  public get levels(): number {
    return this.native.levels
  }
  public get width(): number {
    return this.native.width
  }
  public get height(): number {
    return this.native.height
  }
  public get components(): number {
    return this.native.components
  }
  public get filterMode(): number {
    return this.native.filterMode
  }
  public set filterMode(value: number) {
    this.native.filterMode = value
  }
  public get anisotropy(): number {
    return this.native.anisotropy
  }
  public set anisotropy(value: number) {
    this.native.anisotropy = value
  }
  public get borderColor(): Color {
    return ColorInstance.wrap(this.native.borderColor)
  }
  public set borderColor(value: Color) {
    this.native.borderColor = value.native
  }
  public get sRGB(): boolean {
    return this.native.sRGB
  }
  public set sRGB(value: boolean) {
    this.native.sRGB = value
  }
  public get multiSample(): number {
    return this.native.multiSample
  }
  public get autoResolve(): boolean {
    return this.native.autoResolve
  }
  public get resolveDirty(): boolean {
    return this.native.resolveDirty
  }
  public get levelsDirty(): boolean {
    return this.native.levelsDirty
  }
  public get backupTexture(): Texture {
    return TextureInstance.wrap(this.native.backupTexture)
  }
  public set backupTexture(value: Texture) {
    this.native.backupTexture = value.native
  }
  public get usage(): number {
    return this.native.usage
  }
  public SetComputeWrite(enabled: boolean): void {
    const [result] = this.native.SetComputeWrite(enabled)
    checkSdkReturn(result, 'Texture:SetComputeWrite .emmylua/Texture.d.lua:26 #1', { kind: 'nil' })
  }
  public IsComputeWrite(): boolean {
    return checkSdkReturn(
      this.native.IsComputeWrite(),
      'Texture:IsComputeWrite .emmylua/Texture.d.lua:30 #1',
      { kind: 'boolean' },
    )
  }
  public SetNumLevels(levels: number): void {
    const [result] = this.native.SetNumLevels(levels)
    checkSdkReturn(result, 'Texture:SetNumLevels .emmylua/Texture.d.lua:34 #1', { kind: 'nil' })
  }
  public SetFilterMode(filter: number): void {
    const [result] = this.native.SetFilterMode(filter)
    checkSdkReturn(result, 'Texture:SetFilterMode .emmylua/Texture.d.lua:38 #1', { kind: 'nil' })
  }
  public SetAddressMode(coord: number, address: number): void {
    const [result] = this.native.SetAddressMode(coord, address)
    checkSdkReturn(result, 'Texture:SetAddressMode .emmylua/Texture.d.lua:43 #1', { kind: 'nil' })
  }
  public SetAnisotropy(level: number): void {
    const [result] = this.native.SetAnisotropy(level)
    checkSdkReturn(result, 'Texture:SetAnisotropy .emmylua/Texture.d.lua:47 #1', { kind: 'nil' })
  }
  public SetBorderColor(color: Color): void {
    const [result] = this.native.SetBorderColor(color.native)
    checkSdkReturn(result, 'Texture:SetBorderColor .emmylua/Texture.d.lua:51 #1', { kind: 'nil' })
  }
  public SetShadowCompare(enable: boolean): void {
    const [result] = this.native.SetShadowCompare(enable)
    checkSdkReturn(result, 'Texture:SetShadowCompare .emmylua/Texture.d.lua:56 #1', { kind: 'nil' })
  }
  public SetSRGB(enable: boolean): void {
    const [result] = this.native.SetSRGB(enable)
    checkSdkReturn(result, 'Texture:SetSRGB .emmylua/Texture.d.lua:60 #1', {
      kind: 'nil',
    })
  }
  public SetBackupTexture(texture: Texture): void {
    const [result] = this.native.SetBackupTexture(texture.native)
    checkSdkReturn(result, 'Texture:SetBackupTexture .emmylua/Texture.d.lua:64 #1', { kind: 'nil' })
  }
  public SetMipsToSkip(quality: number, toSkip: number): void {
    const [result] = this.native.SetMipsToSkip(quality, toSkip)
    checkSdkReturn(result, 'Texture:SetMipsToSkip .emmylua/Texture.d.lua:69 #1', { kind: 'nil' })
  }
  public GetFormat(): number {
    return checkSdkReturn(
      this.native.GetFormat(),
      'Texture:GetFormat .emmylua/Texture.d.lua:72 #1',
      { kind: 'integer' },
    )
  }
  public IsCompressed(): boolean {
    return checkSdkReturn(
      this.native.IsCompressed(),
      'Texture:IsCompressed .emmylua/Texture.d.lua:75 #1',
      { kind: 'boolean' },
    )
  }
  public GetLevels(): number {
    return checkSdkReturn(
      this.native.GetLevels(),
      'Texture:GetLevels .emmylua/Texture.d.lua:78 #1',
      { kind: 'integer' },
    )
  }
  public GetWidth(): number {
    return checkSdkReturn(this.native.GetWidth(), 'Texture:GetWidth .emmylua/Texture.d.lua:81 #1', {
      kind: 'integer',
    })
  }
  public GetHeight(): number {
    return checkSdkReturn(
      this.native.GetHeight(),
      'Texture:GetHeight .emmylua/Texture.d.lua:84 #1',
      { kind: 'integer' },
    )
  }
  public GetFilterMode(): number {
    return checkSdkReturn(
      this.native.GetFilterMode(),
      'Texture:GetFilterMode .emmylua/Texture.d.lua:87 #1',
      { kind: 'integer' },
    )
  }
  public GetAddressMode(coord: number): number {
    return checkSdkReturn(
      this.native.GetAddressMode(coord),
      'Texture:GetAddressMode .emmylua/Texture.d.lua:91 #1',
      { kind: 'integer' },
    )
  }
  public GetAnisotropy(): number {
    return checkSdkReturn(
      this.native.GetAnisotropy(),
      'Texture:GetAnisotropy .emmylua/Texture.d.lua:94 #1',
      { kind: 'integer' },
    )
  }
  public GetBorderColor(): Color {
    return ColorInstance.wrap(
      checkSdkReturn(
        this.native.GetBorderColor(),
        'Texture:GetBorderColor .emmylua/Texture.d.lua:97 #1',
        { kind: 'Color', classes: ['Color'] },
      ),
    )
  }
  public GetShadowCompare(): boolean {
    return checkSdkReturn(
      this.native.GetShadowCompare(),
      'Texture:GetShadowCompare .emmylua/Texture.d.lua:101 #1',
      { kind: 'boolean' },
    )
  }
  public GetSRGB(): boolean {
    return checkSdkReturn(this.native.GetSRGB(), 'Texture:GetSRGB .emmylua/Texture.d.lua:104 #1', {
      kind: 'boolean',
    })
  }
  public GetMultiSample(): number {
    return checkSdkReturn(
      this.native.GetMultiSample(),
      'Texture:GetMultiSample .emmylua/Texture.d.lua:107 #1',
      { kind: 'integer' },
    )
  }
  public GetAutoResolve(): boolean {
    return checkSdkReturn(
      this.native.GetAutoResolve(),
      'Texture:GetAutoResolve .emmylua/Texture.d.lua:110 #1',
      { kind: 'boolean' },
    )
  }
  public IsResolveDirty(): boolean {
    return checkSdkReturn(
      this.native.IsResolveDirty(),
      'Texture:IsResolveDirty .emmylua/Texture.d.lua:113 #1',
      { kind: 'boolean' },
    )
  }
  public GetLevelsDirty(): boolean {
    return checkSdkReturn(
      this.native.GetLevelsDirty(),
      'Texture:GetLevelsDirty .emmylua/Texture.d.lua:116 #1',
      { kind: 'boolean' },
    )
  }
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
  public GetMipsToSkip(quality: number): number {
    return checkSdkReturn(
      this.native.GetMipsToSkip(quality),
      'Texture:GetMipsToSkip .emmylua/Texture.d.lua:123 #1',
      { kind: 'integer' },
    )
  }
  public GetLevelWidth(level: number): number {
    return checkSdkReturn(
      this.native.GetLevelWidth(level),
      'Texture:GetLevelWidth .emmylua/Texture.d.lua:127 #1',
      { kind: 'integer' },
    )
  }
  public GetLevelHeight(level: number): number {
    return checkSdkReturn(
      this.native.GetLevelHeight(level),
      'Texture:GetLevelHeight .emmylua/Texture.d.lua:131 #1',
      { kind: 'integer' },
    )
  }
  public GetUsage(): number {
    return checkSdkReturn(
      this.native.GetUsage(),
      'Texture:GetUsage .emmylua/Texture.d.lua:134 #1',
      { kind: 'integer' },
    )
  }
  public GetDataSize(width: number, height: number): number {
    return checkSdkReturn(
      this.native.GetDataSize(width, height),
      'Texture:GetDataSize .emmylua/Texture.d.lua:139 #1',
      { kind: 'integer' },
    )
  }
  public GetRowDataSize(width: number): number {
    return checkSdkReturn(
      this.native.GetRowDataSize(width),
      'Texture:GetRowDataSize .emmylua/Texture.d.lua:143 #1',
      { kind: 'integer' },
    )
  }
  public GetComponents(): number {
    return checkSdkReturn(
      this.native.GetComponents(),
      'Texture:GetComponents .emmylua/Texture.d.lua:146 #1',
      { kind: 'integer' },
    )
  }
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
export type Texture = TextureInstance

/**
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
  public SetData(image: Image, ...options: [useAlpha?: boolean]): boolean {
    return checkSdkReturn(
      this.native.SetData(image.native, ...options),
      'Texture2D:SetData .emmylua/Texture2D.d.lua:25 #1',
      { kind: 'boolean' },
    )
  }
  public GetImageAsync(callback: (this: void, image: Option<Image>) => void): void {
    const [result] = this.native.GetImageAsync((image) => {
      callback(Option.fromUndefined(image).map((v) => ImageInstance.wrap(v)))
      return undefined
    })
    checkSdkReturn(result, 'Texture2D:GetImageAsync .emmylua/Texture2D.d.lua:38 #1', {
      kind: 'nil',
    })
  }
  public GetImage(): Option<Image> {
    return Option.fromUndefined(
      checkSdkReturn(this.native.GetImage(), 'Texture2D:GetImage .emmylua/Texture2D.d.lua:31 #1', {
        kind: 'union',
        alternatives: [{ kind: 'Image', classes: ['Image'] }, { kind: 'nil' }],
      }),
    ).map((v) => ImageInstance.wrap(v))
  }
  public static new(): Texture2D {
    return Texture2DInstance.wrap(
      checkSdkReturn(Raw.Texture2D.new(), 'Texture2D.new .emmylua/Texture2D.d.lua:11 #1', {
        kind: 'Texture2D',
        classes: ['Texture2D', 'VideoTexture'],
      }),
    )
  }
}
export type Texture2D = Texture2DInstance
export function Texture2D(): Texture2D {
  return Texture2DInstance.wrap(
    checkSdkReturn(Raw.Texture2D(), 'Texture2D .emmylua/Texture2D.d.lua:7 #1', {
      kind: 'Texture2D',
      classes: ['Texture2D', 'VideoTexture'],
    }),
  )
}

/**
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
  public get width(): number {
    return this.native.width
  }
  public get height(): number {
    return this.native.height
  }
  public get depth(): number {
    return this.native.depth
  }
  public get components(): number {
    return this.native.components
  }
  public get compressed(): boolean {
    return this.native.compressed
  }
  public get compressedFormat(): number {
    return this.native.compressedFormat
  }
  public get numCompressedLevels(): number {
    return this.native.numCompressedLevels
  }
  public get cubemap(): boolean {
    return this.native.cubemap
  }
  public get array(): boolean {
    return this.native.array
  }
  public get sRGB(): boolean {
    return this.native.sRGB
  }
  public SetSize(width: number, height: number, components: number): boolean {
    return checkSdkReturn(
      this.native.SetSize(width, height, components),
      'Image:SetSize .emmylua/Image.d.lua:49 #1',
      { kind: 'boolean' },
    )
  }
  public SetPixel(x: number, y: number, color: Color): void {
    const [result] = this.native.SetPixel(x, y, color.native)
    checkSdkReturn(result, 'Image:SetPixel .emmylua/Image.d.lua:62 #1', { kind: 'nil' })
  }
  public SetPixelInt(x: number, y: number, uintColor: number): void {
    const [result] = this.native.SetPixelInt(x, y, uintColor)
    checkSdkReturn(result, 'Image:SetPixelInt .emmylua/Image.d.lua:75 #1', { kind: 'nil' })
  }
  public LoadColorLUT(fileName: string): boolean {
    return checkSdkReturn(
      this.native.LoadColorLUT(fileName),
      'Image:LoadColorLUT .emmylua/Image.d.lua:90 #1',
      { kind: 'boolean' },
    )
  }
  public FlipHorizontal(): boolean {
    return checkSdkReturn(
      this.native.FlipHorizontal(),
      'Image:FlipHorizontal .emmylua/Image.d.lua:93 #1',
      { kind: 'boolean' },
    )
  }
  public FlipVertical(): boolean {
    return checkSdkReturn(
      this.native.FlipVertical(),
      'Image:FlipVertical .emmylua/Image.d.lua:96 #1',
      { kind: 'boolean' },
    )
  }
  public Resize(width: number, height: number): boolean {
    return checkSdkReturn(
      this.native.Resize(width, height),
      'Image:Resize .emmylua/Image.d.lua:101 #1',
      { kind: 'boolean' },
    )
  }
  public Clear(color: Color): void {
    const [result] = this.native.Clear(color.native)
    checkSdkReturn(result, 'Image:Clear .emmylua/Image.d.lua:105 #1', {
      kind: 'nil',
    })
  }
  public ClearInt(uintColor: number): void {
    const [result] = this.native.ClearInt(uintColor)
    checkSdkReturn(result, 'Image:ClearInt .emmylua/Image.d.lua:109 #1', {
      kind: 'nil',
    })
  }
  public SaveBMP(fileName: string): boolean {
    return checkSdkReturn(
      this.native.SaveBMP(fileName),
      'Image:SaveBMP .emmylua/Image.d.lua:113 #1',
      { kind: 'boolean' },
    )
  }
  public SavePNG(fileName: string): boolean {
    return checkSdkReturn(
      this.native.SavePNG(fileName),
      'Image:SavePNG .emmylua/Image.d.lua:117 #1',
      { kind: 'boolean' },
    )
  }
  public SaveTGA(fileName: string): boolean {
    return checkSdkReturn(
      this.native.SaveTGA(fileName),
      'Image:SaveTGA .emmylua/Image.d.lua:121 #1',
      { kind: 'boolean' },
    )
  }
  public SaveJPG(fileName: string, quality: number): boolean {
    return checkSdkReturn(
      this.native.SaveJPG(fileName, quality),
      'Image:SaveJPG .emmylua/Image.d.lua:126 #1',
      { kind: 'boolean' },
    )
  }
  public SaveDDS(fileName: string): boolean {
    return checkSdkReturn(
      this.native.SaveDDS(fileName),
      'Image:SaveDDS .emmylua/Image.d.lua:130 #1',
      { kind: 'boolean' },
    )
  }
  public SaveWEBP(fileName: string, ...options: [compression?: number]): boolean {
    return checkSdkReturn(
      this.native.SaveWEBP(fileName, ...options),
      'Image:SaveWEBP .emmylua/Image.d.lua:135 #1',
      { kind: 'boolean' },
    )
  }
  public GetPixel(x: number, y: number): Color {
    return ColorInstance.wrap(
      checkSdkReturn(this.native.GetPixel(x, y), 'Image:GetPixel .emmylua/Image.d.lua:140 #1', {
        kind: 'Color',
        classes: ['Color'],
      }),
    )
  }
  public GetPixelInt(x: number, y: number): number {
    return checkSdkReturn(
      this.native.GetPixelInt(x, y),
      'Image:GetPixelInt .emmylua/Image.d.lua:151 #1',
      { kind: 'integer' },
    )
  }
  public GetPixelBilinear(x: number, y: number): Color {
    return ColorInstance.wrap(
      checkSdkReturn(
        this.native.GetPixelBilinear(x, y),
        'Image:GetPixelBilinear .emmylua/Image.d.lua:162 #1',
        { kind: 'Color', classes: ['Color'] },
      ),
    )
  }
  public GetPixelTrilinear(x: number, y: number, z: number): Color {
    return ColorInstance.wrap(
      checkSdkReturn(
        this.native.GetPixelTrilinear(x, y, z),
        'Image:GetPixelTrilinear .emmylua/Image.d.lua:168 #1',
        { kind: 'Color', classes: ['Color'] },
      ),
    )
  }
  public GetWidth(): number {
    return checkSdkReturn(this.native.GetWidth(), 'Image:GetWidth .emmylua/Image.d.lua:171 #1', {
      kind: 'integer',
    })
  }
  public GetHeight(): number {
    return checkSdkReturn(this.native.GetHeight(), 'Image:GetHeight .emmylua/Image.d.lua:174 #1', {
      kind: 'integer',
    })
  }
  public GetDepth(): number {
    return checkSdkReturn(this.native.GetDepth(), 'Image:GetDepth .emmylua/Image.d.lua:177 #1', {
      kind: 'integer',
    })
  }
  public GetComponents(): number {
    return checkSdkReturn(
      this.native.GetComponents(),
      'Image:GetComponents .emmylua/Image.d.lua:180 #1',
      { kind: 'integer' },
    )
  }
  public IsCompressed(): boolean {
    return checkSdkReturn(
      this.native.IsCompressed(),
      'Image:IsCompressed .emmylua/Image.d.lua:183 #1',
      { kind: 'boolean' },
    )
  }
  public GetCompressedFormat(): number {
    return checkSdkReturn(
      this.native.GetCompressedFormat(),
      'Image:GetCompressedFormat .emmylua/Image.d.lua:186 #1',
      { kind: 'integer' },
    )
  }
  public GetNumCompressedLevels(): number {
    return checkSdkReturn(
      this.native.GetNumCompressedLevels(),
      'Image:GetNumCompressedLevels .emmylua/Image.d.lua:189 #1',
      { kind: 'integer' },
    )
  }
  public GetSubimage(rect: IntRect): Image {
    return ImageInstance.wrap(
      checkSdkReturn(
        this.native.GetSubimage(rect.native),
        'Image:GetSubimage .emmylua/Image.d.lua:193 #1',
        { kind: 'Image', classes: ['Image'] },
      ),
    )
  }
  public SetSubimage(image: Image, rect: IntRect): boolean {
    return checkSdkReturn(
      this.native.SetSubimage(image.native, rect.native),
      'Image:SetSubimage .emmylua/Image.d.lua:198 #1',
      { kind: 'boolean' },
    )
  }
  public IsCubemap(): boolean {
    return checkSdkReturn(this.native.IsCubemap(), 'Image:IsCubemap .emmylua/Image.d.lua:201 #1', {
      kind: 'boolean',
    })
  }
  public IsArray(): boolean {
    return checkSdkReturn(this.native.IsArray(), 'Image:IsArray .emmylua/Image.d.lua:204 #1', {
      kind: 'boolean',
    })
  }
  public IsSRGB(): boolean {
    return checkSdkReturn(this.native.IsSRGB(), 'Image:IsSRGB .emmylua/Image.d.lua:207 #1', {
      kind: 'boolean',
    })
  }
  public HasAlphaChannel(): boolean {
    return checkSdkReturn(
      this.native.HasAlphaChannel(),
      'Image:HasAlphaChannel .emmylua/Image.d.lua:210 #1',
      { kind: 'boolean' },
    )
  }
  public static new(): Image {
    return ImageInstance.wrap(
      checkSdkReturn(Raw.Image.new(), 'Image.new .emmylua/Image.d.lua:43 #1', {
        kind: 'Image',
        classes: ['Image'],
      }),
    )
  }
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

  public SetPixelByColor(x: number, y: number, z: number, color: Color): void {
    const [result] = this.native.SetPixel(x, y, z, color.native)
    checkSdkReturn(result, 'Image:SetPixel .emmylua/Image.d.lua:69 #1', { kind: 'nil' })
  }

  public SetPixelInt3D(x: number, y: number, z: number, uintColor: number): void {
    const [result] = this.native.SetPixelInt(x, y, z, uintColor)
    checkSdkReturn(result, 'Image:SetPixelInt .emmylua/Image.d.lua:82 #1', { kind: 'nil' })
  }

  public LoadColorLUTByDeserializer(source: Deserializer): boolean {
    return checkSdkReturn(
      this.native.LoadColorLUT(source.native),
      'Image:LoadColorLUT .emmylua/Image.d.lua:86 #1',
      { kind: 'boolean' },
    )
  }

  public GetPixel3D(x: number, y: number, z: number): Color {
    return ColorInstance.wrap(
      checkSdkReturn(this.native.GetPixel(x, y, z), 'Image:GetPixel .emmylua/Image.d.lua:146 #1', {
        kind: 'Color',
        classes: ['Color'],
      }),
    )
  }

  public GetPixelInt3D(x: number, y: number, z: number): number {
    return checkSdkReturn(
      this.native.GetPixelInt(x, y, z),
      'Image:GetPixelInt .emmylua/Image.d.lua:157 #1',
      { kind: 'integer' },
    )
  }
}
export type Image = ImageInstance
export function Image(): Image {
  return ImageInstance.wrap(
    checkSdkReturn(Raw.Image(), 'Image .emmylua/Image.d.lua:30 #1', {
      kind: 'Image',
      classes: ['Image'],
    }),
  )
}

/**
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
  public get sampleSize(): number {
    return this.native.sampleSize
  }
  public get mixRate(): number {
    return this.native.mixRate
  }
  public get interpolation(): boolean {
    return this.native.interpolation
  }
  public get stereo(): boolean {
    return this.native.stereo
  }
  public get playing(): boolean {
    return this.native.playing
  }
  public get initialized(): boolean {
    return this.native.initialized
  }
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
  public Play(): boolean {
    return checkSdkReturn(this.native.Play(), 'Audio:Play .emmylua/Audio.d.lua:24 #1', {
      kind: 'boolean',
    })
  }
  public Stop(): void {
    const [result] = this.native.Stop()
    checkSdkReturn(result, 'Audio:Stop .emmylua/Audio.d.lua:28 #1', { kind: 'nil' })
  }
  public SetMasterGain(typeValue: string, gain: number): void {
    const [result] = this.native.SetMasterGain(typeValue, gain)
    checkSdkReturn(result, 'Audio:SetMasterGain .emmylua/Audio.d.lua:35 #1', { kind: 'nil' })
  }
  public PauseSoundType(typeValue: string): void {
    const [result] = this.native.PauseSoundType(typeValue)
    checkSdkReturn(result, 'Audio:PauseSoundType .emmylua/Audio.d.lua:40 #1', { kind: 'nil' })
  }
  public ResumeSoundType(typeValue: string): void {
    const [result] = this.native.ResumeSoundType(typeValue)
    checkSdkReturn(result, 'Audio:ResumeSoundType .emmylua/Audio.d.lua:45 #1', { kind: 'nil' })
  }
  public ResumeAll(): void {
    const [result] = this.native.ResumeAll()
    checkSdkReturn(result, 'Audio:ResumeAll .emmylua/Audio.d.lua:49 #1', {
      kind: 'nil',
    })
  }
  public StopSound(sound: Sound): void {
    const [result] = this.native.StopSound(sound.native)
    checkSdkReturn(result, 'Audio:StopSound .emmylua/Audio.d.lua:60 #1', { kind: 'nil' })
  }
  public SetBusOutput(bus: string, target: string): boolean {
    return checkSdkReturn(
      this.native.SetBusOutput(bus, target),
      'Audio:SetBusOutput .emmylua/Audio.d.lua:69 #1',
      { kind: 'boolean' },
    )
  }
  public GetBusOutput(bus: string): string {
    return checkSdkReturn(
      this.native.GetBusOutput(bus),
      'Audio:GetBusOutput .emmylua/Audio.d.lua:74 #1',
      { kind: 'string' },
    )
  }
  public AddBusEffect(bus: string, effect: AudioEffect): boolean {
    return checkSdkReturn(
      this.native.AddBusEffect(bus, effect.native),
      'Audio:AddBusEffect .emmylua/Audio.d.lua:81 #1',
      { kind: 'boolean' },
    )
  }
  public RemoveBusEffect(bus: string, effect: AudioEffect): boolean {
    return checkSdkReturn(
      this.native.RemoveBusEffect(bus, effect.native),
      'Audio:RemoveBusEffect .emmylua/Audio.d.lua:87 #1',
      { kind: 'boolean' },
    )
  }
  public ClearBusEffects(bus: string): void {
    const [result] = this.native.ClearBusEffects(bus)
    checkSdkReturn(result, 'Audio:ClearBusEffects .emmylua/Audio.d.lua:92 #1', { kind: 'nil' })
  }
  public GetNumBusEffects(bus: string): number {
    return checkSdkReturn(
      this.native.GetNumBusEffects(bus),
      'Audio:GetNumBusEffects .emmylua/Audio.d.lua:97 #1',
      { kind: 'integer' },
    )
  }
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
  public SetBusSend(bus: string, target: string, gain: number): boolean {
    return checkSdkReturn(
      this.native.SetBusSend(bus, target, gain),
      'Audio:SetBusSend .emmylua/Audio.d.lua:112 #1',
      { kind: 'boolean' },
    )
  }
  public GetBusSend(bus: string, target: string): number {
    return checkSdkReturn(
      this.native.GetBusSend(bus, target),
      'Audio:GetBusSend .emmylua/Audio.d.lua:118 #1',
      { kind: 'number' },
    )
  }
  public GetSampleSize(): number {
    return checkSdkReturn(
      this.native.GetSampleSize(),
      'Audio:GetSampleSize .emmylua/Audio.d.lua:122 #1',
      { kind: 'integer' },
    )
  }
  public GetMixRate(): number {
    return checkSdkReturn(
      this.native.GetMixRate(),
      'Audio:GetMixRate .emmylua/Audio.d.lua:126 #1',
      { kind: 'integer' },
    )
  }
  public GetInterpolation(): boolean {
    return checkSdkReturn(
      this.native.GetInterpolation(),
      'Audio:GetInterpolation .emmylua/Audio.d.lua:130 #1',
      { kind: 'boolean' },
    )
  }
  public IsStereo(): boolean {
    return checkSdkReturn(this.native.IsStereo(), 'Audio:IsStereo .emmylua/Audio.d.lua:134 #1', {
      kind: 'boolean',
    })
  }
  public IsPlaying(): boolean {
    return checkSdkReturn(this.native.IsPlaying(), 'Audio:IsPlaying .emmylua/Audio.d.lua:138 #1', {
      kind: 'boolean',
    })
  }
  public IsInitialized(): boolean {
    return checkSdkReturn(
      this.native.IsInitialized(),
      'Audio:IsInitialized .emmylua/Audio.d.lua:142 #1',
      { kind: 'boolean' },
    )
  }
  public HasMasterGain(typeValue: string): boolean {
    return checkSdkReturn(
      this.native.HasMasterGain(typeValue),
      'Audio:HasMasterGain .emmylua/Audio.d.lua:147 #1',
      { kind: 'boolean' },
    )
  }
  public GetMasterGain(typeValue: string): number {
    return checkSdkReturn(
      this.native.GetMasterGain(typeValue),
      'Audio:GetMasterGain .emmylua/Audio.d.lua:152 #1',
      { kind: 'number' },
    )
  }
  public IsSoundTypePaused(typeValue: string): boolean {
    return checkSdkReturn(
      this.native.IsSoundTypePaused(typeValue),
      'Audio:IsSoundTypePaused .emmylua/Audio.d.lua:157 #1',
      { kind: 'boolean' },
    )
  }
}
export type Audio = AudioInstance
export const audio: Audio = AudioInstance.wrap(Raw.audio)

/**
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
  public get enabled(): boolean {
    return this.native.enabled
  }
  public set enabled(value: boolean) {
    this.native.enabled = value
  }
  public get attached(): boolean {
    return this.native.attached
  }
  public SetEnabled(enable: boolean): void {
    const [result] = this.native.SetEnabled(enable)
    checkSdkReturn(result, 'AudioEffect:SetEnabled .emmylua/AudioEffect.d.lua:13 #1', {
      kind: 'nil',
    })
  }
  public IsEnabled(): boolean {
    return checkSdkReturn(
      this.native.IsEnabled(),
      'AudioEffect:IsEnabled .emmylua/AudioEffect.d.lua:17 #1',
      { kind: 'boolean' },
    )
  }
  public IsAttached(): boolean {
    return checkSdkReturn(
      this.native.IsAttached(),
      'AudioEffect:IsAttached .emmylua/AudioEffect.d.lua:21 #1',
      { kind: 'boolean' },
    )
  }
}
export type AudioEffect = AudioEffectInstance

/**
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
  public get length(): number {
    return this.native.length
  }
  public get dataSize(): number {
    return this.native.dataSize
  }
  public get sampleSize(): number {
    return this.native.sampleSize
  }
  public get frequency(): number {
    return this.native.frequency
  }
  public get intFrequency(): number {
    return this.native.intFrequency
  }
  public get looped(): boolean {
    return this.native.looped
  }
  public set looped(value: boolean) {
    this.native.looped = value
  }
  public get sixteenBit(): boolean {
    return this.native.sixteenBit
  }
  public get stereo(): boolean {
    return this.native.stereo
  }
  public get compressed(): boolean {
    return this.native.compressed
  }
  public LoadRaw(fileName: string): boolean {
    return checkSdkReturn(
      this.native.LoadRaw(fileName),
      'Sound:LoadRaw .emmylua/Sound.d.lua:28 #1',
      { kind: 'boolean' },
    )
  }
  public LoadWav(fileName: string): boolean {
    return checkSdkReturn(
      this.native.LoadWav(fileName),
      'Sound:LoadWav .emmylua/Sound.d.lua:38 #1',
      { kind: 'boolean' },
    )
  }
  public LoadOggVorbis(fileName: string): boolean {
    return checkSdkReturn(
      this.native.LoadOggVorbis(fileName),
      'Sound:LoadOggVorbis .emmylua/Sound.d.lua:48 #1',
      { kind: 'boolean' },
    )
  }
  public LoadMp3(fileName: string): boolean {
    return checkSdkReturn(
      this.native.LoadMp3(fileName),
      'Sound:LoadMp3 .emmylua/Sound.d.lua:58 #1',
      { kind: 'boolean' },
    )
  }
  public SetSize(dataSize: number): void {
    const [result] = this.native.SetSize(dataSize)
    checkSdkReturn(result, 'Sound:SetSize .emmylua/Sound.d.lua:63 #1', {
      kind: 'nil',
    })
  }
  public SetFormat(frequency: number, sixteenBit: boolean, stereo: boolean): void {
    const [result] = this.native.SetFormat(frequency, sixteenBit, stereo)
    checkSdkReturn(result, 'Sound:SetFormat .emmylua/Sound.d.lua:72 #1', { kind: 'nil' })
  }
  public SetLooped(enable: boolean): void {
    const [result] = this.native.SetLooped(enable)
    checkSdkReturn(result, 'Sound:SetLooped .emmylua/Sound.d.lua:77 #1', {
      kind: 'nil',
    })
  }
  public SetLoop(repeatOffset: number, endOffset: number): void {
    const [result] = this.native.SetLoop(repeatOffset, endOffset)
    checkSdkReturn(result, 'Sound:SetLoop .emmylua/Sound.d.lua:84 #1', { kind: 'nil' })
  }
  public FixInterpolation(): void {
    const [result] = this.native.FixInterpolation()
    checkSdkReturn(result, 'Sound:FixInterpolation .emmylua/Sound.d.lua:88 #1', { kind: 'nil' })
  }
  public GetLength(): number {
    return checkSdkReturn(this.native.GetLength(), 'Sound:GetLength .emmylua/Sound.d.lua:92 #1', {
      kind: 'number',
    })
  }
  public GetDataSize(): number {
    return checkSdkReturn(
      this.native.GetDataSize(),
      'Sound:GetDataSize .emmylua/Sound.d.lua:96 #1',
      { kind: 'integer' },
    )
  }
  public GetSampleSize(): number {
    return checkSdkReturn(
      this.native.GetSampleSize(),
      'Sound:GetSampleSize .emmylua/Sound.d.lua:100 #1',
      { kind: 'integer' },
    )
  }
  public GetFrequency(): number {
    return checkSdkReturn(
      this.native.GetFrequency(),
      'Sound:GetFrequency .emmylua/Sound.d.lua:104 #1',
      { kind: 'number' },
    )
  }
  public GetIntFrequency(): number {
    return checkSdkReturn(
      this.native.GetIntFrequency(),
      'Sound:GetIntFrequency .emmylua/Sound.d.lua:108 #1',
      { kind: 'integer' },
    )
  }
  public IsLooped(): boolean {
    return checkSdkReturn(this.native.IsLooped(), 'Sound:IsLooped .emmylua/Sound.d.lua:112 #1', {
      kind: 'boolean',
    })
  }
  public IsSixteenBit(): boolean {
    return checkSdkReturn(
      this.native.IsSixteenBit(),
      'Sound:IsSixteenBit .emmylua/Sound.d.lua:116 #1',
      { kind: 'boolean' },
    )
  }
  public IsStereo(): boolean {
    return checkSdkReturn(this.native.IsStereo(), 'Sound:IsStereo .emmylua/Sound.d.lua:120 #1', {
      kind: 'boolean',
    })
  }
  public IsCompressed(): boolean {
    return checkSdkReturn(
      this.native.IsCompressed(),
      'Sound:IsCompressed .emmylua/Sound.d.lua:124 #1',
      { kind: 'boolean' },
    )
  }
  public static new(): Sound {
    return SoundInstance.wrap(
      checkSdkReturn(Raw.Sound.new(), 'Sound.new .emmylua/Sound.d.lua:18 #1', {
        kind: 'Sound',
        classes: ['Sound'],
      }),
    )
  }
  public LoadRawByDeserializer(source: Deserializer): boolean {
    return checkSdkReturn(
      this.native.LoadRaw(source.native),
      'Sound:LoadRaw .emmylua/Sound.d.lua:23 #1',
      { kind: 'boolean' },
    )
  }

  public LoadWavByDeserializer(source: Deserializer): boolean {
    return checkSdkReturn(
      this.native.LoadWav(source.native),
      'Sound:LoadWav .emmylua/Sound.d.lua:33 #1',
      { kind: 'boolean' },
    )
  }

  public LoadOggVorbisByDeserializer(source: Deserializer): boolean {
    return checkSdkReturn(
      this.native.LoadOggVorbis(source.native),
      'Sound:LoadOggVorbis .emmylua/Sound.d.lua:43 #1',
      { kind: 'boolean' },
    )
  }

  public LoadMp3ByDeserializer(source: Deserializer): boolean {
    return checkSdkReturn(
      this.native.LoadMp3(source.native),
      'Sound:LoadMp3 .emmylua/Sound.d.lua:53 #1',
      { kind: 'boolean' },
    )
  }
}
export type Sound = SoundInstance
export function Sound(): Sound {
  return SoundInstance.wrap(
    checkSdkReturn(Raw.Sound(), 'Sound .emmylua/Sound.d.lua:6 #1', {
      kind: 'Sound',
      classes: ['Sound'],
    }),
  )
}

/**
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
  public SetCurrentDir(pathName: string): boolean {
    return checkSdkReturn(
      this.native.SetCurrentDir(pathName),
      'FileSystem:SetCurrentDir .emmylua/FileSystem.d.lua:9 #1',
      { kind: 'boolean' },
    )
  }
  public CreateDir(pathName: string, ...options: [existOk?: boolean]): boolean {
    return checkSdkReturn(
      this.native.CreateDir(pathName, ...options),
      'FileSystem:CreateDir .emmylua/FileSystem.d.lua:15 #1',
      { kind: 'boolean' },
    )
  }
  public SetExecuteConsoleCommands(enable: boolean): void {
    const [result] = this.native.SetExecuteConsoleCommands(enable)
    checkSdkReturn(result, 'FileSystem:SetExecuteConsoleCommands .emmylua/FileSystem.d.lua:19 #1', {
      kind: 'nil',
    })
  }
  public SystemCommand(commandLine: string, ...options: [redirectStdOutToLog?: boolean]): number {
    return checkSdkReturn(
      this.native.SystemCommand(commandLine, ...options),
      'FileSystem:SystemCommand .emmylua/FileSystem.d.lua:24 #1',
      { kind: 'integer' },
    )
  }
  public SystemRun(fileName: string, argumentsValue: ReadonlyArray<string>): number {
    return checkSdkReturn(
      this.native.SystemRun(fileName, argumentsValue),
      'FileSystem:SystemRun .emmylua/FileSystem.d.lua:29 #1',
      { kind: 'integer' },
    )
  }
  public SystemCommandAsync(commandLine: string): number {
    return checkSdkReturn(
      this.native.SystemCommandAsync(commandLine),
      'FileSystem:SystemCommandAsync .emmylua/FileSystem.d.lua:33 #1',
      { kind: 'integer' },
    )
  }
  public SystemRunAsync(fileName: string, argumentsValue: ReadonlyArray<string>): number {
    return checkSdkReturn(
      this.native.SystemRunAsync(fileName, argumentsValue),
      'FileSystem:SystemRunAsync .emmylua/FileSystem.d.lua:38 #1',
      { kind: 'integer' },
    )
  }
  public SystemOpen(fileName: string, ...options: [mode?: string]): boolean {
    return checkSdkReturn(
      this.native.SystemOpen(fileName, ...options),
      'FileSystem:SystemOpen .emmylua/FileSystem.d.lua:43 #1',
      { kind: 'boolean' },
    )
  }
  public Copy(srcFileName: string, destFileName: string): boolean {
    return checkSdkReturn(
      this.native.Copy(srcFileName, destFileName),
      'FileSystem:Copy .emmylua/FileSystem.d.lua:48 #1',
      { kind: 'boolean' },
    )
  }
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
  public Delete(fileName: string): boolean {
    return checkSdkReturn(
      this.native.Delete(fileName),
      'FileSystem:Delete .emmylua/FileSystem.d.lua:59 #1',
      { kind: 'boolean' },
    )
  }
  public SetLastModifiedTime(fileName: string, newTime: number): boolean {
    return checkSdkReturn(
      this.native.SetLastModifiedTime(fileName, newTime),
      'FileSystem:SetLastModifiedTime .emmylua/FileSystem.d.lua:64 #1',
      { kind: 'boolean' },
    )
  }
  public GetCurrentDir(): string {
    return checkSdkReturn(
      this.native.GetCurrentDir(),
      'FileSystem:GetCurrentDir .emmylua/FileSystem.d.lua:67 #1',
      { kind: 'string' },
    )
  }
  public GetExecuteConsoleCommands(): boolean {
    return checkSdkReturn(
      this.native.GetExecuteConsoleCommands(),
      'FileSystem:GetExecuteConsoleCommands .emmylua/FileSystem.d.lua:70 #1',
      { kind: 'boolean' },
    )
  }
  public HasRegisteredPaths(): boolean {
    return checkSdkReturn(
      this.native.HasRegisteredPaths(),
      'FileSystem:HasRegisteredPaths .emmylua/FileSystem.d.lua:73 #1',
      { kind: 'boolean' },
    )
  }
  public CheckAccess(pathName: string): boolean {
    return checkSdkReturn(
      this.native.CheckAccess(pathName),
      'FileSystem:CheckAccess .emmylua/FileSystem.d.lua:77 #1',
      { kind: 'boolean' },
    )
  }
  public GetLastModifiedTime(fileName: string): number {
    return checkSdkReturn(
      this.native.GetLastModifiedTime(fileName),
      'FileSystem:GetLastModifiedTime .emmylua/FileSystem.d.lua:81 #1',
      { kind: 'integer' },
    )
  }
  public FileExists(fileName: string): boolean {
    return checkSdkReturn(
      this.native.FileExists(fileName),
      'FileSystem:FileExists .emmylua/FileSystem.d.lua:85 #1',
      { kind: 'boolean' },
    )
  }
  public DirExists(pathName: string): boolean {
    return checkSdkReturn(
      this.native.DirExists(pathName),
      'FileSystem:DirExists .emmylua/FileSystem.d.lua:89 #1',
      { kind: 'boolean' },
    )
  }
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
  public GetProgramDir(): string {
    return checkSdkReturn(
      this.native.GetProgramDir(),
      'FileSystem:GetProgramDir .emmylua/FileSystem.d.lua:99 #1',
      { kind: 'string' },
    )
  }
  public GetUserDocumentsDir(): string {
    return checkSdkReturn(
      this.native.GetUserDocumentsDir(),
      'FileSystem:GetUserDocumentsDir .emmylua/FileSystem.d.lua:102 #1',
      { kind: 'string' },
    )
  }
  public GetAppPreferencesDir(org: string, app: string): string {
    return checkSdkReturn(
      this.native.GetAppPreferencesDir(org, app),
      'FileSystem:GetAppPreferencesDir .emmylua/FileSystem.d.lua:107 #1',
      { kind: 'string' },
    )
  }
  public GetTemporaryDir(): string {
    return checkSdkReturn(
      this.native.GetTemporaryDir(),
      'FileSystem:GetTemporaryDir .emmylua/FileSystem.d.lua:110 #1',
      { kind: 'string' },
    )
  }
  public HasPersistentFS(): boolean {
    return checkSdkReturn(
      this.native.HasPersistentFS(),
      'FileSystem:HasPersistentFS .emmylua/FileSystem.d.lua:113 #1',
      { kind: 'boolean' },
    )
  }
}
export type FileSystem = FileSystemInstance
export const fileSystem: FileSystem = FileSystemInstance.wrap(Raw.fileSystem)

/**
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
  public get vertexShaderDefines(): string {
    return this.native.vertexShaderDefines
  }
  public set vertexShaderDefines(value: string) {
    this.native.vertexShaderDefines = value
  }
  public get pixelShaderDefines(): string {
    return this.native.pixelShaderDefines
  }
  public set pixelShaderDefines(value: string) {
    this.native.pixelShaderDefines = value
  }
  public get cullMode(): number {
    return this.native.cullMode
  }
  public set cullMode(value: number) {
    this.native.cullMode = value
  }
  public get shadowCullMode(): number {
    return this.native.shadowCullMode
  }
  public set shadowCullMode(value: number) {
    this.native.shadowCullMode = value
  }
  public get fillMode(): number {
    return this.native.fillMode
  }
  public set fillMode(value: number) {
    this.native.fillMode = value
  }
  public get alphaToCoverage(): boolean {
    return this.native.alphaToCoverage
  }
  public set alphaToCoverage(value: boolean) {
    this.native.alphaToCoverage = value
  }
  public get lineAntiAlias(): boolean {
    return this.native.lineAntiAlias
  }
  public set lineAntiAlias(value: boolean) {
    this.native.lineAntiAlias = value
  }
  public get renderOrder(): number {
    return this.native.renderOrder
  }
  public set renderOrder(value: number) {
    this.native.renderOrder = value
  }
  public get occlusion(): boolean {
    return this.native.occlusion
  }
  public set occlusion(value: boolean) {
    this.native.occlusion = value
  }
  public get specular(): boolean {
    return this.native.specular
  }
  public SetNumTechniques(num: number): void {
    const [result] = this.native.SetNumTechniques(num)
    checkSdkReturn(result, 'Material:SetNumTechniques .emmylua/Material.d.lua:31 #1', {
      kind: 'nil',
    })
  }
  public SetSurfaceShader(resourceName: string): boolean {
    return checkSdkReturn(
      this.native.SetSurfaceShader(resourceName),
      'Material:SetSurfaceShader .emmylua/Material.d.lua:46 #1',
      { kind: 'boolean' },
    )
  }
  public SetVertexShaderDefines(defines: string): void {
    const [result] = this.native.SetVertexShaderDefines(defines)
    checkSdkReturn(result, 'Material:SetVertexShaderDefines .emmylua/Material.d.lua:50 #1', {
      kind: 'nil',
    })
  }
  public SetPixelShaderDefines(defines: string): void {
    const [result] = this.native.SetPixelShaderDefines(defines)
    checkSdkReturn(result, 'Material:SetPixelShaderDefines .emmylua/Material.d.lua:54 #1', {
      kind: 'nil',
    })
  }
  public SetShaderParameterAnimationWrapMode(name: string, wrapMode: number): void {
    const [result] = this.native.SetShaderParameterAnimationWrapMode(name, wrapMode)
    checkSdkReturn(
      result,
      'Material:SetShaderParameterAnimationWrapMode .emmylua/Material.d.lua:75 #1',
      { kind: 'nil' },
    )
  }
  public SetShaderParameterAnimationSpeed(name: string, speed: number): void {
    const [result] = this.native.SetShaderParameterAnimationSpeed(name, speed)
    checkSdkReturn(
      result,
      'Material:SetShaderParameterAnimationSpeed .emmylua/Material.d.lua:80 #1',
      { kind: 'nil' },
    )
  }
  public SetTexture(unit: number, texture: Texture): void {
    const [result] = this.native.SetTexture(unit, texture.native)
    checkSdkReturn(result, 'Material:SetTexture .emmylua/Material.d.lua:85 #1', { kind: 'nil' })
  }
  public SetSurfaceTexture(sourceName: string, texture: Texture): boolean {
    return checkSdkReturn(
      this.native.SetSurfaceTexture(sourceName, texture.native),
      'Material:SetSurfaceTexture .emmylua/Material.d.lua:90 #1',
      { kind: 'boolean' },
    )
  }
  public SetUVTransform(offset: Vector2, rotation: number, repeat_: Vector2): void {
    const [result] = this.native.SetUVTransform(offset.native, rotation, repeat_.native)
    checkSdkReturn(result, 'Material:SetUVTransform .emmylua/Material.d.lua:96 #1', { kind: 'nil' })
  }
  public SetUVTiling(tiling: Vector2): void {
    const [result] = this.native.SetUVTiling(tiling.native)
    checkSdkReturn(result, 'Material:SetUVTiling .emmylua/Material.d.lua:106 #1', { kind: 'nil' })
  }
  public SetUVOffset(offset: Vector2): void {
    const [result] = this.native.SetUVOffset(offset.native)
    checkSdkReturn(result, 'Material:SetUVOffset .emmylua/Material.d.lua:110 #1', { kind: 'nil' })
  }
  public SetUVSpeed(speed: Vector2): void {
    const [result] = this.native.SetUVSpeed(speed.native)
    checkSdkReturn(result, 'Material:SetUVSpeed .emmylua/Material.d.lua:114 #1', { kind: 'nil' })
  }
  public SetTexRotation(rotate: number): void {
    const [result] = this.native.SetTexRotation(rotate)
    checkSdkReturn(result, 'Material:SetTexRotation .emmylua/Material.d.lua:118 #1', {
      kind: 'nil',
    })
  }
  public GetUVTiling(): Vector2 {
    return Vector2Instance.wrap(
      checkSdkReturn(
        this.native.GetUVTiling(),
        'Material:GetUVTiling .emmylua/Material.d.lua:121 #1',
        { kind: 'Vector2', classes: ['Vector2'] },
      ),
    )
  }
  public GetUVOffset(): Vector2 {
    return Vector2Instance.wrap(
      checkSdkReturn(
        this.native.GetUVOffset(),
        'Material:GetUVOffset .emmylua/Material.d.lua:124 #1',
        { kind: 'Vector2', classes: ['Vector2'] },
      ),
    )
  }
  public GetUVSpeed(): Vector2 {
    return Vector2Instance.wrap(
      checkSdkReturn(
        this.native.GetUVSpeed(),
        'Material:GetUVSpeed .emmylua/Material.d.lua:127 #1',
        { kind: 'Vector2', classes: ['Vector2'] },
      ),
    )
  }
  public GetTexRotation(): number {
    return checkSdkReturn(
      this.native.GetTexRotation(),
      'Material:GetTexRotation .emmylua/Material.d.lua:130 #1',
      { kind: 'number' },
    )
  }
  public SetCullMode(mode: number): void {
    const [result] = this.native.SetCullMode(mode)
    checkSdkReturn(result, 'Material:SetCullMode .emmylua/Material.d.lua:134 #1', { kind: 'nil' })
  }
  public SetShadowCullMode(mode: number): void {
    const [result] = this.native.SetShadowCullMode(mode)
    checkSdkReturn(result, 'Material:SetShadowCullMode .emmylua/Material.d.lua:138 #1', {
      kind: 'nil',
    })
  }
  public SetFillMode(mode: number): void {
    const [result] = this.native.SetFillMode(mode)
    checkSdkReturn(result, 'Material:SetFillMode .emmylua/Material.d.lua:142 #1', { kind: 'nil' })
  }
  public SetAlphaToCoverage(enable: boolean): void {
    const [result] = this.native.SetAlphaToCoverage(enable)
    checkSdkReturn(result, 'Material:SetAlphaToCoverage .emmylua/Material.d.lua:150 #1', {
      kind: 'nil',
    })
  }
  public SetLineAntiAlias(enable: boolean): void {
    const [result] = this.native.SetLineAntiAlias(enable)
    checkSdkReturn(result, 'Material:SetLineAntiAlias .emmylua/Material.d.lua:154 #1', {
      kind: 'nil',
    })
  }
  public SetRenderOrder(renderOrder: number): void {
    const [result] = this.native.SetRenderOrder(renderOrder)
    checkSdkReturn(result, 'Material:SetRenderOrder .emmylua/Material.d.lua:158 #1', {
      kind: 'nil',
    })
  }
  public SetOcclusion(enable: boolean): void {
    const [result] = this.native.SetOcclusion(enable)
    checkSdkReturn(result, 'Material:SetOcclusion .emmylua/Material.d.lua:162 #1', { kind: 'nil' })
  }
  public RemoveShaderParameter(name: string): void {
    const [result] = this.native.RemoveShaderParameter(name)
    checkSdkReturn(result, 'Material:RemoveShaderParameter .emmylua/Material.d.lua:170 #1', {
      kind: 'nil',
    })
  }
  public ClearShaderParameters(): void {
    const [result] = this.native.ClearShaderParameters()
    checkSdkReturn(result, 'Material:ClearShaderParameters .emmylua/Material.d.lua:173 #1', {
      kind: 'nil',
    })
  }
  public ClearUnusedShaderParameters(): void {
    const [result] = this.native.ClearUnusedShaderParameters()
    checkSdkReturn(result, 'Material:ClearUnusedShaderParameters .emmylua/Material.d.lua:176 #1', {
      kind: 'nil',
    })
  }
  public SaveJSON(dest: JSONValue): boolean {
    return checkSdkReturn(
      this.native.SaveJSON(dest.native),
      'Material:SaveJSON .emmylua/Material.d.lua:180 #1',
      { kind: 'boolean' },
    )
  }
  public LoadJSON(source: JSONValue): boolean {
    return checkSdkReturn(
      this.native.LoadJSON(source.native),
      'Material:LoadJSON .emmylua/Material.d.lua:188 #1',
      { kind: 'boolean' },
    )
  }
  public ReleaseShaders(): void {
    const [result] = this.native.ReleaseShaders()
    checkSdkReturn(result, 'Material:ReleaseShaders .emmylua/Material.d.lua:191 #1', {
      kind: 'nil',
    })
  }
  public Clone(...options: [cloneName?: string]): Material {
    return MaterialInstance.wrap(
      checkSdkReturn(
        this.native.Clone(...options),
        'Material:Clone .emmylua/Material.d.lua:195 #1',
        { kind: 'Material', classes: ['Material'] },
      ),
    )
  }
  public SortTechniques(): void {
    const [result] = this.native.SortTechniques()
    checkSdkReturn(result, 'Material:SortTechniques .emmylua/Material.d.lua:198 #1', {
      kind: 'nil',
    })
  }
  public MarkForAuxView(frameNumber: number): void {
    const [result] = this.native.MarkForAuxView(frameNumber)
    checkSdkReturn(result, 'Material:MarkForAuxView .emmylua/Material.d.lua:202 #1', {
      kind: 'nil',
    })
  }
  public GetNumTechniques(): number {
    return checkSdkReturn(
      this.native.GetNumTechniques(),
      'Material:GetNumTechniques .emmylua/Material.d.lua:205 #1',
      { kind: 'integer' },
    )
  }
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
  public GetVertexShaderDefines(): string {
    return checkSdkReturn(
      this.native.GetVertexShaderDefines(),
      'Material:GetVertexShaderDefines .emmylua/Material.d.lua:228 #1',
      { kind: 'string' },
    )
  }
  public GetPixelShaderDefines(): string {
    return checkSdkReturn(
      this.native.GetPixelShaderDefines(),
      'Material:GetPixelShaderDefines .emmylua/Material.d.lua:231 #1',
      { kind: 'string' },
    )
  }
  public GetShaderParameterAnimationWrapMode(name: string): number {
    return checkSdkReturn(
      this.native.GetShaderParameterAnimationWrapMode(name),
      'Material:GetShaderParameterAnimationWrapMode .emmylua/Material.d.lua:239 #1',
      { kind: 'integer' },
    )
  }
  public GetShaderParameterAnimationSpeed(name: string): number {
    return checkSdkReturn(
      this.native.GetShaderParameterAnimationSpeed(name),
      'Material:GetShaderParameterAnimationSpeed .emmylua/Material.d.lua:243 #1',
      { kind: 'number' },
    )
  }
  public GetCullMode(): number {
    return checkSdkReturn(
      this.native.GetCullMode(),
      'Material:GetCullMode .emmylua/Material.d.lua:246 #1',
      { kind: 'integer' },
    )
  }
  public GetShadowCullMode(): number {
    return checkSdkReturn(
      this.native.GetShadowCullMode(),
      'Material:GetShadowCullMode .emmylua/Material.d.lua:249 #1',
      { kind: 'integer' },
    )
  }
  public GetFillMode(): number {
    return checkSdkReturn(
      this.native.GetFillMode(),
      'Material:GetFillMode .emmylua/Material.d.lua:252 #1',
      { kind: 'integer' },
    )
  }
  public GetAlphaToCoverage(): boolean {
    return checkSdkReturn(
      this.native.GetAlphaToCoverage(),
      'Material:GetAlphaToCoverage .emmylua/Material.d.lua:258 #1',
      { kind: 'boolean' },
    )
  }
  public GetLineAntiAlias(): boolean {
    return checkSdkReturn(
      this.native.GetLineAntiAlias(),
      'Material:GetLineAntiAlias .emmylua/Material.d.lua:261 #1',
      { kind: 'boolean' },
    )
  }
  public GetRenderOrder(): number {
    return checkSdkReturn(
      this.native.GetRenderOrder(),
      'Material:GetRenderOrder .emmylua/Material.d.lua:264 #1',
      { kind: 'number' },
    )
  }
  public GetOcclusion(): boolean {
    return checkSdkReturn(
      this.native.GetOcclusion(),
      'Material:GetOcclusion .emmylua/Material.d.lua:267 #1',
      { kind: 'boolean' },
    )
  }
  public GetSpecular(): boolean {
    return checkSdkReturn(
      this.native.GetSpecular(),
      'Material:GetSpecular .emmylua/Material.d.lua:270 #1',
      { kind: 'boolean' },
    )
  }
  public get depthBias(): BiasParameters {
    return BiasParametersInstance.wrap(this.native.depthBias)
  }
  public SetTechnique(
    index: number,
    tech: Technique,
    ...options: [qualityLevel?: number, lodDistance?: number]
  ): void {
    const [result] = this.native.SetTechnique(index, tech.native, ...options)
    checkSdkReturn(result, 'Material:SetTechnique .emmylua/Material.d.lua:38 #1', { kind: 'nil' })
  }
  public GetShaderParameter(name: string): Variant {
    return VariantInstance.wrap(
      checkSdkReturn(
        this.native.GetShaderParameter(name),
        'Material:GetShaderParameter .emmylua/Material.d.lua:63 #1',
        { kind: 'Variant', classes: ['Variant'] },
      ),
    )
  }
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
  public SetDepthBias(parameters: BiasParameters): void {
    const [result] = this.native.SetDepthBias(parameters.native)
    checkSdkReturn(result, 'Material:SetDepthBias .emmylua/Material.d.lua:146 #1', { kind: 'nil' })
  }
  public GetTechnique(index: number): Technique {
    return TechniqueInstance.wrap(
      checkSdkReturn(
        this.native.GetTechnique(index),
        'Material:GetTechnique .emmylua/Material.d.lua:209 #1',
        { kind: 'Technique', classes: ['Technique'] },
      ),
    )
  }
  public GetSurfaceShader(): SurfaceShader {
    return SurfaceShaderInstance.wrap(
      checkSdkReturn(
        this.native.GetSurfaceShader(),
        'Material:GetSurfaceShader .emmylua/Material.d.lua:212 #1',
        { kind: 'SurfaceShader', classes: ['SurfaceShader'] },
      ),
    )
  }
  public GetPass(index: number, passName: string): Pass {
    return PassInstance.wrap(
      checkSdkReturn(
        this.native.GetPass(index, passName),
        'Material:GetPass .emmylua/Material.d.lua:217 #1',
        { kind: 'Pass', classes: ['Pass'] },
      ),
    )
  }
  public GetShaderParameterAnimation(name: string): ValueAnimation {
    return ValueAnimationInstance.wrap(
      checkSdkReturn(
        this.native.GetShaderParameterAnimation(name),
        'Material:GetShaderParameterAnimation .emmylua/Material.d.lua:235 #1',
        { kind: 'ValueAnimation', classes: ['ValueAnimation'] },
      ),
    )
  }
  public GetDepthBias(): BiasParameters {
    return BiasParametersInstance.wrap(
      checkSdkReturn(
        this.native.GetDepthBias(),
        'Material:GetDepthBias .emmylua/Material.d.lua:255 #1',
        { kind: 'BiasParameters', classes: ['BiasParameters'] },
      ),
    )
  }
  public static new(): Material {
    return MaterialInstance.wrap(
      checkSdkReturn(Raw.Material.new(), 'Material.new .emmylua/Material.d.lua:27 #1', {
        kind: 'Material',
        classes: ['Material'],
      }),
    )
  }
  public SaveJSONByFileName(fileName: string): boolean {
    return checkSdkReturn(
      this.native.SaveJSON(fileName),
      'Material:SaveJSON .emmylua/Material.d.lua:184 #1',
      { kind: 'boolean' },
    )
  }
  public SetSurfaceShaderBySurfaceShader(shader: SurfaceShader): boolean {
    return checkSdkReturn(
      this.native.SetSurfaceShader(shader.native),
      'Material:SetSurfaceShader .emmylua/Material.d.lua:42 #1',
      { kind: 'boolean' },
    )
  }

  public SetShaderParameter(name: string, value: Variant): void {
    const [result] = this.native.SetShaderParameter(name, value.native)
    checkSdkReturn(result, 'Material:SetShaderParameter .emmylua/Material.d.lua:59 #1', {
      kind: 'nil',
    })
  }

  public SetUVTransformByRepeat_(offset: Vector2, rotation: number, repeat_: number): void {
    const [result] = this.native.SetUVTransform(offset.native, rotation, repeat_)
    checkSdkReturn(result, 'Material:SetUVTransform .emmylua/Material.d.lua:102 #1', {
      kind: 'nil',
    })
  }
}
export type Material = MaterialInstance
export function Material(): Material {
  return MaterialInstance.wrap(
    checkSdkReturn(Raw.Material(), 'Material .emmylua/Material.d.lua:12 #1', {
      kind: 'Material',
      classes: ['Material'],
    }),
  )
}

/**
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
  public get boundingBox(): BoundingBox {
    return BoundingBoxInstance.wrap(this.native.boundingBox)
  }
  public set boundingBox(value: BoundingBox) {
    this.native.boundingBox = value.native
  }
  public get numGeometries(): number {
    return this.native.numGeometries
  }
  public set numGeometries(value: number) {
    this.native.numGeometries = value
  }
  public get numMorphs(): number {
    return this.native.numMorphs
  }
  public Clone(...options: [cloneName?: string]): Model {
    return ModelInstance.wrap(
      checkSdkReturn(this.native.Clone(...options), 'Model:Clone .emmylua/Model.d.lua:23 #1', {
        kind: 'Model',
        classes: ['Model'],
      }),
    )
  }
  public SetBoundingBox(box: BoundingBox): void {
    const [result] = this.native.SetBoundingBox(box.native)
    checkSdkReturn(result, 'Model:SetBoundingBox .emmylua/Model.d.lua:27 #1', { kind: 'nil' })
  }
  public SetNumGeometries(num: number): void {
    const [result] = this.native.SetNumGeometries(num)
    checkSdkReturn(result, 'Model:SetNumGeometries .emmylua/Model.d.lua:41 #1', { kind: 'nil' })
  }
  public SetNumGeometryLodLevels(index: number, num: number): boolean {
    return checkSdkReturn(
      this.native.SetNumGeometryLodLevels(index, num),
      'Model:SetNumGeometryLodLevels .emmylua/Model.d.lua:46 #1',
      { kind: 'boolean' },
    )
  }
  public SetGeometryCenter(index: number, center: Vector3): boolean {
    return checkSdkReturn(
      this.native.SetGeometryCenter(index, center.native),
      'Model:SetGeometryCenter .emmylua/Model.d.lua:57 #1',
      { kind: 'boolean' },
    )
  }
  public GetBoundingBox(): BoundingBox {
    return BoundingBoxInstance.wrap(
      checkSdkReturn(
        this.native.GetBoundingBox(),
        'Model:GetBoundingBox .emmylua/Model.d.lua:60 #1',
        { kind: 'BoundingBox', classes: ['BoundingBox'] },
      ),
    )
  }
  public GetNumGeometries(): number {
    return checkSdkReturn(
      this.native.GetNumGeometries(),
      'Model:GetNumGeometries .emmylua/Model.d.lua:66 #1',
      { kind: 'integer' },
    )
  }
  public GetNumGeometryLodLevels(index: number): number {
    return checkSdkReturn(
      this.native.GetNumGeometryLodLevels(index),
      'Model:GetNumGeometryLodLevels .emmylua/Model.d.lua:70 #1',
      { kind: 'integer' },
    )
  }
  public GetGeometryCenter(index: number): Vector3 {
    return Vector3Instance.wrap(
      checkSdkReturn(
        this.native.GetGeometryCenter(index),
        'Model:GetGeometryCenter .emmylua/Model.d.lua:79 #1',
        { kind: 'Vector3', classes: ['Vector3'] },
      ),
    )
  }
  public GetNumMorphs(): number {
    return checkSdkReturn(
      this.native.GetNumMorphs(),
      'Model:GetNumMorphs .emmylua/Model.d.lua:82 #1',
      { kind: 'integer' },
    )
  }
  public GetMorphRangeStart(bufferIndex: number): number {
    return checkSdkReturn(
      this.native.GetMorphRangeStart(bufferIndex),
      'Model:GetMorphRangeStart .emmylua/Model.d.lua:101 #1',
      { kind: 'integer' },
    )
  }
  public GetMorphRangeCount(bufferIndex: number): number {
    return checkSdkReturn(
      this.native.GetMorphRangeCount(bufferIndex),
      'Model:GetMorphRangeCount .emmylua/Model.d.lua:105 #1',
      { kind: 'integer' },
    )
  }
  public get skeleton(): Skeleton {
    return SkeletonInstance.wrap(this.native.skeleton)
  }
  public SetIndexBuffers(buffers: ReadonlyArray<IndexBuffer>): boolean {
    return checkSdkReturn(
      this.native.SetIndexBuffers(buffers.map((v) => v.native)),
      'Model:SetIndexBuffers .emmylua/Model.d.lua:37 #1',
      { kind: 'boolean' },
    )
  }
  public SetGeometry(index: number, lodLevel: number, geometry: Geometry): boolean {
    return checkSdkReturn(
      this.native.SetGeometry(index, lodLevel, geometry.native),
      'Model:SetGeometry .emmylua/Model.d.lua:52 #1',
      { kind: 'boolean' },
    )
  }
  public GetSkeleton(): Skeleton {
    return SkeletonInstance.wrap(
      checkSdkReturn(this.native.GetSkeleton(), 'Model:GetSkeleton .emmylua/Model.d.lua:63 #1', {
        kind: 'Skeleton',
        classes: ['Skeleton'],
      }),
    )
  }
  public GetGeometry(index: number, lodLevel: number): Geometry {
    return GeometryInstance.wrap(
      checkSdkReturn(
        this.native.GetGeometry(index, lodLevel),
        'Model:GetGeometry .emmylua/Model.d.lua:75 #1',
        { kind: 'Geometry', classes: ['Geometry'] },
      ),
    )
  }
  public static new(): Model {
    return ModelInstance.wrap(
      checkSdkReturn(Raw.Model.new(), 'Model.new .emmylua/Model.d.lua:19 #1', {
        kind: 'Model',
        classes: ['Model'],
      }),
    )
  }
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
export type Model = ModelInstance
export function Model(): Model {
  return ModelInstance.wrap(
    checkSdkReturn(Raw.Model(), 'Model .emmylua/Model.d.lua:12 #1', {
      kind: 'Model',
      classes: ['Model'],
    }),
  )
}

/**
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
  public get animationName(): string {
    return this.native.animationName
  }
  public set animationName(value: string) {
    this.native.animationName = value
  }
  public get length(): number {
    return this.native.length
  }
  public set length(value: number) {
    this.native.length = value
  }
  public get numTracks(): number {
    return this.native.numTracks
  }
  public get numTriggers(): number {
    return this.native.numTriggers
  }
  public SetAnimationName(name: string): void {
    const [result] = this.native.SetAnimationName(name)
    checkSdkReturn(result, 'Animation:SetAnimationName .emmylua/Animation.d.lua:72 #1', {
      kind: 'nil',
    })
  }
  public SetLength(length: number): void {
    const [result] = this.native.SetLength(length)
    checkSdkReturn(result, 'Animation:SetLength .emmylua/Animation.d.lua:76 #1', { kind: 'nil' })
  }
  public RemoveTrack(name: string): boolean {
    return checkSdkReturn(
      this.native.RemoveTrack(name),
      'Animation:RemoveTrack .emmylua/Animation.d.lua:84 #1',
      { kind: 'boolean' },
    )
  }
  public RemoveAllTracks(): void {
    const [result] = this.native.RemoveAllTracks()
    checkSdkReturn(result, 'Animation:RemoveAllTracks .emmylua/Animation.d.lua:87 #1', {
      kind: 'nil',
    })
  }
  public RemoveTrigger(index: number): void {
    const [result] = this.native.RemoveTrigger(index)
    checkSdkReturn(result, 'Animation:RemoveTrigger .emmylua/Animation.d.lua:106 #1', {
      kind: 'nil',
    })
  }
  public RemoveAllTriggers(): void {
    const [result] = this.native.RemoveAllTriggers()
    checkSdkReturn(result, 'Animation:RemoveAllTriggers .emmylua/Animation.d.lua:109 #1', {
      kind: 'nil',
    })
  }
  public Clone(...options: [cloneName?: string]): Animation {
    return AnimationInstance.wrap(
      checkSdkReturn(
        this.native.Clone(...options),
        'Animation:Clone .emmylua/Animation.d.lua:113 #1',
        { kind: 'Animation', classes: ['Animation'] },
      ),
    )
  }
  public GetAnimationName(): string {
    return checkSdkReturn(
      this.native.GetAnimationName(),
      'Animation:GetAnimationName .emmylua/Animation.d.lua:116 #1',
      { kind: 'string' },
    )
  }
  public GetLength(): number {
    return checkSdkReturn(
      this.native.GetLength(),
      'Animation:GetLength .emmylua/Animation.d.lua:119 #1',
      { kind: 'number' },
    )
  }
  public GetNumTracks(): number {
    return checkSdkReturn(
      this.native.GetNumTracks(),
      'Animation:GetNumTracks .emmylua/Animation.d.lua:122 #1',
      { kind: 'integer' },
    )
  }
  public GetNumTriggers(): number {
    return checkSdkReturn(
      this.native.GetNumTriggers(),
      'Animation:GetNumTriggers .emmylua/Animation.d.lua:137 #1',
      { kind: 'integer' },
    )
  }
  public CreateTrack(name: string): AnimationTrack {
    return AnimationTrackInstance.wrap(
      checkSdkReturn(
        this.native.CreateTrack(name),
        'Animation:CreateTrack .emmylua/Animation.d.lua:80 #1',
        { kind: 'AnimationTrack', classes: ['AnimationTrack'] },
      ),
    )
  }
  public SetTrigger(index: number, trigger: AnimationTriggerPoint): void {
    const [result] = this.native.SetTrigger(index, trigger.native)
    checkSdkReturn(result, 'Animation:SetTrigger .emmylua/Animation.d.lua:92 #1', { kind: 'nil' })
  }
  public GetTrigger(index: number): AnimationTriggerPoint {
    return AnimationTriggerPointInstance.wrap(
      checkSdkReturn(
        this.native.GetTrigger(index),
        'Animation:GetTrigger .emmylua/Animation.d.lua:141 #1',
        { kind: 'AnimationTriggerPoint', classes: ['AnimationTriggerPoint'] },
      ),
    )
  }
  public static new(): Animation {
    return AnimationInstance.wrap(
      checkSdkReturn(Raw.Animation.new(), 'Animation.new .emmylua/Animation.d.lua:68 #1', {
        kind: 'Animation',
        classes: ['Animation'],
      }),
    )
  }
  public AddTrigger(trigger: AnimationTriggerPoint): void {
    const [result] = this.native.AddTrigger(trigger.native)
    checkSdkReturn(result, 'Animation:AddTrigger .emmylua/Animation.d.lua:96 #1', { kind: 'nil' })
  }
  public GetTrack(name: string): AnimationTrack {
    return AnimationTrackInstance.wrap(
      checkSdkReturn(
        this.native.GetTrack(name),
        'Animation:GetTrack .emmylua/Animation.d.lua:126 #1',
        { kind: 'AnimationTrack', classes: ['AnimationTrack'] },
      ),
    )
  }
  public AddTriggerByTime(time: number, timeIsNormalized: boolean, data: Variant): void {
    const [result] = this.native.AddTrigger(time, timeIsNormalized, data.native)
    checkSdkReturn(result, 'Animation:AddTrigger .emmylua/Animation.d.lua:102 #1', { kind: 'nil' })
  }

  public GetTrackByHash(nameHash: StringHash): AnimationTrack {
    return AnimationTrackInstance.wrap(
      checkSdkReturn(
        this.native.GetTrack(nameHash.native),
        'Animation:GetTrack .emmylua/Animation.d.lua:130 #1',
        { kind: 'AnimationTrack', classes: ['AnimationTrack'] },
      ),
    )
  }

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
export type Animation = AnimationInstance
export function Animation(): Animation {
  return AnimationInstance.wrap(
    checkSdkReturn(Raw.Animation(), 'Animation .emmylua/Animation.d.lua:61 #1', {
      kind: 'Animation',
      classes: ['Animation'],
    }),
  )
}

/**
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
  public SetData(face: number, image: Image, ...options: [useAlpha?: boolean]): boolean {
    return checkSdkReturn(
      this.native.SetData(face, image.native, ...options),
      'TextureCube:SetData .emmylua/TextureCube.d.lua:22 #1',
      { kind: 'boolean' },
    )
  }
  public GetImage(face: number): Image {
    return ImageInstance.wrap(
      checkSdkReturn(
        this.native.GetImage(face),
        'TextureCube:GetImage .emmylua/TextureCube.d.lua:26 #1',
        { kind: 'Image', classes: ['Image'] },
      ),
    )
  }
  public static new(): TextureCube {
    return TextureCubeInstance.wrap(
      checkSdkReturn(Raw.TextureCube.new(), 'TextureCube.new .emmylua/TextureCube.d.lua:9 #1', {
        kind: 'TextureCube',
        classes: ['TextureCube'],
      }),
    )
  }
}
export type TextureCube = TextureCubeInstance
export function TextureCube(): TextureCube {
  return TextureCubeInstance.wrap(
    checkSdkReturn(Raw.TextureCube(), 'TextureCube .emmylua/TextureCube.d.lua:6 #1', {
      kind: 'TextureCube',
      classes: ['TextureCube'],
    }),
  )
}

/**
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
  public FromString(source: string): boolean {
    return checkSdkReturn(
      this.native.FromString(source),
      'XMLFile:FromString .emmylua/XMLFile.d.lua:13 #1',
      { kind: 'boolean' },
    )
  }
  public ToString(...options: [indentation?: string]): string {
    return checkSdkReturn(
      this.native.ToString(...options),
      'XMLFile:ToString .emmylua/XMLFile.d.lua:29 #1',
      { kind: 'string' },
    )
  }
  public Patch(patchFile: XMLFile): void {
    const [result] = this.native.Patch(patchFile.native)
    checkSdkReturn(result, 'XMLFile:Patch .emmylua/XMLFile.d.lua:33 #1', { kind: 'nil' })
  }
  public Save(fileName: string, ...options: [indentation?: string]): boolean {
    return checkSdkReturn(
      this.native.Save(fileName, ...options),
      'XMLFile:Save .emmylua/XMLFile.d.lua:42 #1',
      { kind: 'boolean' },
    )
  }
  public CreateRoot(...options: [name?: string]): XMLElement {
    return XMLElementInstance.wrap(
      checkSdkReturn(
        this.native.CreateRoot(...options),
        'XMLFile:CreateRoot .emmylua/XMLFile.d.lua:17 #1',
        { kind: 'XMLElement', classes: ['XMLElement'] },
      ),
    )
  }
  public GetOrCreateRoot(...options: [name?: string]): XMLElement {
    return XMLElementInstance.wrap(
      checkSdkReturn(
        this.native.GetOrCreateRoot(...options),
        'XMLFile:GetOrCreateRoot .emmylua/XMLFile.d.lua:21 #1',
        { kind: 'XMLElement', classes: ['XMLElement'] },
      ),
    )
  }
  public GetRoot(...options: [name?: string]): XMLElement {
    return XMLElementInstance.wrap(
      checkSdkReturn(
        this.native.GetRoot(...options),
        'XMLFile:GetRoot .emmylua/XMLFile.d.lua:25 #1',
        { kind: 'XMLElement', classes: ['XMLElement'] },
      ),
    )
  }
  public static new(): XMLFile {
    return XMLFileInstance.wrap(
      checkSdkReturn(Raw.XMLFile.new(), 'XMLFile.new .emmylua/XMLFile.d.lua:9 #1', {
        kind: 'XMLFile',
        classes: ['XMLFile'],
      }),
    )
  }
  public PatchByXMLElement(patchElement: XMLElement): void {
    const [result] = this.native.Patch(patchElement.native)
    checkSdkReturn(result, 'XMLFile:Patch .emmylua/XMLFile.d.lua:37 #1', { kind: 'nil' })
  }
}
export type XMLFile = XMLFileInstance
export function XMLFile(): XMLFile {
  return XMLFileInstance.wrap(
    checkSdkReturn(Raw.XMLFile(), 'XMLFile .emmylua/XMLFile.d.lua:6 #1', {
      kind: 'XMLFile',
      classes: ['XMLFile'],
    }),
  )
}

/**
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
  public FromString(source: string): boolean {
    return checkSdkReturn(
      this.native.FromString(source),
      'JSONFile:FromString .emmylua/JSONFile.d.lua:13 #1',
      { kind: 'boolean' },
    )
  }
  public ToString(...options: [indendation?: string]): string {
    return checkSdkReturn(
      this.native.ToString(...options),
      'JSONFile:ToString .emmylua/JSONFile.d.lua:17 #1',
      { kind: 'string' },
    )
  }
  public GetRoot(): JSONValue {
    return JSONValueInstance.wrap(
      checkSdkReturn(this.native.GetRoot(), 'JSONFile:GetRoot .emmylua/JSONFile.d.lua:20 #1', {
        kind: 'JSONValue',
        classes: ['JSONValue'],
      }),
    )
  }
  public Save(fileName: string, ...options: [indentation?: string]): boolean {
    return checkSdkReturn(
      this.native.Save(fileName, ...options),
      'JSONFile:Save .emmylua/JSONFile.d.lua:25 #1',
      { kind: 'boolean' },
    )
  }
  public static new(): JSONFile {
    return JSONFileInstance.wrap(
      checkSdkReturn(Raw.JSONFile.new(), 'JSONFile.new .emmylua/JSONFile.d.lua:9 #1', {
        kind: 'JSONFile',
        classes: ['JSONFile'],
      }),
    )
  }
}
export type JSONFile = JSONFileInstance
export function JSONFile(): JSONFile {
  return JSONFileInstance.wrap(
    checkSdkReturn(Raw.JSONFile(), 'JSONFile .emmylua/JSONFile.d.lua:6 #1', {
      kind: 'JSONFile',
      classes: ['JSONFile'],
    }),
  )
}

/**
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
  public get EMPTY(): JSONValue {
    return JSONValueInstance.wrap(this.native.EMPTY)
  }
  public get null(): boolean {
    return this.native.null
  }
  public get valueType(): number {
    return this.native.valueType
  }
  public get numberType(): number {
    return this.native.numberType
  }
  public get valueTypeName(): string {
    return this.native.valueTypeName
  }
  public get numberTypeName(): string {
    return this.native.numberTypeName
  }
  public SetBool(value: boolean): void {
    const [result] = this.native.SetBool(value)
    checkSdkReturn(result, 'JSONValue:SetBool .emmylua/JSONValue.d.lua:75 #1', {
      kind: 'nil',
    })
  }
  public SetInt(value: number): void {
    const [result] = this.native.SetInt(value)
    checkSdkReturn(result, 'JSONValue:SetInt .emmylua/JSONValue.d.lua:79 #1', {
      kind: 'nil',
    })
  }
  public SetUint(value: number): void {
    const [result] = this.native.SetUint(value)
    checkSdkReturn(result, 'JSONValue:SetUint .emmylua/JSONValue.d.lua:83 #1', {
      kind: 'nil',
    })
  }
  public SetFloat(value: number): void {
    const [result] = this.native.SetFloat(value)
    checkSdkReturn(result, 'JSONValue:SetFloat .emmylua/JSONValue.d.lua:87 #1', { kind: 'nil' })
  }
  public SetDouble(value: number): void {
    const [result] = this.native.SetDouble(value)
    checkSdkReturn(result, 'JSONValue:SetDouble .emmylua/JSONValue.d.lua:91 #1', { kind: 'nil' })
  }
  public SetString(value: string): void {
    const [result] = this.native.SetString(value)
    checkSdkReturn(result, 'JSONValue:SetString .emmylua/JSONValue.d.lua:95 #1', { kind: 'nil' })
  }
  public GetValueType(): number {
    return checkSdkReturn(
      this.native.GetValueType(),
      'JSONValue:GetValueType .emmylua/JSONValue.d.lua:114 #1',
      { kind: 'integer' },
    )
  }
  public GetNumberType(): number {
    return checkSdkReturn(
      this.native.GetNumberType(),
      'JSONValue:GetNumberType .emmylua/JSONValue.d.lua:117 #1',
      { kind: 'integer' },
    )
  }
  public GetValueTypeName(): string {
    return checkSdkReturn(
      this.native.GetValueTypeName(),
      'JSONValue:GetValueTypeName .emmylua/JSONValue.d.lua:120 #1',
      { kind: 'string' },
    )
  }
  public GetNumberTypeName(): string {
    return checkSdkReturn(
      this.native.GetNumberTypeName(),
      'JSONValue:GetNumberTypeName .emmylua/JSONValue.d.lua:123 #1',
      { kind: 'string' },
    )
  }
  public IsNull(): boolean {
    return checkSdkReturn(
      this.native.IsNull(),
      'JSONValue:IsNull .emmylua/JSONValue.d.lua:126 #1',
      { kind: 'boolean' },
    )
  }
  public IsBool(): boolean {
    return checkSdkReturn(
      this.native.IsBool(),
      'JSONValue:IsBool .emmylua/JSONValue.d.lua:129 #1',
      { kind: 'boolean' },
    )
  }
  public IsNumber(): boolean {
    return checkSdkReturn(
      this.native.IsNumber(),
      'JSONValue:IsNumber .emmylua/JSONValue.d.lua:132 #1',
      { kind: 'boolean' },
    )
  }
  public IsString(): boolean {
    return checkSdkReturn(
      this.native.IsString(),
      'JSONValue:IsString .emmylua/JSONValue.d.lua:135 #1',
      { kind: 'boolean' },
    )
  }
  public IsArray(): boolean {
    return checkSdkReturn(
      this.native.IsArray(),
      'JSONValue:IsArray .emmylua/JSONValue.d.lua:138 #1',
      { kind: 'boolean' },
    )
  }
  public IsObject(): boolean {
    return checkSdkReturn(
      this.native.IsObject(),
      'JSONValue:IsObject .emmylua/JSONValue.d.lua:141 #1',
      { kind: 'boolean' },
    )
  }
  public GetBool(): boolean {
    return checkSdkReturn(
      this.native.GetBool(),
      'JSONValue:GetBool .emmylua/JSONValue.d.lua:144 #1',
      { kind: 'boolean' },
    )
  }
  public GetInt(): number {
    return checkSdkReturn(
      this.native.GetInt(),
      'JSONValue:GetInt .emmylua/JSONValue.d.lua:147 #1',
      { kind: 'integer' },
    )
  }
  public GetUInt(): number {
    return checkSdkReturn(
      this.native.GetUInt(),
      'JSONValue:GetUInt .emmylua/JSONValue.d.lua:150 #1',
      { kind: 'integer' },
    )
  }
  public GetFloat(): number {
    return checkSdkReturn(
      this.native.GetFloat(),
      'JSONValue:GetFloat .emmylua/JSONValue.d.lua:153 #1',
      { kind: 'number' },
    )
  }
  public GetDouble(): number {
    return checkSdkReturn(
      this.native.GetDouble(),
      'JSONValue:GetDouble .emmylua/JSONValue.d.lua:156 #1',
      { kind: 'number' },
    )
  }
  public GetString(): string {
    return checkSdkReturn(
      this.native.GetString(),
      'JSONValue:GetString .emmylua/JSONValue.d.lua:159 #1',
      { kind: 'string' },
    )
  }
  public Push(value: JSONValue): void {
    const [result] = this.native.Push(value.native)
    checkSdkReturn(result, 'JSONValue:Push .emmylua/JSONValue.d.lua:175 #1', { kind: 'nil' })
  }
  public Pop(): void {
    const [result] = this.native.Pop()
    checkSdkReturn(result, 'JSONValue:Pop .emmylua/JSONValue.d.lua:178 #1', {
      kind: 'nil',
    })
  }
  public Insert(pos: number, value: JSONValue): void {
    const [result] = this.native.Insert(pos, value.native)
    checkSdkReturn(result, 'JSONValue:Insert .emmylua/JSONValue.d.lua:183 #1', { kind: 'nil' })
  }
  public Erase(pos: number, ...options: [length?: number]): void {
    const [result] = this.native.Erase(pos, ...options)
    checkSdkReturn(result, 'JSONValue:Erase .emmylua/JSONValue.d.lua:188 #1', { kind: 'nil' })
  }
  public Resize(newSize: number): void {
    const [result] = this.native.Resize(newSize)
    checkSdkReturn(result, 'JSONValue:Resize .emmylua/JSONValue.d.lua:196 #1', { kind: 'nil' })
  }
  public Size(): number {
    return checkSdkReturn(this.native.Size(), 'JSONValue:Size .emmylua/JSONValue.d.lua:199 #1', {
      kind: 'integer',
    })
  }
  public Set(key: string, value: JSONValue): void {
    const [result] = this.native.Set(key, value.native)
    checkSdkReturn(result, 'JSONValue:Set .emmylua/JSONValue.d.lua:204 #1', { kind: 'nil' })
  }
  public Get(key: string): JSONValue {
    return JSONValueInstance.wrap(
      checkSdkReturn(this.native.Get(key), 'JSONValue:Get .emmylua/JSONValue.d.lua:208 #1', {
        kind: 'JSONValue',
        classes: ['JSONValue'],
      }),
    )
  }
  public Contains(key: string): boolean {
    return checkSdkReturn(
      this.native.Contains(key),
      'JSONValue:Contains .emmylua/JSONValue.d.lua:212 #1',
      { kind: 'boolean' },
    )
  }
  public Clear(): void {
    const [result] = this.native.Clear()
    checkSdkReturn(result, 'JSONValue:Clear .emmylua/JSONValue.d.lua:215 #1', {
      kind: 'nil',
    })
  }
  public SetVariantMap(value: VariantMap): void {
    const [result] = this.native.SetVariantMap(value.native)
    checkSdkReturn(result, 'JSONValue:SetVariantMap .emmylua/JSONValue.d.lua:111 #1', {
      kind: 'nil',
    })
  }
  public GetVariant(): Variant {
    return VariantInstance.wrap(
      checkSdkReturn(
        this.native.GetVariant(),
        'JSONValue:GetVariant .emmylua/JSONValue.d.lua:168 #1',
        { kind: 'Variant', classes: ['Variant'] },
      ),
    )
  }
  public GetVariantMap(): VariantMap {
    return VariantMapInstance.wrap(
      checkSdkReturn(
        this.native.GetVariantMap(),
        'JSONValue:GetVariantMap .emmylua/JSONValue.d.lua:171 #1',
        { kind: 'VariantMap', classes: ['VariantMap'] },
      ),
    )
  }
  public static new(...args: [value: boolean]): JSONValue
  public static new(...args: [value: string]): JSONValue
  public static new(...args: [value: number]): JSONValue
  public static new(...args: [value: JSONValue]): JSONValue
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
  public SetVariant(value: Variant): void {
    const [result] = this.native.SetVariant(value.native)
    checkSdkReturn(result, 'JSONValue:SetVariant .emmylua/JSONValue.d.lua:107 #1', { kind: 'nil' })
  }

  public EraseByKey(key: string): boolean {
    return checkSdkReturn(
      this.native.Erase(key),
      'JSONValue:Erase .emmylua/JSONValue.d.lua:192 #1',
      { kind: 'boolean' },
    )
  }
}
export type JSONValue = JSONValueInstance

export function JSONValue(...args: [value: boolean]): JSONValue
export function JSONValue(...args: [value: string]): JSONValue
export function JSONValue(...args: [value: number]): JSONValue
export function JSONValue(...args: [value: JSONValue]): JSONValue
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
  public get name(): string {
    return this.native.name
  }
  public get checksum(): number {
    return this.native.checksum
  }
  public get position(): number {
    return this.native.position
  }
  public get size(): number {
    return this.native.size
  }
  public get eof(): boolean {
    return this.native.eof
  }
  public Clear(): void {
    const [result] = this.native.Clear()
    checkSdkReturn(result, 'VectorBuffer:Clear .emmylua/VectorBuffer.d.lua:25 #1', {
      kind: 'nil',
    })
  }
  public Resize(size: number): void {
    const [result] = this.native.Resize(size)
    checkSdkReturn(result, 'VectorBuffer:Resize .emmylua/VectorBuffer.d.lua:29 #1', { kind: 'nil' })
  }
  public Read(size: number): VectorBuffer {
    return VectorBufferInstance.wrap(
      checkSdkReturn(
        this.native.Read(size),
        'VectorBuffer:Read .emmylua/VectorBuffer.d.lua:39 #1',
        { kind: 'VectorBuffer', classes: ['VectorBuffer'] },
      ),
    )
  }
  public Seek(position: number): number {
    return checkSdkReturn(
      this.native.Seek(position),
      'VectorBuffer:Seek .emmylua/VectorBuffer.d.lua:43 #1',
      { kind: 'integer' },
    )
  }
  public SeekRelative(delta: number): number {
    return checkSdkReturn(
      this.native.SeekRelative(delta),
      'VectorBuffer:SeekRelative .emmylua/VectorBuffer.d.lua:47 #1',
      { kind: 'integer' },
    )
  }
  public GetName(): string {
    return checkSdkReturn(
      this.native.GetName(),
      'VectorBuffer:GetName .emmylua/VectorBuffer.d.lua:50 #1',
      { kind: 'string' },
    )
  }
  public GetChecksum(): number {
    return checkSdkReturn(
      this.native.GetChecksum(),
      'VectorBuffer:GetChecksum .emmylua/VectorBuffer.d.lua:53 #1',
      { kind: 'integer' },
    )
  }
  public GetPosition(): number {
    return checkSdkReturn(
      this.native.GetPosition(),
      'VectorBuffer:GetPosition .emmylua/VectorBuffer.d.lua:56 #1',
      { kind: 'integer' },
    )
  }
  public Tell(): number {
    return checkSdkReturn(
      this.native.Tell(),
      'VectorBuffer:Tell .emmylua/VectorBuffer.d.lua:59 #1',
      { kind: 'integer' },
    )
  }
  public GetSize(): number {
    return checkSdkReturn(
      this.native.GetSize(),
      'VectorBuffer:GetSize .emmylua/VectorBuffer.d.lua:62 #1',
      { kind: 'integer' },
    )
  }
  public IsEof(): boolean {
    return checkSdkReturn(
      this.native.IsEof(),
      'VectorBuffer:IsEof .emmylua/VectorBuffer.d.lua:65 #1',
      { kind: 'boolean' },
    )
  }
  public ReadInt(): number {
    return checkSdkReturn(
      this.native.ReadInt(),
      'VectorBuffer:ReadInt .emmylua/VectorBuffer.d.lua:68 #1',
      { kind: 'integer' },
    )
  }
  public ReadInt64(): number {
    return checkSdkReturn(
      this.native.ReadInt64(),
      'VectorBuffer:ReadInt64 .emmylua/VectorBuffer.d.lua:71 #1',
      { kind: 'integer' },
    )
  }
  public ReadShort(): number {
    return checkSdkReturn(
      this.native.ReadShort(),
      'VectorBuffer:ReadShort .emmylua/VectorBuffer.d.lua:74 #1',
      { kind: 'integer' },
    )
  }
  public ReadByte(): number {
    return checkSdkReturn(
      this.native.ReadByte(),
      'VectorBuffer:ReadByte .emmylua/VectorBuffer.d.lua:77 #1',
      { kind: 'integer' },
    )
  }
  public ReadUInt(): number {
    return checkSdkReturn(
      this.native.ReadUInt(),
      'VectorBuffer:ReadUInt .emmylua/VectorBuffer.d.lua:80 #1',
      { kind: 'integer' },
    )
  }
  public ReadUInt64(): number {
    return checkSdkReturn(
      this.native.ReadUInt64(),
      'VectorBuffer:ReadUInt64 .emmylua/VectorBuffer.d.lua:83 #1',
      { kind: 'integer' },
    )
  }
  public ReadUShort(): number {
    return checkSdkReturn(
      this.native.ReadUShort(),
      'VectorBuffer:ReadUShort .emmylua/VectorBuffer.d.lua:86 #1',
      { kind: 'integer' },
    )
  }
  public ReadUByte(): number {
    return checkSdkReturn(
      this.native.ReadUByte(),
      'VectorBuffer:ReadUByte .emmylua/VectorBuffer.d.lua:89 #1',
      { kind: 'number' },
    )
  }
  public ReadBool(): boolean {
    return checkSdkReturn(
      this.native.ReadBool(),
      'VectorBuffer:ReadBool .emmylua/VectorBuffer.d.lua:92 #1',
      { kind: 'boolean' },
    )
  }
  public ReadFloat(): number {
    return checkSdkReturn(
      this.native.ReadFloat(),
      'VectorBuffer:ReadFloat .emmylua/VectorBuffer.d.lua:95 #1',
      { kind: 'number' },
    )
  }
  public ReadDouble(): number {
    return checkSdkReturn(
      this.native.ReadDouble(),
      'VectorBuffer:ReadDouble .emmylua/VectorBuffer.d.lua:98 #1',
      { kind: 'number' },
    )
  }
  public ReadIntRect(): IntRect {
    return IntRectInstance.wrap(
      checkSdkReturn(
        this.native.ReadIntRect(),
        'VectorBuffer:ReadIntRect .emmylua/VectorBuffer.d.lua:101 #1',
        { kind: 'IntRect', classes: ['IntRect'] },
      ),
    )
  }
  public ReadIntVector2(): IntVector2 {
    return IntVector2Instance.wrap(
      checkSdkReturn(
        this.native.ReadIntVector2(),
        'VectorBuffer:ReadIntVector2 .emmylua/VectorBuffer.d.lua:104 #1',
        { kind: 'IntVector2', classes: ['IntVector2'] },
      ),
    )
  }
  public ReadIntVector3(): IntVector3 {
    return IntVector3Instance.wrap(
      checkSdkReturn(
        this.native.ReadIntVector3(),
        'VectorBuffer:ReadIntVector3 .emmylua/VectorBuffer.d.lua:107 #1',
        { kind: 'IntVector3', classes: ['IntVector3'] },
      ),
    )
  }
  public ReadRect(): Rect {
    return RectInstance.wrap(
      checkSdkReturn(
        this.native.ReadRect(),
        'VectorBuffer:ReadRect .emmylua/VectorBuffer.d.lua:110 #1',
        { kind: 'Rect', classes: ['Rect'] },
      ),
    )
  }
  public ReadVector2(): Vector2 {
    return Vector2Instance.wrap(
      checkSdkReturn(
        this.native.ReadVector2(),
        'VectorBuffer:ReadVector2 .emmylua/VectorBuffer.d.lua:113 #1',
        { kind: 'Vector2', classes: ['Vector2'] },
      ),
    )
  }
  public ReadVector3(): Vector3 {
    return Vector3Instance.wrap(
      checkSdkReturn(
        this.native.ReadVector3(),
        'VectorBuffer:ReadVector3 .emmylua/VectorBuffer.d.lua:116 #1',
        { kind: 'Vector3', classes: ['Vector3'] },
      ),
    )
  }
  public ReadPackedVector3(maxAbsCoord: number): Vector3 {
    return Vector3Instance.wrap(
      checkSdkReturn(
        this.native.ReadPackedVector3(maxAbsCoord),
        'VectorBuffer:ReadPackedVector3 .emmylua/VectorBuffer.d.lua:120 #1',
        { kind: 'Vector3', classes: ['Vector3'] },
      ),
    )
  }
  public ReadVector4(): Vector4 {
    return Vector4Instance.wrap(
      checkSdkReturn(
        this.native.ReadVector4(),
        'VectorBuffer:ReadVector4 .emmylua/VectorBuffer.d.lua:123 #1',
        { kind: 'Vector4', classes: ['Vector4'] },
      ),
    )
  }
  public ReadQuaternion(): Quaternion {
    return QuaternionInstance.wrap(
      checkSdkReturn(
        this.native.ReadQuaternion(),
        'VectorBuffer:ReadQuaternion .emmylua/VectorBuffer.d.lua:126 #1',
        { kind: 'Quaternion', classes: ['Quaternion'] },
      ),
    )
  }
  public ReadPackedQuaternion(): Quaternion {
    return QuaternionInstance.wrap(
      checkSdkReturn(
        this.native.ReadPackedQuaternion(),
        'VectorBuffer:ReadPackedQuaternion .emmylua/VectorBuffer.d.lua:129 #1',
        { kind: 'Quaternion', classes: ['Quaternion'] },
      ),
    )
  }
  public ReadMatrix3(): Matrix3 {
    return Matrix3Instance.wrap(
      checkSdkReturn(
        this.native.ReadMatrix3(),
        'VectorBuffer:ReadMatrix3 .emmylua/VectorBuffer.d.lua:132 #1',
        { kind: 'Matrix3', classes: ['Matrix3'] },
      ),
    )
  }
  public ReadMatrix3x4(): Matrix3x4 {
    return Matrix3x4Instance.wrap(
      checkSdkReturn(
        this.native.ReadMatrix3x4(),
        'VectorBuffer:ReadMatrix3x4 .emmylua/VectorBuffer.d.lua:135 #1',
        { kind: 'Matrix3x4', classes: ['Matrix3x4'] },
      ),
    )
  }
  public ReadMatrix4(): Matrix4 {
    return Matrix4Instance.wrap(
      checkSdkReturn(
        this.native.ReadMatrix4(),
        'VectorBuffer:ReadMatrix4 .emmylua/VectorBuffer.d.lua:138 #1',
        { kind: 'Matrix4', classes: ['Matrix4'] },
      ),
    )
  }
  public ReadColor(): Color {
    return ColorInstance.wrap(
      checkSdkReturn(
        this.native.ReadColor(),
        'VectorBuffer:ReadColor .emmylua/VectorBuffer.d.lua:141 #1',
        { kind: 'Color', classes: ['Color'] },
      ),
    )
  }
  public ReadBoundingBox(): BoundingBox {
    return BoundingBoxInstance.wrap(
      checkSdkReturn(
        this.native.ReadBoundingBox(),
        'VectorBuffer:ReadBoundingBox .emmylua/VectorBuffer.d.lua:144 #1',
        { kind: 'BoundingBox', classes: ['BoundingBox'] },
      ),
    )
  }
  public ReadString(): string {
    return checkSdkReturn(
      this.native.ReadString(),
      'VectorBuffer:ReadString .emmylua/VectorBuffer.d.lua:147 #1',
      { kind: 'string' },
    )
  }
  public ReadFileID(): string {
    return checkSdkReturn(
      this.native.ReadFileID(),
      'VectorBuffer:ReadFileID .emmylua/VectorBuffer.d.lua:150 #1',
      { kind: 'string' },
    )
  }
  public ReadBuffer(): VectorBuffer {
    return VectorBufferInstance.wrap(
      checkSdkReturn(
        this.native.ReadBuffer(),
        'VectorBuffer:ReadBuffer .emmylua/VectorBuffer.d.lua:156 #1',
        { kind: 'VectorBuffer', classes: ['VectorBuffer'] },
      ),
    )
  }
  public ReadVLE(): number {
    return checkSdkReturn(
      this.native.ReadVLE(),
      'VectorBuffer:ReadVLE .emmylua/VectorBuffer.d.lua:178 #1',
      { kind: 'integer' },
    )
  }
  public ReadNetID(): number {
    return checkSdkReturn(
      this.native.ReadNetID(),
      'VectorBuffer:ReadNetID .emmylua/VectorBuffer.d.lua:181 #1',
      { kind: 'integer' },
    )
  }
  public ReadLine(): string {
    return checkSdkReturn(
      this.native.ReadLine(),
      'VectorBuffer:ReadLine .emmylua/VectorBuffer.d.lua:184 #1',
      { kind: 'string' },
    )
  }
  public Write(buffer: VectorBuffer): number {
    return checkSdkReturn(
      this.native.Write(buffer.native),
      'VectorBuffer:Write .emmylua/VectorBuffer.d.lua:188 #1',
      { kind: 'integer' },
    )
  }
  public WriteInt(value: number): boolean {
    return checkSdkReturn(
      this.native.WriteInt(value),
      'VectorBuffer:WriteInt .emmylua/VectorBuffer.d.lua:192 #1',
      { kind: 'boolean' },
    )
  }
  public WriteInt64(value: number): boolean {
    return checkSdkReturn(
      this.native.WriteInt64(value),
      'VectorBuffer:WriteInt64 .emmylua/VectorBuffer.d.lua:196 #1',
      { kind: 'boolean' },
    )
  }
  public WriteShort(value: number): boolean {
    return checkSdkReturn(
      this.native.WriteShort(value),
      'VectorBuffer:WriteShort .emmylua/VectorBuffer.d.lua:200 #1',
      { kind: 'boolean' },
    )
  }
  public WriteByte(value: number): boolean {
    return checkSdkReturn(
      this.native.WriteByte(value),
      'VectorBuffer:WriteByte .emmylua/VectorBuffer.d.lua:204 #1',
      { kind: 'boolean' },
    )
  }
  public WriteUInt(value: number): boolean {
    return checkSdkReturn(
      this.native.WriteUInt(value),
      'VectorBuffer:WriteUInt .emmylua/VectorBuffer.d.lua:208 #1',
      { kind: 'boolean' },
    )
  }
  public WriteUInt64(value: number): boolean {
    return checkSdkReturn(
      this.native.WriteUInt64(value),
      'VectorBuffer:WriteUInt64 .emmylua/VectorBuffer.d.lua:212 #1',
      { kind: 'boolean' },
    )
  }
  public WriteUShort(value: number): boolean {
    return checkSdkReturn(
      this.native.WriteUShort(value),
      'VectorBuffer:WriteUShort .emmylua/VectorBuffer.d.lua:216 #1',
      { kind: 'boolean' },
    )
  }
  public WriteUByte(value: number): boolean {
    return checkSdkReturn(
      this.native.WriteUByte(value),
      'VectorBuffer:WriteUByte .emmylua/VectorBuffer.d.lua:220 #1',
      { kind: 'boolean' },
    )
  }
  public WriteBool(value: boolean): boolean {
    return checkSdkReturn(
      this.native.WriteBool(value),
      'VectorBuffer:WriteBool .emmylua/VectorBuffer.d.lua:224 #1',
      { kind: 'boolean' },
    )
  }
  public WriteFloat(value: number): boolean {
    return checkSdkReturn(
      this.native.WriteFloat(value),
      'VectorBuffer:WriteFloat .emmylua/VectorBuffer.d.lua:228 #1',
      { kind: 'boolean' },
    )
  }
  public WriteDouble(value: number): boolean {
    return checkSdkReturn(
      this.native.WriteDouble(value),
      'VectorBuffer:WriteDouble .emmylua/VectorBuffer.d.lua:232 #1',
      { kind: 'boolean' },
    )
  }
  public WriteIntRect(value: IntRect): boolean {
    return checkSdkReturn(
      this.native.WriteIntRect(value.native),
      'VectorBuffer:WriteIntRect .emmylua/VectorBuffer.d.lua:236 #1',
      { kind: 'boolean' },
    )
  }
  public WriteIntVector2(value: IntVector2): boolean {
    return checkSdkReturn(
      this.native.WriteIntVector2(value.native),
      'VectorBuffer:WriteIntVector2 .emmylua/VectorBuffer.d.lua:240 #1',
      { kind: 'boolean' },
    )
  }
  public WriteIntVector3(value: IntVector3): boolean {
    return checkSdkReturn(
      this.native.WriteIntVector3(value.native),
      'VectorBuffer:WriteIntVector3 .emmylua/VectorBuffer.d.lua:244 #1',
      { kind: 'boolean' },
    )
  }
  public WriteRect(value: Rect): boolean {
    return checkSdkReturn(
      this.native.WriteRect(value.native),
      'VectorBuffer:WriteRect .emmylua/VectorBuffer.d.lua:248 #1',
      { kind: 'boolean' },
    )
  }
  public WriteVector2(value: Vector2): boolean {
    return checkSdkReturn(
      this.native.WriteVector2(value.native),
      'VectorBuffer:WriteVector2 .emmylua/VectorBuffer.d.lua:252 #1',
      { kind: 'boolean' },
    )
  }
  public WriteVector3(value: Vector3): boolean {
    return checkSdkReturn(
      this.native.WriteVector3(value.native),
      'VectorBuffer:WriteVector3 .emmylua/VectorBuffer.d.lua:256 #1',
      { kind: 'boolean' },
    )
  }
  public WritePackedVector3(value: Vector3, maxAbsCoord: number): boolean {
    return checkSdkReturn(
      this.native.WritePackedVector3(value.native, maxAbsCoord),
      'VectorBuffer:WritePackedVector3 .emmylua/VectorBuffer.d.lua:261 #1',
      { kind: 'boolean' },
    )
  }
  public WriteVector4(value: Vector4): boolean {
    return checkSdkReturn(
      this.native.WriteVector4(value.native),
      'VectorBuffer:WriteVector4 .emmylua/VectorBuffer.d.lua:265 #1',
      { kind: 'boolean' },
    )
  }
  public WriteQuaternion(value: Quaternion): boolean {
    return checkSdkReturn(
      this.native.WriteQuaternion(value.native),
      'VectorBuffer:WriteQuaternion .emmylua/VectorBuffer.d.lua:269 #1',
      { kind: 'boolean' },
    )
  }
  public WritePackedQuaternion(value: Quaternion): boolean {
    return checkSdkReturn(
      this.native.WritePackedQuaternion(value.native),
      'VectorBuffer:WritePackedQuaternion .emmylua/VectorBuffer.d.lua:273 #1',
      { kind: 'boolean' },
    )
  }
  public WriteMatrix3(value: Matrix3): boolean {
    return checkSdkReturn(
      this.native.WriteMatrix3(value.native),
      'VectorBuffer:WriteMatrix3 .emmylua/VectorBuffer.d.lua:277 #1',
      { kind: 'boolean' },
    )
  }
  public WriteMatrix3x4(value: Matrix3x4): boolean {
    return checkSdkReturn(
      this.native.WriteMatrix3x4(value.native),
      'VectorBuffer:WriteMatrix3x4 .emmylua/VectorBuffer.d.lua:281 #1',
      { kind: 'boolean' },
    )
  }
  public WriteMatrix4(value: Matrix4): boolean {
    return checkSdkReturn(
      this.native.WriteMatrix4(value.native),
      'VectorBuffer:WriteMatrix4 .emmylua/VectorBuffer.d.lua:285 #1',
      { kind: 'boolean' },
    )
  }
  public WriteColor(value: Color): boolean {
    return checkSdkReturn(
      this.native.WriteColor(value.native),
      'VectorBuffer:WriteColor .emmylua/VectorBuffer.d.lua:289 #1',
      { kind: 'boolean' },
    )
  }
  public WriteBoundingBox(value: BoundingBox): boolean {
    return checkSdkReturn(
      this.native.WriteBoundingBox(value.native),
      'VectorBuffer:WriteBoundingBox .emmylua/VectorBuffer.d.lua:293 #1',
      { kind: 'boolean' },
    )
  }
  public WriteString(value: string): boolean {
    return checkSdkReturn(
      this.native.WriteString(value),
      'VectorBuffer:WriteString .emmylua/VectorBuffer.d.lua:297 #1',
      { kind: 'boolean' },
    )
  }
  public WriteFileID(value: string): boolean {
    return checkSdkReturn(
      this.native.WriteFileID(value),
      'VectorBuffer:WriteFileID .emmylua/VectorBuffer.d.lua:301 #1',
      { kind: 'boolean' },
    )
  }
  public WriteBuffer(buffer: VectorBuffer): boolean {
    return checkSdkReturn(
      this.native.WriteBuffer(buffer.native),
      'VectorBuffer:WriteBuffer .emmylua/VectorBuffer.d.lua:309 #1',
      { kind: 'boolean' },
    )
  }
  public WriteVLE(value: number): boolean {
    return checkSdkReturn(
      this.native.WriteVLE(value),
      'VectorBuffer:WriteVLE .emmylua/VectorBuffer.d.lua:337 #1',
      { kind: 'boolean' },
    )
  }
  public WriteNetID(value: number): boolean {
    return checkSdkReturn(
      this.native.WriteNetID(value),
      'VectorBuffer:WriteNetID .emmylua/VectorBuffer.d.lua:341 #1',
      { kind: 'boolean' },
    )
  }
  public WriteLine(value: string): boolean {
    return checkSdkReturn(
      this.native.WriteLine(value),
      'VectorBuffer:WriteLine .emmylua/VectorBuffer.d.lua:345 #1',
      { kind: 'boolean' },
    )
  }
  public SetData(source: Deserializer, size: number): void {
    const [result] = this.native.SetData(source.native, size)
    checkSdkReturn(result, 'VectorBuffer:SetData .emmylua/VectorBuffer.d.lua:22 #1', {
      kind: 'nil',
    })
  }
  public ReadResourceRef(): ResourceRef {
    return ResourceRefInstance.wrap(
      checkSdkReturn(
        this.native.ReadResourceRef(),
        'VectorBuffer:ReadResourceRef .emmylua/VectorBuffer.d.lua:159 #1',
        { kind: 'ResourceRef', classes: ['ResourceRef'] },
      ),
    )
  }
  public ReadResourceRefList(): ResourceRefList {
    return ResourceRefListInstance.wrap(
      checkSdkReturn(
        this.native.ReadResourceRefList(),
        'VectorBuffer:ReadResourceRefList .emmylua/VectorBuffer.d.lua:162 #1',
        { kind: 'ResourceRefList', classes: ['ResourceRefList'] },
      ),
    )
  }
  public ReadVariantMap(): VariantMap {
    return VariantMapInstance.wrap(
      checkSdkReturn(
        this.native.ReadVariantMap(),
        'VectorBuffer:ReadVariantMap .emmylua/VectorBuffer.d.lua:175 #1',
        { kind: 'VariantMap', classes: ['VariantMap'] },
      ),
    )
  }
  public WriteResourceRef(value: ResourceRef): boolean {
    return checkSdkReturn(
      this.native.WriteResourceRef(value.native),
      'VectorBuffer:WriteResourceRef .emmylua/VectorBuffer.d.lua:313 #1',
      { kind: 'boolean' },
    )
  }
  public WriteResourceRefList(value: ResourceRefList): boolean {
    return checkSdkReturn(
      this.native.WriteResourceRefList(value.native),
      'VectorBuffer:WriteResourceRefList .emmylua/VectorBuffer.d.lua:317 #1',
      { kind: 'boolean' },
    )
  }
  public WriteVariantMap(value: VariantMap): boolean {
    return checkSdkReturn(
      this.native.WriteVariantMap(value.native),
      'VectorBuffer:WriteVariantMap .emmylua/VectorBuffer.d.lua:333 #1',
      { kind: 'boolean' },
    )
  }
  public static new(source: Deserializer, size: number): VectorBuffer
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
  public ReadVariant(): Variant {
    return VariantInstance.wrap(
      checkSdkReturn(
        this.native.ReadVariant(),
        'VectorBuffer:ReadVariant .emmylua/VectorBuffer.d.lua:165 #1',
        { kind: 'Variant', classes: ['Variant'] },
      ),
    )
  }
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

  public ReadVariantByType(typeValue: number): Variant {
    return VariantInstance.wrap(
      checkSdkReturn(
        this.native.ReadVariant(typeValue),
        'VectorBuffer:ReadVariant .emmylua/VectorBuffer.d.lua:169 #1',
        { kind: 'Variant', classes: ['Variant'] },
      ),
    )
  }

  public WriteStringHash(value: string): boolean {
    return checkSdkReturn(
      this.native.WriteStringHash(value),
      'VectorBuffer:WriteStringHash .emmylua/VectorBuffer.d.lua:305 #1',
      { kind: 'boolean' },
    )
  }

  public WriteVariant(value: Variant): boolean {
    return checkSdkReturn(
      this.native.WriteVariant(value.native),
      'VectorBuffer:WriteVariant .emmylua/VectorBuffer.d.lua:321 #1',
      { kind: 'boolean' },
    )
  }

  public WriteVariantData(value: Variant): boolean {
    return checkSdkReturn(
      this.native.WriteVariantData(value.native),
      'VectorBuffer:WriteVariantData .emmylua/VectorBuffer.d.lua:325 #1',
      { kind: 'boolean' },
    )
  }

  public ReadVariantVector(): ReadonlyArray<VariantInstance> {
    return checkSdkReturn(
      this.native.ReadVariantVector(),
      'VectorBuffer:ReadVariantVector .emmylua/VectorBuffer.d.lua:172 #1',
      { kind: 'array', element: { kind: 'Variant', classes: ['Variant'] } },
    ).map((value) => VariantInstance.wrap(value))
  }

  public WriteVariantVector(value: ReadonlyArray<VariantInstance>): boolean {
    return checkSdkReturn(
      this.native.WriteVariantVector(value.map((value) => value.native)),
      'VectorBuffer:WriteVariantVector .emmylua/VectorBuffer.d.lua:329 #1',
      { kind: 'boolean' },
    )
  }
}
export type VectorBuffer = VectorBufferInstance

export function VectorBuffer(source: Deserializer, size: number): VectorBuffer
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

export function GetAudio(): Audio {
  return AudioInstance.wrap(
    checkSdkReturn(Raw.GetAudio(), 'GetAudio .emmylua/Audio.d.lua:172 #1', {
      kind: 'Audio',
      classes: ['Audio'],
    }),
  )
}
export function CompressVectorBuffer(src: VectorBuffer): VectorBuffer {
  return VectorBufferInstance.wrap(
    checkSdkReturn(
      Raw.CompressVectorBuffer(src.native),
      'CompressVectorBuffer .emmylua/Compression.d.lua:7 #1',
      { kind: 'VectorBuffer', classes: ['VectorBuffer'] },
    ),
  )
}
export function DecompressVectorBuffer(src: VectorBuffer): VectorBuffer {
  return VectorBufferInstance.wrap(
    checkSdkReturn(
      Raw.DecompressVectorBuffer(src.native),
      'DecompressVectorBuffer .emmylua/Compression.d.lua:11 #1',
      { kind: 'VectorBuffer', classes: ['VectorBuffer'] },
    ),
  )
}
export function GetFileSystem(): FileSystem {
  return FileSystemInstance.wrap(
    checkSdkReturn(Raw.GetFileSystem(), 'GetFileSystem .emmylua/FileSystem.d.lua:169 #1', {
      kind: 'FileSystem',
      classes: ['FileSystem'],
    }),
  )
}
export function GetCache(): ResourceCache {
  return ResourceCacheInstance.wrap(
    checkSdkReturn(Raw.GetCache(), 'GetCache .emmylua/ResourceCache.d.lua:137 #1', {
      kind: 'ResourceCache',
      classes: ['ResourceCache'],
    }),
  )
}

interface ResourceTypes {
  readonly Animation: Animation
  readonly AnimationSet2D: AnimationSet2D
  readonly BlendSpaceResource: BlendSpaceResource
  readonly CPUTexture: CPUTexture
  readonly CascadeParticleSystem: CascadeParticleSystem
  readonly ColorLUT: ColorLUT
  readonly Font: Font
  readonly Image: Image
  readonly JSONFile: JSONFile
  readonly Material: Material
  readonly Model: Model
  readonly ObjectAnimation: ObjectAnimation
  readonly ParticleEffect: ParticleEffect
  readonly ParticleEffect2D: ParticleEffect2D
  readonly PrefabResource: PrefabResource
  readonly Resource: Resource
  readonly ResourceWithMetadata: ResourceWithMetadata
  readonly Sound: Sound
  readonly Sprite2D: Sprite2D
  readonly SpriteSheet2D: SpriteSheet2D
  readonly SurfaceShader: SurfaceShader
  readonly SvgResource: SvgResource
  readonly Technique: Technique
  readonly Texture: Texture
  readonly Texture2D: Texture2D
  readonly Texture2DArray: Texture2DArray
  readonly Texture3D: Texture3D
  readonly TextureCube: TextureCube
  readonly TmxFile2D: TmxFile2D
  readonly ValueAnimation: ValueAnimation
  readonly VideoTexture: VideoTexture
  readonly VoxelModel: VoxelModel
  readonly XMLFile: XMLFile
}
/**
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
  public get numAnimations(): number {
    return this.native.numAnimations
  }
  public GetNumAnimations(): number {
    return checkSdkReturn(
      this.native.GetNumAnimations(),
      'AnimationSet2D:GetNumAnimations .emmylua/AnimationSet2D.d.lua:9 #1',
      { kind: 'integer' },
    )
  }
  public GetAnimation(index: number): string {
    return checkSdkReturn(
      this.native.GetAnimation(index),
      'AnimationSet2D:GetAnimation .emmylua/AnimationSet2D.d.lua:13 #1',
      { kind: 'string' },
    )
  }
}
export type AnimationSet2D = AnimationSet2DInstance

/**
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
export type BlendSpaceResource = BlendSpaceResourceInstance

/**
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
  public get format(): number {
    return this.native.format
  }
  public get width(): number {
    return this.native.width
  }
  public get height(): number {
    return this.native.height
  }
  public get numMips(): number {
    return this.native.numMips
  }
  public GetFormat(): number {
    return checkSdkReturn(
      this.native.GetFormat(),
      'CPUTexture:GetFormat .emmylua/CPUTexture.d.lua:14 #1',
      { kind: 'integer' },
    )
  }
  public GetWidth(): number {
    return checkSdkReturn(
      this.native.GetWidth(),
      'CPUTexture:GetWidth .emmylua/CPUTexture.d.lua:18 #1',
      { kind: 'integer' },
    )
  }
  public GetHeight(): number {
    return checkSdkReturn(
      this.native.GetHeight(),
      'CPUTexture:GetHeight .emmylua/CPUTexture.d.lua:22 #1',
      { kind: 'integer' },
    )
  }
  public GetNumMips(): number {
    return checkSdkReturn(
      this.native.GetNumMips(),
      'CPUTexture:GetNumMips .emmylua/CPUTexture.d.lua:26 #1',
      { kind: 'integer' },
    )
  }
  public SaveNPY(filePath: string, ...options: [level?: number]): boolean {
    return checkSdkReturn(
      this.native.SaveNPY(filePath, ...options),
      'CPUTexture:SaveNPY .emmylua/CPUTexture.d.lua:33 #1',
      { kind: 'boolean' },
    )
  }
}
export type CPUTexture = CPUTextureInstance

/**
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
  public GetNumEmitters(): number {
    return checkSdkReturn(
      this.native.GetNumEmitters(),
      'CascadeParticleSystem:GetNumEmitters .emmylua/CascadeParticleSystem.d.lua:8 #1',
      { kind: 'integer' },
    )
  }
}
export type CascadeParticleSystem = CascadeParticleSystemResource

/**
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
  public get texture3D(): Texture3D {
    return Texture3DInstance.wrap(this.native.texture3D)
  }
  public get texture2DStrip(): Texture2D {
    return Texture2DInstance.wrap(this.native.texture2DStrip)
  }
  public get size(): number {
    return this.native.size
  }
  public get format(): number {
    return this.native.format
  }
  public get title(): string {
    return this.native.title
  }
  public GetTexture3D(): Texture3D {
    return Texture3DInstance.wrap(
      checkSdkReturn(
        this.native.GetTexture3D(),
        'ColorLUT:GetTexture3D .emmylua/ColorLUT.d.lua:21 #1',
        { kind: 'Texture3D', classes: ['Texture3D'] },
      ),
    )
  }
  public GetTexture2DStrip(): Texture2D {
    return Texture2DInstance.wrap(
      checkSdkReturn(
        this.native.GetTexture2DStrip(),
        'ColorLUT:GetTexture2DStrip .emmylua/ColorLUT.d.lua:24 #1',
        { kind: 'Texture2D', classes: ['Texture2D', 'VideoTexture'] },
      ),
    )
  }
  public GetSize(): number {
    return checkSdkReturn(this.native.GetSize(), 'ColorLUT:GetSize .emmylua/ColorLUT.d.lua:27 #1', {
      kind: 'integer',
    })
  }
  public GetFormat(): number {
    return checkSdkReturn(
      this.native.GetFormat(),
      'ColorLUT:GetFormat .emmylua/ColorLUT.d.lua:30 #1',
      { kind: 'integer' },
    )
  }
  public GetTitle(): string {
    return checkSdkReturn(
      this.native.GetTitle(),
      'ColorLUT:GetTitle .emmylua/ColorLUT.d.lua:33 #1',
      { kind: 'string' },
    )
  }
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
export type ColorLUT = ColorLUTInstance

/**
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
  public get absoluteGlyphOffset(): IntVector2 {
    return IntVector2Instance.wrap(this.native.absoluteGlyphOffset)
  }
  public set absoluteGlyphOffset(value: IntVector2) {
    this.native.absoluteGlyphOffset = value.native
  }
  public get scaledGlyphOffset(): Vector2 {
    return Vector2Instance.wrap(this.native.scaledGlyphOffset)
  }
  public set scaledGlyphOffset(value: Vector2) {
    this.native.scaledGlyphOffset = value.native
  }
  public get fontType(): number {
    return this.native.fontType
  }
  public SetAbsoluteGlyphOffset(offset: IntVector2): void {
    const [result] = this.native.SetAbsoluteGlyphOffset(offset.native)
    checkSdkReturn(result, 'Font:SetAbsoluteGlyphOffset .emmylua/Font.d.lua:24 #1', { kind: 'nil' })
  }
  public SetScaledGlyphOffset(offset: Vector2): void {
    const [result] = this.native.SetScaledGlyphOffset(offset.native)
    checkSdkReturn(result, 'Font:SetScaledGlyphOffset .emmylua/Font.d.lua:28 #1', { kind: 'nil' })
  }
  public GetAbsoluteGlyphOffset(): IntVector2 {
    return IntVector2Instance.wrap(
      checkSdkReturn(
        this.native.GetAbsoluteGlyphOffset(),
        'Font:GetAbsoluteGlyphOffset .emmylua/Font.d.lua:31 #1',
        { kind: 'IntVector2', classes: ['IntVector2'] },
      ),
    )
  }
  public GetScaledGlyphOffset(): Vector2 {
    return Vector2Instance.wrap(
      checkSdkReturn(
        this.native.GetScaledGlyphOffset(),
        'Font:GetScaledGlyphOffset .emmylua/Font.d.lua:34 #1',
        { kind: 'Vector2', classes: ['Vector2'] },
      ),
    )
  }
  public GetTotalGlyphOffset(pointSize: number): IntVector2 {
    return IntVector2Instance.wrap(
      checkSdkReturn(
        this.native.GetTotalGlyphOffset(pointSize),
        'Font:GetTotalGlyphOffset .emmylua/Font.d.lua:38 #1',
        { kind: 'IntVector2', classes: ['IntVector2'] },
      ),
    )
  }
  public GetFontType(): number {
    return checkSdkReturn(this.native.GetFontType(), 'Font:GetFontType .emmylua/Font.d.lua:41 #1', {
      kind: 'integer',
    })
  }
  public IsSDFFont(): boolean {
    return checkSdkReturn(this.native.IsSDFFont(), 'Font:IsSDFFont .emmylua/Font.d.lua:44 #1', {
      kind: 'boolean',
    })
  }
}
export type Font = FontInstance

/**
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
  public RemoveAttributeAnimation(name: string): void {
    const [result] = this.native.RemoveAttributeAnimation(name)
    checkSdkReturn(
      result,
      'ObjectAnimation:RemoveAttributeAnimation .emmylua/ObjectAnimation.d.lua:30 #1',
      { kind: 'nil' },
    )
  }
  public GetAttributeAnimation(name: string): ValueAnimation {
    return ValueAnimationInstance.wrap(
      checkSdkReturn(
        this.native.GetAttributeAnimation(name),
        'ObjectAnimation:GetAttributeAnimation .emmylua/ObjectAnimation.d.lua:38 #1',
        { kind: 'ValueAnimation', classes: ['ValueAnimation'] },
      ),
    )
  }
  public GetAttributeAnimationWrapMode(name: string): number {
    return checkSdkReturn(
      this.native.GetAttributeAnimationWrapMode(name),
      'ObjectAnimation:GetAttributeAnimationWrapMode .emmylua/ObjectAnimation.d.lua:42 #1',
      { kind: 'integer' },
    )
  }
  public GetAttributeAnimationSpeed(name: string): number {
    return checkSdkReturn(
      this.native.GetAttributeAnimationSpeed(name),
      'ObjectAnimation:GetAttributeAnimationSpeed .emmylua/ObjectAnimation.d.lua:46 #1',
      { kind: 'number' },
    )
  }
  public static new(): ObjectAnimation {
    return ObjectAnimationInstance.wrap(
      checkSdkReturn(
        Raw.ObjectAnimation.new(),
        'ObjectAnimation.new .emmylua/ObjectAnimation.d.lua:19 #1',
        { kind: 'ObjectAnimation', classes: ['ObjectAnimation'] },
      ),
    )
  }
  public RemoveAttributeAnimationByValueAnimation(attributeAnimation: ValueAnimation): void {
    const [result] = this.native.RemoveAttributeAnimation(attributeAnimation.native)
    checkSdkReturn(
      result,
      'ObjectAnimation:RemoveAttributeAnimation .emmylua/ObjectAnimation.d.lua:34 #1',
      { kind: 'nil' },
    )
  }
}
export type ObjectAnimation = ObjectAnimationInstance
export function ObjectAnimation(): ObjectAnimation {
  return ObjectAnimationInstance.wrap(
    checkSdkReturn(Raw.ObjectAnimation(), 'ObjectAnimation .emmylua/ObjectAnimation.d.lua:16 #1', {
      kind: 'ObjectAnimation',
      classes: ['ObjectAnimation'],
    }),
  )
}

/**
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
  public get material(): Material {
    return MaterialInstance.wrap(this.native.material)
  }
  public set material(value: Material) {
    this.native.material = value.native
  }
  public get numParticles(): number {
    return this.native.numParticles
  }
  public set numParticles(value: number) {
    this.native.numParticles = value
  }
  public get updateInvisible(): boolean {
    return this.native.updateInvisible
  }
  public set updateInvisible(value: boolean) {
    this.native.updateInvisible = value
  }
  public get relative(): boolean {
    return this.native.relative
  }
  public set relative(value: boolean) {
    this.native.relative = value
  }
  public get scaled(): boolean {
    return this.native.scaled
  }
  public set scaled(value: boolean) {
    this.native.scaled = value
  }
  public get sorted(): boolean {
    return this.native.sorted
  }
  public set sorted(value: boolean) {
    this.native.sorted = value
  }
  public get fixedScreenSize(): boolean {
    return this.native.fixedScreenSize
  }
  public set fixedScreenSize(value: boolean) {
    this.native.fixedScreenSize = value
  }
  public get animationLodBias(): number {
    return this.native.animationLodBias
  }
  public set animationLodBias(value: number) {
    this.native.animationLodBias = value
  }
  public get emitterType(): number {
    return this.native.emitterType
  }
  public set emitterType(value: number) {
    this.native.emitterType = value
  }
  public get emitterSize(): Vector3 {
    return Vector3Instance.wrap(this.native.emitterSize)
  }
  public set emitterSize(value: Vector3) {
    this.native.emitterSize = value.native
  }
  public get minDirection(): Vector3 {
    return Vector3Instance.wrap(this.native.minDirection)
  }
  public set minDirection(value: Vector3) {
    this.native.minDirection = value.native
  }
  public get maxDirection(): Vector3 {
    return Vector3Instance.wrap(this.native.maxDirection)
  }
  public set maxDirection(value: Vector3) {
    this.native.maxDirection = value.native
  }
  public get constantForce(): Vector3 {
    return Vector3Instance.wrap(this.native.constantForce)
  }
  public set constantForce(value: Vector3) {
    this.native.constantForce = value.native
  }
  public get dampingForce(): number {
    return this.native.dampingForce
  }
  public set dampingForce(value: number) {
    this.native.dampingForce = value
  }
  public get activeTime(): number {
    return this.native.activeTime
  }
  public set activeTime(value: number) {
    this.native.activeTime = value
  }
  public get inactiveTime(): number {
    return this.native.inactiveTime
  }
  public set inactiveTime(value: number) {
    this.native.inactiveTime = value
  }
  public get minEmissionRate(): number {
    return this.native.minEmissionRate
  }
  public set minEmissionRate(value: number) {
    this.native.minEmissionRate = value
  }
  public get maxEmissionRate(): number {
    return this.native.maxEmissionRate
  }
  public set maxEmissionRate(value: number) {
    this.native.maxEmissionRate = value
  }
  public get minParticleSize(): Vector2 {
    return Vector2Instance.wrap(this.native.minParticleSize)
  }
  public set minParticleSize(value: Vector2) {
    this.native.minParticleSize = value.native
  }
  public get maxParticleSize(): Vector2 {
    return Vector2Instance.wrap(this.native.maxParticleSize)
  }
  public set maxParticleSize(value: Vector2) {
    this.native.maxParticleSize = value.native
  }
  public get minTimeToLive(): number {
    return this.native.minTimeToLive
  }
  public set minTimeToLive(value: number) {
    this.native.minTimeToLive = value
  }
  public get maxTimeToLive(): number {
    return this.native.maxTimeToLive
  }
  public set maxTimeToLive(value: number) {
    this.native.maxTimeToLive = value
  }
  public get minVelocity(): number {
    return this.native.minVelocity
  }
  public set minVelocity(value: number) {
    this.native.minVelocity = value
  }
  public get maxVelocity(): number {
    return this.native.maxVelocity
  }
  public set maxVelocity(value: number) {
    this.native.maxVelocity = value
  }
  public get minRotation(): number {
    return this.native.minRotation
  }
  public set minRotation(value: number) {
    this.native.minRotation = value
  }
  public get maxRotation(): number {
    return this.native.maxRotation
  }
  public set maxRotation(value: number) {
    this.native.maxRotation = value
  }
  public get minRotationSpeed(): number {
    return this.native.minRotationSpeed
  }
  public set minRotationSpeed(value: number) {
    this.native.minRotationSpeed = value
  }
  public get maxRotationSpeed(): number {
    return this.native.maxRotationSpeed
  }
  public set maxRotationSpeed(value: number) {
    this.native.maxRotationSpeed = value
  }
  public get sizeAdd(): number {
    return this.native.sizeAdd
  }
  public set sizeAdd(value: number) {
    this.native.sizeAdd = value
  }
  public get sizeMul(): number {
    return this.native.sizeMul
  }
  public set sizeMul(value: number) {
    this.native.sizeMul = value
  }
  public get numColorFrames(): number {
    return this.native.numColorFrames
  }
  public set numColorFrames(value: number) {
    this.native.numColorFrames = value
  }
  public get numTextureFrames(): number {
    return this.native.numTextureFrames
  }
  public set numTextureFrames(value: number) {
    this.native.numTextureFrames = value
  }
  public SetMaterial(material: Material): void {
    const [result] = this.native.SetMaterial(material.native)
    checkSdkReturn(result, 'ParticleEffect:SetMaterial .emmylua/ParticleEffect.d.lua:84 #1', {
      kind: 'nil',
    })
  }
  public SetNumParticles(num: number): void {
    const [result] = this.native.SetNumParticles(num)
    checkSdkReturn(result, 'ParticleEffect:SetNumParticles .emmylua/ParticleEffect.d.lua:88 #1', {
      kind: 'nil',
    })
  }
  public SetUpdateInvisible(enable: boolean): void {
    const [result] = this.native.SetUpdateInvisible(enable)
    checkSdkReturn(
      result,
      'ParticleEffect:SetUpdateInvisible .emmylua/ParticleEffect.d.lua:92 #1',
      { kind: 'nil' },
    )
  }
  public SetRelative(enable: boolean): void {
    const [result] = this.native.SetRelative(enable)
    checkSdkReturn(result, 'ParticleEffect:SetRelative .emmylua/ParticleEffect.d.lua:96 #1', {
      kind: 'nil',
    })
  }
  public SetScaled(enable: boolean): void {
    const [result] = this.native.SetScaled(enable)
    checkSdkReturn(result, 'ParticleEffect:SetScaled .emmylua/ParticleEffect.d.lua:100 #1', {
      kind: 'nil',
    })
  }
  public SetSorted(enable: boolean): void {
    const [result] = this.native.SetSorted(enable)
    checkSdkReturn(result, 'ParticleEffect:SetSorted .emmylua/ParticleEffect.d.lua:104 #1', {
      kind: 'nil',
    })
  }
  public SetFixedScreenSize(enable: boolean): void {
    const [result] = this.native.SetFixedScreenSize(enable)
    checkSdkReturn(
      result,
      'ParticleEffect:SetFixedScreenSize .emmylua/ParticleEffect.d.lua:108 #1',
      { kind: 'nil' },
    )
  }
  public SetAnimationLodBias(lodBias: number): void {
    const [result] = this.native.SetAnimationLodBias(lodBias)
    checkSdkReturn(
      result,
      'ParticleEffect:SetAnimationLodBias .emmylua/ParticleEffect.d.lua:112 #1',
      { kind: 'nil' },
    )
  }
  public SetEmitterType(typeValue: number): void {
    const [result] = this.native.SetEmitterType(typeValue)
    checkSdkReturn(result, 'ParticleEffect:SetEmitterType .emmylua/ParticleEffect.d.lua:116 #1', {
      kind: 'nil',
    })
  }
  public SetEmitterSize(size: Vector3): void {
    const [result] = this.native.SetEmitterSize(size.native)
    checkSdkReturn(result, 'ParticleEffect:SetEmitterSize .emmylua/ParticleEffect.d.lua:120 #1', {
      kind: 'nil',
    })
  }
  public SetMinDirection(direction: Vector3): void {
    const [result] = this.native.SetMinDirection(direction.native)
    checkSdkReturn(result, 'ParticleEffect:SetMinDirection .emmylua/ParticleEffect.d.lua:124 #1', {
      kind: 'nil',
    })
  }
  public SetMaxDirection(direction: Vector3): void {
    const [result] = this.native.SetMaxDirection(direction.native)
    checkSdkReturn(result, 'ParticleEffect:SetMaxDirection .emmylua/ParticleEffect.d.lua:128 #1', {
      kind: 'nil',
    })
  }
  public SetConstantForce(force: Vector3): void {
    const [result] = this.native.SetConstantForce(force.native)
    checkSdkReturn(result, 'ParticleEffect:SetConstantForce .emmylua/ParticleEffect.d.lua:132 #1', {
      kind: 'nil',
    })
  }
  public SetDampingForce(force: number): void {
    const [result] = this.native.SetDampingForce(force)
    checkSdkReturn(result, 'ParticleEffect:SetDampingForce .emmylua/ParticleEffect.d.lua:136 #1', {
      kind: 'nil',
    })
  }
  public SetActiveTime(time: number): void {
    const [result] = this.native.SetActiveTime(time)
    checkSdkReturn(result, 'ParticleEffect:SetActiveTime .emmylua/ParticleEffect.d.lua:140 #1', {
      kind: 'nil',
    })
  }
  public SetInactiveTime(time: number): void {
    const [result] = this.native.SetInactiveTime(time)
    checkSdkReturn(result, 'ParticleEffect:SetInactiveTime .emmylua/ParticleEffect.d.lua:144 #1', {
      kind: 'nil',
    })
  }
  public SetMinEmissionRate(rate: number): void {
    const [result] = this.native.SetMinEmissionRate(rate)
    checkSdkReturn(
      result,
      'ParticleEffect:SetMinEmissionRate .emmylua/ParticleEffect.d.lua:148 #1',
      { kind: 'nil' },
    )
  }
  public SetMaxEmissionRate(rate: number): void {
    const [result] = this.native.SetMaxEmissionRate(rate)
    checkSdkReturn(
      result,
      'ParticleEffect:SetMaxEmissionRate .emmylua/ParticleEffect.d.lua:152 #1',
      { kind: 'nil' },
    )
  }
  public SetMinParticleSize(size: Vector2): void {
    const [result] = this.native.SetMinParticleSize(size.native)
    checkSdkReturn(
      result,
      'ParticleEffect:SetMinParticleSize .emmylua/ParticleEffect.d.lua:156 #1',
      { kind: 'nil' },
    )
  }
  public SetMaxParticleSize(size: Vector2): void {
    const [result] = this.native.SetMaxParticleSize(size.native)
    checkSdkReturn(
      result,
      'ParticleEffect:SetMaxParticleSize .emmylua/ParticleEffect.d.lua:160 #1',
      { kind: 'nil' },
    )
  }
  public SetMinTimeToLive(time: number): void {
    const [result] = this.native.SetMinTimeToLive(time)
    checkSdkReturn(result, 'ParticleEffect:SetMinTimeToLive .emmylua/ParticleEffect.d.lua:164 #1', {
      kind: 'nil',
    })
  }
  public SetMaxTimeToLive(time: number): void {
    const [result] = this.native.SetMaxTimeToLive(time)
    checkSdkReturn(result, 'ParticleEffect:SetMaxTimeToLive .emmylua/ParticleEffect.d.lua:168 #1', {
      kind: 'nil',
    })
  }
  public SetMinVelocity(velocity: number): void {
    const [result] = this.native.SetMinVelocity(velocity)
    checkSdkReturn(result, 'ParticleEffect:SetMinVelocity .emmylua/ParticleEffect.d.lua:172 #1', {
      kind: 'nil',
    })
  }
  public SetMaxVelocity(velocity: number): void {
    const [result] = this.native.SetMaxVelocity(velocity)
    checkSdkReturn(result, 'ParticleEffect:SetMaxVelocity .emmylua/ParticleEffect.d.lua:176 #1', {
      kind: 'nil',
    })
  }
  public SetMinRotation(rotation: number): void {
    const [result] = this.native.SetMinRotation(rotation)
    checkSdkReturn(result, 'ParticleEffect:SetMinRotation .emmylua/ParticleEffect.d.lua:180 #1', {
      kind: 'nil',
    })
  }
  public SetMaxRotation(rotation: number): void {
    const [result] = this.native.SetMaxRotation(rotation)
    checkSdkReturn(result, 'ParticleEffect:SetMaxRotation .emmylua/ParticleEffect.d.lua:184 #1', {
      kind: 'nil',
    })
  }
  public SetMinRotationSpeed(speed: number): void {
    const [result] = this.native.SetMinRotationSpeed(speed)
    checkSdkReturn(
      result,
      'ParticleEffect:SetMinRotationSpeed .emmylua/ParticleEffect.d.lua:188 #1',
      { kind: 'nil' },
    )
  }
  public SetMaxRotationSpeed(speed: number): void {
    const [result] = this.native.SetMaxRotationSpeed(speed)
    checkSdkReturn(
      result,
      'ParticleEffect:SetMaxRotationSpeed .emmylua/ParticleEffect.d.lua:192 #1',
      { kind: 'nil' },
    )
  }
  public SetSizeAdd(sizeAdd: number): void {
    const [result] = this.native.SetSizeAdd(sizeAdd)
    checkSdkReturn(result, 'ParticleEffect:SetSizeAdd .emmylua/ParticleEffect.d.lua:196 #1', {
      kind: 'nil',
    })
  }
  public SetSizeMul(sizeMul: number): void {
    const [result] = this.native.SetSizeMul(sizeMul)
    checkSdkReturn(result, 'ParticleEffect:SetSizeMul .emmylua/ParticleEffect.d.lua:200 #1', {
      kind: 'nil',
    })
  }
  public AddColorTime(color: Color, time: number): void {
    const [result] = this.native.AddColorTime(color.native, time)
    checkSdkReturn(result, 'ParticleEffect:AddColorTime .emmylua/ParticleEffect.d.lua:205 #1', {
      kind: 'nil',
    })
  }
  public AddColorFrame(colorFrame: ColorFrame): void {
    const [result] = this.native.AddColorFrame(colorFrame.native)
    checkSdkReturn(result, 'ParticleEffect:AddColorFrame .emmylua/ParticleEffect.d.lua:209 #1', {
      kind: 'nil',
    })
  }
  public RemoveColorFrame(index: number): void {
    const [result] = this.native.RemoveColorFrame(index)
    checkSdkReturn(result, 'ParticleEffect:RemoveColorFrame .emmylua/ParticleEffect.d.lua:213 #1', {
      kind: 'nil',
    })
  }
  public SetColorFrame(index: number, colorFrame: ColorFrame): void {
    const [result] = this.native.SetColorFrame(index, colorFrame.native)
    checkSdkReturn(result, 'ParticleEffect:SetColorFrame .emmylua/ParticleEffect.d.lua:218 #1', {
      kind: 'nil',
    })
  }
  public SetNumColorFrames(numberValue: number): void {
    const [result] = this.native.SetNumColorFrames(numberValue)
    checkSdkReturn(
      result,
      'ParticleEffect:SetNumColorFrames .emmylua/ParticleEffect.d.lua:222 #1',
      { kind: 'nil' },
    )
  }
  public SortColorFrames(): void {
    const [result] = this.native.SortColorFrames()
    checkSdkReturn(result, 'ParticleEffect:SortColorFrames .emmylua/ParticleEffect.d.lua:225 #1', {
      kind: 'nil',
    })
  }
  public AddTextureTime(uv: Rect, time: number): void {
    const [result] = this.native.AddTextureTime(uv.native, time)
    checkSdkReturn(result, 'ParticleEffect:AddTextureTime .emmylua/ParticleEffect.d.lua:230 #1', {
      kind: 'nil',
    })
  }
  public AddTextureFrame(textureFrame: TextureFrame): void {
    const [result] = this.native.AddTextureFrame(textureFrame.native)
    checkSdkReturn(result, 'ParticleEffect:AddTextureFrame .emmylua/ParticleEffect.d.lua:234 #1', {
      kind: 'nil',
    })
  }
  public RemoveTextureFrame(index: number): void {
    const [result] = this.native.RemoveTextureFrame(index)
    checkSdkReturn(
      result,
      'ParticleEffect:RemoveTextureFrame .emmylua/ParticleEffect.d.lua:238 #1',
      { kind: 'nil' },
    )
  }
  public SetTextureFrame(index: number, textureFrame: TextureFrame): void {
    const [result] = this.native.SetTextureFrame(index, textureFrame.native)
    checkSdkReturn(result, 'ParticleEffect:SetTextureFrame .emmylua/ParticleEffect.d.lua:243 #1', {
      kind: 'nil',
    })
  }
  public SetNumTextureFrames(numberValue: number): void {
    const [result] = this.native.SetNumTextureFrames(numberValue)
    checkSdkReturn(
      result,
      'ParticleEffect:SetNumTextureFrames .emmylua/ParticleEffect.d.lua:247 #1',
      { kind: 'nil' },
    )
  }
  public SortTextureFrames(): void {
    const [result] = this.native.SortTextureFrames()
    checkSdkReturn(
      result,
      'ParticleEffect:SortTextureFrames .emmylua/ParticleEffect.d.lua:250 #1',
      { kind: 'nil' },
    )
  }
  public Clone(...options: [cloneName?: string]): ParticleEffect {
    return ParticleEffectInstance.wrap(
      checkSdkReturn(
        this.native.Clone(...options),
        'ParticleEffect:Clone .emmylua/ParticleEffect.d.lua:254 #1',
        { kind: 'ParticleEffect', classes: ['ParticleEffect'] },
      ),
    )
  }
  public GetMaterial(): Material {
    return MaterialInstance.wrap(
      checkSdkReturn(
        this.native.GetMaterial(),
        'ParticleEffect:GetMaterial .emmylua/ParticleEffect.d.lua:257 #1',
        { kind: 'Material', classes: ['Material'] },
      ),
    )
  }
  public GetNumParticles(): number {
    return checkSdkReturn(
      this.native.GetNumParticles(),
      'ParticleEffect:GetNumParticles .emmylua/ParticleEffect.d.lua:260 #1',
      { kind: 'integer' },
    )
  }
  public GetUpdateInvisible(): boolean {
    return checkSdkReturn(
      this.native.GetUpdateInvisible(),
      'ParticleEffect:GetUpdateInvisible .emmylua/ParticleEffect.d.lua:263 #1',
      { kind: 'boolean' },
    )
  }
  public IsRelative(): boolean {
    return checkSdkReturn(
      this.native.IsRelative(),
      'ParticleEffect:IsRelative .emmylua/ParticleEffect.d.lua:266 #1',
      { kind: 'boolean' },
    )
  }
  public IsScaled(): boolean {
    return checkSdkReturn(
      this.native.IsScaled(),
      'ParticleEffect:IsScaled .emmylua/ParticleEffect.d.lua:269 #1',
      { kind: 'boolean' },
    )
  }
  public IsSorted(): boolean {
    return checkSdkReturn(
      this.native.IsSorted(),
      'ParticleEffect:IsSorted .emmylua/ParticleEffect.d.lua:272 #1',
      { kind: 'boolean' },
    )
  }
  public IsFixedScreenSize(): boolean {
    return checkSdkReturn(
      this.native.IsFixedScreenSize(),
      'ParticleEffect:IsFixedScreenSize .emmylua/ParticleEffect.d.lua:275 #1',
      { kind: 'boolean' },
    )
  }
  public GetAnimationLodBias(): number {
    return checkSdkReturn(
      this.native.GetAnimationLodBias(),
      'ParticleEffect:GetAnimationLodBias .emmylua/ParticleEffect.d.lua:278 #1',
      { kind: 'number' },
    )
  }
  public GetEmitterType(): number {
    return checkSdkReturn(
      this.native.GetEmitterType(),
      'ParticleEffect:GetEmitterType .emmylua/ParticleEffect.d.lua:281 #1',
      { kind: 'integer' },
    )
  }
  public GetEmitterSize(): Vector3 {
    return Vector3Instance.wrap(
      checkSdkReturn(
        this.native.GetEmitterSize(),
        'ParticleEffect:GetEmitterSize .emmylua/ParticleEffect.d.lua:284 #1',
        { kind: 'Vector3', classes: ['Vector3'] },
      ),
    )
  }
  public GetMinDirection(): Vector3 {
    return Vector3Instance.wrap(
      checkSdkReturn(
        this.native.GetMinDirection(),
        'ParticleEffect:GetMinDirection .emmylua/ParticleEffect.d.lua:287 #1',
        { kind: 'Vector3', classes: ['Vector3'] },
      ),
    )
  }
  public GetMaxDirection(): Vector3 {
    return Vector3Instance.wrap(
      checkSdkReturn(
        this.native.GetMaxDirection(),
        'ParticleEffect:GetMaxDirection .emmylua/ParticleEffect.d.lua:290 #1',
        { kind: 'Vector3', classes: ['Vector3'] },
      ),
    )
  }
  public GetConstantForce(): Vector3 {
    return Vector3Instance.wrap(
      checkSdkReturn(
        this.native.GetConstantForce(),
        'ParticleEffect:GetConstantForce .emmylua/ParticleEffect.d.lua:293 #1',
        { kind: 'Vector3', classes: ['Vector3'] },
      ),
    )
  }
  public GetDampingForce(): number {
    return checkSdkReturn(
      this.native.GetDampingForce(),
      'ParticleEffect:GetDampingForce .emmylua/ParticleEffect.d.lua:296 #1',
      { kind: 'number' },
    )
  }
  public GetActiveTime(): number {
    return checkSdkReturn(
      this.native.GetActiveTime(),
      'ParticleEffect:GetActiveTime .emmylua/ParticleEffect.d.lua:299 #1',
      { kind: 'number' },
    )
  }
  public GetInactiveTime(): number {
    return checkSdkReturn(
      this.native.GetInactiveTime(),
      'ParticleEffect:GetInactiveTime .emmylua/ParticleEffect.d.lua:302 #1',
      { kind: 'number' },
    )
  }
  public GetMinEmissionRate(): number {
    return checkSdkReturn(
      this.native.GetMinEmissionRate(),
      'ParticleEffect:GetMinEmissionRate .emmylua/ParticleEffect.d.lua:305 #1',
      { kind: 'number' },
    )
  }
  public GetMaxEmissionRate(): number {
    return checkSdkReturn(
      this.native.GetMaxEmissionRate(),
      'ParticleEffect:GetMaxEmissionRate .emmylua/ParticleEffect.d.lua:308 #1',
      { kind: 'number' },
    )
  }
  public GetMinParticleSize(): Vector2 {
    return Vector2Instance.wrap(
      checkSdkReturn(
        this.native.GetMinParticleSize(),
        'ParticleEffect:GetMinParticleSize .emmylua/ParticleEffect.d.lua:311 #1',
        { kind: 'Vector2', classes: ['Vector2'] },
      ),
    )
  }
  public GetMaxParticleSize(): Vector2 {
    return Vector2Instance.wrap(
      checkSdkReturn(
        this.native.GetMaxParticleSize(),
        'ParticleEffect:GetMaxParticleSize .emmylua/ParticleEffect.d.lua:314 #1',
        { kind: 'Vector2', classes: ['Vector2'] },
      ),
    )
  }
  public GetMinTimeToLive(): number {
    return checkSdkReturn(
      this.native.GetMinTimeToLive(),
      'ParticleEffect:GetMinTimeToLive .emmylua/ParticleEffect.d.lua:317 #1',
      { kind: 'number' },
    )
  }
  public GetMaxTimeToLive(): number {
    return checkSdkReturn(
      this.native.GetMaxTimeToLive(),
      'ParticleEffect:GetMaxTimeToLive .emmylua/ParticleEffect.d.lua:320 #1',
      { kind: 'number' },
    )
  }
  public GetMinVelocity(): number {
    return checkSdkReturn(
      this.native.GetMinVelocity(),
      'ParticleEffect:GetMinVelocity .emmylua/ParticleEffect.d.lua:323 #1',
      { kind: 'number' },
    )
  }
  public GetMaxVelocity(): number {
    return checkSdkReturn(
      this.native.GetMaxVelocity(),
      'ParticleEffect:GetMaxVelocity .emmylua/ParticleEffect.d.lua:326 #1',
      { kind: 'number' },
    )
  }
  public GetMinRotation(): number {
    return checkSdkReturn(
      this.native.GetMinRotation(),
      'ParticleEffect:GetMinRotation .emmylua/ParticleEffect.d.lua:329 #1',
      { kind: 'number' },
    )
  }
  public GetMaxRotation(): number {
    return checkSdkReturn(
      this.native.GetMaxRotation(),
      'ParticleEffect:GetMaxRotation .emmylua/ParticleEffect.d.lua:332 #1',
      { kind: 'number' },
    )
  }
  public GetMinRotationSpeed(): number {
    return checkSdkReturn(
      this.native.GetMinRotationSpeed(),
      'ParticleEffect:GetMinRotationSpeed .emmylua/ParticleEffect.d.lua:335 #1',
      { kind: 'number' },
    )
  }
  public GetMaxRotationSpeed(): number {
    return checkSdkReturn(
      this.native.GetMaxRotationSpeed(),
      'ParticleEffect:GetMaxRotationSpeed .emmylua/ParticleEffect.d.lua:338 #1',
      { kind: 'number' },
    )
  }
  public GetSizeAdd(): number {
    return checkSdkReturn(
      this.native.GetSizeAdd(),
      'ParticleEffect:GetSizeAdd .emmylua/ParticleEffect.d.lua:341 #1',
      { kind: 'number' },
    )
  }
  public GetSizeMul(): number {
    return checkSdkReturn(
      this.native.GetSizeMul(),
      'ParticleEffect:GetSizeMul .emmylua/ParticleEffect.d.lua:344 #1',
      { kind: 'number' },
    )
  }
  public GetNumColorFrames(): number {
    return checkSdkReturn(
      this.native.GetNumColorFrames(),
      'ParticleEffect:GetNumColorFrames .emmylua/ParticleEffect.d.lua:347 #1',
      { kind: 'integer' },
    )
  }
  public GetColorFrame(index: number): ColorFrame {
    return ColorFrameInstance.wrap(
      checkSdkReturn(
        this.native.GetColorFrame(index),
        'ParticleEffect:GetColorFrame .emmylua/ParticleEffect.d.lua:351 #1',
        { kind: 'ColorFrame', classes: ['ColorFrame'] },
      ),
    )
  }
  public GetNumTextureFrames(): number {
    return checkSdkReturn(
      this.native.GetNumTextureFrames(),
      'ParticleEffect:GetNumTextureFrames .emmylua/ParticleEffect.d.lua:354 #1',
      { kind: 'integer' },
    )
  }
  public GetTextureFrame(index: number): TextureFrame {
    return TextureFrameInstance.wrap(
      checkSdkReturn(
        this.native.GetTextureFrame(index),
        'ParticleEffect:GetTextureFrame .emmylua/ParticleEffect.d.lua:358 #1',
        { kind: 'TextureFrame', classes: ['TextureFrame'] },
      ),
    )
  }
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
export type ParticleEffect = ParticleEffectInstance
export function ParticleEffect(): ParticleEffect {
  return ParticleEffectInstance.wrap(
    checkSdkReturn(Raw.ParticleEffect(), 'ParticleEffect .emmylua/ParticleEffect.d.lua:45 #1', {
      kind: 'ParticleEffect',
      classes: ['ParticleEffect'],
    }),
  )
}

/**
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
export type ParticleEffect2D = ParticleEffect2DInstance

/**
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
  public GetRootElement(): XMLElement {
    return XMLElementInstance.wrap(
      checkSdkReturn(
        this.native.GetRootElement(),
        'PrefabResource:GetRootElement .emmylua/PrefabResource.d.lua:9 #1',
        { kind: 'XMLElement', classes: ['XMLElement'] },
      ),
    )
  }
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
export type PrefabResource = PrefabResourceInstance

/**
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
  public RemoveMetadata(name: string): void {
    const [result] = this.native.RemoveMetadata(name)
    checkSdkReturn(result, 'ResourceWithMetadata:RemoveMetadata .emmylua/Resource.d.lua:46 #1', {
      kind: 'nil',
    })
  }
  public RemoveAllMetadata(): void {
    const [result] = this.native.RemoveAllMetadata()
    checkSdkReturn(result, 'ResourceWithMetadata:RemoveAllMetadata .emmylua/Resource.d.lua:49 #1', {
      kind: 'nil',
    })
  }
  public GetMetadata(name: string): Variant {
    return VariantInstance.wrap(
      checkSdkReturn(
        this.native.GetMetadata(name),
        'ResourceWithMetadata:GetMetadata .emmylua/Resource.d.lua:53 #1',
        { kind: 'Variant', classes: ['Variant'] },
      ),
    )
  }
  public HasMetadata(): boolean {
    return checkSdkReturn(
      this.native.HasMetadata(),
      'ResourceWithMetadata:HasMetadata .emmylua/Resource.d.lua:56 #1',
      { kind: 'boolean' },
    )
  }
  public AddMetadata(name: string, value: Variant): void {
    const [result] = this.native.AddMetadata(name, value.native)
    checkSdkReturn(result, 'ResourceWithMetadata:AddMetadata .emmylua/Resource.d.lua:42 #1', {
      kind: 'nil',
    })
  }
}
export type ResourceWithMetadata = ResourceWithMetadataInstance

/**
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
  public get texture(): Texture2D {
    return Texture2DInstance.wrap(this.native.texture)
  }
  public set texture(value: Texture2D) {
    this.native.texture = value.native
  }
  public get rectangle(): IntRect {
    return IntRectInstance.wrap(this.native.rectangle)
  }
  public set rectangle(value: IntRect) {
    this.native.rectangle = value.native
  }
  public get hotSpot(): Vector2 {
    return Vector2Instance.wrap(this.native.hotSpot)
  }
  public set hotSpot(value: Vector2) {
    this.native.hotSpot = value.native
  }
  public get offset(): IntVector2 {
    return IntVector2Instance.wrap(this.native.offset)
  }
  public set offset(value: IntVector2) {
    this.native.offset = value.native
  }
  public get textureEdgeOffset(): number {
    return this.native.textureEdgeOffset
  }
  public set textureEdgeOffset(value: number) {
    this.native.textureEdgeOffset = value
  }
  public get spriteSheet(): SpriteSheet2D {
    return SpriteSheet2DInstance.wrap(this.native.spriteSheet)
  }
  public set spriteSheet(value: SpriteSheet2D) {
    this.native.spriteSheet = value.native
  }
  public SetTexture(texture: Texture2D): void {
    const [result] = this.native.SetTexture(texture.native)
    checkSdkReturn(result, 'Sprite2D:SetTexture .emmylua/Sprite2D.d.lua:15 #1', { kind: 'nil' })
  }
  public SetRectangle(rectangle: IntRect): void {
    const [result] = this.native.SetRectangle(rectangle.native)
    checkSdkReturn(result, 'Sprite2D:SetRectangle .emmylua/Sprite2D.d.lua:19 #1', { kind: 'nil' })
  }
  public SetHotSpot(hotSpot: Vector2): void {
    const [result] = this.native.SetHotSpot(hotSpot.native)
    checkSdkReturn(result, 'Sprite2D:SetHotSpot .emmylua/Sprite2D.d.lua:23 #1', { kind: 'nil' })
  }
  public SetOffset(offset: IntVector2): void {
    const [result] = this.native.SetOffset(offset.native)
    checkSdkReturn(result, 'Sprite2D:SetOffset .emmylua/Sprite2D.d.lua:27 #1', { kind: 'nil' })
  }
  public SetTextureEdgeOffset(offset: number): void {
    const [result] = this.native.SetTextureEdgeOffset(offset)
    checkSdkReturn(result, 'Sprite2D:SetTextureEdgeOffset .emmylua/Sprite2D.d.lua:31 #1', {
      kind: 'nil',
    })
  }
  public SetSpriteSheet(spriteSheet: SpriteSheet2D): void {
    const [result] = this.native.SetSpriteSheet(spriteSheet.native)
    checkSdkReturn(result, 'Sprite2D:SetSpriteSheet .emmylua/Sprite2D.d.lua:35 #1', { kind: 'nil' })
  }
  public GetTexture(): Texture2D {
    return Texture2DInstance.wrap(
      checkSdkReturn(
        this.native.GetTexture(),
        'Sprite2D:GetTexture .emmylua/Sprite2D.d.lua:38 #1',
        { kind: 'Texture2D', classes: ['Texture2D', 'VideoTexture'] },
      ),
    )
  }
  public GetRectangle(): IntRect {
    return IntRectInstance.wrap(
      checkSdkReturn(
        this.native.GetRectangle(),
        'Sprite2D:GetRectangle .emmylua/Sprite2D.d.lua:41 #1',
        { kind: 'IntRect', classes: ['IntRect'] },
      ),
    )
  }
  public GetHotSpot(): Vector2 {
    return Vector2Instance.wrap(
      checkSdkReturn(
        this.native.GetHotSpot(),
        'Sprite2D:GetHotSpot .emmylua/Sprite2D.d.lua:44 #1',
        { kind: 'Vector2', classes: ['Vector2'] },
      ),
    )
  }
  public GetOffset(): IntVector2 {
    return IntVector2Instance.wrap(
      checkSdkReturn(this.native.GetOffset(), 'Sprite2D:GetOffset .emmylua/Sprite2D.d.lua:47 #1', {
        kind: 'IntVector2',
        classes: ['IntVector2'],
      }),
    )
  }
  public GetTextureEdgeOffset(): number {
    return checkSdkReturn(
      this.native.GetTextureEdgeOffset(),
      'Sprite2D:GetTextureEdgeOffset .emmylua/Sprite2D.d.lua:50 #1',
      { kind: 'number' },
    )
  }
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
export type Sprite2D = Sprite2DInstance

/**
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
  public get texture(): Texture2D {
    return Texture2DInstance.wrap(this.native.texture)
  }
  public set texture(value: Texture2D) {
    this.native.texture = value.native
  }
  public SetTexture(texture: Texture2D): void {
    const [result] = this.native.SetTexture(texture.native)
    checkSdkReturn(result, 'SpriteSheet2D:SetTexture .emmylua/SpriteSheet2D.d.lua:10 #1', {
      kind: 'nil',
    })
  }
  public GetTexture(): Texture2D {
    return Texture2DInstance.wrap(
      checkSdkReturn(
        this.native.GetTexture(),
        'SpriteSheet2D:GetTexture .emmylua/SpriteSheet2D.d.lua:13 #1',
        { kind: 'Texture2D', classes: ['Texture2D', 'VideoTexture'] },
      ),
    )
  }
  public GetSprite(name: string): Sprite2D {
    return Sprite2DInstance.wrap(
      checkSdkReturn(
        this.native.GetSprite(name),
        'SpriteSheet2D:GetSprite .emmylua/SpriteSheet2D.d.lua:17 #1',
        { kind: 'Sprite2D', classes: ['Sprite2D'] },
      ),
    )
  }
  public DefineSprite(...args: [name: string, rectangle: IntRect]): void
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
export type SpriteSheet2D = SpriteSheet2DInstance

/**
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
export type SurfaceShader = SurfaceShaderInstance

/**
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
export type SvgResource = SvgResourceInstance

/**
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
  public get supported(): boolean {
    return this.native.supported
  }
  public get desktop(): boolean {
    return this.native.desktop
  }
  public get numPasses(): number {
    return this.native.numPasses
  }
  public SetIsDesktop(enable: boolean): void {
    const [result] = this.native.SetIsDesktop(enable)
    checkSdkReturn(result, 'Technique:SetIsDesktop .emmylua/Technique.d.lua:141 #1', {
      kind: 'nil',
    })
  }
  public CreatePass(passName: string): Pass {
    return PassInstance.wrap(
      checkSdkReturn(
        this.native.CreatePass(passName),
        'Technique:CreatePass .emmylua/Technique.d.lua:145 #1',
        { kind: 'Pass', classes: ['Pass'] },
      ),
    )
  }
  public RemovePass(passName: string): void {
    const [result] = this.native.RemovePass(passName)
    checkSdkReturn(result, 'Technique:RemovePass .emmylua/Technique.d.lua:149 #1', { kind: 'nil' })
  }
  public ReleaseShaders(): void {
    const [result] = this.native.ReleaseShaders()
    checkSdkReturn(result, 'Technique:ReleaseShaders .emmylua/Technique.d.lua:152 #1', {
      kind: 'nil',
    })
  }
  public Clone(...options: [cloneName?: string]): Technique {
    return TechniqueInstance.wrap(
      checkSdkReturn(
        this.native.Clone(...options),
        'Technique:Clone .emmylua/Technique.d.lua:156 #1',
        { kind: 'Technique', classes: ['Technique'] },
      ),
    )
  }
  public HasPass(typeValue: string): boolean {
    return checkSdkReturn(
      this.native.HasPass(typeValue),
      'Technique:HasPass .emmylua/Technique.d.lua:160 #1',
      { kind: 'boolean' },
    )
  }
  public GetPass(typeValue: string): Pass {
    return PassInstance.wrap(
      checkSdkReturn(
        this.native.GetPass(typeValue),
        'Technique:GetPass .emmylua/Technique.d.lua:164 #1',
        { kind: 'Pass', classes: ['Pass'] },
      ),
    )
  }
  public GetSupportedPass(typeValue: string): Pass {
    return PassInstance.wrap(
      checkSdkReturn(
        this.native.GetSupportedPass(typeValue),
        'Technique:GetSupportedPass .emmylua/Technique.d.lua:168 #1',
        { kind: 'Pass', classes: ['Pass'] },
      ),
    )
  }
  public IsSupported(): boolean {
    return checkSdkReturn(
      this.native.IsSupported(),
      'Technique:IsSupported .emmylua/Technique.d.lua:171 #1',
      { kind: 'boolean' },
    )
  }
  public IsDesktop(): boolean {
    return checkSdkReturn(
      this.native.IsDesktop(),
      'Technique:IsDesktop .emmylua/Technique.d.lua:174 #1',
      { kind: 'boolean' },
    )
  }
  public GetNumPasses(): number {
    return checkSdkReturn(
      this.native.GetNumPasses(),
      'Technique:GetNumPasses .emmylua/Technique.d.lua:177 #1',
      { kind: 'integer' },
    )
  }
  public GetPassTypes(): ReadonlyArray<string> {
    return checkSdkReturn(
      this.native.GetPassTypes(),
      'Technique:GetPassTypes .emmylua/Technique.d.lua:181 #1',
      { kind: 'array', element: { kind: 'string' } },
    )
  }
  public GetPasses(): ReadonlyArray<Pass> {
    return checkSdkReturn(
      this.native.GetPasses(),
      'Technique:GetPasses .emmylua/Technique.d.lua:185 #1',
      { kind: 'array', element: { kind: 'Pass', classes: ['Pass'] } },
    ).map((v) => PassInstance.wrap(v))
  }
}
export type Technique = TechniqueInstance

/**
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
  public get layers(): number {
    return this.native.layers
  }
  public set layers(value: number) {
    this.native.layers = value
  }
  public SetLayers(layers: number): void {
    const [result] = this.native.SetLayers(layers)
    checkSdkReturn(result, 'Texture2DArray:SetLayers .emmylua/Texture2DArray.d.lua:16 #1', {
      kind: 'nil',
    })
  }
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
  public SetData(layer: number, image: Image, ...options: [useAlpha?: boolean]): boolean {
    return checkSdkReturn(
      this.native.SetData(layer, image.native, ...options),
      'Texture2DArray:SetData .emmylua/Texture2DArray.d.lua:33 #1',
      { kind: 'boolean' },
    )
  }
  public GetLayers(): number {
    return checkSdkReturn(
      this.native.GetLayers(),
      'Texture2DArray:GetLayers .emmylua/Texture2DArray.d.lua:36 #1',
      { kind: 'integer' },
    )
  }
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
export type Texture2DArray = Texture2DArrayInstance
export function Texture2DArray(): Texture2DArray {
  return Texture2DArrayInstance.wrap(
    checkSdkReturn(Raw.Texture2DArray(), 'Texture2DArray .emmylua/Texture2DArray.d.lua:7 #1', {
      kind: 'Texture2DArray',
      classes: ['Texture2DArray'],
    }),
  )
}

/**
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
  public SetData(image: Image, ...options: [useAlpha?: boolean]): boolean {
    return checkSdkReturn(
      this.native.SetData(image.native, ...options),
      'Texture3D:SetData .emmylua/Texture3D.d.lua:23 #1',
      { kind: 'boolean' },
    )
  }
  public static new(): Texture3D {
    return Texture3DInstance.wrap(
      checkSdkReturn(Raw.Texture3D.new(), 'Texture3D.new .emmylua/Texture3D.d.lua:10 #1', {
        kind: 'Texture3D',
        classes: ['Texture3D'],
      }),
    )
  }
}
export type Texture3D = Texture3DInstance
export function Texture3D(): Texture3D {
  return Texture3DInstance.wrap(
    checkSdkReturn(Raw.Texture3D(), 'Texture3D .emmylua/Texture3D.d.lua:7 #1', {
      kind: 'Texture3D',
      classes: ['Texture3D'],
    }),
  )
}

/**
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
  public get edgeOffset(): number {
    return this.native.edgeOffset
  }
  public SetSpriteTextureEdgeOffset(offset: number): void {
    const [result] = this.native.SetSpriteTextureEdgeOffset(offset)
    checkSdkReturn(result, 'TmxFile2D:SetSpriteTextureEdgeOffset .emmylua/TmxFile2D.d.lua:10 #1', {
      kind: 'nil',
    })
  }
  public GetSpriteTextureEdgeOffset(): number {
    return checkSdkReturn(
      this.native.GetSpriteTextureEdgeOffset(),
      'TmxFile2D:GetSpriteTextureEdgeOffset .emmylua/TmxFile2D.d.lua:13 #1',
      { kind: 'number' },
    )
  }
}
export type TmxFile2D = TmxFile2DInstance

/**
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
  public get interpolationMethod(): number {
    return this.native.interpolationMethod
  }
  public set interpolationMethod(value: number) {
    this.native.interpolationMethod = value
  }
  public get splineTension(): number {
    return this.native.splineTension
  }
  public set splineTension(value: number) {
    this.native.splineTension = value
  }
  public get valueType(): number {
    return this.native.valueType
  }
  public set valueType(value: number) {
    this.native.valueType = value
  }
  public SetInterpolationMethod(method: number): void {
    const [result] = this.native.SetInterpolationMethod(method)
    checkSdkReturn(
      result,
      'ValueAnimation:SetInterpolationMethod .emmylua/ValueAnimation.d.lua:26 #1',
      { kind: 'nil' },
    )
  }
  public SetSplineTension(tension: number): void {
    const [result] = this.native.SetSplineTension(tension)
    checkSdkReturn(result, 'ValueAnimation:SetSplineTension .emmylua/ValueAnimation.d.lua:30 #1', {
      kind: 'nil',
    })
  }
  public SetValueType(valueType: number): void {
    const [result] = this.native.SetValueType(valueType)
    checkSdkReturn(result, 'ValueAnimation:SetValueType .emmylua/ValueAnimation.d.lua:34 #1', {
      kind: 'nil',
    })
  }
  public GetInterpolationMethod(): number {
    return checkSdkReturn(
      this.native.GetInterpolationMethod(),
      'ValueAnimation:GetInterpolationMethod .emmylua/ValueAnimation.d.lua:48 #1',
      { kind: 'integer' },
    )
  }
  public GetSplineTension(): number {
    return checkSdkReturn(
      this.native.GetSplineTension(),
      'ValueAnimation:GetSplineTension .emmylua/ValueAnimation.d.lua:51 #1',
      { kind: 'number' },
    )
  }
  public GetValueType(): number {
    return checkSdkReturn(
      this.native.GetValueType(),
      'ValueAnimation:GetValueType .emmylua/ValueAnimation.d.lua:54 #1',
      { kind: 'integer' },
    )
  }
  public static new(): ValueAnimation {
    return ValueAnimationInstance.wrap(
      checkSdkReturn(
        Raw.ValueAnimation.new(),
        'ValueAnimation.new .emmylua/ValueAnimation.d.lua:22 #1',
        { kind: 'ValueAnimation', classes: ['ValueAnimation'] },
      ),
    )
  }
  public SetKeyFrame(time: number, value: Variant): boolean {
    return checkSdkReturn(
      this.native.SetKeyFrame(time, value.native),
      'ValueAnimation:SetKeyFrame .emmylua/ValueAnimation.d.lua:39 #1',
      { kind: 'boolean' },
    )
  }

  public SetEventFrame(...args: [time: number, eventType: string]): void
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
export type ValueAnimation = ValueAnimationInstance
export function ValueAnimation(): ValueAnimation {
  return ValueAnimationInstance.wrap(
    checkSdkReturn(Raw.ValueAnimation(), 'ValueAnimation .emmylua/ValueAnimation.d.lua:16 #1', {
      kind: 'ValueAnimation',
      classes: ['ValueAnimation'],
    }),
  )
}

/**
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
  public get videoWidth(): number {
    return this.native.videoWidth
  }
  public get videoHeight(): number {
    return this.native.videoHeight
  }
  public Initialize(width: number, height: number): boolean {
    return checkSdkReturn(
      this.native.Initialize(width, height),
      'VideoTexture:Initialize .emmylua/VideoPlayer.d.lua:50 #1',
      { kind: 'boolean' },
    )
  }
  public NotifyUpdate(): void {
    const [result] = this.native.NotifyUpdate()
    checkSdkReturn(result, 'VideoTexture:NotifyUpdate .emmylua/VideoPlayer.d.lua:53 #1', {
      kind: 'nil',
    })
  }
  public GetVideoWidth(): number {
    return checkSdkReturn(
      this.native.GetVideoWidth(),
      'VideoTexture:GetVideoWidth .emmylua/VideoPlayer.d.lua:56 #1',
      { kind: 'integer' },
    )
  }
  public GetVideoHeight(): number {
    return checkSdkReturn(
      this.native.GetVideoHeight(),
      'VideoTexture:GetVideoHeight .emmylua/VideoPlayer.d.lua:59 #1',
      { kind: 'integer' },
    )
  }
  public static new(): VideoTexture {
    return VideoTextureInstance.wrap(
      checkSdkReturn(Raw.VideoTexture.new(), 'VideoTexture.new .emmylua/VideoPlayer.d.lua:45 #1', {
        kind: 'VideoTexture',
        classes: ['VideoTexture'],
      }),
    )
  }
}
export type VideoTexture = VideoTextureInstance
export function VideoTexture(): VideoTexture {
  return VideoTextureInstance.wrap(
    checkSdkReturn(Raw.VideoTexture(), 'VideoTexture .emmylua/VideoPlayer.d.lua:40 #1', {
      kind: 'VideoTexture',
      classes: ['VideoTexture'],
    }),
  )
}

/**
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
  public get dimensions(): IntVector3 {
    return IntVector3Instance.wrap(this.native.dimensions)
  }
  public get voxelCount(): number {
    return this.native.voxelCount
  }
  public GetDimensions(): IntVector3 {
    return IntVector3Instance.wrap(
      checkSdkReturn(
        this.native.GetDimensions(),
        'VoxelModel:GetDimensions .emmylua/VoxelModel.d.lua:10 #1',
        { kind: 'IntVector3', classes: ['IntVector3'] },
      ),
    )
  }
  public GetIndexAt(x: number, y: number, z: number): number {
    return checkSdkReturn(
      this.native.GetIndexAt(x, y, z),
      'VoxelModel:GetIndexAt .emmylua/VoxelModel.d.lua:16 #1',
      { kind: 'number' },
    )
  }
  public GetPaletteColor(index: number): Color {
    return ColorInstance.wrap(
      checkSdkReturn(
        this.native.GetPaletteColor(index),
        'VoxelModel:GetPaletteColor .emmylua/VoxelModel.d.lua:20 #1',
        { kind: 'Color', classes: ['Color'] },
      ),
    )
  }
  public IsPaletteIndexUsed(index: number): boolean {
    return checkSdkReturn(
      this.native.IsPaletteIndexUsed(index),
      'VoxelModel:IsPaletteIndexUsed .emmylua/VoxelModel.d.lua:24 #1',
      { kind: 'boolean' },
    )
  }
  public GetVoxelCount(): number {
    return checkSdkReturn(
      this.native.GetVoxelCount(),
      'VoxelModel:GetVoxelCount .emmylua/VoxelModel.d.lua:27 #1',
      { kind: 'integer' },
    )
  }
}
export type VoxelModel = VoxelModelInstance

/**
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
  public get name(): string {
    return this.native.name
  }
  public get channelMask(): number {
    return this.native.channelMask
  }
  public get numKeyFrames(): number {
    return this.native.numKeyFrames
  }
  public RemoveKeyFrame(index: number): void {
    const [result] = this.native.RemoveKeyFrame(index)
    checkSdkReturn(result, 'AnimationTrack:RemoveKeyFrame .emmylua/Animation.d.lua:36 #1', {
      kind: 'nil',
    })
  }
  public RemoveAllKeyFrames(): void {
    const [result] = this.native.RemoveAllKeyFrames()
    checkSdkReturn(result, 'AnimationTrack:RemoveAllKeyFrames .emmylua/Animation.d.lua:39 #1', {
      kind: 'nil',
    })
  }
  public GetNumKeyFrames(): number {
    return checkSdkReturn(
      this.native.GetNumKeyFrames(),
      'AnimationTrack:GetNumKeyFrames .emmylua/Animation.d.lua:46 #1',
      { kind: 'integer' },
    )
  }
  public get nameHash(): StringHash {
    const hash = this.native.nameHash
    return typeof hash === 'string' ? StringHash(hash) : StringHashInstance.wrap(hash)
  }
}
export type AnimationTrack = AnimationTrackInstance

/**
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
  public get time(): number {
    return this.native.time
  }
  public get data(): Variant {
    return VariantInstance.wrap(this.native.data)
  }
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
export type AnimationTriggerPoint = AnimationTriggerPointInstance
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
  public get name(): string {
    return this.native.name
  }
  public get speed(): number {
    return this.native.speed
  }
  public get targetWeight(): number {
    return this.native.targetWeight
  }
  public get fadeTime(): number {
    return this.native.fadeTime
  }
  public get autoFadeTime(): number {
    return this.native.autoFadeTime
  }
  public get removeOnCompletion(): boolean {
    return this.native.removeOnCompletion
  }
  public static new(): AnimationControl {
    return AnimationControlInstance.wrap(
      checkSdkReturn(
        Raw.AnimationControl.new(),
        'AnimationControl.new .emmylua/AnimationController.d.lua:16 #1',
        { kind: 'AnimationControl', classes: ['AnimationControl'] },
      ),
    )
  }
  public get hash(): StringHash {
    const hash = this.native.hash
    return typeof hash === 'string' ? StringHash(hash) : StringHashInstance.wrap(hash)
  }
}
export type AnimationControl = AnimationControlInstance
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
  public get translation(): Vector3 {
    return Vector3Instance.wrap(this.native.translation)
  }
  public get rotation(): Quaternion {
    return QuaternionInstance.wrap(this.native.rotation)
  }
  public get positionWeights(): Vector3 {
    return Vector3Instance.wrap(this.native.positionWeights)
  }
  public get rotationWeight(): number {
    return this.native.rotationWeight
  }
  public get channels(): number {
    return this.native.channels
  }
  public get duration(): number {
    return this.native.duration
  }
  public get sequence(): number {
    return this.native.sequence
  }
  public IsIdentity(): boolean {
    return checkSdkReturn(
      this.native.IsIdentity(),
      'RootMotionDelta:IsIdentity .emmylua/AnimationStateMachine.d.lua:31 #1',
      { kind: 'boolean' },
    )
  }
}
export type RootMotionDelta = RootMotionDeltaInstance

/**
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
  public get animationPath(): string {
    return this.native.animationPath
  }
  public get weight(): number {
    return this.native.weight
  }
  public get speed(): number {
    return this.native.speed
  }
  public static new(): AnimationBlendWeight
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
export type AnimationBlendWeight = AnimationBlendWeightInstance
export function AnimationBlendWeight(): AnimationBlendWeight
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
  public get blendSpaceName(): string {
    return this.native.blendSpaceName
  }
  public GetBlendSpaceName(): string {
    return checkSdkReturn(
      this.native.GetBlendSpaceName(),
      'BlendSpaceBase:GetBlendSpaceName .emmylua/BlendSpace.d.lua:23 #1',
      { kind: 'string' },
    )
  }
  public GetBlendSpaceType(): string {
    return checkSdkReturn(
      this.native.GetBlendSpaceType(),
      'BlendSpaceBase:GetBlendSpaceType .emmylua/BlendSpace.d.lua:26 #1',
      { kind: 'string' },
    )
  }
}
export type BlendSpaceBase = BlendSpaceBaseInstance

/**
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
  public get parameterName(): string {
    return this.native.parameterName
  }
  public GetParameterName(): string {
    return checkSdkReturn(
      this.native.GetParameterName(),
      'BlendSpace1D:GetParameterName .emmylua/BlendSpace.d.lua:41 #1',
      { kind: 'string' },
    )
  }
  public AddPoint(value: number, animation: string, ...options: [speed?: number]): void {
    const [result] = this.native.AddPoint(value, animation, ...options)
    checkSdkReturn(result, 'BlendSpace1D:AddPoint .emmylua/BlendSpace.d.lua:47 #1', { kind: 'nil' })
  }
  public ClearPoints(): void {
    const [result] = this.native.ClearPoints()
    checkSdkReturn(result, 'BlendSpace1D:ClearPoints .emmylua/BlendSpace.d.lua:50 #1', {
      kind: 'nil',
    })
  }
}
export type BlendSpace1D = BlendSpace1DInstance

/**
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
  public get parameterNameX(): string {
    return this.native.parameterNameX
  }
  public get parameterNameY(): string {
    return this.native.parameterNameY
  }
  public GetParameterNameX(): string {
    return checkSdkReturn(
      this.native.GetParameterNameX(),
      'BlendSpace2D:GetParameterNameX .emmylua/BlendSpace.d.lua:59 #1',
      { kind: 'string' },
    )
  }
  public GetParameterNameY(): string {
    return checkSdkReturn(
      this.native.GetParameterNameY(),
      'BlendSpace2D:GetParameterNameY .emmylua/BlendSpace.d.lua:62 #1',
      { kind: 'string' },
    )
  }
  public AddPoint(x: number, y: number, animation: string, ...options: [speed?: number]): void {
    const [result] = this.native.AddPoint(x, y, animation, ...options)
    checkSdkReturn(result, 'BlendSpace2D:AddPoint .emmylua/BlendSpace.d.lua:69 #1', { kind: 'nil' })
  }
  public ClearPoints(): void {
    const [result] = this.native.ClearPoints()
    checkSdkReturn(result, 'BlendSpace2D:ClearPoints .emmylua/BlendSpace.d.lua:72 #1', {
      kind: 'nil',
    })
  }
  public BuildTriangulation(): void {
    const [result] = this.native.BuildTriangulation()
    checkSdkReturn(result, 'BlendSpace2D:BuildTriangulation .emmylua/BlendSpace.d.lua:75 #1', {
      kind: 'nil',
    })
  }
}
export type BlendSpace2D = BlendSpace2DInstance

/**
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
  public get sampleRate(): number {
    return this.native.sampleRate
  }
  public get frames(): number {
    return this.native.frames
  }
  public get duration(): number {
    return this.native.duration
  }
  public get released(): boolean {
    return this.native.released
  }
  public FromSound(sound: Sound, ...options: [channel?: number]): AudioBuffer {
    return AudioBufferInstance.wrap(
      checkSdkReturn(
        this.native.FromSound(sound.native, ...options),
        'AudioBuffer:FromSound .emmylua/AudioBuffer.d.lua:44 #1',
        { kind: 'AudioBuffer', classes: ['AudioBuffer'] },
      ),
    )
  }
  public GetSampleRate(): number {
    return checkSdkReturn(
      this.native.GetSampleRate(),
      'AudioBuffer:GetSampleRate .emmylua/AudioBuffer.d.lua:48 #1',
      { kind: 'integer' },
    )
  }
  public GetFrames(): number {
    return checkSdkReturn(
      this.native.GetFrames(),
      'AudioBuffer:GetFrames .emmylua/AudioBuffer.d.lua:52 #1',
      { kind: 'integer' },
    )
  }
  public GetDuration(): number {
    return checkSdkReturn(
      this.native.GetDuration(),
      'AudioBuffer:GetDuration .emmylua/AudioBuffer.d.lua:56 #1',
      { kind: 'number' },
    )
  }
  public IsReleased(): boolean {
    return checkSdkReturn(
      this.native.IsReleased(),
      'AudioBuffer:IsReleased .emmylua/AudioBuffer.d.lua:60 #1',
      { kind: 'boolean' },
    )
  }
  public GetPeak(): number {
    return checkSdkReturn(
      this.native.GetPeak(),
      'AudioBuffer:GetPeak .emmylua/AudioBuffer.d.lua:64 #1',
      { kind: 'number' },
    )
  }
  public Clone(): AudioBuffer {
    return AudioBufferInstance.wrap(
      checkSdkReturn(this.native.Clone(), 'AudioBuffer:Clone .emmylua/AudioBuffer.d.lua:68 #1', {
        kind: 'AudioBuffer',
        classes: ['AudioBuffer'],
      }),
    )
  }
  public Resize(frames: number): AudioBuffer {
    return AudioBufferInstance.wrap(
      checkSdkReturn(
        this.native.Resize(frames),
        'AudioBuffer:Resize .emmylua/AudioBuffer.d.lua:73 #1',
        { kind: 'AudioBuffer', classes: ['AudioBuffer'] },
      ),
    )
  }
  public GetSample(frame: number): number {
    return checkSdkReturn(
      this.native.GetSample(frame),
      'AudioBuffer:GetSample .emmylua/AudioBuffer.d.lua:78 #1',
      { kind: 'number' },
    )
  }
  public SetSample(frame: number, value: number): void {
    const [result] = this.native.SetSample(frame, value)
    checkSdkReturn(result, 'AudioBuffer:SetSample .emmylua/AudioBuffer.d.lua:84 #1', {
      kind: 'nil',
    })
  }
  public Release(): void {
    const [result] = this.native.Release()
    checkSdkReturn(result, 'AudioBuffer:Release .emmylua/AudioBuffer.d.lua:88 #1', {
      kind: 'nil',
    })
  }
  public Fill(value: number): AudioBuffer {
    return AudioBufferInstance.wrap(
      checkSdkReturn(this.native.Fill(value), 'AudioBuffer:Fill .emmylua/AudioBuffer.d.lua:93 #1', {
        kind: 'AudioBuffer',
        classes: ['AudioBuffer'],
      }),
    )
  }
  public Time(): AudioBuffer {
    return AudioBufferInstance.wrap(
      checkSdkReturn(this.native.Time(), 'AudioBuffer:Time .emmylua/AudioBuffer.d.lua:97 #1', {
        kind: 'AudioBuffer',
        classes: ['AudioBuffer'],
      }),
    )
  }
  public Position(): AudioBuffer {
    return AudioBufferInstance.wrap(
      checkSdkReturn(
        this.native.Position(),
        'AudioBuffer:Position .emmylua/AudioBuffer.d.lua:101 #1',
        { kind: 'AudioBuffer', classes: ['AudioBuffer'] },
      ),
    )
  }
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
  public Sin(): AudioBuffer {
    return AudioBufferInstance.wrap(
      checkSdkReturn(this.native.Sin(), 'AudioBuffer:Sin .emmylua/AudioBuffer.d.lua:124 #1', {
        kind: 'AudioBuffer',
        classes: ['AudioBuffer'],
      }),
    )
  }
  public Exp(): AudioBuffer {
    return AudioBufferInstance.wrap(
      checkSdkReturn(this.native.Exp(), 'AudioBuffer:Exp .emmylua/AudioBuffer.d.lua:128 #1', {
        kind: 'AudioBuffer',
        classes: ['AudioBuffer'],
      }),
    )
  }
  public Pow(exponent: number): AudioBuffer {
    return AudioBufferInstance.wrap(
      checkSdkReturn(
        this.native.Pow(exponent),
        'AudioBuffer:Pow .emmylua/AudioBuffer.d.lua:133 #1',
        { kind: 'AudioBuffer', classes: ['AudioBuffer'] },
      ),
    )
  }
  public Abs(): AudioBuffer {
    return AudioBufferInstance.wrap(
      checkSdkReturn(this.native.Abs(), 'AudioBuffer:Abs .emmylua/AudioBuffer.d.lua:137 #1', {
        kind: 'AudioBuffer',
        classes: ['AudioBuffer'],
      }),
    )
  }
  public Tanh(): AudioBuffer {
    return AudioBufferInstance.wrap(
      checkSdkReturn(this.native.Tanh(), 'AudioBuffer:Tanh .emmylua/AudioBuffer.d.lua:141 #1', {
        kind: 'AudioBuffer',
        classes: ['AudioBuffer'],
      }),
    )
  }
  public Fract(): AudioBuffer {
    return AudioBufferInstance.wrap(
      checkSdkReturn(this.native.Fract(), 'AudioBuffer:Fract .emmylua/AudioBuffer.d.lua:145 #1', {
        kind: 'AudioBuffer',
        classes: ['AudioBuffer'],
      }),
    )
  }
  public Clamp(min: number, max: number): AudioBuffer {
    return AudioBufferInstance.wrap(
      checkSdkReturn(
        this.native.Clamp(min, max),
        'AudioBuffer:Clamp .emmylua/AudioBuffer.d.lua:151 #1',
        { kind: 'AudioBuffer', classes: ['AudioBuffer'] },
      ),
    )
  }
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
  public Decay(tau: number, ...options: [attack?: number]): AudioBuffer {
    return AudioBufferInstance.wrap(
      checkSdkReturn(
        this.native.Decay(tau, ...options),
        'AudioBuffer:Decay .emmylua/AudioBuffer.d.lua:230 #1',
        { kind: 'AudioBuffer', classes: ['AudioBuffer'] },
      ),
    )
  }
  public Fade(inSeconds: number, outSeconds: number): AudioBuffer {
    return AudioBufferInstance.wrap(
      checkSdkReturn(
        this.native.Fade(inSeconds, outSeconds),
        'AudioBuffer:Fade .emmylua/AudioBuffer.d.lua:236 #1',
        { kind: 'AudioBuffer', classes: ['AudioBuffer'] },
      ),
    )
  }
  public SoftClip(drive: number): AudioBuffer {
    return AudioBufferInstance.wrap(
      checkSdkReturn(
        this.native.SoftClip(drive),
        'AudioBuffer:SoftClip .emmylua/AudioBuffer.d.lua:241 #1',
        { kind: 'AudioBuffer', classes: ['AudioBuffer'] },
      ),
    )
  }
  public Normalize(...options: [peak?: number]): AudioBuffer {
    return AudioBufferInstance.wrap(
      checkSdkReturn(
        this.native.Normalize(...options),
        'AudioBuffer:Normalize .emmylua/AudioBuffer.d.lua:246 #1',
        { kind: 'AudioBuffer', classes: ['AudioBuffer'] },
      ),
    )
  }
  public LoopCrossfade(seconds: number, ...options: [equalPower?: boolean]): AudioBuffer {
    return AudioBufferInstance.wrap(
      checkSdkReturn(
        this.native.LoopCrossfade(seconds, ...options),
        'AudioBuffer:LoopCrossfade .emmylua/AudioBuffer.d.lua:253 #1',
        { kind: 'AudioBuffer', classes: ['AudioBuffer'] },
      ),
    )
  }
  public static new(sampleRate: number, seconds: number): AudioBuffer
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
  public ToSound(...args: []): Sound
  public ToSound(...args: [right: AudioBuffer]): Sound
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
  public Add(...args: [value: number]): AudioBuffer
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

  public Multiply(...args: [value: number]): AudioBuffer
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

  public AddNoise(random: ApiMath.RandomGeneratorInstance, gain?: AudioLevel): AudioBuffer {
    return AudioBufferInstance.wrap(
      checkSdkReturn(
        this.native.AddNoise(random.native, gain?.native),
        'AudioBuffer:AddNoise .emmylua/AudioBuffer.d.lua:166 #1',
        { kind: 'AudioBuffer', classes: ['AudioBuffer'] },
      ),
    )
  }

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
export type AudioBuffer = AudioBufferInstance

export function AudioBuffer(sampleRate: number, seconds: number): AudioBuffer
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
  public get gain(): number {
    return this.native.gain
  }
  public set gain(value: number) {
    this.native.gain = value
  }
  public SetGain(gain: number): void {
    const [result] = this.native.SetGain(gain)
    checkSdkReturn(result, 'AudioGainEffect:SetGain .emmylua/AudioEffect.d.lua:38 #1', {
      kind: 'nil',
    })
  }
  public GetGain(): number {
    return checkSdkReturn(
      this.native.GetGain(),
      'AudioGainEffect:GetGain .emmylua/AudioEffect.d.lua:42 #1',
      { kind: 'number' },
    )
  }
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
export type AudioGainEffect = AudioGainEffectInstance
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
  public get type(): number {
    return this.native.type
  }
  public set type(value: number) {
    this.native.type = value
  }
  public get frequency(): number {
    return this.native.frequency
  }
  public set frequency(value: number) {
    this.native.frequency = value
  }
  public get q(): number {
    return this.native.q
  }
  public set q(value: number) {
    this.native.q = value
  }
  public SetType(typeValue: number): void {
    const [result] = this.native.SetType(typeValue)
    checkSdkReturn(result, 'AudioBiquadEffect:SetType .emmylua/AudioEffect.d.lua:58 #1', {
      kind: 'nil',
    })
  }
  public GetType(): number {
    return checkSdkReturn(
      this.native.GetType(),
      'AudioBiquadEffect:GetType .emmylua/AudioEffect.d.lua:62 #1',
      { kind: 'integer' },
    )
  }
  public SetFrequency(frequency: number): void {
    const [result] = this.native.SetFrequency(frequency)
    checkSdkReturn(result, 'AudioBiquadEffect:SetFrequency .emmylua/AudioEffect.d.lua:67 #1', {
      kind: 'nil',
    })
  }
  public GetFrequency(): number {
    return checkSdkReturn(
      this.native.GetFrequency(),
      'AudioBiquadEffect:GetFrequency .emmylua/AudioEffect.d.lua:71 #1',
      { kind: 'number' },
    )
  }
  public SetQ(q: number): void {
    const [result] = this.native.SetQ(q)
    checkSdkReturn(result, 'AudioBiquadEffect:SetQ .emmylua/AudioEffect.d.lua:76 #1', {
      kind: 'nil',
    })
  }
  public GetQ(): number {
    return checkSdkReturn(
      this.native.GetQ(),
      'AudioBiquadEffect:GetQ .emmylua/AudioEffect.d.lua:80 #1',
      { kind: 'number' },
    )
  }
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
export type AudioBiquadEffect = AudioBiquadEffectInstance
export function AudioBiquadEffect(): AudioBiquadEffect {
  return AudioBiquadEffectInstance.wrap(
    checkSdkReturn(Raw.AudioBiquadEffect(), 'AudioBiquadEffect .emmylua/AudioEffect.d.lua:47 #1', {
      kind: 'AudioBiquadEffect',
      classes: ['AudioBiquadEffect'],
    }),
  )
}

/**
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
  public get threshold(): number {
    return this.native.threshold
  }
  public set threshold(value: number) {
    this.native.threshold = value
  }
  public get knee(): number {
    return this.native.knee
  }
  public set knee(value: number) {
    this.native.knee = value
  }
  public get ratio(): number {
    return this.native.ratio
  }
  public set ratio(value: number) {
    this.native.ratio = value
  }
  public get attack(): number {
    return this.native.attack
  }
  public set attack(value: number) {
    this.native.attack = value
  }
  public get release(): number {
    return this.native.release
  }
  public set release(value: number) {
    this.native.release = value
  }
  public SetThreshold(db: number): void {
    const [result] = this.native.SetThreshold(db)
    checkSdkReturn(result, 'AudioCompressorEffect:SetThreshold .emmylua/AudioEffect.d.lua:98 #1', {
      kind: 'nil',
    })
  }
  public GetThreshold(): number {
    return checkSdkReturn(
      this.native.GetThreshold(),
      'AudioCompressorEffect:GetThreshold .emmylua/AudioEffect.d.lua:102 #1',
      { kind: 'number' },
    )
  }
  public SetKnee(db: number): void {
    const [result] = this.native.SetKnee(db)
    checkSdkReturn(result, 'AudioCompressorEffect:SetKnee .emmylua/AudioEffect.d.lua:107 #1', {
      kind: 'nil',
    })
  }
  public GetKnee(): number {
    return checkSdkReturn(
      this.native.GetKnee(),
      'AudioCompressorEffect:GetKnee .emmylua/AudioEffect.d.lua:111 #1',
      { kind: 'number' },
    )
  }
  public SetRatio(ratio: number): void {
    const [result] = this.native.SetRatio(ratio)
    checkSdkReturn(result, 'AudioCompressorEffect:SetRatio .emmylua/AudioEffect.d.lua:116 #1', {
      kind: 'nil',
    })
  }
  public GetRatio(): number {
    return checkSdkReturn(
      this.native.GetRatio(),
      'AudioCompressorEffect:GetRatio .emmylua/AudioEffect.d.lua:120 #1',
      { kind: 'number' },
    )
  }
  public SetAttack(seconds: number): void {
    const [result] = this.native.SetAttack(seconds)
    checkSdkReturn(result, 'AudioCompressorEffect:SetAttack .emmylua/AudioEffect.d.lua:125 #1', {
      kind: 'nil',
    })
  }
  public GetAttack(): number {
    return checkSdkReturn(
      this.native.GetAttack(),
      'AudioCompressorEffect:GetAttack .emmylua/AudioEffect.d.lua:129 #1',
      { kind: 'number' },
    )
  }
  public SetRelease(seconds: number): void {
    const [result] = this.native.SetRelease(seconds)
    checkSdkReturn(result, 'AudioCompressorEffect:SetRelease .emmylua/AudioEffect.d.lua:134 #1', {
      kind: 'nil',
    })
  }
  public GetRelease(): number {
    return checkSdkReturn(
      this.native.GetRelease(),
      'AudioCompressorEffect:GetRelease .emmylua/AudioEffect.d.lua:138 #1',
      { kind: 'number' },
    )
  }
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
export type AudioCompressorEffect = AudioCompressorEffectInstance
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
  public get threshold(): number {
    return this.native.threshold
  }
  public set threshold(value: number) {
    this.native.threshold = value
  }
  public SetThreshold(threshold: number): void {
    const [result] = this.native.SetThreshold(threshold)
    checkSdkReturn(result, 'AudioSoftClipEffect:SetThreshold .emmylua/AudioEffect.d.lua:155 #1', {
      kind: 'nil',
    })
  }
  public GetThreshold(): number {
    return checkSdkReturn(
      this.native.GetThreshold(),
      'AudioSoftClipEffect:GetThreshold .emmylua/AudioEffect.d.lua:159 #1',
      { kind: 'number' },
    )
  }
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
export type AudioSoftClipEffect = AudioSoftClipEffectInstance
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
  public get preDelay(): number {
    return this.native.preDelay
  }
  public set preDelay(value: number) {
    this.native.preDelay = value
  }
  public get decayTime(): number {
    return this.native.decayTime
  }
  public set decayTime(value: number) {
    this.native.decayTime = value
  }
  public get damping(): number {
    return this.native.damping
  }
  public set damping(value: number) {
    this.native.damping = value
  }
  public get roomSize(): number {
    return this.native.roomSize
  }
  public set roomSize(value: number) {
    this.native.roomSize = value
  }
  public get width(): number {
    return this.native.width
  }
  public set width(value: number) {
    this.native.width = value
  }
  public get lateGain(): number {
    return this.native.lateGain
  }
  public set lateGain(value: number) {
    this.native.lateGain = value
  }
  public SetPreDelay(seconds: number): void {
    const [result] = this.native.SetPreDelay(seconds)
    checkSdkReturn(result, 'AudioReverbEffect:SetPreDelay .emmylua/AudioEffect.d.lua:178 #1', {
      kind: 'nil',
    })
  }
  public GetPreDelay(): number {
    return checkSdkReturn(
      this.native.GetPreDelay(),
      'AudioReverbEffect:GetPreDelay .emmylua/AudioEffect.d.lua:182 #1',
      { kind: 'number' },
    )
  }
  public SetDecayTime(seconds: number): void {
    const [result] = this.native.SetDecayTime(seconds)
    checkSdkReturn(result, 'AudioReverbEffect:SetDecayTime .emmylua/AudioEffect.d.lua:187 #1', {
      kind: 'nil',
    })
  }
  public GetDecayTime(): number {
    return checkSdkReturn(
      this.native.GetDecayTime(),
      'AudioReverbEffect:GetDecayTime .emmylua/AudioEffect.d.lua:191 #1',
      { kind: 'number' },
    )
  }
  public SetDamping(damping: number): void {
    const [result] = this.native.SetDamping(damping)
    checkSdkReturn(result, 'AudioReverbEffect:SetDamping .emmylua/AudioEffect.d.lua:196 #1', {
      kind: 'nil',
    })
  }
  public GetDamping(): number {
    return checkSdkReturn(
      this.native.GetDamping(),
      'AudioReverbEffect:GetDamping .emmylua/AudioEffect.d.lua:200 #1',
      { kind: 'number' },
    )
  }
  public SetRoomSize(size: number): void {
    const [result] = this.native.SetRoomSize(size)
    checkSdkReturn(result, 'AudioReverbEffect:SetRoomSize .emmylua/AudioEffect.d.lua:205 #1', {
      kind: 'nil',
    })
  }
  public GetRoomSize(): number {
    return checkSdkReturn(
      this.native.GetRoomSize(),
      'AudioReverbEffect:GetRoomSize .emmylua/AudioEffect.d.lua:209 #1',
      { kind: 'number' },
    )
  }
  public SetWidth(width: number): void {
    const [result] = this.native.SetWidth(width)
    checkSdkReturn(result, 'AudioReverbEffect:SetWidth .emmylua/AudioEffect.d.lua:214 #1', {
      kind: 'nil',
    })
  }
  public GetWidth(): number {
    return checkSdkReturn(
      this.native.GetWidth(),
      'AudioReverbEffect:GetWidth .emmylua/AudioEffect.d.lua:218 #1',
      { kind: 'number' },
    )
  }
  public SetLateGain(gain: number): void {
    const [result] = this.native.SetLateGain(gain)
    checkSdkReturn(result, 'AudioReverbEffect:SetLateGain .emmylua/AudioEffect.d.lua:223 #1', {
      kind: 'nil',
    })
  }
  public GetLateGain(): number {
    return checkSdkReturn(
      this.native.GetLateGain(),
      'AudioReverbEffect:GetLateGain .emmylua/AudioEffect.d.lua:227 #1',
      { kind: 'number' },
    )
  }
  public ClearReflections(): void {
    const [result] = this.native.ClearReflections()
    checkSdkReturn(result, 'AudioReverbEffect:ClearReflections .emmylua/AudioEffect.d.lua:241 #1', {
      kind: 'nil',
    })
  }
  public static new(): AudioReverbEffect {
    return AudioReverbEffectInstance.wrap(
      checkSdkReturn(
        Raw.AudioReverbEffect.new(),
        'AudioReverbEffect.new .emmylua/AudioEffect.d.lua:173 #1',
        { kind: 'AudioReverbEffect', classes: ['AudioReverbEffect'] },
      ),
    )
  }
  public SetReflections(reflections: ReadonlyArray<ReadonlyArray<number>>): void {
    const [result] = this.native.SetReflections(reflections)
    checkSdkReturn(result, 'AudioReverbEffect:SetReflections .emmylua/AudioEffect.d.lua:233 #1', {
      kind: 'nil',
    })
  }

  public GetReflections(): ReadonlyArray<ReadonlyArray<number>> {
    return checkSdkReturn(
      this.native.GetReflections(),
      'AudioReverbEffect:GetReflections .emmylua/AudioEffect.d.lua:237 #1',
      { kind: 'array', element: { kind: 'array', element: { kind: 'number' } } },
    ).map((value) => value)
  }
}
export type AudioReverbEffect = AudioReverbEffectInstance
export function AudioReverbEffect(): AudioReverbEffect {
  return AudioReverbEffectInstance.wrap(
    checkSdkReturn(Raw.AudioReverbEffect(), 'AudioReverbEffect .emmylua/AudioEffect.d.lua:164 #1', {
      kind: 'AudioReverbEffect',
      classes: ['AudioReverbEffect'],
    }),
  )
}

/**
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
  public get constantBias(): number {
    return this.native.constantBias
  }
  public get slopeScaledBias(): number {
    return this.native.slopeScaledBias
  }
  public get normalOffset(): number {
    return this.native.normalOffset
  }
  public static new(): BiasParameters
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
export type BiasParameters = BiasParametersInstance
export function BiasParameters(): BiasParameters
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
  public get fadeStart(): number {
    return this.native.fadeStart
  }
  public get biasAutoAdjust(): number {
    return this.native.biasAutoAdjust
  }
  public static new(): CascadeParameters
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
export type CascadeParameters = CascadeParametersInstance
export function CascadeParameters(): CascadeParameters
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
  public get focus(): boolean {
    return this.native.focus
  }
  public get nonUniform(): boolean {
    return this.native.nonUniform
  }
  public get autoSize(): boolean {
    return this.native.autoSize
  }
  public get quantize(): number {
    return this.native.quantize
  }
  public get minView(): number {
    return this.native.minView
  }
  public static new(
    focus: boolean,
    nonUniform: boolean,
    autoSize: boolean,
    quantize: number,
    minView: number,
  ): FocusParameters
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
export type FocusParameters = FocusParametersInstance

export function FocusParameters(
  focus: boolean,
  nonUniform: boolean,
  autoSize: boolean,
  quantize: number,
  minView: number,
): FocusParameters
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
  public get time(): number {
    return this.native.time
  }
  public get value(): number {
    return this.native.value
  }
  public get interpMode(): number {
    return this.native.interpMode
  }
  public get tangentMode(): number {
    return this.native.tangentMode
  }
  public get arriveTangent(): number {
    return this.native.arriveTangent
  }
  public get leaveTangent(): number {
    return this.native.leaveTangent
  }
  public get tangentWeightMode(): number {
    return this.native.tangentWeightMode
  }
  public get arriveTangentWeight(): number {
    return this.native.arriveTangentWeight
  }
  public get leaveTangentWeight(): number {
    return this.native.leaveTangentWeight
  }
  public static new(): FloatCurveKey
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
export type FloatCurveKey = FloatCurveKeyInstance
export function FloatCurveKey(): FloatCurveKey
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
  public get numKeys(): number {
    return this.native.numKeys
  }
  public get preInfinityExtrap(): number {
    return this.native.preInfinityExtrap
  }
  public set preInfinityExtrap(value: number) {
    this.native.preInfinityExtrap = value
  }
  public get postInfinityExtrap(): number {
    return this.native.postInfinityExtrap
  }
  public set postInfinityExtrap(value: number) {
    this.native.postInfinityExtrap = value
  }
  public get tension(): number {
    return this.native.tension
  }
  public set tension(value: number) {
    this.native.tension = value
  }
  public Eval(time: number, ...options: [defaultValue?: number]): number {
    return checkSdkReturn(
      this.native.Eval(time, ...options),
      'FloatCurve:Eval .emmylua/FloatCurve.d.lua:103 #1',
      { kind: 'number' },
    )
  }
  public AddKey(key: FloatCurveKey): number {
    return checkSdkReturn(
      this.native.AddKey(key.native),
      'FloatCurve:AddKey .emmylua/FloatCurve.d.lua:108 #1',
      { kind: 'integer' },
    )
  }
  public SetKey(index: number, key: FloatCurveKey): boolean {
    return checkSdkReturn(
      this.native.SetKey(index, key.native),
      'FloatCurve:SetKey .emmylua/FloatCurve.d.lua:113 #1',
      { kind: 'boolean' },
    )
  }
  public GetKey(index: number): FloatCurveKey {
    return FloatCurveKeyInstance.wrap(
      checkSdkReturn(
        this.native.GetKey(index),
        'FloatCurve:GetKey .emmylua/FloatCurve.d.lua:117 #1',
        { kind: 'FloatCurveKey', classes: ['FloatCurveKey'] },
      ),
    )
  }
  public RemoveKey(index: number): boolean {
    return checkSdkReturn(
      this.native.RemoveKey(index),
      'FloatCurve:RemoveKey .emmylua/FloatCurve.d.lua:121 #1',
      { kind: 'boolean' },
    )
  }
  public ClearKeys(): void {
    const [result] = this.native.ClearKeys()
    checkSdkReturn(result, 'FloatCurve:ClearKeys .emmylua/FloatCurve.d.lua:124 #1', { kind: 'nil' })
  }
  public GetNumKeys(): number {
    return checkSdkReturn(
      this.native.GetNumKeys(),
      'FloatCurve:GetNumKeys .emmylua/FloatCurve.d.lua:127 #1',
      { kind: 'integer' },
    )
  }
  public SetPreInfinityExtrap(mode: number): void {
    const [result] = this.native.SetPreInfinityExtrap(mode)
    checkSdkReturn(result, 'FloatCurve:SetPreInfinityExtrap .emmylua/FloatCurve.d.lua:132 #1', {
      kind: 'nil',
    })
  }
  public GetPreInfinityExtrap(): number {
    return checkSdkReturn(
      this.native.GetPreInfinityExtrap(),
      'FloatCurve:GetPreInfinityExtrap .emmylua/FloatCurve.d.lua:135 #1',
      { kind: 'integer' },
    )
  }
  public SetPostInfinityExtrap(mode: number): void {
    const [result] = this.native.SetPostInfinityExtrap(mode)
    checkSdkReturn(result, 'FloatCurve:SetPostInfinityExtrap .emmylua/FloatCurve.d.lua:140 #1', {
      kind: 'nil',
    })
  }
  public GetPostInfinityExtrap(): number {
    return checkSdkReturn(
      this.native.GetPostInfinityExtrap(),
      'FloatCurve:GetPostInfinityExtrap .emmylua/FloatCurve.d.lua:143 #1',
      { kind: 'integer' },
    )
  }
  public SetTension(tension: number): void {
    const [result] = this.native.SetTension(tension)
    checkSdkReturn(result, 'FloatCurve:SetTension .emmylua/FloatCurve.d.lua:148 #1', {
      kind: 'nil',
    })
  }
  public GetTension(): number {
    return checkSdkReturn(
      this.native.GetTension(),
      'FloatCurve:GetTension .emmylua/FloatCurve.d.lua:151 #1',
      { kind: 'number' },
    )
  }
  public static new(...args: [other: FloatCurve]): FloatCurve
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
export type FloatCurve = FloatCurveInstance

export function FloatCurve(...args: [other: FloatCurve]): FloatCurve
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
  public get numVertexBuffers(): number {
    return this.native.numVertexBuffers
  }
  public set numVertexBuffers(value: number) {
    this.native.numVertexBuffers = value
  }
  public get indexBuffer(): IndexBuffer {
    return IndexBufferInstance.wrap(this.native.indexBuffer)
  }
  public set indexBuffer(value: IndexBuffer) {
    this.native.indexBuffer = value.native
  }
  public get primitiveType(): number {
    return this.native.primitiveType
  }
  public get indexStart(): number {
    return this.native.indexStart
  }
  public get indexCount(): number {
    return this.native.indexCount
  }
  public get vertexStart(): number {
    return this.native.vertexStart
  }
  public get vertexCount(): number {
    return this.native.vertexCount
  }
  public get lodDistance(): number {
    return this.native.lodDistance
  }
  public set lodDistance(value: number) {
    this.native.lodDistance = value
  }
  public get empty(): boolean {
    return this.native.empty
  }
  public SetNumVertexBuffers(num: number): boolean {
    return checkSdkReturn(
      this.native.SetNumVertexBuffers(num),
      'Geometry:SetNumVertexBuffers .emmylua/Geometry.d.lua:22 #1',
      { kind: 'boolean' },
    )
  }
  public SetVertexBuffer(index: number, buffer: VertexBuffer): boolean {
    return checkSdkReturn(
      this.native.SetVertexBuffer(index, buffer.native),
      'Geometry:SetVertexBuffer .emmylua/Geometry.d.lua:27 #1',
      { kind: 'boolean' },
    )
  }
  public SetIndexBuffer(buffer: IndexBuffer): void {
    const [result] = this.native.SetIndexBuffer(buffer.native)
    checkSdkReturn(result, 'Geometry:SetIndexBuffer .emmylua/Geometry.d.lua:31 #1', { kind: 'nil' })
  }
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
  public SetLodDistance(distance: number): void {
    const [result] = this.native.SetLodDistance(distance)
    checkSdkReturn(result, 'Geometry:SetLodDistance .emmylua/Geometry.d.lua:51 #1', { kind: 'nil' })
  }
  public GetNumVertexBuffers(): number {
    return checkSdkReturn(
      this.native.GetNumVertexBuffers(),
      'Geometry:GetNumVertexBuffers .emmylua/Geometry.d.lua:54 #1',
      { kind: 'integer' },
    )
  }
  public GetVertexBuffer(index: number): VertexBuffer {
    return VertexBufferInstance.wrap(
      checkSdkReturn(
        this.native.GetVertexBuffer(index),
        'Geometry:GetVertexBuffer .emmylua/Geometry.d.lua:58 #1',
        { kind: 'VertexBuffer', classes: ['VertexBuffer'] },
      ),
    )
  }
  public GetIndexBuffer(): IndexBuffer {
    return IndexBufferInstance.wrap(
      checkSdkReturn(
        this.native.GetIndexBuffer(),
        'Geometry:GetIndexBuffer .emmylua/Geometry.d.lua:61 #1',
        { kind: 'IndexBuffer', classes: ['IndexBuffer'] },
      ),
    )
  }
  public GetPrimitiveType(): number {
    return checkSdkReturn(
      this.native.GetPrimitiveType(),
      'Geometry:GetPrimitiveType .emmylua/Geometry.d.lua:64 #1',
      { kind: 'integer' },
    )
  }
  public GetIndexStart(): number {
    return checkSdkReturn(
      this.native.GetIndexStart(),
      'Geometry:GetIndexStart .emmylua/Geometry.d.lua:67 #1',
      { kind: 'integer' },
    )
  }
  public GetIndexCount(): number {
    return checkSdkReturn(
      this.native.GetIndexCount(),
      'Geometry:GetIndexCount .emmylua/Geometry.d.lua:70 #1',
      { kind: 'integer' },
    )
  }
  public GetVertexStart(): number {
    return checkSdkReturn(
      this.native.GetVertexStart(),
      'Geometry:GetVertexStart .emmylua/Geometry.d.lua:73 #1',
      { kind: 'integer' },
    )
  }
  public GetVertexCount(): number {
    return checkSdkReturn(
      this.native.GetVertexCount(),
      'Geometry:GetVertexCount .emmylua/Geometry.d.lua:76 #1',
      { kind: 'integer' },
    )
  }
  public GetLodDistance(): number {
    return checkSdkReturn(
      this.native.GetLodDistance(),
      'Geometry:GetLodDistance .emmylua/Geometry.d.lua:79 #1',
      { kind: 'number' },
    )
  }
  public IsEmpty(): boolean {
    return checkSdkReturn(this.native.IsEmpty(), 'Geometry:IsEmpty .emmylua/Geometry.d.lua:82 #1', {
      kind: 'boolean',
    })
  }
  public static new(): Geometry {
    return GeometryInstance.wrap(
      checkSdkReturn(Raw.Geometry.new(), 'Geometry.new .emmylua/Geometry.d.lua:18 #1', {
        kind: 'Geometry',
        classes: ['Geometry'],
      }),
    )
  }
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
export type Geometry = GeometryInstance
export function Geometry(): Geometry {
  return GeometryInstance.wrap(
    checkSdkReturn(Raw.Geometry(), 'Geometry .emmylua/Geometry.d.lua:6 #1', {
      kind: 'Geometry',
      classes: ['Geometry'],
    }),
  )
}

/**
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
  public get type(): number {
    return this.native.type
  }
  public get semantic(): number {
    return this.native.semantic
  }
  public get index(): number {
    return this.native.index
  }
  public get perInstance(): boolean {
    return this.native.perInstance
  }
  public get offset(): number {
    return this.native.offset
  }
  public static new(): VertexElement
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
export type VertexElement = VertexElementInstance
export function VertexElement(): VertexElement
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
  public get shadowed(): boolean {
    return this.native.shadowed
  }
  public set shadowed(value: boolean) {
    this.native.shadowed = value
  }
  public get dynamic(): boolean {
    return this.native.dynamic
  }
  public get indexCount(): number {
    return this.native.indexCount
  }
  public get indexSize(): number {
    return this.native.indexSize
  }
  public SetShadowed(enable: boolean): void {
    const [result] = this.native.SetShadowed(enable)
    checkSdkReturn(result, 'IndexBuffer:SetShadowed .emmylua/IndexBuffer.d.lua:17 #1', {
      kind: 'nil',
    })
  }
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
  public SetData(data: VectorBuffer): boolean {
    return checkSdkReturn(
      this.native.SetData(data.native),
      'IndexBuffer:SetData .emmylua/IndexBuffer.d.lua:27 #1',
      { kind: 'boolean' },
    )
  }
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
  public GetData(): VectorBuffer {
    return VectorBufferInstance.wrap(
      checkSdkReturn(
        this.native.GetData(),
        'IndexBuffer:GetData .emmylua/IndexBuffer.d.lua:37 #1',
        { kind: 'VectorBuffer', classes: ['VectorBuffer'] },
      ),
    )
  }
  public IsShadowed(): boolean {
    return checkSdkReturn(
      this.native.IsShadowed(),
      'IndexBuffer:IsShadowed .emmylua/IndexBuffer.d.lua:40 #1',
      { kind: 'boolean' },
    )
  }
  public IsDynamic(): boolean {
    return checkSdkReturn(
      this.native.IsDynamic(),
      'IndexBuffer:IsDynamic .emmylua/IndexBuffer.d.lua:43 #1',
      { kind: 'boolean' },
    )
  }
  public GetIndexCount(): number {
    return checkSdkReturn(
      this.native.GetIndexCount(),
      'IndexBuffer:GetIndexCount .emmylua/IndexBuffer.d.lua:46 #1',
      { kind: 'integer' },
    )
  }
  public GetIndexSize(): number {
    return checkSdkReturn(
      this.native.GetIndexSize(),
      'IndexBuffer:GetIndexSize .emmylua/IndexBuffer.d.lua:49 #1',
      { kind: 'integer' },
    )
  }
  public static new(): IndexBuffer {
    return IndexBufferInstance.wrap(
      checkSdkReturn(Raw.IndexBuffer.new(), 'IndexBuffer.new .emmylua/IndexBuffer.d.lua:13 #1', {
        kind: 'IndexBuffer',
        classes: ['IndexBuffer'],
      }),
    )
  }
}
export type IndexBuffer = IndexBufferInstance
export function IndexBuffer(): IndexBuffer {
  return IndexBufferInstance.wrap(
    checkSdkReturn(Raw.IndexBuffer(), 'IndexBuffer .emmylua/IndexBuffer.d.lua:6 #1', {
      kind: 'IndexBuffer',
      classes: ['IndexBuffer'],
    }),
  )
}

/**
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
  public get shadowed(): boolean {
    return this.native.shadowed
  }
  public set shadowed(value: boolean) {
    this.native.shadowed = value
  }
  public get dynamic(): boolean {
    return this.native.dynamic
  }
  public get vertexCount(): number {
    return this.native.vertexCount
  }
  public get vertexSize(): number {
    return this.native.vertexSize
  }
  public get elementMask(): number {
    return this.native.elementMask
  }
  public SetShadowed(enable: boolean): void {
    const [result] = this.native.SetShadowed(enable)
    checkSdkReturn(result, 'VertexBuffer:SetShadowed .emmylua/VertexBuffer.d.lua:18 #1', {
      kind: 'nil',
    })
  }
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
  public SetData(data: VectorBuffer): boolean {
    return checkSdkReturn(
      this.native.SetData(data.native),
      'VertexBuffer:SetData .emmylua/VertexBuffer.d.lua:34 #1',
      { kind: 'boolean' },
    )
  }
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
  public GetData(): VectorBuffer {
    return VectorBufferInstance.wrap(
      checkSdkReturn(
        this.native.GetData(),
        'VertexBuffer:GetData .emmylua/VertexBuffer.d.lua:44 #1',
        { kind: 'VectorBuffer', classes: ['VectorBuffer'] },
      ),
    )
  }
  public IsShadowed(): boolean {
    return checkSdkReturn(
      this.native.IsShadowed(),
      'VertexBuffer:IsShadowed .emmylua/VertexBuffer.d.lua:47 #1',
      { kind: 'boolean' },
    )
  }
  public IsDynamic(): boolean {
    return checkSdkReturn(
      this.native.IsDynamic(),
      'VertexBuffer:IsDynamic .emmylua/VertexBuffer.d.lua:50 #1',
      { kind: 'boolean' },
    )
  }
  public GetVertexCount(): number {
    return checkSdkReturn(
      this.native.GetVertexCount(),
      'VertexBuffer:GetVertexCount .emmylua/VertexBuffer.d.lua:53 #1',
      { kind: 'integer' },
    )
  }
  public GetVertexSize(): number {
    return checkSdkReturn(
      this.native.GetVertexSize(),
      'VertexBuffer:GetVertexSize .emmylua/VertexBuffer.d.lua:56 #1',
      { kind: 'integer' },
    )
  }
  public GetElements(): ReadonlyArray<VertexElement> {
    return checkSdkReturn(
      this.native.GetElements(),
      'VertexBuffer:GetElements .emmylua/VertexBuffer.d.lua:59 #1',
      { kind: 'array', element: { kind: 'VertexElement', classes: ['VertexElement'] } },
    ).map((v) => VertexElementInstance.wrap(v))
  }
  public HasElement(semantic: number, ...options: [index?: number]): boolean {
    return checkSdkReturn(
      this.native.HasElement(semantic, ...options),
      'VertexBuffer:HasElement .emmylua/VertexBuffer.d.lua:64 #1',
      { kind: 'boolean' },
    )
  }
  public GetElementOffset(semantic: number, ...options: [index?: number]): number {
    return checkSdkReturn(
      this.native.GetElementOffset(semantic, ...options),
      'VertexBuffer:GetElementOffset .emmylua/VertexBuffer.d.lua:75 #1',
      { kind: 'integer' },
    )
  }
  public GetElementMask(): number {
    return checkSdkReturn(
      this.native.GetElementMask(),
      'VertexBuffer:GetElementMask .emmylua/VertexBuffer.d.lua:84 #1',
      { kind: 'integer' },
    )
  }
  public static new(): VertexBuffer {
    return VertexBufferInstance.wrap(
      checkSdkReturn(Raw.VertexBuffer.new(), 'VertexBuffer.new .emmylua/VertexBuffer.d.lua:14 #1', {
        kind: 'VertexBuffer',
        classes: ['VertexBuffer'],
      }),
    )
  }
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
export type VertexBuffer = VertexBufferInstance
export function VertexBuffer(): VertexBuffer {
  return VertexBufferInstance.wrap(
    checkSdkReturn(Raw.VertexBuffer(), 'VertexBuffer .emmylua/VertexBuffer.d.lua:6 #1', {
      kind: 'VertexBuffer',
      classes: ['VertexBuffer'],
    }),
  )
}

/**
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
  public get damping(): number {
    return this.native.damping
  }
  public get stiffness(): number {
    return this.native.stiffness
  }
  public get worldDampingLocation(): number {
    return this.native.worldDampingLocation
  }
  public get worldDampingRotation(): number {
    return this.native.worldDampingRotation
  }
  public get radius(): number {
    return this.native.radius
  }
  public get limitAngle(): number {
    return this.native.limitAngle
  }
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
export type KawaiiPhysicsSettings = KawaiiPhysicsSettingsInstance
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
  public get rootBone(): string {
    return this.native.rootBone
  }
  public get overrideExcludeBones(): ReadonlyArray<string> {
    return this.native.overrideExcludeBones
  }
  public get useOverrideExcludeBones(): boolean {
    return this.native.useOverrideExcludeBones
  }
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
export type KawaiiPhysicsRootBoneSetting = KawaiiPhysicsRootBoneSettingInstance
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
  public get radius(): number {
    return this.native.radius
  }
  public get limitType(): number {
    return this.native.limitType
  }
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
export type KawaiiPhysicsSphericalLimit = KawaiiPhysicsSphericalLimitInstance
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
  public get radius(): number {
    return this.native.radius
  }
  public get length(): number {
    return this.native.length
  }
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
export type KawaiiPhysicsCapsuleLimit = KawaiiPhysicsCapsuleLimitInstance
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
  public get extent(): Vector3 {
    return Vector3Instance.wrap(this.native.extent)
  }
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
export type KawaiiPhysicsBoxLimit = KawaiiPhysicsBoxLimitInstance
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
export type KawaiiPhysicsPlanarLimit = KawaiiPhysicsPlanarLimitInstance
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
  public get bone1(): string {
    return this.native.bone1
  }
  public get bone2(): string {
    return this.native.bone2
  }
  public get overrideCompliance(): boolean {
    return this.native.overrideCompliance
  }
  public get complianceType(): number {
    return this.native.complianceType
  }
  public get excludeFromSubdivision(): boolean {
    return this.native.excludeFromSubdivision
  }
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
export type KawaiiPhysicsModifyBoneConstraint = KawaiiPhysicsModifyBoneConstraintInstance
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
  public get bone(): string {
    return this.native.bone
  }
  public get includeChildBones(): boolean {
    return this.native.includeChildBones
  }
  public get scaleCurveByBoneLengthRate(): FloatCurve {
    return FloatCurveInstance.wrap(this.native.scaleCurveByBoneLengthRate)
  }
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
export type KawaiiPhysicsSyncTargetRoot = KawaiiPhysicsSyncTargetRootInstance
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
  public get bone(): string {
    return this.native.bone
  }
  public get globalScale(): Vector3 {
    return Vector3Instance.wrap(this.native.globalScale)
  }
  public get scaleCurveByDeltaDistance(): FloatCurve {
    return FloatCurveInstance.wrap(this.native.scaleCurveByDeltaDistance)
  }
  public get applyDirectionX(): number {
    return this.native.applyDirectionX
  }
  public get applyDirectionY(): number {
    return this.native.applyDirectionY
  }
  public get applyDirectionZ(): number {
    return this.native.applyDirectionZ
  }
  public get enableDistanceAttenuation(): boolean {
    return this.native.enableDistanceAttenuation
  }
  public get attenuationInnerRadius(): number {
    return this.native.attenuationInnerRadius
  }
  public get attenuationOuterRadius(): number {
    return this.native.attenuationOuterRadius
  }
  public get maxAttenuationRate(): number {
    return this.native.maxAttenuationRate
  }
  public AddTargetRoot(value: KawaiiPhysicsSyncTargetRoot): void {
    const [result] = this.native.AddTargetRoot(value.native)
    checkSdkReturn(
      result,
      'KawaiiPhysicsSyncBone:AddTargetRoot .emmylua/KawaiiPhysics.d.lua:219 #1',
      { kind: 'nil' },
    )
  }
  public ClearTargetRoots(): void {
    const [result] = this.native.ClearTargetRoots()
    checkSdkReturn(
      result,
      'KawaiiPhysicsSyncBone:ClearTargetRoots .emmylua/KawaiiPhysics.d.lua:222 #1',
      { kind: 'nil' },
    )
  }
  public GetNumTargetRoots(): number {
    return checkSdkReturn(
      this.native.GetNumTargetRoots(),
      'KawaiiPhysicsSyncBone:GetNumTargetRoots .emmylua/KawaiiPhysics.d.lua:225 #1',
      { kind: 'integer' },
    )
  }
  public GetTargetRoot(index: number): KawaiiPhysicsSyncTargetRoot {
    return KawaiiPhysicsSyncTargetRootInstance.wrap(
      checkSdkReturn(
        this.native.GetTargetRoot(index),
        'KawaiiPhysicsSyncBone:GetTargetRoot .emmylua/KawaiiPhysics.d.lua:229 #1',
        { kind: 'KawaiiPhysicsSyncTargetRoot', classes: ['KawaiiPhysicsSyncTargetRoot'] },
      ),
    )
  }
  public SetTargetRoot(index: number, value: KawaiiPhysicsSyncTargetRoot): boolean {
    return checkSdkReturn(
      this.native.SetTargetRoot(index, value.native),
      'KawaiiPhysicsSyncBone:SetTargetRoot .emmylua/KawaiiPhysics.d.lua:234 #1',
      { kind: 'boolean' },
    )
  }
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
export type KawaiiPhysicsSyncBone = KawaiiPhysicsSyncBoneInstance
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
  public get color(): Color {
    return ColorInstance.wrap(this.native.color)
  }
  public get time(): number {
    return this.native.time
  }
  public Interpolate(next: ColorFrame, time: number): Color {
    return ColorInstance.wrap(
      checkSdkReturn(
        this.native.Interpolate(next.native, time),
        'ColorFrame:Interpolate .emmylua/ParticleEffect.d.lua:30 #1',
        { kind: 'Color', classes: ['Color'] },
      ),
    )
  }
  public static new(...args: [color: Color]): ColorFrame
  public static new(...args: [color: Color, time: number]): ColorFrame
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
export type ColorFrame = ColorFrameInstance

export function ColorFrame(...args: [color: Color]): ColorFrame
export function ColorFrame(...args: [color: Color, time: number]): ColorFrame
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
  public get uv(): Rect {
    return RectInstance.wrap(this.native.uv)
  }
  public get time(): number {
    return this.native.time
  }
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
export type TextureFrame = TextureFrameInstance
export function TextureFrame(): TextureFrame {
  return TextureFrameInstance.wrap(
    checkSdkReturn(Raw.TextureFrame(), 'TextureFrame .emmylua/ParticleEffect.d.lua:35 #1', {
      kind: 'TextureFrame',
      classes: ['TextureFrame'],
    }),
  )
}

/**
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
  public get name(): string {
    return this.native.name
  }
  public get index(): number {
    return this.native.index
  }
  public get blendMode(): number {
    return this.native.blendMode
  }
  public set blendMode(value: number) {
    this.native.blendMode = value
  }
  public get cullMode(): number {
    return this.native.cullMode
  }
  public set cullMode(value: number) {
    this.native.cullMode = value
  }
  public get depthTestMode(): number {
    return this.native.depthTestMode
  }
  public set depthTestMode(value: number) {
    this.native.depthTestMode = value
  }
  public get lightingMode(): number {
    return this.native.lightingMode
  }
  public set lightingMode(value: number) {
    this.native.lightingMode = value
  }
  public get depthWrite(): boolean {
    return this.native.depthWrite
  }
  public set depthWrite(value: boolean) {
    this.native.depthWrite = value
  }
  public get alphaToCoverage(): boolean {
    return this.native.alphaToCoverage
  }
  public set alphaToCoverage(value: boolean) {
    this.native.alphaToCoverage = value
  }
  public get desktop(): boolean {
    return this.native.desktop
  }
  public get vertexShader(): string {
    return this.native.vertexShader
  }
  public set vertexShader(value: string) {
    this.native.vertexShader = value
  }
  public get pixelShader(): string {
    return this.native.pixelShader
  }
  public set pixelShader(value: string) {
    this.native.pixelShader = value
  }
  public get vertexShaderDefines(): string {
    return this.native.vertexShaderDefines
  }
  public set vertexShaderDefines(value: string) {
    this.native.vertexShaderDefines = value
  }
  public get pixelShaderDefines(): string {
    return this.native.pixelShaderDefines
  }
  public set pixelShaderDefines(value: string) {
    this.native.pixelShaderDefines = value
  }
  public get vertexShaderDefineExcludes(): string {
    return this.native.vertexShaderDefineExcludes
  }
  public set vertexShaderDefineExcludes(value: string) {
    this.native.vertexShaderDefineExcludes = value
  }
  public get pixelShaderDefineExcludes(): string {
    return this.native.pixelShaderDefineExcludes
  }
  public set pixelShaderDefineExcludes(value: string) {
    this.native.pixelShaderDefineExcludes = value
  }
  public SetBlendMode(mode: number): void {
    const [result] = this.native.SetBlendMode(mode)
    checkSdkReturn(result, 'Pass:SetBlendMode .emmylua/Technique.d.lua:34 #1', { kind: 'nil' })
  }
  public SetCullMode(mode: number): void {
    const [result] = this.native.SetCullMode(mode)
    checkSdkReturn(result, 'Pass:SetCullMode .emmylua/Technique.d.lua:38 #1', { kind: 'nil' })
  }
  public SetDepthTestMode(mode: number): void {
    const [result] = this.native.SetDepthTestMode(mode)
    checkSdkReturn(result, 'Pass:SetDepthTestMode .emmylua/Technique.d.lua:42 #1', { kind: 'nil' })
  }
  public SetLightingMode(mode: number): void {
    const [result] = this.native.SetLightingMode(mode)
    checkSdkReturn(result, 'Pass:SetLightingMode .emmylua/Technique.d.lua:46 #1', { kind: 'nil' })
  }
  public SetDepthWrite(enable: boolean): void {
    const [result] = this.native.SetDepthWrite(enable)
    checkSdkReturn(result, 'Pass:SetDepthWrite .emmylua/Technique.d.lua:50 #1', { kind: 'nil' })
  }
  public SetAlphaToCoverage(enable: boolean): void {
    const [result] = this.native.SetAlphaToCoverage(enable)
    checkSdkReturn(result, 'Pass:SetAlphaToCoverage .emmylua/Technique.d.lua:54 #1', {
      kind: 'nil',
    })
  }
  public SetIsDesktop(enable: boolean): void {
    const [result] = this.native.SetIsDesktop(enable)
    checkSdkReturn(result, 'Pass:SetIsDesktop .emmylua/Technique.d.lua:58 #1', { kind: 'nil' })
  }
  public SetVertexShader(name: string): void {
    const [result] = this.native.SetVertexShader(name)
    checkSdkReturn(result, 'Pass:SetVertexShader .emmylua/Technique.d.lua:62 #1', { kind: 'nil' })
  }
  public SetPixelShader(name: string): void {
    const [result] = this.native.SetPixelShader(name)
    checkSdkReturn(result, 'Pass:SetPixelShader .emmylua/Technique.d.lua:66 #1', { kind: 'nil' })
  }
  public SetVertexShaderDefines(defines: string): void {
    const [result] = this.native.SetVertexShaderDefines(defines)
    checkSdkReturn(result, 'Pass:SetVertexShaderDefines .emmylua/Technique.d.lua:70 #1', {
      kind: 'nil',
    })
  }
  public SetPixelShaderDefines(defines: string): void {
    const [result] = this.native.SetPixelShaderDefines(defines)
    checkSdkReturn(result, 'Pass:SetPixelShaderDefines .emmylua/Technique.d.lua:74 #1', {
      kind: 'nil',
    })
  }
  public SetVertexShaderDefineExcludes(excludes: string): void {
    const [result] = this.native.SetVertexShaderDefineExcludes(excludes)
    checkSdkReturn(result, 'Pass:SetVertexShaderDefineExcludes .emmylua/Technique.d.lua:78 #1', {
      kind: 'nil',
    })
  }
  public SetPixelShaderDefineExcludes(excludes: string): void {
    const [result] = this.native.SetPixelShaderDefineExcludes(excludes)
    checkSdkReturn(result, 'Pass:SetPixelShaderDefineExcludes .emmylua/Technique.d.lua:82 #1', {
      kind: 'nil',
    })
  }
  public ReleaseShaders(): void {
    const [result] = this.native.ReleaseShaders()
    checkSdkReturn(result, 'Pass:ReleaseShaders .emmylua/Technique.d.lua:85 #1', { kind: 'nil' })
  }
  public GetName(): string {
    return checkSdkReturn(this.native.GetName(), 'Pass:GetName .emmylua/Technique.d.lua:88 #1', {
      kind: 'string',
    })
  }
  public GetIndex(): number {
    return checkSdkReturn(this.native.GetIndex(), 'Pass:GetIndex .emmylua/Technique.d.lua:91 #1', {
      kind: 'integer',
    })
  }
  public GetCullMode(): number {
    return checkSdkReturn(
      this.native.GetCullMode(),
      'Pass:GetCullMode .emmylua/Technique.d.lua:94 #1',
      { kind: 'integer' },
    )
  }
  public GetBlendMode(): number {
    return checkSdkReturn(
      this.native.GetBlendMode(),
      'Pass:GetBlendMode .emmylua/Technique.d.lua:97 #1',
      { kind: 'integer' },
    )
  }
  public GetDepthTestMode(): number {
    return checkSdkReturn(
      this.native.GetDepthTestMode(),
      'Pass:GetDepthTestMode .emmylua/Technique.d.lua:100 #1',
      { kind: 'integer' },
    )
  }
  public GetLightingMode(): number {
    return checkSdkReturn(
      this.native.GetLightingMode(),
      'Pass:GetLightingMode .emmylua/Technique.d.lua:103 #1',
      { kind: 'integer' },
    )
  }
  public GetDepthWrite(): boolean {
    return checkSdkReturn(
      this.native.GetDepthWrite(),
      'Pass:GetDepthWrite .emmylua/Technique.d.lua:106 #1',
      { kind: 'boolean' },
    )
  }
  public GetAlphaToCoverage(): boolean {
    return checkSdkReturn(
      this.native.GetAlphaToCoverage(),
      'Pass:GetAlphaToCoverage .emmylua/Technique.d.lua:109 #1',
      { kind: 'boolean' },
    )
  }
  public IsDesktop(): boolean {
    return checkSdkReturn(
      this.native.IsDesktop(),
      'Pass:IsDesktop .emmylua/Technique.d.lua:112 #1',
      { kind: 'boolean' },
    )
  }
  public GetVertexShader(): string {
    return checkSdkReturn(
      this.native.GetVertexShader(),
      'Pass:GetVertexShader .emmylua/Technique.d.lua:115 #1',
      { kind: 'string' },
    )
  }
  public GetPixelShader(): string {
    return checkSdkReturn(
      this.native.GetPixelShader(),
      'Pass:GetPixelShader .emmylua/Technique.d.lua:118 #1',
      { kind: 'string' },
    )
  }
  public GetVertexShaderDefines(): string {
    return checkSdkReturn(
      this.native.GetVertexShaderDefines(),
      'Pass:GetVertexShaderDefines .emmylua/Technique.d.lua:121 #1',
      { kind: 'string' },
    )
  }
  public GetPixelShaderDefines(): string {
    return checkSdkReturn(
      this.native.GetPixelShaderDefines(),
      'Pass:GetPixelShaderDefines .emmylua/Technique.d.lua:124 #1',
      { kind: 'string' },
    )
  }
  public GetVertexShaderDefineExcludes(): string {
    return checkSdkReturn(
      this.native.GetVertexShaderDefineExcludes(),
      'Pass:GetVertexShaderDefineExcludes .emmylua/Technique.d.lua:127 #1',
      { kind: 'string' },
    )
  }
  public GetPixelShaderDefineExcludes(): string {
    return checkSdkReturn(
      this.native.GetPixelShaderDefineExcludes(),
      'Pass:GetPixelShaderDefineExcludes .emmylua/Technique.d.lua:130 #1',
      { kind: 'string' },
    )
  }
}
export type Pass = PassInstance

/**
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
  public get orientation(): number {
    return this.native.orientation
  }
  public get width(): number {
    return this.native.width
  }
  public get height(): number {
    return this.native.height
  }
  public get tileWidth(): number {
    return this.native.tileWidth
  }
  public get tileHeight(): number {
    return this.native.tileHeight
  }
  public get mapWidth(): number {
    return this.native.mapWidth
  }
  public get mapHeight(): number {
    return this.native.mapHeight
  }
  public GetMapWidth(): number {
    return checkSdkReturn(
      this.native.GetMapWidth(),
      'TileMapInfo2D:GetMapWidth .emmylua/TileMapDefs2D.d.lua:55 #1',
      { kind: 'number' },
    )
  }
  public GetMapHeight(): number {
    return checkSdkReturn(
      this.native.GetMapHeight(),
      'TileMapInfo2D:GetMapHeight .emmylua/TileMapDefs2D.d.lua:58 #1',
      { kind: 'number' },
    )
  }
}
export type TileMapInfo2D = TileMapInfo2DInstance

/**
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
  public HasProperty(name: string): boolean {
    return checkSdkReturn(
      this.native.HasProperty(name),
      'PropertySet2D:HasProperty .emmylua/TileMapDefs2D.d.lua:66 #1',
      { kind: 'boolean' },
    )
  }
  public GetProperty(name: string): string {
    return checkSdkReturn(
      this.native.GetProperty(name),
      'PropertySet2D:GetProperty .emmylua/TileMapDefs2D.d.lua:70 #1',
      { kind: 'string' },
    )
  }
}
export type PropertySet2D = PropertySet2DInstance

/**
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
  public get gid(): number {
    return this.native.gid
  }
  public get sprite(): Sprite2D {
    return Sprite2DInstance.wrap(this.native.sprite)
  }
  public GetGid(): number {
    return checkSdkReturn(
      this.native.GetGid(),
      'Tile2D:GetGid .emmylua/TileMapDefs2D.d.lua:79 #1',
      { kind: 'integer' },
    )
  }
  public GetFlipX(): boolean {
    return checkSdkReturn(
      this.native.GetFlipX(),
      'Tile2D:GetFlipX .emmylua/TileMapDefs2D.d.lua:82 #1',
      { kind: 'boolean' },
    )
  }
  public GetFlipY(): boolean {
    return checkSdkReturn(
      this.native.GetFlipY(),
      'Tile2D:GetFlipY .emmylua/TileMapDefs2D.d.lua:85 #1',
      { kind: 'boolean' },
    )
  }
  public GetSwapXY(): boolean {
    return checkSdkReturn(
      this.native.GetSwapXY(),
      'Tile2D:GetSwapXY .emmylua/TileMapDefs2D.d.lua:88 #1',
      { kind: 'boolean' },
    )
  }
  public GetSprite(): Sprite2D {
    return Sprite2DInstance.wrap(
      checkSdkReturn(
        this.native.GetSprite(),
        'Tile2D:GetSprite .emmylua/TileMapDefs2D.d.lua:91 #1',
        { kind: 'Sprite2D', classes: ['Sprite2D'] },
      ),
    )
  }
  public HasProperty(name: string): boolean {
    return checkSdkReturn(
      this.native.HasProperty(name),
      'Tile2D:HasProperty .emmylua/TileMapDefs2D.d.lua:95 #1',
      { kind: 'boolean' },
    )
  }
  public GetProperty(name: string): string {
    return checkSdkReturn(
      this.native.GetProperty(name),
      'Tile2D:GetProperty .emmylua/TileMapDefs2D.d.lua:99 #1',
      { kind: 'string' },
    )
  }
}
export type Tile2D = Tile2DInstance

/**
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
  public get objectType(): number {
    return this.native.objectType
  }
  public get name(): string {
    return this.native.name
  }
  public get type(): string {
    return this.native.type
  }
  public get position(): Vector2 {
    return Vector2Instance.wrap(this.native.position)
  }
  public get size(): Vector2 {
    return Vector2Instance.wrap(this.native.size)
  }
  public get numPoints(): number {
    return this.native.numPoints
  }
  public get tileGid(): number {
    return this.native.tileGid
  }
  public get tileSprite(): Sprite2D {
    return Sprite2DInstance.wrap(this.native.tileSprite)
  }
  public GetObjectType(): number {
    return checkSdkReturn(
      this.native.GetObjectType(),
      'TileMapObject2D:GetObjectType .emmylua/TileMapDefs2D.d.lua:114 #1',
      { kind: 'integer' },
    )
  }
  public GetName(): string {
    return checkSdkReturn(
      this.native.GetName(),
      'TileMapObject2D:GetName .emmylua/TileMapDefs2D.d.lua:117 #1',
      { kind: 'string' },
    )
  }
  public GetType(): string {
    return checkSdkReturn(
      this.native.GetType(),
      'TileMapObject2D:GetType .emmylua/TileMapDefs2D.d.lua:120 #1',
      { kind: 'string' },
    )
  }
  public GetPosition(): Vector2 {
    return Vector2Instance.wrap(
      checkSdkReturn(
        this.native.GetPosition(),
        'TileMapObject2D:GetPosition .emmylua/TileMapDefs2D.d.lua:123 #1',
        { kind: 'Vector2', classes: ['Vector2'] },
      ),
    )
  }
  public GetSize(): Vector2 {
    return Vector2Instance.wrap(
      checkSdkReturn(
        this.native.GetSize(),
        'TileMapObject2D:GetSize .emmylua/TileMapDefs2D.d.lua:126 #1',
        { kind: 'Vector2', classes: ['Vector2'] },
      ),
    )
  }
  public GetNumPoints(): number {
    return checkSdkReturn(
      this.native.GetNumPoints(),
      'TileMapObject2D:GetNumPoints .emmylua/TileMapDefs2D.d.lua:129 #1',
      { kind: 'integer' },
    )
  }
  public GetPoint(index: number): Vector2 {
    return Vector2Instance.wrap(
      checkSdkReturn(
        this.native.GetPoint(index),
        'TileMapObject2D:GetPoint .emmylua/TileMapDefs2D.d.lua:133 #1',
        { kind: 'Vector2', classes: ['Vector2'] },
      ),
    )
  }
  public GetTileGid(): number {
    return checkSdkReturn(
      this.native.GetTileGid(),
      'TileMapObject2D:GetTileGid .emmylua/TileMapDefs2D.d.lua:136 #1',
      { kind: 'integer' },
    )
  }
  public GetTileFlipX(): boolean {
    return checkSdkReturn(
      this.native.GetTileFlipX(),
      'TileMapObject2D:GetTileFlipX .emmylua/TileMapDefs2D.d.lua:139 #1',
      { kind: 'boolean' },
    )
  }
  public GetTileFlipY(): boolean {
    return checkSdkReturn(
      this.native.GetTileFlipY(),
      'TileMapObject2D:GetTileFlipY .emmylua/TileMapDefs2D.d.lua:142 #1',
      { kind: 'boolean' },
    )
  }
  public GetTileSwapXY(): boolean {
    return checkSdkReturn(
      this.native.GetTileSwapXY(),
      'TileMapObject2D:GetTileSwapXY .emmylua/TileMapDefs2D.d.lua:145 #1',
      { kind: 'boolean' },
    )
  }
  public GetTileSprite(): Sprite2D {
    return Sprite2DInstance.wrap(
      checkSdkReturn(
        this.native.GetTileSprite(),
        'TileMapObject2D:GetTileSprite .emmylua/TileMapDefs2D.d.lua:148 #1',
        { kind: 'Sprite2D', classes: ['Sprite2D'] },
      ),
    )
  }
  public HasProperty(name: string): boolean {
    return checkSdkReturn(
      this.native.HasProperty(name),
      'TileMapObject2D:HasProperty .emmylua/TileMapDefs2D.d.lua:152 #1',
      { kind: 'boolean' },
    )
  }
  public GetProperty(name: string): string {
    return checkSdkReturn(
      this.native.GetProperty(name),
      'TileMapObject2D:GetProperty .emmylua/TileMapDefs2D.d.lua:156 #1',
      { kind: 'string' },
    )
  }
}
export type TileMapObject2D = TileMapObject2DInstance

/**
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
  public get name(): string {
    return this.native.name
  }
  public static new(...args: [typeValue: string, name: string]): ResourceRef
  public static new(...args: [rhs: ResourceRef]): ResourceRef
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
  public static namedByHash(type: StringHash, name: string): ResourceRef {
    return ResourceRefInstance.wrap(
      checkSdkReturn(
        Raw.ResourceRef.new(type.native, name),
        'ResourceRef.new .emmylua/Variant.d.lua:84 #1',
        { kind: 'ResourceRef', classes: ['ResourceRef'] },
      ),
    )
  }
  public get type(): StringHash {
    const hash = this.native.type
    return typeof hash === 'string' ? StringHash(hash) : StringHashInstance.wrap(hash)
  }
  public static forType(type: string): ResourceRef {
    return ResourceRefInstance.wrap(
      checkSdkReturn(Raw.ResourceRef.new(type), 'ResourceRef.new .emmylua/Variant.d.lua:82 #1', {
        kind: 'ResourceRef',
        classes: ['ResourceRef'],
      }),
    )
  }
}
export type ResourceRef = ResourceRefInstance
export function ResourceRef(): ResourceRef {
  return ResourceRefInstance.wrap(
    checkSdkReturn(Raw.ResourceRef(), 'ResourceRef .emmylua/Variant.d.lua:76 #1', {
      kind: 'ResourceRef',
      classes: ['ResourceRef'],
    }),
  )
}

/**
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
  public static new(): ResourceRefList {
    return ResourceRefListInstance.wrap(
      checkSdkReturn(
        Raw.ResourceRefList.new(),
        'ResourceRefList.new .emmylua/Variant.d.lua:103 #1',
        { kind: 'ResourceRefList', classes: ['ResourceRefList'] },
      ),
    )
  }
  public get type(): StringHash {
    const hash = this.native.type
    return typeof hash === 'string' ? StringHash(hash) : StringHashInstance.wrap(hash)
  }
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
export type ResourceRefList = ResourceRefListInstance
export function ResourceRefList(): ResourceRefList {
  return ResourceRefListInstance.wrap(
    checkSdkReturn(Raw.ResourceRefList(), 'ResourceRefList .emmylua/Variant.d.lua:96 #1', {
      kind: 'ResourceRefList',
      classes: ['ResourceRefList'],
    }),
  )
}

/**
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
  public get type(): number {
    return this.native.type
  }
  public get typeName(): string {
    return this.native.typeName
  }
  public get zero(): boolean {
    return this.native.zero
  }
  public get empty(): boolean {
    return this.native.empty
  }
  public _Setup(typeValue: string): void {
    const [result] = this.native._Setup(typeValue)
    checkSdkReturn(result, 'Variant:_Setup .emmylua/Variant.d.lua:154 #1', {
      kind: 'nil',
    })
  }
  public Clear(): void {
    const [result] = this.native.Clear()
    checkSdkReturn(result, 'Variant:Clear .emmylua/Variant.d.lua:157 #1', {
      kind: 'nil',
    })
  }
  public GetInt(): number {
    return checkSdkReturn(this.native.GetInt(), 'Variant:GetInt .emmylua/Variant.d.lua:168 #1', {
      kind: 'integer',
    })
  }
  public GetUInt(): number {
    return checkSdkReturn(this.native.GetUInt(), 'Variant:GetUInt .emmylua/Variant.d.lua:171 #1', {
      kind: 'integer',
    })
  }
  public GetInt64(): number {
    return checkSdkReturn(
      this.native.GetInt64(),
      'Variant:GetInt64 .emmylua/Variant.d.lua:174 #1',
      { kind: 'integer' },
    )
  }
  public GetUInt64(): number {
    return checkSdkReturn(
      this.native.GetUInt64(),
      'Variant:GetUInt64 .emmylua/Variant.d.lua:177 #1',
      { kind: 'integer' },
    )
  }
  public GetBool(): boolean {
    return checkSdkReturn(this.native.GetBool(), 'Variant:GetBool .emmylua/Variant.d.lua:183 #1', {
      kind: 'boolean',
    })
  }
  public GetFloat(): number {
    return checkSdkReturn(
      this.native.GetFloat(),
      'Variant:GetFloat .emmylua/Variant.d.lua:186 #1',
      { kind: 'number' },
    )
  }
  public GetDouble(): number {
    return checkSdkReturn(
      this.native.GetDouble(),
      'Variant:GetDouble .emmylua/Variant.d.lua:189 #1',
      { kind: 'number' },
    )
  }
  public GetVector2(): Vector2 {
    return Vector2Instance.wrap(
      checkSdkReturn(this.native.GetVector2(), 'Variant:GetVector2 .emmylua/Variant.d.lua:192 #1', {
        kind: 'Vector2',
        classes: ['Vector2'],
      }),
    )
  }
  public GetVector3(): Vector3 {
    return Vector3Instance.wrap(
      checkSdkReturn(this.native.GetVector3(), 'Variant:GetVector3 .emmylua/Variant.d.lua:195 #1', {
        kind: 'Vector3',
        classes: ['Vector3'],
      }),
    )
  }
  public GetVector4(): Vector4 {
    return Vector4Instance.wrap(
      checkSdkReturn(this.native.GetVector4(), 'Variant:GetVector4 .emmylua/Variant.d.lua:198 #1', {
        kind: 'Vector4',
        classes: ['Vector4'],
      }),
    )
  }
  public GetQuaternion(): Quaternion {
    return QuaternionInstance.wrap(
      checkSdkReturn(
        this.native.GetQuaternion(),
        'Variant:GetQuaternion .emmylua/Variant.d.lua:201 #1',
        { kind: 'Quaternion', classes: ['Quaternion'] },
      ),
    )
  }
  public GetColor(): Color {
    return ColorInstance.wrap(
      checkSdkReturn(this.native.GetColor(), 'Variant:GetColor .emmylua/Variant.d.lua:204 #1', {
        kind: 'Color',
        classes: ['Color'],
      }),
    )
  }
  public GetString(): string {
    return checkSdkReturn(
      this.native.GetString(),
      'Variant:GetString .emmylua/Variant.d.lua:207 #1',
      { kind: 'string' },
    )
  }
  public GetRawBuffer(): ReadonlyArray<number> {
    return checkSdkReturn(
      this.native.GetRawBuffer(),
      'Variant:GetRawBuffer .emmylua/Variant.d.lua:210 #1',
      { kind: 'array', element: { kind: 'number' } },
    )
  }
  public GetBuffer(): VectorBuffer {
    return VectorBufferInstance.wrap(
      checkSdkReturn(this.native.GetBuffer(), 'Variant:GetBuffer .emmylua/Variant.d.lua:213 #1', {
        kind: 'VectorBuffer',
        classes: ['VectorBuffer'],
      }),
    )
  }
  public GetResourceRef(): ResourceRef {
    return ResourceRefInstance.wrap(
      checkSdkReturn(
        this.native.GetResourceRef(),
        'Variant:GetResourceRef .emmylua/Variant.d.lua:220 #1',
        { kind: 'ResourceRef', classes: ['ResourceRef'] },
      ),
    )
  }
  public GetResourceRefList(): ResourceRefList {
    return ResourceRefListInstance.wrap(
      checkSdkReturn(
        this.native.GetResourceRefList(),
        'Variant:GetResourceRefList .emmylua/Variant.d.lua:223 #1',
        { kind: 'ResourceRefList', classes: ['ResourceRefList'] },
      ),
    )
  }
  public GetVariantVector(): ReadonlyArray<Variant> {
    return checkSdkReturn(
      this.native.GetVariantVector(),
      'Variant:GetVariantVector .emmylua/Variant.d.lua:226 #1',
      { kind: 'array', element: { kind: 'Variant', classes: ['Variant'] } },
    ).map((v) => VariantInstance.wrap(v))
  }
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
  public GetStringVector(): ReadonlyArray<string> {
    return checkSdkReturn(
      this.native.GetStringVector(),
      'Variant:GetStringVector .emmylua/Variant.d.lua:232 #1',
      { kind: 'array', element: { kind: 'string' } },
    )
  }
  public GetRect(): Rect {
    return RectInstance.wrap(
      checkSdkReturn(this.native.GetRect(), 'Variant:GetRect .emmylua/Variant.d.lua:235 #1', {
        kind: 'Rect',
        classes: ['Rect'],
      }),
    )
  }
  public GetIntRect(): IntRect {
    return IntRectInstance.wrap(
      checkSdkReturn(this.native.GetIntRect(), 'Variant:GetIntRect .emmylua/Variant.d.lua:238 #1', {
        kind: 'IntRect',
        classes: ['IntRect'],
      }),
    )
  }
  public GetIntVector2(): IntVector2 {
    return IntVector2Instance.wrap(
      checkSdkReturn(
        this.native.GetIntVector2(),
        'Variant:GetIntVector2 .emmylua/Variant.d.lua:241 #1',
        { kind: 'IntVector2', classes: ['IntVector2'] },
      ),
    )
  }
  public GetIntVector3(): IntVector3 {
    return IntVector3Instance.wrap(
      checkSdkReturn(
        this.native.GetIntVector3(),
        'Variant:GetIntVector3 .emmylua/Variant.d.lua:244 #1',
        { kind: 'IntVector3', classes: ['IntVector3'] },
      ),
    )
  }
  public GetMatrix3(): Matrix3 {
    return Matrix3Instance.wrap(
      checkSdkReturn(this.native.GetMatrix3(), 'Variant:GetMatrix3 .emmylua/Variant.d.lua:247 #1', {
        kind: 'Matrix3',
        classes: ['Matrix3'],
      }),
    )
  }
  public GetMatrix3x4(): Matrix3x4 {
    return Matrix3x4Instance.wrap(
      checkSdkReturn(
        this.native.GetMatrix3x4(),
        'Variant:GetMatrix3x4 .emmylua/Variant.d.lua:250 #1',
        { kind: 'Matrix3x4', classes: ['Matrix3x4'] },
      ),
    )
  }
  public GetMatrix4(): Matrix4 {
    return Matrix4Instance.wrap(
      checkSdkReturn(this.native.GetMatrix4(), 'Variant:GetMatrix4 .emmylua/Variant.d.lua:253 #1', {
        kind: 'Matrix4',
        classes: ['Matrix4'],
      }),
    )
  }
  public GetType(): number {
    return checkSdkReturn(this.native.GetType(), 'Variant:GetType .emmylua/Variant.d.lua:256 #1', {
      kind: 'integer',
    })
  }
  public GetTypeName(): string {
    return checkSdkReturn(
      this.native.GetTypeName(),
      'Variant:GetTypeName .emmylua/Variant.d.lua:259 #1',
      { kind: 'string' },
    )
  }
  public ToString(): string {
    return checkSdkReturn(
      this.native.ToString(),
      'Variant:ToString .emmylua/Variant.d.lua:262 #1',
      { kind: 'string' },
    )
  }
  public IsZero(): boolean {
    return checkSdkReturn(this.native.IsZero(), 'Variant:IsZero .emmylua/Variant.d.lua:265 #1', {
      kind: 'boolean',
    })
  }
  public IsEmpty(): boolean {
    return checkSdkReturn(this.native.IsEmpty(), 'Variant:IsEmpty .emmylua/Variant.d.lua:268 #1', {
      kind: 'boolean',
    })
  }
  public static new(...args: [value: boolean]): Variant
  public static new(...args: [value: number]): Variant
  public static new(...args: [value: string]): Variant
  public static new(...args: [value: Vector2]): Variant
  public static new(...args: [value: Vector3]): Variant
  public static new(...args: [value: Vector4]): Variant
  public static new(...args: [value: Quaternion]): Variant
  public static new(...args: [value: Color]): Variant
  public static new(...args: [value: IntRect]): Variant
  public static new(...args: [value: IntVector2]): Variant
  public static new(...args: [value: IntVector3]): Variant
  public static new(...args: [typeValue: string, value: string]): Variant
  public static new(...args: [typeValue: number, value: string]): Variant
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
  public Set(rhs: Variant): void {
    const [result] = this.native.Set(rhs.native)
    checkSdkReturn(result, 'Variant:Set .emmylua/Variant.d.lua:161 #1', {
      kind: 'nil',
    })
  }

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
export type Variant = VariantInstance
export function Variant(...args: [value: boolean]): Variant
export function Variant(...args: [value: number]): Variant
export function Variant(...args: [value: string]): Variant
export function Variant(...args: [value: Vector2]): Variant
export function Variant(...args: [value: Vector3]): Variant
export function Variant(...args: [value: Vector4]): Variant
export function Variant(...args: [value: Quaternion]): Variant
export function Variant(...args: [value: Color]): Variant
export function Variant(...args: [value: IntRect]): Variant
export function Variant(...args: [value: IntVector2]): Variant
export function Variant(...args: [value: IntVector3]): Variant
export function Variant(...args: []): Variant
export function Variant(...args: [type: string, value: string]): Variant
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
  public _Setup(typeValue: string): void {
    const [result] = this.native._Setup(typeValue)
    checkSdkReturn(result, 'VariantMap:_Setup .emmylua/Variant.d.lua:280 #1', { kind: 'nil' })
  }
  public GetInt(key: string): number {
    return checkSdkReturn(
      this.native.GetInt(key),
      'VariantMap:GetInt .emmylua/Variant.manual.d.lua:112 #1',
      { kind: 'integer' },
    )
  }
  public GetString(key: string): string {
    return checkSdkReturn(
      this.native.GetString(key),
      'VariantMap:GetString .emmylua/Variant.manual.d.lua:117 #1',
      { kind: 'string' },
    )
  }
  public GetBool(key: string): boolean {
    return checkSdkReturn(
      this.native.GetBool(key),
      'VariantMap:GetBool .emmylua/Variant.manual.d.lua:122 #1',
      { kind: 'boolean' },
    )
  }
  public GetFloat(key: string): number {
    return checkSdkReturn(
      this.native.GetFloat(key),
      'VariantMap:GetFloat .emmylua/Variant.manual.d.lua:127 #1',
      { kind: 'number' },
    )
  }
  public GetVector2(key: string): Vector2 {
    return Vector2Instance.wrap(
      checkSdkReturn(
        this.native.GetVector2(key),
        'VariantMap:GetVector2 .emmylua/Variant.manual.d.lua:132 #1',
        { kind: 'Vector2', classes: ['Vector2'] },
      ),
    )
  }
  public GetVector3(key: string): Vector3 {
    return Vector3Instance.wrap(
      checkSdkReturn(
        this.native.GetVector3(key),
        'VariantMap:GetVector3 .emmylua/Variant.manual.d.lua:137 #1',
        { kind: 'Vector3', classes: ['Vector3'] },
      ),
    )
  }
  public GetQuaternion(key: string): Quaternion {
    return QuaternionInstance.wrap(
      checkSdkReturn(
        this.native.GetQuaternion(key),
        'VariantMap:GetQuaternion .emmylua/Variant.manual.d.lua:142 #1',
        { kind: 'Quaternion', classes: ['Quaternion'] },
      ),
    )
  }
  public GetColor(key: string): Color {
    return ColorInstance.wrap(
      checkSdkReturn(
        this.native.GetColor(key),
        'VariantMap:GetColor .emmylua/Variant.manual.d.lua:147 #1',
        { kind: 'Color', classes: ['Color'] },
      ),
    )
  }
  public GetStringHash(key: string): StringHash {
    return StringHashInstance.wrap(
      checkSdkReturn(
        this.native.GetStringHash(key),
        'VariantMap:GetStringHash .emmylua/Variant.manual.d.lua:152 #1',
        { kind: 'StringHash', classes: ['StringHash'] },
      ),
    )
  }
  public GetBuffer(key: string): VectorBuffer {
    return VectorBufferInstance.wrap(
      checkSdkReturn(
        this.native.GetBuffer(key),
        'VariantMap:GetBuffer .emmylua/Variant.manual.d.lua:162 #1',
        { kind: 'VectorBuffer', classes: ['VectorBuffer'] },
      ),
    )
  }
  public GetVariantVector(key: string): ReadonlyArray<Variant> {
    return checkSdkReturn(
      this.native.GetVariantVector(key),
      'VariantMap:GetVariantVector .emmylua/Variant.manual.d.lua:167 #1',
      { kind: 'array', element: { kind: 'Variant', classes: ['Variant'] } },
    ).map((v) => VariantInstance.wrap(v))
  }
  public GetStringVector(key: string): ReadonlyArray<string> {
    return checkSdkReturn(
      this.native.GetStringVector(key),
      'VariantMap:GetStringVector .emmylua/Variant.manual.d.lua:172 #1',
      { kind: 'array', element: { kind: 'string' } },
    )
  }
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
  public GetIntRect(key: string): IntRect {
    return IntRectInstance.wrap(
      checkSdkReturn(
        this.native.GetIntRect(key),
        'VariantMap:GetIntRect .emmylua/Variant.manual.d.lua:182 #1',
        { kind: 'IntRect', classes: ['IntRect'] },
      ),
    )
  }
  public GetIntVector2(key: string): IntVector2 {
    return IntVector2Instance.wrap(
      checkSdkReturn(
        this.native.GetIntVector2(key),
        'VariantMap:GetIntVector2 .emmylua/Variant.manual.d.lua:187 #1',
        { kind: 'IntVector2', classes: ['IntVector2'] },
      ),
    )
  }
  public GetIntVector3(key: string): IntVector3 {
    return IntVector3Instance.wrap(
      checkSdkReturn(
        this.native.GetIntVector3(key),
        'VariantMap:GetIntVector3 .emmylua/Variant.manual.d.lua:192 #1',
        { kind: 'IntVector3', classes: ['IntVector3'] },
      ),
    )
  }
  public GetMatrix3(key: string): Matrix3 {
    return Matrix3Instance.wrap(
      checkSdkReturn(
        this.native.GetMatrix3(key),
        'VariantMap:GetMatrix3 .emmylua/Variant.manual.d.lua:197 #1',
        { kind: 'Matrix3', classes: ['Matrix3'] },
      ),
    )
  }
  public GetMatrix3x4(key: string): Matrix3x4 {
    return Matrix3x4Instance.wrap(
      checkSdkReturn(
        this.native.GetMatrix3x4(key),
        'VariantMap:GetMatrix3x4 .emmylua/Variant.manual.d.lua:202 #1',
        { kind: 'Matrix3x4', classes: ['Matrix3x4'] },
      ),
    )
  }
  public GetMatrix4(key: string): Matrix4 {
    return Matrix4Instance.wrap(
      checkSdkReturn(
        this.native.GetMatrix4(key),
        'VariantMap:GetMatrix4 .emmylua/Variant.manual.d.lua:207 #1',
        { kind: 'Matrix4', classes: ['Matrix4'] },
      ),
    )
  }
  public static new(): VariantMap {
    return VariantMapInstance.wrap(
      checkSdkReturn(Raw.VariantMap.new(), 'VariantMap.new .emmylua/Variant.d.lua:276 #1', {
        kind: 'VariantMap',
        classes: ['VariantMap'],
      }),
    )
  }
}
export type VariantMap = VariantMapInstance
export function VariantMap(): VariantMap {
  return VariantMapInstance.wrap(
    checkSdkReturn(Raw.VariantMap(), 'VariantMap .emmylua/Variant.d.lua:273 #1', {
      kind: 'VariantMap',
      classes: ['VariantMap'],
    }),
  )
}

/**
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
  public get dimensions(): IntVector3 {
    return IntVector3Instance.wrap(this.native.dimensions)
  }
  public get solidCount(): number {
    return this.native.solidCount
  }
  public IsSolid(x: number, y: number, z: number): boolean {
    return checkSdkReturn(
      this.native.IsSolid(x, y, z),
      'VoxelGrid:IsSolid .emmylua/VoxelGrid.d.lua:13 #1',
      { kind: 'boolean' },
    )
  }
  public SetSolid(x: number, y: number, z: number, solid: boolean): void {
    const [result] = this.native.SetSolid(x, y, z, solid)
    checkSdkReturn(result, 'VoxelGrid:SetSolid .emmylua/VoxelGrid.d.lua:20 #1', { kind: 'nil' })
  }
  public GetVoxelMaterial(x: number, y: number, z: number): number {
    return checkSdkReturn(
      this.native.GetVoxelMaterial(x, y, z),
      'VoxelGrid:GetVoxelMaterial .emmylua/VoxelGrid.d.lua:26 #1',
      { kind: 'number' },
    )
  }
  public SetVoxelMaterial(x: number, y: number, z: number, material: number): void {
    const [result] = this.native.SetVoxelMaterial(x, y, z, material)
    checkSdkReturn(result, 'VoxelGrid:SetVoxelMaterial .emmylua/VoxelGrid.d.lua:33 #1', {
      kind: 'nil',
    })
  }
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
  public Clear(): void {
    const [result] = this.native.Clear()
    checkSdkReturn(result, 'VoxelGrid:Clear .emmylua/VoxelGrid.d.lua:56 #1', {
      kind: 'nil',
    })
  }
  public IsFaceExposed(x: number, y: number, z: number, face: number): boolean {
    return checkSdkReturn(
      this.native.IsFaceExposed(x, y, z, face),
      'VoxelGrid:IsFaceExposed .emmylua/VoxelGrid.d.lua:63 #1',
      { kind: 'boolean' },
    )
  }
  public GetDimensions(): IntVector3 {
    return IntVector3Instance.wrap(
      checkSdkReturn(
        this.native.GetDimensions(),
        'VoxelGrid:GetDimensions .emmylua/VoxelGrid.d.lua:66 #1',
        { kind: 'IntVector3', classes: ['IntVector3'] },
      ),
    )
  }
  public GetSolidCount(): number {
    return checkSdkReturn(
      this.native.GetSolidCount(),
      'VoxelGrid:GetSolidCount .emmylua/VoxelGrid.d.lua:69 #1',
      { kind: 'integer' },
    )
  }
}
export type VoxelGrid = VoxelGridInstance

/**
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
  public get capacity(): number {
    return this.native.capacity
  }
  public get resident(): number {
    return this.native.resident
  }
  public get pinned(): number {
    return this.native.pinned
  }
  public get peakPinned(): number {
    return this.native.peakPinned
  }
  public get overflows(): number {
    return this.native.overflows
  }
  public get evictions(): number {
    return this.native.evictions
  }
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
export type VoxelPaletteSlotStats = VoxelPaletteSlotStatsInstance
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
  public get status(): number {
    return this.native.status
  }
  public get queryPosition(): Vector3 {
    return Vector3Instance.wrap(this.native.queryPosition)
  }
  public get time(): number {
    return this.native.time
  }
  public get bodyID(): number {
    return this.native.bodyID
  }
  public get position(): Vector3 {
    return Vector3Instance.wrap(this.native.position)
  }
  public get normal(): Vector3 {
    return Vector3Instance.wrap(this.native.normal)
  }
  public get immersionDepth(): number {
    return this.native.immersionDepth
  }
  public get velocity(): Vector3 {
    return Vector3Instance.wrap(this.native.velocity)
  }
  public get hasVelocity(): boolean {
    return this.native.hasVelocity
  }
  public get density(): number {
    return this.native.density
  }
  public IsValid(): boolean {
    return checkSdkReturn(
      this.native.IsValid(),
      'WaterSurfaceSample:IsValid .emmylua/WaterBody.d.lua:34 #1',
      { kind: 'boolean' },
    )
  }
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
export type WaterSurfaceSample = WaterSurfaceSampleInstance
export function WaterSurfaceSample(): WaterSurfaceSample {
  return WaterSurfaceSampleInstance.wrap(
    checkSdkReturn(Raw.WaterSurfaceSample(), 'WaterSurfaceSample .emmylua/WaterBody.d.lua:18 #1', {
      kind: 'WaterSurfaceSample',
      classes: ['WaterSurfaceSample'],
    }),
  )
}

/**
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
  public IsSupported(): boolean {
    return checkSdkReturn(
      this.native.IsSupported(),
      'WaterViewState:IsSupported .emmylua/WaterViewState.d.lua:24 #1',
      { kind: 'boolean' },
    )
  }
  public GetStatus(): number {
    return checkSdkReturn(
      this.native.GetStatus(),
      'WaterViewState:GetStatus .emmylua/WaterViewState.d.lua:27 #1',
      { kind: 'integer' },
    )
  }
  public IsValid(): boolean {
    return checkSdkReturn(
      this.native.IsValid(),
      'WaterViewState:IsValid .emmylua/WaterViewState.d.lua:30 #1',
      { kind: 'boolean' },
    )
  }
  public IsUnderwater(): boolean {
    return checkSdkReturn(
      this.native.IsUnderwater(),
      'WaterViewState:IsUnderwater .emmylua/WaterViewState.d.lua:33 #1',
      { kind: 'boolean' },
    )
  }
  public IsWaterlineActive(): boolean {
    return checkSdkReturn(
      this.native.IsWaterlineActive(),
      'WaterViewState:IsWaterlineActive .emmylua/WaterViewState.d.lua:36 #1',
      { kind: 'boolean' },
    )
  }
  public GetImmersionDepth(): number {
    return checkSdkReturn(
      this.native.GetImmersionDepth(),
      'WaterViewState:GetImmersionDepth .emmylua/WaterViewState.d.lua:42 #1',
      { kind: 'number' },
    )
  }
  public GetQueryPosition(): Vector3 {
    return Vector3Instance.wrap(
      checkSdkReturn(
        this.native.GetQueryPosition(),
        'WaterViewState:GetQueryPosition .emmylua/WaterViewState.d.lua:45 #1',
        { kind: 'Vector3', classes: ['Vector3'] },
      ),
    )
  }
  public GetQueryTime(): number {
    return checkSdkReturn(
      this.native.GetQueryTime(),
      'WaterViewState:GetQueryTime .emmylua/WaterViewState.d.lua:48 #1',
      { kind: 'number' },
    )
  }
  public GetLatencyFrames(): number {
    return checkSdkReturn(
      this.native.GetLatencyFrames(),
      'WaterViewState:GetLatencyFrames .emmylua/WaterViewState.d.lua:51 #1',
      { kind: 'integer' },
    )
  }
  public GetLatencyMSec(): number {
    return checkSdkReturn(
      this.native.GetLatencyMSec(),
      'WaterViewState:GetLatencyMSec .emmylua/WaterViewState.d.lua:54 #1',
      { kind: 'integer' },
    )
  }
  public GetLastError(): string {
    return checkSdkReturn(
      this.native.GetLastError(),
      'WaterViewState:GetLastError .emmylua/WaterViewState.d.lua:57 #1',
      { kind: 'string' },
    )
  }
}
export type WaterViewState = WaterViewStateInstance

/**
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
  public get EMPTY(): XMLElement {
    return XMLElementInstance.wrap(this.native.EMPTY)
  }
  public get null(): boolean {
    return this.native.null
  }
  public get name(): string {
    return this.native.name
  }
  public get parent(): XMLElement {
    return XMLElementInstance.wrap(this.native.parent)
  }
  public get value(): string {
    return this.native.value
  }
  public set value(value: string) {
    this.native.value = value
  }
  public get numAttributes(): number {
    return this.native.numAttributes
  }
  public get file(): XMLFile {
    return XMLFileInstance.wrap(this.native.file)
  }
  public AppendChild(element: XMLElement, asCopy: boolean): boolean {
    return checkSdkReturn(
      this.native.AppendChild(element.native, asCopy),
      'XMLElement:AppendChild .emmylua/XMLElement.d.lua:17 #1',
      { kind: 'boolean' },
    )
  }
  public CreateChild(name: string): XMLElement {
    return XMLElementInstance.wrap(
      checkSdkReturn(
        this.native.CreateChild(name),
        'XMLElement:CreateChild .emmylua/XMLElement.d.lua:21 #1',
        { kind: 'XMLElement', classes: ['XMLElement'] },
      ),
    )
  }
  public GetOrCreateChild(name: string): XMLElement {
    return XMLElementInstance.wrap(
      checkSdkReturn(
        this.native.GetOrCreateChild(name),
        'XMLElement:GetOrCreateChild .emmylua/XMLElement.d.lua:25 #1',
        { kind: 'XMLElement', classes: ['XMLElement'] },
      ),
    )
  }
  public RemoveChild(element: XMLElement): boolean {
    return checkSdkReturn(
      this.native.RemoveChild(element.native),
      'XMLElement:RemoveChild .emmylua/XMLElement.d.lua:29 #1',
      { kind: 'boolean' },
    )
  }
  public RemoveChildren(...options: [name?: string]): boolean {
    return checkSdkReturn(
      this.native.RemoveChildren(...options),
      'XMLElement:RemoveChildren .emmylua/XMLElement.d.lua:37 #1',
      { kind: 'boolean' },
    )
  }
  public RemoveAttribute(...options: [name?: string]): boolean {
    return checkSdkReturn(
      this.native.RemoveAttribute(...options),
      'XMLElement:RemoveAttribute .emmylua/XMLElement.d.lua:41 #1',
      { kind: 'boolean' },
    )
  }
  public Remove(): boolean {
    return checkSdkReturn(
      this.native.Remove(),
      'XMLElement:Remove .emmylua/XMLElement.d.lua:44 #1',
      { kind: 'boolean' },
    )
  }
  public SetValue(value: string): boolean {
    return checkSdkReturn(
      this.native.SetValue(value),
      'XMLElement:SetValue .emmylua/XMLElement.d.lua:48 #1',
      { kind: 'boolean' },
    )
  }
  public SetAttribute(name: string, value: string): boolean {
    return checkSdkReturn(
      this.native.SetAttribute(name, value),
      'XMLElement:SetAttribute .emmylua/XMLElement.d.lua:53 #1',
      { kind: 'boolean' },
    )
  }
  public SetBool(name: string, value: boolean): boolean {
    return checkSdkReturn(
      this.native.SetBool(name, value),
      'XMLElement:SetBool .emmylua/XMLElement.d.lua:62 #1',
      { kind: 'boolean' },
    )
  }
  public SetBoundingBox(value: BoundingBox): boolean {
    return checkSdkReturn(
      this.native.SetBoundingBox(value.native),
      'XMLElement:SetBoundingBox .emmylua/XMLElement.d.lua:66 #1',
      { kind: 'boolean' },
    )
  }
  public SetColor(name: string, value: Color): boolean {
    return checkSdkReturn(
      this.native.SetColor(name, value.native),
      'XMLElement:SetColor .emmylua/XMLElement.d.lua:71 #1',
      { kind: 'boolean' },
    )
  }
  public SetFloat(name: string, value: number): boolean {
    return checkSdkReturn(
      this.native.SetFloat(name, value),
      'XMLElement:SetFloat .emmylua/XMLElement.d.lua:76 #1',
      { kind: 'boolean' },
    )
  }
  public SetDouble(name: string, value: number): boolean {
    return checkSdkReturn(
      this.native.SetDouble(name, value),
      'XMLElement:SetDouble .emmylua/XMLElement.d.lua:81 #1',
      { kind: 'boolean' },
    )
  }
  public SetUInt(name: string, value: number): boolean {
    return checkSdkReturn(
      this.native.SetUInt(name, value),
      'XMLElement:SetUInt .emmylua/XMLElement.d.lua:86 #1',
      { kind: 'boolean' },
    )
  }
  public SetInt(name: string, value: number): boolean {
    return checkSdkReturn(
      this.native.SetInt(name, value),
      'XMLElement:SetInt .emmylua/XMLElement.d.lua:91 #1',
      { kind: 'boolean' },
    )
  }
  public SetUInt64(name: string, value: number): boolean {
    return checkSdkReturn(
      this.native.SetUInt64(name, value),
      'XMLElement:SetUInt64 .emmylua/XMLElement.d.lua:96 #1',
      { kind: 'boolean' },
    )
  }
  public SetInt64(name: string, value: number): boolean {
    return checkSdkReturn(
      this.native.SetInt64(name, value),
      'XMLElement:SetInt64 .emmylua/XMLElement.d.lua:101 #1',
      { kind: 'boolean' },
    )
  }
  public SetIntRect(name: string, value: IntRect): boolean {
    return checkSdkReturn(
      this.native.SetIntRect(name, value.native),
      'XMLElement:SetIntRect .emmylua/XMLElement.d.lua:106 #1',
      { kind: 'boolean' },
    )
  }
  public SetIntVector2(name: string, value: IntVector2): boolean {
    return checkSdkReturn(
      this.native.SetIntVector2(name, value.native),
      'XMLElement:SetIntVector2 .emmylua/XMLElement.d.lua:111 #1',
      { kind: 'boolean' },
    )
  }
  public SetIntVector3(name: string, value: IntVector3): boolean {
    return checkSdkReturn(
      this.native.SetIntVector3(name, value.native),
      'XMLElement:SetIntVector3 .emmylua/XMLElement.d.lua:116 #1',
      { kind: 'boolean' },
    )
  }
  public SetRect(name: string, value: Rect): boolean {
    return checkSdkReturn(
      this.native.SetRect(name, value.native),
      'XMLElement:SetRect .emmylua/XMLElement.d.lua:121 #1',
      { kind: 'boolean' },
    )
  }
  public SetQuaternion(name: string, value: Quaternion): boolean {
    return checkSdkReturn(
      this.native.SetQuaternion(name, value.native),
      'XMLElement:SetQuaternion .emmylua/XMLElement.d.lua:126 #1',
      { kind: 'boolean' },
    )
  }
  public SetString(name: string, value: string): boolean {
    return checkSdkReturn(
      this.native.SetString(name, value),
      'XMLElement:SetString .emmylua/XMLElement.d.lua:131 #1',
      { kind: 'boolean' },
    )
  }
  public SetResourceRef(value: ResourceRef): boolean {
    return checkSdkReturn(
      this.native.SetResourceRef(value.native),
      'XMLElement:SetResourceRef .emmylua/XMLElement.d.lua:143 #1',
      { kind: 'boolean' },
    )
  }
  public SetResourceRefList(value: ResourceRefList): boolean {
    return checkSdkReturn(
      this.native.SetResourceRefList(value.native),
      'XMLElement:SetResourceRefList .emmylua/XMLElement.d.lua:147 #1',
      { kind: 'boolean' },
    )
  }
  public SetVector2(name: string, value: Vector2): boolean {
    return checkSdkReturn(
      this.native.SetVector2(name, value.native),
      'XMLElement:SetVector2 .emmylua/XMLElement.d.lua:152 #1',
      { kind: 'boolean' },
    )
  }
  public SetVector3(name: string, value: Vector3): boolean {
    return checkSdkReturn(
      this.native.SetVector3(name, value.native),
      'XMLElement:SetVector3 .emmylua/XMLElement.d.lua:157 #1',
      { kind: 'boolean' },
    )
  }
  public SetVector4(name: string, value: Vector4): boolean {
    return checkSdkReturn(
      this.native.SetVector4(name, value.native),
      'XMLElement:SetVector4 .emmylua/XMLElement.d.lua:162 #1',
      { kind: 'boolean' },
    )
  }
  public SetMatrix3(name: string, value: Matrix3): boolean {
    return checkSdkReturn(
      this.native.SetMatrix3(name, value.native),
      'XMLElement:SetMatrix3 .emmylua/XMLElement.d.lua:172 #1',
      { kind: 'boolean' },
    )
  }
  public SetMatrix3x4(name: string, value: Matrix3x4): boolean {
    return checkSdkReturn(
      this.native.SetMatrix3x4(name, value.native),
      'XMLElement:SetMatrix3x4 .emmylua/XMLElement.d.lua:177 #1',
      { kind: 'boolean' },
    )
  }
  public SetMatrix4(name: string, value: Matrix4): boolean {
    return checkSdkReturn(
      this.native.SetMatrix4(name, value.native),
      'XMLElement:SetMatrix4 .emmylua/XMLElement.d.lua:182 #1',
      { kind: 'boolean' },
    )
  }
  public IsNull(): boolean {
    return checkSdkReturn(
      this.native.IsNull(),
      'XMLElement:IsNull .emmylua/XMLElement.d.lua:185 #1',
      { kind: 'boolean' },
    )
  }
  public NotNull(): boolean {
    return checkSdkReturn(
      this.native.NotNull(),
      'XMLElement:NotNull .emmylua/XMLElement.d.lua:188 #1',
      { kind: 'boolean' },
    )
  }
  public GetName(): string {
    return checkSdkReturn(
      this.native.GetName(),
      'XMLElement:GetName .emmylua/XMLElement.d.lua:191 #1',
      { kind: 'string' },
    )
  }
  public HasChild(name: string): boolean {
    return checkSdkReturn(
      this.native.HasChild(name),
      'XMLElement:HasChild .emmylua/XMLElement.d.lua:195 #1',
      { kind: 'boolean' },
    )
  }
  public GetChild(...options: [name?: string]): XMLElement {
    return XMLElementInstance.wrap(
      checkSdkReturn(
        this.native.GetChild(...options),
        'XMLElement:GetChild .emmylua/XMLElement.d.lua:199 #1',
        { kind: 'XMLElement', classes: ['XMLElement'] },
      ),
    )
  }
  public GetNext(...options: [name?: string]): XMLElement {
    return XMLElementInstance.wrap(
      checkSdkReturn(
        this.native.GetNext(...options),
        'XMLElement:GetNext .emmylua/XMLElement.d.lua:203 #1',
        { kind: 'XMLElement', classes: ['XMLElement'] },
      ),
    )
  }
  public GetParent(): XMLElement {
    return XMLElementInstance.wrap(
      checkSdkReturn(
        this.native.GetParent(),
        'XMLElement:GetParent .emmylua/XMLElement.d.lua:206 #1',
        { kind: 'XMLElement', classes: ['XMLElement'] },
      ),
    )
  }
  public GetNumAttributes(): number {
    return checkSdkReturn(
      this.native.GetNumAttributes(),
      'XMLElement:GetNumAttributes .emmylua/XMLElement.d.lua:209 #1',
      { kind: 'integer' },
    )
  }
  public HasAttribute(name: string): boolean {
    return checkSdkReturn(
      this.native.HasAttribute(name),
      'XMLElement:HasAttribute .emmylua/XMLElement.d.lua:213 #1',
      { kind: 'boolean' },
    )
  }
  public GetValue(): string {
    return checkSdkReturn(
      this.native.GetValue(),
      'XMLElement:GetValue .emmylua/XMLElement.d.lua:216 #1',
      { kind: 'string' },
    )
  }
  public GetAttribute(...options: [name?: string]): string {
    return checkSdkReturn(
      this.native.GetAttribute(...options),
      'XMLElement:GetAttribute .emmylua/XMLElement.d.lua:220 #1',
      { kind: 'string' },
    )
  }
  public GetAttributeLower(name: string): string {
    return checkSdkReturn(
      this.native.GetAttributeLower(name),
      'XMLElement:GetAttributeLower .emmylua/XMLElement.d.lua:224 #1',
      { kind: 'string' },
    )
  }
  public GetAttributeUpper(name: string): string {
    return checkSdkReturn(
      this.native.GetAttributeUpper(name),
      'XMLElement:GetAttributeUpper .emmylua/XMLElement.d.lua:228 #1',
      { kind: 'string' },
    )
  }
  public GetAttributeNames(): ReadonlyArray<string> {
    return checkSdkReturn(
      this.native.GetAttributeNames(),
      'XMLElement:GetAttributeNames .emmylua/XMLElement.d.lua:231 #1',
      { kind: 'array', element: { kind: 'string' } },
    )
  }
  public GetBool(name: string): boolean {
    return checkSdkReturn(
      this.native.GetBool(name),
      'XMLElement:GetBool .emmylua/XMLElement.d.lua:235 #1',
      { kind: 'boolean' },
    )
  }
  public GetBoundingBox(): BoundingBox {
    return BoundingBoxInstance.wrap(
      checkSdkReturn(
        this.native.GetBoundingBox(),
        'XMLElement:GetBoundingBox .emmylua/XMLElement.d.lua:238 #1',
        { kind: 'BoundingBox', classes: ['BoundingBox'] },
      ),
    )
  }
  public GetColor(name: string): Color {
    return ColorInstance.wrap(
      checkSdkReturn(
        this.native.GetColor(name),
        'XMLElement:GetColor .emmylua/XMLElement.d.lua:242 #1',
        { kind: 'Color', classes: ['Color'] },
      ),
    )
  }
  public GetFloat(name: string): number {
    return checkSdkReturn(
      this.native.GetFloat(name),
      'XMLElement:GetFloat .emmylua/XMLElement.d.lua:246 #1',
      { kind: 'number' },
    )
  }
  public GetDouble(name: string): number {
    return checkSdkReturn(
      this.native.GetDouble(name),
      'XMLElement:GetDouble .emmylua/XMLElement.d.lua:250 #1',
      { kind: 'number' },
    )
  }
  public GetUInt(name: string): number {
    return checkSdkReturn(
      this.native.GetUInt(name),
      'XMLElement:GetUInt .emmylua/XMLElement.d.lua:254 #1',
      { kind: 'integer' },
    )
  }
  public GetInt(name: string): number {
    return checkSdkReturn(
      this.native.GetInt(name),
      'XMLElement:GetInt .emmylua/XMLElement.d.lua:258 #1',
      { kind: 'integer' },
    )
  }
  public GetUInt64(name: string): number {
    return checkSdkReturn(
      this.native.GetUInt64(name),
      'XMLElement:GetUInt64 .emmylua/XMLElement.d.lua:262 #1',
      { kind: 'integer' },
    )
  }
  public GetInt64(name: string): number {
    return checkSdkReturn(
      this.native.GetInt64(name),
      'XMLElement:GetInt64 .emmylua/XMLElement.d.lua:266 #1',
      { kind: 'integer' },
    )
  }
  public GetIntRect(name: string): IntRect {
    return IntRectInstance.wrap(
      checkSdkReturn(
        this.native.GetIntRect(name),
        'XMLElement:GetIntRect .emmylua/XMLElement.d.lua:270 #1',
        { kind: 'IntRect', classes: ['IntRect'] },
      ),
    )
  }
  public GetIntVector2(name: string): IntVector2 {
    return IntVector2Instance.wrap(
      checkSdkReturn(
        this.native.GetIntVector2(name),
        'XMLElement:GetIntVector2 .emmylua/XMLElement.d.lua:274 #1',
        { kind: 'IntVector2', classes: ['IntVector2'] },
      ),
    )
  }
  public GetIntVector3(name: string): IntVector3 {
    return IntVector3Instance.wrap(
      checkSdkReturn(
        this.native.GetIntVector3(name),
        'XMLElement:GetIntVector3 .emmylua/XMLElement.d.lua:278 #1',
        { kind: 'IntVector3', classes: ['IntVector3'] },
      ),
    )
  }
  public GetRect(name: string): Rect {
    return RectInstance.wrap(
      checkSdkReturn(
        this.native.GetRect(name),
        'XMLElement:GetRect .emmylua/XMLElement.d.lua:282 #1',
        { kind: 'Rect', classes: ['Rect'] },
      ),
    )
  }
  public GetQuaternion(name: string): Quaternion {
    return QuaternionInstance.wrap(
      checkSdkReturn(
        this.native.GetQuaternion(name),
        'XMLElement:GetQuaternion .emmylua/XMLElement.d.lua:286 #1',
        { kind: 'Quaternion', classes: ['Quaternion'] },
      ),
    )
  }
  public GetVariant(): Variant {
    return VariantInstance.wrap(
      checkSdkReturn(
        this.native.GetVariant(),
        'XMLElement:GetVariant .emmylua/XMLElement.d.lua:289 #1',
        { kind: 'Variant', classes: ['Variant'] },
      ),
    )
  }
  public GetVariantValue(typeValue: number): Variant {
    return VariantInstance.wrap(
      checkSdkReturn(
        this.native.GetVariantValue(typeValue),
        'XMLElement:GetVariantValue .emmylua/XMLElement.d.lua:293 #1',
        { kind: 'Variant', classes: ['Variant'] },
      ),
    )
  }
  public GetResourceRef(): ResourceRef {
    return ResourceRefInstance.wrap(
      checkSdkReturn(
        this.native.GetResourceRef(),
        'XMLElement:GetResourceRef .emmylua/XMLElement.d.lua:296 #1',
        { kind: 'ResourceRef', classes: ['ResourceRef'] },
      ),
    )
  }
  public GetResourceRefList(): ResourceRefList {
    return ResourceRefListInstance.wrap(
      checkSdkReturn(
        this.native.GetResourceRefList(),
        'XMLElement:GetResourceRefList .emmylua/XMLElement.d.lua:299 #1',
        { kind: 'ResourceRefList', classes: ['ResourceRefList'] },
      ),
    )
  }
  public GetVariantMap(): VariantMap {
    return VariantMapInstance.wrap(
      checkSdkReturn(
        this.native.GetVariantMap(),
        'XMLElement:GetVariantMap .emmylua/XMLElement.d.lua:302 #1',
        { kind: 'VariantMap', classes: ['VariantMap'] },
      ),
    )
  }
  public GetVector2(name: string): Vector2 {
    return Vector2Instance.wrap(
      checkSdkReturn(
        this.native.GetVector2(name),
        'XMLElement:GetVector2 .emmylua/XMLElement.d.lua:306 #1',
        { kind: 'Vector2', classes: ['Vector2'] },
      ),
    )
  }
  public GetVector3(name: string): Vector3 {
    return Vector3Instance.wrap(
      checkSdkReturn(
        this.native.GetVector3(name),
        'XMLElement:GetVector3 .emmylua/XMLElement.d.lua:310 #1',
        { kind: 'Vector3', classes: ['Vector3'] },
      ),
    )
  }
  public GetVector4(name: string): Vector4 {
    return Vector4Instance.wrap(
      checkSdkReturn(
        this.native.GetVector4(name),
        'XMLElement:GetVector4 .emmylua/XMLElement.d.lua:314 #1',
        { kind: 'Vector4', classes: ['Vector4'] },
      ),
    )
  }
  public GetVector(name: string): Vector4 {
    return Vector4Instance.wrap(
      checkSdkReturn(
        this.native.GetVector(name),
        'XMLElement:GetVector .emmylua/XMLElement.d.lua:318 #1',
        { kind: 'Vector4', classes: ['Vector4'] },
      ),
    )
  }
  public GetMatrix3(name: string): Matrix3 {
    return Matrix3Instance.wrap(
      checkSdkReturn(
        this.native.GetMatrix3(name),
        'XMLElement:GetMatrix3 .emmylua/XMLElement.d.lua:322 #1',
        { kind: 'Matrix3', classes: ['Matrix3'] },
      ),
    )
  }
  public GetMatrix3x4(name: string): Matrix3x4 {
    return Matrix3x4Instance.wrap(
      checkSdkReturn(
        this.native.GetMatrix3x4(name),
        'XMLElement:GetMatrix3x4 .emmylua/XMLElement.d.lua:326 #1',
        { kind: 'Matrix3x4', classes: ['Matrix3x4'] },
      ),
    )
  }
  public GetMatrix4(name: string): Matrix4 {
    return Matrix4Instance.wrap(
      checkSdkReturn(
        this.native.GetMatrix4(name),
        'XMLElement:GetMatrix4 .emmylua/XMLElement.d.lua:330 #1',
        { kind: 'Matrix4', classes: ['Matrix4'] },
      ),
    )
  }
  public GetFile(): XMLFile {
    return XMLFileInstance.wrap(
      checkSdkReturn(this.native.GetFile(), 'XMLElement:GetFile .emmylua/XMLElement.d.lua:333 #1', {
        kind: 'XMLFile',
        classes: ['XMLFile'],
      }),
    )
  }
  public RemoveChildByName(name: string): boolean {
    return checkSdkReturn(
      this.native.RemoveChild(name),
      'XMLElement:RemoveChild .emmylua/XMLElement.d.lua:33 #1',
      { kind: 'boolean' },
    )
  }
  public SetVariant(value: Variant): boolean {
    return checkSdkReturn(
      this.native.SetVariant(value.native),
      'XMLElement:SetVariant .emmylua/XMLElement.d.lua:135 #1',
      { kind: 'boolean' },
    )
  }

  public SetVariantValue(value: Variant): boolean {
    return checkSdkReturn(
      this.native.SetVariantValue(value.native),
      'XMLElement:SetVariantValue .emmylua/XMLElement.d.lua:139 #1',
      { kind: 'boolean' },
    )
  }

  public SetVectorVariant(name: string, value: Variant): boolean {
    return checkSdkReturn(
      this.native.SetVectorVariant(name, value.native),
      'XMLElement:SetVectorVariant .emmylua/XMLElement.d.lua:167 #1',
      { kind: 'boolean' },
    )
  }
  public SetAttributeByName(value: string): boolean {
    return checkSdkReturn(
      this.native.SetAttribute(value),
      'XMLElement:SetAttribute .emmylua/XMLElement.d.lua:57 #1',
      { kind: 'boolean' },
    )
  }
}
export type XMLElement = XMLElementInstance

/**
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
  public get shadowHSV(): Vector3 {
    return Vector3Instance.wrap(this.native.shadowHSV)
  }
  public get skinShadowTint(): Color {
    return ColorInstance.wrap(this.native.skinShadowTint)
  }
  public get mainLightMaxContribution(): Color {
    return ColorInstance.wrap(this.native.mainLightMaxContribution)
  }
  public get mainLightMultiplier(): Color {
    return ColorInstance.wrap(this.native.mainLightMultiplier)
  }
  public get rimTint(): Color {
    return ColorInstance.wrap(this.native.rimTint)
  }
  public get rimIntensity(): number {
    return this.native.rimIntensity
  }
  public get depthEffectsSimpleOffset(): number {
    return this.native.depthEffectsSimpleOffset
  }
  public get rimDepthThreshold(): number {
    return this.native.rimDepthThreshold
  }
  public get rimDepthFadeRange(): number {
    return this.native.rimDepthFadeRange
  }
  public get faceDepthEffectsSimpleOffsetMultiplier(): number {
    return this.native.faceDepthEffectsSimpleOffsetMultiplier
  }
  public get depthShadowInfluence(): number {
    return this.native.depthShadowInfluence
  }
  public get depthShadowThreshold(): number {
    return this.native.depthShadowThreshold
  }
  public get depthShadowFadeRange(): number {
    return this.native.depthShadowFadeRange
  }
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
export type ToonShadingParams = ToonShadingParamsInstance
export function ToonShadingParams(): ToonShadingParams {
  return ToonShadingParamsInstance.wrap(
    checkSdkReturn(Raw.ToonShadingParams(), 'ToonShadingParams .emmylua/Zone.d.lua:74 #1', {
      kind: 'ToonShadingParams',
      classes: ['ToonShadingParams'],
    }),
  )
}

/**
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
  public get name(): string {
    return this.native.name
  }
  public get numFiles(): number {
    return this.native.numFiles
  }
  public get totalSize(): number {
    return this.native.totalSize
  }
  public get totalDataSize(): number {
    return this.native.totalDataSize
  }
  public get checksum(): number {
    return this.native.checksum
  }
  public get compressed(): boolean {
    return this.native.compressed
  }
  public Open(fileName: string, ...options: [mode?: number, startOffset?: number]): boolean {
    return checkSdkReturn(
      this.native.Open(fileName, ...options),
      'PackageFile:Open .emmylua/PackageFile.d.lua:42 #1',
      { kind: 'boolean' },
    )
  }
  public Exists(fileName: string): boolean {
    return checkSdkReturn(
      this.native.Exists(fileName),
      'PackageFile:Exists .emmylua/PackageFile.d.lua:46 #1',
      { kind: 'boolean' },
    )
  }
  public GetName(): string {
    return checkSdkReturn(
      this.native.GetName(),
      'PackageFile:GetName .emmylua/PackageFile.d.lua:53 #1',
      { kind: 'string' },
    )
  }
  public GetNumFiles(): number {
    return checkSdkReturn(
      this.native.GetNumFiles(),
      'PackageFile:GetNumFiles .emmylua/PackageFile.d.lua:59 #1',
      { kind: 'integer' },
    )
  }
  public GetTotalSize(): number {
    return checkSdkReturn(
      this.native.GetTotalSize(),
      'PackageFile:GetTotalSize .emmylua/PackageFile.d.lua:62 #1',
      { kind: 'integer' },
    )
  }
  public GetTotalDataSize(): number {
    return checkSdkReturn(
      this.native.GetTotalDataSize(),
      'PackageFile:GetTotalDataSize .emmylua/PackageFile.d.lua:65 #1',
      { kind: 'integer' },
    )
  }
  public GetChecksum(): number {
    return checkSdkReturn(
      this.native.GetChecksum(),
      'PackageFile:GetChecksum .emmylua/PackageFile.d.lua:68 #1',
      { kind: 'integer' },
    )
  }
  public IsCompressed(): boolean {
    return checkSdkReturn(
      this.native.IsCompressed(),
      'PackageFile:IsCompressed .emmylua/PackageFile.d.lua:71 #1',
      { kind: 'boolean' },
    )
  }
  public static new(...args: []): PackageFile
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
  public get nameHash(): StringHash {
    const hash = this.native.nameHash
    return typeof hash === 'string' ? StringHash(hash) : StringHashInstance.wrap(hash)
  }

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
export type PackageFile = PackageFileInstance
export function PackageFile(...args: []): PackageFile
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
  public get name(): string {
    return this.native.name
  }
  public get tag(): string {
    return this.native.tag
  }
  public get format(): number {
    return this.native.format
  }
  public get size(): Vector2 {
    return Vector2Instance.wrap(this.native.size)
  }
  public get sizeMode(): number {
    return this.native.sizeMode
  }
  public get multiSample(): number {
    return this.native.multiSample
  }
  public get autoResolve(): boolean {
    return this.native.autoResolve
  }
  public get enabled(): boolean {
    return this.native.enabled
  }
  public get cubemap(): boolean {
    return this.native.cubemap
  }
  public get filtered(): boolean {
    return this.native.filtered
  }
  public get sRGB(): boolean {
    return this.native.sRGB
  }
  public get persistent(): boolean {
    return this.native.persistent
  }
  public get roundUpSize(): boolean {
    return this.native.roundUpSize
  }
  public Load(element: XMLElement): void {
    const [result] = this.native.Load(element.native)
    checkSdkReturn(result, 'RenderTargetInfo:Load .emmylua/RenderPath.d.lua:128 #1', {
      kind: 'nil',
    })
  }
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
export type RenderTargetInfo = RenderTargetInfoInstance
export function RenderTargetInfo(): RenderTargetInfo {
  return RenderTargetInfoInstance.wrap(
    checkSdkReturn(Raw.RenderTargetInfo(), 'RenderTargetInfo .emmylua/RenderPath.d.lua:108 #1', {
      kind: 'RenderTargetInfo',
      classes: ['RenderTargetInfo'],
    }),
  )
}

/**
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
  public get tag(): string {
    return this.native.tag
  }
  public get type(): number {
    return this.native.type
  }
  public get role(): number {
    return this.native.role
  }
  public get temporalShadowContract(): number {
    return this.native.temporalShadowContract
  }
  public get resolveDepth(): boolean {
    return this.native.resolveDepth
  }
  public get sortMode(): number {
    return this.native.sortMode
  }
  public get pass(): string {
    return this.native.pass
  }
  public get metadata(): string {
    return this.native.metadata
  }
  public get vertexShaderName(): string {
    return this.native.vertexShaderName
  }
  public get pixelShaderName(): string {
    return this.native.pixelShaderName
  }
  public get vertexShaderDefines(): string {
    return this.native.vertexShaderDefines
  }
  public get pixelShaderDefines(): string {
    return this.native.pixelShaderDefines
  }
  public get clearFlags(): number {
    return this.native.clearFlags
  }
  public get clearColor(): Color {
    return ColorInstance.wrap(this.native.clearColor)
  }
  public get clearDepth(): number {
    return this.native.clearDepth
  }
  public get clearStencil(): number {
    return this.native.clearStencil
  }
  public get blendMode(): number {
    return this.native.blendMode
  }
  public get enabled(): boolean {
    return this.native.enabled
  }
  public get useFogColor(): boolean {
    return this.native.useFogColor
  }
  public get markToStencil(): boolean {
    return this.native.markToStencil
  }
  public get useLitBase(): boolean {
    return this.native.useLitBase
  }
  public get vertexLights(): boolean {
    return this.native.vertexLights
  }
  public get eventName(): string {
    return this.native.eventName
  }
  public Load(element: XMLElement): void {
    const [result] = this.native.Load(element.native)
    checkSdkReturn(result, 'RenderPathCommand:Load .emmylua/RenderPath.d.lua:163 #1', {
      kind: 'nil',
    })
  }
  public SetTextureName(unit: number, name: string): void {
    const [result] = this.native.SetTextureName(unit, name)
    checkSdkReturn(result, 'RenderPathCommand:SetTextureName .emmylua/RenderPath.d.lua:168 #1', {
      kind: 'nil',
    })
  }
  public SetBuiltinTexture(unit: number, texture: number): void {
    const [result] = this.native.SetBuiltinTexture(unit, texture)
    checkSdkReturn(result, 'RenderPathCommand:SetBuiltinTexture .emmylua/RenderPath.d.lua:173 #1', {
      kind: 'nil',
    })
  }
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
  public RemoveInput(semantic: string): void {
    const [result] = this.native.RemoveInput(semantic)
    checkSdkReturn(result, 'RenderPathCommand:RemoveInput .emmylua/RenderPath.d.lua:184 #1', {
      kind: 'nil',
    })
  }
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
  public RemoveShaderParameter(name: string): void {
    const [result] = this.native.RemoveShaderParameter(name)
    checkSdkReturn(
      result,
      'RenderPathCommand:RemoveShaderParameter .emmylua/RenderPath.d.lua:199 #1',
      { kind: 'nil' },
    )
  }
  public SetNumOutputs(num: number): void {
    const [result] = this.native.SetNumOutputs(num)
    checkSdkReturn(result, 'RenderPathCommand:SetNumOutputs .emmylua/RenderPath.d.lua:203 #1', {
      kind: 'nil',
    })
  }
  public SetOutput(index: number, name: string, face: number): void {
    const [result] = this.native.SetOutput(index, name, face)
    checkSdkReturn(result, 'RenderPathCommand:SetOutput .emmylua/RenderPath.d.lua:209 #1', {
      kind: 'nil',
    })
  }
  public SetOutputName(index: number, name: string): void {
    const [result] = this.native.SetOutputName(index, name)
    checkSdkReturn(result, 'RenderPathCommand:SetOutputName .emmylua/RenderPath.d.lua:214 #1', {
      kind: 'nil',
    })
  }
  public SetOutputFace(index: number, face: number): void {
    const [result] = this.native.SetOutputFace(index, face)
    checkSdkReturn(result, 'RenderPathCommand:SetOutputFace .emmylua/RenderPath.d.lua:219 #1', {
      kind: 'nil',
    })
  }
  public SetDepthStencilName(name: string): void {
    const [result] = this.native.SetDepthStencilName(name)
    checkSdkReturn(
      result,
      'RenderPathCommand:SetDepthStencilName .emmylua/RenderPath.d.lua:223 #1',
      { kind: 'nil' },
    )
  }
  public GetTextureName(unit: number): string {
    return checkSdkReturn(
      this.native.GetTextureName(unit),
      'RenderPathCommand:GetTextureName .emmylua/RenderPath.d.lua:227 #1',
      { kind: 'string' },
    )
  }
  public GetBuiltinTexture(unit: number): number {
    return checkSdkReturn(
      this.native.GetBuiltinTexture(unit),
      'RenderPathCommand:GetBuiltinTexture .emmylua/RenderPath.d.lua:231 #1',
      { kind: 'integer' },
    )
  }
  public GetShaderParameter(name: string): Variant {
    return VariantInstance.wrap(
      checkSdkReturn(
        this.native.GetShaderParameter(name),
        'RenderPathCommand:GetShaderParameter .emmylua/RenderPath.d.lua:235 #1',
        { kind: 'Variant', classes: ['Variant'] },
      ),
    )
  }
  public GetNumOutputs(): number {
    return checkSdkReturn(
      this.native.GetNumOutputs(),
      'RenderPathCommand:GetNumOutputs .emmylua/RenderPath.d.lua:238 #1',
      { kind: 'integer' },
    )
  }
  public GetOutputName(index: number): string {
    return checkSdkReturn(
      this.native.GetOutputName(index),
      'RenderPathCommand:GetOutputName .emmylua/RenderPath.d.lua:242 #1',
      { kind: 'string' },
    )
  }
  public GetOutputFace(index: number): number {
    return checkSdkReturn(
      this.native.GetOutputFace(index),
      'RenderPathCommand:GetOutputFace .emmylua/RenderPath.d.lua:246 #1',
      { kind: 'integer' },
    )
  }
  public GetDepthStencilName(): string {
    return checkSdkReturn(
      this.native.GetDepthStencilName(),
      'RenderPathCommand:GetDepthStencilName .emmylua/RenderPath.d.lua:249 #1',
      { kind: 'string' },
    )
  }
  public static new(): RenderPathCommand {
    return RenderPathCommandInstance.wrap(
      checkSdkReturn(
        Raw.RenderPathCommand.new(),
        'RenderPathCommand.new .emmylua/RenderPath.d.lua:159 #1',
        { kind: 'RenderPathCommand', classes: ['RenderPathCommand'] },
      ),
    )
  }
  public SetShaderParameter(name: string, value: Variant): void {
    const [result] = this.native.SetShaderParameter(name, value.native)
    checkSdkReturn(
      result,
      'RenderPathCommand:SetShaderParameter .emmylua/RenderPath.d.lua:195 #1',
      { kind: 'nil' },
    )
  }
}
export type RenderPathCommand = RenderPathCommandInstance
export function RenderPathCommand(): RenderPathCommand {
  return RenderPathCommandInstance.wrap(
    checkSdkReturn(Raw.RenderPathCommand(), 'RenderPathCommand .emmylua/RenderPath.d.lua:133 #1', {
      kind: 'RenderPathCommand',
      classes: ['RenderPathCommand'],
    }),
  )
}

/**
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
  public Clone(): RenderPath {
    return RenderPathInstance.wrap(
      checkSdkReturn(this.native.Clone(), 'RenderPath:Clone .emmylua/RenderPath.d.lua:256 #1', {
        kind: 'RenderPath',
        classes: ['RenderPath'],
      }),
    )
  }
  public Load(file: XMLFile): boolean {
    return checkSdkReturn(
      this.native.Load(file.native),
      'RenderPath:Load .emmylua/RenderPath.d.lua:260 #1',
      { kind: 'boolean' },
    )
  }
  public Append(file: XMLFile): boolean {
    return checkSdkReturn(
      this.native.Append(file.native),
      'RenderPath:Append .emmylua/RenderPath.d.lua:264 #1',
      { kind: 'boolean' },
    )
  }
  public SetEnabled(tag: string, active: boolean): void {
    const [result] = this.native.SetEnabled(tag, active)
    checkSdkReturn(result, 'RenderPath:SetEnabled .emmylua/RenderPath.d.lua:269 #1', {
      kind: 'nil',
    })
  }
  public IsEnabled(tag: string): boolean {
    return checkSdkReturn(
      this.native.IsEnabled(tag),
      'RenderPath:IsEnabled .emmylua/RenderPath.d.lua:273 #1',
      { kind: 'boolean' },
    )
  }
  public IsAdded(tag: string): boolean {
    return checkSdkReturn(
      this.native.IsAdded(tag),
      'RenderPath:IsAdded .emmylua/RenderPath.d.lua:277 #1',
      { kind: 'boolean' },
    )
  }
  public ToggleEnabled(tag: string): void {
    const [result] = this.native.ToggleEnabled(tag)
    checkSdkReturn(result, 'RenderPath:ToggleEnabled .emmylua/RenderPath.d.lua:281 #1', {
      kind: 'nil',
    })
  }
  public SetRenderTarget(index: number, info: RenderTargetInfo): void {
    const [result] = this.native.SetRenderTarget(index, info.native)
    checkSdkReturn(result, 'RenderPath:SetRenderTarget .emmylua/RenderPath.d.lua:286 #1', {
      kind: 'nil',
    })
  }
  public AddRenderTarget(info: RenderTargetInfo): void {
    const [result] = this.native.AddRenderTarget(info.native)
    checkSdkReturn(result, 'RenderPath:AddRenderTarget .emmylua/RenderPath.d.lua:290 #1', {
      kind: 'nil',
    })
  }
  public RemoveRenderTarget(name: string): void {
    const [result] = this.native.RemoveRenderTarget(name)
    checkSdkReturn(result, 'RenderPath:RemoveRenderTarget .emmylua/RenderPath.d.lua:294 #1', {
      kind: 'nil',
    })
  }
  public RemoveRenderTargets(tag: string): void {
    const [result] = this.native.RemoveRenderTargets(tag)
    checkSdkReturn(result, 'RenderPath:RemoveRenderTargets .emmylua/RenderPath.d.lua:302 #1', {
      kind: 'nil',
    })
  }
  public SetCommand(index: number, command: RenderPathCommand): void {
    const [result] = this.native.SetCommand(index, command.native)
    checkSdkReturn(result, 'RenderPath:SetCommand .emmylua/RenderPath.d.lua:307 #1', {
      kind: 'nil',
    })
  }
  public AddCommand(command: RenderPathCommand): void {
    const [result] = this.native.AddCommand(command.native)
    checkSdkReturn(result, 'RenderPath:AddCommand .emmylua/RenderPath.d.lua:311 #1', {
      kind: 'nil',
    })
  }
  public InsertCommand(index: number, command: RenderPathCommand): void {
    const [result] = this.native.InsertCommand(index, command.native)
    checkSdkReturn(result, 'RenderPath:InsertCommand .emmylua/RenderPath.d.lua:316 #1', {
      kind: 'nil',
    })
  }
  public RemoveCommand(index: number): void {
    const [result] = this.native.RemoveCommand(index)
    checkSdkReturn(result, 'RenderPath:RemoveCommand .emmylua/RenderPath.d.lua:320 #1', {
      kind: 'nil',
    })
  }
  public RemoveCommands(tag: string): void {
    const [result] = this.native.RemoveCommands(tag)
    checkSdkReturn(result, 'RenderPath:RemoveCommands .emmylua/RenderPath.d.lua:324 #1', {
      kind: 'nil',
    })
  }
  public GetNumRenderTargets(): number {
    return checkSdkReturn(
      this.native.GetNumRenderTargets(),
      'RenderPath:GetNumRenderTargets .emmylua/RenderPath.d.lua:332 #1',
      { kind: 'integer' },
    )
  }
  public GetNumCommands(): number {
    return checkSdkReturn(
      this.native.GetNumCommands(),
      'RenderPath:GetNumCommands .emmylua/RenderPath.d.lua:335 #1',
      { kind: 'integer' },
    )
  }
  public GetCommand(index: number): RenderPathCommand {
    return RenderPathCommandInstance.wrap(
      checkSdkReturn(
        this.native.GetCommand(index),
        'RenderPath:GetCommand .emmylua/RenderPath.d.lua:339 #1',
        { kind: 'RenderPathCommand', classes: ['RenderPathCommand'] },
      ),
    )
  }
  public GetShaderParameter(name: string): Variant {
    return VariantInstance.wrap(
      checkSdkReturn(
        this.native.GetShaderParameter(name),
        'RenderPath:GetShaderParameter .emmylua/RenderPath.d.lua:343 #1',
        { kind: 'Variant', classes: ['Variant'] },
      ),
    )
  }
  public RemoveRenderTargetByIndex(index: number): void {
    const [result] = this.native.RemoveRenderTarget(index)
    checkSdkReturn(result, 'RenderPath:RemoveRenderTarget .emmylua/RenderPath.d.lua:298 #1', {
      kind: 'nil',
    })
  }

  public SetShaderParameter(name: string, value: Variant): void {
    const [result] = this.native.SetShaderParameter(name, value.native)
    checkSdkReturn(result, 'RenderPath:SetShaderParameter .emmylua/RenderPath.d.lua:329 #1', {
      kind: 'nil',
    })
  }
}
export type RenderPath = RenderPathInstance

/**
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
  public Write(buffer: VectorBuffer): number {
    return checkSdkReturn(
      this.native.Write(buffer.native),
      'Serializer:Write .emmylua/Serializer.d.lua:9 #1',
      { kind: 'integer' },
    )
  }
  public WriteInt(value: number): boolean {
    return checkSdkReturn(
      this.native.WriteInt(value),
      'Serializer:WriteInt .emmylua/Serializer.d.lua:13 #1',
      { kind: 'boolean' },
    )
  }
  public WriteInt64(value: number): boolean {
    return checkSdkReturn(
      this.native.WriteInt64(value),
      'Serializer:WriteInt64 .emmylua/Serializer.d.lua:17 #1',
      { kind: 'boolean' },
    )
  }
  public WriteShort(value: number): boolean {
    return checkSdkReturn(
      this.native.WriteShort(value),
      'Serializer:WriteShort .emmylua/Serializer.d.lua:21 #1',
      { kind: 'boolean' },
    )
  }
  public WriteByte(value: number): boolean {
    return checkSdkReturn(
      this.native.WriteByte(value),
      'Serializer:WriteByte .emmylua/Serializer.d.lua:25 #1',
      { kind: 'boolean' },
    )
  }
  public WriteUInt(value: number): boolean {
    return checkSdkReturn(
      this.native.WriteUInt(value),
      'Serializer:WriteUInt .emmylua/Serializer.d.lua:29 #1',
      { kind: 'boolean' },
    )
  }
  public WriteUInt64(value: number): boolean {
    return checkSdkReturn(
      this.native.WriteUInt64(value),
      'Serializer:WriteUInt64 .emmylua/Serializer.d.lua:33 #1',
      { kind: 'boolean' },
    )
  }
  public WriteUShort(value: number): boolean {
    return checkSdkReturn(
      this.native.WriteUShort(value),
      'Serializer:WriteUShort .emmylua/Serializer.d.lua:37 #1',
      { kind: 'boolean' },
    )
  }
  public WriteUByte(value: number): boolean {
    return checkSdkReturn(
      this.native.WriteUByte(value),
      'Serializer:WriteUByte .emmylua/Serializer.d.lua:41 #1',
      { kind: 'boolean' },
    )
  }
  public WriteBool(value: boolean): boolean {
    return checkSdkReturn(
      this.native.WriteBool(value),
      'Serializer:WriteBool .emmylua/Serializer.d.lua:45 #1',
      { kind: 'boolean' },
    )
  }
  public WriteFloat(value: number): boolean {
    return checkSdkReturn(
      this.native.WriteFloat(value),
      'Serializer:WriteFloat .emmylua/Serializer.d.lua:49 #1',
      { kind: 'boolean' },
    )
  }
  public WriteDouble(value: number): boolean {
    return checkSdkReturn(
      this.native.WriteDouble(value),
      'Serializer:WriteDouble .emmylua/Serializer.d.lua:53 #1',
      { kind: 'boolean' },
    )
  }
  public WriteIntRect(value: IntRect): boolean {
    return checkSdkReturn(
      this.native.WriteIntRect(value.native),
      'Serializer:WriteIntRect .emmylua/Serializer.d.lua:57 #1',
      { kind: 'boolean' },
    )
  }
  public WriteIntVector2(value: IntVector2): boolean {
    return checkSdkReturn(
      this.native.WriteIntVector2(value.native),
      'Serializer:WriteIntVector2 .emmylua/Serializer.d.lua:61 #1',
      { kind: 'boolean' },
    )
  }
  public WriteIntVector3(value: IntVector3): boolean {
    return checkSdkReturn(
      this.native.WriteIntVector3(value.native),
      'Serializer:WriteIntVector3 .emmylua/Serializer.d.lua:65 #1',
      { kind: 'boolean' },
    )
  }
  public WriteRect(value: Rect): boolean {
    return checkSdkReturn(
      this.native.WriteRect(value.native),
      'Serializer:WriteRect .emmylua/Serializer.d.lua:69 #1',
      { kind: 'boolean' },
    )
  }
  public WriteVector2(value: Vector2): boolean {
    return checkSdkReturn(
      this.native.WriteVector2(value.native),
      'Serializer:WriteVector2 .emmylua/Serializer.d.lua:73 #1',
      { kind: 'boolean' },
    )
  }
  public WriteVector3(value: Vector3): boolean {
    return checkSdkReturn(
      this.native.WriteVector3(value.native),
      'Serializer:WriteVector3 .emmylua/Serializer.d.lua:77 #1',
      { kind: 'boolean' },
    )
  }
  public WritePackedVector3(value: Vector3, maxAbsCoord: number): boolean {
    return checkSdkReturn(
      this.native.WritePackedVector3(value.native, maxAbsCoord),
      'Serializer:WritePackedVector3 .emmylua/Serializer.d.lua:82 #1',
      { kind: 'boolean' },
    )
  }
  public WriteVector4(value: Vector4): boolean {
    return checkSdkReturn(
      this.native.WriteVector4(value.native),
      'Serializer:WriteVector4 .emmylua/Serializer.d.lua:86 #1',
      { kind: 'boolean' },
    )
  }
  public WriteQuaternion(value: Quaternion): boolean {
    return checkSdkReturn(
      this.native.WriteQuaternion(value.native),
      'Serializer:WriteQuaternion .emmylua/Serializer.d.lua:90 #1',
      { kind: 'boolean' },
    )
  }
  public WritePackedQuaternion(value: Quaternion): boolean {
    return checkSdkReturn(
      this.native.WritePackedQuaternion(value.native),
      'Serializer:WritePackedQuaternion .emmylua/Serializer.d.lua:94 #1',
      { kind: 'boolean' },
    )
  }
  public WriteMatrix3(value: Matrix3): boolean {
    return checkSdkReturn(
      this.native.WriteMatrix3(value.native),
      'Serializer:WriteMatrix3 .emmylua/Serializer.d.lua:98 #1',
      { kind: 'boolean' },
    )
  }
  public WriteMatrix3x4(value: Matrix3x4): boolean {
    return checkSdkReturn(
      this.native.WriteMatrix3x4(value.native),
      'Serializer:WriteMatrix3x4 .emmylua/Serializer.d.lua:102 #1',
      { kind: 'boolean' },
    )
  }
  public WriteMatrix4(value: Matrix4): boolean {
    return checkSdkReturn(
      this.native.WriteMatrix4(value.native),
      'Serializer:WriteMatrix4 .emmylua/Serializer.d.lua:106 #1',
      { kind: 'boolean' },
    )
  }
  public WriteColor(value: Color): boolean {
    return checkSdkReturn(
      this.native.WriteColor(value.native),
      'Serializer:WriteColor .emmylua/Serializer.d.lua:110 #1',
      { kind: 'boolean' },
    )
  }
  public WriteBoundingBox(value: BoundingBox): boolean {
    return checkSdkReturn(
      this.native.WriteBoundingBox(value.native),
      'Serializer:WriteBoundingBox .emmylua/Serializer.d.lua:114 #1',
      { kind: 'boolean' },
    )
  }
  public WriteString(value: string): boolean {
    return checkSdkReturn(
      this.native.WriteString(value),
      'Serializer:WriteString .emmylua/Serializer.d.lua:118 #1',
      { kind: 'boolean' },
    )
  }
  public WriteFileID(value: string): boolean {
    return checkSdkReturn(
      this.native.WriteFileID(value),
      'Serializer:WriteFileID .emmylua/Serializer.d.lua:122 #1',
      { kind: 'boolean' },
    )
  }
  public WriteBuffer(buffer: VectorBuffer): boolean {
    return checkSdkReturn(
      this.native.WriteBuffer(buffer.native),
      'Serializer:WriteBuffer .emmylua/Serializer.d.lua:130 #1',
      { kind: 'boolean' },
    )
  }
  public WriteResourceRef(value: ResourceRef): boolean {
    return checkSdkReturn(
      this.native.WriteResourceRef(value.native),
      'Serializer:WriteResourceRef .emmylua/Serializer.d.lua:134 #1',
      { kind: 'boolean' },
    )
  }
  public WriteResourceRefList(value: ResourceRefList): boolean {
    return checkSdkReturn(
      this.native.WriteResourceRefList(value.native),
      'Serializer:WriteResourceRefList .emmylua/Serializer.d.lua:138 #1',
      { kind: 'boolean' },
    )
  }
  public WriteVariantMap(value: VariantMap): boolean {
    return checkSdkReturn(
      this.native.WriteVariantMap(value.native),
      'Serializer:WriteVariantMap .emmylua/Serializer.d.lua:154 #1',
      { kind: 'boolean' },
    )
  }
  public WriteVLE(value: number): boolean {
    return checkSdkReturn(
      this.native.WriteVLE(value),
      'Serializer:WriteVLE .emmylua/Serializer.d.lua:158 #1',
      { kind: 'boolean' },
    )
  }
  public WriteNetID(value: number): boolean {
    return checkSdkReturn(
      this.native.WriteNetID(value),
      'Serializer:WriteNetID .emmylua/Serializer.d.lua:162 #1',
      { kind: 'boolean' },
    )
  }
  public WriteLine(value: string): boolean {
    return checkSdkReturn(
      this.native.WriteLine(value),
      'Serializer:WriteLine .emmylua/Serializer.d.lua:166 #1',
      { kind: 'boolean' },
    )
  }
  public WriteStringHash(value: string): boolean {
    return checkSdkReturn(
      this.native.WriteStringHash(value),
      'Serializer:WriteStringHash .emmylua/Serializer.d.lua:126 #1',
      { kind: 'boolean' },
    )
  }

  public WriteVariant(value: Variant): boolean {
    return checkSdkReturn(
      this.native.WriteVariant(value.native),
      'Serializer:WriteVariant .emmylua/Serializer.d.lua:142 #1',
      { kind: 'boolean' },
    )
  }

  public WriteVariantData(value: Variant): boolean {
    return checkSdkReturn(
      this.native.WriteVariantData(value.native),
      'Serializer:WriteVariantData .emmylua/Serializer.d.lua:146 #1',
      { kind: 'boolean' },
    )
  }
  public WriteVariantVector(value: ReadonlyArray<VariantInstance>): boolean {
    return checkSdkReturn(
      this.native.WriteVariantVector(value.map((value) => value.native)),
      'Serializer:WriteVariantVector .emmylua/Serializer.d.lua:150 #1',
      { kind: 'boolean' },
    )
  }
}
export type Serializer = SerializerInstance

/**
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
  public get name(): string {
    return this.native.name
  }
  public get checksum(): number {
    return this.native.checksum
  }
  public get position(): number {
    return this.native.position
  }
  public get size(): number {
    return this.native.size
  }
  public get eof(): boolean {
    return this.native.eof
  }
  public Read(size: number): VectorBuffer {
    return VectorBufferInstance.wrap(
      checkSdkReturn(
        this.native.Read(size),
        'Deserializer:Read .emmylua/Deserializer.d.lua:14 #1',
        { kind: 'VectorBuffer', classes: ['VectorBuffer'] },
      ),
    )
  }
  public Seek(position: number): number {
    return checkSdkReturn(
      this.native.Seek(position),
      'Deserializer:Seek .emmylua/Deserializer.d.lua:18 #1',
      { kind: 'integer' },
    )
  }
  public SeekRelative(delta: number): number {
    return checkSdkReturn(
      this.native.SeekRelative(delta),
      'Deserializer:SeekRelative .emmylua/Deserializer.d.lua:22 #1',
      { kind: 'integer' },
    )
  }
  public GetName(): string {
    return checkSdkReturn(
      this.native.GetName(),
      'Deserializer:GetName .emmylua/Deserializer.d.lua:25 #1',
      { kind: 'string' },
    )
  }
  public GetChecksum(): number {
    return checkSdkReturn(
      this.native.GetChecksum(),
      'Deserializer:GetChecksum .emmylua/Deserializer.d.lua:28 #1',
      { kind: 'integer' },
    )
  }
  public GetPosition(): number {
    return checkSdkReturn(
      this.native.GetPosition(),
      'Deserializer:GetPosition .emmylua/Deserializer.d.lua:31 #1',
      { kind: 'integer' },
    )
  }
  public Tell(): number {
    return checkSdkReturn(
      this.native.Tell(),
      'Deserializer:Tell .emmylua/Deserializer.d.lua:34 #1',
      { kind: 'integer' },
    )
  }
  public GetSize(): number {
    return checkSdkReturn(
      this.native.GetSize(),
      'Deserializer:GetSize .emmylua/Deserializer.d.lua:37 #1',
      { kind: 'integer' },
    )
  }
  public IsEof(): boolean {
    return checkSdkReturn(
      this.native.IsEof(),
      'Deserializer:IsEof .emmylua/Deserializer.d.lua:40 #1',
      { kind: 'boolean' },
    )
  }
  public ReadInt(): number {
    return checkSdkReturn(
      this.native.ReadInt(),
      'Deserializer:ReadInt .emmylua/Deserializer.d.lua:43 #1',
      { kind: 'integer' },
    )
  }
  public ReadInt64(): number {
    return checkSdkReturn(
      this.native.ReadInt64(),
      'Deserializer:ReadInt64 .emmylua/Deserializer.d.lua:46 #1',
      { kind: 'integer' },
    )
  }
  public ReadShort(): number {
    return checkSdkReturn(
      this.native.ReadShort(),
      'Deserializer:ReadShort .emmylua/Deserializer.d.lua:49 #1',
      { kind: 'integer' },
    )
  }
  public ReadByte(): number {
    return checkSdkReturn(
      this.native.ReadByte(),
      'Deserializer:ReadByte .emmylua/Deserializer.d.lua:52 #1',
      { kind: 'integer' },
    )
  }
  public ReadUInt(): number {
    return checkSdkReturn(
      this.native.ReadUInt(),
      'Deserializer:ReadUInt .emmylua/Deserializer.d.lua:55 #1',
      { kind: 'integer' },
    )
  }
  public ReadUInt64(): number {
    return checkSdkReturn(
      this.native.ReadUInt64(),
      'Deserializer:ReadUInt64 .emmylua/Deserializer.d.lua:58 #1',
      { kind: 'integer' },
    )
  }
  public ReadUShort(): number {
    return checkSdkReturn(
      this.native.ReadUShort(),
      'Deserializer:ReadUShort .emmylua/Deserializer.d.lua:61 #1',
      { kind: 'integer' },
    )
  }
  public ReadUByte(): number {
    return checkSdkReturn(
      this.native.ReadUByte(),
      'Deserializer:ReadUByte .emmylua/Deserializer.d.lua:64 #1',
      { kind: 'number' },
    )
  }
  public ReadBool(): boolean {
    return checkSdkReturn(
      this.native.ReadBool(),
      'Deserializer:ReadBool .emmylua/Deserializer.d.lua:67 #1',
      { kind: 'boolean' },
    )
  }
  public ReadFloat(): number {
    return checkSdkReturn(
      this.native.ReadFloat(),
      'Deserializer:ReadFloat .emmylua/Deserializer.d.lua:70 #1',
      { kind: 'number' },
    )
  }
  public ReadDouble(): number {
    return checkSdkReturn(
      this.native.ReadDouble(),
      'Deserializer:ReadDouble .emmylua/Deserializer.d.lua:73 #1',
      { kind: 'number' },
    )
  }
  public ReadIntRect(): IntRect {
    return IntRectInstance.wrap(
      checkSdkReturn(
        this.native.ReadIntRect(),
        'Deserializer:ReadIntRect .emmylua/Deserializer.d.lua:76 #1',
        { kind: 'IntRect', classes: ['IntRect'] },
      ),
    )
  }
  public ReadIntVector2(): IntVector2 {
    return IntVector2Instance.wrap(
      checkSdkReturn(
        this.native.ReadIntVector2(),
        'Deserializer:ReadIntVector2 .emmylua/Deserializer.d.lua:79 #1',
        { kind: 'IntVector2', classes: ['IntVector2'] },
      ),
    )
  }
  public ReadIntVector3(): IntVector3 {
    return IntVector3Instance.wrap(
      checkSdkReturn(
        this.native.ReadIntVector3(),
        'Deserializer:ReadIntVector3 .emmylua/Deserializer.d.lua:82 #1',
        { kind: 'IntVector3', classes: ['IntVector3'] },
      ),
    )
  }
  public ReadRect(): Rect {
    return RectInstance.wrap(
      checkSdkReturn(
        this.native.ReadRect(),
        'Deserializer:ReadRect .emmylua/Deserializer.d.lua:85 #1',
        { kind: 'Rect', classes: ['Rect'] },
      ),
    )
  }
  public ReadVector2(): Vector2 {
    return Vector2Instance.wrap(
      checkSdkReturn(
        this.native.ReadVector2(),
        'Deserializer:ReadVector2 .emmylua/Deserializer.d.lua:88 #1',
        { kind: 'Vector2', classes: ['Vector2'] },
      ),
    )
  }
  public ReadVector3(): Vector3 {
    return Vector3Instance.wrap(
      checkSdkReturn(
        this.native.ReadVector3(),
        'Deserializer:ReadVector3 .emmylua/Deserializer.d.lua:91 #1',
        { kind: 'Vector3', classes: ['Vector3'] },
      ),
    )
  }
  public ReadPackedVector3(maxAbsCoord: number): Vector3 {
    return Vector3Instance.wrap(
      checkSdkReturn(
        this.native.ReadPackedVector3(maxAbsCoord),
        'Deserializer:ReadPackedVector3 .emmylua/Deserializer.d.lua:95 #1',
        { kind: 'Vector3', classes: ['Vector3'] },
      ),
    )
  }
  public ReadVector4(): Vector4 {
    return Vector4Instance.wrap(
      checkSdkReturn(
        this.native.ReadVector4(),
        'Deserializer:ReadVector4 .emmylua/Deserializer.d.lua:98 #1',
        { kind: 'Vector4', classes: ['Vector4'] },
      ),
    )
  }
  public ReadQuaternion(): Quaternion {
    return QuaternionInstance.wrap(
      checkSdkReturn(
        this.native.ReadQuaternion(),
        'Deserializer:ReadQuaternion .emmylua/Deserializer.d.lua:101 #1',
        { kind: 'Quaternion', classes: ['Quaternion'] },
      ),
    )
  }
  public ReadPackedQuaternion(): Quaternion {
    return QuaternionInstance.wrap(
      checkSdkReturn(
        this.native.ReadPackedQuaternion(),
        'Deserializer:ReadPackedQuaternion .emmylua/Deserializer.d.lua:104 #1',
        { kind: 'Quaternion', classes: ['Quaternion'] },
      ),
    )
  }
  public ReadMatrix3(): Matrix3 {
    return Matrix3Instance.wrap(
      checkSdkReturn(
        this.native.ReadMatrix3(),
        'Deserializer:ReadMatrix3 .emmylua/Deserializer.d.lua:107 #1',
        { kind: 'Matrix3', classes: ['Matrix3'] },
      ),
    )
  }
  public ReadMatrix3x4(): Matrix3x4 {
    return Matrix3x4Instance.wrap(
      checkSdkReturn(
        this.native.ReadMatrix3x4(),
        'Deserializer:ReadMatrix3x4 .emmylua/Deserializer.d.lua:110 #1',
        { kind: 'Matrix3x4', classes: ['Matrix3x4'] },
      ),
    )
  }
  public ReadMatrix4(): Matrix4 {
    return Matrix4Instance.wrap(
      checkSdkReturn(
        this.native.ReadMatrix4(),
        'Deserializer:ReadMatrix4 .emmylua/Deserializer.d.lua:113 #1',
        { kind: 'Matrix4', classes: ['Matrix4'] },
      ),
    )
  }
  public ReadColor(): Color {
    return ColorInstance.wrap(
      checkSdkReturn(
        this.native.ReadColor(),
        'Deserializer:ReadColor .emmylua/Deserializer.d.lua:116 #1',
        { kind: 'Color', classes: ['Color'] },
      ),
    )
  }
  public ReadBoundingBox(): BoundingBox {
    return BoundingBoxInstance.wrap(
      checkSdkReturn(
        this.native.ReadBoundingBox(),
        'Deserializer:ReadBoundingBox .emmylua/Deserializer.d.lua:119 #1',
        { kind: 'BoundingBox', classes: ['BoundingBox'] },
      ),
    )
  }
  public ReadString(): string {
    return checkSdkReturn(
      this.native.ReadString(),
      'Deserializer:ReadString .emmylua/Deserializer.d.lua:122 #1',
      { kind: 'string' },
    )
  }
  public ReadFileID(): string {
    return checkSdkReturn(
      this.native.ReadFileID(),
      'Deserializer:ReadFileID .emmylua/Deserializer.d.lua:125 #1',
      { kind: 'string' },
    )
  }
  public ReadBuffer(): VectorBuffer {
    return VectorBufferInstance.wrap(
      checkSdkReturn(
        this.native.ReadBuffer(),
        'Deserializer:ReadBuffer .emmylua/Deserializer.d.lua:131 #1',
        { kind: 'VectorBuffer', classes: ['VectorBuffer'] },
      ),
    )
  }
  public ReadResourceRef(): ResourceRef {
    return ResourceRefInstance.wrap(
      checkSdkReturn(
        this.native.ReadResourceRef(),
        'Deserializer:ReadResourceRef .emmylua/Deserializer.d.lua:134 #1',
        { kind: 'ResourceRef', classes: ['ResourceRef'] },
      ),
    )
  }
  public ReadResourceRefList(): ResourceRefList {
    return ResourceRefListInstance.wrap(
      checkSdkReturn(
        this.native.ReadResourceRefList(),
        'Deserializer:ReadResourceRefList .emmylua/Deserializer.d.lua:137 #1',
        { kind: 'ResourceRefList', classes: ['ResourceRefList'] },
      ),
    )
  }
  public ReadVariant(): Variant {
    return VariantInstance.wrap(
      checkSdkReturn(
        this.native.ReadVariant(),
        'Deserializer:ReadVariant .emmylua/Deserializer.d.lua:140 #1',
        { kind: 'Variant', classes: ['Variant'] },
      ),
    )
  }
  public ReadVariantMap(): VariantMap {
    return VariantMapInstance.wrap(
      checkSdkReturn(
        this.native.ReadVariantMap(),
        'Deserializer:ReadVariantMap .emmylua/Deserializer.d.lua:150 #1',
        { kind: 'VariantMap', classes: ['VariantMap'] },
      ),
    )
  }
  public ReadVLE(): number {
    return checkSdkReturn(
      this.native.ReadVLE(),
      'Deserializer:ReadVLE .emmylua/Deserializer.d.lua:153 #1',
      { kind: 'integer' },
    )
  }
  public ReadNetID(): number {
    return checkSdkReturn(
      this.native.ReadNetID(),
      'Deserializer:ReadNetID .emmylua/Deserializer.d.lua:156 #1',
      { kind: 'integer' },
    )
  }
  public ReadLine(): string {
    return checkSdkReturn(
      this.native.ReadLine(),
      'Deserializer:ReadLine .emmylua/Deserializer.d.lua:159 #1',
      { kind: 'string' },
    )
  }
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

  public ReadVariantByType(typeValue: number): Variant {
    return VariantInstance.wrap(
      checkSdkReturn(
        this.native.ReadVariant(typeValue),
        'Deserializer:ReadVariant .emmylua/Deserializer.d.lua:144 #1',
        { kind: 'Variant', classes: ['Variant'] },
      ),
    )
  }
  public ReadVariantVector(): ReadonlyArray<VariantInstance> {
    return checkSdkReturn(
      this.native.ReadVariantVector(),
      'Deserializer:ReadVariantVector .emmylua/Deserializer.d.lua:147 #1',
      { kind: 'array', element: { kind: 'Variant', classes: ['Variant'] } },
    ).map((value) => VariantInstance.wrap(value))
  }
}
export type Deserializer = DeserializerInstance

/**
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
  public get valid(): boolean {
    return this.native.valid
  }
  public get id(): string {
    return this.native.id
  }
  public get tagName(): string {
    return this.native.tagName
  }
  public get localName(): string {
    return this.native.localName
  }
  public get parentElement(): SvgElement {
    return SvgElementInstance.wrap(this.native.parentElement)
  }
  public get transformOrigin(): Vector2 {
    return Vector2Instance.wrap(this.native.transformOrigin)
  }
  public set transformOrigin(value: Vector2) {
    this.native.transformOrigin = value.native
  }
  public get translate(): Vector2 {
    return Vector2Instance.wrap(this.native.translate)
  }
  public set translate(value: Vector2) {
    this.native.translate = value.native
  }
  public get rotate(): number {
    return this.native.rotate
  }
  public set rotate(value: number) {
    this.native.rotate = value
  }
  public get scale(): Vector2 {
    return Vector2Instance.wrap(this.native.scale)
  }
  public set scale(value: Vector2) {
    this.native.scale = value.native
  }
  public get fill(): string {
    return this.native.fill
  }
  public set fill(value: string) {
    this.native.fill = value
  }
  public get stroke(): string {
    return this.native.stroke
  }
  public set stroke(value: string) {
    this.native.stroke = value
  }
  public get color(): Color {
    return ColorInstance.wrap(this.native.color)
  }
  public set color(value: Color) {
    this.native.color = value.native
  }
  public get stopColor(): string {
    return this.native.stopColor
  }
  public set stopColor(value: string) {
    this.native.stopColor = value
  }
  public get stopOpacity(): number {
    return this.native.stopOpacity
  }
  public set stopOpacity(value: number) {
    this.native.stopOpacity = value
  }
  public get opacity(): number {
    return this.native.opacity
  }
  public set opacity(value: number) {
    this.native.opacity = value
  }
  public get display(): string {
    return this.native.display
  }
  public set display(value: string) {
    this.native.display = value
  }
  public get visibility(): string {
    return this.native.visibility
  }
  public set visibility(value: string) {
    this.native.visibility = value
  }
  public get fillOpacity(): number {
    return this.native.fillOpacity
  }
  public set fillOpacity(value: number) {
    this.native.fillOpacity = value
  }
  public get strokeOpacity(): number {
    return this.native.strokeOpacity
  }
  public set strokeOpacity(value: number) {
    this.native.strokeOpacity = value
  }
  public get strokeMiterlimit(): number {
    return this.native.strokeMiterlimit
  }
  public set strokeMiterlimit(value: number) {
    this.native.strokeMiterlimit = value
  }
  public get clipPath(): string {
    return this.native.clipPath
  }
  public set clipPath(value: string) {
    this.native.clipPath = value
  }
  public get strokeWidth(): number {
    return this.native.strokeWidth
  }
  public set strokeWidth(value: number) {
    this.native.strokeWidth = value
  }
  public get strokeDashoffset(): number {
    return this.native.strokeDashoffset
  }
  public set strokeDashoffset(value: number) {
    this.native.strokeDashoffset = value
  }
  public get strokeDasharray(): ReadonlyArray<number> {
    return this.native.strokeDasharray
  }
  public set strokeDasharray(value: ReadonlyArray<number>) {
    this.native.strokeDasharray = value
  }
  public get cubicPathPoints(): ReadonlyArray<Vector2> {
    return this.native.cubicPathPoints.map((v) => Vector2Instance.wrap(v))
  }
  public set cubicPathPoints(value: ReadonlyArray<Vector2>) {
    this.native.cubicPathPoints = value.map((v) => v.native)
  }
  public IsValid(): boolean {
    return checkSdkReturn(this.native.IsValid(), 'SvgElement:IsValid .emmylua/Svg.d.lua:46 #1', {
      kind: 'boolean',
    })
  }
  public GetId(): string {
    return checkSdkReturn(this.native.GetId(), 'SvgElement:GetId .emmylua/Svg.d.lua:50 #1', {
      kind: 'string',
    })
  }
  public GetTagName(): string {
    return checkSdkReturn(
      this.native.GetTagName(),
      'SvgElement:GetTagName .emmylua/Svg.d.lua:54 #1',
      { kind: 'string' },
    )
  }
  public GetLocalName(): string {
    return checkSdkReturn(
      this.native.GetLocalName(),
      'SvgElement:GetLocalName .emmylua/Svg.d.lua:58 #1',
      { kind: 'string' },
    )
  }
  public GetParentElement(): SvgElement {
    return SvgElementInstance.wrap(
      checkSdkReturn(
        this.native.GetParentElement(),
        'SvgElement:GetParentElement .emmylua/Svg.d.lua:62 #1',
        { kind: 'SvgElement', classes: ['SvgElement'] },
      ),
    )
  }
  public GetElementById(id: string): SvgElement {
    return SvgElementInstance.wrap(
      checkSdkReturn(
        this.native.GetElementById(id),
        'SvgElement:GetElementById .emmylua/Svg.d.lua:67 #1',
        { kind: 'SvgElement', classes: ['SvgElement'] },
      ),
    )
  }
  public SetTransformOrigin(x: number, y: number): boolean {
    return checkSdkReturn(
      this.native.SetTransformOrigin(x, y),
      'SvgElement:SetTransformOrigin .emmylua/Svg.d.lua:73 #1',
      { kind: 'boolean' },
    )
  }
  public GetTransformOrigin(): Vector2 {
    return Vector2Instance.wrap(
      checkSdkReturn(
        this.native.GetTransformOrigin(),
        'SvgElement:GetTransformOrigin .emmylua/Svg.d.lua:82 #1',
        { kind: 'Vector2', classes: ['Vector2'] },
      ),
    )
  }
  public SetTranslate(x: number, y: number): boolean {
    return checkSdkReturn(
      this.native.SetTranslate(x, y),
      'SvgElement:SetTranslate .emmylua/Svg.d.lua:88 #1',
      { kind: 'boolean' },
    )
  }
  public GetTranslate(): Vector2 {
    return Vector2Instance.wrap(
      checkSdkReturn(
        this.native.GetTranslate(),
        'SvgElement:GetTranslate .emmylua/Svg.d.lua:97 #1',
        { kind: 'Vector2', classes: ['Vector2'] },
      ),
    )
  }
  public SetRotate(degrees: number): boolean {
    return checkSdkReturn(
      this.native.SetRotate(degrees),
      'SvgElement:SetRotate .emmylua/Svg.d.lua:102 #1',
      { kind: 'boolean' },
    )
  }
  public GetRotate(): number {
    return checkSdkReturn(
      this.native.GetRotate(),
      'SvgElement:GetRotate .emmylua/Svg.d.lua:106 #1',
      { kind: 'number' },
    )
  }
  public SetScale(x: number, y: number): boolean {
    return checkSdkReturn(
      this.native.SetScale(x, y),
      'SvgElement:SetScale .emmylua/Svg.d.lua:112 #1',
      { kind: 'boolean' },
    )
  }
  public GetScale(): Vector2 {
    return Vector2Instance.wrap(
      checkSdkReturn(this.native.GetScale(), 'SvgElement:GetScale .emmylua/Svg.d.lua:121 #1', {
        kind: 'Vector2',
        classes: ['Vector2'],
      }),
    )
  }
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
  public ClearTransformOverride(): boolean {
    return checkSdkReturn(
      this.native.ClearTransformOverride(),
      'SvgElement:ClearTransformOverride .emmylua/Svg.d.lua:135 #1',
      { kind: 'boolean' },
    )
  }
  public SetFill(color: Color): boolean {
    return checkSdkReturn(
      this.native.SetFill(color.native),
      'SvgElement:SetFill .emmylua/Svg.d.lua:140 #1',
      { kind: 'boolean' },
    )
  }
  public GetFill(): string {
    return checkSdkReturn(this.native.GetFill(), 'SvgElement:GetFill .emmylua/Svg.d.lua:150 #1', {
      kind: 'string',
    })
  }
  public SetStroke(color: Color): boolean {
    return checkSdkReturn(
      this.native.SetStroke(color.native),
      'SvgElement:SetStroke .emmylua/Svg.d.lua:155 #1',
      { kind: 'boolean' },
    )
  }
  public GetStroke(): string {
    return checkSdkReturn(
      this.native.GetStroke(),
      'SvgElement:GetStroke .emmylua/Svg.d.lua:164 #1',
      { kind: 'string' },
    )
  }
  public SetColor(color: Color): boolean {
    return checkSdkReturn(
      this.native.SetColor(color.native),
      'SvgElement:SetColor .emmylua/Svg.d.lua:169 #1',
      { kind: 'boolean' },
    )
  }
  public GetColor(): Color {
    return ColorInstance.wrap(
      checkSdkReturn(this.native.GetColor(), 'SvgElement:GetColor .emmylua/Svg.d.lua:178 #1', {
        kind: 'Color',
        classes: ['Color'],
      }),
    )
  }
  public SetStopColor(color: Color): boolean {
    return checkSdkReturn(
      this.native.SetStopColor(color.native),
      'SvgElement:SetStopColor .emmylua/Svg.d.lua:183 #1',
      { kind: 'boolean' },
    )
  }
  public GetStopColor(): string {
    return checkSdkReturn(
      this.native.GetStopColor(),
      'SvgElement:GetStopColor .emmylua/Svg.d.lua:192 #1',
      { kind: 'string' },
    )
  }
  public SetStopOpacity(value: number): boolean {
    return checkSdkReturn(
      this.native.SetStopOpacity(value),
      'SvgElement:SetStopOpacity .emmylua/Svg.d.lua:197 #1',
      { kind: 'boolean' },
    )
  }
  public GetStopOpacity(): number {
    return checkSdkReturn(
      this.native.GetStopOpacity(),
      'SvgElement:GetStopOpacity .emmylua/Svg.d.lua:201 #1',
      { kind: 'number' },
    )
  }
  public ClearFillOverride(): boolean {
    return checkSdkReturn(
      this.native.ClearFillOverride(),
      'SvgElement:ClearFillOverride .emmylua/Svg.d.lua:215 #1',
      { kind: 'boolean' },
    )
  }
  public SetOpacity(opacity: number): boolean {
    return checkSdkReturn(
      this.native.SetOpacity(opacity),
      'SvgElement:SetOpacity .emmylua/Svg.d.lua:220 #1',
      { kind: 'boolean' },
    )
  }
  public GetOpacity(): number {
    return checkSdkReturn(
      this.native.GetOpacity(),
      'SvgElement:GetOpacity .emmylua/Svg.d.lua:224 #1',
      { kind: 'number' },
    )
  }
  public SetDisplay(display: string): boolean {
    return checkSdkReturn(
      this.native.SetDisplay(display),
      'SvgElement:SetDisplay .emmylua/Svg.d.lua:229 #1',
      { kind: 'boolean' },
    )
  }
  public GetDisplay(): string {
    return checkSdkReturn(
      this.native.GetDisplay(),
      'SvgElement:GetDisplay .emmylua/Svg.d.lua:233 #1',
      { kind: 'string' },
    )
  }
  public GetVisibility(): string {
    return checkSdkReturn(
      this.native.GetVisibility(),
      'SvgElement:GetVisibility .emmylua/Svg.d.lua:237 #1',
      { kind: 'string' },
    )
  }
  public SetVisibility(visibility: string): boolean {
    return checkSdkReturn(
      this.native.SetVisibility(visibility),
      'SvgElement:SetVisibility .emmylua/Svg.d.lua:242 #1',
      { kind: 'boolean' },
    )
  }
  public SetFillOpacity(value: number): boolean {
    return checkSdkReturn(
      this.native.SetFillOpacity(value),
      'SvgElement:SetFillOpacity .emmylua/Svg.d.lua:308 #1',
      { kind: 'boolean' },
    )
  }
  public GetFillOpacity(): number {
    return checkSdkReturn(
      this.native.GetFillOpacity(),
      'SvgElement:GetFillOpacity .emmylua/Svg.d.lua:312 #1',
      { kind: 'number' },
    )
  }
  public SetStrokeOpacity(value: number): boolean {
    return checkSdkReturn(
      this.native.SetStrokeOpacity(value),
      'SvgElement:SetStrokeOpacity .emmylua/Svg.d.lua:318 #1',
      { kind: 'boolean' },
    )
  }
  public GetStrokeOpacity(): number {
    return checkSdkReturn(
      this.native.GetStrokeOpacity(),
      'SvgElement:GetStrokeOpacity .emmylua/Svg.d.lua:322 #1',
      { kind: 'number' },
    )
  }
  public SetStrokeMiterlimit(value: number): boolean {
    return checkSdkReturn(
      this.native.SetStrokeMiterlimit(value),
      'SvgElement:SetStrokeMiterlimit .emmylua/Svg.d.lua:328 #1',
      { kind: 'boolean' },
    )
  }
  public GetStrokeMiterlimit(): number {
    return checkSdkReturn(
      this.native.GetStrokeMiterlimit(),
      'SvgElement:GetStrokeMiterlimit .emmylua/Svg.d.lua:332 #1',
      { kind: 'number' },
    )
  }
  public SetClipPath(value: string): boolean {
    return checkSdkReturn(
      this.native.SetClipPath(value),
      'SvgElement:SetClipPath .emmylua/Svg.d.lua:338 #1',
      { kind: 'boolean' },
    )
  }
  public GetClipPath(): string {
    return checkSdkReturn(
      this.native.GetClipPath(),
      'SvgElement:GetClipPath .emmylua/Svg.d.lua:342 #1',
      { kind: 'string' },
    )
  }
  public SetStrokeWidth(value: string): boolean {
    return checkSdkReturn(
      this.native.SetStrokeWidth(value),
      'SvgElement:SetStrokeWidth .emmylua/Svg.d.lua:348 #1',
      { kind: 'boolean' },
    )
  }
  public GetStrokeWidth(): number {
    return checkSdkReturn(
      this.native.GetStrokeWidth(),
      'SvgElement:GetStrokeWidth .emmylua/Svg.d.lua:357 #1',
      { kind: 'number' },
    )
  }
  public SetStrokeDashoffset(value: string): boolean {
    return checkSdkReturn(
      this.native.SetStrokeDashoffset(value),
      'SvgElement:SetStrokeDashoffset .emmylua/Svg.d.lua:362 #1',
      { kind: 'boolean' },
    )
  }
  public GetStrokeDashoffset(): number {
    return checkSdkReturn(
      this.native.GetStrokeDashoffset(),
      'SvgElement:GetStrokeDashoffset .emmylua/Svg.d.lua:371 #1',
      { kind: 'number' },
    )
  }
  public SetStrokeDasharray(value: string): boolean {
    return checkSdkReturn(
      this.native.SetStrokeDasharray(value),
      'SvgElement:SetStrokeDasharray .emmylua/Svg.d.lua:377 #1',
      { kind: 'boolean' },
    )
  }
  public GetStrokeDasharray(): ReadonlyArray<number> {
    return checkSdkReturn(
      this.native.GetStrokeDasharray(),
      'SvgElement:GetStrokeDasharray .emmylua/Svg.d.lua:387 #1',
      { kind: 'array', element: { kind: 'number' } },
    )
  }
  public SetLine(x1: number, y1: number, x2: number, y2: number): boolean {
    return checkSdkReturn(
      this.native.SetLine(x1, y1, x2, y2),
      'SvgElement:SetLine .emmylua/Svg.d.lua:411 #1',
      { kind: 'boolean' },
    )
  }
  public GetCubicPathPoints(): ReadonlyArray<Vector2> {
    return checkSdkReturn(
      this.native.GetCubicPathPoints(),
      'SvgElement:GetCubicPathPoints .emmylua/Svg.d.lua:415 #1',
      { kind: 'array', element: { kind: 'Vector2', classes: ['Vector2'] } },
    ).map((v) => Vector2Instance.wrap(v))
  }
  public SetCubicPathPoints(points: ReadonlyArray<Vector2>): boolean {
    return checkSdkReturn(
      this.native.SetCubicPathPoints(points.map((v) => v.native)),
      'SvgElement:SetCubicPathPoints .emmylua/Svg.d.lua:420 #1',
      { kind: 'boolean' },
    )
  }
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
  public SetScaleByVector2(scale: Vector2): boolean {
    return checkSdkReturn(
      this.native.SetScale(scale.native),
      'SvgElement:SetScale .emmylua/Svg.d.lua:117 #1',
      { kind: 'boolean' },
    )
  }
  public get colorInterpolation(): 'sRGB' | 'linearRGB' | 'auto' | '' {
    return this.native.colorInterpolation
  }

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

  public get strokeLinecap(): 'butt' | 'round' | 'square' | '' {
    return this.native.strokeLinecap
  }

  public get strokeLinejoin(): 'miter' | 'round' | 'bevel' | '' {
    return this.native.strokeLinejoin
  }

  public get fillRule(): 'nonzero' | 'evenodd' | '' {
    return this.native.fillRule
  }

  public get clipRule(): 'nonzero' | 'evenodd' | '' {
    return this.native.clipRule
  }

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

  public get overflow(): 'visible' | 'hidden' | 'scroll' | 'auto' | '' {
    return this.native.overflow
  }

  public SetTransformOriginVector(origin: Vector2): boolean {
    return checkSdkReturn(
      this.native.SetTransformOrigin(origin.native),
      'SvgElement:SetTransformOrigin .emmylua/Svg.d.lua:78 #1',
      { kind: 'boolean' },
    )
  }

  public SetTranslateVector(translate: Vector2): boolean {
    return checkSdkReturn(
      this.native.SetTranslate(translate.native),
      'SvgElement:SetTranslate .emmylua/Svg.d.lua:93 #1',
      { kind: 'boolean' },
    )
  }

  public SetFillText(value: string): boolean {
    return checkSdkReturn(
      this.native.SetFill(value),
      'SvgElement:SetFill .emmylua/Svg.d.lua:146 #1',
      { kind: 'boolean' },
    )
  }

  public SetStrokeText(value: string): boolean {
    return checkSdkReturn(
      this.native.SetStroke(value),
      'SvgElement:SetStroke .emmylua/Svg.d.lua:160 #1',
      { kind: 'boolean' },
    )
  }

  public SetColorText(value: string): boolean {
    return checkSdkReturn(
      this.native.SetColor(value),
      'SvgElement:SetColor .emmylua/Svg.d.lua:174 #1',
      { kind: 'boolean' },
    )
  }

  public SetStopColorText(value: string): boolean {
    return checkSdkReturn(
      this.native.SetStopColor(value),
      'SvgElement:SetStopColor .emmylua/Svg.d.lua:188 #1',
      { kind: 'boolean' },
    )
  }

  public SetColorInterpolation(value: 'sRGB' | 'linearRGB' | 'auto'): boolean {
    return checkSdkReturn(
      this.native.SetColorInterpolation(value),
      'SvgElement:SetColorInterpolation .emmylua/Svg.d.lua:207 #1',
      { kind: 'boolean' },
    )
  }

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

  public SetStrokeLinecap(value: 'butt' | 'round' | 'square'): boolean {
    return checkSdkReturn(
      this.native.SetStrokeLinecap(value),
      'SvgElement:SetStrokeLinecap .emmylua/Svg.d.lua:258 #1',
      { kind: 'boolean' },
    )
  }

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

  public SetStrokeLinejoin(value: 'miter' | 'round' | 'bevel'): boolean {
    return checkSdkReturn(
      this.native.SetStrokeLinejoin(value),
      'SvgElement:SetStrokeLinejoin .emmylua/Svg.d.lua:268 #1',
      { kind: 'boolean' },
    )
  }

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

  public SetFillRule(value: 'nonzero' | 'evenodd'): boolean {
    return checkSdkReturn(
      this.native.SetFillRule(value),
      'SvgElement:SetFillRule .emmylua/Svg.d.lua:278 #1',
      { kind: 'boolean' },
    )
  }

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

  public SetClipRule(value: 'nonzero' | 'evenodd'): boolean {
    return checkSdkReturn(
      this.native.SetClipRule(value),
      'SvgElement:SetClipRule .emmylua/Svg.d.lua:288 #1',
      { kind: 'boolean' },
    )
  }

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

  public SetStrokeDasharrayByValues(values: ReadonlyArray<number>): boolean {
    return checkSdkReturn(
      this.native.SetStrokeDasharray(values),
      'SvgElement:SetStrokeDasharray .emmylua/Svg.d.lua:383 #1',
      { kind: 'boolean' },
    )
  }

  public SetOverflow(value: 'visible' | 'hidden' | 'scroll' | 'auto'): boolean {
    return checkSdkReturn(
      this.native.SetOverflow(value),
      'SvgElement:SetOverflow .emmylua/Svg.d.lua:393 #1',
      { kind: 'boolean' },
    )
  }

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
  public SetStrokeWidthNumber(value: number): boolean {
    return checkSdkReturn(
      this.native.SetStrokeWidth(value),
      'SvgElement:SetStrokeWidth .emmylua/Svg.d.lua:353 #1',
      { kind: 'boolean' },
    )
  }

  public SetStrokeDashoffsetNumber(value: number): boolean {
    return checkSdkReturn(
      this.native.SetStrokeDashoffset(value),
      'SvgElement:SetStrokeDashoffset .emmylua/Svg.d.lua:367 #1',
      { kind: 'boolean' },
    )
  }
}
export type SvgElement = SvgElementInstance

/**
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
  public get currentTime(): number {
    return this.native.currentTime
  }
  public set currentTime(value: number) {
    this.native.currentTime = value
  }
  public get playbackRate(): number {
    return this.native.playbackRate
  }
  public set playbackRate(value: number) {
    this.native.playbackRate = value
  }
  public get animationsPaused(): boolean {
    return this.native.animationsPaused
  }
  public get loaded(): boolean {
    return this.native.loaded
  }
  public get error(): string {
    return this.native.error
  }
  public get width(): number {
    return this.native.width
  }
  public get height(): number {
    return this.native.height
  }
  public Load(path: string): boolean {
    return checkSdkReturn(this.native.Load(path), 'SvgInstance:Load .emmylua/Svg.d.lua:446 #1', {
      kind: 'boolean',
    })
  }
  public Unload(): void {
    const [result] = this.native.Unload()
    checkSdkReturn(result, 'SvgInstance:Unload .emmylua/Svg.d.lua:450 #1', {
      kind: 'nil',
    })
  }
  public Update(dt: number): void {
    const [result] = this.native.Update(dt)
    checkSdkReturn(result, 'SvgInstance:Update .emmylua/Svg.d.lua:455 #1', {
      kind: 'nil',
    })
  }
  public SetCurrentTime(seconds: number): boolean {
    return checkSdkReturn(
      this.native.SetCurrentTime(seconds),
      'SvgInstance:SetCurrentTime .emmylua/Svg.d.lua:460 #1',
      { kind: 'boolean' },
    )
  }
  public UnpauseAnimations(): void {
    const [result] = this.native.UnpauseAnimations()
    checkSdkReturn(result, 'SvgInstance:UnpauseAnimations .emmylua/Svg.d.lua:464 #1', {
      kind: 'nil',
    })
  }
  public PauseAnimations(): void {
    const [result] = this.native.PauseAnimations()
    checkSdkReturn(result, 'SvgInstance:PauseAnimations .emmylua/Svg.d.lua:468 #1', { kind: 'nil' })
  }
  public SetPlaybackRate(speed: number): boolean {
    return checkSdkReturn(
      this.native.SetPlaybackRate(speed),
      'SvgInstance:SetPlaybackRate .emmylua/Svg.d.lua:473 #1',
      { kind: 'boolean' },
    )
  }
  public GetPlaybackRate(): number {
    return checkSdkReturn(
      this.native.GetPlaybackRate(),
      'SvgInstance:GetPlaybackRate .emmylua/Svg.d.lua:477 #1',
      { kind: 'number' },
    )
  }
  public GetCurrentTime(): number {
    return checkSdkReturn(
      this.native.GetCurrentTime(),
      'SvgInstance:GetCurrentTime .emmylua/Svg.d.lua:481 #1',
      { kind: 'number' },
    )
  }
  public AnimationsPaused(): boolean {
    return checkSdkReturn(
      this.native.AnimationsPaused(),
      'SvgInstance:AnimationsPaused .emmylua/Svg.d.lua:485 #1',
      { kind: 'boolean' },
    )
  }
  public IsLoaded(): boolean {
    return checkSdkReturn(
      this.native.IsLoaded(),
      'SvgInstance:IsLoaded .emmylua/Svg.d.lua:489 #1',
      { kind: 'boolean' },
    )
  }
  public GetError(): string {
    return checkSdkReturn(
      this.native.GetError(),
      'SvgInstance:GetError .emmylua/Svg.d.lua:493 #1',
      { kind: 'string' },
    )
  }
  public GetWidth(): number {
    return checkSdkReturn(
      this.native.GetWidth(),
      'SvgInstance:GetWidth .emmylua/Svg.d.lua:497 #1',
      { kind: 'number' },
    )
  }
  public GetHeight(): number {
    return checkSdkReturn(
      this.native.GetHeight(),
      'SvgInstance:GetHeight .emmylua/Svg.d.lua:501 #1',
      { kind: 'number' },
    )
  }
  public GetElementById(id: string): SvgElement {
    return SvgElementInstance.wrap(
      checkSdkReturn(
        this.native.GetElementById(id),
        'SvgInstance:GetElementById .emmylua/Svg.d.lua:506 #1',
        { kind: 'SvgElement', classes: ['SvgElement'] },
      ),
    )
  }
  public ElementFromPoint(x: number, y: number, ...options: [tolerance?: number]): SvgElement {
    return SvgElementInstance.wrap(
      checkSdkReturn(
        this.native.ElementFromPoint(x, y, ...options),
        'SvgInstance:ElementFromPoint .emmylua/Svg.d.lua:517 #1',
        { kind: 'SvgElement', classes: ['SvgElement'] },
      ),
    )
  }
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
export type SvgInstance = SvgInstanceInstance

/**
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
  public get name(): string {
    return this.native.name
  }
  public get parentIndex(): number {
    return this.native.parentIndex
  }
  public get initialPosition(): Vector3 {
    return Vector3Instance.wrap(this.native.initialPosition)
  }
  public get initialRotation(): Quaternion {
    return QuaternionInstance.wrap(this.native.initialRotation)
  }
  public get initialScale(): Vector3 {
    return Vector3Instance.wrap(this.native.initialScale)
  }
  public get offsetMatrix(): Matrix3x4 {
    return Matrix3x4Instance.wrap(this.native.offsetMatrix)
  }
  public get animated(): boolean {
    return this.native.animated
  }
  public get collisionMask(): number {
    return this.native.collisionMask
  }
  public get radius(): number {
    return this.native.radius
  }
  public get boundingBox(): BoundingBox {
    return BoundingBoxInstance.wrap(this.native.boundingBox)
  }
  public GetFinalWorldTransform(): Matrix3x4 {
    return Matrix3x4Instance.wrap(
      checkSdkReturn(
        this.native.GetFinalWorldTransform(),
        'Bone:GetFinalWorldTransform .emmylua/Skeleton.d.lua:24 #1',
        { kind: 'Matrix3x4', classes: ['Matrix3x4'] },
      ),
    )
  }
  public static new(): Bone {
    return BoneInstance.wrap(
      checkSdkReturn(Raw.Bone.new(), 'Bone.new .emmylua/Skeleton.d.lua:21 #1', {
        kind: 'Bone',
        classes: ['Bone'],
      }),
    )
  }
  public get nameHash(): StringHash {
    const hash = this.native.nameHash
    return typeof hash === 'string' ? StringHash(hash) : StringHashInstance.wrap(hash)
  }
}
export type Bone = BoneInstance
export function Bone(): Bone {
  return BoneInstance.wrap(
    checkSdkReturn(Raw.Bone(), 'Bone .emmylua/Skeleton.d.lua:6 #1', {
      kind: 'Bone',
      classes: ['Bone'],
    }),
  )
}

/**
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
  public get numBones(): number {
    return this.native.numBones
  }
  public get rootBone(): Bone {
    return BoneInstance.wrap(this.native.rootBone)
  }
  public GetNumBones(): number {
    return checkSdkReturn(
      this.native.GetNumBones(),
      'Skeleton:GetNumBones .emmylua/Skeleton.d.lua:46 #1',
      { kind: 'integer' },
    )
  }
  public GetRootBone(): Bone {
    return BoneInstance.wrap(
      checkSdkReturn(
        this.native.GetRootBone(),
        'Skeleton:GetRootBone .emmylua/Skeleton.d.lua:49 #1',
        { kind: 'Bone', classes: ['Bone'] },
      ),
    )
  }
  public GetBone(name: string): Bone {
    return BoneInstance.wrap(
      checkSdkReturn(this.native.GetBone(name), 'Skeleton:GetBone .emmylua/Skeleton.d.lua:53 #1', {
        kind: 'Bone',
        classes: ['Bone'],
      }),
    )
  }
  public GetBoneIndex(boneName: string): number {
    return checkSdkReturn(
      this.native.GetBoneIndex(boneName),
      'Skeleton:GetBoneIndex .emmylua/Skeleton.d.lua:61 #1',
      { kind: 'integer' },
    )
  }
  public GetBoneParent(bone: Bone): Bone {
    return BoneInstance.wrap(
      checkSdkReturn(
        this.native.GetBoneParent(bone.native),
        'Skeleton:GetBoneParent .emmylua/Skeleton.d.lua:69 #1',
        { kind: 'Bone', classes: ['Bone'] },
      ),
    )
  }
  public static new(): Skeleton {
    return SkeletonInstance.wrap(
      checkSdkReturn(Raw.Skeleton.new(), 'Skeleton.new .emmylua/Skeleton.d.lua:34 #1', {
        kind: 'Skeleton',
        classes: ['Skeleton'],
      }),
    )
  }
  public GetBoneByIndex(index: number): Bone {
    return BoneInstance.wrap(
      checkSdkReturn(this.native.GetBone(index), 'Skeleton:GetBone .emmylua/Skeleton.d.lua:57 #1', {
        kind: 'Bone',
        classes: ['Bone'],
      }),
    )
  }
  public GetBoneIndexByBone(bone: Bone): number {
    return checkSdkReturn(
      this.native.GetBoneIndex(bone.native),
      'Skeleton:GetBoneIndex .emmylua/Skeleton.d.lua:65 #1',
      { kind: 'integer' },
    )
  }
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
export type Skeleton = SkeletonInstance
export function Skeleton(): Skeleton {
  return SkeletonInstance.wrap(
    checkSdkReturn(Raw.Skeleton(), 'Skeleton .emmylua/Skeleton.d.lua:29 #1', {
      kind: 'Skeleton',
      classes: ['Skeleton'],
    }),
  )
}

/**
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
  public get interpolationMode(): number {
    return this.native.interpolationMode
  }
  public GetPoint(f: number): Variant {
    return VariantInstance.wrap(
      checkSdkReturn(this.native.GetPoint(f), 'Spline:GetPoint .emmylua/Spline.d.lua:33 #1', {
        kind: 'Variant',
        classes: ['Variant'],
      }),
    )
  }
  public GetKnot(index: number): Variant {
    return VariantInstance.wrap(
      checkSdkReturn(this.native.GetKnot(index), 'Spline:GetKnot .emmylua/Spline.d.lua:37 #1', {
        kind: 'Variant',
        classes: ['Variant'],
      }),
    )
  }
  public RemoveKnot(): void {
    const [result] = this.native.RemoveKnot()
    checkSdkReturn(result, 'Spline:RemoveKnot .emmylua/Spline.d.lua:54 #1', {
      kind: 'nil',
    })
  }
  public Clear(): void {
    const [result] = this.native.Clear()
    checkSdkReturn(result, 'Spline:Clear .emmylua/Spline.d.lua:61 #1', { kind: 'nil' })
  }

  public static new(...args: [mode: number]): Spline
  public static new(...args: [rhs: Spline]): Spline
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
  public SetKnot(knot: Variant, param1: number): void {
    const [result] = this.native.SetKnot(knot.native, param1)
    checkSdkReturn(result, 'Spline:SetKnot .emmylua/Spline.d.lua:42 #1', { kind: 'nil' })
  }

  public AddKnot(knot: Variant): void {
    const [result] = this.native.AddKnot(knot.native)
    checkSdkReturn(result, 'Spline:AddKnot .emmylua/Spline.d.lua:46 #1', {
      kind: 'nil',
    })
  }

  public AddKnotByIndex(knot: Variant, index: number): void {
    const [result] = this.native.AddKnot(knot.native, index)
    checkSdkReturn(result, 'Spline:AddKnot .emmylua/Spline.d.lua:51 #1', { kind: 'nil' })
  }

  public RemoveKnotByIndex(index: number): void {
    const [result] = this.native.RemoveKnot(index)
    checkSdkReturn(result, 'Spline:RemoveKnot .emmylua/Spline.d.lua:58 #1', {
      kind: 'nil',
    })
  }
}
export type Spline = SplineInstance

export function Spline(...args: [mode: number]): Spline
export function Spline(...args: [rhs: Spline]): Spline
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

export function SetGlobalVar(key: string, value: Variant): void {
  const [result] = Raw.SetGlobalVar(key, value.native satisfies Raw.VariantGeneric)
  checkSdkReturn(result, 'SetGlobalVar .emmylua/LuaScript.d.lua:590 #1', { kind: 'nil' })
}
export function GetGlobalVar(key: string): Variant {
  return VariantInstance.wrap(
    checkSdkReturn(Raw.GetGlobalVar(key), 'GetGlobalVar .emmylua/LuaScript.d.lua:594 #1', {
      kind: 'Variant',
      classes: ['Variant'],
    }),
  )
}
export function GetGlobalVars(): VariantMap {
  return VariantMapInstance.wrap(
    checkSdkReturn(Raw.GetGlobalVars(), 'GetGlobalVars .emmylua/LuaScript.d.lua:597 #1', {
      kind: 'VariantMap',
      classes: ['VariantMap'],
    }),
  )
}

/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class AudioLevel {
  /** @internal */
  public readonly native: number | Raw.AudioBuffer
  private constructor(value: number | Raw.AudioBuffer) {
    this.native = value
  }
  public static constant(value: number): AudioLevel {
    return new AudioLevel(value)
  }
  public static samples(value: AudioBuffer): AudioLevel {
    return new AudioLevel(value.native)
  }
}

/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class GrainOptions {
  /** @internal */
  public readonly native: NonNullable<Parameters<Raw.AudioBuffer['AddGrains']>[2]> = {}
  public setFrom(value: number): this {
    this.native.from = value
    return this
  }
  public setTo(value: number): this {
    this.native.to = value
    return this
  }
  public setFall(value: number): this {
    this.native.fall = value
    return this
  }
  public setMinLength(value: number): this {
    this.native.minLength = value
    return this
  }
  public setMaxLength(value: number): this {
    this.native.maxLength = value
    return this
  }
  public setMinGain(value: number): this {
    this.native.minGain = value
    return this
  }
  public setMaxGain(value: number): this {
    this.native.maxGain = value
    return this
  }
  public setGainCurve(value: number): this {
    this.native.gainCurve = value
    return this
  }
  public setGainDecay(value: number): this {
    this.native.gainDecay = value
    return this
  }
  public setDecay(value: number): this {
    this.native.decay = value
    return this
  }
  public setWrap(value: boolean): this {
    this.native.wrap = value
    return this
  }
}

/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class FilterOptions {
  /** @internal */
  public readonly native: NonNullable<Parameters<Raw.AudioBuffer['Biquad']>[3]> = {}
  public setInterval(value: number): this {
    this.native.interval = value
    return this
  }
  public setPasses(value: number): this {
    this.native.passes = value
    return this
  }
}

/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class PoleOptions {
  /** @internal */
  public readonly native: NonNullable<Parameters<Raw.AudioBuffer['OnePole']>[1]> = {}
  public setInterval(value: number): this {
    this.native.interval = value
    return this
  }
  public setInitial(value: number): this {
    this.native.initial = value
    return this
  }
}

/**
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
export function NamedResourceRefByHash(type: StringHash, name: string): ResourceRef {
  return ResourceRefInstance.wrap(
    checkSdkReturn(Raw.ResourceRef(type.native, name), 'ResourceRef .emmylua/Variant.d.lua:73 #1', {
      kind: 'ResourceRef',
      classes: ['ResourceRef'],
    }),
  )
}

/**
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
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class BoneDefinition {
  /** @internal */
  public readonly native: Parameters<Raw.Skeleton['FromBones']>[0][number]
  public constructor(name: string) {
    this.native = { name }
  }
  public parent(name: string): this {
    this.native.parent = name
    return this
  }
  public position(value: Vector3): this {
    this.native.position = value.native
    return this
  }
  public rotation(value: Quaternion): this {
    this.native.rotation = value.native
    return this
  }
  public scale(value: Vector3): this {
    this.native.scale = value.native
    return this
  }
}
