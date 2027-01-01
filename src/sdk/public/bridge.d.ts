import * as ApiMath from './math.js';
import * as ApiResources from './resources.js';
import * as ApiScene from './scene.js';
import * as ApiRendering from './rendering.js';
import * as ApiEvents from './events.js';
import * as ApiPointers from './pointers.js';
import * as ApiScripts from './scripts.js';
import * as ApiValues from './values.js';
import * as ApiServices from './services.js';
/**
 * 将 CloudValue 编码为 JSON 文本，或从文本解析值。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class JsonCodec {
    private constructor();
    /**
     * Encode a Lua value to a JSON string.
     * Tables with consecutive integer keys (1..n) are encoded as JSON arrays;
     * tables with string keys are encoded as JSON objects.
     * Maximum nesting depth: 64.
     * @param value - The Lua value to encode (table, string, number, boolean, or None)
     * @returns The JSON string
     */
    static encode(value: ApiServices.CloudValue): string;
    /**
     * Decode a JSON string into a Lua value.
     * JSON objects become Lua tables with string keys;
     * JSON arrays become Lua tables with integer keys starting from 1.
     * @returns The decoded Lua value
     */
    static decode(text: string): ApiServices.CloudValue;
    /** 取得表示 JSON 空值的 CloudValue。 */
    static nullValue(): ApiServices.CloudValue;
    /** 运行时使用的 JSON 模块名。 */
    static get moduleName(): string;
    /** 运行时 JSON 编解码库的版本号。 */
    static get version(): string;
}
/** 查询运行时类型名或将值转换为指定的引擎类型。 */
export declare class NativeType {
    private constructor();
    /** Get the type name of an object */
    static typeName(value: ApiServices.CloudValue): string;
    /** Cast an object to a specific type */
    static cast(value: ApiServices.CloudValue, typeName: string): ApiServices.CloudValue;
}
/** 启动协程，按时间或事件挂起并恢复执行。 */
export declare class Coroutine {
    private constructor();
    /**
     * Start a new coroutine immediately
     * @returns success, any ... # Returns the result of coroutine.resume()
     */
    static start(callback: (this: void) => void): [boolean, ApiServices.CloudValue];
    /**
     * Suspend the current coroutine for a specified time
     * @param time - Time to sleep in seconds
     * @returns ... # Returns when the coroutine is resumed after the specified time
     */
    static sleep(time: number): ApiServices.CloudValue;
    /** Update all sleeping coroutines (internal use, called by the engine) */
    static update(step: number): void;
    /**
     * Wait for a specific event in the current coroutine
     * @param event - The event name to wait for
     * @returns ... # Returns when the event is sent via coroutine.sendevent()
     */
    static waitEvent(event: string): ApiServices.CloudValue;
    /**
     * Send an event to wake up all coroutines waiting for it
     * @param event - The event name to send
     */
    static sendEvent(event: string): void;
}
/** 读取文件当前使用的原生句柄，并以 CloudValue 返回。 */
export declare function FileGetHandle(receiver: ApiResources.FileInstance): ApiServices.CloudValue;
/** 读取 Texture2D 的渲染表面。 */
export declare function readTexture2DRenderSurface(receiver: ApiResources.Texture2DInstance): ApiRendering.RenderSurfaceInstance;
/** 读取 Texture2D 的渲染表面。 */
export declare function Texture2DGetRenderSurface(receiver: ApiResources.Texture2DInstance): ApiRendering.RenderSurfaceInstance;
/** 读取用于三维声音衰减的监听器。普通 SoundSource 不使用该监听器。 */
export declare function readAudioListener(receiver: ApiResources.AudioInstance): ApiScene.SoundListenerInstance;
/**
 * Set the listener used by SoundSource3D. SoundSource is non-positional and does not use the listener.
 * The listener must be sceneless or belong to the same scene as a SoundSource3D to avoid full attenuation.
 */
