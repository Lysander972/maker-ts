import * as ApiMath from './math.js'
import * as ApiResources from './resources.js'
import * as ApiScene from './scene.js'
import * as ApiRendering from './rendering.js'
import * as ApiEvents from './events.js'
import * as ApiPointers from './pointers.js'
import * as ApiScripts from './scripts.js'
import * as ApiValues from './values.js'
import * as ApiServices from './services.js'
import * as Raw from 'maker/internal'
import { checkSdkReturn } from './checkSdkReturn.js'

/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */

export class JsonCodec {
  private constructor() {}
  public static encode(value: ApiServices.CloudValue): string {
    return checkSdkReturn(
      Raw.cjson.encode(value.native),
      'cjson.encode .emmylua/__manual_types.d.lua:279 #1',
      { kind: 'string' },
    )
  }
  public static decode(text: string): ApiServices.CloudValue {
    return ApiServices.CloudValue.wrap(
      checkSdkReturn(Raw.cjson.decode(text), 'cjson.decode .emmylua/__manual_types.d.lua:286 #1', {
        kind: 'any',
      }),
    )
  }
  public static nullValue(): ApiServices.CloudValue {
    const [result] = Raw.cjson.null()
    return ApiServices.CloudValue.wrap(
      checkSdkReturn<unknown>(result, 'cjson.null .emmylua/__manual_types.d.lua:290 #1', {
        kind: 'nil',
      }),
    )
  }
  public static get moduleName(): string {
    return Raw.cjson._NAME
  }
  public static get version(): string {
    return Raw.cjson._VERSION
  }
}
export class NativeType {
  private constructor() {}
  public static typeName(value: ApiServices.CloudValue): string {
    return checkSdkReturn(
      Raw.tolua.type(value.native),
      'tolua.type .emmylua/__manual_types.d.lua:75 #1',
      { kind: 'string' },
    )
  }
  public static cast(value: ApiServices.CloudValue, typeName: string): ApiServices.CloudValue {
    return ApiServices.CloudValue.wrap(
      checkSdkReturn(
        Raw.tolua.cast(value.native, typeName),
        'tolua.cast .emmylua/__manual_types.d.lua:70 #1',
        { kind: 'any' },
      ),
    )
  }
}
export class Coroutine {
  private constructor() {}
  public static start(callback: (this: void) => void): [boolean, ApiServices.CloudValue] {
    const [ok, result] = Raw.coroutine.start(() => {
      callback()
    })
    return [
      checkSdkReturn(ok, 'coroutine.start .emmylua/__manual_types.d.lua:93 #1', {
        kind: 'boolean',
      }),
      ApiServices.CloudValue.wrap(
        checkSdkReturn(result, 'coroutine.start .emmylua/__manual_types.d.lua:93 #2', {
          kind: 'any',
        }),
      ),
    ]
  }
  public static sleep(time: number): ApiServices.CloudValue {
    return ApiServices.CloudValue.wrap(
      checkSdkReturn(
        Raw.coroutine.sleep(time),
        'coroutine.sleep .emmylua/__manual_types.d.lua:98 #1',
        { kind: 'any' },
      ),
    )
  }
  public static update(step: number): void {
    Raw.coroutine.update(step)
  }
  public static waitEvent(event: string): ApiServices.CloudValue {
    return ApiServices.CloudValue.wrap(
      checkSdkReturn(
        Raw.coroutine.waitevent(event),
        'coroutine.waitevent .emmylua/__manual_types.d.lua:107 #1',
        { kind: 'any' },
      ),
    )
  }
  public static sendEvent(event: string): void {
    Raw.coroutine.sendevent(event)
  }
}

export function FileGetHandle(receiver: ApiResources.FileInstance): ApiServices.CloudValue {
  return ApiServices.CloudValue.wrap(
    checkSdkReturn(receiver.native.GetHandle(), 'File:GetHandle .emmylua/File.d.lua:67 #1', {
      kind: 'any',
    }),
  )
}

export function readTexture2DRenderSurface(
  receiver: ApiResources.Texture2DInstance,
): ApiRendering.RenderSurfaceInstance {
  return ApiRendering.RenderSurfaceInstance.wrap(receiver.native.renderSurface)
}

export function Texture2DGetRenderSurface(
  receiver: ApiResources.Texture2DInstance,
): ApiRendering.RenderSurfaceInstance {
  return ApiRendering.RenderSurfaceInstance.wrap(
    checkSdkReturn(
      receiver.native.GetRenderSurface(),
      'Texture2D:GetRenderSurface .emmylua/Texture2D.d.lua:41 #1',
      { kind: 'RenderSurface', classes: ['RenderSurface'] },
    ),
  )
}

export function readAudioListener(
  receiver: ApiResources.AudioInstance,
): ApiScene.SoundListenerInstance {
  return ApiScene.SoundListenerInstance.wrap(receiver.native.listener)
}

export function AudioSetListener(
  receiver: ApiResources.AudioInstance,
  listener: ApiScene.SoundListenerInstance,
): void {
  const [result] = receiver.native.SetListener(listener.native)
  checkSdkReturn(result, 'Audio:SetListener .emmylua/Audio.d.lua:55 #1', { kind: 'nil' })
}

export function AudioGetListener(
  receiver: ApiResources.AudioInstance,
): ApiScene.SoundListenerInstance {
  return ApiScene.SoundListenerInstance.wrap(
    checkSdkReturn(receiver.native.GetListener(), 'Audio:GetListener .emmylua/Audio.d.lua:161 #1', {
      kind: 'SoundListener',
      classes: ['SoundListener'],
    }),
  )
}

