import {
  BoundingBox,
  Color,
  IntRect,
  IntVector2,
  IntVector3,
  Matrix3,
  Matrix3x4,
  Matrix4,
  Quaternion,
  Rect,
  StringHash,
  Vector2,
  Vector3,
  Vector4,
  type RandomGenerator,
} from './math.js'

import * as Raw from 'maker/internal'
import { SdkReturn } from './checkSdkReturn.js'
import { Option } from 'static-oop-for-aot'

/**
 * 由引擎按引用计数管理生命周期的对象。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class RefCounted {
  declare private readonly __RefCounted: never
  /** @internal */
  public readonly native: Raw.RefCounted
  private constructor(value: Raw.RefCounted) {
    this.native = value
  }
  /** @internal */
  public static wrap(value: Raw.RefCounted): RefCounted {
    return new RefCounted(value)
  }
  /**
   * Manually delete the C++ object (tolua++ method)
   * This is needed for objects returned from functions that transfer ownership to Lua
   */
  public delete(): void {
    this.native.delete()
  }
}

/**
 * 支持事件收发和类型查询的引擎对象。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class EngineObject {
  declare private readonly __EngineObject: never
  /** 通过父类读取同一引擎对象的继承成员。 */
  public get base(): RefCounted {
    return RefCounted.wrap(this.native)
  }
  /** @internal */
  public readonly native: Raw.Object
  private constructor(value: Raw.Object) {
    this.native = value
  }
  /** @internal */
  public static wrap(value: Raw.Object): EngineObject {
    return new EngineObject(value)
  }
  /** The EngineObject type name. */
  public get typeName(): string {
    return this.native.typeName
  }
  /** The EngineObject category. */
  public get category(): string {
    return this.native.category
  }
  /** 返回引擎注册的类型名称。 */
  public GetTypeName(): string {
    return EngineObject.objectTypeName(this.native)
  }
  /** @internal */
  public static objectTypeName(value: Raw.Object): string {
    return SdkReturn.check(value.GetTypeName(), 'Object:GetTypeName .emmylua/Object.d.lua:14 #1', {
      kind: 'string',
    })
  }
  /** Return EngineObject category. */
  public GetCategory(): string {
    return SdkReturn.check(
      this.native.GetCategory(),
      'Object:GetCategory .emmylua/Object.d.lua:17 #1',
      { kind: 'string' },
    )
  }
  /** Set EngineObject block events. */
  public SetBlockEvents(block: boolean): void {
    const [result] = this.native.SetBlockEvents(block)
    SdkReturn.check(result, 'Object:SetBlockEvents .emmylua/Object.d.lua:21 #1', { kind: 'nil' })
  }
  /** Return EngineObject block events. */
  public GetBlockEvents(): boolean {
    return SdkReturn.check(
      this.native.GetBlockEvents(),
      'Object:GetBlockEvents .emmylua/Object.d.lua:24 #1',
      { kind: 'boolean' },
    )
  }
  /** 释放当前对象持有的资源。 */
  public Dispose(): void {
    const [result] = this.native.Dispose()
    SdkReturn.check(result, 'Object:Dispose .emmylua/Object.d.lua:27 #1', {
      kind: 'nil',
    })
  }
  /** Check for subscribed to event on EngineObject. */
  public HasSubscribedToEvent(eventName: string): boolean {
    return SdkReturn.check(
      this.native.HasSubscribedToEvent(eventName),
      'Object:HasSubscribedToEvent .emmylua/Object.d.lua:36 #1',
      { kind: 'boolean' },
    )
  }
  /** The EngineObject type. */
  public get type(): StringHash {
    return StringHash.read(this.native.type)
  }

  /** 返回当前值的类型标识。 */
  public GetType(): StringHash {
    return StringHash.read(
      SdkReturn.check(this.native.GetType(), 'Object:GetType .emmylua/Object.d.lua:11 #1', {
        kind: 'union',
        alternatives: [{ kind: 'StringHash', classes: ['StringHash'] }, { kind: 'string' }],
      }),
    )
  }

  /** Check for subscribed to event from on EngineObject. */
  public HasSubscribedToEventFrom(sender: EngineObject, eventName: string): boolean {
    return SdkReturn.check(
      this.native.HasSubscribedToEvent(sender.native, eventName),
      'Object:HasSubscribedToEvent .emmylua/Object.d.lua:41 #1',
      { kind: 'boolean' },
    )
  }

  /** Send EngineObject event. */
  public SendEvent(name: string, data?: VariantMap): void {
    const [result] = this.native.SendEvent(name, data?.native)
    SdkReturn.check(result, 'Object:SendEvent .emmylua/Object.d.lua:32 #1', { kind: 'nil' })
  }
}

/**
 * Serializable，继承自 Object。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class Serializable {
  declare private readonly __Serializable: never
  /** 通过父类读取同一引擎对象的继承成员。 */
  public get base(): EngineObject {
    return EngineObject.wrap(this.native)
  }
  /** @internal */
  public readonly native: Raw.Serializable
  private constructor(value: Raw.Serializable) {
    this.native = value
  }
  /** @internal */
  public static wrap(value: Raw.Serializable): Serializable {
    return new Serializable(value)
  }
  /** 是否为临时对象。 */
  public get temporary(): boolean {
    return this.native.temporary
  }
  /** 设置是否为临时对象。 */
  public set temporary(value: boolean) {
    this.native.temporary = value
  }
  /** 设置对象的临时标记，临时对象不随场景保存。 */
  public SetTemporary(enable: boolean): void {
    const [result] = this.native.SetTemporary(enable)
    SdkReturn.check(result, 'Serializable:SetTemporary .emmylua/Serializable.d.lua:10 #1', {
      kind: 'nil',
    })
  }
  /** 检查对象是否被标记为临时对象。 */
  public IsTemporary(): boolean {
    return SdkReturn.check(
      this.native.IsTemporary(),
      'Serializable:IsTemporary .emmylua/Serializable.d.lua:13 #1',
      { kind: 'boolean' },
    )
  }
  /** Set Serializable intercept network update. */
  public SetInterceptNetworkUpdate(attributeName: string, enable: boolean): void {
    const [result] = this.native.SetInterceptNetworkUpdate(attributeName, enable)
    SdkReturn.check(
      result,
      'Serializable:SetInterceptNetworkUpdate .emmylua/Serializable.d.lua:18 #1',
      { kind: 'nil' },
    )
  }
  /** Return Serializable intercept network update. */
  public GetInterceptNetworkUpdate(attributeName: string): boolean {
    return SdkReturn.check(
      this.native.GetInterceptNetworkUpdate(attributeName),
      'Serializable:GetInterceptNetworkUpdate .emmylua/Serializable.d.lua:22 #1',
      { kind: 'boolean' },
    )
  }
  /** 将已写入的属性应用到对象。 */
  public ApplyAttributes(): void {
    const [result] = this.native.ApplyAttributes()
    SdkReturn.check(result, 'Serializable:ApplyAttributes .emmylua/Serializable.d.lua:25 #1', {
      kind: 'nil',
    })
  }
  /** 读取指定属性的当前值。 */
  public GetAttribute(index: number): Variant {
    return Variant.wrap(
      SdkReturn.check(
        this.native.GetAttribute(index),
        'Serializable:GetAttribute .emmylua/Serializable.d.lua:43 #1',
        { kind: 'Variant', classes: ['Variant'] },
      ),
    )
  }
  /** 返回指定属性的默认值。 */
  public GetAttributeDefault(index: number): Variant {
    return Variant.wrap(
      SdkReturn.check(
        this.native.GetAttributeDefault(index),
        'Serializable:GetAttributeDefault .emmylua/Serializable.d.lua:51 #1',
        { kind: 'Variant', classes: ['Variant'] },
      ),
    )
  }
  /** Return Serializable number of attributes. */
  public GetNumAttributes(): number {
    return SdkReturn.check(
      this.native.GetNumAttributes(),
      'Serializable:GetNumAttributes .emmylua/Serializable.d.lua:58 #1',
      { kind: 'integer' },
    )
  }

  /** 写入指定属性的值。 */
  public SetAttribute(index: number, value: Variant): boolean {
    return SdkReturn.check(
      this.native.SetAttribute(index, value.native),
      'Serializable:SetAttribute .emmylua/Serializable.d.lua:34 #1',
      { kind: 'boolean' },
    )
  }

  /** Set Serializable attribute by name. */
  public SetAttributeByName(name: string, value: Variant): boolean {
    return SdkReturn.check(
      this.native.SetAttribute(name, value.native),
      'Serializable:SetAttribute .emmylua/Serializable.d.lua:39 #1',
      { kind: 'boolean' },
    )
  }

  /** Return Serializable attribute by name. */
  public GetAttributeByName(name: string): Variant {
    return Variant.wrap(
      SdkReturn.check(
        this.native.GetAttribute(name),
        'Serializable:GetAttribute .emmylua/Serializable.d.lua:47 #1',
        { kind: 'Variant', classes: ['Variant'] },
      ),
    )
  }

  /** Return Serializable attribute default by name. */
  public GetAttributeDefaultByName(name: string): Variant {
    return Variant.wrap(
      SdkReturn.check(
        this.native.GetAttributeDefault(name),
        'Serializable:GetAttributeDefault .emmylua/Serializable.d.lua:55 #1',
        { kind: 'Variant', classes: ['Variant'] },
      ),
    )
  }
}

/**
 * Animatable，继承自 Serializable。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class Animatable {
  declare private readonly __Animatable: never
  /** 通过父类读取同一引擎对象的继承成员。 */
  public get base(): Serializable {
    return Serializable.wrap(this.native)
  }
  /** @internal */
  public readonly native: Raw.Animatable
  private constructor(value: Raw.Animatable) {
    this.native = value
  }
  /** @internal */
  public static wrap(value: Raw.Animatable): Animatable {
    return new Animatable(value)
  }
  /** 是否启用了动画。 */
  public get animationEnabled(): boolean {
    return this.native.animationEnabled
  }
  /** Enable or disable animation for Animatable. */
  public set animationEnabled(value: boolean) {
    this.native.animationEnabled = value
  }
  /** The Animatable object animation. */
  public get objectAnimation(): ObjectAnimation {
    return ObjectAnimation.wrap(this.native.objectAnimation)
  }
  /** Set the Animatable object animation. */
  public set objectAnimation(value: ObjectAnimation) {
    this.native.objectAnimation = value.native
  }
  /** Set Animatable animation enabled. */
  public SetAnimationEnabled(enable: boolean): void {
    const [result] = this.native.SetAnimationEnabled(enable)
    SdkReturn.check(result, 'Animatable:SetAnimationEnabled .emmylua/Animatable.d.lua:12 #1', {
      kind: 'nil',
    })
  }
  /** Set Animatable animation time. */
  public SetAnimationTime(time: number): void {
    const [result] = this.native.SetAnimationTime(time)
    SdkReturn.check(result, 'Animatable:SetAnimationTime .emmylua/Animatable.d.lua:16 #1', {
      kind: 'nil',
    })
  }
  /** Set Animatable object animation. */
  public SetObjectAnimation(objectAnimation: ObjectAnimation): void {
    const [result] = this.native.SetObjectAnimation(objectAnimation.native)
    SdkReturn.check(result, 'Animatable:SetObjectAnimation .emmylua/Animatable.d.lua:20 #1', {
      kind: 'nil',
    })
  }
  /** Set Animatable attribute animation. */
  public SetAttributeAnimation(
    name: string,
    attributeAnimation: ValueAnimation,
    ...options: [wrapMode?: number, speed?: number]
  ): void {
    const [result] = this.native.SetAttributeAnimation(name, attributeAnimation.native, ...options)
    SdkReturn.check(result, 'Animatable:SetAttributeAnimation .emmylua/Animatable.d.lua:27 #1', {
      kind: 'nil',
    })
  }
  /** Set Animatable attribute animation wrap mode. */
  public SetAttributeAnimationWrapMode(name: string, wrapMode: number): void {
    const [result] = this.native.SetAttributeAnimationWrapMode(name, wrapMode)
    SdkReturn.check(
      result,
      'Animatable:SetAttributeAnimationWrapMode .emmylua/Animatable.d.lua:32 #1',
      { kind: 'nil' },
    )
  }
  /** Set Animatable attribute animation speed. */
  public SetAttributeAnimationSpeed(name: string, speed: number): void {
    const [result] = this.native.SetAttributeAnimationSpeed(name, speed)
    SdkReturn.check(
      result,
      'Animatable:SetAttributeAnimationSpeed .emmylua/Animatable.d.lua:37 #1',
      { kind: 'nil' },
    )
  }
  /** Set Animatable attribute animation time. */
  public SetAttributeAnimationTime(name: string, time: number): void {
    const [result] = this.native.SetAttributeAnimationTime(name, time)
    SdkReturn.check(
      result,
      'Animatable:SetAttributeAnimationTime .emmylua/Animatable.d.lua:42 #1',
      {
        kind: 'nil',
      },
    )
  }
  /** Remove Animatable object animation. */
  public RemoveObjectAnimation(): void {
    const [result] = this.native.RemoveObjectAnimation()
    SdkReturn.check(result, 'Animatable:RemoveObjectAnimation .emmylua/Animatable.d.lua:45 #1', {
      kind: 'nil',
    })
  }
  /** Remove Animatable attribute animation. */
  public RemoveAttributeAnimation(name: string): void {
    const [result] = this.native.RemoveAttributeAnimation(name)
    SdkReturn.check(result, 'Animatable:RemoveAttributeAnimation .emmylua/Animatable.d.lua:49 #1', {
      kind: 'nil',
    })
  }
  /** Return Animatable animation enabled. */
  public GetAnimationEnabled(): boolean {
    return SdkReturn.check(
      this.native.GetAnimationEnabled(),
      'Animatable:GetAnimationEnabled .emmylua/Animatable.d.lua:52 #1',
      { kind: 'boolean' },
    )
  }
  /** Return Animatable object animation. */
  public GetObjectAnimation(): ObjectAnimation {
    return ObjectAnimation.wrap(
      SdkReturn.check(
        this.native.GetObjectAnimation(),
        'Animatable:GetObjectAnimation .emmylua/Animatable.d.lua:55 #1',
        { kind: 'ObjectAnimation', classes: ['ObjectAnimation'] },
      ),
    )
  }
  /** Return Animatable attribute animation. */
  public GetAttributeAnimation(name: string): ValueAnimation {
    return ValueAnimation.wrap(
      SdkReturn.check(
        this.native.GetAttributeAnimation(name),
        'Animatable:GetAttributeAnimation .emmylua/Animatable.d.lua:59 #1',
        { kind: 'ValueAnimation', classes: ['ValueAnimation'] },
      ),
    )
  }
  /** Return Animatable attribute animation wrap mode. */
  public GetAttributeAnimationWrapMode(name: string): number {
    return SdkReturn.check(
      this.native.GetAttributeAnimationWrapMode(name),
      'Animatable:GetAttributeAnimationWrapMode .emmylua/Animatable.d.lua:63 #1',
      { kind: 'integer' },
    )
  }
  /** Return Animatable attribute animation speed. */
  public GetAttributeAnimationSpeed(name: string): number {
    return SdkReturn.check(
      this.native.GetAttributeAnimationSpeed(name),
      'Animatable:GetAttributeAnimationSpeed .emmylua/Animatable.d.lua:67 #1',
      { kind: 'number' },
    )
  }
  /** Return Animatable attribute animation time. */
  public GetAttributeAnimationTime(name: string): number {
    return SdkReturn.check(
      this.native.GetAttributeAnimationTime(name),
      'Animatable:GetAttributeAnimationTime .emmylua/Animatable.d.lua:71 #1',
      { kind: 'number' },
    )
  }
}

/**
 * Kawaii physics collision limit base value data record.
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */

export class KawaiiPhysicsCollisionLimitBaseValue {
  declare private readonly __KawaiiPhysicsCollisionLimitBaseValue: never
  /** @internal */
  public readonly native: Raw.KawaiiPhysicsCollisionLimitBase
  private constructor(value: Raw.KawaiiPhysicsCollisionLimitBase) {
    this.native = value
  }
  /** @internal */
  public static wrap(
    value: Raw.KawaiiPhysicsCollisionLimitBase,
  ): KawaiiPhysicsCollisionLimitBaseValue {
    return new KawaiiPhysicsCollisionLimitBaseValue(value)
  }
  /** 驱动碰撞限制的骨骼，序列化字段为 Driving Bone。 */
  public get drivingBone(): string {
    return this.native.drivingBone
  }
  /** 相对驱动骨骼的位置偏移，序列化字段为 Offset Location。 */
  public get offsetLocation(): Vector3 {
    return Vector3.wrap(this.native.offsetLocation)
  }
  /** 相对驱动骨骼的旋转偏移，序列化字段为 Offset Rotation。 */
  public get offsetRotation(): Quaternion {
    return Quaternion.wrap(this.native.offsetRotation)
  }
  /** 根据各字段构造 KawaiiPhysicsCollisionLimitBaseValue 值。 */
  public static create(
    drivingBone: string,
    offsetLocation: Vector3,
    offsetRotation: Quaternion,
  ): KawaiiPhysicsCollisionLimitBaseValue {
    const value: Raw.KawaiiPhysicsCollisionLimitBase = {
      drivingBone: drivingBone,
      offsetLocation: offsetLocation.native,
      offsetRotation: offsetRotation.native,
    }
    return KawaiiPhysicsCollisionLimitBaseValue.wrap(value)
  }
}

/**
 * 读写文件并管理当前字节位置。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class File {
  declare private readonly __File: never
  /** 通过父类读取同一引擎对象的继承成员。 */
  public get base(): EngineObject {
    return EngineObject.wrap(this.native)
  }
  /** @internal */
  public readonly native: Raw.File
  private constructor(value: Raw.File) {
    this.native = value
  }
  /** @internal */
  public static wrap(value: Raw.File): File {
    return new File(value)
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
    return SdkReturn.check(
      this.native.Open(fileName, ...options),
      'File:Open .emmylua/File.d.lua:38 #1',
      { kind: 'boolean' },
    )
  }
  /** 关闭当前打开的资源。 */
  public Close(): void {
    const [result] = this.native.Close()
    SdkReturn.check(result, 'File:Close .emmylua/File.d.lua:46 #1', { kind: 'nil' })
  }
  /**
   * 关闭文件句柄并释放 Lua 端引用 (相当于 Close() + 清空 userdata 一步到位)。
   * Dispose 后此 File 对象在 Lua 端不可再访问。
   */
  public Dispose(): void {
    const [result] = this.native.Dispose()
    SdkReturn.check(result, 'File:Dispose .emmylua/File.d.lua:51 #1', { kind: 'nil' })
  }
  /** 将缓冲区中待写入的数据送至目标。 */
  public Flush(): void {
    const [result] = this.native.Flush()
    SdkReturn.check(result, 'File:Flush .emmylua/File.d.lua:54 #1', { kind: 'nil' })
  }
  /** 更改当前对象的名称。 */
  public SetName(name: string): void {
    const [result] = this.native.SetName(name)
    SdkReturn.check(result, 'File:SetName .emmylua/File.d.lua:58 #1', {
      kind: 'nil',
    })
  }
  /** Return File mode. */
  public GetMode(): number {
    return SdkReturn.check(this.native.GetMode(), 'File:GetMode .emmylua/File.d.lua:61 #1', {
      kind: 'integer',
    })
  }
  /** 判断文件或连接是否已经打开。 */
  public IsOpen(): boolean {
    return SdkReturn.check(this.native.IsOpen(), 'File:IsOpen .emmylua/File.d.lua:64 #1', {
      kind: 'boolean',
    })
  }
  /** 判断是否来自资源包。 */
  public IsPackaged(): boolean {
    return SdkReturn.check(this.native.IsPackaged(), 'File:IsPackaged .emmylua/File.d.lua:70 #1', {
      kind: 'boolean',
    })
  }
  /** 从当前位置读取指定字节数的数据。 */
  public Read(size: number): VectorBuffer {
    return VectorBuffer.wrap(
      SdkReturn.check(this.native.Read(size), 'File:Read .emmylua/File.d.lua:74 #1', {
        kind: 'VectorBuffer',
        classes: ['VectorBuffer'],
      }),
    )
  }
  /** 把读写或播放位置移动到指定位置。 */
  public Seek(position: number): number {
    return SdkReturn.check(this.native.Seek(position), 'File:Seek .emmylua/File.d.lua:78 #1', {
      kind: 'integer',
    })
  }
  /** 相对当前字节位置移动读写指针。 */
  public SeekRelative(delta: number): number {
    return SdkReturn.check(
      this.native.SeekRelative(delta),
      'File:SeekRelative .emmylua/File.d.lua:82 #1',
      { kind: 'integer' },
    )
  }
  /** 返回当前对象的名称。 */
  public GetName(): string {
    return SdkReturn.check(this.native.GetName(), 'File:GetName .emmylua/File.d.lua:85 #1', {
      kind: 'string',
    })
  }
  /** Return File checksum. */
  public GetChecksum(): number {
    return SdkReturn.check(
      this.native.GetChecksum(),
      'File:GetChecksum .emmylua/File.d.lua:88 #1',
      {
        kind: 'integer',
      },
    )
  }
  /** 返回文件读写指针的字节偏移量。 */
  public GetPosition(): number {
    return SdkReturn.check(
      this.native.GetPosition(),
      'File:GetPosition .emmylua/File.d.lua:91 #1',
      {
        kind: 'integer',
      },
    )
  }
  /** 返回当前的字节偏移量。 */
  public Tell(): number {
    return SdkReturn.check(this.native.Tell(), 'File:Tell .emmylua/File.d.lua:94 #1', {
      kind: 'integer',
    })
  }
  /** 返回文件长度，单位为字节。 */
  public GetSize(): number {
    return SdkReturn.check(this.native.GetSize(), 'File:GetSize .emmylua/File.d.lua:97 #1', {
      kind: 'integer',
    })
  }
  /** Check whether File is eof. */
  public IsEof(): boolean {
    return SdkReturn.check(this.native.IsEof(), 'File:IsEof .emmylua/File.d.lua:100 #1', {
      kind: 'boolean',
    })
  }
  /** Read int from File. */
  public ReadInt(): number {
    return SdkReturn.check(this.native.ReadInt(), 'File:ReadInt .emmylua/File.d.lua:103 #1', {
      kind: 'integer',
    })
  }
  /** Read int64 from File. */
  public ReadInt64(): number {
    return SdkReturn.check(this.native.ReadInt64(), 'File:ReadInt64 .emmylua/File.d.lua:106 #1', {
      kind: 'integer',
    })
  }
  /** Read short from File. */
  public ReadShort(): number {
    return SdkReturn.check(this.native.ReadShort(), 'File:ReadShort .emmylua/File.d.lua:109 #1', {
      kind: 'integer',
    })
  }
  /** Read byte from File. */
  public ReadByte(): number {
    return SdkReturn.check(this.native.ReadByte(), 'File:ReadByte .emmylua/File.d.lua:112 #1', {
      kind: 'integer',
    })
  }
  /** Read U int from File. */
  public ReadUInt(): number {
    return SdkReturn.check(this.native.ReadUInt(), 'File:ReadUInt .emmylua/File.d.lua:115 #1', {
      kind: 'integer',
    })
  }
  /** Read U int64 from File. */
  public ReadUInt64(): number {
    return SdkReturn.check(this.native.ReadUInt64(), 'File:ReadUInt64 .emmylua/File.d.lua:118 #1', {
      kind: 'integer',
    })
  }
  /** Read U short from File. */
  public ReadUShort(): number {
    return SdkReturn.check(this.native.ReadUShort(), 'File:ReadUShort .emmylua/File.d.lua:121 #1', {
      kind: 'integer',
    })
  }
  /** Read U byte from File. */
  public ReadUByte(): number {
    return SdkReturn.check(this.native.ReadUByte(), 'File:ReadUByte .emmylua/File.d.lua:124 #1', {
      kind: 'number',
    })
  }
  /** Read bool from File. */
  public ReadBool(): boolean {
    return SdkReturn.check(this.native.ReadBool(), 'File:ReadBool .emmylua/File.d.lua:127 #1', {
      kind: 'boolean',
    })
  }
  /** Read float from File. */
  public ReadFloat(): number {
    return SdkReturn.check(this.native.ReadFloat(), 'File:ReadFloat .emmylua/File.d.lua:130 #1', {
      kind: 'number',
    })
  }
  /** Read double from File. */
  public ReadDouble(): number {
    return SdkReturn.check(this.native.ReadDouble(), 'File:ReadDouble .emmylua/File.d.lua:133 #1', {
      kind: 'number',
    })
  }
  /** Read integer rect from File. */
  public ReadIntRect(): IntRect {
    return IntRect.wrap(
      SdkReturn.check(this.native.ReadIntRect(), 'File:ReadIntRect .emmylua/File.d.lua:136 #1', {
        kind: 'IntRect',
        classes: ['IntRect'],
      }),
    )
  }
  /** Read integer vector2 from File. */
  public ReadIntVector2(): IntVector2 {
    return IntVector2.wrap(
      SdkReturn.check(
        this.native.ReadIntVector2(),
        'File:ReadIntVector2 .emmylua/File.d.lua:139 #1',
        { kind: 'IntVector2', classes: ['IntVector2'] },
      ),
    )
  }
  /** Read integer vector3 from File. */
  public ReadIntVector3(): IntVector3 {
    return IntVector3.wrap(
      SdkReturn.check(
        this.native.ReadIntVector3(),
        'File:ReadIntVector3 .emmylua/File.d.lua:142 #1',
        { kind: 'IntVector3', classes: ['IntVector3'] },
      ),
    )
  }
  /** Read rect from File. */
  public ReadRect(): Rect {
    return Rect.wrap(
      SdkReturn.check(this.native.ReadRect(), 'File:ReadRect .emmylua/File.d.lua:145 #1', {
        kind: 'Rect',
        classes: ['Rect'],
      }),
    )
  }
  /** Read vector2 from File. */
  public ReadVector2(): Vector2 {
    return Vector2.wrap(
      SdkReturn.check(this.native.ReadVector2(), 'File:ReadVector2 .emmylua/File.d.lua:148 #1', {
        kind: 'Vector2',
        classes: ['Vector2'],
      }),
    )
  }
  /** Read vector3 from File. */
  public ReadVector3(): Vector3 {
    return Vector3.wrap(
      SdkReturn.check(this.native.ReadVector3(), 'File:ReadVector3 .emmylua/File.d.lua:151 #1', {
        kind: 'Vector3',
        classes: ['Vector3'],
      }),
    )
  }
  /** Read packed vector3 from File. */
  public ReadPackedVector3(maxAbsCoord: number): Vector3 {
    return Vector3.wrap(
      SdkReturn.check(
        this.native.ReadPackedVector3(maxAbsCoord),
        'File:ReadPackedVector3 .emmylua/File.d.lua:155 #1',
        { kind: 'Vector3', classes: ['Vector3'] },
      ),
    )
  }
  /** Read vector4 from File. */
  public ReadVector4(): Vector4 {
    return Vector4.wrap(
      SdkReturn.check(this.native.ReadVector4(), 'File:ReadVector4 .emmylua/File.d.lua:158 #1', {
        kind: 'Vector4',
        classes: ['Vector4'],
      }),
    )
  }
  /** Read quaternion from File. */
  public ReadQuaternion(): Quaternion {
    return Quaternion.wrap(
      SdkReturn.check(
        this.native.ReadQuaternion(),
        'File:ReadQuaternion .emmylua/File.d.lua:161 #1',
        { kind: 'Quaternion', classes: ['Quaternion'] },
      ),
    )
  }
  /** Read packed quaternion from File. */
  public ReadPackedQuaternion(): Quaternion {
    return Quaternion.wrap(
      SdkReturn.check(
        this.native.ReadPackedQuaternion(),
        'File:ReadPackedQuaternion .emmylua/File.d.lua:164 #1',
        { kind: 'Quaternion', classes: ['Quaternion'] },
      ),
    )
  }
  /** Read matrix3 from File. */
  public ReadMatrix3(): Matrix3 {
    return Matrix3.wrap(
      SdkReturn.check(this.native.ReadMatrix3(), 'File:ReadMatrix3 .emmylua/File.d.lua:167 #1', {
        kind: 'Matrix3',
        classes: ['Matrix3'],
      }),
    )
  }
  /** Read matrix3x4 from File. */
  public ReadMatrix3x4(): Matrix3x4 {
    return Matrix3x4.wrap(
      SdkReturn.check(
        this.native.ReadMatrix3x4(),
        'File:ReadMatrix3x4 .emmylua/File.d.lua:170 #1',
        {
          kind: 'Matrix3x4',
          classes: ['Matrix3x4'],
        },
      ),
    )
  }
  /** Read matrix4 from File. */
  public ReadMatrix4(): Matrix4 {
    return Matrix4.wrap(
      SdkReturn.check(this.native.ReadMatrix4(), 'File:ReadMatrix4 .emmylua/File.d.lua:173 #1', {
        kind: 'Matrix4',
        classes: ['Matrix4'],
      }),
    )
  }
  /** Read color from File. */
  public ReadColor(): Color {
    return Color.wrap(
      SdkReturn.check(this.native.ReadColor(), 'File:ReadColor .emmylua/File.d.lua:176 #1', {
        kind: 'Color',
        classes: ['Color'],
      }),
    )
  }
  /** Read bounding box from File. */
  public ReadBoundingBox(): BoundingBox {
    return BoundingBox.wrap(
      SdkReturn.check(
        this.native.ReadBoundingBox(),
        'File:ReadBoundingBox .emmylua/File.d.lua:179 #1',
        { kind: 'BoundingBox', classes: ['BoundingBox'] },
      ),
    )
  }
  /** Read string from File. */
  public ReadString(): string {
    return SdkReturn.check(this.native.ReadString(), 'File:ReadString .emmylua/File.d.lua:182 #1', {
      kind: 'string',
    })
  }
  /** Read file ID from File. */
  public ReadFileID(): string {
    return SdkReturn.check(this.native.ReadFileID(), 'File:ReadFileID .emmylua/File.d.lua:185 #1', {
      kind: 'string',
    })
  }
  /** Read buffer from File. */
  public ReadBuffer(): VectorBuffer {
    return VectorBuffer.wrap(
      SdkReturn.check(this.native.ReadBuffer(), 'File:ReadBuffer .emmylua/File.d.lua:191 #1', {
        kind: 'VectorBuffer',
        classes: ['VectorBuffer'],
      }),
    )
  }
  /** Read VLE from File. */
  public ReadVLE(): number {
    return SdkReturn.check(this.native.ReadVLE(), 'File:ReadVLE .emmylua/File.d.lua:213 #1', {
      kind: 'integer',
    })
  }
  /** Read net ID from File. */
  public ReadNetID(): number {
    return SdkReturn.check(this.native.ReadNetID(), 'File:ReadNetID .emmylua/File.d.lua:216 #1', {
      kind: 'integer',
    })
  }
  /** Read line from File. */
  public ReadLine(): string {
    return SdkReturn.check(this.native.ReadLine(), 'File:ReadLine .emmylua/File.d.lua:219 #1', {
      kind: 'string',
    })
  }
  /** 将给定缓冲区的内容写入输出流。 */
  public Write(buffer: VectorBuffer): number {
    return SdkReturn.check(
      this.native.Write(buffer.native),
      'File:Write .emmylua/File.d.lua:223 #1',
      { kind: 'integer' },
    )
  }
  /** Write int to File. */
  public WriteInt(value: number): boolean {
    return SdkReturn.check(
      this.native.WriteInt(value),
      'File:WriteInt .emmylua/File.d.lua:227 #1',
      {
        kind: 'boolean',
      },
    )
  }
  /** Write int64 to File. */
  public WriteInt64(value: number): boolean {
    return SdkReturn.check(
      this.native.WriteInt64(value),
      'File:WriteInt64 .emmylua/File.d.lua:231 #1',
      { kind: 'boolean' },
    )
  }
  /** Write short to File. */
  public WriteShort(value: number): boolean {
    return SdkReturn.check(
      this.native.WriteShort(value),
      'File:WriteShort .emmylua/File.d.lua:235 #1',
      { kind: 'boolean' },
    )
  }
  /** Write byte to File. */
  public WriteByte(value: number): boolean {
    return SdkReturn.check(
      this.native.WriteByte(value),
      'File:WriteByte .emmylua/File.d.lua:239 #1',
      { kind: 'boolean' },
    )
  }
  /** Write U int to File. */
  public WriteUInt(value: number): boolean {
    return SdkReturn.check(
      this.native.WriteUInt(value),
      'File:WriteUInt .emmylua/File.d.lua:243 #1',
      { kind: 'boolean' },
    )
  }
  /** Write U int64 to File. */
  public WriteUInt64(value: number): boolean {
    return SdkReturn.check(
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
    return SdkReturn.check(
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
    return SdkReturn.check(
      this.native.WriteUByte(value),
      'File:WriteUByte .emmylua/File.d.lua:255 #1',
      { kind: 'boolean' },
    )
  }
  /** Write bool to File. */
  public WriteBool(value: boolean): boolean {
    return SdkReturn.check(
      this.native.WriteBool(value),
      'File:WriteBool .emmylua/File.d.lua:259 #1',
      { kind: 'boolean' },
    )
  }
  /** Write float to File. */
  public WriteFloat(value: number): boolean {
    return SdkReturn.check(
      this.native.WriteFloat(value),
      'File:WriteFloat .emmylua/File.d.lua:263 #1',
      { kind: 'boolean' },
    )
  }
  /** Write double to File. */
  public WriteDouble(value: number): boolean {
    return SdkReturn.check(
      this.native.WriteDouble(value),
      'File:WriteDouble .emmylua/File.d.lua:267 #1',
      { kind: 'boolean' },
    )
  }
  /** Write integer rect to File. */
  public WriteIntRect(value: IntRect): boolean {
    return SdkReturn.check(
      this.native.WriteIntRect(value.native),
      'File:WriteIntRect .emmylua/File.d.lua:271 #1',
      { kind: 'boolean' },
    )
  }
  /** Write integer vector2 to File. */
  public WriteIntVector2(value: IntVector2): boolean {
    return SdkReturn.check(
      this.native.WriteIntVector2(value.native),
      'File:WriteIntVector2 .emmylua/File.d.lua:275 #1',
      { kind: 'boolean' },
    )
  }
  /** Write integer vector3 to File. */
  public WriteIntVector3(value: IntVector3): boolean {
    return SdkReturn.check(
      this.native.WriteIntVector3(value.native),
      'File:WriteIntVector3 .emmylua/File.d.lua:279 #1',
      { kind: 'boolean' },
    )
  }
  /** Write rect to File. */
  public WriteRect(value: Rect): boolean {
    return SdkReturn.check(
      this.native.WriteRect(value.native),
      'File:WriteRect .emmylua/File.d.lua:283 #1',
      { kind: 'boolean' },
    )
  }
  /** Write vector2 to File. */
  public WriteVector2(value: Vector2): boolean {
    return SdkReturn.check(
      this.native.WriteVector2(value.native),
      'File:WriteVector2 .emmylua/File.d.lua:287 #1',
      { kind: 'boolean' },
    )
  }
  /** Write vector3 to File. */
  public WriteVector3(value: Vector3): boolean {
    return SdkReturn.check(
      this.native.WriteVector3(value.native),
      'File:WriteVector3 .emmylua/File.d.lua:291 #1',
      { kind: 'boolean' },
    )
  }
  /** Write packed vector3 to File. */
  public WritePackedVector3(value: Vector3, maxAbsCoord: number): boolean {
    return SdkReturn.check(
      this.native.WritePackedVector3(value.native, maxAbsCoord),
      'File:WritePackedVector3 .emmylua/File.d.lua:296 #1',
      { kind: 'boolean' },
    )
  }
  /** Write vector4 to File. */
  public WriteVector4(value: Vector4): boolean {
    return SdkReturn.check(
      this.native.WriteVector4(value.native),
      'File:WriteVector4 .emmylua/File.d.lua:300 #1',
      { kind: 'boolean' },
    )
  }
  /** Write quaternion to File. */
  public WriteQuaternion(value: Quaternion): boolean {
    return SdkReturn.check(
      this.native.WriteQuaternion(value.native),
      'File:WriteQuaternion .emmylua/File.d.lua:304 #1',
      { kind: 'boolean' },
    )
  }
  /** Write packed quaternion to File. */
  public WritePackedQuaternion(value: Quaternion): boolean {
    return SdkReturn.check(
      this.native.WritePackedQuaternion(value.native),
      'File:WritePackedQuaternion .emmylua/File.d.lua:308 #1',
      { kind: 'boolean' },
    )
  }
  /** Write matrix3 to File. */
  public WriteMatrix3(value: Matrix3): boolean {
    return SdkReturn.check(
      this.native.WriteMatrix3(value.native),
      'File:WriteMatrix3 .emmylua/File.d.lua:312 #1',
      { kind: 'boolean' },
    )
  }
  /** Write matrix3x4 to File. */
  public WriteMatrix3x4(value: Matrix3x4): boolean {
    return SdkReturn.check(
      this.native.WriteMatrix3x4(value.native),
      'File:WriteMatrix3x4 .emmylua/File.d.lua:316 #1',
      { kind: 'boolean' },
    )
  }
  /** Write matrix4 to File. */
  public WriteMatrix4(value: Matrix4): boolean {
    return SdkReturn.check(
      this.native.WriteMatrix4(value.native),
      'File:WriteMatrix4 .emmylua/File.d.lua:320 #1',
      { kind: 'boolean' },
    )
  }
  /** Write color to File. */
  public WriteColor(value: Color): boolean {
    return SdkReturn.check(
      this.native.WriteColor(value.native),
      'File:WriteColor .emmylua/File.d.lua:324 #1',
      { kind: 'boolean' },
    )
  }
  /** Write bounding box to File. */
  public WriteBoundingBox(value: BoundingBox): boolean {
    return SdkReturn.check(
      this.native.WriteBoundingBox(value.native),
      'File:WriteBoundingBox .emmylua/File.d.lua:328 #1',
      { kind: 'boolean' },
    )
  }
  /** Write string to File. */
  public WriteString(value: string): boolean {
    return SdkReturn.check(
      this.native.WriteString(value),
      'File:WriteString .emmylua/File.d.lua:332 #1',
      { kind: 'boolean' },
    )
  }
  /** Write file ID to File. */
  public WriteFileID(value: string): boolean {
    return SdkReturn.check(
      this.native.WriteFileID(value),
      'File:WriteFileID .emmylua/File.d.lua:336 #1',
      { kind: 'boolean' },
    )
  }
  /** Write buffer to File. */
  public WriteBuffer(buffer: VectorBuffer): boolean {
    return SdkReturn.check(
      this.native.WriteBuffer(buffer.native),
      'File:WriteBuffer .emmylua/File.d.lua:344 #1',
      { kind: 'boolean' },
    )
  }
  /** Write VLE to File. */
  public WriteVLE(value: number): boolean {
    return SdkReturn.check(
      this.native.WriteVLE(value),
      'File:WriteVLE .emmylua/File.d.lua:372 #1',
      {
        kind: 'boolean',
      },
    )
  }
  /** Write net ID to File. */
  public WriteNetID(value: number): boolean {
    return SdkReturn.check(
      this.native.WriteNetID(value),
      'File:WriteNetID .emmylua/File.d.lua:376 #1',
      { kind: 'boolean' },
    )
  }
  /** Write line to File. */
  public WriteLine(value: string): boolean {
    return SdkReturn.check(
      this.native.WriteLine(value),
      'File:WriteLine .emmylua/File.d.lua:380 #1',
      { kind: 'boolean' },
    )
  }
  /** Read resource ref from File. */
  public ReadResourceRef(): ResourceRef {
    return ResourceRef.wrap(
      SdkReturn.check(
        this.native.ReadResourceRef(),
        'File:ReadResourceRef .emmylua/File.d.lua:194 #1',
        { kind: 'ResourceRef', classes: ['ResourceRef'] },
      ),
    )
  }
  /** Read resource ref list from File. */
  public ReadResourceRefList(): ResourceRefList {
    return ResourceRefList.wrap(
      SdkReturn.check(
        this.native.ReadResourceRefList(),
        'File:ReadResourceRefList .emmylua/File.d.lua:197 #1',
        { kind: 'ResourceRefList', classes: ['ResourceRefList'] },
      ),
    )
  }
  /** Read variant map from File. */
  public ReadVariantMap(): VariantMap {
    return VariantMap.wrap(
      SdkReturn.check(
        this.native.ReadVariantMap(),
        'File:ReadVariantMap .emmylua/File.d.lua:210 #1',
        { kind: 'VariantMap', classes: ['VariantMap'] },
      ),
    )
  }
  /** Write resource ref to File. */
  public WriteResourceRef(value: ResourceRef): boolean {
    return SdkReturn.check(
      this.native.WriteResourceRef(value.native),
      'File:WriteResourceRef .emmylua/File.d.lua:348 #1',
      { kind: 'boolean' },
    )
  }
  /** Write resource ref list to File. */
  public WriteResourceRefList(value: ResourceRefList): boolean {
    return SdkReturn.check(
      this.native.WriteResourceRefList(value.native),
      'File:WriteResourceRefList .emmylua/File.d.lua:352 #1',
      { kind: 'boolean' },
    )
  }
  /** Write variant map to File. */
  public WriteVariantMap(value: VariantMap): boolean {
    return SdkReturn.check(
      this.native.WriteVariantMap(value.native),
      'File:WriteVariantMap .emmylua/File.d.lua:368 #1',
      { kind: 'boolean' },
    )
  }
  /** 用 packageValue、fileName 创建 File。 */
  public static construct(packageValue: PackageFile, fileName: string): File
  /** 创建使用默认参数的 File。 */
  public static construct(): File
  public static construct(...args: [packageValue: PackageFile, fileName: string] | []): File {
    switch (args.length) {
      case 0: {
        return File.wrap(
          SdkReturn.check(Raw.File.new(), 'File.new .emmylua/File.d.lua:33 #1', {
            kind: 'File',
            classes: ['File'],
          }),
        )
      }
      case 2: {
        const [v0, v1] = args
        return File.wrap(
          SdkReturn.check(Raw.File.new(v0.native, v1), 'File.new .emmylua/File.d.lua:31 #1', {
            kind: 'File',
            classes: ['File'],
          }),
        )
      }
    }
  }
  /** Read variant from File. */
  public ReadVariant(): Variant {
    return Variant.wrap(
      SdkReturn.check(this.native.ReadVariant(), 'File:ReadVariant .emmylua/File.d.lua:200 #1', {
        kind: 'Variant',
        classes: ['Variant'],
      }),
    )
  }
  /** Open File by package file. */
  public OpenByPackageFile(packageValue: PackageFile, fileName: string): boolean {
    return SdkReturn.check(
      this.native.Open(packageValue.native, fileName),
      'File:Open .emmylua/File.d.lua:43 #1',
      { kind: 'boolean' },
    )
  }

  /** Read string hash from File. */
  public ReadStringHash(): StringHash {
    const hash = SdkReturn.check(
      this.native.ReadStringHash(),
      'File:ReadStringHash .emmylua/File.d.lua:188 #1',
      {
        kind: 'union',
        alternatives: [{ kind: 'StringHash', classes: ['StringHash'] }, { kind: 'string' }],
      },
    )
    return typeof hash === 'string' ? StringHash.create(hash) : StringHash.wrap(hash)
  }

  /** Read variant by type from File. */
  public ReadVariantByType(typeValue: number): Variant {
    return Variant.wrap(
      SdkReturn.check(
        this.native.ReadVariant(typeValue),
        'File:ReadVariant .emmylua/File.d.lua:204 #1',
        { kind: 'Variant', classes: ['Variant'] },
      ),
    )
  }

  /** Write string hash to File. */
  public WriteStringHash(value: string): boolean {
    return SdkReturn.check(
      this.native.WriteStringHash(value),
      'File:WriteStringHash .emmylua/File.d.lua:340 #1',
      { kind: 'boolean' },
    )
  }

  /** Write variant to File. */
  public WriteVariant(value: Variant): boolean {
    return SdkReturn.check(
      this.native.WriteVariant(value.native),
      'File:WriteVariant .emmylua/File.d.lua:356 #1',
      { kind: 'boolean' },
    )
  }

  /** Write variant data to File. */
  public WriteVariantData(value: Variant): boolean {
    return SdkReturn.check(
      this.native.WriteVariantData(value.native),
      'File:WriteVariantData .emmylua/File.d.lua:360 #1',
      { kind: 'boolean' },
    )
  }

  /** Read variant vector from File. */
  public ReadVariantVector(): ReadonlyArray<Variant> {
    return SdkReturn.check(
      this.native.ReadVariantVector(),
      'File:ReadVariantVector .emmylua/File.d.lua:207 #1',
      { kind: 'array', element: { kind: 'Variant', classes: ['Variant'] } },
    ).map((value) => Variant.wrap(value))
  }

  /** Write variant vector to File. */
  public WriteVariantVector(value: ReadonlyArray<Variant>): boolean {
    return SdkReturn.check(
      this.native.WriteVariantVector(value.map((value) => value.native)),
      'File:WriteVariantVector .emmylua/File.d.lua:364 #1',
      { kind: 'boolean' },
    )
  }
  /** 按指定模式打开文件或数据源。 */
  public static open(fileName: string, ...options: [mode?: number]): File {
    return File.wrap(
      SdkReturn.check(Raw.File.new(fileName, ...options), 'File.new .emmylua/File.d.lua:29 #1', {
        kind: 'File',
        classes: ['File'],
      }),
    )
  }

  /** 用 fileName、mode 创建 File。 */
  public static create(fileName: string, ...options: [mode?: number]): File {
    return File.wrap(
      SdkReturn.check(Raw.File(fileName, ...options), 'File .emmylua/File.d.lua:16 #1', {
        kind: 'File',
        classes: ['File'],
      }),
    )
  }
  /**
   * Open package file.
   * @need implementation: impl-sdk-option-boundary
   * @need implementation: impl-sdk-return-contract
   */
  public static openPackage(container: PackageFile, fileName: string): File {
    return File.wrap(
      SdkReturn.check(Raw.File(container.native, fileName), 'File .emmylua/File.d.lua:17 #1', {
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
  public static empty(): File {
    return File.wrap(
      SdkReturn.check(Raw.File(), 'File .emmylua/File.d.lua:18 #1', {
        kind: 'File',
        classes: ['File'],
      }),
    )
  }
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

export class ResourceCache {
  declare private readonly __ResourceCache: never
  /** @internal */
  public readonly native: Raw.ResourceCache
  private constructor(value: Raw.ResourceCache) {
    this.native = value
  }
  /** @internal */
  public static wrap(value: Raw.ResourceCache): ResourceCache {
    return new ResourceCache(value)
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
        return Animation.wrap(
          SdkReturn.check(
            this.native.GetResource('Animation', name, ...options),
            'ResourceCache:GetResource .emmylua/ResourceCache.d.lua:13 #1',
            { kind: 'Animation', classes: ['Animation'] },
          ),
        )
      case 'AnimationSet2D':
        return AnimationSet2D.wrap(
          SdkReturn.check(
            this.native.GetResource('AnimationSet2D', name, ...options),
            'ResourceCache:GetResource .emmylua/ResourceCache.d.lua:13 #1',
            { kind: 'AnimationSet2D', classes: ['AnimationSet2D'] },
          ),
        )
      case 'BlendSpaceResource':
        return BlendSpaceResource.wrap(
          SdkReturn.check(
            this.native.GetResource('BlendSpaceResource', name, ...options),
            'ResourceCache:GetResource .emmylua/ResourceCache.d.lua:13 #1',
            { kind: 'BlendSpaceResource', classes: ['BlendSpaceResource'] },
          ),
        )
      case 'CPUTexture':
        return CPUTexture.wrap(
          SdkReturn.check(
            this.native.GetResource('CPUTexture', name, ...options),
            'ResourceCache:GetResource .emmylua/ResourceCache.d.lua:13 #1',
            { kind: 'CPUTexture', classes: ['CPUTexture'] },
          ),
        )
      case 'CascadeParticleSystem':
        return CascadeParticleSystem.wrap(
          SdkReturn.check(
            this.native.GetResource('CascadeParticleSystem', name, ...options),
            'ResourceCache:GetResource .emmylua/ResourceCache.d.lua:13 #1',
            { kind: 'CascadeParticleSystem', classes: ['CascadeParticleSystem'] },
          ),
        )
      case 'ColorLUT':
        return ColorLUT.wrap(
          SdkReturn.check(
            this.native.GetResource('ColorLUT', name, ...options),
            'ResourceCache:GetResource .emmylua/ResourceCache.d.lua:13 #1',
            { kind: 'ColorLUT', classes: ['ColorLUT'] },
          ),
        )
      case 'Font':
        return Font.wrap(
          SdkReturn.check(
            this.native.GetResource('Font', name, ...options),
            'ResourceCache:GetResource .emmylua/ResourceCache.d.lua:13 #1',
            { kind: 'Font', classes: ['Font'] },
          ),
        )
      case 'Image':
        return Image.wrap(
          SdkReturn.check(
            this.native.GetResource('Image', name, ...options),
            'ResourceCache:GetResource .emmylua/ResourceCache.d.lua:13 #1',
            { kind: 'Image', classes: ['Image'] },
          ),
        )
      case 'JSONFile':
        return JSONFile.wrap(
          SdkReturn.check(
            this.native.GetResource('JSONFile', name, ...options),
            'ResourceCache:GetResource .emmylua/ResourceCache.d.lua:13 #1',
            { kind: 'JSONFile', classes: ['JSONFile'] },
          ),
        )
      case 'Material':
        return Material.wrap(
          SdkReturn.check(
            this.native.GetResource('Material', name, ...options),
            'ResourceCache:GetResource .emmylua/ResourceCache.d.lua:13 #1',
            { kind: 'Material', classes: ['Material'] },
          ),
        )
      case 'Model':
        return Model.wrap(
          SdkReturn.check(
            this.native.GetResource('Model', name, ...options),
            'ResourceCache:GetResource .emmylua/ResourceCache.d.lua:13 #1',
            { kind: 'Model', classes: ['Model'] },
          ),
        )
      case 'ObjectAnimation':
        return ObjectAnimation.wrap(
          SdkReturn.check(
            this.native.GetResource('ObjectAnimation', name, ...options),
            'ResourceCache:GetResource .emmylua/ResourceCache.d.lua:13 #1',
            { kind: 'ObjectAnimation', classes: ['ObjectAnimation'] },
          ),
        )
      case 'ParticleEffect':
        return ParticleEffect.wrap(
          SdkReturn.check(
            this.native.GetResource('ParticleEffect', name, ...options),
            'ResourceCache:GetResource .emmylua/ResourceCache.d.lua:13 #1',
            { kind: 'ParticleEffect', classes: ['ParticleEffect'] },
          ),
        )
      case 'ParticleEffect2D':
        return ParticleEffect2D.wrap(
          SdkReturn.check(
            this.native.GetResource('ParticleEffect2D', name, ...options),
            'ResourceCache:GetResource .emmylua/ResourceCache.d.lua:13 #1',
            { kind: 'ParticleEffect2D', classes: ['ParticleEffect2D'] },
          ),
        )
      case 'PrefabResource':
        return PrefabResource.wrap(
          SdkReturn.check(
            this.native.GetResource('PrefabResource', name, ...options),
            'ResourceCache:GetResource .emmylua/ResourceCache.d.lua:13 #1',
            { kind: 'PrefabResource', classes: ['PrefabResource'] },
          ),
        )
      case 'Resource':
        return Resource.wrap(
          SdkReturn.check(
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
        return ResourceWithMetadata.wrap(
          SdkReturn.check(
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
        return Sound.wrap(
          SdkReturn.check(
            this.native.GetResource('Sound', name, ...options),
            'ResourceCache:GetResource .emmylua/ResourceCache.d.lua:13 #1',
            { kind: 'Sound', classes: ['Sound'] },
          ),
        )
      case 'Sprite2D':
        return Sprite2D.wrap(
          SdkReturn.check(
            this.native.GetResource('Sprite2D', name, ...options),
            'ResourceCache:GetResource .emmylua/ResourceCache.d.lua:13 #1',
            { kind: 'Sprite2D', classes: ['Sprite2D'] },
          ),
        )
      case 'SpriteSheet2D':
        return SpriteSheet2D.wrap(
          SdkReturn.check(
            this.native.GetResource('SpriteSheet2D', name, ...options),
            'ResourceCache:GetResource .emmylua/ResourceCache.d.lua:13 #1',
            { kind: 'SpriteSheet2D', classes: ['SpriteSheet2D'] },
          ),
        )
      case 'SurfaceShader':
        return SurfaceShader.wrap(
          SdkReturn.check(
            this.native.GetResource('SurfaceShader', name, ...options),
            'ResourceCache:GetResource .emmylua/ResourceCache.d.lua:13 #1',
            { kind: 'SurfaceShader', classes: ['SurfaceShader'] },
          ),
        )
      case 'SvgResource':
        return SvgResource.wrap(
          SdkReturn.check(
            this.native.GetResource('SvgResource', name, ...options),
            'ResourceCache:GetResource .emmylua/ResourceCache.d.lua:13 #1',
            { kind: 'SvgResource', classes: ['SvgResource'] },
          ),
        )
      case 'Technique':
        return Technique.wrap(
          SdkReturn.check(
            this.native.GetResource('Technique', name, ...options),
            'ResourceCache:GetResource .emmylua/ResourceCache.d.lua:13 #1',
            { kind: 'Technique', classes: ['Technique'] },
          ),
        )
      case 'Texture':
        return Texture.wrap(
          SdkReturn.check(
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
        return Texture2D.wrap(
          SdkReturn.check(
            this.native.GetResource('Texture2D', name, ...options),
            'ResourceCache:GetResource .emmylua/ResourceCache.d.lua:13 #1',
            { kind: 'Texture2D', classes: ['Texture2D', 'VideoTexture'] },
          ),
        )
      case 'Texture2DArray':
        return Texture2DArray.wrap(
          SdkReturn.check(
            this.native.GetResource('Texture2DArray', name, ...options),
            'ResourceCache:GetResource .emmylua/ResourceCache.d.lua:13 #1',
            { kind: 'Texture2DArray', classes: ['Texture2DArray'] },
          ),
        )
      case 'Texture3D':
        return Texture3D.wrap(
          SdkReturn.check(
            this.native.GetResource('Texture3D', name, ...options),
            'ResourceCache:GetResource .emmylua/ResourceCache.d.lua:13 #1',
            { kind: 'Texture3D', classes: ['Texture3D'] },
          ),
        )
      case 'TextureCube':
        return TextureCube.wrap(
          SdkReturn.check(
            this.native.GetResource('TextureCube', name, ...options),
            'ResourceCache:GetResource .emmylua/ResourceCache.d.lua:13 #1',
            { kind: 'TextureCube', classes: ['TextureCube'] },
          ),
        )
      case 'TmxFile2D':
        return TmxFile2D.wrap(
          SdkReturn.check(
            this.native.GetResource('TmxFile2D', name, ...options),
            'ResourceCache:GetResource .emmylua/ResourceCache.d.lua:13 #1',
            { kind: 'TmxFile2D', classes: ['TmxFile2D'] },
          ),
        )
      case 'ValueAnimation':
        return ValueAnimation.wrap(
          SdkReturn.check(
            this.native.GetResource('ValueAnimation', name, ...options),
            'ResourceCache:GetResource .emmylua/ResourceCache.d.lua:13 #1',
            { kind: 'ValueAnimation', classes: ['ValueAnimation'] },
          ),
        )
      case 'VideoTexture':
        return VideoTexture.wrap(
          SdkReturn.check(
            this.native.GetResource('VideoTexture', name, ...options),
            'ResourceCache:GetResource .emmylua/ResourceCache.d.lua:13 #1',
            { kind: 'VideoTexture', classes: ['VideoTexture'] },
          ),
        )
      case 'VoxelModel':
        return VoxelModel.wrap(
          SdkReturn.check(
            this.native.GetResource('VoxelModel', name, ...options),
            'ResourceCache:GetResource .emmylua/ResourceCache.d.lua:13 #1',
            { kind: 'VoxelModel', classes: ['VoxelModel'] },
          ),
        )
      case 'XMLFile':
        return XMLFile.wrap(
          SdkReturn.check(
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
      SdkReturn.check(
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
      callback(Option.fromUndefined(resource).map((v) => Resource.wrap(v)))
    })
  }
  /** Return ResourceCache res refs for uris. */
  public GetResRefsForUris(
    uris: ReadonlyArray<string>,
    ...options: [includeSelf?: boolean]
  ): ReadonlyArray<string> {
    return SdkReturn.check(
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
    return SdkReturn.check(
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
    return SdkReturn.check(
      this.native.ObserveDownloads(onProgress, ...options),
      'ResourceCache:ObserveDownloads .emmylua/ResourceCache.extensions.d.lua:101 #1',
      { kind: 'integer' },
    )
  }
  /** Add ResourceCache resource dir. */
  public AddResourceDir(pathName: string, ...options: [append?: boolean]): boolean {
    return SdkReturn.check(
      this.native.AddResourceDir(pathName, ...options),
      'ResourceCache:AddResourceDir .emmylua/ResourceCache.d.lua:18 #1',
      { kind: 'boolean' },
    )
  }
  /** Release ResourceCache all resources. */
  public ReleaseAllResources(...options: [force?: boolean]): void {
    const [result] = this.native.ReleaseAllResources(...options)
    SdkReturn.check(
      result,
      'ResourceCache:ReleaseAllResources .emmylua/ResourceCache.d.lua:22 #1',
      {
        kind: 'nil',
      },
    )
  }
  /** Reload ResourceCache resource. */
  public ReloadResource(resource: Resource): boolean {
    return SdkReturn.check(
      this.native.ReloadResource(resource.native),
      'ResourceCache:ReloadResource .emmylua/ResourceCache.d.lua:26 #1',
      { kind: 'boolean' },
    )
  }
  /** Reload ResourceCache resource with dependencies. */
  public ReloadResourceWithDependencies(fileName: string): void {
    const [result] = this.native.ReloadResourceWithDependencies(fileName)
    SdkReturn.check(
      result,
      'ResourceCache:ReloadResourceWithDependencies .emmylua/ResourceCache.d.lua:30 #1',
      { kind: 'nil' },
    )
  }
  /** Set ResourceCache memory budget. */
  public SetMemoryBudget(typeValue: string, budget: number): void {
    const [result] = this.native.SetMemoryBudget(typeValue, budget)
    SdkReturn.check(result, 'ResourceCache:SetMemoryBudget .emmylua/ResourceCache.d.lua:40 #1', {
      kind: 'nil',
    })
  }
  /** Set ResourceCache auto reload resources. */
  public SetAutoReloadResources(enable: boolean): void {
    const [result] = this.native.SetAutoReloadResources(enable)
    SdkReturn.check(
      result,
      'ResourceCache:SetAutoReloadResources .emmylua/ResourceCache.d.lua:44 #1',
      { kind: 'nil' },
    )
  }
  /** Set ResourceCache return failed resources. */
  public SetReturnFailedResources(enable: boolean): void {
    const [result] = this.native.SetReturnFailedResources(enable)
    SdkReturn.check(
      result,
      'ResourceCache:SetReturnFailedResources .emmylua/ResourceCache.d.lua:48 #1',
      { kind: 'nil' },
    )
  }
  /** Set ResourceCache search packages first. */
  public SetSearchPackagesFirst(value: boolean): void {
    const [result] = this.native.SetSearchPackagesFirst(value)
    SdkReturn.check(
      result,
      'ResourceCache:SetSearchPackagesFirst .emmylua/ResourceCache.d.lua:52 #1',
      { kind: 'nil' },
    )
  }
  /** Set ResourceCache finish background resources milliseconds. */
  public SetFinishBackgroundResourcesMs(ms: number): void {
    const [result] = this.native.SetFinishBackgroundResourcesMs(ms)
    SdkReturn.check(
      result,
      'ResourceCache:SetFinishBackgroundResourcesMs .emmylua/ResourceCache.d.lua:56 #1',
      { kind: 'nil' },
    )
  }
  /** Return ResourceCache file. */
  public GetFile(name: string): File {
    return File.wrap(
      SdkReturn.check(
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
    return Resource.wrap(
      SdkReturn.check(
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
    return Resource.wrap(
      SdkReturn.check(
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
    return SdkReturn.check(
      this.native.BackgroundLoadResource(typeValue, name, ...options),
      'ResourceCache:BackgroundLoadResource .emmylua/ResourceCache.d.lua:77 #1',
      { kind: 'boolean' },
    )
  }
  /** Return ResourceCache number of background load resources. */
  public GetNumBackgroundLoadResources(): number {
    return SdkReturn.check(
      this.native.GetNumBackgroundLoadResources(),
      'ResourceCache:GetNumBackgroundLoadResources .emmylua/ResourceCache.d.lua:80 #1',
      { kind: 'integer' },
    )
  }
  /** Return ResourceCache resource dirs. */
  public GetResourceDirs(): ReadonlyArray<string> {
    return SdkReturn.check(
      this.native.GetResourceDirs(),
      'ResourceCache:GetResourceDirs .emmylua/ResourceCache.d.lua:83 #1',
      { kind: 'array', element: { kind: 'string' } },
    )
  }
  /** 检查给定名称的条目是否存在。 */
  public Exists(name: string): boolean {
    return SdkReturn.check(
      this.native.Exists(name),
      'ResourceCache:Exists .emmylua/ResourceCache.d.lua:87 #1',
      { kind: 'boolean' },
    )
  }
  /** Return ResourceCache total memory use. */
  public GetTotalMemoryUse(): number {
    return SdkReturn.check(
      this.native.GetTotalMemoryUse(),
      'ResourceCache:GetTotalMemoryUse .emmylua/ResourceCache.d.lua:98 #1',
      { kind: 'integer' },
    )
  }
  /** Return ResourceCache resource file name. */
  public GetResourceFileName(name: string): string {
    return SdkReturn.check(
      this.native.GetResourceFileName(name),
      'ResourceCache:GetResourceFileName .emmylua/ResourceCache.d.lua:102 #1',
      { kind: 'string' },
    )
  }
  /** Return ResourceCache auto reload resources. */
  public GetAutoReloadResources(): boolean {
    return SdkReturn.check(
      this.native.GetAutoReloadResources(),
      'ResourceCache:GetAutoReloadResources .emmylua/ResourceCache.d.lua:105 #1',
      { kind: 'boolean' },
    )
  }
  /** Return ResourceCache return failed resources. */
  public GetReturnFailedResources(): boolean {
    return SdkReturn.check(
      this.native.GetReturnFailedResources(),
      'ResourceCache:GetReturnFailedResources .emmylua/ResourceCache.d.lua:108 #1',
      { kind: 'boolean' },
    )
  }
  /** Return ResourceCache search packages first. */
  public GetSearchPackagesFirst(): boolean {
    return SdkReturn.check(
      this.native.GetSearchPackagesFirst(),
      'ResourceCache:GetSearchPackagesFirst .emmylua/ResourceCache.d.lua:111 #1',
      { kind: 'boolean' },
    )
  }
  /** Return ResourceCache finish background resources milliseconds. */
  public GetFinishBackgroundResourcesMs(): number {
    return SdkReturn.check(
      this.native.GetFinishBackgroundResourcesMs(),
      'ResourceCache:GetFinishBackgroundResourcesMs .emmylua/ResourceCache.d.lua:114 #1',
      { kind: 'integer' },
    )
  }
  /** Return ResourceCache preferred resource dir. */
  public GetPreferredResourceDir(path: string): string {
    return SdkReturn.check(
      this.native.GetPreferredResourceDir(path),
      'ResourceCache:GetPreferredResourceDir .emmylua/ResourceCache.d.lua:118 #1',
      { kind: 'string' },
    )
  }
  /** Sanitate resource name on ResourceCache using name. */
  public SanitateResourceName(name: string): string {
    return SdkReturn.check(
      this.native.SanitateResourceName(name),
      'ResourceCache:SanitateResourceName .emmylua/ResourceCache.d.lua:122 #1',
      { kind: 'string' },
    )
  }
  /** Sanitate resource dir name on ResourceCache using name. */
  public SanitateResourceDirName(name: string): string {
    return SdkReturn.check(
      this.native.SanitateResourceDirName(name),
      'ResourceCache:SanitateResourceDirName .emmylua/ResourceCache.d.lua:126 #1',
      { kind: 'string' },
    )
  }
  /** Release ResourceCache resource. */
  public ReleaseResource(typeValue: string, name: string, ...options: [force?: boolean]): void {
    const [result] = this.native.ReleaseResource(typeValue, name, ...options)
    SdkReturn.check(result, 'ResourceCache:ReleaseResource .emmylua/ResourceCache.d.lua:132 #1', {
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
    return SdkReturn.check(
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
    return SdkReturn.check(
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
    return SdkReturn.check(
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
    return SdkReturn.check(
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
    return SdkReturn.check(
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
    return SdkReturn.check(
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
    return SdkReturn.check(
      this.native.GetMemoryBudget(typeValue),
      'ResourceCache:GetMemoryBudget .emmylua/ResourceCache.d.lua:91 #1',
      { kind: 'integer' },
    )
  }

  /** Return ResourceCache memory use. */
  public GetMemoryUse(typeValue: string): number {
    return SdkReturn.check(
      this.native.GetMemoryUse(typeValue),
      'ResourceCache:GetMemoryUse .emmylua/ResourceCache.d.lua:95 #1',
      { kind: 'integer' },
    )
  }
  /** Set ResourceCache memory budget by hash. */
  public SetMemoryBudgetByHash(typeValue: StringHash, budget: number): void {
    const [result] = this.native.SetMemoryBudget(typeValue.native, budget)
    SdkReturn.check(result, 'ResourceCache:SetMemoryBudget .emmylua/ResourceCache.d.lua:35 #1', {
      kind: 'nil',
    })
  }

  /** Return cache. */
  public static getInstance(): ResourceCache {
    return ResourceCache.wrap(
      SdkReturn.check(Raw.GetCache(), 'GetCache .emmylua/ResourceCache.d.lua:137 #1', {
        kind: 'ResourceCache',
        classes: ['ResourceCache'],
      }),
    )
  }

  /** 全局资源缓存，按资源类型和名称加载或取回资源。 */
  public static readonly instance: ResourceCache = ResourceCache.wrap(Raw.cache)
}

/**
 * 可由资源缓存按名称查找的引擎资源。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class Resource {
  declare private readonly __Resource: never
  /** 通过父类读取同一引擎对象的继承成员。 */
  public get base(): EngineObject {
    return EngineObject.wrap(this.native)
  }
  /** @internal */
  public readonly native: Raw.Resource
  private constructor(value: Raw.Resource) {
    this.native = value
  }
  /** @internal */
  public static wrap(value: Raw.Resource): Resource {
    return new Resource(value)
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
    return SdkReturn.check(
      this.native.Load(fileName),
      'Resource:Load .emmylua/Resource.d.lua:16 #1',
      { kind: 'boolean' },
    )
  }
  /** 保存Resource 的数据。 */
  public Save(fileName: string): boolean {
    return SdkReturn.check(
      this.native.Save(fileName),
      'Resource:Save .emmylua/Resource.d.lua:24 #1',
      { kind: 'boolean' },
    )
  }
  /** 返回当前对象的名称。 */
  public GetName(): string {
    return SdkReturn.check(
      this.native.GetName(),
      'Resource:GetName .emmylua/Resource.d.lua:27 #1',
      {
        kind: 'string',
      },
    )
  }
  /** Return Resource memory use. */
  public GetMemoryUse(): number {
    return SdkReturn.check(
      this.native.GetMemoryUse(),
      'Resource:GetMemoryUse .emmylua/Resource.d.lua:33 #1',
      { kind: 'integer' },
    )
  }
  /** Load Resource by deserializer. */
  public LoadByDeserializer(source: Deserializer): boolean {
    return SdkReturn.check(
      this.native.Load(source.native),
      'Resource:Load .emmylua/Resource.d.lua:12 #1',
      { kind: 'boolean' },
    )
  }
  /** Save Resource by serializer. */
  public SaveBySerializer(dest: Serializer): boolean {
    return SdkReturn.check(
      this.native.Save(dest.native),
      'Resource:Save .emmylua/Resource.d.lua:20 #1',
      { kind: 'boolean' },
    )
  }
  /** 名称的哈希值。 */
  public get nameHash(): StringHash {
    const hash = this.native.nameHash
    return typeof hash === 'string' ? StringHash.create(hash) : StringHash.wrap(hash)
  }

  /** Return Resource name hash. */
  public GetNameHash(): StringHash {
    const hash = SdkReturn.check(
      this.native.GetNameHash(),
      'Resource:GetNameHash .emmylua/Resource.d.lua:30 #1',
      {
        kind: 'union',
        alternatives: [{ kind: 'StringHash', classes: ['StringHash'] }, { kind: 'string' }],
      },
    )
    return typeof hash === 'string' ? StringHash.create(hash) : StringHash.wrap(hash)
  }
}

/**
 * Texture，继承自 ResourceWithMetadata。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class Texture {
  declare private readonly __Texture: never
  /** 通过父类读取同一引擎对象的继承成员。 */
  public get base(): ResourceWithMetadata {
    return ResourceWithMetadata.wrap(this.native)
  }
  /** @internal */
  public readonly native: Raw.Texture
  private constructor(value: Raw.Texture) {
    this.native = value
  }
  /** @internal */
  public static wrap(value: Raw.Texture): Texture {
    return new Texture(value)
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
    return Color.wrap(this.native.borderColor)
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
    return Texture.wrap(this.native.backupTexture)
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
    SdkReturn.check(result, 'Texture:SetComputeWrite .emmylua/Texture.d.lua:26 #1', { kind: 'nil' })
  }
  /** Return the requested allocation flag; set it before SetSize to enable storage-image writes. */
  public IsComputeWrite(): boolean {
    return SdkReturn.check(
      this.native.IsComputeWrite(),
      'Texture:IsComputeWrite .emmylua/Texture.d.lua:30 #1',
      { kind: 'boolean' },
    )
  }
  /** Set Texture number of levels. */
  public SetNumLevels(levels: number): void {
    const [result] = this.native.SetNumLevels(levels)
    SdkReturn.check(result, 'Texture:SetNumLevels .emmylua/Texture.d.lua:34 #1', { kind: 'nil' })
  }
  /** Set Texture filter mode. */
  public SetFilterMode(filter: number): void {
    const [result] = this.native.SetFilterMode(filter)
    SdkReturn.check(result, 'Texture:SetFilterMode .emmylua/Texture.d.lua:38 #1', { kind: 'nil' })
  }
  /** Set Texture address mode. */
  public SetAddressMode(coord: number, address: number): void {
    const [result] = this.native.SetAddressMode(coord, address)
    SdkReturn.check(result, 'Texture:SetAddressMode .emmylua/Texture.d.lua:43 #1', { kind: 'nil' })
  }
  /** Set Texture anisotropy. */
  public SetAnisotropy(level: number): void {
    const [result] = this.native.SetAnisotropy(level)
    SdkReturn.check(result, 'Texture:SetAnisotropy .emmylua/Texture.d.lua:47 #1', { kind: 'nil' })
  }
  /** Set Texture border color. */
  public SetBorderColor(color: Color): void {
    const [result] = this.native.SetBorderColor(color.native)
    SdkReturn.check(result, 'Texture:SetBorderColor .emmylua/Texture.d.lua:51 #1', { kind: 'nil' })
  }
  /** Enable depth comparison sampling for a shadow texture. */
  public SetShadowCompare(enable: boolean): void {
    const [result] = this.native.SetShadowCompare(enable)
    SdkReturn.check(result, 'Texture:SetShadowCompare .emmylua/Texture.d.lua:56 #1', {
      kind: 'nil',
    })
  }
  /** Set Texture SRGB. */
  public SetSRGB(enable: boolean): void {
    const [result] = this.native.SetSRGB(enable)
    SdkReturn.check(result, 'Texture:SetSRGB .emmylua/Texture.d.lua:60 #1', {
      kind: 'nil',
    })
  }
  /** Set Texture backup texture. */
  public SetBackupTexture(texture: Texture): void {
    const [result] = this.native.SetBackupTexture(texture.native)
    SdkReturn.check(result, 'Texture:SetBackupTexture .emmylua/Texture.d.lua:64 #1', {
      kind: 'nil',
    })
  }
  /** Set Texture mips to skip. */
  public SetMipsToSkip(quality: number, toSkip: number): void {
    const [result] = this.native.SetMipsToSkip(quality, toSkip)
    SdkReturn.check(result, 'Texture:SetMipsToSkip .emmylua/Texture.d.lua:69 #1', { kind: 'nil' })
  }
  /** Return Texture format. */
  public GetFormat(): number {
    return SdkReturn.check(
      this.native.GetFormat(),
      'Texture:GetFormat .emmylua/Texture.d.lua:72 #1',
      { kind: 'integer' },
    )
  }
  /** 判断是否使用了压缩格式。 */
  public IsCompressed(): boolean {
    return SdkReturn.check(
      this.native.IsCompressed(),
      'Texture:IsCompressed .emmylua/Texture.d.lua:75 #1',
      { kind: 'boolean' },
    )
  }
  /** Return Texture levels. */
  public GetLevels(): number {
    return SdkReturn.check(
      this.native.GetLevels(),
      'Texture:GetLevels .emmylua/Texture.d.lua:78 #1',
      { kind: 'integer' },
    )
  }
  /** 返回水平方向的尺寸。 */
  public GetWidth(): number {
    return SdkReturn.check(
      this.native.GetWidth(),
      'Texture:GetWidth .emmylua/Texture.d.lua:81 #1',
      {
        kind: 'integer',
      },
    )
  }
  /** 返回垂直方向的尺寸。 */
  public GetHeight(): number {
    return SdkReturn.check(
      this.native.GetHeight(),
      'Texture:GetHeight .emmylua/Texture.d.lua:84 #1',
      { kind: 'integer' },
    )
  }
  /** Return Texture filter mode. */
  public GetFilterMode(): number {
    return SdkReturn.check(
      this.native.GetFilterMode(),
      'Texture:GetFilterMode .emmylua/Texture.d.lua:87 #1',
      { kind: 'integer' },
    )
  }
  /** Return Texture address mode. */
  public GetAddressMode(coord: number): number {
    return SdkReturn.check(
      this.native.GetAddressMode(coord),
      'Texture:GetAddressMode .emmylua/Texture.d.lua:91 #1',
      { kind: 'integer' },
    )
  }
  /** Return Texture anisotropy. */
  public GetAnisotropy(): number {
    return SdkReturn.check(
      this.native.GetAnisotropy(),
      'Texture:GetAnisotropy .emmylua/Texture.d.lua:94 #1',
      { kind: 'integer' },
    )
  }
  /** Return Texture border color. */
  public GetBorderColor(): Color {
    return Color.wrap(
      SdkReturn.check(
        this.native.GetBorderColor(),
        'Texture:GetBorderColor .emmylua/Texture.d.lua:97 #1',
        { kind: 'Color', classes: ['Color'] },
      ),
    )
  }
  /** Return whether depth comparison sampling is enabled. */
  public GetShadowCompare(): boolean {
    return SdkReturn.check(
      this.native.GetShadowCompare(),
      'Texture:GetShadowCompare .emmylua/Texture.d.lua:101 #1',
      { kind: 'boolean' },
    )
  }
  /** Return Texture SRGB. */
  public GetSRGB(): boolean {
    return SdkReturn.check(this.native.GetSRGB(), 'Texture:GetSRGB .emmylua/Texture.d.lua:104 #1', {
      kind: 'boolean',
    })
  }
  /** Return Texture multi sample. */
  public GetMultiSample(): number {
    return SdkReturn.check(
      this.native.GetMultiSample(),
      'Texture:GetMultiSample .emmylua/Texture.d.lua:107 #1',
      { kind: 'integer' },
    )
  }
  /** Return Texture auto resolve. */
  public GetAutoResolve(): boolean {
    return SdkReturn.check(
      this.native.GetAutoResolve(),
      'Texture:GetAutoResolve .emmylua/Texture.d.lua:110 #1',
      { kind: 'boolean' },
    )
  }
  /** 判断是否需要重新解析渲染结果。 */
  public IsResolveDirty(): boolean {
    return SdkReturn.check(
      this.native.IsResolveDirty(),
      'Texture:IsResolveDirty .emmylua/Texture.d.lua:113 #1',
      { kind: 'boolean' },
    )
  }
  /** Return Texture levels dirty. */
  public GetLevelsDirty(): boolean {
    return SdkReturn.check(
      this.native.GetLevelsDirty(),
      'Texture:GetLevelsDirty .emmylua/Texture.d.lua:116 #1',
      { kind: 'boolean' },
    )
  }
  /** Return Texture backup texture. */
  public GetBackupTexture(): Texture {
    return Texture.wrap(
      SdkReturn.check(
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
    return SdkReturn.check(
      this.native.GetMipsToSkip(quality),
      'Texture:GetMipsToSkip .emmylua/Texture.d.lua:123 #1',
      { kind: 'integer' },
    )
  }
  /** Return Texture level width. */
  public GetLevelWidth(level: number): number {
    return SdkReturn.check(
      this.native.GetLevelWidth(level),
      'Texture:GetLevelWidth .emmylua/Texture.d.lua:127 #1',
      { kind: 'integer' },
    )
  }
  /** Return Texture level height. */
  public GetLevelHeight(level: number): number {
    return SdkReturn.check(
      this.native.GetLevelHeight(level),
      'Texture:GetLevelHeight .emmylua/Texture.d.lua:131 #1',
      { kind: 'integer' },
    )
  }
  /** Return Texture usage. */
  public GetUsage(): number {
    return SdkReturn.check(
      this.native.GetUsage(),
      'Texture:GetUsage .emmylua/Texture.d.lua:134 #1',
      { kind: 'integer' },
    )
  }
  /** Return Texture data size. */
  public GetDataSize(width: number, height: number): number {
    return SdkReturn.check(
      this.native.GetDataSize(width, height),
      'Texture:GetDataSize .emmylua/Texture.d.lua:139 #1',
      { kind: 'integer' },
    )
  }
  /** Return Texture row data size. */
  public GetRowDataSize(width: number): number {
    return SdkReturn.check(
      this.native.GetRowDataSize(width),
      'Texture:GetRowDataSize .emmylua/Texture.d.lua:143 #1',
      { kind: 'integer' },
    )
  }
  /** Return Texture components. */
  public GetComponents(): number {
    return SdkReturn.check(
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
    callback: (this: void, success: boolean, image: Image) => void,
  ): void {
    const [result] = this.native.GetDataAsync(level, (ok, image) => {
      callback(ok, Image.wrap(image))
      return undefined
    })
    SdkReturn.check(result, 'Texture:GetDataAsync .emmylua/Texture.d.lua:153 #1', { kind: 'nil' })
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
    callback: (this: void, success: boolean, image: CPUTexture) => void,
  ): void {
    const [result] = this.native.GetDataAsyncCPU(level, (ok, image) => {
      callback(ok, CPUTexture.wrap(image))
      return undefined
    })
    SdkReturn.check(result, 'Texture:GetDataAsyncCPU .emmylua/Texture.d.lua:161 #1', {
      kind: 'nil',
    })
  }
}

/**
 * 可从图像加载或用作渲染目标的二维纹理。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class Texture2D {
  declare private readonly __Texture2D: never
  /** 通过父类读取同一引擎对象的继承成员。 */
  public get base(): Texture {
    return Texture.wrap(this.native)
  }
  /** @internal */
  public readonly native: Raw.Texture2D
  private constructor(value: Raw.Texture2D) {
    this.native = value
  }
  /** @internal */
  public static wrap(value: Raw.Texture2D): Texture2D {
    return new Texture2D(value)
  }
  /** Set Texture2D size. */
  public SetSize(
    width: number,
    height: number,
    format: number,
    ...options: [usage?: number, multiSample?: number, autoResolve?: boolean]
  ): boolean {
    return SdkReturn.check(
      this.native.SetSize(width, height, format, ...options),
      'Texture2D:SetSize .emmylua/Texture2D.d.lua:20 #1',
      { kind: 'boolean' },
    )
  }
  /** Set Texture2D data. */
  public SetData(image: Image, ...options: [useAlpha?: boolean]): boolean {
    return SdkReturn.check(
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
      callback(Option.fromUndefined(image).map((v) => Image.wrap(v)))
      return undefined
    })
    SdkReturn.check(result, 'Texture2D:GetImageAsync .emmylua/Texture2D.d.lua:38 #1', {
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
      SdkReturn.check(this.native.GetImage(), 'Texture2D:GetImage .emmylua/Texture2D.d.lua:31 #1', {
        kind: 'union',
        alternatives: [{ kind: 'Image', classes: ['Image'] }, { kind: 'nil' }],
      }),
    ).map((v) => Image.wrap(v))
  }
  /** 创建使用默认参数的 Texture2D。 */
  public static construct(): Texture2D {
    return Texture2D.wrap(
      SdkReturn.check(Raw.Texture2D.new(), 'Texture2D.new .emmylua/Texture2D.d.lua:11 #1', {
        kind: 'Texture2D',
        classes: ['Texture2D', 'VideoTexture'],
      }),
    )
  }

  /** 创建使用默认参数的 Texture2D。 */
  public static create(): Texture2D {
    return Texture2D.wrap(
      SdkReturn.check(Raw.Texture2D(), 'Texture2D .emmylua/Texture2D.d.lua:7 #1', {
        kind: 'Texture2D',
        classes: ['Texture2D', 'VideoTexture'],
      }),
    )
  }
}

/**
 * Image，继承自 Resource。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class Image {
  declare private readonly __Image: never
  /** 通过父类读取同一引擎对象的继承成员。 */
  public get base(): Resource {
    return Resource.wrap(this.native)
  }
  /** @internal */
  public readonly native: Raw.Image
  private constructor(value: Raw.Image) {
    this.native = value
  }
  /** @internal */
  public static wrap(value: Raw.Image): Image {
    return new Image(value)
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
    return SdkReturn.check(
      this.native.SetSize(width, height, components),
      'Image:SetSize .emmylua/Image.d.lua:49 #1',
      { kind: 'boolean' },
    )
  }
  /** Set Image pixel. */
  public SetPixel(x: number, y: number, color: Color): void {
    const [result] = this.native.SetPixel(x, y, color.native)
    SdkReturn.check(result, 'Image:SetPixel .emmylua/Image.d.lua:62 #1', { kind: 'nil' })
  }
  /** Set Image pixel int. */
  public SetPixelInt(x: number, y: number, uintColor: number): void {
    const [result] = this.native.SetPixelInt(x, y, uintColor)
    SdkReturn.check(result, 'Image:SetPixelInt .emmylua/Image.d.lua:75 #1', { kind: 'nil' })
  }
  /** Load Image color LUT. */
  public LoadColorLUT(fileName: string): boolean {
    return SdkReturn.check(
      this.native.LoadColorLUT(fileName),
      'Image:LoadColorLUT .emmylua/Image.d.lua:90 #1',
      { kind: 'boolean' },
    )
  }
  /** Flip horizontal on Image. */
  public FlipHorizontal(): boolean {
    return SdkReturn.check(
      this.native.FlipHorizontal(),
      'Image:FlipHorizontal .emmylua/Image.d.lua:93 #1',
      { kind: 'boolean' },
    )
  }
  /** Flip vertical on Image. */
  public FlipVertical(): boolean {
    return SdkReturn.check(
      this.native.FlipVertical(),
      'Image:FlipVertical .emmylua/Image.d.lua:96 #1',
      { kind: 'boolean' },
    )
  }
  /** 调整当前对象的尺寸。 */
  public Resize(width: number, height: number): boolean {
    return SdkReturn.check(
      this.native.Resize(width, height),
      'Image:Resize .emmylua/Image.d.lua:101 #1',
      { kind: 'boolean' },
    )
  }
  /** 清空当前内容。 */
  public Clear(color: Color): void {
    const [result] = this.native.Clear(color.native)
    SdkReturn.check(result, 'Image:Clear .emmylua/Image.d.lua:105 #1', {
      kind: 'nil',
    })
  }
  /** Clear Image int. */
  public ClearInt(uintColor: number): void {
    const [result] = this.native.ClearInt(uintColor)
    SdkReturn.check(result, 'Image:ClearInt .emmylua/Image.d.lua:109 #1', {
      kind: 'nil',
    })
  }
  /** Save Image BMP. */
  public SaveBMP(fileName: string): boolean {
    return SdkReturn.check(
      this.native.SaveBMP(fileName),
      'Image:SaveBMP .emmylua/Image.d.lua:113 #1',
      { kind: 'boolean' },
    )
  }
  /** Save Image PNG. */
  public SavePNG(fileName: string): boolean {
    return SdkReturn.check(
      this.native.SavePNG(fileName),
      'Image:SavePNG .emmylua/Image.d.lua:117 #1',
      { kind: 'boolean' },
    )
  }
  /** Save Image TGA. */
  public SaveTGA(fileName: string): boolean {
    return SdkReturn.check(
      this.native.SaveTGA(fileName),
      'Image:SaveTGA .emmylua/Image.d.lua:121 #1',
      { kind: 'boolean' },
    )
  }
  /** Save Image JPG. */
  public SaveJPG(fileName: string, quality: number): boolean {
    return SdkReturn.check(
      this.native.SaveJPG(fileName, quality),
      'Image:SaveJPG .emmylua/Image.d.lua:126 #1',
      { kind: 'boolean' },
    )
  }
  /** Save Image DDS. */
  public SaveDDS(fileName: string): boolean {
    return SdkReturn.check(
      this.native.SaveDDS(fileName),
      'Image:SaveDDS .emmylua/Image.d.lua:130 #1',
      { kind: 'boolean' },
    )
  }
  /** Save Image WEBP. */
  public SaveWEBP(fileName: string, ...options: [compression?: number]): boolean {
    return SdkReturn.check(
      this.native.SaveWEBP(fileName, ...options),
      'Image:SaveWEBP .emmylua/Image.d.lua:135 #1',
      { kind: 'boolean' },
    )
  }
  /** Return Image pixel. */
  public GetPixel(x: number, y: number): Color {
    return Color.wrap(
      SdkReturn.check(this.native.GetPixel(x, y), 'Image:GetPixel .emmylua/Image.d.lua:140 #1', {
        kind: 'Color',
        classes: ['Color'],
      }),
    )
  }
  /** Return Image pixel int. */
  public GetPixelInt(x: number, y: number): number {
    return SdkReturn.check(
      this.native.GetPixelInt(x, y),
      'Image:GetPixelInt .emmylua/Image.d.lua:151 #1',
      { kind: 'integer' },
    )
  }
  /** Return Image pixel bilinear. */
  public GetPixelBilinear(x: number, y: number): Color {
    return Color.wrap(
      SdkReturn.check(
        this.native.GetPixelBilinear(x, y),
        'Image:GetPixelBilinear .emmylua/Image.d.lua:162 #1',
        { kind: 'Color', classes: ['Color'] },
      ),
    )
  }
  /** Return Image pixel trilinear. */
  public GetPixelTrilinear(x: number, y: number, z: number): Color {
    return Color.wrap(
      SdkReturn.check(
        this.native.GetPixelTrilinear(x, y, z),
        'Image:GetPixelTrilinear .emmylua/Image.d.lua:168 #1',
        { kind: 'Color', classes: ['Color'] },
      ),
    )
  }
  /** 返回水平方向的尺寸。 */
  public GetWidth(): number {
    return SdkReturn.check(this.native.GetWidth(), 'Image:GetWidth .emmylua/Image.d.lua:171 #1', {
      kind: 'integer',
    })
  }
  /** 返回垂直方向的尺寸。 */
  public GetHeight(): number {
    return SdkReturn.check(this.native.GetHeight(), 'Image:GetHeight .emmylua/Image.d.lua:174 #1', {
      kind: 'integer',
    })
  }
  /** Return Image depth. */
  public GetDepth(): number {
    return SdkReturn.check(this.native.GetDepth(), 'Image:GetDepth .emmylua/Image.d.lua:177 #1', {
      kind: 'integer',
    })
  }
  /** Return Image components. */
  public GetComponents(): number {
    return SdkReturn.check(
      this.native.GetComponents(),
      'Image:GetComponents .emmylua/Image.d.lua:180 #1',
      { kind: 'integer' },
    )
  }
  /** 判断是否使用了压缩格式。 */
  public IsCompressed(): boolean {
    return SdkReturn.check(
      this.native.IsCompressed(),
      'Image:IsCompressed .emmylua/Image.d.lua:183 #1',
      { kind: 'boolean' },
    )
  }
  /** Return Image compressed format. */
  public GetCompressedFormat(): number {
    return SdkReturn.check(
      this.native.GetCompressedFormat(),
      'Image:GetCompressedFormat .emmylua/Image.d.lua:186 #1',
      { kind: 'integer' },
    )
  }
  /** Return Image number of compressed levels. */
  public GetNumCompressedLevels(): number {
    return SdkReturn.check(
      this.native.GetNumCompressedLevels(),
      'Image:GetNumCompressedLevels .emmylua/Image.d.lua:189 #1',
      { kind: 'integer' },
    )
  }
  /** Return Image subimage. */
  public GetSubimage(rect: IntRect): Image {
    return Image.wrap(
      SdkReturn.check(
        this.native.GetSubimage(rect.native),
        'Image:GetSubimage .emmylua/Image.d.lua:193 #1',
        { kind: 'Image', classes: ['Image'] },
      ),
    )
  }
  /** Set Image subimage. */
  public SetSubimage(image: Image, rect: IntRect): boolean {
    return SdkReturn.check(
      this.native.SetSubimage(image.native, rect.native),
      'Image:SetSubimage .emmylua/Image.d.lua:198 #1',
      { kind: 'boolean' },
    )
  }
  /** 判断是否为立方体贴图。 */
  public IsCubemap(): boolean {
    return SdkReturn.check(this.native.IsCubemap(), 'Image:IsCubemap .emmylua/Image.d.lua:201 #1', {
      kind: 'boolean',
    })
  }
  /** 判断是否为数组。 */
  public IsArray(): boolean {
    return SdkReturn.check(this.native.IsArray(), 'Image:IsArray .emmylua/Image.d.lua:204 #1', {
      kind: 'boolean',
    })
  }
  /** 判断是否使用 sRGB 色彩空间。 */
  public IsSRGB(): boolean {
    return SdkReturn.check(this.native.IsSRGB(), 'Image:IsSRGB .emmylua/Image.d.lua:207 #1', {
      kind: 'boolean',
    })
  }
  /** Check for alpha channel on Image. */
  public HasAlphaChannel(): boolean {
    return SdkReturn.check(
      this.native.HasAlphaChannel(),
      'Image:HasAlphaChannel .emmylua/Image.d.lua:210 #1',
      { kind: 'boolean' },
    )
  }
  /** 创建使用默认参数的 Image。 */
  public static construct(): Image {
    return Image.wrap(
      SdkReturn.check(Raw.Image.new(), 'Image.new .emmylua/Image.d.lua:43 #1', {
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
    return SdkReturn.check(
      this.native.SetSize(width, height, depth, components),
      'Image:SetSize .emmylua/Image.d.lua:56 #1',
      { kind: 'boolean' },
    )
  }

  /** Set Image pixel by color. */
  public SetPixelByColor(x: number, y: number, z: number, color: Color): void {
    const [result] = this.native.SetPixel(x, y, z, color.native)
    SdkReturn.check(result, 'Image:SetPixel .emmylua/Image.d.lua:69 #1', { kind: 'nil' })
  }

  /** Set Image pixel int3D. */
  public SetPixelInt3D(x: number, y: number, z: number, uintColor: number): void {
    const [result] = this.native.SetPixelInt(x, y, z, uintColor)
    SdkReturn.check(result, 'Image:SetPixelInt .emmylua/Image.d.lua:82 #1', { kind: 'nil' })
  }

  /** Load Image color LUT by deserializer. */
  public LoadColorLUTByDeserializer(source: Deserializer): boolean {
    return SdkReturn.check(
      this.native.LoadColorLUT(source.native),
      'Image:LoadColorLUT .emmylua/Image.d.lua:86 #1',
      { kind: 'boolean' },
    )
  }

  /** Return Image pixel3D. */
  public GetPixel3D(x: number, y: number, z: number): Color {
    return Color.wrap(
      SdkReturn.check(this.native.GetPixel(x, y, z), 'Image:GetPixel .emmylua/Image.d.lua:146 #1', {
        kind: 'Color',
        classes: ['Color'],
      }),
    )
  }

  /** Return Image pixel int3D. */
  public GetPixelInt3D(x: number, y: number, z: number): number {
    return SdkReturn.check(
      this.native.GetPixelInt(x, y, z),
      'Image:GetPixelInt .emmylua/Image.d.lua:157 #1',
      { kind: 'integer' },
    )
  }

  /** 创建使用默认参数的 Image。 */
  public static create(): Image {
    return Image.wrap(
      SdkReturn.check(Raw.Image(), 'Image .emmylua/Image.d.lua:30 #1', {
        kind: 'Image',
        classes: ['Image'],
      }),
    )
  }
}

/**
 * 控制音频输出、混音总线和监听器。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class Audio {
  declare private readonly __Audio: never
  /** 通过父类读取同一引擎对象的继承成员。 */
  public get base(): EngineObject {
    return EngineObject.wrap(this.native)
  }
  /** @internal */
  public readonly native: Raw.Audio
  private constructor(value: Raw.Audio) {
    this.native = value
  }
  /** @internal */
  public static wrap(value: Raw.Audio): Audio {
    return new Audio(value)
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
    return SdkReturn.check(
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
    return SdkReturn.check(this.native.Play(), 'Audio:Play .emmylua/Audio.d.lua:24 #1', {
      kind: 'boolean',
    })
  }
  /** Stop mixing without releasing the initialized output device. */
  public Stop(): void {
    const [result] = this.native.Stop()
    SdkReturn.check(result, 'Audio:Stop .emmylua/Audio.d.lua:28 #1', { kind: 'nil' })
  }
  /**
   * Set the linear master gain for a sound type. Values are clamped to [0, 1].
   * Use SOUND_MASTER, SOUND_EFFECT, SOUND_AMBIENT, SOUND_VOICE, or SOUND_MUSIC.
   */
  public SetMasterGain(typeValue: string, gain: number): void {
    const [result] = this.native.SetMasterGain(typeValue, gain)
    SdkReturn.check(result, 'Audio:SetMasterGain .emmylua/Audio.d.lua:35 #1', { kind: 'nil' })
  }
  /** Pause all sound sources whose sound type matches type. This does not stop the output device. */
  public PauseSoundType(typeValue: string): void {
    const [result] = this.native.PauseSoundType(typeValue)
    SdkReturn.check(result, 'Audio:PauseSoundType .emmylua/Audio.d.lua:40 #1', { kind: 'nil' })
  }
  /** Resume sound sources whose sound type matches type. */
  public ResumeSoundType(typeValue: string): void {
    const [result] = this.native.ResumeSoundType(typeValue)
    SdkReturn.check(result, 'Audio:ResumeSoundType .emmylua/Audio.d.lua:45 #1', { kind: 'nil' })
  }
  /** Clear all sound-type pauses. This does not unlock a browser AudioContext or start a stopped device. */
  public ResumeAll(): void {
    const [result] = this.native.ResumeAll()
    SdkReturn.check(result, 'Audio:ResumeAll .emmylua/Audio.d.lua:49 #1', {
      kind: 'nil',
    })
  }
  /** Stop every registered source currently playing the specified sound resource. */
  public StopSound(sound: Sound): void {
    const [result] = this.native.StopSound(sound.native)
    SdkReturn.check(result, 'Audio:StopSound .emmylua/Audio.d.lua:60 #1', { kind: 'nil' })
  }
  /**
   * Set the bus a mixer bus outputs to. A bus is a sound type (SoundSource:SetSoundType, custom names allowed);
   * every bus outputs to "Master" by default and "Master" outputs to the device. An empty target means no direct
   * output, so the bus only feeds its sends. Returns false (and logs an error) for "Master" as the bus and for routes
   * that form a cycle. Applies from the next mixing fragment.
   */
  public SetBusOutput(bus: string, target: string): boolean {
    return SdkReturn.check(
      this.native.SetBusOutput(bus, target),
      'Audio:SetBusOutput .emmylua/Audio.d.lua:69 #1',
      { kind: 'boolean' },
    )
  }
  /** Return the bus a mixer bus outputs to; empty for none and for "Master". */
  public GetBusOutput(bus: string): string {
    return SdkReturn.check(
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
    return SdkReturn.check(
      this.native.AddBusEffect(bus, effect.native),
      'Audio:AddBusEffect .emmylua/Audio.d.lua:81 #1',
      { kind: 'boolean' },
    )
  }
  /** Remove an effect from the chain of a mixer bus. Returns false if it is not on that bus. */
  public RemoveBusEffect(bus: string, effect: AudioEffect): boolean {
    return SdkReturn.check(
      this.native.RemoveBusEffect(bus, effect.native),
      'Audio:RemoveBusEffect .emmylua/Audio.d.lua:87 #1',
      { kind: 'boolean' },
    )
  }
  /** Remove all effects from the chain of a mixer bus. */
  public ClearBusEffects(bus: string): void {
    const [result] = this.native.ClearBusEffects(bus)
    SdkReturn.check(result, 'Audio:ClearBusEffects .emmylua/Audio.d.lua:92 #1', { kind: 'nil' })
  }
  /** Return the number of effects on a mixer bus. */
  public GetNumBusEffects(bus: string): number {
    return SdkReturn.check(
      this.native.GetNumBusEffects(bus),
      'Audio:GetNumBusEffects .emmylua/Audio.d.lua:97 #1',
      { kind: 'integer' },
    )
  }
  /** Return an effect of a mixer bus by index (from 0) as its own class, or Option.None(). */
  public GetBusEffect(bus: string, index: number): Option<AudioEffect> {
    return Option.fromUndefined(
      SdkReturn.check(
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
    ).map((v) => AudioEffect.wrap(v))
  }
  /**
   * Send a mixer bus, after its effects, to another bus with a gain of 0 or more (0 removes the send), in addition
   * to its output; for example to feed a reverb bus. Changing the gain of an existing send is cheap enough for every
   * frame and ramps over 128 frames. Returns false for "Master" as the bus and for routes that form a cycle.
   */
  public SetBusSend(bus: string, target: string, gain: number): boolean {
    return SdkReturn.check(
      this.native.SetBusSend(bus, target, gain),
      'Audio:SetBusSend .emmylua/Audio.d.lua:112 #1',
      { kind: 'boolean' },
    )
  }
  /** Return the gain of a send between mixer buses, 0 if none. */
  public GetBusSend(bus: string, target: string): number {
    return SdkReturn.check(
      this.native.GetBusSend(bus, target),
      'Audio:GetBusSend .emmylua/Audio.d.lua:118 #1',
      { kind: 'number' },
    )
  }
  /** Return bytes per mixed output frame (typically 2 for mono or 4 for stereo 16-bit output). */
  public GetSampleSize(): number {
    return SdkReturn.check(
      this.native.GetSampleSize(),
      'Audio:GetSampleSize .emmylua/Audio.d.lua:122 #1',
      { kind: 'integer' },
    )
  }
  /** Return the actual output mix rate selected by the backend, in Hz. */
  public GetMixRate(): number {
    return SdkReturn.check(
      this.native.GetMixRate(),
      'Audio:GetMixRate .emmylua/Audio.d.lua:126 #1',
      { kind: 'integer' },
    )
  }
  /** Return whether sample interpolation is enabled for source mixing. */
  public GetInterpolation(): boolean {
    return SdkReturn.check(
      this.native.GetInterpolation(),
      'Audio:GetInterpolation .emmylua/Audio.d.lua:130 #1',
      { kind: 'boolean' },
    )
  }
  /** Return whether the initialized output device has two channels. */
  public IsStereo(): boolean {
    return SdkReturn.check(this.native.IsStereo(), 'Audio:IsStereo .emmylua/Audio.d.lua:134 #1', {
      kind: 'boolean',
    })
  }
  /** Return whether the output device is currently mixing. This is not a browser AudioContext state query. */
  public IsPlaying(): boolean {
    return SdkReturn.check(this.native.IsPlaying(), 'Audio:IsPlaying .emmylua/Audio.d.lua:138 #1', {
      kind: 'boolean',
    })
  }
  /** Return whether an output device is initialized. An initialized device may still be stopped or suspended by the host. */
  public IsInitialized(): boolean {
    return SdkReturn.check(
      this.native.IsInitialized(),
      'Audio:IsInitialized .emmylua/Audio.d.lua:142 #1',
      { kind: 'boolean' },
    )
  }
  /** Return whether an explicit master gain entry exists for the sound type. */
  public HasMasterGain(typeValue: string): boolean {
    return SdkReturn.check(
      this.native.HasMasterGain(typeValue),
      'Audio:HasMasterGain .emmylua/Audio.d.lua:147 #1',
      { kind: 'boolean' },
    )
  }
  /** Return the explicit gain for a sound type. Unknown types return 1; source mixing separately applies SOUND_MASTER. */
  public GetMasterGain(typeValue: string): number {
    return SdkReturn.check(
      this.native.GetMasterGain(typeValue),
      'Audio:GetMasterGain .emmylua/Audio.d.lua:152 #1',
      { kind: 'number' },
    )
  }
  /** Return whether the sound type is currently paused. */
  public IsSoundTypePaused(typeValue: string): boolean {
    return SdkReturn.check(
      this.native.IsSoundTypePaused(typeValue),
      'Audio:IsSoundTypePaused .emmylua/Audio.d.lua:157 #1',
      { kind: 'boolean' },
    )
  }

  /** Return audio. */
  public static getInstance(): Audio {
    return Audio.wrap(
      SdkReturn.check(Raw.GetAudio(), 'GetAudio .emmylua/Audio.d.lua:172 #1', {
        kind: 'Audio',
        classes: ['Audio'],
      }),
    )
  }

  /** 控制音频输出、混音总线和监听器。 */
  public static readonly instance: Audio = Audio.wrap(Raw.audio)
}

/**
 * Audio effect，继承自 RefCounted。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class AudioEffect {
  declare private readonly __AudioEffect: never
  /** 通过父类读取同一引擎对象的继承成员。 */
  public get base(): RefCounted {
    return RefCounted.wrap(this.native)
  }
  /** @internal */
  public readonly native: Raw.AudioEffect
  private constructor(value: Raw.AudioEffect) {
    this.native = value
  }
  /** @internal */
  public static wrap(value: Raw.AudioEffect): AudioEffect {
    return new AudioEffect(value)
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
    SdkReturn.check(result, 'AudioEffect:SetEnabled .emmylua/AudioEffect.d.lua:13 #1', {
      kind: 'nil',
    })
  }
  /** Return whether the effect processes its bus. */
  public IsEnabled(): boolean {
    return SdkReturn.check(
      this.native.IsEnabled(),
      'AudioEffect:IsEnabled .emmylua/AudioEffect.d.lua:17 #1',
      { kind: 'boolean' },
    )
  }
  /** Return whether the effect is on a bus. */
  public IsAttached(): boolean {
    return SdkReturn.check(
      this.native.IsAttached(),
      'AudioEffect:IsAttached .emmylua/AudioEffect.d.lua:21 #1',
      { kind: 'boolean' },
    )
  }
}

/**
 * Sound，继承自 ResourceWithMetadata。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class Sound {
  declare private readonly __Sound: never
  /** 通过父类读取同一引擎对象的继承成员。 */
  public get base(): ResourceWithMetadata {
    return ResourceWithMetadata.wrap(this.native)
  }
  private static readonly objects = new WeakMap<Raw.Sound, Sound>()
  /** @internal */
  public readonly native: Raw.Sound
  private constructor(value: Raw.Sound) {
    this.native = value
  }
  /** @internal */
  public static wrap(value: Raw.Sound): Sound {
    const existing = Sound.objects.get(value)
    if (existing !== undefined) return existing
    const sound = new Sound(value)
    Sound.objects.set(value, sound)
    return sound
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
    return SdkReturn.check(
      this.native.LoadRaw(fileName),
      'Sound:LoadRaw .emmylua/Sound.d.lua:28 #1',
      { kind: 'boolean' },
    )
  }
  /** Load WAV data from a file path. */
  public LoadWav(fileName: string): boolean {
    return SdkReturn.check(
      this.native.LoadWav(fileName),
      'Sound:LoadWav .emmylua/Sound.d.lua:38 #1',
      { kind: 'boolean' },
    )
  }
  /** Load Ogg Vorbis data from a file path. */
  public LoadOggVorbis(fileName: string): boolean {
    return SdkReturn.check(
      this.native.LoadOggVorbis(fileName),
      'Sound:LoadOggVorbis .emmylua/Sound.d.lua:48 #1',
      { kind: 'boolean' },
    )
  }
  /** Load MP3 data from a file path. */
  public LoadMp3(fileName: string): boolean {
    return SdkReturn.check(
      this.native.LoadMp3(fileName),
      'Sound:LoadMp3 .emmylua/Sound.d.lua:58 #1',
      { kind: 'boolean' },
    )
  }
  /** Allocate uncompressed sound data. This resets the sound to one-shot raw data. */
  public SetSize(dataSize: number): void {
    const [result] = this.native.SetSize(dataSize)
    SdkReturn.check(result, 'Sound:SetSize .emmylua/Sound.d.lua:63 #1', {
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
    SdkReturn.check(result, 'Sound:SetFormat .emmylua/Sound.d.lua:72 #1', { kind: 'nil' })
  }
  /** Enable or disable looping. Enabling uses the entire sound as the loop range. */
  public SetLooped(enable: boolean): void {
    const [result] = this.native.SetLooped(enable)
    SdkReturn.check(result, 'Sound:SetLooped .emmylua/Sound.d.lua:77 #1', {
      kind: 'nil',
    })
  }
  /**
   * Set the loop range for uncompressed data. Offsets are bytes and are aligned to sample boundaries.
   * For compressed data, the range is not used; the decoded stream is either looped or not.
   */
  public SetLoop(repeatOffset: number, endOffset: number): void {
    const [result] = this.native.SetLoop(repeatOffset, endOffset)
    SdkReturn.check(result, 'Sound:SetLoop .emmylua/Sound.d.lua:84 #1', { kind: 'nil' })
  }
  /** Rebuild interpolation safety samples after modifying raw data or loop boundaries. */
  public FixInterpolation(): void {
    const [result] = this.native.FixInterpolation()
    SdkReturn.check(result, 'Sound:FixInterpolation .emmylua/Sound.d.lua:88 #1', { kind: 'nil' })
  }
  /** Return the sound length in seconds. */
  public GetLength(): number {
    return SdkReturn.check(this.native.GetLength(), 'Sound:GetLength .emmylua/Sound.d.lua:92 #1', {
      kind: 'number',
    })
  }
  /** Return the raw data size in bytes. */
  public GetDataSize(): number {
    return SdkReturn.check(
      this.native.GetDataSize(),
      'Sound:GetDataSize .emmylua/Sound.d.lua:96 #1',
      { kind: 'integer' },
    )
  }
  /** Return bytes per interleaved sample frame (1 or 2 bytes per channel sample, multiplied by channel count). */
  public GetSampleSize(): number {
    return SdkReturn.check(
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
    return SdkReturn.check(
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
    return SdkReturn.check(
      this.native.GetIntFrequency(),
      'Sound:GetIntFrequency .emmylua/Sound.d.lua:108 #1',
      { kind: 'integer' },
    )
  }
  /** Return whether playback loops. */
  public IsLooped(): boolean {
    return SdkReturn.check(this.native.IsLooped(), 'Sound:IsLooped .emmylua/Sound.d.lua:112 #1', {
      kind: 'boolean',
    })
  }
  /** Return whether samples use 16-bit encoding. */
  public IsSixteenBit(): boolean {
    return SdkReturn.check(
      this.native.IsSixteenBit(),
      'Sound:IsSixteenBit .emmylua/Sound.d.lua:116 #1',
      { kind: 'boolean' },
    )
  }
  /** Return whether samples have two interleaved channels. */
  public IsStereo(): boolean {
    return SdkReturn.check(this.native.IsStereo(), 'Sound:IsStereo .emmylua/Sound.d.lua:120 #1', {
      kind: 'boolean',
    })
  }
  /** Return whether the resource is compressed and decoded through a streaming decoder. */
  public IsCompressed(): boolean {
    return SdkReturn.check(
      this.native.IsCompressed(),
      'Sound:IsCompressed .emmylua/Sound.d.lua:124 #1',
      { kind: 'boolean' },
    )
  }
  /** 创建使用默认参数的 Sound。 */
  public static construct(): Sound {
    return Sound.wrap(
      SdkReturn.check(Raw.Sound.new(), 'Sound.new .emmylua/Sound.d.lua:18 #1', {
        kind: 'Sound',
        classes: ['Sound'],
      }),
    )
  }
  /** Load raw bytes. Raw data keeps the Sound object's current format; call SetFormat explicitly because raw bytes do not carry format metadata. */
  public LoadRawByDeserializer(source: Deserializer): boolean {
    return SdkReturn.check(
      this.native.LoadRaw(source.native),
      'Sound:LoadRaw .emmylua/Sound.d.lua:23 #1',
      { kind: 'boolean' },
    )
  }

  /** Load an uncompressed WAV resource and read its format from the file header. */
  public LoadWavByDeserializer(source: Deserializer): boolean {
    return SdkReturn.check(
      this.native.LoadWav(source.native),
      'Sound:LoadWav .emmylua/Sound.d.lua:33 #1',
      { kind: 'boolean' },
    )
  }

  /** Load Ogg Vorbis data. Decoding is performed while the sound is played. */
  public LoadOggVorbisByDeserializer(source: Deserializer): boolean {
    return SdkReturn.check(
      this.native.LoadOggVorbis(source.native),
      'Sound:LoadOggVorbis .emmylua/Sound.d.lua:43 #1',
      { kind: 'boolean' },
    )
  }

  /** Load MP3 data. Decoding is performed while the sound is played. */
  public LoadMp3ByDeserializer(source: Deserializer): boolean {
    return SdkReturn.check(
      this.native.LoadMp3(source.native),
      'Sound:LoadMp3 .emmylua/Sound.d.lua:53 #1',
      { kind: 'boolean' },
    )
  }

  /** 创建使用默认参数的 Sound。 */
  public static create(): Sound {
    return Sound.wrap(
      SdkReturn.check(Raw.Sound(), 'Sound .emmylua/Sound.d.lua:6 #1', {
        kind: 'Sound',
        classes: ['Sound'],
      }),
    )
  }
}

/**
 * 查询目录、文件及路径，执行文件系统操作。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class FileSystem {
  declare private readonly __FileSystem: never
  /** 通过父类读取同一引擎对象的继承成员。 */
  public get base(): EngineObject {
    return EngineObject.wrap(this.native)
  }
  /** @internal */
  public readonly native: Raw.FileSystem
  private constructor(value: Raw.FileSystem) {
    this.native = value
  }
  /** @internal */
  public static wrap(value: Raw.FileSystem): FileSystem {
    return new FileSystem(value)
  }
  /** Set FileSystem current dir. */
  public SetCurrentDir(pathName: string): boolean {
    return SdkReturn.check(
      this.native.SetCurrentDir(pathName),
      'FileSystem:SetCurrentDir .emmylua/FileSystem.d.lua:9 #1',
      { kind: 'boolean' },
    )
  }
  /** Create a directory and any missing parents. If existOk is false, an existing target is an error. */
  public CreateDir(pathName: string, ...options: [existOk?: boolean]): boolean {
    return SdkReturn.check(
      this.native.CreateDir(pathName, ...options),
      'FileSystem:CreateDir .emmylua/FileSystem.d.lua:15 #1',
      { kind: 'boolean' },
    )
  }
  /** Set FileSystem execute console commands. */
  public SetExecuteConsoleCommands(enable: boolean): void {
    const [result] = this.native.SetExecuteConsoleCommands(enable)
    SdkReturn.check(
      result,
      'FileSystem:SetExecuteConsoleCommands .emmylua/FileSystem.d.lua:19 #1',
      {
        kind: 'nil',
      },
    )
  }
  /** 执行系统命令并返回执行结果。 */
  public SystemCommand(commandLine: string, ...options: [redirectStdOutToLog?: boolean]): number {
    return SdkReturn.check(
      this.native.SystemCommand(commandLine, ...options),
      'FileSystem:SystemCommand .emmylua/FileSystem.d.lua:24 #1',
      { kind: 'integer' },
    )
  }
  /** System run on FileSystem using fileName, argumentsValue. */
  public SystemRun(fileName: string, argumentsValue: ReadonlyArray<string>): number {
    return SdkReturn.check(
      this.native.SystemRun(fileName, argumentsValue),
      'FileSystem:SystemRun .emmylua/FileSystem.d.lua:29 #1',
      { kind: 'integer' },
    )
  }
  /** System command async on FileSystem using commandLine. */
  public SystemCommandAsync(commandLine: string): number {
    return SdkReturn.check(
      this.native.SystemCommandAsync(commandLine),
      'FileSystem:SystemCommandAsync .emmylua/FileSystem.d.lua:33 #1',
      { kind: 'integer' },
    )
  }
  /** System run async on FileSystem using fileName, argumentsValue. */
  public SystemRunAsync(fileName: string, argumentsValue: ReadonlyArray<string>): number {
    return SdkReturn.check(
      this.native.SystemRunAsync(fileName, argumentsValue),
      'FileSystem:SystemRunAsync .emmylua/FileSystem.d.lua:38 #1',
      { kind: 'integer' },
    )
  }
  /** 用系统关联的应用打开指定路径。 */
  public SystemOpen(fileName: string, ...options: [mode?: string]): boolean {
    return SdkReturn.check(
      this.native.SystemOpen(fileName, ...options),
      'FileSystem:SystemOpen .emmylua/FileSystem.d.lua:43 #1',
      { kind: 'boolean' },
    )
  }
  /** 将源文件复制到指定位置。 */
  public Copy(srcFileName: string, destFileName: string): boolean {
    return SdkReturn.check(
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
    return SdkReturn.check(
      this.native.Rename(srcFileName, destFileName, ...options),
      'FileSystem:Rename .emmylua/FileSystem.d.lua:55 #1',
      { kind: 'boolean' },
    )
  }
  /** 删除FileSystem 的数据。 */
  public Delete(fileName: string): boolean {
    return SdkReturn.check(
      this.native.Delete(fileName),
      'FileSystem:Delete .emmylua/FileSystem.d.lua:59 #1',
      { kind: 'boolean' },
    )
  }
  /** Set FileSystem last modified time. */
  public SetLastModifiedTime(fileName: string, newTime: number): boolean {
    return SdkReturn.check(
      this.native.SetLastModifiedTime(fileName, newTime),
      'FileSystem:SetLastModifiedTime .emmylua/FileSystem.d.lua:64 #1',
      { kind: 'boolean' },
    )
  }
  /** Return FileSystem current dir. */
  public GetCurrentDir(): string {
    return SdkReturn.check(
      this.native.GetCurrentDir(),
      'FileSystem:GetCurrentDir .emmylua/FileSystem.d.lua:67 #1',
      { kind: 'string' },
    )
  }
  /** Return FileSystem execute console commands. */
  public GetExecuteConsoleCommands(): boolean {
    return SdkReturn.check(
      this.native.GetExecuteConsoleCommands(),
      'FileSystem:GetExecuteConsoleCommands .emmylua/FileSystem.d.lua:70 #1',
      { kind: 'boolean' },
    )
  }
  /** Check for registered paths on FileSystem. */
  public HasRegisteredPaths(): boolean {
    return SdkReturn.check(
      this.native.HasRegisteredPaths(),
      'FileSystem:HasRegisteredPaths .emmylua/FileSystem.d.lua:73 #1',
      { kind: 'boolean' },
    )
  }
  /** Check FileSystem access. */
  public CheckAccess(pathName: string): boolean {
    return SdkReturn.check(
      this.native.CheckAccess(pathName),
      'FileSystem:CheckAccess .emmylua/FileSystem.d.lua:77 #1',
      { kind: 'boolean' },
    )
  }
  /** Return FileSystem last modified time. */
  public GetLastModifiedTime(fileName: string): number {
    return SdkReturn.check(
      this.native.GetLastModifiedTime(fileName),
      'FileSystem:GetLastModifiedTime .emmylua/FileSystem.d.lua:81 #1',
      { kind: 'integer' },
    )
  }
  /** 检查给定路径是否指向已有文件。 */
  public FileExists(fileName: string): boolean {
    return SdkReturn.check(
      this.native.FileExists(fileName),
      'FileSystem:FileExists .emmylua/FileSystem.d.lua:85 #1',
      { kind: 'boolean' },
    )
  }
  /** 检查给定目录是否存在。 */
  public DirExists(pathName: string): boolean {
    return SdkReturn.check(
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
    return SdkReturn.check(
      this.native.ScanDir(pathName, filter, flags, recursive),
      'FileSystem:ScanDir .emmylua/FileSystem.d.lua:96 #1',
      { kind: 'array', element: { kind: 'string' } },
    )
  }
  /** Return FileSystem program dir. */
  public GetProgramDir(): string {
    return SdkReturn.check(
      this.native.GetProgramDir(),
      'FileSystem:GetProgramDir .emmylua/FileSystem.d.lua:99 #1',
      { kind: 'string' },
    )
  }
  /** Return FileSystem user documents dir. */
  public GetUserDocumentsDir(): string {
    return SdkReturn.check(
      this.native.GetUserDocumentsDir(),
      'FileSystem:GetUserDocumentsDir .emmylua/FileSystem.d.lua:102 #1',
      { kind: 'string' },
    )
  }
  /** Return FileSystem app preferences dir. */
  public GetAppPreferencesDir(org: string, app: string): string {
    return SdkReturn.check(
      this.native.GetAppPreferencesDir(org, app),
      'FileSystem:GetAppPreferencesDir .emmylua/FileSystem.d.lua:107 #1',
      { kind: 'string' },
    )
  }
  /** Return FileSystem temporary dir. */
  public GetTemporaryDir(): string {
    return SdkReturn.check(
      this.native.GetTemporaryDir(),
      'FileSystem:GetTemporaryDir .emmylua/FileSystem.d.lua:110 #1',
      { kind: 'string' },
    )
  }
  /** Check for persistent FS on FileSystem. */
  public HasPersistentFS(): boolean {
    return SdkReturn.check(
      this.native.HasPersistentFS(),
      'FileSystem:HasPersistentFS .emmylua/FileSystem.d.lua:113 #1',
      { kind: 'boolean' },
    )
  }

  /** Return file system. */
  public static getInstance(): FileSystem {
    return FileSystem.wrap(
      SdkReturn.check(Raw.GetFileSystem(), 'GetFileSystem .emmylua/FileSystem.d.lua:169 #1', {
        kind: 'FileSystem',
        classes: ['FileSystem'],
      }),
    )
  }

  /** 查询目录、文件及路径，执行文件系统操作。 */
  public static readonly instance: FileSystem = FileSystem.wrap(Raw.fileSystem)
}

/**
 * 定义网格使用的渲染技术、纹理和着色器参数。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class Material {
  declare private readonly __Material: never
  /** 通过父类读取同一引擎对象的继承成员。 */
  public get base(): Resource {
    return Resource.wrap(this.native)
  }
  /** @internal */
  public readonly native: Raw.Material
  private constructor(value: Raw.Material) {
    this.native = value
  }
  /** @internal */
  public static wrap(value: Raw.Material): Material {
    return new Material(value)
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
    SdkReturn.check(result, 'Material:SetNumTechniques .emmylua/Material.d.lua:31 #1', {
      kind: 'nil',
    })
  }
  /** Set Material surface shader. */
  public SetSurfaceShader(resourceName: string): boolean {
    return SdkReturn.check(
      this.native.SetSurfaceShader(resourceName),
      'Material:SetSurfaceShader .emmylua/Material.d.lua:46 #1',
      { kind: 'boolean' },
    )
  }
  /** Set Material vertex shader defines. */
  public SetVertexShaderDefines(defines: string): void {
    const [result] = this.native.SetVertexShaderDefines(defines)
    SdkReturn.check(result, 'Material:SetVertexShaderDefines .emmylua/Material.d.lua:50 #1', {
      kind: 'nil',
    })
  }
  /** Set Material pixel shader defines. */
  public SetPixelShaderDefines(defines: string): void {
    const [result] = this.native.SetPixelShaderDefines(defines)
    SdkReturn.check(result, 'Material:SetPixelShaderDefines .emmylua/Material.d.lua:54 #1', {
      kind: 'nil',
    })
  }
  /** Set Material shader parameter animation wrap mode. */
  public SetShaderParameterAnimationWrapMode(name: string, wrapMode: number): void {
    const [result] = this.native.SetShaderParameterAnimationWrapMode(name, wrapMode)
    SdkReturn.check(
      result,
      'Material:SetShaderParameterAnimationWrapMode .emmylua/Material.d.lua:75 #1',
      { kind: 'nil' },
    )
  }
  /** Set Material shader parameter animation speed. */
  public SetShaderParameterAnimationSpeed(name: string, speed: number): void {
    const [result] = this.native.SetShaderParameterAnimationSpeed(name, speed)
    SdkReturn.check(
      result,
      'Material:SetShaderParameterAnimationSpeed .emmylua/Material.d.lua:80 #1',
      { kind: 'nil' },
    )
  }
  /** 绑定绘制所用的纹理资源。 */
  public SetTexture(unit: number, texture: Texture): void {
    const [result] = this.native.SetTexture(unit, texture.native)
    SdkReturn.check(result, 'Material:SetTexture .emmylua/Material.d.lua:85 #1', { kind: 'nil' })
  }
  /** Set Material surface texture. */
  public SetSurfaceTexture(sourceName: string, texture: Texture): boolean {
    return SdkReturn.check(
      this.native.SetSurfaceTexture(sourceName, texture.native),
      'Material:SetSurfaceTexture .emmylua/Material.d.lua:90 #1',
      { kind: 'boolean' },
    )
  }
  /** Set Material UV transform. */
  public SetUVTransform(offset: Vector2, rotation: number, repeat_: Vector2): void {
    const [result] = this.native.SetUVTransform(offset.native, rotation, repeat_.native)
    SdkReturn.check(result, 'Material:SetUVTransform .emmylua/Material.d.lua:96 #1', {
      kind: 'nil',
    })
  }
  /** Set Material UV tiling. */
  public SetUVTiling(tiling: Vector2): void {
    const [result] = this.native.SetUVTiling(tiling.native)
    SdkReturn.check(result, 'Material:SetUVTiling .emmylua/Material.d.lua:106 #1', { kind: 'nil' })
  }
  /** Set Material UV offset. */
  public SetUVOffset(offset: Vector2): void {
    const [result] = this.native.SetUVOffset(offset.native)
    SdkReturn.check(result, 'Material:SetUVOffset .emmylua/Material.d.lua:110 #1', { kind: 'nil' })
  }
  /** Set Material UV speed. */
  public SetUVSpeed(speed: Vector2): void {
    const [result] = this.native.SetUVSpeed(speed.native)
    SdkReturn.check(result, 'Material:SetUVSpeed .emmylua/Material.d.lua:114 #1', { kind: 'nil' })
  }
  /** Set Material tex rotation. */
  public SetTexRotation(rotate: number): void {
    const [result] = this.native.SetTexRotation(rotate)
    SdkReturn.check(result, 'Material:SetTexRotation .emmylua/Material.d.lua:118 #1', {
      kind: 'nil',
    })
  }
  /** Return Material UV tiling. */
  public GetUVTiling(): Vector2 {
    return Vector2.wrap(
      SdkReturn.check(
        this.native.GetUVTiling(),
        'Material:GetUVTiling .emmylua/Material.d.lua:121 #1',
        { kind: 'Vector2', classes: ['Vector2'] },
      ),
    )
  }
  /** Return Material UV offset. */
  public GetUVOffset(): Vector2 {
    return Vector2.wrap(
      SdkReturn.check(
        this.native.GetUVOffset(),
        'Material:GetUVOffset .emmylua/Material.d.lua:124 #1',
        { kind: 'Vector2', classes: ['Vector2'] },
      ),
    )
  }
  /** Return Material UV speed. */
  public GetUVSpeed(): Vector2 {
    return Vector2.wrap(
      SdkReturn.check(
        this.native.GetUVSpeed(),
        'Material:GetUVSpeed .emmylua/Material.d.lua:127 #1',
        { kind: 'Vector2', classes: ['Vector2'] },
      ),
    )
  }
  /** Return Material tex rotation. */
  public GetTexRotation(): number {
    return SdkReturn.check(
      this.native.GetTexRotation(),
      'Material:GetTexRotation .emmylua/Material.d.lua:130 #1',
      { kind: 'number' },
    )
  }
  /** Set Material cull mode. */
  public SetCullMode(mode: number): void {
    const [result] = this.native.SetCullMode(mode)
    SdkReturn.check(result, 'Material:SetCullMode .emmylua/Material.d.lua:134 #1', { kind: 'nil' })
  }
  /** Set Material shadow cull mode. */
  public SetShadowCullMode(mode: number): void {
    const [result] = this.native.SetShadowCullMode(mode)
    SdkReturn.check(result, 'Material:SetShadowCullMode .emmylua/Material.d.lua:138 #1', {
      kind: 'nil',
    })
  }
  /** Set Material fill mode. */
  public SetFillMode(mode: number): void {
    const [result] = this.native.SetFillMode(mode)
    SdkReturn.check(result, 'Material:SetFillMode .emmylua/Material.d.lua:142 #1', { kind: 'nil' })
  }
  /** Set Material alpha to coverage. */
  public SetAlphaToCoverage(enable: boolean): void {
    const [result] = this.native.SetAlphaToCoverage(enable)
    SdkReturn.check(result, 'Material:SetAlphaToCoverage .emmylua/Material.d.lua:150 #1', {
      kind: 'nil',
    })
  }
  /** Set Material line anti alias. */
  public SetLineAntiAlias(enable: boolean): void {
    const [result] = this.native.SetLineAntiAlias(enable)
    SdkReturn.check(result, 'Material:SetLineAntiAlias .emmylua/Material.d.lua:154 #1', {
      kind: 'nil',
    })
  }
  /**
   * Set Material render order.
   * @param renderOrder - unsigned char
   */
  public SetRenderOrder(renderOrder: number): void {
    const [result] = this.native.SetRenderOrder(renderOrder)
    SdkReturn.check(result, 'Material:SetRenderOrder .emmylua/Material.d.lua:158 #1', {
      kind: 'nil',
    })
  }
  /** Set Material occlusion. */
  public SetOcclusion(enable: boolean): void {
    const [result] = this.native.SetOcclusion(enable)
    SdkReturn.check(result, 'Material:SetOcclusion .emmylua/Material.d.lua:162 #1', { kind: 'nil' })
  }
  /** Remove Material shader parameter. */
  public RemoveShaderParameter(name: string): void {
    const [result] = this.native.RemoveShaderParameter(name)
    SdkReturn.check(result, 'Material:RemoveShaderParameter .emmylua/Material.d.lua:170 #1', {
      kind: 'nil',
    })
  }
  /** Clear Material shader parameters. */
  public ClearShaderParameters(): void {
    const [result] = this.native.ClearShaderParameters()
    SdkReturn.check(result, 'Material:ClearShaderParameters .emmylua/Material.d.lua:173 #1', {
      kind: 'nil',
    })
  }
  /** Clear Material unused shader parameters. */
  public ClearUnusedShaderParameters(): void {
    const [result] = this.native.ClearUnusedShaderParameters()
    SdkReturn.check(result, 'Material:ClearUnusedShaderParameters .emmylua/Material.d.lua:176 #1', {
      kind: 'nil',
    })
  }
  /** 将当前状态以 JSON 格式写入目标。 */
  public SaveJSON(dest: JSONValue): boolean {
    return SdkReturn.check(
      this.native.SaveJSON(dest.native),
      'Material:SaveJSON .emmylua/Material.d.lua:180 #1',
      { kind: 'boolean' },
    )
  }
  /** 从 JSON 数据恢复当前状态。 */
  public LoadJSON(source: JSONValue): boolean {
    return SdkReturn.check(
      this.native.LoadJSON(source.native),
      'Material:LoadJSON .emmylua/Material.d.lua:188 #1',
      { kind: 'boolean' },
    )
  }
  /** Release Material shaders. */
  public ReleaseShaders(): void {
    const [result] = this.native.ReleaseShaders()
    SdkReturn.check(result, 'Material:ReleaseShaders .emmylua/Material.d.lua:191 #1', {
      kind: 'nil',
    })
  }
  /** 创建当前对象的副本。 */
  public Clone(...options: [cloneName?: string]): Material {
    return Material.wrap(
      SdkReturn.check(
        this.native.Clone(...options),
        'Material:Clone .emmylua/Material.d.lua:195 #1',
        { kind: 'Material', classes: ['Material'] },
      ),
    )
  }
  /** Sort Material techniques. */
  public SortTechniques(): void {
    const [result] = this.native.SortTechniques()
    SdkReturn.check(result, 'Material:SortTechniques .emmylua/Material.d.lua:198 #1', {
      kind: 'nil',
    })
  }
  /** Mark Material for aux view. */
  public MarkForAuxView(frameNumber: number): void {
    const [result] = this.native.MarkForAuxView(frameNumber)
    SdkReturn.check(result, 'Material:MarkForAuxView .emmylua/Material.d.lua:202 #1', {
      kind: 'nil',
    })
  }
  /** Return Material number of techniques. */
  public GetNumTechniques(): number {
    return SdkReturn.check(
      this.native.GetNumTechniques(),
      'Material:GetNumTechniques .emmylua/Material.d.lua:205 #1',
      { kind: 'integer' },
    )
  }
  /** 读取绑定的纹理资源。 */
  public GetTexture(unit: number): Texture {
    return Texture.wrap(
      SdkReturn.check(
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
    return Texture.wrap(
      SdkReturn.check(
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
    return SdkReturn.check(
      this.native.GetVertexShaderDefines(),
      'Material:GetVertexShaderDefines .emmylua/Material.d.lua:228 #1',
      { kind: 'string' },
    )
  }
  /** Return Material pixel shader defines. */
  public GetPixelShaderDefines(): string {
    return SdkReturn.check(
      this.native.GetPixelShaderDefines(),
      'Material:GetPixelShaderDefines .emmylua/Material.d.lua:231 #1',
      { kind: 'string' },
    )
  }
  /** Return Material shader parameter animation wrap mode. */
  public GetShaderParameterAnimationWrapMode(name: string): number {
    return SdkReturn.check(
      this.native.GetShaderParameterAnimationWrapMode(name),
      'Material:GetShaderParameterAnimationWrapMode .emmylua/Material.d.lua:239 #1',
      { kind: 'integer' },
    )
  }
  /** Return Material shader parameter animation speed. */
  public GetShaderParameterAnimationSpeed(name: string): number {
    return SdkReturn.check(
      this.native.GetShaderParameterAnimationSpeed(name),
      'Material:GetShaderParameterAnimationSpeed .emmylua/Material.d.lua:243 #1',
      { kind: 'number' },
    )
  }
  /** Return Material cull mode. */
  public GetCullMode(): number {
    return SdkReturn.check(
      this.native.GetCullMode(),
      'Material:GetCullMode .emmylua/Material.d.lua:246 #1',
      { kind: 'integer' },
    )
  }
  /** Return Material shadow cull mode. */
  public GetShadowCullMode(): number {
    return SdkReturn.check(
      this.native.GetShadowCullMode(),
      'Material:GetShadowCullMode .emmylua/Material.d.lua:249 #1',
      { kind: 'integer' },
    )
  }
  /** Return Material fill mode. */
  public GetFillMode(): number {
    return SdkReturn.check(
      this.native.GetFillMode(),
      'Material:GetFillMode .emmylua/Material.d.lua:252 #1',
      { kind: 'integer' },
    )
  }
  /** Return Material alpha to coverage. */
  public GetAlphaToCoverage(): boolean {
    return SdkReturn.check(
      this.native.GetAlphaToCoverage(),
      'Material:GetAlphaToCoverage .emmylua/Material.d.lua:258 #1',
      { kind: 'boolean' },
    )
  }
  /** Return Material line anti alias. */
  public GetLineAntiAlias(): boolean {
    return SdkReturn.check(
      this.native.GetLineAntiAlias(),
      'Material:GetLineAntiAlias .emmylua/Material.d.lua:261 #1',
      { kind: 'boolean' },
    )
  }
  /** Return Material render order. */
  public GetRenderOrder(): number {
    return SdkReturn.check(
      this.native.GetRenderOrder(),
      'Material:GetRenderOrder .emmylua/Material.d.lua:264 #1',
      { kind: 'number' },
    )
  }
  /** Return Material occlusion. */
  public GetOcclusion(): boolean {
    return SdkReturn.check(
      this.native.GetOcclusion(),
      'Material:GetOcclusion .emmylua/Material.d.lua:267 #1',
      { kind: 'boolean' },
    )
  }
  /** Return Material specular. */
  public GetSpecular(): boolean {
    return SdkReturn.check(
      this.native.GetSpecular(),
      'Material:GetSpecular .emmylua/Material.d.lua:270 #1',
      { kind: 'boolean' },
    )
  }
  /** The Material depth bias. */
  public get depthBias(): BiasParameters {
    return BiasParameters.wrap(this.native.depthBias)
  }
  /** Set Material technique. */
  public SetTechnique(
    index: number,
    tech: Technique,
    ...options: [qualityLevel?: number, lodDistance?: number]
  ): void {
    const [result] = this.native.SetTechnique(index, tech.native, ...options)
    SdkReturn.check(result, 'Material:SetTechnique .emmylua/Material.d.lua:38 #1', { kind: 'nil' })
  }
  /** Return Material shader parameter. */
  public GetShaderParameter(name: string): Variant {
    return Variant.wrap(
      SdkReturn.check(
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
    SdkReturn.check(result, 'Material:SetShaderParameterAnimation .emmylua/Material.d.lua:70 #1', {
      kind: 'nil',
    })
  }
  /** Set Material depth bias. */
  public SetDepthBias(parameters: BiasParameters): void {
    const [result] = this.native.SetDepthBias(parameters.native)
    SdkReturn.check(result, 'Material:SetDepthBias .emmylua/Material.d.lua:146 #1', { kind: 'nil' })
  }
  /** Return Material technique. */
  public GetTechnique(index: number): Technique {
    return Technique.wrap(
      SdkReturn.check(
        this.native.GetTechnique(index),
        'Material:GetTechnique .emmylua/Material.d.lua:209 #1',
        { kind: 'Technique', classes: ['Technique'] },
      ),
    )
  }
  /** Return Material surface shader. */
  public GetSurfaceShader(): SurfaceShader {
    return SurfaceShader.wrap(
      SdkReturn.check(
        this.native.GetSurfaceShader(),
        'Material:GetSurfaceShader .emmylua/Material.d.lua:212 #1',
        { kind: 'SurfaceShader', classes: ['SurfaceShader'] },
      ),
    )
  }
  /** Return Material pass. */
  public GetPass(index: number, passName: string): Pass {
    return Pass.wrap(
      SdkReturn.check(
        this.native.GetPass(index, passName),
        'Material:GetPass .emmylua/Material.d.lua:217 #1',
        { kind: 'Pass', classes: ['Pass'] },
      ),
    )
  }
  /** Return Material shader parameter animation. */
  public GetShaderParameterAnimation(name: string): ValueAnimation {
    return ValueAnimation.wrap(
      SdkReturn.check(
        this.native.GetShaderParameterAnimation(name),
        'Material:GetShaderParameterAnimation .emmylua/Material.d.lua:235 #1',
        { kind: 'ValueAnimation', classes: ['ValueAnimation'] },
      ),
    )
  }
  /** Return Material depth bias. */
  public GetDepthBias(): BiasParameters {
    return BiasParameters.wrap(
      SdkReturn.check(
        this.native.GetDepthBias(),
        'Material:GetDepthBias .emmylua/Material.d.lua:255 #1',
        { kind: 'BiasParameters', classes: ['BiasParameters'] },
      ),
    )
  }
  /** 创建使用默认参数的 Material。 */
  public static construct(): Material {
    return Material.wrap(
      SdkReturn.check(Raw.Material.new(), 'Material.new .emmylua/Material.d.lua:27 #1', {
        kind: 'Material',
        classes: ['Material'],
      }),
    )
  }
  /** Save Material JSON by file name. */
  public SaveJSONByFileName(fileName: string): boolean {
    return SdkReturn.check(
      this.native.SaveJSON(fileName),
      'Material:SaveJSON .emmylua/Material.d.lua:184 #1',
      { kind: 'boolean' },
    )
  }
  /** Set Material surface shader by surface shader. */
  public SetSurfaceShaderBySurfaceShader(shader: SurfaceShader): boolean {
    return SdkReturn.check(
      this.native.SetSurfaceShader(shader.native),
      'Material:SetSurfaceShader .emmylua/Material.d.lua:42 #1',
      { kind: 'boolean' },
    )
  }

  /** Set Material shader parameter. */
  public SetShaderParameter(name: string, value: Variant): void {
    const [result] = this.native.SetShaderParameter(name, value.native)
    SdkReturn.check(result, 'Material:SetShaderParameter .emmylua/Material.d.lua:59 #1', {
      kind: 'nil',
    })
  }

  /** Set Material UV transform by repeat. */
  public SetUVTransformByRepeat_(offset: Vector2, rotation: number, repeat_: number): void {
    const [result] = this.native.SetUVTransform(offset.native, rotation, repeat_)
    SdkReturn.check(result, 'Material:SetUVTransform .emmylua/Material.d.lua:102 #1', {
      kind: 'nil',
    })
  }

  /** 创建使用默认参数的 Material。 */
  public static create(): Material {
    return Material.wrap(
      SdkReturn.check(Raw.Material(), 'Material .emmylua/Material.d.lua:12 #1', {
        kind: 'Material',
        classes: ['Material'],
      }),
    )
  }
}

/**
 * Model，继承自 ResourceWithMetadata。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class Model {
  declare private readonly __Model: never
  /** 通过父类读取同一引擎对象的继承成员。 */
  public get base(): ResourceWithMetadata {
    return ResourceWithMetadata.wrap(this.native)
  }
  /** @internal */
  public readonly native: Raw.Model
  private constructor(value: Raw.Model) {
    this.native = value
  }
  /** @internal */
  public static wrap(value: Raw.Model): Model {
    return new Model(value)
  }
  /** The Model bounding box. */
  public get boundingBox(): BoundingBox {
    return BoundingBox.wrap(this.native.boundingBox)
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
    return Model.wrap(
      SdkReturn.check(this.native.Clone(...options), 'Model:Clone .emmylua/Model.d.lua:23 #1', {
        kind: 'Model',
        classes: ['Model'],
      }),
    )
  }
  /** Set Model bounding box. */
  public SetBoundingBox(box: BoundingBox): void {
    const [result] = this.native.SetBoundingBox(box.native)
    SdkReturn.check(result, 'Model:SetBoundingBox .emmylua/Model.d.lua:27 #1', { kind: 'nil' })
  }
  /** Set Model number of geometries. */
  public SetNumGeometries(num: number): void {
    const [result] = this.native.SetNumGeometries(num)
    SdkReturn.check(result, 'Model:SetNumGeometries .emmylua/Model.d.lua:41 #1', { kind: 'nil' })
  }
  /** Set Model number of geometry lod levels. */
  public SetNumGeometryLodLevels(index: number, num: number): boolean {
    return SdkReturn.check(
      this.native.SetNumGeometryLodLevels(index, num),
      'Model:SetNumGeometryLodLevels .emmylua/Model.d.lua:46 #1',
      { kind: 'boolean' },
    )
  }
  /** Set Model geometry center. */
  public SetGeometryCenter(index: number, center: Vector3): boolean {
    return SdkReturn.check(
      this.native.SetGeometryCenter(index, center.native),
      'Model:SetGeometryCenter .emmylua/Model.d.lua:57 #1',
      { kind: 'boolean' },
    )
  }
  /** Return Model bounding box. */
  public GetBoundingBox(): BoundingBox {
    return BoundingBox.wrap(
      SdkReturn.check(
        this.native.GetBoundingBox(),
        'Model:GetBoundingBox .emmylua/Model.d.lua:60 #1',
        { kind: 'BoundingBox', classes: ['BoundingBox'] },
      ),
    )
  }
  /** Return Model number of geometries. */
  public GetNumGeometries(): number {
    return SdkReturn.check(
      this.native.GetNumGeometries(),
      'Model:GetNumGeometries .emmylua/Model.d.lua:66 #1',
      { kind: 'integer' },
    )
  }
  /** Return Model number of geometry lod levels. */
  public GetNumGeometryLodLevels(index: number): number {
    return SdkReturn.check(
      this.native.GetNumGeometryLodLevels(index),
      'Model:GetNumGeometryLodLevels .emmylua/Model.d.lua:70 #1',
      { kind: 'integer' },
    )
  }
  /** Return Model geometry center. */
  public GetGeometryCenter(index: number): Vector3 {
    return Vector3.wrap(
      SdkReturn.check(
        this.native.GetGeometryCenter(index),
        'Model:GetGeometryCenter .emmylua/Model.d.lua:79 #1',
        { kind: 'Vector3', classes: ['Vector3'] },
      ),
    )
  }
  /** Return Model number of morphs. */
  public GetNumMorphs(): number {
    return SdkReturn.check(
      this.native.GetNumMorphs(),
      'Model:GetNumMorphs .emmylua/Model.d.lua:82 #1',
      { kind: 'integer' },
    )
  }
  /** Return Model morph range start. */
  public GetMorphRangeStart(bufferIndex: number): number {
    return SdkReturn.check(
      this.native.GetMorphRangeStart(bufferIndex),
      'Model:GetMorphRangeStart .emmylua/Model.d.lua:101 #1',
      { kind: 'integer' },
    )
  }
  /** Return Model morph range count. */
  public GetMorphRangeCount(bufferIndex: number): number {
    return SdkReturn.check(
      this.native.GetMorphRangeCount(bufferIndex),
      'Model:GetMorphRangeCount .emmylua/Model.d.lua:105 #1',
      { kind: 'integer' },
    )
  }
  /** The Model skeleton. */
  public get skeleton(): Skeleton {
    return Skeleton.wrap(this.native.skeleton)
  }
  /** Set Model index buffers. */
  public SetIndexBuffers(buffers: ReadonlyArray<IndexBuffer>): boolean {
    return SdkReturn.check(
      this.native.SetIndexBuffers(buffers.map((v) => v.native)),
      'Model:SetIndexBuffers .emmylua/Model.d.lua:37 #1',
      { kind: 'boolean' },
    )
  }
  /** Set Model geometry. */
  public SetGeometry(index: number, lodLevel: number, geometry: Geometry): boolean {
    return SdkReturn.check(
      this.native.SetGeometry(index, lodLevel, geometry.native),
      'Model:SetGeometry .emmylua/Model.d.lua:52 #1',
      { kind: 'boolean' },
    )
  }
  /** Return Model skeleton. */
  public GetSkeleton(): Skeleton {
    return Skeleton.wrap(
      SdkReturn.check(this.native.GetSkeleton(), 'Model:GetSkeleton .emmylua/Model.d.lua:63 #1', {
        kind: 'Skeleton',
        classes: ['Skeleton'],
      }),
    )
  }
  /** Return Model geometry. */
  public GetGeometry(index: number, lodLevel: number): Geometry {
    return Geometry.wrap(
      SdkReturn.check(
        this.native.GetGeometry(index, lodLevel),
        'Model:GetGeometry .emmylua/Model.d.lua:75 #1',
        { kind: 'Geometry', classes: ['Geometry'] },
      ),
    )
  }
  /** 创建使用默认参数的 Model。 */
  public static construct(): Model {
    return Model.wrap(
      SdkReturn.check(Raw.Model.new(), 'Model.new .emmylua/Model.d.lua:19 #1', {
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
    return SdkReturn.check(
      this.native.SetVertexBuffers(
        buffers.map((item) => item.native),
        morphRangeStarts,
        morphRangeCounts,
      ),
      'Model:SetVertexBuffers .emmylua/__manual_types.d.lua:125 #1',
      { kind: 'boolean' },
    )
  }

  /** 创建使用默认参数的 Model。 */
  public static create(): Model {
    return Model.wrap(
      SdkReturn.check(Raw.Model(), 'Model .emmylua/Model.d.lua:12 #1', {
        kind: 'Model',
        classes: ['Model'],
      }),
    )
  }
}

/**
 * Animation，继承自 ResourceWithMetadata。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class Animation {
  declare private readonly __Animation: never
  /** 通过父类读取同一引擎对象的继承成员。 */
  public get base(): ResourceWithMetadata {
    return ResourceWithMetadata.wrap(this.native)
  }
  /** @internal */
  public readonly native: Raw.Animation
  private constructor(value: Raw.Animation) {
    this.native = value
  }
  /** @internal */
  public static wrap(value: Raw.Animation): Animation {
    return new Animation(value)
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
    SdkReturn.check(result, 'Animation:SetAnimationName .emmylua/Animation.d.lua:72 #1', {
      kind: 'nil',
    })
  }
  /** Set Animation length. */
  public SetLength(length: number): void {
    const [result] = this.native.SetLength(length)
    SdkReturn.check(result, 'Animation:SetLength .emmylua/Animation.d.lua:76 #1', { kind: 'nil' })
  }
  /** Remove Animation track. */
  public RemoveTrack(name: string): boolean {
    return SdkReturn.check(
      this.native.RemoveTrack(name),
      'Animation:RemoveTrack .emmylua/Animation.d.lua:84 #1',
      { kind: 'boolean' },
    )
  }
  /** Remove Animation all tracks. */
  public RemoveAllTracks(): void {
    const [result] = this.native.RemoveAllTracks()
    SdkReturn.check(result, 'Animation:RemoveAllTracks .emmylua/Animation.d.lua:87 #1', {
      kind: 'nil',
    })
  }
  /** Remove Animation trigger. */
  public RemoveTrigger(index: number): void {
    const [result] = this.native.RemoveTrigger(index)
    SdkReturn.check(result, 'Animation:RemoveTrigger .emmylua/Animation.d.lua:106 #1', {
      kind: 'nil',
    })
  }
  /** Remove Animation all triggers. */
  public RemoveAllTriggers(): void {
    const [result] = this.native.RemoveAllTriggers()
    SdkReturn.check(result, 'Animation:RemoveAllTriggers .emmylua/Animation.d.lua:109 #1', {
      kind: 'nil',
    })
  }
  /** 创建当前对象的副本。 */
  public Clone(...options: [cloneName?: string]): Animation {
    return Animation.wrap(
      SdkReturn.check(
        this.native.Clone(...options),
        'Animation:Clone .emmylua/Animation.d.lua:113 #1',
        { kind: 'Animation', classes: ['Animation'] },
      ),
    )
  }
  /** Return Animation animation name. */
  public GetAnimationName(): string {
    return SdkReturn.check(
      this.native.GetAnimationName(),
      'Animation:GetAnimationName .emmylua/Animation.d.lua:116 #1',
      { kind: 'string' },
    )
  }
  /** Return Animation length. */
  public GetLength(): number {
    return SdkReturn.check(
      this.native.GetLength(),
      'Animation:GetLength .emmylua/Animation.d.lua:119 #1',
      { kind: 'number' },
    )
  }
  /** Return Animation number of tracks. */
  public GetNumTracks(): number {
    return SdkReturn.check(
      this.native.GetNumTracks(),
      'Animation:GetNumTracks .emmylua/Animation.d.lua:122 #1',
      { kind: 'integer' },
    )
  }
  /** Return Animation number of triggers. */
  public GetNumTriggers(): number {
    return SdkReturn.check(
      this.native.GetNumTriggers(),
      'Animation:GetNumTriggers .emmylua/Animation.d.lua:137 #1',
      { kind: 'integer' },
    )
  }
  /** Create Animation track. */
  public CreateTrack(name: string): AnimationTrack {
    return AnimationTrack.wrap(
      SdkReturn.check(
        this.native.CreateTrack(name),
        'Animation:CreateTrack .emmylua/Animation.d.lua:80 #1',
        { kind: 'AnimationTrack', classes: ['AnimationTrack'] },
      ),
    )
  }
  /** Set Animation trigger. */
  public SetTrigger(index: number, trigger: AnimationTriggerPoint): void {
    const [result] = this.native.SetTrigger(index, trigger.native)
    SdkReturn.check(result, 'Animation:SetTrigger .emmylua/Animation.d.lua:92 #1', { kind: 'nil' })
  }
  /** Return Animation trigger. */
  public GetTrigger(index: number): AnimationTriggerPoint {
    return AnimationTriggerPoint.wrap(
      SdkReturn.check(
        this.native.GetTrigger(index),
        'Animation:GetTrigger .emmylua/Animation.d.lua:141 #1',
        { kind: 'AnimationTriggerPoint', classes: ['AnimationTriggerPoint'] },
      ),
    )
  }
  /** 创建使用默认参数的 Animation。 */
  public static construct(): Animation {
    return Animation.wrap(
      SdkReturn.check(Raw.Animation.new(), 'Animation.new .emmylua/Animation.d.lua:68 #1', {
        kind: 'Animation',
        classes: ['Animation'],
      }),
    )
  }
  /** Add Animation trigger. */
  public AddTrigger(trigger: AnimationTriggerPoint): void {
    const [result] = this.native.AddTrigger(trigger.native)
    SdkReturn.check(result, 'Animation:AddTrigger .emmylua/Animation.d.lua:96 #1', { kind: 'nil' })
  }
  /** Return Animation track. */
  public GetTrack(name: string): AnimationTrack {
    return AnimationTrack.wrap(
      SdkReturn.check(
        this.native.GetTrack(name),
        'Animation:GetTrack .emmylua/Animation.d.lua:126 #1',
        { kind: 'AnimationTrack', classes: ['AnimationTrack'] },
      ),
    )
  }
  /** Add Animation trigger by time. */
  public AddTriggerByTime(time: number, timeIsNormalized: boolean, data: Variant): void {
    const [result] = this.native.AddTrigger(time, timeIsNormalized, data.native)
    SdkReturn.check(result, 'Animation:AddTrigger .emmylua/Animation.d.lua:102 #1', { kind: 'nil' })
  }

  /** Return Animation track by hash. */
  public GetTrackByHash(nameHash: StringHash): AnimationTrack {
    return AnimationTrack.wrap(
      SdkReturn.check(
        this.native.GetTrack(nameHash.native),
        'Animation:GetTrack .emmylua/Animation.d.lua:130 #1',
        { kind: 'AnimationTrack', classes: ['AnimationTrack'] },
      ),
    )
  }

  /** Return Animation track by index. */
  public GetTrackByIndex(index: number): AnimationTrack {
    return AnimationTrack.wrap(
      SdkReturn.check(
        this.native.GetTrack(index),
        'Animation:GetTrack .emmylua/Animation.d.lua:134 #1',
        { kind: 'AnimationTrack', classes: ['AnimationTrack'] },
      ),
    )
  }

  /** 创建使用默认参数的 Animation。 */
  public static create(): Animation {
    return Animation.wrap(
      SdkReturn.check(Raw.Animation(), 'Animation .emmylua/Animation.d.lua:61 #1', {
        kind: 'Animation',
        classes: ['Animation'],
      }),
    )
  }
}

/**
 * Texture cube，继承自 Texture。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class TextureCube {
  declare private readonly __TextureCube: never
  /** 通过父类读取同一引擎对象的继承成员。 */
  public get base(): Texture {
    return Texture.wrap(this.native)
  }
  /** @internal */
  public readonly native: Raw.TextureCube
  private constructor(value: Raw.TextureCube) {
    this.native = value
  }
  /** @internal */
  public static wrap(value: Raw.TextureCube): TextureCube {
    return new TextureCube(value)
  }
  /** Set TextureCube size. */
  public SetSize(
    size: number,
    format: number,
    ...options: [usage?: number, multiSample?: number]
  ): boolean {
    return SdkReturn.check(
      this.native.SetSize(size, format, ...options),
      'TextureCube:SetSize .emmylua/TextureCube.d.lua:16 #1',
      { kind: 'boolean' },
    )
  }
  /** Set TextureCube data. */
  public SetData(face: number, image: Image, ...options: [useAlpha?: boolean]): boolean {
    return SdkReturn.check(
      this.native.SetData(face, image.native, ...options),
      'TextureCube:SetData .emmylua/TextureCube.d.lua:22 #1',
      { kind: 'boolean' },
    )
  }
  /** Return TextureCube image. */
  public GetImage(face: number): Image {
    return Image.wrap(
      SdkReturn.check(
        this.native.GetImage(face),
        'TextureCube:GetImage .emmylua/TextureCube.d.lua:26 #1',
        { kind: 'Image', classes: ['Image'] },
      ),
    )
  }
  /** 创建使用默认参数的 TextureCube。 */
  public static construct(): TextureCube {
    return TextureCube.wrap(
      SdkReturn.check(Raw.TextureCube.new(), 'TextureCube.new .emmylua/TextureCube.d.lua:9 #1', {
        kind: 'TextureCube',
        classes: ['TextureCube'],
      }),
    )
  }

  /** 创建使用默认参数的 TextureCube。 */
  public static create(): TextureCube {
    return TextureCube.wrap(
      SdkReturn.check(Raw.TextureCube(), 'TextureCube .emmylua/TextureCube.d.lua:6 #1', {
        kind: 'TextureCube',
        classes: ['TextureCube'],
      }),
    )
  }
}

/**
 * XML file，继承自 Resource。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class XMLFile {
  declare private readonly __XMLFile: never
  /** 通过父类读取同一引擎对象的继承成员。 */
  public get base(): Omit<Resource, 'Save' | 'SaveBySerializer'> {
    // 子类遮蔽同名成员，仅通过父类封装访问余下的成员。
    const inherited: Omit<Raw.Resource, 'Save'> = this.native
    return Resource.wrap(inherited as Raw.Resource)
  }
  /** @internal */
  public readonly native: Raw.XMLFile
  private constructor(value: Raw.XMLFile) {
    this.native = value
  }
  /** @internal */
  public static wrap(value: Raw.XMLFile): XMLFile {
    return new XMLFile(value)
  }
  /** Initialize from string. */
  public FromString(source: string): boolean {
    return SdkReturn.check(
      this.native.FromString(source),
      'XMLFile:FromString .emmylua/XMLFile.d.lua:13 #1',
      { kind: 'boolean' },
    )
  }
  /** 返回当前值的字符串表示。 */
  public ToString(...options: [indentation?: string]): string {
    return SdkReturn.check(
      this.native.ToString(...options),
      'XMLFile:ToString .emmylua/XMLFile.d.lua:29 #1',
      { kind: 'string' },
    )
  }
  /** Patch on XMLFile using patchFile. */
  public Patch(patchFile: XMLFile): void {
    const [result] = this.native.Patch(patchFile.native)
    SdkReturn.check(result, 'XMLFile:Patch .emmylua/XMLFile.d.lua:33 #1', { kind: 'nil' })
  }
  /** 保存XMLFile 的数据。 */
  public Save(fileName: string, ...options: [indentation?: string]): boolean {
    return SdkReturn.check(
      this.native.Save(fileName, ...options),
      'XMLFile:Save .emmylua/XMLFile.d.lua:42 #1',
      { kind: 'boolean' },
    )
  }
  /** Create XMLFile root. */
  public CreateRoot(...options: [name?: string]): XMLElement {
    return XMLElement.wrap(
      SdkReturn.check(
        this.native.CreateRoot(...options),
        'XMLFile:CreateRoot .emmylua/XMLFile.d.lua:17 #1',
        { kind: 'XMLElement', classes: ['XMLElement'] },
      ),
    )
  }
  /** Return XMLFile or create root. */
  public GetOrCreateRoot(...options: [name?: string]): XMLElement {
    return XMLElement.wrap(
      SdkReturn.check(
        this.native.GetOrCreateRoot(...options),
        'XMLFile:GetOrCreateRoot .emmylua/XMLFile.d.lua:21 #1',
        { kind: 'XMLElement', classes: ['XMLElement'] },
      ),
    )
  }
  /** 获取层级的根对象。 */
  public GetRoot(...options: [name?: string]): XMLElement {
    return XMLElement.wrap(
      SdkReturn.check(
        this.native.GetRoot(...options),
        'XMLFile:GetRoot .emmylua/XMLFile.d.lua:25 #1',
        { kind: 'XMLElement', classes: ['XMLElement'] },
      ),
    )
  }
  /** 创建使用默认参数的 XMLFile。 */
  public static construct(): XMLFile {
    return XMLFile.wrap(
      SdkReturn.check(Raw.XMLFile.new(), 'XMLFile.new .emmylua/XMLFile.d.lua:9 #1', {
        kind: 'XMLFile',
        classes: ['XMLFile'],
      }),
    )
  }
  /** Patch by XML element on XMLFile using patchElement. */
  public PatchByXMLElement(patchElement: XMLElement): void {
    const [result] = this.native.Patch(patchElement.native)
    SdkReturn.check(result, 'XMLFile:Patch .emmylua/XMLFile.d.lua:37 #1', { kind: 'nil' })
  }

  /** 创建使用默认参数的 XMLFile。 */
  public static create(): XMLFile {
    return XMLFile.wrap(
      SdkReturn.check(Raw.XMLFile(), 'XMLFile .emmylua/XMLFile.d.lua:6 #1', {
        kind: 'XMLFile',
        classes: ['XMLFile'],
      }),
    )
  }
}

/**
 * JSON file，继承自 Resource。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class JSONFile {
  declare private readonly __JSONFile: never
  /** 通过父类读取同一引擎对象的继承成员。 */
  public get base(): Omit<Resource, 'Save' | 'SaveBySerializer'> {
    // 子类遮蔽同名成员，仅通过父类封装访问余下的成员。
    const inherited: Omit<Raw.Resource, 'Save'> = this.native
    return Resource.wrap(inherited as Raw.Resource)
  }
  /** @internal */
  public readonly native: Raw.JSONFile
  private constructor(value: Raw.JSONFile) {
    this.native = value
  }
  /** @internal */
  public static wrap(value: Raw.JSONFile): JSONFile {
    return new JSONFile(value)
  }
  /** Initialize from string. */
  public FromString(source: string): boolean {
    return SdkReturn.check(
      this.native.FromString(source),
      'JSONFile:FromString .emmylua/JSONFile.d.lua:13 #1',
      { kind: 'boolean' },
    )
  }
  /** 返回当前值的字符串表示。 */
  public ToString(...options: [indendation?: string]): string {
    return SdkReturn.check(
      this.native.ToString(...options),
      'JSONFile:ToString .emmylua/JSONFile.d.lua:17 #1',
      { kind: 'string' },
    )
  }
  /** 获取层级的根对象。 */
  public GetRoot(): ReadonlyJSONValue {
    return ReadonlyJSONValue.wrap(
      SdkReturn.check(this.native.GetRoot(), 'JSONFile:GetRoot .emmylua/JSONFile.d.lua:20 #1', {
        kind: 'JSONValue',
        classes: ['JSONValue'],
      }),
    )
  }
  /** 保存JSONFile 的数据。 */
  public Save(fileName: string, ...options: [indentation?: string]): boolean {
    return SdkReturn.check(
      this.native.Save(fileName, ...options),
      'JSONFile:Save .emmylua/JSONFile.d.lua:25 #1',
      { kind: 'boolean' },
    )
  }
  /** 创建使用默认参数的 JSONFile。 */
  public static construct(): JSONFile {
    return JSONFile.wrap(
      SdkReturn.check(Raw.JSONFile.new(), 'JSONFile.new .emmylua/JSONFile.d.lua:9 #1', {
        kind: 'JSONFile',
        classes: ['JSONFile'],
      }),
    )
  }

  /** 创建使用默认参数的 JSONFile。 */
  public static create(): JSONFile {
    return JSONFile.wrap(
      SdkReturn.check(Raw.JSONFile(), 'JSONFile .emmylua/JSONFile.d.lua:6 #1', {
        kind: 'JSONFile',
        classes: ['JSONFile'],
      }),
    )
  }
}

/**
 * 存储单个 JSON 值，按实际类型读取标量、对象或数组。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export abstract class ReadonlyJSONValue {
  declare private readonly __ReadonlyJSONValue: never
  /** @internal */
  public abstract readonly native: Raw.ConstJSONValue
  /** @internal */
  public static wrap(value: Raw.ConstJSONValue): ReadonlyJSONValue {
    return new JSONReference(value)
  }
  /** The JSONValue EMPTY. */
  public get EMPTY(): ReadonlyJSONValue {
    return ReadonlyJSONValue.wrap(this.native.EMPTY)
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
  /** Return JSONValue value type. */
  public GetValueType(): number {
    return SdkReturn.check(
      this.native.GetValueType(),
      'JSONValue:GetValueType .emmylua/JSONValue.d.lua:114 #1',
      { kind: 'integer' },
    )
  }
  /** Return JSONValue number type. */
  public GetNumberType(): number {
    return SdkReturn.check(
      this.native.GetNumberType(),
      'JSONValue:GetNumberType .emmylua/JSONValue.d.lua:117 #1',
      { kind: 'integer' },
    )
  }
  /** Return JSONValue value type name. */
  public GetValueTypeName(): string {
    return SdkReturn.check(
      this.native.GetValueTypeName(),
      'JSONValue:GetValueTypeName .emmylua/JSONValue.d.lua:120 #1',
      { kind: 'string' },
    )
  }
  /** Return JSONValue number type name. */
  public GetNumberTypeName(): string {
    return SdkReturn.check(
      this.native.GetNumberTypeName(),
      'JSONValue:GetNumberTypeName .emmylua/JSONValue.d.lua:123 #1',
      { kind: 'string' },
    )
  }
  /** 判断是否表示空值。 */
  public IsNull(): boolean {
    return SdkReturn.check(
      this.native.IsNull(),
      'JSONValue:IsNull .emmylua/JSONValue.d.lua:126 #1',
      { kind: 'boolean' },
    )
  }
  /** Check whether JSONValue is bool. */
  public IsBool(): boolean {
    return SdkReturn.check(
      this.native.IsBool(),
      'JSONValue:IsBool .emmylua/JSONValue.d.lua:129 #1',
      { kind: 'boolean' },
    )
  }
  /** Check whether JSONValue is number. */
  public IsNumber(): boolean {
    return SdkReturn.check(
      this.native.IsNumber(),
      'JSONValue:IsNumber .emmylua/JSONValue.d.lua:132 #1',
      { kind: 'boolean' },
    )
  }
  /** Check whether JSONValue is string. */
  public IsString(): boolean {
    return SdkReturn.check(
      this.native.IsString(),
      'JSONValue:IsString .emmylua/JSONValue.d.lua:135 #1',
      { kind: 'boolean' },
    )
  }
  /** 判断是否为数组。 */
  public IsArray(): boolean {
    return SdkReturn.check(
      this.native.IsArray(),
      'JSONValue:IsArray .emmylua/JSONValue.d.lua:138 #1',
      { kind: 'boolean' },
    )
  }
  /** Check whether JSONValue is object. */
  public IsObject(): boolean {
    return SdkReturn.check(
      this.native.IsObject(),
      'JSONValue:IsObject .emmylua/JSONValue.d.lua:141 #1',
      { kind: 'boolean' },
    )
  }
  /** Return JSONValue bool. */
  public GetBool(): boolean {
    return SdkReturn.check(
      this.native.GetBool(),
      'JSONValue:GetBool .emmylua/JSONValue.d.lua:144 #1',
      { kind: 'boolean' },
    )
  }
  /** Return JSONValue int. */
  public GetInt(): number {
    return SdkReturn.check(
      this.native.GetInt(),
      'JSONValue:GetInt .emmylua/JSONValue.d.lua:147 #1',
      { kind: 'integer' },
    )
  }
  /** Return JSONValue U int. */
  public GetUInt(): number {
    return SdkReturn.check(
      this.native.GetUInt(),
      'JSONValue:GetUInt .emmylua/JSONValue.d.lua:150 #1',
      { kind: 'integer' },
    )
  }
  /** Return JSONValue float. */
  public GetFloat(): number {
    return SdkReturn.check(
      this.native.GetFloat(),
      'JSONValue:GetFloat .emmylua/JSONValue.d.lua:153 #1',
      { kind: 'number' },
    )
  }
  /** Return JSONValue double. */
  public GetDouble(): number {
    return SdkReturn.check(
      this.native.GetDouble(),
      'JSONValue:GetDouble .emmylua/JSONValue.d.lua:156 #1',
      { kind: 'number' },
    )
  }
  /** Return JSONValue string. */
  public GetString(): string {
    return SdkReturn.check(
      this.native.GetString(),
      'JSONValue:GetString .emmylua/JSONValue.d.lua:159 #1',
      { kind: 'string' },
    )
  }
  /** Size on JSONValue. */
  public Size(): number {
    return SdkReturn.check(this.native.Size(), 'JSONValue:Size .emmylua/JSONValue.d.lua:199 #1', {
      kind: 'integer',
    })
  }
  /** 读取JSONValue 的指定键值。 */
  public Get(key: string): ReadonlyJSONValue {
    return ReadonlyJSONValue.wrap(
      SdkReturn.check(this.native.Get(key), 'JSONValue:Get .emmylua/JSONValue.d.lua:208 #1', {
        kind: 'JSONValue',
        classes: ['JSONValue'],
      }),
    )
  }
  /** Contains on JSONValue using key. */
  public Contains(key: string): boolean {
    return SdkReturn.check(
      this.native.Contains(key),
      'JSONValue:Contains .emmylua/JSONValue.d.lua:212 #1',
      { kind: 'boolean' },
    )
  }
  /** Return JSONValue variant. */
  public GetVariant(): Variant {
    return Variant.wrap(
      SdkReturn.check(
        this.native.GetVariant(),
        'JSONValue:GetVariant .emmylua/JSONValue.d.lua:168 #1',
        { kind: 'Variant', classes: ['Variant'] },
      ),
    )
  }
  /** Return JSONValue variant map. */
  public GetVariantMap(): VariantMap {
    return VariantMap.wrap(
      SdkReturn.check(
        this.native.GetVariantMap(),
        'JSONValue:GetVariantMap .emmylua/JSONValue.d.lua:171 #1',
        { kind: 'VariantMap', classes: ['VariantMap'] },
      ),
    )
  }
}
class JSONReference extends ReadonlyJSONValue {
  public readonly native: Raw.ConstJSONValue
  public constructor(value: Raw.ConstJSONValue) {
    super()
    this.native = value
  }
}
/** 可修改的 JSON 值。以只读引用为参数创建独立的可写副本。 */
export class JSONValue extends ReadonlyJSONValue {
  declare private readonly __JSONValue: never
  /** @internal */
  public override readonly native: Raw.JSONValue
  private constructor(value: Raw.JSONValue) {
    super()
    this.native = value
  }
  /** @internal */
  public static override wrap(value: Raw.JSONValue): JSONValue {
    return new JSONValue(value)
  }

  /** Set JSONValue bool. */
  public SetBool(value: boolean): void {
    const [result] = this.native.SetBool(value)
    SdkReturn.check(result, 'JSONValue:SetBool .emmylua/JSONValue.d.lua:75 #1', {
      kind: 'nil',
    })
  }
  /** Set JSONValue int. */
  public SetInt(value: number): void {
    const [result] = this.native.SetInt(value)
    SdkReturn.check(result, 'JSONValue:SetInt .emmylua/JSONValue.d.lua:79 #1', {
      kind: 'nil',
    })
  }
  /** Set JSONValue uint. */
  public SetUint(value: number): void {
    const [result] = this.native.SetUint(value)
    SdkReturn.check(result, 'JSONValue:SetUint .emmylua/JSONValue.d.lua:83 #1', {
      kind: 'nil',
    })
  }
  /** Set JSONValue float. */
  public SetFloat(value: number): void {
    const [result] = this.native.SetFloat(value)
    SdkReturn.check(result, 'JSONValue:SetFloat .emmylua/JSONValue.d.lua:87 #1', { kind: 'nil' })
  }
  /** Set JSONValue double. */
  public SetDouble(value: number): void {
    const [result] = this.native.SetDouble(value)
    SdkReturn.check(result, 'JSONValue:SetDouble .emmylua/JSONValue.d.lua:91 #1', { kind: 'nil' })
  }
  /** Set JSONValue string. */
  public SetString(value: string): void {
    const [result] = this.native.SetString(value)
    SdkReturn.check(result, 'JSONValue:SetString .emmylua/JSONValue.d.lua:95 #1', { kind: 'nil' })
  }
  /** Push on JSONValue using value. */
  public Push(value: JSONValue): void {
    const [result] = this.native.Push(value.native)
    SdkReturn.check(result, 'JSONValue:Push .emmylua/JSONValue.d.lua:175 #1', { kind: 'nil' })
  }
  /** Pop on JSONValue. */
  public Pop(): void {
    const [result] = this.native.Pop()
    SdkReturn.check(result, 'JSONValue:Pop .emmylua/JSONValue.d.lua:178 #1', {
      kind: 'nil',
    })
  }
  /** Insert on JSONValue using pos, value. */
  public Insert(pos: number, value: JSONValue): void {
    const [result] = this.native.Insert(pos, value.native)
    SdkReturn.check(result, 'JSONValue:Insert .emmylua/JSONValue.d.lua:183 #1', { kind: 'nil' })
  }
  /** Erase on JSONValue using pos, length. */
  public Erase(pos: number, ...options: [length?: number]): void {
    const [result] = this.native.Erase(pos, ...options)
    SdkReturn.check(result, 'JSONValue:Erase .emmylua/JSONValue.d.lua:188 #1', { kind: 'nil' })
  }
  /** 调整当前对象的尺寸。 */
  public Resize(newSize: number): void {
    const [result] = this.native.Resize(newSize)
    SdkReturn.check(result, 'JSONValue:Resize .emmylua/JSONValue.d.lua:196 #1', { kind: 'nil' })
  }
  /** 设置JSONValue 的指定键值。 */
  public Set(key: string, value: JSONValue): void {
    const [result] = this.native.Set(key, value.native)
    SdkReturn.check(result, 'JSONValue:Set .emmylua/JSONValue.d.lua:204 #1', { kind: 'nil' })
  }
  /** 清空当前内容。 */
  public Clear(): void {
    const [result] = this.native.Clear()
    SdkReturn.check(result, 'JSONValue:Clear .emmylua/JSONValue.d.lua:215 #1', {
      kind: 'nil',
    })
  }
  /** Set JSONValue variant map. */
  public SetVariantMap(value: VariantMap): void {
    const [result] = this.native.SetVariantMap(value.native)
    SdkReturn.check(result, 'JSONValue:SetVariantMap .emmylua/JSONValue.d.lua:111 #1', {
      kind: 'nil',
    })
  }
  /** 用 value 创建 JSONValue。 */
  public static construct(...args: [value: boolean]): JSONValue
  /** 用 value 创建 JSONValue。 */
  public static construct(...args: [value: string]): JSONValue
  /** 用 value 创建 JSONValue。 */
  public static construct(...args: [value: number]): JSONValue
  /** 从已有的 JSONValue 创建副本。 */
  public static construct(...args: [value: ReadonlyJSONValue]): JSONValue
  /** 创建使用默认参数的 JSONValue。 */
  public static construct(...args: []): JSONValue
  public static construct(
    ...args: [value: boolean] | [value: string] | [value: number] | [value: ReadonlyJSONValue] | []
  ): JSONValue {
    switch (args.length) {
      case 0: {
        return JSONValue.wrap(
          SdkReturn.check(Raw.JSONValue.new(), 'JSONValue.new .emmylua/JSONValue.d.lua:71 #1', {
            kind: 'JSONValue',
            classes: ['JSONValue'],
          }),
        )
      }
      case 1: {
        const [v0] = args
        if (typeof v0 === 'boolean')
          return JSONValue.wrap(
            SdkReturn.check(Raw.JSONValue.new(v0), 'JSONValue.new .emmylua/JSONValue.d.lua:59 #1', {
              kind: 'JSONValue',
              classes: ['JSONValue'],
            }),
          )
        if (typeof v0 === 'string')
          return JSONValue.wrap(
            SdkReturn.check(Raw.JSONValue.new(v0), 'JSONValue.new .emmylua/JSONValue.d.lua:61 #1', {
              kind: 'JSONValue',
              classes: ['JSONValue'],
            }),
          )
        if (typeof v0 === 'number')
          return JSONValue.wrap(
            SdkReturn.check(Raw.JSONValue.new(v0), 'JSONValue.new .emmylua/JSONValue.d.lua:63 #1', {
              kind: 'JSONValue',
              classes: ['JSONValue'],
            }),
          )
        return JSONValue.wrap(
          SdkReturn.check(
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
    SdkReturn.check(result, 'JSONValue:SetVariant .emmylua/JSONValue.d.lua:107 #1', { kind: 'nil' })
  }

  /** Erase by key on JSONValue using key. */
  public EraseByKey(key: string): boolean {
    return SdkReturn.check(
      this.native.Erase(key),
      'JSONValue:Erase .emmylua/JSONValue.d.lua:192 #1',
      { kind: 'boolean' },
    )
  }

  /** 用 value 创建 JSONValue。 */
  public static create(...args: [value: boolean]): JSONValue
  /** 用 value 创建 JSONValue。 */
  public static create(...args: [value: string]): JSONValue
  /** 用 value 创建 JSONValue。 */
  public static create(...args: [value: number]): JSONValue
  /** 从已有的 JSONValue 创建副本。 */
  public static create(...args: [value: ReadonlyJSONValue]): JSONValue
  /** 创建使用默认参数的 JSONValue。 */
  public static create(...args: []): JSONValue
  public static create(
    ...values:
      [value: boolean] | [value: string] | [value: number] | [value: ReadonlyJSONValue] | []
  ): JSONValue {
    switch (values.length) {
      case 0: {
        return JSONValue.wrap(
          SdkReturn.check(Raw.JSONValue(), 'JSONValue .emmylua/JSONValue.d.lua:48 #1', {
            kind: 'JSONValue',
            classes: ['JSONValue'],
          }),
        )
      }
      case 1: {
        const [arg0] = values
        if (typeof arg0 === 'boolean')
          return JSONValue.wrap(
            SdkReturn.check(Raw.JSONValue(arg0), 'JSONValue .emmylua/JSONValue.d.lua:42 #1', {
              kind: 'JSONValue',
              classes: ['JSONValue'],
            }),
          )
        if (typeof arg0 === 'string')
          return JSONValue.wrap(
            SdkReturn.check(Raw.JSONValue(arg0), 'JSONValue .emmylua/JSONValue.d.lua:43 #1', {
              kind: 'JSONValue',
              classes: ['JSONValue'],
            }),
          )
        if (typeof arg0 === 'number')
          return JSONValue.wrap(
            SdkReturn.check(Raw.JSONValue(arg0), 'JSONValue .emmylua/JSONValue.d.lua:44 #1', {
              kind: 'JSONValue',
              classes: ['JSONValue'],
            }),
          )
        return JSONValue.wrap(
          SdkReturn.check(Raw.JSONValue(arg0.native), 'JSONValue .emmylua/JSONValue.d.lua:47 #1', {
            kind: 'JSONValue',
            classes: ['JSONValue'],
          }),
        )
      }
    }
  }
}

/**
 * 可按字节位置读写的内存缓冲区。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class VectorBuffer {
  declare private readonly __VectorBuffer: never
  /** @internal */
  public readonly native: Raw.VectorBuffer
  private constructor(value: Raw.VectorBuffer) {
    this.native = value
  }
  /** @internal */
  public static wrap(value: Raw.VectorBuffer): VectorBuffer {
    return new VectorBuffer(value)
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
    SdkReturn.check(result, 'VectorBuffer:Clear .emmylua/VectorBuffer.d.lua:25 #1', {
      kind: 'nil',
    })
  }
  /** 调整当前对象的尺寸。 */
  public Resize(size: number): void {
    const [result] = this.native.Resize(size)
    SdkReturn.check(result, 'VectorBuffer:Resize .emmylua/VectorBuffer.d.lua:29 #1', {
      kind: 'nil',
    })
  }
  /** 从当前位置读取指定字节数的数据。 */
  public Read(size: number): VectorBuffer {
    return VectorBuffer.wrap(
      SdkReturn.check(
        this.native.Read(size),
        'VectorBuffer:Read .emmylua/VectorBuffer.d.lua:39 #1',
        { kind: 'VectorBuffer', classes: ['VectorBuffer'] },
      ),
    )
  }
  /** 把读写或播放位置移动到指定位置。 */
  public Seek(position: number): number {
    return SdkReturn.check(
      this.native.Seek(position),
      'VectorBuffer:Seek .emmylua/VectorBuffer.d.lua:43 #1',
      { kind: 'integer' },
    )
  }
  /** 相对当前字节位置移动读写指针。 */
  public SeekRelative(delta: number): number {
    return SdkReturn.check(
      this.native.SeekRelative(delta),
      'VectorBuffer:SeekRelative .emmylua/VectorBuffer.d.lua:47 #1',
      { kind: 'integer' },
    )
  }
  /** 返回当前对象的名称。 */
  public GetName(): string {
    return SdkReturn.check(
      this.native.GetName(),
      'VectorBuffer:GetName .emmylua/VectorBuffer.d.lua:50 #1',
      { kind: 'string' },
    )
  }
  /** Return VectorBuffer checksum. */
  public GetChecksum(): number {
    return SdkReturn.check(
      this.native.GetChecksum(),
      'VectorBuffer:GetChecksum .emmylua/VectorBuffer.d.lua:53 #1',
      { kind: 'integer' },
    )
  }
  /** 返回当前对象的位置。 */
  public GetPosition(): number {
    return SdkReturn.check(
      this.native.GetPosition(),
      'VectorBuffer:GetPosition .emmylua/VectorBuffer.d.lua:56 #1',
      { kind: 'integer' },
    )
  }
  /** 返回当前的字节偏移量。 */
  public Tell(): number {
    return SdkReturn.check(
      this.native.Tell(),
      'VectorBuffer:Tell .emmylua/VectorBuffer.d.lua:59 #1',
      { kind: 'integer' },
    )
  }
  /** 返回当前大小。 */
  public GetSize(): number {
    return SdkReturn.check(
      this.native.GetSize(),
      'VectorBuffer:GetSize .emmylua/VectorBuffer.d.lua:62 #1',
      { kind: 'integer' },
    )
  }
  /** Check whether VectorBuffer is eof. */
  public IsEof(): boolean {
    return SdkReturn.check(
      this.native.IsEof(),
      'VectorBuffer:IsEof .emmylua/VectorBuffer.d.lua:65 #1',
      { kind: 'boolean' },
    )
  }
  /** Read int from VectorBuffer. */
  public ReadInt(): number {
    return SdkReturn.check(
      this.native.ReadInt(),
      'VectorBuffer:ReadInt .emmylua/VectorBuffer.d.lua:68 #1',
      { kind: 'integer' },
    )
  }
  /** Read int64 from VectorBuffer. */
  public ReadInt64(): number {
    return SdkReturn.check(
      this.native.ReadInt64(),
      'VectorBuffer:ReadInt64 .emmylua/VectorBuffer.d.lua:71 #1',
      { kind: 'integer' },
    )
  }
  /** Read short from VectorBuffer. */
  public ReadShort(): number {
    return SdkReturn.check(
      this.native.ReadShort(),
      'VectorBuffer:ReadShort .emmylua/VectorBuffer.d.lua:74 #1',
      { kind: 'integer' },
    )
  }
  /** Read byte from VectorBuffer. */
  public ReadByte(): number {
    return SdkReturn.check(
      this.native.ReadByte(),
      'VectorBuffer:ReadByte .emmylua/VectorBuffer.d.lua:77 #1',
      { kind: 'integer' },
    )
  }
  /** Read U int from VectorBuffer. */
  public ReadUInt(): number {
    return SdkReturn.check(
      this.native.ReadUInt(),
      'VectorBuffer:ReadUInt .emmylua/VectorBuffer.d.lua:80 #1',
      { kind: 'integer' },
    )
  }
  /** Read U int64 from VectorBuffer. */
  public ReadUInt64(): number {
    return SdkReturn.check(
      this.native.ReadUInt64(),
      'VectorBuffer:ReadUInt64 .emmylua/VectorBuffer.d.lua:83 #1',
      { kind: 'integer' },
    )
  }
  /** Read U short from VectorBuffer. */
  public ReadUShort(): number {
    return SdkReturn.check(
      this.native.ReadUShort(),
      'VectorBuffer:ReadUShort .emmylua/VectorBuffer.d.lua:86 #1',
      { kind: 'integer' },
    )
  }
  /** Read U byte from VectorBuffer. */
  public ReadUByte(): number {
    return SdkReturn.check(
      this.native.ReadUByte(),
      'VectorBuffer:ReadUByte .emmylua/VectorBuffer.d.lua:89 #1',
      { kind: 'number' },
    )
  }
  /** Read bool from VectorBuffer. */
  public ReadBool(): boolean {
    return SdkReturn.check(
      this.native.ReadBool(),
      'VectorBuffer:ReadBool .emmylua/VectorBuffer.d.lua:92 #1',
      { kind: 'boolean' },
    )
  }
  /** Read float from VectorBuffer. */
  public ReadFloat(): number {
    return SdkReturn.check(
      this.native.ReadFloat(),
      'VectorBuffer:ReadFloat .emmylua/VectorBuffer.d.lua:95 #1',
      { kind: 'number' },
    )
  }
  /** Read double from VectorBuffer. */
  public ReadDouble(): number {
    return SdkReturn.check(
      this.native.ReadDouble(),
      'VectorBuffer:ReadDouble .emmylua/VectorBuffer.d.lua:98 #1',
      { kind: 'number' },
    )
  }
  /** Read integer rect from VectorBuffer. */
  public ReadIntRect(): IntRect {
    return IntRect.wrap(
      SdkReturn.check(
        this.native.ReadIntRect(),
        'VectorBuffer:ReadIntRect .emmylua/VectorBuffer.d.lua:101 #1',
        { kind: 'IntRect', classes: ['IntRect'] },
      ),
    )
  }
  /** Read integer vector2 from VectorBuffer. */
  public ReadIntVector2(): IntVector2 {
    return IntVector2.wrap(
      SdkReturn.check(
        this.native.ReadIntVector2(),
        'VectorBuffer:ReadIntVector2 .emmylua/VectorBuffer.d.lua:104 #1',
        { kind: 'IntVector2', classes: ['IntVector2'] },
      ),
    )
  }
  /** Read integer vector3 from VectorBuffer. */
  public ReadIntVector3(): IntVector3 {
    return IntVector3.wrap(
      SdkReturn.check(
        this.native.ReadIntVector3(),
        'VectorBuffer:ReadIntVector3 .emmylua/VectorBuffer.d.lua:107 #1',
        { kind: 'IntVector3', classes: ['IntVector3'] },
      ),
    )
  }
  /** Read rect from VectorBuffer. */
  public ReadRect(): Rect {
    return Rect.wrap(
      SdkReturn.check(
        this.native.ReadRect(),
        'VectorBuffer:ReadRect .emmylua/VectorBuffer.d.lua:110 #1',
        { kind: 'Rect', classes: ['Rect'] },
      ),
    )
  }
  /** Read vector2 from VectorBuffer. */
  public ReadVector2(): Vector2 {
    return Vector2.wrap(
      SdkReturn.check(
        this.native.ReadVector2(),
        'VectorBuffer:ReadVector2 .emmylua/VectorBuffer.d.lua:113 #1',
        { kind: 'Vector2', classes: ['Vector2'] },
      ),
    )
  }
  /** Read vector3 from VectorBuffer. */
  public ReadVector3(): Vector3 {
    return Vector3.wrap(
      SdkReturn.check(
        this.native.ReadVector3(),
        'VectorBuffer:ReadVector3 .emmylua/VectorBuffer.d.lua:116 #1',
        { kind: 'Vector3', classes: ['Vector3'] },
      ),
    )
  }
  /** Read packed vector3 from VectorBuffer. */
  public ReadPackedVector3(maxAbsCoord: number): Vector3 {
    return Vector3.wrap(
      SdkReturn.check(
        this.native.ReadPackedVector3(maxAbsCoord),
        'VectorBuffer:ReadPackedVector3 .emmylua/VectorBuffer.d.lua:120 #1',
        { kind: 'Vector3', classes: ['Vector3'] },
      ),
    )
  }
  /** Read vector4 from VectorBuffer. */
  public ReadVector4(): Vector4 {
    return Vector4.wrap(
      SdkReturn.check(
        this.native.ReadVector4(),
        'VectorBuffer:ReadVector4 .emmylua/VectorBuffer.d.lua:123 #1',
        { kind: 'Vector4', classes: ['Vector4'] },
      ),
    )
  }
  /** Read quaternion from VectorBuffer. */
  public ReadQuaternion(): Quaternion {
    return Quaternion.wrap(
      SdkReturn.check(
        this.native.ReadQuaternion(),
        'VectorBuffer:ReadQuaternion .emmylua/VectorBuffer.d.lua:126 #1',
        { kind: 'Quaternion', classes: ['Quaternion'] },
      ),
    )
  }
  /** Read packed quaternion from VectorBuffer. */
  public ReadPackedQuaternion(): Quaternion {
    return Quaternion.wrap(
      SdkReturn.check(
        this.native.ReadPackedQuaternion(),
        'VectorBuffer:ReadPackedQuaternion .emmylua/VectorBuffer.d.lua:129 #1',
        { kind: 'Quaternion', classes: ['Quaternion'] },
      ),
    )
  }
  /** Read matrix3 from VectorBuffer. */
  public ReadMatrix3(): Matrix3 {
    return Matrix3.wrap(
      SdkReturn.check(
        this.native.ReadMatrix3(),
        'VectorBuffer:ReadMatrix3 .emmylua/VectorBuffer.d.lua:132 #1',
        { kind: 'Matrix3', classes: ['Matrix3'] },
      ),
    )
  }
  /** Read matrix3x4 from VectorBuffer. */
  public ReadMatrix3x4(): Matrix3x4 {
    return Matrix3x4.wrap(
      SdkReturn.check(
        this.native.ReadMatrix3x4(),
        'VectorBuffer:ReadMatrix3x4 .emmylua/VectorBuffer.d.lua:135 #1',
        { kind: 'Matrix3x4', classes: ['Matrix3x4'] },
      ),
    )
  }
  /** Read matrix4 from VectorBuffer. */
  public ReadMatrix4(): Matrix4 {
    return Matrix4.wrap(
      SdkReturn.check(
        this.native.ReadMatrix4(),
        'VectorBuffer:ReadMatrix4 .emmylua/VectorBuffer.d.lua:138 #1',
        { kind: 'Matrix4', classes: ['Matrix4'] },
      ),
    )
  }
  /** Read color from VectorBuffer. */
  public ReadColor(): Color {
    return Color.wrap(
      SdkReturn.check(
        this.native.ReadColor(),
        'VectorBuffer:ReadColor .emmylua/VectorBuffer.d.lua:141 #1',
        { kind: 'Color', classes: ['Color'] },
      ),
    )
  }
  /** Read bounding box from VectorBuffer. */
  public ReadBoundingBox(): BoundingBox {
    return BoundingBox.wrap(
      SdkReturn.check(
        this.native.ReadBoundingBox(),
        'VectorBuffer:ReadBoundingBox .emmylua/VectorBuffer.d.lua:144 #1',
        { kind: 'BoundingBox', classes: ['BoundingBox'] },
      ),
    )
  }
  /** Read string from VectorBuffer. */
  public ReadString(): string {
    return SdkReturn.check(
      this.native.ReadString(),
      'VectorBuffer:ReadString .emmylua/VectorBuffer.d.lua:147 #1',
      { kind: 'string' },
    )
  }
  /** Read file ID from VectorBuffer. */
  public ReadFileID(): string {
    return SdkReturn.check(
      this.native.ReadFileID(),
      'VectorBuffer:ReadFileID .emmylua/VectorBuffer.d.lua:150 #1',
      { kind: 'string' },
    )
  }
  /** Read buffer from VectorBuffer. */
  public ReadBuffer(): VectorBuffer {
    return VectorBuffer.wrap(
      SdkReturn.check(
        this.native.ReadBuffer(),
        'VectorBuffer:ReadBuffer .emmylua/VectorBuffer.d.lua:156 #1',
        { kind: 'VectorBuffer', classes: ['VectorBuffer'] },
      ),
    )
  }
  /** Read VLE from VectorBuffer. */
  public ReadVLE(): number {
    return SdkReturn.check(
      this.native.ReadVLE(),
      'VectorBuffer:ReadVLE .emmylua/VectorBuffer.d.lua:178 #1',
      { kind: 'integer' },
    )
  }
  /** Read net ID from VectorBuffer. */
  public ReadNetID(): number {
    return SdkReturn.check(
      this.native.ReadNetID(),
      'VectorBuffer:ReadNetID .emmylua/VectorBuffer.d.lua:181 #1',
      { kind: 'integer' },
    )
  }
  /** Read line from VectorBuffer. */
  public ReadLine(): string {
    return SdkReturn.check(
      this.native.ReadLine(),
      'VectorBuffer:ReadLine .emmylua/VectorBuffer.d.lua:184 #1',
      { kind: 'string' },
    )
  }
  /** 将给定缓冲区的内容写入输出流。 */
  public Write(buffer: VectorBuffer): number {
    return SdkReturn.check(
      this.native.Write(buffer.native),
      'VectorBuffer:Write .emmylua/VectorBuffer.d.lua:188 #1',
      { kind: 'integer' },
    )
  }
  /** Write int to VectorBuffer. */
  public WriteInt(value: number): boolean {
    return SdkReturn.check(
      this.native.WriteInt(value),
      'VectorBuffer:WriteInt .emmylua/VectorBuffer.d.lua:192 #1',
      { kind: 'boolean' },
    )
  }
  /** Write int64 to VectorBuffer. */
  public WriteInt64(value: number): boolean {
    return SdkReturn.check(
      this.native.WriteInt64(value),
      'VectorBuffer:WriteInt64 .emmylua/VectorBuffer.d.lua:196 #1',
      { kind: 'boolean' },
    )
  }
  /** Write short to VectorBuffer. */
  public WriteShort(value: number): boolean {
    return SdkReturn.check(
      this.native.WriteShort(value),
      'VectorBuffer:WriteShort .emmylua/VectorBuffer.d.lua:200 #1',
      { kind: 'boolean' },
    )
  }
  /** Write byte to VectorBuffer. */
  public WriteByte(value: number): boolean {
    return SdkReturn.check(
      this.native.WriteByte(value),
      'VectorBuffer:WriteByte .emmylua/VectorBuffer.d.lua:204 #1',
      { kind: 'boolean' },
    )
  }
  /** Write U int to VectorBuffer. */
  public WriteUInt(value: number): boolean {
    return SdkReturn.check(
      this.native.WriteUInt(value),
      'VectorBuffer:WriteUInt .emmylua/VectorBuffer.d.lua:208 #1',
      { kind: 'boolean' },
    )
  }
  /** Write U int64 to VectorBuffer. */
  public WriteUInt64(value: number): boolean {
    return SdkReturn.check(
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
    return SdkReturn.check(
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
    return SdkReturn.check(
      this.native.WriteUByte(value),
      'VectorBuffer:WriteUByte .emmylua/VectorBuffer.d.lua:220 #1',
      { kind: 'boolean' },
    )
  }
  /** Write bool to VectorBuffer. */
  public WriteBool(value: boolean): boolean {
    return SdkReturn.check(
      this.native.WriteBool(value),
      'VectorBuffer:WriteBool .emmylua/VectorBuffer.d.lua:224 #1',
      { kind: 'boolean' },
    )
  }
  /** Write float to VectorBuffer. */
  public WriteFloat(value: number): boolean {
    return SdkReturn.check(
      this.native.WriteFloat(value),
      'VectorBuffer:WriteFloat .emmylua/VectorBuffer.d.lua:228 #1',
      { kind: 'boolean' },
    )
  }
  /** Write double to VectorBuffer. */
  public WriteDouble(value: number): boolean {
    return SdkReturn.check(
      this.native.WriteDouble(value),
      'VectorBuffer:WriteDouble .emmylua/VectorBuffer.d.lua:232 #1',
      { kind: 'boolean' },
    )
  }
  /** Write integer rect to VectorBuffer. */
  public WriteIntRect(value: IntRect): boolean {
    return SdkReturn.check(
      this.native.WriteIntRect(value.native),
      'VectorBuffer:WriteIntRect .emmylua/VectorBuffer.d.lua:236 #1',
      { kind: 'boolean' },
    )
  }
  /** Write integer vector2 to VectorBuffer. */
  public WriteIntVector2(value: IntVector2): boolean {
    return SdkReturn.check(
      this.native.WriteIntVector2(value.native),
      'VectorBuffer:WriteIntVector2 .emmylua/VectorBuffer.d.lua:240 #1',
      { kind: 'boolean' },
    )
  }
  /** Write integer vector3 to VectorBuffer. */
  public WriteIntVector3(value: IntVector3): boolean {
    return SdkReturn.check(
      this.native.WriteIntVector3(value.native),
      'VectorBuffer:WriteIntVector3 .emmylua/VectorBuffer.d.lua:244 #1',
      { kind: 'boolean' },
    )
  }
  /** Write rect to VectorBuffer. */
  public WriteRect(value: Rect): boolean {
    return SdkReturn.check(
      this.native.WriteRect(value.native),
      'VectorBuffer:WriteRect .emmylua/VectorBuffer.d.lua:248 #1',
      { kind: 'boolean' },
    )
  }
  /** Write vector2 to VectorBuffer. */
  public WriteVector2(value: Vector2): boolean {
    return SdkReturn.check(
      this.native.WriteVector2(value.native),
      'VectorBuffer:WriteVector2 .emmylua/VectorBuffer.d.lua:252 #1',
      { kind: 'boolean' },
    )
  }
  /** Write vector3 to VectorBuffer. */
  public WriteVector3(value: Vector3): boolean {
    return SdkReturn.check(
      this.native.WriteVector3(value.native),
      'VectorBuffer:WriteVector3 .emmylua/VectorBuffer.d.lua:256 #1',
      { kind: 'boolean' },
    )
  }
  /** Write packed vector3 to VectorBuffer. */
  public WritePackedVector3(value: Vector3, maxAbsCoord: number): boolean {
    return SdkReturn.check(
      this.native.WritePackedVector3(value.native, maxAbsCoord),
      'VectorBuffer:WritePackedVector3 .emmylua/VectorBuffer.d.lua:261 #1',
      { kind: 'boolean' },
    )
  }
  /** Write vector4 to VectorBuffer. */
  public WriteVector4(value: Vector4): boolean {
    return SdkReturn.check(
      this.native.WriteVector4(value.native),
      'VectorBuffer:WriteVector4 .emmylua/VectorBuffer.d.lua:265 #1',
      { kind: 'boolean' },
    )
  }
  /** Write quaternion to VectorBuffer. */
  public WriteQuaternion(value: Quaternion): boolean {
    return SdkReturn.check(
      this.native.WriteQuaternion(value.native),
      'VectorBuffer:WriteQuaternion .emmylua/VectorBuffer.d.lua:269 #1',
      { kind: 'boolean' },
    )
  }
  /** Write packed quaternion to VectorBuffer. */
  public WritePackedQuaternion(value: Quaternion): boolean {
    return SdkReturn.check(
      this.native.WritePackedQuaternion(value.native),
      'VectorBuffer:WritePackedQuaternion .emmylua/VectorBuffer.d.lua:273 #1',
      { kind: 'boolean' },
    )
  }
  /** Write matrix3 to VectorBuffer. */
  public WriteMatrix3(value: Matrix3): boolean {
    return SdkReturn.check(
      this.native.WriteMatrix3(value.native),
      'VectorBuffer:WriteMatrix3 .emmylua/VectorBuffer.d.lua:277 #1',
      { kind: 'boolean' },
    )
  }
  /** Write matrix3x4 to VectorBuffer. */
  public WriteMatrix3x4(value: Matrix3x4): boolean {
    return SdkReturn.check(
      this.native.WriteMatrix3x4(value.native),
      'VectorBuffer:WriteMatrix3x4 .emmylua/VectorBuffer.d.lua:281 #1',
      { kind: 'boolean' },
    )
  }
  /** Write matrix4 to VectorBuffer. */
  public WriteMatrix4(value: Matrix4): boolean {
    return SdkReturn.check(
      this.native.WriteMatrix4(value.native),
      'VectorBuffer:WriteMatrix4 .emmylua/VectorBuffer.d.lua:285 #1',
      { kind: 'boolean' },
    )
  }
  /** Write color to VectorBuffer. */
  public WriteColor(value: Color): boolean {
    return SdkReturn.check(
      this.native.WriteColor(value.native),
      'VectorBuffer:WriteColor .emmylua/VectorBuffer.d.lua:289 #1',
      { kind: 'boolean' },
    )
  }
  /** Write bounding box to VectorBuffer. */
  public WriteBoundingBox(value: BoundingBox): boolean {
    return SdkReturn.check(
      this.native.WriteBoundingBox(value.native),
      'VectorBuffer:WriteBoundingBox .emmylua/VectorBuffer.d.lua:293 #1',
      { kind: 'boolean' },
    )
  }
  /** Write string to VectorBuffer. */
  public WriteString(value: string): boolean {
    return SdkReturn.check(
      this.native.WriteString(value),
      'VectorBuffer:WriteString .emmylua/VectorBuffer.d.lua:297 #1',
      { kind: 'boolean' },
    )
  }
  /** Write file ID to VectorBuffer. */
  public WriteFileID(value: string): boolean {
    return SdkReturn.check(
      this.native.WriteFileID(value),
      'VectorBuffer:WriteFileID .emmylua/VectorBuffer.d.lua:301 #1',
      { kind: 'boolean' },
    )
  }
  /** Write buffer to VectorBuffer. */
  public WriteBuffer(buffer: VectorBuffer): boolean {
    return SdkReturn.check(
      this.native.WriteBuffer(buffer.native),
      'VectorBuffer:WriteBuffer .emmylua/VectorBuffer.d.lua:309 #1',
      { kind: 'boolean' },
    )
  }
  /** Write VLE to VectorBuffer. */
  public WriteVLE(value: number): boolean {
    return SdkReturn.check(
      this.native.WriteVLE(value),
      'VectorBuffer:WriteVLE .emmylua/VectorBuffer.d.lua:337 #1',
      { kind: 'boolean' },
    )
  }
  /** Write net ID to VectorBuffer. */
  public WriteNetID(value: number): boolean {
    return SdkReturn.check(
      this.native.WriteNetID(value),
      'VectorBuffer:WriteNetID .emmylua/VectorBuffer.d.lua:341 #1',
      { kind: 'boolean' },
    )
  }
  /** Write line to VectorBuffer. */
  public WriteLine(value: string): boolean {
    return SdkReturn.check(
      this.native.WriteLine(value),
      'VectorBuffer:WriteLine .emmylua/VectorBuffer.d.lua:345 #1',
      { kind: 'boolean' },
    )
  }
  /** Set VectorBuffer data. */
  public SetData(source: Deserializer, size: number): void {
    const [result] = this.native.SetData(source.native, size)
    SdkReturn.check(result, 'VectorBuffer:SetData .emmylua/VectorBuffer.d.lua:22 #1', {
      kind: 'nil',
    })
  }
  /** Read resource ref from VectorBuffer. */
  public ReadResourceRef(): ResourceRef {
    return ResourceRef.wrap(
      SdkReturn.check(
        this.native.ReadResourceRef(),
        'VectorBuffer:ReadResourceRef .emmylua/VectorBuffer.d.lua:159 #1',
        { kind: 'ResourceRef', classes: ['ResourceRef'] },
      ),
    )
  }
  /** Read resource ref list from VectorBuffer. */
  public ReadResourceRefList(): ResourceRefList {
    return ResourceRefList.wrap(
      SdkReturn.check(
        this.native.ReadResourceRefList(),
        'VectorBuffer:ReadResourceRefList .emmylua/VectorBuffer.d.lua:162 #1',
        { kind: 'ResourceRefList', classes: ['ResourceRefList'] },
      ),
    )
  }
  /** Read variant map from VectorBuffer. */
  public ReadVariantMap(): VariantMap {
    return VariantMap.wrap(
      SdkReturn.check(
        this.native.ReadVariantMap(),
        'VectorBuffer:ReadVariantMap .emmylua/VectorBuffer.d.lua:175 #1',
        { kind: 'VariantMap', classes: ['VariantMap'] },
      ),
    )
  }
  /** Write resource ref to VectorBuffer. */
  public WriteResourceRef(value: ResourceRef): boolean {
    return SdkReturn.check(
      this.native.WriteResourceRef(value.native),
      'VectorBuffer:WriteResourceRef .emmylua/VectorBuffer.d.lua:313 #1',
      { kind: 'boolean' },
    )
  }
  /** Write resource ref list to VectorBuffer. */
  public WriteResourceRefList(value: ResourceRefList): boolean {
    return SdkReturn.check(
      this.native.WriteResourceRefList(value.native),
      'VectorBuffer:WriteResourceRefList .emmylua/VectorBuffer.d.lua:317 #1',
      { kind: 'boolean' },
    )
  }
  /** Write variant map to VectorBuffer. */
  public WriteVariantMap(value: VariantMap): boolean {
    return SdkReturn.check(
      this.native.WriteVariantMap(value.native),
      'VectorBuffer:WriteVariantMap .emmylua/VectorBuffer.d.lua:333 #1',
      { kind: 'boolean' },
    )
  }
  /** 用 source、size 创建 VectorBuffer。 */
  public static construct(source: Deserializer, size: number): VectorBuffer
  /** 创建使用默认参数的 VectorBuffer。 */
  public static construct(): VectorBuffer
  public static construct(...args: [source: Deserializer, size: number] | []): VectorBuffer {
    switch (args.length) {
      case 0: {
        return VectorBuffer.wrap(
          SdkReturn.check(
            Raw.VectorBuffer.new(),
            'VectorBuffer.new .emmylua/VectorBuffer.d.lua:17 #1',
            { kind: 'VectorBuffer', classes: ['VectorBuffer'] },
          ),
        )
      }
      case 2: {
        const [v0, v1] = args
        return VectorBuffer.wrap(
          SdkReturn.check(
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
    return Variant.wrap(
      SdkReturn.check(
        this.native.ReadVariant(),
        'VectorBuffer:ReadVariant .emmylua/VectorBuffer.d.lua:165 #1',
        { kind: 'Variant', classes: ['Variant'] },
      ),
    )
  }
  /** Read string hash from VectorBuffer. */
  public ReadStringHash(): StringHash {
    const hash = SdkReturn.check(
      this.native.ReadStringHash(),
      'VectorBuffer:ReadStringHash .emmylua/VectorBuffer.d.lua:153 #1',
      {
        kind: 'union',
        alternatives: [{ kind: 'StringHash', classes: ['StringHash'] }, { kind: 'string' }],
      },
    )
    return typeof hash === 'string' ? StringHash.create(hash) : StringHash.wrap(hash)
  }

  /** Read variant by type from VectorBuffer. */
  public ReadVariantByType(typeValue: number): Variant {
    return Variant.wrap(
      SdkReturn.check(
        this.native.ReadVariant(typeValue),
        'VectorBuffer:ReadVariant .emmylua/VectorBuffer.d.lua:169 #1',
        { kind: 'Variant', classes: ['Variant'] },
      ),
    )
  }

  /** Write string hash to VectorBuffer. */
  public WriteStringHash(value: string): boolean {
    return SdkReturn.check(
      this.native.WriteStringHash(value),
      'VectorBuffer:WriteStringHash .emmylua/VectorBuffer.d.lua:305 #1',
      { kind: 'boolean' },
    )
  }

  /** Write variant to VectorBuffer. */
  public WriteVariant(value: Variant): boolean {
    return SdkReturn.check(
      this.native.WriteVariant(value.native),
      'VectorBuffer:WriteVariant .emmylua/VectorBuffer.d.lua:321 #1',
      { kind: 'boolean' },
    )
  }

  /** Write variant data to VectorBuffer. */
  public WriteVariantData(value: Variant): boolean {
    return SdkReturn.check(
      this.native.WriteVariantData(value.native),
      'VectorBuffer:WriteVariantData .emmylua/VectorBuffer.d.lua:325 #1',
      { kind: 'boolean' },
    )
  }

  /** Read variant vector from VectorBuffer. */
  public ReadVariantVector(): ReadonlyArray<Variant> {
    return SdkReturn.check(
      this.native.ReadVariantVector(),
      'VectorBuffer:ReadVariantVector .emmylua/VectorBuffer.d.lua:172 #1',
      { kind: 'array', element: { kind: 'Variant', classes: ['Variant'] } },
    ).map((value) => Variant.wrap(value))
  }

  /** Write variant vector to VectorBuffer. */
  public WriteVariantVector(value: ReadonlyArray<Variant>): boolean {
    return SdkReturn.check(
      this.native.WriteVariantVector(value.map((value) => value.native)),
      'VectorBuffer:WriteVariantVector .emmylua/VectorBuffer.d.lua:329 #1',
      { kind: 'boolean' },
    )
  }

  /** 用 source、size 创建 VectorBuffer。 */
  public static create(source: Deserializer, size: number): VectorBuffer
  /** 创建使用默认参数的 VectorBuffer。 */
  public static create(): VectorBuffer
  public static create(...values: [source: Deserializer, size: number] | []): VectorBuffer {
    switch (values.length) {
      case 0: {
        return VectorBuffer.wrap(
          SdkReturn.check(Raw.VectorBuffer(), 'VectorBuffer .emmylua/VectorBuffer.d.lua:7 #1', {
            kind: 'VectorBuffer',
            classes: ['VectorBuffer'],
          }),
        )
      }
      case 2: {
        const [arg0, arg1] = values
        return VectorBuffer.wrap(
          SdkReturn.check(
            Raw.VectorBuffer(arg0.native, arg1),
            'VectorBuffer .emmylua/VectorBuffer.d.lua:6 #1',
            { kind: 'VectorBuffer', classes: ['VectorBuffer'] },
          ),
        )
      }
    }
  }
  /** Compress vector buffer using src. */
  public static compress(src: VectorBuffer): VectorBuffer {
    return VectorBuffer.wrap(
      SdkReturn.check(
        Raw.CompressVectorBuffer(src.native),
        'CompressVectorBuffer .emmylua/Compression.d.lua:7 #1',
        { kind: 'VectorBuffer', classes: ['VectorBuffer'] },
      ),
    )
  }
  /** Decompress vector buffer using src. */
  public static decompress(src: VectorBuffer): VectorBuffer {
    return VectorBuffer.wrap(
      SdkReturn.check(
        Raw.DecompressVectorBuffer(src.native),
        'DecompressVectorBuffer .emmylua/Compression.d.lua:11 #1',
        { kind: 'VectorBuffer', classes: ['VectorBuffer'] },
      ),
    )
  }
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
export class AnimationSet2D {
  declare private readonly __AnimationSet2D: never
  /** 通过父类读取同一引擎对象的继承成员。 */
  public get base(): Resource {
    return Resource.wrap(this.native)
  }
  /** @internal */
  public readonly native: Raw.AnimationSet2D
  private constructor(value: Raw.AnimationSet2D) {
    this.native = value
  }
  /** @internal */
  public static wrap(value: Raw.AnimationSet2D): AnimationSet2D {
    return new AnimationSet2D(value)
  }
  /** The AnimationSet2D number of animations. */
  public get numAnimations(): number {
    return this.native.numAnimations
  }
  /** Return AnimationSet2D number of animations. */
  public GetNumAnimations(): number {
    return SdkReturn.check(
      this.native.GetNumAnimations(),
      'AnimationSet2D:GetNumAnimations .emmylua/AnimationSet2D.d.lua:9 #1',
      { kind: 'integer' },
    )
  }
  /** Return AnimationSet2D animation. */
  public GetAnimation(index: number): string {
    return SdkReturn.check(
      this.native.GetAnimation(index),
      'AnimationSet2D:GetAnimation .emmylua/AnimationSet2D.d.lua:13 #1',
      { kind: 'string' },
    )
  }
}

/**
 * Blend space resource，继承自 Resource。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class BlendSpaceResource {
  declare private readonly __BlendSpaceResource: never
  /** 通过父类读取同一引擎对象的继承成员。 */
  public get base(): Resource {
    return Resource.wrap(this.native)
  }
  /** @internal */
  public readonly native: Raw.BlendSpaceResource
  private constructor(value: Raw.BlendSpaceResource) {
    this.native = value
  }
  /** @internal */
  public static wrap(value: Raw.BlendSpaceResource): BlendSpaceResource {
    return new BlendSpaceResource(value)
  }
  /** Return BlendSpaceResource blend space. */
  public GetBlendSpace(): BlendSpaceBase {
    return BlendSpaceBase.wrap(
      SdkReturn.check(
        this.native.GetBlendSpace(),
        'BlendSpaceResource:GetBlendSpace .emmylua/BlendSpace.d.lua:33 #1',
        { kind: 'BlendSpaceBase', classes: ['BlendSpaceBase', 'BlendSpace1D', 'BlendSpace2D'] },
      ),
    )
  }
}

/**
 * CPU texture，继承自 Resource。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class CPUTexture {
  declare private readonly __CPUTexture: never
  /** 通过父类读取同一引擎对象的继承成员。 */
  public get base(): Resource {
    return Resource.wrap(this.native)
  }
  /** @internal */
  public readonly native: Raw.CPUTexture
  private constructor(value: Raw.CPUTexture) {
    this.native = value
  }
  /** @internal */
  public static wrap(value: Raw.CPUTexture): CPUTexture {
    return new CPUTexture(value)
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
    return SdkReturn.check(
      this.native.GetFormat(),
      'CPUTexture:GetFormat .emmylua/CPUTexture.d.lua:14 #1',
      { kind: 'integer' },
    )
  }
  /** Return the pixel width of mip zero. */
  public GetWidth(): number {
    return SdkReturn.check(
      this.native.GetWidth(),
      'CPUTexture:GetWidth .emmylua/CPUTexture.d.lua:18 #1',
      { kind: 'integer' },
    )
  }
  /** Return the pixel height of mip zero. */
  public GetHeight(): number {
    return SdkReturn.check(
      this.native.GetHeight(),
      'CPUTexture:GetHeight .emmylua/CPUTexture.d.lua:22 #1',
      { kind: 'integer' },
    )
  }
  /** Return the number of stored mip levels. */
  public GetNumMips(): number {
    return SdkReturn.check(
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
    return SdkReturn.check(
      this.native.SaveNPY(filePath, ...options),
      'CPUTexture:SaveNPY .emmylua/CPUTexture.d.lua:33 #1',
      { kind: 'boolean' },
    )
  }
}

/**
 * Cascade particle system resource，用于访问引擎资源数据。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class CascadeParticleSystem {
  declare private readonly __CascadeParticleSystem: never
  /** 通过父类读取同一引擎对象的继承成员。 */
  public get base(): Resource {
    return Resource.wrap(this.native)
  }
  /** @internal */
  public readonly native: Raw.CascadeParticleSystem
  private constructor(value: Raw.CascadeParticleSystem) {
    this.native = value
  }
  /** @internal */
  public static wrap(value: Raw.CascadeParticleSystem): CascadeParticleSystem {
    return new CascadeParticleSystem(value)
  }
  /** Return CascadeParticleSystemResource number of emitters. */
  public GetNumEmitters(): number {
    return SdkReturn.check(
      this.native.GetNumEmitters(),
      'CascadeParticleSystem:GetNumEmitters .emmylua/CascadeParticleSystem.d.lua:8 #1',
      { kind: 'integer' },
    )
  }
}

/**
 * Color LUT，继承自 Resource。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class ColorLUT {
  declare private readonly __ColorLUT: never
  /** 通过父类读取同一引擎对象的继承成员。 */
  public get base(): Resource {
    return Resource.wrap(this.native)
  }
  /** @internal */
  public readonly native: Raw.ColorLUT
  private constructor(value: Raw.ColorLUT) {
    this.native = value
  }
  /** @internal */
  public static wrap(value: Raw.ColorLUT): ColorLUT {
    return new ColorLUT(value)
  }
  /** The ColorLUT texture3D. */
  public get texture3D(): Texture3D {
    return Texture3D.wrap(this.native.texture3D)
  }
  /** The ColorLUT texture2D strip. */
  public get texture2DStrip(): Texture2D {
    return Texture2D.wrap(this.native.texture2DStrip)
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
    return Texture3D.wrap(
      SdkReturn.check(
        this.native.GetTexture3D(),
        'ColorLUT:GetTexture3D .emmylua/ColorLUT.d.lua:21 #1',
        { kind: 'Texture3D', classes: ['Texture3D'] },
      ),
    )
  }
  /** Return ColorLUT texture2D strip. */
  public GetTexture2DStrip(): Texture2D {
    return Texture2D.wrap(
      SdkReturn.check(
        this.native.GetTexture2DStrip(),
        'ColorLUT:GetTexture2DStrip .emmylua/ColorLUT.d.lua:24 #1',
        { kind: 'Texture2D', classes: ['Texture2D', 'VideoTexture'] },
      ),
    )
  }
  /** 返回当前大小。 */
  public GetSize(): number {
    return SdkReturn.check(
      this.native.GetSize(),
      'ColorLUT:GetSize .emmylua/ColorLUT.d.lua:27 #1',
      {
        kind: 'integer',
      },
    )
  }
  /** Return ColorLUT format. */
  public GetFormat(): number {
    return SdkReturn.check(
      this.native.GetFormat(),
      'ColorLUT:GetFormat .emmylua/ColorLUT.d.lua:30 #1',
      { kind: 'integer' },
    )
  }
  /** Return ColorLUT title. */
  public GetTitle(): string {
    return SdkReturn.check(
      this.native.GetTitle(),
      'ColorLUT:GetTitle .emmylua/ColorLUT.d.lua:33 #1',
      { kind: 'string' },
    )
  }
  /** Sample ColorLUT CPU. */
  public SampleCPU(input: Color): Color {
    return Color.wrap(
      SdkReturn.check(
        this.native.SampleCPU(input.native),
        'ColorLUT:SampleCPU .emmylua/ColorLUT.d.lua:37 #1',
        { kind: 'Color', classes: ['Color'] },
      ),
    )
  }
}

/**
 * Font，继承自 Resource。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class Font {
  declare private readonly __Font: never
  /** 通过父类读取同一引擎对象的继承成员。 */
  public get base(): Resource {
    return Resource.wrap(this.native)
  }
  /** @internal */
  public readonly native: Raw.Font
  private constructor(value: Raw.Font) {
    this.native = value
  }
  /** @internal */
  public static wrap(value: Raw.Font): Font {
    return new Font(value)
  }
  /** The Font absolute glyph offset. */
  public get absoluteGlyphOffset(): IntVector2 {
    return IntVector2.wrap(this.native.absoluteGlyphOffset)
  }
  /** Set the Font absolute glyph offset. */
  public set absoluteGlyphOffset(value: IntVector2) {
    this.native.absoluteGlyphOffset = value.native
  }
  /** The Font scaled glyph offset. */
  public get scaledGlyphOffset(): Vector2 {
    return Vector2.wrap(this.native.scaledGlyphOffset)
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
    SdkReturn.check(result, 'Font:SetAbsoluteGlyphOffset .emmylua/Font.d.lua:24 #1', {
      kind: 'nil',
    })
  }
  /** Set Font scaled glyph offset. */
  public SetScaledGlyphOffset(offset: Vector2): void {
    const [result] = this.native.SetScaledGlyphOffset(offset.native)
    SdkReturn.check(result, 'Font:SetScaledGlyphOffset .emmylua/Font.d.lua:28 #1', { kind: 'nil' })
  }
  /** Return Font absolute glyph offset. */
  public GetAbsoluteGlyphOffset(): IntVector2 {
    return IntVector2.wrap(
      SdkReturn.check(
        this.native.GetAbsoluteGlyphOffset(),
        'Font:GetAbsoluteGlyphOffset .emmylua/Font.d.lua:31 #1',
        { kind: 'IntVector2', classes: ['IntVector2'] },
      ),
    )
  }
  /** Return Font scaled glyph offset. */
  public GetScaledGlyphOffset(): Vector2 {
    return Vector2.wrap(
      SdkReturn.check(
        this.native.GetScaledGlyphOffset(),
        'Font:GetScaledGlyphOffset .emmylua/Font.d.lua:34 #1',
        { kind: 'Vector2', classes: ['Vector2'] },
      ),
    )
  }
  /** Return Font total glyph offset. */
  public GetTotalGlyphOffset(pointSize: number): IntVector2 {
    return IntVector2.wrap(
      SdkReturn.check(
        this.native.GetTotalGlyphOffset(pointSize),
        'Font:GetTotalGlyphOffset .emmylua/Font.d.lua:38 #1',
        { kind: 'IntVector2', classes: ['IntVector2'] },
      ),
    )
  }
  /** Return Font font type. */
  public GetFontType(): number {
    return SdkReturn.check(
      this.native.GetFontType(),
      'Font:GetFontType .emmylua/Font.d.lua:41 #1',
      {
        kind: 'integer',
      },
    )
  }
  /** Check whether Font is SDF font. */
  public IsSDFFont(): boolean {
    return SdkReturn.check(this.native.IsSDFFont(), 'Font:IsSDFFont .emmylua/Font.d.lua:44 #1', {
      kind: 'boolean',
    })
  }
}

/**
 * Object animation，继承自 Resource。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class ObjectAnimation {
  declare private readonly __ObjectAnimation: never
  /** 通过父类读取同一引擎对象的继承成员。 */
  public get base(): Resource {
    return Resource.wrap(this.native)
  }
  /** @internal */
  public readonly native: Raw.ObjectAnimation
  private constructor(value: Raw.ObjectAnimation) {
    this.native = value
  }
  /** @internal */
  public static wrap(value: Raw.ObjectAnimation): ObjectAnimation {
    return new ObjectAnimation(value)
  }
  /** Add ObjectAnimation attribute animation. */
  public AddAttributeAnimation(
    name: string,
    attributeAnimation: ValueAnimation,
    ...options: [wrapMode?: number, speed?: number]
  ): void {
    const [result] = this.native.AddAttributeAnimation(name, attributeAnimation.native, ...options)
    SdkReturn.check(
      result,
      'ObjectAnimation:AddAttributeAnimation .emmylua/ObjectAnimation.d.lua:26 #1',
      { kind: 'nil' },
    )
  }
  /** Remove ObjectAnimation attribute animation. */
  public RemoveAttributeAnimation(name: string): void {
    const [result] = this.native.RemoveAttributeAnimation(name)
    SdkReturn.check(
      result,
      'ObjectAnimation:RemoveAttributeAnimation .emmylua/ObjectAnimation.d.lua:30 #1',
      { kind: 'nil' },
    )
  }
  /** Return ObjectAnimation attribute animation. */
  public GetAttributeAnimation(name: string): ValueAnimation {
    return ValueAnimation.wrap(
      SdkReturn.check(
        this.native.GetAttributeAnimation(name),
        'ObjectAnimation:GetAttributeAnimation .emmylua/ObjectAnimation.d.lua:38 #1',
        { kind: 'ValueAnimation', classes: ['ValueAnimation'] },
      ),
    )
  }
  /** Return ObjectAnimation attribute animation wrap mode. */
  public GetAttributeAnimationWrapMode(name: string): number {
    return SdkReturn.check(
      this.native.GetAttributeAnimationWrapMode(name),
      'ObjectAnimation:GetAttributeAnimationWrapMode .emmylua/ObjectAnimation.d.lua:42 #1',
      { kind: 'integer' },
    )
  }
  /** Return ObjectAnimation attribute animation speed. */
  public GetAttributeAnimationSpeed(name: string): number {
    return SdkReturn.check(
      this.native.GetAttributeAnimationSpeed(name),
      'ObjectAnimation:GetAttributeAnimationSpeed .emmylua/ObjectAnimation.d.lua:46 #1',
      { kind: 'number' },
    )
  }
  /** 创建使用默认参数的 ObjectAnimation。 */
  public static construct(): ObjectAnimation {
    return ObjectAnimation.wrap(
      SdkReturn.check(
        Raw.ObjectAnimation.new(),
        'ObjectAnimation.new .emmylua/ObjectAnimation.d.lua:19 #1',
        { kind: 'ObjectAnimation', classes: ['ObjectAnimation'] },
      ),
    )
  }
  /** Remove ObjectAnimation attribute animation by value animation. */
  public RemoveAttributeAnimationByValueAnimation(attributeAnimation: ValueAnimation): void {
    const [result] = this.native.RemoveAttributeAnimation(attributeAnimation.native)
    SdkReturn.check(
      result,
      'ObjectAnimation:RemoveAttributeAnimation .emmylua/ObjectAnimation.d.lua:34 #1',
      { kind: 'nil' },
    )
  }

  /** 创建使用默认参数的 ObjectAnimation。 */
  public static create(): ObjectAnimation {
    return ObjectAnimation.wrap(
      SdkReturn.check(
        Raw.ObjectAnimation(),
        'ObjectAnimation .emmylua/ObjectAnimation.d.lua:16 #1',
        {
          kind: 'ObjectAnimation',
          classes: ['ObjectAnimation'],
        },
      ),
    )
  }
}

/**
 * Particle effect，继承自 Resource。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class ParticleEffect {
  declare private readonly __ParticleEffect: never
  /** 通过父类读取同一引擎对象的继承成员。 */
  public get base(): Resource {
    return Resource.wrap(this.native)
  }
  /** @internal */
  public readonly native: Raw.ParticleEffect
  private constructor(value: Raw.ParticleEffect) {
    this.native = value
  }
  /** @internal */
  public static wrap(value: Raw.ParticleEffect): ParticleEffect {
    return new ParticleEffect(value)
  }
  /** The ParticleEffect material. */
  public get material(): Material {
    return Material.wrap(this.native.material)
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
    return Vector3.wrap(this.native.emitterSize)
  }
  /** Set the ParticleEffect emitter size. */
  public set emitterSize(value: Vector3) {
    this.native.emitterSize = value.native
  }
  /** The ParticleEffect minimum direction. */
  public get minDirection(): Vector3 {
    return Vector3.wrap(this.native.minDirection)
  }
  /** Set the ParticleEffect minimum direction. */
  public set minDirection(value: Vector3) {
    this.native.minDirection = value.native
  }
  /** The ParticleEffect maximum direction. */
  public get maxDirection(): Vector3 {
    return Vector3.wrap(this.native.maxDirection)
  }
  /** Set the ParticleEffect maximum direction. */
  public set maxDirection(value: Vector3) {
    this.native.maxDirection = value.native
  }
  /** The ParticleEffect constant force. */
  public get constantForce(): Vector3 {
    return Vector3.wrap(this.native.constantForce)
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
    return Vector2.wrap(this.native.minParticleSize)
  }
  /** Set the ParticleEffect minimum particle size. */
  public set minParticleSize(value: Vector2) {
    this.native.minParticleSize = value.native
  }
  /** The ParticleEffect maximum particle size. */
  public get maxParticleSize(): Vector2 {
    return Vector2.wrap(this.native.maxParticleSize)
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
    SdkReturn.check(result, 'ParticleEffect:SetMaterial .emmylua/ParticleEffect.d.lua:84 #1', {
      kind: 'nil',
    })
  }
  /** Set ParticleEffect number of particles. */
  public SetNumParticles(num: number): void {
    const [result] = this.native.SetNumParticles(num)
    SdkReturn.check(result, 'ParticleEffect:SetNumParticles .emmylua/ParticleEffect.d.lua:88 #1', {
      kind: 'nil',
    })
  }
  /** Set ParticleEffect update invisible. */
  public SetUpdateInvisible(enable: boolean): void {
    const [result] = this.native.SetUpdateInvisible(enable)
    SdkReturn.check(
      result,
      'ParticleEffect:SetUpdateInvisible .emmylua/ParticleEffect.d.lua:92 #1',
      { kind: 'nil' },
    )
  }
  /** Set ParticleEffect relative. */
  public SetRelative(enable: boolean): void {
    const [result] = this.native.SetRelative(enable)
    SdkReturn.check(result, 'ParticleEffect:SetRelative .emmylua/ParticleEffect.d.lua:96 #1', {
      kind: 'nil',
    })
  }
  /** Set ParticleEffect scaled. */
  public SetScaled(enable: boolean): void {
    const [result] = this.native.SetScaled(enable)
    SdkReturn.check(result, 'ParticleEffect:SetScaled .emmylua/ParticleEffect.d.lua:100 #1', {
      kind: 'nil',
    })
  }
  /** Set ParticleEffect sorted. */
  public SetSorted(enable: boolean): void {
    const [result] = this.native.SetSorted(enable)
    SdkReturn.check(result, 'ParticleEffect:SetSorted .emmylua/ParticleEffect.d.lua:104 #1', {
      kind: 'nil',
    })
  }
  /** Set ParticleEffect fixed screen size. */
  public SetFixedScreenSize(enable: boolean): void {
    const [result] = this.native.SetFixedScreenSize(enable)
    SdkReturn.check(
      result,
      'ParticleEffect:SetFixedScreenSize .emmylua/ParticleEffect.d.lua:108 #1',
      { kind: 'nil' },
    )
  }
  /** Set ParticleEffect animation lod bias. */
  public SetAnimationLodBias(lodBias: number): void {
    const [result] = this.native.SetAnimationLodBias(lodBias)
    SdkReturn.check(
      result,
      'ParticleEffect:SetAnimationLodBias .emmylua/ParticleEffect.d.lua:112 #1',
      { kind: 'nil' },
    )
  }
  /** Set ParticleEffect emitter type. */
  public SetEmitterType(typeValue: number): void {
    const [result] = this.native.SetEmitterType(typeValue)
    SdkReturn.check(result, 'ParticleEffect:SetEmitterType .emmylua/ParticleEffect.d.lua:116 #1', {
      kind: 'nil',
    })
  }
  /** Set ParticleEffect emitter size. */
  public SetEmitterSize(size: Vector3): void {
    const [result] = this.native.SetEmitterSize(size.native)
    SdkReturn.check(result, 'ParticleEffect:SetEmitterSize .emmylua/ParticleEffect.d.lua:120 #1', {
      kind: 'nil',
    })
  }
  /** Set ParticleEffect minimum direction. */
  public SetMinDirection(direction: Vector3): void {
    const [result] = this.native.SetMinDirection(direction.native)
    SdkReturn.check(result, 'ParticleEffect:SetMinDirection .emmylua/ParticleEffect.d.lua:124 #1', {
      kind: 'nil',
    })
  }
  /** Set ParticleEffect maximum direction. */
  public SetMaxDirection(direction: Vector3): void {
    const [result] = this.native.SetMaxDirection(direction.native)
    SdkReturn.check(result, 'ParticleEffect:SetMaxDirection .emmylua/ParticleEffect.d.lua:128 #1', {
      kind: 'nil',
    })
  }
  /** Set ParticleEffect constant force. */
  public SetConstantForce(force: Vector3): void {
    const [result] = this.native.SetConstantForce(force.native)
    SdkReturn.check(
      result,
      'ParticleEffect:SetConstantForce .emmylua/ParticleEffect.d.lua:132 #1',
      {
        kind: 'nil',
      },
    )
  }
  /** Set ParticleEffect damping force. */
  public SetDampingForce(force: number): void {
    const [result] = this.native.SetDampingForce(force)
    SdkReturn.check(result, 'ParticleEffect:SetDampingForce .emmylua/ParticleEffect.d.lua:136 #1', {
      kind: 'nil',
    })
  }
  /** Set ParticleEffect active time. */
  public SetActiveTime(time: number): void {
    const [result] = this.native.SetActiveTime(time)
    SdkReturn.check(result, 'ParticleEffect:SetActiveTime .emmylua/ParticleEffect.d.lua:140 #1', {
      kind: 'nil',
    })
  }
  /** Set ParticleEffect inactive time. */
  public SetInactiveTime(time: number): void {
    const [result] = this.native.SetInactiveTime(time)
    SdkReturn.check(result, 'ParticleEffect:SetInactiveTime .emmylua/ParticleEffect.d.lua:144 #1', {
      kind: 'nil',
    })
  }
  /** Set ParticleEffect minimum emission rate. */
  public SetMinEmissionRate(rate: number): void {
    const [result] = this.native.SetMinEmissionRate(rate)
    SdkReturn.check(
      result,
      'ParticleEffect:SetMinEmissionRate .emmylua/ParticleEffect.d.lua:148 #1',
      { kind: 'nil' },
    )
  }
  /** Set ParticleEffect maximum emission rate. */
  public SetMaxEmissionRate(rate: number): void {
    const [result] = this.native.SetMaxEmissionRate(rate)
    SdkReturn.check(
      result,
      'ParticleEffect:SetMaxEmissionRate .emmylua/ParticleEffect.d.lua:152 #1',
      { kind: 'nil' },
    )
  }
  /** Set ParticleEffect minimum particle size. */
  public SetMinParticleSize(size: Vector2): void {
    const [result] = this.native.SetMinParticleSize(size.native)
    SdkReturn.check(
      result,
      'ParticleEffect:SetMinParticleSize .emmylua/ParticleEffect.d.lua:156 #1',
      { kind: 'nil' },
    )
  }
  /** Set ParticleEffect maximum particle size. */
  public SetMaxParticleSize(size: Vector2): void {
    const [result] = this.native.SetMaxParticleSize(size.native)
    SdkReturn.check(
      result,
      'ParticleEffect:SetMaxParticleSize .emmylua/ParticleEffect.d.lua:160 #1',
      { kind: 'nil' },
    )
  }
  /** Set ParticleEffect minimum time to live. */
  public SetMinTimeToLive(time: number): void {
    const [result] = this.native.SetMinTimeToLive(time)
    SdkReturn.check(
      result,
      'ParticleEffect:SetMinTimeToLive .emmylua/ParticleEffect.d.lua:164 #1',
      {
        kind: 'nil',
      },
    )
  }
  /** Set ParticleEffect maximum time to live. */
  public SetMaxTimeToLive(time: number): void {
    const [result] = this.native.SetMaxTimeToLive(time)
    SdkReturn.check(
      result,
      'ParticleEffect:SetMaxTimeToLive .emmylua/ParticleEffect.d.lua:168 #1',
      {
        kind: 'nil',
      },
    )
  }
  /** Set ParticleEffect minimum velocity. */
  public SetMinVelocity(velocity: number): void {
    const [result] = this.native.SetMinVelocity(velocity)
    SdkReturn.check(result, 'ParticleEffect:SetMinVelocity .emmylua/ParticleEffect.d.lua:172 #1', {
      kind: 'nil',
    })
  }
  /** Set ParticleEffect maximum velocity. */
  public SetMaxVelocity(velocity: number): void {
    const [result] = this.native.SetMaxVelocity(velocity)
    SdkReturn.check(result, 'ParticleEffect:SetMaxVelocity .emmylua/ParticleEffect.d.lua:176 #1', {
      kind: 'nil',
    })
  }
  /** Set ParticleEffect minimum rotation. */
  public SetMinRotation(rotation: number): void {
    const [result] = this.native.SetMinRotation(rotation)
    SdkReturn.check(result, 'ParticleEffect:SetMinRotation .emmylua/ParticleEffect.d.lua:180 #1', {
      kind: 'nil',
    })
  }
  /** Set ParticleEffect maximum rotation. */
  public SetMaxRotation(rotation: number): void {
    const [result] = this.native.SetMaxRotation(rotation)
    SdkReturn.check(result, 'ParticleEffect:SetMaxRotation .emmylua/ParticleEffect.d.lua:184 #1', {
      kind: 'nil',
    })
  }
  /** Set ParticleEffect minimum rotation speed. */
  public SetMinRotationSpeed(speed: number): void {
    const [result] = this.native.SetMinRotationSpeed(speed)
    SdkReturn.check(
      result,
      'ParticleEffect:SetMinRotationSpeed .emmylua/ParticleEffect.d.lua:188 #1',
      { kind: 'nil' },
    )
  }
  /** Set ParticleEffect maximum rotation speed. */
  public SetMaxRotationSpeed(speed: number): void {
    const [result] = this.native.SetMaxRotationSpeed(speed)
    SdkReturn.check(
      result,
      'ParticleEffect:SetMaxRotationSpeed .emmylua/ParticleEffect.d.lua:192 #1',
      { kind: 'nil' },
    )
  }
  /** Set ParticleEffect size add. */
  public SetSizeAdd(sizeAdd: number): void {
    const [result] = this.native.SetSizeAdd(sizeAdd)
    SdkReturn.check(result, 'ParticleEffect:SetSizeAdd .emmylua/ParticleEffect.d.lua:196 #1', {
      kind: 'nil',
    })
  }
  /** Set ParticleEffect size mul. */
  public SetSizeMul(sizeMul: number): void {
    const [result] = this.native.SetSizeMul(sizeMul)
    SdkReturn.check(result, 'ParticleEffect:SetSizeMul .emmylua/ParticleEffect.d.lua:200 #1', {
      kind: 'nil',
    })
  }
  /** Add ParticleEffect color time. */
  public AddColorTime(color: Color, time: number): void {
    const [result] = this.native.AddColorTime(color.native, time)
    SdkReturn.check(result, 'ParticleEffect:AddColorTime .emmylua/ParticleEffect.d.lua:205 #1', {
      kind: 'nil',
    })
  }
  /** Add ParticleEffect color frame. */
  public AddColorFrame(colorFrame: ColorFrame): void {
    const [result] = this.native.AddColorFrame(colorFrame.native)
    SdkReturn.check(result, 'ParticleEffect:AddColorFrame .emmylua/ParticleEffect.d.lua:209 #1', {
      kind: 'nil',
    })
  }
  /** Remove ParticleEffect color frame. */
  public RemoveColorFrame(index: number): void {
    const [result] = this.native.RemoveColorFrame(index)
    SdkReturn.check(
      result,
      'ParticleEffect:RemoveColorFrame .emmylua/ParticleEffect.d.lua:213 #1',
      {
        kind: 'nil',
      },
    )
  }
  /** Set ParticleEffect color frame. */
  public SetColorFrame(index: number, colorFrame: ColorFrame): void {
    const [result] = this.native.SetColorFrame(index, colorFrame.native)
    SdkReturn.check(result, 'ParticleEffect:SetColorFrame .emmylua/ParticleEffect.d.lua:218 #1', {
      kind: 'nil',
    })
  }
  /** Set ParticleEffect number of color frames. */
  public SetNumColorFrames(numberValue: number): void {
    const [result] = this.native.SetNumColorFrames(numberValue)
    SdkReturn.check(
      result,
      'ParticleEffect:SetNumColorFrames .emmylua/ParticleEffect.d.lua:222 #1',
      { kind: 'nil' },
    )
  }
  /** Sort ParticleEffect color frames. */
  public SortColorFrames(): void {
    const [result] = this.native.SortColorFrames()
    SdkReturn.check(result, 'ParticleEffect:SortColorFrames .emmylua/ParticleEffect.d.lua:225 #1', {
      kind: 'nil',
    })
  }
  /** Add ParticleEffect texture time. */
  public AddTextureTime(uv: Rect, time: number): void {
    const [result] = this.native.AddTextureTime(uv.native, time)
    SdkReturn.check(result, 'ParticleEffect:AddTextureTime .emmylua/ParticleEffect.d.lua:230 #1', {
      kind: 'nil',
    })
  }
  /** Add ParticleEffect texture frame. */
  public AddTextureFrame(textureFrame: TextureFrame): void {
    const [result] = this.native.AddTextureFrame(textureFrame.native)
    SdkReturn.check(result, 'ParticleEffect:AddTextureFrame .emmylua/ParticleEffect.d.lua:234 #1', {
      kind: 'nil',
    })
  }
  /** Remove ParticleEffect texture frame. */
  public RemoveTextureFrame(index: number): void {
    const [result] = this.native.RemoveTextureFrame(index)
    SdkReturn.check(
      result,
      'ParticleEffect:RemoveTextureFrame .emmylua/ParticleEffect.d.lua:238 #1',
      { kind: 'nil' },
    )
  }
  /** Set ParticleEffect texture frame. */
  public SetTextureFrame(index: number, textureFrame: TextureFrame): void {
    const [result] = this.native.SetTextureFrame(index, textureFrame.native)
    SdkReturn.check(result, 'ParticleEffect:SetTextureFrame .emmylua/ParticleEffect.d.lua:243 #1', {
      kind: 'nil',
    })
  }
  /** Set ParticleEffect number of texture frames. */
  public SetNumTextureFrames(numberValue: number): void {
    const [result] = this.native.SetNumTextureFrames(numberValue)
    SdkReturn.check(
      result,
      'ParticleEffect:SetNumTextureFrames .emmylua/ParticleEffect.d.lua:247 #1',
      { kind: 'nil' },
    )
  }
  /** Sort ParticleEffect texture frames. */
  public SortTextureFrames(): void {
    const [result] = this.native.SortTextureFrames()
    SdkReturn.check(
      result,
      'ParticleEffect:SortTextureFrames .emmylua/ParticleEffect.d.lua:250 #1',
      { kind: 'nil' },
    )
  }
  /** 创建当前对象的副本。 */
  public Clone(...options: [cloneName?: string]): ParticleEffect {
    return ParticleEffect.wrap(
      SdkReturn.check(
        this.native.Clone(...options),
        'ParticleEffect:Clone .emmylua/ParticleEffect.d.lua:254 #1',
        { kind: 'ParticleEffect', classes: ['ParticleEffect'] },
      ),
    )
  }
  /** 返回指定的渲染材质。 */
  public GetMaterial(): Material {
    return Material.wrap(
      SdkReturn.check(
        this.native.GetMaterial(),
        'ParticleEffect:GetMaterial .emmylua/ParticleEffect.d.lua:257 #1',
        { kind: 'Material', classes: ['Material'] },
      ),
    )
  }
  /** Return ParticleEffect number of particles. */
  public GetNumParticles(): number {
    return SdkReturn.check(
      this.native.GetNumParticles(),
      'ParticleEffect:GetNumParticles .emmylua/ParticleEffect.d.lua:260 #1',
      { kind: 'integer' },
    )
  }
  /** Return ParticleEffect update invisible. */
  public GetUpdateInvisible(): boolean {
    return SdkReturn.check(
      this.native.GetUpdateInvisible(),
      'ParticleEffect:GetUpdateInvisible .emmylua/ParticleEffect.d.lua:263 #1',
      { kind: 'boolean' },
    )
  }
  /** 判断是否使用相对坐标。 */
  public IsRelative(): boolean {
    return SdkReturn.check(
      this.native.IsRelative(),
      'ParticleEffect:IsRelative .emmylua/ParticleEffect.d.lua:266 #1',
      { kind: 'boolean' },
    )
  }
  /** 判断是否应用缩放。 */
  public IsScaled(): boolean {
    return SdkReturn.check(
      this.native.IsScaled(),
      'ParticleEffect:IsScaled .emmylua/ParticleEffect.d.lua:269 #1',
      { kind: 'boolean' },
    )
  }
  /** 判断是否经过排序。 */
  public IsSorted(): boolean {
    return SdkReturn.check(
      this.native.IsSorted(),
      'ParticleEffect:IsSorted .emmylua/ParticleEffect.d.lua:272 #1',
      { kind: 'boolean' },
    )
  }
  /** 判断是否保持固定屏幕尺寸。 */
  public IsFixedScreenSize(): boolean {
    return SdkReturn.check(
      this.native.IsFixedScreenSize(),
      'ParticleEffect:IsFixedScreenSize .emmylua/ParticleEffect.d.lua:275 #1',
      { kind: 'boolean' },
    )
  }
  /** Return ParticleEffect animation lod bias. */
  public GetAnimationLodBias(): number {
    return SdkReturn.check(
      this.native.GetAnimationLodBias(),
      'ParticleEffect:GetAnimationLodBias .emmylua/ParticleEffect.d.lua:278 #1',
      { kind: 'number' },
    )
  }
  /** Return ParticleEffect emitter type. */
  public GetEmitterType(): number {
    return SdkReturn.check(
      this.native.GetEmitterType(),
      'ParticleEffect:GetEmitterType .emmylua/ParticleEffect.d.lua:281 #1',
      { kind: 'integer' },
    )
  }
  /** Return ParticleEffect emitter size. */
  public GetEmitterSize(): Vector3 {
    return Vector3.wrap(
      SdkReturn.check(
        this.native.GetEmitterSize(),
        'ParticleEffect:GetEmitterSize .emmylua/ParticleEffect.d.lua:284 #1',
        { kind: 'Vector3', classes: ['Vector3'] },
      ),
    )
  }
  /** Return ParticleEffect minimum direction. */
  public GetMinDirection(): Vector3 {
    return Vector3.wrap(
      SdkReturn.check(
        this.native.GetMinDirection(),
        'ParticleEffect:GetMinDirection .emmylua/ParticleEffect.d.lua:287 #1',
        { kind: 'Vector3', classes: ['Vector3'] },
      ),
    )
  }
  /** Return ParticleEffect maximum direction. */
  public GetMaxDirection(): Vector3 {
    return Vector3.wrap(
      SdkReturn.check(
        this.native.GetMaxDirection(),
        'ParticleEffect:GetMaxDirection .emmylua/ParticleEffect.d.lua:290 #1',
        { kind: 'Vector3', classes: ['Vector3'] },
      ),
    )
  }
  /** Return ParticleEffect constant force. */
  public GetConstantForce(): Vector3 {
    return Vector3.wrap(
      SdkReturn.check(
        this.native.GetConstantForce(),
        'ParticleEffect:GetConstantForce .emmylua/ParticleEffect.d.lua:293 #1',
        { kind: 'Vector3', classes: ['Vector3'] },
      ),
    )
  }
  /** Return ParticleEffect damping force. */
  public GetDampingForce(): number {
    return SdkReturn.check(
      this.native.GetDampingForce(),
      'ParticleEffect:GetDampingForce .emmylua/ParticleEffect.d.lua:296 #1',
      { kind: 'number' },
    )
  }
  /** Return ParticleEffect active time. */
  public GetActiveTime(): number {
    return SdkReturn.check(
      this.native.GetActiveTime(),
      'ParticleEffect:GetActiveTime .emmylua/ParticleEffect.d.lua:299 #1',
      { kind: 'number' },
    )
  }
  /** Return ParticleEffect inactive time. */
  public GetInactiveTime(): number {
    return SdkReturn.check(
      this.native.GetInactiveTime(),
      'ParticleEffect:GetInactiveTime .emmylua/ParticleEffect.d.lua:302 #1',
      { kind: 'number' },
    )
  }
  /** Return ParticleEffect minimum emission rate. */
  public GetMinEmissionRate(): number {
    return SdkReturn.check(
      this.native.GetMinEmissionRate(),
      'ParticleEffect:GetMinEmissionRate .emmylua/ParticleEffect.d.lua:305 #1',
      { kind: 'number' },
    )
  }
  /** Return ParticleEffect maximum emission rate. */
  public GetMaxEmissionRate(): number {
    return SdkReturn.check(
      this.native.GetMaxEmissionRate(),
      'ParticleEffect:GetMaxEmissionRate .emmylua/ParticleEffect.d.lua:308 #1',
      { kind: 'number' },
    )
  }
  /** Return ParticleEffect minimum particle size. */
  public GetMinParticleSize(): Vector2 {
    return Vector2.wrap(
      SdkReturn.check(
        this.native.GetMinParticleSize(),
        'ParticleEffect:GetMinParticleSize .emmylua/ParticleEffect.d.lua:311 #1',
        { kind: 'Vector2', classes: ['Vector2'] },
      ),
    )
  }
  /** Return ParticleEffect maximum particle size. */
  public GetMaxParticleSize(): Vector2 {
    return Vector2.wrap(
      SdkReturn.check(
        this.native.GetMaxParticleSize(),
        'ParticleEffect:GetMaxParticleSize .emmylua/ParticleEffect.d.lua:314 #1',
        { kind: 'Vector2', classes: ['Vector2'] },
      ),
    )
  }
  /** Return ParticleEffect minimum time to live. */
  public GetMinTimeToLive(): number {
    return SdkReturn.check(
      this.native.GetMinTimeToLive(),
      'ParticleEffect:GetMinTimeToLive .emmylua/ParticleEffect.d.lua:317 #1',
      { kind: 'number' },
    )
  }
  /** Return ParticleEffect maximum time to live. */
  public GetMaxTimeToLive(): number {
    return SdkReturn.check(
      this.native.GetMaxTimeToLive(),
      'ParticleEffect:GetMaxTimeToLive .emmylua/ParticleEffect.d.lua:320 #1',
      { kind: 'number' },
    )
  }
  /** Return ParticleEffect minimum velocity. */
  public GetMinVelocity(): number {
    return SdkReturn.check(
      this.native.GetMinVelocity(),
      'ParticleEffect:GetMinVelocity .emmylua/ParticleEffect.d.lua:323 #1',
      { kind: 'number' },
    )
  }
  /** Return ParticleEffect maximum velocity. */
  public GetMaxVelocity(): number {
    return SdkReturn.check(
      this.native.GetMaxVelocity(),
      'ParticleEffect:GetMaxVelocity .emmylua/ParticleEffect.d.lua:326 #1',
      { kind: 'number' },
    )
  }
  /** Return ParticleEffect minimum rotation. */
  public GetMinRotation(): number {
    return SdkReturn.check(
      this.native.GetMinRotation(),
      'ParticleEffect:GetMinRotation .emmylua/ParticleEffect.d.lua:329 #1',
      { kind: 'number' },
    )
  }
  /** Return ParticleEffect maximum rotation. */
  public GetMaxRotation(): number {
    return SdkReturn.check(
      this.native.GetMaxRotation(),
      'ParticleEffect:GetMaxRotation .emmylua/ParticleEffect.d.lua:332 #1',
      { kind: 'number' },
    )
  }
  /** Return ParticleEffect minimum rotation speed. */
  public GetMinRotationSpeed(): number {
    return SdkReturn.check(
      this.native.GetMinRotationSpeed(),
      'ParticleEffect:GetMinRotationSpeed .emmylua/ParticleEffect.d.lua:335 #1',
      { kind: 'number' },
    )
  }
  /** Return ParticleEffect maximum rotation speed. */
  public GetMaxRotationSpeed(): number {
    return SdkReturn.check(
      this.native.GetMaxRotationSpeed(),
      'ParticleEffect:GetMaxRotationSpeed .emmylua/ParticleEffect.d.lua:338 #1',
      { kind: 'number' },
    )
  }
  /** Return ParticleEffect size add. */
  public GetSizeAdd(): number {
    return SdkReturn.check(
      this.native.GetSizeAdd(),
      'ParticleEffect:GetSizeAdd .emmylua/ParticleEffect.d.lua:341 #1',
      { kind: 'number' },
    )
  }
  /** Return ParticleEffect size mul. */
  public GetSizeMul(): number {
    return SdkReturn.check(
      this.native.GetSizeMul(),
      'ParticleEffect:GetSizeMul .emmylua/ParticleEffect.d.lua:344 #1',
      { kind: 'number' },
    )
  }
  /** Return ParticleEffect number of color frames. */
  public GetNumColorFrames(): number {
    return SdkReturn.check(
      this.native.GetNumColorFrames(),
      'ParticleEffect:GetNumColorFrames .emmylua/ParticleEffect.d.lua:347 #1',
      { kind: 'integer' },
    )
  }
  /** Return ParticleEffect color frame. */
  public GetColorFrame(index: number): ColorFrame {
    return ColorFrame.wrap(
      SdkReturn.check(
        this.native.GetColorFrame(index),
        'ParticleEffect:GetColorFrame .emmylua/ParticleEffect.d.lua:351 #1',
        { kind: 'ColorFrame', classes: ['ColorFrame'] },
      ),
    )
  }
  /** Return ParticleEffect number of texture frames. */
  public GetNumTextureFrames(): number {
    return SdkReturn.check(
      this.native.GetNumTextureFrames(),
      'ParticleEffect:GetNumTextureFrames .emmylua/ParticleEffect.d.lua:354 #1',
      { kind: 'integer' },
    )
  }
  /** Return ParticleEffect texture frame. */
  public GetTextureFrame(index: number): TextureFrame {
    return TextureFrame.wrap(
      SdkReturn.check(
        this.native.GetTextureFrame(index),
        'ParticleEffect:GetTextureFrame .emmylua/ParticleEffect.d.lua:358 #1',
        { kind: 'TextureFrame', classes: ['TextureFrame'] },
      ),
    )
  }
  /** 创建使用默认参数的 ParticleEffect。 */
  public static construct(): ParticleEffect {
    return ParticleEffect.wrap(
      SdkReturn.check(
        Raw.ParticleEffect.new(),
        'ParticleEffect.new .emmylua/ParticleEffect.d.lua:80 #1',
        { kind: 'ParticleEffect', classes: ['ParticleEffect'] },
      ),
    )
  }

  /** 创建使用默认参数的 ParticleEffect。 */
  public static create(): ParticleEffect {
    return ParticleEffect.wrap(
      SdkReturn.check(Raw.ParticleEffect(), 'ParticleEffect .emmylua/ParticleEffect.d.lua:45 #1', {
        kind: 'ParticleEffect',
        classes: ['ParticleEffect'],
      }),
    )
  }
}

/**
 * Particle effect2D，继承自 Resource。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class ParticleEffect2D {
  declare private readonly __ParticleEffect2D: never
  /** 通过父类读取同一引擎对象的继承成员。 */
  public get base(): Resource {
    return Resource.wrap(this.native)
  }
  /** @internal */
  public readonly native: Raw.ParticleEffect2D
  private constructor(value: Raw.ParticleEffect2D) {
    this.native = value
  }
  /** @internal */
  public static wrap(value: Raw.ParticleEffect2D): ParticleEffect2D {
    return new ParticleEffect2D(value)
  }
  /** 创建当前对象的副本。 */
  public Clone(...options: [cloneName?: string]): ParticleEffect2D {
    return ParticleEffect2D.wrap(
      SdkReturn.check(
        this.native.Clone(...options),
        'ParticleEffect2D:Clone .emmylua/ParticleEffect2D.d.lua:17 #1',
        { kind: 'ParticleEffect2D', classes: ['ParticleEffect2D'] },
      ),
    )
  }
}

/**
 * Prefab resource，继承自 Resource。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class PrefabResource {
  declare private readonly __PrefabResource: never
  /** 通过父类读取同一引擎对象的继承成员。 */
  public get base(): Resource {
    return Resource.wrap(this.native)
  }
  /** @internal */
  public readonly native: Raw.PrefabResource
  private constructor(value: Raw.PrefabResource) {
    this.native = value
  }
  /** @internal */
  public static wrap(value: Raw.PrefabResource): PrefabResource {
    return new PrefabResource(value)
  }
  /** Return the prefab's root node element. */
  public GetRootElement(): XMLElement {
    return XMLElement.wrap(
      SdkReturn.check(
        this.native.GetRootElement(),
        'PrefabResource:GetRootElement .emmylua/PrefabResource.d.lua:9 #1',
        { kind: 'XMLElement', classes: ['XMLElement'] },
      ),
    )
  }
  /** Return the XML resource that owns the prefab definition. */
  public GetXMLFile(): XMLFile {
    return XMLFile.wrap(
      SdkReturn.check(
        this.native.GetXMLFile(),
        'PrefabResource:GetXMLFile .emmylua/PrefabResource.d.lua:13 #1',
        { kind: 'XMLFile', classes: ['XMLFile'] },
      ),
    )
  }
}

/**
 * Resource with metadata，继承自 Resource。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class ResourceWithMetadata {
  declare private readonly __ResourceWithMetadata: never
  /** 通过父类读取同一引擎对象的继承成员。 */
  public get base(): Resource {
    return Resource.wrap(this.native)
  }
  /** @internal */
  public readonly native: Raw.ResourceWithMetadata
  private constructor(value: Raw.ResourceWithMetadata) {
    this.native = value
  }
  /** @internal */
  public static wrap(value: Raw.ResourceWithMetadata): ResourceWithMetadata {
    return new ResourceWithMetadata(value)
  }
  /** Remove ResourceWithMetadata metadata. */
  public RemoveMetadata(name: string): void {
    const [result] = this.native.RemoveMetadata(name)
    SdkReturn.check(result, 'ResourceWithMetadata:RemoveMetadata .emmylua/Resource.d.lua:46 #1', {
      kind: 'nil',
    })
  }
  /** Remove ResourceWithMetadata all metadata. */
  public RemoveAllMetadata(): void {
    const [result] = this.native.RemoveAllMetadata()
    SdkReturn.check(
      result,
      'ResourceWithMetadata:RemoveAllMetadata .emmylua/Resource.d.lua:49 #1',
      {
        kind: 'nil',
      },
    )
  }
  /** Return ResourceWithMetadata metadata. */
  public GetMetadata(name: string): Variant {
    return Variant.wrap(
      SdkReturn.check(
        this.native.GetMetadata(name),
        'ResourceWithMetadata:GetMetadata .emmylua/Resource.d.lua:53 #1',
        { kind: 'Variant', classes: ['Variant'] },
      ),
    )
  }
  /** Check for metadata on ResourceWithMetadata. */
  public HasMetadata(): boolean {
    return SdkReturn.check(
      this.native.HasMetadata(),
      'ResourceWithMetadata:HasMetadata .emmylua/Resource.d.lua:56 #1',
      { kind: 'boolean' },
    )
  }
  /** Add ResourceWithMetadata metadata. */
  public AddMetadata(name: string, value: Variant): void {
    const [result] = this.native.AddMetadata(name, value.native)
    SdkReturn.check(result, 'ResourceWithMetadata:AddMetadata .emmylua/Resource.d.lua:42 #1', {
      kind: 'nil',
    })
  }
}

/**
 * Sprite2D，继承自 Resource。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class Sprite2D {
  declare private readonly __Sprite2D: never
  /** 通过父类读取同一引擎对象的继承成员。 */
  public get base(): Resource {
    return Resource.wrap(this.native)
  }
  /** @internal */
  public readonly native: Raw.Sprite2D
  private constructor(value: Raw.Sprite2D) {
    this.native = value
  }
  /** @internal */
  public static wrap(value: Raw.Sprite2D): Sprite2D {
    return new Sprite2D(value)
  }
  /** The Sprite2D texture. */
  public get texture(): Texture2D {
    return Texture2D.wrap(this.native.texture)
  }
  /** Set the Sprite2D texture. */
  public set texture(value: Texture2D) {
    this.native.texture = value.native
  }
  /** The Sprite2D rectangle. */
  public get rectangle(): IntRect {
    return IntRect.wrap(this.native.rectangle)
  }
  /** Set the Sprite2D rectangle. */
  public set rectangle(value: IntRect) {
    this.native.rectangle = value.native
  }
  /** The Sprite2D hot spot. */
  public get hotSpot(): Vector2 {
    return Vector2.wrap(this.native.hotSpot)
  }
  /** Set the Sprite2D hot spot. */
  public set hotSpot(value: Vector2) {
    this.native.hotSpot = value.native
  }
  /** The Sprite2D offset. */
  public get offset(): IntVector2 {
    return IntVector2.wrap(this.native.offset)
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
    return SpriteSheet2D.wrap(this.native.spriteSheet)
  }
  /** Set the Sprite2D sprite sheet. */
  public set spriteSheet(value: SpriteSheet2D) {
    this.native.spriteSheet = value.native
  }
  /** 绑定绘制所用的纹理资源。 */
  public SetTexture(texture: Texture2D): void {
    const [result] = this.native.SetTexture(texture.native)
    SdkReturn.check(result, 'Sprite2D:SetTexture .emmylua/Sprite2D.d.lua:15 #1', { kind: 'nil' })
  }
  /** Set Sprite2D rectangle. */
  public SetRectangle(rectangle: IntRect): void {
    const [result] = this.native.SetRectangle(rectangle.native)
    SdkReturn.check(result, 'Sprite2D:SetRectangle .emmylua/Sprite2D.d.lua:19 #1', { kind: 'nil' })
  }
  /** Set Sprite2D hot spot. */
  public SetHotSpot(hotSpot: Vector2): void {
    const [result] = this.native.SetHotSpot(hotSpot.native)
    SdkReturn.check(result, 'Sprite2D:SetHotSpot .emmylua/Sprite2D.d.lua:23 #1', { kind: 'nil' })
  }
  /** Set Sprite2D offset. */
  public SetOffset(offset: IntVector2): void {
    const [result] = this.native.SetOffset(offset.native)
    SdkReturn.check(result, 'Sprite2D:SetOffset .emmylua/Sprite2D.d.lua:27 #1', { kind: 'nil' })
  }
  /** Set Sprite2D texture edge offset. */
  public SetTextureEdgeOffset(offset: number): void {
    const [result] = this.native.SetTextureEdgeOffset(offset)
    SdkReturn.check(result, 'Sprite2D:SetTextureEdgeOffset .emmylua/Sprite2D.d.lua:31 #1', {
      kind: 'nil',
    })
  }
  /** Set Sprite2D sprite sheet. */
  public SetSpriteSheet(spriteSheet: SpriteSheet2D): void {
    const [result] = this.native.SetSpriteSheet(spriteSheet.native)
    SdkReturn.check(result, 'Sprite2D:SetSpriteSheet .emmylua/Sprite2D.d.lua:35 #1', {
      kind: 'nil',
    })
  }
  /** 读取绑定的纹理资源。 */
  public GetTexture(): Texture2D {
    return Texture2D.wrap(
      SdkReturn.check(
        this.native.GetTexture(),
        'Sprite2D:GetTexture .emmylua/Sprite2D.d.lua:38 #1',
        { kind: 'Texture2D', classes: ['Texture2D', 'VideoTexture'] },
      ),
    )
  }
  /** Return Sprite2D rectangle. */
  public GetRectangle(): IntRect {
    return IntRect.wrap(
      SdkReturn.check(
        this.native.GetRectangle(),
        'Sprite2D:GetRectangle .emmylua/Sprite2D.d.lua:41 #1',
        { kind: 'IntRect', classes: ['IntRect'] },
      ),
    )
  }
  /** Return Sprite2D hot spot. */
  public GetHotSpot(): Vector2 {
    return Vector2.wrap(
      SdkReturn.check(
        this.native.GetHotSpot(),
        'Sprite2D:GetHotSpot .emmylua/Sprite2D.d.lua:44 #1',
        { kind: 'Vector2', classes: ['Vector2'] },
      ),
    )
  }
  /** Return Sprite2D offset. */
  public GetOffset(): IntVector2 {
    return IntVector2.wrap(
      SdkReturn.check(this.native.GetOffset(), 'Sprite2D:GetOffset .emmylua/Sprite2D.d.lua:47 #1', {
        kind: 'IntVector2',
        classes: ['IntVector2'],
      }),
    )
  }
  /** Return Sprite2D texture edge offset. */
  public GetTextureEdgeOffset(): number {
    return SdkReturn.check(
      this.native.GetTextureEdgeOffset(),
      'Sprite2D:GetTextureEdgeOffset .emmylua/Sprite2D.d.lua:50 #1',
      { kind: 'number' },
    )
  }
  /** Return Sprite2D sprite sheet. */
  public GetSpriteSheet(): SpriteSheet2D {
    return SpriteSheet2D.wrap(
      SdkReturn.check(
        this.native.GetSpriteSheet(),
        'Sprite2D:GetSpriteSheet .emmylua/Sprite2D.d.lua:53 #1',
        { kind: 'SpriteSheet2D', classes: ['SpriteSheet2D'] },
      ),
    )
  }
}

/**
 * Sprite sheet2D，继承自 Resource。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class SpriteSheet2D {
  declare private readonly __SpriteSheet2D: never
  /** 通过父类读取同一引擎对象的继承成员。 */
  public get base(): Resource {
    return Resource.wrap(this.native)
  }
  /** @internal */
  public readonly native: Raw.SpriteSheet2D
  private constructor(value: Raw.SpriteSheet2D) {
    this.native = value
  }
  /** @internal */
  public static wrap(value: Raw.SpriteSheet2D): SpriteSheet2D {
    return new SpriteSheet2D(value)
  }
  /** The SpriteSheet2D texture. */
  public get texture(): Texture2D {
    return Texture2D.wrap(this.native.texture)
  }
  /** Set the SpriteSheet2D texture. */
  public set texture(value: Texture2D) {
    this.native.texture = value.native
  }
  /** 绑定绘制所用的纹理资源。 */
  public SetTexture(texture: Texture2D): void {
    const [result] = this.native.SetTexture(texture.native)
    SdkReturn.check(result, 'SpriteSheet2D:SetTexture .emmylua/SpriteSheet2D.d.lua:10 #1', {
      kind: 'nil',
    })
  }
  /** 读取绑定的纹理资源。 */
  public GetTexture(): Texture2D {
    return Texture2D.wrap(
      SdkReturn.check(
        this.native.GetTexture(),
        'SpriteSheet2D:GetTexture .emmylua/SpriteSheet2D.d.lua:13 #1',
        { kind: 'Texture2D', classes: ['Texture2D', 'VideoTexture'] },
      ),
    )
  }
  /** Return SpriteSheet2D sprite. */
  public GetSprite(name: string): Sprite2D {
    return Sprite2D.wrap(
      SdkReturn.check(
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
        SdkReturn.check(result, 'SpriteSheet2D:DefineSprite .emmylua/SpriteSheet2D.d.lua:23 #1', {
          kind: 'nil',
        })
        return
      }
      case 1: {
        const [hotSpot] = options
        const [result] = this.native.DefineSprite(name, rectangle.native, hotSpot.native)
        SdkReturn.check(result, 'SpriteSheet2D:DefineSprite .emmylua/SpriteSheet2D.d.lua:23 #1', {
          kind: 'nil',
        })
        return
      }
    }
  }
}

/**
 * Surface shader，继承自 Resource。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class SurfaceShader {
  declare private readonly __SurfaceShader: never
  /** 通过父类读取同一引擎对象的继承成员。 */
  public get base(): Resource {
    return Resource.wrap(this.native)
  }
  /** @internal */
  public readonly native: Raw.SurfaceShader
  private constructor(value: Raw.SurfaceShader) {
    this.native = value
  }
  /** @internal */
  public static wrap(value: Raw.SurfaceShader): SurfaceShader {
    return new SurfaceShader(value)
  }
}

/**
 * Svg resource，继承自 Resource。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class SvgResource {
  declare private readonly __SvgResource: never
  /** 通过父类读取同一引擎对象的继承成员。 */
  public get base(): Resource {
    return Resource.wrap(this.native)
  }
  /** @internal */
  public readonly native: Raw.SvgResource
  private constructor(value: Raw.SvgResource) {
    this.native = value
  }
  /** @internal */
  public static wrap(value: Raw.SvgResource): SvgResource {
    return new SvgResource(value)
  }
}

/**
 * Technique，继承自 Resource。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class Technique {
  declare private readonly __Technique: never
  /** 通过父类读取同一引擎对象的继承成员。 */
  public get base(): Resource {
    return Resource.wrap(this.native)
  }
  /** @internal */
  public readonly native: Raw.Technique
  private constructor(value: Raw.Technique) {
    this.native = value
  }
  /** @internal */
  public static wrap(value: Raw.Technique): Technique {
    return new Technique(value)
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
    SdkReturn.check(result, 'Technique:SetIsDesktop .emmylua/Technique.d.lua:141 #1', {
      kind: 'nil',
    })
  }
  /** Create Technique pass. */
  public CreatePass(passName: string): Pass {
    return Pass.wrap(
      SdkReturn.check(
        this.native.CreatePass(passName),
        'Technique:CreatePass .emmylua/Technique.d.lua:145 #1',
        { kind: 'Pass', classes: ['Pass'] },
      ),
    )
  }
  /** Remove Technique pass. */
  public RemovePass(passName: string): void {
    const [result] = this.native.RemovePass(passName)
    SdkReturn.check(result, 'Technique:RemovePass .emmylua/Technique.d.lua:149 #1', { kind: 'nil' })
  }
  /** Release Technique shaders. */
  public ReleaseShaders(): void {
    const [result] = this.native.ReleaseShaders()
    SdkReturn.check(result, 'Technique:ReleaseShaders .emmylua/Technique.d.lua:152 #1', {
      kind: 'nil',
    })
  }
  /** 创建当前对象的副本。 */
  public Clone(...options: [cloneName?: string]): Technique {
    return Technique.wrap(
      SdkReturn.check(
        this.native.Clone(...options),
        'Technique:Clone .emmylua/Technique.d.lua:156 #1',
        { kind: 'Technique', classes: ['Technique'] },
      ),
    )
  }
  /** Check for pass on Technique. */
  public HasPass(typeValue: string): boolean {
    return SdkReturn.check(
      this.native.HasPass(typeValue),
      'Technique:HasPass .emmylua/Technique.d.lua:160 #1',
      { kind: 'boolean' },
    )
  }
  /** Return Technique pass. */
  public GetPass(typeValue: string): Pass {
    return Pass.wrap(
      SdkReturn.check(
        this.native.GetPass(typeValue),
        'Technique:GetPass .emmylua/Technique.d.lua:164 #1',
        { kind: 'Pass', classes: ['Pass'] },
      ),
    )
  }
  /** Return Technique supported pass. */
  public GetSupportedPass(typeValue: string): Pass {
    return Pass.wrap(
      SdkReturn.check(
        this.native.GetSupportedPass(typeValue),
        'Technique:GetSupportedPass .emmylua/Technique.d.lua:168 #1',
        { kind: 'Pass', classes: ['Pass'] },
      ),
    )
  }
  /** 判断是否受当前运行时支持。 */
  public IsSupported(): boolean {
    return SdkReturn.check(
      this.native.IsSupported(),
      'Technique:IsSupported .emmylua/Technique.d.lua:171 #1',
      { kind: 'boolean' },
    )
  }
  /** 判断是否使用桌面模式。 */
  public IsDesktop(): boolean {
    return SdkReturn.check(
      this.native.IsDesktop(),
      'Technique:IsDesktop .emmylua/Technique.d.lua:174 #1',
      { kind: 'boolean' },
    )
  }
  /** Return Technique number of passes. */
  public GetNumPasses(): number {
    return SdkReturn.check(
      this.native.GetNumPasses(),
      'Technique:GetNumPasses .emmylua/Technique.d.lua:177 #1',
      { kind: 'integer' },
    )
  }
  /** Return a snapshot of the current pass names. */
  public GetPassTypes(): ReadonlyArray<string> {
    return SdkReturn.check(
      this.native.GetPassTypes(),
      'Technique:GetPassTypes .emmylua/Technique.d.lua:181 #1',
      { kind: 'array', element: { kind: 'string' } },
    )
  }
  /** Return a snapshot of current passes; Lua retains each Pass until its handle is collected. */
  public GetPasses(): ReadonlyArray<Pass> {
    return SdkReturn.check(
      this.native.GetPasses(),
      'Technique:GetPasses .emmylua/Technique.d.lua:185 #1',
      { kind: 'array', element: { kind: 'Pass', classes: ['Pass'] } },
    ).map((v) => Pass.wrap(v))
  }
}

/**
 * Texture2D array，继承自 Texture。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class Texture2DArray {
  declare private readonly __Texture2DArray: never
  /** 通过父类读取同一引擎对象的继承成员。 */
  public get base(): Texture {
    return Texture.wrap(this.native)
  }
  /** @internal */
  public readonly native: Raw.Texture2DArray
  private constructor(value: Raw.Texture2DArray) {
    this.native = value
  }
  /** @internal */
  public static wrap(value: Raw.Texture2DArray): Texture2DArray {
    return new Texture2DArray(value)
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
    SdkReturn.check(result, 'Texture2DArray:SetLayers .emmylua/Texture2DArray.d.lua:16 #1', {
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
    return SdkReturn.check(
      this.native.SetSize(layers, width, height, format, ...options),
      'Texture2DArray:SetSize .emmylua/Texture2DArray.d.lua:27 #1',
      { kind: 'boolean' },
    )
  }
  /** Set Texture2DArray data. */
  public SetData(layer: number, image: Image, ...options: [useAlpha?: boolean]): boolean {
    return SdkReturn.check(
      this.native.SetData(layer, image.native, ...options),
      'Texture2DArray:SetData .emmylua/Texture2DArray.d.lua:33 #1',
      { kind: 'boolean' },
    )
  }
  /** Return Texture2DArray layers. */
  public GetLayers(): number {
    return SdkReturn.check(
      this.native.GetLayers(),
      'Texture2DArray:GetLayers .emmylua/Texture2DArray.d.lua:36 #1',
      { kind: 'integer' },
    )
  }
  /** 创建使用默认参数的 Texture2DArray。 */
  public static construct(): Texture2DArray {
    return Texture2DArray.wrap(
      SdkReturn.check(
        Raw.Texture2DArray.new(),
        'Texture2DArray.new .emmylua/Texture2DArray.d.lua:12 #1',
        { kind: 'Texture2DArray', classes: ['Texture2DArray'] },
      ),
    )
  }

  /** 创建使用默认参数的 Texture2DArray。 */
  public static create(): Texture2DArray {
    return Texture2DArray.wrap(
      SdkReturn.check(Raw.Texture2DArray(), 'Texture2DArray .emmylua/Texture2DArray.d.lua:7 #1', {
        kind: 'Texture2DArray',
        classes: ['Texture2DArray'],
      }),
    )
  }
}

/**
 * Texture3D，继承自 Texture。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class Texture3D {
  declare private readonly __Texture3D: never
  /** 通过父类读取同一引擎对象的继承成员。 */
  public get base(): Texture {
    return Texture.wrap(this.native)
  }
  /** @internal */
  public readonly native: Raw.Texture3D
  private constructor(value: Raw.Texture3D) {
    this.native = value
  }
  /** @internal */
  public static wrap(value: Raw.Texture3D): Texture3D {
    return new Texture3D(value)
  }
  /** Set Texture3D size. */
  public SetSize(
    width: number,
    height: number,
    depth: number,
    format: number,
    ...options: [usage?: number]
  ): boolean {
    return SdkReturn.check(
      this.native.SetSize(width, height, depth, format, ...options),
      'Texture3D:SetSize .emmylua/Texture3D.d.lua:18 #1',
      { kind: 'boolean' },
    )
  }
  /** Set Texture3D data. */
  public SetData(image: Image, ...options: [useAlpha?: boolean]): boolean {
    return SdkReturn.check(
      this.native.SetData(image.native, ...options),
      'Texture3D:SetData .emmylua/Texture3D.d.lua:23 #1',
      { kind: 'boolean' },
    )
  }
  /** 创建使用默认参数的 Texture3D。 */
  public static construct(): Texture3D {
    return Texture3D.wrap(
      SdkReturn.check(Raw.Texture3D.new(), 'Texture3D.new .emmylua/Texture3D.d.lua:10 #1', {
        kind: 'Texture3D',
        classes: ['Texture3D'],
      }),
    )
  }

  /** 创建使用默认参数的 Texture3D。 */
  public static create(): Texture3D {
    return Texture3D.wrap(
      SdkReturn.check(Raw.Texture3D(), 'Texture3D .emmylua/Texture3D.d.lua:7 #1', {
        kind: 'Texture3D',
        classes: ['Texture3D'],
      }),
    )
  }
}

/**
 * Tmx file2D，继承自 Resource。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class TmxFile2D {
  declare private readonly __TmxFile2D: never
  /** 通过父类读取同一引擎对象的继承成员。 */
  public get base(): Resource {
    return Resource.wrap(this.native)
  }
  /** @internal */
  public readonly native: Raw.TmxFile2D
  private constructor(value: Raw.TmxFile2D) {
    this.native = value
  }
  /** @internal */
  public static wrap(value: Raw.TmxFile2D): TmxFile2D {
    return new TmxFile2D(value)
  }
  /** The TmxFile2D edge offset. */
  public get edgeOffset(): number {
    return this.native.edgeOffset
  }
  /** Set TmxFile2D sprite texture edge offset. */
  public SetSpriteTextureEdgeOffset(offset: number): void {
    const [result] = this.native.SetSpriteTextureEdgeOffset(offset)
    SdkReturn.check(result, 'TmxFile2D:SetSpriteTextureEdgeOffset .emmylua/TmxFile2D.d.lua:10 #1', {
      kind: 'nil',
    })
  }
  /** Return TmxFile2D sprite texture edge offset. */
  public GetSpriteTextureEdgeOffset(): number {
    return SdkReturn.check(
      this.native.GetSpriteTextureEdgeOffset(),
      'TmxFile2D:GetSpriteTextureEdgeOffset .emmylua/TmxFile2D.d.lua:13 #1',
      { kind: 'number' },
    )
  }
}

/**
 * Value animation，继承自 Resource。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class ValueAnimation {
  declare private readonly __ValueAnimation: never
  /** 通过父类读取同一引擎对象的继承成员。 */
  public get base(): Resource {
    return Resource.wrap(this.native)
  }
  /** @internal */
  public readonly native: Raw.ValueAnimation
  private constructor(value: Raw.ValueAnimation) {
    this.native = value
  }
  /** @internal */
  public static wrap(value: Raw.ValueAnimation): ValueAnimation {
    return new ValueAnimation(value)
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
    SdkReturn.check(
      result,
      'ValueAnimation:SetInterpolationMethod .emmylua/ValueAnimation.d.lua:26 #1',
      { kind: 'nil' },
    )
  }
  /** Set ValueAnimation spline tension. */
  public SetSplineTension(tension: number): void {
    const [result] = this.native.SetSplineTension(tension)
    SdkReturn.check(result, 'ValueAnimation:SetSplineTension .emmylua/ValueAnimation.d.lua:30 #1', {
      kind: 'nil',
    })
  }
  /** Set ValueAnimation value type. */
  public SetValueType(valueType: number): void {
    const [result] = this.native.SetValueType(valueType)
    SdkReturn.check(result, 'ValueAnimation:SetValueType .emmylua/ValueAnimation.d.lua:34 #1', {
      kind: 'nil',
    })
  }
  /** Return ValueAnimation interpolation method. */
  public GetInterpolationMethod(): number {
    return SdkReturn.check(
      this.native.GetInterpolationMethod(),
      'ValueAnimation:GetInterpolationMethod .emmylua/ValueAnimation.d.lua:48 #1',
      { kind: 'integer' },
    )
  }
  /** Return ValueAnimation spline tension. */
  public GetSplineTension(): number {
    return SdkReturn.check(
      this.native.GetSplineTension(),
      'ValueAnimation:GetSplineTension .emmylua/ValueAnimation.d.lua:51 #1',
      { kind: 'number' },
    )
  }
  /** Return ValueAnimation value type. */
  public GetValueType(): number {
    return SdkReturn.check(
      this.native.GetValueType(),
      'ValueAnimation:GetValueType .emmylua/ValueAnimation.d.lua:54 #1',
      { kind: 'integer' },
    )
  }
  /** 创建使用默认参数的 ValueAnimation。 */
  public static construct(): ValueAnimation {
    return ValueAnimation.wrap(
      SdkReturn.check(
        Raw.ValueAnimation.new(),
        'ValueAnimation.new .emmylua/ValueAnimation.d.lua:22 #1',
        { kind: 'ValueAnimation', classes: ['ValueAnimation'] },
      ),
    )
  }
  /** Set ValueAnimation key frame. */
  public SetKeyFrame(time: number, value: Variant): boolean {
    return SdkReturn.check(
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
        SdkReturn.check(
          result,
          'ValueAnimation:SetEventFrame .emmylua/ValueAnimation.d.lua:45 #1',
          {
            kind: 'nil',
          },
        )
        return
      }
      case 1: {
        const [eventData] = options
        const [result] = this.native.SetEventFrame(time, eventType, eventData.native)
        SdkReturn.check(
          result,
          'ValueAnimation:SetEventFrame .emmylua/ValueAnimation.d.lua:45 #1',
          {
            kind: 'nil',
          },
        )
        return
      }
    }
  }

  /** 创建使用默认参数的 ValueAnimation。 */
  public static create(): ValueAnimation {
    return ValueAnimation.wrap(
      SdkReturn.check(Raw.ValueAnimation(), 'ValueAnimation .emmylua/ValueAnimation.d.lua:16 #1', {
        kind: 'ValueAnimation',
        classes: ['ValueAnimation'],
      }),
    )
  }
}

/**
 * Video texture，继承自 Texture2D。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class VideoTexture {
  declare private readonly __VideoTexture: never
  /** 通过父类读取同一引擎对象的继承成员。 */
  public get base(): Texture2D {
    return Texture2D.wrap(this.native)
  }
  /** @internal */
  public readonly native: Raw.VideoTexture
  private constructor(value: Raw.VideoTexture) {
    this.native = value
  }
  /** @internal */
  public static wrap(value: Raw.VideoTexture): VideoTexture {
    return new VideoTexture(value)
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
    return SdkReturn.check(
      this.native.Initialize(width, height),
      'VideoTexture:Initialize .emmylua/VideoPlayer.d.lua:50 #1',
      { kind: 'boolean' },
    )
  }
  /** Notify update on VideoTexture. */
  public NotifyUpdate(): void {
    const [result] = this.native.NotifyUpdate()
    SdkReturn.check(result, 'VideoTexture:NotifyUpdate .emmylua/VideoPlayer.d.lua:53 #1', {
      kind: 'nil',
    })
  }
  /** Return VideoTexture video width. */
  public GetVideoWidth(): number {
    return SdkReturn.check(
      this.native.GetVideoWidth(),
      'VideoTexture:GetVideoWidth .emmylua/VideoPlayer.d.lua:56 #1',
      { kind: 'integer' },
    )
  }
  /** Return VideoTexture video height. */
  public GetVideoHeight(): number {
    return SdkReturn.check(
      this.native.GetVideoHeight(),
      'VideoTexture:GetVideoHeight .emmylua/VideoPlayer.d.lua:59 #1',
      { kind: 'integer' },
    )
  }
  /** 创建使用默认参数的 VideoTexture。 */
  public static construct(): VideoTexture {
    return VideoTexture.wrap(
      SdkReturn.check(Raw.VideoTexture.new(), 'VideoTexture.new .emmylua/VideoPlayer.d.lua:45 #1', {
        kind: 'VideoTexture',
        classes: ['VideoTexture'],
      }),
    )
  }

  /** 创建使用默认参数的 VideoTexture。 */
  public static create(): VideoTexture {
    return VideoTexture.wrap(
      SdkReturn.check(Raw.VideoTexture(), 'VideoTexture .emmylua/VideoPlayer.d.lua:40 #1', {
        kind: 'VideoTexture',
        classes: ['VideoTexture'],
      }),
    )
  }
}

/**
 * Voxel model，继承自 Resource。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class VoxelModel {
  declare private readonly __VoxelModel: never
  /** 通过父类读取同一引擎对象的继承成员。 */
  public get base(): Resource {
    return Resource.wrap(this.native)
  }
  /** @internal */
  public readonly native: Raw.VoxelModel
  private constructor(value: Raw.VoxelModel) {
    this.native = value
  }
  /** @internal */
  public static wrap(value: Raw.VoxelModel): VoxelModel {
    return new VoxelModel(value)
  }
  /** The VoxelModel dimensions. */
  public get dimensions(): IntVector3 {
    return IntVector3.wrap(this.native.dimensions)
  }
  /** The VoxelModel voxel count. */
  public get voxelCount(): number {
    return this.native.voxelCount
  }
  /** Return VoxelModel dimensions. */
  public GetDimensions(): IntVector3 {
    return IntVector3.wrap(
      SdkReturn.check(
        this.native.GetDimensions(),
        'VoxelModel:GetDimensions .emmylua/VoxelModel.d.lua:10 #1',
        { kind: 'IntVector3', classes: ['IntVector3'] },
      ),
    )
  }
  /** Return VoxelModel index at. */
  public GetIndexAt(x: number, y: number, z: number): number {
    return SdkReturn.check(
      this.native.GetIndexAt(x, y, z),
      'VoxelModel:GetIndexAt .emmylua/VoxelModel.d.lua:16 #1',
      { kind: 'number' },
    )
  }
  /** Return VoxelModel palette color. */
  public GetPaletteColor(index: number): Color {
    return Color.wrap(
      SdkReturn.check(
        this.native.GetPaletteColor(index),
        'VoxelModel:GetPaletteColor .emmylua/VoxelModel.d.lua:20 #1',
        { kind: 'Color', classes: ['Color'] },
      ),
    )
  }
  /** Check whether VoxelModel is palette index used. */
  public IsPaletteIndexUsed(index: number): boolean {
    return SdkReturn.check(
      this.native.IsPaletteIndexUsed(index),
      'VoxelModel:IsPaletteIndexUsed .emmylua/VoxelModel.d.lua:24 #1',
      { kind: 'boolean' },
    )
  }
  /** Return VoxelModel voxel count. */
  public GetVoxelCount(): number {
    return SdkReturn.check(
      this.native.GetVoxelCount(),
      'VoxelModel:GetVoxelCount .emmylua/VoxelModel.d.lua:27 #1',
      { kind: 'integer' },
    )
  }
}

/**
 * 按时间排列的位置、旋转和缩放关键帧。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class AnimationTrack {
  declare private readonly __AnimationTrack: never
  /** @internal */
  public readonly native: Raw.AnimationTrack
  private constructor(value: Raw.AnimationTrack) {
    this.native = value
  }
  /** @internal */
  public static wrap(value: Raw.AnimationTrack): AnimationTrack {
    return new AnimationTrack(value)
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
    SdkReturn.check(result, 'AnimationTrack:RemoveKeyFrame .emmylua/Animation.d.lua:36 #1', {
      kind: 'nil',
    })
  }
  /** Remove AnimationTrack all key frames. */
  public RemoveAllKeyFrames(): void {
    const [result] = this.native.RemoveAllKeyFrames()
    SdkReturn.check(result, 'AnimationTrack:RemoveAllKeyFrames .emmylua/Animation.d.lua:39 #1', {
      kind: 'nil',
    })
  }
  /** Return AnimationTrack number of key frames. */
  public GetNumKeyFrames(): number {
    return SdkReturn.check(
      this.native.GetNumKeyFrames(),
      'AnimationTrack:GetNumKeyFrames .emmylua/Animation.d.lua:46 #1',
      { kind: 'integer' },
    )
  }
  /** 名称的哈希值。 */
  public get nameHash(): StringHash {
    const hash = this.native.nameHash
    return typeof hash === 'string' ? StringHash.create(hash) : StringHash.wrap(hash)
  }
}

/**
 * 在指定动画时间发出事件的触发点。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class AnimationTriggerPoint {
  declare private readonly __AnimationTriggerPoint: never
  /** @internal */
  public readonly native: Raw.AnimationTriggerPoint
  private constructor(value: Raw.AnimationTriggerPoint) {
    this.native = value
  }
  /** @internal */
  public static wrap(value: Raw.AnimationTriggerPoint): AnimationTriggerPoint {
    return new AnimationTriggerPoint(value)
  }
  /** 时间值。 */
  public get time(): number {
    return this.native.time
  }
  /** 随场景保存的附加数据。 */
  public get data(): Variant {
    return Variant.wrap(this.native.data)
  }
  /** 创建使用默认参数的 AnimationTriggerPoint。 */
  public static construct(): AnimationTriggerPoint {
    return AnimationTriggerPoint.wrap(
      SdkReturn.check(
        Raw.AnimationTriggerPoint.new(),
        'AnimationTriggerPoint.new .emmylua/Animation.d.lua:56 #1',
        { kind: 'AnimationTriggerPoint', classes: ['AnimationTriggerPoint'] },
      ),
    )
  }

  /** 创建使用默认参数的 AnimationTriggerPoint。 */
  public static create(): AnimationTriggerPoint {
    return AnimationTriggerPoint.wrap(
      SdkReturn.check(
        Raw.AnimationTriggerPoint(),
        'AnimationTriggerPoint .emmylua/Animation.d.lua:51 #1',
        { kind: 'AnimationTriggerPoint', classes: ['AnimationTriggerPoint'] },
      ),
    )
  }
}

/**
 * Animation control，用于配置动画和骨骼数据。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class AnimationControl {
  declare private readonly __AnimationControl: never
  /** @internal */
  public readonly native: Raw.AnimationControl
  private constructor(value: Raw.AnimationControl) {
    this.native = value
  }
  /** @internal */
  public static wrap(value: Raw.AnimationControl): AnimationControl {
    return new AnimationControl(value)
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
  public static construct(): AnimationControl {
    return AnimationControl.wrap(
      SdkReturn.check(
        Raw.AnimationControl.new(),
        'AnimationControl.new .emmylua/AnimationController.d.lua:16 #1',
        { kind: 'AnimationControl', classes: ['AnimationControl'] },
      ),
    )
  }
  /** The AnimationControl hash. */
  public get hash(): StringHash {
    const hash = this.native.hash
    return typeof hash === 'string' ? StringHash.create(hash) : StringHash.wrap(hash)
  }

  /** 创建使用默认参数的 AnimationControl。 */
  public static create(): AnimationControl {
    return AnimationControl.wrap(
      SdkReturn.check(
        Raw.AnimationControl(),
        'AnimationControl .emmylua/AnimationController.d.lua:6 #1',
        { kind: 'AnimationControl', classes: ['AnimationControl'] },
      ),
    )
  }
}

/**
 * Root motion delta，用于访问引擎资源数据。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class RootMotionDelta {
  declare private readonly __RootMotionDelta: never
  /** @internal */
  public readonly native: Raw.RootMotionDelta
  private constructor(value: Raw.RootMotionDelta) {
    this.native = value
  }
  /** @internal */
  public static wrap(value: Raw.RootMotionDelta): RootMotionDelta {
    return new RootMotionDelta(value)
  }
  /** The RootMotionDelta translation. */
  public get translation(): Vector3 {
    return Vector3.wrap(this.native.translation)
  }
  /** 相对父级的旋转。 */
  public get rotation(): Quaternion {
    return Quaternion.wrap(this.native.rotation)
  }
  /** The RootMotionDelta position weights. */
  public get positionWeights(): Vector3 {
    return Vector3.wrap(this.native.positionWeights)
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
    return SdkReturn.check(
      this.native.IsIdentity(),
      'RootMotionDelta:IsIdentity .emmylua/AnimationStateMachine.d.lua:31 #1',
      { kind: 'boolean' },
    )
  }
}

/**
 * Animation blend weight，用于配置动画和骨骼数据。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class AnimationBlendWeight {
  declare private readonly __AnimationBlendWeight: never
  /** @internal */
  public readonly native: Raw.AnimationBlendWeight
  private constructor(value: Raw.AnimationBlendWeight) {
    this.native = value
  }
  /** @internal */
  public static wrap(value: Raw.AnimationBlendWeight): AnimationBlendWeight {
    return new AnimationBlendWeight(value)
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
  public static construct(): AnimationBlendWeight
  /** 用 path、w、s 创建 AnimationBlendWeight。 */
  public static construct(path: string, w: number, ...options: [s?: number]): AnimationBlendWeight
  public static construct(
    ...args: [] | [path: string, w: number, s?: number]
  ): AnimationBlendWeight {
    if (args.length === 0)
      return AnimationBlendWeight.wrap(
        SdkReturn.check(
          Raw.AnimationBlendWeight.new(),
          'AnimationBlendWeight.new .emmylua/BlendSpace.d.lua:15 #1',
          { kind: 'AnimationBlendWeight', classes: ['AnimationBlendWeight'] },
        ),
      )
    const [path, w, ...options] = args
    return AnimationBlendWeight.wrap(
      SdkReturn.check(
        Raw.AnimationBlendWeight.new(path, w, ...options),
        'AnimationBlendWeight.new .emmylua/BlendSpace.d.lua:13 #1',
        { kind: 'AnimationBlendWeight', classes: ['AnimationBlendWeight'] },
      ),
    )
  }

  /** 创建使用默认参数的 AnimationBlendWeight。 */
  public static create(): AnimationBlendWeight
  /** 用 path、w、s 创建 AnimationBlendWeight。 */
  public static create(path: string, w: number, ...options: [s?: number]): AnimationBlendWeight
  public static create(...args: [] | [path: string, w: number, s?: number]): AnimationBlendWeight {
    if (args.length === 0)
      return AnimationBlendWeight.wrap(
        SdkReturn.check(
          Raw.AnimationBlendWeight(),
          'AnimationBlendWeight .emmylua/BlendSpace.d.lua:7 #1',
          { kind: 'AnimationBlendWeight', classes: ['AnimationBlendWeight'] },
        ),
      )
    const [path, w, ...options] = args
    return AnimationBlendWeight.wrap(
      SdkReturn.check(
        Raw.AnimationBlendWeight(path, w, ...options),
        'AnimationBlendWeight .emmylua/BlendSpace.d.lua:6 #1',
        { kind: 'AnimationBlendWeight', classes: ['AnimationBlendWeight'] },
      ),
    )
  }
}

/**
 * Blend space base，继承自 Object。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class BlendSpaceBase {
  declare private readonly __BlendSpaceBase: never
  /** 通过父类读取同一引擎对象的继承成员。 */
  public get base(): EngineObject {
    return EngineObject.wrap(this.native)
  }
  /** @internal */
  public readonly native: Raw.BlendSpaceBase
  private constructor(value: Raw.BlendSpaceBase) {
    this.native = value
  }
  /** @internal */
  public static wrap(value: Raw.BlendSpaceBase): BlendSpaceBase {
    return new BlendSpaceBase(value)
  }
  /** The BlendSpaceBase blend space name. */
  public get blendSpaceName(): string {
    return this.native.blendSpaceName
  }
  /** Return BlendSpaceBase blend space name. */
  public GetBlendSpaceName(): string {
    return SdkReturn.check(
      this.native.GetBlendSpaceName(),
      'BlendSpaceBase:GetBlendSpaceName .emmylua/BlendSpace.d.lua:23 #1',
      { kind: 'string' },
    )
  }
  /** Return BlendSpaceBase blend space type. */
  public GetBlendSpaceType(): string {
    return SdkReturn.check(
      this.native.GetBlendSpaceType(),
      'BlendSpaceBase:GetBlendSpaceType .emmylua/BlendSpace.d.lua:26 #1',
      { kind: 'string' },
    )
  }
}

/**
 * Blend space1 D，继承自 BlendSpaceBase。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class BlendSpace1D {
  declare private readonly __BlendSpace1D: never
  /** 通过父类读取同一引擎对象的继承成员。 */
  public get base(): BlendSpaceBase {
    return BlendSpaceBase.wrap(this.native)
  }
  /** @internal */
  public readonly native: Raw.BlendSpace1D
  private constructor(value: Raw.BlendSpace1D) {
    this.native = value
  }
  /** @internal */
  public static wrap(value: Raw.BlendSpace1D): BlendSpace1D {
    return new BlendSpace1D(value)
  }
  /** The BlendSpace1D parameter name. */
  public get parameterName(): string {
    return this.native.parameterName
  }
  /** Return BlendSpace1D parameter name. */
  public GetParameterName(): string {
    return SdkReturn.check(
      this.native.GetParameterName(),
      'BlendSpace1D:GetParameterName .emmylua/BlendSpace.d.lua:41 #1',
      { kind: 'string' },
    )
  }
  /** Add BlendSpace1D point. */
  public AddPoint(value: number, animation: string, ...options: [speed?: number]): void {
    const [result] = this.native.AddPoint(value, animation, ...options)
    SdkReturn.check(result, 'BlendSpace1D:AddPoint .emmylua/BlendSpace.d.lua:47 #1', {
      kind: 'nil',
    })
  }
  /** Clear BlendSpace1D points. */
  public ClearPoints(): void {
    const [result] = this.native.ClearPoints()
    SdkReturn.check(result, 'BlendSpace1D:ClearPoints .emmylua/BlendSpace.d.lua:50 #1', {
      kind: 'nil',
    })
  }
}

/**
 * Blend space2D，继承自 BlendSpaceBase。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class BlendSpace2D {
  declare private readonly __BlendSpace2D: never
  /** 通过父类读取同一引擎对象的继承成员。 */
  public get base(): BlendSpaceBase {
    return BlendSpaceBase.wrap(this.native)
  }
  /** @internal */
  public readonly native: Raw.BlendSpace2D
  private constructor(value: Raw.BlendSpace2D) {
    this.native = value
  }
  /** @internal */
  public static wrap(value: Raw.BlendSpace2D): BlendSpace2D {
    return new BlendSpace2D(value)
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
    return SdkReturn.check(
      this.native.GetParameterNameX(),
      'BlendSpace2D:GetParameterNameX .emmylua/BlendSpace.d.lua:59 #1',
      { kind: 'string' },
    )
  }
  /** Return BlendSpace2D parameter name Y. */
  public GetParameterNameY(): string {
    return SdkReturn.check(
      this.native.GetParameterNameY(),
      'BlendSpace2D:GetParameterNameY .emmylua/BlendSpace.d.lua:62 #1',
      { kind: 'string' },
    )
  }
  /** Add BlendSpace2D point. */
  public AddPoint(x: number, y: number, animation: string, ...options: [speed?: number]): void {
    const [result] = this.native.AddPoint(x, y, animation, ...options)
    SdkReturn.check(result, 'BlendSpace2D:AddPoint .emmylua/BlendSpace.d.lua:69 #1', {
      kind: 'nil',
    })
  }
  /** Clear BlendSpace2D points. */
  public ClearPoints(): void {
    const [result] = this.native.ClearPoints()
    SdkReturn.check(result, 'BlendSpace2D:ClearPoints .emmylua/BlendSpace.d.lua:72 #1', {
      kind: 'nil',
    })
  }
  /** Build BlendSpace2D triangulation. */
  public BuildTriangulation(): void {
    const [result] = this.native.BuildTriangulation()
    SdkReturn.check(result, 'BlendSpace2D:BuildTriangulation .emmylua/BlendSpace.d.lua:75 #1', {
      kind: 'nil',
    })
  }
}

/**
 * Audio buffer，继承自 RefCounted。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class AudioBuffer {
  declare private readonly __AudioBuffer: never
  /** 通过父类读取同一引擎对象的继承成员。 */
  public get base(): RefCounted {
    return RefCounted.wrap(this.native)
  }
  /** @internal */
  public readonly native: Raw.AudioBuffer
  private constructor(value: Raw.AudioBuffer) {
    this.native = value
  }
  /** @internal */
  public static wrap(value: Raw.AudioBuffer): AudioBuffer {
    return new AudioBuffer(value)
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
    return AudioBuffer.wrap(
      SdkReturn.check(
        this.native.FromSound(sound.native, ...options),
        'AudioBuffer:FromSound .emmylua/AudioBuffer.d.lua:44 #1',
        { kind: 'AudioBuffer', classes: ['AudioBuffer'] },
      ),
    )
  }
  /** Return the sample rate in Hz. */
  public GetSampleRate(): number {
    return SdkReturn.check(
      this.native.GetSampleRate(),
      'AudioBuffer:GetSampleRate .emmylua/AudioBuffer.d.lua:48 #1',
      { kind: 'integer' },
    )
  }
  /** Return the number of frames (0 after Release()). */
  public GetFrames(): number {
    return SdkReturn.check(
      this.native.GetFrames(),
      'AudioBuffer:GetFrames .emmylua/AudioBuffer.d.lua:52 #1',
      { kind: 'integer' },
    )
  }
  /** Return the duration in seconds. */
  public GetDuration(): number {
    return SdkReturn.check(
      this.native.GetDuration(),
      'AudioBuffer:GetDuration .emmylua/AudioBuffer.d.lua:56 #1',
      { kind: 'number' },
    )
  }
  /** Return whether Release() freed the samples. */
  public IsReleased(): boolean {
    return SdkReturn.check(
      this.native.IsReleased(),
      'AudioBuffer:IsReleased .emmylua/AudioBuffer.d.lua:60 #1',
      { kind: 'boolean' },
    )
  }
  /** Return the largest absolute sample. */
  public GetPeak(): number {
    return SdkReturn.check(
      this.native.GetPeak(),
      'AudioBuffer:GetPeak .emmylua/AudioBuffer.d.lua:64 #1',
      { kind: 'number' },
    )
  }
  /** Return a deep copy. */
  public Clone(): AudioBuffer {
    return AudioBuffer.wrap(
      SdkReturn.check(this.native.Clone(), 'AudioBuffer:Clone .emmylua/AudioBuffer.d.lua:68 #1', {
        kind: 'AudioBuffer',
        classes: ['AudioBuffer'],
      }),
    )
  }
  /** Change the number of frames (at least 1, at most 120 seconds); new frames are silent. */
  public Resize(frames: number): AudioBuffer {
    return AudioBuffer.wrap(
      SdkReturn.check(
        this.native.Resize(frames),
        'AudioBuffer:Resize .emmylua/AudioBuffer.d.lua:73 #1',
        { kind: 'AudioBuffer', classes: ['AudioBuffer'] },
      ),
    )
  }
  /** Return the sample at a frame index (0 to frames - 1). */
  public GetSample(frame: number): number {
    return SdkReturn.check(
      this.native.GetSample(frame),
      'AudioBuffer:GetSample .emmylua/AudioBuffer.d.lua:78 #1',
      { kind: 'number' },
    )
  }
  /** Set the sample at a frame index (0 to frames - 1). */
  public SetSample(frame: number, value: number): void {
    const [result] = this.native.SetSample(frame, value)
    SdkReturn.check(result, 'AudioBuffer:SetSample .emmylua/AudioBuffer.d.lua:84 #1', {
      kind: 'nil',
    })
  }
  /** Free the samples now instead of waiting for the garbage collector; other operations raise errors afterwards. */
  public Release(): void {
    const [result] = this.native.Release()
    SdkReturn.check(result, 'AudioBuffer:Release .emmylua/AudioBuffer.d.lua:88 #1', {
      kind: 'nil',
    })
  }
  /** Set every sample to a value. */
  public Fill(value: number): AudioBuffer {
    return AudioBuffer.wrap(
      SdkReturn.check(
        this.native.Fill(value),
        'AudioBuffer:Fill .emmylua/AudioBuffer.d.lua:93 #1',
        {
          kind: 'AudioBuffer',
          classes: ['AudioBuffer'],
        },
      ),
    )
  }
  /** Set every sample to its time in seconds. */
  public Time(): AudioBuffer {
    return AudioBuffer.wrap(
      SdkReturn.check(this.native.Time(), 'AudioBuffer:Time .emmylua/AudioBuffer.d.lua:97 #1', {
        kind: 'AudioBuffer',
        classes: ['AudioBuffer'],
      }),
    )
  }
  /** Set every sample to its position in the buffer, frame / frames (0 to just below 1). */
  public Position(): AudioBuffer {
    return AudioBuffer.wrap(
      SdkReturn.check(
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
    return AudioBuffer.wrap(
      SdkReturn.check(
        this.native.Mix(source.native, ...options),
        'AudioBuffer:Mix .emmylua/AudioBuffer.d.lua:120 #1',
        { kind: 'AudioBuffer', classes: ['AudioBuffer'] },
      ),
    )
  }
  /** Replace every sample by its sine. */
  public Sin(): AudioBuffer {
    return AudioBuffer.wrap(
      SdkReturn.check(this.native.Sin(), 'AudioBuffer:Sin .emmylua/AudioBuffer.d.lua:124 #1', {
        kind: 'AudioBuffer',
        classes: ['AudioBuffer'],
      }),
    )
  }
  /** Replace every sample by its exponential. */
  public Exp(): AudioBuffer {
    return AudioBuffer.wrap(
      SdkReturn.check(this.native.Exp(), 'AudioBuffer:Exp .emmylua/AudioBuffer.d.lua:128 #1', {
        kind: 'AudioBuffer',
        classes: ['AudioBuffer'],
      }),
    )
  }
  /** Raise every sample to a power. */
  public Pow(exponent: number): AudioBuffer {
    return AudioBuffer.wrap(
      SdkReturn.check(
        this.native.Pow(exponent),
        'AudioBuffer:Pow .emmylua/AudioBuffer.d.lua:133 #1',
        { kind: 'AudioBuffer', classes: ['AudioBuffer'] },
      ),
    )
  }
  /** Replace every sample by its absolute value. */
  public Abs(): AudioBuffer {
    return AudioBuffer.wrap(
      SdkReturn.check(this.native.Abs(), 'AudioBuffer:Abs .emmylua/AudioBuffer.d.lua:137 #1', {
        kind: 'AudioBuffer',
        classes: ['AudioBuffer'],
      }),
    )
  }
  /** Replace every sample by its hyperbolic tangent. */
  public Tanh(): AudioBuffer {
    return AudioBuffer.wrap(
      SdkReturn.check(this.native.Tanh(), 'AudioBuffer:Tanh .emmylua/AudioBuffer.d.lua:141 #1', {
        kind: 'AudioBuffer',
        classes: ['AudioBuffer'],
      }),
    )
  }
  /** Replace every sample by its fractional part, x - floor(x): wraps phases and times into periods. */
  public Fract(): AudioBuffer {
    return AudioBuffer.wrap(
      SdkReturn.check(this.native.Fract(), 'AudioBuffer:Fract .emmylua/AudioBuffer.d.lua:145 #1', {
        kind: 'AudioBuffer',
        classes: ['AudioBuffer'],
      }),
    )
  }
  /** Clamp every sample to [min, max]. */
  public Clamp(min: number, max: number): AudioBuffer {
    return AudioBuffer.wrap(
      SdkReturn.check(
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
    return AudioBuffer.wrap(
      SdkReturn.check(
        this.native.AddSteps(random.native, interval, min, max),
        'AudioBuffer:AddSteps .emmylua/AudioBuffer.d.lua:175 #1',
        { kind: 'AudioBuffer', classes: ['AudioBuffer'] },
      ),
    )
  }
  /** Multiply by e^(-t / tau), and by 1 - e^(-t / attack) when attack is above 0. */
  public Decay(tau: number, ...options: [attack?: number]): AudioBuffer {
    return AudioBuffer.wrap(
      SdkReturn.check(
        this.native.Decay(tau, ...options),
        'AudioBuffer:Decay .emmylua/AudioBuffer.d.lua:230 #1',
        { kind: 'AudioBuffer', classes: ['AudioBuffer'] },
      ),
    )
  }
  /** Fade in linearly over inSeconds and out quadratically over outSeconds, each limited to half the buffer. */
  public Fade(inSeconds: number, outSeconds: number): AudioBuffer {
    return AudioBuffer.wrap(
      SdkReturn.check(
        this.native.Fade(inSeconds, outSeconds),
        'AudioBuffer:Fade .emmylua/AudioBuffer.d.lua:236 #1',
        { kind: 'AudioBuffer', classes: ['AudioBuffer'] },
      ),
    )
  }
  /** Replace x by tanh(x * drive) / tanh(drive). */
  public SoftClip(drive: number): AudioBuffer {
    return AudioBuffer.wrap(
      SdkReturn.check(
        this.native.SoftClip(drive),
        'AudioBuffer:SoftClip .emmylua/AudioBuffer.d.lua:241 #1',
        { kind: 'AudioBuffer', classes: ['AudioBuffer'] },
      ),
    )
  }
  /** Scale so the largest absolute sample becomes peak; a silent buffer stays silent. */
  public Normalize(...options: [peak?: number]): AudioBuffer {
    return AudioBuffer.wrap(
      SdkReturn.check(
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
    return AudioBuffer.wrap(
      SdkReturn.check(
        this.native.LoopCrossfade(seconds, ...options),
        'AudioBuffer:LoopCrossfade .emmylua/AudioBuffer.d.lua:253 #1',
        { kind: 'AudioBuffer', classes: ['AudioBuffer'] },
      ),
    )
  }
  /** 用 sampleRate、seconds 创建 AudioBuffer。 */
  public static construct(sampleRate: number, seconds: number): AudioBuffer
  /** 创建使用默认参数的 AudioBuffer。 */
  public static construct(): AudioBuffer
  public static construct(...args: [sampleRate: number, seconds: number] | []): AudioBuffer {
    switch (args.length) {
      case 0: {
        return AudioBuffer.wrap(
          SdkReturn.check(
            Raw.AudioBuffer.new(),
            'AudioBuffer.new .emmylua/AudioBuffer.d.lua:38 #1',
            { kind: 'AudioBuffer', classes: ['AudioBuffer'] },
          ),
        )
      }
      case 2: {
        const [v0, v1] = args
        return AudioBuffer.wrap(
          SdkReturn.check(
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
        return Sound.wrap(
          SdkReturn.check(
            this.native.ToSound(),
            'AudioBuffer:ToSound .emmylua/AudioBuffer.d.lua:260 #1',
            { kind: 'Sound', classes: ['Sound'] },
          ),
        )
      }
      case 1: {
        const [right] = options
        return Sound.wrap(
          SdkReturn.check(
            this.native.ToSound(right.native),
            'AudioBuffer:ToSound .emmylua/AudioBuffer.d.lua:260 #1',
            { kind: 'Sound', classes: ['Sound'] },
          ),
        )
      }
      case 2: {
        const [right, looped] = options
        return Sound.wrap(
          SdkReturn.check(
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
    return AudioBuffer.wrap(
      SdkReturn.check(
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
    return AudioBuffer.wrap(
      SdkReturn.check(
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
    return AudioBuffer.wrap(
      SdkReturn.check(
        this.native.AddSin(phase.native, multiplier, offset, gain?.native),
        'AudioBuffer:AddSin .emmylua/AudioBuffer.d.lua:160 #1',
        { kind: 'AudioBuffer', classes: ['AudioBuffer'] },
      ),
    )
  }

  /** Add white noise in [-gain, gain). */
  public AddNoise(random: RandomGenerator, gain?: AudioLevel): AudioBuffer {
    return AudioBuffer.wrap(
      SdkReturn.check(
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
    return AudioBuffer.wrap(
      SdkReturn.check(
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
    random?: RandomGenerator,
    attack?: number,
  ): AudioBuffer {
    return AudioBuffer.wrap(
      SdkReturn.check(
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
  public AddGrains(random: RandomGenerator, count: number, options?: GrainOptions): AudioBuffer {
    return AudioBuffer.wrap(
      SdkReturn.check(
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
    return AudioBuffer.wrap(
      SdkReturn.check(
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
    return AudioBuffer.wrap(
      SdkReturn.check(
        this.native.OnePole(frequency.native, options?.native),
        'AudioBuffer:OnePole .emmylua/AudioBuffer.d.lua:224 #1',
        { kind: 'AudioBuffer', classes: ['AudioBuffer'] },
      ),
    )
  }

  /** 用 sampleRate、seconds 创建 AudioBuffer。 */
  public static create(sampleRate: number, seconds: number): AudioBuffer
  /** 创建使用默认参数的 AudioBuffer。 */
  public static create(): AudioBuffer
  public static create(...values: [sampleRate: number, seconds: number] | []): AudioBuffer {
    switch (values.length) {
      case 0: {
        return AudioBuffer.wrap(
          SdkReturn.check(Raw.AudioBuffer(), 'AudioBuffer .emmylua/AudioBuffer.d.lua:29 #1', {
            kind: 'AudioBuffer',
            classes: ['AudioBuffer'],
          }),
        )
      }
      case 2: {
        const [arg0, arg1] = values
        return AudioBuffer.wrap(
          SdkReturn.check(
            Raw.AudioBuffer(arg0, arg1),
            'AudioBuffer .emmylua/AudioBuffer.d.lua:28 #1',
            { kind: 'AudioBuffer', classes: ['AudioBuffer'] },
          ),
        )
      }
    }
  }
}

/**
 * Audio gain effect，继承自 AudioEffect。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class AudioGainEffect {
  declare private readonly __AudioGainEffect: never
  /** 通过父类读取同一引擎对象的继承成员。 */
  public get base(): AudioEffect {
    return AudioEffect.wrap(this.native)
  }
  /** @internal */
  public readonly native: Raw.AudioGainEffect
  private constructor(value: Raw.AudioGainEffect) {
    this.native = value
  }
  /** @internal */
  public static wrap(value: Raw.AudioGainEffect): AudioGainEffect {
    return new AudioGainEffect(value)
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
    SdkReturn.check(result, 'AudioGainEffect:SetGain .emmylua/AudioEffect.d.lua:38 #1', {
      kind: 'nil',
    })
  }
  /** Return the gain. */
  public GetGain(): number {
    return SdkReturn.check(
      this.native.GetGain(),
      'AudioGainEffect:GetGain .emmylua/AudioEffect.d.lua:42 #1',
      { kind: 'number' },
    )
  }
  /** 用 gain 创建 AudioGainEffect。 */
  public static construct(...options: [gain?: number]): AudioGainEffect {
    if (options.length === 0)
      return AudioGainEffect.wrap(
        SdkReturn.check(
          Raw.AudioGainEffect.new(),
          'AudioGainEffect.new .emmylua/AudioEffect.d.lua:33 #1',
          { kind: 'AudioGainEffect', classes: ['AudioGainEffect'] },
        ),
      )
    return AudioGainEffect.wrap(
      SdkReturn.check(
        Raw.AudioGainEffect.new(...options),
        'AudioGainEffect.new .emmylua/AudioEffect.d.lua:31 #1',
        { kind: 'AudioGainEffect', classes: ['AudioGainEffect'] },
      ),
    )
  }

  /** 用 gain 创建 AudioGainEffect。 */
  public static create(...options: [gain?: number]): AudioGainEffect {
    if (options.length === 0)
      return AudioGainEffect.wrap(
        SdkReturn.check(Raw.AudioGainEffect(), 'AudioGainEffect .emmylua/AudioEffect.d.lua:27 #1', {
          kind: 'AudioGainEffect',
          classes: ['AudioGainEffect'],
        }),
      )
    return AudioGainEffect.wrap(
      SdkReturn.check(
        Raw.AudioGainEffect(...options),
        'AudioGainEffect .emmylua/AudioEffect.d.lua:26 #1',
        { kind: 'AudioGainEffect', classes: ['AudioGainEffect'] },
      ),
    )
  }
}

/**
 * Audio biquad effect，继承自 AudioEffect。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class AudioBiquadEffect {
  declare private readonly __AudioBiquadEffect: never
  /** 通过父类读取同一引擎对象的继承成员。 */
  public get base(): AudioEffect {
    return AudioEffect.wrap(this.native)
  }
  /** @internal */
  public readonly native: Raw.AudioBiquadEffect
  private constructor(value: Raw.AudioBiquadEffect) {
    this.native = value
  }
  /** @internal */
  public static wrap(value: Raw.AudioBiquadEffect): AudioBiquadEffect {
    return new AudioBiquadEffect(value)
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
    SdkReturn.check(result, 'AudioBiquadEffect:SetType .emmylua/AudioEffect.d.lua:58 #1', {
      kind: 'nil',
    })
  }
  /** Return the response. */
  public GetType(): number {
    return SdkReturn.check(
      this.native.GetType(),
      'AudioBiquadEffect:GetType .emmylua/AudioEffect.d.lua:62 #1',
      { kind: 'integer' },
    )
  }
  /** Set the cutoff or centre frequency in Hz (above 0; other values are ignored). */
  public SetFrequency(frequency: number): void {
    const [result] = this.native.SetFrequency(frequency)
    SdkReturn.check(result, 'AudioBiquadEffect:SetFrequency .emmylua/AudioEffect.d.lua:67 #1', {
      kind: 'nil',
    })
  }
  /** Return the cutoff or centre frequency in Hz. */
  public GetFrequency(): number {
    return SdkReturn.check(
      this.native.GetFrequency(),
      'AudioBiquadEffect:GetFrequency .emmylua/AudioEffect.d.lua:71 #1',
      { kind: 'number' },
    )
  }
  /** Set the linear q (above 0; other values are ignored). For WebAudio's lowpass or highpass Q in dB, pass 10^(Q / 20). */
  public SetQ(q: number): void {
    const [result] = this.native.SetQ(q)
    SdkReturn.check(result, 'AudioBiquadEffect:SetQ .emmylua/AudioEffect.d.lua:76 #1', {
      kind: 'nil',
    })
  }
  /** Return the linear q. */
  public GetQ(): number {
    return SdkReturn.check(
      this.native.GetQ(),
      'AudioBiquadEffect:GetQ .emmylua/AudioEffect.d.lua:80 #1',
      { kind: 'number' },
    )
  }
  /** 创建使用默认参数的 AudioBiquadEffect。 */
  public static construct(): AudioBiquadEffect {
    return AudioBiquadEffect.wrap(
      SdkReturn.check(
        Raw.AudioBiquadEffect.new(),
        'AudioBiquadEffect.new .emmylua/AudioEffect.d.lua:53 #1',
        { kind: 'AudioBiquadEffect', classes: ['AudioBiquadEffect'] },
      ),
    )
  }

  /** 创建使用默认参数的 AudioBiquadEffect。 */
  public static create(): AudioBiquadEffect {
    return AudioBiquadEffect.wrap(
      SdkReturn.check(
        Raw.AudioBiquadEffect(),
        'AudioBiquadEffect .emmylua/AudioEffect.d.lua:47 #1',
        {
          kind: 'AudioBiquadEffect',
          classes: ['AudioBiquadEffect'],
        },
      ),
    )
  }
}

/**
 * Audio compressor effect，继承自 AudioEffect。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class AudioCompressorEffect {
  declare private readonly __AudioCompressorEffect: never
  /** 通过父类读取同一引擎对象的继承成员。 */
  public get base(): AudioEffect {
    return AudioEffect.wrap(this.native)
  }
  /** @internal */
  public readonly native: Raw.AudioCompressorEffect
  private constructor(value: Raw.AudioCompressorEffect) {
    this.native = value
  }
  /** @internal */
  public static wrap(value: Raw.AudioCompressorEffect): AudioCompressorEffect {
    return new AudioCompressorEffect(value)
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
    SdkReturn.check(result, 'AudioCompressorEffect:SetThreshold .emmylua/AudioEffect.d.lua:98 #1', {
      kind: 'nil',
    })
  }
  /** Return the threshold in dB. */
  public GetThreshold(): number {
    return SdkReturn.check(
      this.native.GetThreshold(),
      'AudioCompressorEffect:GetThreshold .emmylua/AudioEffect.d.lua:102 #1',
      { kind: 'number' },
    )
  }
  /** Set the knee width in dB, 0 to 40. */
  public SetKnee(db: number): void {
    const [result] = this.native.SetKnee(db)
    SdkReturn.check(result, 'AudioCompressorEffect:SetKnee .emmylua/AudioEffect.d.lua:107 #1', {
      kind: 'nil',
    })
  }
  /** Return the knee width in dB. */
  public GetKnee(): number {
    return SdkReturn.check(
      this.native.GetKnee(),
      'AudioCompressorEffect:GetKnee .emmylua/AudioEffect.d.lua:111 #1',
      { kind: 'number' },
    )
  }
  /** Set the ratio, 1 to 20. */
  public SetRatio(ratio: number): void {
    const [result] = this.native.SetRatio(ratio)
    SdkReturn.check(result, 'AudioCompressorEffect:SetRatio .emmylua/AudioEffect.d.lua:116 #1', {
      kind: 'nil',
    })
  }
  /** Return the ratio. */
  public GetRatio(): number {
    return SdkReturn.check(
      this.native.GetRatio(),
      'AudioCompressorEffect:GetRatio .emmylua/AudioEffect.d.lua:120 #1',
      { kind: 'number' },
    )
  }
  /** Set the attack time in seconds, 0 to 1. */
  public SetAttack(seconds: number): void {
    const [result] = this.native.SetAttack(seconds)
    SdkReturn.check(result, 'AudioCompressorEffect:SetAttack .emmylua/AudioEffect.d.lua:125 #1', {
      kind: 'nil',
    })
  }
  /** Return the attack time in seconds. */
  public GetAttack(): number {
    return SdkReturn.check(
      this.native.GetAttack(),
      'AudioCompressorEffect:GetAttack .emmylua/AudioEffect.d.lua:129 #1',
      { kind: 'number' },
    )
  }
  /** Set the release time in seconds, 0 to 1. */
  public SetRelease(seconds: number): void {
    const [result] = this.native.SetRelease(seconds)
    SdkReturn.check(result, 'AudioCompressorEffect:SetRelease .emmylua/AudioEffect.d.lua:134 #1', {
      kind: 'nil',
    })
  }
  /** Return the release time in seconds. */
  public GetRelease(): number {
    return SdkReturn.check(
      this.native.GetRelease(),
      'AudioCompressorEffect:GetRelease .emmylua/AudioEffect.d.lua:138 #1',
      { kind: 'number' },
    )
  }
  /** 创建使用默认参数的 AudioCompressorEffect。 */
  public static construct(): AudioCompressorEffect {
    return AudioCompressorEffect.wrap(
      SdkReturn.check(
        Raw.AudioCompressorEffect.new(),
        'AudioCompressorEffect.new .emmylua/AudioEffect.d.lua:93 #1',
        { kind: 'AudioCompressorEffect', classes: ['AudioCompressorEffect'] },
      ),
    )
  }

  /** 创建使用默认参数的 AudioCompressorEffect。 */
  public static create(): AudioCompressorEffect {
    return AudioCompressorEffect.wrap(
      SdkReturn.check(
        Raw.AudioCompressorEffect(),
        'AudioCompressorEffect .emmylua/AudioEffect.d.lua:85 #1',
        { kind: 'AudioCompressorEffect', classes: ['AudioCompressorEffect'] },
      ),
    )
  }
}

/**
 * Audio soft clip effect，继承自 AudioEffect。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class AudioSoftClipEffect {
  declare private readonly __AudioSoftClipEffect: never
  /** 通过父类读取同一引擎对象的继承成员。 */
  public get base(): AudioEffect {
    return AudioEffect.wrap(this.native)
  }
  /** @internal */
  public readonly native: Raw.AudioSoftClipEffect
  private constructor(value: Raw.AudioSoftClipEffect) {
    this.native = value
  }
  /** @internal */
  public static wrap(value: Raw.AudioSoftClipEffect): AudioSoftClipEffect {
    return new AudioSoftClipEffect(value)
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
    SdkReturn.check(result, 'AudioSoftClipEffect:SetThreshold .emmylua/AudioEffect.d.lua:155 #1', {
      kind: 'nil',
    })
  }
  /** Return the threshold. */
  public GetThreshold(): number {
    return SdkReturn.check(
      this.native.GetThreshold(),
      'AudioSoftClipEffect:GetThreshold .emmylua/AudioEffect.d.lua:159 #1',
      { kind: 'number' },
    )
  }
  /** 用 threshold 创建 AudioSoftClipEffect。 */
  public static construct(...options: [threshold?: number]): AudioSoftClipEffect {
    if (options.length === 0)
      return AudioSoftClipEffect.wrap(
        SdkReturn.check(
          Raw.AudioSoftClipEffect.new(),
          'AudioSoftClipEffect.new .emmylua/AudioEffect.d.lua:150 #1',
          { kind: 'AudioSoftClipEffect', classes: ['AudioSoftClipEffect'] },
        ),
      )
    return AudioSoftClipEffect.wrap(
      SdkReturn.check(
        Raw.AudioSoftClipEffect.new(...options),
        'AudioSoftClipEffect.new .emmylua/AudioEffect.d.lua:148 #1',
        { kind: 'AudioSoftClipEffect', classes: ['AudioSoftClipEffect'] },
      ),
    )
  }

  /** 用 threshold 创建 AudioSoftClipEffect。 */
  public static create(...options: [threshold?: number]): AudioSoftClipEffect {
    if (options.length === 0)
      return AudioSoftClipEffect.wrap(
        SdkReturn.check(
          Raw.AudioSoftClipEffect(),
          'AudioSoftClipEffect .emmylua/AudioEffect.d.lua:144 #1',
          { kind: 'AudioSoftClipEffect', classes: ['AudioSoftClipEffect'] },
        ),
      )
    return AudioSoftClipEffect.wrap(
      SdkReturn.check(
        Raw.AudioSoftClipEffect(...options),
        'AudioSoftClipEffect .emmylua/AudioEffect.d.lua:143 #1',
        { kind: 'AudioSoftClipEffect', classes: ['AudioSoftClipEffect'] },
      ),
    )
  }
}

/**
 * Audio reverb effect，继承自 AudioEffect。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class AudioReverbEffect {
  declare private readonly __AudioReverbEffect: never
  /** 通过父类读取同一引擎对象的继承成员。 */
  public get base(): AudioEffect {
    return AudioEffect.wrap(this.native)
  }
  /** @internal */
  public readonly native: Raw.AudioReverbEffect
  private constructor(value: Raw.AudioReverbEffect) {
    this.native = value
  }
  /** @internal */
  public static wrap(value: Raw.AudioReverbEffect): AudioReverbEffect {
    return new AudioReverbEffect(value)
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
    SdkReturn.check(result, 'AudioReverbEffect:SetPreDelay .emmylua/AudioEffect.d.lua:178 #1', {
      kind: 'nil',
    })
  }
  /** Return the pre-delay in seconds. */
  public GetPreDelay(): number {
    return SdkReturn.check(
      this.native.GetPreDelay(),
      'AudioReverbEffect:GetPreDelay .emmylua/AudioEffect.d.lua:182 #1',
      { kind: 'number' },
    )
  }
  /** Set the decay time (T60, the time to fall by 60 dB) of low frequencies, 0.1 to 30 seconds. */
  public SetDecayTime(seconds: number): void {
    const [result] = this.native.SetDecayTime(seconds)
    SdkReturn.check(result, 'AudioReverbEffect:SetDecayTime .emmylua/AudioEffect.d.lua:187 #1', {
      kind: 'nil',
    })
  }
  /** Return the decay time in seconds. */
  public GetDecayTime(): number {
    return SdkReturn.check(
      this.native.GetDecayTime(),
      'AudioReverbEffect:GetDecayTime .emmylua/AudioEffect.d.lua:191 #1',
      { kind: 'number' },
    )
  }
  /** Set how much faster high frequencies decay, 0 to 0.95: their decay time is decayTime * (1 - damping). */
  public SetDamping(damping: number): void {
    const [result] = this.native.SetDamping(damping)
    SdkReturn.check(result, 'AudioReverbEffect:SetDamping .emmylua/AudioEffect.d.lua:196 #1', {
      kind: 'nil',
    })
  }
  /** Return the damping. */
  public GetDamping(): number {
    return SdkReturn.check(
      this.native.GetDamping(),
      'AudioReverbEffect:GetDamping .emmylua/AudioEffect.d.lua:200 #1',
      { kind: 'number' },
    )
  }
  /** Set the room size, 0.1 to 3: scales the delays (larger rooms have sparser, slower echoes); the decay time stays. */
  public SetRoomSize(size: number): void {
    const [result] = this.native.SetRoomSize(size)
    SdkReturn.check(result, 'AudioReverbEffect:SetRoomSize .emmylua/AudioEffect.d.lua:205 #1', {
      kind: 'nil',
    })
  }
  /** Return the room size. */
  public GetRoomSize(): number {
    return SdkReturn.check(
      this.native.GetRoomSize(),
      'AudioReverbEffect:GetRoomSize .emmylua/AudioEffect.d.lua:209 #1',
      { kind: 'number' },
    )
  }
  /** Set the stereo width of the reverb, 0 (mono) to 1. */
  public SetWidth(width: number): void {
    const [result] = this.native.SetWidth(width)
    SdkReturn.check(result, 'AudioReverbEffect:SetWidth .emmylua/AudioEffect.d.lua:214 #1', {
      kind: 'nil',
    })
  }
  /** Return the width. */
  public GetWidth(): number {
    return SdkReturn.check(
      this.native.GetWidth(),
      'AudioReverbEffect:GetWidth .emmylua/AudioEffect.d.lua:218 #1',
      { kind: 'number' },
    )
  }
  /** Set the gain of the late reverb (0 or more); the early reflections have their own gains. */
  public SetLateGain(gain: number): void {
    const [result] = this.native.SetLateGain(gain)
    SdkReturn.check(result, 'AudioReverbEffect:SetLateGain .emmylua/AudioEffect.d.lua:223 #1', {
      kind: 'nil',
    })
  }
  /** Return the gain of the late reverb. */
  public GetLateGain(): number {
    return SdkReturn.check(
      this.native.GetLateGain(),
      'AudioReverbEffect:GetLateGain .emmylua/AudioEffect.d.lua:227 #1',
      { kind: 'number' },
    )
  }
  /** Remove the early reflections. */
  public ClearReflections(): void {
    const [result] = this.native.ClearReflections()
    SdkReturn.check(
      result,
      'AudioReverbEffect:ClearReflections .emmylua/AudioEffect.d.lua:241 #1',
      {
        kind: 'nil',
      },
    )
  }
  /** 创建使用默认参数的 AudioReverbEffect。 */
  public static construct(): AudioReverbEffect {
    return AudioReverbEffect.wrap(
      SdkReturn.check(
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
    SdkReturn.check(result, 'AudioReverbEffect:SetReflections .emmylua/AudioEffect.d.lua:233 #1', {
      kind: 'nil',
    })
  }

  /** Return the early reflections as { time, gain, pan } lists. */
  public GetReflections(): ReadonlyArray<ReadonlyArray<number>> {
    return SdkReturn.check(
      this.native.GetReflections(),
      'AudioReverbEffect:GetReflections .emmylua/AudioEffect.d.lua:237 #1',
      { kind: 'array', element: { kind: 'array', element: { kind: 'number' } } },
    ).map((value) => value)
  }

  /** 创建使用默认参数的 AudioReverbEffect。 */
  public static create(): AudioReverbEffect {
    return AudioReverbEffect.wrap(
      SdkReturn.check(
        Raw.AudioReverbEffect(),
        'AudioReverbEffect .emmylua/AudioEffect.d.lua:164 #1',
        {
          kind: 'AudioReverbEffect',
          classes: ['AudioReverbEffect'],
        },
      ),
    )
  }
}

/**
 * Bias parameters，用于访问引擎资源数据。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class BiasParameters {
  declare private readonly __BiasParameters: never
  /** @internal */
  public readonly native: Raw.BiasParameters
  private constructor(value: Raw.BiasParameters) {
    this.native = value
  }
  /** @internal */
  public static wrap(value: Raw.BiasParameters): BiasParameters {
    return new BiasParameters(value)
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
  public static construct(): BiasParameters
  /** 用 constantBias、slopeScaledBias、normalOffset 创建 BiasParameters。 */
  public static construct(
    constantBias: number,
    slopeScaledBias: number,
    ...options: [normalOffset?: number]
  ): BiasParameters
  public static construct(
    ...args: [] | [constantBias: number, slopeScaledBias: number, normalOffset?: number]
  ): BiasParameters {
    if (args.length === 0)
      return BiasParameters.wrap(
        SdkReturn.check(Raw.BiasParameters.new(), 'BiasParameters.new .emmylua/Light.d.lua:27 #1', {
          kind: 'BiasParameters',
          classes: ['BiasParameters'],
        }),
      )
    const [constantBias, slopeScaledBias, ...options] = args
    return BiasParameters.wrap(
      SdkReturn.check(
        Raw.BiasParameters.new(constantBias, slopeScaledBias, ...options),
        'BiasParameters.new .emmylua/Light.d.lua:25 #1',
        { kind: 'BiasParameters', classes: ['BiasParameters'] },
      ),
    )
  }

  /** 创建使用默认参数的 BiasParameters。 */
  public static create(): BiasParameters
  /** 用 constantBias、slopeScaledBias、normalOffset 创建 BiasParameters。 */
  public static create(
    constantBias: number,
    slopeScaledBias: number,
    ...options: [normalOffset?: number]
  ): BiasParameters
  public static create(
    ...args: [] | [constantBias: number, slopeScaledBias: number, normalOffset?: number]
  ): BiasParameters {
    if (args.length === 0)
      return BiasParameters.wrap(
        SdkReturn.check(Raw.BiasParameters(), 'BiasParameters .emmylua/Light.d.lua:19 #1', {
          kind: 'BiasParameters',
          classes: ['BiasParameters'],
        }),
      )
    const [constantBias, slopeScaledBias, ...options] = args
    return BiasParameters.wrap(
      SdkReturn.check(
        Raw.BiasParameters(constantBias, slopeScaledBias, ...options),
        'BiasParameters .emmylua/Light.d.lua:18 #1',
        { kind: 'BiasParameters', classes: ['BiasParameters'] },
      ),
    )
  }
}

/**
 * Cascade parameters，用于访问引擎资源数据。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class CascadeParameters {
  declare private readonly __CascadeParameters: never
  /** @internal */
  public readonly native: Raw.CascadeParameters
  private constructor(value: Raw.CascadeParameters) {
    this.native = value
  }
  /** @internal */
  public static wrap(value: Raw.CascadeParameters): CascadeParameters {
    return new CascadeParameters(value)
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
  public static construct(): CascadeParameters
  /** 用 split1、split2、split3、split4、fadeStart、biasAutoAdjust 创建 CascadeParameters。 */
  public static construct(
    split1: number,
    split2: number,
    split3: number,
    split4: number,
    fadeStart: number,
    ...options: [biasAutoAdjust?: number]
  ): CascadeParameters
  public static construct(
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
      return CascadeParameters.wrap(
        SdkReturn.check(
          Raw.CascadeParameters.new(),
          'CascadeParameters.new .emmylua/Light.d.lua:40 #1',
          { kind: 'CascadeParameters', classes: ['CascadeParameters'] },
        ),
      )
    const [split1, split2, split3, split4, fadeStart, ...options] = args
    return CascadeParameters.wrap(
      SdkReturn.check(
        Raw.CascadeParameters.new(split1, split2, split3, split4, fadeStart, ...options),
        'CascadeParameters.new .emmylua/Light.d.lua:38 #1',
        { kind: 'CascadeParameters', classes: ['CascadeParameters'] },
      ),
    )
  }

  /** 创建使用默认参数的 CascadeParameters。 */
  public static create(): CascadeParameters
  /** 用 split1、split2、split3、split4、fadeStart、biasAutoAdjust 创建 CascadeParameters。 */
  public static create(
    split1: number,
    split2: number,
    split3: number,
    split4: number,
    fadeStart: number,
    ...options: [biasAutoAdjust?: number]
  ): CascadeParameters
  public static create(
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
      return CascadeParameters.wrap(
        SdkReturn.check(Raw.CascadeParameters(), 'CascadeParameters .emmylua/Light.d.lua:33 #1', {
          kind: 'CascadeParameters',
          classes: ['CascadeParameters'],
        }),
      )
    const [split1, split2, split3, split4, fadeStart, ...options] = args
    return CascadeParameters.wrap(
      SdkReturn.check(
        Raw.CascadeParameters(split1, split2, split3, split4, fadeStart, ...options),
        'CascadeParameters .emmylua/Light.d.lua:32 #1',
        { kind: 'CascadeParameters', classes: ['CascadeParameters'] },
      ),
    )
  }
}

/**
 * Focus parameters，用于访问引擎资源数据。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class FocusParameters {
  declare private readonly __FocusParameters: never
  /** @internal */
  public readonly native: Raw.FocusParameters
  private constructor(value: Raw.FocusParameters) {
    this.native = value
  }
  /** @internal */
  public static wrap(value: Raw.FocusParameters): FocusParameters {
    return new FocusParameters(value)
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
  public static construct(
    focus: boolean,
    nonUniform: boolean,
    autoSize: boolean,
    quantize: number,
    minView: number,
  ): FocusParameters
  /** 创建使用默认参数的 FocusParameters。 */
  public static construct(): FocusParameters
  public static construct(
    ...args:
      | [focus: boolean, nonUniform: boolean, autoSize: boolean, quantize: number, minView: number]
      | []
  ): FocusParameters {
    switch (args.length) {
      case 0: {
        return FocusParameters.wrap(
          SdkReturn.check(
            Raw.FocusParameters.new(),
            'FocusParameters.new .emmylua/Light.d.lua:56 #1',
            { kind: 'FocusParameters', classes: ['FocusParameters'] },
          ),
        )
      }
      case 5: {
        const [v0, v1, v2, v3, v4] = args
        return FocusParameters.wrap(
          SdkReturn.check(
            Raw.FocusParameters.new(v0, v1, v2, v3, v4),
            'FocusParameters.new .emmylua/Light.d.lua:54 #1',
            { kind: 'FocusParameters', classes: ['FocusParameters'] },
          ),
        )
      }
    }
  }

  /** 用 focus、nonUniform、autoSize、quantize、minView 创建 FocusParameters。 */
  public static create(
    focus: boolean,
    nonUniform: boolean,
    autoSize: boolean,
    quantize: number,
    minView: number,
  ): FocusParameters
  /** 创建使用默认参数的 FocusParameters。 */
  public static create(): FocusParameters
  public static create(
    ...values:
      | [focus: boolean, nonUniform: boolean, autoSize: boolean, quantize: number, minView: number]
      | []
  ): FocusParameters {
    switch (values.length) {
      case 0: {
        return FocusParameters.wrap(
          SdkReturn.check(Raw.FocusParameters(), 'FocusParameters .emmylua/Light.d.lua:46 #1', {
            kind: 'FocusParameters',
            classes: ['FocusParameters'],
          }),
        )
      }
      case 5: {
        const [arg0, arg1, arg2, arg3, arg4] = values
        return FocusParameters.wrap(
          SdkReturn.check(
            Raw.FocusParameters(arg0, arg1, arg2, arg3, arg4),
            'FocusParameters .emmylua/Light.d.lua:45 #1',
            { kind: 'FocusParameters', classes: ['FocusParameters'] },
          ),
        )
      }
    }
  }
}

/**
 * Float curve key，用于访问引擎资源数据。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class FloatCurveKey {
  declare private readonly __FloatCurveKey: never
  /** @internal */
  public readonly native: Raw.FloatCurveKey
  private constructor(value: Raw.FloatCurveKey) {
    this.native = value
  }
  /** @internal */
  public static wrap(value: Raw.FloatCurveKey): FloatCurveKey {
    return new FloatCurveKey(value)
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
  public static construct(): FloatCurveKey
  /** 用 time、value、interpMode 创建 FloatCurveKey。 */
  public static construct(
    time: number,
    value: number,
    ...options: [interpMode?: number]
  ): FloatCurveKey
  public static construct(
    ...args: [] | [time: number, value: number, interpMode?: number]
  ): FloatCurveKey {
    if (args.length === 0)
      return FloatCurveKey.wrap(
        SdkReturn.check(
          Raw.FloatCurveKey.new(),
          'FloatCurveKey.new .emmylua/FloatCurve.d.lua:82 #1',
          { kind: 'FloatCurveKey', classes: ['FloatCurveKey'] },
        ),
      )
    const [time, value, ...options] = args
    return FloatCurveKey.wrap(
      SdkReturn.check(
        Raw.FloatCurveKey.new(time, value, ...options),
        'FloatCurveKey.new .emmylua/FloatCurve.d.lua:80 #1',
        { kind: 'FloatCurveKey', classes: ['FloatCurveKey'] },
      ),
    )
  }

  /** 创建使用默认参数的 FloatCurveKey。 */
  public static create(): FloatCurveKey
  /** 用 time、value、interpMode 创建 FloatCurveKey。 */
  public static create(
    time: number,
    value: number,
    ...options: [interpMode?: number]
  ): FloatCurveKey
  public static create(
    ...args: [] | [time: number, value: number, interpMode?: number]
  ): FloatCurveKey {
    if (args.length === 0)
      return FloatCurveKey.wrap(
        SdkReturn.check(Raw.FloatCurveKey(), 'FloatCurveKey .emmylua/FloatCurve.d.lua:68 #1', {
          kind: 'FloatCurveKey',
          classes: ['FloatCurveKey'],
        }),
      )
    const [time, value, ...options] = args
    return FloatCurveKey.wrap(
      SdkReturn.check(
        Raw.FloatCurveKey(time, value, ...options),
        'FloatCurveKey .emmylua/FloatCurve.d.lua:67 #1',
        { kind: 'FloatCurveKey', classes: ['FloatCurveKey'] },
      ),
    )
  }
}

/**
 * Float curve，用于访问引擎资源数据。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class FloatCurve {
  declare private readonly __FloatCurve: never
  /** @internal */
  public readonly native: Raw.FloatCurve
  private constructor(value: Raw.FloatCurve) {
    this.native = value
  }
  /** @internal */
  public static wrap(value: Raw.FloatCurve): FloatCurve {
    return new FloatCurve(value)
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
    return SdkReturn.check(
      this.native.Eval(time, ...options),
      'FloatCurve:Eval .emmylua/FloatCurve.d.lua:103 #1',
      { kind: 'number' },
    )
  }
  /** Add or replace by time; returns the sorted zero-based index. Out-of-range enums and negative weights are clamped; a non-finite time is rejected and returns M_MAX_UNSIGNED. Serialized as "Keys". */
  public AddKey(key: FloatCurveKey): number {
    return SdkReturn.check(
      this.native.AddKey(key.native),
      'FloatCurve:AddKey .emmylua/FloatCurve.d.lua:108 #1',
      { kind: 'integer' },
    )
  }
  /** Set FloatCurve key. */
  public SetKey(index: number, key: FloatCurveKey): boolean {
    return SdkReturn.check(
      this.native.SetKey(index, key.native),
      'FloatCurve:SetKey .emmylua/FloatCurve.d.lua:113 #1',
      { kind: 'boolean' },
    )
  }
  /** Return FloatCurve key. */
  public GetKey(index: number): FloatCurveKey {
    return FloatCurveKey.wrap(
      SdkReturn.check(
        this.native.GetKey(index),
        'FloatCurve:GetKey .emmylua/FloatCurve.d.lua:117 #1',
        { kind: 'FloatCurveKey', classes: ['FloatCurveKey'] },
      ),
    )
  }
  /** Remove FloatCurve key. */
  public RemoveKey(index: number): boolean {
    return SdkReturn.check(
      this.native.RemoveKey(index),
      'FloatCurve:RemoveKey .emmylua/FloatCurve.d.lua:121 #1',
      { kind: 'boolean' },
    )
  }
  /** Clear FloatCurve keys. */
  public ClearKeys(): void {
    const [result] = this.native.ClearKeys()
    SdkReturn.check(result, 'FloatCurve:ClearKeys .emmylua/FloatCurve.d.lua:124 #1', {
      kind: 'nil',
    })
  }
  /** Return FloatCurve number of keys. */
  public GetNumKeys(): number {
    return SdkReturn.check(
      this.native.GetNumKeys(),
      'FloatCurve:GetNumKeys .emmylua/FloatCurve.d.lua:127 #1',
      { kind: 'integer' },
    )
  }
  /** Serialized as "Pre Infinity Extrap". */
  public SetPreInfinityExtrap(mode: number): void {
    const [result] = this.native.SetPreInfinityExtrap(mode)
    SdkReturn.check(result, 'FloatCurve:SetPreInfinityExtrap .emmylua/FloatCurve.d.lua:132 #1', {
      kind: 'nil',
    })
  }
  /** Return FloatCurve pre infinity extrap. */
  public GetPreInfinityExtrap(): number {
    return SdkReturn.check(
      this.native.GetPreInfinityExtrap(),
      'FloatCurve:GetPreInfinityExtrap .emmylua/FloatCurve.d.lua:135 #1',
      { kind: 'integer' },
    )
  }
  /** Serialized as "Post Infinity Extrap". */
  public SetPostInfinityExtrap(mode: number): void {
    const [result] = this.native.SetPostInfinityExtrap(mode)
    SdkReturn.check(result, 'FloatCurve:SetPostInfinityExtrap .emmylua/FloatCurve.d.lua:140 #1', {
      kind: 'nil',
    })
  }
  /** Return FloatCurve post infinity extrap. */
  public GetPostInfinityExtrap(): number {
    return SdkReturn.check(
      this.native.GetPostInfinityExtrap(),
      'FloatCurve:GetPostInfinityExtrap .emmylua/FloatCurve.d.lua:143 #1',
      { kind: 'integer' },
    )
  }
  /** Serialized as "Tension". */
  public SetTension(tension: number): void {
    const [result] = this.native.SetTension(tension)
    SdkReturn.check(result, 'FloatCurve:SetTension .emmylua/FloatCurve.d.lua:148 #1', {
      kind: 'nil',
    })
  }
  /** Return FloatCurve tension. */
  public GetTension(): number {
    return SdkReturn.check(
      this.native.GetTension(),
      'FloatCurve:GetTension .emmylua/FloatCurve.d.lua:151 #1',
      { kind: 'number' },
    )
  }
  /** 从已有的 FloatCurve 创建副本。 */
  public static construct(...args: [other: FloatCurve]): FloatCurve
  /** 创建使用默认参数的 FloatCurve。 */
  public static construct(...args: []): FloatCurve
  public static construct(...args: [other: FloatCurve] | []): FloatCurve {
    switch (args.length) {
      case 0: {
        return FloatCurve.wrap(
          SdkReturn.check(Raw.FloatCurve.new(), 'FloatCurve.new .emmylua/FloatCurve.d.lua:97 #1', {
            kind: 'FloatCurve',
            classes: ['FloatCurve'],
          }),
        )
      }
      case 1: {
        const [v0] = args
        return FloatCurve.wrap(
          SdkReturn.check(
            Raw.FloatCurve.new(v0.native),
            'FloatCurve.new .emmylua/FloatCurve.d.lua:95 #1',
            { kind: 'FloatCurve', classes: ['FloatCurve'] },
          ),
        )
      }
    }
  }

  /** 从已有的 FloatCurve 创建副本。 */
  public static create(...args: [other: FloatCurve]): FloatCurve
  /** 创建使用默认参数的 FloatCurve。 */
  public static create(...args: []): FloatCurve
  public static create(...values: [other: FloatCurve] | []): FloatCurve {
    switch (values.length) {
      case 0: {
        return FloatCurve.wrap(
          SdkReturn.check(Raw.FloatCurve(), 'FloatCurve .emmylua/FloatCurve.d.lua:88 #1', {
            kind: 'FloatCurve',
            classes: ['FloatCurve'],
          }),
        )
      }
      case 1: {
        const [arg0] = values
        return FloatCurve.wrap(
          SdkReturn.check(
            Raw.FloatCurve(arg0.native),
            'FloatCurve .emmylua/FloatCurve.d.lua:87 #1',
            {
              kind: 'FloatCurve',
              classes: ['FloatCurve'],
            },
          ),
        )
      }
    }
  }
}

/**
 * Geometry，继承自 Object。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class Geometry {
  declare private readonly __Geometry: never
  /** 通过父类读取同一引擎对象的继承成员。 */
  public get base(): EngineObject {
    return EngineObject.wrap(this.native)
  }
  /** @internal */
  public readonly native: Raw.Geometry
  private constructor(value: Raw.Geometry) {
    this.native = value
  }
  /** @internal */
  public static wrap(value: Raw.Geometry): Geometry {
    return new Geometry(value)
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
    return IndexBuffer.wrap(this.native.indexBuffer)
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
    return SdkReturn.check(
      this.native.SetNumVertexBuffers(num),
      'Geometry:SetNumVertexBuffers .emmylua/Geometry.d.lua:22 #1',
      { kind: 'boolean' },
    )
  }
  /** Set Geometry vertex buffer. */
  public SetVertexBuffer(index: number, buffer: VertexBuffer): boolean {
    return SdkReturn.check(
      this.native.SetVertexBuffer(index, buffer.native),
      'Geometry:SetVertexBuffer .emmylua/Geometry.d.lua:27 #1',
      { kind: 'boolean' },
    )
  }
  /** Set Geometry index buffer. */
  public SetIndexBuffer(buffer: IndexBuffer): void {
    const [result] = this.native.SetIndexBuffer(buffer.native)
    SdkReturn.check(result, 'Geometry:SetIndexBuffer .emmylua/Geometry.d.lua:31 #1', {
      kind: 'nil',
    })
  }
  /** Set Geometry draw range. */
  public SetDrawRange(
    typeValue: number,
    indexStart: number,
    indexCount: number,
    ...options: [getUsedVertexRange?: boolean]
  ): boolean {
    return SdkReturn.check(
      this.native.SetDrawRange(typeValue, indexStart, indexCount, ...options),
      'Geometry:SetDrawRange .emmylua/Geometry.d.lua:38 #1',
      { kind: 'boolean' },
    )
  }
  /** Set Geometry lod distance. */
  public SetLodDistance(distance: number): void {
    const [result] = this.native.SetLodDistance(distance)
    SdkReturn.check(result, 'Geometry:SetLodDistance .emmylua/Geometry.d.lua:51 #1', {
      kind: 'nil',
    })
  }
  /** Return Geometry number of vertex buffers. */
  public GetNumVertexBuffers(): number {
    return SdkReturn.check(
      this.native.GetNumVertexBuffers(),
      'Geometry:GetNumVertexBuffers .emmylua/Geometry.d.lua:54 #1',
      { kind: 'integer' },
    )
  }
  /** Return Geometry vertex buffer. */
  public GetVertexBuffer(index: number): VertexBuffer {
    return VertexBuffer.wrap(
      SdkReturn.check(
        this.native.GetVertexBuffer(index),
        'Geometry:GetVertexBuffer .emmylua/Geometry.d.lua:58 #1',
        { kind: 'VertexBuffer', classes: ['VertexBuffer'] },
      ),
    )
  }
  /** Return Geometry index buffer. */
  public GetIndexBuffer(): IndexBuffer {
    return IndexBuffer.wrap(
      SdkReturn.check(
        this.native.GetIndexBuffer(),
        'Geometry:GetIndexBuffer .emmylua/Geometry.d.lua:61 #1',
        { kind: 'IndexBuffer', classes: ['IndexBuffer'] },
      ),
    )
  }
  /** Return Geometry primitive type. */
  public GetPrimitiveType(): number {
    return SdkReturn.check(
      this.native.GetPrimitiveType(),
      'Geometry:GetPrimitiveType .emmylua/Geometry.d.lua:64 #1',
      { kind: 'integer' },
    )
  }
  /** Return Geometry index start. */
  public GetIndexStart(): number {
    return SdkReturn.check(
      this.native.GetIndexStart(),
      'Geometry:GetIndexStart .emmylua/Geometry.d.lua:67 #1',
      { kind: 'integer' },
    )
  }
  /** Return Geometry index count. */
  public GetIndexCount(): number {
    return SdkReturn.check(
      this.native.GetIndexCount(),
      'Geometry:GetIndexCount .emmylua/Geometry.d.lua:70 #1',
      { kind: 'integer' },
    )
  }
  /** Return Geometry vertex start. */
  public GetVertexStart(): number {
    return SdkReturn.check(
      this.native.GetVertexStart(),
      'Geometry:GetVertexStart .emmylua/Geometry.d.lua:73 #1',
      { kind: 'integer' },
    )
  }
  /** Return Geometry vertex count. */
  public GetVertexCount(): number {
    return SdkReturn.check(
      this.native.GetVertexCount(),
      'Geometry:GetVertexCount .emmylua/Geometry.d.lua:76 #1',
      { kind: 'integer' },
    )
  }
  /** Return Geometry lod distance. */
  public GetLodDistance(): number {
    return SdkReturn.check(
      this.native.GetLodDistance(),
      'Geometry:GetLodDistance .emmylua/Geometry.d.lua:79 #1',
      { kind: 'number' },
    )
  }
  /** 判断当前是否为空。 */
  public IsEmpty(): boolean {
    return SdkReturn.check(
      this.native.IsEmpty(),
      'Geometry:IsEmpty .emmylua/Geometry.d.lua:82 #1',
      {
        kind: 'boolean',
      },
    )
  }
  /** 创建使用默认参数的 Geometry。 */
  public static construct(): Geometry {
    return Geometry.wrap(
      SdkReturn.check(Raw.Geometry.new(), 'Geometry.new .emmylua/Geometry.d.lua:18 #1', {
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
    return SdkReturn.check(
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

  /** 创建使用默认参数的 Geometry。 */
  public static create(): Geometry {
    return Geometry.wrap(
      SdkReturn.check(Raw.Geometry(), 'Geometry .emmylua/Geometry.d.lua:6 #1', {
        kind: 'Geometry',
        classes: ['Geometry'],
      }),
    )
  }
}

/**
 * Vertex element，用于描述顶点缓冲区的数据布局。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class VertexElement {
  declare private readonly __VertexElement: never
  /** @internal */
  public readonly native: Raw.VertexElement
  private constructor(value: Raw.VertexElement) {
    this.native = value
  }
  /** @internal */
  public static wrap(value: Raw.VertexElement): VertexElement {
    return new VertexElement(value)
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
  public static construct(): VertexElement
  /** 用 typeValue、semantic、index、perInstance 创建 VertexElement。 */
  public static construct(
    typeValue: number,
    semantic: number,
    ...options: [index?: number, perInstance?: boolean]
  ): VertexElement
  public static construct(
    ...args: [] | [typeValue: number, semantic: number, index?: number, perInstance?: boolean]
  ): VertexElement {
    if (args.length === 0)
      return VertexElement.wrap(
        SdkReturn.check(
          Raw.VertexElement.new(),
          'VertexElement.new .emmylua/GraphicsDefs.d.lua:449 #1',
          { kind: 'VertexElement', classes: ['VertexElement'] },
        ),
      )
    const [typeValue, semantic, ...options] = args
    return VertexElement.wrap(
      SdkReturn.check(
        Raw.VertexElement.new(typeValue, semantic, ...options),
        'VertexElement.new .emmylua/GraphicsDefs.d.lua:447 #1',
        { kind: 'VertexElement', classes: ['VertexElement'] },
      ),
    )
  }

  /** 创建使用默认参数的 VertexElement。 */
  public static create(): VertexElement
  /** 用 typeValue、semantic、index、perInstance 创建 VertexElement。 */
  public static create(
    typeValue: number,
    semantic: number,
    ...options: [index?: number, perInstance?: boolean]
  ): VertexElement
  public static create(
    ...args: [] | [typeValue: number, semantic: number, index?: number, perInstance?: boolean]
  ): VertexElement {
    if (args.length === 0)
      return VertexElement.wrap(
        SdkReturn.check(Raw.VertexElement(), 'VertexElement .emmylua/GraphicsDefs.d.lua:439 #1', {
          kind: 'VertexElement',
          classes: ['VertexElement'],
        }),
      )
    const [typeValue, semantic, ...options] = args
    return VertexElement.wrap(
      SdkReturn.check(
        Raw.VertexElement(typeValue, semantic, ...options),
        'VertexElement .emmylua/GraphicsDefs.d.lua:438 #1',
        { kind: 'VertexElement', classes: ['VertexElement'] },
      ),
    )
  }
}

/**
 * Index buffer，继承自 Object。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class IndexBuffer {
  declare private readonly __IndexBuffer: never
  /** 通过父类读取同一引擎对象的继承成员。 */
  public get base(): EngineObject {
    return EngineObject.wrap(this.native)
  }
  /** @internal */
  public readonly native: Raw.IndexBuffer
  private constructor(value: Raw.IndexBuffer) {
    this.native = value
  }
  /** @internal */
  public static wrap(value: Raw.IndexBuffer): IndexBuffer {
    return new IndexBuffer(value)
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
    SdkReturn.check(result, 'IndexBuffer:SetShadowed .emmylua/IndexBuffer.d.lua:17 #1', {
      kind: 'nil',
    })
  }
  /** Set IndexBuffer size. */
  public SetSize(
    indexCount: number,
    largeIndices: boolean,
    ...options: [dynamic?: boolean]
  ): boolean {
    return SdkReturn.check(
      this.native.SetSize(indexCount, largeIndices, ...options),
      'IndexBuffer:SetSize .emmylua/IndexBuffer.d.lua:23 #1',
      { kind: 'boolean' },
    )
  }
  /** Set IndexBuffer data. */
  public SetData(data: VectorBuffer): boolean {
    return SdkReturn.check(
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
    return SdkReturn.check(
      this.native.SetDataRange(data.native, start, count, ...options),
      'IndexBuffer:SetDataRange .emmylua/IndexBuffer.d.lua:34 #1',
      { kind: 'boolean' },
    )
  }
  /** Return IndexBuffer data. */
  public GetData(): VectorBuffer {
    return VectorBuffer.wrap(
      SdkReturn.check(
        this.native.GetData(),
        'IndexBuffer:GetData .emmylua/IndexBuffer.d.lua:37 #1',
        { kind: 'VectorBuffer', classes: ['VectorBuffer'] },
      ),
    )
  }
  /** Check whether IndexBuffer is shadowed. */
  public IsShadowed(): boolean {
    return SdkReturn.check(
      this.native.IsShadowed(),
      'IndexBuffer:IsShadowed .emmylua/IndexBuffer.d.lua:40 #1',
      { kind: 'boolean' },
    )
  }
  /** 判断是否允许动态更新。 */
  public IsDynamic(): boolean {
    return SdkReturn.check(
      this.native.IsDynamic(),
      'IndexBuffer:IsDynamic .emmylua/IndexBuffer.d.lua:43 #1',
      { kind: 'boolean' },
    )
  }
  /** Return IndexBuffer index count. */
  public GetIndexCount(): number {
    return SdkReturn.check(
      this.native.GetIndexCount(),
      'IndexBuffer:GetIndexCount .emmylua/IndexBuffer.d.lua:46 #1',
      { kind: 'integer' },
    )
  }
  /** Return IndexBuffer index size. */
  public GetIndexSize(): number {
    return SdkReturn.check(
      this.native.GetIndexSize(),
      'IndexBuffer:GetIndexSize .emmylua/IndexBuffer.d.lua:49 #1',
      { kind: 'integer' },
    )
  }
  /** 创建使用默认参数的 IndexBuffer。 */
  public static construct(): IndexBuffer {
    return IndexBuffer.wrap(
      SdkReturn.check(Raw.IndexBuffer.new(), 'IndexBuffer.new .emmylua/IndexBuffer.d.lua:13 #1', {
        kind: 'IndexBuffer',
        classes: ['IndexBuffer'],
      }),
    )
  }

  /** 创建使用默认参数的 IndexBuffer。 */
  public static create(): IndexBuffer {
    return IndexBuffer.wrap(
      SdkReturn.check(Raw.IndexBuffer(), 'IndexBuffer .emmylua/IndexBuffer.d.lua:6 #1', {
        kind: 'IndexBuffer',
        classes: ['IndexBuffer'],
      }),
    )
  }
}

/**
 * Vertex buffer，继承自 Object。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class VertexBuffer {
  declare private readonly __VertexBuffer: never
  /** 通过父类读取同一引擎对象的继承成员。 */
  public get base(): EngineObject {
    return EngineObject.wrap(this.native)
  }
  /** @internal */
  public readonly native: Raw.VertexBuffer
  private constructor(value: Raw.VertexBuffer) {
    this.native = value
  }
  /** @internal */
  public static wrap(value: Raw.VertexBuffer): VertexBuffer {
    return new VertexBuffer(value)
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
    SdkReturn.check(result, 'VertexBuffer:SetShadowed .emmylua/VertexBuffer.d.lua:18 #1', {
      kind: 'nil',
    })
  }
  /** Set VertexBuffer size. */
  public SetSize(
    vertexCount: number,
    elements: ReadonlyArray<VertexElement>,
    ...options: [dynamic?: boolean]
  ): boolean {
    return SdkReturn.check(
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
    return SdkReturn.check(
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
    return SdkReturn.check(
      this.native.SetDataRange(data.native, start, count, ...options),
      'VertexBuffer:SetDataRange .emmylua/VertexBuffer.d.lua:41 #1',
      { kind: 'boolean' },
    )
  }
  /** Return VertexBuffer data. */
  public GetData(): VectorBuffer {
    return VectorBuffer.wrap(
      SdkReturn.check(
        this.native.GetData(),
        'VertexBuffer:GetData .emmylua/VertexBuffer.d.lua:44 #1',
        { kind: 'VectorBuffer', classes: ['VectorBuffer'] },
      ),
    )
  }
  /** Check whether VertexBuffer is shadowed. */
  public IsShadowed(): boolean {
    return SdkReturn.check(
      this.native.IsShadowed(),
      'VertexBuffer:IsShadowed .emmylua/VertexBuffer.d.lua:47 #1',
      { kind: 'boolean' },
    )
  }
  /** 判断是否允许动态更新。 */
  public IsDynamic(): boolean {
    return SdkReturn.check(
      this.native.IsDynamic(),
      'VertexBuffer:IsDynamic .emmylua/VertexBuffer.d.lua:50 #1',
      { kind: 'boolean' },
    )
  }
  /** Return VertexBuffer vertex count. */
  public GetVertexCount(): number {
    return SdkReturn.check(
      this.native.GetVertexCount(),
      'VertexBuffer:GetVertexCount .emmylua/VertexBuffer.d.lua:53 #1',
      { kind: 'integer' },
    )
  }
  /** Return VertexBuffer vertex size. */
  public GetVertexSize(): number {
    return SdkReturn.check(
      this.native.GetVertexSize(),
      'VertexBuffer:GetVertexSize .emmylua/VertexBuffer.d.lua:56 #1',
      { kind: 'integer' },
    )
  }
  /** Return VertexBuffer elements. */
  public GetElements(): ReadonlyArray<VertexElement> {
    return SdkReturn.check(
      this.native.GetElements(),
      'VertexBuffer:GetElements .emmylua/VertexBuffer.d.lua:59 #1',
      { kind: 'array', element: { kind: 'VertexElement', classes: ['VertexElement'] } },
    ).map((v) => VertexElement.wrap(v))
  }
  /**
   * Check for element on VertexBuffer.
   * @param options - index — unsigned char
   */
  public HasElement(semantic: number, ...options: [index?: number]): boolean {
    return SdkReturn.check(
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
    return SdkReturn.check(
      this.native.GetElementOffset(semantic, ...options),
      'VertexBuffer:GetElementOffset .emmylua/VertexBuffer.d.lua:75 #1',
      { kind: 'integer' },
    )
  }
  /** Return VertexBuffer element mask. */
  public GetElementMask(): number {
    return SdkReturn.check(
      this.native.GetElementMask(),
      'VertexBuffer:GetElementMask .emmylua/VertexBuffer.d.lua:84 #1',
      { kind: 'integer' },
    )
  }
  /** 创建使用默认参数的 VertexBuffer。 */
  public static construct(): VertexBuffer {
    return VertexBuffer.wrap(
      SdkReturn.check(
        Raw.VertexBuffer.new(),
        'VertexBuffer.new .emmylua/VertexBuffer.d.lua:14 #1',
        {
          kind: 'VertexBuffer',
          classes: ['VertexBuffer'],
        },
      ),
    )
  }
  /** Set VertexBuffer size by dimensions. */
  public SetSizeByDimensions(
    vertexCount: number,
    elementMask: number,
    ...options: [dynamic?: boolean]
  ): boolean {
    return SdkReturn.check(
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
    return SdkReturn.check(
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
    return SdkReturn.check(
      this.native.GetElementOffset(typeValue, semantic, ...options),
      'VertexBuffer:GetElementOffset .emmylua/VertexBuffer.d.lua:81 #1',
      { kind: 'integer' },
    )
  }

  /** 创建使用默认参数的 VertexBuffer。 */
  public static create(): VertexBuffer {
    return VertexBuffer.wrap(
      SdkReturn.check(Raw.VertexBuffer(), 'VertexBuffer .emmylua/VertexBuffer.d.lua:6 #1', {
        kind: 'VertexBuffer',
        classes: ['VertexBuffer'],
      }),
    )
  }
}

/**
 * Kawaii physics settings，用于配置骨骼物理模拟。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class KawaiiPhysicsSettings {
  declare private readonly __KawaiiPhysicsSettings: never
  /** @internal */
  public readonly native: Raw.KawaiiPhysicsSettings
  private constructor(value: Raw.KawaiiPhysicsSettings) {
    this.native = value
  }
  /** @internal */
  public static wrap(value: Raw.KawaiiPhysicsSettings): KawaiiPhysicsSettings {
    return new KawaiiPhysicsSettings(value)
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
  public static construct(): KawaiiPhysicsSettings {
    return KawaiiPhysicsSettings.wrap(
      SdkReturn.check(
        Raw.KawaiiPhysicsSettings.new(),
        'KawaiiPhysicsSettings.new .emmylua/KawaiiPhysics.d.lua:117 #1',
        { kind: 'KawaiiPhysicsSettings', classes: ['KawaiiPhysicsSettings'] },
      ),
    )
  }

  /** 创建使用默认参数的 KawaiiPhysicsSettings。 */
  public static create(): KawaiiPhysicsSettings {
    return KawaiiPhysicsSettings.wrap(
      SdkReturn.check(
        Raw.KawaiiPhysicsSettings(),
        'KawaiiPhysicsSettings .emmylua/KawaiiPhysics.d.lua:108 #1',
        { kind: 'KawaiiPhysicsSettings', classes: ['KawaiiPhysicsSettings'] },
      ),
    )
  }
}

/**
 * Kawaii physics root bone setting，用于配置动画和骨骼数据。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class KawaiiPhysicsRootBoneSetting {
  declare private readonly __KawaiiPhysicsRootBoneSetting: never
  /** @internal */
  public readonly native: Raw.KawaiiPhysicsRootBoneSetting
  private constructor(value: Raw.KawaiiPhysicsRootBoneSetting) {
    this.native = value
  }
  /** @internal */
  public static wrap(value: Raw.KawaiiPhysicsRootBoneSetting): KawaiiPhysicsRootBoneSetting {
    return new KawaiiPhysicsRootBoneSetting(value)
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
  public static construct(): KawaiiPhysicsRootBoneSetting {
    return KawaiiPhysicsRootBoneSetting.wrap(
      SdkReturn.check(
        Raw.KawaiiPhysicsRootBoneSetting.new(),
        'KawaiiPhysicsRootBoneSetting.new .emmylua/KawaiiPhysics.d.lua:128 #1',
        { kind: 'KawaiiPhysicsRootBoneSetting', classes: ['KawaiiPhysicsRootBoneSetting'] },
      ),
    )
  }

  /** 创建使用默认参数的 KawaiiPhysicsRootBoneSetting。 */
  public static create(): KawaiiPhysicsRootBoneSetting {
    return KawaiiPhysicsRootBoneSetting.wrap(
      SdkReturn.check(
        Raw.KawaiiPhysicsRootBoneSetting(),
        'KawaiiPhysicsRootBoneSetting .emmylua/KawaiiPhysics.d.lua:122 #1',
        { kind: 'KawaiiPhysicsRootBoneSetting', classes: ['KawaiiPhysicsRootBoneSetting'] },
      ),
    )
  }
}

/**
 * Kawaii physics spherical limit，继承自 KawaiiPhysicsCollisionLimitBase。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class KawaiiPhysicsSphericalLimit {
  declare private readonly __KawaiiPhysicsSphericalLimit: never
  /** 通过父类读取同一引擎对象的继承成员。 */
  public get base(): KawaiiPhysicsCollisionLimitBaseValue {
    return KawaiiPhysicsCollisionLimitBaseValue.wrap(this.native)
  }
  /** @internal */
  public readonly native: Raw.KawaiiPhysicsSphericalLimit
  private constructor(value: Raw.KawaiiPhysicsSphericalLimit) {
    this.native = value
  }
  /** @internal */
  public static wrap(value: Raw.KawaiiPhysicsSphericalLimit): KawaiiPhysicsSphericalLimit {
    return new KawaiiPhysicsSphericalLimit(value)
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
  public static construct(): KawaiiPhysicsSphericalLimit {
    return KawaiiPhysicsSphericalLimit.wrap(
      SdkReturn.check(
        Raw.KawaiiPhysicsSphericalLimit.new(),
        'KawaiiPhysicsSphericalLimit.new .emmylua/KawaiiPhysics.d.lua:145 #1',
        { kind: 'KawaiiPhysicsSphericalLimit', classes: ['KawaiiPhysicsSphericalLimit'] },
      ),
    )
  }

  /** 创建使用默认参数的 KawaiiPhysicsSphericalLimit。 */
  public static create(): KawaiiPhysicsSphericalLimit {
    return KawaiiPhysicsSphericalLimit.wrap(
      SdkReturn.check(
        Raw.KawaiiPhysicsSphericalLimit(),
        'KawaiiPhysicsSphericalLimit .emmylua/KawaiiPhysics.d.lua:140 #1',
        { kind: 'KawaiiPhysicsSphericalLimit', classes: ['KawaiiPhysicsSphericalLimit'] },
      ),
    )
  }
}

/**
 * Kawaii physics capsule limit，继承自 KawaiiPhysicsCollisionLimitBase。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class KawaiiPhysicsCapsuleLimit {
  declare private readonly __KawaiiPhysicsCapsuleLimit: never
  /** 通过父类读取同一引擎对象的继承成员。 */
  public get base(): KawaiiPhysicsCollisionLimitBaseValue {
    return KawaiiPhysicsCollisionLimitBaseValue.wrap(this.native)
  }
  /** @internal */
  public readonly native: Raw.KawaiiPhysicsCapsuleLimit
  private constructor(value: Raw.KawaiiPhysicsCapsuleLimit) {
    this.native = value
  }
  /** @internal */
  public static wrap(value: Raw.KawaiiPhysicsCapsuleLimit): KawaiiPhysicsCapsuleLimit {
    return new KawaiiPhysicsCapsuleLimit(value)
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
  public static construct(): KawaiiPhysicsCapsuleLimit {
    return KawaiiPhysicsCapsuleLimit.wrap(
      SdkReturn.check(
        Raw.KawaiiPhysicsCapsuleLimit.new(),
        'KawaiiPhysicsCapsuleLimit.new .emmylua/KawaiiPhysics.d.lua:155 #1',
        { kind: 'KawaiiPhysicsCapsuleLimit', classes: ['KawaiiPhysicsCapsuleLimit'] },
      ),
    )
  }

  /** 创建使用默认参数的 KawaiiPhysicsCapsuleLimit。 */
  public static create(): KawaiiPhysicsCapsuleLimit {
    return KawaiiPhysicsCapsuleLimit.wrap(
      SdkReturn.check(
        Raw.KawaiiPhysicsCapsuleLimit(),
        'KawaiiPhysicsCapsuleLimit .emmylua/KawaiiPhysics.d.lua:150 #1',
        { kind: 'KawaiiPhysicsCapsuleLimit', classes: ['KawaiiPhysicsCapsuleLimit'] },
      ),
    )
  }
}

/**
 * Kawaii physics box limit，继承自 KawaiiPhysicsCollisionLimitBase。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class KawaiiPhysicsBoxLimit {
  declare private readonly __KawaiiPhysicsBoxLimit: never
  /** 通过父类读取同一引擎对象的继承成员。 */
  public get base(): KawaiiPhysicsCollisionLimitBaseValue {
    return KawaiiPhysicsCollisionLimitBaseValue.wrap(this.native)
  }
  /** @internal */
  public readonly native: Raw.KawaiiPhysicsBoxLimit
  private constructor(value: Raw.KawaiiPhysicsBoxLimit) {
    this.native = value
  }
  /** @internal */
  public static wrap(value: Raw.KawaiiPhysicsBoxLimit): KawaiiPhysicsBoxLimit {
    return new KawaiiPhysicsBoxLimit(value)
  }
  /** Half size of the box along its local axes. Serialized as "Extent". */
  public get extent(): Vector3 {
    return Vector3.wrap(this.native.extent)
  }
  /** 创建使用默认参数的 KawaiiPhysicsBoxLimit。 */
  public static construct(): KawaiiPhysicsBoxLimit {
    return KawaiiPhysicsBoxLimit.wrap(
      SdkReturn.check(
        Raw.KawaiiPhysicsBoxLimit.new(),
        'KawaiiPhysicsBoxLimit.new .emmylua/KawaiiPhysics.d.lua:164 #1',
        { kind: 'KawaiiPhysicsBoxLimit', classes: ['KawaiiPhysicsBoxLimit'] },
      ),
    )
  }

  /** 创建使用默认参数的 KawaiiPhysicsBoxLimit。 */
  public static create(): KawaiiPhysicsBoxLimit {
    return KawaiiPhysicsBoxLimit.wrap(
      SdkReturn.check(
        Raw.KawaiiPhysicsBoxLimit(),
        'KawaiiPhysicsBoxLimit .emmylua/KawaiiPhysics.d.lua:160 #1',
        { kind: 'KawaiiPhysicsBoxLimit', classes: ['KawaiiPhysicsBoxLimit'] },
      ),
    )
  }
}

/**
 * Kawaii physics planar limit，继承自 KawaiiPhysicsCollisionLimitBase。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class KawaiiPhysicsPlanarLimit {
  declare private readonly __KawaiiPhysicsPlanarLimit: never
  /** 通过父类读取同一引擎对象的继承成员。 */
  public get base(): KawaiiPhysicsCollisionLimitBaseValue {
    return KawaiiPhysicsCollisionLimitBaseValue.wrap(this.native)
  }
  /** @internal */
  public readonly native: Raw.KawaiiPhysicsPlanarLimit
  private constructor(value: Raw.KawaiiPhysicsPlanarLimit) {
    this.native = value
  }
  /** @internal */
  public static wrap(value: Raw.KawaiiPhysicsPlanarLimit): KawaiiPhysicsPlanarLimit {
    return new KawaiiPhysicsPlanarLimit(value)
  }
  /** 创建使用默认参数的 KawaiiPhysicsPlanarLimit。 */
  public static construct(): KawaiiPhysicsPlanarLimit {
    return KawaiiPhysicsPlanarLimit.wrap(
      SdkReturn.check(
        Raw.KawaiiPhysicsPlanarLimit.new(),
        'KawaiiPhysicsPlanarLimit.new .emmylua/KawaiiPhysics.d.lua:172 #1',
        { kind: 'KawaiiPhysicsPlanarLimit', classes: ['KawaiiPhysicsPlanarLimit'] },
      ),
    )
  }

  /** 创建使用默认参数的 KawaiiPhysicsPlanarLimit。 */
  public static create(): KawaiiPhysicsPlanarLimit {
    return KawaiiPhysicsPlanarLimit.wrap(
      SdkReturn.check(
        Raw.KawaiiPhysicsPlanarLimit(),
        'KawaiiPhysicsPlanarLimit .emmylua/KawaiiPhysics.d.lua:169 #1',
        { kind: 'KawaiiPhysicsPlanarLimit', classes: ['KawaiiPhysicsPlanarLimit'] },
      ),
    )
  }
}

/**
 * Kawaii physics modify bone constraint，用于配置动画和骨骼数据。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class KawaiiPhysicsModifyBoneConstraint {
  declare private readonly __KawaiiPhysicsModifyBoneConstraint: never
  /** @internal */
  public readonly native: Raw.KawaiiPhysicsModifyBoneConstraint
  private constructor(value: Raw.KawaiiPhysicsModifyBoneConstraint) {
    this.native = value
  }
  /** @internal */
  public static wrap(
    value: Raw.KawaiiPhysicsModifyBoneConstraint,
  ): KawaiiPhysicsModifyBoneConstraint {
    return new KawaiiPhysicsModifyBoneConstraint(value)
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
  public static construct(): KawaiiPhysicsModifyBoneConstraint {
    return KawaiiPhysicsModifyBoneConstraint.wrap(
      SdkReturn.check(
        Raw.KawaiiPhysicsModifyBoneConstraint.new(),
        'KawaiiPhysicsModifyBoneConstraint.new .emmylua/KawaiiPhysics.d.lua:185 #1',
        {
          kind: 'KawaiiPhysicsModifyBoneConstraint',
          classes: ['KawaiiPhysicsModifyBoneConstraint'],
        },
      ),
    )
  }

  /** 创建使用默认参数的 KawaiiPhysicsModifyBoneConstraint。 */
  public static create(): KawaiiPhysicsModifyBoneConstraint {
    return KawaiiPhysicsModifyBoneConstraint.wrap(
      SdkReturn.check(
        Raw.KawaiiPhysicsModifyBoneConstraint(),
        'KawaiiPhysicsModifyBoneConstraint .emmylua/KawaiiPhysics.d.lua:177 #1',
        {
          kind: 'KawaiiPhysicsModifyBoneConstraint',
          classes: ['KawaiiPhysicsModifyBoneConstraint'],
        },
      ),
    )
  }
}

/**
 * Kawaii physics sync target root，用于配置骨骼物理模拟。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class KawaiiPhysicsSyncTargetRoot {
  declare private readonly __KawaiiPhysicsSyncTargetRoot: never
  /** @internal */
  public readonly native: Raw.KawaiiPhysicsSyncTargetRoot
  private constructor(value: Raw.KawaiiPhysicsSyncTargetRoot) {
    this.native = value
  }
  /** @internal */
  public static wrap(value: Raw.KawaiiPhysicsSyncTargetRoot): KawaiiPhysicsSyncTargetRoot {
    return new KawaiiPhysicsSyncTargetRoot(value)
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
    return FloatCurve.wrap(this.native.scaleCurveByBoneLengthRate)
  }
  /** 创建使用默认参数的 KawaiiPhysicsSyncTargetRoot。 */
  public static construct(): KawaiiPhysicsSyncTargetRoot {
    return KawaiiPhysicsSyncTargetRoot.wrap(
      SdkReturn.check(
        Raw.KawaiiPhysicsSyncTargetRoot.new(),
        'KawaiiPhysicsSyncTargetRoot.new .emmylua/KawaiiPhysics.d.lua:196 #1',
        { kind: 'KawaiiPhysicsSyncTargetRoot', classes: ['KawaiiPhysicsSyncTargetRoot'] },
      ),
    )
  }

  /** 创建使用默认参数的 KawaiiPhysicsSyncTargetRoot。 */
  public static create(): KawaiiPhysicsSyncTargetRoot {
    return KawaiiPhysicsSyncTargetRoot.wrap(
      SdkReturn.check(
        Raw.KawaiiPhysicsSyncTargetRoot(),
        'KawaiiPhysicsSyncTargetRoot .emmylua/KawaiiPhysics.d.lua:190 #1',
        { kind: 'KawaiiPhysicsSyncTargetRoot', classes: ['KawaiiPhysicsSyncTargetRoot'] },
      ),
    )
  }
}

/**
 * Kawaii physics sync bone，用于配置动画和骨骼数据。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class KawaiiPhysicsSyncBone {
  declare private readonly __KawaiiPhysicsSyncBone: never
  /** @internal */
  public readonly native: Raw.KawaiiPhysicsSyncBone
  private constructor(value: Raw.KawaiiPhysicsSyncBone) {
    this.native = value
  }
  /** @internal */
  public static wrap(value: Raw.KawaiiPhysicsSyncBone): KawaiiPhysicsSyncBone {
    return new KawaiiPhysicsSyncBone(value)
  }
  /** Serialized as "Bone". */
  public get bone(): string {
    return this.native.bone
  }
  /** Overall scale per axis, clamped to [0, 1] when applied to the component. Serialized as "Global Scale". */
  public get globalScale(): Vector3 {
    return Vector3.wrap(this.native.globalScale)
  }
  /** Scale by movement distance (X: distance, Y: scale); empty applies the full movement. Serialized as "Scale Curve By Delta Distance". */
  public get scaleCurveByDeltaDistance(): FloatCurve {
    return FloatCurve.wrap(this.native.scaleCurveByDeltaDistance)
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
    SdkReturn.check(
      result,
      'KawaiiPhysicsSyncBone:AddTargetRoot .emmylua/KawaiiPhysics.d.lua:219 #1',
      { kind: 'nil' },
    )
  }
  /** Clear KawaiiPhysicsSyncBone target roots. */
  public ClearTargetRoots(): void {
    const [result] = this.native.ClearTargetRoots()
    SdkReturn.check(
      result,
      'KawaiiPhysicsSyncBone:ClearTargetRoots .emmylua/KawaiiPhysics.d.lua:222 #1',
      { kind: 'nil' },
    )
  }
  /** Return KawaiiPhysicsSyncBone number of target roots. */
  public GetNumTargetRoots(): number {
    return SdkReturn.check(
      this.native.GetNumTargetRoots(),
      'KawaiiPhysicsSyncBone:GetNumTargetRoots .emmylua/KawaiiPhysics.d.lua:225 #1',
      { kind: 'integer' },
    )
  }
  /** Return KawaiiPhysicsSyncBone target root. */
  public GetTargetRoot(index: number): KawaiiPhysicsSyncTargetRoot {
    return KawaiiPhysicsSyncTargetRoot.wrap(
      SdkReturn.check(
        this.native.GetTargetRoot(index),
        'KawaiiPhysicsSyncBone:GetTargetRoot .emmylua/KawaiiPhysics.d.lua:229 #1',
        { kind: 'KawaiiPhysicsSyncTargetRoot', classes: ['KawaiiPhysicsSyncTargetRoot'] },
      ),
    )
  }
  /** Set KawaiiPhysicsSyncBone target root. */
  public SetTargetRoot(index: number, value: KawaiiPhysicsSyncTargetRoot): boolean {
    return SdkReturn.check(
      this.native.SetTargetRoot(index, value.native),
      'KawaiiPhysicsSyncBone:SetTargetRoot .emmylua/KawaiiPhysics.d.lua:234 #1',
      { kind: 'boolean' },
    )
  }
  /** 创建使用默认参数的 KawaiiPhysicsSyncBone。 */
  public static construct(): KawaiiPhysicsSyncBone {
    return KawaiiPhysicsSyncBone.wrap(
      SdkReturn.check(
        Raw.KawaiiPhysicsSyncBone.new(),
        'KawaiiPhysicsSyncBone.new .emmylua/KawaiiPhysics.d.lua:214 #1',
        { kind: 'KawaiiPhysicsSyncBone', classes: ['KawaiiPhysicsSyncBone'] },
      ),
    )
  }

  /** 创建使用默认参数的 KawaiiPhysicsSyncBone。 */
  public static create(): KawaiiPhysicsSyncBone {
    return KawaiiPhysicsSyncBone.wrap(
      SdkReturn.check(
        Raw.KawaiiPhysicsSyncBone(),
        'KawaiiPhysicsSyncBone .emmylua/KawaiiPhysics.d.lua:201 #1',
        { kind: 'KawaiiPhysicsSyncBone', classes: ['KawaiiPhysicsSyncBone'] },
      ),
    )
  }
}

/**
 * Color frame，用于访问引擎资源数据。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class ColorFrame {
  declare private readonly __ColorFrame: never
  /** @internal */
  public readonly native: Raw.ColorFrame
  private constructor(value: Raw.ColorFrame) {
    this.native = value
  }
  /** @internal */
  public static wrap(value: Raw.ColorFrame): ColorFrame {
    return new ColorFrame(value)
  }
  /** 绘制颜色。 */
  public get color(): Color {
    return Color.wrap(this.native.color)
  }
  /** 时间值。 */
  public get time(): number {
    return this.native.time
  }
  /** 在相邻采样点之间计算给定位置的插值。 */
  public Interpolate(next: ColorFrame, time: number): Color {
    return Color.wrap(
      SdkReturn.check(
        this.native.Interpolate(next.native, time),
        'ColorFrame:Interpolate .emmylua/ParticleEffect.d.lua:30 #1',
        { kind: 'Color', classes: ['Color'] },
      ),
    )
  }
  /** 用 color 创建 ColorFrame。 */
  public static construct(...args: [color: Color]): ColorFrame
  /** 用 color、time 创建 ColorFrame。 */
  public static construct(...args: [color: Color, time: number]): ColorFrame
  /** 创建使用默认参数的 ColorFrame。 */
  public static construct(...args: []): ColorFrame
  public static construct(...args: [color: Color] | [color: Color, time: number] | []): ColorFrame {
    switch (args.length) {
      case 0: {
        return ColorFrame.wrap(
          SdkReturn.check(
            Raw.ColorFrame.new(),
            'ColorFrame.new .emmylua/ParticleEffect.d.lua:25 #1',
            { kind: 'ColorFrame', classes: ['ColorFrame'] },
          ),
        )
      }
      case 1: {
        const [v0] = args
        return ColorFrame.wrap(
          SdkReturn.check(
            Raw.ColorFrame.new(v0.native),
            'ColorFrame.new .emmylua/ParticleEffect.d.lua:21 #1',
            { kind: 'ColorFrame', classes: ['ColorFrame'] },
          ),
        )
      }
      case 2: {
        const [v0, v1] = args
        return ColorFrame.wrap(
          SdkReturn.check(
            Raw.ColorFrame.new(v0.native, v1),
            'ColorFrame.new .emmylua/ParticleEffect.d.lua:23 #1',
            { kind: 'ColorFrame', classes: ['ColorFrame'] },
          ),
        )
      }
    }
  }

  /** 用 color 创建 ColorFrame。 */
  public static create(...args: [color: Color]): ColorFrame
  /** 用 color、time 创建 ColorFrame。 */
  public static create(...args: [color: Color, time: number]): ColorFrame
  /** 创建使用默认参数的 ColorFrame。 */
  public static create(...args: []): ColorFrame
  public static create(...values: [color: Color] | [color: Color, time: number] | []): ColorFrame {
    switch (values.length) {
      case 0: {
        return ColorFrame.wrap(
          SdkReturn.check(Raw.ColorFrame(), 'ColorFrame .emmylua/ParticleEffect.d.lua:16 #1', {
            kind: 'ColorFrame',
            classes: ['ColorFrame'],
          }),
        )
      }
      case 1: {
        const [arg0] = values
        return ColorFrame.wrap(
          SdkReturn.check(
            Raw.ColorFrame(arg0.native),
            'ColorFrame .emmylua/ParticleEffect.d.lua:14 #1',
            { kind: 'ColorFrame', classes: ['ColorFrame'] },
          ),
        )
      }
      case 2: {
        const [arg0, arg1] = values
        return ColorFrame.wrap(
          SdkReturn.check(
            Raw.ColorFrame(arg0.native, arg1),
            'ColorFrame .emmylua/ParticleEffect.d.lua:15 #1',
            { kind: 'ColorFrame', classes: ['ColorFrame'] },
          ),
        )
      }
    }
  }
}

/**
 * Texture frame，用于访问引擎资源数据。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class TextureFrame {
  declare private readonly __TextureFrame: never
  /** @internal */
  public readonly native: Raw.TextureFrame
  private constructor(value: Raw.TextureFrame) {
    this.native = value
  }
  /** @internal */
  public static wrap(value: Raw.TextureFrame): TextureFrame {
    return new TextureFrame(value)
  }
  /** The TextureFrame uv. */
  public get uv(): Rect {
    return Rect.wrap(this.native.uv)
  }
  /** 时间值。 */
  public get time(): number {
    return this.native.time
  }
  /** 创建使用默认参数的 TextureFrame。 */
  public static construct(): TextureFrame {
    return TextureFrame.wrap(
      SdkReturn.check(
        Raw.TextureFrame.new(),
        'TextureFrame.new .emmylua/ParticleEffect.d.lua:40 #1',
        { kind: 'TextureFrame', classes: ['TextureFrame'] },
      ),
    )
  }

  /** 创建使用默认参数的 TextureFrame。 */
  public static create(): TextureFrame {
    return TextureFrame.wrap(
      SdkReturn.check(Raw.TextureFrame(), 'TextureFrame .emmylua/ParticleEffect.d.lua:35 #1', {
        kind: 'TextureFrame',
        classes: ['TextureFrame'],
      }),
    )
  }
}

/**
 * Pass，继承自 RefCounted。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class Pass {
  declare private readonly __Pass: never
  /** 通过父类读取同一引擎对象的继承成员。 */
  public get base(): RefCounted {
    return RefCounted.wrap(this.native)
  }
  /** @internal */
  public readonly native: Raw.Pass
  private constructor(value: Raw.Pass) {
    this.native = value
  }
  /** @internal */
  public static wrap(value: Raw.Pass): Pass {
    return new Pass(value)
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
    SdkReturn.check(result, 'Pass:SetBlendMode .emmylua/Technique.d.lua:34 #1', { kind: 'nil' })
  }
  /** Set Pass cull mode. */
  public SetCullMode(mode: number): void {
    const [result] = this.native.SetCullMode(mode)
    SdkReturn.check(result, 'Pass:SetCullMode .emmylua/Technique.d.lua:38 #1', { kind: 'nil' })
  }
  /** Set Pass depth test mode. */
  public SetDepthTestMode(mode: number): void {
    const [result] = this.native.SetDepthTestMode(mode)
    SdkReturn.check(result, 'Pass:SetDepthTestMode .emmylua/Technique.d.lua:42 #1', { kind: 'nil' })
  }
  /** Set Pass lighting mode. */
  public SetLightingMode(mode: number): void {
    const [result] = this.native.SetLightingMode(mode)
    SdkReturn.check(result, 'Pass:SetLightingMode .emmylua/Technique.d.lua:46 #1', { kind: 'nil' })
  }
  /** Set Pass depth write. */
  public SetDepthWrite(enable: boolean): void {
    const [result] = this.native.SetDepthWrite(enable)
    SdkReturn.check(result, 'Pass:SetDepthWrite .emmylua/Technique.d.lua:50 #1', { kind: 'nil' })
  }
  /** Set Pass alpha to coverage. */
  public SetAlphaToCoverage(enable: boolean): void {
    const [result] = this.native.SetAlphaToCoverage(enable)
    SdkReturn.check(result, 'Pass:SetAlphaToCoverage .emmylua/Technique.d.lua:54 #1', {
      kind: 'nil',
    })
  }
  /** Set Pass is desktop. */
  public SetIsDesktop(enable: boolean): void {
    const [result] = this.native.SetIsDesktop(enable)
    SdkReturn.check(result, 'Pass:SetIsDesktop .emmylua/Technique.d.lua:58 #1', { kind: 'nil' })
  }
  /** Set Pass vertex shader. */
  public SetVertexShader(name: string): void {
    const [result] = this.native.SetVertexShader(name)
    SdkReturn.check(result, 'Pass:SetVertexShader .emmylua/Technique.d.lua:62 #1', { kind: 'nil' })
  }
  /** Set Pass pixel shader. */
  public SetPixelShader(name: string): void {
    const [result] = this.native.SetPixelShader(name)
    SdkReturn.check(result, 'Pass:SetPixelShader .emmylua/Technique.d.lua:66 #1', { kind: 'nil' })
  }
  /** Set Pass vertex shader defines. */
  public SetVertexShaderDefines(defines: string): void {
    const [result] = this.native.SetVertexShaderDefines(defines)
    SdkReturn.check(result, 'Pass:SetVertexShaderDefines .emmylua/Technique.d.lua:70 #1', {
      kind: 'nil',
    })
  }
  /** Set Pass pixel shader defines. */
  public SetPixelShaderDefines(defines: string): void {
    const [result] = this.native.SetPixelShaderDefines(defines)
    SdkReturn.check(result, 'Pass:SetPixelShaderDefines .emmylua/Technique.d.lua:74 #1', {
      kind: 'nil',
    })
  }
  /** Set Pass vertex shader define excludes. */
  public SetVertexShaderDefineExcludes(excludes: string): void {
    const [result] = this.native.SetVertexShaderDefineExcludes(excludes)
    SdkReturn.check(result, 'Pass:SetVertexShaderDefineExcludes .emmylua/Technique.d.lua:78 #1', {
      kind: 'nil',
    })
  }
  /** Set Pass pixel shader define excludes. */
  public SetPixelShaderDefineExcludes(excludes: string): void {
    const [result] = this.native.SetPixelShaderDefineExcludes(excludes)
    SdkReturn.check(result, 'Pass:SetPixelShaderDefineExcludes .emmylua/Technique.d.lua:82 #1', {
      kind: 'nil',
    })
  }
  /** Release Pass shaders. */
  public ReleaseShaders(): void {
    const [result] = this.native.ReleaseShaders()
    SdkReturn.check(result, 'Pass:ReleaseShaders .emmylua/Technique.d.lua:85 #1', { kind: 'nil' })
  }
  /** 返回当前对象的名称。 */
  public GetName(): string {
    return SdkReturn.check(this.native.GetName(), 'Pass:GetName .emmylua/Technique.d.lua:88 #1', {
      kind: 'string',
    })
  }
  /** Return Pass index. */
  public GetIndex(): number {
    return SdkReturn.check(this.native.GetIndex(), 'Pass:GetIndex .emmylua/Technique.d.lua:91 #1', {
      kind: 'integer',
    })
  }
  /** Return Pass cull mode. */
  public GetCullMode(): number {
    return SdkReturn.check(
      this.native.GetCullMode(),
      'Pass:GetCullMode .emmylua/Technique.d.lua:94 #1',
      { kind: 'integer' },
    )
  }
  /** Return Pass blend mode. */
  public GetBlendMode(): number {
    return SdkReturn.check(
      this.native.GetBlendMode(),
      'Pass:GetBlendMode .emmylua/Technique.d.lua:97 #1',
      { kind: 'integer' },
    )
  }
  /** Return Pass depth test mode. */
  public GetDepthTestMode(): number {
    return SdkReturn.check(
      this.native.GetDepthTestMode(),
      'Pass:GetDepthTestMode .emmylua/Technique.d.lua:100 #1',
      { kind: 'integer' },
    )
  }
  /** Return Pass lighting mode. */
  public GetLightingMode(): number {
    return SdkReturn.check(
      this.native.GetLightingMode(),
      'Pass:GetLightingMode .emmylua/Technique.d.lua:103 #1',
      { kind: 'integer' },
    )
  }
  /** Return Pass depth write. */
  public GetDepthWrite(): boolean {
    return SdkReturn.check(
      this.native.GetDepthWrite(),
      'Pass:GetDepthWrite .emmylua/Technique.d.lua:106 #1',
      { kind: 'boolean' },
    )
  }
  /** Return Pass alpha to coverage. */
  public GetAlphaToCoverage(): boolean {
    return SdkReturn.check(
      this.native.GetAlphaToCoverage(),
      'Pass:GetAlphaToCoverage .emmylua/Technique.d.lua:109 #1',
      { kind: 'boolean' },
    )
  }
  /** 判断是否使用桌面模式。 */
  public IsDesktop(): boolean {
    return SdkReturn.check(
      this.native.IsDesktop(),
      'Pass:IsDesktop .emmylua/Technique.d.lua:112 #1',
      { kind: 'boolean' },
    )
  }
  /** Return Pass vertex shader. */
  public GetVertexShader(): string {
    return SdkReturn.check(
      this.native.GetVertexShader(),
      'Pass:GetVertexShader .emmylua/Technique.d.lua:115 #1',
      { kind: 'string' },
    )
  }
  /** Return Pass pixel shader. */
  public GetPixelShader(): string {
    return SdkReturn.check(
      this.native.GetPixelShader(),
      'Pass:GetPixelShader .emmylua/Technique.d.lua:118 #1',
      { kind: 'string' },
    )
  }
  /** Return Pass vertex shader defines. */
  public GetVertexShaderDefines(): string {
    return SdkReturn.check(
      this.native.GetVertexShaderDefines(),
      'Pass:GetVertexShaderDefines .emmylua/Technique.d.lua:121 #1',
      { kind: 'string' },
    )
  }
  /** Return Pass pixel shader defines. */
  public GetPixelShaderDefines(): string {
    return SdkReturn.check(
      this.native.GetPixelShaderDefines(),
      'Pass:GetPixelShaderDefines .emmylua/Technique.d.lua:124 #1',
      { kind: 'string' },
    )
  }
  /** Return Pass vertex shader define excludes. */
  public GetVertexShaderDefineExcludes(): string {
    return SdkReturn.check(
      this.native.GetVertexShaderDefineExcludes(),
      'Pass:GetVertexShaderDefineExcludes .emmylua/Technique.d.lua:127 #1',
      { kind: 'string' },
    )
  }
  /** Return Pass pixel shader define excludes. */
  public GetPixelShaderDefineExcludes(): string {
    return SdkReturn.check(
      this.native.GetPixelShaderDefineExcludes(),
      'Pass:GetPixelShaderDefineExcludes .emmylua/Technique.d.lua:130 #1',
      { kind: 'string' },
    )
  }
}

/**
 * Tile map info2D，用于读取二维瓦片地图数据。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class TileMapInfo2D {
  declare private readonly __TileMapInfo2D: never
  /** @internal */
  public readonly native: Raw.TileMapInfo2D
  private constructor(value: Raw.TileMapInfo2D) {
    this.native = value
  }
  /** @internal */
  public static wrap(value: Raw.TileMapInfo2D): TileMapInfo2D {
    return new TileMapInfo2D(value)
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
    return SdkReturn.check(
      this.native.GetMapWidth(),
      'TileMapInfo2D:GetMapWidth .emmylua/TileMapDefs2D.d.lua:55 #1',
      { kind: 'number' },
    )
  }
  /** Return TileMapInfo2D map height. */
  public GetMapHeight(): number {
    return SdkReturn.check(
      this.native.GetMapHeight(),
      'TileMapInfo2D:GetMapHeight .emmylua/TileMapDefs2D.d.lua:58 #1',
      { kind: 'number' },
    )
  }
}

/**
 * Property set2D，用于访问引擎资源数据。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class PropertySet2D {
  declare private readonly __PropertySet2D: never
  /** @internal */
  public readonly native: Raw.PropertySet2D
  private constructor(value: Raw.PropertySet2D) {
    this.native = value
  }
  /** @internal */
  public static wrap(value: Raw.PropertySet2D): PropertySet2D {
    return new PropertySet2D(value)
  }
  /** Check for property on PropertySet2D. */
  public HasProperty(name: string): boolean {
    return SdkReturn.check(
      this.native.HasProperty(name),
      'PropertySet2D:HasProperty .emmylua/TileMapDefs2D.d.lua:66 #1',
      { kind: 'boolean' },
    )
  }
  /** Return PropertySet2D property. */
  public GetProperty(name: string): string {
    return SdkReturn.check(
      this.native.GetProperty(name),
      'PropertySet2D:GetProperty .emmylua/TileMapDefs2D.d.lua:70 #1',
      { kind: 'string' },
    )
  }
}

/**
 * Tile2D，用于读取二维瓦片地图数据。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class Tile2D {
  declare private readonly __Tile2D: never
  /** @internal */
  public readonly native: Raw.Tile2D
  private constructor(value: Raw.Tile2D) {
    this.native = value
  }
  /** @internal */
  public static wrap(value: Raw.Tile2D): Tile2D {
    return new Tile2D(value)
  }
  /** The Tile2D gid. */
  public get gid(): number {
    return this.native.gid
  }
  /** The Tile2D sprite. */
  public get sprite(): Sprite2D {
    return Sprite2D.wrap(this.native.sprite)
  }
  /** Return Tile2D gid. */
  public GetGid(): number {
    return SdkReturn.check(
      this.native.GetGid(),
      'Tile2D:GetGid .emmylua/TileMapDefs2D.d.lua:79 #1',
      { kind: 'integer' },
    )
  }
  /** Return Tile2D flip X. */
  public GetFlipX(): boolean {
    return SdkReturn.check(
      this.native.GetFlipX(),
      'Tile2D:GetFlipX .emmylua/TileMapDefs2D.d.lua:82 #1',
      { kind: 'boolean' },
    )
  }
  /** Return Tile2D flip Y. */
  public GetFlipY(): boolean {
    return SdkReturn.check(
      this.native.GetFlipY(),
      'Tile2D:GetFlipY .emmylua/TileMapDefs2D.d.lua:85 #1',
      { kind: 'boolean' },
    )
  }
  /** Return Tile2D swap XY. */
  public GetSwapXY(): boolean {
    return SdkReturn.check(
      this.native.GetSwapXY(),
      'Tile2D:GetSwapXY .emmylua/TileMapDefs2D.d.lua:88 #1',
      { kind: 'boolean' },
    )
  }
  /** Return Tile2D sprite. */
  public GetSprite(): Sprite2D {
    return Sprite2D.wrap(
      SdkReturn.check(
        this.native.GetSprite(),
        'Tile2D:GetSprite .emmylua/TileMapDefs2D.d.lua:91 #1',
        { kind: 'Sprite2D', classes: ['Sprite2D'] },
      ),
    )
  }
  /** Check for property on Tile2D. */
  public HasProperty(name: string): boolean {
    return SdkReturn.check(
      this.native.HasProperty(name),
      'Tile2D:HasProperty .emmylua/TileMapDefs2D.d.lua:95 #1',
      { kind: 'boolean' },
    )
  }
  /** Return Tile2D property. */
  public GetProperty(name: string): string {
    return SdkReturn.check(
      this.native.GetProperty(name),
      'Tile2D:GetProperty .emmylua/TileMapDefs2D.d.lua:99 #1',
      { kind: 'string' },
    )
  }
}

/**
 * Tile map object2D，用于读取二维瓦片地图数据。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class TileMapObject2D {
  declare private readonly __TileMapObject2D: never
  /** @internal */
  public readonly native: Raw.TileMapObject2D
  private constructor(value: Raw.TileMapObject2D) {
    this.native = value
  }
  /** @internal */
  public static wrap(value: Raw.TileMapObject2D): TileMapObject2D {
    return new TileMapObject2D(value)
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
    return Vector2.wrap(this.native.position)
  }
  /** 尺寸或大小。 */
  public get size(): Vector2 {
    return Vector2.wrap(this.native.size)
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
    return Sprite2D.wrap(this.native.tileSprite)
  }
  /** Return TileMapObject2D object type. */
  public GetObjectType(): number {
    return SdkReturn.check(
      this.native.GetObjectType(),
      'TileMapObject2D:GetObjectType .emmylua/TileMapDefs2D.d.lua:114 #1',
      { kind: 'integer' },
    )
  }
  /** 返回当前对象的名称。 */
  public GetName(): string {
    return SdkReturn.check(
      this.native.GetName(),
      'TileMapObject2D:GetName .emmylua/TileMapDefs2D.d.lua:117 #1',
      { kind: 'string' },
    )
  }
  /** 返回当前值的类型标识。 */
  public GetType(): string {
    return SdkReturn.check(
      this.native.GetType(),
      'TileMapObject2D:GetType .emmylua/TileMapDefs2D.d.lua:120 #1',
      { kind: 'string' },
    )
  }
  /** 返回当前对象的位置。 */
  public GetPosition(): Vector2 {
    return Vector2.wrap(
      SdkReturn.check(
        this.native.GetPosition(),
        'TileMapObject2D:GetPosition .emmylua/TileMapDefs2D.d.lua:123 #1',
        { kind: 'Vector2', classes: ['Vector2'] },
      ),
    )
  }
  /** 返回当前大小。 */
  public GetSize(): Vector2 {
    return Vector2.wrap(
      SdkReturn.check(
        this.native.GetSize(),
        'TileMapObject2D:GetSize .emmylua/TileMapDefs2D.d.lua:126 #1',
        { kind: 'Vector2', classes: ['Vector2'] },
      ),
    )
  }
  /** Return TileMapObject2D number of points. */
  public GetNumPoints(): number {
    return SdkReturn.check(
      this.native.GetNumPoints(),
      'TileMapObject2D:GetNumPoints .emmylua/TileMapDefs2D.d.lua:129 #1',
      { kind: 'integer' },
    )
  }
  /** Return TileMapObject2D point. */
  public GetPoint(index: number): Vector2 {
    return Vector2.wrap(
      SdkReturn.check(
        this.native.GetPoint(index),
        'TileMapObject2D:GetPoint .emmylua/TileMapDefs2D.d.lua:133 #1',
        { kind: 'Vector2', classes: ['Vector2'] },
      ),
    )
  }
  /** Return TileMapObject2D tile gid. */
  public GetTileGid(): number {
    return SdkReturn.check(
      this.native.GetTileGid(),
      'TileMapObject2D:GetTileGid .emmylua/TileMapDefs2D.d.lua:136 #1',
      { kind: 'integer' },
    )
  }
  /** Return TileMapObject2D tile flip X. */
  public GetTileFlipX(): boolean {
    return SdkReturn.check(
      this.native.GetTileFlipX(),
      'TileMapObject2D:GetTileFlipX .emmylua/TileMapDefs2D.d.lua:139 #1',
      { kind: 'boolean' },
    )
  }
  /** Return TileMapObject2D tile flip Y. */
  public GetTileFlipY(): boolean {
    return SdkReturn.check(
      this.native.GetTileFlipY(),
      'TileMapObject2D:GetTileFlipY .emmylua/TileMapDefs2D.d.lua:142 #1',
      { kind: 'boolean' },
    )
  }
  /** Return TileMapObject2D tile swap XY. */
  public GetTileSwapXY(): boolean {
    return SdkReturn.check(
      this.native.GetTileSwapXY(),
      'TileMapObject2D:GetTileSwapXY .emmylua/TileMapDefs2D.d.lua:145 #1',
      { kind: 'boolean' },
    )
  }
  /** Return TileMapObject2D tile sprite. */
  public GetTileSprite(): Sprite2D {
    return Sprite2D.wrap(
      SdkReturn.check(
        this.native.GetTileSprite(),
        'TileMapObject2D:GetTileSprite .emmylua/TileMapDefs2D.d.lua:148 #1',
        { kind: 'Sprite2D', classes: ['Sprite2D'] },
      ),
    )
  }
  /** Check for property on TileMapObject2D. */
  public HasProperty(name: string): boolean {
    return SdkReturn.check(
      this.native.HasProperty(name),
      'TileMapObject2D:HasProperty .emmylua/TileMapDefs2D.d.lua:152 #1',
      { kind: 'boolean' },
    )
  }
  /** Return TileMapObject2D property. */
  public GetProperty(name: string): string {
    return SdkReturn.check(
      this.native.GetProperty(name),
      'TileMapObject2D:GetProperty .emmylua/TileMapDefs2D.d.lua:156 #1',
      { kind: 'string' },
    )
  }
}

/**
 * 以类型和资源名标识一项资源。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class ResourceRef {
  declare private readonly __ResourceRef: never
  /** @internal */
  public readonly native: Raw.ResourceRef
  private constructor(value: Raw.ResourceRef) {
    this.native = value
  }
  /** @internal */
  public static wrap(value: Raw.ResourceRef): ResourceRef {
    return new ResourceRef(value)
  }
  /** 对象名称。 */
  public get name(): string {
    return this.native.name
  }
  /** 用 typeValue、name 创建 ResourceRef。 */
  public static construct(...args: [typeValue: string, name: string]): ResourceRef
  /** 从已有的 ResourceRef 创建副本。 */
  public static construct(...args: [rhs: ResourceRef]): ResourceRef
  /** 创建使用默认参数的 ResourceRef。 */
  public static construct(...args: []): ResourceRef
  public static construct(
    ...args: [typeValue: string, name: string] | [rhs: ResourceRef] | []
  ): ResourceRef {
    switch (args.length) {
      case 0: {
        return ResourceRef.wrap(
          SdkReturn.check(Raw.ResourceRef.new(), 'ResourceRef.new .emmylua/Variant.d.lua:90 #1', {
            kind: 'ResourceRef',
            classes: ['ResourceRef'],
          }),
        )
      }
      case 1: {
        const [v0] = args
        return ResourceRef.wrap(
          SdkReturn.check(
            Raw.ResourceRef.new(v0.native),
            'ResourceRef.new .emmylua/Variant.d.lua:88 #1',
            { kind: 'ResourceRef', classes: ['ResourceRef'] },
          ),
        )
      }
      case 2: {
        const [v0, v1] = args
        return ResourceRef.wrap(
          SdkReturn.check(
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
    return ResourceRef.wrap(
      SdkReturn.check(
        Raw.ResourceRef.new(type.native, name),
        'ResourceRef.new .emmylua/Variant.d.lua:84 #1',
        { kind: 'ResourceRef', classes: ['ResourceRef'] },
      ),
    )
  }
  /** The ResourceRef type. */
  public get type(): StringHash {
    const hash = this.native.type
    return typeof hash === 'string' ? StringHash.create(hash) : StringHash.wrap(hash)
  }
  /** For type on ResourceRef using type. */
  public static forType(type: string): ResourceRef {
    return ResourceRef.wrap(
      SdkReturn.check(Raw.ResourceRef.new(type), 'ResourceRef.new .emmylua/Variant.d.lua:82 #1', {
        kind: 'ResourceRef',
        classes: ['ResourceRef'],
      }),
    )
  }

  /** 创建使用默认参数的 ResourceRef。 */
  public static create(): ResourceRef {
    return ResourceRef.wrap(
      SdkReturn.check(Raw.ResourceRef(), 'ResourceRef .emmylua/Variant.d.lua:76 #1', {
        kind: 'ResourceRef',
        classes: ['ResourceRef'],
      }),
    )
  }
  /**
   * Resource ref for type using type.
   * @need implementation: impl-sdk-option-boundary
   * @need implementation: impl-sdk-return-contract
   */
  public static fromType(type: string): ResourceRef {
    return ResourceRef.wrap(
      SdkReturn.check(Raw.ResourceRef(type), 'ResourceRef .emmylua/Variant.d.lua:72 #1', {
        kind: 'ResourceRef',
        classes: ['ResourceRef'],
      }),
    )
  }
  /**
   * Named resource ref using type, name.
   * @need implementation: impl-sdk-option-boundary
   * @need implementation: impl-sdk-return-contract
   */
  public static fromName(type: string, name: string): ResourceRef {
    return ResourceRef.wrap(
      SdkReturn.check(Raw.ResourceRef(type, name), 'ResourceRef .emmylua/Variant.d.lua:74 #1', {
        kind: 'ResourceRef',
        classes: ['ResourceRef'],
      }),
    )
  }
  /** Named resource ref by hash using type, name. */
  public static fromNameHash(type: StringHash, name: string): ResourceRef {
    return ResourceRef.wrap(
      SdkReturn.check(
        Raw.ResourceRef(type.native, name),
        'ResourceRef .emmylua/Variant.d.lua:73 #1',
        {
          kind: 'ResourceRef',
          classes: ['ResourceRef'],
        },
      ),
    )
  }
  /**
   * Copy resource ref.
   * @need implementation: impl-sdk-option-boundary
   * @need implementation: impl-sdk-return-contract
   */
  public static copy(other: ResourceRef): ResourceRef {
    return ResourceRef.wrap(
      SdkReturn.check(Raw.ResourceRef(other.native), 'ResourceRef .emmylua/Variant.d.lua:75 #1', {
        kind: 'ResourceRef',
        classes: ['ResourceRef'],
      }),
    )
  }
}

/**
 * 由资源类型和一组资源名称组成的引用列表。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class ResourceRefList {
  declare private readonly __ResourceRefList: never
  /** @internal */
  public readonly native: Raw.ResourceRefList
  private constructor(value: Raw.ResourceRefList) {
    this.native = value
  }
  /** @internal */
  public static wrap(value: Raw.ResourceRefList): ResourceRefList {
    return new ResourceRefList(value)
  }
  /** 创建使用默认参数的 ResourceRefList。 */
  public static construct(): ResourceRefList {
    return ResourceRefList.wrap(
      SdkReturn.check(
        Raw.ResourceRefList.new(),
        'ResourceRefList.new .emmylua/Variant.d.lua:103 #1',
        { kind: 'ResourceRefList', classes: ['ResourceRefList'] },
      ),
    )
  }
  /** The ResourceRefList type. */
  public get type(): StringHash {
    const hash = this.native.type
    return typeof hash === 'string' ? StringHash.create(hash) : StringHash.wrap(hash)
  }
  /** For type on ResourceRefList using type. */
  public static forType(type: string): ResourceRefList {
    return ResourceRefList.wrap(
      SdkReturn.check(
        Raw.ResourceRefList.new(type),
        'ResourceRefList.new .emmylua/Variant.d.lua:101 #1',
        { kind: 'ResourceRefList', classes: ['ResourceRefList'] },
      ),
    )
  }

  /** 创建使用默认参数的 ResourceRefList。 */
  public static create(): ResourceRefList {
    return ResourceRefList.wrap(
      SdkReturn.check(Raw.ResourceRefList(), 'ResourceRefList .emmylua/Variant.d.lua:96 #1', {
        kind: 'ResourceRefList',
        classes: ['ResourceRefList'],
      }),
    )
  }
  /**
   * Resource ref list for type using type.
   * @need implementation: impl-sdk-option-boundary
   * @need implementation: impl-sdk-return-contract
   */
  public static fromType(type: string): ResourceRefList {
    return ResourceRefList.wrap(
      SdkReturn.check(Raw.ResourceRefList(type), 'ResourceRefList .emmylua/Variant.d.lua:95 #1', {
        kind: 'ResourceRefList',
        classes: ['ResourceRefList'],
      }),
    )
  }
}

/**
 * 封装一个带引擎类型标识的值，按实际类型选用读取方法。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class Variant {
  declare private readonly __Variant: never
  /** @internal */
  public readonly native: Raw.Variant
  private constructor(value: Raw.Variant) {
    this.native = value
  }
  /** @internal */
  public static wrap(value: Raw.Variant): Variant {
    return new Variant(value)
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
    SdkReturn.check(result, 'Variant:_Setup .emmylua/Variant.d.lua:154 #1', {
      kind: 'nil',
    })
  }
  /** 清空当前内容。 */
  public Clear(): void {
    const [result] = this.native.Clear()
    SdkReturn.check(result, 'Variant:Clear .emmylua/Variant.d.lua:157 #1', {
      kind: 'nil',
    })
  }
  /** Return Variant int. */
  public GetInt(): number {
    return SdkReturn.check(this.native.GetInt(), 'Variant:GetInt .emmylua/Variant.d.lua:168 #1', {
      kind: 'integer',
    })
  }
  /** Return Variant U int. */
  public GetUInt(): number {
    return SdkReturn.check(this.native.GetUInt(), 'Variant:GetUInt .emmylua/Variant.d.lua:171 #1', {
      kind: 'integer',
    })
  }
  /** Return Variant int64. */
  public GetInt64(): number {
    return SdkReturn.check(
      this.native.GetInt64(),
      'Variant:GetInt64 .emmylua/Variant.d.lua:174 #1',
      { kind: 'integer' },
    )
  }
  /** Return Variant U int64. */
  public GetUInt64(): number {
    return SdkReturn.check(
      this.native.GetUInt64(),
      'Variant:GetUInt64 .emmylua/Variant.d.lua:177 #1',
      { kind: 'integer' },
    )
  }
  /** Return Variant bool. */
  public GetBool(): boolean {
    return SdkReturn.check(this.native.GetBool(), 'Variant:GetBool .emmylua/Variant.d.lua:183 #1', {
      kind: 'boolean',
    })
  }
  /** Return Variant float. */
  public GetFloat(): number {
    return SdkReturn.check(
      this.native.GetFloat(),
      'Variant:GetFloat .emmylua/Variant.d.lua:186 #1',
      { kind: 'number' },
    )
  }
  /** Return Variant double. */
  public GetDouble(): number {
    return SdkReturn.check(
      this.native.GetDouble(),
      'Variant:GetDouble .emmylua/Variant.d.lua:189 #1',
      { kind: 'number' },
    )
  }
  /** Return Variant vector2. */
  public GetVector2(): Vector2 {
    return Vector2.wrap(
      SdkReturn.check(
        this.native.GetVector2(),
        'Variant:GetVector2 .emmylua/Variant.d.lua:192 #1',
        {
          kind: 'Vector2',
          classes: ['Vector2'],
        },
      ),
    )
  }
  /** Return Variant vector3. */
  public GetVector3(): Vector3 {
    return Vector3.wrap(
      SdkReturn.check(
        this.native.GetVector3(),
        'Variant:GetVector3 .emmylua/Variant.d.lua:195 #1',
        {
          kind: 'Vector3',
          classes: ['Vector3'],
        },
      ),
    )
  }
  /** Return Variant vector4. */
  public GetVector4(): Vector4 {
    return Vector4.wrap(
      SdkReturn.check(
        this.native.GetVector4(),
        'Variant:GetVector4 .emmylua/Variant.d.lua:198 #1',
        {
          kind: 'Vector4',
          classes: ['Vector4'],
        },
      ),
    )
  }
  /** Return Variant quaternion. */
  public GetQuaternion(): Quaternion {
    return Quaternion.wrap(
      SdkReturn.check(
        this.native.GetQuaternion(),
        'Variant:GetQuaternion .emmylua/Variant.d.lua:201 #1',
        { kind: 'Quaternion', classes: ['Quaternion'] },
      ),
    )
  }
  /** 返回当前使用的颜色。 */
  public GetColor(): Color {
    return Color.wrap(
      SdkReturn.check(this.native.GetColor(), 'Variant:GetColor .emmylua/Variant.d.lua:204 #1', {
        kind: 'Color',
        classes: ['Color'],
      }),
    )
  }
  /** Return Variant string. */
  public GetString(): string {
    return SdkReturn.check(
      this.native.GetString(),
      'Variant:GetString .emmylua/Variant.d.lua:207 #1',
      { kind: 'string' },
    )
  }
  /** Return Variant raw buffer. */
  public GetRawBuffer(): ReadonlyArray<number> {
    return SdkReturn.check(
      this.native.GetRawBuffer(),
      'Variant:GetRawBuffer .emmylua/Variant.d.lua:210 #1',
      { kind: 'array', element: { kind: 'number' } },
    )
  }
  /** Return Variant buffer. */
  public GetBuffer(): VectorBuffer {
    return VectorBuffer.wrap(
      SdkReturn.check(this.native.GetBuffer(), 'Variant:GetBuffer .emmylua/Variant.d.lua:213 #1', {
        kind: 'VectorBuffer',
        classes: ['VectorBuffer'],
      }),
    )
  }
  /** Return Variant resource ref. */
  public GetResourceRef(): ResourceRef {
    return ResourceRef.wrap(
      SdkReturn.check(
        this.native.GetResourceRef(),
        'Variant:GetResourceRef .emmylua/Variant.d.lua:220 #1',
        { kind: 'ResourceRef', classes: ['ResourceRef'] },
      ),
    )
  }
  /** Return Variant resource ref list. */
  public GetResourceRefList(): ResourceRefList {
    return ResourceRefList.wrap(
      SdkReturn.check(
        this.native.GetResourceRefList(),
        'Variant:GetResourceRefList .emmylua/Variant.d.lua:223 #1',
        { kind: 'ResourceRefList', classes: ['ResourceRefList'] },
      ),
    )
  }
  /** Return Variant variant vector. */
  public GetVariantVector(): ReadonlyArray<Variant> {
    return SdkReturn.check(
      this.native.GetVariantVector(),
      'Variant:GetVariantVector .emmylua/Variant.d.lua:226 #1',
      { kind: 'array', element: { kind: 'Variant', classes: ['Variant'] } },
    ).map((v) => Variant.wrap(v))
  }
  /** Return Variant variant map. */
  public GetVariantMap(): Option<VariantMap> {
    return Option.fromUndefined(
      SdkReturn.check(
        this.native.GetVariantMap(),
        'Variant:GetVariantMap .emmylua/Variant.manual.d.lua:93 #1',
        {
          kind: 'union',
          alternatives: [{ kind: 'VariantMap', classes: ['VariantMap'] }, { kind: 'nil' }],
        },
      ),
    ).map((value) => VariantMap.wrap(value))
  }
  /** Return Variant string vector. */
  public GetStringVector(): ReadonlyArray<string> {
    return SdkReturn.check(
      this.native.GetStringVector(),
      'Variant:GetStringVector .emmylua/Variant.d.lua:232 #1',
      { kind: 'array', element: { kind: 'string' } },
    )
  }
  /** Return Variant rect. */
  public GetRect(): Rect {
    return Rect.wrap(
      SdkReturn.check(this.native.GetRect(), 'Variant:GetRect .emmylua/Variant.d.lua:235 #1', {
        kind: 'Rect',
        classes: ['Rect'],
      }),
    )
  }
  /** Return Variant integer rect. */
  public GetIntRect(): IntRect {
    return IntRect.wrap(
      SdkReturn.check(
        this.native.GetIntRect(),
        'Variant:GetIntRect .emmylua/Variant.d.lua:238 #1',
        {
          kind: 'IntRect',
          classes: ['IntRect'],
        },
      ),
    )
  }
  /** Return Variant integer vector2. */
  public GetIntVector2(): IntVector2 {
    return IntVector2.wrap(
      SdkReturn.check(
        this.native.GetIntVector2(),
        'Variant:GetIntVector2 .emmylua/Variant.d.lua:241 #1',
        { kind: 'IntVector2', classes: ['IntVector2'] },
      ),
    )
  }
  /** Return Variant integer vector3. */
  public GetIntVector3(): IntVector3 {
    return IntVector3.wrap(
      SdkReturn.check(
        this.native.GetIntVector3(),
        'Variant:GetIntVector3 .emmylua/Variant.d.lua:244 #1',
        { kind: 'IntVector3', classes: ['IntVector3'] },
      ),
    )
  }
  /** Return Variant matrix3. */
  public GetMatrix3(): Matrix3 {
    return Matrix3.wrap(
      SdkReturn.check(
        this.native.GetMatrix3(),
        'Variant:GetMatrix3 .emmylua/Variant.d.lua:247 #1',
        {
          kind: 'Matrix3',
          classes: ['Matrix3'],
        },
      ),
    )
  }
  /** Return Variant matrix3x4. */
  public GetMatrix3x4(): Matrix3x4 {
    return Matrix3x4.wrap(
      SdkReturn.check(
        this.native.GetMatrix3x4(),
        'Variant:GetMatrix3x4 .emmylua/Variant.d.lua:250 #1',
        { kind: 'Matrix3x4', classes: ['Matrix3x4'] },
      ),
    )
  }
  /** Return Variant matrix4. */
  public GetMatrix4(): Matrix4 {
    return Matrix4.wrap(
      SdkReturn.check(
        this.native.GetMatrix4(),
        'Variant:GetMatrix4 .emmylua/Variant.d.lua:253 #1',
        {
          kind: 'Matrix4',
          classes: ['Matrix4'],
        },
      ),
    )
  }
  /** 返回当前值的类型标识。 */
  public GetType(): number {
    return SdkReturn.check(this.native.GetType(), 'Variant:GetType .emmylua/Variant.d.lua:256 #1', {
      kind: 'integer',
    })
  }
  /** 返回引擎注册的类型名称。 */
  public GetTypeName(): string {
    return SdkReturn.check(
      this.native.GetTypeName(),
      'Variant:GetTypeName .emmylua/Variant.d.lua:259 #1',
      { kind: 'string' },
    )
  }
  /** 返回当前值的字符串表示。 */
  public ToString(): string {
    return SdkReturn.check(
      this.native.ToString(),
      'Variant:ToString .emmylua/Variant.d.lua:262 #1',
      { kind: 'string' },
    )
  }
  /** 判断是否为零。 */
  public IsZero(): boolean {
    return SdkReturn.check(this.native.IsZero(), 'Variant:IsZero .emmylua/Variant.d.lua:265 #1', {
      kind: 'boolean',
    })
  }
  /** 判断当前是否为空。 */
  public IsEmpty(): boolean {
    return SdkReturn.check(this.native.IsEmpty(), 'Variant:IsEmpty .emmylua/Variant.d.lua:268 #1', {
      kind: 'boolean',
    })
  }
  /** 用 value 创建 Variant。 */
  public static construct(...args: [value: boolean]): Variant
  /** 用 value 创建 Variant。 */
  public static construct(...args: [value: number]): Variant
  /** 用 value 创建 Variant。 */
  public static construct(...args: [value: string]): Variant
  /** 用 value 创建 Variant。 */
  public static construct(...args: [value: Vector2]): Variant
  /** 用 value 创建 Variant。 */
  public static construct(...args: [value: Vector3]): Variant
  /** 用 value 创建 Variant。 */
  public static construct(...args: [value: Vector4]): Variant
  /** 用 value 创建 Variant。 */
  public static construct(...args: [value: Quaternion]): Variant
  /** 用 value 创建 Variant。 */
  public static construct(...args: [value: Color]): Variant
  /** 用 value 创建 Variant。 */
  public static construct(...args: [value: IntRect]): Variant
  /** 用 value 创建 Variant。 */
  public static construct(...args: [value: IntVector2]): Variant
  /** 用 value 创建 Variant。 */
  public static construct(...args: [value: IntVector3]): Variant
  /** 用 typeValue、value 创建 Variant。 */
  public static construct(...args: [typeValue: string, value: string]): Variant
  /** 用 typeValue、value 创建 Variant。 */
  public static construct(...args: [typeValue: number, value: string]): Variant
  /** 创建尚未存入值的 Variant。 */
  public static construct(...args: []): Variant
  public static construct(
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
        return Variant.wrap(
          SdkReturn.check(Raw.Variant.new(), 'Variant.new .emmylua/Variant.d.lua:150 #1', {
            kind: 'Variant',
            classes: ['Variant'],
          }),
        )
      }
      case 1:
        return Variant.fromValue(args[0])

      case 2: {
        const [v0, v1] = args
        if (typeof v0 === 'string')
          return Variant.wrap(
            SdkReturn.check(Raw.Variant.new(v0, v1), 'Variant.new .emmylua/Variant.d.lua:146 #1', {
              kind: 'Variant',
              classes: ['Variant'],
            }),
          )
        return Variant.wrap(
          SdkReturn.check(Raw.Variant.new(v0, v1), 'Variant.new .emmylua/Variant.d.lua:148 #1', {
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
      return Variant.wrap(
        SdkReturn.check(Raw.Variant.new(v0), 'Variant.new .emmylua/Variant.d.lua:132 #1', {
          kind: 'Variant',
          classes: ['Variant'],
        }),
      )
    if (typeof v0 === 'number')
      return Variant.wrap(
        SdkReturn.check(Raw.Variant.new(v0), 'Variant.new .emmylua/Variant.d.lua:133 #1', {
          kind: 'Variant',
          classes: ['Variant'],
        }),
      )
    if (typeof v0 === 'string')
      return Variant.wrap(
        SdkReturn.check(Raw.Variant.new(v0), 'Variant.new .emmylua/Variant.d.lua:134 #1', {
          kind: 'Variant',
          classes: ['Variant'],
        }),
      )
    if (v0 instanceof Vector2)
      return Variant.wrap(
        SdkReturn.check(Raw.Variant.new(v0.native), 'Variant.new .emmylua/Variant.d.lua:135 #1', {
          kind: 'Variant',
          classes: ['Variant'],
        }),
      )
    if (v0 instanceof Vector3)
      return Variant.wrap(
        SdkReturn.check(Raw.Variant.new(v0.native), 'Variant.new .emmylua/Variant.d.lua:136 #1', {
          kind: 'Variant',
          classes: ['Variant'],
        }),
      )
    if (v0 instanceof Vector4)
      return Variant.wrap(
        SdkReturn.check(Raw.Variant.new(v0.native), 'Variant.new .emmylua/Variant.d.lua:137 #1', {
          kind: 'Variant',
          classes: ['Variant'],
        }),
      )
    if (v0 instanceof Quaternion)
      return Variant.wrap(
        SdkReturn.check(Raw.Variant.new(v0.native), 'Variant.new .emmylua/Variant.d.lua:138 #1', {
          kind: 'Variant',
          classes: ['Variant'],
        }),
      )
    if (v0 instanceof Color)
      return Variant.wrap(
        SdkReturn.check(Raw.Variant.new(v0.native), 'Variant.new .emmylua/Variant.d.lua:139 #1', {
          kind: 'Variant',
          classes: ['Variant'],
        }),
      )
    if (v0 instanceof IntRect)
      return Variant.wrap(
        SdkReturn.check(Raw.Variant.new(v0.native), 'Variant.new .emmylua/Variant.d.lua:140 #1', {
          kind: 'Variant',
          classes: ['Variant'],
        }),
      )
    if (v0 instanceof IntVector2)
      return Variant.wrap(
        SdkReturn.check(Raw.Variant.new(v0.native), 'Variant.new .emmylua/Variant.d.lua:141 #1', {
          kind: 'Variant',
          classes: ['Variant'],
        }),
      )
    return Variant.wrap(
      SdkReturn.check(Raw.Variant.new(v0.native), 'Variant.new .emmylua/Variant.d.lua:142 #1', {
        kind: 'Variant',
        classes: ['Variant'],
      }),
    )
  }
  /** 设置Variant 的数据。 */
  public Set(rhs: Variant): void {
    const [result] = this.native.Set(rhs.native)
    SdkReturn.check(result, 'Variant:Set .emmylua/Variant.d.lua:161 #1', {
      kind: 'nil',
    })
  }

  /** Return Variant string hash. */
  public GetStringHash(): StringHash {
    const hash = SdkReturn.check(
      this.native.GetStringHash(),
      'Variant:GetStringHash .emmylua/Variant.d.lua:180 #1',
      {
        kind: 'union',
        alternatives: [{ kind: 'StringHash', classes: ['StringHash'] }, { kind: 'string' }],
      },
    )
    return typeof hash === 'string' ? StringHash.create(hash) : StringHash.wrap(hash)
  }

  /** 用 value 创建 Variant。 */
  public static create(...args: [value: boolean]): Variant
  /** 用 value 创建 Variant。 */
  public static create(...args: [value: number]): Variant
  /** 用 value 创建 Variant。 */
  public static create(...args: [value: string]): Variant
  /** 用 value 创建 Variant。 */
  public static create(...args: [value: Vector2]): Variant
  /** 用 value 创建 Variant。 */
  public static create(...args: [value: Vector3]): Variant
  /** 用 value 创建 Variant。 */
  public static create(...args: [value: Vector4]): Variant
  /** 用 value 创建 Variant。 */
  public static create(...args: [value: Quaternion]): Variant
  /** 用 value 创建 Variant。 */
  public static create(...args: [value: Color]): Variant
  /** 用 value 创建 Variant。 */
  public static create(...args: [value: IntRect]): Variant
  /** 用 value 创建 Variant。 */
  public static create(...args: [value: IntVector2]): Variant
  /** 用 value 创建 Variant。 */
  public static create(...args: [value: IntVector3]): Variant
  /** 创建尚未存入值的 Variant。 */
  public static create(...args: []): Variant
  /** 用 type、value 创建 Variant。 */
  public static create(...args: [type: string, value: string]): Variant
  /** 用 type、value 创建 Variant。 */
  public static create(...args: [type: number, value: string]): Variant
  public static create(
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
      return Variant.wrap(
        SdkReturn.check(Raw.Variant(), 'Variant .emmylua/Variant.d.lua:123 #1', {
          kind: 'Variant',
          classes: ['Variant'],
        }),
      )
    if (args.length === 2) {
      const [type, value] = args
      if (typeof type === 'number')
        return Variant.wrap(
          SdkReturn.check(Raw.Variant(type, value), 'Variant .emmylua/Variant.d.lua:122 #1', {
            kind: 'Variant',
            classes: ['Variant'],
          }),
        )
      return Variant.wrap(
        SdkReturn.check(Raw.Variant(type, value), 'Variant .emmylua/Variant.d.lua:121 #1', {
          kind: 'Variant',
          classes: ['Variant'],
        }),
      )
    }
    const value = args[0]
    if (typeof value === 'boolean')
      return Variant.wrap(
        SdkReturn.check(Raw.Variant(value), 'Variant .emmylua/Variant.d.lua:108 #1', {
          kind: 'Variant',
          classes: ['Variant'],
        }),
      )
    if (typeof value === 'number')
      return Variant.wrap(
        SdkReturn.check(Raw.Variant(value), 'Variant .emmylua/Variant.d.lua:109 #1', {
          kind: 'Variant',
          classes: ['Variant'],
        }),
      )
    if (typeof value === 'string')
      return Variant.wrap(
        SdkReturn.check(Raw.Variant(value), 'Variant .emmylua/Variant.d.lua:110 #1', {
          kind: 'Variant',
          classes: ['Variant'],
        }),
      )
    if (value instanceof Vector2)
      return Variant.wrap(
        SdkReturn.check(Raw.Variant(value.native), 'Variant .emmylua/Variant.d.lua:111 #1', {
          kind: 'Variant',
          classes: ['Variant'],
        }),
      )
    if (value instanceof Vector3)
      return Variant.wrap(
        SdkReturn.check(Raw.Variant(value.native), 'Variant .emmylua/Variant.d.lua:112 #1', {
          kind: 'Variant',
          classes: ['Variant'],
        }),
      )
    if (value instanceof Vector4)
      return Variant.wrap(
        SdkReturn.check(Raw.Variant(value.native), 'Variant .emmylua/Variant.d.lua:113 #1', {
          kind: 'Variant',
          classes: ['Variant'],
        }),
      )
    if (value instanceof Quaternion)
      return Variant.wrap(
        SdkReturn.check(Raw.Variant(value.native), 'Variant .emmylua/Variant.d.lua:114 #1', {
          kind: 'Variant',
          classes: ['Variant'],
        }),
      )
    if (value instanceof Color)
      return Variant.wrap(
        SdkReturn.check(Raw.Variant(value.native), 'Variant .emmylua/Variant.d.lua:115 #1', {
          kind: 'Variant',
          classes: ['Variant'],
        }),
      )
    if (value instanceof IntRect)
      return Variant.wrap(
        SdkReturn.check(Raw.Variant(value.native), 'Variant .emmylua/Variant.d.lua:116 #1', {
          kind: 'Variant',
          classes: ['Variant'],
        }),
      )
    if (value instanceof IntVector2)
      return Variant.wrap(
        SdkReturn.check(Raw.Variant(value.native), 'Variant .emmylua/Variant.d.lua:117 #1', {
          kind: 'Variant',
          classes: ['Variant'],
        }),
      )
    return Variant.wrap(
      SdkReturn.check(Raw.Variant(value.native), 'Variant .emmylua/Variant.d.lua:118 #1', {
        kind: 'Variant',
        classes: ['Variant'],
      }),
    )
  }
}

/**
 * 以名称为键保存 Variant 值，常用于传递事件参数。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class VariantMap {
  declare private readonly __VariantMap: never
  /** @internal */
  public readonly native: Raw.VariantMap
  private constructor(value: Raw.VariantMap) {
    this.native = value
  }
  /** @internal */
  public static wrap(value: Raw.VariantMap): VariantMap {
    return new VariantMap(value)
  }
  /** Setup on VariantMap using typeValue. */
  public _Setup(typeValue: string): void {
    const [result] = this.native._Setup(typeValue)
    SdkReturn.check(result, 'VariantMap:_Setup .emmylua/Variant.d.lua:280 #1', { kind: 'nil' })
  }
  /** Get an integer value from the VariantMap by key */
  public GetInt(key: string): number {
    return SdkReturn.check(
      this.native.GetInt(key),
      'VariantMap:GetInt .emmylua/Variant.manual.d.lua:112 #1',
      { kind: 'integer' },
    )
  }
  /** Get a string value from the VariantMap by key */
  public GetString(key: string): string {
    return SdkReturn.check(
      this.native.GetString(key),
      'VariantMap:GetString .emmylua/Variant.manual.d.lua:117 #1',
      { kind: 'string' },
    )
  }
  /** Get a boolean value from the VariantMap by key */
  public GetBool(key: string): boolean {
    return SdkReturn.check(
      this.native.GetBool(key),
      'VariantMap:GetBool .emmylua/Variant.manual.d.lua:122 #1',
      { kind: 'boolean' },
    )
  }
  /** Get a float value from the VariantMap by key */
  public GetFloat(key: string): number {
    return SdkReturn.check(
      this.native.GetFloat(key),
      'VariantMap:GetFloat .emmylua/Variant.manual.d.lua:127 #1',
      { kind: 'number' },
    )
  }
  /** Get a Vector2 value from the VariantMap by key */
  public GetVector2(key: string): Vector2 {
    return Vector2.wrap(
      SdkReturn.check(
        this.native.GetVector2(key),
        'VariantMap:GetVector2 .emmylua/Variant.manual.d.lua:132 #1',
        { kind: 'Vector2', classes: ['Vector2'] },
      ),
    )
  }
  /** Get a Vector3 value from the VariantMap by key */
  public GetVector3(key: string): Vector3 {
    return Vector3.wrap(
      SdkReturn.check(
        this.native.GetVector3(key),
        'VariantMap:GetVector3 .emmylua/Variant.manual.d.lua:137 #1',
        { kind: 'Vector3', classes: ['Vector3'] },
      ),
    )
  }
  /** Get a Quaternion value from the VariantMap by key */
  public GetQuaternion(key: string): Quaternion {
    return Quaternion.wrap(
      SdkReturn.check(
        this.native.GetQuaternion(key),
        'VariantMap:GetQuaternion .emmylua/Variant.manual.d.lua:142 #1',
        { kind: 'Quaternion', classes: ['Quaternion'] },
      ),
    )
  }
  /** Get a Color value from the VariantMap by key */
  public GetColor(key: string): Color {
    return Color.wrap(
      SdkReturn.check(
        this.native.GetColor(key),
        'VariantMap:GetColor .emmylua/Variant.manual.d.lua:147 #1',
        { kind: 'Color', classes: ['Color'] },
      ),
    )
  }
  /** Get a StringHash value from the VariantMap by key */
  public GetStringHash(key: string): StringHash {
    return StringHash.wrap(
      SdkReturn.check(
        this.native.GetStringHash(key),
        'VariantMap:GetStringHash .emmylua/Variant.manual.d.lua:152 #1',
        { kind: 'StringHash', classes: ['StringHash'] },
      ),
    )
  }
  /** Get a buffer value from the VariantMap by key (returns a VectorBuffer copy) */
  public GetBuffer(key: string): VectorBuffer {
    return VectorBuffer.wrap(
      SdkReturn.check(
        this.native.GetBuffer(key),
        'VariantMap:GetBuffer .emmylua/Variant.manual.d.lua:162 #1',
        { kind: 'VectorBuffer', classes: ['VectorBuffer'] },
      ),
    )
  }
  /** Get a variant vector value from the VariantMap by key (returns a Lua table) */
  public GetVariantVector(key: string): ReadonlyArray<Variant> {
    return SdkReturn.check(
      this.native.GetVariantVector(key),
      'VariantMap:GetVariantVector .emmylua/Variant.manual.d.lua:167 #1',
      { kind: 'array', element: { kind: 'Variant', classes: ['Variant'] } },
    ).map((v) => Variant.wrap(v))
  }
  /** Get a string vector value from the VariantMap by key (returns a Lua table) */
  public GetStringVector(key: string): ReadonlyArray<string> {
    return SdkReturn.check(
      this.native.GetStringVector(key),
      'VariantMap:GetStringVector .emmylua/Variant.manual.d.lua:172 #1',
      { kind: 'array', element: { kind: 'string' } },
    )
  }
  /** Get a nested variant map by key; Option.None() when the value is not a VariantMap */
  public GetVariantMap(key: string): Option<VariantMap> {
    return Option.fromUndefined(
      SdkReturn.check(
        this.native.GetVariantMap(key),
        'VariantMap:GetVariantMap .emmylua/Variant.manual.d.lua:177 #1',
        {
          kind: 'union',
          alternatives: [{ kind: 'VariantMap', classes: ['VariantMap'] }, { kind: 'nil' }],
        },
      ),
    ).map((v) => VariantMap.wrap(v))
  }
  /** Get an IntRect value from the VariantMap by key */
  public GetIntRect(key: string): IntRect {
    return IntRect.wrap(
      SdkReturn.check(
        this.native.GetIntRect(key),
        'VariantMap:GetIntRect .emmylua/Variant.manual.d.lua:182 #1',
        { kind: 'IntRect', classes: ['IntRect'] },
      ),
    )
  }
  /** Get an IntVector2 value from the VariantMap by key */
  public GetIntVector2(key: string): IntVector2 {
    return IntVector2.wrap(
      SdkReturn.check(
        this.native.GetIntVector2(key),
        'VariantMap:GetIntVector2 .emmylua/Variant.manual.d.lua:187 #1',
        { kind: 'IntVector2', classes: ['IntVector2'] },
      ),
    )
  }
  /** Get an IntVector3 value from the VariantMap by key */
  public GetIntVector3(key: string): IntVector3 {
    return IntVector3.wrap(
      SdkReturn.check(
        this.native.GetIntVector3(key),
        'VariantMap:GetIntVector3 .emmylua/Variant.manual.d.lua:192 #1',
        { kind: 'IntVector3', classes: ['IntVector3'] },
      ),
    )
  }
  /** Get a Matrix3 value from the VariantMap by key */
  public GetMatrix3(key: string): Matrix3 {
    return Matrix3.wrap(
      SdkReturn.check(
        this.native.GetMatrix3(key),
        'VariantMap:GetMatrix3 .emmylua/Variant.manual.d.lua:197 #1',
        { kind: 'Matrix3', classes: ['Matrix3'] },
      ),
    )
  }
  /** Get a Matrix3x4 value from the VariantMap by key */
  public GetMatrix3x4(key: string): Matrix3x4 {
    return Matrix3x4.wrap(
      SdkReturn.check(
        this.native.GetMatrix3x4(key),
        'VariantMap:GetMatrix3x4 .emmylua/Variant.manual.d.lua:202 #1',
        { kind: 'Matrix3x4', classes: ['Matrix3x4'] },
      ),
    )
  }
  /** Get a Matrix4 value from the VariantMap by key */
  public GetMatrix4(key: string): Matrix4 {
    return Matrix4.wrap(
      SdkReturn.check(
        this.native.GetMatrix4(key),
        'VariantMap:GetMatrix4 .emmylua/Variant.manual.d.lua:207 #1',
        { kind: 'Matrix4', classes: ['Matrix4'] },
      ),
    )
  }
  /** 创建使用默认参数的 VariantMap。 */
  public static construct(): VariantMap {
    return VariantMap.wrap(
      SdkReturn.check(Raw.VariantMap.new(), 'VariantMap.new .emmylua/Variant.d.lua:276 #1', {
        kind: 'VariantMap',
        classes: ['VariantMap'],
      }),
    )
  }

  /** 创建使用默认参数的 VariantMap。 */
  public static create(): VariantMap {
    return VariantMap.wrap(
      SdkReturn.check(Raw.VariantMap(), 'VariantMap .emmylua/Variant.d.lua:273 #1', {
        kind: 'VariantMap',
        classes: ['VariantMap'],
      }),
    )
  }
}

/**
 * Voxel grid，用于访问引擎资源数据。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class VoxelGrid {
  declare private readonly __VoxelGrid: never
  /** @internal */
  public readonly native: Raw.VoxelGrid
  private constructor(value: Raw.VoxelGrid) {
    this.native = value
  }
  /** @internal */
  public static wrap(value: Raw.VoxelGrid): VoxelGrid {
    return new VoxelGrid(value)
  }
  /** The VoxelGrid dimensions. */
  public get dimensions(): IntVector3 {
    return IntVector3.wrap(this.native.dimensions)
  }
  /** The VoxelGrid solid count. */
  public get solidCount(): number {
    return this.native.solidCount
  }
  /** Check whether VoxelGrid is solid. */
  public IsSolid(x: number, y: number, z: number): boolean {
    return SdkReturn.check(
      this.native.IsSolid(x, y, z),
      'VoxelGrid:IsSolid .emmylua/VoxelGrid.d.lua:13 #1',
      { kind: 'boolean' },
    )
  }
  /** Set VoxelGrid solid. */
  public SetSolid(x: number, y: number, z: number, solid: boolean): void {
    const [result] = this.native.SetSolid(x, y, z, solid)
    SdkReturn.check(result, 'VoxelGrid:SetSolid .emmylua/VoxelGrid.d.lua:20 #1', { kind: 'nil' })
  }
  /** Return VoxelGrid voxel material. */
  public GetVoxelMaterial(x: number, y: number, z: number): number {
    return SdkReturn.check(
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
    SdkReturn.check(result, 'VoxelGrid:SetVoxelMaterial .emmylua/VoxelGrid.d.lua:33 #1', {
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
    SdkReturn.check(result, 'VoxelGrid:PaintBox .emmylua/VoxelGrid.d.lua:43 #1', { kind: 'nil' })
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
    SdkReturn.check(result, 'VoxelGrid:FillBox .emmylua/VoxelGrid.d.lua:53 #1', { kind: 'nil' })
  }
  /** 清空当前内容。 */
  public Clear(): void {
    const [result] = this.native.Clear()
    SdkReturn.check(result, 'VoxelGrid:Clear .emmylua/VoxelGrid.d.lua:56 #1', {
      kind: 'nil',
    })
  }
  /** Check whether VoxelGrid is face exposed. */
  public IsFaceExposed(x: number, y: number, z: number, face: number): boolean {
    return SdkReturn.check(
      this.native.IsFaceExposed(x, y, z, face),
      'VoxelGrid:IsFaceExposed .emmylua/VoxelGrid.d.lua:63 #1',
      { kind: 'boolean' },
    )
  }
  /** Return VoxelGrid dimensions. */
  public GetDimensions(): IntVector3 {
    return IntVector3.wrap(
      SdkReturn.check(
        this.native.GetDimensions(),
        'VoxelGrid:GetDimensions .emmylua/VoxelGrid.d.lua:66 #1',
        { kind: 'IntVector3', classes: ['IntVector3'] },
      ),
    )
  }
  /** Return VoxelGrid solid count. */
  public GetSolidCount(): number {
    return SdkReturn.check(
      this.native.GetSolidCount(),
      'VoxelGrid:GetSolidCount .emmylua/VoxelGrid.d.lua:69 #1',
      { kind: 'integer' },
    )
  }
}

/**
 * Voxel palette slot stats，用于访问引擎资源数据。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class VoxelPaletteSlotStats {
  declare private readonly __VoxelPaletteSlotStats: never
  /** @internal */
  public readonly native: Raw.VoxelPaletteSlotStats
  private constructor(value: Raw.VoxelPaletteSlotStats) {
    this.native = value
  }
  /** @internal */
  public static wrap(value: Raw.VoxelPaletteSlotStats): VoxelPaletteSlotStats {
    return new VoxelPaletteSlotStats(value)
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
  public static construct(): VoxelPaletteSlotStats {
    return VoxelPaletteSlotStats.wrap(
      SdkReturn.check(
        Raw.VoxelPaletteSlotStats.new(),
        'VoxelPaletteSlotStats.new .emmylua/VoxelPhysicsWorld.d.lua:46 #1',
        { kind: 'VoxelPaletteSlotStats', classes: ['VoxelPaletteSlotStats'] },
      ),
    )
  }

  /** 创建使用默认参数的 VoxelPaletteSlotStats。 */
  public static create(): VoxelPaletteSlotStats {
    return VoxelPaletteSlotStats.wrap(
      SdkReturn.check(
        Raw.VoxelPaletteSlotStats(),
        'VoxelPaletteSlotStats .emmylua/VoxelPhysicsWorld.d.lua:37 #1',
        { kind: 'VoxelPaletteSlotStats', classes: ['VoxelPaletteSlotStats'] },
      ),
    )
  }
}

/**
 * Water surface sample，用于读取水面采样结果。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class WaterSurfaceSample {
  declare private readonly __WaterSurfaceSample: never
  /** @internal */
  public readonly native: Raw.WaterSurfaceSample
  private constructor(value: Raw.WaterSurfaceSample) {
    this.native = value
  }
  /** @internal */
  public static wrap(value: Raw.WaterSurfaceSample): WaterSurfaceSample {
    return new WaterSurfaceSample(value)
  }
  /** The WaterSurfaceSample status. */
  public get status(): number {
    return this.native.status
  }
  /** The WaterSurfaceSample query position. */
  public get queryPosition(): Vector3 {
    return Vector3.wrap(this.native.queryPosition)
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
    return Vector3.wrap(this.native.position)
  }
  /** The WaterSurfaceSample normal. */
  public get normal(): Vector3 {
    return Vector3.wrap(this.native.normal)
  }
  /** The WaterSurfaceSample immersion depth. */
  public get immersionDepth(): number {
    return this.native.immersionDepth
  }
  /** The WaterSurfaceSample velocity. */
  public get velocity(): Vector3 {
    return Vector3.wrap(this.native.velocity)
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
    return SdkReturn.check(
      this.native.IsValid(),
      'WaterSurfaceSample:IsValid .emmylua/WaterBody.d.lua:34 #1',
      { kind: 'boolean' },
    )
  }
  /** 创建使用默认参数的 WaterSurfaceSample。 */
  public static construct(): WaterSurfaceSample {
    return WaterSurfaceSample.wrap(
      SdkReturn.check(
        Raw.WaterSurfaceSample.new(),
        'WaterSurfaceSample.new .emmylua/WaterBody.d.lua:31 #1',
        { kind: 'WaterSurfaceSample', classes: ['WaterSurfaceSample'] },
      ),
    )
  }

  /** 创建使用默认参数的 WaterSurfaceSample。 */
  public static create(): WaterSurfaceSample {
    return WaterSurfaceSample.wrap(
      SdkReturn.check(
        Raw.WaterSurfaceSample(),
        'WaterSurfaceSample .emmylua/WaterBody.d.lua:18 #1',
        {
          kind: 'WaterSurfaceSample',
          classes: ['WaterSurfaceSample'],
        },
      ),
    )
  }
}

/**
 * Water view state，继承自 Object。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class WaterViewState {
  declare private readonly __WaterViewState: never
  /** 通过父类读取同一引擎对象的继承成员。 */
  public get base(): EngineObject {
    return EngineObject.wrap(this.native)
  }
  /** @internal */
  public readonly native: Raw.WaterViewState
  private constructor(value: Raw.WaterViewState) {
    this.native = value
  }
  /** @internal */
  public static wrap(value: Raw.WaterViewState): WaterViewState {
    return new WaterViewState(value)
  }
  /**
   * Return whether this view's actual attachments and backend support the Water pipeline. Water materials are
   * not drawn without an enabled water pass, linear HDR, compute and single sampling or forward 4x MSAA, so scripts
   * can use a fallback material. Graphics must support readable depth at the actual format/sample count.
   * Capability eligibility is independent of backend validation coverage. Frozen once per rendered frame.
   */
  public IsSupported(): boolean {
    return SdkReturn.check(
      this.native.IsSupported(),
      'WaterViewState:IsSupported .emmylua/WaterViewState.d.lua:24 #1',
      { kind: 'boolean' },
    )
  }
  /** Return WaterViewState status. */
  public GetStatus(): number {
    return SdkReturn.check(
      this.native.GetStatus(),
      'WaterViewState:GetStatus .emmylua/WaterViewState.d.lua:27 #1',
      { kind: 'integer' },
    )
  }
  /** Check whether WaterViewState is valid. */
  public IsValid(): boolean {
    return SdkReturn.check(
      this.native.IsValid(),
      'WaterViewState:IsValid .emmylua/WaterViewState.d.lua:30 #1',
      { kind: 'boolean' },
    )
  }
  /** Check whether WaterViewState is underwater. */
  public IsUnderwater(): boolean {
    return SdkReturn.check(
      this.native.IsUnderwater(),
      'WaterViewState:IsUnderwater .emmylua/WaterViewState.d.lua:33 #1',
      { kind: 'boolean' },
    )
  }
  /** Check whether WaterViewState is waterline active. */
  public IsWaterlineActive(): boolean {
    return SdkReturn.check(
      this.native.IsWaterlineActive(),
      'WaterViewState:IsWaterlineActive .emmylua/WaterViewState.d.lua:36 #1',
      { kind: 'boolean' },
    )
  }
  /** Return WaterViewState immersion depth. */
  public GetImmersionDepth(): number {
    return SdkReturn.check(
      this.native.GetImmersionDepth(),
      'WaterViewState:GetImmersionDepth .emmylua/WaterViewState.d.lua:42 #1',
      { kind: 'number' },
    )
  }
  /** Return WaterViewState query position. */
  public GetQueryPosition(): Vector3 {
    return Vector3.wrap(
      SdkReturn.check(
        this.native.GetQueryPosition(),
        'WaterViewState:GetQueryPosition .emmylua/WaterViewState.d.lua:45 #1',
        { kind: 'Vector3', classes: ['Vector3'] },
      ),
    )
  }
  /** Return WaterViewState query time. */
  public GetQueryTime(): number {
    return SdkReturn.check(
      this.native.GetQueryTime(),
      'WaterViewState:GetQueryTime .emmylua/WaterViewState.d.lua:48 #1',
      { kind: 'number' },
    )
  }
  /** Return WaterViewState latency frames. */
  public GetLatencyFrames(): number {
    return SdkReturn.check(
      this.native.GetLatencyFrames(),
      'WaterViewState:GetLatencyFrames .emmylua/WaterViewState.d.lua:51 #1',
      { kind: 'integer' },
    )
  }
  /** Return WaterViewState latency M sec. */
  public GetLatencyMSec(): number {
    return SdkReturn.check(
      this.native.GetLatencyMSec(),
      'WaterViewState:GetLatencyMSec .emmylua/WaterViewState.d.lua:54 #1',
      { kind: 'integer' },
    )
  }
  /** Return WaterViewState last error. */
  public GetLastError(): string {
    return SdkReturn.check(
      this.native.GetLastError(),
      'WaterViewState:GetLastError .emmylua/WaterViewState.d.lua:57 #1',
      { kind: 'string' },
    )
  }
}

/**
 * XML element，用于访问引擎资源数据。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class XMLElement {
  declare private readonly __XMLElement: never
  /** @internal */
  public readonly native: Raw.XMLElement
  private constructor(value: Raw.XMLElement) {
    this.native = value
  }
  /** @internal */
  public static wrap(value: Raw.XMLElement): XMLElement {
    return new XMLElement(value)
  }
  /** The XMLElement EMPTY. */
  public get EMPTY(): XMLElement {
    return XMLElement.wrap(this.native.EMPTY)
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
    return XMLElement.wrap(this.native.parent)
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
    return XMLFile.wrap(this.native.file)
  }
  /** Append XMLElement child. */
  public AppendChild(element: XMLElement, asCopy: boolean): boolean {
    return SdkReturn.check(
      this.native.AppendChild(element.native, asCopy),
      'XMLElement:AppendChild .emmylua/XMLElement.d.lua:17 #1',
      { kind: 'boolean' },
    )
  }
  /** Create XMLElement child. */
  public CreateChild(name: string): XMLElement {
    return XMLElement.wrap(
      SdkReturn.check(
        this.native.CreateChild(name),
        'XMLElement:CreateChild .emmylua/XMLElement.d.lua:21 #1',
        { kind: 'XMLElement', classes: ['XMLElement'] },
      ),
    )
  }
  /** Return XMLElement or create child. */
  public GetOrCreateChild(name: string): XMLElement {
    return XMLElement.wrap(
      SdkReturn.check(
        this.native.GetOrCreateChild(name),
        'XMLElement:GetOrCreateChild .emmylua/XMLElement.d.lua:25 #1',
        { kind: 'XMLElement', classes: ['XMLElement'] },
      ),
    )
  }
  /** Remove XMLElement child. */
  public RemoveChild(element: XMLElement): boolean {
    return SdkReturn.check(
      this.native.RemoveChild(element.native),
      'XMLElement:RemoveChild .emmylua/XMLElement.d.lua:29 #1',
      { kind: 'boolean' },
    )
  }
  /** Remove XMLElement children. */
  public RemoveChildren(...options: [name?: string]): boolean {
    return SdkReturn.check(
      this.native.RemoveChildren(...options),
      'XMLElement:RemoveChildren .emmylua/XMLElement.d.lua:37 #1',
      { kind: 'boolean' },
    )
  }
  /** Remove XMLElement attribute. */
  public RemoveAttribute(...options: [name?: string]): boolean {
    return SdkReturn.check(
      this.native.RemoveAttribute(...options),
      'XMLElement:RemoveAttribute .emmylua/XMLElement.d.lua:41 #1',
      { kind: 'boolean' },
    )
  }
  /** Remove on XMLElement. */
  public Remove(): boolean {
    return SdkReturn.check(
      this.native.Remove(),
      'XMLElement:Remove .emmylua/XMLElement.d.lua:44 #1',
      { kind: 'boolean' },
    )
  }
  /** 写入当前值。 */
  public SetValue(value: string): boolean {
    return SdkReturn.check(
      this.native.SetValue(value),
      'XMLElement:SetValue .emmylua/XMLElement.d.lua:48 #1',
      { kind: 'boolean' },
    )
  }
  /** 写入指定属性的值。 */
  public SetAttribute(name: string, value: string): boolean {
    return SdkReturn.check(
      this.native.SetAttribute(name, value),
      'XMLElement:SetAttribute .emmylua/XMLElement.d.lua:53 #1',
      { kind: 'boolean' },
    )
  }
  /** Set XMLElement bool. */
  public SetBool(name: string, value: boolean): boolean {
    return SdkReturn.check(
      this.native.SetBool(name, value),
      'XMLElement:SetBool .emmylua/XMLElement.d.lua:62 #1',
      { kind: 'boolean' },
    )
  }
  /** Set XMLElement bounding box. */
  public SetBoundingBox(value: BoundingBox): boolean {
    return SdkReturn.check(
      this.native.SetBoundingBox(value.native),
      'XMLElement:SetBoundingBox .emmylua/XMLElement.d.lua:66 #1',
      { kind: 'boolean' },
    )
  }
  /** 设置当前使用的颜色。 */
  public SetColor(name: string, value: Color): boolean {
    return SdkReturn.check(
      this.native.SetColor(name, value.native),
      'XMLElement:SetColor .emmylua/XMLElement.d.lua:71 #1',
      { kind: 'boolean' },
    )
  }
  /** Set XMLElement float. */
  public SetFloat(name: string, value: number): boolean {
    return SdkReturn.check(
      this.native.SetFloat(name, value),
      'XMLElement:SetFloat .emmylua/XMLElement.d.lua:76 #1',
      { kind: 'boolean' },
    )
  }
  /** Set XMLElement double. */
  public SetDouble(name: string, value: number): boolean {
    return SdkReturn.check(
      this.native.SetDouble(name, value),
      'XMLElement:SetDouble .emmylua/XMLElement.d.lua:81 #1',
      { kind: 'boolean' },
    )
  }
  /** Set XMLElement U int. */
  public SetUInt(name: string, value: number): boolean {
    return SdkReturn.check(
      this.native.SetUInt(name, value),
      'XMLElement:SetUInt .emmylua/XMLElement.d.lua:86 #1',
      { kind: 'boolean' },
    )
  }
  /** Set XMLElement int. */
  public SetInt(name: string, value: number): boolean {
    return SdkReturn.check(
      this.native.SetInt(name, value),
      'XMLElement:SetInt .emmylua/XMLElement.d.lua:91 #1',
      { kind: 'boolean' },
    )
  }
  /** Set XMLElement U int64. */
  public SetUInt64(name: string, value: number): boolean {
    return SdkReturn.check(
      this.native.SetUInt64(name, value),
      'XMLElement:SetUInt64 .emmylua/XMLElement.d.lua:96 #1',
      { kind: 'boolean' },
    )
  }
  /** Set XMLElement int64. */
  public SetInt64(name: string, value: number): boolean {
    return SdkReturn.check(
      this.native.SetInt64(name, value),
      'XMLElement:SetInt64 .emmylua/XMLElement.d.lua:101 #1',
      { kind: 'boolean' },
    )
  }
  /** Set XMLElement integer rect. */
  public SetIntRect(name: string, value: IntRect): boolean {
    return SdkReturn.check(
      this.native.SetIntRect(name, value.native),
      'XMLElement:SetIntRect .emmylua/XMLElement.d.lua:106 #1',
      { kind: 'boolean' },
    )
  }
  /** Set XMLElement integer vector2. */
  public SetIntVector2(name: string, value: IntVector2): boolean {
    return SdkReturn.check(
      this.native.SetIntVector2(name, value.native),
      'XMLElement:SetIntVector2 .emmylua/XMLElement.d.lua:111 #1',
      { kind: 'boolean' },
    )
  }
  /** Set XMLElement integer vector3. */
  public SetIntVector3(name: string, value: IntVector3): boolean {
    return SdkReturn.check(
      this.native.SetIntVector3(name, value.native),
      'XMLElement:SetIntVector3 .emmylua/XMLElement.d.lua:116 #1',
      { kind: 'boolean' },
    )
  }
  /** Set XMLElement rect. */
  public SetRect(name: string, value: Rect): boolean {
    return SdkReturn.check(
      this.native.SetRect(name, value.native),
      'XMLElement:SetRect .emmylua/XMLElement.d.lua:121 #1',
      { kind: 'boolean' },
    )
  }
  /** Set XMLElement quaternion. */
  public SetQuaternion(name: string, value: Quaternion): boolean {
    return SdkReturn.check(
      this.native.SetQuaternion(name, value.native),
      'XMLElement:SetQuaternion .emmylua/XMLElement.d.lua:126 #1',
      { kind: 'boolean' },
    )
  }
  /** Set XMLElement string. */
  public SetString(name: string, value: string): boolean {
    return SdkReturn.check(
      this.native.SetString(name, value),
      'XMLElement:SetString .emmylua/XMLElement.d.lua:131 #1',
      { kind: 'boolean' },
    )
  }
  /** Set XMLElement resource ref. */
  public SetResourceRef(value: ResourceRef): boolean {
    return SdkReturn.check(
      this.native.SetResourceRef(value.native),
      'XMLElement:SetResourceRef .emmylua/XMLElement.d.lua:143 #1',
      { kind: 'boolean' },
    )
  }
  /** Set XMLElement resource ref list. */
  public SetResourceRefList(value: ResourceRefList): boolean {
    return SdkReturn.check(
      this.native.SetResourceRefList(value.native),
      'XMLElement:SetResourceRefList .emmylua/XMLElement.d.lua:147 #1',
      { kind: 'boolean' },
    )
  }
  /** Set XMLElement vector2. */
  public SetVector2(name: string, value: Vector2): boolean {
    return SdkReturn.check(
      this.native.SetVector2(name, value.native),
      'XMLElement:SetVector2 .emmylua/XMLElement.d.lua:152 #1',
      { kind: 'boolean' },
    )
  }
  /** Set XMLElement vector3. */
  public SetVector3(name: string, value: Vector3): boolean {
    return SdkReturn.check(
      this.native.SetVector3(name, value.native),
      'XMLElement:SetVector3 .emmylua/XMLElement.d.lua:157 #1',
      { kind: 'boolean' },
    )
  }
  /** Set XMLElement vector4. */
  public SetVector4(name: string, value: Vector4): boolean {
    return SdkReturn.check(
      this.native.SetVector4(name, value.native),
      'XMLElement:SetVector4 .emmylua/XMLElement.d.lua:162 #1',
      { kind: 'boolean' },
    )
  }
  /** Set XMLElement matrix3. */
  public SetMatrix3(name: string, value: Matrix3): boolean {
    return SdkReturn.check(
      this.native.SetMatrix3(name, value.native),
      'XMLElement:SetMatrix3 .emmylua/XMLElement.d.lua:172 #1',
      { kind: 'boolean' },
    )
  }
  /** Set XMLElement matrix3x4. */
  public SetMatrix3x4(name: string, value: Matrix3x4): boolean {
    return SdkReturn.check(
      this.native.SetMatrix3x4(name, value.native),
      'XMLElement:SetMatrix3x4 .emmylua/XMLElement.d.lua:177 #1',
      { kind: 'boolean' },
    )
  }
  /** Set XMLElement matrix4. */
  public SetMatrix4(name: string, value: Matrix4): boolean {
    return SdkReturn.check(
      this.native.SetMatrix4(name, value.native),
      'XMLElement:SetMatrix4 .emmylua/XMLElement.d.lua:182 #1',
      { kind: 'boolean' },
    )
  }
  /** 判断是否表示空值。 */
  public IsNull(): boolean {
    return SdkReturn.check(
      this.native.IsNull(),
      'XMLElement:IsNull .emmylua/XMLElement.d.lua:185 #1',
      { kind: 'boolean' },
    )
  }
  /** Not null on XMLElement. */
  public NotNull(): boolean {
    return SdkReturn.check(
      this.native.NotNull(),
      'XMLElement:NotNull .emmylua/XMLElement.d.lua:188 #1',
      { kind: 'boolean' },
    )
  }
  /** 返回当前对象的名称。 */
  public GetName(): string {
    return SdkReturn.check(
      this.native.GetName(),
      'XMLElement:GetName .emmylua/XMLElement.d.lua:191 #1',
      { kind: 'string' },
    )
  }
  /** Check for child on XMLElement. */
  public HasChild(name: string): boolean {
    return SdkReturn.check(
      this.native.HasChild(name),
      'XMLElement:HasChild .emmylua/XMLElement.d.lua:195 #1',
      { kind: 'boolean' },
    )
  }
  /** Return XMLElement child. */
  public GetChild(...options: [name?: string]): XMLElement {
    return XMLElement.wrap(
      SdkReturn.check(
        this.native.GetChild(...options),
        'XMLElement:GetChild .emmylua/XMLElement.d.lua:199 #1',
        { kind: 'XMLElement', classes: ['XMLElement'] },
      ),
    )
  }
  /** Return XMLElement next. */
  public GetNext(...options: [name?: string]): XMLElement {
    return XMLElement.wrap(
      SdkReturn.check(
        this.native.GetNext(...options),
        'XMLElement:GetNext .emmylua/XMLElement.d.lua:203 #1',
        { kind: 'XMLElement', classes: ['XMLElement'] },
      ),
    )
  }
  /** 返回当前对象的直接父级。 */
  public GetParent(): XMLElement {
    return XMLElement.wrap(
      SdkReturn.check(
        this.native.GetParent(),
        'XMLElement:GetParent .emmylua/XMLElement.d.lua:206 #1',
        { kind: 'XMLElement', classes: ['XMLElement'] },
      ),
    )
  }
  /** Return XMLElement number of attributes. */
  public GetNumAttributes(): number {
    return SdkReturn.check(
      this.native.GetNumAttributes(),
      'XMLElement:GetNumAttributes .emmylua/XMLElement.d.lua:209 #1',
      { kind: 'integer' },
    )
  }
  /** Check for attribute on XMLElement. */
  public HasAttribute(name: string): boolean {
    return SdkReturn.check(
      this.native.HasAttribute(name),
      'XMLElement:HasAttribute .emmylua/XMLElement.d.lua:213 #1',
      { kind: 'boolean' },
    )
  }
  /** 读取当前值。 */
  public GetValue(): string {
    return SdkReturn.check(
      this.native.GetValue(),
      'XMLElement:GetValue .emmylua/XMLElement.d.lua:216 #1',
      { kind: 'string' },
    )
  }
  /** 读取指定属性的当前值。 */
  public GetAttribute(...options: [name?: string]): string {
    return SdkReturn.check(
      this.native.GetAttribute(...options),
      'XMLElement:GetAttribute .emmylua/XMLElement.d.lua:220 #1',
      { kind: 'string' },
    )
  }
  /** Return XMLElement attribute lower. */
  public GetAttributeLower(name: string): string {
    return SdkReturn.check(
      this.native.GetAttributeLower(name),
      'XMLElement:GetAttributeLower .emmylua/XMLElement.d.lua:224 #1',
      { kind: 'string' },
    )
  }
  /** Return XMLElement attribute upper. */
  public GetAttributeUpper(name: string): string {
    return SdkReturn.check(
      this.native.GetAttributeUpper(name),
      'XMLElement:GetAttributeUpper .emmylua/XMLElement.d.lua:228 #1',
      { kind: 'string' },
    )
  }
  /** Return XMLElement attribute names. */
  public GetAttributeNames(): ReadonlyArray<string> {
    return SdkReturn.check(
      this.native.GetAttributeNames(),
      'XMLElement:GetAttributeNames .emmylua/XMLElement.d.lua:231 #1',
      { kind: 'array', element: { kind: 'string' } },
    )
  }
  /** Return XMLElement bool. */
  public GetBool(name: string): boolean {
    return SdkReturn.check(
      this.native.GetBool(name),
      'XMLElement:GetBool .emmylua/XMLElement.d.lua:235 #1',
      { kind: 'boolean' },
    )
  }
  /** Return XMLElement bounding box. */
  public GetBoundingBox(): BoundingBox {
    return BoundingBox.wrap(
      SdkReturn.check(
        this.native.GetBoundingBox(),
        'XMLElement:GetBoundingBox .emmylua/XMLElement.d.lua:238 #1',
        { kind: 'BoundingBox', classes: ['BoundingBox'] },
      ),
    )
  }
  /** 返回当前使用的颜色。 */
  public GetColor(name: string): Color {
    return Color.wrap(
      SdkReturn.check(
        this.native.GetColor(name),
        'XMLElement:GetColor .emmylua/XMLElement.d.lua:242 #1',
        { kind: 'Color', classes: ['Color'] },
      ),
    )
  }
  /** Return XMLElement float. */
  public GetFloat(name: string): number {
    return SdkReturn.check(
      this.native.GetFloat(name),
      'XMLElement:GetFloat .emmylua/XMLElement.d.lua:246 #1',
      { kind: 'number' },
    )
  }
  /** Return XMLElement double. */
  public GetDouble(name: string): number {
    return SdkReturn.check(
      this.native.GetDouble(name),
      'XMLElement:GetDouble .emmylua/XMLElement.d.lua:250 #1',
      { kind: 'number' },
    )
  }
  /** Return XMLElement U int. */
  public GetUInt(name: string): number {
    return SdkReturn.check(
      this.native.GetUInt(name),
      'XMLElement:GetUInt .emmylua/XMLElement.d.lua:254 #1',
      { kind: 'integer' },
    )
  }
  /** Return XMLElement int. */
  public GetInt(name: string): number {
    return SdkReturn.check(
      this.native.GetInt(name),
      'XMLElement:GetInt .emmylua/XMLElement.d.lua:258 #1',
      { kind: 'integer' },
    )
  }
  /** Return XMLElement U int64. */
  public GetUInt64(name: string): number {
    return SdkReturn.check(
      this.native.GetUInt64(name),
      'XMLElement:GetUInt64 .emmylua/XMLElement.d.lua:262 #1',
      { kind: 'integer' },
    )
  }
  /** Return XMLElement int64. */
  public GetInt64(name: string): number {
    return SdkReturn.check(
      this.native.GetInt64(name),
      'XMLElement:GetInt64 .emmylua/XMLElement.d.lua:266 #1',
      { kind: 'integer' },
    )
  }
  /** Return XMLElement integer rect. */
  public GetIntRect(name: string): IntRect {
    return IntRect.wrap(
      SdkReturn.check(
        this.native.GetIntRect(name),
        'XMLElement:GetIntRect .emmylua/XMLElement.d.lua:270 #1',
        { kind: 'IntRect', classes: ['IntRect'] },
      ),
    )
  }
  /** Return XMLElement integer vector2. */
  public GetIntVector2(name: string): IntVector2 {
    return IntVector2.wrap(
      SdkReturn.check(
        this.native.GetIntVector2(name),
        'XMLElement:GetIntVector2 .emmylua/XMLElement.d.lua:274 #1',
        { kind: 'IntVector2', classes: ['IntVector2'] },
      ),
    )
  }
  /** Return XMLElement integer vector3. */
  public GetIntVector3(name: string): IntVector3 {
    return IntVector3.wrap(
      SdkReturn.check(
        this.native.GetIntVector3(name),
        'XMLElement:GetIntVector3 .emmylua/XMLElement.d.lua:278 #1',
        { kind: 'IntVector3', classes: ['IntVector3'] },
      ),
    )
  }
  /** Return XMLElement rect. */
  public GetRect(name: string): Rect {
    return Rect.wrap(
      SdkReturn.check(
        this.native.GetRect(name),
        'XMLElement:GetRect .emmylua/XMLElement.d.lua:282 #1',
        { kind: 'Rect', classes: ['Rect'] },
      ),
    )
  }
  /** Return XMLElement quaternion. */
  public GetQuaternion(name: string): Quaternion {
    return Quaternion.wrap(
      SdkReturn.check(
        this.native.GetQuaternion(name),
        'XMLElement:GetQuaternion .emmylua/XMLElement.d.lua:286 #1',
        { kind: 'Quaternion', classes: ['Quaternion'] },
      ),
    )
  }
  /** Return XMLElement variant. */
  public GetVariant(): Variant {
    return Variant.wrap(
      SdkReturn.check(
        this.native.GetVariant(),
        'XMLElement:GetVariant .emmylua/XMLElement.d.lua:289 #1',
        { kind: 'Variant', classes: ['Variant'] },
      ),
    )
  }
  /** Return XMLElement variant value. */
  public GetVariantValue(typeValue: number): Variant {
    return Variant.wrap(
      SdkReturn.check(
        this.native.GetVariantValue(typeValue),
        'XMLElement:GetVariantValue .emmylua/XMLElement.d.lua:293 #1',
        { kind: 'Variant', classes: ['Variant'] },
      ),
    )
  }
  /** Return XMLElement resource ref. */
  public GetResourceRef(): ResourceRef {
    return ResourceRef.wrap(
      SdkReturn.check(
        this.native.GetResourceRef(),
        'XMLElement:GetResourceRef .emmylua/XMLElement.d.lua:296 #1',
        { kind: 'ResourceRef', classes: ['ResourceRef'] },
      ),
    )
  }
  /** Return XMLElement resource ref list. */
  public GetResourceRefList(): ResourceRefList {
    return ResourceRefList.wrap(
      SdkReturn.check(
        this.native.GetResourceRefList(),
        'XMLElement:GetResourceRefList .emmylua/XMLElement.d.lua:299 #1',
        { kind: 'ResourceRefList', classes: ['ResourceRefList'] },
      ),
    )
  }
  /** Return XMLElement variant map. */
  public GetVariantMap(): VariantMap {
    return VariantMap.wrap(
      SdkReturn.check(
        this.native.GetVariantMap(),
        'XMLElement:GetVariantMap .emmylua/XMLElement.d.lua:302 #1',
        { kind: 'VariantMap', classes: ['VariantMap'] },
      ),
    )
  }
  /** Return XMLElement vector2. */
  public GetVector2(name: string): Vector2 {
    return Vector2.wrap(
      SdkReturn.check(
        this.native.GetVector2(name),
        'XMLElement:GetVector2 .emmylua/XMLElement.d.lua:306 #1',
        { kind: 'Vector2', classes: ['Vector2'] },
      ),
    )
  }
  /** Return XMLElement vector3. */
  public GetVector3(name: string): Vector3 {
    return Vector3.wrap(
      SdkReturn.check(
        this.native.GetVector3(name),
        'XMLElement:GetVector3 .emmylua/XMLElement.d.lua:310 #1',
        { kind: 'Vector3', classes: ['Vector3'] },
      ),
    )
  }
  /** Return XMLElement vector4. */
  public GetVector4(name: string): Vector4 {
    return Vector4.wrap(
      SdkReturn.check(
        this.native.GetVector4(name),
        'XMLElement:GetVector4 .emmylua/XMLElement.d.lua:314 #1',
        { kind: 'Vector4', classes: ['Vector4'] },
      ),
    )
  }
  /** Return XMLElement vector. */
  public GetVector(name: string): Vector4 {
    return Vector4.wrap(
      SdkReturn.check(
        this.native.GetVector(name),
        'XMLElement:GetVector .emmylua/XMLElement.d.lua:318 #1',
        { kind: 'Vector4', classes: ['Vector4'] },
      ),
    )
  }
  /** Return XMLElement matrix3. */
  public GetMatrix3(name: string): Matrix3 {
    return Matrix3.wrap(
      SdkReturn.check(
        this.native.GetMatrix3(name),
        'XMLElement:GetMatrix3 .emmylua/XMLElement.d.lua:322 #1',
        { kind: 'Matrix3', classes: ['Matrix3'] },
      ),
    )
  }
  /** Return XMLElement matrix3x4. */
  public GetMatrix3x4(name: string): Matrix3x4 {
    return Matrix3x4.wrap(
      SdkReturn.check(
        this.native.GetMatrix3x4(name),
        'XMLElement:GetMatrix3x4 .emmylua/XMLElement.d.lua:326 #1',
        { kind: 'Matrix3x4', classes: ['Matrix3x4'] },
      ),
    )
  }
  /** Return XMLElement matrix4. */
  public GetMatrix4(name: string): Matrix4 {
    return Matrix4.wrap(
      SdkReturn.check(
        this.native.GetMatrix4(name),
        'XMLElement:GetMatrix4 .emmylua/XMLElement.d.lua:330 #1',
        { kind: 'Matrix4', classes: ['Matrix4'] },
      ),
    )
  }
  /** Return XMLElement file. */
  public GetFile(): XMLFile {
    return XMLFile.wrap(
      SdkReturn.check(
        this.native.GetFile(),
        'XMLElement:GetFile .emmylua/XMLElement.d.lua:333 #1',
        {
          kind: 'XMLFile',
          classes: ['XMLFile'],
        },
      ),
    )
  }
  /** Remove XMLElement child by name. */
  public RemoveChildByName(name: string): boolean {
    return SdkReturn.check(
      this.native.RemoveChild(name),
      'XMLElement:RemoveChild .emmylua/XMLElement.d.lua:33 #1',
      { kind: 'boolean' },
    )
  }
  /** Set XMLElement variant. */
  public SetVariant(value: Variant): boolean {
    return SdkReturn.check(
      this.native.SetVariant(value.native),
      'XMLElement:SetVariant .emmylua/XMLElement.d.lua:135 #1',
      { kind: 'boolean' },
    )
  }

  /** Set XMLElement variant value. */
  public SetVariantValue(value: Variant): boolean {
    return SdkReturn.check(
      this.native.SetVariantValue(value.native),
      'XMLElement:SetVariantValue .emmylua/XMLElement.d.lua:139 #1',
      { kind: 'boolean' },
    )
  }

  /** Set XMLElement vector variant. */
  public SetVectorVariant(name: string, value: Variant): boolean {
    return SdkReturn.check(
      this.native.SetVectorVariant(name, value.native),
      'XMLElement:SetVectorVariant .emmylua/XMLElement.d.lua:167 #1',
      { kind: 'boolean' },
    )
  }
  /** Set XMLElement attribute by name. */
  public SetAttributeByName(value: string): boolean {
    return SdkReturn.check(
      this.native.SetAttribute(value),
      'XMLElement:SetAttribute .emmylua/XMLElement.d.lua:57 #1',
      { kind: 'boolean' },
    )
  }
}

/**
 * Toon shading params，用于访问引擎资源数据。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class ToonShadingParams {
  declare private readonly __ToonShadingParams: never
  /** @internal */
  public readonly native: Raw.ToonShadingParams
  private constructor(value: Raw.ToonShadingParams) {
    this.native = value
  }
  /** @internal */
  public static wrap(value: Raw.ToonShadingParams): ToonShadingParams {
    return new ToonShadingParams(value)
  }
  /** The ToonShadingParams shadow HSV. */
  public get shadowHSV(): Vector3 {
    return Vector3.wrap(this.native.shadowHSV)
  }
  /** The ToonShadingParams skin shadow tint. */
  public get skinShadowTint(): Color {
    return Color.wrap(this.native.skinShadowTint)
  }
  /** The ToonShadingParams main light maximum contribution. */
  public get mainLightMaxContribution(): Color {
    return Color.wrap(this.native.mainLightMaxContribution)
  }
  /** The ToonShadingParams main light multiplier. */
  public get mainLightMultiplier(): Color {
    return Color.wrap(this.native.mainLightMultiplier)
  }
  /** The ToonShadingParams rim tint. */
  public get rimTint(): Color {
    return Color.wrap(this.native.rimTint)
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
  public static construct(): ToonShadingParams {
    return ToonShadingParams.wrap(
      SdkReturn.check(
        Raw.ToonShadingParams.new(),
        'ToonShadingParams.new .emmylua/Zone.d.lua:90 #1',
        { kind: 'ToonShadingParams', classes: ['ToonShadingParams'] },
      ),
    )
  }

  /** 创建使用默认参数的 ToonShadingParams。 */
  public static create(): ToonShadingParams {
    return ToonShadingParams.wrap(
      SdkReturn.check(Raw.ToonShadingParams(), 'ToonShadingParams .emmylua/Zone.d.lua:74 #1', {
        kind: 'ToonShadingParams',
        classes: ['ToonShadingParams'],
      }),
    )
  }
}

/**
 * Package file，继承自 Object。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class PackageFile {
  declare private readonly __PackageFile: never
  /** 通过父类读取同一引擎对象的继承成员。 */
  public get base(): EngineObject {
    return EngineObject.wrap(this.native)
  }
  /** @internal */
  public readonly native: Raw.PackageFile
  private constructor(value: Raw.PackageFile) {
    this.native = value
  }
  /** @internal */
  public static wrap(value: Raw.PackageFile): PackageFile {
    return new PackageFile(value)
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
    return SdkReturn.check(
      this.native.Open(fileName, ...options),
      'PackageFile:Open .emmylua/PackageFile.d.lua:42 #1',
      { kind: 'boolean' },
    )
  }
  /** 检查给定名称的条目是否存在。 */
  public Exists(fileName: string): boolean {
    return SdkReturn.check(
      this.native.Exists(fileName),
      'PackageFile:Exists .emmylua/PackageFile.d.lua:46 #1',
      { kind: 'boolean' },
    )
  }
  /** 返回当前对象的名称。 */
  public GetName(): string {
    return SdkReturn.check(
      this.native.GetName(),
      'PackageFile:GetName .emmylua/PackageFile.d.lua:53 #1',
      { kind: 'string' },
    )
  }
  /** Return PackageFile number of files. */
  public GetNumFiles(): number {
    return SdkReturn.check(
      this.native.GetNumFiles(),
      'PackageFile:GetNumFiles .emmylua/PackageFile.d.lua:59 #1',
      { kind: 'integer' },
    )
  }
  /** Return PackageFile total size. */
  public GetTotalSize(): number {
    return SdkReturn.check(
      this.native.GetTotalSize(),
      'PackageFile:GetTotalSize .emmylua/PackageFile.d.lua:62 #1',
      { kind: 'integer' },
    )
  }
  /** Return PackageFile total data size. */
  public GetTotalDataSize(): number {
    return SdkReturn.check(
      this.native.GetTotalDataSize(),
      'PackageFile:GetTotalDataSize .emmylua/PackageFile.d.lua:65 #1',
      { kind: 'integer' },
    )
  }
  /** Return PackageFile checksum. */
  public GetChecksum(): number {
    return SdkReturn.check(
      this.native.GetChecksum(),
      'PackageFile:GetChecksum .emmylua/PackageFile.d.lua:68 #1',
      { kind: 'integer' },
    )
  }
  /** 判断是否使用了压缩格式。 */
  public IsCompressed(): boolean {
    return SdkReturn.check(
      this.native.IsCompressed(),
      'PackageFile:IsCompressed .emmylua/PackageFile.d.lua:71 #1',
      { kind: 'boolean' },
    )
  }
  /** 创建使用默认参数的 PackageFile。 */
  public static construct(...args: []): PackageFile
  /** 用 fileName、mode、startOffset 创建 PackageFile。 */
  public static construct(
    ...args: [fileName: string, mode?: number, startOffset?: number]
  ): PackageFile
  public static construct(
    ...args: [] | [fileName: string, mode?: number, startOffset?: number]
  ): PackageFile {
    if (args.length === 0)
      return PackageFile.wrap(
        SdkReturn.check(Raw.PackageFile.new(), 'PackageFile.new .emmylua/PackageFile.d.lua:36 #1', {
          kind: 'PackageFile',
          classes: ['PackageFile'],
        }),
      )
    const [fileName, ...options] = args
    return PackageFile.wrap(
      SdkReturn.check(
        Raw.PackageFile.new(fileName, ...options),
        'PackageFile.new .emmylua/PackageFile.d.lua:34 #1',
        { kind: 'PackageFile', classes: ['PackageFile'] },
      ),
    )
  }
  /** 名称的哈希值。 */
  public get nameHash(): StringHash {
    const hash = this.native.nameHash
    return typeof hash === 'string' ? StringHash.create(hash) : StringHash.wrap(hash)
  }

  /** Return PackageFile name hash. */
  public GetNameHash(): StringHash {
    const hash = SdkReturn.check(
      this.native.GetNameHash(),
      'PackageFile:GetNameHash .emmylua/PackageFile.d.lua:56 #1',
      {
        kind: 'union',
        alternatives: [{ kind: 'StringHash', classes: ['StringHash'] }, { kind: 'string' }],
      },
    )
    return typeof hash === 'string' ? StringHash.create(hash) : StringHash.wrap(hash)
  }

  /** 创建使用默认参数的 PackageFile。 */
  public static create(...args: []): PackageFile
  /** 用 fileName、mode、startOffset 创建 PackageFile。 */
  public static create(
    ...args: [fileName: string, mode?: number, startOffset?: number]
  ): PackageFile
  public static create(
    ...args: [] | [fileName: string, mode?: number, startOffset?: number]
  ): PackageFile {
    if (args.length === 0)
      return PackageFile.wrap(
        SdkReturn.check(Raw.PackageFile(), 'PackageFile .emmylua/PackageFile.d.lua:24 #1', {
          kind: 'PackageFile',
          classes: ['PackageFile'],
        }),
      )
    const [fileName, ...options] = args
    return PackageFile.wrap(
      SdkReturn.check(
        Raw.PackageFile(fileName, ...options),
        'PackageFile .emmylua/PackageFile.d.lua:23 #1',
        { kind: 'PackageFile', classes: ['PackageFile'] },
      ),
    )
  }
}

/**
 * Render target info，用于访问引擎资源数据。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class RenderTargetInfo {
  declare private readonly __RenderTargetInfo: never
  /** @internal */
  public readonly native: Raw.RenderTargetInfo
  private constructor(value: Raw.RenderTargetInfo) {
    this.native = value
  }
  /** @internal */
  public static wrap(value: Raw.RenderTargetInfo): RenderTargetInfo {
    return new RenderTargetInfo(value)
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
    return Vector2.wrap(this.native.size)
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
    SdkReturn.check(result, 'RenderTargetInfo:Load .emmylua/RenderPath.d.lua:128 #1', {
      kind: 'nil',
    })
  }
  /** 创建使用默认参数的 RenderTargetInfo。 */
  public static construct(): RenderTargetInfo {
    return RenderTargetInfo.wrap(
      SdkReturn.check(
        Raw.RenderTargetInfo.new(),
        'RenderTargetInfo.new .emmylua/RenderPath.d.lua:124 #1',
        { kind: 'RenderTargetInfo', classes: ['RenderTargetInfo'] },
      ),
    )
  }

  /** 创建使用默认参数的 RenderTargetInfo。 */
  public static create(): RenderTargetInfo {
    return RenderTargetInfo.wrap(
      SdkReturn.check(Raw.RenderTargetInfo(), 'RenderTargetInfo .emmylua/RenderPath.d.lua:108 #1', {
        kind: 'RenderTargetInfo',
        classes: ['RenderTargetInfo'],
      }),
    )
  }
}

/**
 * Render path command，用于访问引擎资源数据。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class RenderPathCommand {
  declare private readonly __RenderPathCommand: never
  /** @internal */
  public readonly native: Raw.RenderPathCommand
  private constructor(value: Raw.RenderPathCommand) {
    this.native = value
  }
  /** @internal */
  public static wrap(value: Raw.RenderPathCommand): RenderPathCommand {
    return new RenderPathCommand(value)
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
    return Color.wrap(this.native.clearColor)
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
    SdkReturn.check(result, 'RenderPathCommand:Load .emmylua/RenderPath.d.lua:163 #1', {
      kind: 'nil',
    })
  }
  /** Set RenderPathCommand texture name. */
  public SetTextureName(unit: number, name: string): void {
    const [result] = this.native.SetTextureName(unit, name)
    SdkReturn.check(result, 'RenderPathCommand:SetTextureName .emmylua/RenderPath.d.lua:168 #1', {
      kind: 'nil',
    })
  }
  /** Set RenderPathCommand builtin texture. */
  public SetBuiltinTexture(unit: number, texture: number): void {
    const [result] = this.native.SetBuiltinTexture(unit, texture)
    SdkReturn.check(
      result,
      'RenderPathCommand:SetBuiltinTexture .emmylua/RenderPath.d.lua:173 #1',
      {
        kind: 'nil',
      },
    )
  }
  /** Set RenderPathCommand input. */
  public SetInput(
    semantic: string,
    name: string,
    ...options: [typeValue?: number, optional?: boolean]
  ): void {
    const [result] = this.native.SetInput(semantic, name, ...options)
    SdkReturn.check(result, 'RenderPathCommand:SetInput .emmylua/RenderPath.d.lua:180 #1', {
      kind: 'nil',
    })
  }
  /** Remove RenderPathCommand input. */
  public RemoveInput(semantic: string): void {
    const [result] = this.native.RemoveInput(semantic)
    SdkReturn.check(result, 'RenderPathCommand:RemoveInput .emmylua/RenderPath.d.lua:184 #1', {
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
    SdkReturn.check(
      result,
      'RenderPathCommand:SetConditionalShaderDefines .emmylua/RenderPath.d.lua:190 #1',
      { kind: 'nil' },
    )
  }
  /** Remove RenderPathCommand shader parameter. */
  public RemoveShaderParameter(name: string): void {
    const [result] = this.native.RemoveShaderParameter(name)
    SdkReturn.check(
      result,
      'RenderPathCommand:RemoveShaderParameter .emmylua/RenderPath.d.lua:199 #1',
      { kind: 'nil' },
    )
  }
  /** Set RenderPathCommand number of outputs. */
  public SetNumOutputs(num: number): void {
    const [result] = this.native.SetNumOutputs(num)
    SdkReturn.check(result, 'RenderPathCommand:SetNumOutputs .emmylua/RenderPath.d.lua:203 #1', {
      kind: 'nil',
    })
  }
  /** Set RenderPathCommand output. */
  public SetOutput(index: number, name: string, face: number): void {
    const [result] = this.native.SetOutput(index, name, face)
    SdkReturn.check(result, 'RenderPathCommand:SetOutput .emmylua/RenderPath.d.lua:209 #1', {
      kind: 'nil',
    })
  }
  /** Set RenderPathCommand output name. */
  public SetOutputName(index: number, name: string): void {
    const [result] = this.native.SetOutputName(index, name)
    SdkReturn.check(result, 'RenderPathCommand:SetOutputName .emmylua/RenderPath.d.lua:214 #1', {
      kind: 'nil',
    })
  }
  /** Set RenderPathCommand output face. */
  public SetOutputFace(index: number, face: number): void {
    const [result] = this.native.SetOutputFace(index, face)
    SdkReturn.check(result, 'RenderPathCommand:SetOutputFace .emmylua/RenderPath.d.lua:219 #1', {
      kind: 'nil',
    })
  }
  /** Set RenderPathCommand depth stencil name. */
  public SetDepthStencilName(name: string): void {
    const [result] = this.native.SetDepthStencilName(name)
    SdkReturn.check(
      result,
      'RenderPathCommand:SetDepthStencilName .emmylua/RenderPath.d.lua:223 #1',
      { kind: 'nil' },
    )
  }
  /** Return RenderPathCommand texture name. */
  public GetTextureName(unit: number): string {
    return SdkReturn.check(
      this.native.GetTextureName(unit),
      'RenderPathCommand:GetTextureName .emmylua/RenderPath.d.lua:227 #1',
      { kind: 'string' },
    )
  }
  /** Return RenderPathCommand builtin texture. */
  public GetBuiltinTexture(unit: number): number {
    return SdkReturn.check(
      this.native.GetBuiltinTexture(unit),
      'RenderPathCommand:GetBuiltinTexture .emmylua/RenderPath.d.lua:231 #1',
      { kind: 'integer' },
    )
  }
  /** Return RenderPathCommand shader parameter. */
  public GetShaderParameter(name: string): Variant {
    return Variant.wrap(
      SdkReturn.check(
        this.native.GetShaderParameter(name),
        'RenderPathCommand:GetShaderParameter .emmylua/RenderPath.d.lua:235 #1',
        { kind: 'Variant', classes: ['Variant'] },
      ),
    )
  }
  /** Return RenderPathCommand number of outputs. */
  public GetNumOutputs(): number {
    return SdkReturn.check(
      this.native.GetNumOutputs(),
      'RenderPathCommand:GetNumOutputs .emmylua/RenderPath.d.lua:238 #1',
      { kind: 'integer' },
    )
  }
  /** Return RenderPathCommand output name. */
  public GetOutputName(index: number): string {
    return SdkReturn.check(
      this.native.GetOutputName(index),
      'RenderPathCommand:GetOutputName .emmylua/RenderPath.d.lua:242 #1',
      { kind: 'string' },
    )
  }
  /** Return RenderPathCommand output face. */
  public GetOutputFace(index: number): number {
    return SdkReturn.check(
      this.native.GetOutputFace(index),
      'RenderPathCommand:GetOutputFace .emmylua/RenderPath.d.lua:246 #1',
      { kind: 'integer' },
    )
  }
  /** Return RenderPathCommand depth stencil name. */
  public GetDepthStencilName(): string {
    return SdkReturn.check(
      this.native.GetDepthStencilName(),
      'RenderPathCommand:GetDepthStencilName .emmylua/RenderPath.d.lua:249 #1',
      { kind: 'string' },
    )
  }
  /** 创建使用默认参数的 RenderPathCommand。 */
  public static construct(): RenderPathCommand {
    return RenderPathCommand.wrap(
      SdkReturn.check(
        Raw.RenderPathCommand.new(),
        'RenderPathCommand.new .emmylua/RenderPath.d.lua:159 #1',
        { kind: 'RenderPathCommand', classes: ['RenderPathCommand'] },
      ),
    )
  }
  /** Set RenderPathCommand shader parameter. */
  public SetShaderParameter(name: string, value: Variant): void {
    const [result] = this.native.SetShaderParameter(name, value.native)
    SdkReturn.check(
      result,
      'RenderPathCommand:SetShaderParameter .emmylua/RenderPath.d.lua:195 #1',
      { kind: 'nil' },
    )
  }

  /** 创建使用默认参数的 RenderPathCommand。 */
  public static create(): RenderPathCommand {
    return RenderPathCommand.wrap(
      SdkReturn.check(
        Raw.RenderPathCommand(),
        'RenderPathCommand .emmylua/RenderPath.d.lua:133 #1',
        {
          kind: 'RenderPathCommand',
          classes: ['RenderPathCommand'],
        },
      ),
    )
  }
}

/**
 * 控制视口的渲染目标和绘制命令顺序。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class RenderPath {
  declare private readonly __RenderPath: never
  /** @internal */
  public readonly native: Raw.RenderPath
  private constructor(value: Raw.RenderPath) {
    this.native = value
  }
  /** @internal */
  public static wrap(value: Raw.RenderPath): RenderPath {
    return new RenderPath(value)
  }
  /** 创建当前对象的副本。 */
  public Clone(): RenderPath {
    return RenderPath.wrap(
      SdkReturn.check(this.native.Clone(), 'RenderPath:Clone .emmylua/RenderPath.d.lua:256 #1', {
        kind: 'RenderPath',
        classes: ['RenderPath'],
      }),
    )
  }
  /** 从指定数据源加载对象内容。 */
  public Load(file: XMLFile): boolean {
    return SdkReturn.check(
      this.native.Load(file.native),
      'RenderPath:Load .emmylua/RenderPath.d.lua:260 #1',
      { kind: 'boolean' },
    )
  }
  /** 将新内容追加到现有数据的末尾。 */
  public Append(file: XMLFile): boolean {
    return SdkReturn.check(
      this.native.Append(file.native),
      'RenderPath:Append .emmylua/RenderPath.d.lua:264 #1',
      { kind: 'boolean' },
    )
  }
  /** 启用或停用当前对象。 */
  public SetEnabled(tag: string, active: boolean): void {
    const [result] = this.native.SetEnabled(tag, active)
    SdkReturn.check(result, 'RenderPath:SetEnabled .emmylua/RenderPath.d.lua:269 #1', {
      kind: 'nil',
    })
  }
  /** 检查当前对象是否启用。 */
  public IsEnabled(tag: string): boolean {
    return SdkReturn.check(
      this.native.IsEnabled(tag),
      'RenderPath:IsEnabled .emmylua/RenderPath.d.lua:273 #1',
      { kind: 'boolean' },
    )
  }
  /** Check whether RenderPath is added. */
  public IsAdded(tag: string): boolean {
    return SdkReturn.check(
      this.native.IsAdded(tag),
      'RenderPath:IsAdded .emmylua/RenderPath.d.lua:277 #1',
      { kind: 'boolean' },
    )
  }
  /** Toggle RenderPath enabled. */
  public ToggleEnabled(tag: string): void {
    const [result] = this.native.ToggleEnabled(tag)
    SdkReturn.check(result, 'RenderPath:ToggleEnabled .emmylua/RenderPath.d.lua:281 #1', {
      kind: 'nil',
    })
  }
  /** Set RenderPath render target. */
  public SetRenderTarget(index: number, info: RenderTargetInfo): void {
    const [result] = this.native.SetRenderTarget(index, info.native)
    SdkReturn.check(result, 'RenderPath:SetRenderTarget .emmylua/RenderPath.d.lua:286 #1', {
      kind: 'nil',
    })
  }
  /** Add RenderPath render target. */
  public AddRenderTarget(info: RenderTargetInfo): void {
    const [result] = this.native.AddRenderTarget(info.native)
    SdkReturn.check(result, 'RenderPath:AddRenderTarget .emmylua/RenderPath.d.lua:290 #1', {
      kind: 'nil',
    })
  }
  /** Remove RenderPath render target. */
  public RemoveRenderTarget(name: string): void {
    const [result] = this.native.RemoveRenderTarget(name)
    SdkReturn.check(result, 'RenderPath:RemoveRenderTarget .emmylua/RenderPath.d.lua:294 #1', {
      kind: 'nil',
    })
  }
  /** Remove RenderPath render targets. */
  public RemoveRenderTargets(tag: string): void {
    const [result] = this.native.RemoveRenderTargets(tag)
    SdkReturn.check(result, 'RenderPath:RemoveRenderTargets .emmylua/RenderPath.d.lua:302 #1', {
      kind: 'nil',
    })
  }
  /** Set RenderPath command. */
  public SetCommand(index: number, command: RenderPathCommand): void {
    const [result] = this.native.SetCommand(index, command.native)
    SdkReturn.check(result, 'RenderPath:SetCommand .emmylua/RenderPath.d.lua:307 #1', {
      kind: 'nil',
    })
  }
  /** Add RenderPath command. */
  public AddCommand(command: RenderPathCommand): void {
    const [result] = this.native.AddCommand(command.native)
    SdkReturn.check(result, 'RenderPath:AddCommand .emmylua/RenderPath.d.lua:311 #1', {
      kind: 'nil',
    })
  }
  /** Insert RenderPath command. */
  public InsertCommand(index: number, command: RenderPathCommand): void {
    const [result] = this.native.InsertCommand(index, command.native)
    SdkReturn.check(result, 'RenderPath:InsertCommand .emmylua/RenderPath.d.lua:316 #1', {
      kind: 'nil',
    })
  }
  /** Remove RenderPath command. */
  public RemoveCommand(index: number): void {
    const [result] = this.native.RemoveCommand(index)
    SdkReturn.check(result, 'RenderPath:RemoveCommand .emmylua/RenderPath.d.lua:320 #1', {
      kind: 'nil',
    })
  }
  /** Remove RenderPath commands. */
  public RemoveCommands(tag: string): void {
    const [result] = this.native.RemoveCommands(tag)
    SdkReturn.check(result, 'RenderPath:RemoveCommands .emmylua/RenderPath.d.lua:324 #1', {
      kind: 'nil',
    })
  }
  /** Return RenderPath number of render targets. */
  public GetNumRenderTargets(): number {
    return SdkReturn.check(
      this.native.GetNumRenderTargets(),
      'RenderPath:GetNumRenderTargets .emmylua/RenderPath.d.lua:332 #1',
      { kind: 'integer' },
    )
  }
  /** Return RenderPath number of commands. */
  public GetNumCommands(): number {
    return SdkReturn.check(
      this.native.GetNumCommands(),
      'RenderPath:GetNumCommands .emmylua/RenderPath.d.lua:335 #1',
      { kind: 'integer' },
    )
  }
  /** Return RenderPath command. */
  public GetCommand(index: number): RenderPathCommand {
    return RenderPathCommand.wrap(
      SdkReturn.check(
        this.native.GetCommand(index),
        'RenderPath:GetCommand .emmylua/RenderPath.d.lua:339 #1',
        { kind: 'RenderPathCommand', classes: ['RenderPathCommand'] },
      ),
    )
  }
  /** Return RenderPath shader parameter. */
  public GetShaderParameter(name: string): Variant {
    return Variant.wrap(
      SdkReturn.check(
        this.native.GetShaderParameter(name),
        'RenderPath:GetShaderParameter .emmylua/RenderPath.d.lua:343 #1',
        { kind: 'Variant', classes: ['Variant'] },
      ),
    )
  }
  /** Remove RenderPath render target by index. */
  public RemoveRenderTargetByIndex(index: number): void {
    const [result] = this.native.RemoveRenderTarget(index)
    SdkReturn.check(result, 'RenderPath:RemoveRenderTarget .emmylua/RenderPath.d.lua:298 #1', {
      kind: 'nil',
    })
  }

  /** Set RenderPath shader parameter. */
  public SetShaderParameter(name: string, value: Variant): void {
    const [result] = this.native.SetShaderParameter(name, value.native)
    SdkReturn.check(result, 'RenderPath:SetShaderParameter .emmylua/RenderPath.d.lua:329 #1', {
      kind: 'nil',
    })
  }
}

/**
 * 按指定的数据类型写入输出流。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class Serializer {
  declare private readonly __Serializer: never
  /** @internal */
  public readonly native: Raw.Serializer
  private constructor(value: Raw.Serializer) {
    this.native = value
  }
  /** @internal */
  public static wrap(value: Raw.Serializer): Serializer {
    return new Serializer(value)
  }
  /** 将给定缓冲区的内容写入输出流。 */
  public Write(buffer: VectorBuffer): number {
    return SdkReturn.check(
      this.native.Write(buffer.native),
      'Serializer:Write .emmylua/Serializer.d.lua:9 #1',
      { kind: 'integer' },
    )
  }
  /** Write int to Serializer. */
  public WriteInt(value: number): boolean {
    return SdkReturn.check(
      this.native.WriteInt(value),
      'Serializer:WriteInt .emmylua/Serializer.d.lua:13 #1',
      { kind: 'boolean' },
    )
  }
  /** Write int64 to Serializer. */
  public WriteInt64(value: number): boolean {
    return SdkReturn.check(
      this.native.WriteInt64(value),
      'Serializer:WriteInt64 .emmylua/Serializer.d.lua:17 #1',
      { kind: 'boolean' },
    )
  }
  /** Write short to Serializer. */
  public WriteShort(value: number): boolean {
    return SdkReturn.check(
      this.native.WriteShort(value),
      'Serializer:WriteShort .emmylua/Serializer.d.lua:21 #1',
      { kind: 'boolean' },
    )
  }
  /** Write byte to Serializer. */
  public WriteByte(value: number): boolean {
    return SdkReturn.check(
      this.native.WriteByte(value),
      'Serializer:WriteByte .emmylua/Serializer.d.lua:25 #1',
      { kind: 'boolean' },
    )
  }
  /** Write U int to Serializer. */
  public WriteUInt(value: number): boolean {
    return SdkReturn.check(
      this.native.WriteUInt(value),
      'Serializer:WriteUInt .emmylua/Serializer.d.lua:29 #1',
      { kind: 'boolean' },
    )
  }
  /** Write U int64 to Serializer. */
  public WriteUInt64(value: number): boolean {
    return SdkReturn.check(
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
    return SdkReturn.check(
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
    return SdkReturn.check(
      this.native.WriteUByte(value),
      'Serializer:WriteUByte .emmylua/Serializer.d.lua:41 #1',
      { kind: 'boolean' },
    )
  }
  /** Write bool to Serializer. */
  public WriteBool(value: boolean): boolean {
    return SdkReturn.check(
      this.native.WriteBool(value),
      'Serializer:WriteBool .emmylua/Serializer.d.lua:45 #1',
      { kind: 'boolean' },
    )
  }
  /** Write float to Serializer. */
  public WriteFloat(value: number): boolean {
    return SdkReturn.check(
      this.native.WriteFloat(value),
      'Serializer:WriteFloat .emmylua/Serializer.d.lua:49 #1',
      { kind: 'boolean' },
    )
  }
  /** Write double to Serializer. */
  public WriteDouble(value: number): boolean {
    return SdkReturn.check(
      this.native.WriteDouble(value),
      'Serializer:WriteDouble .emmylua/Serializer.d.lua:53 #1',
      { kind: 'boolean' },
    )
  }
  /** Write integer rect to Serializer. */
  public WriteIntRect(value: IntRect): boolean {
    return SdkReturn.check(
      this.native.WriteIntRect(value.native),
      'Serializer:WriteIntRect .emmylua/Serializer.d.lua:57 #1',
      { kind: 'boolean' },
    )
  }
  /** Write integer vector2 to Serializer. */
  public WriteIntVector2(value: IntVector2): boolean {
    return SdkReturn.check(
      this.native.WriteIntVector2(value.native),
      'Serializer:WriteIntVector2 .emmylua/Serializer.d.lua:61 #1',
      { kind: 'boolean' },
    )
  }
  /** Write integer vector3 to Serializer. */
  public WriteIntVector3(value: IntVector3): boolean {
    return SdkReturn.check(
      this.native.WriteIntVector3(value.native),
      'Serializer:WriteIntVector3 .emmylua/Serializer.d.lua:65 #1',
      { kind: 'boolean' },
    )
  }
  /** Write rect to Serializer. */
  public WriteRect(value: Rect): boolean {
    return SdkReturn.check(
      this.native.WriteRect(value.native),
      'Serializer:WriteRect .emmylua/Serializer.d.lua:69 #1',
      { kind: 'boolean' },
    )
  }
  /** Write vector2 to Serializer. */
  public WriteVector2(value: Vector2): boolean {
    return SdkReturn.check(
      this.native.WriteVector2(value.native),
      'Serializer:WriteVector2 .emmylua/Serializer.d.lua:73 #1',
      { kind: 'boolean' },
    )
  }
  /** Write vector3 to Serializer. */
  public WriteVector3(value: Vector3): boolean {
    return SdkReturn.check(
      this.native.WriteVector3(value.native),
      'Serializer:WriteVector3 .emmylua/Serializer.d.lua:77 #1',
      { kind: 'boolean' },
    )
  }
  /** Write packed vector3 to Serializer. */
  public WritePackedVector3(value: Vector3, maxAbsCoord: number): boolean {
    return SdkReturn.check(
      this.native.WritePackedVector3(value.native, maxAbsCoord),
      'Serializer:WritePackedVector3 .emmylua/Serializer.d.lua:82 #1',
      { kind: 'boolean' },
    )
  }
  /** Write vector4 to Serializer. */
  public WriteVector4(value: Vector4): boolean {
    return SdkReturn.check(
      this.native.WriteVector4(value.native),
      'Serializer:WriteVector4 .emmylua/Serializer.d.lua:86 #1',
      { kind: 'boolean' },
    )
  }
  /** Write quaternion to Serializer. */
  public WriteQuaternion(value: Quaternion): boolean {
    return SdkReturn.check(
      this.native.WriteQuaternion(value.native),
      'Serializer:WriteQuaternion .emmylua/Serializer.d.lua:90 #1',
      { kind: 'boolean' },
    )
  }
  /** Write packed quaternion to Serializer. */
  public WritePackedQuaternion(value: Quaternion): boolean {
    return SdkReturn.check(
      this.native.WritePackedQuaternion(value.native),
      'Serializer:WritePackedQuaternion .emmylua/Serializer.d.lua:94 #1',
      { kind: 'boolean' },
    )
  }
  /** Write matrix3 to Serializer. */
  public WriteMatrix3(value: Matrix3): boolean {
    return SdkReturn.check(
      this.native.WriteMatrix3(value.native),
      'Serializer:WriteMatrix3 .emmylua/Serializer.d.lua:98 #1',
      { kind: 'boolean' },
    )
  }
  /** Write matrix3x4 to Serializer. */
  public WriteMatrix3x4(value: Matrix3x4): boolean {
    return SdkReturn.check(
      this.native.WriteMatrix3x4(value.native),
      'Serializer:WriteMatrix3x4 .emmylua/Serializer.d.lua:102 #1',
      { kind: 'boolean' },
    )
  }
  /** Write matrix4 to Serializer. */
  public WriteMatrix4(value: Matrix4): boolean {
    return SdkReturn.check(
      this.native.WriteMatrix4(value.native),
      'Serializer:WriteMatrix4 .emmylua/Serializer.d.lua:106 #1',
      { kind: 'boolean' },
    )
  }
  /** Write color to Serializer. */
  public WriteColor(value: Color): boolean {
    return SdkReturn.check(
      this.native.WriteColor(value.native),
      'Serializer:WriteColor .emmylua/Serializer.d.lua:110 #1',
      { kind: 'boolean' },
    )
  }
  /** Write bounding box to Serializer. */
  public WriteBoundingBox(value: BoundingBox): boolean {
    return SdkReturn.check(
      this.native.WriteBoundingBox(value.native),
      'Serializer:WriteBoundingBox .emmylua/Serializer.d.lua:114 #1',
      { kind: 'boolean' },
    )
  }
  /** Write string to Serializer. */
  public WriteString(value: string): boolean {
    return SdkReturn.check(
      this.native.WriteString(value),
      'Serializer:WriteString .emmylua/Serializer.d.lua:118 #1',
      { kind: 'boolean' },
    )
  }
  /** Write file ID to Serializer. */
  public WriteFileID(value: string): boolean {
    return SdkReturn.check(
      this.native.WriteFileID(value),
      'Serializer:WriteFileID .emmylua/Serializer.d.lua:122 #1',
      { kind: 'boolean' },
    )
  }
  /** Write buffer to Serializer. */
  public WriteBuffer(buffer: VectorBuffer): boolean {
    return SdkReturn.check(
      this.native.WriteBuffer(buffer.native),
      'Serializer:WriteBuffer .emmylua/Serializer.d.lua:130 #1',
      { kind: 'boolean' },
    )
  }
  /** Write resource ref to Serializer. */
  public WriteResourceRef(value: ResourceRef): boolean {
    return SdkReturn.check(
      this.native.WriteResourceRef(value.native),
      'Serializer:WriteResourceRef .emmylua/Serializer.d.lua:134 #1',
      { kind: 'boolean' },
    )
  }
  /** Write resource ref list to Serializer. */
  public WriteResourceRefList(value: ResourceRefList): boolean {
    return SdkReturn.check(
      this.native.WriteResourceRefList(value.native),
      'Serializer:WriteResourceRefList .emmylua/Serializer.d.lua:138 #1',
      { kind: 'boolean' },
    )
  }
  /** Write variant map to Serializer. */
  public WriteVariantMap(value: VariantMap): boolean {
    return SdkReturn.check(
      this.native.WriteVariantMap(value.native),
      'Serializer:WriteVariantMap .emmylua/Serializer.d.lua:154 #1',
      { kind: 'boolean' },
    )
  }
  /** Write VLE to Serializer. */
  public WriteVLE(value: number): boolean {
    return SdkReturn.check(
      this.native.WriteVLE(value),
      'Serializer:WriteVLE .emmylua/Serializer.d.lua:158 #1',
      { kind: 'boolean' },
    )
  }
  /** Write net ID to Serializer. */
  public WriteNetID(value: number): boolean {
    return SdkReturn.check(
      this.native.WriteNetID(value),
      'Serializer:WriteNetID .emmylua/Serializer.d.lua:162 #1',
      { kind: 'boolean' },
    )
  }
  /** Write line to Serializer. */
  public WriteLine(value: string): boolean {
    return SdkReturn.check(
      this.native.WriteLine(value),
      'Serializer:WriteLine .emmylua/Serializer.d.lua:166 #1',
      { kind: 'boolean' },
    )
  }
  /** Write string hash to Serializer. */
  public WriteStringHash(value: string): boolean {
    return SdkReturn.check(
      this.native.WriteStringHash(value),
      'Serializer:WriteStringHash .emmylua/Serializer.d.lua:126 #1',
      { kind: 'boolean' },
    )
  }

  /** Write variant to Serializer. */
  public WriteVariant(value: Variant): boolean {
    return SdkReturn.check(
      this.native.WriteVariant(value.native),
      'Serializer:WriteVariant .emmylua/Serializer.d.lua:142 #1',
      { kind: 'boolean' },
    )
  }

  /** Write variant data to Serializer. */
  public WriteVariantData(value: Variant): boolean {
    return SdkReturn.check(
      this.native.WriteVariantData(value.native),
      'Serializer:WriteVariantData .emmylua/Serializer.d.lua:146 #1',
      { kind: 'boolean' },
    )
  }
  /** Write variant vector to Serializer. */
  public WriteVariantVector(value: ReadonlyArray<Variant>): boolean {
    return SdkReturn.check(
      this.native.WriteVariantVector(value.map((value) => value.native)),
      'Serializer:WriteVariantVector .emmylua/Serializer.d.lua:150 #1',
      { kind: 'boolean' },
    )
  }
}

/**
 * 按写入时的数据类型和次序读取输入流。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class Deserializer {
  declare private readonly __Deserializer: never
  /** @internal */
  public readonly native: Raw.Deserializer
  private constructor(value: Raw.Deserializer) {
    this.native = value
  }
  /** @internal */
  public static wrap(value: Raw.Deserializer): Deserializer {
    return new Deserializer(value)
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
    return VectorBuffer.wrap(
      SdkReturn.check(
        this.native.Read(size),
        'Deserializer:Read .emmylua/Deserializer.d.lua:14 #1',
        { kind: 'VectorBuffer', classes: ['VectorBuffer'] },
      ),
    )
  }
  /** 把读写或播放位置移动到指定位置。 */
  public Seek(position: number): number {
    return SdkReturn.check(
      this.native.Seek(position),
      'Deserializer:Seek .emmylua/Deserializer.d.lua:18 #1',
      { kind: 'integer' },
    )
  }
  /** 相对当前字节位置移动读写指针。 */
  public SeekRelative(delta: number): number {
    return SdkReturn.check(
      this.native.SeekRelative(delta),
      'Deserializer:SeekRelative .emmylua/Deserializer.d.lua:22 #1',
      { kind: 'integer' },
    )
  }
  /** 返回当前对象的名称。 */
  public GetName(): string {
    return SdkReturn.check(
      this.native.GetName(),
      'Deserializer:GetName .emmylua/Deserializer.d.lua:25 #1',
      { kind: 'string' },
    )
  }
  /** Return Deserializer checksum. */
  public GetChecksum(): number {
    return SdkReturn.check(
      this.native.GetChecksum(),
      'Deserializer:GetChecksum .emmylua/Deserializer.d.lua:28 #1',
      { kind: 'integer' },
    )
  }
  /** 返回当前对象的位置。 */
  public GetPosition(): number {
    return SdkReturn.check(
      this.native.GetPosition(),
      'Deserializer:GetPosition .emmylua/Deserializer.d.lua:31 #1',
      { kind: 'integer' },
    )
  }
  /** 返回当前的字节偏移量。 */
  public Tell(): number {
    return SdkReturn.check(
      this.native.Tell(),
      'Deserializer:Tell .emmylua/Deserializer.d.lua:34 #1',
      { kind: 'integer' },
    )
  }
  /** 返回当前大小。 */
  public GetSize(): number {
    return SdkReturn.check(
      this.native.GetSize(),
      'Deserializer:GetSize .emmylua/Deserializer.d.lua:37 #1',
      { kind: 'integer' },
    )
  }
  /** Check whether Deserializer is eof. */
  public IsEof(): boolean {
    return SdkReturn.check(
      this.native.IsEof(),
      'Deserializer:IsEof .emmylua/Deserializer.d.lua:40 #1',
      { kind: 'boolean' },
    )
  }
  /** Read int from Deserializer. */
  public ReadInt(): number {
    return SdkReturn.check(
      this.native.ReadInt(),
      'Deserializer:ReadInt .emmylua/Deserializer.d.lua:43 #1',
      { kind: 'integer' },
    )
  }
  /** Read int64 from Deserializer. */
  public ReadInt64(): number {
    return SdkReturn.check(
      this.native.ReadInt64(),
      'Deserializer:ReadInt64 .emmylua/Deserializer.d.lua:46 #1',
      { kind: 'integer' },
    )
  }
  /** Read short from Deserializer. */
  public ReadShort(): number {
    return SdkReturn.check(
      this.native.ReadShort(),
      'Deserializer:ReadShort .emmylua/Deserializer.d.lua:49 #1',
      { kind: 'integer' },
    )
  }
  /** Read byte from Deserializer. */
  public ReadByte(): number {
    return SdkReturn.check(
      this.native.ReadByte(),
      'Deserializer:ReadByte .emmylua/Deserializer.d.lua:52 #1',
      { kind: 'integer' },
    )
  }
  /** Read U int from Deserializer. */
  public ReadUInt(): number {
    return SdkReturn.check(
      this.native.ReadUInt(),
      'Deserializer:ReadUInt .emmylua/Deserializer.d.lua:55 #1',
      { kind: 'integer' },
    )
  }
  /** Read U int64 from Deserializer. */
  public ReadUInt64(): number {
    return SdkReturn.check(
      this.native.ReadUInt64(),
      'Deserializer:ReadUInt64 .emmylua/Deserializer.d.lua:58 #1',
      { kind: 'integer' },
    )
  }
  /** Read U short from Deserializer. */
  public ReadUShort(): number {
    return SdkReturn.check(
      this.native.ReadUShort(),
      'Deserializer:ReadUShort .emmylua/Deserializer.d.lua:61 #1',
      { kind: 'integer' },
    )
  }
  /** Read U byte from Deserializer. */
  public ReadUByte(): number {
    return SdkReturn.check(
      this.native.ReadUByte(),
      'Deserializer:ReadUByte .emmylua/Deserializer.d.lua:64 #1',
      { kind: 'number' },
    )
  }
  /** Read bool from Deserializer. */
  public ReadBool(): boolean {
    return SdkReturn.check(
      this.native.ReadBool(),
      'Deserializer:ReadBool .emmylua/Deserializer.d.lua:67 #1',
      { kind: 'boolean' },
    )
  }
  /** Read float from Deserializer. */
  public ReadFloat(): number {
    return SdkReturn.check(
      this.native.ReadFloat(),
      'Deserializer:ReadFloat .emmylua/Deserializer.d.lua:70 #1',
      { kind: 'number' },
    )
  }
  /** Read double from Deserializer. */
  public ReadDouble(): number {
    return SdkReturn.check(
      this.native.ReadDouble(),
      'Deserializer:ReadDouble .emmylua/Deserializer.d.lua:73 #1',
      { kind: 'number' },
    )
  }
  /** Read integer rect from Deserializer. */
  public ReadIntRect(): IntRect {
    return IntRect.wrap(
      SdkReturn.check(
        this.native.ReadIntRect(),
        'Deserializer:ReadIntRect .emmylua/Deserializer.d.lua:76 #1',
        { kind: 'IntRect', classes: ['IntRect'] },
      ),
    )
  }
  /** Read integer vector2 from Deserializer. */
  public ReadIntVector2(): IntVector2 {
    return IntVector2.wrap(
      SdkReturn.check(
        this.native.ReadIntVector2(),
        'Deserializer:ReadIntVector2 .emmylua/Deserializer.d.lua:79 #1',
        { kind: 'IntVector2', classes: ['IntVector2'] },
      ),
    )
  }
  /** Read integer vector3 from Deserializer. */
  public ReadIntVector3(): IntVector3 {
    return IntVector3.wrap(
      SdkReturn.check(
        this.native.ReadIntVector3(),
        'Deserializer:ReadIntVector3 .emmylua/Deserializer.d.lua:82 #1',
        { kind: 'IntVector3', classes: ['IntVector3'] },
      ),
    )
  }
  /** Read rect from Deserializer. */
  public ReadRect(): Rect {
    return Rect.wrap(
      SdkReturn.check(
        this.native.ReadRect(),
        'Deserializer:ReadRect .emmylua/Deserializer.d.lua:85 #1',
        { kind: 'Rect', classes: ['Rect'] },
      ),
    )
  }
  /** Read vector2 from Deserializer. */
  public ReadVector2(): Vector2 {
    return Vector2.wrap(
      SdkReturn.check(
        this.native.ReadVector2(),
        'Deserializer:ReadVector2 .emmylua/Deserializer.d.lua:88 #1',
        { kind: 'Vector2', classes: ['Vector2'] },
      ),
    )
  }
  /** Read vector3 from Deserializer. */
  public ReadVector3(): Vector3 {
    return Vector3.wrap(
      SdkReturn.check(
        this.native.ReadVector3(),
        'Deserializer:ReadVector3 .emmylua/Deserializer.d.lua:91 #1',
        { kind: 'Vector3', classes: ['Vector3'] },
      ),
    )
  }
  /** Read packed vector3 from Deserializer. */
  public ReadPackedVector3(maxAbsCoord: number): Vector3 {
    return Vector3.wrap(
      SdkReturn.check(
        this.native.ReadPackedVector3(maxAbsCoord),
        'Deserializer:ReadPackedVector3 .emmylua/Deserializer.d.lua:95 #1',
        { kind: 'Vector3', classes: ['Vector3'] },
      ),
    )
  }
  /** Read vector4 from Deserializer. */
  public ReadVector4(): Vector4 {
    return Vector4.wrap(
      SdkReturn.check(
        this.native.ReadVector4(),
        'Deserializer:ReadVector4 .emmylua/Deserializer.d.lua:98 #1',
        { kind: 'Vector4', classes: ['Vector4'] },
      ),
    )
  }
  /** Read quaternion from Deserializer. */
  public ReadQuaternion(): Quaternion {
    return Quaternion.wrap(
      SdkReturn.check(
        this.native.ReadQuaternion(),
        'Deserializer:ReadQuaternion .emmylua/Deserializer.d.lua:101 #1',
        { kind: 'Quaternion', classes: ['Quaternion'] },
      ),
    )
  }
  /** Read packed quaternion from Deserializer. */
  public ReadPackedQuaternion(): Quaternion {
    return Quaternion.wrap(
      SdkReturn.check(
        this.native.ReadPackedQuaternion(),
        'Deserializer:ReadPackedQuaternion .emmylua/Deserializer.d.lua:104 #1',
        { kind: 'Quaternion', classes: ['Quaternion'] },
      ),
    )
  }
  /** Read matrix3 from Deserializer. */
  public ReadMatrix3(): Matrix3 {
    return Matrix3.wrap(
      SdkReturn.check(
        this.native.ReadMatrix3(),
        'Deserializer:ReadMatrix3 .emmylua/Deserializer.d.lua:107 #1',
        { kind: 'Matrix3', classes: ['Matrix3'] },
      ),
    )
  }
  /** Read matrix3x4 from Deserializer. */
  public ReadMatrix3x4(): Matrix3x4 {
    return Matrix3x4.wrap(
      SdkReturn.check(
        this.native.ReadMatrix3x4(),
        'Deserializer:ReadMatrix3x4 .emmylua/Deserializer.d.lua:110 #1',
        { kind: 'Matrix3x4', classes: ['Matrix3x4'] },
      ),
    )
  }
  /** Read matrix4 from Deserializer. */
  public ReadMatrix4(): Matrix4 {
    return Matrix4.wrap(
      SdkReturn.check(
        this.native.ReadMatrix4(),
        'Deserializer:ReadMatrix4 .emmylua/Deserializer.d.lua:113 #1',
        { kind: 'Matrix4', classes: ['Matrix4'] },
      ),
    )
  }
  /** Read color from Deserializer. */
  public ReadColor(): Color {
    return Color.wrap(
      SdkReturn.check(
        this.native.ReadColor(),
        'Deserializer:ReadColor .emmylua/Deserializer.d.lua:116 #1',
        { kind: 'Color', classes: ['Color'] },
      ),
    )
  }
  /** Read bounding box from Deserializer. */
  public ReadBoundingBox(): BoundingBox {
    return BoundingBox.wrap(
      SdkReturn.check(
        this.native.ReadBoundingBox(),
        'Deserializer:ReadBoundingBox .emmylua/Deserializer.d.lua:119 #1',
        { kind: 'BoundingBox', classes: ['BoundingBox'] },
      ),
    )
  }
  /** Read string from Deserializer. */
  public ReadString(): string {
    return SdkReturn.check(
      this.native.ReadString(),
      'Deserializer:ReadString .emmylua/Deserializer.d.lua:122 #1',
      { kind: 'string' },
    )
  }
  /** Read file ID from Deserializer. */
  public ReadFileID(): string {
    return SdkReturn.check(
      this.native.ReadFileID(),
      'Deserializer:ReadFileID .emmylua/Deserializer.d.lua:125 #1',
      { kind: 'string' },
    )
  }
  /** Read buffer from Deserializer. */
  public ReadBuffer(): VectorBuffer {
    return VectorBuffer.wrap(
      SdkReturn.check(
        this.native.ReadBuffer(),
        'Deserializer:ReadBuffer .emmylua/Deserializer.d.lua:131 #1',
        { kind: 'VectorBuffer', classes: ['VectorBuffer'] },
      ),
    )
  }
  /** Read resource ref from Deserializer. */
  public ReadResourceRef(): ResourceRef {
    return ResourceRef.wrap(
      SdkReturn.check(
        this.native.ReadResourceRef(),
        'Deserializer:ReadResourceRef .emmylua/Deserializer.d.lua:134 #1',
        { kind: 'ResourceRef', classes: ['ResourceRef'] },
      ),
    )
  }
  /** Read resource ref list from Deserializer. */
  public ReadResourceRefList(): ResourceRefList {
    return ResourceRefList.wrap(
      SdkReturn.check(
        this.native.ReadResourceRefList(),
        'Deserializer:ReadResourceRefList .emmylua/Deserializer.d.lua:137 #1',
        { kind: 'ResourceRefList', classes: ['ResourceRefList'] },
      ),
    )
  }
  /** Read variant from Deserializer. */
  public ReadVariant(): Variant {
    return Variant.wrap(
      SdkReturn.check(
        this.native.ReadVariant(),
        'Deserializer:ReadVariant .emmylua/Deserializer.d.lua:140 #1',
        { kind: 'Variant', classes: ['Variant'] },
      ),
    )
  }
  /** Read variant map from Deserializer. */
  public ReadVariantMap(): VariantMap {
    return VariantMap.wrap(
      SdkReturn.check(
        this.native.ReadVariantMap(),
        'Deserializer:ReadVariantMap .emmylua/Deserializer.d.lua:150 #1',
        { kind: 'VariantMap', classes: ['VariantMap'] },
      ),
    )
  }
  /** Read VLE from Deserializer. */
  public ReadVLE(): number {
    return SdkReturn.check(
      this.native.ReadVLE(),
      'Deserializer:ReadVLE .emmylua/Deserializer.d.lua:153 #1',
      { kind: 'integer' },
    )
  }
  /** Read net ID from Deserializer. */
  public ReadNetID(): number {
    return SdkReturn.check(
      this.native.ReadNetID(),
      'Deserializer:ReadNetID .emmylua/Deserializer.d.lua:156 #1',
      { kind: 'integer' },
    )
  }
  /** Read line from Deserializer. */
  public ReadLine(): string {
    return SdkReturn.check(
      this.native.ReadLine(),
      'Deserializer:ReadLine .emmylua/Deserializer.d.lua:159 #1',
      { kind: 'string' },
    )
  }
  /** Read string hash from Deserializer. */
  public ReadStringHash(): StringHash {
    const hash = SdkReturn.check(
      this.native.ReadStringHash(),
      'Deserializer:ReadStringHash .emmylua/Deserializer.d.lua:128 #1',
      {
        kind: 'union',
        alternatives: [{ kind: 'StringHash', classes: ['StringHash'] }, { kind: 'string' }],
      },
    )
    return typeof hash === 'string' ? StringHash.create(hash) : StringHash.wrap(hash)
  }

  /** Read variant by type from Deserializer. */
  public ReadVariantByType(typeValue: number): Variant {
    return Variant.wrap(
      SdkReturn.check(
        this.native.ReadVariant(typeValue),
        'Deserializer:ReadVariant .emmylua/Deserializer.d.lua:144 #1',
        { kind: 'Variant', classes: ['Variant'] },
      ),
    )
  }
  /** Read variant vector from Deserializer. */
  public ReadVariantVector(): ReadonlyArray<Variant> {
    return SdkReturn.check(
      this.native.ReadVariantVector(),
      'Deserializer:ReadVariantVector .emmylua/Deserializer.d.lua:147 #1',
      { kind: 'array', element: { kind: 'Variant', classes: ['Variant'] } },
    ).map((value) => Variant.wrap(value))
  }
}

/**
 * Svg element，继承自 RefCounted。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class SvgElement {
  declare private readonly __SvgElement: never
  /** 通过父类读取同一引擎对象的继承成员。 */
  public get base(): RefCounted {
    return RefCounted.wrap(this.native)
  }
  /** @internal */
  public readonly native: Raw.SvgElement
  private constructor(value: Raw.SvgElement) {
    this.native = value
  }
  /** @internal */
  public static wrap(value: Raw.SvgElement): SvgElement {
    return new SvgElement(value)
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
    return SvgElement.wrap(this.native.parentElement)
  }
  /** Local script origin, excluding authored transforms; writes use SetTransformOrigin. */
  public get transformOrigin(): Vector2 {
    return Vector2.wrap(this.native.transformOrigin)
  }
  /** Set transform origin for SvgElement. Local script origin, excluding authored transforms; writes use SetTransformOrigin. */
  public set transformOrigin(value: Vector2) {
    this.native.transformOrigin = value.native
  }
  /** Local script translation, excluding authored transforms; writes use SetTranslate. */
  public get translate(): Vector2 {
    return Vector2.wrap(this.native.translate)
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
    return Vector2.wrap(this.native.scale)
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
    return Color.wrap(this.native.color)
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
    return this.native.cubicPathPoints.map((v) => Vector2.wrap(v))
  }
  /** Set cubic path points for SvgElement. Normalized cubic points copied into a Lua array; writes use SetCubicPathPoints with fixed topology. */
  public set cubicPathPoints(value: ReadonlyArray<Vector2>) {
    this.native.cubicPathPoints = value.map((v) => v.native)
  }
  /** Return false after the owning instance is destroyed, unloaded or reloaded. */
  public IsValid(): boolean {
    return SdkReturn.check(this.native.IsValid(), 'SvgElement:IsValid .emmylua/Svg.d.lua:46 #1', {
      kind: 'boolean',
    })
  }
  /** Return the original SVG id. */
  public GetId(): string {
    return SdkReturn.check(this.native.GetId(), 'SvgElement:GetId .emmylua/Svg.d.lua:50 #1', {
      kind: 'string',
    })
  }
  /** Return the parsed SVG tag name; empty after invalidation. */
  public GetTagName(): string {
    return SdkReturn.check(
      this.native.GetTagName(),
      'SvgElement:GetTagName .emmylua/Svg.d.lua:54 #1',
      { kind: 'string' },
    )
  }
  /** Return the local tag name; supported SVG element names have no prefix. */
  public GetLocalName(): string {
    return SdkReturn.check(
      this.native.GetLocalName(),
      'SvgElement:GetLocalName .emmylua/Svg.d.lua:58 #1',
      { kind: 'string' },
    )
  }
  /** 返回包含当前 SVG 元素的父元素，需在非根元素上使用。 */
  public GetParentElement(): SvgElement {
    return SvgElement.wrap(
      SdkReturn.check(
        this.native.GetParentElement(),
        'SvgElement:GetParentElement .emmylua/Svg.d.lua:62 #1',
        { kind: 'SvgElement', classes: ['SvgElement'] },
      ),
    )
  }
  /** Find a descendant within this group or use instance. */
  public GetElementById(id: string): SvgElement {
    return SvgElement.wrap(
      SdkReturn.check(
        this.native.GetElementById(id),
        'SvgElement:GetElementById .emmylua/Svg.d.lua:67 #1',
        { kind: 'SvgElement', classes: ['SvgElement'] },
      ),
    )
  }
  /** Set the local script rotation/scale pivot. */
  public SetTransformOrigin(x: number, y: number): boolean {
    return SdkReturn.check(
      this.native.SetTransformOrigin(x, y),
      'SvgElement:SetTransformOrigin .emmylua/Svg.d.lua:73 #1',
      { kind: 'boolean' },
    )
  }
  /** Return the local script rotation/scale origin, excluding authored transforms; zero after invalidation. */
  public GetTransformOrigin(): Vector2 {
    return Vector2.wrap(
      SdkReturn.check(
        this.native.GetTransformOrigin(),
        'SvgElement:GetTransformOrigin .emmylua/Svg.d.lua:82 #1',
        { kind: 'Vector2', classes: ['Vector2'] },
      ),
    )
  }
  /** Set the local script translation modifier. */
  public SetTranslate(x: number, y: number): boolean {
    return SdkReturn.check(
      this.native.SetTranslate(x, y),
      'SvgElement:SetTranslate .emmylua/Svg.d.lua:88 #1',
      { kind: 'boolean' },
    )
  }
  /** Return the local script translation modifier, excluding authored transforms; zero after invalidation. */
  public GetTranslate(): Vector2 {
    return Vector2.wrap(
      SdkReturn.check(
        this.native.GetTranslate(),
        'SvgElement:GetTranslate .emmylua/Svg.d.lua:97 #1',
        { kind: 'Vector2', classes: ['Vector2'] },
      ),
    )
  }
  /** Set clockwise script rotation in degrees. */
  public SetRotate(degrees: number): boolean {
    return SdkReturn.check(
      this.native.SetRotate(degrees),
      'SvgElement:SetRotate .emmylua/Svg.d.lua:102 #1',
      { kind: 'boolean' },
    )
  }
  /** Return script rotation in degrees, excluding authored transforms; zero after invalidation. */
  public GetRotate(): number {
    return SdkReturn.check(
      this.native.GetRotate(),
      'SvgElement:GetRotate .emmylua/Svg.d.lua:106 #1',
      { kind: 'number' },
    )
  }
  /** Set the local script scale modifier. */
  public SetScale(x: number, y: number): boolean {
    return SdkReturn.check(
      this.native.SetScale(x, y),
      'SvgElement:SetScale .emmylua/Svg.d.lua:112 #1',
      { kind: 'boolean' },
    )
  }
  /** Return the local script scale modifier, excluding authored transforms; one after invalidation. */
  public GetScale(): Vector2 {
    return Vector2.wrap(
      SdkReturn.check(this.native.GetScale(), 'SvgElement:GetScale .emmylua/Svg.d.lua:121 #1', {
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
    return SdkReturn.check(
      this.native.SetTransformOverride(a, b, c, d, e, f),
      'SvgElement:SetTransformOverride .emmylua/Svg.d.lua:131 #1',
      { kind: 'boolean' },
    )
  }
  /** Restore the animated matrix times the script modifier. */
  public ClearTransformOverride(): boolean {
    return SdkReturn.check(
      this.native.ClearTransformOverride(),
      'SvgElement:ClearTransformOverride .emmylua/Svg.d.lua:135 #1',
      { kind: 'boolean' },
    )
  }
  /** Override fill with a solid Color, including descendants that inherit fill. */
  public SetFill(color: Color): boolean {
    return SdkReturn.check(
      this.native.SetFill(color.native),
      'SvgElement:SetFill .emmylua/Svg.d.lua:140 #1',
      { kind: 'boolean' },
    )
  }
  /** Return evaluated paint with symbolic values and fallback preserved; empty after invalidation. */
  public GetFill(): string {
    return SdkReturn.check(this.native.GetFill(), 'SvgElement:GetFill .emmylua/Svg.d.lua:150 #1', {
      kind: 'string',
    })
  }
  /** Override stroke with a finite solid color; invalid input or handles return false without changes. */
  public SetStroke(color: Color): boolean {
    return SdkReturn.check(
      this.native.SetStroke(color.native),
      'SvgElement:SetStroke .emmylua/Svg.d.lua:155 #1',
      { kind: 'boolean' },
    )
  }
  /** Return evaluated stroke paint; empty after invalidation. */
  public GetStroke(): string {
    return SdkReturn.check(
      this.native.GetStroke(),
      'SvgElement:GetStroke .emmylua/Svg.d.lua:164 #1',
      { kind: 'string' },
    )
  }
  /** Override inherited currentColor with a finite solid color; return false without changes on failure. */
  public SetColor(color: Color): boolean {
    return SdkReturn.check(
      this.native.SetColor(color.native),
      'SvgElement:SetColor .emmylua/Svg.d.lua:169 #1',
      { kind: 'boolean' },
    )
  }
  /** Return evaluated currentColor, excluding paint opacity; transparent black after invalidation. */
  public GetColor(): Color {
    return Color.wrap(
      SdkReturn.check(this.native.GetColor(), 'SvgElement:GetColor .emmylua/Svg.d.lua:178 #1', {
        kind: 'Color',
        classes: ['Color'],
      }),
    )
  }
  /** Override stop-color with a finite solid color, clearing currentColor; return false on failure. */
  public SetStopColor(color: Color): boolean {
    return SdkReturn.check(
      this.native.SetStopColor(color.native),
      'SvgElement:SetStopColor .emmylua/Svg.d.lua:183 #1',
      { kind: 'boolean' },
    )
  }
  /** Return evaluated stop-color, preserving currentColor; empty after invalidation. */
  public GetStopColor(): string {
    return SdkReturn.check(
      this.native.GetStopColor(),
      'SvgElement:GetStopColor .emmylua/Svg.d.lua:192 #1',
      { kind: 'string' },
    )
  }
  /** Override stop opacity with a finite value in [0,1]; return false without changes on failure. */
  public SetStopOpacity(value: number): boolean {
    return SdkReturn.check(
      this.native.SetStopOpacity(value),
      'SvgElement:SetStopOpacity .emmylua/Svg.d.lua:197 #1',
      { kind: 'boolean' },
    )
  }
  /** Return evaluated stop opacity, excluding the color's alpha; zero after invalidation. */
  public GetStopOpacity(): number {
    return SdkReturn.check(
      this.native.GetStopOpacity(),
      'SvgElement:GetStopOpacity .emmylua/Svg.d.lua:201 #1',
      { kind: 'number' },
    )
  }
  /** Remove fill override and restore the current animated/inherited value. */
  public ClearFillOverride(): boolean {
    return SdkReturn.check(
      this.native.ClearFillOverride(),
      'SvgElement:ClearFillOverride .emmylua/Svg.d.lua:215 #1',
      { kind: 'boolean' },
    )
  }
  /** Set element/group opacity in [0,1]. */
  public SetOpacity(opacity: number): boolean {
    return SdkReturn.check(
      this.native.SetOpacity(opacity),
      'SvgElement:SetOpacity .emmylua/Svg.d.lua:220 #1',
      { kind: 'boolean' },
    )
  }
  /** Return evaluated element opacity, excluding ancestor group compositing; zero after invalidation. */
  public GetOpacity(): number {
    return SdkReturn.check(
      this.native.GetOpacity(),
      'SvgElement:GetOpacity .emmylua/Svg.d.lua:224 #1',
      { kind: 'number' },
    )
  }
  /** Set subtree display eligibility with inline or none; reject invalid values without changes. */
  public SetDisplay(display: string): boolean {
    return SdkReturn.check(
      this.native.SetDisplay(display),
      'SvgElement:SetDisplay .emmylua/Svg.d.lua:229 #1',
      { kind: 'boolean' },
    )
  }
  /** Return evaluated subtree display eligibility as inline or none; empty after invalidation. */
  public GetDisplay(): string {
    return SdkReturn.check(
      this.native.GetDisplay(),
      'SvgElement:GetDisplay .emmylua/Svg.d.lua:233 #1',
      { kind: 'string' },
    )
  }
  /** Return evaluated visible/hidden, normalizing collapse to hidden; empty after invalidation. */
  public GetVisibility(): string {
    return SdkReturn.check(
      this.native.GetVisibility(),
      'SvgElement:GetVisibility .emmylua/Svg.d.lua:237 #1',
      { kind: 'string' },
    )
  }
  /** Override inherited/animated visibility with visible, hidden or collapse; reject invalid input/handles. */
  public SetVisibility(visibility: string): boolean {
    return SdkReturn.check(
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
    return SdkReturn.check(
      this.native.SetFillOpacity(value),
      'SvgElement:SetFillOpacity .emmylua/Svg.d.lua:308 #1',
      { kind: 'boolean' },
    )
  }
  /** Return the evaluated value; zero after invalidation. */
  public GetFillOpacity(): number {
    return SdkReturn.check(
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
    return SdkReturn.check(
      this.native.SetStrokeOpacity(value),
      'SvgElement:SetStrokeOpacity .emmylua/Svg.d.lua:318 #1',
      { kind: 'boolean' },
    )
  }
  /** Return the evaluated value; zero after invalidation. */
  public GetStrokeOpacity(): number {
    return SdkReturn.check(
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
    return SdkReturn.check(
      this.native.SetStrokeMiterlimit(value),
      'SvgElement:SetStrokeMiterlimit .emmylua/Svg.d.lua:328 #1',
      { kind: 'boolean' },
    )
  }
  /** Return the evaluated value; zero after invalidation. */
  public GetStrokeMiterlimit(): number {
    return SdkReturn.check(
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
    return SdkReturn.check(
      this.native.SetClipPath(value),
      'SvgElement:SetClipPath .emmylua/Svg.d.lua:338 #1',
      { kind: 'boolean' },
    )
  }
  /** Return evaluated none/url(#id), or empty after invalidation; clip-path does not inherit by default. */
  public GetClipPath(): string {
    return SdkReturn.check(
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
    return SdkReturn.check(
      this.native.SetStrokeWidth(value),
      'SvgElement:SetStrokeWidth .emmylua/Svg.d.lua:348 #1',
      { kind: 'boolean' },
    )
  }
  /** Return evaluated stroke width in SVG user units; zero after invalidation. */
  public GetStrokeWidth(): number {
    return SdkReturn.check(
      this.native.GetStrokeWidth(),
      'SvgElement:GetStrokeWidth .emmylua/Svg.d.lua:357 #1',
      { kind: 'number' },
    )
  }
  /** Override dash offset with the same length syntax as stroke width, including negative lengths/percentages. */
  public SetStrokeDashoffset(value: string): boolean {
    return SdkReturn.check(
      this.native.SetStrokeDashoffset(value),
      'SvgElement:SetStrokeDashoffset .emmylua/Svg.d.lua:362 #1',
      { kind: 'boolean' },
    )
  }
  /** Return evaluated dash offset in SVG user units; zero after invalidation. */
  public GetStrokeDashoffset(): number {
    return SdkReturn.check(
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
    return SdkReturn.check(
      this.native.SetStrokeDasharray(value),
      'SvgElement:SetStrokeDasharray .emmylua/Svg.d.lua:377 #1',
      { kind: 'boolean' },
    )
  }
  /** Return a copy of evaluated dash lengths in user units; empty for none or after invalidation. */
  public GetStrokeDasharray(): ReadonlyArray<number> {
    return SdkReturn.check(
      this.native.GetStrokeDasharray(),
      'SvgElement:GetStrokeDasharray .emmylua/Svg.d.lua:387 #1',
      { kind: 'array', element: { kind: 'number' } },
    )
  }
  /** Replace instance line geometry without changing the shared resource. */
  public SetLine(x1: number, y1: number, x2: number, y2: number): boolean {
    return SdkReturn.check(
      this.native.SetLine(x1, y1, x2, y2),
      'SvgElement:SetLine .emmylua/Svg.d.lua:411 #1',
      { kind: 'boolean' },
    )
  }
  /** Return normalized cubic control points in subpath order. */
  public GetCubicPathPoints(): ReadonlyArray<Vector2> {
    return SdkReturn.check(
      this.native.GetCubicPathPoints(),
      'SvgElement:GetCubicPathPoints .emmylua/Svg.d.lua:415 #1',
      { kind: 'array', element: { kind: 'Vector2', classes: ['Vector2'] } },
    ).map((v) => Vector2.wrap(v))
  }
  /** Set points using exactly the current normalized subpath layout. */
  public SetCubicPathPoints(points: ReadonlyArray<Vector2>): boolean {
    return SdkReturn.check(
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
    return SdkReturn.check(
      this.native.BindKeyframes(property, values, keyTimes, duration, loop, ...options),
      'SvgElement:BindKeyframes .emmylua/Svg.d.lua:430 #1',
      { kind: 'boolean' },
    )
  }
  /** Set the local script scale modifier through the scalar setter. */
  public SetScaleByVector2(scale: Vector2): boolean {
    return SdkReturn.check(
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
    return SdkReturn.check(
      this.native.SetTransformOrigin(origin.native),
      'SvgElement:SetTransformOrigin .emmylua/Svg.d.lua:78 #1',
      { kind: 'boolean' },
    )
  }

  /** Set the local script translation modifier through the scalar setter. */
  public SetTranslateVector(translate: Vector2): boolean {
    return SdkReturn.check(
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
    return SdkReturn.check(
      this.native.SetFill(value),
      'SvgElement:SetFill .emmylua/Svg.d.lua:146 #1',
      { kind: 'boolean' },
    )
  }

  /** Override stroke with the same supported syntax as SetFill(String). */
  public SetStrokeText(value: string): boolean {
    return SdkReturn.check(
      this.native.SetStroke(value),
      'SvgElement:SetStroke .emmylua/Svg.d.lua:160 #1',
      { kind: 'boolean' },
    )
  }

  /** Override inherited currentColor with a supported CSS color; CSS-wide keywords are not accepted. */
  public SetColorText(value: string): boolean {
    return SdkReturn.check(
      this.native.SetColor(value),
      'SvgElement:SetColor .emmylua/Svg.d.lua:174 #1',
      { kind: 'boolean' },
    )
  }

  /** Override stop-color with a supported CSS color or currentColor; invalid values are rejected. */
  public SetStopColorText(value: string): boolean {
    return SdkReturn.check(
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
    return SdkReturn.check(
      this.native.SetColorInterpolation(value),
      'SvgElement:SetColorInterpolation .emmylua/Svg.d.lua:207 #1',
      { kind: 'boolean' },
    )
  }

  /** Return evaluated sRGB/linearRGB gradient interpolation; empty after invalidation. */
  public GetColorInterpolation(): 'sRGB' | 'linearRGB' | '' {
    return SdkReturn.check(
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
    return SdkReturn.check(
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
    return SdkReturn.check(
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
    return SdkReturn.check(
      this.native.SetStrokeLinecap(value),
      'SvgElement:SetStrokeLinecap .emmylua/Svg.d.lua:258 #1',
      { kind: 'boolean' },
    )
  }

  /** Return the evaluated value; empty after invalidation. */
  public GetStrokeLinecap(): 'butt' | 'round' | 'square' | '' {
    return SdkReturn.check(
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
    return SdkReturn.check(
      this.native.SetStrokeLinejoin(value),
      'SvgElement:SetStrokeLinejoin .emmylua/Svg.d.lua:268 #1',
      { kind: 'boolean' },
    )
  }

  /** Return the evaluated value; empty after invalidation. */
  public GetStrokeLinejoin(): 'miter' | 'round' | 'bevel' | '' {
    return SdkReturn.check(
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
    return SdkReturn.check(
      this.native.SetFillRule(value),
      'SvgElement:SetFillRule .emmylua/Svg.d.lua:278 #1',
      { kind: 'boolean' },
    )
  }

  /** Return the evaluated value; empty after invalidation. */
  public GetFillRule(): 'nonzero' | 'evenodd' | '' {
    return SdkReturn.check(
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
    return SdkReturn.check(
      this.native.SetClipRule(value),
      'SvgElement:SetClipRule .emmylua/Svg.d.lua:288 #1',
      { kind: 'boolean' },
    )
  }

  /** Return the evaluated value; empty after invalidation. */
  public GetClipRule(): 'nonzero' | 'evenodd' | '' {
    return SdkReturn.check(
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
    return SdkReturn.check(
      this.native.SetPaintOrder(value),
      'SvgElement:SetPaintOrder .emmylua/Svg.d.lua:298 #1',
      { kind: 'boolean' },
    )
  }

  /** Return the evaluated value; empty after invalidation. */
  public GetPaintOrder(): 'fill stroke' | 'stroke fill' | '' {
    return SdkReturn.check(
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
    return SdkReturn.check(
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
    return SdkReturn.check(
      this.native.SetOverflow(value),
      'SvgElement:SetOverflow .emmylua/Svg.d.lua:393 #1',
      { kind: 'boolean' },
    )
  }

  /** Return evaluated visible/hidden overflow; empty after invalidation. */
  public GetOverflow(): 'visible' | 'hidden' | '' {
    return SdkReturn.check(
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
    return SdkReturn.check(
      this.native.ClearStyleOverride(property),
      'SvgElement:ClearStyleOverride .emmylua/Svg.d.lua:403 #1',
      { kind: 'boolean' },
    )
  }
  /** Override stroke width with finite nonnegative SVG user units; return false without changes on failure. */
  public SetStrokeWidthNumber(value: number): boolean {
    return SdkReturn.check(
      this.native.SetStrokeWidth(value),
      'SvgElement:SetStrokeWidth .emmylua/Svg.d.lua:353 #1',
      { kind: 'boolean' },
    )
  }

  /** Override dash offset with finite SVG user units, including negative values; return false on failure. */
  public SetStrokeDashoffsetNumber(value: number): boolean {
    return SdkReturn.check(
      this.native.SetStrokeDashoffset(value),
      'SvgElement:SetStrokeDashoffset .emmylua/Svg.d.lua:367 #1',
      { kind: 'boolean' },
    )
  }
}

/**
 * Svg instance，继承自 Object。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class SvgInstance {
  declare private readonly __SvgInstance: never
  /** 通过父类读取同一引擎对象的继承成员。 */
  public get base(): EngineObject {
    return EngineObject.wrap(this.native)
  }
  /** @internal */
  public readonly native: Raw.SvgInstance
  private constructor(value: Raw.SvgInstance) {
    this.native = value
  }
  /** @internal */
  public static wrap(value: Raw.SvgInstance): SvgInstance {
    return new SvgInstance(value)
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
    return SdkReturn.check(this.native.Load(path), 'SvgInstance:Load .emmylua/Svg.d.lua:446 #1', {
      kind: 'boolean',
    })
  }
  /** Unload and invalidate all existing node handles. */
  public Unload(): void {
    const [result] = this.native.Unload()
    SdkReturn.check(result, 'SvgInstance:Unload .emmylua/Svg.d.lua:450 #1', {
      kind: 'nil',
    })
  }
  /** Advance the playing clock by nonnegative seconds. */
  public Update(dt: number): void {
    const [result] = this.native.Update(dt)
    SdkReturn.check(result, 'SvgInstance:Update .emmylua/Svg.d.lua:455 #1', {
      kind: 'nil',
    })
  }
  /** Evaluate an absolute nonnegative time without changing playback state. */
  public SetCurrentTime(seconds: number): boolean {
    return SdkReturn.check(
      this.native.SetCurrentTime(seconds),
      'SvgInstance:SetCurrentTime .emmylua/Svg.d.lua:460 #1',
      { kind: 'boolean' },
    )
  }
  /** Resume Update-driven playback. */
  public UnpauseAnimations(): void {
    const [result] = this.native.UnpauseAnimations()
    SdkReturn.check(result, 'SvgInstance:UnpauseAnimations .emmylua/Svg.d.lua:464 #1', {
      kind: 'nil',
    })
  }
  /** PauseAnimations clock advancement. */
  public PauseAnimations(): void {
    const [result] = this.native.PauseAnimations()
    SdkReturn.check(result, 'SvgInstance:PauseAnimations .emmylua/Svg.d.lua:468 #1', {
      kind: 'nil',
    })
  }
  /** Set a finite nonnegative playback multiplier. */
  public SetPlaybackRate(speed: number): boolean {
    return SdkReturn.check(
      this.native.SetPlaybackRate(speed),
      'SvgInstance:SetPlaybackRate .emmylua/Svg.d.lua:473 #1',
      { kind: 'boolean' },
    )
  }
  /** Return the nonnegative timeline multiplier. */
  public GetPlaybackRate(): number {
    return SdkReturn.check(
      this.native.GetPlaybackRate(),
      'SvgInstance:GetPlaybackRate .emmylua/Svg.d.lua:477 #1',
      { kind: 'number' },
    )
  }
  /** Return the unwrapped time in seconds. */
  public GetCurrentTime(): number {
    return SdkReturn.check(
      this.native.GetCurrentTime(),
      'SvgInstance:GetCurrentTime .emmylua/Svg.d.lua:481 #1',
      { kind: 'number' },
    )
  }
  /** Return whether timeline advancement is paused. */
  public AnimationsPaused(): boolean {
    return SdkReturn.check(
      this.native.AnimationsPaused(),
      'SvgInstance:AnimationsPaused .emmylua/Svg.d.lua:485 #1',
      { kind: 'boolean' },
    )
  }
  /** Return whether a document is loaded. */
  public IsLoaded(): boolean {
    return SdkReturn.check(
      this.native.IsLoaded(),
      'SvgInstance:IsLoaded .emmylua/Svg.d.lua:489 #1',
      { kind: 'boolean' },
    )
  }
  /** Return the most recent error. */
  public GetError(): string {
    return SdkReturn.check(
      this.native.GetError(),
      'SvgInstance:GetError .emmylua/Svg.d.lua:493 #1',
      { kind: 'string' },
    )
  }
  /** Return the SVG viewport width. */
  public GetWidth(): number {
    return SdkReturn.check(
      this.native.GetWidth(),
      'SvgInstance:GetWidth .emmylua/Svg.d.lua:497 #1',
      { kind: 'number' },
    )
  }
  /** Return the SVG viewport height. */
  public GetHeight(): number {
    return SdkReturn.check(
      this.native.GetHeight(),
      'SvgInstance:GetHeight .emmylua/Svg.d.lua:501 #1',
      { kind: 'number' },
    )
  }
  /** Find an instance node by SVG id. */
  public GetElementById(id: string): SvgElement {
    return SvgElement.wrap(
      SdkReturn.check(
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
    return SvgElement.wrap(
      SdkReturn.check(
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
    return SdkReturn.check(
      this.native.ElementsFromPoint(x, y, ...options),
      'SvgInstance:ElementsFromPoint .emmylua/Svg.d.lua:529 #1',
      { kind: 'array', element: { kind: 'SvgElement', classes: ['SvgElement'] } },
    ).map((v) => SvgElement.wrap(v))
  }
}

/**
 * 描述骨骼层级、绑定姿势和关联节点。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class Bone {
  declare private readonly __Bone: never
  /** @internal */
  public readonly native: Raw.Bone
  private constructor(value: Raw.Bone) {
    this.native = value
  }
  /** @internal */
  public static wrap(value: Raw.Bone): Bone {
    return new Bone(value)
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
    return Vector3.wrap(this.native.initialPosition)
  }
  /** The Bone initial rotation. */
  public get initialRotation(): Quaternion {
    return Quaternion.wrap(this.native.initialRotation)
  }
  /** The Bone initial scale. */
  public get initialScale(): Vector3 {
    return Vector3.wrap(this.native.initialScale)
  }
  /** The Bone offset matrix. */
  public get offsetMatrix(): Matrix3x4 {
    return Matrix3x4.wrap(this.native.offsetMatrix)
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
    return BoundingBox.wrap(this.native.boundingBox)
  }
  /** Return Bone final world transform. */
  public GetFinalWorldTransform(): Matrix3x4 {
    return Matrix3x4.wrap(
      SdkReturn.check(
        this.native.GetFinalWorldTransform(),
        'Bone:GetFinalWorldTransform .emmylua/Skeleton.d.lua:24 #1',
        { kind: 'Matrix3x4', classes: ['Matrix3x4'] },
      ),
    )
  }
  /** 创建使用默认参数的 Bone。 */
  public static construct(): Bone {
    return Bone.wrap(
      SdkReturn.check(Raw.Bone.new(), 'Bone.new .emmylua/Skeleton.d.lua:21 #1', {
        kind: 'Bone',
        classes: ['Bone'],
      }),
    )
  }
  /** 名称的哈希值。 */
  public get nameHash(): StringHash {
    const hash = this.native.nameHash
    return typeof hash === 'string' ? StringHash.create(hash) : StringHash.wrap(hash)
  }

  /** 创建使用默认参数的 Bone。 */
  public static create(): Bone {
    return Bone.wrap(
      SdkReturn.check(Raw.Bone(), 'Bone .emmylua/Skeleton.d.lua:6 #1', {
        kind: 'Bone',
        classes: ['Bone'],
      }),
    )
  }
}

/**
 * 管理模型的骨骼层级并按名称或索引查找骨骼。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class Skeleton {
  declare private readonly __Skeleton: never
  /** @internal */
  public readonly native: Raw.Skeleton
  private constructor(value: Raw.Skeleton) {
    this.native = value
  }
  /** @internal */
  public static wrap(value: Raw.Skeleton): Skeleton {
    return new Skeleton(value)
  }
  /** The Skeleton number of bones. */
  public get numBones(): number {
    return this.native.numBones
  }
  /** The Skeleton root bone. */
  public get rootBone(): Bone {
    return Bone.wrap(this.native.rootBone)
  }
  /** Return Skeleton number of bones. */
  public GetNumBones(): number {
    return SdkReturn.check(
      this.native.GetNumBones(),
      'Skeleton:GetNumBones .emmylua/Skeleton.d.lua:46 #1',
      { kind: 'integer' },
    )
  }
  /** Return Skeleton root bone. */
  public GetRootBone(): Bone {
    return Bone.wrap(
      SdkReturn.check(
        this.native.GetRootBone(),
        'Skeleton:GetRootBone .emmylua/Skeleton.d.lua:49 #1',
        { kind: 'Bone', classes: ['Bone'] },
      ),
    )
  }
  /** Return Skeleton bone. */
  public GetBone(name: string): Bone {
    return Bone.wrap(
      SdkReturn.check(this.native.GetBone(name), 'Skeleton:GetBone .emmylua/Skeleton.d.lua:53 #1', {
        kind: 'Bone',
        classes: ['Bone'],
      }),
    )
  }
  /** Return Skeleton bone index. */
  public GetBoneIndex(boneName: string): number {
    return SdkReturn.check(
      this.native.GetBoneIndex(boneName),
      'Skeleton:GetBoneIndex .emmylua/Skeleton.d.lua:61 #1',
      { kind: 'integer' },
    )
  }
  /** Return Skeleton bone parent. */
  public GetBoneParent(bone: Bone): Bone {
    return Bone.wrap(
      SdkReturn.check(
        this.native.GetBoneParent(bone.native),
        'Skeleton:GetBoneParent .emmylua/Skeleton.d.lua:69 #1',
        { kind: 'Bone', classes: ['Bone'] },
      ),
    )
  }
  /** 创建使用默认参数的 Skeleton。 */
  public static construct(): Skeleton {
    return Skeleton.wrap(
      SdkReturn.check(Raw.Skeleton.new(), 'Skeleton.new .emmylua/Skeleton.d.lua:34 #1', {
        kind: 'Skeleton',
        classes: ['Skeleton'],
      }),
    )
  }
  /** Return Skeleton bone by index. */
  public GetBoneByIndex(index: number): Bone {
    return Bone.wrap(
      SdkReturn.check(
        this.native.GetBone(index),
        'Skeleton:GetBone .emmylua/Skeleton.d.lua:57 #1',
        {
          kind: 'Bone',
          classes: ['Bone'],
        },
      ),
    )
  }
  /** Return Skeleton bone index by bone. */
  public GetBoneIndexByBone(bone: Bone): number {
    return SdkReturn.check(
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
    return Skeleton.wrap(
      SdkReturn.check(
        this.native.FromBones(bones.map((bone) => bone.native)),
        'Skeleton:FromBones .emmylua/Skeleton.d.lua:43 #1',
        { kind: 'Skeleton', classes: ['Skeleton'] },
      ),
    )
  }

  /** 创建使用默认参数的 Skeleton。 */
  public static create(): Skeleton {
    return Skeleton.wrap(
      SdkReturn.check(Raw.Skeleton(), 'Skeleton .emmylua/Skeleton.d.lua:29 #1', {
        kind: 'Skeleton',
        classes: ['Skeleton'],
      }),
    )
  }
}

/**
 * 通过一组控制点进行插值的曲线。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class Spline {
  declare private readonly __Spline: never
  /** @internal */
  public readonly native: Raw.Spline
  private constructor(value: Raw.Spline) {
    this.native = value
  }
  /** @internal */
  public static wrap(value: Raw.Spline): Spline {
    return new Spline(value)
  }
  /** The Spline interpolation mode. */
  public get interpolationMode(): number {
    return this.native.interpolationMode
  }
  /** Return Spline point. */
  public GetPoint(f: number): Variant {
    return Variant.wrap(
      SdkReturn.check(this.native.GetPoint(f), 'Spline:GetPoint .emmylua/Spline.d.lua:33 #1', {
        kind: 'Variant',
        classes: ['Variant'],
      }),
    )
  }
  /** Return Spline knot. */
  public GetKnot(index: number): Variant {
    return Variant.wrap(
      SdkReturn.check(this.native.GetKnot(index), 'Spline:GetKnot .emmylua/Spline.d.lua:37 #1', {
        kind: 'Variant',
        classes: ['Variant'],
      }),
    )
  }
  /** Remove Spline knot. */
  public RemoveKnot(): void {
    const [result] = this.native.RemoveKnot()
    SdkReturn.check(result, 'Spline:RemoveKnot .emmylua/Spline.d.lua:54 #1', {
      kind: 'nil',
    })
  }
  /** 清空当前内容。 */
  public Clear(): void {
    const [result] = this.native.Clear()
    SdkReturn.check(result, 'Spline:Clear .emmylua/Spline.d.lua:61 #1', { kind: 'nil' })
  }

  /** 用 mode 创建 Spline。 */
  public static construct(...args: [mode: number]): Spline
  /** 从已有的 Spline 创建副本。 */
  public static construct(...args: [rhs: Spline]): Spline
  /** 创建使用默认参数的 Spline。 */
  public static construct(...args: []): Spline
  public static construct(...values: [mode: number] | [rhs: Spline] | []): Spline {
    switch (values.length) {
      case 0: {
        return Spline.wrap(
          SdkReturn.check(Raw.Spline.new(), 'Spline.new .emmylua/Spline.d.lua:29 #1', {
            kind: 'Spline',
            classes: ['Spline'],
          }),
        )
      }
      case 1: {
        const [arg0] = values
        if (typeof arg0 === 'number')
          return Spline.wrap(
            SdkReturn.check(Raw.Spline.new(arg0), 'Spline.new .emmylua/Spline.d.lua:25 #1', {
              kind: 'Spline',
              classes: ['Spline'],
            }),
          )
        return Spline.wrap(
          SdkReturn.check(Raw.Spline.new(arg0.native), 'Spline.new .emmylua/Spline.d.lua:27 #1', {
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
    SdkReturn.check(result, 'Spline:SetKnot .emmylua/Spline.d.lua:42 #1', { kind: 'nil' })
  }

  /** Add Spline knot. */
  public AddKnot(knot: Variant): void {
    const [result] = this.native.AddKnot(knot.native)
    SdkReturn.check(result, 'Spline:AddKnot .emmylua/Spline.d.lua:46 #1', {
      kind: 'nil',
    })
  }

  /** Add Spline knot by index. */
  public AddKnotByIndex(knot: Variant, index: number): void {
    const [result] = this.native.AddKnot(knot.native, index)
    SdkReturn.check(result, 'Spline:AddKnot .emmylua/Spline.d.lua:51 #1', { kind: 'nil' })
  }

  /** Remove Spline knot by index. */
  public RemoveKnotByIndex(index: number): void {
    const [result] = this.native.RemoveKnot(index)
    SdkReturn.check(result, 'Spline:RemoveKnot .emmylua/Spline.d.lua:58 #1', {
      kind: 'nil',
    })
  }

  /** 用 mode 创建 Spline。 */
  public static create(...args: [mode: number]): Spline
  /** 从已有的 Spline 创建副本。 */
  public static create(...args: [rhs: Spline]): Spline
  /** 创建使用默认参数的 Spline。 */
  public static create(...args: []): Spline
  public static create(...values: [mode: number] | [rhs: Spline] | []): Spline {
    switch (values.length) {
      case 0: {
        return Spline.wrap(
          SdkReturn.check(Raw.Spline(), 'Spline .emmylua/Spline.d.lua:20 #1', {
            kind: 'Spline',
            classes: ['Spline'],
          }),
        )
      }
      case 1: {
        const [arg0] = values
        if (typeof arg0 === 'number')
          return Spline.wrap(
            SdkReturn.check(Raw.Spline(arg0), 'Spline .emmylua/Spline.d.lua:18 #1', {
              kind: 'Spline',
              classes: ['Spline'],
            }),
          )
        return Spline.wrap(
          SdkReturn.check(Raw.Spline(arg0.native), 'Spline .emmylua/Spline.d.lua:19 #1', {
            kind: 'Spline',
            classes: ['Spline'],
          }),
        )
      }
    }
  }
}

/**
 * Audio level，用于访问引擎资源数据。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class AudioLevel {
  declare private readonly __AudioLevel: never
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
  declare private readonly __GrainOptions: never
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
  declare private readonly __FilterOptions: never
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
  declare private readonly __PoleOptions: never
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
 * 构建骨架时使用的单根骨骼定义，支持链式指定父级和局部变换。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class BoneDefinition {
  declare private readonly __BoneDefinition: never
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

/**
 * 按名称存取全局 Variant 变量。
 * @need implementation: impl-sdk-typed-facade
 */
export class GlobalVariables {
  private constructor() {}
  /** Set global var. */
  public static SetGlobalVar(key: string, value: Variant): void {
    const [result] = Raw.SetGlobalVar(key, value.native satisfies Raw.VariantGeneric)
    SdkReturn.check(result, 'SetGlobalVar .emmylua/LuaScript.d.lua:590 #1', { kind: 'nil' })
  }
  /** Return global var. */
  public static GetGlobalVar(key: string): Variant {
    return Variant.wrap(
      SdkReturn.check(Raw.GetGlobalVar(key), 'GetGlobalVar .emmylua/LuaScript.d.lua:594 #1', {
        kind: 'Variant',
        classes: ['Variant'],
      }),
    )
  }
  /** Return global vars. */
  public static GetGlobalVars(): VariantMap {
    return VariantMap.wrap(
      SdkReturn.check(Raw.GetGlobalVars(), 'GetGlobalVars .emmylua/LuaScript.d.lua:597 #1', {
        kind: 'VariantMap',
        classes: ['VariantMap'],
      }),
    )
  }
}
