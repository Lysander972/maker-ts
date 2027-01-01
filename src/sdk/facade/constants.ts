import * as Raw from 'maker/internal'
/** 用于指定 loop mode2D 的引擎常量。 */
export class LoopMode2D {
  private constructor() {}
  /**
   * LoopMode2D 枚举中的 DEFAULT 取值。
   * @need implementation: impl-sdk-option-boundary
   * @need implementation: impl-sdk-return-contract
   */
  public static readonly LM_DEFAULT: number = Raw.LM_DEFAULT
  /** LoopMode2D 枚举中的 FORCE LOOPED 取值。 */
  public static readonly LM_FORCE_LOOPED: number = Raw.LM_FORCE_LOOPED
  /** LoopMode2D 枚举中的 FORCE CLAMPED 取值。 */
  public static readonly LM_FORCE_CLAMPED: number = Raw.LM_FORCE_CLAMPED
}

/** 动画关键帧中的位置、旋转和缩放通道。 */
export class AnimationChannel {
  private constructor() {}
  /** 动画轨道的 POSITION 通道标记。 */
  public static readonly CHANNEL_POSITION: number = Raw.CHANNEL_POSITION
  /** 动画轨道的 ROTATION 通道标记。 */
  public static readonly CHANNEL_ROTATION: number = Raw.CHANNEL_ROTATION
  /** 动画轨道的 SCALE 通道标记。 */
  public static readonly CHANNEL_SCALE: number = Raw.CHANNEL_SCALE
}

/** 用于指定 animation blend mode 的引擎常量。 */
export class AnimationBlendMode {
  private constructor() {}
  /** AnimationBlendMode 枚举中的 LERP 取值。 */
  public static readonly ABM_LERP: number = Raw.ABM_LERP
  /** AnimationBlendMode 枚举中的 ADDITIVE 取值。 */
  public static readonly ABM_ADDITIVE: number = Raw.ABM_ADDITIVE
}

/** 用于指定 root motion channel 的引擎常量。 */
export class RootMotionChannel {
  private constructor() {}
  /** RootMotionChannel 枚举中的 MOTION POSITION X 取值。 */
  public static readonly ROOT_MOTION_POSITION_X: number = Raw.ROOT_MOTION_POSITION_X
  /** RootMotionChannel 枚举中的 MOTION POSITION Y 取值。 */
  public static readonly ROOT_MOTION_POSITION_Y: number = Raw.ROOT_MOTION_POSITION_Y
  /** RootMotionChannel 枚举中的 MOTION POSITION Z 取值。 */
  public static readonly ROOT_MOTION_POSITION_Z: number = Raw.ROOT_MOTION_POSITION_Z
  /** RootMotionChannel 枚举中的 MOTION ROTATION 取值。 */
  public static readonly ROOT_MOTION_ROTATION: number = Raw.ROOT_MOTION_ROTATION
  /** RootMotionChannel 枚举中的 MOTION DEFAULT CHANNELS 取值。 */
  public static readonly ROOT_MOTION_DEFAULT_CHANNELS: number = Raw.ROOT_MOTION_DEFAULT_CHANNELS
  /** RootMotionChannel 枚举中的 MOTION ALL CHANNELS 取值。 */
  public static readonly ROOT_MOTION_ALL_CHANNELS: number = Raw.ROOT_MOTION_ALL_CHANNELS
}

/** 用于指定 attribute mode 的引擎常量。 */
export class AttributeMode {
  private constructor() {}
  /** 属性的 EDIT 模式标记。 */
  public static readonly AM_EDIT: number = Raw.AM_EDIT
  /** 属性的 FILE 模式标记。 */
  public static readonly AM_FILE: number = Raw.AM_FILE
  /** 属性的 NET 模式标记。 */
  public static readonly AM_NET: number = Raw.AM_NET
  /** 属性的 DEFAULT 模式标记。 */
  public static readonly AM_DEFAULT: number = Raw.AM_DEFAULT
  /** 属性的 LATESTDATA 模式标记。 */
  public static readonly AM_LATESTDATA: number = Raw.AM_LATESTDATA
  /** 属性的 NOEDIT 模式标记。 */
  public static readonly AM_NOEDIT: number = Raw.AM_NOEDIT
  /** 属性的 NODEID 模式标记。 */
  public static readonly AM_NODEID: number = Raw.AM_NODEID
  /** 属性的 COMPONENTID 模式标记。 */
  public static readonly AM_COMPONENTID: number = Raw.AM_COMPONENTID
  /** 属性的 NODEIDVECTOR 模式标记。 */
  public static readonly AM_NODEIDVECTOR: number = Raw.AM_NODEIDVECTOR
  /** 属性的 FILEREADONLY 模式标记。 */
  public static readonly AM_FILEREADONLY: number = Raw.AM_FILEREADONLY
}

/** 音频混音总线使用的声音分类名。 */
export class SoundType {
  private constructor() {}
  /** 混音总线 MASTER 的声音分类名。 */
  public static readonly SOUND_MASTER: string = Raw.SOUND_MASTER
  /** 混音总线 EFFECT 的声音分类名。 */
  public static readonly SOUND_EFFECT: string = Raw.SOUND_EFFECT
  /** 混音总线 AMBIENT 的声音分类名。 */
  public static readonly SOUND_AMBIENT: string = Raw.SOUND_AMBIENT
  /** 混音总线 VOICE 的声音分类名。 */
  public static readonly SOUND_VOICE: string = Raw.SOUND_VOICE
  /** 混音总线 MUSIC 的声音分类名。 */
  public static readonly SOUND_MUSIC: string = Raw.SOUND_MUSIC
}

/** 用于指定 biquad type 的引擎常量。 */
export class BiquadType {
  private constructor() {}
  /** BiquadType 枚举中的 LOWPASS 取值。 */
  public static readonly BIQUAD_LOWPASS: number = Raw.BIQUAD_LOWPASS
  /** BiquadType 枚举中的 HIGHPASS 取值。 */
  public static readonly BIQUAD_HIGHPASS: number = Raw.BIQUAD_HIGHPASS
  /** BiquadType 枚举中的 BANDPASS 取值。 */
  public static readonly BIQUAD_BANDPASS: number = Raw.BIQUAD_BANDPASS
}

/** 用于指定 oscillator wave 的引擎常量。 */
export class OscillatorWave {
  private constructor() {}
  /** OscillatorWave 枚举中的 SINE 取值。 */
  public static readonly WAVE_SINE: number = Raw.WAVE_SINE
  /** OscillatorWave 枚举中的 SAW 取值。 */
  public static readonly WAVE_SAW: number = Raw.WAVE_SAW
  /** OscillatorWave 枚举中的 SQUARE 取值。 */
  public static readonly WAVE_SQUARE: number = Raw.WAVE_SQUARE
  /** OscillatorWave 枚举中的 TRIANGLE 取值。 */
  public static readonly WAVE_TRIANGLE: number = Raw.WAVE_TRIANGLE
}

/** 用于指定 view override 的引擎常量。 */
export class ViewOverride {
  private constructor() {}
  /** 视口渲染的 NONE 覆盖选项。 */
  public static readonly VO_NONE: number = Raw.VO_NONE
  /** 视口渲染的 MATERIAL QUALITY 覆盖选项。 */
  public static readonly VO_MATERIAL_QUALITY: number = Raw.VO_MATERIAL_QUALITY
  /** 视口渲染的 DISABLE SHADOWS 覆盖选项。 */
  public static readonly VO_DISABLE_SHADOWS: number = Raw.VO_DISABLE_SHADOWS
  /** 视口渲染的 DISABLE OCCLUSION 覆盖选项。 */
  public static readonly VO_DISABLE_OCCLUSION: number = Raw.VO_DISABLE_OCCLUSION
}

/** 用于指定 cascade pool method 的引擎常量。 */
export class CascadePoolMethod {
  private constructor() {}
  /** 不使用对象池（默认）。 */
  public static readonly CASCADE_POOL_NONE: number = Raw.CASCADE_POOL_NONE
  /** 从对象池取用，播放完成后自动归还。 */
  public static readonly CASCADE_POOL_AUTO_RELEASE: number = Raw.CASCADE_POOL_AUTO_RELEASE
  /** 从对象池取用，由调用方 ReleaseToPool 归还。 */
  public static readonly CASCADE_POOL_MANUAL_RELEASE: number = Raw.CASCADE_POOL_MANUAL_RELEASE
}

/** 用于指定 cascade trail width mode 的引擎常量。 */
export class CascadeTrailWidthMode {
  private constructor() {}
  /** 两挂点的中点不动，向两侧缩放。 */
  public static readonly CASCADE_TRAIL_WIDTH_FROM_CENTRE: number =
    Raw.CASCADE_TRAIL_WIDTH_FROM_CENTRE
  /** 第一挂点一侧不动。 */
  public static readonly CASCADE_TRAIL_WIDTH_FROM_FIRST: number = Raw.CASCADE_TRAIL_WIDTH_FROM_FIRST
  /** 第二挂点一侧不动。 */
  public static readonly CASCADE_TRAIL_WIDTH_FROM_SECOND: number =
    Raw.CASCADE_TRAIL_WIDTH_FROM_SECOND
}

/** 用于指定 character controls 的引擎常量。 */
export class CharacterControls {
  private constructor() {}
  /** 角色控制输入中的 FORWARD 标记。 */
  public static readonly CTRL_FORWARD: number = Raw.CTRL_FORWARD
  /** 角色控制输入中的 BACK 标记。 */
  public static readonly CTRL_BACK: number = Raw.CTRL_BACK
  /** 角色控制输入中的 LEFT 标记。 */
  public static readonly CTRL_LEFT: number = Raw.CTRL_LEFT
  /** 角色控制输入中的 RIGHT 标记。 */
  public static readonly CTRL_RIGHT: number = Raw.CTRL_RIGHT
  /** 角色控制输入中的 JUMP 标记。 */
  public static readonly CTRL_JUMP: number = Raw.CTRL_JUMP
  /** 角色控制输入中的 RUN 标记。 */
  public static readonly CTRL_RUN: number = Raw.CTRL_RUN
  /** Walk speed constant for CharacterComponent. */
  public static readonly WALK_SPEED: number = Raw.WALK_SPEED
  /** Run speed constant for CharacterComponent. */
  public static readonly RUN_SPEED: number = Raw.RUN_SPEED
  /** Walk force constant for CharacterComponent. */
  public static readonly WALK_FORCE: number = Raw.WALK_FORCE
  /** Move force constant for CharacterComponent. */
  public static readonly MOVE_FORCE: number = Raw.MOVE_FORCE
  /** Inair move force constant for CharacterComponent. */
  public static readonly INAIR_MOVE_FORCE: number = Raw.INAIR_MOVE_FORCE
  /** Brake force constant for CharacterComponent. */
  public static readonly BRAKE_FORCE: number = Raw.BRAKE_FORCE
  /** Jump force constant for CharacterComponent. */
  public static readonly JUMP_FORCE: number = Raw.JUMP_FORCE
  /** Yaw sensitivity constant for CharacterComponent. */
  public static readonly YAW_SENSITIVITY: number = Raw.YAW_SENSITIVITY
  /** Inair threshold time constant for CharacterComponent. */
  public static readonly INAIR_THRESHOLD_TIME: number = Raw.INAIR_THRESHOLD_TIME
}

/** 用于指定 collision layer 的引擎常量。 */
export class CollisionLayer {
  private constructor() {}
  /** 碰撞层 None 的位标记。 */
  public static readonly CollisionLayerNone: number = Raw.CollisionLayerNone
  /** 碰撞层 Static 的位标记。 */
  public static readonly CollisionLayerStatic: number = Raw.CollisionLayerStatic
  /** 碰撞层 Unused 的位标记。 */
  public static readonly CollisionLayerUnused: number = Raw.CollisionLayerUnused
  /** 碰撞层 Character 的位标记。 */
  public static readonly CollisionLayerCharacter: number = Raw.CollisionLayerCharacter
  /** 碰撞层 Projectile 的位标记。 */
  public static readonly CollisionLayerProjectile: number = Raw.CollisionLayerProjectile
  /** 碰撞层 Platform 的位标记。 */
  public static readonly CollisionLayerPlatform: number = Raw.CollisionLayerPlatform
  /** 碰撞层 Trigger 的位标记。 */
  public static readonly CollisionLayerTrigger: number = Raw.CollisionLayerTrigger
  /** 碰撞层 Ragdoll 的位标记。 */
  public static readonly CollisionLayerRagdoll: number = Raw.CollisionLayerRagdoll
  /** 碰撞层 Kinematic 的位标记。 */
  public static readonly CollisionLayerKinematic: number = Raw.CollisionLayerKinematic
  /** 碰撞层 All 的位标记。 */
  public static readonly CollisionLayerAll: number = Raw.CollisionLayerAll
  /** 用于筛选 Static 碰撞对象的位掩码。 */
  public static readonly CollisionMaskStatic: number = Raw.CollisionMaskStatic
  /** 用于筛选 Character 碰撞对象的位掩码。 */
  public static readonly CollisionMaskCharacter: number = Raw.CollisionMaskCharacter
  /** 用于筛选 Kinematic 碰撞对象的位掩码。 */
  public static readonly CollisionMaskKinematic: number = Raw.CollisionMaskKinematic
  /** 用于筛选 Projectile 碰撞对象的位掩码。 */
  public static readonly CollisionMaskProjectile: number = Raw.CollisionMaskProjectile
  /** 用于筛选 Platform 碰撞对象的位掩码。 */
  public static readonly CollisionMaskPlatform: number = Raw.CollisionMaskPlatform
  /** 用于筛选 Trigger 碰撞对象的位掩码。 */
  public static readonly CollisionMaskTrigger: number = Raw.CollisionMaskTrigger
  /** 用于筛选 Ragdoll 碰撞对象的位掩码。 */
  public static readonly CollisionMaskRagdoll: number = Raw.CollisionMaskRagdoll
  /** 用于筛选 Camera 碰撞对象的位掩码。 */
  public static readonly CollisionMaskCamera: number = Raw.CollisionMaskCamera
}

/** 用于指定 shape type 的引擎常量。 */
export class ShapeType {
  private constructor() {}
  /** ShapeType 枚举中的 BOX 取值。 */
  public static readonly SHAPE_BOX: number = Raw.SHAPE_BOX
  /** ShapeType 枚举中的 SPHERE 取值。 */
  public static readonly SHAPE_SPHERE: number = Raw.SHAPE_SPHERE
  /** ShapeType 枚举中的 STATICPLANE 取值。 */
  public static readonly SHAPE_STATICPLANE: number = Raw.SHAPE_STATICPLANE
  /** ShapeType 枚举中的 CYLINDER 取值。 */
  public static readonly SHAPE_CYLINDER: number = Raw.SHAPE_CYLINDER
  /** ShapeType 枚举中的 CAPSULE 取值。 */
  public static readonly SHAPE_CAPSULE: number = Raw.SHAPE_CAPSULE
  /** ShapeType 枚举中的 CONE 取值。 */
  public static readonly SHAPE_CONE: number = Raw.SHAPE_CONE
  /** ShapeType 枚举中的 TRIANGLEMESH 取值。 */
  public static readonly SHAPE_TRIANGLEMESH: number = Raw.SHAPE_TRIANGLEMESH
  /** ShapeType 枚举中的 CONVEXHULL 取值。 */
  public static readonly SHAPE_CONVEXHULL: number = Raw.SHAPE_CONVEXHULL
  /** ShapeType 枚举中的 TERRAIN 取值。 */
  public static readonly SHAPE_TERRAIN: number = Raw.SHAPE_TERRAIN
}

/** 用于指定 color LUT format 的引擎常量。 */
export class ColorLUTFormat {
  private constructor() {}
  /** ColorLUTFormat 枚举中的 TEXTURE3D 取值。 */
  public static readonly COLORLUT_TEXTURE3D: number = Raw.COLORLUT_TEXTURE3D
  /** ColorLUTFormat 枚举中的 TEXTURE2DSTRIP 取值。 */
  public static readonly COLORLUT_TEXTURE2DSTRIP: number = Raw.COLORLUT_TEXTURE2DSTRIP
}

/** 用于指定 auto remove mode 的引擎常量。 */
export class AutoRemoveMode {
  private constructor() {}
  /** AutoRemoveMode 枚举中的 DISABLED 取值。 */
  public static readonly REMOVE_DISABLED: number = Raw.REMOVE_DISABLED
  /** AutoRemoveMode 枚举中的 COMPONENT 取值。 */
  public static readonly REMOVE_COMPONENT: number = Raw.REMOVE_COMPONENT
  /** AutoRemoveMode 枚举中的 NODE 取值。 */
  public static readonly REMOVE_NODE: number = Raw.REMOVE_NODE
}

/** 用于指定 scene sync mode 的引擎常量。 */
export class SceneSyncMode {
  private constructor() {}
  /** SceneSyncMode 枚举中的 SYNC DEFAULT 取值。 */
  public static readonly SCENE_SYNC_DEFAULT: number = Raw.SCENE_SYNC_DEFAULT
  /** SceneSyncMode 枚举中的 SYNC SERVER REPLICATED 取值。 */
  public static readonly SCENE_SYNC_SERVER_REPLICATED: number = Raw.SCENE_SYNC_SERVER_REPLICATED
}

/** 用于指定 constraint type 的引擎常量。 */
export class ConstraintType {
  private constructor() {}
  /** ConstraintType 枚举中的 POINT 取值。 */
  public static readonly CONSTRAINT_POINT: number = Raw.CONSTRAINT_POINT
  /** ConstraintType 枚举中的 HINGE 取值。 */
  public static readonly CONSTRAINT_HINGE: number = Raw.CONSTRAINT_HINGE
  /** ConstraintType 枚举中的 SLIDER 取值。 */
  public static readonly CONSTRAINT_SLIDER: number = Raw.CONSTRAINT_SLIDER
  /** ConstraintType 枚举中的 CONETWIST 取值。 */
  public static readonly CONSTRAINT_CONETWIST: number = Raw.CONSTRAINT_CONETWIST
}

/** 用于指定 crowd agent requested target 的引擎常量。 */
export class CrowdAgentRequestedTarget {
  private constructor() {}
  /** CrowdAgentRequestedTarget 枚举中的 REQUESTEDTARGET NONE 取值。 */
  public static readonly CA_REQUESTEDTARGET_NONE: number = Raw.CA_REQUESTEDTARGET_NONE
  /** CrowdAgentRequestedTarget 枚举中的 REQUESTEDTARGET POSITION 取值。 */
  public static readonly CA_REQUESTEDTARGET_POSITION: number = Raw.CA_REQUESTEDTARGET_POSITION
  /** CrowdAgentRequestedTarget 枚举中的 REQUESTEDTARGET VELOCITY 取值。 */
  public static readonly CA_REQUESTEDTARGET_VELOCITY: number = Raw.CA_REQUESTEDTARGET_VELOCITY
}

/** 用于指定 crowd agent target state 的引擎常量。 */
export class CrowdAgentTargetState {
  private constructor() {}
  /** CrowdAgentTargetState 枚举中的 TARGET NONE 取值。 */
  public static readonly CA_TARGET_NONE: number = Raw.CA_TARGET_NONE
  /** CrowdAgentTargetState 枚举中的 TARGET FAILED 取值。 */
  public static readonly CA_TARGET_FAILED: number = Raw.CA_TARGET_FAILED
  /** CrowdAgentTargetState 枚举中的 TARGET VALID 取值。 */
  public static readonly CA_TARGET_VALID: number = Raw.CA_TARGET_VALID
  /** CrowdAgentTargetState 枚举中的 TARGET REQUESTING 取值。 */
  public static readonly CA_TARGET_REQUESTING: number = Raw.CA_TARGET_REQUESTING
  /** CrowdAgentTargetState 枚举中的 TARGET WAITINGFORQUEUE 取值。 */
  public static readonly CA_TARGET_WAITINGFORQUEUE: number = Raw.CA_TARGET_WAITINGFORQUEUE
  /** CrowdAgentTargetState 枚举中的 TARGET WAITINGFORPATH 取值。 */
  public static readonly CA_TARGET_WAITINGFORPATH: number = Raw.CA_TARGET_WAITINGFORPATH
  /** CrowdAgentTargetState 枚举中的 TARGET VELOCITY 取值。 */
  public static readonly CA_TARGET_VELOCITY: number = Raw.CA_TARGET_VELOCITY
}

/** 用于指定 crowd agent state 的引擎常量。 */
export class CrowdAgentState {
  private constructor() {}
  /** CrowdAgentState 枚举中的 STATE INVALID 取值。 */
  public static readonly CA_STATE_INVALID: number = Raw.CA_STATE_INVALID
  /** CrowdAgentState 枚举中的 STATE WALKING 取值。 */
  public static readonly CA_STATE_WALKING: number = Raw.CA_STATE_WALKING
  /** CrowdAgentState 枚举中的 STATE OFFMESH 取值。 */
  public static readonly CA_STATE_OFFMESH: number = Raw.CA_STATE_OFFMESH
}

/** 用于指定 navigation quality 的引擎常量。 */
export class NavigationQuality {
  private constructor() {}
  /** NavigationQuality 枚举中的 LOW 取值。 */
  public static readonly NAVIGATIONQUALITY_LOW: number = Raw.NAVIGATIONQUALITY_LOW
  /** NavigationQuality 枚举中的 MEDIUM 取值。 */
  public static readonly NAVIGATIONQUALITY_MEDIUM: number = Raw.NAVIGATIONQUALITY_MEDIUM
  /** NavigationQuality 枚举中的 HIGH 取值。 */
  public static readonly NAVIGATIONQUALITY_HIGH: number = Raw.NAVIGATIONQUALITY_HIGH
}

/** 用于指定 navigation pushiness 的引擎常量。 */
export class NavigationPushiness {
  private constructor() {}
  /** NavigationPushiness 枚举中的 LOW 取值。 */
  public static readonly NAVIGATIONPUSHINESS_LOW: number = Raw.NAVIGATIONPUSHINESS_LOW
  /** NavigationPushiness 枚举中的 MEDIUM 取值。 */
  public static readonly NAVIGATIONPUSHINESS_MEDIUM: number = Raw.NAVIGATIONPUSHINESS_MEDIUM
  /** NavigationPushiness 枚举中的 HIGH 取值。 */
  public static readonly NAVIGATIONPUSHINESS_HIGH: number = Raw.NAVIGATIONPUSHINESS_HIGH
  /** NavigationPushiness 枚举中的 NONE 取值。 */
  public static readonly NAVIGATIONPUSHINESS_NONE: number = Raw.NAVIGATIONPUSHINESS_NONE
}

/** 用于指定 cursor shape 的引擎常量。 */
export class CursorShape {
  private constructor() {}
  /** CursorShape 枚举中的 NORMAL 取值。 */
  public static readonly CS_NORMAL: number = Raw.CS_NORMAL
  /** CursorShape 枚举中的 IBEAM 取值。 */
  public static readonly CS_IBEAM: number = Raw.CS_IBEAM
  /** CursorShape 枚举中的 CROSS 取值。 */
  public static readonly CS_CROSS: number = Raw.CS_CROSS
  /** CursorShape 枚举中的 RESIZEVERTICAL 取值。 */
  public static readonly CS_RESIZEVERTICAL: number = Raw.CS_RESIZEVERTICAL
  /** CursorShape 枚举中的 RESIZEDIAGONAL TOPRIGHT 取值。 */
  public static readonly CS_RESIZEDIAGONAL_TOPRIGHT: number = Raw.CS_RESIZEDIAGONAL_TOPRIGHT
  /** CursorShape 枚举中的 RESIZEHORIZONTAL 取值。 */
  public static readonly CS_RESIZEHORIZONTAL: number = Raw.CS_RESIZEHORIZONTAL
  /** CursorShape 枚举中的 RESIZEDIAGONAL TOPLEFT 取值。 */
  public static readonly CS_RESIZEDIAGONAL_TOPLEFT: number = Raw.CS_RESIZEDIAGONAL_TOPLEFT
  /** CursorShape 枚举中的 RESIZE ALL 取值。 */
  public static readonly CS_RESIZE_ALL: number = Raw.CS_RESIZE_ALL
  /** CursorShape 枚举中的 ACCEPTDROP 取值。 */
  public static readonly CS_ACCEPTDROP: number = Raw.CS_ACCEPTDROP
  /** CursorShape 枚举中的 REJECTDROP 取值。 */
  public static readonly CS_REJECTDROP: number = Raw.CS_REJECTDROP
  /** CursorShape 枚举中的 BUSY 取值。 */
  public static readonly CS_BUSY: number = Raw.CS_BUSY
  /** CursorShape 枚举中的 BUSY ARROW 取值。 */
  public static readonly CS_BUSY_ARROW: number = Raw.CS_BUSY_ARROW
  /** CursorShape 枚举中的 MAX SHAPES 取值。 */
  public static readonly CS_MAX_SHAPES: number = Raw.CS_MAX_SHAPES
}

/** 用于指定 DBAPI 的引擎常量。 */
export class DBAPI {
  private constructor() {}
  /** DBAPI 枚举中的 SQLITE 取值。 */
  public static readonly DBAPI_SQLITE: number = Raw.DBAPI_SQLITE
  /** DBAPI 枚举中的 ODBC 取值。 */
  public static readonly DBAPI_ODBC: number = Raw.DBAPI_ODBC
}

/** 用于指定 debug hud mode 的引擎常量。 */
export class DebugHudMode {
  private constructor() {}
  /** 调试面板的 SHOW NONE 显示选项。 */
  public static readonly DEBUGHUD_SHOW_NONE: number = Raw.DEBUGHUD_SHOW_NONE
  /** 调试面板的 SHOW STATS 显示选项。 */
  public static readonly DEBUGHUD_SHOW_STATS: number = Raw.DEBUGHUD_SHOW_STATS
  /** 调试面板的 SHOW MODE 显示选项。 */
  public static readonly DEBUGHUD_SHOW_MODE: number = Raw.DEBUGHUD_SHOW_MODE
  /** 调试面板的 SHOW PROFILER 显示选项。 */
  public static readonly DEBUGHUD_SHOW_PROFILER: number = Raw.DEBUGHUD_SHOW_PROFILER
  /** 调试面板的 SHOW MEMORY 显示选项。 */
  public static readonly DEBUGHUD_SHOW_MEMORY: number = Raw.DEBUGHUD_SHOW_MEMORY
  /** 调试面板的 SHOW EVENTPROFILER 显示选项。 */
  public static readonly DEBUGHUD_SHOW_EVENTPROFILER: number = Raw.DEBUGHUD_SHOW_EVENTPROFILER
  /** 调试面板的 SHOW ALL 显示选项。 */
  public static readonly DEBUGHUD_SHOW_ALL: number = Raw.DEBUGHUD_SHOW_ALL
}

/** 用于指定 DOF quality 的引擎常量。 */
export class DOFQuality {
  private constructor() {}
  /** DOFQuality 枚举中的 QUALITY LOW 取值。 */
  public static readonly DOF_QUALITY_LOW: number = Raw.DOF_QUALITY_LOW
  /** DOFQuality 枚举中的 QUALITY MEDIUM 取值。 */
  public static readonly DOF_QUALITY_MEDIUM: number = Raw.DOF_QUALITY_MEDIUM
  /** DOFQuality 枚举中的 QUALITY HIGH 取值。 */
  public static readonly DOF_QUALITY_HIGH: number = Raw.DOF_QUALITY_HIGH
}

/** 用于指定 download task state 的引擎常量。 */
export class DownloadTaskState {
  private constructor() {}
  /** DownloadTaskState 枚举中的 PENDING 取值。 */
  public static readonly DOWNLOAD_PENDING: number = Raw.DOWNLOAD_PENDING
  /** DownloadTaskState 枚举中的 DOWNLOADING 取值。 */
  public static readonly DOWNLOAD_DOWNLOADING: number = Raw.DOWNLOAD_DOWNLOADING
  /** DownloadTaskState 枚举中的 COMPLETED 取值。 */
  public static readonly DOWNLOAD_COMPLETED: number = Raw.DOWNLOAD_COMPLETED
  /** DownloadTaskState 枚举中的 FAILED 取值。 */
  public static readonly DOWNLOAD_FAILED: number = Raw.DOWNLOAD_FAILED
  /** DownloadTaskState 枚举中的 CANCELLED 取值。 */
  public static readonly DOWNLOAD_CANCELLED: number = Raw.DOWNLOAD_CANCELLED
}

/** 用于指定 download priority 的引擎常量。 */
export class DownloadPriority {
  private constructor() {}
  /** DownloadPriority 枚举中的 PRIORITY LOW 取值。 */
  public static readonly DOWNLOAD_PRIORITY_LOW: number = Raw.DOWNLOAD_PRIORITY_LOW
  /** DownloadPriority 枚举中的 PRIORITY NORMAL 取值。 */
  public static readonly DOWNLOAD_PRIORITY_NORMAL: number = Raw.DOWNLOAD_PRIORITY_NORMAL
  /** DownloadPriority 枚举中的 PRIORITY HIGH 取值。 */
  public static readonly DOWNLOAD_PRIORITY_HIGH: number = Raw.DOWNLOAD_PRIORITY_HIGH
  /** DownloadPriority 枚举中的 PRIORITY CRITICAL 取值。 */
  public static readonly DOWNLOAD_PRIORITY_CRITICAL: number = Raw.DOWNLOAD_PRIORITY_CRITICAL
}

