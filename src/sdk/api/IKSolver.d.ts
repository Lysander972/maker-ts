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
    ONE_BONE: number
    TWO_BONE: number
    FABRIK: number
    RebuildChainTrees(): undefined
    RecalculateSegmentLengths(): undefined
    CalculateJointRotations(): undefined
    Solve(): undefined
    ApplyOriginalPoseToScene(): undefined
    ApplySceneToOriginalPose(): undefined
    ApplyActivePoseToScene(): undefined
    ApplySceneToActivePose(): undefined
    ApplyOriginalPoseToActivePose(): undefined
    DrawDebugGeometry(depthTest: boolean): undefined
  }
  const IKSolver: {}
}
