/** @noSelf */
declare module 'maker/internal' {
  interface NVGcolor {
    r: number
    g: number
    b: number
    a: number
  }
  const NVGcolor: {}
  interface NVGpaint {
    xform: ReadonlyArray<number>
    extent: ReadonlyArray<number>
    radius: number
    feather: number
    innerColor: NVGcolor
    outerColor: NVGcolor
    image: number
  }
  const NVGpaint: {}
  interface NVGglyphPosition {
    str: string
    x: number
    minx: number
    maxx: number
  }
  const NVGglyphPosition: {}
  interface NVGtextRow {
    start: string
    end: string
    next: string
    width: number
    minx: number
    maxx: number
  }
  const NVGtextRow: {}
  function nvgRGB(r: number, g: number, b: number): NVGcolor
  function nvgRGBf(r: number, g: number, b: number): NVGcolor
  function nvgRGBA(r: number, g: number, b: number, a: number): NVGcolor
  function nvgRGBAf(r: number, g: number, b: number, a: number): NVGcolor
  function nvgLerpRGBA(c0: NVGcolor, c1: NVGcolor, u: number): NVGcolor
  function nvgTransRGBA(c0: NVGcolor, a: number): NVGcolor
  function nvgTransRGBAf(c0: NVGcolor, a: number): NVGcolor
  function nvgHSL(h: number, s: number, l: number): NVGcolor
  function nvgHSLA(h: number, s: number, l: number, a: number): NVGcolor
}
