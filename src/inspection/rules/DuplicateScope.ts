/**
 * @need implementation: impl-tsx-duplicate-exclusion
 */
export class DuplicateScope {
  private constructor() {}

  private static readonly supportDirectories: readonly string[] = [
    'reference/',
    'import/',
    '.maker/types/',
    '.maker/ui-references/',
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
    const path: string = project.startsWith('.maker/sdk/')
      ? project.slice('.maker/sdk/'.length)
      : project
    return (
      !['config/assets.ts'].includes(project) &&
      path !== 'src/sdk/maker-facts.ts' &&
      path !== 'src/sdk/MakerApiFacts.ts' &&
      !DuplicateScope.supportDirectories.some((directory: string): boolean =>
        path.startsWith(directory),
      )
    )
  }
}
