import * as Raw from 'maker/internal'
import { checkSdkReturn } from './checkSdkReturn.js'
import { Option } from 'static-oop-for-aot'
import {
  NodeInstance,
  LuaScriptInstanceInstance,
  SceneInstance,
  type Node,
  type Scene,
  type LuaScriptInstance,
} from './scene.js'
import {
  VariantMapInstance,
  type VariantMap,
  type File,
  type VectorBuffer,
  DeserializerInstance,
  SerializerInstance,
  type Deserializer,
  type Serializer,
} from './resources.js'
import { CloudValue } from './services.js'
import { EngineObjectInstance, type EngineObject } from './pointers.js'
import { StringHashInstance, type StringHash } from './math.js'
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */

export class EventHandler {
  private readonly handle: Raw.EventHandler
  private constructor(value: Raw.EventHandler) {
    this.handle = value
  }
  /** @internal */
  public static wrap(value: Raw.EventHandler): EventHandler {
    return new EventHandler(value)
  }
  public equals(other: EventHandler): boolean {
    return this.handle === other.handle
  }
}
export class Context {
  /** @internal */
  public readonly native: Raw.Context
  private constructor(value: Raw.Context) {
    this.native = value
  }
  /** @internal */
  public static wrap(value: Raw.Context): Context {
    return new Context(value satisfies Raw.SharedPtr<Raw.Context>)
  }
  public GetTypeName(name: string): string {
    return checkSdkReturn(
      this.native.GetTypeName(name),
      'Context:GetTypeName .emmylua/Context.d.lua:15 #1',
      { kind: 'string' },
    )
  }
  public GetEventSender(): EngineObject {
    return EngineObjectInstance.wrap(
      checkSdkReturn(
        this.native.GetEventSender(),
        'Context:GetEventSender .emmylua/Context.d.lua:8 #1',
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
  }
  public GetEventHandler(): EventHandler {
    return EventHandler.wrap(
      checkSdkReturn(
        this.native.GetEventHandler(),
        'Context:GetEventHandler .emmylua/Context.d.lua:11 #1',
        { kind: 'EventHandler', classes: ['EventHandler'] },
      ),
    )
  }
}
export function GetContext(): Context {
  return Context.wrap(
    checkSdkReturn(Raw.GetContext(), 'GetContext .emmylua/Context.d.lua:20 #1', {
      kind: 'Context',
      classes: ['Context'],
    }),
  )
}
export function GetEventSender(): EngineObject {
  return EngineObjectInstance.wrap(
    checkSdkReturn(Raw.GetEventSender(), 'GetEventSender .emmylua/Context.d.lua:23 #1', {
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
    }),
  )
}
export const context = Context.wrap(Raw.context)
export class ScriptEvents {
  private constructor() {}
  public static sender(): Option<EngineObject> {
    return Option.fromUndefined(Raw.eventSender satisfies Raw.EventSender).map((sender) =>
      EngineObjectInstance.wrap(sender),
    )
  }
  public static handler(): Option<EventHandler> {
    return Option.fromUndefined(Raw.eventHandler).map((handler) => EventHandler.wrap(handler))
  }
}
type ScriptCallback = (this: void, event: StringHash, data: VariantMap) => void
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */

export class ScriptInstance {
  private readonly native: Raw.LuaScriptObject
  private constructor(value: Raw.LuaScriptObject) {
    this.native = value
  }
  /** @internal */
  public static wrap(value: Raw.LuaScriptObject): ScriptInstance {
    return new ScriptInstance(value)
  }
  public get node(): Node {
    return NodeInstance.wrap(this.native.node)
  }
  public get instance(): LuaScriptInstance {
    return LuaScriptInstanceInstance.wrap(this.native.instance)
  }
  public GetNode(): Node {
    return NodeInstance.wrap(
      checkSdkReturn(
        this.native.GetNode(),
        'LuaScriptObject:GetNode .emmylua/LuaScriptObject.manual.d.lua:76 #1',
        { kind: 'Node', classes: ['Node', 'Scene'] },
      ),
    )
  }
  public field(key: string): Option<CloudValue> {
    return Option.fromUndefined(this.native[key]).map((value) => CloudValue.wrap(value))
  }
  public SubscribeToEvent(name: string, callback: ScriptCallback, sender?: Node): void {
    const receive = function (this: void, event: Raw.StringHash, data: Raw.VariantMap): void {
      callback(StringHashInstance.wrap(event), VariantMapInstance.wrap(data))
    }
    if (sender === undefined) this.native.SubscribeToEvent(name, receive)
    else this.native.SubscribeToEvent(sender.native, name, receive)
  }
  public UnsubscribeFromEvent(name: string, sender?: Node): void {
    if (sender === undefined) this.native.UnsubscribeFromEvent(name)
    else this.native.UnsubscribeFromEvent(sender.native, name)
  }
  public UnsubscribeFromEvents(sender: Node): void {
    this.native.UnsubscribeFromEvents(sender.native)
  }
  public UnsubscribeFromAllEvents(): void {
    this.native.UnsubscribeFromAllEvents()
  }
  public UnsubscribeFromAllEventsExcept(names: ReadonlyArray<string>): void {
    this.native.UnsubscribeFromAllEventsExcept(names)
  }
  public HasSubscribedToEvent(name: string, sender?: Node): boolean {
    if (sender === undefined)
      return checkSdkReturn(
        this.native.HasSubscribedToEvent(name),
        'LuaScriptObject:HasSubscribedToEvent .emmylua/LuaScriptObject.manual.d.lua:119 #1',
        { kind: 'boolean' },
      )
    return checkSdkReturn(
      this.native.HasSubscribedToEvent(sender.native, name),
      'LuaScriptObject:HasSubscribedToEvent .emmylua/LuaScriptObject.manual.d.lua:125 #1',
      { kind: 'boolean' },
    )
  }
}
export function ScriptObject(): ScriptInstance {
  return ScriptInstance.wrap(
    checkSdkReturn(
      Raw.ScriptObject(),
      'ScriptObject .emmylua/LuaScriptObject.manual.d.lua:137 #1',
      { kind: 'LuaScriptObject', classes: ['LuaScriptObject'] },
    ),
  )
}
export function CreateScriptObject(...args: [node: Node, type: string]): Option<ScriptInstance>
export function CreateScriptObject(
  ...args: [node: Node, file: string, type: string]
): Option<ScriptInstance>
export function CreateScriptObject(
  node: Node,
  ...args: [string] | [string, string]
): Option<ScriptInstance> {
  if (args.length === 1)
    return Option.fromUndefined(
      checkSdkReturn(
        node.native.CreateScriptObject(args[0]),
        'Node:CreateScriptObject .emmylua/Node.d.lua:452 #1',
        {
          kind: 'union',
          alternatives: [
            { kind: 'LuaScriptObject', classes: ['LuaScriptObject'] },
            { kind: 'nil' },
          ],
        },
      ),
    ).map((value) => ScriptInstance.wrap(value))
  return Option.fromUndefined(
    checkSdkReturn(
      node.native.CreateScriptObject(args[0], args[1]),
      'Node:CreateScriptObject .emmylua/Node.d.lua:457 #1',
      {
        kind: 'union',
        alternatives: [{ kind: 'LuaScriptObject', classes: ['LuaScriptObject'] }, { kind: 'nil' }],
      },
    ),
  ).map((value) => ScriptInstance.wrap(value))
}
export function GetScriptObject(node: Node, type?: string): Option<ScriptInstance> {
  if (type === undefined)
    return Option.fromUndefined(
      checkSdkReturn(
        node.native.GetScriptObject(),
        'Node:GetScriptObject .emmylua/Node.d.lua:460 #1',
        {
          kind: 'union',
          alternatives: [
            { kind: 'LuaScriptObject', classes: ['LuaScriptObject'] },
            { kind: 'nil' },
          ],
        },
      ),
    ).map((value) => ScriptInstance.wrap(value))
  return Option.fromUndefined(
    checkSdkReturn(
      node.native.GetScriptObject(type),
      'Node:GetScriptObject .emmylua/Node.d.lua:464 #1',
      {
        kind: 'union',
        alternatives: [{ kind: 'LuaScriptObject', classes: ['LuaScriptObject'] }, { kind: 'nil' }],
      },
    ),
  ).map((value) => ScriptInstance.wrap(value))
}
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */

export class ScriptLifecycle {
  private constructor() {}
  public static Start(callback: (this: void) => void): void {
    Raw.LuaScriptObject.Start = callback
  }
  public static Stop(callback: (this: void) => void): void {
    Raw.LuaScriptObject.Stop = callback
  }
  public static DelayedStart(callback: (this: void) => void): void {
    Raw.LuaScriptObject.DelayedStart = callback
  }
  public static Update(callback: (this: void, timeStep: number) => void): void {
    Raw.LuaScriptObject.Update = callback
  }
  public static PostUpdate(callback: (this: void, timeStep: number) => void): void {
    Raw.LuaScriptObject.PostUpdate = callback
  }
  public static FixedUpdate(callback: (this: void, timeStep: number) => void): void {
    Raw.LuaScriptObject.FixedUpdate = callback
  }
  public static FixedPostUpdate(callback: (this: void, timeStep: number) => void): void {
    Raw.LuaScriptObject.FixedPostUpdate = callback
  }
  public static Load(callback: (this: void, source: Deserializer) => void): void {
    Raw.LuaScriptObject.Load = (source) => {
      callback(DeserializerInstance.wrap(source))
    }
  }
  public static Save(callback: (this: void, target: Serializer) => void): void {
    Raw.LuaScriptObject.Save = (target) => {
      callback(SerializerInstance.wrap(target))
    }
  }
  public static ReadNetworkUpdate(callback: (this: void, source: Deserializer) => void): void {
    Raw.LuaScriptObject.ReadNetworkUpdate = (source) => {
      callback(DeserializerInstance.wrap(source))
    }
  }
  public static WriteNetworkUpdate(callback: (this: void, target: Serializer) => void): void {
    Raw.LuaScriptObject.WriteNetworkUpdate = (target) => {
      callback(SerializerInstance.wrap(target))
    }
  }
  public static ApplyAttributes(callback: (this: void) => void): void {
    Raw.LuaScriptObject.ApplyAttributes = callback
  }
  public static TransformChanged(callback: (this: void) => void): void {
    Raw.LuaScriptObject.TransformChanged = callback
  }
}
export interface ArchiveSaveResult {
  readonly saved: boolean
  readonly error: Option<string>
}
export interface ArchiveLoadResult {
  readonly scene: Option<Scene>
  readonly data: CloudValue
}
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */

export class SceneArchive {
  private constructor() {}
  public static Save(...args: [scene: Scene, destination: File]): ArchiveSaveResult
  public static Save(...args: [scene: Scene, destination: VectorBuffer]): ArchiveSaveResult
  public static Save(scene: Scene, destination: File | VectorBuffer): ArchiveSaveResult {
    const [saved, error] = Raw.sceneArchive.Save(scene.native, destination.native)
    return {
      saved: checkSdkReturn(saved, 'SceneArchive:Save .emmylua/SceneArchive.d.lua:13 #1', {
        kind: 'boolean',
      }),
      error: Option.fromUndefined(
        checkSdkReturn(error, 'SceneArchive:Save .emmylua/SceneArchive.d.lua:14 #2', {
          kind: 'union',
          alternatives: [{ kind: 'string' }, { kind: 'nil' }],
        }),
      ),
    }
  }
  public static Load(...args: [source: File]): ArchiveLoadResult
  public static Load(...args: [source: VectorBuffer]): ArchiveLoadResult
  public static Load(source: File | VectorBuffer): ArchiveLoadResult {
    const [scene, data] = Raw.sceneArchive.Load(source.native)
    return {
      scene: Option.fromUndefined(
        checkSdkReturn(scene, 'SceneArchive:Load .emmylua/SceneArchive.d.lua:20 #1', {
          kind: 'union',
          alternatives: [{ kind: 'Scene', classes: ['Scene'] }, { kind: 'nil' }],
        }),
      ).map((value) => SceneInstance.wrap(value)),
      data: CloudValue.wrap(
        checkSdkReturn(data, 'SceneArchive:Load .emmylua/SceneArchive.d.lua:21 #2', {
          kind: 'any',
        }),
      ),
    }
  }
}
export const sceneArchive = SceneArchive