export function AudioGetSoundSources(
  receiver: ApiResources.AudioInstance,
): ReadonlyArray<ApiScene.SoundSourceInstance> {
  return checkSdkReturn(
    receiver.native.GetSoundSources(),
    'Audio:GetSoundSources .emmylua/Audio.d.lua:165 #1',
    { kind: 'array', element: { kind: 'SoundSource', classes: ['SoundSource', 'SoundSource3D'] } },
  ).map((value) => ApiScene.SoundSourceInstance.wrap(value))
}

export function readMaterialScene(receiver: ApiResources.MaterialInstance): ApiScene.SceneInstance {
  return ApiScene.SceneInstance.wrap(receiver.native.scene)
}

export function MaterialSetScene(
  receiver: ApiResources.MaterialInstance,
  scene: ApiScene.SceneInstance,
): void {
  const [result] = receiver.native.SetScene(scene.native)
  checkSdkReturn(result, 'Material:SetScene .emmylua/Material.d.lua:166 #1', { kind: 'nil' })
}

export function MaterialGetScene(receiver: ApiResources.MaterialInstance): ApiScene.SceneInstance {
  return ApiScene.SceneInstance.wrap(
    checkSdkReturn(receiver.native.GetScene(), 'Material:GetScene .emmylua/Material.d.lua:273 #1', {
      kind: 'Scene',
      classes: ['Scene'],
    }),
  )
}

export function ModelGetMorph(
  receiver: ApiResources.ModelInstance,
  name: string,
): ApiValues.ModelMorphValue {
  return ApiValues.ModelMorphValue.wrap(
    checkSdkReturn(receiver.native.GetMorph(name), 'Model:GetMorph .emmylua/Model.d.lua:87 #1', {
      kind: 'ModelMorph',
      classes: ['ModelMorph'],
      fields: {
        name: { kind: 'string' },
        nameHash: {
          kind: 'union',
          alternatives: [{ kind: 'StringHash', classes: ['StringHash'] }, { kind: 'string' }],
        },
      },
    }),
  )
}

export function ModelGetMorphByHash(
  receiver: ApiResources.ModelInstance,
  nameHash: ApiMath.StringHashInstance,
): ApiValues.ModelMorphValue {
  return ApiValues.ModelMorphValue.wrap(
    checkSdkReturn(
      receiver.native.GetMorph(nameHash.native),
      'Model:GetMorph .emmylua/Model.d.lua:92 #1',
      {
        kind: 'ModelMorph',
        classes: ['ModelMorph'],
        fields: {
          name: { kind: 'string' },
          nameHash: {
            kind: 'union',
            alternatives: [{ kind: 'StringHash', classes: ['StringHash'] }, { kind: 'string' }],
          },
        },
      },
    ),
  )
}

export function ModelGetMorphAt(
  receiver: ApiResources.ModelInstance,
  index: number,
): ApiValues.ModelMorphValue {
  return ApiValues.ModelMorphValue.wrap(
    checkSdkReturn(receiver.native.GetMorph(index), 'Model:GetMorph .emmylua/Model.d.lua:97 #1', {
      kind: 'ModelMorph',
      classes: ['ModelMorph'],
      fields: {
        name: { kind: 'string' },
        nameHash: {
          kind: 'union',
          alternatives: [{ kind: 'StringHash', classes: ['StringHash'] }, { kind: 'string' }],
        },
      },
    }),
  )
}

export function TextureCubeGetRenderSurface(
  receiver: ApiResources.TextureCubeInstance,
  face: number,
): ApiRendering.RenderSurfaceInstance {
  return ApiRendering.RenderSurfaceInstance.wrap(
    checkSdkReturn(
      receiver.native.GetRenderSurface(face),
      'TextureCube:GetRenderSurface .emmylua/TextureCube.d.lua:30 #1',
      { kind: 'RenderSurface', classes: ['RenderSurface'] },
    ),
  )
}

export function readJSONValueEmptyArray(
  receiver: ApiResources.JSONValueInstance,
): ApiValues.JSONArrayValue {
  return ApiValues.JSONArrayValue.wrap(receiver.native.emptyArray)
}

export function readJSONValueEmptyObject(
  receiver: ApiResources.JSONValueInstance,
): ApiValues.JSONObjectValue {
  return ApiValues.JSONObjectValue.wrap(receiver.native.emptyObject)
}

export function JSONValueSetArray(
  receiver: ApiResources.JSONValueInstance,
  value: ApiValues.JSONArrayValue,
): void {
  const [result] = receiver.native.SetArray(value.native)
  checkSdkReturn(result, 'JSONValue:SetArray .emmylua/JSONValue.d.lua:99 #1', { kind: 'nil' })
}

export function JSONValueSetObject(
  receiver: ApiResources.JSONValueInstance,
  value: ApiValues.JSONObjectValue,
): void {
  const [result] = receiver.native.SetObject(value.native)
  checkSdkReturn(result, 'JSONValue:SetObject .emmylua/JSONValue.d.lua:103 #1', { kind: 'nil' })
}

export function JSONValueGetArray(
  receiver: ApiResources.JSONValueInstance,
): ApiValues.JSONArrayValue {
  return ApiValues.JSONArrayValue.wrap(
    checkSdkReturn(
      receiver.native.GetArray(),
      'JSONValue:GetArray .emmylua/JSONValue.d.lua:162 #1',
      { kind: 'JSONArray', classes: ['JSONArray'] },
    ),
  )
}

