/** @noSelf */
declare module 'maker/internal' {
  interface HttpManager extends Omit<
    Object,
    'activeRequestCount' | 'Create' | 'CancelAllRequests' | 'GetActiveRequestCount'
  > {
    activeRequestCount: number
    Create(): HttpClient
    /** 取消所有进行中的请求 */
    CancelAllRequests(): LuaMultiReturn<[undefined]>
    /**
     * 获取当前活动的请求数量
     * @returns Web Runtime: not allowed
     */
    GetActiveRequestCount(): number
  }
  const HttpManager: {}
  function GetHttp(): HttpManager
  const http: HttpManager
}
