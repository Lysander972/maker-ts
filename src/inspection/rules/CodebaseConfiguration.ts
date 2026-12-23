import tseslint from 'typescript-eslint'
import unicorn from 'eslint-plugin-unicorn'
import sonarjs from 'eslint-plugin-sonarjs'
import eslintComments from '@eslint-community/eslint-plugin-eslint-comments'
import { defineConfig } from 'eslint/config'
import type { Linter } from 'eslint'
import { RegexConfigurationRules, TestEvidenceRules, UnionTypeRules } from './StructuralRules.ts'
import { BackgroundProcess } from './BackgroundProcess.ts'
import { TestFileIsolation } from './TestFileIsolation.ts'
import { ServiceConstruction } from './ServiceConstruction.ts'

interface RestrictedSelector {
  readonly selector: string
  readonly message: string
}

/**
 * @anchor java-style-config
 * @need implementation: impl-maker-naming
 */
export class CodebaseConfiguration {
  private static readonly testFileIsolation: Linter.Config = {
    languageOptions: { parser: tseslint.parser },
    plugins: {
      'maker-test-files': {
        meta: { name: 'maker-test-files', version: '1' },
        rules: { isolation: TestFileIsolation.rule },
      },
    },
    rules: { 'maker-test-files/isolation': 'error' },
  }

  private static readonly restrictedGlobals: readonly string[] = [
    'require',
    'module',
    'exports',
    '__dirname',
    '__filename',
  ]
  private static readonly staticOopGlobals: readonly string[] = [
    ...CodebaseConfiguration.restrictedGlobals,
    'Reflect',
    'Proxy',
    'Function',
  ]

  private constructor() {}

