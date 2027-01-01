import * as ApiResources from './resources.js';
import * as ApiMath from './math.js';
import { Option } from 'static-oop-for-aot';
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class NodeInstance {
    SetVar(key: string, value: ApiResources.Variant): void;
    GetVar(key: string): ApiResources.Variant;
    LookAt(...args: [target: ApiMath.Vector3]): boolean;
    LookAt(...args: [target: ApiMath.Vector3, upAxis: ApiMath.Vector3, space?: number]): boolean;
    RemoveComponentByName(name: string): void;
    SetScaledTransform2D(position: ApiMath.Vector2, rotation: number, scale: ApiMath.Vector2): void;
    SetUniformTransform2D(position: ApiMath.Vector2, rotation: number, scale: number): void;
    SetScaledWorldTransform2D(position: ApiMath.Vector2, rotation: number, scale: ApiMath.Vector2): void;
    SetUniformWorldTransform2D(position: ApiMath.Vector2, rotation: number, scale: number): void;
    LocalVectorToWorld(vector: ApiMath.Vector4): ApiMath.Vector3;
    WorldVectorToLocal(vector: ApiMath.Vector4): ApiMath.Vector3;
    private constructor();
    get ID(): number;
    set ID(value: number);
    get replicated(): boolean;
    get name(): string;
    set name(value: string);
    get parent(): Node;
    set parent(value: Node);
    get scene(): Scene;
    get enabled(): boolean;
    set enabled(value: boolean);
    get enabledSelf(): boolean;
    get position(): ApiMath.Vector3;
    set position(value: ApiMath.Vector3);
    get position2D(): ApiMath.Vector2;
    set position2D(value: ApiMath.Vector2);
    get rotation(): ApiMath.Quaternion;
    set rotation(value: ApiMath.Quaternion);
    get rotation2D(): number;
    set rotation2D(value: number);
    get direction(): ApiMath.Vector3;
    set direction(value: ApiMath.Vector3);
    get up(): ApiMath.Vector3;
    get right(): ApiMath.Vector3;
    get scale(): ApiMath.Vector3;
    set scale(value: ApiMath.Vector3);
    get scale2D(): ApiMath.Vector2;
    set scale2D(value: ApiMath.Vector2);
    get transform(): ApiMath.Matrix3x4;
    set transform(value: ApiMath.Matrix3x4);
    get worldPosition(): ApiMath.Vector3;
    set worldPosition(value: ApiMath.Vector3);
    get worldPosition2D(): ApiMath.Vector2;
    set worldPosition2D(value: ApiMath.Vector2);
    get worldRotation(): ApiMath.Quaternion;
    set worldRotation(value: ApiMath.Quaternion);
    get worldRotation2D(): number;
    set worldRotation2D(value: number);
    get worldDirection(): ApiMath.Vector3;
    set worldDirection(value: ApiMath.Vector3);
    get worldUp(): ApiMath.Vector3;
    get worldRight(): ApiMath.Vector3;
    get worldScale(): ApiMath.Vector3;
    set worldScale(value: ApiMath.Vector3);
    get signedWorldScale(): ApiMath.Vector3;
    get worldScale2D(): ApiMath.Vector2;
    set worldScale2D(value: ApiMath.Vector2);
    get worldTransform(): ApiMath.Matrix3x4;
    get dirty(): boolean;
    get numChildren(): number;
    get numComponents(): number;
    get numNetworkComponents(): number;
    SaveXML(dest: ApiResources.File, ...options: [indentation?: string]): boolean;
    SaveJSON(dest: ApiResources.File, ...options: [indentation?: string]): boolean;
    SetName(name: string): void;
    AddTag(tag: string): void;
    AddTags(tags: string, separator: string): void;
    RemoveTag(tag: string): boolean;
    RemoveAllTags(): void;
    SetPosition(position: ApiMath.Vector3): void;
    SetPosition2D(position: ApiMath.Vector2): void;
    SetPositionXY(x: number, y: number): void;
    SetRotation(rotation: ApiMath.Quaternion): void;
    SetRotation2D(rotation: number): void;
    SetDirection(direction: ApiMath.Vector3): void;
    SetUniformScale(scale: number): void;
    SetScale(scale: ApiMath.Vector3): void;
    SetScale2D(scale: ApiMath.Vector2): void;
    SetScaleXY(x: number, y: number): void;
    SetTransform(position: ApiMath.Vector3, rotation: ApiMath.Quaternion): void;
    SetScaledTransform(position: ApiMath.Vector3, rotation: ApiMath.Quaternion, scale: ApiMath.Vector3): void;
    SetUniformTransform(position: ApiMath.Vector3, rotation: ApiMath.Quaternion, scale: number): void;
    SetTransformMatrix(transform: ApiMath.Matrix3x4): void;
    SetTransform2D(position: ApiMath.Vector2, rotation: number): void;
    SetWorldPosition(position: ApiMath.Vector3): void;
    SetWorldPosition2D(position: ApiMath.Vector2): void;
    SetWorldPositionXY(x: number, y: number): void;
    SetWorldRotation(rotation: ApiMath.Quaternion): void;
    SetWorldRotation2D(rotation: number): void;
    SetWorldDirection(direction: ApiMath.Vector3): void;
    SetUniformWorldScale(scale: number): void;
    SetWorldScale(scale: ApiMath.Vector3): void;
    SetWorldScale2D(scale: ApiMath.Vector2): void;
    SetWorldScaleXY(x: number, y: number): void;
    SetWorldTransform(position: ApiMath.Vector3, rotation: ApiMath.Quaternion): void;
    SetScaledWorldTransform(position: ApiMath.Vector3, rotation: ApiMath.Quaternion, scale: ApiMath.Vector3): void;
    SetUniformWorldTransform(position: ApiMath.Vector3, rotation: ApiMath.Quaternion, scale: number): void;
    SetWorldTransform2D(position: ApiMath.Vector2, rotation: number): void;
    Translate(delta: ApiMath.Vector3, ...options: [space?: number]): void;
    Translate2D(delta: ApiMath.Vector2, ...options: [space?: number]): void;
    Rotate(delta: ApiMath.Quaternion, ...options: [space?: number]): void;
    Rotate2D(delta: number, ...options: [space?: number]): void;
    RotateAround(point: ApiMath.Vector3, delta: ApiMath.Quaternion, ...options: [space?: number]): void;
    RotateAround2D(point: ApiMath.Vector2, delta: number, ...options: [space?: number]): void;
    Pitch(angle: number, ...options: [space?: number]): void;
    Yaw(angle: number, ...options: [space?: number]): void;
    Roll(angle: number, ...options: [space?: number]): void;
    ScaleUniformly(scale: number): void;
    Scale(scale: ApiMath.Vector3): void;
    Scale2D(scale: ApiMath.Vector2): void;
    SetEnabled(enable: boolean): void;
    SetDeepEnabled(enable: boolean): void;
    ResetDeepEnabled(): void;
    SetEnabledRecursive(enable: boolean): void;
    MarkDirty(): void;
    CreateComponent<T extends keyof ComponentTypes>(type: T, ...options: [mode?: number, id?: number]): ComponentTypes[T];
    GetOrCreateComponent<T extends keyof ComponentTypes>(type: T, ...options: [mode?: number, id?: number]): ComponentTypes[T];
    GetComponent<T extends keyof ComponentTypes>(type: T, ...options: [recursive?: boolean]): ComponentTypes[T];
    GetParentComponent<T extends keyof ComponentTypes>(type: T, ...options: [recursive?: boolean]): ComponentTypes[T];
    GetComponents<T extends keyof ComponentTypes>(type: T, ...options: [recursive?: boolean]): ReadonlyArray<ComponentTypes[T]>;
    CreateChild(...options: [name?: string, mode?: number, id?: number, temporary?: boolean]): Node;
    CreateChildById(id: number, mode: number, ...options: [temporary?: boolean]): Node;
    CreateTemporaryChild(...options: [name?: string, mode?: number, id?: number]): Node;
    AddChild(node: Node, ...options: [index?: number]): void;
    RemoveChild(node: Node): void;
    RemoveAllChildren(): void;
    RemoveChildren(removeReplicated: boolean, removeLocal: boolean, recursive: boolean): void;
    RemoveComponent(component: Component): void;
    RemoveComponents(removeReplicated: boolean, removeLocal: boolean): void;
    RemoveAllComponents(): void;
    ReorderComponent(component: Component, index: number): void;
    Clone(...options: [mode?: number]): Node;
    Remove(): void;
    Dispose(): void;
    SetParent(parent: Node): void;
    AddListener(component: Component): void;
    RemoveListener(component: Component): void;
    CloneComponent(component: Component, ...options: [id?: number]): Component;
    GetID(): number;
    IsReplicated(): boolean;
    GetName(): string;
    GetParent(): Node;
    GetScene(): Scene;
    IsChildOf(node: Node): boolean;
    IsEnabled(): boolean;
    IsEnabledSelf(): boolean;
    GetPosition(): ApiMath.Vector3;
    GetPosition2D(): ApiMath.Vector2;
    GetRotation(): ApiMath.Quaternion;
    GetRotation2D(): number;
    GetDirection(): ApiMath.Vector3;
    GetUp(): ApiMath.Vector3;
    GetRight(): ApiMath.Vector3;
    GetScale(): ApiMath.Vector3;
    GetScale2D(): ApiMath.Vector2;
    GetTransform(): ApiMath.Matrix3x4;
    GetWorldPosition(): ApiMath.Vector3;
    GetWorldPosition2D(): ApiMath.Vector2;
    GetWorldRotation(): ApiMath.Quaternion;
    GetWorldRotation2D(): number;
    GetWorldDirection(): ApiMath.Vector3;
    GetWorldUp(): ApiMath.Vector3;
    GetWorldRight(): ApiMath.Vector3;
    GetWorldScale(): ApiMath.Vector3;
    GetSignedWorldScale(): ApiMath.Vector3;
    GetWorldScale2D(): ApiMath.Vector2;
    GetWorldTransform(): ApiMath.Matrix3x4;
    LocalToWorld(position: ApiMath.Vector3): ApiMath.Vector3;
    LocalToWorld2D(vector: ApiMath.Vector2): ApiMath.Vector2;
    WorldToLocal(position: ApiMath.Vector3): ApiMath.Vector3;
    WorldToLocal2D(vector: ApiMath.Vector2): ApiMath.Vector2;
    IsDirty(): boolean;
    GetNumChildren(...options: [recursive?: boolean]): number;
    GetChild(name: string, ...options: [recursive?: boolean]): Node;
    GetChildByIndex(index: number): Node;
    GetNumComponents(): number;
    GetNumNetworkComponents(): number;
    HasComponent(typeValue: string): boolean;
    GetChildren(...options: [recursive?: boolean]): ReadonlyArray<Node>;
    GetChildrenWithComponent(typeValue: string, ...options: [recursive?: boolean]): ReadonlyArray<Node>;
    LoadJSON(source: ApiResources.JSONValue): boolean;
    AddComponent(component: Component, id: number, mode: number): void;
    HasTag(tag: string): boolean;
    GetChildrenWithTag(tag: string, ...options: [recursive?: boolean]): ReadonlyArray<Node>;
    GetChildrenWithName(tag: string, ...options: [recursive?: boolean]): ReadonlyArray<Node>;
    SetID(id: number): void;
    GetVars(): ApiResources.VariantMap;
    static new(): Node;
    LoadXML(source: ApiResources.XMLElement): boolean;
    get nameHash(): ApiMath.StringHash;
    RemoveComponentsByType(typeValue: string): void;
    CloneComponentByMode(component: Component, mode: number, ...options: [id?: number]): Component;
    GetNameHash(): ApiMath.StringHash;
    GetChildByHash(nameHash: ApiMath.StringHash, ...options: [recursive?: boolean]): Node;
    GetTags(): ReadonlyArray<string>;
    RemoveComponentByHash(typeValue: ApiMath.StringHash): void;
    SetVarByHash(key: ApiMath.StringHash, value: ApiResources.Variant): void;
    HasComponentByHash(typeValue: ApiMath.StringHash): boolean;
    GetVarByHash(key: ApiMath.StringHash): ApiResources.Variant;
}
export type Node = NodeInstance;
export declare function Node(): Node;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class SceneInstance {
    private constructor();
    SetPosition(position: ApiMath.Vector3): void;
    SetRotation(rotation: ApiMath.Quaternion): void;
    SetScale(scale: ApiMath.Vector3): void;
    CreateChild(...options: [name?: string, mode?: number, id?: number, temporary?: boolean]): Node;
    GetPosition(): ApiMath.Vector3;
    GetRotation(): ApiMath.Quaternion;
    GetScale(): ApiMath.Vector3;
    GetChild(name: string, ...options: [recursive?: boolean]): Node;
    GetChildren(...options: [recursive?: boolean]): ReadonlyArray<Node>;
    GetComponent<T extends keyof ComponentTypes>(type: T, ...options: [recursive?: boolean]): ComponentTypes[T];
    get updateEnabled(): boolean;
    set updateEnabled(value: boolean);
    get asyncLoading(): boolean;
    get asyncProgress(): number;
    get asyncLoadMode(): number;
    get fileName(): string;
    get checksum(): number;
    get timeScale(): number;
    set timeScale(value: number);
    get elapsedTime(): number;
    set elapsedTime(value: number);
    get smoothingConstant(): number;
    set smoothingConstant(value: number);
    get snapThreshold(): number;
    set snapThreshold(value: number);
    get asyncLoadingMs(): number;
    set asyncLoadingMs(value: number);
    get threadedUpdate(): boolean;
    get varNamesAttr(): string;
    set varNamesAttr(value: string);
    Load(source: ApiResources.File): boolean;
    Save(dest: ApiResources.File): boolean;
    LoadXML(source: ApiResources.File): boolean;
    SaveXML(dest: ApiResources.File, ...options: [indentation?: string]): boolean;
    LoadJSON(source: ApiResources.File): boolean;
    SaveJSON(dest: ApiResources.File, ...options: [indentation?: string]): boolean;
    Instantiate(source: ApiResources.File, position: ApiMath.Vector3, rotation: ApiMath.Quaternion, ...options: [mode?: number]): Node;
    InstantiateXML(source: ApiResources.File, position: ApiMath.Vector3, rotation: ApiMath.Quaternion, ...options: [mode?: number]): Node;
    InstantiateJSON(source: ApiResources.File, position: ApiMath.Vector3, rotation: ApiMath.Quaternion, ...options: [mode?: number]): Node;
    LoadAsync(file: ApiResources.File, ...options: [mode?: number]): boolean;
    LoadAsyncXML(file: ApiResources.File, ...options: [mode?: number]): boolean;
    StopAsyncLoading(): void;
    Clear(...options: [clearReplicated?: boolean, clearLocal?: boolean]): void;
    SetUpdateEnabled(enable: boolean): void;
    SetTimeScale(scale: number): void;
    SetElapsedTime(time: number): void;
    SetSmoothingConstant(constant: number): void;
    SetSnapThreshold(threshold: number): void;
    SetAsyncLoadingMs(ms: number): void;
    GetNode(id: number): Node;
    IsReplicatedID(id: number): boolean;
    IsUpdateEnabled(): boolean;
    IsAsyncLoading(): boolean;
    GetAsyncProgress(): number;
    GetAsyncLoadMode(): number;
    GetFileName(): string;
    GetChecksum(): number;
    GetTimeScale(): number;
    GetElapsedTime(): number;
    GetSmoothingConstant(): number;
    GetSnapThreshold(): number;
    GetAsyncLoadingMs(): number;
    Update(timeStep: number): void;
    BeginThreadedUpdate(): void;
    EndThreadedUpdate(): void;
    DelayedMarkedDirty(component: Component): void;
    IsThreadedUpdate(): boolean;
    GetFreeNodeID(mode: number): number;
    GetFreeComponentID(mode: number): number;
    NodeAdded(node: Node): void;
    NodeRemoved(node: Node): void;
    ComponentAdded(component: Component): void;
    ComponentRemoved(component: Component): void;
    SetVarNamesAttr(value: string): void;
    GetVarNamesAttr(): string;
    PrepareNetworkUpdate(): void;
    MarkNetworkUpdate(node: Node): void;
    MarkReplicationDirty(node: Node): void;
    GetNodesWithTag(tag: string): ReadonlyArray<Node>;
    GetWaterWorld(): WaterWorld;
    static new(): Scene;
    LoadByFileName(fileName: string): boolean;
    SaveByFileName(fileName: string): boolean;
    LoadXMLByXMLElement(source: ApiResources.XMLElement): boolean;
    LoadXMLByFileName(fileName: string): boolean;
    LoadJSONByFileName(fileName: string): boolean;
    SaveXMLByFileName(fileName: string, ...options: [indentation?: string]): boolean;
    SaveJSONByFileName(fileName: string, ...options: [indentation?: string]): boolean;
    InstantiateByFileName(fileName: string, position: ApiMath.Vector3, rotation: ApiMath.Quaternion, ...options: [mode?: number]): Node;
    InstantiateXMLByFileName(fileName: string, position: ApiMath.Vector3, rotation: ApiMath.Quaternion, ...options: [mode?: number]): Node;
    InstantiateXMLByXMLElement(source: ApiResources.XMLElement, position: ApiMath.Vector3, rotation: ApiMath.Quaternion, ...options: [mode?: number]): Node;
    InstantiateJSONByFileName(fileName: string, position: ApiMath.Vector3, rotation: ApiMath.Quaternion, ...options: [mode?: number]): Node;
    LoadAsyncByFileName(fileName: string, ...options: [mode?: number]): boolean;
    LoadAsyncXMLByFileName(fileName: string, ...options: [mode?: number]): boolean;
    GetVarName(hash: string): string;
    MarkNetworkUpdateByComponent(component: Component): void;
}
export type Scene = SceneInstance;
export declare function Scene(): Scene;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class CameraInstance {
    private constructor();
    get farClip(): number;
    set farClip(value: number);
    get nearClip(): number;
    set nearClip(value: number);
    get fov(): number;
    set fov(value: number);
    get orthoSize(): number;
    set orthoSize(value: number);
    get aspectRatio(): number;
    set aspectRatio(value: number);
    get zoom(): number;
    set zoom(value: number);
    get lodBias(): number;
    set lodBias(value: number);
    get viewMask(): number;
    set viewMask(value: number);
    get viewOverrideFlags(): number;
    set viewOverrideFlags(value: number);
    get fillMode(): number;
    set fillMode(value: number);
    get orthographic(): boolean;
    set orthographic(value: boolean);
    get autoAspectRatio(): boolean;
    set autoAspectRatio(value: boolean);
    get frustum(): ApiMath.Frustum;
    get projection(): ApiMath.Matrix4;
    set projection(value: ApiMath.Matrix4);
    get gpuProjection(): ApiMath.Matrix4;
    get view(): ApiMath.Matrix3x4;
    get halfViewSize(): number;
    get viewSpaceFrustum(): ApiMath.Frustum;
    get projectionOffset(): ApiMath.Vector2;
    set projectionOffset(value: ApiMath.Vector2);
    get useReflection(): boolean;
    set useReflection(value: boolean);
    get reflectionPlane(): ApiMath.Plane;
    set reflectionPlane(value: ApiMath.Plane);
    get useClipping(): boolean;
    set useClipping(value: boolean);
    get clipPlane(): ApiMath.Plane;
    set clipPlane(value: ApiMath.Plane);
    get reverseZ(): boolean;
    set reverseZ(value: boolean);
    get projectionValid(): boolean;
    get effectiveWorldTransform(): ApiMath.Matrix3x4;
    SetNearClip(nearClip: number): void;
    SetFarClip(farClip: number): void;
    SetFov(fov: number): void;
    SetOrthoSize(orthoSize: number): void;
    SetOrthoDimensions(orthoSize: ApiMath.Vector2): void;
    SetAspectRatio(aspectRatio: number): void;
    SetFillMode(mode: number): void;
    SetZoom(zoom: number): void;
    SetLodBias(bias: number): void;
    SetViewMask(mask: number): void;
    SetViewOverrideFlags(flags: number): void;
    SetOrthographic(enable: boolean): void;
    SetAutoAspectRatio(enable: boolean): void;
    SetProjectionOffset(offset: ApiMath.Vector2): void;
    SetUseReflection(enable: boolean): void;
    SetReflectionPlane(reflectionPlane: ApiMath.Plane): void;
    SetUseClipping(enable: boolean): void;
    SetClipPlane(clipPlane: ApiMath.Plane): void;
    SetProjection(projection: ApiMath.Matrix4): void;
    SetReverseZ(enable: boolean): void;
    GetFarClip(): number;
    GetNearClip(): number;
    GetFov(): number;
    GetOrthoSize(): number;
    GetAspectRatio(): number;
    GetZoom(): number;
    GetLodBias(): number;
    GetViewMask(): number;
    GetViewOverrideFlags(): number;
    GetFillMode(): number;
    IsOrthographic(): boolean;
    GetAutoAspectRatio(): boolean;
    GetFrustum(): ApiMath.Frustum;
    GetProjection(): ApiMath.Matrix4;
    GetGPUProjection(): ApiMath.Matrix4;
    GetView(): ApiMath.Matrix3x4;
    GetFrustumSize(near: ApiMath.Vector3, far: ApiMath.Vector3): void;
    GetHalfViewSize(): number;
    GetSplitFrustum(nearClip: number, farClip: number): ApiMath.Frustum;
    GetViewSpaceFrustum(): ApiMath.Frustum;
    GetViewSpaceSplitFrustum(nearClip: number, farClip: number): ApiMath.Frustum;
    GetScreenRay(x: number, y: number): ApiMath.Ray;
    WorldToScreenPoint(worldPos: ApiMath.Vector3): ApiMath.Vector2;
    ScreenToWorldPoint(screenPos: ApiMath.Vector3): ApiMath.Vector3;
    GetProjectionOffset(): ApiMath.Vector2;
    GetUseReflection(): boolean;
    GetReflectionPlane(): ApiMath.Plane;
    GetUseClipping(): boolean;
    GetClipPlane(): ApiMath.Plane;
    GetReverseZ(): boolean;
    UseReverseZ(): boolean;
    GetFarthestDepthValue(): number;
    GetDistance(worldPos: ApiMath.Vector3): number;
    GetDistanceSquared(worldPos: ApiMath.Vector3): number;
    GetLodDistance(distance: number, scale: number, bias: number): number;
    IsProjectionValid(): boolean;
    GetEffectiveWorldTransform(): ApiMath.Matrix3x4;
}
export type Camera = CameraInstance;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class LightInstance {
    private constructor();
    get lightType(): number;
    set lightType(value: number);
    get perVertex(): boolean;
    set perVertex(value: boolean);
    get color(): ApiMath.Color;
    set color(value: ApiMath.Color);
    get temperature(): number;
    set temperature(value: number);
    get useTemperature(): boolean;
    set useTemperature(value: boolean);
    get perPixelAtmosphereTransmittance(): boolean;
    set perPixelAtmosphereTransmittance(value: boolean);
    get atmosphereSunDiskColorScale(): ApiMath.Color;
    set atmosphereSunDiskColorScale(value: ApiMath.Color);
    get radius(): number;
    set radius(value: number);
    get softRadius(): number;
    set softRadius(value: number);
    get length(): number;
    set length(value: number);
    get sourceAngle(): number;
    set sourceAngle(value: number);
    get sourceWidth(): number;
    set sourceWidth(value: number);
    get sourceHeight(): number;
    set sourceHeight(value: number);
    get barnDoorAngle(): number;
    set barnDoorAngle(value: number);
    get barnDoorLength(): number;
    set barnDoorLength(value: number);
    get usePhysicalValues(): boolean;
    set usePhysicalValues(value: boolean);
    get specularIntensity(): number;
    set specularIntensity(value: number);
    get brightness(): number;
    set brightness(value: number);
    get range(): number;
    set range(value: number);
    get fov(): number;
    set fov(value: number);
    get aspectRatio(): number;
    set aspectRatio(value: number);
    get fadeDistance(): number;
    set fadeDistance(value: number);
    get shadowFadeDistance(): number;
    set shadowFadeDistance(value: number);
    get temporalShadows(): boolean;
    set temporalShadows(value: boolean);
    get temporalShadowIntervals(): ApiMath.Vector4;
    set temporalShadowIntervals(value: ApiMath.Vector4);
    get temporalShadowPadding(): number;
    set temporalShadowPadding(value: number);
    get temporalShadowBlend(): number;
    set temporalShadowBlend(value: number);
    get temporalShadowDynamicDirty(): boolean;
    set temporalShadowDynamicDirty(value: boolean);
    get affectVolumetricFog(): boolean;
    set affectVolumetricFog(value: boolean);
    get volumetricFogIntensity(): number;
    set volumetricFogIntensity(value: number);
    get volumetricFogShadows(): boolean;
    set volumetricFogShadows(value: boolean);
    get shadowIntensity(): number;
    set shadowIntensity(value: number);
    get shadowResolution(): number;
    set shadowResolution(value: number);
    get shadowNearFarRatio(): number;
    set shadowNearFarRatio(value: number);
    get shadowMaxExtrusion(): number;
    set shadowMaxExtrusion(value: number);
    get rampTexture(): ApiResources.Texture;
    set rampTexture(value: ApiResources.Texture);
    get shapeTexture(): ApiResources.Texture;
    set shapeTexture(value: ApiResources.Texture);
    get lightFunctionMaterial(): ApiResources.Material;
    set lightFunctionMaterial(value: ApiResources.Material);
    get lightFunctionExtent(): number;
    set lightFunctionExtent(value: number);
    get lightFunctionResolution(): number;
    set lightFunctionResolution(value: number);
    get lightFunctionColored(): boolean;
    set lightFunctionColored(value: boolean);
    get lightFunctionDisabledBrightness(): number;
    set lightFunctionDisabledBrightness(value: number);
    get frustum(): ApiMath.Frustum;
    get numShadowSplits(): number;
    get negative(): boolean;
    get effectiveColor(): ApiMath.Color;
    get effectiveSpecularIntensity(): number;
    get punctualLight(): boolean;
    set punctualLight(value: boolean);
    get innerConeAngle(): number;
    set innerConeAngle(value: number);
    get outerConeAngle(): number;
    set outerConeAngle(value: number);
    SetLightType(typeValue: number): void;
    SetPerVertex(enable: boolean): void;
    SetColor(color: ApiMath.Color): void;
    SetTemperature(temperature: number): void;
    SetUseTemperature(enable: boolean): void;
    SetPerPixelAtmosphereTransmittance(enable: boolean): void;
    SetAtmosphereSunDiskColorScale(color: ApiMath.Color): void;
    SetRadius(redius: number): void;
    SetSoftRadius(radius: number): void;
    SetLength(length: number): void;
    SetSourceAngle(angle: number): void;
    SetSourceWidth(width: number): void;
    SetSourceHeight(height: number): void;
    SetBarnDoorAngle(angle: number): void;
    SetBarnDoorLength(length: number): void;
    SetUsePhysicalValues(enable: boolean): void;
    SetSpecularIntensity(intensity: number): void;
    SetBrightness(brightness: number): void;
    SetRange(range: number): void;
    SetFov(fov: number): void;
    SetAspectRatio(aspectRatio: number): void;
    SetFadeDistance(distance: number): void;
    SetShadowFadeDistance(distance: number): void;
    SetTemporalShadows(enable: boolean): void;
    GetTemporalShadows(): boolean;
    SetTemporalShadowIntervals(intervals: ApiMath.Vector4): void;
    GetTemporalShadowIntervals(): ApiMath.Vector4;
    SetTemporalShadowPadding(padding: number): void;
    GetTemporalShadowPadding(): number;
    SetTemporalShadowBlend(blend: number): void;
    GetTemporalShadowBlend(): number;
    SetTemporalShadowDynamicDirty(enable: boolean): void;
    GetTemporalShadowDynamicDirty(): boolean;
    SetTemporalShadowStaticMargin(margin: number): void;
    GetTemporalShadowStaticMargin(): number;
    InvalidateTemporalShadows(): void;
    SetAffectVolumetricFog(enable: boolean): void;
    GetAffectVolumetricFog(): boolean;
    SetVolumetricFogIntensity(intensity: number): void;
    GetVolumetricFogIntensity(): number;
    SetVolumetricFogShadows(enable: boolean): void;
    GetVolumetricFogShadows(): boolean;
    SetShadowIntensity(intensity: number): void;
    SetShadowResolution(resolution: number): void;
    SetShadowNearFarRatio(nearFarRatio: number): void;
    SetShadowMaxExtrusion(extrusion: number): void;
    SetRampTexture(texture: ApiResources.Texture): void;
    SetShapeTexture(texture: ApiResources.Texture): void;
    SetLightFunctionMaterial(material: ApiResources.Material): void;
    SetLightFunctionExtent(extent: number): void;
    SetLightFunctionResolution(resolution: number): void;
    SetLightFunctionColored(colored: boolean): void;
    SetLightFunctionDisabledBrightness(brightness: number): void;
    GetLightType(): number;
    GetPerVertex(): boolean;
    GetColor(): ApiMath.Color;
    GetTemperature(): number;
    GetUseTemperature(): boolean;
    GetPerPixelAtmosphereTransmittance(): boolean;
    GetAtmosphereSunDiskColorScale(): ApiMath.Color;
    GetRadius(): number;
    GetSoftRadius(): number;
    GetLength(): number;
    GetSourceAngle(): number;
    GetSourceWidth(): number;
    GetSourceHeight(): number;
    GetBarnDoorAngle(): number;
    GetBarnDoorLength(): number;
    GetUsePhysicalValues(): boolean;
    GetSpecularIntensity(): number;
    GetBrightness(): number;
    GetEffectiveColor(): ApiMath.Color;
    GetColorFromTemperature(): ApiMath.Color;
    GetEffectiveSpecularIntensity(): number;
    GetRange(): number;
    GetFov(): number;
    GetAspectRatio(): number;
    GetFadeDistance(): number;
    GetShadowFadeDistance(): number;
    GetShadowIntensity(): number;
    GetShadowResolution(): number;
    GetShadowNearFarRatio(): number;
    GetShadowMaxExtrusion(): number;
    GetRampTexture(): ApiResources.Texture;
    GetShapeTexture(): ApiResources.Texture;
    GetLightFunctionMaterial(): ApiResources.Material;
    GetLightFunctionExtent(): number;
    GetLightFunctionResolution(): number;
    GetLightFunctionColored(): boolean;
    GetLightFunctionDisabledBrightness(): number;
    GetFrustum(): ApiMath.Frustum;
    GetNumShadowSplits(): number;
    IsNegative(): boolean;
    SetStatic(flag: boolean): void;
    SetPunctualLight(f: boolean): void;
    GetPunctualLight(): boolean;
    SetInnerConeAngle(angle: number): void;
    SetOuterConeAngle(angle: number): void;
    GetInnerConeAngle(): number;
    GetOuterConeAngle(): number;
    get shadowBias(): ApiResources.BiasParameters;
    get shadowCascade(): ApiResources.CascadeParameters;
    get shadowFocus(): ApiResources.FocusParameters;
    SetShadowBias(parameters: ApiResources.BiasParameters): void;
    SetShadowCascade(parameters: ApiResources.CascadeParameters): void;
    SetShadowFocus(parameters: ApiResources.FocusParameters): void;
    GetShadowBias(): ApiResources.BiasParameters;
    GetShadowCascade(): ApiResources.CascadeParameters;
    GetShadowFocus(): ApiResources.FocusParameters;
}
export type Light = LightInstance;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class ComponentInstance {
    private constructor();
    get ID(): number;
    get replicated(): boolean;
    get enabled(): boolean;
    set enabled(value: boolean);
    get enabledEffective(): boolean;
    get node(): Node;
    get scene(): Scene;
    SetEnabled(enable: boolean): void;
    Remove(): void;
    Dispose(): void;
    GetID(): number;
    IsReplicated(): boolean;
    GetNode(): Node;
    GetScene(): Scene;
    IsEnabled(): boolean;
    IsEnabledEffective(): boolean;
    DrawDebugGeometry(debug: DebugRenderer, depthTest: boolean): void;
    GetComponent<T extends keyof ComponentTypes>(type: T): ComponentTypes[T];
}
export type Component = ComponentInstance;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class StaticModelInstance {
    private constructor();
    get model(): ApiResources.Model;
    set model(value: ApiResources.Model);
    get material(): ApiResources.Material;
    set material(value: ApiResources.Material);
    get boundingBox(): ApiMath.BoundingBox;
    get numGeometries(): number;
    get occlusionLodLevel(): number;
    set occlusionLodLevel(value: number);
    get useInstanceColor(): boolean;
    get instanceColor(): ApiMath.Color;
    set instanceColor(value: ApiMath.Color);
    get useInstanceCustomData(): boolean;
    get instanceCustomData(): ApiMath.Vector4;
    set instanceCustomData(value: ApiMath.Vector4);
    SetModel(model: ApiResources.Model): void;
    SetMaterial(material: ApiResources.Material): void;
    SetOcclusionLodLevel(level: number): void;
    ApplyMaterialList(...options: [fileName?: string]): void;
    GetModel(): ApiResources.Model;
    GetNumGeometries(): number;
    GetMaterial(): ApiResources.Material;
    GetOcclusionLodLevel(): number;
    IsInside(point: ApiMath.Vector3): boolean;
    IsInsideLocal(point: ApiMath.Vector3): boolean;
    SetInstanceColor(color: ApiMath.Color): void;
    GetInstanceColor(): ApiMath.Color;
    SetInstanceCustomData(data: ApiMath.Vector4): void;
    GetInstanceCustomData(): ApiMath.Vector4;
    SetMaterialByIndexAndMaterial(index: number, material: ApiResources.Material): boolean;
    GetMaterialByIndex(index: number): ApiResources.Material;
}
export type StaticModel = StaticModelInstance;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class AnimatedModelInstance {
    private constructor();
    get model(): ApiResources.Model;
    set model(value: ApiResources.Model);
    get numAnimationStates(): number;
    get animationLodBias(): number;
    set animationLodBias(value: number);
    get updateInvisible(): boolean;
    set updateInvisible(value: boolean);
    get numMorphs(): number;
    get master(): boolean;
    SetModel(model: ApiResources.Model): void;
    RemoveAnimationState(animation: ApiResources.Animation): void;
    RemoveAllAnimationStates(): void;
    SetAnimationLodBias(bias: number): void;
    SetUpdateInvisible(enable: boolean): void;
    SetMorphWeight(name: string, weight: number): void;
    ResetMorphWeights(): void;
    GetNumAnimationStates(): number;
    GetAnimationLodBias(): number;
    GetUpdateInvisible(): boolean;
    GetNumMorphs(): number;
    GetMorphWeight(name: string): number;
    IsMaster(): boolean;
    UpdateBoneBoundingBox(): void;
    get skeleton(): ApiResources.Skeleton;
    AddAnimationState(animation: ApiResources.Animation): AnimationState;
    GetSkeleton(): ApiResources.Skeleton;
    RemoveAnimationStateByAnimationName(animationName: string): void;
    RemoveAnimationStateByAnimationState(state: AnimationState): void;
    RemoveAnimationStateByIndex(index: number): void;
    GetAnimationState(animation: ApiResources.Animation): AnimationState;
    GetAnimationStateByAnimationName(animationName: string): AnimationState;
    GetAnimationStateByIndex(index: number): AnimationState;
    RemoveAnimationStateByHash(animationNameHash: ApiMath.StringHash): void;
    SetMorphWeightByHash(nameHash: ApiMath.StringHash, weight: number): void;
    SetMorphWeightByIndex(index: number, weight: number): void;
    GetAnimationStateByHash(animationNameHash: ApiMath.StringHash): AnimationState;
    GetMorphWeightByHash(nameHash: ApiMath.StringHash): number;
    GetMorphWeightByIndex(index: number): number;
}
export type AnimatedModel = AnimatedModelInstance;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class RigidBodyInstance {
    private constructor();
    get physicsWorld(): PhysicsWorld;
    get mass(): number;
    set mass(value: number);
    get position(): ApiMath.Vector3;
    set position(value: ApiMath.Vector3);
    get rotation(): ApiMath.Quaternion;
    set rotation(value: ApiMath.Quaternion);
    get linearVelocity(): ApiMath.Vector3;
    set linearVelocity(value: ApiMath.Vector3);
    get linearFactor(): ApiMath.Vector3;
    set linearFactor(value: ApiMath.Vector3);
    get linearRestThreshold(): number;
    set linearRestThreshold(value: number);
    get linearDamping(): number;
    set linearDamping(value: number);
    get angularVelocity(): ApiMath.Vector3;
    set angularVelocity(value: ApiMath.Vector3);
    get angularFactor(): ApiMath.Vector3;
    set angularFactor(value: ApiMath.Vector3);
    get angularRestThreshold(): number;
    set angularRestThreshold(value: number);
    get angularDamping(): number;
    set angularDamping(value: number);
    get friction(): number;
    set friction(value: number);
    get anisotropicFriction(): ApiMath.Vector3;
    set anisotropicFriction(value: ApiMath.Vector3);
    get rollingFriction(): number;
    set rollingFriction(value: number);
    get restitution(): number;
    set restitution(value: number);
    get contactProcessingThreshold(): number;
    set contactProcessingThreshold(value: number);
    get ccdRadius(): number;
    set ccdRadius(value: number);
    get ccdMotionThreshold(): number;
    set ccdMotionThreshold(value: number);
    get useGravity(): boolean;
    set useGravity(value: boolean);
    get gravityOverride(): ApiMath.Vector3;
    set gravityOverride(value: ApiMath.Vector3);
    get centerOfMass(): ApiMath.Vector3;
    get kinematic(): boolean;
    set kinematic(value: boolean);
    get trigger(): boolean;
    set trigger(value: boolean);
    get active(): boolean;
    get collisionLayer(): number;
    set collisionLayer(value: number);
    get collisionMask(): number;
    set collisionMask(value: number);
    get collisionEventMode(): number;
    set collisionEventMode(value: number);
    SetMass(mass: number): void;
    SetPosition(position: ApiMath.Vector3): void;
    SetRotation(rotation: ApiMath.Quaternion): void;
    SetTransform(position: ApiMath.Vector3, rotation: ApiMath.Quaternion): void;
    SetLinearVelocity(velocity: ApiMath.Vector3): void;
    SetLinearFactor(factor: ApiMath.Vector3): void;
    SetLinearRestThreshold(threshold: number): void;
    SetLinearDamping(damping: number): void;
    SetAngularVelocity(angularVelocity: ApiMath.Vector3): void;
    SetAngularFactor(factor: ApiMath.Vector3): void;
    SetAngularRestThreshold(threshold: number): void;
    SetAngularDamping(factor: number): void;
    SetFriction(friction: number): void;
    SetAnisotropicFriction(friction: ApiMath.Vector3): void;
    SetRollingFriction(friction: number): void;
    SetRestitution(restitution: number): void;
    SetContactProcessingThreshold(threshold: number): void;
    SetCcdRadius(radius: number): void;
    SetCcdMotionThreshold(threshold: number): void;
    SetUseGravity(enable: boolean): void;
    SetGravityOverride(gravity: ApiMath.Vector3): void;
    SetKinematic(enable: boolean): void;
    SetTrigger(enable: boolean): void;
    SetCollisionLayer(layer: number): void;
    SetCollisionMask(mask: number): void;
    SetCollisionLayerAndMask(layer: number, mask: number): void;
    SetCollisionEventMode(mode: number): void;
    DisableMassUpdate(): void;
    EnableMassUpdate(): void;
    ApplyForce(force: ApiMath.Vector3): void;
    ApplyTorque(torque: ApiMath.Vector3): void;
    ApplyImpulse(impulse: ApiMath.Vector3): void;
    ApplyTorqueImpulse(torque: ApiMath.Vector3): void;
    ResetForces(): void;
    Activate(): void;
    ReAddBodyToWorld(): void;
    GetPhysicsWorld(): PhysicsWorld;
    GetMass(): number;
    GetPosition(): ApiMath.Vector3;
    GetRotation(): ApiMath.Quaternion;
    GetLinearVelocity(): ApiMath.Vector3;
    GetLinearFactor(): ApiMath.Vector3;
    GetVelocityAtPoint(position: ApiMath.Vector3): ApiMath.Vector3;
    GetLinearRestThreshold(): number;
    GetLinearDamping(): number;
    GetAngularVelocity(): ApiMath.Vector3;
    GetAngularFactor(): ApiMath.Vector3;
    GetAngularRestThreshold(): number;
    GetAngularDamping(): number;
    GetFriction(): number;
    GetAnisotropicFriction(): ApiMath.Vector3;
    GetRollingFriction(): number;
    GetRestitution(): number;
    GetContactProcessingThreshold(): number;
    GetCcdRadius(): number;
    GetCcdMotionThreshold(): number;
    GetUseGravity(): boolean;
    GetGravityOverride(): ApiMath.Vector3;
    GetCenterOfMass(): ApiMath.Vector3;
    IsKinematic(): boolean;
    IsTrigger(): boolean;
    IsActive(): boolean;
    GetCollisionLayer(): number;
    GetCollisionMask(): number;
    GetCollisionEventMode(): number;
    static new(): RigidBody;
    ApplyForceByVector3(force: ApiMath.Vector3, position: ApiMath.Vector3): void;
    ApplyImpulseByVector3(impulse: ApiMath.Vector3, position: ApiMath.Vector3): void;
}
export type RigidBody = RigidBodyInstance;
export declare function RigidBody(): RigidBody;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class CollisionShapeInstance {
    private constructor();
    get physicsWorld(): PhysicsWorld;
    get shapeType(): number;
    set shapeType(value: number);
    get size(): ApiMath.Vector3;
    set size(value: ApiMath.Vector3);
    get position(): ApiMath.Vector3;
    set position(value: ApiMath.Vector3);
    get rotation(): ApiMath.Quaternion;
    set rotation(value: ApiMath.Quaternion);
    get margin(): number;
    set margin(value: number);
    get model(): ApiResources.Model;
    set model(value: ApiResources.Model);
    get lodLevel(): number;
    set lodLevel(value: number);
    get worldBoundingBox(): ApiMath.BoundingBox;
    SetTerrain(...options: [lodLevel?: number]): void;
    SetShapeType(typeValue: number): void;
    SetSize(size: ApiMath.Vector3): void;
    SetPosition(position: ApiMath.Vector3): void;
    SetRotation(rotation: ApiMath.Quaternion): void;
    SetTransform(position: ApiMath.Vector3, rotation: ApiMath.Quaternion): void;
    SetMargin(margin: number): void;
    SetModel(model: ApiResources.Model): void;
    SetLodLevel(lodLevel: number): void;
    GetPhysicsWorld(): PhysicsWorld;
    GetShapeType(): number;
    GetSize(): ApiMath.Vector3;
    GetPosition(): ApiMath.Vector3;
    GetRotation(): ApiMath.Quaternion;
    GetMargin(): number;
    GetModel(): ApiResources.Model;
    GetLodLevel(): number;
    GetWorldBoundingBox(): ApiMath.BoundingBox;
    get modelAttr(): ApiResources.ResourceRef;
    static new(): CollisionShape;
    SetBox(...args: [size: ApiMath.Vector3]): void;
    SetBox(...args: [size: ApiMath.Vector3, position: ApiMath.Vector3]): void;
    SetBox(...args: [size: ApiMath.Vector3, position: ApiMath.Vector3, rotation: ApiMath.Quaternion]): void;
    SetSphere(...args: [diameter: number]): void;
    SetSphere(...args: [diameter: number, position: ApiMath.Vector3]): void;
    SetSphere(...args: [diameter: number, position: ApiMath.Vector3, rotation: ApiMath.Quaternion]): void;
    SetStaticPlane(...args: []): void;
    SetStaticPlane(...args: [position: ApiMath.Vector3]): void;
    SetStaticPlane(...args: [position: ApiMath.Vector3, rotation: ApiMath.Quaternion]): void;
    SetCylinder(...args: [diameter: number, height: number]): void;
    SetCylinder(...args: [diameter: number, height: number, position: ApiMath.Vector3]): void;
    SetCylinder(...args: [
        diameter: number,
        height: number,
        position: ApiMath.Vector3,
        rotation: ApiMath.Quaternion
    ]): void;
    SetCapsule(...args: [diameter: number, height: number]): void;
    SetCapsule(...args: [diameter: number, height: number, position: ApiMath.Vector3]): void;
    SetCapsule(...args: [
        diameter: number,
        height: number,
        position: ApiMath.Vector3,
        rotation: ApiMath.Quaternion
    ]): void;
    SetCone(...args: [diameter: number, height: number]): void;
    SetCone(...args: [diameter: number, height: number, position: ApiMath.Vector3]): void;
    SetCone(...args: [
        diameter: number,
        height: number,
        position: ApiMath.Vector3,
        rotation: ApiMath.Quaternion
    ]): void;
    SetTriangleMesh(...args: [model: ApiResources.Model]): void;
    SetTriangleMesh(...args: [model: ApiResources.Model, lodLevel: number]): void;
    SetTriangleMesh(...args: [model: ApiResources.Model, lodLevel: number, scale: ApiMath.Vector3]): void;
    SetTriangleMesh(...args: [
        model: ApiResources.Model,
        lodLevel: number,
        scale: ApiMath.Vector3,
        position: ApiMath.Vector3
    ]): void;
    SetTriangleMesh(...args: [
        model: ApiResources.Model,
        lodLevel: number,
        scale: ApiMath.Vector3,
        position: ApiMath.Vector3,
        rotation: ApiMath.Quaternion
    ]): void;
    SetCustomTriangleMesh(...args: [custom: CustomGeometry]): void;
    SetCustomTriangleMesh(...args: [custom: CustomGeometry, scale: ApiMath.Vector3]): void;
    SetCustomTriangleMesh(...args: [custom: CustomGeometry, scale: ApiMath.Vector3, position: ApiMath.Vector3]): void;
    SetCustomTriangleMesh(...args: [
        custom: CustomGeometry,
        scale: ApiMath.Vector3,
        position: ApiMath.Vector3,
        rotation: ApiMath.Quaternion
    ]): void;
    SetConvexHull(...args: [model: ApiResources.Model]): void;
    SetConvexHull(...args: [model: ApiResources.Model, lodLevel: number]): void;
    SetConvexHull(...args: [model: ApiResources.Model, lodLevel: number, scale: ApiMath.Vector3]): void;
    SetConvexHull(...args: [
        model: ApiResources.Model,
        lodLevel: number,
        scale: ApiMath.Vector3,
        position: ApiMath.Vector3
    ]): void;
    SetConvexHull(...args: [
        model: ApiResources.Model,
        lodLevel: number,
        scale: ApiMath.Vector3,
        position: ApiMath.Vector3,
        rotation: ApiMath.Quaternion
    ]): void;
    SetCustomConvexHull(...args: [custom: CustomGeometry]): void;
    SetCustomConvexHull(...args: [custom: CustomGeometry, scale: ApiMath.Vector3]): void;
    SetCustomConvexHull(...args: [custom: CustomGeometry, scale: ApiMath.Vector3, position: ApiMath.Vector3]): void;
    SetCustomConvexHull(...args: [
        custom: CustomGeometry,
        scale: ApiMath.Vector3,
        position: ApiMath.Vector3,
        rotation: ApiMath.Quaternion
    ]): void;
}
export type CollisionShape = CollisionShapeInstance;
export declare function CollisionShape(): CollisionShape;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class PhysicsWorldInstance {
    private constructor();
    get gravity(): ApiMath.Vector3;
    set gravity(value: ApiMath.Vector3);
    get maxSubSteps(): number;
    set maxSubSteps(value: number);
    get numIterations(): number;
    set numIterations(value: number);
    get updateEnabled(): boolean;
    set updateEnabled(value: boolean);
    get interpolation(): boolean;
    set interpolation(value: boolean);
    get internalEdge(): boolean;
    set internalEdge(value: boolean);
    get splitImpulse(): boolean;
    set splitImpulse(value: boolean);
    get fps(): number;
    set fps(value: number);
    get maxNetworkAngularVelocity(): number;
    set maxNetworkAngularVelocity(value: number);
    Update(timeStep: number): void;
    UpdateCollisions(): void;
    SetFps(fps: number): void;
    SetGravity(gravity: ApiMath.Vector3): void;
    SetMaxSubSteps(num: number): void;
    SetNumIterations(num: number): void;
    SetUpdateEnabled(enable: boolean): void;
    SetInterpolation(enable: boolean): void;
    SetInternalEdge(enable: boolean): void;
    SetSplitImpulse(enable: boolean): void;
    SetMaxNetworkAngularVelocity(velocity: number): void;
    GetRigidBodies(sphere: ApiMath.Sphere, ...options: [collisionMask?: number]): ReadonlyArray<RigidBody>;
    GetCollidingBodies(body: RigidBody): ReadonlyArray<RigidBody>;
    DrawDebugGeometry(depthTest: boolean): void;
    RemoveCachedGeometry(model: ApiResources.Model): void;
    GetGravity(): ApiMath.Vector3;
    GetMaxSubSteps(): number;
    GetNumIterations(): number;
    IsUpdateEnabled(): boolean;
    GetInterpolation(): boolean;
    GetInternalEdge(): boolean;
    GetSplitImpulse(): boolean;
    GetFps(): number;
    GetMaxNetworkAngularVelocity(): number;
    Raycast(ray: ApiMath.Ray, maxDistance: number, ...options: [collisionMask?: number]): ReadonlyArray<PhysicsRaycastResult>;
    RaycastSingle(ray: ApiMath.Ray, maxDistance: number, ...options: [collisionMask?: number]): PhysicsRaycastResult;
    RaycastSingleSegmented(ray: ApiMath.Ray, maxDistance: number, segmentDistance: number, ...options: [collisionMask?: number, overlapDistance?: number]): PhysicsRaycastResult;
    SphereCast(ray: ApiMath.Ray, radius: number, maxDistance: number, ...options: [collisionMask?: number]): PhysicsRaycastResult;
    ConvexCast(shape: CollisionShape, startPos: ApiMath.Vector3, startRot: ApiMath.Quaternion, endPos: ApiMath.Vector3, endRot: ApiMath.Quaternion, ...options: [collisionMask?: number]): PhysicsRaycastResult;
    static new(): PhysicsWorld;
    GetRigidBodiesByBoundingBox(box: ApiMath.BoundingBox, ...options: [collisionMask?: number]): ReadonlyArray<RigidBody>;
    GetRigidBodiesByRigidBody(body: RigidBody): ReadonlyArray<RigidBody>;
}
export type PhysicsWorld = PhysicsWorldInstance;
export declare function PhysicsWorld(): PhysicsWorld;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class AnimationControllerInstance {
    private constructor();
    Play(name: string, layer: number, looped: boolean, ...options: [fadeInTime?: number]): boolean;
    PlayExclusive(name: string, layer: number, looped: boolean, ...options: [fadeTime?: number]): boolean;
    Stop(name: string, ...options: [fadeOutTime?: number]): boolean;
    StopLayer(layer: number, ...options: [fadeOutTime?: number]): void;
    StopAll(...options: [fadeTime?: number]): void;
    Fade(name: string, targetWeight: number, fadeTime: number): boolean;
    FadeOthers(name: string, targetWeight: number, fadeTime: number): boolean;
    SetLayer(name: string, layer: number): boolean;
    SetStartBone(name: string, startBoneName: string): boolean;
    SetTime(name: string, time: number): boolean;
    SetWeight(name: string, weight: number): boolean;
    SetLooped(name: string, enable: boolean): boolean;
    SetBlendMode(name: string, mode: number): boolean;
    SetSpeed(name: string, speed: number): boolean;
    SetAutoFade(name: string, fadeOutTime: number): boolean;
    SetRemoveOnCompletion(name: string, removeOnCompletion: boolean): boolean;
    IsPlaying(name: string): boolean;
    IsFadingIn(name: string): boolean;
    IsFadingOut(name: string): boolean;
    IsAtEnd(name: string): boolean;
    GetLayer(name: string): number;
    GetStartBoneName(name: string): string;
    GetTime(name: string): number;
    GetWeight(name: string): number;
    IsLooped(name: string): boolean;
    GetBlendMode(name: string): number;
    GetLength(name: string): number;
    GetSpeed(name: string): number;
    GetFadeTarget(name: string): number;
    GetFadeTime(name: string): number;
    GetAutoFade(name: string): number;
    GetRemoveOnCompletion(name: string): boolean;
    GetNumAnimations(): number;
    GetStartBone(name: string): ApiResources.Bone;
    GetAnimation(index: number): ApiResources.AnimationControl;
    GetAnimationState(name: string): AnimationState;
    IsPlayingByLayer(layer: number): boolean;
    GetAnimationStateByHash(nameHash: ApiMath.StringHash): AnimationState;
}
export type AnimationController = AnimationControllerInstance;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class SoundSourceInstance {
    private constructor();
    get sound(): ApiResources.Sound;
    get soundType(): string;
    set soundType(value: string);
    get timePosition(): number;
    get frequency(): number;
    set frequency(value: number);
    get gain(): number;
    set gain(value: number);
    get attenuation(): number;
    set attenuation(value: number);
    get panning(): number;
    set panning(value: number);
    get autoRemoveMode(): number;
    set autoRemoveMode(value: number);
    get playing(): boolean;
    get fadingIn(): boolean;
    get fadingOut(): boolean;
    get declickEnabled(): boolean;
    set declickEnabled(value: boolean);
    Seek(seekTime: number): void;
    Play(sound: ApiResources.Sound): void;
    PlayInSync(sound: ApiResources.Sound, reference: SoundSource): void;
    Stop(): void;
    StopImmediate(): void;
    SetDeclickEnabled(enable: boolean): void;
    GetDeclickEnabled(): boolean;
    SetSoundType(typeValue: string): void;
    SetFrequency(frequency: number): void;
    SetGain(gain: number): void;
    SetAttenuation(attenuation: number): void;
    SetPanning(panning: number): void;
    SetAutoRemoveMode(mode: number): void;
    GetSound(): ApiResources.Sound;
    GetSoundType(): string;
    GetTimePosition(): number;
    GetFrequency(): number;
    GetGain(): number;
    GetAttenuation(): number;
    GetPanning(): number;
    GetAutoRemoveMode(): number;
    IsPlaying(): boolean;
    IsFadingIn(): boolean;
    IsFadingOut(): boolean;
    PlayBySoundAndFrequency(sound: ApiResources.Sound, frequency: number): void;
    PlayBySoundAndFrequencyAndGain(sound: ApiResources.Sound, frequency: number, gain: number): void;
    PlayByFrequency(sound: ApiResources.Sound, frequency: number, gain: number, panning: number): void;
}
export type SoundSource = SoundSourceInstance;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class SpriteInstance {
    private constructor();
    get position(): ApiMath.Vector2;
    set position(value: ApiMath.Vector2);
    get hotSpot(): ApiMath.IntVector2;
    set hotSpot(value: ApiMath.IntVector2);
    get scale(): ApiMath.Vector2;
    set scale(value: ApiMath.Vector2);
    get rotation(): number;
    set rotation(value: number);
    get texture(): ApiResources.Texture;
    set texture(value: ApiResources.Texture);
    get imageRect(): ApiMath.IntRect;
    set imageRect(value: ApiMath.IntRect);
    get blendMode(): number;
    set blendMode(value: number);
    get transform(): ApiMath.Matrix3x4;
    SetPosition(position: ApiMath.Vector2): void;
    SetHotSpot(hotSpot: ApiMath.IntVector2): void;
    SetScale(scale: ApiMath.Vector2): void;
    SetRotation(angle: number): void;
    SetTexture(texture: ApiResources.Texture): void;
    SetImageRect(rect: ApiMath.IntRect): void;
    SetFullImageRect(): void;
    SetBlendMode(mode: number): void;
    GetPosition(): ApiMath.Vector2;
    GetHotSpot(): ApiMath.IntVector2;
    GetScale(): ApiMath.Vector2;
    GetRotation(): number;
    GetTexture(): ApiResources.Texture;
    GetImageRect(): ApiMath.IntRect;
    GetBlendMode(): number;
    GetTransform(): ApiMath.Matrix3x4;
    static new(): Sprite;
    SetPositionByXAndY(x: number, y: number): void;
    SetScaleByXAndY(x: number, y: number): void;
    SetScaleByScale(scale: number): void;
    SetHotSpotXY(x: number, y: number): void;
}
export type Sprite = SpriteInstance;
export declare function Sprite(): Sprite;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class TextInstance {
    private constructor();
    get fontSize(): number;
    set fontSize(value: number);
    get text(): string;
    set text(value: string);
    get textAlignment(): number;
    set textAlignment(value: number);
    get rowSpacing(): number;
    set rowSpacing(value: number);
    get wordwrap(): boolean;
    set wordwrap(value: boolean);
    get autoLocalizable(): boolean;
    set autoLocalizable(value: boolean);
    get selectionStart(): number;
    get selectionLength(): number;
    get textEffect(): number;
    set textEffect(value: number);
    get effectShadowOffset(): ApiMath.IntVector2;
    set effectShadowOffset(value: ApiMath.IntVector2);
    get effectStrokeThickness(): number;
    set effectStrokeThickness(value: number);
    get effectRoundStroke(): boolean;
    set effectRoundStroke(value: boolean);
    get effectColor(): ApiMath.Color;
    set effectColor(value: ApiMath.Color);
    get rowHeight(): number;
    get numRows(): number;
    get numChars(): number;
    SetFont(fontName: string, ...options: [size?: number]): boolean;
    SetFontSize(size: number): boolean;
    SetText(text: string): void;
    SetTextAlignment(align: number): void;
    SetRowSpacing(spacing: number): void;
    SetWordwrap(enable: boolean): void;
    SetSelection(start: number, ...options: [length?: number]): void;
    ClearSelection(): void;
    SetTextEffect(textEffect: number): void;
    SetEffectShadowOffset(offset: ApiMath.IntVector2): void;
    SetEffectStrokeThickness(thickness: number): void;
    SetEffectRoundStroke(roundStroke: boolean): void;
    SetEffectColor(effectColor: ApiMath.Color): void;
    GetAutoLocalizable(): boolean;
    SetAutoLocalizable(enable: boolean): void;
    GetFontSize(): number;
    GetText(): string;
    GetTextAlignment(): number;
    GetRowSpacing(): number;
    GetWordwrap(): boolean;
    GetSelectionStart(): number;
    GetSelectionLength(): number;
    GetTextEffect(): number;
    GetEffectShadowOffset(): ApiMath.IntVector2;
    GetEffectStrokeThickness(): number;
    GetEffectRoundStroke(): boolean;
    GetEffectColor(): ApiMath.Color;
    GetRowHeight(): number;
    GetNumRows(): number;
    GetNumChars(): number;
    GetRowWidth(index: number): number;
    GetCharPosition(index: number): ApiMath.Vector2;
    GetCharSize(index: number): ApiMath.Vector2;
    SetEffectDepthBias(bias: number): void;
    GetEffectDepthBias(): number;
    get font(): ApiResources.Font;
    GetFont(): ApiResources.Font;
    static new(): Text;
    SetFontByFont(font: ApiResources.Font, ...options: [size?: number]): boolean;
}
export type Text = TextInstance;
export declare function Text(): Text;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class UIElementInstance {
    SetVar(key: string, value: ApiResources.Variant): void;
    GetVar(key: string): ApiResources.Variant;
    SetVarByHash(key: ApiMath.StringHash, value: ApiResources.Variant): void;
    GetVarByHash(key: ApiMath.StringHash): ApiResources.Variant;
    private constructor();
    get screenPosition(): ApiMath.IntVector2;
    get name(): string;
    set name(value: string);
    get position(): ApiMath.IntVector2;
    set position(value: ApiMath.IntVector2);
    get size(): ApiMath.IntVector2;
    set size(value: ApiMath.IntVector2);
    get width(): number;
    set width(value: number);
    get height(): number;
    set height(value: number);
    get minSize(): ApiMath.IntVector2;
    set minSize(value: ApiMath.IntVector2);
    get minWidth(): number;
    set minWidth(value: number);
    get minHeight(): number;
    set minHeight(value: number);
    get maxSize(): ApiMath.IntVector2;
    set maxSize(value: ApiMath.IntVector2);
    get maxWidth(): number;
    set maxWidth(value: number);
    get maxHeight(): number;
    set maxHeight(value: number);
    get fixedSize(): boolean;
    get fixedWidth(): boolean;
    get fixedHeight(): boolean;
    get childOffset(): ApiMath.IntVector2;
    set childOffset(value: ApiMath.IntVector2);
    get horizontalAlignment(): number;
    set horizontalAlignment(value: number);
    get verticalAlignment(): number;
    set verticalAlignment(value: number);
    get enableAnchor(): boolean;
    set enableAnchor(value: boolean);
    get minOffset(): ApiMath.IntVector2;
    set minOffset(value: ApiMath.IntVector2);
    get maxOffset(): ApiMath.IntVector2;
    set maxOffset(value: ApiMath.IntVector2);
    get minAnchor(): ApiMath.Vector2;
    set minAnchor(value: ApiMath.Vector2);
    get maxAnchor(): ApiMath.Vector2;
    set maxAnchor(value: ApiMath.Vector2);
    get pivot(): ApiMath.Vector2;
    set pivot(value: ApiMath.Vector2);
    get scale(): ApiMath.Vector2;
    set scale(value: ApiMath.Vector2);
    get rotate(): number;
    set rotate(value: number);
    get clipBorder(): ApiMath.IntRect;
    set clipBorder(value: ApiMath.IntRect);
    get color(): ApiMath.Color;
    set color(value: ApiMath.Color);
    get priority(): number;
    set priority(value: number);
    get opacity(): number;
    set opacity(value: number);
    get derivedOpacity(): number;
    get bringToFront(): boolean;
    set bringToFront(value: boolean);
    get bringToBack(): boolean;
    set bringToBack(value: boolean);
    get clipChildren(): boolean;
    set clipChildren(value: boolean);
    get sortChildren(): boolean;
    set sortChildren(value: boolean);
    get useDerivedOpacity(): boolean;
    set useDerivedOpacity(value: boolean);
    get focus(): boolean;
    set focus(value: boolean);
    get enabled(): boolean;
    set enabled(value: boolean);
    get enabledSelf(): boolean;
    get editable(): boolean;
    set editable(value: boolean);
    get selected(): boolean;
    set selected(value: boolean);
    get visible(): boolean;
    set visible(value: boolean);
    get visibleEffective(): boolean;
    get hovering(): boolean;
    set hovering(value: boolean);
    get internal(): boolean;
    set internal(value: boolean);
    get colorGradient(): boolean;
    get focusMode(): number;
    set focusMode(value: number);
    get dragDropMode(): number;
    get style(): string;
    get defaultStyle(): ApiResources.XMLFile;
    set defaultStyle(value: ApiResources.XMLFile);
    get layoutMode(): number;
    set layoutMode(value: number);
    get layoutSpacing(): number;
    set layoutSpacing(value: number);
    get layoutBorder(): ApiMath.IntRect;
    set layoutBorder(value: ApiMath.IntRect);
    get layoutFlexScale(): ApiMath.Vector2;
    set layoutFlexScale(value: ApiMath.Vector2);
    get numChildren(): number;
    get parent(): UIElement;
    get root(): UIElement;
    get derivedColor(): ApiMath.Color;
    get combinedScreenRect(): ApiMath.IntRect;
    get indent(): number;
    set indent(value: number);
    get indentSpacing(): number;
    set indentSpacing(value: number);
    get indentWidth(): number;
    get traversalMode(): number;
    set traversalMode(value: number);
    get elementEventSender(): boolean;
    set elementEventSender(value: boolean);
    GetScreenPosition(): ApiMath.IntVector2;
    LoadXML(fileName: string): boolean;
    SaveXML(fileName: string, ...options: [indentation?: string]): boolean;
    SetName(name: string): void;
    SetPosition(position: ApiMath.IntVector2): void;
    SetSize(size: ApiMath.IntVector2): void;
    SetWidth(width: number): void;
    SetHeight(height: number): void;
    SetMinSize(minSize: ApiMath.IntVector2): void;
    SetMinWidth(width: number): void;
    SetMinHeight(height: number): void;
    SetMaxSize(maxSize: ApiMath.IntVector2): void;
    SetMaxWidth(width: number): void;
    SetMaxHeight(height: number): void;
    SetFixedSize(size: ApiMath.IntVector2): void;
    SetFixedWidth(width: number): void;
    SetFixedHeight(height: number): void;
    SetAlignment(hAlign: number, vAlign: number): void;
    SetHorizontalAlignment(align: number): void;
    SetVerticalAlignment(align: number): void;
    SetEnableAnchor(enable: boolean): void;
    SetMinAnchor(anchor: ApiMath.Vector2): void;
    SetMaxAnchor(anchor: ApiMath.Vector2): void;
    SetMinOffset(offset: ApiMath.IntVector2): void;
    SetMaxOffset(offset: ApiMath.IntVector2): void;
    SetPivot(pivot: ApiMath.Vector2): void;
    SetScale(scale: ApiMath.Vector2): void;
    GetScale(): ApiMath.Vector2;
    SetRotate(angle: number): void;
    GetRotate(): number;
    SetClipBorder(rect: ApiMath.IntRect): void;
    SetColor(color: ApiMath.Color): void;
    SetPriority(priority: number): void;
    SetOpacity(opacity: number): void;
    SetBringToFront(enable: boolean): void;
    SetBringToBack(enable: boolean): void;
    SetClipChildren(enable: boolean): void;
    SetSortChildren(enable: boolean): void;
    SetUseDerivedOpacity(enable: boolean): void;
    SetEnabled(enable: boolean): void;
    SetDeepEnabled(enable: boolean): void;
    ResetDeepEnabled(): void;
    SetEnabledRecursive(enable: boolean): void;
    SetEditable(enable: boolean): void;
    SetFocus(enable: boolean): void;
    SetSelected(enable: boolean): void;
    SetVisible(enable: boolean): void;
    SetFocusMode(mode: number): void;
    SetDragDropMode(mode: number): void;
    SetDefaultStyle(style: ApiResources.XMLFile): void;
    SetLayoutMode(mode: number): void;
    SetLayoutSpacing(spacing: number): void;
    SetLayoutBorder(border: ApiMath.IntRect): void;
    SetLayoutFlexScale(scale: ApiMath.Vector2): void;
    SetIndent(indent: number): void;
    SetIndentSpacing(indentSpacing: number): void;
    UpdateLayout(): void;
    DisableLayoutUpdate(): void;
    EnableLayoutUpdate(): void;
    BringToFront(): void;
    AddChild(element: UIElement): void;
    InsertChild(index: number, element: UIElement): void;
    RemoveChild(element: UIElement, ...options: [index?: number]): void;
    RemoveChildAtIndex(index: number): void;
    RemoveAllChildren(): void;
    Remove(): void;
    FindChild(element: UIElement): number;
    SetParent(parent: UIElement, ...options: [index?: number]): void;
    SetInternal(enable: boolean): void;
    SetTraversalMode(traversalMode: number): void;
    SetElementEventSender(flag: boolean): void;
    AddTag(tag: string): void;
    AddTags(tags: string, separator: string): void;
    RemoveTag(tag: string): boolean;
    RemoveAllTags(): void;
    GetName(): string;
    GetPosition(): ApiMath.IntVector2;
    GetSize(): ApiMath.IntVector2;
    GetWidth(): number;
    GetHeight(): number;
    GetMinSize(): ApiMath.IntVector2;
    GetMinWidth(): number;
    GetMinHeight(): number;
    GetMaxSize(): ApiMath.IntVector2;
    GetMaxWidth(): number;
    GetMaxHeight(): number;
    IsFixedSize(): boolean;
    IsFixedWidth(): boolean;
    IsFixedHeight(): boolean;
    GetChildOffset(): ApiMath.IntVector2;
    GetHorizontalAlignment(): number;
    GetVerticalAlignment(): number;
    GetEnableAnchor(): boolean;
    GetMinAnchor(): ApiMath.Vector2;
    GetMaxAnchor(): ApiMath.Vector2;
    GetMinOffset(): ApiMath.IntVector2;
    GetMaxOffset(): ApiMath.IntVector2;
    GetPivot(): ApiMath.Vector2;
    GetClipBorder(): ApiMath.IntRect;
    GetColor(corner: number): ApiMath.Color;
    GetPriority(): number;
    GetOpacity(): number;
    GetDerivedOpacity(): number;
    GetBringToFront(): boolean;
    GetBringToBack(): boolean;
    GetClipChildren(): boolean;
    GetSortChildren(): boolean;
    GetUseDerivedOpacity(): boolean;
    HasFocus(): boolean;
    IsEnabled(): boolean;
    IsEnabledSelf(): boolean;
    IsEditable(): boolean;
    IsSelected(): boolean;
    IsVisible(): boolean;
    IsVisibleEffective(): boolean;
    IsHovering(): boolean;
    IsInternal(): boolean;
    HasColorGradient(): boolean;
    GetFocusMode(): number;
    GetDragDropMode(): number;
    GetAppliedStyle(): string;
    GetDefaultStyle(...options: [recursiveUp?: boolean]): ApiResources.XMLFile;
    GetLayoutMode(): number;
    GetLayoutSpacing(): number;
    GetLayoutBorder(): ApiMath.IntRect;
    GetLayoutFlexScale(): ApiMath.Vector2;
    GetNumChildren(...options: [recursive?: boolean]): number;
    GetDragButtonCombo(): number;
    GetDragButtonCount(): number;
    GetChild(name: string, ...options: [recursive?: boolean]): UIElement;
    IsChildOf(element: UIElement): boolean;
    GetParent(): UIElement;
    GetRoot(): UIElement;
    GetDerivedColor(): ApiMath.Color;
    HasTag(tag: string): boolean;
    GetChildrenWithTag(tag: string, ...options: [recursive?: boolean]): ReadonlyArray<UIElement>;
    ScreenToElement(screenPosition: ApiMath.IntVector2): ApiMath.IntVector2;
    ElementToScreen(position: ApiMath.IntVector2): ApiMath.IntVector2;
    IsInside(position: ApiMath.IntVector2, isScreen: boolean): boolean;
    IsInsideCombined(position: ApiMath.IntVector2, isScreen: boolean): boolean;
    GetCombinedScreenRect(): ApiMath.IntRect;
    SortChildren(): void;
    GetIndent(): number;
    GetIndentSpacing(): number;
    GetIndentWidth(): number;
    SetChildOffset(offset: ApiMath.IntVector2): void;
    SetHovering(enable: boolean): void;
    GetTraversalMode(): number;
    IsElementEventSender(): boolean;
    GetElementEventSender(): UIElement;
    FilterAttributes(dest: ApiResources.XMLElement): boolean;
    GetVars(): ApiResources.VariantMap;
    static new(): UIElement;
    SetPositionByXAndY(x: number, y: number): void;
    SetSizeByWidthAndHeight(width: number, height: number): void;
    SetScaleByXAndY(x: number, y: number): void;
    SetColorByCornerAndColor(corner: number, color: ApiMath.Color): void;
    SetStyle(element: ApiResources.XMLElement): boolean;
    GetChildByIndex(index: number): UIElement;
    LoadXMLByDeserializer(source: ApiResources.Deserializer): boolean;
    SaveXMLBySerializer(dest: ApiResources.Serializer, ...options: [indentation?: string]): boolean;
    SetMinSizeByWidth(width: number, height: number): void;
    SetMaxSizeByWidth(width: number, height: number): void;
    SetFixedSizeByWidth(width: number, height: number): void;
    SetStyleByStyleName(...args: [styleName: string]): boolean;
    SetStyleByStyleName(...args: [styleName: string, file: ApiResources.XMLFile]): boolean;
    SetStyleAuto(...args: []): boolean;
    SetStyleAuto(...args: [file: ApiResources.XMLFile]): boolean;
    SetLayout(...args: [mode: number]): void;
    SetLayout(...args: [mode: number, spacing: number]): void;
    SetLayout(...args: [mode: number, spacing: number, border: ApiMath.IntRect]): void;
    SetMinAnchorXY(x: number, y: number): void;
    SetMaxAnchorXY(x: number, y: number): void;
    SetPivotXY(x: number, y: number): void;
    GetDefaultColor(): ApiMath.ColorInstance;
    GetTags(): ReadonlyArray<string>;
}
export type UIElement = UIElementInstance;
export declare function UIElement(): UIElement;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class OctreeInstance {
    private constructor();
    get numLevels(): number;
    SetSize(box: ApiMath.BoundingBox, numLevels: number): void;
    GetNumLevels(): number;
    DrawDebugGeometry(depthTest: boolean): void;
    AddManualDrawable(drawable: Drawable): void;
    RemoveManualDrawable(drawable: Drawable): void;
    GetAllDrawables(...options: [drawableFlags?: number, viewMask?: number]): ReadonlyArray<OctreeQueryResult>;
    Raycast(ray: ApiMath.Ray, level: number, maxDistance: number, drawableFlags: number, ...options: [viewMask?: number]): ReadonlyArray<RayQueryResult>;
    RaycastSingle(ray: ApiMath.Ray, level: number, maxDistance: number, drawableFlags: number, ...options: [viewMask?: number]): RayQueryResult;
    QueueUpdate(drawable: Drawable): void;
    GetDrawables(point: ApiMath.Vector3, ...options: [drawableFlags?: number, viewMask?: number]): ReadonlyArray<OctreeQueryResult>;
    GetDrawablesByBoundingBox(box: ApiMath.BoundingBox, ...options: [drawableFlags?: number, viewMask?: number]): ReadonlyArray<OctreeQueryResult>;
    GetDrawablesByFrustum(frustum: ApiMath.Frustum, ...options: [drawableFlags?: number, viewMask?: number]): ReadonlyArray<OctreeQueryResult>;
    GetDrawablesBySphere(sphere: ApiMath.Sphere, ...options: [drawableFlags?: number, viewMask?: number]): ReadonlyArray<OctreeQueryResult>;
}
export type Octree = OctreeInstance;
interface ComponentTypes {
    readonly AimOffset: AimOffset;
    readonly AnimatedModel: AnimatedModel;
    readonly AnimatedSprite2D: AnimatedSprite2D;
    readonly AnimationController: AnimationController;
    readonly AnimationStateMachine: AnimationStateMachine;
    readonly BillboardSet: BillboardSet;
    readonly Camera: Camera;
    readonly CascadeParticleSystemInstance: CascadeParticleSystemInstance;
    readonly CharacterComponent: CharacterComponent;
    readonly CollisionBox2D: CollisionBox2D;
    readonly CollisionChain2D: CollisionChain2D;
    readonly CollisionCircle2D: CollisionCircle2D;
    readonly CollisionEdge2D: CollisionEdge2D;
    readonly CollisionPolygon2D: CollisionPolygon2D;
    readonly CollisionShape: CollisionShape;
    readonly CollisionShape2D: CollisionShape2D;
    readonly Component: Component;
    readonly Constraint: Constraint;
    readonly Constraint2D: Constraint2D;
    readonly ConstraintDistance2D: ConstraintDistance2D;
    readonly ConstraintFriction2D: ConstraintFriction2D;
    readonly ConstraintGear2D: ConstraintGear2D;
    readonly ConstraintMotor2D: ConstraintMotor2D;
    readonly ConstraintMouse2D: ConstraintMouse2D;
    readonly ConstraintPrismatic2D: ConstraintPrismatic2D;
    readonly ConstraintPulley2D: ConstraintPulley2D;
    readonly ConstraintRevolute2D: ConstraintRevolute2D;
    readonly ConstraintRope2D: ConstraintRope2D;
    readonly ConstraintWeld2D: ConstraintWeld2D;
    readonly ConstraintWheel2D: ConstraintWheel2D;
    readonly CrowdAgent: CrowdAgent;
    readonly CrowdManager: CrowdManager;
    readonly CustomGeometry: CustomGeometry;
    readonly DebugRenderer: DebugRenderer;
    readonly DecalSet: DecalSet;
    readonly DepthOfField: DepthOfField;
    readonly Drawable: Drawable;
    readonly Drawable2D: Drawable2D;
    readonly DynamicNavigationMesh: DynamicNavigationMesh;
    readonly FFTWaterSurface: FFTWaterSurface;
    readonly GerstnerWaterSurface: GerstnerWaterSurface;
    readonly GrassField: GrassField;
    readonly IKConstraint: IKConstraint;
    readonly IKEffector: IKEffector;
    readonly IKSolver: IKSolver;
    readonly KawaiiPhysics: KawaiiPhysics;
    readonly KinematicCharacterController: KinematicCharacterController;
    readonly Light: Light;
    readonly LocalFogVolume: LocalFogVolume;
    readonly LogicComponent: LogicComponent;
    readonly LuaScriptInstance: LuaScriptInstance;
    readonly MergedStaticModel: MergedStaticModel;
    readonly NavArea: NavArea;
    readonly Navigable: Navigable;
    readonly NavigationMesh: NavigationMesh;
    readonly NetworkPriority: NetworkPriority;
    readonly Obstacle: Obstacle;
    readonly Octree: Octree;
    readonly OffMeshConnection: OffMeshConnection;
    readonly Paintable: Paintable;
    readonly ParticleEmitter: ParticleEmitter;
    readonly ParticleEmitter2D: ParticleEmitter2D;
    readonly PhysicsWorld: PhysicsWorld;
    readonly PhysicsWorld2D: PhysicsWorld2D;
    readonly PlaneWaterSurface: PlaneWaterSurface;
    readonly PrefabReference: PrefabReference;
    readonly ProceduralSky: ProceduralSky;
    readonly RaycastVehicle: RaycastVehicle;
    readonly Renderer2D: Renderer2D;
    readonly RibbonTrail: RibbonTrail;
    readonly RigidBody: RigidBody;
    readonly RigidBody2D: RigidBody2D;
    readonly SkinTextureBuffer: SkinTextureBuffer;
    readonly SkyAtmosphere: SkyAtmosphere;
    readonly SkyLightCapture: SkyLightCapture;
    readonly Skybox: Skybox;
    readonly SoundListener: SoundListener;
    readonly SoundSource: SoundSource;
    readonly SoundSource3D: SoundSource3D;
    readonly SplinePath: SplinePath;
    readonly StaticModel: StaticModel;
    readonly StaticModelGroup: StaticModelGroup;
    readonly StaticModelMerger: StaticModelMerger;
    readonly StaticSprite2D: StaticSprite2D;
    readonly StretchableSprite2D: StretchableSprite2D;
    readonly Terrain: Terrain;
    readonly TerrainPatch: TerrainPatch;
    readonly Text3D: Text3D;
    readonly TileMap2D: TileMap2D;
    readonly TileMapLayer2D: TileMapLayer2D;
    readonly UIComponent: UIComponent;
    readonly VolumetricCloud: VolumetricCloud;
    readonly VoxelAssembly: VoxelAssembly;
    readonly VoxelCharacterController: VoxelCharacterController;
    readonly VoxelConstraint: VoxelConstraint;
    readonly VoxelPhysicsWorld: VoxelPhysicsWorld;
    readonly VoxelRollingContact: VoxelRollingContact;
    readonly VoxelVehicle: VoxelVehicle;
    readonly VoxelVolume: VoxelVolume;
    readonly WaterBody: WaterBody;
    readonly WaterSurface: WaterSurface;
    readonly WaterWorld: WaterWorld;
    readonly WorldPartitionCell: WorldPartitionCell;
    readonly WorldPartitionComponent: WorldPartitionComponent;
    readonly Zone: Zone;
}
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class AimOffsetInstance {
    private constructor();
    get numBones(): number;
    get targetPitch(): number;
    set targetPitch(value: number);
    get targetYaw(): number;
    set targetYaw(value: number);
    get maxPitch(): number;
    set maxPitch(value: number);
    get maxYaw(): number;
    set maxYaw(value: number);
    get smoothSpeed(): number;
    set smoothSpeed(value: number);
    get yawCompensation(): number;
    set yawCompensation(value: number);
    get stabilize(): boolean;
    set stabilize(value: boolean);
    get stabilizeParentCount(): number;
    set stabilizeParentCount(value: number);
    get enabled(): boolean;
    set enabled(value: boolean);
    AddBone(boneName: string, pitchWeight: number, yawWeight: number): void;
    RemoveBone(boneName: string): void;
    ClearBones(): void;
    GetNumBones(): number;
    SetTargetPitch(pitch: number): void;
    SetTargetYaw(yaw: number): void;
    SetTargetAngles(pitch: number, yaw: number): void;
    GetTargetPitch(): number;
    GetTargetYaw(): number;
    SetMaxPitch(maxPitch: number): void;
    SetMaxYaw(maxYaw: number): void;
    GetMaxPitch(): number;
    GetMaxYaw(): number;
    SetSmoothSpeed(speed: number): void;
    GetSmoothSpeed(): number;
    SetYawCompensation(compensation: number): void;
    GetYawCompensation(): number;
    SetStabilize(stabilize: boolean): void;
    IsStabilize(): boolean;
    SetStabilizeParentCount(count: number): void;
    GetStabilizeParentCount(): number;
    SetEnabled(enabled: boolean): void;
    IsEnabled(): boolean;
    DebugPrintBones(): void;
    AddBoneByBoneName(boneName: string, weight: number): void;
}
export type AimOffset = AimOffsetInstance;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class AnimatedSprite2DInstance {
    private constructor();
    get speed(): number;
    set speed(value: number);
    get entity(): string;
    set entity(value: string);
    get animation(): string;
    get animationSet(): ApiResources.AnimationSet2D;
    set animationSet(value: ApiResources.AnimationSet2D);
    get loopMode(): number;
    set loopMode(value: number);
    SetAnimationSet(animationSet: ApiResources.AnimationSet2D): void;
    SetEntity(entity: string): void;
    SetAnimation(name: string, ...options: [loopMode?: number]): void;
    SetLoopMode(loopMode: number): void;
    SetSpeed(speed: number): void;
    GetAnimationSet(): ApiResources.AnimationSet2D;
    GetEntity(): string;
    GetAnimation(): string;
    GetLoopMode(): number;
    GetSpeed(): number;
}
export type AnimatedSprite2D = AnimatedSprite2DInstance;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class AnimationStateMachineInstance {
    private constructor();
    get name(): string;
    set name(value: string);
    get numLayers(): number;
    get rootMotionDelta(): boolean;
    LoadFromJSON(json: ApiResources.JSONValue): boolean;
    LoadFromJSONFile(file: ApiResources.JSONFile): boolean;
    SetName(name: string): void;
    GetName(): string;
    SetDefaultState(stateName: string): void;
    SetDefaultBlendTime(time: number): void;
    Start(): void;
    GetNumLayers(): number;
    SetLayerWeight(layerIndex: number, weight: number): void;
    GetLayerWeight(layerIndex: number): number;
    AddStateFromPath(stateName: string, animationPath: string, ...options: [loop?: boolean, speed?: number]): void;
    AddTransition(fromState: string, toState: string, condition: string, ...options: [priority?: number, blendTime?: number]): void;
    AddTransitionSimple(fromState: string, toState: string, condition: string): void;
    DefineFloat(name: string, ...options: [defaultValue?: number, min?: number, max?: number]): void;
    DefineInt(name: string, ...options: [defaultValue?: number, min?: number, max?: number]): void;
    DefineBool(name: string, ...options: [defaultValue?: boolean]): void;
    DefineTrigger(name: string): void;
    SetFloat(name: string, value: number): void;
    SetInt(name: string, value: number): void;
    SetBool(name: string, value: boolean): void;
    SetTrigger(name: string): void;
    GetFloat(name: string): number;
    GetInt(name: string): number;
    GetBool(name: string): boolean;
    GetCurrentState(...options: [layerIndex?: number]): string;
    GetPreviousState(...options: [layerIndex?: number]): string;
    IsInState(stateName: string, ...options: [layerIndex?: number]): boolean;
    GetStateTime(...options: [layerIndex?: number]): number;
    GetNormalizedTime(...options: [layerIndex?: number]): number;
    IsAnimationFinished(...options: [layerIndex?: number]): boolean;
    ForceState(stateName: string, ...options: [layerIndex?: number]): void;
    IsTransitioning(...options: [layerIndex?: number]): boolean;
    Update(timeStep: number): void;
    HasRootMotionDelta(): boolean;
    PeekRootMotionDelta(duration: number): ApiResources.RootMotionDelta;
    ConsumeRootMotionDelta(duration: number): ApiResources.RootMotionDelta;
    ClearRootMotionDeltas(): void;
    DebugPrintParameters(): void;
    DebugPrintState(): void;
    DebugPrintTransitions(): void;
    DebugPrintLayers(): void;
    DebugEvaluateCondition(condition: string): void;
    DebugPrintSkeleton(): void;
    DebugPrintBlendSpaceTracks(): void;
}
export type AnimationStateMachine = AnimationStateMachineInstance;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class BillboardSetInstance {
    private constructor();
    get material(): ApiResources.Material;
    set material(value: ApiResources.Material);
    get numBillboards(): number;
    set numBillboards(value: number);
    get relative(): boolean;
    set relative(value: boolean);
    get scaled(): boolean;
    set scaled(value: boolean);
    get sorted(): boolean;
    set sorted(value: boolean);
    get fixedScreenSize(): boolean;
    set fixedScreenSize(value: boolean);
    get faceCameraMode(): number;
    set faceCameraMode(value: number);
    get minAngle(): number;
    set minAngle(value: number);
    get animationLodBias(): number;
    set animationLodBias(value: number);
    SetMaterial(material: ApiResources.Material): void;
    SetNumBillboards(num: number): void;
    SetRelative(enable: boolean): void;
    SetScaled(enable: boolean): void;
    SetSorted(enable: boolean): void;
    SetFixedScreenSize(enable: boolean): void;
    SetFaceCameraMode(mode: number): void;
    SetMinAngle(angle: number): void;
    SetAnimationLodBias(bias: number): void;
    Commit(): void;
    GetMaterial(): ApiResources.Material;
    GetNumBillboards(): number;
    IsRelative(): boolean;
    IsScaled(): boolean;
    IsSorted(): boolean;
    IsFixedScreenSize(): boolean;
    GetFaceCameraMode(): number;
    GetMinAngle(): number;
    GetAnimationLodBias(): number;
}
export type BillboardSet = BillboardSetInstance;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class CascadeParticleSystemInstanceInstance {
    private constructor();
    Activate(...options: [reset?: boolean]): void;
    Deactivate(): void;
    SetActive(active: boolean, ...options: [reset?: boolean]): void;
    ToggleActive(): void;
    IsActive(): boolean;
    SetAutoDestroy(autoDestroy: boolean): void;
    GetAutoDestroy(): boolean;
    GetAutoActivate(): boolean;
    ReleaseToPool(): void;
    GetPoolMethod(): number;
    SetTemplate(system: ApiResources.CascadeParticleSystem): void;
    GetTemplate(): ApiResources.CascadeParticleSystem;
    SetEmitterEnable(emitterName: string, enable: boolean): void;
    GetNumActiveParticles(): number;
    SetAnimationLodBias(bias: number): void;
    GetAnimationLodBias(): number;
    SetFloatParameter(name: string, value: number): void;
    SetIntParameter(name: string, value: number): void;
    SetBoolParameter(name: string, value: boolean): void;
    SetVectorParameter(name: string, value: ApiMath.Vector3): void;
    SetColorParameter(name: string, value: ApiMath.Color): void;
    SetBeamEndPoint(emitterIndex: number, point: ApiMath.Vector3): void;
    SetBeamSourcePoint(emitterIndex: number, point: ApiMath.Vector3, sourceIndex: number): void;
    SetBeamSourceTangent(emitterIndex: number, tangent: ApiMath.Vector3, sourceIndex: number): void;
    SetBeamSourceStrength(emitterIndex: number, strength: number, sourceIndex: number): void;
    SetBeamTargetPoint(emitterIndex: number, point: ApiMath.Vector3, targetIndex: number): void;
    SetBeamTargetTangent(emitterIndex: number, tangent: ApiMath.Vector3, targetIndex: number): void;
    SetBeamTargetStrength(emitterIndex: number, strength: number, targetIndex: number): void;
    BeginTrails(firstSocketName: string, secondSocketName: string, widthMode: number, width: number): void;
    EndTrails(): void;
    SetTrailSourceData(firstSocketName: string, secondSocketName: string, widthMode: number, width: number): void;
    GetBeamEndPoint(emitterIndex: number): [boolean, Option<ApiMath.Vector3>];
    GetBeamSourcePoint(emitterIndex: number, sourceIndex: number): [boolean, Option<ApiMath.Vector3>];
    GetBeamSourceTangent(emitterIndex: number, sourceIndex: number): [boolean, Option<ApiMath.Vector3>];
    GetBeamSourceStrength(emitterIndex: number, sourceIndex: number): [boolean, Option<number>];
    GetBeamTargetPoint(emitterIndex: number, targetIndex: number): [boolean, Option<ApiMath.Vector3>];
    GetBeamTargetTangent(emitterIndex: number, targetIndex: number): [boolean, Option<ApiMath.Vector3>];
    GetBeamTargetStrength(emitterIndex: number, targetIndex: number): [boolean, Option<number>];
}
export type CascadeParticleSystemInstance = CascadeParticleSystemInstanceInstance;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class CharacterComponentInstance {
    private constructor();
    get rotationSpeed(): number;
    set rotationSpeed(value: number);
    get autoRotateToMoveDir(): boolean;
    set autoRotateToMoveDir(value: boolean);
    get airControlFactor(): number;
    set airControlFactor(value: number);
    get airFriction(): number;
    set airFriction(value: number);
    get airSpeedRatio(): number;
    set airSpeedRatio(value: number);
    get walkSpeed(): number;
    set walkSpeed(value: number);
    get runSpeed(): number;
    set runSpeed(value: number);
    get enableWalkMode(): boolean;
    set enableWalkMode(value: boolean);
    get applyRootMotion(): boolean;
    set applyRootMotion(value: boolean);
    get applyRootMotionChannels(): number;
    set applyRootMotionChannels(value: number);
    get moveSpeed(): number;
    get moving(): boolean;
    get onGround(): boolean;
    get jumping(): boolean;
    get jumpStarted(): boolean;
    get localVelocityX(): number;
    get localVelocityY(): number;
    get smoothMoveSpeed(): number;
    get moveDirection(): number;
    SetRotationSpeed(speed: number): void;
    GetRotationSpeed(): number;
    SetAutoRotateToMoveDir(enable: boolean): void;
    GetAutoRotateToMoveDir(): boolean;
    SetAirControlFactor(factor: number): void;
    GetAirControlFactor(): number;
    SetAirFriction(friction: number): void;
    GetAirFriction(): number;
    SetAirSpeedRatio(ratio: number): void;
    GetAirSpeedRatio(): number;
    SetWalkSpeed(speed: number): void;
    GetWalkSpeed(): number;
    SetRunSpeed(speed: number): void;
    GetRunSpeed(): number;
    SetEnableWalkMode(enable: boolean): void;
    GetEnableWalkMode(): boolean;
    SetApplyRootMotion(enable: boolean): void;
    GetApplyRootMotion(): boolean;
    SetApplyRootMotionChannels(channels: number): void;
    GetApplyRootMotionChannels(): number;
    GetMoveSpeed(): number;
    IsMoving(): boolean;
    IsOnGround(): boolean;
    IsJumping(): boolean;
    IsJumpStarted(): boolean;
    GetLocalVelocityX(): number;
    GetLocalVelocityY(): number;
    GetSmoothMoveSpeed(): number;
    GetMoveDirection(): number;
    static new(): CharacterComponent;
}
export type CharacterComponent = CharacterComponentInstance;
export declare function CharacterComponent(): CharacterComponent;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class CollisionBox2DInstance {
    private constructor();
    get size(): ApiMath.Vector2;
    set size(value: ApiMath.Vector2);
    get center(): ApiMath.Vector2;
    set center(value: ApiMath.Vector2);
    get angle(): number;
    set angle(value: number);
    SetSize(size: ApiMath.Vector2): void;
    SetCenter(center: ApiMath.Vector2): void;
    SetAngle(angle: number): void;
    GetSize(): ApiMath.Vector2;
    GetCenter(): ApiMath.Vector2;
    GetAngle(): number;
    SetSizeByWidthAndHeight(width: number, height: number): void;
    SetCenterXY(x: number, y: number): void;
}
export type CollisionBox2D = CollisionBox2DInstance;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class CollisionChain2DInstance {
    private constructor();
    get loop(): boolean;
    set loop(value: boolean);
    get vertexCount(): number;
    set vertexCount(value: number);
    SetLoop(loop: boolean): void;
    SetVertexCount(count: number): void;
    SetVertex(index: number, vertex: ApiMath.Vector2): void;
    SetVertices(vertices: ReadonlyArray<ApiMath.Vector2>): void;
    GetLoop(): boolean;
    GetVertexCount(): number;
    GetVertex(index: number): ApiMath.Vector2;
}
export type CollisionChain2D = CollisionChain2DInstance;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class CollisionCircle2DInstance {
    private constructor();
    get radius(): number;
    set radius(value: number);
    get center(): ApiMath.Vector2;
    set center(value: ApiMath.Vector2);
    SetRadius(radius: number): void;
    SetCenter(center: ApiMath.Vector2): void;
    GetRadius(): number;
    GetCenter(): ApiMath.Vector2;
    SetCenterXY(x: number, y: number): void;
}
export type CollisionCircle2D = CollisionCircle2DInstance;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class CollisionEdge2DInstance {
    private constructor();
    get vertex1(): ApiMath.Vector2;
    set vertex1(value: ApiMath.Vector2);
    get vertex2(): ApiMath.Vector2;
    set vertex2(value: ApiMath.Vector2);
    SetVertex1(vertex: ApiMath.Vector2): void;
    SetVertex2(vertex: ApiMath.Vector2): void;
    SetVertices(vertex1: ApiMath.Vector2, vertex2: ApiMath.Vector2): void;
    GetVertex1(): ApiMath.Vector2;
    GetVertex2(): ApiMath.Vector2;
}
export type CollisionEdge2D = CollisionEdge2DInstance;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class CollisionPolygon2DInstance {
    private constructor();
    get vertexCount(): number;
    set vertexCount(value: number);
    SetVertexCount(count: number): void;
    SetVertex(index: number, vertex: ApiMath.Vector2): void;
    SetVertices(vertices: ReadonlyArray<ApiMath.Vector2>): void;
    GetVertexCount(): number;
    GetVertex(index: number): ApiMath.Vector2;
}
export type CollisionPolygon2D = CollisionPolygon2DInstance;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class CollisionShape2DInstance {
    private constructor();
    get trigger(): boolean;
    set trigger(value: boolean);
    get categoryBits(): number;
    set categoryBits(value: number);
    get maskBits(): number;
    set maskBits(value: number);
    get groupIndex(): number;
    set groupIndex(value: number);
    get density(): number;
    set density(value: number);
    get friction(): number;
    set friction(value: number);
    get restitution(): number;
    set restitution(value: number);
    get mass(): number;
    get inertia(): number;
    get massCenter(): ApiMath.Vector2;
    SetTrigger(trigger: boolean): void;
    SetCategoryBits(categoryBits: number): void;
    SetMaskBits(maskBits: number): void;
    SetGroupIndex(groupIndex: number): void;
    SetDensity(density: number): void;
    SetFriction(friction: number): void;
    SetRestitution(restitution: number): void;
    IsTrigger(): boolean;
    GetCategoryBits(): number;
    GetMaskBits(): number;
    GetGroupIndex(): number;
    GetDensity(): number;
    GetFriction(): number;
    GetRestitution(): number;
    GetMass(): number;
    GetInertia(): number;
    GetMassCenter(): ApiMath.Vector2;
}
export type CollisionShape2D = CollisionShape2DInstance;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class ConstraintInstance {
    private constructor();
    get physicsWorld(): PhysicsWorld;
    get constraintType(): number;
    set constraintType(value: number);
    get ownBody(): RigidBody;
    get otherBody(): RigidBody;
    set otherBody(value: RigidBody);
    get position(): ApiMath.Vector3;
    set position(value: ApiMath.Vector3);
    get rotation(): ApiMath.Quaternion;
    set rotation(value: ApiMath.Quaternion);
    get axis(): ApiMath.Vector3;
    set axis(value: ApiMath.Vector3);
    get otherPosition(): ApiMath.Vector3;
    set otherPosition(value: ApiMath.Vector3);
    get otherRotation(): ApiMath.Quaternion;
    set otherRotation(value: ApiMath.Quaternion);
    get otherAxis(): ApiMath.Vector3;
    set otherAxis(value: ApiMath.Vector3);
    get worldPosition(): ApiMath.Vector3;
    set worldPosition(value: ApiMath.Vector3);
    get highLimit(): ApiMath.Vector2;
    set highLimit(value: ApiMath.Vector2);
    get lowLimit(): ApiMath.Vector2;
    set lowLimit(value: ApiMath.Vector2);
    get ERP(): number;
    set ERP(value: number);
    get CFM(): number;
    set CFM(value: number);
    get disableCollision(): boolean;
    set disableCollision(value: boolean);
    SetConstraintType(typeValue: number): void;
    SetOtherBody(body: RigidBody): void;
    SetPosition(position: ApiMath.Vector3): void;
    SetRotation(rotation: ApiMath.Quaternion): void;
    SetAxis(axis: ApiMath.Vector3): void;
    SetOtherPosition(position: ApiMath.Vector3): void;
    SetOtherRotation(rotation: ApiMath.Quaternion): void;
    SetOtherAxis(axis: ApiMath.Vector3): void;
    SetWorldPosition(position: ApiMath.Vector3): void;
    SetHighLimit(limit: ApiMath.Vector2): void;
    SetLowLimit(limit: ApiMath.Vector2): void;
    SetERP(erp: number): void;
    SetCFM(cfm: number): void;
    SetDisableCollision(disable: boolean): void;
    GetPhysicsWorld(): PhysicsWorld;
    GetConstraintType(): number;
    GetOwnBody(): RigidBody;
    GetOtherBody(): RigidBody;
    GetPosition(): ApiMath.Vector3;
    GetRotation(): ApiMath.Quaternion;
    GetOtherPosition(): ApiMath.Vector3;
    GetOtherRotation(): ApiMath.Quaternion;
    GetWorldPosition(): ApiMath.Vector3;
    GetHighLimit(): ApiMath.Vector2;
    GetLowLimit(): ApiMath.Vector2;
    GetERP(): number;
    GetCFM(): number;
    GetDisableCollision(): boolean;
    static new(): Constraint;
}
export type Constraint = ConstraintInstance;
export declare function Constraint(): Constraint;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class Constraint2DInstance {
    private constructor();
    get ownerBody(): RigidBody2D;
    get otherBody(): RigidBody2D;
    set otherBody(value: RigidBody2D);
    get collideConnected(): boolean;
    set collideConnected(value: boolean);
    SetOtherBody(body: RigidBody2D): void;
    SetCollideConnected(collideConnected: boolean): void;
    GetOwnerBody(): RigidBody2D;
    GetOtherBody(): RigidBody2D;
    GetCollideConnected(): boolean;
}
export type Constraint2D = Constraint2DInstance;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class ConstraintDistance2DInstance {
    private constructor();
    get ownerBodyAnchor(): ApiMath.Vector2;
    set ownerBodyAnchor(value: ApiMath.Vector2);
    get otherBodyAnchor(): ApiMath.Vector2;
    set otherBodyAnchor(value: ApiMath.Vector2);
    get frequencyHz(): number;
    set frequencyHz(value: number);
    get dampingRatio(): number;
    set dampingRatio(value: number);
    get length(): number;
    set length(value: number);
    SetOwnerBodyAnchor(anchor: ApiMath.Vector2): void;
    SetOtherBodyAnchor(anchor: ApiMath.Vector2): void;
    SetFrequencyHz(frequencyHz: number): void;
    SetDampingRatio(dampingRatio: number): void;
    SetLength(length: number): void;
    GetOwnerBodyAnchor(): ApiMath.Vector2;
    GetOtherBodyAnchor(): ApiMath.Vector2;
    GetFrequencyHz(): number;
    GetDampingRatio(): number;
    GetLength(): number;
}
export type ConstraintDistance2D = ConstraintDistance2DInstance;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class ConstraintFriction2DInstance {
    private constructor();
    get anchor(): ApiMath.Vector2;
    set anchor(value: ApiMath.Vector2);
    get maxForce(): number;
    set maxForce(value: number);
    get maxTorque(): number;
    set maxTorque(value: number);
    SetAnchor(anchor: ApiMath.Vector2): void;
    SetMaxForce(maxForce: number): void;
    SetMaxTorque(maxTorque: number): void;
    GetAnchor(): ApiMath.Vector2;
    GetMaxForce(): number;
    GetMaxTorque(): number;
}
export type ConstraintFriction2D = ConstraintFriction2DInstance;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class ConstraintGear2DInstance {
    private constructor();
    get ownerConstraint(): Constraint2D;
    set ownerConstraint(value: Constraint2D);
    get otherConstraint(): Constraint2D;
    set otherConstraint(value: Constraint2D);
    get ratio(): number;
    set ratio(value: number);
    SetOwnerConstraint(constraint: Constraint2D): void;
    SetOtherConstraint(constraint: Constraint2D): void;
    SetRatio(ratio: number): void;
    GetOwnerConstraint(): Constraint2D;
    GetOtherConstraint(): Constraint2D;
    GetRatio(): number;
}
export type ConstraintGear2D = ConstraintGear2DInstance;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class ConstraintMotor2DInstance {
    private constructor();
    get linearOffset(): ApiMath.Vector2;
    set linearOffset(value: ApiMath.Vector2);
    get angularOffset(): number;
    set angularOffset(value: number);
    get maxForce(): number;
    set maxForce(value: number);
    get maxTorque(): number;
    set maxTorque(value: number);
    get correctionFactor(): number;
    set correctionFactor(value: number);
    SetLinearOffset(linearOffset: ApiMath.Vector2): void;
    SetAngularOffset(angularOffset: number): void;
    SetMaxForce(maxForce: number): void;
    SetMaxTorque(maxTorque: number): void;
    SetCorrectionFactor(correctionFactor: number): void;
    GetLinearOffset(): ApiMath.Vector2;
    GetAngularOffset(): number;
    GetMaxForce(): number;
    GetMaxTorque(): number;
    GetCorrectionFactor(): number;
}
export type ConstraintMotor2D = ConstraintMotor2DInstance;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class ConstraintMouse2DInstance {
    private constructor();
    get target(): ApiMath.Vector2;
    set target(value: ApiMath.Vector2);
    get maxForce(): number;
    set maxForce(value: number);
    get frequencyHz(): number;
    set frequencyHz(value: number);
    get dampingRatio(): number;
    set dampingRatio(value: number);
    SetTarget(target: ApiMath.Vector2): void;
    SetMaxForce(maxForce: number): void;
    SetFrequencyHz(frequencyHz: number): void;
    SetDampingRatio(dampingRatio: number): void;
    GetTarget(): ApiMath.Vector2;
    GetMaxForce(): number;
    GetFrequencyHz(): number;
    GetDampingRatio(): number;
}
export type ConstraintMouse2D = ConstraintMouse2DInstance;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class ConstraintPrismatic2DInstance {
    private constructor();
    get anchor(): ApiMath.Vector2;
    set anchor(value: ApiMath.Vector2);
    get axis(): ApiMath.Vector2;
    set axis(value: ApiMath.Vector2);
    get enableLimit(): boolean;
    set enableLimit(value: boolean);
    get lowerTranslation(): number;
    set lowerTranslation(value: number);
    get upperTranslation(): number;
    set upperTranslation(value: number);
    get enableMotor(): boolean;
    set enableMotor(value: boolean);
    get maxMotorForce(): number;
    set maxMotorForce(value: number);
    get motorSpeed(): number;
    set motorSpeed(value: number);
    SetAnchor(anchor: ApiMath.Vector2): void;
    SetAxis(axis: ApiMath.Vector2): void;
    SetEnableLimit(enableLimit: boolean): void;
    SetLowerTranslation(lowerTranslation: number): void;
    SetUpperTranslation(upperTranslation: number): void;
    SetEnableMotor(enableMotor: boolean): void;
    SetMaxMotorForce(maxMotorForce: number): void;
    SetMotorSpeed(motorSpeed: number): void;
    GetAnchor(): ApiMath.Vector2;
    GetAxis(): ApiMath.Vector2;
    GetEnableLimit(): boolean;
    GetLowerTranslation(): number;
    GetUpperTranslation(): number;
    GetEnableMotor(): boolean;
    GetMaxMotorForce(): number;
    GetMotorSpeed(): number;
}
export type ConstraintPrismatic2D = ConstraintPrismatic2DInstance;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class ConstraintPulley2DInstance {
    private constructor();
    get ownerBodyGroundAnchor(): ApiMath.Vector2;
    set ownerBodyGroundAnchor(value: ApiMath.Vector2);
    get otherBodyGroundAnchor(): ApiMath.Vector2;
    set otherBodyGroundAnchor(value: ApiMath.Vector2);
    get ownerBodyAnchor(): ApiMath.Vector2;
    set ownerBodyAnchor(value: ApiMath.Vector2);
    get otherBodyAnchor(): ApiMath.Vector2;
    set otherBodyAnchor(value: ApiMath.Vector2);
    get ratio(): number;
    set ratio(value: number);
    SetOwnerBodyGroundAnchor(groundAnchor: ApiMath.Vector2): void;
    SetOtherBodyGroundAnchor(groundAnchor: ApiMath.Vector2): void;
    SetOwnerBodyAnchor(anchor: ApiMath.Vector2): void;
    SetOtherBodyAnchor(anchor: ApiMath.Vector2): void;
    SetRatio(ratio: number): void;
    GetOwnerBodyGroundAnchor(): ApiMath.Vector2;
    GetOtherBodyGroundAnchor(): ApiMath.Vector2;
    GetOwnerBodyAnchor(): ApiMath.Vector2;
    GetOtherBodyAnchor(): ApiMath.Vector2;
    GetRatio(): number;
}
export type ConstraintPulley2D = ConstraintPulley2DInstance;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class ConstraintRevolute2DInstance {
    private constructor();
    get anchor(): ApiMath.Vector2;
    set anchor(value: ApiMath.Vector2);
    get enableLimit(): boolean;
    set enableLimit(value: boolean);
    get lowerAngle(): number;
    set lowerAngle(value: number);
    get upperAngle(): number;
    set upperAngle(value: number);
    get enableMotor(): boolean;
    set enableMotor(value: boolean);
    get motorSpeed(): number;
    set motorSpeed(value: number);
    get maxMotorTorque(): number;
    set maxMotorTorque(value: number);
    SetAnchor(anchor: ApiMath.Vector2): void;
    SetEnableLimit(enableLimit: boolean): void;
    SetLowerAngle(lowerAngle: number): void;
    SetUpperAngle(upperAngle: number): void;
    SetEnableMotor(enableMotor: boolean): void;
    SetMotorSpeed(motorSpeed: number): void;
    SetMaxMotorTorque(maxMotorTorque: number): void;
    GetAnchor(): ApiMath.Vector2;
    GetEnableLimit(): boolean;
    GetLowerAngle(): number;
    GetUpperAngle(): number;
    GetEnableMotor(): boolean;
    GetMotorSpeed(): number;
    GetMaxMotorTorque(): number;
}
export type ConstraintRevolute2D = ConstraintRevolute2DInstance;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class ConstraintRope2DInstance {
    private constructor();
    get ownerBodyAnchor(): ApiMath.Vector2;
    set ownerBodyAnchor(value: ApiMath.Vector2);
    get otherBodyAnchor(): ApiMath.Vector2;
    set otherBodyAnchor(value: ApiMath.Vector2);
    get maxLength(): number;
    set maxLength(value: number);
    SetOwnerBodyAnchor(anchor: ApiMath.Vector2): void;
    SetOtherBodyAnchor(anchor: ApiMath.Vector2): void;
    SetMaxLength(maxLength: number): void;
    GetOwnerBodyAnchor(): ApiMath.Vector2;
    GetOtherBodyAnchor(): ApiMath.Vector2;
    GetMaxLength(): number;
}
export type ConstraintRope2D = ConstraintRope2DInstance;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class ConstraintWeld2DInstance {
    private constructor();
    get anchor(): ApiMath.Vector2;
    set anchor(value: ApiMath.Vector2);
    get frequencyHz(): number;
    set frequencyHz(value: number);
    get dampingRatio(): number;
    set dampingRatio(value: number);
    SetAnchor(anchor: ApiMath.Vector2): void;
    SetFrequencyHz(frequencyHz: number): void;
    SetDampingRatio(dampingRatio: number): void;
    GetAnchor(): ApiMath.Vector2;
    GetFrequencyHz(): number;
    GetDampingRatio(): number;
}
export type ConstraintWeld2D = ConstraintWeld2DInstance;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class ConstraintWheel2DInstance {
    private constructor();
    get anchor(): ApiMath.Vector2;
    set anchor(value: ApiMath.Vector2);
    get axis(): ApiMath.Vector2;
    set axis(value: ApiMath.Vector2);
    get enableMotor(): boolean;
    set enableMotor(value: boolean);
    get maxMotorTorque(): number;
    set maxMotorTorque(value: number);
    get motorSpeed(): number;
    set motorSpeed(value: number);
    get frequencyHz(): number;
    set frequencyHz(value: number);
    get dampingRatio(): number;
    set dampingRatio(value: number);
    SetAnchor(anchor: ApiMath.Vector2): void;
    SetAxis(axis: ApiMath.Vector2): void;
    SetEnableMotor(enableMotor: boolean): void;
    SetMaxMotorTorque(maxMotorTorque: number): void;
    SetMotorSpeed(motorSpeed: number): void;
    SetFrequencyHz(frequencyHz: number): void;
    SetDampingRatio(dampingRatio: number): void;
    GetAnchor(): ApiMath.Vector2;
    GetAxis(): ApiMath.Vector2;
    GetEnableMotor(): boolean;
    GetMaxMotorTorque(): number;
    GetMotorSpeed(): number;
    GetFrequencyHz(): number;
    GetDampingRatio(): number;
}
export type ConstraintWheel2D = ConstraintWheel2DInstance;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class CrowdAgentInstance {
    private constructor();
    get targetPosition(): ApiMath.Vector3;
    set targetPosition(value: ApiMath.Vector3);
    get targetVelocity(): ApiMath.Vector3;
    set targetVelocity(value: ApiMath.Vector3);
    get updateNodePosition(): boolean;
    set updateNodePosition(value: boolean);
    get maxAccel(): number;
    set maxAccel(value: number);
    get maxSpeed(): number;
    set maxSpeed(value: number);
    get radius(): number;
    set radius(value: number);
    get height(): number;
    set height(value: number);
    get queryFilterType(): number;
    set queryFilterType(value: number);
    get obstacleAvoidanceType(): number;
    set obstacleAvoidanceType(value: number);
    get navigationQuality(): number;
    set navigationQuality(value: number);
    get navigationPushiness(): number;
    set navigationPushiness(value: number);
    get position(): ApiMath.Vector3;
    get desiredVelocity(): ApiMath.Vector3;
    get actualVelocity(): ApiMath.Vector3;
    get requestedTargetType(): number;
    get agentState(): number;
    get targetState(): number;
    get requestedTarget(): boolean;
    get arrived(): boolean;
    get inCrowd(): boolean;
    DrawDebugGeometry(depthTest: boolean): void;
    SetTargetPosition(position: ApiMath.Vector3): void;
    SetTargetVelocity(velocity: ApiMath.Vector3): void;
    ResetTarget(): void;
    SetUpdateNodePosition(unodepos: boolean): void;
    SetMaxAccel(maxAccel: number): void;
    SetMaxSpeed(maxSpeed: number): void;
    SetRadius(radius: number): void;
    SetHeight(height: number): void;
    SetQueryFilterType(queryFilterType: number): void;
    SetObstacleAvoidanceType(obstacleOvoidanceType: number): void;
    SetNavigationQuality(val: number): void;
    SetNavigationPushiness(val: number): void;
    GetPosition(): ApiMath.Vector3;
    GetDesiredVelocity(): ApiMath.Vector3;
    GetActualVelocity(): ApiMath.Vector3;
    GetTargetPosition(): ApiMath.Vector3;
    GetTargetVelocity(): ApiMath.Vector3;
    GetRequestedTargetType(): number;
    GetAgentState(): number;
    GetTargetState(): number;
    GetUpdateNodePosition(): boolean;
    GetMaxAccel(): number;
    GetMaxSpeed(): number;
    GetRadius(): number;
    GetHeight(): number;
    GetQueryFilterType(): number;
    GetObstacleAvoidanceType(): number;
    GetNavigationQuality(): number;
    GetNavigationPushiness(): number;
    HasRequestedTarget(): boolean;
    HasArrived(): boolean;
    IsInCrowd(): boolean;
}
export type CrowdAgent = CrowdAgentInstance;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class CrowdManagerInstance {
    private constructor();
    get maxAgents(): number;
    set maxAgents(value: number);
    get maxAgentRadius(): number;
    set maxAgentRadius(value: number);
    get navigationMesh(): NavigationMesh;
    set navigationMesh(value: NavigationMesh);
    DrawDebugGeometry(depthTest: boolean): void;
    SetMaxAgents(agentCt: number): void;
    SetMaxAgentRadius(maxAgentRadius: number): void;
    SetNavigationMesh(navMesh: NavigationMesh): void;
    SetIncludeFlags(queryFilterType: number, flags: number): void;
    SetExcludeFlags(queryFilterType: number, flags: number): void;
    SetAreaCost(queryFilterType: number, areaID: number, cost: number): void;
    FindNearestPoint(point: ApiMath.Vector3, queryFilterType: number): ApiMath.Vector3;
    MoveAlongSurface(start: ApiMath.Vector3, end_: ApiMath.Vector3, queryFilterType: number, ...options: [maxVisited?: number]): ApiMath.Vector3;
    FindPath(start: ApiMath.Vector3, end_: ApiMath.Vector3, queryFilterType: number): ReadonlyArray<ApiMath.Vector3>;
    GetRandomPoint(queryFilterType: number): ApiMath.Vector3;
    GetRandomPointInCircle(center: ApiMath.Vector3, radius: number, queryFilterType: number): ApiMath.Vector3;
    GetMaxAgents(): number;
    GetMaxAgentRadius(): number;
    GetNavigationMesh(): NavigationMesh;
    GetNumQueryFilterTypes(): number;
    GetNumAreas(queryFilterType: number): number;
    GetIncludeFlags(queryFilterType: number): number;
    GetExcludeFlags(queryFilterType: number): number;
    GetAreaCost(queryFilterType: number, areaID: number): number;
    GetNumObstacleAvoidanceTypes(): number;
    SetCrowdTarget(...args: [position: ApiMath.Vector3]): void;
    SetCrowdTarget(...args: [position: ApiMath.Vector3, node: Node]): void;
    SetCrowdVelocity(...args: [velocity: ApiMath.Vector3]): void;
    SetCrowdVelocity(...args: [velocity: ApiMath.Vector3, node: Node]): void;
    ResetCrowdTarget(...args: []): void;
    ResetCrowdTarget(...args: [node: Node]): void;
    GetAgents(...args: []): ReadonlyArray<CrowdAgent>;
    GetAgents(...args: [node: Node]): ReadonlyArray<CrowdAgent>;
    GetAgents(...args: [node: Node, inCrowdFilter: boolean]): ReadonlyArray<CrowdAgent>;
    GetDistanceToWall(...args: [point: ApiMath.Vector3, radius: number, queryFilterType: number]): number;
    GetDistanceToWall(...args: [
        point: ApiMath.Vector3,
        radius: number,
        queryFilterType: number,
        hitPos: ApiMath.Vector3
    ]): number;
    GetDistanceToWall(...args: [
        point: ApiMath.Vector3,
        radius: number,
        queryFilterType: number,
        hitPos: ApiMath.Vector3,
        hitNormal: ApiMath.Vector3
    ]): number;
    Raycast(...args: [start: ApiMath.Vector3, end_: ApiMath.Vector3, queryFilterType: number]): ApiMath.Vector3;
    Raycast(...args: [
        start: ApiMath.Vector3,
        end_: ApiMath.Vector3,
        queryFilterType: number,
        hitNormal: ApiMath.Vector3
    ]): ApiMath.Vector3;
}
export type CrowdManager = CrowdManagerInstance;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class CustomGeometryInstance {
    private constructor();
    get material(): ApiResources.Material;
    set material(value: ApiResources.Material);
    get numGeometries(): number;
    set numGeometries(value: number);
    get dynamic(): boolean;
    set dynamic(value: boolean);
    get useInstanceColor(): boolean;
    get instanceColor(): ApiMath.Color;
    set instanceColor(value: ApiMath.Color);
    get useInstanceCustomData(): boolean;
    get instanceCustomData(): ApiMath.Vector4;
    set instanceCustomData(value: ApiMath.Vector4);
    Clear(): void;
    SetNumGeometries(num: number): void;
    SetDynamic(enable: boolean): void;
    BeginGeometry(index: number, typeValue: number): void;
    DefineVertex(position: ApiMath.Vector3): void;
    DefineNormal(normal: ApiMath.Vector3): void;
    DefineTangent(tangent: ApiMath.Vector4): void;
    DefineColor(color: ApiMath.Color): void;
    DefineTexCoord(texCoord: ApiMath.Vector2): void;
    DefineGeometry(index: number, typeValue: number, numVertices: number, hasNormals: boolean, hasColors: boolean, hasTexCoords: boolean, hasTangents: boolean): void;
    GenerateTangents(): boolean;
    Commit(): void;
    SetMaterial(material: ApiResources.Material): void;
    GetNumGeometries(): number;
    GetNumVertices(index: number): number;
    FillModel(model: ApiResources.Model): boolean;
    IsDynamic(): boolean;
    GetMaterial(...options: [index?: number]): ApiResources.Material;
    SetInstanceColor(color: ApiMath.Color): void;
    GetInstanceColor(): ApiMath.Color;
    SetInstanceCustomData(data: ApiMath.Vector4): void;
    GetInstanceCustomData(): ApiMath.Vector4;
    SetMaterialByIndexAndMaterial(index: number, material: ApiResources.Material): boolean;
}
export type CustomGeometry = CustomGeometryInstance;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class DebugRendererInstance {
    private constructor();
    get lineAntiAlias(): boolean;
    set lineAntiAlias(value: boolean);
    get view(): ApiMath.Matrix3x4;
    get projection(): ApiMath.Matrix4;
    get frustum(): ApiMath.Frustum;
    SetLineAntiAlias(enable: boolean): void;
    SetView(camera: Camera): void;
    AddLine(start: ApiMath.Vector3, end_: ApiMath.Vector3, color: ApiMath.Color, ...options: [depthTest?: boolean]): void;
    AddTriangle(v1: ApiMath.Vector3, v2: ApiMath.Vector3, v3: ApiMath.Vector3, color: ApiMath.Color, ...options: [depthTest?: boolean]): void;
    AddPolygon(v1: ApiMath.Vector3, v2: ApiMath.Vector3, v3: ApiMath.Vector3, v4: ApiMath.Vector3, color: ApiMath.Color, ...options: [depthTest?: boolean]): void;
    AddNode(node: Node, ...options: [scale?: number, depthTest?: boolean]): void;
    AddBoundingBox(box: ApiMath.BoundingBox, color: ApiMath.Color, ...options: [depthTest?: boolean, solid?: boolean]): void;
    AddFrustum(frustum: ApiMath.Frustum, color: ApiMath.Color, ...options: [depthTest?: boolean]): void;
    AddPolyhedron(poly: ApiMath.Polyhedron, color: ApiMath.Color, ...options: [depthTest?: boolean]): void;
    AddSphere(sphere: ApiMath.Sphere, color: ApiMath.Color, ...options: [depthTest?: boolean]): void;
    AddSphereSector(sphere: ApiMath.Sphere, rotation: ApiMath.Quaternion, angle: number, drawLines: boolean, color: ApiMath.Color, ...options: [depthTest?: boolean]): void;
    AddSkeleton(skeleton: ApiResources.Skeleton, color: ApiMath.Color, ...options: [depthTest?: boolean]): void;
    AddCircle(center: ApiMath.Vector3, normal: ApiMath.Vector3, radius: number, color: ApiMath.Color, ...options: [steps?: number, depthTest?: boolean]): void;
    AddCross(center: ApiMath.Vector3, size: number, color: ApiMath.Color, ...options: [depthTest?: boolean]): void;
    AddQuad(center: ApiMath.Vector3, width: number, height: number, color: ApiMath.Color, ...options: [depthTest?: boolean]): void;
    Render(): void;
    GetLineAntiAlias(): boolean;
    GetView(): ApiMath.Matrix3x4;
    GetProjection(): ApiMath.Matrix4;
    GetFrustum(): ApiMath.Frustum;
    IsInside(box: ApiMath.BoundingBox): boolean;
    AddLineByColor(start: ApiMath.Vector3, end_: ApiMath.Vector3, color: number, ...options: [depthTest?: boolean]): void;
    AddTriangleByColor(v1: ApiMath.Vector3, v2: ApiMath.Vector3, v3: ApiMath.Vector3, color: number, ...options: [depthTest?: boolean]): void;
    AddPolygonByColor(v1: ApiMath.Vector3, v2: ApiMath.Vector3, v3: ApiMath.Vector3, v4: ApiMath.Vector3, color: number, ...options: [depthTest?: boolean]): void;
    AddBoundingBoxByMatrix3x4(box: ApiMath.BoundingBox, transform: ApiMath.Matrix3x4, color: ApiMath.Color, ...options: [depthTest?: boolean, solid?: boolean]): void;
}
export type DebugRenderer = DebugRendererInstance;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class DecalSetInstance {
    private constructor();
    get material(): ApiResources.Material;
    set material(value: ApiResources.Material);
    get numDecals(): number;
    get numVertices(): number;
    get numIndices(): number;
    get maxVertices(): number;
    set maxVertices(value: number);
    get maxIndices(): number;
    set maxIndices(value: number);
    get optimizeBufferSize(): boolean;
    set optimizeBufferSize(value: boolean);
    SetMaterial(material: ApiResources.Material): void;
    SetMaxVertices(num: number): void;
    SetMaxIndices(num: number): void;
    SetOptimizeBufferSize(enable: boolean): void;
    AddDecal(target: Drawable, worldPosition: ApiMath.Vector3, worldRotation: ApiMath.Quaternion, size: number, aspectRatio: number, depth: number, topLeftUV: ApiMath.Vector2, bottomRightUV: ApiMath.Vector2, ...options: [timeToLive?: number, normalCutoff?: number, subGeometry?: number]): boolean;
    RemoveDecals(num: number): void;
    RemoveAllDecals(): void;
    GetMaterial(): ApiResources.Material;
    GetNumDecals(): number;
    GetNumVertices(): number;
    GetNumIndices(): number;
    GetMaxVertices(): number;
    GetMaxIndices(): number;
    GetOptimizeBufferSize(): boolean;
}
export type DecalSet = DecalSetInstance;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class DepthOfFieldInstance {
    private constructor();
    get enabled(): boolean;
    set enabled(value: boolean);
    get focalDistance(): number;
    set focalDistance(value: number);
    get focalRange(): number;
    set focalRange(value: number);
    get maxBlur(): number;
    set maxBlur(value: number);
    get quality(): number;
    set quality(value: number);
    get nearBlurScale(): number;
    set nearBlurScale(value: number);
    get farBlurScale(): number;
    set farBlurScale(value: number);
    get bokehBrightness(): number;
    set bokehBrightness(value: number);
    SetEnabled(enabled: boolean): void;
    IsEnabled(): boolean;
    SetFocalDistance(distance: number): void;
    GetFocalDistance(): number;
    SetFocalRange(range: number): void;
    GetFocalRange(): number;
    FocusOnPosition(worldPos: ApiMath.Vector3): void;
    FocusOnNode(node: Node): void;
    SetMaxBlur(blur: number): void;
    GetMaxBlur(): number;
    SetQuality(quality: number): void;
    GetQuality(): number;
    SetNearBlurScale(scale: number): void;
    GetNearBlurScale(): number;
    SetFarBlurScale(scale: number): void;
    GetFarBlurScale(): number;
    SetBokehBrightness(brightness: number): void;
    GetBokehBrightness(): number;
    TransitionFocalDistance(targetDistance: number, duration: number): void;
    ResetToDefaults(): void;
}
export type DepthOfField = DepthOfFieldInstance;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class DrawableInstance {
    private constructor();
    get worldBoundingBox(): ApiMath.BoundingBox;
    get drawableFlags(): number;
    get drawDistance(): number;
    set drawDistance(value: number);
    get shadowDistance(): number;
    set shadowDistance(value: number);
    get lodBias(): number;
    set lodBias(value: number);
    get viewMask(): number;
    set viewMask(value: number);
    get lightMask(): number;
    set lightMask(value: number);
    get shadowMask(): number;
    set shadowMask(value: number);
    get zoneMask(): number;
    set zoneMask(value: number);
    get maxLights(): number;
    set maxLights(value: number);
    get castShadows(): boolean;
    set castShadows(value: boolean);
    get outlineEnabled(): boolean;
    set outlineEnabled(value: boolean);
    get outlineColor(): ApiMath.Color;
    set outlineColor(value: ApiMath.Color);
    get outlineThickness(): number;
    set outlineThickness(value: number);
    get outlineZBias(): number;
    set outlineZBias(value: number);
    get occluder(): boolean;
    set occluder(value: boolean);
    get occludee(): boolean;
    set occludee(value: boolean);
    get inView(): boolean;
    get zone(): Zone;
    GetInstanceShaderParameter(name: string): ApiResources.Variant;
    ClearInstanceShaderParameter(name: string): void;
    ClearInstanceShaderParameters(): void;
    SetDrawDistance(distance: number): void;
    SetShadowDistance(distance: number): void;
    SetLodBias(bias: number): void;
    SetViewMask(mask: number): void;
    SetLightMask(mask: number): void;
    SetShadowMask(mask: number): void;
    SetZoneMask(mask: number): void;
    SetMaxLights(num: number): void;
    SetCastShadows(enable: boolean): void;
    SetOutlineEnabled(enable: boolean): void;
    GetOutlineEnabled(): boolean;
    SetOutlineColor(color: ApiMath.Color): void;
    GetOutlineColor(): ApiMath.Color;
    SetOutlineThickness(thickness: number): void;
    GetOutlineThickness(): number;
    SetOutlineZBias(zBias: number): void;
    GetOutlineZBias(): number;
    SetOccluder(enable: boolean): void;
    SetOccludee(enable: boolean): void;
    MarkForUpdate(): void;
    MarkShadowContentDirty(): void;
    GetBoundingBox(): ApiMath.BoundingBox;
    GetWorldBoundingBox(): ApiMath.BoundingBox;
    GetDrawableFlags(): number;
    GetDrawDistance(): number;
    GetShadowDistance(): number;
    GetLodBias(): number;
    GetViewMask(): number;
    GetLightMask(): number;
    GetShadowMask(): number;
    GetZoneMask(): number;
    GetMaxLights(): number;
    GetCastShadows(): boolean;
    IsOccluder(): boolean;
    IsOccludee(): boolean;
    IsInView(): boolean;
    GetZone(): Zone;
    IsInViewByCamera(param0: Camera): boolean;
    SetInstanceShaderParameter(name: string, value: InstanceShaderValue): void;
    SetInstanceShaderParameters(values: Readonly<Record<string, InstanceShaderValue>>): void;
}
export type Drawable = DrawableInstance;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class Drawable2DInstance {
    private constructor();
    get layer(): number;
    set layer(value: number);
    get orderInLayer(): number;
    set orderInLayer(value: number);
    SetLayer(layer: number): void;
    SetOrderInLayer(orderInLayer: number): void;
    GetLayer(): number;
    GetOrderInLayer(): number;
}
export type Drawable2D = Drawable2DInstance;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class DynamicNavigationMeshInstance {
    private constructor();
    get drawObstacles(): boolean;
    set drawObstacles(value: boolean);
    get maxObstacles(): number;
    set maxObstacles(value: number);
    get maxLayers(): number;
    set maxLayers(value: number);
    SetDrawObstacles(enable: boolean): void;
    SetMaxLayers(maxLayers: number): void;
    SetMaxObstacles(maxObstacles: number): void;
    GetDrawObstacles(): boolean;
    GetMaxLayers(): number;
    GetMaxObstacles(): number;
}
export type DynamicNavigationMesh = DynamicNavigationMeshInstance;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class FFTWaterSurfaceInstance {
    private constructor();
    SetHeight(height: number): void;
    SetPatchLength(length: number): void;
    SetWindSpeed(speed: number): void;
    SetWindAngle(degrees: number): void;
    SetFetch(kilometers: number): void;
    SetSwell(ratio: number): void;
    SetEnergyScale(scale: number): void;
    SetChoppiness(choppiness: number): void;
    SetSeed(seed: number): void;
    SetRepeatPeriod(seconds: number): void;
    SetWaveAttenuationDepth(depth: number): void;
    GetHeight(): number;
    GetPatchLength(): number;
    GetWindSpeed(): number;
    GetWindAngle(): number;
    GetFetch(): number;
    GetSwell(): number;
    GetEnergyScale(): number;
    GetChoppiness(): number;
    GetSeed(): number;
    GetRepeatPeriod(): number;
    GetWaveAttenuationDepth(): number;
    GetBandLength(band: number): number;
    GetDisplacementBound(): number;
    GetDisplacement(worldXZ: ApiMath.Vector2, time: number): ApiMath.Vector3;
}
export type FFTWaterSurface = FFTWaterSurfaceInstance;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class GerstnerWaterSurfaceInstance {
    private constructor();
    SetHeight(height: number): void;
    SetWaveCount(count: number): void;
    SetSeed(seed: number): void;
    SetRandomness(randomness: number): void;
    SetMinWavelength(wavelength: number): void;
    SetMaxWavelength(wavelength: number): void;
    SetWavelengthFalloff(falloff: number): void;
    SetMinAmplitude(amplitude: number): void;
    SetMaxAmplitude(amplitude: number): void;
    SetAmplitudeFalloff(falloff: number): void;
    SetWindAngle(degrees: number): void;
    SetDirectionAngularSpread(degrees: number): void;
    SetSmallWaveSteepness(steepness: number): void;
    SetLargeWaveSteepness(steepness: number): void;
    SetSteepnessFalloff(falloff: number): void;
    SetWaveAttenuationDepth(depth: number): void;
    GetHeight(): number;
    GetWaveCount(): number;
    GetSeed(): number;
    GetRandomness(): number;
    GetMinWavelength(): number;
    GetMaxWavelength(): number;
    GetWavelengthFalloff(): number;
    GetMinAmplitude(): number;
    GetMaxAmplitude(): number;
    GetAmplitudeFalloff(): number;
    GetWindAngle(): number;
    GetDirectionAngularSpread(): number;
    GetSmallWaveSteepness(): number;
    GetLargeWaveSteepness(): number;
    GetSteepnessFalloff(): number;
    GetWaveAttenuationDepth(): number;
    GetMaxWaveHeight(): number;
}
export type GerstnerWaterSurface = GerstnerWaterSurfaceInstance;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class GrassFieldInstance {
    private constructor();
    get material(): ApiResources.Material;
    get density(): number;
    set density(value: number);
    get plantType(): number;
    set plantType(value: number);
    get petalCount(): number;
    set petalCount(value: number);
    get flowerSize(): number;
    set flowerSize(value: number);
    get flowerCup(): number;
    set flowerCup(value: number);
    get bladeHeight(): ApiMath.Vector2;
    set bladeHeight(value: ApiMath.Vector2);
    get bladeWidth(): ApiMath.Vector2;
    set bladeWidth(value: ApiMath.Vector2);
    get lean(): number;
    set lean(value: number);
    get clumpSize(): number;
    set clumpSize(value: number);
    get clumpHeightVariation(): number;
    set clumpHeightVariation(value: number);
    get clumpPointing(): number;
    set clumpPointing(value: number);
    get viewDistance(): number;
    set viewDistance(value: number);
    get lodDistance(): number;
    set lodDistance(value: number);
    get farLodDistance(): number;
    set farLodDistance(value: number);
    get densityFalloffDistance(): number;
    set densityFalloffDistance(value: number);
    get maxSlope(): number;
    set maxSlope(value: number);
    get windDirection(): ApiMath.Vector2;
    set windDirection(value: ApiMath.Vector2);
    get windStrength(): number;
    set windStrength(value: number);
    get windSpeed(): number;
    set windSpeed(value: number);
    get gustSize(): number;
    set gustSize(value: number);
    get flutter(): number;
    set flutter(value: number);
    get densityMap(): ApiResources.Texture2D;
    get densityChannel(): number;
    set densityChannel(value: number);
    get densityRange(): ApiMath.Vector2;
    set densityRange(value: ApiMath.Vector2);
    get colorMap(): ApiResources.Texture2D;
    get controlMap(): ApiResources.Texture2D;
    get fieldSize(): ApiMath.Vector2;
    set fieldSize(value: ApiMath.Vector2);
    get interactionStrength(): number;
    set interactionStrength(value: number);
    get trampleRecoveryTime(): number;
    set trampleRecoveryTime(value: number);
    get trampleAreaSize(): number;
    set trampleAreaSize(value: number);
    get supported(): boolean;
    SetMaterial(material: Option<ApiResources.Material>): void;
    SetDensity(density: number): void;
    SetPlantType(typeValue: number): void;
    SetPetalCount(count: number): void;
    SetFlowerSize(radius: number): void;
    SetFlowerCup(cup: number): void;
    SetBladeHeight(range: ApiMath.Vector2): void;
    SetBladeWidth(range: ApiMath.Vector2): void;
    SetLean(lean: number): void;
    SetClumpSize(size: number): void;
    SetClumpHeightVariation(variation: number): void;
    SetClumpPointing(pointing: number): void;
    SetViewDistance(distance: number): void;
    SetLodDistance(distance: number): void;
    SetFarLodDistance(distance: number): void;
    SetDensityFalloffDistance(distance: number): void;
    SetMaxSlope(degrees: number): void;
    SetWindDirection(direction: ApiMath.Vector2): void;
    SetWindStrength(strength: number): void;
    SetWindSpeed(speed: number): void;
    SetGustSize(size: number): void;
    SetFlutter(flutter: number): void;
    SetDensityMap(texture: Option<ApiResources.Texture2D>): void;
    SetDensityChannel(channel: number): void;
    SetDensityRange(range: ApiMath.Vector2): void;
    SetColorMap(texture: Option<ApiResources.Texture2D>): void;
    SetControlMap(texture: Option<ApiResources.Texture2D>): void;
    SetFieldSize(size: ApiMath.Vector2): void;
    SetInteractor(index: number, position: ApiMath.Vector3, radius: number): void;
    ClearInteractors(): void;
    SetInteractionStrength(strength: number): void;
    SetTrampleRecoveryTime(seconds: number): void;
    SetTrampleAreaSize(size: number): void;
    GetMaterial(): ApiResources.Material;
    GetDensity(): number;
    GetPlantType(): number;
    GetPetalCount(): number;
    GetFlowerSize(): number;
    GetFlowerCup(): number;
    GetBladeHeight(): ApiMath.Vector2;
    GetBladeWidth(): ApiMath.Vector2;
    GetLean(): number;
    GetClumpSize(): number;
    GetClumpHeightVariation(): number;
    GetClumpPointing(): number;
    GetViewDistance(): number;
    GetLodDistance(): number;
    GetFarLodDistance(): number;
    GetDensityFalloffDistance(): number;
    GetMaxSlope(): number;
    GetWindDirection(): ApiMath.Vector2;
    GetWindStrength(): number;
    GetWindSpeed(): number;
    GetGustSize(): number;
    GetFlutter(): number;
    GetDensityMap(): ApiResources.Texture2D;
    GetDensityChannel(): number;
    GetDensityRange(): ApiMath.Vector2;
    GetColorMap(): ApiResources.Texture2D;
    GetControlMap(): ApiResources.Texture2D;
    GetFieldSize(): ApiMath.Vector2;
    GetInteractionStrength(): number;
    GetTrampleRecoveryTime(): number;
    GetTrampleAreaSize(): number;
    IsSupported(): boolean;
}
export type GrassField = GrassFieldInstance;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class IKConstraintInstance {
    private constructor();
    GetStiffness(): number;
    SetStiffness(stiffness: number): void;
    GetStretchiness(): number;
    SetStretchiness(stretchiness: number): void;
    GetLengthConstraints(): ApiMath.Vector2;
    SetLengthConstraints(lengthConstraints: ApiMath.Vector2): void;
}
export type IKConstraint = IKConstraintInstance;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class IKEffectorInstance {
    private constructor();
    get targetNode(): Node;
    set targetNode(value: Node);
    get targetName(): string;
    set targetName(value: string);
    get targetPosition(): ApiMath.Vector3;
    set targetPosition(value: ApiMath.Vector3);
    get targetRotation(): ApiMath.Quaternion;
    set targetRotation(value: ApiMath.Quaternion);
    get chainLength(): number;
    set chainLength(value: number);
    get weight(): number;
    set weight(value: number);
    get rotationWeight(): number;
    set rotationWeight(value: number);
    get rotationDecay(): number;
    set rotationDecay(value: number);
    get WEIGHT_NLERP(): boolean;
    get INHERIT_PARENT_ROTATION(): boolean;
    GetTargetNode(): Node;
    SetTargetNode(targetNode: Node): void;
    GetTargetName(): string;
    SetTargetName(nodeName: string): void;
    GetTargetPosition(): ApiMath.Vector3;
    SetTargetPosition(targetPosition: ApiMath.Vector3): void;
    GetTargetRotation(): ApiMath.Quaternion;
    SetTargetRotation(targetRotation: ApiMath.Quaternion): void;
    GetChainLength(): number;
    SetChainLength(chainLength: number): void;
    GetWeight(): number;
    SetWeight(weight: number): void;
    GetRotationWeight(): number;
    SetRotationWeight(weight: number): void;
    GetRotationDecay(): number;
    SetRotationDecay(decay: number): void;
}
export type IKEffector = IKEffectorInstance;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class IKSolverInstance {
    private constructor();
    get algorithm(): number;
    get maximumIterations(): number;
    get tolerance(): number;
    get JOINT_ROTATIONS(): boolean;
    get TARGET_ROTATIONS(): boolean;
    get UPDATE_ORIGINAL_POSE(): boolean;
    get UPDATE_ACTIVE_POSE(): boolean;
    get USE_ORIGINAL_POSE(): boolean;
    get CONSTRAINTS(): boolean;
    get AUTO_SOLVE(): boolean;
    get ONE_BONE(): number;
    get TWO_BONE(): number;
    get FABRIK(): number;
    RebuildChainTrees(): void;
    RecalculateSegmentLengths(): void;
    CalculateJointRotations(): void;
    Solve(): void;
    ApplyOriginalPoseToScene(): void;
    ApplySceneToOriginalPose(): void;
    ApplyActivePoseToScene(): void;
    ApplySceneToActivePose(): void;
    ApplyOriginalPoseToActivePose(): void;
    DrawDebugGeometry(depthTest: boolean): void;
}
export type IKSolver = IKSolverInstance;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class KawaiiPhysicsInstance {
    private constructor();
    get alpha(): number;
    set alpha(value: number);
    get diagnostic(): string;
    SetRootBoneName(value: string): void;
    GetRootBoneName(): string;
    SetExcludeBoneNames(value: ReadonlyArray<string>): void;
    GetExcludeBoneNames(): ReadonlyArray<string>;
    SetDummyBoneLength(value: number): void;
    GetDummyBoneLength(): number;
    SetBoneSubdivisionCount(value: number): void;
    GetBoneSubdivisionCount(): number;
    SetBoneSubdivisionCollisionOnly(value: boolean): void;
    GetBoneSubdivisionCollisionOnly(): boolean;
    SetBoneSubdivisionDensifyByRadius(value: boolean): void;
    GetBoneSubdivisionDensifyByRadius(): boolean;
    SetBoneConstraintSubdivisionCount(value: number): void;
    GetBoneConstraintSubdivisionCount(): number;
    SetBoneConstraintSubdivisionFeedbackScale(value: number): void;
    GetBoneConstraintSubdivisionFeedbackScale(): number;
    SetBoneConstraintGlobalComplianceType(value: number): void;
    GetBoneConstraintGlobalComplianceType(): number;
    SetBoneConstraintIterationCountBeforeCollision(value: number): void;
    GetBoneConstraintIterationCountBeforeCollision(): number;
    SetBoneConstraintIterationCountAfterCollision(value: number): void;
    GetBoneConstraintIterationCountAfterCollision(): number;
    SetAutoAddChildDummyBoneConstraint(value: boolean): void;
    GetAutoAddChildDummyBoneConstraint(): boolean;
    SetSimpleExternalForce(value: ApiMath.Vector3): void;
    GetSimpleExternalForce(): ApiMath.Vector3;
    SetUseWorldSpaceSimpleExternalForce(value: boolean): void;
    GetUseWorldSpaceSimpleExternalForce(): boolean;
    SetPhysicsSettings(value: ApiResources.KawaiiPhysicsSettings): void;
    GetPhysicsSettings(): ApiResources.KawaiiPhysicsSettings;
    SetGravity(value: ApiMath.Vector3): void;
    GetGravity(): ApiMath.Vector3;
    SetTeleportDistanceThreshold(value: number): void;
    GetTeleportDistanceThreshold(): number;
    SetTeleportRotationThreshold(value: number): void;
    GetTeleportRotationThreshold(): number;
    SetBoneForwardAxis(value: number): void;
    GetBoneForwardAxis(): number;
    SetTargetFramerate(value: number): void;
    GetTargetFramerate(): number;
    SetPlanarConstraint(value: number): void;
    GetPlanarConstraint(): number;
    SetSkelCompMoveScale(value: ApiMath.Vector3): void;
    GetSkelCompMoveScale(): ApiMath.Vector3;
    SetWarmUpFrames(value: number): void;
    GetWarmUpFrames(): number;
    SetUseWarmUpWhenResetDynamics(value: boolean): void;
    GetUseWarmUpWhenResetDynamics(): boolean;
    SetUseWorldSpaceGravity(value: boolean): void;
    GetUseWorldSpaceGravity(): boolean;
    SetUseFixedSubstepping(value: boolean): void;
    GetUseFixedSubstepping(): boolean;
    SetMaxSubsteps(value: number): void;
    GetMaxSubsteps(): number;
    SetSimulationSpace(value: number): void;
    GetSimulationSpace(): number;
    SetSimulationBaseBoneName(value: string): void;
    GetSimulationBaseBoneName(): string;
    AddAdditionalRootBone(value: ApiResources.KawaiiPhysicsRootBoneSetting): void;
    ClearAdditionalRootBones(): void;
    GetNumAdditionalRootBones(): number;
    GetAdditionalRootBone(index: number): ApiResources.KawaiiPhysicsRootBoneSetting;
    SetAdditionalRootBone(index: number, value: ApiResources.KawaiiPhysicsRootBoneSetting): boolean;
    AddSphericalLimit(value: ApiResources.KawaiiPhysicsSphericalLimit): void;
    ClearSphericalLimits(): void;
    GetNumSphericalLimits(): number;
    GetSphericalLimit(index: number): ApiResources.KawaiiPhysicsSphericalLimit;
    SetSphericalLimit(index: number, value: ApiResources.KawaiiPhysicsSphericalLimit): boolean;
    AddCapsuleLimit(value: ApiResources.KawaiiPhysicsCapsuleLimit): void;
    ClearCapsuleLimits(): void;
    GetNumCapsuleLimits(): number;
    GetCapsuleLimit(index: number): ApiResources.KawaiiPhysicsCapsuleLimit;
    SetCapsuleLimit(index: number, value: ApiResources.KawaiiPhysicsCapsuleLimit): boolean;
    AddBoxLimit(value: ApiResources.KawaiiPhysicsBoxLimit): void;
    ClearBoxLimits(): void;
    GetNumBoxLimits(): number;
    GetBoxLimit(index: number): ApiResources.KawaiiPhysicsBoxLimit;
    SetBoxLimit(index: number, value: ApiResources.KawaiiPhysicsBoxLimit): boolean;
    AddPlanarLimit(value: ApiResources.KawaiiPhysicsPlanarLimit): void;
    ClearPlanarLimits(): void;
    GetNumPlanarLimits(): number;
    GetPlanarLimit(index: number): ApiResources.KawaiiPhysicsPlanarLimit;
    SetPlanarLimit(index: number, value: ApiResources.KawaiiPhysicsPlanarLimit): boolean;
    AddBoneConstraint(value: ApiResources.KawaiiPhysicsModifyBoneConstraint): void;
    ClearBoneConstraints(): void;
    GetNumBoneConstraints(): number;
    GetBoneConstraint(index: number): ApiResources.KawaiiPhysicsModifyBoneConstraint;
    SetBoneConstraint(index: number, value: ApiResources.KawaiiPhysicsModifyBoneConstraint): boolean;
    AddSyncBone(value: ApiResources.KawaiiPhysicsSyncBone): void;
    ClearSyncBones(): void;
    GetNumSyncBones(): number;
    GetSyncBone(index: number): ApiResources.KawaiiPhysicsSyncBone;
    SetSyncBone(index: number, value: ApiResources.KawaiiPhysicsSyncBone): boolean;
    SetDampingCurveData(value: ApiResources.FloatCurve): void;
    GetDampingCurveData(): ApiResources.FloatCurve;
    SetStiffnessCurveData(value: ApiResources.FloatCurve): void;
    GetStiffnessCurveData(): ApiResources.FloatCurve;
    SetWorldDampingLocationCurveData(value: ApiResources.FloatCurve): void;
    GetWorldDampingLocationCurveData(): ApiResources.FloatCurve;
    SetWorldDampingRotationCurveData(value: ApiResources.FloatCurve): void;
    GetWorldDampingRotationCurveData(): ApiResources.FloatCurve;
    SetRadiusCurveData(value: ApiResources.FloatCurve): void;
    GetRadiusCurveData(): ApiResources.FloatCurve;
    SetLimitAngleCurveData(value: ApiResources.FloatCurve): void;
    GetLimitAngleCurveData(): ApiResources.FloatCurve;
    SetAlpha(alpha: number): void;
    GetAlpha(): number;
    ResetDynamics(): void;
    SetNeedWarmUp(value: boolean): void;
    GetNeedWarmUp(): boolean;
    GetDiagnostic(): string;
    static new(): KawaiiPhysics;
}
export type KawaiiPhysics = KawaiiPhysicsInstance;
export declare function KawaiiPhysics(): KawaiiPhysics;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class KinematicCharacterControllerInstance {
    private constructor();
    get collisionLayer(): number;
    set collisionLayer(value: number);
    get collisionMask(): number;
    set collisionMask(value: number);
    get gravityFactor(): number;
    set gravityFactor(value: number);
    get stepHeight(): number;
    set stepHeight(value: number);
    get maxJumpHeight(): number;
    set maxJumpHeight(value: number);
    get jumpSpeed(): number;
    set jumpSpeed(value: number);
    get fallSpeed(): number;
    set fallSpeed(value: number);
    get maxSlope(): number;
    set maxSlope(value: number);
    get linearDamping(): number;
    set linearDamping(value: number);
    get angularDamping(): number;
    set angularDamping(value: number);
    get gravity(): ApiMath.Vector3;
    set gravity(value: ApiMath.Vector3);
    get physicsWorld(): PhysicsWorld;
    SetCollisionLayer(layer: number): void;
    SetCollisionMask(mask: number): void;
    SetCollisionLayerAndMask(layer: number, mask: number): void;
    SetGravity(gravity: ApiMath.Vector3): void;
    SetGravityFactor(factor: number): void;
    GetGravityFactor(): number;
    SetLinearDamping(damping: number): void;
    GetLinearDamping(): number;
    SetAngularDamping(angularDamping: number): void;
    GetAngularDamping(): number;
    SetStepHeight(stepHeight: number): void;
    GetStepHeight(): number;
    SetMaxJumpHeight(maxJumpHeight: number): void;
    GetMaxJumpHeight(): number;
    SetFallSpeed(fallSpeed: number): void;
    GetFallSpeed(): number;
    SetJumpSpeed(jumpSpeed: number): void;
    GetJumpSpeed(): number;
    SetMaxSlope(maxSlope: number): void;
    GetMaxSlope(): number;
    SetWalkDirection(walkDir: ApiMath.Vector3): void;
    OnGround(): boolean;
    ApplyImpulse(impulse: ApiMath.Vector3): void;
    CanJump(): boolean;
    SetAngularVelocity(velocity: ApiMath.Vector3): void;
    GetAngularVelocity(): ApiMath.Vector3;
    SetLinearVelocity(velocity: ApiMath.Vector3): void;
    GetLinearVelocity(): ApiMath.Vector3;
    Warp(position: ApiMath.Vector3): void;
    static new(): KinematicCharacterController;
    Jump(...args: []): void;
    Jump(...args: [jump: ApiMath.Vector3]): void;
}
export type KinematicCharacterController = KinematicCharacterControllerInstance;
export declare function KinematicCharacterController(): KinematicCharacterController;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class LocalFogVolumeInstance {
    private constructor();
    get albedo(): ApiMath.Color;
    set albedo(value: ApiMath.Color);
    get emissive(): ApiMath.Color;
    set emissive(value: ApiMath.Color);
    get radialExtinction(): number;
    set radialExtinction(value: number);
    get heightExtinction(): number;
    set heightExtinction(value: number);
    get heightFalloff(): number;
    set heightFalloff(value: number);
    get radialFalloff(): number;
    set radialFalloff(value: number);
    get phaseG(): number;
    set phaseG(value: number);
    get maxDrawDistance(): number;
    set maxDrawDistance(value: number);
    SetAlbedo(albedo: ApiMath.Color): void;
    GetAlbedo(): ApiMath.Color;
    SetEmissive(emissive: ApiMath.Color): void;
    GetEmissive(): ApiMath.Color;
    SetRadialExtinction(extinction: number): void;
    GetRadialExtinction(): number;
    SetHeightExtinction(extinction: number): void;
    GetHeightExtinction(): number;
    SetHeightFalloff(falloff: number): void;
    GetHeightFalloff(): number;
    SetRadialFalloff(falloff: number): void;
    GetRadialFalloff(): number;
    SetPhaseG(phaseG: number): void;
    GetPhaseG(): number;
    SetMaxDrawDistance(distance: number): void;
    GetMaxDrawDistance(): number;
}
export type LocalFogVolume = LocalFogVolumeInstance;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class LogicComponentInstance {
    private constructor();
}
export type LogicComponent = LogicComponentInstance;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class LuaScriptInstanceInstance {
    private constructor();
    get scriptObjectType(): string;
    set scriptObjectType(value: string);
    CreateObject(scriptObjectType: string): boolean;
    SetScriptObjectType(scriptObjectType: string): void;
    UnsubscribeFromEvent(eventName: string): void;
    UnsubscribeFromAllEvents(): void;
    UnsubscribeFromAllEventsExcept(exceptionNames: ReadonlyArray<string>): void;
    HasSubscribedToEvent(eventName: string): boolean;
    GetScriptObjectType(): string;
}
export type LuaScriptInstance = LuaScriptInstanceInstance;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class MergedStaticModelInstance {
    private constructor();
    get numSources(): number;
    GetNumSources(): number;
    GetSource(index: number): StaticModel;
}
export type MergedStaticModel = MergedStaticModelInstance;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class NavAreaInstance {
    private constructor();
    get areaID(): number;
    set areaID(value: number);
    get boundingBox(): ApiMath.BoundingBox;
    set boundingBox(value: ApiMath.BoundingBox);
    get worldBoundingBox(): ApiMath.BoundingBox;
    GetAreaID(): number;
    SetAreaID(param0: number): void;
    GetBoundingBox(): ApiMath.BoundingBox;
    SetBoundingBox(bnds: ApiMath.BoundingBox): void;
    GetWorldBoundingBox(): ApiMath.BoundingBox;
}
export type NavArea = NavAreaInstance;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class NavigableInstance {
    private constructor();
    get recursive(): boolean;
    set recursive(value: boolean);
    SetRecursive(enable: boolean): void;
    IsRecursive(): boolean;
}
export type Navigable = NavigableInstance;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class NavigationMeshInstance {
    private constructor();
    get tileSize(): number;
    set tileSize(value: number);
    get cellSize(): number;
    set cellSize(value: number);
    get cellHeight(): number;
    set cellHeight(value: number);
    get agentHeight(): number;
    set agentHeight(value: number);
    get agentRadius(): number;
    set agentRadius(value: number);
    get agentMaxClimb(): number;
    set agentMaxClimb(value: number);
    get agentMaxSlope(): number;
    set agentMaxSlope(value: number);
    get regionMinSize(): number;
    set regionMinSize(value: number);
    get regionMergeSize(): number;
    set regionMergeSize(value: number);
    get edgeMaxLength(): number;
    set edgeMaxLength(value: number);
    get edgeMaxError(): number;
    set edgeMaxError(value: number);
    get detailSampleDistance(): number;
    set detailSampleDistance(value: number);
    get detailSampleMaxError(): number;
    set detailSampleMaxError(value: number);
    get padding(): ApiMath.Vector3;
    set padding(value: ApiMath.Vector3);
    get partitionType(): number;
    set partitionType(value: number);
    get drawOffMeshConnections(): boolean;
    set drawOffMeshConnections(value: boolean);
    get drawNavAreas(): boolean;
    set drawNavAreas(value: boolean);
    get initialized(): boolean;
    get boundingBox(): ApiMath.BoundingBox;
    get worldBoundingBox(): ApiMath.BoundingBox;
    get numTiles(): ApiMath.IntVector2;
    SetTileSize(size: number): void;
    SetCellSize(size: number): void;
    SetCellHeight(height: number): void;
    SetAgentHeight(height: number): void;
    SetAgentRadius(radius: number): void;
    SetAgentMaxClimb(maxClimb: number): void;
    SetAgentMaxSlope(maxSlope: number): void;
    SetRegionMinSize(size: number): void;
    SetRegionMergeSize(size: number): void;
    SetEdgeMaxLength(length: number): void;
    SetEdgeMaxError(error: number): void;
    SetDetailSampleDistance(distance: number): void;
    SetDetailSampleMaxError(error: number): void;
    SetPadding(padding: ApiMath.Vector3): void;
    SetAreaCost(areaID: number, cost: number): void;
    Allocate(boundingBox: ApiMath.BoundingBox, maxTiles: number): boolean;
    Build(): boolean;
    GetTileData(tile: ApiMath.IntVector2): ApiResources.VectorBuffer;
    AddTile(tileData: ApiResources.VectorBuffer): boolean;
    RemoveTile(tile: ApiMath.IntVector2): void;
    RemoveAllTiles(): void;
    HasTile(tile: ApiMath.IntVector2): boolean;
    GetTileBoudningBox(tile: ApiMath.IntVector2): ApiMath.BoundingBox;
    GetTileIndex(position: ApiMath.Vector3): ApiMath.IntVector2;
    SetPartitionType(aType: number): void;
    SetDrawOffMeshConnections(enable: boolean): void;
    SetDrawNavAreas(enable: boolean): void;
    GetRandomPoint(): ApiMath.Vector3;
    DrawDebugGeometry(depthTest: boolean): void;
    GetTileSize(): number;
    GetCellSize(): number;
    GetCellHeight(): number;
    GetAgentHeight(): number;
    GetAgentRadius(): number;
    GetAgentMaxClimb(): number;
    GetAgentMaxSlope(): number;
    GetRegionMinSize(): number;
    GetRegionMergeSize(): number;
    GetEdgeMaxLength(): number;
    GetEdgeMaxError(): number;
    GetDetailSampleDistance(): number;
    GetDetailSampleMaxError(): number;
    GetPadding(): ApiMath.Vector3;
    GetAreaCost(areaID: number): number;
    IsInitialized(): boolean;
    GetBoundingBox(): ApiMath.BoundingBox;
    GetWorldBoundingBox(): ApiMath.BoundingBox;
    GetNumTiles(): ApiMath.IntVector2;
    GetPartitionType(): number;
    GetDrawOffMeshConnections(): boolean;
    GetDrawNavAreas(): boolean;
    BuildByBoundingBox(boundingBox: ApiMath.BoundingBox): boolean;
    BuildByIntVector2(from: ApiMath.IntVector2, to: ApiMath.IntVector2): boolean;
    FindNearestPoint(...args: [point: ApiMath.Vector3]): ApiMath.Vector3;
    FindNearestPoint(...args: [point: ApiMath.Vector3, extents: ApiMath.Vector3]): ApiMath.Vector3;
    MoveAlongSurface(...args: [start: ApiMath.Vector3, end_: ApiMath.Vector3]): ApiMath.Vector3;
    MoveAlongSurface(...args: [start: ApiMath.Vector3, end_: ApiMath.Vector3, extents: ApiMath.Vector3]): ApiMath.Vector3;
    MoveAlongSurface(...args: [
        start: ApiMath.Vector3,
        end_: ApiMath.Vector3,
        extents: ApiMath.Vector3,
        maxVisited: number
    ]): ApiMath.Vector3;
    FindPath(...args: [start: ApiMath.Vector3, end_: ApiMath.Vector3]): ReadonlyArray<ApiMath.Vector3>;
    FindPath(...args: [start: ApiMath.Vector3, end_: ApiMath.Vector3, extents: ApiMath.Vector3]): ReadonlyArray<ApiMath.Vector3>;
    GetRandomPointInCircle(...args: [center: ApiMath.Vector3, radius: number]): ApiMath.Vector3;
    GetRandomPointInCircle(...args: [center: ApiMath.Vector3, radius: number, extents: ApiMath.Vector3]): ApiMath.Vector3;
    GetDistanceToWall(...args: [point: ApiMath.Vector3, radius: number]): number;
    GetDistanceToWall(...args: [point: ApiMath.Vector3, radius: number, extents: ApiMath.Vector3]): number;
    Raycast(...args: [start: ApiMath.Vector3, end_: ApiMath.Vector3]): ApiMath.Vector3;
    Raycast(...args: [start: ApiMath.Vector3, end_: ApiMath.Vector3, extents: ApiMath.Vector3]): ApiMath.Vector3;
}
export type NavigationMesh = NavigationMeshInstance;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class NetworkPriorityInstance {
    private constructor();
    get basePriority(): number;
    set basePriority(value: number);
    get distanceFactor(): number;
    set distanceFactor(value: number);
    get minPriority(): number;
    set minPriority(value: number);
    get alwaysUpdateOwner(): boolean;
    set alwaysUpdateOwner(value: boolean);
    SetBasePriority(priority: number): void;
    SetDistanceFactor(factor: number): void;
    SetMinPriority(priority: number): void;
    SetAlwaysUpdateOwner(enable: boolean): void;
    GetBasePriority(): number;
    GetDistanceFactor(): number;
    GetMinPriority(): number;
    GetAlwaysUpdateOwner(): boolean;
    CheckUpdate(distance: number, accumulator: number): boolean;
}
export type NetworkPriority = NetworkPriorityInstance;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class ObstacleInstance {
    private constructor();
    get radius(): number;
    set radius(value: number);
    get height(): number;
    set height(value: number);
    DrawDebugGeometry(depthTest: boolean): void;
    SetRadius(radius: number): void;
    SetHeight(height: number): void;
    GetRadius(): number;
    GetHeight(): number;
}
export type Obstacle = ObstacleInstance;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class OffMeshConnectionInstance {
    private constructor();
    get endPoint(): Node;
    set endPoint(value: Node);
    get radius(): number;
    set radius(value: number);
    get bidirectional(): boolean;
    set bidirectional(value: boolean);
    get mask(): number;
    set mask(value: number);
    get areaID(): number;
    set areaID(value: number);
    SetEndPoint(node: Node): void;
    SetRadius(radius: number): void;
    SetBidirectional(enabled: boolean): void;
    SetMask(newMask: number): void;
    SetAreaID(newAreaID: number): void;
    GetEndPoint(): Node;
    GetRadius(): number;
    IsBidirectional(): boolean;
    GetMask(): number;
    GetAreaID(): number;
}
export type OffMeshConnection = OffMeshConnectionInstance;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class PaintableInstance {
    private constructor();
    get paintResolution(): number;
    set paintResolution(value: number);
    get targetDrawable(): Drawable;
    SetPaintResolution(resolution: number): void;
    GetPaintResolution(): number;
    GetTargetDrawable(): Drawable;
    GetPaintMap(...options: [paintSurfaceIndex?: number]): ApiResources.Texture2DArray;
    RaycastUV(worldRay: ApiMath.Ray, ...options: [maxDistance?: number]): PaintRaycastHit;
    PaintAtUV(paintSurfaceIndex: number, uv: ApiMath.Vector2, brush: PaintBrush): boolean;
    PaintAtRay(worldRay: ApiMath.Ray, brush: PaintBrush, ...options: [maxDistance?: number]): boolean;
    ClearPaint(...options: [paintSurfaceIndex?: number]): boolean;
    CommitDirtyPaintMaps(): boolean;
}
export type Paintable = PaintableInstance;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class ParticleEmitterInstance {
    private constructor();
    get effect(): ApiResources.ParticleEffect;
    set effect(value: ApiResources.ParticleEffect);
    get numParticles(): number;
    set numParticles(value: number);
    get emitting(): boolean;
    set emitting(value: boolean);
    get serializeParticles(): boolean;
    set serializeParticles(value: boolean);
    get autoRemoveMode(): number;
    set autoRemoveMode(value: number);
    SetEffect(effect: ApiResources.ParticleEffect): void;
    SetNumParticles(num: number): void;
    SetEmitting(enable: boolean): void;
    SetSerializeParticles(enable: boolean): void;
    SetAutoRemoveMode(mode: number): void;
    ResetEmissionTimer(): void;
    RemoveAllParticles(): void;
    Reset(): void;
    ApplyEffect(): void;
    GetEffect(): ApiResources.ParticleEffect;
    GetNumParticles(): number;
    IsEmitting(): boolean;
    GetSerializeParticles(): boolean;
    GetAutoRemoveMode(): number;
}
export type ParticleEmitter = ParticleEmitterInstance;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class ParticleEmitter2DInstance {
    private constructor();
    get effect(): ApiResources.ParticleEffect2D;
    set effect(value: ApiResources.ParticleEffect2D);
    get sprite(): ApiResources.Sprite2D;
    set sprite(value: ApiResources.Sprite2D);
    get blendMode(): number;
    set blendMode(value: number);
    get emitting(): boolean;
    set emitting(value: boolean);
    SetEffect(effect: ApiResources.ParticleEffect2D): void;
    SetSprite(sprite: ApiResources.Sprite2D): void;
    SetBlendMode(blendMode: number): void;
    SetEmitting(emitting: boolean): void;
    GetEffect(): ApiResources.ParticleEffect2D;
    GetSprite(): ApiResources.Sprite2D;
    GetBlendMode(): number;
    IsEmitting(): boolean;
}
export type ParticleEmitter2D = ParticleEmitter2DInstance;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class PhysicsWorld2DInstance {
    private constructor();
    get updateEnabled(): boolean;
    set updateEnabled(value: boolean);
    get drawShape(): boolean;
    set drawShape(value: boolean);
    get drawJoint(): boolean;
    set drawJoint(value: boolean);
    get drawAabb(): boolean;
    set drawAabb(value: boolean);
    get drawPair(): boolean;
    set drawPair(value: boolean);
    get drawCenterOfMass(): boolean;
    set drawCenterOfMass(value: boolean);
    get allowSleeping(): boolean;
    set allowSleeping(value: boolean);
    get warmStarting(): boolean;
    set warmStarting(value: boolean);
    get continuousPhysics(): boolean;
    set continuousPhysics(value: boolean);
    get subStepping(): boolean;
    set subStepping(value: boolean);
    get autoClearForces(): boolean;
    set autoClearForces(value: boolean);
    get gravity(): ApiMath.Vector2;
    set gravity(value: ApiMath.Vector2);
    get velocityIterations(): number;
    set velocityIterations(value: number);
    get positionIterations(): number;
    set positionIterations(value: number);
    DrawDebugGeometry(): void;
    SetUpdateEnabled(enable: boolean): void;
    SetDrawShape(drawShape: boolean): void;
    SetDrawJoint(drawJoint: boolean): void;
    SetDrawAabb(drawAabb: boolean): void;
    SetDrawPair(drawPair: boolean): void;
    SetDrawCenterOfMass(drawCenterOfMass: boolean): void;
    SetAllowSleeping(enable: boolean): void;
    SetWarmStarting(enable: boolean): void;
    SetContinuousPhysics(enable: boolean): void;
    SetSubStepping(enable: boolean): void;
    SetGravity(gravity: ApiMath.Vector2): void;
    SetAutoClearForces(enable: boolean): void;
    SetVelocityIterations(velocityIterations: number): void;
    SetPositionIterations(positionIterations: number): void;
    Raycast(startPoint: ApiMath.Vector2, endPoint: ApiMath.Vector2, ...options: [collisionMask?: number]): ReadonlyArray<PhysicsRaycastResult2D>;
    RaycastSingle(startPoint: ApiMath.Vector2, endPoint: ApiMath.Vector2, ...options: [collisionMask?: number]): PhysicsRaycastResult2D;
    GetRigidBody(point: ApiMath.Vector2, ...options: [collisionMask?: number]): RigidBody2D;
    GetRigidBodies(aabb: ApiMath.Rect, ...options: [collisionMask?: number]): ReadonlyArray<RigidBody2D>;
    IsUpdateEnabled(): boolean;
    GetDrawShape(): boolean;
    GetDrawJoint(): boolean;
    GetDrawAabb(): boolean;
    GetDrawPair(): boolean;
    GetDrawCenterOfMass(): boolean;
    GetAllowSleeping(): boolean;
    GetWarmStarting(): boolean;
    GetContinuousPhysics(): boolean;
    GetSubStepping(): boolean;
    GetAutoClearForces(): boolean;
    GetGravity(): ApiMath.Vector2;
    GetVelocityIterations(): number;
    GetPositionIterations(): number;
    GetRigidBodyByScreenX(screenX: number, screenY: number, ...options: [collisionMask?: number]): RigidBody2D;
}
export type PhysicsWorld2D = PhysicsWorld2DInstance;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class PlaneWaterSurfaceInstance {
    private constructor();
    SetHeight(height: number): void;
    GetHeight(): number;
}
export type PlaneWaterSurface = PlaneWaterSurfaceInstance;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class PrefabReferenceInstance {
    private constructor();
    get prefab(): ApiResources.PrefabResource;
    get prefabPath(): string;
    get instanceNode(): Node;
    SetPrefab(resourceName: string): void;
    GetPrefab(): ApiResources.PrefabResource;
    GetPrefabPath(): string;
    GetInstanceNode(): Node;
    Inline(): void;
}
export type PrefabReference = PrefabReferenceInstance;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class ProceduralSkyInstance {
    private constructor();
    get skyTopColor(): ApiMath.Color;
    set skyTopColor(value: ApiMath.Color);
    get skyHorizonColor(): ApiMath.Color;
    set skyHorizonColor(value: ApiMath.Color);
    get skyCurve(): number;
    set skyCurve(value: number);
    get skyEnergy(): number;
    set skyEnergy(value: number);
    get groundBottomColor(): ApiMath.Color;
    set groundBottomColor(value: ApiMath.Color);
    get groundHorizonColor(): ApiMath.Color;
    set groundHorizonColor(value: ApiMath.Color);
    get groundCurve(): number;
    set groundCurve(value: number);
    get groundEnergy(): number;
    set groundEnergy(value: number);
    get sunAngleMax(): number;
    set sunAngleMax(value: number);
    get sunCurve(): number;
    set sunCurve(value: number);
    get sunDiskSize(): number;
    set sunDiskSize(value: number);
    get sunEnergy(): number;
    set sunEnergy(value: number);
    get exposure(): number;
    set exposure(value: number);
    get sunLight(): Light;
    get skybox(): Skybox;
    get material(): ApiResources.Material;
    SetSkyTopColor(color: ApiMath.Color): void;
    SetSkyHorizonColor(color: ApiMath.Color): void;
    SetSkyCurve(curve: number): void;
    SetSkyEnergy(energy: number): void;
    SetGroundBottomColor(color: ApiMath.Color): void;
    SetGroundHorizonColor(color: ApiMath.Color): void;
    SetGroundCurve(curve: number): void;
    SetGroundEnergy(energy: number): void;
    SetSunAngleMax(degrees: number): void;
    SetSunCurve(curve: number): void;
    SetSunDiskSize(degrees: number): void;
    SetSunEnergy(energy: number): void;
    SetExposure(exposure: number): void;
    SetSunLight(light: Option<Light>): void;
    GetSkyTopColor(): ApiMath.Color;
    GetSkyHorizonColor(): ApiMath.Color;
    GetSkyCurve(): number;
    GetSkyEnergy(): number;
    GetGroundBottomColor(): ApiMath.Color;
    GetGroundHorizonColor(): ApiMath.Color;
    GetGroundCurve(): number;
    GetGroundEnergy(): number;
    GetSunAngleMax(): number;
    GetSunCurve(): number;
    GetSunDiskSize(): number;
    GetSunEnergy(): number;
    GetExposure(): number;
    GetSunLight(): Light;
    GetSkybox(): Skybox;
    GetMaterial(): ApiResources.Material;
}
export type ProceduralSky = ProceduralSkyInstance;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class RaycastVehicleInstance {
    private constructor();
    get RIGHT_UP_FORWARD(): ApiMath.IntVector3;
    get RIGHT_FORWARD_UP(): ApiMath.IntVector3;
    get UP_FORWARD_RIGHT(): ApiMath.IntVector3;
    get UP_RIGHT_FORWARD(): ApiMath.IntVector3;
    get FORWARD_RIGHT_UP(): ApiMath.IntVector3;
    get FORWARD_UP_RIGHT(): ApiMath.IntVector3;
    ApplyAttributes(): void;
    AddWheel(wheelNode: Node, wheelDirection: ApiMath.Vector3, wheelAxle: ApiMath.Vector3, restLength: number, wheelRadius: number, frontWheel: boolean): void;
    ResetSuspension(): void;
    UpdateWheelTransform(wheel: number, interpolated: boolean): void;
    SetSteeringValue(wheel: number, steeringValue: number): void;
    SetWheelSuspensionStiffness(wheel: number, stiffness: number): void;
    SetWheelDampingRelaxation(wheel: number, damping: number): void;
    SetWheelDampingCompression(wheel: number, compression: number): void;
    SetWheelFrictionSlip(wheel: number, slip: number): void;
    SetWheelRollInfluence(wheel: number, rollInfluence: number): void;
    SetEngineForce(wheel: number, force: number): void;
    SetBrake(wheel: number, force: number): void;
    SetWheelRadius(wheel: number, wheelRadius: number): void;
    ResetWheels(): void;
    SetWheelRestLength(wheel: number, length: number): void;
    SetWheelSkidInfo(wheel: number, factor: number): void;
    WheelIsGrounded(wheel: number): boolean;
    SetMaxSuspensionTravel(wheel: number, maxSuspensionTravel: number): void;
    SetWheelDirection(wheel: number, direction: ApiMath.Vector3): void;
    SetWheelAxle(wheel: number, axle: ApiMath.Vector3): void;
    SetMaxSideSlipSpeed(speed: number): void;
    SetWheelSkidInfoCumulative(wheel: number, skid: number): void;
    SetInAirRPM(rpm: number): void;
    Init(): void;
    GetWheelPosition(wheel: number): ApiMath.Vector3;
    GetWheelRotation(wheel: number): ApiMath.Quaternion;
    GetWheelConnectionPoint(wheel: number): ApiMath.Vector3;
    GetNumWheels(): number;
    GetSteeringValue(wheel: number): number;
    GetWheelSuspensionStiffness(wheel: number): number;
    GetWheelDampingRelaxation(wheel: number): number;
    GetWheelDampingCompression(wheel: number): number;
    GetWheelFrictionSlip(wheel: number): number;
    GetWheelRollInfluence(wheel: number): number;
    GetEngineForce(wheel: number): number;
    GetBrake(wheel: number): number;
    GetWheelRadius(wheel: number): number;
    GetWheelRestLength(wheel: number): number;
    GetWheelSkidInfo(wheel: number): number;
    GetMaxSuspensionTravel(wheel: number): number;
    GetWheelSideSlipSpeed(wheel: number): number;
    GetMaxSideSlipSpeed(): number;
    GetWheelSkidInfoCumulative(wheel: number): number;
    GetWheelDirection(wheel: number): ApiMath.Vector3;
    IsFrontWheel(wheel: number): boolean;
    GetWheelAxle(wheel: number): ApiMath.Vector3;
    GetContactPosition(wheel: number): ApiMath.Vector3;
    GetContactNormal(wheel: number): ApiMath.Vector3;
    GetInAirRPM(): number;
    GetCoordinateSystem(): ApiMath.IntVector3;
    static new(): RaycastVehicle;
    SetCoordinateSystem(...args: []): void;
    SetCoordinateSystem(...args: [coordinateSystem: ApiMath.IntVector3]): void;
}
export type RaycastVehicle = RaycastVehicleInstance;
export declare function RaycastVehicle(): RaycastVehicle;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class Renderer2DInstance {
    private constructor();
    AddDrawable(drawable: Drawable2D): void;
    RemoveDrawable(drawable: Drawable2D): void;
    GetMaterial(texture: ApiResources.Texture2D, blendMode: number): ApiResources.Material;
}
export type Renderer2D = Renderer2DInstance;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class RibbonTrailInstance {
    private constructor();
    get material(): ApiResources.Material;
    set material(value: ApiResources.Material);
    get vertexDistance(): number;
    set vertexDistance(value: number);
    get width(): number;
    set width(value: number);
    get startColor(): ApiMath.Color;
    set startColor(value: ApiMath.Color);
    get endColor(): ApiMath.Color;
    set endColor(value: ApiMath.Color);
    get startScale(): number;
    set startScale(value: number);
    get endScale(): number;
    set endScale(value: number);
    get trailType(): number;
    set trailType(value: number);
    get baseVelocity(): ApiMath.Vector3;
    set baseVelocity(value: ApiMath.Vector3);
    get sorted(): boolean;
    set sorted(value: boolean);
    get lifetime(): number;
    set lifetime(value: number);
    get tailColumn(): number;
    set tailColumn(value: number);
    get emitting(): boolean;
    set emitting(value: boolean);
    get updateInvisible(): boolean;
    set updateInvisible(value: boolean);
    get animationLodBias(): number;
    set animationLodBias(value: number);
    SetMaterial(material: ApiResources.Material): void;
    SetVertexDistance(length: number): void;
    SetWidth(width: number): void;
    SetStartColor(c: ApiMath.Color): void;
    SetEndColor(c: ApiMath.Color): void;
    SetStartScale(startScale: number): void;
    SetEndScale(endScale: number): void;
    SetTrailType(typeValue: number): void;
    SetBaseVelocity(baseVelocity: ApiMath.Vector3): void;
    SetSorted(enable: boolean): void;
    SetLifetime(time: number): void;
    SetEmitting(emitting: boolean): void;
    SetUpdateInvisible(updateInvisible: boolean): void;
    SetTailColumn(tailColumn: number): void;
    SetAnimationLodBias(bias: number): void;
    Commit(): void;
    GetMaterial(): ApiResources.Material;
    GetVertexDistance(): number;
    GetWidth(): number;
    GetStartColor(): ApiMath.Color;
    GetEndColor(): ApiMath.Color;
    GetStartScale(): number;
    GetEndScale(): number;
    GetTrailType(): number;
    GetBaseVelocity(): ApiMath.Vector3;
    IsSorted(): boolean;
    GetLifetime(): number;
    GetTailColumn(): number;
    IsEmitting(): boolean;
    GetUpdateInvisible(): boolean;
    GetAnimationLodBias(): number;
}
export type RibbonTrail = RibbonTrailInstance;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class RigidBody2DInstance {
    private constructor();
    get bodyType(): number;
    set bodyType(value: number);
    get mass(): number;
    set mass(value: number);
    get inertia(): number;
    set inertia(value: number);
    get massCenter(): ApiMath.Vector2;
    set massCenter(value: ApiMath.Vector2);
    get useFixtureMass(): boolean;
    set useFixtureMass(value: boolean);
    get linearDamping(): number;
    set linearDamping(value: number);
    get angularDamping(): number;
    set angularDamping(value: number);
    get allowSleep(): boolean;
    set allowSleep(value: boolean);
    get fixedRotation(): boolean;
    set fixedRotation(value: boolean);
    get bullet(): boolean;
    set bullet(value: boolean);
    get gravityScale(): number;
    set gravityScale(value: number);
    get awake(): boolean;
    set awake(value: boolean);
    get linearVelocity(): ApiMath.Vector2;
    set linearVelocity(value: ApiMath.Vector2);
    get angularVelocity(): number;
    set angularVelocity(value: number);
    SetBodyType(bodyType: number): void;
    SetMass(mass: number): void;
    SetInertia(inertia: number): void;
    SetMassCenter(center: ApiMath.Vector2): void;
    SetUseFixtureMass(useFixtureMass: boolean): void;
    SetLinearDamping(linearDamping: number): void;
    SetAngularDamping(angularDamping: number): void;
    SetAllowSleep(allowSleep: boolean): void;
    SetFixedRotation(fixedRotation: boolean): void;
    SetBullet(bullet: boolean): void;
    SetGravityScale(gravityScale: number): void;
    SetAwake(awake: boolean): void;
    SetLinearVelocity(linearVelocity: ApiMath.Vector2): void;
    SetAngularVelocity(angularVelocity: number): void;
    ApplyForce(force: ApiMath.Vector2, point: ApiMath.Vector2, wake: boolean): void;
    ApplyForceToCenter(force: ApiMath.Vector2, wake: boolean): void;
    ApplyTorque(torque: number, wake: boolean): void;
    ApplyLinearImpulse(impulse: ApiMath.Vector2, point: ApiMath.Vector2, wake: boolean): void;
    ApplyLinearImpulseToCenter(impulse: ApiMath.Vector2, wake: boolean): void;
    ApplyAngularImpulse(impulse: number, wake: boolean): void;
    GetBodyType(): number;
    GetMass(): number;
    GetInertia(): number;
    GetMassCenter(): ApiMath.Vector2;
    GetUseFixtureMass(): boolean;
    GetLinearDamping(): number;
    GetAngularDamping(): number;
    IsAllowSleep(): boolean;
    IsFixedRotation(): boolean;
    IsBullet(): boolean;
    GetGravityScale(): number;
    IsAwake(): boolean;
    GetLinearVelocity(): ApiMath.Vector2;
    GetAngularVelocity(): number;
}
export type RigidBody2D = RigidBody2DInstance;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class SkinTextureBufferInstance {
    private constructor();
    get skinTexture(): ApiResources.Texture2D;
    GetSkinTexture(): ApiResources.Texture2D;
}
export type SkinTextureBuffer = SkinTextureBufferInstance;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class SkyAtmosphereInstance {
    private constructor();
    get renderSky(): boolean;
    set renderSky(value: boolean);
    get bottomRadius(): number;
    set bottomRadius(value: number);
    get atmosphereHeight(): number;
    set atmosphereHeight(value: number);
    get groundAlbedo(): ApiMath.Color;
    set groundAlbedo(value: ApiMath.Color);
    get rayleighScattering(): ApiMath.Color;
    set rayleighScattering(value: ApiMath.Color);
    get rayleighScatteringScale(): number;
    set rayleighScatteringScale(value: number);
    get rayleighScaleHeight(): number;
    set rayleighScaleHeight(value: number);
    get mieScattering(): ApiMath.Color;
    set mieScattering(value: ApiMath.Color);
    get mieScatteringScale(): number;
    set mieScatteringScale(value: number);
    get mieAbsorption(): ApiMath.Color;
    set mieAbsorption(value: ApiMath.Color);
    get mieAbsorptionScale(): number;
    set mieAbsorptionScale(value: number);
    get mieScaleHeight(): number;
    set mieScaleHeight(value: number);
    get mieAnisotropy(): number;
    set mieAnisotropy(value: number);
    get absorption(): ApiMath.Color;
    set absorption(value: ApiMath.Color);
    get absorptionScale(): number;
    set absorptionScale(value: number);
    get absorptionTipAltitude(): number;
    set absorptionTipAltitude(value: number);
    get absorptionTipValue(): number;
    set absorptionTipValue(value: number);
    get absorptionWidth(): number;
    set absorptionWidth(value: number);
    get multiScatteringFactor(): number;
    set multiScatteringFactor(value: number);
    get skyLuminanceFactor(): ApiMath.Color;
    set skyLuminanceFactor(value: ApiMath.Color);
    get aerialPerspectiveDistanceScale(): number;
    set aerialPerspectiveDistanceScale(value: number);
    get aerialPerspectiveStartDepth(): number;
    set aerialPerspectiveStartDepth(value: number);
    get traceSampleCountScale(): number;
    set traceSampleCountScale(value: number);
    get transmittanceMinLightElevation(): number;
    set transmittanceMinLightElevation(value: number);
    get transformMode(): number;
    set transformMode(value: number);
    get sunLight(): Light;
    set sunLight(value: Light);
    get secondLight(): Light;
    set secondLight(value: Light);
    get planetCenter(): ApiMath.Vector3;
    get parameterRevision(): number;
    SetRenderSky(enable: boolean): void;
    GetRenderSky(): boolean;
    SetBottomRadius(value: number): void;
    GetBottomRadius(): number;
    SetAtmosphereHeight(value: number): void;
    GetAtmosphereHeight(): number;
    SetGroundAlbedo(value: ApiMath.Color): void;
    GetGroundAlbedo(): ApiMath.Color;
    SetRayleighScattering(value: ApiMath.Color): void;
    GetRayleighScattering(): ApiMath.Color;
    SetRayleighScatteringScale(value: number): void;
    GetRayleighScatteringScale(): number;
    SetRayleighScaleHeight(value: number): void;
    GetRayleighScaleHeight(): number;
    SetMieScattering(value: ApiMath.Color): void;
    GetMieScattering(): ApiMath.Color;
    SetMieScatteringScale(value: number): void;
    GetMieScatteringScale(): number;
    SetMieAbsorption(value: ApiMath.Color): void;
    GetMieAbsorption(): ApiMath.Color;
    SetMieAbsorptionScale(value: number): void;
    GetMieAbsorptionScale(): number;
    SetMieScaleHeight(value: number): void;
    GetMieScaleHeight(): number;
    SetMieAnisotropy(value: number): void;
    GetMieAnisotropy(): number;
    SetAbsorption(value: ApiMath.Color): void;
    GetAbsorption(): ApiMath.Color;
    SetAbsorptionScale(value: number): void;
    GetAbsorptionScale(): number;
    SetAbsorptionTipAltitude(value: number): void;
    GetAbsorptionTipAltitude(): number;
    SetAbsorptionTipValue(value: number): void;
    GetAbsorptionTipValue(): number;
    SetAbsorptionWidth(value: number): void;
    GetAbsorptionWidth(): number;
    SetMultiScatteringFactor(value: number): void;
    GetMultiScatteringFactor(): number;
    SetSkyLuminanceFactor(value: ApiMath.Color): void;
    GetSkyLuminanceFactor(): ApiMath.Color;
    SetAerialPerspectiveDistanceScale(value: number): void;
    GetAerialPerspectiveDistanceScale(): number;
    SetAerialPerspectiveStartDepth(value: number): void;
    GetAerialPerspectiveStartDepth(): number;
    SetTraceSampleCountScale(value: number): void;
    GetTraceSampleCountScale(): number;
    SetTransmittanceMinLightElevation(value: number): void;
    GetTransmittanceMinLightElevation(): number;
    SetTransformMode(mode: number): void;
    GetTransformMode(): number;
    GetPlanetCenter(): ApiMath.Vector3;
    SetSunLight(light: Light): void;
    GetSunLight(): Light;
    SetSecondLight(light: Light): void;
    GetSecondLight(): Light;
    GetParameterRevision(): number;
}
export type SkyAtmosphere = SkyAtmosphereInstance;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class SkyLightCaptureInstance {
    private constructor();
    get includeClouds(): boolean;
    set includeClouds(value: boolean);
    get skybox(): Skybox;
    get captureSource(): number;
    set captureSource(value: number);
    get resolution(): number;
    set resolution(value: number);
    get timeSliced(): boolean;
    set timeSliced(value: boolean);
    get updateMode(): number;
    set updateMode(value: number);
    get minCaptureInterval(): number;
    set minCaptureInterval(value: number);
    get viewMask(): number;
    set viewMask(value: number);
    get capturedCubemap(): ApiResources.TextureCube;
    get ready(): boolean;
    get capturing(): boolean;
    get completedCaptures(): number;
    get supported(): boolean;
    SetIncludeClouds(enable: boolean): void;
    GetIncludeClouds(): boolean;
    SetCaptureSource(source: number): void;
    GetCaptureSource(): number;
    SetSkybox(skybox: Option<Skybox>): void;
    SetResolution(resolution: number): void;
    SetTimeSliced(enable: boolean): void;
    SetUpdateMode(mode: number): void;
    SetMinCaptureInterval(seconds: number): void;
    SetViewMask(mask: number): void;
    RequestCapture(): void;
    GetSkybox(): Skybox;
    GetResolution(): number;
    GetTimeSliced(): boolean;
    GetUpdateMode(): number;
    GetMinCaptureInterval(): number;
    GetViewMask(): number;
    GetCapturedCubemap(): Option<ApiResources.TextureCube>;
    HasCapturedSH(): boolean;
    IsReady(): boolean;
    IsCapturing(): boolean;
    GetCompletedCaptures(): number;
    IsSupported(): boolean;
}
export type SkyLightCapture = SkyLightCaptureInstance;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class SkyboxInstance {
    private constructor();
}
export type Skybox = SkyboxInstance;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class SoundListenerInstance {
    private constructor();
}
export type SoundListener = SoundListenerInstance;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class SoundSource3DInstance {
    private constructor();
    get nearDistance(): number;
    set nearDistance(value: number);
    get farDistance(): number;
    set farDistance(value: number);
    get innerAngle(): number;
    set innerAngle(value: number);
    get outerAngle(): number;
    set outerAngle(value: number);
    get rolloffFactor(): number;
    set rolloffFactor(value: number);
    get distanceModel(): number;
    set distanceModel(value: number);
    get panningModel(): number;
    set panningModel(value: number);
    SetDistanceAttenuation(nearDistance: number, farDistance: number, rolloffFactor: number): void;
    SetAngleAttenuation(innerAngle: number, outerAngle: number): void;
    SetNearDistance(distance: number): void;
    SetFarDistance(distance: number): void;
    SetInnerAngle(angle: number): void;
    SetOuterAngle(angle: number): void;
    SetRolloffFactor(factor: number): void;
    SetDistanceModel(model: number): void;
    SetPanningModel(model: number): void;
    CalculateAttenuation(): void;
    GetNearDistance(): number;
    GetFarDistance(): number;
    GetInnerAngle(): number;
    GetOuterAngle(): number;
    RollAngleoffFactor(): number;
    GetDistanceModel(): number;
    GetPanningModel(): number;
}
export type SoundSource3D = SoundSource3DInstance;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class SplinePathInstance {
    private constructor();
    get interpolationMode(): number;
    set interpolationMode(value: number);
    get speed(): number;
    get length(): number;
    get controlledNode(): Node;
    set controlledNode(value: Node);
    AddControlPoint(point: Node, ...options: [index?: number]): void;
    RemoveControlPoint(point: Node): void;
    ClearControlPoints(): void;
    SetInterpolationMode(mode: number): void;
    SetPosition(factor: number): void;
    SetControlledNode(controlled: Node): void;
    GetInterpolationMode(): number;
    GetSpeed(): number;
    GetLength(): number;
    GetPosition(): ApiMath.Vector3;
    GetControlledNode(): Node;
    GetPoint(factor: number): ApiMath.Vector3;
    Move(timeStep: number): void;
    Reset(): void;
    IsFinished(): boolean;
}
export type SplinePath = SplinePathInstance;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class StaticModelGroupInstance {
    private constructor();
    get numInstanceNodes(): number;
    AddInstanceNode(node: Node): void;
    RemoveInstanceNode(node: Node): void;
    RemoveAllInstanceNodes(): void;
    GetNumInstanceNodes(): number;
    GetInstanceNode(index: number): Node;
}
export type StaticModelGroup = StaticModelGroupInstance;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class StaticModelMergerInstance {
    private constructor();
    get cellSize(): number;
    set cellSize(value: number);
    get instanceThreshold(): number;
    set instanceThreshold(value: number);
    get keepVertexData(): boolean;
    set keepVertexData(value: boolean);
    get merged(): boolean;
    get numSourceDrawables(): number;
    get numMergedDrawables(): number;
    get numSkipped(): number;
    Merge(): boolean;
    Unmerge(): void;
    SetCellSize(size: number): void;
    GetCellSize(): number;
    SetInstanceThreshold(threshold: number): void;
    GetInstanceThreshold(): number;
    SetKeepVertexData(enable: boolean): void;
    GetKeepVertexData(): boolean;
    IsMerged(): boolean;
    GetNumSourceDrawables(): number;
    GetNumMergedDrawables(): number;
    GetNumSkipped(): number;
    GetMergedDrawable(index: number): MergedStaticModel;
}
export type StaticModelMerger = StaticModelMergerInstance;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class StaticSprite2DInstance {
    private constructor();
    get sprite(): ApiResources.Sprite2D;
    set sprite(value: ApiResources.Sprite2D);
    get blendMode(): number;
    set blendMode(value: number);
    get flipX(): boolean;
    set flipX(value: boolean);
    get flipY(): boolean;
    set flipY(value: boolean);
    get swapXY(): boolean;
    set swapXY(value: boolean);
    get color(): ApiMath.Color;
    set color(value: ApiMath.Color);
    get alpha(): number;
    set alpha(value: number);
    get useHotSpot(): boolean;
    set useHotSpot(value: boolean);
    get hotSpot(): ApiMath.Vector2;
    set hotSpot(value: ApiMath.Vector2);
    get customMaterial(): ApiResources.Material;
    set customMaterial(value: ApiResources.Material);
    get drawRect(): ApiMath.Rect;
    set drawRect(value: ApiMath.Rect);
    get useDrawRect(): boolean;
    set useDrawRect(value: boolean);
    get textureRect(): ApiMath.Rect;
    set textureRect(value: ApiMath.Rect);
    get useTextureRect(): boolean;
    set useTextureRect(value: boolean);
    SetSprite(sprite: ApiResources.Sprite2D): void;
    SetBlendMode(mode: number): void;
    SetFlip(flipX: boolean, flipY: boolean, ...options: [swapXY?: boolean]): void;
    SetFlipX(flipX: boolean): void;
    SetFlipY(flipY: boolean): void;
    SetSwapXY(swapXY: boolean): void;
    SetColor(color: ApiMath.Color): void;
    SetAlpha(alpha: number): void;
    SetUseHotSpot(useHotSpot: boolean): void;
    SetHotSpot(hotspot: ApiMath.Vector2): void;
    SetUseDrawRect(useDrawRect: boolean): void;
    SetDrawRect(rect: ApiMath.Rect): void;
    SetUseTextureRect(useTextureRect: boolean): void;
    SetTextureRect(rect: ApiMath.Rect): void;
    SetCustomMaterial(customMaterial: ApiResources.Material): void;
    GetSprite(): ApiResources.Sprite2D;
    GetBlendMode(): number;
    GetFlipX(): boolean;
    GetFlipY(): boolean;
    GetSwapXY(): boolean;
    GetColor(): ApiMath.Color;
    GetAlpha(): number;
    GetUseHotSpot(): boolean;
    GetHotSpot(): ApiMath.Vector2;
    GetUseDrawRect(): boolean;
    GetDrawRect(): ApiMath.Rect;
    GetUseTextureRect(): boolean;
    GetTextureRect(): ApiMath.Rect;
    GetCustomMaterial(): ApiResources.Material;
}
export type StaticSprite2D = StaticSprite2DInstance;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class StretchableSprite2DInstance {
    private constructor();
    get border(): ApiMath.IntRect;
    set border(value: ApiMath.IntRect);
    SetBorder(border: ApiMath.IntRect): void;
    GetBorder(): ApiMath.IntRect;
}
export type StretchableSprite2D = StretchableSprite2DInstance;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class TerrainInstance {
    private constructor();
    get patchSize(): number;
    set patchSize(value: number);
    get spacing(): ApiMath.Vector3;
    set spacing(value: ApiMath.Vector3);
    get numVertices(): ApiMath.IntVector2;
    get numPatches(): ApiMath.IntVector2;
    get maxLodLevels(): number;
    set maxLodLevels(value: number);
    get occlusionLodLevel(): number;
    set occlusionLodLevel(value: number);
    get smoothing(): boolean;
    set smoothing(value: boolean);
    get heightMap(): ApiResources.Image;
    set heightMap(value: ApiResources.Image);
    get material(): ApiResources.Material;
    set material(value: ApiResources.Material);
    get northNeighbor(): Terrain;
    set northNeighbor(value: Terrain);
    get southNeighbor(): Terrain;
    set southNeighbor(value: Terrain);
    get westNeighbor(): Terrain;
    set westNeighbor(value: Terrain);
    get eastNeighbor(): Terrain;
    set eastNeighbor(value: Terrain);
    get drawDistance(): number;
    set drawDistance(value: number);
    get shadowDistance(): number;
    set shadowDistance(value: number);
    get lodBias(): number;
    set lodBias(value: number);
    get viewMask(): number;
    set viewMask(value: number);
    get lightMask(): number;
    set lightMask(value: number);
    get shadowMask(): number;
    set shadowMask(value: number);
    get zoneMask(): number;
    set zoneMask(value: number);
    get maxLights(): number;
    set maxLights(value: number);
    get visible(): boolean;
    get castShadows(): boolean;
    set castShadows(value: boolean);
    get occluder(): boolean;
    set occluder(value: boolean);
    get occludee(): boolean;
    set occludee(value: boolean);
    SetPatchSize(size: number): void;
    SetSpacing(spacing: ApiMath.Vector3): void;
    SetMaxLodLevels(levels: number): void;
    SetOcclusionLodLevel(level: number): void;
    SetSmoothing(enable: boolean): void;
    SetHeightMap(image: ApiResources.Image): boolean;
    SetMaterial(material: ApiResources.Material): void;
    SetNorthNeighbor(north: Terrain): void;
    SetSouthNeighbor(south: Terrain): void;
    SetWestNeighbor(west: Terrain): void;
    SetEastNeighbor(east: Terrain): void;
    SetNeighbors(north: Terrain, south: Terrain, west: Terrain, east: Terrain): void;
    SetDrawDistance(distance: number): void;
    SetShadowDistance(distance: number): void;
    SetLodBias(bias: number): void;
    SetViewMask(mask: number): void;
    SetLightMask(mask: number): void;
    SetShadowMask(mask: number): void;
    SetZoneMask(mask: number): void;
    SetMaxLights(num: number): void;
    SetCastShadows(enable: boolean): void;
    SetOccluder(enable: boolean): void;
    SetOccludee(enable: boolean): void;
    ApplyHeightMap(): void;
    GetPatchSize(): number;
    GetSpacing(): ApiMath.Vector3;
    GetNumVertices(): ApiMath.IntVector2;
    GetNumPatches(): ApiMath.IntVector2;
    GetMaxLodLevels(): number;
    GetOcclusionLodLevel(): number;
    GetSmoothing(): boolean;
    GetHeightMap(): ApiResources.Image;
    GetMaterial(): ApiResources.Material;
    GetNorthNeighbor(): Terrain;
    GetSouthNeighbor(): Terrain;
    GetWestNeighbor(): Terrain;
    GetEastNeighbor(): Terrain;
    GetPatch(index: number): TerrainPatch;
    GetNeighborPatch(x: number, z: number): TerrainPatch;
    GetHeight(worldPosition: ApiMath.Vector3): number;
    GetNormal(worldPosition: ApiMath.Vector3): ApiMath.Vector3;
    WorldToHeightMap(worldPosition: ApiMath.Vector3): ApiMath.IntVector2;
    HeightMapToWorld(pixelPosition: ApiMath.IntVector2): ApiMath.Vector3;
    GetHeightData(): ReadonlyArray<number>;
    GetDrawDistance(): number;
    GetShadowDistance(): number;
    GetLodBias(): number;
    GetViewMask(): number;
    GetLightMask(): number;
    GetShadowMask(): number;
    GetZoneMask(): number;
    GetMaxLights(): number;
    IsVisible(): boolean;
    GetCastShadows(): boolean;
    IsOccluder(): boolean;
    IsOccludee(): boolean;
    GetPatchXY(x: number, z: number): TerrainPatchInstance;
}
export type Terrain = TerrainInstance;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class TerrainPatchInstance {
    private constructor();
    get geometry(): ApiResources.Geometry;
    get maxLodGeometry(): ApiResources.Geometry;
    get occlusionGeometry(): ApiResources.Geometry;
    get vertexBuffer(): ApiResources.VertexBuffer;
    get owner(): Terrain;
    set owner(value: Terrain);
    get northPatch(): TerrainPatch;
    get southPatch(): TerrainPatch;
    get westPatch(): TerrainPatch;
    get eastPatch(): TerrainPatch;
    get boundingBox(): ApiMath.BoundingBox;
    set boundingBox(value: ApiMath.BoundingBox);
    get coordinates(): ApiMath.IntVector2;
    set coordinates(value: ApiMath.IntVector2);
    get lodLevel(): number;
    SetOwner(terrain: Terrain): void;
    SetNeighbors(north: TerrainPatch, south: TerrainPatch, west: TerrainPatch, east: TerrainPatch): void;
    SetMaterial(material: ApiResources.Material): void;
    SetBoundingBox(box: ApiMath.BoundingBox): void;
    SetCoordinates(coordinates: ApiMath.IntVector2): void;
    ResetLod(): void;
    GetGeometry(): ApiResources.Geometry;
    GetMaxLodGeometry(): ApiResources.Geometry;
    GetOcclusionGeometry(): ApiResources.Geometry;
    GetVertexBuffer(): ApiResources.VertexBuffer;
    GetOwner(): Terrain;
    GetNorthPatch(): TerrainPatch;
    GetSouthPatch(): TerrainPatch;
    GetWestPatch(): TerrainPatch;
    GetEastPatch(): TerrainPatch;
    GetCoordinates(): ApiMath.IntVector2;
    GetLodLevel(): number;
}
export type TerrainPatch = TerrainPatchInstance;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class Text3DInstance {
    private constructor();
    get font(): ApiResources.Font;
    get material(): ApiResources.Material;
    set material(value: ApiResources.Material);
    get fontSize(): number;
    set fontSize(value: number);
    get text(): string;
    set text(value: string);
    get textAlignment(): number;
    set textAlignment(value: number);
    get horizontalAlignment(): number;
    set horizontalAlignment(value: number);
    get verticalAlignment(): number;
    set verticalAlignment(value: number);
    get rowSpacing(): number;
    set rowSpacing(value: number);
    get wordwrap(): boolean;
    set wordwrap(value: boolean);
    get textEffect(): number;
    set textEffect(value: number);
    get effectShadowOffset(): ApiMath.IntVector2;
    set effectShadowOffset(value: ApiMath.IntVector2);
    get effectStrokeThickness(): number;
    set effectStrokeThickness(value: number);
    get effectRoundStroke(): boolean;
    set effectRoundStroke(value: boolean);
    get effectColor(): ApiMath.Color;
    set effectColor(value: ApiMath.Color);
    get effectDepthBias(): number;
    set effectDepthBias(value: number);
    get width(): number;
    set width(value: number);
    get color(): ApiMath.Color;
    set color(value: ApiMath.Color);
    get height(): number;
    get rowHeight(): number;
    get numRows(): number;
    get numChars(): number;
    get opacity(): number;
    set opacity(value: number);
    get fixedScreenSize(): boolean;
    set fixedScreenSize(value: boolean);
    get faceCameraMode(): number;
    set faceCameraMode(value: number);
    SetFont(fontName: string, ...options: [size?: number]): boolean;
    SetFontSize(size: number): boolean;
    SetMaterial(material: ApiResources.Material): void;
    SetText(text: string): void;
    SetAlignment(hAlign: number, vAlign: number): void;
    SetHorizontalAlignment(align: number): void;
    SetVerticalAlignment(align: number): void;
    SetTextAlignment(align: number): void;
    SetRowSpacing(spacing: number): void;
    SetWordwrap(enable: boolean): void;
    SetTextEffect(textEffect: number): void;
    SetEffectShadowOffset(offset: ApiMath.IntVector2): void;
    SetEffectStrokeThickness(thickness: number): void;
    SetEffectRoundStroke(roundStroke: boolean): void;
    SetEffectColor(effectColor: ApiMath.Color): void;
    SetEffectDepthBias(bias: number): void;
    SetWidth(width: number): void;
    SetColor(color: ApiMath.Color): void;
    SetOpacity(opacity: number): void;
    SetFixedScreenSize(enable: boolean): void;
    SetFaceCameraMode(mode: number): void;
    GetFont(): ApiResources.Font;
    GetMaterial(): ApiResources.Material;
    GetFontSize(): number;
    GetText(): string;
    GetTextAlignment(): number;
    GetHorizontalAlignment(): number;
    GetVerticalAlignment(): number;
    GetRowSpacing(): number;
    GetWordwrap(): boolean;
    GetTextEffect(): number;
    GetEffectShadowOffset(): ApiMath.IntVector2;
    GetEffectStrokeThickness(): number;
    GetEffectRoundStroke(): boolean;
    GetEffectColor(): ApiMath.Color;
    GetEffectDepthBias(): number;
    GetWidth(): number;
    GetHeight(): number;
    GetRowHeight(): number;
    GetNumRows(): number;
    GetNumChars(): number;
    GetRowWidth(index: number): number;
    GetCharPosition(index: number): ApiMath.Vector2;
    GetCharSize(index: number): ApiMath.Vector2;
    GetColor(corner: number): ApiMath.Color;
    GetOpacity(): number;
    IsFixedScreenSize(): boolean;
    GetFaceCameraMode(): number;
    static new(): Text3D;
    SetColorByCornerAndColor(corner: number, color: ApiMath.Color): void;
    SetFontByFont(font: ApiResources.Font, ...options: [size?: number]): boolean;
}
export type Text3D = Text3DInstance;
export declare function Text3D(): Text3D;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class TileMap2DInstance {
    private constructor();
    get tmxFile(): ApiResources.TmxFile2D;
    set tmxFile(value: ApiResources.TmxFile2D);
    get info(): ApiResources.TileMapInfo2D;
    get numLayers(): number;
    SetTmxFile(tmxFile: ApiResources.TmxFile2D): void;
    GetTmxFile(): ApiResources.TmxFile2D;
    GetInfo(): ApiResources.TileMapInfo2D;
    GetNumLayers(): number;
    GetLayer(index: number): TileMapLayer2D;
    TileIndexToPosition(x: number, y: number): ApiMath.Vector2;
    PositionToTileIndex(position: ApiMath.Vector2): [boolean, number, number];
}
export type TileMap2D = TileMap2DInstance;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class TileMapLayer2DInstance {
    private constructor();
    get drawOrder(): number;
    set drawOrder(value: number);
    get visible(): boolean;
    set visible(value: boolean);
    get layerType(): number;
    get width(): number;
    get height(): number;
    get numObjects(): number;
    get imageNode(): Node;
    SetDrawOrder(drawOrder: number): void;
    SetVisible(visible: boolean): void;
    GetDrawOrder(): number;
    IsVisible(): boolean;
    HasProperty(name: string): boolean;
    GetProperty(name: string): string;
    GetLayerType(): number;
    GetWidth(): number;
    GetHeight(): number;
    GetTileNode(x: number, y: number): Node;
    GetTile(x: number, y: number): ApiResources.Tile2D;
    GetNumObjects(): number;
    GetObject(index: number): ApiResources.TileMapObject2D;
    GetObjectNode(index: number): Node;
    GetImageNode(): Node;
}
export type TileMapLayer2D = TileMapLayer2DInstance;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class UIComponentInstance {
    private constructor();
    get root(): UIElement;
    get material(): ApiResources.Material;
    get texture(): ApiResources.Texture2D;
    GetRoot(): UIElement;
    GetMaterial(): ApiResources.Material;
    GetTexture(): ApiResources.Texture2D;
    static new(): UIComponent;
}
export type UIComponent = UIComponentInstance;
export declare function UIComponent(): UIComponent;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class VolumetricCloudInstance {
    private constructor();
    get layerBottomAltitude(): number;
    set layerBottomAltitude(value: number);
    get layerHeight(): number;
    set layerHeight(value: number);
    get planetRadius(): number;
    set planetRadius(value: number);
    get planetCenter(): ApiMath.Vector3;
    set planetCenter(value: ApiMath.Vector3);
    get tracingStartDistance(): number;
    set tracingStartDistance(value: number);
    get tracingMaxDistance(): number;
    set tracingMaxDistance(value: number);
    get groundAlbedo(): ApiMath.Color;
    set groundAlbedo(value: ApiMath.Color);
    get skyLightBottomOcclusion(): number;
    set skyLightBottomOcclusion(value: number);
    get densityScale(): number;
    set densityScale(value: number);
    get albedo(): ApiMath.Color;
    set albedo(value: ApiMath.Color);
    get emissive(): ApiMath.Color;
    set emissive(value: ApiMath.Color);
    get phaseG(): number;
    set phaseG(value: number);
    get phaseG2(): number;
    set phaseG2(value: number);
    get phaseBlend(): number;
    set phaseBlend(value: number);
    get multiScattering(): number;
    set multiScattering(value: number);
    get multiScatteringOcclusion(): number;
    set multiScatteringOcclusion(value: number);
    get multiScatteringEccentricity(): number;
    set multiScatteringEccentricity(value: number);
    get multiScatteringOctaves(): number;
    set multiScatteringOctaves(value: number);
    get groundContribution(): boolean;
    set groundContribution(value: boolean);
    get cloudGlobalScale(): number;
    set cloudGlobalScale(value: number);
    get cloudGlobalCoverage(): number;
    set cloudGlobalCoverage(value: number);
    get viewSampleCountScale(): number;
    set viewSampleCountScale(value: number);
    get shadowSampleCountScale(): number;
    set shadowSampleCountScale(value: number);
    get shadowTracingDistance(): number;
    set shadowTracingDistance(value: number);
    get tracingStartMaxDistance(): number;
    set tracingStartMaxDistance(value: number);
    get tracingMaxDistanceFromCamera(): boolean;
    set tracingMaxDistanceFromCamera(value: boolean);
    get conservativeDensity(): number;
    set conservativeDensity(value: number);
    get grayscaleLighting(): boolean;
    set grayscaleLighting(value: boolean);
    get windVelocity(): ApiMath.Vector2;
    set windVelocity(value: ApiMath.Vector2);
    get weatherTime(): number;
    set weatherTime(value: number);
    get perSampleAtmosphereTransmittance(): boolean;
    set perSampleAtmosphereTransmittance(value: boolean);
    get aerialPerspectiveEnabled(): boolean;
    set aerialPerspectiveEnabled(value: boolean);
    get cloudShadowEnabled(): boolean;
    set cloudShadowEnabled(value: boolean);
    get cloudShadowExtent(): number;
    set cloudShadowExtent(value: number);
    get skyAOEnabled(): boolean;
    set skyAOEnabled(value: boolean);
    get renderInMainPass(): boolean;
    set renderInMainPass(value: boolean);
    get stopTracingTransmittance(): number;
    set stopTracingTransmittance(value: number);
    get skyLightingMode(): number;
    set skyLightingMode(value: number);
    get heightProfile(): ApiResources.Texture2D;
    set heightProfile(value: ApiResources.Texture2D);
    get weatherMap(): ApiResources.Texture2D;
    set weatherMap(value: ApiResources.Texture2D);
    get shapeNoise(): ApiResources.Texture3D;
    set shapeNoise(value: ApiResources.Texture3D);
    get material(): ApiResources.Material;
    set material(value: ApiResources.Material);
    SetLayerBottomAltitude(altitude: number): void;
    GetLayerBottomAltitude(): number;
    SetLayerHeight(height: number): void;
    GetLayerHeight(): number;
    SetPlanetRadius(radius: number): void;
    GetPlanetRadius(): number;
    SetPlanetCenter(center: ApiMath.Vector3): void;
    GetPlanetCenter(): ApiMath.Vector3;
    SetTracingStartDistance(distance: number): void;
    GetTracingStartDistance(): number;
    SetTracingMaxDistance(distance: number): void;
    GetTracingMaxDistance(): number;
    SetGroundAlbedo(color: ApiMath.Color): void;
    GetGroundAlbedo(): ApiMath.Color;
    SetSkyLightBottomOcclusion(value: number): void;
    GetSkyLightBottomOcclusion(): number;
    SetDensityScale(value: number): void;
    GetDensityScale(): number;
    SetAlbedo(color: ApiMath.Color): void;
    GetAlbedo(): ApiMath.Color;
    SetEmissive(color: ApiMath.Color): void;
    GetEmissive(): ApiMath.Color;
    SetPhaseG(value: number): void;
    GetPhaseG(): number;
    SetPhaseG2(value: number): void;
    GetPhaseG2(): number;
    SetPhaseBlend(value: number): void;
    GetPhaseBlend(): number;
    SetMultiScattering(value: number): void;
    GetMultiScattering(): number;
    SetMultiScatteringOcclusion(value: number): void;
    GetMultiScatteringOcclusion(): number;
    SetMultiScatteringEccentricity(value: number): void;
    GetMultiScatteringEccentricity(): number;
    SetMultiScatteringOctaves(value: number): void;
    GetMultiScatteringOctaves(): number;
    SetGroundContribution(value: boolean): void;
    GetGroundContribution(): boolean;
    SetCloudGlobalScale(value: number): void;
    GetCloudGlobalScale(): number;
    SetCloudGlobalCoverage(value: number): void;
    GetCloudGlobalCoverage(): number;
    SetViewSampleCountScale(value: number): void;
    GetViewSampleCountScale(): number;
    SetShadowSampleCountScale(value: number): void;
    GetShadowSampleCountScale(): number;
    SetShadowTracingDistance(value: number): void;
    GetShadowTracingDistance(): number;
    SetTracingStartMaxDistance(value: number): void;
    GetTracingStartMaxDistance(): number;
    SetTracingMaxDistanceFromCamera(value: boolean): void;
    GetTracingMaxDistanceFromCamera(): boolean;
    SetConservativeDensity(value: number): void;
    GetConservativeDensity(): number;
    SetGrayscaleLighting(enable: boolean): void;
    GetGrayscaleLighting(): boolean;
    SetWindVelocity(velocity: ApiMath.Vector2): void;
    GetWindVelocity(): ApiMath.Vector2;
    SetWeatherTime(time: number): void;
    GetWeatherTime(): number;
    SetPerSampleAtmosphereTransmittance(enable: boolean): void;
    GetPerSampleAtmosphereTransmittance(): boolean;
    SetAerialPerspectiveEnabled(enable: boolean): void;
    GetAerialPerspectiveEnabled(): boolean;
    SetCloudShadowEnabled(enable: boolean): void;
    GetCloudShadowEnabled(): boolean;
    SetCloudShadowExtent(extent: number): void;
    GetCloudShadowExtent(): number;
    SetSkyAOEnabled(enable: boolean): void;
    GetSkyAOEnabled(): boolean;
    SetRenderInMainPass(enable: boolean): void;
    GetRenderInMainPass(): boolean;
    SetStopTracingTransmittance(value: number): void;
    GetStopTracingTransmittance(): number;
    SetSkyLightingMode(mode: number): void;
    GetSkyLightingMode(): number;
    SetHeightProfile(texture: ApiResources.Texture2D): void;
    GetHeightProfile(): ApiResources.Texture2D;
    SetWeatherMap(texture: ApiResources.Texture2D): void;
    GetWeatherMap(): ApiResources.Texture2D;
    SetShapeNoise(texture: ApiResources.Texture3D): void;
    GetShapeNoise(): ApiResources.Texture3D;
    SetMaterial(material: ApiResources.Material): void;
    GetMaterial(): ApiResources.Material;
}
export type VolumetricCloud = VolumetricCloudInstance;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class VoxelAssemblyInstance {
    private constructor();
    get volumeCount(): number;
    get mass(): number;
    get rootVolume(): VoxelVolume;
    set rootVolume(value: VoxelVolume);
    get linearVelocity(): ApiMath.Vector3;
    set linearVelocity(value: ApiMath.Vector3);
    get angularVelocity(): ApiMath.Vector3;
    set angularVelocity(value: ApiMath.Vector3);
    get linearDamping(): number;
    set linearDamping(value: number);
    get angularDamping(): number;
    set angularDamping(value: number);
    get gravityFactor(): number;
    set gravityFactor(value: number);
    get useGravity(): boolean;
    set useGravity(value: boolean);
    get ccdEnabled(): boolean;
    set ccdEnabled(value: boolean);
    AddVolume(volume: VoxelVolume): boolean;
    ContainsVolume(volume: VoxelVolume): boolean;
    GetVolumeCount(): number;
    GetVolume(index: number): VoxelVolume;
    SetRootVolume(volume: VoxelVolume): void;
    GetRootVolume(): VoxelVolume;
    Dissolve(): void;
    ApplyForce(force: ApiMath.Vector3): void;
    ApplyImpulse(impulse: ApiMath.Vector3): void;
    ApplyTorque(torque: ApiMath.Vector3): void;
    ApplyTorqueImpulse(impulse: ApiMath.Vector3): void;
    ResetForces(): void;
    GetVelocityAtPoint(worldPosition: ApiMath.Vector3): ApiMath.Vector3;
    GetMass(): number;
    GetLinearVelocity(): ApiMath.Vector3;
    SetLinearVelocity(velocity: ApiMath.Vector3): void;
    GetAngularVelocity(): ApiMath.Vector3;
    SetAngularVelocity(velocity: ApiMath.Vector3): void;
    SetLinearDamping(damping: number): void;
    GetLinearDamping(): number;
    SetAngularDamping(damping: number): void;
    GetAngularDamping(): number;
    SetGravityFactor(factor: number): void;
    GetGravityFactor(): number;
    SetUseGravity(enable: boolean): void;
    GetUseGravity(): boolean;
    SetCcdEnabled(enable: boolean): void;
    IsCcdEnabled(): boolean;
    Activate(): void;
    IsActive(): boolean;
    SetMemberBreakThreshold(volume: VoxelVolume, breakForce: number, breakTorque: number): void;
    ClearMemberBreakThreshold(volume: VoxelVolume): void;
    IsMemberBreakable(volume: VoxelVolume): boolean;
    GetMemberStress(volume: VoxelVolume): VoxelMemberStress;
    RemoveVolume(...args: [volume: VoxelVolume]): boolean;
    RemoveVolume(...args: [volume: VoxelVolume, newRoot: VoxelVolume]): boolean;
    ApplyForceByVector3(force: ApiMath.Vector3, worldPosition: ApiMath.Vector3): void;
    ApplyImpulseByVector3(impulse: ApiMath.Vector3, worldPosition: ApiMath.Vector3): void;
}
export type VoxelAssembly = VoxelAssemblyInstance;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class VoxelCharacterControllerInstance {
    private constructor();
    get collisionLayer(): number;
    set collisionLayer(value: number);
    get collisionMask(): number;
    set collisionMask(value: number);
    get height(): number;
    set height(value: number);
    get radius(): number;
    set radius(value: number);
    get supportRadius(): number;
    set supportRadius(value: number);
    get gravityFactor(): number;
    set gravityFactor(value: number);
    get mass(): number;
    set mass(value: number);
    get maxStrength(): number;
    set maxStrength(value: number);
    get jumpSpeed(): number;
    set jumpSpeed(value: number);
    get maxSlopeAngle(): number;
    set maxSlopeAngle(value: number);
    get stepHeight(): number;
    set stepHeight(value: number);
    get stickToFloorDistance(): number;
    set stickToFloorDistance(value: number);
    get penetrationRecoverySpeed(): number;
    set penetrationRecoverySpeed(value: number);
    get enhancedInternalEdgeRemoval(): boolean;
    set enhancedInternalEdgeRemoval(value: boolean);
    get maxNumHits(): number;
    set maxNumHits(value: number);
    get desiredVelocity(): ApiMath.Vector3;
    set desiredVelocity(value: ApiMath.Vector3);
    get linearVelocity(): ApiMath.Vector3;
    set linearVelocity(value: ApiMath.Vector3);
    get onGround(): boolean;
    get groundState(): number;
    get groundNormal(): ApiMath.Vector3;
    get groundVelocity(): ApiMath.Vector3;
    get swimming(): boolean;
    get maxHitsExceeded(): boolean;
    get created(): boolean;
    Jump(): void;
    Teleport(worldPosition: ApiMath.Vector3): void;
    SetCollisionLayer(layer: number): void;
    GetCollisionLayer(): number;
    SetCollisionMask(mask: number): void;
    GetCollisionMask(): number;
    SetHeight(height: number): void;
    GetHeight(): number;
    SetRadius(radius: number): void;
    GetRadius(): number;
    SetSupportRadius(radius: number): void;
    GetSupportRadius(): number;
    SetGravityFactor(factor: number): void;
    GetGravityFactor(): number;
    SetMass(mass: number): void;
    GetMass(): number;
    SetMaxStrength(strength: number): void;
    GetMaxStrength(): number;
    SetJumpSpeed(speed: number): void;
    GetJumpSpeed(): number;
    SetMaxSlopeAngle(degrees: number): void;
    GetMaxSlopeAngle(): number;
    SetStepHeight(height: number): void;
    GetStepHeight(): number;
    SetStickToFloorDistance(distance: number): void;
    GetStickToFloorDistance(): number;
    SetPenetrationRecoverySpeed(speed: number): void;
    GetPenetrationRecoverySpeed(): number;
    SetEnhancedInternalEdgeRemoval(enable: boolean): void;
    GetEnhancedInternalEdgeRemoval(): boolean;
    SetMaxNumHits(maxHits: number): void;
    GetMaxNumHits(): number;
    SetDesiredVelocity(velocity: ApiMath.Vector3): void;
    GetDesiredVelocity(): ApiMath.Vector3;
    GetLinearVelocity(): ApiMath.Vector3;
    SetLinearVelocity(velocity: ApiMath.Vector3): void;
    IsOnGround(): boolean;
    GetGroundState(): number;
    GetGroundNormal(): ApiMath.Vector3;
    GetGroundVelocity(): ApiMath.Vector3;
    IsSwimming(): boolean;
    GetMaxHitsExceeded(): boolean;
    IsCreated(): boolean;
    JumpBySpeed(speed: number): void;
}
export type VoxelCharacterController = VoxelCharacterControllerInstance;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class VoxelConstraintInstance {
    private constructor();
    get constraintType(): number;
    set constraintType(value: number);
    get otherVolume(): VoxelVolume;
    set otherVolume(value: VoxelVolume);
    get ownVolume(): VoxelVolume;
    get position(): ApiMath.Vector3;
    set position(value: ApiMath.Vector3);
    get rotation(): ApiMath.Quaternion;
    set rotation(value: ApiMath.Quaternion);
    get otherPosition(): ApiMath.Vector3;
    set otherPosition(value: ApiMath.Vector3);
    get otherRotation(): ApiMath.Quaternion;
    set otherRotation(value: ApiMath.Quaternion);
    get worldPosition(): ApiMath.Vector3;
    set worldPosition(value: ApiMath.Vector3);
    get disableCollision(): boolean;
    set disableCollision(value: boolean);
    get maxFrictionForce(): number;
    set maxFrictionForce(value: number);
    get maxFrictionTorque(): number;
    set maxFrictionTorque(value: number);
    get axisAngularDamping(): number;
    get axisAngularDampingMaxTorque(): number;
    get solverVelocitySteps(): number;
    set solverVelocitySteps(value: number);
    get solverPositionSteps(): number;
    set solverPositionSteps(value: number);
    get angularLimitMin(): number;
    get angularLimitMax(): number;
    get linearLimitMin(): number;
    get linearLimitMax(): number;
    get linearSpring(): boolean;
    get linearSpringRestPosition(): number;
    get linearSpringStiffness(): number;
    get linearSpringDamping(): number;
    get built(): boolean;
    get suspended(): boolean;
    get reactionForce(): ApiMath.Vector3;
    get reactionTorque(): ApiMath.Vector3;
    get hingeAngle(): number;
    get sliderPosition(): number;
    SetConstraintType(typeValue: number): void;
    GetConstraintType(): number;
    SetOtherVolume(volume: VoxelVolume): void;
    GetOwnVolume(): VoxelVolume;
    GetOtherVolume(): VoxelVolume;
    SetPosition(position: ApiMath.Vector3): void;
    GetPosition(): ApiMath.Vector3;
    SetRotation(rotation: ApiMath.Quaternion): void;
    GetRotation(): ApiMath.Quaternion;
    SetOtherPosition(position: ApiMath.Vector3): void;
    GetOtherPosition(): ApiMath.Vector3;
    SetOtherRotation(rotation: ApiMath.Quaternion): void;
    GetOtherRotation(): ApiMath.Quaternion;
    SetWorldPosition(position: ApiMath.Vector3): void;
    GetWorldPosition(): ApiMath.Vector3;
    SetDisableCollision(disable: boolean): void;
    GetDisableCollision(): boolean;
    SetAngularMotorVelocity(targetDegreesPerSecond: number, maxTorque: number): void;
    SetLinearMotorVelocity(targetMetersPerSecond: number, maxForce: number): void;
    SetServo(targetAngleDegrees: number, maxTorque: number, maxSpeedDegreesPerSecond: number): void;
    DisableMotor(): void;
    SetMaxFrictionForce(force: number): void;
    GetMaxFrictionForce(): number;
    SetMaxFrictionTorque(torque: number): void;
    GetMaxFrictionTorque(): number;
    SetAngularLimits(minimumDegrees: number, maximumDegrees: number): void;
    SetLinearLimits(minimumMeters: number, maximumMeters: number): void;
    SetLinearSpring(restPositionMeters: number, stiffnessNewtonsPerMeter: number, dampingNewtonSecondsPerMeter: number): void;
    ClearLinearSpring(): void;
    HasLinearSpring(): boolean;
    GetLinearSpringRestPosition(): number;
    GetLinearSpringStiffness(): number;
    GetLinearSpringDamping(): number;
    SetAxisAngularDamping(damping: number, ...options: [maxTorque?: number]): void;
    GetAxisAngularDamping(): number;
    GetAxisAngularDampingMaxTorque(): number;
    SetSolverVelocitySteps(steps: number): void;
    GetSolverVelocitySteps(): number;
    SetSolverPositionSteps(steps: number): void;
    GetSolverPositionSteps(): number;
    GetAngularLimitMin(): number;
    GetAngularLimitMax(): number;
    GetLinearLimitMin(): number;
    GetLinearLimitMax(): number;
    Rebuild(): boolean;
    IsBuilt(): boolean;
    IsSuspended(): boolean;
    GetHingeAngle(): number;
    GetSliderPosition(): number;
    GetReactionForce(): ApiMath.Vector3;
    GetReactionTorque(): ApiMath.Vector3;
}
export type VoxelConstraint = VoxelConstraintInstance;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class VoxelPhysicsWorldInstance {
    private constructor();
    get ddaRenderingEnabled(): boolean;
    set ddaRenderingEnabled(value: boolean);
    get bodyCount(): number;
    get gravity(): ApiMath.Vector3;
    set gravity(value: ApiMath.Vector3);
    get volumeCount(): number;
    get minFragmentVoxels(): number;
    set minFragmentVoxels(value: number);
    get maxFrozenFragments(): number;
    set maxFrozenFragments(value: number);
    get frozenFragmentCount(): number;
    get spallChunkVoxels(): number;
    set spallChunkVoxels(value: number);
    get spallSpeed(): number;
    set spallSpeed(value: number);
    get maxSpallChunks(): number;
    set maxSpallChunks(value: number);
    get damageNoise(): number;
    set damageNoise(value: number);
    get stressBreakFactor(): number;
    set stressBreakFactor(value: number);
    get contactEventThreshold(): number;
    set contactEventThreshold(value: number);
    get minDamageableVoxels(): number;
    set minDamageableVoxels(value: number);
    get debrisMaxAge(): number;
    set debrisMaxAge(value: number);
    get defaultFriction(): number;
    set defaultFriction(value: number);
    get lastSpawnedFragmentCount(): number;
    get waterEnabled(): boolean;
    set waterEnabled(value: boolean);
    get waterLevel(): number;
    set waterLevel(value: number);
    get updateEnabled(): boolean;
    set updateEnabled(value: boolean);
    get collisionSteps(): number;
    set collisionSteps(value: number);
    Update(timeStep: number, ...options: [collisionSteps?: number]): void;
    GetBodyCount(): number;
    SetGravity(gravity: ApiMath.Vector3): void;
    GetGravity(): ApiMath.Vector3;
    CreateAssembly(rootVolume: VoxelVolume): VoxelAssembly;
    SetUpdateEnabled(enable: boolean): void;
    SetDerivedRenderingEnabled(enable: boolean): void;
    IsDerivedRenderingEnabled(): boolean;
    IsUpdateEnabled(): boolean;
    SetSimulationPaused(paused: boolean): void;
    IsSimulationPaused(): boolean;
    SetCollisionSteps(steps: number): void;
    GetCollisionSteps(): number;
    CreateCharacter(height: number, radius: number, position: ApiMath.Vector3): number;
    RemoveCharacter(handle: number): void;
    MoveCharacter(handle: number, desiredVelocity: ApiMath.Vector3, jumpSpeed: number, timeStep: number): void;
    GetCharacterPosition(handle: number): ApiMath.Vector3;
    SetCharacterPosition(handle: number, position: ApiMath.Vector3): void;
    GetCharacterLinearVelocity(handle: number): ApiMath.Vector3;
    SetCharacterLinearVelocity(handle: number, velocity: ApiMath.Vector3): void;
    IsCharacterOnGround(handle: number): boolean;
    GetCharacterGroundState(handle: number): number;
    GetCharacterGroundNormal(handle: number): ApiMath.Vector3;
    GetCharacterGroundVelocity(handle: number): ApiMath.Vector3;
    IsCharacterSwimming(handle: number): boolean;
    SetCharacterGravityFactor(handle: number, factor: number): void;
    GetCharacterGravityFactor(handle: number): number;
    SetCharacterMass(handle: number, mass: number): void;
    GetCharacterMass(handle: number): number;
    SetCharacterMaxStrength(handle: number, strength: number): void;
    GetCharacterMaxStrength(handle: number): number;
    SetCharacterMaxSlopeAngle(handle: number, degrees: number): void;
    GetCharacterMaxSlopeAngle(handle: number): number;
    SetCharacterStepHeight(handle: number, height: number): void;
    GetCharacterStepHeight(handle: number): number;
    SetCharacterStickToFloorDistance(handle: number, distance: number): void;
    GetCharacterStickToFloorDistance(handle: number): number;
    SetCharacterPenetrationRecoverySpeed(handle: number, speed: number): void;
    GetCharacterPenetrationRecoverySpeed(handle: number): number;
    SetCharacterEnhancedInternalEdgeRemoval(handle: number, enable: boolean): void;
    GetCharacterEnhancedInternalEdgeRemoval(handle: number): boolean;
    SetCharacterMaxNumHits(handle: number, maxHits: number): void;
    GetCharacterMaxNumHits(handle: number): number;
    GetCharacterMaxHitsExceeded(handle: number): boolean;
    SetCharacterShape(handle: number, height: number, radius: number): boolean;
    BeginGrab(volume: VoxelVolume, worldPoint: ApiMath.Vector3): number;
    UpdateGrab(handle: number, target: ApiMath.Vector3, timeStep: number, ...options: [maxSpeed?: number, breakDistance?: number]): boolean;
    EndGrab(handle: number): void;
    GetGrabbedVolume(handle: number): VoxelVolume;
    FinalizeVolume(volume: VoxelVolume): void;
    FinalizeVolumeAsDynamic(volume: VoxelVolume): void;
    RebuildDynamicProxy(volume: VoxelVolume): void;
    SetMinFragmentVoxels(voxels: number): void;
    GetMinFragmentVoxels(): number;
    SetMaxFrozenFragments(count: number): void;
    GetMaxFrozenFragments(): number;
    GetFrozenFragmentCount(): number;
    SetSpallChunkVoxels(voxelsPerSide: number): void;
    GetSpallChunkVoxels(): number;
    SetSpallSpeed(speed: number): void;
    GetSpallSpeed(): number;
    SetMaxSpallChunks(count: number): void;
    GetMaxSpallChunks(): number;
    SetDamageNoise(amount: number): void;
    SetStressBreakFactor(factor: number): void;
    GetStressBreakFactor(): number;
    SetContactEventThreshold(minClosingSpeed: number): void;
    GetContactEventThreshold(): number;
    GetDamageNoise(): number;
    SetMinDamageableVoxels(voxels: number): void;
    GetMinDamageableVoxels(): number;
    SetDebrisMaxAge(seconds: number): void;
    GetDebrisMaxAge(): number;
    RemoveVolume(volume: VoxelVolume): void;
    ApplyRadialImpulse(worldCenter: ApiMath.Vector3, radius: number, impulse: number): void;
    ApplyDamage(volume: VoxelVolume, worldCenter: ApiMath.Vector3, radius: number, ...options: [power?: number, scorchMaterial?: number, onlyMaterial?: number]): number;
    ApplyDamageAtWorldPoint(worldCenter: ApiMath.Vector3, radius: number, ...options: [power?: number, scorchMaterial?: number, onlyMaterial?: number]): number;
    ApplyDamageCapsule(worldA: ApiMath.Vector3, worldB: ApiMath.Vector3, radius: number, ...options: [power?: number, scorchMaterial?: number, onlyMaterial?: number]): number;
    ApplyDamageBox(worldCenter: ApiMath.Vector3, halfExtent: ApiMath.Vector3, rotation: ApiMath.Quaternion, ...options: [power?: number, scorchMaterial?: number, onlyMaterial?: number]): number;
    ApplyDamageCone(apex: ApiMath.Vector3, direction: ApiMath.Vector3, halfAngleDeg: number, range: number, ...options: [power?: number, scorchMaterial?: number, onlyMaterial?: number]): number;
    GetMaterialAtWorldPoint(worldPos: ApiMath.Vector3): number;
    ApplyFillAtWorldPoint(worldCenter: ApiMath.Vector3, radius: number, material: number): number;
    GetVolumeCount(): number;
    GetVolume(index: number): VoxelVolume;
    GetLastSpawnedFragmentCount(): number;
    GetLastSpawnedFragment(index: number): VoxelVolume;
    OptimizeBroadPhase(): void;
    SetMeshStreamingEnabled(enable: boolean): void;
    IsMeshStreamingEnabled(): boolean;
    SetMeshStreamingDistance(distance: number): void;
    GetMeshStreamingDistance(): number;
    SetMeshStreamingReferencePosition(position: ApiMath.Vector3): void;
    ClearMeshStreamingReferencePosition(): void;
    SetDdaResidencySourcePosition(sourceId: number, position: ApiMath.Vector3): boolean;
    RemoveDdaResidencySource(sourceId: number): boolean;
    ClearDdaResidencySources(): void;
    GetPendingMeshJobCount(): number;
    GetDdaStatsString(): string;
    GetNetworkStatsString(): string;
    SetMeshLodDistance(distance: number): void;
    GetMeshLodDistance(): number;
    SetMeshScreenCullSize(pixels: number): void;
    GetMeshScreenCullSize(): number;
    SetPaletteEntry(index: number, color: ApiMath.Color, hardness: number, ...options: [debrisStyle?: number, domain?: number]): void;
    GetPaletteBankCount(...options: [domain?: number]): number;
    GetPaletteBankLimit(): number;
    GetPaletteSlotStats(...options: [domain?: number]): ApiResources.VoxelPaletteSlotStats;
    GetPaletteDebrisStyle(index: number, ...options: [domain?: number]): number;
    GetPaletteColor(index: number, ...options: [domain?: number]): ApiMath.Color;
    GetPaletteHardness(index: number, ...options: [domain?: number]): number;
    GetPaletteRoughness(index: number, ...options: [domain?: number]): number;
    GetPaletteMetallic(index: number, ...options: [domain?: number]): number;
    GetPaletteSpecular(index: number, ...options: [domain?: number]): number;
    GetPaletteEmissive(index: number, ...options: [domain?: number]): ApiMath.Color;
    SetPaletteCutColor(index: number, color: ApiMath.Color, ...options: [domain?: number]): void;
    GetPaletteCutColor(index: number, ...options: [domain?: number]): ApiMath.Color;
    GetPaletteTexture(...options: [domain?: number]): ApiResources.Texture2D;
    GetPaletteMaterial(...options: [bank?: number, domain?: number]): ApiResources.Material;
    SetDdaRenderingEnabled(enable: boolean): void;
    IsDdaRenderingEnabled(): boolean;
    InitializeShadowVolume(boundsMin: ApiMath.Vector3, boundsMax: ApiMath.Vector3, texelSize: number): boolean;
    InitializeShadowVolumeFromCurrentVolumes(texelSize: number, ...options: [sunExtend?: number]): boolean;
    ShutdownShadowVolume(): void;
    IsShadowVolumeEnabled(): boolean;
    SetShadowVolumeQuery(query: number): void;
    GetShadowVolumeQuery(): number;
    SetShadowVolumeJitter(scale: number): void;
    GetShadowVolumeJitter(): number;
    Raycast(ray: ApiMath.Ray, maxDistance: number, ...options: [collisionMask?: number]): ReadonlyArray<VoxelRaycastResult>;
    RaycastSingle(ray: ApiMath.Ray, maxDistance: number, ...options: [collisionMask?: number]): VoxelRaycastResult;
    SphereCast(sphere: ApiMath.Sphere, direction: ApiMath.Vector3, maxDistance: number, ...options: [collisionMask?: number]): VoxelRaycastResult;
    SetDefaultFriction(friction: number): void;
    GetDefaultFriction(): number;
    SetWaterEnabled(enable: boolean): void;
    IsWaterEnabled(): boolean;
    SetWaterLevel(level: number): void;
    GetWaterLevel(): number;
    SetWaterDrag(linearDrag: number, angularDrag: number): void;
    CreateVolume(...args: [
        dimX: number,
        dimY: number,
        dimZ: number,
        voxelSize: number,
        position: ApiMath.Vector3
    ]): VoxelVolume;
    CreateVolume(...args: [
        dimX: number,
        dimY: number,
        dimZ: number,
        voxelSize: number,
        position: ApiMath.Vector3,
        rotation: ApiMath.Quaternion
    ]): VoxelVolume;
    CreateVolume(...args: [
        dimX: number,
        dimY: number,
        dimZ: number,
        voxelSize: number,
        position: ApiMath.Vector3,
        rotation: ApiMath.Quaternion,
        mode: number
    ]): VoxelVolume;
    CreateVolumeFromModel(...args: [model: ApiResources.VoxelModel, voxelSize: number, position: ApiMath.Vector3]): VoxelVolume;
    CreateVolumeFromModel(...args: [
        model: ApiResources.VoxelModel,
        voxelSize: number,
        position: ApiMath.Vector3,
        rotation: ApiMath.Quaternion
    ]): VoxelVolume;
    CreateVolumeFromModel(...args: [
        model: ApiResources.VoxelModel,
        voxelSize: number,
        position: ApiMath.Vector3,
        rotation: ApiMath.Quaternion,
        mode: number
    ]): VoxelVolume;
    SetPaletteEntryPBR(...args: [index: number, roughness: number, metallic: number, specular: number]): void;
    SetPaletteEntryPBR(...args: [
        index: number,
        roughness: number,
        metallic: number,
        specular: number,
        emissive: ApiMath.Color
    ]): void;
    SetPaletteEntryPBR(...args: [
        index: number,
        roughness: number,
        metallic: number,
        specular: number,
        emissive: ApiMath.Color,
        domain: number
    ]): void;
    RaycastGrid(...args: [ray: ApiMath.Ray, maxDistance: number]): ReadonlyArray<VoxelRaycastResult>;
    RaycastGrid(...args: [ray: ApiMath.Ray, maxDistance: number, layerMask: number]): ReadonlyArray<VoxelRaycastResult>;
    RaycastGrid(...args: [ray: ApiMath.Ray, maxDistance: number, layerMask: number, ignoreVolume: VoxelVolume]): ReadonlyArray<VoxelRaycastResult>;
    RaycastGridSingle(...args: [ray: ApiMath.Ray, maxDistance: number]): VoxelRaycastResult;
    RaycastGridSingle(...args: [ray: ApiMath.Ray, maxDistance: number, layerMask: number]): VoxelRaycastResult;
    RaycastGridSingle(...args: [ray: ApiMath.Ray, maxDistance: number, layerMask: number, ignoreVolume: VoxelVolume]): VoxelRaycastResult;
}
export type VoxelPhysicsWorld = VoxelPhysicsWorldInstance;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class VoxelRollingContactInstance {
    private constructor();
    get volume(): VoxelVolume;
    get active(): boolean;
    get sidewallFriction(): number;
    set sidewallFriction(value: number);
    get nonSupportFriction(): number;
    set nonSupportFriction(value: number);
    get rollingResistance(): number;
    set rollingResistance(value: number);
    get supportContactCount(): number;
    get nonSupportContactCount(): number;
    get sidewallContactCount(): number;
    get normalLoad(): number;
    get longitudinalSlipRatio(): number;
    get lateralSlipAngle(): number;
    get longitudinalForce(): number;
    get lateralForce(): number;
    get combinedGripUsage(): number;
    get supportNormalDot(): number;
    GetVolume(): VoxelVolume;
    IsActive(): boolean;
    SetLongitudinalGrip(peakSlipRatio: number, peakFriction: number, slideSlipRatio: number, slideFriction: number): void;
    GetLongitudinalPeakSlipRatio(): number;
    GetLongitudinalPeakFriction(): number;
    GetLongitudinalSlideSlipRatio(): number;
    GetLongitudinalSlideFriction(): number;
    SetLateralGrip(peakSlipAngleDegrees: number, peakFriction: number, slideSlipAngleDegrees: number, slideFriction: number): void;
    GetLateralPeakSlipAngle(): number;
    GetLateralPeakFriction(): number;
    GetLateralSlideSlipAngle(): number;
    GetLateralSlideFriction(): number;
    SetSidewallFriction(friction: number): void;
    ResetSidewallFriction(): void;
    GetSidewallFriction(): number;
    SetNonSupportFriction(friction: number): void;
    ResetNonSupportFriction(): void;
    GetNonSupportFriction(): number;
    SetSupportRange(noGripDot: number, fullGripDot: number): void;
    GetNoGripDot(): number;
    GetFullGripDot(): number;
    SetRollingResistance(coefficient: number): void;
    GetRollingResistance(): number;
    HasSupport(): boolean;
    GetSupportContactCount(): number;
    GetNonSupportContactCount(): number;
    GetSidewallContactCount(): number;
    GetNormalLoad(): number;
    GetLongitudinalSlipRatio(): number;
    GetLateralSlipAngle(): number;
    GetLongitudinalForce(): number;
    GetLateralForce(): number;
    GetCombinedGripUsage(): number;
    GetSupportNormalDot(): number;
}
export type VoxelRollingContact = VoxelRollingContactInstance;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class VoxelVehicleInstance {
    private constructor();
    get maxDriveForce(): number;
    set maxDriveForce(value: number);
    get maxSteerAngle(): number;
    set maxSteerAngle(value: number);
    get steerSpeedFalloff(): number;
    set steerSpeedFalloff(value: number);
    get maxSpeed(): number;
    set maxSpeed(value: number);
    get grip(): number;
    set grip(value: number);
    get rollingResistance(): number;
    set rollingResistance(value: number);
    get skidSteer(): boolean;
    set skidSteer(value: boolean);
    get forwardSpeed(): number;
    get wheelCount(): number;
    AddWheel(attachLocal: ApiMath.Vector3, radius: number, restLength: number, stiffness: number, damping: number, steers: boolean, drives: boolean): void;
    ClearWheels(): void;
    GetWheelCount(): number;
    SetInput(throttle: number, steer: number, brake: number): void;
    SetMaxDriveForce(force: number): void;
    GetMaxDriveForce(): number;
    SetMaxSteerAngle(degrees: number): void;
    GetMaxSteerAngle(): number;
    SetSteerSpeedFalloff(perMs: number): void;
    GetSteerSpeedFalloff(): number;
    SetMaxSpeed(metersPerSecond: number): void;
    GetMaxSpeed(): number;
    SetGrip(grip: number): void;
    GetGrip(): number;
    SetRollingResistance(perStep: number): void;
    GetRollingResistance(): number;
    GetForwardSpeed(): number;
    GetWheelCompression(index: number): number;
    IsWheelGrounded(index: number): boolean;
    SetSkidSteer(enable: boolean): void;
    IsSkidSteer(): boolean;
    SetWheelSteerFactor(index: number, factor: number): void;
    GetWheelSteerFactor(index: number): number;
    GetWheelContactPoint(index: number): ApiMath.Vector3;
    GetWheelSteerAngle(index: number): number;
}
export type VoxelVehicle = VoxelVehicleInstance;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class VoxelVolumeInstance {
    private constructor();
    get clientBodyMode(): number;
    set clientBodyMode(value: number);
    get contentReady(): boolean;
    get remoteReplica(): boolean;
    get voxelSize(): number;
    set voxelSize(value: number);
    get destructible(): boolean;
    set destructible(value: boolean);
    get evictable(): boolean;
    set evictable(value: boolean);
    get density(): number;
    set density(value: number);
    get mass(): number;
    get solidVolume(): number;
    get buoyancy(): number;
    set buoyancy(value: number);
    get comOffset(): ApiMath.Vector3;
    set comOffset(value: ApiMath.Vector3);
    get linearVelocity(): ApiMath.Vector3;
    set linearVelocity(value: ApiMath.Vector3);
    get angularVelocity(): ApiMath.Vector3;
    set angularVelocity(value: ApiMath.Vector3);
    get linearDamping(): number;
    set linearDamping(value: number);
    get angularDamping(): number;
    set angularDamping(value: number);
    get gravityFactor(): number;
    set gravityFactor(value: number);
    get useGravity(): boolean;
    set useGravity(value: boolean);
    get friction(): number;
    set friction(value: number);
    get restitution(): number;
    set restitution(value: number);
    get collisionLayer(): number;
    set collisionLayer(value: number);
    get collisionMask(): number;
    set collisionMask(value: number);
    get collisionGroup(): number;
    set collisionGroup(value: number);
    get volumeId(): number;
    get collisionShapeType(): number;
    get collisionShapeSize(): ApiMath.Vector3;
    get collisionShapeOffset(): ApiMath.Vector3;
    get collisionShapeRotation(): ApiMath.Quaternion;
    get assembly(): VoxelAssembly;
    get assemblyRootVolume(): VoxelVolume;
    get assemblyRoot(): boolean;
    get ccdEnabled(): boolean;
    set ccdEnabled(value: boolean);
    get grid(): ApiResources.VoxelGrid;
    get voxelModel(): ApiResources.VoxelModel;
    set voxelModel(value: ApiResources.VoxelModel);
    get voxelModelName(): string;
    get material(): ApiResources.Material;
    set material(value: ApiResources.Material);
    get vertexCount(): number;
    get geometryDirty(): boolean;
    get static(): boolean;
    get tumbling(): boolean;
    get reSettling(): boolean;
    IsContentReady(): boolean;
    IsRemoteReplica(): boolean;
    SetClientBodyMode(mode: number): void;
    GetClientBodyMode(): number;
    SetDimensions(dimX: number, dimY: number, dimZ: number): void;
    SetVoxelSize(size: number): void;
    GetVoxelSize(): number;
    GetGrid(): ApiResources.VoxelGrid;
    GetSolidCount(): number;
    MarkGeometryDirty(): void;
    MarkRegionDirty(x0: number, y0: number, z0: number, x1: number, y1: number, z1: number): void;
    IsGeometryDirty(): boolean;
    RebuildGeometry(): void;
    SetMaterial(material: ApiResources.Material): void;
    GetMaterial(): ApiResources.Material;
    GetPaletteDomain(): number;
    GetPaletteBank(): number;
    GetPaletteSlot(): number;
    SetPaletteBank(bank: number): void;
    GetVertexCount(): number;
    GetMeshLodLevel(): number;
    IsStatic(): boolean;
    IsTumbling(): boolean;
    IsReSettling(): boolean;
    SetDestructible(destructible: boolean): void;
    IsDestructible(): boolean;
    SetEvictable(evictable: boolean): void;
    IsEvictable(): boolean;
    SetCollidable(collidable: boolean): void;
    IsCollidable(): boolean;
    SetDensity(density: number): void;
    GetDensity(): number;
    GetMass(): number;
    GetSolidVolume(): number;
    SetBuoyancy(buoyancy: number): void;
    GetBuoyancy(): number;
    SetComOffset(offset: ApiMath.Vector3): void;
    GetComOffset(): ApiMath.Vector3;
    GetLinearVelocity(): ApiMath.Vector3;
    SetLinearVelocity(velocity: ApiMath.Vector3): void;
    GetAngularVelocity(): ApiMath.Vector3;
    SetAngularVelocity(velocity: ApiMath.Vector3): void;
    SetLinearDamping(damping: number): void;
    GetLinearDamping(): number;
    SetAngularDamping(damping: number): void;
    GetAngularDamping(): number;
    SetGravityFactor(factor: number): void;
    GetGravityFactor(): number;
    SetUseGravity(enable: boolean): void;
    GetUseGravity(): boolean;
    SetCcdEnabled(enable: boolean): void;
    IsCcdEnabled(): boolean;
    SetDirectionalAngularDamping(localAxis: ApiMath.Vector3, damping: number, ...options: [maxTorque?: number]): void;
    ClearDirectionalAngularDamping(localAxis: ApiMath.Vector3): void;
    ApplyForce(force: ApiMath.Vector3): void;
    ApplyImpulse(impulse: ApiMath.Vector3): void;
    ApplyTorque(torque: ApiMath.Vector3): void;
    ApplyTorqueImpulse(torqueImpulse: ApiMath.Vector3): void;
    ResetForces(): void;
    GetVelocityAtPoint(worldPosition: ApiMath.Vector3): ApiMath.Vector3;
    Activate(): void;
    IsActive(): boolean;
    SetFriction(friction: number): void;
    GetFriction(): number;
    ResetFrictionToWorldDefault(): void;
    HasFrictionOverride(): boolean;
    SetRestitution(restitution: number): void;
    GetRestitution(): number;
    ResetRestitutionToWorldDefault(): void;
    HasRestitutionOverride(): boolean;
    SetCollisionLayer(layer: number): void;
    GetCollisionLayer(): number;
    SetCollisionMask(mask: number): void;
    GetCollisionMask(): number;
    SetCollisionLayerAndMask(layer: number, mask: number): void;
    SetCollisionGroup(group: number): void;
    GetCollisionGroup(): number;
    GetVolumeId(): number;
    SetCollisionShapeAuto(): void;
    SetCollisionCylinderAuto(localAxis: ApiMath.Vector3): void;
    GetCollisionShapeType(): number;
    GetCollisionShapeSize(): ApiMath.Vector3;
    GetCollisionShapeOffset(): ApiMath.Vector3;
    GetCollisionShapeRotation(): ApiMath.Quaternion;
    GetAssembly(): VoxelAssembly;
    GetAssemblyRootVolume(): VoxelVolume;
    IsAssemblyRoot(): boolean;
    SetVoxelModel(model: ApiResources.VoxelModel): void;
    GetVoxelModel(): ApiResources.VoxelModel;
    GetVoxelModelName(): string;
    HasVoxelModel(): boolean;
    DetachFromVoxelModel(): void;
    ApplyForceByVector3(force: ApiMath.Vector3, worldPosition: ApiMath.Vector3): void;
    ApplyImpulseByVector3(impulse: ApiMath.Vector3, worldPosition: ApiMath.Vector3): void;
    SetCollisionBox(...args: [size: ApiMath.Vector3]): void;
    SetCollisionBox(...args: [size: ApiMath.Vector3, localOffset: ApiMath.Vector3]): void;
    SetCollisionBox(...args: [
        size: ApiMath.Vector3,
        localOffset: ApiMath.Vector3,
        localRotation: ApiMath.Quaternion
    ]): void;
    SetCollisionSphere(...args: [diameter: number]): void;
    SetCollisionSphere(...args: [diameter: number, localOffset: ApiMath.Vector3]): void;
    SetCollisionCapsule(...args: [diameter: number, height: number]): void;
    SetCollisionCapsule(...args: [diameter: number, height: number, localOffset: ApiMath.Vector3]): void;
    SetCollisionCapsule(...args: [
        diameter: number,
        height: number,
        localOffset: ApiMath.Vector3,
        localRotation: ApiMath.Quaternion
    ]): void;
    SetCollisionCylinder(...args: []): void;
    SetCollisionCylinder(...args: [diameter: number]): void;
    SetCollisionCylinder(...args: [diameter: number, height: number]): void;
    SetCollisionCylinder(...args: [diameter: number, height: number, localOffset: ApiMath.Vector3]): void;
    SetCollisionCylinder(...args: [
        diameter: number,
        height: number,
        localOffset: ApiMath.Vector3,
        localRotation: ApiMath.Quaternion
    ]): void;
}
export type VoxelVolume = VoxelVolumeInstance;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class WaterBodyInstance {
    private constructor();
    SetBounds(minimum: ApiMath.Vector3, maximum: ApiMath.Vector3): void;
    GetBounds(): ApiMath.BoundingBox;
    SetMaterialSlot(slot: number): void;
    GetMaterialSlot(): number;
    SetPriority(priority: number): void;
    GetPriority(): number;
    SetDensity(density: number): void;
    GetDensity(): number;
    SetUnderwaterMaterial(material: ApiResources.Material): void;
    GetUnderwaterMaterial(): ApiResources.Material;
    SetMediumEnabled(enable: boolean): void;
    IsMediumEnabled(): boolean;
    SetMediumAbsorption(absorption: ApiMath.Vector3): void;
    GetMediumAbsorption(): ApiMath.Vector3;
    SetMediumScattering(scattering: ApiMath.Vector3): void;
    GetMediumScattering(): ApiMath.Vector3;
    SetMediumPhaseG(g: number): void;
    GetMediumPhaseG(): number;
    SetCausticsMaterial(material: ApiResources.Material): void;
    GetCausticsMaterial(): ApiResources.Material;
    SetCausticsExtent(extent: number): void;
    GetCausticsExtent(): number;
    Contains(worldPosition: ApiMath.Vector3): boolean;
    SampleSurface(worldPosition: ApiMath.Vector3, time: number): ApiResources.WaterSurfaceSample;
    SetGroundViewMask(mask: number): void;
    GetGroundViewMask(): number;
    SetGroundResolution(resolution: number): void;
    GetGroundResolution(): number;
    CaptureGround(): void;
    SetGroundHeights(worldXZ: ApiMath.Rect, width: number, height: number, heights: ReadonlyArray<number>): void;
    ClearGround(): void;
    HasGround(): boolean;
    GetGroundHeight(worldPosition: ApiMath.Vector3, height: number): boolean;
}
export type WaterBody = WaterBodyInstance;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class WaterSurfaceInstance {
    private constructor();
    SampleSurface(worldPosition: ApiMath.Vector3, time: number): ApiResources.WaterSurfaceSample;
}
export type WaterSurface = WaterSurfaceInstance;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class WaterWorldInstance {
    private constructor();
    GetTime(): number;
    SampleSurface(worldPosition: ApiMath.Vector3, time: number): ApiResources.WaterSurfaceSample;
    SampleSurfaces(positions: ReadonlyArray<ApiMath.Vector3>, time: number): ReadonlyArray<ApiResources.WaterSurfaceSample>;
}
export type WaterWorld = WaterWorldInstance;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class WorldPartitionCellInstance {
    private constructor();
    get pendingCount(): number;
    get ready(): boolean;
    IncrementPending(): void;
    DecrementPending(): void;
    GetPendingCount(): number;
    IsReady(): boolean;
    FindInParents(node: Node): WorldPartitionCell;
}
export type WorldPartitionCell = WorldPartitionCellInstance;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class WorldPartitionComponentInstance {
    private constructor();
    get numGridLevels(): number;
    get debugDrawEnabled(): boolean;
    set debugDrawEnabled(value: boolean);
    get maxLoadingCells(): number;
    set maxLoadingCells(value: number);
    get activationBudgetUsec(): number;
    set activationBudgetUsec(value: number);
    get initialLoadComplete(): boolean;
    get loadingProgress(): number;
    get totalCellsInRange(): number;
    get activatedCellsInRange(): number;
    AddGridLevel(level: number, cellSize: number, loadingRange: number, ...options: [unloadMargin?: number]): void;
    LoadWorldData(worldPartitionJsonPath: string): boolean;
    GetNumGridLevels(): number;
    SetDebugDrawEnabled(enabled: boolean): void;
    GetDebugDrawEnabled(): boolean;
    SetMaxLoadingCells(maxCells: number): void;
    GetMaxLoadingCells(): number;
    SetActivationBudgetUsec(usec: number): void;
    GetActivationBudgetUsec(): number;
    IsInitialLoadComplete(): boolean;
    GetLoadingProgress(): number;
    GetTotalCellsInRange(): number;
    GetActivatedCellsInRange(): number;
}
export type WorldPartitionComponent = WorldPartitionComponentInstance;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class ZoneInstance {
    private constructor();
    get boundingBox(): ApiMath.BoundingBox;
    set boundingBox(value: ApiMath.BoundingBox);
    get inverseWorldTransform(): ApiMath.Matrix3x4;
    get ambientColor(): ApiMath.Color;
    set ambientColor(value: ApiMath.Color);
    get ambientStartColor(): ApiMath.Color;
    get ambientEndColor(): ApiMath.Color;
    get fogColor(): ApiMath.Color;
    set fogColor(value: ApiMath.Color);
    get fogDensity(): number;
    set fogDensity(value: number);
    get fogStart(): number;
    set fogStart(value: number);
    get fogEnd(): number;
    set fogEnd(value: number);
    get fogHeight(): number;
    set fogHeight(value: number);
    get fogHeightScale(): number;
    set fogHeightScale(value: number);
    get priority(): number;
    set priority(value: number);
    get heightFog(): boolean;
    set heightFog(value: boolean);
    get skyFogIntensity(): number;
    set skyFogIntensity(value: number);
    get override(): boolean;
    set override(value: boolean);
    get ambientGradient(): boolean;
    set ambientGradient(value: boolean);
    get zoneTexture(): ApiResources.Texture;
    set zoneTexture(value: ApiResources.Texture);
    get ambientSource(): number;
    set ambientSource(value: number);
    get sourceTexture(): ApiResources.Texture;
    set sourceTexture(value: ApiResources.Texture);
    get ambientIntensity(): number;
    set ambientIntensity(value: number);
    get autoExposureEnabled(): boolean;
    set autoExposureEnabled(value: boolean);
    get autoExposurePlusEnabled(): boolean;
    set autoExposurePlusEnabled(value: boolean);
    get autoExposureMinBrightness(): number;
    set autoExposureMinBrightness(value: number);
    get autoExposureMaxBrightness(): number;
    set autoExposureMaxBrightness(value: number);
    get autoExposureBias(): number;
    set autoExposureBias(value: number);
    get autoExposureSpeedUp(): number;
    set autoExposureSpeedUp(value: number);
    get autoExposureSpeedDown(): number;
    set autoExposureSpeedDown(value: number);
    get autoExposureForceTarget(): boolean;
    set autoExposureForceTarget(value: boolean);
    get ssrEnabled(): boolean;
    get ssrUsePrevFrameColor(): boolean;
    get ssrQuality(): number;
    get ssrDenoiserEnabled(): boolean;
    get ssgiEnabled(): boolean;
    get ssgiQuality(): number;
    get ssgiIntensity(): number;
    get ssaoRadius(): number;
    get ssaoIntensity(): number;
    get motionBlurEnabled(): boolean;
    set motionBlurEnabled(value: boolean);
    get motionBlurAmount(): number;
    set motionBlurAmount(value: number);
    get motionBlurMaxDistortion(): number;
    set motionBlurMaxDistortion(value: number);
    get tonemapLUTEnabled(): boolean;
    set tonemapLUTEnabled(value: boolean);
    get tonemapMode(): number;
    set tonemapMode(value: number);
    get tonemapLUT(): ApiResources.ColorLUT;
    set tonemapLUT(value: ApiResources.ColorLUT);
    get tonemapExposure(): number;
    set tonemapExposure(value: number);
    get tonemapFilmSlope(): number;
    set tonemapFilmSlope(value: number);
    get tonemapFilmToe(): number;
    set tonemapFilmToe(value: number);
    get tonemapFilmShoulder(): number;
    set tonemapFilmShoulder(value: number);
    get tonemapFilmBlackClip(): number;
    set tonemapFilmBlackClip(value: number);
    get tonemapFilmWhiteClip(): number;
    set tonemapFilmWhiteClip(value: number);
    get tonemapAgXLook(): number;
    set tonemapAgXLook(value: number);
    get temperatureType(): number;
    set temperatureType(value: number);
    get whiteTemp(): number;
    set whiteTemp(value: number);
    get whiteTint(): number;
    set whiteTint(value: number);
    get colorSaturation(): ApiMath.Vector4;
    set colorSaturation(value: ApiMath.Vector4);
    get colorSaturationShadows(): ApiMath.Vector4;
    set colorSaturationShadows(value: ApiMath.Vector4);
    get colorSaturationMidtones(): ApiMath.Vector4;
    set colorSaturationMidtones(value: ApiMath.Vector4);
    get colorSaturationHighlights(): ApiMath.Vector4;
    set colorSaturationHighlights(value: ApiMath.Vector4);
    get colorContrast(): ApiMath.Vector4;
    set colorContrast(value: ApiMath.Vector4);
    get colorContrastShadows(): ApiMath.Vector4;
    set colorContrastShadows(value: ApiMath.Vector4);
    get colorContrastMidtones(): ApiMath.Vector4;
    set colorContrastMidtones(value: ApiMath.Vector4);
    get colorContrastHighlights(): ApiMath.Vector4;
    set colorContrastHighlights(value: ApiMath.Vector4);
    get colorGamma(): ApiMath.Vector4;
    set colorGamma(value: ApiMath.Vector4);
    get colorGammaShadows(): ApiMath.Vector4;
    set colorGammaShadows(value: ApiMath.Vector4);
    get colorGammaMidtones(): ApiMath.Vector4;
    set colorGammaMidtones(value: ApiMath.Vector4);
    get colorGammaHighlights(): ApiMath.Vector4;
    set colorGammaHighlights(value: ApiMath.Vector4);
    get colorGain(): ApiMath.Vector4;
    set colorGain(value: ApiMath.Vector4);
    get colorGainShadows(): ApiMath.Vector4;
    set colorGainShadows(value: ApiMath.Vector4);
    get colorGainMidtones(): ApiMath.Vector4;
    set colorGainMidtones(value: ApiMath.Vector4);
    get colorGainHighlights(): ApiMath.Vector4;
    set colorGainHighlights(value: ApiMath.Vector4);
    get colorOffset(): ApiMath.Vector4;
    set colorOffset(value: ApiMath.Vector4);
    get colorOffsetShadows(): ApiMath.Vector4;
    set colorOffsetShadows(value: ApiMath.Vector4);
    get colorOffsetMidtones(): ApiMath.Vector4;
    set colorOffsetMidtones(value: ApiMath.Vector4);
    get colorOffsetHighlights(): ApiMath.Vector4;
    set colorOffsetHighlights(value: ApiMath.Vector4);
    get colorCorrectionShadowsMax(): number;
    set colorCorrectionShadowsMax(value: number);
    get colorCorrectionHighlightsMin(): number;
    set colorCorrectionHighlightsMin(value: number);
    get colorCorrectionHighlightsMax(): number;
    set colorCorrectionHighlightsMax(value: number);
    get blueCorrection(): number;
    set blueCorrection(value: number);
    get expandGamut(): number;
    set expandGamut(value: number);
    get toneCurveAmount(): number;
    set toneCurveAmount(value: number);
    get toonShadingParams(): ApiResources.ToonShadingParams;
    set toonShadingParams(value: ApiResources.ToonShadingParams);
    get bloomPlusEnabled(): boolean;
    set bloomPlusEnabled(value: boolean);
    get bloomThreshold(): number;
    set bloomThreshold(value: number);
    get bloomWeight(): number;
    set bloomWeight(value: number);
    get bloomPlusIntensity(): number;
    set bloomPlusIntensity(value: number);
    get bloomMode(): number;
    set bloomMode(value: number);
    get bloomUEIntensity(): number;
    set bloomUEIntensity(value: number);
    get bloomUEThreshold(): number;
    set bloomUEThreshold(value: number);
    get bloomUESizeScale(): number;
    set bloomUESizeScale(value: number);
    get volumetricFogEnabled(): boolean;
    set volumetricFogEnabled(value: boolean);
    get volumetricFogOverrideLightColors(): boolean;
    set volumetricFogOverrideLightColors(value: boolean);
    get volumetricFogDirectionalInscatteringColor(): ApiMath.Color;
    set volumetricFogDirectionalInscatteringColor(value: ApiMath.Color);
    get skyLightVolumetricScatteringIntensity(): number;
    set skyLightVolumetricScatteringIntensity(value: number);
    get depthFogDensity(): number;
    set depthFogDensity(value: number);
    get depthFogStart(): number;
    set depthFogStart(value: number);
    get depthFogEnd(): number;
    set depthFogEnd(value: number);
    get depthFogEnable(): boolean;
    set depthFogEnable(value: boolean);
    get heightFogDensity(): number;
    set heightFogDensity(value: number);
    get heightFogEnable(): boolean;
    set heightFogEnable(value: boolean);
    get heightFogFalloff(): number;
    set heightFogFalloff(value: number);
    get heightFogHeight(): number;
    set heightFogHeight(value: number);
    get volumetricFogDensity(): number;
    set volumetricFogDensity(value: number);
    get volumetricFogHeight(): number;
    set volumetricFogHeight(value: number);
    get volumetricFogHeightFalloff(): number;
    set volumetricFogHeightFalloff(value: number);
    get volumetricFogScatteringColor(): ApiMath.Color;
    set volumetricFogScatteringColor(value: ApiMath.Color);
    get volumetricFogAbsorptionColor(): ApiMath.Color;
    set volumetricFogAbsorptionColor(value: ApiMath.Color);
    get volumetricFogAbsorptionIntensity(): number;
    set volumetricFogAbsorptionIntensity(value: number);
    get volumetricFogPhaseG(): number;
    set volumetricFogPhaseG(value: number);
    get volumetricFogViewDistance(): number;
    set volumetricFogViewDistance(value: number);
    get volumetricFogStartDistance(): number;
    set volumetricFogStartDistance(value: number);
    get volumetricFogMaxOpacity(): number;
    set volumetricFogMaxOpacity(value: number);
    get volumetricFogShaftContrast(): number;
    set volumetricFogShaftContrast(value: number);
    get volumetricFogShaftEdgeThreshold(): number;
    set volumetricFogShaftEdgeThreshold(value: number);
    get volumetricFogShaftEdgeSoftness(): number;
    set volumetricFogShaftEdgeSoftness(value: number);
    get volumetricFogShaftOcclusionThreshold(): number;
    set volumetricFogShaftOcclusionThreshold(value: number);
    get volumetricFogShaftGroundFadeHeight(): number;
    set volumetricFogShaftGroundFadeHeight(value: number);
    get volumetricFogShaftGroundFadeRange(): number;
    set volumetricFogShaftGroundFadeRange(value: number);
    get volumetricFogShaftDistanceFadeLength(): number;
    set volumetricFogShaftDistanceFadeLength(value: number);
    get volumetricFogShaftSurfaceFadeRange(): number;
    set volumetricFogShaftSurfaceFadeRange(value: number);
    get envSpecTexture(): ApiResources.Texture;
    set envSpecTexture(value: ApiResources.Texture);
    get envTextureDiffIntensity(): number;
    set envTextureDiffIntensity(value: number);
    get envTextureSpecIntensity(): number;
    set envTextureSpecIntensity(value: number);
    get envCubeAngle(): number;
    set envCubeAngle(value: number);
    get envCubeFollowAngle(): number;
    set envCubeFollowAngle(value: number);
    get fxaaEnabled(): boolean;
    get vignetteEnabled(): boolean;
    set vignetteEnabled(value: boolean);
    get vignetteIntensity(): number;
    set vignetteIntensity(value: number);
    get vignetteTexture(): ApiResources.Texture;
    set vignetteTexture(value: ApiResources.Texture);
    AddGBufferPostProcess(material: ApiResources.Material): number;
    RemoveGBufferPostProcess(handle: number): boolean;
    SetGBufferPostProcessEnabled(handle: number, enabled: boolean): boolean;
    MoveGBufferPostProcess(handle: number, index: number): boolean;
    ClearGBufferPostProcesses(): void;
    SetBoundingBox(box: ApiMath.BoundingBox): void;
    SetAmbientColor(color: ApiMath.Color): void;
    SetFogColor(color: ApiMath.Color): void;
    SetFogDensity(density: number): void;
    SetFogStart(start: number): void;
    SetFogEnd(end_: number): void;
    SetFogHeight(height: number): void;
    SetFogHeightScale(scale: number): void;
    SetPriority(priority: number): void;
    SetHeightFog(enable: boolean): void;
    SetSkyFogIntensity(value: number): void;
    SetOverride(enable: boolean): void;
    SetAmbientGradient(enable: boolean): void;
    SetZoneTexture(texture: ApiResources.Texture): void;
    SetAmbientSource(source: number): void;
    SetSourceTexture(texture: ApiResources.Texture): void;
    SetSourceTextureFromBakeCache(texture: ApiResources.Texture): void;
    ClearCapturedEnvironment(): void;
    SetAmbientIntensity(intensity: number): void;
    SetAutoExposureEnabled(value: boolean): void;
    SetAutoExposurePlusEnabled(value: boolean): void;
    SetAutoExposureMinBrightness(value: number): void;
    SetAutoExposureMaxBrightness(value: number): void;
    SetAutoExposureBias(value: number): void;
    SetAutoExposureSpeedUp(value: number): void;
    SetAutoExposureSpeedDown(value: number): void;
    SetAutoExposureForceTarget(enable: boolean): void;
    SetSSREnabled(enable: boolean): void;
    SetSSRUsePrevFrameColor(enable: boolean): void;
    SetSSRQuality(quality: number): void;
    SetSSRDenoiserEnabled(enable: boolean): void;
    SetSSGIEnabled(enable: boolean): void;
    SetSSGIQuality(quality: number): void;
    SetSSGIIntensity(intensity: number): void;
    SetSSAORadius(radius: number): void;
    SetSSAOIntensity(intensity: number): void;
    SetMotionBlurEnabled(enable: boolean): void;
    SetMotionBlurAmount(amount: number): void;
    SetMotionBlurMaxDistortion(percent: number): void;
    SetTonemapLUTEnabled(enable: boolean): void;
    SetTonemapMode(mode: number): void;
    SetTonemapLUT(lut: ApiResources.ColorLUT): void;
    SetTonemapExposure(value: number): void;
    SetTonemapFilmSlope(value: number): void;
    SetTonemapFilmToe(value: number): void;
    SetTonemapFilmShoulder(value: number): void;
    SetTonemapFilmBlackClip(value: number): void;
    SetTonemapFilmWhiteClip(value: number): void;
    SetTonemapAgXLook(look: number): void;
    SetTemperatureType(typeValue: number): void;
    SetWhiteTemp(value: number): void;
    SetWhiteTint(value: number): void;
    SetColorSaturation(value: ApiMath.Vector4): void;
    SetColorSaturationShadows(value: ApiMath.Vector4): void;
    SetColorSaturationMidtones(value: ApiMath.Vector4): void;
    SetColorSaturationHighlights(value: ApiMath.Vector4): void;
    SetColorContrast(value: ApiMath.Vector4): void;
    SetColorContrastShadows(value: ApiMath.Vector4): void;
    SetColorContrastMidtones(value: ApiMath.Vector4): void;
    SetColorContrastHighlights(value: ApiMath.Vector4): void;
    SetColorGamma(value: ApiMath.Vector4): void;
    SetColorGammaShadows(value: ApiMath.Vector4): void;
    SetColorGammaMidtones(value: ApiMath.Vector4): void;
    SetColorGammaHighlights(value: ApiMath.Vector4): void;
    SetColorGain(value: ApiMath.Vector4): void;
    SetColorGainShadows(value: ApiMath.Vector4): void;
    SetColorGainMidtones(value: ApiMath.Vector4): void;
    SetColorGainHighlights(value: ApiMath.Vector4): void;
    SetColorOffset(value: ApiMath.Vector4): void;
    SetColorOffsetShadows(value: ApiMath.Vector4): void;
    SetColorOffsetMidtones(value: ApiMath.Vector4): void;
    SetColorOffsetHighlights(value: ApiMath.Vector4): void;
    SetColorCorrectionShadowsMax(value: number): void;
    SetColorCorrectionHighlightsMin(value: number): void;
    SetColorCorrectionHighlightsMax(value: number): void;
    SetBlueCorrection(value: number): void;
    SetExpandGamut(value: number): void;
    SetToneCurveAmount(value: number): void;
    SetToonShadingParams(params: ApiResources.ToonShadingParams): void;
    SetBloomPlusEnabled(value: boolean): void;
    SetBloomThreshold(value: number): void;
    SetBloomWeight(value: number): void;
    SetBloomPlusIntensity(value: number): void;
    SetBloomMode(mode: number): void;
    SetBloomUEIntensity(value: number): void;
    SetBloomUEThreshold(value: number): void;
    SetBloomUESizeScale(value: number): void;
    SetBloomUESize(stage: number, size: number): void;
    SetBloomUETint(stage: number, tint: ApiMath.Color): void;
    SetVolumetricFogEnabled(enable: boolean): void;
    SetVolumetricFogOverrideLightColors(enable: boolean): void;
    SetVolumetricFogDirectionalInscatteringColor(color: ApiMath.Color): void;
    SetSkyLightVolumetricScatteringIntensity(intensity: number): void;
    SetDepthFogDensity(value: number): void;
    SetDepthFogStart(value: number): void;
    SetDepthFogEnd(value: number): void;
    SetDepthFogEnable(enable: boolean): void;
    SetHeightFogDensity(value: number): void;
    SetHeightFogEnable(enable: boolean): void;
    SetHeightFogFalloff(value: number): void;
    SetHeightFogHeight(value: number): void;
    SetVolumetricFogDensity(value: number): void;
    SetVolumetricFogHeight(value: number): void;
    SetVolumetricFogHeightFalloff(value: number): void;
    SetVolumetricFogScatteringColor(color: ApiMath.Color): void;
    SetVolumetricFogAbsorptionColor(color: ApiMath.Color): void;
    SetVolumetricFogAbsorptionIntensity(value: number): void;
    SetVolumetricFogPhaseG(value: number): void;
    SetVolumetricFogViewDistance(value: number): void;
    SetVolumetricFogStartDistance(value: number): void;
    SetVolumetricFogMaxOpacity(value: number): void;
    SetVolumetricFogShaftContrast(value: number): void;
    SetVolumetricFogShaftEdgeThreshold(value: number): void;
    SetVolumetricFogShaftEdgeSoftness(value: number): void;
    SetVolumetricFogShaftOcclusionThreshold(value: number): void;
    SetVolumetricFogShaftGroundFadeHeight(value: number): void;
    SetVolumetricFogShaftGroundFadeRange(value: number): void;
    SetVolumetricFogShaftDistanceFadeLength(value: number): void;
    SetVolumetricFogShaftSurfaceFadeRange(value: number): void;
    SetEnvSpecTexture(texture: ApiResources.Texture): void;
    SetEnvTextureDiffIntensity(intensity: number): void;
    SetEnvTextureSpecIntensity(intensity: number): void;
    SetEnvCubeAngle(value: number): void;
    SetEnvCubeFollowAngle(value: number): void;
    SetFXAAEnabled(value: boolean): void;
    SetVignetteEnabled(enable: boolean): void;
    SetVignetteIntensity(intensity: number): void;
    SetVignetteTexture(vignetteTexture: ApiResources.Texture): void;
    GetInverseWorldTransform(): ApiMath.Matrix3x4;
    GetAmbientColor(): ApiMath.Color;
    GetAmbientStartColor(): ApiMath.Color;
    GetAmbientEndColor(): ApiMath.Color;
    GetFogColor(): ApiMath.Color;
    GetFogDensity(): number;
    GetFogStart(): number;
    GetFogEnd(): number;
    GetFogHeight(): number;
    GetFogHeightScale(): number;
    GetPriority(): number;
    GetHeightFog(): boolean;
    GetSkyFogIntensity(): number;
    GetOverride(): boolean;
    GetAmbientGradient(): boolean;
    GetZoneTexture(): ApiResources.Texture;
    GetAmbientSource(): number;
    GetSourceTexture(): ApiResources.Texture;
    HasCapturedEnvironment(): boolean;
    GetAmbientIntensity(): number;
    GetAutoExposureEnabled(): boolean;
    GetAutoExposurePlusEnabled(): boolean;
    GetAutoExposureMinBrightness(): number;
    GetAutoExposureMaxBrightness(): number;
    GetAutoExposureBias(): number;
    GetAutoExposureSpeedUp(): number;
    GetAutoExposureSpeedDown(): number;
    GetAutoExposureForceTarget(): boolean;
    GetSSREnabled(): boolean;
    GetSSRUsePrevFrameColor(): boolean;
    GetSSRQuality(): number;
    GetSSRDenoiserEnabled(): boolean;
    GetSSGIEnabled(): boolean;
    GetSSGIQuality(): number;
    GetSSGIIntensity(): number;
    GetSSAORadius(): number;
    GetSSAOIntensity(): number;
    GetMotionBlurEnabled(): boolean;
    GetMotionBlurAmount(): number;
    GetMotionBlurMaxDistortion(): number;
    GetTonemapLUTEnabled(): boolean;
    GetTonemapMode(): number;
    GetTonemapLUT(): ApiResources.ColorLUT;
    GetTonemapExposure(): number;
    GetTonemapFilmSlope(): number;
    GetTonemapFilmToe(): number;
    GetTonemapFilmShoulder(): number;
    GetTonemapFilmBlackClip(): number;
    GetTonemapFilmWhiteClip(): number;
    GetTonemapAgXLook(): number;
    GetTemperatureType(): number;
    GetWhiteTemp(): number;
    GetWhiteTint(): number;
    GetColorSaturation(): ApiMath.Vector4;
    GetColorSaturationShadows(): ApiMath.Vector4;
    GetColorSaturationMidtones(): ApiMath.Vector4;
    GetColorSaturationHighlights(): ApiMath.Vector4;
    GetColorContrast(): ApiMath.Vector4;
    GetColorContrastShadows(): ApiMath.Vector4;
    GetColorContrastMidtones(): ApiMath.Vector4;
    GetColorContrastHighlights(): ApiMath.Vector4;
    GetColorGamma(): ApiMath.Vector4;
    GetColorGammaShadows(): ApiMath.Vector4;
    GetColorGammaMidtones(): ApiMath.Vector4;
    GetColorGammaHighlights(): ApiMath.Vector4;
    GetColorGain(): ApiMath.Vector4;
    GetColorGainShadows(): ApiMath.Vector4;
    GetColorGainMidtones(): ApiMath.Vector4;
    GetColorGainHighlights(): ApiMath.Vector4;
    GetColorOffset(): ApiMath.Vector4;
    GetColorOffsetShadows(): ApiMath.Vector4;
    GetColorOffsetMidtones(): ApiMath.Vector4;
    GetColorOffsetHighlights(): ApiMath.Vector4;
    GetColorCorrectionShadowsMax(): number;
    GetColorCorrectionHighlightsMin(): number;
    GetColorCorrectionHighlightsMax(): number;
    GetBlueCorrection(): number;
    GetExpandGamut(): number;
    GetToneCurveAmount(): number;
    GetToonShadingParams(): ApiResources.ToonShadingParams;
    GetBloomPlusEnabled(): boolean;
    GetBloomThreshold(): number;
    GetBloomWeight(): number;
    GetBloomPlusIntensity(): number;
    GetBloomMode(): number;
    GetBloomUEIntensity(): number;
    GetBloomUEThreshold(): number;
    GetBloomUESizeScale(): number;
    GetBloomUESize(stage: number): number;
    GetBloomUETint(stage: number): ApiMath.Color;
    GetVolumetricFogEnabled(): boolean;
    GetVolumetricFogOverrideLightColors(): boolean;
    GetVolumetricFogDirectionalInscatteringColor(): ApiMath.Color;
    GetSkyLightVolumetricScatteringIntensity(): number;
    GetDepthFogDensity(): number;
    GetDepthFogStart(): number;
    GetDepthFogEnd(): number;
    GetDepthFogEnable(): boolean;
    GetHeightFogDensity(): number;
    GetHeightFogEnable(): boolean;
    GetHeightFogFalloff(): number;
    GetHeightFogHeight(): number;
    GetVolumetricFogDensity(): number;
    GetVolumetricFogHeight(): number;
    GetVolumetricFogHeightFalloff(): number;
    GetVolumetricFogScatteringColor(): ApiMath.Color;
    GetVolumetricFogAbsorptionColor(): ApiMath.Color;
    GetVolumetricFogAbsorptionIntensity(): number;
    GetVolumetricFogPhaseG(): number;
    GetVolumetricFogViewDistance(): number;
    GetVolumetricFogStartDistance(): number;
    GetVolumetricFogMaxOpacity(): number;
    GetVolumetricFogShaftContrast(): number;
    GetVolumetricFogShaftEdgeThreshold(): number;
    GetVolumetricFogShaftEdgeSoftness(): number;
    GetVolumetricFogShaftOcclusionThreshold(): number;
    GetVolumetricFogShaftGroundFadeHeight(): number;
    GetVolumetricFogShaftGroundFadeRange(): number;
    GetVolumetricFogShaftDistanceFadeLength(): number;
    GetVolumetricFogShaftSurfaceFadeRange(): number;
    GetEnvSpecTexture(): ApiResources.Texture;
    GetEnvTextureDiffIntensity(): number;
    GetEnvTextureSpecIntensity(): number;
    GetEnvCubeAngle(): number;
    GetEnvCubeFollowAngle(): number;
    GetFXAAEnabled(): boolean;
    GetVignetteEnabled(): boolean;
    GetVignetteIntensity(): number;
    GetVignetteTexture(): ApiResources.Texture;
    IsInside(point: ApiMath.Vector3): boolean;
}
export type Zone = ZoneInstance;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class AnimationStateInstance {
    private constructor();
    get animation(): ApiResources.Animation;
    get startBone(): ApiResources.Bone;
    set startBone(value: ApiResources.Bone);
    get enabled(): boolean;
    get looped(): boolean;
    set looped(value: boolean);
    get weight(): number;
    set weight(value: number);
    get time(): number;
    set time(value: number);
    get length(): number;
    get layer(): number;
    set layer(value: number);
    get blendMode(): number;
    set blendMode(value: number);
    SetStartBone(bone: ApiResources.Bone): void;
    SetLooped(looped: boolean): void;
    SetWeight(weight: number): void;
    SetTime(time: number): void;
    SetBoneWeight(name: string, weight: number, ...options: [recursive?: boolean]): void;
    AddWeight(delta: number): void;
    AddTime(delta: number): void;
    SetLayer(layer: number): void;
    SetBlendMode(mode: number): void;
    GetAnimation(): ApiResources.Animation;
    GetStartBone(): ApiResources.Bone;
    GetBoneWeight(name: string): number;
    GetTrackIndex(name: string): number;
    IsEnabled(): boolean;
    IsLooped(): boolean;
    GetWeight(): number;
    GetTime(): number;
    GetLength(): number;
    GetLayer(): number;
    GetBlendMode(): number;
    static new(...args: [model: AnimatedModel, animation: ApiResources.Animation]): AnimationState;
    static new(...args: [node: Node, animation: ApiResources.Animation]): AnimationState;
    static new(...args: []): AnimationState;
    SetBoneWeightByHash(nameHash: ApiMath.StringHash, weight: number, ...options: [recursive?: boolean]): void;
    SetBoneWeightByIndex(index: number, weight: number, ...options: [recursive?: boolean]): void;
    GetBoneWeightByHash(nameHash: ApiMath.StringHash): number;
    GetBoneWeightByIndex(index: number): number;
    GetTrackIndexByHash(nameHash: ApiMath.StringHash): number;
}
export type AnimationState = AnimationStateInstance;
export declare function AnimationState(...args: [model: AnimatedModel, animation: ApiResources.Animation]): AnimationState;
export declare function AnimationState(...args: [node: Node, animation: ApiResources.Animation]): AnimationState;
export declare function AnimationState(...args: []): AnimationState;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class PhysicsRaycastResultInstance {
    private constructor();
    get position(): ApiMath.Vector3;
    get normal(): ApiMath.Vector3;
    get distance(): number;
    get hitFraction(): number;
    get body(): RigidBody;
    static new(): PhysicsRaycastResult;
}
export type PhysicsRaycastResult = PhysicsRaycastResultInstance;
export declare function PhysicsRaycastResult(): PhysicsRaycastResult;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class PhysicsRaycastResult2DInstance {
    private constructor();
    get position(): ApiMath.Vector2;
    get normal(): ApiMath.Vector2;
    get distance(): number;
    get body(): RigidBody2D;
    static new(): PhysicsRaycastResult2D;
}
export type PhysicsRaycastResult2D = PhysicsRaycastResult2DInstance;
export declare function PhysicsRaycastResult2D(): PhysicsRaycastResult2D;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class RayQueryResultInstance {
    private constructor();
    get position(): ApiMath.Vector3;
    get normal(): ApiMath.Vector3;
    get textureUV(): ApiMath.Vector2;
    get distance(): number;
    get drawable(): Drawable;
    get node(): Node;
    get subObject(): number;
    static new(): RayQueryResult;
}
export type RayQueryResult = RayQueryResultInstance;
export declare function RayQueryResult(): RayQueryResult;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class OctreeQueryResultInstance {
    private constructor();
    get drawable(): Drawable;
    get node(): Node;
    static new(): OctreeQueryResult;
}
export type OctreeQueryResult = OctreeQueryResultInstance;
export declare function OctreeQueryResult(): OctreeQueryResult;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class PaintBrushInstance {
    private constructor();
    get radiusUV(): number;
    get radiusWorld(): number;
    get strength(): number;
    get paintColor(): ApiMath.Color;
    get colorOpacity(): number;
    get metallic(): number;
    get roughness(): number;
    get metallicOpacity(): number;
    get roughnessOpacity(): number;
    get blendMode(): number;
    static new(): PaintBrush;
}
export type PaintBrush = PaintBrushInstance;
export declare function PaintBrush(): PaintBrush;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class PaintRaycastHitInstance {
    private constructor();
    get hit(): boolean;
    get position(): ApiMath.Vector3;
    get normal(): ApiMath.Vector3;
    get uv(): ApiMath.Vector2;
    get barycentric(): ApiMath.Vector3;
    get distance(): number;
    get geometryIndex(): number;
    get primitiveIndex(): number;
    get paintSurfaceIndex(): number;
    static new(): PaintRaycastHit;
}
export type PaintRaycastHit = PaintRaycastHitInstance;
export declare function PaintRaycastHit(): PaintRaycastHit;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class VoxelRaycastResultInstance {
    private constructor();
    get hit(): boolean;
    get position(): ApiMath.Vector3;
    get normal(): ApiMath.Vector3;
    get distance(): number;
    get volume(): VoxelVolume;
    get assembly(): VoxelAssembly;
    get voxel(): ApiMath.IntVector3;
    get material(): number;
    get paletteDomain(): number;
    get volumeId(): number;
    static new(): VoxelRaycastResult;
}
export type VoxelRaycastResult = VoxelRaycastResultInstance;
export declare function VoxelRaycastResult(): VoxelRaycastResult;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class VoxelMemberStressInstance {
    private constructor();
    get force(): ApiMath.Vector3;
    get torque(): ApiMath.Vector3;
    get forceFactor(): number;
    get torqueFactor(): number;
    get breakFactor(): number;
    static new(): VoxelMemberStress;
}
export type VoxelMemberStress = VoxelMemberStressInstance;
export declare function VoxelMemberStress(): VoxelMemberStress;
export declare function SpawnEmitterAtLocation(scene: SceneInstance, template: ApiResources.CascadeParticleSystemResource, location: ApiMath.Vector3Instance, rotation: ApiMath.QuaternionInstance, scale: ApiMath.Vector3Instance, ...options: [autoDestroy?: boolean, poolMethod?: number, autoActivate?: boolean]): Option<CascadeParticleSystemInstance>;
export declare function SpawnEmitterAttached(template: ApiResources.CascadeParticleSystemResource, parent: NodeInstance, location: ApiMath.Vector3Instance, rotation: ApiMath.QuaternionInstance, scale: ApiMath.Vector3Instance, ...options: [autoDestroy?: boolean, poolMethod?: number, autoActivate?: boolean]): Option<CascadeParticleSystemInstance>;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class InstanceShaderValue {
    private constructor();
    static number(value: number): InstanceShaderValue;
    static boolean(value: boolean): InstanceShaderValue;
    static Vector2(value: ApiMath.Vector2Instance): InstanceShaderValue;
    static Vector3(value: ApiMath.Vector3Instance): InstanceShaderValue;
    static Vector4(value: ApiMath.Vector4Instance): InstanceShaderValue;
    static Color(value: ApiMath.ColorInstance): InstanceShaderValue;
    static IntVector2(value: ApiMath.IntVector2Instance): InstanceShaderValue;
    static IntVector3(value: ApiMath.IntVector3Instance): InstanceShaderValue;
}
export {};
