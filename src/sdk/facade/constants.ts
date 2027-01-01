import * as Raw from 'maker/internal'
/**
 * LoopMode2D 枚举中的 DEFAULT 取值。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export const LM_DEFAULT: number = Raw.LM_DEFAULT
/** LoopMode2D 枚举中的 FORCE LOOPED 取值。 */
export const LM_FORCE_LOOPED: number = Raw.LM_FORCE_LOOPED
/** LoopMode2D 枚举中的 FORCE CLAMPED 取值。 */
export const LM_FORCE_CLAMPED: number = Raw.LM_FORCE_CLAMPED
/** 动画轨道的 POSITION 通道标记。 */
export const CHANNEL_POSITION: number = Raw.CHANNEL_POSITION
/** 动画轨道的 ROTATION 通道标记。 */
export const CHANNEL_ROTATION: number = Raw.CHANNEL_ROTATION
/** 动画轨道的 SCALE 通道标记。 */
export const CHANNEL_SCALE: number = Raw.CHANNEL_SCALE
/** AnimationBlendMode 枚举中的 LERP 取值。 */
export const ABM_LERP: number = Raw.ABM_LERP
/** AnimationBlendMode 枚举中的 ADDITIVE 取值。 */
export const ABM_ADDITIVE: number = Raw.ABM_ADDITIVE
/** RootMotionChannel 枚举中的 MOTION POSITION X 取值。 */
export const ROOT_MOTION_POSITION_X: number = Raw.ROOT_MOTION_POSITION_X
/** RootMotionChannel 枚举中的 MOTION POSITION Y 取值。 */
export const ROOT_MOTION_POSITION_Y: number = Raw.ROOT_MOTION_POSITION_Y
/** RootMotionChannel 枚举中的 MOTION POSITION Z 取值。 */
export const ROOT_MOTION_POSITION_Z: number = Raw.ROOT_MOTION_POSITION_Z
/** RootMotionChannel 枚举中的 MOTION ROTATION 取值。 */
export const ROOT_MOTION_ROTATION: number = Raw.ROOT_MOTION_ROTATION
/** RootMotionChannel 枚举中的 MOTION DEFAULT CHANNELS 取值。 */
export const ROOT_MOTION_DEFAULT_CHANNELS: number = Raw.ROOT_MOTION_DEFAULT_CHANNELS
/** RootMotionChannel 枚举中的 MOTION ALL CHANNELS 取值。 */
export const ROOT_MOTION_ALL_CHANNELS: number = Raw.ROOT_MOTION_ALL_CHANNELS
/** 属性的 EDIT 模式标记。 */
export const AM_EDIT: number = Raw.AM_EDIT
/** 属性的 FILE 模式标记。 */
export const AM_FILE: number = Raw.AM_FILE
/** 属性的 NET 模式标记。 */
export const AM_NET: number = Raw.AM_NET
/** 属性的 DEFAULT 模式标记。 */
export const AM_DEFAULT: number = Raw.AM_DEFAULT
/** 属性的 LATESTDATA 模式标记。 */
export const AM_LATESTDATA: number = Raw.AM_LATESTDATA
/** 属性的 NOEDIT 模式标记。 */
export const AM_NOEDIT: number = Raw.AM_NOEDIT
/** 属性的 NODEID 模式标记。 */
export const AM_NODEID: number = Raw.AM_NODEID
/** 属性的 COMPONENTID 模式标记。 */
export const AM_COMPONENTID: number = Raw.AM_COMPONENTID
/** 属性的 NODEIDVECTOR 模式标记。 */
export const AM_NODEIDVECTOR: number = Raw.AM_NODEIDVECTOR
/** 属性的 FILEREADONLY 模式标记。 */
export const AM_FILEREADONLY: number = Raw.AM_FILEREADONLY
/** 混音总线 MASTER 的声音分类名。 */
export const SOUND_MASTER: string = Raw.SOUND_MASTER
/** 混音总线 EFFECT 的声音分类名。 */
export const SOUND_EFFECT: string = Raw.SOUND_EFFECT
/** 混音总线 AMBIENT 的声音分类名。 */
export const SOUND_AMBIENT: string = Raw.SOUND_AMBIENT
/** 混音总线 VOICE 的声音分类名。 */
export const SOUND_VOICE: string = Raw.SOUND_VOICE
/** 混音总线 MUSIC 的声音分类名。 */
export const SOUND_MUSIC: string = Raw.SOUND_MUSIC
/** BiquadType 枚举中的 LOWPASS 取值。 */
export const BIQUAD_LOWPASS: number = Raw.BIQUAD_LOWPASS
/** BiquadType 枚举中的 HIGHPASS 取值。 */
export const BIQUAD_HIGHPASS: number = Raw.BIQUAD_HIGHPASS
/** BiquadType 枚举中的 BANDPASS 取值。 */
export const BIQUAD_BANDPASS: number = Raw.BIQUAD_BANDPASS
/** OscillatorWave 枚举中的 SINE 取值。 */
export const WAVE_SINE: number = Raw.WAVE_SINE
/** OscillatorWave 枚举中的 SAW 取值。 */
export const WAVE_SAW: number = Raw.WAVE_SAW
/** OscillatorWave 枚举中的 SQUARE 取值。 */
export const WAVE_SQUARE: number = Raw.WAVE_SQUARE
/** OscillatorWave 枚举中的 TRIANGLE 取值。 */
export const WAVE_TRIANGLE: number = Raw.WAVE_TRIANGLE
/** 视口渲染的 NONE 覆盖选项。 */
export const VO_NONE: number = Raw.VO_NONE
/** 视口渲染的 MATERIAL QUALITY 覆盖选项。 */
export const VO_MATERIAL_QUALITY: number = Raw.VO_MATERIAL_QUALITY
/** 视口渲染的 DISABLE SHADOWS 覆盖选项。 */
export const VO_DISABLE_SHADOWS: number = Raw.VO_DISABLE_SHADOWS
/** 视口渲染的 DISABLE OCCLUSION 覆盖选项。 */
export const VO_DISABLE_OCCLUSION: number = Raw.VO_DISABLE_OCCLUSION
/** 不使用对象池（默认）。 */
export const CASCADE_POOL_NONE: number = Raw.CASCADE_POOL_NONE
/** 从对象池取用，播放完成后自动归还。 */
export const CASCADE_POOL_AUTO_RELEASE: number = Raw.CASCADE_POOL_AUTO_RELEASE
/** 从对象池取用，由调用方 ReleaseToPool 归还。 */
export const CASCADE_POOL_MANUAL_RELEASE: number = Raw.CASCADE_POOL_MANUAL_RELEASE
/** 两挂点的中点不动，向两侧缩放。 */
export const CASCADE_TRAIL_WIDTH_FROM_CENTRE: number = Raw.CASCADE_TRAIL_WIDTH_FROM_CENTRE
/** 第一挂点一侧不动。 */
export const CASCADE_TRAIL_WIDTH_FROM_FIRST: number = Raw.CASCADE_TRAIL_WIDTH_FROM_FIRST
/** 第二挂点一侧不动。 */
export const CASCADE_TRAIL_WIDTH_FROM_SECOND: number = Raw.CASCADE_TRAIL_WIDTH_FROM_SECOND
/** 角色控制输入中的 FORWARD 标记。 */
export const CTRL_FORWARD: number = Raw.CTRL_FORWARD
/** 角色控制输入中的 BACK 标记。 */
export const CTRL_BACK: number = Raw.CTRL_BACK
/** 角色控制输入中的 LEFT 标记。 */
export const CTRL_LEFT: number = Raw.CTRL_LEFT
/** 角色控制输入中的 RIGHT 标记。 */
export const CTRL_RIGHT: number = Raw.CTRL_RIGHT
/** 角色控制输入中的 JUMP 标记。 */
export const CTRL_JUMP: number = Raw.CTRL_JUMP
/** 角色控制输入中的 RUN 标记。 */
export const CTRL_RUN: number = Raw.CTRL_RUN
/** Walk speed constant for CharacterComponent. */
export const WALK_SPEED: number = Raw.WALK_SPEED
/** Run speed constant for CharacterComponent. */
export const RUN_SPEED: number = Raw.RUN_SPEED
/** Walk force constant for CharacterComponent. */
export const WALK_FORCE: number = Raw.WALK_FORCE
/** Move force constant for CharacterComponent. */
export const MOVE_FORCE: number = Raw.MOVE_FORCE
/** Inair move force constant for CharacterComponent. */
export const INAIR_MOVE_FORCE: number = Raw.INAIR_MOVE_FORCE
/** Brake force constant for CharacterComponent. */
export const BRAKE_FORCE: number = Raw.BRAKE_FORCE
/** Jump force constant for CharacterComponent. */
export const JUMP_FORCE: number = Raw.JUMP_FORCE
/** Yaw sensitivity constant for CharacterComponent. */
export const YAW_SENSITIVITY: number = Raw.YAW_SENSITIVITY
/** Inair threshold time constant for CharacterComponent. */
export const INAIR_THRESHOLD_TIME: number = Raw.INAIR_THRESHOLD_TIME
/** 碰撞层 None 的位标记。 */
export const CollisionLayerNone: number = Raw.CollisionLayerNone
/** 碰撞层 Static 的位标记。 */
export const CollisionLayerStatic: number = Raw.CollisionLayerStatic
/** 碰撞层 Unused 的位标记。 */
export const CollisionLayerUnused: number = Raw.CollisionLayerUnused
/** 碰撞层 Character 的位标记。 */
export const CollisionLayerCharacter: number = Raw.CollisionLayerCharacter
/** 碰撞层 Projectile 的位标记。 */
export const CollisionLayerProjectile: number = Raw.CollisionLayerProjectile
/** 碰撞层 Platform 的位标记。 */
export const CollisionLayerPlatform: number = Raw.CollisionLayerPlatform
/** 碰撞层 Trigger 的位标记。 */
export const CollisionLayerTrigger: number = Raw.CollisionLayerTrigger
/** 碰撞层 Ragdoll 的位标记。 */
export const CollisionLayerRagdoll: number = Raw.CollisionLayerRagdoll
/** 碰撞层 Kinematic 的位标记。 */
export const CollisionLayerKinematic: number = Raw.CollisionLayerKinematic
/** 碰撞层 All 的位标记。 */
export const CollisionLayerAll: number = Raw.CollisionLayerAll
/** 用于筛选 Static 碰撞对象的位掩码。 */
export const CollisionMaskStatic: number = Raw.CollisionMaskStatic
/** 用于筛选 Character 碰撞对象的位掩码。 */
export const CollisionMaskCharacter: number = Raw.CollisionMaskCharacter
/** 用于筛选 Kinematic 碰撞对象的位掩码。 */
export const CollisionMaskKinematic: number = Raw.CollisionMaskKinematic
/** 用于筛选 Projectile 碰撞对象的位掩码。 */
export const CollisionMaskProjectile: number = Raw.CollisionMaskProjectile
/** 用于筛选 Platform 碰撞对象的位掩码。 */
export const CollisionMaskPlatform: number = Raw.CollisionMaskPlatform
/** 用于筛选 Trigger 碰撞对象的位掩码。 */
export const CollisionMaskTrigger: number = Raw.CollisionMaskTrigger
/** 用于筛选 Ragdoll 碰撞对象的位掩码。 */
export const CollisionMaskRagdoll: number = Raw.CollisionMaskRagdoll
/** 用于筛选 Camera 碰撞对象的位掩码。 */
export const CollisionMaskCamera: number = Raw.CollisionMaskCamera
/** ShapeType 枚举中的 BOX 取值。 */
export const SHAPE_BOX: number = Raw.SHAPE_BOX
/** ShapeType 枚举中的 SPHERE 取值。 */
export const SHAPE_SPHERE: number = Raw.SHAPE_SPHERE
/** ShapeType 枚举中的 STATICPLANE 取值。 */
export const SHAPE_STATICPLANE: number = Raw.SHAPE_STATICPLANE
/** ShapeType 枚举中的 CYLINDER 取值。 */
export const SHAPE_CYLINDER: number = Raw.SHAPE_CYLINDER
/** ShapeType 枚举中的 CAPSULE 取值。 */
export const SHAPE_CAPSULE: number = Raw.SHAPE_CAPSULE
/** ShapeType 枚举中的 CONE 取值。 */
export const SHAPE_CONE: number = Raw.SHAPE_CONE
/** ShapeType 枚举中的 TRIANGLEMESH 取值。 */
export const SHAPE_TRIANGLEMESH: number = Raw.SHAPE_TRIANGLEMESH
/** ShapeType 枚举中的 CONVEXHULL 取值。 */
export const SHAPE_CONVEXHULL: number = Raw.SHAPE_CONVEXHULL
/** ShapeType 枚举中的 TERRAIN 取值。 */
export const SHAPE_TERRAIN: number = Raw.SHAPE_TERRAIN
/** ColorLUTFormat 枚举中的 TEXTURE3D 取值。 */
export const COLORLUT_TEXTURE3D: number = Raw.COLORLUT_TEXTURE3D
/** ColorLUTFormat 枚举中的 TEXTURE2DSTRIP 取值。 */
export const COLORLUT_TEXTURE2DSTRIP: number = Raw.COLORLUT_TEXTURE2DSTRIP
/** AutoRemoveMode 枚举中的 DISABLED 取值。 */
export const REMOVE_DISABLED: number = Raw.REMOVE_DISABLED
/** AutoRemoveMode 枚举中的 COMPONENT 取值。 */
export const REMOVE_COMPONENT: number = Raw.REMOVE_COMPONENT
/** AutoRemoveMode 枚举中的 NODE 取值。 */
export const REMOVE_NODE: number = Raw.REMOVE_NODE
/** SceneSyncMode 枚举中的 SYNC DEFAULT 取值。 */
export const SCENE_SYNC_DEFAULT: number = Raw.SCENE_SYNC_DEFAULT
/** SceneSyncMode 枚举中的 SYNC SERVER REPLICATED 取值。 */
export const SCENE_SYNC_SERVER_REPLICATED: number = Raw.SCENE_SYNC_SERVER_REPLICATED
/** ConstraintType 枚举中的 POINT 取值。 */
export const CONSTRAINT_POINT: number = Raw.CONSTRAINT_POINT
/** ConstraintType 枚举中的 HINGE 取值。 */
export const CONSTRAINT_HINGE: number = Raw.CONSTRAINT_HINGE
/** ConstraintType 枚举中的 SLIDER 取值。 */
export const CONSTRAINT_SLIDER: number = Raw.CONSTRAINT_SLIDER
/** ConstraintType 枚举中的 CONETWIST 取值。 */
export const CONSTRAINT_CONETWIST: number = Raw.CONSTRAINT_CONETWIST
/** CrowdAgentRequestedTarget 枚举中的 REQUESTEDTARGET NONE 取值。 */
export const CA_REQUESTEDTARGET_NONE: number = Raw.CA_REQUESTEDTARGET_NONE
/** CrowdAgentRequestedTarget 枚举中的 REQUESTEDTARGET POSITION 取值。 */
export const CA_REQUESTEDTARGET_POSITION: number = Raw.CA_REQUESTEDTARGET_POSITION
/** CrowdAgentRequestedTarget 枚举中的 REQUESTEDTARGET VELOCITY 取值。 */
export const CA_REQUESTEDTARGET_VELOCITY: number = Raw.CA_REQUESTEDTARGET_VELOCITY
/** CrowdAgentTargetState 枚举中的 TARGET NONE 取值。 */
export const CA_TARGET_NONE: number = Raw.CA_TARGET_NONE
/** CrowdAgentTargetState 枚举中的 TARGET FAILED 取值。 */
export const CA_TARGET_FAILED: number = Raw.CA_TARGET_FAILED
/** CrowdAgentTargetState 枚举中的 TARGET VALID 取值。 */
export const CA_TARGET_VALID: number = Raw.CA_TARGET_VALID
/** CrowdAgentTargetState 枚举中的 TARGET REQUESTING 取值。 */
export const CA_TARGET_REQUESTING: number = Raw.CA_TARGET_REQUESTING
/** CrowdAgentTargetState 枚举中的 TARGET WAITINGFORQUEUE 取值。 */
export const CA_TARGET_WAITINGFORQUEUE: number = Raw.CA_TARGET_WAITINGFORQUEUE
/** CrowdAgentTargetState 枚举中的 TARGET WAITINGFORPATH 取值。 */
export const CA_TARGET_WAITINGFORPATH: number = Raw.CA_TARGET_WAITINGFORPATH
/** CrowdAgentTargetState 枚举中的 TARGET VELOCITY 取值。 */
export const CA_TARGET_VELOCITY: number = Raw.CA_TARGET_VELOCITY
/** CrowdAgentState 枚举中的 STATE INVALID 取值。 */
export const CA_STATE_INVALID: number = Raw.CA_STATE_INVALID
/** CrowdAgentState 枚举中的 STATE WALKING 取值。 */
export const CA_STATE_WALKING: number = Raw.CA_STATE_WALKING
/** CrowdAgentState 枚举中的 STATE OFFMESH 取值。 */
export const CA_STATE_OFFMESH: number = Raw.CA_STATE_OFFMESH
/** NavigationQuality 枚举中的 LOW 取值。 */
export const NAVIGATIONQUALITY_LOW: number = Raw.NAVIGATIONQUALITY_LOW
/** NavigationQuality 枚举中的 MEDIUM 取值。 */
export const NAVIGATIONQUALITY_MEDIUM: number = Raw.NAVIGATIONQUALITY_MEDIUM
/** NavigationQuality 枚举中的 HIGH 取值。 */
export const NAVIGATIONQUALITY_HIGH: number = Raw.NAVIGATIONQUALITY_HIGH
/** NavigationPushiness 枚举中的 LOW 取值。 */
export const NAVIGATIONPUSHINESS_LOW: number = Raw.NAVIGATIONPUSHINESS_LOW
/** NavigationPushiness 枚举中的 MEDIUM 取值。 */
export const NAVIGATIONPUSHINESS_MEDIUM: number = Raw.NAVIGATIONPUSHINESS_MEDIUM
/** NavigationPushiness 枚举中的 HIGH 取值。 */
export const NAVIGATIONPUSHINESS_HIGH: number = Raw.NAVIGATIONPUSHINESS_HIGH
/** NavigationPushiness 枚举中的 NONE 取值。 */
export const NAVIGATIONPUSHINESS_NONE: number = Raw.NAVIGATIONPUSHINESS_NONE
/** CursorShape 枚举中的 NORMAL 取值。 */
export const CS_NORMAL: number = Raw.CS_NORMAL
/** CursorShape 枚举中的 IBEAM 取值。 */
export const CS_IBEAM: number = Raw.CS_IBEAM
/** CursorShape 枚举中的 CROSS 取值。 */
export const CS_CROSS: number = Raw.CS_CROSS
/** CursorShape 枚举中的 RESIZEVERTICAL 取值。 */
export const CS_RESIZEVERTICAL: number = Raw.CS_RESIZEVERTICAL
/** CursorShape 枚举中的 RESIZEDIAGONAL TOPRIGHT 取值。 */
export const CS_RESIZEDIAGONAL_TOPRIGHT: number = Raw.CS_RESIZEDIAGONAL_TOPRIGHT
/** CursorShape 枚举中的 RESIZEHORIZONTAL 取值。 */
export const CS_RESIZEHORIZONTAL: number = Raw.CS_RESIZEHORIZONTAL
/** CursorShape 枚举中的 RESIZEDIAGONAL TOPLEFT 取值。 */
export const CS_RESIZEDIAGONAL_TOPLEFT: number = Raw.CS_RESIZEDIAGONAL_TOPLEFT
/** CursorShape 枚举中的 RESIZE ALL 取值。 */
export const CS_RESIZE_ALL: number = Raw.CS_RESIZE_ALL
/** CursorShape 枚举中的 ACCEPTDROP 取值。 */
export const CS_ACCEPTDROP: number = Raw.CS_ACCEPTDROP
/** CursorShape 枚举中的 REJECTDROP 取值。 */
export const CS_REJECTDROP: number = Raw.CS_REJECTDROP
/** CursorShape 枚举中的 BUSY 取值。 */
export const CS_BUSY: number = Raw.CS_BUSY
/** CursorShape 枚举中的 BUSY ARROW 取值。 */
export const CS_BUSY_ARROW: number = Raw.CS_BUSY_ARROW
/** CursorShape 枚举中的 MAX SHAPES 取值。 */
export const CS_MAX_SHAPES: number = Raw.CS_MAX_SHAPES
/** DBAPI 枚举中的 SQLITE 取值。 */
export const DBAPI_SQLITE: number = Raw.DBAPI_SQLITE
/** DBAPI 枚举中的 ODBC 取值。 */
export const DBAPI_ODBC: number = Raw.DBAPI_ODBC
/** 调试面板的 SHOW NONE 显示选项。 */
export const DEBUGHUD_SHOW_NONE: number = Raw.DEBUGHUD_SHOW_NONE
/** 调试面板的 SHOW STATS 显示选项。 */
export const DEBUGHUD_SHOW_STATS: number = Raw.DEBUGHUD_SHOW_STATS
/** 调试面板的 SHOW MODE 显示选项。 */
export const DEBUGHUD_SHOW_MODE: number = Raw.DEBUGHUD_SHOW_MODE
/** 调试面板的 SHOW PROFILER 显示选项。 */
export const DEBUGHUD_SHOW_PROFILER: number = Raw.DEBUGHUD_SHOW_PROFILER
/** 调试面板的 SHOW MEMORY 显示选项。 */
export const DEBUGHUD_SHOW_MEMORY: number = Raw.DEBUGHUD_SHOW_MEMORY
/** 调试面板的 SHOW EVENTPROFILER 显示选项。 */
export const DEBUGHUD_SHOW_EVENTPROFILER: number = Raw.DEBUGHUD_SHOW_EVENTPROFILER
/** 调试面板的 SHOW ALL 显示选项。 */
export const DEBUGHUD_SHOW_ALL: number = Raw.DEBUGHUD_SHOW_ALL
/** DOFQuality 枚举中的 QUALITY LOW 取值。 */
export const DOF_QUALITY_LOW: number = Raw.DOF_QUALITY_LOW
/** DOFQuality 枚举中的 QUALITY MEDIUM 取值。 */
export const DOF_QUALITY_MEDIUM: number = Raw.DOF_QUALITY_MEDIUM
/** DOFQuality 枚举中的 QUALITY HIGH 取值。 */
export const DOF_QUALITY_HIGH: number = Raw.DOF_QUALITY_HIGH
/** DownloadTaskState 枚举中的 PENDING 取值。 */
export const DOWNLOAD_PENDING: number = Raw.DOWNLOAD_PENDING
/** DownloadTaskState 枚举中的 DOWNLOADING 取值。 */
export const DOWNLOAD_DOWNLOADING: number = Raw.DOWNLOAD_DOWNLOADING
/** DownloadTaskState 枚举中的 COMPLETED 取值。 */
export const DOWNLOAD_COMPLETED: number = Raw.DOWNLOAD_COMPLETED
/** DownloadTaskState 枚举中的 FAILED 取值。 */
export const DOWNLOAD_FAILED: number = Raw.DOWNLOAD_FAILED
/** DownloadTaskState 枚举中的 CANCELLED 取值。 */
export const DOWNLOAD_CANCELLED: number = Raw.DOWNLOAD_CANCELLED
/** DownloadPriority 枚举中的 PRIORITY LOW 取值。 */
export const DOWNLOAD_PRIORITY_LOW: number = Raw.DOWNLOAD_PRIORITY_LOW
/** DownloadPriority 枚举中的 PRIORITY NORMAL 取值。 */
export const DOWNLOAD_PRIORITY_NORMAL: number = Raw.DOWNLOAD_PRIORITY_NORMAL
/** DownloadPriority 枚举中的 PRIORITY HIGH 取值。 */
export const DOWNLOAD_PRIORITY_HIGH: number = Raw.DOWNLOAD_PRIORITY_HIGH
/** DownloadPriority 枚举中的 PRIORITY CRITICAL 取值。 */
export const DOWNLOAD_PRIORITY_CRITICAL: number = Raw.DOWNLOAD_PRIORITY_CRITICAL
/** 筛选 GEOMETRY 类可绘制对象的位掩码。 */
export const DRAWABLE_GEOMETRY: number = Raw.DRAWABLE_GEOMETRY
/** 筛选 STATICMESH 类可绘制对象的位掩码。 */
export const DRAWABLE_STATICMESH: number = Raw.DRAWABLE_STATICMESH
/** 筛选 SKELETONMESH 类可绘制对象的位掩码。 */
export const DRAWABLE_SKELETONMESH: number = Raw.DRAWABLE_SKELETONMESH
/** 筛选 TERRAIN 类可绘制对象的位掩码。 */
export const DRAWABLE_TERRAIN: number = Raw.DRAWABLE_TERRAIN
/** 筛选 PARTICLE 类可绘制对象的位掩码。 */
export const DRAWABLE_PARTICLE: number = Raw.DRAWABLE_PARTICLE
/** 筛选 LIGHT 类可绘制对象的位掩码。 */
export const DRAWABLE_LIGHT: number = Raw.DRAWABLE_LIGHT
/** 筛选 ZONE 类可绘制对象的位掩码。 */
export const DRAWABLE_ZONE: number = Raw.DRAWABLE_ZONE
/** 筛选 GEOMETRY2D 类可绘制对象的位掩码。 */
export const DRAWABLE_GEOMETRY2D: number = Raw.DRAWABLE_GEOMETRY2D
/** 筛选 ANY 类可绘制对象的位掩码。 */
export const DRAWABLE_ANY: number = Raw.DRAWABLE_ANY
/** Default viewmask. */
export const DEFAULT_VIEWMASK: number = Raw.DEFAULT_VIEWMASK
/** Default lightmask. */
export const DEFAULT_LIGHTMASK: number = Raw.DEFAULT_LIGHTMASK
/** Default shadowmask. */
export const DEFAULT_SHADOWMASK: number = Raw.DEFAULT_SHADOWMASK
/** Default zonemask. */
export const DEFAULT_ZONEMASK: number = Raw.DEFAULT_ZONEMASK
/** Maximum vertex lights. */
export const MAX_VERTEX_LIGHTS: number = Raw.MAX_VERTEX_LIGHTS
/** Animation lod basescale constant for Drawable. */
export const ANIMATION_LOD_BASESCALE: number = Raw.ANIMATION_LOD_BASESCALE
/** Pixel size constant for Drawable2D. */
export const PIXEL_SIZE: number = Raw.PIXEL_SIZE
/** FileMode 枚举中的 READ 取值。 */
export const FILE_READ: number = Raw.FILE_READ
/** FileMode 枚举中的 WRITE 取值。 */
export const FILE_WRITE: number = Raw.FILE_WRITE
/** FileMode 枚举中的 READWRITE 取值。 */
export const FILE_READWRITE: number = Raw.FILE_READWRITE
/** 扫描目录时的 FILES 选项。 */
export const SCAN_FILES: number = Raw.SCAN_FILES
/** 扫描目录时的 DIRS 选项。 */
export const SCAN_DIRS: number = Raw.SCAN_DIRS
/** 扫描目录时的 HIDDEN 选项。 */
export const SCAN_HIDDEN: number = Raw.SCAN_HIDDEN
/** Serialized as "Constant". */
export const FLOAT_CURVE_CONSTANT: number = Raw.FLOAT_CURVE_CONSTANT
/** Serialized as "Linear". */
export const FLOAT_CURVE_LINEAR: number = Raw.FLOAT_CURVE_LINEAR
/** Serialized as "Cubic". */
export const FLOAT_CURVE_CUBIC: number = Raw.FLOAT_CURVE_CUBIC
/** Serialized as "Auto". */
export const FLOAT_CURVE_TANGENT_AUTO: number = Raw.FLOAT_CURVE_TANGENT_AUTO
/** Serialized as "User". */
export const FLOAT_CURVE_TANGENT_USER: number = Raw.FLOAT_CURVE_TANGENT_USER
/** Serialized as "Break". */
export const FLOAT_CURVE_TANGENT_BREAK: number = Raw.FLOAT_CURVE_TANGENT_BREAK
/** Serialized as "None". */
export const FLOAT_CURVE_WEIGHT_NONE: number = Raw.FLOAT_CURVE_WEIGHT_NONE
/** Serialized as "Arrive". */
export const FLOAT_CURVE_WEIGHT_ARRIVE: number = Raw.FLOAT_CURVE_WEIGHT_ARRIVE
/** Serialized as "Leave". */
export const FLOAT_CURVE_WEIGHT_LEAVE: number = Raw.FLOAT_CURVE_WEIGHT_LEAVE
/** Serialized as "Both". */
export const FLOAT_CURVE_WEIGHT_BOTH: number = Raw.FLOAT_CURVE_WEIGHT_BOTH
/** Serialized as "Constant". */
export const FLOAT_CURVE_EXTRAPOLATE_CONSTANT: number = Raw.FLOAT_CURVE_EXTRAPOLATE_CONSTANT
/** Serialized as "Linear". */
export const FLOAT_CURVE_EXTRAPOLATE_LINEAR: number = Raw.FLOAT_CURVE_EXTRAPOLATE_LINEAR
/** Serialized as "Cycle". */
export const FLOAT_CURVE_EXTRAPOLATE_CYCLE: number = Raw.FLOAT_CURVE_EXTRAPOLATE_CYCLE
/** Serialized as "CycleWithOffset". */
export const FLOAT_CURVE_EXTRAPOLATE_CYCLE_OFFSET: number = Raw.FLOAT_CURVE_EXTRAPOLATE_CYCLE_OFFSET
/** Serialized as "Oscillate". */
export const FLOAT_CURVE_EXTRAPOLATE_OSCILLATE: number = Raw.FLOAT_CURVE_EXTRAPOLATE_OSCILLATE
/** FontType 枚举中的 NONE 取值。 */
export const FONT_NONE: number = Raw.FONT_NONE
/** FontType 枚举中的 FREETYPE 取值。 */
export const FONT_FREETYPE: number = Raw.FONT_FREETYPE
/** FontType 枚举中的 BITMAP 取值。 */
export const FONT_BITMAP: number = Raw.FONT_BITMAP
/** Maximum font types. */
export const MAX_FONT_TYPES: number = Raw.MAX_FONT_TYPES
/** FrustumPlane 枚举中的 NEAR 取值。 */
export const PLANE_NEAR: number = Raw.PLANE_NEAR
/** FrustumPlane 枚举中的 LEFT 取值。 */
export const PLANE_LEFT: number = Raw.PLANE_LEFT
/** FrustumPlane 枚举中的 RIGHT 取值。 */
export const PLANE_RIGHT: number = Raw.PLANE_RIGHT
/** FrustumPlane 枚举中的 UP 取值。 */
export const PLANE_UP: number = Raw.PLANE_UP
/** FrustumPlane 枚举中的 DOWN 取值。 */
export const PLANE_DOWN: number = Raw.PLANE_DOWN
/** FrustumPlane 枚举中的 FAR 取值。 */
export const PLANE_FAR: number = Raw.PLANE_FAR
/** Num frustum planes constant for Frustum. */
export const NUM_FRUSTUM_PLANES: number = Raw.NUM_FRUSTUM_PLANES
/** Num frustum vertices constant for Frustum. */
export const NUM_FRUSTUM_VERTICES: number = Raw.NUM_FRUSTUM_VERTICES
/** PrimitiveType 枚举中的 LIST 取值。 */
export const TRIANGLE_LIST: number = Raw.TRIANGLE_LIST
/** PrimitiveType 枚举中的 LIST 取值。 */
export const LINE_LIST: number = Raw.LINE_LIST
/** PrimitiveType 枚举中的 LIST 取值。 */
export const POINT_LIST: number = Raw.POINT_LIST
/** PrimitiveType 枚举中的 STRIP 取值。 */
export const TRIANGLE_STRIP: number = Raw.TRIANGLE_STRIP
/** PrimitiveType 枚举中的 STRIP 取值。 */
export const LINE_STRIP: number = Raw.LINE_STRIP
/** PrimitiveType 枚举中的 FAN 取值。 */
export const TRIANGLE_FAN: number = Raw.TRIANGLE_FAN
/** GeometryType 枚举中的 STATIC 取值。 */
export const GEOM_STATIC: number = Raw.GEOM_STATIC
/** GeometryType 枚举中的 SKINNED 取值。 */
export const GEOM_SKINNED: number = Raw.GEOM_SKINNED
/** GeometryType 枚举中的 INSTANCED 取值。 */
export const GEOM_INSTANCED: number = Raw.GEOM_INSTANCED
/** GeometryType 枚举中的 BILLBOARD 取值。 */
export const GEOM_BILLBOARD: number = Raw.GEOM_BILLBOARD
/** GeometryType 枚举中的 STATIC NOINSTANCING 取值。 */
export const GEOM_STATIC_NOINSTANCING: number = Raw.GEOM_STATIC_NOINSTANCING
/** Maximum geometrytypes. */
export const MAX_GEOMETRYTYPES: number = Raw.MAX_GEOMETRYTYPES
/** BlendMode 枚举中的 REPLACE 取值。 */
export const BLEND_REPLACE: number = Raw.BLEND_REPLACE
/** BlendMode 枚举中的 ADD 取值。 */
export const BLEND_ADD: number = Raw.BLEND_ADD
/** BlendMode 枚举中的 MULTIPLY 取值。 */
export const BLEND_MULTIPLY: number = Raw.BLEND_MULTIPLY
/** BlendMode 枚举中的 ALPHA 取值。 */
export const BLEND_ALPHA: number = Raw.BLEND_ALPHA
/** BlendMode 枚举中的 ADDALPHA 取值。 */
export const BLEND_ADDALPHA: number = Raw.BLEND_ADDALPHA
/** BlendMode 枚举中的 PREMULALPHA 取值。 */
export const BLEND_PREMULALPHA: number = Raw.BLEND_PREMULALPHA
/** BlendMode 枚举中的 INVDESTALPHA 取值。 */
export const BLEND_INVDESTALPHA: number = Raw.BLEND_INVDESTALPHA
/** BlendMode 枚举中的 SUBTRACT 取值。 */
export const BLEND_SUBTRACT: number = Raw.BLEND_SUBTRACT
/** BlendMode 枚举中的 SUBTRACTALPHA 取值。 */
export const BLEND_SUBTRACTALPHA: number = Raw.BLEND_SUBTRACTALPHA
/** Maximum blendmodes. */
export const MAX_BLENDMODES: number = Raw.MAX_BLENDMODES
/** CompareMode 枚举中的 ALWAYS 取值。 */
export const CMP_ALWAYS: number = Raw.CMP_ALWAYS
/** CompareMode 枚举中的 EQUAL 取值。 */
export const CMP_EQUAL: number = Raw.CMP_EQUAL
/** CompareMode 枚举中的 NOTEQUAL 取值。 */
export const CMP_NOTEQUAL: number = Raw.CMP_NOTEQUAL
/** CompareMode 枚举中的 LESS 取值。 */
export const CMP_LESS: number = Raw.CMP_LESS
/** CompareMode 枚举中的 LESSEQUAL 取值。 */
export const CMP_LESSEQUAL: number = Raw.CMP_LESSEQUAL
/** CompareMode 枚举中的 GREATER 取值。 */
export const CMP_GREATER: number = Raw.CMP_GREATER
/** CompareMode 枚举中的 GREATEREQUAL 取值。 */
export const CMP_GREATEREQUAL: number = Raw.CMP_GREATEREQUAL
/** Maximum comparemodes. */
export const MAX_COMPAREMODES: number = Raw.MAX_COMPAREMODES
/** CullMode 枚举中的 NONE 取值。 */
export const CULL_NONE: number = Raw.CULL_NONE
/** CullMode 枚举中的 CCW 取值。 */
export const CULL_CCW: number = Raw.CULL_CCW
/** CullMode 枚举中的 CW 取值。 */
export const CULL_CW: number = Raw.CULL_CW
/** Maximum cullmodes. */
export const MAX_CULLMODES: number = Raw.MAX_CULLMODES
/** FillMode 枚举中的 SOLID 取值。 */
export const FILL_SOLID: number = Raw.FILL_SOLID
/** FillMode 枚举中的 WIREFRAME 取值。 */
export const FILL_WIREFRAME: number = Raw.FILL_WIREFRAME
/** FillMode 枚举中的 POINT 取值。 */
export const FILL_POINT: number = Raw.FILL_POINT
/** StencilOp 枚举中的 KEEP 取值。 */
export const OP_KEEP: number = Raw.OP_KEEP
/** StencilOp 枚举中的 ZERO 取值。 */
export const OP_ZERO: number = Raw.OP_ZERO
/** StencilOp 枚举中的 REF 取值。 */
export const OP_REF: number = Raw.OP_REF
/** StencilOp 枚举中的 INCR 取值。 */
export const OP_INCR: number = Raw.OP_INCR
/** StencilOp 枚举中的 DECR 取值。 */
export const OP_DECR: number = Raw.OP_DECR
/** LockState 枚举中的 NONE 取值。 */
export const LOCK_NONE: number = Raw.LOCK_NONE
/** LockState 枚举中的 HARDWARE 取值。 */
export const LOCK_HARDWARE: number = Raw.LOCK_HARDWARE
/** LockState 枚举中的 SHADOW 取值。 */
export const LOCK_SHADOW: number = Raw.LOCK_SHADOW
/** LockState 枚举中的 SCRATCH 取值。 */
export const LOCK_SCRATCH: number = Raw.LOCK_SCRATCH
/** LegacyVertexElement 枚举中的 POSITION 取值。 */
export const ELEMENT_POSITION: number = Raw.ELEMENT_POSITION
/** LegacyVertexElement 枚举中的 NORMAL 取值。 */
export const ELEMENT_NORMAL: number = Raw.ELEMENT_NORMAL
/** LegacyVertexElement 枚举中的 COLOR 取值。 */
export const ELEMENT_COLOR: number = Raw.ELEMENT_COLOR
/** LegacyVertexElement 枚举中的 TEXCOORD1 取值。 */
export const ELEMENT_TEXCOORD1: number = Raw.ELEMENT_TEXCOORD1
/** LegacyVertexElement 枚举中的 TEXCOORD2 取值。 */
export const ELEMENT_TEXCOORD2: number = Raw.ELEMENT_TEXCOORD2
/** LegacyVertexElement 枚举中的 CUBETEXCOORD1 取值。 */
export const ELEMENT_CUBETEXCOORD1: number = Raw.ELEMENT_CUBETEXCOORD1
/** LegacyVertexElement 枚举中的 CUBETEXCOORD2 取值。 */
export const ELEMENT_CUBETEXCOORD2: number = Raw.ELEMENT_CUBETEXCOORD2
/** LegacyVertexElement 枚举中的 TANGENT 取值。 */
export const ELEMENT_TANGENT: number = Raw.ELEMENT_TANGENT
/** LegacyVertexElement 枚举中的 BLENDWEIGHTS 取值。 */
export const ELEMENT_BLENDWEIGHTS: number = Raw.ELEMENT_BLENDWEIGHTS
/** LegacyVertexElement 枚举中的 BLENDINDICES 取值。 */
export const ELEMENT_BLENDINDICES: number = Raw.ELEMENT_BLENDINDICES
/** LegacyVertexElement 枚举中的 INSTANCEMATRIX1 取值。 */
export const ELEMENT_INSTANCEMATRIX1: number = Raw.ELEMENT_INSTANCEMATRIX1
/** LegacyVertexElement 枚举中的 INSTANCEMATRIX2 取值。 */
export const ELEMENT_INSTANCEMATRIX2: number = Raw.ELEMENT_INSTANCEMATRIX2
/** LegacyVertexElement 枚举中的 INSTANCEMATRIX3 取值。 */
export const ELEMENT_INSTANCEMATRIX3: number = Raw.ELEMENT_INSTANCEMATRIX3
/** LegacyVertexElement 枚举中的 OBJECTINDEX 取值。 */
export const ELEMENT_OBJECTINDEX: number = Raw.ELEMENT_OBJECTINDEX
/** Maximum legacy vertex elements. */
export const MAX_LEGACY_VERTEX_ELEMENTS: number = Raw.MAX_LEGACY_VERTEX_ELEMENTS
/** VertexElementType 枚举中的 INT 取值。 */
export const TYPE_INT: number = Raw.TYPE_INT
/** VertexElementType 枚举中的 FLOAT 取值。 */
export const TYPE_FLOAT: number = Raw.TYPE_FLOAT
/** VertexElementType 枚举中的 VECTOR2 取值。 */
export const TYPE_VECTOR2: number = Raw.TYPE_VECTOR2
/** VertexElementType 枚举中的 VECTOR3 取值。 */
export const TYPE_VECTOR3: number = Raw.TYPE_VECTOR3
/** VertexElementType 枚举中的 VECTOR4 取值。 */
export const TYPE_VECTOR4: number = Raw.TYPE_VECTOR4
/** VertexElementType 枚举中的 UBYTE4 取值。 */
export const TYPE_UBYTE4: number = Raw.TYPE_UBYTE4
/** VertexElementType 枚举中的 UBYTE4 NORM 取值。 */
export const TYPE_UBYTE4_NORM: number = Raw.TYPE_UBYTE4_NORM
/** Maximum vertex element types. */
export const MAX_VERTEX_ELEMENT_TYPES: number = Raw.MAX_VERTEX_ELEMENT_TYPES
/** VertexElementSemantic 枚举中的 POSITION 取值。 */
export const SEM_POSITION: number = Raw.SEM_POSITION
/** VertexElementSemantic 枚举中的 NORMAL 取值。 */
export const SEM_NORMAL: number = Raw.SEM_NORMAL
/** VertexElementSemantic 枚举中的 BINORMAL 取值。 */
export const SEM_BINORMAL: number = Raw.SEM_BINORMAL
/** VertexElementSemantic 枚举中的 TANGENT 取值。 */
export const SEM_TANGENT: number = Raw.SEM_TANGENT
/** VertexElementSemantic 枚举中的 TEXCOORD 取值。 */
export const SEM_TEXCOORD: number = Raw.SEM_TEXCOORD
/** VertexElementSemantic 枚举中的 COLOR 取值。 */
export const SEM_COLOR: number = Raw.SEM_COLOR
/** VertexElementSemantic 枚举中的 BLENDWEIGHTS 取值。 */
export const SEM_BLENDWEIGHTS: number = Raw.SEM_BLENDWEIGHTS
/** VertexElementSemantic 枚举中的 BLENDINDICES 取值。 */
export const SEM_BLENDINDICES: number = Raw.SEM_BLENDINDICES
/** VertexElementSemantic 枚举中的 OBJECTINDEX 取值。 */
export const SEM_OBJECTINDEX: number = Raw.SEM_OBJECTINDEX
/** Maximum vertex element semantics. */
export const MAX_VERTEX_ELEMENT_SEMANTICS: number = Raw.MAX_VERTEX_ELEMENT_SEMANTICS
/** TextureFilterMode 枚举中的 NEAREST 取值。 */
export const FILTER_NEAREST: number = Raw.FILTER_NEAREST
/** TextureFilterMode 枚举中的 BILINEAR 取值。 */
export const FILTER_BILINEAR: number = Raw.FILTER_BILINEAR
/** TextureFilterMode 枚举中的 TRILINEAR 取值。 */
export const FILTER_TRILINEAR: number = Raw.FILTER_TRILINEAR
/** TextureFilterMode 枚举中的 ANISOTROPIC 取值。 */
export const FILTER_ANISOTROPIC: number = Raw.FILTER_ANISOTROPIC
/** TextureFilterMode 枚举中的 NEAREST ANISOTROPIC 取值。 */
export const FILTER_NEAREST_ANISOTROPIC: number = Raw.FILTER_NEAREST_ANISOTROPIC
/** TextureFilterMode 枚举中的 DEFAULT 取值。 */
export const FILTER_DEFAULT: number = Raw.FILTER_DEFAULT
/** Maximum filtermodes. */
export const MAX_FILTERMODES: number = Raw.MAX_FILTERMODES
/** TextureAddressMode 枚举中的 WRAP 取值。 */
export const ADDRESS_WRAP: number = Raw.ADDRESS_WRAP
/** TextureAddressMode 枚举中的 MIRROR 取值。 */
export const ADDRESS_MIRROR: number = Raw.ADDRESS_MIRROR
/** TextureAddressMode 枚举中的 CLAMP 取值。 */
export const ADDRESS_CLAMP: number = Raw.ADDRESS_CLAMP
/** TextureAddressMode 枚举中的 BORDER 取值。 */
export const ADDRESS_BORDER: number = Raw.ADDRESS_BORDER
/** Maximum addressmodes. */
export const MAX_ADDRESSMODES: number = Raw.MAX_ADDRESSMODES
/** TextureCoordinate 枚举中的 U 取值。 */
export const COORD_U: number = Raw.COORD_U
/** TextureCoordinate 枚举中的 V 取值。 */
export const COORD_V: number = Raw.COORD_V
/** TextureCoordinate 枚举中的 W 取值。 */
export const COORD_W: number = Raw.COORD_W
/** Maximum coords. */
export const MAX_COORDS: number = Raw.MAX_COORDS
/** TextureUsage 枚举中的 STATIC 取值。 */
export const TEXTURE_STATIC: number = Raw.TEXTURE_STATIC
/** TextureUsage 枚举中的 DYNAMIC 取值。 */
export const TEXTURE_DYNAMIC: number = Raw.TEXTURE_DYNAMIC
/** TextureUsage 枚举中的 RENDERTARGET 取值。 */
export const TEXTURE_RENDERTARGET: number = Raw.TEXTURE_RENDERTARGET
/** TextureUsage 枚举中的 DEPTHSTENCIL 取值。 */
export const TEXTURE_DEPTHSTENCIL: number = Raw.TEXTURE_DEPTHSTENCIL
/** CubeMapFace 枚举中的 POSITIVE X 取值。 */
export const FACE_POSITIVE_X: number = Raw.FACE_POSITIVE_X
/** CubeMapFace 枚举中的 NEGATIVE X 取值。 */
export const FACE_NEGATIVE_X: number = Raw.FACE_NEGATIVE_X
/** CubeMapFace 枚举中的 POSITIVE Y 取值。 */
export const FACE_POSITIVE_Y: number = Raw.FACE_POSITIVE_Y
/** CubeMapFace 枚举中的 NEGATIVE Y 取值。 */
export const FACE_NEGATIVE_Y: number = Raw.FACE_NEGATIVE_Y
/** CubeMapFace 枚举中的 POSITIVE Z 取值。 */
export const FACE_POSITIVE_Z: number = Raw.FACE_POSITIVE_Z
/** CubeMapFace 枚举中的 NEGATIVE Z 取值。 */
export const FACE_NEGATIVE_Z: number = Raw.FACE_NEGATIVE_Z
/** Maximum cubemap faces. */
export const MAX_CUBEMAP_FACES: number = Raw.MAX_CUBEMAP_FACES
/** RenderSurfaceUpdateMode 枚举中的 MANUALUPDATE 取值。 */
export const SURFACE_MANUALUPDATE: number = Raw.SURFACE_MANUALUPDATE
/** RenderSurfaceUpdateMode 枚举中的 UPDATEVISIBLE 取值。 */
export const SURFACE_UPDATEVISIBLE: number = Raw.SURFACE_UPDATEVISIBLE
/** RenderSurfaceUpdateMode 枚举中的 UPDATEALWAYS 取值。 */
export const SURFACE_UPDATEALWAYS: number = Raw.SURFACE_UPDATEALWAYS
/** ShaderType 枚举中的 VS 取值。 */
export const VS: number = Raw.VS
/** ShaderType 枚举中的 PS 取值。 */
export const PS: number = Raw.PS
/** BuiltinTexture 枚举中的 TEXTURE NONE 取值。 */
export const BUILTIN_TEXTURE_NONE: number = Raw.BUILTIN_TEXTURE_NONE
/** BuiltinTexture 枚举中的 TEXTURE ENVIRONMENT BRDF 取值。 */
export const BUILTIN_TEXTURE_ENVIRONMENT_BRDF: number = Raw.BUILTIN_TEXTURE_ENVIRONMENT_BRDF
/** BuiltinTexture 枚举中的 TEXTURE VOXEL PALETTE REPLICATED 取值。 */
export const BUILTIN_TEXTURE_VOXEL_PALETTE_REPLICATED: number =
  Raw.BUILTIN_TEXTURE_VOXEL_PALETTE_REPLICATED
