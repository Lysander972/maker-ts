import * as ApiMath from './math.js'
import * as ApiResources from './resources.js'
import * as Raw from 'maker/internal'
import { checkSdkReturn } from './checkSdkReturn.js'
import * as Resources from './resources.js'
import * as SceneObjects from './scene.js'
import * as Rendering from './rendering.js'
import * as Services from './services.js'
import * as Widgets from './widgets.js'
import * as Events from './events.js'
import {
  ObjectAnimationInstance,
  ValueAnimationInstance,
  VariantInstance,
  type ObjectAnimation,
  type ValueAnimation,
  type Variant,
} from './resources.js'
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class RefCountedInstance {
  /** @internal */
  public readonly native: Raw.RefCounted
  private constructor(value: Raw.RefCounted) {
    this.native = value
  }
  /** @internal */
  public static wrap(value: Raw.RefCounted): RefCountedInstance {
    return new RefCountedInstance(value)
  }
  public delete(): void {
    this.native.delete()
  }
}
export type RefCounted = RefCountedInstance

/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class EngineObjectInstance {
  /** @internal */
  public readonly native: Raw.Object
  private constructor(value: Raw.Object) {
    this.native = value
  }
  /** @internal */
  public static wrap(value: Raw.Object): EngineObjectInstance {
    return new EngineObjectInstance(value)
  }
  public get typeName(): string {
    return this.native.typeName
  }
  public get category(): string {
    return this.native.category
  }
  public GetTypeName(): string {
    return Services.FontManagerInstance.objectTypeName(this.native)
  }
  public GetCategory(): string {
    return checkSdkReturn(
      this.native.GetCategory(),
      'Object:GetCategory .emmylua/Object.d.lua:17 #1',
      { kind: 'string' },
    )
  }
  public SetBlockEvents(block: boolean): void {
    const [result] = this.native.SetBlockEvents(block)
    checkSdkReturn(result, 'Object:SetBlockEvents .emmylua/Object.d.lua:21 #1', { kind: 'nil' })
  }
  public GetBlockEvents(): boolean {
    return checkSdkReturn(
      this.native.GetBlockEvents(),
      'Object:GetBlockEvents .emmylua/Object.d.lua:24 #1',
      { kind: 'boolean' },
    )
  }
  public Dispose(): void {
    const [result] = this.native.Dispose()
    checkSdkReturn(result, 'Object:Dispose .emmylua/Object.d.lua:27 #1', {
      kind: 'nil',
    })
  }
  public HasSubscribedToEvent(eventName: string): boolean {
    return checkSdkReturn(
      this.native.HasSubscribedToEvent(eventName),
      'Object:HasSubscribedToEvent .emmylua/Object.d.lua:36 #1',
      { kind: 'boolean' },
    )
  }
  public get type(): ApiMath.StringHashInstance {
    return readHash(this.native.type)
  }

  public GetType(): ApiMath.StringHashInstance {
    return readHash(
      checkSdkReturn(this.native.GetType(), 'Object:GetType .emmylua/Object.d.lua:11 #1', {
        kind: 'union',
        alternatives: [{ kind: 'StringHash', classes: ['StringHash'] }, { kind: 'string' }],
      }),
    )
  }

  public HasSubscribedToEventFrom(sender: EngineObjectInstance, eventName: string): boolean {
    return checkSdkReturn(
      this.native.HasSubscribedToEvent(sender.native, eventName),
      'Object:HasSubscribedToEvent .emmylua/Object.d.lua:41 #1',
      { kind: 'boolean' },
    )
  }

  public SendEvent(name: string, data?: Resources.VariantMap): void {
    const [result] = this.native.SendEvent(name, data?.native)
    checkSdkReturn(result, 'Object:SendEvent .emmylua/Object.d.lua:32 #1', { kind: 'nil' })
  }
}
export type EngineObject = EngineObjectInstance

/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class AnimatableInstance {
  /** @internal */
  public readonly native: Raw.Animatable
  private constructor(value: Raw.Animatable) {
    this.native = value
  }
  /** @internal */
  public static wrap(value: Raw.Animatable): AnimatableInstance {
    return new AnimatableInstance(value)
  }
  public get animationEnabled(): boolean {
    return this.native.animationEnabled
  }
  public set animationEnabled(value: boolean) {
    this.native.animationEnabled = value
  }
  public get objectAnimation(): ObjectAnimation {
    return ObjectAnimationInstance.wrap(this.native.objectAnimation)
  }
  public set objectAnimation(value: ObjectAnimation) {
    this.native.objectAnimation = value.native
  }
  public SetAnimationEnabled(enable: boolean): void {
    const [result] = this.native.SetAnimationEnabled(enable)
    checkSdkReturn(result, 'Animatable:SetAnimationEnabled .emmylua/Animatable.d.lua:12 #1', {
      kind: 'nil',
    })
  }
  public SetAnimationTime(time: number): void {
    const [result] = this.native.SetAnimationTime(time)
    checkSdkReturn(result, 'Animatable:SetAnimationTime .emmylua/Animatable.d.lua:16 #1', {
      kind: 'nil',
    })
  }
  public SetObjectAnimation(objectAnimation: ObjectAnimation): void {
    const [result] = this.native.SetObjectAnimation(objectAnimation.native)
    checkSdkReturn(result, 'Animatable:SetObjectAnimation .emmylua/Animatable.d.lua:20 #1', {
      kind: 'nil',
    })
  }
  public SetAttributeAnimation(
    name: string,
    attributeAnimation: ValueAnimation,
    ...options: [wrapMode?: number, speed?: number]
  ): void {
    const [result] = this.native.SetAttributeAnimation(name, attributeAnimation.native, ...options)
    checkSdkReturn(result, 'Animatable:SetAttributeAnimation .emmylua/Animatable.d.lua:27 #1', {
      kind: 'nil',
    })
  }
  public SetAttributeAnimationWrapMode(name: string, wrapMode: number): void {
    const [result] = this.native.SetAttributeAnimationWrapMode(name, wrapMode)
    checkSdkReturn(
      result,
      'Animatable:SetAttributeAnimationWrapMode .emmylua/Animatable.d.lua:32 #1',
      { kind: 'nil' },
    )
  }
  public SetAttributeAnimationSpeed(name: string, speed: number): void {
    const [result] = this.native.SetAttributeAnimationSpeed(name, speed)
    checkSdkReturn(
      result,
      'Animatable:SetAttributeAnimationSpeed .emmylua/Animatable.d.lua:37 #1',
      { kind: 'nil' },
    )
  }
  public SetAttributeAnimationTime(name: string, time: number): void {
    const [result] = this.native.SetAttributeAnimationTime(name, time)
    checkSdkReturn(result, 'Animatable:SetAttributeAnimationTime .emmylua/Animatable.d.lua:42 #1', {
      kind: 'nil',
    })
  }
  public RemoveObjectAnimation(): void {
    const [result] = this.native.RemoveObjectAnimation()
    checkSdkReturn(result, 'Animatable:RemoveObjectAnimation .emmylua/Animatable.d.lua:45 #1', {
      kind: 'nil',
    })
  }
  public RemoveAttributeAnimation(name: string): void {
    const [result] = this.native.RemoveAttributeAnimation(name)
    checkSdkReturn(result, 'Animatable:RemoveAttributeAnimation .emmylua/Animatable.d.lua:49 #1', {
      kind: 'nil',
    })
  }
  public GetAnimationEnabled(): boolean {
    return checkSdkReturn(
      this.native.GetAnimationEnabled(),
      'Animatable:GetAnimationEnabled .emmylua/Animatable.d.lua:52 #1',
      { kind: 'boolean' },
    )
  }
  public GetObjectAnimation(): ObjectAnimation {
    return ObjectAnimationInstance.wrap(
      checkSdkReturn(
        this.native.GetObjectAnimation(),
        'Animatable:GetObjectAnimation .emmylua/Animatable.d.lua:55 #1',
        { kind: 'ObjectAnimation', classes: ['ObjectAnimation'] },
      ),
    )
  }
  public GetAttributeAnimation(name: string): ValueAnimation {
    return ValueAnimationInstance.wrap(
      checkSdkReturn(
        this.native.GetAttributeAnimation(name),
        'Animatable:GetAttributeAnimation .emmylua/Animatable.d.lua:59 #1',
        { kind: 'ValueAnimation', classes: ['ValueAnimation'] },
      ),
    )
  }
  public GetAttributeAnimationWrapMode(name: string): number {
    return checkSdkReturn(
      this.native.GetAttributeAnimationWrapMode(name),
      'Animatable:GetAttributeAnimationWrapMode .emmylua/Animatable.d.lua:63 #1',
      { kind: 'integer' },
    )
  }
  public GetAttributeAnimationSpeed(name: string): number {
    return checkSdkReturn(
      this.native.GetAttributeAnimationSpeed(name),
      'Animatable:GetAttributeAnimationSpeed .emmylua/Animatable.d.lua:67 #1',
      { kind: 'number' },
    )
  }
  public GetAttributeAnimationTime(name: string): number {
    return checkSdkReturn(
      this.native.GetAttributeAnimationTime(name),
      'Animatable:GetAttributeAnimationTime .emmylua/Animatable.d.lua:71 #1',
      { kind: 'number' },
    )
  }
}
export type Animatable = AnimatableInstance

