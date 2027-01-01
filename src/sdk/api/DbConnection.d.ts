/** @noSelf */
declare module 'maker/internal' {
  interface DbConnection extends Omit<
    Object,
    | 'connectionString'
    | 'connected'
    | 'Finalize'
    | 'Execute'
    | 'GetConnectionString'
    | 'IsConnected'
  > {
    connectionString: string
    connected: boolean
    Finalize(): LuaMultiReturn<[undefined]>
    Execute(sql: string, useCursorEvent?: boolean): DbResult
    GetConnectionString(): string
    IsConnected(): boolean
  }
  const DbConnection: {}
}