export declare function AudioSetListener(receiver: ApiResources.AudioInstance, listener: ApiScene.SoundListenerInstance): void;
/** 读取为三维声音计算衰减的监听器，使用前需先指定监听器。 */
export declare function AudioGetListener(receiver: ApiResources.AudioInstance): ApiScene.SoundListenerInstance;
/** Return all sound sources registered with this audio subsystem. */
export declare function AudioGetSoundSources(receiver: ApiResources.AudioInstance): ReadonlyArray<ApiScene.SoundSourceInstance>;
/** 读取 Material 的关联场景。 */
export declare function readMaterialScene(receiver: ApiResources.MaterialInstance): ApiScene.SceneInstance;
/** 设置 Material 的关联场景。 */
export declare function MaterialSetScene(receiver: ApiResources.MaterialInstance, scene: ApiScene.SceneInstance): void;
/** 读取 Material 的关联场景。 */
export declare function MaterialGetScene(receiver: ApiResources.MaterialInstance): ApiScene.SceneInstance;
/** 按名称读取模型的形态变形数据。 */
export declare function ModelGetMorph(receiver: ApiResources.ModelInstance, name: string): ApiValues.ModelMorphValue;
/** 按名称哈希读取模型的形态变形数据。 */
export declare function ModelGetMorphByHash(receiver: ApiResources.ModelInstance, nameHash: ApiMath.StringHashInstance): ApiValues.ModelMorphValue;
/** 按从 0 开始的索引读取模型的形态变形数据。 */
export declare function ModelGetMorphAt(receiver: ApiResources.ModelInstance, index: number): ApiValues.ModelMorphValue;
/** 读取 TextureCube 的渲染表面。 */
export declare function TextureCubeGetRenderSurface(receiver: ApiResources.TextureCubeInstance, face: number): ApiRendering.RenderSurfaceInstance;
/** 读取 JSONValue 的空数组值。 */
export declare function readJSONValueEmptyArray(receiver: ApiResources.JSONValueInstance): ApiValues.JSONArrayValue;
/** 读取 JSONValue 的空对象值。 */
export declare function readJSONValueEmptyObject(receiver: ApiResources.JSONValueInstance): ApiValues.JSONObjectValue;
/** 设置 JSONValue 的数组内容。 */
export declare function JSONValueSetArray(receiver: ApiResources.JSONValueInstance, value: ApiValues.JSONArrayValue): void;
/** 设置 JSONValue 的对象内容。 */
export declare function JSONValueSetObject(receiver: ApiResources.JSONValueInstance, value: ApiValues.JSONObjectValue): void;
/** 读取 JSONValue 的数组内容。 */
export declare function JSONValueGetArray(receiver: ApiResources.JSONValueInstance): ApiValues.JSONArrayValue;
/** 读取 JSONValue 的对象内容。 */
export declare function JSONValueGetObject(receiver: ApiResources.JSONValueInstance): ApiValues.JSONObjectValue;
/** 读取 VectorBuffer 的缓冲数据。 */
export declare function VectorBufferGetData(receiver: ApiResources.VectorBufferInstance): ApiServices.CloudValue;
/** 读取 VectorBuffer 的可写缓冲数据。 */
export declare function VectorBufferGetModifiableData(receiver: ApiResources.VectorBufferInstance): ApiServices.CloudValue;
/** 读取 Texture2DArray 的渲染表面。 */
export declare function readTexture2DArrayRenderSurface(receiver: ApiResources.Texture2DArrayInstance): ApiRendering.RenderSurfaceInstance;
/** Return a layer render surface, or null for an invalid layer or non-renderable texture. Defaults to layer zero. */
export declare function Texture2DArrayGetRenderSurface(receiver: ApiResources.Texture2DArrayInstance, ...options: [layer?: number]): ApiRendering.RenderSurfaceInstance;
/** 读取 AnimationTrack 的全部关键帧。 */
export declare function readAnimationTrackKeyFrames(receiver: ApiResources.AnimationTrackInstance): ReadonlyArray<ApiValues.AnimationKeyFrameValue>;
/** 设置 AnimationTrack 的关键帧。 */
export declare function AnimationTrackSetKeyFrame(receiver: ApiResources.AnimationTrackInstance, index: number, keyFrame: ApiValues.AnimationKeyFrameValue): void;
/** 添加 AnimationTrack 的关键帧。 */
export declare function AnimationTrackAddKeyFrame(receiver: ApiResources.AnimationTrackInstance, keyFrame: ApiValues.AnimationKeyFrameValue): void;
/** 插入 AnimationTrack 的关键帧。 */
export declare function AnimationTrackInsertKeyFrame(receiver: ApiResources.AnimationTrackInstance, index: number, keyFrame: ApiValues.AnimationKeyFrameValue): void;
/** 读取 AnimationTrack 的关键帧。 */
export declare function AnimationTrackGetKeyFrame(receiver: ApiResources.AnimationTrackInstance, index: number): ApiValues.AnimationKeyFrameValue;
/** 按可选类型名读取 Variant 的内容，并封装为 CloudValue。 */
export declare function VariantGet(receiver: ApiResources.VariantInstance, ...options: [typeValue?: string]): ApiServices.CloudValue;
/** 读取 Variant 的无类型指针。 */
export declare function VariantGetVoidPtr(receiver: ApiResources.VariantInstance, typeValue: string): ApiServices.CloudValue;
/** 读取 Variant 的对象指针。 */
export declare function VariantGetPtr(receiver: ApiResources.VariantInstance): ApiPointers.RefCountedInstance;
/** 读取 WaterViewState 的关联水体。 */
export declare function WaterViewStateGetBody(receiver: ApiResources.WaterViewStateInstance): ApiScene.WaterBodyInstance;
/** 读取 PackageFile 的文件索引项。 */
export declare function PackageFileGetEntry(receiver: ApiResources.PackageFileInstance, fileName: string): ApiValues.PackageEntryValue;
/** 读取 Bone 的关联节点。 */
export declare function readBoneNode(receiver: ApiResources.BoneInstance): ApiScene.NodeInstance;
/** 读取 Node 的所属连接。 */
export declare function readNodeOwner(receiver: ApiScene.NodeInstance): ApiServices.ConnectionInstance;
/** 设置 Node 的所属连接。 */
export declare function NodeSetOwner(receiver: ApiScene.NodeInstance, owner: ApiServices.ConnectionInstance): void;
/** 读取 Node 的所属连接。 */
export declare function NodeGetOwner(receiver: ApiScene.NodeInstance): ApiServices.ConnectionInstance;
/** 从输入流加载节点，用场景解析器恢复对象引用。 */
export declare function NodeLoad(receiver: ApiScene.NodeInstance, source: ApiResources.DeserializerInstance, resolver: ApiValues.SceneResolverValue, ...options: [loadChildren?: boolean, rewriteIDs?: boolean, mode?: number]): boolean;
/** 从 XML 加载节点并解析场景引用。 */
export declare function NodeLoadXMLWithResolver(receiver: ApiScene.NodeInstance, source: ApiResources.XMLElementInstance, resolver: ApiValues.SceneResolverValue, ...options: [loadChildren?: boolean, rewriteIDs?: boolean, mode?: number]): boolean;
/** 从 JSON 加载节点并解析场景引用。 */
export declare function NodeLoadJSONWithResolver(receiver: ApiScene.NodeInstance, source: ApiResources.JSONValueInstance, resolver: ApiValues.SceneResolverValue, ...options: [loadChildren?: boolean, rewriteIDs?: boolean, mode?: number]): boolean;
/** 清理场景中与指定网络连接关联的数据。 */
export declare function SceneCleanupConnection(receiver: ApiScene.SceneInstance, connection: ApiServices.ConnectionInstance): void;
/** 读取 AnimationStateMachine 的参数上下文。 */
export declare function readAnimationStateMachineParameterContext(receiver: ApiScene.AnimationStateMachineInstance): ApiPointers.ParameterContextInstance;
/** 读取 AnimationStateMachine 的参数上下文。 */
export declare function AnimationStateMachineGetParameterContext(receiver: ApiScene.AnimationStateMachineInstance): ApiPointers.ParameterContextInstance;
/** 设置 AnimationStateMachine 的参数上下文。 */
export declare function AnimationStateMachineSetParameterContext(receiver: ApiScene.AnimationStateMachineInstance, context: ApiPointers.ParameterContextInstance): void;
/** 读取 BillboardSet 的公告板数据。 */
export declare function BillboardSetGetBillboard(receiver: ApiScene.BillboardSetInstance, index: number): ApiValues.BillboardValue;
/** 读取 CharacterComponent 的角色控制状态。 */
export declare function readCharacterComponentControls(receiver: ApiScene.CharacterComponentInstance): ApiServices.ControlsInstance;
/** 设置 CrowdManager 的避障参数。 */
export declare function CrowdManagerSetObstacleAvoidanceParams(receiver: ApiScene.CrowdManagerInstance, obstacleAvoidanceType: number, params: ApiValues.CrowdObstacleAvoidanceParamsValue): void;
/** 读取 CrowdManager 的避障参数。 */
export declare function CrowdManagerGetObstacleAvoidanceParams(receiver: ApiScene.CrowdManagerInstance, obstacleAvoidanceType: number): ApiValues.CrowdObstacleAvoidanceParamsValue;
/**
 * 注意：经本函数写入的字段引擎无法记账（分不清"写过"和"未初始化"）。切线要生效，请走 DefineTangent / GenerateTangents，
 * 或用 DefineGeometry(..., hasTangents=true) 声明"我自己填"——后者下 Commit() 不会碰这块 geometry 的顶点。
 */
