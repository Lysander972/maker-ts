/** @noSelf */
declare module 'maker' {
  interface HttpManager extends Omit<
    Object,
    'activeRequestCount' | 'Create' | 'CancelAllRequests' | 'GetActiveRequestCount'
  > {
    activeRequestCount: number
    Create(): HttpClient
    CancelAllRequests(): undefined
    GetActiveRequestCount(): number
  }
  const HttpManager: {}
  function GetHttp(): HttpManager
  const http: HttpManager
}
