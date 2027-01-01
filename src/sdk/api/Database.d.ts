/** @noSelf */
declare module 'maker/internal' {
  /** DBAPI enum values */
  type DBAPI = number
  const DBAPI_SQLITE: DBAPI
  const DBAPI_ODBC: DBAPI
  interface Database extends Omit<
    Object,
    'pooling' | 'poolSize' | 'Connect' | 'Disconnect' | 'IsPooling' | 'GetPoolSize' | 'SetPoolSize'
  > {
    pooling: boolean
    poolSize: number
    Connect(connectionString: string): DbConnection
    Disconnect(connection: DbConnection): LuaMultiReturn<[undefined]>
    IsPooling(): boolean
    GetPoolSize(): number
    SetPoolSize(poolSize: number): LuaMultiReturn<[undefined]>
  }
  const Database: {}
  function GetDBAPI(): DBAPI
  function GetDatabase(): Database
  const database: Database
}
