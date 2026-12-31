/** @noSelf */
declare module 'maker/internal' {
  interface DecalSet extends Omit<
    Drawable,
    | 'material'
    | 'numDecals'
    | 'numVertices'
    | 'numIndices'
    | 'maxVertices'
    | 'maxIndices'
    | 'optimizeBufferSize'
    | 'SetMaterial'
    | 'SetMaxVertices'
    | 'SetMaxIndices'
    | 'SetOptimizeBufferSize'
    | 'AddDecal'
    | 'RemoveDecals'
    | 'RemoveAllDecals'
    | 'GetMaterial'
    | 'GetNumDecals'
    | 'GetNumVertices'
    | 'GetNumIndices'
    | 'GetMaxVertices'
    | 'GetMaxIndices'
    | 'GetOptimizeBufferSize'
  > {
    material: Material
    numDecals: number
    numVertices: number
    numIndices: number
    maxVertices: number
    maxIndices: number
    optimizeBufferSize: boolean
    SetMaterial(material: Material): undefined
    SetMaxVertices(num: number): undefined
    SetMaxIndices(num: number): undefined
    SetOptimizeBufferSize(enable: boolean): undefined
    AddDecal(
      target: Drawable,
      worldPosition: Vector3,
      worldRotation: Quaternion,
      size: number,
      aspectRatio: number,
      depth: number,
      topLeftUV: Vector2,
      bottomRightUV: Vector2,
      timeToLive?: number,
      normalCutoff?: number,
      subGeometry?: number,
    ): boolean
    RemoveDecals(num: number): undefined
    RemoveAllDecals(): undefined
    GetMaterial(): Material
    GetNumDecals(): number
    GetNumVertices(): number
    GetNumIndices(): number
    GetMaxVertices(): number
    GetMaxIndices(): number
    GetOptimizeBufferSize(): boolean
  }
  const DecalSet: {}
}