export function JSONValueGetObject(
  receiver: ApiResources.JSONValueInstance,
): ApiValues.JSONObjectValue {
  return ApiValues.JSONObjectValue.wrap(
    checkSdkReturn(
      receiver.native.GetObject(),
      'JSONValue:GetObject .emmylua/JSONValue.d.lua:165 #1',
      { kind: 'JSONObject', classes: ['JSONObject'] },
    ),
  )
}

export function VectorBufferGetData(
  receiver: ApiResources.VectorBufferInstance,
): ApiServices.CloudValue {
  return ApiServices.CloudValue.wrap(
    checkSdkReturn(
      receiver.native.GetData(),
      'VectorBuffer:GetData .emmylua/VectorBuffer.d.lua:32 #1',
      { kind: 'any' },
    ),
  )
}

export function VectorBufferGetModifiableData(
  receiver: ApiResources.VectorBufferInstance,
): ApiServices.CloudValue {
  return ApiServices.CloudValue.wrap(
    checkSdkReturn(
      receiver.native.GetModifiableData(),
      'VectorBuffer:GetModifiableData .emmylua/VectorBuffer.d.lua:35 #1',
      { kind: 'any' },
    ),
  )
}

export function readTexture2DArrayRenderSurface(
  receiver: ApiResources.Texture2DArrayInstance,
): ApiRendering.RenderSurfaceInstance {
  return ApiRendering.RenderSurfaceInstance.wrap(receiver.native.renderSurface)
}

export function Texture2DArrayGetRenderSurface(
  receiver: ApiResources.Texture2DArrayInstance,
  ...options: [layer?: number]
): ApiRendering.RenderSurfaceInstance {
  return ApiRendering.RenderSurfaceInstance.wrap(
    checkSdkReturn(
      receiver.native.GetRenderSurface(...options),
      'Texture2DArray:GetRenderSurface .emmylua/Texture2DArray.d.lua:41 #1',
      { kind: 'RenderSurface', classes: ['RenderSurface'] },
    ),
  )
}

export function readAnimationTrackKeyFrames(
  receiver: ApiResources.AnimationTrackInstance,
): ReadonlyArray<ApiValues.AnimationKeyFrameValue> {
  return receiver.native.keyFrames.map((value) => ApiValues.AnimationKeyFrameValue.wrap(value))
}

export function AnimationTrackSetKeyFrame(
  receiver: ApiResources.AnimationTrackInstance,
  index: number,
  keyFrame: ApiValues.AnimationKeyFrameValue,
): void {
  const [result] = receiver.native.SetKeyFrame(index, keyFrame.native)
  checkSdkReturn(result, 'AnimationTrack:SetKeyFrame .emmylua/Animation.d.lua:23 #1', {
    kind: 'nil',
  })
}

export function AnimationTrackAddKeyFrame(
  receiver: ApiResources.AnimationTrackInstance,
  keyFrame: ApiValues.AnimationKeyFrameValue,
): void {
  const [result] = receiver.native.AddKeyFrame(keyFrame.native)
  checkSdkReturn(result, 'AnimationTrack:AddKeyFrame .emmylua/Animation.d.lua:27 #1', {
    kind: 'nil',
  })
}

export function AnimationTrackInsertKeyFrame(
  receiver: ApiResources.AnimationTrackInstance,
  index: number,
  keyFrame: ApiValues.AnimationKeyFrameValue,
): void {
  const [result] = receiver.native.InsertKeyFrame(index, keyFrame.native)
  checkSdkReturn(result, 'AnimationTrack:InsertKeyFrame .emmylua/Animation.d.lua:32 #1', {
    kind: 'nil',
  })
}

export function AnimationTrackGetKeyFrame(
  receiver: ApiResources.AnimationTrackInstance,
  index: number,
): ApiValues.AnimationKeyFrameValue {
  return ApiValues.AnimationKeyFrameValue.wrap(
    checkSdkReturn(
      receiver.native.GetKeyFrame(index),
      'AnimationTrack:GetKeyFrame .emmylua/Animation.d.lua:43 #1',
      {
        kind: 'AnimationKeyFrame',
        classes: ['AnimationKeyFrame'],
        fields: {
          time: { kind: 'number' },
          position: { kind: 'Vector3', classes: ['Vector3'] },
          rotation: { kind: 'Quaternion', classes: ['Quaternion'] },
          scale: { kind: 'Vector3', classes: ['Vector3'] },
        },
      },
    ),
  )
}

export function VariantGet(
  receiver: ApiResources.VariantInstance,
  ...options: [typeValue?: string]
): ApiServices.CloudValue {
  return ApiServices.CloudValue.wrap(
    checkSdkReturn(receiver.native.Get(...options), 'Variant:Get .emmylua/Variant.d.lua:165 #1', {
      kind: 'any',
    }),
  )
}

export function VariantGetVoidPtr(
  receiver: ApiResources.VariantInstance,
  typeValue: string,
): ApiServices.CloudValue {
  return ApiServices.CloudValue.wrap(
    checkSdkReturn(
      receiver.native.GetVoidPtr(typeValue),
      'Variant:GetVoidPtr .emmylua/Variant.d.lua:217 #1',
      { kind: 'any' },
    ),
  )
}