/** BuiltinTexture 枚举中的 TEXTURE VOXEL PALETTE LOCAL 取值。 */
export const BUILTIN_TEXTURE_VOXEL_PALETTE_LOCAL: number = Raw.BUILTIN_TEXTURE_VOXEL_PALETTE_LOCAL
/** TextureUnit 枚举中的 DIFFUSE 取值。 */
export const TU_DIFFUSE: number = Raw.TU_DIFFUSE
/** TextureUnit 枚举中的 ALBEDOBUFFER 取值。 */
export const TU_ALBEDOBUFFER: number = Raw.TU_ALBEDOBUFFER
/** TextureUnit 枚举中的 NORMAL 取值。 */
export const TU_NORMAL: number = Raw.TU_NORMAL
/** TextureUnit 枚举中的 NORMALBUFFER 取值。 */
export const TU_NORMALBUFFER: number = Raw.TU_NORMALBUFFER
/** TextureUnit 枚举中的 SPECULAR 取值。 */
export const TU_SPECULAR: number = Raw.TU_SPECULAR
/** TextureUnit 枚举中的 EMISSIVE 取值。 */
export const TU_EMISSIVE: number = Raw.TU_EMISSIVE
/** TextureUnit 枚举中的 ENVIRONMENT 取值。 */
export const TU_ENVIRONMENT: number = Raw.TU_ENVIRONMENT
/** FaceCameraMode 枚举中的 NONE 取值。 */
export const FC_NONE: number = Raw.FC_NONE
/** FaceCameraMode 枚举中的 ROTATE XYZ 取值。 */
export const FC_ROTATE_XYZ: number = Raw.FC_ROTATE_XYZ
/** FaceCameraMode 枚举中的 ROTATE Y 取值。 */
export const FC_ROTATE_Y: number = Raw.FC_ROTATE_Y
/** FaceCameraMode 枚举中的 LOOKAT XYZ 取值。 */
export const FC_LOOKAT_XYZ: number = Raw.FC_LOOKAT_XYZ
/** FaceCameraMode 枚举中的 LOOKAT Y 取值。 */
export const FC_LOOKAT_Y: number = Raw.FC_LOOKAT_Y
/** FaceCameraMode 枚举中的 LOOKAT MIXED 取值。 */
export const FC_LOOKAT_MIXED: number = Raw.FC_LOOKAT_MIXED
/** FaceCameraMode 枚举中的 DIRECTION 取值。 */
export const FC_DIRECTION: number = Raw.FC_DIRECTION
/** ShadowQuality 枚举中的 SIMPLE 16BIT 取值。 */
export const SHADOWQUALITY_SIMPLE_16BIT: number = Raw.SHADOWQUALITY_SIMPLE_16BIT
/** ShadowQuality 枚举中的 SIMPLE 24BIT 取值。 */
export const SHADOWQUALITY_SIMPLE_24BIT: number = Raw.SHADOWQUALITY_SIMPLE_24BIT
/** ShadowQuality 枚举中的 PCF 16BIT 取值。 */
export const SHADOWQUALITY_PCF_16BIT: number = Raw.SHADOWQUALITY_PCF_16BIT
/** ShadowQuality 枚举中的 PCF 24BIT 取值。 */
export const SHADOWQUALITY_PCF_24BIT: number = Raw.SHADOWQUALITY_PCF_24BIT
/** ShadowQuality 枚举中的 VSM 取值。 */
export const SHADOWQUALITY_VSM: number = Raw.SHADOWQUALITY_VSM
/** ShadowQuality 枚举中的 BLUR VSM 取值。 */
export const SHADOWQUALITY_BLUR_VSM: number = Raw.SHADOWQUALITY_BLUR_VSM
/** ShadowCascadeLayout 枚举中的 CASCADE DESKTOP 取值。 */
export const SHADOW_CASCADE_DESKTOP: number = Raw.SHADOW_CASCADE_DESKTOP
/** ShadowCascadeLayout 枚举中的 CASCADE MOBILE 取值。 */
export const SHADOW_CASCADE_MOBILE: number = Raw.SHADOW_CASCADE_MOBILE
/** VolumetricFogQuality 枚举中的 FOG QUALITY LOW 取值。 */
export const VOLUMETRIC_FOG_QUALITY_LOW: number = Raw.VOLUMETRIC_FOG_QUALITY_LOW
/** VolumetricFogQuality 枚举中的 FOG QUALITY HIGH 取值。 */
export const VOLUMETRIC_FOG_QUALITY_HIGH: number = Raw.VOLUMETRIC_FOG_QUALITY_HIGH
/** VolumetricFogQuality 枚举中的 FOG QUALITY ULTRA 取值。 */
export const VOLUMETRIC_FOG_QUALITY_ULTRA: number = Raw.VOLUMETRIC_FOG_QUALITY_ULTRA
/** MaterialQuality 枚举中的 LOW 取值。 */
export const QUALITY_LOW: number = Raw.QUALITY_LOW
/** MaterialQuality 枚举中的 MEDIUM 取值。 */
export const QUALITY_MEDIUM: number = Raw.QUALITY_MEDIUM
/** MaterialQuality 枚举中的 HIGH 取值。 */
export const QUALITY_HIGH: number = Raw.QUALITY_HIGH
/** MaterialQuality 枚举中的 MAX 取值。 */
export const QUALITY_MAX: number = Raw.QUALITY_MAX
/** ClearTarget 枚举中的 COLOR 取值。 */
export const CLEAR_COLOR: number = Raw.CLEAR_COLOR
/** ClearTarget 枚举中的 DEPTH 取值。 */
export const CLEAR_DEPTH: number = Raw.CLEAR_DEPTH
/** ClearTarget 枚举中的 STENCIL 取值。 */
export const CLEAR_STENCIL: number = Raw.CLEAR_STENCIL
/** 顶点数据的 NONE 分量掩码。 */
export const MASK_NONE: number = Raw.MASK_NONE
/** 顶点数据的 POSITION 分量掩码。 */
export const MASK_POSITION: number = Raw.MASK_POSITION
/** 顶点数据的 NORMAL 分量掩码。 */
export const MASK_NORMAL: number = Raw.MASK_NORMAL
/** 顶点数据的 COLOR 分量掩码。 */
export const MASK_COLOR: number = Raw.MASK_COLOR
/** 顶点数据的 TEXCOORD1 分量掩码。 */
export const MASK_TEXCOORD1: number = Raw.MASK_TEXCOORD1
/** 顶点数据的 TEXCOORD2 分量掩码。 */
export const MASK_TEXCOORD2: number = Raw.MASK_TEXCOORD2
/** 顶点数据的 CUBETEXCOORD1 分量掩码。 */
export const MASK_CUBETEXCOORD1: number = Raw.MASK_CUBETEXCOORD1
/** 顶点数据的 CUBETEXCOORD2 分量掩码。 */
export const MASK_CUBETEXCOORD2: number = Raw.MASK_CUBETEXCOORD2
/** 顶点数据的 TANGENT 分量掩码。 */
export const MASK_TANGENT: number = Raw.MASK_TANGENT
/** 顶点数据的 BLENDWEIGHTS 分量掩码。 */
export const MASK_BLENDWEIGHTS: number = Raw.MASK_BLENDWEIGHTS
/** 顶点数据的 BLENDINDICES 分量掩码。 */
export const MASK_BLENDINDICES: number = Raw.MASK_BLENDINDICES
/** 顶点数据的 INSTANCEMATRIX1 分量掩码。 */
export const MASK_INSTANCEMATRIX1: number = Raw.MASK_INSTANCEMATRIX1
/** 顶点数据的 INSTANCEMATRIX2 分量掩码。 */
export const MASK_INSTANCEMATRIX2: number = Raw.MASK_INSTANCEMATRIX2
/** 顶点数据的 INSTANCEMATRIX3 分量掩码。 */
export const MASK_INSTANCEMATRIX3: number = Raw.MASK_INSTANCEMATRIX3
/** 顶点数据的 OBJECTINDEX 分量掩码。 */
export const MASK_OBJECTINDEX: number = Raw.MASK_OBJECTINDEX
/** Maximum material texture units. */
export const MAX_MATERIAL_TEXTURE_UNITS: number = Raw.MAX_MATERIAL_TEXTURE_UNITS
/** Curved grass blades. */
export const GRASS_PLANT_BLADE: number = Raw.GRASS_PLANT_BLADE
/** Thin stems carrying a flower head (a cupped fan of petals); three green petals make clover. */
export const GRASS_PLANT_FLOWER: number = Raw.GRASS_PLANT_FLOWER
/** Maximum grass interactors. */
export const MAX_GRASS_INTERACTORS: number = Raw.MAX_GRASS_INTERACTORS
/** HttpMethod 枚举中的 GET 取值。 */
export const HTTP_GET: number = Raw.HTTP_GET
/** HttpMethod 枚举中的 POST 取值。 */
export const HTTP_POST: number = Raw.HTTP_POST
/** HttpMethod 枚举中的 PUT 取值。 */
export const HTTP_PUT: number = Raw.HTTP_PUT
/** HttpMethod 枚举中的 DELETE 取值。 */
export const HTTP_DELETE: number = Raw.HTTP_DELETE
/** HttpMethod 枚举中的 PATCH 取值。 */
export const HTTP_PATCH: number = Raw.HTTP_PATCH
/** HttpRequestState 枚举中的 INITIALIZING 取值。 */
export const HTTP_INITIALIZING: number = Raw.HTTP_INITIALIZING
/** HttpRequestState 枚举中的 ERROR 取值。 */
export const HTTP_ERROR: number = Raw.HTTP_ERROR
/** HttpRequestState 枚举中的 OPEN 取值。 */
export const HTTP_OPEN: number = Raw.HTTP_OPEN
/** HttpRequestState 枚举中的 CLOSED 取值。 */
export const HTTP_CLOSED: number = Raw.HTTP_CLOSED
/** CompressedFormat 枚举中的 NONE 取值。 */
export const CF_NONE: number = Raw.CF_NONE
/** CompressedFormat 枚举中的 RGBA 取值。 */
export const CF_RGBA: number = Raw.CF_RGBA
/** CompressedFormat 枚举中的 DXT1 取值。 */
export const CF_DXT1: number = Raw.CF_DXT1
/** CompressedFormat 枚举中的 DXT3 取值。 */
export const CF_DXT3: number = Raw.CF_DXT3
/** CompressedFormat 枚举中的 DXT5 取值。 */
export const CF_DXT5: number = Raw.CF_DXT5
/** CompressedFormat 枚举中的 ETC1 取值。 */
export const CF_ETC1: number = Raw.CF_ETC1
/** CompressedFormat 枚举中的 PVRTC RGB 2BPP 取值。 */
export const CF_PVRTC_RGB_2BPP: number = Raw.CF_PVRTC_RGB_2BPP
/** CompressedFormat 枚举中的 PVRTC RGBA 2BPP 取值。 */
export const CF_PVRTC_RGBA_2BPP: number = Raw.CF_PVRTC_RGBA_2BPP
/** CompressedFormat 枚举中的 PVRTC RGB 4BPP 取值。 */
export const CF_PVRTC_RGB_4BPP: number = Raw.CF_PVRTC_RGB_4BPP
/** CompressedFormat 枚举中的 PVRTC RGBA 4BPP 取值。 */
export const CF_PVRTC_RGBA_4BPP: number = Raw.CF_PVRTC_RGBA_4BPP
/** MouseMode 枚举中的 ABSOLUTE 取值。 */
export const MM_ABSOLUTE: number = Raw.MM_ABSOLUTE
/** MouseMode 枚举中的 RELATIVE 取值。 */
export const MM_RELATIVE: number = Raw.MM_RELATIVE
/** MouseMode 枚举中的 WRAP 取值。 */
export const MM_WRAP: number = Raw.MM_WRAP
/** MouseMode 枚举中的 FREE 取值。 */
export const MM_FREE: number = Raw.MM_FREE
/** 鼠标按键 LEFT 的位掩码，用于按钮状态查询和事件判断。 */
export const MOUSEB_LEFT: number = Raw.MOUSEB_LEFT
/** 鼠标按键 MIDDLE 的位掩码，用于按钮状态查询和事件判断。 */
export const MOUSEB_MIDDLE: number = Raw.MOUSEB_MIDDLE
/** 鼠标按键 RIGHT 的位掩码，用于按钮状态查询和事件判断。 */
export const MOUSEB_RIGHT: number = Raw.MOUSEB_RIGHT
/** 修饰键 SHIFT 的位掩码，可与 Qualifiers 按位比较。 */
export const QUAL_SHIFT: number = Raw.QUAL_SHIFT
/** 修饰键 CTRL 的位掩码，可与 Qualifiers 按位比较。 */
export const QUAL_CTRL: number = Raw.QUAL_CTRL
/** 修饰键 ALT 的位掩码，可与 Qualifiers 按位比较。 */
export const QUAL_ALT: number = Raw.QUAL_ALT
/** 修饰键 ANY 的位掩码，可与 Qualifiers 按位比较。 */
export const QUAL_ANY: number = Raw.QUAL_ANY
/** 逻辑键码 UNKNOWN，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export const KEY_UNKNOWN: number = Raw.KEY_UNKNOWN
/** 逻辑键码 A，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export const KEY_A: number = Raw.KEY_A
/** 逻辑键码 B，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export const KEY_B: number = Raw.KEY_B
/** 逻辑键码 C，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export const KEY_C: number = Raw.KEY_C
/** 逻辑键码 D，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export const KEY_D: number = Raw.KEY_D
/** 逻辑键码 E，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export const KEY_E: number = Raw.KEY_E
/** 逻辑键码 F，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export const KEY_F: number = Raw.KEY_F
/** 逻辑键码 G，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export const KEY_G: number = Raw.KEY_G
/** 逻辑键码 H，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export const KEY_H: number = Raw.KEY_H
/** 逻辑键码 I，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export const KEY_I: number = Raw.KEY_I
/** 逻辑键码 J，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export const KEY_J: number = Raw.KEY_J
/** 逻辑键码 K，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export const KEY_K: number = Raw.KEY_K
/** 逻辑键码 L，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export const KEY_L: number = Raw.KEY_L
/** 逻辑键码 M，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export const KEY_M: number = Raw.KEY_M
/** 逻辑键码 N，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export const KEY_N: number = Raw.KEY_N
/** 逻辑键码 O，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export const KEY_O: number = Raw.KEY_O
/** 逻辑键码 P，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export const KEY_P: number = Raw.KEY_P
/** 逻辑键码 Q，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export const KEY_Q: number = Raw.KEY_Q
/** 逻辑键码 R，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export const KEY_R: number = Raw.KEY_R
/** 逻辑键码 S，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export const KEY_S: number = Raw.KEY_S
/** 逻辑键码 T，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export const KEY_T: number = Raw.KEY_T
/** 逻辑键码 U，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export const KEY_U: number = Raw.KEY_U
/** 逻辑键码 V，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export const KEY_V: number = Raw.KEY_V
/** 逻辑键码 W，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export const KEY_W: number = Raw.KEY_W
/** 逻辑键码 X，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export const KEY_X: number = Raw.KEY_X
/** 逻辑键码 Y，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export const KEY_Y: number = Raw.KEY_Y
/** 逻辑键码 Z，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export const KEY_Z: number = Raw.KEY_Z
/** 逻辑键码 0，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export const KEY_0: number = Raw.KEY_0
/** 逻辑键码 1，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export const KEY_1: number = Raw.KEY_1
/** 逻辑键码 2，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export const KEY_2: number = Raw.KEY_2
/** 逻辑键码 3，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export const KEY_3: number = Raw.KEY_3
/** 逻辑键码 4，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export const KEY_4: number = Raw.KEY_4
/** 逻辑键码 5，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export const KEY_5: number = Raw.KEY_5
/** 逻辑键码 6，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export const KEY_6: number = Raw.KEY_6
/** 逻辑键码 7，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export const KEY_7: number = Raw.KEY_7
/** 逻辑键码 8，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export const KEY_8: number = Raw.KEY_8
/** 逻辑键码 9，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export const KEY_9: number = Raw.KEY_9
/** 逻辑键码 BACKSPACE，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export const KEY_BACKSPACE: number = Raw.KEY_BACKSPACE
/** 逻辑键码 TAB，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export const KEY_TAB: number = Raw.KEY_TAB
/** 逻辑键码 RETURN，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export const KEY_RETURN: number = Raw.KEY_RETURN
/** 逻辑键码 RETURN2，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export const KEY_RETURN2: number = Raw.KEY_RETURN2
/** 逻辑键码 KP ENTER，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export const KEY_KP_ENTER: number = Raw.KEY_KP_ENTER
/** 逻辑键码 SHIFT，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export const KEY_SHIFT: number = Raw.KEY_SHIFT
/** 逻辑键码 CTRL，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export const KEY_CTRL: number = Raw.KEY_CTRL
/** 逻辑键码 ALT，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export const KEY_ALT: number = Raw.KEY_ALT
/** 逻辑键码 GUI，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export const KEY_GUI: number = Raw.KEY_GUI
/** 逻辑键码 PAUSE，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export const KEY_PAUSE: number = Raw.KEY_PAUSE
/** 逻辑键码 CAPSLOCK，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export const KEY_CAPSLOCK: number = Raw.KEY_CAPSLOCK
/** 逻辑键码 ESCAPE，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export const KEY_ESCAPE: number = Raw.KEY_ESCAPE
/** 逻辑键码 SPACE，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export const KEY_SPACE: number = Raw.KEY_SPACE
/** 逻辑键码 PAGEUP，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export const KEY_PAGEUP: number = Raw.KEY_PAGEUP
/** 逻辑键码 PAGEDOWN，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export const KEY_PAGEDOWN: number = Raw.KEY_PAGEDOWN
/** 逻辑键码 END，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export const KEY_END: number = Raw.KEY_END
/** 逻辑键码 HOME，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export const KEY_HOME: number = Raw.KEY_HOME
/** 逻辑键码 LEFT，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export const KEY_LEFT: number = Raw.KEY_LEFT
/** 逻辑键码 UP，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export const KEY_UP: number = Raw.KEY_UP
/** 逻辑键码 RIGHT，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export const KEY_RIGHT: number = Raw.KEY_RIGHT
/** 逻辑键码 DOWN，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export const KEY_DOWN: number = Raw.KEY_DOWN
/** 逻辑键码 SELECT，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export const KEY_SELECT: number = Raw.KEY_SELECT
/** 逻辑键码 PRINTSCREEN，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export const KEY_PRINTSCREEN: number = Raw.KEY_PRINTSCREEN
/** 逻辑键码 INSERT，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export const KEY_INSERT: number = Raw.KEY_INSERT
/** 逻辑键码 DELETE，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export const KEY_DELETE: number = Raw.KEY_DELETE
/** 逻辑键码 LGUI，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export const KEY_LGUI: number = Raw.KEY_LGUI
/** 逻辑键码 RGUI，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export const KEY_RGUI: number = Raw.KEY_RGUI
/** 逻辑键码 APPLICATION，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export const KEY_APPLICATION: number = Raw.KEY_APPLICATION
/** 逻辑键码 KP 0，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export const KEY_KP_0: number = Raw.KEY_KP_0
/** 逻辑键码 KP 1，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export const KEY_KP_1: number = Raw.KEY_KP_1
/** 逻辑键码 KP 2，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export const KEY_KP_2: number = Raw.KEY_KP_2
/** 逻辑键码 KP 3，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export const KEY_KP_3: number = Raw.KEY_KP_3
/** 逻辑键码 KP 4，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export const KEY_KP_4: number = Raw.KEY_KP_4
/** 逻辑键码 KP 5，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export const KEY_KP_5: number = Raw.KEY_KP_5
/** 逻辑键码 KP 6，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export const KEY_KP_6: number = Raw.KEY_KP_6
/** 逻辑键码 KP 7，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export const KEY_KP_7: number = Raw.KEY_KP_7
/** 逻辑键码 KP 8，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export const KEY_KP_8: number = Raw.KEY_KP_8
/** 逻辑键码 KP 9，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export const KEY_KP_9: number = Raw.KEY_KP_9
/** 逻辑键码 KP MULTIPLY，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export const KEY_KP_MULTIPLY: number = Raw.KEY_KP_MULTIPLY
/** 逻辑键码 KP PLUS，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export const KEY_KP_PLUS: number = Raw.KEY_KP_PLUS
/** 逻辑键码 KP MINUS，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export const KEY_KP_MINUS: number = Raw.KEY_KP_MINUS
/** 逻辑键码 KP PERIOD，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export const KEY_KP_PERIOD: number = Raw.KEY_KP_PERIOD
/** 逻辑键码 KP DIVIDE，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export const KEY_KP_DIVIDE: number = Raw.KEY_KP_DIVIDE
/** 逻辑键码 F1，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export const KEY_F1: number = Raw.KEY_F1
/** 逻辑键码 F2，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export const KEY_F2: number = Raw.KEY_F2
/** 逻辑键码 F3，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export const KEY_F3: number = Raw.KEY_F3
/** 逻辑键码 F4，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export const KEY_F4: number = Raw.KEY_F4
/** 逻辑键码 F5，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export const KEY_F5: number = Raw.KEY_F5
/** 逻辑键码 F6，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export const KEY_F6: number = Raw.KEY_F6
/** 逻辑键码 F7，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export const KEY_F7: number = Raw.KEY_F7
/** 逻辑键码 F8，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export const KEY_F8: number = Raw.KEY_F8
/** 逻辑键码 F9，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export const KEY_F9: number = Raw.KEY_F9
/** 逻辑键码 F10，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export const KEY_F10: number = Raw.KEY_F10
/** 逻辑键码 F11，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export const KEY_F11: number = Raw.KEY_F11
/** 逻辑键码 F12，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export const KEY_F12: number = Raw.KEY_F12
/** 逻辑键码 F13，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export const KEY_F13: number = Raw.KEY_F13
/** 逻辑键码 F14，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export const KEY_F14: number = Raw.KEY_F14
/** 逻辑键码 F15，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export const KEY_F15: number = Raw.KEY_F15
/** 逻辑键码 F16，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export const KEY_F16: number = Raw.KEY_F16
/** 逻辑键码 F17，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export const KEY_F17: number = Raw.KEY_F17
/** 逻辑键码 F18，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export const KEY_F18: number = Raw.KEY_F18
/** 逻辑键码 F19，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export const KEY_F19: number = Raw.KEY_F19
/** 逻辑键码 F20，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export const KEY_F20: number = Raw.KEY_F20
/** 逻辑键码 F21，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export const KEY_F21: number = Raw.KEY_F21
/** 逻辑键码 F22，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export const KEY_F22: number = Raw.KEY_F22
/** 逻辑键码 F23，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export const KEY_F23: number = Raw.KEY_F23
/** 逻辑键码 F24，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export const KEY_F24: number = Raw.KEY_F24
/** 逻辑键码 NUMLOCKCLEAR，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export const KEY_NUMLOCKCLEAR: number = Raw.KEY_NUMLOCKCLEAR
/** 逻辑键码 SCROLLLOCK，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export const KEY_SCROLLLOCK: number = Raw.KEY_SCROLLLOCK
/** 逻辑键码 LSHIFT，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export const KEY_LSHIFT: number = Raw.KEY_LSHIFT
/** 逻辑键码 RSHIFT，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export const KEY_RSHIFT: number = Raw.KEY_RSHIFT
/** 逻辑键码 LCTRL，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export const KEY_LCTRL: number = Raw.KEY_LCTRL
/** 逻辑键码 RCTRL，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export const KEY_RCTRL: number = Raw.KEY_RCTRL
/** 逻辑键码 LALT，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export const KEY_LALT: number = Raw.KEY_LALT
/** 逻辑键码 RALT，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export const KEY_RALT: number = Raw.KEY_RALT
/** 逻辑键码 AC BACK，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export const KEY_AC_BACK: number = Raw.KEY_AC_BACK
/** 逻辑键码 AC BOOKMARKS，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export const KEY_AC_BOOKMARKS: number = Raw.KEY_AC_BOOKMARKS
/** 逻辑键码 AC FORWARD，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export const KEY_AC_FORWARD: number = Raw.KEY_AC_FORWARD
/** 逻辑键码 AC HOME，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export const KEY_AC_HOME: number = Raw.KEY_AC_HOME
/** 逻辑键码 AC REFRESH，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export const KEY_AC_REFRESH: number = Raw.KEY_AC_REFRESH
/** 逻辑键码 AC SEARCH，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export const KEY_AC_SEARCH: number = Raw.KEY_AC_SEARCH
/** 逻辑键码 AC STOP，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export const KEY_AC_STOP: number = Raw.KEY_AC_STOP
/** 逻辑键码 AGAIN，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export const KEY_AGAIN: number = Raw.KEY_AGAIN
/** 逻辑键码 ALTERASE，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export const KEY_ALTERASE: number = Raw.KEY_ALTERASE
/** 逻辑键码 AMPERSAND，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export const KEY_AMPERSAND: number = Raw.KEY_AMPERSAND
/** 逻辑键码 ASTERISK，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export const KEY_ASTERISK: number = Raw.KEY_ASTERISK
/** 逻辑键码 AT，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export const KEY_AT: number = Raw.KEY_AT
/** 逻辑键码 AUDIOMUTE，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export const KEY_AUDIOMUTE: number = Raw.KEY_AUDIOMUTE
/** 逻辑键码 AUDIONEXT，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export const KEY_AUDIONEXT: number = Raw.KEY_AUDIONEXT
/** 逻辑键码 AUDIOPLAY，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export const KEY_AUDIOPLAY: number = Raw.KEY_AUDIOPLAY
/** 逻辑键码 AUDIOPREV，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export const KEY_AUDIOPREV: number = Raw.KEY_AUDIOPREV
/** 逻辑键码 AUDIOSTOP，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export const KEY_AUDIOSTOP: number = Raw.KEY_AUDIOSTOP
/** 逻辑键码 BACKQUOTE，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export const KEY_BACKQUOTE: number = Raw.KEY_BACKQUOTE
/** 逻辑键码 BACKSLASH，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export const KEY_BACKSLASH: number = Raw.KEY_BACKSLASH
/** 逻辑键码 BRIGHTNESSDOWN，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export const KEY_BRIGHTNESSDOWN: number = Raw.KEY_BRIGHTNESSDOWN
/** 逻辑键码 BRIGHTNESSUP，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export const KEY_BRIGHTNESSUP: number = Raw.KEY_BRIGHTNESSUP
/** 逻辑键码 CALCULATOR，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export const KEY_CALCULATOR: number = Raw.KEY_CALCULATOR
/** 逻辑键码 CANCEL，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export const KEY_CANCEL: number = Raw.KEY_CANCEL
/** 逻辑键码 CARET，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export const KEY_CARET: number = Raw.KEY_CARET
/** 逻辑键码 CLEAR，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export const KEY_CLEAR: number = Raw.KEY_CLEAR
/** 逻辑键码 CLEARAGAIN，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export const KEY_CLEARAGAIN: number = Raw.KEY_CLEARAGAIN
/** 逻辑键码 COLON，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export const KEY_COLON: number = Raw.KEY_COLON
/** 逻辑键码 COMMA，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export const KEY_COMMA: number = Raw.KEY_COMMA
/** 逻辑键码 COMPUTER，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export const KEY_COMPUTER: number = Raw.KEY_COMPUTER
/** 逻辑键码 COPY，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export const KEY_COPY: number = Raw.KEY_COPY
/** 逻辑键码 CRSEL，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export const KEY_CRSEL: number = Raw.KEY_CRSEL
/** 逻辑键码 CURRENCYSUBUNIT，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export const KEY_CURRENCYSUBUNIT: number = Raw.KEY_CURRENCYSUBUNIT
/** 逻辑键码 CURRENCYUNIT，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export const KEY_CURRENCYUNIT: number = Raw.KEY_CURRENCYUNIT
/** 逻辑键码 CUT，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export const KEY_CUT: number = Raw.KEY_CUT
/** 逻辑键码 DECIMALSEPARATOR，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export const KEY_DECIMALSEPARATOR: number = Raw.KEY_DECIMALSEPARATOR
/** 逻辑键码 DISPLAYSWITCH，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export const KEY_DISPLAYSWITCH: number = Raw.KEY_DISPLAYSWITCH
/** 逻辑键码 DOLLAR，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export const KEY_DOLLAR: number = Raw.KEY_DOLLAR
/** 逻辑键码 EJECT，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export const KEY_EJECT: number = Raw.KEY_EJECT
/** 逻辑键码 EQUALS，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export const KEY_EQUALS: number = Raw.KEY_EQUALS
/** 逻辑键码 EXCLAIM，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export const KEY_EXCLAIM: number = Raw.KEY_EXCLAIM
/** 逻辑键码 EXSEL，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export const KEY_EXSEL: number = Raw.KEY_EXSEL
/** 逻辑键码 FIND，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export const KEY_FIND: number = Raw.KEY_FIND
/** 逻辑键码 GREATER，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export const KEY_GREATER: number = Raw.KEY_GREATER
/** 逻辑键码 HASH，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export const KEY_HASH: number = Raw.KEY_HASH
/** 逻辑键码 HELP，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export const KEY_HELP: number = Raw.KEY_HELP
/** 逻辑键码 KBDILLUMDOWN，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export const KEY_KBDILLUMDOWN: number = Raw.KEY_KBDILLUMDOWN
/** 逻辑键码 KBDILLUMTOGGLE，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export const KEY_KBDILLUMTOGGLE: number = Raw.KEY_KBDILLUMTOGGLE
/** 逻辑键码 KBDILLUMUP，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export const KEY_KBDILLUMUP: number = Raw.KEY_KBDILLUMUP
/** 逻辑键码 KP 00，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export const KEY_KP_00: number = Raw.KEY_KP_00
/** 逻辑键码 KP 000，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export const KEY_KP_000: number = Raw.KEY_KP_000
/** 逻辑键码 KP A，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export const KEY_KP_A: number = Raw.KEY_KP_A
/** 逻辑键码 KP AMPERSAND，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export const KEY_KP_AMPERSAND: number = Raw.KEY_KP_AMPERSAND
/** 逻辑键码 KP AT，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export const KEY_KP_AT: number = Raw.KEY_KP_AT
/** 逻辑键码 KP B，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export const KEY_KP_B: number = Raw.KEY_KP_B
/** 逻辑键码 KP BACKSPACE，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export const KEY_KP_BACKSPACE: number = Raw.KEY_KP_BACKSPACE
/** 逻辑键码 KP BINARY，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export const KEY_KP_BINARY: number = Raw.KEY_KP_BINARY
/** 逻辑键码 KP C，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export const KEY_KP_C: number = Raw.KEY_KP_C
/** 逻辑键码 KP CLEAR，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export const KEY_KP_CLEAR: number = Raw.KEY_KP_CLEAR
/** 逻辑键码 KP CLEARENTRY，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export const KEY_KP_CLEARENTRY: number = Raw.KEY_KP_CLEARENTRY
/** 逻辑键码 KP COLON，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export const KEY_KP_COLON: number = Raw.KEY_KP_COLON
/** 逻辑键码 KP COMMA，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export const KEY_KP_COMMA: number = Raw.KEY_KP_COMMA
/** 逻辑键码 KP D，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export const KEY_KP_D: number = Raw.KEY_KP_D
/** 逻辑键码 KP DBLAMPERSAND，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export const KEY_KP_DBLAMPERSAND: number = Raw.KEY_KP_DBLAMPERSAND
/** 逻辑键码 KP DBLVERTICALBAR，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export const KEY_KP_DBLVERTICALBAR: number = Raw.KEY_KP_DBLVERTICALBAR
/** 逻辑键码 KP DECIMAL，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export const KEY_KP_DECIMAL: number = Raw.KEY_KP_DECIMAL
/** 逻辑键码 KP E，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export const KEY_KP_E: number = Raw.KEY_KP_E
/** 逻辑键码 KP EQUALS，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export const KEY_KP_EQUALS: number = Raw.KEY_KP_EQUALS
/** 逻辑键码 KP EQUALSAS400，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export const KEY_KP_EQUALSAS400: number = Raw.KEY_KP_EQUALSAS400
/** 逻辑键码 KP EXCLAM，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export const KEY_KP_EXCLAM: number = Raw.KEY_KP_EXCLAM
/** 逻辑键码 KP F，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export const KEY_KP_F: number = Raw.KEY_KP_F
/** 逻辑键码 KP GREATER，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export const KEY_KP_GREATER: number = Raw.KEY_KP_GREATER
/** 逻辑键码 KP HASH，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export const KEY_KP_HASH: number = Raw.KEY_KP_HASH
/** 逻辑键码 KP HEXADECIMAL，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export const KEY_KP_HEXADECIMAL: number = Raw.KEY_KP_HEXADECIMAL
/** 逻辑键码 KP LEFTBRACE，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export const KEY_KP_LEFTBRACE: number = Raw.KEY_KP_LEFTBRACE
/** 逻辑键码 KP LEFTPAREN，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export const KEY_KP_LEFTPAREN: number = Raw.KEY_KP_LEFTPAREN
/** 逻辑键码 KP LESS，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export const KEY_KP_LESS: number = Raw.KEY_KP_LESS
/** 逻辑键码 KP MEMADD，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export const KEY_KP_MEMADD: number = Raw.KEY_KP_MEMADD
/** 逻辑键码 KP MEMCLEAR，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export const KEY_KP_MEMCLEAR: number = Raw.KEY_KP_MEMCLEAR
/** 逻辑键码 KP MEMDIVIDE，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export const KEY_KP_MEMDIVIDE: number = Raw.KEY_KP_MEMDIVIDE
/** 逻辑键码 KP MEMMULTIPLY，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export const KEY_KP_MEMMULTIPLY: number = Raw.KEY_KP_MEMMULTIPLY
/** 逻辑键码 KP MEMRECALL，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export const KEY_KP_MEMRECALL: number = Raw.KEY_KP_MEMRECALL
/** 逻辑键码 KP MEMSTORE，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export const KEY_KP_MEMSTORE: number = Raw.KEY_KP_MEMSTORE
/** 逻辑键码 KP MEMSUBTRACT，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export const KEY_KP_MEMSUBTRACT: number = Raw.KEY_KP_MEMSUBTRACT
/** 逻辑键码 KP OCTAL，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export const KEY_KP_OCTAL: number = Raw.KEY_KP_OCTAL
/** 逻辑键码 KP PERCENT，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export const KEY_KP_PERCENT: number = Raw.KEY_KP_PERCENT
/** 逻辑键码 KP PLUSMINUS，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export const KEY_KP_PLUSMINUS: number = Raw.KEY_KP_PLUSMINUS
/** 逻辑键码 KP POWER，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export const KEY_KP_POWER: number = Raw.KEY_KP_POWER
/** 逻辑键码 KP RIGHTBRACE，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export const KEY_KP_RIGHTBRACE: number = Raw.KEY_KP_RIGHTBRACE
/** 逻辑键码 KP RIGHTPAREN，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export const KEY_KP_RIGHTPAREN: number = Raw.KEY_KP_RIGHTPAREN
/** 逻辑键码 KP SPACE，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export const KEY_KP_SPACE: number = Raw.KEY_KP_SPACE
/** 逻辑键码 KP TAB，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export const KEY_KP_TAB: number = Raw.KEY_KP_TAB
/** 逻辑键码 KP VERTICALBAR，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export const KEY_KP_VERTICALBAR: number = Raw.KEY_KP_VERTICALBAR
/** 逻辑键码 KP XOR，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export const KEY_KP_XOR: number = Raw.KEY_KP_XOR
/** 逻辑键码 LEFTBRACKET，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export const KEY_LEFTBRACKET: number = Raw.KEY_LEFTBRACKET
/** 逻辑键码 LEFTPAREN，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export const KEY_LEFTPAREN: number = Raw.KEY_LEFTPAREN
/** 逻辑键码 LESS，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export const KEY_LESS: number = Raw.KEY_LESS
/** 逻辑键码 MAIL，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export const KEY_MAIL: number = Raw.KEY_MAIL
/** 逻辑键码 MEDIASELECT，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export const KEY_MEDIASELECT: number = Raw.KEY_MEDIASELECT
/** 逻辑键码 MENU，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export const KEY_MENU: number = Raw.KEY_MENU
/** 逻辑键码 MINUS，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export const KEY_MINUS: number = Raw.KEY_MINUS
/** 逻辑键码 MODE，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export const KEY_MODE: number = Raw.KEY_MODE
/** 逻辑键码 MUTE，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export const KEY_MUTE: number = Raw.KEY_MUTE
/** 逻辑键码 OPER，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export const KEY_OPER: number = Raw.KEY_OPER
/** 逻辑键码 OUT，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export const KEY_OUT: number = Raw.KEY_OUT
/** 逻辑键码 PASTE，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export const KEY_PASTE: number = Raw.KEY_PASTE
/** 逻辑键码 PERCENT，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export const KEY_PERCENT: number = Raw.KEY_PERCENT
/** 逻辑键码 PERIOD，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export const KEY_PERIOD: number = Raw.KEY_PERIOD
/** 逻辑键码 PLUS，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export const KEY_PLUS: number = Raw.KEY_PLUS
/** 逻辑键码 POWER，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export const KEY_POWER: number = Raw.KEY_POWER
/** 逻辑键码 PRIOR，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export const KEY_PRIOR: number = Raw.KEY_PRIOR
/** 逻辑键码 QUESTION，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export const KEY_QUESTION: number = Raw.KEY_QUESTION
/** 逻辑键码 QUOTE，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export const KEY_QUOTE: number = Raw.KEY_QUOTE
/** 逻辑键码 QUOTEDBL，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export const KEY_QUOTEDBL: number = Raw.KEY_QUOTEDBL
/** 逻辑键码 RIGHTBRACKET，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export const KEY_RIGHTBRACKET: number = Raw.KEY_RIGHTBRACKET
/** 逻辑键码 RIGHTPAREN，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export const KEY_RIGHTPAREN: number = Raw.KEY_RIGHTPAREN
/** 逻辑键码 SEMICOLON，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export const KEY_SEMICOLON: number = Raw.KEY_SEMICOLON
/** 逻辑键码 SEPARATOR，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export const KEY_SEPARATOR: number = Raw.KEY_SEPARATOR
/** 逻辑键码 SLASH，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export const KEY_SLASH: number = Raw.KEY_SLASH
/** 逻辑键码 SLEEP，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export const KEY_SLEEP: number = Raw.KEY_SLEEP
/** 逻辑键码 STOP，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export const KEY_STOP: number = Raw.KEY_STOP
/** 逻辑键码 SYSREQ，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export const KEY_SYSREQ: number = Raw.KEY_SYSREQ
/** 逻辑键码 THOUSANDSSEPARATOR，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export const KEY_THOUSANDSSEPARATOR: number = Raw.KEY_THOUSANDSSEPARATOR
/** 逻辑键码 UNDERSCORE，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export const KEY_UNDERSCORE: number = Raw.KEY_UNDERSCORE
/** 逻辑键码 UNDO，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export const KEY_UNDO: number = Raw.KEY_UNDO
/** 逻辑键码 VOLUMEDOWN，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export const KEY_VOLUMEDOWN: number = Raw.KEY_VOLUMEDOWN
/** 逻辑键码 VOLUMEUP，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export const KEY_VOLUMEUP: number = Raw.KEY_VOLUMEUP
/** 逻辑键码 WWW，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export const KEY_WWW: number = Raw.KEY_WWW
/** 物理键位 UNKNOWN 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export const SCANCODE_UNKNOWN: number = Raw.SCANCODE_UNKNOWN
/** 物理键位 CTRL 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export const SCANCODE_CTRL: number = Raw.SCANCODE_CTRL
/** 物理键位 SHIFT 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export const SCANCODE_SHIFT: number = Raw.SCANCODE_SHIFT
/** 物理键位 ALT 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export const SCANCODE_ALT: number = Raw.SCANCODE_ALT
/** 物理键位 GUI 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export const SCANCODE_GUI: number = Raw.SCANCODE_GUI
/** 物理键位 A 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export const SCANCODE_A: number = Raw.SCANCODE_A
/** 物理键位 B 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export const SCANCODE_B: number = Raw.SCANCODE_B
/** 物理键位 C 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export const SCANCODE_C: number = Raw.SCANCODE_C
/** 物理键位 D 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export const SCANCODE_D: number = Raw.SCANCODE_D
/** 物理键位 E 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export const SCANCODE_E: number = Raw.SCANCODE_E
/** 物理键位 F 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export const SCANCODE_F: number = Raw.SCANCODE_F
/** 物理键位 G 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export const SCANCODE_G: number = Raw.SCANCODE_G
/** 物理键位 H 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export const SCANCODE_H: number = Raw.SCANCODE_H
/** 物理键位 I 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export const SCANCODE_I: number = Raw.SCANCODE_I
/** 物理键位 J 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export const SCANCODE_J: number = Raw.SCANCODE_J
/** 物理键位 K 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export const SCANCODE_K: number = Raw.SCANCODE_K
/** 物理键位 L 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export const SCANCODE_L: number = Raw.SCANCODE_L
/** 物理键位 M 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export const SCANCODE_M: number = Raw.SCANCODE_M
/** 物理键位 N 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export const SCANCODE_N: number = Raw.SCANCODE_N
/** 物理键位 O 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export const SCANCODE_O: number = Raw.SCANCODE_O
/** 物理键位 P 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export const SCANCODE_P: number = Raw.SCANCODE_P
/** 物理键位 Q 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export const SCANCODE_Q: number = Raw.SCANCODE_Q
/** 物理键位 R 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export const SCANCODE_R: number = Raw.SCANCODE_R
/** 物理键位 S 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export const SCANCODE_S: number = Raw.SCANCODE_S
/** 物理键位 T 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export const SCANCODE_T: number = Raw.SCANCODE_T
/** 物理键位 U 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export const SCANCODE_U: number = Raw.SCANCODE_U
/** 物理键位 V 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export const SCANCODE_V: number = Raw.SCANCODE_V
/** 物理键位 W 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export const SCANCODE_W: number = Raw.SCANCODE_W
/** 物理键位 X 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export const SCANCODE_X: number = Raw.SCANCODE_X
/** 物理键位 Y 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export const SCANCODE_Y: number = Raw.SCANCODE_Y
/** 物理键位 Z 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export const SCANCODE_Z: number = Raw.SCANCODE_Z
/** 物理键位 1 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export const SCANCODE_1: number = Raw.SCANCODE_1
/** 物理键位 2 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export const SCANCODE_2: number = Raw.SCANCODE_2
/** 物理键位 3 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export const SCANCODE_3: number = Raw.SCANCODE_3
/** 物理键位 4 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export const SCANCODE_4: number = Raw.SCANCODE_4
/** 物理键位 5 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export const SCANCODE_5: number = Raw.SCANCODE_5
/** 物理键位 6 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export const SCANCODE_6: number = Raw.SCANCODE_6
/** 物理键位 7 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export const SCANCODE_7: number = Raw.SCANCODE_7
/** 物理键位 8 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export const SCANCODE_8: number = Raw.SCANCODE_8
/** 物理键位 9 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export const SCANCODE_9: number = Raw.SCANCODE_9
/** 物理键位 0 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export const SCANCODE_0: number = Raw.SCANCODE_0
/** 物理键位 RETURN 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export const SCANCODE_RETURN: number = Raw.SCANCODE_RETURN
/** 物理键位 ESCAPE 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export const SCANCODE_ESCAPE: number = Raw.SCANCODE_ESCAPE
/** 物理键位 BACKSPACE 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export const SCANCODE_BACKSPACE: number = Raw.SCANCODE_BACKSPACE
/** 物理键位 TAB 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export const SCANCODE_TAB: number = Raw.SCANCODE_TAB
/** 物理键位 SPACE 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export const SCANCODE_SPACE: number = Raw.SCANCODE_SPACE
/** 物理键位 MINUS 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export const SCANCODE_MINUS: number = Raw.SCANCODE_MINUS
/** 物理键位 EQUALS 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export const SCANCODE_EQUALS: number = Raw.SCANCODE_EQUALS
/** 物理键位 LEFTBRACKET 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export const SCANCODE_LEFTBRACKET: number = Raw.SCANCODE_LEFTBRACKET
/** 物理键位 RIGHTBRACKET 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export const SCANCODE_RIGHTBRACKET: number = Raw.SCANCODE_RIGHTBRACKET
/** 物理键位 BACKSLASH 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export const SCANCODE_BACKSLASH: number = Raw.SCANCODE_BACKSLASH
/** 物理键位 NONUSHASH 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export const SCANCODE_NONUSHASH: number = Raw.SCANCODE_NONUSHASH
/** 物理键位 SEMICOLON 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export const SCANCODE_SEMICOLON: number = Raw.SCANCODE_SEMICOLON
/** 物理键位 APOSTROPHE 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export const SCANCODE_APOSTROPHE: number = Raw.SCANCODE_APOSTROPHE
/** 物理键位 GRAVE 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export const SCANCODE_GRAVE: number = Raw.SCANCODE_GRAVE
/** 物理键位 COMMA 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export const SCANCODE_COMMA: number = Raw.SCANCODE_COMMA
/** 物理键位 PERIOD 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export const SCANCODE_PERIOD: number = Raw.SCANCODE_PERIOD
/** 物理键位 SLASH 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export const SCANCODE_SLASH: number = Raw.SCANCODE_SLASH
/** 物理键位 CAPSLOCK 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export const SCANCODE_CAPSLOCK: number = Raw.SCANCODE_CAPSLOCK
/** 物理键位 F1 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export const SCANCODE_F1: number = Raw.SCANCODE_F1
/** 物理键位 F2 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export const SCANCODE_F2: number = Raw.SCANCODE_F2
/** 物理键位 F3 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export const SCANCODE_F3: number = Raw.SCANCODE_F3
/** 物理键位 F4 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export const SCANCODE_F4: number = Raw.SCANCODE_F4
/** 物理键位 F5 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export const SCANCODE_F5: number = Raw.SCANCODE_F5
/** 物理键位 F6 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export const SCANCODE_F6: number = Raw.SCANCODE_F6
/** 物理键位 F7 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export const SCANCODE_F7: number = Raw.SCANCODE_F7
/** 物理键位 F8 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export const SCANCODE_F8: number = Raw.SCANCODE_F8
/** 物理键位 F9 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export const SCANCODE_F9: number = Raw.SCANCODE_F9
/** 物理键位 F10 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export const SCANCODE_F10: number = Raw.SCANCODE_F10
/** 物理键位 F11 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export const SCANCODE_F11: number = Raw.SCANCODE_F11
/** 物理键位 F12 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export const SCANCODE_F12: number = Raw.SCANCODE_F12
/** 物理键位 PRINTSCREEN 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export const SCANCODE_PRINTSCREEN: number = Raw.SCANCODE_PRINTSCREEN
/** 物理键位 SCROLLLOCK 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export const SCANCODE_SCROLLLOCK: number = Raw.SCANCODE_SCROLLLOCK
/** 物理键位 PAUSE 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export const SCANCODE_PAUSE: number = Raw.SCANCODE_PAUSE
/** 物理键位 INSERT 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export const SCANCODE_INSERT: number = Raw.SCANCODE_INSERT
/** 物理键位 HOME 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export const SCANCODE_HOME: number = Raw.SCANCODE_HOME
/** 物理键位 PAGEUP 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export const SCANCODE_PAGEUP: number = Raw.SCANCODE_PAGEUP
/** 物理键位 DELETE 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export const SCANCODE_DELETE: number = Raw.SCANCODE_DELETE
/** 物理键位 END 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export const SCANCODE_END: number = Raw.SCANCODE_END
/** 物理键位 PAGEDOWN 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export const SCANCODE_PAGEDOWN: number = Raw.SCANCODE_PAGEDOWN
/** 物理键位 RIGHT 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export const SCANCODE_RIGHT: number = Raw.SCANCODE_RIGHT
/** 物理键位 LEFT 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export const SCANCODE_LEFT: number = Raw.SCANCODE_LEFT
/** 物理键位 DOWN 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export const SCANCODE_DOWN: number = Raw.SCANCODE_DOWN
/** 物理键位 UP 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export const SCANCODE_UP: number = Raw.SCANCODE_UP
/** 物理键位 NUMLOCKCLEAR 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export const SCANCODE_NUMLOCKCLEAR: number = Raw.SCANCODE_NUMLOCKCLEAR
/** 物理键位 KP DIVIDE 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export const SCANCODE_KP_DIVIDE: number = Raw.SCANCODE_KP_DIVIDE
/** 物理键位 KP MULTIPLY 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export const SCANCODE_KP_MULTIPLY: number = Raw.SCANCODE_KP_MULTIPLY
/** 物理键位 KP MINUS 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export const SCANCODE_KP_MINUS: number = Raw.SCANCODE_KP_MINUS
/** 物理键位 KP PLUS 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export const SCANCODE_KP_PLUS: number = Raw.SCANCODE_KP_PLUS
/** 物理键位 KP ENTER 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export const SCANCODE_KP_ENTER: number = Raw.SCANCODE_KP_ENTER
/** 物理键位 KP 1 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export const SCANCODE_KP_1: number = Raw.SCANCODE_KP_1
/** 物理键位 KP 2 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export const SCANCODE_KP_2: number = Raw.SCANCODE_KP_2
/** 物理键位 KP 3 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export const SCANCODE_KP_3: number = Raw.SCANCODE_KP_3
/** 物理键位 KP 4 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export const SCANCODE_KP_4: number = Raw.SCANCODE_KP_4
/** 物理键位 KP 5 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export const SCANCODE_KP_5: number = Raw.SCANCODE_KP_5
/** 物理键位 KP 6 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export const SCANCODE_KP_6: number = Raw.SCANCODE_KP_6
/** 物理键位 KP 7 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export const SCANCODE_KP_7: number = Raw.SCANCODE_KP_7
/** 物理键位 KP 8 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export const SCANCODE_KP_8: number = Raw.SCANCODE_KP_8
/** 物理键位 KP 9 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export const SCANCODE_KP_9: number = Raw.SCANCODE_KP_9
/** 物理键位 KP 0 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export const SCANCODE_KP_0: number = Raw.SCANCODE_KP_0
/** 物理键位 KP PERIOD 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export const SCANCODE_KP_PERIOD: number = Raw.SCANCODE_KP_PERIOD
/** 物理键位 NONUSBACKSLASH 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export const SCANCODE_NONUSBACKSLASH: number = Raw.SCANCODE_NONUSBACKSLASH
/** 物理键位 APPLICATION 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export const SCANCODE_APPLICATION: number = Raw.SCANCODE_APPLICATION
/** 物理键位 POWER 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export const SCANCODE_POWER: number = Raw.SCANCODE_POWER
/** 物理键位 KP EQUALS 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export const SCANCODE_KP_EQUALS: number = Raw.SCANCODE_KP_EQUALS
/** 物理键位 F13 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export const SCANCODE_F13: number = Raw.SCANCODE_F13
/** 物理键位 F14 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export const SCANCODE_F14: number = Raw.SCANCODE_F14
/** 物理键位 F15 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export const SCANCODE_F15: number = Raw.SCANCODE_F15
/** 物理键位 F16 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export const SCANCODE_F16: number = Raw.SCANCODE_F16
/** 物理键位 F17 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export const SCANCODE_F17: number = Raw.SCANCODE_F17
/** 物理键位 F18 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export const SCANCODE_F18: number = Raw.SCANCODE_F18
/** 物理键位 F19 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export const SCANCODE_F19: number = Raw.SCANCODE_F19
/** 物理键位 F20 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export const SCANCODE_F20: number = Raw.SCANCODE_F20
/** 物理键位 F21 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export const SCANCODE_F21: number = Raw.SCANCODE_F21
/** 物理键位 F22 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export const SCANCODE_F22: number = Raw.SCANCODE_F22
/** 物理键位 F23 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export const SCANCODE_F23: number = Raw.SCANCODE_F23
/** 物理键位 F24 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export const SCANCODE_F24: number = Raw.SCANCODE_F24
/** 物理键位 EXECUTE 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export const SCANCODE_EXECUTE: number = Raw.SCANCODE_EXECUTE
/** 物理键位 HELP 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export const SCANCODE_HELP: number = Raw.SCANCODE_HELP
/** 物理键位 MENU 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export const SCANCODE_MENU: number = Raw.SCANCODE_MENU
/** 物理键位 SELECT 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export const SCANCODE_SELECT: number = Raw.SCANCODE_SELECT
/** 物理键位 STOP 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export const SCANCODE_STOP: number = Raw.SCANCODE_STOP
/** 物理键位 AGAIN 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export const SCANCODE_AGAIN: number = Raw.SCANCODE_AGAIN
/** 物理键位 UNDO 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export const SCANCODE_UNDO: number = Raw.SCANCODE_UNDO
/** 物理键位 CUT 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export const SCANCODE_CUT: number = Raw.SCANCODE_CUT
/** 物理键位 COPY 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export const SCANCODE_COPY: number = Raw.SCANCODE_COPY
/** 物理键位 PASTE 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export const SCANCODE_PASTE: number = Raw.SCANCODE_PASTE
/** 物理键位 FIND 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export const SCANCODE_FIND: number = Raw.SCANCODE_FIND
/** 物理键位 MUTE 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export const SCANCODE_MUTE: number = Raw.SCANCODE_MUTE
/** 物理键位 VOLUMEUP 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export const SCANCODE_VOLUMEUP: number = Raw.SCANCODE_VOLUMEUP
/** 物理键位 VOLUMEDOWN 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export const SCANCODE_VOLUMEDOWN: number = Raw.SCANCODE_VOLUMEDOWN
/** 物理键位 KP COMMA 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export const SCANCODE_KP_COMMA: number = Raw.SCANCODE_KP_COMMA
/** 物理键位 KP EQUALSAS400 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export const SCANCODE_KP_EQUALSAS400: number = Raw.SCANCODE_KP_EQUALSAS400
/** 物理键位 INTERNATIONAL1 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export const SCANCODE_INTERNATIONAL1: number = Raw.SCANCODE_INTERNATIONAL1
/** 物理键位 INTERNATIONAL2 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export const SCANCODE_INTERNATIONAL2: number = Raw.SCANCODE_INTERNATIONAL2
/** 物理键位 INTERNATIONAL3 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export const SCANCODE_INTERNATIONAL3: number = Raw.SCANCODE_INTERNATIONAL3
/** 物理键位 INTERNATIONAL4 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export const SCANCODE_INTERNATIONAL4: number = Raw.SCANCODE_INTERNATIONAL4
/** 物理键位 INTERNATIONAL5 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export const SCANCODE_INTERNATIONAL5: number = Raw.SCANCODE_INTERNATIONAL5
/** 物理键位 INTERNATIONAL6 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export const SCANCODE_INTERNATIONAL6: number = Raw.SCANCODE_INTERNATIONAL6
/** 物理键位 INTERNATIONAL7 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export const SCANCODE_INTERNATIONAL7: number = Raw.SCANCODE_INTERNATIONAL7
/** 物理键位 INTERNATIONAL8 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export const SCANCODE_INTERNATIONAL8: number = Raw.SCANCODE_INTERNATIONAL8
/** 物理键位 INTERNATIONAL9 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export const SCANCODE_INTERNATIONAL9: number = Raw.SCANCODE_INTERNATIONAL9
/** 物理键位 LANG1 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export const SCANCODE_LANG1: number = Raw.SCANCODE_LANG1
/** 物理键位 LANG2 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export const SCANCODE_LANG2: number = Raw.SCANCODE_LANG2
/** 物理键位 LANG3 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export const SCANCODE_LANG3: number = Raw.SCANCODE_LANG3
/** 物理键位 LANG4 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export const SCANCODE_LANG4: number = Raw.SCANCODE_LANG4
/** 物理键位 LANG5 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export const SCANCODE_LANG5: number = Raw.SCANCODE_LANG5
/** 物理键位 LANG6 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export const SCANCODE_LANG6: number = Raw.SCANCODE_LANG6
/** 物理键位 LANG7 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export const SCANCODE_LANG7: number = Raw.SCANCODE_LANG7
/** 物理键位 LANG8 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export const SCANCODE_LANG8: number = Raw.SCANCODE_LANG8
/** 物理键位 LANG9 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export const SCANCODE_LANG9: number = Raw.SCANCODE_LANG9
/** 物理键位 ALTERASE 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export const SCANCODE_ALTERASE: number = Raw.SCANCODE_ALTERASE
/** 物理键位 SYSREQ 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export const SCANCODE_SYSREQ: number = Raw.SCANCODE_SYSREQ
/** 物理键位 CANCEL 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export const SCANCODE_CANCEL: number = Raw.SCANCODE_CANCEL
/** 物理键位 CLEAR 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export const SCANCODE_CLEAR: number = Raw.SCANCODE_CLEAR
/** 物理键位 PRIOR 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export const SCANCODE_PRIOR: number = Raw.SCANCODE_PRIOR
/** 物理键位 RETURN2 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export const SCANCODE_RETURN2: number = Raw.SCANCODE_RETURN2
/** 物理键位 SEPARATOR 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export const SCANCODE_SEPARATOR: number = Raw.SCANCODE_SEPARATOR
/** 物理键位 OUT 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export const SCANCODE_OUT: number = Raw.SCANCODE_OUT
/** 物理键位 OPER 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export const SCANCODE_OPER: number = Raw.SCANCODE_OPER
/** 物理键位 CLEARAGAIN 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export const SCANCODE_CLEARAGAIN: number = Raw.SCANCODE_CLEARAGAIN
/** 物理键位 CRSEL 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export const SCANCODE_CRSEL: number = Raw.SCANCODE_CRSEL
/** 物理键位 EXSEL 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export const SCANCODE_EXSEL: number = Raw.SCANCODE_EXSEL
/** 物理键位 KP 00 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export const SCANCODE_KP_00: number = Raw.SCANCODE_KP_00
/** 物理键位 KP 000 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export const SCANCODE_KP_000: number = Raw.SCANCODE_KP_000
/** 物理键位 THOUSANDSSEPARATOR 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export const SCANCODE_THOUSANDSSEPARATOR: number = Raw.SCANCODE_THOUSANDSSEPARATOR
/** 物理键位 DECIMALSEPARATOR 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export const SCANCODE_DECIMALSEPARATOR: number = Raw.SCANCODE_DECIMALSEPARATOR
/** 物理键位 CURRENCYUNIT 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export const SCANCODE_CURRENCYUNIT: number = Raw.SCANCODE_CURRENCYUNIT
/** 物理键位 CURRENCYSUBUNIT 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export const SCANCODE_CURRENCYSUBUNIT: number = Raw.SCANCODE_CURRENCYSUBUNIT
/** 物理键位 KP LEFTPAREN 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export const SCANCODE_KP_LEFTPAREN: number = Raw.SCANCODE_KP_LEFTPAREN
/** 物理键位 KP RIGHTPAREN 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export const SCANCODE_KP_RIGHTPAREN: number = Raw.SCANCODE_KP_RIGHTPAREN
/** 物理键位 KP LEFTBRACE 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export const SCANCODE_KP_LEFTBRACE: number = Raw.SCANCODE_KP_LEFTBRACE
/** 物理键位 KP RIGHTBRACE 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export const SCANCODE_KP_RIGHTBRACE: number = Raw.SCANCODE_KP_RIGHTBRACE
/** 物理键位 KP TAB 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export const SCANCODE_KP_TAB: number = Raw.SCANCODE_KP_TAB
/** 物理键位 KP BACKSPACE 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export const SCANCODE_KP_BACKSPACE: number = Raw.SCANCODE_KP_BACKSPACE
/** 物理键位 KP A 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export const SCANCODE_KP_A: number = Raw.SCANCODE_KP_A
/** 物理键位 KP B 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export const SCANCODE_KP_B: number = Raw.SCANCODE_KP_B
/** 物理键位 KP C 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export const SCANCODE_KP_C: number = Raw.SCANCODE_KP_C
/** 物理键位 KP D 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export const SCANCODE_KP_D: number = Raw.SCANCODE_KP_D
/** 物理键位 KP E 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export const SCANCODE_KP_E: number = Raw.SCANCODE_KP_E
/** 物理键位 KP F 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export const SCANCODE_KP_F: number = Raw.SCANCODE_KP_F
/** 物理键位 KP XOR 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export const SCANCODE_KP_XOR: number = Raw.SCANCODE_KP_XOR
/** 物理键位 KP POWER 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export const SCANCODE_KP_POWER: number = Raw.SCANCODE_KP_POWER
/** 物理键位 KP PERCENT 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export const SCANCODE_KP_PERCENT: number = Raw.SCANCODE_KP_PERCENT
/** 物理键位 KP LESS 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export const SCANCODE_KP_LESS: number = Raw.SCANCODE_KP_LESS
/** 物理键位 KP GREATER 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export const SCANCODE_KP_GREATER: number = Raw.SCANCODE_KP_GREATER
/** 物理键位 KP AMPERSAND 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export const SCANCODE_KP_AMPERSAND: number = Raw.SCANCODE_KP_AMPERSAND
/** 物理键位 KP DBLAMPERSAND 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export const SCANCODE_KP_DBLAMPERSAND: number = Raw.SCANCODE_KP_DBLAMPERSAND
/** 物理键位 KP VERTICALBAR 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export const SCANCODE_KP_VERTICALBAR: number = Raw.SCANCODE_KP_VERTICALBAR
/** 物理键位 KP DBLVERTICALBAR 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export const SCANCODE_KP_DBLVERTICALBAR: number = Raw.SCANCODE_KP_DBLVERTICALBAR
/** 物理键位 KP COLON 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export const SCANCODE_KP_COLON: number = Raw.SCANCODE_KP_COLON
/** 物理键位 KP HASH 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export const SCANCODE_KP_HASH: number = Raw.SCANCODE_KP_HASH
/** 物理键位 KP SPACE 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export const SCANCODE_KP_SPACE: number = Raw.SCANCODE_KP_SPACE
/** 物理键位 KP AT 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export const SCANCODE_KP_AT: number = Raw.SCANCODE_KP_AT
/** 物理键位 KP EXCLAM 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export const SCANCODE_KP_EXCLAM: number = Raw.SCANCODE_KP_EXCLAM
/** 物理键位 KP MEMSTORE 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export const SCANCODE_KP_MEMSTORE: number = Raw.SCANCODE_KP_MEMSTORE
/** 物理键位 KP MEMRECALL 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export const SCANCODE_KP_MEMRECALL: number = Raw.SCANCODE_KP_MEMRECALL
/** 物理键位 KP MEMCLEAR 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export const SCANCODE_KP_MEMCLEAR: number = Raw.SCANCODE_KP_MEMCLEAR
/** 物理键位 KP MEMADD 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export const SCANCODE_KP_MEMADD: number = Raw.SCANCODE_KP_MEMADD
/** 物理键位 KP MEMSUBTRACT 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export const SCANCODE_KP_MEMSUBTRACT: number = Raw.SCANCODE_KP_MEMSUBTRACT
/** 物理键位 KP MEMMULTIPLY 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export const SCANCODE_KP_MEMMULTIPLY: number = Raw.SCANCODE_KP_MEMMULTIPLY
/** 物理键位 KP MEMDIVIDE 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export const SCANCODE_KP_MEMDIVIDE: number = Raw.SCANCODE_KP_MEMDIVIDE
/** 物理键位 KP PLUSMINUS 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export const SCANCODE_KP_PLUSMINUS: number = Raw.SCANCODE_KP_PLUSMINUS
/** 物理键位 KP CLEAR 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export const SCANCODE_KP_CLEAR: number = Raw.SCANCODE_KP_CLEAR
/** 物理键位 KP CLEARENTRY 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export const SCANCODE_KP_CLEARENTRY: number = Raw.SCANCODE_KP_CLEARENTRY
/** 物理键位 KP BINARY 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export const SCANCODE_KP_BINARY: number = Raw.SCANCODE_KP_BINARY
/** 物理键位 KP OCTAL 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export const SCANCODE_KP_OCTAL: number = Raw.SCANCODE_KP_OCTAL
/** 物理键位 KP DECIMAL 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export const SCANCODE_KP_DECIMAL: number = Raw.SCANCODE_KP_DECIMAL
/** 物理键位 KP HEXADECIMAL 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export const SCANCODE_KP_HEXADECIMAL: number = Raw.SCANCODE_KP_HEXADECIMAL
/** 物理键位 LCTRL 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export const SCANCODE_LCTRL: number = Raw.SCANCODE_LCTRL
/** 物理键位 LSHIFT 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export const SCANCODE_LSHIFT: number = Raw.SCANCODE_LSHIFT
/** 物理键位 LALT 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export const SCANCODE_LALT: number = Raw.SCANCODE_LALT
/** 物理键位 LGUI 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export const SCANCODE_LGUI: number = Raw.SCANCODE_LGUI
/** 物理键位 RCTRL 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export const SCANCODE_RCTRL: number = Raw.SCANCODE_RCTRL
/** 物理键位 RSHIFT 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export const SCANCODE_RSHIFT: number = Raw.SCANCODE_RSHIFT
/** 物理键位 RALT 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export const SCANCODE_RALT: number = Raw.SCANCODE_RALT
/** 物理键位 RGUI 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export const SCANCODE_RGUI: number = Raw.SCANCODE_RGUI
/** 物理键位 MODE 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export const SCANCODE_MODE: number = Raw.SCANCODE_MODE
/** 物理键位 AUDIONEXT 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export const SCANCODE_AUDIONEXT: number = Raw.SCANCODE_AUDIONEXT
/** 物理键位 AUDIOPREV 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export const SCANCODE_AUDIOPREV: number = Raw.SCANCODE_AUDIOPREV
/** 物理键位 AUDIOSTOP 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export const SCANCODE_AUDIOSTOP: number = Raw.SCANCODE_AUDIOSTOP
/** 物理键位 AUDIOPLAY 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export const SCANCODE_AUDIOPLAY: number = Raw.SCANCODE_AUDIOPLAY
/** 物理键位 AUDIOMUTE 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export const SCANCODE_AUDIOMUTE: number = Raw.SCANCODE_AUDIOMUTE
/** 物理键位 MEDIASELECT 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export const SCANCODE_MEDIASELECT: number = Raw.SCANCODE_MEDIASELECT
/** 物理键位 WWW 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export const SCANCODE_WWW: number = Raw.SCANCODE_WWW
/** 物理键位 MAIL 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export const SCANCODE_MAIL: number = Raw.SCANCODE_MAIL
/** 物理键位 CALCULATOR 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export const SCANCODE_CALCULATOR: number = Raw.SCANCODE_CALCULATOR
/** 物理键位 COMPUTER 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export const SCANCODE_COMPUTER: number = Raw.SCANCODE_COMPUTER
/** 物理键位 AC SEARCH 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export const SCANCODE_AC_SEARCH: number = Raw.SCANCODE_AC_SEARCH
/** 物理键位 AC HOME 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export const SCANCODE_AC_HOME: number = Raw.SCANCODE_AC_HOME
/** 物理键位 AC BACK 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export const SCANCODE_AC_BACK: number = Raw.SCANCODE_AC_BACK
/** 物理键位 AC FORWARD 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export const SCANCODE_AC_FORWARD: number = Raw.SCANCODE_AC_FORWARD
/** 物理键位 AC STOP 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export const SCANCODE_AC_STOP: number = Raw.SCANCODE_AC_STOP
/** 物理键位 AC REFRESH 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export const SCANCODE_AC_REFRESH: number = Raw.SCANCODE_AC_REFRESH
/** 物理键位 AC BOOKMARKS 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export const SCANCODE_AC_BOOKMARKS: number = Raw.SCANCODE_AC_BOOKMARKS
/** 物理键位 BRIGHTNESSDOWN 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export const SCANCODE_BRIGHTNESSDOWN: number = Raw.SCANCODE_BRIGHTNESSDOWN
/** 物理键位 BRIGHTNESSUP 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export const SCANCODE_BRIGHTNESSUP: number = Raw.SCANCODE_BRIGHTNESSUP
/** 物理键位 DISPLAYSWITCH 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export const SCANCODE_DISPLAYSWITCH: number = Raw.SCANCODE_DISPLAYSWITCH
/** 物理键位 KBDILLUMTOGGLE 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export const SCANCODE_KBDILLUMTOGGLE: number = Raw.SCANCODE_KBDILLUMTOGGLE
/** 物理键位 KBDILLUMDOWN 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export const SCANCODE_KBDILLUMDOWN: number = Raw.SCANCODE_KBDILLUMDOWN
/** 物理键位 KBDILLUMUP 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export const SCANCODE_KBDILLUMUP: number = Raw.SCANCODE_KBDILLUMUP
/** 物理键位 EJECT 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export const SCANCODE_EJECT: number = Raw.SCANCODE_EJECT
/** 物理键位 SLEEP 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export const SCANCODE_SLEEP: number = Raw.SCANCODE_SLEEP
/** 物理键位 APP1 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export const SCANCODE_APP1: number = Raw.SCANCODE_APP1
/** 物理键位 APP2 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export const SCANCODE_APP2: number = Raw.SCANCODE_APP2
/** HatPosition 枚举中的 CENTER 取值。 */
export const HAT_CENTER: number = Raw.HAT_CENTER
/** HatPosition 枚举中的 UP 取值。 */
export const HAT_UP: number = Raw.HAT_UP
/** HatPosition 枚举中的 RIGHT 取值。 */
export const HAT_RIGHT: number = Raw.HAT_RIGHT
/** HatPosition 枚举中的 DOWN 取值。 */
export const HAT_DOWN: number = Raw.HAT_DOWN
/** HatPosition 枚举中的 LEFT 取值。 */
export const HAT_LEFT: number = Raw.HAT_LEFT
/** 手柄输入标识 BUTTON A，用于查询 JoystickState。 */
export const CONTROLLER_BUTTON_A: number = Raw.CONTROLLER_BUTTON_A
/** 手柄输入标识 BUTTON B，用于查询 JoystickState。 */
export const CONTROLLER_BUTTON_B: number = Raw.CONTROLLER_BUTTON_B
/** 手柄输入标识 BUTTON X，用于查询 JoystickState。 */
export const CONTROLLER_BUTTON_X: number = Raw.CONTROLLER_BUTTON_X
/** 手柄输入标识 BUTTON Y，用于查询 JoystickState。 */
export const CONTROLLER_BUTTON_Y: number = Raw.CONTROLLER_BUTTON_Y
/** 手柄输入标识 BUTTON BACK，用于查询 JoystickState。 */
export const CONTROLLER_BUTTON_BACK: number = Raw.CONTROLLER_BUTTON_BACK
/** 手柄输入标识 BUTTON GUIDE，用于查询 JoystickState。 */
export const CONTROLLER_BUTTON_GUIDE: number = Raw.CONTROLLER_BUTTON_GUIDE
/** 手柄输入标识 BUTTON START，用于查询 JoystickState。 */
export const CONTROLLER_BUTTON_START: number = Raw.CONTROLLER_BUTTON_START
/** 手柄输入标识 BUTTON LEFTSTICK，用于查询 JoystickState。 */
export const CONTROLLER_BUTTON_LEFTSTICK: number = Raw.CONTROLLER_BUTTON_LEFTSTICK
/** 手柄输入标识 BUTTON RIGHTSTICK，用于查询 JoystickState。 */
export const CONTROLLER_BUTTON_RIGHTSTICK: number = Raw.CONTROLLER_BUTTON_RIGHTSTICK
/** 手柄输入标识 BUTTON LEFTSHOULDER，用于查询 JoystickState。 */
export const CONTROLLER_BUTTON_LEFTSHOULDER: number = Raw.CONTROLLER_BUTTON_LEFTSHOULDER
/** 手柄输入标识 BUTTON RIGHTSHOULDER，用于查询 JoystickState。 */
export const CONTROLLER_BUTTON_RIGHTSHOULDER: number = Raw.CONTROLLER_BUTTON_RIGHTSHOULDER
/** 手柄输入标识 BUTTON DPAD UP，用于查询 JoystickState。 */
export const CONTROLLER_BUTTON_DPAD_UP: number = Raw.CONTROLLER_BUTTON_DPAD_UP
/** 手柄输入标识 BUTTON DPAD DOWN，用于查询 JoystickState。 */
export const CONTROLLER_BUTTON_DPAD_DOWN: number = Raw.CONTROLLER_BUTTON_DPAD_DOWN
/** 手柄输入标识 BUTTON DPAD LEFT，用于查询 JoystickState。 */
export const CONTROLLER_BUTTON_DPAD_LEFT: number = Raw.CONTROLLER_BUTTON_DPAD_LEFT
/** 手柄输入标识 BUTTON DPAD RIGHT，用于查询 JoystickState。 */
export const CONTROLLER_BUTTON_DPAD_RIGHT: number = Raw.CONTROLLER_BUTTON_DPAD_RIGHT
/** 手柄输入标识 AXIS LEFTX，用于查询 JoystickState。 */
export const CONTROLLER_AXIS_LEFTX: number = Raw.CONTROLLER_AXIS_LEFTX
/** 手柄输入标识 AXIS LEFTY，用于查询 JoystickState。 */
export const CONTROLLER_AXIS_LEFTY: number = Raw.CONTROLLER_AXIS_LEFTY
/** 手柄输入标识 AXIS RIGHTX，用于查询 JoystickState。 */
export const CONTROLLER_AXIS_RIGHTX: number = Raw.CONTROLLER_AXIS_RIGHTX
/** 手柄输入标识 AXIS RIGHTY，用于查询 JoystickState。 */
export const CONTROLLER_AXIS_RIGHTY: number = Raw.CONTROLLER_AXIS_RIGHTY
/** 手柄输入标识 AXIS TRIGGERLEFT，用于查询 JoystickState。 */
export const CONTROLLER_AXIS_TRIGGERLEFT: number = Raw.CONTROLLER_AXIS_TRIGGERLEFT
/** 手柄输入标识 AXIS TRIGGERRIGHT，用于查询 JoystickState。 */
export const CONTROLLER_AXIS_TRIGGERRIGHT: number = Raw.CONTROLLER_AXIS_TRIGGERRIGHT
/** JSONValueType 枚举中的 NULL 取值。 */
export const JSON_NULL: number = Raw.JSON_NULL
/** JSONValueType 枚举中的 BOOL 取值。 */
export const JSON_BOOL: number = Raw.JSON_BOOL
/** JSONValueType 枚举中的 NUMBER 取值。 */
export const JSON_NUMBER: number = Raw.JSON_NUMBER
/** JSONValueType 枚举中的 STRING 取值。 */
export const JSON_STRING: number = Raw.JSON_STRING
/** JSONValueType 枚举中的 ARRAY 取值。 */
export const JSON_ARRAY: number = Raw.JSON_ARRAY
/** JSONValueType 枚举中的 OBJECT 取值。 */
export const JSON_OBJECT: number = Raw.JSON_OBJECT
/** JSONNumberType 枚举中的 NAN 取值。 */
export const JSONNT_NAN: number = Raw.JSONNT_NAN
/** JSONNumberType 枚举中的 INT 取值。 */
export const JSONNT_INT: number = Raw.JSONNT_INT
/** JSONNumberType 枚举中的 UINT 取值。 */
export const JSONNT_UINT: number = Raw.JSONNT_UINT
/** JSONNumberType 枚举中的 FLOAT DOUBLE 取值。 */
export const JSONNT_FLOAT_DOUBLE: number = Raw.JSONNT_FLOAT_DOUBLE
/** Serialized as "X_Positive". */
export const KAWAII_PHYSICS_BONE_FORWARD_X_POSITIVE: number =
  Raw.KAWAII_PHYSICS_BONE_FORWARD_X_POSITIVE
