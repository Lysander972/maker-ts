/** @noSelf */
declare module 'maker' {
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
    Finalize(): undefined
    Execute(sql: string, useCursorEvent?: boolean): DbResult
    GetConnectionString(): string
    IsConnected(): boolean
  }
  const DbConnection: {}
}