export function VariantGetPtr(
  receiver: ApiResources.VariantInstance,
): ApiPointers.RefCountedInstance {
  return ApiPointers.RefCountedInstance.wrap(
    checkSdkReturn(receiver.native.GetPtr(), 'Variant:GetPtr .emmylua/Variant.manual.d.lua:89 #1', {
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
    }),
  )
}

export function WaterViewStateGetBody(
  receiver: ApiResources.WaterViewStateInstance,
): ApiScene.WaterBodyInstance {
  return ApiScene.WaterBodyInstance.wrap(
    checkSdkReturn(
      receiver.native.GetBody(),
      'WaterViewState:GetBody .emmylua/WaterViewState.d.lua:39 #1',
      { kind: 'WaterBody', classes: ['WaterBody'] },
    ),
  )
}

export function PackageFileGetEntry(
  receiver: ApiResources.PackageFileInstance,
  fileName: string,
): ApiValues.PackageEntryValue {
  return ApiValues.PackageEntryValue.wrap(
    checkSdkReturn(
      receiver.native.GetEntry(fileName),
      'PackageFile:GetEntry .emmylua/PackageFile.d.lua:50 #1',
      {
        kind: 'PackageEntry',
        classes: ['PackageEntry'],
        fields: {
          offset: { kind: 'integer' },
          size: { kind: 'integer' },
          checksum: { kind: 'integer' },
        },
      },
    ),
  )
}

export function readBoneNode(receiver: ApiResources.BoneInstance): ApiScene.NodeInstance {
  return ApiScene.NodeInstance.wrap(receiver.native.node)
}

export function readNodeOwner(receiver: ApiScene.NodeInstance): ApiServices.ConnectionInstance {
  return ApiServices.ConnectionInstance.wrap(receiver.native.owner)
}

export function NodeSetOwner(
  receiver: ApiScene.NodeInstance,
  owner: ApiServices.ConnectionInstance,
): void {
  const [result] = receiver.native.SetOwner(owner.native)
  checkSdkReturn(result, 'Node:SetOwner .emmylua/Node.d.lua:336 #1', { kind: 'nil' })
}

export function NodeGetOwner(receiver: ApiScene.NodeInstance): ApiServices.ConnectionInstance {
  return ApiServices.ConnectionInstance.wrap(
    checkSdkReturn(receiver.native.GetOwner(), 'Node:GetOwner .emmylua/Node.d.lua:495 #1', {
      kind: 'Connection',
      classes: ['Connection'],
    }),
  )
}

export function NodeLoad(
  receiver: ApiScene.NodeInstance,
  source: ApiResources.DeserializerInstance,
  resolver: ApiValues.SceneResolverValue,
  ...options: [loadChildren?: boolean, rewriteIDs?: boolean, mode?: number]
): boolean {
  return checkSdkReturn(
    receiver.native.Load(source.native, resolver.native, ...options),
    'Node:Load .emmylua/Node.d.lua:669 #1',
    { kind: 'boolean' },
  )
}

export function NodeLoadXMLWithResolver(
  receiver: ApiScene.NodeInstance,
  source: ApiResources.XMLElementInstance,
  resolver: ApiValues.SceneResolverValue,
  ...options: [loadChildren?: boolean, rewriteIDs?: boolean, mode?: number]
): boolean {
  return checkSdkReturn(
    receiver.native.LoadXML(source.native, resolver.native, ...options),
    'Node:LoadXML .emmylua/Node.d.lua:649 #1',
    { kind: 'boolean' },
  )
}

export function NodeLoadJSONWithResolver(
  receiver: ApiScene.NodeInstance,
  source: ApiResources.JSONValueInstance,
  resolver: ApiValues.SceneResolverValue,
  ...options: [loadChildren?: boolean, rewriteIDs?: boolean, mode?: number]
): boolean {
  return checkSdkReturn(
    receiver.native.LoadJSON(source.native, resolver.native, ...options),
    'Node:LoadJSON .emmylua/Node.d.lua:661 #1',
    { kind: 'boolean' },
  )
}

export function SceneCleanupConnection(
  receiver: ApiScene.SceneInstance,
  connection: ApiServices.ConnectionInstance,
): void {
  const [result] = receiver.native.CleanupConnection(connection.native)
  checkSdkReturn(result, 'Scene:CleanupConnection .emmylua/Scene.d.lua:294 #1', { kind: 'nil' })
}

export function readAnimationStateMachineParameterContext(
  receiver: ApiScene.AnimationStateMachineInstance,
): ApiPointers.ParameterContextInstance {
  return ApiPointers.ParameterContextInstance.wrap(receiver.native.parameterContext)
}

export function AnimationStateMachineGetParameterContext(
  receiver: ApiScene.AnimationStateMachineInstance,
): ApiPointers.ParameterContextInstance {
  return ApiPointers.ParameterContextInstance.wrap(
    checkSdkReturn(
      receiver.native.GetParameterContext(),
      'AnimationStateMachine:GetParameterContext .emmylua/AnimationStateMachine.d.lua:124 #1',
      { kind: 'ParameterContext', classes: ['ParameterContext'] },
    ),
  )
}

export function AnimationStateMachineSetParameterContext(
  receiver: ApiScene.AnimationStateMachineInstance,
  context: ApiPointers.ParameterContextInstance,
): void {
  const [result] = receiver.native.SetParameterContext(context.native)
  checkSdkReturn(
    result,
    'AnimationStateMachine:SetParameterContext .emmylua/AnimationStateMachine.d.lua:128 #1',
    { kind: 'nil' },
  )
}

