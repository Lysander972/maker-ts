import * as ApiMath from './math.js';
import * as ApiResources from './resources.js';
import * as ApiScene from './scene.js';
import * as ApiRendering from './rendering.js';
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
    private static scalar;
    /**
     * Decode a JSON string into a Lua value.
     * JSON objects become Lua tables with string keys;
     * JSON arrays become Lua tables with integer keys starting from 1.
     * @returns The decoded Lua value
     */
    static decode(text: string): ApiServices.CloudValue;
    private static stringEnd;
    private static parse;
    private static restore;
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
/**
 * 按字段名从 VariantMap 中读取指定类型的值。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class VariantFields {
    private static entry;
    private constructor();
    /** 按键从 VariantMap 读取 Vector2 值。 */
    static GetVector2(values: ApiResources.VariantMap, key: string): ApiMath.Vector2;
    /** 按键从 VariantMap 读取 Vector4 值。 */
    static GetVector4(values: ApiResources.VariantMap, key: string): ApiMath.Vector4;
    /** 按键从 VariantMap 读取 Quaternion 值。 */
    static GetQuaternion(values: ApiResources.VariantMap, key: string): ApiMath.Quaternion;
    /** 按键从 VariantMap 读取 Color 值。 */
    static GetColor(values: ApiResources.VariantMap, key: string): ApiMath.Color;
    /** 按键从 VariantMap 读取 Rect 值。 */
    static GetRect(values: ApiResources.VariantMap, key: string): ApiMath.Rect;
    /** 按键从 VariantMap 读取 IntRect 值。 */
    static GetIntRect(values: ApiResources.VariantMap, key: string): ApiMath.IntRect;
    /** 按键从 VariantMap 读取 IntVector3 值。 */
    static GetIntVector3(values: ApiResources.VariantMap, key: string): ApiMath.IntVector3;
    /** 按键从 VariantMap 读取 Matrix3 值。 */
    static GetMatrix3(values: ApiResources.VariantMap, key: string): ApiMath.Matrix3;
    /** 按键从 VariantMap 读取 Matrix3x4 值。 */
    static GetMatrix3x4(values: ApiResources.VariantMap, key: string): ApiMath.Matrix3x4;
    /** 按键从 VariantMap 读取 Matrix4 值。 */
    static GetMatrix4(values: ApiResources.VariantMap, key: string): ApiMath.Matrix4;
    /** 按键从 VariantMap 读取 ResourceRef 值。 */
    static GetResourceRef(values: ApiResources.VariantMap, key: string): ApiResources.ResourceRef;
    /** 按键从 VariantMap 读取 ResourceRefList 值。 */
    static GetResourceRefList(values: ApiResources.VariantMap, key: string): ApiResources.ResourceRefList;
    /** 按键从 VariantMap 读取 Ptr 值。 */
    static GetPtr(values: ApiResources.VariantMap, key: string): ApiResources.RefCounted;
    /** 按键从 VariantMap 读取 VoidPtr 值。 */
    static GetVoidPtr(values: ApiResources.VariantMap, key: string, typeName: string): ApiServices.CloudValue;
}
/**
 * 读写资源的类型化内容及其关联的场景、表面和动画数据。
 * @need implementation: impl-sdk-typed-facade
 */
export declare class ResourceData {
    private constructor();
    /** 读取文件当前使用的原生句柄，并以 CloudValue 返回。 */
    static FileGetHandle(receiver: ApiResources.File): ApiServices.CloudValue;
    /** 读取 Material 的关联场景。 */
    static readMaterialScene(receiver: ApiResources.Material): ApiScene.Scene;
    /** 设置 Material 的关联场景。 */
    static MaterialSetScene(receiver: ApiResources.Material, scene: ApiScene.Scene): void;
    /** 读取 Material 的关联场景。 */
    static MaterialGetScene(receiver: ApiResources.Material): ApiScene.Scene;
    /** 读取 VectorBuffer 的缓冲数据。 */
    static VectorBufferGetData(receiver: ApiResources.VectorBuffer): ApiServices.CloudValue;
    /** 读取 VectorBuffer 的可写缓冲数据。 */
    static VectorBufferGetModifiableData(receiver: ApiResources.VectorBuffer): ApiServices.CloudValue;
    /** 读取 WaterViewState 的关联水体。 */
    static WaterViewStateGetBody(receiver: ApiResources.WaterViewState): ApiScene.WaterBody;
    /** 读取 PackageFile 的文件索引项。 */
    static PackageFileGetEntry(receiver: ApiResources.PackageFile, fileName: string): ApiValues.PackageEntryValue;
}
/**
 * 读取二维纹理、立方体纹理和数组纹理的渲染表面。
 * @need implementation: impl-sdk-typed-facade
 */
