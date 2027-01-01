/** @noSelf */
declare module 'maker/internal' {
  /** Resource metadata returned by GetResInfo */
  interface ResInfo {
    uuid: string
    fsPath: string
    size: number
    source: string
    ext: string
    alias?: string
  }
}
