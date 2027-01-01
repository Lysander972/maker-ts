import { Option } from 'static-oop-for-aot';
import { type Node, type Scene, type LuaScriptInstance } from './scene.js';
import { type VariantMap, type File, type VectorBuffer, type Deserializer, type Serializer } from './resources.js';
import { CloudValue } from './services.js';
import { type EngineObject } from './pointers.js';
import { type StringHash } from './math.js';
/**
 * Internal event handler class (not directly used in Lua scripting)
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class EventHandler {
    private readonly handle;
    private constructor();
    /** 判断两者是否引用同一引擎对象。 */
    equals(other: EventHandler): boolean;
}
/** 查询当前引擎上下文和事件发送者。 */
export declare class Context {
    private constructor();
    /** 返回引擎注册的类型名称。 */
    GetTypeName(name: string): string;
    /** 读取当前事件的发送者。 */
    GetEventSender(): EngineObject;
    /** 读取当前事件的处理器。 */
    GetEventHandler(): EventHandler;
}
/** 返回当前的引擎上下文。 */
export declare function GetContext(): Context;
/** 返回当前事件的发送对象。 */
export declare function GetEventSender(): EngineObject;
/** 查询当前引擎上下文和事件发送者。 */
export declare const context: Context;
/** 读取正在处理的脚本事件的发送者和处理器。 */
export declare class ScriptEvents {
    private constructor();
    /** 读取当前脚本事件的发送者。 */
    static sender(): Option<EngineObject>;
    /** 读取当前脚本事件的处理器。 */
    static handler(): Option<EventHandler>;
}
/** 接收脚本事件的名称哈希和参数表。 */
type ScriptCallback = (this: void, event: StringHash, data: VariantMap) => void;
/**
 * 附着到节点的脚本对象，支持访问自定义字段和订阅事件。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class ScriptInstance {
    private readonly native;
    private constructor();
    /** The scene node this script is attached to */
    get node(): Node;
    /** The LuaScriptInstance component */
    get instance(): LuaScriptInstance;
    /** Get the scene node this script is attached to */
    GetNode(): Node;
    /** 按名称查找脚本对象的自定义字段，缺失时返回空 Option。 */
    field(key: string): Option<CloudValue>;
    /** 按事件名注册脚本回调，回调接收名称哈希和参数表。可用 sender 限定来源。 */
    SubscribeToEvent(name: string, callback: ScriptCallback, sender?: Node): void;
    /** 取消指定事件的订阅，可按发送者限定范围。 */
    UnsubscribeFromEvent(name: string, sender?: Node): void;
    /**
     * Unsubscribe from all events from a sender
     * @param sender - Event sender
     */
    UnsubscribeFromEvents(sender: Node): void;
    /** Unsubscribe from all events */
    UnsubscribeFromAllEvents(): void;
    /** Unsubscribe from all events except specified ones */
    UnsubscribeFromAllEventsExcept(names: ReadonlyArray<string>): void;
    /** 检查是否已订阅指定事件，可按发送者限定范围。 */
    HasSubscribedToEvent(name: string, sender?: Node): boolean;
}
/**
 * Create a new script object class that inherits from LuaScriptObject
 * Usage:
 *   MyClass = ScriptObject()
 *   function MyClass:Start() ... end
 *   function MyClass:Update(timeStep) ... end
 * @returns A new script object class
 */
export declare function ScriptObject(): ScriptInstance;
/** 在节点上创建脚本对象。创建失败时返回空 Option。 */
export declare function CreateScriptObject(...args: [node: Node, type: string]): Option<ScriptInstance>;
/** 在节点上创建脚本对象。创建失败时返回空 Option。 */
export declare function CreateScriptObject(...args: [node: Node, file: string, type: string]): Option<ScriptInstance>;
/** 查找挂载在节点上的脚本对象，未找到时返回空 Option。 */
export declare function GetScriptObject(node: Node, type?: string): Option<ScriptInstance>;
/**
 * 向脚本对象注册创建、更新、序列化和销毁阶段的回调。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class ScriptLifecycle {
    private constructor();
    /** Called when the script object is created */
    static Start(callback: (this: void) => void): void;
    /** Called when the script object is destroyed */
    static Stop(callback: (this: void) => void): void;
    /** Called before the first Update (only once) */
    static DelayedStart(callback: (this: void) => void): void;
    /** Called every frame during scene update */
    static Update(callback: (this: void, timeStep: number) => void): void;
    /** Called every frame after scene update */
    static PostUpdate(callback: (this: void, timeStep: number) => void): void;
    /** Called at fixed physics update intervals */
    static FixedUpdate(callback: (this: void, timeStep: number) => void): void;
    /** Called after physics update */
    static FixedPostUpdate(callback: (this: void, timeStep: number) => void): void;
    /** Called when loading from file/network */
    static Load(callback: (this: void, source: Deserializer) => void): void;
    /** Called when saving to file/network */
    static Save(callback: (this: void, target: Serializer) => void): void;
    /** Called when receiving network update */
    static ReadNetworkUpdate(callback: (this: void, source: Deserializer) => void): void;
    /** Called when sending network update */
    static WriteNetworkUpdate(callback: (this: void, target: Serializer) => void): void;
    /** Called after attributes are applied */
    static ApplyAttributes(callback: (this: void) => void): void;
    /** Called when the node's transform changes */
    static TransformChanged(callback: (this: void) => void): void;
}
/** 本地场景保存结果，失败时可读取 error。 */
export interface ArchiveSaveResult {
    /** 归档是否已成功写入。 */
    readonly saved: boolean;
    /** 失败时的错误信息。 */
    readonly error: Option<string>;
}
/** 本地场景归档的读取结果，包含场景与附加数据。 */
export interface ArchiveLoadResult {
    /** 所属场景。 */
    readonly scene: Option<Scene>;
    /** 随场景保存的附加数据。 */
    readonly data: CloudValue;
}
/**
 * 在场景与文件或内存缓冲区之间保存和加载归档。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class SceneArchive {
    private constructor();
    /**
     * 将场景归档写入目标，并返回写入结果及可选错误。
     * @returns success、error
     */
    static Save(...args: [scene: Scene, destination: File]): ArchiveSaveResult;
    /**
     * 将场景归档写入目标，并返回写入结果及可选错误。
     * @returns success、error
     */
    static Save(...args: [scene: Scene, destination: VectorBuffer]): ArchiveSaveResult;
    /**
     * 从归档读取场景和附加数据，读取失败时 scene 为空。
     * @returns scene、dataOrError
     */
    static Load(...args: [source: File]): ArchiveLoadResult;
    /**
     * 从归档读取场景和附加数据，读取失败时 scene 为空。
     * @returns scene、dataOrError
     */
    static Load(...args: [source: VectorBuffer]): ArchiveLoadResult;
}
/** 在文件或内存缓冲区中读写场景归档。 */
export declare const sceneArchive: typeof SceneArchive;
export {};
