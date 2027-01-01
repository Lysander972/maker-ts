import * as ApiMath from './math.js';
import * as ApiResources from './resources.js';
import * as ApiScene from './scene.js';
/**
 * Animation key frame data record.
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class AnimationKeyFrameValue {
    private constructor();
    /** 时间值。 */
    get time(): number;
    /** 当前位置。 */
    get position(): ApiMath.Vector3Instance;
    /** 相对父级的旋转。 */
    get rotation(): ApiMath.QuaternionInstance;
    /** 缩放系数。 */
    get scale(): ApiMath.Vector3Instance;
    /** 根据各字段构造 AnimationKeyFrame 值。 */
    static create(time: number, position: ApiMath.Vector3Instance, rotation: ApiMath.QuaternionInstance, scale: ApiMath.Vector3Instance): AnimationKeyFrameValue;
}
/**
 * Attribute info data record.
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class AttributeInfoValue {
    private constructor();
    /** The AttributeInfo type. */
    get type(): number;
    /** 对象名称。 */
    get name(): string;
    /** The AttributeInfo mode. */
    get mode(): number;
}
/**
 * Billboard data record.
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class BillboardValue {
    private constructor();
    /** 当前位置。 */
    get position(): ApiMath.Vector3Instance;
    /** 尺寸或大小。 */
    get size(): ApiMath.Vector2Instance;
    /** The Billboard uv. */
    get uv(): ApiMath.RectInstance;
    /** 绘制颜色。 */
    get color(): ApiMath.ColorInstance;
    /** 相对父级的旋转。 */
    get rotation(): number;
    /** The Billboard anchor. */
    get anchor(): ApiMath.Vector2Instance;
    /** 启用状态。 */
    get enabled(): boolean;
}
/**
 * Remote event data record.
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class RemoteEventValue {
    private constructor();
    /** The RemoteEvent sender ID. */
    get senderID(): number;
    /** The RemoteEvent event type. */
    get eventType(): ApiMath.StringHashInstance;
    /** The RemoteEvent event data. */
    get eventData(): ApiResources.VariantMapInstance;
    /** Whether in order is enabled for RemoteEvent. */
    get inOrder(): boolean;
    /** 根据各字段构造 RemoteEvent 值。 */
    static create(senderID: number, eventType: ApiMath.StringHashInstance, eventData: ApiResources.VariantMapInstance, inOrder: boolean): RemoteEventValue;
}
/**
 * Custom geometry vertex data record.
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class CustomGeometryVertexValue {
    private constructor();
    /** 当前位置。 */
    get position(): ApiMath.Vector3Instance;
    /** The CustomGeometryVertex normal. */
    get normal(): ApiMath.Vector3Instance;
    /** 绘制颜色。 */
    get color(): number;
    /** The CustomGeometryVertex tex coord. */
    get texCoord(): ApiMath.Vector2Instance;
    /** The CustomGeometryVertex tangent. */
    get tangent(): ApiMath.Vector4Instance;
}
/**
 * File selector entry data record.
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class FileSelectorEntryValue {
    private constructor();
    /** 对象名称。 */
    get name(): string;
    /** 是否为目录。 */
    get directory(): boolean;
    /** 根据各字段构造 FileSelectorEntry 值。 */
    static create(name: string, directory: boolean): FileSelectorEntryValue;
}
/**
 * Kawaii physics collision limit base value data record.
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class KawaiiPhysicsCollisionLimitBaseValue {
    private constructor();
    /** 驱动碰撞限制的骨骼，序列化字段为 Driving Bone。 */
    get drivingBone(): string;
    /** 相对驱动骨骼的位置偏移，序列化字段为 Offset Location。 */
    get offsetLocation(): ApiMath.Vector3Instance;
    /** 相对驱动骨骼的旋转偏移，序列化字段为 Offset Rotation。 */
    get offsetRotation(): ApiMath.QuaternionInstance;
    /** 根据各字段构造 KawaiiPhysicsCollisionLimitBaseValue 值。 */
    static create(drivingBone: string, offsetLocation: ApiMath.Vector3Instance, offsetRotation: ApiMath.QuaternionInstance): KawaiiPhysicsCollisionLimitBaseValue;
}
/**
 * Model morph data record.
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class ModelMorphValue {
    private constructor();
    /** Morph channel name. Instance weights are controlled through AnimatedModel. */
    get name(): string;
    /** Hash of the morph channel name. */
    get nameHash(): ApiMath.StringHashInstance;
}
/**
 * NV gglyph position data record.
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class NVGglyphPositionValue {
    private constructor();
    /** Character position in string */
    get str(): string;
    /** X position of the glyph */
    get x(): number;
    /** Left bound of the glyph */
    get minx(): number;
    /** Right bound of the glyph */
    get maxx(): number;
    /** 根据各字段构造 NVGglyphPosition 值。 */
    static create(str: string, x: number, minx: number, maxx: number): NVGglyphPositionValue;
}
/**
 * NV gtext row data record.
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class NVGtextRowValue {
    private constructor();
    /** Start of the row */
    get start(): string;
    /** End of the row */
    get end(): string;
    /** Next row start */
    get next(): string;
    /** Logical width of the row */
    get width(): number;
    /** Actual left bound of the row */
    get minx(): number;
    /** Actual right bound of the row */
    get maxx(): number;
    /** 根据各字段构造 NVGtextRow 值。 */
    static create(start: string, end: string, next: string, width: number, minx: number, maxx: number): NVGtextRowValue;
}
/**
 * Navigation geometry info data record.
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class NavigationGeometryInfoValue {
    private constructor();
    /** The NavigationGeometryInfo component. */
    get component(): ApiScene.ComponentInstance;
    /** The NavigationGeometryInfo lod level. */
    get lodLevel(): number;
    /** 局部变换矩阵。 */
    get transform(): ApiMath.Matrix3x4Instance;
    /** The NavigationGeometryInfo bounding box. */
    get boundingBox(): ApiMath.BoundingBoxInstance;
    /** 根据各字段构造 NavigationGeometryInfo 值。 */
    static create(component: ApiScene.ComponentInstance, lodLevel: number, transform: ApiMath.Matrix3x4Instance, boundingBox: ApiMath.BoundingBoxInstance): NavigationGeometryInfoValue;
}
/**
 * Package entry data record.
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class PackageEntryValue {
    private constructor();
    /** The PackageEntry offset. */
    get offset(): number;
    /** 尺寸或大小。 */
    get size(): number;
    /** The PackageEntry checksum. */
    get checksum(): number;
}
/**
 * Crowd obstacle avoidance parameters (from Detour library)
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class CrowdObstacleAvoidanceParamsValue {
    private constructor();
    /** Velocity bias */
    get velBias(): number;
    /** Desired velocity weight */
    get weightDesVel(): number;
    /** Current velocity weight */
    get weightCurVel(): number;
    /** Side bias weight */
    get weightSide(): number;
    /** Time of impact weight */
    get weightToi(): number;
    /** Horizon time */
    get horizTime(): number;
    /** Grid size */
    get gridSize(): number;
    /** Adaptive divisions */
    get adaptiveDivs(): number;
    /** Adaptive rings */
    get adaptiveRings(): number;
    /** Adaptive depth */
    get adaptiveDepth(): number;
    /** 根据各字段构造 CrowdObstacleAvoidanceParams 值。 */
    static create(velBias: number, weightDesVel: number, weightCurVel: number, weightSide: number, weightToi: number, horizTime: number, gridSize: number, adaptiveDivs: number, adaptiveRings: number, adaptiveDepth: number): CrowdObstacleAvoidanceParamsValue;
}
/**
 * JSON object data record.
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class JSONObjectValue {
    private constructor();
    /** 判断两者是否引用同一引擎对象。 */
    equals(other: JSONObjectValue): boolean;
}
/**
 * JSON array data record.
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class JSONArrayValue {
    private constructor();
    /** 判断两者是否引用同一引擎对象。 */
    equals(other: JSONArrayValue): boolean;
}
/**
 * Lua file，继承自 Resource。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class LuaFileValue {
    private constructor();
    /** 返回当前对象的名称。 */
    GetName(): string;
    /** 判断两者是否引用同一引擎对象。 */
    equals(other: LuaFileValue): boolean;
}
/**
 * Scene resolver data record.
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class SceneResolverValue {
    private constructor();
    /** 判断两者是否引用同一引擎对象。 */
    equals(other: SceneResolverValue): boolean;
}
/**
 * 查询当前运行时是否提供指定的引擎绑定。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class EngineBindings {
    private static isBound;
    private constructor();
    /** 检查当前运行时是否绑定了 AimOffset。 */
    static get AimOffset(): boolean;
    /** 检查当前运行时是否绑定了 Animatable。 */
    static get Animatable(): boolean;
    /** 检查当前运行时是否绑定了 AnimatedSprite2D。 */
    static get AnimatedSprite2D(): boolean;
    /** 检查当前运行时是否绑定了 AnimationKeyFrame。 */
    static get AnimationKeyFrame(): boolean;
    /** 检查当前运行时是否绑定了 AnimationController。 */
    static get AnimationController(): boolean;
    /** 检查当前运行时是否绑定了 AnimationStateMachine。 */
    static get AnimationStateMachine(): boolean;
    /** 检查当前运行时是否绑定了 AttributeInfo。 */
    static get AttributeInfo(): boolean;
    /** 检查当前运行时是否绑定了 Billboard。 */
    static get Billboard(): boolean;
    /** 检查当前运行时是否绑定了 BillboardSet。 */
    static get BillboardSet(): boolean;
    /** 检查当前运行时是否绑定了 BlendSpaceResource。 */
    static get BlendSpaceResource(): boolean;
    /** 检查当前运行时是否绑定了 BlendSpace1D。 */
    static get BlendSpace1D(): boolean;
    /** 检查当前运行时是否绑定了 BlendSpace2D。 */
    static get BlendSpace2D(): boolean;
    /** 检查当前运行时是否绑定了 CPUTexture。 */
    static get CPUTexture(): boolean;
    /** 检查当前运行时是否绑定了 CascadeParticleSystemInstance。 */
    static get CascadeParticleSystemInstance(): boolean;
    /** 检查当前运行时是否绑定了 CollisionBox2D。 */
    static get CollisionBox2D(): boolean;
    /** 检查当前运行时是否绑定了 CollisionChain2D。 */
    static get CollisionChain2D(): boolean;
    /** 检查当前运行时是否绑定了 CollisionCircle2D。 */
    static get CollisionCircle2D(): boolean;
    /** 检查当前运行时是否绑定了 CollisionEdge2D。 */
    static get CollisionEdge2D(): boolean;
    /** 检查当前运行时是否绑定了 CollisionPolygon2D。 */
    static get CollisionPolygon2D(): boolean;
    /** 检查当前运行时是否绑定了 RemoteEvent。 */
    static get RemoteEvent(): boolean;
    /** 检查当前运行时是否绑定了 ConstraintDistance2D。 */
    static get ConstraintDistance2D(): boolean;
    /** 检查当前运行时是否绑定了 ConstraintFriction2D。 */
    static get ConstraintFriction2D(): boolean;
    /** 检查当前运行时是否绑定了 ConstraintGear2D。 */
    static get ConstraintGear2D(): boolean;
    /** 检查当前运行时是否绑定了 ConstraintMotor2D。 */
    static get ConstraintMotor2D(): boolean;
    /** 检查当前运行时是否绑定了 ConstraintMouse2D。 */
    static get ConstraintMouse2D(): boolean;
    /** 检查当前运行时是否绑定了 ConstraintPrismatic2D。 */
    static get ConstraintPrismatic2D(): boolean;
    /** 检查当前运行时是否绑定了 ConstraintPulley2D。 */
    static get ConstraintPulley2D(): boolean;
    /** 检查当前运行时是否绑定了 ConstraintRevolute2D。 */
    static get ConstraintRevolute2D(): boolean;
    /** 检查当前运行时是否绑定了 ConstraintRope2D。 */
    static get ConstraintRope2D(): boolean;
    /** 检查当前运行时是否绑定了 ConstraintWeld2D。 */
    static get ConstraintWeld2D(): boolean;
    /** 检查当前运行时是否绑定了 ConstraintWheel2D。 */
    static get ConstraintWheel2D(): boolean;
    /** 检查当前运行时是否绑定了 CrowdManager。 */
    static get CrowdManager(): boolean;
    /** 检查当前运行时是否绑定了 CustomGeometryVertex。 */
    static get CustomGeometryVertex(): boolean;
    /** 检查当前运行时是否绑定了 DecalSet。 */
    static get DecalSet(): boolean;
    /** 检查当前运行时是否绑定了 DepthOfField。 */
    static get DepthOfField(): boolean;
    /** 检查当前运行时是否绑定了 DownloadTask。 */
    static get DownloadTask(): boolean;
    /** 检查当前运行时是否绑定了 DynamicNavigationMesh。 */
    static get DynamicNavigationMesh(): boolean;
    /** 检查当前运行时是否绑定了 FileSelectorEntry。 */
    static get FileSelectorEntry(): boolean;
    /** 检查当前运行时是否绑定了 FontManager。 */
    static get FontManager(): boolean;
    /** 检查当前运行时是否绑定了 GrassField。 */
    static get GrassField(): boolean;
    /** 检查当前运行时是否绑定了 HttpResponse。 */
    static get HttpResponse(): boolean;
    /** 检查当前运行时是否绑定了 IKConstraint。 */
    static get IKConstraint(): boolean;
    /** 检查当前运行时是否绑定了 IKEffector。 */
    static get IKEffector(): boolean;
    /** 检查当前运行时是否绑定了 IKSolver。 */
    static get IKSolver(): boolean;
    /** 检查当前运行时是否绑定了 JSONObject。 */
    static get JSONObject(): boolean;
    /** 检查当前运行时是否绑定了 KawaiiPhysicsCollisionLimitBase。 */
    static get KawaiiPhysicsCollisionLimitBase(): boolean;
    /** 检查当前运行时是否绑定了 HierarchyContainer。 */
    static get HierarchyContainer(): boolean;
    /** 检查当前运行时是否绑定了 LocalFogVolume。 */
    static get LocalFogVolume(): boolean;
    /** 检查当前运行时是否绑定了 ModelMorph。 */
    static get ModelMorph(): boolean;
    /** 检查当前运行时是否绑定了 NVGglyphPosition。 */
    static get NVGglyphPosition(): boolean;
    /** 检查当前运行时是否绑定了 NVGtextRow。 */
    static get NVGtextRow(): boolean;
    /** 检查当前运行时是否绑定了 NavArea。 */
    static get NavArea(): boolean;
    /** 检查当前运行时是否绑定了 Navigable。 */
    static get Navigable(): boolean;
    /** 检查当前运行时是否绑定了 NavigationGeometryInfo。 */
    static get NavigationGeometryInfo(): boolean;
    /** 检查当前运行时是否绑定了 NetworkPriority。 */
    static get NetworkPriority(): boolean;
    /** 检查当前运行时是否绑定了 Octree。 */
    static get Octree(): boolean;
    /** 检查当前运行时是否绑定了 OffMeshConnection。 */
    static get OffMeshConnection(): boolean;
    /** 检查当前运行时是否绑定了 PackageEntry。 */
    static get PackageEntry(): boolean;
    /** 检查当前运行时是否绑定了 Paintable。 */
    static get Paintable(): boolean;
    /** 检查当前运行时是否绑定了 ParameterContext。 */
    static get ParameterContext(): boolean;
    /** 检查当前运行时是否绑定了 ParticleEmitter。 */
    static get ParticleEmitter(): boolean;
    /** 检查当前运行时是否绑定了 ParticleEmitter2D。 */
    static get ParticleEmitter2D(): boolean;
    /** 检查当前运行时是否绑定了 PrefabReference。 */
    static get PrefabReference(): boolean;
    /** 检查当前运行时是否绑定了 ProceduralSky。 */
    static get ProceduralSky(): boolean;
    /** 检查当前运行时是否绑定了 Renderer2D。 */
    static get Renderer2D(): boolean;
    /** 检查当前运行时是否绑定了 ResourceWithMetadata。 */
    static get ResourceWithMetadata(): boolean;
    /** 检查当前运行时是否绑定了 RibbonTrail。 */
    static get RibbonTrail(): boolean;
    /** 检查当前运行时是否绑定了 SceneArchive。 */
    static get SceneArchive(): boolean;
    /** 检查当前运行时是否绑定了 SkinTextureBuffer。 */
    static get SkinTextureBuffer(): boolean;
    /** 检查当前运行时是否绑定了 SkyAtmosphere。 */
    static get SkyAtmosphere(): boolean;
    /** 检查当前运行时是否绑定了 SkyLightCapture。 */
    static get SkyLightCapture(): boolean;
    /** 检查当前运行时是否绑定了 SoundListener。 */
    static get SoundListener(): boolean;
    /** 检查当前运行时是否绑定了 SoundSource3D。 */
    static get SoundSource3D(): boolean;
    /** 检查当前运行时是否绑定了 SpineInstance。 */
    static get SpineInstance(): boolean;
    /** 检查当前运行时是否绑定了 SplinePath。 */
    static get SplinePath(): boolean;
    /** 检查当前运行时是否绑定了 StaticModelGroup。 */
    static get StaticModelGroup(): boolean;
    /** 检查当前运行时是否绑定了 StaticModelMerger。 */
    static get StaticModelMerger(): boolean;
    /** 检查当前运行时是否绑定了 StaticSprite2D。 */
    static get StaticSprite2D(): boolean;
    /** 检查当前运行时是否绑定了 StretchableSprite2D。 */
    static get StretchableSprite2D(): boolean;
    /** 检查当前运行时是否绑定了 SvgResource。 */
    static get SvgResource(): boolean;
    /** 检查当前运行时是否绑定了 TileMap2D。 */
    static get TileMap2D(): boolean;
    /** 检查当前运行时是否绑定了 PropertySet2D。 */
    static get PropertySet2D(): boolean;
    /** 检查当前运行时是否绑定了 VolumetricCloud。 */
    static get VolumetricCloud(): boolean;
    /** 检查当前运行时是否绑定了 VoxelCharacterController。 */
    static get VoxelCharacterController(): boolean;
    /** 检查当前运行时是否绑定了 VoxelConstraint。 */
    static get VoxelConstraint(): boolean;
    /** 检查当前运行时是否绑定了 VoxelRollingContact。 */
    static get VoxelRollingContact(): boolean;
    /** 检查当前运行时是否绑定了 VoxelVehicle。 */
    static get VoxelVehicle(): boolean;
    /** 检查当前运行时是否绑定了 WaterSurface。 */
    static get WaterSurface(): boolean;
    /** 检查当前运行时是否绑定了 PlaneWaterSurface。 */
    static get PlaneWaterSurface(): boolean;
    /** 检查当前运行时是否绑定了 GerstnerWaterSurface。 */
    static get GerstnerWaterSurface(): boolean;
    /** 检查当前运行时是否绑定了 FFTWaterSurface。 */
    static get FFTWaterSurface(): boolean;
    /** 检查当前运行时是否绑定了 WaterBody。 */
    static get WaterBody(): boolean;
    /** 检查当前运行时是否绑定了 CrowdObstacleAvoidanceParams。 */
    static get CrowdObstacleAvoidanceParams(): boolean;
    /** 检查当前运行时是否绑定了 RefCounted。 */
    static get RefCounted(): boolean;
    /** 检查当前运行时是否绑定了 LogicComponent。 */
    static get LogicComponent(): boolean;
    /** 检查当前运行时是否绑定了 LuaFile。 */
    static get LuaFile(): boolean;
    /** 检查当前运行时是否绑定了 SceneResolver。 */
    static get SceneResolver(): boolean;
}