export function BillboardSetGetBillboard(
  receiver: ApiScene.BillboardSetInstance,
  index: number,
): ApiValues.BillboardValue {
  return ApiValues.BillboardValue.wrap(
    checkSdkReturn(
      receiver.native.GetBillboard(index),
      'BillboardSet:GetBillboard .emmylua/BillboardSet.d.lua:74 #1',
      {
        kind: 'Billboard',
        classes: ['Billboard'],
        fields: {
          position: { kind: 'Vector3', classes: ['Vector3'] },
          size: { kind: 'Vector2', classes: ['Vector2'] },
          uv: { kind: 'Rect', classes: ['Rect'] },
          color: { kind: 'Color', classes: ['Color'] },
          rotation: { kind: 'number' },
          anchor: { kind: 'Vector2', classes: ['Vector2'] },
          enabled: { kind: 'boolean' },
        },
      },
    ),
  )
}

export function readCharacterComponentControls(
  receiver: ApiScene.CharacterComponentInstance,
): ApiServices.ControlsInstance {
  return ApiServices.ControlsInstance.wrap(receiver.native.controls)
}

export function CrowdManagerSetObstacleAvoidanceParams(
  receiver: ApiScene.CrowdManagerInstance,
  obstacleAvoidanceType: number,
  params: ApiValues.CrowdObstacleAvoidanceParamsValue,
): void {
  const [result] = receiver.native.SetObstacleAvoidanceParams(obstacleAvoidanceType, params.native)
  checkSdkReturn(
    result,
    'CrowdManager:SetObstacleAvoidanceParams .emmylua/CrowdManager.d.lua:59 #1',
    { kind: 'nil' },
  )
}

export function CrowdManagerGetObstacleAvoidanceParams(
  receiver: ApiScene.CrowdManagerInstance,
  obstacleAvoidanceType: number,
): ApiValues.CrowdObstacleAvoidanceParamsValue {
  return ApiValues.CrowdObstacleAvoidanceParamsValue.wrap(
    checkSdkReturn(
      receiver.native.GetObstacleAvoidanceParams(obstacleAvoidanceType),
      'CrowdManager:GetObstacleAvoidanceParams .emmylua/CrowdManager.d.lua:143 #1',
      {
        kind: 'CrowdObstacleAvoidanceParams',
        classes: ['CrowdObstacleAvoidanceParams'],
        fields: {
          velBias: { kind: 'number' },
          weightDesVel: { kind: 'number' },
          weightCurVel: { kind: 'number' },
          weightSide: { kind: 'number' },
          weightToi: { kind: 'number' },
          horizTime: { kind: 'number' },
          gridSize: { kind: 'integer' },
          adaptiveDivs: { kind: 'integer' },
          adaptiveRings: { kind: 'integer' },
          adaptiveDepth: { kind: 'integer' },
        },
      },
    ),
  )
}

export function CustomGeometryGetVertex(
  receiver: ApiScene.CustomGeometryInstance,
  geometryIndex: number,
  vertexNum: number,
): ApiValues.CustomGeometryVertexValue {
  return ApiValues.CustomGeometryVertexValue.wrap(
    checkSdkReturn(
      receiver.native.GetVertex(geometryIndex, vertexNum),
      'CustomGeometry:GetVertex .emmylua/CustomGeometry.d.lua:110 #1',
      {
        kind: 'CustomGeometryVertex',
        classes: ['CustomGeometryVertex'],
        fields: {
          position: { kind: 'Vector3', classes: ['Vector3'] },
          normal: { kind: 'Vector3', classes: ['Vector3'] },
          color: { kind: 'integer' },
          texCoord: { kind: 'Vector2', classes: ['Vector2'] },
          tangent: { kind: 'Vector4', classes: ['Vector4'] },
        },
      },
    ),
  )
}

export function readLuaScriptInstanceScriptFile(
  receiver: ApiScene.LuaScriptInstanceInstance,
): ApiValues.LuaFileValue {
  return ApiValues.LuaFileValue.wrap(receiver.native.scriptFile)
}

export function LuaScriptInstanceSetScriptFile(
  receiver: ApiScene.LuaScriptInstanceInstance,
  scriptFile: ApiValues.LuaFileValue,
): void {
  const [result] = receiver.native.SetScriptFile(scriptFile.native)
  checkSdkReturn(result, 'LuaScriptInstance:SetScriptFile .emmylua/LuaScriptInstance.d.lua:20 #1', {
    kind: 'nil',
  })
}

export function LuaScriptInstanceUnsubscribeFromEventFrom(
  receiver: ApiScene.LuaScriptInstanceInstance,
  sender: ApiPointers.EngineObjectInstance,
  eventName: string,
): void {
  const [result] = receiver.native.UnsubscribeFromEvent(sender.native, eventName)
  checkSdkReturn(
    result,
    'LuaScriptInstance:UnsubscribeFromEvent .emmylua/LuaScriptInstance.d.lua:37 #1',
    { kind: 'nil' },
  )
}

export function LuaScriptInstanceUnsubscribeFromEvents(
  receiver: ApiScene.LuaScriptInstanceInstance,
  sender: ApiPointers.EngineObjectInstance,
): void {
  const [result] = receiver.native.UnsubscribeFromEvents(sender.native)
  checkSdkReturn(
    result,
    'LuaScriptInstance:UnsubscribeFromEvents .emmylua/LuaScriptInstance.d.lua:41 #1',
    { kind: 'nil' },
  )
}

