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
    GetFormat(): number
    GetWidth(): number
    GetHeight(): number
    GetNumMips(): number
    SaveNPY(filePath: string, level?: number): boolean
  }
  const CPUTexture: {}
}