export declare class RenderTargets {
    private constructor();
    /** 读取 Texture2D 的渲染表面。 */
    static readTexture2DRenderSurface(receiver: ApiResources.Texture2D): ApiRendering.RenderSurface;
    /** 读取 Texture2D 的渲染表面。 */
    static Texture2DGetRenderSurface(receiver: ApiResources.Texture2D): ApiRendering.RenderSurface;
    /** 读取 TextureCube 的渲染表面。 */
    static TextureCubeGetRenderSurface(receiver: ApiResources.TextureCube, face: number): ApiRendering.RenderSurface;
    /** 读取 Texture2DArray 的渲染表面。 */
    static readTexture2DArrayRenderSurface(receiver: ApiResources.Texture2DArray): ApiRendering.RenderSurface;
    /** Return a layer render surface, or null for an invalid layer or non-renderable texture. Defaults to layer zero. */
    static Texture2DArrayGetRenderSurface(receiver: ApiResources.Texture2DArray, ...options: [layer?: number]): ApiRendering.RenderSurface;
}
/**
 * 设置三维音频的监听器并获取场景中的声音源。
 * @need implementation: impl-sdk-typed-facade
 */
export declare class AudioScene {
    private constructor();
    /** 读取用于三维声音衰减的监听器。普通 SoundSource 不使用该监听器。 */
    static readAudioListener(receiver: ApiResources.Audio): ApiScene.SoundListener;
    /**
     * Set the listener used by SoundSource3D. SoundSource is non-positional and does not use the listener.
     * The listener must be sceneless or belong to the same scene as a SoundSource3D to avoid full attenuation.
     */
    static AudioSetListener(receiver: ApiResources.Audio, listener: ApiScene.SoundListener): void;
    /** 读取为三维声音计算衰减的监听器，使用前需先指定监听器。 */
    static AudioGetListener(receiver: ApiResources.Audio): ApiScene.SoundListener;
    /** Return all sound sources registered with this audio subsystem. */
    static AudioGetSoundSources(receiver: ApiResources.Audio): ReadonlyArray<ApiScene.SoundSource>;
}
/**
 * 读取模型变形和骨骼信息，编辑动画轨道的关键帧。
 * @need implementation: impl-sdk-typed-facade
 */
export declare class AnimationData {
    private constructor();
    /** 按名称读取模型的形态变形数据。 */
    static ModelGetMorph(receiver: ApiResources.Model, name: string): ApiValues.ModelMorphValue;
    /** 按名称哈希读取模型的形态变形数据。 */
    static ModelGetMorphByHash(receiver: ApiResources.Model, nameHash: ApiMath.StringHash): ApiValues.ModelMorphValue;
    /** 按从 0 开始的索引读取模型的形态变形数据。 */
    static ModelGetMorphAt(receiver: ApiResources.Model, index: number): ApiValues.ModelMorphValue;
    /** 读取 AnimationTrack 的全部关键帧。 */
    static readAnimationTrackKeyFrames(receiver: ApiResources.AnimationTrack): ReadonlyArray<ApiValues.AnimationKeyFrameValue>;
    /** 设置 AnimationTrack 的关键帧。 */
    static AnimationTrackSetKeyFrame(receiver: ApiResources.AnimationTrack, index: number, keyFrame: ApiValues.AnimationKeyFrameValue): void;
    /** 添加 AnimationTrack 的关键帧。 */
    static AnimationTrackAddKeyFrame(receiver: ApiResources.AnimationTrack, keyFrame: ApiValues.AnimationKeyFrameValue): void;
    /** 插入 AnimationTrack 的关键帧。 */
    static AnimationTrackInsertKeyFrame(receiver: ApiResources.AnimationTrack, index: number, keyFrame: ApiValues.AnimationKeyFrameValue): void;
    /** 读取 AnimationTrack 的关键帧。 */
    static AnimationTrackGetKeyFrame(receiver: ApiResources.AnimationTrack, index: number): ApiValues.AnimationKeyFrameValue;
    /** 读取 Bone 的关联节点。 */
    static readBoneNode(receiver: ApiResources.Bone): ApiScene.Node;
}
/**
 * 在 Variant、JSON 和强类型数据之间转换。
 * @need implementation: impl-sdk-typed-facade
 */
