import type { RuleId } from 'static-oop-for-aot'

/**
 * @need implementation: impl-pnpm
 * @need implementation: impl-scaffold-complete
 */
export class GameConfiguration {
  private constructor() {}
  public static readonly gameTypes: readonly string[] = ['maker-ts']
  public static readonly nodeTypes: readonly string[] = ['node', ...GameConfiguration.gameTypes]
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
        include: ['test/**/*.ts', '_build/types/**/*.d.ts', 'eslint.config.ts'],
      },
      null,
      2,
    ) + '\n'

  /**
   * 游戏源码由 ESLint 统一检查未使用声明，JSDoc 插件会标记异常类型引用。
   * @need implementation: impl-official-configuration
   */
  public static eslint(): string {
    const rules: Map<RuleId, boolean> = new Map<RuleId, boolean>([
      ['static-oop/closed-world', false],
      ['static-oop/no-reflection', false],
      ['@typescript-eslint/no-unused-vars', true],
      ['jsdoc/no-undefined-types', true],
      ['jsdoc/require-throws-type', true],
    ])
    const settings: string[] = []
    for (const [rule, enabled] of rules) settings.push(`    '${rule}': ${String(enabled)},`)
    return `/// <reference types="node" />

import { staticOop } from 'static-oop-for-aot'
import nativeMethods from '@lilysandros/eslint-plugin-native-methods'
import tseslint from 'typescript-eslint'

const data = ['src/i18n.ts', 'src/i18n/**/*.ts']

const options = {
  parserOptions: { project: './tsconfig.json', tsconfigRootDir: import.meta.dirname },
  rules: {
${settings.join('\n')}
  },
  whitelist: {
    maker: true,
    'maker-ts': true,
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
    syntax: { topLevel: false, typeAssertions: false },
    exportExceptions: ':not([declaration.kind="const"])',
    rules: {
      ...options.rules,
      '@typescript-eslint/typedef': [
        'error',
        { parameter: true, arrowParameter: true, memberVariableDeclaration: true },
      ],
    },
  }),
  {
    files: data,
    rules: {
      'no-restricted-syntax': [
        'error',
        'Program > VariableDeclaration:not([kind="const"])',
        'Program > ExportNamedDeclaration > VariableDeclaration:not([kind="const"])',
        'TSAsExpression:not([typeAnnotation.typeName.name="const"])',
        'TSTypeAssertion',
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
  { rules: { '@typescript-eslint/no-extraneous-class': 'off' } },
]
`
  }
}
