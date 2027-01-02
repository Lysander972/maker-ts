/// <reference types="node" />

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
  ...staticOop({ ...options, files: ['src/**/*.ts'], ignores: data }),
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
    files: ['src/**/*.tsx'],
    allowDefaultFunction: true,
  }),
  {
    ...nativeMethods.configs.recommended,
    files: ['src/**/*.ts', 'src/**/*.tsx'],
  },
]
