/** @noSelf */
declare module 'maker/internal' {
  interface IKEffector extends Omit<
    Component,
    | 'targetNode'
    | 'targetName'
    | 'targetPosition'
    | 'targetRotation'
    | 'chainLength'
    | 'weight'
    | 'rotationWeight'
    | 'rotationDecay'
    | 'WEIGHT_NLERP'
    | 'INHERIT_PARENT_ROTATION'
    | 'GetTargetNode'
    | 'SetTargetNode'
    | 'GetTargetName'
    | 'SetTargetName'
    | 'GetTargetPosition'
    | 'SetTargetPosition'
    | 'GetTargetRotation'
    | 'SetTargetRotation'
    | 'GetChainLength'
    | 'SetChainLength'
    | 'GetWeight'
    | 'SetWeight'
    | 'GetRotationWeight'
    | 'SetRotationWeight'
    | 'GetRotationDecay'
    | 'SetRotationDecay'
  > {
    targetNode: Node
    targetName: string
    targetPosition: Vector3
    targetRotation: Quaternion
    chainLength: number
    weight: number
    rotationWeight: number
    rotationDecay: number
    WEIGHT_NLERP: boolean
    INHERIT_PARENT_ROTATION: boolean
    GetTargetNode(): Node
    SetTargetNode(targetNode: Node): undefined
    GetTargetName(): string
    SetTargetName(nodeName: string): undefined
    GetTargetPosition(): Vector3
    SetTargetPosition(targetPosition: Vector3): undefined
    GetTargetRotation(): Quaternion
    SetTargetRotation(targetRotation: Quaternion): undefined
    GetChainLength(): number
    SetChainLength(chainLength: number): undefined
    GetWeight(): number
    SetWeight(weight: number): undefined
    GetRotationWeight(): number
    SetRotationWeight(weight: number): undefined
    GetRotationDecay(): number
    SetRotationDecay(decay: number): undefined
  }
  const IKEffector: {}
}
