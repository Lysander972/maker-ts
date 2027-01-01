/** @noSelf */
declare module 'maker/internal' {
  interface HttpResponse {
    /** 状态码 (等同于 GetStatusCode()) */
    statusCode: number
    /** 状态文本 (等同于 GetStatusText()) */
    statusText: string
    /** 是否成功 (等同于 IsSuccess()) */
    success: boolean
    /** 响应数据字符串 (等同于 GetDataAsString()) */
    dataAsString: string
    /** 已下载字节数 (等同于 GetDownloadedBytes()) */
    downloadedBytes: number
    /** 总字节数 (等同于 GetTotalBytes()) */
    totalBytes: number
    /** 进度 0.0-1.0 (等同于 GetProgress()) */
    progress: number
    /** 获取状态码 */
    GetStatusCode(): number
    /** 获取状态文本 */
    GetStatusText(): string
    /** 判断请求是否成功（2xx） */
    IsSuccess(): boolean
    /** 获取响应数据（字符串形式） */
    GetDataAsString(): string
    /** 获取指定响应头 */
    GetHeader(name: string): string
    /** 获取已下载字节数 */
    GetDownloadedBytes(): number
    /** 获取总字节数 */
    GetTotalBytes(): number
    /** 获取进度（0.0 - 1.0） */
    GetProgress(): number
  }
  const HttpResponse: {}
}
