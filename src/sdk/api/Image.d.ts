/** @noSelf */
declare module 'maker/internal' {
  /** CompressedFormat enum values */
  type CompressedFormat = number
  const CF_NONE: CompressedFormat
  const CF_RGBA: CompressedFormat
  const CF_DXT1: CompressedFormat
  const CF_DXT3: CompressedFormat
  const CF_DXT5: CompressedFormat
  const CF_ETC1: CompressedFormat
  const CF_PVRTC_RGB_2BPP: CompressedFormat
  const CF_PVRTC_RGBA_2BPP: CompressedFormat
  const CF_PVRTC_RGB_4BPP: CompressedFormat
  const CF_PVRTC_RGBA_4BPP: CompressedFormat
  interface Image extends Omit<
    Resource,
    | 'width'
    | 'height'
    | 'depth'
    | 'components'
    | 'compressed'
    | 'compressedFormat'
    | 'numCompressedLevels'
    | 'cubemap'
    | 'array'
    | 'sRGB'
    | 'SetSize'
    | 'SetSize'
    | 'SetPixel'
    | 'SetPixel'
    | 'SetPixelInt'
    | 'SetPixelInt'
    | 'LoadColorLUT'
    | 'LoadColorLUT'
    | 'FlipHorizontal'
    | 'FlipVertical'
    | 'Resize'
    | 'Clear'
    | 'ClearInt'
    | 'SaveBMP'
    | 'SavePNG'
    | 'SaveTGA'
    | 'SaveJPG'
    | 'SaveDDS'
    | 'SaveWEBP'
    | 'GetPixel'
    | 'GetPixel'
    | 'GetPixelInt'
    | 'GetPixelInt'
    | 'GetPixelBilinear'
    | 'GetPixelTrilinear'
    | 'GetWidth'
    | 'GetHeight'
    | 'GetDepth'
    | 'GetComponents'
    | 'IsCompressed'
    | 'GetCompressedFormat'
    | 'GetNumCompressedLevels'
    | 'GetSubimage'
    | 'SetSubimage'
    | 'IsCubemap'
    | 'IsArray'
    | 'IsSRGB'
    | 'HasAlphaChannel'
  > {
    width: number
    height: number
    depth: number
    components: number
    compressed: boolean
    compressedFormat: CompressedFormat
    numCompressedLevels: number
    cubemap: boolean
    array: boolean
    sRGB: boolean
    SetSize(width: number, height: number, components: number): boolean
    SetSize(width: number, height: number, depth: number, components: number): boolean
    SetPixel(x: number, y: number, color: Color): LuaMultiReturn<[undefined]>
    SetPixel(x: number, y: number, z: number, color: Color): LuaMultiReturn<[undefined]>
    SetPixelInt(x: number, y: number, uintColor: number): LuaMultiReturn<[undefined]>
    SetPixelInt(x: number, y: number, z: number, uintColor: number): LuaMultiReturn<[undefined]>
    LoadColorLUT(source: Deserializer): boolean
    LoadColorLUT(fileName: string): boolean
    FlipHorizontal(): boolean
    FlipVertical(): boolean
    Resize(width: number, height: number): boolean
    Clear(color: Color): LuaMultiReturn<[undefined]>
    ClearInt(uintColor: number): LuaMultiReturn<[undefined]>
    SaveBMP(fileName: string): boolean
    SavePNG(fileName: string): boolean
    SaveTGA(fileName: string): boolean
    SaveJPG(fileName: string, quality: number): boolean
    SaveDDS(fileName: string): boolean
    SaveWEBP(fileName: string, compression?: number): boolean
    GetPixel(x: number, y: number): Color
    GetPixel(x: number, y: number, z: number): Color
    GetPixelInt(x: number, y: number): number
    GetPixelInt(x: number, y: number, z: number): number
    GetPixelBilinear(x: number, y: number): Color
    GetPixelTrilinear(x: number, y: number, z: number): Color
    GetWidth(): number
    GetHeight(): number
    GetDepth(): number
    GetComponents(): number
    IsCompressed(): boolean
    GetCompressedFormat(): CompressedFormat
    GetNumCompressedLevels(): number
    GetSubimage(rect: IntRect): Image
    SetSubimage(image: Image, rect: IntRect): boolean
    IsCubemap(): boolean
    IsArray(): boolean
    IsSRGB(): boolean
    HasAlphaChannel(): boolean
  }
  const Image: {
    (): Image
    /** @noSelf */
    'new'(): Image
  }
}
