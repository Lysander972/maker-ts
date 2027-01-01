import { Option } from 'static-oop-for-aot'
import manifest from '../package.json' with { type: 'json' }

/**
 * @need implementation: impl-bun-aot
 * @need implementation: impl-npm-publish
 */
export class MakerPackage {
  private constructor() {}

  public static isBun(): boolean {
    return Option.fromUndefined(process.versions.bun).isSome()
  }
  public static locate(): URL {
    return MakerPackage.isBun()
      ? new URL('../', import.meta.url)
      : new URL('.', import.meta.resolve('#maker-package'))
  }

  public static gameIgnore(): URL {
    return MakerPackage.isBun()
      ? new URL('templates/game/.gitignore', MakerPackage.locate())
      : new URL(import.meta.resolve('#maker-game-ignore'))
  }

  public static version(): string {
    return manifest.version
  }
}
