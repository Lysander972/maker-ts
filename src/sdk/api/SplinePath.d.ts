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
    AddControlPoint(point: Node, index?: number): undefined
    RemoveControlPoint(point: Node): undefined
    ClearControlPoints(): undefined
    SetInterpolationMode(mode: InterpolationMode): undefined
    SetPosition(factor: number): undefined
    SetControlledNode(controlled: Node): undefined
    GetInterpolationMode(): InterpolationMode
    GetSpeed(): number
    GetLength(): number
    GetPosition(): Vector3
    GetControlledNode(): Node
    GetPoint(factor: number): Vector3
    Move(timeStep: number): undefined
    Reset(): undefined
    IsFinished(): boolean
  }
  const SplinePath: {}
}
