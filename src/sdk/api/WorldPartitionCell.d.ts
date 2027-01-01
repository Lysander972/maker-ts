/** @noSelf */
declare module 'maker/internal' {
  interface WorldPartitionCell extends Omit<
    Component,
    | 'pendingCount'
    | 'ready'
    | 'IncrementPending'
    | 'DecrementPending'
    | 'GetPendingCount'
    | 'IsReady'
    | 'FindInParents'
  > {
    pendingCount: number
    ready: boolean
    IncrementPending(): LuaMultiReturn<[undefined]>
    DecrementPending(): LuaMultiReturn<[undefined]>
    GetPendingCount(): number
    IsReady(): boolean
    FindInParents(node: Node): WorldPartitionCell
  }
  const WorldPartitionCell: {}
}
