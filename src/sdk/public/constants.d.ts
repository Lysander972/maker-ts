/** 用于指定 loop mode2D 的引擎常量。 */
export declare class LoopMode2D {
    private constructor();
    /**
     * LoopMode2D 枚举中的 DEFAULT 取值。
     * @need implementation: impl-sdk-option-boundary
     * @need implementation: impl-sdk-return-contract
     */
    static readonly LM_DEFAULT: number;
    /** LoopMode2D 枚举中的 FORCE LOOPED 取值。 */
    static readonly LM_FORCE_LOOPED: number;
    /** LoopMode2D 枚举中的 FORCE CLAMPED 取值。 */
    static readonly LM_FORCE_CLAMPED: number;
}
/** 动画关键帧中的位置、旋转和缩放通道。 */
export declare class AnimationChannel {
    private constructor();
    /** 动画轨道的 POSITION 通道标记。 */
    static readonly CHANNEL_POSITION: number;
    /** 动画轨道的 ROTATION 通道标记。 */
    static readonly CHANNEL_ROTATION: number;
    /** 动画轨道的 SCALE 通道标记。 */
    static readonly CHANNEL_SCALE: number;
}
/** 用于指定 animation blend mode 的引擎常量。 */
export declare class AnimationBlendMode {
    private constructor();
    /** AnimationBlendMode 枚举中的 LERP 取值。 */
    static readonly ABM_LERP: number;
    /** AnimationBlendMode 枚举中的 ADDITIVE 取值。 */
    static readonly ABM_ADDITIVE: number;
}
/** 用于指定 root motion channel 的引擎常量。 */
export declare class RootMotionChannel {
    private constructor();
    /** RootMotionChannel 枚举中的 MOTION POSITION X 取值。 */
    static readonly ROOT_MOTION_POSITION_X: number;
    /** RootMotionChannel 枚举中的 MOTION POSITION Y 取值。 */
    static readonly ROOT_MOTION_POSITION_Y: number;
    /** RootMotionChannel 枚举中的 MOTION POSITION Z 取值。 */
    static readonly ROOT_MOTION_POSITION_Z: number;
    /** RootMotionChannel 枚举中的 MOTION ROTATION 取值。 */
    static readonly ROOT_MOTION_ROTATION: number;
    /** RootMotionChannel 枚举中的 MOTION DEFAULT CHANNELS 取值。 */
    static readonly ROOT_MOTION_DEFAULT_CHANNELS: number;
    /** RootMotionChannel 枚举中的 MOTION ALL CHANNELS 取值。 */
    static readonly ROOT_MOTION_ALL_CHANNELS: number;
}
/** 用于指定 attribute mode 的引擎常量。 */
export declare class AttributeMode {
    private constructor();
    /** 属性的 EDIT 模式标记。 */
    static readonly AM_EDIT: number;
    /** 属性的 FILE 模式标记。 */
    static readonly AM_FILE: number;
    /** 属性的 NET 模式标记。 */
    static readonly AM_NET: number;
    /** 属性的 DEFAULT 模式标记。 */
    static readonly AM_DEFAULT: number;
    /** 属性的 LATESTDATA 模式标记。 */
    static readonly AM_LATESTDATA: number;
    /** 属性的 NOEDIT 模式标记。 */
    static readonly AM_NOEDIT: number;
    /** 属性的 NODEID 模式标记。 */
    static readonly AM_NODEID: number;
    /** 属性的 COMPONENTID 模式标记。 */
    static readonly AM_COMPONENTID: number;
    /** 属性的 NODEIDVECTOR 模式标记。 */
    static readonly AM_NODEIDVECTOR: number;
    /** 属性的 FILEREADONLY 模式标记。 */
    static readonly AM_FILEREADONLY: number;
}
/** 音频混音总线使用的声音分类名。 */
export declare class SoundType {
    private constructor();
    /** 混音总线 MASTER 的声音分类名。 */
    static readonly SOUND_MASTER: string;
    /** 混音总线 EFFECT 的声音分类名。 */
    static readonly SOUND_EFFECT: string;
    /** 混音总线 AMBIENT 的声音分类名。 */
    static readonly SOUND_AMBIENT: string;
    /** 混音总线 VOICE 的声音分类名。 */
    static readonly SOUND_VOICE: string;
    /** 混音总线 MUSIC 的声音分类名。 */
    static readonly SOUND_MUSIC: string;
}
/** 用于指定 biquad type 的引擎常量。 */
export declare class BiquadType {
    private constructor();
    /** BiquadType 枚举中的 LOWPASS 取值。 */
    static readonly BIQUAD_LOWPASS: number;
    /** BiquadType 枚举中的 HIGHPASS 取值。 */
    static readonly BIQUAD_HIGHPASS: number;
    /** BiquadType 枚举中的 BANDPASS 取值。 */
    static readonly BIQUAD_BANDPASS: number;
}
/** 用于指定 oscillator wave 的引擎常量。 */
export declare class OscillatorWave {
    private constructor();
    /** OscillatorWave 枚举中的 SINE 取值。 */
    static readonly WAVE_SINE: number;
    /** OscillatorWave 枚举中的 SAW 取值。 */
    static readonly WAVE_SAW: number;
    /** OscillatorWave 枚举中的 SQUARE 取值。 */
    static readonly WAVE_SQUARE: number;
    /** OscillatorWave 枚举中的 TRIANGLE 取值。 */
    static readonly WAVE_TRIANGLE: number;
}
/** 用于指定 view override 的引擎常量。 */
export declare class ViewOverride {
    private constructor();
    /** 视口渲染的 NONE 覆盖选项。 */
    static readonly VO_NONE: number;
    /** 视口渲染的 MATERIAL QUALITY 覆盖选项。 */
    static readonly VO_MATERIAL_QUALITY: number;
    /** 视口渲染的 DISABLE SHADOWS 覆盖选项。 */
    static readonly VO_DISABLE_SHADOWS: number;
    /** 视口渲染的 DISABLE OCCLUSION 覆盖选项。 */
    static readonly VO_DISABLE_OCCLUSION: number;
}
/** 用于指定 cascade pool method 的引擎常量。 */
export declare class CascadePoolMethod {
    private constructor();
    /** 不使用对象池（默认）。 */
    static readonly CASCADE_POOL_NONE: number;
    /** 从对象池取用，播放完成后自动归还。 */
    static readonly CASCADE_POOL_AUTO_RELEASE: number;
    /** 从对象池取用，由调用方 ReleaseToPool 归还。 */
    static readonly CASCADE_POOL_MANUAL_RELEASE: number;
}
/** 用于指定 cascade trail width mode 的引擎常量。 */
export declare class CascadeTrailWidthMode {
    private constructor();
    /** 两挂点的中点不动，向两侧缩放。 */
    static readonly CASCADE_TRAIL_WIDTH_FROM_CENTRE: number;
    /** 第一挂点一侧不动。 */
    static readonly CASCADE_TRAIL_WIDTH_FROM_FIRST: number;
    /** 第二挂点一侧不动。 */
    static readonly CASCADE_TRAIL_WIDTH_FROM_SECOND: number;
}
/** 用于指定 character controls 的引擎常量。 */
export declare class CharacterControls {
    private constructor();
    /** 角色控制输入中的 FORWARD 标记。 */
    static readonly CTRL_FORWARD: number;
    /** 角色控制输入中的 BACK 标记。 */
    static readonly CTRL_BACK: number;
    /** 角色控制输入中的 LEFT 标记。 */
    static readonly CTRL_LEFT: number;
    /** 角色控制输入中的 RIGHT 标记。 */
    static readonly CTRL_RIGHT: number;
    /** 角色控制输入中的 JUMP 标记。 */
    static readonly CTRL_JUMP: number;
    /** 角色控制输入中的 RUN 标记。 */
    static readonly CTRL_RUN: number;
    /** Walk speed constant for CharacterComponent. */
    static readonly WALK_SPEED: number;
    /** Run speed constant for CharacterComponent. */
    static readonly RUN_SPEED: number;
    /** Walk force constant for CharacterComponent. */
    static readonly WALK_FORCE: number;
    /** Move force constant for CharacterComponent. */
    static readonly MOVE_FORCE: number;
    /** Inair move force constant for CharacterComponent. */
    static readonly INAIR_MOVE_FORCE: number;
    /** Brake force constant for CharacterComponent. */
    static readonly BRAKE_FORCE: number;
    /** Jump force constant for CharacterComponent. */
    static readonly JUMP_FORCE: number;
    /** Yaw sensitivity constant for CharacterComponent. */
    static readonly YAW_SENSITIVITY: number;
    /** Inair threshold time constant for CharacterComponent. */
    static readonly INAIR_THRESHOLD_TIME: number;
}
/** 用于指定 collision layer 的引擎常量。 */
export declare class CollisionLayer {
    private constructor();
    /** 碰撞层 None 的位标记。 */
    static readonly CollisionLayerNone: number;
    /** 碰撞层 Static 的位标记。 */
    static readonly CollisionLayerStatic: number;
    /** 碰撞层 Unused 的位标记。 */
    static readonly CollisionLayerUnused: number;
    /** 碰撞层 Character 的位标记。 */
    static readonly CollisionLayerCharacter: number;
    /** 碰撞层 Projectile 的位标记。 */
    static readonly CollisionLayerProjectile: number;
    /** 碰撞层 Platform 的位标记。 */
    static readonly CollisionLayerPlatform: number;
    /** 碰撞层 Trigger 的位标记。 */
    static readonly CollisionLayerTrigger: number;
    /** 碰撞层 Ragdoll 的位标记。 */
    static readonly CollisionLayerRagdoll: number;
    /** 碰撞层 Kinematic 的位标记。 */
    static readonly CollisionLayerKinematic: number;
    /** 碰撞层 All 的位标记。 */
    static readonly CollisionLayerAll: number;
    /** 用于筛选 Static 碰撞对象的位掩码。 */
    static readonly CollisionMaskStatic: number;
    /** 用于筛选 Character 碰撞对象的位掩码。 */
    static readonly CollisionMaskCharacter: number;
    /** 用于筛选 Kinematic 碰撞对象的位掩码。 */
    static readonly CollisionMaskKinematic: number;
    /** 用于筛选 Projectile 碰撞对象的位掩码。 */
    static readonly CollisionMaskProjectile: number;
    /** 用于筛选 Platform 碰撞对象的位掩码。 */
    static readonly CollisionMaskPlatform: number;
    /** 用于筛选 Trigger 碰撞对象的位掩码。 */
    static readonly CollisionMaskTrigger: number;
    /** 用于筛选 Ragdoll 碰撞对象的位掩码。 */
    static readonly CollisionMaskRagdoll: number;
    /** 用于筛选 Camera 碰撞对象的位掩码。 */
    static readonly CollisionMaskCamera: number;
}
/** 用于指定 shape type 的引擎常量。 */
export declare class ShapeType {
    private constructor();
    /** ShapeType 枚举中的 BOX 取值。 */
    static readonly SHAPE_BOX: number;
    /** ShapeType 枚举中的 SPHERE 取值。 */
    static readonly SHAPE_SPHERE: number;
    /** ShapeType 枚举中的 STATICPLANE 取值。 */
    static readonly SHAPE_STATICPLANE: number;
    /** ShapeType 枚举中的 CYLINDER 取值。 */
    static readonly SHAPE_CYLINDER: number;
    /** ShapeType 枚举中的 CAPSULE 取值。 */
    static readonly SHAPE_CAPSULE: number;
    /** ShapeType 枚举中的 CONE 取值。 */
    static readonly SHAPE_CONE: number;
    /** ShapeType 枚举中的 TRIANGLEMESH 取值。 */
    static readonly SHAPE_TRIANGLEMESH: number;
    /** ShapeType 枚举中的 CONVEXHULL 取值。 */
    static readonly SHAPE_CONVEXHULL: number;
    /** ShapeType 枚举中的 TERRAIN 取值。 */
    static readonly SHAPE_TERRAIN: number;
}
/** 用于指定 color LUT format 的引擎常量。 */
export declare class ColorLUTFormat {
    private constructor();
    /** ColorLUTFormat 枚举中的 TEXTURE3D 取值。 */
    static readonly COLORLUT_TEXTURE3D: number;
    /** ColorLUTFormat 枚举中的 TEXTURE2DSTRIP 取值。 */
    static readonly COLORLUT_TEXTURE2DSTRIP: number;
}
/** 用于指定 auto remove mode 的引擎常量。 */
export declare class AutoRemoveMode {
    private constructor();
    /** AutoRemoveMode 枚举中的 DISABLED 取值。 */
    static readonly REMOVE_DISABLED: number;
    /** AutoRemoveMode 枚举中的 COMPONENT 取值。 */
    static readonly REMOVE_COMPONENT: number;
    /** AutoRemoveMode 枚举中的 NODE 取值。 */
    static readonly REMOVE_NODE: number;
}
/** 用于指定 scene sync mode 的引擎常量。 */
export declare class SceneSyncMode {
    private constructor();
    /** SceneSyncMode 枚举中的 SYNC DEFAULT 取值。 */
    static readonly SCENE_SYNC_DEFAULT: number;
    /** SceneSyncMode 枚举中的 SYNC SERVER REPLICATED 取值。 */
    static readonly SCENE_SYNC_SERVER_REPLICATED: number;
}
/** 用于指定 constraint type 的引擎常量。 */
export declare class ConstraintType {
    private constructor();
    /** ConstraintType 枚举中的 POINT 取值。 */
    static readonly CONSTRAINT_POINT: number;
    /** ConstraintType 枚举中的 HINGE 取值。 */
    static readonly CONSTRAINT_HINGE: number;
    /** ConstraintType 枚举中的 SLIDER 取值。 */
    static readonly CONSTRAINT_SLIDER: number;
    /** ConstraintType 枚举中的 CONETWIST 取值。 */
    static readonly CONSTRAINT_CONETWIST: number;
}
/** 用于指定 crowd agent requested target 的引擎常量。 */
export declare class CrowdAgentRequestedTarget {
    private constructor();
    /** CrowdAgentRequestedTarget 枚举中的 REQUESTEDTARGET NONE 取值。 */
    static readonly CA_REQUESTEDTARGET_NONE: number;
    /** CrowdAgentRequestedTarget 枚举中的 REQUESTEDTARGET POSITION 取值。 */
    static readonly CA_REQUESTEDTARGET_POSITION: number;
    /** CrowdAgentRequestedTarget 枚举中的 REQUESTEDTARGET VELOCITY 取值。 */
    static readonly CA_REQUESTEDTARGET_VELOCITY: number;
}
/** 用于指定 crowd agent target state 的引擎常量。 */
export declare class CrowdAgentTargetState {
    private constructor();
    /** CrowdAgentTargetState 枚举中的 TARGET NONE 取值。 */
    static readonly CA_TARGET_NONE: number;
    /** CrowdAgentTargetState 枚举中的 TARGET FAILED 取值。 */
    static readonly CA_TARGET_FAILED: number;
    /** CrowdAgentTargetState 枚举中的 TARGET VALID 取值。 */
    static readonly CA_TARGET_VALID: number;
    /** CrowdAgentTargetState 枚举中的 TARGET REQUESTING 取值。 */
    static readonly CA_TARGET_REQUESTING: number;
    /** CrowdAgentTargetState 枚举中的 TARGET WAITINGFORQUEUE 取值。 */
    static readonly CA_TARGET_WAITINGFORQUEUE: number;
    /** CrowdAgentTargetState 枚举中的 TARGET WAITINGFORPATH 取值。 */
    static readonly CA_TARGET_WAITINGFORPATH: number;
    /** CrowdAgentTargetState 枚举中的 TARGET VELOCITY 取值。 */
    static readonly CA_TARGET_VELOCITY: number;
}
/** 用于指定 crowd agent state 的引擎常量。 */
export declare class CrowdAgentState {
    private constructor();
    /** CrowdAgentState 枚举中的 STATE INVALID 取值。 */
    static readonly CA_STATE_INVALID: number;
    /** CrowdAgentState 枚举中的 STATE WALKING 取值。 */
    static readonly CA_STATE_WALKING: number;
    /** CrowdAgentState 枚举中的 STATE OFFMESH 取值。 */
    static readonly CA_STATE_OFFMESH: number;
}
/** 用于指定 navigation quality 的引擎常量。 */
export declare class NavigationQuality {
    private constructor();
    /** NavigationQuality 枚举中的 LOW 取值。 */
    static readonly NAVIGATIONQUALITY_LOW: number;
    /** NavigationQuality 枚举中的 MEDIUM 取值。 */
    static readonly NAVIGATIONQUALITY_MEDIUM: number;
    /** NavigationQuality 枚举中的 HIGH 取值。 */
    static readonly NAVIGATIONQUALITY_HIGH: number;
}
/** 用于指定 navigation pushiness 的引擎常量。 */
export declare class NavigationPushiness {
    private constructor();
    /** NavigationPushiness 枚举中的 LOW 取值。 */
    static readonly NAVIGATIONPUSHINESS_LOW: number;
    /** NavigationPushiness 枚举中的 MEDIUM 取值。 */
    static readonly NAVIGATIONPUSHINESS_MEDIUM: number;
    /** NavigationPushiness 枚举中的 HIGH 取值。 */
    static readonly NAVIGATIONPUSHINESS_HIGH: number;
    /** NavigationPushiness 枚举中的 NONE 取值。 */
    static readonly NAVIGATIONPUSHINESS_NONE: number;
}
/** 用于指定 cursor shape 的引擎常量。 */
export declare class CursorShape {
    private constructor();
    /** CursorShape 枚举中的 NORMAL 取值。 */
    static readonly CS_NORMAL: number;
    /** CursorShape 枚举中的 IBEAM 取值。 */
    static readonly CS_IBEAM: number;
    /** CursorShape 枚举中的 CROSS 取值。 */
    static readonly CS_CROSS: number;
    /** CursorShape 枚举中的 RESIZEVERTICAL 取值。 */
    static readonly CS_RESIZEVERTICAL: number;
    /** CursorShape 枚举中的 RESIZEDIAGONAL TOPRIGHT 取值。 */
    static readonly CS_RESIZEDIAGONAL_TOPRIGHT: number;
    /** CursorShape 枚举中的 RESIZEHORIZONTAL 取值。 */
    static readonly CS_RESIZEHORIZONTAL: number;
    /** CursorShape 枚举中的 RESIZEDIAGONAL TOPLEFT 取值。 */
    static readonly CS_RESIZEDIAGONAL_TOPLEFT: number;
    /** CursorShape 枚举中的 RESIZE ALL 取值。 */
    static readonly CS_RESIZE_ALL: number;
    /** CursorShape 枚举中的 ACCEPTDROP 取值。 */
    static readonly CS_ACCEPTDROP: number;
    /** CursorShape 枚举中的 REJECTDROP 取值。 */
    static readonly CS_REJECTDROP: number;
    /** CursorShape 枚举中的 BUSY 取值。 */
    static readonly CS_BUSY: number;
    /** CursorShape 枚举中的 BUSY ARROW 取值。 */
    static readonly CS_BUSY_ARROW: number;
    /** CursorShape 枚举中的 MAX SHAPES 取值。 */
    static readonly CS_MAX_SHAPES: number;
}
/** 用于指定 DBAPI 的引擎常量。 */
export declare class DBAPI {
    private constructor();
    /** DBAPI 枚举中的 SQLITE 取值。 */
    static readonly DBAPI_SQLITE: number;
    /** DBAPI 枚举中的 ODBC 取值。 */
    static readonly DBAPI_ODBC: number;
}
/** 用于指定 debug hud mode 的引擎常量。 */
export declare class DebugHudMode {
    private constructor();
    /** 调试面板的 SHOW NONE 显示选项。 */
    static readonly DEBUGHUD_SHOW_NONE: number;
    /** 调试面板的 SHOW STATS 显示选项。 */
    static readonly DEBUGHUD_SHOW_STATS: number;
    /** 调试面板的 SHOW MODE 显示选项。 */
    static readonly DEBUGHUD_SHOW_MODE: number;
    /** 调试面板的 SHOW PROFILER 显示选项。 */
    static readonly DEBUGHUD_SHOW_PROFILER: number;
    /** 调试面板的 SHOW MEMORY 显示选项。 */
    static readonly DEBUGHUD_SHOW_MEMORY: number;
    /** 调试面板的 SHOW EVENTPROFILER 显示选项。 */
    static readonly DEBUGHUD_SHOW_EVENTPROFILER: number;
    /** 调试面板的 SHOW ALL 显示选项。 */
    static readonly DEBUGHUD_SHOW_ALL: number;
}
/** 用于指定 DOF quality 的引擎常量。 */
export declare class DOFQuality {
    private constructor();
    /** DOFQuality 枚举中的 QUALITY LOW 取值。 */
    static readonly DOF_QUALITY_LOW: number;
    /** DOFQuality 枚举中的 QUALITY MEDIUM 取值。 */
    static readonly DOF_QUALITY_MEDIUM: number;
    /** DOFQuality 枚举中的 QUALITY HIGH 取值。 */
    static readonly DOF_QUALITY_HIGH: number;
}
/** 用于指定 download task state 的引擎常量。 */
export declare class DownloadTaskState {
    private constructor();
    /** DownloadTaskState 枚举中的 PENDING 取值。 */
    static readonly DOWNLOAD_PENDING: number;
    /** DownloadTaskState 枚举中的 DOWNLOADING 取值。 */
    static readonly DOWNLOAD_DOWNLOADING: number;
    /** DownloadTaskState 枚举中的 COMPLETED 取值。 */
    static readonly DOWNLOAD_COMPLETED: number;
    /** DownloadTaskState 枚举中的 FAILED 取值。 */
    static readonly DOWNLOAD_FAILED: number;
    /** DownloadTaskState 枚举中的 CANCELLED 取值。 */
    static readonly DOWNLOAD_CANCELLED: number;
}
/** 用于指定 download priority 的引擎常量。 */
export declare class DownloadPriority {
    private constructor();
    /** DownloadPriority 枚举中的 PRIORITY LOW 取值。 */
    static readonly DOWNLOAD_PRIORITY_LOW: number;
    /** DownloadPriority 枚举中的 PRIORITY NORMAL 取值。 */
    static readonly DOWNLOAD_PRIORITY_NORMAL: number;
    /** DownloadPriority 枚举中的 PRIORITY HIGH 取值。 */
    static readonly DOWNLOAD_PRIORITY_HIGH: number;
    /** DownloadPriority 枚举中的 PRIORITY CRITICAL 取值。 */
    static readonly DOWNLOAD_PRIORITY_CRITICAL: number;
}
/** 用于指定 drawable flags 的引擎常量。 */
export declare class DrawableFlags {
    private constructor();
    /** 筛选 GEOMETRY 类可绘制对象的位掩码。 */
    static readonly DRAWABLE_GEOMETRY: number;
    /** 筛选 STATICMESH 类可绘制对象的位掩码。 */
    static readonly DRAWABLE_STATICMESH: number;
    /** 筛选 SKELETONMESH 类可绘制对象的位掩码。 */
    static readonly DRAWABLE_SKELETONMESH: number;
    /** 筛选 TERRAIN 类可绘制对象的位掩码。 */
    static readonly DRAWABLE_TERRAIN: number;
    /** 筛选 PARTICLE 类可绘制对象的位掩码。 */
    static readonly DRAWABLE_PARTICLE: number;
    /** 筛选 LIGHT 类可绘制对象的位掩码。 */
    static readonly DRAWABLE_LIGHT: number;
    /** 筛选 ZONE 类可绘制对象的位掩码。 */
    static readonly DRAWABLE_ZONE: number;
    /** 筛选 GEOMETRY2D 类可绘制对象的位掩码。 */
    static readonly DRAWABLE_GEOMETRY2D: number;
    /** 筛选 ANY 类可绘制对象的位掩码。 */
    static readonly DRAWABLE_ANY: number;
    /** Default viewmask. */
    static readonly DEFAULT_VIEWMASK: number;
    /** Default lightmask. */
    static readonly DEFAULT_LIGHTMASK: number;
    /** Default shadowmask. */
    static readonly DEFAULT_SHADOWMASK: number;
    /** Default zonemask. */
    static readonly DEFAULT_ZONEMASK: number;
    /** Maximum vertex lights. */
    static readonly MAX_VERTEX_LIGHTS: number;
    /** Animation lod basescale constant for Drawable. */
    static readonly ANIMATION_LOD_BASESCALE: number;
}
/** 用于指定 drawable2D size 的引擎常量。 */
export declare class Drawable2DSize {
    private constructor();
    /** Pixel size constant for Drawable2D. */
    static readonly PIXEL_SIZE: number;
}
/** 用于指定 file mode 的引擎常量。 */
export declare class FileMode {
    private constructor();
    /** FileMode 枚举中的 READ 取值。 */
    static readonly FILE_READ: number;
    /** FileMode 枚举中的 WRITE 取值。 */
    static readonly FILE_WRITE: number;
    /** FileMode 枚举中的 READWRITE 取值。 */
    static readonly FILE_READWRITE: number;
}
/** 用于指定 scan flags 的引擎常量。 */
export declare class ScanFlags {
    private constructor();
    /** 扫描目录时的 FILES 选项。 */
    static readonly SCAN_FILES: number;
    /** 扫描目录时的 DIRS 选项。 */
    static readonly SCAN_DIRS: number;
    /** 扫描目录时的 HIDDEN 选项。 */
    static readonly SCAN_HIDDEN: number;
}
/** 用于指定 float curve interpolation 的引擎常量。 */
export declare class FloatCurveInterpolation {
    private constructor();
    /** Serialized as "Constant". */
    static readonly FLOAT_CURVE_CONSTANT: number;
    /** Serialized as "Linear". */
    static readonly FLOAT_CURVE_LINEAR: number;
    /** Serialized as "Cubic". */
    static readonly FLOAT_CURVE_CUBIC: number;
}
/** 用于指定 float curve tangent mode 的引擎常量。 */
export declare class FloatCurveTangentMode {
    private constructor();
    /** Serialized as "Auto". */
    static readonly FLOAT_CURVE_TANGENT_AUTO: number;
    /** Serialized as "User". */
    static readonly FLOAT_CURVE_TANGENT_USER: number;
    /** Serialized as "Break". */
    static readonly FLOAT_CURVE_TANGENT_BREAK: number;
}
/** 用于指定 float curve tangent weight mode 的引擎常量。 */
export declare class FloatCurveTangentWeightMode {
    private constructor();
    /** Serialized as "None". */
    static readonly FLOAT_CURVE_WEIGHT_NONE: number;
    /** Serialized as "Arrive". */
    static readonly FLOAT_CURVE_WEIGHT_ARRIVE: number;
    /** Serialized as "Leave". */
    static readonly FLOAT_CURVE_WEIGHT_LEAVE: number;
    /** Serialized as "Both". */
    static readonly FLOAT_CURVE_WEIGHT_BOTH: number;
}
/** 用于指定 float curve extrapolation 的引擎常量。 */
export declare class FloatCurveExtrapolation {
    private constructor();
    /** Serialized as "Constant". */
    static readonly FLOAT_CURVE_EXTRAPOLATE_CONSTANT: number;
    /** Serialized as "Linear". */
    static readonly FLOAT_CURVE_EXTRAPOLATE_LINEAR: number;
    /** Serialized as "Cycle". */
    static readonly FLOAT_CURVE_EXTRAPOLATE_CYCLE: number;
    /** Serialized as "CycleWithOffset". */
    static readonly FLOAT_CURVE_EXTRAPOLATE_CYCLE_OFFSET: number;
    /** Serialized as "Oscillate". */
    static readonly FLOAT_CURVE_EXTRAPOLATE_OSCILLATE: number;
}
/** 用于指定 font type 的引擎常量。 */
export declare class FontType {
    private constructor();
    /** FontType 枚举中的 NONE 取值。 */
    static readonly FONT_NONE: number;
    /** FontType 枚举中的 FREETYPE 取值。 */
    static readonly FONT_FREETYPE: number;
    /** FontType 枚举中的 BITMAP 取值。 */
    static readonly FONT_BITMAP: number;
    /** Maximum font types. */
    static readonly MAX_FONT_TYPES: number;
}
/** 用于指定 frustum plane 的引擎常量。 */
export declare class FrustumPlane {
    private constructor();
    /** FrustumPlane 枚举中的 NEAR 取值。 */
    static readonly PLANE_NEAR: number;
    /** FrustumPlane 枚举中的 LEFT 取值。 */
    static readonly PLANE_LEFT: number;
    /** FrustumPlane 枚举中的 RIGHT 取值。 */
    static readonly PLANE_RIGHT: number;
    /** FrustumPlane 枚举中的 UP 取值。 */
    static readonly PLANE_UP: number;
    /** FrustumPlane 枚举中的 DOWN 取值。 */
    static readonly PLANE_DOWN: number;
    /** FrustumPlane 枚举中的 FAR 取值。 */
    static readonly PLANE_FAR: number;
}
/** 用于指定 frustum size 的引擎常量。 */
export declare class FrustumSize {
    private constructor();
    /** Num frustum planes constant for Frustum. */
    static readonly NUM_FRUSTUM_PLANES: number;
    /** Num frustum vertices constant for Frustum. */
    static readonly NUM_FRUSTUM_VERTICES: number;
}
/** 用于指定 primitive type 的引擎常量。 */
export declare class PrimitiveType {
    private constructor();
    /** PrimitiveType 枚举中的 LIST 取值。 */
    static readonly TRIANGLE_LIST: number;
    /** PrimitiveType 枚举中的 LIST 取值。 */
    static readonly LINE_LIST: number;
    /** PrimitiveType 枚举中的 LIST 取值。 */
    static readonly POINT_LIST: number;
    /** PrimitiveType 枚举中的 STRIP 取值。 */
    static readonly TRIANGLE_STRIP: number;
    /** PrimitiveType 枚举中的 STRIP 取值。 */
    static readonly LINE_STRIP: number;
    /** PrimitiveType 枚举中的 FAN 取值。 */
    static readonly TRIANGLE_FAN: number;
}
/** 用于指定 geometry type 的引擎常量。 */
export declare class GeometryType {
    private constructor();
    /** GeometryType 枚举中的 STATIC 取值。 */
    static readonly GEOM_STATIC: number;
    /** GeometryType 枚举中的 SKINNED 取值。 */
    static readonly GEOM_SKINNED: number;
    /** GeometryType 枚举中的 INSTANCED 取值。 */
    static readonly GEOM_INSTANCED: number;
    /** GeometryType 枚举中的 BILLBOARD 取值。 */
    static readonly GEOM_BILLBOARD: number;
    /** GeometryType 枚举中的 STATIC NOINSTANCING 取值。 */
    static readonly GEOM_STATIC_NOINSTANCING: number;
    /** Maximum geometrytypes. */
    static readonly MAX_GEOMETRYTYPES: number;
}
/** 用于指定 blend mode 的引擎常量。 */
export declare class BlendMode {
    private constructor();
    /** BlendMode 枚举中的 REPLACE 取值。 */
    static readonly BLEND_REPLACE: number;
    /** BlendMode 枚举中的 ADD 取值。 */
    static readonly BLEND_ADD: number;
    /** BlendMode 枚举中的 MULTIPLY 取值。 */
    static readonly BLEND_MULTIPLY: number;
    /** BlendMode 枚举中的 ALPHA 取值。 */
    static readonly BLEND_ALPHA: number;
    /** BlendMode 枚举中的 ADDALPHA 取值。 */
    static readonly BLEND_ADDALPHA: number;
    /** BlendMode 枚举中的 PREMULALPHA 取值。 */
    static readonly BLEND_PREMULALPHA: number;
    /** BlendMode 枚举中的 INVDESTALPHA 取值。 */
    static readonly BLEND_INVDESTALPHA: number;
    /** BlendMode 枚举中的 SUBTRACT 取值。 */
    static readonly BLEND_SUBTRACT: number;
    /** BlendMode 枚举中的 SUBTRACTALPHA 取值。 */
    static readonly BLEND_SUBTRACTALPHA: number;
    /** Maximum blendmodes. */
    static readonly MAX_BLENDMODES: number;
}
/** 用于指定 compare mode 的引擎常量。 */
export declare class CompareMode {
    private constructor();
    /** CompareMode 枚举中的 ALWAYS 取值。 */
    static readonly CMP_ALWAYS: number;
    /** CompareMode 枚举中的 EQUAL 取值。 */
    static readonly CMP_EQUAL: number;
    /** CompareMode 枚举中的 NOTEQUAL 取值。 */
    static readonly CMP_NOTEQUAL: number;
    /** CompareMode 枚举中的 LESS 取值。 */
    static readonly CMP_LESS: number;
    /** CompareMode 枚举中的 LESSEQUAL 取值。 */
    static readonly CMP_LESSEQUAL: number;
    /** CompareMode 枚举中的 GREATER 取值。 */
    static readonly CMP_GREATER: number;
    /** CompareMode 枚举中的 GREATEREQUAL 取值。 */
    static readonly CMP_GREATEREQUAL: number;
    /** Maximum comparemodes. */
    static readonly MAX_COMPAREMODES: number;
}
/** 用于指定 cull mode 的引擎常量。 */
export declare class CullMode {
    private constructor();
    /** CullMode 枚举中的 NONE 取值。 */
    static readonly CULL_NONE: number;
    /** CullMode 枚举中的 CCW 取值。 */
    static readonly CULL_CCW: number;
    /** CullMode 枚举中的 CW 取值。 */
    static readonly CULL_CW: number;
    /** Maximum cullmodes. */
    static readonly MAX_CULLMODES: number;
}
/** 用于指定 fill mode 的引擎常量。 */
export declare class FillMode {
    private constructor();
    /** FillMode 枚举中的 SOLID 取值。 */
    static readonly FILL_SOLID: number;
    /** FillMode 枚举中的 WIREFRAME 取值。 */
    static readonly FILL_WIREFRAME: number;
    /** FillMode 枚举中的 POINT 取值。 */
    static readonly FILL_POINT: number;
}
/** 用于指定 stencil op 的引擎常量。 */
export declare class StencilOp {
    private constructor();
    /** StencilOp 枚举中的 KEEP 取值。 */
    static readonly OP_KEEP: number;
    /** StencilOp 枚举中的 ZERO 取值。 */
    static readonly OP_ZERO: number;
    /** StencilOp 枚举中的 REF 取值。 */
    static readonly OP_REF: number;
    /** StencilOp 枚举中的 INCR 取值。 */
    static readonly OP_INCR: number;
    /** StencilOp 枚举中的 DECR 取值。 */
    static readonly OP_DECR: number;
}
/** 用于指定 lock state 的引擎常量。 */
export declare class LockState {
    private constructor();
    /** LockState 枚举中的 NONE 取值。 */
    static readonly LOCK_NONE: number;
    /** LockState 枚举中的 HARDWARE 取值。 */
    static readonly LOCK_HARDWARE: number;
    /** LockState 枚举中的 SHADOW 取值。 */
    static readonly LOCK_SHADOW: number;
    /** LockState 枚举中的 SCRATCH 取值。 */
    static readonly LOCK_SCRATCH: number;
}
/** 用于指定 legacy vertex element 的引擎常量。 */
export declare class LegacyVertexElement {
    private constructor();
    /** LegacyVertexElement 枚举中的 POSITION 取值。 */
    static readonly ELEMENT_POSITION: number;
    /** LegacyVertexElement 枚举中的 NORMAL 取值。 */
    static readonly ELEMENT_NORMAL: number;
    /** LegacyVertexElement 枚举中的 COLOR 取值。 */
    static readonly ELEMENT_COLOR: number;
    /** LegacyVertexElement 枚举中的 TEXCOORD1 取值。 */
    static readonly ELEMENT_TEXCOORD1: number;
    /** LegacyVertexElement 枚举中的 TEXCOORD2 取值。 */
    static readonly ELEMENT_TEXCOORD2: number;
    /** LegacyVertexElement 枚举中的 CUBETEXCOORD1 取值。 */
    static readonly ELEMENT_CUBETEXCOORD1: number;
    /** LegacyVertexElement 枚举中的 CUBETEXCOORD2 取值。 */
    static readonly ELEMENT_CUBETEXCOORD2: number;
    /** LegacyVertexElement 枚举中的 TANGENT 取值。 */
    static readonly ELEMENT_TANGENT: number;
    /** LegacyVertexElement 枚举中的 BLENDWEIGHTS 取值。 */
    static readonly ELEMENT_BLENDWEIGHTS: number;
    /** LegacyVertexElement 枚举中的 BLENDINDICES 取值。 */
    static readonly ELEMENT_BLENDINDICES: number;
    /** LegacyVertexElement 枚举中的 INSTANCEMATRIX1 取值。 */
    static readonly ELEMENT_INSTANCEMATRIX1: number;
    /** LegacyVertexElement 枚举中的 INSTANCEMATRIX2 取值。 */
    static readonly ELEMENT_INSTANCEMATRIX2: number;
    /** LegacyVertexElement 枚举中的 INSTANCEMATRIX3 取值。 */
    static readonly ELEMENT_INSTANCEMATRIX3: number;
    /** LegacyVertexElement 枚举中的 OBJECTINDEX 取值。 */
    static readonly ELEMENT_OBJECTINDEX: number;
    /** Maximum legacy vertex elements. */
    static readonly MAX_LEGACY_VERTEX_ELEMENTS: number;
}
/** 用于指定 vertex element type 的引擎常量。 */
export declare class VertexElementType {
    private constructor();
    /** VertexElementType 枚举中的 INT 取值。 */
    static readonly TYPE_INT: number;
    /** VertexElementType 枚举中的 FLOAT 取值。 */
    static readonly TYPE_FLOAT: number;
    /** VertexElementType 枚举中的 VECTOR2 取值。 */
    static readonly TYPE_VECTOR2: number;
    /** VertexElementType 枚举中的 VECTOR3 取值。 */
    static readonly TYPE_VECTOR3: number;
    /** VertexElementType 枚举中的 VECTOR4 取值。 */
    static readonly TYPE_VECTOR4: number;
    /** VertexElementType 枚举中的 UBYTE4 取值。 */
    static readonly TYPE_UBYTE4: number;
    /** VertexElementType 枚举中的 UBYTE4 NORM 取值。 */
    static readonly TYPE_UBYTE4_NORM: number;
    /** Maximum vertex element types. */
    static readonly MAX_VERTEX_ELEMENT_TYPES: number;
}
/** 用于指定 vertex element semantic 的引擎常量。 */
export declare class VertexElementSemantic {
    private constructor();
    /** VertexElementSemantic 枚举中的 POSITION 取值。 */
    static readonly SEM_POSITION: number;
    /** VertexElementSemantic 枚举中的 NORMAL 取值。 */
    static readonly SEM_NORMAL: number;
    /** VertexElementSemantic 枚举中的 BINORMAL 取值。 */
    static readonly SEM_BINORMAL: number;
    /** VertexElementSemantic 枚举中的 TANGENT 取值。 */
    static readonly SEM_TANGENT: number;
    /** VertexElementSemantic 枚举中的 TEXCOORD 取值。 */
    static readonly SEM_TEXCOORD: number;
    /** VertexElementSemantic 枚举中的 COLOR 取值。 */
    static readonly SEM_COLOR: number;
    /** VertexElementSemantic 枚举中的 BLENDWEIGHTS 取值。 */
    static readonly SEM_BLENDWEIGHTS: number;
    /** VertexElementSemantic 枚举中的 BLENDINDICES 取值。 */
    static readonly SEM_BLENDINDICES: number;
    /** VertexElementSemantic 枚举中的 OBJECTINDEX 取值。 */
    static readonly SEM_OBJECTINDEX: number;
    /** Maximum vertex element semantics. */
    static readonly MAX_VERTEX_ELEMENT_SEMANTICS: number;
}
/** 用于指定 texture filter mode 的引擎常量。 */
export declare class TextureFilterMode {
    private constructor();
    /** TextureFilterMode 枚举中的 NEAREST 取值。 */
    static readonly FILTER_NEAREST: number;
    /** TextureFilterMode 枚举中的 BILINEAR 取值。 */
    static readonly FILTER_BILINEAR: number;
    /** TextureFilterMode 枚举中的 TRILINEAR 取值。 */
    static readonly FILTER_TRILINEAR: number;
    /** TextureFilterMode 枚举中的 ANISOTROPIC 取值。 */
    static readonly FILTER_ANISOTROPIC: number;
    /** TextureFilterMode 枚举中的 NEAREST ANISOTROPIC 取值。 */
    static readonly FILTER_NEAREST_ANISOTROPIC: number;
    /** TextureFilterMode 枚举中的 DEFAULT 取值。 */
    static readonly FILTER_DEFAULT: number;
    /** Maximum filtermodes. */
    static readonly MAX_FILTERMODES: number;
}
/** 用于指定 texture address mode 的引擎常量。 */
export declare class TextureAddressMode {
    private constructor();
    /** TextureAddressMode 枚举中的 WRAP 取值。 */
    static readonly ADDRESS_WRAP: number;
    /** TextureAddressMode 枚举中的 MIRROR 取值。 */
    static readonly ADDRESS_MIRROR: number;
    /** TextureAddressMode 枚举中的 CLAMP 取值。 */
    static readonly ADDRESS_CLAMP: number;
    /** TextureAddressMode 枚举中的 BORDER 取值。 */
    static readonly ADDRESS_BORDER: number;
    /** Maximum addressmodes. */
    static readonly MAX_ADDRESSMODES: number;
}
/** 用于指定 texture coordinate 的引擎常量。 */
export declare class TextureCoordinate {
    private constructor();
    /** TextureCoordinate 枚举中的 U 取值。 */
    static readonly COORD_U: number;
    /** TextureCoordinate 枚举中的 V 取值。 */
    static readonly COORD_V: number;
    /** TextureCoordinate 枚举中的 W 取值。 */
    static readonly COORD_W: number;
    /** Maximum coords. */
    static readonly MAX_COORDS: number;
}
/** 用于指定 texture usage 的引擎常量。 */
export declare class TextureUsage {
    private constructor();
    /** TextureUsage 枚举中的 STATIC 取值。 */
    static readonly TEXTURE_STATIC: number;
    /** TextureUsage 枚举中的 DYNAMIC 取值。 */
    static readonly TEXTURE_DYNAMIC: number;
    /** TextureUsage 枚举中的 RENDERTARGET 取值。 */
    static readonly TEXTURE_RENDERTARGET: number;
    /** TextureUsage 枚举中的 DEPTHSTENCIL 取值。 */
    static readonly TEXTURE_DEPTHSTENCIL: number;
}
/** 用于指定 cube map face 的引擎常量。 */
export declare class CubeMapFace {
    private constructor();
    /** CubeMapFace 枚举中的 POSITIVE X 取值。 */
    static readonly FACE_POSITIVE_X: number;
    /** CubeMapFace 枚举中的 NEGATIVE X 取值。 */
    static readonly FACE_NEGATIVE_X: number;
    /** CubeMapFace 枚举中的 POSITIVE Y 取值。 */
    static readonly FACE_POSITIVE_Y: number;
    /** CubeMapFace 枚举中的 NEGATIVE Y 取值。 */
    static readonly FACE_NEGATIVE_Y: number;
    /** CubeMapFace 枚举中的 POSITIVE Z 取值。 */
    static readonly FACE_POSITIVE_Z: number;
    /** CubeMapFace 枚举中的 NEGATIVE Z 取值。 */
    static readonly FACE_NEGATIVE_Z: number;
    /** Maximum cubemap faces. */
    static readonly MAX_CUBEMAP_FACES: number;
}
/** 用于指定 render surface update mode 的引擎常量。 */
export declare class RenderSurfaceUpdateMode {
    private constructor();
    /** RenderSurfaceUpdateMode 枚举中的 MANUALUPDATE 取值。 */
    static readonly SURFACE_MANUALUPDATE: number;
    /** RenderSurfaceUpdateMode 枚举中的 UPDATEVISIBLE 取值。 */
    static readonly SURFACE_UPDATEVISIBLE: number;
    /** RenderSurfaceUpdateMode 枚举中的 UPDATEALWAYS 取值。 */
    static readonly SURFACE_UPDATEALWAYS: number;
}
/** 用于指定 shader type 的引擎常量。 */
export declare class ShaderType {
    private constructor();
    /** ShaderType 枚举中的 VS 取值。 */
    static readonly VS: number;
    /** ShaderType 枚举中的 PS 取值。 */
    static readonly PS: number;
}
/** 用于指定 builtin texture 的引擎常量。 */
export declare class BuiltinTexture {
    private constructor();
    /** BuiltinTexture 枚举中的 TEXTURE NONE 取值。 */
    static readonly BUILTIN_TEXTURE_NONE: number;
    /** BuiltinTexture 枚举中的 TEXTURE ENVIRONMENT BRDF 取值。 */
    static readonly BUILTIN_TEXTURE_ENVIRONMENT_BRDF: number;
    /** BuiltinTexture 枚举中的 TEXTURE VOXEL PALETTE REPLICATED 取值。 */
    static readonly BUILTIN_TEXTURE_VOXEL_PALETTE_REPLICATED: number;
    /** BuiltinTexture 枚举中的 TEXTURE VOXEL PALETTE LOCAL 取值。 */
    static readonly BUILTIN_TEXTURE_VOXEL_PALETTE_LOCAL: number;
}
/** 用于指定 texture unit 的引擎常量。 */
export declare class TextureUnit {
    private constructor();
    /** TextureUnit 枚举中的 DIFFUSE 取值。 */
    static readonly TU_DIFFUSE: number;
    /** TextureUnit 枚举中的 ALBEDOBUFFER 取值。 */
    static readonly TU_ALBEDOBUFFER: number;
    /** TextureUnit 枚举中的 NORMAL 取值。 */
    static readonly TU_NORMAL: number;
    /** TextureUnit 枚举中的 NORMALBUFFER 取值。 */
    static readonly TU_NORMALBUFFER: number;
    /** TextureUnit 枚举中的 SPECULAR 取值。 */
    static readonly TU_SPECULAR: number;
    /** TextureUnit 枚举中的 EMISSIVE 取值。 */
    static readonly TU_EMISSIVE: number;
    /** TextureUnit 枚举中的 ENVIRONMENT 取值。 */
    static readonly TU_ENVIRONMENT: number;
}
/** 用于指定 face camera mode 的引擎常量。 */
export declare class FaceCameraMode {
    private constructor();
    /** FaceCameraMode 枚举中的 NONE 取值。 */
    static readonly FC_NONE: number;
    /** FaceCameraMode 枚举中的 ROTATE XYZ 取值。 */
    static readonly FC_ROTATE_XYZ: number;
    /** FaceCameraMode 枚举中的 ROTATE Y 取值。 */
    static readonly FC_ROTATE_Y: number;
    /** FaceCameraMode 枚举中的 LOOKAT XYZ 取值。 */
    static readonly FC_LOOKAT_XYZ: number;
    /** FaceCameraMode 枚举中的 LOOKAT Y 取值。 */
    static readonly FC_LOOKAT_Y: number;
    /** FaceCameraMode 枚举中的 LOOKAT MIXED 取值。 */
    static readonly FC_LOOKAT_MIXED: number;
    /** FaceCameraMode 枚举中的 DIRECTION 取值。 */
    static readonly FC_DIRECTION: number;
}
/** 用于指定 shadow quality 的引擎常量。 */
export declare class ShadowQuality {
    private constructor();
    /** ShadowQuality 枚举中的 SIMPLE 16BIT 取值。 */
    static readonly SHADOWQUALITY_SIMPLE_16BIT: number;
    /** ShadowQuality 枚举中的 SIMPLE 24BIT 取值。 */
    static readonly SHADOWQUALITY_SIMPLE_24BIT: number;
    /** ShadowQuality 枚举中的 PCF 16BIT 取值。 */
    static readonly SHADOWQUALITY_PCF_16BIT: number;
    /** ShadowQuality 枚举中的 PCF 24BIT 取值。 */
    static readonly SHADOWQUALITY_PCF_24BIT: number;
    /** ShadowQuality 枚举中的 VSM 取值。 */
    static readonly SHADOWQUALITY_VSM: number;
    /** ShadowQuality 枚举中的 BLUR VSM 取值。 */
    static readonly SHADOWQUALITY_BLUR_VSM: number;
}
/** 用于指定 shadow cascade layout 的引擎常量。 */
export declare class ShadowCascadeLayout {
    private constructor();
    /** ShadowCascadeLayout 枚举中的 CASCADE DESKTOP 取值。 */
    static readonly SHADOW_CASCADE_DESKTOP: number;
    /** ShadowCascadeLayout 枚举中的 CASCADE MOBILE 取值。 */
    static readonly SHADOW_CASCADE_MOBILE: number;
}
/** 用于指定 volumetric fog quality 的引擎常量。 */
export declare class VolumetricFogQuality {
    private constructor();
    /** VolumetricFogQuality 枚举中的 FOG QUALITY LOW 取值。 */
    static readonly VOLUMETRIC_FOG_QUALITY_LOW: number;
    /** VolumetricFogQuality 枚举中的 FOG QUALITY HIGH 取值。 */
    static readonly VOLUMETRIC_FOG_QUALITY_HIGH: number;
    /** VolumetricFogQuality 枚举中的 FOG QUALITY ULTRA 取值。 */
    static readonly VOLUMETRIC_FOG_QUALITY_ULTRA: number;
}
/** 用于指定 material quality 的引擎常量。 */
export declare class MaterialQuality {
    private constructor();
    /** MaterialQuality 枚举中的 LOW 取值。 */
    static readonly QUALITY_LOW: number;
    /** MaterialQuality 枚举中的 MEDIUM 取值。 */
    static readonly QUALITY_MEDIUM: number;
    /** MaterialQuality 枚举中的 HIGH 取值。 */
    static readonly QUALITY_HIGH: number;
    /** MaterialQuality 枚举中的 MAX 取值。 */
    static readonly QUALITY_MAX: number;
}
/** 用于指定 clear target 的引擎常量。 */
export declare class ClearTarget {
    private constructor();
    /** ClearTarget 枚举中的 COLOR 取值。 */
    static readonly CLEAR_COLOR: number;
    /** ClearTarget 枚举中的 DEPTH 取值。 */
    static readonly CLEAR_DEPTH: number;
    /** ClearTarget 枚举中的 STENCIL 取值。 */
    static readonly CLEAR_STENCIL: number;
}
/** 用于指定 vertex mask 的引擎常量。 */
export declare class VertexMask {
    private constructor();
    /** 顶点数据的 NONE 分量掩码。 */
    static readonly MASK_NONE: number;
    /** 顶点数据的 POSITION 分量掩码。 */
    static readonly MASK_POSITION: number;
    /** 顶点数据的 NORMAL 分量掩码。 */
    static readonly MASK_NORMAL: number;
    /** 顶点数据的 COLOR 分量掩码。 */
    static readonly MASK_COLOR: number;
    /** 顶点数据的 TEXCOORD1 分量掩码。 */
    static readonly MASK_TEXCOORD1: number;
    /** 顶点数据的 TEXCOORD2 分量掩码。 */
    static readonly MASK_TEXCOORD2: number;
    /** 顶点数据的 CUBETEXCOORD1 分量掩码。 */
    static readonly MASK_CUBETEXCOORD1: number;
    /** 顶点数据的 CUBETEXCOORD2 分量掩码。 */
    static readonly MASK_CUBETEXCOORD2: number;
    /** 顶点数据的 TANGENT 分量掩码。 */
    static readonly MASK_TANGENT: number;
    /** 顶点数据的 BLENDWEIGHTS 分量掩码。 */
    static readonly MASK_BLENDWEIGHTS: number;
    /** 顶点数据的 BLENDINDICES 分量掩码。 */
    static readonly MASK_BLENDINDICES: number;
    /** 顶点数据的 INSTANCEMATRIX1 分量掩码。 */
    static readonly MASK_INSTANCEMATRIX1: number;
    /** 顶点数据的 INSTANCEMATRIX2 分量掩码。 */
    static readonly MASK_INSTANCEMATRIX2: number;
    /** 顶点数据的 INSTANCEMATRIX3 分量掩码。 */
    static readonly MASK_INSTANCEMATRIX3: number;
    /** 顶点数据的 OBJECTINDEX 分量掩码。 */
    static readonly MASK_OBJECTINDEX: number;
}
/** 用于指定 graphics limits 的引擎常量。 */
export declare class GraphicsLimits {
    private constructor();
    /** Maximum material texture units. */
    static readonly MAX_MATERIAL_TEXTURE_UNITS: number;
}
/** 用于指定 grass plant type 的引擎常量。 */
export declare class GrassPlantType {
    private constructor();
    /** Curved grass blades. */
    static readonly GRASS_PLANT_BLADE: number;
    /** Thin stems carrying a flower head (a cupped fan of petals); three green petals make clover. */
    static readonly GRASS_PLANT_FLOWER: number;
}
/** 用于指定 grass limits 的引擎常量。 */
export declare class GrassLimits {
    private constructor();
    /** Maximum grass interactors. */
    static readonly MAX_GRASS_INTERACTORS: number;
}
/** 用于指定 http method 的引擎常量。 */
export declare class HttpMethod {
    private constructor();
    /** HttpMethod 枚举中的 GET 取值。 */
    static readonly HTTP_GET: number;
    /** HttpMethod 枚举中的 POST 取值。 */
    static readonly HTTP_POST: number;
    /** HttpMethod 枚举中的 PUT 取值。 */
    static readonly HTTP_PUT: number;
    /** HttpMethod 枚举中的 DELETE 取值。 */
    static readonly HTTP_DELETE: number;
    /** HttpMethod 枚举中的 PATCH 取值。 */
    static readonly HTTP_PATCH: number;
}
/** 用于指定 http request state 的引擎常量。 */
export declare class HttpRequestState {
    private constructor();
    /** HttpRequestState 枚举中的 INITIALIZING 取值。 */
    static readonly HTTP_INITIALIZING: number;
    /** HttpRequestState 枚举中的 ERROR 取值。 */
    static readonly HTTP_ERROR: number;
    /** HttpRequestState 枚举中的 OPEN 取值。 */
    static readonly HTTP_OPEN: number;
    /** HttpRequestState 枚举中的 CLOSED 取值。 */
    static readonly HTTP_CLOSED: number;
}
/** 用于指定 compressed format 的引擎常量。 */
export declare class CompressedFormat {
    private constructor();
    /** CompressedFormat 枚举中的 NONE 取值。 */
    static readonly CF_NONE: number;
    /** CompressedFormat 枚举中的 RGBA 取值。 */
    static readonly CF_RGBA: number;
    /** CompressedFormat 枚举中的 DXT1 取值。 */
    static readonly CF_DXT1: number;
    /** CompressedFormat 枚举中的 DXT3 取值。 */
    static readonly CF_DXT3: number;
    /** CompressedFormat 枚举中的 DXT5 取值。 */
    static readonly CF_DXT5: number;
    /** CompressedFormat 枚举中的 ETC1 取值。 */
    static readonly CF_ETC1: number;
    /** CompressedFormat 枚举中的 PVRTC RGB 2BPP 取值。 */
    static readonly CF_PVRTC_RGB_2BPP: number;
    /** CompressedFormat 枚举中的 PVRTC RGBA 2BPP 取值。 */
    static readonly CF_PVRTC_RGBA_2BPP: number;
    /** CompressedFormat 枚举中的 PVRTC RGB 4BPP 取值。 */
    static readonly CF_PVRTC_RGB_4BPP: number;
    /** CompressedFormat 枚举中的 PVRTC RGBA 4BPP 取值。 */
    static readonly CF_PVRTC_RGBA_4BPP: number;
}
/** 用于指定 mouse mode 的引擎常量。 */
export declare class MouseMode {
    private constructor();
    /** MouseMode 枚举中的 ABSOLUTE 取值。 */
    static readonly MM_ABSOLUTE: number;
    /** MouseMode 枚举中的 RELATIVE 取值。 */
    static readonly MM_RELATIVE: number;
    /** MouseMode 枚举中的 WRAP 取值。 */
    static readonly MM_WRAP: number;
    /** MouseMode 枚举中的 FREE 取值。 */
    static readonly MM_FREE: number;
}
/** 鼠标按钮的位掩码。 */
export declare class MouseButton {
    private constructor();
    /** 鼠标按键 LEFT 的位掩码，用于按钮状态查询和事件判断。 */
    static readonly MOUSEB_LEFT: number;
    /** 鼠标按键 MIDDLE 的位掩码，用于按钮状态查询和事件判断。 */
    static readonly MOUSEB_MIDDLE: number;
    /** 鼠标按键 RIGHT 的位掩码，用于按钮状态查询和事件判断。 */
    static readonly MOUSEB_RIGHT: number;
}
/** 用于指定 qualifier 的引擎常量。 */
export declare class Qualifier {
    private constructor();
    /** 修饰键 SHIFT 的位掩码，可与 Qualifiers 按位比较。 */
    static readonly QUAL_SHIFT: number;
    /** 修饰键 CTRL 的位掩码，可与 Qualifiers 按位比较。 */
    static readonly QUAL_CTRL: number;
    /** 修饰键 ALT 的位掩码，可与 Qualifiers 按位比较。 */
    static readonly QUAL_ALT: number;
    /** 修饰键 ANY 的位掩码，可与 Qualifiers 按位比较。 */
    static readonly QUAL_ANY: number;
}
/** 逻辑键码，供 Input.instance 的按键查询和键盘事件使用。 */
export declare class Key {
    private constructor();
    /** 逻辑键码 UNKNOWN，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
    static readonly KEY_UNKNOWN: number;
    /** 逻辑键码 A，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
    static readonly KEY_A: number;
    /** 逻辑键码 B，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
    static readonly KEY_B: number;
    /** 逻辑键码 C，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
    static readonly KEY_C: number;
    /** 逻辑键码 D，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
    static readonly KEY_D: number;
    /** 逻辑键码 E，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
    static readonly KEY_E: number;
    /** 逻辑键码 F，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
    static readonly KEY_F: number;
    /** 逻辑键码 G，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
    static readonly KEY_G: number;
    /** 逻辑键码 H，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
    static readonly KEY_H: number;
    /** 逻辑键码 I，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
    static readonly KEY_I: number;
    /** 逻辑键码 J，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
    static readonly KEY_J: number;
    /** 逻辑键码 K，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
    static readonly KEY_K: number;
    /** 逻辑键码 L，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
    static readonly KEY_L: number;
    /** 逻辑键码 M，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
    static readonly KEY_M: number;
    /** 逻辑键码 N，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
    static readonly KEY_N: number;
    /** 逻辑键码 O，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
    static readonly KEY_O: number;
    /** 逻辑键码 P，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
    static readonly KEY_P: number;
    /** 逻辑键码 Q，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
    static readonly KEY_Q: number;
    /** 逻辑键码 R，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
    static readonly KEY_R: number;
    /** 逻辑键码 S，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
    static readonly KEY_S: number;
    /** 逻辑键码 T，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
    static readonly KEY_T: number;
    /** 逻辑键码 U，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
    static readonly KEY_U: number;
    /** 逻辑键码 V，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
    static readonly KEY_V: number;
    /** 逻辑键码 W，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
    static readonly KEY_W: number;
    /** 逻辑键码 X，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
    static readonly KEY_X: number;
    /** 逻辑键码 Y，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
    static readonly KEY_Y: number;
    /** 逻辑键码 Z，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
    static readonly KEY_Z: number;
    /** 逻辑键码 0，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
    static readonly KEY_0: number;
    /** 逻辑键码 1，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
    static readonly KEY_1: number;
    /** 逻辑键码 2，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
    static readonly KEY_2: number;
    /** 逻辑键码 3，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
    static readonly KEY_3: number;
    /** 逻辑键码 4，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
    static readonly KEY_4: number;
    /** 逻辑键码 5，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
    static readonly KEY_5: number;
    /** 逻辑键码 6，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
    static readonly KEY_6: number;
    /** 逻辑键码 7，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
    static readonly KEY_7: number;
    /** 逻辑键码 8，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
    static readonly KEY_8: number;
    /** 逻辑键码 9，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
    static readonly KEY_9: number;
    /** 逻辑键码 BACKSPACE，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
    static readonly KEY_BACKSPACE: number;
    /** 逻辑键码 TAB，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
    static readonly KEY_TAB: number;
    /** 逻辑键码 RETURN，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
    static readonly KEY_RETURN: number;
    /** 逻辑键码 RETURN2，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
    static readonly KEY_RETURN2: number;
    /** 逻辑键码 KP ENTER，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
    static readonly KEY_KP_ENTER: number;
    /** 逻辑键码 SHIFT，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
    static readonly KEY_SHIFT: number;
    /** 逻辑键码 CTRL，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
    static readonly KEY_CTRL: number;
    /** 逻辑键码 ALT，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
    static readonly KEY_ALT: number;
    /** 逻辑键码 GUI，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
    static readonly KEY_GUI: number;
    /** 逻辑键码 PAUSE，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
    static readonly KEY_PAUSE: number;
    /** 逻辑键码 CAPSLOCK，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
    static readonly KEY_CAPSLOCK: number;
    /** 逻辑键码 ESCAPE，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
    static readonly KEY_ESCAPE: number;
    /** 逻辑键码 SPACE，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
    static readonly KEY_SPACE: number;
    /** 逻辑键码 PAGEUP，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
    static readonly KEY_PAGEUP: number;
    /** 逻辑键码 PAGEDOWN，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
    static readonly KEY_PAGEDOWN: number;
    /** 逻辑键码 END，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
    static readonly KEY_END: number;
    /** 逻辑键码 HOME，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
    static readonly KEY_HOME: number;
    /** 逻辑键码 LEFT，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
    static readonly KEY_LEFT: number;
    /** 逻辑键码 UP，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
    static readonly KEY_UP: number;
    /** 逻辑键码 RIGHT，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
    static readonly KEY_RIGHT: number;
    /** 逻辑键码 DOWN，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
    static readonly KEY_DOWN: number;
    /** 逻辑键码 SELECT，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
    static readonly KEY_SELECT: number;
    /** 逻辑键码 PRINTSCREEN，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
    static readonly KEY_PRINTSCREEN: number;
    /** 逻辑键码 INSERT，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
    static readonly KEY_INSERT: number;
    /** 逻辑键码 DELETE，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
    static readonly KEY_DELETE: number;
    /** 逻辑键码 LGUI，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
    static readonly KEY_LGUI: number;
    /** 逻辑键码 RGUI，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
    static readonly KEY_RGUI: number;
    /** 逻辑键码 APPLICATION，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
    static readonly KEY_APPLICATION: number;
    /** 逻辑键码 KP 0，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
    static readonly KEY_KP_0: number;
    /** 逻辑键码 KP 1，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
    static readonly KEY_KP_1: number;
    /** 逻辑键码 KP 2，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
    static readonly KEY_KP_2: number;
    /** 逻辑键码 KP 3，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
    static readonly KEY_KP_3: number;
    /** 逻辑键码 KP 4，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
    static readonly KEY_KP_4: number;
    /** 逻辑键码 KP 5，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
    static readonly KEY_KP_5: number;
    /** 逻辑键码 KP 6，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
    static readonly KEY_KP_6: number;
    /** 逻辑键码 KP 7，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
    static readonly KEY_KP_7: number;
    /** 逻辑键码 KP 8，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
    static readonly KEY_KP_8: number;
    /** 逻辑键码 KP 9，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
    static readonly KEY_KP_9: number;
    /** 逻辑键码 KP MULTIPLY，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
    static readonly KEY_KP_MULTIPLY: number;
    /** 逻辑键码 KP PLUS，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
    static readonly KEY_KP_PLUS: number;
    /** 逻辑键码 KP MINUS，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
    static readonly KEY_KP_MINUS: number;
    /** 逻辑键码 KP PERIOD，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
    static readonly KEY_KP_PERIOD: number;
    /** 逻辑键码 KP DIVIDE，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
    static readonly KEY_KP_DIVIDE: number;
    /** 逻辑键码 F1，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
    static readonly KEY_F1: number;
    /** 逻辑键码 F2，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
    static readonly KEY_F2: number;
    /** 逻辑键码 F3，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
    static readonly KEY_F3: number;
    /** 逻辑键码 F4，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
    static readonly KEY_F4: number;
    /** 逻辑键码 F5，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
    static readonly KEY_F5: number;
    /** 逻辑键码 F6，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
    static readonly KEY_F6: number;
    /** 逻辑键码 F7，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
    static readonly KEY_F7: number;
    /** 逻辑键码 F8，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
    static readonly KEY_F8: number;
    /** 逻辑键码 F9，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
    static readonly KEY_F9: number;
    /** 逻辑键码 F10，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
    static readonly KEY_F10: number;
    /** 逻辑键码 F11，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
    static readonly KEY_F11: number;
    /** 逻辑键码 F12，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
    static readonly KEY_F12: number;
    /** 逻辑键码 F13，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
    static readonly KEY_F13: number;
    /** 逻辑键码 F14，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
    static readonly KEY_F14: number;
    /** 逻辑键码 F15，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
    static readonly KEY_F15: number;
    /** 逻辑键码 F16，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
    static readonly KEY_F16: number;
    /** 逻辑键码 F17，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
    static readonly KEY_F17: number;
    /** 逻辑键码 F18，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
    static readonly KEY_F18: number;
    /** 逻辑键码 F19，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
    static readonly KEY_F19: number;
    /** 逻辑键码 F20，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
    static readonly KEY_F20: number;
    /** 逻辑键码 F21，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
    static readonly KEY_F21: number;
    /** 逻辑键码 F22，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
    static readonly KEY_F22: number;
    /** 逻辑键码 F23，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
    static readonly KEY_F23: number;
    /** 逻辑键码 F24，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
    static readonly KEY_F24: number;
    /** 逻辑键码 NUMLOCKCLEAR，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
    static readonly KEY_NUMLOCKCLEAR: number;
    /** 逻辑键码 SCROLLLOCK，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
    static readonly KEY_SCROLLLOCK: number;
    /** 逻辑键码 LSHIFT，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
    static readonly KEY_LSHIFT: number;
    /** 逻辑键码 RSHIFT，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
    static readonly KEY_RSHIFT: number;
    /** 逻辑键码 LCTRL，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
    static readonly KEY_LCTRL: number;
    /** 逻辑键码 RCTRL，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
    static readonly KEY_RCTRL: number;
    /** 逻辑键码 LALT，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
    static readonly KEY_LALT: number;
    /** 逻辑键码 RALT，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
    static readonly KEY_RALT: number;
    /** 逻辑键码 AC BACK，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
    static readonly KEY_AC_BACK: number;
    /** 逻辑键码 AC BOOKMARKS，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
    static readonly KEY_AC_BOOKMARKS: number;
    /** 逻辑键码 AC FORWARD，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
    static readonly KEY_AC_FORWARD: number;
    /** 逻辑键码 AC HOME，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
    static readonly KEY_AC_HOME: number;
    /** 逻辑键码 AC REFRESH，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
    static readonly KEY_AC_REFRESH: number;
    /** 逻辑键码 AC SEARCH，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
    static readonly KEY_AC_SEARCH: number;
    /** 逻辑键码 AC STOP，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
    static readonly KEY_AC_STOP: number;
    /** 逻辑键码 AGAIN，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
    static readonly KEY_AGAIN: number;
    /** 逻辑键码 ALTERASE，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
    static readonly KEY_ALTERASE: number;
    /** 逻辑键码 AMPERSAND，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
    static readonly KEY_AMPERSAND: number;
    /** 逻辑键码 ASTERISK，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
    static readonly KEY_ASTERISK: number;
    /** 逻辑键码 AT，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
    static readonly KEY_AT: number;
    /** 逻辑键码 AUDIOMUTE，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
    static readonly KEY_AUDIOMUTE: number;
    /** 逻辑键码 AUDIONEXT，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
    static readonly KEY_AUDIONEXT: number;
    /** 逻辑键码 AUDIOPLAY，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
    static readonly KEY_AUDIOPLAY: number;
    /** 逻辑键码 AUDIOPREV，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
    static readonly KEY_AUDIOPREV: number;
    /** 逻辑键码 AUDIOSTOP，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
    static readonly KEY_AUDIOSTOP: number;
    /** 逻辑键码 BACKQUOTE，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
    static readonly KEY_BACKQUOTE: number;
    /** 逻辑键码 BACKSLASH，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
    static readonly KEY_BACKSLASH: number;
    /** 逻辑键码 BRIGHTNESSDOWN，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
    static readonly KEY_BRIGHTNESSDOWN: number;
    /** 逻辑键码 BRIGHTNESSUP，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
    static readonly KEY_BRIGHTNESSUP: number;
    /** 逻辑键码 CALCULATOR，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
    static readonly KEY_CALCULATOR: number;
    /** 逻辑键码 CANCEL，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
    static readonly KEY_CANCEL: number;
    /** 逻辑键码 CARET，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
    static readonly KEY_CARET: number;
    /** 逻辑键码 CLEAR，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
    static readonly KEY_CLEAR: number;
    /** 逻辑键码 CLEARAGAIN，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
    static readonly KEY_CLEARAGAIN: number;
    /** 逻辑键码 COLON，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
    static readonly KEY_COLON: number;
    /** 逻辑键码 COMMA，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
    static readonly KEY_COMMA: number;
    /** 逻辑键码 COMPUTER，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
    static readonly KEY_COMPUTER: number;
    /** 逻辑键码 COPY，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
    static readonly KEY_COPY: number;
    /** 逻辑键码 CRSEL，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
    static readonly KEY_CRSEL: number;
    /** 逻辑键码 CURRENCYSUBUNIT，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
    static readonly KEY_CURRENCYSUBUNIT: number;
    /** 逻辑键码 CURRENCYUNIT，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
    static readonly KEY_CURRENCYUNIT: number;
    /** 逻辑键码 CUT，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
    static readonly KEY_CUT: number;
    /** 逻辑键码 DECIMALSEPARATOR，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
    static readonly KEY_DECIMALSEPARATOR: number;
    /** 逻辑键码 DISPLAYSWITCH，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
    static readonly KEY_DISPLAYSWITCH: number;
    /** 逻辑键码 DOLLAR，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
    static readonly KEY_DOLLAR: number;
    /** 逻辑键码 EJECT，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
    static readonly KEY_EJECT: number;
    /** 逻辑键码 EQUALS，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
    static readonly KEY_EQUALS: number;
    /** 逻辑键码 EXCLAIM，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
    static readonly KEY_EXCLAIM: number;
    /** 逻辑键码 EXSEL，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
    static readonly KEY_EXSEL: number;
    /** 逻辑键码 FIND，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
    static readonly KEY_FIND: number;
    /** 逻辑键码 GREATER，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
    static readonly KEY_GREATER: number;
    /** 逻辑键码 HASH，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
    static readonly KEY_HASH: number;
    /** 逻辑键码 HELP，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
    static readonly KEY_HELP: number;
    /** 逻辑键码 KBDILLUMDOWN，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
    static readonly KEY_KBDILLUMDOWN: number;
    /** 逻辑键码 KBDILLUMTOGGLE，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
    static readonly KEY_KBDILLUMTOGGLE: number;
    /** 逻辑键码 KBDILLUMUP，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
    static readonly KEY_KBDILLUMUP: number;
    /** 逻辑键码 KP 00，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
    static readonly KEY_KP_00: number;
    /** 逻辑键码 KP 000，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
    static readonly KEY_KP_000: number;
    /** 逻辑键码 KP A，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
    static readonly KEY_KP_A: number;
    /** 逻辑键码 KP AMPERSAND，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
    static readonly KEY_KP_AMPERSAND: number;
    /** 逻辑键码 KP AT，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
    static readonly KEY_KP_AT: number;
    /** 逻辑键码 KP B，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
    static readonly KEY_KP_B: number;
    /** 逻辑键码 KP BACKSPACE，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
    static readonly KEY_KP_BACKSPACE: number;
    /** 逻辑键码 KP BINARY，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
    static readonly KEY_KP_BINARY: number;
    /** 逻辑键码 KP C，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
    static readonly KEY_KP_C: number;
    /** 逻辑键码 KP CLEAR，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
    static readonly KEY_KP_CLEAR: number;
    /** 逻辑键码 KP CLEARENTRY，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
    static readonly KEY_KP_CLEARENTRY: number;
    /** 逻辑键码 KP COLON，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
    static readonly KEY_KP_COLON: number;
    /** 逻辑键码 KP COMMA，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
    static readonly KEY_KP_COMMA: number;
    /** 逻辑键码 KP D，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
    static readonly KEY_KP_D: number;
    /** 逻辑键码 KP DBLAMPERSAND，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
    static readonly KEY_KP_DBLAMPERSAND: number;
    /** 逻辑键码 KP DBLVERTICALBAR，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
    static readonly KEY_KP_DBLVERTICALBAR: number;
    /** 逻辑键码 KP DECIMAL，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
    static readonly KEY_KP_DECIMAL: number;
    /** 逻辑键码 KP E，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
    static readonly KEY_KP_E: number;
    /** 逻辑键码 KP EQUALS，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
    static readonly KEY_KP_EQUALS: number;
    /** 逻辑键码 KP EQUALSAS400，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
    static readonly KEY_KP_EQUALSAS400: number;
    /** 逻辑键码 KP EXCLAM，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
    static readonly KEY_KP_EXCLAM: number;
    /** 逻辑键码 KP F，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
    static readonly KEY_KP_F: number;
    /** 逻辑键码 KP GREATER，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
    static readonly KEY_KP_GREATER: number;
    /** 逻辑键码 KP HASH，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
    static readonly KEY_KP_HASH: number;
    /** 逻辑键码 KP HEXADECIMAL，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
    static readonly KEY_KP_HEXADECIMAL: number;
    /** 逻辑键码 KP LEFTBRACE，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
    static readonly KEY_KP_LEFTBRACE: number;
    /** 逻辑键码 KP LEFTPAREN，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
    static readonly KEY_KP_LEFTPAREN: number;
    /** 逻辑键码 KP LESS，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
    static readonly KEY_KP_LESS: number;
    /** 逻辑键码 KP MEMADD，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
    static readonly KEY_KP_MEMADD: number;
    /** 逻辑键码 KP MEMCLEAR，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
    static readonly KEY_KP_MEMCLEAR: number;
    /** 逻辑键码 KP MEMDIVIDE，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
    static readonly KEY_KP_MEMDIVIDE: number;
    /** 逻辑键码 KP MEMMULTIPLY，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
    static readonly KEY_KP_MEMMULTIPLY: number;
    /** 逻辑键码 KP MEMRECALL，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
    static readonly KEY_KP_MEMRECALL: number;
    /** 逻辑键码 KP MEMSTORE，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
    static readonly KEY_KP_MEMSTORE: number;
    /** 逻辑键码 KP MEMSUBTRACT，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
    static readonly KEY_KP_MEMSUBTRACT: number;
    /** 逻辑键码 KP OCTAL，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
    static readonly KEY_KP_OCTAL: number;
    /** 逻辑键码 KP PERCENT，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
    static readonly KEY_KP_PERCENT: number;
    /** 逻辑键码 KP PLUSMINUS，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
    static readonly KEY_KP_PLUSMINUS: number;
    /** 逻辑键码 KP POWER，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
    static readonly KEY_KP_POWER: number;
    /** 逻辑键码 KP RIGHTBRACE，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
    static readonly KEY_KP_RIGHTBRACE: number;
    /** 逻辑键码 KP RIGHTPAREN，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
    static readonly KEY_KP_RIGHTPAREN: number;
    /** 逻辑键码 KP SPACE，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
    static readonly KEY_KP_SPACE: number;
    /** 逻辑键码 KP TAB，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
    static readonly KEY_KP_TAB: number;
    /** 逻辑键码 KP VERTICALBAR，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
    static readonly KEY_KP_VERTICALBAR: number;
    /** 逻辑键码 KP XOR，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
    static readonly KEY_KP_XOR: number;
    /** 逻辑键码 LEFTBRACKET，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
    static readonly KEY_LEFTBRACKET: number;
    /** 逻辑键码 LEFTPAREN，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
    static readonly KEY_LEFTPAREN: number;
    /** 逻辑键码 LESS，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
    static readonly KEY_LESS: number;
    /** 逻辑键码 MAIL，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
    static readonly KEY_MAIL: number;
    /** 逻辑键码 MEDIASELECT，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
    static readonly KEY_MEDIASELECT: number;
    /** 逻辑键码 MENU，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
    static readonly KEY_MENU: number;
    /** 逻辑键码 MINUS，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
    static readonly KEY_MINUS: number;
    /** 逻辑键码 MODE，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
    static readonly KEY_MODE: number;
    /** 逻辑键码 MUTE，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
    static readonly KEY_MUTE: number;
    /** 逻辑键码 OPER，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
    static readonly KEY_OPER: number;
    /** 逻辑键码 OUT，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
    static readonly KEY_OUT: number;
    /** 逻辑键码 PASTE，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
    static readonly KEY_PASTE: number;
    /** 逻辑键码 PERCENT，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
    static readonly KEY_PERCENT: number;
    /** 逻辑键码 PERIOD，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
    static readonly KEY_PERIOD: number;
    /** 逻辑键码 PLUS，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
    static readonly KEY_PLUS: number;
    /** 逻辑键码 POWER，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
    static readonly KEY_POWER: number;
    /** 逻辑键码 PRIOR，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
    static readonly KEY_PRIOR: number;
    /** 逻辑键码 QUESTION，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
    static readonly KEY_QUESTION: number;
    /** 逻辑键码 QUOTE，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
    static readonly KEY_QUOTE: number;
    /** 逻辑键码 QUOTEDBL，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
    static readonly KEY_QUOTEDBL: number;
    /** 逻辑键码 RIGHTBRACKET，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
    static readonly KEY_RIGHTBRACKET: number;
    /** 逻辑键码 RIGHTPAREN，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
    static readonly KEY_RIGHTPAREN: number;
    /** 逻辑键码 SEMICOLON，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
    static readonly KEY_SEMICOLON: number;
    /** 逻辑键码 SEPARATOR，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
    static readonly KEY_SEPARATOR: number;
    /** 逻辑键码 SLASH，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
    static readonly KEY_SLASH: number;
    /** 逻辑键码 SLEEP，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
    static readonly KEY_SLEEP: number;
    /** 逻辑键码 STOP，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
    static readonly KEY_STOP: number;
    /** 逻辑键码 SYSREQ，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
    static readonly KEY_SYSREQ: number;
    /** 逻辑键码 THOUSANDSSEPARATOR，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
    static readonly KEY_THOUSANDSSEPARATOR: number;
    /** 逻辑键码 UNDERSCORE，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
    static readonly KEY_UNDERSCORE: number;
    /** 逻辑键码 UNDO，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
    static readonly KEY_UNDO: number;
    /** 逻辑键码 VOLUMEDOWN，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
    static readonly KEY_VOLUMEDOWN: number;
    /** 逻辑键码 VOLUMEUP，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
    static readonly KEY_VOLUMEUP: number;
    /** 逻辑键码 WWW，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
    static readonly KEY_WWW: number;
}
/** 物理键位扫描码，不随键盘布局变化。 */
export declare class Scancode {
    private constructor();
    /** 物理键位 UNKNOWN 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
    static readonly SCANCODE_UNKNOWN: number;
    /** 物理键位 CTRL 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
    static readonly SCANCODE_CTRL: number;
    /** 物理键位 SHIFT 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
    static readonly SCANCODE_SHIFT: number;
    /** 物理键位 ALT 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
    static readonly SCANCODE_ALT: number;
    /** 物理键位 GUI 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
    static readonly SCANCODE_GUI: number;
    /** 物理键位 A 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
    static readonly SCANCODE_A: number;
    /** 物理键位 B 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
    static readonly SCANCODE_B: number;
    /** 物理键位 C 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
    static readonly SCANCODE_C: number;
    /** 物理键位 D 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
    static readonly SCANCODE_D: number;
    /** 物理键位 E 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
    static readonly SCANCODE_E: number;
    /** 物理键位 F 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
    static readonly SCANCODE_F: number;
    /** 物理键位 G 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
    static readonly SCANCODE_G: number;
    /** 物理键位 H 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
    static readonly SCANCODE_H: number;
    /** 物理键位 I 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
    static readonly SCANCODE_I: number;
    /** 物理键位 J 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
    static readonly SCANCODE_J: number;
    /** 物理键位 K 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
    static readonly SCANCODE_K: number;
    /** 物理键位 L 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
    static readonly SCANCODE_L: number;
    /** 物理键位 M 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
    static readonly SCANCODE_M: number;
    /** 物理键位 N 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
    static readonly SCANCODE_N: number;
    /** 物理键位 O 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
    static readonly SCANCODE_O: number;
    /** 物理键位 P 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
    static readonly SCANCODE_P: number;
    /** 物理键位 Q 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
    static readonly SCANCODE_Q: number;
    /** 物理键位 R 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
    static readonly SCANCODE_R: number;
    /** 物理键位 S 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
    static readonly SCANCODE_S: number;
    /** 物理键位 T 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
    static readonly SCANCODE_T: number;
    /** 物理键位 U 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
    static readonly SCANCODE_U: number;
    /** 物理键位 V 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
    static readonly SCANCODE_V: number;
    /** 物理键位 W 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
    static readonly SCANCODE_W: number;
    /** 物理键位 X 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
    static readonly SCANCODE_X: number;
    /** 物理键位 Y 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
    static readonly SCANCODE_Y: number;
    /** 物理键位 Z 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
    static readonly SCANCODE_Z: number;
    /** 物理键位 1 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
    static readonly SCANCODE_1: number;
    /** 物理键位 2 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
    static readonly SCANCODE_2: number;
    /** 物理键位 3 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
    static readonly SCANCODE_3: number;
    /** 物理键位 4 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
    static readonly SCANCODE_4: number;
    /** 物理键位 5 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
    static readonly SCANCODE_5: number;
    /** 物理键位 6 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
    static readonly SCANCODE_6: number;
    /** 物理键位 7 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
    static readonly SCANCODE_7: number;
    /** 物理键位 8 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
    static readonly SCANCODE_8: number;
    /** 物理键位 9 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
    static readonly SCANCODE_9: number;
    /** 物理键位 0 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
    static readonly SCANCODE_0: number;
    /** 物理键位 RETURN 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
    static readonly SCANCODE_RETURN: number;
    /** 物理键位 ESCAPE 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
    static readonly SCANCODE_ESCAPE: number;
    /** 物理键位 BACKSPACE 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
    static readonly SCANCODE_BACKSPACE: number;
    /** 物理键位 TAB 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
    static readonly SCANCODE_TAB: number;
    /** 物理键位 SPACE 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
    static readonly SCANCODE_SPACE: number;
    /** 物理键位 MINUS 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
    static readonly SCANCODE_MINUS: number;
    /** 物理键位 EQUALS 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
    static readonly SCANCODE_EQUALS: number;
    /** 物理键位 LEFTBRACKET 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
    static readonly SCANCODE_LEFTBRACKET: number;
    /** 物理键位 RIGHTBRACKET 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
    static readonly SCANCODE_RIGHTBRACKET: number;
    /** 物理键位 BACKSLASH 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
    static readonly SCANCODE_BACKSLASH: number;
    /** 物理键位 NONUSHASH 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
    static readonly SCANCODE_NONUSHASH: number;
    /** 物理键位 SEMICOLON 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
    static readonly SCANCODE_SEMICOLON: number;
    /** 物理键位 APOSTROPHE 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
    static readonly SCANCODE_APOSTROPHE: number;
    /** 物理键位 GRAVE 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
    static readonly SCANCODE_GRAVE: number;
    /** 物理键位 COMMA 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
    static readonly SCANCODE_COMMA: number;
    /** 物理键位 PERIOD 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
    static readonly SCANCODE_PERIOD: number;
    /** 物理键位 SLASH 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
    static readonly SCANCODE_SLASH: number;
    /** 物理键位 CAPSLOCK 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
    static readonly SCANCODE_CAPSLOCK: number;
    /** 物理键位 F1 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
    static readonly SCANCODE_F1: number;
    /** 物理键位 F2 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
    static readonly SCANCODE_F2: number;
    /** 物理键位 F3 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
    static readonly SCANCODE_F3: number;
    /** 物理键位 F4 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
    static readonly SCANCODE_F4: number;
    /** 物理键位 F5 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
    static readonly SCANCODE_F5: number;
    /** 物理键位 F6 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
    static readonly SCANCODE_F6: number;
    /** 物理键位 F7 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
    static readonly SCANCODE_F7: number;
    /** 物理键位 F8 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
    static readonly SCANCODE_F8: number;
    /** 物理键位 F9 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
    static readonly SCANCODE_F9: number;
    /** 物理键位 F10 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
    static readonly SCANCODE_F10: number;
    /** 物理键位 F11 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
    static readonly SCANCODE_F11: number;
    /** 物理键位 F12 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
    static readonly SCANCODE_F12: number;
    /** 物理键位 PRINTSCREEN 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
    static readonly SCANCODE_PRINTSCREEN: number;
    /** 物理键位 SCROLLLOCK 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
    static readonly SCANCODE_SCROLLLOCK: number;
    /** 物理键位 PAUSE 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
    static readonly SCANCODE_PAUSE: number;
    /** 物理键位 INSERT 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
    static readonly SCANCODE_INSERT: number;
    /** 物理键位 HOME 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
    static readonly SCANCODE_HOME: number;
    /** 物理键位 PAGEUP 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
    static readonly SCANCODE_PAGEUP: number;
    /** 物理键位 DELETE 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
    static readonly SCANCODE_DELETE: number;
    /** 物理键位 END 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
    static readonly SCANCODE_END: number;
    /** 物理键位 PAGEDOWN 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
    static readonly SCANCODE_PAGEDOWN: number;
    /** 物理键位 RIGHT 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
    static readonly SCANCODE_RIGHT: number;
    /** 物理键位 LEFT 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
    static readonly SCANCODE_LEFT: number;
    /** 物理键位 DOWN 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
    static readonly SCANCODE_DOWN: number;
    /** 物理键位 UP 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
    static readonly SCANCODE_UP: number;
    /** 物理键位 NUMLOCKCLEAR 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
    static readonly SCANCODE_NUMLOCKCLEAR: number;
    /** 物理键位 KP DIVIDE 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
    static readonly SCANCODE_KP_DIVIDE: number;
    /** 物理键位 KP MULTIPLY 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
    static readonly SCANCODE_KP_MULTIPLY: number;
    /** 物理键位 KP MINUS 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
    static readonly SCANCODE_KP_MINUS: number;
    /** 物理键位 KP PLUS 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
    static readonly SCANCODE_KP_PLUS: number;
    /** 物理键位 KP ENTER 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
    static readonly SCANCODE_KP_ENTER: number;
    /** 物理键位 KP 1 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
    static readonly SCANCODE_KP_1: number;
    /** 物理键位 KP 2 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
    static readonly SCANCODE_KP_2: number;
    /** 物理键位 KP 3 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
    static readonly SCANCODE_KP_3: number;
    /** 物理键位 KP 4 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
    static readonly SCANCODE_KP_4: number;
    /** 物理键位 KP 5 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
    static readonly SCANCODE_KP_5: number;
    /** 物理键位 KP 6 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
    static readonly SCANCODE_KP_6: number;
    /** 物理键位 KP 7 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
    static readonly SCANCODE_KP_7: number;
    /** 物理键位 KP 8 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
    static readonly SCANCODE_KP_8: number;
    /** 物理键位 KP 9 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
    static readonly SCANCODE_KP_9: number;
    /** 物理键位 KP 0 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
    static readonly SCANCODE_KP_0: number;
    /** 物理键位 KP PERIOD 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
    static readonly SCANCODE_KP_PERIOD: number;
    /** 物理键位 NONUSBACKSLASH 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
    static readonly SCANCODE_NONUSBACKSLASH: number;
    /** 物理键位 APPLICATION 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
    static readonly SCANCODE_APPLICATION: number;
    /** 物理键位 POWER 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
    static readonly SCANCODE_POWER: number;
    /** 物理键位 KP EQUALS 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
    static readonly SCANCODE_KP_EQUALS: number;
    /** 物理键位 F13 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
    static readonly SCANCODE_F13: number;
    /** 物理键位 F14 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
    static readonly SCANCODE_F14: number;
    /** 物理键位 F15 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
    static readonly SCANCODE_F15: number;
    /** 物理键位 F16 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
    static readonly SCANCODE_F16: number;
    /** 物理键位 F17 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
    static readonly SCANCODE_F17: number;
    /** 物理键位 F18 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
    static readonly SCANCODE_F18: number;
    /** 物理键位 F19 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
    static readonly SCANCODE_F19: number;
    /** 物理键位 F20 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
    static readonly SCANCODE_F20: number;
    /** 物理键位 F21 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
    static readonly SCANCODE_F21: number;
    /** 物理键位 F22 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
    static readonly SCANCODE_F22: number;
    /** 物理键位 F23 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
    static readonly SCANCODE_F23: number;
    /** 物理键位 F24 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
    static readonly SCANCODE_F24: number;
    /** 物理键位 EXECUTE 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
    static readonly SCANCODE_EXECUTE: number;
    /** 物理键位 HELP 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
    static readonly SCANCODE_HELP: number;
    /** 物理键位 MENU 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
    static readonly SCANCODE_MENU: number;
    /** 物理键位 SELECT 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
    static readonly SCANCODE_SELECT: number;
    /** 物理键位 STOP 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
    static readonly SCANCODE_STOP: number;
    /** 物理键位 AGAIN 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
    static readonly SCANCODE_AGAIN: number;
    /** 物理键位 UNDO 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
    static readonly SCANCODE_UNDO: number;
    /** 物理键位 CUT 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
    static readonly SCANCODE_CUT: number;
    /** 物理键位 COPY 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
    static readonly SCANCODE_COPY: number;
    /** 物理键位 PASTE 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
    static readonly SCANCODE_PASTE: number;
    /** 物理键位 FIND 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
    static readonly SCANCODE_FIND: number;
    /** 物理键位 MUTE 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
    static readonly SCANCODE_MUTE: number;
    /** 物理键位 VOLUMEUP 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
    static readonly SCANCODE_VOLUMEUP: number;
    /** 物理键位 VOLUMEDOWN 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
    static readonly SCANCODE_VOLUMEDOWN: number;
    /** 物理键位 KP COMMA 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
    static readonly SCANCODE_KP_COMMA: number;
    /** 物理键位 KP EQUALSAS400 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
    static readonly SCANCODE_KP_EQUALSAS400: number;
    /** 物理键位 INTERNATIONAL1 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
    static readonly SCANCODE_INTERNATIONAL1: number;
    /** 物理键位 INTERNATIONAL2 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
    static readonly SCANCODE_INTERNATIONAL2: number;
    /** 物理键位 INTERNATIONAL3 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
    static readonly SCANCODE_INTERNATIONAL3: number;
    /** 物理键位 INTERNATIONAL4 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
    static readonly SCANCODE_INTERNATIONAL4: number;
    /** 物理键位 INTERNATIONAL5 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
    static readonly SCANCODE_INTERNATIONAL5: number;
    /** 物理键位 INTERNATIONAL6 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
    static readonly SCANCODE_INTERNATIONAL6: number;
    /** 物理键位 INTERNATIONAL7 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
    static readonly SCANCODE_INTERNATIONAL7: number;
    /** 物理键位 INTERNATIONAL8 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
    static readonly SCANCODE_INTERNATIONAL8: number;
    /** 物理键位 INTERNATIONAL9 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
    static readonly SCANCODE_INTERNATIONAL9: number;
    /** 物理键位 LANG1 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
    static readonly SCANCODE_LANG1: number;
    /** 物理键位 LANG2 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
    static readonly SCANCODE_LANG2: number;
    /** 物理键位 LANG3 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
    static readonly SCANCODE_LANG3: number;
    /** 物理键位 LANG4 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
    static readonly SCANCODE_LANG4: number;
    /** 物理键位 LANG5 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
    static readonly SCANCODE_LANG5: number;
    /** 物理键位 LANG6 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
    static readonly SCANCODE_LANG6: number;
    /** 物理键位 LANG7 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
    static readonly SCANCODE_LANG7: number;
    /** 物理键位 LANG8 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
    static readonly SCANCODE_LANG8: number;
    /** 物理键位 LANG9 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
    static readonly SCANCODE_LANG9: number;
    /** 物理键位 ALTERASE 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
    static readonly SCANCODE_ALTERASE: number;
    /** 物理键位 SYSREQ 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
    static readonly SCANCODE_SYSREQ: number;
    /** 物理键位 CANCEL 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
    static readonly SCANCODE_CANCEL: number;
    /** 物理键位 CLEAR 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
    static readonly SCANCODE_CLEAR: number;
    /** 物理键位 PRIOR 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
    static readonly SCANCODE_PRIOR: number;
    /** 物理键位 RETURN2 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
    static readonly SCANCODE_RETURN2: number;
    /** 物理键位 SEPARATOR 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
    static readonly SCANCODE_SEPARATOR: number;
    /** 物理键位 OUT 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
    static readonly SCANCODE_OUT: number;
    /** 物理键位 OPER 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
    static readonly SCANCODE_OPER: number;
    /** 物理键位 CLEARAGAIN 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
    static readonly SCANCODE_CLEARAGAIN: number;
    /** 物理键位 CRSEL 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
    static readonly SCANCODE_CRSEL: number;
    /** 物理键位 EXSEL 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
    static readonly SCANCODE_EXSEL: number;
    /** 物理键位 KP 00 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
    static readonly SCANCODE_KP_00: number;
    /** 物理键位 KP 000 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
    static readonly SCANCODE_KP_000: number;
    /** 物理键位 THOUSANDSSEPARATOR 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
    static readonly SCANCODE_THOUSANDSSEPARATOR: number;
    /** 物理键位 DECIMALSEPARATOR 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
    static readonly SCANCODE_DECIMALSEPARATOR: number;
    /** 物理键位 CURRENCYUNIT 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
    static readonly SCANCODE_CURRENCYUNIT: number;
    /** 物理键位 CURRENCYSUBUNIT 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
    static readonly SCANCODE_CURRENCYSUBUNIT: number;
    /** 物理键位 KP LEFTPAREN 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
    static readonly SCANCODE_KP_LEFTPAREN: number;
    /** 物理键位 KP RIGHTPAREN 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
    static readonly SCANCODE_KP_RIGHTPAREN: number;
    /** 物理键位 KP LEFTBRACE 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
    static readonly SCANCODE_KP_LEFTBRACE: number;
    /** 物理键位 KP RIGHTBRACE 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
    static readonly SCANCODE_KP_RIGHTBRACE: number;
    /** 物理键位 KP TAB 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
    static readonly SCANCODE_KP_TAB: number;
    /** 物理键位 KP BACKSPACE 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
    static readonly SCANCODE_KP_BACKSPACE: number;
    /** 物理键位 KP A 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
    static readonly SCANCODE_KP_A: number;
    /** 物理键位 KP B 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
    static readonly SCANCODE_KP_B: number;
    /** 物理键位 KP C 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
    static readonly SCANCODE_KP_C: number;
    /** 物理键位 KP D 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
    static readonly SCANCODE_KP_D: number;
    /** 物理键位 KP E 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
    static readonly SCANCODE_KP_E: number;
    /** 物理键位 KP F 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
    static readonly SCANCODE_KP_F: number;
    /** 物理键位 KP XOR 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
    static readonly SCANCODE_KP_XOR: number;
    /** 物理键位 KP POWER 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
    static readonly SCANCODE_KP_POWER: number;
    /** 物理键位 KP PERCENT 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
    static readonly SCANCODE_KP_PERCENT: number;
    /** 物理键位 KP LESS 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
    static readonly SCANCODE_KP_LESS: number;
    /** 物理键位 KP GREATER 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
    static readonly SCANCODE_KP_GREATER: number;
    /** 物理键位 KP AMPERSAND 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
    static readonly SCANCODE_KP_AMPERSAND: number;
    /** 物理键位 KP DBLAMPERSAND 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
    static readonly SCANCODE_KP_DBLAMPERSAND: number;
    /** 物理键位 KP VERTICALBAR 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
    static readonly SCANCODE_KP_VERTICALBAR: number;
    /** 物理键位 KP DBLVERTICALBAR 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
    static readonly SCANCODE_KP_DBLVERTICALBAR: number;
    /** 物理键位 KP COLON 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
    static readonly SCANCODE_KP_COLON: number;
    /** 物理键位 KP HASH 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
    static readonly SCANCODE_KP_HASH: number;
    /** 物理键位 KP SPACE 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
    static readonly SCANCODE_KP_SPACE: number;
    /** 物理键位 KP AT 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
    static readonly SCANCODE_KP_AT: number;
    /** 物理键位 KP EXCLAM 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
    static readonly SCANCODE_KP_EXCLAM: number;
    /** 物理键位 KP MEMSTORE 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
    static readonly SCANCODE_KP_MEMSTORE: number;
    /** 物理键位 KP MEMRECALL 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
    static readonly SCANCODE_KP_MEMRECALL: number;
    /** 物理键位 KP MEMCLEAR 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
    static readonly SCANCODE_KP_MEMCLEAR: number;
    /** 物理键位 KP MEMADD 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
    static readonly SCANCODE_KP_MEMADD: number;
    /** 物理键位 KP MEMSUBTRACT 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
    static readonly SCANCODE_KP_MEMSUBTRACT: number;
    /** 物理键位 KP MEMMULTIPLY 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
    static readonly SCANCODE_KP_MEMMULTIPLY: number;
    /** 物理键位 KP MEMDIVIDE 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
    static readonly SCANCODE_KP_MEMDIVIDE: number;
    /** 物理键位 KP PLUSMINUS 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
    static readonly SCANCODE_KP_PLUSMINUS: number;
    /** 物理键位 KP CLEAR 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
    static readonly SCANCODE_KP_CLEAR: number;
    /** 物理键位 KP CLEARENTRY 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
    static readonly SCANCODE_KP_CLEARENTRY: number;
    /** 物理键位 KP BINARY 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
    static readonly SCANCODE_KP_BINARY: number;
    /** 物理键位 KP OCTAL 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
    static readonly SCANCODE_KP_OCTAL: number;
    /** 物理键位 KP DECIMAL 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
    static readonly SCANCODE_KP_DECIMAL: number;
    /** 物理键位 KP HEXADECIMAL 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
    static readonly SCANCODE_KP_HEXADECIMAL: number;
    /** 物理键位 LCTRL 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
    static readonly SCANCODE_LCTRL: number;
    /** 物理键位 LSHIFT 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
    static readonly SCANCODE_LSHIFT: number;
    /** 物理键位 LALT 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
    static readonly SCANCODE_LALT: number;
    /** 物理键位 LGUI 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
    static readonly SCANCODE_LGUI: number;
    /** 物理键位 RCTRL 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
    static readonly SCANCODE_RCTRL: number;
    /** 物理键位 RSHIFT 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
    static readonly SCANCODE_RSHIFT: number;
    /** 物理键位 RALT 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
    static readonly SCANCODE_RALT: number;
    /** 物理键位 RGUI 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
    static readonly SCANCODE_RGUI: number;
    /** 物理键位 MODE 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
    static readonly SCANCODE_MODE: number;
    /** 物理键位 AUDIONEXT 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
    static readonly SCANCODE_AUDIONEXT: number;
    /** 物理键位 AUDIOPREV 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
    static readonly SCANCODE_AUDIOPREV: number;
    /** 物理键位 AUDIOSTOP 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
    static readonly SCANCODE_AUDIOSTOP: number;
    /** 物理键位 AUDIOPLAY 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
    static readonly SCANCODE_AUDIOPLAY: number;
    /** 物理键位 AUDIOMUTE 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
    static readonly SCANCODE_AUDIOMUTE: number;
    /** 物理键位 MEDIASELECT 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
    static readonly SCANCODE_MEDIASELECT: number;
    /** 物理键位 WWW 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
    static readonly SCANCODE_WWW: number;
    /** 物理键位 MAIL 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
    static readonly SCANCODE_MAIL: number;
    /** 物理键位 CALCULATOR 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
    static readonly SCANCODE_CALCULATOR: number;
    /** 物理键位 COMPUTER 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
    static readonly SCANCODE_COMPUTER: number;
    /** 物理键位 AC SEARCH 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
    static readonly SCANCODE_AC_SEARCH: number;
    /** 物理键位 AC HOME 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
    static readonly SCANCODE_AC_HOME: number;
    /** 物理键位 AC BACK 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
    static readonly SCANCODE_AC_BACK: number;
    /** 物理键位 AC FORWARD 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
    static readonly SCANCODE_AC_FORWARD: number;
    /** 物理键位 AC STOP 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
    static readonly SCANCODE_AC_STOP: number;
    /** 物理键位 AC REFRESH 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
    static readonly SCANCODE_AC_REFRESH: number;
    /** 物理键位 AC BOOKMARKS 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
    static readonly SCANCODE_AC_BOOKMARKS: number;
    /** 物理键位 BRIGHTNESSDOWN 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
    static readonly SCANCODE_BRIGHTNESSDOWN: number;
    /** 物理键位 BRIGHTNESSUP 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
    static readonly SCANCODE_BRIGHTNESSUP: number;
    /** 物理键位 DISPLAYSWITCH 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
    static readonly SCANCODE_DISPLAYSWITCH: number;
    /** 物理键位 KBDILLUMTOGGLE 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
    static readonly SCANCODE_KBDILLUMTOGGLE: number;
    /** 物理键位 KBDILLUMDOWN 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
    static readonly SCANCODE_KBDILLUMDOWN: number;
    /** 物理键位 KBDILLUMUP 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
    static readonly SCANCODE_KBDILLUMUP: number;
    /** 物理键位 EJECT 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
    static readonly SCANCODE_EJECT: number;
    /** 物理键位 SLEEP 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
    static readonly SCANCODE_SLEEP: number;
    /** 物理键位 APP1 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
    static readonly SCANCODE_APP1: number;
    /** 物理键位 APP2 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
    static readonly SCANCODE_APP2: number;
}
/** 用于指定 hat position 的引擎常量。 */
export declare class HatPosition {
    private constructor();
    /** HatPosition 枚举中的 CENTER 取值。 */
    static readonly HAT_CENTER: number;
    /** HatPosition 枚举中的 UP 取值。 */
    static readonly HAT_UP: number;
    /** HatPosition 枚举中的 RIGHT 取值。 */
    static readonly HAT_RIGHT: number;
    /** HatPosition 枚举中的 DOWN 取值。 */
    static readonly HAT_DOWN: number;
    /** HatPosition 枚举中的 LEFT 取值。 */
    static readonly HAT_LEFT: number;
}
/** 用于指定 controller button 的引擎常量。 */
export declare class ControllerButton {
    private constructor();
    /** 手柄输入标识 BUTTON A，用于查询 JoystickState。 */
    static readonly CONTROLLER_BUTTON_A: number;
    /** 手柄输入标识 BUTTON B，用于查询 JoystickState。 */
    static readonly CONTROLLER_BUTTON_B: number;
    /** 手柄输入标识 BUTTON X，用于查询 JoystickState。 */
    static readonly CONTROLLER_BUTTON_X: number;
    /** 手柄输入标识 BUTTON Y，用于查询 JoystickState。 */
    static readonly CONTROLLER_BUTTON_Y: number;
    /** 手柄输入标识 BUTTON BACK，用于查询 JoystickState。 */
    static readonly CONTROLLER_BUTTON_BACK: number;
    /** 手柄输入标识 BUTTON GUIDE，用于查询 JoystickState。 */
    static readonly CONTROLLER_BUTTON_GUIDE: number;
    /** 手柄输入标识 BUTTON START，用于查询 JoystickState。 */
    static readonly CONTROLLER_BUTTON_START: number;
    /** 手柄输入标识 BUTTON LEFTSTICK，用于查询 JoystickState。 */
    static readonly CONTROLLER_BUTTON_LEFTSTICK: number;
    /** 手柄输入标识 BUTTON RIGHTSTICK，用于查询 JoystickState。 */
    static readonly CONTROLLER_BUTTON_RIGHTSTICK: number;
    /** 手柄输入标识 BUTTON LEFTSHOULDER，用于查询 JoystickState。 */
    static readonly CONTROLLER_BUTTON_LEFTSHOULDER: number;
    /** 手柄输入标识 BUTTON RIGHTSHOULDER，用于查询 JoystickState。 */
    static readonly CONTROLLER_BUTTON_RIGHTSHOULDER: number;
    /** 手柄输入标识 BUTTON DPAD UP，用于查询 JoystickState。 */
    static readonly CONTROLLER_BUTTON_DPAD_UP: number;
    /** 手柄输入标识 BUTTON DPAD DOWN，用于查询 JoystickState。 */
    static readonly CONTROLLER_BUTTON_DPAD_DOWN: number;
    /** 手柄输入标识 BUTTON DPAD LEFT，用于查询 JoystickState。 */
    static readonly CONTROLLER_BUTTON_DPAD_LEFT: number;
    /** 手柄输入标识 BUTTON DPAD RIGHT，用于查询 JoystickState。 */
    static readonly CONTROLLER_BUTTON_DPAD_RIGHT: number;
}
/** 用于指定 controller axis 的引擎常量。 */
export declare class ControllerAxis {
    private constructor();
    /** 手柄输入标识 AXIS LEFTX，用于查询 JoystickState。 */
    static readonly CONTROLLER_AXIS_LEFTX: number;
    /** 手柄输入标识 AXIS LEFTY，用于查询 JoystickState。 */
    static readonly CONTROLLER_AXIS_LEFTY: number;
    /** 手柄输入标识 AXIS RIGHTX，用于查询 JoystickState。 */
    static readonly CONTROLLER_AXIS_RIGHTX: number;
    /** 手柄输入标识 AXIS RIGHTY，用于查询 JoystickState。 */
    static readonly CONTROLLER_AXIS_RIGHTY: number;
    /** 手柄输入标识 AXIS TRIGGERLEFT，用于查询 JoystickState。 */
    static readonly CONTROLLER_AXIS_TRIGGERLEFT: number;
    /** 手柄输入标识 AXIS TRIGGERRIGHT，用于查询 JoystickState。 */
    static readonly CONTROLLER_AXIS_TRIGGERRIGHT: number;
}
/** 用于指定 JSON value type 的引擎常量。 */
export declare class JSONValueType {
    private constructor();
    /** JSONValueType 枚举中的 NULL 取值。 */
    static readonly JSON_NULL: number;
    /** JSONValueType 枚举中的 BOOL 取值。 */
    static readonly JSON_BOOL: number;
    /** JSONValueType 枚举中的 NUMBER 取值。 */
    static readonly JSON_NUMBER: number;
    /** JSONValueType 枚举中的 STRING 取值。 */
    static readonly JSON_STRING: number;
    /** JSONValueType 枚举中的 ARRAY 取值。 */
    static readonly JSON_ARRAY: number;
    /** JSONValueType 枚举中的 OBJECT 取值。 */
    static readonly JSON_OBJECT: number;
}
/** 用于指定 JSON number type 的引擎常量。 */
export declare class JSONNumberType {
    private constructor();
    /** JSONNumberType 枚举中的 NAN 取值。 */
    static readonly JSONNT_NAN: number;
    /** JSONNumberType 枚举中的 INT 取值。 */
    static readonly JSONNT_INT: number;
    /** JSONNumberType 枚举中的 UINT 取值。 */
    static readonly JSONNT_UINT: number;
    /** JSONNumberType 枚举中的 FLOAT DOUBLE 取值。 */
    static readonly JSONNT_FLOAT_DOUBLE: number;
}
/** 用于指定 kawaii physics bone forward axis 的引擎常量。 */
export declare class KawaiiPhysicsBoneForwardAxis {
    private constructor();
    /** Serialized as "X_Positive". */
    static readonly KAWAII_PHYSICS_BONE_FORWARD_X_POSITIVE: number;
    /** Serialized as "X_Negative". */
    static readonly KAWAII_PHYSICS_BONE_FORWARD_X_NEGATIVE: number;
    /** Serialized as "Y_Positive". */
    static readonly KAWAII_PHYSICS_BONE_FORWARD_Y_POSITIVE: number;
    /** Serialized as "Y_Negative". */
    static readonly KAWAII_PHYSICS_BONE_FORWARD_Y_NEGATIVE: number;
    /** Serialized as "Z_Positive". */
    static readonly KAWAII_PHYSICS_BONE_FORWARD_Z_POSITIVE: number;
    /** Serialized as "Z_Negative". */
    static readonly KAWAII_PHYSICS_BONE_FORWARD_Z_NEGATIVE: number;
}
/** 用于指定 kawaii physics planar constraint 的引擎常量。 */
export declare class KawaiiPhysicsPlanarConstraint {
    private constructor();
    /** Serialized as "None". */
    static readonly KAWAII_PHYSICS_PLANAR_CONSTRAINT_NONE: number;
    /** Serialized as "X". */
    static readonly KAWAII_PHYSICS_PLANAR_CONSTRAINT_X: number;
    /** Serialized as "Y". */
    static readonly KAWAII_PHYSICS_PLANAR_CONSTRAINT_Y: number;
    /** Serialized as "Z". */
    static readonly KAWAII_PHYSICS_PLANAR_CONSTRAINT_Z: number;
}
/** 用于指定 kawaii physics spherical limit type 的引擎常量。 */
export declare class KawaiiPhysicsSphericalLimitType {
    private constructor();
    /** Serialized as "Outer". */
    static readonly KAWAII_PHYSICS_SPHERICAL_LIMIT_OUTER: number;
    /** Serialized as "Inner". */
    static readonly KAWAII_PHYSICS_SPHERICAL_LIMIT_INNER: number;
}
/** 用于指定 kawaii physics simulation space 的引擎常量。 */
export declare class KawaiiPhysicsSimulationSpace {
    private constructor();
    /** Serialized as "ComponentSpace". */
    static readonly KAWAII_PHYSICS_SIMULATION_COMPONENT_SPACE: number;
    /** Serialized as "WorldSpace". */
    static readonly KAWAII_PHYSICS_SIMULATION_WORLD_SPACE: number;
    /** Serialized as "BaseBoneSpace". */
    static readonly KAWAII_PHYSICS_SIMULATION_BASE_BONE_SPACE: number;
}
/** 用于指定 kawaii physics XPBD compliance type 的引擎常量。 */
export declare class KawaiiPhysicsXPBDComplianceType {
    private constructor();
    /** Serialized as "Concrete". */
    static readonly KAWAII_PHYSICS_XPBD_COMPLIANCE_CONCRETE: number;
    /** Serialized as "Wood". */
    static readonly KAWAII_PHYSICS_XPBD_COMPLIANCE_WOOD: number;
    /** Serialized as "Leather". */
    static readonly KAWAII_PHYSICS_XPBD_COMPLIANCE_LEATHER: number;
    /** Serialized as "Tendon". */
    static readonly KAWAII_PHYSICS_XPBD_COMPLIANCE_TENDON: number;
    /** Serialized as "Rubber". */
    static readonly KAWAII_PHYSICS_XPBD_COMPLIANCE_RUBBER: number;
    /** Serialized as "Muscle". */
    static readonly KAWAII_PHYSICS_XPBD_COMPLIANCE_MUSCLE: number;
    /** Serialized as "Fat". */
    static readonly KAWAII_PHYSICS_XPBD_COMPLIANCE_FAT: number;
}
/** 用于指定 kawaii physics sync bone direction 的引擎常量。 */
export declare class KawaiiPhysicsSyncBoneDirection {
    private constructor();
    /** Serialized as "Both". */
    static readonly KAWAII_PHYSICS_SYNC_BONE_DIRECTION_BOTH: number;
    /** Serialized as "Positive". */
    static readonly KAWAII_PHYSICS_SYNC_BONE_DIRECTION_POSITIVE: number;
    /** Serialized as "Negative". */
    static readonly KAWAII_PHYSICS_SYNC_BONE_DIRECTION_NEGATIVE: number;
    /** Serialized as "None". */
    static readonly KAWAII_PHYSICS_SYNC_BONE_DIRECTION_NONE: number;
}
/** 用于指定 light type 的引擎常量。 */
export declare class LightType {
    private constructor();
    /** LightType 枚举中的 DIRECTIONAL 取值。 */
    static readonly LIGHT_DIRECTIONAL: number;
    /** LightType 枚举中的 SPOT 取值。 */
    static readonly LIGHT_SPOT: number;
    /** LightType 枚举中的 POINT 取值。 */
    static readonly LIGHT_POINT: number;
    /** LightType 枚举中的 RECT 取值。 */
    static readonly LIGHT_RECT: number;
}
/** 用于指定 highlight mode 的引擎常量。 */
export declare class HighlightMode {
    private constructor();
    /** HighlightMode 枚举中的 NEVER 取值。 */
    static readonly HM_NEVER: number;
    /** HighlightMode 枚举中的 FOCUS 取值。 */
    static readonly HM_FOCUS: number;
    /** HighlightMode 枚举中的 ALWAYS 取值。 */
    static readonly HM_ALWAYS: number;
}
/** 日志级别，可传给 Log.instance.Write 和日志级别设置方法。 */
export declare class LogLevel {
    private constructor();
    /** 日志级别 TRACE，用于设置记录阈值。 */
    static readonly LOG_TRACE: number;
    /** 日志级别 DEBUG，用于设置记录阈值。 */
    static readonly LOG_DEBUG: number;
    /** 日志级别 INFO，用于设置记录阈值。 */
    static readonly LOG_INFO: number;
    /** 日志级别 WARNING，用于设置记录阈值。 */
    static readonly LOG_WARNING: number;
    /** 日志级别 ERROR，用于设置记录阈值。 */
    static readonly LOG_ERROR: number;
    /** 日志级别 NONE，用于设置记录阈值。 */
    static readonly LOG_NONE: number;
}
/** 用于指定 intersection 的引擎常量。 */
export declare class Intersection {
    private constructor();
    /** Intersection 枚举中的 OUTSIDE 取值。 */
    static readonly OUTSIDE: number;
    /** Intersection 枚举中的 INTERSECTS 取值。 */
    static readonly INTERSECTS: number;
    /** Intersection 枚举中的 INSIDE 取值。 */
    static readonly INSIDE: number;
}
/** 常用数学常量、精度阈值和角度换算系数。 */
export declare class MathConstants {
    private constructor();
    /** 数学常量 PI。 */
    static readonly M_PI: number;
    /** 数学常量 HALF PI。 */
    static readonly M_HALF_PI: number;
    /** 数学常量 MIN INT。 */
    static readonly M_MIN_INT: number;
    /** 数学常量 MAX INT。 */
    static readonly M_MAX_INT: number;
    /** 数学常量 MIN UNSIGNED。 */
    static readonly M_MIN_UNSIGNED: number;
    /** 数学常量 MAX UNSIGNED。 */
    static readonly M_MAX_UNSIGNED: number;
    /** 数学常量 EPSILON。 */
    static readonly M_EPSILON: number;
    /** 数学常量 LARGE EPSILON。 */
    static readonly M_LARGE_EPSILON: number;
    /** 数学常量 MIN NEARCLIP。 */
    static readonly M_MIN_NEARCLIP: number;
    /** 数学常量 MAX FOV。 */
    static readonly M_MAX_FOV: number;
    /** 数学常量 LARGE VALUE。 */
    static readonly M_LARGE_VALUE: number;
    /** 数学常量 INFINITY。 */
    static readonly M_INFINITY: number;
    /** 数学常量 DEGTORAD。 */
    static readonly M_DEGTORAD: number;
    /** 数学常量 DEGTORAD 2。 */
    static readonly M_DEGTORAD_2: number;
    /** 数学常量 RADTODEG。 */
    static readonly M_RADTODEG: number;
}
/** 用于指定 NV gsize method 的引擎常量。 */
export declare class NVGsizeMethod {
    private constructor();
    /** NVGsizeMethod 枚举中的 SIZE PIXEL 取值。 */
    static readonly NVG_SIZE_PIXEL: number;
    /** NVGsizeMethod 枚举中的 SIZE CHAR 取值。 */
    static readonly NVG_SIZE_CHAR: number;
}
/** 用于指定 NV gtext scale mode 的引擎常量。 */
export declare class NVGtextScaleMode {
    private constructor();
    /** NVGtextScaleMode 枚举中的 TEXT SCALE FULL 取值。 */
    static readonly NVG_TEXT_SCALE_FULL: number;
    /** NVGtextScaleMode 枚举中的 TEXT SCALE DPR ONLY 取值。 */
    static readonly NVG_TEXT_SCALE_DPR_ONLY: number;
}
/** 用于指定 NV gwinding 的引擎常量。 */
export declare class NVGwinding {
    private constructor();
    /** NVGwinding 枚举中的 CCW 取值。 */
    static readonly NVG_CCW: number;
    /** NVGwinding 枚举中的 CW 取值。 */
    static readonly NVG_CW: number;
}
/** 用于指定 NV gsolidity 的引擎常量。 */
export declare class NVGsolidity {
    private constructor();
    /** NVGsolidity 枚举中的 SOLID 取值。 */
    static readonly NVG_SOLID: number;
    /** NVGsolidity 枚举中的 HOLE 取值。 */
    static readonly NVG_HOLE: number;
}
/** 用于指定 NV gline cap 的引擎常量。 */
export declare class NVGlineCap {
    private constructor();
    /** NVGlineCap 枚举中的 BUTT 取值。 */
    static readonly NVG_BUTT: number;
    /** NVGlineCap 枚举中的 ROUND 取值。 */
    static readonly NVG_ROUND: number;
    /** NVGlineCap 枚举中的 SQUARE 取值。 */
    static readonly NVG_SQUARE: number;
    /** NVGlineCap 枚举中的 BEVEL 取值。 */
    static readonly NVG_BEVEL: number;
    /** NVGlineCap 枚举中的 MITER 取值。 */
    static readonly NVG_MITER: number;
}
/** 用于指定 NV galign 的引擎常量。 */
export declare class NVGalign {
    private constructor();
    /** NVGalign 枚举中的 ALIGN LEFT 取值。 */
    static readonly NVG_ALIGN_LEFT: number;
    /** NVGalign 枚举中的 ALIGN CENTER 取值。 */
    static readonly NVG_ALIGN_CENTER: number;
    /** NVGalign 枚举中的 ALIGN RIGHT 取值。 */
    static readonly NVG_ALIGN_RIGHT: number;
    /** NVGalign 枚举中的 ALIGN CENTER VISUAL 取值。 */
    static readonly NVG_ALIGN_CENTER_VISUAL: number;
    /** NVGalign 枚举中的 ALIGN TOP 取值。 */
    static readonly NVG_ALIGN_TOP: number;
    /** NVGalign 枚举中的 ALIGN MIDDLE 取值。 */
    static readonly NVG_ALIGN_MIDDLE: number;
    /** NVGalign 枚举中的 ALIGN BOTTOM 取值。 */
    static readonly NVG_ALIGN_BOTTOM: number;
    /** NVGalign 枚举中的 ALIGN BASELINE 取值。 */
    static readonly NVG_ALIGN_BASELINE: number;
}
/** 用于指定 NV gblend factor 的引擎常量。 */
export declare class NVGblendFactor {
    private constructor();
    /** NVGblendFactor 枚举中的 ZERO 取值。 */
    static readonly NVG_ZERO: number;
    /** NVGblendFactor 枚举中的 ONE 取值。 */
    static readonly NVG_ONE: number;
    /** NVGblendFactor 枚举中的 SRC COLOR 取值。 */
    static readonly NVG_SRC_COLOR: number;
    /** NVGblendFactor 枚举中的 ONE MINUS SRC COLOR 取值。 */
    static readonly NVG_ONE_MINUS_SRC_COLOR: number;
    /** NVGblendFactor 枚举中的 DST COLOR 取值。 */
    static readonly NVG_DST_COLOR: number;
    /** NVGblendFactor 枚举中的 ONE MINUS DST COLOR 取值。 */
    static readonly NVG_ONE_MINUS_DST_COLOR: number;
    /** NVGblendFactor 枚举中的 SRC ALPHA 取值。 */
    static readonly NVG_SRC_ALPHA: number;
    /** NVGblendFactor 枚举中的 ONE MINUS SRC ALPHA 取值。 */
    static readonly NVG_ONE_MINUS_SRC_ALPHA: number;
    /** NVGblendFactor 枚举中的 DST ALPHA 取值。 */
    static readonly NVG_DST_ALPHA: number;
    /** NVGblendFactor 枚举中的 ONE MINUS DST ALPHA 取值。 */
    static readonly NVG_ONE_MINUS_DST_ALPHA: number;
    /** NVGblendFactor 枚举中的 SRC ALPHA SATURATE 取值。 */
    static readonly NVG_SRC_ALPHA_SATURATE: number;
}
/** 用于指定 NV gcomposite operation 的引擎常量。 */
export declare class NVGcompositeOperation {
    private constructor();
    /** NVGcompositeOperation 枚举中的 SOURCE OVER 取值。 */
    static readonly NVG_SOURCE_OVER: number;
    /** NVGcompositeOperation 枚举中的 SOURCE IN 取值。 */
    static readonly NVG_SOURCE_IN: number;
    /** NVGcompositeOperation 枚举中的 SOURCE OUT 取值。 */
    static readonly NVG_SOURCE_OUT: number;
    /** NVGcompositeOperation 枚举中的 ATOP 取值。 */
    static readonly NVG_ATOP: number;
    /** NVGcompositeOperation 枚举中的 DESTINATION OVER 取值。 */
    static readonly NVG_DESTINATION_OVER: number;
    /** NVGcompositeOperation 枚举中的 DESTINATION IN 取值。 */
    static readonly NVG_DESTINATION_IN: number;
    /** NVGcompositeOperation 枚举中的 DESTINATION OUT 取值。 */
    static readonly NVG_DESTINATION_OUT: number;
    /** NVGcompositeOperation 枚举中的 DESTINATION ATOP 取值。 */
    static readonly NVG_DESTINATION_ATOP: number;
    /** NVGcompositeOperation 枚举中的 LIGHTER 取值。 */
    static readonly NVG_LIGHTER: number;
    /** NVGcompositeOperation 枚举中的 COPY 取值。 */
    static readonly NVG_COPY: number;
    /** NVGcompositeOperation 枚举中的 XOR 取值。 */
    static readonly NVG_XOR: number;
}
/** 用于指定 NV gimage flags 的引擎常量。 */
export declare class NVGimageFlags {
    private constructor();
    /** NVGimageFlags 枚举中的 IMAGE GENERATE MIPMAPS 取值。 */
    static readonly NVG_IMAGE_GENERATE_MIPMAPS: number;
    /** NVGimageFlags 枚举中的 IMAGE REPEATX 取值。 */
    static readonly NVG_IMAGE_REPEATX: number;
    /** NVGimageFlags 枚举中的 IMAGE REPEATY 取值。 */
    static readonly NVG_IMAGE_REPEATY: number;
    /** NVGimageFlags 枚举中的 IMAGE FLIPY 取值。 */
    static readonly NVG_IMAGE_FLIPY: number;
    /** NVGimageFlags 枚举中的 IMAGE PREMULTIPLIED 取值。 */
    static readonly NVG_IMAGE_PREMULTIPLIED: number;
    /** NVGimageFlags 枚举中的 IMAGE NEAREST 取值。 */
    static readonly NVG_IMAGE_NEAREST: number;
}
/** 用于指定 NVG color space 的引擎常量。 */
export declare class NVGColorSpace {
    private constructor();
    /** NVGColorSpace 枚举中的 COLOR GAMMA 取值。 */
    static readonly NVG_COLOR_GAMMA: number;
    /** NVGColorSpace 枚举中的 COLOR LINEAR 取值。 */
    static readonly NVG_COLOR_LINEAR: number;
}
/** 用于指定 navmesh partition type 的引擎常量。 */
export declare class NavmeshPartitionType {
    private constructor();
    /** NavmeshPartitionType 枚举中的 PARTITION WATERSHED 取值。 */
    static readonly NAVMESH_PARTITION_WATERSHED: number;
    /** NavmeshPartitionType 枚举中的 PARTITION MONOTONE 取值。 */
    static readonly NAVMESH_PARTITION_MONOTONE: number;
}
/** 用于指定 network defaults 的引擎常量。 */
export declare class NetworkDefaults {
    private constructor();
    /** boolean 枚举中的 AUTO SEND IDENTITY 取值。 */
    static readonly NETWORK_AUTO_SEND_IDENTITY: boolean;
}
/** 指定节点或组件是否参与网络复制。 */
export declare class CreateMode {
    private constructor();
    /** 创建参与网络复制的节点或组件。 */
    static readonly REPLICATED: number;
    /** 只在本端创建节点或组件，不参与网络同步。 */
    static readonly LOCAL: number;
}
/** 指定位置和旋转的参考坐标系。 */
export declare class TransformSpace {
    private constructor();
    /** 以节点自身的坐标轴解释变换。 */
    static readonly TS_LOCAL: number;
    /** 以父节点的坐标轴解释变换。 */
    static readonly TS_PARENT: number;
    /** 以世界坐标轴解释变换。 */
    static readonly TS_WORLD: number;
}
/** 用于指定 wrap mode 的引擎常量。 */
export declare class WrapMode {
    private constructor();
    /** WrapMode 枚举中的 LOOP 取值。 */
    static readonly WM_LOOP: number;
    /** WrapMode 枚举中的 ONCE 取值。 */
    static readonly WM_ONCE: number;
    /** WrapMode 枚举中的 CLAMP 取值。 */
    static readonly WM_CLAMP: number;
}
/** 用于指定 ray query level 的引擎常量。 */
export declare class RayQueryLevel {
    private constructor();
    /** RayQueryLevel 枚举中的 AABB 取值。 */
    static readonly RAY_AABB: number;
    /** RayQueryLevel 枚举中的 OBB 取值。 */
    static readonly RAY_OBB: number;
    /** RayQueryLevel 枚举中的 TRIANGLE 取值。 */
    static readonly RAY_TRIANGLE: number;
    /** RayQueryLevel 枚举中的 TRIANGLE UV 取值。 */
    static readonly RAY_TRIANGLE_UV: number;
    /** RayQueryLevel 枚举中的 CONVEXHULL 取值。 */
    static readonly RAY_CONVEXHULL: number;
}
/** 用于指定 package IO mode 的引擎常量。 */
export declare class PackageIOMode {
    private constructor();
    /** PackageIOMode 枚举中的 AUTO CLOSE 取值。 */
    static readonly PACKAGE_AUTO_CLOSE: number;
    /** PackageIOMode 枚举中的 HOLDING 取值。 */
    static readonly PACKAGE_HOLDING: number;
    /** Maximum package iomode. */
    static readonly MAX_PACKAGE_IOMODE: number;
}
/** 用于指定 paint blend mode 的引擎常量。 */
export declare class PaintBlendMode {
    private constructor();
    /** PaintBlendMode 枚举中的 BLEND REPLACE 取值。 */
    static readonly PAINT_BLEND_REPLACE: number;
    /** PaintBlendMode 枚举中的 BLEND ADD 取值。 */
    static readonly PAINT_BLEND_ADD: number;
    /** PaintBlendMode 枚举中的 BLEND ERASE 取值。 */
    static readonly PAINT_BLEND_ERASE: number;
}
/** 用于指定 anim param type 的引擎常量。 */
export declare class AnimParamType {
    private constructor();
    /** AnimParamType 枚举中的 PARAM FLOAT 取值。 */
    static readonly ANIM_PARAM_FLOAT: number;
    /** AnimParamType 枚举中的 PARAM INT 取值。 */
    static readonly ANIM_PARAM_INT: number;
    /** AnimParamType 枚举中的 PARAM BOOL 取值。 */
    static readonly ANIM_PARAM_BOOL: number;
    /** AnimParamType 枚举中的 PARAM TRIGGER 取值。 */
    static readonly ANIM_PARAM_TRIGGER: number;
}
/** 用于指定 emitter type 的引擎常量。 */
export declare class EmitterType {
    private constructor();
    /** EmitterType 枚举中的 SPHERE 取值。 */
    static readonly EMITTER_SPHERE: number;
    /** EmitterType 枚举中的 BOX 取值。 */
    static readonly EMITTER_BOX: number;
}
/** 用于指定 emitter type2D 的引擎常量。 */
export declare class EmitterType2D {
    private constructor();
    /** EmitterType2D 枚举中的 TYPE GRAVITY 取值。 */
    static readonly EMITTER_TYPE_GRAVITY: number;
    /** EmitterType2D 枚举中的 TYPE RADIAL 取值。 */
    static readonly EMITTER_TYPE_RADIAL: number;
}
/** 用于指定 render command type 的引擎常量。 */
export declare class RenderCommandType {
    private constructor();
    /** RenderCommandType 枚举中的 NONE 取值。 */
    static readonly CMD_NONE: number;
    /** RenderCommandType 枚举中的 CLEAR 取值。 */
    static readonly CMD_CLEAR: number;
    /** RenderCommandType 枚举中的 SCENEPASS 取值。 */
    static readonly CMD_SCENEPASS: number;
    /** RenderCommandType 枚举中的 QUAD 取值。 */
    static readonly CMD_QUAD: number;
    /** RenderCommandType 枚举中的 FORWARDLIGHTS 取值。 */
    static readonly CMD_FORWARDLIGHTS: number;
    /** RenderCommandType 枚举中的 LIGHTVOLUMES 取值。 */
    static readonly CMD_LIGHTVOLUMES: number;
    /** RenderCommandType 枚举中的 RENDERUI 取值。 */
    static readonly CMD_RENDERUI: number;
    /** RenderCommandType 枚举中的 SENDEVENT 取值。 */
    static readonly CMD_SENDEVENT: number;
    /** RenderCommandType 枚举中的 GBUFFERPOSTPROCESS 取值。 */
    static readonly CMD_GBUFFERPOSTPROCESS: number;
    /** RenderCommandType 枚举中的 VOLUMETRIC CLOUD 取值。 */
    static readonly CMD_VOLUMETRIC_CLOUD: number;
    /** RenderCommandType 枚举中的 VOLUMETRIC CLOUD SHADOW 取值。 */
    static readonly CMD_VOLUMETRIC_CLOUD_SHADOW: number;
    /** RenderCommandType 枚举中的 VOLUMETRIC CLOUD TEMPORAL 取值。 */
    static readonly CMD_VOLUMETRIC_CLOUD_TEMPORAL: number;
    /** RenderCommandType 枚举中的 VOLUMETRIC CLOUD SKY AO 取值。 */
    static readonly CMD_VOLUMETRIC_CLOUD_SKY_AO: number;
    /** RenderCommandType 枚举中的 SKY ATMOSPHERE 取值。 */
    static readonly CMD_SKY_ATMOSPHERE: number;
    /** RenderCommandType 枚举中的 SKY ATMOSPHERE VIEW 取值。 */
    static readonly CMD_SKY_ATMOSPHERE_VIEW: number;
    /** RenderCommandType 枚举中的 LIGHT FUNCTION 取值。 */
    static readonly CMD_LIGHT_FUNCTION: number;
    /** RenderCommandType 枚举中的 VOLUMETRIC CLOUD COMPOSE 取值。 */
    static readonly CMD_VOLUMETRIC_CLOUD_COMPOSE: number;
}
/** 用于指定 render command sort mode 的引擎常量。 */
export declare class RenderCommandSortMode {
    private constructor();
    /** RenderCommandSortMode 枚举中的 FRONTTOBACK 取值。 */
    static readonly SORT_FRONTTOBACK: number;
    /** RenderCommandSortMode 枚举中的 BACKTOFRONT 取值。 */
    static readonly SORT_BACKTOFRONT: number;
}
/** 用于指定 render command role 的引擎常量。 */
export declare class RenderCommandRole {
    private constructor();
    /** RenderCommandRole 枚举中的 ROLE NONE 取值。 */
    static readonly RP_ROLE_NONE: number;
    /** RenderCommandRole 枚举中的 ROLE TAA RESOLVE 取值。 */
    static readonly RP_ROLE_TAA_RESOLVE: number;
    /** RenderCommandRole 枚举中的 ROLE CAMERA MOTION 取值。 */
    static readonly RP_ROLE_CAMERA_MOTION: number;
    /** RenderCommandRole 枚举中的 ROLE OBJECT MOTION 取值。 */
    static readonly RP_ROLE_OBJECT_MOTION: number;
    /** RenderCommandRole 枚举中的 ROLE COMPUTE SSAO 取值。 */
    static readonly RP_ROLE_COMPUTE_SSAO: number;
    /** RenderCommandRole 枚举中的 ROLE VDM DEPTH 取值。 */
    static readonly RP_ROLE_VDM_DEPTH: number;
    /** RenderCommandRole 枚举中的 ROLE GBUFFER 取值。 */
    static readonly RP_ROLE_GBUFFER: number;
    /** RenderCommandRole 枚举中的 ROLE SCENE DEPTH HISTORY 取值。 */
    static readonly RP_ROLE_SCENE_DEPTH_HISTORY: number;
    /** RenderCommandRole 枚举中的 ROLE WATERLINE 取值。 */
    static readonly RP_ROLE_WATERLINE: number;
    /** RenderCommandRole 枚举中的 ROLE REFLECTION HISTORY 取值。 */
    static readonly RP_ROLE_REFLECTION_HISTORY: number;
}
/** 用于指定 temporal shadow contract 的引擎常量。 */
export declare class TemporalShadowContract {
    private constructor();
    /** TemporalShadowContract 枚举中的 SHADOW CONTRACT NONE 取值。 */
    static readonly TEMPORAL_SHADOW_CONTRACT_NONE: number;
    /** TemporalShadowContract 枚举中的 SHADOW CONTRACT DEFERRED V1 取值。 */
    static readonly TEMPORAL_SHADOW_CONTRACT_DEFERRED_V1: number;
}
/** 用于指定 render path input type 的引擎常量。 */
export declare class RenderPathInputType {
    private constructor();
    /** RenderPathInputType 枚举中的 INPUT TEXTURE 取值。 */
    static readonly RP_INPUT_TEXTURE: number;
    /** RenderPathInputType 枚举中的 INPUT TEXTURE2D 取值。 */
    static readonly RP_INPUT_TEXTURE2D: number;
    /** RenderPathInputType 枚举中的 INPUT TEXTURE3D 取值。 */
    static readonly RP_INPUT_TEXTURE3D: number;
    /** RenderPathInputType 枚举中的 INPUT TEXTURECUBE 取值。 */
    static readonly RP_INPUT_TEXTURECUBE: number;
    /** RenderPathInputType 枚举中的 INPUT TEXTURE2DARRAY 取值。 */
    static readonly RP_INPUT_TEXTURE2DARRAY: number;
}
/** 用于指定 render target size mode 的引擎常量。 */
export declare class RenderTargetSizeMode {
    private constructor();
    /** RenderTargetSizeMode 枚举中的 ABSOLUTE 取值。 */
    static readonly SIZE_ABSOLUTE: number;
    /** RenderTargetSizeMode 枚举中的 VIEWPORTDIVISOR 取值。 */
    static readonly SIZE_VIEWPORTDIVISOR: number;
    /** RenderTargetSizeMode 枚举中的 VIEWPORTMULTIPLIER 取值。 */
    static readonly SIZE_VIEWPORTMULTIPLIER: number;
}
/** 用于指定 trail type 的引擎常量。 */
export declare class TrailType {
    private constructor();
    /** TrailType 枚举中的 FACE CAMERA 取值。 */
    static readonly TT_FACE_CAMERA: number;
    /** TrailType 枚举中的 BONE 取值。 */
    static readonly TT_BONE: number;
}
/** 用于指定 collision event mode 的引擎常量。 */
export declare class CollisionEventMode {
    private constructor();
    /** CollisionEventMode 枚举中的 NEVER 取值。 */
    static readonly COLLISION_NEVER: number;
    /** CollisionEventMode 枚举中的 ACTIVE 取值。 */
    static readonly COLLISION_ACTIVE: number;
    /** CollisionEventMode 枚举中的 ALWAYS 取值。 */
    static readonly COLLISION_ALWAYS: number;
}
/** 用于指定 body type2D 的引擎常量。 */
export declare class BodyType2D {
    private constructor();
    /** BodyType2D 枚举中的 STATIC 取值。 */
    static readonly BT_STATIC: number;
    /** BodyType2D 枚举中的 KINEMATIC 取值。 */
    static readonly BT_KINEMATIC: number;
    /** BodyType2D 枚举中的 DYNAMIC 取值。 */
    static readonly BT_DYNAMIC: number;
}
/** 用于指定 load mode 的引擎常量。 */
export declare class LoadMode {
    private constructor();
    /** LoadMode 枚举中的 RESOURCES ONLY 取值。 */
    static readonly LOAD_RESOURCES_ONLY: number;
    /** LoadMode 枚举中的 SCENE 取值。 */
    static readonly LOAD_SCENE: number;
    /** LoadMode 枚举中的 SCENE AND RESOURCES 取值。 */
    static readonly LOAD_SCENE_AND_RESOURCES: number;
}
/** 本地节点和网络复制节点的编号范围。 */
export declare class SceneId {
    private constructor();
    /** First replicated id constant for Scene. */
    static readonly FIRST_REPLICATED_ID: number;
    /** Last replicated id constant for Scene. */
    static readonly LAST_REPLICATED_ID: number;
    /** First local id constant for Scene. */
    static readonly FIRST_LOCAL_ID: number;
    /** Last local id constant for Scene. */
    static readonly LAST_LOCAL_ID: number;
}
/** 用于指定 sky atmosphere transform mode 的引擎常量。 */
export declare class SkyAtmosphereTransformMode {
    private constructor();
    /** SkyAtmosphereTransformMode 枚举中的 TOP AT WORLD ORIGIN 取值。 */
    static readonly ATMOSPHERE_TOP_AT_WORLD_ORIGIN: number;
    /** SkyAtmosphereTransformMode 枚举中的 TOP AT COMPONENT 取值。 */
    static readonly ATMOSPHERE_TOP_AT_COMPONENT: number;
    /** SkyAtmosphereTransformMode 枚举中的 CENTER AT COMPONENT 取值。 */
    static readonly ATMOSPHERE_CENTER_AT_COMPONENT: number;
}
/** 用于指定 sky capture update mode 的引擎常量。 */
export declare class SkyCaptureUpdateMode {
    private constructor();
    /** SkyCaptureUpdateMode 枚举中的 CAPTURE MANUAL 取值。 */
    static readonly SKY_CAPTURE_MANUAL: number;
    /** SkyCaptureUpdateMode 枚举中的 CAPTURE ON CHANGE 取值。 */
    static readonly SKY_CAPTURE_ON_CHANGE: number;
    /** SkyCaptureUpdateMode 枚举中的 CAPTURE CONTINUOUS 取值。 */
    static readonly SKY_CAPTURE_CONTINUOUS: number;
}
/** 用于指定 sky capture source 的引擎常量。 */
export declare class SkyCaptureSource {
    private constructor();
    /** SkyCaptureSource 枚举中的 CAPTURE SKYBOX 取值。 */
    static readonly SKY_CAPTURE_SKYBOX: number;
    /** SkyCaptureSource 枚举中的 CAPTURE ATMOSPHERE 取值。 */
    static readonly SKY_CAPTURE_ATMOSPHERE: number;
}
/** 用于指定 sound distance model 的引擎常量。 */
export declare class SoundDistanceModel {
    private constructor();
    /** SoundDistanceModel 枚举中的 LINEAR 取值。 */
    static readonly DISTANCE_LINEAR: number;
    /** SoundDistanceModel 枚举中的 INVERSE 取值。 */
    static readonly DISTANCE_INVERSE: number;
    /** SoundDistanceModel 枚举中的 EXPONENTIAL 取值。 */
    static readonly DISTANCE_EXPONENTIAL: number;
}
/** 用于指定 sound panning model 的引擎常量。 */
export declare class SoundPanningModel {
    private constructor();
    /** SoundPanningModel 枚举中的 LINEAR 取值。 */
    static readonly PANNING_LINEAR: number;
    /** SoundPanningModel 枚举中的 EQUAL POWER 取值。 */
    static readonly PANNING_EQUAL_POWER: number;
}
/** 用于指定 interpolation mode 的引擎常量。 */
export declare class InterpolationMode {
    private constructor();
    /** InterpolationMode 枚举中的 CURVE 取值。 */
    static readonly BEZIER_CURVE: number;
    /** InterpolationMode 枚举中的 ROM CURVE 取值。 */
    static readonly CATMULL_ROM_CURVE: number;
    /** InterpolationMode 枚举中的 CURVE 取值。 */
    static readonly LINEAR_CURVE: number;
    /** InterpolationMode 枚举中的 ROM FULL CURVE 取值。 */
    static readonly CATMULL_ROM_FULL_CURVE: number;
}
/** 用于指定 pass lighting mode 的引擎常量。 */
export declare class PassLightingMode {
    private constructor();
    /** PassLightingMode 枚举中的 UNLIT 取值。 */
    static readonly LIGHTING_UNLIT: number;
    /** PassLightingMode 枚举中的 PERVERTEX 取值。 */
    static readonly LIGHTING_PERVERTEX: number;
    /** PassLightingMode 枚举中的 PERPIXEL 取值。 */
    static readonly LIGHTING_PERPIXEL: number;
}
/** 用于指定 text effect 的引擎常量。 */
export declare class TextEffect {
    private constructor();
    /** TextEffect 枚举中的 NONE 取值。 */
    static readonly TE_NONE: number;
    /** TextEffect 枚举中的 SHADOW 取值。 */
    static readonly TE_SHADOW: number;
    /** TextEffect 枚举中的 STROKE 取值。 */
    static readonly TE_STROKE: number;
}
/** 用于指定 orientation2D 的引擎常量。 */
export declare class Orientation2D {
    private constructor();
    /** Orientation2D 枚举中的 ORTHOGONAL 取值。 */
    static readonly O_ORTHOGONAL: number;
    /** Orientation2D 枚举中的 ISOMETRIC 取值。 */
    static readonly O_ISOMETRIC: number;
    /** Orientation2D 枚举中的 STAGGERED 取值。 */
    static readonly O_STAGGERED: number;
    /** Orientation2D 枚举中的 HEXAGONAL 取值。 */
    static readonly O_HEXAGONAL: number;
}
/** 用于指定 tile map layer type2D 的引擎常量。 */
export declare class TileMapLayerType2D {
    private constructor();
    /** TileMapLayerType2D 枚举中的 TILE LAYER 取值。 */
    static readonly LT_TILE_LAYER: number;
    /** TileMapLayerType2D 枚举中的 OBJECT GROUP 取值。 */
    static readonly LT_OBJECT_GROUP: number;
    /** TileMapLayerType2D 枚举中的 IMAGE LAYER 取值。 */
    static readonly LT_IMAGE_LAYER: number;
    /** TileMapLayerType2D 枚举中的 INVALID 取值。 */
    static readonly LT_INVALID: number;
}
/** 用于指定 tile map object type2D 的引擎常量。 */
export declare class TileMapObjectType2D {
    private constructor();
    /** TileMapObjectType2D 枚举中的 RECTANGLE 取值。 */
    static readonly OT_RECTANGLE: number;
    /** TileMapObjectType2D 枚举中的 ELLIPSE 取值。 */
    static readonly OT_ELLIPSE: number;
    /** TileMapObjectType2D 枚举中的 POLYGON 取值。 */
    static readonly OT_POLYGON: number;
    /** TileMapObjectType2D 枚举中的 POLYLINE 取值。 */
    static readonly OT_POLYLINE: number;
    /** TileMapObjectType2D 枚举中的 TILE 取值。 */
    static readonly OT_TILE: number;
    /** TileMapObjectType2D 枚举中的 INVALID 取值。 */
    static readonly OT_INVALID: number;
}
/** 用于指定 tile flip 的引擎常量。 */
export declare class TileFlip {
    private constructor();
    /** Flip horizontal constant for TileMapDefs2D. */
    static readonly FLIP_HORIZONTAL: number;
    /** Flip vertical constant for TileMapDefs2D. */
    static readonly FLIP_VERTICAL: number;
    /** Flip diagonal constant for TileMapDefs2D. */
    static readonly FLIP_DIAGONAL: number;
    /** Flip reserved constant for TileMapDefs2D. */
    static readonly FLIP_RESERVED: number;
    /** Flip all constant for TileMapDefs2D. */
    static readonly FLIP_ALL: number;
}
/** 用于指定 transport protocol 的引擎常量。 */
export declare class TransportProtocol {
    private constructor();
    /** TransportProtocol 枚举中的 SLIKENET 取值。 */
    static readonly TRANSPORT_SLIKENET: number;
    /** TransportProtocol 枚举中的 WEBSOCKET 取值。 */
    static readonly TRANSPORT_WEBSOCKET: number;
    /** TransportProtocol 枚举中的 KCP 取值。 */
    static readonly TRANSPORT_KCP: number;
}
/** 用于指定 font hint level 的引擎常量。 */
export declare class FontHintLevel {
    private constructor();
    /** FontHintLevel 枚举中的 HINT LEVEL NONE 取值。 */
    static readonly FONT_HINT_LEVEL_NONE: number;
    /** FontHintLevel 枚举中的 HINT LEVEL LIGHT 取值。 */
    static readonly FONT_HINT_LEVEL_LIGHT: number;
    /** FontHintLevel 枚举中的 HINT LEVEL NORMAL 取值。 */
    static readonly FONT_HINT_LEVEL_NORMAL: number;
}
/** 用于指定 horizontal alignment 的引擎常量。 */
export declare class HorizontalAlignment {
    private constructor();
    /** HorizontalAlignment 枚举中的 LEFT 取值。 */
    static readonly HA_LEFT: number;
    /** HorizontalAlignment 枚举中的 CENTER 取值。 */
    static readonly HA_CENTER: number;
    /** HorizontalAlignment 枚举中的 RIGHT 取值。 */
    static readonly HA_RIGHT: number;
    /** HorizontalAlignment 枚举中的 CUSTOM 取值。 */
    static readonly HA_CUSTOM: number;
}
/** 用于指定 vertical alignment 的引擎常量。 */
export declare class VerticalAlignment {
    private constructor();
    /** VerticalAlignment 枚举中的 TOP 取值。 */
    static readonly VA_TOP: number;
    /** VerticalAlignment 枚举中的 CENTER 取值。 */
    static readonly VA_CENTER: number;
    /** VerticalAlignment 枚举中的 BOTTOM 取值。 */
    static readonly VA_BOTTOM: number;
    /** VerticalAlignment 枚举中的 CUSTOM 取值。 */
    static readonly VA_CUSTOM: number;
}
/** 用于指定 corner 的引擎常量。 */
export declare class Corner {
    private constructor();
    /** Corner 枚举中的 TOPLEFT 取值。 */
    static readonly C_TOPLEFT: number;
    /** Corner 枚举中的 TOPRIGHT 取值。 */
    static readonly C_TOPRIGHT: number;
    /** Corner 枚举中的 BOTTOMLEFT 取值。 */
    static readonly C_BOTTOMLEFT: number;
    /** Corner 枚举中的 BOTTOMRIGHT 取值。 */
    static readonly C_BOTTOMRIGHT: number;
    /** Maximum uielement corners. */
    static readonly MAX_UIELEMENT_CORNERS: number;
}
/** 用于指定 UI orientation 的引擎常量。 */
export declare class UIOrientation {
    private constructor();
    /** Orientation 枚举中的 HORIZONTAL 取值。 */
    static readonly O_HORIZONTAL: number;
    /** Orientation 枚举中的 VERTICAL 取值。 */
    static readonly O_VERTICAL: number;
}
/** 用于指定 focus mode 的引擎常量。 */
export declare class FocusMode {
    private constructor();
    /** FocusMode 枚举中的 NOTFOCUSABLE 取值。 */
    static readonly FM_NOTFOCUSABLE: number;
    /** FocusMode 枚举中的 RESETFOCUS 取值。 */
    static readonly FM_RESETFOCUS: number;
    /** FocusMode 枚举中的 FOCUSABLE 取值。 */
    static readonly FM_FOCUSABLE: number;
    /** FocusMode 枚举中的 FOCUSABLE DEFOCUSABLE 取值。 */
    static readonly FM_FOCUSABLE_DEFOCUSABLE: number;
}
/** 用于指定 layout mode 的引擎常量。 */
export declare class LayoutMode {
    private constructor();
    /** LayoutMode 枚举中的 FREE 取值。 */
    static readonly LM_FREE: number;
    /** LayoutMode 枚举中的 HORIZONTAL 取值。 */
    static readonly LM_HORIZONTAL: number;
    /** LayoutMode 枚举中的 VERTICAL 取值。 */
    static readonly LM_VERTICAL: number;
}
/** 用于指定 traversal mode 的引擎常量。 */
export declare class TraversalMode {
    private constructor();
    /** TraversalMode 枚举中的 BREADTH FIRST 取值。 */
    static readonly TM_BREADTH_FIRST: number;
    /** TraversalMode 枚举中的 DEPTH FIRST 取值。 */
    static readonly TM_DEPTH_FIRST: number;
}
/** 用于指定 drag drop mode 的引擎常量。 */
export declare class DragDropMode {
    private constructor();
    /** Dd disabled constant for UIElement. */
    static readonly DD_DISABLED: number;
    /** Dd source constant for UIElement. */
    static readonly DD_SOURCE: number;
    /** Dd target constant for UIElement. */
    static readonly DD_TARGET: number;
    /** Dd source and target constant for UIElement. */
    static readonly DD_SOURCE_AND_TARGET: number;
}
/** 用于指定 interp method 的引擎常量。 */
export declare class InterpMethod {
    private constructor();
    /** InterpMethod 枚举中的 NONE 取值。 */
    static readonly IM_NONE: number;
    /** InterpMethod 枚举中的 LINEAR 取值。 */
    static readonly IM_LINEAR: number;
    /** InterpMethod 枚举中的 SPLINE 取值。 */
    static readonly IM_SPLINE: number;
}
/** Variant 支持的引擎数据类型标识。 */
export declare class VariantType {
    private constructor();
    /** Variant 的 NONE 类型标识。 */
    static readonly VAR_NONE: number;
    /** Variant 的 INT 类型标识。 */
    static readonly VAR_INT: number;
    /** Variant 的 BOOL 类型标识。 */
    static readonly VAR_BOOL: number;
    /** Variant 的 FLOAT 类型标识。 */
    static readonly VAR_FLOAT: number;
    /** Variant 的 VECTOR2 类型标识。 */
    static readonly VAR_VECTOR2: number;
    /** Variant 的 VECTOR3 类型标识。 */
    static readonly VAR_VECTOR3: number;
    /** Variant 的 VECTOR4 类型标识。 */
    static readonly VAR_VECTOR4: number;
    /** Variant 的 QUATERNION 类型标识。 */
    static readonly VAR_QUATERNION: number;
    /** Variant 的 COLOR 类型标识。 */
    static readonly VAR_COLOR: number;
    /** Variant 的 STRING 类型标识。 */
    static readonly VAR_STRING: number;
    /** Variant 的 BUFFER 类型标识。 */
    static readonly VAR_BUFFER: number;
    /** Variant 的 VOIDPTR 类型标识。 */
    static readonly VAR_VOIDPTR: number;
    /** Variant 的 RESOURCEREF 类型标识。 */
    static readonly VAR_RESOURCEREF: number;
    /** Variant 的 RESOURCEREFLIST 类型标识。 */
    static readonly VAR_RESOURCEREFLIST: number;
    /** Variant 的 VARIANTVECTOR 类型标识。 */
    static readonly VAR_VARIANTVECTOR: number;
    /** Variant 的 VARIANTMAP 类型标识。 */
    static readonly VAR_VARIANTMAP: number;
    /** Variant 的 INTRECT 类型标识。 */
    static readonly VAR_INTRECT: number;
    /** Variant 的 INTVECTOR2 类型标识。 */
    static readonly VAR_INTVECTOR2: number;
    /** Variant 的 PTR 类型标识。 */
    static readonly VAR_PTR: number;
    /** Variant 的 MATRIX3 类型标识。 */
    static readonly VAR_MATRIX3: number;
    /** Variant 的 MATRIX3X4 类型标识。 */
    static readonly VAR_MATRIX3X4: number;
    /** Variant 的 MATRIX4 类型标识。 */
    static readonly VAR_MATRIX4: number;
    /** Variant 的 DOUBLE 类型标识。 */
    static readonly VAR_DOUBLE: number;
    /** Variant 的 STRINGVECTOR 类型标识。 */
    static readonly VAR_STRINGVECTOR: number;
    /** Variant 的 RECT 类型标识。 */
    static readonly VAR_RECT: number;
    /** Variant 的 INTVECTOR3 类型标识。 */
    static readonly VAR_INTVECTOR3: number;
    /** Variant 的 INT64 类型标识。 */
    static readonly VAR_INT64: number;
    /** Variant 的 CUSTOM HEAP 类型标识。 */
    static readonly VAR_CUSTOM_HEAP: number;
    /** Variant 的 CUSTOM STACK 类型标识。 */
    static readonly VAR_CUSTOM_STACK: number;
    /** Variant 的 STRINGVARIANTMAP 类型标识。 */
    static readonly VAR_STRINGVARIANTMAP: number;
    /** Maximum var types. */
    static readonly MAX_VAR_TYPES: number;
}
/** 用于指定 video state 的引擎常量。 */
export declare class VideoState {
    private constructor();
    /** VideoState 枚举中的 STOPPED 取值。 */
    static readonly VIDEO_STOPPED: number;
    /** VideoState 枚举中的 PLAYING 取值。 */
    static readonly VIDEO_PLAYING: number;
    /** VideoState 枚举中的 PAUSED 取值。 */
    static readonly VIDEO_PAUSED: number;
    /** VideoState 枚举中的 ENDED 取值。 */
    static readonly VIDEO_ENDED: number;
}
/** 用于指定 video load result 的引擎常量。 */
export declare class VideoLoadResult {
    private constructor();
    /** Loading succeeded */
    static readonly VIDEO_LOAD_SUCCESS: number;
    /** Failed to create decoder (platform not supported) */
    static readonly VIDEO_LOAD_ERROR_NO_DECODER: number;
    /** Source path could not be resolved */
    static readonly VIDEO_LOAD_ERROR_SOURCE_NOT_FOUND: number;
    /** Decoder Open() failed (unsupported codec, corrupt file, etc.) */
    static readonly VIDEO_LOAD_ERROR_OPEN_FAILED: number;
    /** Texture initialization failed */
    static readonly VIDEO_LOAD_ERROR_TEXTURE_FAILED: number;
    /** Loading was cancelled */
    static readonly VIDEO_LOAD_ERROR_CANCELLED: number;
}
/** 用于指定 volumetric cloud sky lighting mode 的引擎常量。 */
export declare class VolumetricCloudSkyLightingMode {
    private constructor();
    /** VolumetricCloudSkyLightingMode 枚举中的 SKY ZONE CAPTURED 取值。 */
    static readonly CLOUD_SKY_ZONE_CAPTURED: number;
    /** VolumetricCloudSkyLightingMode 枚举中的 SKY DIRECTIONAL ONLY 取值。 */
    static readonly CLOUD_SKY_DIRECTIONAL_ONLY: number;
    /** VolumetricCloudSkyLightingMode 枚举中的 SKY AUTO 取值。 */
    static readonly CLOUD_SKY_AUTO: number;
}
/** 用于指定 voxel character ground state 的引擎常量。 */
export declare class VoxelCharacterGroundState {
    private constructor();
    /** Supported by a walkable surface. */
    static readonly VOXEL_CHARACTER_ON_GROUND: number;
    /** Touching support that exceeds the configured maximum slope. */
    static readonly VOXEL_CHARACTER_ON_STEEP_GROUND: number;
    /** Touching geometry without stable supporting contact. */
    static readonly VOXEL_CHARACTER_NOT_SUPPORTED: number;
    /** No supporting contact. */
    static readonly VOXEL_CHARACTER_IN_AIR: number;
}
/** 用于指定 voxel constraint type 的引擎常量。 */
export declare class VoxelConstraintType {
    private constructor();
    /** One rotational degree of freedom around the local constraint axis. */
    static readonly VOXEL_CONSTRAINT_HINGE: number;
    /** Lock all relative translation and rotation. */
    static readonly VOXEL_CONSTRAINT_FIXED: number;
    /** One translational degree of freedom along the local constraint axis. */
    static readonly VOXEL_CONSTRAINT_SLIDER: number;
    /** Three-degree-of-freedom point joint for hitches and shackles. */
    static readonly VOXEL_CONSTRAINT_BALL: number;
}
/** 用于指定 voxel shadow volume query 的引擎常量。 */
export declare class VoxelShadowVolumeQuery {
    private constructor();
    /** Trace the complete voxel occupancy hierarchy for every shadow ray. */
    static readonly VOXEL_SHADOW_QUERY_ACCURATE: number;
    /** Trace the sparse hierarchy used by the default lighting path. */
    static readonly VOXEL_SHADOW_QUERY_SPARSE: number;
    /** Use the cheapest banded ambient shadow approximation. */
    static readonly VOXEL_SHADOW_QUERY_SUPER_SPARSE: number;
}
/** 用于指定 voxel palette mode 的引擎常量。 */
export declare class VoxelPaletteMode {
    private constructor();
    /** Voxel palette replicated constant for VoxelPhysicsWorld. */
    static readonly VOXEL_PALETTE_REPLICATED: number;
    /** Voxel palette local constant for VoxelPhysicsWorld. */
    static readonly VOXEL_PALETTE_LOCAL: number;
}
/** 用于指定 voxel collision shape type 的引擎常量。 */
export declare class VoxelCollisionShapeType {
    private constructor();
    /** Derive collision directly from voxel occupancy. */
    static readonly VOXEL_COLLISION_SHAPE_AUTO: number;
    /** Use an authored analytic box. */
    static readonly VOXEL_COLLISION_SHAPE_BOX: number;
    /** Use an authored analytic sphere. */
    static readonly VOXEL_COLLISION_SHAPE_SPHERE: number;
    /** Use an authored analytic capsule. */
    static readonly VOXEL_COLLISION_SHAPE_CAPSULE: number;
    /** Use an authored analytic cylinder. */
    static readonly VOXEL_COLLISION_SHAPE_CYLINDER: number;
}
/** 用于指定 voxel client mode 的引擎常量。 */
export declare class VoxelClientMode {
    private constructor();
    /** Voxel client presentation only constant for VoxelVolume. */
    static readonly VOXEL_CLIENT_PRESENTATION_ONLY: number;
    /** Voxel client simulated constant for VoxelVolume. */
    static readonly VOXEL_CLIENT_SIMULATED: number;
    /** Voxel client collision proxy constant for VoxelVolume. */
    static readonly VOXEL_CLIENT_COLLISION_PROXY: number;
}
/** 用于指定 water surface status 的引擎常量。 */
export declare class WaterSurfaceStatus {
    private constructor();
    /** WaterSurfaceStatus 枚举中的 SURFACE NO DOMAIN 取值。 */
    static readonly WATER_SURFACE_NO_DOMAIN: number;
    /** WaterSurfaceStatus 枚举中的 SURFACE UNSUPPORTED 取值。 */
    static readonly WATER_SURFACE_UNSUPPORTED: number;
    /** WaterSurfaceStatus 枚举中的 SURFACE INVALID 取值。 */
    static readonly WATER_SURFACE_INVALID: number;
    /** WaterSurfaceStatus 枚举中的 SURFACE VALID 取值。 */
    static readonly WATER_SURFACE_VALID: number;
}
/** 用于指定 water query status 的引擎常量。 */
export declare class WaterQueryStatus {
    private constructor();
    /** WaterQueryStatus 枚举中的 NO DOMAIN 取值。 */
    static readonly WATER_NO_DOMAIN: number;
    /** WaterQueryStatus 枚举中的 QUERY UNKNOWN 取值。 */
    static readonly WATER_QUERY_UNKNOWN: number;
    /** WaterQueryStatus 枚举中的 ABOVE 取值。 */
    static readonly WATER_ABOVE: number;
    /** WaterQueryStatus 枚举中的 UNDERWATER 取值。 */
    static readonly WATER_UNDERWATER: number;
}
/** 用于指定 window drag mode 的引擎常量。 */
export declare class WindowDragMode {
    private constructor();
    /** WindowDragMode 枚举中的 NONE 取值。 */
    static readonly DRAG_NONE: number;
    /** WindowDragMode 枚举中的 MOVE 取值。 */
    static readonly DRAG_MOVE: number;
    /** WindowDragMode 枚举中的 RESIZE TOPLEFT 取值。 */
    static readonly DRAG_RESIZE_TOPLEFT: number;
    /** WindowDragMode 枚举中的 RESIZE TOP 取值。 */
    static readonly DRAG_RESIZE_TOP: number;
    /** WindowDragMode 枚举中的 RESIZE TOPRIGHT 取值。 */
    static readonly DRAG_RESIZE_TOPRIGHT: number;
    /** WindowDragMode 枚举中的 RESIZE RIGHT 取值。 */
    static readonly DRAG_RESIZE_RIGHT: number;
    /** WindowDragMode 枚举中的 RESIZE BOTTOMRIGHT 取值。 */
    static readonly DRAG_RESIZE_BOTTOMRIGHT: number;
    /** WindowDragMode 枚举中的 RESIZE BOTTOM 取值。 */
    static readonly DRAG_RESIZE_BOTTOM: number;
    /** WindowDragMode 枚举中的 RESIZE BOTTOMLEFT 取值。 */
    static readonly DRAG_RESIZE_BOTTOMLEFT: number;
    /** WindowDragMode 枚举中的 RESIZE LEFT 取值。 */
    static readonly DRAG_RESIZE_LEFT: number;
}
/** 用于指定 YG align 的引擎常量。 */
export declare class YGAlign {
    private constructor();
    /** YGAlign 枚举中的 YGAlignAuto 取值。 */
    static readonly YGAlignAuto: number;
    /** YGAlign 枚举中的 YGAlignFlexStart 取值。 */
    static readonly YGAlignFlexStart: number;
    /** YGAlign 枚举中的 YGAlignCenter 取值。 */
    static readonly YGAlignCenter: number;
    /** YGAlign 枚举中的 YGAlignFlexEnd 取值。 */
    static readonly YGAlignFlexEnd: number;
    /** YGAlign 枚举中的 YGAlignStretch 取值。 */
    static readonly YGAlignStretch: number;
    /** YGAlign 枚举中的 YGAlignBaseline 取值。 */
    static readonly YGAlignBaseline: number;
    /** YGAlign 枚举中的 YGAlignSpaceBetween 取值。 */
    static readonly YGAlignSpaceBetween: number;
    /** YGAlign 枚举中的 YGAlignSpaceAround 取值。 */
    static readonly YGAlignSpaceAround: number;
    /** YGAlign 枚举中的 YGAlignSpaceEvenly 取值。 */
    static readonly YGAlignSpaceEvenly: number;
}
/** 用于指定 YG box sizing 的引擎常量。 */
export declare class YGBoxSizing {
    private constructor();
    /** YGBoxSizing 枚举中的 YGBoxSizingBorderBox 取值。 */
    static readonly YGBoxSizingBorderBox: number;
    /** YGBoxSizing 枚举中的 YGBoxSizingContentBox 取值。 */
    static readonly YGBoxSizingContentBox: number;
}
/** 用于指定 YG dimension 的引擎常量。 */
export declare class YGDimension {
    private constructor();
    /** YGDimension 枚举中的 YGDimensionWidth 取值。 */
    static readonly YGDimensionWidth: number;
    /** YGDimension 枚举中的 YGDimensionHeight 取值。 */
    static readonly YGDimensionHeight: number;
}
/** 用于指定 YG direction 的引擎常量。 */
export declare class YGDirection {
    private constructor();
    /** YGDirection 枚举中的 YGDirectionInherit 取值。 */
    static readonly YGDirectionInherit: number;
    /** YGDirection 枚举中的 YGDirectionLTR 取值。 */
    static readonly YGDirectionLTR: number;
    /** YGDirection 枚举中的 YGDirectionRTL 取值。 */
    static readonly YGDirectionRTL: number;
}
/** 用于指定 YG display 的引擎常量。 */
export declare class YGDisplay {
    private constructor();
    /** YGDisplay 枚举中的 YGDisplayFlex 取值。 */
    static readonly YGDisplayFlex: number;
    /** YGDisplay 枚举中的 YGDisplayNone 取值。 */
    static readonly YGDisplayNone: number;
    /** YGDisplay 枚举中的 YGDisplayContents 取值。 */
    static readonly YGDisplayContents: number;
}
/** 用于指定 YG edge 的引擎常量。 */
export declare class YGEdge {
    private constructor();
    /** YGEdge 枚举中的 YGEdgeLeft 取值。 */
    static readonly YGEdgeLeft: number;
    /** YGEdge 枚举中的 YGEdgeTop 取值。 */
    static readonly YGEdgeTop: number;
    /** YGEdge 枚举中的 YGEdgeRight 取值。 */
    static readonly YGEdgeRight: number;
    /** YGEdge 枚举中的 YGEdgeBottom 取值。 */
    static readonly YGEdgeBottom: number;
    /** YGEdge 枚举中的 YGEdgeStart 取值。 */
    static readonly YGEdgeStart: number;
    /** YGEdge 枚举中的 YGEdgeEnd 取值。 */
    static readonly YGEdgeEnd: number;
    /** YGEdge 枚举中的 YGEdgeHorizontal 取值。 */
    static readonly YGEdgeHorizontal: number;
    /** YGEdge 枚举中的 YGEdgeVertical 取值。 */
    static readonly YGEdgeVertical: number;
    /** YGEdge 枚举中的 YGEdgeAll 取值。 */
    static readonly YGEdgeAll: number;
}
/** 用于指定 YG flex direction 的引擎常量。 */
export declare class YGFlexDirection {
    private constructor();
    /** YGFlexDirection 枚举中的 YGFlexDirectionColumn 取值。 */
    static readonly YGFlexDirectionColumn: number;
    /** YGFlexDirection 枚举中的 YGFlexDirectionColumnReverse 取值。 */
    static readonly YGFlexDirectionColumnReverse: number;
    /** YGFlexDirection 枚举中的 YGFlexDirectionRow 取值。 */
    static readonly YGFlexDirectionRow: number;
    /** YGFlexDirection 枚举中的 YGFlexDirectionRowReverse 取值。 */
    static readonly YGFlexDirectionRowReverse: number;
}
/** 用于指定 YG gutter 的引擎常量。 */
export declare class YGGutter {
    private constructor();
    /** YGGutter 枚举中的 YGGutterColumn 取值。 */
    static readonly YGGutterColumn: number;
    /** YGGutter 枚举中的 YGGutterRow 取值。 */
    static readonly YGGutterRow: number;
    /** YGGutter 枚举中的 YGGutterAll 取值。 */
    static readonly YGGutterAll: number;
}
/** 用于指定 YG justify 的引擎常量。 */
export declare class YGJustify {
    private constructor();
    /** YGJustify 枚举中的 YGJustifyFlexStart 取值。 */
    static readonly YGJustifyFlexStart: number;
    /** YGJustify 枚举中的 YGJustifyCenter 取值。 */
    static readonly YGJustifyCenter: number;
    /** YGJustify 枚举中的 YGJustifyFlexEnd 取值。 */
    static readonly YGJustifyFlexEnd: number;
    /** YGJustify 枚举中的 YGJustifySpaceBetween 取值。 */
    static readonly YGJustifySpaceBetween: number;
    /** YGJustify 枚举中的 YGJustifySpaceAround 取值。 */
    static readonly YGJustifySpaceAround: number;
    /** YGJustify 枚举中的 YGJustifySpaceEvenly 取值。 */
    static readonly YGJustifySpaceEvenly: number;
}
/** 用于指定 YG measure mode 的引擎常量。 */
export declare class YGMeasureMode {
    private constructor();
    /** YGMeasureMode 枚举中的 YGMeasureModeUndefined 取值。 */
    static readonly YGMeasureModeUndefined: number;
    /** YGMeasureMode 枚举中的 YGMeasureModeExactly 取值。 */
    static readonly YGMeasureModeExactly: number;
    /** YGMeasureMode 枚举中的 YGMeasureModeAtMost 取值。 */
    static readonly YGMeasureModeAtMost: number;
}
/** 用于指定 YG node type 的引擎常量。 */
export declare class YGNodeType {
    private constructor();
    /** YGNodeType 枚举中的 YGNodeTypeDefault 取值。 */
    static readonly YGNodeTypeDefault: number;
    /** YGNodeType 枚举中的 YGNodeTypeText 取值。 */
    static readonly YGNodeTypeText: number;
}
/** 用于指定 YG overflow 的引擎常量。 */
export declare class YGOverflow {
    private constructor();
    /** YGOverflow 枚举中的 YGOverflowVisible 取值。 */
    static readonly YGOverflowVisible: number;
    /** YGOverflow 枚举中的 YGOverflowHidden 取值。 */
    static readonly YGOverflowHidden: number;
    /** YGOverflow 枚举中的 YGOverflowScroll 取值。 */
    static readonly YGOverflowScroll: number;
}
/** 用于指定 YG position type 的引擎常量。 */
export declare class YGPositionType {
    private constructor();
    /** YGPositionType 枚举中的 YGPositionTypeStatic 取值。 */
    static readonly YGPositionTypeStatic: number;
    /** YGPositionType 枚举中的 YGPositionTypeRelative 取值。 */
    static readonly YGPositionTypeRelative: number;
    /** YGPositionType 枚举中的 YGPositionTypeAbsolute 取值。 */
    static readonly YGPositionTypeAbsolute: number;
}
/** 用于指定 YG unit 的引擎常量。 */
export declare class YGUnit {
    private constructor();
    /** YGUnit 枚举中的 YGUnitUndefined 取值。 */
    static readonly YGUnitUndefined: number;
    /** YGUnit 枚举中的 YGUnitPoint 取值。 */
    static readonly YGUnitPoint: number;
    /** YGUnit 枚举中的 YGUnitPercent 取值。 */
    static readonly YGUnitPercent: number;
    /** YGUnit 枚举中的 YGUnitAuto 取值。 */
    static readonly YGUnitAuto: number;
    /** YGUnit 枚举中的 YGUnitMaxContent 取值。 */
    static readonly YGUnitMaxContent: number;
    /** YGUnit 枚举中的 YGUnitFitContent 取值。 */
    static readonly YGUnitFitContent: number;
    /** YGUnit 枚举中的 YGUnitStretch 取值。 */
    static readonly YGUnitStretch: number;
}
/** 用于指定 YG wrap 的引擎常量。 */
export declare class YGWrap {
    private constructor();
    /** YGWrap 枚举中的 YGWrapNoWrap 取值。 */
    static readonly YGWrapNoWrap: number;
    /** YGWrap 枚举中的 YGWrapWrap 取值。 */
    static readonly YGWrapWrap: number;
    /** YGWrap 枚举中的 YGWrapWrapReverse 取值。 */
    static readonly YGWrapWrapReverse: number;
}
/** 用于指定 ambient source 的引擎常量。 */
export declare class AmbientSource {
    private constructor();
    /** AmbientSource 枚举中的 PREBAKED 取值。 */
    static readonly AMBIENT_PREBAKED: number;
    /** AmbientSource 枚举中的 SKYBOX 取值。 */
    static readonly AMBIENT_SKYBOX: number;
    /** AmbientSource 枚举中的 COLOR 取值。 */
    static readonly AMBIENT_COLOR: number;
}
/** 用于指定 bloom mode 的引擎常量。 */
export declare class BloomMode {
    private constructor();
    /** BloomMode 枚举中的 MODE LEGACY 取值。 */
    static readonly BLOOM_MODE_LEGACY: number;
    /** BloomMode 枚举中的 MODE PLUS 取值。 */
    static readonly BLOOM_MODE_PLUS: number;
    /** BloomMode 枚举中的 MODE UE 取值。 */
    static readonly BLOOM_MODE_UE: number;
}
/** 用于指定 tonemap mode 的引擎常量。 */
export declare class TonemapMode {
    private constructor();
    /** TonemapMode 枚举中的 MODE NONE 取值。 */
    static readonly TONEMAP_MODE_NONE: number;
    /** TonemapMode 枚举中的 MODE ACES 取值。 */
    static readonly TONEMAP_MODE_ACES: number;
    /** TonemapMode 枚举中的 MODE LUT 取值。 */
    static readonly TONEMAP_MODE_LUT: number;
    /** TonemapMode 枚举中的 MODE AGX 取值。 */
    static readonly TONEMAP_MODE_AGX: number;
    /** TonemapMode 枚举中的 MODE NEUTRAL 取值。 */
    static readonly TONEMAP_MODE_NEUTRAL: number;
    /** TonemapMode 枚举中的 MODE FILMIC 取值。 */
    static readonly TONEMAP_MODE_FILMIC: number;
}
/** 用于指定 tonemap ag X look 的引擎常量。 */
export declare class TonemapAgXLook {
    private constructor();
    /** TonemapAgXLook 枚举中的 AGX LOOK NONE 取值。 */
    static readonly TONEMAP_AGX_LOOK_NONE: number;
    /** TonemapAgXLook 枚举中的 AGX LOOK PUNCHY 取值。 */
    static readonly TONEMAP_AGX_LOOK_PUNCHY: number;
    /** TonemapAgXLook 枚举中的 AGX LOOK GREYSCALE 取值。 */
    static readonly TONEMAP_AGX_LOOK_GREYSCALE: number;
    /** TonemapAgXLook 枚举中的 AGX LOOK VERY HIGH CONTRAST 取值。 */
    static readonly TONEMAP_AGX_LOOK_VERY_HIGH_CONTRAST: number;
    /** TonemapAgXLook 枚举中的 AGX LOOK HIGH CONTRAST 取值。 */
    static readonly TONEMAP_AGX_LOOK_HIGH_CONTRAST: number;
    /** TonemapAgXLook 枚举中的 AGX LOOK MEDIUM HIGH CONTRAST 取值。 */
    static readonly TONEMAP_AGX_LOOK_MEDIUM_HIGH_CONTRAST: number;
    /** TonemapAgXLook 枚举中的 AGX LOOK BASE CONTRAST 取值。 */
    static readonly TONEMAP_AGX_LOOK_BASE_CONTRAST: number;
    /** TonemapAgXLook 枚举中的 AGX LOOK MEDIUM LOW CONTRAST 取值。 */
    static readonly TONEMAP_AGX_LOOK_MEDIUM_LOW_CONTRAST: number;
    /** TonemapAgXLook 枚举中的 AGX LOOK LOW CONTRAST 取值。 */
    static readonly TONEMAP_AGX_LOOK_LOW_CONTRAST: number;
    /** TonemapAgXLook 枚举中的 AGX LOOK VERY LOW CONTRAST 取值。 */
    static readonly TONEMAP_AGX_LOOK_VERY_LOW_CONTRAST: number;
}
/** 用于指定 temperature type 的引擎常量。 */
export declare class TemperatureType {
    private constructor();
    /** TemperatureType 枚举中的 WHITE BALANCE 取值。 */
    static readonly TEMPERATURE_WHITE_BALANCE: number;
    /** TemperatureType 枚举中的 COLOR TEMPERATURE 取值。 */
    static readonly TEMPERATURE_COLOR_TEMPERATURE: number;
}
