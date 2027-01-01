import * as ApiMath from './math.js'
import * as ApiResources from './resources.js'
import * as ApiScene from './scene.js'
import * as Raw from 'maker/internal'

/**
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
  public get time(): number {
    return this.native.time
  }
  public get position(): ApiMath.Vector3Instance {
    return ApiMath.Vector3Instance.wrap(this.native.position)
  }
  public get rotation(): ApiMath.QuaternionInstance {
    return ApiMath.QuaternionInstance.wrap(this.native.rotation)
  }
  public get scale(): ApiMath.Vector3Instance {
    return ApiMath.Vector3Instance.wrap(this.native.scale)
  }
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
  public get type(): number {
    return this.native.type
  }
  public get name(): string {
    return this.native.name
  }
  public get mode(): number {
    return this.native.mode
  }
}

/**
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
  public get position(): ApiMath.Vector3Instance {
    return ApiMath.Vector3Instance.wrap(this.native.position)
  }
  public get size(): ApiMath.Vector2Instance {
    return ApiMath.Vector2Instance.wrap(this.native.size)
  }
  public get uv(): ApiMath.RectInstance {
    return ApiMath.RectInstance.wrap(this.native.uv)
  }
  public get color(): ApiMath.ColorInstance {
    return ApiMath.ColorInstance.wrap(this.native.color)
  }
  public get rotation(): number {
    return this.native.rotation
  }
  public get anchor(): ApiMath.Vector2Instance {
    return ApiMath.Vector2Instance.wrap(this.native.anchor)
  }
  public get enabled(): boolean {
    return this.native.enabled
  }
}

/**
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
  public get senderID(): number {
    return this.native.senderID
  }
  public get eventType(): ApiMath.StringHashInstance {
    return readHash(this.native.eventType)
  }
  public get eventData(): ApiResources.VariantMapInstance {
    return ApiResources.VariantMapInstance.wrap(this.native.eventData)
  }
  public get inOrder(): boolean {
    return this.native.inOrder
  }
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
  public get position(): ApiMath.Vector3Instance {
    return ApiMath.Vector3Instance.wrap(this.native.position)
  }
  public get normal(): ApiMath.Vector3Instance {
    return ApiMath.Vector3Instance.wrap(this.native.normal)
  }
  public get color(): number {
    return this.native.color
  }
  public get texCoord(): ApiMath.Vector2Instance {
    return ApiMath.Vector2Instance.wrap(this.native.texCoord)
  }
  public get tangent(): ApiMath.Vector4Instance {
    return ApiMath.Vector4Instance.wrap(this.native.tangent)
  }
}

/**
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
  public get name(): string {
    return this.native.name
  }
  public get directory(): boolean {
    return this.native.directory
  }
  public static create(name: string, directory: boolean): FileSelectorEntryValue {
    const value: Raw.FileSelectorEntry = { name: name, directory: directory }
    return FileSelectorEntryValue.wrap(value)
  }
}

/**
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
  public get drivingBone(): string {
    return this.native.drivingBone
  }
  public get offsetLocation(): ApiMath.Vector3Instance {
    return ApiMath.Vector3Instance.wrap(this.native.offsetLocation)
  }
  public get offsetRotation(): ApiMath.QuaternionInstance {
    return ApiMath.QuaternionInstance.wrap(this.native.offsetRotation)
  }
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
  public get name(): string {
    return this.native.name
  }
  public get nameHash(): ApiMath.StringHashInstance {
    return readHash(this.native.nameHash)
  }
}

/**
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
  public get str(): string {
    return this.native.str
  }
  public get x(): number {
    return this.native.x
  }
  public get minx(): number {
    return this.native.minx
  }
  public get maxx(): number {
    return this.native.maxx
  }
  public static create(str: string, x: number, minx: number, maxx: number): NVGglyphPositionValue {
    const value: Raw.NVGglyphPosition = { str: str, x: x, minx: minx, maxx: maxx }
    return NVGglyphPositionValue.wrap(value)
  }
}

/**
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
  public get start(): string {
    return this.native.start
  }
  public get end(): string {
    return this.native.end
  }
  public get next(): string {
    return this.native.next
  }
  public get width(): number {
    return this.native.width
  }
  public get minx(): number {
    return this.native.minx
  }
  public get maxx(): number {
    return this.native.maxx
  }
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
  public get component(): ApiScene.ComponentInstance {
    return ApiScene.ComponentInstance.wrap(this.native.component)
  }
  public get lodLevel(): number {
    return this.native.lodLevel
  }
  public get transform(): ApiMath.Matrix3x4Instance {
    return ApiMath.Matrix3x4Instance.wrap(this.native.transform)
  }
  public get boundingBox(): ApiMath.BoundingBoxInstance {
    return ApiMath.BoundingBoxInstance.wrap(this.native.boundingBox)
  }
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
  public get offset(): number {
    return this.native.offset
  }
  public get size(): number {
    return this.native.size
  }
  public get checksum(): number {
    return this.native.checksum
  }
}

/**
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
  public get velBias(): number {
    return this.native.velBias
  }
  public get weightDesVel(): number {
    return this.native.weightDesVel
  }
  public get weightCurVel(): number {
    return this.native.weightCurVel
  }
  public get weightSide(): number {
    return this.native.weightSide
  }
  public get weightToi(): number {
    return this.native.weightToi
  }
  public get horizTime(): number {
    return this.native.horizTime
  }
  public get gridSize(): number {
    return this.native.gridSize
  }
  public get adaptiveDivs(): number {
    return this.native.adaptiveDivs
  }
  public get adaptiveRings(): number {
    return this.native.adaptiveRings
  }
  public get adaptiveDepth(): number {
    return this.native.adaptiveDepth
  }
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

  public equals(other: JSONObjectValue): boolean {
    return this.native === other.native
  }
}

/**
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

  public equals(other: JSONArrayValue): boolean {
    return this.native === other.native
  }
}

/**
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

  public GetName(): string {
    return ApiResources.ResourceInstance.wrap(this.native).GetName()
  }
  public equals(other: LuaFileValue): boolean {
    return this.native === other.native
  }
}

/**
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

  public equals(other: SceneResolverValue): boolean {
    return this.native === other.native
  }
}

/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class EngineBindings {
  private static isBound(binding: unknown): boolean {
    return binding !== undefined
  }
  private constructor() {}
  public static get AimOffset(): boolean {
    return EngineBindings.isBound(Raw.AimOffset)
  }
  public static get Animatable(): boolean {
    return EngineBindings.isBound(Raw.Animatable)
  }
  public static get AnimatedSprite2D(): boolean {
    return EngineBindings.isBound(Raw.AnimatedSprite2D)
  }
  public static get AnimationKeyFrame(): boolean {
    return EngineBindings.isBound(Raw.AnimationKeyFrame)
  }
  public static get AnimationController(): boolean {
    return EngineBindings.isBound(Raw.AnimationController)
  }
  public static get AnimationStateMachine(): boolean {
    return EngineBindings.isBound(Raw.AnimationStateMachine)
  }
  public static get AttributeInfo(): boolean {
    return EngineBindings.isBound(Raw.AttributeInfo)
  }
  public static get Billboard(): boolean {
    return EngineBindings.isBound(Raw.Billboard)
  }
  public static get BillboardSet(): boolean {
    return EngineBindings.isBound(Raw.BillboardSet)
  }
  public static get BlendSpaceResource(): boolean {
    return EngineBindings.isBound(Raw.BlendSpaceResource)
  }
  public static get BlendSpace1D(): boolean {
    return EngineBindings.isBound(Raw.BlendSpace1D)
  }
  public static get BlendSpace2D(): boolean {
    return EngineBindings.isBound(Raw.BlendSpace2D)
  }
  public static get CPUTexture(): boolean {
    return EngineBindings.isBound(Raw.CPUTexture)
  }
  public static get CascadeParticleSystemInstance(): boolean {
    return EngineBindings.isBound(Raw.CascadeParticleSystemInstance)
  }
  public static get CollisionBox2D(): boolean {
    return EngineBindings.isBound(Raw.CollisionBox2D)
  }
  public static get CollisionChain2D(): boolean {
    return EngineBindings.isBound(Raw.CollisionChain2D)
  }
  public static get CollisionCircle2D(): boolean {
    return EngineBindings.isBound(Raw.CollisionCircle2D)
  }
  public static get CollisionEdge2D(): boolean {
    return EngineBindings.isBound(Raw.CollisionEdge2D)
  }
  public static get CollisionPolygon2D(): boolean {
    return EngineBindings.isBound(Raw.CollisionPolygon2D)
  }
  public static get RemoteEvent(): boolean {
    return EngineBindings.isBound(Raw.RemoteEvent)
  }
  public static get ConstraintDistance2D(): boolean {
    return EngineBindings.isBound(Raw.ConstraintDistance2D)
  }
  public static get ConstraintFriction2D(): boolean {
    return EngineBindings.isBound(Raw.ConstraintFriction2D)
  }
  public static get ConstraintGear2D(): boolean {
    return EngineBindings.isBound(Raw.ConstraintGear2D)
  }
  public static get ConstraintMotor2D(): boolean {
    return EngineBindings.isBound(Raw.ConstraintMotor2D)
  }
  public static get ConstraintMouse2D(): boolean {
    return EngineBindings.isBound(Raw.ConstraintMouse2D)
  }
  public static get ConstraintPrismatic2D(): boolean {
    return EngineBindings.isBound(Raw.ConstraintPrismatic2D)
  }
  public static get ConstraintPulley2D(): boolean {
    return EngineBindings.isBound(Raw.ConstraintPulley2D)
  }
  public static get ConstraintRevolute2D(): boolean {
    return EngineBindings.isBound(Raw.ConstraintRevolute2D)
  }
  public static get ConstraintRope2D(): boolean {
    return EngineBindings.isBound(Raw.ConstraintRope2D)
  }
  public static get ConstraintWeld2D(): boolean {
    return EngineBindings.isBound(Raw.ConstraintWeld2D)
  }
  public static get ConstraintWheel2D(): boolean {
    return EngineBindings.isBound(Raw.ConstraintWheel2D)
  }
  public static get CrowdManager(): boolean {
    return EngineBindings.isBound(Raw.CrowdManager)
  }
  public static get CustomGeometryVertex(): boolean {
    return EngineBindings.isBound(Raw.CustomGeometryVertex)
  }
  public static get DecalSet(): boolean {
    return EngineBindings.isBound(Raw.DecalSet)
  }
  public static get DepthOfField(): boolean {
    return EngineBindings.isBound(Raw.DepthOfField)
  }
  public static get DownloadTask(): boolean {
    return EngineBindings.isBound(Raw.DownloadTask)
  }
  public static get DynamicNavigationMesh(): boolean {
    return EngineBindings.isBound(Raw.DynamicNavigationMesh)
  }
  public static get FileSelectorEntry(): boolean {
    return EngineBindings.isBound(Raw.FileSelectorEntry)
  }
  public static get FontManager(): boolean {
    return EngineBindings.isBound(Raw.FontManager)
  }
  public static get GrassField(): boolean {
    return EngineBindings.isBound(Raw.GrassField)
  }
  public static get HttpResponse(): boolean {
    return EngineBindings.isBound(Raw.HttpResponse)
  }
  public static get IKConstraint(): boolean {
    return EngineBindings.isBound(Raw.IKConstraint)
  }
  public static get IKEffector(): boolean {
    return EngineBindings.isBound(Raw.IKEffector)
  }
  public static get IKSolver(): boolean {
    return EngineBindings.isBound(Raw.IKSolver)
  }
  public static get JSONObject(): boolean {
    return EngineBindings.isBound(Raw.JSONObject)
  }
  public static get KawaiiPhysicsCollisionLimitBase(): boolean {
    return EngineBindings.isBound(Raw.KawaiiPhysicsCollisionLimitBase)
  }
  public static get HierarchyContainer(): boolean {
    return EngineBindings.isBound(Raw.HierarchyContainer)
  }
  public static get LocalFogVolume(): boolean {
    return EngineBindings.isBound(Raw.LocalFogVolume)
  }
  public static get ModelMorph(): boolean {
    return EngineBindings.isBound(Raw.ModelMorph)
  }
  public static get NVGglyphPosition(): boolean {
    return EngineBindings.isBound(Raw.NVGglyphPosition)
  }
  public static get NVGtextRow(): boolean {
    return EngineBindings.isBound(Raw.NVGtextRow)
  }
  public static get NavArea(): boolean {
    return EngineBindings.isBound(Raw.NavArea)
  }
  public static get Navigable(): boolean {
    return EngineBindings.isBound(Raw.Navigable)
  }
  public static get NavigationGeometryInfo(): boolean {
    return EngineBindings.isBound(Raw.NavigationGeometryInfo)
  }
  public static get NetworkPriority(): boolean {
    return EngineBindings.isBound(Raw.NetworkPriority)
  }
  public static get Octree(): boolean {
    return EngineBindings.isBound(Raw.Octree)
  }
  public static get OffMeshConnection(): boolean {
    return EngineBindings.isBound(Raw.OffMeshConnection)
  }
  public static get PackageEntry(): boolean {
    return EngineBindings.isBound(Raw.PackageEntry)
  }
  public static get Paintable(): boolean {
    return EngineBindings.isBound(Raw.Paintable)
  }
  public static get ParameterContext(): boolean {
    return EngineBindings.isBound(Raw.ParameterContext)
  }
  public static get ParticleEmitter(): boolean {
    return EngineBindings.isBound(Raw.ParticleEmitter)
  }
  public static get ParticleEmitter2D(): boolean {
    return EngineBindings.isBound(Raw.ParticleEmitter2D)
  }
  public static get PrefabReference(): boolean {
    return EngineBindings.isBound(Raw.PrefabReference)
  }
  public static get ProceduralSky(): boolean {
    return EngineBindings.isBound(Raw.ProceduralSky)
  }
  public static get Renderer2D(): boolean {
    return EngineBindings.isBound(Raw.Renderer2D)
  }
  public static get ResourceWithMetadata(): boolean {
    return EngineBindings.isBound(Raw.ResourceWithMetadata)
  }
  public static get RibbonTrail(): boolean {
    return EngineBindings.isBound(Raw.RibbonTrail)
  }
  public static get SceneArchive(): boolean {
    return EngineBindings.isBound(Raw.SceneArchive)
  }
  public static get SkinTextureBuffer(): boolean {
    return EngineBindings.isBound(Raw.SkinTextureBuffer)
  }
  public static get SkyAtmosphere(): boolean {
    return EngineBindings.isBound(Raw.SkyAtmosphere)
  }
  public static get SkyLightCapture(): boolean {
    return EngineBindings.isBound(Raw.SkyLightCapture)
  }
  public static get SoundListener(): boolean {
    return EngineBindings.isBound(Raw.SoundListener)
  }
  public static get SoundSource3D(): boolean {
    return EngineBindings.isBound(Raw.SoundSource3D)
  }
  public static get SpineInstance(): boolean {
    return EngineBindings.isBound(Raw.SpineInstance)
  }
  public static get SplinePath(): boolean {
    return EngineBindings.isBound(Raw.SplinePath)
  }
  public static get StaticModelGroup(): boolean {
    return EngineBindings.isBound(Raw.StaticModelGroup)
  }
  public static get StaticModelMerger(): boolean {
    return EngineBindings.isBound(Raw.StaticModelMerger)
  }
  public static get StaticSprite2D(): boolean {
    return EngineBindings.isBound(Raw.StaticSprite2D)
  }
  public static get StretchableSprite2D(): boolean {
    return EngineBindings.isBound(Raw.StretchableSprite2D)
  }
  public static get SvgResource(): boolean {
    return EngineBindings.isBound(Raw.SvgResource)
  }
  public static get TileMap2D(): boolean {
    return EngineBindings.isBound(Raw.TileMap2D)
  }
  public static get PropertySet2D(): boolean {
    return EngineBindings.isBound(Raw.PropertySet2D)
  }
  public static get VolumetricCloud(): boolean {
    return EngineBindings.isBound(Raw.VolumetricCloud)
  }
  public static get VoxelCharacterController(): boolean {
    return EngineBindings.isBound(Raw.VoxelCharacterController)
  }
  public static get VoxelConstraint(): boolean {
    return EngineBindings.isBound(Raw.VoxelConstraint)
  }
  public static get VoxelRollingContact(): boolean {
    return EngineBindings.isBound(Raw.VoxelRollingContact)
  }
  public static get VoxelVehicle(): boolean {
    return EngineBindings.isBound(Raw.VoxelVehicle)
  }
  public static get WaterSurface(): boolean {
    return EngineBindings.isBound(Raw.WaterSurface)
  }
  public static get PlaneWaterSurface(): boolean {
    return EngineBindings.isBound(Raw.PlaneWaterSurface)
  }
  public static get GerstnerWaterSurface(): boolean {
    return EngineBindings.isBound(Raw.GerstnerWaterSurface)
  }
  public static get FFTWaterSurface(): boolean {
    return EngineBindings.isBound(Raw.FFTWaterSurface)
  }
  public static get WaterBody(): boolean {
    return EngineBindings.isBound(Raw.WaterBody)
  }
  public static get CrowdObstacleAvoidanceParams(): boolean {
    return EngineBindings.isBound(Raw.CrowdObstacleAvoidanceParams)
  }
  public static get RefCounted(): boolean {
    return EngineBindings.isBound(Raw.RefCounted)
  }
  public static get LogicComponent(): boolean {
    return EngineBindings.isBound(Raw.LogicComponent)
  }
  public static get LuaFile(): boolean {
    return EngineBindings.isBound(Raw.LuaFile)
  }
  public static get SceneResolver(): boolean {
    return EngineBindings.isBound(Raw.SceneResolver)
  }
}

function readHash(value: Raw.StringHash | string): ApiMath.StringHash {
  return typeof value === 'string'
    ? ApiMath.StringHash(value)
    : ApiMath.StringHashInstance.wrap(value)
}
