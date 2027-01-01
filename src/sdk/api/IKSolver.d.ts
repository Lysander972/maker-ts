/** @noSelf */
declare module 'maker/internal' {
  interface IKSolver extends Omit<
    Component,
    | 'algorithm'
    | 'maximumIterations'
    | 'tolerance'
    | 'JOINT_ROTATIONS'
    | 'TARGET_ROTATIONS'
    | 'UPDATE_ORIGINAL_POSE'
    | 'UPDATE_ACTIVE_POSE'
    | 'USE_ORIGINAL_POSE'
    | 'CONSTRAINTS'
    | 'AUTO_SOLVE'
    | 'ONE_BONE'
    | 'TWO_BONE'
    | 'FABRIK'
    | 'RebuildChainTrees'
    | 'RecalculateSegmentLengths'
    | 'CalculateJointRotations'
    | 'Solve'
    | 'ApplyOriginalPoseToScene'
    | 'ApplySceneToOriginalPose'
    | 'ApplyActivePoseToScene'
    | 'ApplySceneToActivePose'
    | 'ApplyOriginalPoseToActivePose'
    | 'DrawDebugGeometry'
  > {
    algorithm: Algorithm
    maximumIterations: number
    tolerance: number
    JOINT_ROTATIONS: boolean
    TARGET_ROTATIONS: boolean
    UPDATE_ORIGINAL_POSE: boolean
    UPDATE_ACTIVE_POSE: boolean
    USE_ORIGINAL_POSE: boolean
    CONSTRAINTS: boolean
    AUTO_SOLVE: boolean
    /** Algorithm enum value (static) */
    ONE_BONE: number
    /** Algorithm enum value (static) */
    TWO_BONE: number
    /** Algorithm enum value (static) */
    FABRIK: number
    RebuildChainTrees(): LuaMultiReturn<[undefined]>
    RecalculateSegmentLengths(): LuaMultiReturn<[undefined]>
    CalculateJointRotations(): LuaMultiReturn<[undefined]>
    Solve(): LuaMultiReturn<[undefined]>
    ApplyOriginalPoseToScene(): LuaMultiReturn<[undefined]>
    ApplySceneToOriginalPose(): LuaMultiReturn<[undefined]>
    ApplyActivePoseToScene(): LuaMultiReturn<[undefined]>
    ApplySceneToActivePose(): LuaMultiReturn<[undefined]>
    ApplyOriginalPoseToActivePose(): LuaMultiReturn<[undefined]>
    DrawDebugGeometry(depthTest: boolean): LuaMultiReturn<[undefined]>
  }
  const IKSolver: {}
}
