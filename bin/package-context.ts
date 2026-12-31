import manifest from '../package.json' with { type: 'json' }

/**
 * @need implementation: impl-bun-aot
 * @need implementation: impl-npm-publish
 */
export class MakerPackage {
  private constructor() {}

  public static locate(): URL {
    return process.versions.bun !== undefined
      ? new URL('../', import.meta.url)
      : new URL('.', import.meta.resolve('#maker-package'))
  }

  public static gameIgnore(): URL {
    return process.versions.bun !== undefined
      ? new URL('templates/game/.gitignore', MakerPackage.locate())
      : new URL(import.meta.resolve('#maker-game-ignore'))
  }

  public static version(): string {
    return manifest.version
  }
}