/** Serialized as "X_Negative". */
export const KAWAII_PHYSICS_BONE_FORWARD_X_NEGATIVE: number =
  Raw.KAWAII_PHYSICS_BONE_FORWARD_X_NEGATIVE
/** Serialized as "Y_Positive". */
export const KAWAII_PHYSICS_BONE_FORWARD_Y_POSITIVE: number =
  Raw.KAWAII_PHYSICS_BONE_FORWARD_Y_POSITIVE
/** Serialized as "Y_Negative". */
export const KAWAII_PHYSICS_BONE_FORWARD_Y_NEGATIVE: number =
  Raw.KAWAII_PHYSICS_BONE_FORWARD_Y_NEGATIVE
/** Serialized as "Z_Positive". */
export const KAWAII_PHYSICS_BONE_FORWARD_Z_POSITIVE: number =
  Raw.KAWAII_PHYSICS_BONE_FORWARD_Z_POSITIVE
/** Serialized as "Z_Negative". */
export const KAWAII_PHYSICS_BONE_FORWARD_Z_NEGATIVE: number =
  Raw.KAWAII_PHYSICS_BONE_FORWARD_Z_NEGATIVE
/** Serialized as "None". */
export const KAWAII_PHYSICS_PLANAR_CONSTRAINT_NONE: number =
  Raw.KAWAII_PHYSICS_PLANAR_CONSTRAINT_NONE
