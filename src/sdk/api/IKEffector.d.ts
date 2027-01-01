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
    SetTargetNode(targetNode: Node): LuaMultiReturn<[undefined]>
    GetTargetName(): string
    SetTargetName(nodeName: string): LuaMultiReturn<[undefined]>
    GetTargetPosition(): Vector3
    SetTargetPosition(targetPosition: Vector3): LuaMultiReturn<[undefined]>
    GetTargetRotation(): Quaternion
    SetTargetRotation(targetRotation: Quaternion): LuaMultiReturn<[undefined]>
    GetChainLength(): number
    SetChainLength(chainLength: number): LuaMultiReturn<[undefined]>
    GetWeight(): number
    SetWeight(weight: number): LuaMultiReturn<[undefined]>
    GetRotationWeight(): number
    SetRotationWeight(weight: number): LuaMultiReturn<[undefined]>
    GetRotationDecay(): number
    SetRotationDecay(decay: number): LuaMultiReturn<[undefined]>
  }
  const IKEffector: {}
}
