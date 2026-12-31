/** @noSelf */
declare module 'maker/internal' {
  interface Bone {
    name: string
    nameHash: StringHash | string
    parentIndex: number
    initialPosition: Vector3
    initialRotation: Quaternion
    initialScale: Vector3
    offsetMatrix: Matrix3x4
    animated: boolean
    collisionMask: number
    radius: number
    boundingBox: BoundingBox
    node: Node
    GetFinalWorldTransform(): Matrix3x4
  }
  const Bone: {
    (): Bone
    /** @noSelf */
    'new'(): Bone
  }
  interface Skeleton {
    numBones: number
    rootBone: Bone
    FromBones(
      bones: ReadonlyArray<{
        name: string
        parent?: string
        position?: Vector3
        rotation?: Quaternion
        scale?: Vector3
      }>,
    ): Skeleton
    GetNumBones(): number
    GetRootBone(): Bone
    GetBone(name: string): Bone
    GetBone(index: number): Bone
    GetBoneIndex(boneName: string): number
    GetBoneIndex(bone: Bone): number
    GetBoneParent(bone: Bone): Bone
  }
  const Skeleton: {
    (): Skeleton
    /** @noSelf */
    'new'(): Skeleton
  }
}
