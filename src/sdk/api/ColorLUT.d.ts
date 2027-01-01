/** @noSelf */
declare module 'maker/internal' {
  /** ColorLUTFormat enum values */
  type ColorLUTFormat = number
  const COLORLUT_TEXTURE3D: ColorLUTFormat
  const COLORLUT_TEXTURE2DSTRIP: ColorLUTFormat
  interface ColorLUT extends Omit<
    Resource,
    | 'texture3D'
    | 'texture2DStrip'
    | 'size'
    | 'format'
    | 'title'
    | 'GetTexture3D'
    | 'GetTexture2DStrip'
    | 'GetSize'
    | 'GetFormat'
    | 'GetTitle'
    | 'SampleCPU'
  > {
    texture3D: Texture3D
    texture2DStrip: Texture2D
    size: number
    format: ColorLUTFormat
    title: string
    GetTexture3D(): Texture3D
    GetTexture2DStrip(): Texture2D
    GetSize(): number
    GetFormat(): ColorLUTFormat
    GetTitle(): string
    SampleCPU(input: Color): Color
  }
  const ColorLUT: {}
}
