/**
 * @need implementation: impl-sdk-init-maker
 */
export class MakerApiKind {
  private constructor() {}
  public static readonly Alias: string = 'alias'
  public static readonly Class: string = 'class'
  public static readonly Field: string = 'field'
  public static readonly Function: string = 'function'
  public static readonly Value: string = 'value'
  public static readonly Operator: string = 'operator'
}
export class MakerInvocation {
  private constructor() {}
  public static readonly Global: string = 'global'
  public static readonly Class: string = 'class'
  public static readonly Instance: string = 'instance'
  public static readonly Static: string = 'static'
}

export interface MakerApiEntry {
  readonly source: string
  readonly line: number
  readonly kind: string
  readonly owner: string
  readonly name: string
  readonly invocation: string
  readonly documentation: string
  readonly declaration: string
  readonly annotations: string[]
}

export interface MakerApiFacts {
  readonly sourceVersion: string
  readonly declarationHash: string
  readonly entries: readonly MakerApiEntry[]
}