/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class ParameterContextInstance {
  /** @internal */
  public readonly native: Raw.ParameterContext
  private constructor(value: Raw.ParameterContext) {
    this.native = value
  }
  /** @internal */
  public static wrap(value: Raw.ParameterContext): ParameterContextInstance {
    return new ParameterContextInstance(value)
  }
  public HasParameter(name: string): boolean {
    return checkSdkReturn(
      this.native.HasParameter(name),
      'ParameterContext:HasParameter .emmylua/ParameterContext.d.lua:29 #1',
      { kind: 'boolean' },
    )
  }
  public SetFloat(name: string, value: number): void {
    const [result] = this.native.SetFloat(name, value)
    checkSdkReturn(result, 'ParameterContext:SetFloat .emmylua/ParameterContext.d.lua:34 #1', {
      kind: 'nil',
    })
  }
  public SetInt(name: string, value: number): void {
    const [result] = this.native.SetInt(name, value)
    checkSdkReturn(result, 'ParameterContext:SetInt .emmylua/ParameterContext.d.lua:39 #1', {
      kind: 'nil',
    })
  }
  public SetBool(name: string, value: boolean): void {
    const [result] = this.native.SetBool(name, value)
    checkSdkReturn(result, 'ParameterContext:SetBool .emmylua/ParameterContext.d.lua:44 #1', {
      kind: 'nil',
    })
  }
  public SetTrigger(name: string): void {
    const [result] = this.native.SetTrigger(name)
    checkSdkReturn(result, 'ParameterContext:SetTrigger .emmylua/ParameterContext.d.lua:48 #1', {
      kind: 'nil',
    })
  }
  public GetFloat(name: string): number {
    return checkSdkReturn(
      this.native.GetFloat(name),
      'ParameterContext:GetFloat .emmylua/ParameterContext.d.lua:52 #1',
      { kind: 'number' },
    )
  }
  public GetInt(name: string): number {
    return checkSdkReturn(
      this.native.GetInt(name),
      'ParameterContext:GetInt .emmylua/ParameterContext.d.lua:56 #1',
      { kind: 'integer' },
    )
  }
  public GetBool(name: string): boolean {
    return checkSdkReturn(
      this.native.GetBool(name),
      'ParameterContext:GetBool .emmylua/ParameterContext.d.lua:60 #1',
      { kind: 'boolean' },
    )
  }
  public IsTriggerActivated(name: string): boolean {
    return checkSdkReturn(
      this.native.IsTriggerActivated(name),
      'ParameterContext:IsTriggerActivated .emmylua/ParameterContext.d.lua:64 #1',
      { kind: 'boolean' },
    )
  }
  public GetValue(name: string): Variant {
    return VariantInstance.wrap(
      checkSdkReturn(
        this.native.GetValue(name),
        'ParameterContext:GetValue .emmylua/ParameterContext.d.lua:73 #1',
        { kind: 'Variant', classes: ['Variant'] },
      ),
    )
  }
  public Clear(): void {
    const [result] = this.native.Clear()
    checkSdkReturn(result, 'ParameterContext:Clear .emmylua/ParameterContext.d.lua:76 #1', {
      kind: 'nil',
    })
  }
  public ResetToDefaults(): void {
    const [result] = this.native.ResetToDefaults()
    checkSdkReturn(
      result,
      'ParameterContext:ResetToDefaults .emmylua/ParameterContext.d.lua:79 #1',
      { kind: 'nil' },
    )
  }
  public ResetTriggers(): void {
    const [result] = this.native.ResetTriggers()
    checkSdkReturn(result, 'ParameterContext:ResetTriggers .emmylua/ParameterContext.d.lua:82 #1', {
      kind: 'nil',
    })
  }
  public DebugPrint(): void {
    const [result] = this.native.DebugPrint()
    checkSdkReturn(result, 'ParameterContext:DebugPrint .emmylua/ParameterContext.d.lua:85 #1', {
      kind: 'nil',
    })
  }
  public SetValue(name: string, value: ApiResources.VariantInstance): void {
    const [result] = this.native.SetValue(name, value.native)
    checkSdkReturn(result, 'ParameterContext:SetValue .emmylua/ParameterContext.d.lua:69 #1', {
      kind: 'nil',
    })
  }

  public DefineParameter(
    name: string,
    kind: number,
    value?: Resources.Variant,
    min?: number,
    max?: number,
  ): void {
    const [result] = this.native.DefineParameter(name, kind, value?.native, min, max)
    checkSdkReturn(
      result,
      'ParameterContext:DefineParameter .emmylua/ParameterContext.d.lua:25 #1',
      { kind: 'nil' },
    )
  }
}
export type ParameterContext = ParameterContextInstance
interface PointerTypes {
  readonly AimOffset: SceneObjects.AimOffset
  readonly Animatable: Animatable
  readonly AnimatedModel: SceneObjects.AnimatedModel
  readonly AnimatedSprite2D: SceneObjects.AnimatedSprite2D
  readonly Animation: Resources.Animation
  readonly AnimationController: SceneObjects.AnimationController
  readonly AnimationSet2D: Resources.AnimationSet2D
  readonly AnimationStateMachine: SceneObjects.AnimationStateMachine
  readonly Audio: Resources.Audio
  readonly AudioBiquadEffect: Resources.AudioBiquadEffect
  readonly AudioBuffer: Resources.AudioBuffer
  readonly AudioCompressorEffect: Resources.AudioCompressorEffect
  readonly AudioEffect: Resources.AudioEffect
  readonly AudioGainEffect: Resources.AudioGainEffect
  readonly AudioReverbEffect: Resources.AudioReverbEffect
  readonly AudioSoftClipEffect: Resources.AudioSoftClipEffect
  readonly BillboardSet: SceneObjects.BillboardSet
  readonly BlendSpace1D: Resources.BlendSpace1D
  readonly BlendSpace2D: Resources.BlendSpace2D
  readonly BlendSpaceBase: Resources.BlendSpaceBase
  readonly BlendSpaceResource: Resources.BlendSpaceResource
  readonly BorderImage: Widgets.BorderImage
  readonly Button: Widgets.Button
  readonly CPUTexture: Resources.CPUTexture
  readonly Camera: SceneObjects.Camera
  readonly CascadeParticleSystem: Resources.CascadeParticleSystem
  readonly CascadeParticleSystemInstance: SceneObjects.CascadeParticleSystemInstance
  readonly CharacterComponent: SceneObjects.CharacterComponent
  readonly CheckBox: Widgets.CheckBox
  readonly CollisionBox2D: SceneObjects.CollisionBox2D
  readonly CollisionChain2D: SceneObjects.CollisionChain2D
  readonly CollisionCircle2D: SceneObjects.CollisionCircle2D
  readonly CollisionEdge2D: SceneObjects.CollisionEdge2D
  readonly CollisionPolygon2D: SceneObjects.CollisionPolygon2D
  readonly CollisionShape: SceneObjects.CollisionShape
  readonly CollisionShape2D: SceneObjects.CollisionShape2D
  readonly ColorLUT: Resources.ColorLUT
  readonly Component: SceneObjects.Component
  readonly ComputeBuffer: Rendering.ComputeBuffer
  readonly ComputeDispatch: Rendering.ComputeDispatch
  readonly ComputeReadback: Rendering.ComputeReadback
  readonly Connection: Services.Connection
  readonly Console: Services.Console
  readonly Constraint: SceneObjects.Constraint
  readonly Constraint2D: SceneObjects.Constraint2D
  readonly ConstraintDistance2D: SceneObjects.ConstraintDistance2D
  readonly ConstraintFriction2D: SceneObjects.ConstraintFriction2D
  readonly ConstraintGear2D: SceneObjects.ConstraintGear2D
  readonly ConstraintMotor2D: SceneObjects.ConstraintMotor2D
  readonly ConstraintMouse2D: SceneObjects.ConstraintMouse2D
  readonly ConstraintPrismatic2D: SceneObjects.ConstraintPrismatic2D
  readonly ConstraintPulley2D: SceneObjects.ConstraintPulley2D
  readonly ConstraintRevolute2D: SceneObjects.ConstraintRevolute2D
  readonly ConstraintRope2D: SceneObjects.ConstraintRope2D
  readonly ConstraintWeld2D: SceneObjects.ConstraintWeld2D
  readonly ConstraintWheel2D: SceneObjects.ConstraintWheel2D
  readonly CrowdAgent: SceneObjects.CrowdAgent
  readonly CrowdManager: SceneObjects.CrowdManager
  readonly Cursor: Widgets.Cursor
  readonly CustomGeometry: SceneObjects.CustomGeometry
  readonly Database: Services.Database
  readonly DbConnection: Services.DbConnection
  readonly DebugHud: Services.DebugHud
  readonly DebugRenderer: SceneObjects.DebugRenderer
  readonly DecalSet: SceneObjects.DecalSet
  readonly DepthOfField: SceneObjects.DepthOfField
  readonly DownloadManager: Services.DownloadManager
  readonly DownloadTask: Services.DownloadTask
  readonly Drawable: SceneObjects.Drawable
  readonly Drawable2D: SceneObjects.Drawable2D
  readonly DropDownList: Widgets.DropDownList
  readonly DynamicNavigationMesh: SceneObjects.DynamicNavigationMesh
  readonly Engine: Services.Engine
  readonly FFTWaterSurface: SceneObjects.FFTWaterSurface
  readonly File: Resources.File
  readonly FileSelector: Services.FileSelector
  readonly FileSystem: Resources.FileSystem
  readonly Font: Resources.Font
  readonly FontManager: Services.FontManager
  readonly Geometry: Resources.Geometry
  readonly GerstnerWaterSurface: SceneObjects.GerstnerWaterSurface
  readonly Graphics: Services.Graphics
  readonly GrassField: SceneObjects.GrassField
  readonly HierarchyContainer: Widgets.HierarchyContainer
  readonly HttpClient: Services.HttpClient
  readonly HttpManager: Services.HttpManager
  readonly HttpRequest: Services.HttpRequest
  readonly IKConstraint: SceneObjects.IKConstraint
  readonly IKEffector: SceneObjects.IKEffector
  readonly IKSolver: SceneObjects.IKSolver
  readonly Image: Resources.Image
  readonly IndexBuffer: Resources.IndexBuffer
  readonly Input: Services.Input
  readonly JSONFile: Resources.JSONFile
  readonly KawaiiPhysics: SceneObjects.KawaiiPhysics
  readonly KinematicCharacterController: SceneObjects.KinematicCharacterController
  readonly Light: SceneObjects.Light
  readonly LineEdit: Widgets.LineEdit
  readonly ListView: Widgets.ListView
  readonly LocalFogVolume: SceneObjects.LocalFogVolume
  readonly Localization: Services.Localization
  readonly Log: Services.Log
  readonly LogicComponent: SceneObjects.LogicComponent
  readonly LuaScriptInstance: SceneObjects.LuaScriptInstance
  readonly Material: Resources.Material
  readonly Menu: Widgets.Menu
  readonly MergedStaticModel: SceneObjects.MergedStaticModel
  readonly MessageBox: Widgets.MessageBox
  readonly Model: Resources.Model
  readonly NamedPipe: Services.NamedPipe
  readonly NavArea: SceneObjects.NavArea
  readonly Navigable: SceneObjects.Navigable
  readonly NavigationMesh: SceneObjects.NavigationMesh
  readonly NetworkPriority: SceneObjects.NetworkPriority
  readonly Node: SceneObjects.Node
  readonly Object: EngineObject
  readonly ObjectAnimation: Resources.ObjectAnimation
  readonly Obstacle: SceneObjects.Obstacle
  readonly Octree: SceneObjects.Octree
  readonly OffMeshConnection: SceneObjects.OffMeshConnection
  readonly PackageFile: Resources.PackageFile
  readonly Paintable: SceneObjects.Paintable
  readonly ParameterContext: ParameterContext
  readonly ParticleEffect: Resources.ParticleEffect
  readonly ParticleEffect2D: Resources.ParticleEffect2D
  readonly ParticleEmitter: SceneObjects.ParticleEmitter
  readonly ParticleEmitter2D: SceneObjects.ParticleEmitter2D
  readonly Pass: Resources.Pass
  readonly PhysicsWorld: SceneObjects.PhysicsWorld
  readonly PhysicsWorld2D: SceneObjects.PhysicsWorld2D
  readonly PlaneWaterSurface: SceneObjects.PlaneWaterSurface
  readonly PrefabReference: SceneObjects.PrefabReference
  readonly PrefabResource: Resources.PrefabResource
  readonly ProceduralGeometry: Rendering.ProceduralGeometry
  readonly ProceduralSky: SceneObjects.ProceduralSky
  readonly ProgressBar: Widgets.ProgressBar
  readonly RaycastVehicle: SceneObjects.RaycastVehicle
  readonly RefCounted: RefCounted
  readonly Renderer2D: SceneObjects.Renderer2D
  readonly Resource: Resources.Resource
  readonly ResourceWithMetadata: Resources.ResourceWithMetadata
  readonly RibbonTrail: SceneObjects.RibbonTrail
  readonly RigidBody: SceneObjects.RigidBody
  readonly RigidBody2D: SceneObjects.RigidBody2D
  readonly RuntimeDebugger: Services.RuntimeDebugger
  readonly Scene: SceneObjects.Scene
  readonly ScrollBar: Widgets.ScrollBar
  readonly ScrollView: Widgets.ScrollView
  readonly Serializable: Events.Serializable
  readonly SkinTextureBuffer: SceneObjects.SkinTextureBuffer
  readonly SkyAtmosphere: SceneObjects.SkyAtmosphere
  readonly SkyLightCapture: SceneObjects.SkyLightCapture
  readonly Skybox: SceneObjects.Skybox
  readonly Slider: Widgets.Slider
  readonly Sound: Resources.Sound
  readonly SoundListener: SceneObjects.SoundListener
  readonly SoundSource: SceneObjects.SoundSource
  readonly SoundSource3D: SceneObjects.SoundSource3D
  readonly SpineBone: Rendering.SpineBone
  readonly SpineInstance: Rendering.SpineInstance
  readonly SpineSlot: Rendering.SpineSlot
  readonly SplinePath: SceneObjects.SplinePath
  readonly Sprite: SceneObjects.Sprite
  readonly Sprite2D: Resources.Sprite2D
  readonly SpriteSheet2D: Resources.SpriteSheet2D
  readonly StaticModel: SceneObjects.StaticModel
  readonly StaticModelGroup: SceneObjects.StaticModelGroup
  readonly StaticModelMerger: SceneObjects.StaticModelMerger
  readonly StaticSprite2D: SceneObjects.StaticSprite2D
  readonly StretchableSprite2D: SceneObjects.StretchableSprite2D
  readonly SurfaceShader: Resources.SurfaceShader
  readonly SvgElement: Resources.SvgElement
  readonly SvgInstance: Resources.SvgInstance
  readonly SvgResource: Resources.SvgResource
  readonly Technique: Resources.Technique
  readonly Terrain: SceneObjects.Terrain
  readonly TerrainPatch: SceneObjects.TerrainPatch
  readonly Text: SceneObjects.Text
  readonly Text3D: SceneObjects.Text3D
  readonly Texture: Resources.Texture
  readonly Texture2D: Resources.Texture2D
  readonly Texture2DArray: Resources.Texture2DArray
  readonly Texture3D: Resources.Texture3D
  readonly TextureCube: Resources.TextureCube
  readonly TileMap2D: SceneObjects.TileMap2D
  readonly TileMapLayer2D: SceneObjects.TileMapLayer2D
  readonly Time: Services.Time
  readonly TmxFile2D: Resources.TmxFile2D
  readonly ToolTip: Widgets.ToolTip
  readonly UI: Widgets.UI
  readonly UIComponent: SceneObjects.UIComponent
  readonly UIElement: SceneObjects.UIElement
  readonly UISelectable: Widgets.UISelectable
  readonly ValueAnimation: Resources.ValueAnimation
  readonly VertexBuffer: Resources.VertexBuffer
  readonly VideoPlayer: Rendering.VideoPlayer
  readonly VideoTexture: Resources.VideoTexture
  readonly View3D: Widgets.View3D
  readonly VolumetricCloud: SceneObjects.VolumetricCloud
  readonly VoxelAssembly: SceneObjects.VoxelAssembly
  readonly VoxelCharacterController: SceneObjects.VoxelCharacterController
  readonly VoxelConstraint: SceneObjects.VoxelConstraint
  readonly VoxelModel: Resources.VoxelModel
  readonly VoxelPhysicsWorld: SceneObjects.VoxelPhysicsWorld
  readonly VoxelRollingContact: SceneObjects.VoxelRollingContact
  readonly VoxelVehicle: SceneObjects.VoxelVehicle
  readonly VoxelVolume: SceneObjects.VoxelVolume
  readonly WaterBody: SceneObjects.WaterBody
  readonly WaterSurface: SceneObjects.WaterSurface
  readonly WaterViewState: Resources.WaterViewState
  readonly WaterWorld: SceneObjects.WaterWorld
  readonly Window: Widgets.Window
  readonly WorldPartitionCell: SceneObjects.WorldPartitionCell
  readonly WorldPartitionComponent: SceneObjects.WorldPartitionComponent
  readonly XMLFile: Resources.XMLFile
  readonly Zone: SceneObjects.Zone
}