/** Serialized as "X". */
export const KAWAII_PHYSICS_PLANAR_CONSTRAINT_X: number = Raw.KAWAII_PHYSICS_PLANAR_CONSTRAINT_X
/** Serialized as "Y". */
export const KAWAII_PHYSICS_PLANAR_CONSTRAINT_Y: number = Raw.KAWAII_PHYSICS_PLANAR_CONSTRAINT_Y
/** Serialized as "Z". */
export const KAWAII_PHYSICS_PLANAR_CONSTRAINT_Z: number = Raw.KAWAII_PHYSICS_PLANAR_CONSTRAINT_Z
/** Serialized as "Outer". */
export const KAWAII_PHYSICS_SPHERICAL_LIMIT_OUTER: number = Raw.KAWAII_PHYSICS_SPHERICAL_LIMIT_OUTER
/** Serialized as "Inner". */
export const KAWAII_PHYSICS_SPHERICAL_LIMIT_INNER: number = Raw.KAWAII_PHYSICS_SPHERICAL_LIMIT_INNER
/** Serialized as "ComponentSpace". */
export const KAWAII_PHYSICS_SIMULATION_COMPONENT_SPACE: number =
  Raw.KAWAII_PHYSICS_SIMULATION_COMPONENT_SPACE
/** Serialized as "WorldSpace". */
export const KAWAII_PHYSICS_SIMULATION_WORLD_SPACE: number =
  Raw.KAWAII_PHYSICS_SIMULATION_WORLD_SPACE