export declare class VariantValues {
    private constructor();
    /** 读取 JSONValue 的空数组值。 */
    static readJSONValueEmptyArray(receiver: ApiResources.ReadonlyJSONValue): ApiValues.JSONArrayValue;
    /** 读取 JSONValue 的空对象值。 */
    static readJSONValueEmptyObject(receiver: ApiResources.ReadonlyJSONValue): ApiValues.JSONObjectValue;
    /** 设置 JSONValue 的数组内容。 */
    static JSONValueSetArray(receiver: ApiResources.JSONValue, value: ApiValues.JSONArrayValue): void;
    /** 设置 JSONValue 的对象内容。 */
    static JSONValueSetObject(receiver: ApiResources.JSONValue, value: ApiValues.JSONObjectValue): void;
    /** 读取 JSONValue 的数组内容。 */
    static JSONValueGetArray(receiver: ApiResources.ReadonlyJSONValue): ApiValues.JSONArrayValue;
    /** 读取 JSONValue 的对象内容。 */
    static JSONValueGetObject(receiver: ApiResources.ReadonlyJSONValue): ApiValues.JSONObjectValue;
    /** 按可选类型名读取 Variant 的内容，并封装为 CloudValue。 */
    static VariantGet(receiver: ApiResources.Variant, ...options: [typeValue?: string]): ApiServices.CloudValue;
    /** 读取 Variant 的无类型指针。 */
    static VariantGetVoidPtr(receiver: ApiResources.Variant, typeValue: string): ApiServices.CloudValue;
    /** 读取 Variant 的对象指针。 */
    static VariantGetPtr(receiver: ApiResources.Variant): ApiResources.RefCounted;
    /**
     * 从 JSONArrayValue 构造 JSONValue。
     * @need implementation: impl-sdk-option-boundary
     * @need implementation: impl-sdk-return-contract
     */
    static JSONValueFromArray(value: ApiValues.JSONArrayValue): ApiResources.JSONValue;
    /**
     * 从 JSONArrayValue 构造 JSONValue。
     * @need implementation: impl-sdk-option-boundary
     * @need implementation: impl-sdk-return-contract
     */
    static NewJSONValueFromArray(value: ApiValues.JSONArrayValue): ApiResources.JSONValue;
    /**
     * 从 JSONObjectValue 构造 JSONValue。
     * @need implementation: impl-sdk-option-boundary
     * @need implementation: impl-sdk-return-contract
     */
    static JSONValueFromObject(value: ApiValues.JSONObjectValue): ApiResources.JSONValue;
    /**
     * 从 JSONObjectValue 构造 JSONValue。
     * @need implementation: impl-sdk-option-boundary
     * @need implementation: impl-sdk-return-contract
     */
    static NewJSONValueFromObject(value: ApiValues.JSONObjectValue): ApiResources.JSONValue;
    /**
     * 从 CloudValue 构造 Variant。
     * @need implementation: impl-sdk-option-boundary
     * @need implementation: impl-sdk-return-contract
     */
    static VariantFromCloudValue(value: ApiServices.CloudValue): ApiResources.Variant;
    /**
     * 从 CloudValue 构造 Variant。
     * @need implementation: impl-sdk-option-boundary
     * @need implementation: impl-sdk-return-contract
     */
    static NewVariantFromCloudValue(value: ApiServices.CloudValue): ApiResources.Variant;
    /**
     * 从 Matrix4 构造 Variant。
     * @need implementation: impl-sdk-option-boundary
     * @need implementation: impl-sdk-return-contract
     */
    static VariantFromMatrix(value: ApiMath.Matrix4): ApiResources.Variant;
    /**
     * 从 Matrix4 构造 Variant。
     * @need implementation: impl-sdk-option-boundary
     * @need implementation: impl-sdk-return-contract
     */
    static NewVariantFromMatrix(value: ApiMath.Matrix4): ApiResources.Variant;
}
/**
 * 访问节点、组件与网络连接、脚本及序列化数据之间的关联。
 * @need implementation: impl-sdk-typed-facade
 */
