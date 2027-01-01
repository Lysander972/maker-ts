/**
 * LoopMode2D 枚举中的 DEFAULT 取值。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare const LM_DEFAULT: number;
/** LoopMode2D 枚举中的 FORCE LOOPED 取值。 */
export declare const LM_FORCE_LOOPED: number;
/** LoopMode2D 枚举中的 FORCE CLAMPED 取值。 */
export declare const LM_FORCE_CLAMPED: number;
/** 动画轨道的 POSITION 通道标记。 */
export declare const CHANNEL_POSITION: number;
/** 动画轨道的 ROTATION 通道标记。 */
export declare const CHANNEL_ROTATION: number;
/** 动画轨道的 SCALE 通道标记。 */
export declare const CHANNEL_SCALE: number;
/** AnimationBlendMode 枚举中的 LERP 取值。 */
export declare const ABM_LERP: number;
/** AnimationBlendMode 枚举中的 ADDITIVE 取值。 */
export declare const ABM_ADDITIVE: number;
/** RootMotionChannel 枚举中的 MOTION POSITION X 取值。 */
export declare const ROOT_MOTION_POSITION_X: number;
/** RootMotionChannel 枚举中的 MOTION POSITION Y 取值。 */
export declare const ROOT_MOTION_POSITION_Y: number;
/** RootMotionChannel 枚举中的 MOTION POSITION Z 取值。 */
export declare const ROOT_MOTION_POSITION_Z: number;
/** RootMotionChannel 枚举中的 MOTION ROTATION 取值。 */
export declare const ROOT_MOTION_ROTATION: number;
/** RootMotionChannel 枚举中的 MOTION DEFAULT CHANNELS 取值。 */
export declare const ROOT_MOTION_DEFAULT_CHANNELS: number;
/** RootMotionChannel 枚举中的 MOTION ALL CHANNELS 取值。 */
export declare const ROOT_MOTION_ALL_CHANNELS: number;
/** 属性的 EDIT 模式标记。 */
export declare const AM_EDIT: number;
/** 属性的 FILE 模式标记。 */
export declare const AM_FILE: number;
/** 属性的 NET 模式标记。 */
export declare const AM_NET: number;
/** 属性的 DEFAULT 模式标记。 */
export declare const AM_DEFAULT: number;
/** 属性的 LATESTDATA 模式标记。 */
export declare const AM_LATESTDATA: number;
/** 属性的 NOEDIT 模式标记。 */
export declare const AM_NOEDIT: number;
/** 属性的 NODEID 模式标记。 */
export declare const AM_NODEID: number;
/** 属性的 COMPONENTID 模式标记。 */
export declare const AM_COMPONENTID: number;
/** 属性的 NODEIDVECTOR 模式标记。 */
export declare const AM_NODEIDVECTOR: number;
/** 属性的 FILEREADONLY 模式标记。 */
export declare const AM_FILEREADONLY: number;
/** 混音总线 MASTER 的声音分类名。 */
export declare const SOUND_MASTER: string;
/** 混音总线 EFFECT 的声音分类名。 */
export declare const SOUND_EFFECT: string;
/** 混音总线 AMBIENT 的声音分类名。 */
export declare const SOUND_AMBIENT: string;
/** 混音总线 VOICE 的声音分类名。 */
export declare const SOUND_VOICE: string;
/** 混音总线 MUSIC 的声音分类名。 */
export declare const SOUND_MUSIC: string;
/** BiquadType 枚举中的 LOWPASS 取值。 */
export declare const BIQUAD_LOWPASS: number;
/** BiquadType 枚举中的 HIGHPASS 取值。 */
export declare const BIQUAD_HIGHPASS: number;
/** BiquadType 枚举中的 BANDPASS 取值。 */
export declare const BIQUAD_BANDPASS: number;
/** OscillatorWave 枚举中的 SINE 取值。 */
export declare const WAVE_SINE: number;
/** OscillatorWave 枚举中的 SAW 取值。 */
export declare const WAVE_SAW: number;
/** OscillatorWave 枚举中的 SQUARE 取值。 */
export declare const WAVE_SQUARE: number;
/** OscillatorWave 枚举中的 TRIANGLE 取值。 */
export declare const WAVE_TRIANGLE: number;
/** 视口渲染的 NONE 覆盖选项。 */
export declare const VO_NONE: number;
/** 视口渲染的 MATERIAL QUALITY 覆盖选项。 */
export declare const VO_MATERIAL_QUALITY: number;
/** 视口渲染的 DISABLE SHADOWS 覆盖选项。 */
export declare const VO_DISABLE_SHADOWS: number;
/** 视口渲染的 DISABLE OCCLUSION 覆盖选项。 */
export declare const VO_DISABLE_OCCLUSION: number;
/** 不使用对象池（默认）。 */
export declare const CASCADE_POOL_NONE: number;
/** 从对象池取用，播放完成后自动归还。 */
export declare const CASCADE_POOL_AUTO_RELEASE: number;
/** 从对象池取用，由调用方 ReleaseToPool 归还。 */
export declare const CASCADE_POOL_MANUAL_RELEASE: number;
/** 两挂点的中点不动，向两侧缩放。 */
export declare const CASCADE_TRAIL_WIDTH_FROM_CENTRE: number;
/** 第一挂点一侧不动。 */
export declare const CASCADE_TRAIL_WIDTH_FROM_FIRST: number;
/** 第二挂点一侧不动。 */
export declare const CASCADE_TRAIL_WIDTH_FROM_SECOND: number;
/** 角色控制输入中的 FORWARD 标记。 */
export declare const CTRL_FORWARD: number;
/** 角色控制输入中的 BACK 标记。 */
export declare const CTRL_BACK: number;
/** 角色控制输入中的 LEFT 标记。 */
export declare const CTRL_LEFT: number;
/** 角色控制输入中的 RIGHT 标记。 */
export declare const CTRL_RIGHT: number;
/** 角色控制输入中的 JUMP 标记。 */
export declare const CTRL_JUMP: number;
/** 角色控制输入中的 RUN 标记。 */
export declare const CTRL_RUN: number;
/** Walk speed constant for CharacterComponent. */
export declare const WALK_SPEED: number;
/** Run speed constant for CharacterComponent. */
export declare const RUN_SPEED: number;
/** Walk force constant for CharacterComponent. */
export declare const WALK_FORCE: number;
/** Move force constant for CharacterComponent. */
export declare const MOVE_FORCE: number;
/** Inair move force constant for CharacterComponent. */
export declare const INAIR_MOVE_FORCE: number;
/** Brake force constant for CharacterComponent. */
export declare const BRAKE_FORCE: number;
/** Jump force constant for CharacterComponent. */
export declare const JUMP_FORCE: number;
/** Yaw sensitivity constant for CharacterComponent. */
export declare const YAW_SENSITIVITY: number;
/** Inair threshold time constant for CharacterComponent. */
export declare const INAIR_THRESHOLD_TIME: number;
/** 碰撞层 None 的位标记。 */
export declare const CollisionLayerNone: number;
/** 碰撞层 Static 的位标记。 */
export declare const CollisionLayerStatic: number;
/** 碰撞层 Unused 的位标记。 */
export declare const CollisionLayerUnused: number;
/** 碰撞层 Character 的位标记。 */
export declare const CollisionLayerCharacter: number;
/** 碰撞层 Projectile 的位标记。 */
export declare const CollisionLayerProjectile: number;
/** 碰撞层 Platform 的位标记。 */
export declare const CollisionLayerPlatform: number;
/** 碰撞层 Trigger 的位标记。 */
export declare const CollisionLayerTrigger: number;
/** 碰撞层 Ragdoll 的位标记。 */
export declare const CollisionLayerRagdoll: number;
/** 碰撞层 Kinematic 的位标记。 */
export declare const CollisionLayerKinematic: number;
/** 碰撞层 All 的位标记。 */
export declare const CollisionLayerAll: number;
/** 用于筛选 Static 碰撞对象的位掩码。 */
export declare const CollisionMaskStatic: number;
/** 用于筛选 Character 碰撞对象的位掩码。 */
export declare const CollisionMaskCharacter: number;
/** 用于筛选 Kinematic 碰撞对象的位掩码。 */
export declare const CollisionMaskKinematic: number;
/** 用于筛选 Projectile 碰撞对象的位掩码。 */
export declare const CollisionMaskProjectile: number;
/** 用于筛选 Platform 碰撞对象的位掩码。 */
export declare const CollisionMaskPlatform: number;
/** 用于筛选 Trigger 碰撞对象的位掩码。 */
export declare const CollisionMaskTrigger: number;
/** 用于筛选 Ragdoll 碰撞对象的位掩码。 */
export declare const CollisionMaskRagdoll: number;
/** 用于筛选 Camera 碰撞对象的位掩码。 */
export declare const CollisionMaskCamera: number;
/** ShapeType 枚举中的 BOX 取值。 */
export declare const SHAPE_BOX: number;
/** ShapeType 枚举中的 SPHERE 取值。 */
export declare const SHAPE_SPHERE: number;
/** ShapeType 枚举中的 STATICPLANE 取值。 */
export declare const SHAPE_STATICPLANE: number;
/** ShapeType 枚举中的 CYLINDER 取值。 */
export declare const SHAPE_CYLINDER: number;
/** ShapeType 枚举中的 CAPSULE 取值。 */
export declare const SHAPE_CAPSULE: number;
/** ShapeType 枚举中的 CONE 取值。 */
export declare const SHAPE_CONE: number;
/** ShapeType 枚举中的 TRIANGLEMESH 取值。 */
export declare const SHAPE_TRIANGLEMESH: number;
/** ShapeType 枚举中的 CONVEXHULL 取值。 */
export declare const SHAPE_CONVEXHULL: number;
/** ShapeType 枚举中的 TERRAIN 取值。 */
export declare const SHAPE_TERRAIN: number;
/** ColorLUTFormat 枚举中的 TEXTURE3D 取值。 */
export declare const COLORLUT_TEXTURE3D: number;
/** ColorLUTFormat 枚举中的 TEXTURE2DSTRIP 取值。 */
export declare const COLORLUT_TEXTURE2DSTRIP: number;
/** AutoRemoveMode 枚举中的 DISABLED 取值。 */
export declare const REMOVE_DISABLED: number;
/** AutoRemoveMode 枚举中的 COMPONENT 取值。 */
export declare const REMOVE_COMPONENT: number;
/** AutoRemoveMode 枚举中的 NODE 取值。 */
export declare const REMOVE_NODE: number;
/** SceneSyncMode 枚举中的 SYNC DEFAULT 取值。 */
export declare const SCENE_SYNC_DEFAULT: number;
/** SceneSyncMode 枚举中的 SYNC SERVER REPLICATED 取值。 */
export declare const SCENE_SYNC_SERVER_REPLICATED: number;
/** ConstraintType 枚举中的 POINT 取值。 */
export declare const CONSTRAINT_POINT: number;
/** ConstraintType 枚举中的 HINGE 取值。 */
export declare const CONSTRAINT_HINGE: number;
/** ConstraintType 枚举中的 SLIDER 取值。 */
export declare const CONSTRAINT_SLIDER: number;
/** ConstraintType 枚举中的 CONETWIST 取值。 */
export declare const CONSTRAINT_CONETWIST: number;
/** CrowdAgentRequestedTarget 枚举中的 REQUESTEDTARGET NONE 取值。 */
export declare const CA_REQUESTEDTARGET_NONE: number;
/** CrowdAgentRequestedTarget 枚举中的 REQUESTEDTARGET POSITION 取值。 */
export declare const CA_REQUESTEDTARGET_POSITION: number;
/** CrowdAgentRequestedTarget 枚举中的 REQUESTEDTARGET VELOCITY 取值。 */
export declare const CA_REQUESTEDTARGET_VELOCITY: number;
/** CrowdAgentTargetState 枚举中的 TARGET NONE 取值。 */
export declare const CA_TARGET_NONE: number;
/** CrowdAgentTargetState 枚举中的 TARGET FAILED 取值。 */
export declare const CA_TARGET_FAILED: number;
/** CrowdAgentTargetState 枚举中的 TARGET VALID 取值。 */
export declare const CA_TARGET_VALID: number;
/** CrowdAgentTargetState 枚举中的 TARGET REQUESTING 取值。 */
export declare const CA_TARGET_REQUESTING: number;
/** CrowdAgentTargetState 枚举中的 TARGET WAITINGFORQUEUE 取值。 */
export declare const CA_TARGET_WAITINGFORQUEUE: number;
/** CrowdAgentTargetState 枚举中的 TARGET WAITINGFORPATH 取值。 */
export declare const CA_TARGET_WAITINGFORPATH: number;
/** CrowdAgentTargetState 枚举中的 TARGET VELOCITY 取值。 */
export declare const CA_TARGET_VELOCITY: number;
/** CrowdAgentState 枚举中的 STATE INVALID 取值。 */
export declare const CA_STATE_INVALID: number;
/** CrowdAgentState 枚举中的 STATE WALKING 取值。 */
export declare const CA_STATE_WALKING: number;
/** CrowdAgentState 枚举中的 STATE OFFMESH 取值。 */
export declare const CA_STATE_OFFMESH: number;
/** NavigationQuality 枚举中的 LOW 取值。 */
export declare const NAVIGATIONQUALITY_LOW: number;
/** NavigationQuality 枚举中的 MEDIUM 取值。 */
export declare const NAVIGATIONQUALITY_MEDIUM: number;
/** NavigationQuality 枚举中的 HIGH 取值。 */
export declare const NAVIGATIONQUALITY_HIGH: number;
/** NavigationPushiness 枚举中的 LOW 取值。 */
export declare const NAVIGATIONPUSHINESS_LOW: number;
/** NavigationPushiness 枚举中的 MEDIUM 取值。 */
export declare const NAVIGATIONPUSHINESS_MEDIUM: number;
/** NavigationPushiness 枚举中的 HIGH 取值。 */
export declare const NAVIGATIONPUSHINESS_HIGH: number;
/** NavigationPushiness 枚举中的 NONE 取值。 */
export declare const NAVIGATIONPUSHINESS_NONE: number;
/** CursorShape 枚举中的 NORMAL 取值。 */
export declare const CS_NORMAL: number;
/** CursorShape 枚举中的 IBEAM 取值。 */
export declare const CS_IBEAM: number;
/** CursorShape 枚举中的 CROSS 取值。 */
export declare const CS_CROSS: number;
/** CursorShape 枚举中的 RESIZEVERTICAL 取值。 */
export declare const CS_RESIZEVERTICAL: number;
/** CursorShape 枚举中的 RESIZEDIAGONAL TOPRIGHT 取值。 */
export declare const CS_RESIZEDIAGONAL_TOPRIGHT: number;
/** CursorShape 枚举中的 RESIZEHORIZONTAL 取值。 */
export declare const CS_RESIZEHORIZONTAL: number;
/** CursorShape 枚举中的 RESIZEDIAGONAL TOPLEFT 取值。 */
export declare const CS_RESIZEDIAGONAL_TOPLEFT: number;
/** CursorShape 枚举中的 RESIZE ALL 取值。 */
export declare const CS_RESIZE_ALL: number;
/** CursorShape 枚举中的 ACCEPTDROP 取值。 */
export declare const CS_ACCEPTDROP: number;
/** CursorShape 枚举中的 REJECTDROP 取值。 */
export declare const CS_REJECTDROP: number;
/** CursorShape 枚举中的 BUSY 取值。 */
export declare const CS_BUSY: number;
/** CursorShape 枚举中的 BUSY ARROW 取值。 */
export declare const CS_BUSY_ARROW: number;
/** CursorShape 枚举中的 MAX SHAPES 取值。 */
export declare const CS_MAX_SHAPES: number;
/** DBAPI 枚举中的 SQLITE 取值。 */
export declare const DBAPI_SQLITE: number;
/** DBAPI 枚举中的 ODBC 取值。 */
export declare const DBAPI_ODBC: number;
/** 调试面板的 SHOW NONE 显示选项。 */
export declare const DEBUGHUD_SHOW_NONE: number;
/** 调试面板的 SHOW STATS 显示选项。 */
export declare const DEBUGHUD_SHOW_STATS: number;
/** 调试面板的 SHOW MODE 显示选项。 */
export declare const DEBUGHUD_SHOW_MODE: number;
/** 调试面板的 SHOW PROFILER 显示选项。 */
export declare const DEBUGHUD_SHOW_PROFILER: number;
/** 调试面板的 SHOW MEMORY 显示选项。 */
export declare const DEBUGHUD_SHOW_MEMORY: number;
/** 调试面板的 SHOW EVENTPROFILER 显示选项。 */
export declare const DEBUGHUD_SHOW_EVENTPROFILER: number;
/** 调试面板的 SHOW ALL 显示选项。 */
export declare const DEBUGHUD_SHOW_ALL: number;
/** DOFQuality 枚举中的 QUALITY LOW 取值。 */
export declare const DOF_QUALITY_LOW: number;
/** DOFQuality 枚举中的 QUALITY MEDIUM 取值。 */
export declare const DOF_QUALITY_MEDIUM: number;
/** DOFQuality 枚举中的 QUALITY HIGH 取值。 */
export declare const DOF_QUALITY_HIGH: number;
/** DownloadTaskState 枚举中的 PENDING 取值。 */
export declare const DOWNLOAD_PENDING: number;
/** DownloadTaskState 枚举中的 DOWNLOADING 取值。 */
export declare const DOWNLOAD_DOWNLOADING: number;
/** DownloadTaskState 枚举中的 COMPLETED 取值。 */
export declare const DOWNLOAD_COMPLETED: number;
/** DownloadTaskState 枚举中的 FAILED 取值。 */
export declare const DOWNLOAD_FAILED: number;
/** DownloadTaskState 枚举中的 CANCELLED 取值。 */
export declare const DOWNLOAD_CANCELLED: number;
/** DownloadPriority 枚举中的 PRIORITY LOW 取值。 */
export declare const DOWNLOAD_PRIORITY_LOW: number;
/** DownloadPriority 枚举中的 PRIORITY NORMAL 取值。 */
export declare const DOWNLOAD_PRIORITY_NORMAL: number;
/** DownloadPriority 枚举中的 PRIORITY HIGH 取值。 */
export declare const DOWNLOAD_PRIORITY_HIGH: number;
/** DownloadPriority 枚举中的 PRIORITY CRITICAL 取值。 */
export declare const DOWNLOAD_PRIORITY_CRITICAL: number;
/** 筛选 GEOMETRY 类可绘制对象的位掩码。 */
export declare const DRAWABLE_GEOMETRY: number;
/** 筛选 STATICMESH 类可绘制对象的位掩码。 */
export declare const DRAWABLE_STATICMESH: number;
/** 筛选 SKELETONMESH 类可绘制对象的位掩码。 */
export declare const DRAWABLE_SKELETONMESH: number;
/** 筛选 TERRAIN 类可绘制对象的位掩码。 */
export declare const DRAWABLE_TERRAIN: number;
/** 筛选 PARTICLE 类可绘制对象的位掩码。 */
export declare const DRAWABLE_PARTICLE: number;
/** 筛选 LIGHT 类可绘制对象的位掩码。 */
export declare const DRAWABLE_LIGHT: number;
/** 筛选 ZONE 类可绘制对象的位掩码。 */
export declare const DRAWABLE_ZONE: number;
/** 筛选 GEOMETRY2D 类可绘制对象的位掩码。 */
export declare const DRAWABLE_GEOMETRY2D: number;
/** 筛选 ANY 类可绘制对象的位掩码。 */
export declare const DRAWABLE_ANY: number;
/** Default viewmask. */
export declare const DEFAULT_VIEWMASK: number;
/** Default lightmask. */
export declare const DEFAULT_LIGHTMASK: number;
/** Default shadowmask. */
export declare const DEFAULT_SHADOWMASK: number;
/** Default zonemask. */
export declare const DEFAULT_ZONEMASK: number;
/** Maximum vertex lights. */
export declare const MAX_VERTEX_LIGHTS: number;
/** Animation lod basescale constant for Drawable. */
export declare const ANIMATION_LOD_BASESCALE: number;
/** Pixel size constant for Drawable2D. */
export declare const PIXEL_SIZE: number;
/** FileMode 枚举中的 READ 取值。 */
export declare const FILE_READ: number;
/** FileMode 枚举中的 WRITE 取值。 */
export declare const FILE_WRITE: number;
/** FileMode 枚举中的 READWRITE 取值。 */
export declare const FILE_READWRITE: number;
/** 扫描目录时的 FILES 选项。 */
export declare const SCAN_FILES: number;
/** 扫描目录时的 DIRS 选项。 */
export declare const SCAN_DIRS: number;
/** 扫描目录时的 HIDDEN 选项。 */
export declare const SCAN_HIDDEN: number;
/** Serialized as "Constant". */
export declare const FLOAT_CURVE_CONSTANT: number;
/** Serialized as "Linear". */
export declare const FLOAT_CURVE_LINEAR: number;
/** Serialized as "Cubic". */
export declare const FLOAT_CURVE_CUBIC: number;
/** Serialized as "Auto". */
export declare const FLOAT_CURVE_TANGENT_AUTO: number;
/** Serialized as "User". */
export declare const FLOAT_CURVE_TANGENT_USER: number;
/** Serialized as "Break". */
export declare const FLOAT_CURVE_TANGENT_BREAK: number;
/** Serialized as "None". */
export declare const FLOAT_CURVE_WEIGHT_NONE: number;
/** Serialized as "Arrive". */
export declare const FLOAT_CURVE_WEIGHT_ARRIVE: number;
/** Serialized as "Leave". */
export declare const FLOAT_CURVE_WEIGHT_LEAVE: number;
/** Serialized as "Both". */
export declare const FLOAT_CURVE_WEIGHT_BOTH: number;
/** Serialized as "Constant". */
export declare const FLOAT_CURVE_EXTRAPOLATE_CONSTANT: number;
/** Serialized as "Linear". */
export declare const FLOAT_CURVE_EXTRAPOLATE_LINEAR: number;
/** Serialized as "Cycle". */
export declare const FLOAT_CURVE_EXTRAPOLATE_CYCLE: number;
/** Serialized as "CycleWithOffset". */
export declare const FLOAT_CURVE_EXTRAPOLATE_CYCLE_OFFSET: number;
/** Serialized as "Oscillate". */
export declare const FLOAT_CURVE_EXTRAPOLATE_OSCILLATE: number;
/** FontType 枚举中的 NONE 取值。 */
export declare const FONT_NONE: number;
/** FontType 枚举中的 FREETYPE 取值。 */
export declare const FONT_FREETYPE: number;
/** FontType 枚举中的 BITMAP 取值。 */
export declare const FONT_BITMAP: number;
/** Maximum font types. */
export declare const MAX_FONT_TYPES: number;
/** FrustumPlane 枚举中的 NEAR 取值。 */
export declare const PLANE_NEAR: number;
/** FrustumPlane 枚举中的 LEFT 取值。 */
export declare const PLANE_LEFT: number;
/** FrustumPlane 枚举中的 RIGHT 取值。 */
export declare const PLANE_RIGHT: number;
/** FrustumPlane 枚举中的 UP 取值。 */
export declare const PLANE_UP: number;
/** FrustumPlane 枚举中的 DOWN 取值。 */
export declare const PLANE_DOWN: number;
/** FrustumPlane 枚举中的 FAR 取值。 */
export declare const PLANE_FAR: number;
/** Num frustum planes constant for Frustum. */
export declare const NUM_FRUSTUM_PLANES: number;
/** Num frustum vertices constant for Frustum. */
export declare const NUM_FRUSTUM_VERTICES: number;
/** PrimitiveType 枚举中的 LIST 取值。 */
export declare const TRIANGLE_LIST: number;
/** PrimitiveType 枚举中的 LIST 取值。 */
export declare const LINE_LIST: number;
/** PrimitiveType 枚举中的 LIST 取值。 */
export declare const POINT_LIST: number;
/** PrimitiveType 枚举中的 STRIP 取值。 */
export declare const TRIANGLE_STRIP: number;
/** PrimitiveType 枚举中的 STRIP 取值。 */
export declare const LINE_STRIP: number;
/** PrimitiveType 枚举中的 FAN 取值。 */
export declare const TRIANGLE_FAN: number;
/** GeometryType 枚举中的 STATIC 取值。 */
export declare const GEOM_STATIC: number;
/** GeometryType 枚举中的 SKINNED 取值。 */
export declare const GEOM_SKINNED: number;
/** GeometryType 枚举中的 INSTANCED 取值。 */
export declare const GEOM_INSTANCED: number;
/** GeometryType 枚举中的 BILLBOARD 取值。 */
export declare const GEOM_BILLBOARD: number;
/** GeometryType 枚举中的 STATIC NOINSTANCING 取值。 */
export declare const GEOM_STATIC_NOINSTANCING: number;
/** Maximum geometrytypes. */
export declare const MAX_GEOMETRYTYPES: number;
/** BlendMode 枚举中的 REPLACE 取值。 */
export declare const BLEND_REPLACE: number;
/** BlendMode 枚举中的 ADD 取值。 */
export declare const BLEND_ADD: number;
/** BlendMode 枚举中的 MULTIPLY 取值。 */
export declare const BLEND_MULTIPLY: number;
/** BlendMode 枚举中的 ALPHA 取值。 */
export declare const BLEND_ALPHA: number;
/** BlendMode 枚举中的 ADDALPHA 取值。 */
export declare const BLEND_ADDALPHA: number;
/** BlendMode 枚举中的 PREMULALPHA 取值。 */
export declare const BLEND_PREMULALPHA: number;
/** BlendMode 枚举中的 INVDESTALPHA 取值。 */
export declare const BLEND_INVDESTALPHA: number;
/** BlendMode 枚举中的 SUBTRACT 取值。 */
export declare const BLEND_SUBTRACT: number;
/** BlendMode 枚举中的 SUBTRACTALPHA 取值。 */
export declare const BLEND_SUBTRACTALPHA: number;
/** Maximum blendmodes. */
export declare const MAX_BLENDMODES: number;
/** CompareMode 枚举中的 ALWAYS 取值。 */
export declare const CMP_ALWAYS: number;
/** CompareMode 枚举中的 EQUAL 取值。 */
export declare const CMP_EQUAL: number;
/** CompareMode 枚举中的 NOTEQUAL 取值。 */
export declare const CMP_NOTEQUAL: number;
/** CompareMode 枚举中的 LESS 取值。 */
export declare const CMP_LESS: number;
/** CompareMode 枚举中的 LESSEQUAL 取值。 */
export declare const CMP_LESSEQUAL: number;
/** CompareMode 枚举中的 GREATER 取值。 */
export declare const CMP_GREATER: number;
/** CompareMode 枚举中的 GREATEREQUAL 取值。 */
export declare const CMP_GREATEREQUAL: number;
/** Maximum comparemodes. */
export declare const MAX_COMPAREMODES: number;
/** CullMode 枚举中的 NONE 取值。 */
export declare const CULL_NONE: number;
/** CullMode 枚举中的 CCW 取值。 */
export declare const CULL_CCW: number;
/** CullMode 枚举中的 CW 取值。 */
export declare const CULL_CW: number;
/** Maximum cullmodes. */
export declare const MAX_CULLMODES: number;
/** FillMode 枚举中的 SOLID 取值。 */
export declare const FILL_SOLID: number;
/** FillMode 枚举中的 WIREFRAME 取值。 */
export declare const FILL_WIREFRAME: number;
/** FillMode 枚举中的 POINT 取值。 */
export declare const FILL_POINT: number;
/** StencilOp 枚举中的 KEEP 取值。 */
export declare const OP_KEEP: number;
/** StencilOp 枚举中的 ZERO 取值。 */
export declare const OP_ZERO: number;
/** StencilOp 枚举中的 REF 取值。 */
export declare const OP_REF: number;
/** StencilOp 枚举中的 INCR 取值。 */
export declare const OP_INCR: number;
/** StencilOp 枚举中的 DECR 取值。 */
export declare const OP_DECR: number;
/** LockState 枚举中的 NONE 取值。 */
export declare const LOCK_NONE: number;
/** LockState 枚举中的 HARDWARE 取值。 */
export declare const LOCK_HARDWARE: number;
/** LockState 枚举中的 SHADOW 取值。 */
export declare const LOCK_SHADOW: number;
/** LockState 枚举中的 SCRATCH 取值。 */
export declare const LOCK_SCRATCH: number;
/** LegacyVertexElement 枚举中的 POSITION 取值。 */
export declare const ELEMENT_POSITION: number;
/** LegacyVertexElement 枚举中的 NORMAL 取值。 */
export declare const ELEMENT_NORMAL: number;
/** LegacyVertexElement 枚举中的 COLOR 取值。 */
export declare const ELEMENT_COLOR: number;
/** LegacyVertexElement 枚举中的 TEXCOORD1 取值。 */
export declare const ELEMENT_TEXCOORD1: number;
/** LegacyVertexElement 枚举中的 TEXCOORD2 取值。 */
export declare const ELEMENT_TEXCOORD2: number;
/** LegacyVertexElement 枚举中的 CUBETEXCOORD1 取值。 */
export declare const ELEMENT_CUBETEXCOORD1: number;
/** LegacyVertexElement 枚举中的 CUBETEXCOORD2 取值。 */
export declare const ELEMENT_CUBETEXCOORD2: number;
/** LegacyVertexElement 枚举中的 TANGENT 取值。 */
export declare const ELEMENT_TANGENT: number;
/** LegacyVertexElement 枚举中的 BLENDWEIGHTS 取值。 */
export declare const ELEMENT_BLENDWEIGHTS: number;
/** LegacyVertexElement 枚举中的 BLENDINDICES 取值。 */
export declare const ELEMENT_BLENDINDICES: number;
/** LegacyVertexElement 枚举中的 INSTANCEMATRIX1 取值。 */
export declare const ELEMENT_INSTANCEMATRIX1: number;
/** LegacyVertexElement 枚举中的 INSTANCEMATRIX2 取值。 */
export declare const ELEMENT_INSTANCEMATRIX2: number;
/** LegacyVertexElement 枚举中的 INSTANCEMATRIX3 取值。 */
export declare const ELEMENT_INSTANCEMATRIX3: number;
/** LegacyVertexElement 枚举中的 OBJECTINDEX 取值。 */
export declare const ELEMENT_OBJECTINDEX: number;
/** Maximum legacy vertex elements. */
export declare const MAX_LEGACY_VERTEX_ELEMENTS: number;
/** VertexElementType 枚举中的 INT 取值。 */
export declare const TYPE_INT: number;
/** VertexElementType 枚举中的 FLOAT 取值。 */
export declare const TYPE_FLOAT: number;
/** VertexElementType 枚举中的 VECTOR2 取值。 */
export declare const TYPE_VECTOR2: number;
/** VertexElementType 枚举中的 VECTOR3 取值。 */
export declare const TYPE_VECTOR3: number;
/** VertexElementType 枚举中的 VECTOR4 取值。 */
export declare const TYPE_VECTOR4: number;
/** VertexElementType 枚举中的 UBYTE4 取值。 */
export declare const TYPE_UBYTE4: number;
/** VertexElementType 枚举中的 UBYTE4 NORM 取值。 */
export declare const TYPE_UBYTE4_NORM: number;
/** Maximum vertex element types. */
export declare const MAX_VERTEX_ELEMENT_TYPES: number;
/** VertexElementSemantic 枚举中的 POSITION 取值。 */
export declare const SEM_POSITION: number;
/** VertexElementSemantic 枚举中的 NORMAL 取值。 */
export declare const SEM_NORMAL: number;
/** VertexElementSemantic 枚举中的 BINORMAL 取值。 */
export declare const SEM_BINORMAL: number;
/** VertexElementSemantic 枚举中的 TANGENT 取值。 */
export declare const SEM_TANGENT: number;
/** VertexElementSemantic 枚举中的 TEXCOORD 取值。 */
export declare const SEM_TEXCOORD: number;
/** VertexElementSemantic 枚举中的 COLOR 取值。 */
export declare const SEM_COLOR: number;
/** VertexElementSemantic 枚举中的 BLENDWEIGHTS 取值。 */
export declare const SEM_BLENDWEIGHTS: number;
/** VertexElementSemantic 枚举中的 BLENDINDICES 取值。 */
export declare const SEM_BLENDINDICES: number;
/** VertexElementSemantic 枚举中的 OBJECTINDEX 取值。 */
export declare const SEM_OBJECTINDEX: number;
/** Maximum vertex element semantics. */
export declare const MAX_VERTEX_ELEMENT_SEMANTICS: number;
/** TextureFilterMode 枚举中的 NEAREST 取值。 */
export declare const FILTER_NEAREST: number;
/** TextureFilterMode 枚举中的 BILINEAR 取值。 */
export declare const FILTER_BILINEAR: number;
/** TextureFilterMode 枚举中的 TRILINEAR 取值。 */
export declare const FILTER_TRILINEAR: number;
/** TextureFilterMode 枚举中的 ANISOTROPIC 取值。 */
export declare const FILTER_ANISOTROPIC: number;
/** TextureFilterMode 枚举中的 NEAREST ANISOTROPIC 取值。 */
export declare const FILTER_NEAREST_ANISOTROPIC: number;
/** TextureFilterMode 枚举中的 DEFAULT 取值。 */
export declare const FILTER_DEFAULT: number;
/** Maximum filtermodes. */
export declare const MAX_FILTERMODES: number;
/** TextureAddressMode 枚举中的 WRAP 取值。 */
export declare const ADDRESS_WRAP: number;
/** TextureAddressMode 枚举中的 MIRROR 取值。 */
export declare const ADDRESS_MIRROR: number;
/** TextureAddressMode 枚举中的 CLAMP 取值。 */
export declare const ADDRESS_CLAMP: number;
/** TextureAddressMode 枚举中的 BORDER 取值。 */
export declare const ADDRESS_BORDER: number;
/** Maximum addressmodes. */
export declare const MAX_ADDRESSMODES: number;
/** TextureCoordinate 枚举中的 U 取值。 */
export declare const COORD_U: number;
/** TextureCoordinate 枚举中的 V 取值。 */
export declare const COORD_V: number;
/** TextureCoordinate 枚举中的 W 取值。 */
export declare const COORD_W: number;
/** Maximum coords. */
export declare const MAX_COORDS: number;
/** TextureUsage 枚举中的 STATIC 取值。 */
export declare const TEXTURE_STATIC: number;
/** TextureUsage 枚举中的 DYNAMIC 取值。 */
export declare const TEXTURE_DYNAMIC: number;
/** TextureUsage 枚举中的 RENDERTARGET 取值。 */
export declare const TEXTURE_RENDERTARGET: number;
/** TextureUsage 枚举中的 DEPTHSTENCIL 取值。 */
export declare const TEXTURE_DEPTHSTENCIL: number;
/** CubeMapFace 枚举中的 POSITIVE X 取值。 */
export declare const FACE_POSITIVE_X: number;
/** CubeMapFace 枚举中的 NEGATIVE X 取值。 */
export declare const FACE_NEGATIVE_X: number;
/** CubeMapFace 枚举中的 POSITIVE Y 取值。 */
export declare const FACE_POSITIVE_Y: number;
/** CubeMapFace 枚举中的 NEGATIVE Y 取值。 */
export declare const FACE_NEGATIVE_Y: number;
/** CubeMapFace 枚举中的 POSITIVE Z 取值。 */
export declare const FACE_POSITIVE_Z: number;
/** CubeMapFace 枚举中的 NEGATIVE Z 取值。 */
export declare const FACE_NEGATIVE_Z: number;
/** Maximum cubemap faces. */
export declare const MAX_CUBEMAP_FACES: number;
/** RenderSurfaceUpdateMode 枚举中的 MANUALUPDATE 取值。 */
export declare const SURFACE_MANUALUPDATE: number;
/** RenderSurfaceUpdateMode 枚举中的 UPDATEVISIBLE 取值。 */
export declare const SURFACE_UPDATEVISIBLE: number;
/** RenderSurfaceUpdateMode 枚举中的 UPDATEALWAYS 取值。 */
export declare const SURFACE_UPDATEALWAYS: number;
/** ShaderType 枚举中的 VS 取值。 */
export declare const VS: number;
/** ShaderType 枚举中的 PS 取值。 */
export declare const PS: number;
/** BuiltinTexture 枚举中的 TEXTURE NONE 取值。 */
export declare const BUILTIN_TEXTURE_NONE: number;
/** BuiltinTexture 枚举中的 TEXTURE ENVIRONMENT BRDF 取值。 */
export declare const BUILTIN_TEXTURE_ENVIRONMENT_BRDF: number;
/** BuiltinTexture 枚举中的 TEXTURE VOXEL PALETTE REPLICATED 取值。 */
export declare const BUILTIN_TEXTURE_VOXEL_PALETTE_REPLICATED: number;
/** BuiltinTexture 枚举中的 TEXTURE VOXEL PALETTE LOCAL 取值。 */
export declare const BUILTIN_TEXTURE_VOXEL_PALETTE_LOCAL: number;
/** TextureUnit 枚举中的 DIFFUSE 取值。 */
export declare const TU_DIFFUSE: number;
/** TextureUnit 枚举中的 ALBEDOBUFFER 取值。 */
export declare const TU_ALBEDOBUFFER: number;
/** TextureUnit 枚举中的 NORMAL 取值。 */
export declare const TU_NORMAL: number;
/** TextureUnit 枚举中的 NORMALBUFFER 取值。 */
export declare const TU_NORMALBUFFER: number;
/** TextureUnit 枚举中的 SPECULAR 取值。 */
export declare const TU_SPECULAR: number;
/** TextureUnit 枚举中的 EMISSIVE 取值。 */
export declare const TU_EMISSIVE: number;
/** TextureUnit 枚举中的 ENVIRONMENT 取值。 */
export declare const TU_ENVIRONMENT: number;
/** FaceCameraMode 枚举中的 NONE 取值。 */
export declare const FC_NONE: number;
/** FaceCameraMode 枚举中的 ROTATE XYZ 取值。 */
export declare const FC_ROTATE_XYZ: number;
/** FaceCameraMode 枚举中的 ROTATE Y 取值。 */
export declare const FC_ROTATE_Y: number;
/** FaceCameraMode 枚举中的 LOOKAT XYZ 取值。 */
export declare const FC_LOOKAT_XYZ: number;
/** FaceCameraMode 枚举中的 LOOKAT Y 取值。 */
export declare const FC_LOOKAT_Y: number;
/** FaceCameraMode 枚举中的 LOOKAT MIXED 取值。 */
export declare const FC_LOOKAT_MIXED: number;
/** FaceCameraMode 枚举中的 DIRECTION 取值。 */
export declare const FC_DIRECTION: number;
/** ShadowQuality 枚举中的 SIMPLE 16BIT 取值。 */
export declare const SHADOWQUALITY_SIMPLE_16BIT: number;
/** ShadowQuality 枚举中的 SIMPLE 24BIT 取值。 */
export declare const SHADOWQUALITY_SIMPLE_24BIT: number;
/** ShadowQuality 枚举中的 PCF 16BIT 取值。 */
export declare const SHADOWQUALITY_PCF_16BIT: number;
/** ShadowQuality 枚举中的 PCF 24BIT 取值。 */
export declare const SHADOWQUALITY_PCF_24BIT: number;
/** ShadowQuality 枚举中的 VSM 取值。 */
export declare const SHADOWQUALITY_VSM: number;
/** ShadowQuality 枚举中的 BLUR VSM 取值。 */
export declare const SHADOWQUALITY_BLUR_VSM: number;
/** ShadowCascadeLayout 枚举中的 CASCADE DESKTOP 取值。 */
export declare const SHADOW_CASCADE_DESKTOP: number;
/** ShadowCascadeLayout 枚举中的 CASCADE MOBILE 取值。 */
export declare const SHADOW_CASCADE_MOBILE: number;
/** VolumetricFogQuality 枚举中的 FOG QUALITY LOW 取值。 */
export declare const VOLUMETRIC_FOG_QUALITY_LOW: number;
/** VolumetricFogQuality 枚举中的 FOG QUALITY HIGH 取值。 */
export declare const VOLUMETRIC_FOG_QUALITY_HIGH: number;
/** VolumetricFogQuality 枚举中的 FOG QUALITY ULTRA 取值。 */
export declare const VOLUMETRIC_FOG_QUALITY_ULTRA: number;
/** MaterialQuality 枚举中的 LOW 取值。 */
export declare const QUALITY_LOW: number;
/** MaterialQuality 枚举中的 MEDIUM 取值。 */
export declare const QUALITY_MEDIUM: number;
/** MaterialQuality 枚举中的 HIGH 取值。 */
export declare const QUALITY_HIGH: number;
/** MaterialQuality 枚举中的 MAX 取值。 */
export declare const QUALITY_MAX: number;
/** ClearTarget 枚举中的 COLOR 取值。 */
export declare const CLEAR_COLOR: number;
/** ClearTarget 枚举中的 DEPTH 取值。 */
export declare const CLEAR_DEPTH: number;
/** ClearTarget 枚举中的 STENCIL 取值。 */
export declare const CLEAR_STENCIL: number;
/** 顶点数据的 NONE 分量掩码。 */
export declare const MASK_NONE: number;
/** 顶点数据的 POSITION 分量掩码。 */
export declare const MASK_POSITION: number;
/** 顶点数据的 NORMAL 分量掩码。 */
export declare const MASK_NORMAL: number;
/** 顶点数据的 COLOR 分量掩码。 */
export declare const MASK_COLOR: number;
/** 顶点数据的 TEXCOORD1 分量掩码。 */
export declare const MASK_TEXCOORD1: number;
/** 顶点数据的 TEXCOORD2 分量掩码。 */
export declare const MASK_TEXCOORD2: number;
/** 顶点数据的 CUBETEXCOORD1 分量掩码。 */
export declare const MASK_CUBETEXCOORD1: number;
/** 顶点数据的 CUBETEXCOORD2 分量掩码。 */
export declare const MASK_CUBETEXCOORD2: number;
/** 顶点数据的 TANGENT 分量掩码。 */
export declare const MASK_TANGENT: number;
/** 顶点数据的 BLENDWEIGHTS 分量掩码。 */
export declare const MASK_BLENDWEIGHTS: number;
/** 顶点数据的 BLENDINDICES 分量掩码。 */
export declare const MASK_BLENDINDICES: number;
/** 顶点数据的 INSTANCEMATRIX1 分量掩码。 */
export declare const MASK_INSTANCEMATRIX1: number;
/** 顶点数据的 INSTANCEMATRIX2 分量掩码。 */
export declare const MASK_INSTANCEMATRIX2: number;
/** 顶点数据的 INSTANCEMATRIX3 分量掩码。 */
export declare const MASK_INSTANCEMATRIX3: number;
/** 顶点数据的 OBJECTINDEX 分量掩码。 */
export declare const MASK_OBJECTINDEX: number;
/** Maximum material texture units. */
export declare const MAX_MATERIAL_TEXTURE_UNITS: number;
/** Curved grass blades. */
export declare const GRASS_PLANT_BLADE: number;
/** Thin stems carrying a flower head (a cupped fan of petals); three green petals make clover. */
export declare const GRASS_PLANT_FLOWER: number;
/** Maximum grass interactors. */
export declare const MAX_GRASS_INTERACTORS: number;
/** HttpMethod 枚举中的 GET 取值。 */
export declare const HTTP_GET: number;
/** HttpMethod 枚举中的 POST 取值。 */
export declare const HTTP_POST: number;
/** HttpMethod 枚举中的 PUT 取值。 */
export declare const HTTP_PUT: number;
/** HttpMethod 枚举中的 DELETE 取值。 */
export declare const HTTP_DELETE: number;
/** HttpMethod 枚举中的 PATCH 取值。 */
export declare const HTTP_PATCH: number;
/** HttpRequestState 枚举中的 INITIALIZING 取值。 */
export declare const HTTP_INITIALIZING: number;
/** HttpRequestState 枚举中的 ERROR 取值。 */
export declare const HTTP_ERROR: number;
/** HttpRequestState 枚举中的 OPEN 取值。 */
export declare const HTTP_OPEN: number;
/** HttpRequestState 枚举中的 CLOSED 取值。 */
export declare const HTTP_CLOSED: number;
/** CompressedFormat 枚举中的 NONE 取值。 */
export declare const CF_NONE: number;
/** CompressedFormat 枚举中的 RGBA 取值。 */
export declare const CF_RGBA: number;
/** CompressedFormat 枚举中的 DXT1 取值。 */
export declare const CF_DXT1: number;
/** CompressedFormat 枚举中的 DXT3 取值。 */
export declare const CF_DXT3: number;
/** CompressedFormat 枚举中的 DXT5 取值。 */
export declare const CF_DXT5: number;
/** CompressedFormat 枚举中的 ETC1 取值。 */
export declare const CF_ETC1: number;
/** CompressedFormat 枚举中的 PVRTC RGB 2BPP 取值。 */
export declare const CF_PVRTC_RGB_2BPP: number;
/** CompressedFormat 枚举中的 PVRTC RGBA 2BPP 取值。 */
export declare const CF_PVRTC_RGBA_2BPP: number;
/** CompressedFormat 枚举中的 PVRTC RGB 4BPP 取值。 */
export declare const CF_PVRTC_RGB_4BPP: number;
/** CompressedFormat 枚举中的 PVRTC RGBA 4BPP 取值。 */
export declare const CF_PVRTC_RGBA_4BPP: number;
/** MouseMode 枚举中的 ABSOLUTE 取值。 */
export declare const MM_ABSOLUTE: number;
/** MouseMode 枚举中的 RELATIVE 取值。 */
export declare const MM_RELATIVE: number;
/** MouseMode 枚举中的 WRAP 取值。 */
export declare const MM_WRAP: number;
/** MouseMode 枚举中的 FREE 取值。 */
export declare const MM_FREE: number;
/** 鼠标按键 LEFT 的位掩码，用于按钮状态查询和事件判断。 */
export declare const MOUSEB_LEFT: number;
/** 鼠标按键 MIDDLE 的位掩码，用于按钮状态查询和事件判断。 */
export declare const MOUSEB_MIDDLE: number;
/** 鼠标按键 RIGHT 的位掩码，用于按钮状态查询和事件判断。 */
export declare const MOUSEB_RIGHT: number;
/** 修饰键 SHIFT 的位掩码，可与 Qualifiers 按位比较。 */
export declare const QUAL_SHIFT: number;
/** 修饰键 CTRL 的位掩码，可与 Qualifiers 按位比较。 */
export declare const QUAL_CTRL: number;
/** 修饰键 ALT 的位掩码，可与 Qualifiers 按位比较。 */
export declare const QUAL_ALT: number;
/** 修饰键 ANY 的位掩码，可与 Qualifiers 按位比较。 */
export declare const QUAL_ANY: number;
/** 逻辑键码 UNKNOWN，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export declare const KEY_UNKNOWN: number;
/** 逻辑键码 A，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export declare const KEY_A: number;
/** 逻辑键码 B，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export declare const KEY_B: number;
/** 逻辑键码 C，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export declare const KEY_C: number;
/** 逻辑键码 D，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export declare const KEY_D: number;
/** 逻辑键码 E，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export declare const KEY_E: number;
/** 逻辑键码 F，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export declare const KEY_F: number;
/** 逻辑键码 G，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export declare const KEY_G: number;
/** 逻辑键码 H，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export declare const KEY_H: number;
/** 逻辑键码 I，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export declare const KEY_I: number;
/** 逻辑键码 J，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export declare const KEY_J: number;
/** 逻辑键码 K，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export declare const KEY_K: number;
/** 逻辑键码 L，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export declare const KEY_L: number;
/** 逻辑键码 M，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export declare const KEY_M: number;
/** 逻辑键码 N，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export declare const KEY_N: number;
/** 逻辑键码 O，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export declare const KEY_O: number;
/** 逻辑键码 P，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export declare const KEY_P: number;
/** 逻辑键码 Q，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export declare const KEY_Q: number;
/** 逻辑键码 R，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export declare const KEY_R: number;
/** 逻辑键码 S，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export declare const KEY_S: number;
/** 逻辑键码 T，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export declare const KEY_T: number;
/** 逻辑键码 U，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export declare const KEY_U: number;
/** 逻辑键码 V，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export declare const KEY_V: number;
/** 逻辑键码 W，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export declare const KEY_W: number;
/** 逻辑键码 X，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export declare const KEY_X: number;
/** 逻辑键码 Y，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export declare const KEY_Y: number;
/** 逻辑键码 Z，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export declare const KEY_Z: number;
/** 逻辑键码 0，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export declare const KEY_0: number;
/** 逻辑键码 1，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export declare const KEY_1: number;
/** 逻辑键码 2，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export declare const KEY_2: number;
/** 逻辑键码 3，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export declare const KEY_3: number;
/** 逻辑键码 4，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export declare const KEY_4: number;
/** 逻辑键码 5，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export declare const KEY_5: number;
/** 逻辑键码 6，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export declare const KEY_6: number;
/** 逻辑键码 7，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export declare const KEY_7: number;
/** 逻辑键码 8，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export declare const KEY_8: number;
/** 逻辑键码 9，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export declare const KEY_9: number;
/** 逻辑键码 BACKSPACE，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export declare const KEY_BACKSPACE: number;
/** 逻辑键码 TAB，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export declare const KEY_TAB: number;
/** 逻辑键码 RETURN，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export declare const KEY_RETURN: number;
/** 逻辑键码 RETURN2，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export declare const KEY_RETURN2: number;
/** 逻辑键码 KP ENTER，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export declare const KEY_KP_ENTER: number;
/** 逻辑键码 SHIFT，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export declare const KEY_SHIFT: number;
/** 逻辑键码 CTRL，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export declare const KEY_CTRL: number;
/** 逻辑键码 ALT，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export declare const KEY_ALT: number;
/** 逻辑键码 GUI，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export declare const KEY_GUI: number;
/** 逻辑键码 PAUSE，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export declare const KEY_PAUSE: number;
/** 逻辑键码 CAPSLOCK，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export declare const KEY_CAPSLOCK: number;
/** 逻辑键码 ESCAPE，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export declare const KEY_ESCAPE: number;
/** 逻辑键码 SPACE，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export declare const KEY_SPACE: number;
/** 逻辑键码 PAGEUP，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export declare const KEY_PAGEUP: number;
/** 逻辑键码 PAGEDOWN，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export declare const KEY_PAGEDOWN: number;
/** 逻辑键码 END，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export declare const KEY_END: number;
/** 逻辑键码 HOME，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export declare const KEY_HOME: number;
/** 逻辑键码 LEFT，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export declare const KEY_LEFT: number;
/** 逻辑键码 UP，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export declare const KEY_UP: number;
/** 逻辑键码 RIGHT，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export declare const KEY_RIGHT: number;
/** 逻辑键码 DOWN，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export declare const KEY_DOWN: number;
/** 逻辑键码 SELECT，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export declare const KEY_SELECT: number;
/** 逻辑键码 PRINTSCREEN，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export declare const KEY_PRINTSCREEN: number;
/** 逻辑键码 INSERT，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export declare const KEY_INSERT: number;
/** 逻辑键码 DELETE，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export declare const KEY_DELETE: number;
/** 逻辑键码 LGUI，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export declare const KEY_LGUI: number;
/** 逻辑键码 RGUI，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export declare const KEY_RGUI: number;
/** 逻辑键码 APPLICATION，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export declare const KEY_APPLICATION: number;
/** 逻辑键码 KP 0，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export declare const KEY_KP_0: number;
/** 逻辑键码 KP 1，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export declare const KEY_KP_1: number;
/** 逻辑键码 KP 2，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export declare const KEY_KP_2: number;
/** 逻辑键码 KP 3，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export declare const KEY_KP_3: number;
/** 逻辑键码 KP 4，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export declare const KEY_KP_4: number;
/** 逻辑键码 KP 5，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export declare const KEY_KP_5: number;
/** 逻辑键码 KP 6，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export declare const KEY_KP_6: number;
/** 逻辑键码 KP 7，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export declare const KEY_KP_7: number;
/** 逻辑键码 KP 8，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export declare const KEY_KP_8: number;
/** 逻辑键码 KP 9，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export declare const KEY_KP_9: number;
/** 逻辑键码 KP MULTIPLY，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export declare const KEY_KP_MULTIPLY: number;
/** 逻辑键码 KP PLUS，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export declare const KEY_KP_PLUS: number;
/** 逻辑键码 KP MINUS，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export declare const KEY_KP_MINUS: number;
/** 逻辑键码 KP PERIOD，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export declare const KEY_KP_PERIOD: number;
/** 逻辑键码 KP DIVIDE，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export declare const KEY_KP_DIVIDE: number;
/** 逻辑键码 F1，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export declare const KEY_F1: number;
/** 逻辑键码 F2，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export declare const KEY_F2: number;
/** 逻辑键码 F3，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export declare const KEY_F3: number;
/** 逻辑键码 F4，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export declare const KEY_F4: number;
/** 逻辑键码 F5，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export declare const KEY_F5: number;
/** 逻辑键码 F6，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export declare const KEY_F6: number;
/** 逻辑键码 F7，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export declare const KEY_F7: number;
/** 逻辑键码 F8，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export declare const KEY_F8: number;
/** 逻辑键码 F9，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export declare const KEY_F9: number;
/** 逻辑键码 F10，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export declare const KEY_F10: number;
/** 逻辑键码 F11，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export declare const KEY_F11: number;
/** 逻辑键码 F12，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export declare const KEY_F12: number;
/** 逻辑键码 F13，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export declare const KEY_F13: number;
/** 逻辑键码 F14，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export declare const KEY_F14: number;
/** 逻辑键码 F15，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export declare const KEY_F15: number;
/** 逻辑键码 F16，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export declare const KEY_F16: number;
/** 逻辑键码 F17，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export declare const KEY_F17: number;
/** 逻辑键码 F18，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export declare const KEY_F18: number;
/** 逻辑键码 F19，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export declare const KEY_F19: number;
/** 逻辑键码 F20，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export declare const KEY_F20: number;
/** 逻辑键码 F21，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export declare const KEY_F21: number;
/** 逻辑键码 F22，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export declare const KEY_F22: number;
/** 逻辑键码 F23，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export declare const KEY_F23: number;
/** 逻辑键码 F24，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export declare const KEY_F24: number;
/** 逻辑键码 NUMLOCKCLEAR，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export declare const KEY_NUMLOCKCLEAR: number;
/** 逻辑键码 SCROLLLOCK，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export declare const KEY_SCROLLLOCK: number;
/** 逻辑键码 LSHIFT，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export declare const KEY_LSHIFT: number;
/** 逻辑键码 RSHIFT，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export declare const KEY_RSHIFT: number;
/** 逻辑键码 LCTRL，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export declare const KEY_LCTRL: number;
/** 逻辑键码 RCTRL，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export declare const KEY_RCTRL: number;
/** 逻辑键码 LALT，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export declare const KEY_LALT: number;
/** 逻辑键码 RALT，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export declare const KEY_RALT: number;
/** 逻辑键码 AC BACK，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export declare const KEY_AC_BACK: number;
/** 逻辑键码 AC BOOKMARKS，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export declare const KEY_AC_BOOKMARKS: number;
/** 逻辑键码 AC FORWARD，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export declare const KEY_AC_FORWARD: number;
/** 逻辑键码 AC HOME，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export declare const KEY_AC_HOME: number;
/** 逻辑键码 AC REFRESH，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export declare const KEY_AC_REFRESH: number;
/** 逻辑键码 AC SEARCH，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export declare const KEY_AC_SEARCH: number;
/** 逻辑键码 AC STOP，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export declare const KEY_AC_STOP: number;
/** 逻辑键码 AGAIN，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export declare const KEY_AGAIN: number;
/** 逻辑键码 ALTERASE，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export declare const KEY_ALTERASE: number;
/** 逻辑键码 AMPERSAND，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export declare const KEY_AMPERSAND: number;
/** 逻辑键码 ASTERISK，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export declare const KEY_ASTERISK: number;
/** 逻辑键码 AT，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export declare const KEY_AT: number;
/** 逻辑键码 AUDIOMUTE，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export declare const KEY_AUDIOMUTE: number;
/** 逻辑键码 AUDIONEXT，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export declare const KEY_AUDIONEXT: number;
/** 逻辑键码 AUDIOPLAY，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export declare const KEY_AUDIOPLAY: number;
/** 逻辑键码 AUDIOPREV，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export declare const KEY_AUDIOPREV: number;
/** 逻辑键码 AUDIOSTOP，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export declare const KEY_AUDIOSTOP: number;
/** 逻辑键码 BACKQUOTE，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export declare const KEY_BACKQUOTE: number;
/** 逻辑键码 BACKSLASH，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export declare const KEY_BACKSLASH: number;
/** 逻辑键码 BRIGHTNESSDOWN，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export declare const KEY_BRIGHTNESSDOWN: number;
/** 逻辑键码 BRIGHTNESSUP，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export declare const KEY_BRIGHTNESSUP: number;
/** 逻辑键码 CALCULATOR，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export declare const KEY_CALCULATOR: number;
/** 逻辑键码 CANCEL，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export declare const KEY_CANCEL: number;
/** 逻辑键码 CARET，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export declare const KEY_CARET: number;
/** 逻辑键码 CLEAR，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export declare const KEY_CLEAR: number;
/** 逻辑键码 CLEARAGAIN，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export declare const KEY_CLEARAGAIN: number;
/** 逻辑键码 COLON，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export declare const KEY_COLON: number;
/** 逻辑键码 COMMA，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export declare const KEY_COMMA: number;
/** 逻辑键码 COMPUTER，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export declare const KEY_COMPUTER: number;
/** 逻辑键码 COPY，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export declare const KEY_COPY: number;
/** 逻辑键码 CRSEL，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export declare const KEY_CRSEL: number;
/** 逻辑键码 CURRENCYSUBUNIT，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export declare const KEY_CURRENCYSUBUNIT: number;
/** 逻辑键码 CURRENCYUNIT，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export declare const KEY_CURRENCYUNIT: number;
/** 逻辑键码 CUT，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export declare const KEY_CUT: number;
/** 逻辑键码 DECIMALSEPARATOR，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export declare const KEY_DECIMALSEPARATOR: number;
/** 逻辑键码 DISPLAYSWITCH，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export declare const KEY_DISPLAYSWITCH: number;
/** 逻辑键码 DOLLAR，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export declare const KEY_DOLLAR: number;
/** 逻辑键码 EJECT，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export declare const KEY_EJECT: number;
/** 逻辑键码 EQUALS，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export declare const KEY_EQUALS: number;
/** 逻辑键码 EXCLAIM，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export declare const KEY_EXCLAIM: number;
/** 逻辑键码 EXSEL，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export declare const KEY_EXSEL: number;
/** 逻辑键码 FIND，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export declare const KEY_FIND: number;
/** 逻辑键码 GREATER，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export declare const KEY_GREATER: number;
/** 逻辑键码 HASH，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export declare const KEY_HASH: number;
/** 逻辑键码 HELP，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export declare const KEY_HELP: number;
/** 逻辑键码 KBDILLUMDOWN，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export declare const KEY_KBDILLUMDOWN: number;
/** 逻辑键码 KBDILLUMTOGGLE，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export declare const KEY_KBDILLUMTOGGLE: number;
/** 逻辑键码 KBDILLUMUP，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export declare const KEY_KBDILLUMUP: number;
/** 逻辑键码 KP 00，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export declare const KEY_KP_00: number;
/** 逻辑键码 KP 000，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export declare const KEY_KP_000: number;
/** 逻辑键码 KP A，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export declare const KEY_KP_A: number;
/** 逻辑键码 KP AMPERSAND，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export declare const KEY_KP_AMPERSAND: number;
/** 逻辑键码 KP AT，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export declare const KEY_KP_AT: number;
/** 逻辑键码 KP B，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export declare const KEY_KP_B: number;
/** 逻辑键码 KP BACKSPACE，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export declare const KEY_KP_BACKSPACE: number;
/** 逻辑键码 KP BINARY，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export declare const KEY_KP_BINARY: number;
/** 逻辑键码 KP C，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export declare const KEY_KP_C: number;
/** 逻辑键码 KP CLEAR，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export declare const KEY_KP_CLEAR: number;
/** 逻辑键码 KP CLEARENTRY，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export declare const KEY_KP_CLEARENTRY: number;
/** 逻辑键码 KP COLON，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export declare const KEY_KP_COLON: number;
/** 逻辑键码 KP COMMA，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export declare const KEY_KP_COMMA: number;
/** 逻辑键码 KP D，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export declare const KEY_KP_D: number;
/** 逻辑键码 KP DBLAMPERSAND，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export declare const KEY_KP_DBLAMPERSAND: number;
/** 逻辑键码 KP DBLVERTICALBAR，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export declare const KEY_KP_DBLVERTICALBAR: number;
/** 逻辑键码 KP DECIMAL，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export declare const KEY_KP_DECIMAL: number;
/** 逻辑键码 KP E，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export declare const KEY_KP_E: number;
/** 逻辑键码 KP EQUALS，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export declare const KEY_KP_EQUALS: number;
/** 逻辑键码 KP EQUALSAS400，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export declare const KEY_KP_EQUALSAS400: number;
/** 逻辑键码 KP EXCLAM，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export declare const KEY_KP_EXCLAM: number;
/** 逻辑键码 KP F，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export declare const KEY_KP_F: number;
/** 逻辑键码 KP GREATER，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export declare const KEY_KP_GREATER: number;
/** 逻辑键码 KP HASH，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export declare const KEY_KP_HASH: number;
/** 逻辑键码 KP HEXADECIMAL，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export declare const KEY_KP_HEXADECIMAL: number;
/** 逻辑键码 KP LEFTBRACE，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export declare const KEY_KP_LEFTBRACE: number;
/** 逻辑键码 KP LEFTPAREN，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export declare const KEY_KP_LEFTPAREN: number;
/** 逻辑键码 KP LESS，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export declare const KEY_KP_LESS: number;
/** 逻辑键码 KP MEMADD，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export declare const KEY_KP_MEMADD: number;
/** 逻辑键码 KP MEMCLEAR，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export declare const KEY_KP_MEMCLEAR: number;
/** 逻辑键码 KP MEMDIVIDE，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export declare const KEY_KP_MEMDIVIDE: number;
/** 逻辑键码 KP MEMMULTIPLY，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export declare const KEY_KP_MEMMULTIPLY: number;
/** 逻辑键码 KP MEMRECALL，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export declare const KEY_KP_MEMRECALL: number;
/** 逻辑键码 KP MEMSTORE，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export declare const KEY_KP_MEMSTORE: number;
/** 逻辑键码 KP MEMSUBTRACT，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export declare const KEY_KP_MEMSUBTRACT: number;
/** 逻辑键码 KP OCTAL，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export declare const KEY_KP_OCTAL: number;
/** 逻辑键码 KP PERCENT，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export declare const KEY_KP_PERCENT: number;
/** 逻辑键码 KP PLUSMINUS，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export declare const KEY_KP_PLUSMINUS: number;
/** 逻辑键码 KP POWER，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export declare const KEY_KP_POWER: number;
/** 逻辑键码 KP RIGHTBRACE，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export declare const KEY_KP_RIGHTBRACE: number;
/** 逻辑键码 KP RIGHTPAREN，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export declare const KEY_KP_RIGHTPAREN: number;
/** 逻辑键码 KP SPACE，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export declare const KEY_KP_SPACE: number;
/** 逻辑键码 KP TAB，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export declare const KEY_KP_TAB: number;
/** 逻辑键码 KP VERTICALBAR，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export declare const KEY_KP_VERTICALBAR: number;
/** 逻辑键码 KP XOR，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export declare const KEY_KP_XOR: number;
/** 逻辑键码 LEFTBRACKET，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export declare const KEY_LEFTBRACKET: number;
/** 逻辑键码 LEFTPAREN，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export declare const KEY_LEFTPAREN: number;
/** 逻辑键码 LESS，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export declare const KEY_LESS: number;
/** 逻辑键码 MAIL，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export declare const KEY_MAIL: number;
/** 逻辑键码 MEDIASELECT，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export declare const KEY_MEDIASELECT: number;
/** 逻辑键码 MENU，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export declare const KEY_MENU: number;
/** 逻辑键码 MINUS，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export declare const KEY_MINUS: number;
/** 逻辑键码 MODE，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export declare const KEY_MODE: number;
/** 逻辑键码 MUTE，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export declare const KEY_MUTE: number;
/** 逻辑键码 OPER，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export declare const KEY_OPER: number;
/** 逻辑键码 OUT，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export declare const KEY_OUT: number;
/** 逻辑键码 PASTE，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export declare const KEY_PASTE: number;
/** 逻辑键码 PERCENT，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export declare const KEY_PERCENT: number;
/** 逻辑键码 PERIOD，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export declare const KEY_PERIOD: number;
/** 逻辑键码 PLUS，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export declare const KEY_PLUS: number;
/** 逻辑键码 POWER，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export declare const KEY_POWER: number;
/** 逻辑键码 PRIOR，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export declare const KEY_PRIOR: number;
/** 逻辑键码 QUESTION，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export declare const KEY_QUESTION: number;
/** 逻辑键码 QUOTE，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export declare const KEY_QUOTE: number;
/** 逻辑键码 QUOTEDBL，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export declare const KEY_QUOTEDBL: number;
/** 逻辑键码 RIGHTBRACKET，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export declare const KEY_RIGHTBRACKET: number;
/** 逻辑键码 RIGHTPAREN，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export declare const KEY_RIGHTPAREN: number;
/** 逻辑键码 SEMICOLON，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export declare const KEY_SEMICOLON: number;
/** 逻辑键码 SEPARATOR，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export declare const KEY_SEPARATOR: number;
/** 逻辑键码 SLASH，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export declare const KEY_SLASH: number;
/** 逻辑键码 SLEEP，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export declare const KEY_SLEEP: number;
/** 逻辑键码 STOP，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export declare const KEY_STOP: number;
/** 逻辑键码 SYSREQ，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export declare const KEY_SYSREQ: number;
/** 逻辑键码 THOUSANDSSEPARATOR，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export declare const KEY_THOUSANDSSEPARATOR: number;
/** 逻辑键码 UNDERSCORE，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export declare const KEY_UNDERSCORE: number;
/** 逻辑键码 UNDO，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export declare const KEY_UNDO: number;
/** 逻辑键码 VOLUMEDOWN，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export declare const KEY_VOLUMEDOWN: number;
/** 逻辑键码 VOLUMEUP，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export declare const KEY_VOLUMEUP: number;
/** 逻辑键码 WWW，用于 GetKeyDown、GetKeyPress 和 GetKeyRelease。 */
export declare const KEY_WWW: number;
/** 物理键位 UNKNOWN 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export declare const SCANCODE_UNKNOWN: number;
/** 物理键位 CTRL 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export declare const SCANCODE_CTRL: number;
/** 物理键位 SHIFT 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export declare const SCANCODE_SHIFT: number;
/** 物理键位 ALT 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export declare const SCANCODE_ALT: number;
/** 物理键位 GUI 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export declare const SCANCODE_GUI: number;
/** 物理键位 A 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export declare const SCANCODE_A: number;
/** 物理键位 B 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export declare const SCANCODE_B: number;
/** 物理键位 C 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export declare const SCANCODE_C: number;
/** 物理键位 D 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export declare const SCANCODE_D: number;
/** 物理键位 E 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export declare const SCANCODE_E: number;
/** 物理键位 F 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export declare const SCANCODE_F: number;
/** 物理键位 G 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export declare const SCANCODE_G: number;
/** 物理键位 H 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export declare const SCANCODE_H: number;
/** 物理键位 I 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export declare const SCANCODE_I: number;
/** 物理键位 J 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export declare const SCANCODE_J: number;
/** 物理键位 K 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export declare const SCANCODE_K: number;
/** 物理键位 L 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export declare const SCANCODE_L: number;
/** 物理键位 M 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export declare const SCANCODE_M: number;
/** 物理键位 N 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export declare const SCANCODE_N: number;
/** 物理键位 O 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export declare const SCANCODE_O: number;
/** 物理键位 P 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export declare const SCANCODE_P: number;
/** 物理键位 Q 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export declare const SCANCODE_Q: number;
/** 物理键位 R 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export declare const SCANCODE_R: number;
/** 物理键位 S 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export declare const SCANCODE_S: number;
/** 物理键位 T 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export declare const SCANCODE_T: number;
/** 物理键位 U 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export declare const SCANCODE_U: number;
/** 物理键位 V 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export declare const SCANCODE_V: number;
/** 物理键位 W 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export declare const SCANCODE_W: number;
/** 物理键位 X 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export declare const SCANCODE_X: number;
/** 物理键位 Y 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export declare const SCANCODE_Y: number;
/** 物理键位 Z 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export declare const SCANCODE_Z: number;
/** 物理键位 1 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export declare const SCANCODE_1: number;
/** 物理键位 2 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export declare const SCANCODE_2: number;
/** 物理键位 3 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export declare const SCANCODE_3: number;
/** 物理键位 4 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export declare const SCANCODE_4: number;
/** 物理键位 5 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export declare const SCANCODE_5: number;
/** 物理键位 6 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export declare const SCANCODE_6: number;
/** 物理键位 7 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export declare const SCANCODE_7: number;
/** 物理键位 8 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export declare const SCANCODE_8: number;
/** 物理键位 9 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export declare const SCANCODE_9: number;
/** 物理键位 0 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export declare const SCANCODE_0: number;
/** 物理键位 RETURN 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export declare const SCANCODE_RETURN: number;
/** 物理键位 ESCAPE 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export declare const SCANCODE_ESCAPE: number;
/** 物理键位 BACKSPACE 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export declare const SCANCODE_BACKSPACE: number;
/** 物理键位 TAB 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export declare const SCANCODE_TAB: number;
/** 物理键位 SPACE 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export declare const SCANCODE_SPACE: number;
/** 物理键位 MINUS 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export declare const SCANCODE_MINUS: number;
/** 物理键位 EQUALS 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export declare const SCANCODE_EQUALS: number;
/** 物理键位 LEFTBRACKET 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export declare const SCANCODE_LEFTBRACKET: number;
/** 物理键位 RIGHTBRACKET 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export declare const SCANCODE_RIGHTBRACKET: number;
/** 物理键位 BACKSLASH 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export declare const SCANCODE_BACKSLASH: number;
/** 物理键位 NONUSHASH 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export declare const SCANCODE_NONUSHASH: number;
/** 物理键位 SEMICOLON 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export declare const SCANCODE_SEMICOLON: number;
/** 物理键位 APOSTROPHE 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export declare const SCANCODE_APOSTROPHE: number;
/** 物理键位 GRAVE 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export declare const SCANCODE_GRAVE: number;
/** 物理键位 COMMA 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export declare const SCANCODE_COMMA: number;
/** 物理键位 PERIOD 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export declare const SCANCODE_PERIOD: number;
/** 物理键位 SLASH 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export declare const SCANCODE_SLASH: number;
/** 物理键位 CAPSLOCK 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export declare const SCANCODE_CAPSLOCK: number;
/** 物理键位 F1 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export declare const SCANCODE_F1: number;
/** 物理键位 F2 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export declare const SCANCODE_F2: number;
/** 物理键位 F3 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export declare const SCANCODE_F3: number;
/** 物理键位 F4 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export declare const SCANCODE_F4: number;
/** 物理键位 F5 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export declare const SCANCODE_F5: number;
/** 物理键位 F6 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export declare const SCANCODE_F6: number;
/** 物理键位 F7 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export declare const SCANCODE_F7: number;
/** 物理键位 F8 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export declare const SCANCODE_F8: number;
/** 物理键位 F9 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export declare const SCANCODE_F9: number;
/** 物理键位 F10 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export declare const SCANCODE_F10: number;
/** 物理键位 F11 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export declare const SCANCODE_F11: number;
/** 物理键位 F12 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export declare const SCANCODE_F12: number;
/** 物理键位 PRINTSCREEN 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export declare const SCANCODE_PRINTSCREEN: number;
/** 物理键位 SCROLLLOCK 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export declare const SCANCODE_SCROLLLOCK: number;
/** 物理键位 PAUSE 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export declare const SCANCODE_PAUSE: number;
/** 物理键位 INSERT 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export declare const SCANCODE_INSERT: number;
/** 物理键位 HOME 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export declare const SCANCODE_HOME: number;
/** 物理键位 PAGEUP 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export declare const SCANCODE_PAGEUP: number;
/** 物理键位 DELETE 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export declare const SCANCODE_DELETE: number;
/** 物理键位 END 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export declare const SCANCODE_END: number;
/** 物理键位 PAGEDOWN 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export declare const SCANCODE_PAGEDOWN: number;
/** 物理键位 RIGHT 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export declare const SCANCODE_RIGHT: number;
/** 物理键位 LEFT 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export declare const SCANCODE_LEFT: number;
/** 物理键位 DOWN 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export declare const SCANCODE_DOWN: number;
/** 物理键位 UP 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export declare const SCANCODE_UP: number;
/** 物理键位 NUMLOCKCLEAR 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export declare const SCANCODE_NUMLOCKCLEAR: number;
/** 物理键位 KP DIVIDE 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export declare const SCANCODE_KP_DIVIDE: number;
/** 物理键位 KP MULTIPLY 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export declare const SCANCODE_KP_MULTIPLY: number;
/** 物理键位 KP MINUS 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export declare const SCANCODE_KP_MINUS: number;
/** 物理键位 KP PLUS 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export declare const SCANCODE_KP_PLUS: number;
/** 物理键位 KP ENTER 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export declare const SCANCODE_KP_ENTER: number;
/** 物理键位 KP 1 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export declare const SCANCODE_KP_1: number;
/** 物理键位 KP 2 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export declare const SCANCODE_KP_2: number;
/** 物理键位 KP 3 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export declare const SCANCODE_KP_3: number;
/** 物理键位 KP 4 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export declare const SCANCODE_KP_4: number;
/** 物理键位 KP 5 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export declare const SCANCODE_KP_5: number;
/** 物理键位 KP 6 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export declare const SCANCODE_KP_6: number;
/** 物理键位 KP 7 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export declare const SCANCODE_KP_7: number;
/** 物理键位 KP 8 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export declare const SCANCODE_KP_8: number;
/** 物理键位 KP 9 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export declare const SCANCODE_KP_9: number;
/** 物理键位 KP 0 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export declare const SCANCODE_KP_0: number;
/** 物理键位 KP PERIOD 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export declare const SCANCODE_KP_PERIOD: number;
/** 物理键位 NONUSBACKSLASH 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export declare const SCANCODE_NONUSBACKSLASH: number;
/** 物理键位 APPLICATION 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export declare const SCANCODE_APPLICATION: number;
/** 物理键位 POWER 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export declare const SCANCODE_POWER: number;
/** 物理键位 KP EQUALS 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export declare const SCANCODE_KP_EQUALS: number;
/** 物理键位 F13 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export declare const SCANCODE_F13: number;
/** 物理键位 F14 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export declare const SCANCODE_F14: number;
/** 物理键位 F15 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export declare const SCANCODE_F15: number;
/** 物理键位 F16 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export declare const SCANCODE_F16: number;
/** 物理键位 F17 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export declare const SCANCODE_F17: number;
/** 物理键位 F18 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export declare const SCANCODE_F18: number;
/** 物理键位 F19 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export declare const SCANCODE_F19: number;
/** 物理键位 F20 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export declare const SCANCODE_F20: number;
/** 物理键位 F21 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export declare const SCANCODE_F21: number;
/** 物理键位 F22 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export declare const SCANCODE_F22: number;
/** 物理键位 F23 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export declare const SCANCODE_F23: number;
/** 物理键位 F24 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export declare const SCANCODE_F24: number;
/** 物理键位 EXECUTE 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export declare const SCANCODE_EXECUTE: number;
/** 物理键位 HELP 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export declare const SCANCODE_HELP: number;
/** 物理键位 MENU 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export declare const SCANCODE_MENU: number;
/** 物理键位 SELECT 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export declare const SCANCODE_SELECT: number;
/** 物理键位 STOP 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export declare const SCANCODE_STOP: number;
/** 物理键位 AGAIN 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export declare const SCANCODE_AGAIN: number;
/** 物理键位 UNDO 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export declare const SCANCODE_UNDO: number;
/** 物理键位 CUT 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export declare const SCANCODE_CUT: number;
/** 物理键位 COPY 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export declare const SCANCODE_COPY: number;
/** 物理键位 PASTE 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export declare const SCANCODE_PASTE: number;
/** 物理键位 FIND 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export declare const SCANCODE_FIND: number;
/** 物理键位 MUTE 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export declare const SCANCODE_MUTE: number;
/** 物理键位 VOLUMEUP 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export declare const SCANCODE_VOLUMEUP: number;
/** 物理键位 VOLUMEDOWN 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export declare const SCANCODE_VOLUMEDOWN: number;
/** 物理键位 KP COMMA 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export declare const SCANCODE_KP_COMMA: number;
/** 物理键位 KP EQUALSAS400 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export declare const SCANCODE_KP_EQUALSAS400: number;
/** 物理键位 INTERNATIONAL1 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export declare const SCANCODE_INTERNATIONAL1: number;
/** 物理键位 INTERNATIONAL2 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export declare const SCANCODE_INTERNATIONAL2: number;
/** 物理键位 INTERNATIONAL3 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export declare const SCANCODE_INTERNATIONAL3: number;
/** 物理键位 INTERNATIONAL4 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export declare const SCANCODE_INTERNATIONAL4: number;
/** 物理键位 INTERNATIONAL5 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export declare const SCANCODE_INTERNATIONAL5: number;
/** 物理键位 INTERNATIONAL6 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export declare const SCANCODE_INTERNATIONAL6: number;
/** 物理键位 INTERNATIONAL7 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export declare const SCANCODE_INTERNATIONAL7: number;
/** 物理键位 INTERNATIONAL8 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export declare const SCANCODE_INTERNATIONAL8: number;
/** 物理键位 INTERNATIONAL9 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export declare const SCANCODE_INTERNATIONAL9: number;
/** 物理键位 LANG1 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export declare const SCANCODE_LANG1: number;
/** 物理键位 LANG2 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export declare const SCANCODE_LANG2: number;
/** 物理键位 LANG3 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export declare const SCANCODE_LANG3: number;
/** 物理键位 LANG4 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export declare const SCANCODE_LANG4: number;
/** 物理键位 LANG5 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export declare const SCANCODE_LANG5: number;
/** 物理键位 LANG6 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export declare const SCANCODE_LANG6: number;
/** 物理键位 LANG7 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export declare const SCANCODE_LANG7: number;
/** 物理键位 LANG8 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export declare const SCANCODE_LANG8: number;
/** 物理键位 LANG9 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export declare const SCANCODE_LANG9: number;
/** 物理键位 ALTERASE 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export declare const SCANCODE_ALTERASE: number;
/** 物理键位 SYSREQ 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export declare const SCANCODE_SYSREQ: number;
/** 物理键位 CANCEL 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export declare const SCANCODE_CANCEL: number;
/** 物理键位 CLEAR 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export declare const SCANCODE_CLEAR: number;
/** 物理键位 PRIOR 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export declare const SCANCODE_PRIOR: number;
/** 物理键位 RETURN2 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export declare const SCANCODE_RETURN2: number;
/** 物理键位 SEPARATOR 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export declare const SCANCODE_SEPARATOR: number;
/** 物理键位 OUT 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export declare const SCANCODE_OUT: number;
/** 物理键位 OPER 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export declare const SCANCODE_OPER: number;
/** 物理键位 CLEARAGAIN 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export declare const SCANCODE_CLEARAGAIN: number;
/** 物理键位 CRSEL 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export declare const SCANCODE_CRSEL: number;
/** 物理键位 EXSEL 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export declare const SCANCODE_EXSEL: number;
/** 物理键位 KP 00 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export declare const SCANCODE_KP_00: number;
/** 物理键位 KP 000 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export declare const SCANCODE_KP_000: number;
/** 物理键位 THOUSANDSSEPARATOR 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export declare const SCANCODE_THOUSANDSSEPARATOR: number;
/** 物理键位 DECIMALSEPARATOR 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export declare const SCANCODE_DECIMALSEPARATOR: number;
/** 物理键位 CURRENCYUNIT 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export declare const SCANCODE_CURRENCYUNIT: number;
/** 物理键位 CURRENCYSUBUNIT 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export declare const SCANCODE_CURRENCYSUBUNIT: number;
/** 物理键位 KP LEFTPAREN 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export declare const SCANCODE_KP_LEFTPAREN: number;
/** 物理键位 KP RIGHTPAREN 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export declare const SCANCODE_KP_RIGHTPAREN: number;
/** 物理键位 KP LEFTBRACE 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export declare const SCANCODE_KP_LEFTBRACE: number;
/** 物理键位 KP RIGHTBRACE 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export declare const SCANCODE_KP_RIGHTBRACE: number;
/** 物理键位 KP TAB 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export declare const SCANCODE_KP_TAB: number;
/** 物理键位 KP BACKSPACE 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export declare const SCANCODE_KP_BACKSPACE: number;
/** 物理键位 KP A 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export declare const SCANCODE_KP_A: number;
/** 物理键位 KP B 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export declare const SCANCODE_KP_B: number;
/** 物理键位 KP C 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export declare const SCANCODE_KP_C: number;
/** 物理键位 KP D 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export declare const SCANCODE_KP_D: number;
/** 物理键位 KP E 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export declare const SCANCODE_KP_E: number;
/** 物理键位 KP F 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export declare const SCANCODE_KP_F: number;
/** 物理键位 KP XOR 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export declare const SCANCODE_KP_XOR: number;
/** 物理键位 KP POWER 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export declare const SCANCODE_KP_POWER: number;
/** 物理键位 KP PERCENT 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export declare const SCANCODE_KP_PERCENT: number;
/** 物理键位 KP LESS 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export declare const SCANCODE_KP_LESS: number;
/** 物理键位 KP GREATER 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export declare const SCANCODE_KP_GREATER: number;
/** 物理键位 KP AMPERSAND 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export declare const SCANCODE_KP_AMPERSAND: number;
/** 物理键位 KP DBLAMPERSAND 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export declare const SCANCODE_KP_DBLAMPERSAND: number;
/** 物理键位 KP VERTICALBAR 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export declare const SCANCODE_KP_VERTICALBAR: number;
/** 物理键位 KP DBLVERTICALBAR 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export declare const SCANCODE_KP_DBLVERTICALBAR: number;
/** 物理键位 KP COLON 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export declare const SCANCODE_KP_COLON: number;
/** 物理键位 KP HASH 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export declare const SCANCODE_KP_HASH: number;
/** 物理键位 KP SPACE 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export declare const SCANCODE_KP_SPACE: number;
/** 物理键位 KP AT 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export declare const SCANCODE_KP_AT: number;
/** 物理键位 KP EXCLAM 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export declare const SCANCODE_KP_EXCLAM: number;
/** 物理键位 KP MEMSTORE 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export declare const SCANCODE_KP_MEMSTORE: number;
/** 物理键位 KP MEMRECALL 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export declare const SCANCODE_KP_MEMRECALL: number;
/** 物理键位 KP MEMCLEAR 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export declare const SCANCODE_KP_MEMCLEAR: number;
/** 物理键位 KP MEMADD 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export declare const SCANCODE_KP_MEMADD: number;
/** 物理键位 KP MEMSUBTRACT 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export declare const SCANCODE_KP_MEMSUBTRACT: number;
/** 物理键位 KP MEMMULTIPLY 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export declare const SCANCODE_KP_MEMMULTIPLY: number;
/** 物理键位 KP MEMDIVIDE 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export declare const SCANCODE_KP_MEMDIVIDE: number;
/** 物理键位 KP PLUSMINUS 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export declare const SCANCODE_KP_PLUSMINUS: number;
/** 物理键位 KP CLEAR 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export declare const SCANCODE_KP_CLEAR: number;
/** 物理键位 KP CLEARENTRY 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export declare const SCANCODE_KP_CLEARENTRY: number;
/** 物理键位 KP BINARY 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export declare const SCANCODE_KP_BINARY: number;
/** 物理键位 KP OCTAL 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export declare const SCANCODE_KP_OCTAL: number;
/** 物理键位 KP DECIMAL 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export declare const SCANCODE_KP_DECIMAL: number;
/** 物理键位 KP HEXADECIMAL 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export declare const SCANCODE_KP_HEXADECIMAL: number;
/** 物理键位 LCTRL 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export declare const SCANCODE_LCTRL: number;
/** 物理键位 LSHIFT 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export declare const SCANCODE_LSHIFT: number;
/** 物理键位 LALT 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export declare const SCANCODE_LALT: number;
/** 物理键位 LGUI 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export declare const SCANCODE_LGUI: number;
/** 物理键位 RCTRL 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export declare const SCANCODE_RCTRL: number;
/** 物理键位 RSHIFT 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export declare const SCANCODE_RSHIFT: number;
/** 物理键位 RALT 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export declare const SCANCODE_RALT: number;
/** 物理键位 RGUI 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export declare const SCANCODE_RGUI: number;
/** 物理键位 MODE 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export declare const SCANCODE_MODE: number;
/** 物理键位 AUDIONEXT 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export declare const SCANCODE_AUDIONEXT: number;
/** 物理键位 AUDIOPREV 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export declare const SCANCODE_AUDIOPREV: number;
/** 物理键位 AUDIOSTOP 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export declare const SCANCODE_AUDIOSTOP: number;
/** 物理键位 AUDIOPLAY 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export declare const SCANCODE_AUDIOPLAY: number;
/** 物理键位 AUDIOMUTE 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export declare const SCANCODE_AUDIOMUTE: number;
/** 物理键位 MEDIASELECT 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export declare const SCANCODE_MEDIASELECT: number;
/** 物理键位 WWW 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export declare const SCANCODE_WWW: number;
/** 物理键位 MAIL 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export declare const SCANCODE_MAIL: number;
/** 物理键位 CALCULATOR 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export declare const SCANCODE_CALCULATOR: number;
/** 物理键位 COMPUTER 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export declare const SCANCODE_COMPUTER: number;
/** 物理键位 AC SEARCH 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export declare const SCANCODE_AC_SEARCH: number;
/** 物理键位 AC HOME 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export declare const SCANCODE_AC_HOME: number;
/** 物理键位 AC BACK 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export declare const SCANCODE_AC_BACK: number;
/** 物理键位 AC FORWARD 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export declare const SCANCODE_AC_FORWARD: number;
/** 物理键位 AC STOP 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export declare const SCANCODE_AC_STOP: number;
/** 物理键位 AC REFRESH 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export declare const SCANCODE_AC_REFRESH: number;
/** 物理键位 AC BOOKMARKS 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export declare const SCANCODE_AC_BOOKMARKS: number;
/** 物理键位 BRIGHTNESSDOWN 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export declare const SCANCODE_BRIGHTNESSDOWN: number;
/** 物理键位 BRIGHTNESSUP 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export declare const SCANCODE_BRIGHTNESSUP: number;
/** 物理键位 DISPLAYSWITCH 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export declare const SCANCODE_DISPLAYSWITCH: number;
/** 物理键位 KBDILLUMTOGGLE 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export declare const SCANCODE_KBDILLUMTOGGLE: number;
/** 物理键位 KBDILLUMDOWN 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export declare const SCANCODE_KBDILLUMDOWN: number;
/** 物理键位 KBDILLUMUP 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export declare const SCANCODE_KBDILLUMUP: number;
/** 物理键位 EJECT 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export declare const SCANCODE_EJECT: number;
/** 物理键位 SLEEP 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export declare const SCANCODE_SLEEP: number;
/** 物理键位 APP1 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export declare const SCANCODE_APP1: number;
/** 物理键位 APP2 的扫描码，与键盘布局无关，可传给 GetScancodeDown。 */
export declare const SCANCODE_APP2: number;
/** HatPosition 枚举中的 CENTER 取值。 */
export declare const HAT_CENTER: number;
/** HatPosition 枚举中的 UP 取值。 */
export declare const HAT_UP: number;
/** HatPosition 枚举中的 RIGHT 取值。 */
export declare const HAT_RIGHT: number;
/** HatPosition 枚举中的 DOWN 取值。 */
export declare const HAT_DOWN: number;
/** HatPosition 枚举中的 LEFT 取值。 */
export declare const HAT_LEFT: number;
/** 手柄输入标识 BUTTON A，用于查询 JoystickState。 */
export declare const CONTROLLER_BUTTON_A: number;
/** 手柄输入标识 BUTTON B，用于查询 JoystickState。 */
export declare const CONTROLLER_BUTTON_B: number;
/** 手柄输入标识 BUTTON X，用于查询 JoystickState。 */
export declare const CONTROLLER_BUTTON_X: number;
/** 手柄输入标识 BUTTON Y，用于查询 JoystickState。 */
export declare const CONTROLLER_BUTTON_Y: number;
/** 手柄输入标识 BUTTON BACK，用于查询 JoystickState。 */
export declare const CONTROLLER_BUTTON_BACK: number;
/** 手柄输入标识 BUTTON GUIDE，用于查询 JoystickState。 */
export declare const CONTROLLER_BUTTON_GUIDE: number;
/** 手柄输入标识 BUTTON START，用于查询 JoystickState。 */
export declare const CONTROLLER_BUTTON_START: number;
/** 手柄输入标识 BUTTON LEFTSTICK，用于查询 JoystickState。 */
export declare const CONTROLLER_BUTTON_LEFTSTICK: number;
/** 手柄输入标识 BUTTON RIGHTSTICK，用于查询 JoystickState。 */
export declare const CONTROLLER_BUTTON_RIGHTSTICK: number;
/** 手柄输入标识 BUTTON LEFTSHOULDER，用于查询 JoystickState。 */
export declare const CONTROLLER_BUTTON_LEFTSHOULDER: number;
/** 手柄输入标识 BUTTON RIGHTSHOULDER，用于查询 JoystickState。 */
export declare const CONTROLLER_BUTTON_RIGHTSHOULDER: number;
/** 手柄输入标识 BUTTON DPAD UP，用于查询 JoystickState。 */
export declare const CONTROLLER_BUTTON_DPAD_UP: number;
/** 手柄输入标识 BUTTON DPAD DOWN，用于查询 JoystickState。 */
export declare const CONTROLLER_BUTTON_DPAD_DOWN: number;
/** 手柄输入标识 BUTTON DPAD LEFT，用于查询 JoystickState。 */
export declare const CONTROLLER_BUTTON_DPAD_LEFT: number;
/** 手柄输入标识 BUTTON DPAD RIGHT，用于查询 JoystickState。 */
export declare const CONTROLLER_BUTTON_DPAD_RIGHT: number;
/** 手柄输入标识 AXIS LEFTX，用于查询 JoystickState。 */
export declare const CONTROLLER_AXIS_LEFTX: number;
/** 手柄输入标识 AXIS LEFTY，用于查询 JoystickState。 */
export declare const CONTROLLER_AXIS_LEFTY: number;
/** 手柄输入标识 AXIS RIGHTX，用于查询 JoystickState。 */
export declare const CONTROLLER_AXIS_RIGHTX: number;
/** 手柄输入标识 AXIS RIGHTY，用于查询 JoystickState。 */
export declare const CONTROLLER_AXIS_RIGHTY: number;
/** 手柄输入标识 AXIS TRIGGERLEFT，用于查询 JoystickState。 */
export declare const CONTROLLER_AXIS_TRIGGERLEFT: number;
/** 手柄输入标识 AXIS TRIGGERRIGHT，用于查询 JoystickState。 */
export declare const CONTROLLER_AXIS_TRIGGERRIGHT: number;
/** JSONValueType 枚举中的 NULL 取值。 */
export declare const JSON_NULL: number;
/** JSONValueType 枚举中的 BOOL 取值。 */
export declare const JSON_BOOL: number;
/** JSONValueType 枚举中的 NUMBER 取值。 */
export declare const JSON_NUMBER: number;
/** JSONValueType 枚举中的 STRING 取值。 */
export declare const JSON_STRING: number;
/** JSONValueType 枚举中的 ARRAY 取值。 */
export declare const JSON_ARRAY: number;
/** JSONValueType 枚举中的 OBJECT 取值。 */
export declare const JSON_OBJECT: number;
/** JSONNumberType 枚举中的 NAN 取值。 */
export declare const JSONNT_NAN: number;
/** JSONNumberType 枚举中的 INT 取值。 */
export declare const JSONNT_INT: number;
/** JSONNumberType 枚举中的 UINT 取值。 */
export declare const JSONNT_UINT: number;
/** JSONNumberType 枚举中的 FLOAT DOUBLE 取值。 */
export declare const JSONNT_FLOAT_DOUBLE: number;
/** Serialized as "X_Positive". */
export declare const KAWAII_PHYSICS_BONE_FORWARD_X_POSITIVE: number;
/** Serialized as "X_Negative". */
export declare const KAWAII_PHYSICS_BONE_FORWARD_X_NEGATIVE: number;
/** Serialized as "Y_Positive". */
export declare const KAWAII_PHYSICS_BONE_FORWARD_Y_POSITIVE: number;
/** Serialized as "Y_Negative". */
export declare const KAWAII_PHYSICS_BONE_FORWARD_Y_NEGATIVE: number;
/** Serialized as "Z_Positive". */
export declare const KAWAII_PHYSICS_BONE_FORWARD_Z_POSITIVE: number;
/** Serialized as "Z_Negative". */
export declare const KAWAII_PHYSICS_BONE_FORWARD_Z_NEGATIVE: number;
/** Serialized as "None". */
export declare const KAWAII_PHYSICS_PLANAR_CONSTRAINT_NONE: number;
/** Serialized as "X". */
export declare const KAWAII_PHYSICS_PLANAR_CONSTRAINT_X: number;
/** Serialized as "Y". */
export declare const KAWAII_PHYSICS_PLANAR_CONSTRAINT_Y: number;
/** Serialized as "Z". */
export declare const KAWAII_PHYSICS_PLANAR_CONSTRAINT_Z: number;
/** Serialized as "Outer". */
export declare const KAWAII_PHYSICS_SPHERICAL_LIMIT_OUTER: number;
/** Serialized as "Inner". */
export declare const KAWAII_PHYSICS_SPHERICAL_LIMIT_INNER: number;
/** Serialized as "ComponentSpace". */
export declare const KAWAII_PHYSICS_SIMULATION_COMPONENT_SPACE: number;
/** Serialized as "WorldSpace". */
export declare const KAWAII_PHYSICS_SIMULATION_WORLD_SPACE: number;
/** Serialized as "BaseBoneSpace". */
export declare const KAWAII_PHYSICS_SIMULATION_BASE_BONE_SPACE: number;
/** Serialized as "Concrete". */
export declare const KAWAII_PHYSICS_XPBD_COMPLIANCE_CONCRETE: number;
/** Serialized as "Wood". */
export declare const KAWAII_PHYSICS_XPBD_COMPLIANCE_WOOD: number;
/** Serialized as "Leather". */
export declare const KAWAII_PHYSICS_XPBD_COMPLIANCE_LEATHER: number;
/** Serialized as "Tendon". */
export declare const KAWAII_PHYSICS_XPBD_COMPLIANCE_TENDON: number;
/** Serialized as "Rubber". */
export declare const KAWAII_PHYSICS_XPBD_COMPLIANCE_RUBBER: number;
/** Serialized as "Muscle". */
export declare const KAWAII_PHYSICS_XPBD_COMPLIANCE_MUSCLE: number;
/** Serialized as "Fat". */
export declare const KAWAII_PHYSICS_XPBD_COMPLIANCE_FAT: number;
/** Serialized as "Both". */
export declare const KAWAII_PHYSICS_SYNC_BONE_DIRECTION_BOTH: number;
/** Serialized as "Positive". */
export declare const KAWAII_PHYSICS_SYNC_BONE_DIRECTION_POSITIVE: number;
/** Serialized as "Negative". */
export declare const KAWAII_PHYSICS_SYNC_BONE_DIRECTION_NEGATIVE: number;
/** Serialized as "None". */
export declare const KAWAII_PHYSICS_SYNC_BONE_DIRECTION_NONE: number;
/** LightType 枚举中的 DIRECTIONAL 取值。 */
export declare const LIGHT_DIRECTIONAL: number;
/** LightType 枚举中的 SPOT 取值。 */
export declare const LIGHT_SPOT: number;
/** LightType 枚举中的 POINT 取值。 */
export declare const LIGHT_POINT: number;
/** LightType 枚举中的 RECT 取值。 */
export declare const LIGHT_RECT: number;
/** HighlightMode 枚举中的 NEVER 取值。 */
export declare const HM_NEVER: number;
/** HighlightMode 枚举中的 FOCUS 取值。 */
export declare const HM_FOCUS: number;
/** HighlightMode 枚举中的 ALWAYS 取值。 */
export declare const HM_ALWAYS: number;
/** 日志级别 TRACE，用于设置记录阈值。 */
export declare const LOG_TRACE: number;
/** 日志级别 DEBUG，用于设置记录阈值。 */
export declare const LOG_DEBUG: number;
/** 日志级别 INFO，用于设置记录阈值。 */
export declare const LOG_INFO: number;
/** 日志级别 WARNING，用于设置记录阈值。 */
export declare const LOG_WARNING: number;
/** 日志级别 ERROR，用于设置记录阈值。 */
export declare const LOG_ERROR: number;
/** 日志级别 NONE，用于设置记录阈值。 */
export declare const LOG_NONE: number;
/** Intersection 枚举中的 OUTSIDE 取值。 */
export declare const OUTSIDE: number;
/** Intersection 枚举中的 INTERSECTS 取值。 */
export declare const INTERSECTS: number;
/** Intersection 枚举中的 INSIDE 取值。 */
export declare const INSIDE: number;
/** 数学常量 PI。 */
export declare const M_PI: number;
/** 数学常量 HALF PI。 */
export declare const M_HALF_PI: number;
/** 数学常量 MIN INT。 */
export declare const M_MIN_INT: number;
/** 数学常量 MAX INT。 */
export declare const M_MAX_INT: number;
/** 数学常量 MIN UNSIGNED。 */
export declare const M_MIN_UNSIGNED: number;
/** 数学常量 MAX UNSIGNED。 */
export declare const M_MAX_UNSIGNED: number;
/** 数学常量 EPSILON。 */
export declare const M_EPSILON: number;
/** 数学常量 LARGE EPSILON。 */
export declare const M_LARGE_EPSILON: number;
/** 数学常量 MIN NEARCLIP。 */
export declare const M_MIN_NEARCLIP: number;
/** 数学常量 MAX FOV。 */
export declare const M_MAX_FOV: number;
/** 数学常量 LARGE VALUE。 */
export declare const M_LARGE_VALUE: number;
/** 数学常量 INFINITY。 */
export declare const M_INFINITY: number;
/** 数学常量 DEGTORAD。 */
export declare const M_DEGTORAD: number;
/** 数学常量 DEGTORAD 2。 */
export declare const M_DEGTORAD_2: number;
/** 数学常量 RADTODEG。 */
export declare const M_RADTODEG: number;
/** NVGsizeMethod 枚举中的 SIZE PIXEL 取值。 */
export declare const NVG_SIZE_PIXEL: number;
/** NVGsizeMethod 枚举中的 SIZE CHAR 取值。 */
export declare const NVG_SIZE_CHAR: number;
/** NVGtextScaleMode 枚举中的 TEXT SCALE FULL 取值。 */
export declare const NVG_TEXT_SCALE_FULL: number;
/** NVGtextScaleMode 枚举中的 TEXT SCALE DPR ONLY 取值。 */
export declare const NVG_TEXT_SCALE_DPR_ONLY: number;
/** NVGwinding 枚举中的 CCW 取值。 */
export declare const NVG_CCW: number;
/** NVGwinding 枚举中的 CW 取值。 */
export declare const NVG_CW: number;
/** NVGsolidity 枚举中的 SOLID 取值。 */
export declare const NVG_SOLID: number;
/** NVGsolidity 枚举中的 HOLE 取值。 */
export declare const NVG_HOLE: number;
/** NVGlineCap 枚举中的 BUTT 取值。 */
export declare const NVG_BUTT: number;
/** NVGlineCap 枚举中的 ROUND 取值。 */
export declare const NVG_ROUND: number;
/** NVGlineCap 枚举中的 SQUARE 取值。 */
export declare const NVG_SQUARE: number;
/** NVGlineCap 枚举中的 BEVEL 取值。 */
export declare const NVG_BEVEL: number;
/** NVGlineCap 枚举中的 MITER 取值。 */
export declare const NVG_MITER: number;
/** NVGalign 枚举中的 ALIGN LEFT 取值。 */
export declare const NVG_ALIGN_LEFT: number;
/** NVGalign 枚举中的 ALIGN CENTER 取值。 */
export declare const NVG_ALIGN_CENTER: number;
/** NVGalign 枚举中的 ALIGN RIGHT 取值。 */
export declare const NVG_ALIGN_RIGHT: number;
/** NVGalign 枚举中的 ALIGN CENTER VISUAL 取值。 */
export declare const NVG_ALIGN_CENTER_VISUAL: number;
/** NVGalign 枚举中的 ALIGN TOP 取值。 */
export declare const NVG_ALIGN_TOP: number;
/** NVGalign 枚举中的 ALIGN MIDDLE 取值。 */
export declare const NVG_ALIGN_MIDDLE: number;
/** NVGalign 枚举中的 ALIGN BOTTOM 取值。 */
export declare const NVG_ALIGN_BOTTOM: number;
/** NVGalign 枚举中的 ALIGN BASELINE 取值。 */
export declare const NVG_ALIGN_BASELINE: number;
/** NVGblendFactor 枚举中的 ZERO 取值。 */
export declare const NVG_ZERO: number;
/** NVGblendFactor 枚举中的 ONE 取值。 */
export declare const NVG_ONE: number;
/** NVGblendFactor 枚举中的 SRC COLOR 取值。 */
export declare const NVG_SRC_COLOR: number;
/** NVGblendFactor 枚举中的 ONE MINUS SRC COLOR 取值。 */
export declare const NVG_ONE_MINUS_SRC_COLOR: number;
/** NVGblendFactor 枚举中的 DST COLOR 取值。 */
export declare const NVG_DST_COLOR: number;
/** NVGblendFactor 枚举中的 ONE MINUS DST COLOR 取值。 */
export declare const NVG_ONE_MINUS_DST_COLOR: number;
/** NVGblendFactor 枚举中的 SRC ALPHA 取值。 */
export declare const NVG_SRC_ALPHA: number;
/** NVGblendFactor 枚举中的 ONE MINUS SRC ALPHA 取值。 */
export declare const NVG_ONE_MINUS_SRC_ALPHA: number;
/** NVGblendFactor 枚举中的 DST ALPHA 取值。 */
export declare const NVG_DST_ALPHA: number;
/** NVGblendFactor 枚举中的 ONE MINUS DST ALPHA 取值。 */
export declare const NVG_ONE_MINUS_DST_ALPHA: number;
/** NVGblendFactor 枚举中的 SRC ALPHA SATURATE 取值。 */
export declare const NVG_SRC_ALPHA_SATURATE: number;
/** NVGcompositeOperation 枚举中的 SOURCE OVER 取值。 */
export declare const NVG_SOURCE_OVER: number;
/** NVGcompositeOperation 枚举中的 SOURCE IN 取值。 */
export declare const NVG_SOURCE_IN: number;
/** NVGcompositeOperation 枚举中的 SOURCE OUT 取值。 */
export declare const NVG_SOURCE_OUT: number;
/** NVGcompositeOperation 枚举中的 ATOP 取值。 */
export declare const NVG_ATOP: number;
/** NVGcompositeOperation 枚举中的 DESTINATION OVER 取值。 */
export declare const NVG_DESTINATION_OVER: number;
/** NVGcompositeOperation 枚举中的 DESTINATION IN 取值。 */
export declare const NVG_DESTINATION_IN: number;
/** NVGcompositeOperation 枚举中的 DESTINATION OUT 取值。 */
export declare const NVG_DESTINATION_OUT: number;
/** NVGcompositeOperation 枚举中的 DESTINATION ATOP 取值。 */
export declare const NVG_DESTINATION_ATOP: number;
/** NVGcompositeOperation 枚举中的 LIGHTER 取值。 */
export declare const NVG_LIGHTER: number;
/** NVGcompositeOperation 枚举中的 COPY 取值。 */
export declare const NVG_COPY: number;
/** NVGcompositeOperation 枚举中的 XOR 取值。 */
export declare const NVG_XOR: number;
/** NVGimageFlags 枚举中的 IMAGE GENERATE MIPMAPS 取值。 */
export declare const NVG_IMAGE_GENERATE_MIPMAPS: number;
/** NVGimageFlags 枚举中的 IMAGE REPEATX 取值。 */
export declare const NVG_IMAGE_REPEATX: number;
/** NVGimageFlags 枚举中的 IMAGE REPEATY 取值。 */
export declare const NVG_IMAGE_REPEATY: number;
/** NVGimageFlags 枚举中的 IMAGE FLIPY 取值。 */
export declare const NVG_IMAGE_FLIPY: number;
/** NVGimageFlags 枚举中的 IMAGE PREMULTIPLIED 取值。 */
export declare const NVG_IMAGE_PREMULTIPLIED: number;
/** NVGimageFlags 枚举中的 IMAGE NEAREST 取值。 */
export declare const NVG_IMAGE_NEAREST: number;
/** NVGColorSpace 枚举中的 COLOR GAMMA 取值。 */
export declare const NVG_COLOR_GAMMA: number;
/** NVGColorSpace 枚举中的 COLOR LINEAR 取值。 */
export declare const NVG_COLOR_LINEAR: number;
/** NavmeshPartitionType 枚举中的 PARTITION WATERSHED 取值。 */
export declare const NAVMESH_PARTITION_WATERSHED: number;
/** NavmeshPartitionType 枚举中的 PARTITION MONOTONE 取值。 */
export declare const NAVMESH_PARTITION_MONOTONE: number;
/** boolean 枚举中的 AUTO SEND IDENTITY 取值。 */
export declare const NETWORK_AUTO_SEND_IDENTITY: boolean;
/** 创建参与网络复制的节点或组件。 */
export declare const REPLICATED: number;
/** 只在本端创建节点或组件，不参与网络同步。 */
export declare const LOCAL: number;
/** 以节点自身的坐标轴解释变换。 */
export declare const TS_LOCAL: number;
/** 以父节点的坐标轴解释变换。 */
export declare const TS_PARENT: number;
/** 以世界坐标轴解释变换。 */
export declare const TS_WORLD: number;
/** WrapMode 枚举中的 LOOP 取值。 */
export declare const WM_LOOP: number;
/** WrapMode 枚举中的 ONCE 取值。 */
export declare const WM_ONCE: number;
/** WrapMode 枚举中的 CLAMP 取值。 */
export declare const WM_CLAMP: number;
/** RayQueryLevel 枚举中的 AABB 取值。 */
export declare const RAY_AABB: number;
/** RayQueryLevel 枚举中的 OBB 取值。 */
export declare const RAY_OBB: number;
/** RayQueryLevel 枚举中的 TRIANGLE 取值。 */
export declare const RAY_TRIANGLE: number;
/** RayQueryLevel 枚举中的 TRIANGLE UV 取值。 */
export declare const RAY_TRIANGLE_UV: number;
/** RayQueryLevel 枚举中的 CONVEXHULL 取值。 */
export declare const RAY_CONVEXHULL: number;
/** PackageIOMode 枚举中的 AUTO CLOSE 取值。 */
export declare const PACKAGE_AUTO_CLOSE: number;
/** PackageIOMode 枚举中的 HOLDING 取值。 */
export declare const PACKAGE_HOLDING: number;
/** Maximum package iomode. */
export declare const MAX_PACKAGE_IOMODE: number;
/** PaintBlendMode 枚举中的 BLEND REPLACE 取值。 */
export declare const PAINT_BLEND_REPLACE: number;
/** PaintBlendMode 枚举中的 BLEND ADD 取值。 */
export declare const PAINT_BLEND_ADD: number;
/** PaintBlendMode 枚举中的 BLEND ERASE 取值。 */
export declare const PAINT_BLEND_ERASE: number;
/** AnimParamType 枚举中的 PARAM FLOAT 取值。 */
export declare const ANIM_PARAM_FLOAT: number;
/** AnimParamType 枚举中的 PARAM INT 取值。 */
export declare const ANIM_PARAM_INT: number;
/** AnimParamType 枚举中的 PARAM BOOL 取值。 */
export declare const ANIM_PARAM_BOOL: number;
/** AnimParamType 枚举中的 PARAM TRIGGER 取值。 */
export declare const ANIM_PARAM_TRIGGER: number;
/** EmitterType 枚举中的 SPHERE 取值。 */
export declare const EMITTER_SPHERE: number;
/** EmitterType 枚举中的 BOX 取值。 */
export declare const EMITTER_BOX: number;
/** EmitterType2D 枚举中的 TYPE GRAVITY 取值。 */
export declare const EMITTER_TYPE_GRAVITY: number;
/** EmitterType2D 枚举中的 TYPE RADIAL 取值。 */
export declare const EMITTER_TYPE_RADIAL: number;
/** RenderCommandType 枚举中的 NONE 取值。 */
export declare const CMD_NONE: number;
/** RenderCommandType 枚举中的 CLEAR 取值。 */
export declare const CMD_CLEAR: number;
/** RenderCommandType 枚举中的 SCENEPASS 取值。 */
export declare const CMD_SCENEPASS: number;
/** RenderCommandType 枚举中的 QUAD 取值。 */
export declare const CMD_QUAD: number;
/** RenderCommandType 枚举中的 FORWARDLIGHTS 取值。 */
export declare const CMD_FORWARDLIGHTS: number;
/** RenderCommandType 枚举中的 LIGHTVOLUMES 取值。 */
export declare const CMD_LIGHTVOLUMES: number;
/** RenderCommandType 枚举中的 RENDERUI 取值。 */
export declare const CMD_RENDERUI: number;
/** RenderCommandType 枚举中的 SENDEVENT 取值。 */
export declare const CMD_SENDEVENT: number;
/** RenderCommandType 枚举中的 GBUFFERPOSTPROCESS 取值。 */
export declare const CMD_GBUFFERPOSTPROCESS: number;
/** RenderCommandType 枚举中的 VOLUMETRIC CLOUD 取值。 */
export declare const CMD_VOLUMETRIC_CLOUD: number;
/** RenderCommandType 枚举中的 VOLUMETRIC CLOUD SHADOW 取值。 */
export declare const CMD_VOLUMETRIC_CLOUD_SHADOW: number;
/** RenderCommandType 枚举中的 VOLUMETRIC CLOUD TEMPORAL 取值。 */
export declare const CMD_VOLUMETRIC_CLOUD_TEMPORAL: number;
/** RenderCommandType 枚举中的 VOLUMETRIC CLOUD SKY AO 取值。 */
export declare const CMD_VOLUMETRIC_CLOUD_SKY_AO: number;
/** RenderCommandType 枚举中的 SKY ATMOSPHERE 取值。 */
export declare const CMD_SKY_ATMOSPHERE: number;
/** RenderCommandType 枚举中的 SKY ATMOSPHERE VIEW 取值。 */
export declare const CMD_SKY_ATMOSPHERE_VIEW: number;
/** RenderCommandType 枚举中的 LIGHT FUNCTION 取值。 */
export declare const CMD_LIGHT_FUNCTION: number;
/** RenderCommandType 枚举中的 VOLUMETRIC CLOUD COMPOSE 取值。 */
export declare const CMD_VOLUMETRIC_CLOUD_COMPOSE: number;
/** RenderCommandSortMode 枚举中的 FRONTTOBACK 取值。 */
export declare const SORT_FRONTTOBACK: number;
/** RenderCommandSortMode 枚举中的 BACKTOFRONT 取值。 */
export declare const SORT_BACKTOFRONT: number;
/** RenderCommandRole 枚举中的 ROLE NONE 取值。 */
export declare const RP_ROLE_NONE: number;
/** RenderCommandRole 枚举中的 ROLE TAA RESOLVE 取值。 */
export declare const RP_ROLE_TAA_RESOLVE: number;
/** RenderCommandRole 枚举中的 ROLE CAMERA MOTION 取值。 */
export declare const RP_ROLE_CAMERA_MOTION: number;
/** RenderCommandRole 枚举中的 ROLE OBJECT MOTION 取值。 */
export declare const RP_ROLE_OBJECT_MOTION: number;
/** RenderCommandRole 枚举中的 ROLE COMPUTE SSAO 取值。 */
export declare const RP_ROLE_COMPUTE_SSAO: number;
/** RenderCommandRole 枚举中的 ROLE VDM DEPTH 取值。 */
export declare const RP_ROLE_VDM_DEPTH: number;
/** RenderCommandRole 枚举中的 ROLE GBUFFER 取值。 */
export declare const RP_ROLE_GBUFFER: number;
/** RenderCommandRole 枚举中的 ROLE SCENE DEPTH HISTORY 取值。 */
export declare const RP_ROLE_SCENE_DEPTH_HISTORY: number;
/** RenderCommandRole 枚举中的 ROLE WATERLINE 取值。 */
export declare const RP_ROLE_WATERLINE: number;
/** RenderCommandRole 枚举中的 ROLE REFLECTION HISTORY 取值。 */
export declare const RP_ROLE_REFLECTION_HISTORY: number;
/** TemporalShadowContract 枚举中的 SHADOW CONTRACT NONE 取值。 */
export declare const TEMPORAL_SHADOW_CONTRACT_NONE: number;
/** TemporalShadowContract 枚举中的 SHADOW CONTRACT DEFERRED V1 取值。 */
export declare const TEMPORAL_SHADOW_CONTRACT_DEFERRED_V1: number;
/** RenderPathInputType 枚举中的 INPUT TEXTURE 取值。 */
export declare const RP_INPUT_TEXTURE: number;
/** RenderPathInputType 枚举中的 INPUT TEXTURE2D 取值。 */
export declare const RP_INPUT_TEXTURE2D: number;
/** RenderPathInputType 枚举中的 INPUT TEXTURE3D 取值。 */
export declare const RP_INPUT_TEXTURE3D: number;
/** RenderPathInputType 枚举中的 INPUT TEXTURECUBE 取值。 */
export declare const RP_INPUT_TEXTURECUBE: number;
/** RenderPathInputType 枚举中的 INPUT TEXTURE2DARRAY 取值。 */
export declare const RP_INPUT_TEXTURE2DARRAY: number;
/** RenderTargetSizeMode 枚举中的 ABSOLUTE 取值。 */
export declare const SIZE_ABSOLUTE: number;
/** RenderTargetSizeMode 枚举中的 VIEWPORTDIVISOR 取值。 */
export declare const SIZE_VIEWPORTDIVISOR: number;
/** RenderTargetSizeMode 枚举中的 VIEWPORTMULTIPLIER 取值。 */
export declare const SIZE_VIEWPORTMULTIPLIER: number;
/** TrailType 枚举中的 FACE CAMERA 取值。 */
export declare const TT_FACE_CAMERA: number;
/** TrailType 枚举中的 BONE 取值。 */
export declare const TT_BONE: number;
/** CollisionEventMode 枚举中的 NEVER 取值。 */
export declare const COLLISION_NEVER: number;
/** CollisionEventMode 枚举中的 ACTIVE 取值。 */
export declare const COLLISION_ACTIVE: number;
/** CollisionEventMode 枚举中的 ALWAYS 取值。 */
export declare const COLLISION_ALWAYS: number;
/** BodyType2D 枚举中的 STATIC 取值。 */
export declare const BT_STATIC: number;
/** BodyType2D 枚举中的 KINEMATIC 取值。 */
export declare const BT_KINEMATIC: number;
/** BodyType2D 枚举中的 DYNAMIC 取值。 */
export declare const BT_DYNAMIC: number;
/** LoadMode 枚举中的 RESOURCES ONLY 取值。 */
export declare const LOAD_RESOURCES_ONLY: number;
/** LoadMode 枚举中的 SCENE 取值。 */
export declare const LOAD_SCENE: number;
/** LoadMode 枚举中的 SCENE AND RESOURCES 取值。 */
export declare const LOAD_SCENE_AND_RESOURCES: number;
/** First replicated id constant for Scene. */
export declare const FIRST_REPLICATED_ID: number;
/** Last replicated id constant for Scene. */
export declare const LAST_REPLICATED_ID: number;
/** First local id constant for Scene. */
export declare const FIRST_LOCAL_ID: number;
/** Last local id constant for Scene. */
export declare const LAST_LOCAL_ID: number;
/** SkyAtmosphereTransformMode 枚举中的 TOP AT WORLD ORIGIN 取值。 */
export declare const ATMOSPHERE_TOP_AT_WORLD_ORIGIN: number;
/** SkyAtmosphereTransformMode 枚举中的 TOP AT COMPONENT 取值。 */
export declare const ATMOSPHERE_TOP_AT_COMPONENT: number;
/** SkyAtmosphereTransformMode 枚举中的 CENTER AT COMPONENT 取值。 */
export declare const ATMOSPHERE_CENTER_AT_COMPONENT: number;
/** SkyCaptureUpdateMode 枚举中的 CAPTURE MANUAL 取值。 */
export declare const SKY_CAPTURE_MANUAL: number;
/** SkyCaptureUpdateMode 枚举中的 CAPTURE ON CHANGE 取值。 */
export declare const SKY_CAPTURE_ON_CHANGE: number;
/** SkyCaptureUpdateMode 枚举中的 CAPTURE CONTINUOUS 取值。 */
export declare const SKY_CAPTURE_CONTINUOUS: number;
/** SkyCaptureSource 枚举中的 CAPTURE SKYBOX 取值。 */
export declare const SKY_CAPTURE_SKYBOX: number;
/** SkyCaptureSource 枚举中的 CAPTURE ATMOSPHERE 取值。 */
export declare const SKY_CAPTURE_ATMOSPHERE: number;
/** SoundDistanceModel 枚举中的 LINEAR 取值。 */
export declare const DISTANCE_LINEAR: number;
/** SoundDistanceModel 枚举中的 INVERSE 取值。 */
export declare const DISTANCE_INVERSE: number;
/** SoundDistanceModel 枚举中的 EXPONENTIAL 取值。 */
export declare const DISTANCE_EXPONENTIAL: number;
/** SoundPanningModel 枚举中的 LINEAR 取值。 */
export declare const PANNING_LINEAR: number;
/** SoundPanningModel 枚举中的 EQUAL POWER 取值。 */
export declare const PANNING_EQUAL_POWER: number;
/** InterpolationMode 枚举中的 CURVE 取值。 */
export declare const BEZIER_CURVE: number;
/** InterpolationMode 枚举中的 ROM CURVE 取值。 */
export declare const CATMULL_ROM_CURVE: number;
/** InterpolationMode 枚举中的 CURVE 取值。 */
export declare const LINEAR_CURVE: number;
/** InterpolationMode 枚举中的 ROM FULL CURVE 取值。 */
export declare const CATMULL_ROM_FULL_CURVE: number;
/** PassLightingMode 枚举中的 UNLIT 取值。 */
export declare const LIGHTING_UNLIT: number;
/** PassLightingMode 枚举中的 PERVERTEX 取值。 */
export declare const LIGHTING_PERVERTEX: number;
/** PassLightingMode 枚举中的 PERPIXEL 取值。 */
export declare const LIGHTING_PERPIXEL: number;
/** TextEffect 枚举中的 NONE 取值。 */
export declare const TE_NONE: number;
/** TextEffect 枚举中的 SHADOW 取值。 */
export declare const TE_SHADOW: number;
/** TextEffect 枚举中的 STROKE 取值。 */
export declare const TE_STROKE: number;
/** Orientation2D 枚举中的 ORTHOGONAL 取值。 */
export declare const O_ORTHOGONAL: number;
/** Orientation2D 枚举中的 ISOMETRIC 取值。 */
export declare const O_ISOMETRIC: number;
/** Orientation2D 枚举中的 STAGGERED 取值。 */
export declare const O_STAGGERED: number;
/** Orientation2D 枚举中的 HEXAGONAL 取值。 */
export declare const O_HEXAGONAL: number;
/** TileMapLayerType2D 枚举中的 TILE LAYER 取值。 */
export declare const LT_TILE_LAYER: number;
/** TileMapLayerType2D 枚举中的 OBJECT GROUP 取值。 */
export declare const LT_OBJECT_GROUP: number;
/** TileMapLayerType2D 枚举中的 IMAGE LAYER 取值。 */
export declare const LT_IMAGE_LAYER: number;
/** TileMapLayerType2D 枚举中的 INVALID 取值。 */
export declare const LT_INVALID: number;
/** TileMapObjectType2D 枚举中的 RECTANGLE 取值。 */
export declare const OT_RECTANGLE: number;
/** TileMapObjectType2D 枚举中的 ELLIPSE 取值。 */
export declare const OT_ELLIPSE: number;
/** TileMapObjectType2D 枚举中的 POLYGON 取值。 */
export declare const OT_POLYGON: number;
/** TileMapObjectType2D 枚举中的 POLYLINE 取值。 */
export declare const OT_POLYLINE: number;
/** TileMapObjectType2D 枚举中的 TILE 取值。 */
export declare const OT_TILE: number;
/** TileMapObjectType2D 枚举中的 INVALID 取值。 */
export declare const OT_INVALID: number;
/** Flip horizontal constant for TileMapDefs2D. */
export declare const FLIP_HORIZONTAL: number;
/** Flip vertical constant for TileMapDefs2D. */
export declare const FLIP_VERTICAL: number;
/** Flip diagonal constant for TileMapDefs2D. */
export declare const FLIP_DIAGONAL: number;
/** Flip reserved constant for TileMapDefs2D. */
export declare const FLIP_RESERVED: number;
/** Flip all constant for TileMapDefs2D. */
export declare const FLIP_ALL: number;
/** TransportProtocol 枚举中的 SLIKENET 取值。 */
export declare const TRANSPORT_SLIKENET: number;
/** TransportProtocol 枚举中的 WEBSOCKET 取值。 */
export declare const TRANSPORT_WEBSOCKET: number;
/** TransportProtocol 枚举中的 KCP 取值。 */
export declare const TRANSPORT_KCP: number;
/** FontHintLevel 枚举中的 HINT LEVEL NONE 取值。 */
export declare const FONT_HINT_LEVEL_NONE: number;
/** FontHintLevel 枚举中的 HINT LEVEL LIGHT 取值。 */
export declare const FONT_HINT_LEVEL_LIGHT: number;
/** FontHintLevel 枚举中的 HINT LEVEL NORMAL 取值。 */
export declare const FONT_HINT_LEVEL_NORMAL: number;
/** HorizontalAlignment 枚举中的 LEFT 取值。 */
export declare const HA_LEFT: number;
/** HorizontalAlignment 枚举中的 CENTER 取值。 */
export declare const HA_CENTER: number;
/** HorizontalAlignment 枚举中的 RIGHT 取值。 */
export declare const HA_RIGHT: number;
/** HorizontalAlignment 枚举中的 CUSTOM 取值。 */
export declare const HA_CUSTOM: number;
/** VerticalAlignment 枚举中的 TOP 取值。 */
export declare const VA_TOP: number;
/** VerticalAlignment 枚举中的 CENTER 取值。 */
export declare const VA_CENTER: number;
/** VerticalAlignment 枚举中的 BOTTOM 取值。 */
export declare const VA_BOTTOM: number;
/** VerticalAlignment 枚举中的 CUSTOM 取值。 */
export declare const VA_CUSTOM: number;
/** Corner 枚举中的 TOPLEFT 取值。 */
export declare const C_TOPLEFT: number;
/** Corner 枚举中的 TOPRIGHT 取值。 */
export declare const C_TOPRIGHT: number;
/** Corner 枚举中的 BOTTOMLEFT 取值。 */
export declare const C_BOTTOMLEFT: number;
/** Corner 枚举中的 BOTTOMRIGHT 取值。 */
export declare const C_BOTTOMRIGHT: number;
/** Maximum uielement corners. */
export declare const MAX_UIELEMENT_CORNERS: number;
/** Orientation 枚举中的 HORIZONTAL 取值。 */
export declare const O_HORIZONTAL: number;
/** Orientation 枚举中的 VERTICAL 取值。 */
export declare const O_VERTICAL: number;
/** FocusMode 枚举中的 NOTFOCUSABLE 取值。 */
export declare const FM_NOTFOCUSABLE: number;
/** FocusMode 枚举中的 RESETFOCUS 取值。 */
export declare const FM_RESETFOCUS: number;
/** FocusMode 枚举中的 FOCUSABLE 取值。 */
export declare const FM_FOCUSABLE: number;
/** FocusMode 枚举中的 FOCUSABLE DEFOCUSABLE 取值。 */
export declare const FM_FOCUSABLE_DEFOCUSABLE: number;
/** LayoutMode 枚举中的 FREE 取值。 */
export declare const LM_FREE: number;
/** LayoutMode 枚举中的 HORIZONTAL 取值。 */
export declare const LM_HORIZONTAL: number;
/** LayoutMode 枚举中的 VERTICAL 取值。 */
export declare const LM_VERTICAL: number;
/** TraversalMode 枚举中的 BREADTH FIRST 取值。 */
export declare const TM_BREADTH_FIRST: number;
/** TraversalMode 枚举中的 DEPTH FIRST 取值。 */
export declare const TM_DEPTH_FIRST: number;
/** Dd disabled constant for UIElement. */
export declare const DD_DISABLED: number;
/** Dd source constant for UIElement. */
export declare const DD_SOURCE: number;
/** Dd target constant for UIElement. */
export declare const DD_TARGET: number;
/** Dd source and target constant for UIElement. */
export declare const DD_SOURCE_AND_TARGET: number;
/** InterpMethod 枚举中的 NONE 取值。 */
export declare const IM_NONE: number;
/** InterpMethod 枚举中的 LINEAR 取值。 */
export declare const IM_LINEAR: number;
/** InterpMethod 枚举中的 SPLINE 取值。 */
export declare const IM_SPLINE: number;
/** Variant 的 NONE 类型标识。 */
export declare const VAR_NONE: number;
/** Variant 的 INT 类型标识。 */
export declare const VAR_INT: number;
/** Variant 的 BOOL 类型标识。 */
export declare const VAR_BOOL: number;
/** Variant 的 FLOAT 类型标识。 */
export declare const VAR_FLOAT: number;
/** Variant 的 VECTOR2 类型标识。 */
export declare const VAR_VECTOR2: number;
/** Variant 的 VECTOR3 类型标识。 */
export declare const VAR_VECTOR3: number;
/** Variant 的 VECTOR4 类型标识。 */
export declare const VAR_VECTOR4: number;
/** Variant 的 QUATERNION 类型标识。 */
export declare const VAR_QUATERNION: number;
/** Variant 的 COLOR 类型标识。 */
export declare const VAR_COLOR: number;
/** Variant 的 STRING 类型标识。 */
export declare const VAR_STRING: number;
/** Variant 的 BUFFER 类型标识。 */
export declare const VAR_BUFFER: number;
/** Variant 的 VOIDPTR 类型标识。 */
export declare const VAR_VOIDPTR: number;
/** Variant 的 RESOURCEREF 类型标识。 */
export declare const VAR_RESOURCEREF: number;
/** Variant 的 RESOURCEREFLIST 类型标识。 */
export declare const VAR_RESOURCEREFLIST: number;
/** Variant 的 VARIANTVECTOR 类型标识。 */
export declare const VAR_VARIANTVECTOR: number;
/** Variant 的 VARIANTMAP 类型标识。 */
export declare const VAR_VARIANTMAP: number;
/** Variant 的 INTRECT 类型标识。 */
export declare const VAR_INTRECT: number;
/** Variant 的 INTVECTOR2 类型标识。 */
export declare const VAR_INTVECTOR2: number;
/** Variant 的 PTR 类型标识。 */
export declare const VAR_PTR: number;
/** Variant 的 MATRIX3 类型标识。 */
export declare const VAR_MATRIX3: number;
/** Variant 的 MATRIX3X4 类型标识。 */
export declare const VAR_MATRIX3X4: number;
/** Variant 的 MATRIX4 类型标识。 */
export declare const VAR_MATRIX4: number;
/** Variant 的 DOUBLE 类型标识。 */
export declare const VAR_DOUBLE: number;
/** Variant 的 STRINGVECTOR 类型标识。 */
export declare const VAR_STRINGVECTOR: number;
/** Variant 的 RECT 类型标识。 */
export declare const VAR_RECT: number;
/** Variant 的 INTVECTOR3 类型标识。 */
export declare const VAR_INTVECTOR3: number;
/** Variant 的 INT64 类型标识。 */
export declare const VAR_INT64: number;
/** Variant 的 CUSTOM HEAP 类型标识。 */
export declare const VAR_CUSTOM_HEAP: number;
/** Variant 的 CUSTOM STACK 类型标识。 */
export declare const VAR_CUSTOM_STACK: number;
/** Variant 的 STRINGVARIANTMAP 类型标识。 */
export declare const VAR_STRINGVARIANTMAP: number;
/** Maximum var types. */
export declare const MAX_VAR_TYPES: number;
/** VideoState 枚举中的 STOPPED 取值。 */
export declare const VIDEO_STOPPED: number;
/** VideoState 枚举中的 PLAYING 取值。 */
export declare const VIDEO_PLAYING: number;
/** VideoState 枚举中的 PAUSED 取值。 */
export declare const VIDEO_PAUSED: number;
/** VideoState 枚举中的 ENDED 取值。 */
export declare const VIDEO_ENDED: number;
/** Loading succeeded */
export declare const VIDEO_LOAD_SUCCESS: number;
/** Failed to create decoder (platform not supported) */
export declare const VIDEO_LOAD_ERROR_NO_DECODER: number;
/** Source path could not be resolved */
export declare const VIDEO_LOAD_ERROR_SOURCE_NOT_FOUND: number;
/** Decoder Open() failed (unsupported codec, corrupt file, etc.) */
export declare const VIDEO_LOAD_ERROR_OPEN_FAILED: number;
/** Texture initialization failed */
export declare const VIDEO_LOAD_ERROR_TEXTURE_FAILED: number;
/** Loading was cancelled */
export declare const VIDEO_LOAD_ERROR_CANCELLED: number;
/** VolumetricCloudSkyLightingMode 枚举中的 SKY ZONE CAPTURED 取值。 */
export declare const CLOUD_SKY_ZONE_CAPTURED: number;
/** VolumetricCloudSkyLightingMode 枚举中的 SKY DIRECTIONAL ONLY 取值。 */
export declare const CLOUD_SKY_DIRECTIONAL_ONLY: number;
/** VolumetricCloudSkyLightingMode 枚举中的 SKY AUTO 取值。 */
export declare const CLOUD_SKY_AUTO: number;
/** Supported by a walkable surface. */
export declare const VOXEL_CHARACTER_ON_GROUND: number;
/** Touching support that exceeds the configured maximum slope. */
export declare const VOXEL_CHARACTER_ON_STEEP_GROUND: number;
/** Touching geometry without stable supporting contact. */
export declare const VOXEL_CHARACTER_NOT_SUPPORTED: number;
/** No supporting contact. */
export declare const VOXEL_CHARACTER_IN_AIR: number;
/** One rotational degree of freedom around the local constraint axis. */
export declare const VOXEL_CONSTRAINT_HINGE: number;
/** Lock all relative translation and rotation. */
export declare const VOXEL_CONSTRAINT_FIXED: number;
/** One translational degree of freedom along the local constraint axis. */
export declare const VOXEL_CONSTRAINT_SLIDER: number;
/** Three-degree-of-freedom point joint for hitches and shackles. */
export declare const VOXEL_CONSTRAINT_BALL: number;
/** Trace the complete voxel occupancy hierarchy for every shadow ray. */
export declare const VOXEL_SHADOW_QUERY_ACCURATE: number;
/** Trace the sparse hierarchy used by the default lighting path. */
export declare const VOXEL_SHADOW_QUERY_SPARSE: number;
/** Use the cheapest banded ambient shadow approximation. */
export declare const VOXEL_SHADOW_QUERY_SUPER_SPARSE: number;
/** Voxel palette replicated constant for VoxelPhysicsWorld. */
export declare const VOXEL_PALETTE_REPLICATED: number;
/** Voxel palette local constant for VoxelPhysicsWorld. */
export declare const VOXEL_PALETTE_LOCAL: number;
/** Derive collision directly from voxel occupancy. */
export declare const VOXEL_COLLISION_SHAPE_AUTO: number;
/** Use an authored analytic box. */
export declare const VOXEL_COLLISION_SHAPE_BOX: number;
/** Use an authored analytic sphere. */
export declare const VOXEL_COLLISION_SHAPE_SPHERE: number;
/** Use an authored analytic capsule. */
export declare const VOXEL_COLLISION_SHAPE_CAPSULE: number;
/** Use an authored analytic cylinder. */
export declare const VOXEL_COLLISION_SHAPE_CYLINDER: number;
/** Voxel client presentation only constant for VoxelVolume. */
export declare const VOXEL_CLIENT_PRESENTATION_ONLY: number;
/** Voxel client simulated constant for VoxelVolume. */
export declare const VOXEL_CLIENT_SIMULATED: number;
/** Voxel client collision proxy constant for VoxelVolume. */
export declare const VOXEL_CLIENT_COLLISION_PROXY: number;
/** WaterSurfaceStatus 枚举中的 SURFACE NO DOMAIN 取值。 */
export declare const WATER_SURFACE_NO_DOMAIN: number;
/** WaterSurfaceStatus 枚举中的 SURFACE UNSUPPORTED 取值。 */
export declare const WATER_SURFACE_UNSUPPORTED: number;
/** WaterSurfaceStatus 枚举中的 SURFACE INVALID 取值。 */
export declare const WATER_SURFACE_INVALID: number;
/** WaterSurfaceStatus 枚举中的 SURFACE VALID 取值。 */
export declare const WATER_SURFACE_VALID: number;
/** WaterQueryStatus 枚举中的 NO DOMAIN 取值。 */
export declare const WATER_NO_DOMAIN: number;
/** WaterQueryStatus 枚举中的 QUERY UNKNOWN 取值。 */
export declare const WATER_QUERY_UNKNOWN: number;
/** WaterQueryStatus 枚举中的 ABOVE 取值。 */
export declare const WATER_ABOVE: number;
/** WaterQueryStatus 枚举中的 UNDERWATER 取值。 */
export declare const WATER_UNDERWATER: number;
/** WindowDragMode 枚举中的 NONE 取值。 */
export declare const DRAG_NONE: number;
/** WindowDragMode 枚举中的 MOVE 取值。 */
export declare const DRAG_MOVE: number;
/** WindowDragMode 枚举中的 RESIZE TOPLEFT 取值。 */
export declare const DRAG_RESIZE_TOPLEFT: number;
/** WindowDragMode 枚举中的 RESIZE TOP 取值。 */
export declare const DRAG_RESIZE_TOP: number;
/** WindowDragMode 枚举中的 RESIZE TOPRIGHT 取值。 */
export declare const DRAG_RESIZE_TOPRIGHT: number;
/** WindowDragMode 枚举中的 RESIZE RIGHT 取值。 */
export declare const DRAG_RESIZE_RIGHT: number;
/** WindowDragMode 枚举中的 RESIZE BOTTOMRIGHT 取值。 */
export declare const DRAG_RESIZE_BOTTOMRIGHT: number;
/** WindowDragMode 枚举中的 RESIZE BOTTOM 取值。 */
export declare const DRAG_RESIZE_BOTTOM: number;
/** WindowDragMode 枚举中的 RESIZE BOTTOMLEFT 取值。 */
export declare const DRAG_RESIZE_BOTTOMLEFT: number;
/** WindowDragMode 枚举中的 RESIZE LEFT 取值。 */
export declare const DRAG_RESIZE_LEFT: number;
/** YGAlign 枚举中的 YGAlignAuto 取值。 */
export declare const YGAlignAuto: number;
/** YGAlign 枚举中的 YGAlignFlexStart 取值。 */
export declare const YGAlignFlexStart: number;
/** YGAlign 枚举中的 YGAlignCenter 取值。 */
export declare const YGAlignCenter: number;
/** YGAlign 枚举中的 YGAlignFlexEnd 取值。 */
export declare const YGAlignFlexEnd: number;
/** YGAlign 枚举中的 YGAlignStretch 取值。 */
export declare const YGAlignStretch: number;
/** YGAlign 枚举中的 YGAlignBaseline 取值。 */
export declare const YGAlignBaseline: number;
/** YGAlign 枚举中的 YGAlignSpaceBetween 取值。 */
export declare const YGAlignSpaceBetween: number;
/** YGAlign 枚举中的 YGAlignSpaceAround 取值。 */
export declare const YGAlignSpaceAround: number;
/** YGAlign 枚举中的 YGAlignSpaceEvenly 取值。 */
export declare const YGAlignSpaceEvenly: number;
/** YGBoxSizing 枚举中的 YGBoxSizingBorderBox 取值。 */
export declare const YGBoxSizingBorderBox: number;
/** YGBoxSizing 枚举中的 YGBoxSizingContentBox 取值。 */
export declare const YGBoxSizingContentBox: number;
/** YGDimension 枚举中的 YGDimensionWidth 取值。 */
export declare const YGDimensionWidth: number;
/** YGDimension 枚举中的 YGDimensionHeight 取值。 */
export declare const YGDimensionHeight: number;
/** YGDirection 枚举中的 YGDirectionInherit 取值。 */
export declare const YGDirectionInherit: number;
/** YGDirection 枚举中的 YGDirectionLTR 取值。 */
export declare const YGDirectionLTR: number;
/** YGDirection 枚举中的 YGDirectionRTL 取值。 */
export declare const YGDirectionRTL: number;
/** YGDisplay 枚举中的 YGDisplayFlex 取值。 */
export declare const YGDisplayFlex: number;
/** YGDisplay 枚举中的 YGDisplayNone 取值。 */
export declare const YGDisplayNone: number;
/** YGDisplay 枚举中的 YGDisplayContents 取值。 */
export declare const YGDisplayContents: number;
/** YGEdge 枚举中的 YGEdgeLeft 取值。 */
export declare const YGEdgeLeft: number;
/** YGEdge 枚举中的 YGEdgeTop 取值。 */
export declare const YGEdgeTop: number;
/** YGEdge 枚举中的 YGEdgeRight 取值。 */
export declare const YGEdgeRight: number;
/** YGEdge 枚举中的 YGEdgeBottom 取值。 */
export declare const YGEdgeBottom: number;
/** YGEdge 枚举中的 YGEdgeStart 取值。 */
export declare const YGEdgeStart: number;
/** YGEdge 枚举中的 YGEdgeEnd 取值。 */
export declare const YGEdgeEnd: number;
/** YGEdge 枚举中的 YGEdgeHorizontal 取值。 */
export declare const YGEdgeHorizontal: number;
/** YGEdge 枚举中的 YGEdgeVertical 取值。 */
export declare const YGEdgeVertical: number;
/** YGEdge 枚举中的 YGEdgeAll 取值。 */
export declare const YGEdgeAll: number;
/** YGFlexDirection 枚举中的 YGFlexDirectionColumn 取值。 */
export declare const YGFlexDirectionColumn: number;
/** YGFlexDirection 枚举中的 YGFlexDirectionColumnReverse 取值。 */
export declare const YGFlexDirectionColumnReverse: number;
/** YGFlexDirection 枚举中的 YGFlexDirectionRow 取值。 */
export declare const YGFlexDirectionRow: number;
/** YGFlexDirection 枚举中的 YGFlexDirectionRowReverse 取值。 */
export declare const YGFlexDirectionRowReverse: number;
/** YGGutter 枚举中的 YGGutterColumn 取值。 */
export declare const YGGutterColumn: number;
/** YGGutter 枚举中的 YGGutterRow 取值。 */
export declare const YGGutterRow: number;
/** YGGutter 枚举中的 YGGutterAll 取值。 */
export declare const YGGutterAll: number;
/** YGJustify 枚举中的 YGJustifyFlexStart 取值。 */
export declare const YGJustifyFlexStart: number;
/** YGJustify 枚举中的 YGJustifyCenter 取值。 */
export declare const YGJustifyCenter: number;
/** YGJustify 枚举中的 YGJustifyFlexEnd 取值。 */
export declare const YGJustifyFlexEnd: number;
/** YGJustify 枚举中的 YGJustifySpaceBetween 取值。 */
export declare const YGJustifySpaceBetween: number;
/** YGJustify 枚举中的 YGJustifySpaceAround 取值。 */
export declare const YGJustifySpaceAround: number;
/** YGJustify 枚举中的 YGJustifySpaceEvenly 取值。 */
export declare const YGJustifySpaceEvenly: number;
/** YGMeasureMode 枚举中的 YGMeasureModeUndefined 取值。 */
export declare const YGMeasureModeUndefined: number;
/** YGMeasureMode 枚举中的 YGMeasureModeExactly 取值。 */
export declare const YGMeasureModeExactly: number;
/** YGMeasureMode 枚举中的 YGMeasureModeAtMost 取值。 */
export declare const YGMeasureModeAtMost: number;
/** YGNodeType 枚举中的 YGNodeTypeDefault 取值。 */
export declare const YGNodeTypeDefault: number;
/** YGNodeType 枚举中的 YGNodeTypeText 取值。 */
export declare const YGNodeTypeText: number;
/** YGOverflow 枚举中的 YGOverflowVisible 取值。 */
export declare const YGOverflowVisible: number;
/** YGOverflow 枚举中的 YGOverflowHidden 取值。 */
export declare const YGOverflowHidden: number;
/** YGOverflow 枚举中的 YGOverflowScroll 取值。 */
export declare const YGOverflowScroll: number;
/** YGPositionType 枚举中的 YGPositionTypeStatic 取值。 */
export declare const YGPositionTypeStatic: number;
/** YGPositionType 枚举中的 YGPositionTypeRelative 取值。 */
export declare const YGPositionTypeRelative: number;
/** YGPositionType 枚举中的 YGPositionTypeAbsolute 取值。 */
export declare const YGPositionTypeAbsolute: number;
/** YGUnit 枚举中的 YGUnitUndefined 取值。 */
export declare const YGUnitUndefined: number;
/** YGUnit 枚举中的 YGUnitPoint 取值。 */
export declare const YGUnitPoint: number;
/** YGUnit 枚举中的 YGUnitPercent 取值。 */
export declare const YGUnitPercent: number;
/** YGUnit 枚举中的 YGUnitAuto 取值。 */
export declare const YGUnitAuto: number;
/** YGUnit 枚举中的 YGUnitMaxContent 取值。 */
export declare const YGUnitMaxContent: number;
/** YGUnit 枚举中的 YGUnitFitContent 取值。 */
export declare const YGUnitFitContent: number;
/** YGUnit 枚举中的 YGUnitStretch 取值。 */
export declare const YGUnitStretch: number;
/** YGWrap 枚举中的 YGWrapNoWrap 取值。 */
export declare const YGWrapNoWrap: number;
/** YGWrap 枚举中的 YGWrapWrap 取值。 */
export declare const YGWrapWrap: number;
/** YGWrap 枚举中的 YGWrapWrapReverse 取值。 */
export declare const YGWrapWrapReverse: number;
/** AmbientSource 枚举中的 PREBAKED 取值。 */
export declare const AMBIENT_PREBAKED: number;
/** AmbientSource 枚举中的 SKYBOX 取值。 */
export declare const AMBIENT_SKYBOX: number;
/** AmbientSource 枚举中的 COLOR 取值。 */
export declare const AMBIENT_COLOR: number;
/** BloomMode 枚举中的 MODE LEGACY 取值。 */
export declare const BLOOM_MODE_LEGACY: number;
/** BloomMode 枚举中的 MODE PLUS 取值。 */
export declare const BLOOM_MODE_PLUS: number;
/** BloomMode 枚举中的 MODE UE 取值。 */
export declare const BLOOM_MODE_UE: number;
/** TonemapMode 枚举中的 MODE NONE 取值。 */
export declare const TONEMAP_MODE_NONE: number;
/** TonemapMode 枚举中的 MODE ACES 取值。 */
export declare const TONEMAP_MODE_ACES: number;
/** TonemapMode 枚举中的 MODE LUT 取值。 */
export declare const TONEMAP_MODE_LUT: number;
/** TonemapMode 枚举中的 MODE AGX 取值。 */
export declare const TONEMAP_MODE_AGX: number;
/** TonemapMode 枚举中的 MODE NEUTRAL 取值。 */
export declare const TONEMAP_MODE_NEUTRAL: number;
/** TonemapMode 枚举中的 MODE FILMIC 取值。 */
export declare const TONEMAP_MODE_FILMIC: number;
/** TonemapAgXLook 枚举中的 AGX LOOK NONE 取值。 */
export declare const TONEMAP_AGX_LOOK_NONE: number;
/** TonemapAgXLook 枚举中的 AGX LOOK PUNCHY 取值。 */
export declare const TONEMAP_AGX_LOOK_PUNCHY: number;
/** TonemapAgXLook 枚举中的 AGX LOOK GREYSCALE 取值。 */
export declare const TONEMAP_AGX_LOOK_GREYSCALE: number;
/** TonemapAgXLook 枚举中的 AGX LOOK VERY HIGH CONTRAST 取值。 */
export declare const TONEMAP_AGX_LOOK_VERY_HIGH_CONTRAST: number;
/** TonemapAgXLook 枚举中的 AGX LOOK HIGH CONTRAST 取值。 */
export declare const TONEMAP_AGX_LOOK_HIGH_CONTRAST: number;
/** TonemapAgXLook 枚举中的 AGX LOOK MEDIUM HIGH CONTRAST 取值。 */
export declare const TONEMAP_AGX_LOOK_MEDIUM_HIGH_CONTRAST: number;
/** TonemapAgXLook 枚举中的 AGX LOOK BASE CONTRAST 取值。 */
export declare const TONEMAP_AGX_LOOK_BASE_CONTRAST: number;
/** TonemapAgXLook 枚举中的 AGX LOOK MEDIUM LOW CONTRAST 取值。 */
export declare const TONEMAP_AGX_LOOK_MEDIUM_LOW_CONTRAST: number;
/** TonemapAgXLook 枚举中的 AGX LOOK LOW CONTRAST 取值。 */
export declare const TONEMAP_AGX_LOOK_LOW_CONTRAST: number;
/** TonemapAgXLook 枚举中的 AGX LOOK VERY LOW CONTRAST 取值。 */
export declare const TONEMAP_AGX_LOOK_VERY_LOW_CONTRAST: number;
/** TemperatureType 枚举中的 WHITE BALANCE 取值。 */
export declare const TEMPERATURE_WHITE_BALANCE: number;
/** TemperatureType 枚举中的 COLOR TEMPERATURE 取值。 */
export declare const TEMPERATURE_COLOR_TEMPERATURE: number;
