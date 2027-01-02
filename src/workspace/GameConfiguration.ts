/**
 * @need implementation: impl-pnpm
 * @need implementation: impl-scaffold-complete
 * @need implementation: impl-lua-types
 */
export class GameConfiguration {
  private constructor() {}
  public static readonly gameTypes: readonly string[] = ['maker-ts', 'lua-types/5.4']
  public static readonly nodeTypes: readonly string[] = ['node', ...GameConfiguration.gameTypes]
  public static readonly hookSources: string = '.githooks/**/*.ts'
  public static readonly nodeProject: string = '{ "extends": "../tsconfig.node.json" }\n'
  private static readonly ts: string = 'src/**/*.ts'
  private static readonly tsx: string = 'src/**/*.tsx'
  private static readonly shared: object = {
    module: 'ESNext',
    moduleResolution: 'Bundler',
    strict: true,
    noEmit: true,
    noUncheckedIndexedAccess: true,
    exactOptionalPropertyTypes: true,
    noImplicitOverride: true,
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
        include: [GameConfiguration.ts, GameConfiguration.tsx, '_build/types/**/*.d.ts'],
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
          'test/**/*.ts',
          GameConfiguration.hookSources,
          '_build/types/**/*.d.ts',
          'eslint.config.ts',
        ],
      },
      null,
      2,
    ) + '\n'

  /**
   * 未使用声明和 JSDoc 类型引用统一由 staticOop 预设检查。
   * @need implementation: impl-official-configuration
   */
  public static eslint(): string {
    return `/// <reference types="node" />

import { staticOop } from 'static-oop-for-aot'
import nativeMethods from '@lilysandros/eslint-plugin-native-methods'
import ts from 'typescript'
import tseslint from 'typescript-eslint'

const data = ['src/i18n.ts', 'src/i18n/**/*.ts']

const options = {
  parserOptions: { project: './tsconfig.json', tsconfigRootDir: import.meta.dirname },
  rules: 'all',
  whitelist: {
    maker: true,
    'maker-ts': true,
    'lua-types': ['math', 'floor'],
    'static-oop-for-aot': true,
    // Option 和 Dict 由 static-oop-for-aot 重导出，规则按原始声明识别成员。
    '@bloodyowl/boxed': ['value', 'values'],
    node: true,
  },
} as const

export default [
  { ignores: ['scripts/**', 'built-assets/**'] },
  { files: ['test/**/*.ts', 'eslint.config.ts'], languageOptions: { parser: tseslint.parser } },
  ...staticOop({ ...options, files: ['${GameConfiguration.ts}'], ignores: data }),
  ...staticOop({
    ...options,
    files: data,
    syntax: { topLevel: false },
    syntaxWhitelist: [ts.SyntaxKind.TypeQuery],
    exportExceptions: ':not([declaration.kind="const"])',
  }),
  {
    files: data,
    rules: {
      '@typescript-eslint/typedef': [
        'error',
        { parameter: true, arrowParameter: true, memberVariableDeclaration: true },
      ],
      'no-restricted-syntax': [
        'error',
        'Program > VariableDeclaration:not([kind="const"])',
        'Program > ExportNamedDeclaration > VariableDeclaration:not([kind="const"])',
      ],
    },
  },
  ...staticOop({
    ...options,
    files: ['${GameConfiguration.tsx}'],
    allowDefaultFunction: true,
  }),
  {
    ...nativeMethods.configs.recommended,
    files: ['${GameConfiguration.ts}', '${GameConfiguration.tsx}'],
  },
]
`
  }
}
