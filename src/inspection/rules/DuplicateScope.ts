/**
 * @need implementation: impl-tsx-duplicate-exclusion
 */
export class DuplicateScope {
  private constructor() {}

  private static readonly supportDirectories: readonly string[] = [
    'reference/',
    'import/',
    '_build/types/',
    '_build/ui-references/',
    'src/sdk/api/',
    'src/sdk/facts/',
  ]

  public static includes(this: void, file: string): boolean {
    if (
      file.endsWith('.tsx') ||
      file.endsWith('.d.ts') ||
      file.endsWith('.d.mts') ||
      file.endsWith('.d.cts')
    )
      return false
    const project: string = file.startsWith('templates/game/')
      ? file.slice('templates/game/'.length)
      : file
    return (
      !['config/assets.ts'].includes(project) &&
      project !== 'src/sdk/maker-facts.ts' &&
      project !== 'src/sdk/MakerApiFacts.ts' &&
      !DuplicateScope.supportDirectories.some((directory: string): boolean =>
        project.startsWith(directory),
      )
    )
  }
}