export function LuaScriptInstanceHasSubscribedToEventFrom(
  receiver: ApiScene.LuaScriptInstanceInstance,
  sender: ApiPointers.EngineObjectInstance,
  eventName: string,
): boolean {
  return checkSdkReturn(
    receiver.native.HasSubscribedToEvent(sender.native, eventName),
    'LuaScriptInstance:HasSubscribedToEvent .emmylua/LuaScriptInstance.d.lua:57 #1',
    { kind: 'boolean' },
  )
}

export function LuaScriptInstanceGetScriptFile(
  receiver: ApiScene.LuaScriptInstanceInstance,
): ApiValues.LuaFileValue {
  return ApiValues.LuaFileValue.wrap(
    checkSdkReturn(
      receiver.native.GetScriptFile(),
      'LuaScriptInstance:GetScriptFile .emmylua/LuaScriptInstance.d.lua:60 #1',
      { kind: 'LuaFile', classes: ['LuaFile'] },
    ),
  )
}

export function LuaScriptInstanceCreateObjectFromFile(
  receiver: ApiScene.LuaScriptInstanceInstance,
  file: ApiValues.LuaFileValue,
  type: string,
): boolean {
  return checkSdkReturn(
    receiver.native.CreateObject(file.native, type),
    'LuaScriptInstance:CreateObject .emmylua/LuaScriptInstance.d.lua:16 #1',
    { kind: 'boolean' },
  )
}

export function RaycastVehicleRegisterObject(
  receiver: ApiScene.RaycastVehicleInstance,
  context: ApiScripts.Context,
): void {
  const [result] = receiver.native.RegisterObject(context.native)
  checkSdkReturn(result, 'RaycastVehicle:RegisterObject .emmylua/RaycastVehicle.d.lua:19 #1', {
    kind: 'nil',
  })
}

export function HttpClientGetContext(receiver: ApiServices.HttpClientInstance): ApiScripts.Context {
  return ApiScripts.Context.wrap(
    checkSdkReturn(
      receiver.native.GetContext(),
      'HttpClient:GetContext .emmylua/HttpClient.d.lua:70 #1',
      { kind: 'Context', classes: ['Context'] },
    ),
  )
}

export function SerializableGetAttributeInfo(
  receiver: ApiEvents.SerializableInstance,
  index: number,
): ApiValues.AttributeInfoValue {
  return ApiValues.AttributeInfoValue.wrap(
    checkSdkReturn(
      receiver.native.GetAttributeInfo(index),
      'Serializable:GetAttributeInfo .emmylua/Serializable.d.lua:29 #1',
      {
        kind: 'AttributeInfo',
        classes: ['AttributeInfo'],
        fields: { type: { kind: 'integer' }, name: { kind: 'string' }, mode: { kind: 'integer' } },
      },
    ),
  )
}

export function SpineInstanceSetCompleteListener(
  receiver: ApiRendering.SpineInstanceInstance,
  callback: (this: void, ...args: ApiServices.CloudValue[]) => void,
): void {
  const [result] = receiver.native.SetCompleteListener((...args) => {
    callback(...args.map((value) => ApiServices.CloudValue.wrap(value)))
  })
  checkSdkReturn(result, 'SpineInstance:SetCompleteListener .emmylua/Spine.d.lua:314 #1', {
    kind: 'nil',
  })
}

export function SpineInstanceSetStartListener(
  receiver: ApiRendering.SpineInstanceInstance,
  callback: (this: void, ...args: ApiServices.CloudValue[]) => void,
): void {
  const [result] = receiver.native.SetStartListener((...args) => {
    callback(...args.map((value) => ApiServices.CloudValue.wrap(value)))
  })
  checkSdkReturn(result, 'SpineInstance:SetStartListener .emmylua/Spine.d.lua:319 #1', {
    kind: 'nil',
  })
}

export function SpineInstanceSetEndListener(
  receiver: ApiRendering.SpineInstanceInstance,
  callback: (this: void, ...args: ApiServices.CloudValue[]) => void,
): void {
  const [result] = receiver.native.SetEndListener((...args) => {
    callback(...args.map((value) => ApiServices.CloudValue.wrap(value)))
  })
  checkSdkReturn(result, 'SpineInstance:SetEndListener .emmylua/Spine.d.lua:324 #1', {
    kind: 'nil',
  })
}

export function SpineInstanceSetDisposeListener(
  receiver: ApiRendering.SpineInstanceInstance,
  callback: (this: void, ...args: ApiServices.CloudValue[]) => void,
): void {
  const [result] = receiver.native.SetDisposeListener((...args) => {
    callback(...args.map((value) => ApiServices.CloudValue.wrap(value)))
  })
  checkSdkReturn(result, 'SpineInstance:SetDisposeListener .emmylua/Spine.d.lua:329 #1', {
    kind: 'nil',
  })
}

export function SpineInstanceSetEventListener(
  receiver: ApiRendering.SpineInstanceInstance,
  callback: (this: void, ...args: ApiServices.CloudValue[]) => void,
): void {
  const [result] = receiver.native.SetEventListener((...args) => {
    callback(...args.map((value) => ApiServices.CloudValue.wrap(value)))
  })
  checkSdkReturn(result, 'SpineInstance:SetEventListener .emmylua/Spine.d.lua:334 #1', {
    kind: 'nil',
  })
}

