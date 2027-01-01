/** @noSelf */
declare module 'maker/internal' {
  /** PaintBlendMode enum values */
  type PaintBlendMode = number
  const PAINT_BLEND_REPLACE: PaintBlendMode
  const PAINT_BLEND_ADD: PaintBlendMode
  const PAINT_BLEND_ERASE: PaintBlendMode
  interface PaintBrush {
    radiusUV: number
    radiusWorld: number
    strength: number
    paintColor: Color
    colorOpacity: number
    metallic: number
    roughness: number
    metallicOpacity: number
    roughnessOpacity: number
    blendMode: PaintBlendMode
  }
  const PaintBrush: {
    (): PaintBrush
    /** @noSelf */
    'new'(): PaintBrush
  }
  interface PaintRaycastHit {
    hit: boolean
    position: Vector3
    normal: Vector3
    uv: Vector2
    barycentric: Vector3
    distance: number
    geometryIndex: number
    primitiveIndex: number
    paintSurfaceIndex: number
  }
  const PaintRaycastHit: {
    (): PaintRaycastHit
    /** @noSelf */
    'new'(): PaintRaycastHit
  }
  interface Paintable extends Omit<
    Component,
    | 'paintResolution'
    | 'targetDrawable'
    | 'SetPaintResolution'
    | 'GetPaintResolution'
    | 'GetTargetDrawable'
    | 'GetPaintMap'
    | 'RaycastUV'
    | 'PaintAtUV'
    | 'PaintAtRay'
    | 'ClearPaint'
    | 'CommitDirtyPaintMaps'
  > {
    paintResolution: number
    targetDrawable: Drawable
    SetPaintResolution(resolution: number): LuaMultiReturn<[undefined]>
    GetPaintResolution(): number
    GetTargetDrawable(): Drawable
    GetPaintMap(paintSurfaceIndex?: number): Texture2DArray
    RaycastUV(worldRay: Ray, maxDistance?: number): PaintRaycastHit
    PaintAtUV(paintSurfaceIndex: number, uv: Vector2, brush: PaintBrush): boolean
    PaintAtRay(worldRay: Ray, brush: PaintBrush, maxDistance?: number): boolean
    ClearPaint(paintSurfaceIndex?: number): boolean
    CommitDirtyPaintMaps(): boolean
  }
  const Paintable: {}
}
