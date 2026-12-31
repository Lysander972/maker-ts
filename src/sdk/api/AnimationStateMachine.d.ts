/** @noSelf */
declare module 'maker/internal' {
  type RootMotionChannel = number
  const ROOT_MOTION_POSITION_X: RootMotionChannel
  const ROOT_MOTION_POSITION_Y: RootMotionChannel
  const ROOT_MOTION_POSITION_Z: RootMotionChannel
  const ROOT_MOTION_ROTATION: RootMotionChannel
  const ROOT_MOTION_DEFAULT_CHANNELS: RootMotionChannel
  const ROOT_MOTION_ALL_CHANNELS: RootMotionChannel
  interface RootMotionDelta {
    translation: Vector3
    rotation: Quaternion
    positionWeights: Vector3
    rotationWeight: number
    channels: number
    duration: number
    sequence: number
    IsIdentity(): boolean
  }
  const RootMotionDelta: {}
  interface AnimationStateMachine extends Omit<
    Component,
    | 'name'
    | 'numLayers'
    | 'parameterContext'
    | 'rootMotionDelta'
    | 'LoadFromJSON'
    | 'LoadFromJSONFile'
    | 'SetName'
    | 'GetName'
    | 'SetDefaultState'
    | 'SetDefaultBlendTime'
    | 'Start'
    | 'GetNumLayers'
    | 'SetLayerWeight'
    | 'GetLayerWeight'
    | 'AddStateFromPath'
    | 'AddTransition'
    | 'AddTransitionSimple'
    | 'DefineFloat'
    | 'DefineInt'
    | 'DefineBool'
    | 'DefineTrigger'
    | 'GetParameterContext'
    | 'SetParameterContext'
    | 'SetFloat'
    | 'SetInt'
    | 'SetBool'
    | 'SetTrigger'
    | 'GetFloat'
    | 'GetInt'
    | 'GetBool'
    | 'GetCurrentState'
    | 'GetPreviousState'
    | 'IsInState'
    | 'GetStateTime'
    | 'GetNormalizedTime'
    | 'IsAnimationFinished'
    | 'ForceState'
    | 'IsTransitioning'
    | 'Update'
    | 'HasRootMotionDelta'
    | 'PeekRootMotionDelta'
    | 'ConsumeRootMotionDelta'
    | 'ClearRootMotionDeltas'
    | 'DebugPrintParameters'
    | 'DebugPrintState'
    | 'DebugPrintTransitions'
    | 'DebugPrintLayers'
    | 'DebugEvaluateCondition'
    | 'DebugPrintSkeleton'
    | 'DebugPrintBlendSpaceTracks'
  > {
    name: string
    numLayers: number
    parameterContext: ParameterContext
    rootMotionDelta: boolean
    LoadFromJSON(json: JSONValue): boolean
    LoadFromJSONFile(file: JSONFile): boolean
    SetName(name: string): undefined
    GetName(): string
    SetDefaultState(stateName: string): undefined
    SetDefaultBlendTime(time: number): undefined
    Start(): undefined
    GetNumLayers(): number
    SetLayerWeight(layerIndex: number, weight: number): undefined
    GetLayerWeight(layerIndex: number): number
    AddStateFromPath(
      stateName: string,
      animationPath: string,
      loop?: boolean,
      speed?: number,
    ): undefined
    AddTransition(
      fromState: string,
      toState: string,
      condition: string,
      priority?: number,
      blendTime?: number,
    ): undefined
    AddTransitionSimple(fromState: string, toState: string, condition: string): undefined
    DefineFloat(name: string, defaultValue?: number, min?: number, max?: number): undefined
    DefineInt(name: string, defaultValue?: number, min?: number, max?: number): undefined
    DefineBool(name: string, defaultValue?: boolean): undefined
    DefineTrigger(name: string): undefined
    GetParameterContext(): ParameterContext
    SetParameterContext(context: ParameterContext): undefined
    SetFloat(name: string, value: number): undefined
    SetInt(name: string, value: number): undefined
    SetBool(name: string, value: boolean): undefined
    SetTrigger(name: string): undefined
    GetFloat(name: string): number
    GetInt(name: string): number
    GetBool(name: string): boolean
    GetCurrentState(layerIndex?: number): string
    GetPreviousState(layerIndex?: number): string
    IsInState(stateName: string, layerIndex?: number): boolean
    GetStateTime(layerIndex?: number): number
    GetNormalizedTime(layerIndex?: number): number
    IsAnimationFinished(layerIndex?: number): boolean
    ForceState(stateName: string, layerIndex?: number): undefined
    IsTransitioning(layerIndex?: number): boolean
    Update(timeStep: number): undefined
    HasRootMotionDelta(): boolean
    PeekRootMotionDelta(duration: number): RootMotionDelta
    ConsumeRootMotionDelta(duration: number): RootMotionDelta
    ClearRootMotionDeltas(): undefined
    DebugPrintParameters(): undefined
    DebugPrintState(): undefined
    DebugPrintTransitions(): undefined
    DebugPrintLayers(): undefined
    DebugEvaluateCondition(condition: string): undefined
    DebugPrintSkeleton(): undefined
    DebugPrintBlendSpaceTracks(): undefined
  }
  const AnimationStateMachine: {}
}
