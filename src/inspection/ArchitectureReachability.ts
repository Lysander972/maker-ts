import { Option } from 'effect'

export class ArchitectureReachability {
  private readonly successors: Map<string, Set<string>> = new Map<string, Set<string>>()

  public connect(source: string, target: string): void {
    const targets: Option.Option<Set<string>> = Option.fromUndefinedOr(this.successors.get(source))
    if (Option.isSome(targets)) targets.value.add(target)
    else this.successors.set(source, new Set([target]))
  }

  public expand(seed: string): Map<string, string> {
    return this.expandEntries([seed])
  }
  public expandEntries(seeds: readonly string[]): Map<string, string> {
    const previous: Map<string, string> = new Map()
    for (const seed of seeds) previous.set(seed, seed)
    for (const source of previous.keys()) {
      const targets: Option.Option<Set<string>> = Option.fromUndefinedOr(
        this.successors.get(source),
      )
      if (Option.isNone(targets)) continue
      for (const target of targets.value) {
        if (!previous.has(target)) previous.set(target, source)
      }
    }
    return previous
  }

  public static path(previous: ReadonlyMap<string, string>, target: string): string[] {
    const chain: string[] = [target]
    let current: string = target
    while (previous.get(current) !== current) {
      current = Option.getOrThrow(Option.fromUndefinedOr(previous.get(current)))
      chain.push(current)
    }
    return chain.reverse()
  }
}
