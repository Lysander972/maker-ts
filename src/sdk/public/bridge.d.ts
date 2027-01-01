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
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class JsonCodec {
    private constructor();
    static encode(value: ApiServices.CloudValue): string;
    static decode(text: string): ApiServices.CloudValue;
    static nullValue(): ApiServices.CloudValue;
    static get moduleName(): string;
    static get version(): string;
}
export declare class NativeType {
    private constructor();
    static typeName(value: ApiServices.CloudValue): string;
    static cast(value: ApiServices.CloudValue, typeName: string): ApiServices.CloudValue;
}
export declare class Coroutine {
    private constructor();
    static start(callback: (this: void) => void): [boolean, ApiServices.CloudValue];
    static sleep(time: number): ApiServices.CloudValue;
    static update(step: number): void;
    static waitEvent(event: string): ApiServices.CloudValue;
    static sendEvent(event: string): void;
}
export declare function FileGetHandle(receiver: ApiResources.FileInstance): ApiServices.CloudValue;
export declare function readTexture2DRenderSurface(receiver: ApiResources.Texture2DInstance): ApiRendering.RenderSurfaceInstance;
export declare function Texture2DGetRenderSurface(receiver: ApiResources.Texture2DInstance): ApiRendering.RenderSurfaceInstance;
export declare function readAudioListener(receiver: ApiResources.AudioInstance): ApiScene.SoundListenerInstance;
export declare function AudioSetListener(receiver: ApiResources.AudioInstance, listener: ApiScene.SoundListenerInstance): void;
export declare function AudioGetListener(receiver: ApiResources.AudioInstance): ApiScene.SoundListenerInstance;
export declare function AudioGetSoundSources(receiver: ApiResources.AudioInstance): ReadonlyArray<ApiScene.SoundSourceInstance>;
export declare function readMaterialScene(receiver: ApiResources.MaterialInstance): ApiScene.SceneInstance;
export declare function MaterialSetScene(receiver: ApiResources.MaterialInstance, scene: ApiScene.SceneInstance): void;
export declare function MaterialGetScene(receiver: ApiResources.MaterialInstance): ApiScene.SceneInstance;
export declare function ModelGetMorph(receiver: ApiResources.ModelInstance, name: string): ApiValues.ModelMorphValue;
export declare function ModelGetMorphByHash(receiver: ApiResources.ModelInstance, nameHash: ApiMath.StringHashInstance): ApiValues.ModelMorphValue;
export declare function ModelGetMorphAt(receiver: ApiResources.ModelInstance, index: number): ApiValues.ModelMorphValue;
export declare function TextureCubeGetRenderSurface(receiver: ApiResources.TextureCubeInstance, face: number): ApiRendering.RenderSurfaceInstance;
export declare function readJSONValueEmptyArray(receiver: ApiResources.JSONValueInstance): ApiValues.JSONArrayValue;
export declare function readJSONValueEmptyObject(receiver: ApiResources.JSONValueInstance): ApiValues.JSONObjectValue;
export declare function JSONValueSetArray(receiver: ApiResources.JSONValueInstance, value: ApiValues.JSONArrayValue): void;
export declare function JSONValueSetObject(receiver: ApiResources.JSONValueInstance, value: ApiValues.JSONObjectValue): void;
export declare function JSONValueGetArray(receiver: ApiResources.JSONValueInstance): ApiValues.JSONArrayValue;
export declare function JSONValueGetObject(receiver: ApiResources.JSONValueInstance): ApiValues.JSONObjectValue;
export declare function VectorBufferGetData(receiver: ApiResources.VectorBufferInstance): ApiServices.CloudValue;
export declare function VectorBufferGetModifiableData(receiver: ApiResources.VectorBufferInstance): ApiServices.CloudValue;
export declare function readTexture2DArrayRenderSurface(receiver: ApiResources.Texture2DArrayInstance): ApiRendering.RenderSurfaceInstance;
export declare function Texture2DArrayGetRenderSurface(receiver: ApiResources.Texture2DArrayInstance, ...options: [layer?: number]): ApiRendering.RenderSurfaceInstance;
export declare function readAnimationTrackKeyFrames(receiver: ApiResources.AnimationTrackInstance): ReadonlyArray<ApiValues.AnimationKeyFrameValue>;
export declare function AnimationTrackSetKeyFrame(receiver: ApiResources.AnimationTrackInstance, index: number, keyFrame: ApiValues.AnimationKeyFrameValue): void;
export declare function AnimationTrackAddKeyFrame(receiver: ApiResources.AnimationTrackInstance, keyFrame: ApiValues.AnimationKeyFrameValue): void;
export declare function AnimationTrackInsertKeyFrame(receiver: ApiResources.AnimationTrackInstance, index: number, keyFrame: ApiValues.AnimationKeyFrameValue): void;
export declare function AnimationTrackGetKeyFrame(receiver: ApiResources.AnimationTrackInstance, index: number): ApiValues.AnimationKeyFrameValue;
export declare function VariantGet(receiver: ApiResources.VariantInstance, ...options: [typeValue?: string]): ApiServices.CloudValue;
export declare function VariantGetVoidPtr(receiver: ApiResources.VariantInstance, typeValue: string): ApiServices.CloudValue;
export declare function VariantGetPtr(receiver: ApiResources.VariantInstance): ApiPointers.RefCountedInstance;
export declare function WaterViewStateGetBody(receiver: ApiResources.WaterViewStateInstance): ApiScene.WaterBodyInstance;
export declare function PackageFileGetEntry(receiver: ApiResources.PackageFileInstance, fileName: string): ApiValues.PackageEntryValue;
export declare function readBoneNode(receiver: ApiResources.BoneInstance): ApiScene.NodeInstance;
export declare function readNodeOwner(receiver: ApiScene.NodeInstance): ApiServices.ConnectionInstance;
export declare function NodeSetOwner(receiver: ApiScene.NodeInstance, owner: ApiServices.ConnectionInstance): void;
export declare function NodeGetOwner(receiver: ApiScene.NodeInstance): ApiServices.ConnectionInstance;
export declare function NodeLoad(receiver: ApiScene.NodeInstance, source: ApiResources.DeserializerInstance, resolver: ApiValues.SceneResolverValue, ...options: [loadChildren?: boolean, rewriteIDs?: boolean, mode?: number]): boolean;
export declare function NodeLoadXMLWithResolver(receiver: ApiScene.NodeInstance, source: ApiResources.XMLElementInstance, resolver: ApiValues.SceneResolverValue, ...options: [loadChildren?: boolean, rewriteIDs?: boolean, mode?: number]): boolean;
export declare function NodeLoadJSONWithResolver(receiver: ApiScene.NodeInstance, source: ApiResources.JSONValueInstance, resolver: ApiValues.SceneResolverValue, ...options: [loadChildren?: boolean, rewriteIDs?: boolean, mode?: number]): boolean;
export declare function SceneCleanupConnection(receiver: ApiScene.SceneInstance, connection: ApiServices.ConnectionInstance): void;
export declare function readAnimationStateMachineParameterContext(receiver: ApiScene.AnimationStateMachineInstance): ApiPointers.ParameterContextInstance;
export declare function AnimationStateMachineGetParameterContext(receiver: ApiScene.AnimationStateMachineInstance): ApiPointers.ParameterContextInstance;
export declare function AnimationStateMachineSetParameterContext(receiver: ApiScene.AnimationStateMachineInstance, context: ApiPointers.ParameterContextInstance): void;
export declare function BillboardSetGetBillboard(receiver: ApiScene.BillboardSetInstance, index: number): ApiValues.BillboardValue;
export declare function readCharacterComponentControls(receiver: ApiScene.CharacterComponentInstance): ApiServices.ControlsInstance;
export declare function CrowdManagerSetObstacleAvoidanceParams(receiver: ApiScene.CrowdManagerInstance, obstacleAvoidanceType: number, params: ApiValues.CrowdObstacleAvoidanceParamsValue): void;
export declare function CrowdManagerGetObstacleAvoidanceParams(receiver: ApiScene.CrowdManagerInstance, obstacleAvoidanceType: number): ApiValues.CrowdObstacleAvoidanceParamsValue;
export declare function CustomGeometryGetVertex(receiver: ApiScene.CustomGeometryInstance, geometryIndex: number, vertexNum: number): ApiValues.CustomGeometryVertexValue;
export declare function readLuaScriptInstanceScriptFile(receiver: ApiScene.LuaScriptInstanceInstance): ApiValues.LuaFileValue;
export declare function LuaScriptInstanceSetScriptFile(receiver: ApiScene.LuaScriptInstanceInstance, scriptFile: ApiValues.LuaFileValue): void;
export declare function LuaScriptInstanceUnsubscribeFromEventFrom(receiver: ApiScene.LuaScriptInstanceInstance, sender: ApiPointers.EngineObjectInstance, eventName: string): void;
export declare function LuaScriptInstanceUnsubscribeFromEvents(receiver: ApiScene.LuaScriptInstanceInstance, sender: ApiPointers.EngineObjectInstance): void;
export declare function LuaScriptInstanceHasSubscribedToEventFrom(receiver: ApiScene.LuaScriptInstanceInstance, sender: ApiPointers.EngineObjectInstance, eventName: string): boolean;
export declare function LuaScriptInstanceGetScriptFile(receiver: ApiScene.LuaScriptInstanceInstance): ApiValues.LuaFileValue;
export declare function LuaScriptInstanceCreateObjectFromFile(receiver: ApiScene.LuaScriptInstanceInstance, file: ApiValues.LuaFileValue, type: string): boolean;
export declare function RaycastVehicleRegisterObject(receiver: ApiScene.RaycastVehicleInstance, context: ApiScripts.Context): void;
export declare function HttpClientGetContext(receiver: ApiServices.HttpClientInstance): ApiScripts.Context;
export declare function SerializableGetAttributeInfo(receiver: ApiEvents.SerializableInstance, index: number): ApiValues.AttributeInfoValue;
export declare function SpineInstanceSetCompleteListener(receiver: ApiRendering.SpineInstanceInstance, callback: (this: void, ...args: ApiServices.CloudValue[]) => void): void;
export declare function SpineInstanceSetStartListener(receiver: ApiRendering.SpineInstanceInstance, callback: (this: void, ...args: ApiServices.CloudValue[]) => void): void;
export declare function SpineInstanceSetEndListener(receiver: ApiRendering.SpineInstanceInstance, callback: (this: void, ...args: ApiServices.CloudValue[]) => void): void;
export declare function SpineInstanceSetDisposeListener(receiver: ApiRendering.SpineInstanceInstance, callback: (this: void, ...args: ApiServices.CloudValue[]) => void): void;
export declare function SpineInstanceSetEventListener(receiver: ApiRendering.SpineInstanceInstance, callback: (this: void, ...args: ApiServices.CloudValue[]) => void): void;
export declare function NewKawaiiPhysics(context: ApiScripts.Context): ApiScene.KawaiiPhysicsInstance;
export declare function CreateKawaiiPhysics(context: ApiScripts.Context): ApiScene.KawaiiPhysicsInstance;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class VariantFields {
    private static entry;
    private constructor();
    static GetVector2(values: ApiResources.VariantMap, key: string): ApiMath.Vector2Instance;
    static GetVector4(values: ApiResources.VariantMap, key: string): ApiMath.Vector4Instance;
    static GetQuaternion(values: ApiResources.VariantMap, key: string): ApiMath.QuaternionInstance;
    static GetColor(values: ApiResources.VariantMap, key: string): ApiMath.ColorInstance;
    static GetRect(values: ApiResources.VariantMap, key: string): ApiMath.RectInstance;
    static GetIntRect(values: ApiResources.VariantMap, key: string): ApiMath.IntRectInstance;
    static GetIntVector3(values: ApiResources.VariantMap, key: string): ApiMath.IntVector3Instance;
    static GetMatrix3(values: ApiResources.VariantMap, key: string): ApiMath.Matrix3Instance;
    static GetMatrix3x4(values: ApiResources.VariantMap, key: string): ApiMath.Matrix3x4Instance;
    static GetMatrix4(values: ApiResources.VariantMap, key: string): ApiMath.Matrix4Instance;
    static GetResourceRef(values: ApiResources.VariantMap, key: string): ApiResources.ResourceRefInstance;
    static GetResourceRefList(values: ApiResources.VariantMap, key: string): ApiResources.ResourceRefListInstance;
    static GetPtr(values: ApiResources.VariantMap, key: string): ApiPointers.RefCountedInstance;
    static GetVoidPtr(values: ApiResources.VariantMap, key: string, typeName: string): ApiServices.CloudValue;
}
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare function JSONValueFromArray(value: ApiValues.JSONArrayValue): ApiResources.JSONValue;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare function NewJSONValueFromArray(value: ApiValues.JSONArrayValue): ApiResources.JSONValue;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare function JSONValueFromObject(value: ApiValues.JSONObjectValue): ApiResources.JSONValue;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare function NewJSONValueFromObject(value: ApiValues.JSONObjectValue): ApiResources.JSONValue;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare function VariantFromCloudValue(value: ApiServices.CloudValue): ApiResources.Variant;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare function NewVariantFromCloudValue(value: ApiServices.CloudValue): ApiResources.Variant;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare function VariantFromMatrix(value: ApiMath.Matrix4): ApiResources.Variant;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare function NewVariantFromMatrix(value: ApiMath.Matrix4): ApiResources.Variant;