/** 用于指定 drawable flags 的引擎常量。 */
export class DrawableFlags {
  private constructor() {}
  /** 筛选 GEOMETRY 类可绘制对象的位掩码。 */
  public static readonly DRAWABLE_GEOMETRY: number = Raw.DRAWABLE_GEOMETRY
  /** 筛选 STATICMESH 类可绘制对象的位掩码。 */
  public static readonly DRAWABLE_STATICMESH: number = Raw.DRAWABLE_STATICMESH
  /** 筛选 SKELETONMESH 类可绘制对象的位掩码。 */
  public static readonly DRAWABLE_SKELETONMESH: number = Raw.DRAWABLE_SKELETONMESH
  /** 筛选 TERRAIN 类可绘制对象的位掩码。 */
  public static readonly DRAWABLE_TERRAIN: number = Raw.DRAWABLE_TERRAIN
  /** 筛选 PARTICLE 类可绘制对象的位掩码。 */
  public static readonly DRAWABLE_PARTICLE: number = Raw.DRAWABLE_PARTICLE
  /** 筛选 LIGHT 类可绘制对象的位掩码。 */
  public static readonly DRAWABLE_LIGHT: number = Raw.DRAWABLE_LIGHT
  /** 筛选 ZONE 类可绘制对象的位掩码。 */
  public static readonly DRAWABLE_ZONE: number = Raw.DRAWABLE_ZONE
  /** 筛选 GEOMETRY2D 类可绘制对象的位掩码。 */
  public static readonly DRAWABLE_GEOMETRY2D: number = Raw.DRAWABLE_GEOMETRY2D
  /** 筛选 ANY 类可绘制对象的位掩码。 */
  public static readonly DRAWABLE_ANY: number = Raw.DRAWABLE_ANY
  /** Default viewmask. */
  public static readonly DEFAULT_VIEWMASK: number = Raw.DEFAULT_VIEWMASK
  /** Default lightmask. */
  public static readonly DEFAULT_LIGHTMASK: number = Raw.DEFAULT_LIGHTMASK
  /** Default shadowmask. */
  public static readonly DEFAULT_SHADOWMASK: number = Raw.DEFAULT_SHADOWMASK
  /** Default zonemask. */
  public static readonly DEFAULT_ZONEMASK: number = Raw.DEFAULT_ZONEMASK
  /** Maximum vertex lights. */
  public static readonly MAX_VERTEX_LIGHTS: number = Raw.MAX_VERTEX_LIGHTS
  /** Animation lod basescale constant for Drawable. */
  public static readonly ANIMATION_LOD_BASESCALE: number = Raw.ANIMATION_LOD_BASESCALE
}

/** 用于指定 drawable2D size 的引擎常量。 */
export class Drawable2DSize {
  private constructor() {}
  /** Pixel size constant for Drawable2D. */
  public static readonly PIXEL_SIZE: number = Raw.PIXEL_SIZE
}

/** 用于指定 file mode 的引擎常量。 */
export class FileMode {
  private constructor() {}
  /** FileMode 枚举中的 READ 取值。 */
  public static readonly FILE_READ: number = Raw.FILE_READ
  /** FileMode 枚举中的 WRITE 取值。 */
  public static readonly FILE_WRITE: number = Raw.FILE_WRITE
  /** FileMode 枚举中的 READWRITE 取值。 */
  public static readonly FILE_READWRITE: number = Raw.FILE_READWRITE
}

/** 用于指定 scan flags 的引擎常量。 */
export class ScanFlags {
  private constructor() {}
  /** 扫描目录时的 FILES 选项。 */
  public static readonly SCAN_FILES: number = Raw.SCAN_FILES
  /** 扫描目录时的 DIRS 选项。 */
  public static readonly SCAN_DIRS: number = Raw.SCAN_DIRS
  /** 扫描目录时的 HIDDEN 选项。 */
  public static readonly SCAN_HIDDEN: number = Raw.SCAN_HIDDEN
}

/** 用于指定 float curve interpolation 的引擎常量。 */
export class FloatCurveInterpolation {
  private constructor() {}
  /** Serialized as "Constant". */
  public static readonly FLOAT_CURVE_CONSTANT: number = Raw.FLOAT_CURVE_CONSTANT
  /** Serialized as "Linear". */
  public static readonly FLOAT_CURVE_LINEAR: number = Raw.FLOAT_CURVE_LINEAR
  /** Serialized as "Cubic". */
  public static readonly FLOAT_CURVE_CUBIC: number = Raw.FLOAT_CURVE_CUBIC
}

/** 用于指定 float curve tangent mode 的引擎常量。 */
export class FloatCurveTangentMode {
  private constructor() {}
  /** Serialized as "Auto". */
  public static readonly FLOAT_CURVE_TANGENT_AUTO: number = Raw.FLOAT_CURVE_TANGENT_AUTO
  /** Serialized as "User". */
  public static readonly FLOAT_CURVE_TANGENT_USER: number = Raw.FLOAT_CURVE_TANGENT_USER
  /** Serialized as "Break". */
  public static readonly FLOAT_CURVE_TANGENT_BREAK: number = Raw.FLOAT_CURVE_TANGENT_BREAK
}

/** 用于指定 float curve tangent weight mode 的引擎常量。 */
export class FloatCurveTangentWeightMode {
  private constructor() {}
  /** Serialized as "None". */
  public static readonly FLOAT_CURVE_WEIGHT_NONE: number = Raw.FLOAT_CURVE_WEIGHT_NONE
  /** Serialized as "Arrive". */
  public static readonly FLOAT_CURVE_WEIGHT_ARRIVE: number = Raw.FLOAT_CURVE_WEIGHT_ARRIVE
  /** Serialized as "Leave". */
  public static readonly FLOAT_CURVE_WEIGHT_LEAVE: number = Raw.FLOAT_CURVE_WEIGHT_LEAVE
  /** Serialized as "Both". */
  public static readonly FLOAT_CURVE_WEIGHT_BOTH: number = Raw.FLOAT_CURVE_WEIGHT_BOTH
}

/** 用于指定 float curve extrapolation 的引擎常量。 */
export class FloatCurveExtrapolation {
  private constructor() {}
  /** Serialized as "Constant". */
  public static readonly FLOAT_CURVE_EXTRAPOLATE_CONSTANT: number =
    Raw.FLOAT_CURVE_EXTRAPOLATE_CONSTANT
  /** Serialized as "Linear". */
  public static readonly FLOAT_CURVE_EXTRAPOLATE_LINEAR: number = Raw.FLOAT_CURVE_EXTRAPOLATE_LINEAR
  /** Serialized as "Cycle". */
  public static readonly FLOAT_CURVE_EXTRAPOLATE_CYCLE: number = Raw.FLOAT_CURVE_EXTRAPOLATE_CYCLE
  /** Serialized as "CycleWithOffset". */
  public static readonly FLOAT_CURVE_EXTRAPOLATE_CYCLE_OFFSET: number =
    Raw.FLOAT_CURVE_EXTRAPOLATE_CYCLE_OFFSET
  /** Serialized as "Oscillate". */
  public static readonly FLOAT_CURVE_EXTRAPOLATE_OSCILLATE: number =
    Raw.FLOAT_CURVE_EXTRAPOLATE_OSCILLATE
}

/** 用于指定 font type 的引擎常量。 */
export class FontType {
  private constructor() {}
  /** FontType 枚举中的 NONE 取值。 */
  public static readonly FONT_NONE: number = Raw.FONT_NONE
  /** FontType 枚举中的 FREETYPE 取值。 */
  public static readonly FONT_FREETYPE: number = Raw.FONT_FREETYPE
  /** FontType 枚举中的 BITMAP 取值。 */
  public static readonly FONT_BITMAP: number = Raw.FONT_BITMAP
  /** Maximum font types. */
  public static readonly MAX_FONT_TYPES: number = Raw.MAX_FONT_TYPES
}

/** 用于指定 frustum plane 的引擎常量。 */
export class FrustumPlane {
  private constructor() {}
  /** FrustumPlane 枚举中的 NEAR 取值。 */
  public static readonly PLANE_NEAR: number = Raw.PLANE_NEAR
  /** FrustumPlane 枚举中的 LEFT 取值。 */
  public static readonly PLANE_LEFT: number = Raw.PLANE_LEFT
  /** FrustumPlane 枚举中的 RIGHT 取值。 */
  public static readonly PLANE_RIGHT: number = Raw.PLANE_RIGHT
  /** FrustumPlane 枚举中的 UP 取值。 */
  public static readonly PLANE_UP: number = Raw.PLANE_UP
  /** FrustumPlane 枚举中的 DOWN 取值。 */
  public static readonly PLANE_DOWN: number = Raw.PLANE_DOWN
  /** FrustumPlane 枚举中的 FAR 取值。 */
  public static readonly PLANE_FAR: number = Raw.PLANE_FAR
}

/** 用于指定 frustum size 的引擎常量。 */
export class FrustumSize {
  private constructor() {}
  /** Num frustum planes constant for Frustum. */
  public static readonly NUM_FRUSTUM_PLANES: number = Raw.NUM_FRUSTUM_PLANES
  /** Num frustum vertices constant for Frustum. */
  public static readonly NUM_FRUSTUM_VERTICES: number = Raw.NUM_FRUSTUM_VERTICES
}

/** 用于指定 primitive type 的引擎常量。 */
export class PrimitiveType {
  private constructor() {}
  /** PrimitiveType 枚举中的 LIST 取值。 */
  public static readonly TRIANGLE_LIST: number = Raw.TRIANGLE_LIST
  /** PrimitiveType 枚举中的 LIST 取值。 */
  public static readonly LINE_LIST: number = Raw.LINE_LIST
  /** PrimitiveType 枚举中的 LIST 取值。 */
  public static readonly POINT_LIST: number = Raw.POINT_LIST
  /** PrimitiveType 枚举中的 STRIP 取值。 */
  public static readonly TRIANGLE_STRIP: number = Raw.TRIANGLE_STRIP
  /** PrimitiveType 枚举中的 STRIP 取值。 */
  public static readonly LINE_STRIP: number = Raw.LINE_STRIP
  /** PrimitiveType 枚举中的 FAN 取值。 */
  public static readonly TRIANGLE_FAN: number = Raw.TRIANGLE_FAN
}

/** 用于指定 geometry type 的引擎常量。 */
export class GeometryType {
  private constructor() {}
  /** GeometryType 枚举中的 STATIC 取值。 */
  public static readonly GEOM_STATIC: number = Raw.GEOM_STATIC
  /** GeometryType 枚举中的 SKINNED 取值。 */
  public static readonly GEOM_SKINNED: number = Raw.GEOM_SKINNED
  /** GeometryType 枚举中的 INSTANCED 取值。 */
  public static readonly GEOM_INSTANCED: number = Raw.GEOM_INSTANCED
  /** GeometryType 枚举中的 BILLBOARD 取值。 */
  public static readonly GEOM_BILLBOARD: number = Raw.GEOM_BILLBOARD
  /** GeometryType 枚举中的 STATIC NOINSTANCING 取值。 */
  public static readonly GEOM_STATIC_NOINSTANCING: number = Raw.GEOM_STATIC_NOINSTANCING
  /** Maximum geometrytypes. */
  public static readonly MAX_GEOMETRYTYPES: number = Raw.MAX_GEOMETRYTYPES
}

/** 用于指定 blend mode 的引擎常量。 */
export class BlendMode {
  private constructor() {}
  /** BlendMode 枚举中的 REPLACE 取值。 */
  public static readonly BLEND_REPLACE: number = Raw.BLEND_REPLACE
  /** BlendMode 枚举中的 ADD 取值。 */
  public static readonly BLEND_ADD: number = Raw.BLEND_ADD
  /** BlendMode 枚举中的 MULTIPLY 取值。 */
  public static readonly BLEND_MULTIPLY: number = Raw.BLEND_MULTIPLY
  /** BlendMode 枚举中的 ALPHA 取值。 */
  public static readonly BLEND_ALPHA: number = Raw.BLEND_ALPHA
  /** BlendMode 枚举中的 ADDALPHA 取值。 */
  public static readonly BLEND_ADDALPHA: number = Raw.BLEND_ADDALPHA
  /** BlendMode 枚举中的 PREMULALPHA 取值。 */
  public static readonly BLEND_PREMULALPHA: number = Raw.BLEND_PREMULALPHA
  /** BlendMode 枚举中的 INVDESTALPHA 取值。 */
  public static readonly BLEND_INVDESTALPHA: number = Raw.BLEND_INVDESTALPHA
  /** BlendMode 枚举中的 SUBTRACT 取值。 */
  public static readonly BLEND_SUBTRACT: number = Raw.BLEND_SUBTRACT
  /** BlendMode 枚举中的 SUBTRACTALPHA 取值。 */
  public static readonly BLEND_SUBTRACTALPHA: number = Raw.BLEND_SUBTRACTALPHA
  /** Maximum blendmodes. */
  public static readonly MAX_BLENDMODES: number = Raw.MAX_BLENDMODES
}

/** 用于指定 compare mode 的引擎常量。 */
export class CompareMode {
  private constructor() {}
  /** CompareMode 枚举中的 ALWAYS 取值。 */
  public static readonly CMP_ALWAYS: number = Raw.CMP_ALWAYS
  /** CompareMode 枚举中的 EQUAL 取值。 */
  public static readonly CMP_EQUAL: number = Raw.CMP_EQUAL
  /** CompareMode 枚举中的 NOTEQUAL 取值。 */
  public static readonly CMP_NOTEQUAL: number = Raw.CMP_NOTEQUAL
  /** CompareMode 枚举中的 LESS 取值。 */
  public static readonly CMP_LESS: number = Raw.CMP_LESS
  /** CompareMode 枚举中的 LESSEQUAL 取值。 */
  public static readonly CMP_LESSEQUAL: number = Raw.CMP_LESSEQUAL
  /** CompareMode 枚举中的 GREATER 取值。 */
  public static readonly CMP_GREATER: number = Raw.CMP_GREATER
  /** CompareMode 枚举中的 GREATEREQUAL 取值。 */
  public static readonly CMP_GREATEREQUAL: number = Raw.CMP_GREATEREQUAL
  /** Maximum comparemodes. */
  public static readonly MAX_COMPAREMODES: number = Raw.MAX_COMPAREMODES
}

/** 用于指定 cull mode 的引擎常量。 */
export class CullMode {
  private constructor() {}
  /** CullMode 枚举中的 NONE 取值。 */
  public static readonly CULL_NONE: number = Raw.CULL_NONE
  /** CullMode 枚举中的 CCW 取值。 */
  public static readonly CULL_CCW: number = Raw.CULL_CCW
  /** CullMode 枚举中的 CW 取值。 */
  public static readonly CULL_CW: number = Raw.CULL_CW
  /** Maximum cullmodes. */
  public static readonly MAX_CULLMODES: number = Raw.MAX_CULLMODES
}

/** 用于指定 fill mode 的引擎常量。 */
export class FillMode {
  private constructor() {}
  /** FillMode 枚举中的 SOLID 取值。 */
  public static readonly FILL_SOLID: number = Raw.FILL_SOLID
  /** FillMode 枚举中的 WIREFRAME 取值。 */
  public static readonly FILL_WIREFRAME: number = Raw.FILL_WIREFRAME
  /** FillMode 枚举中的 POINT 取值。 */
  public static readonly FILL_POINT: number = Raw.FILL_POINT
}

/** 用于指定 stencil op 的引擎常量。 */
export class StencilOp {
  private constructor() {}
  /** StencilOp 枚举中的 KEEP 取值。 */
  public static readonly OP_KEEP: number = Raw.OP_KEEP
  /** StencilOp 枚举中的 ZERO 取值。 */
  public static readonly OP_ZERO: number = Raw.OP_ZERO
  /** StencilOp 枚举中的 REF 取值。 */
  public static readonly OP_REF: number = Raw.OP_REF
  /** StencilOp 枚举中的 INCR 取值。 */
  public static readonly OP_INCR: number = Raw.OP_INCR
  /** StencilOp 枚举中的 DECR 取值。 */
  public static readonly OP_DECR: number = Raw.OP_DECR
}

/** 用于指定 lock state 的引擎常量。 */
export class LockState {
  private constructor() {}
  /** LockState 枚举中的 NONE 取值。 */
  public static readonly LOCK_NONE: number = Raw.LOCK_NONE
  /** LockState 枚举中的 HARDWARE 取值。 */
  public static readonly LOCK_HARDWARE: number = Raw.LOCK_HARDWARE
  /** LockState 枚举中的 SHADOW 取值。 */
  public static readonly LOCK_SHADOW: number = Raw.LOCK_SHADOW
  /** LockState 枚举中的 SCRATCH 取值。 */
  public static readonly LOCK_SCRATCH: number = Raw.LOCK_SCRATCH
}

/** 用于指定 legacy vertex element 的引擎常量。 */
export class LegacyVertexElement {
  private constructor() {}
  /** LegacyVertexElement 枚举中的 POSITION 取值。 */
  public static readonly ELEMENT_POSITION: number = Raw.ELEMENT_POSITION
  /** LegacyVertexElement 枚举中的 NORMAL 取值。 */
  public static readonly ELEMENT_NORMAL: number = Raw.ELEMENT_NORMAL
  /** LegacyVertexElement 枚举中的 COLOR 取值。 */
  public static readonly ELEMENT_COLOR: number = Raw.ELEMENT_COLOR
  /** LegacyVertexElement 枚举中的 TEXCOORD1 取值。 */
  public static readonly ELEMENT_TEXCOORD1: number = Raw.ELEMENT_TEXCOORD1
  /** LegacyVertexElement 枚举中的 TEXCOORD2 取值。 */
  public static readonly ELEMENT_TEXCOORD2: number = Raw.ELEMENT_TEXCOORD2
  /** LegacyVertexElement 枚举中的 CUBETEXCOORD1 取值。 */
  public static readonly ELEMENT_CUBETEXCOORD1: number = Raw.ELEMENT_CUBETEXCOORD1
  /** LegacyVertexElement 枚举中的 CUBETEXCOORD2 取值。 */
  public static readonly ELEMENT_CUBETEXCOORD2: number = Raw.ELEMENT_CUBETEXCOORD2
  /** LegacyVertexElement 枚举中的 TANGENT 取值。 */
  public static readonly ELEMENT_TANGENT: number = Raw.ELEMENT_TANGENT
  /** LegacyVertexElement 枚举中的 BLENDWEIGHTS 取值。 */
  public static readonly ELEMENT_BLENDWEIGHTS: number = Raw.ELEMENT_BLENDWEIGHTS
  /** LegacyVertexElement 枚举中的 BLENDINDICES 取值。 */
  public static readonly ELEMENT_BLENDINDICES: number = Raw.ELEMENT_BLENDINDICES
  /** LegacyVertexElement 枚举中的 INSTANCEMATRIX1 取值。 */
  public static readonly ELEMENT_INSTANCEMATRIX1: number = Raw.ELEMENT_INSTANCEMATRIX1
  /** LegacyVertexElement 枚举中的 INSTANCEMATRIX2 取值。 */
  public static readonly ELEMENT_INSTANCEMATRIX2: number = Raw.ELEMENT_INSTANCEMATRIX2
  /** LegacyVertexElement 枚举中的 INSTANCEMATRIX3 取值。 */
  public static readonly ELEMENT_INSTANCEMATRIX3: number = Raw.ELEMENT_INSTANCEMATRIX3
  /** LegacyVertexElement 枚举中的 OBJECTINDEX 取值。 */
  public static readonly ELEMENT_OBJECTINDEX: number = Raw.ELEMENT_OBJECTINDEX
  /** Maximum legacy vertex elements. */
  public static readonly MAX_LEGACY_VERTEX_ELEMENTS: number = Raw.MAX_LEGACY_VERTEX_ELEMENTS
}

/** 用于指定 vertex element type 的引擎常量。 */
export class VertexElementType {
  private constructor() {}
  /** VertexElementType 枚举中的 INT 取值。 */
  public static readonly TYPE_INT: number = Raw.TYPE_INT
  /** VertexElementType 枚举中的 FLOAT 取值。 */
  public static readonly TYPE_FLOAT: number = Raw.TYPE_FLOAT
  /** VertexElementType 枚举中的 VECTOR2 取值。 */
  public static readonly TYPE_VECTOR2: number = Raw.TYPE_VECTOR2
  /** VertexElementType 枚举中的 VECTOR3 取值。 */
  public static readonly TYPE_VECTOR3: number = Raw.TYPE_VECTOR3
  /** VertexElementType 枚举中的 VECTOR4 取值。 */
  public static readonly TYPE_VECTOR4: number = Raw.TYPE_VECTOR4
  /** VertexElementType 枚举中的 UBYTE4 取值。 */
  public static readonly TYPE_UBYTE4: number = Raw.TYPE_UBYTE4
  /** VertexElementType 枚举中的 UBYTE4 NORM 取值。 */
  public static readonly TYPE_UBYTE4_NORM: number = Raw.TYPE_UBYTE4_NORM
  /** Maximum vertex element types. */
  public static readonly MAX_VERTEX_ELEMENT_TYPES: number = Raw.MAX_VERTEX_ELEMENT_TYPES
}

/** 用于指定 vertex element semantic 的引擎常量。 */
export class VertexElementSemantic {
  private constructor() {}
  /** VertexElementSemantic 枚举中的 POSITION 取值。 */
  public static readonly SEM_POSITION: number = Raw.SEM_POSITION
  /** VertexElementSemantic 枚举中的 NORMAL 取值。 */
  public static readonly SEM_NORMAL: number = Raw.SEM_NORMAL
  /** VertexElementSemantic 枚举中的 BINORMAL 取值。 */
  public static readonly SEM_BINORMAL: number = Raw.SEM_BINORMAL
  /** VertexElementSemantic 枚举中的 TANGENT 取值。 */
  public static readonly SEM_TANGENT: number = Raw.SEM_TANGENT
  /** VertexElementSemantic 枚举中的 TEXCOORD 取值。 */
  public static readonly SEM_TEXCOORD: number = Raw.SEM_TEXCOORD
  /** VertexElementSemantic 枚举中的 COLOR 取值。 */
  public static readonly SEM_COLOR: number = Raw.SEM_COLOR
  /** VertexElementSemantic 枚举中的 BLENDWEIGHTS 取值。 */
  public static readonly SEM_BLENDWEIGHTS: number = Raw.SEM_BLENDWEIGHTS
  /** VertexElementSemantic 枚举中的 BLENDINDICES 取值。 */
  public static readonly SEM_BLENDINDICES: number = Raw.SEM_BLENDINDICES
  /** VertexElementSemantic 枚举中的 OBJECTINDEX 取值。 */
  public static readonly SEM_OBJECTINDEX: number = Raw.SEM_OBJECTINDEX
  /** Maximum vertex element semantics. */
  public static readonly MAX_VERTEX_ELEMENT_SEMANTICS: number = Raw.MAX_VERTEX_ELEMENT_SEMANTICS
}

/** 用于指定 texture filter mode 的引擎常量。 */
export class TextureFilterMode {
  private constructor() {}
  /** TextureFilterMode 枚举中的 NEAREST 取值。 */
  public static readonly FILTER_NEAREST: number = Raw.FILTER_NEAREST
  /** TextureFilterMode 枚举中的 BILINEAR 取值。 */
  public static readonly FILTER_BILINEAR: number = Raw.FILTER_BILINEAR
  /** TextureFilterMode 枚举中的 TRILINEAR 取值。 */
  public static readonly FILTER_TRILINEAR: number = Raw.FILTER_TRILINEAR
  /** TextureFilterMode 枚举中的 ANISOTROPIC 取值。 */
  public static readonly FILTER_ANISOTROPIC: number = Raw.FILTER_ANISOTROPIC
  /** TextureFilterMode 枚举中的 NEAREST ANISOTROPIC 取值。 */
  public static readonly FILTER_NEAREST_ANISOTROPIC: number = Raw.FILTER_NEAREST_ANISOTROPIC
  /** TextureFilterMode 枚举中的 DEFAULT 取值。 */
  public static readonly FILTER_DEFAULT: number = Raw.FILTER_DEFAULT
  /** Maximum filtermodes. */
  public static readonly MAX_FILTERMODES: number = Raw.MAX_FILTERMODES
}

/** 用于指定 texture address mode 的引擎常量。 */
export class TextureAddressMode {
  private constructor() {}
  /** TextureAddressMode 枚举中的 WRAP 取值。 */
  public static readonly ADDRESS_WRAP: number = Raw.ADDRESS_WRAP
  /** TextureAddressMode 枚举中的 MIRROR 取值。 */
  public static readonly ADDRESS_MIRROR: number = Raw.ADDRESS_MIRROR
  /** TextureAddressMode 枚举中的 CLAMP 取值。 */
  public static readonly ADDRESS_CLAMP: number = Raw.ADDRESS_CLAMP
  /** TextureAddressMode 枚举中的 BORDER 取值。 */
  public static readonly ADDRESS_BORDER: number = Raw.ADDRESS_BORDER
  /** Maximum addressmodes. */
  public static readonly MAX_ADDRESSMODES: number = Raw.MAX_ADDRESSMODES
}

/** 用于指定 texture coordinate 的引擎常量。 */
export class TextureCoordinate {
  private constructor() {}
  /** TextureCoordinate 枚举中的 U 取值。 */
  public static readonly COORD_U: number = Raw.COORD_U
  /** TextureCoordinate 枚举中的 V 取值。 */
  public static readonly COORD_V: number = Raw.COORD_V
  /** TextureCoordinate 枚举中的 W 取值。 */
  public static readonly COORD_W: number = Raw.COORD_W
  /** Maximum coords. */
  public static readonly MAX_COORDS: number = Raw.MAX_COORDS
}

/** 用于指定 texture usage 的引擎常量。 */
export class TextureUsage {
  private constructor() {}
  /** TextureUsage 枚举中的 STATIC 取值。 */
  public static readonly TEXTURE_STATIC: number = Raw.TEXTURE_STATIC
  /** TextureUsage 枚举中的 DYNAMIC 取值。 */
  public static readonly TEXTURE_DYNAMIC: number = Raw.TEXTURE_DYNAMIC
  /** TextureUsage 枚举中的 RENDERTARGET 取值。 */
  public static readonly TEXTURE_RENDERTARGET: number = Raw.TEXTURE_RENDERTARGET
  /** TextureUsage 枚举中的 DEPTHSTENCIL 取值。 */
  public static readonly TEXTURE_DEPTHSTENCIL: number = Raw.TEXTURE_DEPTHSTENCIL
}

/** 用于指定 cube map face 的引擎常量。 */
export class CubeMapFace {
  private constructor() {}
  /** CubeMapFace 枚举中的 POSITIVE X 取值。 */
  public static readonly FACE_POSITIVE_X: number = Raw.FACE_POSITIVE_X
  /** CubeMapFace 枚举中的 NEGATIVE X 取值。 */
  public static readonly FACE_NEGATIVE_X: number = Raw.FACE_NEGATIVE_X
  /** CubeMapFace 枚举中的 POSITIVE Y 取值。 */
  public static readonly FACE_POSITIVE_Y: number = Raw.FACE_POSITIVE_Y
  /** CubeMapFace 枚举中的 NEGATIVE Y 取值。 */
  public static readonly FACE_NEGATIVE_Y: number = Raw.FACE_NEGATIVE_Y
  /** CubeMapFace 枚举中的 POSITIVE Z 取值。 */
  public static readonly FACE_POSITIVE_Z: number = Raw.FACE_POSITIVE_Z
  /** CubeMapFace 枚举中的 NEGATIVE Z 取值。 */
  public static readonly FACE_NEGATIVE_Z: number = Raw.FACE_NEGATIVE_Z
  /** Maximum cubemap faces. */
  public static readonly MAX_CUBEMAP_FACES: number = Raw.MAX_CUBEMAP_FACES
}

/** 用于指定 render surface update mode 的引擎常量。 */
export class RenderSurfaceUpdateMode {
  private constructor() {}
  /** RenderSurfaceUpdateMode 枚举中的 MANUALUPDATE 取值。 */
  public static readonly SURFACE_MANUALUPDATE: number = Raw.SURFACE_MANUALUPDATE
  /** RenderSurfaceUpdateMode 枚举中的 UPDATEVISIBLE 取值。 */
  public static readonly SURFACE_UPDATEVISIBLE: number = Raw.SURFACE_UPDATEVISIBLE
  /** RenderSurfaceUpdateMode 枚举中的 UPDATEALWAYS 取值。 */
  public static readonly SURFACE_UPDATEALWAYS: number = Raw.SURFACE_UPDATEALWAYS
}

/** 用于指定 shader type 的引擎常量。 */
export class ShaderType {
  private constructor() {}
  /** ShaderType 枚举中的 VS 取值。 */
  public static readonly VS: number = Raw.VS
  /** ShaderType 枚举中的 PS 取值。 */
  public static readonly PS: number = Raw.PS
}

