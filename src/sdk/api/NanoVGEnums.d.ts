/** @noSelf */
declare module 'maker/internal' {
  /** NVGwinding enum values */
  type NVGwinding = number
  const NVG_CCW: NVGwinding
  const NVG_CW: NVGwinding
  /** NVGsolidity enum values */
  type NVGsolidity = number
  const NVG_SOLID: NVGsolidity
  const NVG_HOLE: NVGsolidity
  /** NVGlineCap enum values */
  type NVGlineCap = number
  const NVG_BUTT: NVGlineCap
  const NVG_ROUND: NVGlineCap
  const NVG_SQUARE: NVGlineCap
  const NVG_BEVEL: NVGlineCap
  const NVG_MITER: NVGlineCap
  /** NVGalign enum values */
  type NVGalign = number
  const NVG_ALIGN_LEFT: NVGalign
  const NVG_ALIGN_CENTER: NVGalign
  const NVG_ALIGN_RIGHT: NVGalign
  const NVG_ALIGN_CENTER_VISUAL: NVGalign
  const NVG_ALIGN_TOP: NVGalign
  const NVG_ALIGN_MIDDLE: NVGalign
  const NVG_ALIGN_BOTTOM: NVGalign
  const NVG_ALIGN_BASELINE: NVGalign
  /** NVGblendFactor enum values */
  type NVGblendFactor = number
  const NVG_ZERO: NVGblendFactor
  const NVG_ONE: NVGblendFactor
  const NVG_SRC_COLOR: NVGblendFactor
  const NVG_ONE_MINUS_SRC_COLOR: NVGblendFactor
  const NVG_DST_COLOR: NVGblendFactor
  const NVG_ONE_MINUS_DST_COLOR: NVGblendFactor
  const NVG_SRC_ALPHA: NVGblendFactor
  const NVG_ONE_MINUS_SRC_ALPHA: NVGblendFactor
  const NVG_DST_ALPHA: NVGblendFactor
  const NVG_ONE_MINUS_DST_ALPHA: NVGblendFactor
  const NVG_SRC_ALPHA_SATURATE: NVGblendFactor
  /** NVGcompositeOperation enum values */
  type NVGcompositeOperation = number
  const NVG_SOURCE_OVER: NVGcompositeOperation
  const NVG_SOURCE_IN: NVGcompositeOperation
  const NVG_SOURCE_OUT: NVGcompositeOperation
  const NVG_ATOP: NVGcompositeOperation
  const NVG_DESTINATION_OVER: NVGcompositeOperation
  const NVG_DESTINATION_IN: NVGcompositeOperation
  const NVG_DESTINATION_OUT: NVGcompositeOperation
  const NVG_DESTINATION_ATOP: NVGcompositeOperation
  const NVG_LIGHTER: NVGcompositeOperation
  const NVG_COPY: NVGcompositeOperation
  const NVG_XOR: NVGcompositeOperation
  /** NVGimageFlags enum values */
  type NVGimageFlags = number
  const NVG_IMAGE_GENERATE_MIPMAPS: NVGimageFlags
  const NVG_IMAGE_REPEATX: NVGimageFlags
  const NVG_IMAGE_REPEATY: NVGimageFlags
  const NVG_IMAGE_FLIPY: NVGimageFlags
  const NVG_IMAGE_PREMULTIPLIED: NVGimageFlags
  const NVG_IMAGE_NEAREST: NVGimageFlags
  /** NVGColorSpace enum values */
  type NVGColorSpace = number
  const NVG_COLOR_GAMMA: NVGColorSpace
  const NVG_COLOR_LINEAR: NVGColorSpace
}
