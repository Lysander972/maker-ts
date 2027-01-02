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

interface ProjectParserOptions extends Linter.ParserOptions {
  readonly tsconfigRootDir: string
}

/**
 * @anchor static-oop-config
 * @need implementation: impl-sdk-option-boundary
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
    parserOptions: ProjectParserOptions,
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
    // Lua 声明生成器和 tsc 的输出保留编译检查，排除针对手写实现的规则预设。
    const generatedSdk: string[] = [
      'src/sdk/facts/**/*.ts',
      'src/sdk/maker-facts.ts',
      'src/sdk/api/**/*.d.ts',
      'src/sdk/public/**/*.d.ts',
      'src/sdk/raw.d.ts',
      'src/sdk/maker-operators.d.ts',
      'src/sdk/ui/**/*.d.ts',
    ]
    // 手写第二层封装 Lua 边界，整目录排除静态 OOP 检查。
    const oopIgnores: string[] = [...generatedSdk, 'src/sdk/facade/**/*.ts']
    const pages: string = '**/*.tsx'
    const pageFiles: readonly string[] = implementation.filter((file: string): boolean =>
      file.endsWith('.tsx'),
    )
    const sources: string = '**/*.{ts,tsx,mts,cts,js,mjs,cjs,jsx}'
    const entries: readonly string[] = [
      'src/bootstrap/main.ts',
      'src/bootstrap/npm-cli.ts',
      'src/maintenance/package-npm.ts',
      'src/maintenance/build-maker.ts',
      'src/maintenance/prepare-games.ts',
      'src/maintenance/sync-ui.ts',
      'src/infrastructure/validation-worker.ts',
      'src/maintenance/test.ts',
    ]
    const preset: Linter.Config[] = staticOop({
      ...options,
      files: implementation,
      ignores: [...pageFiles, ...entries, ...oopIgnores],
    }).map(
      // 脚本和测试也使用共享规则。完整预设按实现文件生效，工具仓库覆盖 src。
      (entry: Linter.Config): Linter.Config => {
        const pluginConfig: boolean = Option.fromUndefined(entry.name).mapOr(
          false,
          (name: string): boolean => name === 'static-oop/plugins',
        )
        return pluginConfig
          ? { ...entry, files: [sources], ignores: [...entries, ...pageFiles] }
          : entry
      },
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
        languageOptions: {
          parser: tseslint.parser,
          parserOptions: {
            jsDocParsingMode: 'all',
            tsconfigRootDir: parserOptions.tsconfigRootDir,
          },
        },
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
        ignores: oopIgnores,
        rules: { 'static-oop/require-fallback-reason': 'error' },
      },
      {
        files: ['**/*.{ts,tsx,mts,cts}'],
        ignores: oopIgnores,
        rules: { 'static-oop/no-union': 'error' },
      },
      ...tseslint.configs.strictTypeChecked.map((entry: Linter.Config): Linter.Config => ({
        ...entry,
        files: [...implementation],
        ignores: generatedSdk,
      })),
      {
        files: ['src/sdk/facade/**/*.ts'],
        // TSTL 依据 this: void 保留 Lua 回调的无接收者调用约定。
        rules: {
          '@typescript-eslint/no-invalid-void-type': ['error', { allowAsThisParameter: true }],
        },
      },
      ...preset.map((entry: Linter.Config): Linter.Config => {
        const typescriptConfig: boolean = Option.fromUndefined(entry.name).mapOr(
          false,
          (name: string): boolean => name === 'static-oop/typescript',
        )
        return typescriptConfig
          ? {
              ...entry,
              plugins: {
                ...Option.fromUndefined(entry.plugins).mapOr(
                  {},
                  (
                    plugins: NonNullable<Linter.Config['plugins']>,
                  ): NonNullable<Linter.Config['plugins']> => plugins,
                ),
                '@typescript-eslint': tseslint.plugin,
              },
              languageOptions: {
                ...Option.fromUndefined(entry.languageOptions).mapOr(
                  {},
                  (
                    languageOptions: NonNullable<Linter.Config['languageOptions']>,
                  ): NonNullable<Linter.Config['languageOptions']> => languageOptions,
                ),
                parser: tseslint.parser,
              },
            }
          : entry
      }),
      {
        files: [...implementation],
        plugins: {
          sonarjs,
          'maker-construction': { rules: { factory: ServiceConstruction.rule } },
        },
        rules: {
          '@typescript-eslint/no-extraneous-class': 'off',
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
        files: ['src/infrastructure/environment.ts'],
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