/** Serialized as "BaseBoneSpace". */
export const KAWAII_PHYSICS_SIMULATION_BASE_BONE_SPACE: number =
  Raw.KAWAII_PHYSICS_SIMULATION_BASE_BONE_SPACE
/** Serialized as "Concrete". */
export const KAWAII_PHYSICS_XPBD_COMPLIANCE_CONCRETE: number =
  Raw.KAWAII_PHYSICS_XPBD_COMPLIANCE_CONCRETE
/** Serialized as "Wood". */
export const KAWAII_PHYSICS_XPBD_COMPLIANCE_WOOD: number = Raw.KAWAII_PHYSICS_XPBD_COMPLIANCE_WOOD
/** Serialized as "Leather". */
export const KAWAII_PHYSICS_XPBD_COMPLIANCE_LEATHER: number =
  Raw.KAWAII_PHYSICS_XPBD_COMPLIANCE_LEATHER
/** Serialized as "Tendon". */
export const KAWAII_PHYSICS_XPBD_COMPLIANCE_TENDON: number =
  Raw.KAWAII_PHYSICS_XPBD_COMPLIANCE_TENDON
/** Serialized as "Rubber". */
export const KAWAII_PHYSICS_XPBD_COMPLIANCE_RUBBER: number =
  Raw.KAWAII_PHYSICS_XPBD_COMPLIANCE_RUBBER