/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export function GetVariantPointer<K extends keyof PointerTypes>(
  value: Resources.Variant,
  type: K,
): PointerTypes[K]
export function GetVariantPointer(value: Resources.Variant, type: keyof PointerTypes) {
  switch (type) {
    case 'AimOffset':
      return SceneObjects.AimOffsetInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('AimOffset'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'AimOffset', classes: ['AimOffset'] },
        ),
      )
    case 'Animatable':
      return AnimatableInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('Animatable'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          {
            kind: 'Animatable',
            classes: [
              'Animatable',
              'AimOffset',
              'AnimatedModel',
              'AnimatedSprite2D',
              'AnimationController',
              'AnimationStateMachine',
              'BillboardSet',
              'BorderImage',
              'Button',
              'Camera',
              'CascadeParticleSystemInstance',
              'CharacterComponent',
              'CheckBox',
              'CollisionBox2D',
              'CollisionChain2D',
              'CollisionCircle2D',
              'CollisionEdge2D',
              'CollisionPolygon2D',
              'CollisionShape',
              'CollisionShape2D',
              'Component',
              'Constraint',
              'Constraint2D',
              'ConstraintDistance2D',
              'ConstraintFriction2D',
              'ConstraintGear2D',
              'ConstraintMotor2D',
              'ConstraintMouse2D',
              'ConstraintPrismatic2D',
              'ConstraintPulley2D',
              'ConstraintRevolute2D',
              'ConstraintRope2D',
              'ConstraintWeld2D',
              'ConstraintWheel2D',
              'CrowdAgent',
              'CrowdManager',
              'Cursor',
              'CustomGeometry',
              'DebugRenderer',
              'DecalSet',
              'DepthOfField',
              'Drawable',
              'Drawable2D',
              'DropDownList',
              'DynamicNavigationMesh',
              'GrassField',
              'IKConstraint',
              'IKEffector',
              'IKSolver',
              'KawaiiPhysics',
              'KinematicCharacterController',
              'Light',
              'LineEdit',
              'HierarchyContainer',
              'ListView',
              'LocalFogVolume',
              'LuaScriptInstance',
              'Menu',
              'NavArea',
              'Navigable',
              'NavigationMesh',
              'NetworkPriority',
              'Node',
              'Obstacle',
              'Octree',
              'OffMeshConnection',
              'Paintable',
              'ParticleEmitter',
              'ParticleEmitter2D',
              'PhysicsWorld',
              'PhysicsWorld2D',
              'PrefabReference',
              'ProceduralSky',
              'ProgressBar',
              'RaycastVehicle',
              'Renderer2D',
              'RibbonTrail',
              'RigidBody',
              'RigidBody2D',
              'Scene',
              'ScrollBar',
              'ScrollView',
              'SkinTextureBuffer',
              'SkyAtmosphere',
              'SkyLightCapture',
              'Skybox',
              'Slider',
              'SoundListener',
              'SoundSource',
              'SoundSource3D',
              'SplinePath',
              'Sprite',
              'StaticModel',
              'StaticModelGroup',
              'MergedStaticModel',
              'StaticModelMerger',
              'StaticSprite2D',
              'StretchableSprite2D',
              'Terrain',
              'TerrainPatch',
              'Text',
              'Text3D',
              'TileMap2D',
              'TileMapLayer2D',
              'ToolTip',
              'UIComponent',
              'UIElement',
              'UISelectable',
              'View3D',
              'VolumetricCloud',
              'VoxelAssembly',
              'VoxelCharacterController',
              'VoxelConstraint',
              'VoxelPhysicsWorld',
              'VoxelRollingContact',
              'VoxelVehicle',
              'VoxelVolume',
              'WaterSurface',
              'PlaneWaterSurface',
              'GerstnerWaterSurface',
              'FFTWaterSurface',
              'WaterBody',
              'WaterWorld',
              'Window',
              'WorldPartitionComponent',
              'WorldPartitionCell',
              'Zone',
              'LogicComponent',
            ],
          },
        ),
      )
    case 'AnimatedModel':
      return SceneObjects.AnimatedModelInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('AnimatedModel'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'AnimatedModel', classes: ['AnimatedModel'] },
        ),
      )
    case 'AnimatedSprite2D':
      return SceneObjects.AnimatedSprite2DInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('AnimatedSprite2D'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'AnimatedSprite2D', classes: ['AnimatedSprite2D'] },
        ),
      )
    case 'Animation':
      return Resources.AnimationInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('Animation'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'Animation', classes: ['Animation'] },
        ),
      )
    case 'AnimationController':
      return SceneObjects.AnimationControllerInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('AnimationController'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'AnimationController', classes: ['AnimationController'] },
        ),
      )
    case 'AnimationSet2D':
      return Resources.AnimationSet2DInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('AnimationSet2D'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'AnimationSet2D', classes: ['AnimationSet2D'] },
        ),
      )
    case 'AnimationStateMachine':
      return SceneObjects.AnimationStateMachineInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('AnimationStateMachine'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'AnimationStateMachine', classes: ['AnimationStateMachine'] },
        ),
      )
    case 'Audio':
      return Resources.AudioInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('Audio'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'Audio', classes: ['Audio'] },
        ),
      )
    case 'AudioBiquadEffect':
      return Resources.AudioBiquadEffectInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('AudioBiquadEffect'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'AudioBiquadEffect', classes: ['AudioBiquadEffect'] },
        ),
      )
    case 'AudioBuffer':
      return Resources.AudioBufferInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('AudioBuffer'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'AudioBuffer', classes: ['AudioBuffer'] },
        ),
      )
    case 'AudioCompressorEffect':
      return Resources.AudioCompressorEffectInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('AudioCompressorEffect'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'AudioCompressorEffect', classes: ['AudioCompressorEffect'] },
        ),
      )
    case 'AudioEffect':
      return Resources.AudioEffectInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('AudioEffect'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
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
        ),
      )
    case 'AudioGainEffect':
      return Resources.AudioGainEffectInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('AudioGainEffect'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'AudioGainEffect', classes: ['AudioGainEffect'] },
        ),
      )
    case 'AudioReverbEffect':
      return Resources.AudioReverbEffectInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('AudioReverbEffect'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'AudioReverbEffect', classes: ['AudioReverbEffect'] },
        ),
      )
    case 'AudioSoftClipEffect':
      return Resources.AudioSoftClipEffectInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('AudioSoftClipEffect'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'AudioSoftClipEffect', classes: ['AudioSoftClipEffect'] },
        ),
      )
    case 'BillboardSet':
      return SceneObjects.BillboardSetInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('BillboardSet'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'BillboardSet', classes: ['BillboardSet', 'ParticleEmitter'] },
        ),
      )
    case 'BlendSpace1D':
      return Resources.BlendSpace1DInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('BlendSpace1D'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'BlendSpace1D', classes: ['BlendSpace1D'] },
        ),
      )
    case 'BlendSpace2D':
      return Resources.BlendSpace2DInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('BlendSpace2D'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'BlendSpace2D', classes: ['BlendSpace2D'] },
        ),
      )
    case 'BlendSpaceBase':
      return Resources.BlendSpaceBaseInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('BlendSpaceBase'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'BlendSpaceBase', classes: ['BlendSpaceBase', 'BlendSpace1D', 'BlendSpace2D'] },
        ),
      )
    case 'BlendSpaceResource':
      return Resources.BlendSpaceResourceInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('BlendSpaceResource'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'BlendSpaceResource', classes: ['BlendSpaceResource'] },
        ),
      )
    case 'BorderImage':
      return Widgets.BorderImageInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('BorderImage'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          {
            kind: 'BorderImage',
            classes: [
              'BorderImage',
              'Button',
              'CheckBox',
              'Cursor',
              'DropDownList',
              'LineEdit',
              'Menu',
              'ProgressBar',
              'ScrollBar',
              'Slider',
              'View3D',
              'Window',
            ],
          },
        ),
      )
    case 'Button':
      return Widgets.ButtonInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('Button'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'Button', classes: ['Button', 'DropDownList', 'Menu'] },
        ),
      )
    case 'CPUTexture':
      return Resources.CPUTextureInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('CPUTexture'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'CPUTexture', classes: ['CPUTexture'] },
        ),
      )
    case 'Camera':
      return SceneObjects.CameraInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('Camera'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'Camera', classes: ['Camera'] },
        ),
      )
    case 'CascadeParticleSystem':
      return Resources.CascadeParticleSystemResource.wrap(
        checkSdkReturn(
          value.native.GetPtr('CascadeParticleSystem'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'CascadeParticleSystem', classes: ['CascadeParticleSystem'] },
        ),
      )
    case 'CascadeParticleSystemInstance':
      return SceneObjects.CascadeParticleSystemInstanceInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('CascadeParticleSystemInstance'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'CascadeParticleSystemInstance', classes: ['CascadeParticleSystemInstance'] },
        ),
      )
    case 'CharacterComponent':
      return SceneObjects.CharacterComponentInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('CharacterComponent'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'CharacterComponent', classes: ['CharacterComponent'] },
        ),
      )
    case 'CheckBox':
      return Widgets.CheckBoxInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('CheckBox'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'CheckBox', classes: ['CheckBox'] },
        ),
      )
    case 'CollisionBox2D':
      return SceneObjects.CollisionBox2DInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('CollisionBox2D'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'CollisionBox2D', classes: ['CollisionBox2D'] },
        ),
      )
    case 'CollisionChain2D':
      return SceneObjects.CollisionChain2DInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('CollisionChain2D'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'CollisionChain2D', classes: ['CollisionChain2D'] },
        ),
      )
    case 'CollisionCircle2D':
      return SceneObjects.CollisionCircle2DInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('CollisionCircle2D'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'CollisionCircle2D', classes: ['CollisionCircle2D'] },
        ),
      )
    case 'CollisionEdge2D':
      return SceneObjects.CollisionEdge2DInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('CollisionEdge2D'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'CollisionEdge2D', classes: ['CollisionEdge2D'] },
        ),
      )
    case 'CollisionPolygon2D':
      return SceneObjects.CollisionPolygon2DInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('CollisionPolygon2D'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'CollisionPolygon2D', classes: ['CollisionPolygon2D'] },
        ),
      )
    case 'CollisionShape':
      return SceneObjects.CollisionShapeInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('CollisionShape'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'CollisionShape', classes: ['CollisionShape'] },
        ),
      )
    case 'CollisionShape2D':
      return SceneObjects.CollisionShape2DInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('CollisionShape2D'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          {
            kind: 'CollisionShape2D',
            classes: [
              'CollisionShape2D',
              'CollisionBox2D',
              'CollisionChain2D',
              'CollisionCircle2D',
              'CollisionEdge2D',
              'CollisionPolygon2D',
            ],
          },
        ),
      )
    case 'ColorLUT':
      return Resources.ColorLUTInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('ColorLUT'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'ColorLUT', classes: ['ColorLUT'] },
        ),
      )
    case 'Component':
      return SceneObjects.ComponentInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('Component'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          {
            kind: 'Component',
            classes: [
              'Component',
              'AimOffset',
              'AnimatedModel',
              'AnimatedSprite2D',
              'AnimationController',
              'AnimationStateMachine',
              'BillboardSet',
              'Camera',
              'CascadeParticleSystemInstance',
              'CharacterComponent',
              'CollisionBox2D',
              'CollisionChain2D',
              'CollisionCircle2D',
              'CollisionEdge2D',
              'CollisionPolygon2D',
              'CollisionShape',
              'CollisionShape2D',
              'Constraint',
              'Constraint2D',
              'ConstraintDistance2D',
              'ConstraintFriction2D',
              'ConstraintGear2D',
              'ConstraintMotor2D',
              'ConstraintMouse2D',
              'ConstraintPrismatic2D',
              'ConstraintPulley2D',
              'ConstraintRevolute2D',
              'ConstraintRope2D',
              'ConstraintWeld2D',
              'ConstraintWheel2D',
              'CrowdAgent',
              'CrowdManager',
              'CustomGeometry',
              'DebugRenderer',
              'DecalSet',
              'DepthOfField',
              'Drawable',
              'Drawable2D',
              'DynamicNavigationMesh',
              'GrassField',
              'IKConstraint',
              'IKEffector',
              'IKSolver',
              'KawaiiPhysics',
              'KinematicCharacterController',
              'Light',
              'LocalFogVolume',
              'LuaScriptInstance',
              'NavArea',
              'Navigable',
              'NavigationMesh',
              'NetworkPriority',
              'Obstacle',
              'Octree',
              'OffMeshConnection',
              'Paintable',
              'ParticleEmitter',
              'ParticleEmitter2D',
              'PhysicsWorld',
              'PhysicsWorld2D',
              'PrefabReference',
              'ProceduralSky',
              'RaycastVehicle',
              'Renderer2D',
              'RibbonTrail',
              'RigidBody',
              'RigidBody2D',
              'SkinTextureBuffer',
              'SkyAtmosphere',
              'SkyLightCapture',
              'Skybox',
              'SoundListener',
              'SoundSource',
              'SoundSource3D',
              'SplinePath',
              'StaticModel',
              'StaticModelGroup',
              'MergedStaticModel',
              'StaticModelMerger',
              'StaticSprite2D',
              'StretchableSprite2D',
              'Terrain',
              'TerrainPatch',
              'Text3D',
              'TileMap2D',
              'TileMapLayer2D',
              'UIComponent',
              'VolumetricCloud',
              'VoxelAssembly',
              'VoxelCharacterController',
              'VoxelConstraint',
              'VoxelPhysicsWorld',
              'VoxelRollingContact',
              'VoxelVehicle',
              'VoxelVolume',
              'WaterSurface',
              'PlaneWaterSurface',
              'GerstnerWaterSurface',
              'FFTWaterSurface',
              'WaterBody',
              'WaterWorld',
              'WorldPartitionComponent',
              'WorldPartitionCell',
              'Zone',
              'LogicComponent',
            ],
          },
        ),
      )
    case 'ComputeBuffer':
      return Rendering.ComputeBufferInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('ComputeBuffer'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'ComputeBuffer', classes: ['ComputeBuffer'] },
        ),
      )
    case 'ComputeDispatch':
      return Rendering.ComputeDispatchInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('ComputeDispatch'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'ComputeDispatch', classes: ['ComputeDispatch'] },
        ),
      )
    case 'ComputeReadback':
      return Rendering.ComputeReadbackInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('ComputeReadback'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'ComputeReadback', classes: ['ComputeReadback'] },
        ),
      )
    case 'Connection':
      return Services.ConnectionInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('Connection'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'Connection', classes: ['Connection'] },
        ),
      )
    case 'Console':
      return Services.ConsoleInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('Console'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'Console', classes: ['Console'] },
        ),
      )
    case 'Constraint':
      return SceneObjects.ConstraintInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('Constraint'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'Constraint', classes: ['Constraint'] },
        ),
      )
    case 'Constraint2D':
      return SceneObjects.Constraint2DInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('Constraint2D'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          {
            kind: 'Constraint2D',
            classes: [
              'Constraint2D',
              'ConstraintDistance2D',
              'ConstraintFriction2D',
              'ConstraintGear2D',
              'ConstraintMotor2D',
              'ConstraintMouse2D',
              'ConstraintPrismatic2D',
              'ConstraintPulley2D',
              'ConstraintRevolute2D',
              'ConstraintRope2D',
              'ConstraintWeld2D',
              'ConstraintWheel2D',
            ],
          },
        ),
      )
    case 'ConstraintDistance2D':
      return SceneObjects.ConstraintDistance2DInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('ConstraintDistance2D'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'ConstraintDistance2D', classes: ['ConstraintDistance2D'] },
        ),
      )
    case 'ConstraintFriction2D':
      return SceneObjects.ConstraintFriction2DInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('ConstraintFriction2D'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'ConstraintFriction2D', classes: ['ConstraintFriction2D'] },
        ),
      )
    case 'ConstraintGear2D':
      return SceneObjects.ConstraintGear2DInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('ConstraintGear2D'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'ConstraintGear2D', classes: ['ConstraintGear2D'] },
        ),
      )
    case 'ConstraintMotor2D':
      return SceneObjects.ConstraintMotor2DInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('ConstraintMotor2D'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'ConstraintMotor2D', classes: ['ConstraintMotor2D'] },
        ),
      )
    case 'ConstraintMouse2D':
      return SceneObjects.ConstraintMouse2DInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('ConstraintMouse2D'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'ConstraintMouse2D', classes: ['ConstraintMouse2D'] },
        ),
      )
    case 'ConstraintPrismatic2D':
      return SceneObjects.ConstraintPrismatic2DInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('ConstraintPrismatic2D'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'ConstraintPrismatic2D', classes: ['ConstraintPrismatic2D'] },
        ),
      )
    case 'ConstraintPulley2D':
      return SceneObjects.ConstraintPulley2DInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('ConstraintPulley2D'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'ConstraintPulley2D', classes: ['ConstraintPulley2D'] },
        ),
      )
    case 'ConstraintRevolute2D':
      return SceneObjects.ConstraintRevolute2DInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('ConstraintRevolute2D'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'ConstraintRevolute2D', classes: ['ConstraintRevolute2D'] },
        ),
      )
    case 'ConstraintRope2D':
      return SceneObjects.ConstraintRope2DInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('ConstraintRope2D'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'ConstraintRope2D', classes: ['ConstraintRope2D'] },
        ),
      )
    case 'ConstraintWeld2D':
      return SceneObjects.ConstraintWeld2DInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('ConstraintWeld2D'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'ConstraintWeld2D', classes: ['ConstraintWeld2D'] },
        ),
      )
    case 'ConstraintWheel2D':
      return SceneObjects.ConstraintWheel2DInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('ConstraintWheel2D'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'ConstraintWheel2D', classes: ['ConstraintWheel2D'] },
        ),
      )
    case 'CrowdAgent':
      return SceneObjects.CrowdAgentInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('CrowdAgent'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'CrowdAgent', classes: ['CrowdAgent'] },
        ),
      )
    case 'CrowdManager':
      return SceneObjects.CrowdManagerInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('CrowdManager'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'CrowdManager', classes: ['CrowdManager'] },
        ),
      )
    case 'Cursor':
      return Widgets.CursorInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('Cursor'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'Cursor', classes: ['Cursor'] },
        ),
      )
    case 'CustomGeometry':
      return SceneObjects.CustomGeometryInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('CustomGeometry'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'CustomGeometry', classes: ['CustomGeometry'] },
        ),
      )
    case 'Database':
      return Services.DatabaseInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('Database'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'Database', classes: ['Database'] },
        ),
      )
    case 'DbConnection':
      return Services.DbConnectionInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('DbConnection'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'DbConnection', classes: ['DbConnection'] },
        ),
      )
    case 'DebugHud':
      return Services.DebugHudInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('DebugHud'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'DebugHud', classes: ['DebugHud'] },
        ),
      )
    case 'DebugRenderer':
      return SceneObjects.DebugRendererInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('DebugRenderer'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'DebugRenderer', classes: ['DebugRenderer'] },
        ),
      )
    case 'DecalSet':
      return SceneObjects.DecalSetInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('DecalSet'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'DecalSet', classes: ['DecalSet'] },
        ),
      )
    case 'DepthOfField':
      return SceneObjects.DepthOfFieldInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('DepthOfField'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'DepthOfField', classes: ['DepthOfField'] },
        ),
      )
    case 'DownloadManager':
      return Services.DownloadManagerInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('DownloadManager'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'DownloadManager', classes: ['DownloadManager'] },
        ),
      )
    case 'DownloadTask':
      return Services.DownloadTaskInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('DownloadTask'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'DownloadTask', classes: ['DownloadTask'] },
        ),
      )
    case 'Drawable':
      return SceneObjects.DrawableInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('Drawable'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          {
            kind: 'Drawable',
            classes: [
              'Drawable',
              'AnimatedModel',
              'AnimatedSprite2D',
              'BillboardSet',
              'CustomGeometry',
              'DecalSet',
              'Drawable2D',
              'GrassField',
              'Light',
              'ParticleEmitter',
              'ParticleEmitter2D',
              'Renderer2D',
              'RibbonTrail',
              'Skybox',
              'StaticModel',
              'StaticModelGroup',
              'MergedStaticModel',
              'StaticSprite2D',
              'StretchableSprite2D',
              'TerrainPatch',
              'Text3D',
              'Zone',
            ],
          },
        ),
      )
    case 'Drawable2D':
      return SceneObjects.Drawable2DInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('Drawable2D'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          {
            kind: 'Drawable2D',
            classes: [
              'Drawable2D',
              'AnimatedSprite2D',
              'ParticleEmitter2D',
              'StaticSprite2D',
              'StretchableSprite2D',
            ],
          },
        ),
      )
    case 'DropDownList':
      return Widgets.DropDownListInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('DropDownList'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'DropDownList', classes: ['DropDownList'] },
        ),
      )
    case 'DynamicNavigationMesh':
      return SceneObjects.DynamicNavigationMeshInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('DynamicNavigationMesh'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'DynamicNavigationMesh', classes: ['DynamicNavigationMesh'] },
        ),
      )
    case 'Engine':
      return Services.EngineInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('Engine'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'Engine', classes: ['Engine'] },
        ),
      )
    case 'FFTWaterSurface':
      return SceneObjects.FFTWaterSurfaceInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('FFTWaterSurface'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'FFTWaterSurface', classes: ['FFTWaterSurface'] },
        ),
      )
    case 'File':
      return Resources.FileInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('File'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'File', classes: ['File'] },
        ),
      )
    case 'FileSelector':
      return Services.FileSelectorInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('FileSelector'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'FileSelector', classes: ['FileSelector'] },
        ),
      )
    case 'FileSystem':
      return Resources.FileSystemInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('FileSystem'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'FileSystem', classes: ['FileSystem'] },
        ),
      )
    case 'Font':
      return Resources.FontInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('Font'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'Font', classes: ['Font'] },
        ),
      )
    case 'FontManager':
      return Services.FontManagerInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('FontManager'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'FontManager', classes: ['FontManager'] },
        ),
      )
    case 'Geometry':
      return Resources.GeometryInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('Geometry'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'Geometry', classes: ['Geometry'] },
        ),
      )
    case 'GerstnerWaterSurface':
      return SceneObjects.GerstnerWaterSurfaceInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('GerstnerWaterSurface'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'GerstnerWaterSurface', classes: ['GerstnerWaterSurface'] },
        ),
      )
    case 'Graphics':
      return Services.GraphicsInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('Graphics'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'Graphics', classes: ['Graphics'] },
        ),
      )
    case 'GrassField':
      return SceneObjects.GrassFieldInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('GrassField'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'GrassField', classes: ['GrassField'] },
        ),
      )
    case 'HierarchyContainer':
      return Widgets.HierarchyContainerInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('HierarchyContainer'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'HierarchyContainer', classes: ['HierarchyContainer'] },
        ),
      )
    case 'HttpClient':
      return Services.HttpClientInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('HttpClient'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'HttpClient', classes: ['HttpClient'] },
        ),
      )
    case 'HttpManager':
      return Services.HttpManagerInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('HttpManager'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'HttpManager', classes: ['HttpManager'] },
        ),
      )
    case 'HttpRequest':
      return Services.HttpRequestInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('HttpRequest'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'HttpRequest', classes: ['HttpRequest'] },
        ),
      )
    case 'IKConstraint':
      return SceneObjects.IKConstraintInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('IKConstraint'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'IKConstraint', classes: ['IKConstraint'] },
        ),
      )
    case 'IKEffector':
      return SceneObjects.IKEffectorInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('IKEffector'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'IKEffector', classes: ['IKEffector'] },
        ),
      )
    case 'IKSolver':
      return SceneObjects.IKSolverInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('IKSolver'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'IKSolver', classes: ['IKSolver'] },
        ),
      )
    case 'Image':
      return Resources.ImageInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('Image'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'Image', classes: ['Image'] },
        ),
      )
    case 'IndexBuffer':
      return Resources.IndexBufferInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('IndexBuffer'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'IndexBuffer', classes: ['IndexBuffer'] },
        ),
      )
    case 'Input':
      return Services.InputInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('Input'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'Input', classes: ['Input'] },
        ),
      )
    case 'JSONFile':
      return Resources.JSONFileInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('JSONFile'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'JSONFile', classes: ['JSONFile'] },
        ),
      )
    case 'KawaiiPhysics':
      return SceneObjects.KawaiiPhysicsInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('KawaiiPhysics'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'KawaiiPhysics', classes: ['KawaiiPhysics'] },
        ),
      )
    case 'KinematicCharacterController':
      return SceneObjects.KinematicCharacterControllerInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('KinematicCharacterController'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'KinematicCharacterController', classes: ['KinematicCharacterController'] },
        ),
      )
    case 'Light':
      return SceneObjects.LightInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('Light'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'Light', classes: ['Light'] },
        ),
      )
    case 'LineEdit':
      return Widgets.LineEditInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('LineEdit'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'LineEdit', classes: ['LineEdit'] },
        ),
      )
    case 'ListView':
      return Widgets.ListViewInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('ListView'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'ListView', classes: ['ListView'] },
        ),
      )
    case 'LocalFogVolume':
      return SceneObjects.LocalFogVolumeInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('LocalFogVolume'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'LocalFogVolume', classes: ['LocalFogVolume'] },
        ),
      )
    case 'Localization':
      return Services.LocalizationInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('Localization'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'Localization', classes: ['Localization'] },
        ),
      )
    case 'Log':
      return Services.LogInstance.wrap(
        checkSdkReturn(value.native.GetPtr('Log'), 'Variant:GetPtr .emmylua/Variant.d.lua:129 #1', {
          kind: 'Log',
          classes: ['Log'],
        }),
      )
    case 'LogicComponent':
      return SceneObjects.LogicComponentInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('LogicComponent'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'LogicComponent', classes: ['LogicComponent', 'RaycastVehicle'] },
        ),
      )
    case 'LuaScriptInstance':
      return SceneObjects.LuaScriptInstanceInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('LuaScriptInstance'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'LuaScriptInstance', classes: ['LuaScriptInstance'] },
        ),
      )
    case 'Material':
      return Resources.MaterialInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('Material'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'Material', classes: ['Material'] },
        ),
      )
    case 'Menu':
      return Widgets.MenuInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('Menu'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'Menu', classes: ['Menu', 'DropDownList'] },
        ),
      )
    case 'MergedStaticModel':
      return SceneObjects.MergedStaticModelInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('MergedStaticModel'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'MergedStaticModel', classes: ['MergedStaticModel'] },
        ),
      )
    case 'MessageBox':
      return Widgets.MessageBoxInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('MessageBox'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'MessageBox', classes: ['MessageBox'] },
        ),
      )
    case 'Model':
      return Resources.ModelInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('Model'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'Model', classes: ['Model'] },
        ),
      )
    case 'NamedPipe':
      return Services.NamedPipeInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('NamedPipe'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'NamedPipe', classes: ['NamedPipe'] },
        ),
      )
    case 'NavArea':
      return SceneObjects.NavAreaInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('NavArea'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'NavArea', classes: ['NavArea'] },
        ),
      )
    case 'Navigable':
      return SceneObjects.NavigableInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('Navigable'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'Navigable', classes: ['Navigable'] },
        ),
      )
    case 'NavigationMesh':
      return SceneObjects.NavigationMeshInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('NavigationMesh'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'NavigationMesh', classes: ['NavigationMesh', 'DynamicNavigationMesh'] },
        ),
      )
    case 'NetworkPriority':
      return SceneObjects.NetworkPriorityInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('NetworkPriority'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'NetworkPriority', classes: ['NetworkPriority'] },
        ),
      )
    case 'Node':
      return SceneObjects.NodeInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('Node'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'Node', classes: ['Node', 'Scene'] },
        ),
      )
    case 'Object':
      return EngineObjectInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('Object'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          {
            kind: 'Object',
            classes: [
              'Object',
              'AimOffset',
              'Animatable',
              'AnimatedModel',
              'AnimatedSprite2D',
              'Animation',
              'AnimationController',
              'AnimationSet2D',
              'AnimationStateMachine',
              'Audio',
              'BillboardSet',
              'BlendSpaceBase',
              'BlendSpaceResource',
              'BlendSpace1D',
              'BlendSpace2D',
              'BorderImage',
              'Button',
              'CPUTexture',
              'Camera',
              'CascadeParticleSystem',
              'CascadeParticleSystemInstance',
              'CharacterComponent',
              'CheckBox',
              'CollisionBox2D',
              'CollisionChain2D',
              'CollisionCircle2D',
              'CollisionEdge2D',
              'CollisionPolygon2D',
              'CollisionShape',
              'CollisionShape2D',
              'ColorLUT',
              'Component',
              'ComputeReadback',
              'ComputeBuffer',
              'ComputeDispatch',
              'Connection',
              'Console',
              'Constraint',
              'Constraint2D',
              'ConstraintDistance2D',
              'ConstraintFriction2D',
              'ConstraintGear2D',
              'ConstraintMotor2D',
              'ConstraintMouse2D',
              'ConstraintPrismatic2D',
              'ConstraintPulley2D',
              'ConstraintRevolute2D',
              'ConstraintRope2D',
              'ConstraintWeld2D',
              'ConstraintWheel2D',
              'CrowdAgent',
              'CrowdManager',
              'Cursor',
              'CustomGeometry',
              'Database',
              'DbConnection',
              'DebugHud',
              'DebugRenderer',
              'DecalSet',
              'DepthOfField',
              'DownloadManager',
              'Drawable',
              'Drawable2D',
              'DropDownList',
              'DynamicNavigationMesh',
              'Engine',
              'File',
              'FileSelector',
              'FileSystem',
              'Font',
              'FontManager',
              'Geometry',
              'Graphics',
              'GrassField',
              'HttpManager',
              'IKConstraint',
              'IKEffector',
              'IKSolver',
              'Image',
              'IndexBuffer',
              'Input',
              'JSONFile',
              'KawaiiPhysics',
              'KinematicCharacterController',
              'Light',
              'LineEdit',
              'HierarchyContainer',
              'ListView',
              'LocalFogVolume',
              'Localization',
              'Log',
              'LuaScriptInstance',
              'SurfaceShader',
              'Material',
              'Menu',
              'MessageBox',
              'Model',
              'NamedPipe',
              'NVGContextWrapper',
              'NavArea',
              'Navigable',
              'NavigationMesh',
              'NetworkPriority',
              'Node',
              'ObjectAnimation',
              'Obstacle',
              'Octree',
              'OffMeshConnection',
              'PackageFile',
              'Paintable',
              'ParameterContext',
              'ParticleEffect',
              'ParticleEffect2D',
              'ParticleEmitter',
              'ParticleEmitter2D',
              'PhysicsWorld',
              'PhysicsWorld2D',
              'PrefabReference',
              'PrefabResource',
              'ProceduralSky',
              'ProgressBar',
              'RaycastVehicle',
              'Renderer2D',
              'Resource',
              'ResourceWithMetadata',
              'RibbonTrail',
              'RigidBody',
              'RigidBody2D',
              'RuntimeDebugger',
              'Scene',
              'ScrollBar',
              'ScrollView',
              'Serializable',
              'SkinTextureBuffer',
              'SkyAtmosphere',
              'SkyLightCapture',
              'Skybox',
              'Slider',
              'Sound',
              'SoundListener',
              'SoundSource',
              'SoundSource3D',
              'SpineInstance',
              'SplinePath',
              'Sprite',
              'Sprite2D',
              'SpriteSheet2D',
              'StaticModel',
              'StaticModelGroup',
              'MergedStaticModel',
              'StaticModelMerger',
              'StaticSprite2D',
              'StretchableSprite2D',
              'SvgResource',
              'SvgInstance',
              'Technique',
              'Terrain',
              'TerrainPatch',
              'Text',
              'Text3D',
              'Texture',
              'Texture2D',
              'Texture2DArray',
              'Texture3D',
              'TextureCube',
              'TileMap2D',
              'TileMapLayer2D',
              'Time',
              'TmxFile2D',
              'ToolTip',
              'UI',
              'UIComponent',
              'UIElement',
              'UISelectable',
              'ValueAnimation',
              'VertexBuffer',
              'VideoTexture',
              'VideoPlayer',
              'View3D',
              'VolumetricCloud',
              'VoxelAssembly',
              'VoxelCharacterController',
              'VoxelConstraint',
              'VoxelModel',
              'VoxelPhysicsWorld',
              'VoxelRollingContact',
              'VoxelVehicle',
              'VoxelVolume',
              'WaterSurface',
              'PlaneWaterSurface',
              'GerstnerWaterSurface',
              'FFTWaterSurface',
              'WaterBody',
              'WaterWorld',
              'WaterViewState',
              'Window',
              'WorldPartitionComponent',
              'WorldPartitionCell',
              'XMLFile',
              'Zone',
              'LogicComponent',
              'LuaFile',
            ],
          },
        ),
      )
    case 'ObjectAnimation':
      return Resources.ObjectAnimationInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('ObjectAnimation'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'ObjectAnimation', classes: ['ObjectAnimation'] },
        ),
      )
    case 'Obstacle':
      return SceneObjects.ObstacleInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('Obstacle'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'Obstacle', classes: ['Obstacle'] },
        ),
      )
    case 'Octree':
      return SceneObjects.OctreeInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('Octree'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'Octree', classes: ['Octree'] },
        ),
      )
    case 'OffMeshConnection':
      return SceneObjects.OffMeshConnectionInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('OffMeshConnection'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'OffMeshConnection', classes: ['OffMeshConnection'] },
        ),
      )
    case 'PackageFile':
      return Resources.PackageFileInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('PackageFile'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'PackageFile', classes: ['PackageFile'] },
        ),
      )
    case 'Paintable':
      return SceneObjects.PaintableInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('Paintable'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'Paintable', classes: ['Paintable'] },
        ),
      )
    case 'ParameterContext':
      return ParameterContextInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('ParameterContext'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'ParameterContext', classes: ['ParameterContext'] },
        ),
      )
    case 'ParticleEffect':
      return Resources.ParticleEffectInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('ParticleEffect'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'ParticleEffect', classes: ['ParticleEffect'] },
        ),
      )
    case 'ParticleEffect2D':
      return Resources.ParticleEffect2DInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('ParticleEffect2D'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'ParticleEffect2D', classes: ['ParticleEffect2D'] },
        ),
      )
    case 'ParticleEmitter':
      return SceneObjects.ParticleEmitterInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('ParticleEmitter'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'ParticleEmitter', classes: ['ParticleEmitter'] },
        ),
      )
    case 'ParticleEmitter2D':
      return SceneObjects.ParticleEmitter2DInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('ParticleEmitter2D'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'ParticleEmitter2D', classes: ['ParticleEmitter2D'] },
        ),
      )
    case 'Pass':
      return Resources.PassInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('Pass'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'Pass', classes: ['Pass'] },
        ),
      )
    case 'PhysicsWorld':
      return SceneObjects.PhysicsWorldInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('PhysicsWorld'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'PhysicsWorld', classes: ['PhysicsWorld'] },
        ),
      )
    case 'PhysicsWorld2D':
      return SceneObjects.PhysicsWorld2DInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('PhysicsWorld2D'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'PhysicsWorld2D', classes: ['PhysicsWorld2D'] },
        ),
      )
    case 'PlaneWaterSurface':
      return SceneObjects.PlaneWaterSurfaceInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('PlaneWaterSurface'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'PlaneWaterSurface', classes: ['PlaneWaterSurface'] },
        ),
      )
    case 'PrefabReference':
      return SceneObjects.PrefabReferenceInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('PrefabReference'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'PrefabReference', classes: ['PrefabReference'] },
        ),
      )
    case 'PrefabResource':
      return Resources.PrefabResourceInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('PrefabResource'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'PrefabResource', classes: ['PrefabResource'] },
        ),
      )
    case 'ProceduralGeometry':
      return Rendering.ProceduralGeometryInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('ProceduralGeometry'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'ProceduralGeometry', classes: ['ProceduralGeometry'] },
        ),
      )
    case 'ProceduralSky':
      return SceneObjects.ProceduralSkyInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('ProceduralSky'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'ProceduralSky', classes: ['ProceduralSky'] },
        ),
      )
    case 'ProgressBar':
      return Widgets.ProgressBarInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('ProgressBar'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'ProgressBar', classes: ['ProgressBar'] },
        ),
      )
    case 'RaycastVehicle':
      return SceneObjects.RaycastVehicleInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('RaycastVehicle'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'RaycastVehicle', classes: ['RaycastVehicle'] },
        ),
      )
    case 'RefCounted':
      return RefCountedInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('RefCounted'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          {
            kind: 'RefCounted',
            classes: [
              'RefCounted',
              'AimOffset',
              'Animatable',
              'AnimatedModel',
              'AnimatedSprite2D',
              'Animation',
              'AnimationController',
              'AnimationSet2D',
              'AnimationStateMachine',
              'Audio',
              'AudioBuffer',
              'AudioEffect',
              'AudioGainEffect',
              'AudioBiquadEffect',
              'AudioCompressorEffect',
              'AudioSoftClipEffect',
              'AudioReverbEffect',
              'BillboardSet',
              'BlendSpaceBase',
              'BlendSpaceResource',
              'BlendSpace1D',
              'BlendSpace2D',
              'BorderImage',
              'Button',
              'CPUTexture',
              'Camera',
              'CascadeParticleSystem',
              'CascadeParticleSystemInstance',
              'CharacterComponent',
              'CheckBox',
              'CollisionBox2D',
              'CollisionChain2D',
              'CollisionCircle2D',
              'CollisionEdge2D',
              'CollisionPolygon2D',
              'CollisionShape',
              'CollisionShape2D',
              'ColorLUT',
              'Component',
              'ComputeReadback',
              'ComputeBuffer',
              'ComputeDispatch',
              'Connection',
              'Console',
              'Constraint',
              'Constraint2D',
              'ConstraintDistance2D',
              'ConstraintFriction2D',
              'ConstraintGear2D',
              'ConstraintMotor2D',
              'ConstraintMouse2D',
              'ConstraintPrismatic2D',
              'ConstraintPulley2D',
              'ConstraintRevolute2D',
              'ConstraintRope2D',
              'ConstraintWeld2D',
              'ConstraintWheel2D',
              'CrowdAgent',
              'CrowdManager',
              'Cursor',
              'CustomGeometry',
              'Database',
              'DbConnection',
              'DebugHud',
              'DebugRenderer',
              'DecalSet',
              'DepthOfField',
              'DownloadTask',
              'DownloadManager',
              'Drawable',
              'Drawable2D',
              'DropDownList',
              'DynamicNavigationMesh',
              'Engine',
              'File',
              'FileSelector',
              'FileSystem',
              'Font',
              'FontManager',
              'Geometry',
              'Graphics',
              'GrassField',
              'HttpClient',
              'HttpManager',
              'HttpRequest',
              'IKConstraint',
              'IKEffector',
              'IKSolver',
              'Image',
              'IndexBuffer',
              'Input',
              'JSONFile',
              'KawaiiPhysics',
              'KinematicCharacterController',
              'Light',
              'LineEdit',
              'HierarchyContainer',
              'ListView',
              'LocalFogVolume',
              'Localization',
              'Log',
              'LuaScriptInstance',
              'SurfaceShader',
              'Material',
              'Menu',
              'MessageBox',
              'Model',
              'NamedPipe',
              'NVGContextWrapper',
              'NavArea',
              'Navigable',
              'NavigationMesh',
              'NetworkPriority',
              'Node',
              'Object',
              'ObjectAnimation',
              'Obstacle',
              'Octree',
              'OffMeshConnection',
              'PackageFile',
              'Paintable',
              'ParameterContext',
              'ParticleEffect',
              'ParticleEffect2D',
              'ParticleEmitter',
              'ParticleEmitter2D',
              'PhysicsWorld',
              'PhysicsWorld2D',
              'PrefabReference',
              'PrefabResource',
              'ProceduralGeometry',
              'ProceduralSky',
              'ProgressBar',
              'RaycastVehicle',
              'Renderer2D',
              'Resource',
              'ResourceWithMetadata',
              'RibbonTrail',
              'RigidBody',
              'RigidBody2D',
              'RuntimeDebugger',
              'Scene',
              'ScrollBar',
              'ScrollView',
              'Serializable',
              'SkinTextureBuffer',
              'SkyAtmosphere',
              'SkyLightCapture',
              'Skybox',
              'Slider',
              'Sound',
              'SoundListener',
              'SoundSource',
              'SoundSource3D',
              'SpineBone',
              'SpineSlot',
              'SpineInstance',
              'SplinePath',
              'Sprite',
              'Sprite2D',
              'SpriteSheet2D',
              'StaticModel',
              'StaticModelGroup',
              'MergedStaticModel',
              'StaticModelMerger',
              'StaticSprite2D',
              'StretchableSprite2D',
              'SvgResource',
              'SvgElement',
              'SvgInstance',
              'Pass',
              'Technique',
              'Terrain',
              'TerrainPatch',
              'Text',
              'Text3D',
              'Texture',
              'Texture2D',
              'Texture2DArray',
              'Texture3D',
              'TextureCube',
              'TileMap2D',
              'TileMapLayer2D',
              'Time',
              'TmxFile2D',
              'ToolTip',
              'UI',
              'UIComponent',
              'UIElement',
              'UISelectable',
              'ValueAnimation',
              'VertexBuffer',
              'VideoTexture',
              'VideoPlayer',
              'View3D',
              'VolumetricCloud',
              'VoxelAssembly',
              'VoxelCharacterController',
              'VoxelConstraint',
              'VoxelModel',
              'VoxelPhysicsWorld',
              'VoxelRollingContact',
              'VoxelVehicle',
              'VoxelVolume',
              'WaterSurface',
              'PlaneWaterSurface',
              'GerstnerWaterSurface',
              'FFTWaterSurface',
              'WaterBody',
              'WaterWorld',
              'WaterViewState',
              'Window',
              'WorldPartitionComponent',
              'WorldPartitionCell',
              'XMLFile',
              'Zone',
              'LogicComponent',
              'LuaFile',
            ],
          },
        ),
      )
    case 'Renderer2D':
      return SceneObjects.Renderer2DInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('Renderer2D'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'Renderer2D', classes: ['Renderer2D'] },
        ),
      )
    case 'Resource':
      return Resources.ResourceInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('Resource'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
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
      return Resources.ResourceWithMetadataInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('ResourceWithMetadata'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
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
    case 'RibbonTrail':
      return SceneObjects.RibbonTrailInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('RibbonTrail'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'RibbonTrail', classes: ['RibbonTrail'] },
        ),
      )
    case 'RigidBody':
      return SceneObjects.RigidBodyInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('RigidBody'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'RigidBody', classes: ['RigidBody'] },
        ),
      )
    case 'RigidBody2D':
      return SceneObjects.RigidBody2DInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('RigidBody2D'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'RigidBody2D', classes: ['RigidBody2D'] },
        ),
      )
    case 'RuntimeDebugger':
      return Services.RuntimeDebuggerInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('RuntimeDebugger'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'RuntimeDebugger', classes: ['RuntimeDebugger'] },
        ),
      )
    case 'Scene':
      return SceneObjects.SceneInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('Scene'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'Scene', classes: ['Scene'] },
        ),
      )
    case 'ScrollBar':
      return Widgets.ScrollBarInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('ScrollBar'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'ScrollBar', classes: ['ScrollBar'] },
        ),
      )
    case 'ScrollView':
      return Widgets.ScrollViewInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('ScrollView'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'ScrollView', classes: ['ScrollView', 'ListView'] },
        ),
      )
    case 'Serializable':
      return Events.SerializableInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('Serializable'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          {
            kind: 'Serializable',
            classes: [
              'Serializable',
              'AimOffset',
              'Animatable',
              'AnimatedModel',
              'AnimatedSprite2D',
              'AnimationController',
              'AnimationStateMachine',
              'BillboardSet',
              'BorderImage',
              'Button',
              'Camera',
              'CascadeParticleSystemInstance',
              'CharacterComponent',
              'CheckBox',
              'CollisionBox2D',
              'CollisionChain2D',
              'CollisionCircle2D',
              'CollisionEdge2D',
              'CollisionPolygon2D',
              'CollisionShape',
              'CollisionShape2D',
              'Component',
              'Constraint',
              'Constraint2D',
              'ConstraintDistance2D',
              'ConstraintFriction2D',
              'ConstraintGear2D',
              'ConstraintMotor2D',
              'ConstraintMouse2D',
              'ConstraintPrismatic2D',
              'ConstraintPulley2D',
              'ConstraintRevolute2D',
              'ConstraintRope2D',
              'ConstraintWeld2D',
              'ConstraintWheel2D',
              'CrowdAgent',
              'CrowdManager',
              'Cursor',
              'CustomGeometry',
              'DebugRenderer',
              'DecalSet',
              'DepthOfField',
              'Drawable',
              'Drawable2D',
              'DropDownList',
              'DynamicNavigationMesh',
              'GrassField',
              'IKConstraint',
              'IKEffector',
              'IKSolver',
              'KawaiiPhysics',
              'KinematicCharacterController',
              'Light',
              'LineEdit',
              'HierarchyContainer',
              'ListView',
              'LocalFogVolume',
              'LuaScriptInstance',
              'Menu',
              'NavArea',
              'Navigable',
              'NavigationMesh',
              'NetworkPriority',
              'Node',
              'Obstacle',
              'Octree',
              'OffMeshConnection',
              'Paintable',
              'ParticleEmitter',
              'ParticleEmitter2D',
              'PhysicsWorld',
              'PhysicsWorld2D',
              'PrefabReference',
              'ProceduralSky',
              'ProgressBar',
              'RaycastVehicle',
              'Renderer2D',
              'RibbonTrail',
              'RigidBody',
              'RigidBody2D',
              'Scene',
              'ScrollBar',
              'ScrollView',
              'SkinTextureBuffer',
              'SkyAtmosphere',
              'SkyLightCapture',
              'Skybox',
              'Slider',
              'SoundListener',
              'SoundSource',
              'SoundSource3D',
              'SplinePath',
              'Sprite',
              'StaticModel',
              'StaticModelGroup',
              'MergedStaticModel',
              'StaticModelMerger',
              'StaticSprite2D',
              'StretchableSprite2D',
              'Terrain',
              'TerrainPatch',
              'Text',
              'Text3D',
              'TileMap2D',
              'TileMapLayer2D',
              'ToolTip',
              'UIComponent',
              'UIElement',
              'UISelectable',
              'View3D',
              'VolumetricCloud',
              'VoxelAssembly',
              'VoxelCharacterController',
              'VoxelConstraint',
              'VoxelPhysicsWorld',
              'VoxelRollingContact',
              'VoxelVehicle',
              'VoxelVolume',
              'WaterSurface',
              'PlaneWaterSurface',
              'GerstnerWaterSurface',
              'FFTWaterSurface',
              'WaterBody',
              'WaterWorld',
              'Window',
              'WorldPartitionComponent',
              'WorldPartitionCell',
              'Zone',
              'LogicComponent',
            ],
          },
        ),
      )
    case 'SkinTextureBuffer':
      return SceneObjects.SkinTextureBufferInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('SkinTextureBuffer'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'SkinTextureBuffer', classes: ['SkinTextureBuffer'] },
        ),
      )
    case 'SkyAtmosphere':
      return SceneObjects.SkyAtmosphereInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('SkyAtmosphere'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'SkyAtmosphere', classes: ['SkyAtmosphere'] },
        ),
      )
    case 'SkyLightCapture':
      return SceneObjects.SkyLightCaptureInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('SkyLightCapture'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'SkyLightCapture', classes: ['SkyLightCapture'] },
        ),
      )
    case 'Skybox':
      return SceneObjects.SkyboxInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('Skybox'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'Skybox', classes: ['Skybox'] },
        ),
      )
    case 'Slider':
      return Widgets.SliderInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('Slider'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'Slider', classes: ['Slider'] },
        ),
      )
    case 'Sound':
      return Resources.SoundInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('Sound'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'Sound', classes: ['Sound'] },
        ),
      )
    case 'SoundListener':
      return SceneObjects.SoundListenerInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('SoundListener'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'SoundListener', classes: ['SoundListener'] },
        ),
      )
    case 'SoundSource':
      return SceneObjects.SoundSourceInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('SoundSource'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'SoundSource', classes: ['SoundSource', 'SoundSource3D'] },
        ),
      )
    case 'SoundSource3D':
      return SceneObjects.SoundSource3DInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('SoundSource3D'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'SoundSource3D', classes: ['SoundSource3D'] },
        ),
      )
    case 'SpineBone':
      return Rendering.SpineBoneInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('SpineBone'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'SpineBone', classes: ['SpineBone'] },
        ),
      )
    case 'SpineInstance':
      return Rendering.SpineInstanceInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('SpineInstance'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'SpineInstance', classes: ['SpineInstance'] },
        ),
      )
    case 'SpineSlot':
      return Rendering.SpineSlotInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('SpineSlot'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'SpineSlot', classes: ['SpineSlot'] },
        ),
      )
    case 'SplinePath':
      return SceneObjects.SplinePathInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('SplinePath'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'SplinePath', classes: ['SplinePath'] },
        ),
      )
    case 'Sprite':
      return SceneObjects.SpriteInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('Sprite'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'Sprite', classes: ['Sprite'] },
        ),
      )
    case 'Sprite2D':
      return Resources.Sprite2DInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('Sprite2D'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'Sprite2D', classes: ['Sprite2D'] },
        ),
      )
    case 'SpriteSheet2D':
      return Resources.SpriteSheet2DInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('SpriteSheet2D'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'SpriteSheet2D', classes: ['SpriteSheet2D'] },
        ),
      )
    case 'StaticModel':
      return SceneObjects.StaticModelInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('StaticModel'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          {
            kind: 'StaticModel',
            classes: [
              'StaticModel',
              'AnimatedModel',
              'Skybox',
              'StaticModelGroup',
              'MergedStaticModel',
            ],
          },
        ),
      )
    case 'StaticModelGroup':
      return SceneObjects.StaticModelGroupInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('StaticModelGroup'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'StaticModelGroup', classes: ['StaticModelGroup'] },
        ),
      )
    case 'StaticModelMerger':
      return SceneObjects.StaticModelMergerInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('StaticModelMerger'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'StaticModelMerger', classes: ['StaticModelMerger'] },
        ),
      )
    case 'StaticSprite2D':
      return SceneObjects.StaticSprite2DInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('StaticSprite2D'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          {
            kind: 'StaticSprite2D',
            classes: ['StaticSprite2D', 'AnimatedSprite2D', 'StretchableSprite2D'],
          },
        ),
      )
    case 'StretchableSprite2D':
      return SceneObjects.StretchableSprite2DInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('StretchableSprite2D'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'StretchableSprite2D', classes: ['StretchableSprite2D'] },
        ),
      )
    case 'SurfaceShader':
      return Resources.SurfaceShaderInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('SurfaceShader'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'SurfaceShader', classes: ['SurfaceShader'] },
        ),
      )
    case 'SvgElement':
      return Resources.SvgElementInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('SvgElement'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'SvgElement', classes: ['SvgElement'] },
        ),
      )
    case 'SvgInstance':
      return Resources.SvgInstanceInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('SvgInstance'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'SvgInstance', classes: ['SvgInstance'] },
        ),
      )
    case 'SvgResource':
      return Resources.SvgResourceInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('SvgResource'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'SvgResource', classes: ['SvgResource'] },
        ),
      )
    case 'Technique':
      return Resources.TechniqueInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('Technique'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'Technique', classes: ['Technique'] },
        ),
      )
    case 'Terrain':
      return SceneObjects.TerrainInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('Terrain'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'Terrain', classes: ['Terrain'] },
        ),
      )
    case 'TerrainPatch':
      return SceneObjects.TerrainPatchInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('TerrainPatch'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'TerrainPatch', classes: ['TerrainPatch'] },
        ),
      )
    case 'Text':
      return SceneObjects.TextInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('Text'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'Text', classes: ['Text'] },
        ),
      )
    case 'Text3D':
      return SceneObjects.Text3DInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('Text3D'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'Text3D', classes: ['Text3D'] },
        ),
      )
    case 'Texture':
      return Resources.TextureInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('Texture'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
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
      return Resources.Texture2DInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('Texture2D'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'Texture2D', classes: ['Texture2D', 'VideoTexture'] },
        ),
      )
    case 'Texture2DArray':
      return Resources.Texture2DArrayInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('Texture2DArray'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'Texture2DArray', classes: ['Texture2DArray'] },
        ),
      )
    case 'Texture3D':
      return Resources.Texture3DInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('Texture3D'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'Texture3D', classes: ['Texture3D'] },
        ),
      )
    case 'TextureCube':
      return Resources.TextureCubeInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('TextureCube'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'TextureCube', classes: ['TextureCube'] },
        ),
      )
    case 'TileMap2D':
      return SceneObjects.TileMap2DInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('TileMap2D'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'TileMap2D', classes: ['TileMap2D'] },
        ),
      )
    case 'TileMapLayer2D':
      return SceneObjects.TileMapLayer2DInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('TileMapLayer2D'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'TileMapLayer2D', classes: ['TileMapLayer2D'] },
        ),
      )
    case 'Time':
      return Services.TimeInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('Time'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'Time', classes: ['Time'] },
        ),
      )
    case 'TmxFile2D':
      return Resources.TmxFile2DInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('TmxFile2D'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'TmxFile2D', classes: ['TmxFile2D'] },
        ),
      )
    case 'ToolTip':
      return Widgets.ToolTipInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('ToolTip'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'ToolTip', classes: ['ToolTip'] },
        ),
      )
    case 'UI':
      return Widgets.UIInstance.wrap(
        checkSdkReturn(value.native.GetPtr('UI'), 'Variant:GetPtr .emmylua/Variant.d.lua:129 #1', {
          kind: 'UI',
          classes: ['UI'],
        }),
      )
    case 'UIComponent':
      return SceneObjects.UIComponentInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('UIComponent'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'UIComponent', classes: ['UIComponent'] },
        ),
      )
    case 'UIElement':
      return SceneObjects.UIElementInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('UIElement'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          {
            kind: 'UIElement',
            classes: [
              'UIElement',
              'BorderImage',
              'Button',
              'CheckBox',
              'Cursor',
              'DropDownList',
              'LineEdit',
              'HierarchyContainer',
              'ListView',
              'Menu',
              'ProgressBar',
              'ScrollBar',
              'ScrollView',
              'Slider',
              'Sprite',
              'Text',
              'ToolTip',
              'UISelectable',
              'View3D',
              'Window',
            ],
          },
        ),
      )
    case 'UISelectable':
      return Widgets.UISelectableInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('UISelectable'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'UISelectable', classes: ['UISelectable', 'Text'] },
        ),
      )
    case 'ValueAnimation':
      return Resources.ValueAnimationInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('ValueAnimation'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'ValueAnimation', classes: ['ValueAnimation'] },
        ),
      )
    case 'VertexBuffer':
      return Resources.VertexBufferInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('VertexBuffer'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'VertexBuffer', classes: ['VertexBuffer'] },
        ),
      )
    case 'VideoPlayer':
      return Rendering.VideoPlayerInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('VideoPlayer'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'VideoPlayer', classes: ['VideoPlayer'] },
        ),
      )
    case 'VideoTexture':
      return Resources.VideoTextureInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('VideoTexture'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'VideoTexture', classes: ['VideoTexture'] },
        ),
      )
    case 'View3D':
      return Widgets.View3DInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('View3D'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'View3D', classes: ['View3D'] },
        ),
      )
    case 'VolumetricCloud':
      return SceneObjects.VolumetricCloudInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('VolumetricCloud'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'VolumetricCloud', classes: ['VolumetricCloud'] },
        ),
      )
    case 'VoxelAssembly':
      return SceneObjects.VoxelAssemblyInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('VoxelAssembly'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'VoxelAssembly', classes: ['VoxelAssembly'] },
        ),
      )
    case 'VoxelCharacterController':
      return SceneObjects.VoxelCharacterControllerInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('VoxelCharacterController'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'VoxelCharacterController', classes: ['VoxelCharacterController'] },
        ),
      )
    case 'VoxelConstraint':
      return SceneObjects.VoxelConstraintInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('VoxelConstraint'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'VoxelConstraint', classes: ['VoxelConstraint'] },
        ),
      )
    case 'VoxelModel':
      return Resources.VoxelModelInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('VoxelModel'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'VoxelModel', classes: ['VoxelModel'] },
        ),
      )
    case 'VoxelPhysicsWorld':
      return SceneObjects.VoxelPhysicsWorldInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('VoxelPhysicsWorld'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'VoxelPhysicsWorld', classes: ['VoxelPhysicsWorld'] },
        ),
      )
    case 'VoxelRollingContact':
      return SceneObjects.VoxelRollingContactInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('VoxelRollingContact'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'VoxelRollingContact', classes: ['VoxelRollingContact'] },
        ),
      )
    case 'VoxelVehicle':
      return SceneObjects.VoxelVehicleInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('VoxelVehicle'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'VoxelVehicle', classes: ['VoxelVehicle'] },
        ),
      )
    case 'VoxelVolume':
      return SceneObjects.VoxelVolumeInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('VoxelVolume'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'VoxelVolume', classes: ['VoxelVolume'] },
        ),
      )
    case 'WaterBody':
      return SceneObjects.WaterBodyInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('WaterBody'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'WaterBody', classes: ['WaterBody'] },
        ),
      )
    case 'WaterSurface':
      return SceneObjects.WaterSurfaceInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('WaterSurface'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          {
            kind: 'WaterSurface',
            classes: [
              'WaterSurface',
              'PlaneWaterSurface',
              'GerstnerWaterSurface',
              'FFTWaterSurface',
            ],
          },
        ),
      )
    case 'WaterViewState':
      return Resources.WaterViewStateInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('WaterViewState'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'WaterViewState', classes: ['WaterViewState'] },
        ),
      )
    case 'WaterWorld':
      return SceneObjects.WaterWorldInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('WaterWorld'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'WaterWorld', classes: ['WaterWorld'] },
        ),
      )
    case 'Window':
      return Widgets.WindowInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('Window'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'Window', classes: ['Window', 'View3D'] },
        ),
      )
    case 'WorldPartitionCell':
      return SceneObjects.WorldPartitionCellInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('WorldPartitionCell'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'WorldPartitionCell', classes: ['WorldPartitionCell'] },
        ),
      )
    case 'WorldPartitionComponent':
      return SceneObjects.WorldPartitionComponentInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('WorldPartitionComponent'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'WorldPartitionComponent', classes: ['WorldPartitionComponent'] },
        ),
      )
    case 'XMLFile':
      return Resources.XMLFileInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('XMLFile'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'XMLFile', classes: ['XMLFile'] },
        ),
      )
    case 'Zone':
      return SceneObjects.ZoneInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('Zone'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'Zone', classes: ['Zone'] },
        ),
      )
  }
}

function readHash(value: Raw.StringHash | string): ApiMath.StringHash {
  return typeof value === 'string'
    ? ApiMath.StringHash(value)
    : ApiMath.StringHashInstance.wrap(value)
}
