/** @noSelf */
declare module 'maker/internal' {
  interface HttpManager extends Omit<
    Object,
    'activeRequestCount' | 'Create' | 'CancelAllRequests' | 'GetActiveRequestCount'
  > {
    activeRequestCount: number
    Create(): HttpClient
    CancelAllRequests(): LuaMultiReturn<[undefined]>
    GetActiveRequestCount(): number
  }
  const HttpManager: {}
  function GetHttp(): HttpManager
  const http: HttpManager
}
