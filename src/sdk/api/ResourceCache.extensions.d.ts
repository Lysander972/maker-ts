/** @noSelf */
declare module 'maker/internal' {
  interface ResInfo {
    uuid: string
    fsPath: string
    size: number
    source: string
    ext: string
    alias?: string
  }
}
