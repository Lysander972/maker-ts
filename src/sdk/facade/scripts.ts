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
 * Internal event handler class (not directly used in Lua scripting)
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
  /** 判断两者是否引用同一引擎对象。 */
  public equals(other: EventHandler): boolean {
    return this.handle === other.handle
  }
}
/** 查询当前引擎上下文和事件发送者。 */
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
  /** 返回引擎注册的类型名称。 */
  public GetTypeName(name: string): string {
    return checkSdkReturn(
      this.native.GetTypeName(name),
      'Context:GetTypeName .emmylua/Context.d.lua:15 #1',
      { kind: 'string' },
    )
  }
  /** 读取当前事件的发送者。 */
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
  /** 读取当前事件的处理器。 */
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
/** 返回当前的引擎上下文。 */
export function GetContext(): Context {
  return Context.wrap(
    checkSdkReturn(Raw.GetContext(), 'GetContext .emmylua/Context.d.lua:20 #1', {
      kind: 'Context',
      classes: ['Context'],
    }),
  )
}
/** 返回当前事件的发送对象。 */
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
/** 查询当前引擎上下文和事件发送者。 */
export const context = Context.wrap(Raw.context)
/** 读取正在处理的脚本事件的发送者和处理器。 */
export class ScriptEvents {
  private constructor() {}
  /** 读取当前脚本事件的发送者。 */
  public static sender(): Option<EngineObject> {
    return Option.fromUndefined(Raw.eventSender satisfies Raw.EventSender).map((sender) =>
      EngineObjectInstance.wrap(sender),
    )
  }
  /** 读取当前脚本事件的处理器。 */
  public static handler(): Option<EventHandler> {
    return Option.fromUndefined(Raw.eventHandler).map((handler) => EventHandler.wrap(handler))
  }
}
/** 接收脚本事件的名称哈希和参数表。 */
type ScriptCallback = (this: void, event: StringHash, data: VariantMap) => void
/**
 * 附着到节点的脚本对象，支持访问自定义字段和订阅事件。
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
  /** The scene node this script is attached to */
  public get node(): Node {
    return NodeInstance.wrap(this.native.node)
  }
  /** The LuaScriptInstance component */
  public get instance(): LuaScriptInstance {
    return LuaScriptInstanceInstance.wrap(this.native.instance)
  }
  /** Get the scene node this script is attached to */
  public GetNode(): Node {
    return NodeInstance.wrap(
      checkSdkReturn(
        this.native.GetNode(),
        'LuaScriptObject:GetNode .emmylua/LuaScriptObject.manual.d.lua:76 #1',
        { kind: 'Node', classes: ['Node', 'Scene'] },
      ),
    )
  }
  /** 按名称查找脚本对象的自定义字段，缺失时返回空 Option。 */
  public field(key: string): Option<CloudValue> {
    return Option.fromUndefined(this.native[key]).map((value) => CloudValue.wrap(value))
  }
  /** 按事件名注册脚本回调，回调接收名称哈希和参数表。可用 sender 限定来源。 */
  public SubscribeToEvent(name: string, callback: ScriptCallback, sender?: Node): void {
    const receive = function (this: void, event: Raw.StringHash, data: Raw.VariantMap): void {
      callback(StringHashInstance.wrap(event), VariantMapInstance.wrap(data))
    }
    if (sender === undefined) this.native.SubscribeToEvent(name, receive)
    else this.native.SubscribeToEvent(sender.native, name, receive)
  }
  /** 取消指定事件的订阅，可按发送者限定范围。 */
  public UnsubscribeFromEvent(name: string, sender?: Node): void {
    if (sender === undefined) this.native.UnsubscribeFromEvent(name)
    else this.native.UnsubscribeFromEvent(sender.native, name)
  }
  /**
   * Unsubscribe from all events from a sender
   * @param sender - Event sender
   */
  public UnsubscribeFromEvents(sender: Node): void {
    this.native.UnsubscribeFromEvents(sender.native)
  }
  /** Unsubscribe from all events */
  public UnsubscribeFromAllEvents(): void {
    this.native.UnsubscribeFromAllEvents()
  }
  /** Unsubscribe from all events except specified ones */
  public UnsubscribeFromAllEventsExcept(names: ReadonlyArray<string>): void {
    this.native.UnsubscribeFromAllEventsExcept(names)
  }
  /** 检查是否已订阅指定事件，可按发送者限定范围。 */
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
/**
 * Create a new script object class that inherits from LuaScriptObject
 * Usage:
 *   MyClass = ScriptObject()
 *   function MyClass:Start() ... end
 *   function MyClass:Update(timeStep) ... end
 * @returns A new script object class
 */
