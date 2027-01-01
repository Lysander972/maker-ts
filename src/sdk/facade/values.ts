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
  private constructor() {}
  public static get AimOffset(): boolean {
    return Raw.AimOffset !== undefined
  }
  public static get Animatable(): boolean {
    return Raw.Animatable !== undefined
  }
  public static get AnimatedSprite2D(): boolean {
    return Raw.AnimatedSprite2D !== undefined
  }
  public static get AnimationKeyFrame(): boolean {
    return Raw.AnimationKeyFrame !== undefined
  }
  public static get AnimationController(): boolean {
    return Raw.AnimationController !== undefined
  }
  public static get AnimationStateMachine(): boolean {
    return Raw.AnimationStateMachine !== undefined
  }
  public static get AttributeInfo(): boolean {
    return Raw.AttributeInfo !== undefined
  }
  public static get Billboard(): boolean {
    return Raw.Billboard !== undefined
  }
  public static get BillboardSet(): boolean {
    return Raw.BillboardSet !== undefined
  }
  public static get BlendSpaceResource(): boolean {
    return Raw.BlendSpaceResource !== undefined
  }
  public static get BlendSpace1D(): boolean {
    return Raw.BlendSpace1D !== undefined
  }
  public static get BlendSpace2D(): boolean {
    return Raw.BlendSpace2D !== undefined
  }
  public static get CPUTexture(): boolean {
    return Raw.CPUTexture !== undefined
  }
  public static get CascadeParticleSystemInstance(): boolean {
    return Raw.CascadeParticleSystemInstance !== undefined
  }
  public static get CollisionBox2D(): boolean {
    return Raw.CollisionBox2D !== undefined
  }
  public static get CollisionChain2D(): boolean {
    return Raw.CollisionChain2D !== undefined
  }
  public static get CollisionCircle2D(): boolean {
    return Raw.CollisionCircle2D !== undefined
  }
  public static get CollisionEdge2D(): boolean {
    return Raw.CollisionEdge2D !== undefined
  }
  public static get CollisionPolygon2D(): boolean {
    return Raw.CollisionPolygon2D !== undefined
  }
  public static get RemoteEvent(): boolean {
    return Raw.RemoteEvent !== undefined
  }
  public static get ConstraintDistance2D(): boolean {
    return Raw.ConstraintDistance2D !== undefined
  }
  public static get ConstraintFriction2D(): boolean {
    return Raw.ConstraintFriction2D !== undefined
  }
  public static get ConstraintGear2D(): boolean {
    return Raw.ConstraintGear2D !== undefined
  }
  public static get ConstraintMotor2D(): boolean {
    return Raw.ConstraintMotor2D !== undefined
  }
  public static get ConstraintMouse2D(): boolean {
    return Raw.ConstraintMouse2D !== undefined
  }
  public static get ConstraintPrismatic2D(): boolean {
    return Raw.ConstraintPrismatic2D !== undefined
  }
  public static get ConstraintPulley2D(): boolean {
    return Raw.ConstraintPulley2D !== undefined
  }
  public static get ConstraintRevolute2D(): boolean {
    return Raw.ConstraintRevolute2D !== undefined
  }
  public static get ConstraintRope2D(): boolean {
    return Raw.ConstraintRope2D !== undefined
  }
  public static get ConstraintWeld2D(): boolean {
    return Raw.ConstraintWeld2D !== undefined
  }
  public static get ConstraintWheel2D(): boolean {
    return Raw.ConstraintWheel2D !== undefined
  }
  public static get CrowdManager(): boolean {
    return Raw.CrowdManager !== undefined
  }
  public static get CustomGeometryVertex(): boolean {
    return Raw.CustomGeometryVertex !== undefined
  }
  public static get DecalSet(): boolean {
    return Raw.DecalSet !== undefined
  }
  public static get DepthOfField(): boolean {
    return Raw.DepthOfField !== undefined
  }
  public static get DownloadTask(): boolean {
    return Raw.DownloadTask !== undefined
  }
  public static get DynamicNavigationMesh(): boolean {
    return Raw.DynamicNavigationMesh !== undefined
  }
  public static get FileSelectorEntry(): boolean {
    return Raw.FileSelectorEntry !== undefined
  }
  public static get FontManager(): boolean {
    return Raw.FontManager !== undefined
  }
  public static get GrassField(): boolean {
    return Raw.GrassField !== undefined
  }
  public static get HttpResponse(): boolean {
    return Raw.HttpResponse !== undefined
  }
  public static get IKConstraint(): boolean {
    return Raw.IKConstraint !== undefined
  }
  public static get IKEffector(): boolean {
    return Raw.IKEffector !== undefined
  }
  public static get IKSolver(): boolean {
    return Raw.IKSolver !== undefined
  }
  public static get JSONObject(): boolean {
    return Raw.JSONObject !== undefined
  }
  public static get KawaiiPhysicsCollisionLimitBase(): boolean {
    return Raw.KawaiiPhysicsCollisionLimitBase !== undefined
  }
  public static get HierarchyContainer(): boolean {
    return Raw.HierarchyContainer !== undefined
  }
  public static get LocalFogVolume(): boolean {
    return Raw.LocalFogVolume !== undefined
  }
  public static get ModelMorph(): boolean {
    return Raw.ModelMorph !== undefined
  }
  public static get NVGglyphPosition(): boolean {
    return Raw.NVGglyphPosition !== undefined
  }
  public static get NVGtextRow(): boolean {
    return Raw.NVGtextRow !== undefined
  }
  public static get NavArea(): boolean {
    return Raw.NavArea !== undefined
  }
  public static get Navigable(): boolean {
    return Raw.Navigable !== undefined
  }
  public static get NavigationGeometryInfo(): boolean {
    return Raw.NavigationGeometryInfo !== undefined
  }
  public static get NetworkPriority(): boolean {
    return Raw.NetworkPriority !== undefined
  }
  public static get Octree(): boolean {
    return Raw.Octree !== undefined
  }
  public static get OffMeshConnection(): boolean {
    return Raw.OffMeshConnection !== undefined
  }
  public static get PackageEntry(): boolean {
    return Raw.PackageEntry !== undefined
  }
  public static get Paintable(): boolean {
    return Raw.Paintable !== undefined
  }
  public static get ParameterContext(): boolean {
    return Raw.ParameterContext !== undefined
  }
  public static get ParticleEmitter(): boolean {
    return Raw.ParticleEmitter !== undefined
  }
  public static get ParticleEmitter2D(): boolean {
    return Raw.ParticleEmitter2D !== undefined
  }
  public static get PrefabReference(): boolean {
    return Raw.PrefabReference !== undefined
  }
  public static get ProceduralSky(): boolean {
    return Raw.ProceduralSky !== undefined
  }
  public static get Renderer2D(): boolean {
    return Raw.Renderer2D !== undefined
  }
  public static get ResourceWithMetadata(): boolean {
    return Raw.ResourceWithMetadata !== undefined
  }
  public static get RibbonTrail(): boolean {
    return Raw.RibbonTrail !== undefined
  }
  public static get SceneArchive(): boolean {
    return Raw.SceneArchive !== undefined
  }
  public static get SkinTextureBuffer(): boolean {
    return Raw.SkinTextureBuffer !== undefined
  }
  public static get SkyAtmosphere(): boolean {
    return Raw.SkyAtmosphere !== undefined
  }
  public static get SkyLightCapture(): boolean {
    return Raw.SkyLightCapture !== undefined
  }
  public static get SoundListener(): boolean {
    return Raw.SoundListener !== undefined
  }
  public static get SoundSource3D(): boolean {
    return Raw.SoundSource3D !== undefined
  }
  public static get SpineInstance(): boolean {
    return Raw.SpineInstance !== undefined
  }
  public static get SplinePath(): boolean {
    return Raw.SplinePath !== undefined
  }
  public static get StaticModelGroup(): boolean {
    return Raw.StaticModelGroup !== undefined
  }
  public static get StaticModelMerger(): boolean {
    return Raw.StaticModelMerger !== undefined
  }
  public static get StaticSprite2D(): boolean {
    return Raw.StaticSprite2D !== undefined
  }
  public static get StretchableSprite2D(): boolean {
    return Raw.StretchableSprite2D !== undefined
  }
  public static get SvgResource(): boolean {
    return Raw.SvgResource !== undefined
  }
  public static get TileMap2D(): boolean {
    return Raw.TileMap2D !== undefined
  }
  public static get PropertySet2D(): boolean {
    return Raw.PropertySet2D !== undefined
  }
  public static get VolumetricCloud(): boolean {
    return Raw.VolumetricCloud !== undefined
  }
  public static get VoxelCharacterController(): boolean {
    return Raw.VoxelCharacterController !== undefined
  }
  public static get VoxelConstraint(): boolean {
    return Raw.VoxelConstraint !== undefined
  }
  public static get VoxelRollingContact(): boolean {
    return Raw.VoxelRollingContact !== undefined
  }
  public static get VoxelVehicle(): boolean {
    return Raw.VoxelVehicle !== undefined
  }
  public static get WaterSurface(): boolean {
    return Raw.WaterSurface !== undefined
  }
  public static get PlaneWaterSurface(): boolean {
    return Raw.PlaneWaterSurface !== undefined
  }
  public static get GerstnerWaterSurface(): boolean {
    return Raw.GerstnerWaterSurface !== undefined
  }
  public static get FFTWaterSurface(): boolean {
    return Raw.FFTWaterSurface !== undefined
  }
  public static get WaterBody(): boolean {
    return Raw.WaterBody !== undefined
  }
  public static get CrowdObstacleAvoidanceParams(): boolean {
    return Raw.CrowdObstacleAvoidanceParams !== undefined
  }
  public static get RefCounted(): boolean {
    return Raw.RefCounted !== undefined
  }
  public static get LogicComponent(): boolean {
    return Raw.LogicComponent !== undefined
  }
  public static get LuaFile(): boolean {
    return Raw.LuaFile !== undefined
  }
  public static get SceneResolver(): boolean {
    return Raw.SceneResolver !== undefined
  }
}

function readHash(value: Raw.StringHash | string): ApiMath.StringHash {
  return typeof value === 'string'
    ? ApiMath.StringHash(value)
    : ApiMath.StringHashInstance.wrap(value)
}