export declare function CustomGeometryGetVertex(receiver: ApiScene.CustomGeometryInstance, geometryIndex: number, vertexNum: number): ApiValues.CustomGeometryVertexValue;
/** 读取 LuaScriptInstance 的脚本文件。 */
export declare function readLuaScriptInstanceScriptFile(receiver: ApiScene.LuaScriptInstanceInstance): ApiValues.LuaFileValue;
/** 设置 LuaScriptInstance 的脚本文件。 */
export declare function LuaScriptInstanceSetScriptFile(receiver: ApiScene.LuaScriptInstanceInstance, scriptFile: ApiValues.LuaFileValue): void;
/** 取消脚本实例对指定发送者的具名事件订阅。 */
export declare function LuaScriptInstanceUnsubscribeFromEventFrom(receiver: ApiScene.LuaScriptInstanceInstance, sender: ApiPointers.EngineObjectInstance, eventName: string): void;
/** 取消脚本实例对指定发送者的全部事件订阅。 */
export declare function LuaScriptInstanceUnsubscribeFromEvents(receiver: ApiScene.LuaScriptInstanceInstance, sender: ApiPointers.EngineObjectInstance): void;
/** 查询脚本实例是否订阅了指定发送者的事件。 */
export declare function LuaScriptInstanceHasSubscribedToEventFrom(receiver: ApiScene.LuaScriptInstanceInstance, sender: ApiPointers.EngineObjectInstance, eventName: string): boolean;
/** 读取 LuaScriptInstance 的脚本文件。 */
export declare function LuaScriptInstanceGetScriptFile(receiver: ApiScene.LuaScriptInstanceInstance): ApiValues.LuaFileValue;
/** 从脚本文件创建指定类型的对象，返回是否成功。 */
export declare function LuaScriptInstanceCreateObjectFromFile(receiver: ApiScene.LuaScriptInstanceInstance, file: ApiValues.LuaFileValue, type: string): boolean;
/** 在指定引擎上下文中注册射线车辆类型。 */
export declare function RaycastVehicleRegisterObject(receiver: ApiScene.RaycastVehicleInstance, context: ApiScripts.Context): void;
/** 读取 HttpClient 的引擎上下文。 */
export declare function HttpClientGetContext(receiver: ApiServices.HttpClientInstance): ApiScripts.Context;
/** 读取 Serializable 的属性信息。 */
export declare function SerializableGetAttributeInfo(receiver: ApiEvents.SerializableInstance, index: number): ApiValues.AttributeInfoValue;
/** 注册轨道动画完成一次播放时的回调，接收轨道索引和动画名。 */
export declare function SpineInstanceSetCompleteListener(receiver: ApiRendering.SpineInstanceInstance, callback: (this: void, ...args: ApiServices.CloudValue[]) => void): void;
/** 注册轨道动画开始时的回调，接收轨道索引和动画名。 */
export declare function SpineInstanceSetStartListener(receiver: ApiRendering.SpineInstanceInstance, callback: (this: void, ...args: ApiServices.CloudValue[]) => void): void;
/** 注册轨道动画结束时的回调，接收轨道索引和动画名。 */
export declare function SpineInstanceSetEndListener(receiver: ApiRendering.SpineInstanceInstance, callback: (this: void, ...args: ApiServices.CloudValue[]) => void): void;
/** 注册轨道条目释放时的回调，接收轨道索引和动画名。 */
export declare function SpineInstanceSetDisposeListener(receiver: ApiRendering.SpineInstanceInstance, callback: (this: void, ...args: ApiServices.CloudValue[]) => void): void;
/** 接收动画时间线事件，包括轨道、事件名和整数、浮点、字符串参数。 */
export declare function SpineInstanceSetEventListener(receiver: ApiRendering.SpineInstanceInstance, callback: (this: void, ...args: ApiServices.CloudValue[]) => void): void;
/** 使用指定的引擎上下文创建骨骼物理组件。 */
export declare function NewKawaiiPhysics(context: ApiScripts.Context): ApiScene.KawaiiPhysicsInstance;
/** 使用指定的引擎上下文创建骨骼物理组件。 */
export declare function CreateKawaiiPhysics(context: ApiScripts.Context): ApiScene.KawaiiPhysicsInstance;
/**
 * 按字段名从 VariantMap 中读取指定类型的值。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class VariantFields {
    private static entry;
    private constructor();
    /** 按键从 VariantMap 读取 Vector2 值。 */
    static GetVector2(values: ApiResources.VariantMap, key: string): ApiMath.Vector2Instance;
    /** 按键从 VariantMap 读取 Vector4 值。 */
    static GetVector4(values: ApiResources.VariantMap, key: string): ApiMath.Vector4Instance;
    /** 按键从 VariantMap 读取 Quaternion 值。 */
    static GetQuaternion(values: ApiResources.VariantMap, key: string): ApiMath.QuaternionInstance;
    /** 按键从 VariantMap 读取 Color 值。 */
    static GetColor(values: ApiResources.VariantMap, key: string): ApiMath.ColorInstance;
    /** 按键从 VariantMap 读取 Rect 值。 */
    static GetRect(values: ApiResources.VariantMap, key: string): ApiMath.RectInstance;
    /** 按键从 VariantMap 读取 IntRect 值。 */
    static GetIntRect(values: ApiResources.VariantMap, key: string): ApiMath.IntRectInstance;
    /** 按键从 VariantMap 读取 IntVector3 值。 */
    static GetIntVector3(values: ApiResources.VariantMap, key: string): ApiMath.IntVector3Instance;
    /** 按键从 VariantMap 读取 Matrix3 值。 */
    static GetMatrix3(values: ApiResources.VariantMap, key: string): ApiMath.Matrix3Instance;
    /** 按键从 VariantMap 读取 Matrix3x4 值。 */
    static GetMatrix3x4(values: ApiResources.VariantMap, key: string): ApiMath.Matrix3x4Instance;
    /** 按键从 VariantMap 读取 Matrix4 值。 */
    static GetMatrix4(values: ApiResources.VariantMap, key: string): ApiMath.Matrix4Instance;
    /** 按键从 VariantMap 读取 ResourceRef 值。 */
    static GetResourceRef(values: ApiResources.VariantMap, key: string): ApiResources.ResourceRefInstance;
    /** 按键从 VariantMap 读取 ResourceRefList 值。 */
    static GetResourceRefList(values: ApiResources.VariantMap, key: string): ApiResources.ResourceRefListInstance;
    /** 按键从 VariantMap 读取 Ptr 值。 */
    static GetPtr(values: ApiResources.VariantMap, key: string): ApiPointers.RefCountedInstance;
    /** 按键从 VariantMap 读取 VoidPtr 值。 */
    static GetVoidPtr(values: ApiResources.VariantMap, key: string, typeName: string): ApiServices.CloudValue;
}
/**
 * 从 JSONArrayValue 构造 JSONValue。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare function JSONValueFromArray(value: ApiValues.JSONArrayValue): ApiResources.JSONValue;
/**
 * 从 JSONArrayValue 构造 JSONValue。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare function NewJSONValueFromArray(value: ApiValues.JSONArrayValue): ApiResources.JSONValue;
/**
 * 从 JSONObjectValue 构造 JSONValue。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare function JSONValueFromObject(value: ApiValues.JSONObjectValue): ApiResources.JSONValue;
/**
 * 从 JSONObjectValue 构造 JSONValue。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare function NewJSONValueFromObject(value: ApiValues.JSONObjectValue): ApiResources.JSONValue;
/**
 * 从 CloudValue 构造 Variant。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare function VariantFromCloudValue(value: ApiServices.CloudValue): ApiResources.Variant;
/**
 * 从 CloudValue 构造 Variant。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare function NewVariantFromCloudValue(value: ApiServices.CloudValue): ApiResources.Variant;
/**
 * 从 Matrix4 构造 Variant。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare function VariantFromMatrix(value: ApiMath.Matrix4): ApiResources.Variant;
/**
 * 从 Matrix4 构造 Variant。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare function NewVariantFromMatrix(value: ApiMath.Matrix4): ApiResources.Variant;
