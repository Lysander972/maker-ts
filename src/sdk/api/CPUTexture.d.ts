/** @noSelf */
declare module 'maker/internal' {
  interface CPUTexture extends Omit<
    Resource,
    | 'format'
    | 'width'
    | 'height'
    | 'numMips'
    | 'GetFormat'
    | 'GetWidth'
    | 'GetHeight'
    | 'GetNumMips'
    | 'SaveNPY'
  > {
    format: number
    width: number
    height: number
    numMips: number
    /**
     * Return the format of the stored pixels. After a readback this is the GPU storage format, which is BGRA8
     * when the GPU does not support the texture's format.
     */
    GetFormat(): number
    /** Return the pixel width of mip zero. */
    GetWidth(): number
    /** Return the pixel height of mip zero. */
    GetHeight(): number
    /** Return the number of stored mip levels. */
    GetNumMips(): number
    /**
     * Save R32F/RGBA16F/RGBA32F bits as NPY (height, width, channels), without conversion or row flipping.
     * Return false for unsupported layout, format, mip or file write failure. Call during the readback callback.
     */
    SaveNPY(filePath: string, level?: number): boolean
  }
  const CPUTexture: {}
}
