/** @noSelf */
declare module 'maker/internal' {
  interface NVGcolor {
    /** Red component (0.0-1.0) */
    r: number
    /** Green component (0.0-1.0) */
    g: number
    /** Blue component (0.0-1.0) */
    b: number
    /** Alpha component (0.0-1.0) */
    a: number
  }
  const NVGcolor: {}
  interface NVGpaint {
    /** Transform matrix (6 floats) */
    xform: ReadonlyArray<number>
    /** Extent (2 floats: width, height) */
    extent: ReadonlyArray<number>
    /** Radius */
    radius: number
    /** Feather */
    feather: number
    /** Inner color (for image pattern: tints the image via multiply in shader) */
    innerColor: NVGcolor
    /** Outer color */
    outerColor: NVGcolor
    /** Image handle */
    image: number
  }
  const NVGpaint: {}
  interface NVGglyphPosition {
    /** Character position in string */
    str: string
    /** X position of the glyph */
    x: number
    /** Left bound of the glyph */
    minx: number
    /** Right bound of the glyph */
    maxx: number
  }
  const NVGglyphPosition: {}
  interface NVGtextRow {
    /** Start of the row */
    start: string
    /** End of the row */
    end: string
    /** Next row start */
    next: string
    /** Logical width of the row */
    width: number
    /** Actual left bound of the row */
    minx: number
    /** Actual right bound of the row */
    maxx: number
  }
  const NVGtextRow: {}
  /**
   * Create color from RGB values (0-255). Alpha will be set to 255.
   * @param r - unsigned char
   * @param g - unsigned char
   * @param b - unsigned char
   */
  function nvgRGB(r: number, g: number, b: number): NVGcolor
  /** Create color from RGB float values (0.0-1.0). Alpha will be set to 1.0. */
  function nvgRGBf(r: number, g: number, b: number): NVGcolor
  /**
   * Create color from RGBA values (0-255).
   * @param r - unsigned char
   * @param g - unsigned char
   * @param b - unsigned char
   * @param a - unsigned char
   */
  function nvgRGBA(r: number, g: number, b: number, a: number): NVGcolor
  /** Create color from RGBA float values (0.0-1.0). */
  function nvgRGBAf(r: number, g: number, b: number, a: number): NVGcolor
  /** Linearly interpolate from color c0 to c1. */
  function nvgLerpRGBA(c0: NVGcolor, c1: NVGcolor, u: number): NVGcolor
  /**
   * Set transparency of a color (0-255).
   * @param a - unsigned char
   */
  function nvgTransRGBA(c0: NVGcolor, a: number): NVGcolor
  /** Set transparency of a color (0.0-1.0). */
  function nvgTransRGBAf(c0: NVGcolor, a: number): NVGcolor
  /** Create color from HSL (0.0-1.0). Alpha will be set to 255. */
  function nvgHSL(h: number, s: number, l: number): NVGcolor
  /**
   * Create color from HSLA. HSL in range [0.0-1.0], alpha in range [0-255].
   * @param a - unsigned char
   */
  function nvgHSLA(h: number, s: number, l: number, a: number): NVGcolor
}
