import * as ApiMath from './math.js'
import * as ApiResources from './resources.js'
import * as ApiScene from './scene.js'
import * as Raw from 'maker/internal'

/**
 * Animation key frame data record.
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */

export class AnimationKeyFrameValue {
  /** @internal */
  public readonly native: Raw.AnimationKeyFrame
  private constructor(value: Raw.AnimationKeyFrame) {
    this.native = value
  }
  /** @internal */
  public static wrap(value: Raw.AnimationKeyFrame): AnimationKeyFrameValue {
    return new AnimationKeyFrameValue(value)
  }
  /** 时间值。 */
  public get time(): number {
    return this.native.time
  }
  /** 当前位置。 */
  public get position(): ApiMath.Vector3Instance {
    return ApiMath.Vector3Instance.wrap(this.native.position)
  }
  /** 相对父级的旋转。 */
  public get rotation(): ApiMath.QuaternionInstance {
    return ApiMath.QuaternionInstance.wrap(this.native.rotation)
  }
  /** 缩放系数。 */
  public get scale(): ApiMath.Vector3Instance {
    return ApiMath.Vector3Instance.wrap(this.native.scale)
  }
  /** 根据各字段构造 AnimationKeyFrame 值。 */
  public static create(
    time: number,
    position: ApiMath.Vector3Instance,
    rotation: ApiMath.QuaternionInstance,
    scale: ApiMath.Vector3Instance,
  ): AnimationKeyFrameValue {
    const value: Raw.AnimationKeyFrame = {
      time: time,
      position: position.native,
      rotation: rotation.native,
      scale: scale.native,
    }
    return AnimationKeyFrameValue.wrap(value)
  }
}

/**
 * Attribute info data record.
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */

export class AttributeInfoValue {
  /** @internal */
  public readonly native: Raw.AttributeInfo
  private constructor(value: Raw.AttributeInfo) {
    this.native = value
  }
  /** @internal */
  public static wrap(value: Raw.AttributeInfo): AttributeInfoValue {
    return new AttributeInfoValue(value)
  }
  /** The AttributeInfo type. */
  public get type(): number {
    return this.native.type
  }
  /** 对象名称。 */
  public get name(): string {
    return this.native.name
  }
  /** The AttributeInfo mode. */
  public get mode(): number {
    return this.native.mode
  }
}

/**
 * Billboard data record.
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */

export class BillboardValue {
  /** @internal */
  public readonly native: Raw.Billboard
  private constructor(value: Raw.Billboard) {
    this.native = value
  }
  /** @internal */
  public static wrap(value: Raw.Billboard): BillboardValue {
    return new BillboardValue(value)
  }
  /** 当前位置。 */
  public get position(): ApiMath.Vector3Instance {
    return ApiMath.Vector3Instance.wrap(this.native.position)
  }
  /** 尺寸或大小。 */
  public get size(): ApiMath.Vector2Instance {
    return ApiMath.Vector2Instance.wrap(this.native.size)
  }
  /** The Billboard uv. */
  public get uv(): ApiMath.RectInstance {
    return ApiMath.RectInstance.wrap(this.native.uv)
  }
  /** 绘制颜色。 */
  public get color(): ApiMath.ColorInstance {
    return ApiMath.ColorInstance.wrap(this.native.color)
  }
  /** 相对父级的旋转。 */
  public get rotation(): number {
    return this.native.rotation
  }
  /** The Billboard anchor. */
  public get anchor(): ApiMath.Vector2Instance {
    return ApiMath.Vector2Instance.wrap(this.native.anchor)
  }
  /** 启用状态。 */
  public get enabled(): boolean {
    return this.native.enabled
  }
}

/**
 * Remote event data record.
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */

export class RemoteEventValue {
  /** @internal */
  public readonly native: Raw.RemoteEvent
  private constructor(value: Raw.RemoteEvent) {
    this.native = value
  }
  /** @internal */
  public static wrap(value: Raw.RemoteEvent): RemoteEventValue {
    return new RemoteEventValue(value)
  }
  /** The RemoteEvent sender ID. */
  public get senderID(): number {
    return this.native.senderID
  }
  /** The RemoteEvent event type. */
  public get eventType(): ApiMath.StringHashInstance {
    return readHash(this.native.eventType)
  }
  /** The RemoteEvent event data. */
  public get eventData(): ApiResources.VariantMapInstance {
    return ApiResources.VariantMapInstance.wrap(this.native.eventData)
  }
  /** Whether in order is enabled for RemoteEvent. */
  public get inOrder(): boolean {
    return this.native.inOrder
  }
  /** 根据各字段构造 RemoteEvent 值。 */
  public static create(
    senderID: number,
    eventType: ApiMath.StringHashInstance,
    eventData: ApiResources.VariantMapInstance,
    inOrder: boolean,
  ): RemoteEventValue {
    const value: Raw.RemoteEvent = {
      senderID: senderID,
      eventType: eventType.native,
      eventData: eventData.native,
      inOrder: inOrder,
    }
    return RemoteEventValue.wrap(value)
  }
}