  /** @anchor java-style-config */
  public static create(
    implementationRelativePaths: readonly string[],
    testRelativePaths: readonly string[],
    typeInformation: Linter.ParserOptions,
    game: boolean,
  ): Linter.Config[] {
    const bareErrors: readonly string[] = [
      'Error',
      'AggregateError',
      'EvalError',
      'RangeError',
      'ReferenceError',
      'SyntaxError',
      'TypeError',
      'URIError',
    ]
    const exportedDeclarations: RestrictedSelector = {
      selector:
        'ExportNamedDeclaration:not([declaration.type="ClassDeclaration"]):not([declaration.type="TSInterfaceDeclaration"]):not([declaration.type="TSEnumDeclaration"]):not([declaration.type="TSTypeAliasDeclaration"])',
      message: '直接导出 class、interface、enum 或 type 别名。',
    }
    const standaloneFunction: RestrictedSelector = {
      selector: 'FunctionDeclaration:not(ExportDefaultDeclaration > FunctionDeclaration)',
      message: '函数行为放入类方法。',
    }
    const predicate: RestrictedSelector = {
      selector: 'TSTypePredicate',
      message: '禁止类型谓词 is，类型判断使用 instanceof 或结构化解析。',
    }
    const typeAssertion: RestrictedSelector = {
      selector: 'TSAsExpression',
      message: '禁止 as 断言；用显式类型、schema 收窄或受检工厂表达。',
    }
    const topLevel: string =
      'Program > :not(ImportDeclaration):not(ClassDeclaration):not(TSInterfaceDeclaration):not(TSEnumDeclaration):not(TSTypeAliasDeclaration):not(ExportNamedDeclaration)'
    const restrictedSyntax: ['error', ...object[]] = [
      'error',
      typeAssertion,
      predicate,
      {
        selector: 'Identifier[optional=true]',
        message: '禁止可选形参；缺省语义经 Option 或显式重载表达。',
      },
      {
        selector: 'TSPropertySignature[optional=true], TSMethodSignature[optional=true]',
        message: '禁止可选成员；可空语义经 Option 字段表达。',
      },
      {
        selector: 'TSUndefinedKeyword',
        message: '类型注解禁止 undefined；可空语义经 Option 包装表达。',
      },
      {
        selector:
          'PropertyDefinition[accessibility!="private"][readonly!=true], TSParameterProperty[accessibility!="private"][readonly!=true]',
        message: '可变状态必须私有；对外字段必须只读。',
      },
      {
        selector:
          ':matches(FunctionExpression, ArrowFunctionExpression, TSMethodSignature, TSFunctionType) > Identifier.params > TSTypeAnnotation > TSArrayType',
        message: '数组输入必须使用 readonly 数组。',
      },
      {
        selector:
          ':matches(FunctionExpression, ArrowFunctionExpression, TSMethodSignature, TSFunctionType) > Identifier.params > TSTypeAnnotation > TSTypeReference' +
          CodebaseConfiguration.attributes(['typeName.name'], ['Array', 'Map', 'Set']),
        message: '集合输入必须使用 ReadonlyArray、ReadonlyMap 或 ReadonlySet。',
      },
      standaloneFunction,
    ]
    const namedFailure: object = {
      selector: [
        ':matches(NewExpression, CallExpression)' +
          CodebaseConfiguration.attributes(['callee.name'], bareErrors),
        'MemberExpression' +
          CodebaseConfiguration.attributes(
            ['object.name'],
            ['globalThis', 'global', 'window', 'self'],
          ) +
          CodebaseConfiguration.attributes(['property.name', 'property.value'], bareErrors),
        'VariableDeclarator' + CodebaseConfiguration.attributes(['init.name'], bareErrors),
      ].join(', '),
      message: '使用可按类型或代码识别的具名异常，并将诊断信息、上下文及原始原因分字段保存。',
    }
    const rules: Linter.RulesRecord = {
      'no-var': 'error',
      'eslint-comments/no-use': ['error', { allow: ['eslint-disable-next-line'] }],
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
      'eslint-comments/require-description': 'error',
      'no-param-reassign': ['error', { props: true }],
      '@typescript-eslint/no-unused-vars': 'off',
      '@typescript-eslint/prefer-readonly': 'error',
      ...Object.fromEntries(
        [
          'no-eval',
          'no-constant-binary-expression',
          'no-duplicate-case',
          'no-fallthrough',
          'no-unsafe-finally',
          'no-unreachable',
          'no-unreachable-loop',
          'no-unsafe-negation',
          'no-self-assign',
          'no-self-compare',
          'no-sequences',
        ].map((name: string): readonly [string, 'error'] => [name, 'error']),
      ),
      'no-implicit-coercion': ['error', { boolean: false }],
      'no-new-wrappers': 'error',
      'no-promise-executor-return': 'error',
      'array-callback-return': 'error',
      'no-loss-of-precision': 'error',
      'no-compare-neg-zero': 'error',
      '@typescript-eslint/require-array-sort-compare': 'error',
      '@typescript-eslint/switch-exhaustiveness-check': 'error',
      '@typescript-eslint/no-unnecessary-type-assertion': 'error',
      '@typescript-eslint/no-unsafe-type-assertion': 'error',
      '@typescript-eslint/no-unsafe-enum-comparison': 'error',
      '@typescript-eslint/ban-ts-comment': [
        'error',
        { 'ts-expect-error': true, 'ts-ignore': true, 'ts-nocheck': true },
      ],
      'no-template-curly-in-string': 'error',
      eqeqeq: ['error', 'always'],
      '@typescript-eslint/explicit-member-accessibility': ['error', { accessibility: 'explicit' }],
      '@typescript-eslint/explicit-function-return-type': [
        'error',
        { allowExpressions: game, allowTypedFunctionExpressions: game },
      ],
      '@typescript-eslint/typedef': [
        'error',
        {
          parameter: true,
          arrowParameter: !game,
          memberVariableDeclaration: true,
          variableDeclaration: !game,
          arrayDestructuring: !game,
          objectDestructuring: !game,
        },
      ],
      '@typescript-eslint/no-extraneous-class': ['error', { allowStaticOnly: true }],
      '@typescript-eslint/no-invalid-void-type': ['error', { allowAsThisParameter: true }],
      'no-restricted-globals': ['error', ...CodebaseConfiguration.restrictedGlobals],
      '@typescript-eslint/strict-boolean-expressions': [
        'error',
        {
          allowAny: false,
          allowString: false,
          allowNumber: false,
          allowNullableObject: false,
          allowNullableBoolean: false,
          allowNullableString: false,
          allowNullableNumber: false,
        },
      ],
      '@typescript-eslint/no-unnecessary-condition': 'error',
      '@typescript-eslint/no-non-null-assertion': 'error',
      'unicorn/no-useless-collection-argument': 'error',
      'unicorn/no-unnecessary-string-trim': 'error',
      'unicorn/prefer-string-slice': 'error',
      'unicorn/prefer-code-point': 'error',
      'unicorn/no-hex-escape': 'error',
      'unicorn/escape-case': 'error',
      'unicorn/throw-new-error': 'error',
      'unicorn/no-instanceof-array': 'error',
      'no-restricted-syntax': [
        ...restrictedSyntax,
        exportedDeclarations,
        { selector: topLevel, message: '顶层只允许 import、class、interface、enum、type 别名。' },
      ],
    }
    const configuration: Linter.Config[] = [
      {
        linterOptions: {
          reportUnusedDisableDirectives: 'error',
          reportUnusedInlineConfigs: 'error',
        },
      },
      { plugins: { '@typescript-eslint': tseslint.plugin } },
      ...tseslint.configs.strictTypeChecked.map((entry: Linter.Config): Linter.Config => ({
        ...entry,
        files: [...implementationRelativePaths],
      })),
      {
        files: ['**/*.{ts,tsx,mts,cts}'],
        languageOptions: {
          parser: tseslint.parser,
          parserOptions: {
            ...typeInformation,
          },
        },
      },
      {
        files: [...implementationRelativePaths],
        plugins: { sonarjs, 'eslint-comments': eslintComments },
        rules,
      },
      {
        files: ['**/*.{ts,tsx,mts,cts}'],
        rules: {
          '@typescript-eslint/no-explicit-any': 'error',
          '@typescript-eslint/ban-ts-comment': [
            'error',
            { 'ts-expect-error': true, 'ts-ignore': true, 'ts-nocheck': true },
          ],
          'no-var': 'error',
        },
      },
      CodebaseConfiguration.production(implementationRelativePaths),
      {
        files: [...implementationRelativePaths],
        plugins: {
          'maker-construction': { rules: { factory: ServiceConstruction.rule } },
        },
        rules: { 'maker-construction/factory': 'error' },
      },
      {
        files: [...implementationRelativePaths],
        plugins: {
          'maker-structure': {
            meta: { name: 'maker-structure', version: '1' },
            rules: { 'list-subscript': UnionTypeRules.listSubscript },
          },
        },
        rules: { 'maker-structure/list-subscript': 'error' },
      } satisfies Linter.Config,

      {
        ...tseslint.configs.disableTypeChecked,
        files: ['**/*.{js,mjs,cjs}'],
        linterOptions: { noInlineConfig: true },
      },
      {
        files: ['**/*.{ts,tsx,mts,cts,js,mjs,cjs}'],
        plugins: {
          unicorn,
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
        files: [...testRelativePaths],
        plugins: {
          sonarjs,
          maker: { rules: { 'test-evidence': TestEvidenceRules.testEvidence } },
          'maker-test-regex': { rules: { usage: RegexConfigurationRules.lintTestRegex } },
        },
        rules: {
          'sonarjs/no-trivial-assertions': 'error',
          'maker/test-evidence': 'error',
          'maker-test-regex/usage': 'error',
        },
      },
      {
        files: [...implementationRelativePaths],
        rules: {
          'no-restricted-syntax': [
            ...restrictedSyntax,
            exportedDeclarations,
            namedFailure,
            {
              selector: topLevel,
              message: '顶层只允许 import、class、interface、enum、type 别名。',
            },
          ],
        },
      },
      {
        /**
         * 仅固定的可编辑支持文件允许导出配置常量。
         * @need implementation: impl-asset-build
         * @need implementation: impl-maker-workspace-commands
         */
        files: implementationRelativePaths.filter((file: string): boolean =>
          [
            'config/assets.ts',
            'config/project.ts',
            'config/settings.ts',
            'config/i18n.ts',
            'config/resources.ts',
          ].includes(file),
        ),
        rules: {
          'no-restricted-syntax': [
            ...restrictedSyntax,
            namedFailure,
            { selector: topLevel, message: '配置文件只允许类型导入和配置常量。' },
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
          '@typescript-eslint/explicit-function-return-type': 'off',
          '@typescript-eslint/typedef': [
            'error',
            { memberVariableDeclaration: true, variableDeclaration: true },
          ],
          'no-restricted-syntax': [
            ...restrictedSyntax,
            exportedDeclarations,
            namedFailure,
            {
              selector:
                topLevel +
                ':not(ExportDefaultDeclaration[declaration.type="JSXElement"]):not(ExportDefaultDeclaration[declaration.type="FunctionDeclaration"])',
              message: 'TSX 页面默认导出静态根节点或函数组件。',
            },
          ],
        },
      },
    ]
    if (testRelativePaths.length > 0)
      configuration.push({
        files: [...testRelativePaths],
        ...CodebaseConfiguration.testFileIsolation,
      })
    return defineConfig(
      configuration.filter((entry: Linter.Config): boolean => entry.files?.length !== 0),
    )
  }
  private static attributes(paths: readonly string[], names: readonly string[]): string {
    return (
      ':matches(' +
      paths
        .flatMap((path: string): string[] =>
          names.map((name: string): string => `[${path}=${JSON.stringify(name)}]`),
        )
        .join(', ') +
      ')'
    )
  }
  private static production(implementationRelativePaths: readonly string[]): Linter.Config {
    return {
      files: [...implementationRelativePaths],
      rules: {
        'no-restricted-globals': [
          'error',
          { checkGlobalObject: true, globals: [...CodebaseConfiguration.staticOopGlobals] },
        ],
        'no-empty': ['error', { allowEmptyCatch: false }],
        'no-useless-catch': 'error',
        'preserve-caught-error': [
          'error',
          {
            requireCatchParameter: true,
          },
        ],
        'unicorn/no-useless-fallback-in-spread': 'error',
        'sonarjs/no-ignored-exceptions': 'error',
        'sonarjs/no-dead-store': 'error',
        'sonarjs/no-duplicated-branches': 'error',
        'sonarjs/no-all-duplicated-branches': 'error',
        'sonarjs/no-identical-functions': 'error',
      },
    }
  }
}