/** Serialized as "Muscle". */
export const KAWAII_PHYSICS_XPBD_COMPLIANCE_MUSCLE: number =
  Raw.KAWAII_PHYSICS_XPBD_COMPLIANCE_MUSCLE
/** Serialized as "Fat". */
export const KAWAII_PHYSICS_XPBD_COMPLIANCE_FAT: number = Raw.KAWAII_PHYSICS_XPBD_COMPLIANCE_FAT
/** Serialized as "Both". */
export const KAWAII_PHYSICS_SYNC_BONE_DIRECTION_BOTH: number =
  Raw.KAWAII_PHYSICS_SYNC_BONE_DIRECTION_BOTH
/** Serialized as "Positive". */
export const KAWAII_PHYSICS_SYNC_BONE_DIRECTION_POSITIVE: number =
  Raw.KAWAII_PHYSICS_SYNC_BONE_DIRECTION_POSITIVE
/** Serialized as "Negative". */
export const KAWAII_PHYSICS_SYNC_BONE_DIRECTION_NEGATIVE: number =
  Raw.KAWAII_PHYSICS_SYNC_BONE_DIRECTION_NEGATIVE
/** Serialized as "None". */
export const KAWAII_PHYSICS_SYNC_BONE_DIRECTION_NONE: number =
  Raw.KAWAII_PHYSICS_SYNC_BONE_DIRECTION_NONE
