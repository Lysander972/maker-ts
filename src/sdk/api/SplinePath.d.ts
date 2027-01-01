/** @noSelf */
declare module 'maker/internal' {
  interface SplinePath extends Omit<
    Component,
    | 'interpolationMode'
    | 'speed'
    | 'length'
    | 'controlledNode'
    | 'AddControlPoint'
    | 'RemoveControlPoint'
    | 'ClearControlPoints'
    | 'SetInterpolationMode'
    | 'SetPosition'
    | 'SetControlledNode'
    | 'GetInterpolationMode'
    | 'GetSpeed'
    | 'GetLength'
    | 'GetPosition'
    | 'GetControlledNode'
    | 'GetPoint'
    | 'Move'
    | 'Reset'
    | 'IsFinished'
  > {
    interpolationMode: InterpolationMode
    speed: number
    length: number
    controlledNode: Node
    AddControlPoint(point: Node, index?: number): LuaMultiReturn<[undefined]>
    RemoveControlPoint(point: Node): LuaMultiReturn<[undefined]>
    ClearControlPoints(): LuaMultiReturn<[undefined]>
    SetInterpolationMode(mode: InterpolationMode): LuaMultiReturn<[undefined]>
    SetPosition(factor: number): LuaMultiReturn<[undefined]>
    SetControlledNode(controlled: Node): LuaMultiReturn<[undefined]>
    GetInterpolationMode(): InterpolationMode
    GetSpeed(): number
    GetLength(): number
    GetPosition(): Vector3
    GetControlledNode(): Node
    GetPoint(factor: number): Vector3
    Move(timeStep: number): LuaMultiReturn<[undefined]>
    Reset(): LuaMultiReturn<[undefined]>
    IsFinished(): boolean
  }
  const SplinePath: {}
}
