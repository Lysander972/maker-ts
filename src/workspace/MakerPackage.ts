import { GameCommands } from './GameCommands.ts'
import { Option } from 'static-oop-for-aot'
import manifest from '../../package.json' with { type: 'json' }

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
      ? new URL('../../', import.meta.url)
      : new URL('.', import.meta.resolve('#maker-package'))
  }

  public static gameIgnore(): URL {
    return MakerPackage.isBun()
      ? new URL('templates/game/.gitignore', MakerPackage.locate())
      : new URL(import.meta.resolve('#maker-game-ignore'))
  }

  /**
   * @need implementation: impl-pnpm
   * @need implementation: impl-lua-types
   */
  public static gameManifest(maker: string = manifest.version): string {
    const {
      '@lilysandros/eslint-plugin-native-methods': native,
      '@types/node': node,
      '@typescript-to-lua/language-extensions': extensions,
      jiti,
      jscpd,
      'lua-types': luaTypes,
      typescript,
      'typescript-eslint': typescriptEslint,
    }: typeof manifest.devDependencies = manifest.devDependencies
    const {
      '@lilysandros/requirements-trace': trace,
      eslint,
      prettier,
      'static-oop-for-aot': staticOop,
      tsx,
    }: typeof manifest.dependencies = manifest.dependencies
    return (
      JSON.stringify(
        {
          name: 'maker-game',
          private: true,
          type: 'module',
          scripts: GameCommands.scripts(),
          prettier: manifest.prettier,
          engines: manifest.engines,
          devDependencies: {
            '@lilysandros/eslint-plugin-native-methods': native,
            '@lilysandros/requirements-trace': trace,
            '@types/node': node,
            '@typescript-to-lua/language-extensions': extensions,
            eslint,
            jiti,
            jscpd,
            'lua-types': luaTypes,
            prettier,
            'maker-ts': maker,
            'static-oop-for-aot': staticOop,
            tsx,
            typescript,
            'typescript-eslint': typescriptEslint,
          },
        },
        null,
        2,
      ) + '\n'
    )
  }

  public static version(): string {
    return manifest.version
  }
}