/** LightType 枚举中的 DIRECTIONAL 取值。 */
export const LIGHT_DIRECTIONAL: number = Raw.LIGHT_DIRECTIONAL
/** LightType 枚举中的 SPOT 取值。 */
export const LIGHT_SPOT: number = Raw.LIGHT_SPOT
/** LightType 枚举中的 POINT 取值。 */
export const LIGHT_POINT: number = Raw.LIGHT_POINT
/** LightType 枚举中的 RECT 取值。 */
export const LIGHT_RECT: number = Raw.LIGHT_RECT
/** HighlightMode 枚举中的 NEVER 取值。 */
export const HM_NEVER: number = Raw.HM_NEVER
/** HighlightMode 枚举中的 FOCUS 取值。 */
export const HM_FOCUS: number = Raw.HM_FOCUS
/** HighlightMode 枚举中的 ALWAYS 取值。 */
export const HM_ALWAYS: number = Raw.HM_ALWAYS
/** 日志级别 TRACE，用于设置记录阈值。 */
export const LOG_TRACE: number = Raw.LOG_TRACE
/** 日志级别 DEBUG，用于设置记录阈值。 */
export const LOG_DEBUG: number = Raw.LOG_DEBUG
/** 日志级别 INFO，用于设置记录阈值。 */
export const LOG_INFO: number = Raw.LOG_INFO
/** 日志级别 WARNING，用于设置记录阈值。 */
export const LOG_WARNING: number = Raw.LOG_WARNING
/** 日志级别 ERROR，用于设置记录阈值。 */
export const LOG_ERROR: number = Raw.LOG_ERROR
/** 日志级别 NONE，用于设置记录阈值。 */
export const LOG_NONE: number = Raw.LOG_NONE
/** Intersection 枚举中的 OUTSIDE 取值。 */
export const OUTSIDE: number = Raw.OUTSIDE
/** Intersection 枚举中的 INTERSECTS 取值。 */
export const INTERSECTS: number = Raw.INTERSECTS
/** Intersection 枚举中的 INSIDE 取值。 */
export const INSIDE: number = Raw.INSIDE
/** 数学常量 PI。 */
export const M_PI: number = Raw.M_PI
/** 数学常量 HALF PI。 */
export const M_HALF_PI: number = Raw.M_HALF_PI
/** 数学常量 MIN INT。 */
export const M_MIN_INT: number = Raw.M_MIN_INT
/** 数学常量 MAX INT。 */
export const M_MAX_INT: number = Raw.M_MAX_INT
/** 数学常量 MIN UNSIGNED。 */
export const M_MIN_UNSIGNED: number = Raw.M_MIN_UNSIGNED
/** 数学常量 MAX UNSIGNED。 */
export const M_MAX_UNSIGNED: number = Raw.M_MAX_UNSIGNED
/** 数学常量 EPSILON。 */
export const M_EPSILON: number = Raw.M_EPSILON
/** 数学常量 LARGE EPSILON。 */
export const M_LARGE_EPSILON: number = Raw.M_LARGE_EPSILON
/** 数学常量 MIN NEARCLIP。 */
export const M_MIN_NEARCLIP: number = Raw.M_MIN_NEARCLIP
/** 数学常量 MAX FOV。 */
export const M_MAX_FOV: number = Raw.M_MAX_FOV
/** 数学常量 LARGE VALUE。 */
export const M_LARGE_VALUE: number = Raw.M_LARGE_VALUE
/** 数学常量 INFINITY。 */
export const M_INFINITY: number = Raw.M_INFINITY
/** 数学常量 DEGTORAD。 */
export const M_DEGTORAD: number = Raw.M_DEGTORAD
/** 数学常量 DEGTORAD 2。 */
export const M_DEGTORAD_2: number = Raw.M_DEGTORAD_2
/** 数学常量 RADTODEG。 */
export const M_RADTODEG: number = Raw.M_RADTODEG
/** NVGsizeMethod 枚举中的 SIZE PIXEL 取值。 */
export const NVG_SIZE_PIXEL: number = Raw.NVG_SIZE_PIXEL
/** NVGsizeMethod 枚举中的 SIZE CHAR 取值。 */
export const NVG_SIZE_CHAR: number = Raw.NVG_SIZE_CHAR
/** NVGtextScaleMode 枚举中的 TEXT SCALE FULL 取值。 */
export const NVG_TEXT_SCALE_FULL: number = Raw.NVG_TEXT_SCALE_FULL
/** NVGtextScaleMode 枚举中的 TEXT SCALE DPR ONLY 取值。 */
export const NVG_TEXT_SCALE_DPR_ONLY: number = Raw.NVG_TEXT_SCALE_DPR_ONLY
/** NVGwinding 枚举中的 CCW 取值。 */
export const NVG_CCW: number = Raw.NVG_CCW
/** NVGwinding 枚举中的 CW 取值。 */
export const NVG_CW: number = Raw.NVG_CW
/** NVGsolidity 枚举中的 SOLID 取值。 */
export const NVG_SOLID: number = Raw.NVG_SOLID
/** NVGsolidity 枚举中的 HOLE 取值。 */
export const NVG_HOLE: number = Raw.NVG_HOLE
/** NVGlineCap 枚举中的 BUTT 取值。 */
export const NVG_BUTT: number = Raw.NVG_BUTT
/** NVGlineCap 枚举中的 ROUND 取值。 */
export const NVG_ROUND: number = Raw.NVG_ROUND
/** NVGlineCap 枚举中的 SQUARE 取值。 */
export const NVG_SQUARE: number = Raw.NVG_SQUARE
/** NVGlineCap 枚举中的 BEVEL 取值。 */
export const NVG_BEVEL: number = Raw.NVG_BEVEL
/** NVGlineCap 枚举中的 MITER 取值。 */
export const NVG_MITER: number = Raw.NVG_MITER
/** NVGalign 枚举中的 ALIGN LEFT 取值。 */
export const NVG_ALIGN_LEFT: number = Raw.NVG_ALIGN_LEFT
/** NVGalign 枚举中的 ALIGN CENTER 取值。 */
export const NVG_ALIGN_CENTER: number = Raw.NVG_ALIGN_CENTER
/** NVGalign 枚举中的 ALIGN RIGHT 取值。 */
export const NVG_ALIGN_RIGHT: number = Raw.NVG_ALIGN_RIGHT
/** NVGalign 枚举中的 ALIGN CENTER VISUAL 取值。 */
export const NVG_ALIGN_CENTER_VISUAL: number = Raw.NVG_ALIGN_CENTER_VISUAL
/** NVGalign 枚举中的 ALIGN TOP 取值。 */
export const NVG_ALIGN_TOP: number = Raw.NVG_ALIGN_TOP
/** NVGalign 枚举中的 ALIGN MIDDLE 取值。 */
export const NVG_ALIGN_MIDDLE: number = Raw.NVG_ALIGN_MIDDLE
/** NVGalign 枚举中的 ALIGN BOTTOM 取值。 */
export const NVG_ALIGN_BOTTOM: number = Raw.NVG_ALIGN_BOTTOM
/** NVGalign 枚举中的 ALIGN BASELINE 取值。 */
export const NVG_ALIGN_BASELINE: number = Raw.NVG_ALIGN_BASELINE
/** NVGblendFactor 枚举中的 ZERO 取值。 */
export const NVG_ZERO: number = Raw.NVG_ZERO
/** NVGblendFactor 枚举中的 ONE 取值。 */
export const NVG_ONE: number = Raw.NVG_ONE
/** NVGblendFactor 枚举中的 SRC COLOR 取值。 */
export const NVG_SRC_COLOR: number = Raw.NVG_SRC_COLOR
/** NVGblendFactor 枚举中的 ONE MINUS SRC COLOR 取值。 */
export const NVG_ONE_MINUS_SRC_COLOR: number = Raw.NVG_ONE_MINUS_SRC_COLOR
/** NVGblendFactor 枚举中的 DST COLOR 取值。 */
export const NVG_DST_COLOR: number = Raw.NVG_DST_COLOR
/** NVGblendFactor 枚举中的 ONE MINUS DST COLOR 取值。 */
export const NVG_ONE_MINUS_DST_COLOR: number = Raw.NVG_ONE_MINUS_DST_COLOR
/** NVGblendFactor 枚举中的 SRC ALPHA 取值。 */
export const NVG_SRC_ALPHA: number = Raw.NVG_SRC_ALPHA
/** NVGblendFactor 枚举中的 ONE MINUS SRC ALPHA 取值。 */
export const NVG_ONE_MINUS_SRC_ALPHA: number = Raw.NVG_ONE_MINUS_SRC_ALPHA
/** NVGblendFactor 枚举中的 DST ALPHA 取值。 */
export const NVG_DST_ALPHA: number = Raw.NVG_DST_ALPHA
/** NVGblendFactor 枚举中的 ONE MINUS DST ALPHA 取值。 */
export const NVG_ONE_MINUS_DST_ALPHA: number = Raw.NVG_ONE_MINUS_DST_ALPHA
/** NVGblendFactor 枚举中的 SRC ALPHA SATURATE 取值。 */
export const NVG_SRC_ALPHA_SATURATE: number = Raw.NVG_SRC_ALPHA_SATURATE
/** NVGcompositeOperation 枚举中的 SOURCE OVER 取值。 */
export const NVG_SOURCE_OVER: number = Raw.NVG_SOURCE_OVER
/** NVGcompositeOperation 枚举中的 SOURCE IN 取值。 */
export const NVG_SOURCE_IN: number = Raw.NVG_SOURCE_IN
/** NVGcompositeOperation 枚举中的 SOURCE OUT 取值。 */
export const NVG_SOURCE_OUT: number = Raw.NVG_SOURCE_OUT
/** NVGcompositeOperation 枚举中的 ATOP 取值。 */
export const NVG_ATOP: number = Raw.NVG_ATOP
/** NVGcompositeOperation 枚举中的 DESTINATION OVER 取值。 */
export const NVG_DESTINATION_OVER: number = Raw.NVG_DESTINATION_OVER
/** NVGcompositeOperation 枚举中的 DESTINATION IN 取值。 */
export const NVG_DESTINATION_IN: number = Raw.NVG_DESTINATION_IN
/** NVGcompositeOperation 枚举中的 DESTINATION OUT 取值。 */
export const NVG_DESTINATION_OUT: number = Raw.NVG_DESTINATION_OUT
/** NVGcompositeOperation 枚举中的 DESTINATION ATOP 取值。 */
export const NVG_DESTINATION_ATOP: number = Raw.NVG_DESTINATION_ATOP
/** NVGcompositeOperation 枚举中的 LIGHTER 取值。 */
export const NVG_LIGHTER: number = Raw.NVG_LIGHTER
/** NVGcompositeOperation 枚举中的 COPY 取值。 */
export const NVG_COPY: number = Raw.NVG_COPY
/** NVGcompositeOperation 枚举中的 XOR 取值。 */
export const NVG_XOR: number = Raw.NVG_XOR
/** NVGimageFlags 枚举中的 IMAGE GENERATE MIPMAPS 取值。 */
export const NVG_IMAGE_GENERATE_MIPMAPS: number = Raw.NVG_IMAGE_GENERATE_MIPMAPS
/** NVGimageFlags 枚举中的 IMAGE REPEATX 取值。 */
export const NVG_IMAGE_REPEATX: number = Raw.NVG_IMAGE_REPEATX
/** NVGimageFlags 枚举中的 IMAGE REPEATY 取值。 */
export const NVG_IMAGE_REPEATY: number = Raw.NVG_IMAGE_REPEATY
/** NVGimageFlags 枚举中的 IMAGE FLIPY 取值。 */
export const NVG_IMAGE_FLIPY: number = Raw.NVG_IMAGE_FLIPY
/** NVGimageFlags 枚举中的 IMAGE PREMULTIPLIED 取值。 */
export const NVG_IMAGE_PREMULTIPLIED: number = Raw.NVG_IMAGE_PREMULTIPLIED
/** NVGimageFlags 枚举中的 IMAGE NEAREST 取值。 */
export const NVG_IMAGE_NEAREST: number = Raw.NVG_IMAGE_NEAREST
/** NVGColorSpace 枚举中的 COLOR GAMMA 取值。 */
export const NVG_COLOR_GAMMA: number = Raw.NVG_COLOR_GAMMA
/** NVGColorSpace 枚举中的 COLOR LINEAR 取值。 */
export const NVG_COLOR_LINEAR: number = Raw.NVG_COLOR_LINEAR
/** NavmeshPartitionType 枚举中的 PARTITION WATERSHED 取值。 */
export const NAVMESH_PARTITION_WATERSHED: number = Raw.NAVMESH_PARTITION_WATERSHED
/** NavmeshPartitionType 枚举中的 PARTITION MONOTONE 取值。 */
export const NAVMESH_PARTITION_MONOTONE: number = Raw.NAVMESH_PARTITION_MONOTONE
/** boolean 枚举中的 AUTO SEND IDENTITY 取值。 */
export const NETWORK_AUTO_SEND_IDENTITY: boolean = Raw.NETWORK_AUTO_SEND_IDENTITY
/** 创建参与网络复制的节点或组件。 */
export const REPLICATED: number = Raw.REPLICATED
/** 只在本端创建节点或组件，不参与网络同步。 */
export const LOCAL: number = Raw.LOCAL
/** 以节点自身的坐标轴解释变换。 */
export const TS_LOCAL: number = Raw.TS_LOCAL
/** 以父节点的坐标轴解释变换。 */
export const TS_PARENT: number = Raw.TS_PARENT
/** 以世界坐标轴解释变换。 */
export const TS_WORLD: number = Raw.TS_WORLD
/** WrapMode 枚举中的 LOOP 取值。 */
export const WM_LOOP: number = Raw.WM_LOOP
/** WrapMode 枚举中的 ONCE 取值。 */
export const WM_ONCE: number = Raw.WM_ONCE
/** WrapMode 枚举中的 CLAMP 取值。 */
export const WM_CLAMP: number = Raw.WM_CLAMP
/** RayQueryLevel 枚举中的 AABB 取值。 */
export const RAY_AABB: number = Raw.RAY_AABB
/** RayQueryLevel 枚举中的 OBB 取值。 */
export const RAY_OBB: number = Raw.RAY_OBB
/** RayQueryLevel 枚举中的 TRIANGLE 取值。 */
export const RAY_TRIANGLE: number = Raw.RAY_TRIANGLE
/** RayQueryLevel 枚举中的 TRIANGLE UV 取值。 */
export const RAY_TRIANGLE_UV: number = Raw.RAY_TRIANGLE_UV
/** RayQueryLevel 枚举中的 CONVEXHULL 取值。 */
export const RAY_CONVEXHULL: number = Raw.RAY_CONVEXHULL
/** PackageIOMode 枚举中的 AUTO CLOSE 取值。 */
export const PACKAGE_AUTO_CLOSE: number = Raw.PACKAGE_AUTO_CLOSE
/** PackageIOMode 枚举中的 HOLDING 取值。 */
export const PACKAGE_HOLDING: number = Raw.PACKAGE_HOLDING
/** Maximum package iomode. */
export const MAX_PACKAGE_IOMODE: number = Raw.MAX_PACKAGE_IOMODE
/** PaintBlendMode 枚举中的 BLEND REPLACE 取值。 */
export const PAINT_BLEND_REPLACE: number = Raw.PAINT_BLEND_REPLACE
/** PaintBlendMode 枚举中的 BLEND ADD 取值。 */
export const PAINT_BLEND_ADD: number = Raw.PAINT_BLEND_ADD
/** PaintBlendMode 枚举中的 BLEND ERASE 取值。 */
export const PAINT_BLEND_ERASE: number = Raw.PAINT_BLEND_ERASE
/** AnimParamType 枚举中的 PARAM FLOAT 取值。 */
export const ANIM_PARAM_FLOAT: number = Raw.ANIM_PARAM_FLOAT
/** AnimParamType 枚举中的 PARAM INT 取值。 */
export const ANIM_PARAM_INT: number = Raw.ANIM_PARAM_INT
/** AnimParamType 枚举中的 PARAM BOOL 取值。 */
export const ANIM_PARAM_BOOL: number = Raw.ANIM_PARAM_BOOL
/** AnimParamType 枚举中的 PARAM TRIGGER 取值。 */
export const ANIM_PARAM_TRIGGER: number = Raw.ANIM_PARAM_TRIGGER
/** EmitterType 枚举中的 SPHERE 取值。 */
export const EMITTER_SPHERE: number = Raw.EMITTER_SPHERE
/** EmitterType 枚举中的 BOX 取值。 */
export const EMITTER_BOX: number = Raw.EMITTER_BOX
/** EmitterType2D 枚举中的 TYPE GRAVITY 取值。 */
export const EMITTER_TYPE_GRAVITY: number = Raw.EMITTER_TYPE_GRAVITY
/** EmitterType2D 枚举中的 TYPE RADIAL 取值。 */
export const EMITTER_TYPE_RADIAL: number = Raw.EMITTER_TYPE_RADIAL
/** RenderCommandType 枚举中的 NONE 取值。 */
export const CMD_NONE: number = Raw.CMD_NONE
/** RenderCommandType 枚举中的 CLEAR 取值。 */
export const CMD_CLEAR: number = Raw.CMD_CLEAR
/** RenderCommandType 枚举中的 SCENEPASS 取值。 */
export const CMD_SCENEPASS: number = Raw.CMD_SCENEPASS
/** RenderCommandType 枚举中的 QUAD 取值。 */
export const CMD_QUAD: number = Raw.CMD_QUAD
/** RenderCommandType 枚举中的 FORWARDLIGHTS 取值。 */
export const CMD_FORWARDLIGHTS: number = Raw.CMD_FORWARDLIGHTS
/** RenderCommandType 枚举中的 LIGHTVOLUMES 取值。 */
export const CMD_LIGHTVOLUMES: number = Raw.CMD_LIGHTVOLUMES
/** RenderCommandType 枚举中的 RENDERUI 取值。 */
export const CMD_RENDERUI: number = Raw.CMD_RENDERUI
/** RenderCommandType 枚举中的 SENDEVENT 取值。 */
export const CMD_SENDEVENT: number = Raw.CMD_SENDEVENT
/** RenderCommandType 枚举中的 GBUFFERPOSTPROCESS 取值。 */
export const CMD_GBUFFERPOSTPROCESS: number = Raw.CMD_GBUFFERPOSTPROCESS
/** RenderCommandType 枚举中的 VOLUMETRIC CLOUD 取值。 */
export const CMD_VOLUMETRIC_CLOUD: number = Raw.CMD_VOLUMETRIC_CLOUD
/** RenderCommandType 枚举中的 VOLUMETRIC CLOUD SHADOW 取值。 */
export const CMD_VOLUMETRIC_CLOUD_SHADOW: number = Raw.CMD_VOLUMETRIC_CLOUD_SHADOW
/** RenderCommandType 枚举中的 VOLUMETRIC CLOUD TEMPORAL 取值。 */
export const CMD_VOLUMETRIC_CLOUD_TEMPORAL: number = Raw.CMD_VOLUMETRIC_CLOUD_TEMPORAL
/** RenderCommandType 枚举中的 VOLUMETRIC CLOUD SKY AO 取值。 */
export const CMD_VOLUMETRIC_CLOUD_SKY_AO: number = Raw.CMD_VOLUMETRIC_CLOUD_SKY_AO
/** RenderCommandType 枚举中的 SKY ATMOSPHERE 取值。 */
export const CMD_SKY_ATMOSPHERE: number = Raw.CMD_SKY_ATMOSPHERE
/** RenderCommandType 枚举中的 SKY ATMOSPHERE VIEW 取值。 */
export const CMD_SKY_ATMOSPHERE_VIEW: number = Raw.CMD_SKY_ATMOSPHERE_VIEW
/** RenderCommandType 枚举中的 LIGHT FUNCTION 取值。 */
export const CMD_LIGHT_FUNCTION: number = Raw.CMD_LIGHT_FUNCTION
/** RenderCommandType 枚举中的 VOLUMETRIC CLOUD COMPOSE 取值。 */
export const CMD_VOLUMETRIC_CLOUD_COMPOSE: number = Raw.CMD_VOLUMETRIC_CLOUD_COMPOSE
/** RenderCommandSortMode 枚举中的 FRONTTOBACK 取值。 */
export const SORT_FRONTTOBACK: number = Raw.SORT_FRONTTOBACK
/** RenderCommandSortMode 枚举中的 BACKTOFRONT 取值。 */
export const SORT_BACKTOFRONT: number = Raw.SORT_BACKTOFRONT
/** RenderCommandRole 枚举中的 ROLE NONE 取值。 */
export const RP_ROLE_NONE: number = Raw.RP_ROLE_NONE
/** RenderCommandRole 枚举中的 ROLE TAA RESOLVE 取值。 */
export const RP_ROLE_TAA_RESOLVE: number = Raw.RP_ROLE_TAA_RESOLVE
/** RenderCommandRole 枚举中的 ROLE CAMERA MOTION 取值。 */
export const RP_ROLE_CAMERA_MOTION: number = Raw.RP_ROLE_CAMERA_MOTION
/** RenderCommandRole 枚举中的 ROLE OBJECT MOTION 取值。 */
export const RP_ROLE_OBJECT_MOTION: number = Raw.RP_ROLE_OBJECT_MOTION
/** RenderCommandRole 枚举中的 ROLE COMPUTE SSAO 取值。 */
export const RP_ROLE_COMPUTE_SSAO: number = Raw.RP_ROLE_COMPUTE_SSAO
/** RenderCommandRole 枚举中的 ROLE VDM DEPTH 取值。 */
export const RP_ROLE_VDM_DEPTH: number = Raw.RP_ROLE_VDM_DEPTH
/** RenderCommandRole 枚举中的 ROLE GBUFFER 取值。 */
export const RP_ROLE_GBUFFER: number = Raw.RP_ROLE_GBUFFER
/** RenderCommandRole 枚举中的 ROLE SCENE DEPTH HISTORY 取值。 */
export const RP_ROLE_SCENE_DEPTH_HISTORY: number = Raw.RP_ROLE_SCENE_DEPTH_HISTORY
/** RenderCommandRole 枚举中的 ROLE WATERLINE 取值。 */
export const RP_ROLE_WATERLINE: number = Raw.RP_ROLE_WATERLINE
/** RenderCommandRole 枚举中的 ROLE REFLECTION HISTORY 取值。 */
export const RP_ROLE_REFLECTION_HISTORY: number = Raw.RP_ROLE_REFLECTION_HISTORY
/** TemporalShadowContract 枚举中的 SHADOW CONTRACT NONE 取值。 */
export const TEMPORAL_SHADOW_CONTRACT_NONE: number = Raw.TEMPORAL_SHADOW_CONTRACT_NONE
/** TemporalShadowContract 枚举中的 SHADOW CONTRACT DEFERRED V1 取值。 */
export const TEMPORAL_SHADOW_CONTRACT_DEFERRED_V1: number = Raw.TEMPORAL_SHADOW_CONTRACT_DEFERRED_V1
/** RenderPathInputType 枚举中的 INPUT TEXTURE 取值。 */
export const RP_INPUT_TEXTURE: number = Raw.RP_INPUT_TEXTURE
/** RenderPathInputType 枚举中的 INPUT TEXTURE2D 取值。 */
export const RP_INPUT_TEXTURE2D: number = Raw.RP_INPUT_TEXTURE2D
/** RenderPathInputType 枚举中的 INPUT TEXTURE3D 取值。 */
export const RP_INPUT_TEXTURE3D: number = Raw.RP_INPUT_TEXTURE3D
/** RenderPathInputType 枚举中的 INPUT TEXTURECUBE 取值。 */
export const RP_INPUT_TEXTURECUBE: number = Raw.RP_INPUT_TEXTURECUBE
/** RenderPathInputType 枚举中的 INPUT TEXTURE2DARRAY 取值。 */
export const RP_INPUT_TEXTURE2DARRAY: number = Raw.RP_INPUT_TEXTURE2DARRAY
/** RenderTargetSizeMode 枚举中的 ABSOLUTE 取值。 */
export const SIZE_ABSOLUTE: number = Raw.SIZE_ABSOLUTE
/** RenderTargetSizeMode 枚举中的 VIEWPORTDIVISOR 取值。 */
export const SIZE_VIEWPORTDIVISOR: number = Raw.SIZE_VIEWPORTDIVISOR
/** RenderTargetSizeMode 枚举中的 VIEWPORTMULTIPLIER 取值。 */
export const SIZE_VIEWPORTMULTIPLIER: number = Raw.SIZE_VIEWPORTMULTIPLIER
/** TrailType 枚举中的 FACE CAMERA 取值。 */
export const TT_FACE_CAMERA: number = Raw.TT_FACE_CAMERA
/** TrailType 枚举中的 BONE 取值。 */
export const TT_BONE: number = Raw.TT_BONE
/** CollisionEventMode 枚举中的 NEVER 取值。 */
export const COLLISION_NEVER: number = Raw.COLLISION_NEVER
/** CollisionEventMode 枚举中的 ACTIVE 取值。 */
export const COLLISION_ACTIVE: number = Raw.COLLISION_ACTIVE
/** CollisionEventMode 枚举中的 ALWAYS 取值。 */
export const COLLISION_ALWAYS: number = Raw.COLLISION_ALWAYS
/** BodyType2D 枚举中的 STATIC 取值。 */
export const BT_STATIC: number = Raw.BT_STATIC
/** BodyType2D 枚举中的 KINEMATIC 取值。 */
export const BT_KINEMATIC: number = Raw.BT_KINEMATIC
/** BodyType2D 枚举中的 DYNAMIC 取值。 */
export const BT_DYNAMIC: number = Raw.BT_DYNAMIC
/** LoadMode 枚举中的 RESOURCES ONLY 取值。 */
export const LOAD_RESOURCES_ONLY: number = Raw.LOAD_RESOURCES_ONLY
/** LoadMode 枚举中的 SCENE 取值。 */
export const LOAD_SCENE: number = Raw.LOAD_SCENE
/** LoadMode 枚举中的 SCENE AND RESOURCES 取值。 */
export const LOAD_SCENE_AND_RESOURCES: number = Raw.LOAD_SCENE_AND_RESOURCES
/** First replicated id constant for Scene. */
export const FIRST_REPLICATED_ID: number = Raw.FIRST_REPLICATED_ID
/** Last replicated id constant for Scene. */
export const LAST_REPLICATED_ID: number = Raw.LAST_REPLICATED_ID
/** First local id constant for Scene. */
export const FIRST_LOCAL_ID: number = Raw.FIRST_LOCAL_ID
/** Last local id constant for Scene. */
export const LAST_LOCAL_ID: number = Raw.LAST_LOCAL_ID
/** SkyAtmosphereTransformMode 枚举中的 TOP AT WORLD ORIGIN 取值。 */
export const ATMOSPHERE_TOP_AT_WORLD_ORIGIN: number = Raw.ATMOSPHERE_TOP_AT_WORLD_ORIGIN
/** SkyAtmosphereTransformMode 枚举中的 TOP AT COMPONENT 取值。 */
export const ATMOSPHERE_TOP_AT_COMPONENT: number = Raw.ATMOSPHERE_TOP_AT_COMPONENT
/** SkyAtmosphereTransformMode 枚举中的 CENTER AT COMPONENT 取值。 */
export const ATMOSPHERE_CENTER_AT_COMPONENT: number = Raw.ATMOSPHERE_CENTER_AT_COMPONENT
/** SkyCaptureUpdateMode 枚举中的 CAPTURE MANUAL 取值。 */
export const SKY_CAPTURE_MANUAL: number = Raw.SKY_CAPTURE_MANUAL
/** SkyCaptureUpdateMode 枚举中的 CAPTURE ON CHANGE 取值。 */
export const SKY_CAPTURE_ON_CHANGE: number = Raw.SKY_CAPTURE_ON_CHANGE
/** SkyCaptureUpdateMode 枚举中的 CAPTURE CONTINUOUS 取值。 */
export const SKY_CAPTURE_CONTINUOUS: number = Raw.SKY_CAPTURE_CONTINUOUS
/** SkyCaptureSource 枚举中的 CAPTURE SKYBOX 取值。 */
export const SKY_CAPTURE_SKYBOX: number = Raw.SKY_CAPTURE_SKYBOX
/** SkyCaptureSource 枚举中的 CAPTURE ATMOSPHERE 取值。 */
export const SKY_CAPTURE_ATMOSPHERE: number = Raw.SKY_CAPTURE_ATMOSPHERE
/** SoundDistanceModel 枚举中的 LINEAR 取值。 */
export const DISTANCE_LINEAR: number = Raw.DISTANCE_LINEAR
/** SoundDistanceModel 枚举中的 INVERSE 取值。 */
export const DISTANCE_INVERSE: number = Raw.DISTANCE_INVERSE
/** SoundDistanceModel 枚举中的 EXPONENTIAL 取值。 */
export const DISTANCE_EXPONENTIAL: number = Raw.DISTANCE_EXPONENTIAL
/** SoundPanningModel 枚举中的 LINEAR 取值。 */
export const PANNING_LINEAR: number = Raw.PANNING_LINEAR
/** SoundPanningModel 枚举中的 EQUAL POWER 取值。 */
export const PANNING_EQUAL_POWER: number = Raw.PANNING_EQUAL_POWER
/** InterpolationMode 枚举中的 CURVE 取值。 */
export const BEZIER_CURVE: number = Raw.BEZIER_CURVE
/** InterpolationMode 枚举中的 ROM CURVE 取值。 */
export const CATMULL_ROM_CURVE: number = Raw.CATMULL_ROM_CURVE
/** InterpolationMode 枚举中的 CURVE 取值。 */
export const LINEAR_CURVE: number = Raw.LINEAR_CURVE
/** InterpolationMode 枚举中的 ROM FULL CURVE 取值。 */
export const CATMULL_ROM_FULL_CURVE: number = Raw.CATMULL_ROM_FULL_CURVE
/** PassLightingMode 枚举中的 UNLIT 取值。 */
export const LIGHTING_UNLIT: number = Raw.LIGHTING_UNLIT
/** PassLightingMode 枚举中的 PERVERTEX 取值。 */
export const LIGHTING_PERVERTEX: number = Raw.LIGHTING_PERVERTEX
/** PassLightingMode 枚举中的 PERPIXEL 取值。 */
export const LIGHTING_PERPIXEL: number = Raw.LIGHTING_PERPIXEL
/** TextEffect 枚举中的 NONE 取值。 */
export const TE_NONE: number = Raw.TE_NONE
/** TextEffect 枚举中的 SHADOW 取值。 */
export const TE_SHADOW: number = Raw.TE_SHADOW
/** TextEffect 枚举中的 STROKE 取值。 */
export const TE_STROKE: number = Raw.TE_STROKE
/** Orientation2D 枚举中的 ORTHOGONAL 取值。 */
export const O_ORTHOGONAL: number = Raw.O_ORTHOGONAL
/** Orientation2D 枚举中的 ISOMETRIC 取值。 */
export const O_ISOMETRIC: number = Raw.O_ISOMETRIC
/** Orientation2D 枚举中的 STAGGERED 取值。 */
export const O_STAGGERED: number = Raw.O_STAGGERED
/** Orientation2D 枚举中的 HEXAGONAL 取值。 */
export const O_HEXAGONAL: number = Raw.O_HEXAGONAL
/** TileMapLayerType2D 枚举中的 TILE LAYER 取值。 */
export const LT_TILE_LAYER: number = Raw.LT_TILE_LAYER
/** TileMapLayerType2D 枚举中的 OBJECT GROUP 取值。 */
export const LT_OBJECT_GROUP: number = Raw.LT_OBJECT_GROUP
/** TileMapLayerType2D 枚举中的 IMAGE LAYER 取值。 */
export const LT_IMAGE_LAYER: number = Raw.LT_IMAGE_LAYER
/** TileMapLayerType2D 枚举中的 INVALID 取值。 */
export const LT_INVALID: number = Raw.LT_INVALID
/** TileMapObjectType2D 枚举中的 RECTANGLE 取值。 */
export const OT_RECTANGLE: number = Raw.OT_RECTANGLE
/** TileMapObjectType2D 枚举中的 ELLIPSE 取值。 */
export const OT_ELLIPSE: number = Raw.OT_ELLIPSE
/** TileMapObjectType2D 枚举中的 POLYGON 取值。 */
export const OT_POLYGON: number = Raw.OT_POLYGON
/** TileMapObjectType2D 枚举中的 POLYLINE 取值。 */
export const OT_POLYLINE: number = Raw.OT_POLYLINE
/** TileMapObjectType2D 枚举中的 TILE 取值。 */
export const OT_TILE: number = Raw.OT_TILE
/** TileMapObjectType2D 枚举中的 INVALID 取值。 */
export const OT_INVALID: number = Raw.OT_INVALID
/** Flip horizontal constant for TileMapDefs2D. */
export const FLIP_HORIZONTAL: number = Raw.FLIP_HORIZONTAL
/** Flip vertical constant for TileMapDefs2D. */
export const FLIP_VERTICAL: number = Raw.FLIP_VERTICAL
/** Flip diagonal constant for TileMapDefs2D. */
export const FLIP_DIAGONAL: number = Raw.FLIP_DIAGONAL
/** Flip reserved constant for TileMapDefs2D. */
export const FLIP_RESERVED: number = Raw.FLIP_RESERVED
/** Flip all constant for TileMapDefs2D. */
export const FLIP_ALL: number = Raw.FLIP_ALL
/** TransportProtocol 枚举中的 SLIKENET 取值。 */
export const TRANSPORT_SLIKENET: number = Raw.TRANSPORT_SLIKENET
/** TransportProtocol 枚举中的 WEBSOCKET 取值。 */
export const TRANSPORT_WEBSOCKET: number = Raw.TRANSPORT_WEBSOCKET
/** TransportProtocol 枚举中的 KCP 取值。 */
export const TRANSPORT_KCP: number = Raw.TRANSPORT_KCP
/** FontHintLevel 枚举中的 HINT LEVEL NONE 取值。 */
export const FONT_HINT_LEVEL_NONE: number = Raw.FONT_HINT_LEVEL_NONE
/** FontHintLevel 枚举中的 HINT LEVEL LIGHT 取值。 */
export const FONT_HINT_LEVEL_LIGHT: number = Raw.FONT_HINT_LEVEL_LIGHT
/** FontHintLevel 枚举中的 HINT LEVEL NORMAL 取值。 */
export const FONT_HINT_LEVEL_NORMAL: number = Raw.FONT_HINT_LEVEL_NORMAL
/** HorizontalAlignment 枚举中的 LEFT 取值。 */
export const HA_LEFT: number = Raw.HA_LEFT
/** HorizontalAlignment 枚举中的 CENTER 取值。 */
export const HA_CENTER: number = Raw.HA_CENTER
/** HorizontalAlignment 枚举中的 RIGHT 取值。 */
export const HA_RIGHT: number = Raw.HA_RIGHT
/** HorizontalAlignment 枚举中的 CUSTOM 取值。 */
export const HA_CUSTOM: number = Raw.HA_CUSTOM
/** VerticalAlignment 枚举中的 TOP 取值。 */
export const VA_TOP: number = Raw.VA_TOP
/** VerticalAlignment 枚举中的 CENTER 取值。 */
export const VA_CENTER: number = Raw.VA_CENTER
/** VerticalAlignment 枚举中的 BOTTOM 取值。 */
export const VA_BOTTOM: number = Raw.VA_BOTTOM
/** VerticalAlignment 枚举中的 CUSTOM 取值。 */
export const VA_CUSTOM: number = Raw.VA_CUSTOM
/** Corner 枚举中的 TOPLEFT 取值。 */
export const C_TOPLEFT: number = Raw.C_TOPLEFT
/** Corner 枚举中的 TOPRIGHT 取值。 */
export const C_TOPRIGHT: number = Raw.C_TOPRIGHT
/** Corner 枚举中的 BOTTOMLEFT 取值。 */
export const C_BOTTOMLEFT: number = Raw.C_BOTTOMLEFT
/** Corner 枚举中的 BOTTOMRIGHT 取值。 */
export const C_BOTTOMRIGHT: number = Raw.C_BOTTOMRIGHT
/** Maximum uielement corners. */
export const MAX_UIELEMENT_CORNERS: number = Raw.MAX_UIELEMENT_CORNERS
/** Orientation 枚举中的 HORIZONTAL 取值。 */
export const O_HORIZONTAL: number = Raw.O_HORIZONTAL
/** Orientation 枚举中的 VERTICAL 取值。 */
export const O_VERTICAL: number = Raw.O_VERTICAL
/** FocusMode 枚举中的 NOTFOCUSABLE 取值。 */
export const FM_NOTFOCUSABLE: number = Raw.FM_NOTFOCUSABLE
/** FocusMode 枚举中的 RESETFOCUS 取值。 */
export const FM_RESETFOCUS: number = Raw.FM_RESETFOCUS
/** FocusMode 枚举中的 FOCUSABLE 取值。 */
export const FM_FOCUSABLE: number = Raw.FM_FOCUSABLE
/** FocusMode 枚举中的 FOCUSABLE DEFOCUSABLE 取值。 */
export const FM_FOCUSABLE_DEFOCUSABLE: number = Raw.FM_FOCUSABLE_DEFOCUSABLE
/** LayoutMode 枚举中的 FREE 取值。 */
export const LM_FREE: number = Raw.LM_FREE
/** LayoutMode 枚举中的 HORIZONTAL 取值。 */
export const LM_HORIZONTAL: number = Raw.LM_HORIZONTAL
/** LayoutMode 枚举中的 VERTICAL 取值。 */
export const LM_VERTICAL: number = Raw.LM_VERTICAL
/** TraversalMode 枚举中的 BREADTH FIRST 取值。 */
export const TM_BREADTH_FIRST: number = Raw.TM_BREADTH_FIRST
/** TraversalMode 枚举中的 DEPTH FIRST 取值。 */
export const TM_DEPTH_FIRST: number = Raw.TM_DEPTH_FIRST
/** Dd disabled constant for UIElement. */
export const DD_DISABLED: number = Raw.DD_DISABLED
/** Dd source constant for UIElement. */
export const DD_SOURCE: number = Raw.DD_SOURCE
/** Dd target constant for UIElement. */
export const DD_TARGET: number = Raw.DD_TARGET
/** Dd source and target constant for UIElement. */
export const DD_SOURCE_AND_TARGET: number = Raw.DD_SOURCE_AND_TARGET
/** InterpMethod 枚举中的 NONE 取值。 */
export const IM_NONE: number = Raw.IM_NONE
/** InterpMethod 枚举中的 LINEAR 取值。 */
export const IM_LINEAR: number = Raw.IM_LINEAR
/** InterpMethod 枚举中的 SPLINE 取值。 */
export const IM_SPLINE: number = Raw.IM_SPLINE
/** Variant 的 NONE 类型标识。 */
export const VAR_NONE: number = Raw.VAR_NONE
/** Variant 的 INT 类型标识。 */
export const VAR_INT: number = Raw.VAR_INT
/** Variant 的 BOOL 类型标识。 */
export const VAR_BOOL: number = Raw.VAR_BOOL
/** Variant 的 FLOAT 类型标识。 */
export const VAR_FLOAT: number = Raw.VAR_FLOAT
/** Variant 的 VECTOR2 类型标识。 */
export const VAR_VECTOR2: number = Raw.VAR_VECTOR2
/** Variant 的 VECTOR3 类型标识。 */
export const VAR_VECTOR3: number = Raw.VAR_VECTOR3
/** Variant 的 VECTOR4 类型标识。 */
export const VAR_VECTOR4: number = Raw.VAR_VECTOR4
/** Variant 的 QUATERNION 类型标识。 */
export const VAR_QUATERNION: number = Raw.VAR_QUATERNION
/** Variant 的 COLOR 类型标识。 */
export const VAR_COLOR: number = Raw.VAR_COLOR
/** Variant 的 STRING 类型标识。 */
export const VAR_STRING: number = Raw.VAR_STRING
/** Variant 的 BUFFER 类型标识。 */
export const VAR_BUFFER: number = Raw.VAR_BUFFER
/** Variant 的 VOIDPTR 类型标识。 */
export const VAR_VOIDPTR: number = Raw.VAR_VOIDPTR
/** Variant 的 RESOURCEREF 类型标识。 */
export const VAR_RESOURCEREF: number = Raw.VAR_RESOURCEREF
/** Variant 的 RESOURCEREFLIST 类型标识。 */
export const VAR_RESOURCEREFLIST: number = Raw.VAR_RESOURCEREFLIST
/** Variant 的 VARIANTVECTOR 类型标识。 */
export const VAR_VARIANTVECTOR: number = Raw.VAR_VARIANTVECTOR
/** Variant 的 VARIANTMAP 类型标识。 */
export const VAR_VARIANTMAP: number = Raw.VAR_VARIANTMAP
/** Variant 的 INTRECT 类型标识。 */
export const VAR_INTRECT: number = Raw.VAR_INTRECT
/** Variant 的 INTVECTOR2 类型标识。 */
export const VAR_INTVECTOR2: number = Raw.VAR_INTVECTOR2
/** Variant 的 PTR 类型标识。 */
export const VAR_PTR: number = Raw.VAR_PTR
/** Variant 的 MATRIX3 类型标识。 */
export const VAR_MATRIX3: number = Raw.VAR_MATRIX3
/** Variant 的 MATRIX3X4 类型标识。 */
export const VAR_MATRIX3X4: number = Raw.VAR_MATRIX3X4
/** Variant 的 MATRIX4 类型标识。 */
export const VAR_MATRIX4: number = Raw.VAR_MATRIX4
/** Variant 的 DOUBLE 类型标识。 */
export const VAR_DOUBLE: number = Raw.VAR_DOUBLE
/** Variant 的 STRINGVECTOR 类型标识。 */
export const VAR_STRINGVECTOR: number = Raw.VAR_STRINGVECTOR
/** Variant 的 RECT 类型标识。 */
export const VAR_RECT: number = Raw.VAR_RECT
/** Variant 的 INTVECTOR3 类型标识。 */
export const VAR_INTVECTOR3: number = Raw.VAR_INTVECTOR3
/** Variant 的 INT64 类型标识。 */
export const VAR_INT64: number = Raw.VAR_INT64
/** Variant 的 CUSTOM HEAP 类型标识。 */
export const VAR_CUSTOM_HEAP: number = Raw.VAR_CUSTOM_HEAP
/** Variant 的 CUSTOM STACK 类型标识。 */
export const VAR_CUSTOM_STACK: number = Raw.VAR_CUSTOM_STACK
/** Variant 的 STRINGVARIANTMAP 类型标识。 */
export const VAR_STRINGVARIANTMAP: number = Raw.VAR_STRINGVARIANTMAP
/** Maximum var types. */
export const MAX_VAR_TYPES: number = Raw.MAX_VAR_TYPES
/** VideoState 枚举中的 STOPPED 取值。 */
export const VIDEO_STOPPED: number = Raw.VIDEO_STOPPED
/** VideoState 枚举中的 PLAYING 取值。 */
export const VIDEO_PLAYING: number = Raw.VIDEO_PLAYING
/** VideoState 枚举中的 PAUSED 取值。 */
export const VIDEO_PAUSED: number = Raw.VIDEO_PAUSED
/** VideoState 枚举中的 ENDED 取值。 */
export const VIDEO_ENDED: number = Raw.VIDEO_ENDED
/** Loading succeeded */
export const VIDEO_LOAD_SUCCESS: number = Raw.VIDEO_LOAD_SUCCESS
/** Failed to create decoder (platform not supported) */
export const VIDEO_LOAD_ERROR_NO_DECODER: number = Raw.VIDEO_LOAD_ERROR_NO_DECODER
/** Source path could not be resolved */
export const VIDEO_LOAD_ERROR_SOURCE_NOT_FOUND: number = Raw.VIDEO_LOAD_ERROR_SOURCE_NOT_FOUND
/** Decoder Open() failed (unsupported codec, corrupt file, etc.) */
export const VIDEO_LOAD_ERROR_OPEN_FAILED: number = Raw.VIDEO_LOAD_ERROR_OPEN_FAILED
/** Texture initialization failed */
export const VIDEO_LOAD_ERROR_TEXTURE_FAILED: number = Raw.VIDEO_LOAD_ERROR_TEXTURE_FAILED
/** Loading was cancelled */
export const VIDEO_LOAD_ERROR_CANCELLED: number = Raw.VIDEO_LOAD_ERROR_CANCELLED
/** VolumetricCloudSkyLightingMode 枚举中的 SKY ZONE CAPTURED 取值。 */
export const CLOUD_SKY_ZONE_CAPTURED: number = Raw.CLOUD_SKY_ZONE_CAPTURED
/** VolumetricCloudSkyLightingMode 枚举中的 SKY DIRECTIONAL ONLY 取值。 */
export const CLOUD_SKY_DIRECTIONAL_ONLY: number = Raw.CLOUD_SKY_DIRECTIONAL_ONLY
/** VolumetricCloudSkyLightingMode 枚举中的 SKY AUTO 取值。 */
export const CLOUD_SKY_AUTO: number = Raw.CLOUD_SKY_AUTO
/** Supported by a walkable surface. */
export const VOXEL_CHARACTER_ON_GROUND: number = Raw.VOXEL_CHARACTER_ON_GROUND
/** Touching support that exceeds the configured maximum slope. */
export const VOXEL_CHARACTER_ON_STEEP_GROUND: number = Raw.VOXEL_CHARACTER_ON_STEEP_GROUND
/** Touching geometry without stable supporting contact. */
export const VOXEL_CHARACTER_NOT_SUPPORTED: number = Raw.VOXEL_CHARACTER_NOT_SUPPORTED
/** No supporting contact. */
export const VOXEL_CHARACTER_IN_AIR: number = Raw.VOXEL_CHARACTER_IN_AIR
/** One rotational degree of freedom around the local constraint axis. */
export const VOXEL_CONSTRAINT_HINGE: number = Raw.VOXEL_CONSTRAINT_HINGE
/** Lock all relative translation and rotation. */
export const VOXEL_CONSTRAINT_FIXED: number = Raw.VOXEL_CONSTRAINT_FIXED
/** One translational degree of freedom along the local constraint axis. */
export const VOXEL_CONSTRAINT_SLIDER: number = Raw.VOXEL_CONSTRAINT_SLIDER
/** Three-degree-of-freedom point joint for hitches and shackles. */
export const VOXEL_CONSTRAINT_BALL: number = Raw.VOXEL_CONSTRAINT_BALL
/** Trace the complete voxel occupancy hierarchy for every shadow ray. */
export const VOXEL_SHADOW_QUERY_ACCURATE: number = Raw.VOXEL_SHADOW_QUERY_ACCURATE
/** Trace the sparse hierarchy used by the default lighting path. */
export const VOXEL_SHADOW_QUERY_SPARSE: number = Raw.VOXEL_SHADOW_QUERY_SPARSE
/** Use the cheapest banded ambient shadow approximation. */
export const VOXEL_SHADOW_QUERY_SUPER_SPARSE: number = Raw.VOXEL_SHADOW_QUERY_SUPER_SPARSE
/** Voxel palette replicated constant for VoxelPhysicsWorld. */
export const VOXEL_PALETTE_REPLICATED: number = Raw.VOXEL_PALETTE_REPLICATED
/** Voxel palette local constant for VoxelPhysicsWorld. */
export const VOXEL_PALETTE_LOCAL: number = Raw.VOXEL_PALETTE_LOCAL
/** Derive collision directly from voxel occupancy. */
export const VOXEL_COLLISION_SHAPE_AUTO: number = Raw.VOXEL_COLLISION_SHAPE_AUTO
/** Use an authored analytic box. */
export const VOXEL_COLLISION_SHAPE_BOX: number = Raw.VOXEL_COLLISION_SHAPE_BOX
/** Use an authored analytic sphere. */
export const VOXEL_COLLISION_SHAPE_SPHERE: number = Raw.VOXEL_COLLISION_SHAPE_SPHERE
/** Use an authored analytic capsule. */
export const VOXEL_COLLISION_SHAPE_CAPSULE: number = Raw.VOXEL_COLLISION_SHAPE_CAPSULE
/** Use an authored analytic cylinder. */
export const VOXEL_COLLISION_SHAPE_CYLINDER: number = Raw.VOXEL_COLLISION_SHAPE_CYLINDER
/** Voxel client presentation only constant for VoxelVolume. */
export const VOXEL_CLIENT_PRESENTATION_ONLY: number = Raw.VOXEL_CLIENT_PRESENTATION_ONLY
/** Voxel client simulated constant for VoxelVolume. */
export const VOXEL_CLIENT_SIMULATED: number = Raw.VOXEL_CLIENT_SIMULATED
/** Voxel client collision proxy constant for VoxelVolume. */
export const VOXEL_CLIENT_COLLISION_PROXY: number = Raw.VOXEL_CLIENT_COLLISION_PROXY
/** WaterSurfaceStatus 枚举中的 SURFACE NO DOMAIN 取值。 */
export const WATER_SURFACE_NO_DOMAIN: number = Raw.WATER_SURFACE_NO_DOMAIN
/** WaterSurfaceStatus 枚举中的 SURFACE UNSUPPORTED 取值。 */
export const WATER_SURFACE_UNSUPPORTED: number = Raw.WATER_SURFACE_UNSUPPORTED
/** WaterSurfaceStatus 枚举中的 SURFACE INVALID 取值。 */
export const WATER_SURFACE_INVALID: number = Raw.WATER_SURFACE_INVALID
/** WaterSurfaceStatus 枚举中的 SURFACE VALID 取值。 */
export const WATER_SURFACE_VALID: number = Raw.WATER_SURFACE_VALID
/** WaterQueryStatus 枚举中的 NO DOMAIN 取值。 */
export const WATER_NO_DOMAIN: number = Raw.WATER_NO_DOMAIN
/** WaterQueryStatus 枚举中的 QUERY UNKNOWN 取值。 */
export const WATER_QUERY_UNKNOWN: number = Raw.WATER_QUERY_UNKNOWN
/** WaterQueryStatus 枚举中的 ABOVE 取值。 */
export const WATER_ABOVE: number = Raw.WATER_ABOVE
/** WaterQueryStatus 枚举中的 UNDERWATER 取值。 */
export const WATER_UNDERWATER: number = Raw.WATER_UNDERWATER
/** WindowDragMode 枚举中的 NONE 取值。 */
export const DRAG_NONE: number = Raw.DRAG_NONE
/** WindowDragMode 枚举中的 MOVE 取值。 */
export const DRAG_MOVE: number = Raw.DRAG_MOVE
/** WindowDragMode 枚举中的 RESIZE TOPLEFT 取值。 */
export const DRAG_RESIZE_TOPLEFT: number = Raw.DRAG_RESIZE_TOPLEFT
/** WindowDragMode 枚举中的 RESIZE TOP 取值。 */
export const DRAG_RESIZE_TOP: number = Raw.DRAG_RESIZE_TOP
/** WindowDragMode 枚举中的 RESIZE TOPRIGHT 取值。 */
export const DRAG_RESIZE_TOPRIGHT: number = Raw.DRAG_RESIZE_TOPRIGHT
/** WindowDragMode 枚举中的 RESIZE RIGHT 取值。 */
export const DRAG_RESIZE_RIGHT: number = Raw.DRAG_RESIZE_RIGHT
/** WindowDragMode 枚举中的 RESIZE BOTTOMRIGHT 取值。 */
export const DRAG_RESIZE_BOTTOMRIGHT: number = Raw.DRAG_RESIZE_BOTTOMRIGHT
/** WindowDragMode 枚举中的 RESIZE BOTTOM 取值。 */
export const DRAG_RESIZE_BOTTOM: number = Raw.DRAG_RESIZE_BOTTOM
/** WindowDragMode 枚举中的 RESIZE BOTTOMLEFT 取值。 */
export const DRAG_RESIZE_BOTTOMLEFT: number = Raw.DRAG_RESIZE_BOTTOMLEFT
/** WindowDragMode 枚举中的 RESIZE LEFT 取值。 */
export const DRAG_RESIZE_LEFT: number = Raw.DRAG_RESIZE_LEFT
/** YGAlign 枚举中的 YGAlignAuto 取值。 */
export const YGAlignAuto: number = Raw.YGAlignAuto
/** YGAlign 枚举中的 YGAlignFlexStart 取值。 */
export const YGAlignFlexStart: number = Raw.YGAlignFlexStart
/** YGAlign 枚举中的 YGAlignCenter 取值。 */
export const YGAlignCenter: number = Raw.YGAlignCenter
/** YGAlign 枚举中的 YGAlignFlexEnd 取值。 */
export const YGAlignFlexEnd: number = Raw.YGAlignFlexEnd
/** YGAlign 枚举中的 YGAlignStretch 取值。 */
export const YGAlignStretch: number = Raw.YGAlignStretch
/** YGAlign 枚举中的 YGAlignBaseline 取值。 */
export const YGAlignBaseline: number = Raw.YGAlignBaseline
/** YGAlign 枚举中的 YGAlignSpaceBetween 取值。 */
export const YGAlignSpaceBetween: number = Raw.YGAlignSpaceBetween
/** YGAlign 枚举中的 YGAlignSpaceAround 取值。 */
export const YGAlignSpaceAround: number = Raw.YGAlignSpaceAround
/** YGAlign 枚举中的 YGAlignSpaceEvenly 取值。 */
export const YGAlignSpaceEvenly: number = Raw.YGAlignSpaceEvenly
/** YGBoxSizing 枚举中的 YGBoxSizingBorderBox 取值。 */
export const YGBoxSizingBorderBox: number = Raw.YGBoxSizingBorderBox
/** YGBoxSizing 枚举中的 YGBoxSizingContentBox 取值。 */
export const YGBoxSizingContentBox: number = Raw.YGBoxSizingContentBox
/** YGDimension 枚举中的 YGDimensionWidth 取值。 */
export const YGDimensionWidth: number = Raw.YGDimensionWidth
/** YGDimension 枚举中的 YGDimensionHeight 取值。 */
export const YGDimensionHeight: number = Raw.YGDimensionHeight
/** YGDirection 枚举中的 YGDirectionInherit 取值。 */
export const YGDirectionInherit: number = Raw.YGDirectionInherit
/** YGDirection 枚举中的 YGDirectionLTR 取值。 */
export const YGDirectionLTR: number = Raw.YGDirectionLTR
/** YGDirection 枚举中的 YGDirectionRTL 取值。 */
export const YGDirectionRTL: number = Raw.YGDirectionRTL
/** YGDisplay 枚举中的 YGDisplayFlex 取值。 */
export const YGDisplayFlex: number = Raw.YGDisplayFlex
/** YGDisplay 枚举中的 YGDisplayNone 取值。 */
export const YGDisplayNone: number = Raw.YGDisplayNone
/** YGDisplay 枚举中的 YGDisplayContents 取值。 */
export const YGDisplayContents: number = Raw.YGDisplayContents
/** YGEdge 枚举中的 YGEdgeLeft 取值。 */
export const YGEdgeLeft: number = Raw.YGEdgeLeft
/** YGEdge 枚举中的 YGEdgeTop 取值。 */
export const YGEdgeTop: number = Raw.YGEdgeTop
/** YGEdge 枚举中的 YGEdgeRight 取值。 */
export const YGEdgeRight: number = Raw.YGEdgeRight
/** YGEdge 枚举中的 YGEdgeBottom 取值。 */
export const YGEdgeBottom: number = Raw.YGEdgeBottom
/** YGEdge 枚举中的 YGEdgeStart 取值。 */
export const YGEdgeStart: number = Raw.YGEdgeStart
/** YGEdge 枚举中的 YGEdgeEnd 取值。 */
export const YGEdgeEnd: number = Raw.YGEdgeEnd
/** YGEdge 枚举中的 YGEdgeHorizontal 取值。 */
export const YGEdgeHorizontal: number = Raw.YGEdgeHorizontal
/** YGEdge 枚举中的 YGEdgeVertical 取值。 */
export const YGEdgeVertical: number = Raw.YGEdgeVertical
/** YGEdge 枚举中的 YGEdgeAll 取值。 */
export const YGEdgeAll: number = Raw.YGEdgeAll
/** YGFlexDirection 枚举中的 YGFlexDirectionColumn 取值。 */
export const YGFlexDirectionColumn: number = Raw.YGFlexDirectionColumn
/** YGFlexDirection 枚举中的 YGFlexDirectionColumnReverse 取值。 */
export const YGFlexDirectionColumnReverse: number = Raw.YGFlexDirectionColumnReverse
/** YGFlexDirection 枚举中的 YGFlexDirectionRow 取值。 */
export const YGFlexDirectionRow: number = Raw.YGFlexDirectionRow
/** YGFlexDirection 枚举中的 YGFlexDirectionRowReverse 取值。 */
export const YGFlexDirectionRowReverse: number = Raw.YGFlexDirectionRowReverse
/** YGGutter 枚举中的 YGGutterColumn 取值。 */
export const YGGutterColumn: number = Raw.YGGutterColumn
/** YGGutter 枚举中的 YGGutterRow 取值。 */
export const YGGutterRow: number = Raw.YGGutterRow
/** YGGutter 枚举中的 YGGutterAll 取值。 */
export const YGGutterAll: number = Raw.YGGutterAll
/** YGJustify 枚举中的 YGJustifyFlexStart 取值。 */
export const YGJustifyFlexStart: number = Raw.YGJustifyFlexStart
/** YGJustify 枚举中的 YGJustifyCenter 取值。 */
export const YGJustifyCenter: number = Raw.YGJustifyCenter
/** YGJustify 枚举中的 YGJustifyFlexEnd 取值。 */
export const YGJustifyFlexEnd: number = Raw.YGJustifyFlexEnd
/** YGJustify 枚举中的 YGJustifySpaceBetween 取值。 */
export const YGJustifySpaceBetween: number = Raw.YGJustifySpaceBetween
/** YGJustify 枚举中的 YGJustifySpaceAround 取值。 */
export const YGJustifySpaceAround: number = Raw.YGJustifySpaceAround
/** YGJustify 枚举中的 YGJustifySpaceEvenly 取值。 */
export const YGJustifySpaceEvenly: number = Raw.YGJustifySpaceEvenly
/** YGMeasureMode 枚举中的 YGMeasureModeUndefined 取值。 */
export const YGMeasureModeUndefined: number = Raw.YGMeasureModeUndefined
/** YGMeasureMode 枚举中的 YGMeasureModeExactly 取值。 */
export const YGMeasureModeExactly: number = Raw.YGMeasureModeExactly
/** YGMeasureMode 枚举中的 YGMeasureModeAtMost 取值。 */
export const YGMeasureModeAtMost: number = Raw.YGMeasureModeAtMost
/** YGNodeType 枚举中的 YGNodeTypeDefault 取值。 */
export const YGNodeTypeDefault: number = Raw.YGNodeTypeDefault
/** YGNodeType 枚举中的 YGNodeTypeText 取值。 */
export const YGNodeTypeText: number = Raw.YGNodeTypeText
/** YGOverflow 枚举中的 YGOverflowVisible 取值。 */
export const YGOverflowVisible: number = Raw.YGOverflowVisible
/** YGOverflow 枚举中的 YGOverflowHidden 取值。 */
export const YGOverflowHidden: number = Raw.YGOverflowHidden
/** YGOverflow 枚举中的 YGOverflowScroll 取值。 */
export const YGOverflowScroll: number = Raw.YGOverflowScroll
/** YGPositionType 枚举中的 YGPositionTypeStatic 取值。 */
export const YGPositionTypeStatic: number = Raw.YGPositionTypeStatic
/** YGPositionType 枚举中的 YGPositionTypeRelative 取值。 */
export const YGPositionTypeRelative: number = Raw.YGPositionTypeRelative
/** YGPositionType 枚举中的 YGPositionTypeAbsolute 取值。 */
export const YGPositionTypeAbsolute: number = Raw.YGPositionTypeAbsolute
/** YGUnit 枚举中的 YGUnitUndefined 取值。 */
export const YGUnitUndefined: number = Raw.YGUnitUndefined
/** YGUnit 枚举中的 YGUnitPoint 取值。 */
export const YGUnitPoint: number = Raw.YGUnitPoint
/** YGUnit 枚举中的 YGUnitPercent 取值。 */
export const YGUnitPercent: number = Raw.YGUnitPercent
/** YGUnit 枚举中的 YGUnitAuto 取值。 */
export const YGUnitAuto: number = Raw.YGUnitAuto
/** YGUnit 枚举中的 YGUnitMaxContent 取值。 */
export const YGUnitMaxContent: number = Raw.YGUnitMaxContent
/** YGUnit 枚举中的 YGUnitFitContent 取值。 */
export const YGUnitFitContent: number = Raw.YGUnitFitContent
/** YGUnit 枚举中的 YGUnitStretch 取值。 */
export const YGUnitStretch: number = Raw.YGUnitStretch
/** YGWrap 枚举中的 YGWrapNoWrap 取值。 */
export const YGWrapNoWrap: number = Raw.YGWrapNoWrap
/** YGWrap 枚举中的 YGWrapWrap 取值。 */
export const YGWrapWrap: number = Raw.YGWrapWrap
/** YGWrap 枚举中的 YGWrapWrapReverse 取值。 */
export const YGWrapWrapReverse: number = Raw.YGWrapWrapReverse
/** AmbientSource 枚举中的 PREBAKED 取值。 */
export const AMBIENT_PREBAKED: number = Raw.AMBIENT_PREBAKED
/** AmbientSource 枚举中的 SKYBOX 取值。 */
export const AMBIENT_SKYBOX: number = Raw.AMBIENT_SKYBOX
/** AmbientSource 枚举中的 COLOR 取值。 */
export const AMBIENT_COLOR: number = Raw.AMBIENT_COLOR
/** BloomMode 枚举中的 MODE LEGACY 取值。 */
export const BLOOM_MODE_LEGACY: number = Raw.BLOOM_MODE_LEGACY
/** BloomMode 枚举中的 MODE PLUS 取值。 */
export const BLOOM_MODE_PLUS: number = Raw.BLOOM_MODE_PLUS
/** BloomMode 枚举中的 MODE UE 取值。 */
export const BLOOM_MODE_UE: number = Raw.BLOOM_MODE_UE
/** TonemapMode 枚举中的 MODE NONE 取值。 */
export const TONEMAP_MODE_NONE: number = Raw.TONEMAP_MODE_NONE
/** TonemapMode 枚举中的 MODE ACES 取值。 */
export const TONEMAP_MODE_ACES: number = Raw.TONEMAP_MODE_ACES
/** TonemapMode 枚举中的 MODE LUT 取值。 */
export const TONEMAP_MODE_LUT: number = Raw.TONEMAP_MODE_LUT
/** TonemapMode 枚举中的 MODE AGX 取值。 */
export const TONEMAP_MODE_AGX: number = Raw.TONEMAP_MODE_AGX
/** TonemapMode 枚举中的 MODE NEUTRAL 取值。 */
export const TONEMAP_MODE_NEUTRAL: number = Raw.TONEMAP_MODE_NEUTRAL
/** TonemapMode 枚举中的 MODE FILMIC 取值。 */
export const TONEMAP_MODE_FILMIC: number = Raw.TONEMAP_MODE_FILMIC
/** TonemapAgXLook 枚举中的 AGX LOOK NONE 取值。 */
export const TONEMAP_AGX_LOOK_NONE: number = Raw.TONEMAP_AGX_LOOK_NONE
/** TonemapAgXLook 枚举中的 AGX LOOK PUNCHY 取值。 */
export const TONEMAP_AGX_LOOK_PUNCHY: number = Raw.TONEMAP_AGX_LOOK_PUNCHY
/** TonemapAgXLook 枚举中的 AGX LOOK GREYSCALE 取值。 */
export const TONEMAP_AGX_LOOK_GREYSCALE: number = Raw.TONEMAP_AGX_LOOK_GREYSCALE
/** TonemapAgXLook 枚举中的 AGX LOOK VERY HIGH CONTRAST 取值。 */
export const TONEMAP_AGX_LOOK_VERY_HIGH_CONTRAST: number = Raw.TONEMAP_AGX_LOOK_VERY_HIGH_CONTRAST
/** TonemapAgXLook 枚举中的 AGX LOOK HIGH CONTRAST 取值。 */
export const TONEMAP_AGX_LOOK_HIGH_CONTRAST: number = Raw.TONEMAP_AGX_LOOK_HIGH_CONTRAST
/** TonemapAgXLook 枚举中的 AGX LOOK MEDIUM HIGH CONTRAST 取值。 */
export const TONEMAP_AGX_LOOK_MEDIUM_HIGH_CONTRAST: number =
  Raw.TONEMAP_AGX_LOOK_MEDIUM_HIGH_CONTRAST
