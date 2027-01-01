import * as ApiMath from './math.js';
import * as ApiResources from './resources.js';
import * as ApiScene from './scene.js';
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class AnimationKeyFrameValue {
    private constructor();
    get time(): number;
    get position(): ApiMath.Vector3Instance;
    get rotation(): ApiMath.QuaternionInstance;
    get scale(): ApiMath.Vector3Instance;
    static create(time: number, position: ApiMath.Vector3Instance, rotation: ApiMath.QuaternionInstance, scale: ApiMath.Vector3Instance): AnimationKeyFrameValue;
}
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class AttributeInfoValue {
    private constructor();
    get type(): number;
    get name(): string;
    get mode(): number;
}
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class BillboardValue {
    private constructor();
    get position(): ApiMath.Vector3Instance;
    get size(): ApiMath.Vector2Instance;
    get uv(): ApiMath.RectInstance;
    get color(): ApiMath.ColorInstance;
    get rotation(): number;
    get anchor(): ApiMath.Vector2Instance;
    get enabled(): boolean;
}
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class RemoteEventValue {
    private constructor();
    get senderID(): number;
    get eventType(): ApiMath.StringHashInstance;
    get eventData(): ApiResources.VariantMapInstance;
    get inOrder(): boolean;
    static create(senderID: number, eventType: ApiMath.StringHashInstance, eventData: ApiResources.VariantMapInstance, inOrder: boolean): RemoteEventValue;
}
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class CustomGeometryVertexValue {
    private constructor();
    get position(): ApiMath.Vector3Instance;
    get normal(): ApiMath.Vector3Instance;
    get color(): number;
    get texCoord(): ApiMath.Vector2Instance;
    get tangent(): ApiMath.Vector4Instance;
}
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class FileSelectorEntryValue {
    private constructor();
    get name(): string;
    get directory(): boolean;
    static create(name: string, directory: boolean): FileSelectorEntryValue;
}
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class KawaiiPhysicsCollisionLimitBaseValue {
    private constructor();
    get drivingBone(): string;
    get offsetLocation(): ApiMath.Vector3Instance;
    get offsetRotation(): ApiMath.QuaternionInstance;
    static create(drivingBone: string, offsetLocation: ApiMath.Vector3Instance, offsetRotation: ApiMath.QuaternionInstance): KawaiiPhysicsCollisionLimitBaseValue;
}
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class ModelMorphValue {
    private constructor();
    get name(): string;
    get nameHash(): ApiMath.StringHashInstance;
}
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class NVGglyphPositionValue {
    private constructor();
    get str(): string;
    get x(): number;
    get minx(): number;
    get maxx(): number;
    static create(str: string, x: number, minx: number, maxx: number): NVGglyphPositionValue;
}
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class NVGtextRowValue {
    private constructor();
    get start(): string;
    get end(): string;
    get next(): string;
    get width(): number;
    get minx(): number;
    get maxx(): number;
    static create(start: string, end: string, next: string, width: number, minx: number, maxx: number): NVGtextRowValue;
}
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class NavigationGeometryInfoValue {
    private constructor();
    get component(): ApiScene.ComponentInstance;
    get lodLevel(): number;
    get transform(): ApiMath.Matrix3x4Instance;
    get boundingBox(): ApiMath.BoundingBoxInstance;
    static create(component: ApiScene.ComponentInstance, lodLevel: number, transform: ApiMath.Matrix3x4Instance, boundingBox: ApiMath.BoundingBoxInstance): NavigationGeometryInfoValue;
}
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class PackageEntryValue {
    private constructor();
    get offset(): number;
    get size(): number;
    get checksum(): number;
}
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class CrowdObstacleAvoidanceParamsValue {
    private constructor();
    get velBias(): number;
    get weightDesVel(): number;
    get weightCurVel(): number;
    get weightSide(): number;
    get weightToi(): number;
    get horizTime(): number;
    get gridSize(): number;
    get adaptiveDivs(): number;
    get adaptiveRings(): number;
    get adaptiveDepth(): number;
    static create(velBias: number, weightDesVel: number, weightCurVel: number, weightSide: number, weightToi: number, horizTime: number, gridSize: number, adaptiveDivs: number, adaptiveRings: number, adaptiveDepth: number): CrowdObstacleAvoidanceParamsValue;
}
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class JSONObjectValue {
    private constructor();
    equals(other: JSONObjectValue): boolean;
}
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class JSONArrayValue {
    private constructor();
    equals(other: JSONArrayValue): boolean;
}
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class LuaFileValue {
    private constructor();
    GetName(): string;
    equals(other: LuaFileValue): boolean;
}
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class SceneResolverValue {
    private constructor();
    equals(other: SceneResolverValue): boolean;
}
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class EngineBindings {
    private static isBound;
    private constructor();
    static get AimOffset(): boolean;
    static get Animatable(): boolean;
    static get AnimatedSprite2D(): boolean;
    static get AnimationKeyFrame(): boolean;
    static get AnimationController(): boolean;
    static get AnimationStateMachine(): boolean;
    static get AttributeInfo(): boolean;
    static get Billboard(): boolean;
    static get BillboardSet(): boolean;
    static get BlendSpaceResource(): boolean;
    static get BlendSpace1D(): boolean;
    static get BlendSpace2D(): boolean;
    static get CPUTexture(): boolean;
    static get CascadeParticleSystemInstance(): boolean;
    static get CollisionBox2D(): boolean;
    static get CollisionChain2D(): boolean;
    static get CollisionCircle2D(): boolean;
    static get CollisionEdge2D(): boolean;
    static get CollisionPolygon2D(): boolean;
    static get RemoteEvent(): boolean;
    static get ConstraintDistance2D(): boolean;
    static get ConstraintFriction2D(): boolean;
    static get ConstraintGear2D(): boolean;
    static get ConstraintMotor2D(): boolean;
    static get ConstraintMouse2D(): boolean;
    static get ConstraintPrismatic2D(): boolean;
    static get ConstraintPulley2D(): boolean;
    static get ConstraintRevolute2D(): boolean;
    static get ConstraintRope2D(): boolean;
    static get ConstraintWeld2D(): boolean;
    static get ConstraintWheel2D(): boolean;
    static get CrowdManager(): boolean;
    static get CustomGeometryVertex(): boolean;
    static get DecalSet(): boolean;
    static get DepthOfField(): boolean;
    static get DownloadTask(): boolean;
    static get DynamicNavigationMesh(): boolean;
    static get FileSelectorEntry(): boolean;
    static get FontManager(): boolean;
    static get GrassField(): boolean;
    static get HttpResponse(): boolean;
    static get IKConstraint(): boolean;
    static get IKEffector(): boolean;
    static get IKSolver(): boolean;
    static get JSONObject(): boolean;
    static get KawaiiPhysicsCollisionLimitBase(): boolean;
    static get HierarchyContainer(): boolean;
    static get LocalFogVolume(): boolean;
    static get ModelMorph(): boolean;
    static get NVGglyphPosition(): boolean;
    static get NVGtextRow(): boolean;
    static get NavArea(): boolean;
    static get Navigable(): boolean;
    static get NavigationGeometryInfo(): boolean;
    static get NetworkPriority(): boolean;
    static get Octree(): boolean;
    static get OffMeshConnection(): boolean;
    static get PackageEntry(): boolean;
    static get Paintable(): boolean;
    static get ParameterContext(): boolean;
    static get ParticleEmitter(): boolean;
    static get ParticleEmitter2D(): boolean;
    static get PrefabReference(): boolean;
    static get ProceduralSky(): boolean;
    static get Renderer2D(): boolean;
    static get ResourceWithMetadata(): boolean;
    static get RibbonTrail(): boolean;
    static get SceneArchive(): boolean;
    static get SkinTextureBuffer(): boolean;
    static get SkyAtmosphere(): boolean;
    static get SkyLightCapture(): boolean;
    static get SoundListener(): boolean;
    static get SoundSource3D(): boolean;
    static get SpineInstance(): boolean;
    static get SplinePath(): boolean;
    static get StaticModelGroup(): boolean;
    static get StaticModelMerger(): boolean;
    static get StaticSprite2D(): boolean;
    static get StretchableSprite2D(): boolean;
    static get SvgResource(): boolean;
    static get TileMap2D(): boolean;
    static get PropertySet2D(): boolean;
    static get VolumetricCloud(): boolean;
    static get VoxelCharacterController(): boolean;
    static get VoxelConstraint(): boolean;
    static get VoxelRollingContact(): boolean;
    static get VoxelVehicle(): boolean;
    static get WaterSurface(): boolean;
    static get PlaneWaterSurface(): boolean;
    static get GerstnerWaterSurface(): boolean;
    static get FFTWaterSurface(): boolean;
    static get WaterBody(): boolean;
    static get CrowdObstacleAvoidanceParams(): boolean;
    static get RefCounted(): boolean;
    static get LogicComponent(): boolean;
    static get LuaFile(): boolean;
    static get SceneResolver(): boolean;
}