export declare class SceneObjects {
    private constructor();
    /** 读取 Node 的所属连接。 */
    static readNodeOwner(receiver: ApiScene.Node): ApiServices.Connection;
    /** 设置 Node 的所属连接。 */
    static NodeSetOwner(receiver: ApiScene.Node, owner: ApiServices.Connection): void;
    /** 读取 Node 的所属连接。 */
    static NodeGetOwner(receiver: ApiScene.Node): ApiServices.Connection;
    /** 从输入流加载节点，用场景解析器恢复对象引用。 */
    static NodeLoad(receiver: ApiScene.Node, source: ApiResources.Deserializer, resolver: ApiValues.SceneResolverValue, ...options: [loadChildren?: boolean, rewriteIDs?: boolean, mode?: number]): boolean;
    /** 从 XML 加载节点并解析场景引用。 */
    static NodeLoadXMLWithResolver(receiver: ApiScene.Node, source: ApiResources.XMLElement, resolver: ApiValues.SceneResolverValue, ...options: [loadChildren?: boolean, rewriteIDs?: boolean, mode?: number]): boolean;
    /** 从 JSON 加载节点并解析场景引用。 */
    static NodeLoadJSONWithResolver(receiver: ApiScene.Node, source: ApiResources.JSONValue, resolver: ApiValues.SceneResolverValue, ...options: [loadChildren?: boolean, rewriteIDs?: boolean, mode?: number]): boolean;
    /** 清理场景中与指定网络连接关联的数据。 */
    static SceneCleanupConnection(receiver: ApiScene.Scene, connection: ApiServices.Connection): void;
    /** 读取 AnimationStateMachine 的参数上下文。 */
    static readAnimationStateMachineParameterContext(receiver: ApiScene.AnimationStateMachine): ApiPointers.ParameterContext;
    /** 读取 AnimationStateMachine 的参数上下文。 */
    static AnimationStateMachineGetParameterContext(receiver: ApiScene.AnimationStateMachine): ApiPointers.ParameterContext;
    /** 设置 AnimationStateMachine 的参数上下文。 */
    static AnimationStateMachineSetParameterContext(receiver: ApiScene.AnimationStateMachine, context: ApiPointers.ParameterContext): void;
    /** 读取 BillboardSet 的公告板数据。 */
    static BillboardSetGetBillboard(receiver: ApiScene.BillboardSet, index: number): ApiValues.BillboardValue;
    /** 读取 CharacterComponent 的角色控制状态。 */
    static readCharacterComponentControls(receiver: ApiScene.CharacterComponent): ApiServices.Controls;
    /** 设置 CrowdManager 的避障参数。 */
    static CrowdManagerSetObstacleAvoidanceParams(receiver: ApiScene.CrowdManager, obstacleAvoidanceType: number, params: ApiValues.CrowdObstacleAvoidanceParamsValue): void;
    /** 读取 CrowdManager 的避障参数。 */
    static CrowdManagerGetObstacleAvoidanceParams(receiver: ApiScene.CrowdManager, obstacleAvoidanceType: number): ApiValues.CrowdObstacleAvoidanceParamsValue;
    /**
     * 注意：经本函数写入的字段引擎无法记账（分不清"写过"和"未初始化"）。切线要生效，请走 DefineTangent / GenerateTangents，
     * 或用 DefineGeometry(..., hasTangents=true) 声明"我自己填"——后者下 Commit() 不会碰这块 geometry 的顶点。
     */
    static CustomGeometryGetVertex(receiver: ApiScene.CustomGeometry, geometryIndex: number, vertexNum: number): ApiValues.CustomGeometryVertexValue;
}
/**
 * 管理场景节点及组件的脚本文件和事件订阅。
 * @need implementation: impl-sdk-typed-facade
 */