/** 用于指定 builtin texture 的引擎常量。 */
export class BuiltinTexture {
  private constructor() {}
  /** BuiltinTexture 枚举中的 TEXTURE NONE 取值。 */
  public static readonly BUILTIN_TEXTURE_NONE: number = Raw.BUILTIN_TEXTURE_NONE
  /** BuiltinTexture 枚举中的 TEXTURE ENVIRONMENT BRDF 取值。 */
  public static readonly BUILTIN_TEXTURE_ENVIRONMENT_BRDF: number =
    Raw.BUILTIN_TEXTURE_ENVIRONMENT_BRDF
  /** BuiltinTexture 枚举中的 TEXTURE VOXEL PALETTE REPLICATED 取值。 */
  public static readonly BUILTIN_TEXTURE_VOXEL_PALETTE_REPLICATED: number =
    Raw.BUILTIN_TEXTURE_VOXEL_PALETTE_REPLICATED
  /** BuiltinTexture 枚举中的 TEXTURE VOXEL PALETTE LOCAL 取值。 */
  public static readonly BUILTIN_TEXTURE_VOXEL_PALETTE_LOCAL: number =
    Raw.BUILTIN_TEXTURE_VOXEL_PALETTE_LOCAL
}

/** 用于指定 texture unit 的引擎常量。 */
export class TextureUnit {
  private constructor() {}
  /** TextureUnit 枚举中的 DIFFUSE 取值。 */
  public static readonly TU_DIFFUSE: number = Raw.TU_DIFFUSE
  /** TextureUnit 枚举中的 ALBEDOBUFFER 取值。 */
  public static readonly TU_ALBEDOBUFFER: number = Raw.TU_ALBEDOBUFFER
  /** TextureUnit 枚举中的 NORMAL 取值。 */
  public static readonly TU_NORMAL: number = Raw.TU_NORMAL
  /** TextureUnit 枚举中的 NORMALBUFFER 取值。 */
  public static readonly TU_NORMALBUFFER: number = Raw.TU_NORMALBUFFER
  /** TextureUnit 枚举中的 SPECULAR 取值。 */
  public static readonly TU_SPECULAR: number = Raw.TU_SPECULAR
  /** TextureUnit 枚举中的 EMISSIVE 取值。 */
  public static readonly TU_EMISSIVE: number = Raw.TU_EMISSIVE
  /** TextureUnit 枚举中的 ENVIRONMENT 取值。 */
  public static readonly TU_ENVIRONMENT: number = Raw.TU_ENVIRONMENT
}

/** 用于指定 face camera mode 的引擎常量。 */
export class FaceCameraMode {
  private constructor() {}
  /** FaceCameraMode 枚举中的 NONE 取值。 */
  public static readonly FC_NONE: number = Raw.FC_NONE
  /** FaceCameraMode 枚举中的 ROTATE XYZ 取值。 */
  public static readonly FC_ROTATE_XYZ: number = Raw.FC_ROTATE_XYZ
  /** FaceCameraMode 枚举中的 ROTATE Y 取值。 */
  public static readonly FC_ROTATE_Y: number = Raw.FC_ROTATE_Y
  /** FaceCameraMode 枚举中的 LOOKAT XYZ 取值。 */
  public static readonly FC_LOOKAT_XYZ: number = Raw.FC_LOOKAT_XYZ
  /** FaceCameraMode 枚举中的 LOOKAT Y 取值。 */
  public static readonly FC_LOOKAT_Y: number = Raw.FC_LOOKAT_Y
  /** FaceCameraMode 枚举中的 LOOKAT MIXED 取值。 */
  public static readonly FC_LOOKAT_MIXED: number = Raw.FC_LOOKAT_MIXED
  /** FaceCameraMode 枚举中的 DIRECTION 取值。 */
  public static readonly FC_DIRECTION: number = Raw.FC_DIRECTION
}

/** 用于指定 shadow quality 的引擎常量。 */
export class ShadowQuality {
  private constructor() {}
  /** ShadowQuality 枚举中的 SIMPLE 16BIT 取值。 */
  public static readonly SHADOWQUALITY_SIMPLE_16BIT: number = Raw.SHADOWQUALITY_SIMPLE_16BIT
  /** ShadowQuality 枚举中的 SIMPLE 24BIT 取值。 */
  public static readonly SHADOWQUALITY_SIMPLE_24BIT: number = Raw.SHADOWQUALITY_SIMPLE_24BIT
  /** ShadowQuality 枚举中的 PCF 16BIT 取值。 */
  public static readonly SHADOWQUALITY_PCF_16BIT: number = Raw.SHADOWQUALITY_PCF_16BIT
  /** ShadowQuality 枚举中的 PCF 24BIT 取值。 */
  public static readonly SHADOWQUALITY_PCF_24BIT: number = Raw.SHADOWQUALITY_PCF_24BIT
  /** ShadowQuality 枚举中的 VSM 取值。 */
  public static readonly SHADOWQUALITY_VSM: number = Raw.SHADOWQUALITY_VSM
  /** ShadowQuality 枚举中的 BLUR VSM 取值。 */
  public static readonly SHADOWQUALITY_BLUR_VSM: number = Raw.SHADOWQUALITY_BLUR_VSM
}

/** 用于指定 shadow cascade layout 的引擎常量。 */
export class ShadowCascadeLayout {
  private constructor() {}
  /** ShadowCascadeLayout 枚举中的 CASCADE DESKTOP 取值。 */
  public static readonly SHADOW_CASCADE_DESKTOP: number = Raw.SHADOW_CASCADE_DESKTOP
  /** ShadowCascadeLayout 枚举中的 CASCADE MOBILE 取值。 */
  public static readonly SHADOW_CASCADE_MOBILE: number = Raw.SHADOW_CASCADE_MOBILE
}

/** 用于指定 volumetric fog quality 的引擎常量。 */
export class VolumetricFogQuality {
  private constructor() {}
  /** VolumetricFogQuality 枚举中的 FOG QUALITY LOW 取值。 */
  public static readonly VOLUMETRIC_FOG_QUALITY_LOW: number = Raw.VOLUMETRIC_FOG_QUALITY_LOW
  /** VolumetricFogQuality 枚举中的 FOG QUALITY HIGH 取值。 */
  public static readonly VOLUMETRIC_FOG_QUALITY_HIGH: number = Raw.VOLUMETRIC_FOG_QUALITY_HIGH
  /** VolumetricFogQuality 枚举中的 FOG QUALITY ULTRA 取值。 */
  public static readonly VOLUMETRIC_FOG_QUALITY_ULTRA: number = Raw.VOLUMETRIC_FOG_QUALITY_ULTRA
}

/** 用于指定 material quality 的引擎常量。 */
export class MaterialQuality {
  private constructor() {}
  /** MaterialQuality 枚举中的 LOW 取值。 */
  public static readonly QUALITY_LOW: number = Raw.QUALITY_LOW
  /** MaterialQuality 枚举中的 MEDIUM 取值。 */
  public static readonly QUALITY_MEDIUM: number = Raw.QUALITY_MEDIUM
  /** MaterialQuality 枚举中的 HIGH 取值。 */
  public static readonly QUALITY_HIGH: number = Raw.QUALITY_HIGH
  /** MaterialQuality 枚举中的 MAX 取值。 */
  public static readonly QUALITY_MAX: number = Raw.QUALITY_MAX
}

/** 用于指定 clear target 的引擎常量。 */
export class ClearTarget {
  private constructor() {}
  /** ClearTarget 枚举中的 COLOR 取值。 */
  public static readonly CLEAR_COLOR: number = Raw.CLEAR_COLOR
  /** ClearTarget 枚举中的 DEPTH 取值。 */
  public static readonly CLEAR_DEPTH: number = Raw.CLEAR_DEPTH
  /** ClearTarget 枚举中的 STENCIL 取值。 */
  public static readonly CLEAR_STENCIL: number = Raw.CLEAR_STENCIL
}

/** 用于指定 vertex mask 的引擎常量。 */
export class VertexMask {
  private constructor() {}
  /** 顶点数据的 NONE 分量掩码。 */
  public static readonly MASK_NONE: number = Raw.MASK_NONE
  /** 顶点数据的 POSITION 分量掩码。 */
  public static readonly MASK_POSITION: number = Raw.MASK_POSITION
  /** 顶点数据的 NORMAL 分量掩码。 */
  public static readonly MASK_NORMAL: number = Raw.MASK_NORMAL
  /** 顶点数据的 COLOR 分量掩码。 */
  public static readonly MASK_COLOR: number = Raw.MASK_COLOR
  /** 顶点数据的 TEXCOORD1 分量掩码。 */
  public static readonly MASK_TEXCOORD1: number = Raw.MASK_TEXCOORD1
  /** 顶点数据的 TEXCOORD2 分量掩码。 */
  public static readonly MASK_TEXCOORD2: number = Raw.MASK_TEXCOORD2
  /** 顶点数据的 CUBETEXCOORD1 分量掩码。 */
  public static readonly MASK_CUBETEXCOORD1: number = Raw.MASK_CUBETEXCOORD1
  /** 顶点数据的 CUBETEXCOORD2 分量掩码。 */
  public static readonly MASK_CUBETEXCOORD2: number = Raw.MASK_CUBETEXCOORD2
  /** 顶点数据的 TANGENT 分量掩码。 */
  public static readonly MASK_TANGENT: number = Raw.MASK_TANGENT
  /** 顶点数据的 BLENDWEIGHTS 分量掩码。 */
  public static readonly MASK_BLENDWEIGHTS: number = Raw.MASK_BLENDWEIGHTS
  /** 顶点数据的 BLENDINDICES 分量掩码。 */
  public static readonly MASK_BLENDINDICES: number = Raw.MASK_BLENDINDICES
  /** 顶点数据的 INSTANCEMATRIX1 分量掩码。 */
  public static readonly MASK_INSTANCEMATRIX1: number = Raw.MASK_INSTANCEMATRIX1
  /** 顶点数据的 INSTANCEMATRIX2 分量掩码。 */
  public static readonly MASK_INSTANCEMATRIX2: number = Raw.MASK_INSTANCEMATRIX2
  /** 顶点数据的 INSTANCEMATRIX3 分量掩码。 */
  public static readonly MASK_INSTANCEMATRIX3: number = Raw.MASK_INSTANCEMATRIX3
  /** 顶点数据的 OBJECTINDEX 分量掩码。 */
  public static readonly MASK_OBJECTINDEX: number = Raw.MASK_OBJECTINDEX
}

/** 用于指定 graphics limits 的引擎常量。 */
export class GraphicsLimits {
  private constructor() {}
  /** Maximum material texture units. */
  public static readonly MAX_MATERIAL_TEXTURE_UNITS: number = Raw.MAX_MATERIAL_TEXTURE_UNITS
}

/** 用于指定 grass plant type 的引擎常量。 */
export class GrassPlantType {
  private constructor() {}
  /** Curved grass blades. */
  public static readonly GRASS_PLANT_BLADE: number = Raw.GRASS_PLANT_BLADE
  /** Thin stems carrying a flower head (a cupped fan of petals); three green petals make clover. */
  public static readonly GRASS_PLANT_FLOWER: number = Raw.GRASS_PLANT_FLOWER
}

/** 用于指定 grass limits 的引擎常量。 */
export class GrassLimits {
  private constructor() {}
  /** Maximum grass interactors. */
  public static readonly MAX_GRASS_INTERACTORS: number = Raw.MAX_GRASS_INTERACTORS
}

/** 用于指定 http method 的引擎常量。 */
export class HttpMethod {
  private constructor() {}
  /** HttpMethod 枚举中的 GET 取值。 */
  public static readonly HTTP_GET: number = Raw.HTTP_GET
  /** HttpMethod 枚举中的 POST 取值。 */
  public static readonly HTTP_POST: number = Raw.HTTP_POST
  /** HttpMethod 枚举中的 PUT 取值。 */
  public static readonly HTTP_PUT: number = Raw.HTTP_PUT
  /** HttpMethod 枚举中的 DELETE 取值。 */
  public static readonly HTTP_DELETE: number = Raw.HTTP_DELETE
  /** HttpMethod 枚举中的 PATCH 取值。 */
  public static readonly HTTP_PATCH: number = Raw.HTTP_PATCH
}

/** 用于指定 http request state 的引擎常量。 */
export class HttpRequestState {
  private constructor() {}
  /** HttpRequestState 枚举中的 INITIALIZING 取值。 */
  public static readonly HTTP_INITIALIZING: number = Raw.HTTP_INITIALIZING
  /** HttpRequestState 枚举中的 ERROR 取值。 */
  public static readonly HTTP_ERROR: number = Raw.HTTP_ERROR
  /** HttpRequestState 枚举中的 OPEN 取值。 */
  public static readonly HTTP_OPEN: number = Raw.HTTP_OPEN
  /** HttpRequestState 枚举中的 CLOSED 取值。 */
  public static readonly HTTP_CLOSED: number = Raw.HTTP_CLOSED
}

/** 用于指定 compressed format 的引擎常量。 */
export class CompressedFormat {
  private constructor() {}
  /** CompressedFormat 枚举中的 NONE 取值。 */
  public static readonly CF_NONE: number = Raw.CF_NONE
  /** CompressedFormat 枚举中的 RGBA 取值。 */
  public static readonly CF_RGBA: number = Raw.CF_RGBA
  /** CompressedFormat 枚举中的 DXT1 取值。 */
  public static readonly CF_DXT1: number = Raw.CF_DXT1
  /** CompressedFormat 枚举中的 DXT3 取值。 */
  public static readonly CF_DXT3: number = Raw.CF_DXT3
  /** CompressedFormat 枚举中的 DXT5 取值。 */
  public static readonly CF_DXT5: number = Raw.CF_DXT5
  /** CompressedFormat 枚举中的 ETC1 取值。 */
  public static readonly CF_ETC1: number = Raw.CF_ETC1
  /** CompressedFormat 枚举中的 PVRTC RGB 2BPP 取值。 */
  public static readonly CF_PVRTC_RGB_2BPP: number = Raw.CF_PVRTC_RGB_2BPP
  /** CompressedFormat 枚举中的 PVRTC RGBA 2BPP 取值。 */
  public static readonly CF_PVRTC_RGBA_2BPP: number = Raw.CF_PVRTC_RGBA_2BPP
  /** CompressedFormat 枚举中的 PVRTC RGB 4BPP 取值。 */
  public static readonly CF_PVRTC_RGB_4BPP: number = Raw.CF_PVRTC_RGB_4BPP
  /** CompressedFormat 枚举中的 PVRTC RGBA 4BPP 取值。 */
  public static readonly CF_PVRTC_RGBA_4BPP: number = Raw.CF_PVRTC_RGBA_4BPP
}

/** 用于指定 mouse mode 的引擎常量。 */
export class MouseMode {
  private constructor() {}
  /** MouseMode 枚举中的 ABSOLUTE 取值。 */
  public static readonly MM_ABSOLUTE: number = Raw.MM_ABSOLUTE
  /** MouseMode 枚举中的 RELATIVE 取值。 */
  public static readonly MM_RELATIVE: number = Raw.MM_RELATIVE
  /** MouseMode 枚举中的 WRAP 取值。 */
  public static readonly MM_WRAP: number = Raw.MM_WRAP
  /** MouseMode 枚举中的 FREE 取值。 */
  public static readonly MM_FREE: number = Raw.MM_FREE
}

/** 鼠标按钮的位掩码。 */
export class MouseButton {
  private constructor() {}
  /** 鼠标按键 LEFT 的位掩码，用于按钮状态查询和事件判断。 */
  public static readonly MOUSEB_LEFT: number = Raw.MOUSEB_LEFT
  /** 鼠标按键 MIDDLE 的位掩码，用于按钮状态查询和事件判断。 */
  public static readonly MOUSEB_MIDDLE: number = Raw.MOUSEB_MIDDLE
  /** 鼠标按键 RIGHT 的位掩码，用于按钮状态查询和事件判断。 */
  public static readonly MOUSEB_RIGHT: number = Raw.MOUSEB_RIGHT
}

/** 用于指定 qualifier 的引擎常量。 */
export class Qualifier {
  private constructor() {}
  /** 修饰键 SHIFT 的位掩码，可与 Qualifiers 按位比较。 */
  public static readonly QUAL_SHIFT: number = Raw.QUAL_SHIFT
  /** 修饰键 CTRL 的位掩码，可与 Qualifiers 按位比较。 */
  public static readonly QUAL_CTRL: number = Raw.QUAL_CTRL
  /** 修饰键 ALT 的位掩码，可与 Qualifiers 按位比较。 */
  public static readonly QUAL_ALT: number = Raw.QUAL_ALT
  /** 修饰键 ANY 的位掩码，可与 Qualifiers 按位比较。 */
  public static readonly QUAL_ANY: number = Raw.QUAL_ANY
}