export function NewKawaiiPhysics(context: ApiScripts.Context): ApiScene.KawaiiPhysicsInstance {
  return ApiScene.KawaiiPhysicsInstance.wrap(
    checkSdkReturn(
      Raw.KawaiiPhysics.new(context.native),
      'KawaiiPhysics.new .emmylua/KawaiiPhysics.d.lua:245 #1',
      { kind: 'KawaiiPhysics', classes: ['KawaiiPhysics'] },
    ),
  )
}

export function CreateKawaiiPhysics(context: ApiScripts.Context): ApiScene.KawaiiPhysicsInstance {
  return ApiScene.KawaiiPhysicsInstance.wrap(
    checkSdkReturn(
      Raw.KawaiiPhysics(context.native),
      'KawaiiPhysics .emmylua/KawaiiPhysics.d.lua:239 #1',
      { kind: 'KawaiiPhysics', classes: ['KawaiiPhysics'] },
    ),
  )
}

/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class VariantFields {
  private static entry(values: ApiResources.VariantMap, key: string) {
    return values.native[key]
  }

  private constructor() {}
  public static GetVector2(values: ApiResources.VariantMap, key: string): ApiMath.Vector2Instance {
    const entry = VariantFields.entry(values, key) as Raw.VariantWithVector2
    return ApiMath.Vector2Instance.wrap(
      checkSdkReturn(
        entry.GetVector2(),
        'VariantWithVector2:GetVector2 .emmylua/Variant.manual.d.lua:32 #1',
        { kind: 'Vector2', classes: ['Vector2'] },
      ),
    )
  }
  public static GetVector4(values: ApiResources.VariantMap, key: string): ApiMath.Vector4Instance {
    const entry = VariantFields.entry(values, key) as Raw.VariantWithVector4
    return ApiMath.Vector4Instance.wrap(
      checkSdkReturn(
        entry.GetVector4(),
        'VariantWithVector4:GetVector4 .emmylua/Variant.manual.d.lua:38 #1',
        { kind: 'Vector4', classes: ['Vector4'] },
      ),
    )
  }
  public static GetQuaternion(
    values: ApiResources.VariantMap,
    key: string,
  ): ApiMath.QuaternionInstance {
    const entry = VariantFields.entry(values, key) as Raw.VariantWithQuaternion
    return ApiMath.QuaternionInstance.wrap(
      checkSdkReturn(
        entry.GetQuaternion(),
        'VariantWithQuaternion:GetQuaternion .emmylua/Variant.manual.d.lua:41 #1',
        { kind: 'Quaternion', classes: ['Quaternion'] },
      ),
    )
  }
  public static GetColor(values: ApiResources.VariantMap, key: string): ApiMath.ColorInstance {
    const entry = VariantFields.entry(values, key) as Raw.VariantWithColor
    return ApiMath.ColorInstance.wrap(
      checkSdkReturn(
        entry.GetColor(),
        'VariantWithColor:GetColor .emmylua/Variant.manual.d.lua:44 #1',
        { kind: 'Color', classes: ['Color'] },
      ),
    )
  }
  public static GetRect(values: ApiResources.VariantMap, key: string): ApiMath.RectInstance {
    const entry = VariantFields.entry(values, key) as Raw.VariantWithRect
    return ApiMath.RectInstance.wrap(
      checkSdkReturn(
        entry.GetRect(),
        'VariantWithRect:GetRect .emmylua/Variant.manual.d.lua:47 #1',
        { kind: 'Rect', classes: ['Rect'] },
      ),
    )
  }
  public static GetIntRect(values: ApiResources.VariantMap, key: string): ApiMath.IntRectInstance {
    const entry = VariantFields.entry(values, key) as Raw.VariantWithIntRect
    return ApiMath.IntRectInstance.wrap(
      checkSdkReturn(
        entry.GetIntRect(),
        'VariantWithIntRect:GetIntRect .emmylua/Variant.manual.d.lua:50 #1',
        { kind: 'IntRect', classes: ['IntRect'] },
      ),
    )
  }
  public static GetIntVector3(
    values: ApiResources.VariantMap,
    key: string,
  ): ApiMath.IntVector3Instance {
    const entry = VariantFields.entry(values, key) as Raw.VariantWithIntVector3
    return ApiMath.IntVector3Instance.wrap(
      checkSdkReturn(
        entry.GetIntVector3(),
        'VariantWithIntVector3:GetIntVector3 .emmylua/Variant.manual.d.lua:56 #1',
        { kind: 'IntVector3', classes: ['IntVector3'] },
      ),
    )
  }
  public static GetMatrix3(values: ApiResources.VariantMap, key: string): ApiMath.Matrix3Instance {
    const entry = VariantFields.entry(values, key) as Raw.VariantWithMatrix3
    return ApiMath.Matrix3Instance.wrap(
      checkSdkReturn(
        entry.GetMatrix3(),
        'VariantWithMatrix3:GetMatrix3 .emmylua/Variant.manual.d.lua:59 #1',
        { kind: 'Matrix3', classes: ['Matrix3'] },
      ),
    )
  }
  public static GetMatrix3x4(
    values: ApiResources.VariantMap,
    key: string,
  ): ApiMath.Matrix3x4Instance {
    const entry = VariantFields.entry(values, key) as Raw.VariantWithMatrix3x4
    return ApiMath.Matrix3x4Instance.wrap(
      checkSdkReturn(
        entry.GetMatrix3x4(),
        'VariantWithMatrix3x4:GetMatrix3x4 .emmylua/Variant.manual.d.lua:62 #1',
        { kind: 'Matrix3x4', classes: ['Matrix3x4'] },
      ),
    )
  }
  public static GetMatrix4(values: ApiResources.VariantMap, key: string): ApiMath.Matrix4Instance {
    const entry = VariantFields.entry(values, key) as Raw.VariantWithMatrix4
    return ApiMath.Matrix4Instance.wrap(
      checkSdkReturn(
        entry.GetMatrix4(),
        'VariantWithMatrix4:GetMatrix4 .emmylua/Variant.manual.d.lua:65 #1',
        { kind: 'Matrix4', classes: ['Matrix4'] },
      ),
    )
  }
  public static GetResourceRef(
    values: ApiResources.VariantMap,
    key: string,
  ): ApiResources.ResourceRefInstance {
    const entry = VariantFields.entry(values, key) as Raw.VariantWithResourceRef
    return ApiResources.ResourceRefInstance.wrap(
      checkSdkReturn(
        entry.GetResourceRef(),
        'VariantWithResourceRef:GetResourceRef .emmylua/Variant.manual.d.lua:68 #1',
        { kind: 'ResourceRef', classes: ['ResourceRef'] },
      ),
    )
  }
  public static GetResourceRefList(
    values: ApiResources.VariantMap,
    key: string,
  ): ApiResources.ResourceRefListInstance {
    const entry = VariantFields.entry(values, key) as Raw.VariantWithResourceRefList
    return ApiResources.ResourceRefListInstance.wrap(
      checkSdkReturn(
        entry.GetResourceRefList(),
        'VariantWithResourceRefList:GetResourceRefList .emmylua/Variant.manual.d.lua:71 #1',
        { kind: 'ResourceRefList', classes: ['ResourceRefList'] },
      ),
    )
  }
  public static GetPtr(
    values: ApiResources.VariantMap,
    key: string,
  ): ApiPointers.RefCountedInstance {
    const entry = VariantFields.entry(values, key) as Raw.VariantWithPtr
    return ApiPointers.RefCountedInstance.wrap(
      checkSdkReturn(entry.GetPtr(), 'VariantWithPtr:GetPtr .emmylua/Variant.manual.d.lua:84 #1', {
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
      }),
    )
  }
  public static GetVoidPtr(
    values: ApiResources.VariantMap,
    key: string,
    typeName: string,
  ): ApiServices.CloudValue {
    const entry = VariantFields.entry(values, key) as Raw.VariantWithPtr
    return ApiServices.CloudValue.wrap(ApiEvents.VariantWithPtr.readVoidPointer(entry, typeName))
  }
}

