/** @noSelf */
declare module 'maker/internal' {
  interface DbResult {
    numColumns: number
    numRows: number
    numAffectedRows: number
    GetNumColumns(): number
    GetNumRows(): number
    GetNumAffectedRows(): number
  }
  const DbResult: {}
}