/** 逻辑键码，供 Input.instance 的按键查询和键盘事件使用。 */
export class Key {
  private constructor() {}
  /** 逻辑键码 UNKNOWN，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
  public static readonly KEY_UNKNOWN: number = Raw.KEY_UNKNOWN
  /** 逻辑键码 A，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
  public static readonly KEY_A: number = Raw.KEY_A
  /** 逻辑键码 B，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
  public static readonly KEY_B: number = Raw.KEY_B
  /** 逻辑键码 C，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
  public static readonly KEY_C: number = Raw.KEY_C
  /** 逻辑键码 D，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
  public static readonly KEY_D: number = Raw.KEY_D
  /** 逻辑键码 E，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
  public static readonly KEY_E: number = Raw.KEY_E
  /** 逻辑键码 F，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
  public static readonly KEY_F: number = Raw.KEY_F
  /** 逻辑键码 G，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
  public static readonly KEY_G: number = Raw.KEY_G
  /** 逻辑键码 H，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
  public static readonly KEY_H: number = Raw.KEY_H
  /** 逻辑键码 I，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
  public static readonly KEY_I: number = Raw.KEY_I
  /** 逻辑键码 J，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
  public static readonly KEY_J: number = Raw.KEY_J
  /** 逻辑键码 K，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
  public static readonly KEY_K: number = Raw.KEY_K
  /** 逻辑键码 L，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
  public static readonly KEY_L: number = Raw.KEY_L
  /** 逻辑键码 M，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
  public static readonly KEY_M: number = Raw.KEY_M
  /** 逻辑键码 N，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
  public static readonly KEY_N: number = Raw.KEY_N
  /** 逻辑键码 O，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
  public static readonly KEY_O: number = Raw.KEY_O
  /** 逻辑键码 P，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
  public static readonly KEY_P: number = Raw.KEY_P
  /** 逻辑键码 Q，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
  public static readonly KEY_Q: number = Raw.KEY_Q
  /** 逻辑键码 R，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
  public static readonly KEY_R: number = Raw.KEY_R
  /** 逻辑键码 S，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
  public static readonly KEY_S: number = Raw.KEY_S
  /** 逻辑键码 T，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
  public static readonly KEY_T: number = Raw.KEY_T
  /** 逻辑键码 U，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
  public static readonly KEY_U: number = Raw.KEY_U
  /** 逻辑键码 V，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
  public static readonly KEY_V: number = Raw.KEY_V
  /** 逻辑键码 W，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
  public static readonly KEY_W: number = Raw.KEY_W
  /** 逻辑键码 X，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
  public static readonly KEY_X: number = Raw.KEY_X
  /** 逻辑键码 Y，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
  public static readonly KEY_Y: number = Raw.KEY_Y
  /** 逻辑键码 Z，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
  public static readonly KEY_Z: number = Raw.KEY_Z
  /** 逻辑键码 0，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
  public static readonly KEY_0: number = Raw.KEY_0
  /** 逻辑键码 1，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
  public static readonly KEY_1: number = Raw.KEY_1
  /** 逻辑键码 2，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
  public static readonly KEY_2: number = Raw.KEY_2
  /** 逻辑键码 3，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
  public static readonly KEY_3: number = Raw.KEY_3
  /** 逻辑键码 4，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
  public static readonly KEY_4: number = Raw.KEY_4
  /** 逻辑键码 5，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
  public static readonly KEY_5: number = Raw.KEY_5
  /** 逻辑键码 6，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
  public static readonly KEY_6: number = Raw.KEY_6
  /** 逻辑键码 7，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
  public static readonly KEY_7: number = Raw.KEY_7
  /** 逻辑键码 8，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
  public static readonly KEY_8: number = Raw.KEY_8
  /** 逻辑键码 9，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
  public static readonly KEY_9: number = Raw.KEY_9
  /** 逻辑键码 BACKSPACE，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
  public static readonly KEY_BACKSPACE: number = Raw.KEY_BACKSPACE
  /** 逻辑键码 TAB，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
  public static readonly KEY_TAB: number = Raw.KEY_TAB
  /** 逻辑键码 RETURN，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
  public static readonly KEY_RETURN: number = Raw.KEY_RETURN
  /** 逻辑键码 RETURN2，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
  public static readonly KEY_RETURN2: number = Raw.KEY_RETURN2
  /** 逻辑键码 KP ENTER，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
  public static readonly KEY_KP_ENTER: number = Raw.KEY_KP_ENTER
  /** 逻辑键码 SHIFT，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
  public static readonly KEY_SHIFT: number = Raw.KEY_SHIFT
  /** 逻辑键码 CTRL，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
  public static readonly KEY_CTRL: number = Raw.KEY_CTRL
  /** 逻辑键码 ALT，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
  public static readonly KEY_ALT: number = Raw.KEY_ALT
  /** 逻辑键码 GUI，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
  public static readonly KEY_GUI: number = Raw.KEY_GUI
  /** 逻辑键码 PAUSE，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
  public static readonly KEY_PAUSE: number = Raw.KEY_PAUSE
  /** 逻辑键码 CAPSLOCK，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
  public static readonly KEY_CAPSLOCK: number = Raw.KEY_CAPSLOCK
  /** 逻辑键码 ESCAPE，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
  public static readonly KEY_ESCAPE: number = Raw.KEY_ESCAPE
  /** 逻辑键码 SPACE，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
  public static readonly KEY_SPACE: number = Raw.KEY_SPACE
  /** 逻辑键码 PAGEUP，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
  public static readonly KEY_PAGEUP: number = Raw.KEY_PAGEUP
  /** 逻辑键码 PAGEDOWN，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
  public static readonly KEY_PAGEDOWN: number = Raw.KEY_PAGEDOWN
  /** 逻辑键码 END，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
  public static readonly KEY_END: number = Raw.KEY_END
  /** 逻辑键码 HOME，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
  public static readonly KEY_HOME: number = Raw.KEY_HOME
  /** 逻辑键码 LEFT，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
  public static readonly KEY_LEFT: number = Raw.KEY_LEFT
  /** 逻辑键码 UP，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
  public static readonly KEY_UP: number = Raw.KEY_UP
  /** 逻辑键码 RIGHT，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
  public static readonly KEY_RIGHT: number = Raw.KEY_RIGHT
  /** 逻辑键码 DOWN，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
  public static readonly KEY_DOWN: number = Raw.KEY_DOWN
  /** 逻辑键码 SELECT，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
  public static readonly KEY_SELECT: number = Raw.KEY_SELECT
  /** 逻辑键码 PRINTSCREEN，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
  public static readonly KEY_PRINTSCREEN: number = Raw.KEY_PRINTSCREEN
  /** 逻辑键码 INSERT，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
  public static readonly KEY_INSERT: number = Raw.KEY_INSERT
  /** 逻辑键码 DELETE，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
  public static readonly KEY_DELETE: number = Raw.KEY_DELETE
  /** 逻辑键码 LGUI，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
  public static readonly KEY_LGUI: number = Raw.KEY_LGUI
  /** 逻辑键码 RGUI，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
  public static readonly KEY_RGUI: number = Raw.KEY_RGUI
  /** 逻辑键码 APPLICATION，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
  public static readonly KEY_APPLICATION: number = Raw.KEY_APPLICATION
  /** 逻辑键码 KP 0，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
  public static readonly KEY_KP_0: number = Raw.KEY_KP_0
  /** 逻辑键码 KP 1，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
  public static readonly KEY_KP_1: number = Raw.KEY_KP_1
  /** 逻辑键码 KP 2，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
  public static readonly KEY_KP_2: number = Raw.KEY_KP_2
  /** 逻辑键码 KP 3，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
  public static readonly KEY_KP_3: number = Raw.KEY_KP_3
  /** 逻辑键码 KP 4，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
  public static readonly KEY_KP_4: number = Raw.KEY_KP_4
  /** 逻辑键码 KP 5，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
  public static readonly KEY_KP_5: number = Raw.KEY_KP_5
  /** 逻辑键码 KP 6，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
  public static readonly KEY_KP_6: number = Raw.KEY_KP_6
  /** 逻辑键码 KP 7，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
  public static readonly KEY_KP_7: number = Raw.KEY_KP_7
  /** 逻辑键码 KP 8，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
  public static readonly KEY_KP_8: number = Raw.KEY_KP_8
  /** 逻辑键码 KP 9，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
  public static readonly KEY_KP_9: number = Raw.KEY_KP_9
  /** 逻辑键码 KP MULTIPLY，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
  public static readonly KEY_KP_MULTIPLY: number = Raw.KEY_KP_MULTIPLY
  /** 逻辑键码 KP PLUS，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
  public static readonly KEY_KP_PLUS: number = Raw.KEY_KP_PLUS
  /** 逻辑键码 KP MINUS，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
  public static readonly KEY_KP_MINUS: number = Raw.KEY_KP_MINUS
  /** 逻辑键码 KP PERIOD，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
  public static readonly KEY_KP_PERIOD: number = Raw.KEY_KP_PERIOD
  /** 逻辑键码 KP DIVIDE，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
  public static readonly KEY_KP_DIVIDE: number = Raw.KEY_KP_DIVIDE
  /** 逻辑键码 F1，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
  public static readonly KEY_F1: number = Raw.KEY_F1
  /** 逻辑键码 F2，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
  public static readonly KEY_F2: number = Raw.KEY_F2
  /** 逻辑键码 F3，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
  public static readonly KEY_F3: number = Raw.KEY_F3
  /** 逻辑键码 F4，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
  public static readonly KEY_F4: number = Raw.KEY_F4
  /** 逻辑键码 F5，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
  public static readonly KEY_F5: number = Raw.KEY_F5
  /** 逻辑键码 F6，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
  public static readonly KEY_F6: number = Raw.KEY_F6
  /** 逻辑键码 F7，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
  public static readonly KEY_F7: number = Raw.KEY_F7
  /** 逻辑键码 F8，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
  public static readonly KEY_F8: number = Raw.KEY_F8
  /** 逻辑键码 F9，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
  public static readonly KEY_F9: number = Raw.KEY_F9
  /** 逻辑键码 F10，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
  public static readonly KEY_F10: number = Raw.KEY_F10
  /** 逻辑键码 F11，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
  public static readonly KEY_F11: number = Raw.KEY_F11
  /** 逻辑键码 F12，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
  public static readonly KEY_F12: number = Raw.KEY_F12
  /** 逻辑键码 F13，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
  public static readonly KEY_F13: number = Raw.KEY_F13
  /** 逻辑键码 F14，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
  public static readonly KEY_F14: number = Raw.KEY_F14
  /** 逻辑键码 F15，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
  public static readonly KEY_F15: number = Raw.KEY_F15
  /** 逻辑键码 F16，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
  public static readonly KEY_F16: number = Raw.KEY_F16
  /** 逻辑键码 F17，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
  public static readonly KEY_F17: number = Raw.KEY_F17
  /** 逻辑键码 F18，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
  public static readonly KEY_F18: number = Raw.KEY_F18
  /** 逻辑键码 F19，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
  public static readonly KEY_F19: number = Raw.KEY_F19
  /** 逻辑键码 F20，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
  public static readonly KEY_F20: number = Raw.KEY_F20
  /** 逻辑键码 F21，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
  public static readonly KEY_F21: number = Raw.KEY_F21
  /** 逻辑键码 F22，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
  public static readonly KEY_F22: number = Raw.KEY_F22
  /** 逻辑键码 F23，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
  public static readonly KEY_F23: number = Raw.KEY_F23
  /** 逻辑键码 F24，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
  public static readonly KEY_F24: number = Raw.KEY_F24
  /** 逻辑键码 NUMLOCKCLEAR，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
  public static readonly KEY_NUMLOCKCLEAR: number = Raw.KEY_NUMLOCKCLEAR
  /** 逻辑键码 SCROLLLOCK，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
  public static readonly KEY_SCROLLLOCK: number = Raw.KEY_SCROLLLOCK
  /** 逻辑键码 LSHIFT，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
  public static readonly KEY_LSHIFT: number = Raw.KEY_LSHIFT
  /** 逻辑键码 RSHIFT，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
  public static readonly KEY_RSHIFT: number = Raw.KEY_RSHIFT
  /** 逻辑键码 LCTRL，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
  public static readonly KEY_LCTRL: number = Raw.KEY_LCTRL
  /** 逻辑键码 RCTRL，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
  public static readonly KEY_RCTRL: number = Raw.KEY_RCTRL
  /** 逻辑键码 LALT，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
  public static readonly KEY_LALT: number = Raw.KEY_LALT
  /** 逻辑键码 RALT，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
  public static readonly KEY_RALT: number = Raw.KEY_RALT
  /** 逻辑键码 AC BACK，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
  public static readonly KEY_AC_BACK: number = Raw.KEY_AC_BACK
  /** 逻辑键码 AC BOOKMARKS，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
  public static readonly KEY_AC_BOOKMARKS: number = Raw.KEY_AC_BOOKMARKS
  /** 逻辑键码 AC FORWARD，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
  public static readonly KEY_AC_FORWARD: number = Raw.KEY_AC_FORWARD
  /** 逻辑键码 AC HOME，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
  public static readonly KEY_AC_HOME: number = Raw.KEY_AC_HOME
  /** 逻辑键码 AC REFRESH，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
  public static readonly KEY_AC_REFRESH: number = Raw.KEY_AC_REFRESH
  /** 逻辑键码 AC SEARCH，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
  public static readonly KEY_AC_SEARCH: number = Raw.KEY_AC_SEARCH
  /** 逻辑键码 AC STOP，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
  public static readonly KEY_AC_STOP: number = Raw.KEY_AC_STOP
  /** 逻辑键码 AGAIN，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
  public static readonly KEY_AGAIN: number = Raw.KEY_AGAIN
  /** 逻辑键码 ALTERASE，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
  public static readonly KEY_ALTERASE: number = Raw.KEY_ALTERASE
  /** 逻辑键码 AMPERSAND，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
  public static readonly KEY_AMPERSAND: number = Raw.KEY_AMPERSAND
  /** 逻辑键码 ASTERISK，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
  public static readonly KEY_ASTERISK: number = Raw.KEY_ASTERISK
  /** 逻辑键码 AT，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
  public static readonly KEY_AT: number = Raw.KEY_AT
  /** 逻辑键码 AUDIOMUTE，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
  public static readonly KEY_AUDIOMUTE: number = Raw.KEY_AUDIOMUTE
  /** 逻辑键码 AUDIONEXT，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
  public static readonly KEY_AUDIONEXT: number = Raw.KEY_AUDIONEXT
  /** 逻辑键码 AUDIOPLAY，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
  public static readonly KEY_AUDIOPLAY: number = Raw.KEY_AUDIOPLAY
  /** 逻辑键码 AUDIOPREV，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
  public static readonly KEY_AUDIOPREV: number = Raw.KEY_AUDIOPREV
  /** 逻辑键码 AUDIOSTOP，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
  public static readonly KEY_AUDIOSTOP: number = Raw.KEY_AUDIOSTOP
  /** 逻辑键码 BACKQUOTE，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
  public static readonly KEY_BACKQUOTE: number = Raw.KEY_BACKQUOTE
  /** 逻辑键码 BACKSLASH，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
  public static readonly KEY_BACKSLASH: number = Raw.KEY_BACKSLASH
  /** 逻辑键码 BRIGHTNESSDOWN，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
  public static readonly KEY_BRIGHTNESSDOWN: number = Raw.KEY_BRIGHTNESSDOWN
  /** 逻辑键码 BRIGHTNESSUP，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
  public static readonly KEY_BRIGHTNESSUP: number = Raw.KEY_BRIGHTNESSUP
  /** 逻辑键码 CALCULATOR，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
  public static readonly KEY_CALCULATOR: number = Raw.KEY_CALCULATOR
  /** 逻辑键码 CANCEL，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
  public static readonly KEY_CANCEL: number = Raw.KEY_CANCEL
  /** 逻辑键码 CARET，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
  public static readonly KEY_CARET: number = Raw.KEY_CARET
  /** 逻辑键码 CLEAR，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
  public static readonly KEY_CLEAR: number = Raw.KEY_CLEAR
  /** 逻辑键码 CLEARAGAIN，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
  public static readonly KEY_CLEARAGAIN: number = Raw.KEY_CLEARAGAIN
  /** 逻辑键码 COLON，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
  public static readonly KEY_COLON: number = Raw.KEY_COLON
  /** 逻辑键码 COMMA，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
  public static readonly KEY_COMMA: number = Raw.KEY_COMMA
  /** 逻辑键码 COMPUTER，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
  public static readonly KEY_COMPUTER: number = Raw.KEY_COMPUTER
  /** 逻辑键码 COPY，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
  public static readonly KEY_COPY: number = Raw.KEY_COPY
  /** 逻辑键码 CRSEL，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
  public static readonly KEY_CRSEL: number = Raw.KEY_CRSEL
  /** 逻辑键码 CURRENCYSUBUNIT，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
  public static readonly KEY_CURRENCYSUBUNIT: number = Raw.KEY_CURRENCYSUBUNIT
  /** 逻辑键码 CURRENCYUNIT，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
  public static readonly KEY_CURRENCYUNIT: number = Raw.KEY_CURRENCYUNIT
  /** 逻辑键码 CUT，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
  public static readonly KEY_CUT: number = Raw.KEY_CUT
  /** 逻辑键码 DECIMALSEPARATOR，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
  public static readonly KEY_DECIMALSEPARATOR: number = Raw.KEY_DECIMALSEPARATOR
  /** 逻辑键码 DISPLAYSWITCH，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
  public static readonly KEY_DISPLAYSWITCH: number = Raw.KEY_DISPLAYSWITCH
  /** 逻辑键码 DOLLAR，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
  public static readonly KEY_DOLLAR: number = Raw.KEY_DOLLAR
  /** 逻辑键码 EJECT，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
  public static readonly KEY_EJECT: number = Raw.KEY_EJECT
  /** 逻辑键码 EQUALS，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
  public static readonly KEY_EQUALS: number = Raw.KEY_EQUALS
  /** 逻辑键码 EXCLAIM，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
  public static readonly KEY_EXCLAIM: number = Raw.KEY_EXCLAIM
  /** 逻辑键码 EXSEL，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
  public static readonly KEY_EXSEL: number = Raw.KEY_EXSEL
  /** 逻辑键码 FIND，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
  public static readonly KEY_FIND: number = Raw.KEY_FIND
  /** 逻辑键码 GREATER，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
  public static readonly KEY_GREATER: number = Raw.KEY_GREATER
  /** 逻辑键码 HASH，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
  public static readonly KEY_HASH: number = Raw.KEY_HASH
  /** 逻辑键码 HELP，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
  public static readonly KEY_HELP: number = Raw.KEY_HELP
  /** 逻辑键码 KBDILLUMDOWN，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
  public static readonly KEY_KBDILLUMDOWN: number = Raw.KEY_KBDILLUMDOWN
  /** 逻辑键码 KBDILLUMTOGGLE，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
  public static readonly KEY_KBDILLUMTOGGLE: number = Raw.KEY_KBDILLUMTOGGLE
  /** 逻辑键码 KBDILLUMUP，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
  public static readonly KEY_KBDILLUMUP: number = Raw.KEY_KBDILLUMUP
  /** 逻辑键码 KP 00，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
  public static readonly KEY_KP_00: number = Raw.KEY_KP_00
  /** 逻辑键码 KP 000，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
  public static readonly KEY_KP_000: number = Raw.KEY_KP_000
  /** 逻辑键码 KP A，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
  public static readonly KEY_KP_A: number = Raw.KEY_KP_A
  /** 逻辑键码 KP AMPERSAND，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
  public static readonly KEY_KP_AMPERSAND: number = Raw.KEY_KP_AMPERSAND
  /** 逻辑键码 KP AT，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
  public static readonly KEY_KP_AT: number = Raw.KEY_KP_AT
  /** 逻辑键码 KP B，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
  public static readonly KEY_KP_B: number = Raw.KEY_KP_B
  /** 逻辑键码 KP BACKSPACE，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
  public static readonly KEY_KP_BACKSPACE: number = Raw.KEY_KP_BACKSPACE
  /** 逻辑键码 KP BINARY，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
  public static readonly KEY_KP_BINARY: number = Raw.KEY_KP_BINARY
  /** 逻辑键码 KP C，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
  public static readonly KEY_KP_C: number = Raw.KEY_KP_C
  /** 逻辑键码 KP CLEAR，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
  public static readonly KEY_KP_CLEAR: number = Raw.KEY_KP_CLEAR
  /** 逻辑键码 KP CLEARENTRY，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
  public static readonly KEY_KP_CLEARENTRY: number = Raw.KEY_KP_CLEARENTRY
  /** 逻辑键码 KP COLON，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
  public static readonly KEY_KP_COLON: number = Raw.KEY_KP_COLON
  /** 逻辑键码 KP COMMA，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
  public static readonly KEY_KP_COMMA: number = Raw.KEY_KP_COMMA
  /** 逻辑键码 KP D，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
  public static readonly KEY_KP_D: number = Raw.KEY_KP_D
  /** 逻辑键码 KP DBLAMPERSAND，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
  public static readonly KEY_KP_DBLAMPERSAND: number = Raw.KEY_KP_DBLAMPERSAND
  /** 逻辑键码 KP DBLVERTICALBAR，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
  public static readonly KEY_KP_DBLVERTICALBAR: number = Raw.KEY_KP_DBLVERTICALBAR
  /** 逻辑键码 KP DECIMAL，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
  public static readonly KEY_KP_DECIMAL: number = Raw.KEY_KP_DECIMAL
  /** 逻辑键码 KP E，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
  public static readonly KEY_KP_E: number = Raw.KEY_KP_E
  /** 逻辑键码 KP EQUALS，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
  public static readonly KEY_KP_EQUALS: number = Raw.KEY_KP_EQUALS
  /** 逻辑键码 KP EQUALSAS400，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
  public static readonly KEY_KP_EQUALSAS400: number = Raw.KEY_KP_EQUALSAS400
  /** 逻辑键码 KP EXCLAM，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
  public static readonly KEY_KP_EXCLAM: number = Raw.KEY_KP_EXCLAM
  /** 逻辑键码 KP F，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
  public static readonly KEY_KP_F: number = Raw.KEY_KP_F
  /** 逻辑键码 KP GREATER，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
  public static readonly KEY_KP_GREATER: number = Raw.KEY_KP_GREATER
  /** 逻辑键码 KP HASH，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
  public static readonly KEY_KP_HASH: number = Raw.KEY_KP_HASH
  /** 逻辑键码 KP HEXADECIMAL，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
  public static readonly KEY_KP_HEXADECIMAL: number = Raw.KEY_KP_HEXADECIMAL
  /** 逻辑键码 KP LEFTBRACE，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
  public static readonly KEY_KP_LEFTBRACE: number = Raw.KEY_KP_LEFTBRACE
  /** 逻辑键码 KP LEFTPAREN，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
  public static readonly KEY_KP_LEFTPAREN: number = Raw.KEY_KP_LEFTPAREN
  /** 逻辑键码 KP LESS，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
  public static readonly KEY_KP_LESS: number = Raw.KEY_KP_LESS
  /** 逻辑键码 KP MEMADD，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
  public static readonly KEY_KP_MEMADD: number = Raw.KEY_KP_MEMADD
  /** 逻辑键码 KP MEMCLEAR，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
  public static readonly KEY_KP_MEMCLEAR: number = Raw.KEY_KP_MEMCLEAR
  /** 逻辑键码 KP MEMDIVIDE，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
  public static readonly KEY_KP_MEMDIVIDE: number = Raw.KEY_KP_MEMDIVIDE
  /** 逻辑键码 KP MEMMULTIPLY，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
  public static readonly KEY_KP_MEMMULTIPLY: number = Raw.KEY_KP_MEMMULTIPLY
  /** 逻辑键码 KP MEMRECALL，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
  public static readonly KEY_KP_MEMRECALL: number = Raw.KEY_KP_MEMRECALL
  /** 逻辑键码 KP MEMSTORE，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
  public static readonly KEY_KP_MEMSTORE: number = Raw.KEY_KP_MEMSTORE
  /** 逻辑键码 KP MEMSUBTRACT，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
  public static readonly KEY_KP_MEMSUBTRACT: number = Raw.KEY_KP_MEMSUBTRACT
  /** 逻辑键码 KP OCTAL，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
  public static readonly KEY_KP_OCTAL: number = Raw.KEY_KP_OCTAL
  /** 逻辑键码 KP PERCENT，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
  public static readonly KEY_KP_PERCENT: number = Raw.KEY_KP_PERCENT
  /** 逻辑键码 KP PLUSMINUS，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
  public static readonly KEY_KP_PLUSMINUS: number = Raw.KEY_KP_PLUSMINUS
  /** 逻辑键码 KP POWER，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
  public static readonly KEY_KP_POWER: number = Raw.KEY_KP_POWER
  /** 逻辑键码 KP RIGHTBRACE，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
  public static readonly KEY_KP_RIGHTBRACE: number = Raw.KEY_KP_RIGHTBRACE
  /** 逻辑键码 KP RIGHTPAREN，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
  public static readonly KEY_KP_RIGHTPAREN: number = Raw.KEY_KP_RIGHTPAREN
  /** 逻辑键码 KP SPACE，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
  public static readonly KEY_KP_SPACE: number = Raw.KEY_KP_SPACE
  /** 逻辑键码 KP TAB，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
  public static readonly KEY_KP_TAB: number = Raw.KEY_KP_TAB
  /** 逻辑键码 KP VERTICALBAR，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
  public static readonly KEY_KP_VERTICALBAR: number = Raw.KEY_KP_VERTICALBAR
  /** 逻辑键码 KP XOR，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
  public static readonly KEY_KP_XOR: number = Raw.KEY_KP_XOR
  /** 逻辑键码 LEFTBRACKET，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
  public static readonly KEY_LEFTBRACKET: number = Raw.KEY_LEFTBRACKET
  /** 逻辑键码 LEFTPAREN，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
  public static readonly KEY_LEFTPAREN: number = Raw.KEY_LEFTPAREN
  /** 逻辑键码 LESS，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
  public static readonly KEY_LESS: number = Raw.KEY_LESS
  /** 逻辑键码 MAIL，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
  public static readonly KEY_MAIL: number = Raw.KEY_MAIL
  /** 逻辑键码 MEDIASELECT，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
  public static readonly KEY_MEDIASELECT: number = Raw.KEY_MEDIASELECT
  /** 逻辑键码 MENU，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
  public static readonly KEY_MENU: number = Raw.KEY_MENU
  /** 逻辑键码 MINUS，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
  public static readonly KEY_MINUS: number = Raw.KEY_MINUS
  /** 逻辑键码 MODE，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
  public static readonly KEY_MODE: number = Raw.KEY_MODE
  /** 逻辑键码 MUTE，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
  public static readonly KEY_MUTE: number = Raw.KEY_MUTE
  /** 逻辑键码 OPER，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
  public static readonly KEY_OPER: number = Raw.KEY_OPER
  /** 逻辑键码 OUT，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
  public static readonly KEY_OUT: number = Raw.KEY_OUT
  /** 逻辑键码 PASTE，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
  public static readonly KEY_PASTE: number = Raw.KEY_PASTE
  /** 逻辑键码 PERCENT，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
  public static readonly KEY_PERCENT: number = Raw.KEY_PERCENT
  /** 逻辑键码 PERIOD，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
  public static readonly KEY_PERIOD: number = Raw.KEY_PERIOD
  /** 逻辑键码 PLUS，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
  public static readonly KEY_PLUS: number = Raw.KEY_PLUS
  /** 逻辑键码 POWER，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
  public static readonly KEY_POWER: number = Raw.KEY_POWER
  /** 逻辑键码 PRIOR，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
  public static readonly KEY_PRIOR: number = Raw.KEY_PRIOR
  /** 逻辑键码 QUESTION，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
  public static readonly KEY_QUESTION: number = Raw.KEY_QUESTION
  /** 逻辑键码 QUOTE，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
  public static readonly KEY_QUOTE: number = Raw.KEY_QUOTE
  /** 逻辑键码 QUOTEDBL，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
  public static readonly KEY_QUOTEDBL: number = Raw.KEY_QUOTEDBL
  /** 逻辑键码 RIGHTBRACKET，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
  public static readonly KEY_RIGHTBRACKET: number = Raw.KEY_RIGHTBRACKET
  /** 逻辑键码 RIGHTPAREN，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
  public static readonly KEY_RIGHTPAREN: number = Raw.KEY_RIGHTPAREN
  /** 逻辑键码 SEMICOLON，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
  public static readonly KEY_SEMICOLON: number = Raw.KEY_SEMICOLON
  /** 逻辑键码 SEPARATOR，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
  public static readonly KEY_SEPARATOR: number = Raw.KEY_SEPARATOR
  /** 逻辑键码 SLASH，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
  public static readonly KEY_SLASH: number = Raw.KEY_SLASH
  /** 逻辑键码 SLEEP，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
  public static readonly KEY_SLEEP: number = Raw.KEY_SLEEP
  /** 逻辑键码 STOP，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
  public static readonly KEY_STOP: number = Raw.KEY_STOP
  /** 逻辑键码 SYSREQ，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
  public static readonly KEY_SYSREQ: number = Raw.KEY_SYSREQ
  /** 逻辑键码 THOUSANDSSEPARATOR，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
  public static readonly KEY_THOUSANDSSEPARATOR: number = Raw.KEY_THOUSANDSSEPARATOR
  /** 逻辑键码 UNDERSCORE，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
  public static readonly KEY_UNDERSCORE: number = Raw.KEY_UNDERSCORE
  /** 逻辑键码 UNDO，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
  public static readonly KEY_UNDO: number = Raw.KEY_UNDO
  /** 逻辑键码 VOLUMEDOWN，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
  public static readonly KEY_VOLUMEDOWN: number = Raw.KEY_VOLUMEDOWN
  /** 逻辑键码 VOLUMEUP，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
  public static readonly KEY_VOLUMEUP: number = Raw.KEY_VOLUMEUP
  /** 逻辑键码 WWW，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
  public static readonly KEY_WWW: number = Raw.KEY_WWW
}

/** 物理键位扫描码，不随键盘布局变化。 */
export class Scancode {
  private constructor() {}
  /** 物理键位 UNKNOWN 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
  public static readonly SCANCODE_UNKNOWN: number = Raw.SCANCODE_UNKNOWN
  /** 物理键位 CTRL 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
  public static readonly SCANCODE_CTRL: number = Raw.SCANCODE_CTRL
  /** 物理键位 SHIFT 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
  public static readonly SCANCODE_SHIFT: number = Raw.SCANCODE_SHIFT
  /** 物理键位 ALT 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
  public static readonly SCANCODE_ALT: number = Raw.SCANCODE_ALT
  /** 物理键位 GUI 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
  public static readonly SCANCODE_GUI: number = Raw.SCANCODE_GUI
  /** 物理键位 A 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
  public static readonly SCANCODE_A: number = Raw.SCANCODE_A
  /** 物理键位 B 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
  public static readonly SCANCODE_B: number = Raw.SCANCODE_B
  /** 物理键位 C 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
  public static readonly SCANCODE_C: number = Raw.SCANCODE_C
  /** 物理键位 D 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
  public static readonly SCANCODE_D: number = Raw.SCANCODE_D
  /** 物理键位 E 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
  public static readonly SCANCODE_E: number = Raw.SCANCODE_E
  /** 物理键位 F 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
  public static readonly SCANCODE_F: number = Raw.SCANCODE_F
  /** 物理键位 G 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
  public static readonly SCANCODE_G: number = Raw.SCANCODE_G
  /** 物理键位 H 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
  public static readonly SCANCODE_H: number = Raw.SCANCODE_H
  /** 物理键位 I 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
  public static readonly SCANCODE_I: number = Raw.SCANCODE_I
  /** 物理键位 J 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
  public static readonly SCANCODE_J: number = Raw.SCANCODE_J
  /** 物理键位 K 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
  public static readonly SCANCODE_K: number = Raw.SCANCODE_K
  /** 物理键位 L 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
  public static readonly SCANCODE_L: number = Raw.SCANCODE_L
  /** 物理键位 M 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
  public static readonly SCANCODE_M: number = Raw.SCANCODE_M
  /** 物理键位 N 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
  public static readonly SCANCODE_N: number = Raw.SCANCODE_N
  /** 物理键位 O 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
  public static readonly SCANCODE_O: number = Raw.SCANCODE_O
  /** 物理键位 P 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
  public static readonly SCANCODE_P: number = Raw.SCANCODE_P
  /** 物理键位 Q 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
  public static readonly SCANCODE_Q: number = Raw.SCANCODE_Q
  /** 物理键位 R 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
  public static readonly SCANCODE_R: number = Raw.SCANCODE_R
  /** 物理键位 S 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
  public static readonly SCANCODE_S: number = Raw.SCANCODE_S
  /** 物理键位 T 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
  public static readonly SCANCODE_T: number = Raw.SCANCODE_T
  /** 物理键位 U 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
  public static readonly SCANCODE_U: number = Raw.SCANCODE_U
  /** 物理键位 V 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
  public static readonly SCANCODE_V: number = Raw.SCANCODE_V
  /** 物理键位 W 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
  public static readonly SCANCODE_W: number = Raw.SCANCODE_W
  /** 物理键位 X 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
  public static readonly SCANCODE_X: number = Raw.SCANCODE_X
  /** 物理键位 Y 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
  public static readonly SCANCODE_Y: number = Raw.SCANCODE_Y
  /** 物理键位 Z 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
  public static readonly SCANCODE_Z: number = Raw.SCANCODE_Z
  /** 物理键位 1 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
  public static readonly SCANCODE_1: number = Raw.SCANCODE_1
  /** 物理键位 2 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
  public static readonly SCANCODE_2: number = Raw.SCANCODE_2
  /** 物理键位 3 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
  public static readonly SCANCODE_3: number = Raw.SCANCODE_3
  /** 物理键位 4 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
  public static readonly SCANCODE_4: number = Raw.SCANCODE_4
  /** 物理键位 5 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
  public static readonly SCANCODE_5: number = Raw.SCANCODE_5
  /** 物理键位 6 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
  public static readonly SCANCODE_6: number = Raw.SCANCODE_6
  /** 物理键位 7 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
  public static readonly SCANCODE_7: number = Raw.SCANCODE_7
  /** 物理键位 8 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
  public static readonly SCANCODE_8: number = Raw.SCANCODE_8
  /** 物理键位 9 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
  public static readonly SCANCODE_9: number = Raw.SCANCODE_9
  /** 物理键位 0 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
  public static readonly SCANCODE_0: number = Raw.SCANCODE_0
  /** 物理键位 RETURN 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
  public static readonly SCANCODE_RETURN: number = Raw.SCANCODE_RETURN
  /** 物理键位 ESCAPE 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
  public static readonly SCANCODE_ESCAPE: number = Raw.SCANCODE_ESCAPE
  /** 物理键位 BACKSPACE 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
  public static readonly SCANCODE_BACKSPACE: number = Raw.SCANCODE_BACKSPACE
  /** 物理键位 TAB 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
  public static readonly SCANCODE_TAB: number = Raw.SCANCODE_TAB
  /** 物理键位 SPACE 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
  public static readonly SCANCODE_SPACE: number = Raw.SCANCODE_SPACE
  /** 物理键位 MINUS 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
  public static readonly SCANCODE_MINUS: number = Raw.SCANCODE_MINUS
  /** 物理键位 EQUALS 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
  public static readonly SCANCODE_EQUALS: number = Raw.SCANCODE_EQUALS
  /** 物理键位 LEFTBRACKET 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
  public static readonly SCANCODE_LEFTBRACKET: number = Raw.SCANCODE_LEFTBRACKET
  /** 物理键位 RIGHTBRACKET 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
  public static readonly SCANCODE_RIGHTBRACKET: number = Raw.SCANCODE_RIGHTBRACKET
  /** 物理键位 BACKSLASH 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
  public static readonly SCANCODE_BACKSLASH: number = Raw.SCANCODE_BACKSLASH
  /** 物理键位 NONUSHASH 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
  public static readonly SCANCODE_NONUSHASH: number = Raw.SCANCODE_NONUSHASH
  /** 物理键位 SEMICOLON 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
  public static readonly SCANCODE_SEMICOLON: number = Raw.SCANCODE_SEMICOLON
  /** 物理键位 APOSTROPHE 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
  public static readonly SCANCODE_APOSTROPHE: number = Raw.SCANCODE_APOSTROPHE
  /** 物理键位 GRAVE 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
  public static readonly SCANCODE_GRAVE: number = Raw.SCANCODE_GRAVE
  /** 物理键位 COMMA 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
  public static readonly SCANCODE_COMMA: number = Raw.SCANCODE_COMMA
  /** 物理键位 PERIOD 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
  public static readonly SCANCODE_PERIOD: number = Raw.SCANCODE_PERIOD
  /** 物理键位 SLASH 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
  public static readonly SCANCODE_SLASH: number = Raw.SCANCODE_SLASH
  /** 物理键位 CAPSLOCK 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
  public static readonly SCANCODE_CAPSLOCK: number = Raw.SCANCODE_CAPSLOCK
  /** 物理键位 F1 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
  public static readonly SCANCODE_F1: number = Raw.SCANCODE_F1
  /** 物理键位 F2 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
  public static readonly SCANCODE_F2: number = Raw.SCANCODE_F2
  /** 物理键位 F3 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
  public static readonly SCANCODE_F3: number = Raw.SCANCODE_F3
  /** 物理键位 F4 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
  public static readonly SCANCODE_F4: number = Raw.SCANCODE_F4
  /** 物理键位 F5 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
  public static readonly SCANCODE_F5: number = Raw.SCANCODE_F5
  /** 物理键位 F6 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
  public static readonly SCANCODE_F6: number = Raw.SCANCODE_F6
  /** 物理键位 F7 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
  public static readonly SCANCODE_F7: number = Raw.SCANCODE_F7
  /** 物理键位 F8 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
  public static readonly SCANCODE_F8: number = Raw.SCANCODE_F8
  /** 物理键位 F9 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
  public static readonly SCANCODE_F9: number = Raw.SCANCODE_F9
  /** 物理键位 F10 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
  public static readonly SCANCODE_F10: number = Raw.SCANCODE_F10
  /** 物理键位 F11 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
  public static readonly SCANCODE_F11: number = Raw.SCANCODE_F11
  /** 物理键位 F12 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
  public static readonly SCANCODE_F12: number = Raw.SCANCODE_F12
  /** 物理键位 PRINTSCREEN 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
  public static readonly SCANCODE_PRINTSCREEN: number = Raw.SCANCODE_PRINTSCREEN
  /** 物理键位 SCROLLLOCK 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
  public static readonly SCANCODE_SCROLLLOCK: number = Raw.SCANCODE_SCROLLLOCK
  /** 物理键位 PAUSE 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
  public static readonly SCANCODE_PAUSE: number = Raw.SCANCODE_PAUSE
  /** 物理键位 INSERT 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
  public static readonly SCANCODE_INSERT: number = Raw.SCANCODE_INSERT
  /** 物理键位 HOME 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
  public static readonly SCANCODE_HOME: number = Raw.SCANCODE_HOME
  /** 物理键位 PAGEUP 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
  public static readonly SCANCODE_PAGEUP: number = Raw.SCANCODE_PAGEUP
  /** 物理键位 DELETE 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
  public static readonly SCANCODE_DELETE: number = Raw.SCANCODE_DELETE
  /** 物理键位 END 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
  public static readonly SCANCODE_END: number = Raw.SCANCODE_END
  /** 物理键位 PAGEDOWN 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
  public static readonly SCANCODE_PAGEDOWN: number = Raw.SCANCODE_PAGEDOWN
  /** 物理键位 RIGHT 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
  public static readonly SCANCODE_RIGHT: number = Raw.SCANCODE_RIGHT
  /** 物理键位 LEFT 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
  public static readonly SCANCODE_LEFT: number = Raw.SCANCODE_LEFT
  /** 物理键位 DOWN 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
  public static readonly SCANCODE_DOWN: number = Raw.SCANCODE_DOWN
  /** 物理键位 UP 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
  public static readonly SCANCODE_UP: number = Raw.SCANCODE_UP
  /** 物理键位 NUMLOCKCLEAR 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
  public static readonly SCANCODE_NUMLOCKCLEAR: number = Raw.SCANCODE_NUMLOCKCLEAR
  /** 物理键位 KP DIVIDE 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
  public static readonly SCANCODE_KP_DIVIDE: number = Raw.SCANCODE_KP_DIVIDE
  /** 物理键位 KP MULTIPLY 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
  public static readonly SCANCODE_KP_MULTIPLY: number = Raw.SCANCODE_KP_MULTIPLY
  /** 物理键位 KP MINUS 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
  public static readonly SCANCODE_KP_MINUS: number = Raw.SCANCODE_KP_MINUS
  /** 物理键位 KP PLUS 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
  public static readonly SCANCODE_KP_PLUS: number = Raw.SCANCODE_KP_PLUS
  /** 物理键位 KP ENTER 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
  public static readonly SCANCODE_KP_ENTER: number = Raw.SCANCODE_KP_ENTER
  /** 物理键位 KP 1 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
  public static readonly SCANCODE_KP_1: number = Raw.SCANCODE_KP_1
  /** 物理键位 KP 2 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
  public static readonly SCANCODE_KP_2: number = Raw.SCANCODE_KP_2
  /** 物理键位 KP 3 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
  public static readonly SCANCODE_KP_3: number = Raw.SCANCODE_KP_3
  /** 物理键位 KP 4 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
  public static readonly SCANCODE_KP_4: number = Raw.SCANCODE_KP_4
  /** 物理键位 KP 5 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
  public static readonly SCANCODE_KP_5: number = Raw.SCANCODE_KP_5
  /** 物理键位 KP 6 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
  public static readonly SCANCODE_KP_6: number = Raw.SCANCODE_KP_6
  /** 物理键位 KP 7 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
  public static readonly SCANCODE_KP_7: number = Raw.SCANCODE_KP_7
  /** 物理键位 KP 8 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
  public static readonly SCANCODE_KP_8: number = Raw.SCANCODE_KP_8
  /** 物理键位 KP 9 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
  public static readonly SCANCODE_KP_9: number = Raw.SCANCODE_KP_9
  /** 物理键位 KP 0 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
  public static readonly SCANCODE_KP_0: number = Raw.SCANCODE_KP_0
  /** 物理键位 KP PERIOD 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
  public static readonly SCANCODE_KP_PERIOD: number = Raw.SCANCODE_KP_PERIOD
  /** 物理键位 NONUSBACKSLASH 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
  public static readonly SCANCODE_NONUSBACKSLASH: number = Raw.SCANCODE_NONUSBACKSLASH
  /** 物理键位 APPLICATION 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
  public static readonly SCANCODE_APPLICATION: number = Raw.SCANCODE_APPLICATION
  /** 物理键位 POWER 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
  public static readonly SCANCODE_POWER: number = Raw.SCANCODE_POWER
  /** 物理键位 KP EQUALS 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
  public static readonly SCANCODE_KP_EQUALS: number = Raw.SCANCODE_KP_EQUALS
  /** 物理键位 F13 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
  public static readonly SCANCODE_F13: number = Raw.SCANCODE_F13
  /** 物理键位 F14 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
  public static readonly SCANCODE_F14: number = Raw.SCANCODE_F14
  /** 物理键位 F15 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
  public static readonly SCANCODE_F15: number = Raw.SCANCODE_F15
  /** 物理键位 F16 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
  public static readonly SCANCODE_F16: number = Raw.SCANCODE_F16
  /** 物理键位 F17 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
  public static readonly SCANCODE_F17: number = Raw.SCANCODE_F17
  /** 物理键位 F18 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
  public static readonly SCANCODE_F18: number = Raw.SCANCODE_F18
  /** 物理键位 F19 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
  public static readonly SCANCODE_F19: number = Raw.SCANCODE_F19
  /** 物理键位 F20 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
  public static readonly SCANCODE_F20: number = Raw.SCANCODE_F20
  /** 物理键位 F21 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
  public static readonly SCANCODE_F21: number = Raw.SCANCODE_F21
  /** 物理键位 F22 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
  public static readonly SCANCODE_F22: number = Raw.SCANCODE_F22
  /** 物理键位 F23 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
  public static readonly SCANCODE_F23: number = Raw.SCANCODE_F23
  /** 物理键位 F24 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
  public static readonly SCANCODE_F24: number = Raw.SCANCODE_F24
  /** 物理键位 EXECUTE 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
  public static readonly SCANCODE_EXECUTE: number = Raw.SCANCODE_EXECUTE
  /** 物理键位 HELP 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
  public static readonly SCANCODE_HELP: number = Raw.SCANCODE_HELP
  /** 物理键位 MENU 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
  public static readonly SCANCODE_MENU: number = Raw.SCANCODE_MENU
  /** 物理键位 SELECT 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
  public static readonly SCANCODE_SELECT: number = Raw.SCANCODE_SELECT
  /** 物理键位 STOP 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
  public static readonly SCANCODE_STOP: number = Raw.SCANCODE_STOP
  /** 物理键位 AGAIN 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
  public static readonly SCANCODE_AGAIN: number = Raw.SCANCODE_AGAIN
  /** 物理键位 UNDO 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
  public static readonly SCANCODE_UNDO: number = Raw.SCANCODE_UNDO
  /** 物理键位 CUT 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
  public static readonly SCANCODE_CUT: number = Raw.SCANCODE_CUT
  /** 物理键位 COPY 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
  public static readonly SCANCODE_COPY: number = Raw.SCANCODE_COPY
  /** 物理键位 PASTE 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
  public static readonly SCANCODE_PASTE: number = Raw.SCANCODE_PASTE
  /** 物理键位 FIND 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
  public static readonly SCANCODE_FIND: number = Raw.SCANCODE_FIND
  /** 物理键位 MUTE 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
  public static readonly SCANCODE_MUTE: number = Raw.SCANCODE_MUTE
  /** 物理键位 VOLUMEUP 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
  public static readonly SCANCODE_VOLUMEUP: number = Raw.SCANCODE_VOLUMEUP
  /** 物理键位 VOLUMEDOWN 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
  public static readonly SCANCODE_VOLUMEDOWN: number = Raw.SCANCODE_VOLUMEDOWN
  /** 物理键位 KP COMMA 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
  public static readonly SCANCODE_KP_COMMA: number = Raw.SCANCODE_KP_COMMA
  /** 物理键位 KP EQUALSAS400 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
  public static readonly SCANCODE_KP_EQUALSAS400: number = Raw.SCANCODE_KP_EQUALSAS400
  /** 物理键位 INTERNATIONAL1 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
  public static readonly SCANCODE_INTERNATIONAL1: number = Raw.SCANCODE_INTERNATIONAL1
  /** 物理键位 INTERNATIONAL2 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
  public static readonly SCANCODE_INTERNATIONAL2: number = Raw.SCANCODE_INTERNATIONAL2
  /** 物理键位 INTERNATIONAL3 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
  public static readonly SCANCODE_INTERNATIONAL3: number = Raw.SCANCODE_INTERNATIONAL3
  /** 物理键位 INTERNATIONAL4 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
  public static readonly SCANCODE_INTERNATIONAL4: number = Raw.SCANCODE_INTERNATIONAL4
  /** 物理键位 INTERNATIONAL5 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
  public static readonly SCANCODE_INTERNATIONAL5: number = Raw.SCANCODE_INTERNATIONAL5
  /** 物理键位 INTERNATIONAL6 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
  public static readonly SCANCODE_INTERNATIONAL6: number = Raw.SCANCODE_INTERNATIONAL6
  /** 物理键位 INTERNATIONAL7 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
  public static readonly SCANCODE_INTERNATIONAL7: number = Raw.SCANCODE_INTERNATIONAL7
  /** 物理键位 INTERNATIONAL8 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
  public static readonly SCANCODE_INTERNATIONAL8: number = Raw.SCANCODE_INTERNATIONAL8
  /** 物理键位 INTERNATIONAL9 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
  public static readonly SCANCODE_INTERNATIONAL9: number = Raw.SCANCODE_INTERNATIONAL9
  /** 物理键位 LANG1 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
  public static readonly SCANCODE_LANG1: number = Raw.SCANCODE_LANG1
  /** 物理键位 LANG2 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
  public static readonly SCANCODE_LANG2: number = Raw.SCANCODE_LANG2
  /** 物理键位 LANG3 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
  public static readonly SCANCODE_LANG3: number = Raw.SCANCODE_LANG3
  /** 物理键位 LANG4 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
  public static readonly SCANCODE_LANG4: number = Raw.SCANCODE_LANG4
  /** 物理键位 LANG5 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
  public static readonly SCANCODE_LANG5: number = Raw.SCANCODE_LANG5
  /** 物理键位 LANG6 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
  public static readonly SCANCODE_LANG6: number = Raw.SCANCODE_LANG6
  /** 物理键位 LANG7 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
  public static readonly SCANCODE_LANG7: number = Raw.SCANCODE_LANG7
  /** 物理键位 LANG8 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
  public static readonly SCANCODE_LANG8: number = Raw.SCANCODE_LANG8
  /** 物理键位 LANG9 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
  public static readonly SCANCODE_LANG9: number = Raw.SCANCODE_LANG9
  /** 物理键位 ALTERASE 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
  public static readonly SCANCODE_ALTERASE: number = Raw.SCANCODE_ALTERASE
  /** 物理键位 SYSREQ 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
  public static readonly SCANCODE_SYSREQ: number = Raw.SCANCODE_SYSREQ
  /** 物理键位 CANCEL 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
  public static readonly SCANCODE_CANCEL: number = Raw.SCANCODE_CANCEL
  /** 物理键位 CLEAR 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
  public static readonly SCANCODE_CLEAR: number = Raw.SCANCODE_CLEAR
  /** 物理键位 PRIOR 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
  public static readonly SCANCODE_PRIOR: number = Raw.SCANCODE_PRIOR
  /** 物理键位 RETURN2 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
  public static readonly SCANCODE_RETURN2: number = Raw.SCANCODE_RETURN2
  /** 物理键位 SEPARATOR 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
  public static readonly SCANCODE_SEPARATOR: number = Raw.SCANCODE_SEPARATOR
  /** 物理键位 OUT 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
  public static readonly SCANCODE_OUT: number = Raw.SCANCODE_OUT
  /** 物理键位 OPER 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
  public static readonly SCANCODE_OPER: number = Raw.SCANCODE_OPER
  /** 物理键位 CLEARAGAIN 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
  public static readonly SCANCODE_CLEARAGAIN: number = Raw.SCANCODE_CLEARAGAIN
  /** 物理键位 CRSEL 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
  public static readonly SCANCODE_CRSEL: number = Raw.SCANCODE_CRSEL
  /** 物理键位 EXSEL 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
  public static readonly SCANCODE_EXSEL: number = Raw.SCANCODE_EXSEL
  /** 物理键位 KP 00 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
  public static readonly SCANCODE_KP_00: number = Raw.SCANCODE_KP_00
  /** 物理键位 KP 000 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
  public static readonly SCANCODE_KP_000: number = Raw.SCANCODE_KP_000
  /** 物理键位 THOUSANDSSEPARATOR 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
  public static readonly SCANCODE_THOUSANDSSEPARATOR: number = Raw.SCANCODE_THOUSANDSSEPARATOR
  /** 物理键位 DECIMALSEPARATOR 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
  public static readonly SCANCODE_DECIMALSEPARATOR: number = Raw.SCANCODE_DECIMALSEPARATOR
  /** 物理键位 CURRENCYUNIT 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
  public static readonly SCANCODE_CURRENCYUNIT: number = Raw.SCANCODE_CURRENCYUNIT
  /** 物理键位 CURRENCYSUBUNIT 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
  public static readonly SCANCODE_CURRENCYSUBUNIT: number = Raw.SCANCODE_CURRENCYSUBUNIT
  /** 物理键位 KP LEFTPAREN 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
  public static readonly SCANCODE_KP_LEFTPAREN: number = Raw.SCANCODE_KP_LEFTPAREN
  /** 物理键位 KP RIGHTPAREN 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
  public static readonly SCANCODE_KP_RIGHTPAREN: number = Raw.SCANCODE_KP_RIGHTPAREN
  /** 物理键位 KP LEFTBRACE 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
  public static readonly SCANCODE_KP_LEFTBRACE: number = Raw.SCANCODE_KP_LEFTBRACE
  /** 物理键位 KP RIGHTBRACE 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
  public static readonly SCANCODE_KP_RIGHTBRACE: number = Raw.SCANCODE_KP_RIGHTBRACE
  /** 物理键位 KP TAB 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
  public static readonly SCANCODE_KP_TAB: number = Raw.SCANCODE_KP_TAB
  /** 物理键位 KP BACKSPACE 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
  public static readonly SCANCODE_KP_BACKSPACE: number = Raw.SCANCODE_KP_BACKSPACE
  /** 物理键位 KP A 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
  public static readonly SCANCODE_KP_A: number = Raw.SCANCODE_KP_A
  /** 物理键位 KP B 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
  public static readonly SCANCODE_KP_B: number = Raw.SCANCODE_KP_B
  /** 物理键位 KP C 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
  public static readonly SCANCODE_KP_C: number = Raw.SCANCODE_KP_C
  /** 物理键位 KP D 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
  public static readonly SCANCODE_KP_D: number = Raw.SCANCODE_KP_D
  /** 物理键位 KP E 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
  public static readonly SCANCODE_KP_E: number = Raw.SCANCODE_KP_E
  /** 物理键位 KP F 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
  public static readonly SCANCODE_KP_F: number = Raw.SCANCODE_KP_F
  /** 物理键位 KP XOR 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
  public static readonly SCANCODE_KP_XOR: number = Raw.SCANCODE_KP_XOR
  /** 物理键位 KP POWER 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
  public static readonly SCANCODE_KP_POWER: number = Raw.SCANCODE_KP_POWER
  /** 物理键位 KP PERCENT 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
  public static readonly SCANCODE_KP_PERCENT: number = Raw.SCANCODE_KP_PERCENT
  /** 物理键位 KP LESS 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
  public static readonly SCANCODE_KP_LESS: number = Raw.SCANCODE_KP_LESS
  /** 物理键位 KP GREATER 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
  public static readonly SCANCODE_KP_GREATER: number = Raw.SCANCODE_KP_GREATER
  /** 物理键位 KP AMPERSAND 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
  public static readonly SCANCODE_KP_AMPERSAND: number = Raw.SCANCODE_KP_AMPERSAND
  /** 物理键位 KP DBLAMPERSAND 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
  public static readonly SCANCODE_KP_DBLAMPERSAND: number = Raw.SCANCODE_KP_DBLAMPERSAND
  /** 物理键位 KP VERTICALBAR 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
  public static readonly SCANCODE_KP_VERTICALBAR: number = Raw.SCANCODE_KP_VERTICALBAR
  /** 物理键位 KP DBLVERTICALBAR 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
  public static readonly SCANCODE_KP_DBLVERTICALBAR: number = Raw.SCANCODE_KP_DBLVERTICALBAR
  /** 物理键位 KP COLON 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
  public static readonly SCANCODE_KP_COLON: number = Raw.SCANCODE_KP_COLON
  /** 物理键位 KP HASH 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
  public static readonly SCANCODE_KP_HASH: number = Raw.SCANCODE_KP_HASH
  /** 物理键位 KP SPACE 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
  public static readonly SCANCODE_KP_SPACE: number = Raw.SCANCODE_KP_SPACE
  /** 物理键位 KP AT 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
  public static readonly SCANCODE_KP_AT: number = Raw.SCANCODE_KP_AT
  /** 物理键位 KP EXCLAM 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
  public static readonly SCANCODE_KP_EXCLAM: number = Raw.SCANCODE_KP_EXCLAM
  /** 物理键位 KP MEMSTORE 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
  public static readonly SCANCODE_KP_MEMSTORE: number = Raw.SCANCODE_KP_MEMSTORE
  /** 物理键位 KP MEMRECALL 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
  public static readonly SCANCODE_KP_MEMRECALL: number = Raw.SCANCODE_KP_MEMRECALL
  /** 物理键位 KP MEMCLEAR 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
  public static readonly SCANCODE_KP_MEMCLEAR: number = Raw.SCANCODE_KP_MEMCLEAR
  /** 物理键位 KP MEMADD 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
  public static readonly SCANCODE_KP_MEMADD: number = Raw.SCANCODE_KP_MEMADD
  /** 物理键位 KP MEMSUBTRACT 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
  public static readonly SCANCODE_KP_MEMSUBTRACT: number = Raw.SCANCODE_KP_MEMSUBTRACT
  /** 物理键位 KP MEMMULTIPLY 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
  public static readonly SCANCODE_KP_MEMMULTIPLY: number = Raw.SCANCODE_KP_MEMMULTIPLY
  /** 物理键位 KP MEMDIVIDE 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
  public static readonly SCANCODE_KP_MEMDIVIDE: number = Raw.SCANCODE_KP_MEMDIVIDE
  /** 物理键位 KP PLUSMINUS 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
  public static readonly SCANCODE_KP_PLUSMINUS: number = Raw.SCANCODE_KP_PLUSMINUS
  /** 物理键位 KP CLEAR 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
  public static readonly SCANCODE_KP_CLEAR: number = Raw.SCANCODE_KP_CLEAR
  /** 物理键位 KP CLEARENTRY 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
  public static readonly SCANCODE_KP_CLEARENTRY: number = Raw.SCANCODE_KP_CLEARENTRY
  /** 物理键位 KP BINARY 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
  public static readonly SCANCODE_KP_BINARY: number = Raw.SCANCODE_KP_BINARY
  /** 物理键位 KP OCTAL 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
  public static readonly SCANCODE_KP_OCTAL: number = Raw.SCANCODE_KP_OCTAL
  /** 物理键位 KP DECIMAL 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
  public static readonly SCANCODE_KP_DECIMAL: number = Raw.SCANCODE_KP_DECIMAL
  /** 物理键位 KP HEXADECIMAL 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
  public static readonly SCANCODE_KP_HEXADECIMAL: number = Raw.SCANCODE_KP_HEXADECIMAL
  /** 物理键位 LCTRL 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
  public static readonly SCANCODE_LCTRL: number = Raw.SCANCODE_LCTRL
  /** 物理键位 LSHIFT 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
  public static readonly SCANCODE_LSHIFT: number = Raw.SCANCODE_LSHIFT
  /** 物理键位 LALT 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
  public static readonly SCANCODE_LALT: number = Raw.SCANCODE_LALT
  /** 物理键位 LGUI 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
  public static readonly SCANCODE_LGUI: number = Raw.SCANCODE_LGUI
  /** 物理键位 RCTRL 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
  public static readonly SCANCODE_RCTRL: number = Raw.SCANCODE_RCTRL
  /** 物理键位 RSHIFT 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
  public static readonly SCANCODE_RSHIFT: number = Raw.SCANCODE_RSHIFT
  /** 物理键位 RALT 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
  public static readonly SCANCODE_RALT: number = Raw.SCANCODE_RALT
  /** 物理键位 RGUI 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
  public static readonly SCANCODE_RGUI: number = Raw.SCANCODE_RGUI
  /** 物理键位 MODE 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
  public static readonly SCANCODE_MODE: number = Raw.SCANCODE_MODE
  /** 物理键位 AUDIONEXT 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
  public static readonly SCANCODE_AUDIONEXT: number = Raw.SCANCODE_AUDIONEXT
  /** 物理键位 AUDIOPREV 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
  public static readonly SCANCODE_AUDIOPREV: number = Raw.SCANCODE_AUDIOPREV
  /** 物理键位 AUDIOSTOP 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
  public static readonly SCANCODE_AUDIOSTOP: number = Raw.SCANCODE_AUDIOSTOP
  /** 物理键位 AUDIOPLAY 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
  public static readonly SCANCODE_AUDIOPLAY: number = Raw.SCANCODE_AUDIOPLAY
  /** 物理键位 AUDIOMUTE 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
  public static readonly SCANCODE_AUDIOMUTE: number = Raw.SCANCODE_AUDIOMUTE
  /** 物理键位 MEDIASELECT 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
  public static readonly SCANCODE_MEDIASELECT: number = Raw.SCANCODE_MEDIASELECT
  /** 物理键位 WWW 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
  public static readonly SCANCODE_WWW: number = Raw.SCANCODE_WWW
  /** 物理键位 MAIL 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
  public static readonly SCANCODE_MAIL: number = Raw.SCANCODE_MAIL
  /** 物理键位 CALCULATOR 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
  public static readonly SCANCODE_CALCULATOR: number = Raw.SCANCODE_CALCULATOR
  /** 物理键位 COMPUTER 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
  public static readonly SCANCODE_COMPUTER: number = Raw.SCANCODE_COMPUTER
  /** 物理键位 AC SEARCH 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
  public static readonly SCANCODE_AC_SEARCH: number = Raw.SCANCODE_AC_SEARCH
  /** 物理键位 AC HOME 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
  public static readonly SCANCODE_AC_HOME: number = Raw.SCANCODE_AC_HOME
  /** 物理键位 AC BACK 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
  public static readonly SCANCODE_AC_BACK: number = Raw.SCANCODE_AC_BACK
  /** 物理键位 AC FORWARD 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
  public static readonly SCANCODE_AC_FORWARD: number = Raw.SCANCODE_AC_FORWARD
  /** 物理键位 AC STOP 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
  public static readonly SCANCODE_AC_STOP: number = Raw.SCANCODE_AC_STOP
  /** 物理键位 AC REFRESH 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
  public static readonly SCANCODE_AC_REFRESH: number = Raw.SCANCODE_AC_REFRESH
  /** 物理键位 AC BOOKMARKS 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
  public static readonly SCANCODE_AC_BOOKMARKS: number = Raw.SCANCODE_AC_BOOKMARKS
  /** 物理键位 BRIGHTNESSDOWN 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
  public static readonly SCANCODE_BRIGHTNESSDOWN: number = Raw.SCANCODE_BRIGHTNESSDOWN
  /** 物理键位 BRIGHTNESSUP 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
  public static readonly SCANCODE_BRIGHTNESSUP: number = Raw.SCANCODE_BRIGHTNESSUP
  /** 物理键位 DISPLAYSWITCH 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
  public static readonly SCANCODE_DISPLAYSWITCH: number = Raw.SCANCODE_DISPLAYSWITCH
  /** 物理键位 KBDILLUMTOGGLE 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
  public static readonly SCANCODE_KBDILLUMTOGGLE: number = Raw.SCANCODE_KBDILLUMTOGGLE
  /** 物理键位 KBDILLUMDOWN 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
  public static readonly SCANCODE_KBDILLUMDOWN: number = Raw.SCANCODE_KBDILLUMDOWN
  /** 物理键位 KBDILLUMUP 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
  public static readonly SCANCODE_KBDILLUMUP: number = Raw.SCANCODE_KBDILLUMUP
  /** 物理键位 EJECT 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
  public static readonly SCANCODE_EJECT: number = Raw.SCANCODE_EJECT
  /** 物理键位 SLEEP 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
  public static readonly SCANCODE_SLEEP: number = Raw.SCANCODE_SLEEP
  /** 物理键位 APP1 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
  public static readonly SCANCODE_APP1: number = Raw.SCANCODE_APP1
  /** 物理键位 APP2 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
  public static readonly SCANCODE_APP2: number = Raw.SCANCODE_APP2
}

/** 用于指定 hat position 的引擎常量。 */
export class HatPosition {
  private constructor() {}
  /** HatPosition 枚举中的 CENTER 取值。 */
  public static readonly HAT_CENTER: number = Raw.HAT_CENTER
  /** HatPosition 枚举中的 UP 取值。 */
  public static readonly HAT_UP: number = Raw.HAT_UP
  /** HatPosition 枚举中的 RIGHT 取值。 */
  public static readonly HAT_RIGHT: number = Raw.HAT_RIGHT
  /** HatPosition 枚举中的 DOWN 取值。 */
  public static readonly HAT_DOWN: number = Raw.HAT_DOWN
  /** HatPosition 枚举中的 LEFT 取值。 */
  public static readonly HAT_LEFT: number = Raw.HAT_LEFT
}

/** 用于指定 controller button 的引擎常量。 */
export class ControllerButton {
  private constructor() {}
  /** 手柄输入标识 BUTTON A，用于查询 JoystickState。 */
  public static readonly CONTROLLER_BUTTON_A: number = Raw.CONTROLLER_BUTTON_A
  /** 手柄输入标识 BUTTON B，用于查询 JoystickState。 */
  public static readonly CONTROLLER_BUTTON_B: number = Raw.CONTROLLER_BUTTON_B
  /** 手柄输入标识 BUTTON X，用于查询 JoystickState。 */
  public static readonly CONTROLLER_BUTTON_X: number = Raw.CONTROLLER_BUTTON_X
  /** 手柄输入标识 BUTTON Y，用于查询 JoystickState。 */
  public static readonly CONTROLLER_BUTTON_Y: number = Raw.CONTROLLER_BUTTON_Y
  /** 手柄输入标识 BUTTON BACK，用于查询 JoystickState。 */
  public static readonly CONTROLLER_BUTTON_BACK: number = Raw.CONTROLLER_BUTTON_BACK
  /** 手柄输入标识 BUTTON GUIDE，用于查询 JoystickState。 */
  public static readonly CONTROLLER_BUTTON_GUIDE: number = Raw.CONTROLLER_BUTTON_GUIDE
  /** 手柄输入标识 BUTTON START，用于查询 JoystickState。 */
  public static readonly CONTROLLER_BUTTON_START: number = Raw.CONTROLLER_BUTTON_START
  /** 手柄输入标识 BUTTON LEFTSTICK，用于查询 JoystickState。 */
  public static readonly CONTROLLER_BUTTON_LEFTSTICK: number = Raw.CONTROLLER_BUTTON_LEFTSTICK
  /** 手柄输入标识 BUTTON RIGHTSTICK，用于查询 JoystickState。 */
  public static readonly CONTROLLER_BUTTON_RIGHTSTICK: number = Raw.CONTROLLER_BUTTON_RIGHTSTICK
  /** 手柄输入标识 BUTTON LEFTSHOULDER，用于查询 JoystickState。 */
  public static readonly CONTROLLER_BUTTON_LEFTSHOULDER: number = Raw.CONTROLLER_BUTTON_LEFTSHOULDER
  /** 手柄输入标识 BUTTON RIGHTSHOULDER，用于查询 JoystickState。 */
  public static readonly CONTROLLER_BUTTON_RIGHTSHOULDER: number =
    Raw.CONTROLLER_BUTTON_RIGHTSHOULDER
  /** 手柄输入标识 BUTTON DPAD UP，用于查询 JoystickState。 */
  public static readonly CONTROLLER_BUTTON_DPAD_UP: number = Raw.CONTROLLER_BUTTON_DPAD_UP
  /** 手柄输入标识 BUTTON DPAD DOWN，用于查询 JoystickState。 */
  public static readonly CONTROLLER_BUTTON_DPAD_DOWN: number = Raw.CONTROLLER_BUTTON_DPAD_DOWN
  /** 手柄输入标识 BUTTON DPAD LEFT，用于查询 JoystickState。 */
  public static readonly CONTROLLER_BUTTON_DPAD_LEFT: number = Raw.CONTROLLER_BUTTON_DPAD_LEFT
  /** 手柄输入标识 BUTTON DPAD RIGHT，用于查询 JoystickState。 */
  public static readonly CONTROLLER_BUTTON_DPAD_RIGHT: number = Raw.CONTROLLER_BUTTON_DPAD_RIGHT
}

/** 用于指定 controller axis 的引擎常量。 */
export class ControllerAxis {
  private constructor() {}
  /** 手柄输入标识 AXIS LEFTX，用于查询 JoystickState。 */
  public static readonly CONTROLLER_AXIS_LEFTX: number = Raw.CONTROLLER_AXIS_LEFTX
  /** 手柄输入标识 AXIS LEFTY，用于查询 JoystickState。 */
  public static readonly CONTROLLER_AXIS_LEFTY: number = Raw.CONTROLLER_AXIS_LEFTY
  /** 手柄输入标识 AXIS RIGHTX，用于查询 JoystickState。 */
  public static readonly CONTROLLER_AXIS_RIGHTX: number = Raw.CONTROLLER_AXIS_RIGHTX
  /** 手柄输入标识 AXIS RIGHTY，用于查询 JoystickState。 */
  public static readonly CONTROLLER_AXIS_RIGHTY: number = Raw.CONTROLLER_AXIS_RIGHTY
  /** 手柄输入标识 AXIS TRIGGERLEFT，用于查询 JoystickState。 */
  public static readonly CONTROLLER_AXIS_TRIGGERLEFT: number = Raw.CONTROLLER_AXIS_TRIGGERLEFT
  /** 手柄输入标识 AXIS TRIGGERRIGHT，用于查询 JoystickState。 */
  public static readonly CONTROLLER_AXIS_TRIGGERRIGHT: number = Raw.CONTROLLER_AXIS_TRIGGERRIGHT
}

/** 用于指定 JSON value type 的引擎常量。 */
export class JSONValueType {
  private constructor() {}
  /** JSONValueType 枚举中的 NULL 取值。 */
  public static readonly JSON_NULL: number = Raw.JSON_NULL
  /** JSONValueType 枚举中的 BOOL 取值。 */
  public static readonly JSON_BOOL: number = Raw.JSON_BOOL
  /** JSONValueType 枚举中的 NUMBER 取值。 */
  public static readonly JSON_NUMBER: number = Raw.JSON_NUMBER
  /** JSONValueType 枚举中的 STRING 取值。 */
  public static readonly JSON_STRING: number = Raw.JSON_STRING
  /** JSONValueType 枚举中的 ARRAY 取值。 */
  public static readonly JSON_ARRAY: number = Raw.JSON_ARRAY
  /** JSONValueType 枚举中的 OBJECT 取值。 */
  public static readonly JSON_OBJECT: number = Raw.JSON_OBJECT
}

/** 用于指定 JSON number type 的引擎常量。 */
export class JSONNumberType {
  private constructor() {}
  /** JSONNumberType 枚举中的 NAN 取值。 */
  public static readonly JSONNT_NAN: number = Raw.JSONNT_NAN
  /** JSONNumberType 枚举中的 INT 取值。 */
  public static readonly JSONNT_INT: number = Raw.JSONNT_INT
  /** JSONNumberType 枚举中的 UINT 取值。 */
  public static readonly JSONNT_UINT: number = Raw.JSONNT_UINT
  /** JSONNumberType 枚举中的 FLOAT DOUBLE 取值。 */
  public static readonly JSONNT_FLOAT_DOUBLE: number = Raw.JSONNT_FLOAT_DOUBLE
}

/** 用于指定 kawaii physics bone forward axis 的引擎常量。 */
export class KawaiiPhysicsBoneForwardAxis {
  private constructor() {}
  /** Serialized as "X_Positive". */
  public static readonly KAWAII_PHYSICS_BONE_FORWARD_X_POSITIVE: number =
    Raw.KAWAII_PHYSICS_BONE_FORWARD_X_POSITIVE
  /** Serialized as "X_Negative". */
  public static readonly KAWAII_PHYSICS_BONE_FORWARD_X_NEGATIVE: number =
    Raw.KAWAII_PHYSICS_BONE_FORWARD_X_NEGATIVE
  /** Serialized as "Y_Positive". */
  public static readonly KAWAII_PHYSICS_BONE_FORWARD_Y_POSITIVE: number =
    Raw.KAWAII_PHYSICS_BONE_FORWARD_Y_POSITIVE
  /** Serialized as "Y_Negative". */
  public static readonly KAWAII_PHYSICS_BONE_FORWARD_Y_NEGATIVE: number =
    Raw.KAWAII_PHYSICS_BONE_FORWARD_Y_NEGATIVE
  /** Serialized as "Z_Positive". */
  public static readonly KAWAII_PHYSICS_BONE_FORWARD_Z_POSITIVE: number =
    Raw.KAWAII_PHYSICS_BONE_FORWARD_Z_POSITIVE
  /** Serialized as "Z_Negative". */
  public static readonly KAWAII_PHYSICS_BONE_FORWARD_Z_NEGATIVE: number =
    Raw.KAWAII_PHYSICS_BONE_FORWARD_Z_NEGATIVE
}

/** 用于指定 kawaii physics planar constraint 的引擎常量。 */
export class KawaiiPhysicsPlanarConstraint {
  private constructor() {}
  /** Serialized as "None". */
  public static readonly KAWAII_PHYSICS_PLANAR_CONSTRAINT_NONE: number =
    Raw.KAWAII_PHYSICS_PLANAR_CONSTRAINT_NONE
  /** Serialized as "X". */
  public static readonly KAWAII_PHYSICS_PLANAR_CONSTRAINT_X: number =
    Raw.KAWAII_PHYSICS_PLANAR_CONSTRAINT_X
  /** Serialized as "Y". */
  public static readonly KAWAII_PHYSICS_PLANAR_CONSTRAINT_Y: number =
    Raw.KAWAII_PHYSICS_PLANAR_CONSTRAINT_Y
  /** Serialized as "Z". */
  public static readonly KAWAII_PHYSICS_PLANAR_CONSTRAINT_Z: number =
    Raw.KAWAII_PHYSICS_PLANAR_CONSTRAINT_Z
}

/** 用于指定 kawaii physics spherical limit type 的引擎常量。 */
export class KawaiiPhysicsSphericalLimitType {
  private constructor() {}
  /** Serialized as "Outer". */
  public static readonly KAWAII_PHYSICS_SPHERICAL_LIMIT_OUTER: number =
    Raw.KAWAII_PHYSICS_SPHERICAL_LIMIT_OUTER
  /** Serialized as "Inner". */
  public static readonly KAWAII_PHYSICS_SPHERICAL_LIMIT_INNER: number =
    Raw.KAWAII_PHYSICS_SPHERICAL_LIMIT_INNER
}

/** 用于指定 kawaii physics simulation space 的引擎常量。 */
export class KawaiiPhysicsSimulationSpace {
  private constructor() {}
  /** Serialized as "ComponentSpace". */
  public static readonly KAWAII_PHYSICS_SIMULATION_COMPONENT_SPACE: number =
    Raw.KAWAII_PHYSICS_SIMULATION_COMPONENT_SPACE
  /** Serialized as "WorldSpace". */
  public static readonly KAWAII_PHYSICS_SIMULATION_WORLD_SPACE: number =
    Raw.KAWAII_PHYSICS_SIMULATION_WORLD_SPACE
  /** Serialized as "BaseBoneSpace". */
  public static readonly KAWAII_PHYSICS_SIMULATION_BASE_BONE_SPACE: number =
    Raw.KAWAII_PHYSICS_SIMULATION_BASE_BONE_SPACE
}

/** 用于指定 kawaii physics XPBD compliance type 的引擎常量。 */
export class KawaiiPhysicsXPBDComplianceType {
  private constructor() {}
  /** Serialized as "Concrete". */
  public static readonly KAWAII_PHYSICS_XPBD_COMPLIANCE_CONCRETE: number =
    Raw.KAWAII_PHYSICS_XPBD_COMPLIANCE_CONCRETE
  /** Serialized as "Wood". */
  public static readonly KAWAII_PHYSICS_XPBD_COMPLIANCE_WOOD: number =
    Raw.KAWAII_PHYSICS_XPBD_COMPLIANCE_WOOD
  /** Serialized as "Leather". */
  public static readonly KAWAII_PHYSICS_XPBD_COMPLIANCE_LEATHER: number =
    Raw.KAWAII_PHYSICS_XPBD_COMPLIANCE_LEATHER
  /** Serialized as "Tendon". */
  public static readonly KAWAII_PHYSICS_XPBD_COMPLIANCE_TENDON: number =
    Raw.KAWAII_PHYSICS_XPBD_COMPLIANCE_TENDON
  /** Serialized as "Rubber". */
  public static readonly KAWAII_PHYSICS_XPBD_COMPLIANCE_RUBBER: number =
    Raw.KAWAII_PHYSICS_XPBD_COMPLIANCE_RUBBER
  /** Serialized as "Muscle". */
  public static readonly KAWAII_PHYSICS_XPBD_COMPLIANCE_MUSCLE: number =
    Raw.KAWAII_PHYSICS_XPBD_COMPLIANCE_MUSCLE
  /** Serialized as "Fat". */
  public static readonly KAWAII_PHYSICS_XPBD_COMPLIANCE_FAT: number =
    Raw.KAWAII_PHYSICS_XPBD_COMPLIANCE_FAT
}

/** 用于指定 kawaii physics sync bone direction 的引擎常量。 */
export class KawaiiPhysicsSyncBoneDirection {
  private constructor() {}
  /** Serialized as "Both". */
  public static readonly KAWAII_PHYSICS_SYNC_BONE_DIRECTION_BOTH: number =
    Raw.KAWAII_PHYSICS_SYNC_BONE_DIRECTION_BOTH
  /** Serialized as "Positive". */
  public static readonly KAWAII_PHYSICS_SYNC_BONE_DIRECTION_POSITIVE: number =
    Raw.KAWAII_PHYSICS_SYNC_BONE_DIRECTION_POSITIVE
  /** Serialized as "Negative". */
  public static readonly KAWAII_PHYSICS_SYNC_BONE_DIRECTION_NEGATIVE: number =
    Raw.KAWAII_PHYSICS_SYNC_BONE_DIRECTION_NEGATIVE
  /** Serialized as "None". */
  public static readonly KAWAII_PHYSICS_SYNC_BONE_DIRECTION_NONE: number =
    Raw.KAWAII_PHYSICS_SYNC_BONE_DIRECTION_NONE
}

/** 用于指定 light type 的引擎常量。 */
export class LightType {
  private constructor() {}
  /** LightType 枚举中的 DIRECTIONAL 取值。 */
  public static readonly LIGHT_DIRECTIONAL: number = Raw.LIGHT_DIRECTIONAL
  /** LightType 枚举中的 SPOT 取值。 */
  public static readonly LIGHT_SPOT: number = Raw.LIGHT_SPOT
  /** LightType 枚举中的 POINT 取值。 */
  public static readonly LIGHT_POINT: number = Raw.LIGHT_POINT
  /** LightType 枚举中的 RECT 取值。 */
  public static readonly LIGHT_RECT: number = Raw.LIGHT_RECT
}

/** 用于指定 highlight mode 的引擎常量。 */
export class HighlightMode {
  private constructor() {}
  /** HighlightMode 枚举中的 NEVER 取值。 */
  public static readonly HM_NEVER: number = Raw.HM_NEVER
  /** HighlightMode 枚举中的 FOCUS 取值。 */
  public static readonly HM_FOCUS: number = Raw.HM_FOCUS
  /** HighlightMode 枚举中的 ALWAYS 取值。 */
  public static readonly HM_ALWAYS: number = Raw.HM_ALWAYS
}

/** 日志级别，可传给 Log.instance.Write 和日志级别设置方法。 */
export class LogLevel {
  private constructor() {}
  /** 日志级别 TRACE，用于设置记录阈值。 */
  public static readonly LOG_TRACE: number = Raw.LOG_TRACE
  /** 日志级别 DEBUG，用于设置记录阈值。 */
  public static readonly LOG_DEBUG: number = Raw.LOG_DEBUG
  /** 日志级别 INFO，用于设置记录阈值。 */
  public static readonly LOG_INFO: number = Raw.LOG_INFO
  /** 日志级别 WARNING，用于设置记录阈值。 */
  public static readonly LOG_WARNING: number = Raw.LOG_WARNING
  /** 日志级别 ERROR，用于设置记录阈值。 */
  public static readonly LOG_ERROR: number = Raw.LOG_ERROR
  /** 日志级别 NONE，用于设置记录阈值。 */
  public static readonly LOG_NONE: number = Raw.LOG_NONE
}

/** 用于指定 intersection 的引擎常量。 */
export class Intersection {
  private constructor() {}
  /** Intersection 枚举中的 OUTSIDE 取值。 */
  public static readonly OUTSIDE: number = Raw.OUTSIDE
  /** Intersection 枚举中的 INTERSECTS 取值。 */
  public static readonly INTERSECTS: number = Raw.INTERSECTS
  /** Intersection 枚举中的 INSIDE 取值。 */
  public static readonly INSIDE: number = Raw.INSIDE
}

/** 常用数学常量、精度阈值和角度换算系数。 */
export class MathConstants {
  private constructor() {}
  /** 数学常量 PI。 */
  public static readonly M_PI: number = Raw.M_PI
  /** 数学常量 HALF PI。 */
  public static readonly M_HALF_PI: number = Raw.M_HALF_PI
  /** 数学常量 MIN INT。 */
  public static readonly M_MIN_INT: number = Raw.M_MIN_INT
  /** 数学常量 MAX INT。 */
  public static readonly M_MAX_INT: number = Raw.M_MAX_INT
  /** 数学常量 MIN UNSIGNED。 */
  public static readonly M_MIN_UNSIGNED: number = Raw.M_MIN_UNSIGNED
  /** 数学常量 MAX UNSIGNED。 */
  public static readonly M_MAX_UNSIGNED: number = Raw.M_MAX_UNSIGNED
  /** 数学常量 EPSILON。 */
  public static readonly M_EPSILON: number = Raw.M_EPSILON
  /** 数学常量 LARGE EPSILON。 */
  public static readonly M_LARGE_EPSILON: number = Raw.M_LARGE_EPSILON
  /** 数学常量 MIN NEARCLIP。 */
  public static readonly M_MIN_NEARCLIP: number = Raw.M_MIN_NEARCLIP
  /** 数学常量 MAX FOV。 */
  public static readonly M_MAX_FOV: number = Raw.M_MAX_FOV
  /** 数学常量 LARGE VALUE。 */
  public static readonly M_LARGE_VALUE: number = Raw.M_LARGE_VALUE
  /** 数学常量 INFINITY。 */
  public static readonly M_INFINITY: number = Raw.M_INFINITY
  /** 数学常量 DEGTORAD。 */
  public static readonly M_DEGTORAD: number = Raw.M_DEGTORAD
  /** 数学常量 DEGTORAD 2。 */
  public static readonly M_DEGTORAD_2: number = Raw.M_DEGTORAD_2
  /** 数学常量 RADTODEG。 */
  public static readonly M_RADTODEG: number = Raw.M_RADTODEG
}

/** 用于指定 NV gsize method 的引擎常量。 */
export class NVGsizeMethod {
  private constructor() {}
  /** NVGsizeMethod 枚举中的 SIZE PIXEL 取值。 */
  public static readonly NVG_SIZE_PIXEL: number = Raw.NVG_SIZE_PIXEL
  /** NVGsizeMethod 枚举中的 SIZE CHAR 取值。 */
  public static readonly NVG_SIZE_CHAR: number = Raw.NVG_SIZE_CHAR
}

/** 用于指定 NV gtext scale mode 的引擎常量。 */
export class NVGtextScaleMode {
  private constructor() {}
  /** NVGtextScaleMode 枚举中的 TEXT SCALE FULL 取值。 */
  public static readonly NVG_TEXT_SCALE_FULL: number = Raw.NVG_TEXT_SCALE_FULL
  /** NVGtextScaleMode 枚举中的 TEXT SCALE DPR ONLY 取值。 */
  public static readonly NVG_TEXT_SCALE_DPR_ONLY: number = Raw.NVG_TEXT_SCALE_DPR_ONLY
}

/** 用于指定 NV gwinding 的引擎常量。 */
export class NVGwinding {
  private constructor() {}
  /** NVGwinding 枚举中的 CCW 取值。 */
  public static readonly NVG_CCW: number = Raw.NVG_CCW
  /** NVGwinding 枚举中的 CW 取值。 */
  public static readonly NVG_CW: number = Raw.NVG_CW
}

/** 用于指定 NV gsolidity 的引擎常量。 */
export class NVGsolidity {
  private constructor() {}
  /** NVGsolidity 枚举中的 SOLID 取值。 */
  public static readonly NVG_SOLID: number = Raw.NVG_SOLID
  /** NVGsolidity 枚举中的 HOLE 取值。 */
  public static readonly NVG_HOLE: number = Raw.NVG_HOLE
}

/** 用于指定 NV gline cap 的引擎常量。 */
export class NVGlineCap {
  private constructor() {}
  /** NVGlineCap 枚举中的 BUTT 取值。 */
  public static readonly NVG_BUTT: number = Raw.NVG_BUTT
  /** NVGlineCap 枚举中的 ROUND 取值。 */
  public static readonly NVG_ROUND: number = Raw.NVG_ROUND
  /** NVGlineCap 枚举中的 SQUARE 取值。 */
  public static readonly NVG_SQUARE: number = Raw.NVG_SQUARE
  /** NVGlineCap 枚举中的 BEVEL 取值。 */
  public static readonly NVG_BEVEL: number = Raw.NVG_BEVEL
  /** NVGlineCap 枚举中的 MITER 取值。 */
  public static readonly NVG_MITER: number = Raw.NVG_MITER
}

/** 用于指定 NV galign 的引擎常量。 */
export class NVGalign {
  private constructor() {}
  /** NVGalign 枚举中的 ALIGN LEFT 取值。 */
  public static readonly NVG_ALIGN_LEFT: number = Raw.NVG_ALIGN_LEFT
  /** NVGalign 枚举中的 ALIGN CENTER 取值。 */
  public static readonly NVG_ALIGN_CENTER: number = Raw.NVG_ALIGN_CENTER
  /** NVGalign 枚举中的 ALIGN RIGHT 取值。 */
  public static readonly NVG_ALIGN_RIGHT: number = Raw.NVG_ALIGN_RIGHT
  /** NVGalign 枚举中的 ALIGN CENTER VISUAL 取值。 */
  public static readonly NVG_ALIGN_CENTER_VISUAL: number = Raw.NVG_ALIGN_CENTER_VISUAL
  /** NVGalign 枚举中的 ALIGN TOP 取值。 */
  public static readonly NVG_ALIGN_TOP: number = Raw.NVG_ALIGN_TOP
  /** NVGalign 枚举中的 ALIGN MIDDLE 取值。 */
  public static readonly NVG_ALIGN_MIDDLE: number = Raw.NVG_ALIGN_MIDDLE
  /** NVGalign 枚举中的 ALIGN BOTTOM 取值。 */
  public static readonly NVG_ALIGN_BOTTOM: number = Raw.NVG_ALIGN_BOTTOM
  /** NVGalign 枚举中的 ALIGN BASELINE 取值。 */
  public static readonly NVG_ALIGN_BASELINE: number = Raw.NVG_ALIGN_BASELINE
}

/** 用于指定 NV gblend factor 的引擎常量。 */
export class NVGblendFactor {
  private constructor() {}
  /** NVGblendFactor 枚举中的 ZERO 取值。 */
  public static readonly NVG_ZERO: number = Raw.NVG_ZERO
  /** NVGblendFactor 枚举中的 ONE 取值。 */
  public static readonly NVG_ONE: number = Raw.NVG_ONE
  /** NVGblendFactor 枚举中的 SRC COLOR 取值。 */
  public static readonly NVG_SRC_COLOR: number = Raw.NVG_SRC_COLOR
  /** NVGblendFactor 枚举中的 ONE MINUS SRC COLOR 取值。 */
  public static readonly NVG_ONE_MINUS_SRC_COLOR: number = Raw.NVG_ONE_MINUS_SRC_COLOR
  /** NVGblendFactor 枚举中的 DST COLOR 取值。 */
  public static readonly NVG_DST_COLOR: number = Raw.NVG_DST_COLOR
  /** NVGblendFactor 枚举中的 ONE MINUS DST COLOR 取值。 */
  public static readonly NVG_ONE_MINUS_DST_COLOR: number = Raw.NVG_ONE_MINUS_DST_COLOR
  /** NVGblendFactor 枚举中的 SRC ALPHA 取值。 */
  public static readonly NVG_SRC_ALPHA: number = Raw.NVG_SRC_ALPHA
  /** NVGblendFactor 枚举中的 ONE MINUS SRC ALPHA 取值。 */
  public static readonly NVG_ONE_MINUS_SRC_ALPHA: number = Raw.NVG_ONE_MINUS_SRC_ALPHA
  /** NVGblendFactor 枚举中的 DST ALPHA 取值。 */
  public static readonly NVG_DST_ALPHA: number = Raw.NVG_DST_ALPHA
  /** NVGblendFactor 枚举中的 ONE MINUS DST ALPHA 取值。 */
  public static readonly NVG_ONE_MINUS_DST_ALPHA: number = Raw.NVG_ONE_MINUS_DST_ALPHA
  /** NVGblendFactor 枚举中的 SRC ALPHA SATURATE 取值。 */
  public static readonly NVG_SRC_ALPHA_SATURATE: number = Raw.NVG_SRC_ALPHA_SATURATE
}

/** 用于指定 NV gcomposite operation 的引擎常量。 */
export class NVGcompositeOperation {
  private constructor() {}
  /** NVGcompositeOperation 枚举中的 SOURCE OVER 取值。 */
  public static readonly NVG_SOURCE_OVER: number = Raw.NVG_SOURCE_OVER
  /** NVGcompositeOperation 枚举中的 SOURCE IN 取值。 */
  public static readonly NVG_SOURCE_IN: number = Raw.NVG_SOURCE_IN
  /** NVGcompositeOperation 枚举中的 SOURCE OUT 取值。 */
  public static readonly NVG_SOURCE_OUT: number = Raw.NVG_SOURCE_OUT
  /** NVGcompositeOperation 枚举中的 ATOP 取值。 */
  public static readonly NVG_ATOP: number = Raw.NVG_ATOP
  /** NVGcompositeOperation 枚举中的 DESTINATION OVER 取值。 */
  public static readonly NVG_DESTINATION_OVER: number = Raw.NVG_DESTINATION_OVER
  /** NVGcompositeOperation 枚举中的 DESTINATION IN 取值。 */
  public static readonly NVG_DESTINATION_IN: number = Raw.NVG_DESTINATION_IN
  /** NVGcompositeOperation 枚举中的 DESTINATION OUT 取值。 */
  public static readonly NVG_DESTINATION_OUT: number = Raw.NVG_DESTINATION_OUT
  /** NVGcompositeOperation 枚举中的 DESTINATION ATOP 取值。 */
  public static readonly NVG_DESTINATION_ATOP: number = Raw.NVG_DESTINATION_ATOP
  /** NVGcompositeOperation 枚举中的 LIGHTER 取值。 */
  public static readonly NVG_LIGHTER: number = Raw.NVG_LIGHTER
  /** NVGcompositeOperation 枚举中的 COPY 取值。 */
  public static readonly NVG_COPY: number = Raw.NVG_COPY
  /** NVGcompositeOperation 枚举中的 XOR 取值。 */
  public static readonly NVG_XOR: number = Raw.NVG_XOR
}

/** 用于指定 NV gimage flags 的引擎常量。 */
export class NVGimageFlags {
  private constructor() {}
  /** NVGimageFlags 枚举中的 IMAGE GENERATE MIPMAPS 取值。 */
  public static readonly NVG_IMAGE_GENERATE_MIPMAPS: number = Raw.NVG_IMAGE_GENERATE_MIPMAPS
  /** NVGimageFlags 枚举中的 IMAGE REPEATX 取值。 */
  public static readonly NVG_IMAGE_REPEATX: number = Raw.NVG_IMAGE_REPEATX
  /** NVGimageFlags 枚举中的 IMAGE REPEATY 取值。 */
  public static readonly NVG_IMAGE_REPEATY: number = Raw.NVG_IMAGE_REPEATY
  /** NVGimageFlags 枚举中的 IMAGE FLIPY 取值。 */
  public static readonly NVG_IMAGE_FLIPY: number = Raw.NVG_IMAGE_FLIPY
  /** NVGimageFlags 枚举中的 IMAGE PREMULTIPLIED 取值。 */
  public static readonly NVG_IMAGE_PREMULTIPLIED: number = Raw.NVG_IMAGE_PREMULTIPLIED
  /** NVGimageFlags 枚举中的 IMAGE NEAREST 取值。 */
  public static readonly NVG_IMAGE_NEAREST: number = Raw.NVG_IMAGE_NEAREST
}

/** 用于指定 NVG color space 的引擎常量。 */
export class NVGColorSpace {
  private constructor() {}
  /** NVGColorSpace 枚举中的 COLOR GAMMA 取值。 */
  public static readonly NVG_COLOR_GAMMA: number = Raw.NVG_COLOR_GAMMA
  /** NVGColorSpace 枚举中的 COLOR LINEAR 取值。 */
  public static readonly NVG_COLOR_LINEAR: number = Raw.NVG_COLOR_LINEAR
}

/** 用于指定 navmesh partition type 的引擎常量。 */
export class NavmeshPartitionType {
  private constructor() {}
  /** NavmeshPartitionType 枚举中的 PARTITION WATERSHED 取值。 */
  public static readonly NAVMESH_PARTITION_WATERSHED: number = Raw.NAVMESH_PARTITION_WATERSHED
  /** NavmeshPartitionType 枚举中的 PARTITION MONOTONE 取值。 */
  public static readonly NAVMESH_PARTITION_MONOTONE: number = Raw.NAVMESH_PARTITION_MONOTONE
}

/** 用于指定 network defaults 的引擎常量。 */
export class NetworkDefaults {
  private constructor() {}
  /** boolean 枚举中的 AUTO SEND IDENTITY 取值。 */
  public static readonly NETWORK_AUTO_SEND_IDENTITY: boolean = Raw.NETWORK_AUTO_SEND_IDENTITY
}

/** 指定节点或组件是否参与网络复制。 */
export class CreateMode {
  private constructor() {}
  /** 创建参与网络复制的节点或组件。 */
  public static readonly REPLICATED: number = Raw.REPLICATED
  /** 只在本端创建节点或组件，不参与网络同步。 */
  public static readonly LOCAL: number = Raw.LOCAL
}

/** 指定位置和旋转的参考坐标系。 */
export class TransformSpace {
  private constructor() {}
  /** 以节点自身的坐标轴解释变换。 */
  public static readonly TS_LOCAL: number = Raw.TS_LOCAL
  /** 以父节点的坐标轴解释变换。 */
  public static readonly TS_PARENT: number = Raw.TS_PARENT
  /** 以世界坐标轴解释变换。 */
  public static readonly TS_WORLD: number = Raw.TS_WORLD
}

/** 用于指定 wrap mode 的引擎常量。 */
export class WrapMode {
  private constructor() {}
  /** WrapMode 枚举中的 LOOP 取值。 */
  public static readonly WM_LOOP: number = Raw.WM_LOOP
  /** WrapMode 枚举中的 ONCE 取值。 */
  public static readonly WM_ONCE: number = Raw.WM_ONCE
  /** WrapMode 枚举中的 CLAMP 取值。 */
  public static readonly WM_CLAMP: number = Raw.WM_CLAMP
}

/** 用于指定 ray query level 的引擎常量。 */
export class RayQueryLevel {
  private constructor() {}
  /** RayQueryLevel 枚举中的 AABB 取值。 */
  public static readonly RAY_AABB: number = Raw.RAY_AABB
  /** RayQueryLevel 枚举中的 OBB 取值。 */
  public static readonly RAY_OBB: number = Raw.RAY_OBB
  /** RayQueryLevel 枚举中的 TRIANGLE 取值。 */
  public static readonly RAY_TRIANGLE: number = Raw.RAY_TRIANGLE
  /** RayQueryLevel 枚举中的 TRIANGLE UV 取值。 */
  public static readonly RAY_TRIANGLE_UV: number = Raw.RAY_TRIANGLE_UV
  /** RayQueryLevel 枚举中的 CONVEXHULL 取值。 */
  public static readonly RAY_CONVEXHULL: number = Raw.RAY_CONVEXHULL
}

/** 用于指定 package IO mode 的引擎常量。 */
export class PackageIOMode {
  private constructor() {}
  /** PackageIOMode 枚举中的 AUTO CLOSE 取值。 */
  public static readonly PACKAGE_AUTO_CLOSE: number = Raw.PACKAGE_AUTO_CLOSE
  /** PackageIOMode 枚举中的 HOLDING 取值。 */
  public static readonly PACKAGE_HOLDING: number = Raw.PACKAGE_HOLDING
  /** Maximum package iomode. */
  public static readonly MAX_PACKAGE_IOMODE: number = Raw.MAX_PACKAGE_IOMODE
}

/** 用于指定 paint blend mode 的引擎常量。 */
export class PaintBlendMode {
  private constructor() {}
  /** PaintBlendMode 枚举中的 BLEND REPLACE 取值。 */
  public static readonly PAINT_BLEND_REPLACE: number = Raw.PAINT_BLEND_REPLACE
  /** PaintBlendMode 枚举中的 BLEND ADD 取值。 */
  public static readonly PAINT_BLEND_ADD: number = Raw.PAINT_BLEND_ADD
  /** PaintBlendMode 枚举中的 BLEND ERASE 取值。 */
  public static readonly PAINT_BLEND_ERASE: number = Raw.PAINT_BLEND_ERASE
}

/** 用于指定 anim param type 的引擎常量。 */
export class AnimParamType {
  private constructor() {}
  /** AnimParamType 枚举中的 PARAM FLOAT 取值。 */
  public static readonly ANIM_PARAM_FLOAT: number = Raw.ANIM_PARAM_FLOAT
  /** AnimParamType 枚举中的 PARAM INT 取值。 */
  public static readonly ANIM_PARAM_INT: number = Raw.ANIM_PARAM_INT
  /** AnimParamType 枚举中的 PARAM BOOL 取值。 */
  public static readonly ANIM_PARAM_BOOL: number = Raw.ANIM_PARAM_BOOL
  /** AnimParamType 枚举中的 PARAM TRIGGER 取值。 */
  public static readonly ANIM_PARAM_TRIGGER: number = Raw.ANIM_PARAM_TRIGGER
}

/** 用于指定 emitter type 的引擎常量。 */
export class EmitterType {
  private constructor() {}
  /** EmitterType 枚举中的 SPHERE 取值。 */
  public static readonly EMITTER_SPHERE: number = Raw.EMITTER_SPHERE
  /** EmitterType 枚举中的 BOX 取值。 */
  public static readonly EMITTER_BOX: number = Raw.EMITTER_BOX
}

/** 用于指定 emitter type2D 的引擎常量。 */
export class EmitterType2D {
  private constructor() {}
  /** EmitterType2D 枚举中的 TYPE GRAVITY 取值。 */
  public static readonly EMITTER_TYPE_GRAVITY: number = Raw.EMITTER_TYPE_GRAVITY
  /** EmitterType2D 枚举中的 TYPE RADIAL 取值。 */
  public static readonly EMITTER_TYPE_RADIAL: number = Raw.EMITTER_TYPE_RADIAL
}

/** 用于指定 render command type 的引擎常量。 */
export class RenderCommandType {
  private constructor() {}
  /** RenderCommandType 枚举中的 NONE 取值。 */
  public static readonly CMD_NONE: number = Raw.CMD_NONE
  /** RenderCommandType 枚举中的 CLEAR 取值。 */
  public static readonly CMD_CLEAR: number = Raw.CMD_CLEAR
  /** RenderCommandType 枚举中的 SCENEPASS 取值。 */
  public static readonly CMD_SCENEPASS: number = Raw.CMD_SCENEPASS
  /** RenderCommandType 枚举中的 QUAD 取值。 */
  public static readonly CMD_QUAD: number = Raw.CMD_QUAD
  /** RenderCommandType 枚举中的 FORWARDLIGHTS 取值。 */
  public static readonly CMD_FORWARDLIGHTS: number = Raw.CMD_FORWARDLIGHTS
  /** RenderCommandType 枚举中的 LIGHTVOLUMES 取值。 */
  public static readonly CMD_LIGHTVOLUMES: number = Raw.CMD_LIGHTVOLUMES
  /** RenderCommandType 枚举中的 RENDERUI 取值。 */
  public static readonly CMD_RENDERUI: number = Raw.CMD_RENDERUI
  /** RenderCommandType 枚举中的 SENDEVENT 取值。 */
  public static readonly CMD_SENDEVENT: number = Raw.CMD_SENDEVENT
  /** RenderCommandType 枚举中的 GBUFFERPOSTPROCESS 取值。 */
  public static readonly CMD_GBUFFERPOSTPROCESS: number = Raw.CMD_GBUFFERPOSTPROCESS
  /** RenderCommandType 枚举中的 VOLUMETRIC CLOUD 取值。 */
  public static readonly CMD_VOLUMETRIC_CLOUD: number = Raw.CMD_VOLUMETRIC_CLOUD
  /** RenderCommandType 枚举中的 VOLUMETRIC CLOUD SHADOW 取值。 */
  public static readonly CMD_VOLUMETRIC_CLOUD_SHADOW: number = Raw.CMD_VOLUMETRIC_CLOUD_SHADOW
  /** RenderCommandType 枚举中的 VOLUMETRIC CLOUD TEMPORAL 取值。 */
  public static readonly CMD_VOLUMETRIC_CLOUD_TEMPORAL: number = Raw.CMD_VOLUMETRIC_CLOUD_TEMPORAL
  /** RenderCommandType 枚举中的 VOLUMETRIC CLOUD SKY AO 取值。 */
  public static readonly CMD_VOLUMETRIC_CLOUD_SKY_AO: number = Raw.CMD_VOLUMETRIC_CLOUD_SKY_AO
  /** RenderCommandType 枚举中的 SKY ATMOSPHERE 取值。 */
  public static readonly CMD_SKY_ATMOSPHERE: number = Raw.CMD_SKY_ATMOSPHERE
  /** RenderCommandType 枚举中的 SKY ATMOSPHERE VIEW 取值。 */
  public static readonly CMD_SKY_ATMOSPHERE_VIEW: number = Raw.CMD_SKY_ATMOSPHERE_VIEW
  /** RenderCommandType 枚举中的 LIGHT FUNCTION 取值。 */
  public static readonly CMD_LIGHT_FUNCTION: number = Raw.CMD_LIGHT_FUNCTION
  /** RenderCommandType 枚举中的 VOLUMETRIC CLOUD COMPOSE 取值。 */
  public static readonly CMD_VOLUMETRIC_CLOUD_COMPOSE: number = Raw.CMD_VOLUMETRIC_CLOUD_COMPOSE
}

/** 用于指定 render command sort mode 的引擎常量。 */
export class RenderCommandSortMode {
  private constructor() {}
  /** RenderCommandSortMode 枚举中的 FRONTTOBACK 取值。 */
  public static readonly SORT_FRONTTOBACK: number = Raw.SORT_FRONTTOBACK
  /** RenderCommandSortMode 枚举中的 BACKTOFRONT 取值。 */
  public static readonly SORT_BACKTOFRONT: number = Raw.SORT_BACKTOFRONT
}

/** 用于指定 render command role 的引擎常量。 */
export class RenderCommandRole {
  private constructor() {}
  /** RenderCommandRole 枚举中的 ROLE NONE 取值。 */
  public static readonly RP_ROLE_NONE: number = Raw.RP_ROLE_NONE
  /** RenderCommandRole 枚举中的 ROLE TAA RESOLVE 取值。 */
  public static readonly RP_ROLE_TAA_RESOLVE: number = Raw.RP_ROLE_TAA_RESOLVE
  /** RenderCommandRole 枚举中的 ROLE CAMERA MOTION 取值。 */
  public static readonly RP_ROLE_CAMERA_MOTION: number = Raw.RP_ROLE_CAMERA_MOTION
  /** RenderCommandRole 枚举中的 ROLE OBJECT MOTION 取值。 */
  public static readonly RP_ROLE_OBJECT_MOTION: number = Raw.RP_ROLE_OBJECT_MOTION
  /** RenderCommandRole 枚举中的 ROLE COMPUTE SSAO 取值。 */
  public static readonly RP_ROLE_COMPUTE_SSAO: number = Raw.RP_ROLE_COMPUTE_SSAO
  /** RenderCommandRole 枚举中的 ROLE VDM DEPTH 取值。 */
  public static readonly RP_ROLE_VDM_DEPTH: number = Raw.RP_ROLE_VDM_DEPTH
  /** RenderCommandRole 枚举中的 ROLE GBUFFER 取值。 */
  public static readonly RP_ROLE_GBUFFER: number = Raw.RP_ROLE_GBUFFER
  /** RenderCommandRole 枚举中的 ROLE SCENE DEPTH HISTORY 取值。 */
  public static readonly RP_ROLE_SCENE_DEPTH_HISTORY: number = Raw.RP_ROLE_SCENE_DEPTH_HISTORY
  /** RenderCommandRole 枚举中的 ROLE WATERLINE 取值。 */
  public static readonly RP_ROLE_WATERLINE: number = Raw.RP_ROLE_WATERLINE
  /** RenderCommandRole 枚举中的 ROLE REFLECTION HISTORY 取值。 */
  public static readonly RP_ROLE_REFLECTION_HISTORY: number = Raw.RP_ROLE_REFLECTION_HISTORY
}

/** 用于指定 temporal shadow contract 的引擎常量。 */
export class TemporalShadowContract {
  private constructor() {}
  /** TemporalShadowContract 枚举中的 SHADOW CONTRACT NONE 取值。 */
  public static readonly TEMPORAL_SHADOW_CONTRACT_NONE: number = Raw.TEMPORAL_SHADOW_CONTRACT_NONE
  /** TemporalShadowContract 枚举中的 SHADOW CONTRACT DEFERRED V1 取值。 */
  public static readonly TEMPORAL_SHADOW_CONTRACT_DEFERRED_V1: number =
    Raw.TEMPORAL_SHADOW_CONTRACT_DEFERRED_V1
}

/** 用于指定 render path input type 的引擎常量。 */
export class RenderPathInputType {
  private constructor() {}
  /** RenderPathInputType 枚举中的 INPUT TEXTURE 取值。 */
  public static readonly RP_INPUT_TEXTURE: number = Raw.RP_INPUT_TEXTURE
  /** RenderPathInputType 枚举中的 INPUT TEXTURE2D 取值。 */
  public static readonly RP_INPUT_TEXTURE2D: number = Raw.RP_INPUT_TEXTURE2D
  /** RenderPathInputType 枚举中的 INPUT TEXTURE3D 取值。 */
  public static readonly RP_INPUT_TEXTURE3D: number = Raw.RP_INPUT_TEXTURE3D
  /** RenderPathInputType 枚举中的 INPUT TEXTURECUBE 取值。 */
  public static readonly RP_INPUT_TEXTURECUBE: number = Raw.RP_INPUT_TEXTURECUBE
  /** RenderPathInputType 枚举中的 INPUT TEXTURE2DARRAY 取值。 */
  public static readonly RP_INPUT_TEXTURE2DARRAY: number = Raw.RP_INPUT_TEXTURE2DARRAY
}

/** 用于指定 render target size mode 的引擎常量。 */
export class RenderTargetSizeMode {
  private constructor() {}
  /** RenderTargetSizeMode 枚举中的 ABSOLUTE 取值。 */
  public static readonly SIZE_ABSOLUTE: number = Raw.SIZE_ABSOLUTE
  /** RenderTargetSizeMode 枚举中的 VIEWPORTDIVISOR 取值。 */
  public static readonly SIZE_VIEWPORTDIVISOR: number = Raw.SIZE_VIEWPORTDIVISOR
  /** RenderTargetSizeMode 枚举中的 VIEWPORTMULTIPLIER 取值。 */
  public static readonly SIZE_VIEWPORTMULTIPLIER: number = Raw.SIZE_VIEWPORTMULTIPLIER
}

/** 用于指定 trail type 的引擎常量。 */
export class TrailType {
  private constructor() {}
  /** TrailType 枚举中的 FACE CAMERA 取值。 */
  public static readonly TT_FACE_CAMERA: number = Raw.TT_FACE_CAMERA
  /** TrailType 枚举中的 BONE 取值。 */
  public static readonly TT_BONE: number = Raw.TT_BONE
}

/** 用于指定 collision event mode 的引擎常量。 */
export class CollisionEventMode {
  private constructor() {}
  /** CollisionEventMode 枚举中的 NEVER 取值。 */
  public static readonly COLLISION_NEVER: number = Raw.COLLISION_NEVER
  /** CollisionEventMode 枚举中的 ACTIVE 取值。 */
  public static readonly COLLISION_ACTIVE: number = Raw.COLLISION_ACTIVE
  /** CollisionEventMode 枚举中的 ALWAYS 取值。 */
  public static readonly COLLISION_ALWAYS: number = Raw.COLLISION_ALWAYS
}

/** 用于指定 body type2D 的引擎常量。 */
export class BodyType2D {
  private constructor() {}
  /** BodyType2D 枚举中的 STATIC 取值。 */
  public static readonly BT_STATIC: number = Raw.BT_STATIC
  /** BodyType2D 枚举中的 KINEMATIC 取值。 */
  public static readonly BT_KINEMATIC: number = Raw.BT_KINEMATIC
  /** BodyType2D 枚举中的 DYNAMIC 取值。 */
  public static readonly BT_DYNAMIC: number = Raw.BT_DYNAMIC
}

/** 用于指定 load mode 的引擎常量。 */
export class LoadMode {
  private constructor() {}
  /** LoadMode 枚举中的 RESOURCES ONLY 取值。 */
  public static readonly LOAD_RESOURCES_ONLY: number = Raw.LOAD_RESOURCES_ONLY
  /** LoadMode 枚举中的 SCENE 取值。 */
  public static readonly LOAD_SCENE: number = Raw.LOAD_SCENE
  /** LoadMode 枚举中的 SCENE AND RESOURCES 取值。 */
  public static readonly LOAD_SCENE_AND_RESOURCES: number = Raw.LOAD_SCENE_AND_RESOURCES
}

/** 本地节点和网络复制节点的编号范围。 */
export class SceneId {
  private constructor() {}
  /** First replicated id constant for Scene. */
  public static readonly FIRST_REPLICATED_ID: number = Raw.FIRST_REPLICATED_ID
  /** Last replicated id constant for Scene. */
  public static readonly LAST_REPLICATED_ID: number = Raw.LAST_REPLICATED_ID
  /** First local id constant for Scene. */
  public static readonly FIRST_LOCAL_ID: number = Raw.FIRST_LOCAL_ID
  /** Last local id constant for Scene. */
  public static readonly LAST_LOCAL_ID: number = Raw.LAST_LOCAL_ID
}

/** 用于指定 sky atmosphere transform mode 的引擎常量。 */
export class SkyAtmosphereTransformMode {
  private constructor() {}
  /** SkyAtmosphereTransformMode 枚举中的 TOP AT WORLD ORIGIN 取值。 */
  public static readonly ATMOSPHERE_TOP_AT_WORLD_ORIGIN: number = Raw.ATMOSPHERE_TOP_AT_WORLD_ORIGIN
  /** SkyAtmosphereTransformMode 枚举中的 TOP AT COMPONENT 取值。 */
  public static readonly ATMOSPHERE_TOP_AT_COMPONENT: number = Raw.ATMOSPHERE_TOP_AT_COMPONENT
  /** SkyAtmosphereTransformMode 枚举中的 CENTER AT COMPONENT 取值。 */
  public static readonly ATMOSPHERE_CENTER_AT_COMPONENT: number = Raw.ATMOSPHERE_CENTER_AT_COMPONENT
}

/** 用于指定 sky capture update mode 的引擎常量。 */
export class SkyCaptureUpdateMode {
  private constructor() {}
  /** SkyCaptureUpdateMode 枚举中的 CAPTURE MANUAL 取值。 */
  public static readonly SKY_CAPTURE_MANUAL: number = Raw.SKY_CAPTURE_MANUAL
  /** SkyCaptureUpdateMode 枚举中的 CAPTURE ON CHANGE 取值。 */
  public static readonly SKY_CAPTURE_ON_CHANGE: number = Raw.SKY_CAPTURE_ON_CHANGE
  /** SkyCaptureUpdateMode 枚举中的 CAPTURE CONTINUOUS 取值。 */
  public static readonly SKY_CAPTURE_CONTINUOUS: number = Raw.SKY_CAPTURE_CONTINUOUS
}

/** 用于指定 sky capture source 的引擎常量。 */
export class SkyCaptureSource {
  private constructor() {}
  /** SkyCaptureSource 枚举中的 CAPTURE SKYBOX 取值。 */
  public static readonly SKY_CAPTURE_SKYBOX: number = Raw.SKY_CAPTURE_SKYBOX
  /** SkyCaptureSource 枚举中的 CAPTURE ATMOSPHERE 取值。 */
  public static readonly SKY_CAPTURE_ATMOSPHERE: number = Raw.SKY_CAPTURE_ATMOSPHERE
}

/** 用于指定 sound distance model 的引擎常量。 */
export class SoundDistanceModel {
  private constructor() {}
  /** SoundDistanceModel 枚举中的 LINEAR 取值。 */
  public static readonly DISTANCE_LINEAR: number = Raw.DISTANCE_LINEAR
  /** SoundDistanceModel 枚举中的 INVERSE 取值。 */
  public static readonly DISTANCE_INVERSE: number = Raw.DISTANCE_INVERSE
  /** SoundDistanceModel 枚举中的 EXPONENTIAL 取值。 */
  public static readonly DISTANCE_EXPONENTIAL: number = Raw.DISTANCE_EXPONENTIAL
}

/** 用于指定 sound panning model 的引擎常量。 */
export class SoundPanningModel {
  private constructor() {}
  /** SoundPanningModel 枚举中的 LINEAR 取值。 */
  public static readonly PANNING_LINEAR: number = Raw.PANNING_LINEAR
  /** SoundPanningModel 枚举中的 EQUAL POWER 取值。 */
  public static readonly PANNING_EQUAL_POWER: number = Raw.PANNING_EQUAL_POWER
}

/** 用于指定 interpolation mode 的引擎常量。 */
export class InterpolationMode {
  private constructor() {}
  /** InterpolationMode 枚举中的 CURVE 取值。 */
  public static readonly BEZIER_CURVE: number = Raw.BEZIER_CURVE
  /** InterpolationMode 枚举中的 ROM CURVE 取值。 */
  public static readonly CATMULL_ROM_CURVE: number = Raw.CATMULL_ROM_CURVE
  /** InterpolationMode 枚举中的 CURVE 取值。 */
  public static readonly LINEAR_CURVE: number = Raw.LINEAR_CURVE
  /** InterpolationMode 枚举中的 ROM FULL CURVE 取值。 */
  public static readonly CATMULL_ROM_FULL_CURVE: number = Raw.CATMULL_ROM_FULL_CURVE
}

/** 用于指定 pass lighting mode 的引擎常量。 */
export class PassLightingMode {
  private constructor() {}
  /** PassLightingMode 枚举中的 UNLIT 取值。 */
  public static readonly LIGHTING_UNLIT: number = Raw.LIGHTING_UNLIT
  /** PassLightingMode 枚举中的 PERVERTEX 取值。 */
  public static readonly LIGHTING_PERVERTEX: number = Raw.LIGHTING_PERVERTEX
  /** PassLightingMode 枚举中的 PERPIXEL 取值。 */
  public static readonly LIGHTING_PERPIXEL: number = Raw.LIGHTING_PERPIXEL
}

/** 用于指定 text effect 的引擎常量。 */
export class TextEffect {
  private constructor() {}
  /** TextEffect 枚举中的 NONE 取值。 */
  public static readonly TE_NONE: number = Raw.TE_NONE
  /** TextEffect 枚举中的 SHADOW 取值。 */
  public static readonly TE_SHADOW: number = Raw.TE_SHADOW
  /** TextEffect 枚举中的 STROKE 取值。 */
  public static readonly TE_STROKE: number = Raw.TE_STROKE
}

/** 用于指定 orientation2D 的引擎常量。 */
export class Orientation2D {
  private constructor() {}
  /** Orientation2D 枚举中的 ORTHOGONAL 取值。 */
  public static readonly O_ORTHOGONAL: number = Raw.O_ORTHOGONAL
  /** Orientation2D 枚举中的 ISOMETRIC 取值。 */
  public static readonly O_ISOMETRIC: number = Raw.O_ISOMETRIC
  /** Orientation2D 枚举中的 STAGGERED 取值。 */
  public static readonly O_STAGGERED: number = Raw.O_STAGGERED
  /** Orientation2D 枚举中的 HEXAGONAL 取值。 */
  public static readonly O_HEXAGONAL: number = Raw.O_HEXAGONAL
}

/** 用于指定 tile map layer type2D 的引擎常量。 */
export class TileMapLayerType2D {
  private constructor() {}
  /** TileMapLayerType2D 枚举中的 TILE LAYER 取值。 */
  public static readonly LT_TILE_LAYER: number = Raw.LT_TILE_LAYER
  /** TileMapLayerType2D 枚举中的 OBJECT GROUP 取值。 */
  public static readonly LT_OBJECT_GROUP: number = Raw.LT_OBJECT_GROUP
  /** TileMapLayerType2D 枚举中的 IMAGE LAYER 取值。 */
  public static readonly LT_IMAGE_LAYER: number = Raw.LT_IMAGE_LAYER
  /** TileMapLayerType2D 枚举中的 INVALID 取值。 */
  public static readonly LT_INVALID: number = Raw.LT_INVALID
}

/** 用于指定 tile map object type2D 的引擎常量。 */
export class TileMapObjectType2D {
  private constructor() {}
  /** TileMapObjectType2D 枚举中的 RECTANGLE 取值。 */
  public static readonly OT_RECTANGLE: number = Raw.OT_RECTANGLE
  /** TileMapObjectType2D 枚举中的 ELLIPSE 取值。 */
  public static readonly OT_ELLIPSE: number = Raw.OT_ELLIPSE
  /** TileMapObjectType2D 枚举中的 POLYGON 取值。 */
  public static readonly OT_POLYGON: number = Raw.OT_POLYGON
  /** TileMapObjectType2D 枚举中的 POLYLINE 取值。 */
  public static readonly OT_POLYLINE: number = Raw.OT_POLYLINE
  /** TileMapObjectType2D 枚举中的 TILE 取值。 */
  public static readonly OT_TILE: number = Raw.OT_TILE
  /** TileMapObjectType2D 枚举中的 INVALID 取值。 */
  public static readonly OT_INVALID: number = Raw.OT_INVALID
}

/** 用于指定 tile flip 的引擎常量。 */
export class TileFlip {
  private constructor() {}
  /** Flip horizontal constant for TileMapDefs2D. */
  public static readonly FLIP_HORIZONTAL: number = Raw.FLIP_HORIZONTAL
  /** Flip vertical constant for TileMapDefs2D. */
  public static readonly FLIP_VERTICAL: number = Raw.FLIP_VERTICAL
  /** Flip diagonal constant for TileMapDefs2D. */
  public static readonly FLIP_DIAGONAL: number = Raw.FLIP_DIAGONAL
  /** Flip reserved constant for TileMapDefs2D. */
  public static readonly FLIP_RESERVED: number = Raw.FLIP_RESERVED
  /** Flip all constant for TileMapDefs2D. */
  public static readonly FLIP_ALL: number = Raw.FLIP_ALL
}

/** 用于指定 transport protocol 的引擎常量。 */
export class TransportProtocol {
  private constructor() {}
  /** TransportProtocol 枚举中的 SLIKENET 取值。 */
  public static readonly TRANSPORT_SLIKENET: number = Raw.TRANSPORT_SLIKENET
  /** TransportProtocol 枚举中的 WEBSOCKET 取值。 */
  public static readonly TRANSPORT_WEBSOCKET: number = Raw.TRANSPORT_WEBSOCKET
  /** TransportProtocol 枚举中的 KCP 取值。 */
  public static readonly TRANSPORT_KCP: number = Raw.TRANSPORT_KCP
}

/** 用于指定 font hint level 的引擎常量。 */
export class FontHintLevel {
  private constructor() {}
  /** FontHintLevel 枚举中的 HINT LEVEL NONE 取值。 */
  public static readonly FONT_HINT_LEVEL_NONE: number = Raw.FONT_HINT_LEVEL_NONE
  /** FontHintLevel 枚举中的 HINT LEVEL LIGHT 取值。 */
  public static readonly FONT_HINT_LEVEL_LIGHT: number = Raw.FONT_HINT_LEVEL_LIGHT
  /** FontHintLevel 枚举中的 HINT LEVEL NORMAL 取值。 */
  public static readonly FONT_HINT_LEVEL_NORMAL: number = Raw.FONT_HINT_LEVEL_NORMAL
}

/** 用于指定 horizontal alignment 的引擎常量。 */
export class HorizontalAlignment {
  private constructor() {}
  /** HorizontalAlignment 枚举中的 LEFT 取值。 */
  public static readonly HA_LEFT: number = Raw.HA_LEFT
  /** HorizontalAlignment 枚举中的 CENTER 取值。 */
  public static readonly HA_CENTER: number = Raw.HA_CENTER
  /** HorizontalAlignment 枚举中的 RIGHT 取值。 */
  public static readonly HA_RIGHT: number = Raw.HA_RIGHT
  /** HorizontalAlignment 枚举中的 CUSTOM 取值。 */
  public static readonly HA_CUSTOM: number = Raw.HA_CUSTOM
}

/** 用于指定 vertical alignment 的引擎常量。 */
export class VerticalAlignment {
  private constructor() {}
  /** VerticalAlignment 枚举中的 TOP 取值。 */
  public static readonly VA_TOP: number = Raw.VA_TOP
  /** VerticalAlignment 枚举中的 CENTER 取值。 */
  public static readonly VA_CENTER: number = Raw.VA_CENTER
  /** VerticalAlignment 枚举中的 BOTTOM 取值。 */
  public static readonly VA_BOTTOM: number = Raw.VA_BOTTOM
  /** VerticalAlignment 枚举中的 CUSTOM 取值。 */
  public static readonly VA_CUSTOM: number = Raw.VA_CUSTOM
}

/** 用于指定 corner 的引擎常量。 */
export class Corner {
  private constructor() {}
  /** Corner 枚举中的 TOPLEFT 取值。 */
  public static readonly C_TOPLEFT: number = Raw.C_TOPLEFT
  /** Corner 枚举中的 TOPRIGHT 取值。 */
  public static readonly C_TOPRIGHT: number = Raw.C_TOPRIGHT
  /** Corner 枚举中的 BOTTOMLEFT 取值。 */
  public static readonly C_BOTTOMLEFT: number = Raw.C_BOTTOMLEFT
  /** Corner 枚举中的 BOTTOMRIGHT 取值。 */
  public static readonly C_BOTTOMRIGHT: number = Raw.C_BOTTOMRIGHT
  /** Maximum uielement corners. */
  public static readonly MAX_UIELEMENT_CORNERS: number = Raw.MAX_UIELEMENT_CORNERS
}

/** 用于指定 UI orientation 的引擎常量。 */
export class UIOrientation {
  private constructor() {}
  /** Orientation 枚举中的 HORIZONTAL 取值。 */
  public static readonly O_HORIZONTAL: number = Raw.O_HORIZONTAL
  /** Orientation 枚举中的 VERTICAL 取值。 */
  public static readonly O_VERTICAL: number = Raw.O_VERTICAL
}

/** 用于指定 focus mode 的引擎常量。 */
export class FocusMode {
  private constructor() {}
  /** FocusMode 枚举中的 NOTFOCUSABLE 取值。 */
  public static readonly FM_NOTFOCUSABLE: number = Raw.FM_NOTFOCUSABLE
  /** FocusMode 枚举中的 RESETFOCUS 取值。 */
  public static readonly FM_RESETFOCUS: number = Raw.FM_RESETFOCUS
  /** FocusMode 枚举中的 FOCUSABLE 取值。 */
  public static readonly FM_FOCUSABLE: number = Raw.FM_FOCUSABLE
  /** FocusMode 枚举中的 FOCUSABLE DEFOCUSABLE 取值。 */
  public static readonly FM_FOCUSABLE_DEFOCUSABLE: number = Raw.FM_FOCUSABLE_DEFOCUSABLE
}

/** 用于指定 layout mode 的引擎常量。 */
export class LayoutMode {
  private constructor() {}
  /** LayoutMode 枚举中的 FREE 取值。 */
  public static readonly LM_FREE: number = Raw.LM_FREE
  /** LayoutMode 枚举中的 HORIZONTAL 取值。 */
  public static readonly LM_HORIZONTAL: number = Raw.LM_HORIZONTAL
  /** LayoutMode 枚举中的 VERTICAL 取值。 */
  public static readonly LM_VERTICAL: number = Raw.LM_VERTICAL
}

/** 用于指定 traversal mode 的引擎常量。 */
export class TraversalMode {
  private constructor() {}
  /** TraversalMode 枚举中的 BREADTH FIRST 取值。 */
  public static readonly TM_BREADTH_FIRST: number = Raw.TM_BREADTH_FIRST
  /** TraversalMode 枚举中的 DEPTH FIRST 取值。 */
  public static readonly TM_DEPTH_FIRST: number = Raw.TM_DEPTH_FIRST
}

/** 用于指定 drag drop mode 的引擎常量。 */
export class DragDropMode {
  private constructor() {}
  /** Dd disabled constant for UIElement. */
  public static readonly DD_DISABLED: number = Raw.DD_DISABLED
  /** Dd source constant for UIElement. */
  public static readonly DD_SOURCE: number = Raw.DD_SOURCE
  /** Dd target constant for UIElement. */
  public static readonly DD_TARGET: number = Raw.DD_TARGET
  /** Dd source and target constant for UIElement. */
  public static readonly DD_SOURCE_AND_TARGET: number = Raw.DD_SOURCE_AND_TARGET
}

/** 用于指定 interp method 的引擎常量。 */
export class InterpMethod {
  private constructor() {}
  /** InterpMethod 枚举中的 NONE 取值。 */
  public static readonly IM_NONE: number = Raw.IM_NONE
  /** InterpMethod 枚举中的 LINEAR 取值。 */
  public static readonly IM_LINEAR: number = Raw.IM_LINEAR
  /** InterpMethod 枚举中的 SPLINE 取值。 */
  public static readonly IM_SPLINE: number = Raw.IM_SPLINE
}

/** Variant 支持的引擎数据类型标识。 */
export class VariantType {
  private constructor() {}
  /** Variant 的 NONE 类型标识。 */
  public static readonly VAR_NONE: number = Raw.VAR_NONE
  /** Variant 的 INT 类型标识。 */
  public static readonly VAR_INT: number = Raw.VAR_INT
  /** Variant 的 BOOL 类型标识。 */
  public static readonly VAR_BOOL: number = Raw.VAR_BOOL
  /** Variant 的 FLOAT 类型标识。 */
  public static readonly VAR_FLOAT: number = Raw.VAR_FLOAT
  /** Variant 的 VECTOR2 类型标识。 */
  public static readonly VAR_VECTOR2: number = Raw.VAR_VECTOR2
  /** Variant 的 VECTOR3 类型标识。 */
  public static readonly VAR_VECTOR3: number = Raw.VAR_VECTOR3
  /** Variant 的 VECTOR4 类型标识。 */
  public static readonly VAR_VECTOR4: number = Raw.VAR_VECTOR4
  /** Variant 的 QUATERNION 类型标识。 */
  public static readonly VAR_QUATERNION: number = Raw.VAR_QUATERNION
  /** Variant 的 COLOR 类型标识。 */
  public static readonly VAR_COLOR: number = Raw.VAR_COLOR
  /** Variant 的 STRING 类型标识。 */
  public static readonly VAR_STRING: number = Raw.VAR_STRING
  /** Variant 的 BUFFER 类型标识。 */
  public static readonly VAR_BUFFER: number = Raw.VAR_BUFFER
  /** Variant 的 VOIDPTR 类型标识。 */
  public static readonly VAR_VOIDPTR: number = Raw.VAR_VOIDPTR
  /** Variant 的 RESOURCEREF 类型标识。 */
  public static readonly VAR_RESOURCEREF: number = Raw.VAR_RESOURCEREF
  /** Variant 的 RESOURCEREFLIST 类型标识。 */
  public static readonly VAR_RESOURCEREFLIST: number = Raw.VAR_RESOURCEREFLIST
  /** Variant 的 VARIANTVECTOR 类型标识。 */
  public static readonly VAR_VARIANTVECTOR: number = Raw.VAR_VARIANTVECTOR
  /** Variant 的 VARIANTMAP 类型标识。 */
  public static readonly VAR_VARIANTMAP: number = Raw.VAR_VARIANTMAP
  /** Variant 的 INTRECT 类型标识。 */
  public static readonly VAR_INTRECT: number = Raw.VAR_INTRECT
  /** Variant 的 INTVECTOR2 类型标识。 */
  public static readonly VAR_INTVECTOR2: number = Raw.VAR_INTVECTOR2
  /** Variant 的 PTR 类型标识。 */
  public static readonly VAR_PTR: number = Raw.VAR_PTR
  /** Variant 的 MATRIX3 类型标识。 */
  public static readonly VAR_MATRIX3: number = Raw.VAR_MATRIX3
  /** Variant 的 MATRIX3X4 类型标识。 */
  public static readonly VAR_MATRIX3X4: number = Raw.VAR_MATRIX3X4
  /** Variant 的 MATRIX4 类型标识。 */
  public static readonly VAR_MATRIX4: number = Raw.VAR_MATRIX4
  /** Variant 的 DOUBLE 类型标识。 */
  public static readonly VAR_DOUBLE: number = Raw.VAR_DOUBLE
  /** Variant 的 STRINGVECTOR 类型标识。 */
  public static readonly VAR_STRINGVECTOR: number = Raw.VAR_STRINGVECTOR
  /** Variant 的 RECT 类型标识。 */
  public static readonly VAR_RECT: number = Raw.VAR_RECT
  /** Variant 的 INTVECTOR3 类型标识。 */
  public static readonly VAR_INTVECTOR3: number = Raw.VAR_INTVECTOR3
  /** Variant 的 INT64 类型标识。 */
  public static readonly VAR_INT64: number = Raw.VAR_INT64
  /** Variant 的 CUSTOM HEAP 类型标识。 */
  public static readonly VAR_CUSTOM_HEAP: number = Raw.VAR_CUSTOM_HEAP
  /** Variant 的 CUSTOM STACK 类型标识。 */
  public static readonly VAR_CUSTOM_STACK: number = Raw.VAR_CUSTOM_STACK
  /** Variant 的 STRINGVARIANTMAP 类型标识。 */
  public static readonly VAR_STRINGVARIANTMAP: number = Raw.VAR_STRINGVARIANTMAP
  /** Maximum var types. */
  public static readonly MAX_VAR_TYPES: number = Raw.MAX_VAR_TYPES
}

/** 用于指定 video state 的引擎常量。 */
export class VideoState {
  private constructor() {}
  /** VideoState 枚举中的 STOPPED 取值。 */
  public static readonly VIDEO_STOPPED: number = Raw.VIDEO_STOPPED
  /** VideoState 枚举中的 PLAYING 取值。 */
  public static readonly VIDEO_PLAYING: number = Raw.VIDEO_PLAYING
  /** VideoState 枚举中的 PAUSED 取值。 */
  public static readonly VIDEO_PAUSED: number = Raw.VIDEO_PAUSED
  /** VideoState 枚举中的 ENDED 取值。 */
  public static readonly VIDEO_ENDED: number = Raw.VIDEO_ENDED
}

/** 用于指定 video load result 的引擎常量。 */
export class VideoLoadResult {
  private constructor() {}
  /** Loading succeeded */
  public static readonly VIDEO_LOAD_SUCCESS: number = Raw.VIDEO_LOAD_SUCCESS
  /** Failed to create decoder (platform not supported) */
  public static readonly VIDEO_LOAD_ERROR_NO_DECODER: number = Raw.VIDEO_LOAD_ERROR_NO_DECODER
  /** Source path could not be resolved */
  public static readonly VIDEO_LOAD_ERROR_SOURCE_NOT_FOUND: number =
    Raw.VIDEO_LOAD_ERROR_SOURCE_NOT_FOUND
  /** Decoder Open() failed (unsupported codec, corrupt file, etc.) */
  public static readonly VIDEO_LOAD_ERROR_OPEN_FAILED: number = Raw.VIDEO_LOAD_ERROR_OPEN_FAILED
  /** Texture initialization failed */
  public static readonly VIDEO_LOAD_ERROR_TEXTURE_FAILED: number =
    Raw.VIDEO_LOAD_ERROR_TEXTURE_FAILED
  /** Loading was cancelled */
  public static readonly VIDEO_LOAD_ERROR_CANCELLED: number = Raw.VIDEO_LOAD_ERROR_CANCELLED
}

/** 用于指定 volumetric cloud sky lighting mode 的引擎常量。 */
export class VolumetricCloudSkyLightingMode {
  private constructor() {}
  /** VolumetricCloudSkyLightingMode 枚举中的 SKY ZONE CAPTURED 取值。 */
  public static readonly CLOUD_SKY_ZONE_CAPTURED: number = Raw.CLOUD_SKY_ZONE_CAPTURED
  /** VolumetricCloudSkyLightingMode 枚举中的 SKY DIRECTIONAL ONLY 取值。 */
  public static readonly CLOUD_SKY_DIRECTIONAL_ONLY: number = Raw.CLOUD_SKY_DIRECTIONAL_ONLY
  /** VolumetricCloudSkyLightingMode 枚举中的 SKY AUTO 取值。 */
  public static readonly CLOUD_SKY_AUTO: number = Raw.CLOUD_SKY_AUTO
}

/** 用于指定 voxel character ground state 的引擎常量。 */
export class VoxelCharacterGroundState {
  private constructor() {}
  /** Supported by a walkable surface. */
  public static readonly VOXEL_CHARACTER_ON_GROUND: number = Raw.VOXEL_CHARACTER_ON_GROUND
  /** Touching support that exceeds the configured maximum slope. */
  public static readonly VOXEL_CHARACTER_ON_STEEP_GROUND: number =
    Raw.VOXEL_CHARACTER_ON_STEEP_GROUND
  /** Touching geometry without stable supporting contact. */
  public static readonly VOXEL_CHARACTER_NOT_SUPPORTED: number = Raw.VOXEL_CHARACTER_NOT_SUPPORTED
  /** No supporting contact. */
  public static readonly VOXEL_CHARACTER_IN_AIR: number = Raw.VOXEL_CHARACTER_IN_AIR
}

/** 用于指定 voxel constraint type 的引擎常量。 */
export class VoxelConstraintType {
  private constructor() {}
  /** One rotational degree of freedom around the local constraint axis. */
  public static readonly VOXEL_CONSTRAINT_HINGE: number = Raw.VOXEL_CONSTRAINT_HINGE
  /** Lock all relative translation and rotation. */
  public static readonly VOXEL_CONSTRAINT_FIXED: number = Raw.VOXEL_CONSTRAINT_FIXED
  /** One translational degree of freedom along the local constraint axis. */
  public static readonly VOXEL_CONSTRAINT_SLIDER: number = Raw.VOXEL_CONSTRAINT_SLIDER
  /** Three-degree-of-freedom point joint for hitches and shackles. */
  public static readonly VOXEL_CONSTRAINT_BALL: number = Raw.VOXEL_CONSTRAINT_BALL
}

/** 用于指定 voxel shadow volume query 的引擎常量。 */
export class VoxelShadowVolumeQuery {
  private constructor() {}
  /** Trace the complete voxel occupancy hierarchy for every shadow ray. */
  public static readonly VOXEL_SHADOW_QUERY_ACCURATE: number = Raw.VOXEL_SHADOW_QUERY_ACCURATE
  /** Trace the sparse hierarchy used by the default lighting path. */
  public static readonly VOXEL_SHADOW_QUERY_SPARSE: number = Raw.VOXEL_SHADOW_QUERY_SPARSE
  /** Use the cheapest banded ambient shadow approximation. */
  public static readonly VOXEL_SHADOW_QUERY_SUPER_SPARSE: number =
    Raw.VOXEL_SHADOW_QUERY_SUPER_SPARSE
}

/** 用于指定 voxel palette mode 的引擎常量。 */
export class VoxelPaletteMode {
  private constructor() {}
  /** Voxel palette replicated constant for VoxelPhysicsWorld. */
  public static readonly VOXEL_PALETTE_REPLICATED: number = Raw.VOXEL_PALETTE_REPLICATED
  /** Voxel palette local constant for VoxelPhysicsWorld. */
  public static readonly VOXEL_PALETTE_LOCAL: number = Raw.VOXEL_PALETTE_LOCAL
}

/** 用于指定 voxel collision shape type 的引擎常量。 */
export class VoxelCollisionShapeType {
  private constructor() {}
  /** Derive collision directly from voxel occupancy. */
  public static readonly VOXEL_COLLISION_SHAPE_AUTO: number = Raw.VOXEL_COLLISION_SHAPE_AUTO
  /** Use an authored analytic box. */
  public static readonly VOXEL_COLLISION_SHAPE_BOX: number = Raw.VOXEL_COLLISION_SHAPE_BOX
  /** Use an authored analytic sphere. */
  public static readonly VOXEL_COLLISION_SHAPE_SPHERE: number = Raw.VOXEL_COLLISION_SHAPE_SPHERE
  /** Use an authored analytic capsule. */
  public static readonly VOXEL_COLLISION_SHAPE_CAPSULE: number = Raw.VOXEL_COLLISION_SHAPE_CAPSULE
  /** Use an authored analytic cylinder. */
  public static readonly VOXEL_COLLISION_SHAPE_CYLINDER: number = Raw.VOXEL_COLLISION_SHAPE_CYLINDER
}

/** 用于指定 voxel client mode 的引擎常量。 */
export class VoxelClientMode {
  private constructor() {}
  /** Voxel client presentation only constant for VoxelVolume. */
  public static readonly VOXEL_CLIENT_PRESENTATION_ONLY: number = Raw.VOXEL_CLIENT_PRESENTATION_ONLY
  /** Voxel client simulated constant for VoxelVolume. */
  public static readonly VOXEL_CLIENT_SIMULATED: number = Raw.VOXEL_CLIENT_SIMULATED
  /** Voxel client collision proxy constant for VoxelVolume. */
  public static readonly VOXEL_CLIENT_COLLISION_PROXY: number = Raw.VOXEL_CLIENT_COLLISION_PROXY
}

/** 用于指定 water surface status 的引擎常量。 */
export class WaterSurfaceStatus {
  private constructor() {}
  /** WaterSurfaceStatus 枚举中的 SURFACE NO DOMAIN 取值。 */
  public static readonly WATER_SURFACE_NO_DOMAIN: number = Raw.WATER_SURFACE_NO_DOMAIN
  /** WaterSurfaceStatus 枚举中的 SURFACE UNSUPPORTED 取值。 */
  public static readonly WATER_SURFACE_UNSUPPORTED: number = Raw.WATER_SURFACE_UNSUPPORTED
  /** WaterSurfaceStatus 枚举中的 SURFACE INVALID 取值。 */
  public static readonly WATER_SURFACE_INVALID: number = Raw.WATER_SURFACE_INVALID
  /** WaterSurfaceStatus 枚举中的 SURFACE VALID 取值。 */
  public static readonly WATER_SURFACE_VALID: number = Raw.WATER_SURFACE_VALID
}

/** 用于指定 water query status 的引擎常量。 */
export class WaterQueryStatus {
  private constructor() {}
  /** WaterQueryStatus 枚举中的 NO DOMAIN 取值。 */
  public static readonly WATER_NO_DOMAIN: number = Raw.WATER_NO_DOMAIN
  /** WaterQueryStatus 枚举中的 QUERY UNKNOWN 取值。 */
  public static readonly WATER_QUERY_UNKNOWN: number = Raw.WATER_QUERY_UNKNOWN
  /** WaterQueryStatus 枚举中的 ABOVE 取值。 */
  public static readonly WATER_ABOVE: number = Raw.WATER_ABOVE
  /** WaterQueryStatus 枚举中的 UNDERWATER 取值。 */
  public static readonly WATER_UNDERWATER: number = Raw.WATER_UNDERWATER
}

/** 用于指定 window drag mode 的引擎常量。 */
export class WindowDragMode {
  private constructor() {}
  /** WindowDragMode 枚举中的 NONE 取值。 */
  public static readonly DRAG_NONE: number = Raw.DRAG_NONE
  /** WindowDragMode 枚举中的 MOVE 取值。 */
  public static readonly DRAG_MOVE: number = Raw.DRAG_MOVE
  /** WindowDragMode 枚举中的 RESIZE TOPLEFT 取值。 */
  public static readonly DRAG_RESIZE_TOPLEFT: number = Raw.DRAG_RESIZE_TOPLEFT
  /** WindowDragMode 枚举中的 RESIZE TOP 取值。 */
  public static readonly DRAG_RESIZE_TOP: number = Raw.DRAG_RESIZE_TOP
  /** WindowDragMode 枚举中的 RESIZE TOPRIGHT 取值。 */
  public static readonly DRAG_RESIZE_TOPRIGHT: number = Raw.DRAG_RESIZE_TOPRIGHT
  /** WindowDragMode 枚举中的 RESIZE RIGHT 取值。 */
  public static readonly DRAG_RESIZE_RIGHT: number = Raw.DRAG_RESIZE_RIGHT
  /** WindowDragMode 枚举中的 RESIZE BOTTOMRIGHT 取值。 */
  public static readonly DRAG_RESIZE_BOTTOMRIGHT: number = Raw.DRAG_RESIZE_BOTTOMRIGHT
  /** WindowDragMode 枚举中的 RESIZE BOTTOM 取值。 */
  public static readonly DRAG_RESIZE_BOTTOM: number = Raw.DRAG_RESIZE_BOTTOM
  /** WindowDragMode 枚举中的 RESIZE BOTTOMLEFT 取值。 */
  public static readonly DRAG_RESIZE_BOTTOMLEFT: number = Raw.DRAG_RESIZE_BOTTOMLEFT
  /** WindowDragMode 枚举中的 RESIZE LEFT 取值。 */
  public static readonly DRAG_RESIZE_LEFT: number = Raw.DRAG_RESIZE_LEFT
}

/** 用于指定 YG align 的引擎常量。 */
export class YGAlign {
  private constructor() {}
  /** YGAlign 枚举中的 YGAlignAuto 取值。 */
  public static readonly YGAlignAuto: number = Raw.YGAlignAuto
  /** YGAlign 枚举中的 YGAlignFlexStart 取值。 */
  public static readonly YGAlignFlexStart: number = Raw.YGAlignFlexStart
  /** YGAlign 枚举中的 YGAlignCenter 取值。 */
  public static readonly YGAlignCenter: number = Raw.YGAlignCenter
  /** YGAlign 枚举中的 YGAlignFlexEnd 取值。 */
  public static readonly YGAlignFlexEnd: number = Raw.YGAlignFlexEnd
  /** YGAlign 枚举中的 YGAlignStretch 取值。 */
  public static readonly YGAlignStretch: number = Raw.YGAlignStretch
  /** YGAlign 枚举中的 YGAlignBaseline 取值。 */
  public static readonly YGAlignBaseline: number = Raw.YGAlignBaseline
  /** YGAlign 枚举中的 YGAlignSpaceBetween 取值。 */
  public static readonly YGAlignSpaceBetween: number = Raw.YGAlignSpaceBetween
  /** YGAlign 枚举中的 YGAlignSpaceAround 取值。 */
  public static readonly YGAlignSpaceAround: number = Raw.YGAlignSpaceAround
  /** YGAlign 枚举中的 YGAlignSpaceEvenly 取值。 */
  public static readonly YGAlignSpaceEvenly: number = Raw.YGAlignSpaceEvenly
}

/** 用于指定 YG box sizing 的引擎常量。 */
export class YGBoxSizing {
  private constructor() {}
  /** YGBoxSizing 枚举中的 YGBoxSizingBorderBox 取值。 */
  public static readonly YGBoxSizingBorderBox: number = Raw.YGBoxSizingBorderBox
  /** YGBoxSizing 枚举中的 YGBoxSizingContentBox 取值。 */
  public static readonly YGBoxSizingContentBox: number = Raw.YGBoxSizingContentBox
}

/** 用于指定 YG dimension 的引擎常量。 */
export class YGDimension {
  private constructor() {}
  /** YGDimension 枚举中的 YGDimensionWidth 取值。 */
  public static readonly YGDimensionWidth: number = Raw.YGDimensionWidth
  /** YGDimension 枚举中的 YGDimensionHeight 取值。 */
  public static readonly YGDimensionHeight: number = Raw.YGDimensionHeight
}

/** 用于指定 YG direction 的引擎常量。 */
export class YGDirection {
  private constructor() {}
  /** YGDirection 枚举中的 YGDirectionInherit 取值。 */
  public static readonly YGDirectionInherit: number = Raw.YGDirectionInherit
  /** YGDirection 枚举中的 YGDirectionLTR 取值。 */
  public static readonly YGDirectionLTR: number = Raw.YGDirectionLTR
  /** YGDirection 枚举中的 YGDirectionRTL 取值。 */
  public static readonly YGDirectionRTL: number = Raw.YGDirectionRTL
}

/** 用于指定 YG display 的引擎常量。 */
export class YGDisplay {
  private constructor() {}
  /** YGDisplay 枚举中的 YGDisplayFlex 取值。 */
  public static readonly YGDisplayFlex: number = Raw.YGDisplayFlex
  /** YGDisplay 枚举中的 YGDisplayNone 取值。 */
  public static readonly YGDisplayNone: number = Raw.YGDisplayNone
  /** YGDisplay 枚举中的 YGDisplayContents 取值。 */
  public static readonly YGDisplayContents: number = Raw.YGDisplayContents
}

/** 用于指定 YG edge 的引擎常量。 */
export class YGEdge {
  private constructor() {}
  /** YGEdge 枚举中的 YGEdgeLeft 取值。 */
  public static readonly YGEdgeLeft: number = Raw.YGEdgeLeft
  /** YGEdge 枚举中的 YGEdgeTop 取值。 */
  public static readonly YGEdgeTop: number = Raw.YGEdgeTop
  /** YGEdge 枚举中的 YGEdgeRight 取值。 */
  public static readonly YGEdgeRight: number = Raw.YGEdgeRight
  /** YGEdge 枚举中的 YGEdgeBottom 取值。 */
  public static readonly YGEdgeBottom: number = Raw.YGEdgeBottom
  /** YGEdge 枚举中的 YGEdgeStart 取值。 */
  public static readonly YGEdgeStart: number = Raw.YGEdgeStart
  /** YGEdge 枚举中的 YGEdgeEnd 取值。 */
  public static readonly YGEdgeEnd: number = Raw.YGEdgeEnd
  /** YGEdge 枚举中的 YGEdgeHorizontal 取值。 */
  public static readonly YGEdgeHorizontal: number = Raw.YGEdgeHorizontal
  /** YGEdge 枚举中的 YGEdgeVertical 取值。 */
  public static readonly YGEdgeVertical: number = Raw.YGEdgeVertical
  /** YGEdge 枚举中的 YGEdgeAll 取值。 */
  public static readonly YGEdgeAll: number = Raw.YGEdgeAll
}

/** 用于指定 YG flex direction 的引擎常量。 */
export class YGFlexDirection {
  private constructor() {}
  /** YGFlexDirection 枚举中的 YGFlexDirectionColumn 取值。 */
  public static readonly YGFlexDirectionColumn: number = Raw.YGFlexDirectionColumn
  /** YGFlexDirection 枚举中的 YGFlexDirectionColumnReverse 取值。 */
  public static readonly YGFlexDirectionColumnReverse: number = Raw.YGFlexDirectionColumnReverse
  /** YGFlexDirection 枚举中的 YGFlexDirectionRow 取值。 */
  public static readonly YGFlexDirectionRow: number = Raw.YGFlexDirectionRow
  /** YGFlexDirection 枚举中的 YGFlexDirectionRowReverse 取值。 */
  public static readonly YGFlexDirectionRowReverse: number = Raw.YGFlexDirectionRowReverse
}

/** 用于指定 YG gutter 的引擎常量。 */
export class YGGutter {
  private constructor() {}
  /** YGGutter 枚举中的 YGGutterColumn 取值。 */
  public static readonly YGGutterColumn: number = Raw.YGGutterColumn
  /** YGGutter 枚举中的 YGGutterRow 取值。 */
  public static readonly YGGutterRow: number = Raw.YGGutterRow
  /** YGGutter 枚举中的 YGGutterAll 取值。 */
  public static readonly YGGutterAll: number = Raw.YGGutterAll
}

/** 用于指定 YG justify 的引擎常量。 */
export class YGJustify {
  private constructor() {}
  /** YGJustify 枚举中的 YGJustifyFlexStart 取值。 */
  public static readonly YGJustifyFlexStart: number = Raw.YGJustifyFlexStart
  /** YGJustify 枚举中的 YGJustifyCenter 取值。 */
  public static readonly YGJustifyCenter: number = Raw.YGJustifyCenter
  /** YGJustify 枚举中的 YGJustifyFlexEnd 取值。 */
  public static readonly YGJustifyFlexEnd: number = Raw.YGJustifyFlexEnd
  /** YGJustify 枚举中的 YGJustifySpaceBetween 取值。 */
  public static readonly YGJustifySpaceBetween: number = Raw.YGJustifySpaceBetween
  /** YGJustify 枚举中的 YGJustifySpaceAround 取值。 */
  public static readonly YGJustifySpaceAround: number = Raw.YGJustifySpaceAround
  /** YGJustify 枚举中的 YGJustifySpaceEvenly 取值。 */
  public static readonly YGJustifySpaceEvenly: number = Raw.YGJustifySpaceEvenly
}

/** 用于指定 YG measure mode 的引擎常量。 */
export class YGMeasureMode {
  private constructor() {}
  /** YGMeasureMode 枚举中的 YGMeasureModeUndefined 取值。 */
  public static readonly YGMeasureModeUndefined: number = Raw.YGMeasureModeUndefined
  /** YGMeasureMode 枚举中的 YGMeasureModeExactly 取值。 */
  public static readonly YGMeasureModeExactly: number = Raw.YGMeasureModeExactly
  /** YGMeasureMode 枚举中的 YGMeasureModeAtMost 取值。 */
  public static readonly YGMeasureModeAtMost: number = Raw.YGMeasureModeAtMost
}

/** 用于指定 YG node type 的引擎常量。 */
export class YGNodeType {
  private constructor() {}
  /** YGNodeType 枚举中的 YGNodeTypeDefault 取值。 */
  public static readonly YGNodeTypeDefault: number = Raw.YGNodeTypeDefault
  /** YGNodeType 枚举中的 YGNodeTypeText 取值。 */
  public static readonly YGNodeTypeText: number = Raw.YGNodeTypeText
}

/** 用于指定 YG overflow 的引擎常量。 */
export class YGOverflow {
  private constructor() {}
  /** YGOverflow 枚举中的 YGOverflowVisible 取值。 */
  public static readonly YGOverflowVisible: number = Raw.YGOverflowVisible
  /** YGOverflow 枚举中的 YGOverflowHidden 取值。 */
  public static readonly YGOverflowHidden: number = Raw.YGOverflowHidden
  /** YGOverflow 枚举中的 YGOverflowScroll 取值。 */
  public static readonly YGOverflowScroll: number = Raw.YGOverflowScroll
}

/** 用于指定 YG position type 的引擎常量。 */
export class YGPositionType {
  private constructor() {}
  /** YGPositionType 枚举中的 YGPositionTypeStatic 取值。 */
  public static readonly YGPositionTypeStatic: number = Raw.YGPositionTypeStatic
  /** YGPositionType 枚举中的 YGPositionTypeRelative 取值。 */
  public static readonly YGPositionTypeRelative: number = Raw.YGPositionTypeRelative
  /** YGPositionType 枚举中的 YGPositionTypeAbsolute 取值。 */
  public static readonly YGPositionTypeAbsolute: number = Raw.YGPositionTypeAbsolute
}

/** 用于指定 YG unit 的引擎常量。 */
export class YGUnit {
  private constructor() {}
  /** YGUnit 枚举中的 YGUnitUndefined 取值。 */
  public static readonly YGUnitUndefined: number = Raw.YGUnitUndefined
  /** YGUnit 枚举中的 YGUnitPoint 取值。 */
  public static readonly YGUnitPoint: number = Raw.YGUnitPoint
  /** YGUnit 枚举中的 YGUnitPercent 取值。 */
  public static readonly YGUnitPercent: number = Raw.YGUnitPercent
  /** YGUnit 枚举中的 YGUnitAuto 取值。 */
  public static readonly YGUnitAuto: number = Raw.YGUnitAuto
  /** YGUnit 枚举中的 YGUnitMaxContent 取值。 */
  public static readonly YGUnitMaxContent: number = Raw.YGUnitMaxContent
  /** YGUnit 枚举中的 YGUnitFitContent 取值。 */
  public static readonly YGUnitFitContent: number = Raw.YGUnitFitContent
  /** YGUnit 枚举中的 YGUnitStretch 取值。 */
  public static readonly YGUnitStretch: number = Raw.YGUnitStretch
}

/** 用于指定 YG wrap 的引擎常量。 */
export class YGWrap {
  private constructor() {}
  /** YGWrap 枚举中的 YGWrapNoWrap 取值。 */
  public static readonly YGWrapNoWrap: number = Raw.YGWrapNoWrap
  /** YGWrap 枚举中的 YGWrapWrap 取值。 */
  public static readonly YGWrapWrap: number = Raw.YGWrapWrap
  /** YGWrap 枚举中的 YGWrapWrapReverse 取值。 */
  public static readonly YGWrapWrapReverse: number = Raw.YGWrapWrapReverse
}

/** 用于指定 ambient source 的引擎常量。 */
export class AmbientSource {
  private constructor() {}
  /** AmbientSource 枚举中的 PREBAKED 取值。 */
  public static readonly AMBIENT_PREBAKED: number = Raw.AMBIENT_PREBAKED
  /** AmbientSource 枚举中的 SKYBOX 取值。 */
  public static readonly AMBIENT_SKYBOX: number = Raw.AMBIENT_SKYBOX
  /** AmbientSource 枚举中的 COLOR 取值。 */
  public static readonly AMBIENT_COLOR: number = Raw.AMBIENT_COLOR
}

/** 用于指定 bloom mode 的引擎常量。 */
export class BloomMode {
  private constructor() {}
  /** BloomMode 枚举中的 MODE LEGACY 取值。 */
  public static readonly BLOOM_MODE_LEGACY: number = Raw.BLOOM_MODE_LEGACY
  /** BloomMode 枚举中的 MODE PLUS 取值。 */
  public static readonly BLOOM_MODE_PLUS: number = Raw.BLOOM_MODE_PLUS
  /** BloomMode 枚举中的 MODE UE 取值。 */
  public static readonly BLOOM_MODE_UE: number = Raw.BLOOM_MODE_UE
}

/** 用于指定 tonemap mode 的引擎常量。 */
export class TonemapMode {
  private constructor() {}
  /** TonemapMode 枚举中的 MODE NONE 取值。 */
  public static readonly TONEMAP_MODE_NONE: number = Raw.TONEMAP_MODE_NONE
  /** TonemapMode 枚举中的 MODE ACES 取值。 */
  public static readonly TONEMAP_MODE_ACES: number = Raw.TONEMAP_MODE_ACES
  /** TonemapMode 枚举中的 MODE LUT 取值。 */
  public static readonly TONEMAP_MODE_LUT: number = Raw.TONEMAP_MODE_LUT
  /** TonemapMode 枚举中的 MODE AGX 取值。 */
  public static readonly TONEMAP_MODE_AGX: number = Raw.TONEMAP_MODE_AGX
  /** TonemapMode 枚举中的 MODE NEUTRAL 取值。 */
  public static readonly TONEMAP_MODE_NEUTRAL: number = Raw.TONEMAP_MODE_NEUTRAL
  /** TonemapMode 枚举中的 MODE FILMIC 取值。 */
  public static readonly TONEMAP_MODE_FILMIC: number = Raw.TONEMAP_MODE_FILMIC
}

/** 用于指定 tonemap ag X look 的引擎常量。 */
export class TonemapAgXLook {
  private constructor() {}
  /** TonemapAgXLook 枚举中的 AGX LOOK NONE 取值。 */
  public static readonly TONEMAP_AGX_LOOK_NONE: number = Raw.TONEMAP_AGX_LOOK_NONE
  /** TonemapAgXLook 枚举中的 AGX LOOK PUNCHY 取值。 */
  public static readonly TONEMAP_AGX_LOOK_PUNCHY: number = Raw.TONEMAP_AGX_LOOK_PUNCHY
  /** TonemapAgXLook 枚举中的 AGX LOOK GREYSCALE 取值。 */
  public static readonly TONEMAP_AGX_LOOK_GREYSCALE: number = Raw.TONEMAP_AGX_LOOK_GREYSCALE
  /** TonemapAgXLook 枚举中的 AGX LOOK VERY HIGH CONTRAST 取值。 */
  public static readonly TONEMAP_AGX_LOOK_VERY_HIGH_CONTRAST: number =
    Raw.TONEMAP_AGX_LOOK_VERY_HIGH_CONTRAST
  /** TonemapAgXLook 枚举中的 AGX LOOK HIGH CONTRAST 取值。 */
  public static readonly TONEMAP_AGX_LOOK_HIGH_CONTRAST: number = Raw.TONEMAP_AGX_LOOK_HIGH_CONTRAST
  /** TonemapAgXLook 枚举中的 AGX LOOK MEDIUM HIGH CONTRAST 取值。 */
  public static readonly TONEMAP_AGX_LOOK_MEDIUM_HIGH_CONTRAST: number =
    Raw.TONEMAP_AGX_LOOK_MEDIUM_HIGH_CONTRAST
  /** TonemapAgXLook 枚举中的 AGX LOOK BASE CONTRAST 取值。 */
  public static readonly TONEMAP_AGX_LOOK_BASE_CONTRAST: number = Raw.TONEMAP_AGX_LOOK_BASE_CONTRAST
  /** TonemapAgXLook 枚举中的 AGX LOOK MEDIUM LOW CONTRAST 取值。 */
  public static readonly TONEMAP_AGX_LOOK_MEDIUM_LOW_CONTRAST: number =
    Raw.TONEMAP_AGX_LOOK_MEDIUM_LOW_CONTRAST
  /** TonemapAgXLook 枚举中的 AGX LOOK LOW CONTRAST 取值。 */
  public static readonly TONEMAP_AGX_LOOK_LOW_CONTRAST: number = Raw.TONEMAP_AGX_LOOK_LOW_CONTRAST
  /** TonemapAgXLook 枚举中的 AGX LOOK VERY LOW CONTRAST 取值。 */
  public static readonly TONEMAP_AGX_LOOK_VERY_LOW_CONTRAST: number =
    Raw.TONEMAP_AGX_LOOK_VERY_LOW_CONTRAST
}

/** 用于指定 temperature type 的引擎常量。 */
export class TemperatureType {
  private constructor() {}
  /** TemperatureType 枚举中的 WHITE BALANCE 取值。 */
  public static readonly TEMPERATURE_WHITE_BALANCE: number = Raw.TEMPERATURE_WHITE_BALANCE
  /** TemperatureType 枚举中的 COLOR TEMPERATURE 取值。 */
  public static readonly TEMPERATURE_COLOR_TEMPERATURE: number = Raw.TEMPERATURE_COLOR_TEMPERATURE
}
