/** @noSelf */
declare module 'maker/internal' {
  interface HttpResponse {
    statusCode: number
    statusText: string
    success: boolean
    dataAsString: string
    downloadedBytes: number
    totalBytes: number
    progress: number
    GetStatusCode(): number
    GetStatusText(): string
    IsSuccess(): boolean
    GetDataAsString(): string
    GetHeader(name: string): string
    GetDownloadedBytes(): number
    GetTotalBytes(): number
    GetProgress(): number
  }
  const HttpResponse: {}
}