/**
 * Custom geometry vertex data record.
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */

export class CustomGeometryVertexValue {
  /** @internal */
  public readonly native: Raw.CustomGeometryVertex
  private constructor(value: Raw.CustomGeometryVertex) {
    this.native = value
  }
  /** @internal */
  public static wrap(value: Raw.CustomGeometryVertex): CustomGeometryVertexValue {
    return new CustomGeometryVertexValue(value)
  }
  /** 当前位置。 */
  public get position(): ApiMath.Vector3Instance {
    return ApiMath.Vector3Instance.wrap(this.native.position)
  }
  /** The CustomGeometryVertex normal. */
  public get normal(): ApiMath.Vector3Instance {
    return ApiMath.Vector3Instance.wrap(this.native.normal)
  }
  /** 绘制颜色。 */
  public get color(): number {
    return this.native.color
  }
  /** The CustomGeometryVertex tex coord. */
  public get texCoord(): ApiMath.Vector2Instance {
    return ApiMath.Vector2Instance.wrap(this.native.texCoord)
  }
  /** The CustomGeometryVertex tangent. */
  public get tangent(): ApiMath.Vector4Instance {
    return ApiMath.Vector4Instance.wrap(this.native.tangent)
  }
}

/**
 * File selector entry data record.
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */

export class FileSelectorEntryValue {
  /** @internal */
  public readonly native: Raw.FileSelectorEntry
  private constructor(value: Raw.FileSelectorEntry) {
    this.native = value
  }
  /** @internal */
  public static wrap(value: Raw.FileSelectorEntry): FileSelectorEntryValue {
    return new FileSelectorEntryValue(value)
  }
  /** 对象名称。 */
  public get name(): string {
    return this.native.name
  }
  /** 是否为目录。 */
  public get directory(): boolean {
    return this.native.directory
  }
  /** 根据各字段构造 FileSelectorEntry 值。 */
  public static create(name: string, directory: boolean): FileSelectorEntryValue {
    const value: Raw.FileSelectorEntry = { name: name, directory: directory }
    return FileSelectorEntryValue.wrap(value)
  }
}

/**
 * Kawaii physics collision limit base value data record.
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */

export class KawaiiPhysicsCollisionLimitBaseValue {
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
  public get offsetLocation(): ApiMath.Vector3Instance {
    return ApiMath.Vector3Instance.wrap(this.native.offsetLocation)
  }
  /** 相对驱动骨骼的旋转偏移，序列化字段为 Offset Rotation。 */
  public get offsetRotation(): ApiMath.QuaternionInstance {
    return ApiMath.QuaternionInstance.wrap(this.native.offsetRotation)
  }
  /** 根据各字段构造 KawaiiPhysicsCollisionLimitBaseValue 值。 */
  public static create(
    drivingBone: string,
    offsetLocation: ApiMath.Vector3Instance,
    offsetRotation: ApiMath.QuaternionInstance,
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
 * Model morph data record.
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */

export class ModelMorphValue {
  /** @internal */
  public readonly native: Raw.ModelMorph
  private constructor(value: Raw.ModelMorph) {
    this.native = value
  }
  /** @internal */
  public static wrap(value: Raw.ModelMorph): ModelMorphValue {
    return new ModelMorphValue(value)
  }
  /** Morph channel name. Instance weights are controlled through AnimatedModel. */
  public get name(): string {
    return this.native.name
  }
  /** Hash of the morph channel name. */
  public get nameHash(): ApiMath.StringHashInstance {
    return readHash(this.native.nameHash)
  }
}

/**
 * NV gglyph position data record.
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */

export class NVGglyphPositionValue {
  /** @internal */
  public readonly native: Raw.NVGglyphPosition
  private constructor(value: Raw.NVGglyphPosition) {
    this.native = value
  }
  /** @internal */
  public static wrap(value: Raw.NVGglyphPosition): NVGglyphPositionValue {
    return new NVGglyphPositionValue(value)
  }
  /** Character position in string */
  public get str(): string {
    return this.native.str
  }
  /** X position of the glyph */
  public get x(): number {
    return this.native.x
  }
  /** Left bound of the glyph */
  public get minx(): number {
    return this.native.minx
  }
  /** Right bound of the glyph */
  public get maxx(): number {
    return this.native.maxx
  }
  /** 根据各字段构造 NVGglyphPosition 值。 */
  public static create(str: string, x: number, minx: number, maxx: number): NVGglyphPositionValue {
    const value: Raw.NVGglyphPosition = { str: str, x: x, minx: minx, maxx: maxx }
    return NVGglyphPositionValue.wrap(value)
  }
}

/**
 * NV gtext row data record.
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */

export class NVGtextRowValue {
  /** @internal */
  public readonly native: Raw.NVGtextRow
  private constructor(value: Raw.NVGtextRow) {
    this.native = value
  }
  /** @internal */
  public static wrap(value: Raw.NVGtextRow): NVGtextRowValue {
    return new NVGtextRowValue(value)
  }
  /** Start of the row */
  public get start(): string {
    return this.native.start
  }
  /** End of the row */
  public get end(): string {
    return this.native.end
  }
  /** Next row start */
  public get next(): string {
    return this.native.next
  }
  /** Logical width of the row */
  public get width(): number {
    return this.native.width
  }
  /** Actual left bound of the row */
  public get minx(): number {
    return this.native.minx
  }
  /** Actual right bound of the row */
  public get maxx(): number {
    return this.native.maxx
  }
  /** 根据各字段构造 NVGtextRow 值。 */
  public static create(
    start: string,
    end: string,
    next: string,
    width: number,
    minx: number,
    maxx: number,
  ): NVGtextRowValue {
    const value: Raw.NVGtextRow = {
      start: start,
      end: end,
      next: next,
      width: width,
      minx: minx,
      maxx: maxx,
    }
    return NVGtextRowValue.wrap(value)
  }
}

/**
 * Navigation geometry info data record.
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */

export class NavigationGeometryInfoValue {
  /** @internal */
  public readonly native: Raw.NavigationGeometryInfo
  private constructor(value: Raw.NavigationGeometryInfo) {
    this.native = value
  }
  /** @internal */
  public static wrap(value: Raw.NavigationGeometryInfo): NavigationGeometryInfoValue {
    return new NavigationGeometryInfoValue(value)
  }
  /** The NavigationGeometryInfo component. */
  public get component(): ApiScene.ComponentInstance {
    return ApiScene.ComponentInstance.wrap(this.native.component)
  }
  /** The NavigationGeometryInfo lod level. */
  public get lodLevel(): number {
    return this.native.lodLevel
  }
  /** 局部变换矩阵。 */
  public get transform(): ApiMath.Matrix3x4Instance {
    return ApiMath.Matrix3x4Instance.wrap(this.native.transform)
  }
  /** The NavigationGeometryInfo bounding box. */
  public get boundingBox(): ApiMath.BoundingBoxInstance {
    return ApiMath.BoundingBoxInstance.wrap(this.native.boundingBox)
  }
  /** 根据各字段构造 NavigationGeometryInfo 值。 */
  public static create(
    component: ApiScene.ComponentInstance,
    lodLevel: number,
    transform: ApiMath.Matrix3x4Instance,
    boundingBox: ApiMath.BoundingBoxInstance,
  ): NavigationGeometryInfoValue {
    const value: Raw.NavigationGeometryInfo = {
      component: component.native,
      lodLevel: lodLevel,
      transform: transform.native,
      boundingBox: boundingBox.native,
    }
    return NavigationGeometryInfoValue.wrap(value)
  }
}

/**
 * Package entry data record.
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */

export class PackageEntryValue {
  /** @internal */
  public readonly native: Raw.PackageEntry
  private constructor(value: Raw.PackageEntry) {
    this.native = value
  }
  /** @internal */
  public static wrap(value: Raw.PackageEntry): PackageEntryValue {
    return new PackageEntryValue(value)
  }
  /** The PackageEntry offset. */
  public get offset(): number {
    return this.native.offset
  }
  /** 尺寸或大小。 */
  public get size(): number {
    return this.native.size
  }
  /** The PackageEntry checksum. */
  public get checksum(): number {
    return this.native.checksum
  }
}

/**
 * Crowd obstacle avoidance parameters (from Detour library)
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */

export class CrowdObstacleAvoidanceParamsValue {
  /** @internal */
  public readonly native: Raw.CrowdObstacleAvoidanceParams
  private constructor(value: Raw.CrowdObstacleAvoidanceParams) {
    this.native = value
  }
  /** @internal */
  public static wrap(value: Raw.CrowdObstacleAvoidanceParams): CrowdObstacleAvoidanceParamsValue {
    return new CrowdObstacleAvoidanceParamsValue(value)
  }
  /** Velocity bias */
  public get velBias(): number {
    return this.native.velBias
  }
  /** Desired velocity weight */
  public get weightDesVel(): number {
    return this.native.weightDesVel
  }
  /** Current velocity weight */
  public get weightCurVel(): number {
    return this.native.weightCurVel
  }
  /** Side bias weight */
  public get weightSide(): number {
    return this.native.weightSide
  }
  /** Time of impact weight */
  public get weightToi(): number {
    return this.native.weightToi
  }
  /** Horizon time */
  public get horizTime(): number {
    return this.native.horizTime
  }
  /** Grid size */
  public get gridSize(): number {
    return this.native.gridSize
  }
  /** Adaptive divisions */
  public get adaptiveDivs(): number {
    return this.native.adaptiveDivs
  }
  /** Adaptive rings */
  public get adaptiveRings(): number {
    return this.native.adaptiveRings
  }
  /** Adaptive depth */
  public get adaptiveDepth(): number {
    return this.native.adaptiveDepth
  }
  /** 根据各字段构造 CrowdObstacleAvoidanceParams 值。 */
  public static create(
    velBias: number,
    weightDesVel: number,
    weightCurVel: number,
    weightSide: number,
    weightToi: number,
    horizTime: number,
    gridSize: number,
    adaptiveDivs: number,
    adaptiveRings: number,
    adaptiveDepth: number,
  ): CrowdObstacleAvoidanceParamsValue {
    const value: Raw.CrowdObstacleAvoidanceParams = {
      velBias: velBias,
      weightDesVel: weightDesVel,
      weightCurVel: weightCurVel,
      weightSide: weightSide,
      weightToi: weightToi,
      horizTime: horizTime,
      gridSize: gridSize,
      adaptiveDivs: adaptiveDivs,
      adaptiveRings: adaptiveRings,
      adaptiveDepth: adaptiveDepth,
    }
    return CrowdObstacleAvoidanceParamsValue.wrap(value)
  }
}

/**
 * JSON object data record.
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */

export class JSONObjectValue {
  /** @internal */
  public readonly native: Raw.JSONObject
  private constructor(value: Raw.JSONObject) {
    this.native = value
  }
  /** @internal */
  public static wrap(value: Raw.JSONObject): JSONObjectValue {
    return new JSONObjectValue(value)
  }

  /** 判断两者是否引用同一引擎对象。 */
  public equals(other: JSONObjectValue): boolean {
    return this.native === other.native
  }
}

/**
 * JSON array data record.
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */

export class JSONArrayValue {
  /** @internal */
  public readonly native: Raw.JSONArray
  private constructor(value: Raw.JSONArray) {
    this.native = value
  }
  /** @internal */
  public static wrap(value: Raw.JSONArray): JSONArrayValue {
    return new JSONArrayValue(value)
  }

  /** 判断两者是否引用同一引擎对象。 */
  public equals(other: JSONArrayValue): boolean {
    return this.native === other.native
  }
}

/**
 * Lua file，继承自 Resource。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */

export class LuaFileValue {
  /** @internal */
  public readonly native: Raw.LuaFile
  private constructor(value: Raw.LuaFile) {
    this.native = value
  }
  /** @internal */
  public static wrap(value: Raw.LuaFile): LuaFileValue {
    return new LuaFileValue(value)
  }

  /** 返回当前对象的名称。 */
  public GetName(): string {
    return ApiResources.ResourceInstance.wrap(this.native).GetName()
  }
  /** 判断两者是否引用同一引擎对象。 */
  public equals(other: LuaFileValue): boolean {
    return this.native === other.native
  }
}

/**
 * Scene resolver data record.
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */

export class SceneResolverValue {
  /** @internal */
  public readonly native: Raw.SceneResolver
  private constructor(value: Raw.SceneResolver) {
    this.native = value
  }
  /** @internal */
  public static wrap(value: Raw.SceneResolver): SceneResolverValue {
    return new SceneResolverValue(value)
  }

  /** 判断两者是否引用同一引擎对象。 */
  public equals(other: SceneResolverValue): boolean {
    return this.native === other.native
  }
}

/**
 * 查询当前运行时是否提供指定的引擎绑定。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class EngineBindings {
  private static isBound(binding: unknown): boolean {
    return binding !== undefined
  }
  private constructor() {}
  /** 检查当前运行时是否绑定了 AimOffset。 */
  public static get AimOffset(): boolean {
    return EngineBindings.isBound(Raw.AimOffset)
  }
  /** 检查当前运行时是否绑定了 Animatable。 */
  public static get Animatable(): boolean {
    return EngineBindings.isBound(Raw.Animatable)
  }
  /** 检查当前运行时是否绑定了 AnimatedSprite2D。 */
  public static get AnimatedSprite2D(): boolean {
    return EngineBindings.isBound(Raw.AnimatedSprite2D)
  }
  /** 检查当前运行时是否绑定了 AnimationKeyFrame。 */
  public static get AnimationKeyFrame(): boolean {
    return EngineBindings.isBound(Raw.AnimationKeyFrame)
  }
  /** 检查当前运行时是否绑定了 AnimationController。 */
  public static get AnimationController(): boolean {
    return EngineBindings.isBound(Raw.AnimationController)
  }
  /** 检查当前运行时是否绑定了 AnimationStateMachine。 */
  public static get AnimationStateMachine(): boolean {
    return EngineBindings.isBound(Raw.AnimationStateMachine)
  }
  /** 检查当前运行时是否绑定了 AttributeInfo。 */
  public static get AttributeInfo(): boolean {
    return EngineBindings.isBound(Raw.AttributeInfo)
  }
  /** 检查当前运行时是否绑定了 Billboard。 */
  public static get Billboard(): boolean {
    return EngineBindings.isBound(Raw.Billboard)
  }
  /** 检查当前运行时是否绑定了 BillboardSet。 */
  public static get BillboardSet(): boolean {
    return EngineBindings.isBound(Raw.BillboardSet)
  }
  /** 检查当前运行时是否绑定了 BlendSpaceResource。 */
  public static get BlendSpaceResource(): boolean {
    return EngineBindings.isBound(Raw.BlendSpaceResource)
  }
  /** 检查当前运行时是否绑定了 BlendSpace1D。 */
  public static get BlendSpace1D(): boolean {
    return EngineBindings.isBound(Raw.BlendSpace1D)
  }
  /** 检查当前运行时是否绑定了 BlendSpace2D。 */
  public static get BlendSpace2D(): boolean {
    return EngineBindings.isBound(Raw.BlendSpace2D)
  }
  /** 检查当前运行时是否绑定了 CPUTexture。 */
  public static get CPUTexture(): boolean {
    return EngineBindings.isBound(Raw.CPUTexture)
  }
  /** 检查当前运行时是否绑定了 CascadeParticleSystemInstance。 */
  public static get CascadeParticleSystemInstance(): boolean {
    return EngineBindings.isBound(Raw.CascadeParticleSystemInstance)
  }
  /** 检查当前运行时是否绑定了 CollisionBox2D。 */
  public static get CollisionBox2D(): boolean {
    return EngineBindings.isBound(Raw.CollisionBox2D)
  }
  /** 检查当前运行时是否绑定了 CollisionChain2D。 */
  public static get CollisionChain2D(): boolean {
    return EngineBindings.isBound(Raw.CollisionChain2D)
  }
  /** 检查当前运行时是否绑定了 CollisionCircle2D。 */
  public static get CollisionCircle2D(): boolean {
    return EngineBindings.isBound(Raw.CollisionCircle2D)
  }
  /** 检查当前运行时是否绑定了 CollisionEdge2D。 */
  public static get CollisionEdge2D(): boolean {
    return EngineBindings.isBound(Raw.CollisionEdge2D)
  }
  /** 检查当前运行时是否绑定了 CollisionPolygon2D。 */
  public static get CollisionPolygon2D(): boolean {
    return EngineBindings.isBound(Raw.CollisionPolygon2D)
  }
  /** 检查当前运行时是否绑定了 RemoteEvent。 */
  public static get RemoteEvent(): boolean {
    return EngineBindings.isBound(Raw.RemoteEvent)
  }
  /** 检查当前运行时是否绑定了 ConstraintDistance2D。 */
  public static get ConstraintDistance2D(): boolean {
    return EngineBindings.isBound(Raw.ConstraintDistance2D)
  }
  /** 检查当前运行时是否绑定了 ConstraintFriction2D。 */
  public static get ConstraintFriction2D(): boolean {
    return EngineBindings.isBound(Raw.ConstraintFriction2D)
  }
  /** 检查当前运行时是否绑定了 ConstraintGear2D。 */
  public static get ConstraintGear2D(): boolean {
    return EngineBindings.isBound(Raw.ConstraintGear2D)
  }
  /** 检查当前运行时是否绑定了 ConstraintMotor2D。 */
  public static get ConstraintMotor2D(): boolean {
    return EngineBindings.isBound(Raw.ConstraintMotor2D)
  }
  /** 检查当前运行时是否绑定了 ConstraintMouse2D。 */
  public static get ConstraintMouse2D(): boolean {
    return EngineBindings.isBound(Raw.ConstraintMouse2D)
  }
  /** 检查当前运行时是否绑定了 ConstraintPrismatic2D。 */
  public static get ConstraintPrismatic2D(): boolean {
    return EngineBindings.isBound(Raw.ConstraintPrismatic2D)
  }
  /** 检查当前运行时是否绑定了 ConstraintPulley2D。 */
  public static get ConstraintPulley2D(): boolean {
    return EngineBindings.isBound(Raw.ConstraintPulley2D)
  }
  /** 检查当前运行时是否绑定了 ConstraintRevolute2D。 */
  public static get ConstraintRevolute2D(): boolean {
    return EngineBindings.isBound(Raw.ConstraintRevolute2D)
  }
  /** 检查当前运行时是否绑定了 ConstraintRope2D。 */
  public static get ConstraintRope2D(): boolean {
    return EngineBindings.isBound(Raw.ConstraintRope2D)
  }
  /** 检查当前运行时是否绑定了 ConstraintWeld2D。 */
  public static get ConstraintWeld2D(): boolean {
    return EngineBindings.isBound(Raw.ConstraintWeld2D)
  }
  /** 检查当前运行时是否绑定了 ConstraintWheel2D。 */
  public static get ConstraintWheel2D(): boolean {
    return EngineBindings.isBound(Raw.ConstraintWheel2D)
  }
  /** 检查当前运行时是否绑定了 CrowdManager。 */
  public static get CrowdManager(): boolean {
    return EngineBindings.isBound(Raw.CrowdManager)
  }
  /** 检查当前运行时是否绑定了 CustomGeometryVertex。 */
  public static get CustomGeometryVertex(): boolean {
    return EngineBindings.isBound(Raw.CustomGeometryVertex)
  }
  /** 检查当前运行时是否绑定了 DecalSet。 */
  public static get DecalSet(): boolean {
    return EngineBindings.isBound(Raw.DecalSet)
  }
  /** 检查当前运行时是否绑定了 DepthOfField。 */
  public static get DepthOfField(): boolean {
    return EngineBindings.isBound(Raw.DepthOfField)
  }
  /** 检查当前运行时是否绑定了 DownloadTask。 */
  public static get DownloadTask(): boolean {
    return EngineBindings.isBound(Raw.DownloadTask)
  }
  /** 检查当前运行时是否绑定了 DynamicNavigationMesh。 */
  public static get DynamicNavigationMesh(): boolean {
    return EngineBindings.isBound(Raw.DynamicNavigationMesh)
  }
  /** 检查当前运行时是否绑定了 FileSelectorEntry。 */
  public static get FileSelectorEntry(): boolean {
    return EngineBindings.isBound(Raw.FileSelectorEntry)
  }
  /** 检查当前运行时是否绑定了 FontManager。 */
  public static get FontManager(): boolean {
    return EngineBindings.isBound(Raw.FontManager)
  }
  /** 检查当前运行时是否绑定了 GrassField。 */
  public static get GrassField(): boolean {
    return EngineBindings.isBound(Raw.GrassField)
  }
  /** 检查当前运行时是否绑定了 HttpResponse。 */
  public static get HttpResponse(): boolean {
    return EngineBindings.isBound(Raw.HttpResponse)
  }
  /** 检查当前运行时是否绑定了 IKConstraint。 */
  public static get IKConstraint(): boolean {
    return EngineBindings.isBound(Raw.IKConstraint)
  }
  /** 检查当前运行时是否绑定了 IKEffector。 */
  public static get IKEffector(): boolean {
    return EngineBindings.isBound(Raw.IKEffector)
  }
  /** 检查当前运行时是否绑定了 IKSolver。 */
  public static get IKSolver(): boolean {
    return EngineBindings.isBound(Raw.IKSolver)
  }
  /** 检查当前运行时是否绑定了 JSONObject。 */
  public static get JSONObject(): boolean {
    return EngineBindings.isBound(Raw.JSONObject)
  }
  /** 检查当前运行时是否绑定了 KawaiiPhysicsCollisionLimitBase。 */
  public static get KawaiiPhysicsCollisionLimitBase(): boolean {
    return EngineBindings.isBound(Raw.KawaiiPhysicsCollisionLimitBase)
  }
  /** 检查当前运行时是否绑定了 HierarchyContainer。 */
  public static get HierarchyContainer(): boolean {
    return EngineBindings.isBound(Raw.HierarchyContainer)
  }
  /** 检查当前运行时是否绑定了 LocalFogVolume。 */
  public static get LocalFogVolume(): boolean {
    return EngineBindings.isBound(Raw.LocalFogVolume)
  }
  /** 检查当前运行时是否绑定了 ModelMorph。 */
  public static get ModelMorph(): boolean {
    return EngineBindings.isBound(Raw.ModelMorph)
  }
  /** 检查当前运行时是否绑定了 NVGglyphPosition。 */
  public static get NVGglyphPosition(): boolean {
    return EngineBindings.isBound(Raw.NVGglyphPosition)
  }
  /** 检查当前运行时是否绑定了 NVGtextRow。 */
  public static get NVGtextRow(): boolean {
    return EngineBindings.isBound(Raw.NVGtextRow)
  }
  /** 检查当前运行时是否绑定了 NavArea。 */
  public static get NavArea(): boolean {
    return EngineBindings.isBound(Raw.NavArea)
  }
  /** 检查当前运行时是否绑定了 Navigable。 */
  public static get Navigable(): boolean {
    return EngineBindings.isBound(Raw.Navigable)
  }
  /** 检查当前运行时是否绑定了 NavigationGeometryInfo。 */
  public static get NavigationGeometryInfo(): boolean {
    return EngineBindings.isBound(Raw.NavigationGeometryInfo)
  }
  /** 检查当前运行时是否绑定了 NetworkPriority。 */
  public static get NetworkPriority(): boolean {
    return EngineBindings.isBound(Raw.NetworkPriority)
  }
  /** 检查当前运行时是否绑定了 Octree。 */
  public static get Octree(): boolean {
    return EngineBindings.isBound(Raw.Octree)
  }
  /** 检查当前运行时是否绑定了 OffMeshConnection。 */
  public static get OffMeshConnection(): boolean {
    return EngineBindings.isBound(Raw.OffMeshConnection)
  }
  /** 检查当前运行时是否绑定了 PackageEntry。 */
  public static get PackageEntry(): boolean {
    return EngineBindings.isBound(Raw.PackageEntry)
  }
  /** 检查当前运行时是否绑定了 Paintable。 */
  public static get Paintable(): boolean {
    return EngineBindings.isBound(Raw.Paintable)
  }
  /** 检查当前运行时是否绑定了 ParameterContext。 */
  public static get ParameterContext(): boolean {
    return EngineBindings.isBound(Raw.ParameterContext)
  }
  /** 检查当前运行时是否绑定了 ParticleEmitter。 */
  public static get ParticleEmitter(): boolean {
    return EngineBindings.isBound(Raw.ParticleEmitter)
  }
  /** 检查当前运行时是否绑定了 ParticleEmitter2D。 */
  public static get ParticleEmitter2D(): boolean {
    return EngineBindings.isBound(Raw.ParticleEmitter2D)
  }
  /** 检查当前运行时是否绑定了 PrefabReference。 */
  public static get PrefabReference(): boolean {
    return EngineBindings.isBound(Raw.PrefabReference)
  }
  /** 检查当前运行时是否绑定了 ProceduralSky。 */
  public static get ProceduralSky(): boolean {
    return EngineBindings.isBound(Raw.ProceduralSky)
  }
  /** 检查当前运行时是否绑定了 Renderer2D。 */
  public static get Renderer2D(): boolean {
    return EngineBindings.isBound(Raw.Renderer2D)
  }
  /** 检查当前运行时是否绑定了 ResourceWithMetadata。 */
  public static get ResourceWithMetadata(): boolean {
    return EngineBindings.isBound(Raw.ResourceWithMetadata)
  }
  /** 检查当前运行时是否绑定了 RibbonTrail。 */
  public static get RibbonTrail(): boolean {
    return EngineBindings.isBound(Raw.RibbonTrail)
  }
  /** 检查当前运行时是否绑定了 SceneArchive。 */
  public static get SceneArchive(): boolean {
    return EngineBindings.isBound(Raw.SceneArchive)
  }
  /** 检查当前运行时是否绑定了 SkinTextureBuffer。 */
  public static get SkinTextureBuffer(): boolean {
    return EngineBindings.isBound(Raw.SkinTextureBuffer)
  }
  /** 检查当前运行时是否绑定了 SkyAtmosphere。 */
  public static get SkyAtmosphere(): boolean {
    return EngineBindings.isBound(Raw.SkyAtmosphere)
  }
  /** 检查当前运行时是否绑定了 SkyLightCapture。 */
  public static get SkyLightCapture(): boolean {
    return EngineBindings.isBound(Raw.SkyLightCapture)
  }
  /** 检查当前运行时是否绑定了 SoundListener。 */
  public static get SoundListener(): boolean {
    return EngineBindings.isBound(Raw.SoundListener)
  }
  /** 检查当前运行时是否绑定了 SoundSource3D。 */
  public static get SoundSource3D(): boolean {
    return EngineBindings.isBound(Raw.SoundSource3D)
  }
  /** 检查当前运行时是否绑定了 SpineInstance。 */
  public static get SpineInstance(): boolean {
    return EngineBindings.isBound(Raw.SpineInstance)
  }
  /** 检查当前运行时是否绑定了 SplinePath。 */
  public static get SplinePath(): boolean {
    return EngineBindings.isBound(Raw.SplinePath)
  }
  /** 检查当前运行时是否绑定了 StaticModelGroup。 */
  public static get StaticModelGroup(): boolean {
    return EngineBindings.isBound(Raw.StaticModelGroup)
  }
  /** 检查当前运行时是否绑定了 StaticModelMerger。 */
  public static get StaticModelMerger(): boolean {
    return EngineBindings.isBound(Raw.StaticModelMerger)
  }
  /** 检查当前运行时是否绑定了 StaticSprite2D。 */
  public static get StaticSprite2D(): boolean {
    return EngineBindings.isBound(Raw.StaticSprite2D)
  }
  /** 检查当前运行时是否绑定了 StretchableSprite2D。 */
  public static get StretchableSprite2D(): boolean {
    return EngineBindings.isBound(Raw.StretchableSprite2D)
  }
  /** 检查当前运行时是否绑定了 SvgResource。 */
  public static get SvgResource(): boolean {
    return EngineBindings.isBound(Raw.SvgResource)
  }
  /** 检查当前运行时是否绑定了 TileMap2D。 */
  public static get TileMap2D(): boolean {
    return EngineBindings.isBound(Raw.TileMap2D)
  }
  /** 检查当前运行时是否绑定了 PropertySet2D。 */
  public static get PropertySet2D(): boolean {
    return EngineBindings.isBound(Raw.PropertySet2D)
  }
  /** 检查当前运行时是否绑定了 VolumetricCloud。 */
  public static get VolumetricCloud(): boolean {
    return EngineBindings.isBound(Raw.VolumetricCloud)
  }
  /** 检查当前运行时是否绑定了 VoxelCharacterController。 */
  public static get VoxelCharacterController(): boolean {
    return EngineBindings.isBound(Raw.VoxelCharacterController)
  }
  /** 检查当前运行时是否绑定了 VoxelConstraint。 */
  public static get VoxelConstraint(): boolean {
    return EngineBindings.isBound(Raw.VoxelConstraint)
  }
  /** 检查当前运行时是否绑定了 VoxelRollingContact。 */
  public static get VoxelRollingContact(): boolean {
    return EngineBindings.isBound(Raw.VoxelRollingContact)
  }
  /** 检查当前运行时是否绑定了 VoxelVehicle。 */
  public static get VoxelVehicle(): boolean {
    return EngineBindings.isBound(Raw.VoxelVehicle)
  }
  /** 检查当前运行时是否绑定了 WaterSurface。 */
  public static get WaterSurface(): boolean {
    return EngineBindings.isBound(Raw.WaterSurface)
  }
  /** 检查当前运行时是否绑定了 PlaneWaterSurface。 */
  public static get PlaneWaterSurface(): boolean {
    return EngineBindings.isBound(Raw.PlaneWaterSurface)
  }
  /** 检查当前运行时是否绑定了 GerstnerWaterSurface。 */
  public static get GerstnerWaterSurface(): boolean {
    return EngineBindings.isBound(Raw.GerstnerWaterSurface)
  }
  /** 检查当前运行时是否绑定了 FFTWaterSurface。 */
  public static get FFTWaterSurface(): boolean {
    return EngineBindings.isBound(Raw.FFTWaterSurface)
  }
  /** 检查当前运行时是否绑定了 WaterBody。 */
  public static get WaterBody(): boolean {
    return EngineBindings.isBound(Raw.WaterBody)
  }
  /** 检查当前运行时是否绑定了 CrowdObstacleAvoidanceParams。 */
  public static get CrowdObstacleAvoidanceParams(): boolean {
    return EngineBindings.isBound(Raw.CrowdObstacleAvoidanceParams)
  }
  /** 检查当前运行时是否绑定了 RefCounted。 */
  public static get RefCounted(): boolean {
    return EngineBindings.isBound(Raw.RefCounted)
  }
  /** 检查当前运行时是否绑定了 LogicComponent。 */
  public static get LogicComponent(): boolean {
    return EngineBindings.isBound(Raw.LogicComponent)
  }
  /** 检查当前运行时是否绑定了 LuaFile。 */
  public static get LuaFile(): boolean {
    return EngineBindings.isBound(Raw.LuaFile)
  }
  /** 检查当前运行时是否绑定了 SceneResolver。 */
  public static get SceneResolver(): boolean {
    return EngineBindings.isBound(Raw.SceneResolver)
  }
}

function readHash(value: Raw.StringHash | string): ApiMath.StringHash {
  return typeof value === 'string'
    ? ApiMath.StringHash(value)
    : ApiMath.StringHashInstance.wrap(value)
}
