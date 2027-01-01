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
    /** unsigned char */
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
    /**
     * Build a skeleton in one call, for example to pass to ProceduralGeometry:ToModel(): one entry per bone, parents
     * before their children, each { name, parent = name of an earlier entry (none for a root bone), position,
     * rotation, scale } with the initial transform relative to the parent (defaults: origin, no rotation, scale 1).
     * Bone indices follow the list from 0. Names must be non-empty and unique; a bad entry or an unknown key raises
     * an error naming the entry. Lua cannot add bones to a skeleton afterwards.
     */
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
