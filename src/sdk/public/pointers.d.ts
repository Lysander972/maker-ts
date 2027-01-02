import { Animatable, EngineObject, RefCounted, Variant, Animation, AnimationSet2D, Audio, AudioBiquadEffect, AudioBuffer, AudioCompressorEffect, AudioEffect, AudioGainEffect, AudioReverbEffect, AudioSoftClipEffect, BlendSpace1D, BlendSpace2D, BlendSpaceBase, BlendSpaceResource, CPUTexture, CascadeParticleSystem, ColorLUT, File, FileSystem, Font, Geometry, Image, IndexBuffer, JSONFile, Material, Model, ObjectAnimation, PackageFile, ParticleEffect, ParticleEffect2D, Pass, PrefabResource, Resource, ResourceWithMetadata, Serializable, Sound, Sprite2D, SpriteSheet2D, SurfaceShader, SvgElement, SvgInstance, SvgResource, Technique, Texture, Texture2D, Texture2DArray, Texture3D, TextureCube, TmxFile2D, ValueAnimation, VertexBuffer, VideoTexture, VoxelModel, WaterViewState, XMLFile } from './resources.js';
import * as SceneObjects from './scene.js';
import * as Rendering from './rendering.js';
import * as Services from './services.js';
import * as Widgets from './widgets.js';
/**
 * Parameter context，继承自 Object。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class ParameterContext {
    private readonly __ParameterContext;
    /** 通过父类读取同一引擎对象的继承成员。 */
    get base(): EngineObject;
    private constructor();
    /** Check for parameter on ParameterContext. */
    HasParameter(name: string): boolean;
    /** Set ParameterContext float. */
    SetFloat(name: string, value: number): void;
    /** Set ParameterContext int. */
    SetInt(name: string, value: number): void;
    /** Set ParameterContext bool. */
    SetBool(name: string, value: boolean): void;
    /** Set ParameterContext trigger. */
    SetTrigger(name: string): void;
    /** Return ParameterContext float. */
    GetFloat(name: string): number;
    /** Return ParameterContext int. */
    GetInt(name: string): number;
    /** Return ParameterContext bool. */
    GetBool(name: string): boolean;
    /** Check whether ParameterContext is trigger activated. */
    IsTriggerActivated(name: string): boolean;
    /** 读取当前值。 */
    GetValue(name: string): Variant;
    /** 清空当前内容。 */
    Clear(): void;
    /** 恢复对象的默认属性值。 */
    ResetToDefaults(): void;
    /** Reset ParameterContext triggers. */
    ResetTriggers(): void;
    /** Debug print on ParameterContext. */
    DebugPrint(): void;
    /** 写入当前值。 */
    SetValue(name: string, value: Variant): void;
    /** Define ParameterContext parameter. */
    DefineParameter(name: string, kind: number, value?: Variant, min?: number, max?: number): void;
}
/** 按引擎类型名解析 Variant 中的对象指针。 */
interface PointerTypes {
    /** 以类型名 AimOffset 查询时返回的引擎对象类型。 */
    readonly AimOffset: SceneObjects.AimOffset;
    /** 以类型名 Animatable 查询时返回的引擎对象类型。 */
    readonly Animatable: Animatable;
    /** 以类型名 AnimatedModel 查询时返回的引擎对象类型。 */
    readonly AnimatedModel: SceneObjects.AnimatedModel;
    /** 以类型名 AnimatedSprite2D 查询时返回的引擎对象类型。 */
    readonly AnimatedSprite2D: SceneObjects.AnimatedSprite2D;
    /** 以类型名 Animation 查询时返回的引擎对象类型。 */
    readonly Animation: Animation;
    /** 以类型名 AnimationController 查询时返回的引擎对象类型。 */
    readonly AnimationController: SceneObjects.AnimationController;
    /** 以类型名 AnimationSet2D 查询时返回的引擎对象类型。 */
    readonly AnimationSet2D: AnimationSet2D;
    /** 以类型名 AnimationStateMachine 查询时返回的引擎对象类型。 */
    readonly AnimationStateMachine: SceneObjects.AnimationStateMachine;
    /** 以类型名 Audio 查询时返回的引擎对象类型。 */
    readonly Audio: Audio;
    /** 以类型名 AudioBiquadEffect 查询时返回的引擎对象类型。 */
    readonly AudioBiquadEffect: AudioBiquadEffect;
    /** 以类型名 AudioBuffer 查询时返回的引擎对象类型。 */
    readonly AudioBuffer: AudioBuffer;
    /** 以类型名 AudioCompressorEffect 查询时返回的引擎对象类型。 */
    readonly AudioCompressorEffect: AudioCompressorEffect;
    /** 以类型名 AudioEffect 查询时返回的引擎对象类型。 */
    readonly AudioEffect: AudioEffect;
    /** 以类型名 AudioGainEffect 查询时返回的引擎对象类型。 */
    readonly AudioGainEffect: AudioGainEffect;
    /** 以类型名 AudioReverbEffect 查询时返回的引擎对象类型。 */
    readonly AudioReverbEffect: AudioReverbEffect;
    /** 以类型名 AudioSoftClipEffect 查询时返回的引擎对象类型。 */
    readonly AudioSoftClipEffect: AudioSoftClipEffect;
    /** 以类型名 BillboardSet 查询时返回的引擎对象类型。 */
    readonly BillboardSet: SceneObjects.BillboardSet;
    /** 以类型名 BlendSpace1D 查询时返回的引擎对象类型。 */
    readonly BlendSpace1D: BlendSpace1D;
    /** 以类型名 BlendSpace2D 查询时返回的引擎对象类型。 */
    readonly BlendSpace2D: BlendSpace2D;
    /** 以类型名 BlendSpaceBase 查询时返回的引擎对象类型。 */
    readonly BlendSpaceBase: BlendSpaceBase;
    /** 以类型名 BlendSpaceResource 查询时返回的引擎对象类型。 */
    readonly BlendSpaceResource: BlendSpaceResource;
    /** 以类型名 BorderImage 查询时返回的引擎对象类型。 */
    readonly BorderImage: Widgets.BorderImage;
    /** 以类型名 Button 查询时返回的引擎对象类型。 */
    readonly Button: Widgets.Button;
    /** 以类型名 CPUTexture 查询时返回的引擎对象类型。 */
    readonly CPUTexture: CPUTexture;
    /** 以类型名 Camera 查询时返回的引擎对象类型。 */
    readonly Camera: SceneObjects.Camera;
    /** 以类型名 CascadeParticleSystem 查询时返回的引擎对象类型。 */
    readonly CascadeParticleSystem: CascadeParticleSystem;
    /** 以类型名 CascadeParticleSystemInstance 查询时返回的引擎对象类型。 */
    readonly CascadeParticleSystemInstance: SceneObjects.CascadeParticleSystemInstance;
    /** 以类型名 CharacterComponent 查询时返回的引擎对象类型。 */
    readonly CharacterComponent: SceneObjects.CharacterComponent;
    /** 以类型名 CheckBox 查询时返回的引擎对象类型。 */
    readonly CheckBox: Widgets.CheckBox;
    /** 以类型名 CollisionBox2D 查询时返回的引擎对象类型。 */
    readonly CollisionBox2D: SceneObjects.CollisionBox2D;
    /** 以类型名 CollisionChain2D 查询时返回的引擎对象类型。 */
    readonly CollisionChain2D: SceneObjects.CollisionChain2D;
    /** 以类型名 CollisionCircle2D 查询时返回的引擎对象类型。 */
    readonly CollisionCircle2D: SceneObjects.CollisionCircle2D;
    /** 以类型名 CollisionEdge2D 查询时返回的引擎对象类型。 */
    readonly CollisionEdge2D: SceneObjects.CollisionEdge2D;
    /** 以类型名 CollisionPolygon2D 查询时返回的引擎对象类型。 */
    readonly CollisionPolygon2D: SceneObjects.CollisionPolygon2D;
    /** 以类型名 CollisionShape 查询时返回的引擎对象类型。 */
    readonly CollisionShape: SceneObjects.CollisionShape;
    /** 以类型名 CollisionShape2D 查询时返回的引擎对象类型。 */
    readonly CollisionShape2D: SceneObjects.CollisionShape2D;
    /** 以类型名 ColorLUT 查询时返回的引擎对象类型。 */
    readonly ColorLUT: ColorLUT;
    /** 以类型名 Component 查询时返回的引擎对象类型。 */
    readonly Component: SceneObjects.Component;
    /** 以类型名 ComputeBuffer 查询时返回的引擎对象类型。 */
    readonly ComputeBuffer: Rendering.ComputeBuffer;
    /** 以类型名 ComputeDispatch 查询时返回的引擎对象类型。 */
    readonly ComputeDispatch: Rendering.ComputeDispatch;
    /** 以类型名 ComputeReadback 查询时返回的引擎对象类型。 */
    readonly ComputeReadback: Rendering.ComputeReadback;
    /** 以类型名 Connection 查询时返回的引擎对象类型。 */
    readonly Connection: Services.Connection;
    /** 以类型名 Console 查询时返回的引擎对象类型。 */
    readonly Console: Services.Console;
    /** 以类型名 Constraint 查询时返回的引擎对象类型。 */
    readonly Constraint: SceneObjects.Constraint;
    /** 以类型名 Constraint2D 查询时返回的引擎对象类型。 */
    readonly Constraint2D: SceneObjects.Constraint2D;
    /** 以类型名 ConstraintDistance2D 查询时返回的引擎对象类型。 */
    readonly ConstraintDistance2D: SceneObjects.ConstraintDistance2D;
    /** 以类型名 ConstraintFriction2D 查询时返回的引擎对象类型。 */
    readonly ConstraintFriction2D: SceneObjects.ConstraintFriction2D;
    /** 以类型名 ConstraintGear2D 查询时返回的引擎对象类型。 */
    readonly ConstraintGear2D: SceneObjects.ConstraintGear2D;
    /** 以类型名 ConstraintMotor2D 查询时返回的引擎对象类型。 */
    readonly ConstraintMotor2D: SceneObjects.ConstraintMotor2D;
    /** 以类型名 ConstraintMouse2D 查询时返回的引擎对象类型。 */
    readonly ConstraintMouse2D: SceneObjects.ConstraintMouse2D;
    /** 以类型名 ConstraintPrismatic2D 查询时返回的引擎对象类型。 */
    readonly ConstraintPrismatic2D: SceneObjects.ConstraintPrismatic2D;
    /** 以类型名 ConstraintPulley2D 查询时返回的引擎对象类型。 */
    readonly ConstraintPulley2D: SceneObjects.ConstraintPulley2D;
    /** 以类型名 ConstraintRevolute2D 查询时返回的引擎对象类型。 */
    readonly ConstraintRevolute2D: SceneObjects.ConstraintRevolute2D;
    /** 以类型名 ConstraintRope2D 查询时返回的引擎对象类型。 */
    readonly ConstraintRope2D: SceneObjects.ConstraintRope2D;
    /** 以类型名 ConstraintWeld2D 查询时返回的引擎对象类型。 */
    readonly ConstraintWeld2D: SceneObjects.ConstraintWeld2D;
    /** 以类型名 ConstraintWheel2D 查询时返回的引擎对象类型。 */
    readonly ConstraintWheel2D: SceneObjects.ConstraintWheel2D;
    /** 以类型名 CrowdAgent 查询时返回的引擎对象类型。 */
    readonly CrowdAgent: SceneObjects.CrowdAgent;
    /** 以类型名 CrowdManager 查询时返回的引擎对象类型。 */
    readonly CrowdManager: SceneObjects.CrowdManager;
    /** 以类型名 Cursor 查询时返回的引擎对象类型。 */
    readonly Cursor: Widgets.Cursor;
    /** 以类型名 CustomGeometry 查询时返回的引擎对象类型。 */
    readonly CustomGeometry: SceneObjects.CustomGeometry;
    /** 以类型名 Database 查询时返回的引擎对象类型。 */
    readonly Database: Services.Database;
    /** 以类型名 DbConnection 查询时返回的引擎对象类型。 */
    readonly DbConnection: Services.DbConnection;
    /** 以类型名 DebugHud 查询时返回的引擎对象类型。 */
    readonly DebugHud: Services.DebugHud;
    /** 以类型名 DebugRenderer 查询时返回的引擎对象类型。 */
    readonly DebugRenderer: SceneObjects.DebugRenderer;
    /** 以类型名 DecalSet 查询时返回的引擎对象类型。 */
    readonly DecalSet: SceneObjects.DecalSet;
    /** 以类型名 DepthOfField 查询时返回的引擎对象类型。 */
    readonly DepthOfField: SceneObjects.DepthOfField;
    /** 以类型名 DownloadManager 查询时返回的引擎对象类型。 */
    readonly DownloadManager: Services.DownloadManager;
    /** 以类型名 DownloadTask 查询时返回的引擎对象类型。 */
    readonly DownloadTask: Services.DownloadTask;
    /** 以类型名 Drawable 查询时返回的引擎对象类型。 */
    readonly Drawable: SceneObjects.Drawable;
    /** 以类型名 Drawable2D 查询时返回的引擎对象类型。 */
    readonly Drawable2D: SceneObjects.Drawable2D;
    /** 以类型名 DropDownList 查询时返回的引擎对象类型。 */
    readonly DropDownList: Widgets.DropDownList;
    /** 以类型名 DynamicNavigationMesh 查询时返回的引擎对象类型。 */
    readonly DynamicNavigationMesh: SceneObjects.DynamicNavigationMesh;
    /** 以类型名 Engine 查询时返回的引擎对象类型。 */
    readonly Engine: Services.Engine;
    /** 以类型名 FFTWaterSurface 查询时返回的引擎对象类型。 */
    readonly FFTWaterSurface: SceneObjects.FFTWaterSurface;
    /** 以类型名 File 查询时返回的引擎对象类型。 */
    readonly File: File;
    /** 以类型名 FileSelector 查询时返回的引擎对象类型。 */
    readonly FileSelector: Services.FileSelector;
    /** 以类型名 FileSystem 查询时返回的引擎对象类型。 */
    readonly FileSystem: FileSystem;
    /** 以类型名 Font 查询时返回的引擎对象类型。 */
    readonly Font: Font;
    /** 以类型名 FontManager 查询时返回的引擎对象类型。 */
    readonly FontManager: Services.FontManager;
    /** 以类型名 Geometry 查询时返回的引擎对象类型。 */
    readonly Geometry: Geometry;
    /** 以类型名 GerstnerWaterSurface 查询时返回的引擎对象类型。 */
    readonly GerstnerWaterSurface: SceneObjects.GerstnerWaterSurface;
    /** 以类型名 Graphics 查询时返回的引擎对象类型。 */
    readonly Graphics: Services.Graphics;
    /** 以类型名 GrassField 查询时返回的引擎对象类型。 */
    readonly GrassField: SceneObjects.GrassField;
    /** 以类型名 HierarchyContainer 查询时返回的引擎对象类型。 */
    readonly HierarchyContainer: Widgets.HierarchyContainer;
    /** 以类型名 HttpClient 查询时返回的引擎对象类型。 */
    readonly HttpClient: Services.HttpClient;
    /** 以类型名 HttpManager 查询时返回的引擎对象类型。 */
    readonly HttpManager: Services.HttpManager;
    /** 以类型名 HttpRequest 查询时返回的引擎对象类型。 */
    readonly HttpRequest: Services.HttpRequest;
    /** 以类型名 IKConstraint 查询时返回的引擎对象类型。 */
    readonly IKConstraint: SceneObjects.IKConstraint;
    /** 以类型名 IKEffector 查询时返回的引擎对象类型。 */
    readonly IKEffector: SceneObjects.IKEffector;
    /** 以类型名 IKSolver 查询时返回的引擎对象类型。 */
    readonly IKSolver: SceneObjects.IKSolver;
    /** 以类型名 Image 查询时返回的引擎对象类型。 */
    readonly Image: Image;
    /** 以类型名 IndexBuffer 查询时返回的引擎对象类型。 */
    readonly IndexBuffer: IndexBuffer;
    /** 以类型名 Input 查询时返回的引擎对象类型。 */
    readonly Input: Services.Input;
    /** 以类型名 JSONFile 查询时返回的引擎对象类型。 */
    readonly JSONFile: JSONFile;
    /** 以类型名 KawaiiPhysics 查询时返回的引擎对象类型。 */
    readonly KawaiiPhysics: SceneObjects.KawaiiPhysics;
    /** 以类型名 KinematicCharacterController 查询时返回的引擎对象类型。 */
    readonly KinematicCharacterController: SceneObjects.KinematicCharacterController;
    /** 以类型名 Light 查询时返回的引擎对象类型。 */
    readonly Light: SceneObjects.Light;
    /** 以类型名 LineEdit 查询时返回的引擎对象类型。 */
    readonly LineEdit: Widgets.LineEdit;
    /** 以类型名 ListView 查询时返回的引擎对象类型。 */
    readonly ListView: Widgets.ListView;
    /** 以类型名 LocalFogVolume 查询时返回的引擎对象类型。 */
    readonly LocalFogVolume: SceneObjects.LocalFogVolume;
    /** 以类型名 Localization 查询时返回的引擎对象类型。 */
    readonly Localization: Services.Localization;
    /** 以类型名 Log 查询时返回的引擎对象类型。 */
    readonly Log: Services.Log;
    /** 以类型名 LogicComponent 查询时返回的引擎对象类型。 */
    readonly LogicComponent: SceneObjects.LogicComponent;
    /** 以类型名 LuaScriptInstance 查询时返回的引擎对象类型。 */
    readonly LuaScriptInstance: SceneObjects.LuaScriptInstance;
    /** 以类型名 Material 查询时返回的引擎对象类型。 */
    readonly Material: Material;
    /** 以类型名 Menu 查询时返回的引擎对象类型。 */
    readonly Menu: Widgets.Menu;
    /** 以类型名 MergedStaticModel 查询时返回的引擎对象类型。 */
    readonly MergedStaticModel: SceneObjects.MergedStaticModel;
    /** 以类型名 MessageBox 查询时返回的引擎对象类型。 */
    readonly MessageBox: Widgets.MessageBox;
    /** 以类型名 Model 查询时返回的引擎对象类型。 */
    readonly Model: Model;
    /** 以类型名 NamedPipe 查询时返回的引擎对象类型。 */
    readonly NamedPipe: Services.NamedPipe;
    /** 以类型名 NavArea 查询时返回的引擎对象类型。 */
    readonly NavArea: SceneObjects.NavArea;
    /** 以类型名 Navigable 查询时返回的引擎对象类型。 */
    readonly Navigable: SceneObjects.Navigable;
    /** 以类型名 NavigationMesh 查询时返回的引擎对象类型。 */
    readonly NavigationMesh: SceneObjects.NavigationMesh;
    /** 以类型名 NetworkPriority 查询时返回的引擎对象类型。 */
    readonly NetworkPriority: SceneObjects.NetworkPriority;
    /** 以类型名 Node 查询时返回的引擎对象类型。 */
    readonly Node: SceneObjects.Node;
    /** 以类型名 Object 查询时返回的引擎对象类型。 */
    readonly Object: EngineObject;
    /** 以类型名 ObjectAnimation 查询时返回的引擎对象类型。 */
    readonly ObjectAnimation: ObjectAnimation;
    /** 以类型名 Obstacle 查询时返回的引擎对象类型。 */
    readonly Obstacle: SceneObjects.Obstacle;
    /** 以类型名 Octree 查询时返回的引擎对象类型。 */
    readonly Octree: SceneObjects.Octree;
    /** 以类型名 OffMeshConnection 查询时返回的引擎对象类型。 */
    readonly OffMeshConnection: SceneObjects.OffMeshConnection;
    /** 以类型名 PackageFile 查询时返回的引擎对象类型。 */
    readonly PackageFile: PackageFile;
    /** 以类型名 Paintable 查询时返回的引擎对象类型。 */
    readonly Paintable: SceneObjects.Paintable;
    /** 以类型名 ParameterContext 查询时返回的引擎对象类型。 */
    readonly ParameterContext: ParameterContext;
    /** 以类型名 ParticleEffect 查询时返回的引擎对象类型。 */
    readonly ParticleEffect: ParticleEffect;
    /** 以类型名 ParticleEffect2D 查询时返回的引擎对象类型。 */
    readonly ParticleEffect2D: ParticleEffect2D;
    /** 以类型名 ParticleEmitter 查询时返回的引擎对象类型。 */
    readonly ParticleEmitter: SceneObjects.ParticleEmitter;
    /** 以类型名 ParticleEmitter2D 查询时返回的引擎对象类型。 */
    readonly ParticleEmitter2D: SceneObjects.ParticleEmitter2D;
    /** 以类型名 Pass 查询时返回的引擎对象类型。 */
    readonly Pass: Pass;
    /** 以类型名 PhysicsWorld 查询时返回的引擎对象类型。 */
    readonly PhysicsWorld: SceneObjects.PhysicsWorld;
    /** 以类型名 PhysicsWorld2D 查询时返回的引擎对象类型。 */
    readonly PhysicsWorld2D: SceneObjects.PhysicsWorld2D;
    /** 以类型名 PlaneWaterSurface 查询时返回的引擎对象类型。 */
    readonly PlaneWaterSurface: SceneObjects.PlaneWaterSurface;
    /** 以类型名 PrefabReference 查询时返回的引擎对象类型。 */
    readonly PrefabReference: SceneObjects.PrefabReference;
    /** 以类型名 PrefabResource 查询时返回的引擎对象类型。 */
    readonly PrefabResource: PrefabResource;
    /** 以类型名 ProceduralGeometry 查询时返回的引擎对象类型。 */
    readonly ProceduralGeometry: Rendering.ProceduralGeometry;
    /** 以类型名 ProceduralSky 查询时返回的引擎对象类型。 */
    readonly ProceduralSky: SceneObjects.ProceduralSky;
    /** 以类型名 ProgressBar 查询时返回的引擎对象类型。 */
    readonly ProgressBar: Widgets.ProgressBar;
    /** 以类型名 RaycastVehicle 查询时返回的引擎对象类型。 */
    readonly RaycastVehicle: SceneObjects.RaycastVehicle;
    /** 以类型名 RefCounted 查询时返回的引擎对象类型。 */
    readonly RefCounted: RefCounted;
    /** 以类型名 Renderer2D 查询时返回的引擎对象类型。 */
    readonly Renderer2D: SceneObjects.Renderer2D;
    /** 以类型名 Resource 查询时返回的引擎对象类型。 */
    readonly Resource: Resource;
    /** 以类型名 ResourceWithMetadata 查询时返回的引擎对象类型。 */
    readonly ResourceWithMetadata: ResourceWithMetadata;
    /** 以类型名 RibbonTrail 查询时返回的引擎对象类型。 */
    readonly RibbonTrail: SceneObjects.RibbonTrail;
    /** 以类型名 RigidBody 查询时返回的引擎对象类型。 */
    readonly RigidBody: SceneObjects.RigidBody;
    /** 以类型名 RigidBody2D 查询时返回的引擎对象类型。 */
    readonly RigidBody2D: SceneObjects.RigidBody2D;
    /** 以类型名 RuntimeDebugger 查询时返回的引擎对象类型。 */
    readonly RuntimeDebugger: Services.RuntimeDebugger;
    /** 以类型名 Scene 查询时返回的引擎对象类型。 */
    readonly Scene: SceneObjects.Scene;
    /** 以类型名 ScrollBar 查询时返回的引擎对象类型。 */
    readonly ScrollBar: Widgets.ScrollBar;
    /** 以类型名 ScrollView 查询时返回的引擎对象类型。 */
    readonly ScrollView: Widgets.ScrollView;
    /** 以类型名 Serializable 查询时返回的引擎对象类型。 */
    readonly Serializable: Serializable;
    /** 以类型名 SkinTextureBuffer 查询时返回的引擎对象类型。 */
    readonly SkinTextureBuffer: SceneObjects.SkinTextureBuffer;
    /** 以类型名 SkyAtmosphere 查询时返回的引擎对象类型。 */
    readonly SkyAtmosphere: SceneObjects.SkyAtmosphere;
    /** 以类型名 SkyLightCapture 查询时返回的引擎对象类型。 */
    readonly SkyLightCapture: SceneObjects.SkyLightCapture;
    /** 以类型名 Skybox 查询时返回的引擎对象类型。 */
    readonly Skybox: SceneObjects.Skybox;
    /** 以类型名 Slider 查询时返回的引擎对象类型。 */
    readonly Slider: Widgets.Slider;
    /** 以类型名 Sound 查询时返回的引擎对象类型。 */
    readonly Sound: Sound;
    /** 以类型名 SoundListener 查询时返回的引擎对象类型。 */
    readonly SoundListener: SceneObjects.SoundListener;
    /** 以类型名 SoundSource 查询时返回的引擎对象类型。 */
    readonly SoundSource: SceneObjects.SoundSource;
    /** 以类型名 SoundSource3D 查询时返回的引擎对象类型。 */
    readonly SoundSource3D: SceneObjects.SoundSource3D;
    /** 以类型名 SpineBone 查询时返回的引擎对象类型。 */
    readonly SpineBone: Rendering.SpineBone;
    /** 以类型名 SpineInstance 查询时返回的引擎对象类型。 */
    readonly SpineInstance: Rendering.SpineInstance;
    /** 以类型名 SpineSlot 查询时返回的引擎对象类型。 */
    readonly SpineSlot: Rendering.SpineSlot;
    /** 以类型名 SplinePath 查询时返回的引擎对象类型。 */
    readonly SplinePath: SceneObjects.SplinePath;
    /** 以类型名 Sprite 查询时返回的引擎对象类型。 */
    readonly Sprite: SceneObjects.Sprite;
    /** 以类型名 Sprite2D 查询时返回的引擎对象类型。 */
    readonly Sprite2D: Sprite2D;
    /** 以类型名 SpriteSheet2D 查询时返回的引擎对象类型。 */
    readonly SpriteSheet2D: SpriteSheet2D;
    /** 以类型名 StaticModel 查询时返回的引擎对象类型。 */
    readonly StaticModel: SceneObjects.StaticModel;
    /** 以类型名 StaticModelGroup 查询时返回的引擎对象类型。 */
    readonly StaticModelGroup: SceneObjects.StaticModelGroup;
    /** 以类型名 StaticModelMerger 查询时返回的引擎对象类型。 */
    readonly StaticModelMerger: SceneObjects.StaticModelMerger;
    /** 以类型名 StaticSprite2D 查询时返回的引擎对象类型。 */
    readonly StaticSprite2D: SceneObjects.StaticSprite2D;
    /** 以类型名 StretchableSprite2D 查询时返回的引擎对象类型。 */
    readonly StretchableSprite2D: SceneObjects.StretchableSprite2D;
    /** 以类型名 SurfaceShader 查询时返回的引擎对象类型。 */
    readonly SurfaceShader: SurfaceShader;
    /** 以类型名 SvgElement 查询时返回的引擎对象类型。 */
    readonly SvgElement: SvgElement;
    /** 以类型名 SvgInstance 查询时返回的引擎对象类型。 */
    readonly SvgInstance: SvgInstance;
    /** 以类型名 SvgResource 查询时返回的引擎对象类型。 */
    readonly SvgResource: SvgResource;
    /** 以类型名 Technique 查询时返回的引擎对象类型。 */
    readonly Technique: Technique;
    /** 以类型名 Terrain 查询时返回的引擎对象类型。 */
    readonly Terrain: SceneObjects.Terrain;
    /** 以类型名 TerrainPatch 查询时返回的引擎对象类型。 */
    readonly TerrainPatch: SceneObjects.TerrainPatch;
    /** 以类型名 Text 查询时返回的引擎对象类型。 */
    readonly Text: SceneObjects.Text;
    /** 以类型名 Text3D 查询时返回的引擎对象类型。 */
    readonly Text3D: SceneObjects.Text3D;
    /** 以类型名 Texture 查询时返回的引擎对象类型。 */
    readonly Texture: Texture;
    /** 以类型名 Texture2D 查询时返回的引擎对象类型。 */
    readonly Texture2D: Texture2D;
    /** 以类型名 Texture2DArray 查询时返回的引擎对象类型。 */
    readonly Texture2DArray: Texture2DArray;
    /** 以类型名 Texture3D 查询时返回的引擎对象类型。 */
    readonly Texture3D: Texture3D;
    /** 以类型名 TextureCube 查询时返回的引擎对象类型。 */
    readonly TextureCube: TextureCube;
    /** 以类型名 TileMap2D 查询时返回的引擎对象类型。 */
    readonly TileMap2D: SceneObjects.TileMap2D;
    /** 以类型名 TileMapLayer2D 查询时返回的引擎对象类型。 */
    readonly TileMapLayer2D: SceneObjects.TileMapLayer2D;
    /** 以类型名 Time 查询时返回的引擎对象类型。 */
    readonly Time: Services.Time;
    /** 以类型名 TmxFile2D 查询时返回的引擎对象类型。 */
    readonly TmxFile2D: TmxFile2D;
    /** 以类型名 ToolTip 查询时返回的引擎对象类型。 */
    readonly ToolTip: Widgets.ToolTip;
    /** 以类型名 UI 查询时返回的引擎对象类型。 */
    readonly UI: Widgets.UI;
    /** 以类型名 UIComponent 查询时返回的引擎对象类型。 */
    readonly UIComponent: SceneObjects.UIComponent;
    /** 以类型名 UIElement 查询时返回的引擎对象类型。 */
    readonly UIElement: SceneObjects.UIElement;
    /** 以类型名 UISelectable 查询时返回的引擎对象类型。 */
    readonly UISelectable: SceneObjects.UISelectable;
    /** 以类型名 ValueAnimation 查询时返回的引擎对象类型。 */
    readonly ValueAnimation: ValueAnimation;
    /** 以类型名 VertexBuffer 查询时返回的引擎对象类型。 */
    readonly VertexBuffer: VertexBuffer;
    /** 以类型名 VideoPlayer 查询时返回的引擎对象类型。 */
    readonly VideoPlayer: Rendering.VideoPlayer;
    /** 以类型名 VideoTexture 查询时返回的引擎对象类型。 */
    readonly VideoTexture: VideoTexture;
    /** 以类型名 View3D 查询时返回的引擎对象类型。 */
    readonly View3D: Widgets.View3D;
    /** 以类型名 VolumetricCloud 查询时返回的引擎对象类型。 */
    readonly VolumetricCloud: SceneObjects.VolumetricCloud;
    /** 以类型名 VoxelAssembly 查询时返回的引擎对象类型。 */
    readonly VoxelAssembly: SceneObjects.VoxelAssembly;
    /** 以类型名 VoxelCharacterController 查询时返回的引擎对象类型。 */
    readonly VoxelCharacterController: SceneObjects.VoxelCharacterController;
    /** 以类型名 VoxelConstraint 查询时返回的引擎对象类型。 */
    readonly VoxelConstraint: SceneObjects.VoxelConstraint;
    /** 以类型名 VoxelModel 查询时返回的引擎对象类型。 */
    readonly VoxelModel: VoxelModel;
    /** 以类型名 VoxelPhysicsWorld 查询时返回的引擎对象类型。 */
    readonly VoxelPhysicsWorld: SceneObjects.VoxelPhysicsWorld;
    /** 以类型名 VoxelRollingContact 查询时返回的引擎对象类型。 */
    readonly VoxelRollingContact: SceneObjects.VoxelRollingContact;
    /** 以类型名 VoxelVehicle 查询时返回的引擎对象类型。 */
    readonly VoxelVehicle: SceneObjects.VoxelVehicle;
    /** 以类型名 VoxelVolume 查询时返回的引擎对象类型。 */
    readonly VoxelVolume: SceneObjects.VoxelVolume;
    /** 以类型名 WaterBody 查询时返回的引擎对象类型。 */
    readonly WaterBody: SceneObjects.WaterBody;
    /** 以类型名 WaterSurface 查询时返回的引擎对象类型。 */
    readonly WaterSurface: SceneObjects.WaterSurface;
    /** 以类型名 WaterViewState 查询时返回的引擎对象类型。 */
    readonly WaterViewState: WaterViewState;
    /** 以类型名 WaterWorld 查询时返回的引擎对象类型。 */
    readonly WaterWorld: SceneObjects.WaterWorld;
    /** 以类型名 Window 查询时返回的引擎对象类型。 */
    readonly Window: Widgets.Window;
    /** 以类型名 WorldPartitionCell 查询时返回的引擎对象类型。 */
    readonly WorldPartitionCell: SceneObjects.WorldPartitionCell;
    /** 以类型名 WorldPartitionComponent 查询时返回的引擎对象类型。 */
    readonly WorldPartitionComponent: SceneObjects.WorldPartitionComponent;
    /** 以类型名 XMLFile 查询时返回的引擎对象类型。 */
    readonly XMLFile: XMLFile;
    /** 以类型名 Zone 查询时返回的引擎对象类型。 */
    readonly Zone: SceneObjects.Zone;
}
/**
 * 按引擎对象的具体类型读取 Variant 中的指针。
 * @need implementation: impl-sdk-typed-facade
 */
export declare class Pointers {
    private constructor();
    /**
     * 按指定的引擎类型名读取 Variant 中保存的对象指针。
     * @need implementation: impl-sdk-option-boundary
     * @need implementation: impl-sdk-return-contract
     */
    static GetVariantPointer<K extends keyof PointerTypes>(value: Variant, type: K): PointerTypes[K];
}
export {};
