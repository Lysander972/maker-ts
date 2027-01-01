/**
 * @need implementation: impl-pnpm
 * @need implementation: impl-scaffold-complete
 */
export class GameConfiguration {
  private constructor() {}
  public static readonly gameTypes: readonly string[] = ['maker-ts']
  public static readonly nodeTypes: readonly string[] = ['node', ...GameConfiguration.gameTypes]
  private static readonly shared: object = {
    module: 'ESNext',
    moduleResolution: 'Bundler',
    strict: true,
    noEmit: true,
    noUncheckedIndexedAccess: true,
    exactOptionalPropertyTypes: true,
    noImplicitOverride: true,
    noUnusedLocals: true,
    noUnusedParameters: true,
    verbatimModuleSyntax: true,
    jsx: 'preserve',
  }
  public static readonly game: string =
    JSON.stringify(
      {
        compilerOptions: {
          ...GameConfiguration.shared,
          target: 'ES2022',
          rootDir: './src',
          lib: ['ES2022'],
          types: GameConfiguration.gameTypes,
          resolveJsonModule: false,
          noFallthroughCasesInSwitch: true,
        },
        include: ['src/**/*.ts', 'src/**/*.tsx', '_build/types/**/*.d.ts'],
      },
      null,
      2,
    ) + '\n'
  public static readonly node: string =
    JSON.stringify(
      {
        compilerOptions: {
          ...GameConfiguration.shared,
          resolveJsonModule: true,
          target: 'ES2024',
          types: GameConfiguration.nodeTypes,
          allowImportingTsExtensions: true,
          skipLibCheck: true,
        },
        include: [
          'config/*.ts',
          '.githooks/**/*.ts',
          'test/**/*.ts',
          '_build/types/**/*.d.ts',
          'eslint.config.ts',
        ],
      },
      null,
      2,
    ) + '\n'
}
