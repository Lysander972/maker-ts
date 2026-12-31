import { staticOop, type StaticOopOptions, type UserWhitelist } from 'static-oop-for-aot'
import tseslint from 'typescript-eslint'
import sonarjs from 'eslint-plugin-sonarjs'
import { Option } from 'static-oop-for-aot'
import type { Linter } from 'eslint'
import { RegexConfigurationRules, TestEvidenceRules } from './StructuralRules.ts'
import { StaticExemptionTag } from './TypeScriptSource.ts'
import { BackgroundProcess } from './BackgroundProcess.ts'
import { TestFileIsolation } from './TestFileIsolation.ts'
import { ServiceConstruction } from './ServiceConstruction.ts'

/**
 * @anchor static-oop-config
 * @need implementation: impl-game-install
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
    whitelist: UserWhitelist,
  ): Linter.Config[] {
    const options: StaticOopOptions = {
      rules: 'all',
      whitelist,
      parserOptions,
      dictionaryTag: StaticExemptionTag.Format,
      externalInputTag: StaticExemptionTag.ExternalInput,
      modulePathTag: StaticExemptionTag.ModulePath,
    }
    // 运行时核实 Lua 声明本身，排除静态 OOP 对这些类型的预设。
    const probe: string = 'src/sdk/facade/checkSdkReturn.ts'
    const assets: string = 'config/assets.ts'
    const pages: string = '**/*.tsx'
    const pageFiles: readonly string[] = implementation.filter((file: string): boolean =>
      file.endsWith('.tsx'),
    )
    const sources: string = '**/*.{ts,tsx,mts,cts,js,mjs,cjs,jsx}'
    const entries: readonly string[] = [
      'bin/maker-ts.ts',
      'bin/npm-cli.ts',
      'bin/package-npm.ts',
      'bin/build-maker.ts',
      'bin/prepare-games.ts',
      'bin/sync-ui.ts',
      'bin/validation-worker.ts',
      'templates/game/.maker/test.ts',
    ]
    const preset: Linter.Config[] = staticOop({
      ...options,
      files: implementation,
      ignores: [...pageFiles, ...entries, probe],
    }).map(
      // 脚本和测试也使用共享规则。完整预设按实现文件生效，工具仓库覆盖 src、bin 与 templates/game/.maker。
      (entry: Linter.Config): Linter.Config =>
        Option.fromUndefined(entry.name).getOr('') === 'static-oop/plugins'
          ? { ...entry, files: [sources], ignores: [...entries] }
          : entry,
    )
    if (pageFiles.length > 0)
      preset.push(
        ...staticOop({
          ...options,
          files: pageFiles,
          allowDefaultFunction: true,
        }),
      )
    preset.push(
      ...staticOop({
        ...options,
        files: entries,
        topLevelExceptions:
          ':not(ExpressionStatement[expression.type="CallExpression"]):not(ExpressionStatement[expression.type="AwaitExpression"])',
      }),
    )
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
        },
      },
      {
        files: ['**/*.{js,mjs,cjs,jsx}'],
        languageOptions: { parser: tseslint.parser, parserOptions: { jsDocParsingMode: 'all' } },
        linterOptions: { noInlineConfig: true },
      },
      {
        files: [sources],
        plugins: {
          'maker-process': {
            rules: {
              background: BackgroundProcess.rule,
              environment: BackgroundProcess.environment,
            },
          },
        },
        rules: {
          'maker-process/background': 'error',
          'maker-process/environment': 'error',
          'unicorn/prefer-structured-clone': 'error',
        },
      },
      {
        files: [sources],
        ignores: [probe],
        rules: { 'static-oop/require-fallback-reason': 'error' },
      },
      {
        files: ['**/*.{ts,tsx,mts,cts}'],
        ignores: [probe],
        rules: { 'static-oop/no-union': 'error' },
      },
      ...tseslint.configs.strictTypeChecked.map((entry: Linter.Config): Linter.Config => ({
        ...entry,
        files: [...implementation],
      })),
      ...preset.map((entry: Linter.Config): Linter.Config =>
        Option.fromUndefined(entry.name).getOr('') === 'static-oop/typescript'
          ? {
              ...entry,
              plugins: {
                ...Option.fromUndefined(entry.plugins).getOr({}),
                '@typescript-eslint': tseslint.plugin,
              },
              languageOptions: {
                ...Option.fromUndefined(entry.languageOptions).getOr({}),
                parser: tseslint.parser,
              },
            }
          : entry,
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
         * 资源配置由 AssetConfig 从默认导出读取静态字面量。
         * @need implementation: impl-asset-build
         * @need implementation: impl-maker-workspace-commands
         */
        files: [assets],
        rules: {
          'no-restricted-syntax': [
            'error',
            {
              selector:
                'Program > :not(ImportDeclaration[importKind="type"]):not(ExportDefaultDeclaration)',
              message: '资源配置只允许类型导入和默认导出的静态对象。',
            },
          ],
        },
      },
      {
        /**
         * 页面函数和静态根节点都使用完整预设，静态布局由 UiTsxCompiler 校验。
         * @need implementation: impl-author-types
         */
        files: [pages],
        rules: {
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
    return config.filter((entry: Linter.Config): boolean =>
      Option.fromUndefined(entry.files).mapOr(
        true,
        (files: NonNullable<Linter.Config['files']>): boolean => files.length !== 0,
      ),
    )
  }
}
