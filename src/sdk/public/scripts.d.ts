import { Option } from 'static-oop-for-aot';
import { type Node, type Scene, type LuaScriptInstance } from './scene.js';
import { type VariantMap, type File, type VectorBuffer, type Deserializer, type Serializer } from './resources.js';
import { CloudValue } from './services.js';
import { type EngineObject } from './pointers.js';
import { type StringHash } from './math.js';
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class EventHandler {
    private readonly handle;
    private constructor();
    equals(other: EventHandler): boolean;
}
export declare class Context {
    private constructor();
    GetTypeName(name: string): string;
    GetEventSender(): EngineObject;
    GetEventHandler(): EventHandler;
}
export declare function GetContext(): Context;
export declare function GetEventSender(): EngineObject;
export declare const context: Context;
export declare class ScriptEvents {
    private constructor();
    static sender(): Option<EngineObject>;
    static handler(): Option<EventHandler>;
}
type ScriptCallback = (this: void, event: StringHash, data: VariantMap) => void;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class ScriptInstance {
    private readonly native;
    private constructor();
    get node(): Node;
    get instance(): LuaScriptInstance;
    GetNode(): Node;
    field(key: string): Option<CloudValue>;
    SubscribeToEvent(name: string, callback: ScriptCallback, sender?: Node): void;
    UnsubscribeFromEvent(name: string, sender?: Node): void;
    UnsubscribeFromEvents(sender: Node): void;
    UnsubscribeFromAllEvents(): void;
    UnsubscribeFromAllEventsExcept(names: ReadonlyArray<string>): void;
    HasSubscribedToEvent(name: string, sender?: Node): boolean;
}
export declare function ScriptObject(): ScriptInstance;
export declare function CreateScriptObject(...args: [node: Node, type: string]): Option<ScriptInstance>;
export declare function CreateScriptObject(...args: [node: Node, file: string, type: string]): Option<ScriptInstance>;
export declare function GetScriptObject(node: Node, type?: string): Option<ScriptInstance>;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class ScriptLifecycle {
    private constructor();
    static Start(callback: (this: void) => void): void;
    static Stop(callback: (this: void) => void): void;
    static DelayedStart(callback: (this: void) => void): void;
    static Update(callback: (this: void, timeStep: number) => void): void;
    static PostUpdate(callback: (this: void, timeStep: number) => void): void;
    static FixedUpdate(callback: (this: void, timeStep: number) => void): void;
    static FixedPostUpdate(callback: (this: void, timeStep: number) => void): void;
    static Load(callback: (this: void, source: Deserializer) => void): void;
    static Save(callback: (this: void, target: Serializer) => void): void;
    static ReadNetworkUpdate(callback: (this: void, source: Deserializer) => void): void;
    static WriteNetworkUpdate(callback: (this: void, target: Serializer) => void): void;
    static ApplyAttributes(callback: (this: void) => void): void;
    static TransformChanged(callback: (this: void) => void): void;
}
export interface ArchiveSaveResult {
    readonly saved: boolean;
    readonly error: Option<string>;
}
export interface ArchiveLoadResult {
    readonly scene: Option<Scene>;
    readonly data: CloudValue;
}
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class SceneArchive {
    private constructor();
    static Save(...args: [scene: Scene, destination: File]): ArchiveSaveResult;
    static Save(...args: [scene: Scene, destination: VectorBuffer]): ArchiveSaveResult;
    static Load(...args: [source: File]): ArchiveLoadResult;
    static Load(...args: [source: VectorBuffer]): ArchiveLoadResult;
}
export declare const sceneArchive: typeof SceneArchive;
export {};
