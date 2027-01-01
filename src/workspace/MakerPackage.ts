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
   */
  public static gameManifest(): string {
    const {
      '@lilysandros/eslint-plugin-native-methods': native,
      '@types/node': node,
      jiti,
      typescript,
    }: typeof manifest.devDependencies = manifest.devDependencies
    const {
      '@lilysandros/requirements-trace': trace,
      eslint,
      jscpd,
      'static-oop-for-aot': staticOop,
      tsx,
      'typescript-eslint': typescriptEslint,
    }: typeof manifest.dependencies = manifest.dependencies
    return (
      JSON.stringify(
        {
          name: 'maker-game',
          private: true,
          type: 'module',
          scripts: {
            init: 'maker-ts init',
            check: 'maker-ts check',
            jscpd: 'jscpd --config .maker/jscpd.json src',
            typecheck: 'maker-ts typecheck',
            build: 'maker-ts build',
            dev: 'maker-ts dev',
            verify: 'maker-ts verify',
            preview: 'maker-ts preview',
            maker: 'maker-ts maker',
            doctor: 'maker-ts maker doctor',
            submit: 'maker-ts maker submit',
            architecture: 'maker-ts architecture',
            help: 'maker-ts --help',
            'requirements:check': 'requirements-trace check',
            'hooks:install': 'git config --local core.hooksPath .githooks',
            test: 'node --import=./.maker/test.ts --test test/*.test.ts',
            'requirements:build': 'requirements-trace build local',
            'requirements:audit': 'requirements-trace check',
            lint: 'eslint .',
          },
          prettier: manifest.prettier,
          engines: manifest.engines,
          devDependencies: {
            '@lilysandros/eslint-plugin-native-methods': native,
            '@lilysandros/requirements-trace': trace,
            '@types/node': node,
            eslint,
            jiti,
            jscpd,
            'maker-ts': manifest.version,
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