export function ScriptObject(): ScriptInstance {
  return ScriptInstance.wrap(
    checkSdkReturn(
      Raw.ScriptObject(),
      'ScriptObject .emmylua/LuaScriptObject.manual.d.lua:137 #1',
      { kind: 'LuaScriptObject', classes: ['LuaScriptObject'] },
    ),
  )
}
/** 在节点上创建脚本对象。创建失败时返回空 Option。 */
export function CreateScriptObject(...args: [node: Node, type: string]): Option<ScriptInstance>
/** 在节点上创建脚本对象。创建失败时返回空 Option。 */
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
/** 查找挂载在节点上的脚本对象，未找到时返回空 Option。 */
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
 * 向脚本对象注册创建、更新、序列化和销毁阶段的回调。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */

export class ScriptLifecycle {
  private constructor() {}
  /** Called when the script object is created */
  public static Start(callback: (this: void) => void): void {
    Raw.LuaScriptObject.Start = callback
  }
  /** Called when the script object is destroyed */
  public static Stop(callback: (this: void) => void): void {
    Raw.LuaScriptObject.Stop = callback
  }
  /** Called before the first Update (only once) */
  public static DelayedStart(callback: (this: void) => void): void {
    Raw.LuaScriptObject.DelayedStart = callback
  }
  /** Called every frame during scene update */
  public static Update(callback: (this: void, timeStep: number) => void): void {
    Raw.LuaScriptObject.Update = callback
  }
  /** Called every frame after scene update */
  public static PostUpdate(callback: (this: void, timeStep: number) => void): void {
    Raw.LuaScriptObject.PostUpdate = callback
  }
  /** Called at fixed physics update intervals */
  public static FixedUpdate(callback: (this: void, timeStep: number) => void): void {
    Raw.LuaScriptObject.FixedUpdate = callback
  }
  /** Called after physics update */
  public static FixedPostUpdate(callback: (this: void, timeStep: number) => void): void {
    Raw.LuaScriptObject.FixedPostUpdate = callback
  }
  /** Called when loading from file/network */
  public static Load(callback: (this: void, source: Deserializer) => void): void {
    Raw.LuaScriptObject.Load = (source) => {
      callback(DeserializerInstance.wrap(source))
    }
  }
  /** Called when saving to file/network */
  public static Save(callback: (this: void, target: Serializer) => void): void {
    Raw.LuaScriptObject.Save = (target) => {
      callback(SerializerInstance.wrap(target))
    }
  }
  /** Called when receiving network update */
  public static ReadNetworkUpdate(callback: (this: void, source: Deserializer) => void): void {
    Raw.LuaScriptObject.ReadNetworkUpdate = (source) => {
      callback(DeserializerInstance.wrap(source))
    }
  }
  /** Called when sending network update */
  public static WriteNetworkUpdate(callback: (this: void, target: Serializer) => void): void {
    Raw.LuaScriptObject.WriteNetworkUpdate = (target) => {
      callback(SerializerInstance.wrap(target))
    }
  }
  /** Called after attributes are applied */
  public static ApplyAttributes(callback: (this: void) => void): void {
    Raw.LuaScriptObject.ApplyAttributes = callback
  }
  /** Called when the node's transform changes */
  public static TransformChanged(callback: (this: void) => void): void {
    Raw.LuaScriptObject.TransformChanged = callback
  }
}
/** 本地场景保存结果，失败时可读取 error。 */
export interface ArchiveSaveResult {
  /** 归档是否已成功写入。 */
  readonly saved: boolean
  /** 失败时的错误信息。 */
  readonly error: Option<string>
}
/** 本地场景归档的读取结果，包含场景与附加数据。 */
export interface ArchiveLoadResult {
  /** 所属场景。 */
  readonly scene: Option<Scene>
  /** 随场景保存的附加数据。 */
  readonly data: CloudValue
}
/**
 * 在场景与文件或内存缓冲区之间保存和加载归档。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */

export class SceneArchive {
  private constructor() {}
  /**
   * 将场景归档写入目标，并返回写入结果及可选错误。
   * @returns success、error
   */
  public static Save(...args: [scene: Scene, destination: File]): ArchiveSaveResult
  /**
   * 将场景归档写入目标，并返回写入结果及可选错误。
   * @returns success、error
   */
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
  /**
   * 从归档读取场景和附加数据，读取失败时 scene 为空。
   * @returns scene、dataOrError
   */
  public static Load(...args: [source: File]): ArchiveLoadResult
  /**
   * 从归档读取场景和附加数据，读取失败时 scene 为空。
   * @returns scene、dataOrError
   */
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
/** 在文件或内存缓冲区中读写场景归档。 */
export const sceneArchive = SceneArchive
