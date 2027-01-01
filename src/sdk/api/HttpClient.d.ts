/** @noSelf */
declare module 'maker/internal' {
  /** HttpMethod enum values */
  type HttpMethod = number
  const HTTP_GET: HttpMethod
  const HTTP_POST: HttpMethod
  const HTTP_PUT: HttpMethod
  const HTTP_DELETE: HttpMethod
  const HTTP_PATCH: HttpMethod
  interface HttpClient extends Omit<
    RefCounted,
    | 'SetUrl'
    | 'SetMethod'
    | 'AddQuery'
    | 'AddHeader'
    | 'SetBody'
    | 'SetContentType'
    | 'SetTimeout'
    | 'OnSuccess'
    | 'OnError'
    | 'OnProgress'
    | 'Send'
    | 'Cancel'
    | 'GetContext'
  > {
    SetUrl(url: string): HttpClient
    SetMethod(method: HttpMethod): HttpClient
    AddQuery(key: string, value: string): HttpClient
    AddHeader(key: string, value: string): HttpClient
    SetBody(data: string): HttpClient
    SetContentType(contentType: string): HttpClient
    SetTimeout(msecs: number): HttpClient
    OnSuccess(
      callback: (this: void, client: HttpClient, response: HttpResponse) => void,
    ): HttpClient
    OnError(
      callback: (this: void, client: HttpClient, statusCode: number, error: string) => void,
    ): HttpClient
    OnProgress(
      callback: (this: void, client: HttpClient, downloaded: number, total: number) => void,
    ): HttpClient
    Send(): LuaMultiReturn<[undefined]>
    Cancel(): LuaMultiReturn<[undefined]>
    GetContext(): Context
  }
  const HttpClient: {}
}