/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export function JSONValueFromArray(value: ApiValues.JSONArrayValue): ApiResources.JSONValue {
  return ApiResources.JSONValueInstance.wrap(
    checkSdkReturn(Raw.JSONValue(value.native), 'JSONValue .emmylua/JSONValue.d.lua:45 #1', {
      kind: 'JSONValue',
      classes: ['JSONValue'],
    }),
  )
}

/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export function NewJSONValueFromArray(value: ApiValues.JSONArrayValue): ApiResources.JSONValue {
  return ApiResources.JSONValueInstance.wrap(
    checkSdkReturn(
      Raw.JSONValue.new(value.native),
      'JSONValue.new .emmylua/JSONValue.d.lua:65 #1',
      { kind: 'JSONValue', classes: ['JSONValue'] },
    ),
  )
}

/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export function JSONValueFromObject(value: ApiValues.JSONObjectValue): ApiResources.JSONValue {
  return ApiResources.JSONValueInstance.wrap(
    checkSdkReturn(Raw.JSONValue(value.native), 'JSONValue .emmylua/JSONValue.d.lua:46 #1', {
      kind: 'JSONValue',
      classes: ['JSONValue'],
    }),
  )
}

/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export function NewJSONValueFromObject(value: ApiValues.JSONObjectValue): ApiResources.JSONValue {
  return ApiResources.JSONValueInstance.wrap(
    checkSdkReturn(
      Raw.JSONValue.new(value.native),
      'JSONValue.new .emmylua/JSONValue.d.lua:67 #1',
      { kind: 'JSONValue', classes: ['JSONValue'] },
    ),
  )
}

/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export function VariantFromCloudValue(value: ApiServices.CloudValue): ApiResources.Variant {
  return ApiResources.VariantInstance.wrap(
    checkSdkReturn(Raw.Variant(value.native), 'Variant .emmylua/Variant.d.lua:119 #1', {
      kind: 'Variant',
      classes: ['Variant'],
    }),
  )
}

/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export function NewVariantFromCloudValue(value: ApiServices.CloudValue): ApiResources.Variant {
  return ApiResources.VariantInstance.wrap(
    checkSdkReturn(Raw.Variant.new(value.native), 'Variant.new .emmylua/Variant.d.lua:143 #1', {
      kind: 'Variant',
      classes: ['Variant'],
    }),
  )
}

/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export function VariantFromMatrix(value: ApiMath.Matrix4): ApiResources.Variant {
  return ApiResources.VariantInstance.wrap(
    checkSdkReturn(Raw.Variant(value.native), 'Variant .emmylua/Variant.d.lua:120 #1', {
      kind: 'Variant',
      classes: ['Variant'],
    }),
  )
}

/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export function NewVariantFromMatrix(value: ApiMath.Matrix4): ApiResources.Variant {
  return ApiResources.VariantInstance.wrap(
    checkSdkReturn(Raw.Variant.new(value.native), 'Variant.new .emmylua/Variant.d.lua:144 #1', {
      kind: 'Variant',
      classes: ['Variant'],
    }),
  )
}
