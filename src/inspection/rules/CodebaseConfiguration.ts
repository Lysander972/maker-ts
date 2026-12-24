import { javaStyle } from 'ts-java-rules'
import tseslint from 'typescript-eslint'
import sonarjs from 'eslint-plugin-sonarjs'
import { defineConfig } from 'eslint/config'
import type { Linter } from 'eslint'
import { RegexConfigurationRules, TestEvidenceRules } from './StructuralRules.ts'
import { StaticExemptionTag } from './TypeScriptSource.ts'
import { BackgroundProcess } from './BackgroundProcess.ts'
import { TestFileIsolation } from './TestFileIsolation.ts'
import { ServiceConstruction } from './ServiceConstruction.ts'

/**
 * @anchor java-style-config
 * @need implementation: impl-maker-naming
 * @need implementation: impl-governance-checker
 * @need implementation: impl-field-presence
 * @need implementation: impl-fallback
 */
export class CodebaseConfiguration {
  private constructor() {}

  public static create(
    implementation: readonly string[],
    tests: readonly string[],
    parserOptions: Linter.ParserOptions,
    game: boolean,
  ): Linter.Config[] {
    const preset: Linter.Config[] = javaStyle({
      files: implementation,
      parserOptions,
      optionContract: {
        declarationSuffix: '/effect/dist/Option.d.ts',
        some: 'some',
        fromNullable: 'fromNullishOr',
        fromUndefined: 'fromUndefinedOr',
        fromNull: 'fromNullOr',
      },
      dictionaryTag: StaticExemptionTag.Format,
      externalInputTag: StaticExemptionTag.ExternalInput,
      modulePathTag: StaticExemptionTag.ModulePath,
      ...(implementation.includes('src/compiler/BuildOutput.ts')
        ? { exceptionRoot: { file: 'src/compiler/BuildOutput.ts', name: 'CompilerError' } }
        : {}),
    })
    const config: Linter.Config[] = [
      {
        linterOptions: {
          reportUnusedDisableDirectives: 'error',
          reportUnusedInlineConfigs: 'error',
        },
      },
      {
        files: ['**/*.{ts,tsx,mts,cts}'],
        languageOptions: { parser: tseslint.parser, parserOptions },
        plugins: { '@typescript-eslint': tseslint.plugin },
        rules: {
          '@typescript-eslint/no-explicit-any': 'error',
          '@typescript-eslint/ban-ts-comment': [
            'error',
            { 'ts-expect-error': true, 'ts-ignore': true, 'ts-nocheck': true },
          ],
          'no-var': 'error',
          'java-style/no-union': 'error',
        },
      },
      {
        files: ['**/*.{js,mjs,cjs,jsx}'],
        languageOptions: { parser: tseslint.parser, parserOptions: { jsDocParsingMode: 'all' } },
        linterOptions: { noInlineConfig: true },
      },
      {
        files: ['**/*.{ts,tsx,mts,cts,js,mjs,cjs,jsx}'],
        plugins: {
          'maker-process': {
            rules: {
              background: BackgroundProcess.rule,
              environment: BackgroundProcess.environment,
            },
          },
        },
        rules: {
          'java-style/require-fallback-reason': 'error',
          'maker-process/background': 'error',
          'maker-process/environment': 'error',
          'unicorn/prefer-structured-clone': 'error',
        },
      },
      ...tseslint.configs.strictTypeChecked.map((entry: Linter.Config): Linter.Config => ({
        ...entry,
        files: [...implementation],
      })),
      ...preset.map((entry: Linter.Config): Linter.Config =>
        Array.isArray(entry.files) ? { ...entry, files: [...implementation] } : entry,
      ),
      {
        files: [...implementation],
        plugins: {
          sonarjs,
          'maker-construction': { rules: { factory: ServiceConstruction.rule } },
        },
        rules: {
          'maker-construction/factory': 'error',
          'no-restricted-globals': [
            'error',
            {
              checkGlobalObject: true,
              globals: [
                'require',
                'module',
                'exports',
                '__dirname',
                '__filename',
                'Reflect',
                'Proxy',
                'Function',
              ],
            },
          ],
          'eslint-comments/no-restricted-disable': [
            'error',
            '*',
            '!no-restricted-properties',
            '!maker-regex',
            'maker-regex/*',
            '!maker-regex/configuration',
            '!maker-test-regex',
            'maker-test-regex/*',
            '!maker-test-regex/usage',
          ],
          eqeqeq: ['error', 'always'],
          'sonarjs/cognitive-complexity': ['error', 15],
          'sonarjs/no-ignored-exceptions': 'error',
          'sonarjs/no-dead-store': 'error',
          'sonarjs/no-duplicated-branches': 'error',
          'sonarjs/no-all-duplicated-branches': 'error',
          'sonarjs/no-identical-functions': 'error',

          ...(game
            ? {
                '@typescript-eslint/explicit-function-return-type': [
                  'error',
                  { allowExpressions: true, allowTypedFunctionExpressions: true },
                ],
                '@typescript-eslint/typedef': [
                  'error',
                  { parameter: true, memberVariableDeclaration: true },
                ],
              }
            : {}),
        },
      },
      {
        files: ['.maker/environment.ts', 'templates/game/.maker/environment.ts'],
        rules: { 'maker-process/environment': 'off' },
      },
      {
        files: ['src/inspection/rules/CodebaseConfiguration.ts'],
        plugins: {
          'maker-regex': { rules: { configuration: RegexConfigurationRules.lintRegex } },
        },
        rules: { 'maker-regex/configuration': 'error' },
      },
      {
        files: [...tests],
        plugins: {
          sonarjs,
          maker: { rules: { 'test-evidence': TestEvidenceRules.testEvidence } },
          'maker-test-regex': { rules: { usage: RegexConfigurationRules.lintTestRegex } },
          'maker-test-files': { rules: { isolation: TestFileIsolation.rule } },
        },
        rules: {
          'sonarjs/no-trivial-assertions': 'error',
          'maker/test-evidence': 'error',
          'maker-test-regex/usage': 'error',
          'maker-test-files/isolation': 'error',
        },
      },
      {
        /**
         * 仅固定的可编辑支持文件允许导出配置常量。
         * @need implementation: impl-asset-build
         * @need implementation: impl-maker-workspace-commands
         */
        files: [
          'config/assets.ts',
          'config/project.ts',
          'config/settings.ts',
          'config/i18n.ts',
          'config/resources.ts',
        ],
        rules: {
          'java-style/named-exports': 'off',
          'no-restricted-syntax': [
            'error',
            {
              selector: 'ExportNamedDeclaration:not([declaration.kind="const"])',
              message: '配置请导出 const 常量。',
            },
          ],
        },
      },
      {
        /**
         * TSX 函数组件的返回值由 JSX 推断，静态布局由 UiTsxCompiler 校验。
         * @need implementation: impl-author-types
         */
        files: ['**/*.tsx'],
        rules: {
          'java-style/declarations': 'off',
          '@typescript-eslint/explicit-function-return-type': 'off',
          '@typescript-eslint/typedef': [
            'error',
            { memberVariableDeclaration: true, variableDeclaration: true },
          ],
          'no-restricted-syntax': [
            'error',
            {
              selector:
                'Program > :not(ImportDeclaration):not(ClassDeclaration):not(TSInterfaceDeclaration):not(TSEnumDeclaration):not(TSTypeAliasDeclaration):not(ExportNamedDeclaration):not(ExportDefaultDeclaration[declaration.type="JSXElement"]):not(ExportDefaultDeclaration[declaration.type="FunctionDeclaration"]), FunctionDeclaration:not(ExportDefaultDeclaration > FunctionDeclaration)',
              message: 'TSX 页面默认导出静态根节点或函数组件。',
            },
          ],
        },
      },
    ]
    return defineConfig(config.filter((entry: Linter.Config): boolean => entry.files?.length !== 0))
  }
}