export declare class ScriptObjects {
    private constructor();
    /** 读取 LuaScriptInstance 的脚本文件。 */
    static readLuaScriptInstanceScriptFile(receiver: ApiScene.LuaScriptInstance): ApiValues.LuaFileValue;
    /** 设置 LuaScriptInstance 的脚本文件。 */
    static LuaScriptInstanceSetScriptFile(receiver: ApiScene.LuaScriptInstance, scriptFile: ApiValues.LuaFileValue): void;
    /** 取消脚本实例对指定发送者的具名事件订阅。 */
    static LuaScriptInstanceUnsubscribeFromEventFrom(receiver: ApiScene.LuaScriptInstance, sender: ApiResources.EngineObject, eventName: string): void;
    /** 取消脚本实例对指定发送者的全部事件订阅。 */
    static LuaScriptInstanceUnsubscribeFromEvents(receiver: ApiScene.LuaScriptInstance, sender: ApiResources.EngineObject): void;
    /** 查询脚本实例是否订阅了指定发送者的事件。 */
    static LuaScriptInstanceHasSubscribedToEventFrom(receiver: ApiScene.LuaScriptInstance, sender: ApiResources.EngineObject, eventName: string): boolean;
    /** 读取 LuaScriptInstance 的脚本文件。 */
    static LuaScriptInstanceGetScriptFile(receiver: ApiScene.LuaScriptInstance): ApiValues.LuaFileValue;
    /** 从脚本文件创建指定类型的对象，返回是否成功。 */
    static LuaScriptInstanceCreateObjectFromFile(receiver: ApiScene.LuaScriptInstance, file: ApiValues.LuaFileValue, type: string): boolean;
    /** 读取 HttpClient 的引擎上下文。 */
    static HttpClientGetContext(receiver: ApiServices.HttpClient): ApiScripts.Context;
}
/**
 * 结合运行时上下文注册物理对象并创建骨骼物理组件。
 * @need implementation: impl-sdk-typed-facade
 */
export declare class PhysicsObjects {
    private constructor();
    /** 在指定引擎上下文中注册射线车辆类型。 */
    static RaycastVehicleRegisterObject(receiver: ApiScene.RaycastVehicle, context: ApiScripts.Context): void;
    /** 使用指定的引擎上下文创建骨骼物理组件。 */
    static NewKawaiiPhysics(context: ApiScripts.Context): ApiScene.KawaiiPhysics;
    /** 使用指定的引擎上下文创建骨骼物理组件。 */
    static CreateKawaiiPhysics(context: ApiScripts.Context): ApiScene.KawaiiPhysics;
}
/**
 * 读取可序列化对象的属性元数据。
 * @need implementation: impl-sdk-typed-facade
 */
export declare class ObjectAttributes {
    private constructor();
    /** 读取 Serializable 的属性信息。 */
    static SerializableGetAttributeInfo(receiver: ApiResources.Serializable, index: number): ApiValues.AttributeInfoValue;
}
/**
 * 注册 Spine 的轨道、动画和自定义事件监听器。
 * @need implementation: impl-sdk-typed-facade
 */
export declare class SpineEvents {
    private constructor();
    /** 注册轨道动画完成一次播放时的回调，接收轨道索引和动画名。 */
    static SpineInstanceSetCompleteListener(receiver: ApiRendering.SpineInstance, callback: (this: void, ...args: ApiServices.CloudValue[]) => void): void;
    /** 注册轨道动画开始时的回调，接收轨道索引和动画名。 */
    static SpineInstanceSetStartListener(receiver: ApiRendering.SpineInstance, callback: (this: void, ...args: ApiServices.CloudValue[]) => void): void;
    /** 注册轨道动画结束时的回调，接收轨道索引和动画名。 */
    static SpineInstanceSetEndListener(receiver: ApiRendering.SpineInstance, callback: (this: void, ...args: ApiServices.CloudValue[]) => void): void;
    /** 注册轨道条目释放时的回调，接收轨道索引和动画名。 */
    static SpineInstanceSetDisposeListener(receiver: ApiRendering.SpineInstance, callback: (this: void, ...args: ApiServices.CloudValue[]) => void): void;
    /** 接收动画时间线事件，包括轨道、事件名和整数、浮点、字符串参数。 */
    static SpineInstanceSetEventListener(receiver: ApiRendering.SpineInstance, callback: (this: void, ...args: ApiServices.CloudValue[]) => void): void;
}