/** TonemapAgXLook 枚举中的 AGX LOOK BASE CONTRAST 取值。 */
export const TONEMAP_AGX_LOOK_BASE_CONTRAST: number = Raw.TONEMAP_AGX_LOOK_BASE_CONTRAST
/** TonemapAgXLook 枚举中的 AGX LOOK MEDIUM LOW CONTRAST 取值。 */
export const TONEMAP_AGX_LOOK_MEDIUM_LOW_CONTRAST: number = Raw.TONEMAP_AGX_LOOK_MEDIUM_LOW_CONTRAST
/** TonemapAgXLook 枚举中的 AGX LOOK LOW CONTRAST 取值。 */
export const TONEMAP_AGX_LOOK_LOW_CONTRAST: number = Raw.TONEMAP_AGX_LOOK_LOW_CONTRAST
/** TonemapAgXLook 枚举中的 AGX LOOK VERY LOW CONTRAST 取值。 */
export const TONEMAP_AGX_LOOK_VERY_LOW_CONTRAST: number = Raw.TONEMAP_AGX_LOOK_VERY_LOW_CONTRAST
/** TemperatureType 枚举中的 WHITE BALANCE 取值。 */
export const TEMPERATURE_WHITE_BALANCE: number = Raw.TEMPERATURE_WHITE_BALANCE
/** TemperatureType 枚举中的 COLOR TEMPERATURE 取值。 */
export const TEMPERATURE_COLOR_TEMPERATURE: number = Raw.TEMPERATURE_COLOR_TEMPERATURE
