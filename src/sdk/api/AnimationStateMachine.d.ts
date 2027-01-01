/** @noSelf */
declare module 'maker/internal' {
  /** RootMotionChannel enum values */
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
    SetName(name: string): LuaMultiReturn<[undefined]>
    GetName(): string
    SetDefaultState(stateName: string): LuaMultiReturn<[undefined]>
    SetDefaultBlendTime(time: number): LuaMultiReturn<[undefined]>
    Start(): LuaMultiReturn<[undefined]>
    GetNumLayers(): number
    SetLayerWeight(layerIndex: number, weight: number): LuaMultiReturn<[undefined]>
    GetLayerWeight(layerIndex: number): number
    AddStateFromPath(
      stateName: string,
      animationPath: string,
      loop?: boolean,
      speed?: number,
    ): LuaMultiReturn<[undefined]>
    AddTransition(
      fromState: string,
      toState: string,
      condition: string,
      priority?: number,
      blendTime?: number,
    ): LuaMultiReturn<[undefined]>
    AddTransitionSimple(
      fromState: string,
      toState: string,
      condition: string,
    ): LuaMultiReturn<[undefined]>
    DefineFloat(
      name: string,
      defaultValue?: number,
      min?: number,
      max?: number,
    ): LuaMultiReturn<[undefined]>
    DefineInt(
      name: string,
      defaultValue?: number,
      min?: number,
      max?: number,
    ): LuaMultiReturn<[undefined]>
    DefineBool(name: string, defaultValue?: boolean): LuaMultiReturn<[undefined]>
    DefineTrigger(name: string): LuaMultiReturn<[undefined]>
    GetParameterContext(): ParameterContext
    SetParameterContext(context: ParameterContext): LuaMultiReturn<[undefined]>
    SetFloat(name: string, value: number): LuaMultiReturn<[undefined]>
    SetInt(name: string, value: number): LuaMultiReturn<[undefined]>
    SetBool(name: string, value: boolean): LuaMultiReturn<[undefined]>
    SetTrigger(name: string): LuaMultiReturn<[undefined]>
    GetFloat(name: string): number
    GetInt(name: string): number
    GetBool(name: string): boolean
    GetCurrentState(layerIndex?: number): string
    GetPreviousState(layerIndex?: number): string
    IsInState(stateName: string, layerIndex?: number): boolean
    GetStateTime(layerIndex?: number): number
    GetNormalizedTime(layerIndex?: number): number
    IsAnimationFinished(layerIndex?: number): boolean
    ForceState(stateName: string, layerIndex?: number): LuaMultiReturn<[undefined]>
    IsTransitioning(layerIndex?: number): boolean
    Update(timeStep: number): LuaMultiReturn<[undefined]>
    HasRootMotionDelta(): boolean
    PeekRootMotionDelta(duration: number): RootMotionDelta
    ConsumeRootMotionDelta(duration: number): RootMotionDelta
    ClearRootMotionDeltas(): LuaMultiReturn<[undefined]>
    DebugPrintParameters(): LuaMultiReturn<[undefined]>
    DebugPrintState(): LuaMultiReturn<[undefined]>
    DebugPrintTransitions(): LuaMultiReturn<[undefined]>
    DebugPrintLayers(): LuaMultiReturn<[undefined]>
    DebugEvaluateCondition(condition: string): LuaMultiReturn<[undefined]>
    DebugPrintSkeleton(): LuaMultiReturn<[undefined]>
    DebugPrintBlendSpaceTracks(): LuaMultiReturn<[undefined]>
  }
  const AnimationStateMachine: {}
}
